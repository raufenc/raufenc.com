/* Karar Sende çekirdek: kayıt, yol bulma, ortak parçalar */
window.KS = (function(){
"use strict";
var KS = {H:[], G:[], sayfa:{}, cikis:[]}, ON = "karar-sende:", zamanlar = [];
KS.$ = function(s, e){ return (e||document).querySelector(s); };
KS.$$ = function(s, e){ return Array.prototype.slice.call((e||document).querySelectorAll(s)); };
KS.oku = function(k, v){ try{ var s = localStorage.getItem(ON+k); return s==null ? v : JSON.parse(s); }catch(e){ return v; } };
KS.yaz = function(k, v){ try{ localStorage.setItem(ON+k, JSON.stringify(v)); }catch(e){} };
KS.kac = function(s){ return String(s==null?"":s).replace(/[&<>"]/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]; }); };
KS.ekle = function(ust, html){ var d = document.createElement("div"); d.innerHTML = html; var e = d.firstElementChild; ust.appendChild(e); return e; };
KS.hareketsiz = function(){ return window.matchMedia && matchMedia("(prefers-reduced-motion:reduce)").matches; };
KS.bekle = function(ms, f){ var t = setTimeout(f, ms); zamanlar.push(t); return t; };
KS.tekrar = function(ms, f){ var t = setInterval(f, ms); zamanlar.push(t); return t; };
KS.durdur = function(t){ clearTimeout(t); clearInterval(t); };
KS.git = function(e){ e.scrollIntoView({block:"start", behavior: KS.hareketsiz() ? "auto" : "smooth"}); };
KS.kisi = {
  lucia:{ad:"Lucía", yer:"Alhama de Murcia"}, tiago:{ad:"Tiago", yer:"Ronfe"},
  austeja:{ad:"Austėja", yer:"Kaunas"}, kerem:{ad:"Kerem", yer:"İstanbul"}
};
KS.yuz = function(k, s){ return '<img class="'+(s||"yuz")+'" src="img/'+k+'.jpg" alt="">'; };
/* sabit tohumlu rastgele: her açılışta aynı sınıf, aynı kasa */
KS.tohum = function(a){ return function(){ a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a>>>15, 1|a); t = t + Math.imul(t ^ t>>>7, 61|t) ^ t; return ((t ^ t>>>14)>>>0)/4294967296; }; };

KS.defter = function(){ return KS.oku("defter", {}); };
KS.kaydet = function(no, metin, soru){ var d = KS.defter(); d[no] = {m:metin, s:soru}; KS.yaz("defter", d); KS.defterSay(); };
KS.defterSay = function(){ KS.$("#defterSayi").textContent = Object.keys(KS.defter()).length; };

/* çatal: bir soru, birkaç dal */
KS.catal = function(ust, soru, dallar, f, secenek){
  secenek = secenek || {};
  var k = KS.ekle(ust, '<div class="catal"><h2>'+soru+'</h2>'+dallar.map(function(d, i){
    return '<button class="dal" type="button" aria-pressed="false" data-i="'+i+'">'+d.t+(d.alt?'<small>'+d.alt+'</small>':'')+'</button>'; }).join("")+'</div>');
  KS.$$(".dal", k).forEach(function(b){ b.onclick = function(){
    KS.$$(".dal", k).forEach(function(x){ x.setAttribute("aria-pressed", x===b); });
    k.classList.add("bitti");
    f(dallar[+b.dataset.i], +b.dataset.i);
  }; });
  return k;
};

/* hikâyenin kapanışı: ne oldu, kim ne dedi, sınıfa kalan soru */
KS.kapat = function(ust, h, o){
  var son = KS.ekle(ust, '<div class="sonuc" aria-live="polite"></div>');
  son.innerHTML = '<p class="neoldu">'+o.son+'</p>'+
    (o.arkadas ? '<h3>'+(o.arkadasBaslik||"Dört okuldan dört ses")+'</h3><ul class="ark">'+o.arkadas.map(function(a){
      return '<li>'+KS.yuz(a[0])+'<div><b>'+KS.kisi[a[0]].ad+' <span>'+KS.kisi[a[0]].yer+'</span></b>'+a[1]+'</div></li>'; }).join("")+'</ul>' : '')+
    (o.ek||'')+'<p class="tartis">'+o.tartis+'</p>'+KS.belgede(h.no)+'<div class="sira son-dg"><button class="dg sari oylat" type="button">Sınıfta oylat</button>'+
    (function(){ var s = KS.SIRA[KS.SIRA.indexOf(h.no)+1]; return s ? '<a class="dg" href="#/hikaye/'+s+'">Sıradaki durak: '+KS.H[s-1].ad+'</a>' : '<a class="dg" href="#/defter">Karar defterimi aç</a>'; })()+
    '<a class="dg acik" href="#/hikayeler">Bütün hikâyeler</a></div>';
  KS.$(".oylat", son).onclick = function(){ KS.oylama(o.oySoru, o.oySec); };
  KS.git(son);
  return son;
};
/* son karar: çatal + kapanış */
KS.sonKarar = function(ust, h, o){
  var son = null;
  var k = KS.catal(ust, o.soru, o.dallar, function(d){
    KS.kaydet(h.no, d.t, o.soru);
    if(son) son.remove();
    son = KS.kapat(ust, h, {son:d.son, arkadas:o.arkadas, arkadasBaslik:o.arkadasBaslik, ek:o.ek, tartis:o.tartis, oySoru:o.soru, oySec:o.dallar.map(function(x){return x.t;})});
  });
  if(o.git !== false) KS.git(k);
  return k;
};

/* sınıf oylaması: el kaldırt, say */
KS.oylama = function(soru, sec){
  var d = KS.$("#oylama"), say = sec.map(function(){ return 0; });
  d.innerHTML = '<h2 id="oyBaslik">'+soru+'</h2><p style="margin-top:12px">Elleri saydıkça artıya basın. Önce oylayın, sonra azınlıkta kalanlara söz verin.</p>'+
    sec.map(function(s, i){ return '<div class="oys"><button type="button" data-i="'+i+'" data-d="-1" aria-label="Azalt">−</button><div class="cz"><i style="width:0"></i><span>'+s+'</span><span>0</span></div><button type="button" data-i="'+i+'" data-d="1" aria-label="Artır">+</button></div>'; }).join("")+
    '<div class="sira" style="margin-top:20px"><button class="dg" type="button" id="oyKapat">Kapat</button></div>';
  KS.$$("[data-d]", d).forEach(function(b){ b.onclick = function(){
    var i = +b.dataset.i; say[i] = Math.max(0, say[i] + +b.dataset.d);
    var t = say.reduce(function(a, c){ return a+c; }, 0) || 1;
    KS.$$(".cz", d).forEach(function(c, j){ c.lastChild.textContent = say[j]; c.firstChild.style.width = (100*say[j]/t)+"%"; });
  }; });
  KS.$("#oyKapat").onclick = function(){ d.close(); };
  d.showModal();
};

/* sohbet oynatıcısı: satırlar sırayla gelir, dokununca hızlanır */
KS.sohbet = function(kutu, satirlar, bitti){
  var i = 0, t = null, hiz = KS.hareketsiz();
  function bas(){
    if(i >= satirlar.length){ kutu.onclick = null; if(bitti) bitti(); return; }
    var s = satirlar[i++];
    if(s[0] === "sen") KS.ekle(kutu, '<div class="ms ben yeni"><div>'+s[1]+'</div></div>');
    else KS.ekle(kutu, '<div class="ms yeni">'+(s[2] ? '<span></span>' : KS.yuz(s[0], "a"))+'<div>'+(s[2] ? '' : '<b>'+KS.kisi[s[0]].ad+'</b>')+s[1]+'</div></div>');
    if(hiz) bas(); else t = KS.bekle(Math.min(2100, 650 + s[1].length*17), bas);
  }
  kutu.onclick = function(e){ if(e.target.closest("button")) return; KS.durdur(t); bas(); };
  if(hiz) bas(); else t = KS.bekle(350, bas);
};

KS.yon = function(){
  zamanlar.forEach(function(t){ clearTimeout(t); clearInterval(t); }); zamanlar = [];
  KS.cikis.forEach(function(f){ f(); }); KS.cikis = [];
  if(KS.$("#oylama").open) KS.$("#oylama").close();
  var p = location.hash.replace(/^#\/?/, "").split("/"), s = KS.$("#sahne");
  s.innerHTML = "";
  var f = KS.sayfa[p[0] || "ana"] || KS.sayfa.ana;
  f(s, p[1]);
  KS.$$(".ust nav a").forEach(function(a){
    var h = a.getAttribute("href").slice(2);
    if(h === p[0] || (h==="hikayeler" && p[0]==="hikaye") || (h==="oyunlar" && p[0]==="oyun") || (h==="ogretmen" && /^(rehber|yazek|olcme|test|kose)$/.test(p[0]))) a.setAttribute("aria-current","page"); else a.removeAttribute("aria-current");
  });
  var b = KS.$("h1", s); document.title = (p[0] && b ? b.textContent + " · " : "") + "Karar Sende";
  window.scrollTo(0, 0);
};
return KS;
})();
