// Zil Çaldı: motor (sahne, kamera, konuşma, seçim, ışık, kart, defter, ses)
const V = window.ILMEK;
// ders kitabının dokuma benzetmesine dayanan iki cümle oyunda sadeleşir
for (const [i, n] of [['ogrenme-ciktisi', 'Dersin hedef cümlesi. Bir bilgi ile bir beceri bağlanınca doğar.'], ['orgu', 'Beceriler, eğilimler ve değerler yan yana dizilmez, birbirinin içinden geçer. Metnin kendi benzetmesidir.']]) V.K.find(k => k.id === i).n = n;
const Kid = Object.fromEntries(V.K.map(k => [k.id, k]));
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const rast = n => Math.random() * n | 0, kar = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = rast(i + 1); [a[i], a[j]] = [a[j], a[i]] } return a };
const az = matchMedia('(prefers-reduced-motion: reduce)').matches, HIZ = +new URLSearchParams(location.search).get('hiz') || 1;
const bekle = ms => new Promise(r => setTimeout(r, ms / HIZ));
const sayac = (a, b) => window.sayac?.olay(a, b);
const RENK = { temel: '#a86d33', profil: '#c9502f', bilgi: '#2f5f8f', beceri: '#c03a2b', egilim: '#b97a08', sdb: '#8a3f74', deger: '#3f7a4d', okur: '#1d7f8c', ders: '#6b4a2e' };
/* poz ölçüleri: [boy oranı, gövde merkezi] */
const OLCU = {"kerem":[[0.9811,0.601],[1.0,0.498],[1.1279,0.608],[0.9722,0.561]],"ayse":[[0.9883,0.522],[1.0,0.484],[1.1425,0.539],[0.9942,0.551]],"omer":[[1.0119,0.501],[1.0,0.486],[1.1254,0.589],[0.9892,0.545]],"zeynep":[[0.9635,0.563],[1.0,0.533],[1.1461,0.535],[0.9753,0.578]],"yusuf":[[1.0011,0.516],[1.0,0.5],[0.9821,0.613],[1.0022,0.64]]};
const KISI = { kerem: { ad: 'Kerem', x: 10, r: '#2c4a73', ses: 210 }, ayse: { ad: 'Ayşe', x: 30, r: '#b9820f', ses: 330 }, omer: { ad: 'Ömer', x: 50, r: '#5d7a4c', ses: 250 }, zeynep: { ad: 'Zeynep', x: 70, r: '#6b3a66', ses: 370 }, yusuf: { ad: 'Yusuf', x: 90, r: '#c03a2b', ses: 190 } };
const SIRA = Object.keys(KISI), POZ = { sonuk: 0, sakin: 1, parlak: 2, dusunen: 3 };
/* ——— kayıt ——— */
const AD = 'zil.v1', BOS = () => ({ s: 0, i: {}, k: [], r: 0, b: 0, m: 0 });
let D = (() => { try { return { ...BOS(), ...JSON.parse(localStorage.getItem(AD)) } } catch { return BOS() } })();
const kaydet = () => { try { localStorage.setItem(AD, JSON.stringify(D)) } catch {} };
const isikTop = k => Math.min(3, Object.values(D.i).reduce((a, s) => a + (s[k] || 0), 0)), isikHep = () => SIRA.reduce((a, k) => a + isikTop(k), 0);
/* ——— ses ——— */
const Ses = (() => {
  let c, ana, acik = (() => { try { return localStorage.getItem('zil.ses') !== '0' } catch { return true } })(), muz;
  const kur = () => { if (c) return c.resume(); const A = window.AudioContext || window.webkitAudioContext; if (!A) return; c = new A(); ana = c.createGain(); ana.gain.value = acik ? .9 : 0; const k = c.createDynamicsCompressor(); ana.connect(k); k.connect(c.destination); muzik() };
  const nota = (f, t = 0, s = .2, g = .2, tip = 'sine', kay = 1) => { if (!c) return; const o = c.createOscillator(), v = c.createGain(), z = c.currentTime + t; o.type = tip; o.frequency.setValueAtTime(f, z); if (kay !== 1) o.frequency.exponentialRampToValueAtTime(f * kay, z + s); v.gain.setValueAtTime(.0001, z); v.gain.linearRampToValueAtTime(g, z + .006); v.gain.exponentialRampToValueAtTime(.0001, z + s); o.connect(v); v.connect(ana); o.start(z); o.stop(z + s + .03) };
  const hisir = (s = .25, g = .12, f = 1800, t = 0) => { if (!c) return; const n = c.createBufferSource(), b = c.createBuffer(1, c.sampleRate * s, c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 1.6); const q = c.createBiquadFilter(), v = c.createGain(); q.type = 'bandpass'; q.frequency.value = f; q.Q.value = .7; v.gain.value = g; n.buffer = b; n.connect(q); q.connect(v); v.connect(ana); n.start(c.currentTime + t) };
  // tel: Karplus-Strong tınısı
  const tel = (f, t, g) => { const N = c.sampleRate / f | 0, L = c.sampleRate * 1.5 | 0, b = c.createBuffer(1, L, c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < N; i++) d[i] = (Math.random() * 2 - 1) * .8; for (let i = N; i < L; i++) d[i] = (d[i - N] + d[i - N + 1]) * .4965; const n = c.createBufferSource(), v = c.createGain(), q = c.createBiquadFilter(); q.type = 'lowpass'; q.frequency.value = 2300; v.gain.value = g; n.buffer = b; n.connect(q); q.connect(v); v.connect(ana); n.start(t) };
  const DIZI = [[0, 7, 12, 14, 15, 14, 12, 7], [0, 7, 10, 12, 14, 12, 10, 7], [-4, 3, 8, 10, 12, 10, 8, 3], [-2, 5, 10, 12, 14, 17, 14, 10]];
  const muzik = () => { let m = 0, z = c.currentTime + .6; clearInterval(muz); muz = setInterval(() => { if (document.hidden) { z = Math.max(z, c.currentTime + .3); return } while (z < c.currentTime + .8) { const d = DIZI[(m >> 3) % 4], n = d[m % 8]; if (Math.random() > .16 || m % 8 === 0) tel(196 * 2 ** (n / 12), z, m % 8 === 0 ? .15 : .085); if (m % 16 === 12 && Math.random() > .4) tel(392 * 2 ** (d[3 + rast(3)] / 12), z + .15, .06); z += .31; m++ } }, 250) };
  return {
    kur, get acik() { return acik }, cevir() { acik = !acik; try { localStorage.setItem('zil.ses', acik ? 1 : 0) } catch {} kur(); if (ana) ana.gain.setTargetAtTime(acik ? .9 : 0, c.currentTime, .05); return acik },
    hece: f => nota(f * (.94 + Math.random() * .14), 0, .055, .05, 'triangle'), dokun: () => { hisir(.05, .1, 2600); nota(520, 0, .06, .06) }, kagit: () => hisir(.38, .2, 1400), pat: () => nota(300, 0, .14, .2, 'triangle', .6),
    dogru: () => [523, 659, 784].forEach((f, i) => nota(f, i * .075, .3, .13, 'triangle')), isik: () => [659, 880, 1109, 1319].forEach((f, i) => nota(f, i * .06, .5, .09)), yanlis: () => { nota(220, 0, .22, .14, 'triangle', .8); nota(165, .12, .3, .14, 'triangle', .8) },
    hop: () => nota(300, 0, .16, .16, 'sine', 2), kart: () => { hisir(.3, .14, 2400); [392, 523, 659, 1046].forEach((f, i) => nota(f, .08 + i * .09, .7, .1, 'triangle')) }, tik: () => nota(1100, 0, .03, .06, 'square'), su: () => nota(900, 0, .16, .12, 'sine', .45), deklansor: () => { hisir(.05, .35, 3800); hisir(.07, .25, 2600, .07) },
    zil: () => { for (let i = 0; i < 16; i++) [1480, 2210, 2960].forEach((f, j) => nota(f, i * .07, .24, .075 / (j + 1), 'triangle')) },
    cingirak: () => { for (const [t, g] of [[0, 1], [.17, .7], [.3, .9], [.52, .5]]) [1870, 2650, 3930].forEach((f, j) => nota(f * (1 + Math.random() * .01), t, .5, .1 * g / (j + 1))) },
  };
})();
/* ——— sahne ——— */
const dunya = $('#dunya'), alt = $('#alt'), alan = $('#alan');
for (const [i, k] of SIRA.entries()) {
  const e = document.createElement('div'); e.className = 'kisi yok'; e.dataset.k = k; e.dataset.i = 0; e.style.left = KISI[k].x + '%';
  e.innerHTML = `<div class="hale"></div><div class="zip"><div class="b">${[1, 2, 3, 4].map((p, j) => `<img src="img/${k}-${p}.webp" alt="" style="height:calc(var(--kh)*${OLCU[k][j][0]});transform:${k === 'kerem' && j === 2 ? `translateX(-${(1 - OLCU[k][j][1]) * 100}%) scaleX(-1)` : `translateX(-${OLCU[k][j][1] * 100}%)`}"${j === 1 ? ' class="on"' : ''}>`).join('')}</div></div>`;
  dunya.append(e); KISI[k].e = e;
}
const yuz = $('#yuzler'); yuz.innerHTML = SIRA.map(k => `<div data-k="${k}" title="${KISI[k].ad}"><img src="img/${k}-yuz.webp" alt="${KISI[k].ad}"><i><b></b><b></b><b></b></i></div>`).join('');
const yuzYaz = () => SIRA.forEach(k => { const n = isikTop(k), e = $(`[data-k=${k}]`, yuz); e.dataset.i = n; $$('b', e).forEach((b, i) => b.classList.toggle('v', i < n)); KISI[k].e.dataset.i = n });
function poz(k, p, zip = true) { const e = KISI[k].e, n = POZ[p]; $$('img', e).forEach((i, j) => i.classList.toggle('on', j === n)); if (zip && !az) { e.classList.remove('zipla'); void e.offsetWidth; e.classList.add('zipla') } e.classList.toggle('kalkik', n === 2) }
function kamera(x = 50) { const W = dunya.offsetWidth, w = innerWidth; dunya.style.transform = `translateX(${Math.round(Math.max(w - W, Math.min(0, w / 2 - W * x / 100)))}px)`; dunya.dataset.x = x }
addEventListener('resize', () => kamera(+dunya.dataset.x || 50));
function yer(liste = {}, arka) { // yer({ayse:50, kerem:[30,'sonuk']}) : sahnedekiler
  for (const k of SIRA) { const v = liste[k], e = KISI[k].e; if (v == null) e.classList.add('yok'); else { const [x, p] = Array.isArray(v) ? v : [v]; e.style.left = x + '%'; KISI[k].sx = x; e.classList.remove('yok'); poz(k, p || 'sakin', false) } }
  if (arka) mekan(arka);
}
const sinifta = (p = {}) => yer(Object.fromEntries(SIRA.map(k => [k, [KISI[k].x, p[k]]])), 'sinif');
function mekan(ad) { if (dunya.dataset.m === ad) return; dunya.dataset.m = ad; const y = $('.ark', dunya), n = new Image(); n.className = 'ark'; n.alt = ''; n.src = `img/${ad}.webp`; n.style.opacity = 0; y.after(n); requestAnimationFrame(() => requestAnimationFrame(() => n.style.opacity = 1)); setTimeout(() => y.remove(), 800); $('#sira').hidden = ad !== 'sinif'; dunya.style.setProperty('--yk', ad === 'sinif' ? '9vh' : '0vh') }
const bulanik = v => dunya.classList.toggle('bulanik', v);
/* ——— konuşma ve seçim ——— */
let kon = null;
const dokunus = () => new Promise(r => { const f = e => { if (e.type === 'keydown' && ![' ', 'Enter', 'ArrowRight'].includes(e.key)) return; if (e.target.closest?.('#ust,#defter,#kartkat')) return; if (e.type === 'keydown') e.preventDefault(); removeEventListener('pointerup', f); removeEventListener('keydown', f); r() }; addEventListener('pointerup', f); addEventListener('keydown', f) });
async function soyle(k, m, p) {
  const o = k && KISI[k]; if (o) { if (p) poz(k, p); kamera(o.sx ?? o.x); SIRA.forEach(x => KISI[x].e.classList.toggle('onde', x === k)); o.e.classList.add('konusuyor') }
  kon?.remove(); kon = document.createElement('div'); kon.id = 'konus'; kon.tabIndex = -1; if (!k) kon.className = 'anlat'; if (o) kon.style.setProperty('--r', o.r);
  kon.innerHTML = `${o ? `<b class="kim">${o.ad}</b>` : k === 'ben' ? '<b class="kim" style="--r:#1f4f43">Siz</b>' : ''}<span class="sr" aria-live="polite">${esc(m)}</span><i class="ok"></i>`; alt.append(kon);
  const s = $('.sr', kon); if (!az && HIZ < 5) { s.setAttribute('aria-hidden', true); let bit = false; const t = dokunus().then(() => bit = true), h = [...m]; for (let i = 1; i <= h.length && !bit; i++) { s.innerHTML = esc(h.slice(0, i).join('')) + `<span class="kal">${esc(h.slice(i).join(''))}</span>`; if (i % 3 === 1 && /\p{L}/u.test(h[i - 1])) o ? Ses.hece(o.ses) : k === 'ben' && Ses.hece(150); await bekle(/[.!?…]/.test(h[i - 1]) ? 120 : 20) } s.textContent = m; s.removeAttribute('aria-hidden'); if (bit) await bekle(60); else { kon.classList.add('bitti'); o?.e.classList.remove('konusuyor'); await t; Ses.dokun(); return } }
  o?.e.classList.remove('konusuyor'); kon.classList.add('bitti'); await dokunus(); Ses.dokun();
}
const sus = () => { kon?.remove(); kon = null };
function sec(bas, liste) { // liste: [metin,...] → seçilenin özgün sırası
  sus(); const e = document.createElement('div'); e.id = 'secim'; e.innerHTML = (bas ? `<h3>${esc(bas)}</h3>` : '') + kar(liste.map((m, i) => `<button type="button" class="fis" data-n="${i}">${esc(m)}</button>`)).join(''); alt.append(e); Ses.kagit();
  return new Promise(r => $$('button', e).forEach(b => b.onclick = () => { Ses.dokun(); e.remove(); r(+b.dataset.n) }));
}
const alanAc = h => { sus(); alan.innerHTML = h; return alan.firstElementChild }, alanKapa = () => alan.innerHTML = '';
const kapa = el => { if (el.isConnected) alanKapa() }, asili = () => new Promise(() => {}); // geçilen oyunun arkada kalan adımları ekrana dokunmasın
function oyunla(f, yerine) { // her küçük oyun geçilebilir; kimse takılıp kalmaz
  const b = document.createElement('button'); b.type = 'button'; b.id = 'gec'; b.className = 'etiket'; b.textContent = 'Geç ›'; $('#oyun').append(b);
  return new Promise(r => { let bit = false; const son = v => { if (bit) return; bit = true; b.remove(); r(v) }; b.onclick = () => { Ses.kagit(); sayac('gecti', D.s + 1); $('#secim')?.remove(); sus(); alanKapa(); son(yerine) }; f().then(son) });
}
function konfeti(x, y, n = 26) { if (az) return; for (let i = 0; i < n; i++) { const p = document.createElement('i'), a = Math.random() * 6.3, h = 70 + Math.random() * 190; p.className = 'kf'; p.style.cssText = `left:${x}px;top:${y}px;background:${['#f5b62e', '#dc4f36', '#2f7f8f', '#4d7a45', '#fbf7ec'][i % 5]};width:${7 + rast(9)}px;height:${9 + rast(10)}px`; $('#oyun').append(p); p.animate([{ transform: 'none', opacity: 1 }, { transform: `translate(${Math.cos(a) * h}px,${Math.sin(a) * h - 90}px) rotate(${rast(500)}deg)`, opacity: 1, offset: .45 }, { transform: `translate(${Math.cos(a) * h * 1.25}px,${Math.sin(a) * h + 210}px) rotate(${rast(1100)}deg)`, opacity: 0 }], { duration: 1300 + rast(600), easing: 'cubic-bezier(.2,.7,.5,1)' }).onfinish = () => p.remove() } }
const dugme = (h, s = alan) => new Promise(r => { s.insertAdjacentHTML('beforeend', `<button type="button" class="ana">${h}</button>`); const b = s.lastElementChild; b.onclick = () => { Ses.dokun(); b.remove(); r() } });
/* ——— ışık ve kart ——— */
function isik(k, ad = 'a') { // her ışık sahne içinde bir kez sayılır
  const s = D.i[D.s + ad] ||= {}; if (!s[k]) { s[k] = 1; kaydet() } Ses.isik(); yuzYaz(); { const q = KISI[k].e, yk = q.classList.contains('yok'), b = (yk ? $(`[data-k=${k}]`, yuz) : $('img.on', q)).getBoundingClientRect(); konfeti(b.left + b.width / 2, b.top + b.height * (yk ? .5 : .3)) } const e = $(`[data-k=${k}]`, yuz); e.classList.remove('art'); void e.offsetWidth; e.classList.add('art');
}
const kartEkle = l => { let n = 0; for (const i of l) if (Kid[i] && !D.k.includes(i)) { D.k.push(i); n++ } kaydet(); $('#defterd b').textContent = D.k.length; return n };
const sadeAd = k => k.ad.replace(/ \((değer|eğilim|profil)\)/, '');
function kart(id, on, ek = []) { // adı en son söylenen şey
  sus(); const k = Kid[id], e = document.createElement('div'), y = ek.filter(i => !D.k.includes(i)); e.id = 'kartkat'; Ses.kart();
  e.innerHTML = `<div class="kart" style="--r:${RENK[k.a]}" role="dialog" aria-label="${esc(k.ad)}"><p class="on">${esc(on)}</p><h2>${esc(sadeAd(k))}</h2><p class="en" lang="en">${esc(k.en.replace(/ \(.*/, ''))}</p><p class="ne">${esc(k.n)}</p>${y.length ? `<p class="ek">Defterinize ayrıca: ${y.map(i => esc(sadeAd(Kid[i]))).join(', ')}</p>` : ''}<button type="button" class="ana s">Deftere koy</button></div>`;
  $('#oyun').append(e); kartEkle([id, ...ek]); const b = $('.ana', e); b.focus({ preventScroll: true });
  return new Promise(r => b.onclick = async () => { Ses.kagit(); $('.kart', e).classList.add('ucus'); await bekle(430); e.remove(); r() });
}
function kartBak(id, kapanis) { const k = Kid[id], e = document.createElement('div'); e.id = 'kartkat'; e.style.zIndex = 70; e.innerHTML = `<div class="kart bilgi" style="--r:${RENK[k.a]}"><h2 style="margin-top:0">${esc(sadeAd(k))}</h2><p class="en" lang="en">${esc(k.en)}</p><p class="ne">${esc(k.n)}</p><dl><div><dt>Hayattan</dt><dd>${esc(k.o)}</dd></div><div><dt>Ortak Metin, s. ${k.s}</dt><dd><em>“${esc(k.r)}”</em></dd></div>${k.sb ? `<div><dt>Basamakları</dt><dd>${k.sb.map(esc).join(' → ')}</dd></div>` : ''}${k.d ? `<div><dt>Dünyada</dt><dd>${esc(k.d)}</dd></div>` : ''}${k.f ? `<div><dt>İnce fark</dt><dd>${esc(k.f)}</dd></div>` : ''}</dl><button type="button" class="ana s">Kapat</button></div>`; $('#oyun').append(e); const kp = () => { e.remove(); kapanis?.focus() }; $('.ana', e).onclick = kp; e.onclick = x => { if (x.target === e) kp() }; e.onkeydown = x => { if (x.key === 'Escape') { x.stopPropagation(); kp() } }; $('.ana', e).focus({ preventScroll: true }) }
function defterAc() {
  if ($('#defter')) return; Ses.kagit(); const e = document.createElement('div'); e.id = 'defter'; const var_ = new Set(D.k);
  e.innerHTML = `<header><h2>Defteriniz <small style="font:700 20px GS;opacity:.8">${D.k.length} / ${V.K.length}</small></h2><button type="button" class="ana s" style="font-size:19px;padding:13px 20px 10px">Kapat</button></header><p>Günü yaşadıkça ve seksek oynadıkça dolar. Bir kavrama dokunun; tanımı, İngilizcesi ve dünyadaki benzeri açılır.</p>${Object.entries(V.AILE).map(([a, t]) => `<h3>${esc(t)}</h3><div class="gozler">${V.K.filter(k => k.a === a).map(k => var_.has(k.id) ? `<button type="button" class="goz" style="--r:${RENK[a]}" data-g="${k.id}">${esc(sadeAd(k))}<small lang="en">${esc(k.en.replace(/ \(.*/, ''))}</small></button>` : `<div class="goz kapali">…</div>`).join('')}</div>`).join('')}`;
  $('#oyun').append(e); $('header button', e).onclick = () => { Ses.kagit(); e.remove() }; e.onkeydown = x => { if (x.key === 'Escape') e.remove() }; $$('[data-g]', e).forEach(b => b.onclick = () => kartBak(b.dataset.g, b)); $('header button', e).focus({ preventScroll: true }); sayac('defter');
}
/* ——— perde ——— */
async function perde(bas, altm, r = '#dc4f36', r2 = '#f5b62e', arada, y = '#fff') {
  const p = $('#perde'); p.className = ''; void p.offsetWidth; p.style.cssText = `--r:${r2};--r2:${r};--y:${y}`; p.style.pointerEvents = 'auto'; $('div', p).innerHTML = `<h2>${bas}</h2><p>${altm}</p>`; Ses.kagit(); p.classList.add('ac'); await bekle(640); sus(); alanKapa(); bulanik(false); arada?.(); p.classList.add('yazili'); await bekle(1350); p.classList.remove('yazili'); await bekle(180); Ses.kagit(); p.classList.add('git'); p.classList.remove('ac'); await bekle(600); p.style.pointerEvents = ''; p.style.visibility = 'hidden'; p.className = ''; await bekle(700); p.style.visibility = '';
}
const saat = s => $('#saat').textContent = s;
