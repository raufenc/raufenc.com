(() => {
'use strict';
const V = window.V;
const tema = new URLSearchParams(location.search).get('tema'); if (tema) document.documentElement.dataset.theme = tema === 'koyu' ? 'dark' : 'light';
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ADRES = 'raufenc.com/hazretihatice';

// ---------- veri eşlemeleri ----------
const DURAK = {}; V.duraklar.forEach(d => DURAK[d.id] = d);
const YER2DURAK = {
  bolge: {mekke:'mekke', medine:'medine', bedir:'bedir', busra:'sam-busra', sam:'sam-busra', sana:'yemen', yemen:'yemen', habesistan:'habesistan'},
  mekke: {kabe:'kabe-mescit', ev:'mekke-ev', vadi:'boykot', hacun:'hacun', hira:'hira', mina:'mina'}
};
const DURAK2YER = {};
for (const ol of ['bolge','mekke']) for (const [y, d] of Object.entries(YER2DURAK[ol])) if (!DURAK2YER[d] || (d==='sam-busra' && y==='busra') || (d==='yemen' && y==='sana')) DURAK2YER[d] = [ol, y];
const GEZI = ['mekke','sam-busra','mekke-ev','hira','habesistan','boykot','hacun','bedir','medine'];

// ---------- yardımcılar ----------
const bildir = (m) => { const b = $('#bildirim'); b.textContent = m; b.hidden = false; clearTimeout(bildir.t); bildir.t = setTimeout(() => b.hidden = true, 2200); };
const sf = n => n ? `<span class="rozet">s. ${esc(n)}</span>` : '';
function sayfalar(d){ const s=[...new Set(d.alintilar.map(a=>a.sayfa))].sort((a,b)=>a-b); return s.join(', '); }
function dnDugmeleri(liste){
  return (liste||[]).filter(n => V.dipnot[n]).map(n => `<button class="dn-dugme" data-dn="${n}" aria-expanded="false">dipnot ${n}</button>`).join('');
}
function dnKutusu(n){
  const [m, s] = V.dipnot[n] || ['', ''];
  const t = V.tahkikNot[n];
  return `<div class="dn-kutu"><b>DİPNOT ${n}${s ? ' · s. ' + s : ''}</b>${esc(m)}${t ? `<div class="tn"><b>TAHKİK NOTU</b>${esc(t)}</div>` : ''}</div>`;
}
document.addEventListener('click', e => {
  const b = e.target.closest('.dn-dugme'); if (!b) return;
  const acik = b.getAttribute('aria-expanded') === 'true';
  const kap = b.closest('.alinti, .kart-ic, .terazi, .sayfa-sonuc, .ev-kart') || b.parentElement;
  kap.querySelectorAll('.dn-kutu[data-dn="' + b.dataset.dn + '"]').forEach(x => x.remove());
  if (!acik) { const w = document.createElement('div'); w.innerHTML = dnKutusu(+b.dataset.dn); const k = w.firstChild; k.dataset.dn = b.dataset.dn; (b.closest('footer') || b).insertAdjacentElement('afterend', k); }
  b.setAttribute('aria-expanded', String(!acik));
});

// ---------- kart (çekmece) ----------
const kart = $('#kart'), kartIc = $('#kartIc'), perde = $('#perde');
let geziSira = -1, sonOdak = null;
function kartAc(html, {yarim=false} = {}){
  sonOdak = document.activeElement;
  kartIc.innerHTML = html; kart.hidden = false; kart.classList.toggle('yarim', yarim); perde.hidden = yarim;
  kart.scrollTop = 0; $('#kartKapat').focus({preventScroll:true});
}
function kartKapat(){
  kart.hidden = true; perde.hidden = true; geziSira = -1;
  document.querySelectorAll('.yer.secili').forEach(x => x.classList.remove('secili'));
  if (location.hash.startsWith('#durak-')) history.replaceState(null, '', location.pathname + '#atlas');
  if (sonOdak) sonOdak.focus({preventScroll:true});
}
$('#kartKapat').onclick = kartKapat; perde.onclick = kartKapat;
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !kart.hidden) kartKapat(); });

