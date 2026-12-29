// GÖRÜNMEYEN — tek çizgi film. Her kare t'nin saf fonksiyonudur (paralel çekim için).
const W = 1080, H = 1920, YG = 1180, SC = 1300, R0 = 6 * SC / (2 * Math.PI), GS = .225, XC = 6 * SC + 540, DUR = 88;
const cv = document.getElementById('c'), ctx = cv.getContext('2d', { alpha: false });
const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const E = mk(W, H), e = E.getContext('2d');
const B1 = mk(W / 4, H / 4), b1 = B1.getContext('2d'), B2 = mk(W / 12 | 0, H / 12 | 0), b2 = B2.getContext('2d');
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); };
const io = (x) => { x = clamp(x); return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const ios = (x) => .5 - .5 * Math.cos(Math.PI * clamp(x));
const lerp = (a, b, p) => a + (b - a) * p;
const hash = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const mix = (a, b, p) => a.map((v, i) => Math.round(lerp(v, b[i], p)));
const rgb = (c, a = 1) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;
const HOT = [255, 250, 232], GOLD = [255, 200, 104], COOL = [246, 214, 160], COLD = [168, 200, 255], IVORY = [250, 243, 228];

// ---------- kamera ----------
const MOV = [[6.7, 8.2, 1], [22.3, 23.7, 2], [31.0, 32.3, 3], [37.1, 38.5, 4], [44.0, 45.4, 5], [50.8, 52.2, 6]];
let C = { cx: 540, s: 1, ty: YG, k: 0, phi: 0 };
const wx = (t) => t < 6.2 ? lerp(-190, 800, (t + 1.2) / 7.4) : lerp(800, SC + 390, clamp((t - 6.2) / 1.95)); // görünmeyenin yürüyüşü
function cam(t) {
  const z0 = 1 - ios((t - 1.0) / 2.7);
  let cx = lerp(lerp(470, 590, clamp(t / 6.7)), wx(t) + 60, z0);
  for (const [a, b, i] of MOV) { const p = io((t - a) / (b - a)); if (p > 0) cx = lerp(cx, i * SC + 540, p); }
  const z = sm(15.3, 17.4, t) * (1 - sm(21.9, 23.2, t));
  const z2 = sm(54.9, 57.0, t) * (1 - sm(57.2, 58.8, t));
  let s = 1 + 1.25 * z0 + .5 * z + .07 * z2, ty = YG + z * 106 + z2 * 14 - 70 * z0;
  cx -= 36 * z2;
  const pb = ios((t - 56.9) / 3.5), kb = ios((t - 56.9) / 3.1);
  s *= 1 + .012 * Math.sin(t * .5) * (1 - pb);
  let k = kb / R0, phi = -.35 * kb * kb * kb;
  if (pb > 0) { s *= Math.exp(Math.log(GS) * pb); ty = lerp(ty, 760 - R0 * GS, pb); }
  if (t > 60.4) phi += -.06 * Math.pow(t - 60.4, 1.35) * .5;
  if (t > 60.4) { s = GS * (1 + .36 * io((t - 65.6) / 2.4)) * lerp(1, .56, io((t - 70.1) / 1.4)); ty = 760 - R0 * s; }
  return { cx, s, ty, k, phi };
}
let UP = false; const UC = [3 * SC + 540, 790];
function P(x, y) {
  let X = x, Y = y;
  if (UP && C.k > 1e-7) { const th = C.k * (UC[0] - XC) + C.phi, r = 1 / C.k + (YG - UC[1]) * .86, a = th * (1 - sm(.55, 1, C.k * R0)), dx = x - UC[0], dy = y - UC[1]; X = XC + r * Math.sin(th) + dx * Math.cos(a) - dy * Math.sin(a); Y = YG + 1 / C.k - r * Math.cos(th) + dx * Math.sin(a) + dy * Math.cos(a); }
  else if (C.k > 1e-7) { const th = C.k * (x - XC) + C.phi, r = 1 / C.k + (YG - y); X = XC + r * Math.sin(th); Y = YG + 1 / C.k - r * Math.cos(th); }
  return [(X - C.cx) * C.s + 540, (Y - YG) * C.s + C.ty];
}

// ---------- çizgi sistemi ----------
const strokes = [], leads = [];
function poly(d, step = 6) {
  const p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); p.setAttribute('d', d);
  const L = p.getTotalLength(), n = Math.max(2, Math.ceil(L / step)), a = [];
  for (let i = 0; i <= n; i++) { const q = p.getPointAtLength(L * i / n); a.push([q.x, q.y]); }
  return a;
}
const ell = (cx, cy, rx, ry, a0 = 0, a1 = 2 * Math.PI, n = 60) => Array.from({ length: n + 1 }, (_, i) => { const a = lerp(a0, a1, i / n); return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)]; });
function st(sc, d, t0, t1, o = {}) {
  const j = o.j ?? .9;
  const pts = (typeof d === 'string' ? poly(d) : d).map((p, i) => [p[0] + sc * SC + (hash(i * 1.7 + sc) * 2 - 1) * j, p[1] + (hash(i * 2.3 + sc + 9) * 2 - 1) * j]);
  let L = 0; const cum = [0];
  for (let i = 1; i < pts.length; i++) { L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); cum.push(L); }
  const s = { sc, pts, cum, L, t0, t1, w: o.w || 5, a: o.a ?? 1, fill: o.fill, dim: o.dim, col: o.col, prop: o.prop };
  strokes.push(s); if (o.lead) leads.push(s); return s;
}
function head(s, t) {
  const p = ios((t - s.t0) / (s.t1 - s.t0)), l = p * s.L; let lo = 0, hi = s.cum.length - 1;
  while (lo < hi) { const m = (lo + hi) >> 1; if (s.cum[m] < l) lo = m + 1; else hi = m; }
  return { i: lo, p };
}
function path(g, pts, a, b) { g.beginPath(); for (let i = a; i <= b; i++) { const q = P(pts[i][0], pts[i][1]); i === a ? g.moveTo(q[0], q[1]) : g.lineTo(q[0], q[1]); } }
function fillPoly(g, pts, c0, c1, a) {
  let y0 = 1e9, y1 = -1e9; const q = pts.map((p) => { const r = P(p[0], p[1]); y0 = Math.min(y0, r[1]); y1 = Math.max(y1, r[1]); return r; });
  const gr = g.createLinearGradient(0, y0, 0, y1 + .1); gr.addColorStop(0, rgb(c0)); gr.addColorStop(1, rgb(c1));
  g.globalAlpha = a; g.fillStyle = gr; g.beginPath(); q.forEach((r, i) => i ? g.lineTo(r[0], r[1]) : g.moveTo(r[0], r[1])); g.closePath(); g.fill(); g.globalAlpha = 1;
}
const seen = (sc) => C.k > 1e-7 || Math.abs(sc * SC + 540 - C.cx) < SC * 1.05;
function drawStrokes(t, ring) {
  e.lineJoin = 'round'; e.lineCap = 'round';
  for (const s of strokes) {
    UP = s.sc === 3; if (t < s.t0 || !seen(s.sc)) continue;
    const { i, p } = head(s, t); if (i < 1) continue;
    let a = s.a * ring * (1 + .5 * sm(60.2, 61.4, t)); if (s.dim) a *= s.dim(t); if (s.prop) a *= 1 - sm(56.9, 58.0, t); if (a <= .01) continue;
    const lw = Math.max(1.15, s.w * Math.pow(C.s, .72));
    const age = t - s.t1, cool = clamp(age / 2.2);
    const base = s.col || mix(GOLD, COOL, cool);
    e.lineWidth = lw; e.strokeStyle = rgb(base, a * lerp(.95, .66, cool)); path(e, s.pts, 0, i); e.stroke();
    if (age < .5 && s.w >= 4) { // sıcak uç
      const n = 10, back = Math.min(i, Math.ceil(s.pts.length * .3)), f = 1 - clamp(age / .5);
      for (let k = 0; k < n; k++) {
        const a0 = i - Math.round(back * (1 - k / n)), a1 = i - Math.round(back * (1 - (k + 1) / n)); if (a1 <= a0) continue;
        e.lineWidth = lw * (1 + .5 * k / n); e.strokeStyle = rgb(mix(GOLD, HOT, k / n), a * f * (k + 1) / n); path(e, s.pts, a0, a1); e.stroke();
      }
    }
  }
  UP = false;
}

// ---------- ışık lekeleri ----------
function glow(stops) { const c = mk(256, 256), g = c.getContext('2d'), r = g.createRadialGradient(128, 128, 0, 128, 128, 128); stops.forEach(([o, col]) => r.addColorStop(o, col)); g.fillStyle = r; g.fillRect(0, 0, 256, 256); return c; }
const gWarm = glow([[0, 'rgba(255,236,196,1)'], [.08, 'rgba(255,214,140,.75)'], [.3, 'rgba(255,170,72,.26)'], [.65, 'rgba(255,130,40,.06)'], [1, 'rgba(255,120,30,0)']]);
const gCore = glow([[0, 'rgba(255,255,250,1)'], [.25, 'rgba(255,244,214,.95)'], [.5, 'rgba(255,206,120,.4)'], [1, 'rgba(255,170,60,0)']]);
const gCold = glow([[0, 'rgba(225,238,255,1)'], [.1, 'rgba(170,205,255,.7)'], [.4, 'rgba(110,160,255,.18)'], [1, 'rgba(80,130,255,0)']]);
const gFlake = glow([[0, 'rgba(255,255,255,1)'], [.4, 'rgba(255,255,255,.55)'], [1, 'rgba(255,255,255,0)']]);
const spr = (g, im, x, y, r, a = 1) => { if (a <= .003 || r <= 0) return; g.globalAlpha = clamp(a); g.drawImage(im, x - r, y - r, 2 * r, 2 * r); g.globalAlpha = 1; };

// ================= SAHNELER =================
const embers = []; // {x,y,t,r,f}
const em = (sc, x, y, t, r, off) => embers.push({ x: sc * SC + x, y, t, r, off, sc });

// --- 1: sadaka taşı
const K1 = .74, HY = YG - 528 * K1;
const q1 = (d) => (typeof d === 'string' ? poly(d) : d).map((p) => [540 + (p[0] - 540) * K1, YG + (p[1] - YG) * K1]);
st(1, q1('M440,652 L424,1112 L388,1132 L388,1180 L692,1180 L692,1132 L656,1112 L640,652'), 9.25, 10.95, { lead: 1, w: 5.5, fill: { c: [[78, 94, 144], [24, 33, 68]], a: .97 } });
st(1, q1(ell(540, 652, 100, 30, Math.PI, 3 * Math.PI)), 8.35, 9.25, { lead: 1, w: 5, fill: { c: [[132, 148, 194], [80, 97, 146]], a: .97 } });
st(1, q1(ell(540, 655, 66, 17, Math.PI, 3 * Math.PI)), 9.3, 10.4, { w: 4, fill: { c: [[14, 16, 36], [38, 34, 52]], a: 1 } });
st(1, q1('M424,1112 C480,1126 600,1126 656,1112'), 10.3, 11.1, { w: 3, a: .6 });
st(1, q1('M470,700 C462,820 474,940 460,1080'), 10.2, 11.4, { w: 2, a: .28 }); st(1, q1('M592,710 C604,800 588,900 606,1060'), 10.3, 11.4, { w: 2, a: .22 });
em(1, 540, HY - 6, 12.0, 250);
const COINS = [[12.02, -34, 1], [12.4, -8, 7], [12.81, 16, 0], [13.2, 38, 6], [13.7, 3, -5]].map((c, i) => ({ t: c[0], x: SC + 540 + c[1] * K1, y: HY + c[2] * K1, i }));

