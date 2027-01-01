import * as T from 'three';
import { camiGeo, pencereGeo, sehir, kayikGeo, yamac, MX, MZ, SEREFE } from './cami.js';
import * as B from './boya.js';
import { diz } from './harfler.js';
import { SOZLER, gunun } from './sozler.js';
import { yaz, oku, temizle } from './hediye.js';
import { ses } from './ses.js';

const $ = id => document.getElementById(id), tuval = $('gece');
const sakin = matchMedia('(prefers-reduced-motion: reduce)').matches;
let R; try { R = new T.WebGLRenderer({ canvas: tuval, antialias: true, powerPreference: 'high-performance' }); } catch (e) { document.body.classList.add('yok'); throw e; }
R.outputColorSpace = T.LinearSRGBColorSpace; R.autoClear = false;
const CAM = new T.Vector3(0, 6.2, 150), cam = new T.PerspectiveCamera(), yan = new T.PerspectiveCamera();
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
const kg = kayikGeo(), KAYIK = [[-17, 70, .55, 1], [34, 44, -.42, -1], [-62, 52, .3, 1]].map(([x, z, v, y]) => { const m = new T.Mesh(kg, yapi); m.position.set(x, 0, z); m.scale.x = y; ust.add(m); return { m, v, z, x, y }; });
// su
const hedef = new T.WebGLRenderTarget(4, 4, { type: T.HalfFloatType, generateMipmaps: false });
const su = new T.Mesh(new T.PlaneGeometry(700, 126, 20, 40).rotateX(-Math.PI / 2).translate(0, 0, 85), mat(B.suV, B.suF, { tYan: { value: hedef.texture } })); suS.add(su);