function durakHTML(d){
  const ol = d.olcek === 'mekke' ? 'Mekke yakın plan' : 'Bölge haritası';
  let h = '';
  if (geziSira >= 0) h += `<div class="gezi-nav"><button data-gezi="-1" ${geziSira===0?'disabled':''}>‹ Önceki</button><span>${geziSira+1} / ${GEZI.length}</span><button data-gezi="1">${geziSira===GEZI.length-1?'Bitir':'Sonraki ›'}</button></div>`;
  h += `<p class="kicker">${ol} · s. ${esc(sayfalar(d))}</p><h3 id="kartBaslik">${esc(d.ad)}</h3><p class="kart-b">${esc(d.baslik)}</p>`;
  d.alintilar.forEach((a, i) => {
    h += `<blockquote class="alinti"><p>${esc(a.metin)}</p><footer>${sf(a.sayfa)}<button class="dn-dugme paylas-alinti" data-i="${i}" style="border-style:solid">paylaş</button></footer></blockquote>`;
  });
  if (d.id === 'mina' || (d.dipnotlar||[]).length) h += `<p class="kicker" style="margin-top:6px">Dipnotlar</p><div class="kart-alt" style="margin-top:4px">${dnDugmeleri(d.dipnotlar)}</div>`;
  h += `<div class="kart-alt"><button class="dugme" data-kopya="#durak-${d.id}">Bağlantıyı kopyala</button></div>`;
  return h;
}
function durakAc(id, {gezi=false} = {}){
  const d = DURAK[id]; if (!d) return;
  const [ol, yer] = DURAK2YER[id] || [d.olcek, null];
  olcekSec(ol).then(() => {
    document.querySelectorAll('.yer.secili').forEach(x => x.classList.remove('secili'));
    const g = document.querySelector(`#h-${ol} #y-${yer}`); if (g) g.classList.add('secili');
  });
  kartAc(durakHTML(d), {yarim: gezi});
  kart.dataset.durak = id;
  history.replaceState(null, '', '#durak-' + id);
}
kartIc.addEventListener('click', e => {
  const g = e.target.closest('[data-gezi]');
  if (g) { const n = geziSira + (+g.dataset.gezi); if (n >= GEZI.length) { kartKapat(); bildir('Gezi bitti. Kitabın Sonuç bölümü s. 129'); return; } geziGit(n); return; }
  const k = e.target.closest('[data-kopya]');
  if (k) { const u = location.origin + location.pathname + k.dataset.kopya; (navigator.clipboard?.writeText(u) || Promise.reject()).then(() => bildir('Bağlantı kopyalandı'), () => prompt('Bağlantı:', u)); return; }
  const p = e.target.closest('.paylas-alinti');
  if (p) { const d = DURAK[kart.dataset.durak]; const a = d.alintilar[+p.dataset.i]; paylasKarti({ust: d.ad.toLocaleUpperCase('tr'), metin: a.metin, sayfa: a.sayfa}); return; }
  const b = e.target.closest('.paylas-beyit');
  if (b) { const k2 = V.kaside[+b.dataset.n - 1]; paylasKarti({ust: 'KASİDE · ' + k2.n + '. BEYİT', metin: k2.tr[0] + '\n' + k2.tr[1], sayfa: k2.s, siir: true}); }
});
function geziGit(n){
  geziSira = n; const id = GEZI[n];
  durakAc(id, {gezi: true});
  const kutu = $('#haritaKutu'); const r = kutu.getBoundingClientRect();
  if (r.top < 60 || r.top > innerHeight * .3) window.scrollTo({top: scrollY + r.top - 70, behavior: 'smooth'});
}
$('#yolculukBasla').addEventListener('click', e => { e.preventDefault(); geziGit(0); });

