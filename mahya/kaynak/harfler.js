// Kandil harfleri: her harf birkaç çizgidir; çizgiler eşit aralıkla kandile bölünür.
// Birim: harf boyu 6. L = kırık çizgi, A = yay (merkez, yarıçaplar, açı derece).
const L = (...p) => ({ p }), A = (cx, cy, rx, ry, a, b) => {
  const p = []; for (let i = 0; i <= 28; i++) { const t = (a + (b - a) * i / 28) * Math.PI / 180; p.push([cx + rx * Math.cos(t), cy + ry * Math.sin(t)]); } return { p };
};
const J = (...s) => ({ p: s.flatMap(x => x.p) });
const O = [A(2.3, 3, 2.3, 3, 90, 450)], U = [J(L([0, 6], [0, 2]), A(2, 2, 2, 2, 180, 360), L([4, 2], [4, 6]))];
const S = [J(A(1.9, 4.45, 1.8, 1.55, 35, 250), A(1.9, 1.55, 1.9, 1.55, 75, -145))];
const C = [A(2.5, 3, 2.5, 3, 48, 312)], G = [J(A(2.5, 3, 2.5, 3, 48, 335)), L([4.75, 1.75], [4.75, 2.9], [3, 2.9])];
const AA = [L([0, 0], [2.2, 6], [4.4, 0]), L([.95, 2], [3.45, 2])];
const nokta = (...x) => x.map(([a, b]) => ({ p: [[a, b]] }));
const ced = x => ({ p: [[x, -.95], [x + .55, -1.75]], n: 1 });
export const HARF = {
  A: [4.4, AA], Â: [4.4, [...AA, { p: [[1.1, 7.1], [2.2, 8], [3.3, 7.1]], n: 2 }]],
  B: [3.7, [L([0, 0], [0, 6], [1.9, 6]), A(1.9, 4.5, 1.6, 1.5, 90, -90), L([0, 3], [1.9, 3]), A(1.9, 1.5, 1.8, 1.5, 90, -90), L([1.9, 0], [0, 0])]],
  C: [4.2, C], Ç: [4.2, [...C, ced(2.4)]],
  D: [4.1, [L([0, 0], [0, 6]), J(L([0, 6], [1.3, 6]), A(1.3, 3, 2.8, 3, 90, -90), L([1.3, 0], [0, 0]))]],
  E: [3.3, [L([3.3, 6], [0, 6], [0, 0], [3.3, 0]), L([0, 3], [2.7, 3])]],
  F: [3.3, [L([3.3, 6], [0, 6], [0, 0]), L([0, 3], [2.7, 3])]],
  G: [4.8, G], Ğ: [4.8, [...G, { ...A(2.5, 8, 1.15, .9, 180, 360), n: 3 }]],
  H: [4, [L([0, 0], [0, 6]), L([4, 0], [4, 6]), L([0, 3], [4, 3])]],
  I: [0, [L([0, 0], [0, 6])]], İ: [0, [L([0, 0], [0, 6]), ...nokta([0, 7.35])]],
  J: [2.6, [J(L([2.6, 6], [2.6, 1.6]), A(1.3, 1.6, 1.3, 1.6, 0, -170))]],
  K: [3.8, [L([0, 0], [0, 6]), L([3.7, 6], [.3, 2.7]), L([1.35, 3.75], [3.9, 0])]],
  L: [3.2, [L([0, 6], [0, 0], [3.2, 0])]],
  M: [5, [L([0, 0], [0, 6], [2.5, 1.9], [5, 6], [5, 0])]],
  N: [4.1, [L([0, 0], [0, 6], [4.1, 0], [4.1, 6])]],
  O: [4.6, O], Ö: [4.6, [...O, ...nokta([1.4, 7.35], [3.2, 7.35])]],
  P: [3.5, [L([0, 0], [0, 6], [1.9, 6]), A(1.9, 4.4, 1.6, 1.6, 90, -90), L([1.9, 2.8], [0, 2.8])]],
  Q: [4.6, [...O, L([2.9, 1.5], [4.7, -.5])]], W: [5.6, [L([0, 6], [1.5, 0], [2.8, 4.6], [4.1, 0], [5.6, 6])]], X: [4, [L([0, 6], [4, 0]), L([4, 6], [0, 0])]],
  R: [3.7, [L([0, 0], [0, 6], [1.9, 6]), A(1.9, 4.45, 1.6, 1.55, 90, -90), L([1.9, 2.9], [0, 2.9]), L([1.8, 2.9], [3.8, 0])]],
  S: [3.8, S], Ş: [3.8, [...S, ced(1.8)]],
  T: [4, [L([0, 6], [4, 6]), L([2, 6], [2, 0])]],
  U: [4, U], Ü: [4, [...U, ...nokta([1.1, 7.35], [2.9, 7.35])]],
  V: [4.2, [L([0, 6], [2.1, 0], [4.2, 6])]],
  Y: [4, [L([0, 6], [2, 3], [4, 6]), L([2, 3], [2, 0])]],
  Z: [3.8, [L([0, 6], [3.8, 6], [0, 0], [3.8, 0])]],
};
function bol(s, ara) {
  const p = s.p; if (p.length < 2) return p.slice();
  const d = [0]; for (let i = 1; i < p.length; i++) d.push(d[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]));
  // Köşeler korunur: uzun düz parçalar tek tek, yaylar bir bütün olarak bölünür.
  const kose = [0]; for (let i = 1; i < p.length - 1; i++) { const a = Math.atan2(p[i][1] - p[i - 1][1], p[i][0] - p[i - 1][0]), b = Math.atan2(p[i + 1][1] - p[i][1], p[i + 1][0] - p[i][0]); let f = Math.abs(a - b); f = Math.min(f, 2 * Math.PI - f); if (f > .6) kose.push(i); } kose.push(p.length - 1);
  const out = [];
  for (let k = 1; k < kose.length; k++) { const a = d[kose[k - 1]], b = d[kose[k]], n = s.n || Math.max(1, Math.round((b - a) / ara));
    for (let j = k > 1 ? 1 : 0; j <= n; j++) { const t = a + (b - a) * j / n; let i = 1; while (i < d.length - 1 && d[i] < t) i++; const u = (t - d[i - 1]) / ((d[i] - d[i - 1]) || 1); out.push([p[i - 1][0] + (p[i][0] - p[i - 1][0]) * u, p[i - 1][1] + (p[i][1] - p[i - 1][1]) * u]); } }
  return out;
}
// satırlar -> kandil noktaları (x, y), merkezde; genişlik ve yüksekliğe sığdırılır.
export function diz(satirlar, W, H, ara = 1) {
  const bosluk = 2.05, sat = satirlar.map(s => { let x = 0; const pts = []; [...s].forEach((h, i) => { if (h === ' ') { x += 2.2; return; }
    const [w, cz] = HARF[h]; const har = []; for (const c of cz) for (const q of bol(c, ara)) if (!har.some(r => Math.hypot(r[0] - q[0], r[1] - q[1]) < ara * .56)) har.push(q);
    har.forEach(q => pts.push([q[0] + x, q[1], i])); x += w + bosluk; }); return { pts, w: x - bosluk }; });
  const aral = 10.4, mw = Math.max(...sat.map(s => s.w)), toplam = aral * (sat.length - 1) + 6;
  const k = Math.min(W / mw, H / (toplam + 2.6), 1.02), out = [];
  sat.forEach((s, j) => s.pts.forEach(q => out.push({ x: (q[0] - s.w / 2) * k, y: (toplam / 2 - j * aral - 6 + q[1]) * k, satir: j, harf: q[2] })));
  return { nokta: out, k };
}
