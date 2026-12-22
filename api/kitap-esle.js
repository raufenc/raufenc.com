/* ============================================================
   /api/kitap-esle  —  Dijital Kitap Hazırlayıcı için Claude eşleştirme kapısı
   ------------------------------------------------------------
   Öğretmen kendi etkinlik/ses/video klasörünü bırakır; sayfa kendi kurallarıyla
   eşleştiremediği karekodları buraya gönderir. Claude yalnız YAZI görür:
   karekodun sayfası, yanındaki etiket, adresi ve dosya yolları. Dosyanın kendisi,
   kitap sayfası resmi ya da kişisel bilgi gönderilmez.

   Ortam değişkenleri (Vercel):
     KITAP_CLAUDE_ANAHTAR  Anthropic API anahtarı (zorunlu; yoksa kapı kapalı)
     KITAP_CLAUDE_SIFRE    Öğretmenlerin girdiği şifre (zorunlu; yoksa kapı kapalı)
     KITAP_CLAUDE_MODEL    İsteğe bağlı model (varsayılan claude-opus-5-5)

   Maliyet sınırları: şifre, izinli kökenler, dakikada 4 istek / IP, gövde 400 KB,
   en çok 400 karekod ve 4000 dosya yolu, yanıt en çok 16K jeton.
   Tek istek en kötü durumda ~0,5 $; olağan bir kitap birkaç sent.
   Node çalışma ortamı (Edge değil): Anthropic SDK'sı Edge'de desteklenmeyen
   @opentelemetry/api'ye başvuruyor. Süre sınırı vercel.json'da 120 sn.
   Claude düşünürken boşluk akıtılır (bağlantı açık kalır), sonunda JSON yazılır;
   baştaki boşluklar JSON.parse'ı bozmaz.
   ============================================================ */

import Anthropic from '@anthropic-ai/sdk';
import { kokenIzinli, istekKokeni, istekHostu, corsKokeni, govdeOku } from '../lib/guvenlik.js';
import { kayitYaz } from '../lib/kitap-kayit.js';

const IZINLI = ['https://raufenc.github.io', 'https://raufenc.com', 'https://www.raufenc.com'];
const MAX_GOVDE = 400_000;
const MAX_KAREKOD = 400;
const MAX_DOSYA = 4000;
const VURUS = new Map();

const SISTEM = `Bir ders kitabının dijital sürümü hazırlanıyor. Kitaptaki karekodlar şimdiye kadar internetteki içeriklere (çoğu EBA) gidiyordu; öğretmen aynı içeriklerin kendi bilgisayarındaki dosyalarını verdi ve her karekodun hangi dosyaya bağlanacağını soruyor.

Her karekod için elinde: kitap sayfası (basılı sayfa numarası), karekodun yanında basılı etiket (Arapça kitaplarda çoğu Arapça, harekeli ya da harekesi bozulmuş olabilir: صوت = ses, نشاط = etkinlik, فيديو = video, لعبة = oyun, العرض = sunu, تقييم = değerlendirme, قائمة = liste), karekodun adresi ve bazen sayfa kendi kuralıyla önerdiği aday.
Dosyalar klasör yoluyla verilir. Klasör ve dosya adları öğretmenden öğretmene değişir: sayfa numarası "s12", "S012", "Syf27", "sy87", "sayfa 12" gibi; etkinlik numarası "e3", "E3", "etkinlik 3"; ses numarası "SES01"; ünite "U1", "unite_01", "1.Unite" gibi yazılabilir. Aynı içeriğin birden çok sürümü olabilir ("_revize19032026", "_e", "eskiler" klasörü): en yeni/asıl sürümü seç, "eskiler/eski/old" içindekini seçme.

Kurallar:
- Öğretmen her öneriyi tek tek kontrol edecek. Makul bir aday varsa öner ve güvenini belirt; boş bırakmak yalnız hiçbir dosya uymuyorsa. Karekodun sayfa numarası dosya ya da klasör adında geçiyorsa ve tür uyuyorsa o dosya çoğu zaman doğrudur.
- "aday:" ile verilen yollar sayfanın kendi kurallarıyla bulduğu en yakın dosyalardır; uyuyorsa birini seçebilirsin.
- Aynı dosya iki karekoda verilebilir (aynı içerik kitapta iki yerde). Başka bir karekoda daha iyi uyan dosyayı ise verme.
- dosya alanına <dosyalar> listesindeki satırı AYNEN yaz (sonundaki / dahil, kısaltmadan). Eşleşme yoksa boş bırak, guven "dusuk" yaz ve nedende neyi aradığını söyle.
- Etiket türü dosya türüyle uyuşmalı (ses → mp3/wav/m4a; video → mp4/webm; etkinlik/oyun/sunu → zip, html klasörü ya da pdf; liste/ölçek/değerlendirme → pdf/docx/resim).
- Sayfa numarası dosya adındakiyle tutmalı; tutmuyorsa ancak başka güçlü kanıt varsa bağla.
- guven: "yuksek" (sayfa + tür + numara tutuyor), "orta" (ikisi tutuyor), "dusuk" (tahmin).
- neden: Türkçe, en çok 12 kelime.`;