// --- 2: veresiye defteri
const BOOK = 'M540,716 C470,664 300,662 176,702 L176,1128 C300,1088 470,1092 540,1142 C610,1092 780,1088 904,1128 L904,702 C780,662 610,664 540,716';
st(2, 'M540,740 L540,1160 C470,1112 300,1108 156,1150 L156,716 L176,704', 24.3, 25.3, { w: 3.5, a: .7 });
st(2, 'M540,1160 C610,1112 780,1108 924,1150 L924,716 L904,704', 24.3, 25.3, { w: 3.5, a: .7 });
st(2, BOOK, 23.7, 25.2, { lead: 1, w: 5, fill: { c: [[150, 108, 62], [84, 54, 34]], a: .93 } });
st(2, 'M540,716 L540,1142', 24.8, 25.4, { w: 4, a: .9 });
const rows = [];
for (let pg = 0; pg < 2; pg++) for (let r = 0; r < 7; r++) {
  const x0 = pg ? 584 : 222, x1 = pg ? 858 : 496, y = 754 + r * 50, cur = (x) => { const u = pg ? (x - 540) / 364 : (540 - x) / 364; return -46 * Math.sin(Math.min(1, u * 1.15) * Math.PI) * .62 + (1 - u) * 14 - 6; };
  const segs = []; let x = x0 + 4; const lim = x0 + (x1 - x0) * .56;
  for (let w = 0; w < 3; w++) { const len = 26 + 44 * hash(r * 7 + w * 5 + pg * 13); if (x + len > lim) break; segs.push([[x, y + cur(x)], [x + len / 2, y + cur(x + len / 2)], [x + len, y + cur(x + len)]]); x += len + 15; }
  const nt = 1 + (hash(r * 3.7 + pg * 1.9) * 5 | 0); for (let k = 0; k < Math.min(4, nt); k++) { const xx = x0 + (x1 - x0) * .7 + k * 15; segs.push([[xx + 2, y + cur(xx) - 13], [xx - 2, y + cur(xx) + 10]]); } if (nt > 4) { const a = x0 + (x1 - x0) * .7 - 10, b = a + 66; segs.push([[a, y + cur(a) + 6], [b, y + cur(b) - 9]]); }
  rows.push({ pg, r, y, x0, x1, cur, segs, te: 99 });
}
for (let pg = 0; pg < 2; pg++) { const X0 = pg ? 584 : 222, X1 = pg ? 858 : 496, cu = rows[pg * 7].cur; for (let r = 0; r < 8; r++) { const pts = []; for (let u = 0; u <= 1; u += .05) { const x = lerp(X0 - 12, X1 + 12, u); pts.push([x, 754 + r * 50 - 24 + cu(x)]); } st(2, pts, 24.9 + r * .05, 25.4 + r * .05, { w: 1.8, a: .42, j: .1, col: [70, 38, 24] }); } const xc = X0 + (X1 - X0) * .62; st(2, [[xc, 754 - 24 + cu(xc)], [xc, 754 + 326 + cu(xc)]], 25.0, 25.5, { w: 2.2, a: .5, j: .1, col: [70, 38, 24] }); }
const ORDER = Array.from({ length: 14 }, (_, i) => i);
ORDER.forEach((ri, k) => { const w = rows[ri], a = 26.85 + k * .165, pts = []; for (let u = 0; u <= 1; u += .03) { const x = lerp(w.x0 - 8, w.x1 + 8, k % 2 ? 1 - u : u); pts.push([x, w.y + w.cur(x)]); } w.te = a + .15; st(2, pts, a, a + .155, { lead: 1, w: 5.5, j: .3, dim: (t) => 1 - sm(w.te + .15, w.te + 1.0, t) }); });
rows.forEach((w, i) => w.segs.forEach((pts, k) => st(2, pts, 25.05 + w.r * .15 + k * .05, 25.35 + w.r * .15 + k * .05, { w: 4.2, a: .85, j: .2, col: [58, 30, 20], dim: (t) => 1 - .96 * sm(w.te, w.te + .7, t) })));
// raflar
for (const y of [330, 520]) st(2, `M60,${y} L1020,${y}`, 22.9, 24.0, { w: 2.5, a: .24, prop: 1 });
for (let i = 0; i < 10; i++) { const y = i < 6 ? 330 : 520, x = i < 6 ? 120 + i * 160 : [130, 262, 818, 950][i - 6], h = 64 + 34 * hash(i + 3), w = 27 + 11 * hash(i), t0 = 23.0 + i * .05; st(2, `M${x - w * .62},${y} C${x - w * 1.25},${y - h * .3} ${x - w * 1.15},${y - h * .72} ${x - w * .55},${y - h * .84} L${x - w * .55},${y - h} L${x + w * .55},${y - h} L${x + w * .55},${y - h * .84} C${x + w * 1.15},${y - h * .72} ${x + w * 1.25},${y - h * .3} ${x + w * .62},${y}`, t0, t0 + 1.2, { w: 2.4, a: .3, prop: 1, fill: { c: [[70, 48, 40], [44, 30, 32]], a: .7 } }); st(2, `M${x - w * .75},${y - h} L${x + w * .75},${y - h} C${x + w * .5},${y - h - 13} ${x - w * .5},${y - h - 13} ${x - w * .75},${y - h}`, t0 + .5, t0 + 1.3, { w: 2.4, a: .34, prop: 1 }); st(2, ell(x, y - h - 15, 4, 4), t0 + .8, t0 + 1.3, { w: 2.2, a: .34, prop: 1 }); }
st(2, 'M492,520 L588,520 M492,520', 23.4, 24.0, { prop: 1, w: 5, a: .8 }); st(2, 'M506,520 C512,500 530,498 536,486 L536,396 L544,396 L544,486 C550,498 568,500 574,520 Z', 23.4, 24.3, { prop: 1, w: 3, a: .75, fill: { c: [[150, 104, 56], [96, 62, 40]], a: .85 } }); st(2, 'M424,408 C470,392 510,404 540,400 C570,404 610,392 656,408', 23.7, 24.4, { prop: 1, w: 4, a: .85 }); st(2, ell(540, 388, 8, 8), 23.9, 24.4, { prop: 1, w: 3, a: .8 });
for (const x of [424, 656]) { st(2, `M${x},408 L${x - 44},478`, 23.9, 24.5, { prop: 1, w: 2, a: .6 }); st(2, `M${x},408 L${x + 44},478`, 23.9, 24.5, { prop: 1, w: 2, a: .6 }); st(2, `M${x - 52},478 L${x + 52},478 C${x + 40},504 ${x - 40},504 ${x - 52},478 Z`, 24.0, 24.6, { prop: 1, w: 3, a: .8, fill: { c: [[150, 104, 56], [96, 62, 40]], a: .85 } }); }
em(2, 540, 960, 27.0, 300);

// --- 3: kuş evi
for (let r = 0; r < 9; r++) { const y = 180 + r * 125; st(3, `M-60,${y} L1140,${y}`, 31.1, 32.4, { w: 2.4, a: .27, prop: 1 }); for (let c = 0; c < 5; c++) st(3, `M${(c * 260 + (r % 2) * 130) - 20},${y} L${(c * 260 + (r % 2) * 130) - 20},${y + 125}`, 31.3, 32.4, { w: 2.4, a: .27, prop: 1 }); }
st(3, 'M-80,250 L1160,250 L1160,318 L-80,318 Z', 31.1, 32.2, { w: 4, a: .6, prop: 1, fill: { c: [[92, 88, 128], [52, 50, 88]], a: .97 } }); st(3, 'M-80,238 L1160,238', 31.1, 32.0, { w: 9, a: .5, prop: 1, col: [214, 226, 255] }); for (let i = 0; i < 9; i++) st(3, `M${-10 + i * 132},318 L${-10 + i * 132},352 L${26 + i * 132},318`, 31.6, 32.4, { w: 3, a: .5, prop: 1 });
const stoneF = { c: [[128, 116, 140], [52, 46, 78]], a: .97 };
st(3, 'M540,1060 C500,1050 480,1010 470,980 C440,975 400,950 384,900 L318,900 L318,872 L350,872 L350,712 L338,712 L338,698 C352,640 380,622 402,620 C424,622 452,640 466,698 L458,698 L458,640 L446,640 L446,624 C462,548 510,520 540,518 C570,520 618,548 634,624 L622,624 L622,698 L614,698 C628,640 656,622 678,620 C700,622 728,640 742,698 L742,712 L730,712 L730,872 L762,872 L762,900 L696,900 C680,950 640,975 610,980 C600,1010 580,1050 540,1060', 32.3, 34.4, { lead: 1, w: 4.6, fill: stoneF });
const arch = (x, y, w, h) => `M${x - w},${y} L${x - w},${y - h} C${x - w},${y - h - w * 1.1} ${x - w * .3},${y - h - w * 1.35} ${x},${y - h - w * 1.6} C${x + w * .3},${y - h - w * 1.35} ${x + w},${y - h - w * 1.1} ${x + w},${y - h} L${x + w},${y} Z`;
const WIN = [[540, 872, 34, 92], [376, 872, 15, 56], [430, 872, 15, 56], [650, 872, 15, 56], [704, 872, 15, 56], [540, 700, 15, 22], [496, 708, 11, 22], [584, 708, 11, 22], [402, 776, 13, 20], [678, 776, 13, 20]];
WIN.forEach((w, i) => st(3, arch(...w), 33.4 + i * .07, 34.2 + i * .07, { w: 3, a: .95 }));
st(3, 'M318,872 L762,872', 33.0, 33.8, { w: 3.5 }); st(3, 'M446,640 L634,640', 33.4, 34, { w: 3 }); st(3, 'M350,712 L458,712', 33.4, 34, { w: 3 }); st(3, 'M622,712 L730,712', 33.5, 34.1, { w: 3 });
st(3, 'M540,518 L540,478', 33.8, 34.2, { w: 3.5 }); 
for (let i = 0; i < 13; i++) st(3, `M${328 + i * 35.4},872 L${328 + i * 35.4},838`, 34.0 + i * .02, 34.4 + i * .02, { w: 2.4, a: .8 }); st(3, 'M318,838 L762,838', 34.0, 34.6, { w: 3 });
em(3, 540, 800, 34.5, 330);
const BIRDS = [[330, 838, 33.6, 1], [468, 838, 34.0, 1], [604, 838, 34.35, -1], [736, 838, 33.8, -1], [402, 698 - 82, 34.6, 1]];

