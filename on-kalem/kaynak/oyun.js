// On Kalem: tur, puan, oyun çeşitleri, defter.
import { sahneKur, TUSLAR, KODLAR, CILTLER } from './sahne.js';
import { HEPSI, BASAMAKLAR, METINLER, NIYETLER, basamakHavuzu, metniBol, buyut } from './icerik.js';
import { ses } from './ses.js';

const $ = (q, k = document) => k.querySelector(q), $$ = (q, k = document) => [...k.querySelectorAll(q)];
const sayac = (...a) => window.sayac?.olay?.(...a), kacis = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const kis = (x, a, b) => Math.min(b, Math.max(a, x)), rast = a => a[Math.random() * a.length | 0], bin = n => n.toLocaleString('tr-TR');
const ALTIN = HEPSI.filter(w => w.altin).map(w => w.h), TAS = HEPSI.filter(w => !w.altin), DEV = TAS.filter(w => w.h.length >= 8);

// ── Kayıt: yalnız bu cihazda ──
const ANAHTAR = 'onkalem-v2', yeniKisi = () => ({ harf: {}, altin: {}, enIyi: {}, tur: 0, gordu: {}, wpm: 0, cilt: 'bordo', ciltler: ['bordo'], ders: {}, niyet: '', gecmis: [] });
let K = { kim: 'Misafir', kisiler: { Misafir: yeniKisi() }, ses: true, muzik: true, kalem: 'oto', parlama: true };
try { const o = JSON.parse(localStorage.getItem(ANAHTAR)); if (o?.kisiler?.[o.kim]) { K = { ...K, ...o }; for (const k in K.kisiler) K.kisiler[k] = { ...yeniKisi(), ...K.kisiler[k] }; } } catch {}
const yaz = () => { try { localStorage.setItem(ANAHTAR, JSON.stringify(K)); } catch {} }, ben = () => K.kisiler[K.kim];

// ── Oyun çeşitleri: hepsi baştan açık ──
const OYUN = {
  sade:   { ad: 'Sade', not: 'Yalnız sen ve taşlar.' },
  yuru:   { ad: 'Yürüyen Taş', not: 'Kelime üstüne geliyor. Varmadan kır.' },
  domino: { ad: 'Domino', not: 'Her kelime, öncekinin son harfiyle başlar.' },
  sis:    { ad: 'Sis', not: 'Kelime sise gömülür. Aklında tut.' },
  kor:    { ad: 'Kör Klavye', not: 'Tuşların yazısı silinir. Parmağına güven.' },
};
const ESIK = [0, 12, 30, 60, 100], KADEME = ['', 'Kalem ısındı', 'Mürekkep aktı', 'Söz taştı', 'Usta eli'], SESLER = ['ÇAT!', 'GÜM!', 'ŞAK!', 'PAT!', 'TAK!', 'KÜT!'];
const CILT_SART = { lacivert: 'İlk turunu bitir', zumrut: 'Üç ayrı oyun çeşidi dene', erguvan: 'Kendi puanını geç', siyah: '35 altın söz topla' };

// ── Sahne ──
const tuval = $('#tuval'); let S = null, M = null, son = 0, dongu = 0, bosta = 0, demo = null, panel = null;
async function kur() {
  try { await Promise.race([document.fonts.load('900 92px "Alegreya Sans"', 'ĞŞİABC'), new Promise(r => setTimeout(r, 3000))]); } catch {}
  try { S = sahneKur(tuval, { kayit: /kayit/.test(location.hash), yikildi }); } catch { document.body.classList.add('sahnesiz'); return; }
  S.cilt(ben().cilt, true); ayarUygula(); olcu(); addEventListener('resize', olcu); document.addEventListener('visibilitychange', uyan); evde(); document.body.classList.add('hazir'); uyan();
  if (/kayit/.test(location.hash)) window.__ok = { S, K, adim: dt => { akis(dt); S.adim(dt); }, dur() { cancelAnimationFrame(dongu); dongu = -1; }, get M() { return M; }, basla, bas, evde, bitir, HEPSI };
}
const olcu = () => S.boyut(innerWidth, innerHeight);
function uyan() { if (dongu === -1) return; if (!document.hidden && !dongu) { son = performance.now(); dongu = requestAnimationFrame(kare); } else if (document.hidden && dongu) { cancelAnimationFrame(dongu); dongu = 0; ses.dur(); } }
function kare(t) { dongu = requestAnimationFrame(kare); const dt = Math.min(.1, Math.max(0, (t - son) / 1000)); son = Math.max(son, t); akis(dt); S.adim(dt); S.hizOlc(dt, innerWidth, innerHeight); }

