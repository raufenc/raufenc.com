// On Kalem: Surlar. Sur üstünde tunç toplar, ovada yürüyen taş devler. sahne.js'in içinden kurulur; klavye ve etkileri ortaktır.
import * as T from 'three';
import DEV1 from './dev1.json';
import DEV2 from './dev2.json';

const rnd = (a, b) => a + Math.random() * (b - a), kis = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), ara = (a, b, t) => a + (b - a) * t, kup = t => 1 - (1 - t) ** 3;
const OVA = -8.5, ZUZ = -44, ZYAKIN = -8, TOPX = [-6.2, 0, 6.2], DISX = [-10.9, -8.1, -4.35, -2.05, 2.05, 4.35, 8.1, 10.9];

export function kaleKur({ s, kam, ic, ayar }) {
  const { HARF, butun, parcalar, tasM, kirikM, altinlar, cevre, duzlu, GUR, U, RENK, sac, bulut, yonga, halka, duzM, semse, yassi, KARA, FILDISI, DER, sarsil } = ic;
  const kok = new T.Group(); kok.visible = false; s.add(kok);
  const yuk = new T.TextureLoader(), al = (u, f) => yuk.load(u, t => { t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; f?.(t); });
  const K = { kok, devler: [], gece: 0, geceH: 0, hazir: false, acik: false, dis: [], kilitli: null };

  // ── Ova: boyama fon, ufku kameranın ufkuna oturur ──
  const ovaU = { tex: { value: null }, oranR: { value: 16 / 9 }, ufuk: { value: .58 }, ekUfuk: { value: .72 }, gece: { value: 0 }, z: { value: 0 }, kay: { value: new T.Vector2() }, duz: U.duz, duzZ: U.duzZ, ekran: U.ekran };
  let gelen = 0; const geldi = () => { if (++gelen === 3) { K.hazir = true; ayar.kaleHazir?.(); } };
  const ovalar = {}; K.ovaSec = () => { const ad = kam.aspect < .95 ? 'ova-dik' : 'ova', yaz = o => { ovaU.tex.value = o.t; ovaU.oranR.value = o.t.image.width / o.t.image.height; ovaU.ufuk.value = ad === 'ova' ? .58 : .47; }; if (ovalar[ad]?.hazir) return yaz(ovalar[ad]); if (ovalar[ad]) return; const o = ovalar[ad] = {}; o.t = al(ad + '.webp?v=1', () => { o.hazir = true; if ((kam.aspect < .95 ? 'ova-dik' : 'ova') === ad || !ovaU.tex.value) yaz(o); geldi(); }); };
  K.ovaSec(); const CESIT = [DEV1, DEV2].map((v, i) => ({ v, tex: al(`dev${i + 1}.webp?v=1`, geldi) }));
  const ova = new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({ uniforms: ovaU, depthTest: false, depthWrite: false, toneMapped: false, vertexShader: 'void main(){ gl_Position=vec4(position.xy,1.,1.); }',
    fragmentShader: `uniform sampler2D tex; uniform float oranR,ufuk,ekUfuk,gece,z,duz; uniform vec2 ekran,kay; uniform vec3 duzZ;
    void main(){ vec2 p=gl_FragCoord.xy/ekran; float a=ekran.x/ekran.y, k=min(1.,min(oranR/a,(1.-ufuk)/(1.-ekUfuk)));
      vec2 u=vec2(.5+(p.x-.5)*k*a/oranR, ufuk+(p.y-ekUfuk)*k)+kay; float gk=smoothstep(ufuk+.02,ufuk+.3,u.y); u.x+=gk*(.0035*sin(u.y*17.+z*.16)+.0025*sin(u.y*31.-z*.11)); u.y=clamp(u.y,.003,.997);
      vec3 c=texture2D(tex,u).rgb; float g=exp(-14.*length((u-vec2(.33,ufuk+.035))*vec2(1.7,1.))); c+=vec3(1.,.55,.22)*g*(.20+.05*sin(z*.7))*(1.-gece);
      float l=dot(c,vec3(.3,.55,.15)); c=mix(c,vec3(l)*vec3(.20,.34,.72)*1.05+c*vec3(.05,.06,.12),gece); float y=step(.9975,fract(sin(dot(floor(u*vec2(620.,350.)),vec2(12.9,78.2)))*43758.5))*gk*gece; c+=y*.55;
      vec2 q=p-.5; c*=1.-dot(q,q)*.75; gl_FragColor=vec4(mix(c,duzZ,duz),1.);
      #include <colorspace_fragment>
    }` })); ova.frustumCulled = false; ova.renderOrder = -9; kok.add(ova);

  // ── Sur: örgü taş dişler, yürüme yolu ──
  const sur = (renk, ad) => duzlu(new T.MeshStandardMaterial({ color: renk, roughness: .9, envMap: cevre, envMapIntensity: .22 }), 'K', { ad, puruz: 1, bas: GUR, renk: `vec3 wk=vK+vKay; float ny=${ad === 'sur' ? 'vK.y*1.75' : 'vK.z*.8'}, sr=floor(ny), bx=vK.x*${ad === 'sur' ? '1.05+vK.z*.8' : '.55'}+mod(sr,2.)*.5+vKay.x*.37+gh(vec3(sr,2.,vKay.x))*.4; vec2 fb=vec2(fract(bx),fract(ny)); float dz=min(min(fb.x,1.-fb.x)*1.1,min(fb.y,1.-fb.y)*.64); float ton=gh(vec3(floor(bx),sr,vKay.x+3.)); diffuseColor.rgb=tasD(wk*.55,diffuseColor.rgb)*mix(.72,1.12,ton); diffuseColor.rgb*=mix(.34,1.,smoothstep(.015,.065,dz)); ${ad === 'sur' ? 'diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.13,.17,.07),.6*smoothstep(.55,.78,gn(wk*1.9+3.))*smoothstep(1.5,.2,vK.y)); diffuseColor.rgb*=mix(.62,1.08,smoothstep(.0,1.9,vK.y));' : 'diffuseColor.rgb*=.8;'}` });
  const surM = sur('#cfc2ad', 'sur'), yolM = sur('#7f776c', 'yol');
  const disG = (() => { const w = .86, h = 1.75, q = new T.Shape([[-w, 0], [w, 0], [w, h], [0, h + .5], [-w, h]].map(p => new T.Vector2(...p))); const g = new T.ExtrudeGeometry(q, { depth: .8, bevelEnabled: true, bevelSize: .07, bevelThickness: .07, bevelSegments: 2 }); g.translate(0, 0, -.4); return g; })();
  const korkuluk = new T.Mesh(new T.BoxGeometry(34, 1.1, 1.05, 1, 1, 1), surM); korkuluk.position.set(0, .1, -.1); korkuluk.castShadow = korkuluk.receiveShadow = true; kok.add(korkuluk);
  const yol = new T.Mesh(new T.PlaneGeometry(60, 30), yolM); yol.geometry.rotateX(-Math.PI / 2); yol.position.set(0, 0, 15); yol.receiveShadow = true; kok.add(yol);
  DISX.forEach(x => { const m = new T.Mesh(disG, surM); m.position.set(x, .6, -.1); m.castShadow = m.receiveShadow = true; kok.add(m); K.dis.push({ m, x, can: Math.abs(x) < 9, t: 1 }); });

  // ── Toplar ──
  const tunc = duzlu(new T.MeshStandardMaterial({ color: '#6e4522', metalness: .9, roughness: .38, envMap: cevre, envMapIntensity: 1.5 }), 'K', { ad: 'tunc', u: { ucuz: U.ucuz }, bas: GUR, renk: 'float pas=gn(vK*5.)*.6+gn(vK*17.)*.4; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.10,.17,.13),smoothstep(.52,.8,pas)*.75);' }), altinH = duzlu(new T.MeshStandardMaterial({ color: '#d8963a', metalness: .9, roughness: .28, envMap: cevre, envMapIntensity: 1.7 }), 'K'), ahsap = duzlu(new T.MeshStandardMaterial({ color: '#54301a', roughness: .75, envMap: cevre, envMapIntensity: .3 }), 'K');
  const nam = [[0, 1.72], [.16, 1.72], [.2, 1.6], [.13, 1.5], [.3, 1.42], [.62, 1.34], [.66, 1.2], [.62, 1.1], [.6, .5], [.66, .46], [.66, .34], [.58, .3], [.53, -.6], [.59, -.64], [.59, -.76], [.52, -.8], [.47, -1.5], [.56, -1.58], [.64, -1.72], [.6, -1.86], [.4, -1.86], [.38, -1.2], [0, -1.2]].map(p => new T.Vector2(...p)).reverse();
  const namG = new T.LatheGeometry(nam, 28); namG.rotateX(Math.PI / 2); const halG = new T.TorusGeometry(.585, .085, 10, 32), yanG = new T.BoxGeometry(.2, .62, 2.1), tekG = new T.CylinderGeometry(.62, .62, .2, 18); tekG.rotateZ(Math.PI / 2);
  const toplar = TOPX.map(x => { const g = new T.Group(), n = new T.Group(); g.position.set(x, .95, .95); const b = new T.Mesh(namG, tunc); b.castShadow = true; n.add(b); for (const z of [1.15, .4, -.7]) { const h = new T.Mesh(halG, altinH); h.position.z = z; h.scale.setScalar(z < 0 ? .9 : z > 1 ? 1.05 : 1.02); n.add(h); } n.position.y = .42; n.rotation.x = .1; g.add(n); for (const k of [-1, 1]) { const y = new T.Mesh(yanG, ahsap), t = new T.Mesh(tekG, ahsap); y.position.set(k * .74, .12, .25); t.position.set(k * .98, -.3, -.1); y.castShadow = t.castShadow = true; g.add(y, t); } kok.add(g); return { g, n, x, geri: 0, v: 0, hy: 0, hx: .1 }; });
  const namlu = (t, v) => t.n.localToWorld(v.set(0, 0, -1.95));

  // ── Dev kuklası ──
  for (const C of CESIT) { const DEV = C.v, PAY = DEV.boy, parcaG = C.g = {}; // parça geometrileri: ön yüz resimden, kalınlık taştan
  for (const ad in DEV.parca) { const p = DEV.parca[ad]; parcaG[ad] = p.k.map(k => { const v = k.map(a => new T.Vector2(...a)), mx = v.reduce((a, b) => a + b.x, 0) / v.length, my = v.reduce((a, b) => a + b.y, 0) / v.length, poz = [], uv = [], yn = [], D = .02; const yaz = (x, y, z, n) => { poz.push(x - mx, y - my, z); uv.push((x + DEV.sol) / (DEV.oran * PAY), (y + DEV.taban) / PAY); yn.push(n); };
    for (const f of T.ShapeUtils.triangulateShape(v, [])) { for (const i of f) yaz(v[i].x, v[i].y, D, 0); for (const i of [...f].reverse()) yaz(v[i].x, v[i].y, -D, .6); }
    const ters = T.ShapeUtils.isClockWise(v); v.forEach((a, i) => { const c = v[(i + 1) % v.length], [A, C] = ters ? [c, a] : [a, c]; for (const [q, z] of [[A, -D], [C, -D], [C, D], [A, -D], [C, D], [A, D]]) yaz(q.x, q.y, z, 1); });
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(poz, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setAttribute('yan', new T.Float32BufferAttribute(yn, 1)); return { g, x: mx - p.e[0], y: my - p.e[1] }; }); } }
  function devMalzeme(C) { const u = { cak: { value: 0 }, pus: { value: 0 }, kizil: { value: 0 } }, m = new T.MeshBasicMaterial({ map: C.tex, side: T.DoubleSide, toneMapped: false, alphaTest: .45 }); m.userData = u;
    m.onBeforeCompile = q => { Object.assign(q.uniforms, u, { duz: U.duz, duzK: U.duzK, gece: ovaU.gece, kor: U.vurgu }); q.vertexShader = q.vertexShader.replace('#include <common>', '#include <common>\nattribute float yan; varying float vY;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvY=yan;');
      q.fragmentShader = q.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vY; uniform float cak,pus,duz,gece,kizil; uniform vec3 duzK;').replace('#include <alphatest_fragment>', 'if(vY<.5&&diffuseColor.a<alphaTest) discard; diffuseColor.a=1.;')
        .replace('#include <opaque_fragment>', `vec3 c=diffuseColor.rgb; float kr=smoothstep(.42,.72,c.r-c.b)*smoothstep(.55,.85,c.r)*step(vY,.5); if(vY>.8) c=vec3(.15,.135,.125); else if(vY>.5) c=vec3(.10,.08,.07);
          c=pow(c,vec3(1.3)); c=mix(c*vec3(.80,.72,.72),c*vec3(.34,.44,.78),gece*(1.-kr)*step(vY,.5)); c+=kr*vec3(1.,.38,.06)*(.35+.9*kizil); c=mix(c,mix(vec3(.86,.60,.44),vec3(.13,.19,.36),gece),pus); c=mix(c,vec3(1.,.97,.9),cak); if(duz>.5) c=duzK; gl_FragColor=vec4(c,1.);`); };
    m.customProgramCacheKey = () => 'dev'; return m; }
  const golG = new T.CircleGeometry(1, 28); golG.rotateX(-Math.PI / 2); const golM = new T.ShaderMaterial({ transparent: true, depthWrite: false, vertexShader: 'varying vec2 v; void main(){ v=position.xz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: 'varying vec2 v; void main(){ gl_FragColor=vec4(.05,.04,.06,.62*smoothstep(1.,.25,length(v))); }' });
  function kukla(m, C) { const DEV = C.v, parcaG = C.g;
    const g = new T.Group(), P = {}, kur = (ad, ust) => { const p = DEV.parca[ad], q = new T.Group(), u = ust ? DEV.parca[ust].e : [0, 0]; q.position.set(p.e[0] - u[0], p.e[1] - u[1], (p.z - (ust ? DEV.parca[ust].z : 0)) * .012); q.userData.f = parcaG[ad].map(f => { const e = new T.Mesh(f.g, m); e.position.set(f.x, f.y, 0); q.add(e); return e; }); (ust ? P[ust] : g).add(q); P[ad] = q; };
    for (const [a, u] of [['ustbacakS'], ['altbacakS', 'ustbacakS'], ['ustbacakR'], ['altbacakR', 'ustbacakR'], ['govde'], ['bas', 'govde'], ['ustkolS', 'govde'], ['onkolS', 'ustkolS'], ['ustkolR', 'govde'], ['onkolR', 'ustkolR']]) kur(a, u); return { g, P };
  }

  // ── Uçan taşlar, gülleler ──
  const ucan = []; function kopar(d, e, guc) { if (!e.visible) return; e.visible = false; const m = new T.Mesh(e.geometry, d.m); e.updateWorldMatrix(true, false); e.matrixWorld.decompose(m.position, m.quaternion, m.scale); m.renderOrder = 2; kok.add(m); const H = d.boy, dx = (m.position.x - d.g.position.x) / H; ucan.push({ m, t: 0, vx: dx * H * rnd(1.2, 3) * guc + rnd(-.1, .1) * H, vy: rnd(.15, .75) * H * guc, vz: rnd(.1, .6) * H * guc, a: [rnd(-4, 4) * guc, rnd(-5, 5) * guc, rnd(-3, 3) * guc], yer: OVA + .2, H }); }
  const gulG = new T.SphereGeometry(1, 16, 12), gulM = duzM('#1a1216'), kuyG = new T.ConeGeometry(.8, 7, 12, 1, true); kuyG.rotateX(-Math.PI / 2); kuyG.translate(0, 0, 3.5);
  const gulle = Array.from({ length: 10 }, () => { const g = new T.Group(), k = new T.Mesh(kuyG, duzM('#fff', { transparent: true, opacity: .9 })), b = new T.Mesh(gulG, gulM), h = new T.Mesh(gulG, duzM('#fff', { side: T.BackSide })); h.scale.setScalar(1.28); g.add(k, h, b); g.visible = false; kok.add(g); return { g, k, h, t: 9 }; });
  const alev = Array.from({ length: 6 }, () => { const g = new T.Group(), a = new T.Mesh(semse(1.12, .6), duzM(KARA)), b = new T.Mesh(semse(1, .56), duzM('#ffb02e')), c = new T.Mesh(semse(.6, .5), duzM('#fffbe8')); b.position.z = .02; c.position.z = .04; g.add(a, b, c); g.visible = false; g.renderOrder = 5; kok.add(g); return { g, b, t: 9 }; });
  function alevle(x, y, z, R, c, sure = .17) { const a = alev.find(q => q.t >= 1) || alev[0]; a.t = 0; a.sure = sure; a.R = R; a.g.position.set(x, y, z); a.b.material.color.set(c || '#ffb02e'); a.don = rnd(0, 3); a.g.visible = true; }

  // ── Kelimeler ──
  const yaziM = tasM.clone(); yaziM.color.set('#fffaf0'); yaziM.emissive.set('#fff0d8'); yaziM.emissiveIntensity = .2; yaziM.onBeforeCompile = tasM.onBeforeCompile; yaziM.customProgramCacheKey = () => 'Htas';
  const arkaM = duzM(KARA), v1 = new T.Vector3(), v2 = new T.Vector3(), q1 = new T.Quaternion();
  function yaziKur(h, altin) { const bos = .09, ens = [...h].map(c => HARF[c].en), top = ens.reduce((a, b) => a + b, 0) + bos * (h.length - 1), g = new T.Group(); let x = -top / 2;
    const hr = [...h].map((c, i) => { let m = yaziM; if (altin) { m = altinlar.find(q => q.userData.bos) || altinlar[i]; m.userData.bos = false; m.userData.sil.value = 0; m.userData.parla.value = -3; m.opacity = 1; } const e = new T.Mesh(butun(c), m), k = new T.Mesh(yassi(c, true), arkaM); e.position.x = x + ens[i] / 2; k.position.set(x + ens[i] / 2, .5, -DER * .55); k.scale.setScalar(1.13); x += ens[i] + bos; g.add(e, k); return { c, m: e, k, x: e.position.x, durum: 0, at: 0 }; });
    g.visible = false; kok.add(g); return { g, hr, top, al: altin }; }
  const yaziSil = y => { kok.remove(y.g); if (y.al) for (const h of y.hr) h.m.material.userData.bos = true; };

  K.koy = ({ h, altin = false, sx = 0, hiz = 1, olcek = 1, tip = 'dev', uzak, cesit }) => {
    const d = { h, altin, sx, tip, hiz, olcek, t: 0, yol: 0, i: 0, y: yaziKur(h, altin), boy: 18 * olcek * (kam.aspect < .95 ? 1.32 : 1), adim: rnd(0, 6), sars: 0, olu: 0, vurulan: 0, buyuk: 1 };
    if (tip === 'dev') { d.C = CESIT[cesit ?? (Math.random() < .5 ? 0 : 1)]; d.m = devMalzeme(d.C); d.k = kukla(d.m, d.C); d.g = d.k.g; d.g.scale.setScalar(d.boy); kok.add(d.g); d.gol = new T.Mesh(golG, golM); d.gol.renderOrder = 1; kok.add(d.gol); const P = d.k.P; d.sira = [P.ustkolS, P.ustkolR, P.onkolS, P.govde, P.onkolR, P.bas].flatMap(q => q.userData.f.map(e => [e, Math.random() + (q === P.bas ? 1.2 : q === P.govde ? .5 : 0)])).sort((a, b) => a[1] - b[1]).map(a => a[0]); }
    d.z = uzak ?? ZUZ; K.devler.push(d); yerles(d, 0); return d;
  };
  const gor = z => { const D = kam.position.z - z; return D * Math.tan(kam.fov * Math.PI / 360); }; // yarı görünür yükseklik
  function yerles(d, dt) {
    const gy = gor(d.z), gx = gy * kam.aspect, dik = kam.aspect < .95, x = d.sx * gx * (dik ? .9 : 1);
    if (d.g) { d.g.position.set(x, OVA, d.z); d.gol.position.set(x, OVA + .02, d.z + .3); d.gol.scale.set(d.boy * .36, 1, d.boy * .16); d.m.userData.pus.value = kis((kam.position.z - d.z - 24) / 46) * .20; }
    const H = Math.min(2 * gy * (dik ? .056 : .092), 2 * gx * (dik ? .5 : .265) / d.y.top) * d.buyuk, D = kam.position.z - d.z, alt = kam.position.y + (3.05 - kam.position.y) * D / (kam.position.z + .1) + H * .8, yy = d.g ? Math.max(alt, OVA + d.boy * .56 + (d.bob || 0)) : ara(6.2, 4.4, kis(d.t / 9)) + Math.sin(d.t * 1.6) * .12; d.y.g.visible = true; d.o = H; d.px = x; d.y.g.scale.setScalar(H); d.yb = yy - H * .5; d.gy = gy; d.y.g.position.set(x, d.yb + (d.yuk || 0) * gy, d.z + (d.g ? 1.6 : 0)); d.y.g.rotation.z = (d.rz || 0) * .6;
  }
  // Kelimeler ekranda üst üste binmesin: eski gelen yerinde durur, yenisi üstüne kayar (değerler yarım ekran boyu cinsinden)
  function ayir(dt) {
    const yer = []; for (const e of K.devler) { if (e.olu && !e.altin) continue; const w = e.y.top * e.o * .5 + e.o * .2; v3a.set(e.px - w, e.yb, e.y.g.position.z).project(kam); v3b.set(e.px + w, e.yb + e.o * 1.12, e.y.g.position.z).project(kam);
      let y = v3a.y, h = v3b.y - v3a.y, n = 0; const x0 = v3a.x, x1 = v3b.x; for (let t = 0; t < 4; t++) { const c = yer.find(q => x0 < q.x1 && x1 > q.x0 && y < q.y1 && y + h > q.y0); if (!c) break; y = c.y1 + .012; } yer.push({ x0, x1, y0: y, y1: y + h }); n = y - v3a.y; if (e.olu) continue; e.yuk = e.yuk === undefined ? n : ara(e.yuk, n, 1 - Math.exp(-dt * 7)); e.y.g.position.y = e.yb + e.yuk * e.gy; }
  }
  const v3a = new T.Vector3(), v3b = new T.Vector3();
  K.konum = (d, i, v) => v.set(d.px + d.y.hr[i].x * d.o, d.y.g.position.y + .5 * d.o, d.y.g.position.z + .3);

  // ── Ateş ──
  const isler = [];
  K.at = (d, i, son) => {
    K.konum(d, i, v2); const t = toplar.slice().sort((a, b) => Math.abs(a.x - d.px * .5) + a.geri * 5 - Math.abs(b.x - d.px * .5) - b.geri * 5)[0]; aim(t, v2, 1); namlu(t, v1); t.v = 9; alevle(v1.x, v1.y, v1.z - .2, .95, d.altin ? '#ffd257' : '#ffb02e'); bulut(v1.x, v1.y - .1, v1.z - .3, .5, .55); sarsil(.55);
    const g = gulle.find(q => q.t >= 1) || gulle[0]; g.t = 0; g.a = v1.clone(); g.d = d; g.i = i; g.g.visible = true; g.k.material.color.copy(d.altin ? RENK.altin : RENK.vurgu); g.h.material.color.copy(g.k.material.color); d.y.hr[i].yolda = true; isler.push({ t: .125, f: () => carp(d, i, son) });
  };
  function aim(t, v, a) { t.hy = Math.atan2(-(v.x - t.x), -(v.z - t.g.position.z)) * .85; t.hx = kis(Math.atan2(v.y - 1.4, t.g.position.z - v.z), -.05, .32) + .06; if (a) { t.n.rotation.y = ara(t.n.rotation.y, t.hy, .8); t.n.rotation.x = ara(t.n.rotation.x, t.hx, .8); t.n.updateWorldMatrix(true, false); } }
  function carp(d, i, son) {
    const h = d.y.hr[i]; if (!h || h.durum) return; h.durum = 1; K.konum(d, i, v1); const H = d.o; d.vurulan++; ayar.carpti?.();
    if (d.altin) { sac(v1.x, v1.y, v1.z, 7, RENK.altin, 'yaprak', H); if (son) { d.olu = 1e-4; ayar.altinTamam?.(d); } return; }
    h.m.visible = h.k.visible = false; alevle(v1.x, v1.y, v1.z - .4, H * 1.15, RENK.vurgu, .2); sac(v1.x, v1.y, v1.z, 9, RENK.oz, 'kivilcim', H); yonga(v1.x, v1.y, v1.z, 5, H, 1.4);
    for (const q of parcalar(h.c)) { const m = new T.Mesh(q.g, kirikM); m.scale.setScalar(H); m.position.set(v1.x + q.x * H, v1.y + (q.y - .5) * H, v1.z); kok.add(m); ucan.push({ m, t: .55, vx: (q.x * 5 + rnd(-1.5, 1.5)) * H, vy: rnd(1, 5) * H, vz: rnd(0, 4) * H, a: [rnd(-7, 7), rnd(-6, 6), rnd(-7, 7)], yer: OVA, H: H * 3 }); }
    if (!d.g) return; d.m.userData.cak.value = .7; d.sars = 1; d.rzH = (i / d.h.length - .5) * .16; const kopsun = d.cok ? 0 : Math.floor(d.sira.length * .62 * d.vurulan / d.h.length); while ((d.kopan || 0) < kopsun && !son) { kopar(d, d.sira[d.kopan || 0], .8); d.kopan = (d.kopan || 0) + 1; }
    if (son) coz(d);
  }
  function coz(d) { d.olu = 1e-4; const H = d.boy; d.g.traverse(e => { if (e.isMesh) kopar(d, e, rnd(.5, 1.1)); }); d.gol.visible = false; for (let k = 0; k < 7; k++) bulut(d.px + rnd(-.3, .3) * H, OVA + rnd(.05, .55) * H, d.z + 1, rnd(.07, .13) * H, rnd(.7, 1.1)); halka(0, d.px, OVA + .1, d.z + .5, .1 * H, 1.1 * H, .7, RENK.fil); alevle(d.px, OVA + .6 * H, d.z + 1, .42 * H, RENK.vurgu, .3); sac(d.px, OVA + .55 * H, d.z + 2, 22, RENK.vurgu, 'nokta', H * .22); sarsil(2, true); ayar.devYikildi?.(d); }
  K.yeniYazi = (d, h, gec) => isler.push({ t: gec, f: () => { if (d.olu) return; yaziSil(d.y); d.h = h; d.i = 0; d.vurulan = 0; d.y = yaziKur(h, false); d.sars = 1.6; alevle(d.px, OVA + .6 * d.boy, d.z + 1.2, .3 * d.boy, RENK.vurgu, .3); for (let k = 0; k < 7 && d.sira[d.kopan || 0]; k++) { kopar(d, d.sira[d.kopan || 0], 1); d.kopan = (d.kopan || 0) + 1; } sarsil(1.8, true); yerles(d, 0); d.hazirla?.(); } });
  K.yanlis = d => { if (d) d.sars = .35; };

  // ── Sur hasarı ve onarımı ──
  K.disKir = x => { const a = K.dis.filter(q => q.can).sort((p, q) => Math.abs(p.x - x) - Math.abs(q.x - x))[0]; if (!a) return 0; a.can = false; a.t = 0; for (let k = 0; k < 4; k++) bulut(a.x + rnd(-.7, .7), rnd(.9, 2.2), .3, rnd(.35, .6), .9); yonga(a.x, 1.6, 0, 26, 3.4, 1.3); sarsil(3, true); return K.can(); };
  K.can = () => K.dis.filter(q => q.can).length;
  K.onar = () => { const a = K.dis.find(q => !q.can && Math.abs(q.x) < 9); if (!a) return false; a.can = true; a.altin = 1; sac(a.x, 1.5, .6, 20, RENK.altin, 'yaprak', 1.6); return true; };

  function surAdim(a, d) { const h = a.can ? 1 : Math.abs(a.x) > 9 ? 1 : 0; a.t = kis(a.t + (h ? d * 2.2 : -d * 9)); a.m.scale.y = Math.max(.12, a.can || Math.abs(a.x) > 9 ? kup(a.t) : a.t); }
  K.adim = (d, dt, zaman) => {
    if (!K.acik) return; ovaU.z.value = zaman; K.gece += (K.geceH - K.gece) * Math.min(1, dt * 1.5); ovaU.gece.value = K.gece;
    for (const j of isler.filter(j => (j.t -= d) <= 0)) { isler.splice(isler.indexOf(j), 1); j.f(); } K.dis.forEach(a => surAdim(a, d));
    for (const t of toplar) { t.v += (-t.geri * 210 - t.v * 17) * d; t.geri += t.v * d; t.n.position.z = t.geri * .9; t.n.rotation.x += (t.hx - t.n.rotation.x) * Math.min(1, d * 9); t.n.rotation.y += (t.hy - t.n.rotation.y) * Math.min(1, d * 9); t.g.position.z = .95 + t.geri * .35; }
    if (K.kilitli && !K.kilitli.olu) { K.konum(K.kilitli, Math.min(K.kilitli.i, K.kilitli.h.length - 1), v2); toplar.forEach(t => aim(t, v2)); }
    for (let n = K.devler.length - 1; n >= 0; n--) { const e = K.devler[n]; e.t += d; const kl = K.kilitli === e; e.buyuk += ((kl ? 1.14 : 1) - e.buyuk) * Math.min(1, d * 12); e.sars *= Math.exp(-d * 7);
      for (const h of e.y.hr) if (h.durum && e.altin) { h.at += d; h.m.material.userData.sil.value = kis(h.at / .16); }
      if (e.olu) { e.olu += d; if (e.altin) { const t = kis(e.olu / .7); yerles(e, d); e.y.g.position.y += -t * t * 3.2; e.y.g.position.z += t * 5; e.y.g.scale.multiplyScalar(1 - t * .8); for (const h of e.y.hr) h.m.material.opacity = 1 - kis((t - .7) / .3); e.y.hr.forEach(h => h.k.visible = false); } if (e.olu > .75) { yaziSil(e.y); if (e.g) { kok.remove(e.g, e.gol); } K.devler.splice(n, 1); } continue; }
      if (e.tip === 'dev') { const P = e.k.P, DEV = e.C.v; if (!e.vuruyor) { e.yol = kis(e.yol + d * e.hiz * (1 - .8 * kis(e.sars * 2))); e.z = ara(e.z0 ??= e.z, ZYAKIN, e.yol); e.adim += d * (2.3 + 1.1 * e.hiz * 8) * (1 - .7 * kis(e.sars * 2)); if (e.yol >= 1) { e.vuruyor = 1e-4; } }
        const a = Math.sin(e.adim), b = Math.cos(e.adim), L = Math.max(0, a), R = Math.max(0, -a); e.rz = a * .035 + (e.rzH || 0) * e.sars; P.ustbacakS.position.y = DEV.parca.ustbacakS.e[1] + L * .05; P.altbacakS.scale.y = 1 - L * .2; P.altbacakS.rotation.z = -L * .06; P.ustbacakR.position.y = DEV.parca.ustbacakR.e[1] + R * .05; P.altbacakR.scale.y = 1 - R * .2; P.altbacakR.rotation.z = R * .06;
        P.govde.position.y = DEV.parca.govde.e[1] + Math.abs(b) * .014 - .01 - e.sars * .012; P.govde.rotation.z = e.rz; P.govde.position.x = a * .012; P.bas.rotation.z = -e.rz * 1.6; P.ustkolS.rotation.z = a * .09 - e.sars * .2; P.ustkolR.rotation.z = a * .09 + e.sars * .2; P.onkolS.rotation.z = a * .07 - .03; P.onkolR.rotation.z = a * .07 + .03; P.ustkolS.scale.setScalar(1 + R * .035); P.ustkolR.scale.setScalar(1 + L * .035); e.bob = Math.abs(b) * .014 * e.boy;
        const ay = Math.sign(a); if (ay !== e.ay) { e.ay = ay; const yk = kis(1 - (kam.position.z - e.z - 20) / 45); if (e.t > .3) { bulut(e.px + ay * -.13 * e.boy, OVA + .2, e.z + .6, .045 * e.boy, .6); sarsil(.25 + yk * .9); ayar.adimSesi?.(yk); } }
        if (e.vuruyor) { e.vuruyor += d; const t = e.vuruyor, k = t < .5 ? kup(t / .5) : Math.max(0, 1 - (t - .5) / .1); P.ustkolS.rotation.z = -k * 2.3; P.ustkolR.rotation.z = k * 2.3; P.onkolS.rotation.z = -k * .5; P.onkolR.rotation.z = k * .5; e.g.scale.setScalar(e.boy * (1 + k * .06)); if (t > .6) { ayar.surVuruldu?.(e, K.disKir(e.px * .6)); coz(e); } }
        e.m.userData.cak.value *= Math.exp(-d * 15); e.m.userData.kizil.value = .5 + .5 * Math.sin(e.t * 3) + (kl ? .6 : 0);
      } else if (e.t > e.omur) { e.olu = .01; e.kacti = true; ayar.altinKacti?.(e); } yerles(e, d); }
    ayir(d);
    for (const g of gulle) if (g.t < 1) { g.t += d / .125; const t = Math.min(1, g.t); K.konum(g.d, g.i, v2); g.g.position.lerpVectors(g.a, v2, t); g.g.position.y += Math.sin(t * Math.PI) * .7; v1.copy(v2).sub(g.a).normalize(); g.g.quaternion.setFromUnitVectors(v2.set(0, 0, -1), v1); g.g.scale.setScalar(ara(.24, .2 + g.d.o * .2, t)); if (g.t >= 1) g.g.visible = false; }
    for (const a of alev) if (a.t < 1) { a.t += d / a.sure; const t = Math.min(1, a.t); a.g.quaternion.copy(kam.quaternion); a.g.rotateZ(a.don + t * .3); a.g.scale.setScalar(a.R * (t < .5 ? ara(.5, 1, kup(t * 2)) : Math.max(.001, 1 - ((t - .5) * 2) ** 2))); if (a.t >= 1) a.g.visible = false; }
    for (let i = ucan.length - 1; i >= 0; i--) { const u = ucan[i]; u.t += d; u.vy -= 15 * d * (u.H > 6 ? 1.3 : 1); u.m.position.x += u.vx * d; u.m.position.y += u.vy * d; u.m.position.z += u.vz * d; u.m.rotation.x += u.a[0] * d; u.m.rotation.y += u.a[1] * d; u.m.rotation.z += u.a[2] * d; if (u.m.material.userData.cak && u.t < .6) u.m.material.userData.cak.value *= Math.exp(-d * 9); if (u.m.position.y < u.yer && u.vy < 0) { if (!u.toz && u.H > 6) { u.toz = 1; if (Math.random() < .3) bulut(u.m.position.x, OVA + .2, u.m.position.z + .5, .035 * u.H, .6); } u.m.position.y = u.yer; u.vy *= -.25; u.vx *= .5; u.vz *= .5; u.a = u.a.map(q => q * .4); } if (u.t > 1.1) u.m.scale.multiplyScalar(Math.max(.01, 1 - d * 6)); if (u.t > 1.6) { kok.remove(u.m); ucan.splice(i, 1); } }
  };
  K.temizle = () => { isler.length = 0; for (const d of K.devler) { yaziSil(d.y); if (d.g) kok.remove(d.g, d.gol); } K.devler.length = 0; for (const u of ucan) kok.remove(u.m); ucan.length = 0; K.kilitli = null; for (const g of gulle) { g.t = 9; g.g.visible = false; } K.dis.forEach(a => { a.can = Math.abs(a.x) < 9; a.t = 1; }); };
  K.ufuk = v => { ovaU.ekUfuk.value = v; }; K.kay = (x, y) => ovaU.kay.value.set(x, y); return K;
}
