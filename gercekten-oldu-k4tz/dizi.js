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
function indir(ad){ return ham[ad] || (ham[ad] = al((ad === "oda" || ad === "gerilim" ? "../ortak/" : "s/")+ad+".mp3").catch(function(){ ham[ad] = null; return null; })); }
function yukle(ad){
  if(!tampon[ad]) tampon[ad] = indir(ad).then(function(b){ return new Promise(function(ok, no){ ctx.decodeAudioData(b, ok, no); }); }).catch(function(){ tampon[ad] = ham[ad] = null; return null; });
  return tampon[ad];
}
/* dosyadan açılınca fetch çalışmaz, ses.js içindeki gömülü sesler kullanılır */
function al(y){
  var g = window.GOMSES && GOMSES[y.split("/").pop()];
  if(g){ var s = atob(g), a = new Uint8Array(s.length); for(var i=0;i<s.length;i++) a[i] = s.charCodeAt(i); return Promise.resolve(a.buffer); }
  return fetch(y).then(function(r){ if(!r.ok) throw 0; return r.arrayBuffer(); });
}
/* enc: ses bu kadar milisaniyede inmezse beklenmez, sessiz sürer */
function cal(ad, o){
  o = o || {}; var benim = adim;
  if(!ctx) return Promise.resolve(null);
  return (o.enc ? Promise.race([yukle(ad), sure(o.enc)]) : yukle(ad)).then(function(b){
    if(!b || benim !== adim) return null;
    var k = ctx.createBufferSource(), g = ctx.createGain(), v = o.g == null ? 1 : o.g; k.buffer = b; k.loop = !!o.dongu; g.gain.value = o.gec ? 0 : v; if(o.gec) g.gain.linearRampToValueAtTime(v, ctx.currentTime+o.gec);
    k.connect(g); g.connect(ana); k.start(); var n = {k:k, g:g, bas:ctx.currentTime, sure:b.duration}; calan.push(n); k.onended = function(){ if(o.bitti && benim === adim) o.bitti(); }; return n;
  });
}
function sus(sure){ calan.forEach(function(n){ try{ n.k.onended = null; n.g.gain.cancelScheduledValues(ctx.currentTime); n.g.gain.setValueAtTime(n.g.gain.value, ctx.currentTime); n.g.gain.linearRampToValueAtTime(0, ctx.currentTime+(sure||.3)); n.k.stop(ctx.currentTime+(sure||.3)+.05); }catch(e){} }); calan = []; }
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
function sira(ad, k){ var n = 0, g = B.kes[ad][k][1], i, L = ad === "f2" ? B.kes.f1.concat(B.kes.f2.slice(0, k)) : B.kes.f1.slice(0, k); for(i=0;i<L.length;i++) if(L[i][1] === g) n++; return n; }
function kay(v, sn){ v.style.animation = "none"; void v.offsetWidth; v.style.animation = "kay "+(sn+1.2)+"s linear both"; }
function basla(v, sn){ if(!v || !v.play) return; kaynak(v); try{ v.currentTime = sn||0; }catch(e){} oyn(v); }

/* ---- film: anlatıcının cümlelerine göre kesilir
   kes satırı: [cümle no, görüntü ya da null, başlangıç sn, dev yazı, cümle içi gecikme, süzgeç] ---- */
