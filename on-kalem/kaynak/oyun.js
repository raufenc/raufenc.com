// On Kalem: oyun akışı, kayıt, ekran.
import { sahneKur, TUSLAR, KODLAR } from './sahne.js';
import { HEPSI, BASAMAKLAR, METINLER, NIYETLER, basamakHavuzu, metniBol, buyut } from './icerik.js';
import { ses } from './ses.js';

const $ = (q, k = document) => k.querySelector(q), $$ = (q, k = document) => [...k.querySelectorAll(q)];
const say = (...a) => window.sayac?.olay?.(...a);
const kacis = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

// ── Kayıt: yalnız bu cihazda ──
const ANAHTAR = 'onkalem-v1';
const bosKisi = () => ({ harf: {}, basamak: {}, rekor: 0, toplam: 0, niyet: '' });
let K = { kim: 'Misafir', kisiler: { Misafir: bosKisi() }, ses: true, kalem: true, boy: 'karisik' };
try { const o = JSON.parse(localStorage.getItem(ANAHTAR)); if (o?.kisiler?.[o.kim]) K = { ...K, ...o }; } catch {}
const yaz = () => { try { localStorage.setItem(ANAHTAR, JSON.stringify(K)); } catch {} };
const ben = () => K.kisiler[K.kim];

// ── Sahne ──
const tuval = $('#tuval'); let S = null, M = null, son = 0, dongu = 0, kapakta = true;
const tanit = ['MERHABA', 'KALEM', 'BALON', 'ŞİMŞEK', 'İLİM', 'KARPUZ', 'GÖKKUŞAĞI', 'EMEK', 'YANARDAĞ', 'KİTAP', 'MIKNATIS', 'GÖNÜL'];
const tanitAltin = new Set(['KALEM', 'İLİM', 'EMEK', 'KİTAP', 'GÖNÜL']);
let T0 = { n: 0, i: 0, s: .6 };

function carpti(i, altin) { if (M) ses.carpma(M.seri, altin); }
function yikildi(altin) { if (M) ses.yikilma(altin); }
async function kur() {
  try { await Promise.race([document.fonts.load('700 84px Rowdies', 'ĞŞİABC'), new Promise(r => setTimeout(r, 2500))]); } catch {}
  try { S = sahneKur(tuval, { carpti, yikildi, kayit: /kayit/.test(location.hash) }); }
  catch { document.body.classList.add('sahnesiz'); return; }
  S.kalemGoster = K.kalem; S.kapakta = true; olcu(); addEventListener('resize', olcu); document.body.classList.add('hazir');
  new IntersectionObserver(e => { kapakta = e[0].isIntersecting; uyan(); }).observe($('#kapak'));
  document.addEventListener('visibilitychange', uyan); S.kelimeKoy(tanit[0], false); uyan();
  if (/kayit/.test(location.hash)) window.__ok = { S, adim: dt => { akis(dt); S.adim(dt); }, dur() { cancelAnimationFrame(dongu); dongu = -1; }, get M() { return M; }, basla, bas, tanitSifir() { T0 = { n: 0, i: 0, s: .6 }; } };
}
function olcu() { S.boyut(innerWidth, innerHeight); }
function uyan() { if (dongu === -1) return; const gerek = !document.hidden && (M || kapakta); if (gerek && !dongu) { son = performance.now(); dongu = requestAnimationFrame(kare); } else if (!gerek && dongu) { cancelAnimationFrame(dongu); dongu = 0; } }
function kare(t) { dongu = requestAnimationFrame(kare); const dt = Math.min(.1, (t - son) / 1000); son = t; akis(dt); S.adim(dt); S.hizOlc(dt, innerWidth, innerHeight); }
function akis(dt) {
  if (M) { if (M.tur === 'dakika' && M.basladi && !M.bitti) { M.kalan -= dt; $('#kalan').textContent = Math.max(0, Math.ceil(M.kalan)); if (M.kalan <= 0) bitir(); } return; }
  // tanıtım: oyun kendi kendine oynar
  T0.s -= dt; if (T0.s > 0) return; const k = tanit[T0.n % tanit.length], h = k[T0.i]; S.sonraki(k[T0.i + 1] || null); const sonMu = T0.i === k.length - 1;
  S.at(h, T0.i, sonMu); S.seri(8 + (T0.n % tanit.length) * 11);
  if (sonMu) { T0.n++; T0.i = 0; T0.s = .62; const y = tanit[T0.n % tanit.length]; S.kelimeKoy(y, tanitAltin.has(y)); S.sonraki(y[0]); } else { T0.i++; T0.s = .15 + Math.random() * .07; }
}

