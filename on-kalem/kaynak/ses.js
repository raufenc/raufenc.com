// On Kalem sesleri: hepsi tarayıcıda üretilir. Ezgi, Hüseynî'ye yakın bir dizide; kombo sesi inceltmez, kat ekler.
let c, ana, etki, muzik, gur, uzay, acik = true, muzikAcik = true;
const ORAN = [1, 11 / 10, 32 / 27, 4 / 3, 3 / 2, 33 / 20, 16 / 9, 2], RE = 146.83;
const db = v => 10 ** (v / 20), rnd = (a, b) => a + Math.random() * (b - a);
function kur() {
  if (c) { if (c.state === 'suspended') c.resume(); return true; }
  const A = window.AudioContext || window.webkitAudioContext; if (!A) return false; c = new A({ latencyHint: 'interactive' });
  const l = c.createDynamicsCompressor(); l.threshold.value = -6; l.ratio.value = 12; l.attack.value = .002; l.release.value = .08; const r = c.createBiquadFilter(); r.type = 'highshelf'; r.frequency.value = 5000; r.gain.value = -1.5; ana = c.createGain(); ana.gain.value = 1; ana.connect(r).connect(l).connect(c.destination);
  etki = c.createGain(); etki.connect(ana); muzik = c.createGain(); muzik.connect(ana);
  gur = c.createBuffer(1, c.sampleRate, c.sampleRate); const d = gur.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const n = c.sampleRate * 1.4 | 0, ir = c.createBuffer(2, n, c.sampleRate); for (let k = 0; k < 2; k++) { const q = ir.getChannelData(k); for (let i = 0; i < n; i++) q[i] = (Math.random() * 2 - 1) * (1 - i / n) ** 3.2; } uzay = c.createConvolver(); uzay.buffer = ir; const u = c.createGain(); u.gain.value = .16; uzay.connect(u).connect(ana); return true;
}
function cik(hedef, pan, yankı) { const p = c.createStereoPanner ? c.createStereoPanner() : c.createGain(); if (p.pan) p.pan.value = pan || 0; p.connect(hedef); if (yankı) { const g = c.createGain(); g.gain.value = yankı; p.connect(g).connect(uzay); } return p; }
function his(t, sure, f, { q = 1, tip = 'bandpass', dbv = -20, son, pan, yankı, hedef = etki } = {}) { const s = c.createBufferSource(), b = c.createBiquadFilter(), g = c.createGain(); s.buffer = gur; b.type = tip; b.Q.value = q; b.frequency.setValueAtTime(f, t); if (son) b.frequency.exponentialRampToValueAtTime(son, t + sure); g.gain.setValueAtTime(db(dbv + rnd(-1.5, 1.5)), t); g.gain.exponentialRampToValueAtTime(.0005, t + sure); s.connect(b).connect(g).connect(cik(hedef, pan, yankı)); s.start(t, Math.random() * .8, sure + .03); }
function ton(t, sure, f, { tip = 'sine', dbv = -20, son, lp, pan, yankı, hedef = etki, gir = .003 } = {}) { const o = c.createOscillator(), g = c.createGain(); o.type = tip; o.frequency.setValueAtTime(f, t); if (son) o.frequency.exponentialRampToValueAtTime(son, t + sure * .8); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(db(dbv), t + gir); g.gain.exponentialRampToValueAtTime(.0005, t + sure); let n = o; if (lp) { const b = c.createBiquadFilter(); b.type = 'lowpass'; b.frequency.value = lp; o.connect(b); n = b; } n.connect(g).connect(cik(hedef, pan, yankı)); o.start(t); o.stop(t + sure + .05); }
const tel = (t, f, dbv, sure = .5, ek = {}) => { ton(t, sure, f, { tip: 'triangle', dbv, lp: f * 6, yankı: .5, ...ek }); ton(t, sure * .35, f * 2.01, { dbv: dbv - 9, ...ek }); };
const cal = f => (...a) => { if (!acik || !kur()) return; try { f(...a); } catch { /* ses olmazsa oyun sürer */ } };
const perde = (i, n, okt = 2) => { const k = i >= n - 1 ? 0 : [4, 3, 5, 4, 2, 3, 1, 2][(i * 3 + n) % 8]; return RE * okt * ORAN[k]; };

