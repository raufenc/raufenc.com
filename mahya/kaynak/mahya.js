import * as T from 'three';
import { camiGeo, pencereGeo, sehir, kayikGeo, yamac, MX, MZ, SEREFE } from './cami.js';
import * as B from './boya.js';
import { diz, HARF } from './harfler.js';
import { SOZLER, gunun } from './sozler.js';
import { yaz, oku, temizle, denetle, bildirAd } from './hediye.js';
import { ses } from './ses.js';

const $ = id => document.getElementById(id), tuval = $('gece');
const sakin = matchMedia('(prefers-reduced-motion: reduce)').matches;
let R; try { R = new T.WebGLRenderer({ canvas: tuval, antialias: true, powerPreference: 'high-performance' }); } catch (e) { document.body.classList.add('yok'); throw e; }
R.outputColorSpace = T.LinearSRGBColorSpace; R.autoClear = false;
const CAM = new T.Vector3(0, 6.2, 150), cam = new T.PerspectiveCamera(), yan = new T.PerspectiveCamera();
const yum = (a, b, h, dt) => a + (b - a) * (1 - Math.exp(-h * dt));
const ust = new T.Scene(), ark = new T.Scene(), suS = new T.Scene(), isk = new T.Scene();
const U = { uT: { value: 0 }, uGece: { value: 0 }, uYan: { value: 0 }, uCam: { value: new T.Vector3() }, uAy: { value: new T.Vector2() }, uSon: { value: 1 }, uKad: { value: new T.Vector4() }, uKadY: { value: new T.Vector4() }, uPx: { value: .001 }, uPiks: { value: .001 },
  uFener: { value: [0, 1, 2].map(() => new T.Vector3(0, -99, 0)) }, uHalka: { value: Array.from({ length: 6 }, () => new T.Vector4(0, 0, -99, 0)) } };
const mat = (v, f, ek = {}, o = {}) => new T.ShaderMaterial({ vertexShader: v, fragmentShader: f, uniforms: { ...U, ...ek }, ...o });

// gök
const gokK = { value: new T.Vector4() }, gok = new T.Mesh(new T.PlaneGeometry(1, 1), mat(B.gokV, B.gokF, { uKad: gokK }, { depthWrite: false, depthTest: false })); gok.frustumCulled = false; ark.add(gok);
// yapılar
const yapi = mat(B.yapiV, B.yapiF, { uOlcek: { value: 1 } }, { side: T.DoubleSide });
const cami = new T.Mesh(camiGeo, yapi); ust.add(cami);
const pg = pencereGeo(), pen = (k, x, y, z) => { const m = new T.Mesh(pg, mat(B.penV, B.penF, { uKay: { value: new T.Vector3(x, y, z) }, uOlcek: { value: k } }, { side: T.DoubleSide })); m.frustumCulled = false; ust.add(m); };
pen(1, 0, 0, 0);
for (const [k, x, y, z] of [[.66, -148, 27, -190], [.56, 176, 29, -205]]) { const m = new T.Mesh(camiGeo, yapi); m.scale.setScalar(k); m.position.set(x, y, z); ust.add(m); pen(k, x, y, z); }
const sh = sehir(); ust.add(new T.Mesh(sh.geo, yapi)); { const m = new T.Mesh(pencereGeo(sh.ev), mat(B.penV, B.penF, { uKay: { value: new T.Vector3() }, uOlcek: { value: 1 } })); m.frustumCulled = false; ust.add(m); }
// kayıklar
const kg = kayikGeo(), KAYIK = [[-17, 50, .55, 1], [34, 40, -.42, -1], [-62, 44, .3, 1]].map(([x, z, v, y]) => { const m = new T.Mesh(kg, yapi); m.position.set(x, 0, z); m.scale.x = y; ust.add(m); return { m, v, z, x, y }; });
// su
const hedef = new T.WebGLRenderTarget(4, 4, { type: T.HalfFloatType, generateMipmaps: false });
const su = new T.Mesh(new T.PlaneGeometry(700, 126, 20, 40).rotateX(-Math.PI / 2).translate(0, 0, 85), mat(B.suV, B.suF, { tYan: { value: hedef.texture } })); suS.add(su);