// Ana ekran: KALEM ayakta bekler, K'ye basınca oyun o an başlar. Dokunulmazsa kendi kendine oynar.
function evde() { M = null; demo = null; bosta = 0; S.temizle(); S.kapakta = true; S.vakur = false; S.kor = false; S.sis = 0; S.kademe(0); S.cilt(ben().cilt); S.kelimeKoy('KALEM', true); S.sonraki('K'); document.body.className = 'hazir ev'; ses.dur(); $('#ilk').hidden = false; }
const DEMO = ['METEOR', 'EMEK', 'KRİSTAL', 'GÖKKUŞAĞI', 'KİTAP', 'YANARDAĞ', 'DAVUL', 'GÖNÜL', 'ŞİMŞEK'];
function demoYurut(dt) { const D = demo; D.s -= dt; if (D.s > 0) return; const w = DEMO[D.n % DEMO.length], sonMu = D.i === w.length - 1; S.at(w[D.i], D.i, sonMu); D.v++; S.kademe(Math.min(3, D.v / 22 | 0)); if (sonMu) { D.n++; D.i = 0; D.s = .74; const y = DEMO[D.n % DEMO.length]; S.kelimeKoy(y, ALTIN.includes(y)); S.sonraki(y[0]); } else { D.i++; D.s = .14 + Math.random() * .06; S.sonraki(w[D.i]); } }
function akis(dt) {
  if (!M) { if (panel || document.body.classList.contains('panelli')) return; bosta += dt; if (demo) demoYurut(dt); else if (bosta > 6) { $('#ilk').hidden = true; demo = { n: 0, i: 0, s: .1, v: 0 }; S.temizle(); S.kelimeKoy(DEMO[0], false); S.sonraki(DEMO[0][0]); } return; }
  if (M.bitti || M.durdu) return; M.kelT += dt;
  if (M.cesit === 'sis' && M.dalga > 0) S.sis = M.kelT > M.sisT ? 1 : 0;
  if (M.cesit === 'yuru' && M.dalga > 0 && !M.dev && S.kelime) { const w = M.sira[M.no], sure = 1.6 + w.h.length * 12 / kis(M.wpm, 12, 110) * 1.75, t = M.kelT / sure; S.yuru(-7.5 + 7.9 * t ** 1.25); if (t >= 1) { S.patlat(); ses.yikim(false, 0); M.kacan++; M.temiz = false; sonrakiKelime(true); } }
}

// ── Kelime seçimi ──
const zorluk = h => { const q = ben().harf[h]; return !q || q.n < 4 ? 1 : 1 + 5 * q.y / q.n + Math.max(0, q.t - 380) / 300; };
function sec(havuz, once, zorla) { let t = 0; const a = []; for (let i = 0; i < 16; i++) { const w = rast(havuz); if (once.includes(w.h)) continue; let p = 1; if (zorla) { p = 0; for (const c of w.h) p += zorluk(c); p = (p / w.h.length) ** 2.4; } a.push([w, p]); t += p; } let r = Math.random() * t; for (const [w, p] of a) if ((r -= p) <= 0) return w; return a[0]?.[0] || rast(havuz); }
function turKur() {
  const n = kis(Math.round(M.wpm * .26), 4, 12), L = [], once = ben().gecmis.slice(-40), yavas = M.wpm < 22;
  if (M.tur === 'ders') { const B = basamakHavuzu(M.ders); for (let i = 0; i < 12; i++) { const w = B.sec(i, L.map(x => x.h)); L.push({ h: w.h, altin: false, oto: [...w.h].map(c => !B.bilinen.has(c)), dalga: i / 4 | 0 }); } return L; }
  const eksik = ALTIN.filter(h => !ben().altin[h] && (!yavas || h.length < 8)), altinYer = new Set(); while (altinYer.size < 3) altinYer.add(2 + Math.random() * (n * 3 - 3) | 0);
  for (let d = 0; d < 3; d++) for (let i = 0; i < n; i++) {
    const k = L.length, boy = w => d === 0 ? w.h.length <= 6 : yavas ? w.h.length <= 7 : w.h.length >= 4; let w;
    if (M.cesit === 'domino' && k) { const s = L[k - 1].h.at(-1), ad = TAS.filter(q => q.h[0] === s && !L.some(x => x.h === q.h)); w = ad.length ? sec(ad, [], d === 2) : sec(TAS.filter(boy), L.map(x => x.h)); }
    else if (altinYer.has(k)) w = { h: rast(eksik.length ? eksik : ALTIN), altin: true }; else w = sec(TAS.filter(boy), [...once, ...L.map(x => x.h)], d === 2);
    if (L.some(x => x.h === w.h)) w = sec(TAS.filter(boy), L.map(x => x.h)); L.push({ h: w.h, altin: !!w.altin, dalga: d });
  }
  L.push({ h: sec(DEV, once).h, altin: false, dalga: 3, dev: true }); return L;
}

