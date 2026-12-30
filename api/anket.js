/* ============================================================
   /api/anket  —  Pre A1 Arapça kitabı hoca anketi (raufenc.com/arapca-anket/)
   POST { id, ad, c: { soruId: sıra | [sıralar] }, n: { soruId: not }, genel, bitti } → cevabı yazar; aynı id üzerine yazar.
        bitti:false → hoca henüz göndermedi, sayfa ilerledikçe kaydediyor; eksik soru kabul edilir.
   GET  başlıkta x-anahtar (yalnız Rauf'ta) → bütün cevaplar.
   Depo: Vercel Blob, gizli (KITAP_KAYIT_READ_WRITE_TOKEN), ön ek anket/prea1-v16/. Anahtarın kendisi değil özeti burada durur.
   ============================================================ */
import { put, list, get } from '@vercel/blob';
import { kokenIzinli, istekKokeni, istekHostu, govdeOku, esit } from '../lib/guvenlik.js';
import { SORULAR } from '../arapca-anket/sorular.js';

const OZET = '0c17cf9e2514e0efb9b4a1b30ed7902034a17eff7649c098bf66cfa7e395de56';
const IZINLI = ['https://raufenc.com', 'https://www.raufenc.com'];
const ON_EK = 'anket/prea1-v16/';
const EN_COK = 300; // kötüye kullanıma karşı toplam cevap sınırı
const VURUS = new Map();
const BILINEN = new Set(); // depoda olduğu bilinen kayıtlar: her kayıtta liste çekilmesin (Blob işlem kotası)
const token = () => process.env.KITAP_KAYIT_READ_WRITE_TOKEN || '';
const json = (v, d = 200) => new Response(JSON.stringify(v), { status: d, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });
const metin = (s, n) => String(s ?? '').replace(/[\u0000-\u0009\u000b-\u001f\u007f]/g, ' ').trim().slice(0, n);

async function adlar() {
  const cikti = []; let cursor;
  do {
    const r = await list({ prefix: ON_EK, cursor, limit: 1000, token: token() });
    cikti.push(...r.blobs.map((b) => b.pathname)); cursor = r.hasMore ? r.cursor : undefined;
  } while (cursor);
  return cikti;
}

function dogrula(g) {
  if (!g || typeof g !== 'object' || !/^[a-z0-9]{16,40}$/.test(g.id || '')) return null;
  const ad = metin(g.ad, 80).replace(/\s+/g, ' ');
  if (ad.length < 3) return null;
  const c = {}, n = {}, bitti = g.bitti !== false;
  for (const s of SORULAR) {
    const v = g.c?.[s.id], gecerli = (x) => Number.isInteger(x) && x >= 0 && x < s.sec.length;
    if (!bitti && (s.tur === 'cok' ? !Array.isArray(v) : !gecerli(v))) { /* yarım kayıtta boş soru atlanır */ }
    else if (s.tur === 'cok') c[s.id] = [...new Set(Array.isArray(v) ? v.filter(gecerli) : [])].sort((a, b) => a - b);
    else { if (!gecerli(v)) return null; c[s.id] = v; }
    const not = metin(g.n?.[s.id], 1000); if (not) n[s.id] = not;
  }
  return { id: g.id, ad, bitti, c, n, genel: metin(g.genel, 3000) };
}

export async function POST(req) {
  if (!kokenIzinli(istekKokeni(req), IZINLI, { sunucu: istekHostu(req) })) return json({ hata: 'koken' }, 403);
  const ip = (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'yok';
  const simdi = Date.now(), v = (VURUS.get(ip) || []).filter((t) => simdi - t < 60_000);
  v.push(simdi); VURUS.set(ip, v); if (VURUS.size > 5000) VURUS.clear();
  if (v.length > 400) return json({ hata: 'cok_sik' }, 429); // hocalar aynı ağdan girebilir: sınır geniş
  let g;
  try { g = JSON.parse(await govdeOku(req, 80_000)); } catch (_) { return json({ hata: 'bozuk' }, 400); }
  const k = dogrula(g);
  if (!k) return json({ hata: 'eksik' }, 400);
  if (!token()) return json({ hata: 'depo' }, 503);
  try {
    const yol = `${ON_EK}${k.id}.json`;
    if (!BILINEN.has(yol)) {
      const var_ = await adlar(); var_.forEach((a) => BILINEN.add(a));
      if (!BILINEN.has(yol) && var_.length >= EN_COK) return json({ hata: 'dolu' }, 429);
    }
    await put(yol, JSON.stringify({ zaman: new Date().toISOString(), ...k }), { access: 'private', token: token(), contentType: 'application/json', addRandomSuffix: false, allowOverwrite: true });
    BILINEN.add(yol);
    return json({ ok: true });
  } catch (e) { console.error('anket yazılamadı', e?.message); return json({ hata: 'yazilamadi' }, 502); }
}

export async function GET(req) {
  const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(req.headers.get('x-anahtar') || ''));
  const ozet = [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join('');
  if (!(await esit(ozet, OZET))) return json({ hata: 'anahtar' }, 401);
  if (!token()) return json({ hata: 'depo' }, 503);
  try {
    const hepsi = await Promise.all((await adlar()).map(async (ad) => {
      const r = await get(ad, { access: 'private', token: token(), useCache: false });
      if (!r || r.statusCode !== 200) throw new Error('okunamadı: ' + ad);
      return JSON.parse(await new Response(r.stream).text());
    }));
    return json({ cevaplar: hepsi.sort((a, b2) => (a.zaman < b2.zaman ? -1 : 1)) });
  } catch (e) { console.error('anket okunamadı', e?.message); return json({ hata: 'okunamadi' }, 502); }
}