// ── Kelime seçimi ──
function zorluk(h) { const q = ben().harf[h]; if (!q || q.n < 4) return 1; return 1 + 5 * (q.y / q.n) + Math.max(0, q.t - 380) / 300; }
function sec(havuz, onceki) {
  const aday = []; let t = 0; for (let i = 0; i < 14; i++) { const w = havuz[Math.random() * havuz.length | 0]; if (onceki.includes(w.h)) continue; let p = 0; for (const c of w.h) p += zorluk(c); p = (p / w.h.length) ** 2 * (w.altin ? .9 : 1); aday.push([w, p]); t += p; }
  let r = Math.random() * t; for (const [w, p] of aday) if ((r -= p) <= 0) return w; return aday[0]?.[0] || havuz[0];
}
function uret() {
  const q = M.gecmis.slice(-12);
  if (M.tur === 'basamak') { const { kel, uret } = M.havuz; if (!kel.length || (kel.length < 15 && Math.random() < .55) || M.adet < 3) return uret(); return sec(kel, q.slice(-Math.min(12, kel.length >> 1))); }
  const ilk = M.adet < 3; return sec(HEPSI.filter(w => ilk ? w.h.length <= 5 : K.boy === 'kisa' ? w.h.length <= 5 : K.boy === 'uzun' ? w.h.length >= 7 : true), q);
}
function doldur() { while (M.kuyruk.length < 3) { if (M.tur === 'metin') { const w = M.parca[M.sira++]; if (!w) break; M.kuyruk.push({ h: w.h, altin: M.altin, y: w.y }); } else { const w = uret(); M.gecmis.push(w.h); M.adet++; M.kuyruk.push(w); } } }

// ── Oyun ──
function basla(tur, secim = {}) {
  if (!S) return; ses.hazirla(); S.temizle(); M = { tur, ...secim, kuyruk: [], gecmis: [], adet: 0, sira: 0, i: 0, seri: 0, enSeri: 0, dogru: 0, yanlis: 0, ms: 0, sonT: 0, kelime: 0, hata: {}, yanlisUst: 0, kalan: 60 };
  let ad = { serbest: 'Serbest', dakika: 'Bir dakika' }[tur];
  if (tur === 'basamak') { M.havuz = basamakHavuzu(M.no); ad = `${M.no + 1}. ${BASAMAKLAR[M.no].ad}`; }
  if (tur === 'metin') { M.parca = metniBol(M.metin); if (!M.parca.length) { M = null; return; } ad = M.kaynak || 'Kendi metnin'; $('#metin').innerHTML = M.parca.map(p => `<span>${kacis(p.y)}</span>`).join(' '); }
  S.kapakta = false; document.body.className = 'hazir oyunda tur-' + tur; $('#mod').textContent = ad; $('#sonuc').hidden = true; $('#kalan').textContent = '60'; panelKapat();
  $('#sirada').hidden = tur !== 'basamak' || M.no >= BASAMAKLAR.length - 1;
  doldur(); koy(); S.seri(0); hud(); uyan(); tuval.focus({ preventScroll: true }); say('basladi', tur); dokunmaIpucu();
}
function koy() { const w = M.kuyruk[0]; M.i = 0; M.bosluk = false; S.kelimeKoy(w.h, w.altin); S.sonraki(w.h[0]); hedefYaz(); kuyrukYaz(); }
function kuyrukYaz() {
  if (M.tur === 'metin') { const n = M.sira - M.kuyruk.length; $$('#metin span').forEach((s, i) => { s.className = i < n ? 'bitti' : i === n ? 'simdi' : ''; }); const a = $('#metin .simdi'), m = $('#metin'); if (a && m.scrollHeight > m.clientHeight) m.scrollTop = a.offsetTop - m.clientHeight / 2; }
  else $('#kuyruk').innerHTML = M.kuyruk.slice(1, 3).map(w => `<span${w.altin ? ' class="altin"' : ''}>${w.h}</span>`).join('');
}
const PAD = { serce: 'serçe', yuzuk: 'yüzük', orta: 'orta', isaret: 'işaret', bas: 'başparmak' };
function hedefYaz() { const h = M.bosluk ? ' ' : M.kuyruk[0].h[M.i], t = TUSLAR[h], e = $('#parmak'); e.textContent = h === ' ' ? 'Başparmak · boşluk' : `${t.el === 'l' ? 'Sol' : 'Sağ'} ${PAD[t.parmak]} · ${h}`; e.style.setProperty('--r', `var(--${t.parmak})`); }
function hud() { const dk = M.ms / 60000; $('#seri b').textContent = M.seri; $('#hiz b').textContent = M.dogru > 7 ? Math.round(M.dogru / 5 / dk) : '–'; $('#adet b').textContent = M.kelime; }

