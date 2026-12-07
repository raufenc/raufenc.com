(() => {
'use strict';
const V = window.V;
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ADRES = 'raufenc.com/hazretihatice';

// ---------- veri eşlemeleri ----------
const DURAK = {}; V.duraklar.forEach(d => DURAK[d.id] = d);
const YER = {
  mekke: [39.826, 21.423], medine: [39.611, 24.468], bedir: [38.79, 23.73], busra: [36.48, 32.52], sana: [44.21, 15.35],
  kabe: [39.8262, 21.4225], ev: [39.8272, 21.4237], vadi: [39.8302, 21.4246], hacun: [39.8288, 21.4327], hira: [39.8611, 21.4578], mina: [39.8933, 21.4133],
};
const ETIKET = [
  {ad: 'Mekke', yer: 'mekke', tur: 'merkez', olcek: 'bolge', durak: 'mekke', ana: true},
  {ad: 'Medine', yer: 'medine', tur: 'sehir', olcek: 'bolge', durak: 'medine', ana: true, sayfa: '87, 111'},
  {ad: 'Bedir', yer: 'bedir', tur: 'sehir', olcek: 'bolge', durak: 'bedir', ana: true, sayfa: '110', yon: 'sol'},
  {ad: 'Busrâ', yer: 'busra', tur: 'sehir', olcek: 'bolge', durak: 'sam-busra', ana: true, sayfa: '26'},
  {ad: 'San‘a', yer: 'sana', tur: 'sehir', olcek: 'bolge', durak: 'yemen', ana: true, sayfa: '22'},
  {ad: 'Şam diyarı', lon: 37.6, lat: 31.2, tur: 'bolge', olcek: 'bolge', durak: 'sam-busra'},
  {ad: 'Yemen', lon: 45.0, lat: 16.6, tur: 'bolge', olcek: 'bolge', durak: 'yemen'},
  {ad: 'Habeşistan', lon: 38.5, lat: 14.4, tur: 'bolge', olcek: 'bolge', durak: 'habesistan'},
  {ad: 'Hicaz', lon: 38.3, lat: 25.6, tur: 'bolge', olcek: 'bolge'},
  {ad: 'Kızıldeniz', lon: 38.05, lat: 21.0, tur: 'deniz', olcek: 'bolge'},
  {ad: 'Kâbe', yer: 'kabe', tur: 'kabe', olcek: 'mekke', durak: 'kabe-mescit', ana: true, yon: 'sol'},
  {ad: 'Hazreti Hatice’nin evi', yer: 'ev', tur: 'nokta', olcek: 'mekke', durak: 'mekke-ev', ana: true, sayfa: '53', max: 9},
  {ad: 'Ebû Tâlib’in vadisi', yer: 'vadi', tur: 'nokta', olcek: 'mekke', durak: 'boykot', ana: true, sayfa: '88–89', max: 9},
  {ad: 'Hacûn', yer: 'hacun', tur: 'tepe', olcek: 'mekke', durak: 'hacun', ana: true, sayfa: '93, 129', yon: 'sol'},
  {ad: 'Hira', yer: 'hira', tur: 'tepe', olcek: 'mekke', durak: 'hira', ana: true, sayfa: '66–68'},
  {ad: 'Mina', yer: 'mina', tur: 'nokta', olcek: 'mekke', durak: 'mina', ana: true, sayfa: '66'},
];
const YOLLAR = {
  sam: {n: [[39.826, 21.423], [39.55, 22.6], [39.611, 24.468], [38.9, 25.9], [37.9, 26.9], [36.6, 28.4], [36.2, 30.0], [36.48, 32.52]], kesik: 26},
  yemen: {n: [[39.826, 21.423], [40.6, 20.2], [41.7, 18.6], [42.9, 17.0], [44.21, 15.35]], kesik: 26},
  habes: {n: [[39.826, 21.423], [39.2, 20.9], [38.4, 18.6], [38.6, 16.2], [38.7, 14.6]], kesik: 9},
  gerd: {n: [[39.826, 21.423], [39.55, 22.6], [39.4, 23.6], [39.611, 24.468]], kesik: 0},
  hira: {n: [[39.8272, 21.4237], [39.833, 21.434], [39.845, 21.446], [39.8611, 21.4578]], kesik: 0.09, mekke: true},
};
const KARE = {
  giris: {lon: 39.3, lat: 22.4, d: 2350, egim: 50, yon: -6},
  mekke: {lon: 39.83, lat: 21.5, d: 560, egim: 46, yon: 8},
  yemen: {lon: 42.2, lat: 18.4, d: 1300, egim: 46, yon: 20},
  'sam-busra': {lon: 38.0, lat: 27.0, d: 2150, egim: 44, yon: -10},
  'mekke-ev': {lon: 39.8272, lat: 21.4237, d: 5.5, egim: 40, yon: 15, mekke: 1},
  'kabe-mescit': {lon: 39.8262, lat: 21.4225, d: 3.0, egim: 46, yon: -35, mekke: 1},
  mina: {lon: 39.862, lat: 21.43, d: 16, egim: 42, yon: 62, mekke: 1},
  hira: {lon: 39.855, lat: 21.452, d: 7, egim: 27, yon: 215, mekke: 1},
  habesistan: {lon: 38.7, lat: 17.7, d: 1500, egim: 46, yon: 10},
  boykot: {lon: 39.8302, lat: 21.4246, d: 3.0, egim: 38, yon: 95, mekke: 1},
  'hacun-defin': {lon: 39.8288, lat: 21.4327, d: 3.6, egim: 30, yon: 160, mekke: 1},
  bedir: {lon: 39.0, lat: 23.55, d: 430, egim: 44, yon: -25},
  medine: {lon: 39.35, lat: 23.1, d: 850, egim: 46, yon: -12},
  'hacun-fetih': {lon: 39.8288, lat: 21.429, d: 4.8, egim: 24, yon: 2, mekke: 1},
  son: {lon: 39.4, lat: 22.9, d: 2050, egim: 50, yon: 0},
};
const ADIM = [
  {k: 'giris'},
  {k: 'mekke', d: 'mekke'},
  {k: 'yemen', d: 'yemen', yol: 'yemen'},
  {k: 'sam-busra', d: 'sam-busra', yol: 'sam'},
  {k: 'mekke-ev', d: 'mekke-ev'},
  {k: 'kabe-mescit', d: 'kabe-mescit'},
  {k: 'mina', d: 'mina'},
  {k: 'hira', d: 'hira', yol: 'hira'},
  {k: 'habesistan', d: 'habesistan', yol: 'habes'},
  {k: 'boykot', d: 'boykot'},
  {k: 'hacun-defin', d: 'hacun', a: [0], ad: 'Hacûn', b: 'Bir veda'},
  {k: 'bedir', d: 'bedir'},
  {k: 'medine', d: 'medine', yol: 'gerd'},
  {k: 'hacun-fetih', d: 'hacun', a: [1], ad: 'Hacûn', b: 'Aynı tepe, bir sancak'},
  {k: 'son'},
];
const DURAK_ADIM = {}; ADIM.forEach((a, i) => { if (a.d && !(a.d in DURAK_ADIM)) DURAK_ADIM[a.d] = i; });

// ---------- yardımcılar ----------
const bildir = (m) => { const b = $('#bildirim'); b.textContent = m; b.hidden = false; clearTimeout(bildir.t); bildir.t = setTimeout(() => b.hidden = true, 2200); };
const sf = n => n ? `<span class="rozet">s. ${esc(n)}</span>` : '';
function sayfalar(d, liste){ const s=[...new Set((liste || d.alintilar).map(a=>a.sayfa))].sort((a,b)=>a-b); return s.join(', '); }
function dnDugmeleri(liste){
  return (liste||[]).filter(n => V.dipnot[n]).map(n => `<button class="dn-dugme" data-dn="${n}" aria-expanded="false">dipnot ${n}</button>`).join('');
}
function dnKutusu(n){
  const [m, s] = V.dipnot[n] || ['', ''];
  const t = V.tahkikNot[n];
  return `<div class="dn-kutu"><b>DİPNOT ${n}${s ? ' · s. ' + s : ''}</b>${esc(m)}${t ? `<div class="tn"><b>TAHKİK NOTU</b>${esc(t)}</div>` : ''}</div>`;
}
document.addEventListener('click', e => {
  const b = e.target.closest('.dn-dugme:not(.paylas-alinti)'); if (!b) return;
  const acik = b.getAttribute('aria-expanded') === 'true';
  const kap = b.closest('.alinti, .kart-ic, .terazi, .sayfa-sonuc, .ev-kart, .adim-kart') || b.parentElement;
  kap.querySelectorAll('.dn-kutu[data-dn="' + b.dataset.dn + '"]').forEach(x => x.remove());
  if (!acik) { const w = document.createElement('div'); w.innerHTML = dnKutusu(+b.dataset.dn); const k = w.firstChild; k.dataset.dn = b.dataset.dn; (b.closest('footer') || b.parentElement).insertAdjacentElement('afterend', k); }
  b.setAttribute('aria-expanded', String(!acik));
});
document.addEventListener('click', e => {
  const p = e.target.closest('.paylas-alinti'); if (!p) return;
  const d = DURAK[p.dataset.durak || kart.dataset.durak]; const a = d.alintilar[+p.dataset.i];
  paylasKarti({ust: d.ad.toLocaleUpperCase('tr'), metin: a.metin, sayfa: a.sayfa});
});

// ---------- kart (çekmece; serbest gezintide) ----------
const kart = $('#kart'), kartIc = $('#kartIc'), perde = $('#perde');
let sonOdak = null;
function kartAc(html){
  sonOdak = document.activeElement;
  kartIc.innerHTML = html; kart.hidden = false; perde.hidden = false;
  kart.scrollTop = 0; $('#kartKapat').focus({preventScroll:true});
}
function kartKapat(){
  kart.hidden = true; perde.hidden = true;
  if (sonOdak) sonOdak.focus({preventScroll:true});
}
$('#kartKapat').onclick = kartKapat; perde.onclick = kartKapat;
document.addEventListener('keydown', e => { if (e.key === 'Escape') { if (!kart.hidden) kartKapat(); else if (serbestAcik) serbestKapa(); } });
function alintiHTML(d, i){
  const a = d.alintilar[i];
  return `<blockquote class="alinti"><p>${esc(a.metin)}</p><footer>${sf(a.sayfa)}<button class="dn-dugme paylas-alinti" data-durak="${d.id}" data-i="${i}">paylaş</button></footer></blockquote>`;
}
function durakHTML(d){
  const ol = d.olcek === 'mekke' ? 'Mekke' : 'Bölge';
  let h = `<p class="kicker">${ol} · s. ${esc(sayfalar(d))}</p><h3 id="kartBaslik">${esc(d.ad)}</h3><p class="kart-b">${esc(d.baslik)}</p>`;
  d.alintilar.forEach((a, i) => h += alintiHTML(d, i));
  if ((d.dipnotlar||[]).length) h += `<p class="kicker" style="margin-top:6px">Dipnotlar</p><div class="kart-alt" style="margin-top:4px">${dnDugmeleri(d.dipnotlar)}</div>`;
  h += `<div class="kart-alt"><button class="dugme" data-kopya="#durak-${d.id}">Bağlantıyı kopyala</button></div>`;
  return h;
}
kartIc.addEventListener('click', e => {
  const k = e.target.closest('[data-kopya]');
  if (k) { const u = location.origin + location.pathname + k.dataset.kopya; (navigator.clipboard?.writeText(u) || Promise.reject()).then(() => bildir('Bağlantı kopyalandı'), () => prompt('Bağlantı:', u)); return; }
  const b = e.target.closest('.paylas-beyit');
  if (b) { const k2 = V.kaside[+b.dataset.n - 1]; paylasKarti({ust: 'KASİDE · ' + k2.n + '. BEYİT', metin: k2.tr[0] + '\n' + k2.tr[1], sayfa: k2.s, siir: true}); }
});

// ---------- haritada yolculuk ----------
const adimKutu = $('#adimlar'), N = ADIM.length - 2;
adimKutu.innerHTML = ADIM.map((A, i) => {
  if (A.k === 'giris') return `<article class="adim adim-giris" id="adim-giris" data-i="${i}"><div class="adim-kart">
    <p class="kicker">Kitabın 136–137. sayfalarındaki haritanın canlısı</p>
    <h1>Hazreti Hatice</h1><p class="altbaslik">Müminlerin Annesi ve Bu Ümmetin İlk Mümini</p>
    <div class="ayrac"><span></span><b></b><span></span></div>
    <p class="giris">Mekke’deki bir evden Hira’ya, Şam diyarına, Habeşistan’a ve Hacûn’a… Kitapta geçen yerleri, kitabın kendi cümleleri ve sayfa numaralarıyla gezin.</p>
    <p class="kaydir"><span>Kaydırın, yolculuk başlasın</span><i aria-hidden="true"></i></p>
  </div></article>`;
  if (A.k === 'son') return `<article class="adim adim-son" id="adim-son" data-i="${i}"><div class="adim-kart">
    <p class="kicker">Yolculuğun sonu</p><h2>Aynı tepe, iki gün</h2>
    <p class="ozet">Hatice validemizin defnedildiği Hacûn, yıllar sonra fetih sancağının dikildiği tepe oldu. Kitabın Sonuç bölümü bu sahneyle açılır (s. 129).</p>
    <div class="kart-alt"><button class="dugme ana" data-serbest>Haritayı kendin gez</button><a class="dugme" href="#gerdanlik">Gerdanlığın yolu ↓</a></div>
  </div></article>`;
  const d = DURAK[A.d], liste = A.a || d.alintilar.map((_, j) => j);
  const ol = d.olcek === 'mekke' ? 'Mekke' : 'Bölge';
  const not = A.k === 'hacun-fetih' ? `<p class="ozet not">${esc(V.hacun.not)}</p>` : '';
  return `<article class="adim" id="adim-${A.k}" data-i="${i}"><div class="adim-kart">
    <p class="kicker"><b>${i} / ${N}</b> · ${ol} · s. ${esc(sayfalar(d, liste.map(j => d.alintilar[j])))}</p>
    <h2>${esc(A.ad || d.ad)}</h2><p class="adim-b">${esc(A.b || d.baslik)}</p>
    ${A.a ? '' : `<p class="ozet">${esc(d.ozet)}</p>`}
    ${liste.map(j => alintiHTML(d, j)).join('')}${not}
    ${!A.a && (d.dipnotlar || []).length ? `<div class="kart-alt dn-satir">${dnDugmeleri(d.dipnotlar)}</div>` : ''}
  </div></article>`;
}).join('');
$('#ilerleme').innerHTML = ADIM.map((A, i) => `<li data-i="${i}" class="${A.d && DURAK[A.d].olcek === 'mekke' ? 'm' : ''}"></li>`).join('');

let S = null, aktif = -1, serbestAcik = false;
const kutu = $('#sahneKutu');
function adimaGit(i){
  if (i === aktif || !S) { aktif = i; return; }
  aktif = i; const A = ADIM[i];
  S.git(KARE[A.k]);
  S.yollariGizle();
  if (A.yol) S.yol(A.yol, {goster: true, ilerle: 1});
  if (A.k === 'son') ['sam', 'yemen', 'habes', 'gerd'].forEach(y => S.yol(y, {goster: true, ilerle: 1}));
  S.sec(A.d || null);
  document.querySelectorAll('#ilerleme li').forEach((li, j) => { li.classList.toggle('on', j === i); li.classList.toggle('gecti', j < i); });
  document.querySelectorAll('.adim').forEach((x, j) => x.classList.toggle('etkin', j === i));
}
const gozcu = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) adimaGit(+e.target.dataset.i); }), {rootMargin: '-48% 0px -48% 0px'});
document.querySelectorAll('.adim').forEach(a => gozcu.observe(a));

