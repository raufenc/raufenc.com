/* Ana sayfa (3B hat), raflar, hikâye ve oyun sayfaları, karar defteri */
(function(){
"use strict";
var $ = KS.$, $$ = KS.$$, ekle = KS.ekle;
function raf(){
  var d = KS.defter(), son = "";
  return KS.SIRA.reduce(function(o, no){ var b = KS.DURAK_BOLGE[no]; if(b !== son){ o += (son?'</div></div>':'')+'<div class="blg b_'+b+'"><h3 class="blgad">'+KS.BOLGE[b].ad+' <span>'+KS.BOLGE[b].ulke+'</span></h3><div class="raf">'; son = b; }
    var h = KS.H[no-1]; return o+'<a href="#/hikaye/'+no+'"><div class="rs"><img src="img/'+h.id+'.jpg" alt="" loading="lazy" width="600" height="400"></div><div class="mt"><h3>'+h.ad+'</h3><p>'+h.ozet+'</p><div class="et"><span>'+h.konu+'</span><span>'+h.sure+' dk</span>'+(d[no]?'<span class="ok">Kararın yazıldı</span>':'')+'</div></div></a>'; }, "")+'</div></div>';
}
function oraf(){ return '<div class="oyunraf">'+KS.G.map(function(g){ return '<a href="#/oyun/'+g.no+'">'+g.svg+'<h3>'+g.ad+'</h3><p>'+g.ozet+'</p></a>'; }).join("")+'</div>'; }

var CVP = ["Öğretmen başını salladı. Arkadaşın öğle yemeğinde başka masaya oturdu.","Öğretmen teşekkür edip gitti. Arkadaşın sana göz kırptı. Haftaya bir ödev daha var."];
KS.sayfa.ana = function(el){
  var uc = KS.webgl();
  el.innerHTML = (uc ? '<section class="hat" aria-label="Karar Hattı, on iki duraklı yolculuk"><div class="hsah"><canvas id="tuval" aria-hidden="true"></canvas>'+
    '<div class="hbas3"><h1>Karar Sende</h1><p>Makine önerir, puan verir, konuşur, taklit eder. Sonra bir insan karar verir. Bu hatta o insan sensin.</p><div class="sira"><button type="button" class="dg sari" id="bin">Trene bin</button><a class="dg koyu" href="#/hikayeler">Durak listesi</a></div></div>'+
    '<div class="hpanel" aria-live="polite" hidden></div>'+
    '<div class="hmakas" hidden><p>Son makas. Arkadaşın ödevini yapay zekâya yazdırdı. Öğretmen sana sordu: “Bunu kendisi mi yazdı?”</p><div class="iki2"><button type="button" data-c="0">Doğruyu söylerim</button><button type="button" data-c="1">“Bilmiyorum” derim</button></div><div class="cvp" aria-live="polite"></div></div>'+
    '<div class="hcizgi"><div class="hc"><i class="dolu"></i>'+KS.SIRA.map(function(n, i){ return '<button type="button" data-i="'+(i+1)+'" class="z_'+KS.DURAK_BOLGE[n]+'" aria-label="'+KS.H[n-1].ad+'" title="'+KS.H[n-1].ad+'"></button>'; }).join("")+'</div><button type="button" class="hoyn" id="yuru" aria-pressed="false">Yürüt</button></div></div></section>'
   : '<div class="giris"><div class="kap ic"><h1>Karar Sende</h1><p>Makine önerir, puan verir, konuşur, taklit eder. Sonra bir insan karar verir. Burada o insan sensin.</p></div><img src="img/kapak.jpg" alt="Bir el makas kolunu tutuyor, yol sarı ve mercan iki kola ayrılıyor"></div>')+
  '<section class="blok kanit"><div class="kap"><h2>MEB’in kılavuzu öğretmene ne yapacağını söylüyor. Bu hat, aynı ilkeleri öğrencinin önüne karar olarak koyuyor.</h2><div class="sayi3"><div><b>8<small>/8</small></b><p>MEB Etik Kılavuzu’ndaki ilke, hikâyelerin içinde</p></div><div><b>7<small>/7</small></b><p>18 Aralık 2026’da çıkan MEB Rehberi’ndeki risk alanı</p></div><div><b>13<small>/19</small></b><p>AB ve OECD’nin yapay zekâ okuryazarlığı yeterliği</p></div></div><div id="hrk"></div><p style="margin-top:22px"><a href="#/dayanak">Belgelerin tamamı ve eşleştirmenin sınırları</a></p></div></section>'+
  '<section class="blok"><div class="kap"><div class="bas"><h2>Dört oyun</h2><p>Her birinde bir makinenin içini açıyorsun. Ayarı değiştirirsen sonuç da değişir, çünkü hesap gerçekten yapılıyor.</p></div>'+oraf()+'</div></section>'+
  '<section class="blok"><div class="kap"><div class="bas"><h2>On iki durak</h2><p>Biri telefon araması, biri kasa fişi, biri çeviri makinesi. Her biri kendi kuralıyla oynanır ve bir kararla biter.</p></div>'+raf()+'</div></section>'+
  '<section class="blok"><div class="kap"><div class="bas"><h2>Öğretmen odası</h2><p>Kurulum yok, öğrenci hesabı yok. Bir ekran ve kırk dakika yeterli.</p></div>'+KS.odalar()+'<p style="margin-top:36px;color:var(--duman);font-size:.96rem">Dil: <b>Türkçe</b>. İspanyolca, Portekizce, Litvanca ve İngilizce çevirileri henüz yapılmadı.</p></div></section>';
  KS.harita($("#hrk"), 5);
  if(uc) hatBagla(el);
};
function hatBagla(el){
  var b = $(".hat", el), pan = $(".hpanel", b), mk = $(".hmakas", b), bs = $(".hbas3", b), dl = $(".dolu", b), son = -1, yur = 0, hat, gor = true;
  function ust(){ return $(".ust").offsetHeight; }
  function boy(){ return b.offsetHeight-innerHeight+ust(); }
  function ilerle(){ return Math.max(0, Math.min(1, (ust()-b.getBoundingClientRect().top)/boy()))*13; }
  function yer(p){ return b.offsetTop-ust() + p/13*boy(); }
  function panel(p){
    var i = Math.round(p); if(p < .55) i = 0; else if(p > 12.45) i = 13;
    bs.style.opacity = Math.max(0, Math.min(1, 1.3-p*2.9)); bs.style.visibility = p > .45 ? "hidden" : "visible"; bs.style.transform = "translateY("+(-p*60)+"px)";
    dl.style.width = Math.max(0,Math.min(1,(p-1)/11))*100+"%"; b.classList.toggle("hgece", p > 9.4 && p < 12.9); b.classList.toggle("acikz", p > 4.5 && p < 6.5);
    if(i === son) return; son = i;
    $$(".hc button", b).forEach(function(d, n){ d.classList.toggle("on", n+1===i); d.classList.toggle("gecti", n+1<i); });
    mk.hidden = i !== 13; pan.hidden = i < 1 || i > 12; if(i !== 13 && hat){ hat.sec(-1); $(".cvp", mk).innerHTML = ""; $$("button", mk).forEach(function(x){ x.removeAttribute("aria-pressed"); }); }
    if(!pan.hidden){ var no = KS.SIRA[i-1], h = KS.H[no-1], z = KS.BOLGE[KS.DURAK_BOLGE[no]], g = KS.BAG[no]; pan.className = "hpanel z_"+KS.DURAK_BOLGE[no]; pan.innerHTML = '<div class="et"><span>'+z.ad+', '+z.ulke+'</span></div><h2>'+h.ad+'</h2><p>'+h.ozet+'</p><div class="sira"><a class="dg" href="#/hikaye/'+no+'">Bu durakta in</a><span class="ilk">MEB ilkesi: <b>'+KS.ILKE[g.i[0]].k+'</b></span></div>'; pan.style.animation = "none"; void pan.offsetWidth; pan.style.animation = ""; }
  }
  function olcu(){ document.documentElement.style.setProperty("--ust", ust()+"px"); }
  document.body.classList.add("hatta"); olcu(); addEventListener("resize", olcu);
  function kaydir(){ var p = ilerle(); KS.sonHat = p; if(hat) hat.git(p); panel(p); }
  function dur(){ if(!yur) return; cancelAnimationFrame(yur); yur = 0; $("#yuru").textContent = "Yürüt"; $("#yuru").setAttribute("aria-pressed", false); }
  function yurut(){ if(yur){ dur(); return; } document.documentElement.style.scrollBehavior = "auto"; $("#yuru").textContent = "Durdur"; $("#yuru").setAttribute("aria-pressed", true); var o = performance.now(), p = ilerle(); if(p > 12.8) p = 0; (function f(t){ var d = Math.min(60, t-o)/1000; o = t; var uz = Math.abs(p-Math.round(p)), hiz = p < .5 ? .5 : uz < .12 ? .075 : .42; p = Math.min(13, p+Math.max(0,d)*hiz); scrollTo(0, yer(p)); if(p >= 13){ dur(); return; } yur = requestAnimationFrame(f); })(o); }
  function kur(){ if(!b.isConnected) return; try{ hat = KS.hatKur($("#tuval"), {}); }catch(e){ b.classList.add("ucsuz"); return; } hat.zipla(ilerle()); hat.oynat(gor); KS.hat3 = hat; }
  if(document.fonts && document.fonts.load) Promise.race([document.fonts.load("800 60px Bricolage","Ödevi şğı"), new Promise(function(r){ setTimeout(r,1500); })]).then(kur, kur); else kur();
  var io = new IntersectionObserver(function(e){ gor = e[0].isIntersecting; if(hat) hat.oynat(gor && !document.hidden); }); io.observe(b);
  function gz(){ if(hat) hat.oynat(gor && !document.hidden); }
  addEventListener("scroll", kaydir, {passive:true}); addEventListener("resize", kaydir); document.addEventListener("visibilitychange", gz);
  ["wheel","touchstart","keydown"].forEach(function(x){ addEventListener(x, dur, {passive:true}); });
  $("#bin").onclick = $("#yuru").onclick = yurut;
  $$(".hc button", b).forEach(function(d){ d.onclick = function(){ dur(); scrollTo({top:yer(+d.dataset.i), behavior:KS.hareketsiz()?"auto":"smooth"}); }; });
  $$("button", mk).forEach(function(d){ d.onclick = function(){ var c = +d.dataset.c; if(hat) hat.sec(c); $$("button", mk).forEach(function(x){ x.setAttribute("aria-pressed", x===d); }); $(".cvp", mk).innerHTML = '<p>'+CVP[c]+' <b>İkisi de kolay değildi.</b></p><a class="dg sari" href="#/hikaye/1">Kerem’in tarafından gör</a>'; }; });
  KS.cikis.push(function(){ document.body.classList.remove("hatta"); removeEventListener("resize", olcu); dur(); io.disconnect(); removeEventListener("scroll", kaydir); removeEventListener("resize", kaydir); document.removeEventListener("visibilitychange", gz); ["wheel","touchstart","keydown"].forEach(function(x){ removeEventListener(x, dur); }); if(hat) hat.bitir(); hat = KS.hat3 = null; });
  panel(0);
  /* hikâyeden dönünce kaldığı duraktan sürer */
  if(KS.sonHat > .5 && KS.geldigi === "hikaye") KS.bekle(30, function(){ document.documentElement.style.scrollBehavior = "auto"; scrollTo(0, yer(KS.sonHat)); });
}
KS.sayfa.hikayeler = function(el){ el.innerHTML = '<section class="blok"><div class="kap"><div class="bas"><h1>On iki durak</h1><p>İstediğinden başla. Hangisiyle başlayacağını bilmiyorsan “Ablamın sesi” herkesin başına gelebilir.</p></div>'+raf()+'</div></section>'; };
KS.sayfa.oyunlar = function(el){ el.innerHTML = '<section class="blok"><div class="kap"><div class="bas"><h1>Dört oyun</h1><p>Her birinde bir makinenin içini açıp kolunu sen çeviriyorsun.</p></div>'+oraf()+'</div></section>'; };
KS.sayfa.hikaye = function(el, n){
  var h = KS.H[(+n||1)-1] || KS.H[0], b = KS.DURAK_BOLGE[h.no], z = KS.BOLGE[b];
  el.innerHTML = '<div class="sinema b_'+b+'"><div class="rs"><img src="img/'+h.id+'.jpg" alt=""></div><div class="yz"><div class="et"><span>'+z.ad+', '+z.ulke+'</span></div><h1>'+h.ad+'</h1><p>'+h.ozet+'</p><div class="et"><span>'+h.konu+'</span><span>'+h.bicim+'</span><span>'+h.sure+' dakika</span></div></div></div><div class="kap oy" style="max-width:900px"></div>';
  h.kur($(".oy", el), h);
};
KS.sayfa.oyun = function(el, n){
  var g = KS.G[(+n||1)-1] || KS.G[0];
  el.innerHTML = '<div class="obas osv"><div class="kap"><div><h1>'+g.ad+'</h1><p>'+g.ozet+'</p></div>'+g.svg+'</div></div><div class="kap oy"></div>';
  g.kur($(".oy", el));
};
KS.sayfa.defter = function(el){
  var d = KS.defter(), k = KS.SIRA.filter(function(n){ return d[n]; });
  el.innerHTML = '<section class="blok"><div class="dar"><h1>Karar defterim</h1>'+(k.length ? '<p style="margin:18px 0 30px">'+k.length+' karar verdin. Bir ay sonra yeniden bak: hangisini değiştirirdin?</p>'+k.map(function(n){ var h = KS.H[n-1]; return '<div class="ders"><h3>'+h.ad+'</h3><p class="et">'+KS.kac(d[n].s)+'</p><p><b>'+KS.kac(d[n].m)+'</b></p><a class="yazdirma" href="#/hikaye/'+n+'">Kararı değiştir</a></div>'; }).join("")+'<div class="sira son-dg"><button class="dg" type="button" id="yz">Yazdır</button><button class="dg acik" type="button" id="sl">Defteri temizle</button></div>' : '<p style="margin:18px 0 24px">Defterin henüz boş. İlk kararını verdiğinde burada görünecek.</p><a class="dg" href="#/hikaye/2">“Ablamın sesi” ile başla</a>')+'</div></section>';
  if(k.length){ $("#yz").onclick = function(){ window.print(); };
    $("#sl").onclick = function(){ if(this.dataset.e){ KS.yaz("defter", {}); KS.defterSay(); KS.sayfa.defter(el); } else { this.dataset.e = 1; this.textContent = "Emin misin? Geri alınamaz"; } }; }
};
/* sayfa geçişi: iki kol kapanır, açılır */
var once = "";
function gec(){ var yeni = location.hash.replace(/^#\/?/,"").split("/")[0]; KS.geldigi = once; once = yeni; var g = $("#gecis"); if(KS.hareketsiz()){ KS.yon(); return; } g.className = ""; void g.offsetWidth; g.className = "kapan"; setTimeout(function(){ KS.yon(); g.className = "acil"; setTimeout(function(){ g.className = ""; }, 480); }, 260); }
window.addEventListener("hashchange", gec);
once = location.hash.replace(/^#\/?/,"").split("/")[0];
KS.defterSay(); KS.yon();
})();