// ── Tur ──
function basla(tur, o = {}) {
  if (!S) return; ses.hazirla(); ses.basla(); panelKapat(); const ilkTur = o.devralKalem; if (!ilkTur) S.temizle(); demo = null; S.kapakta = false; S.kor = false; S.sis = 0; S.vakur = tur === 'metin'; S.kademe(0); ses.kademeYaz(0);
  M = { tur, cesit: 'sade', ...o, wpm: ben().wpm || 16, no: 0, i: 0, puan: 0, seri: 0, kademe: 0, enSeri: 0, dogru: 0, yanlis: 0, ms: 0, sonT: 0, kelT: 0, kelMs: 0, temiz: true, sonHata: -99, izler: [], altin: [], once: {}, hizlar: {}, kacan: 0, dalga: 0, sisT: 1.3, aralar: [], g0: 0 };
  if (tur === 'metin') { M.sira = metniBol(M.metin).map(p => ({ h: p.h, y: p.y, altin: true, dalga: 0 })); if (!M.sira.length) { evde(); return; } $('#metin').innerHTML = M.sira.map(p => `<span>${kacis(p.y)}</span>`).join(' '); }
  else { M.sira = turKur(); if (ilkTur) M.sira.unshift({ h: 'KALEM', altin: true, dalga: 0 }); ben().gecmis = [...ben().gecmis, ...M.sira.map(w => w.h)].slice(-60); }
  document.body.className = `hazir oyunda tur-${tur}`; $('#sonuc').hidden = true; $('#ilk').hidden = true; $('#puan').textContent = '0'; hud(); dalgaCiz();
  kelimeAc(ilkTur); tuval.focus({ preventScroll: true }); sayac('basladi', tur === 'tur' ? M.cesit : tur); if (M.cesit !== 'sade' && M.cesit) { ben().gordu[M.cesit] = (ben().gordu[M.cesit] || 0) + 1; }
}
function kelimeAc(hazir) {
  const w = M.sira[M.no]; M.i = 0; M.kelT = 0; M.kelMs = 0; M.temiz = true; M.bosluk = false; M.dev = !!w.dev; M.vurus = 0;
  if (!hazir) S.kelimeKoy(w.h, w.altin); if (M.cesit === 'yuru' && M.dalga > 0 && !w.dev) S.yuru(-7.5);
  if (w.dalga !== M.dalga || !M.acildi) { M.acildi = true; M.dalga = w.dalga; dalgaCiz(); if (w.dalga === 1 && M.cesit !== 'sade' && M.tur === 'tur') afis(OYUN[M.cesit].ad, 1); else if (w.dalga === 2 && M.tur === 'tur') afis('Son dalga', 0); else if (w.dev) afis('Büyük taş', 1); S.kor = M.cesit === 'kor' && w.dalga > 0; }
  S.sis = 0; if (w.oto) { M.i = -1; ilerleHarf(.34); } else S.sonraki(w.h[0]); kilavuz(); kuyrukYaz();
}
// Derslerde henüz öğrenilmemiş harfler kendiliğinden çatlar
function ilerleHarf(gec = .11) { const w = M.sira[M.no], kl = S.kelime; let j = M.i + 1; const k = []; while (w.oto?.[j]) k.push(j++); M.i = j; k.forEach((x, n) => setTimeout(() => { if (S.kelime === kl && kl) S.kendiKir(x); }, (gec + n * .05) * 1000)); S.sonraki(w.h[j] || null); }
const kalanVar = w => w.oto ? w.oto.slice(M.i + 1).some(x => !x) : M.i < w.h.length - 1;

