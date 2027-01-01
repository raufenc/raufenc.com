// Gece camisi: bütün yapı tek geometride. Malzeme: 0 taş, 1 kurşun, 2 altın, 3 ağaç/toprak
import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
const parca = [], pencere = [];
function ekle(g, mat, isik = 0, ao = 1, lev = 0) {
  g = g.index ? g.toNonIndexed() : g; for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(k)) g.deleteAttribute(k);
  { const n = g.attributes.position.count, u = new Float32Array(n * 2), q = g.attributes.uv; for (let i = 0; i < n; i++) { u[i * 2] = lev ? q.getX(i) * lev : 0; u[i * 2 + 1] = lev ? q.getY(i) : 1; } g.deleteAttribute('uv'); g.setAttribute('aL', new T.BufferAttribute(u, 2)); }
  const n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) { a[i * 3] = mat; a[i * 3 + 1] = isik; a[i * 3 + 2] = ao; }
  g.setAttribute('aM', new T.BufferAttribute(a, 3)); parca.push(g); return g;
}
const kutu = (x, y, z, w, h, d, mat = 0, isik = y, ao) => ekle(new T.BoxGeometry(w, h, d).translate(x, y + h / 2, z), mat, isik, ao);
const torna = (x, y, z, prof, seg = 48, mat = 0, isik = y, a0 = 0, a = Math.PI * 2, lev = 0) => ekle(new T.LatheGeometry(prof.map(p => new T.Vector2(p[0], p[1])), seg, a0, a).translate(x, y, z), mat, isik, 1, lev);
function alem(x, y, z, k = 1) { torna(x, y, z, [[.16, 0], [.16, .5], [.5, .9], [.16, 1.3], [.14, 1.6], [.36, 1.95], [.12, 2.3], [.08, 3.1], [0, 3.15]].map(p => [p[0] * k, p[1] * k]), 12, 2, y - 2);
  ekle(new T.TorusGeometry(.42 * k, .09 * k, 6, 16, Math.PI * 1.55).rotateZ(Math.PI * .725 + Math.PI * .0).translate(x, y + 3.5 * k, z), 2, y - 2); }
function kubbe(x, y, z, r, h = .86, a0 = 0, a = Math.PI * 2, ale = 1, seg = 48) {
  const p = [[r * 1.05, -.35], [r * 1.05, 0]]; for (let i = 0; i <= 14; i++) { const t = i / 14 * Math.PI / 2; p.push([Math.cos(t) * r, Math.sin(t) * r * h]); }
  torna(x, y, z, p, seg, 1, y, a0, a, Math.round(r * a / .8)); if (ale) alem(x, y + r * h - .1, z, ale);
}
// kemerli pencere: konum, boy, yön (radyan), tohum
const pen = (x, y, z, w, h, yon = 0, tur = 0) => pencere.push([x, y, z, w, h, yon, tur]);
function silme(x, y, z, w, d, k = .35) { kutu(x, y, z, w + k * 2, .38, d + k * 2, 0, y - 3); }