function serbestAc(){
  if (!S) return; serbestAcik = true;
  kutu.classList.add('serbest'); document.body.classList.add('kilit'); $('#serbestCubuk').hidden = false;
  S.serbest(true); S.yollariGizle(); ['sam', 'yemen', 'habes', 'gerd', 'hira'].forEach(y => S.yol(y, {goster: true, ilerle: 1}));
  S.boyutla();
}
function serbestKapa(){
  serbestAcik = false; kutu.classList.remove('serbest'); document.body.classList.remove('kilit'); $('#serbestCubuk').hidden = true;
  S.serbest(false); S.boyutla(); const i = aktif; aktif = -1; adimaGit(i < 0 ? 0 : i);
}
$('#serbestDugme').onclick = serbestAc; $('#serbestKapat').onclick = serbestKapa;
document.addEventListener('click', e => { if (e.target.closest('[data-serbest]')) serbestAc(); });
$('#bolgeDugme').onclick = () => S && S.git({...KARE.giris, d: 1900});
$('#mekkeDugme').onclick = () => S && S.git({lon: 39.84, lat: 21.432, d: 14, egim: 42, yon: 20, mekke: 1});

function durakAc(id){
  const d = DURAK[id]; if (!d) return;
  if (serbestAcik) {
    const A = ADIM.find(a => a.d === id); if (A && S) S.git(KARE[A.k]); if (S) S.sec(id);
    kartAc(durakHTML(d)); kart.dataset.durak = id; return;
  }
  const el = document.getElementById('adim-' + ADIM[DURAK_ADIM[id]].k);
  if (el) el.scrollIntoView({behavior: 'smooth', block: 'start'});
}

