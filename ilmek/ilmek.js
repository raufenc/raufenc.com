// İlmek İlmek Maarif: ortak motor (kilim çizimi, kavram penceresi, hafıza)
const V = window.ILMEK, Kid = Object.fromEntries(V.K.map(k => [k.id, k]));
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const az = matchMedia('(prefers-reduced-motion: reduce)').matches;
const AD = 'ilmek.v1';
const S = (() => { let d = {}; try { d = JSON.parse(localStorage.getItem(AD)) || {} } catch {} return { q: d.q || {}, k: d.k || {} } })();
const kaydet = () => { try { localStorage.setItem(AD, JSON.stringify(S)) } catch {} document.dispatchEvent(new Event('ilmek')) };
const dugumSay = () => Object.values(S.q).reduce((a, x) => a + x.length, 0) + Object.values(S.k).filter(x => x.b > 0).length;
const sayac = (a, b) => window.sayac?.olay(a, b);

/* ——— kilim ——— */
const R = { k:'#a8231d', c:'#21356b', s:'#e5ad2f', y:'#6b8350', e:'#7a345a', t:'#1f8490', v:'#5a3722', b:'#efe8da', n:'#1a1210' };
const hex = (h, f) => { const n = parseInt(h.slice(1), 16), m = v => Math.max(0, Math.min(255, v * f | 0)); return `rgb(${m(n >> 16)},${m(n >> 8 & 255)},${m(n & 255)})` };
const spr = {};
function ilmekResmi(r, z) { // tek ilmek: V biçiminde iki tutam
  const a = r + z; if (spr[a]) return spr[a];
  return spr[a] = [0, 1, 2, 3].map(i => {
    const c = document.createElement('canvas'); c.width = c.height = z; const x = c.getContext('2d'), f = .88 + i * .08;
    x.fillStyle = hex(R[r], f * .62); x.fillRect(0, 0, z, z); x.lineCap = 'round';
    for (const [l, w, p] of [[f, .36, 0], [f * 1.28, .1, -.1]]) {
      x.strokeStyle = hex(R[r], l); x.lineWidth = z * w; x.beginPath();
      x.moveTo(z * (.24 + p), z * .2); x.lineTo(z * (.42 + p * .3), z * .84); x.moveTo(z * (.78 + p * .6), z * .2); x.lineTo(z * (.6 + p * .3), z * .84); x.stroke();
    } return c;
  });
}
const gur = (c, r) => ((c * 73856093 ^ r * 19349663) >>> 0) % 4;
const YARIM = {
  koc: ['a.aaaa..','aa....a.','a..aa.a.','a..a..a.','a..aaaa.','a.......','aa......','aaab....','aab.....','ab......','b.......'],
  agac: ['a.....','aa...b','a.a.bb','a..ab.','aa....','a.a..b','a..abb','aa..b.','a.a...','a..a..','aaaa..'],
  el: ['..a....','.aaa...','aa.aa.b','a...a.b','aa.aabb','.aaa...','..a....','.aaa...','aa.aa..','a...aa.','a....aa'],
};
// desen(c, r, yükseklik) → renk harfi. p: [zemin, ana, ikinci, üçüncü]
const DESEN = {
  suyolu: (c, r, h, p) => { const d = Math.abs((c % 16) - 8), v = ((r + d) % 12 + 12) % 12; return v < 3 ? p[1] : v < 4 ? p[3] : v > 6 && v < 9 ? p[2] : p[0] },
  baklava: (c, r, h, p) => { const d = Math.abs((c % 18) - 9) + Math.abs(r - (h >> 1)); return d < 2 ? p[3] : d < 4 ? p[1] : d < 5 ? p[0] : d < 7 ? p[2] : d === 8 ? p[1] : p[0] },
  yildiz: (c, r, h, p) => { const x = Math.abs((c % 18) - 9), y = Math.abs(r - (h >> 1)), a = Math.max(x, y), b = x + y; if (a < 2) return p[3]; if (a <= 4 || b <= 6) return a <= 2 && b <= 3 ? p[2] : p[1]; return b > 9 && b < 11 && a < 8 ? p[2] : p[0] },
  pitrak: (c, r, h, p) => { const x = Math.abs((c % 14) - 7), y = Math.abs(r - (h >> 1)), b = x + y; return b === 0 ? p[3] : b < 3 ? p[1] : (x === y && b < 8) || (b === 5) ? p[2] : (x === 0 || y === 0) && b < 6 ? p[1] : p[0] },
  tarak: (c, r, h, p) => { const m = c % 12, t = h >> 1; return r === t || r === t - 1 ? p[1] : (m % 3 === 0 && Math.abs(r - t) < 5 && m < 10) ? p[2] : m === 11 ? p[3] : p[0] },
};
for (const [ad, y] of Object.entries(YARIM)) DESEN[ad] = (c, r, h, p) => { const g = y[0].length, per = g * 2 + 1, x = Math.abs((c % per) - g), o = (h - y.length) >> 1, s = y[r - o]?.[x]; return s === 'a' ? p[1] : s === 'b' ? p[2] : (x === g && (r % 4) < 2) ? p[3] : p[0] };
// duraklar: [kimlik, ad, desen, renkler, desenin adı ve anlamı]
const BANT = {
  kok:['suyolu','vkbs'], insan:['yildiz','cbsk'], profil:['koc','kbsc'], beceri:['tarak','kscb'], egilim:['baklava','csbk'],
  kalp:['el','ebsk'], deger:['agac','ybsk'], okur:['suyolu','tbcs'], ders:['pitrak','vsbk'], dunya:['yildiz','ksbc'],
};
function bantCiz(x, id, c0, r0, cols, h, z, doluluk = 1, ters = false) {
  const [d, p] = BANT[id];
  for (let r = 0; r < h; r++) for (let c = 0; c < cols; c++) {
    if ((ters ? h - r : r + 1) / h > doluluk + 1e-6) continue;
    const kenar = r === 0 || r === h - 1, rr = kenar ? (c % 4 < 2 ? p[3] : p[1]) : DESEN[d](c, r, h, p);
    x.drawImage(ilmekResmi(rr, z)[gur(c, r + r0)], (c0 + c) * z, (r0 + r) * z);
  }
}
function cozgu(x, w, h, z) { // boş tezgâh: çözgü ipleri
  x.fillStyle = '#2c190f'; x.fillRect(0, 0, w, h);
  for (let i = 0; i < w; i += z) { const g = x.createLinearGradient(i, 0, i + z * .6, 0); g.addColorStop(0, '#8d8371'); g.addColorStop(.4, '#e9e2d2'); g.addColorStop(1, '#7d7362'); x.fillStyle = g; x.fillRect(i + z * .15, 0, z * .55, h) }
}
/* kaydırdıkça dokunan şeritler */
function bantlar() {
  const B = $$('canvas.bant').map(e => ({ e, id: e.dataset.b }));
  const kur = b => {
    const d = Math.min(2, devicePixelRatio || 1), w = b.e.clientWidth, h = b.e.clientHeight, rows = 13, z = Math.round(h * d / rows);
    if (!w || b.w === w) return; b.w = w; b.e.width = w * d; b.e.height = rows * z;
    b.dolu = new OffscreenCanvas(b.e.width, b.e.height); b.bos = new OffscreenCanvas(b.e.width, b.e.height);
    cozgu(b.bos.getContext('2d'), b.e.width, b.e.height, z); bantCiz(b.dolu.getContext('2d'), b.id, 0, 0, Math.ceil(b.e.width / z), rows, z); b.z = z; b.p = -1;
  };
  const ciz = () => {
    bek = 0;
    for (const b of B) {
      const q = b.e.getBoundingClientRect(); if (q.bottom < -50 || q.top > innerHeight + 50) continue; kur(b); if (!b.dolu) continue;
      const p = az ? 1 : Math.max(0, Math.min(1, (innerHeight - q.top) / (innerHeight * .62))); if (Math.abs(p - b.p) < .002) continue; b.p = p;
      const x = b.e.getContext('2d'), W = b.e.width, H = b.e.height, u = p * (W + H * 2); x.drawImage(b.bos, 0, 0);
      x.save(); x.beginPath(); x.moveTo(0, 0); x.lineTo(u - H * 2, 0); x.lineTo(u, H); x.lineTo(0, H); x.clip(); x.drawImage(b.dolu, 0, 0); x.restore();
      if (p < 1 && p > 0) { const m = u - H; x.fillStyle = '#c9a06a'; x.beginPath(); x.ellipse(m, H / 2, H * .62, H * .12, 0, 0, 7); x.fill(); x.fillStyle = '#7a4c28'; x.beginPath(); x.ellipse(m, H / 2, H * .3, H * .06, 0, 0, 7); x.fill() }
    }
  };
  let bek = 0; const iste = () => { bek ||= requestAnimationFrame(ciz) };
  addEventListener('scroll', iste, { passive: true }); addEventListener('resize', iste); iste();
}
/* kişinin kilimi: 10 bant (sorular) + kenar suyu (tekrar edilen kavramlar) */
function kilimCiz(e, z = 8) {
  const ic = 72, kn = 7, bh = 13, ids = Object.keys(BANT), C = ic + kn * 2, H = ids.length * (bh + 1) + 1 + kn * 2, x = e.getContext('2d');
  e.width = C * z; e.height = H * z; cozgu(x, e.width, e.height, z);
  x.globalAlpha = .17; ids.forEach((id, i) => bantCiz(x, id, kn, H - kn - (i + 1) * (bh + 1), ic, bh, z)); x.globalAlpha = 1; // bitmiş hâlin silueti
  ids.forEach((id, i) => { const top = H - kn - (i + 1) * (bh + 1), f = (S.q[id] || []).length / 3; if (f) { bantCiz(x, id, kn, top, ic, bh, z, f, true); if (f === 1) for (let c = 0; c < ic; c++) x.drawImage(ilmekResmi('b', z)[gur(c, top)], (kn + c) * z, (top + bh) * z) } });
  const kenar = []; for (let r = H - 1; r >= 0; r--) for (let c = 0; c < C; c++) if (r < kn || r >= H - kn || c < kn || c >= C - kn) kenar.push([c, r]);
  const pay = V.K.filter(k => S.k[k.id]?.b > 0).length / V.K.length, n = Math.ceil(kenar.length * pay);
  for (let i = 0; i < n; i++) { const [c, r] = kenar[i], d = Math.min(c, r, C - 1 - c, H - 1 - r), a = d === c || d === C - 1 - c ? r : c; x.drawImage(ilmekResmi(d === 0 || d === 6 ? 'n' : d === 3 && a % 6 < 3 ? 's' : (d + a) % 6 < 2 ? 'b' : 'k', z)[gur(c, r)], c * z, r * z) }
  return Object.values(S.q).reduce((a, q) => a + q.length, 0) / 30;
}
function kucukKilim() {
  const e = $('.ust .say canvas'); if (!e) return; const z = 4; e.width = 27 * z; e.height = 11 * z; const x = e.getContext('2d'); cozgu(x, e.width, e.height, z);
  const ids = Object.keys(BANT); ids.forEach((id, i) => { const f = (S.q[id] || []).length; const p = BANT[id][1]; for (let r = 0; r < 11; r++) if (r < Math.ceil(f * 11 / 3)) for (let c = 0; c < 3; c++) if (i * 2.7 + c < 27) x.drawImage(ilmekResmi(p[(r + c) % 3 ? (r % 4 ? 0 : 2) : 1], z)[gur(c, r)], Math.floor(i * 2.7 + c) * z, (10 - r) * z) });
  $('.ust .say b').textContent = dugumSay();
}
document.addEventListener('ilmek', kucukKilim);

