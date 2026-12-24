/* Bölüm sonu: suçludan kurala. Ortak iskelet burada; her bölümün sözü, fotoğrafı ve öğrencinin eliyle yaptığı iş kendi son.js dosyasında (window.YENI) */
(function(){
"use strict";
window.GOMRES = window.GOMRES||{}; GOMRES.k1 = "../ortak/k1.jpg";
window.ALTY = window.ALTY||{};
var ORTAK = {b:[[.15,1.4,"Bir daha olmasın."],[1.44,2.32,"Ne yazardın?"]], bd:[[.22,1.4,"Bunun bir bedeli var."],[1.6,2.56,"Razı mısın?"]], son:[[.24,3,"Önce geriye baktın, suçluyu aradın."],[3.04,5.72,"Sonra ileriye baktın, kural koydun."],[5.76,8.61,"Bedelini bildin, altına imza attın."],[8.67,9.84,"Etik dediğimiz bu."]]};
Object.keys(ORTAK).forEach(function(k){ if(!ALTY[k]) ALTY[k] = ORTAK[k]; });
function hepsi(ad){ return ALTY[ad].map(function(x){ return x[2]; }).join(" "); }

/* bölümün eski tarifine yeni sonu ekler; dizi.js bölümü kurmadan önce çağırır */
window.YENIKUR = function(b){
  var Y = window.YENI; if(!Y) return;
  b.soru = {b:Y.soru||"Suçlu kim?", p:"", arka:b.soru.arka, sn:b.soru.sn, sec:Y.kim};
  b.dk = Y.dk||6; b.konum = Object.assign(b.konum||{}, window.KONUM2||{}, Y.konum||{}); b.suz = Object.assign(b.suz||{}, Y.suz||{});
  b.kes.y = Y.kes; b.kes.it = Y.kesit||[[0,"i1",0]];
  b.yine = {on:["y0","y1","y2"], onkes:Y.onkes, kagit:"k1", resim:["s1b","q1b"], sesler:["b","t0","t1","t2","it","bd","gk","son"]};
  b.bilgi += " "+Y.bilgi+" Son bölümdeki “diyelim ki” sahnesi kurmacadır."; b.kaynak = b.kaynak.concat(Y.kaynak);
  b.kural = function(D){ kural(D, Y, b); };
};

function kural(D, C, B){
  var $ = D.$, $$ = D.$$, k = D.kac, silik = [], soz = "", kalan = [0,1,2], itz = null, imza = null, sebep = "", F = C.foto;
  function bosluk(s){ return s.trim().replace(/\s+/g, " ").replace(/[.,;:!…]+$/, ""); }
  function tam(s){ return s.charAt(0).toLocaleUpperCase("tr")+s.slice(1)+(/[.!?…]$/.test(s) ? "" : "."); }
  function w(s){ return s.split(" ").map(function(x, i){ return '<span class="w" style="--i:'+i+'">'+k(x)+'</span>'; }).join(" "); }
  function cumle(yeni, temiz){
    return C.bas+" "+(temiz ? [] : silik).map(function(s){ return '<del class="ely on">'+w(s)+'</del> '; }).join("")+(soz ? '<span class="ely'+(yeni === 1 ? ' yaz' : '')+'">'+w(soz)+'</span> ' : '<span class="bos" aria-label="boşluk"></span> ')+C.son+(itz ? ' <ins class="ely'+(yeni === 2 ? ' yaz' : '')+'">'+w(itz.yaz)+'</ins>' : '');
  }
  function ft(a, b, y, s){ return '<figure class="ft '+s+'"><div class="fg"><i style="'+D.foto(a)+'"></i><i class="b" style="'+D.foto(b)+'"></i></div><figcaption>'+y+'<span class="etk"></span></figcaption></figure>'; }
  function etiket(i){ $$(".etk", fot).forEach(function(x, n){ if(!$('[data-e="'+i+'"]', x)) x.insertAdjacentHTML("beforeend", '<b class="ely yaz" data-e="'+i+'">'+w(C.cip[i][1][n])+'</b>'); }); }
  function foto(iyi, kim){ return '<div class="fot'+(iyi ? ' iyi' : '')+(kim ? ' k-'+kim : '')+'">'+ft(F[0],"s1b",F[1],"bir")+ft("q1","q1b",F[2],"iki")+(kim === "anne" || kim === "bos" ? '<figure class="ft uclu"><div class="fg"><i'+(kim === "anne" ? ' style="'+D.foto("i1")+'"' : '')+'></i></div><figcaption>'+(kim === "anne" ? C.ucuncu : "Sıradaki kim?")+'</figcaption></figure>' : '')+'</div>'; }
  function yazi(e, d, f){ e.innerHTML = '<form class="ken"><input maxlength="70" autocomplete="off" autocapitalize="none" aria-label="'+d+'" placeholder="'+d+'"><button class="d" disabled>Yaz</button></form>'; var i = $("input", e), b = $("button", e); i.oninput = function(){ b.disabled = i.value.trim().length < 3; }; $("form", e).onsubmit = function(h){ h.preventDefault(); if(!b.disabled) f(i.value.trim().replace(/\s+/g, " ")); }; i.focus(); }

  /* 1: kural yazılır, yaşanmış iki olayla sınanır */
  var e = D.kagit('<div class="yz"><h2>'+(C.baslik||"Bir daha olmasın.")+'</h2><p class="cum"></p><div class="is" aria-live="polite"></div></div>'+foto(), {lamba:true}), cum = $(".cum", e), is = $(".is", e), fot = $(".fot", e);
  cum.innerHTML = cumle();
  if(C.is.once) D.bekle(900, function(){ isi(function(){ D.soyle("b", 100); sec("Ne yazardın?"); }); }); else { D.soyle("b", 700); D.bekle(2100, function(){ sec("Ne yazardın?"); }); }
  function isi(f){ is.innerHTML = '<div class="elis"></div>'; var el = $(".elis", is);
    /* iş bitince çıkan düğme küçük ekranda altta kalmasın */
    if(window.MutationObserver) new MutationObserver(function(){ var d = $(".d", el); if(d && !d.gorundu){ d.gorundu = 1; setTimeout(function(){ if(d.isConnected) d.scrollIntoView({block:"nearest", behavior:"smooth"}); }, 380); } }).observe(el, {childList:true, subtree:true});
    C.is.f(D, el, f); is.scrollIntoView({block:"nearest", behavior:"smooth"}); }
  function sec(m, bek){
    is.innerHTML = '<p class="msj">'+m+'</p><div class="cipler">'+kalan.map(function(i){ return '<button class="cip" data-i="'+i+'">'+C.cip[i][0]+'</button>'; }).join("")+'<button class="cip kn">Kendim yazayım</button></div>';
    $$("[data-i]", is).forEach(function(b){ b.onclick = function(){ var i = +b.dataset.i; D.sustur(); koy(C.cip[i][0], function(){ dene(i); }); }; });
    if(bek){ var c = $(".cipler", is); c.inert = true; D.bekle(2400, function(){ c.inert = false; }); }
    $(".kn", is).onclick = function(){ D.sustur(); yazi(is, "Kendi sözün", function(s){ koy(bosluk(s), function(){ is.innerHTML = '<p class="msj">'+C.kendi[0]+'</p><div class="cipler"><button class="d" data-e="1">'+C.kendi[1]+'</button><button class="d a" data-e="0">'+C.kendi[2]+'</button></div>'; [0,1,2].forEach(etiket); $$("[data-e]", is).forEach(function(b){ b.onclick = function(){ D.sustur(); b.dataset.e === "1" ? tuttu(C.kendi[3]) : olmadi(C.kendi[4]); }; }); }); }); };
  }
  function koy(s, sonra){ soz = s; is.innerHTML = ""; cum.innerHTML = cumle(1); D.bekle(900+s.split(" ").length*240, sonra); }
  function dene(i){ etiket(i); D.soyle("t"+i, i === 2 ? 1900 : 700); if(i === 2) tuttu(hepsi("t2")); else { kalan = kalan.filter(function(x){ return x !== i; }); olmadi(hepsi("t"+i)); } }
  function olmadi(m){
    fot.classList.remove("sars"); void fot.offsetWidth; fot.classList.add("sars"); sec(m, true);
    D.bekle(1300, function(){ D.cal("ciz", {g:.6}); silik.push(soz); soz = ""; cum.innerHTML = cumle(); var x = $$("del", cum).pop(); x.classList.remove("on"); void x.offsetWidth; D.ciz(cum, 60); });
  }
  function tuttu(m){
    var y = $(".yz", e); fot.classList.add("iyi", "kalk"); y.classList.add("geri"); fot.scrollIntoView({block:"nearest", behavior:"smooth"});
    D.bekle(2300, function(){ y.classList.remove("geri"); is.innerHTML = '<p class="msj">'+m+'</p><button class="d gel">'+(C.is.once ? "Kuralım bu" : C.is.dugme)+'</button>'; $("button", is).onclick = function(){ D.sustur(); if(C.is.once) D.film("it", itiraz); else isi(function(){ D.film("it", itiraz); }); }; is.scrollIntoView({block:"nearest", behavior:"smooth"}); });
  }

  /* 2: kuralın bedelini ödeyen biri itiraz eder; doğru cevap yok, her cevabın bedeli var */
  function itiraz(){
    var L = ALTY.it, e = D.itiraz("i1", '<p class="serit">'+cumle(0, true)+'</p><h2>“'+L[L.length-1][2]+'”</h2><div class="sec">'+C.itiraz.map(function(x, i){ return '<button data-i="'+i+'">'+x.s+'<small>Bedeli: '+x.b+'</small></button>'; }).join("")+'<button class="kn">Kendim yazayım</button></div>');
    $$("[data-i]", e).forEach(function(b){ b.onclick = function(){ itz = C.itiraz[+b.dataset.i]; imzala(); }; });
    $(".kn", e).onclick = function(){ var s = $(".sec", e); yazi(s, "Kuralına ne eklersin?", function(m){ m = tam(m); itz = {yaz:m}; $(".serit", e).innerHTML = cumle(2, true); s.innerHTML = '<p class="msj">Bunun bedelini kim öder?</p>'+[[C.oder[0],"anne"],[C.oder[1],"kapi"],["Henüz tanımadığım biri","bos"]].map(function(x){ return '<button data-kim="'+x[1]+'">'+x[0]+'</button>'; }).join(""); $$("button", s).forEach(function(b){ b.onclick = function(){ itz = {yaz:m, b:b.textContent+".", kim:b.dataset.kim}; imzala(); }; }); }); };
  }

  /* 3: kural değişir, bedeli altına yazılır, öğrenci sebebini yazıp imzalar */
  function imzala(){
    var e = D.kagit('<div class="yz"><p class="cum">'+cumle(2)+'</p><p class="bdl"><span>Bedeli</span> <b class="ely yaz">'+w(itz.b)+'</b></p><label class="rz"><span>Buna razıyım, çünkü</span><textarea rows="1" maxlength="90" autocomplete="off" autocapitalize="none" placeholder="sebebini yaz"></textarea></label><div class="imzala"><div class="imz"><canvas aria-label="imza yeri"></canvas><span>İstersen imzanı çiz</span></div><div class="sr"><button class="d">İmzalıyorum</button></div></div></div>'+foto(true, itz.kim), {}), b = $(".sr .d", e), ac = $(".imzala", e), c = $("canvas", e), r = $(".rz", e), g = $("textarea", r);
    ac.inert = true; g.oninput = function(){ g.style.height = "auto"; g.style.height = g.scrollHeight+"px"; if(ac.inert && bosluk(g.value).length > 5){ ac.inert = false; ac.classList.add("g"); D.bekle(500, function(){ ac.scrollIntoView({block:"nearest", behavior:"smooth"}); }); } }; g.onkeydown = function(h){ if(h.key === "Enter"){ h.preventDefault(); g.blur(); } };
    D.soyle("bd", 1500); D.imza(c, function(u){ if(u > 60) imza = c; });
    b.onclick = function(){ sebep = bosluk(g.value.replace(/^\s*çünkü\s+/i, "")); if(sebep.length < 6){ r.classList.remove("eks"); void r.offsetWidth; r.classList.add("eks"); g.focus(); return; } gercek(); };
  }

  /* 4: gerçekte konan kural, öğrencininkinin altında */
  function gercek(){
    var L = ALTY.gk, n = L.length-1, giris = L.slice(0, n).map(function(x){ return x[2]; }).join(" "), e = D.kagit('<div class="yz krs"><p class="msj">Senin kuralın</p><p class="cum">'+cumle(0, true)+'</p><p class="msj sat">'+giris+'</p><p class="cum sat">'+L[n][2]+'</p><div class="sat"><div class="sr"><button class="d">Devam</button></div></div></div>'+foto(true, itz.kim), {sinif:"izli"}), S = $$(".sat", e);
    D.soyle("gk", 800); [800, 800+L[n][0]*1000-120, 800+L[n][1]*1000+400].forEach(function(t, i){ D.bekle(t, function(){ S[i].classList.add("g"); S[i].scrollIntoView({block:"nearest", behavior:"smooth"}); }); });
    $(".sr .d", e).onclick = iz;
  }

  /* 5: iz. Anlatıcının her cümlesinin altında öğrencinin kendi sözü */
  function iz(){
    var u = imza ? imza.toDataURL() : "", L = ALTY.son, suc = C.suc[D.suclu||0], sonra = B.no < 12 ? "../"+("0"+(B.no+1)).slice(-2)+"/index.html" : "../index.html";
    var e = D.kagit('<div class="yz iz"><div class="sat"><p>'+L[0][2]+'</p><p class="cum ilk"><span class="ely">'+w(suc)+'</span></p></div><div class="sat"><p>'+L[1][2]+'</p><p class="cum">'+cumle()+'</p></div><div class="sat"><p>'+L[2][2]+'</p><p class="cum ilk"><span class="ely">'+w(itz.b)+'</span> Buna razıyım, çünkü <span class="ely">'+w(sebep+".")+'</span>'+(u ? ' <img class="im" alt="imzan" src="'+u+'">' : ' <span class="ely im">imzaladım</span>')+'</p></div><h2 class="sat">'+L[3][2]+'</h2><div class="sat son"><div class="sr"><button class="d in">Kâğıdımı indir</button><a class="d a" href="'+sonra+'">'+(B.no < 12 ? "Sonraki bölüm" : "Bütün bölümler")+'</a><button class="nt bs">Baştan al</button><button class="nt kn2" aria-expanded="false">Kaynaklar ve notlar</button></div><div class="ntl" hidden>'+D.alt()+'<details><summary>Öğretmene</summary><p class="not">'+C.ogretmen+' Kâğıtta üç şeye bakın: Kural bir olguya dayanıyor mu? Gerçek bir bedeli görüyor mu? Sebep kuralla tutarlı mı? Tek doğru cevap yoktur; iki kâğıdı yan yana koyup farkı konuşturun.</p></details></div></div></div>'+foto(true, itz.kim), {sinif:"izli"}), S = $$(".sat", e);
    D.cal("son", {enc:4000}).then(function(){ L.forEach(function(x, i){ D.bekle(x[0]*1000-80, function(){ S[i].classList.add("g"); if(i > 1) S[i].scrollIntoView({block:"nearest", behavior:"smooth"}); }); }); D.bekle(L[3][1]*1000+500, function(){ S[4].classList.add("g"); }); D.bekle(L[3][1]*1000+1900, function(){ $(".sr", S[4]).scrollIntoView({block:"nearest", behavior:"smooth"}); }); });
    $(".bs", e).onclick = D.basaDon;
    $(".kn2", e).onclick = function(){ var n = $(".ntl", e), a = n.hidden; n.hidden = !a; this.setAttribute("aria-expanded", a); if(a) n.scrollIntoView({block:"start", behavior:"smooth"}); };
    $(".in", e).onclick = function(){ var d = this; d.disabled = true; D.kagidim({no:B.no, ad:C.ad, foto:["s1b", itz.kim === "kapi" ? "q1" : "q1b"], satir:[["Önce geriye baktım, suçluyu aradım.", [["el", suc]]], ["Sonra ileriye baktım, kural koydum.", [["yz", C.bas]].concat(silik.map(function(s){ return ["sil", s]; }), [["el", soz], ["yz", C.son], ["el", itz.yaz]])], ["Bedelini bildim, altına imza attım.", [["el", itz.b], ["yz", "Buna razıyım, çünkü"], ["el", sebep+"."]]]], son:L[3][2], imza:imza}).then(function(b){ d.disabled = false; window.GO.kagit = b; D.indir(b, "etik-kosesi-"+C.dosya+".png"); }); };
  }
}
})();