import('./uc/sahne.js?v=2').then(m => m.kur({tuval: $('#tuval'), katman: $('#etiketler'), onYerSec: id => durakAc(id)})).then(s => {
  $('#yukleniyor').remove();
  if (!s) { kutu.classList.add('webgl-yok'); return; }
  S = s;
  for (const [ad, y] of Object.entries(YOLLAR)) S.yolKur(ad, y.n, {mekke: !!y.mekke, kesik: y.kesik});
  for (const e of ETIKET) { const [lon, lat] = e.yer ? YER[e.yer] : [e.lon, e.lat]; S.etiket({...e, lon, lat}); }
  const i = aktif < 0 ? 0 : aktif; aktif = -1; adimaGit(i);
  if (pendingDurak) { durakAc(pendingDurak); pendingDurak = null; }
  const qa = new URLSearchParams(location.search).get('adim'); if (qa) { gozcu.disconnect(); document.querySelectorAll('.adim').forEach((x, j) => { if (j !== +qa) x.remove(); }); aktif = -1; adimaGit(+qa); S.git(KARE[ADIM[+qa].k], {sure: 0}); setTimeout(() => Object.values(S._yollar).forEach(y => { y.gor = y.gorHedef; y.simdi = y.hedef; S.kirlet(); }), 300); document.documentElement.style.scrollBehavior = 'auto'; scrollTo(0, 0); setTimeout(() => scrollTo(0, 0), 500); document.querySelector('.adim')?.classList.add('etkin'); }
}).catch(err => { console.error(err); const y = $('#yukleniyor'); if (y) y.textContent = 'Harita bu cihazda açılamadı.'; kutu.classList.add('webgl-yok'); });
let pendingDurak = null;
const ust = $('#ust'), ycl = $('#yolculuk');
addEventListener('scroll', () => ust.classList.toggle('dolu', scrollY > ycl.offsetHeight - innerHeight * .6), {passive: true});