// --- 4: yaşlı komşunun kapısı
st(4, 'M34,1180 L34,420 L1012,420 L1012,1180', 38.0, 39.0, { w: 3.5, a: .6, fill: { c: [[104, 112, 160], [74, 82, 132]], a: .98 }, prop: 1 }); st(4, 'M4,420 L1042,420 M4,420', 38.0, 38.8, { w: 7, a: .7, prop: 1 }); st(4, 'M20,396 L1026,396 M20,396', 38.1, 38.9, { w: 9, a: .75, prop: 1, col: [236, 242, 255] });
for (const [bx, by] of [[90, 520], [260, 610], [820, 560], [900, 760], [770, 700], [90, 1040], [890, 1010]]) { st(4, `M${bx},${by} L${bx + 58},${by} M${bx},${by}`, 38.6, 39.2, { w: 2, a: .24, prop: 1 }); st(4, `M${bx + 26},${by + 24} L${bx + 84},${by + 24} M${bx + 26},${by + 24}`, 38.7, 39.3, { w: 2, a: .24, prop: 1 }); }
st(4, 'M330,1180 L330,1150 L364,1150 L364,1120 L392,1120 L392,640 C392,560 460,520 540,520 C620,520 688,560 688,640 L688,1120 L716,1120 L716,1150 L750,1150 L750,1180', 38.4, 39.7, { lead: 1, w: 5, fill: { c: [[72, 62, 92], [40, 34, 58]], a: .97 } });
st(4, 'M424,1120 L424,660 L656,660 L656,1120', 38.9, 39.8, { w: 4, fill: { c: [[122, 74, 44], [70, 40, 30]], a: .97 } });
st(4, 'M424,640 C424,586 476,552 540,552 C604,552 656,586 656,640 Z', 38.9, 39.8, { w: 4, fill: { c: [[255, 214, 140], [230, 150, 70]], a: .8 } });
st(4, 'M540,552 L540,640', 39.3, 39.8, { w: 3 }); st(4, 'M482,572 L540,640 L598,572', 39.3, 39.9, { w: 3 });
for (const [a, b] of [[448, 524], [556, 632]]) { st(4, `M${a},690 L${b},690 L${b},850 L${a},850 Z`, 39.2, 39.9, { w: 3, a: .7 }); st(4, `M${a},890 L${b},890 L${b},1090 L${a},1090 Z`, 39.2, 39.9, { w: 3, a: .7 }); }
st(4, ell(634, 872, 7, 7), 39.4, 39.8, { w: 4 });
const BELL = [738, 880]; st(4, ell(BELL[0], BELL[1], 17, 17), 39.5, 40, { w: 3.5 }); st(4, ell(BELL[0], BELL[1], 6, 6), 39.6, 40, { w: 3.5 });
st(4, 'M120,720 L290,720 L290,930 L120,930 Z', 38.5, 39.5, { prop: 1, w: 3.5, a: .75, fill: { c: [[224, 160, 90], [150, 90, 56]], a: .5 } }); st(4, 'M205,720 L205,930', 38.8, 39.5, { prop: 1, w: 3, a: .7 }); st(4, 'M104,934 L306,934', 38.8, 39.5, { prop: 1, w: 4, a: .8 });
st(4, 'M126,726 C170,760 160,840 130,900', 39, 39.6, { prop: 1, w: 2.4, a: .5 }); st(4, 'M284,726 C240,760 250,840 280,900', 39, 39.6, { prop: 1, w: 2.4, a: .5 });
st(4, 'M350,1149 L350,930 C350,896 312,896 312,926', 39.4, 40.0, { w: 5, a: .9 }); // baston
st(4, 'M846,1176 L812,850', 42.1, 42.6, { w: 6 }); st(4, 'M794,850 L830,846', 42.3, 42.6, { w: 6 }); st(4, 'M826,1086 C822,1130 836,1172 850,1180 C870,1174 878,1120 870,1080 Z', 42.2, 42.8, { w: 4.5, fill: { c: [[120, 130, 160], [70, 80, 112]], a: .95 } });
em(4, 540, 600, 39.5, 300);
em(4, 540, 1140, 41.9, 300);

// --- 5: hastane
st(5, ell(470, 440, 58, 58), 45.5, 46.2, { w: 3.5, a: .6, prop: 1 }); st(5, 'M470,440 L470,400', 46, 46.3, { w: 3.5, a: .7, prop: 1 }); st(5, 'M470,440 L508,448', 46, 46.3, { w: 3.5, a: .7, prop: 1 });
st(5, 'M720,380 L950,380 L950,690 L720,690 Z', 45.4, 46.4, { w: 3.5, a: .55, prop: 1, fill: { c: [[36, 54, 104], [62, 84, 146]], a: .55 } }); st(5, 'M835,380 L835,690', 45.8, 46.4, { w: 3, a: .5, prop: 1 }); st(5, 'M720,535 L950,535', 45.8, 46.4, { w: 3, a: .5, prop: 1 });
st(5, 'M206,1000 L206,590 C206,570 168,570 168,596', 45.3, 46.2, { w: 4, a: .75 }); st(5, 'M146,602 L190,602 L186,694 C186,708 150,708 150,694 Z', 45.7, 46.3, { w: 3.5, a: .8, fill: { c: [[130, 166, 224], [80, 110, 170]], a: .5 } }); st(5, 'M168,706 C166,780 120,800 128,892', 45.9, 46.5, { w: 2.6, a: .7 });
st(5, 'M-90,992 L356,992 L356,1046 L-90,1046 Z', 45.2, 46.1, { w: 4, a: .85, fill: { c: [[196, 206, 234], [140, 154, 200]], a: .97 } });
st(5, 'M-90,992 L-90,900 C-50,872 0,874 44,900 C110,872 190,884 244,918 C300,920 346,946 356,992 Z', 45.3, 46.3, { w: 4.5, a: .95, fill: { c: [[126, 146, 206], [82, 100, 160]], a: .97 } });
st(5, 'M40,902 C70,930 60,960 74,990', 45.8, 46.5, { w: 2.6, a: .45 }); st(5, 'M160,884 C176,920 168,956 180,990', 45.8, 46.5, { w: 2.6, a: .45 });
st(5, 'M352,1180 L352,930 L370,930 L370,1180', 45.4, 46.2, { w: 4.5, a: .9, fill: { c: [[92, 104, 146], [58, 68, 108]], a: .97 } }); st(5, 'M20,1046 L20,1180', 45.5, 46.1, { w: 4, a: .7 });
for (const x of [560]) { st(5, `M${x - 95},1012 L${x + 80},1012 L${x + 102},806`, 45.3, 46.2, { w: 5, a: .8 }); st(5, `M${x - 78},1012 L${x - 90},1180`, 45.5, 46.3, { w: 4, a: .7 }); st(5, `M${x + 72},1012 L${x + 88},1180`, 45.5, 46.3, { w: 4, a: .7 }); }
// uyuyan refakatçi (yüzü yok)
st(5, 'M604,824 C640,850 652,930 644,1004 L470,1008 C446,1012 440,1030 442,1060 L448,1160 C446,1174 424,1180 392,1180 C384,1166 400,1158 408,1150 L402,1050 C396,990 430,960 484,956 C506,950 510,930 506,900 C502,870 512,842 530,828', 45.4, 46.7, { lead: 1, w: 5, fill: { c: [[66, 78, 122], [34, 42, 78]], a: .97 } });
st(5, 'M604,824 C614,800 604,790 590,790 C606,750 590,704 548,698 C506,694 476,722 478,760 C478,786 492,802 506,808 C514,818 520,826 530,828', 46.0, 46.8, { w: 5, fill: { c: [[214, 168, 136], [164, 118, 100]], a: .97 } });
st(5, 'M470,764 C468,712 504,686 550,690 C598,696 616,740 604,782 C566,748 512,742 470,764 Z', 46.2, 46.9, { w: 5, fill: { c: [[168, 88, 66], [120, 58, 52]], a: 1 } }); st(5, 'M470,764 C512,742 566,748 604,782 L600,800 C562,766 512,760 474,782 Z', 46.3, 46.9, { w: 3.4, fill: { c: [[206, 126, 88], [160, 86, 66]], a: 1 } }); // bere
st(5, 'M600,880 C580,940 540,960 500,962', 46.4, 47.0, { w: 3.5, a: .6 });
const BLK = poly('M396,1118 C384,1060 388,1006 420,972 C452,944 490,936 502,900 C508,862 530,822 580,812 C628,806 656,842 664,900 C672,980 668,1060 660,1120 C590,1140 470,1142 396,1118 Z', 8);
const FOLD = ['M596,828 C628,900 640,1000 632,1104', 'M548,846 C566,930 588,1020 580,1116', 'M506,908 C520,980 532,1050 524,1120', 'M446,966 C462,1020 470,1070 462,1112'].map((d) => poly(d, 8));
em(5, 545, 960, 48.0, 300);

// --- 6: sofra
st(6, 'M540,-20 L540,330', 51.0, 51.9, { w: 3, a: .6 }); st(6, 'M540,330 C480,336 440,380 424,440 L656,440 C640,380 600,336 540,330', 51.2, 52.1, { w: 4.5, a: .9, fill: { c: [[120, 76, 44], [190, 120, 60]], a: .95 } }); st(6, 'M424,440 C480,456 600,456 656,440', 51.6, 52.2, { w: 4 });
const chair = (x0, x1, yt, yb, t0) => { const c = (x0 + x1) / 2; st(6, `M${x0 - 12},${yb} L${x0},${yt} C${x0},${yt - 22} ${x0 + 20},${yt - 22} ${x0 + 20},${yt} L${x0 + 12},${yb}`, t0, t0 + .9, { w: 3.6, a: .5, fill: { c: [[92, 60, 46], [60, 40, 40]], a: .8 } }); st(6, `M${x1 + 12},${yb} L${x1},${yt} C${x1},${yt - 22} ${x1 - 20},${yt - 22} ${x1 - 20},${yt} L${x1 - 12},${yb}`, t0, t0 + .9, { w: 3.6, a: .5, fill: { c: [[92, 60, 46], [60, 40, 40]], a: .8 } }); for (let i = 0; i < 3; i++) { const y = lerp(yt + 14, yb - 60, i / 2.7), h = (yb - yt) * .085; st(6, `M${x0 + 20},${y} C${c - 40},${y - 16} ${c + 40},${y - 16} ${x1 - 20},${y} L${x1 - 18},${y + h} C${c + 40},${y + h - 14} ${c - 40},${y + h - 14} ${x0 + 18},${y + h} Z`, t0 + .2 + i * .1, t0 + 1, { w: 3.2, a: .5, fill: { c: [[92, 60, 46], [60, 40, 40]], a: .8 } }); } };
chair(214, 442, 690, 1044, 51.5); chair(682, 854, 846, 1044, 51.7);
st(6, 'M52,1040 L1028,1040 L1084,1180 L-4,1180 Z', 51.2, 52.0, { w: 4, a: .7, fill: { c: [[132, 82, 56], [84, 50, 40]], a: .98 } }); st(6, 'M34,1082 L1046,1082 M34,1082', 51.4, 52.1, { w: 2, a: .22 });
const plF = { c: [[126, 118, 132], [66, 62, 88]], a: .97 }, plI = { c: [[84, 80, 104], [112, 106, 126]], a: .97 };
const dimL = (t) => 1 - .35 * sm(55.2, 56.4, t);
st(6, ell(328, 1108, 190, 44, Math.PI, 3 * Math.PI), 51.5, 52.1, { lead: 1, w: 5, fill: plF, dim: dimL }); st(6, ell(328, 1105, 128, 27), 51.7, 52.2, { w: 3.4, a: .8, fill: plI, dim: dimL });
st(6, ell(768, 1112, 132, 33, Math.PI, 3 * Math.PI), 52.1, 52.6, { lead: 1, w: 5, fill: plF }); st(6, ell(768, 1110, 88, 19), 52.2, 52.7, { w: 3.4, a: .8, fill: plI });
st(6, 'M930,1044 L937,1118 C939,1132 983,1132 985,1118 L992,1044', 52.0, 52.6, { w: 4, a: .85, fill: { c: [[120, 132, 176], [86, 96, 140]], a: .6 } }); st(6, ell(961, 1044, 31, 7), 52.2, 52.8, { w: 3.4, a: .85 });
st(6, 'M86,1150 L112,1096', 52.0, 52.5, { w: 5, a: .8 }); st(6, ell(118, 1082, 12, 15), 52.0, 52.5, { w: 3.5, a: .8, fill: { c: [[190, 184, 196], [130, 126, 150]], a: .95 } });
em(6, 768, 1092, 54.9, 300);

// ---------- görünmeyenin ışığı ----------
const S = (i, x) => i * SC + x;
const S0T = []; for (let t = -1.2; t < 7.95; t += t < 6.1 ? .5 : .27) S0T.push(t);
const keys = [...S0T.map((t, i) => [t, wx(t) + 14, 1000 + (i % 2 ? 7 : -7)]), [11.6, S(1, 540), HY - 132], [13.8, S(1, 540), HY - 140], [15.6, S(1, 1180), 960], [22.2, S(1, 1230), 930], [22.9, S(2, 200), 820],
  [26.6, S(2, 210), 700], [29.6, S(2, 860), 880], [30.9, S(2, 1200), 760], [31.8, S(3, 300), 1000], [35.1, S(3, 540), 800], [36.7, S(3, 560), 790], [37.8, S(4, 60), 1000], [40.0, S(4, 330), 1100], [40.65, S(4, 740), 1110], [41.2, S(4, 340), 1130], [41.9, S(4, 730), 1130],
  [42.5, S(4, 628), 918], [43.45, S(4, 622), 922], [43.95, S(4, 720), 1070], [44.5, S(4, 1150), 980], [45.2, S(5, 300), 860], [47.0, S(5, 420), 1110], [47.8, S(5, 500), 930], [48.7, S(5, 600), 800], [49.7, S(5, 640), 760], [50.9, S(5, 1050), 900], [53.4, S(6, 330), 1030], [53.75, S(6, 330), 1030], [54.85, S(6, 764), 1040], [55.7, S(6, 780), 950], [57.2, S(6, 840), 900], [59, S(6, 900), 1000]];