export const ses = {
  ayarla(e, m) { acik = e; muzikAcik = m; if (!e || !m) yatak.dur(); },
  hazirla: cal(() => {}),
  // tuş anında çağrılır; çarpma 83 ms sonraya ses saatiyle yazılır
  vurus: cal(({ i, n, pan, altin, son, ara, kademe }) => {
    const t = c.currentTime + .002, v = t + .083, hizli = ara < 110; yatak.dokun(ara);
    his(t, .014, 1400 * rnd(.95, 1.05), { q: 1.2, dbv: -16, pan }); ton(t, .04, 170, { tip: 'triangle', son: 130, dbv: -19, pan });
    if (!hizli) his(t + .01, .07, 600, { q: 2, son: 2600, dbv: -25, pan: pan * .5 });
    if (altin) { tel(v, perde(i, n, 4), -17, .7, { pan: pan * .5 }); his(v, .05, 5200, { q: 3, dbv: -30, pan }); return; }
    ton(v, .1, 132 * rnd(.97, 1.03), { son: 66, dbv: -12 }); his(v, .09, 6200, { tip: 'lowpass', q: .5, son: 1400, dbv: -11, pan }); his(v, .03, 3400, { tip: 'highpass', q: .5, dbv: -19, pan });
    if (!hizli) for (let k = 0, g = v; k < 3; k++) { his(g, .007, rnd(1200, 3000), { q: 1.5, dbv: -16, pan }); g += rnd(.008, .025); }
    tel(v, perde(i, n), -20 + kademe * .8, .24, { pan: pan * .4 });
  }),
  yikim: cal((altin, kademe) => {
    const t = c.currentTime + .085; if (altin) { [1, 3 / 2, 2, 3].forEach((o, k) => { tel(t + k * .05, RE * 2 * o, -13 - k, 1.1, { pan: (k - 1.5) * .2 }); ton(t + k * .05, .5, RE * 2 * o * 2.76, { dbv: -27 }); }); ton(t, .3, 80, { son: 45, dbv: -14 }); return; }
    ton(t, .42, 92, { son: 41, dbv: -5 }); ton(t, .2, 184, { tip: 'triangle', son: 70, dbv: -12 }); his(t, .5, 7500, { tip: 'lowpass', son: 260, q: .6, dbv: -3, yankı: .7 }); his(t, .16, 2600, { tip: 'highpass', q: .5, dbv: -11 }); for (let k = 0; k < 6; k++) his(t + .06 + k * .045 + rnd(0, .03), .02, rnd(1400, 4200), { q: 2, dbv: -13 - k, pan: rnd(-.5, .5) }); tel(t, RE * 2, -15, .6); if (kademe > 2) tel(t + .02, RE * 4, -19, .6);
    yatak.kis();
  }),
  top: cal(({ pan, ara, altin, i, n, kademe }) => { const t = c.currentTime + .002, v = t + .125, hizli = ara < 110; yatak.dokun(ara); ton(t, .3, 118 * rnd(.95, 1.05), { son: 38, dbv: -7, pan: pan * .5 }); his(t, .2, 5200, { tip: 'lowpass', son: 300, q: .6, dbv: -8, pan, yankı: .5 }); his(t, .02, 2600, { tip: 'highpass', q: .5, dbv: -17, pan });
    if (altin) { tel(v, perde(i, n, 4), -16, .8, { pan: pan * .5 }); return; } his(v, .16, 4800, { tip: 'lowpass', son: 500, q: .5, dbv: -11, pan, yankı: .35 }); if (!hizli) for (let k = 0, g = v; k < 4; k++) { his(g, .012, rnd(900, 2800), { q: 1.6, dbv: -15, pan }); g += rnd(.012, .04); } tel(v, perde(i, n), -21 + kademe * .8, .24, { pan: pan * .4 }); }),
  devAdim: cal(y => { const t = c.currentTime; ton(t, .26, 58, { son: 34, dbv: -22 + y * 10 }); his(t, .14, 380, { tip: 'lowpass', son: 90, dbv: -26 + y * 9 }); }),
  surVur: cal(() => { const t = c.currentTime; ton(t, .7, 74, { son: 30, dbv: -3 }); his(t, .8, 3800, { tip: 'lowpass', son: 120, q: .6, dbv: -4, yankı: .9 }); for (let k = 0; k < 9; k++) his(t + .1 + k * .06 + rnd(0, .03), .03, rnd(500, 1900), { q: 2, dbv: -14 - k, pan: rnd(-.6, .6) }); yatak.kis(); }),
  kademe: cal(() => { const t = c.currentTime; his(t, .3, 400, { son: 4200, q: 1.4, dbv: -20 }); ton(t + .28, .8, RE / 2, { tip: 'triangle', dbv: -9 }); tel(t + .28, RE * 1.5, -12, .8); tel(t + .28, RE * 3, -16, .8); }),
  yanlis: cal(() => ton(c.currentTime, .12, 196, { son: 165, dbv: -21, lp: 600 })),
  bitis: cal(() => { const t = c.currentTime; [0, 2, 4, 7].forEach((k, i) => tel(t + i * .085, RE * 2 * ORAN[k], -13, 1.2)); ton(t + .26, 1.2, RE / 2, { tip: 'triangle', dbv: -12 }); }),
  say: cal(() => his(c.currentTime, .008, 3200, { q: 3, dbv: -28 })),
  sec: cal(() => { his(c.currentTime, .012, 1800, { q: 1.5, dbv: -18 }); tel(c.currentTime, RE * 3, -22, .2); }),
  basla: cal(() => yatak.ac()), dur() { yatak.dur(); }, kademeYaz(k) { yatak.k = k; },
};