// ---------- Gerdanlık ----------
(function(){
  const A = V.gerdanlik; const ol = $('#gerdAdimlar');
  ol.innerHTML = A.map(a => `<li class="gerd-adim" data-yer="${esc(a.yer)}"><span class="yer-ad">${esc(a.yer)}</span><h3>${esc(a.baslik)}</h3><p>${esc(a.metin)}</p>${sf(a.sayfa)}</li>`).join('');
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) ol.querySelectorAll('.gerd-adim').forEach(x => x.classList.toggle('etkin', x === e.target)); }), {rootMargin: '-40% 0px -40% 0px'});
  ol.querySelectorAll('.gerd-adim').forEach(x => io.observe(x));
})();

// ---------- Ev ----------
(function(){
  const E = V.ev, cocuk = ['Kâsım','Zeyneb','Rukıyye','Ümmü Gülsüm','Fâtıma','Abdullah'];
  const ic = E.filter(e => cocuk.includes(e.ad)), dis = E.filter(e => !cocuk.includes(e.ad));
  const NS = 'http://www.w3.org/2000/svg', R1 = 132, R2 = 212;
  let s = `<svg viewBox="-270 -250 540 500" role="group" aria-label="Hazreti Hatice’nin evinde büyüyenler"><circle class="halka-cizgi" r="${R1}"/><circle class="halka-cizgi" r="${R2}"/>`;
  const yer = (liste, R, bas) => liste.map((e, i) => { const a = bas + i / liste.length * Math.PI * 2; return {e, x: Math.cos(a) * R, y: Math.sin(a) * R}; });
  const P = [...yer(ic, R1, -Math.PI / 2), ...yer(dis, R2, -Math.PI / 4)];
  P.forEach(p => s += `<line class="bag" x1="0" y1="0" x2="${p.x.toFixed(1)}" y2="${p.y.toFixed(1)}" stroke-dasharray="${ic.includes(p.e) ? '' : '3 4'}"/>`);
  s += `<circle r="62" fill="var(--kagit)" stroke="var(--murekkep)"/><text class="merkez-yazi" text-anchor="middle" y="-6">Hatice</text><text class="merkez-yazi" text-anchor="middle" y="16">validemizin evi</text>`;
  P.forEach((p, i) => { const sag = p.x > 4, sol = p.x < -4; const anc = sag ? 'start' : sol ? 'end' : 'middle'; const dx = sag ? 11 : sol ? -11 : 0, dy = (!sag && !sol) ? (p.y < 0 ? -12 : 22) : 5;
    s += `<g class="dugum" tabindex="0" role="button" data-i="${E.indexOf(p.e)}"><circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="6.5"/><circle class="hit" cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="22"/><text x="${(p.x + dx).toFixed(1)}" y="${(p.y + dy).toFixed(1)}" text-anchor="${anc}" style="font-size:19px">${esc(p.e.ad)}</text></g>`; });
  s += `</svg>`;
  const kutu = $('#evSema'); kutu.innerHTML = s;
  const goster = i => { const e = E[i]; kutu.querySelectorAll('.dugum').forEach(d => d.classList.toggle('secili', +d.dataset.i === i));
    const ad = /^Hazreti/.test(e.ad) ? e.ad : 'Hazreti ' + e.ad;
    $('#evKart').innerHTML = `<h3>${esc(ad)}</h3><p class="bag-yazi">${esc(e.bag)}</p><blockquote class="alinti"><p>${esc(e.metin)}</p><footer>${sf(e.sayfa)}</footer></blockquote>`; };
  kutu.addEventListener('click', e => { const d = e.target.closest('.dugum'); if (d) goster(+d.dataset.i); });
  kutu.addEventListener('keydown', e => { const d = e.target.closest('.dugum'); if (d && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); goster(+d.dataset.i); } });
  $('#evKart').innerHTML = `<p class="aciklama" style="text-align:center">İç halkada Hatice validemizin çocukları, dış halkada bu evde yetişenler.<br>Kitapta s. 53–58 ve 49–51.</p>`;
})();