const anc = []; for (const s of leads) { anc.push([s.t0, s.pts[0][0], s.pts[0][1], s]); const q = s.pts[s.pts.length - 1]; anc.push([s.t1, q[0], q[1]]); }
for (const k of keys) if (!leads.some((s) => k[0] > s.t0 - .01 && k[0] < s.t1 + .01)) anc.push(k.slice()); anc.sort((a, b) => a[0] - b[0]);
function sparkAt(t) {
  let lo = 0, hi = anc.length - 1; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (anc[m][0] <= t) lo = m; else hi = m - 1; }
  const A = anc[lo], B = anc[Math.min(lo + 1, anc.length - 1)];
  if (A[3] && t <= A[3].t1) { const q = A[3].pts[head(A[3], t).i]; return [q[0], q[1]]; }
  const p = B === A ? 1 : ios((t - A[0]) / (B[0] - A[0])), d = B[1] - A[1], lift = Math.min(70, Math.abs(d) * .12) * Math.sin(Math.PI * p);
  return [lerp(A[1], B[1], p) + 5 * Math.sin(t * 2.1), lerp(A[2], B[2], p) - lift + 7 * Math.sin(t * 2.9)];
}
const sparkB = (t) => { let b = 1; b *= 1 - sm(14.4, 15.4, t) * (1 - sm(22.4, 23.0, t)); b *= 1 - sm(56.7, 57.9, t); return b * sm(-.6, .3, t); };
const gKeys = [[-.5, 30], [7.8, S(1, 290)], [8.3, S(1, 388)], [10.6, S(1, 692)], [15.6, S(1, 1180)], [22.4, S(1, 1260)], [23.6, S(2, 900)], [30.9, S(2, 1190)], [32.2, S(3, 1000)], [37, S(3, 1180)], [38.4, S(4, 1000)], [44, S(4, 1180)], [45.3, S(5, 1000)], [50.7, S(5, 1190)], [52, S(6, 1000)], [56.9, S(6, 1100)], [60.1, 7 * SC - 110]];
const groundX = (t) => { for (let i = 1; i < gKeys.length; i++) if (t < gKeys[i][0]) return lerp(gKeys[i - 1][1], gKeys[i][1], ios((t - gKeys[i - 1][0]) / (gKeys[i][0] - gKeys[i - 1][0]))); return gKeys[gKeys.length - 1][1]; };
const steps = []; // ayak izleri
const walk = (t0, t1, x0, x1, n) => { for (let i = 0; i < n; i++) steps.push({ t: lerp(t0, t1, i / n), x: lerp(x0, x1, i / n), o: i % 2, sc: Math.floor(lerp(x0, x1, i / n) / SC) }); };
for (const [i, t] of S0T.entries()) steps.push({ t, x: wx(t), o: i % 2, sc: Math.floor(wx(t) / SC) }); walk(13.9, 15.9, S(1, 700), S(1, 1240), 4); walk(43.7, 45.0, S(4, 900), S(4, 1270), 3);
const SOLE = [[0, 1.2], [.05, 3.8], [.14, 5.4], [.26, 5], [.4, 3.7], [.52, 4.6], [.68, 7], [.82, 6.9], [.93, 4.6], [1, 1]];
const foot = (x, y, k = 1) => [SOLE.map(([u, h]) => [x + (u * 60 - 30) * k, y - h * k]).concat(SOLE.slice().reverse().map(([u, h]) => [x + (u * 60 - 30) * k, y + h * k]))];

// ---------- gökyüzü, siluet, zemin ----------
const interF = (cx) => { let m = 0; for (const [i, v] of [[2, 1], [3, .5], [5, 1], [6, 1]]) m = Math.max(m, v * (1 - sm(SC * .32, SC * .78, Math.abs(cx - (i * SC + 540))))); return m; };
const silA = [], silB = [];
function dome(x, y, r) { return `L${x - r},${y} C${x - r},${y - r * .9} ${x - r * .45},${y - r * 1.12} ${x},${y - r * 1.2} C${x + r * .45},${y - r * 1.12} ${x + r},${y - r * .9} ${x + r},${y} `; }
const minaret = (x, y, h) => `L${x - 9},${y} L${x - 9},${y - h} L${x - 15},${y - h} L${x - 15},${y - h - 12} L${x - 8},${y - h - 12} L${x - 8},${y - h - 60} L${x},${y - h - 118} L${x + 8},${y - h - 60} L${x + 8},${y - h - 12} L${x + 15},${y - h - 12} L${x + 15},${y - h} L${x + 9},${y - h} L${x + 9},${y} `;
const mosque = (x, k = 1) => `M${x - 300 * k},1200 L${x - 300 * k},960 ` + minaret(x - 270 * k, 960, 330 * k) + `L${x - 222 * k},960 L${x - 222 * k},900 ` + dome(x - 163 * k, 900, 50 * k) + `L${x - 106 * k},900 L${x - 106 * k},850 ` + dome(x, 850, 104 * k) + `L${x + 106 * k},900 ` + dome(x + 163 * k, 900, 50 * k) + `L${x + 222 * k},900 L${x + 222 * k},960 ` + minaret(x + 260 * k, 960, 330 * k) + `L${x + 300 * k},960 L${x + 300 * k},1200 Z`;
const p2 = (d) => new Path2D(d);
const farOld = p2(mosque(260) + mosque(1040, .74) + 'M-400,1200 L-400,1010 L-60,1000 L-60,1040 L700,1030 L700,990 L820,990 L820,1200 Z M1240,1200 L1240,1000 L1330,980 L1420,1000 L1420,1200 Z M1400,1200 L1400,1030 L1800,1010 L1800,1200Z');
const house = (x, w, h) => `M${x},1200 L${x},${1200 - h * .55} L${x - 26},${1200 - h * .58} L${x - 26},${1200 - h} L${x - 50},${1200 - h} L${x + w / 2},${1200 - h - w * .34} L${x + w + 50},${1200 - h} L${x + w + 26},${1200 - h} L${x + w + 26},${1200 - h * .58} L${x + w},${1200 - h * .55} L${x + w},1200 Z`;
const nearOld = [], nearWin = [];
{ let x = -500; let i = 0; while (x < 2300) { const w = 190 + 90 * hash(i + 40), h = 400 + 190 * hash(i + 70); nearOld.push(house(x, w, h)); for (let c = 0; c < 3; c++) for (let r = 0; r < 2; r++) nearWin.push([x + 14 + c * (w - 28) / 3 + 8, 1200 - h * (r ? .36 : .86), (w - 28) / 3 - 18, r ? 58 : 74, hash(i * 9 + c * 3 + r) > .7 ? 1 : 0]); x += w + 70 + 170 * hash(i + 11); i++; } }
const nearOldP = p2(nearOld.join(' '));
const farNew = [], farNewWin = [];
{ let x = 400; let i = 0; while (x < 3400) { const w = 110 + 100 * hash(i + 300), h = 300 + 360 * hash(i + 333); farNew.push(`M${x},1200 L${x},${1200 - h} L${x + w},${1200 - h} L${x + w},1200 Z`); for (let c = 0; c < 4; c++) for (let r = 0; r < Math.floor(h / 62) - 1; r++) if (hash(i * 31 + c * 7 + r * 3) > .8) farNewWin.push([x + 12 + c * (w - 24) / 4 + 3, 1200 - h + 26 + r * 58, (w - 24) / 4 - 10, 26]); x += w + 14 + 60 * hash(i + 5); i++; } }
const farNewP = p2(farNew.join(' '));

const stars = Array.from({ length: 170 }, (_, i) => [hash(i * 3.1) * W, hash(i * 5.7) * 1100, .6 + 1.6 * hash(i * 7.3), hash(i * 11.9) * 6.28]);
const flakes = Array.from({ length: 230 }, (_, i) => ({ x: hash(i * 1.13) * W, y: hash(i * 2.71) * H, z: .35 + .9 * Math.pow(hash(i * 3.77), 2), v: 60 + 80 * hash(i * 4.19), a: hash(i * 6.1) * 6.28, w: .5 + hash(i * 8.3) }));
function vgrad(g, y0, y1, stops) { const r = g.createLinearGradient(0, y0, 0, y1); stops.forEach(([o, c]) => r.addColorStop(o, Array.isArray(c) ? rgb(c) : c)); return r; }

function world(t) { // düz dünya arka planı
  const fl = 1 - sm(56.8, 58.2, t), inn = interF(C.cx);
  const top = mix([6, 9, 28], [10, 8, 16], inn), mid = mix([16, 28, 72], [28, 20, 30], inn), low = mix([42, 62, 128], [46, 32, 38], inn), sp = 1 - fl;
  const mo = 1 - sm(SC * .3, SC * .72, Math.abs(C.cx - (4 * SC + 540)));
  ctx.fillStyle = vgrad(ctx, 0, 1250, [[0, mix(mix(top, [70, 92, 146], mo), [3, 5, 14], sp)], [.55, mix(mix(mid, [136, 156, 198], mo), [7, 11, 30], sp)], [1, mix(mix(low, [236, 212, 196], mo), [9, 14, 36], sp)]]); ctx.fillRect(0, 0, W, H);
  const sa = Math.max((1 - inn) * .55 * (1 - mo), sp * .9);
  if (sa > .02) for (const [x, y, r, f] of stars) { ctx.globalAlpha = sa * (.35 + .4 * Math.sin(t * 1.3 + f)) ; if (ctx.globalAlpha > .02) { ctx.fillStyle = '#dfe8ff'; ctx.fillRect(x, y * (1 + sp * .7), r, r); } } ctx.globalAlpha = 1;
  if (fl > .01 && inn < .98) {
    const v = fl * (1 - inn) * sm(SC * .5, SC * .95, Math.abs(C.cx - (3 * SC + 540))), old = 1 - sm(3200, 4600, C.cx);
    const lay = (par, x0, fn) => { ctx.save(); ctx.globalAlpha = v; ctx.translate(540, C.ty); ctx.scale(lerp(1, C.s, par), lerp(1, C.s, par)); ctx.translate(-540 - (C.cx - x0) * par, -YG); fn(); ctx.restore(); };
    if (old > .5) {
      lay(.22, 540, () => { ctx.fillStyle = vgrad(ctx, 480, 1200, [[0, [27, 42, 96]], [1, [36, 54, 112]]]); ctx.fill(farOld); });
      lay(.5, 540, () => { ctx.fillStyle = vgrad(ctx, 600, 1200, [[0, [15, 24, 62]], [1, [22, 33, 78]]]); ctx.fill(nearOldP); ctx.strokeStyle = 'rgba(170,192,240,.32)'; ctx.lineWidth = 4; ctx.stroke(nearOldP); for (const [x, y, w, h, on] of nearWin) { ctx.fillStyle = on ? 'rgba(255,190,104,.62)' : 'rgba(6,10,30,.7)'; ctx.fillRect(x, y, w, h); if (on) { ctx.fillStyle = 'rgba(20,20,40,.8)'; ctx.fillRect(x + w / 2 - 1.5, y, 3, h); ctx.fillRect(x, y + h / 2 - 1.5, w, 3); } } });
    } else lay(.3, 4 * SC + 540, () => { ctx.translate(-900, 0); ctx.fillStyle = vgrad(ctx, 500, 1200, [[0, mix([26, 40, 94], [104, 122, 168], mo)], [1, mix([46, 66, 132], [146, 160, 198], mo)]]); ctx.fill(farNewP); ctx.strokeStyle = 'rgba(170,192,240,.22)'; ctx.lineWidth = 3; ctx.stroke(farNewP); ctx.fillStyle = `rgba(255,206,140,${lerp(.55, .8, mo)})`; for (const w of farNewWin) ctx.fillRect(...w); });
  }
  if (fl > .01) { // zemin
    const a = mix([74, 98, 164], [70, 46, 36], inn), b = mix([10, 16, 44], [12, 8, 14], inn);
    ctx.globalAlpha = fl; const a2 = mix(a, [178, 194, 230], mo), b2_ = mix(b, [26, 36, 78], mo); ctx.fillStyle = vgrad(ctx, C.ty, C.ty + 620, [[0, a2], [.28, mix(a2, b2_, .62)], [1, b2_]]); ctx.fillRect(0, C.ty, W, H - C.ty); ctx.globalAlpha = 1;
  }
  return { fl, inn };
}
const pile = (x, p) => { // kapı önündeki kar
  const u = (x - 540) / 330, h0 = 190 * Math.exp(-Math.pow(u, 4) * 1.1) * (1 + .06 * Math.sin(x * .03)); const side = 120 * (Math.exp(-Math.pow((x - 236) / 74, 2)) + Math.exp(-Math.pow((x - 846) / 60, 2)) * .8);
  const cut = sm(0, 1, clamp(p * 1.35 - .35 * Math.abs(u))); return Math.max(0, lerp(h0, side, cut));
};

