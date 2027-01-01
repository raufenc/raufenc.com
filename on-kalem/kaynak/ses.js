// Bütün sesler tarayıcıda üretilir; dosya indirilmez.
let c, cikis, gurultu, acik = true;
const DIZI = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24]; // beş sesli dizi: seri uzadıkça yükselir
function ac() {
  if (!c) { const A = window.AudioContext || window.webkitAudioContext; if (!A) return false; c = new A(); cikis = c.createDynamicsCompressor(); const g = c.createGain(); g.gain.value = .55; cikis.connect(g).connect(c.destination);
    gurultu = c.createBuffer(1, c.sampleRate, c.sampleRate); const d = gurultu.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
  if (c.state === 'suspended') c.resume(); return true;
}
function his(sure, frek, q, tur, ses, gec = 0, son) { const t = c.currentTime + gec, s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); s.buffer = gurultu; f.type = tur; f.frequency.setValueAtTime(frek, t); if (son) f.frequency.exponentialRampToValueAtTime(son, t + sure); f.Q.value = q; g.gain.setValueAtTime(ses, t); g.gain.exponentialRampToValueAtTime(.001, t + sure); s.connect(f).connect(g).connect(cikis); s.start(t, Math.random() * .5, sure + .02); }
function ton(frek, sure, ses, tip = 'triangle', gec = 0, son) { const t = c.currentTime + gec, o = c.createOscillator(), g = c.createGain(); o.type = tip; o.frequency.setValueAtTime(frek, t); if (son) o.frequency.exponentialRampToValueAtTime(son, t + sure); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(ses, t + .004); g.gain.exponentialRampToValueAtTime(.0008, t + sure); o.connect(g).connect(cikis); o.start(t); o.stop(t + sure + .03); }
const nota = n => 220 * 2 ** (DIZI[n % DIZI.length] / 12);
const cal = f => (...a) => { if (acik && ac()) try { f(...a); } catch {} };
export const ses = {
  ayarla(v) { acik = v; if (v) ac(); },
  hazirla: () => acik && ac(),
  tus: cal(() => { his(.03, 2600, 1.2, 'bandpass', .35); ton(150, .06, .3, 'sine', 0, 80); }),
  carpma: cal((seri, altin) => { const r = Math.random(); his(.13, 1500 + r * 900, .8, 'bandpass', altin ? .2 : .5, 0, 420); if (!altin) ton(120 + r * 30, .14, .4, 'sine', 0, 55); const f = nota(Math.floor(seri / 2)); ton(f * 2, altin ? .8 : .4, altin ? .2 : .11); ton(f * 4.01, .2, .05, 'sine'); }),
  yikilma: cal(altin => { if (altin) [0, 4, 7, 12].forEach((n, i) => ton(440 * 2 ** (n / 12), 1.1, .14, 'triangle', i * .06)); else { his(.65, 900, .5, 'lowpass', .85, 0, 90); ton(95, .5, .7, 'sine', 0, 34); for (let i = 0; i < 6; i++) his(.05, 1200 + Math.random() * 2000, 2, 'bandpass', .18, .12 + i * .06 + Math.random() * .04); } }),
  yanlis: cal(() => { ton(185, .12, .16, 'sine', 0, 140); }),
  bitis: cal(() => [0, 4, 7, 12, 16].forEach((n, i) => ton(330 * 2 ** (n / 12), .9, .13, 'triangle', i * .1))),
};
