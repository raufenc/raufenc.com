(() => {
'use strict';
const V = window.V;
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ADRES = 'raufenc.com/hazretihatice';
// Kitabın Misvâk'taki ürün sayfası açılınca yalnız bu satır değişir.
const SATIN = 'https://www.kitapyurdu.com/kitap/islamda-kadinin-izzeti-hz-hatice-ra/778773.html?publisher_id=1723';
const TOPLAM = 144;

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
  {ad: 'Mina', yer: 'mina', tur: 'nokta', olcek: 'mekke', durak: 'hira', sayfa: '66'},
];
const YOLLAR = {
  busra: {n: [[39.826, 21.423], [39.55, 22.6], [39.611, 24.468], [38.9, 25.9], [37.9, 26.9], [36.6, 28.4], [36.2, 30.0], [36.48, 32.52]], kesik: 26},
  sam: {n: [[39.826, 21.423], [39.3, 22.9], [38.95, 24.2], [38.3, 25.6], [37.4, 27.0], [36.9, 28.6], [37.1, 30.0], [37.5, 30.9]], kesik: 14},
  yemen: {n: [[39.826, 21.423], [40.6, 20.2], [41.7, 18.6], [42.9, 17.0], [44.21, 15.35]], kesik: 26},
  habes: {n: [[39.826, 21.423], [39.2, 20.9], [38.4, 18.6], [38.6, 16.2], [38.7, 14.6]], kesik: 9},
  gerd: {n: [[39.826, 21.423], [39.55, 22.6], [39.4, 23.6], [39.611, 24.468]], kesik: 0},
  hira: {n: [[39.8272, 21.4237], [39.833, 21.434], [39.845, 21.446], [39.8611, 21.4578]], kesik: 0.09, mekke: true},
  donus: {n: [[39.8611, 21.4578], [39.845, 21.446], [39.833, 21.434], [39.8272, 21.4237]], kesik: 0, mekke: true},
};
const KARE = {
  giris: {lon: 39.3, lat: 22.4, d: 2350, egim: 50, yon: -6},
  mekke: {lon: 39.83, lat: 21.5, d: 560, egim: 46, yon: 8},
  yemen: {lon: 42.2, lat: 18.4, d: 1300, egim: 46, yon: 20},
  busra: {lon: 38.0, lat: 27.0, d: 2150, egim: 44, yon: -10},
  meysere: {lon: 38.4, lat: 26.2, d: 1900, egim: 42, yon: -4},
  'mekke-ev': {lon: 39.8272, lat: 21.4237, d: 5.5, egim: 40, yon: 15, mekke: 1},
  'kabe-mescit': {lon: 39.8262, lat: 21.4225, d: 3.0, egim: 46, yon: -35, mekke: 1},
  hira: {lon: 39.855, lat: 21.452, d: 7, egim: 27, yon: 215, mekke: 1},
  donus: {lon: 39.836, lat: 21.434, d: 7.5, egim: 30, yon: 38, mekke: 1},
  varaka: {lon: 39.824, lat: 21.421, d: 6, egim: 34, yon: 30, mekke: 1},
  'ilk-iman': {lon: 39.8272, lat: 21.4237, d: 4.2, egim: 30, yon: 160, mekke: 1},
  selam: {lon: 39.846, lat: 21.441, d: 9, egim: 36, yon: 300, mekke: 1},
  habesistan: {lon: 38.7, lat: 17.7, d: 1500, egim: 46, yon: 10},
  boykot: {lon: 39.8302, lat: 21.4246, d: 3.0, egim: 38, yon: 95, mekke: 1},
  'hacun-defin': {lon: 39.8288, lat: 21.4327, d: 3.6, egim: 30, yon: 160, mekke: 1},
  bedir: {lon: 39.0, lat: 23.55, d: 430, egim: 44, yon: -25},
  medine: {lon: 39.35, lat: 23.1, d: 850, egim: 46, yon: -12},
  'hacun-fetih': {lon: 39.8288, lat: 21.429, d: 4.8, egim: 24, yon: 2, mekke: 1},
  son: {lon: 39.4, lat: 22.9, d: 2050, egim: 50, yon: 0},
};
// z: zaman şeridindeki devir (yalnız kitabın anlattığı sıraya göre; yıl uydurulmaz)
const DEVIR = ['Nübüvvetten önce', 'Nübüvvet', 'Mekke yılları', 'Hicret ve sonrası'];
const ADIM = [
  {k: 'giris'},
  {k: 'mekke', d: 'mekke', z: 0},
  {k: 'yemen', d: 'yemen', yol: 'yemen', z: 0},
  {k: 'busra', d: 'sam-busra', a: [0], yol: 'busra', z: 0, ad: 'Busrâ', b: 'Amcasıyla ilk yolculuk'},
  {k: 'meysere', d: 'sam-busra', a: [1, 2], yol: 'sam', z: 0, sec: false, ad: 'Şam diyarı', b: 'Hatice validemizin malıyla ticaret'},
  {k: 'mekke-ev', d: 'mekke-ev', z: 0},
  {k: 'kabe-mescit', d: 'kabe-mescit', z: 0},
  {k: 'hira', d: 'hira', yol: 'hira', z: 1},
  {k: 'donus', d: 'donus', yol: 'donus', z: 1, sec: 'mekke-ev'},
  {k: 'varaka', d: 'varaka', z: 1, sec: false},
  {k: 'ilk-iman', d: 'ilk-iman', z: 1, sec: 'mekke-ev'},
  {k: 'selam', d: 'selam', yol: 'hira', z: 1, sec: 'hira'},
  {k: 'habesistan', d: 'habesistan', yol: 'habes', z: 2},
  {k: 'boykot', d: 'boykot', z: 2},
  {k: 'hacun-defin', d: 'hacun', a: [0, 2], ad: 'Hacûn', b: 'Bir veda', z: 2},
  {k: 'bedir', d: 'bedir', z: 3},
  {k: 'medine', d: 'medine', yol: 'gerd', z: 3},
  {k: 'hacun-fetih', d: 'hacun', a: [1], ad: 'Hacûn', b: 'Aynı tepe, bir sancak', z: 3},
  {k: 'son'},
];
const DURAK_ADIM = {}; ADIM.forEach((a, i) => { if (a.d && !(a.d in DURAK_ADIM)) DURAK_ADIM[a.d] = i; });
DURAK_ADIM.mina = DURAK_ADIM.hira;

// ---------- kitabın 144 sayfası ----------
// Sitede kitaptan bir cümlesi bulunan sayfalar (dipnotlar sayılmaz)
const SITEDE = new Set();
V.duraklar.forEach(d => d.alintilar.forEach(a => SITEDE.add(a.sayfa)));
V.gerdanlik.forEach(g => SITEDE.add(g.sayfa)); V.ev.forEach(e => SITEDE.add(e.sayfa));
V.tahkik.forEach(t => { SITEDE.add(t.yaygin_sayfa); SITEDE.add(t.kitap_sayfa); });
V.halka.forEach(h => SITEDE.add(h.alinti.sayfa)); V.kaside.forEach(b => b.s && SITEDE.add(b.s));
SITEDE.add(136); SITEDE.add(137);
const EK_SAYFA = {1: 'Besmele', 2: 'Künye', 3: 'İç kapak', 4: 'Boş sayfa', 5: 'İçindekiler', 6: 'İçindekiler', 136: 'Harita: Bir Bakışta, Hazreti Hatice’nin İzinde', 137: 'Harita: Yakın Plan, Mekke-i Mükerreme', 138: 'Kaynaklar', 139: 'Kaynaklar', 140: 'Bu Kitabı Okuyanlara', 141: 'Misvâk Kitaplığı', 142: 'Misvâk Kitaplığı', 143: 'Misvâk Kitaplığı', 144: 'Boş sayfa'};
const BOLUM = [[1, 18, 'Ön sayfalar'], [19, 42, 'Birinci Bölüm'], [43, 60, 'İkinci Bölüm'], [61, 82, 'Üçüncü Bölüm'], [83, 98, 'Dördüncü Bölüm'], [99, 128, 'Beşinci Bölüm'], [129, 137, 'Sonuç, Kaside, Harita'], [138, 144, 'Kaynaklar']];
function basliklar(n){
  if (EK_SAYFA[n]) return [EK_SAYFA[n]];
  const L = V.dizin.filter(x => x.bas <= n && n <= x.son).map(x => x.baslik);
  // en dar (o sayfaya özgü) başlık önce
  return L.sort((a, b) => { const A = V.dizin.find(x => x.baslik === a), B = V.dizin.find(x => x.baslik === b); return (A.son - A.bas) - (B.son - B.bas); });
}
let GORDU = new Set();
try { GORDU = new Set(JSON.parse(localStorage.getItem('hh-gordu') || '[]')); } catch (e) {}
function gorduEkle(liste){
  let yeni = false; liste.forEach(p => { if (p && !GORDU.has(p)) { GORDU.add(p); yeni = true; } });
  if (!yeni) return;
  try { localStorage.setItem('hh-gordu', JSON.stringify([...GORDU])); } catch (e) {}
  seritGuncelle();
}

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
    <p class="kicker">Kitaptaki yerler, kitabın kendi cümleleriyle</p>
    <h1>Hazreti Hatice</h1><p class="altbaslik">Müminlerin Annesi ve Bu Ümmetin İlk Mümini</p>
    <div class="ayrac"><span></span><b></b><span></span></div>
    <p class="giris">Mekke’deki bir evden Hira’ya, Şam diyarına, Habeşistan’a ve Hacûn’a… ${N} durakta, sayfa numaralarıyla.</p>
    <button class="dugme ana yol-basla tel" type="button" data-git="1">Yolculuğa başla ↓</button>
    <div class="iki-kapi">
      <form class="kapi kapi-sayfa" id="girisSayfa"><label for="girisNo">Kitap elinizde mi?</label><span class="kapi-satir">s. <input type="number" inputmode="numeric" min="1" max="${TOPLAM}" id="girisNo" placeholder="70" aria-label="Sayfa numarası"><button class="dugme ana" type="submit">Aç</button></span></form>
      <a class="kapi kapi-tani" href="#kitabin-ici"><span>Kitabı tanımak istiyorum</span><b>144 sayfaya bir bakış ↓</b></a>
    </div>
    <button class="dugme ana yol-basla" type="button" data-git="1">Yolculuğa başla</button>
    <p class="kaydir"><span>ya da kaydırın</span><i aria-hidden="true"></i></p>
  </div></article>`;
  if (A.k === 'son') return `<article class="adim adim-son" id="adim-son" data-i="${i}"><div class="adim-kart">
    <p class="kicker">Yolculuğun sonu</p><h2>Aynı tepe, iki gün</h2>
    <p class="ozet">Hatice validemizin defnedildiği Hacûn, yıllar sonra fetih sancağının dikildiği tepe oldu. Kitabın Sonuç bölümü bu sahneyle açılır (s. 129).</p>
    <div class="son-kitap"><img src="img/kapak.jpg" alt="" width="565" height="927" loading="lazy"><div>
      <p>Bu yolculuk kitabın yalnız bir kısmına dokundu. Rivayetlerin tartılışı, Hatice validemizin hatırası ve kaside kitapta, bütünüyle.</p>
      <div class="kart-alt"><a class="dugme ana" href="#kitabin-ici">Kitabın 144 sayfası ↓</a></div>
      <a class="son-bag" href="${SATIN}" target="_blank" rel="noopener">Kitapyurdu’nda incele</a>
    </div></div>
    <p class="son-diger"><a class="son-bag" href="kervan/">Kervan grubuna katıl</a><button class="son-bag" type="button" data-serbest>Haritayı kendin gez</button></p>
  </div></article>`;
  const d = DURAK[A.d], liste = A.a || d.alintilar.map((_, j) => j);
  const ol = d.olcek === 'mekke' ? 'Mekke' : 'Bölge';
  const not = A.k === 'hacun-fetih' ? `<p class="ozet not">${esc(V.hacun.not)}</p>` : '';
  const ilk = liste[0], kalan = liste.slice(1);
  const dn = (!A.a || A.k === 'hacun-defin') && (d.dipnotlar || []).length ? `<div class="kart-alt dn-satir">${dnDugmeleri(d.dipnotlar)}</div>` : '';
  return `<article class="adim" id="adim-${A.k}" data-i="${i}"><div class="adim-kart">
    <p class="kicker"><b>${i} / ${N}</b> · ${esc(DEVIR[A.z])} · s. ${esc(sayfalar(d, liste.map(j => d.alintilar[j])))}</p>
    <h2>${esc(A.ad || d.ad)}</h2><p class="adim-b">${esc(A.b || d.baslik)}</p>
    ${A.a ? '' : `<p class="ozet">${esc(d.ozet)}</p>`}
    ${alintiHTML(d, ilk)}${not}
    ${kalan.length ? `<details class="diger"><summary>Bu duraktan ${kalan.length === 1 ? 'bir nakil daha' : kalan.length + ' nakil daha'}</summary>${kalan.map(j => alintiHTML(d, j)).join('')}</details>` : ''}
    ${dn}
  </div></article>`;
}).join('');
// zaman şeridi: dört devir, her durak bir nokta
(function(){
  const z = $('#zaman');
  z.innerHTML = DEVIR.map((ad, e) => { const ic = ADIM.map((A, i) => [A, i]).filter(([A]) => A.z === e);
    return `<div class="z-devir" data-e="${e}" style="flex:${ic.length}"><span class="z-ad">${esc(ad)}</span><span class="z-noktalar">${ic.map(([A, i]) => `<button type="button" data-i="${i}" title="${esc(A.ad || DURAK[A.d].ad)}" aria-label="${esc(A.ad || DURAK[A.d].ad)}"></button>`).join('')}</span></div>`; }).join('');
  z.addEventListener('click', e => { const b = e.target.closest('button[data-i]'); if (!b) return; const el = document.getElementById('adim-' + ADIM[+b.dataset.i].k); if (el) el.scrollIntoView({behavior: 'smooth', block: 'center'}); });
})();

let S = null, aktif = -1, serbestAcik = false;
if (new URLSearchParams(location.search).has('bolum')) $('#yolculuk').style.display = 'none'; // deneme: harita olmadan bölümler

// ---------- sinematik açılış: kâğıt perde açılır, kamera Mekke'den bölgeye yükselir ----------
const ACILIS = (() => {
  const q = new URLSearchParams(location.search);
  let gordu = false; try { gordu = sessionStorage.getItem('hh-acilis') === '1'; } catch (e) {}
  if (q.has('acilis')) gordu = false;
  const azHareket = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (azHareket || gordu || location.hash || q.has('adim') || q.has('bolum') || scrollY > 40) return null;
  try { sessionStorage.setItem('hh-acilis', '1'); } catch (e) {}
  const p = document.createElement('div');
  p.className = 'acilis'; p.setAttribute('aria-hidden', 'true');
  p.innerHTML = `<div class="ac-yaprak ac-sol"></div><div class="ac-yaprak ac-sag"></div>
    <div class="ac-yazi"><p class="ac-ust">Okuma Atlası</p><h2 class="ac-ad">${[...'Hazreti Hatice'].map((h, i) => `<span style="--i:${i}">${h === ' ' ? '&nbsp;' : h}</span>`).join('')}</h2>
    <i class="ac-cizgi"></i><p class="ac-alt">Müminlerin Annesi ve Bu Ümmetin İlk Mümini</p><p class="ac-not">Mekke’deki bir evden başlıyoruz…</p></div>
    <button type="button" class="ac-gec">Geç ›</button>`;
  document.body.appendChild(p); document.body.classList.add('acilista');
  const t0 = performance.now(); let bitti = false, acildi = false, zaman = [];
  const YAKIN = {lon: 39.832, lat: 21.428, d: 7, egim: 22, yon: 40, mekke: 1};
  const DON = {lon: 39.836, lat: 21.432, d: 11, egim: 30, yon: 95, mekke: 1};
  function temizle(){ zaman.forEach(clearTimeout); zaman = []; ['wheel', 'touchmove', 'keydown'].forEach(o => removeEventListener(o, gec)); }
  function son(){ document.body.classList.remove('acilista'); p.classList.add('kapandi'); setTimeout(() => p.remove(), 900); }
  function gec(){ if (bitti) return; bitti = true; temizle(); if (S && aktif <= 0) S.git(KARE.giris, {sure: acildi ? 1.2 : 0}); son(); }
  p.querySelector('.ac-gec').addEventListener('click', gec);
  ['wheel', 'touchmove', 'keydown'].forEach(o => addEventListener(o, gec, {passive: true}));
  return {
    hazir(s){ // sahne geldi: yakın plana koy, perdeyi aç, yükselerek bölgeye çık
      if (bitti) return;
      if (s) s.git(YAKIN, {sure: 0});
      const bekle = Math.max(300, 2900 - (performance.now() - t0));
      zaman.push(setTimeout(() => { acildi = true; p.classList.add('acik'); if (s) s.git(DON, {sure: 3.2}); }, bekle));
      zaman.push(setTimeout(() => { if (s) s.git(KARE.giris, {sure: 6.5}); }, bekle + 3200));
      zaman.push(setTimeout(() => { bitti = true; temizle(); son(); }, bekle + 7400));
    },
    aktif: () => !bitti
  };
})();
if (ACILIS) setTimeout(() => { if (!S && ACILIS.aktif()) ACILIS.hazir(null); }, 9000); // sahne gelmezse perde yine açılsın
const kutu = $('#sahneKutu');
function adimaGit(i){
  if (i === aktif || !S) { aktif = i; isaretle(i); return; }
  aktif = i; const A = ADIM[i];
  S.git(KARE[A.k]);
  S.yollariGizle();
  if (A.yol) S.yol(A.yol, {goster: true, ilerle: 1});
  if (A.k === 'son') ['busra', 'yemen', 'habes', 'gerd'].forEach(y => S.yol(y, {goster: true, ilerle: 1}));
  S.sec(A.sec === false ? null : (A.sec || A.d || null));
  isaretle(i);
}
function adimaKay(i){ const el = document.getElementById('adim-' + ADIM[Math.max(0, Math.min(ADIM.length - 1, i))].k); if (el) el.scrollIntoView({behavior: 'smooth', block: 'start'}); }
document.addEventListener('click', e => { const b = e.target.closest('[data-git]'); if (b) adimaKay(+b.dataset.git); });
function isaretle(i){
  const A = ADIM[i];
  $('#tcNo').textContent = A.d ? `${i}/${N}` : ''; $('#tcBaslik').textContent = A.d ? (A.ad || DURAK[A.d].ad) : (A.k === 'son' ? 'Yolculuğun sonu' : '');
  $('#tcGeri').disabled = i <= 1; $('#tcIleri').disabled = i >= ADIM.length - 1;
  cubukGuncelle();
  document.querySelectorAll('#zaman button[data-i]').forEach(b => { const j = +b.dataset.i; b.classList.toggle('on', j === i); b.classList.toggle('gecti', j < i); });
  document.querySelectorAll('#zaman .z-devir').forEach(d => d.classList.toggle('on', A.z !== undefined && +d.dataset.e === A.z));
  $('#zaman').classList.toggle('gizli', A.z === undefined);
  document.querySelectorAll('.adim').forEach(x => x.classList.toggle('etkin', +x.dataset.i === i));
  if (A.d) { const d = DURAK[A.d]; gorduEkle((A.a || d.alintilar.map((_, j) => j)).map(j => d.alintilar[j].sayfa)); }
}
const gozcu = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) adimaGit(+e.target.dataset.i); }), {rootMargin: '-48% 0px -48% 0px'});
document.querySelectorAll('.adim').forEach(a => gozcu.observe(a));

function serbestAc(){
  if (!S) return; serbestAcik = true;
  kutu.classList.add('serbest'); document.body.classList.add('kilit'); $('#serbestCubuk').hidden = false;
  S.serbest(true); S.yollariGizle(); ['busra', 'sam', 'yemen', 'habes', 'gerd', 'hira'].forEach(y => S.yol(y, {goster: true, ilerle: 1}));
  S.boyutla(); cubukGuncelle();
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

const ustPay = () => { const z = $('#zaman'), u = $('#ust'); return innerWidth < 760 && z && !z.classList.contains('gizli') ? z.offsetTop + z.offsetHeight + 4 : (u ? u.offsetHeight : 0); };
import('./uc/sahne.js?v=4').then(m => m.kur({tuval: $('#tuval'), katman: $('#etiketler'), onYerSec: id => durakAc(id), ustPay})).then(s => {
  $('#yukleniyor').remove();
  if (!s) { kutu.classList.add('webgl-yok'); if (ACILIS && ACILIS.aktif()) ACILIS.hazir(null); return; }
  S = s;
  for (const [ad, y] of Object.entries(YOLLAR)) S.yolKur(ad, y.n, {mekke: !!y.mekke, kesik: y.kesik});
  for (const e of ETIKET) { const [lon, lat] = e.yer ? YER[e.yer] : [e.lon, e.lat]; S.etiket({...e, lon, lat}); }
  const i = aktif < 0 ? 0 : aktif; aktif = -1; adimaGit(i);
  if (ACILIS && ACILIS.aktif() && i === 0) ACILIS.hazir(S);
  if (pendingDurak) { durakAc(pendingDurak); pendingDurak = null; }
  const qa = new URLSearchParams(location.search).get('adim'); if (qa) { gozcu.disconnect(); document.querySelectorAll('.adim').forEach((x, j) => { if (j !== +qa) x.remove(); }); aktif = -1; adimaGit(+qa); S.git(KARE[ADIM[+qa].k], {sure: 0}); setTimeout(() => Object.values(S._yollar).forEach(y => { y.gor = y.gorHedef; y.simdi = y.hedef; S.kirlet(); }), 300); document.documentElement.style.scrollBehavior = 'auto'; scrollTo(0, 0); setTimeout(() => scrollTo(0, 0), 500); document.querySelector('.adim')?.classList.add('etkin'); }
}).catch(err => { console.error(err); if (ACILIS && ACILIS.aktif()) ACILIS.hazir(null); const y = $('#yukleniyor'); if (y) y.textContent = 'Harita bu cihazda açılamadı.'; kutu.classList.add('webgl-yok'); });
let pendingDurak = null;
const ust = $('#ust'), ycl = $('#yolculuk');
addEventListener('scroll', () => { ust.classList.toggle('dolu', scrollY > ycl.offsetHeight - innerHeight * .6); cubukGuncelle(); }, {passive: true});
// telefon alt çubuğu: yolculukta durak geçişi, aşağıda kitap ve sayfa
function cubukGuncelle(){
  const c = $('#telCubuk'); if (!c) return;
  const yolda = ycl.getBoundingClientRect().bottom > innerHeight * .55;
  const kip = serbestAcik ? '' : yolda ? (aktif > 0 ? 'yol' : '') : 'alt';
  if (c.dataset.kip !== kip) c.dataset.kip = kip;
}
$('#tcGeri').onclick = () => adimaKay(aktif - 1);
$('#tcIleri').onclick = () => adimaKay(aktif + 1);
$('#tcGez').onclick = () => serbestAc();
$('#tcSayfa').onclick = e => { e.preventDefault(); $('#kitabin-ici').scrollIntoView({behavior: 'smooth'}); setTimeout(() => $('#sayfaNo').focus({preventScroll: true}), 700); };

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
  const SECME = new Set([1, 3, 4, 5, 7, 14, 21, 34, 37, 38, 42, 45, 55, 57]);
  $('#beyitler').classList.add('kisa');
  $('#beyitler').innerHTML = K.map(b => `<li class="beyit${SECME.has(b.n) ? ' secme' : ''}" data-n="${b.n}" tabindex="0"><span class="no">${b.n}</span><div><p class="m">${esc(b.tr[0])}</p><p class="m m2">${esc(b.tr[1])}</p>${b.ar ? `<p class="ar" lang="ar">${esc(b.ar[0])} ۝ ${esc(b.ar[1])}</p>` : ''}</div></li>`).join('');
  const bas = new Date(new Date().getFullYear(), 0, 0), gun = Math.floor((Date.now() - bas) / 864e5);
  const b = K[gun % K.length];
  $('#gununBeyti').innerHTML = `<p class="kicker">Günün beyti · ${b.n}. beyit${b.s ? ' · s. ' + b.s : ''}</p><p class="m">${esc(b.tr[0])}</p><p class="m">${esc(b.tr[1])}</p><div class="kart-alt" style="justify-content:center"><button class="dugme" id="gbPaylas">Paylaş</button></div>`;
  $('#gbPaylas').onclick = () => paylasKarti({ust: 'KASİDE · ' + b.n + '. BEYİT', metin: b.tr[0] + '\n' + b.tr[1], sayfa: b.s, siir: true});
  $('#arapcaGoster').onchange = e => $('#beyitler').classList.toggle('arapca', e.target.checked);
  $('#bütünKaside').onclick = e => { const k = $('#beyitler').classList.toggle('kisa'); e.target.textContent = k ? `Bütün ${K.length} beyti göster` : 'Yalnız seçme beyitler'; };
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

// ---------- Kitabın 144 sayfası (şerit + sayfa bulucu) ----------
function sayfaNakilleri(n){
  const L = [];
  V.duraklar.forEach(d => d.id !== 'mina' && d.alintilar.forEach(a => a.sayfa === n && L.push({metin: a.metin, kaynak: 'Haritada: ' + d.ad, durak: d.id})));
  V.gerdanlik.forEach(g => g.sayfa === n && L.push({metin: g.metin, kaynak: 'Gerdanlığın Yolu', bag: '#gerdanlik'}));
  V.ev.forEach(e => e.sayfa === n && L.push({metin: e.metin, kaynak: 'Bu Evde Büyüyenler', bag: '#ev'}));
  V.tahkik.forEach(t => { if (t.yaygin_sayfa === n) L.push({metin: t.yaygin, kaynak: 'Tahkik Terazisi', bag: '#tahkik'}); if (t.kitap_sayfa === n) L.push({metin: t.kitap, kaynak: 'Tahkik Terazisi', bag: '#tahkik'}); });
  V.halka.forEach(h => h.alinti.sayfa === n && L.push({metin: h.alinti.metin, kaynak: 'Okuma Halkası', bag: '#halka'}));
  const T = []; return L.filter(x => { if (T.some(t => t.includes(x.metin) || x.metin.includes(t))) return false; T.push(x.metin); return true; });
}
function sayfaGoster(n, kaydir){
  const K = $('#sayfaSonuc');
  document.querySelectorAll('#serit button.on').forEach(b => b.classList.remove('on'));
  if (!(n >= 1 && n <= TOPLAM)) { K.innerHTML = `<p class="aciklama">Kitap ${TOPLAM} sayfa. 1 ile ${TOPLAM} arasında bir sayı deneyin.</p>`; return; }
  const kutu = document.querySelector(`#serit button[data-n="${n}"]`); if (kutu) kutu.classList.add('on');
  const B = basliklar(n), bolum = BOLUM.find(b => b[0] <= n && n <= b[1]);
  let h = `<p class="yol-yazi">Kitapta s. ${n} · ${esc(bolum[2])}</p><h3>${esc(B[0] || '')}</h3>`;
  if (B.length > 1) h += `<p class="ust-baslik">${B.slice(1).map(esc).join(' · ')}</p>`;
  if (n === 136 || n === 137) h += `<p>Bu sitenin kâğıttaki hâli: kitapta geçen yerler, sayfa numaralarıyla tek bir haritada.</p><div class="kart-alt"><a class="dugme ana" href="#yolculuk">Haritada yolculuğa dön</a></div>`;
  const N2 = sayfaNakilleri(n);
  N2.slice(0, 3).forEach(x => h += `<blockquote class="alinti"><p>${esc(x.metin)}</p><footer><span class="rozet">s. ${n}</span>${x.durak ? `<button class="dn-dugme" data-durak-ac="${x.durak}">${esc(x.kaynak)}</button>` : `<a class="dn-dugme" href="${x.bag}">${esc(x.kaynak)}</a>`}</footer></blockquote>`);
  if (n >= 131 && n <= 135) h += `<div class="kart-alt"><a class="dugme" href="#kaside">Kasideye git</a></div>`;
  const dn = Object.entries(V.dipnot).filter(([k, v]) => v[1] === n).map(([k]) => +k);
  if (dn.length) h += `<p class="kicker" style="margin-top:14px">Bu sayfanın dipnotları</p><div class="kart-alt" style="margin-top:4px">${dnDugmeleri(dn)}</div>`;
  if (!SITEDE.has(n) && !EK_SAYFA[n]) h += `<p class="kitapta">Bu sayfanın cümleleri sitede yok, kitapta. <a href="${SATIN}" target="_blank" rel="noopener">Kitapyurdu’nda incele →</a></p>`;
  K.innerHTML = h;
  if (SITEDE.has(n)) gorduEkle([n]);
  if (kaydir) K.scrollIntoView({behavior: 'smooth', block: 'nearest'});
}
(function(){
  $('#serit').innerHTML = BOLUM.map(([a, b, ad]) => { let k = ''; for (let n = a; n <= b; n++) k += `<button type="button" data-n="${n}" class="${SITEDE.has(n) ? 'var' : ''}" title="s. ${n} · ${esc(basliklar(n)[0] || '')}" aria-label="Sayfa ${n}"></button>`;
    return `<div class="s-bolum"><span class="s-ad">${esc(ad)}</span><div class="s-kutular">${k}</div></div>`; }).join('');
  $('#serit').addEventListener('click', e => { const b = e.target.closest('button[data-n]'); if (b) { $('#sayfaNo').value = b.dataset.n; sayfaGoster(+b.dataset.n, true); } });
  $('#sayfaForm').addEventListener('submit', e => { e.preventDefault(); sayfaGoster(+$('#sayfaNo').value, true); });
  $('#girisSayfa').addEventListener('submit', e => { e.preventDefault(); const n = +$('#girisNo').value; $('#sayfaNo').value = n; $('#kitabin-ici').scrollIntoView({behavior: 'smooth'}); setTimeout(() => sayfaGoster(n, true), 600); });
  $('#sayfaSonuc').addEventListener('click', e => { const b = e.target.closest('[data-durak-ac]'); if (b) durakAc(b.dataset.durakAc); });
  seritGuncelle();
})();
function seritGuncelle(){
  const s = $('#seritSayac'); if (!s) return;
  document.querySelectorAll('#serit button[data-n]').forEach(b => b.classList.toggle('gordu', GORDU.has(+b.dataset.n)));
  const g = [...GORDU].filter(n => SITEDE.has(n)).length;
  s.innerHTML = `Kitap <b>${TOPLAM}</b> sayfa. Bu sitede <b>${SITEDE.size}</b> sayfadan cümle var${g ? `, siz bunların <b>${g}</b> tanesini gördünüz` : ''}. Gerisi kitapta.`;
}
$('#satinAl').href = SATIN; document.querySelectorAll('[data-satin]').forEach(a => a.href = SATIN);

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
  else if ((m = h.match(/^#s(\d+)$/))) { $('#sayfaNo').value = m[1]; $('#kitabin-ici').scrollIntoView(); sayfaGoster(+m[1]); }
}
hashIsle();
// harita ve yazı tipleri yerleşince sayfa kayar; düz bölüm bağlantısını yeniden hizala
window.addEventListener('load', () => (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => setTimeout(() => {
  const h = decodeURIComponent(location.hash);
  if (/^#[a-z-]+$/.test(h)) { const el = document.getElementById(h.slice(1)); if (el) el.scrollIntoView(); }
}, 350)));
})();