const LANDF = LAND.filter(([la, lo]) => { let n = 0; for (const [a, b] of LAND) if (Math.abs(a - la) < 3 && Math.abs(b - lo) * Math.cos(la * Math.PI / 180) < 3) n++; return n >= 7; });
const N1 = LANDF.map(([la, lo], i) => { const a = la * Math.PI / 180, o = lo * Math.PI / 180, A = 41 * Math.PI / 180, O = 29 * Math.PI / 180; const d = Math.acos(clamp(Math.sin(a) * Math.sin(A) + Math.cos(a) * Math.cos(A) * Math.cos(o - O), -1, 1)); return { a, o, ig: 66.2 + d * .92 + hash(i * 1.9) * .55, f: hash(i * 4.4) * 6.28, r: hash(i * 6.6) }; });
const COASTR = COAST.map((r) => r.map(([la, lo]) => [la * Math.PI / 180, lo * Math.PI / 180]));
function globe(t, cx, cy, R, al) {
  if (al <= .01) return; const lam = (60 - (t - 62) * 3.7) * Math.PI / 180, ph = 27 * Math.PI / 180, sp = Math.sin(ph), cp = Math.cos(ph);
  const g = ctx.createRadialGradient(cx - R * .3, cy - R * .35, R * .1, cx, cy, R); g.addColorStop(0, 'rgba(34,58,118,1)'); g.addColorStop(.7, 'rgba(14,24,62,1)'); g.addColorStop(1, 'rgba(5,9,28,1)'); ctx.globalAlpha = al; ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
  const pr = (a, o) => { const dl = o - lam, x = Math.cos(a) * Math.sin(dl), y = Math.sin(a), z = Math.cos(a) * Math.cos(dl); const y2 = y * cp - z * sp, z2 = y * sp + z * cp; return [cx + x * R, cy - y2 * R, z2]; };
  const lit = sm(66.2, 69.4, t);
  e.lineWidth = 1.3; e.strokeStyle = rgb(mix([120, 150, 220], GOLD, lit), al * lerp(.52, .55, lit)); e.beginPath();
  for (const r of COASTR) { let pen = false; for (const [a, o] of r) { const q = pr(a, o); if (q[2] > .02) { pen ? e.lineTo(q[0], q[1]) : e.moveTo(q[0], q[1]); pen = true; } else pen = false; } } e.stroke();
  const pul = t > 69.4 ? Math.exp(-Math.pow((t - 69.75) * 3.2, 2)) : 0;
  for (const n of N1) { const q = pr(n.a, n.o); if (q[2] < .03) continue; const on = clamp((t - n.ig) / .45), fl = clamp(1 - Math.abs(t - n.ig - .25) / .35), lim = .35 + .65 * q[2];
    if (on < .02) { e.fillStyle = rgb([140, 168, 236], .42 * al * lim); e.fillRect(q[0] - 1, q[1] - 1, 2, 2); continue; }
    const tw = .7 + .3 * Math.sin(t * 2.4 + n.f), r = (1.35 + 1.9 * n.r * n.r + 3 * fl + 1.5 * pul) * R / 390; e.fillStyle = rgb(mix([255, 158, 54], [255, 226, 160], clamp(fl * .9 + n.r * .28 + pul * .5)), al * on * tw * lim * lerp(.8, 1, clamp(n.r * n.r + fl + pul))); e.beginPath(); e.arc(q[0], q[1], r * 1.08, 0, 7); e.fill(); if (n.r > .955) spr(e, gWarm, q[0], q[1], (26 + 34 * hash(n.f)) * R / 390 * (1 + .5 * pul), al * on * lim * (.5 + .25 * tw)); }
  const rim = ctx.createRadialGradient(cx, cy, R * .9, cx, cy, R * 1.28); rim.addColorStop(0, 'rgba(120,160,255,0)'); rim.addColorStop(.26, rgb(mix([96, 140, 255], [255, 188, 96], lit), .34)); rim.addColorStop(1, 'rgba(120,120,255,0)'); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = al; ctx.fillStyle = rim; ctx.fillRect(cx - R * 1.4, cy - R * 1.4, R * 2.8, R * 2.8); ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1;
}
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
function heart(g, x, y, s) { g.beginPath(); g.moveTo(x, y + s * .9); g.bezierCurveTo(x - s * 1.5, y - s * .1, x - s * .7, y - s * 1.1, x, y - s * .3); g.bezierCurveTo(x + s * .7, y - s * 1.1, x + s * 1.5, y - s * .1, x, y + s * .9); }
const PH = [[120, 300, -.2], [330, 210, .1], [560, 250, -.06], [790, 190, .14], [960, 330, -.1], [70, 620, .12], [1010, 640, .08], [100, 880, -.14], [985, 890, -.16], [230, 1035, .1], [450, 1080, -.08], [670, 1070, .07], [880, 1045, -.05], [250, 450, .16], [850, 480, -.12], [560, 520, .05]].map((p, i) => ({ x: p[0], y: p[1], r: p[2], t0: 62.95 + ((i * 7) % 16) * .105, t1: 65.55 + hash(i * 3.3) * .55, i }));
function phones(t, pass) {
  if (t < 62.9 || t > 66.4) return;
  for (const p of PH) { const a = clamp((t - p.t0) / .16), o = 1 - clamp((t - p.t1) / .12); if (a <= 0 || o <= 0) continue; const k = (.72 + .28 * a + .06 * Math.sin(Math.PI * a)) * (1 + .02 * Math.sin(t * 9 + p.i)), w = 150, h = 262, fl = Math.pow(Math.max(0, Math.sin(t * 5.2 + p.i * 2.3)), 26);
    if (pass === 'g') { spr(e, gCold, p.x, p.y, 240 * k, .5 * a * o + .5 * fl * o); continue; }
    ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.scale(k, k); ctx.globalAlpha = a * o; ctx.fillStyle = '#05070f'; rr(ctx, -w / 2 - 7, -h / 2 - 7, w + 14, h + 14, 26); ctx.fill();
    ctx.fillStyle = vgrad(ctx, -h / 2, h / 2, [[0, mix([196, 216, 255], [120, 166, 255], hash(p.i))], [1, mix([112, 150, 245], [214, 226, 255], hash(p.i + 5))]]); rr(ctx, -w / 2, -h / 2, w, h, 20); ctx.fill();
    ctx.fillStyle = 'rgba(20,36,90,.55)'; rr(ctx, -w / 2 + 16, h / 2 - 54, w * .5, 9, 5); ctx.fill(); rr(ctx, -w / 2 + 16, h / 2 - 36, w * .34, 9, 5); ctx.fill(); ctx.fillStyle = '#ff4d6d'; heart(ctx, w / 2 - 26, h / 2 - 46, 14 * (1 + .25 * Math.max(0, Math.sin(t * 7 + p.i)))); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(0, -18, 30, 0, 7); ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,.9)'; ctx.beginPath(); ctx.moveTo(-9, -34); ctx.lineTo(17, -18); ctx.lineTo(-9, -2); ctx.fill();
    if (fl > .02) { ctx.globalAlpha = a * o * fl; ctx.fillStyle = '#fff'; rr(ctx, -w / 2, -h / 2, w, h, 20); ctx.fill(); } ctx.restore(); }
}
// son telefon: dünya ekranın içinde, sonra yüzüstü bırakılır
const RRP = (() => { const a = [], w = 260, h = 505, R = 70; for (const [cx, cy, a0] of [[w - R, -h + R, -90], [w - R, h - R, 0], [-w + R, h - R, 90], [-w + R, -h + R, 180]]) for (let i = 0; i <= 10; i++) { const q = (a0 + i * 9) * Math.PI / 180; a.push([cx + R * Math.cos(q), cy + R * Math.sin(q)]); } a.push(a[0]); return a; })();
function lastPhone(t) {
  if (t < 70.3) return; const d = ios((t - 70.3) / 1.2), f0 = clamp((t - 72.2) / 1.05), f = f0 * f0 * (3 - 2 * f0), th = f * 77 * Math.PI / 180, sc = lerp(1, .235, f), x = lerp(540, 231, f), y = lerp(760, YG + 54, f * f);
  const pr = (px, py) => { const z = -py * Math.sin(th), q = 2600 / (2600 + z); return [x + px * q * sc, y + py * Math.cos(th) * q * sc]; }, pts = RRP.map((p) => pr(p[0], p[1])), off = sm(71.8, 72.2, t), back = sm(.35, .6, f);
  const pg = (g, a) => { g.beginPath(); a.forEach((q, i) => i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); };
  if (f > .9) spr(e, gWarm, x, y + 14, 130, .42 * sm(.9, 1, f) * (1 - .45 * sm(76, 83, t)));
  if (off > .01) { e.globalCompositeOperation = 'destination-out'; e.globalAlpha = off * sm(.7, .95, f); pg(e, pts); e.fill(); e.globalAlpha = 1; e.globalCompositeOperation = 'source-over'; ctx.globalAlpha = off; ctx.fillStyle = rgb(mix([8, 11, 26], [40, 46, 84], back)); pg(ctx, pts); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1; }
  if (back > .02) { const c = []; for (let i = 0; i <= 20; i++) { const q = i / 20 * 2 * Math.PI; c.push(pr(-130 + 74 * Math.sign(Math.cos(q)) * Math.sqrt(Math.abs(Math.cos(q))), -370 + 74 * Math.sign(Math.sin(q)) * Math.sqrt(Math.abs(Math.sin(q))))); } ctx.globalAlpha = back; ctx.fillStyle = '#1a1f40'; pg(ctx, c); ctx.fill(); e.globalAlpha = back; for (const [a, b] of [[-160, -400], [-100, -340]]) { const l = ell(a, b, 24, 24, 0, 7, 14).map((q) => pr(q[0], q[1])); e.lineWidth = 1.6; e.strokeStyle = rgb(COOL, .9); pg(e, l); e.stroke(); } e.globalAlpha = 1; ctx.globalAlpha = 1; }
  const n = Math.max(1, Math.round((pts.length - 1) * d)); e.lineJoin = 'round'; e.lineWidth = lerp(7, 3.4, f); e.strokeStyle = rgb(mix(GOLD, COOL, sm(71.5, 73, t)), .97); pg(e, pts.slice(0, n + 1)); e.stroke();
  const ui = sm(71.2, 71.7, t) * (1 - off); if (ui > .02) { e.save(); e.translate(540, 760); e.globalAlpha = ui * .8; e.lineWidth = 4.5; e.strokeStyle = '#fff3da'; heart(e, 204, 190, 21); e.stroke(); e.beginPath(); e.ellipse(204, 270, 23, 19, 0, .9, 6.9); e.lineTo(196, 296); e.stroke(); e.beginPath(); e.moveTo(182, 346); e.lineTo(226, 330); e.lineTo(206, 372); e.lineTo(200, 354); e.closePath(); e.stroke(); e.restore(); }
}