// ---------- Tahkik ----------
$('#tahkikListe').innerHTML = V.tahkik.map(t => `<article class="terazi"><h3>${esc(t.baslik)}</h3><div class="terazi-ic">
  <div><p class="etiket">Bir rivayet / görüş</p><p>${esc(t.yaygin)}</p>${sf(t.yaygin_sayfa)}</div>
  <div class="kitap-yan"><p class="etiket">Kitabın değerlendirmesi</p><p>${esc(t.kitap)}</p>${sf(t.kitap_sayfa)}</div></div>
  ${t.tahkik_notu_dipnot && V.dipnot[t.tahkik_notu_dipnot] ? `<div class="alt-satir">${dnDugmeleri([t.tahkik_notu_dipnot])}</div>` : ''}</article>`).join('');

// ---------- Kaside ----------
(function(){
  const K = V.kaside;
  $('#beyitler').innerHTML = K.map(b => `<li class="beyit" data-n="${b.n}" tabindex="0"><span class="no">${b.n}</span><div><p class="m">${esc(b.tr[0])}</p><p class="m m2">${esc(b.tr[1])}</p>${b.ar ? `<p class="ar" lang="ar">${esc(b.ar[0])} ۝ ${esc(b.ar[1])}</p>` : ''}</div></li>`).join('');
  const bas = new Date(new Date().getFullYear(), 0, 0), gun = Math.floor((Date.now() - bas) / 864e5);
  const b = K[gun % K.length];
  $('#gununBeyti').innerHTML = `<p class="kicker">Günün beyti · ${b.n}. beyit${b.s ? ' · s. ' + b.s : ''}</p><p class="m">${esc(b.tr[0])}</p><p class="m">${esc(b.tr[1])}</p><div class="kart-alt" style="justify-content:center"><button class="dugme" id="gbPaylas">Paylaş</button></div>`;
  $('#gbPaylas').onclick = () => paylasKarti({ust: 'KASİDE · ' + b.n + '. BEYİT', metin: b.tr[0] + '\n' + b.tr[1], sayfa: b.s, siir: true});
  $('#arapcaGoster').onchange = e => $('#beyitler').classList.toggle('arapca', e.target.checked);
  const ac = n => { const k = K[n - 1]; kartAc(`<p class="kicker">Kaside · ${k.n}. beyit${k.s ? ' · s. ' + k.s : ''}</p><h3 id="kartBaslik" style="font-size:24px;font-weight:500;line-height:1.4">${esc(k.tr[0])}<br>${esc(k.tr[1])}</h3>${k.ar ? `<p class="ar" lang="ar" style="direction:rtl;font-family:var(--arap);font-size:22px;line-height:1.9;color:var(--soluk)">${esc(k.ar[0])}<br>${esc(k.ar[1])}</p>` : ''}<div class="kart-alt"><button class="dugme ana paylas-beyit" data-n="${k.n}">Beyit kartını paylaş</button><button class="dugme" data-kopya="#beyit-${k.n}">Bağlantıyı kopyala</button></div>`); history.replaceState(null, '', '#beyit-' + k.n); };
  $('#beyitler').addEventListener('click', e => { const li = e.target.closest('.beyit'); if (li) ac(+li.dataset.n); });
  $('#beyitler').addEventListener('keydown', e => { const li = e.target.closest('.beyit'); if (li && e.key === 'Enter') ac(+li.dataset.n); });
  window.__beyitAc = ac;
})();