const SEMA = {
  type: 'object',
  properties: {
    eslesmeler: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          karekod: { type: 'string' },
          dosya: { type: 'string', description: 'Dosya yolu; eşleşme yoksa boş' },
          guven: { type: 'string', enum: ['yuksek', 'orta', 'dusuk'] },
          neden: { type: 'string' },
        },
        required: ['karekod', 'dosya', 'guven', 'neden'],
        additionalProperties: false,
      },
    },
  },
  required: ['eslesmeler'],
  additionalProperties: false,
};

function izinliMi(req) {
  return kokenIzinli(istekKokeni(req), IZINLI, { sunucu: istekHostu(req) });
}
function basliklar(origin, izinli) {
  const h = {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    Vary: 'Origin',
  };
  const k = corsKokeni(origin, izinli);
  if (k) h['Access-Control-Allow-Origin'] = k;
  return h;
}
function json(veri, durum, origin, izinli) {
  return new Response(JSON.stringify(veri), { status: durum, headers: basliklar(origin, izinli) });
}
function hizSiniri(ip) {
  const simdi = Date.now();
  const v = (VURUS.get(ip) || []).filter((t) => simdi - t < 60_000);
  v.push(simdi);
  VURUS.set(ip, v);
  if (VURUS.size > 5000) VURUS.clear();
  return v.length > 4;
}
// sabit süreli karşılaştırma (şifre uzunluğu dışında bilgi sızdırmaz)
function esit(a, b) {
  const x = new TextEncoder().encode(String(a)), y = new TextEncoder().encode(String(b));
  let f = x.length ^ y.length;
  for (let i = 0; i < Math.max(x.length, y.length); i++) f |= (x[i] || 0) ^ (y[i] || 0);
  return f === 0;
}
const kirp = (s, n) => String(s ?? '').replace(/[\u0000-\u001f]/g, ' ').slice(0, n);

export function OPTIONS(req) {
  const origin = req.headers.get('origin') || '';
  return new Response(null, { status: 204, headers: basliklar(origin, izinliMi(req)) });
}