const Z = -27;            // ana kubbenin merkezi
const Y0 = 3;             // avlu zemini
// rıhtım ve teras
kutu(0, -3, -10, 78, 6, 66, 0, 1.2, .8);
for (let i = 0; i < 5; i++) kutu(0, 2.2 - i * .55, 23.6 + i * .8, 15, .8, .9, 0, 1, .8);
// ana kütle
kutu(0, Y0, Z, 45, 15, 44); silme(0, Y0 + 15, Z, 45, 44);
kutu(0, 18, Z, 37, 3.4, 37, 0, 17); silme(0, 21.4, Z, 37, 37, .25);
// yan galeriler
for (const s of [-1, 1]) { kutu(s * 24.2, Y0, Z, 4, 8.5, 34); for (let i = 0; i < 7; i++) kubbe(s * 24.2, Y0 + 8.5, Z - 15 + i * 5, 1.9, .75, 0, 6.2832, 0, 16); }
// ön cephe payandaları ve pencereleri
for (const s of [-1, 1]) for (const [x, w] of [[21.2, 2.6], [12.6, 2.2]]) { kutu(s * x, Y0, Z + 22.4, w, 16.8, 2.2); ekle(new T.ConeGeometry(w * .72, 2, 4, 1).rotateY(Math.PI / 4).translate(s * x, Y0 + 17.8, Z + 22.4), 1, 19); }
for (const s of [-1, 1]) for (const x of [15.2, 18.4]) { pen(s * x, Y0 + 9.4, Z + 22.06, 1.35, 2.9); pen(s * x, Y0 + 12.9, Z + 22.06, 1.1, 1.5); }
for (const x of [-9.4, -6.2, -3, 0, 3, 6.2, 9.4]) { pen(x, Y0 + 9.6, Z + 22.06, 1.35, 2.8); pen(x, Y0 + 12.9, Z + 22.06, 1.1, 1.5); }
// yarım kubbeler (ön, sağ, sol) ve eteklerindeki pencere kuşağı
function yarim(cx, cz, yon, r, y, n) {
  const a0 = yon - Math.PI / 2;
  torna(cx, y - 2.6, cz, [[r * 1.02, 0], [r * 1.02, 2.3], [r * 1.07, 2.35], [r * 1.07, 2.65], [r, 2.7]], 40, 0, y - 3.4, a0, Math.PI);
  kubbe(cx, y, cz, r, .84, a0, Math.PI, 0, 40);
  for (let i = 0; i < n; i++) { const t = a0 + Math.PI * (i + .5) / n; pen(cx + Math.sin(t) * r * 1.03, y - 1.35, cz + Math.cos(t) * r * 1.03, 1, 1.9, t); }
}
yarim(0, Z + 10.4, 0, 10.2, 24, 11); yarim(-10.4, Z, -Math.PI / 2, 10.2, 24, 11); yarim(10.4, Z, Math.PI / 2, 10.2, 24, 11);
// eksedralar
for (const s of [-1, 1]) { yarim(s * 7.2, Z + 17, s * .5, 4.5, 20.9, 5); }
// köşe kubbeleri
for (const sx of [-1, 1]) for (const sz of [-1, 1]) { torna(sx * 15.2, 21.4, Z + sz * 14.6, [[3.9, 0], [3.9, 1.7], [4.1, 1.75], [4.1, 2]], 24, 0, 20.6); kubbe(sx * 15.2, 23.4, Z + sz * 14.6, 3.8, .86, 0, 6.2832, .55, 28);
  for (let i = 0; i < 8; i++) { const t = i / 8 * 6.2832; pen(sx * 15.2 + Math.sin(t) * 3.95, 22.3, Z + sz * 14.6 + Math.cos(t) * 3.95, .7, 1.1, t); } }
// büyük kemer kasnağı: kare taban ve ağırlık kuleleri
kutu(0, 21.4, Z, 23, 8.6, 23, 0, 24);
for (const sx of [-1, 1]) for (const sz of [-1, 1]) { torna(sx * 11.3, 21.4, Z + sz * 11.3, [[2.1, 0], [2.1, 10.6], [2.35, 10.7], [2.35, 11.1], [2, 11.2]], 8, 0, 25); kubbe(sx * 11.3, 32.6, Z + sz * 11.3, 2, 1.05, 0, 6.2832, .5, 16);
  for (const t of [0, sx * Math.PI / 2]) pen(sx * 11.3 + Math.sin(t) * 1.98, 29.6, Z + sz * 11.3 + Math.cos(t) * 1.98, .6, 1.6, t); }
// kasnak ve ana kubbe
torna(0, 29.6, Z, [[11.5, 0], [11.5, 3.7], [12, 3.8], [12, 4.2], [11.3, 4.3]], 72, 0, 29.2);
for (let i = 0; i < 28; i++) { const t = (i + .5) / 28 * Math.PI * 2; ekle(new T.BoxGeometry(.75, 3.5, 1.1).translate(0, 1.75, 11.8).rotateY(t).translate(0, 29.7, Z), 0, 29.2);
  const u = i / 28 * Math.PI * 2; pen(Math.sin(u) * 11.56, 31.5, Z + Math.cos(u) * 11.56, 1.15, 2.5, u); }