// ışıklı parçalar: kandiller, fenerler, kıvılcım, ateş
const kare = new T.PlaneGeometry(2, 2), EN = 420;
const ka = { aK: new T.InstancedBufferAttribute(new Float32Array(EN * 4), 4), aY: new T.InstancedBufferAttribute(new Float32Array(EN * 3), 3), aI: new T.InstancedBufferAttribute(new Float32Array(EN), 1) };
const kgeo = new T.InstancedBufferGeometry(); kgeo.index = kare.index; kgeo.setAttribute('position', kare.attributes.position); for (const k in ka) { ka[k].setUsage(T.DynamicDrawUsage); kgeo.setAttribute(k, ka[k]); }
const KU = { uGel: { value: 0 }, uBoy: { value: 2.3 }, uRuz: { value: new T.Vector3(1, 0, 0) }, uMX: { value: MX - 1.6 } };
const kan = new T.Mesh(kgeo, mat(B.kanV, B.kanF, KU, { blending: T.AdditiveBlending, depthWrite: false, transparent: true })); kan.frustumCulled = false; isk.add(kan);
// ipler
const ipM = new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { ...U, ...KU }, vertexShader: `attribute vec2 aQ; varying float vA; uniform float uT,uGel,uMX; uniform vec3 uRuz; void main(){ vec3 p=position; float L=aQ.x; float sal=(sin(uT*.9+p.x*.13)*.6+sin(uT*1.7+p.x*.21)*.25)*uRuz.x+exp(-pow((p.x-uRuz.y)*.22,2.))*uRuz.z*sin(uT*5.); p.x+=sal*L*.012; float s=smoothstep(.55,1.,clamp(uGel*1.55-aQ.y*.55,0.,1.)); p.y+=L*(1.-s); vA=L<0.?1.:(L>0.?.35:.6)*s; if(aQ.y<0.) vA=1.; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,
  fragmentShader: `varying float vA; uniform float uYan; void main(){ gl_FragColor=vec4(mix(vec3(.30,.33,.42),vec3(.62,.42,.25),uYan),vA*.55); }` });
const ip = new T.LineSegments(new T.BufferGeometry(), ipM); ip.frustumCulled = false; isk.add(ip);
// serbest ışıklar (fener, parmaktaki ateş, kıvılcım)
const SN = 90, sg = new T.InstancedBufferGeometry(); sg.index = kare.index; sg.setAttribute('position', kare.attributes.position); const sA = new T.InstancedBufferAttribute(new Float32Array(SN * 4), 4), sB = new T.InstancedBufferAttribute(new Float32Array(SN * 2), 2); sg.setAttribute('aA', sA); sg.setAttribute('aB', sB);
const ser = new T.Mesh(sg, mat(`attribute vec4 aA; attribute vec2 aB; varying vec2 vU,vB; uniform float uPiks; void main(){ vU=position.xy; vB=aB; vec4 v=viewMatrix*vec4(aA.xyz,1.); v.xy+=position.xy*max(aA.w,aB.y>1.5?uPiks*-v.z*2.5:0.); gl_Position=projectionMatrix*v; }`,
  `varying vec2 vU,vB; uniform float uT; void main(){ float l=length(vU); if(l>1.||vB.x<=0.) discard; vec3 c; if(vB.y<.5){ float s=pow(1.-l,3.); c=vec3(1.,.5,.16)*s*.8+vec3(1.3,1.,.6)*smoothstep(.16,.04,l); } else if(vB.y<1.5){ vec2 a=vU*vec2(3.2,2.2)-vec2(sin(uT*9.+vU.y*6.)*.07*(vU.y+.3),0.); a.x*=1.+max(a.y,0.)*1.6; float f=smoothstep(.62,.18,length(a*vec2(1.,a.y>0.?.62:1.35))); c=f*vec3(1.6,.75,.18)+smoothstep(.34,.05,length(a*vec2(1.2,a.y>0.?.8:1.3)+vec2(0.,.05)))*vec3(1.1,1.,.75)+pow(1.-l,2.4)*vec3(1.,.48,.14)*.55; } else c=vec3(1.6,.8,.3)*smoothstep(1.,.2,l); gl_FragColor=vec4(c*vB.x,1.); }`, {}, { blending: T.AdditiveBlending, depthWrite: false, transparent: true })); ser.frustumCulled = false; isk.add(ser);

// ---- söz asmak ----
const halat = x => SEREFE + .9 - 2.6 * (1 - (x / MX) ** 2); // iki şerefe arasındaki ip
let K = [], soz = 0, yanan = 0, durum = 'bekle', uYanH = 0;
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
const dok = matchMedia('(pointer: coarse)').matches, yol = dok ? 'Parmağını gezdir, kandilleri yak.' : 'Fareyi üstünde gezdir, kandilleri yak.';
const say_ = (a, b) => window.sayac?.olay(a, b), ADRES = 'https://raufenc.com/mahya/';
let hediye = null, prova = false, secili = 0;
const ipucu = a => { $('ipucu').classList.toggle('gizli', !a); if (a) $('ipucu').classList.remove('az'); };
function karsila() { const h = hediye; $('hitap').textContent = h?.kime ? h.kime + ',' : ''; $('hitap').hidden = !h?.kime; $('davet').textContent = h ? (h.kimden ? h.kimden + (h.siz ? ' size' : ' sana') + ' bir mahya astı.' : 'Sana bir mahya asıldı.') : 'İki minarenin arasında bir söz asılı.'; $('nasil').textContent = h ? 'Ne yazdığını görmek için kandilleri yak.' : yol; ipucu(true); }
function bitti() { ipucu(false); const s = SOZLER[soz]; $('soz').textContent = s.ad; $('not').textContent = s.not; $('imza').textContent = hediye?.kimden || ''; $('imza').hidden = !hediye?.kimden; $('birine').textContent = prova ? 'Göndermeye dön' : hediye ? 'Sen de birine as' : 'Sevdiğine mahya as'; $('haber').hidden = !hediye || prova || DENEME; $('haber').href = 'https://wa.me/?text=' + encodeURIComponent(`Astığın mahyanın kandillerini yaktım: “${s.ad}” 🌙`); $('son').classList.remove('gizli'); say_(hediye && !prova ? 'hediye-acildi' : 'yakildi', s.id); }
function yeni(i, h = null) { hediye = h; $('son').classList.add('gizli'); kapat(); gelB = simdi; gelY = -1; durum = 'gidiyor'; K.forEach(k => { k.h = 0; }); setTimeout(() => { as(i); karsila(); }, sakin ? 200 : 1900); }
$('bilgi').onclick = () => ac('nedir'); $('hepsi').onclick = () => hepsi();
// gönderme kâğıdı
$('liste').replaceChildren(...SOZLER.map((s, i) => { const l = document.createElement('label'), r = document.createElement('input'), t = document.createElement('span'); r.type = 'radio'; r.name = 'soz'; r.id = 'soz-' + s.id; r.value = i; r.onchange = () => { secili = i; guncel(); }; t.textContent = s.ad; l.append(r, t); return l; }));
const kime = $('kime'), kimden = $('kimden'); try { kimden.value = localStorage.getItem('mahya-ad') || ''; } catch (e) {}
function ileti() { const k = temizle(kime.value); return { bag: ADRES + '#' + yaz(SOZLER[secili].id, kime.value, kimden.value), yazi: (k ? k + ', sana' : 'Sana') + ' bir mahya astım. Ne yazdığını görmek için kandilleri yak:' }; }
function guncel() { const m = ileti(); $('onizle').textContent = m.yazi; $('wa').href = 'https://wa.me/?text=' + encodeURIComponent(m.yazi + '\n' + m.bag); }
kime.oninput = kimden.oninput = guncel;
const gitti = y => { try { localStorage.setItem('mahya-ad', temizle(kimden.value)); } catch (e) {} say_('asildi', SOZLER[secili].id); say_('yol', y); };
$('birine').onclick = () => { if (!prova) { secili = hediye || soz ? soz : 2; kime.value = ''; } prova = false; $('soz-' + SOZLER[secili].id).checked = true; guncel(); ac('gonder'); };
$('wa').onclick = () => gitti('whatsapp'); $('kopya').onclick = async () => { const m = ileti(); try { await navigator.clipboard.writeText(m.yazi + '\n' + m.bag); $('kopya').textContent = 'Kopyalandı'; setTimeout(() => { $('kopya').textContent = 'Kopyala'; }, 2200); gitti('kopya'); } catch (e) { $('kopya').textContent = 'Kopyalanamadı'; } };
if (navigator.share && !DENEME) { $('baska').hidden = false; $('baska').onclick = async () => { const m = ileti(); try { await navigator.share({ text: m.yazi, url: m.bag }); gitti('paylas'); } catch (e) {} }; }
if (DENEME) { $('yollar').hidden = true; $('prova').className = 'asil'; $('deneme').hidden = false; }
$('prova').onclick = () => { prova = true; yeni(secili, { kime: temizle(kime.value), kimden: temizle(kimden.value) }); };
$('gform').onsubmit = e => e.preventDefault();
function ac(id) { $(id).showModal(); $(id).scrollTop = 0; } function kapat() { document.querySelectorAll('dialog[open]').forEach(d => d.close()); }
document.querySelectorAll('dialog').forEach(d => d.addEventListener('click', e => { if (e.target === d || e.target.closest('.kapat')) d.close(); }));
$('sesd').onclick = () => { const a = ses.cevir(); $('sesd').setAttribute('aria-pressed', a); $('sesd').textContent = a ? 'Ses açık' : 'Ses kapalı'; };

// ---- kadraj: dik çizgiler dik kalsın diye kamera yatay bakar, çerçeve kaydırılır ----
let W = 1, H = 1, kad = [0, 0, 0, 0], dpr = Math.min(devicePixelRatio || 1, 2), gx = 0;
function frus(c, l, r, b, t) { const n = 2, f = 900; c.projectionMatrix.makePerspective(l * n, r * n, t * n, b * n, n, f); c.projectionMatrixInverse.copy(c.projectionMatrix).invert(); }
function boyut(w = innerWidth, h = innerHeight, d = dpr) {
  W = w; H = h; R.setPixelRatio(d); R.setSize(w, h, false); const a = w / h, top = Math.max(.735, .455 / a), t = .565 + (top - .735) * .32, yy = top * a / 2; kad = [-yy, yy, t - top, t];
  U.uKad.value.set(...kad); const ky = [-yy * 1.05, yy * 1.05, -.004, Math.max(-(t - top) * 1.12 + .03, .2)]; U.uKadY.value.set(...ky);
  a < 1.25 ? U.uAy.value.set(-.055, Math.min(t - .085, .56)) : U.uAy.value.set(-Math.min(yy * .74, .42), t - .11); U.uPiks.value = U.uPx.value = top / h / Math.min(d, 2) * 1.0;
  hedef.setSize(Math.round(w * d * .6), Math.round(h * d * .6 * Math.min(1, (ky[3]) / top * 1.5)));
}
addEventListener('resize', () => boyut());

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
const yum = (a, b, h, dt) => a + (b - a) * (1 - Math.exp(-h * dt)); let gozX = 0;
function adim(dt) {
  simdi += dt; U.uT.value = simdi; const g = Math.min(1, (simdi - gelB) / (sakin ? .1 : gelY > 0 ? 3.4 : 1.8)); KU.uGel.value = gelY > 0 ? g : 1 - g; if (durum === 'geliyor' && g >= 1) durum = 'hazir';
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
  cam.updateMatrixWorld(); frus(cam, ...kad); U.uCam.value.copy(cam.position);
  const ky = U.uKadY.value; yan.position.set(cam.position.x, -cam.position.y, cam.position.z); yan.updateMatrixWorld(); frus(yan, ky.x, ky.y, ky.z, ky.w);
  U.uSon.value = 0; gokK.value.copy(ky); R.setRenderTarget(hedef); R.clear(); R.render(ark, yan); R.render(ust, yan); R.render(isk, yan);
  R.setRenderTarget(null); U.uSon.value = 1; gokK.value.set(...kad); R.clear(); R.render(ark, cam); R.render(suS, cam); R.render(ust, cam); R.render(isk, cam);
}
// yavaş cihazda çözünürlük kendiliğinden düşer
let son = 0, say = 0, sure = 0; function don(t) { const dt = Math.min(.05, (t - son) / 1000 || .016); say++; sure += t - son; son = t; if (say === 50) { const ort = sure / say; if (simdi > 2 && ort > 27 && dpr > .9) { dpr = Math.max(.85, dpr * .8); boyut(); } say = sure = 0; } adim(dt); ciz(); requestAnimationFrame(don); }

// ---- resim (WhatsApp durumu ve hikâye boyu) ----
export function resim(gw = 1080, gh = 1920, yazili = true) {
  const w = W, h = H, c = document.createElement('canvas'), x = c.getContext('2d'); c.width = gw; c.height = gh; boyut(gw, gh, 1); ciz(); x.drawImage(tuval, 0, 0); boyut(w, h); ciz();
  if (yazili) { x.textAlign = 'center'; x.shadowColor = '#06101f'; x.shadowBlur = 22; x.fillStyle = '#f6e7cc'; x.font = '50px Marcellus, serif'; x.fillText(SOZLER[soz].not, gw / 2, gh - 300, gw - 120); if (hediye?.kimden) { x.font = '40px Marcellus, serif'; x.fillText(hediye.kimden, gw / 2, gh - 236); } x.font = '30px "Alegreya Sans", sans-serif'; x.globalAlpha = .72; x.fillText('raufenc.com/mahya', gw / 2, gh - 130); }
  return new Promise(r => c.toBlob(r, 'image/jpeg', .92));
}
(async () => { const d = DENEME && window.claude?.use ? await window.claude.use('downloads').catch(() => null) : null, b = $('resim'), ad = 'mahya.jpg';
  if (DENEME && !d) return; b.hidden = false; b.onclick = async () => { const bl = await resim(); say_('resim', SOZLER[soz].id); try { if (d) return await d.save({ filename: ad, data: bl }); const f = new File([bl], ad, { type: bl.type }); if (dok && navigator.canShare?.({ files: [f] })) return await navigator.share({ files: [f] }); const a = document.createElement('a'); a.href = URL.createObjectURL(bl); a.download = ad; a.click(); } catch (e) {} }; })();

boyut(); U.uGece.value = .18; { const h = oku(window.HEDIYE ?? location.hash) || (DENEME ? { id: 'kandil', kime: 'Rauf Bey', kimden: 'Claude', siz: 1 } : null), i = SOZLER.findIndex(s => s.id === (h?.id || gunun())); if (h && i >= 0) hediye = h; as(Math.max(0, i)); karsila(); }
addEventListener('hashchange', () => { const h = oku(location.hash), i = h ? SOZLER.findIndex(s => s.id === h.id) : -1; if (i >= 0) { prova = false; yeni(i, h); } });
window.mahya = { adim, ciz, hepsi, dokun, yeni, boyut, K: () => K, resim, yaz, durum: () => durum };
if (!window.DUR) requestAnimationFrame(t => { son = t; don(t); });
