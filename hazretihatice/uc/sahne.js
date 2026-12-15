// Hazreti Hatice · Okuma Atlası — 3B arazi sahnesi (kâğıt ve mürekkep üslûbu)
// Arazi: AWS terrarium yükseltileri; kıyı: Natural Earth. Yerler ve yollar temsilîdir.
import * as THREE from './three.module.min.js';
THREE.ColorManagement.enabled = false;   // gölgelendiriciye verilen renkler sayfadaki renklerle aynı kalsın

const RAD = Math.PI / 180;
const kis = (x, a, b) => Math.min(b, Math.max(a, x));
const ara = (a, b, t) => a + (b - a) * t;
const kolay = u => (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2);
const azHareket = matchMedia('(prefers-reduced-motion: reduce)').matches;
const EM = 2.1, EB = 18;   // Mekke yakın planı ve bölge için yükselti abartısı

export async function kur({ tuval, katman, onYerSec, ustPay = () => 0 }) {
  const A = await fetch(new URL('arazi.json', import.meta.url)).then(r => r.json());
  const C = A.C, [MX0, MY0] = A.merkez;
  const dunya = (lon, lat) => {
    const mx = (lon + 180) / 360, my = (1 - Math.asinh(Math.tan(lat * RAD)) / Math.PI) / 2;
    return [(mx - MX0) * C, (my - MY0) * C];
  };

  // ---------- çizici ----------
  let cizici;
  try { cizici = new THREE.WebGLRenderer({ canvas: tuval, antialias: true, powerPreference: 'high-performance' }); }
  catch (e) { return null; }
  const dar = () => innerWidth < 760;
  cizici.setPixelRatio(Math.min(devicePixelRatio, dar() ? 1.75 : 2));
  const KAGIT = new THREE.Color('#efe8d8');
  cizici.setClearColor(KAGIT);
  const sahne = new THREE.Scene();
  const kamera = new THREE.PerspectiveCamera(34, 1, 0.05, 20000);

  // ---------- dokular ----------
  const yukleyici = new THREE.TextureLoader();
  const doku = ad => new Promise((ok, red) => yukleyici.load(new URL(ad + '.webp', import.meta.url).href, t => {
    t.colorSpace = THREE.NoColorSpace; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter;
    t.magFilter = THREE.LinearFilter; t.anisotropy = Math.min(8, cizici.capabilities.getMaxAnisotropy());
    t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; ok(t);
  }, undefined, red));
  const [TB, TM] = await Promise.all([doku(dar() ? 'bolge_k' : 'bolge'), doku('mekke')]);   // telefonda yarı boyutlu doku

  // JS tarafında yükseklik okumak için pikseller
  function pikseller(t) {
    const im = t.image, c = document.createElement('canvas'); c.width = im.width; c.height = im.height;
    const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0);
    return { w: c.width, h: c.height, d: x.getImageData(0, 0, c.width, c.height).data };
  }
  const PB = pikseller(TB), PM = pikseller(TM);
  function ornek(P, B, x, z) {
    const u = (x - B.x0) / (B.x1 - B.x0), v = (z - B.z0) / (B.z1 - B.z0);
    if (u < 0 || u > 1 || v < 0 || v > 1) return null;
    const px = kis(u * P.w - .5, 0, P.w - 1), py = kis(v * P.h - .5, 0, P.h - 1);
    const i0 = Math.floor(px), j0 = Math.floor(py), i1 = Math.min(i0 + 1, P.w - 1), j1 = Math.min(j0 + 1, P.h - 1), fx = px - i0, fy = py - j0;
    const r = (i, j) => P.d[(j * P.w + i) * 4] / 255, a = (i, j) => P.d[(j * P.w + i) * 4 + 3] / 255;
    const R = ara(ara(r(i0, j0), r(i1, j0), fx), ara(r(i0, j1), r(i1, j1), fx), fy);
    const AL = ara(ara(a(i0, j0), a(i1, j0), fx), ara(a(i0, j1), a(i1, j1), fx), fy);
    if (B.h0 != null) return (B.h0 + R * (B.hm - B.h0)) / 1000;
    return AL > .5 ? R * R * B.hm / 1000 : 0;   // km
  }

  // ---------- paylaşılan değerler ----------
  const U = {
    uE: { value: 18 }, uGor: { value: 0 },
    uKagit: { value: KAGIT }, uSis: { value: new THREE.Color('#ece4d2') },
    uSisYakin: { value: 800 }, uSisUzak: { value: 4000 },
  };
  const yerYuk = (x, z) => {
    let h = null;
    if (U.uGor.value > .5) h = ornek(PM, A.mekke, x, z);
    if (h === null) h = ornek(PB, A.bolge, x, z) ?? 0;
    return h * U.uE.value;
  };

  // ---------- arazi gölgelendiricisi ----------
  const ARAZI_VS = /* glsl */`
    uniform sampler2D uTex; uniform float uHm; uniform float uH0; uniform float uE; uniform float uKaldir; uniform float uKenar;
    varying vec2 vUv; varying vec3 vW;
    void main(){
      vUv = uv;
      vec4 t = textureLod(uTex, uv, 0.0);
      float kara = smoothstep(0.42, 0.58, t.a);
      float h = (uH0 >= 0.0 ? uH0 + t.r * (uHm - uH0) : t.r * t.r * uHm) * 0.001 * kara;
      if (uKenar > 0.0) { vec2 e = min(uv, 1.0 - uv); h *= smoothstep(0.0, uKenar * 0.8, min(e.x, e.y)); }
      vec3 p = vec3(position.x, h * uE + uKaldir, position.z);
      vW = p;
      gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
    }`;
  const ARAZI_FS = /* glsl */`
    uniform sampler2D uTex; uniform float uHm; uniform float uH0; uniform float uSmax; uniform float uE; uniform float uNk;
    uniform float uKont; uniform float uSeffaf; uniform float uKenar;
    uniform vec3 uKagit; uniform vec3 uSis; uniform float uSisYakin; uniform float uSisUzak;
    varying vec2 vUv; varying vec3 vW;
    float karma(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    vec2 coz(vec2 g){ vec2 s = (g - 0.5) * 2.0; return sign(s) * s * s * uSmax; }
    void main(){
      vec4 t = texture2D(uTex, vUv);
      float fa = max(fwidth(t.a), 1e-4);
      float kara = smoothstep(0.5 - fa, 0.5 + fa, t.a);
      float hm = uH0 >= 0.0 ? uH0 + t.r * (uHm - uH0) : t.r * t.r * uHm;
      vec2 s = coz(t.gb);
      vec3 n = normalize(vec3(-s.x * uE * uNk, 1.0, -s.y * uE * uNk));
      vec3 L = normalize(vec3(-0.75, 0.95, -0.55));
      float fark = dot(n, L) - L.y;
      float koyu = clamp(-fark * 1.5, 0.0, 0.82);
      float acik = clamp(fark * 1.4, 0.0, 0.5);

      // kara: kâğıt + mürekkep gölge
      vec3 alcak = vec3(0.905, 0.855, 0.760), yuksek = vec3(0.955, 0.935, 0.890);
      vec3 taban = mix(alcak, yuksek, smoothstep(150.0, 2200.0, hm));
      vec3 murekkep = vec3(0.19, 0.155, 0.12);
      vec3 kr = mix(taban, murekkep, koyu * 0.8);
      kr = mix(kr, vec3(1.0, 0.99, 0.965), acik * 0.55);
      // eş yükselti çizgileri
      vec4 tz = texture2D(uTex, vUv, 1.6);
      float hz = uH0 >= 0.0 ? uH0 + tz.r * (uHm - uH0) : tz.r * tz.r * uHm;
      float q = hz / uKont, fq = fwidth(q);
      float cz = 1.0 - smoothstep(0.0, fq * 1.25, abs(fract(q - 0.5) - 0.5));
      float ana = step(fract((floor(q + 0.5)) / 4.0), 0.01);
      float yogun = (1.0 - smoothstep(0.18, 0.45, fq)) * smoothstep(0.012, 0.05, length(s));
      kr = mix(kr, murekkep, cz * yogun * mix(0.22, 0.48, ana) * smoothstep(10.0, 60.0, hm));

      // deniz: serin kâğıt, kıyı tarama çizgileri
      float derin = smoothstep(0.0, 2600.0, hm);
      vec3 dz = mix(vec3(0.895, 0.895, 0.860), vec3(0.80, 0.815, 0.80), derin);
      float pk = (0.5 - t.a) * 32.0;
      float qq = pk / 2.7, fqq = fwidth(qq);
      float dalga = 1.0 - smoothstep(0.07, 0.07 + fqq * 1.3, abs(fract(qq) - 0.5));
      dalga *= (1.0 - smoothstep(3.0, 13.0, pk)) * (1.0 - smoothstep(0.35, 0.8, fqq)) * step(0.4, pk);
      dz = mix(dz, murekkep, dalga * 0.32);

      vec3 renk = mix(dz, kr, kara);
      float kiyi = 1.0 - smoothstep(0.0, fa * 1.6, abs(t.a - 0.5));
      renk = mix(renk, murekkep, kiyi * 0.78 * (1.0 - smoothstep(0.08, 0.2, fa)));

      float d = length(vW - cameraPosition);
      renk = mix(renk, uSis, smoothstep(uSisYakin, uSisUzak, d));
      renk += (karma(gl_FragCoord.xy) - 0.5) * 0.028;
      float kenar = 1.0;
      if (uKenar > 0.0) { vec2 e = min(vUv, 1.0 - vUv); kenar = smoothstep(0.0, uKenar, min(e.x, e.y)); }
      if (uSeffaf > 0.999 && uKenar > 0.0) { renk = mix(uKagit, renk, kenar * kenar); kenar = 1.0; }
      gl_FragColor = vec4(renk, uSeffaf * kenar);
    }`;

  function arazi(T, B, nx, nz, ek) {
    const g = new THREE.PlaneGeometry(B.x1 - B.x0, B.z1 - B.z0, nx, nz);
    g.rotateX(-Math.PI / 2); g.translate((B.x0 + B.x1) / 2, 0, (B.z0 + B.z1) / 2);
    const m = new THREE.ShaderMaterial({
      vertexShader: ARAZI_VS, fragmentShader: ARAZI_FS, extensions: { derivatives: true },
      uniforms: Object.assign({ uTex: { value: T }, uHm: { value: B.hm }, uH0: { value: B.h0 ?? -1 }, uSmax: { value: B.smax }, uKaldir: { value: 0 } }, U, ek),
    });
    const mesh = new THREE.Mesh(g, m); mesh.frustumCulled = false; sahne.add(mesh); return mesh;
  }
  const kucuk = dar();
  const bolgeM = arazi(TB, A.bolge, kucuk ? 360 : 560, kucuk ? 540 : 840,
    { uNk: { value: 1.25 }, uKont: { value: 250 }, uSeffaf: { value: 1 }, uKenar: { value: 0.22 } });
  const mekkeM = arazi(TM, A.mekke, kucuk ? 360 : 520, kucuk ? 430 : 620,
    { uNk: { value: 1.05 }, uKont: { value: 40 }, uSeffaf: { value: 0 }, uKenar: { value: 0.09 }, uE: U.uE });
  mekkeM.material.transparent = true; mekkeM.renderOrder = 2;
  mekkeM.material.polygonOffset = true; mekkeM.material.polygonOffsetFactor = -2; mekkeM.material.polygonOffsetUnits = -4;
  mekkeM.visible = false;

  // ---------- yollar (araziye oturan şerit) ----------
  const YOL_VS = /* glsl */`
    uniform sampler2D uTB; uniform sampler2D uTM; uniform vec4 uBB; uniform vec4 uBM; uniform float uHB; uniform float uHM; uniform float uH0M;
    uniform float uE; uniform float uGor; uniform float uGen;
    attribute float aS; attribute float aYan; attribute vec2 aNor;
    varying float vS; varying float vYan;
    float yk(sampler2D t, vec4 b, float hm, float h0, vec2 p){
      vec2 uv = vec2((p.x - b.x) / (b.y - b.x), 1.0 - (p.y - b.z) / (b.w - b.z));
      vec4 c = textureLod(t, uv, 1.0);
      if (h0 >= 0.0) return (h0 + c.r * (hm - h0)) * 0.001;
      return c.r * c.r * hm * 0.001 * smoothstep(0.42, 0.58, c.a);
    }
    void main(){
      vec2 p = position.xz;
      float h = yk(uTB, uBB, uHB, -1.0, p);
      vec2 um = vec2((p.x - uBM.x) / (uBM.y - uBM.x), (p.y - uBM.z) / (uBM.w - uBM.z));
      if (uGor > 0.5 && um.x > 0.0 && um.x < 1.0 && um.y > 0.0 && um.y < 1.0) h = yk(uTM, uBM, uHM, uH0M, p);
      vec2 q = p + aNor * aYan * uGen;
      vS = aS; vYan = aYan;
      gl_Position = projectionMatrix * viewMatrix * vec4(q.x, h * uE + uGen * 0.9, q.y, 1.0);
    }`;
  const YOL_FS = /* glsl */`
    uniform vec3 uRenk; uniform float uIlerle; uniform float uKesik; uniform float uBoy; uniform float uSeffaf;
    varying float vS; varying float vYan;
    void main(){
      if (vS > uIlerle) discard;
      float a = 1.0 - smoothstep(0.55, 1.0, abs(vYan));
      if (uKesik > 0.0) { float f = fract(vS * uBoy / uKesik); a *= 1.0 - smoothstep(0.52, 0.6, f); }
      gl_FragColor = vec4(uRenk, a * uSeffaf);
    }`;
  const yollar = {};
  function yolKur(ad, noktalar, { mekke = false, kesik = 0, renk = '#8e2a1c' } = {}) {
    // eğri: Catmull-Rom ile yumuşat, sık örnekle
    const P = noktalar.map(([lo, la]) => { const [x, z] = dunya(lo, la); return new THREE.Vector3(x, 0, z); });
    const egri = new THREE.CatmullRomCurve3(P, false, 'centripetal');
    const boy = egri.getLength(), n = Math.max(40, Math.min(1400, Math.round(boy / (mekke ? 0.02 : 1.5))));
    const pts = egri.getSpacedPoints(n);
    const pos = [], aS = [], aYan = [], aNor = [], idx = [];
    for (let i = 0; i <= n; i++) {
      const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n, i + 1)];
      let dx = b.x - a.x, dz = b.z - a.z; const L = Math.hypot(dx, dz) || 1; dx /= L; dz /= L;
      for (const y of [-1, 1]) { pos.push(pts[i].x, 0, pts[i].z); aS.push(i / n); aYan.push(y); aNor.push(-dz, dx); }
      if (i < n) { const k = i * 2; idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('aS', new THREE.Float32BufferAttribute(aS, 1));
    g.setAttribute('aYan', new THREE.Float32BufferAttribute(aYan, 1));
    g.setAttribute('aNor', new THREE.Float32BufferAttribute(aNor, 2));
    g.setIndex(idx);
    const B = A.bolge, M = A.mekke;
    const m = new THREE.ShaderMaterial({
      vertexShader: YOL_VS, fragmentShader: YOL_FS, transparent: true, depthWrite: false, depthTest: false,
      uniforms: {
        uTB: { value: TB }, uTM: { value: TM }, uHB: { value: B.hm }, uHM: { value: M.hm }, uH0M: { value: M.h0 ?? -1 },
        uBB: { value: new THREE.Vector4(B.x0, B.x1, B.z0, B.z1) }, uBM: { value: new THREE.Vector4(M.x0, M.x1, M.z0, M.z1) },
        uE: U.uE, uGor: U.uGor, uGen: { value: 1 }, uRenk: { value: new THREE.Color(renk) },
        uIlerle: { value: 0 }, uKesik: { value: kesik }, uBoy: { value: boy }, uSeffaf: { value: 0 },
      },
    });
    const mesh = new THREE.Mesh(g, m); mesh.frustumCulled = false; mesh.renderOrder = 5; mesh.visible = false; sahne.add(mesh);
    yollar[ad] = { mesh, m, mekke, hedef: 0, simdi: 0, gor: 0, gorHedef: 0 };
  }

  // ---------- etiketler (HTML) ----------
  const etiketler = [];
  function etiket(o) {
    const [x, z] = dunya(o.lon, o.lat);
    const el = document.createElement(o.tur === 'bolge' || o.tur === 'deniz' ? 'div' : 'button');
    el.className = 'et et-' + o.tur + (o.yon === 'sol' ? ' sol' : '');
    if (o.tur === 'bolge' || o.tur === 'deniz') el.innerHTML = `<span class="et-ad">${o.ad}</span>`;
    else {
      el.type = 'button';
      el.innerHTML = `<i class="et-nokta"></i><span class="et-yazi"><span class="et-ad">${o.ad}</span>${o.sayfa ? `<span class="et-s">s. ${o.sayfa}</span>` : ''}</span>`;
      el.addEventListener('click', () => o.durak && onYerSec && onYerSec(o.durak));
      el.setAttribute('aria-label', o.ad);
    }
    el.tabIndex = -1;
    katman.append(el);
    const kayit = { ...o, x, z, el, gor: 0, secili: false };
    etiketler.push(kayit); return kayit;
  }

  // ---------- kamera ----------
  // kare: {lon, lat, d (km), egim (derece, ufuktan), yon (derece; 0 = kuzeye bakış), E, mekke: 0/1}
  const simdi = { x: 0, z: 0, d: 2600, egim: 55, yon: 0, E: 18, gor: 0 };
  let ucus = null, kip = 'bolge', serbest = false, kirli = true;
  function kareCoz(k) {
    const [x, z] = dunya(k.lon, k.lat);
    return { x, z, d: k.d, egim: k.egim, yon: k.yon ?? 0, E: k.E ?? (k.mekke ? EM : EB), gor: k.mekke ? 1 : 0 };
  }
  function git(k, { sure } = {}) {
    const B = kareCoz(k);
    const A0 = { ...simdi };
    let dy = B.yon - A0.yon; dy = ((dy + 540) % 360) - 180; B.yon = A0.yon + dy;
    const mesafe = Math.hypot(B.x - A0.x, B.z - A0.z);
    const ust = Math.max(A0.d, B.d), tepe = kis(mesafe * 1.15, ust, 3400);
    const T = azHareket ? 0 : (sure ?? kis(1.4 + Math.log10(1 + mesafe) * 0.7 + Math.abs(Math.log(B.d / A0.d)) * 0.12, 1.6, 4.2));
    ucus = { A: A0, B, tepe, t0: performance.now(), T: T * 1000 };
    if (T === 0) { Object.assign(simdi, B); ucus = null; }
    kirli = true;
  }
  function ucusIlerlet(now) {
    if (!ucus) return;
    const { A: a, B: b, tepe } = ucus;
    const u = kis((now - ucus.t0) / ucus.T, 0, 1), e = kolay(u);
    simdi.x = ara(a.x, b.x, e); simdi.z = ara(a.z, b.z, e);
    // yükselip alçalan uçuş: log-mesafe + tepe kabarması
    const ld = ara(Math.log(a.d), Math.log(b.d), e);
    const kab = Math.max(0, Math.log(tepe) - Math.max(Math.log(a.d), Math.log(b.d)));
    simdi.d = Math.exp(ld + kab * Math.sin(Math.PI * u));
    simdi.egim = ara(a.egim, b.egim, e); simdi.yon = ara(a.yon, b.yon, e);
    // abartı ve yakın plan, irtifaya göre geçer
    const yakin = 1 - kis((Math.log(simdi.d) - Math.log(18)) / (Math.log(120) - Math.log(18)), 0, 1);
    const mekkeye = (b.gor || a.gor) ? yakin : 0;
    simdi.gor = (a.gor && b.gor) ? 1 : mekkeye;
    simdi.E = ara(EB, EM, simdi.gor > 0 ? kis(yakin * 1.15, 0, 1) : 0);
    if (!a.gor && !b.gor) simdi.E = ara(a.E, b.E, e);
    if (u >= 1) { Object.assign(simdi, b); ucus = null; }
    kirli = true;
  }
  const _hedef = new THREE.Vector3();
  function kameraKur() {
    U.uE.value = simdi.E; U.uGor.value = simdi.gor;
    const gor = simdi.gor;
    mekkeM.visible = gor > 0.01; mekkeM.material.uniforms.uSeffaf.value = kis(gor * 1.4, 0, 1);
    kip = gor > .5 ? 'mekke' : 'bolge';
    const h = yerYuk(simdi.x, simdi.z);
    _hedef.set(simdi.x, h, simdi.z);
    const p = simdi.egim * RAD, y = simdi.yon * RAD, d = simdi.d;
    kamera.position.set(simdi.x - Math.sin(y) * Math.cos(p) * d, h + Math.sin(p) * d, simdi.z + Math.cos(y) * Math.cos(p) * d);
    // yere gömülmesin
    const alt = yerYuk(kamera.position.x, kamera.position.z) + d * 0.04;
    if (kamera.position.y < alt) kamera.position.y = alt;
    kamera.lookAt(_hedef);
    kamera.near = Math.max(0.01, d * 0.01); kamera.far = d * 12 + 4000;
    kamera.updateProjectionMatrix();
    U.uSisYakin.value = d * 1.6; U.uSisUzak.value = d * 6.5 + 50;
    const gen = d * (dar() ? 0.0030 : 0.0019);
    for (const k in yollar) yollar[k].m.uniforms.uGen.value = gen * (yollar[k].mekke ? 0.8 : 1);
  }

  // ---------- etiket konumları ----------
  const _v = new THREE.Vector3();
  const ONCELIK = { merkez: 5, kabe: 4, tepe: 3, sehir: 3, nokta: 2, bolge: 1, deniz: 0 };
  function etiketGuncelle() {
    const W = katman.clientWidth, H = katman.clientHeight;
    const sirali = [...etiketler].sort((a, b) => (b.secili - a.secili) || (ONCELIK[b.tur] - ONCELIK[a.tur]));
    const kutular = [], pay = serbest ? 0 : ustPay();   // üst çubuğun kapladığı şerit
    for (const e of sirali) {
      const olc = e.olcek === 'mekke' ? 'mekke' : 'bolge';
      let hedefGor = (olc === kip) ? 1 : 0;
      if (olc === 'bolge' && e.tur !== 'bolge' && e.tur !== 'deniz' && simdi.d < 60) hedefGor = 0;
      if (e.tur === 'bolge' && simdi.d < 250) hedefGor = 0;
      if (e.min && simdi.d < e.min) hedefGor = 0;
      if (e.max && simdi.d > e.max) hedefGor = 0;
      if (e.secili) hedefGor = 1;
      e.gor = hedefGor;
      _v.set(e.x, yerYuk(e.x, e.z), e.z).project(kamera);
      const ic = _v.z < 1 && Math.abs(_v.x) < 1.15 && Math.abs(_v.y) < 1.15;
      const sx = (_v.x * .5 + .5) * W, sy = (-_v.y * .5 + .5) * H;
      e.el.style.transform = `translate3d(${sx.toFixed(1)}px,${sy.toFixed(1)}px,0)`;
      let goster = ic && e.gor;
      if (goster && !e.secili && sy - 14 < pay) goster = false;
      if (goster) {
        const gen = (e.genis ??= (e.ad.length + (e.sayfa ? e.sayfa.length + 3 : 0)) * 8.6 + 24);
        const k = e.tur === 'bolge' || e.tur === 'deniz' ? [sx - gen * .8, sy - 10, sx + gen * .8, sy + 10]
          : e.yon === 'sol' ? [sx - gen, sy - 14, sx + 8, sy + 12] : [sx - 8, sy - 14, sx + gen, sy + 12];
        if (kutular.some(b => k[0] < b[2] && k[2] > b[0] && k[1] < b[3] && k[3] > b[1])) goster = false; else kutular.push(k);
      }
      e.el.classList.toggle('gizli', !goster);
      e.el.classList.toggle('secili', e.secili);
    }
  }

  // ---------- serbest gezinme ----------
  const parmak = new Map(); let surukle = null, cimdik = 0;
  tuval.addEventListener('pointerdown', e => {
    if (!serbest) return; tuval.setPointerCapture(e.pointerId); parmak.set(e.pointerId, [e.clientX, e.clientY]);
    surukle = { x: e.clientX, y: e.clientY, sag: e.button === 2 || e.shiftKey }; ucus = null;
    if (parmak.size === 2) { const [a, b] = [...parmak.values()]; cimdik = Math.hypot(a[0] - b[0], a[1] - b[1]); }
  });
  tuval.addEventListener('pointermove', e => {
    if (!serbest || !parmak.has(e.pointerId)) return;
    const onceki = parmak.get(e.pointerId); parmak.set(e.pointerId, [e.clientX, e.clientY]);
    if (parmak.size === 2) {
      const [a, b] = [...parmak.values()]; const c = Math.hypot(a[0] - b[0], a[1] - b[1]);
      if (cimdik) yakinlas(cimdik / c); cimdik = c;
      const dx = e.clientX - onceki[0]; simdi.yon -= dx * 0.12; kirli = true; return;
    }
    const dx = e.clientX - surukle.x, dy = e.clientY - surukle.y; surukle.x = e.clientX; surukle.y = e.clientY;
    if (surukle.sag) { simdi.yon -= dx * 0.25; simdi.egim = kis(simdi.egim + dy * 0.2, 12, 88); }
    else {
      const olc = simdi.d * 1.25 / tuval.clientHeight, y = simdi.yon * RAD;
      const ix = -dx * olc, iz = -dy * olc / Math.max(.35, Math.sin(simdi.egim * RAD));
      simdi.x += ix * Math.cos(y) - iz * Math.sin(y); simdi.z += ix * Math.sin(y) + iz * Math.cos(y);
      sinirla();
    }
    kirli = true;
  });
  const birak = e => { parmak.delete(e.pointerId); if (parmak.size < 2) cimdik = 0; if (!parmak.size) surukle = null; };
  tuval.addEventListener('pointerup', birak); tuval.addEventListener('pointercancel', birak);
  tuval.addEventListener('contextmenu', e => { if (serbest) e.preventDefault(); });
  tuval.addEventListener('wheel', e => { if (!serbest) return; e.preventDefault(); yakinlas(Math.exp(e.deltaY * 0.0012)); }, { passive: false });
  function yakinlas(f) {
    simdi.d = kis(simdi.d * f, 1.2, 3200);
    // Mekke'ye yaklaşınca yakın plana geç
    const [mx, mz] = dunya(39.83, 21.43);
    const yakin = Math.hypot(simdi.x - mx, simdi.z - mz) < 14;
    const g = yakin ? 1 - kis((Math.log(simdi.d) - Math.log(18)) / (Math.log(120) - Math.log(18)), 0, 1) : 0;
    simdi.gor = g; simdi.E = ara(EB, EM, kis(g * 1.15, 0, 1));
    kirli = true;
  }
  function sinirla() {
    const B = A.bolge; simdi.x = kis(simdi.x, B.x0 + 40, B.x1 - 40); simdi.z = kis(simdi.z, B.z0 + 40, B.z1 - 40);
  }

  // ---------- boyut ve döngü ----------
  function boyutla() {
    const w = tuval.clientWidth, h = tuval.clientHeight; if (!w || !h) return;
    cizici.setSize(w, h, false); kamera.aspect = w / h;
    // kartlar solda (geniş ekran) ya da altta (dar ekran): odak noktası boş alana kaysın
    if (serbest) kamera.clearViewOffset();
    else if (w >= 760) kamera.setViewOffset(w, h, -Math.min(0.14 * w, 260), 0, w, h);
    else kamera.setViewOffset(w, h, 0, 0.17 * h, w, h);
    kamera.updateProjectionMatrix(); kirli = true;
  }
  new ResizeObserver(boyutla).observe(tuval); boyutla();
  let gorunur = true;
  new IntersectionObserver(es => { gorunur = es[0].isIntersecting; }).observe(tuval);
  let sonT = performance.now();
  function dongu() {
    requestAnimationFrame(dongu);
    const now = performance.now();
    const dt = kis((now - sonT) / 1000, 0, 0.05); sonT = now;
    if (!gorunur) return;
    ucusIlerlet(now);
    // yol çizimleri
    for (const k in yollar) {
      const y = yollar[k];
      const hedefGor = y.gorHedef * (y.mekke ? (simdi.gor > .5 ? 1 : 0) : (simdi.gor > .5 ? 0.0 : 1));
      if (Math.abs(y.gor - hedefGor) > .001 || Math.abs(y.simdi - y.hedef) > .0005) {
        y.gor += (hedefGor - y.gor) * Math.min(1, dt * 5);
        const adim = azHareket ? 1 : dt / 2.6;   // yaklaşık 2,6 sn'de çizilir
        y.simdi = y.hedef > y.simdi ? Math.min(y.hedef, y.simdi + adim) : Math.max(y.hedef, y.simdi - adim * 3);
        kirli = true;
      }
      y.m.uniforms.uIlerle.value = y.simdi; y.m.uniforms.uSeffaf.value = y.gor; y.mesh.visible = y.gor > .01;
    }
    if (!kirli) return;
    kirli = false;
    kameraKur();
    cizici.render(sahne, kamera);
    etiketGuncelle();
  }
  requestAnimationFrame(dongu);

  return {
    dunya, git, yolKur, etiket,
    yol(ad, { goster = true, ilerle = 1, hemen = false } = {}) {
      const y = yollar[ad]; if (!y) return;
      y.gorHedef = goster ? 1 : 0; y.hedef = goster ? ilerle : y.hedef;
      if (hemen) y.simdi = y.hedef; kirli = true;
    },
    yollariGizle() { for (const k in yollar) yollar[k].gorHedef = 0; kirli = true; },
    sec(durak) { for (const e of etiketler) e.secili = !!durak && e.durak === durak && e.ana; kirli = true; },
    serbest(acik) { serbest = acik; tuval.classList.toggle('serbest', acik); boyutla(); },
    boyutla, simdi, kirlet() { kirli = true; }, _yollar: yollar,
  };
}