function bas(kar, kod) { // kar: üretilen karakter, kod: fiziksel tuş
  if (!M || M.bitti) return; const w = M.kuyruk[0], beklenen = M.bosluk ? ' ' : w.h[M.i], gelen = kar === ' ' ? ' ' : buyut(kar || '');
  const dogru = gelen === beklenen || (kod && KODLAR[kod] === beklenen); const t = performance.now();
  if (!dogru && !TUSLAR[gelen] && !KODLAR[kod]) return;
  if (!dogru && gelen === ' ') return; // boşluk alışkanlığı ceza görmez
  M.basladi = true; const ara = M.sonT ? t - M.sonT : 0; if (ara) M.ms += Math.min(ara, 2500); M.sonT = t; ses.tus();
  if (!dogru) { M.yanlis++; M.yanlisUst++; M.seri = 0; S.seri(0); if (M.yanlisUst === 1 && beklenen !== ' ') { isle(beklenen, 1); M.hata[beklenen] = (M.hata[beklenen] || 0) + 1; } S.yanlis(TUSLAR[gelen] ? gelen : KODLAR[kod]); ses.yanlis(); hud(); return; }
  M.yanlisUst = 0; M.dogru++; M.seri++; M.enSeri = Math.max(M.enSeri, M.seri); S.seri(M.seri);
  if (beklenen === ' ') { S.bosluk(); S.bitir(); ses.yikilma(w.altin); return ilerle(); }
  if (ara && ara < 2500) isle(beklenen, 0, ara); else isle(beklenen, 0);
  const sonHarf = M.i === w.h.length - 1, bekle = M.tur === 'metin' && M.kuyruk.length > 1;
  S.at(beklenen, M.i, sonHarf && !bekle);
  if (!sonHarf) { M.i++; S.sonraki(w.h[M.i]); hedefYaz(); hud(); } else if (bekle) { M.bosluk = true; S.sonraki(' '); hedefYaz(); hud(); } else ilerle();
}
function isle(h, y, t) { const q = ben().harf[h] ??= { n: 0, y: 0, t: 380 }; if (y) q.y++; else q.n++; if (t) q.t += (t - q.t) * .12; if (q.n > 60) { q.n *= .6; q.y *= .6; } }
function ilerle() {
  M.kelime++; M.kuyruk.shift(); doldur(); hud(); ben().toplam = (ben().toplam || 0) + 1;
  if (M.tur === 'basamak' && M.kelime === 20) { ben().basamak[M.no] = 1; yaz(); basamakCiz(); }
  if (!M.kuyruk.length) { S.sonraki(null); M.bitti = true; kuyrukYaz(); setTimeout(() => M && bitir(), 1100); return; } koy();
}
function bitir() {
  if (!M) return; if (M.dogru < 3) return cik(); M.bitti = true; S.sonraki(null); const wpm = Math.round(M.dogru / 5 / (M.ms / 60000)), dog = Math.round(100 * M.dogru / (M.dogru + M.yanlis));
  const b = ben(), zor = Object.entries(M.hata).sort((a, b) => b[1] - a[1]).slice(0, 3).map(x => x[0]); let rek = '';
  if (M.tur === 'dakika') { if (wpm > b.rekor) { if (b.rekor) rek = `Kendi rekorunu geçtin: ${b.rekor} → ${wpm}`; b.rekor = wpm; } else rek = `En iyi dakikan: ${b.rekor}`; }
  yaz(); $('#s-hiz').textContent = wpm; $('#s-dog').textContent = '%' + dog; $('#s-seri').textContent = M.enSeri; $('#s-kel').textContent = M.kelime;
  $('#s-not').textContent = [rek, zor.length ? `Bu turda en çok zorlandığın: ${zor.join(', ')}. ${M.tur === 'metin' ? 'Serbest yazışta' : 'Sonraki turda'} biraz daha sık gelecek.` : 'Hiç takılmadan yazdın.'].filter(Boolean).join(' ');
  $('#s-niyet').hidden = !b.niyet; $('#s-niyet span').textContent = b.niyet; const g = METINLER[Math.random() < .5 ? 0 : 1].liste, q = g.filter(x => x.m.length < 100), z = q[Math.random() * q.length | 0]; $('#s-soz').innerHTML = `${kacis(z.m)}<cite>${kacis(z.k)}</cite>`;
  $('#s-devam').hidden = M.tur === 'dakika' || !M.kuyruk.length; $('#s-yeni').textContent = M.tur === 'metin' ? (M.sonrakiMetin ? 'Sıradaki metin' : 'Yeniden yaz') : 'Yeni tur';
  $('#sonuc').hidden = false; ($('#s-devam').hidden ? $('#s-yeni') : $('#s-devam')).focus(); ses.bitis(); say('bitti', M.tur);
}
function devam() { $('#sonuc').hidden = true; M.bitti = false; M.sonT = 0; S.sonraki(M.bosluk ? ' ' : M.kuyruk[0].h[M.i]); tuval.focus({ preventScroll: true }); }
function yeni() { const m = M; if (m.tur === 'metin') return m.sonrakiMetin ? metinAc(...m.sonrakiMetin) : basla('metin', { metin: m.metin, kaynak: m.kaynak, altin: m.altin }); basla(m.tur, { no: m.no }); }
function cik() { yaz(); M = null; S.temizle(); S.kapakta = true; document.body.className = 'hazir'; $('#sonuc').hidden = true; T0 = { n: T0.n, i: 0, s: .7 }; const y = tanit[T0.n % tanit.length]; S.kelimeKoy(y, tanitAltin.has(y)); S.sonraki(y[0]); uyan(); }
function metinAc(g, i) { const L = METINLER[g].liste, m = L[i]; basla('metin', { metin: m.m, kaynak: m.k, altin: true, sonrakiMetin: L.length > 1 ? [g, (i + 1) % L.length] : null }); }