// ---------- haritalar ----------
const svgMetin = {};
async function svgAl(ol){ if (!svgMetin[ol]) svgMetin[ol] = fetch('harita/' + ol + '.svg').then(r => r.text()); return svgMetin[ol]; }
const yuklu = {};
async function haritaYukle(ol){
  if (yuklu[ol]) return yuklu[ol];
  yuklu[ol] = (async () => {
    const kutu = document.getElementById('h-' + ol);
    kutu.innerHTML = await svgAl(ol);
    const svg = kutu.querySelector('svg'); svg.removeAttribute('width'); svg.removeAttribute('height');
    svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', ol === 'bolge' ? 'Bölge haritası: Mekke, Medine, Bedir, Busrâ, Şam diyarı, Yemen, Habeşistan' : 'Mekke yakın plan: Kâbe, Hazreti Hatice’nin evi, Ebû Tâlib’in vadisi, Hacûn, Hira, Mina');
    const vb = svg.viewBox.baseVal;
    const mk = ol === 'bolge' ? V.yerler.bolge.mekke : V.yerler.mekke.kabe;
    kutu.style.setProperty('--mx', ((mk.x - vb.x) / vb.width * 100) + '%');
    kutu.style.setProperty('--my', ((mk.y - vb.y) / vb.height * 100) + '%');
    const NS = 'http://www.w3.org/2000/svg';
    svg.querySelectorAll('.yer').forEach(g => {
      const id = g.dataset.id, d = YER2DURAK[ol][id];
      if (!d) return;
      let x, y; const p = V.yerler[ol][id];
      if (p) { x = p.x; y = p.y; } else { const t = g.querySelector('text'); x = +t.getAttribute('x'); y = +t.getAttribute('y') - 1; }
      const v = document.createElementNS(NS, 'circle'); v.setAttribute('class', 'vurgu'); v.setAttribute('cx', x); v.setAttribute('cy', y); v.setAttribute('r', 2.2); g.prepend(v);
      const hit = document.createElementNS(NS, 'circle'); hit.setAttribute('cx', x); hit.setAttribute('cy', y); hit.setAttribute('r', p ? 5 : 7); hit.setAttribute('fill', 'transparent'); g.append(hit);
      g.setAttribute('tabindex', '0'); g.setAttribute('role', 'button'); g.setAttribute('aria-label', DURAK[d].ad);
      g.addEventListener('click', () => { geziSira = -1; durakAc(d); });
      g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); geziSira = -1; durakAc(d); } });
    });
    if (ol === 'bolge') { // Mekke'ye yaklaş ipucu
      const ip = document.createElement('button'); ip.className = 'dugme ana mekke-ipucu'; ip.textContent = 'Mekke’ye yaklaş ›'; ip.onclick = () => olcekSec('mekke'); kutu.append(ip);
    }
    return svg;
  })();
  return yuklu[ol];
}
let olcek = 'bolge';
async function olcekSec(ol){
  await haritaYukle(ol);
  if (olcek !== ol) {
    olcek = ol;
    document.querySelectorAll('.sekme').forEach(b => { const e = b.dataset.olcek === ol; b.classList.toggle('etkin', e); b.setAttribute('aria-selected', e); });
    for (const o of ['bolge','mekke']) document.getElementById('h-' + o).hidden = o !== ol;
    ciz(ol);
  }
}
document.querySelectorAll('.sekme').forEach(b => b.onclick = () => olcekSec(b.dataset.olcek));
const cizildi = {};
function ciz(ol){
  if (cizildi[ol]) return; cizildi[ol] = true;
  const k = document.getElementById('h-' + ol), svg = k.querySelector('svg'); if (!svg) return;
  const mx = k.style.getPropertyValue('--mx'), my = k.style.getPropertyValue('--my');
  const yazi = svg.querySelectorAll('.k-yazi, .k-yol');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  yazi.forEach(y => y.style.opacity = 0);
  const T = 2600, t0 = performance.now();
  const kare = now => {
    const t = Math.min(1, (now - t0) / T), e = 1 - Math.pow(1 - t, 3);
    svg.style.clipPath = `circle(${(e * 150).toFixed(2)}% at ${mx} ${my})`;
    yazi.forEach(y => y.style.opacity = Math.max(0, Math.min(1, (t - .55) / .35)));
    if (t < 1) requestAnimationFrame(kare); else { svg.style.clipPath = ''; yazi.forEach(y => y.style.opacity = ''); }
  };
  requestAnimationFrame(kare);
  setTimeout(() => { svg.style.clipPath = ''; yazi.forEach(y => y.style.opacity = ''); }, T + 400);
}
haritaYukle('bolge').then(() => {
  const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { ciz(olcek); io.disconnect(); } }, {threshold: .25});
  io.observe($('#haritaKutu'));
});
// durak listesi
(function(){
  let h = '';
  for (const [ol, bas] of [['bolge','Bölge'],['mekke','Mekke yakın plan']]) {
    h += `<p class="liste-baslik">${bas}</p>`;
    V.duraklar.filter(d => d.olcek === ol).forEach(d => h += `<button class="durak-satir" data-durak="${d.id}"><span class="ds-ad">${esc(d.ad)}</span><span class="ds-b">${esc(d.baslik)}</span><span class="ds-s">s. ${esc(sayfalar(d))}</span></button>`);
  }
  const L = $('#durakListe'); L.innerHTML = h;
  L.addEventListener('click', e => { const b = e.target.closest('[data-durak]'); if (b) { geziSira = -1; durakAc(b.dataset.durak); } });
})();

// ---------- kırpılmış harita kopyası ----------
async function kirpik(ol, kutu, x0, y0, w, h){
  kutu.innerHTML = await svgAl(ol);
  const svg = kutu.querySelector('svg'); svg.removeAttribute('width'); svg.removeAttribute('height'); svg.removeAttribute('id');
  svg.setAttribute('viewBox', `${x0} ${y0} ${w} ${h}`);
  svg.querySelectorAll('[id]').forEach(n => { if (n.id.startsWith('kirp-')) { const yeni = n.id + '-' + kutu.id; svg.querySelectorAll(`[clip-path="url(#${n.id})"]`).forEach(c => c.setAttribute('clip-path', `url(#${yeni})`)); n.id = yeni; } else n.removeAttribute('id'); });
  svg.querySelectorAll('.pusula-g, .cerceve').forEach(n => n.remove());
  return svg;
}