// ---------- son sahne: şafak ----------
const house2 = (x, w, h) => `M${x - 26},1200 L${x - 26},${1200 - h} L${x - 50},${1200 - h} L${x + w / 2},${1200 - h - w * .34} L${x + w + 50},${1200 - h} L${x + w + 26},${1200 - h} L${x + w + 26},1200 Z`;
const townP = p2('M-40,1200 L-40,960 C160,930 420,985 640,965 C820,950 980,960 1120,935 L1120,1200 Z ' + mosque(740, .72) + house2(40, 200, 330) + house2(330, 170, 270) + house2(960, 200, 350)), townW = [[66, 910, 34, 48], [120, 910, 34, 48], [176, 910, 34, 48], [352, 970, 30, 42], [404, 970, 30, 42], [452, 970, 30, 42], [984, 890, 34, 48], [1040, 890, 34, 48], [70, 1070, 34, 46], [980, 1080, 34, 46]];
const dSteps = Array.from({ length: 15 }, (_, i) => ({ t: 74.0 + i * .4, x: 362 + i * 60, o: i % 2 }));
function dawn(t, a) {
  if (a <= 0) return; const p = sm(74, 83, t), N = [[8, 12, 36], [18, 28, 74], [44, 62, 128], [60, 80, 146]], D = [[34, 40, 98], [98, 74, 136], [240, 146, 96], [255, 214, 146]];
  ctx.globalAlpha = a; ctx.fillStyle = vgrad(ctx, 0, YG, N.map((c, i) => [[0, .48, .86, 1][i], mix(c, D[i], p)])); ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#e6ecff'; for (const [x, y, r, f] of stars) { ctx.globalAlpha = a * (1 - p) * (.4 + .3 * Math.sin(t + f)); ctx.fillRect(x, y * .8, r, r); }
  ctx.globalCompositeOperation = 'lighter'; spr(ctx, gWarm, 860, 1160, 300 + 560 * p, a * p * .95); ctx.globalCompositeOperation = 'source-over';
  ctx.save(); ctx.translate(0, YG); ctx.scale(1, .6); ctx.translate(0, -YG); ctx.globalAlpha = a; ctx.fillStyle = vgrad(ctx, 600, 1200, [[0, mix([20, 30, 74], [74, 58, 112], p)], [1, mix([30, 44, 96], [112, 78, 116], p)]]); ctx.fill(townP);
  townW.forEach((w, i) => { const on = sm(76 + i * .42, 76.5 + i * .42, t); ctx.fillStyle = rgb(mix([12, 18, 46], [255, 206, 122], on), 1); ctx.fillRect(...w); }); ctx.restore(); ctx.globalAlpha = a;
  ctx.fillStyle = vgrad(ctx, YG, H, [[0, mix([82, 104, 170], [228, 178, 176], p)], [.2, mix([44, 60, 118], [128, 108, 162], p)], [1, mix([10, 16, 46], [30, 30, 80], p)]]); ctx.fillRect(0, YG, W, H - YG); ctx.globalAlpha = 1;
  const gl = ios((t - 73.0) / 1.6); e.lineWidth = 5; e.strokeStyle = rgb(GOLD, a * .95); e.beginPath(); e.moveTo(lerp(230, -20, gl), YG); e.lineTo(lerp(230, 1100, gl), YG); e.stroke();
  for (const s of dSteps) if (t > s.t) stepDraw(s.x, YG + 34 + s.o * 34, t - s.t, a, mix([40, 52, 104], [112, 88, 146], p), 1.3);
  const dx = (tt) => { const u = (tt - 74.0) / .4, i = Math.floor(u); return u < 0 ? lerp(250, 376, ios((tt - 73.5) / .5)) : 376 + 60 * (i + ios(u - i)); }, dy = (tt) => 1000 + 7 * Math.cos((tt - 74) / .4 * Math.PI); if (dx(t) < 1300) light(dx(t), dy(t), a * sm(73.4, 73.9, t), 1, t, (tt) => [dx(tt), dy(tt)]);
}
function stepDraw(x, y, age, a, hollow, k) { // kendiliğinden beliren ayak izi
  const g = clamp(age / .12), c = clamp(age / 2.4), sh = foot(x, y, k);
  for (const f of sh) { ctx.globalAlpha = a * g * .85; ctx.fillStyle = rgb(hollow); ctx.beginPath(); f.forEach((q, i) => i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])); ctx.fill(); ctx.globalAlpha = 1; e.fillStyle = rgb(mix(HOT, GOLD, c), a * g * lerp(.95, .13, c)); e.beginPath(); f.forEach((q, i) => i ? e.lineTo(q[0], q[1]) : e.moveTo(q[0], q[1])); e.fill(); }
  ctx.globalAlpha = a * g * .4; ctx.strokeStyle = '#dfe8ff'; ctx.lineWidth = 1.6 * k; ctx.beginPath(); SOLE.forEach(([u, h], i) => { const X = x + (u * 60 - 30) * k, Y = y + (h + 1.4) * k; i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); }); ctx.stroke(); ctx.globalAlpha = 1;
  spr(e, gWarm, x, y, 80 * k, a * g * (1 - c) * .5);
}
function light(x, y, b, k, t, at) { // ışığın kendisi + ardından dökülen kıvılcımlar
  if (b <= .01) return; const fl = .9 + .07 * Math.sin(t * 13.1) + .05 * Math.sin(t * 23.7);
  for (let i = Math.ceil((t - 1.5) * 34); i <= t * 34; i++) { const tk = i / 34, ag = t - tk; if (ag < 0 || tk < 0) continue; const q = at(tk), l = 1 - ag / 1.5, ang = hash(i * 1.3) * 6.28, v = 14 + 34 * hash(i * 2.9); const px = q[0] + Math.cos(ang) * v * ag * k, py = q[1] + (Math.sin(ang) * v * ag + 26 * ag * ag) * k, r = (1.2 + 2.4 * hash(i * 5.1)) * k; e.fillStyle = rgb(mix(GOLD, HOT, l), b * l * .9); e.beginPath(); e.arc(px, py, r, 0, 7); e.fill(); }
  spr(e, gWarm, x, y, 215 * k * fl, .8 * b); spr(e, gCore, x, y, 25 * k * fl, b);
}

// ---------- altyazı ----------
const SUB = [ // [başlar, biter, Türkçe, İngilizce] — iç zaman (bkz. WARP)
  [.76, 2.9, 'Bu filmde bir kahraman var.', 'There is a hero in this film.'], [3.0, 4.6, 'Ama onu göremeyeceksin.', 'But you will never see them.'], [4.7, 7.0, 'Sadece bıraktığı ışığı...', 'Only the light they leave behind...'],
  [7.6, 10.4, 'Asırlar önce,\nkarlı bir İstanbul gecesinde', 'Centuries ago,\non a snowy Istanbul night,'], [10.5, 13.85, 'biri, sadaka taşının oyuğuna\nbirkaç akçe bıraktı...', 'someone left a few coins\nin the hollow of a charity stone...'], [14.0, 15.9, 've karanlıkta kayboldu.', 'and vanished into the dark.'],
  [16.1, 17.75, 'Sonra bir başkası geldi.', 'Then someone else came.'], [17.9, 19.95, 'Sadece ihtiyacı kadarını aldı.', 'Took only what they needed.'], [20.1, 22.9, 'Gerisini, ardından gelene bıraktı.', 'Left the rest for whoever came next.'],
  [23.35, 24.8, 'Biri bakkala girdi.', ''], [24.95, 26.65, 'Veresiye defterini açtırdı.', ''], [26.8, 29.4, 'Hiç tanımadığı insanların\nborcunu ödedi.', 'Paid what strangers owed.'], [29.55, 31.3, 'Adını söylemeden çıktı.', 'And left without giving a name.'],
  [32.0, 35.6, 'Biri, kuşlar üşümesin diye\ntaştan bir saray yaptı.', 'Someone built a palace of stone\nso the birds would not be cold.'], [35.8, 37.3, 'Adı bize ulaşmadı.', 'The name never reached us.'],
  [38.2, 42.7, 'Bu sabah biri,\nyaşlı komşusunun kapısının\nönündeki karları temizledi.', 'This morning, someone cleared the snow\nfrom an elderly neighbour’s doorstep.'], [42.85, 44.4, 'Zile basmadı.', 'And did not ring the bell.'],
  [45.1, 49.4, 'Bu gece biri,\nhastanede uyuyakalan\nbir refakatçinin üstünü örttü.', 'Tonight, someone tucked a blanket around\na stranger asleep by a hospital bed.'], [49.55, 51.0, 'Uyandırmadı.', 'And did not wake them.'],
  [52.0, 54.9, 'Ve bir anne, “Ben tokum.” dedi.', 'And a mother said, “I’m not hungry.”'], [55.4, 57.2, 'Tok değildi.', 'She was.'],
  [58.1, 59.9, 'Kimse bilmedi...', 'No one knew...'], [60.2, 62.55, 'Allahü teâlâ gördü.', 'But God saw.'],
  [63.15, 65.6, 'Biz bugün her şeyi gösteriyoruz.', 'Today, we show everything.'], [66.1, 69.25, 'Ama dünyayı\ngörünmeyen iyilikler ısıtıyor...', 'Yet the world is kept warm\nby kindness no one sees...'], [69.4, 70.8, 'hâlâ.', 'even now.'],
  [71.3, 73.55, 'Bu video bitince telefonu bırak.', 'When this ends, put your phone down.'], [73.7, 76.3, 'Git, kimsenin bilmeyeceği\nbir iyilik yap.', 'Go and do a kindness\nno one will ever know about.'], [76.45, 78.1, 'Ve kimseye söyleme...', 'And tell no one...'], [78.3, 79.8, 'Bana bile.', 'Not even me.']];
