/* ============================================================
   /api/kitap-kayit  —  Dijital Kitap Hazırlayıcı olay kaydı
   POST (sayfadan): { olay, cihaz, oturum, ... }  → kalıcı kayda yazılır.
     Köken: raufenc.github.io (ve yerel deneme). Gövde en çok 24 KB, dakikada 40 olay / IP.
   GET  (Rauf için): ?gun=2026-12-09 ya da ?son=3 (gün), başlıkta x-kayit-sifre: KITAP_KAYIT_SIFRE
   ============================================================ */
import { kokenIzinli, istekKokeni, istekHostu, corsKokeni, govdeOku } from '../lib/guvenlik.js';
import { kayitYaz, kayitOku } from '../lib/kitap-kayit.js';

const IZINLI = ['https://raufenc.github.io', 'https://raufenc.com', 'https://www.raufenc.com'];
const OLAYLAR = new Set(['acilis', 'pdf', 'malzeme', 'kur', 'bol', 'eslesme', 'claude', 'paket', 'kaydet', 'hata']);
const VURUS = new Map();

function basliklar(origin, izinli) {
  const h = { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type, x-kayit-sifre', Vary: 'Origin' };
  const k = corsKokeni(origin, izinli); if (k) h['Access-Control-Allow-Origin'] = k;
  return h;
}
const json = (v, d, o, i) => new Response(JSON.stringify(v), { status: d, headers: basliklar(o, i) });
const izinliMi = (req) => kokenIzinli(istekKokeni(req), IZINLI, { sunucu: istekHostu(req) });
function esit(a, b) {
  const x = new TextEncoder().encode(String(a)), y = new TextEncoder().encode(String(b));
  let f = x.length ^ y.length; for (let i = 0; i < Math.max(x.length, y.length); i++) f |= (x[i] || 0) ^ (y[i] || 0);
  return f === 0;
}

export function OPTIONS(req) {
  const origin = req.headers.get('origin') || '';
  return new Response(null, { status: 204, headers: basliklar(origin, izinliMi(req)) });
}

export async function POST(req) {
  const origin = req.headers.get('origin') || '';
  const izinli = izinliMi(req);
  if (!izinli) return json({ hata: 'koken' }, 403, origin, izinli);
  const ip = (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'yok';
  const simdi = Date.now(), v = (VURUS.get(ip) || []).filter((t) => simdi - t < 60_000);
  v.push(simdi); VURUS.set(ip, v); if (VURUS.size > 5000) VURUS.clear();
  if (v.length > 40) return json({ hata: 'cok_sik' }, 429, origin, izinli);
  let ham;
  try { ham = await govdeOku(req, 96_000); } catch (_) { return json({ hata: 'cok_buyuk' }, 413, origin, izinli); } // bayt üst sınırı (24 bin harf, en çok 4 bayt)
  if (ham.length > 24_000) return json({ hata: 'cok_buyuk' }, 413, origin, izinli);
  let g; try { g = JSON.parse(ham); } catch (_) { return json({ hata: 'bozuk' }, 400, origin, izinli); }
  if (!g || !OLAYLAR.has(g.olay)) return json({ hata: 'olay' }, 400, origin, izinli);
  const { olay, ...veri } = g;
  const ok = await kayitYaz(olay, { ...veri, ip: ip.replace(/\.\d+$/, '.x').replace(/:[0-9a-f]*:[0-9a-f]*$/i, ':x'), tarayici: (req.headers.get('user-agent') || '').slice(0, 200) });
  return json({ ok }, ok ? 200 : 503, origin, izinli);
}

export async function GET(req) {
  const origin = req.headers.get('origin') || '';
  const izinli = izinliMi(req) || !origin;
  const sifre = process.env.KITAP_KAYIT_SIFRE || '';
  if (!sifre || !esit(req.headers.get('x-kayit-sifre') || '', sifre)) return json({ hata: 'sifre' }, 401, origin, izinli);
  const u = new URL(req.url);
  let gunler = [];
  if (/^\d{4}-\d{2}-\d{2}$/.test(u.searchParams.get('gun') || '')) gunler = [u.searchParams.get('gun')];
  else {
    const son = Math.min(31, Math.max(1, +(u.searchParams.get('son') || 2)));
    for (let i = son - 1; i >= 0; i--) gunler.push(new Date(Date.now() - i * 864e5).toISOString().slice(0, 10));
  }
  const r = await kayitOku({ gunler, en: Math.min(800, +(u.searchParams.get('en') || 400)) });
  return json({ gunler, ...r }, 200, origin, izinli);
}