// ── Girdi ──
addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || (e.altKey && !e.getModifierState('AltGraph'))) return; const yazida = /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName);
  if (e.key === 'Escape') { if (!$('#ayar').hidden) return panelKapat(); if (M) { e.preventDefault(); if ($('#sonuc').hidden) bitir(); else cik(); } return; }
  if (yazida || !S) return;
  if (M) { if (!$('#sonuc').hidden || e.key === 'Tab' || e.key === 'Enter') return; if (e.key.length === 1 || KODLAR[e.code]) { e.preventDefault(); if (!e.repeat) bas(e.key.length === 1 ? e.key : '', e.code); } return; }
  if (kapakta && scrollY < innerHeight * .5 && e.key.length === 1 && e.key !== ' ' && TUSLAR[buyut(e.key)] && !e.repeat && !e.target.closest('button,a,summary')) { e.preventDefault(); basla('serbest'); }
});
tuval.addEventListener('pointerdown', e => { if (!M || M.bitti) return; e.preventDefault(); ses.hazirla(); const h = S.tusBul(e.clientX, e.clientY); if (h) bas(h); });
function dokunmaIpucu() { if (!matchMedia('(pointer: coarse)').matches || sessionStorage.onkalemIpucu) return; sessionStorage.onkalemIpucu = 1; const d = $('#ipucu'); d.hidden = false; setTimeout(() => d.hidden = true, 6000); }