// ---------- Hacûn ----------
(function(){
  const H = V.hacun;
  $('#hacunDefin').innerHTML = `<p class="kicker">Hüzün Yılı · s. ${H.defin.sayfa}</p><h3>Bir veda</h3><blockquote>${esc(H.defin.metin)}</blockquote>`;
  $('#hacunSonuc').innerHTML = `<p class="kicker">Fetih günü · s. ${H.sonuc.sayfa}</p><h3>Bir sancak</h3><blockquote>${esc(H.sonuc.metin)}</blockquote>`;
  $('#hacunNot').textContent = 'Kitabın Sonuç bölümü bu sahneyle açılır. Haritada Hacûn, Kâbe’nin kuzeyindedir.';
  const p = V.yerler.mekke.hacun;
  kirpik('mekke', $('#hacunTepe'), p.x - 11, p.y - 11, 22, 22).then(svg => { svg.querySelectorAll('.yer').forEach(y => { if (y.dataset.id !== 'hacun' && y.dataset.id !== 'kabe') y.remove(); }); svg.querySelectorAll('text').forEach(t => t.remove()); });
})();

// ---------- Gerdanlık ----------
(function(){
  const A = V.gerdanlik; const ol = $('#gerdAdimlar');
  ol.innerHTML = A.map(a => `<li class="gerd-adim" data-yer="${esc(a.yer)}"><span class="yer-ad">${esc(a.yer)}</span><h3>${esc(a.baslik)}</h3><p>${esc(a.metin)}</p>${sf(a.sayfa)}</li>`).join('');
  const B = V.yerler.bolge, mk = B.mekke, md = B.medine, bd = B.bedir;
  const x0 = Math.min(bd.x, mk.x, md.x) - 17, x1 = Math.max(mk.x, md.x) + 17, y0 = md.y - 10, y1 = mk.y + 10;
  let svg, boncuk, yol;
  kirpik('bolge', $('#gerdHarita'), x0, y0, x1 - x0, y1 - y0).then(s => {
    svg = s; const NS = 'http://www.w3.org/2000/svg';
    svg.querySelectorAll('.k-yol path').forEach(p => p.style.opacity = .25);
    svg.querySelectorAll('.yer').forEach(y => { if (!['mekke','medine','bedir'].includes(y.dataset.id)) y.remove(); });
    yol = document.createElementNS(NS, 'path');
    yol.setAttribute('d', `M${mk.x} ${mk.y} C${mk.x - 1.5} ${mk.y - 8} ${md.x + 2.5} ${md.y + 8} ${md.x} ${md.y}`);
    yol.setAttribute('fill', 'none'); yol.setAttribute('stroke', '#8e2a1c'); yol.setAttribute('stroke-width', .45); yol.setAttribute('stroke-dasharray', '1 .8');
    boncuk = document.createElementNS(NS, 'g');
    for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2, c = document.createElementNS(NS, 'circle'); c.setAttribute('cx', Math.cos(a) * 1.1); c.setAttribute('cy', Math.sin(a) * 1.1); c.setAttribute('r', .32); c.setAttribute('fill', '#8e2a1c'); boncuk.append(c); }
    svg.append(yol, boncuk); konum(0);
  });
  function konum(t){ if (!yol) return; const L = yol.getTotalLength(), p = yol.getPointAtLength(L * t); boncuk.setAttribute('transform', `translate(${p.x} ${p.y})`); }
  let simdi = 0, hedef = 0, raf;
  function git(t){ hedef = t; cancelAnimationFrame(raf); const adim = () => { simdi += (hedef - simdi) * .06; konum(simdi); if (Math.abs(hedef - simdi) > .002) raf = requestAnimationFrame(adim); }; adim(); }
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    ol.querySelectorAll('.gerd-adim').forEach(x => x.classList.toggle('etkin', x === e.target));
    const i = [...ol.children].indexOf(e.target);
    const yer = e.target.dataset.yer || '';
    git(/Medine/.test(yer) && i >= 2 ? 1 : (i >= 3 ? 1 : 0));
    if (svg) svg.querySelectorAll('.yer').forEach(y => y.classList.toggle('secili', y.dataset.id === (/Bedir/.test(yer) ? 'bedir' : /Medine/.test(yer) && i >= 3 ? 'medine' : '')));
  }), {rootMargin: '-45% 0px -45% 0px'});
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
  if (n === 136 || n === 137) { S.innerHTML = `<p class="yol-yazi">s. ${n}</p><h3>Kitaptaki harita açılımı</h3><p>Bu sitenin kâğıttaki hâli. <a href="#atlas">Haritanın canlısına gidin.</a></p>`; return; }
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
$('#sayfaSonuc').addEventListener('click', e => { const b = e.target.closest('[data-durak-ac]'); if (b) { geziSira = -1; durakAc(b.dataset.durakAc); } });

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
  if ((m = h.match(/^#durak-(.+)$/)) && DURAK[m[1]]) { $('#atlas').scrollIntoView(); durakAc(m[1]); }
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
