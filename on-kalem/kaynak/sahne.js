// On Kalem: üç boyutlu sahne. Klavye, taş harfler, kırılma, on kalem, gökyüzü.
import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import HARF from './harfler.json';

export const MUREKKEP = { serce: '#ff4b5c', yuzuk: '#ffb627', orta: '#1fd6b8', isaret: '#b48cff', bas: '#f6efdc' };
// Türkçe Q: [kod, harf, parmak]. Parmak: l/r + s(erçe) y(üzük) o(rta) i(şaret); b = başparmak
const P = { s: 'serce', y: 'yuzuk', o: 'orta', i: 'isaret', b: 'bas' };
const SIRA = [
  { x: 0, t: 'KeyQ Q ls|KeyW W ly|KeyE E lo|KeyR R li|KeyT T li|KeyY Y ri|KeyU U ri|KeyI I ro|KeyO O ry|KeyP P rs|BracketLeft Ğ rs|BracketRight Ü rs' },
  { x: .3, t: 'KeyA A ls|KeyS S ly|KeyD D lo|KeyF F li|KeyG G li|KeyH H ri|KeyJ J ri|KeyK K ro|KeyL L ry|Semicolon Ş rs|Quote İ rs' },
  { x: .8, t: 'KeyZ Z ls|KeyX X ly|KeyC C lo|KeyV V li|KeyB B li|KeyN N ri|KeyM M ri|Comma Ö ro|Period Ç ry' },
];
export const TUSLAR = {}; // harf -> {kod, parmak, el}
export const KODLAR = {}; // kod -> harf
SIRA.forEach(s => s.t.split('|').forEach(t => { const [kod, h, p] = t.split(' '); TUSLAR[h] = { kod, el: p[0], parmak: P[p[1]], k: p }; KODLAR[kod] = h; }));
TUSLAR[' '] = { kod: 'Space', el: 'r', parmak: 'bas', k: 'rb' }; KODLAR.Space = ' ';

const rnd = (a, b) => a + Math.random() * (b - a);
const sinir = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const karis = (a, b, t) => a + (b - a) * t;
const geri = t => 1 + 2.1 * Math.pow(t - 1, 3) + 1.1 * Math.pow(t - 1, 2); // hafif taşarak otur

