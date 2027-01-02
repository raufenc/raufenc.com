// On Kalem: üç boyutlu sahne. "Cilt" yönü: deri zemin, fildişi harf, tek mürekkep rengi; altın yalnız hak edilince.
import * as T from 'three';
import HARF from './harfler.json';
import { kaleKur } from './kale.js';

// Türkçe Q: kod harf el+parmak. l/r sol-sağ; s serçe, y yüzük, o orta, i işaret, b başparmak
const SIRA = [
  { x: 0, t: 'KeyQ Q ls|KeyW W ly|KeyE E lo|KeyR R li|KeyT T li|KeyY Y ri|KeyU U ri|KeyI I ro|KeyO O ry|KeyP P rs|BracketLeft Ğ rs|BracketRight Ü rs' },
  { x: .3, t: 'KeyA A ls|KeyS S ly|KeyD D lo|KeyF F li|KeyG G li|KeyH H ri|KeyJ J ri|KeyK K ro|KeyL L ry|Semicolon Ş rs|Quote İ rs' },
  { x: .8, t: 'KeyZ Z ls|KeyX X ly|KeyC C lo|KeyV V li|KeyB B li|KeyN N ri|KeyM M ri|Comma Ö ro|Period Ç ry' },
];
const AD = { s: 'serçe', y: 'yüzük', o: 'orta', i: 'işaret', b: 'başparmak' };
export const TUSLAR = {}, KODLAR = {};
SIRA.forEach(s => s.t.split('|').forEach(t => { const [kod, h, p] = t.split(' '); TUSLAR[h] = { kod, k: p, parmak: (p[0] === 'l' ? 'sol ' : 'sağ ') + AD[p[1]] }; KODLAR[kod] = h; }));
TUSLAR[' '] = { kod: 'Space', k: 'rb', parmak: 'başparmak' }; KODLAR.Space = ' ';

// Ciltler: her biri bütün sahnenin rengini değiştirir
export const CILTLER = {
  bordo:    { ad: 'Bordo',    ic: '#78183a', dis: '#12030a', zemin: '#54112a', vurgu: '#16e0cc', oz: '#f0fffc', kir: '#ff9db0' },
  lacivert: { ad: 'Lâcivert', ic: '#1c3f9c', dis: '#040818', zemin: '#122a6c', vurgu: '#ff8a2b', oz: '#fff6e8', kir: '#9db8ff' },
  zumrut:   { ad: 'Zümrüt',   ic: '#0f6a54', dis: '#02100c', zemin: '#0a4638', vurgu: '#ff5d79', oz: '#fff0f2', kir: '#a8ffe2' },
  erguvan:  { ad: 'Erguvan',  ic: '#6a2092', dis: '#0e0316', zemin: '#471464', vurgu: '#5cf2ff', oz: '#f0feff', kir: '#e0a8ff' },
  siyah:    { ad: 'Kara',     ic: '#3a3532', dis: '#060505', zemin: '#26221f', vurgu: '#ff4a2e', oz: '#fff3ec', kir: '#ffd9c0' },
};

const rnd = (a, b) => a + Math.random() * (b - a), kis = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), ara = (a, b, t) => a + (b - a) * t;
const hizlaYavasla = { kup: t => 1 - (1 - t) ** 3, dort: t => 1 - (1 - t) ** 4, ust: t => t >= 1 ? 1 : 1 - 2 ** (-10 * t), geri: (t, s = 1.4) => 1 + (s + 1) * (t - 1) ** 3 + s * (t - 1) ** 2 };
const { kup, dort, ust, geri } = hizlaYavasla;
const FILDISI = '#f1e6cf', KARA = '#12060a';

