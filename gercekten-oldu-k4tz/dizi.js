/* Gerçekten oldu, dizi oynatıcısı: film -> öğrencinin işi -> gerçek -> soru -> son */
(function(){
"use strict";
var D = {}, B, KAT = {}, kat, arka;
var $ = function(s, e){ return (e||document).querySelector(s); }, $$ = function(s, e){ return [].slice.call((e||document).querySelectorAll(s)); };
var ctx, ana, ham = {}, tampon = {}, calan = [], sesli = true, zaman = [], adim = 0;
D.$ = $; D.$$ = $$;

/* ---- ses ---- */
function sesAc(){
  if(ctx){ if(ctx.state === "suspended") ctx.resume(); return; }
  var A = window.AudioContext || window.webkitAudioContext; if(!A) return;
  ctx = new A(); ana = ctx.createGain(); ana.connect(ctx.destination); if(ctx.state === "suspended") ctx.resume();
}
/* önce iner (sayfa açılınca, sessizce), düğmeye basılınca çözülür; inmezse null döner ve bir dahakine yeniden denenir */
function indir(ad){ return ham[ad] || (ham[ad] = al((/^(oda|gerilim|b|bd|son|lamba|ciz)$/.test(ad) ? "../ortak/" : "s/")+ad+".mp3").catch(function(){ ham[ad] = null; return null; })); }
function yukle(ad){
  if(!tampon[ad]) tampon[ad] = indir(ad).then(function(b){ if(!b) throw 0; return new Promise(function(ok, no){ var p = ctx.decodeAudioData(b, ok, no); if(p && p.catch) p.catch(no); }); }).catch(function(){ tampon[ad] = ham[ad] = null; return null; });
  return tampon[ad];
}
/* dosyadan açılınca fetch çalışmaz, ses.js içindeki gömülü sesler kullanılır */
function al(y){
  var g = window.GOMSES && GOMSES[y.split("/").pop()];
  if(g){ var s = atob(g), a = new Uint8Array(s.length); for(var i=0;i<s.length;i++) a[i] = s.charCodeAt(i); return Promise.resolve(a.buffer); }
  var bir = function(){ return fetch(y+"?2").then(function(r){ if(!r.ok) throw 0; return r.arrayBuffer(); }); };
  return bir().catch(function(){ return sure(900).then(bir); });
}
/* enc: ses bu kadar milisaniyede inmezse beklenmez, sessiz sürer */
function cal(ad, o){
  o = o || {}; var benim = adim;
  if(!ctx) return Promise.resolve(null);
  return (o.enc ? Promise.race([yukle(ad), sure(o.enc)]) : yukle(ad)).then(function(b){
    if(!b || benim !== adim) return null;
    var k = ctx.createBufferSource(), g = ctx.createGain(), v = o.g == null ? 1 : o.g; k.buffer = b; k.loop = !!o.dongu; g.gain.value = o.gec ? 0 : v; if(o.gec) g.gain.linearRampToValueAtTime(v, ctx.currentTime+o.gec);
    k.connect(g); g.connect(ana); var bas = ctx.currentTime+(o.gecik||0); k.start(bas); var n = {k:k, g:g, bas:bas, sure:b.duration}; calan.push(n); k.onended = function(){ if(o.bitti && benim === adim) o.bitti(); }; return n;
  });
}
function sus(sure){ calan.forEach(function(n){ var s = n.k.loop ? Math.max(sure||.3, 2) : sure||.3; try{ n.k.onended = null; n.g.gain.cancelScheduledValues(ctx.currentTime); n.g.gain.setValueAtTime(n.g.gain.value, ctx.currentTime); n.g.gain.linearRampToValueAtTime(0, ctx.currentTime+s); n.k.stop(ctx.currentTime+s+.05); }catch(e){} }); calan = []; }
$("#ses").onclick = function(){ sesli = !sesli; this.textContent = sesli ? "Sesi kapat" : "Sesi aç"; this.setAttribute("aria-pressed", !sesli); if(ana) ana.gain.value = sesli ? 1 : 0; };

/* ---- sahne ---- */
function sure(ms){ return new Promise(function(ok){ setTimeout(ok, ms, null); }); }
/* görüntü ekrana gelmeye hazır olunca (videoda durağan ilk kare yeter) */
function hazirMi(e){
  if(e.hazir) return e.hazir.catch(function(){}); if(e.tagName === "IMG" ? e.complete : e.readyState > 1) return Promise.resolve();
  return new Promise(function(ok){ ["load","loadeddata","error"].forEach(function(x){ e.addEventListener(x, ok, {once:true}); }); if(e.poster){ var i = new Image(); i.onload = ok; i.src = e.poster; } });
}
function bekle(ms, f){ var b = adim, t = setTimeout(function(){ if(b === adim) f(); }, ms); zaman.push(t); return t; }
function temizle(){ adim++; zaman.forEach(function(t){ clearTimeout(t); cancelAnimationFrame(t); clearInterval(t); }); zaman = []; if(ctx) sus(); }
function sahne(id){ temizle(); $$(".ek").forEach(function(e){ var a = e.id === id; e.classList.toggle("on", a); e.inert = !a; $$("video,canvas", e).forEach(function(v){ if(!a && v.pause) v.pause(); }); }); $("#ses").hidden = id === "ac"; }
/* videonun adresi sırası gelince verilir; oynatılacaksa hemen */
function kaynak(v){ if(v._kay){ v.src = v._kay; v._kay = null; } }
function oyn(v){ kaynak(v); var p = v.play(); if(p && p.catch) p.catch(function(){}); }
/* aynı kare filmde birkaç kez geçer; her geçişte sıradaki kamera planı oynar */
function sira(ad, k, K){ var n = 0, g = K[k][1]; (ad === "f1" ? [] : B.kes.f1).concat(ad === "y" ? B.kes.f2 : [], K.slice(0, k)).forEach(function(x){ if(x[1] === g) n++; }); return n; }
function kay(v, sn){ v.style.animation = "none"; void v.offsetWidth; v.style.animation = "kay "+(sn+1.2)+"s linear both"; }
function basla(v, sn){ if(!v || !v.play) return; kaynak(v); try{ v.currentTime = sn||0; }catch(e){} oyn(v); }

/* ---- film: anlatıcının cümlelerine göre kesilir
   kes satırı: [cümle no, görüntü ya da null, başlangıç sn, dev yazı, cümle içi gecikme, süzgeç] ---- */
/* anlatıcının sesi ve ilk görüntü gelmeden film başlamaz; bağlantı çok yavaşsa sessiz ya da görüntüsüz de olsa başlar */
function gerek(ad, on){ var ilk = (on ? B.yine.onkes[D.suclu] : B.kes[ad]).filter(function(x){ return x[1]; })[0]; return Promise.all([ctx ? Promise.race([Promise.all([yukle(ad), on && yukle(on)]).then(function(r){ return r[0]; }), sure(20000)]) : null, ilk ? Promise.race([hazirMi(KAT[ilk[1]]), sure(6000)]) : null]); }
function film(ad, sonra, on){
  var L = ALTY[ad], K = B.kes[ad], kayma = 0;
  if(on){ var O = ALTY[on]; kayma = O[O.length-1][1]+.4; L = O.concat(L.map(function(x){ return [x[0]+kayma, x[1]+kayma, x[2]]; })); K = B.yine.onkes[D.suclu].concat(K.map(function(x){ x = x.slice(); x[0] += O.length; return x; })); }
  sahne("film"); var alt = $("#film .alty span"), dev = $("#film .dev"), ince = $("#film .ince"), son = L[L.length-1][1]+.9, cum = -1, kes = -1, t0 = performance.now(), n = null, bitti = false, basladi = false, b = adim;
  alt.textContent = ""; alt.parentNode.classList.remove("giz"); dev.className = "dev"; dev.textContent = ""; $$(".g", kat).forEach(function(e){ e.classList.remove("g"); });
  function git(){ if(bitti) return; bitti = true; sonra(); }
  $("#film .gec").onclick = git;
  arka.then(function(){ if(b === adim){ cal("gerilim", {dongu:true, g:.9, gec:1.5}); cal("oda", {dongu:true, g:.7}); } });
  bekle(1200, function(){ if(!basladi) alt.textContent = "Yükleniyor"; });
  gerek(ad, on).then(function(r){ if(b !== adim || !r[0]) return null; if(!on) return cal(ad); cal(ad, {gecik:kayma}); (B.yine.efekt||[]).forEach(function(e){ cal(e[0], {gecik:kayma+ALTY[ad][e[1]][0]+e[2], g:e[3]||1}); }); return cal(on); }).then(function(q){
    if(b !== adim) return; basladi = true; alt.textContent = ""; n = q; t0 = performance.now();
    (function f(){
      if(b !== adim) return; var t = n ? ctx.currentTime-n.bas : (performance.now()-t0)/1000, i, c = -1, k = -1;
      for(i=0;i<L.length;i++) if(t >= L[i][0]-.05) c = i;
      if(c !== cum){ cum = c; alt.textContent = c < 0 ? "" : L[c][2]; }
      for(i=0;i<K.length;i++) if(t >= L[K[i][0]][0]+(K[i][4]||0)-.08) k = i;
      if(k !== kes){ kes = k; var x = K[k]; $$(".g", kat).forEach(function(e){ e.classList.remove("g"); if(e.cek && e !== KAT[x[1]]) e.pause(); });
        if(x[1] && KAT[x[1]]){ var v = KAT[x[1]]; v.classList.add("g"); v.style.filter = x[5] || (B.suz && B.suz[x[1]]) || ""; var bit = K[k+1] ? L[K[k+1][0]][0]+(K[k+1][4]||0) : son, uz = v.duration > 0 ? v.duration : 8;
          if(v.cek) v.cek(sira(ad, k, K), bit-t); else if(v.play) basla(v, Math.max(0, Math.min(x[2]||0, uz-.1-(bit-t)))); else kay(v, bit-t); }
        alt.parentNode.classList.toggle("giz", !!x[3] && x[3].charAt(0) !== "#" && x[3].length > 5); dev.className = "dev"+(x[3] ? " g"+(x[3].charAt(0) === "#" ? " para" : x[3].length > 12 ? " soz" : "") : ""); if(x[3]) sayi(dev, x[3]); }
      ince.style.width = Math.min(100, 100*t/son)+"%";
      if(t > son){ git(); return; } zaman.push(requestAnimationFrame(f));
    })();
  });
}
/* büyük yazı: # ile başlayan sayı sıfırdan sayar; satır ekrana sığmıyorsa yazı küçülür */
function sayi(e, m){
  e.style.fontSize = ""; if(m.charAt(0) !== "#"){ e.textContent = m; return; }
  var p = m.slice(1).split("|"), t = performance.now(), b = adim, birim = p[1] ? (p[1].length > 2 ? "<span>\u00a0"+p[1]+"</span>" : "\u00a0"+p[1]) : "";
  function yaz(u){ e.innerHTML = "<div>"+Math.round(+p[0]*u).toLocaleString("tr-TR")+birim+"</div>"; }
  yaz(1); var en = e.firstChild.getBoundingClientRect().width, kap = innerWidth*.84; if(en > kap) e.style.fontSize = parseFloat(getComputedStyle(e).fontSize)*kap/en+"px";
  (function f(){ if(b !== adim) return; var u = Math.min(1,(performance.now()-t)/1500); yaz(1-Math.pow(1-u,3)); if(u < 1) requestAnimationFrame(f); })();
}

/* ---- bölüm parçaları ---- */
function medya(n, s, sonra){
  /* canli.js'te planı olan kare derinlikli sahne olarak çizilir; ekran kartı el vermezse duran kare yavaşça kayar */
  var m = window.MINI && MINI[n], c = window.CANLI && CANLI[n], e = c && window.DERIN ? DERIN.yap("v/"+n, c, {mini:m, once:yol(n), sonra:sonra}) : null, f = !!c || B.foto.indexOf(n) > -1 || /^(s1b|q1b)$/.test(n);
  if(!e){ e = document.createElement(f ? "img" : "video"); if(m) e.style.background = "#000 url("+m+") center/cover no-repeat"; if(f) e.alt = ""; else { e.muted = true; e.playsInline = true; e.setAttribute("playsinline",""); e.preload = sonra ? "metadata" : "auto"; e.poster = "v/"+n+".jpg"; }
    if(f) e.src = yol(n); else { e._kay = "v/"+n+".mp4"; if(sonra) sonra.then(function(){ kaynak(e); }); else kaynak(e); } }
  e.className = "dolu "+(s||""); if(B.konum && B.konum[n]) e.style.setProperty("--op", B.konum[n]); return e;
}
/* oyundaki fotoğraf: filmde zaten inen dosyanın kendisi; inene kadar altında bulanık önizlemesi durur (style içine yazılır) */
function yol(n){ var g = window.GOMRES && GOMRES[n]; return g ? g : "v/"+n+(KAT[n] && KAT[n].cek ? ".webp" : ".jpg"); }
D.foto = function(n){ var m = window.MINI && MINI[n]; return "background-image:url("+yol(n)+")"+(m ? ",url("+m+")" : ""); };
D.medya = medya; D.oyn = oyn; D.basla = basla; D.cal = cal; D.sus = sus; D.bekle = bekle;
/* sesi başlatır, ms sonra sıradakine geçer; ses geç inerse sıra bozulmaz */
D.calip = function(ad, ms, f){ var b = adim; cal(ad, {enc:5000}).then(function(){ if(b === adim) bekle(ms, f); }); }; D.ses = function(){ return !!ctx; };
D.tekrar = function(ms, f){ var b = adim, t = setInterval(function(){ if(b === adim) f(); else clearInterval(t); }, ms); zaman.push(t); return t; };
D.ekle = function(u, h){ var d = document.createElement("div"); d.innerHTML = h; var e = d.firstElementChild; u.appendChild(e); return e; };
D.kac = function(s){ return String(s).replace(/[&<>"]/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]; }); };
/* öğrencinin işi: html kurar, istenirse arkada görüntü döner */
D.ekran = function(html, o){
  o = o||{}; sahne("oyun"); var e = $("#oyun"); e.innerHTML = '<div class="oy"><div class="or'+(o.sinif ? " "+o.sinif : "")+'">'+html+'</div></div>';
  if(o.arka){ var m = medya(o.arka); m.style.opacity = o.op||.3; m.loop = true; e.insertBefore(m, e.firstChild); if(m.play) oyn(m); }
  if(ctx){ cal("oda", {dongu:true, g:.7}); if(o.gerilim) cal("gerilim", {dongu:true, g:.7, gec:1}); }
  return $(".or", e);
};
/* öğrencinin işi bitti: kısa cümle, sonra gerçek. not: son ekranda söylenecek kişisel cümle */
D.bitir = function(m, not){
  D.not = not||""; function git(){ film("f2", hukum); } if(!m){ git(); return; }
  sahne("film"); $$(".g", kat).forEach(function(e){ e.classList.remove("g"); }); $("#film .alty span").textContent = ""; $("#film .ince").style.width = 0;
  var d = $("#film .dev"); d.style.fontSize = ""; d.textContent = m; d.className = "dev g soz"; $("#film .gec").onclick = git; bekle(Math.max(2200, 1000+m.length*55), git);
};
function hukum(){ sahne("huk"); basla($("#huk .dolu"), B.soru.sn); if(ctx){ cal("oda", {dongu:true, g:.7}); cal("gerilim", {dongu:true, g:.7, gec:1}); } }

/* ---- ikinci aşama: suçludan kurala. b.yine: "yine oldu" filmi; b.kural(D): öğrencinin kâğıttaki işi, her bölümde kendi biçiminde ---- */
function ikinci(){ if(ctx) (B.yine.sesler||[]).reduce(function(p, n){ return p.then(function(){ return yukle(n); }); }, yukle("y")); (B.yine.resim||[]).forEach(function(n){ new Image().src = yol(n); }); if(document.fonts) document.fonts.load("700 20px Kalem", "ğş"); film("y", function(){ B.kural(D); }, B.yine.on[D.suclu]); }
/* ışıklı kâğıt: kara oda biter, beyaz sayfa açılır */
D.film = film;
D.kagit = function(html, o){
  o = o||{}; sahne("kagit"); var k = $("#kagit"), e = $(".ic", k); if(B.yine.kagit) k.style.cssText = D.foto(B.yine.kagit); k.classList.remove("yak"); if(o.lamba){ void k.offsetWidth; k.classList.add("yak"); } e.className = "ic"+(o.sinif ? " "+o.sinif : ""); e.innerHTML = html; k.scrollTop = 0;
  if(ctx){ cal("oda", {dongu:true, g:.45}); if(o.lamba) cal("lamba", {g:.45}); } return e;
};
/* kalemle çizer: cümlenin üstü soldan sağa çizilir */
D.ciz = function(e, ms){ $$("del:not(.on)", e).forEach(function(x, i){ bekle((ms||0)+i*500, function(){ x.classList.add("on"); }); }); };
/* itiraz: kuralın bedelini ödeyen biri konuşur */
D.itiraz = function(n, html){ sahne("itiraz"); var e = $("#itiraz .ic"); e.innerHTML = html; $("#itiraz").scrollTop = 0; var m = $("#itiraz .dolu"); if(m) m.remove(); m = medya(n); $("#itiraz").insertBefore(m, $("#itiraz").firstChild); if(m.play) oyn(m); if(ctx){ cal("oda", {dongu:true, g:.6}); cal("gerilim", {dongu:true, g:.6, gec:1}); } return e; };
/* imza yeri: parmakla ya da fareyle; yalnız bu ekranda kalır, hiçbir yere gitmez */
D.imza = function(c, f){
  var o = Math.min(2, window.devicePixelRatio||1), x = c.getContext("2d"), r = c.getBoundingClientRect(), s = null, uz = 0;
  c.width = r.width*o; c.height = r.height*o; x.scale(o, o); x.lineCap = x.lineJoin = "round"; x.strokeStyle = "#1d3fae";
  function yer(e){ var q = c.getBoundingClientRect(); return {x:e.clientX-q.left, y:e.clientY-q.top}; }
  c.onpointerdown = function(e){ e.preventDefault(); try{ c.setPointerCapture(e.pointerId); }catch(h){} s = yer(e); s.k = 2.4; s.o = s; };
  c.onpointermove = function(e){ if(!s) return; (e.getCoalescedEvents && e.getCoalescedEvents().length ? e.getCoalescedEvents() : [e]).forEach(function(h){
    var p = yer(h), m = Math.hypot(p.x-s.x, p.y-s.y); if(m < 1) return; uz += m; p.k = s.k+(Math.max(1.3, 3.4-m*.09)-s.k)*.3; p.o = {x:(p.x+s.x)/2, y:(p.y+s.y)/2};
    x.beginPath(); x.lineWidth = p.k; x.moveTo(s.o.x, s.o.y); x.quadraticCurveTo(s.x, s.y, p.o.x, p.o.y); x.stroke(); s = p; }); f(uz); };
  c.onpointerup = c.onpointercancel = function(){ s = null; };
};
/* son sayfanın altı: düğmeler, "başına gelirse" ve kaynaklar */
D.alt = function(){
  try{ var i = JSON.parse(localStorage.getItem("go-izlendi")||"{}"); i[B.no] = 1; localStorage.setItem("go-izlendi", JSON.stringify(i)); }catch(e){}
  return '<details><summary>Bu senin başına gelirse</summary><div class="uc">'+B.koru.map(function(k){ return '<div><b>'+k[0]+'</b><p>'+k[1]+'</p></div>'; }).join("")+'</div></details><details><summary>Neyi biliyoruz, neyi canlandırdık?</summary><p class="not">'+B.bilgi+' Görüntüler ve sesler yapay zekâyla üretildi; gördüğün kişiler gerçekte yok. Kaynaklar: '+B.kaynak.map(function(k){ return '<a href="'+k[1]+'" target="_blank" rel="noopener">'+k[0]+'</a>'; }).join(", ")+'.</p></details>';
};
/* anlatıcı araya girer: yeni söz başlayınca eskisi susar */
var SOZ = null, sozNo = 0;
function kis(n, sn){ try{ if(window.KAYIT && n.id != null){ KAYIT[n.id].dur = ctx.currentTime; KAYIT[n.id].sus = sn; } n.g.gain.cancelScheduledValues(ctx.currentTime); n.g.gain.setValueAtTime(n.g.gain.value, ctx.currentTime); n.g.gain.linearRampToValueAtTime(0, ctx.currentTime+sn); n.k.stop(ctx.currentTime+sn+.05); }catch(e){} }
D.sustur = function(){ sozNo++; if(SOZ) kis(SOZ, .12); SOZ = null; };
D.soyle = function(ad, ms){ if(!ctx) return; D.sustur(); var b = sozNo, t = performance.now(); yukle(ad).then(function(){ return b === sozNo ? cal(ad, {gecik:Math.max(0, (ms||0)-(performance.now()-t))/1000}) : null; }).then(function(n){ if(n && b !== sozNo) kis(n, .05); else if(n) SOZ = n; }); };
/* öğrencinin kâğıdı: A4, okul panosuna asılır. o.satir: [[anlatıcının cümlesi, [[tür, söz]...]]...]; tür: yz basılı, el kendi yazısı, sil karaladığı, silyz karaladığı basılı söz */
D.kagidim = function(o){
  var W = 1654, H = 2339, M = 150, c = document.createElement("canvas"), x = c.getContext("2d"), MR = "#16181b", KL = "#1c3f9f", y = M;
  c.width = W; c.height = H; var g = x.createLinearGradient(0, 0, W, H); g.addColorStop(0, "#fbf7ee"); g.addColorStop(1, "#ebe4d6"); x.fillStyle = g; x.fillRect(0, 0, W, H); x.textBaseline = "alphabetic";
  function yz(t, px, r, k, a){ x.font = k+" "+px+"px Mona,sans-serif"; x.fillStyle = r; x.globalAlpha = a||1; x.fillText(t, M, y); x.globalAlpha = 1; }
  function karala(x0, x1, yy, px){ x.strokeStyle = KL; x.lineWidth = px*.105; x.lineCap = "round"; x.beginPath(); x.moveTo(x0, yy+px*.03); x.quadraticCurveTo((x0+x1)/2, yy-px*.07, x1, yy-px*.02); x.stroke(); }
  function akit(L, px, olc){
    var X = M, s = px*1.32; y += px*1.05;
    L.forEach(function(p){ var el = p[0] === "el" || p[0] === "sil", kr = p[0].indexOf("sil") === 0, f = el ? "700 "+Math.round(px*1.24)+"px Kalem" : "600 "+px+"px Mona,sans-serif", ilk = null; x.font = f; var b = x.measureText(" ").width;
      p[1].split(" ").forEach(function(w){ var en = x.measureText(w).width; if(X+en > W-M && X > M){ if(ilk !== null && !olc) karala(ilk, X-b, y-px*.3, px); X = M; y += s; ilk = null; } x.font = f; x.fillStyle = el ? KL : MR; x.globalAlpha = p[0] === "sil" ? .4 : p[0] === "silyz" ? .45 : 1; if(!olc) x.fillText(w, X, y); x.globalAlpha = 1; if(kr && ilk === null) ilk = X-6; X += en+b; });
      if(ilk !== null && !olc) karala(ilk, X-b+6, y-px*.3, px); });
    y += px*.3;
  }
  function resim(n){ return new Promise(function(ok){ var i = new Image(); i.onload = function(){ ok(i); }; i.onerror = function(){ ok(null); }; i.src = yol(n); }); }
  return Promise.all([document.fonts.load("700 60px Kalem", "ğş"), document.fonts.load("800 60px Mona", "ğş")].concat((o.foto||[]).map(resim))).then(function(r){
    var F = r.slice(2).filter(Boolean); y += 30; yz("Gerçekten oldu, "+o.no+". bölüm: "+o.ad, 34, MR, 600, .7); y += 40;
    if(F.length){ var gw = (W-2*M-40)/2, gh = gw*2/3; F.forEach(function(i, k){ x.save(); x.translate(M+gw/2+k*(gw+40), y+gh/2+24); x.rotate((k ? 1 : -1)*.014); x.shadowColor = "rgba(50,36,10,.32)"; x.shadowBlur = 34; x.shadowOffsetY = 14; x.fillStyle = "#fffefb"; x.fillRect(-gw/2, -gh/2, gw, gh+18); x.shadowColor = "transparent"; x.drawImage(i, -gw/2+14, -gh/2+14, gw-28, gh-28); x.restore(); }); y += gh+110; }
    var y0 = y, px = 66, ara; do{ px -= 4; y = y0; o.satir.forEach(function(q){ akit(q[1], px, true); y += 68; }); }while(px > 38 && y > H-745); ara = Math.max(26, Math.min(78, (H-720-y)/o.satir.length+34)); y = y0;
    o.satir.forEach(function(q){ y += ara; yz(q[0], 36, MR, 400, .74); y += 6; akit(q[1], px); y += 28; });
    if(o.imza){ x.drawImage(o.imza, M, y-6, 560, 560*o.imza.height/o.imza.width); y += 150; }
    else { y += 104; x.font = "700 92px Kalem"; x.fillStyle = KL; x.fillText("imzaladım", M+40, y); x.strokeStyle = KL; x.lineWidth = 4; x.beginPath(); x.moveTo(M, y+22); x.lineTo(M+x.measureText("imzaladım").width+90, y+22); x.stroke(); }
    y = Math.max(y+150, H-418); yz(o.son, 132, MR, 800); y = H-268; yz("Sen ne yazardın?", 42, MR, 600); var a0 = M+x.measureText("Sen ne yazardın?").width+24; x.strokeStyle = MR; x.globalAlpha = .6; x.lineWidth = 4; x.lineCap = "round"; x.setLineDash([1, 13]); x.beginPath(); x.moveTo(a0, y+5); x.lineTo(W-M, y+5); x.stroke(); x.setLineDash([]); x.globalAlpha = 1; y = H-132; yz("Dijital Etik Köşesi", 34, MR, 600, .7);
    return new Promise(function(ok, no){ try{ c.toBlob(ok, "image/png"); }catch(e){ no(e); } });
  }).catch(function(e){ if(!o.foto) throw e; o.foto = null; return D.kagidim(o); });   /* dosyadan açılınca resim okunamaz: resimsiz çizilir */
};
D.indir = function(b, ad){ var a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = ad; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function(){ URL.revokeObjectURL(a.href); }, 4000); };
D.basaDon = function(){ $("#bas2").onclick(); };

window.BOLUM = function(b){
  if(window.YENIKUR) YENIKUR(b); B = b; b.foto = b.foto||[]; var o = $("#oda"), S = b.soru, sonra = b.no < 12 ? ("0"+(b.no+1)).slice(-2) : null;
  document.title = b.ad+" · Gerçekten oldu";
  o.insertAdjacentHTML("afterbegin",
    '<section class="ek on golge" id="ac"><a class="marka" href="../index.html">Gerçekten oldu</a><div class="alt"><h1>'+b.ad+'</h1><p>'+b.alt+'</p><button class="d" id="basla">'+(b.dugme||"Başla")+'</button><p class="not">'+b.no+'. bölüm. '+(b.dk||3)+' dakika. Ses açık olsun.</p></div></section>'+
    '<section class="ek" id="film"><div class="kat"></div><div class="dev"></div><div class="alty" aria-live="polite"><span></span></div><button class="gec">Geç</button><div class="ince"></div></section><section class="ek" id="oyun"></section>'+
    '<section class="ek golge kay" id="huk"><div class="ic"><h2>'+S.b+'</h2><p>'+(S.p||"")+'</p><div class="sec">'+S.sec.map(function(x, i){ return '<button data-h="'+i+'">'+x[0]+'<small>'+x[1]+'</small></button>'; }).join("")+'</div></div></section>'+
    '<section class="ek kagit" id="kagit"><div class="ic"></div></section><section class="ek golge kay" id="itiraz"><div class="ic"></div></section>'+
    '<section class="ek kay" id="son"><div class="ic"><h2 id="sonb"></h2><p id="sont"></p><div class="uc">'+b.koru.map(function(k){ return '<div><b>'+k[0]+'</b><p>'+k[1]+'</p></div>'; }).join("")+'</div><div class="sr">'+(sonra ? '<a class="d" href="../'+sonra+'/index.html">Sonraki bölüm</a>' : '<a class="d" href="../index.html">Bütün bölümler</a>')+'<button class="d h" id="bas2">Baştan izle</button>'+(sonra ? '<a class="d h" href="../index.html">Bölümler</a>' : '')+'</div><details><summary>Neyi biliyoruz, neyi canlandırdık?</summary><p class="not">'+b.bilgi+' Görüntüler ve sesler yapay zekâyla üretildi; gördüğün kişiler gerçekte yok. Kaynaklar: '+b.kaynak.map(function(k){ return '<a href="'+k[1]+'" target="_blank" rel="noopener">'+k[0]+'</a>'; }).join(", ")+'.</p></details></div></section>');
  /* yavaş bağlantıda sıra: kapak, anlatıcının sesi, sahneler (filmdeki sırayla, ikişer; oyunun fotoğrafları ikinci filmden önce), arka sesler, kalanı */
  var ver, video = !(window.CANLI && CANLI[b.kapak]) && b.foto.indexOf(b.kapak) < 0, a = medya(b.kapak, "", video ? new Promise(function(f){ ver = f; }) : null); a.loop = true; $("#ac").insertBefore(a, $("#ac").firstChild); if(a.cek) oyn(a);
  var ilkses = Promise.race([hazirMi(a), sure(2500)]).then(function(){ return Promise.race([indir("f1"), sure(7000)]); });
  if(video) ilkses.then(function(){ ver(); if($("#ac").classList.contains("on")) oyn(a); });
  var kol = [ilkses, ilkses], sirali = []; b.kes.f1.concat((b.oyunda||[]).map(function(n){ return [0, n]; }), b.kes.f2, b.yine ? [].concat.apply([], b.yine.onkes).concat(b.kes.y, b.kes.it||[]) : []).forEach(function(x){ if(x[1] && sirali.indexOf(x[1]) < 0) sirali.push(x[1]); });
  b.medya.concat(b.foto).forEach(function(n){ if(sirali.indexOf(n) < 0) sirali.push(n); }); kat = $("#film .kat");
  sirali.forEach(function(n, i){ var e = medya(n, "sol", kol[i%2]); kat.appendChild(e); KAT[n] = e; kol[i%2] = kol[i%2].then(function(){ return Promise.race([hazirMi(e), sure(6000)]); }); });
  arka = Promise.race([Promise.all(kol), sure(12000)]).then(function(){ indir("gerilim"); indir("oda"); $$("video").forEach(function(v){ v.preload = "auto"; }); });
  $("#huk").insertBefore(medya(S.arka, "", arka), $("#huk").firstChild); var sm = medya(b.sonArka||S.arka, "", arka); sm.style.opacity = .62; $("#son").insertBefore(sm, $("#son").firstChild); if(window.DERIN && a.cek) DERIN.isit([a]);
  if(window.DERIN) DERIN.isit($$("canvas", kat));
  $$("#huk [data-h]").forEach(function(d){ d.onclick = function(){ if(b.kural){ D.suclu = +d.dataset.h; ikinci(); return; } var s = S.sec[+d.dataset.h]; $("#sonb").textContent = s[2]; $("#sont").textContent = s[3]+(D.not ? " "+D.not : ""); sahne("son"); $("#son").scrollTop = 0; if(sm.cek) oyn(sm); if(ctx) cal("oda", {dongu:true, g:.6}); try{ var i = JSON.parse(localStorage.getItem("go-izlendi")||"{}"); i[b.no] = 1; localStorage.setItem("go-izlendi", JSON.stringify(i)); }catch(e){} }; });
  /* oyunda bakılacak fotoğraf varsa (oyunda:[...]) o inmeden oyun açılmaz, en çok 10 sn; bu sırada filmin son karesi durur */
  function oyunaGec(){
    D.not = ""; if(!b.oyunda){ b.oyun(D); return; }
    temizle(); var u = adim; bekle(300, function(){ $("#film .alty span").textContent = "Yükleniyor"; });
    Promise.race([Promise.all(b.oyunda.map(function(n){ return new Promise(function(ok){ var i = new Image(); i.onload = i.onerror = ok; i.src = yol(n); }); })), sure(10000)]).then(function(){ if(u === adim) b.oyun(D); });
  }
  /* bekleme gerekiyorsa kapakta, düğmenin üstünde olur */
  var basildi = false; $("#basla").onclick = function(){
    if(basildi) return; basildi = true; var d = this, u = adim, t = setTimeout(function(){ d.disabled = true; d.textContent = "Yükleniyor"; }, 300);
    sesAc(); if(ctx) arka.then(function(){ (b.sesler||[]).concat("f2").forEach(yukle); });
    if(window.SON||/[?&]son/.test(location.search)){ clearTimeout(t); basildi = false; hukum(); return; }
    gerek("f1").then(function(){ clearTimeout(t); basildi = d.disabled = false; d.textContent = b.dugme||"Başla"; if(u === adim) film("f1", oyunaGec); });
  };
  $("#bas2").onclick = function(){ D.not = ""; sahne("ac"); if(a.play) oyn(a); };
  $$(".ek").forEach(function(e){ e.inert = e.id !== "ac"; }); document.body.classList.add("bol");
  window.GO = {sahne:sahne, film:film, oyun:oyunaGec, hukum:hukum, ikinci:ikinci, D:D};
};
document.addEventListener("visibilitychange", function(){ if(ctx) document.hidden ? ctx.suspend() : ctx.resume(); });
})();