// ışıklı parçalar: kandiller, fenerler, kıvılcım, ateş
const kare = new T.PlaneGeometry(2, 2), EN = 420;
const ka = { aK: new T.InstancedBufferAttribute(new Float32Array(EN * 4), 4), aY: new T.InstancedBufferAttribute(new Float32Array(EN * 3), 3), aI: new T.InstancedBufferAttribute(new Float32Array(EN), 1) };
const kgeo = new T.InstancedBufferGeometry(); kgeo.index = kare.index; kgeo.setAttribute('position', kare.attributes.position); for (const k in ka) { ka[k].setUsage(T.DynamicDrawUsage); kgeo.setAttribute(k, ka[k]); }
const KU = { uGel: { value: 0 }, uBoy: { value: 2.3 }, uRuz: { value: new T.Vector3(1, 0, 0) }, uMX: { value: MX - 1.6 }, uOt: { value: new T.Vector3() } };
const kan = new T.Mesh(kgeo, mat(B.kanV, B.kanF, KU, { blending: T.AdditiveBlending, depthWrite: false, transparent: true })); kan.frustumCulled = false; isk.add(kan);
// ipler
const ipM = new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { ...U, ...KU }, vertexShader: `attribute vec2 aQ; varying float vA; uniform float uT,uGel,uMX; uniform vec3 uRuz,uOt; void main(){ vec3 p=position+uOt; float L=aQ.x; float sal=(sin(uT*.9+p.x*.13)*.6+sin(uT*1.7+p.x*.21)*.25)*uRuz.x+exp(-pow((p.x-uRuz.y)*.22,2.))*uRuz.z*sin(uT*5.); p.x+=sal*L*.012; float s=smoothstep(.55,1.,clamp(uGel*1.55-aQ.y*.55,0.,1.)); p.y+=L*(1.-s); vA=L<0.?1.:(L>0.?.35:.6)*s; if(aQ.y<0.) vA=1.; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,
  fragmentShader: `varying float vA; uniform float uYan; void main(){ gl_FragColor=vec4(mix(vec3(.30,.33,.42),vec3(.62,.42,.25),uYan),vA*.55); }` });
const ip = new T.LineSegments(new T.BufferGeometry(), ipM); ip.frustumCulled = false; isk.add(ip);
// gönderenin adı: iki kayık arasında, suyun üstünde kandillerle
const AN = 360, ADZ = 82, ag = new T.InstancedBufferGeometry(), aa = { aK: new T.InstancedBufferAttribute(new Float32Array(AN * 4), 4), aY: new T.InstancedBufferAttribute(new Float32Array(AN * 3), 3), aI: new T.InstancedBufferAttribute(new Float32Array(AN), 1) };
ag.index = kare.index; ag.setAttribute('position', kare.attributes.position); for (const k in aa) ag.setAttribute(k, aa[k]); ag.instanceCount = 0;
const AU = { uGel: { value: 1 }, uBoy: { value: 1.05 }, uRuz: { value: new T.Vector3(1, 0, 0) }, uMX: { value: 0 }, uOt: { value: new T.Vector3(60, 0, 0) } };
const adK = new T.Mesh(ag, mat(B.kanV, B.kanF, AU, { blending: T.AdditiveBlending, depthWrite: false, transparent: true })); adK.frustumCulled = false; isk.add(adK);
const adIp = new T.LineSegments(new T.BufferGeometry(), new T.ShaderMaterial({ ...{ transparent: true, depthWrite: false }, uniforms: { ...U, ...AU }, vertexShader: ipM.vertexShader, fragmentShader: ipM.fragmentShader })); adIp.frustumCulled = false; isk.add(adIp);
const direk = new T.CylinderGeometry(.07, .1, 5.6, 7).toNonIndexed(); { const n = direk.attributes.position.count; direk.deleteAttribute('uv'); direk.setAttribute('aM', new T.BufferAttribute(new Float32Array(n * 3).map((_, i) => [3, -99, .8][i % 3]), 3)); direk.setAttribute('aL', new T.BufferAttribute(new Float32Array(n * 2).fill(1), 2)); }
const ciftK = [-1, 1].map(y => { const g = new T.Group(), k = new T.Mesh(kg, yapi), d = new T.Mesh(direk, yapi); k.scale.set(.62 * y, .62, .62); k.position.x = y * 1.5; d.position.y = 3; g.add(k, d); ust.add(g); return g; });
let ad = '', AK = [], adW = 6, adX = 60, adHedef = 60;
function adYaz(yeniAd) { const t = temizle(yeniAd).toLocaleUpperCase('tr').replace(/[^ ]/g, h => HARF[h] ? h : h.normalize('NFD')[0]).replace(/./g, h => h === ' ' || HARF[h] ? h : '').trim(); if (t === ad) return; const esk = ad; ad = t; if (!t) { adHedef = 60; return; }
  let ort = 0; while (ort < esk.length && esk[ort] === t[ort]) ort++; const bo = t.length > 14 ? [...t].reduce((m, h, i) => h === ' ' && Math.abs(i - t.length / 2) < Math.abs(m - t.length / 2) ? i : m, -1) : -1; kat = bo > 0 ? 1 : 0;
  let q = kat ? diz([t.slice(0, bo), t.slice(bo + 1)], 21, 5.9, 1.15) : diz([t], 21, 3.4, 1); const kk = q.k; if (kk < .25) q = diz([t], 21, 3.4, 1.35); AU.uBoy.value = 1.05 * Math.max(.5, Math.min(1, kk / .36)); AK = q.nokta.slice(0, AN).map((p, j) => ({ x: p.x, y: p.y + 3.15 + kat * 1.15, harf: p.harf + p.satir * (bo + 1), i: 0, t: simdi + (p.harf + p.satir * (bo + 1) - ort) * .09 + (j % 9) * .018 + (esk ? 0 : 1.1) })); adW = Math.max(5, Math.max(...AK.map(k => Math.abs(k.x))) * 2 + 2.2); adHedef = 0;
  AK.forEach(k => { if (k.harf < ort) { k.i = 1; k.t = -9; } }); const ipY = x => 5.35 + kat * 2.1 - .45 * (1 - (x / (adW / 2)) ** 2), P = [], Q = []; for (let n = 0; n < 24; n++) for (const e of [n, n + 1]) { const x = (e / 24 - .5) * adW; P.push(x, ipY(x), ADZ); Q.push(0, -1); }
  AK.forEach((k, n) => { aa.aK.setXYZW(n, k.x, k.y, ADZ, (n * .618) % 1); aa.aY.setXYZ(n, ipY(k.x), 0, 0); }); const gor = new Set(); AK.slice().sort((a, b) => a.y - b.y).forEach(k => { const s = Math.round(k.x / .3); if (gor.has(s)) return; gor.add(s); P.push(k.x, ipY(k.x), ADZ, k.x, k.y, ADZ); Q.push(0, 0, ipY(k.x) - k.y, 0); });
  adIp.geometry.dispose(); adIp.geometry = new T.BufferGeometry(); adIp.geometry.setAttribute('position', new T.Float32BufferAttribute(P, 3)); adIp.geometry.setAttribute('aQ', new T.Float32BufferAttribute(Q, 2)); aa.aK.needsUpdate = aa.aY.needsUpdate = true; ag.instanceCount = AK.length; }
function adAdim(dt) { adX = yum(adX, adHedef, adHedef ? 1.1 : 1.7, dt); if (adHedef && adX > 50 && !ad) ag.instanceCount = 0; adGen = yum(adGen, adW, 4, dt); katY = yum(katY, kat, 5, dt); const sal = Math.sin(simdi * .8) * .09; AU.uOt.value.set(adX, sal, 0); AK.forEach((k, n) => { const a = simdi - k.t; if (k.i < 1 || a < 2) k.i = a < 0 ? 0 : a < .12 ? a / .12 * 1.6 : 1 + .6 * Math.exp(-(a - .12) * 4); aa.aI.setX(n, k.i); }); aa.aI.needsUpdate = true;
  ciftK.forEach((g, i) => { const y = i ? 1 : -1; g.visible = adX < 50; g.children[1].scale.y = 1 + katY * .38; g.children[1].position.y = 3 + katY * 1.06; g.position.set(adX + y * adGen / 2, sal, ADZ); g.rotation.z = Math.sin(simdi * .7 + i * 2) * .018; }); }
let adGen = 6, kat = 0, katY = 0;
// serbest ışıklar (fener, parmaktaki ateş, kıvılcım)
const SN = 90, sg = new T.InstancedBufferGeometry(); sg.index = kare.index; sg.setAttribute('position', kare.attributes.position); const sA = new T.InstancedBufferAttribute(new Float32Array(SN * 4), 4), sB = new T.InstancedBufferAttribute(new Float32Array(SN * 2), 2); sg.setAttribute('aA', sA); sg.setAttribute('aB', sB);
const ser = new T.Mesh(sg, mat(`attribute vec4 aA; attribute vec2 aB; varying vec2 vU,vB; uniform float uPiks; void main(){ vU=position.xy; vB=aB; vec4 v=viewMatrix*vec4(aA.xyz,1.); v.xy+=position.xy*max(aA.w,aB.y>1.5?uPiks*-v.z*2.5:0.); gl_Position=projectionMatrix*v; }`,
  `varying vec2 vU,vB; uniform float uT; void main(){ float l=length(vU); if(l>1.||vB.x<=0.) discard; vec3 c; if(vB.y<.5){ float s=pow(1.-l,3.); c=vec3(1.,.5,.16)*s*.8+vec3(1.3,1.,.6)*smoothstep(.16,.04,l); } else if(vB.y<1.5){ vec2 a=vU*vec2(3.2,2.2)-vec2(sin(uT*9.+vU.y*6.)*.07*(vU.y+.3),0.); a.x*=1.+max(a.y,0.)*1.6; float f=smoothstep(.62,.18,length(a*vec2(1.,a.y>0.?.62:1.35))); c=f*vec3(1.6,.75,.18)+smoothstep(.34,.05,length(a*vec2(1.2,a.y>0.?.8:1.3)+vec2(0.,.05)))*vec3(1.1,1.,.75)+pow(1.-l,2.4)*vec3(1.,.48,.14)*.55; } else c=vec3(1.6,.8,.3)*smoothstep(1.,.2,l); gl_FragColor=vec4(c*vB.x,1.); }`, {}, { blending: T.AdditiveBlending, depthWrite: false, transparent: true })); ser.frustumCulled = false; isk.add(ser);

// ---- söz asmak ----
const halat = x => SEREFE + .9 - 2.6 * (1 - (x / MX) ** 2); // iki şerefe arasındaki ip
let masa = false, K = [], soz = 0, yanan = 0, durum = 'bekle', uYanH = 0;
function as(i) {
  soz = i; const r = diz(SOZLER[i].satir, 47.5, 20.5), alt = 50;
  K = r.nokta.map((p, j) => ({ x: p.x, y: p.y + alt, s: (Math.sin(j * 78.233) * 43758.5453 % 1 + 1) % 1, y0: 0, i: 0, h: 0, t: 0, j }));
  const ys = []; K.forEach(k => { k.y0 = halat(k.x); k.r = (MX - k.x) / (2 * MX); });
  K.forEach((k, n) => { ka.aK.setXYZW(n, k.x, k.y, MZ, k.s); ka.aY.setXYZ(n, k.y0, k.r, 0); ka.aI.setX(n, 0); });
  kgeo.instanceCount = K.length; for (const k in ka) ka[k].needsUpdate = true;
  const P = [], Q = []; for (let n = 0; n < 48; n++) for (const e of [n, n + 1]) { const x = -MX + e / 48 * 2 * MX; P.push(x, halat(x), MZ); Q.push(0, -1); }
  const sut = new Map(); K.forEach(k => { const a = Math.round(k.x / .3); const o = sut.get(a); if (!o || o.y > k.y) sut.set(a, k); }); for (const k of sut.values()) { P.push(k.x, k.y0, MZ, k.x, k.y, MZ); Q.push(0, k.r, k.y0 - k.y, k.r); }
  ip.geometry.dispose(); ip.geometry = new T.BufferGeometry(); ip.geometry.setAttribute('position', new T.Float32BufferAttribute(P, 3)); ip.geometry.setAttribute('aQ', new T.Float32BufferAttribute(Q, 2));
  yanan = 0; uYanH = 0; gelB = simdi; gelY = 1; durum = 'geliyor';
}
let simdi = 0, gelB = 0, gelY = 1;
const kiv = []; function kivilcim(x, y, n) { for (let i = 0; i < n; i++) { if (kiv.length > 78) kiv.shift(); const a = Math.random() * 6.28; kiv.push({ x, y, vx: Math.cos(a) * 1.3 * Math.random(), vy: 1 + Math.random() * 1.8, o: 1, d: .7 + Math.random() * .9 }); } }
function yak(k, gecik = 0) { if (k.h) return; k.h = 1; k.t = simdi + gecik; yanan++; }
function dokun(x, y, r) { let n = 0; for (const k of K) if (!k.h && (k.x - x) ** 2 + (k.y - y) ** 2 < r * r) { yak(k, Math.random() * .12); if (n++ < 2) kivilcim(k.x, k.y, 2); } if (n) { ses.kandil(n); $('ipucu').classList.add('az'); } kontrol(); }
function hepsi(hiz = .011) { if (durum !== 'hazir') return; const s = K.filter(k => !k.h).sort((a, b) => a.x - b.x); s.forEach((k, i) => yak(k, i * hiz * (sakin ? .3 : 1))); ses.sira(s.length, hiz); ipucu(false); kontrol(s.length * hiz); }
function kontrol(bek = 0) { if (durum !== 'hazir') return; if (yanan < K.length && yanan >= K.length * .93) { K.filter(k => !k.h).forEach((k, i) => yak(k, .15 + i * .05)); bek = .6; } if (yanan === K.length) { durum = 'tamam'; setTimeout(bitti, bek * 1000 + 900); } }

// ---- ekran yazıları ----
// İki hâl var. Masa: söz seç, adını yaz, gönder. Alan: gelen mahyayı parmağıyla yakan kişi.
const dok = matchMedia('(pointer: coarse)').matches, say_ = (a, b) => window.sayac?.olay(a, b), ADRES = 'https://raufenc.com/mahya/';
let hediye = null, gelen = null, prova = false, uyardi = false, zaman = 0; const kimden = $('kimden');
const goster = (id, a) => { $(id).classList.toggle('gizli', !a); if (a) olc(); }, ipucu = a => { goster('ipucu', a); if (a) $('ipucu').classList.remove('az'); };
async function karsila() { const h = hediye, ham = h.kimden; if (ham && !prova) { h.kimden = ''; const soru = denetle(ham, h.muhur), ilk = await Promise.race([soru, new Promise(r => setTimeout(r, 1800, 0))]); if (hediye !== h) return;
    if (ilk) { if (ilk.tamam) h.kimden = ham; } else soru.then(v => { if (!v?.tamam || hediye !== h) return; h.kimden = ham; if (durum === 'tamam') adYaz(ham); else $('davet').textContent = ham + ' sana bir mahya astı.'; }); }
  if (durum === 'tamam') return; $('hitap').textContent = h.kime ? h.kime + ',' : ''; $('hitap').hidden = !h.kime; $('davet').textContent = h.kimden ? h.kimden + ' sana bir mahya astı.' : 'Sana bir mahya asıldı.'; ipucu(true); }
function masaAc() { clearTimeout(zaman); ipucu(false); goster('son', false); masa = true; prova = false; hediye = null; $('bas').textContent = gelen ? 'Şimdi sen birine mahya as' : 'Sevdiğine bir mahya as'; $('haber').hidden = !gelen; $('prova').hidden = !!gelen; grupAc(SOZLER[soz].grup); { const e = $('soz-' + SOZLER[soz].id); e.checked = true; } kaydir(); adYaz(onay?.ad || ''); guncel(); goster('masa', true); }
function bitti() { if (masa) return; ipucu(false); const s = SOZLER[soz]; $('soz').textContent = s.ad; $('not').textContent = s.not; $('sira').textContent = prova ? 'Göndermeye dön' : 'Sen de birine as'; adYaz(hediye?.kimden || ''); goster('son', true); if (!prova) { gelen = { ...hediye, ad: s.ad, id: s.id }; $('bildir').hidden = !gelen.kimden; say_('hediye-acildi', s.id); } zaman = setTimeout(masaAc, 9000); }
function degis(i) { gelB = simdi; gelY = -1; durum = 'gidiyor'; K.forEach(k => { k.h = 0; }); clearTimeout(degis.z); degis.z = setTimeout(() => as(i), sakin ? 150 : masa ? 480 : 1900); }
$('sira').onclick = masaAc; $('bilgi').onclick = () => $('nedir').showModal(); $('hepsi').onclick = () => hepsi();
const GUN = gunun(), GRUP = [...new Set(SOZLER.map(s => s.grup))]; let grup = '';
function grupAc(ad) { if (ad === grup) return; grup = ad; for (const b of $('gruplar').children) b.setAttribute('aria-pressed', b.textContent === ad);
  const l = SOZLER.map((s, i) => [s, i]).filter(x => x[0].grup === ad).sort((a, b) => (b[0].id === GUN) - (a[0].id === GUN));
  $('sozs').replaceChildren(...l.map(([s, i]) => { const e = document.createElement('label'), g = document.createElement('input'), t = document.createElement('span'); g.type = 'radio'; g.name = 'soz'; g.id = 'soz-' + s.id; g.checked = i === soz; g.onchange = () => { soz = i; ses.ac(); degis(i); guncel(); kaydir(); }; t.textContent = s.ad; e.append(g, t); return e; })); $('sozs').scrollLeft = 0; if (masa) olc(); }
$('gruplar').replaceChildren(...GRUP.map(ad => { const b = document.createElement('button'); b.type = 'button'; b.textContent = ad; b.onclick = () => { grupAc(ad); kaydir(); const c = $('gruplar'); c.scrollTo({ left: b.offsetLeft - (c.clientWidth - b.offsetWidth) / 2, behavior: sakin ? 'auto' : 'smooth' }); }; return b; }));
const kaydir = () => { const c = $('sozs'), l = c.querySelector('input:checked')?.parentNode; if (l) c.scrollTo({ left: l.offsetLeft - (c.clientWidth - l.offsetWidth) / 2, behavior: sakin ? 'auto' : 'smooth' }); };
// Ad önce denetlenir, sonra yanar. onay: kandilleri yanan ad ve mührü.
let onay = null, denZ = 0, sira = 0; const sakla = v => { try { v ? localStorage.setItem('mahya-ad', JSON.stringify(v)) : localStorage.removeItem('mahya-ad'); } catch (e) {} };
try { const v = JSON.parse(localStorage.getItem('mahya-ad') || 'null'); if (v?.ad && v.muhur) { onay = { ad: temizle(v.ad), muhur: String(v.muhur) }; kimden.value = onay.ad; } } catch (e) { sakla(null); }
const ileti = () => ({ yazi: 'Sana bir mahya astım. Ne yazdığını görmek için kandilleri yak:', bag: ADRES + '#' + yaz(SOZLER[soz].id, '', onay?.ad || '', onay?.muhur || '') });
function guncel() { const m = ileti(); $('wa').href = 'https://wa.me/?text=' + encodeURIComponent(m.yazi + '\n' + m.bag); if (gelen) $('haber').href = 'https://wa.me/?text=' + encodeURIComponent(`Astığın mahyanın kandillerini yaktım: “${gelen.ad}” 🌙`); }
const soyle = t => { $('bas').textContent = t; };
async function sor() { clearTimeout(denZ); const ham = kimden.value, t = temizle(ham), no = ++sira; if (!ham.trim()) { onay = null; adYaz(''); guncel(); sakla(null); return; } if (onay && onay.ad === t) return;
  soyle('Kandiller adın için hazırlanıyor…'); kimden.setAttribute('aria-busy', 'true'); const v = await denetle(t); if (no !== sira) return; kimden.removeAttribute('aria-busy');
  if (v?.tamam) { onay = { ad: t, muhur: v.muhur }; uyardi = false; sakla(onay); if (masa) adYaz(t); soyle('Güzel. Şimdi gönder.'); say_('ad', 'yandi'); }
  else { onay = null; adYaz(''); uyardi = false; soyle(v ? 'Bunu yakamıyoruz. Adını ya da mahlasını yazar mısın?' : 'Adına şu an bakamadık. Adsız da gönderebilirsin.'); if (!v) uyardi = true; say_('ad', v ? 'yanmadi' : 'denetim-yok'); } guncel(); }
kimden.oninput = () => { sira++; clearTimeout(denZ); if (onay && onay.ad !== temizle(kimden.value)) { onay = null; adYaz(''); guncel(); } denZ = setTimeout(sor, kimden.value.trim() ? 1100 : 0); };
kimden.addEventListener('change', () => { if (kimden.value.trim()) sor(); });
$('gform').onsubmit = e => { e.preventDefault(); kimden.blur(); };
const adsiz = e => { if (onay || uyardi) return false; e.preventDefault(); if (kimden.getAttribute('aria-busy')) return true; uyardi = true; if (kimden.value.trim()) { sor(); return true; } soyle('Adını yaz ki kimden geldiğini bilsin.'); kimden.focus(); return true; };
const gitti = y => { say_('asildi', SOZLER[soz].id); say_('yol', y); };
$('wa').onclick = e => { if (!adsiz(e)) gitti('whatsapp'); };
$('baska').textContent = navigator.share ? 'Başka yoldan' : 'Bağlantıyı kopyala';
$('baska').onclick = async e => { if (adsiz(e)) return; const m = ileti(), b = $('baska'); try { if (navigator.share) await navigator.share({ text: m.yazi, url: m.bag }); else { await navigator.clipboard.writeText(m.yazi + '\n' + m.bag); b.textContent = 'Kopyalandı'; setTimeout(() => { b.textContent = 'Bağlantıyı kopyala'; }, 2200); } gitti('baska'); } catch (x) {} };
$('prova').onclick = () => { prova = true; masa = false; goster('masa', false); hediye = { kimden: onay?.ad || '' }; adYaz(''); degis(soz); setTimeout(karsila, 1900); };
$('bildir').onclick = async () => { const b = $('bildir'); b.disabled = true; b.textContent = await bildirAd(gelen.kimden, gelen.id) ? 'Bildirildi, teşekkür ederiz.' : 'Şu an bildirilemedi.'; };
document.querySelectorAll('dialog').forEach(d => d.addEventListener('click', e => { if (e.target === d || e.target.closest('.kapat')) d.close(); }));
$('sesd').onclick = () => { const a = ses.cevir(); $('sesd').setAttribute('aria-pressed', a); $('sesd').textContent = a ? 'Ses açık' : 'Ses kapalı'; };

// ---- kadraj: dik çizgiler dik kalsın diye kamera yatay bakar, çerçeve kaydırılır ----
let W = 1, H = 1, kad = [0, 0, 0, 0], dpr = Math.min(devicePixelRatio || 1, 2), gx = 0;
function frus(c, l, r, b, t) { const n = 2, f = 900; c.projectionMatrix.makePerspective(l * n, r * n, t * n, b * n, n, f); c.projectionMatrixInverse.copy(c.projectionMatrix).invert(); }
// altF: alttaki yazı bölümünün ekrandaki payı; kayıklar hep onun üstünde kalır.
let altF = .2, altH = .2, kadF = .2;
function olc() { const e = [...document.querySelectorAll('.alt:not(.gizli)')].reduce((m, x) => Math.max(m, x.id === 'masa' ? x.offsetHeight - 6 : x.offsetHeight * .8), 0); altH = Math.min(.46, Math.max(.16, e / innerHeight)); }
function kadraj(f = altF) { kadF = f; const a = W / H, top = Math.max(.455 / a, .665 / (1 - f)), t = Math.min(.74, top * (1 - f) - .1), yy = top * a / 2; kad = [-yy, yy, t - top, t];
  U.uKad.value.set(...kad); U.uKadY.value.set(-yy * 1.05, yy * 1.05, -.004, Math.max(-(t - top) * 1.12 + .03, .2));
  a < 1.25 ? U.uAy.value.set(-.055, Math.min(t - .085, .56)) : U.uAy.value.set(-Math.min(yy * .74, .42), t - .11); U.uPiks.value = U.uPx.value = top / H / Math.min(R.getPixelRatio(), 2); return top; }
function boyut(w = innerWidth, h = innerHeight, d = dpr, f) { W = w; H = h; R.setPixelRatio(d); R.setSize(w, h, false); if (f == null) olc(); const top = kadraj(f); hedef.setSize(Math.round(w * d * .6), Math.round(h * d * .6 * Math.min(1, U.uKadY.value.w / top * 1.5))); }
addEventListener('resize', () => { if (document.activeElement === kimden && innerWidth === W) return; boyut(); }); kimden.addEventListener('blur', () => setTimeout(() => boyut(), 300));

// ---- dokunma ----
const el = { x: 0, y: -99, hx: 0, hy: 0, var: 0, son: -9 };
function yer(e) { const r = tuval.getBoundingClientRect(), u = (e.clientX - r.left) / r.width, v = (e.clientY - r.top) / r.height, d = CAM.z - MZ; return [cam.position.x + (kad[0] + (kad[1] - kad[0]) * u) * d, cam.position.y + (kad[3] + (kad[2] - kad[3]) * v) * d, e.pointerType === 'mouse']; }
let onc = null;
function gez(e) { const [x, y, f] = yer(e); const yy = f ? y : y + 1.6; el.hx = x; el.hy = yy; if (!el.var) { el.x = x; el.y = yy; } el.var = 1; el.son = simdi; KU.uRuz.value.y = x; KU.uRuz.value.z = Math.min(1.3, KU.uRuz.value.z + .05);
  if (durum === 'hazir') { const a = onc || [x, yy], n = Math.ceil(Math.hypot(x - a[0], yy - a[1]) / 1.4) + 1; for (let i = 1; i <= n; i++) dokun(a[0] + (x - a[0]) * i / n, a[1] + (yy - a[1]) * i / n, 2.25); } onc = [x, yy];
  if (y < 0 && e.type === 'pointerdown') suya(e); }
let hi = 0; function suya(e) { const r = tuval.getBoundingClientRect(), tx = kad[0] + (kad[1] - kad[0]) * (e.clientX - r.left) / r.width, ty = -(kad[3] + (kad[2] - kad[3]) * (e.clientY - r.top) / r.height); if (ty < .02) return; const z = CAM.y / ty; U.uHalka.value[hi++ % 6].set(tx * z + cam.position.x, CAM.z - z, simdi, 1); }
tuval.addEventListener('pointerdown', e => { onc = null; ses.ac(); gez(e); }); tuval.addEventListener('pointermove', e => { if (e.pointerType === 'mouse' || e.buttons) gez(e); gx = e.clientX / innerWidth - .5; });
for (const o of ['pointerup', 'pointercancel', 'pointerleave']) tuval.addEventListener(o, e => { onc = null; if (e.pointerType !== 'mouse' || o === 'pointerleave') el.var = 0; });
addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target === document.body) { e.preventDefault(); hepsi(); } });

// ---- döngü ----
let gozX = 0;
function adim(dt) {
  simdi += dt; adAdim(dt); U.uT.value = simdi; const g = Math.min(1, (simdi - gelB) / (sakin ? .1 : masa ? (gelY > 0 ? 1.35 : .5) : gelY > 0 ? 3.4 : 1.8)); KU.uGel.value = gelY > 0 ? g : 1 - g; if (durum === 'geliyor' && g >= 1) { durum = 'hazir'; if (masa) hepsi(.0045); }
  altF = yum(altF, altH, 3, dt);
  let top = 0; for (const k of K) { const a = simdi - k.t; let v = k.i; if (k.h) { if (a > 0) v = a < .12 ? a / .12 * 1.9 : 1 + .9 * Math.exp(-(a - .12) * 4.2); } else v = yum(v, 0, 5, dt); k.i = v; top += Math.min(v, 1); ka.aI.setX(k.j, v); } ka.aI.needsUpdate = true;
  const o = K.length ? top / K.length : 0; U.uYan.value = yum(U.uYan.value, o, 2.2, dt); U.uGece.value = yum(U.uGece.value, .18 + .82 * Math.min(1, o * 1.1), .9, dt);
  KU.uRuz.value.z = yum(KU.uRuz.value.z, 0, 1.6, dt);
  gozX = yum(gozX, sakin ? 0 : gx * 7 + Math.sin(simdi * .11) * 1.4, 1.5, dt); const gir = sakin ? 1 : 1 - Math.pow(1 - Math.min(1, simdi / 4.5), 3); cam.position.set(gozX, CAM.y - (1 - gir) * 3.6, CAM.z + (1 - gir) * 16);
  KAYIK.forEach((k, i) => { const x = ((k.x + k.v * simdi + 110) % 220 + 220) % 220 - 110; k.m.position.set(x, .12 + Math.sin(simdi * .9 + i * 2) * .1, k.z); k.m.rotation.z = Math.sin(simdi * .7 + i) * .025; U.uFener.value[i].set(x + k.y * 3, 2.7 + k.m.position.y, k.z); });
  let n = 0; const koy = (x, y, z, b, p, t) => { sA.setXYZW(n, x, y, z, b); sB.setXY(n, p, t); n++; }; U.uFener.value.forEach(f => koy(f.x, f.y, f.z, 2.1, .9 + .1 * Math.sin(simdi * 7 + f.z), 0));
  el.x = yum(el.x, el.hx, 22, dt); el.y = yum(el.y, el.hy, 22, dt); el.p = yum(el.p || 0, el.var && durum === 'hazir' ? 1 : 0, 9, dt); koy(el.x, el.y, MZ + 1, 3.1, el.p, 1);
  for (let i = kiv.length - 1; i >= 0; i--) { const k = kiv[i]; k.o -= dt / k.d; if (k.o <= 0) { kiv.splice(i, 1); continue; } k.vx += Math.sin(simdi * 5 + i) * dt * 2; k.x += k.vx * dt; k.y += k.vy * dt; koy(k.x, k.y, MZ + .6, .13 * k.o + .03, k.o * k.o, 2); } sg.instanceCount = n; sA.needsUpdate = sB.needsUpdate = true;
}
function ciz() {
  if (W === innerWidth && Math.abs(kadF - altF) > .0008) kadraj();
  cam.updateMatrixWorld(); frus(cam, ...kad); U.uCam.value.copy(cam.position);
  const ky = U.uKadY.value; yan.position.set(cam.position.x, -cam.position.y, cam.position.z); yan.updateMatrixWorld(); frus(yan, ky.x, ky.y, ky.z, ky.w);
  U.uSon.value = 0; gokK.value.copy(ky); R.setRenderTarget(hedef); R.clear(); R.render(ark, yan); R.render(ust, yan); R.render(isk, yan);
  R.setRenderTarget(null); U.uSon.value = 1; gokK.value.set(...kad); R.clear(); R.render(ark, cam); R.render(suS, cam); R.render(ust, cam); R.render(isk, cam);
}
// yavaş cihazda çözünürlük kendiliğinden düşer
let son = 0, say = 0, sure = 0; function don(t) { const dt = Math.min(.05, (t - son) / 1000 || .016); say++; sure += t - son; son = t; if (say === 50) { const ort = sure / say; if (simdi > 2 && ort > 27 && dpr > .9) { dpr = Math.max(.85, dpr * .8); boyut(); } say = sure = 0; } adim(dt); ciz(); requestAnimationFrame(don); }

// ---- resim (WhatsApp durumu ve hikâye boyu) ----
export function resim(gw = 1080, gh = 1920, yazili = true) {
  const w = W, h = H, c = document.createElement('canvas'), x = c.getContext('2d'); c.width = gw; c.height = gh; boyut(gw, gh, 1, .2); ciz(); x.drawImage(tuval, 0, 0); boyut(w, h); ciz();
  if (yazili) { x.textAlign = 'center'; x.shadowColor = '#06101f'; x.shadowBlur = 22; x.fillStyle = '#f6e7cc'; x.font = '50px Marcellus, serif'; x.fillText(SOZLER[soz].not, gw / 2, gh - 250, gw - 120); x.font = '30px "Alegreya Sans", sans-serif'; x.globalAlpha = .72; x.fillText('raufenc.com/mahya', gw / 2, gh - 130); }
  return new Promise(r => c.toBlob(r, 'image/jpeg', .92));
}
(async () => { const d = DENEME && window.claude?.use ? await window.claude.use('downloads').catch(() => null) : null, b = $('resim'), ad = 'mahya.jpg';
  if (DENEME && !d) return; b.hidden = false; b.onclick = async () => { const bl = await resim(); say_('resim', SOZLER[soz].id); try { if (d) return await d.save({ filename: ad, data: bl }); const f = new File([bl], ad, { type: bl.type }); if (dok && navigator.canShare?.({ files: [f] })) return await navigator.share({ files: [f] }); const a = document.createElement('a'); a.href = URL.createObjectURL(bl); a.download = ad; a.click(); } catch (e) {} }; })();

boyut(); altF = altH; U.uGece.value = .18; { const h = oku(window.HEDIYE ?? location.hash), i = SOZLER.findIndex(s => s.id === (h?.id || GUN)); if (h && i >= 0) hediye = h; else masa = true; as(Math.max(0, i)); hediye ? karsila() : masaAc(); }
addEventListener('hashchange', () => { const h = oku(location.hash), i = h ? SOZLER.findIndex(s => s.id === h.id) : -1; if (i < 0) return; hediye = h; prova = masa = false; clearTimeout(zaman); goster('masa', false); goster('son', false); adYaz(''); degis(i); setTimeout(karsila, 1900); });
window.mahya = { adim, ciz, hepsi, dokun, degis, boyut, adYaz, K: () => K, resim, yaz, durum: () => durum };
if (!window.DUR) requestAnimationFrame(t => { son = t; don(t); });