export async function POST(req) {
  const origin = req.headers.get('origin') || '';
  const izinli = izinliMi(req);
  if (!izinli) return json({ hata: 'koken' }, 403, origin, izinli);

  const anahtar = process.env.KITAP_CLAUDE_ANAHTAR || '';
  const sifre = process.env.KITAP_CLAUDE_SIFRE || '';
  if (!anahtar || !sifre) return json({ hata: 'kapali' }, 503, origin, izinli);

  const ip = (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'yok';
  if (hizSiniri(ip)) return json({ hata: 'cok_sik' }, 429, origin, izinli);

  let ham;
  try { ham = await govdeOku(req, MAX_GOVDE * 4); } catch (_) { return json({ hata: 'cok_buyuk' }, 413, origin, izinli); }
  if (ham.length > MAX_GOVDE) return json({ hata: 'cok_buyuk' }, 413, origin, izinli);
  let g;
  try { g = JSON.parse(ham); } catch (_) { return json({ hata: 'bozuk' }, 400, origin, izinli); }
  if (!g || typeof g !== 'object') return json({ hata: 'bozuk' }, 400, origin, izinli);
  if (!esit(g.sifre || '', sifre)) {
    await kayitYaz('claude', { cihaz: kirp(g.cihaz, 40), oturum: kirp(g.oturum, 40), kitap: kirp(g.kitap, 120), hata: 'sifre', sifreBoy: String(g.sifre || '').length }).catch(() => {});
    return json({ hata: 'sifre' }, 401, origin, izinli);
  }

  const karekodlar = Array.isArray(g.karekodlar) ? g.karekodlar.filter((q) => q && typeof q === 'object').slice(0, MAX_KAREKOD) : [];
  const dosyalar = Array.isArray(g.dosyalar) ? g.dosyalar.filter((d) => typeof d === 'string').slice(0, MAX_DOSYA) : [];
  if (!karekodlar.length || !dosyalar.length) return json({ hata: 'bos' }, 400, origin, izinli);

  const kitap = `Kitap: ${kirp(g.kitap, 120)} · yazı yönü: ${g.yon === 'rtl' ? 'sağdan sola (Arapça)' : 'soldan sağa'}`;
  const kk = karekodlar.map((q) => [kirp(q.id, 24), 's.' + kirp(q.sayfa, 6), kirp(q.etiket, 80), kirp(q.adres, 120), q.aday ? 'aday: ' + kirp(q.aday, 200) : ''].filter(Boolean).join(' | ')).join('\n');
  const dy = dosyalar.map((d) => kirp(d, 240)).join('\n');
  const istem = `${kitap}\n\n<karekodlar>\n${kk}\n</karekodlar>\n\n<dosyalar>\n${dy}\n</dosyalar>\n\nHer karekod için bir satır döndür (karekod alanına yukarıdaki kimliği yaz).`;

  const istemci = new Anthropic({ apiKey: anahtar });
  const model = process.env.KITAP_CLAUDE_MODEL || 'claude-opus-5-5';
  const yaz = new TextEncoder();
  const akis = new ReadableStream({
    async start(c) {
      const nabiz = setInterval(() => c.enqueue(yaz.encode(' ')), 5000);
      let sonuc;
      try {
        const m = await istemci.messages.stream({
          model,
          max_tokens: 16000,
          system: SISTEM,
          messages: [{ role: 'user', content: istem }],
          output_config: { format: { type: 'json_schema', schema: SEMA } },
        }).finalMessage();
        if (m.stop_reason === 'refusal') sonuc = { hata: 'ret' };
        else if (m.stop_reason === 'max_tokens') sonuc = { hata: 'yarim' };
        else {
          const metin = m.content.filter((b) => b.type === 'text').map((b) => b.text).join('');
          const v = JSON.parse(metin);
          // Claude'un yazdığı yolu listedeki tam satıra çevir (Türkçe harfin iki yazılışı, sondaki /, büyük-küçük harf)
          const nrm = (y) => String(y || '').normalize('NFC').trim().replace(/\/+$/, '').toLocaleLowerCase('tr');
          const tam = new Map(dosyalar.map((d) => [nrm(d), d]));
          const eslesmeler = (v.eslesmeler || []).map((e) => ({ ...e, dosya: e.dosya ? (tam.get(nrm(e.dosya)) || e.dosya) : '' }));
          sonuc = { eslesmeler, jeton: { girdi: m.usage.input_tokens, cikti: m.usage.output_tokens }, model };
        }
      } catch (e) {
        sonuc = { hata: 'claude', durum: e && e.status ? e.status : 0 };
      }
      clearInterval(nabiz);
      // kayıt: ne soruldu, ne bulundu (Vercel günlüğü; şifre yazılmaz)
      try {
        console.log('KITAP_ESLE ' + JSON.stringify({
          zaman: new Date().toISOString(), ip: ip.replace(/\.\d+$/, '.x'), kitap: kirp(g.kitap, 120), oturum: kirp(g.oturum, 40),
          karekod: karekodlar.length, dosya: dosyalar.length,
          bulunan: (sonuc.eslesmeler || []).filter((e) => e.dosya).length, hata: sonuc.hata || null, jeton: sonuc.jeton || null,
          soru: karekodlar.map((q) => [q.id, q.sayfa, kirp(q.etiket, 60), kirp(q.aday, 200)]),
          yanit: (sonuc.eslesmeler || []).map((e) => [e.karekod, e.dosya, e.guven, e.neden]),
          dosyalar: dosyalar.slice(0, 600),
        }).slice(0, 60000));
      } catch (_) {}
      await kayitYaz('claude', {
        cihaz: kirp(g.cihaz, 40), oturum: kirp(g.oturum, 40), kitap: kirp(g.kitap, 120), ip: ip.replace(/\.\d+$/, '.x'), model,
        karekod: karekodlar.length, dosya: dosyalar.length, bulunan: (sonuc.eslesmeler || []).filter((e) => e.dosya).length,
        hata: sonuc.hata || null, durum: sonuc.durum || null, jeton: sonuc.jeton || null,
        soru: karekodlar.map((q) => [q.id, q.sayfa, kirp(q.etiket, 60), kirp(q.aday, 200)]),
        yanit: (sonuc.eslesmeler || []).map((e) => [e.karekod, e.dosya, e.guven, e.neden]),
        dosyalar: dosyalar.slice(0, 1500).map((d) => kirp(d, 200)),
      }).catch(() => {});
      c.enqueue(yaz.encode(JSON.stringify(sonuc)));
      c.close();
    },
  });
  return new Response(akis, { status: 200, headers: basliklar(origin, izinli) });
}