kubbe(0, 33.8, Z, 11.2, .84, 0, 6.2832, .85, 84);
// avlu: revak duvarı, taç kapı, küçük kubbeler
const AZ = 13;
kutu(0, Y0, AZ, 46, 7.6, 3.4); silme(0, Y0 + 7.6, AZ, 46, 3.4, .25);
for (let i = -5; i <= 4; i++) { const x = (i + .5) * 4.75; if (Math.abs(x) > 3.6) kutu(x, Y0, AZ + 1.8, .55, 7.5, .28); } silme(0, Y0 + 4.05, AZ, 46, 3.4, .12); silme(0, Y0 + .5, AZ, 46, 3.4, .3);
for (const s of [-1, 1]) { kutu(s * 21.3, Y0, AZ - 9, 3.4, 7.6, 20); for (let i = 0; i < 3; i++) kubbe(s * 21.3, Y0 + 8, AZ - 4.6 - i * 4.6, 1.9, .8, 0, 6.2832, 0, 20); }
for (let i = -4; i <= 4; i++) if (i) { kubbe(i * 4.75, Y0 + 8.1, AZ, 1.95, .82, 0, 6.2832, .38, 24); pen(i * 4.75, Y0 + 2.3, AZ + 1.74, 1.5, 2.4, 0, 1); pen(i * 4.75, Y0 + 5.7, AZ + 1.74, 1.25, 1.7); }
kutu(0, Y0, AZ + .5, 7, 11.4, 4.4); silme(0, Y0 + 11.4, AZ + .5, 7, 4.4, .3); torna(0, Y0 + 11.7, AZ + .5, [[2.5, 0], [2.5, 1.2], [2.7, 1.3], [2.5, 1.5]], 16, 0, 13.5); kubbe(0, Y0 + 13.2, AZ + .5, 2.5, .9, 0, 6.2832, .55, 28);
pen(0, Y0 + 3.1, AZ + 2.74, 2.7, 5.6, 0, 2); for (const e of [-1, 1]) kutu(e * 3.1, Y0, AZ + 2.75, .5, 11.3, .3); silme(0, Y0 + 7.4, AZ + .5, 6.2, 4.5, .1);
for (const s of [-1, 1]) pen(s * 2.6, Y0 + 4.2, AZ + 2.74, .8, 2, 0, 1);
// minareler: kürsü, pabuç, yivli gövde, üç şerefe, petek, külah
export const MX = 27.5, MZ = -4, SEREFE = 63;
function minare(x, z) {
  kutu(x, Y0, z, 5, 12, 5); silme(x, Y0 + 12, z, 5, 5, .22); silme(x, Y0 + 4.6, z, 5, 5, .14); for (const e of [-1, 1]) kutu(x + e * 2.2, Y0, z + 2.55, .5, 12, .2); for (const s of [-1, 1]) pen(x, Y0 + 7.9, z + 2.52, .8, 2.2, 0, 1);
  torna(x, Y0 + 12.3, z, [[3.1, 0], [1.8, 4.2], [1.95, 4.3], [1.95, 4.7], [1.66, 4.8]], 12, 0, 15);
  const sere = [33, 48, SEREFE]; let y = 20, r = 1.62;
  for (const s of sere) {
    const r2 = r - .14, g = new T.CylinderGeometry(r2, r, s - y, 48, 1, true), p = g.attributes.position; // yivler
    for (let i = 0; i < p.count; i++) { const X = p.getX(i), Zz = p.getZ(i), t = Math.atan2(X, Zz), k = 1 + .055 * Math.cos(t * 16); p.setX(i, X * k); p.setZ(i, Zz * k); }
    g.computeVertexNormals(); ekle(g.translate(x, (s + y) / 2, z), 0, y);
    torna(x, s - 2.1, z, [[r2, 0], [r2 + .22, .35], [r2 + .3, .6], [r2 + .48, .95], [r2 + .56, 1.25], [r2 + .8, 1.6], [r2 + .88, 2], [r2 + 1, 2.1], [r2 + 1, 2.25], [r2 + .92, 2.25], [r2 + .92, 3.15], [r2 + .99, 3.2], [r2 + .99, 3.33], [r2 + .82, 3.33], [r2 + .82, 2.3], [r2, 2.35]], 32, 0, s - 5);
    pen(x, s + 1.5, z + r2 - .1, .7, 1.9, 0, 1); y = s + .2; r = r2 - .12;
  }
  torna(x, y, z, [[r, 0], [r, 5.2], [r + .22, 5.3], [r + .22, 5.7]], 24, 0, y);
  torna(x, y + 5.7, z, [[r + .42, 0], [r + .42, .15], [r + .1, .9], [.12, 10.5], [0, 10.6]], 24, 1, y + 3); alem(x, y + 16, z, .85);
}
minare(-MX, MZ); minare(MX, MZ);