// ---------- Okuma halkası ----------
$('#halkaListe').innerHTML = V.halka.map(h => `<details class="hafta"><summary><span class="hn">${h.hafta}. HAFTA</span><b>${esc(h.bolum)}</b><span class="hs">s. ${esc(h.sayfalar)}</span></summary><div class="hafta-ic">
  <blockquote class="alinti"><p>${esc(h.alinti.metin)}</p><footer>${sf(h.alinti.sayfa)}</footer></blockquote>
  <p class="kicker">Sorular</p><ol>${h.sorular.map(q => `<li>${esc(q)}</li>`).join('')}</ol>
  <button class="dugme" data-sorular="${h.hafta}">Soruları kopyala</button></div></details>`).join('');
$('#halkaListe').addEventListener('click', e => { const b = e.target.closest('[data-sorular]'); if (!b) return; const h = V.halka.find(x => x.hafta == b.dataset.sorular);
  const t = `Hazreti Hatice · ${h.hafta}. hafta · ${h.bolum} (s. ${h.sayfalar})\n\n` + h.sorular.map((q, i) => `${i + 1}. ${q}`).join('\n') + `\n\n${ADRES}`;
  (navigator.clipboard?.writeText(t) || Promise.reject()).then(() => bildir('Sorular kopyalandı'), () => prompt('Sorular:', t)); });