export function sahneKur(tuval, ayar) {
  const az = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const r = new T.WebGLRenderer({ canvas: tuval, antialias: true, powerPreference: 'high-performance', preserveDrawingBuffer: !!ayar.kayit });
  r.toneMapping = T.ACESFilmicToneMapping; r.toneMappingExposure = 1.12;
  r.shadowMap.enabled = true; r.shadowMap.type = T.PCFShadowMap;
  let oran = Math.min(devicePixelRatio || 1, 2); r.setPixelRatio(oran);
  const s = new T.Scene(), kam = new T.PerspectiveCamera(36, 1, .1, 200);
  s.fog = new T.Fog('#1b2b66', 26, 75);

  // ── Gök: seri uzadıkça geceden sehere, seherden sabaha ──
  const gokU = { p: { value: 0 }, z: { value: 0 } };
  const gok = new T.Mesh(new T.SphereGeometry(90, 32, 20), new T.ShaderMaterial({
    side: T.BackSide, depthWrite: false, fog: false, uniforms: gokU,
    vertexShader: 'varying vec3 v; void main(){ v=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: `varying vec3 v; uniform float p,z;
      vec3 g(vec3 a,vec3 b,vec3 c,float t){ return t<.5?mix(a,b,t*2.):mix(b,c,t*2.-1.); }
      void main(){ float y=clamp(v.y*1.9,0.,1.);
        vec3 ust=g(vec3(.005,.009,.045),vec3(.032,.028,.13),vec3(.035,.12,.34),p);
        vec3 orta=g(vec3(.016,.034,.13),vec3(.20,.055,.19),vec3(.16,.29,.50),p);
        vec3 alt=g(vec3(.045,.095,.27),vec3(.95,.24,.085),vec3(1.,.50,.17),p);
        vec3 c=mix(alt,orta,smoothstep(0.,.34,y)); c=mix(c,ust,smoothstep(.25,.95,y));
        vec3 gun=normalize(vec3(.34,mix(-.10,.27,p),-1.)); float d=max(dot(normalize(v),gun),0.);
        c+=vec3(1.,.72,.38)*(pow(d,700.)*3.*smoothstep(.3,.5,p)+pow(d,14.)*.42*p);
        vec3 ay=normalize(vec3(-.46,.40,-1.)); float a=smoothstep(.9989,.9992,dot(normalize(v),ay)); float a2=smoothstep(.9986,.9990,dot(normalize(v),normalize(ay+vec3(.018,.010,0.))));
        c+=max(a-a2,0.)*vec3(1.,.95,.8)*1.5*(1.-smoothstep(.3,.75,p));
        gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }` }));
  s.add(gok);
  const yildiz = new T.Points(new T.BufferGeometry(), new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { ...gokU, o: { value: 1 } },
    vertexShader: 'attribute float b; varying float a; uniform float z,o; void main(){ a=.55+.45*sin(z*(1.+b)+b*90.); gl_PointSize=(1.2+b*b*3.2)*o; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: 'varying float a; uniform float p; void main(){ float d=length(gl_PointCoord-.5); gl_FragColor=vec4(1.,.96,.86,a*smoothstep(.5,.15,d)*(1.-smoothstep(.15,.6,p))); }' }));
  { const a = [], b = []; for (let i = 0; i < 420; i++) { const t = rnd(-1.35, 1.35), y = rnd(.06, .8), q = Math.sqrt(1 - y * y); a.push(Math.sin(t) * q * 85, y * 85, -Math.cos(t) * q * 85); b.push(Math.random()); } yildiz.geometry.setAttribute('position', new T.Float32BufferAttribute(a, 3)); yildiz.geometry.setAttribute('b', new T.Float32BufferAttribute(b, 1)); yildiz.material.uniforms.o.value = oran; s.add(yildiz); }

  // ── Şehir ufku: kubbeler, minareler, evler ──
  function ufuk(z, renk, tohum, olcek) {
    let t = tohum; const R = () => (t = (t * 16807) % 2147483647) / 2147483647;
    const sh = new T.Shape(); let x = -62; sh.moveTo(x, -6); sh.lineTo(x, 1);
    while (x < 62) {
      const c = R(), h = (2.2 + R() * 2.2) * olcek, tepelik = 1 + .8 * Math.exp(-Math.pow((Math.abs(x) - 15) / 13, 2));
      if (c < .17) { // büyük kubbe
        const g = (2.2 + R() * 1.6) * olcek, H = h * tepelik; sh.lineTo(x, H); sh.lineTo(x + g * .12, H);
        sh.absarc(x + g, H, g * .88, Math.PI, 0, true); sh.lineTo(x + g * 2, H); x += g * 2;
      } else if (c < .32) { // minare
        const H = (h + 4.6 * olcek) * tepelik * .82, g = .34 * olcek; sh.lineTo(x, 1); sh.lineTo(x, H * .7); sh.lineTo(x - .16, H * .7); sh.lineTo(x - .16, H * .73); sh.lineTo(x + .04, H * .73);
        sh.lineTo(x + .04, H * .88); sh.lineTo(x + g / 2, H * 1.08); sh.lineTo(x + g - .04, H * .88); sh.lineTo(x + g - .04, H * .73); sh.lineTo(x + g + .16, H * .73); sh.lineTo(x + g + .16, H * .7); sh.lineTo(x + g, H * .7); sh.lineTo(x + g, 1); x += g + .2;
      } else { // ev
        const g = (.9 + R() * 1.7) * olcek, H = h * .72 * tepelik; sh.lineTo(x, H); sh.lineTo(x + g / 2, H + .42 * olcek); sh.lineTo(x + g, H); x += g;
      }
    }
    sh.lineTo(62, -6);
    const m = new T.Mesh(new T.ShapeGeometry(sh, 10), new T.MeshBasicMaterial({ color: renk, fog: false })); m.position.z = z; s.add(m); return m;
  }
  const u1 = ufuk(-44, '#16265e', 4711, .92), u2 = ufuk(-32, '#0c1740', 90210, .55);
  const pencere = new T.Points(new T.BufferGeometry(), new T.PointsMaterial({ color: '#ffcf7a', size: .13, transparent: true, fog: false }));
  { const a = []; for (let i = 0; i < 130; i++) a.push(rnd(-34, 34), rnd(.35, 1.15), -31.8); pencere.geometry.setAttribute('position', new T.Float32BufferAttribute(a, 3)); s.add(pencere); }

  // ── Zemin: sekiz köşeli yıldız döşeme ──
  function yildizDoku(cizgi) {
    const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d');
    g.fillStyle = cizgi ? '#000' : '#0c1534'; g.fillRect(0, 0, 256, 256);
    const yol = (x, y, R) => { g.beginPath(); for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8 + Math.PI / 8 * 0, q = i % 2 ? R * .765 : R; g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } g.closePath(); };
    if (!cizgi) { yol(128, 128, 104); g.fillStyle = '#101d47'; g.fill(); yol(128, 128, 46); g.fillStyle = '#0a1230'; g.fill(); }
    g.strokeStyle = cizgi ? '#fff' : '#22356f'; g.lineWidth = 3.2; yol(128, 128, 104); g.stroke(); yol(128, 128, 46); g.stroke();
    g.beginPath(); for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2; g.moveTo(128 + Math.cos(a) * 104, 128 + Math.sin(a) * 104); g.lineTo(128 + Math.cos(a) * 130, 128 + Math.sin(a) * 130); } g.stroke();
    for (const [x, y] of [[0, 0], [256, 0], [0, 256], [256, 256]]) { g.beginPath(); g.moveTo(x - 44, y); g.lineTo(x, y - 44); g.lineTo(x + 44, y); g.lineTo(x, y + 44); g.closePath(); g.stroke(); }
    const d = new T.CanvasTexture(c); d.wrapS = d.wrapT = T.RepeatWrapping; d.repeat.set(54, 54); d.anisotropy = 8; if (!cizgi) d.colorSpace = T.SRGBColorSpace; return d;
  }
  const zeminM = new T.MeshStandardMaterial({ map: yildizDoku(false), emissiveMap: yildizDoku(true), emissive: '#ffb648', emissiveIntensity: .03, roughness: .55, metalness: .1, envMapIntensity: .5 });
  const zemin = new T.Mesh(new T.PlaneGeometry(130, 130), zeminM); zemin.rotation.x = -Math.PI / 2; zemin.receiveShadow = true; s.add(zemin);

  // ── Işık ──
  const ortam = new T.HemisphereLight('#c3ccf2', '#2a1c38', .95); s.add(ortam);
  const gunes = new T.DirectionalLight('#dfe7ff', 2.3); gunes.position.set(-6, 11, 9); gunes.castShadow = true;
  gunes.shadow.mapSize.set(1024, 1024); Object.assign(gunes.shadow.camera, { left: -11, right: 11, top: 8, bottom: -8, near: 2, far: 34 }); gunes.shadow.bias = -.0012; gunes.shadow.normalBias = .03; s.add(gunes, gunes.target);
  const arka = new T.DirectionalLight('#7f8dff', 1.6); arka.position.set(8, 5, -10); s.add(arka);
  const parla = new T.PointLight('#ffb648', 0, 12, 1.6); parla.position.set(0, 1.4, 1); s.add(parla);
  { // camsı yansıma için küçük ortam
    const o = new T.Scene(); o.background = new T.Color('#1a2450');
    const kutu = (x, y, z, w, h, c, k) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(k), side: T.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); o.add(m); };
    kutu(0, 8, 2, 9, 3, '#ffffff', 5); kutu(-8, 3, 4, 2, 7, '#bcd0ff', 3); kutu(8, 3, -3, 2, 7, '#ffc98a', 3);
    const pm = new T.PMREMGenerator(r); s.environment = pm.fromScene(o, .03).texture; s.environmentIntensity = .55; pm.dispose();
  }

  // ── Klavye ──
  const B = .96, klavye = new T.Group(); klavye.position.set(0, 1.12, 3.5); klavye.rotation.x = .3; s.add(klavye);
  function yuvarlakKutu(w, d, h, rad) {
    const sh = new T.Shape(), x = -w / 2, y = -d / 2; sh.moveTo(x + rad, y); sh.lineTo(x + w - rad, y); sh.quadraticCurveTo(x + w, y, x + w, y + rad); sh.lineTo(x + w, y + d - rad); sh.quadraticCurveTo(x + w, y + d, x + w - rad, y + d); sh.lineTo(x + rad, y + d); sh.quadraticCurveTo(x, y + d, x, y + d - rad); sh.lineTo(x, y + rad); sh.quadraticCurveTo(x, y, x + rad, y);
    const g = new T.ExtrudeGeometry(sh, { depth: h, bevelEnabled: true, bevelSize: .055, bevelThickness: .07, bevelSegments: 3, curveSegments: 5 }); g.rotateX(-Math.PI / 2);
    const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const k = 1 - .1 * sinir(p.getY(i) / h); p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k); } g.computeVertexNormals(); return g;
  }
  const govde = new T.Mesh(yuvarlakKutu(12.3, 4.35, .16, .3), new T.MeshStandardMaterial({ color: '#1a2347', roughness: .4, metalness: .6 })); govde.position.set(0, -.06, 1.43); govde.receiveShadow = true; klavye.add(govde);
  const serit = new T.Mesh(new T.BoxGeometry(11.6, .025, .05), new T.MeshBasicMaterial({ color: '#e8b04a' })); serit.position.set(0, .18, 3.56); klavye.add(serit);
  const tusG = yuvarlakKutu(B * .8, B * .8, .24, .13), bosG = yuvarlakKutu(5.2, B * .74, .22, .14), tuslar = {};
  function yazi(h, renk) {
    const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'); g.font = '700 84px Rowdies, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.fillStyle = '#fff';
    g.fillText(h, 64, 88); g.fillStyle = renk; g.beginPath(); g.roundRect(42, 108, 44, 9, 4.5); g.fill();
    if (h === 'F' || h === 'J') { g.fillStyle = '#fff'; g.beginPath(); g.roundRect(34, 106, 60, 13, 6.5); g.fill(); }
    const d = new T.CanvasTexture(c); d.colorSpace = T.SRGBColorSpace; d.anisotropy = 8; return d;
  }
  const yaziG = new T.PlaneGeometry(.66, .66); yaziG.rotateX(-Math.PI / 2);
  function tusEkle(h, x, z, g) {
    const t = TUSLAR[h], renk = new T.Color(MUREKKEP[t.parmak]);
    const m = new T.MeshStandardMaterial({ color: '#1b3a86', roughness: .26, metalness: .05, emissive: renk, emissiveIntensity: 0 });
    const k = new T.Group(), kapak = new T.Mesh(g, m); kapak.castShadow = kapak.receiveShadow = true; k.add(kapak);
    if (h !== ' ') { const y = new T.Mesh(yaziG, new T.MeshBasicMaterial({ map: yazi(h, MUREKKEP[t.parmak]), transparent: true, depthWrite: false, toneMapped: false })); y.position.y = .325; k.add(y); }
    k.position.set(x, .12, z); k.userData.harf = h; kapak.userData.harf = h; klavye.add(k); tuslar[h] = { k, m, kapak, renk, x, z, bas: 0, isi: 0, zipla: 0 };
  }
  SIRA.forEach((sr, i) => sr.t.split('|').forEach((t, j) => tusEkle(t.split(' ')[1], (sr.x + j - 5.5) * B, i * B, tusG)));
  tusEkle(' ', (.8 + 4 - 5.5) * B, 3 * B - .04, bosG);
  { // harfsiz tuşlar: klavye tam görünsün
    const m = new T.MeshStandardMaterial({ color: '#13244f', roughness: .4 }), yap = (a, b, sr) => { const k = new T.Mesh(yuvarlakKutu((b - a) * B - .19, B * .8, .2, .12), m); k.position.set(((a + b) / 2 - 6) * B, .1, sr * B); k.castShadow = k.receiveShadow = true; klavye.add(k); };
    yap(11.3, 12, 1); yap(0, .8, 2); yap(9.8, 10.8, 2); yap(10.8, 12, 2); yap(0, 1.3, 3); yap(1.3, 2.55, 3); yap(8.1, 9.4, 3); yap(9.4, 10.7, 3); yap(10.7, 12, 3);
  }

  // ── On kalem: her parmak bir kamış kalem ──
  const kalemler = {}, ev = { ls: 'A', ly: 'S', lo: 'D', li: 'F', lb: ' ', rb: ' ', ri: 'J', ro: 'K', ry: 'L', rs: 'Ş' };
  const kalemG = (() => {
    const sap = new T.CylinderGeometry(.062, .075, 2.3, 10); sap.translate(0, 1.55, 0);
    const uc = new T.CylinderGeometry(.06, .012, .4, 10); uc.translate(0, .2, 0); const g = mergeGeometries([sap, uc]); g.rotateX(Math.PI / 2); return g; // uç orijinde, sap +z
  })();
  for (const k in ev) {
    const renk = MUREKKEP[P[k[1]]], grup = new T.Group();
    const m = new T.MeshStandardMaterial({ color: renk, emissive: renk, emissiveIntensity: .25, roughness: .35, transparent: true, opacity: .5 });
    const g = new T.Mesh(kalemG, m); grup.add(g); const t = tuslar[ev[k]], yan = k[1] === 'b' ? (k[0] === 'l' ? -.9 : .9) : 0;
    grup.userData = { ex: t.x + yan, ez: t.z + (k[1] === 'b' ? .18 : .5), m, hx: 0, hz: 0, hy: 0 };
    grup.position.set(grup.userData.ex, .5, grup.userData.ez); klavye.add(grup); kalemler[k] = grup;
  }

  // ── Harf geometrileri ──
  const DER = .46; // kalınlık
  const tas = new T.MeshStandardMaterial({ color: '#f0e2c4', roughness: .78, metalness: 0 });
  const altin = new T.MeshStandardMaterial({ color: '#ffc23d', roughness: .28, metalness: .5, emissive: '#d98200', emissiveIntensity: .8, transparent: true });
  const kirik = new T.MeshStandardMaterial({ color: '#fff', roughness: .8, vertexColors: true, flatShading: true });
  const kor = { value: 1 };
  kirik.onBeforeCompile = q => { q.uniforms.kor = kor; q.vertexShader = q.vertexShader.replace('#include <common>', '#include <common>\nattribute float ic; varying float vIc;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvIc=ic;');
    q.fragmentShader = q.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vIc; uniform float kor;').replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += vIc*vec3(1.,.15,.012)*kor;'); };
  const butunler = {}, parcalar = {};
  const sekil = hk => { const [d, ...ic] = hk; const q = new T.Shape(d.map(p => new T.Vector2(...p))); q.holes = ic.map(i => new T.Path(i.map(p => new T.Vector2(...p)))); return q; };
  function butun(h) {
    if (!butunler[h]) { const g = new T.ExtrudeGeometry(HARF[h].b.map(sekil), { depth: DER - .08, bevelEnabled: true, bevelSize: .022, bevelThickness: .04, bevelSegments: 2, curveSegments: 1 }); g.translate(-HARF[h].en / 2, 0, -(DER - .08) / 2); butunler[h] = g; } return butunler[h];
  }
  function parca(h) {
    return parcalar[h] ??= HARF[h].p.map(p => {
      const poz = [], renk = [], ic = [], [mx, my] = p.m, z = DER / 2, yaz = (x, y, q, c, i) => { poz.push(x - mx, y - my, q); renk.push(...c); ic.push(i); };
      const on = [.82, .74, .6], yan = [.66, .58, .46], iceri = [.3, .1, .05];
      const d = p.h[0].map(a => new T.Vector2(...a)), dl = p.h.slice(1).map(k => k.map(a => new T.Vector2(...a))), tum = [d, ...dl].flat();
      for (const f of T.ShapeUtils.triangulateShape(d, dl)) { for (const i of f) yaz(tum[i].x, tum[i].y, z, on, 0); for (const i of [...f].reverse()) yaz(tum[i].x, tum[i].y, -z, on, 0); }
      p.h.forEach((hk, n) => hk.forEach((a, i) => { const c = hk[(i + 1) % hk.length], dis = p.d[n][i], ters = T.ShapeUtils.isClockWise(hk.map(q => new T.Vector2(...q))) !== (n > 0), R = dis ? yan : iceri, I = dis ? 0 : 1, [A, C] = ters ? [c, a] : [a, c];
        yaz(A[0], A[1], -z, R, I); yaz(C[0], C[1], -z, R, I); yaz(C[0], C[1], z, R, I); yaz(A[0], A[1], -z, R, I); yaz(C[0], C[1], z, R, I); yaz(A[0], A[1], z, R, I); }));
      const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(poz, 3)); g.setAttribute('color', new T.Float32BufferAttribute(renk, 3)); g.setAttribute('ic', new T.Float32BufferAttribute(ic, 1)); g.computeVertexNormals();
      return { g, mx: mx - HARF[h].en / 2, my };
    });
  }

  // ── Parçacıklar: toz, mürekkep, kıvılcım ──
  const NP = 520, pp = Array.from({ length: NP }, () => ({ o: 0 })), pg = new T.BufferGeometry();
  const aP = new Float32Array(NP * 3), aR = new Float32Array(NP * 3), aB = new Float32Array(NP * 2); let pi = 0;
  pg.setAttribute('position', new T.BufferAttribute(aP, 3)); pg.setAttribute('renk', new T.BufferAttribute(aR, 3)); pg.setAttribute('b', new T.BufferAttribute(aB, 2));
  const pU = { o: { value: 1 } };
  const zerre = new T.Points(pg, new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: pU,
    vertexShader: 'attribute vec3 renk; attribute vec2 b; varying vec3 c; varying float a; uniform float o; void main(){ c=renk; a=b.y; vec4 m=modelViewMatrix*vec4(position,1.); gl_PointSize=b.x*o/-m.z; gl_Position=projectionMatrix*m; }',
    fragmentShader: 'varying vec3 c; varying float a; void main(){ float d=length(gl_PointCoord-.5); gl_FragColor=vec4(c,a*smoothstep(.5,.32,d));\n#include <colorspace_fragment>\n}' }));
  zerre.frustumCulled = false; s.add(zerre);
  function sac(x, y, z, renk, n, tur) {
    const c = new T.Color(renk); if (az) n = Math.ceil(n / 3);
    for (let i = 0; i < n; i++) { const q = pp[pi = (pi + 1) % NP], a = rnd(0, 6.28), v = tur === 'toz' ? rnd(.3, 1.6) : rnd(1.5, 6.5);
      Object.assign(q, { x: x + rnd(-.2, .2), y: y + rnd(-.1, .2), z: z + rnd(-.1, .2), vx: Math.cos(a) * v, vy: tur === 'toz' ? rnd(.1, 1) : rnd(1.5, 6.5), vz: tur === 'toz' ? rnd(-.5, .9) : rnd(-1.5, 3.5), g: tur === 'toz' ? -.25 : 14, o: 1, h: tur === 'toz' ? rnd(1, 1.9) : rnd(1.1, 2.4), b: tur === 'toz' ? rnd(.35, .85) : rnd(.07, .2), tur, r: c.r, gr: c.g, bl: c.b }); }
  }
  // Zeminde mürekkep lekeleri
  const lekeD = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'); g.fillStyle = '#fff'; g.beginPath(); g.arc(64, 64, 26, 0, 7); g.fill(); for (let i = 0; i < 15; i++) { const a = i / 15 * 6.28 + rnd(-.15, .15), R = rnd(26, 52); g.beginPath(); g.arc(64 + Math.cos(a) * R, 64 + Math.sin(a) * R, rnd(2, 8), 0, 7); g.fill(); g.lineWidth = rnd(2, 7); g.strokeStyle = '#fff'; g.beginPath(); g.moveTo(64, 64); g.lineTo(64 + Math.cos(a) * R, 64 + Math.sin(a) * R); g.stroke(); } return new T.CanvasTexture(c); })();
  const lekeler = Array.from({ length: 22 }, () => { const m = new T.Mesh(new T.PlaneGeometry(1, 1), new T.MeshBasicMaterial({ map: lekeD, transparent: true, opacity: 0, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 })); m.rotation.x = -Math.PI / 2; m.position.y = .012; s.add(m); return m; }); let li = 0;
  const halka = new T.Mesh(new T.RingGeometry(.93, 1, 64), new T.MeshBasicMaterial({ color: '#ffd489', transparent: true, opacity: 0, depthWrite: false, side: T.DoubleSide })); halka.rotation.x = -Math.PI / 2; halka.position.set(0, .03, -1); s.add(halka); let halkaT = 1;

  // ── Mürekkep oku: tuştan harfe ──
  const okG = (() => { const u = new T.ConeGeometry(.15, .5, 10); u.translate(0, .25, 0); const k = new T.ConeGeometry(.15, 1.9, 10, 1, true); k.rotateX(Math.PI); k.translate(0, -.95, 0); return mergeGeometries([u, k]); })();
  const oklar = Array.from({ length: 10 }, () => { const m = new T.Mesh(okG, new T.MeshBasicMaterial({ transparent: true, toneMapped: false })); m.visible = false; s.add(m); return { m, t: 1 }; });

  // ── Kelime ──
  const HZ = -2.1; let kelime = null, sarsinti = 0, serbest = [], eskiler = [], W = 10, portre = false, geriler = [];
  const v1 = new T.Vector3(), v2 = new T.Vector3();
  function kelimeKoy(h, al) {
    const bosluk = .09, ens = [...h].map(c => HARF[c].en), top = ens.reduce((a, b) => a + b, 0) + bosluk * (h.length - 1);
    const o = Math.min(portre ? 3 : 2.75, W / top), g = new T.Group(); let x = -top / 2;
    const harfler = [...h].map((c, i) => { const m = new T.Mesh(butun(c), tas); m.castShadow = m.receiveShadow = true; m.position.x = x + ens[i] / 2; m.rotation.y = rnd(-.05, .05); x += ens[i] + bosluk; g.add(m); return { c, m, parcalar: null, durum: 0 }; });
    g.scale.setScalar(o); g.position.set(0, -3.4, HZ); s.add(g); kelime = { g, harfler, al, o, t: 0, yuk: .3 * o };
  }
  const konum = (i, hedef) => { const k = kelime.harfler[i]; return hedef.set(k.m.position.x * kelime.o, kelime.yuk + .5 * kelime.o, HZ); };
  function kir(kl, i, renk, son) { // harfi parçala
    const hr = kl.harfler[i]; if (hr.durum) return; hr.durum = 1; hr.m.visible = false;
    const px = hr.m.position.x * kl.o, py = kl.yuk;
    if (kl.al) { const a = new T.Mesh(butun(hr.c), altin.clone()); a.position.copy(hr.m.position); a.rotation.copy(hr.m.rotation); a.scale.setScalar(.96); a.castShadow = true; kl.g.add(a); hr.altin = a; hr.at = 0; }
    for (const p of parca(hr.c)) {
      const m = new T.Mesh(p.g, kirik); m.scale.setScalar(kl.o); if (kl.al) m.scale.z *= .35; m.position.set(px + p.mx * kl.o, py + p.my * kl.o, HZ + (kl.al ? .28 * kl.o : 0)); m.castShadow = true; s.add(m);
      const dur = !kl.al && !son && p.my < .42, q = { m, dur, yer: .1 * kl.o, omur: rnd(2.2, 3.6), vx: 0, vy: 0, vz: 0, wx: 0, wy: 0, wz: 0 };
      if (dur) { m.rotation.set(rnd(-.1, .1), rnd(-.16, .16), rnd(-.09, .09)); m.position.x += rnd(-.05, .05); m.position.z += rnd(-.1, .02); } else itele(q, px, kl.al ? 1 : 0, kl.al ? .6 : 1);
      serbest.push(q);
      (hr.parcalar ??= []).push(q);
    }
    sac(px, py + .5 * kl.o, HZ + .5, kl.al ? '#ffd56b' : renk, kl.al ? 16 : 13, 'ince'); sac(px, py + .2, HZ + .3, '#efe4cc', 5, 'toz');
    if (!kl.al) { const l = lekeler[li = (li + 1) % lekeler.length]; l.position.x = px + rnd(-.5, .5); l.position.z = HZ + rnd(.7, 2); l.scale.setScalar(rnd(.7, 1.5)); l.rotation.z = rnd(0, 6); l.material.color.set(renk); l.material.opacity = .85; }
    parla.color.set(kl.al ? '#ffc14d' : renk); parla.position.set(px, 1.2, HZ + 1.6); parla.intensity = 26; sarsinti = Math.max(sarsinti, .07);
  }
  function itele(q, mx, one, k) { const dx = q.m.position.x - mx; q.dur = false; q.vx = (dx * 5 + rnd(-1.8, 1.8)) * k; q.vy = rnd(1.5, 6.5) * k; q.vz = (one ? rnd(1, 4.5) : rnd(-7.5, 1.5)) * k; q.wx = rnd(-8, 8) * k; q.wy = rnd(-6, 6) * k; q.wz = rnd(-8, 8) * k; }
  function bitir() {
    const kl = kelime; if (!kl) return; kl.bitti = true; kl.bt = 0; eskiler.push(kl); kelime = null;
    if (!kl.al) { for (const h of kl.harfler) for (const q of h.parcalar || []) if (q.dur) itele(q, rnd(-1, 1), 0, 1.25); for (let i = 0; i < 5; i++) sac(rnd(-W / 2.4, W / 2.4), .3, HZ + .5, '#efe4cc', 5, 'toz'); sarsinti = .2; halka.material.color.set('#ffd489'); }
    else { for (let i = 0; i < 4; i++) sac(rnd(-W / 3, W / 3), 1.5, HZ + .3, '#ffd56b', 14, 'ince'); halka.material.color.set('#ffc14d'); sarsinti = .05; }
    halkaT = 0;
  }
  const isler = []; // zamanlı işler: {t, f}
  const api = {
    tuslar, kelimeKoy, get kelime() { return kelime; },
    at(h, i, sonMu) { // doğru tuş: ok çıkar, varınca kırılır
      const t = tuslar[h], renk = MUREKKEP[TUSLAR[h].parmak], kl = kelime; t.bas = 1; t.isi = 1; t.zipla = 1;
      const ok = oklar.find(o => o.t >= 1) || oklar[0]; t.k.getWorldPosition(v1); konum(i, v2);
      ok.a = v1.clone(); ok.b = v2.clone(); ok.b.y = Math.max(ok.b.y, .6); ok.t = 0; ok.m.visible = true; ok.m.material.color.set(renk); ok.m.material.opacity = .95; sac(v1.x, v1.y + .3, v1.z, renk, 4, 'ince');
      isler.push({ t: .1, f: () => { kir(kl, i, renk, sonMu); ayar.carpti?.(i, kl.al); if (sonMu) ayar.yikildi?.(kl.al); } });
      if (sonMu) isler.push({ t: .11, f: () => { const sak = kelime; kelime = kl; bitir(); kelime = sak === kl ? null : sak; } });
    },
    bitir, bosluk() { const t = tuslar[' ']; t.bas = 1; t.isi = 1; },
    yanlis(h) { const t = tuslar[h]; if (t) { t.bas = 1; t.yan = 1; } },
    sonraki(h) { api.hedef = h; }, hedef: null,
    temizle() { isler.length = 0; if (kelime) { s.remove(kelime.g); kelime = null; } for (const e of eskiler) s.remove(e.g); eskiler = []; for (const q of serbest) s.remove(q.m); serbest = []; },
    seri(n) { api.pH = sinir(n / 110); }, pH: 0, p: 0, klavyeGoster: true, kalemGoster: true,
    tusBul(x, y) { const k = tuval.getBoundingClientRect(); isin.setFromCamera({ x: (x - k.left) / k.width * 2 - 1, y: -(y - k.top) / k.height * 2 + 1 }, kam); const c = isin.intersectObjects(Object.values(tuslar).map(t => t.kapak), false)[0]; return c?.object.userData.harf; },
    boyut, adim, kam, sahne: s, cizici: r,
  };
  const isin = new T.Raycaster();

  let bakK = 1, bakY = 1.3, kamZ = 13, kamY = 5;
  function boyut(w, h) {
    r.setSize(w, h, false); kam.aspect = w / h; portre = w / h < .95; const genis = 12.9;
    kam.fov = portre ? 50 : 43; const yari = Math.tan(kam.fov * Math.PI / 360), gz = genis / 2 / (yari * kam.aspect), dz = Math.max(portre ? 0 : 8.9, gz);
    kamZ = 5.6 + dz; kamY = portre ? 6.2 + dz * .18 : 4.9; if (!portre && kam.aspect < 1.45) kamY += (1.45 - kam.aspect) * 4;
    const egim = Math.atan((kamY - .1) / (kamZ - 7.1)), bak = y => kamY - Math.tan(egim - Math.atan(y * yari)) * kamZ;
    const dar = kam.aspect < .62; bakY = bak(dar ? .5 : portre ? .8 : .93); bakK = bak(portre ? .95 : 1.3) - bakY;
    W = portre ? 12 : Math.min(15, 11.4 * Math.max(1, kam.aspect / 1.3)); kam.updateProjectionMatrix(); pU.o.value = h * r.getPixelRatio() / (2 * yari) ;
  }

  let zaman = 0, yavas = 0, kapK = 1;
  function adim(dt) {
    zaman += dt; dt = Math.min(dt, .05);
    for (let i = isler.length - 1; i >= 0; i--) if ((isler[i].t -= dt) <= 0) { const [j] = isler.splice(i, 1); (api.sira ??= []).push(j); }
    if (api.sira?.length) { const q = api.sira.reverse(); api.sira = null; q.forEach(j => j.f()); }
    // seher
    api.p += (api.pH - api.p) * Math.min(1, dt * (api.pH > api.p ? 1.1 : .5)); const p = api.p; gokU.p.value = p; gokU.z.value = zaman;
    const k3 = (a, b, c) => (p < .5 ? new T.Color(a).lerp(new T.Color(b), p * 2) : new T.Color(b).lerp(new T.Color(c), p * 2 - 1));
    u1.material.color.copy(k3('#1a2a63', '#4d2858', '#4c6c96')); u2.material.color.copy(k3('#0a1338', '#26153d', '#1d3762')); s.fog.color.copy(k3('#0e1a45', '#4a2850', '#58759d'));
    gunes.color.copy(k3('#fff1dc', '#ffdcc2', '#fff0d2')); gunes.intensity = karis(2.7, 3.2, p); ortam.intensity = karis(.95, 1.5, p); arka.color.copy(k3('#7f8dff', '#ff8a5c', '#ffd08a')); arka.intensity = karis(1.6, 2.6, p); pencere.material.opacity = 1 - sinir(p * 1.7);
    zeminM.emissiveIntensity = karis(.03, .42, p) + parla.intensity * .004; parla.intensity *= Math.exp(-dt * 9);
    // tuşlar
    for (const h in tuslar) { const t = tuslar[h]; t.bas = Math.max(0, t.bas - dt * 9); t.isi = Math.max(0, t.isi - dt * 3.2); t.yan = Math.max(0, (t.yan || 0) - dt * 5);
      const hdf = api.hedef === h && api.kalemGoster ? .42 + .2 * Math.sin(zaman * 6) : 0; t.k.position.y = .12 - .13 * Math.sin(Math.min(1, t.bas) * Math.PI * .5); t.k.position.x = t.x + (t.yan ? Math.sin(t.yan * 26) * .035 : 0); t.m.emissiveIntensity = Math.max(t.isi * 1.25, hdf); }
    // kalemler
    const hk = api.hedef && TUSLAR[api.hedef].k;
    for (const k in kalemler) { const g = kalemler[k], u = g.userData, et = k === hk; let x = u.ex, z = u.ez, y = .46; if (et) { const t = tuslar[api.hedef]; x = t.x + (api.hedef === ' ' ? .9 : 0); z = t.z + .36; y = .4 + .05 * Math.sin(zaman * 6) - .1 * t.bas; }
      const a = Math.min(1, dt * 16); g.position.x += (x - g.position.x) * a; g.position.y += (y - g.position.y) * a; g.position.z += (z - g.position.z) * a; g.rotation.x = -.1; g.rotation.y = (g.position.x - u.ex) * -.16 + (k[0] === 'l' ? -.07 : .07); const op = api.kalemGoster ? (et ? 1 : .34) : 0; u.m.opacity += (op - u.m.opacity) * a; u.m.emissiveIntensity = et ? .75 : .12; g.visible = u.m.opacity > .02; }
    // oklar
    for (const o of oklar) if (o.t < 1) { o.t += dt / .1; const t = Math.min(1, o.t); o.m.position.lerpVectors(o.a, o.b, t); o.m.position.y += Math.sin(t * Math.PI) * .9; v1.copy(o.b).sub(o.a); v1.y += Math.cos(t * Math.PI) * 2.6; o.m.quaternion.setFromUnitVectors(v2.set(0, 1, 0), v1.normalize()); o.m.scale.set(1, .5 + t, 1); if (o.t >= 1) o.m.visible = false; }
    // kelime yükselişi
    if (kelime) { kelime.t = Math.min(1, kelime.t + dt / (az ? .01 : .3)); kelime.g.position.y = karis(-3.2, kelime.yuk, geri(kelime.t)); }
    for (let i = eskiler.length - 1; i >= 0; i--) { const e = eskiler[i]; e.bt += dt; if (e.al) { const t = sinir((e.bt - .25) / .7); e.g.position.y = e.yuk + t * t * 3.6; e.g.position.z = HZ - t * 2.5; for (const h of e.harfler) if (h.altin) h.altin.material.opacity = 1 - sinir((t - .35) / .65); if (t >= 1) { s.remove(e.g); eskiler.splice(i, 1); } } else if (e.bt > .1) { s.remove(e.g); eskiler.splice(i, 1); } }
    for (const kl of [kelime, ...eskiler]) if (kl) for (const h of kl.harfler) if (h.altin && h.at < 1) { h.at = Math.min(1, h.at + dt * 5); h.altin.scale.setScalar(.96 + .16 * Math.sin(h.at * Math.PI)); h.altin.material.emissiveIntensity = .8 + 1.4 * (1 - h.at); }
    kor.value = 1.1 + .25 * Math.sin(zaman * 5);
    // parçalar
    for (let i = serbest.length - 1; i >= 0; i--) { const q = serbest[i], m = q.m; if (q.dur) continue; q.omur -= dt; q.vy -= 17 * dt; m.position.x += q.vx * dt; m.position.y += q.vy * dt; m.position.z += q.vz * dt;
      if (m.position.y < q.yer && q.vy < 0) { m.position.y = q.yer; q.vy *= -.34; q.vx *= .62; q.vz *= .62; q.wx *= .55; q.wy *= .55; q.wz *= .55; if (Math.abs(q.vy) < .5) q.vy = 0; }
      if (m.position.z > 2.1 && m.position.y < 1.3) { m.position.z = 2.1; q.vz *= -.3; }
      m.rotation.x += q.wx * dt; m.rotation.y += q.wy * dt; m.rotation.z += q.wz * dt; if (q.omur < .4) m.scale.multiplyScalar(Math.max(.01, 1 - dt * 7)); if (q.omur <= 0) { s.remove(m); serbest.splice(i, 1); } }
    if (serbest.length > 190) for (const q of serbest) if (!q.dur && q.omur > .5) { q.omur = .5; if (--yavas < 0) { yavas = 6; break; } }
    for (const l of lekeler) if (l.material.opacity > 0) l.material.opacity = Math.max(0, l.material.opacity - dt * .11);
    // zerreler
    for (let i = 0; i < NP; i++) { const q = pp[i]; if (q.o > 0) { q.o -= dt * q.h; q.vy -= q.g * dt; if (q.tur === 'toz') { q.vx *= 1 - dt * 2.5; q.vz *= 1 - dt * 2.5; } q.x += q.vx * dt; q.y += q.vy * dt; q.z += q.vz * dt; if (q.y < .04 && q.tur !== 'toz') { q.y = .04; q.vy *= -.3; q.vx *= .6; } aP[i * 3] = q.x; aP[i * 3 + 1] = q.y; aP[i * 3 + 2] = q.z; aR[i * 3] = q.r; aR[i * 3 + 1] = q.gr; aR[i * 3 + 2] = q.bl; aB[i * 2] = q.tur === 'toz' ? q.b * (1.7 - q.o) : q.b; aB[i * 2 + 1] = q.tur === 'toz' ? q.o * .6 : sinir(q.o * 2); } else aB[i * 2 + 1] = 0; }
    pg.attributes.position.needsUpdate = pg.attributes.renk.needsUpdate = pg.attributes.b.needsUpdate = true;
    if (halkaT < 1) { halkaT = Math.min(1, halkaT + dt * 1.9); halka.scale.setScalar(1 + halkaT * 9); halka.material.opacity = (1 - halkaT) * .8; }
    // kamera
    sarsinti *= Math.exp(-dt * 8); const q = az ? 0 : sarsinti, sal = az ? 0 : 1; kam.position.set(Math.sin(zaman * .22) * .28 * sal + rnd(-q, q), kamY + Math.sin(zaman * .31) * .1 * sal + rnd(-q, q), kamZ); kapK += ((api.kapakta ? 1 : 0) - kapK) * Math.min(1, dt * 4); kam.lookAt(0, bakY + kapK * bakK, 0);
    if (!api.cizme) r.render(s, kam);
  }
  // Cihaz yetişemiyorsa çözünürlüğü kendiliğinden düşür
  let olc = 0, say = 0;
  api.hizOlc = (dt, w, h) => {
    olc += dt; if (++say < 50) return; const f = say / olc; olc = say = 0; if (f >= 42) return;
    if (oran > 1) { oran = Math.max(1, oran * .8); r.setPixelRatio(oran); boyut(w, h); }
    else if (gunes.castShadow && f < 34) gunes.castShadow = false;
    else if (oran > .7 && f < 30) { oran = .7; r.setPixelRatio(oran); boyut(w, h); }
  };
  return api;
}