function bas(kar, kod) {
  if (!M || M.bitti || M.durdu) return; const w = M.sira[M.no]; if (!w) return; const bek = M.bosluk ? ' ' : w.h[M.i], gelen = kar === ' ' ? ' ' : buyut(kar || ''), dogru = gelen === bek || (kod && KODLAR[kod] === bek), t = performance.now();
  if (!dogru && ((!TUSLAR[gelen] && !KODLAR[kod]) || gelen === ' ')) return;
  const ara = M.sonT ? t - M.sonT : 0; M.sonT = t; if (ara) { M.ms += Math.min(ara, 2000); M.kelMs += Math.min(ara, 2000); } M.durgun = 0;
  if (!dogru) return yanlisBas(bek, TUSLAR[gelen] ? gelen : KODLAR[kod]);
  const pan = (S.tuslar[bek].x || 0) / 9; M.dogru++; M.hataUst = 0; if (bek !== ' ') harfIsle(bek, 0, ara && ara < 2000 ? ara : 0); if (M.dogru < 16 && ara > 0 && ara < 3000) M.aralar.push(ara);
  seriArt(); if (S.sis) { S.sis = 0; M.sisT = M.kelT + .35; }
  if (bek === ' ') { S.bosluk(S.kelime); ses.vurus({ i: 0, n: 2, pan: 0, altin: true, son: true, ara, kademe: 0 }); ses.yikim(true, 0); return sonrakiKelime(); }
  const sonu = !kalanVar(w), bekle = M.tur === 'metin' && M.no < M.sira.length - 1; puanEkle(10 * (M.kademe + 1) * (w.altin ? 2 : 1)); M.vurus++;
  S.at(bek, M.i, sonu && !bekle); ses.vurus({ i: M.i, n: w.h.length, pan, altin: w.altin, son: sonu, ara, kademe: M.kademe });
  if (!sonu) { ilerleHarf(); if (w.dev && M.i === w.h.length - 1) S.yavaslat(.34); kilavuz(); } else if (bekle) { M.bosluk = true; S.sonraki(' '); kilavuz(); } else { ses.yikim(w.altin, M.kademe); kelimePuan(w); sonrakiKelime(); } hud();
}
function seriArt() { M.seri++; M.enSeri = Math.max(M.enSeri, M.seri); const k = ESIK.findLastIndex(e => M.seri >= e); if (k > M.kademe) { M.kademe = k; if (M.tur === 'tur') { S.kademe(k); ses.kademe(); ses.kademeYaz(k); afis(KADEME[k], 2); } } }
function yanlisBas(bek, h) { // hata küçük bir duraklamadır: kademe tabanına iner, sahne kararmaz
  M.yanlis++; M.temiz = false; if (!M.hataUst++ && bek !== ' ') harfIsle(bek, 1); const ust = M.dogru - M.sonHata < 5 && M.hataUst === 1; M.sonHata = M.dogru; const k = Math.max(0, M.kademe - (ust ? 1 : 0)); M.seri = Math.min(M.seri, ESIK[k]); if (k < M.kademe) { M.kademe = k; S.kademe(k); ses.kademeYaz(k); }
  S.yanlis(h); ses.yanlis(); if (M.cesit === 'sis' || M.cesit === 'kor') { S.sis = 0; M.sisT = M.kelT + 1.1; } if (M.cesit === 'kor' && M.hataUst > 1) { S.kor = false; clearTimeout(M.korT); M.korT = setTimeout(() => { if (M?.cesit === 'kor' && M.dalga > 0) S.kor = true; }, 1400); } hud();
}
function harfIsle(h, y, t) { const q = ben().harf[h] ??= { n: 0, y: 0, t: 380 }; M.once[h] ??= q.t; if (y) q.y++; else q.n++; if (t) { q.t += (t - q.t) * .1; (M.hizlar[h] ??= []).push(t); } if (q.n > 80) { q.n *= .6; q.y *= .6; } }
function kelimePuan(w) {
  const T = M.kademe + 1, n = w.h.length, wp = M.kelMs ? n / 5 / (M.kelMs / 60000) : M.wpm; let p = T * (M.temiz ? 10 * n : 0) + T * Math.round(Math.min(wp, 120) * n / 5); if (w.altin) p *= 2; if (w.dev) p *= 2; if (M.tur !== 'tur') p = Math.round(p / 2);
  puanEkle(p); ucanPuan(p, w.altin, M.temiz); if (w.altin && M.tur === 'tur') { if (M.temiz) { const y = !ben().altin[w.h]; ben().altin[w.h] = (ben().altin[w.h] || 0) + 1; if (y) M.altin.push(w.h); } }
}
function puanEkle(p) { if (M.tur === 'metin') return; M.puan += p; const e = $('#puan'); e.textContent = bin(M.puan); e.classList.remove('zip'); void e.offsetWidth; e.classList.add('zip'); }
function sonrakiKelime() { M.izler.push(M.puan); M.no++; if (M.no >= M.sira.length) { M.bitti = true; S.sonraki(null); S.sis = 0; kuyrukYaz(); setTimeout(() => M?.bitti && bitir(), M.tur === 'metin' ? 1000 : 820); return; } kelimeAc(); if (M.no === 3 && !ben().wpm && M.tur === 'tur') tani(); }
// İlk on beş harften yazanı tanı: kalemler açık mı, tur ne uzunlukta?
function tani() { const a = [...M.aralar].sort((x, y) => x - y), o = a[a.length >> 1] || 500; M.olculen = o; if (K.kalem === 'oto') S.kalemGoster = o > 240; if (o > 430) { const d = $('#oneri'); d.hidden = false; setTimeout(() => d.hidden = true, 7000); } }