/* anlatıcının sesi ve ilk görüntü gelmeden film başlamaz; bağlantı çok yavaşsa sessiz ya da görüntüsüz de olsa başlar */
function gerek(ad){ var ilk = B.kes[ad].filter(function(x){ return x[1]; })[0]; return Promise.all([ctx ? Promise.race([yukle(ad), sure(20000)]) : null, ilk ? Promise.race([hazirMi(KAT[ilk[1]]), sure(6000)]) : null]); }
function film(ad, sonra){
  sahne("film"); var alt = $("#film .alty span"), dev = $("#film .dev"), ince = $("#film .ince"), L = ALTY[ad], K = B.kes[ad], son = L[L.length-1][1]+.9, cum = -1, kes = -1, t0 = performance.now(), n = null, bitti = false, basladi = false, b = adim;
  alt.textContent = ""; dev.className = "dev"; dev.textContent = ""; $$(".g", kat).forEach(function(e){ e.classList.remove("g"); });
  function git(){ if(bitti) return; bitti = true; sonra(); }
  $("#film .gec").onclick = git;
  arka.then(function(){ if(b === adim){ cal("gerilim", {dongu:true, g:.9, gec:1.5}); cal("oda", {dongu:true, g:.7}); } });
  bekle(1200, function(){ if(!basladi) alt.textContent = "Yükleniyor"; });
  gerek(ad).then(function(r){ return b === adim && r[0] ? cal(ad) : null; }).then(function(q){
    if(b !== adim) return; basladi = true; alt.textContent = ""; n = q; t0 = performance.now();
    (function f(){
      if(b !== adim) return; var t = n ? ctx.currentTime-n.bas : (performance.now()-t0)/1000, i, c = -1, k = -1;
      for(i=0;i<L.length;i++) if(t >= L[i][0]-.05) c = i;
      if(c !== cum){ cum = c; alt.textContent = c < 0 ? "" : L[c][2]; }
      for(i=0;i<K.length;i++) if(t >= L[K[i][0]][0]+(K[i][4]||0)-.08) k = i;
      if(k !== kes){ kes = k; var x = K[k]; $$(".g", kat).forEach(function(e){ e.classList.remove("g"); if(e.cek && e !== KAT[x[1]]) e.pause(); });
        if(x[1] && KAT[x[1]]){ var v = KAT[x[1]]; v.classList.add("g"); v.style.filter = x[5] || (B.suz && B.suz[x[1]]) || ""; var bit = K[k+1] ? L[K[k+1][0]][0]+(K[k+1][4]||0) : son, uz = v.duration > 0 ? v.duration : 8;
          if(v.cek) v.cek(sira(ad, k), bit-t); else if(v.play) basla(v, Math.max(0, Math.min(x[2]||0, uz-.1-(bit-t)))); else kay(v, bit-t); }
        dev.className = "dev"+(x[3] ? " g"+(x[3].charAt(0) === "#" ? " para" : x[3].length > 12 ? " soz" : "") : ""); if(x[3]) sayi(dev, x[3]); }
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
  var m = window.MINI && MINI[n], c = window.CANLI && CANLI[n], e = c && window.DERIN ? DERIN.yap("v/"+n, c, {mini:m, once:"v/"+n+".jpg", sonra:sonra}) : null, f = !!c || B.foto.indexOf(n) > -1;
  if(!e){ e = document.createElement(f ? "img" : "video"); if(m) e.style.background = "#000 url("+m+") center/cover no-repeat"; if(f) e.alt = ""; else { e.muted = true; e.playsInline = true; e.setAttribute("playsinline",""); e.preload = sonra ? "metadata" : "auto"; e.poster = "v/"+n+".jpg"; }
    if(f) e.src = "v/"+n+".jpg"; else { e._kay = "v/"+n+".mp4"; if(sonra) sonra.then(function(){ kaynak(e); }); else kaynak(e); } }
  e.className = "dolu "+(s||""); if(B.konum && B.konum[n]) e.style.setProperty("--op", B.konum[n]); return e;
}
/* oyundaki fotoğraf: filmde zaten inen dosyanın kendisi; inene kadar altında bulanık önizlemesi durur (style içine yazılır) */
function yol(n){ return "v/"+n+(KAT[n] && KAT[n].cek ? ".webp" : ".jpg"); }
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

window.BOLUM = function(b){
  B = b; b.foto = b.foto||[]; var o = $("#oda"), S = b.soru, sonra = b.no < 12 ? ("0"+(b.no+1)).slice(-2) : null;
  document.title = b.ad+" · Gerçekten oldu";
  o.insertAdjacentHTML("afterbegin",
    '<section class="ek on golge" id="ac"><a class="marka" href="../index.html">Gerçekten oldu</a><div class="alt"><h1>'+b.ad+'</h1><p>'+b.alt+'</p><button class="d" id="basla">'+(b.dugme||"Başla")+'</button><p class="not">'+b.no+'. bölüm. 3 dakika. Ses açık olsun.</p></div></section>'+
    '<section class="ek" id="film"><div class="kat"></div><div class="dev"></div><div class="alty" aria-live="polite"><span></span></div><button class="gec">Geç</button><div class="ince"></div></section><section class="ek" id="oyun"></section>'+
    '<section class="ek golge kay" id="huk"><div class="ic"><h2>'+S.b+'</h2><p>'+(S.p||"")+'</p><div class="sec">'+S.sec.map(function(x, i){ return '<button data-h="'+i+'">'+x[0]+'<small>'+x[1]+'</small></button>'; }).join("")+'</div></div></section>'+
    '<section class="ek kay" id="son"><div class="ic"><h2 id="sonb"></h2><p id="sont"></p><div class="uc">'+b.koru.map(function(k){ return '<div><b>'+k[0]+'</b><p>'+k[1]+'</p></div>'; }).join("")+'</div><div class="sr">'+(sonra ? '<a class="d" href="../'+sonra+'/index.html">Sonraki bölüm</a>' : '<a class="d" href="../index.html">Bütün bölümler</a>')+'<button class="d h" id="bas2">Baştan izle</button>'+(sonra ? '<a class="d h" href="../index.html">Bölümler</a>' : '')+'</div><details><summary>Neyi biliyoruz, neyi canlandırdık?</summary><p class="not">'+b.bilgi+' Görüntüler ve sesler yapay zekâyla üretildi; gördüğün kişiler gerçekte yok. Kaynaklar: '+b.kaynak.map(function(k){ return '<a href="'+k[1]+'" target="_blank" rel="noopener">'+k[0]+'</a>'; }).join(", ")+'.</p></details></div></section>');
  /* yavaş bağlantıda sıra: kapak, anlatıcının sesi, sahneler (filmdeki sırayla, ikişer; oyunun fotoğrafları ikinci filmden önce), arka sesler, kalanı */
  var ver, video = !(window.CANLI && CANLI[b.kapak]) && b.foto.indexOf(b.kapak) < 0, a = medya(b.kapak, "", video ? new Promise(function(f){ ver = f; }) : null); a.loop = true; $("#ac").insertBefore(a, $("#ac").firstChild); if(a.cek) oyn(a);
  var ilkses = Promise.race([hazirMi(a), sure(2500)]).then(function(){ return Promise.race([indir("f1"), sure(7000)]); });
  if(video) ilkses.then(function(){ ver(); if($("#ac").classList.contains("on")) oyn(a); });
  var kol = [ilkses, ilkses], sirali = []; b.kes.f1.concat((b.oyunda||[]).map(function(n){ return [0, n]; }), b.kes.f2).forEach(function(x){ if(x[1] && sirali.indexOf(x[1]) < 0) sirali.push(x[1]); });
  b.medya.concat(b.foto).forEach(function(n){ if(sirali.indexOf(n) < 0) sirali.push(n); }); kat = $("#film .kat");
  sirali.forEach(function(n, i){ var e = medya(n, "sol", kol[i%2]); kat.appendChild(e); KAT[n] = e; kol[i%2] = kol[i%2].then(function(){ return Promise.race([hazirMi(e), sure(6000)]); }); });
  arka = Promise.race([Promise.all(kol), sure(12000)]).then(function(){ indir("gerilim"); indir("oda"); $$("video").forEach(function(v){ v.preload = "auto"; }); });
  $("#huk").insertBefore(medya(S.arka, "", arka), $("#huk").firstChild); var sm = medya(b.sonArka||S.arka, "", arka); sm.style.opacity = .62; $("#son").insertBefore(sm, $("#son").firstChild); if(window.DERIN && a.cek) DERIN.isit([a]);
  if(window.DERIN) DERIN.isit($$("canvas", kat));
  $$("#huk [data-h]").forEach(function(d){ d.onclick = function(){ var s = S.sec[+d.dataset.h]; $("#sonb").textContent = s[2]; $("#sont").textContent = s[3]+(D.not ? " "+D.not : ""); sahne("son"); $("#son").scrollTop = 0; if(sm.cek) oyn(sm); if(ctx) cal("oda", {dongu:true, g:.6}); try{ var i = JSON.parse(localStorage.getItem("go-izlendi")||"{}"); i[b.no] = 1; localStorage.setItem("go-izlendi", JSON.stringify(i)); }catch(e){} }; });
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
    gerek("f1").then(function(){ clearTimeout(t); basildi = d.disabled = false; d.textContent = b.dugme||"Başla"; if(u === adim) film("f1", oyunaGec); });
  };
  $("#bas2").onclick = function(){ D.not = ""; sahne("ac"); if(a.play) oyn(a); };
  $$(".ek").forEach(function(e){ e.inert = e.id !== "ac"; }); document.body.classList.add("bol");
  window.GO = {sahne:sahne, film:film, oyun:oyunaGec, hukum:hukum, D:D};
};
document.addEventListener("visibilitychange", function(){ if(ctx) document.hidden ? ctx.suspend() : ctx.resume(); });
})();