// Eşlik: Düyek usûlünde; hızını yazandan alır, tuşlar ona uymak zorunda değildir
const yatak = {
  k: 0, bpm: 92, hedef: 92, adim: 0, t: 0, son: 0, aralar: [], kim: 0, desen: 0,
  ac() { if (!muzikAcik) return; if (!this.kim) { this.g = c.createGain(); this.g.gain.value = 0; this.g.connect(muzik); this.t = c.currentTime + .1; this.adim = 0; this.kim = setInterval(() => this.it(), 40); } },
  dur() { if (this.kim) { clearInterval(this.kim); this.kim = 0; const g = this.g; g.gain.setTargetAtTime(0, c.currentTime, .2); setTimeout(() => g.disconnect(), 1500); } },
  dokun(a) { this.son = c.currentTime; if (a > 50 && a < 1500) { this.aralar.push(a); if (this.aralar.length > 16) this.aralar.shift(); const m = [...this.aralar].sort((x, y) => x - y)[this.aralar.length >> 1]; let b = 60000 / m; while (b > 132) b /= 2; while (b < 66) b *= 2; this.hedef = b; } },
  kis() { if (this.kim) { const g = muzik.gain, t = c.currentTime; g.cancelScheduledValues(t); g.setValueAtTime(.55, t + .08); g.linearRampToValueAtTime(1, t + .4); } },
  it() {
    const uyuk = c.currentTime - this.son > 2.2; this.g.gain.setTargetAtTime(uyuk ? 0 : 1, c.currentTime, uyuk ? .7 : .25);
    while (this.t < c.currentTime + .12) { this.bpm += Math.max(-.35, Math.min(.35, this.hedef - this.bpm)); const s = 30 / this.bpm, a = this.adim % 8, olcu = this.adim >> 3, t = this.t, h = this.g, seyrek = olcu % 48 > 40;
      if (a === 0) { ton(t, s * 8.4, RE / 2, { tip: 'triangle', lp: 300, dbv: -27, hedef: h, gir: .2 }); ton(t, s * 8.4, RE * .75, { tip: 'triangle', lp: 420, dbv: -33, hedef: h, gir: .3 }); }
      if (this.k >= 1 && !seyrek) { if (a === 0 || a === 4) ton(t, .16, 96, { son: 58, dbv: -22, hedef: h }); if (a === 1 || a === 3 || a === 6) his(t, .035, 1800, { q: 2.2, dbv: a === 6 ? -27 : -30, hedef: h, pan: .15 }); if (this.k >= 3 && a % 2) his(t, .015, 6200, { q: 1, dbv: -34, hedef: h, pan: -.2 }); }
      if (this.k >= 2 && [0, 3, 4, 6].includes(a)) ton(t, s * 1.3, RE / 2 * [1, 1, 32 / 27, 4 / 3][olcu % 4] * (a === 6 ? 1.5 : 1), { tip: 'triangle', lp: 420, dbv: -24, hedef: h });
      if (this.k >= 3 && !seyrek) { const D = [[0, , 2, , 4, , 3, 2], [4, , 3, , 2, 1, 0, ,], [7, , 5, 4, , 3, 4, ,], [3, 2, 1, , 0, , 4, ,]][(olcu + this.desen) % 4][a]; if (D !== undefined) tel(t, RE * 2 * ORAN[D], -25, .5, { hedef: h, pan: -.25 }); }
      if (this.k >= 4 && a % 2 === 0) tel(t + s / 2, RE * 4 * ORAN[[4, 7, 5, 4][(a / 2 + olcu) % 4]], -30, .4, { hedef: h, pan: .3 }); if (this.adim % 384 === 383) this.desen++; this.adim++; this.t += s; }
  },
};