// ── Ekran yazıları ──
function hud() { const T = $('#kat'); T.textContent = '×' + (M.kademe + 1); T.dataset.k = M.kademe; const a = ESIK[M.kademe], b = ESIK[M.kademe + 1]; $('#dolu').style.transform = `scaleX(${b ? (M.seri - a) / (b - a) : 1})`; }
function dalgaCiz() { const n = M.tur === 'metin' ? 0 : M.tur === 'ders' ? 3 : 4; $('#dalgalar').innerHTML = Array.from({ length: n }, (_, i) => `<i class="${i < M.dalga ? 'gecti' : i === M.dalga ? 'simdi' : ''}${n === 4 && i === 3 ? ' dev' : ''}"></i>`).join(''); }
function kuyrukYaz() {
  if (M.tur === 'metin') { $$('#metin span').forEach((s, i) => { s.className = i < M.no ? 'bitti' : i === M.no ? 'simdi' : ''; }); const a = $('#metin .simdi'), m = $('#metin'); if (a) m.scrollTop = a.offsetTop - m.clientHeight / 2; return; }
  const q = M.sira.slice(M.no + 1, M.no + 3); $('#kuyruk').innerHTML = q.map(w => `<span${w.altin ? ' class="altin"' : ''}>${w.h}</span>`).join('');
}
function kilavuz() { const w = M.sira[M.no], h = M.bosluk ? ' ' : w.h[M.i], e = $('#parmak'); e.hidden = !(S.kalemGoster && (M.wpm < 24 || M.tur === 'ders')) || S.kor; if (h && !e.hidden) e.textContent = TUSLAR[h].parmak; }
const sahneYazi = $('#yazilar');
function yazi(metin, sinif, x, y, sure) { const e = document.createElement('div'); e.className = sinif; e.textContent = metin; e.style.left = x * 100 + '%'; e.style.top = y * 100 + '%'; sahneYazi.append(e); setTimeout(() => e.remove(), sure); }
function afis(m, tur) { yazi(m, 'afis t' + tur, .5, .5, 1300); }
function ucanPuan(p, altin, temiz) { const y = S.ekranKonum(0, .3 + 2.5, S.HZ)[1]; setTimeout(() => yazi('+' + bin(p), 'arti' + (altin ? ' altin' : '') + (temiz ? ' temiz' : ''), .5 + (Math.random() - .5) * .34, kis(y, .17, .6), 900), 90); }
function yikildi(altin, kl) { if (!M || altin) return; const [x, y] = S.ekranKonum((Math.random() < .5 ? -1 : 1) * (kl.en / 2 + .5), kl.yuk + kl.o * .7, kl.z); yazi(rast(SESLER), 'cat', kis(x, .1, .9), kis(y, .12, .8), 620); }