// ---------- Kaçıncı sayfadasın ----------
$('#sayfaForm').addEventListener('submit', e => {
  e.preventDefault(); const n = +$('#sayfaNo').value; const S = $('#sayfaSonuc');
  if (n === 136 || n === 137) { S.innerHTML = `<p class="yol-yazi">s. ${n}</p><h3>Kitaptaki harita açılımı</h3><p>Bu sitenin kâğıttaki hâli. <a href="#yolculuk">Haritada yolculuğa gidin.</a></p>`; return; }
  const d = V.dizin.find(x => x.bas <= n && n <= x.son);
  if (!d) { S.innerHTML = `<p class="aciklama" style="text-align:center">Bu sayfa için kayıt yok. 7 ile 137 arasında bir sayı deneyin.</p>`; return; }
  const dn = Object.entries(V.dipnot).filter(([k, v]) => v[1] === n).map(([k]) => +k);
  const dur = V.duraklar.filter(x => x.alintilar.some(a => a.sayfa === n) || x.id === d.durak);
  const bolum = [...V.dizin].reverse().find(x => x.bas <= n && /Bölüm|Önsöz|Sonuç|Takriz|Vefa|Kaside/.test(x.baslik) && x !== d);
  let h = `<p class="yol-yazi">Kitapta s. ${n}</p><h3>${esc(d.baslik)}</h3>`;
  if (dn.length) h += `<p class="kicker" style="margin-top:12px">Bu sayfanın dipnotları</p><div class="kart-alt" style="margin-top:4px">${dnDugmeleri(dn)}</div>`;
  if (dur.length) h += `<p class="kicker" style="margin-top:16px">Haritada</p><div class="kart-alt" style="margin-top:4px">${dur.map(x => `<button class="dugme" data-durak-ac="${x.id}">${esc(x.ad)}</button>`).join('')}</div>`;
  if (n >= 131 && n <= 135) h += `<div class="kart-alt"><a class="dugme" href="#kaside">Kasideye git</a></div>`;
  S.innerHTML = h;
});
$('#sayfaSonuc').addEventListener('click', e => { const b = e.target.closest('[data-durak-ac]'); if (b) durakAc(b.dataset.durakAc); });