export const camiGeo = mergeGeometries(parca);
export function pencereGeo(list = pencere) {
  const g = new T.InstancedBufferGeometry(); g.index = new T.PlaneGeometry(1, 1).index; const p = new T.PlaneGeometry(1, 1); g.setAttribute('position', p.attributes.position); g.setAttribute('uv', p.attributes.uv);
  const a = new Float32Array(list.length * 4), b = new Float32Array(list.length * 4);
  list.forEach((w, i) => { const d = .04; a.set([w[0] + Math.sin(w[5]) * d, w[1], w[2] + Math.cos(w[5]) * d, w[5]], i * 4); b.set([w[3], w[4], w[6], Math.abs(Math.sin(i * 91.7) * 43758.5) % 1], i * 4); });
  g.setAttribute('aP', new T.InstancedBufferAttribute(a, 4)); g.setAttribute('aS', new T.InstancedBufferAttribute(b, 4)); g.instanceCount = list.length; return g;
}
// şehir: yamaçtaki evler, serviler, rıhtım, kayıklar
export const yamac = (x, z) => { const a = Math.abs(x); return Math.max(0, 1.6 + Math.min(1, Math.max(0, (a - 36) / 30)) * 2 + Math.max(0, 14 - z) * .2 * (.75 + .25 * Math.sin(x * .05 + 1.3)) + Math.sin(x * .09) * .8 - (a > 150 ? (a - 150) * .04 : 0)); };
export function sehir() {
  let t = 7; const R = () => { t = (t * 16807) % 2147483647; return t / 2147483647; };
  const g = [], ev = []; const koy = (ge, mat, isik, ek = 1) => {  ge = ge.index ? ge.toNonIndexed() : ge; ge.deleteAttribute('uv'); const n = ge.attributes.position.count; ge.setAttribute('aL', new T.BufferAttribute(new Float32Array(n * 2).fill(1), 2)); const a = new Float32Array(n * 3); for (let i = 0; i < n; i++) { a[i * 3] = mat; a[i * 3 + 1] = isik; a[i * 3 + 2] = ek; } ge.setAttribute('aM', new T.BufferAttribute(a, 3)); g.push(ge); };
  const z0 = new T.PlaneGeometry(560, 150, 90, 24).rotateX(-Math.PI / 2).translate(0, 0, -53); { const p = z0.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, yamac(p.getX(i), p.getZ(i)) - (p.getZ(i) > 21 ? 9 : 0)); z0.computeVertexNormals(); } koy(z0, 3, -99);
  for (const s of [-1, 1]) koy(new T.BoxGeometry(240, 4.4, 2).translate(s * 158, 0, 21.5), 0, -99);
  for (let row = 0; row < 9; row++) for (const s of [-1, 1]) { let x = 43 + R() * 3; const z = 15 - row * 11; if (row > 5) x = 34; if (row > 7) x = 8;
    while (x < 200 + row * 10) { const w = 4.6 + R() * 4, ren = R() * .9, h = 5.4 + R() * 3.4 + (row < 2 ? 0 : 1), d = 7; const px = s * (x + w / 2), y = yamac(px, z) - .8;
      if (R() > .13) { koy(new T.BoxGeometry(w, h, d).translate(px, y + h / 2, z), 3, -99, ren); koy(new T.BoxGeometry(w + .1, 1.5, d + .1).translate(px, y + .6, z), 0, -99); for (const e of [-1, 1]) koy(new T.BoxGeometry(.16, h, .16).translate(px + e * w / 2, y + h / 2, z + d / 2), 3, -99, .6);
        const cb = R() > .3; if (cb) { koy(new T.BoxGeometry(w * .6, h * .46, 1.3).translate(px, y + h * .74, z + d / 2 + .5), 3, -99, ren); koy(new T.BoxGeometry(w * .64, .16, 1.5).translate(px, y + h * .5, z + d / 2 + .5), 3, -99, .6); for (const e of [-1, 1]) koy(new T.BoxGeometry(.14, 1.5, .14).rotateX(-.75).translate(px + e * w * .25, y + h * .5 - .55, z + d / 2 + .5), 3, -99, .8); } // cumba
        const ch = 1.4 + R() * 1.1, cg = new T.ConeGeometry(.72, ch, 4, 1).rotateY(Math.PI / 4).scale(w + 1.2, 1, d + 1.2).translate(px, y + h + ch / 2, z); koy(cg, 4, -99);
        const n = Math.max(3, Math.round(w / 1.35)); for (let k = 0; k < 2; k++) for (let i = 0; i < n; i++) { const u = (i + .5) / n - .5, cum = cb && k && Math.abs(u) < .29; if (cb && k && Math.abs(Math.abs(u) - .3) < .05) continue; ev.push([px + u * w * .94, y + (k ? h * .75 : h * .32), z + d / 2 + (cum ? 1.17 : .03), .82, k ? 1.5 : 1.25, 0, 3]); } }
      else if (R() > .3) { const sh = 9 + R() * 9; servi(px, y, z, sh); }
      x += w + .4 + R() * 1.6; } }
  function servi(x, y, z, h) { const ge = new T.LatheGeometry([[.35, 0], [h * .06, h * .03], [h * .095, h * .12], [h * .105, h * .3], [h * .085, h * .6], [h * .045, h * .84], [0, h]].map(p => new T.Vector2(...p)), 9), p = ge.attributes.position; for (let i = 0; i < p.count; i++) { const k = 1 + .22 * Math.sin(i * 12.99); p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k); } ge.computeVertexNormals(); koy(ge.translate(x, y, z), 5, -99); }
  for (const [x, z, h] of [[-35.5, 8, 17], [-38, 2, 21], [-34, -8, 24], [-39.5, -12, 19], [35.5, 7, 19], [38.5, 1, 16], [34.5, -9, 25], [40, -14, 22], [-32, -40, 26], [32, -44, 27], [-60, 12, 15], [64, 12, 17], [98, 11, 18], [-104, 11, 16]]) servi(x, yamac(x, z) - .5, z, h);
  return { geo: mergeGeometries(g), ev };
}
export function kayikGeo() { // ince uzun kayık
  const n = 20, m = 8, p = [], ix = []; for (let i = 0; i <= n; i++) { const u = i / n * 2 - 1, w = (1 - Math.pow(Math.abs(u), 2.4)) * .8, sh = Math.pow(Math.abs(u), 3) * 1; for (let j = 0; j <= m; j++) { const a = Math.PI * (j / m); p.push(u * 4.4, sh + .55 - Math.sin(a) * .75, Math.cos(a) * w); } }
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const a = i * (m + 1) + j, b = a + m + 1; ix.push(a, a + 1, b, b, a + 1, b + 1); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setIndex(ix); g.computeVertexNormals(); const adam = [new T.CapsuleGeometry(.34, .7, 4, 10).translate(-.6, 1.05, 0), new T.SphereGeometry(.24, 12, 10).translate(-.6, 1.95, 0), new T.CylinderGeometry(.2, .27, .22, 12).translate(-.6, 2.18, 0), new T.CylinderGeometry(.03, .03, 2, 5).translate(3, 1.6, 0), new T.CylinderGeometry(.04, .05, 6, 5).rotateX(1.25).translate(-.1, 1, 1.8)];
  const all = [g, ...adam].map(q => { q = q.index ? q.toNonIndexed() : q; for (const k of Object.keys(q.attributes)) if (!['position', 'normal'].includes(k)) q.deleteAttribute(k); const c = q.attributes.position.count, a = new Float32Array(c * 3); for (let i = 0; i < c; i++) a.set([3, -99, 1], i * 3); q.setAttribute('aL', new T.BufferAttribute(new Float32Array(c * 2).fill(1), 2)); q.setAttribute('aM', new T.BufferAttribute(a, 3)); return q; });
  return mergeGeometries(all);
}