// ── Tur sonu ──
function bitir() {
  if (!M) return; if (M.dogru < 4) return evde(); M.bitti = true; M.durdu = true; const b = ben(), dk = M.ms / 60000, wpm = Math.round(M.dogru / 5 / dk) || 0, tam = M.no >= M.sira.length, dog = M.dogru / (M.dogru + M.yanlis), anahtar = M.tur === 'tur' ? M.cesit : M.tur + (M.ders ?? ''), eski = b.enIyi[anahtar]; S.sonraki(null); S.sis = 0; S.kor = false;
  if (M.dogru > 12 && wpm < 260) b.wpm = b.wpm ? b.wpm * .65 + wpm * .35 : wpm; let yeniCilt = null; const ac = c => { if (!b.ciltler.includes(c)) { b.ciltler.push(c); b.cilt = c; yeniCilt = c; } };
  const rekor = tam && M.tur !== 'metin' && (!eski || M.puan > eski.p); if (tam && M.tur === 'tur') { b.tur++; if (b.tur >= 1) ac('lacivert'); if (Object.keys(b.gordu).length >= 3) ac('zumrut'); if (rekor && eski) ac('erguvan'); if (Object.keys(b.altin).length >= 35) ac('siyah'); } if (tam && M.tur === 'ders') b.ders[M.ders] = 1;
  if (rekor) b.enIyi[anahtar] = { p: M.puan, iz: M.izler, w: wpm }; yaz(); S.kademe(0); ses.dur(); ses.bitis();
  // tek doğru cümle: en çok hızlanan harf
  let cumle = ''; const hz = Object.entries(M.hizlar).filter(([, a]) => a.length >= 3).map(([h, a]) => [h, a.reduce((x, y) => x + y) / a.length / M.once[h]]).sort((x, y) => x[1] - y[1])[0]; if (hz && hz[1] < .9 && b.tur > 1) cumle = `${hz[0]} bugün hızlandı.`; else if (M.altin.length) cumle = `${M.altin.length} yeni söz defterine geçti.`; else if (M.yanlis === 0) cumle = 'Tek harf bile sürçmedi.';
  const R = $('#sonuc'); R.className = 'tur-' + M.tur; $('#s-ad').textContent = M.tur === 'tur' ? OYUN[M.cesit].ad : M.tur === 'ders' ? BASAMAKLAR[M.ders].ad : M.kaynak || 'Kendi metnin'; $('#s-rutbe').textContent = !tam ? 'Yarım kaldı, olsun' : dog >= .96 ? 'Levha' : dog >= .9 ? 'Meşk' : 'Karalama'; $('#s-rutbe').dataset.r = dog >= .96 ? 3 : dog >= .9 ? 2 : 1;
  $('#s-alt').innerHTML = [`<b>${wpm}</b> kelime/dk`, dog >= .9 ? `<b>%${Math.round(dog * 100)}</b> doğru` : `<b>${M.dogru}</b> temiz harf`, M.enSeri > 11 ? `<b>${M.enSeri}</b> harflik seri` : ''].filter(Boolean).map(x => `<span>${x}</span>`).join(''); $('#s-cumle').textContent = [rekor && eski ? `Kendi puanını ${bin(M.puan - eski.p)} geçtin.` : '', cumle].filter(Boolean).join(' ');
  $('#s-altin').innerHTML = M.altin.map(h => `<span>${h}</span>`).join(''); iz(eski?.iz, M.izler); const yc = $('#s-cilt'); yc.hidden = !yeniCilt; if (yeniCilt) { yc.innerHTML = `Yeni cilt: <b>${CILTLER[yeniCilt].ad}</b>`; S.cilt(yeniCilt); renk(); }
  const soz = $('#s-soz'); const goster = M.tur === 'tur' && b.tur % 4 === 0; soz.hidden = !goster; if (goster) { const z = rast([...METINLER[0].liste, ...METINLER[1].liste].filter(x => x.m.length < 110)); soz.innerHTML = `${kacis(z.m)}<cite>${kacis(z.k)}</cite><small>${b.niyet ? 'Niyetin: ' + kacis(b.niyet) + '. ' : ''}İyi bir mola yeri.</small>`; }
  // üç kart: biri hep sade
  const gor = Object.keys(OYUN).filter(k => k !== 'sade').sort((x, y) => (b.gordu[x] || 0) - (b.gordu[y] || 0) || Math.random() - .5), k = b.wpm < 14 ? ['sade', gor[0], gor[1]] : [gor[0], gor[1], 'sade']; M.kartlar = M.tur === 'tur' ? k.map(c => ({ ad: OYUN[c].ad, not: OYUN[c].not, yeni: c !== 'sade' && !b.gordu[c], f: () => basla('tur', { cesit: c }) })) : M.tur === 'ders' ? [M.ders < BASAMAKLAR.length - 1 && { ad: 'Sıradaki harfler', not: [...BASAMAKLAR[M.ders + 1].h].join(' '), f: () => basla('ders', { ders: M.ders + 1 }) }, { ad: 'Bir daha', not: 'Aynı harfler, başka taşlar.', f: () => basla('ders', { ders: M.ders }) }, { ad: 'Oyuna geç', not: 'Bütün harflerle.', f: () => basla('tur') }].filter(Boolean) : [M.sonraki && { ad: 'Sıradaki söz', not: '', f: () => metinAc(...M.sonraki) }, { ad: 'Bir daha', not: '', f: () => basla('metin', { metin: M.metin, kaynak: M.kaynak, sonraki: M.sonraki }) }, { ad: 'Oyuna geç', not: '', f: () => basla('tur') }].filter(Boolean);
  $('#s-kartlar').innerHTML = M.kartlar.map((x, i) => `<button data-kart="${i}"><kbd>${i ? i + 1 : '↵'}</kbd><b>${x.ad}</b><small>${x.not}</small>${x.yeni ? '<em>Denemedin</em>' : ''}</button>`).join(''); R.hidden = false; M.acT = performance.now(); document.body.classList.add('sonlu'); sayarak($('#s-puan'), M.puan); sayac('bitti', anahtar);
}
function sayarak(e, n) { const t0 = performance.now(); let o = 0; (function f() { const t = Math.min(1, (performance.now() - t0) / 800), v = Math.round(n * (1 - (1 - t) ** 3)); e.textContent = bin(v); if (v - o > n / 14) { o = v; ses.say(); } if (t < 1 && !$('#sonuc').hidden) requestAnimationFrame(f); else e.textContent = bin(n); })(); }
function iz(a, b) { const e = $('#s-iz'); e.toggleAttribute('hidden', b.length < 3 || M.tur === 'metin'); const m = Math.max(...b, ...(a || [0]), 1), L = d => d.map((v, i) => `${(i / (d.length - 1) * 300).toFixed(1)},${(60 - v / m * 54).toFixed(1)}`).join(' '); e.innerHTML = (a?.length > 2 ? `<polyline class="eski" points="${L(a)}"/>` : '') + `<polyline points="${L(b)}"/>`; e.nextElementSibling.hidden = !(a?.length > 2) || M.tur === 'metin'; }
function kartSec(i) { if (!M?.kartlar?.[i] || performance.now() - M.acT < 260) return; ses.sec(); M.kartlar[i].f(); }
function metinAc(g, i) { const L = METINLER[g].liste, m = L[i]; basla('metin', { metin: m.m, kaynak: m.k, sonraki: L.length > 1 ? [g, (i + 1) % L.length] : null }); }