for (let i = 0; i < SUB.length - 1; i++) SUB[i][1] = Math.min(SUB[i][1], SUB[i + 1][0] - .22);
const ENX = [[23.35, 26.65, 'Someone asked a grocer\nfor his book of unpaid debts.', 1]]; // iki Türkçe cümleye tek İngilizce
const gDark = glow([[0, 'rgba(3,5,18,.92)'], [.5, 'rgba(3,5,18,.62)'], [1, 'rgba(3,5,18,0)']]);
let NOSUB = false;
function T(s, x, y, font, col, a, o = {}) { ctx.font = font; ctx.textAlign = o.al || 'center'; ctx.letterSpacing = o.ls || '0px'; ctx.globalAlpha = clamp(a); if (o.sh !== 0) { ctx.shadowColor = o.sc || 'rgba(2,4,16,.9)'; ctx.shadowBlur = o.sh || 22; } ctx.fillStyle = col; ctx.fillText(s, x, y); ctx.shadowBlur = 0; ctx.shadowColor = 'transparent'; ctx.globalAlpha = 1; ctx.letterSpacing = '0px'; }
const WMAX = 830, sa_ = (t, a, b) => sm(a - .1, a + .1, t) * (1 - sm(b - .02, b + .12, t));
function lines(L, y, font, base, step, col, al, sh) { let fs = base; for (const l of L) { ctx.font = font(base); fs = Math.min(fs, base * WMAX / Math.max(WMAX, ctx.measureText(l).width)); } for (const l of L) { T(l, 540, y, font(fs), col, al, { sh }); y += step; } return y; }
const ENF = (f) => `500 ${f}px Inter`, TRF = (f) => `600 ${f}px Fraunces`;
function subs(t) {
  for (const [a, b, tr, en] of SUB) { if (t < a - .1 || t > b + .12) continue; const al = sa_(t, a, b), L = tr.split('\n'), M = en ? en.split('\n') : ['', ''];
    const y0 = Math.min(1366, 1524 - (L.length - 1) * 66 - 60 - (M.length - 1) * 49), hh = 130 + 62 * (L.length + M.length), dk = t > 56.5 && t < 71 ? .85 : t > 37.6 && t < 44.8 ? .8 : .42; ctx.globalAlpha = dk * al; ctx.drawImage(gDark, -60, y0 + 30 + (L.length - 1) * 33 + (M.length - 1) * 20 - hh, 1200, 2 * hh); ctx.globalAlpha = 1;
    const y = lines(L, y0 + 8 * (1 - sm(a - .1, a + .18, t)), TRF, 57, 66, '#fff6e4', al, 22); if (en) lines(M, y - 6, ENF, 41, 49, '#e9efff', al * .95, 16); }
  for (const [a, b, en, n] of ENX) if (t > a - .1 && t < b + .12) lines(en.split('\n'), 1366 + (n - 1) * 66 + 60, ENF, 41, 49, '#e9efff', sa_(t, a, b) * .95, 16);
}
function endCard(t) {
  if (t < 79.9) return; const big = 'GÖRÜNMEYEN', a0 = 80.05; ctx.font = '700 126px Fraunces'; ctx.letterSpacing = '6px'; const tw = ctx.measureText(big).width; ctx.letterSpacing = '0px'; let x = 540 - tw / 2;
  for (let i = 0; i < big.length; i++) { ctx.font = '700 126px Fraunces'; ctx.letterSpacing = '6px'; const w = ctx.measureText(big[i]).width; ctx.letterSpacing = '0px'; const a = sm(a0 + i * .05, a0 + i * .05 + .4, t); T(big[i], x, 330 + 14 * (1 - a), '700 126px Fraunces', '#fff4dc', a, { al: 'left', sh: 34, sc: 'rgba(255,170,80,.55)' }); x += w; }
  T('THE UNSEEN', 540, 386, '500 30px Inter', '#ffe3b4', sm(80.6, 81, t), { ls: '11px', sh: 14 });
  const l = ios((t - 80.6) / .7); e.lineWidth = 3; e.strokeStyle = rgb(GOLD, .9); e.beginPath(); e.moveTo(540 - 150 * l, 428); e.lineTo(540 + 150 * l, 428); e.stroke();
  const h = sm(80.9, 81.4, t); ['Kıyâmet günü Arş’ın gölgesinde', 'gölgelenecek yedi kişiden biri:'].forEach((s, i) => T(s, 540, 492 + i * 46, '500 36px Inter', '#ffeccb', h, { sh: 18 }));
  ['“Sağ elinin verdiğini', 'sol eli bilmeyecek kadar', 'gizli sadaka veren kimse.”'].forEach((s, i) => T(s, 540, 612 + i * 64, 'italic 600 54px Fraunces', '#fffaf0', sm(81.1 + i * .15, 81.6 + i * .15, t), { sh: 24 }));
  T('Hadîs-i şerîf  ·  Buhârî, Ezân 36', 540, 800, '600 34px Inter', '#fffaf0', sm(81.7, 82.1, t), { sh: 24 });
  const n = sm(81.9, 82.4, t); T('One of the seven God will shade on the Last Day:', 540, 1306, '500 32px Inter', '#f2ecff', n, { sh: 18 });
  ['“...one who gives charity so secretly', 'that the left hand does not know', 'what the right hand has given.”'].forEach((s, i) => T(s, 540, 1358 + i * 46, 'italic 500 40px Fraunces', '#ffffff', n, { sh: 20 }));
  T('Hadith  ·  al-Bukhari', 540, 1500, '600 28px Inter', '#f2ecff', n, { sh: 18 });
  T('raufenc.com', 540, 1572, '600 32px Fraunces', '#fff4dc', .92 * sm(84.2, 84.8, t), { sh: 18, ls: '1px' });
}
// ---------- gren + kenar karartma ----------
const NOI = [0, 1, 2].map((k) => { const c = mk(360, 640), g = c.getContext('2d'), d = g.createImageData(360, 640); for (let i = 0; i < d.data.length; i += 4) { const v = 255 * hash(i * .37 + k * 999); d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; } g.putImageData(d, 0, 0); return c; });
const VIG = (() => { const c = mk(W, H), g = c.getContext('2d'), r = g.createRadialGradient(540, 860, 520, 540, 900, 1260); r.addColorStop(0, 'rgba(0,0,8,0)'); r.addColorStop(1, 'rgba(0,0,8,.62)'); g.fillStyle = r; g.fillRect(0, 0, W, H); return c; })();

