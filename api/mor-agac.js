// Salonun mor ağacı: telefondan gelen tek çizgiyi saklar, perdeye verir. Kişi bilgisi tutulmaz.
export const config = { runtime: 'edge' };
const DB = 'https://ders-odasi-raufenc-default-rtdb.europe-west1.firebasedatabase.app/do-odalar/agacywjf5pae/kisiler', K = 'AIzaSyCr9eR9eEbLdc-KpTGdObr4wIE86K1eFM0';
const B = { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', 'Access-Control-Allow-Origin': '*' };
const c = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: B });
let tok = null, z = 0; const H = new Map();
async function token() {
  if (tok && Date.now() - z < 40 * 6e4) return tok;
  const d = await (await fetch('https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=' + K, { method: 'POST', headers: { 'Content-Type': 'application/json', Referer: 'https://raufenc.com/' }, body: '{"returnSecureToken":true}' })).json();
  if (!d.idToken) throw new Error('giriş'); tok = d.idToken; z = Date.now(); return tok;
}
export default async function (req) {
  try {
    if (req.method === 'POST') {
      const s = (await req.text()).slice(0, 260);
      if (!/^\d{16,240}$/.test(s) || s.length % 4) return c({ hata: 'çizgi' }, 400);
      const ip = (req.headers.get('x-forwarded-for') || '').split(',')[0], n = Date.now(), h = (H.get(ip) || []).filter(t => n - t < 6e4);
      if (h.length > 200) return c({ hata: 'sık' }, 429); h.push(n); H.set(ip, h);   // salon tek ağdan çıkabilir: sınır geniş
      const r = await fetch(`${DB}/c${n.toString(36)}${Math.random().toString(36).slice(2, 7)}.json?auth=${await token()}`, { method: 'PUT', body: JSON.stringify({ m: s }) });
      return r.ok ? c({ ok: 1 }) : c({ hata: r.status }, 502);
    }
    // yalnız son 3 saat: önceki günlerin ve provaların çizgileri perdeye gelmez
    const q = `orderBy=${encodeURIComponent('"$key"')}&startAt=${encodeURIComponent(`"c${(Date.now() - 108e5).toString(36)}"`)}&limitToLast=400`;
    const r = await fetch(`${DB}.json?${q}&auth=${await token()}`);
    if (!r.ok) return c({ hata: r.status }, 502);
    const d = await r.json() || {};
    return c({ c: Object.entries(d).filter(([, v]) => v && v.m).map(([k, v]) => [k, v.m]).sort((a, b) => a[0] < b[0] ? -1 : 1) });
  } catch (e) { return c({ hata: 'bağlantı' }, 502); }
}