// ── Girdi ──
addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || (e.altKey && !e.getModifierState('AltGraph'))) return; const yazida = /^(INPUT|TEXTAREA)$/.test(e.target.tagName), h = e.key.length === 1 ? e.key : '';
  if (e.key === 'Escape') { if (panel) return panelKapat(); if (M) { e.preventDefault(); if ($('#sonuc').hidden) { if (M.no >= M.sira.length) return; bitir(); } else evde(); } return; } if (yazida || !S || panel) return;
  if (M && !$('#sonuc').hidden) { if (e.key === 'Enter') { e.preventDefault(); kartSec(0); } else if ('123'.includes(h) && h) kartSec(+h - 1); return; }
  if (M) { if (e.key === 'Enter' && !$('#oneri').hidden) { $('#oneri').hidden = true; return basla('ders', { ders: 0 }); } if (h || KODLAR[e.code]) { e.preventDefault(); if (!e.repeat) bas(h, e.code); } return; }
  if (e.key === 'Enter' && e.target.tagName !== 'BUTTON') return basla('tur', { cesit: 'sade' }); const H = TUSLAR[buyut(h)] ? buyut(h) : KODLAR[e.code]; if (h && h !== ' ' && H && !e.repeat) { e.preventDefault(); evdenBasla(h, e.code); }
});
function evdenBasla(h, kod) { if (demo) { S.temizle(); demo = null; S.kelimeKoy('KALEM', true); S.yerlestir(); } basla('tur', { cesit: 'sade', devralKalem: true }); bas(h, kod); }
tuval.addEventListener('pointerdown', e => { if (!S) return; ses.hazirla(); const h = S.tusBul(e.clientX, e.clientY); if (!h) return; e.preventDefault(); if (M) bas(h); else if (!panel) evdenBasla(h); });