function render(t) {
  C = cam(t); e.globalCompositeOperation = 'source-over'; e.clearRect(0, 0, W, H); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
  const dw = sm(73.0, 74.4, t), { fl, inn } = world(t), ring = (1 - .92 * sm(62.9, 63.5, t) * (1 - sm(65.5, 66.0, t))) * (1 - .82 * sm(66.8, 68.4, t)) * (1 - sm(69.9, 70.8, t));
  if (dw < 1) {
    // lamba konisi (sofra)
    if (seen(6) && t > 51.6 && C.k < 1e-7 + 1) { const a = sm(51.9, 52.9, t) * fl; if (a > .01) { const q = [[S(6, 440), 446], [S(6, 640), 446], [S(6, 1010), 1175], [S(6, 70), 1175]].map((p) => P(...p)), g = ctx.createLinearGradient(0, q[0][1], 0, q[2][1]); g.addColorStop(0, 'rgba(255,180,92,.36)'); g.addColorStop(1, 'rgba(255,140,50,.03)'); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = a; ctx.fillStyle = g; ctx.beginPath(); q.forEach((r, i) => i ? ctx.lineTo(...r) : ctx.moveTo(...r)); ctx.fill(); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; } }
    for (const s of strokes) if (s.fill && t > s.t0 && seen(s.sc)) { UP = s.sc === 3; const a = sm(lerp(s.t0, s.t1, .55), s.t1 + .35, t) * s.fill.a * ring * (s.prop ? 1 - sm(56.9, 58.0, t) : 1); if (a > .01) fillPoly(ctx, s.pts, s.fill.c[0], s.fill.c[1], a); }
    UP = false;
    // yer çizgisi + ayak izleri
    const gx = groundX(t); e.lineWidth = Math.max(1.6, 5 * Math.pow(C.s, .72)); e.lineCap = 'round'; e.strokeStyle = rgb(mix(COOL, GOLD, sm(57.4, 60, t)), .92 * (1 - .5 * sm(65.7, 67.4, t)) * (1 - sm(69.9, 70.8, t))); e.beginPath(); let f = true; const lo = C.k > 1e-7 ? 7 * SC - 110 - 6 * SC : Math.max(-110, C.cx - 620 / C.s), hi = C.k > 1e-7 ? gx : Math.min(gx, C.cx + 620 / C.s); for (let x = lo; x <= hi; x += 14) { const q = P(x, YG); f ? e.moveTo(q[0], q[1]) : e.lineTo(q[0], q[1]); f = false; } if (!f) { const q = P(hi, YG); e.lineTo(q[0], q[1]); } e.stroke();
    const fz = fl * (1 - .85 * sm(15.2, 16.4, t) * (1 - sm(21.9, 23.0, t))); if (fz > .02) for (const s of steps) { const q = P(s.x, YG + 34 + s.o * 34); if (t > s.t && q[0] > -60 && q[0] < W + 60) stepDraw(q[0], q[1], t - s.t, fz, mix([30, 42, 92], [96, 112, 160], 1 - sm(SC * .3, SC * .72, Math.abs(C.cx - (4 * SC + 540)))), 1.3 * C.s); }
    // kar yığını
    if (seen(4) && t > 37 && t < 60) { const p = clamp((t - 39.95) / 1.95), pts = []; for (let x = 130; x <= 950; x += 12) pts.push([S(4, x), YG - pile(x, p)]); for (let x = 950; x >= 130; x -= 20) pts.push([S(4, x), YG + 3]); fillPoly(ctx, pts, [240, 245, 255], [150, 170, 220], .98 * ring * (1 - sm(56.9, 58.0, t))); if (t > 39.95 && t < 42.6) for (let i = 0; i < 90; i++) { const tb = 39.95 + 1.95 * hash(i * 3.3), ag = t - tb; if (ag < 0 || ag > .8) continue; const o = sparkAt(tb), q = P(o[0] + (hash(i) - .5) * 60 + (hash(i * 7) - .5) * 420 * ag, o[1] - 20 - 240 * ag * hash(i * 9) + 380 * ag * ag); spr(ctx, gFlake, q[0], q[1], 7 + 9 * hash(i * 5), .8 * (1 - ag / .8)); } }
    drawStrokes(t, ring);
    if (seen(5) && t > 46.9) { // battaniye
      const q = sm(46.95, 48.85, t), hem = (x) => lerp(1132, 758, q) - 46 * (1 - q) * Math.sin(clamp((x - 396) / 268) * Math.PI) + 60 * (1 - q) * clamp((x - 396) / 268), bp = BLK.map((p) => [S(5, p[0]), Math.max(p[1], hem(p[0]))]);
      e.globalCompositeOperation = 'destination-out'; fillPoly(e, bp, [0, 0, 0], [0, 0, 0], ring); e.globalCompositeOperation = 'source-over'; fillPoly(ctx, bp, [250, 188, 100], [176, 92, 44], ring);
      const lw = Math.max(1.2, 5 * Math.pow(C.s, .72)); e.lineWidth = lw; e.strokeStyle = rgb([255, 224, 166], .95 * ring); path(e, bp, 0, bp.length - 1); e.stroke();
      e.lineWidth = lw * .62; e.strokeStyle = rgb([150, 74, 34], .55 * ring);
      for (const d of FOLD) { const l = d.filter((p) => p[1] > hem(p[0]) + 16).map((p) => [S(5, p[0]), p[1]]); if (l.length > 2) { path(e, l, 0, l.length - 1); e.stroke(); } }
      e.strokeStyle = rgb([255, 224, 166], .8 * ring); for (let x = 408; x < 656; x += 15) { const y = 1120 + 13 * Math.sin((x - 396) / 264 * Math.PI), l = [[S(5, x), y], [S(5, x - 2), y + 17]]; path(e, l, 0, 1); e.stroke(); }
    }
    // pencereler (kuş evi)
    UP = true; if (seen(3) && t > 34) WIN.forEach((w, i) => { const a = sm(34.3 + i * .05, 35 + i * .05, t) * ring; if (a > .01) { const pts = poly(arch(...w), 8).map((p) => [S(3, p[0]), p[1]]); fillPoly(e, pts, [255, 224, 150], [255, 160, 70], .72 * a); } });
    if (seen(3) && t > 32.8) for (const [bx, by, tb, d] of BIRDS) { const p = clamp((t - tb + 1.2) / 1.2); if (p <= 0) continue; const q = ios(p), x = S(3, bx) - d * (1 - q) * 520, y = by - (1 - q) * 300 - 40 * Math.sin(Math.PI * q), c = P(x, y), k = 1.05 * C.s, fly = 1 - sm(.86, 1, p); ctx.save(); ctx.translate(c[0], c[1] - 9 * k); ctx.scale(k * d, k); ctx.rotate(p >= 1 ? .09 * Math.max(0, Math.sin(t * 2.2 + bx)) : -.15); ctx.globalAlpha = ring; ctx.fillStyle = '#d9a566'; ctx.beginPath(); ctx.moveTo(-34, 6); ctx.lineTo(-14, -4); ctx.bezierCurveTo(-8, -15, 4, -16, 10, -15); ctx.bezierCurveTo(12, -25, 27, -25, 29, -14); ctx.lineTo(37, -11); ctx.lineTo(28, -8); ctx.bezierCurveTo(26, 4, 12, 12, -4, 10); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#7a4c2c'; ctx.beginPath(); if (fly > .05) { const wv = Math.sin(t * 34 + bx); ctx.moveTo(-10, -6); ctx.lineTo(-2 - 14 * fly, -6 - 34 * wv * fly); ctx.lineTo(12, -8); } else { ctx.moveTo(-18, 0); ctx.bezierCurveTo(-8, -10, 6, -10, 10, -3); ctx.bezierCurveTo(4, 6, -8, 6, -18, 0); } ctx.fill(); ctx.fillStyle = '#1b1020'; ctx.beginPath(); ctx.arc(22, -16, 2.3, 0, 7); ctx.fill(); ctx.restore(); }
    UP = false;
    // akçeler
    if (seen(1) && t > 11.4) for (const c of COINS) { let x = c.x, y = c.y, a = 1, ry = .34; const g = c.t - .5; if (t < g) continue; if (t < c.t) { const q = (t - g) / .5; y = lerp(HY - 135, c.y, q * q); ry = Math.abs(Math.cos(t * 17 + c.i)) * .8 + .12; } const tk = c.i === 1 ? 18.35 : c.i === 3 ? 18.95 : 0; if (tk && t > tk) { const q = ios((t - tk) / .75), s2 = visitor(t); x = lerp(x, s2[0], q); y = lerp(y, s2[1], q) - 40 * Math.sin(Math.PI * q); a = 1 - sm(.8, 1, q); ry = lerp(.34, .5, q); } if (a <= 0) continue; const q = P(x, y), r = 13 * C.s; e.fillStyle = rgb([255, 190, 88], .97 * a * ring); e.beginPath(); e.ellipse(q[0], q[1], Math.max(1, r), Math.max(.6, r * ry), 0, 0, 7); e.fill(); e.strokeStyle = rgb([190, 120, 40], .8 * a * ring); e.lineWidth = 1.4 * C.s; e.stroke(); if (r > 6) { e.beginPath(); e.ellipse(q[0], q[1], r * .62, Math.max(.4, r * ry * .62), 0, 0, 7); e.stroke(); } spr(e, gWarm, q[0], q[1], 46 * C.s, .2 * a * ring); }
    // ekmek
    if (seen(6) && t > 51.8) { const a = sm(51.9, 52.3, t), q = ios((t - 53.75) / 1.1), x = lerp(S(6, 328), S(6, 768), q), y = lerp(1106, 1111, q) - 190 * Math.sin(Math.PI * q), k = lerp(1, .92, q); const pts = poly('M-78,0 C-82,-50 82,-50 78,0 C60,17 -60,17 -78,0 Z', 6).map((p) => [x + p[0] * k, y + p[1] * k]); fillPoly(ctx, pts, [255, 204, 122], [190, 108, 48], a * ring); e.lineWidth = Math.max(1, 4 * Math.pow(C.s, .72)); e.strokeStyle = rgb([255, 228, 170], .9 * a * ring); path(e, pts, 0, pts.length - 1); e.stroke(); const c = P(x, y - 10); spr(e, gWarm, c[0], c[1], 200 * C.s, .3 * a * ring); e.lineWidth = Math.max(1, 6.5 * Math.pow(C.s, .72)); e.strokeStyle = rgb([128, 62, 22], .85 * a * ring); for (const o of [-34, 2, 38]) { const l = [[x + (o + 9) * k, y - 30 * k], [x + o * k, y - 21 * k], [x + (o - 6) * k, y - 9 * k]]; path(e, l, 0, 2); e.stroke(); } if (C.s > .6) for (const o of [-24, 6, 34]) { e.lineWidth = 3; e.strokeStyle = rgb([255, 240, 214], .3 * a * (1 - .8 * Math.sin(Math.PI * q))); e.beginPath(); for (let i = 0; i <= 14; i++) { const u = i / 14, w2 = P(x + o + 7 * Math.sin(u * 6 + t * 2.4 + o), y - 56 - 74 * u); i ? e.lineTo(w2[0], w2[1]) : e.moveTo(w2[0], w2[1]); } e.stroke(); } }
    for (const m of embers) if (t > m.t && seen(m.sc)) { const a = sm(m.t, m.t + 1.2, t), fk = .9 + .1 * Math.sin(t * 3.1 + m.x) + .04 * Math.sin(t * 11 + m.y), q = (UP = m.sc === 3, P(m.x, m.y)), hit = m.sc === 1 ? .35 + .13 * COINS.filter((c) => t > c.t).length : 1, bo = 1 + .9 * sm(60.3, 61.6, t) * (C.s < .5 ? 1 : 0); spr(e, gWarm, q[0], q[1], Math.max(26, m.r * C.s) * fk, .62 * a * hit * ring * bo); if (C.s < .6) spr(e, gCore, q[0], q[1], 7 * sm(.6, .25, C.s), a * ring); UP = false; }
    // ikinci gelen: soluk, titrek bir ışık
    if (t > 14.9 && t < 22.6) { const v = visitor(t), q = P(v[0], v[1]), wm = sm(18.6, 19.8, t), a = sm(14.9, 15.9, t) * (1 - sm(21.5, 22.5, t)) * (.8 + .2 * Math.sin(t * 17) * (1 - wm)); spr(e, gCold, q[0], q[1], 190, .75 * a * (1 - wm)); spr(e, gWarm, q[0], q[1], 200, .8 * a * wm); spr(e, gCore, q[0], q[1], 22, a * .9); }
    // borçların altın tozu
    if (seen(2) && t > 26.8 && t < 32) for (const ri of ORDER) { const w = rows[ri]; for (let i = 0; i < 26; i++) { const tb = w.te - .1 + .5 * hash(i + ri * 40), ag = t - tb; if (ag < 0 || ag > 1.7) continue; const x0 = lerp(w.x0, w.x1, hash(i * 3 + ri)), q = P(S(2, x0 + 26 * Math.sin(ag * 2 + i)), w.y + w.cur(x0) - 90 * ag - 60 * ag * hash(i)), l = 1 - ag / 1.7; e.fillStyle = rgb(mix(GOLD, HOT, l), .9 * l); e.beginPath(); e.arc(q[0], q[1], 1.4 + 2.2 * hash(i * 9), 0, 7); e.fill(); } }
    const mk2 = sm(57.0, 57.7, t) * (1 - sm(60.1, 60.6, t)); if (mk2 > .01) for (const g of [e, ctx]) { const y0 = 1225, gr = g.createLinearGradient(0, y0, 0, y0 + 80), c = g === e ? '0,0,0' : '6,10,28'; gr.addColorStop(0, `rgba(${c},0)`); gr.addColorStop(1, `rgba(${c},${mk2})`); if (g === e) g.globalCompositeOperation = 'destination-out'; g.fillStyle = gr; g.fillRect(0, y0, W, H - y0); g.globalCompositeOperation = 'source-over'; }
    const b = sparkB(t); if (b > .01) { const at = (tt) => { const q = sparkAt(tt); return P(q[0], q[1]); }, q = at(t); light(q[0], q[1], b, 1, t, at); }
    const ga = sm(59.8, 61.4, t) * (1 - sm(71.75, 72.2, t)); if (ga > .01) { const f = clamp((t - 72.2) / 1.05), k = Math.cos(f * f * (3 - 2 * f) * Math.PI / 2); ctx.save(); e.save(); if (f > 0) { const w = f * f * (3 - 2 * f), sc = lerp(1, .42, w); for (const g of [ctx, e]) { g.translate(lerp(540, 230, w), lerp(760, 1171, w * w)); g.scale(sc, sc * Math.max(.016, k)); g.translate(-540, -760); } } globe(t, 540, 760, R0 * C.s * .985, ga); ctx.restore(); e.restore(); }
    phones(t, 'g');
  }
  dawn(t, dw); lastPhone(t);
  // parıltı (bloom)
  b1.globalCompositeOperation = 'copy'; b1.filter = 'blur(5px)'; b1.drawImage(E, 0, 0, B1.width, B1.height); b2.globalCompositeOperation = 'copy'; b2.filter = 'blur(6px)'; b2.drawImage(E, 0, 0, B2.width, B2.height);
  ctx.globalCompositeOperation = 'lighter'; ctx.imageSmoothingQuality = 'high'; ctx.globalAlpha = .55; ctx.drawImage(B2, 0, 0, W, H); ctx.globalAlpha = .6; ctx.drawImage(B1, 0, 0, W, H); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.drawImage(E, 0, 0); phones(t, 'b');
  // kar
  const snowA = Math.max((1 - inn) * fl, dw * .75) , sp = dw < .5 && fl > .3 ? P(...sparkAt(t)) : [-999, 0];
  if (snowA > .02) for (const f of flakes) { const x = ((f.x + 26 * Math.sin(t * f.w + f.a) - 26 * t * f.z - (dw < .5 ? C.cx * .55 * f.z : 0)) % W + W) % W, y = (f.y + t * f.v * (.6 + f.z)) % H, d = Math.hypot(x - sp[0], y - sp[1]), wm = clamp(1 - d / 330) * sparkB(t); if (wm > .05) spr(ctx, gWarm, x, y, 16 * f.z, wm * snowA * .8); spr(ctx, gFlake, x, y, 5.4 * f.z + 1.2, snowA * (.34 + .5 * f.z)); }
  ctx.drawImage(VIG, 0, 0); ctx.globalCompositeOperation = 'overlay'; ctx.globalAlpha = .055; ctx.drawImage(NOI[Math.floor(t * 24) % 3], 0, 0, W, H); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
  if (!NOSUB) { subs(t); endCard(t); }
  const fo = sm(87.2, 88, t); if (fo > 0) { ctx.globalAlpha = fo; ctx.fillStyle = '#050817'; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
}
function visitor(t) { const K = [[15.1, S(1, 120), HY - 60], [17.0, S(1, 408), HY - 78], [19.8, S(1, 402), HY - 82], [22.4, S(1, 20), HY - 10]]; let i = 0; while (i < K.length - 2 && t > K[i + 1][0]) i++; const p = ios((t - K[i][0]) / (K[i + 1][0] - K[i][0])); return [lerp(K[i][1], K[i + 1][1], p), lerp(K[i][2], K[i + 1][2], p) + 6 * Math.sin(t * 2.7)]; }
function kapak() { NOSUB = true; render(69.35); NOSUB = false; T('GÖRÜNMEYEN', 540, 1480, '700 136px Fraunces', '#fff4dc', 1, { sh: 40, sc: 'rgba(255,160,70,.7)', ls: '6px' }); T('THE UNSEEN', 540, 1546, '500 32px Inter', '#ffe3b4', 1, { ls: '12px' }); return cv.toDataURL('image/jpeg', .94); }
// film saniyesi → iç zaman. Sahneler ve sesler iç zamanla yazıldı; tempo buradan ayarlanır (mix.py aynı tabloyu okur).
const WARP = [[0, .75], [14.45, 15.2], [14.9, 16.1], [21.0, 22.2], [22.0, 23.5], [42.8, 44.3], [43.5, 45.2], [49.2, 50.9], [50.0, 52.0], [55.0, 57.0], [60.6, 62.6], [60.9, 63.1], [67.8, 70.0], [69.0, 71.5], [77.5, 80.0], [78.3, 81.0], [81.3, 84.0], [87.2, 87.2], [88, 88]];
const warp = (T) => { let i = 0; while (i < WARP.length - 2 && T > WARP[i + 1][0]) i++; const [a, b] = [WARP[i], WARP[i + 1]]; return a[1] + (T - a[0]) * (b[1] - a[1]) / (b[0] - a[0]); };
window.film = { DUR, WARP, S0T, SUB, kapak, render: (T) => render(warp(T)), ready: Promise.all(['600 57px Fraunces', '700 128px Fraunces', 'italic 600 50px Fraunces', '500 33px Inter', '600 28px Inter'].map((f) => document.fonts.load(f, 'GÖRÜNMEYEN ğüşıöçâîû Aa “”’·'))), shot: (T, q = .93) => { render(warp(T)); return cv.toDataURL('image/jpeg', q); } };