// ── Sayfa ──
function basamakCiz() { $('#basamaklar').innerHTML = BASAMAKLAR.map((b, i) => `<button data-no="${i}"${ben().basamak[i] ? ' class="bitti"' : ''}><span class="harfler">${[...b.h].map(h => `<i style="--r:var(--${TUSLAR[h].parmak})">${h}</i>`).join('')}</span><span><b>${b.ad}</b><small>${b.not}</small></span></button>`).join(''); }
function metinCiz() { $('#metinler').innerHTML = METINLER.map((g, gi) => `<section><h3>${g.grup} <small>${g.alt}</small></h3>${g.liste.map((m, i) => `<button data-g="${gi}" data-i="${i}"><q>${m.m}</q>${gi < 2 ? `<cite>${m.k}</cite>` : ""}</button>`).join('')}</section>`).join(''); }
function kisiCiz() { $('#kim').textContent = K.kim; $('#kisiler').innerHTML = Object.keys(K.kisiler).map(k => `<button data-kisi="${kacis(k)}" aria-pressed="${k === K.kim}">${kacis(k)}</button>`).join(''); basamakCiz(); niyetCiz(); }
function niyetCiz() { const n = ben().niyet; $('#niyetler').innerHTML = NIYETLER.map(x => `<button aria-pressed="${x === n}">${x}</button>`).join(''); $('#niyet-yaz').value = NIYETLER.includes(n) ? '' : n; }
function panelKapat() { $('#ayar').hidden = true; $$('[data-ayar]').forEach(b => b.setAttribute('aria-expanded', 'false')); }
function ayarCiz() { ses.ayarla(K.ses); $$('[data-ses]').forEach(b => { b.setAttribute('aria-pressed', K.ses); b.textContent = K.ses ? 'Ses açık' : 'Ses kapalı'; }); $('#kalem-ac').checked = K.kalem; document.documentElement.classList.toggle('kalemsiz', !K.kalem); if (S) S.kalemGoster = K.kalem; $$('[name=boy]').forEach(r => r.checked = r.value === K.boy); }
document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) { if (!e.target.closest('#ayar')) panelKapat(); return; } const d = b.dataset;
  if (d.basla) basla(d.basla); else if (d.no) basla('basamak', { no: +d.no }); else if (d.g) metinAc(+d.g, +d.i);
  else if ('ses' in d) { K.ses = !K.ses; yaz(); ayarCiz(); b.blur(); } else if ('ayar' in d) { const a = $('#ayar'); a.hidden = !a.hidden; b.setAttribute('aria-expanded', String(!a.hidden)); }
  else if (d.kisi) { K.kim = d.kisi; yaz(); kisiCiz(); } else if (b.closest('#niyetler')) { ben().niyet = ben().niyet === b.textContent ? '' : b.textContent; yaz(); niyetCiz(); }
  else if (b.id === 'bitir') bitir(); else if (b.id === 's-devam') devam(); else if (b.id === 's-yeni') yeni(); else if (b.id === 's-cik') cik(); else if (b.id === 'sirada') basla('basamak', { no: M.no + 1 });
});
$('#kisi-form').addEventListener('submit', e => { e.preventDefault(); const a = $('#kisi-ad').value.trim().slice(0, 20); if (!a) return; K.kisiler[a] ??= K.kim === 'Misafir' && !K.kisiler.Misafir.toplam ? K.kisiler.Misafir : bosKisi(); if (K.kisiler[a] === K.kisiler.Misafir) delete K.kisiler.Misafir; K.kim = a; $('#kisi-ad').value = ''; yaz(); kisiCiz(); });
$('#kendi').addEventListener('submit', e => { e.preventDefault(); const t = $('#kendi-metin').value.trim(); const u = $('#kendi-uyari'); if (!metniBol(t).length) { u.hidden = false; return; } u.hidden = true; if (metniBol(t).some(p => p.h.length > 16)) { u.textContent = 'İçinde 16 harften uzun bir kelime var; onu bölerek yaz.'; u.hidden = false; return; } basla('metin', { metin: t, kaynak: 'Kendi metnin', altin: true }); });
$('#niyet-yaz').addEventListener('change', e => { ben().niyet = e.target.value.trim().slice(0, 90); yaz(); niyetCiz(); });
$('#kalem-ac').addEventListener('change', e => { K.kalem = e.target.checked; yaz(); ayarCiz(); }); $$('[name=boy]').forEach(r => r.addEventListener('change', () => { K.boy = r.value; yaz(); }));
addEventListener('pagehide', yaz);
metinCiz(); kisiCiz(); ayarCiz(); kur().then(ayarCiz);
