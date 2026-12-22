/* derin.js: tek kareyi, derinlik haritasıyla içinde kamera gezen bir sahneye çevirir. Bağımlılığı yoktur.
   var e = DERIN.yap("v/s1", tanim)  ->  <canvas>; e.play() sürekli döner, e.cek(planNo, süre) bir çekim oynatır, e.pause() durur.
   tanim: {g: derinlik gücü, k: yana kayma, e: [canlandırmalar], p: [[x0,y0,yakınlık0, x1,y1,yakınlık1], ...], a: kapak planı}
   Konumlar resimde 0..1, soldan ve üstten. WebGL yoksa yap() null döner, sayfa düz resme düşer. */
(function(){
"use strict";
var GL, cv, oldu = null, ag, PR = {}, acik = [], raf = 0, kalite = 1, sayac = 0, toplam = 0, GX = 384, GY = 256, A = 1.5, QU = .2;
var fare = {x:0, y:0, hx:0, hy:0}, az = window.matchMedia && matchMedia("(prefers-reduced-motion:reduce)").matches;
addEventListener("pointermove", function(o){ if(o.pointerType === "touch") return; fare.hx = 2*o.clientX/innerWidth-1; fare.hy = 2*o.clientY/innerHeight-1; }, {passive:true});
if(window.DeviceOrientationEvent && !DeviceOrientationEvent.requestPermission) addEventListener("deviceorientation", function(o){ if(o.gamma == null) return; fare.hx = Math.max(-1, Math.min(1, o.gamma/28)); fare.hy = Math.max(-1, Math.min(1, (o.beta-45)/34)); });

/* ---- gölgelendirici ---- */
var TEPE = "attribute vec2 p;attribute float d;uniform vec3 C;uniform vec2 O;uniform vec4 V;uniform float F,G;varying vec2 u,n;varying float w;"+
"void main(){float q=mix(F,mix("+QU.toFixed(2)+",1.,d),G),Z=1./q;vec2 x=(p*2.-1.)*vec2("+A.toFixed(2)+",1.);"+
"vec2 s=(x*Z-C.xy-O)/(Z-C.z)+O*F/(1.-C.z*F);n=vec2((s.x-V.x)*V.z,(s.y-V.y)*V.w);u=p;w=d;gl_Position=vec4(n.x,-n.y,1.-2.*q*.98,1.);}";
var BAS = "#ifdef GL_FRAGMENT_PRECISION_HIGH\nprecision highp float;\n#else\nprecision mediump float;\n#endif\n"+
"uniform sampler2D T,D,M;uniform float t,Y,K,S;uniform vec2 O;varying vec2 u,n;varying float w;"+
"float h1(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}"+
"float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}"+
/* ışık pırıltısı: her düğümü kendi hızında salınan bir ağ; ışığın içinde halka ya da kare izi bırakmaz */
"float sa(vec2 i){float h=h1(i);return sin(t*(1.1+1.9*h)+h*43.);}"+
"float n3(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(sa(i),sa(i+vec2(1,0)),f.x),mix(sa(i+vec2(0,1)),sa(i+1.),f.x),f.y);}"+
"float ov(vec2 p,vec2 c,vec2 r){vec2 q=(p-c)/r;return exp(-dot(q,q)*1.6);}"+
"float ku(vec2 p,vec4 r,float s){vec2 a=smoothstep(r.xy-s,r.xy+s,p)*(1.-smoothstep(r.zw-s,r.zw+s,p));return a.x*a.y;}"+
/* yağmur: üç katman ince çizgi, öndeki nesnenin arkasında kalır */
"float yag(vec2 p,float eg){float s=0.;for(int i=0;i<4;i++){float f=float(i),o=1.+f*.55;vec2 q=p*o+O*(3.-f)*.6;q.x+=q.y*eg;q*=vec2(34.,1.9);float k=h1(vec2(floor(q.x),f*7.));q.y-=t*(5.4-f*.5)+k*40.;vec2 c=fract(q);float r=h1(vec2(floor(q.x),floor(q.y)+f*13.));s+=step(.62,r)*smoothstep(.5,.0,abs(c.x-.5)*(5.+f*1.5))*smoothstep(0.,.08,c.y)*smoothstep(.62,.08,c.y)*step(w,1.02-f*.22)*(1.-f*.17);}return s;}"+
"float karr(vec2 p){float s=0.;for(int i=0;i<5;i++){float f=float(i),o=3.2+f*2.1;vec2 q=p*o+O*(4.-f);q.y-=t*(.62+.1*f);q.x+=sin(t*.5+f*2.+q.y*.8)*.35;vec2 g=floor(q),c=fract(q)-.5;float r=h1(g+f*17.);vec2 m=(vec2(h1(g+3.1),h1(g+7.7))-.5)*.6;float b=.05+.055*r;s+=step(.45,r)*smoothstep(b,b*.25,length(c-m))*step(w,1.02-f*.2)*(1.-f*.13);}return s;}"+
"float toz(vec2 p){float s=0.;for(int i=0;i<4;i++){float f=float(i),o=4.+f*2.6;vec2 q=p*o+O*(4.-f)*1.4+vec2(sin(t*.11+f)*.7,t*(.05+.022*f));vec2 g=floor(q),c=fract(q)-.5;float r=h1(g+f*31.);vec2 m=(vec2(h1(g+1.3),h1(g+5.9))-.5)*.62+.1*vec2(sin(t*.7+r*30.),cos(t*.5+r*20.));float b=.014+.036*r*r;s+=step(.35,r)*smoothstep(b,0.,length(c-m))*(.45+.55*sin(t*(.7+r)+r*40.));}return s;}";
function f(x){ x = +x; return x === Math.floor(x) ? x.toFixed(1) : ""+x; }
function yer(p, i){ return "ov(a,vec2("+f(p[i])+","+f(p[i+1])+"),vec2("+f(p[i+2])+","+f(p[i+3])+"))"; }
/* her canlandırma: [ne zaman, kod]. 0: yer değiştirme (resim okunmadan önce), 1: ışık, 2: havadakiler */
var CAN = {
  nefes:function(p){ var h = f(p[6]||1.45), z = f(p[1]*13), g = p[5] == null ? 1 : p[5]; return [0, "m="+yer(p,1)+";b+=m*vec2(-(a.x-"+f(p[1])+")*"+f(.02*g)+",."+"0045*"+f(g)+")*sin(t*"+h+"+"+z+");"]; },
  salla:function(p){ var g = p[5] == null ? 1 : p[5], s = f(p[6]||6), h = f(p[7]||.7); return [0, "m="+yer(p,1)+";b+=m*"+f(.011*g)+"*vec2(n2(vec2(a.x*"+s+"+3.,a.y*"+s+"+t*"+h+"))-.5,.6*n2(vec2(a.x*"+s+"-t*"+h+",a.y*"+s+"+9.))-.3);"]; },
  su:function(p){ var g = p[5] == null ? 1 : p[5]; return [0, "m="+yer(p,1)+";b+=m*"+f(.0045*g)+"*vec2(sin(a.y*150.-t*2.6+4.*n2(a*9.)),.5*sin(a.y*90.+t*1.9))*n2(a*vec2(7.,22.)+vec2(0.,t*.8));"]; },
  don:function(p){ return [0, "{vec2 r=vec2("+f(p[3])+","+f(p[4])+"),q=(a-vec2("+f(p[1])+","+f(p[2])+"))/r;float l=length(q),z=t*"+f(p[5]||1)+",cs=cos(z),sn=sin(z);b=mix(b,vec2("+f(p[1])+","+f(p[2])+")+vec2(q.x*cs-q.y*sn,q.x*sn+q.y*cs)*r,1.-smoothstep(.93,1.,l));}"]; },
  dalga:function(p){ return [0, "{float x0="+f(p[1])+",x1="+f(p[3])+",cy=mix("+f(p[2])+","+f(p[4])+",(a.x-x0)/(x1-x0)),e=step(x0,a.x)*step(a.x,x1)*step(abs(a.y-cy),"+f(p[5])+");float z=.3+1.5*n2(vec2(a.x*"+f(p[6]||55)+"-t*2.,t*7.));float hh="+f(p[5])+"*mix(.42,1.,smoothstep(x0,x0+.1,a.x));e*=step(abs(a.y-cy),hh);b.y=mix(b.y,cy+clamp((b.y-cy)/z,-hh,hh),e);}"]; },
  lamba:function(p){ var g = p[5] == null ? 1 : p[5]; return [1, "c*=1.+"+yer(p,1)+"*"+f(g)+"*(.34*(n2(vec2(t*5.5,"+f(p[1]*7)+"))-.5)-.3*smoothstep(.83,.95,n2(vec2(t*1.7,"+f(p[2]*9)+"))));"]; },
  floresan:function(p){ var g = p[5] == null ? 1 : p[5]; return [1, "c*=1.-"+yer(p,1)+"*"+f(g)+"*.55*step(.86,h1(vec2(floor(t*13.),"+f(p[1]*7)+")))*step(.62,n2(vec2(t*.55,3.)));"]; },
  polis:function(p){ var g = p[5] == null ? 1 : p[5], x = p[6]||0; return [1, "{float r=pow(max(0.,sin(t*7.2)),2.)*ov(a,vec2("+f(p[1]+x)+","+f(p[2])+"),vec2("+f(p[3])+","+f(p[4])+")),v=pow(max(0.,-sin(t*7.2)),2.)*ov(a,vec2("+f(p[1]-x)+","+f(p[2])+"),vec2("+f(p[3])+","+f(p[4])+"));c+=(c+.05)*"+f(g)+"*(r*vec3(2.5,.05,.12)+v*vec3(.05,.35,2.7));}"]; },
  ekran:function(p){ var g = p[5] == null ? 1 : p[5]; return [1, "c*=1.+"+yer(p,1)+"*"+f(g)+"*.42*(n2(vec2(t*2.3,"+f(p[1]*11)+"))-.5);"]; },
  pirilti:function(p){ var g = p[5] == null ? 1 : p[5], z = p[7]||120; return [1, "L=max(c.r,max(c.g,c.b));m="+yer(p,1)+"*smoothstep("+f(p[6]||.5)+","+f((p[6]||.5)+.25)+",L);c*=1.+m*"+f(Math.min(.62,.5*g))+"*n3(a*vec2("+f(z*.4)+","+f(z*.27)+"));"]; },
  yanson:function(p){ var g = p[4] == null ? 1 : p[4]; return [1, "c+=vec3(1.,.13,.08)*ov(a,vec2("+f(p[1])+","+f(p[2])+"),vec2("+f(p[3])+","+f(p[3]*1.5)+"))*"+f(g)+"*smoothstep(-.1,.35,sin(t*"+f(p[5]||3.6)+"));"]; },
  gecis:function(p){ return [1, "{float s=fract(t/"+f(p[2]||9)+"+"+f(p[3]||.35)+")*2.4-.7;m=exp(-pow((a.x+a.y*.25-s)/.13,2.));c+=c*m*"+f(p[1]||1)+"*vec3(1.,.93,.8)+m*"+f(.03*(p[1]||1))+";}"]; },
  bulut:function(p){ return [1, "c*=1.+"+f(p[1]||1)+"*.42*(n2(a*vec2(1.6,1.1)+vec2(t*.16,t*.05))-.5);"]; },
  hare:function(p){ var g = p[5] == null ? 1 : p[5]; return [1, "c+=c*"+yer(p,1)+"*"+f(g)+"*(.5+.5*sin(t*"+f(p[6]||1.1)+"));"]; },
  tarama:function(p){ var g = p[5] == null ? 1 : p[5]; return [1, "m="+yer(p,1)+"*"+f(g)+";c*=1.+m*(.09*sin(a.y*820.+t*9.)+.13*(h1(floor(a*vec2(420.,280.))+floor(t*18.))-.5));c+=m*.07*smoothstep(.985,1.,sin(a.y*5.-t*1.4));"]; },
  sis:function(p){ return [2, "m=n2(a*vec2(2.6,4.)+vec2(t*.09,0.))*.6+n2(a*vec2(6.,9.)-vec2(t*.13,t*.02))*.4;c=mix(c,vec3("+f(p[2]||.8)+","+f(p[3]||.72)+","+f(p[4]||.66)+"),"+f(p[1]||.5)+"*smoothstep(.35,.85,m)*(1.-smoothstep(.25,.75,w)));"]; },
  yagmur:function(p){ var k = p[3] != null ? "*ku(a,vec4("+p.slice(3,7).map(f)+"),.012)" : "", d = p[7] != null ? "*step(w,"+f(p[7])+")" : ""; return [2, "c+=vec3(.62,.7,.78)*yag(vec2(n.x*Y,n.y),"+f(p[2]||.1)+")*"+f(.2*(p[1]||1))+k+d+";"]; },
  /* kar: güç, pencere (x0,y0,x1,y1), en yakın derinlik, en düşük parlaklık (önündeki koyu giysiye düşmesin) */
  kar:function(p){ var k = p[2] != null ? "*ku(a,vec4("+p.slice(2,6).map(f)+"),.014)" : "", d = p[6] != null ? "*step(w,"+f(p[6])+")" : "", l = p[7] ? "L=dot(texture2D(T,a,3.).rgb,vec3(.3,.6,.1));" : ""; return [2, l+"c=mix(c,vec3(.93,.95,1.),min(1.,karr(vec2(n.x*Y,n.y))*"+f(.8*(p[1]||1))+k+d+(l ? "*smoothstep("+f(p[7])+","+f(p[7]+.12)+",L)" : "")+"));"]; },
  toz:function(p){ return [2, "{vec3 z=texture2D(T,a,5.).rgb;L=dot(z,vec3(.3,.6,.1));c+=(z+.1)*toz(vec2(n.x*Y,n.y))*"+f(.62*(p[1]||1))+"*smoothstep(.07,.32,L)*(1.-smoothstep(.42,.66,L));}"]; }
};
function kaynak(t){
  var k = ["", "", ""]; (t.e||[]).forEach(function(p){ var r = CAN[p[0]](p); k[r[0]] += r[1]; });
  return BAS+"void main(){vec2 a=u,b=u;float m=0.,L=0.;"+k[0]+"vec4 dz=texture2D(D,b);vec3 c=mix(texture2D(T,b).rgb,dz.rgb,dz.a*S);float al=mix(texture2D(M,b).r,1.,S);if(al<.02)discard;"+k[1]+k[2]+
  "c*=1.-.3*smoothstep(.55,1.75,length(n*vec2(.92,1.)));L=dot(c,vec3(.3,.6,.1));c+=(h1(gl_FragCoord.xy+fract(floor(t*24.)*.137)*911.)-.5)*(.05+.03*L);gl_FragColor=vec4(c,al);}";
}
function derle(t){
  var s = kaynak(t); if(PR[s]) return PR[s]; var p = GL.createProgram();
  [[GL.VERTEX_SHADER, TEPE], [GL.FRAGMENT_SHADER, s]].forEach(function(x){ var g = GL.createShader(x[0]); GL.shaderSource(g, x[1]); GL.compileShader(g); if(!GL.getShaderParameter(g, GL.COMPILE_STATUS) && !GL.isContextLost()) throw Error("derin: "+GL.getShaderInfoLog(g)); GL.attachShader(p, g); });
  GL.bindAttribLocation(p, 0, "p"); GL.bindAttribLocation(p, 1, "d"); GL.linkProgram(p); if(!GL.getProgramParameter(p, GL.LINK_STATUS) && !GL.isContextLost()) throw Error("derin: "+GL.getProgramInfoLog(p));
  var o = {p:p}; ["C","O","V","F","G","T","D","M","S","t","Y","K"].forEach(function(n){ o[n] = GL.getUniformLocation(p, n); }); return PR[s] = o;
}

/* ---- kurulum ---- */
function kur(){
  if(oldu !== null) return oldu; oldu = false; if(/[?&]gl=yok/.test(location.search)) return false;
  cv = document.createElement("canvas"); cv.width = 1280; cv.height = 720;
  var o = {alpha:false, antialias:false, depth:true, stencil:false, powerPreference:"high-performance", failIfMajorPerformanceCaveat:!/[?&]gl=zorla/.test(location.search)};
  try{ GL = cv.getContext("webgl2", o); if(GL) GL.iki = true; else { GL = cv.getContext("webgl", o); if(GL && !GL.getExtension("OES_element_index_uint")) GL = null; } }catch(e){ GL = null; }
  if(!GL) return false;
  cv.addEventListener("webglcontextlost", function(e){ e.preventDefault(); PR = {}; ag = null; }); cv.addEventListener("webglcontextrestored", function(){ orgu(); [].forEach.call(document.querySelectorAll("canvas"), function(c){ if(c._s){ c._s.pr = null; c._s.depo.doku = null; } }); });
  orgu(); return oldu = true;
}
function orgu(){
  var P = new Float32Array((GX+1)*(GY+1)*2), i = 0, x, y;
  for(y=0;y<=GY;y++) for(x=0;x<=GX;x++){ P[i++] = x/GX; P[i++] = y/GY; }
  ag = {p:GL.createBuffer(), n:GX*GY*6}; GL.bindBuffer(GL.ARRAY_BUFFER, ag.p); GL.bufferData(GL.ARRAY_BUFFER, P, GL.STATIC_DRAW);
  GL.enable(GL.DEPTH_TEST); GL.depthFunc(GL.LEQUAL); GL.enable(GL.BLEND); GL.blendFunc(GL.SRC_ALPHA, GL.ONE_MINUS_SRC_ALPHA); GL.clearColor(0,0,0,1);
}

/* ---- resimler: aynı kare sayfada birkaç yerde kullanılır, bir kez yüklenir ---- */
var DEPO = {};
function adres(y){ var g = window.GOMGOZ && GOMGOZ[y.split("/").slice(-1)[0]]; return g ? "data:image/webp;base64,"+g : y; }
/* bağlantı koparsa iki kez daha dener */
function resim(y, hizli, n){ return new Promise(function(ok, no){ var i = new Image(); if(hizli && "fetchPriority" in i) i.fetchPriority = "high"; i.onload = function(){ ok(i); };
  i.onerror = function(){ if(n > 1) no(); else setTimeout(function(){ resim(y, hizli, (n||0)+1).then(ok, no); }, 1200); }; i.src = adres(y); }); }
/* sonra: verilirse indirme o söz tutulunca başlar (önce kapak insin diye) */
function yukle(y, sonra){
  if(DEPO[y]) return DEPO[y]; var k = DEPO[y] = {hazir:false}; k.soz = Promise.resolve(sonra).then(function(){ return Promise.all([resim(y+".webp", !sonra), resim(y+"_d.webp", !sonra), resim(y+"_a.webp", !sonra)]); }).then(function(r){
    /* _d.webp: alt alta dört gri harita: ön derinlik, arka derinlik, ön katmanın kenar maskesi, arka katmanın yeri */
    var gw = r[1].width, gh = r[1].height/4, c = document.createElement("canvas"); c.width = gw; c.height = gh*4; var x = c.getContext("2d", {willReadFrequently:true}); x.drawImage(r[1], 0, 0);
    var q = x.getImageData(0, 0, gw, gh*4).data, n = (GX+1)*(GY+1), d = new Float32Array(n), a = new Float32Array(n), v = new Uint8Array(n), m = new Uint8Array(gw*gh), i, j, L = [];
    for(var o=0;o<2;o++) for(j=0;j<=GY;j++) for(i=0;i<=GX;i++){
      var X = Math.min(gw-2, Math.round(i/GX*(gw-1))), Yy = Math.min(gh-2, Math.round(j/GY*(gh-1))), h = ((o*gh+Yy)*gw+X)*4, z = q[h], s = z, u = 1; [4, gw*4, gw*4+4].forEach(function(w){ var b = q[h+w]; if(Math.abs(b-z) < 9){ s += b; u++; } }); (o ? a : d)[j*(GX+1)+i] = s/u/255;
      if(!o) v[j*(GX+1)+i] = q[((3*gh+Yy)*gw+X)*4] > 90 ? 1 : 0; }
    for(i=0;i<m.length;i++) m[i] = q[(2*gh*gw+i)*4];
    for(j=0;j<GY;j++) for(i=0;i<GX;i++){ var e = j*(GX+1)+i; if(v[e]||v[e+1]||v[e+GX+1]||v[e+GX+2]) L.push(e, e+GX+1, e+1, e+1, e+GX+1, e+GX+2); }
    /* üçgenler uzaktan yakına dizilir: yarı saydam kenar, arkasındaki zeminden sonra çizilsin */
    var U = GX+1, N = GX*GY, an = new Uint8Array(N), say = new Uint32Array(257), I = new Uint32Array(N*6), t;
    for(j=0;j<GY;j++) for(i=0;i<GX;i++){ e = j*U+i; t = an[j*GX+i] = Math.max(d[e], d[e+1], d[e+U], d[e+U+1])*255|0; say[t+1]++; } for(i=0;i<256;i++) say[i+1] += say[i];
    for(j=0;j<GY;j++) for(i=0;i<GX;i++){ e = j*U+i; t = say[an[j*GX+i]]++*6; I[t] = e; I[t+1] = e+U; I[t+2] = e+1; I[t+3] = e+1; I[t+4] = e+U; I[t+5] = e+U+1; }
    k.I = I; k.d = d; k.da = a; k.m = m; k.mw = gw; k.mh = gh; k.L = new Uint32Array(L); k.i = r[0]; k.ia = r[2]; k.hazir = true;
  }); k.soz.catch(function(){}); return k;
}
function dokula(bic, veri, w, h){
  var x = GL.createTexture(); GL.bindTexture(GL.TEXTURE_2D, x); GL.pixelStorei(GL.UNPACK_FLIP_Y_WEBGL, false); GL.pixelStorei(GL.UNPACK_ALIGNMENT, 1);
  if(w) GL.texImage2D(GL.TEXTURE_2D, 0, bic, w, h, 0, bic, GL.UNSIGNED_BYTE, veri); else GL.texImage2D(GL.TEXTURE_2D, 0, bic, bic, GL.UNSIGNED_BYTE, veri);
  if(GL.iki && bic === GL.RGB){ GL.generateMipmap(GL.TEXTURE_2D); GL.texParameteri(GL.TEXTURE_2D, GL.TEXTURE_MIN_FILTER, GL.LINEAR_MIPMAP_LINEAR); } else GL.texParameteri(GL.TEXTURE_2D, GL.TEXTURE_MIN_FILTER, GL.LINEAR);
  GL.texParameteri(GL.TEXTURE_2D, GL.TEXTURE_WRAP_S, GL.CLAMP_TO_EDGE); GL.texParameteri(GL.TEXTURE_2D, GL.TEXTURE_WRAP_T, GL.CLAMP_TO_EDGE); return x;
}
function bagla(k){
  if(k.doku) return; k.doku = dokula(GL.RGB, k.i); k.dolgu = dokula(GL.RGBA, k.ia); k.maske = dokula(GL.LUMINANCE, k.m, k.mw, k.mh);
  var t = function(v, h){ var b = GL.createBuffer(); GL.bindBuffer(h, b); GL.bufferData(h, v, GL.STATIC_DRAW); return b; }; k.db = t(k.d, GL.ARRAY_BUFFER); k.dab = t(k.da, GL.ARRAY_BUFFER); k.ib = t(k.L, GL.ELEMENT_ARRAY_BUFFER); k.sb = t(k.I, GL.ELEMENT_ARRAY_BUFFER);
}

/* ---- kamera ---- */
function kis(x, a, b){ return x < a ? a : x > b ? b : x; }
function der(k, x, y){ var X = Math.round(kis(x,0,1)*GX), Y = Math.round(kis(y,0,1)*GY), s = 0, n = 0; for(var j=-4;j<=4;j+=2) for(var i=-4;i<=4;i+=2){ var a = X+i, b = Y+j; if(a<0||b<0||a>GX||b>GY) continue; s += k.d[b*(GX+1)+a]; n++; } return s/n; }
function kamera(s, w, h, su){
  var t = s.t, P = s.plan, ca = w/h, dar = ca < .9, sn = (su-s.bas)/1000, q, K = (t.k == null ? .05 : t.k)*(dar ? .75 : 1), G = t.g == null ? 1 : t.g;
  if(az) q = .5; else if(s.sure) q = kis(sn/s.sure, 0, 1); else q = .5-.5*Math.cos(sn*2*Math.PI/(s.tur||34));
  var y = dar ? .55 : 1, z0 = 1+(P[2]-1)*y, z1 = 1+(P[5]-1)*y, lo = Math.min(z0, z1), hi = Math.max(z0, z1), qz = z1 >= z0 ? q : 1-q, ux = z1 >= z0 ? P[3] : P[0], uy = z1 >= z0 ? P[4] : P[1];
  var Qf = QU+(1-QU)*der(s.depo, ux, uy), Zf = 1/Qf, cz = Math.min(.3*G, Zf*(1-lo/hi))*qz, z = lo*Math.pow(hi/lo, qz), mercek = z*(Zf-cz)/Zf;
  var fx = ((P[0]+(P[3]-P[0])*q)*2-1)*A, fy = (P[1]+(P[4]-P[1])*q)*2-1, yon = s.yon||1;
  /* el kamerası: durduğu yerde bile hafifçe soluk alır */
  var el = az ? 0 : (t.el == null ? 1 : t.el), ex = el*(.0065*Math.sin(sn*.83+s.faz)+.004*Math.sin(sn*1.9+2*s.faz)), ey = el*(.0055*Math.sin(sn*.71+1.7+s.faz)+.003*Math.sin(sn*1.6));
  var fk = s.fare == null ? .5 : s.fare, ox = yon*K*(az ? 0 : s.sure ? 2*q-1 : Math.sin(sn*2*Math.PI/(s.tur||34)))+fare.x*.055*fk+ex*1.4, oy = fare.y*.03*fk+ey;
  var hx = ca > A ? A : ca, hy = ca > A ? A/ca : 1, pay = Math.max(1-Qf, Qf-QU)*G, mx = Math.abs(ox)*pay+.012, my = Math.abs(oy)*pay+.012;
  var cx = kis(cz*fx, -.055, .055), cy = kis(cz*fy, -.045, .045); fx = (fx*Zf-cx)/(Zf-cz); fy = (fy*Zf-cy)/(Zf-cz);
  mercek = Math.max(mercek, hx/(A-mx), hy/(1-my));
  var gx = hx/mercek, gy = hy/mercek, vx = kis(fx+ex*.6, -(A-mx-gx), A-mx-gx), vy = kis(fy+ey*.6, -(1-my-gy), 1-my-gy);
  return {C:[cx, cy, cz], O:[ox, oy], V:[vx, vy, 1/gx, 1/gy], F:Qf, G:G, ca:ca};
}
function ciz(e, su){
  var s = e._s, k = s.depo; if(!k.hazir){ s.bekledi = true; return false; } var w = e.clientWidth, h = e.clientHeight; if(!w || !h) return false; if(!ag) return false;
  if(s.bas === null) s.bas = su; bagla(k);
  var o = Math.min(window.devicePixelRatio||1, 2), c = Math.min(o, (w > h ? 1760 : 1500)/Math.max(w, h))*kalite*(s.kalite||1), W = Math.max(2, Math.round(w*c)), H = Math.max(2, Math.round(h*c));
  if(e.width !== W || e.height !== H){ e.width = W; e.height = H; } if(cv.width < W || cv.height < H){ cv.width = Math.max(cv.width, W); cv.height = Math.max(cv.height, H); }
  var p = s.pr || (s.pr = derle(s.t)), m = kamera(s, w, h, su), yy = cv.height-H; GL.viewport(0, yy, W, H); GL.enable(GL.SCISSOR_TEST); GL.scissor(0, yy, W, H); GL.clear(GL.COLOR_BUFFER_BIT|GL.DEPTH_BUFFER_BIT);
  GL.useProgram(p.p); [[k.doku, p.T], [k.dolgu, p.D], [k.maske, p.M]].forEach(function(x, i){ GL.activeTexture(GL.TEXTURE0+i); GL.bindTexture(GL.TEXTURE_2D, x[0]); GL.uniform1i(x[1], i); }); GL.activeTexture(GL.TEXTURE0); GL.uniform3fv(p.C, m.C); GL.uniform2fv(p.O, m.O); GL.uniform4fv(p.V, m.V); GL.uniform1f(p.F, m.F); GL.uniform1f(p.G, m.G); GL.uniform1f(p.Y, m.ca); GL.uniform1f(p.t, (az ? 0 : su/1000%600)+s.faz);
  GL.bindBuffer(GL.ARRAY_BUFFER, ag.p); GL.enableVertexAttribArray(0); GL.vertexAttribPointer(0, 2, GL.FLOAT, false, 0, 0); GL.enableVertexAttribArray(1);
  /* önce arkada kalan zemin (derinliğe yazmaz, yalnız boşluğu doldurur), sonra asıl kare */
  if(k.L.length){ GL.depthMask(false); GL.uniform1f(p.S, 1); GL.bindBuffer(GL.ARRAY_BUFFER, k.dab); GL.vertexAttribPointer(1, 1, GL.FLOAT, false, 0, 0); GL.bindBuffer(GL.ELEMENT_ARRAY_BUFFER, k.ib); GL.drawElements(GL.TRIANGLES, k.L.length, GL.UNSIGNED_INT, 0); GL.depthMask(true); }
  GL.uniform1f(p.S, 0); GL.bindBuffer(GL.ARRAY_BUFFER, k.db); GL.vertexAttribPointer(1, 1, GL.FLOAT, false, 0, 0); GL.bindBuffer(GL.ELEMENT_ARRAY_BUFFER, k.sb); GL.drawElements(GL.TRIANGLES, ag.n, GL.UNSIGNED_INT, 0);
  /* ekranda bulanık önizleme duruyorduysa sahne onun üstüne yumuşakça açılır */
  if(!s.goruldu){ s.goruldu = su; s.acil = s.bekledi && s.on; } var al = s.acil ? (su-s.goruldu)/450 : 1; if(al < 1) onciz(s, W, H); else s.acil = null;
  s.x.globalAlpha = kis(al, 0, 1); s.x.drawImage(cv, 0, 0, W, H, 0, 0, W, H); s.x.globalAlpha = 1; return true;
}
function onciz(s, W, H){ var i = s.on, d = W/H < i.width/i.height, w = d ? i.height*W/H : i.width, h = d ? i.height : i.width*H/W; s.x.drawImage(i, (i.width-w)/2, (i.height-h)/2, w, h, 0, 0, W, H); }
/* resimler inene kadar tuvalde küçük bulanık önizleme durur; hiç inmezse yedek resim */
function onyuz(e, y){ if(!y) return; var i = new Image(); i.onload = function(){ var s = e._s; if(s.goruldu) return; s.on = i; e.width = i.width; e.height = i.height; s.x.drawImage(i, 0, 0); }; i.src = y; }
var onceki = 0;
function dongu(su){
  raf = 0; fare.x += (fare.hx-fare.x)*.06; fare.y += (fare.hy-fare.y)*.06;
  for(var i=acik.length-1;i>=0;i--){ var e = acik[i], s = e._s; if((s.dur && su > s.dur) || !e.isConnected){ acik.splice(i, 1); continue; } try{ ciz(e, su); }catch(o){ acik.splice(i, 1); if(window.console) console.error(o); } }
  /* yavaş makinede çözünürlüğü düşür */
  if(onceki){ var g = su-onceki; if(g < 250){ toplam += g; if(++sayac === 40){ var o = toplam/40; if(o > 30 && kalite > .45) kalite = Math.max(.45, kalite*.8); sayac = toplam = 0; } } } onceki = acik.length ? su : 0;
  if(acik.length) raf = requestAnimationFrame(dongu);
}
function uyan(e){ if(acik.indexOf(e) < 0) acik.push(e); if(!raf) raf = requestAnimationFrame(dongu); }

/* ---- dışarıya ---- */
function yap(y, t, o){
  if(!kur()) return null; o = o||{}; var e = document.createElement("canvas"); e.width = 3; e.height = 2; e.setAttribute("aria-hidden", "true");
  var s = e._s = {t:t, x:e.getContext("2d", {alpha:false}), plan:(t.a||t.p[0]), bas:null, faz:(y.length*7+y.charCodeAt(y.length-1)*3)%19, yon:1, sure:0, fare:o.fare, kalite:o.kalite, tur:o.tur, depo:yukle(y, o.sonra)}; onyuz(e, o.mini||o.once); s.depo.soz.catch(function(){ onyuz(e, o.once); });
  e.src = y+".webp"; e.duration = 0; Object.defineProperty(e, "currentTime", {get:function(){ return s.bas === null ? 0 : (performance.now()-s.bas)/1000; }, set:function(){}});
  e.play = function(){ s.dur = 0; if(s.sure || s.bas === null){ s.sure = 0; s.plan = t.a||t.p[0]; s.bas = performance.now(); } uyan(e); };
  /* durunca hemen kesmez: karartma bitene kadar oynar */
  e.pause = function(){ s.dur = performance.now()+900; };
  e.cek = function(no, sure){ s.plan = t.p[no%t.p.length]; s.yon = no%2 ? -1 : 1; s.sure = Math.max(.8, sure)+.5; s.bas = performance.now(); s.dur = 0; uyan(e); };
  e.kare = function(no, q, sure){ s.plan = no < 0 ? (t.a||t.p[0]) : t.p[no%t.p.length]; s.yon = no%2 ? -1 : 1; s.sure = sure||6; var n = performance.now(); s.bas = n-q*s.sure*1000; return ciz(e, n); };
  e.hazir = s.depo.soz; return e;
}
/* ilk kesmede takılmasın diye dokuları ve gölgelendiricileri önden hazırla */
function isit(L){ L = L.slice(); (function g(){ var e = L.shift(); if(!e) return; e._s.depo.soz.then(function(){ if(!ag) return; try{ bagla(e._s.depo); e._s.pr = e._s.pr||derle(e._s.t); }catch(o){ if(window.console) console.error(o); } setTimeout(g, 30); }, g); })(); }
window.DERIN = {yap:yap, isit:isit, kur:kur, bilgi:function(){ return {kalite:kalite, acik:acik.length, iki:!!(GL&&GL.iki)}; }};
})();