export function sahneKur(tuval, ayar) {
  let sakin = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const r = new T.WebGLRenderer({ canvas: tuval, antialias: true, powerPreference: 'high-performance', preserveDrawingBuffer: !!ayar.kayit });
  r.toneMapping = T.NeutralToneMapping; r.toneMappingExposure = 1.0; r.shadowMap.enabled = true; r.shadowMap.type = T.PCFShadowMap;
  let oran = Math.min(devicePixelRatio || 1, 2); r.setPixelRatio(oran);
  const s = new T.Scene(), kam = new T.PerspectiveCamera(38, 1, .1, 120);

  // Ortak uniform'lar: cilt rengi, çarpma karesi (düz), çekim merkezi
  const U = { ic: { value: new T.Color() }, dis: { value: new T.Color() }, vurgu: { value: new T.Color() }, duz: { value: 0 }, duzZ: { value: new T.Color() }, duzH: { value: new T.Color(FILDISI) }, duzK: { value: new T.Color(KARA) }, ekran: { value: new T.Vector2(1, 1) }, guc: { value: 0 }, nefes: { value: 0 }, sis: { value: 0 }, ucuz: { value: 0 } };
  const FON = `uniform vec3 ic,dis,vurgu,duzZ; uniform float duz,guc,nefes; uniform vec2 ekran;
    vec3 fon(vec2 f){ vec2 u=f/ekran; vec2 q=(u-vec2(.5,.60))*vec2(ekran.x/ekran.y>1.?1.05:.8,1.35); float d=length(q);
      vec3 c=mix(ic*(1.+.30*guc+.05*nefes),dis,smoothstep(.02,.80,d)); c+=vurgu*.055*guc*smoothstep(.5,.0,d);
      float g=fract(sin(dot(floor(f*.75),vec2(12.9898,78.233)))*43758.5453); c*=.965+.07*g; return c; }`;
  const fonM = new T.ShaderMaterial({ uniforms: U, depthTest: false, depthWrite: false, toneMapped: false, vertexShader: 'void main(){ gl_Position=vec4(position.xy,1.,1.); }', fragmentShader: FON + 'void main(){ gl_FragColor=vec4(mix(fon(gl_FragCoord.xy),duzZ,duz),1.);\n#include <colorspace_fragment>\n}' });
  const fon = new T.Mesh(new T.PlaneGeometry(2, 2), fonM); fon.frustumCulled = false; fon.renderOrder = -10; s.add(fon);

  const GUR = `float gh(vec3 p){ p=fract(p*.3183+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); } float gn(vec3 x){ vec3 i=floor(x),f=fract(x); f=f*f*(3.-2.*f); return mix(mix(mix(gh(i),gh(i+vec3(1,0,0)),f.x),mix(gh(i+vec3(0,1,0)),gh(i+vec3(1,1,0)),f.x),f.y),mix(mix(gh(i+vec3(0,0,1)),gh(i+vec3(1,0,1)),f.x),mix(gh(i+vec3(0,1,1)),gh(i+vec3(1,1,1)),f.x),f.y),f.z); } vec3 tasD(vec3 p,vec3 c){ if(ucuz>.5) return c; float a=gn(p*3.1+gn(p*6.)*1.4), v=abs(gn(p*2.3+vec3(7.))-.5)*2., t=gn(p*38.); c*=mix(.84,1.06,a); c=mix(c*vec3(.62,.52,.47),c,smoothstep(.0,.13,v)*.55+.45); return c*mix(.90,1.05,t); }`;
  // Aydınlanan malzemeler: çarpma karesinde düz renge döner
  function duzlu(m, tip, ek) { // tip: H harf, K klavye
    m.onBeforeCompile = q => { q.uniforms.duz = U.duz; q.uniforms.ucuz = U.ucuz; q.uniforms.duzR = tip === 'K' ? U.duzK : U.duzH; q.uniforms.duzK = U.duzK; q.uniforms.vurguR = U.vurgu; if (ek?.u) Object.assign(q.uniforms, ek.u);
      q.vertexShader = q.vertexShader.replace('#include <common>', '#include <common>\n' + (ek?.ic ? 'attribute float ic; varying float vIc;' : '') + 'varying vec3 vK,vKay;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvK=position; vKay=vec3(floor(modelMatrix[3].x*.4),0.,0.);' + (ek?.ic ? 'vIc=ic;' : ''));
      q.fragmentShader = q.fragmentShader.replace('#include <common>', '#include <common>\nuniform float duz,ucuz; uniform vec3 duzR,duzK,vurguR; varying vec3 vK,vKay;' + (ek?.ic ? 'varying float vIc;' : '') + (ek?.bas || ''))
        .replace('#include <color_fragment>', '#include <color_fragment>\n' + (ek?.renk || '')).replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n' + (ek?.puruz ? 'if(ucuz<.5){ vec3 gp=vK*26.; float g0=gn(gp); vec3 gg=vec3(gn(gp+vec3(.35,0,0))-g0,gn(gp+vec3(0,.35,0))-g0,gn(gp+vec3(0,0,.35))-g0); normal=normalize(normal-' + (ek.puruz === 1 ? '' : ek.puruz) + '.34*gg); }' : '')).replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\n' + (ek?.metal || ''))
        .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n' + (ek?.isik || ''))
        .replace('#include <opaque_fragment>', '#include <opaque_fragment>\n' + (ek?.son || '') + 'if(duz>.5) gl_FragColor=vec4(' + (ek?.ic ? 'mix(duzR,duzK,step(.5,vIc))' : 'duzR') + ',1.);'); };
    m.customProgramCacheKey = () => tip + (ek?.ad || ''); return m;
  }

  // Zemin: fonla dikişsiz birleşir
  const zeminM = new T.MeshStandardMaterial({ roughness: .95, metalness: 0 });
  zeminM.onBeforeCompile = q => { Object.assign(q.uniforms, U); q.vertexShader = q.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vD;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvD=(modelMatrix*vec4(position,1.)).xyz;');
    q.fragmentShader = q.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vD;' + FON).replace('#include <opaque_fragment>', `#include <opaque_fragment>
      float uz=smoothstep(1.5,9.,length(vec2(vD.x*.62,vD.z+2.))); gl_FragColor.rgb=mix(gl_FragColor.rgb,fon(gl_FragCoord.xy),uz); if(duz>.5) gl_FragColor.rgb=duzZ;`); };
  zeminM.toneMapped = false;
  const zemin = new T.Mesh(new T.PlaneGeometry(90, 60), zeminM); zemin.rotation.x = -Math.PI / 2; zemin.position.z = -8; zemin.receiveShadow = true; s.add(zemin);

  // Işık: soldan sıcak ana ışık, arkadan keskin kenar ışığı
  const HZ = -2;
  const ana = new T.DirectionalLight('#fffaf2', 3.5); ana.position.set(-7.5, 10, 8); ana.target.position.set(0, 0, HZ + 2); ana.castShadow = true; ana.shadow.mapSize.set(1024, 1024); Object.assign(ana.shadow.camera, { left: -10, right: 10, top: 8, bottom: -7, near: 2, far: 30 }); ana.shadow.bias = -.0008; ana.shadow.normalBias = .035; ana.shadow.radius = 3; s.add(ana, ana.target);
  const kenar = new T.DirectionalLight('#fff', 3.4); kenar.position.set(7, 2.6, -9); s.add(kenar);
  const kenar2 = new T.DirectionalLight('#fff', 1.6); kenar2.position.set(-9, 2, -7); s.add(kenar2);
  const ortam = new T.HemisphereLight('#fff', '#000', .42); s.add(ortam);
  const cakma = new T.PointLight('#fff', 0, 13, 1.5); s.add(cakma);
  const cevre = (() => { const o = new T.Scene(); o.background = new T.Color('#0b0608'); const ek = (x, y, z, w, h, k, c = '#fff') => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(k), side: T.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); o.add(m); };
    ek(-5, 6, 4, 7, 2, 9, '#fff2dd'); ek(7, 2.5, 1, 1, 8, 7); ek(-8, 1, -3, 1, 8, 5); ek(0, 3, 9, 12, 1, 3.5); ek(0, -5, 4, 12, 3, .6); const pm = new T.PMREMGenerator(r), t = pm.fromScene(o, .02).texture; pm.dispose(); return t; })();

  const tasM = duzlu(new T.MeshStandardMaterial({ color: '#fdf6e8', roughness: .55, envMap: cevre, envMapIntensity: .32 }), 'H', { ad: 'tas', u: { sis: U.sis, icS: U.ic }, bas: 'uniform float sis; uniform vec3 icS;' + GUR, puruz: 1, renk: 'diffuseColor.rgb=tasD(vK+vKay,diffuseColor.rgb);diffuseColor.rgb*=mix(vec3(.80,.74,.72),vec3(1.05),smoothstep(-.05,.95,vK.y));', son: 'gl_FragColor.rgb=mix(gl_FragColor.rgb,icS*.5,sis*.93);' });
  const parlakM = new T.MeshBasicMaterial({ toneMapped: false }); // vuruş anında harfin düz mürekkep hâli
  const kirikM = duzlu(new T.MeshStandardMaterial({ color: '#fdf6e8', roughness: .6, envMap: cevre, envMapIntensity: .28 }), 'H', { ad: 'kirik', ic: 1, u: { kor: { value: 1 } }, bas: 'uniform float kor;' + GUR, puruz: 1, renk: 'diffuseColor.rgb=tasD(vK+vKay,diffuseColor.rgb); diffuseColor.rgb=mix(diffuseColor.rgb,vurguR*.28,vIc);', isik: 'float dm=gn(vK*9.+vKay); totalEmissiveRadiance+=vIc*vurguR*kor*(.35+1.1*smoothstep(-.3,.3,vK.z)*mix(.55,1.25,dm));' });
  const altinlar = Array.from({ length: 14 }, () => { const sil = { value: 0 }, parla = { value: -3 }; const m = duzlu(new T.MeshStandardMaterial({ color: '#fdf6e8', roughness: .3, envMap: cevre, envMapIntensity: 1.25, transparent: true }), 'H', { ad: 'altin', u: { sil, parla }, puruz: '(1.-.8*vA)*', bas: GUR + 'uniform float sil,parla; float vA,vC;', renk: 'vC=(vK.x*.82+vK.y*.57)+.45; vA=(1.-smoothstep(sil*2.-.06,sil*2.,vC))*step(.001,sil); diffuseColor.rgb=mix(tasD(vK+vKay,diffuseColor.rgb)*mix(vec3(.80,.74,.72),vec3(1.05),smoothstep(-.05,.95,vK.y)),diffuseColor.rgb,vA); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.60,.12),vA);', metal: 'metalnessFactor=vA*.62; roughnessFactor=mix(.6,.24,vA);', isik: 'totalEmissiveRadiance+=vA*vec3(.50,.24,.018)+vec3(1.,.95,.8)*1.6*(smoothstep(.10,.0,abs(vC-sil*2.)) * step(.01,sil)*step(sil,.98) + .8*smoothstep(.16,.0,abs(vC-parla)));' }); m.userData = { sil, parla, bos: true }; return m; });

  // ── Geometri yardımcıları ──
  const sekil = hk => { const [d, ...ic] = hk, q = new T.Shape(d.map(p => new T.Vector2(...p))); q.holes = ic.map(i => new T.Path(i.map(p => new T.Vector2(...p)))); return q; };
  const DER = .5, onbellek = {}, sakla = (ad, f) => onbellek[ad] ??= f();
  const butun = h => sakla('b' + h, () => { const g = new T.ExtrudeGeometry(HARF[h].b.map(sekil), { depth: DER - .1, bevelEnabled: true, bevelSize: .03, bevelThickness: .05, bevelSegments: 3, curveSegments: 1 }); g.translate(-HARF[h].en / 2, 0, -(DER - .1) / 2); return g; });
  const yassi = (h, dis) => sakla((dis ? 'd' : 'y') + h, () => { const g = new T.ShapeGeometry(HARF[h][dis ? 'k' : 'b'].map(sekil), 1); g.translate(-HARF[h].en / 2, -.5, 0); return g; });
  const parcalar = h => sakla('p' + h, () => HARF[h].p.map(p => {
    const poz = [], ic = [], [mx, my] = p.m, z = DER / 2, e = .035, yaz = (x, y, q, i) => { poz.push(x - mx, y - my, q); ic.push(i); };
    const hk = p.h.map(k => k.map(a => new T.Vector2(...a))), tum = hk.flat();
    for (const f of T.ShapeUtils.triangulateShape(hk[0], hk.slice(1))) { for (const i of f) yaz(tum[i].x, tum[i].y, z, 0); for (const i of [...f].reverse()) yaz(tum[i].x, tum[i].y, -z, 0); }
    hk.forEach((k, n) => { const ters = T.ShapeUtils.isClockWise(k) !== (n > 0); k.forEach((a, i) => { const c = k[(i + 1) % k.length], I = p.d[n][i] ? 0 : 1, [A, C] = ters ? [c, a] : [a, c]; yaz(A.x, A.y, -z, I); yaz(C.x, C.y, -z, I); yaz(C.x, C.y, z, I); yaz(A.x, A.y, -z, I); yaz(C.x, C.y, z, I); yaz(A.x, A.y, z, I); }); });
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(poz, 3)); g.setAttribute('ic', new T.Float32BufferAttribute(ic, 1)); g.computeVertexNormals(); return { g, x: mx - HARF[h].en / 2, y: my, a: p.a };
  }));
  const cokgenG = (n, f) => { const q = new T.Shape(); for (let i = 0; i < n; i++) { const [x, y] = f(i); i ? q.lineTo(x, y) : q.moveTo(x, y); } return new T.ShapeGeometry(q); };
  const semse = (R, q) => cokgenG(16, i => { const a = i * Math.PI / 8 + Math.PI / 8, d = i % 2 ? R * q : R; return [Math.cos(a) * d, Math.sin(a) * d]; });
  const noktaG = cokgenG(4, i => [[0, .5], [.5, 0], [0, -.5], [-.5, 0]][i].map(v => v * 1));
  const duzM = (c, ek) => new T.MeshBasicMaterial({ color: c, toneMapped: false, side: T.DoubleSide, ...ek });

  // ── Klavye ──
  const B = .96, klavye = new T.Group(); klavye.position.set(0, 1.0, 3.15); klavye.rotation.x = .26; s.add(klavye);
  function kutu(w, d, h, rad, egim = .12, oyuk = .05) {
    const q = new T.Shape(), x = -w / 2, y = -d / 2; q.moveTo(x + rad, y); q.lineTo(x + w - rad, y); q.quadraticCurveTo(x + w, y, x + w, y + rad); q.lineTo(x + w, y + d - rad); q.quadraticCurveTo(x + w, y + d, x + w - rad, y + d); q.lineTo(x + rad, y + d); q.quadraticCurveTo(x, y + d, x, y + d - rad); q.lineTo(x, y + rad); q.quadraticCurveTo(x, y, x + rad, y);
    const g = new T.ExtrudeGeometry(q, { depth: h, bevelEnabled: true, bevelSize: .05, bevelThickness: .06, bevelSegments: 4, curveSegments: 5 }); g.rotateX(-Math.PI / 2);
    const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const t = kis(p.getY(i) / h), k = 1 - egim * t; p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k - .03 * t); } g.computeVertexNormals();
    if (oyuk) { const n = g.attributes.normal; for (let i = 0; i < p.count; i++) if (n.getY(i) > .95) { const v = new T.Vector3(-p.getX(i) / w * 2 * oyuk * 4, 1, -p.getZ(i) / d * 2 * oyuk * 2).normalize(); n.setXYZ(i, v.x, v.y, v.z); } } return g;
  }
  const tusM = duzlu(new T.MeshStandardMaterial({ color: '#2a1a1f', roughness: .33, metalness: .1, envMap: cevre, envMapIntensity: .75 }), 'K');
  const tepsiM = duzlu(new T.MeshStandardMaterial({ color: '#1b0f14', roughness: .6, metalness: 0, envMap: cevre, envMapIntensity: .35 }), 'K');
  const tepsi = new T.Mesh(kutu(12.15, 4.5, .1, .22, 0, 0), tepsiM); tepsi.position.set(0, -.12, 1.62); tepsi.castShadow = tepsi.receiveShadow = true; klavye.add(tepsi);
  const tusG = kutu(B * .84, B * .84, .3, .1), bosG = kutu(5.3, B * .78, .26, .1, .03), yaziG = new T.PlaneGeometry(.76, .76); yaziG.rotateX(-Math.PI / 2);
  const isikM = () => duzlu(new T.MeshStandardMaterial({ color: '#2a1a1f', roughness: .33, metalness: .1, envMap: cevre, envMapIntensity: .75, emissive: '#000' }), 'K', { ad: 'tus', isik: 'float kn=pow(1.-abs(dot(normalize(vViewPosition),normal)),2.6); float ph=smoothstep(.20,.33,vK.y)*(1.-smoothstep(.55,.9,abs(normal.y)*1.0)); totalEmissiveRadiance+=vec3(.95,.86,.80)*(kn*.07+ph*.05);' });
  function yaziDoku(h) { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'); g.font = '900 92px "Alegreya Sans", sans-serif'; g.textAlign = 'center'; g.fillStyle = '#fff'; g.fillText(h, 64, 92); if (h === 'F' || h === 'J') { g.beginPath(); g.roundRect(44, 108, 40, 8, 4); g.fill(); } const d = new T.CanvasTexture(c); d.colorSpace = T.SRGBColorSpace; d.anisotropy = 8; return d; }
  const tuslar = {};
  function tusEkle(h, x, z, g) { const k = new T.Group(), m = isikM(), kap = new T.Mesh(g, m); kap.castShadow = kap.receiveShadow = true; kap.userData.harf = h; k.add(kap); let y = null; if (h !== ' ') { y = new T.Mesh(yaziG, new T.MeshBasicMaterial({ map: yaziDoku(h), color: FILDISI, transparent: true, depthWrite: false, toneMapped: false })); y.position.set(0, .375, -.02); k.add(y); } k.position.set(x, 0, z); klavye.add(k); tuslar[h] = { k, m, kap, y, x, z, bas: 9, isi: 0, yan: 0, kilavuz: 0 }; }
  SIRA.forEach((q, i) => q.t.split('|').forEach((t, j) => tusEkle(t.split(' ')[1], (q.x + j - 5.5) * B, i * B, tusG))); tusEkle(' ', (.8 + 4 - 5.5) * B, 3 * B - .02, bosG);
  { const yan = (a, b, z) => { const m = new T.Mesh(kutu((b - a) * B - .16, B * .84, .26, .1, .08), tepsiM); m.position.set(((a + b) / 2 - 6) * B, 0, z * B); m.receiveShadow = true; klavye.add(m); }; yan(11.3, 12, 1); yan(0, .8, 2); yan(9.8, 12, 2); yan(0, 2.5, 3); yan(8.1, 12, 3); }

  // ── On kamış kalem: yuvada durur, sırası gelen kalkar ──
  const kalemler = {}, EV = { ls: 'A', ly: 'S', lo: 'D', li: 'F', lb: ' ', rb: ' ', ri: 'J', ro: 'K', ry: 'L', rs: 'Ş' };
  const kalemM = duzlu(new T.MeshStandardMaterial({ color: '#8d5526', roughness: .42, envMap: cevre, envMapIntensity: .5 }), 'H'), ucM = duzM('#fff');
  const sapG = new T.CylinderGeometry(.075, .12, 2.6, 14); sapG.translate(0, 2.08, 0); sapG.rotateX(Math.PI / 2); const ucG = new T.CylinderGeometry(.078, .012, .8, 14); ucG.translate(0, .4, 0); ucG.rotateX(Math.PI / 2);
  for (const k in EV) { const g = new T.Group(), a = new T.Mesh(sapG, kalemM), u = new T.Mesh(ucG, ucM); a.castShadow = true; g.add(a, u); const t = tuslar[EV[k]], yan = k[1] === 'b' ? (k[0] === 'l' ? -.85 : .85) : 0; g.userData = { x: t.x + yan, z: 3.7 }; g.position.set(t.x + yan, .1, 3.7); g.rotation.x = -.06; klavye.add(g); kalemler[k] = g; }

  // ── Etki havuzları ──
  const gecici = new T.Object3D(), v1 = new T.Vector3(), v2 = new T.Vector3(), q1 = new T.Quaternion(), RENK = { vurgu: new T.Color(), oz: new T.Color(), altin: new T.Color('#ffc23a'), fil: new T.Color(FILDISI), kara: new T.Color(KARA) };
  const vurguM = duzM('#fff'), ozM = duzM('#fff'), karaM = duzM(KARA), altinM = duzM('#ffc23a');
  // mermi: mürekkep harf ve kuyruğu
  const kuyruk = (w, u, k) => cokgenG(4, i => [[-w, 0], [w, 0], [w * k * .2, -u], [-w * k, -u * .9]][i]);
  const kDis = kuyruk(.36, 1.5, .5), kIc = kuyruk(.3, 1.4, .45), kOz = kuyruk(.13, 1.02, .5);
  const mermiler = Array.from({ length: 9 }, (_, i) => { const g = new T.Group(), kg = new T.Group(), d = new T.Mesh(kDis, karaM), a = new T.Mesh(kIc, vurguM), o = new T.Mesh(kOz, ozM), hd = new T.Mesh(noktaG, karaM), hy = new T.Mesh(noktaG, vurguM); d.position.z = -.03; o.position.z = .01; hd.position.z = .04; hy.position.z = .06; kg.add(d, a, o); g.add(kg, hd, hy); g.visible = false; g.renderOrder = 6; s.add(g); return { g, kg, hd, hy, t: 9 }; });
  const sD = semse(1.1, .56), sV = semse(1, .52), sO = semse(.62, .5);
  const patlar = Array.from({ length: 9 }, () => { const g = new T.Group(), a = new T.Mesh(sD, karaM), b = new T.Mesh(sV, duzM('#fff')), c = new T.Mesh(sO, ozM); b.position.z = .02; c.position.z = .04; g.add(a, b, c); g.visible = false; s.add(g); return { g, b, c, t: 9 }; });
  const halkaG = new T.RingGeometry(.945, 1, 64), halkalar = Array.from({ length: 12 }, () => { const m = new T.Mesh(halkaG, duzM('#fff', { transparent: true, depthWrite: false })); m.visible = false; s.add(m); return { m, t: 9 }; });
  function halka(ust_, x, y, z, R0, R1, sure, renk, kl) { const h = halkalar.find(q => q.t >= 1) || halkalar[0]; (kl ? klavye : s).add(h.m); h.m.rotation.x = -Math.PI / 2; h.m.position.set(x, y, z); h.R0 = R0; h.R1 = R1; h.sure = sure; h.t = 0; h.m.material.color.copy(renk); h.m.visible = true; }
  // kıvılcım (kalem ağzı) + nokta: örneklenmiş
  const NK = 240, kiv = new T.InstancedMesh(noktaG, duzM('#fff'), NK), kd = Array.from({ length: NK }, () => ({ o: 0 })); let ki = 0; kiv.frustumCulled = false; for (let i = 0; i < NK; i++) kiv.setColorAt(i, RENK.fil); s.add(kiv);
  function sac(x, y, z, n, c, tur, H) { if (sakin) n = Math.ceil(n / 3); for (let i = 0; i < n; i++) { const q = kd[ki = (ki + 1) % NK], a = tur === 'kivilcim' ? Math.PI * 2 * (i + Math.random() * .7) / n : rnd(.15, 2.99), v = (tur === 'kivilcim' ? rnd(5.5, 9) : rnd(2.5, 6.5)) * H; Object.assign(q, { tur, x, y, z: z + rnd(-.05, .3), vx: Math.cos(a) * v, vy: Math.sin(a) * v, vz: tur === 'nokta' ? rnd(-1, 4) : rnd(0, 2), o: 1, h: tur === 'kivilcim' ? rnd(4.2, 6) : tur === 'yaprak' ? rnd(1.1, 1.6) : rnd(1.3, 2), b: (tur === 'kivilcim' ? rnd(.2, .34) : rnd(.05, .11)) * H, a: rnd(0, 6), b2: rnd(0, 6), w: rnd(-9, 9), g: tur === 'kivilcim' ? 4 : tur === 'yaprak' ? 2.2 : 15 }); if (tur === 'yaprak') { q.vx *= .35; q.vy *= .5; } kiv.setColorAt(ki, c); } kiv.instanceColor.needsUpdate = true; }
  // ebru bulutu: konturlu yuvarlaklar
  const NB = 54, kureG = new T.SphereGeometry(1, 14, 10), bI = new T.InstancedMesh(kureG, duzM(FILDISI), NB), bD = new T.InstancedMesh(kureG, duzM(KARA, { side: T.BackSide }), NB), bd = Array.from({ length: NB }, () => ({ t: 9 })); let bi = 0; bI.frustumCulled = bD.frustumCulled = false; s.add(bD, bI);
  function bulut(x, y, z, R, sure = .5) { for (let i = 0; i < 6; i++) { const a = i * 1.05 + rnd(-.3, .3), q = bd[bi = (bi + 1) % NB]; Object.assign(q, { x: x + Math.cos(a) * R * .62 * (i ? 1 : 0), y: y + Math.abs(Math.sin(a)) * R * .55, z: z + rnd(0, .1), R: R * rnd(.42, .72), t: 0, sure: sure * rnd(.8, 1.15), vx: Math.cos(a) * R * .8 }); } }
  // kırıntı: küçük taş yongaları
  const NY = 90, yongaG = (() => { const g = new T.TetrahedronGeometry(1), n = g.attributes.position.count; g.setAttribute('ic', new T.Float32BufferAttribute(Array.from({ length: n }, (_, i) => i < 6 ? 1 : 0), 1)); g.computeVertexNormals(); return g; })(), yI = new T.InstancedMesh(yongaG, kirikM, NY), yd = Array.from({ length: NY }, () => ({ o: 0 })); let yi = 0; yI.frustumCulled = false; yI.castShadow = true; s.add(yI);
  function yonga(x, y, z, n, H, k = 1) { for (let i = 0; i < n; i++) Object.assign(yd[yi = (yi + 1) % NY], { x: x + rnd(-.25, .25) * H, y: y + rnd(-.3, .3) * H, z: z + .2, vx: rnd(-3.4, 3.4) * H * k, vy: rnd(1.5, 6) * H * k, vz: rnd(-3, 2.5) * H, b: rnd(.03, .07) * H, a: rnd(0, 6), c: rnd(0, 6), wa: rnd(-12, 12), wc: rnd(-12, 12), o: rnd(.5, .8) }); }
  // fırlayan tuş kapakları
  const altG = new T.BoxGeometry(B * .8, .06, B * .8), ucanlar = Array.from({ length: 10 }, () => { const g = new T.Group(), k = new T.Mesh(tusG, duzlu(new T.MeshStandardMaterial({ color: '#2a1a1f', roughness: .33, envMap: cevre, envMapIntensity: .9, emissive: '#000' }), 'K')), y = new T.Mesh(yaziG, new T.MeshBasicMaterial({ color: '#fff', transparent: true, depthWrite: false, toneMapped: false })), a = new T.Mesh(altG, vurguM); y.position.y = .377; a.position.y = -.04; g.add(k, y, a); g.visible = false; klavye.add(g); return { g, k, y, t: 9 }; });
  // çarpma karesi kamaları
  const kamaG = (() => { const p = []; for (let i = 0; i < 46; i++) { const a = i / 46 * Math.PI * 2 + rnd(-.05, .05), R = rnd(3.2, 4.6), w = rnd(.006, .035), L = rnd(9, 15); p.push(Math.cos(a) * R, Math.sin(a) * R * .72, 0, Math.cos(a - w) * L, Math.sin(a - w) * L, 0, Math.cos(a + w) * L, Math.sin(a + w) * L, 0); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); return g; })();
  const kama = new T.Mesh(kamaG, duzM(FILDISI, { depthTest: false })), kamaS = new T.Mesh(semse(3.3, .74), duzM(FILDISI)); kama.visible = kamaS.visible = false; kama.renderOrder = -2; kamaS.renderOrder = -3; kamaS.material.depthTest = false; s.add(kama, kamaS);

  const isaret = new T.Group(), isA = new T.Mesh(noktaG, duzM(KARA)), isB = new T.Mesh(noktaG, vurguM); isA.scale.setScalar(.40); isB.scale.setScalar(.27); isB.position.z = .02; isaret.add(isA, isB); isaret.visible = false; s.add(isaret);
  // ── Kelime ──
  let kelime = null, sira = [], eskiler = [], W = 10, Hmax = 2.4, portre = false, zaman = 0, donma = 0, agirT = 0, korK = 1, tekme = 0, yalpaT = 9, yalpaG = 0, zoom = 0, duzT = 0, sonDuz = -9, egik = 0, egikH = 0, isler = [], kademe = 0;
  function kelimeKoy(h, al) {
    const bos = .07, ens = [...h].map(c => HARF[c].en), top = ens.reduce((a, b) => a + b, 0) + bos * (h.length - 1), o = Math.min(Hmax, W / top), g = new T.Group(); let x = -top / 2;
    const hr = [...h].map((c, i) => { let m = tasM; if (al) { m = altinlar.find(q => q.userData.bos) || altinlar[i]; m.userData.bos = false; m.userData.sil.value = 0; m.userData.parla.value = -3; m.opacity = 1; } const e = new T.Mesh(butun(c), m); e.castShadow = e.receiveShadow = true; e.position.x = x + ens[i] / 2; x += ens[i] + bos; g.add(e); return { c, m: e, x: e.position.x, durum: 0, at: 0, par: null }; });
    g.scale.setScalar(.001); g.visible = false; s.add(g); kelime = { g, hr, al, o, t: -(eskiBekler ? .14 : 0), en: top * o, z: HZ, yuk: .26 * o + .02, vuran: 0 }; eskiBekler = false; return kelime;
  }
  let eskiBekler = false;
  function vur(kl, i, son) { // mürekkep harfe çarptı
    const h = kl.hr[i], x = h.x * kl.o, y = kl.yuk + .5 * kl.o, z = kl.z + DER / 2 * kl.o, H = kl.o; h.durum = 1; h.at = 0; kl.vuran++;
    if (api.vakur) { cakma.color.copy(RENK.altin); cakma.position.set(x, y + .2, z + 1.5); cakma.intensity = 16; return; }
    const p = patlar.find(q => q.t >= 1) || patlar[0]; p.t = 0; p.g.visible = true; p.g.position.set(x, y, kl.z - .34 * H); p.g.rotation.z = rnd(-.2, .2); p.R = H * (kl.al ? 1.05 : 1.25 + kademe * .1); p.b.material.color.copy(kl.al ? RENK.altin : RENK.vurgu);
    cakma.color.copy(kl.al ? RENK.altin : RENK.vurgu); cakma.position.set(x, y + .2, z + 1.3); cakma.intensity = 34; tekme = 1;
    if (kl.al) { sac(x, y, z, 7, RENK.altin, 'yaprak', H); return; }
    sac(x, y, z + .1, 9 + kademe * 2, Math.random() < .5 ? RENK.oz : RENK.vurgu, 'kivilcim', H); yonga(x, y, z, 3, H);
    h.m.visible = false; h.par = parcalar(h.c).map(q => { const m = new T.Mesh(q.g, kirikM); m.castShadow = m.receiveShadow = true; const bx = h.x + q.x, by = q.y; m.position.set(bx, by, 0); kl.g.add(m); const dx = q.x, dy = q.y - .5, n = Math.hypot(dx, dy) || 1; return { m, bx, by, hx: dx / n * rnd(.035, .065), hy: Math.max(-.01, dy / n * rnd(.03, .055)), hz: -rnd(.02, .12), hr: [rnd(-.1, .05), rnd(-.1, .1), rnd(-.09, .09)], s: 0, v: 14 }; });
    parlat(h, kl, x);
  }
  const parlaklar = Array.from({ length: 6 }, () => { const m = new T.Mesh(noktaG, duzM('#fff')); m.visible = false; s.add(m); return { m, t: 9 }; });
  function parlat(h, kl, x) { const p = parlaklar.find(q => q.t >= 1) || parlaklar[0]; p.t = 0; p.m.geometry = yassi(h.c); p.m.material.color.copy(RENK.oz); p.m.position.set(x, kl.yuk + .5 * kl.o, kl.z + (DER / 2 + .03) * kl.o); p.o = kl.o; p.m.visible = true; }
  function yik(kl, sessiz) { // kelime tamam
    if (!kl.al) kl.hr.forEach((h, i) => { if (!h.durum) vur(kl, i, true); });
    kl.bitti = 0; eskiler.push(kl); if (kelime === kl) kelime = null; const H = kl.o; if (api.vakur) return;
    if (!sakin && api.parlama !== false && zaman - sonDuz > .65) { duzT = kl.al ? .066 : .05; sonDuz = zaman; donma = duzT; U.duzZ.value.copy(kl.al ? U.ic.value : RENK.fil); kama.material.color.copy(RENK.vurgu); kamaS.material.color.copy(kl.al ? RENK.fil : RENK.vurgu); U.duzH.value.copy(kl.al ? RENK.altin : RENK.fil); kama.visible = !kl.al; kamaS.visible = true; kama.position.set(0, kl.yuk + .5 * H, kl.z - 1); kamaS.position.set(0, kl.yuk + .5 * H, kl.z - 1.2); kama.scale.setScalar(H * .62 + .3); kamaS.scale.set(Math.max(H, kl.en * .2), H * .8, 1); kama.rotation.z = rnd(0, 6); }
    if (kl.al) { zoom = .7; sac(0, kl.yuk + .6 * H, kl.z + .5, 26, RENK.altin, 'yaprak', H * 1.4); halka(0, 0, .03, kl.z, .5 * H, 5.5 * H, .7, RENK.altin); }
    else { yalpaT = 0; yalpaG = 1 + kademe * .12; zoom = 1; egikH = (Math.random() < .5 ? 1 : -1) * .014; agirT = .08; halka(0, 0, .03, kl.z + .2, .5 * H, 7 * H, .55, RENK.vurgu); halka(0, 0, .035, kl.z + .2, .3 * H, 4.6 * H, .7, RENK.fil); const w = kl.en / 2; for (let i = 0; i < 4; i++) bulut(ara(-w, w, (i + .5) / 4) + rnd(-.3, .3), .12 * H, kl.z + .5 * H, rnd(.2, .34) * H, .5); sac(0, kl.yuk + .5 * H, kl.z + .6, 16 + kademe * 8, RENK.vurgu, 'nokta', H * 1.25); sac(0, kl.yuk + .5 * H, kl.z + .6, 10, RENK.fil, 'nokta', H * 1.25); for (const h of kl.hr) yonga(h.x * H, kl.yuk + .4 * H, kl.z, 3, H, 1.3);
      for (const h of kl.hr) for (const q of h.par || []) { const dx = q.m.position.x * H / (kl.en / 2 + .1); Object.assign(q, { uc: 1, vx: dx * 4 + rnd(-1.4, 1.4), vy: rnd(1, 4.6), vz: rnd(-7, -2.5), wx: rnd(-7, 7), wy: rnd(-5, 5), wz: rnd(-7, 7) }); } }
  }

  const api = {
    tuslar, kelimeKoy, get kelime() { return kelime; }, hedef: null, kalemGoster: true, kor: false, sis: 0, yavasT: 0, vakur: false, kapakta: true, kam, sahne: s, cizici: r,
    kendiKir(i) { const kl = kelime; if (kl && !kl.hr[i].durum) vur(kl, i, false); }, yuru(z) { if (kelime) { kelime.z = z; if (kelime.t > .24) kelime.g.position.z = z; } }, yerlestir() { if (kelime && kelime.t < .2) kelime.t = Math.max(kelime.t, .2); }, yavaslat(sn) { if (!sakin) api.yavasT = sn; },
    tusVur(h) { const t = tuslar[h]; agirT = 0; t.bas = 0; t.isi = 1;
      const u = ucanlar.find(q => q.t >= 1) || ucanlar.reduce((a, b) => a.t > b.t ? a : b); u.t = 0; u.g.visible = true; u.y.material.map = t.y?.material.map || null; u.y.visible = !!t.y; u.x = t.x; u.z = t.z; u.yon = t.x > 0 ? 1 : -1; u.k.material.emissive.copy(RENK.vurgu); if (sakin || api.vakur) { u.t = 9; u.g.visible = false; }
      halka(0, t.x, .5, t.z, .2, 1.15, .24, RENK.vurgu, true); t.k.getWorldPosition(v1); v1.y += .5; if (!api.vakur) sac(v1.x, v1.y, v1.z, 5, RENK.vurgu, 'nokta', .8); return t; },
    at(h, i, sonMu) { const kl = kelime; if (!kl) return; api.tusVur(h);
      const m = mermiler.find(q => q.t >= 1) || mermiler[0], e = kl.hr[i]; e.yolda = true; m.t = 0; m.a = v1.clone(); m.b = new T.Vector3(e.x * kl.o, kl.yuk + .5 * kl.o, kl.z + .6 * kl.o); m.hd.geometry = yassi(h, true); m.hy.geometry = yassi(h); m.H = Math.min(kl.o, 2.2) * .56; m.hy.material = kl.al ? altinM : vurguM; m.kg.children[1].material = m.hy.material; m.g.visible = !api.vakur;
      isler.push({ t: .083, f: () => { vur(kl, i, sonMu); ayar.carpti?.(i, kl.al, sonMu); if (sonMu) { yik(kl); ayar.yikildi?.(kl.al, kl); } } }); if (sonMu) { kelime = null; eskiBekler = true; bekleyen = kl; } },
    patlat() { const kl = kelime; if (!kl) return; kelime = null; eskiBekler = true; yik(kl); },
    bosluk(kl) { const t = tuslar[' ']; t.bas = 0; t.isi = 1; halka(0, t.x, .45, t.z, .4, 2.6, .28, RENK.vurgu, true); isler.push({ t: .05, f: () => { yik(kl); ayar.yikildi?.(kl.al, kl); } }); kelime = null; eskiBekler = true; },
    yanlis(h) { const t = tuslar[h]; if (t) { t.yan = 1; t.bas = .02; } }, sonraki(h) { api.hedef = h; },
    temizle() { isler = []; for (const k of [kelime, bekleyen, ...eskiler]) if (k) kaldir(k); kelime = bekleyen = null; eskiler = []; eskiBekler = false; kama.visible = kamaS.visible = false; U.duz.value = 0; duzT = donma = 0; },
    kademe(n) { if (n > kademe && !sakin) { zoom = 1.6; halka(0, 0, .5, 1.4, 1, 8, .6, RENK.vurgu, true); } kademe = n; },
    cilt(ad, ani) { const c = CILTLER[ad] || CILTLER.bordo; hedefCilt = { ic: new T.Color(c.ic), dis: new T.Color(c.dis), zemin: new T.Color(c.zemin), vurgu: new T.Color(c.vurgu), oz: new T.Color(c.oz), kir: new T.Color(c.kir) }; if (ani) ciltYaz(1); },
    sakinlik(v) { sakin = v || matchMedia('(prefers-reduced-motion: reduce)').matches; },
    ekranKonum(x, y, z) { v1.set(x, y, z).project(kam); return [(v1.x + 1) / 2, (1 - v1.y) / 2]; }, HZ,
    tusBul(x, y) { const k = tuval.getBoundingClientRect(); isin.setFromCamera({ x: (x - k.left) / k.width * 2 - 1, y: -(y - k.top) / k.height * 2 + 1 }, kam); return isin.intersectObjects(Object.values(tuslar).map(t => t.kap), false)[0]?.object.userData.harf; },
    boyut, adim,
  };
  const beyaz = new T.Color('#fff4e6');
  const isik0 = { ana: [ana.color.clone(), ana.intensity, ana.position.clone()], ortam: ortam.intensity };
  const ic = { HARF, butun, parcalar, tasM, kirikM, altinlar, cevre, duzlu, GUR, U, RENK, sac, bulut, yonga, halka, duzM, semse, yassi, KARA, FILDISI, DER, sarsil(g, buyuk) { tekme = Math.max(tekme, Math.min(1.6, g)); if (buyuk && !sakin) { yalpaT = 0; yalpaG = g * .55; zoom = Math.max(zoom, .5); } } };
  api.kale = null; api.kaleYukle = () => api.kale ??= kaleKur({ s, kam, ic, ayar });
  api.kaleAc = v => { const k = api.kale; if (!k || k.acik === v) return; k.acik = k.kok.visible = v; fon.visible = zemin.visible = !v; k.temizle(); if (v) { ana.color.set('#ffe0bd'); ana.intensity = 2.6; ortam.intensity = .75; } else { ana.color.copy(isik0.ana[0]); ana.intensity = isik0.ana[1]; ortam.intensity = isik0.ortam; } boyut(sonW, sonH); };
  let sonW = 1, sonH = 1, bekleyen = null, hedefCilt = null; const isin = new T.Raycaster();
  function kaldir(k) { s.remove(k.g); for (const h of k.hr) { if (k.al) h.m.material.userData.bos = true; } }
  function ciltYaz(a) { const c = hedefCilt; if (!c) return; U.ic.value.lerp(c.ic, a); U.dis.value.lerp(c.dis, a); U.vurgu.value.lerp(c.vurgu, a); zeminM.color.lerp(c.zemin, a); RENK.vurgu.copy(U.vurgu.value); RENK.oz.lerp(c.oz, a); vurguM.color.copy(RENK.vurgu); ucM.color.copy(RENK.vurgu); ozM.color.copy(RENK.oz); kenar.color.lerp(beyaz.clone().lerp(c.kir, .38), a); kenar2.color.copy(kenar.color); ortam.color.copy(c.kir); }

  let kamZ = 12, kamY = 5, bakY = 1.5, bakK = 1, kapK = 1, temelFov = 38;
  function boyut(w, h) {
    sonW = w; sonH = h; r.setSize(w, h, false); r.getDrawingBufferSize(U.ekran.value); kam.aspect = w / h; portre = w / h < .95; temelFov = kam.fov = portre ? 48 : 38; const yari = Math.tan(kam.fov * Math.PI / 360), genis = 12.7, gz = genis / 2 / (yari * kam.aspect), dz = Math.max(portre ? 0 : 9.4, gz);
    kamZ = 6.3 + dz; kamY = portre ? 6 + dz * .2 : 5.1; if (!portre && kam.aspect < 1.5) kamY += (1.5 - kam.aspect) * 4;
    const egim = Math.atan((kamY - .1) / (kamZ - 7.35)), bak = y => kamY - Math.tan(egim - Math.atan(y * yari)) * kamZ, dar = kam.aspect < .62; bakY = bak(dar ? .56 : portre ? .8 : .95); bakK = bak(dar ? .30 : portre ? .55 : 1.34) - bakY;
    if (api.kale?.acik) { api.kale.ovaSec(); const y = kam.aspect < .95 ? (dar ? .60 : .74) : .97; kamY = portre ? 6.4 : 5; bakY = kamY - Math.tan(Math.atan((kamY - .1) / (kamZ - 7.35)) - Math.atan(y * yari)) * kamZ; bakK = kamY - Math.tan(Math.atan((kamY - .1) / (kamZ - 7.35)) - Math.atan((portre ? .62 : 1.25) * yari)) * kamZ - bakY; }
    const uz = kamZ - HZ, gy = 2 * uz * yari; W = gy * kam.aspect * (portre ? .9 : .8); Hmax = gy * (portre ? .17 : .275); kam.updateProjectionMatrix();
  }

  function adim(dt) {
    dt = Math.min(Math.max(dt, 0), .05); let d = dt; if (donma > 0) { const k = Math.min(donma, dt); donma -= k; d = dt - k; } if (api.yavasT > 0) { api.yavasT -= dt; d *= .22; } else if (agirT > 0) { agirT -= dt; d *= .45; } zaman += dt; U.sis.value += (api.sis - U.sis.value) * Math.min(1, dt * (api.sis ? 3 : 14)); korK += ((api.kor ? 0 : 1) - korK) * Math.min(1, dt * 6);
    if (duzT > 0) { U.duz.value = 1; duzT -= dt; } else if (U.duz.value) { U.duz.value = 0; kama.visible = kamaS.visible = false; }
    for (const j of isler.filter(j => (j.t -= d) <= 0)) { isler.splice(isler.indexOf(j), 1); j.f(); }
    ciltYaz(Math.min(1, dt * 3)); U.guc.value += (kademe / 4 - U.guc.value) * Math.min(1, dt * 2.5); U.nefes.value = Math.sin(zaman * 1.7); cakma.intensity *= Math.exp(-dt * 16); kirikM.userData.kor = 1;
    // tuşlar: kapak fırlar, yenisi yükselir
    for (const h in tuslar) { const t = tuslar[h]; t.bas += d; t.isi = Math.max(0, t.isi - d * 2.4); t.yan = Math.max(0, t.yan - d * 4.5); const b = t.bas, k = api.hedef === h && api.kalemGoster && !api.kor && !api.sis ? 1 : 0; t.kilavuz += (k - t.kilavuz) * Math.min(1, d * 18);
      let y = b < .016 ? -.14 * b / .016 : b < .09 ? -.34 : b < .2 ? ara(-.34, 0, geri((b - .09) / .11, 2)) : 0; if (h === ' ' || sakin || api.vakur) y = b < .05 ? -.13 : b < .16 ? ara(-.13, 0, kup((b - .05) / .11)) : 0; t.k.position.y = y; t.k.position.x = t.x + (t.yan ? Math.sin(t.yan * 24) * .045 * t.yan : 0);
      const g = t.isi * t.isi * 1.5 + t.kilavuz * (.42 + .1 * Math.sin(zaman * 7)); t.m.emissive.copy(RENK.vurgu).multiplyScalar(g); if (t.y) { t.y.material.opacity = korK; t.y.visible = korK > .02; } if (t.y) t.y.material.color.copy(RENK.fil).multiplyScalar(ara(.8, 1.15, Math.min(1, g))); }
    for (const u of ucanlar) if (u.t < 1) { u.t += d / .52; const t = u.t; if (t >= 1) { u.g.visible = false; continue; } u.g.position.set(u.x + u.yon * t * 1.1, .1 + 3.1 * t - 5.6 * t * t * .72, u.z + t * t * 2.7); u.g.rotation.set(t * 2.5, u.yon * t * .5, -u.yon * t * 1.5); u.g.scale.setScalar(1 + t * .35); u.k.material.emissiveIntensity = .95 * (1 - t * .6); }
    // kalemler
    const hk = api.hedef && TUSLAR[api.hedef].k; for (const k in kalemler) { const g = kalemler[k], e = g.userData, et = k === hk && api.kalemGoster && !api.kor && !api.sis; let x = e.x, y = -.2, z = e.z + 2.4, rx = -.06; if (et) { const t = tuslar[api.hedef]; x = t.x + (api.hedef === ' ' ? .85 : 0); y = .62 + .05 * Math.sin(zaman * 7); z = t.z + .44; rx = -.34; } const a = Math.min(1, d * 20); g.position.x += (x - g.position.x) * a; g.position.y += (y - g.position.y) * a; g.position.z += (z - g.position.z) * a; g.rotation.x += (rx - g.rotation.x) * a; g.visible = api.kalemGoster && korK > .5 && g.position.z < e.z + 2.2; }
    // mermi
    for (const m of mermiler) if (m.t < 1) { m.t += d / .083; const t = Math.min(1, m.t) ** 1.45; m.g.position.lerpVectors(m.a, m.b, t); m.g.position.y += Math.sin(t * Math.PI) * .35; m.g.quaternion.copy(kam.quaternion); v1.copy(m.a).project(kam); v2.copy(m.b).project(kam); const ac = Math.atan2(v2.y - v1.y, (v2.x - v1.x) * kam.aspect) - Math.PI / 2; m.kg.rotation.z = ac; const o = m.H * ara(.75, 1.15, t); m.g.scale.setScalar(o); m.kg.scale.set(1.25, ara(.5, 1.5, Math.min(1, t * 2)), 1); m.hd.rotation.z = m.hy.rotation.z = ac * .35; if (m.t >= 1) m.g.visible = false; }
    for (const p of patlar) if (p.t < 1) { p.t += d / .2; const t = p.t; if (t >= 1) { p.g.visible = false; continue; } const a = t < .6 ? ust(t / .6) : 1 - ((t - .6) / .4) ** 2; p.g.scale.setScalar(p.R * Math.max(.01, t < .6 ? ara(.45, 1, a) : a)); p.c.visible = t < .5; p.g.quaternion.copy(kam.quaternion); p.g.rotateZ(t * .25); }
    for (const p of parlaklar) if (p.t < 1) { p.t += d / .05; p.m.scale.setScalar(p.o * 1.07); if (p.t >= 1) p.m.visible = false; }
    for (const h of halkalar) if (h.t < 1) { h.t += d / h.sure; const t = dort(Math.min(1, h.t)); h.m.scale.setScalar(ara(h.R0, h.R1, t)); h.m.material.opacity = 1 - h.t ** 2; if (h.t >= 1) h.m.visible = false; }
    // kelime girişi
    if (kelime) { const k = kelime; k.t += d; const t = k.t / (sakin ? .05 : .24); if (t > 0) { k.g.visible = true; const e = Math.min(1, t), a = geri(e, 1.3); k.g.scale.setScalar(k.o * ara(.3, 1, a)); k.g.position.set(0, ara(k.yuk + 2.3 * Hmax, k.yuk, kup(e)), ara(k.z - 2.5, k.z, kup(e))); } if (k.t > .24 && !k.indi) { k.indi = 1; if (!sakin) { bulut(-k.en * .36, .05, k.z + .4, .13 * k.o, .32); bulut(k.en * .36, .05, k.z + .4, .13 * k.o, .32); tekme = Math.max(tekme, .5); } } }
    { const k = kelime, i = k ? k.hr.findIndex(h => !h.durum && !h.yolda) : -1, g = k && i >= 0 && k.t > .2 && !api.sis; isaret.visible = !!g; if (g) { const h = k.hr[i], x = h.x * k.o, ust_ = /[ĞİÖÜ]/.test(h.c) ? 1.38 : 1.1; if (isaret.userData.k !== k) { isaret.userData.k = k; isaret.position.x = x; } isaret.position.x += (x - isaret.position.x) * Math.min(1, d * 26); isaret.position.y = k.yuk + k.o * ust_ + .2 + .05 * Math.sin(zaman * 7); isaret.position.z = k.z + .3; isaret.quaternion.copy(kam.quaternion); } }
    for (const k of [kelime, bekleyen, ...eskiler]) if (k) for (const h of k.hr) { if (!h.durum) continue; h.at += d;
      if (k.al) { h.m.material.userData.sil.value = kis(h.at / .15); const p = Math.sin(kis(h.at / .2) * Math.PI); h.m.scale.setScalar(1 + .09 * p); }
      if (h.par) for (const q of h.par) { const m = q.m; if (!q.uc) { const f = (1 - q.s) * 420 - q.v * 22; q.v += f * d; q.s += q.v * d; m.position.set(q.bx + q.hx * q.s, q.by + q.hy * q.s, q.hz * q.s); m.rotation.set(q.hr[0] * q.s, q.hr[1] * q.s, q.hr[2] * q.s); } } }
    for (let i = eskiler.length - 1; i >= 0; i--) { const k = eskiler[i]; if (bekleyen === k) bekleyen = null; k.bitti += d; const t = k.bitti;
      if (k.al) { const a = kup(kis((t - .02) / .26)), b = kis((t - .62) / .3); k.g.position.set(ara(0, -W * .46, b * b), ara(k.yuk, k.yuk + 1.15 * k.o, a) + b * b * 1.6, k.z - 2.6 * a); k.g.scale.setScalar(k.o * ara(ara(1, .62, a), .1, b * b)); for (const h of k.hr) { h.m.material.userData.parla.value = ara(-.4, 1.6, kis((t - .2 - h.x * .02) / .32)); h.m.material.opacity = 1 - kis((b - .8) / .2); } if (t > .92) { kaldir(k); eskiler.splice(i, 1); ayar.altinVardi?.(); } }
      else { const yer = .13 - k.g.position.y / k.o; for (const h of k.hr) for (const q of h.par || []) { const m = q.m; q.vy -= 22 * d; m.position.x += q.vx * d; m.position.y += q.vy * d; m.position.z += q.vz * d; if (m.position.y < yer && q.vy < 0) { m.position.y = yer; q.vy *= -.28; q.vx *= .7; q.vz *= .7; } m.rotation.x += q.wx * d; m.rotation.y += q.wy * d; m.rotation.z += q.wz * d; if (t > .36) { m.position.y -= d * 1.2; m.scale.setScalar(Math.max(.001, 1 - (t - .36) / .24)); } } if (t > .58) { kaldir(k); eskiler.splice(i, 1); } } }
    // örneklenmişler
    for (let i = 0; i < NK; i++) { const q = kd[i]; if (q.o > 0) { q.o -= d * q.h; q.vy -= q.g * d; if (q.tur === 'kivilcim') { const f = Math.exp(-d * 5); q.vx *= f; q.vy *= f; } q.x += q.vx * d; q.y += q.vy * d; q.z += q.vz * d; if (q.tur === 'nokta' && q.y < .04 && q.z < 1.5) { q.y = .04; q.vy *= -.35; } gecici.position.set(q.x, q.y, q.z); if (q.tur === 'kivilcim') { gecici.quaternion.copy(kam.quaternion); gecici.rotateZ(Math.atan2(q.vy, q.vx) - Math.PI / 2); gecici.scale.set(q.b * .2, q.b * (.5 + q.o), 1); } else { q.a += q.w * d; gecici.rotation.set(q.a, q.b2, q.a * .6); gecici.scale.setScalar(q.b * 2 * Math.min(1, q.o * 4)); } } else { gecici.scale.setScalar(0); gecici.position.set(0, -9, 0); } gecici.updateMatrix(); kiv.setMatrixAt(i, gecici.matrix); } kiv.instanceMatrix.needsUpdate = true;
    gecici.rotation.set(0, 0, 0); for (let i = 0; i < NB; i++) { const q = bd[i]; if (q.t < 1) { q.t += d / q.sure; const t = Math.min(1, q.t), R = q.R * (t < .35 ? ara(.3, 1, ust(t / .35)) : 1 - kup((t - .35) / .65)); gecici.position.set(q.x + q.vx * kup(t), q.y + t * .25, q.z); gecici.scale.setScalar(Math.max(.0001, R)); gecici.updateMatrix(); bI.setMatrixAt(i, gecici.matrix); gecici.scale.setScalar(R > .01 ? R + .045 : 0); } else gecici.scale.setScalar(0); gecici.updateMatrix(); if (q.t >= 1) bI.setMatrixAt(i, gecici.matrix); bD.setMatrixAt(i, gecici.matrix); } bI.instanceMatrix.needsUpdate = bD.instanceMatrix.needsUpdate = true;
    for (let i = 0; i < NY; i++) { const q = yd[i]; if (q.o > 0) { q.o -= d; q.vy -= 26 * d; q.x += q.vx * d; q.y += q.vy * d; q.z += q.vz * d; if (q.y < .06 && q.vy < 0) { q.y = .06; q.vy *= -.32; q.vx *= .6; q.vz *= .6; } q.a += q.wa * d; q.c += q.wc * d; gecici.position.set(q.x, q.y, q.z); gecici.rotation.set(q.a, q.c, 0); gecici.scale.setScalar(q.b * Math.min(1, q.o * 6)); } else { gecici.scale.setScalar(0); gecici.position.set(0, -9, 0); } gecici.updateMatrix(); yI.setMatrixAt(i, gecici.matrix); } yI.instanceMatrix.needsUpdate = true;
    api.kale?.adim(d, dt, zaman);
    // kamera
    tekme = Math.max(0, tekme - dt / .09); yalpaT += dt; zoom *= Math.exp(-dt * 9); egikH *= Math.exp(-dt * 9); egik += (egikH - egik) * Math.min(1, dt * 26); kapK += ((api.kapakta ? 1 : 0) - kapK) * Math.min(1, dt * 4);
    const q = sakin ? 0 : 1, y = Math.exp(-yalpaT / .15) * yalpaG * .0046 * q; kam.position.set(Math.sin(zaman * .25) * .14 * q, kamY, kamZ); kam.lookAt(0, bakY + kapK * bakK, 0);
    kam.rotateX(-tekme * .0036 * (1 + kademe * .15) * q + y * Math.sin(yalpaT * 50)); kam.rotateY(y * Math.cos(yalpaT * 50)); kam.rotateZ(egik * q); const fv = temelFov * (1 - .03 * zoom * q); if (Math.abs(fv - kam.fov) > .001) { kam.fov = fv; kam.updateProjectionMatrix(); } if (api.kale?.acik) { const e = new T.Vector3(0, 0, -1).applyQuaternion(kam.quaternion); api.kale.ufuk(.5 - .5 * (Math.asin(e.y) >= 0 ? 1 : 1) * Math.tan(Math.asin(e.y)) / Math.tan(kam.fov * Math.PI / 360)); api.kale.kay(kam.position.x * .004 - e.x * .25, 0); } if (!api.cizme) r.render(s, kam);
  }
  let olc = 0, say = 0, kotu = 0, isin_ = 0; api.hizOlc = (dt, w, h) => { if ((isin_ += dt) < 2.5) return; olc += dt; if (++say < 45) return; const f = say / olc; olc = say = 0; if (f >= 44) { kotu = 0; return; } if (++kotu < 3) return; kotu = 0; if (!U.ucuz.value && f < 36) { U.ucuz.value = 1; return; } if (oran > 1) { oran = Math.max(1, oran * .78); r.setPixelRatio(oran); boyut(w, h); } else if (ana.castShadow && f < 36) ana.castShadow = false; else if (oran > .7 && f < 30) { oran = .7; r.setPixelRatio(oran); boyut(w, h); } };
  api.cilt('bordo', true); return api;
}