/* ——— kavram penceresi ——— */
function kavramHTML(k, b = 'h2') {
  return `<div class="kv-g"><${b} class="baslik">${esc(k.ad)}</${b}><p class="kv-en" lang="en">${esc(k.en)}${k.kod ? ` <span lang="tr">· ${k.kod}</span>` : ''}</p><p class="sade">${esc(k.n)}</p><dl>
  <div><dt>Ortak Metin’de</dt><dd class="r">“${esc(k.r)}” <small style="font-style:normal">s. ${k.s}</small></dd></div>
  ${k.sb ? `<div><dt>Süreç bileşenleri</dt><dd><ol>${k.sb.map(s => `<li>${esc(s)}</li>`).join('')}</ol></dd></div>` : ''}
  <div><dt>Hayattan</dt><dd>${esc(k.o)}</dd></div>
  ${k.d ? `<div><dt>Dünyada</dt><dd>${esc(k.d)}</dd></div>` : ''}${k.f ? `<div><dt>İnce fark</dt><dd>${esc(k.f)}</dd></div>` : ''}</dl></div>`;
}
let pen;
function kavramAc(id) {
  const k = Kid[id]; if (!k) return false;
  if (!pen) { pen = document.createElement('dialog'); pen.className = 'kart'; document.body.append(pen); pen.addEventListener('click', e => { if (e.target === pen || e.target.closest('.kapat')) pen.close() }) }
  pen.innerHTML = `<div class="tepe" style="--r:var(--t-${k.a})"></div><div class="ic"><button class="kapat" aria-label="Kapat">×</button>${kavramHTML(k)}<p style="margin:22px 0 0"><a href="/ilmek/sozluk/#${k.id}">Sözlükte aç</a></p></div>`;
  pen.setAttribute('aria-label', k.ad); pen.showModal(); pen.scrollTop = 0; sayac('kavram', id); return true;
}
document.addEventListener('click', e => { const a = e.target.closest('[data-k]'); if (a && !e.metaKey && !e.ctrlKey && kavramAc(a.dataset.k)) e.preventDefault() });
bantlar(); kucukKilim();
