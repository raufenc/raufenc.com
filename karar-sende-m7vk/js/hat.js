/* Karar Hattı: dört ülkeden geçen 3B tren yolculuğu. Bütün dünya kodla kurulur, dışarıdan model gelmez. */
(function(){
"use strict";
var $ = KS.$, $$ = KS.$$;
/* duraklar ülke ülke dizilir */
KS.SIRA = [1,3,10,11, 6,9, 2,4,8, 5,7,12];
KS.BOLGE = {
  tr:{ad:"İstanbul", ulke:"Türkiye", gok:"#2140D8", yer:"#3C5AEF", uzak:"#1B36BC", isik:"#ffffff"},
  es:{ad:"Alhama de Murcia", ulke:"İspanya", gok:"#FFD91F", yer:"#FFE772", uzak:"#F2C400", isik:"#fff6d8"},
  pt:{ad:"Ronfe", ulke:"Portekiz", gok:"#FF5B45", yer:"#FF8A78", uzak:"#E8442F", isik:"#fff0ea"},
  lt:{ad:"Kaunas", ulke:"Litvanya", gok:"#12142B", yer:"#262B5E", uzak:"#1C2048", isik:"#cfd8ff"}
};
KS.DURAK_BOLGE = {1:"tr",3:"tr",10:"tr",11:"tr",6:"es",9:"es",2:"pt",4:"pt",8:"pt",5:"lt",7:"lt",12:"lt"};
var ARA = 36, N = 12;
var C = {mavi:"#2140D8", limon:"#FFD91F", mercan:"#FF5B45", murekkep:"#12142B", beyaz:"#F3F5FB", ten:"#D9A074", yesil:"#1F9A62", koyuyesil:"#0E7A55", tas:"#C9CFEA", kiremit:"#C8452F", acikmavi:"#8FA4FF"};

KS.webgl = function(){ try{ var c = document.createElement("canvas"); return !!(window.THREE && (c.getContext("webgl") || c.getContext("experimental-webgl"))); }catch(e){ return false; } };

KS.hatKur = function(tuval, ayar){
  var T = window.THREE, mobil = innerWidth < 760, renk = {}, canli = [], malz = {};
  var re = new T.WebGLRenderer({canvas:tuval, antialias:!mobil || devicePixelRatio < 2.5, powerPreference:"high-performance", preserveDrawingBuffer:!!window.KSDENE});
  re.setPixelRatio(Math.min(devicePixelRatio||1, mobil ? 1.6 : 2)); re.outputEncoding = T.sRGBEncoding;
  re.shadowMap.enabled = true; re.shadowMap.type = T.PCFSoftShadowMap;
  var sahne = new T.Scene(), kam = new T.PerspectiveCamera(mobil ? 52 : 36, 1, .5, 330);
  function r(h){ return renk[h] || (renk[h] = new T.Color(h).convertSRGBToLinear()); }
  function m(h, o){ var k = h+JSON.stringify(o||""); if(malz[k]) return malz[k]; var p = {color:r(h), flatShading:true, shininess:0, specular:0x000000}; for(var a in o||{}) p[a] = o[a]; return malz[k] = new T.MeshPhongMaterial(p); }
  function mb(h, o){ var k = "b"+h+JSON.stringify(o||""); if(malz[k]) return malz[k]; var p = {color:r(h)}; for(var a in o||{}) p[a] = o[a]; return malz[k] = new T.MeshBasicMaterial(p); }
  sahne.fog = new T.Fog("#2140D8", 52, 165); sahne.background = new T.Color("#2140D8");
  var hemi = new T.HemisphereLight(0xffffff, 0x9aa6e8, .72), gun = new T.DirectionalLight(0xffffff, .62);
  gun.castShadow = true; gun.shadow.mapSize.set(mobil?1024:2048, mobil?1024:2048); var sc = gun.shadow.camera; sc.left = -46; sc.right = 46; sc.top = 40; sc.bottom = -30; sc.near = 1; sc.far = 130; gun.shadow.bias = -.0006; gun.shadow.normalBias = .05;
  sahne.add(hemi, gun, gun.target);

  /* parça yapıcılar */
  function koy(ust, geo, mat, x, y, z, o){ var e = new T.Mesh(geo, typeof mat === "string" ? m(mat) : mat); e.position.set(x||0, y||0, z||0); o = o||{}; if(o.r) e.rotation.set(o.r[0]||0, o.r[1]||0, o.r[2]||0); if(o.s) e.scale.set(o.s[0], o.s[1], o.s[2]); e.castShadow = o.g !== 0; e.receiveShadow = o.a !== 0; ust.add(e); return e; }
  var geoK = {};
  function kutu(u, w, h, d, mat, x, y, z, o){ var k = "k"+w+"_"+h+"_"+d; return koy(u, geoK[k] || (geoK[k] = new T.BoxGeometry(w,h,d)), mat, x, y, z, o); }
  function sil(u, a, b, h, s, mat, x, y, z, o){ var k = "s"+[a,b,h,s]; return koy(u, geoK[k] || (geoK[k] = new T.CylinderGeometry(a,b,h,s)), mat, x, y, z, o); }
  function top(u, q, mat, x, y, z, o){ var k = "t"+q; return koy(u, geoK[k] || (geoK[k] = new T.IcosahedronGeometry(q,2)), mat, x, y, z, o); }
  function halka(u, q, k2, mat, x, y, z, o){ var k = "h"+q+"_"+k2; return koy(u, geoK[k] || (geoK[k] = new T.TorusGeometry(q,k2,8,40)), mat, x, y, z, o); }
  function grup(u, x, y, z){ var g = new T.Group(); g.position.set(x||0,y||0,z||0); u.add(g); return g; }
  function kemer(u, w, h, d, mat, x, y, z){ var s = new T.Shape(); s.moveTo(-w/2,0); s.lineTo(-w/2,h); s.lineTo(w/2,h); s.lineTo(w/2,0); s.lineTo(w*.3,0); s.absarc(0,h*.35,w*.3,0,Math.PI,false); s.lineTo(-w*.3,0); var e = koy(u, new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:false}), mat, x, y, z-d/2); return e; }
  function plak(u, w, h, mat, x, y, z, o){ return koy(u, new T.PlaneGeometry(w,h), mat, x, y, z, o); }

  /* yol */
  function X(i){ return i*ARA; }
  var nok = []; for(var i=-3;i<=N+1;i++) for(var j=0;j<2;j++){ var a = i+j*.5; nok.push(new T.Vector3(X(a), 0, 4.5*Math.sin(a*.9))); }
  var yol = new T.CatmullRomCurve3(nok), boy = yol.getLength(), x0 = nok[0].x, x1 = nok[nok.length-1].x;
  yol.arcLengthDivisions = 600; yol.updateArcLengths();
  function uX(x){ var a = 0, b = 1, k; for(k=0;k<26;k++){ var o = (a+b)/2; if(yol.getPointAt(o).x < x) a = o; else b = o; } return (a+b)/2; }
  var makas = yol.getPointAt(1), tg = yol.getTangentAt(1);
  function dalYol(y){ var p = [makas.clone()]; for(var k=1;k<=6;k++) p.push(new T.Vector3(makas.x+k*13, 0, makas.z + tg.z*k*9 + y*Math.pow(k/6,1.35)*34)); return new T.CatmullRomCurve3(p); }
  var dal = [dalYol(-1), dalYol(1)];
  function ray(eg, renkR, n, tr){
    var L = [], R = [], k; for(k=0;k<=n;k++){ var p = eg.getPointAt(k/n), t = eg.getTangentAt(k/n), s = new T.Vector3(-t.z,0,t.x).normalize(); L.push(p.clone().addScaledVector(s,.95).setY(.42)); R.push(p.clone().addScaledVector(s,-.95).setY(.42)); }
    [L,R].forEach(function(q){ var e = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(q), n*2, .13, 5), m(renkR)); e.castShadow = true; sahne.add(e); });
    var sl = new T.InstancedMesh(new T.BoxGeometry(.55,.2,3), m(tr), Math.floor(eg.getLength()/1.5)), d = new T.Object3D(); for(k=0;k<sl.count;k++){ var u = k/sl.count; d.position.copy(eg.getPointAt(u)).setY(.22); var g2 = eg.getTangentAt(u); d.rotation.y = -Math.atan2(g2.z,g2.x); d.updateMatrix(); sl.setMatrixAt(k,d.matrix); } sl.receiveShadow = true; sl.castShadow = true; sahne.add(sl);
  }
  ray(yol, C.beyaz, 300, C.murekkep); ray(dal[0], C.limon, 60, C.beyaz); ray(dal[1], C.mercan, 60, C.beyaz);
  /* zemin rengi treni izler */
  var yerM = new T.MeshLambertMaterial({color:r("#3C5AEF").clone()}); var yer = new T.Mesh(new T.PlaneGeometry(900,300), yerM); yer.rotation.x = -Math.PI/2; yer.position.set(200,0,0); yer.receiveShadow = true; sahne.add(yer);
  var uzakM = new T.MeshPhongMaterial({color:r("#1B36BC").clone(), flatShading:true, shininess:0, specular:0}); var rs = KS.tohum(11);
  for(i=-3;i<30;i++){ var te = new T.Mesh(new T.ConeGeometry(16+rs()*16, 12+rs()*20, 5), uzakM); te.position.set(i*18+rs()*10, 0, -74-rs()*26); te.rotation.y = rs()*3; sahne.add(te); }

  /* tren */
  var tren = grup(sahne), buh = [], vagon = [], yukle = new T.TextureLoader();
  ["lucia","tiago","austeja","kerem"].forEach(function(k, n){
    var v = grup(tren), rk = n===0 ? C.limon : [C.beyaz,C.mercan,C.beyaz][n-1];
    kutu(v,5.4,2.5,2.5,rk,0,2.35,0); kutu(v,5.5,.5,2.6,C.murekkep,0,.98,0); kutu(v,5.0,.28,2.1,C.murekkep,0,3.74,0);
    if(n===0){ kutu(v,.9,1.5,2.3,rk,3.0,1.85,0); kutu(v,.12,1.1,1.9,C.murekkep,2.74,2.75,0,{r:[0,0,.16]}); top(v,.26,mb("#fff"),3.5,1.6,.7,{g:0}); top(v,.26,mb("#fff"),3.5,1.6,-.7,{g:0}); }
    [-1.7,1.7].forEach(function(x){ [1.1,-1.1].forEach(function(z){ var w = sil(v,.52,.52,.26,14,C.murekkep,x,.86,z,{r:[Math.PI/2,0,0]}); var w2 = kutu(w,.16,.3,.7,C.beyaz,0,0,0,{g:0}); w.userData.teker = 1; canli.push(function(t,dt,h){ w.rotation.y = -h*1.9; }); }); });
    var cam = new T.Mesh(new T.CircleGeometry(.98,30), mb(C.beyaz)); cam.position.set(n===0?-.4:0,2.5,1.27); v.add(cam);
    var yz = new T.MeshBasicMaterial({color:0xffffff}); yukle.load((window.KSR && KSR[k+".jpg"]) || "img/"+k+".jpg", function(tx){ tx.encoding = T.sRGBEncoding; yz.map = tx; yz.needsUpdate = true; kirli = 1; }, undefined, function(){});
    var y = new T.Mesh(new T.CircleGeometry(.86,30), yz); y.position.set(n===0?-.4:0,2.5,1.29); v.add(y);
    vagon.push(v);
  });

  for(i=0;i<9;i++){ var bu = new T.Mesh(new T.IcosahedronGeometry(.6,1), new T.MeshBasicMaterial({color:0xffffff, transparent:true, depthWrite:false})); sahne.add(bu); buh.push(bu); }
  sil(vagon[0],.34,.26,1,10,C.murekkep,1.9,4.3,0);
  canli.push(function(t){ var v = vagon[0]; buh.forEach(function(b,n){ var u = (t*.42+n/9)%1; b.position.set(v.position.x+Math.cos(v.rotation.y)*1.9-u*5, 4.9+u*6, v.position.z-Math.sin(v.rotation.y)*1.9+Math.sin(n*2+t)*.3*u); b.scale.setScalar(.4+u*1.3); b.material.opacity = (1-u)*.75; }); });

  /* durak yapıtları: x yol boyunca, z arkada. Ön yüz +z yönüne bakar */
  var YAP = {
    1:function(g,k){ kutu(g,13,.7,6,C.limon,0,2.6,0); [-5.6,5.6].forEach(function(x){ [-2.3,2.3].forEach(function(z){ kutu(g,.6,2.6,.6,C.murekkep,x,1.3,z); }); });
      [-3.2,3.2].forEach(function(x, n){ var p = grup(g,x,3.1,-.3); p.rotation.x = -.42; kutu(p,4.4,6.2,.22,C.beyaz,0,3.1,0); for(var q=0;q<6;q++) kutu(p,3.1-(q%3)*.5,.2,.1,n?C.mercan:C.mavi,-.1,5.3-q*.75,.16,{g:0}); });
      var ka = grup(g,-3.6,8.6,2.2); sil(ka,.32,.32,4.4,6,C.mercan,0,2.6,0); sil(ka,.32,.02,.9,6,C.ten,0,-.05,0); sil(ka,.33,.33,.4,6,C.beyaz,0,4.9,0); ka.rotation.z = -.4;
      var ro = grup(g,3.4,9.2,2.2); sil(ro,.34,.34,3.6,8,C.tas,0,2.2,0); top(ro,.55,C.murekkep,0,.4,0); kutu(ro,.2,1,.2,C.murekkep,-.35,-.3,0,{r:[0,0,-.3]}); kutu(ro,.2,1,.2,C.murekkep,.35,-.3,0,{r:[0,0,.3]});
      k.push(function(t){ ka.position.x = -3.4+Math.sin(t*2.1)*1.1; ka.position.y = 8+Math.sin(t*4.2)*.18; ro.position.x = 3.3+Math.sin(t*7)*1.1; ro.position.y = 8.6; }); },
    3:function(g,k){ kutu(g,12,.5,4,C.murekkep,0,.6,0); var s = grup(g,-2.9,.8,0), q = grup(g,2.9,.8,0);
      kutu(s,5.6,8.4,.4,C.beyaz,0,4.5,0); kutu(s,4.9,6.6,.2,C.limon,0,5,.22,{g:0}); kutu(q,5.6,8.4,.4,C.beyaz,0,4.5,0); kutu(q,4.9,6.6,.2,C.limon,0,5,.22,{g:0});
      /* ikiye kesilmiş çocuk */ sil(s,1.7,2.1,3.4,16,C.mavi,2.65,3.4,.35,{s:[.5,1,.35]}); sil(q,1.7,2.1,3.4,16,C.tas,-2.65,3.4,.35,{s:[.5,1,.35]});
      top(s,1.35,C.ten,2.4,6.3,.5,{s:[.55,1,.5]}); top(q,1.35,C.ten,-2.4,6.3,.5,{s:[.55,1,.5]}); kutu(s,1.5,.6,1,C.murekkep,2.3,7.5,.5); kutu(q,1.5,.6,1,C.murekkep,-2.3,7.5,.5);
      var mk = grup(g,0,9.4,2.6), a = grup(mk), b = grup(mk); [[a,1],[b,-1]].forEach(function(w){ kutu(w[0],.5,4.6,.24,C.tas,0,-2.3,w[1]*.13); halka(w[0],.85,.22,C.mercan,w[1]*.55,1.4,w[1]*.13); kutu(w[0],.4,1.2,.24,C.mercan,w[1]*.2,.4,w[1]*.13); }); 
      k.push(function(t){ var o = Math.sin(t*3)*.5+.5; a.rotation.z = .1+o*.38; b.rotation.z = -.1-o*.38; mk.position.y = 10.4-o*.8; var y = .5+.5*Math.sin(t*.9); s.position.x = -2.9-y*.9; s.rotation.z = y*.05; q.position.x = 2.9+y*.9; q.position.y = .8+y*.7; q.rotation.z = -y*.07; }); },
    10:function(g,k){ kutu(g,7.4,6,6,C.beyaz,-2.4,3,0); var c = new T.CylinderGeometry(0,6.2,3.6,4); koy(g,c,C.mercan,-2.4,7.8,0,{r:[0,Math.PI/4,0]}); kutu(g,1.7,3,.3,C.mavi,-.6,1.5,3.05); var pe = kutu(g,2.1,1.8,.2,mb(C.limon),-4.2,3.6,3.06,{g:0});
      var d = grup(g,5.1,0,1.2); d.rotation.z = -.14; sil(d,.85,.85,9,16,C.beyaz,0,6,0); top(d,.85,C.beyaz,0,10.5,0); top(d,1.7,C.mercan,0,1.7,0); var ci = sil(d,.42,.42,1,12,mb(C.mercan),0,3,.62,{g:0}); for(var q=0;q<7;q++) kutu(d,q%2?.5:.9,.12,.1,C.murekkep,.42,3.8+q*.95,.8,{g:0});
      k.push(function(t){ var h = 4.6+Math.sin(t*1.4)*1.5; ci.scale.y = h; ci.position.y = 2.6+h/2; pe.visible = true; }); },
    11:function(g,k){ kutu(g,7.4,4.8,4.4,C.beyaz,0,3.4,0); kutu(g,8,.8,5,C.murekkep,0,.7,0); kutu(g,1.4,1.7,2.6,C.mavi,-4.2,3.3,.3); kutu(g,1.4,1.7,2.6,C.mercan,4.2,3.3,.3);
      function disli(q,n,rk,x,y){ var d = grup(g,x,y,2.45); sil(d,q,q,.5,24,rk,0,0,0,{r:[Math.PI/2,0,0]}); for(var i=0;i<n;i++){ var a = i/n*6.2832; kutu(d,.42,.62,.5,rk,Math.cos(a)*(q+.16),Math.sin(a)*(q+.16),0,{r:[0,0,a-Math.PI/2]}); } sil(d,q*.3,q*.3,.56,12,C.beyaz,0,0,0,{r:[Math.PI/2,0,0]}); return d; }
      var a = disli(1.35,10,C.limon,-1.2,3.6), b = disli(.9,7,C.mercan,1.35,4.4), c = disli(.7,6,C.mavi,1.5,2.4); sil(g,.4,.55,2.4,10,C.murekkep,2.4,7,-.6);
      var z = [0,1,2,3].map(function(n){ var e = grup(g), mt = [m(C.mavi),m(C.mercan)]; var p = kutu(e,2.1,1.35,.16,mt[0],0,0,0), q = kutu(e,2.1,1.35,.16,mt[1],0,0,0); kutu(e,1.5,.1,.06,C.beyaz,0,.1,.12,{r:[0,0,.35],g:0}); return [e,p,q,n/4]; });
      k.push(function(t){ a.rotation.z = t; b.rotation.z = -t*1.42; c.rotation.z = t*1.7; z.forEach(function(w){ var u = (t*.14+w[3])%1, x = -11+u*22; w[0].position.set(x, 3.3+Math.abs(Math.sin(u*12))*.35, .5); var ic = Math.abs(x) < 4.4; w[0].visible = !ic; w[1].visible = x < 0; w[2].visible = x > 0; w[0].rotation.z = x>0 ? Math.sin(t*3+w[3]*9)*.22 : 0; }); }); },
    6:function(g,k){ var hay = [], rk = [C.mavi,C.mercan,C.beyaz,C.murekkep,C.mavi], rr = KS.tohum(5); kutu(g,13.6,.5,2.6,C.murekkep,0,.5,0); for(var s=0;s<3;s++){ kutu(g,13.6,.4,2.6,C.mercan,0,3.5+s*3.1,0); var x = -6.2; while(x < 6){ var w = .55+rr()*.55, h = 1.8+rr()*.85; if(rr() < .26){ var e = new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(w,h,1.7)), new T.LineBasicMaterial({color:r(C.murekkep), transparent:true})); e.position.set(x+w/2,.75+s*3.1+h/2,.1); g.add(e); hay.push(e); } else kutu(g,w,h,1.8,rk[Math.floor(rr()*5)],x+w/2,.75+s*3.1+h/2,.1); x += w+.1; } } [-6.9,6.9].forEach(function(x){ kutu(g,.5,10.2,2.8,C.mercan,x,5.1,0); });
      k.push(function(t){ hay.forEach(function(e,n){ e.material.opacity = .25+.75*Math.abs(Math.sin(t*1.3+n)); e.position.z = .1+Math.max(0,Math.sin(t*.9+n*1.7))*1.6; }); }); },
    9:function(g,k){ kutu(g,14.4,8.6,.4,C.beyaz,0,5,-1.6); var f = [[C.mavi,C.mercan],[C.murekkep,C.limon],[C.koyuyesil,C.beyaz]].map(function(p,n){ var e = grup(g,-4.6+n*4.6,5.7,-1.2); kutu(e,3.7,5,.3,p[0],0,0,0); if(n===0) kutu(e,1.7,1.7,.2,p[1],-.3,.6,.2,{r:[0,0,.5]}); if(n===1) sil(e,1.1,1.1,.2,26,mb(p[1]),0,.4,.2,{r:[Math.PI/2,0,0],g:0}); if(n===2) koy(e,new T.CylinderGeometry(0,1.4,2.4,3),p[1],0,.4,.2,{r:[0,0,0],s:[1,1,.15]}); return e; });
      sil(g,1.5,1.7,2.3,6,C.mavi,0,1.2,2.6); var ku = grup(g,0,2.5,2.6); sil(ku,1,.42,1.5,14,C.limon,0,1.7,0); sil(ku,.16,.16,.9,8,C.limon,0,.6,0); sil(ku,.6,.7,.25,14,C.murekkep,0,.12,0); halka(ku,.5,.12,C.limon,-1,1.8,0); halka(ku,.5,.12,C.limon,1,1.8,0);
      k.push(function(t){ ku.rotation.y = t*.9; ku.position.x = Math.sin(t*.7)*4.4; ku.position.y = 2.5; f.forEach(function(e,n){ var y = Math.max(0,1-Math.abs(ku.position.x-(-4.6+n*4.6))/2.4); e.scale.setScalar(1+y*.12); }); }); },
    2:function(g,k){ kutu(g,8.4,.6,5.4,C.murekkep,0,.6,0); var go = koy(g,new T.CylinderGeometry(1.9,3.7,3,4),C.limon,0,2.4,0,{r:[0,Math.PI/4,0],s:[1.05,1,.8]}); sil(g,1.5,1.5,.4,24,C.beyaz,0,2.6,1.75,{r:[Math.PI/2-.5,0,0]}); for(var i=0;i<8;i++){ var a = i/8*6.28; sil(g,.2,.2,.45,8,C.murekkep,Math.cos(a)*.95,2.6+Math.sin(a)*.82,1.95+Math.sin(a)*-.42,{r:[Math.PI/2-.5,0,0],g:0}); }
      var ah = grup(g,0,4.7,0); kutu(ah,6.6,.8,1.1,C.limon,0,.5,0); sil(ah,1,1.2,1,14,C.limon,-3,-.1,0); sil(ah,1,1.2,1,14,C.limon,3,-.1,0);
      var hl = [0,1,2,3].map(function(n){ var e = new T.Mesh(new T.TorusGeometry(1,.09,8,48), new T.MeshBasicMaterial({color:r(n%2?C.beyaz:C.murekkep), transparent:true})); e.position.set(0,6,0); g.add(e); return e; });
      k.push(function(t){ var c = (t%2.4)<1.3; ah.rotation.z = c ? Math.sin(t*46)*.05 : 0; ah.position.y = 4.7+(c?Math.abs(Math.sin(t*23))*.3:0); hl.forEach(function(e,n){ var u = (t*.45+n/4)%1; e.scale.setScalar(2+u*9); e.material.opacity = (1-u)*.9; }); }); },
    4:function(g,k){ kutu(g,3,.6,3,C.murekkep,0,.6,0); sil(g,.35,.55,8.6,10,C.murekkep,0,4.9,0); top(g,.7,C.limon,0,9.4,0); var kol = grup(g,0,8.9,0); kutu(kol,11,.42,.42,C.murekkep,0,0,0);
      var kf = [-1,1].map(function(s){ var e = grup(kol,s*5.2,0,0); [-1.4,1.4].forEach(function(x){ kutu(e,.08,3.9,.08,C.murekkep,x*.5,-2,0,{r:[0,0,x*.18]}); }); sil(e,2.3,1.9,.4,24,C.beyaz,0,-4,0); kutu(e,2.6,2.1,.4,s<0?C.limon:C.mavi,0,-2.8,0,{r:[-.12,0,0]}); kutu(e,1,.35,.42,s<0?C.limon:C.mavi,-.7,-1.65,0,{r:[-.12,0,0]}); return e; });
      var ev = grup(g,0,0,-4.5); for(var i=0;i<4;i++){ kutu(ev,1.9,2+i*.9,2,i<2?C.kiremit:C.beyaz,-5.4+i*3.6,1+i*.45,0); }
      k.push(function(t){ var a = -.2+Math.sin(t*.8)*.09; kol.rotation.z = a; kf.forEach(function(e){ e.rotation.z = -a; }); }); },
    8:function(g,k){ var te = grup(g,-3.6,0,0); te.rotation.y = .28; kutu(te,5.4,10.6,.8,C.murekkep,0,5.6,0); kutu(te,4.8,9.4,.2,C.mavi,0,5.7,.42,{g:0}); kutu(te,3.6,.4,.3,C.beyaz,0,3.4,.55,{g:0}); [[-1.4,8.4,C.limon],[0,8.4,C.mercan],[1.4,8.4,C.beyaz],[-1.4,6.9,C.beyaz],[0,6.9,C.limon],[1.4,6.9,C.mercan]].forEach(function(p){ kutu(te,1,1,.2,p[2],p[0],p[1],.55,{g:0}); });
      var n = 60, w = 3, ge = new T.PlaneGeometry(w,1,1,n), e = new T.Mesh(ge, new T.MeshLambertMaterial({color:r("#ffffff"), side:T.DoubleSide})); e.castShadow = true; e.position.set(-3.6,0,.9); e.rotation.y = .28; g.add(e);
      var cz = new T.InstancedMesh(new T.BoxGeometry(1.9,.05,.16), m(C.mavi), 22), d = new T.Object3D(); e.add(cz);
      k.push(function(t){ var p = ge.attributes.position, yo = function(s){ if(s < .22){ var q = s/.22; return [3.4-q*2.9, .1+q*.9]; } var q2 = (s-.22)/.78; return [Math.max(.12,.5+Math.sin(q2*17-t*2.2)*1.0*(1-q2*.35)+.35), 1+q2*12]; }; for(var i=0;i<=n;i++){ var a = yo(i/n), sx = i/n>.22 ? (i/n-.22)*8.5 : 0; for(var j=0;j<2;j++){ var ix = i*2+j; p.setXYZ(ix, (j?1:-1)*w/2+sx, a[0], a[1]); } } p.needsUpdate = true; ge.computeVertexNormals(); for(i=0;i<22;i++){ var s = ((i+ (t*.8)%1)/22), a1 = yo(s), a2 = yo(Math.min(1,s+.01)); d.position.set(s>.22?(s-.22)*8.5-.2:-.2, a1[0]+.07, a1[1]+.04); d.rotation.x = -Math.atan2(a2[0]-a1[0], a2[1]-a1[1]); d.updateMatrix(); cz.setMatrixAt(i,d.matrix); } cz.instanceMatrix.needsUpdate = true; }); },
    5:function(g,k){ var te = grup(g,-1,0,0); te.rotation.set(-.16,.12,0); kutu(te,6.2,11,.8,"#3B4180",0,6,0); kutu(te,5.5,9.8,.2,mb("#DDE3FB"),0,6.05,.42,{g:0}); var ba = [0,1,2,3,4].map(function(n){ var s = n%2?1:-1; return kutu(te,[3.4,2.2,3.8,1.6,3.2][n],1.1,.24,mb(n%2?C.mercan:C.mavi),s*.75,9.4-n*1.7,.6,{g:0}); });
      var ay = grup(g,8,13,-7); top(ay,2.3,mb("#FFF4B8"),0,0,0,{g:0}); top(ay,2.2,mb(KS.BOLGE.lt.gok,{fog:false}),1.15,.55,.75,{g:0});
      var is = new T.PointLight(0xaabbff,.9,26); is.position.set(-1,6,6); g.add(is); kutu(g,4,1,2.6,C.mercan,5.6,.9,2,{}); kutu(g,1.4,.4,2.2,C.beyaz,4.5,1.6,2,{});
      k.push(function(t){ var u = (t*.8)%7; ba.forEach(function(b,n){ var s = Math.max(.001,Math.min(1,(u-n*.9)*3)); b.scale.set(s,s,1); }); is.intensity = .75+Math.sin(t*5)*.12; }); },
    7:function(g,k){ sil(g,.35,.5,11,10,C.beyaz,-4.4,5.5,-1); var ks = grup(g,-4.4,11,-.6); kutu(ks,2,1.8,3.4,C.beyaz,0,0,.9); sil(ks,.8,.8,.6,18,C.murekkep,0,0,2.8,{r:[Math.PI/2,0,0]}); var goz = top(ks,.36,mb(C.mercan),0,0,3.1,{g:0});
      var ko = new T.Mesh(new T.ConeGeometry(4.2,13,28,1,true), new T.MeshBasicMaterial({color:r(C.mercan),transparent:true,opacity:.2,side:T.DoubleSide,depthWrite:false})); ko.position.set(0,0,9.4); ko.rotation.x = -Math.PI/2; ks.add(ko);
      var og = []; for(var i=0;i<8;i++){ var e = grup(g,-1.4+(i%4)*2.6,0,i<4?-1.6:2.6); kutu(e,1.8,.2,1.1,C.limon,0,1.35,.55); kutu(e,.2,1.3,.2,C.murekkep,0,.65,.55); sil(e,.5,.7,1.3,10,[C.mavi,C.mercan,C.beyaz,C.limon][i%4],0,1.5,-.35); top(e,.46,C.ten,0,2.6,-.35); kutu(e,.8,.3,.8,C.murekkep,0,2.98,-.38); var ce = new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(2,3.4,1.6)), new T.LineBasicMaterial({color:r(C.acikmavi)})); ce.position.y = 1.8; e.add(ce); og.push([e,ce]); }
      k.push(function(t){ var a = Math.sin(t*.7)*.62; ks.rotation.set(.62, .75+a*.6, 0, "YXZ"); goz.visible = (t%1)<.6; var hd = Math.floor((a/.62*.5+.5)*3.99); og.forEach(function(o,n){ var s = n%4===hd; o[1].material.color.copy(r(s?C.mercan:C.acikmavi)); o[1].scale.setScalar(s?1.12+Math.sin(t*9)*.03:1); }); }); },
    12:function(g,k){ kutu(g,14,.5,6,"#3B4180",0,.4,0); [-3.6,3.6].forEach(function(x){ kutu(g,1.7,4.2,4,C.beyaz,x,2.6,0); kutu(g,1.72,.3,4.02,C.murekkep,x,4.2,0); }); kutu(g,12.4,8.6,1,C.mavi,0,5,-3.6); kutu(g,5,5.6,.4,mb("#FFE772"),0,3.6,-3.05,{g:0}); var kl = grup(g,0,3.1,0); for(var i=0;i<3;i++) sil(kl,.15,.15,2.7,8,C.tas,Math.cos(i*2.094)*1.3,Math.sin(i*2.094)*1.3,0,{r:[0,0,i*2.094-Math.PI/2]}); top(kl,.4,C.murekkep,0,0,0);
      var is = top(g,.8,mb(C.mercan),0,10.2,-3,{g:0}), pl = new T.PointLight(0xff5b45,1.2,24); pl.position.set(0,9.6,1); g.add(pl);
      var cz = grup(g,-1,.6,4.6); sil(cz,.55,.85,2,12,C.mercan,0,1.9,0); [-.32,.32].forEach(function(x){ sil(cz,.2,.2,1.1,8,C.murekkep,x,.5,0); }); top(cz,.62,C.ten,0,3.5,0); top(cz,.68,"#E8C36A",0,3.66,-.12); kutu(cz,1.1,1.4,.5,C.murekkep,0,2,-.7);
      k.push(function(t){ var y = (t%1.2)<.7; is.visible = y; pl.intensity = y?1.3:.15; var c = t%3.2; kl.rotation.z = c<.5 ? Math.sin(c/.5*Math.PI)*.18 : 0; cz.position.z = 4.6-(c<.5?Math.sin(c/.5*Math.PI)*.9:0); }); }
  };

  /* memleket dekoru */
  function limonAgaci(u,x,z,s){ var g = grup(u,x,0,z); g.scale.setScalar(s); sil(g,.24,.34,2.2,7,"#7A4A24",0,1.1,0); top(g,1.9,C.yesil,0,3.4,0); top(g,1.3,C.koyuyesil,1.1,2.9,.5); for(var i=0;i<8;i++){ var a = i*2.4; top(g,.27,C.beyaz,Math.cos(a)*1.75,3.2+Math.sin(i*1.7)*1.1,Math.sin(a)*1.75,{g:0}); } }
  function cam(u,x,z,s){ var g = grup(u,x,0,z); g.scale.setScalar(s); sil(g,.2,.3,1.4,6,"#4A3A5E",0,.7,0); for(var i=0;i<3;i++) koy(g,geoK["c"+i]||(geoK["c"+i]=new T.ConeGeometry(2-i*.5,2.4,7)), i===2?C.beyaz:C.koyuyesil,0,2.2+i*1.5,0); }
  function minare(u,x,z,h){ sil(u,.42,.55,h,8,C.beyaz,x,h/2,z); sil(u,.75,.6,.4,10,C.tas,x,h*.72,z); sil(u,0,.5,2.2,8,C.murekkep,x,h+1.1,z); }
  function camii(u,x,z){ var g = grup(u,x,0,z); kutu(g,13,4.4,9,C.beyaz,0,2.2,0); kutu(g,9,2.2,7.4,C.beyaz,0,5.4,0); koy(g,new T.SphereGeometry(4,22,12,0,6.3,0,1.5708),"#AFC0FF",0,6.4,0); [-4.6,4.6].forEach(function(q){ koy(g,new T.SphereGeometry(2.1,16,8,0,6.3,0,1.5708),"#AFC0FF",q,4.4,1.8); }); sil(g,.09,.09,1.4,6,C.limon,0,11,0); minare(g,-8.2,3,15); minare(g,8.2,3,15); minare(g,-8.2,-4,13); minare(g,8.2,-4,13); for(var i=0;i<5;i++) kutu(g,1.1,1.9,.2,C.mavi,-4.8+i*2.4,1.6,4.55,{g:0}); }
  function kopru(u,x,z){ var g = grup(u,x,0,z); [-15,15].forEach(function(q){ kutu(g,1.2,17,1.2,C.mercan,q,8.5,0); kutu(g,1.2,17,1.2,C.mercan,q,8.5,5); kutu(g,1.2,1,6,C.mercan,q,15,2.5); }); kutu(g,64,.8,5,C.beyaz,0,5.4,2.5); [0,5].forEach(function(zz){ var p = []; for(var i=0;i<=30;i++){ var a = -32+i*64/30, h = Math.abs(a)<=15 ? 6.8+Math.pow(a/15,2)*10 : 16.8-(Math.abs(a)-15)*.62; p.push(new T.Vector3(a,h,zz)); if(i%2) kutu(g,.1,Math.max(.2,h-5.4),.1,C.beyaz,a,(h+5.4)/2,zz,{g:0}); } var e = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(p),60,.2,5),m(C.beyaz)); g.add(e); }); }
  function vapur(u,x,z){ var g = grup(u,x,0,z); kutu(g,9,1.6,2.8,C.beyaz,0,1,0); kutu(g,6,1.4,2.3,C.beyaz,-.3,2.5,0); kutu(g,3,1,1.8,C.beyaz,-.6,3.7,0); sil(g,.5,.6,1.8,10,C.limon,.8,4.6,0); kutu(g,9.05,.4,2.85,C.mercan,0,.9,0); canli.push(function(t){ g.position.x = x+Math.sin(t*.12)*9; g.position.y = Math.sin(t*1.4)*.14-.1; g.rotation.z = Math.sin(t*1.1)*.02; }); }
  function kale(u,x,z){ var g = grup(u,x,0,z); kutu(g,17,5,9,C.tas,0,2.5,0); [[-8.5,4.5],[8.5,4.5],[-8.5,-4.5],[8.5,-4.5],[0,-1]].forEach(function(p,n){ var h = n===4?14:9; kutu(g,4,h,4,n===4?C.beyaz:C.tas,p[0],h/2,p[1]); for(var i=0;i<4;i++) koy(g,new T.CylinderGeometry(0,.7,1.3,4),n===4?C.beyaz:C.tas,p[0]+(i%2?1.4:-1.4),h+.6,p[1]+(i<2?1.4:-1.4)); }); }
  function evler(u,x,z,rk){ for(var i=0;i<4;i++){ var h = 2.6+((i*7)%3)*.9; kutu(u,3.4,h,3.4,i%2?C.beyaz:rk,x+i*4.3,h/2,z+((i*5)%3)); koy(u,new T.CylinderGeometry(0,2.9,1.9,4),i%2?C.kiremit:C.murekkep,x+i*4.3,h+.95,z+((i*5)%3),{r:[0,Math.PI/4,0]}); kutu(u,.7,1,.1,C.limon,x+i*4.3,h*.55,z+((i*5)%3)+1.73,{g:0}); } }
  function kule(u,x,z){ sil(u,3.6,4,10,16,C.kiremit,x,5,z); koy(u,new T.ConeGeometry(4.6,6,16),C.mercan,x,13,z); for(var i=0;i<4;i++) kutu(u,.6,1.4,.3,mb(C.limon),x-2.4+i*1.6,6.4,z+3.7-Math.abs(i-1.5)*.42,{g:0}); }
  var dk = grup(sahne);
  camii(dk,X(-.42),-37); kopru(dk,X(1.45),-46); vapur(dk,X(.45),-25); vapur(dk,X(2.4),-31); evler(dk,X(2.1),-24,C.limon); sil(dk,3.4,3.8,15,18,C.beyaz,X(2.95),7.5,-38); sil(dk,4,3.4,1.2,18,C.tas,X(2.95),15,-38); koy(dk,new T.ConeGeometry(4,7,18),C.murekkep,X(2.95),19,-38); evler(dk,X(-1.8),-19,C.mercan);
  var rl = KS.tohum(8); for(i=0;i<(mobil?16:30);i++) limonAgaci(dk, X(3.72)+rl()*ARA*2.1, -16-rl()*24, .75+rl()*.55); evler(dk,X(4.35),-25,C.mavi); kutu(dk,5,15,5,C.beyaz,X(5.35),7.5,-32); koy(dk,new T.CylinderGeometry(0,3.6,5,8),C.mavi,X(5.35),17.5,-32); var gunes = new T.Mesh(new T.CircleGeometry(15,48), mb("#fff",{fog:false})); gunes.position.set(X(4.5),25,-96); dk.add(gunes);
  kale(dk,X(6.45),-30); for(i=0;i<4;i++) kemer(dk,9,8,3,C.beyaz,X(7.35)+i*9,0,-26); evler(dk,X(6.95),-19,C.beyaz); evler(dk,X(8.35),-24,C.limon); for(i=0;i<(mobil?8:14);i++){ var g3 = grup(dk, X(5.8)+rl()*ARA*2.8, 0, -18-rl()*18); sil(g3,.2,.26,2,6,C.murekkep,0,1,0); top(g3,1.5+rl()*.6,C.koyuyesil,0,3,0); }
  for(i=0;i<(mobil?22:44);i++) cam(dk, X(8.72)+rl()*ARA*3.9, -16-rl()*28, .8+rl()*.8); kule(dk,X(9.5),-30); evler(dk,X(10.35),-23,C.mercan);
  var bm = mb("#ffffff",{fog:false,transparent:true,opacity:.92}); for(i=0;i<(mobil?6:11);i++){ var bg = grup(dk, X(mobil?.5:.1)+i*(mobil?58:31)+rl()*14, 25+rl()*11, -66-rl()*16); [[0,0,4],[4,-.6,3],[-4,-.7,2.8],[7,-1.2,1.8]].forEach(function(b){ top(bg,b[2],bm,b[0],b[1],0,{g:0,a:0,s:[1.25,.62,.5]}); }); (function(g,x,h){ if(x < X(8.4)) canli.push(function(t){ g.position.x = x+Math.sin(t*h)*9; }); else g.visible = false; })(bg,bg.position.x,.05+rl()*.05); }
  for(i=0;i<9;i++) (function(n){ var k = grup(dk), a = kutu(k,1.5,.07,.5,C.murekkep,.7,0,0,{g:0}), b = kutu(k,1.5,.07,.5,C.murekkep,-.7,0,0,{g:0}); canli.push(function(t){ var u = (t*2.6+n*41)%(ARA*9); k.position.set(X(-1)+u+(n%3)*2.4, 17+(n%3)*1.5+Math.sin(t+n), -22-(n%3)*3); k.rotation.y = -Math.PI/2; var f = Math.sin(t*7+n)*.55; a.rotation.z = f; b.rotation.z = -f; }); })(i);
  /* kar ve yıldız */
  var kn = mobil?260:620, kg = new T.BufferGeometry(), kp = new Float32Array(kn*3); for(i=0;i<kn;i++){ kp[i*3] = X(8.6)+rl()*ARA*5; kp[i*3+1] = rl()*30; kp[i*3+2] = -40+rl()*58; } kg.setAttribute("position", new T.BufferAttribute(kp,3));
  var kar = new T.Points(kg, new T.PointsMaterial({color:0xffffff, size:mobil?.34:.27, transparent:true, opacity:.9})); sahne.add(kar);
  canli.push(function(t,dt){ if(!kar.visible) return; for(var i=0;i<kn;i++){ kp[i*3+1] -= dt*(1.6+(i%5)*.35); kp[i*3] += Math.sin(t+i)*.006; if(kp[i*3+1] < 0) kp[i*3+1] = 30; } kg.attributes.position.needsUpdate = true; });
  /* makas kolu */
  var kolG = grup(sahne, makas.x+1, 0, makas.z-6.5), kolu = grup(kolG,0,.9,0); kutu(kolG,3,1.2,2,C.beyaz,0,.6,0); sil(kolu,.24,.3,6.5,8,C.limon,0,3.2,0); top(kolu,.85,C.mercan,0,6.7,0);

  /* durakları kur */
  var durak = KS.SIRA.map(function(no, n){
    var g = grup(sahne), p = yol.getPointAt(uX(X(n))), z = KS.BOLGE[KS.DURAK_BOLGE[no]]; g.position.set(p.x, 0, p.z-9.2); var ka = [];
    sil(g,9.6,10.4,1.3,40,z.uzak,0,.65,0,{s:[1,1,.6]}); sil(g,9,9.2,.2,40,C.beyaz,0,1.36,0,{g:0,s:[1,1,.6]}); var ic = grup(g,0,1.4,0); YAP[no](ic, ka);
    return {g:g, ka:ka, x:p.x, u:uX(X(n)-8.5), no:no, ic:ic, z:z};
  });

  /* ilerleme: 0 giriş, 1..12 duraklar, 13 makas. Duraklarda tren soluklanır */
  var uBas = uX(X(-1.15)), uSon = uX(X(12.8)) , hedef = 0, sim = 0, son = 0, kirli = 1, secim = -1, dalP = 0, yolcu = 0, zR = {gok:new T.Color(), yer:new T.Color(), uzak:new T.Color()}, bak = new T.Vector3(), kp0 = new T.Vector3(), ilk = true, fare = [0,0], fs = [0,0];
  function uP(p){ var i = Math.floor(p), f = p-i; f = f<.5 ? Math.pow(2*f,2.3)/2 : 1-Math.pow(2*(1-f),2.3)/2; var a = i<=0 ? uBas : i>12 ? uSon : durak[i-1].u, b = i+1<=0 ? uBas : i+1>12 ? uSon : durak[i].u; return a+(b-a)*f; }
  function zon(p){ var x = Math.max(1,Math.min(12,p)), i = Math.min(11,Math.floor(x)), f = x-i, a = durak[i-1].z, b = durak[Math.min(11,i)].z; f = Math.max(0,Math.min(1,(f-.32)/.36)); return [a,b,f*f*(3-2*f)]; }
  function boyut(){ var w = tuval.clientWidth, h = tuval.clientHeight; if(!w||!h) return; re.setSize(w,h,false); kam.aspect = w/h; kam.fov = w/h < .8 ? 60 : w/h < 1.25 ? 46 : 36; kam.updateProjectionMatrix(); kirli = 1; }
  function kare(ms){
    var t = ms/1000, dt = Math.min(.05, t-son); son = t;
    sim += (hedef-sim)*(ilk ? 1 : 1-Math.exp(-dt*4.2)); if(Math.abs(hedef-sim) < .0004) sim = hedef;
    if(secim >= 0) dalP = Math.min(.8, dalP+dt*.17); else dalP = 0;
    var u = uP(sim), P = yol.getPointAt(u), yolU = u*boy, tL = 6.1; yolcu = yolU + (secim>=0 ? dalP*dal[secim].getLength() : 0);
    vagon.forEach(function(v, n){ var s = yolcu - n*tL, p, g; if(s > boy && secim >= 0){ var q = Math.min(1,(s-boy)/dal[secim].getLength()); p = dal[secim].getPointAt(q); g = dal[secim].getTangentAt(q); } else { var q2 = Math.max(0,Math.min(1,s/boy)); p = yol.getPointAt(q2); g = yol.getTangentAt(q2); } v.position.set(p.x, .12+Math.sin(s*1.3+n)*.03, p.z); v.rotation.y = -Math.atan2(g.z,g.x); });
    var z = zon(sim), zr = zR; ["gok","yer","uzak"].forEach(function(a){ zr[a].copy(r(z[0][a])).lerp(r(z[1][a]), z[2]); }); sahne.background.copy(zr.gok).convertLinearToSRGB(); sahne.fog.color.copy(sahne.background); yerM.color.copy(zr.yer); uzakM.color.copy(zr.uzak);
    var gece = Math.max(0,Math.min(1,(sim-8.9)/.7)); hemi.intensity = .74-gece*.2; gun.intensity = .6-gece*.18; kar.visible = sim > 8.2;
    /* kamera */
    var yk = 1-Math.min(1,Math.abs(sim-Math.round(sim))*2.4), dar = kam.aspect < .8, gir = Math.max(0,1-sim), sonu = Math.max(0,sim-12);
    if(sim<.5||sim>12.4) yk = 0; yk = yk*yk*(3-2*yk);
    fs[0] += (fare[0]-fs[0])*.06; fs[1] += (fare[1]-fs[1])*.06;
    var uz = (dar?39:33)-yk*(dar?4:7)+gir*3, kx = P.x+yk*3.5-6*(1-yk)-gir*2, ky = 11.5-yk*3.2+gir*5, kz = P.z+uz;
    var hx = P.x+(dar?yk*7.5:yk*3.6)+(1-yk)*5, hy = dar ? 1.2-yk*1.2 : 4.6-yk*.4+gir*1.5, hz = P.z-6;
    if(gir > 0){ if(dar) hy += gir*7.5; else hx -= gir*7; }
    if(sonu > 0){ var M = makas, e = Math.min(1,sonu); e = e*e*(3-2*e); kx += (M.x-26-kx)*e; ky += (15-ky)*e; kz += (M.z+24-kz)*e; hx += (M.x+9-hx)*e; hy += ((dar?6:7.5)-hy)*e; hz += (M.z-1-hz)*e; if(secim>=0){ var v0 = vagon[0].position, w = Math.min(1,dalP*1.6); hx += (v0.x+6-hx)*w*.55; hz += (v0.z-hz)*w*.5; kx += w*15; } }
    kp0.set(kx+fs[0]*2.4+Math.sin(t*.35)*.25, ky-fs[1]*1.6, kz); bak.set(hx,hy,hz); kam.position.copy(kp0); kam.lookAt(bak);
    gun.position.set(P.x-16,34,P.z+26); gun.target.position.set(P.x+4,0,P.z-8); if(sonu>0){ gun.position.x += sonu*22; gun.target.position.x += sonu*22; }
    kolu.rotation.z += ((secim===0?.62:secim===1?-.62:Math.sin(t*1.5)*.12)-kolu.rotation.z)*.1; kolu.rotation.x += ((secim===0?-.3:secim===1?.3:0)-kolu.rotation.x)*.1;
    canli.forEach(function(f){ f(t,dt,yolcu); });
    durak.forEach(function(d){ var y = Math.abs(d.x-P.x) < 62; d.g.visible = y; if(y) d.ka.forEach(function(f){ f(t); }); });
    re.render(sahne, kam); ilk = false;
    if(ayar.kare) ayar.kare(sim);
  }
  var rid = 0, calis = false;
  function dongu(ms){ if(!calis) return; rid = requestAnimationFrame(dongu); kare(ms); }
  function fareF(e){ fare = [e.clientX/innerWidth*2-1, e.clientY/innerHeight*2-1]; }
  addEventListener("resize", boyut); if(matchMedia("(hover:hover)").matches) addEventListener("pointermove", fareF);
  boyut();
  return {
    git:function(p){ hedef = p; }, zipla:function(p){ hedef = sim = p; }, sec:function(n){ secim = n; dalP = 0; },
    oynat:function(a){ if(a && !calis){ calis = true; son = performance.now()/1000; rid = requestAnimationFrame(dongu); } else if(!a){ calis = false; cancelAnimationFrame(rid); } },
    tek:function(ms){ kare(ms); }, boyut:boyut,
    bitir:function(){ calis = false; cancelAnimationFrame(rid); removeEventListener("resize", boyut); removeEventListener("pointermove", fareF); sahne.traverse(function(o){ if(o.geometry) o.geometry.dispose(); }); re.dispose(); }
  };
};
})();