// ── Panolar ──
function panelAc(ad) { if (ad === 'defter') defterCiz(); if (ad === 'ayar') ayarCiz(); panel = ad; $$('.pano').forEach(p => p.hidden = p.id !== 'p-' + ad); document.body.classList.add('panelli'); if (M) M.durdu = true; const p = $('#p-' + ad); p.scrollTop = 0; $('.kapat', p).focus({ preventScroll: true }); ses.sec(); }
function panelKapat() { if (!panel) return; panel = null; $$('.pano').forEach(p => p.hidden = true); document.body.classList.remove('panelli'); if (M && $('#sonuc').hidden) { M.durdu = false; M.sonT = 0; } bosta = 0; tuval.focus({ preventScroll: true }); }
function renk() { const c = CILTLER[ben().cilt]; document.documentElement.style.cssText = `--v:${c.vurgu};--ic:${c.ic};--dis:${c.dis};--ze:${c.zemin}`; }
function defterCiz() { const b = ben(), n = Object.keys(b.altin).length; $('#d-say').textContent = `${n} / ${ALTIN.length}`; $('#d-altin').innerHTML = [...ALTIN].sort((x, y) => x.localeCompare(y, 'tr')).map(h => b.altin[h] ? `<span class="var${b.altin[h] >= 3 ? ' uc' : ''}">${h}</span>` : `<span>${'·'.repeat(h.length)}</span>`).join(''); $('#d-cilt').innerHTML = Object.entries(CILTLER).map(([k, c]) => { const v = b.ciltler.includes(k); return `<button data-cilt="${k}" ${v ? '' : 'disabled'} aria-pressed="${b.cilt === k}" style="--c:${c.ic};--cz:${c.dis};--cv:${c.vurgu}"><i></i><b>${c.ad}</b><small>${v ? (b.cilt === k ? 'Açık duran' : '') : CILT_SART[k]}</small></button>`; }).join(''); const e = Object.entries(b.enIyi).filter(([k]) => OYUN[k]); $('#d-puan').innerHTML = e.length ? e.map(([k, v]) => `<li>${OYUN[k].ad}<b>${bin(v.p)}</b></li>`).join('') : '<li>İlk turunu bitirince burada görünecek.</li>'; }
function ayarCiz() { $('#a-ses').checked = K.ses; $('#a-muzik').checked = K.muzik; $('#a-parlama').checked = K.parlama; $$('[name=kalem]').forEach(r => r.checked = r.value === K.kalem); $('#kisiler').innerHTML = Object.keys(K.kisiler).map(k => `<button data-kisi="${kacis(k)}" aria-pressed="${k === K.kim}">${kacis(k)}</button>`).join(''); const n = ben().niyet; $('#niyetler').innerHTML = NIYETLER.map(x => `<button data-niyet aria-pressed="${x === n}">${x}</button>`).join(''); $('#niyet-yaz').value = NIYETLER.includes(n) ? '' : n; }
function ayarUygula() { ses.ayarla(K.ses, K.muzik); if (S) { S.kalemGoster = K.kalem === 'ac' || (K.kalem === 'oto' && (ben().wpm || 0) < 45); S.parlama = K.parlama; } $('#sessiz').textContent = K.ses ? 'Ses' : 'Sessiz'; $('#sessiz').setAttribute('aria-pressed', K.ses); $('#kim').textContent = K.kim === 'Misafir' ? 'Ayarlar' : K.kim; renk(); }
$('#dersler').innerHTML = BASAMAKLAR.map((b, i) => `<button data-ders="${i}"><b>${[...b.h].map(h => `<i>${h}</i>`).join('')}</b><small>${b.ad}</small></button>`).join('');
$('#cesitler').innerHTML = Object.entries(OYUN).map(([k, o]) => `<button data-cesit="${k}"><b>${o.ad}</b><small>${o.not}</small></button>`).join('');
$('#metinler').innerHTML = METINLER.map((g, gi) => `<section><h3>${g.grup}</h3>${g.liste.map((m, i) => `<button data-g="${gi}" data-i="${i}"><q>${m.m}</q>${gi < 2 ? `<cite>${m.k}, meâlen</cite>` : ''}</button>`).join('')}</section>`).join('');
document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
  if (d.pano) panelAc(d.pano); else if (b.classList.contains('kapat')) panelKapat(); else if (d.ders) basla('ders', { ders: +d.ders }); else if (d.cesit) basla('tur', { cesit: d.cesit }); else if (d.g) metinAc(+d.g, +d.i); else if (d.kart) kartSec(+d.kart);
  else if (d.cilt) { ben().cilt = d.cilt; yaz(); S.cilt(d.cilt); renk(); defterCiz(); } else if (d.kisi) { K.kim = d.kisi; yaz(); ayarUygula(); ayarCiz(); S.cilt(ben().cilt); } else if ('niyet' in d) { ben().niyet = ben().niyet === b.textContent ? '' : b.textContent; yaz(); ayarCiz(); }
  else if (b.id === 'oyna') basla('tur', { cesit: 'sade' }); else if (b.id === 'bitir') bitir(); else if (b.id === 's-ev') evde(); else if (b.id === 'oneri') { b.hidden = true; basla('ders', { ders: 0 }); } else if (b.id === 'sessiz') { K.ses = !K.ses; yaz(); ayarUygula(); if (K.ses && M) ses.basla(); b.blur(); }
});
$('#kisi-form').addEventListener('submit', e => { e.preventDefault(); const a = $('#kisi-ad').value.trim().slice(0, 18); if (!a) return; if (!K.kisiler[a]) { if (K.kim === 'Misafir') { K.kisiler[a] = K.kisiler.Misafir; delete K.kisiler.Misafir; } else K.kisiler[a] = yeniKisi(); } K.kim = a; $('#kisi-ad').value = ''; yaz(); ayarUygula(); ayarCiz(); S?.cilt(ben().cilt); });
$('#kendi').addEventListener('submit', e => { e.preventDefault(); const t = $('#kendi-metin').value.trim(), p = metniBol(t), u = $('#kendi-uyari'); u.hidden = p.length && !p.some(x => x.h.length > 16); u.textContent = p.length ? 'İçinde 16 harften uzun bir kelime var; onu böl.' : 'Önce bir şeyler yaz.'; if (u.hidden) basla('metin', { metin: t, kaynak: 'Kendi metnin' }); });
$('#niyet-yaz').addEventListener('change', e => { ben().niyet = e.target.value.trim().slice(0, 90); yaz(); ayarCiz(); });
for (const [id, k] of [['a-ses', 'ses'], ['a-muzik', 'muzik'], ['a-parlama', 'parlama']]) $('#' + id).addEventListener('change', e => { K[k] = e.target.checked; yaz(); ayarUygula(); }); $$('[name=kalem]').forEach(r => r.addEventListener('change', () => { K.kalem = r.value; yaz(); ayarUygula(); }));
addEventListener('pagehide', yaz); renk(); ayarUygula(); kur();