// ---------- paylaşım kartı (görsel) ----------
async function paylasKarti({ust, metin, sayfa, siir}){
  try { await Promise.all([document.fonts.load('48px "EB Garamond"'), document.fonts.load('italic 48px "EB Garamond"'), document.fonts.load('24px "Roboto Condensed"')]); } catch (e) {}
  const W = 1080, H = 1350, c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d');
  x.fillStyle = '#f6f2e8'; x.fillRect(0, 0, W, H);
  x.strokeStyle = '#1d1b17'; x.lineWidth = 3; x.strokeRect(54, 54, W - 108, H - 108); x.lineWidth = 1; x.strokeRect(68, 68, W - 136, H - 136);
  x.fillStyle = '#8e2a1c'; x.font = '400 26px "Roboto Condensed", sans-serif'; x.textAlign = 'center';
  const bosluk = s => s.split('').join(String.fromCharCode(8202));
  x.fillText(bosluk(ust), W / 2, 170);
  x.fillStyle = '#1d1b17';
  let fs = siir ? 58 : 50; const satirlar = [];
  const sar = (t, f) => { x.font = f; const out = []; for (const par of t.split('\n')) { let s = ''; for (const w of par.split(' ')) { const d = s ? s + ' ' + w : w; if (x.measureText(d).width > W - 240 && s) { out.push(s); s = w; } else s = d; } out.push(s); } return out; };
  let L; do { L = sar(siir ? metin : '“' + metin + '”', `${siir ? 'italic ' : ''}400 ${fs}px "EB Garamond", serif`); fs -= 2; } while (L.length * fs * 1.42 > 820 && fs > 30);
  fs += 2; const lh = fs * 1.42, y0 = (H - L.length * lh) / 2 + fs * .4;
  x.font = `${siir ? 'italic ' : ''}400 ${fs}px "EB Garamond", serif`;
  L.forEach((s, i) => x.fillText(s, W / 2, y0 + i * lh));
  x.font = '400 30px "EB Garamond", serif'; x.fillStyle = '#5f594d';
  x.fillText(`Hazreti Hatice${sayfa ? ' · kitapta s. ' + sayfa : ''}`, W / 2, H - 200);
  x.fillStyle = '#1d1b17'; x.beginPath(); x.moveTo(W / 2, H - 162); x.lineTo(W / 2 + 7, H - 155); x.lineTo(W / 2, H - 148); x.lineTo(W / 2 - 7, H - 155); x.closePath(); x.fill();
  x.font = '400 24px "Roboto Condensed", sans-serif'; x.fillText(bosluk(ADRES.toLocaleUpperCase('tr')), W / 2, H - 112);
  const blob = await new Promise(r => c.toBlob(r, 'image/png'));
  const file = new File([blob], 'hazreti-hatice.png', {type: 'image/png'});
  if (navigator.canShare && navigator.canShare({files: [file]})) { try { await navigator.share({files: [file], text: 'Hazreti Hatice · ' + ADRES}); return; } catch (e) { if (e.name === 'AbortError') return; } }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'hazreti-hatice.png'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); bildir('Görsel indirildi');
}

// ---------- menü ----------
const md = $('#menuDugme'), mn = $('#menu');
md.onclick = () => { const a = md.getAttribute('aria-expanded') !== 'true'; md.setAttribute('aria-expanded', a); mn.hidden = !a; };
mn.addEventListener('click', e => { if (e.target.closest('a')) { md.setAttribute('aria-expanded', 'false'); mn.hidden = true; } });

// ---------- derin bağlantı ----------
function hashIsle(){
  const h = decodeURIComponent(location.hash);
  let m;
  if ((m = h.match(/^#durak-(.+)$/)) && DURAK[m[1]]) { const el = document.getElementById('adim-' + ADIM[DURAK_ADIM[m[1]]].k); if (el) el.scrollIntoView(); }
  else if ((m = h.match(/^#beyit-(\d+)$/))) { $('#kaside').scrollIntoView(); window.__beyitAc(+m[1]); }
  else if ((m = h.match(/^#s(\d+)$/))) { $('#sayfaNo').value = m[1]; $('#sayfa').scrollIntoView(); $('#sayfaForm').requestSubmit(); }
}
hashIsle();
// harita ve yazı tipleri yerleşince sayfa kayar; düz bölüm bağlantısını yeniden hizala
window.addEventListener('load', () => (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => setTimeout(() => {
  const h = decodeURIComponent(location.hash);
  if (/^#[a-z]+$/.test(h)) { const el = document.getElementById(h.slice(1)); if (el) el.scrollIntoView(); }
}, 350)));
})();
