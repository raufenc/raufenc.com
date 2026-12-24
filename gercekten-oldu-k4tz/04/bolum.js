/* 4. bölüm: Detroit 2020. Öğrencinin işi: bulanık kareyi altı fotoğrafla karşılaştırmak. İkinci aşama: "bir isim çıkınca ne yapılır" kuralını yazmak */
(function(){
"use strict";
var css = ".tsh{display:grid;grid-template-columns:1.15fr 1fr;gap:18px;align-items:start}.kmr{border-radius:8px;aspect-ratio:3/2;background-size:cover;background-position:center}.alti{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.alti button{border:0;padding:0;border-radius:6px;overflow:hidden;aspect-ratio:1;background-size:300% 200%;outline:4px solid transparent;outline-offset:-4px}.alti button[aria-pressed=true]{outline-color:#fff}@media(max-width:760px),(max-width:1100px) and (orientation:portrait){.tsh{grid-template-columns:1fr}.kmr{aspect-ratio:16/9;max-height:30vh;width:100%}.alti{width:100%;max-width:50vh;margin:0 auto}}";
BOLUM({no:4, ad:"Bilgisayar “bu o” dedi.", alt:"Detroit, 2020. Bir baba, evinin önünde, kızlarının gözü önünde kelepçelendi. Suçu, bir programın verdiği isim olmaktı.", dugme:"Dosyayı aç", kapak:"s1",
medya:["s1","s3","s4","s5"], dk:6, foto:["s2","p"], oyunda:["s2","p"], konum:{s1:"62%",s2:"68%",s3:"36%",s4:"72%",s5:"58%",y1:"66%",y2:"55%",i1:"44%",d1:"50%",d2:"62%"},
kes:{
 f1:[[0,"s2",0],[2,"s2",0,null,0,"contrast(1.3) brightness(1.15)"],[3,"s4",0],[5,"p",0],[6,"s4",3],[8,"s4",5.2],[9,"p",0]],
 f2:[[0,"s1",0],[2,"s3",0],[3,"s4",1],[5,"s3",4],[6,"s2",0],[7,"p",0],[8,"s5",0]],
 y:[[0,"d1",0],[1,null,0,"2023"],[2,"d2",0],[3,"d2",0],[4,null,0],[5,"y1",0],[6,"y2",0,null,0,"brightness(1.55) contrast(1.06)"],[7,"y1",0],[8,"d1",0],[9,null,0,"Yine oldu."],[10,null,0,"Demek ki suçluyu bulmak yetmiyormuş."]],
 it:[[0,"i1",0],[2,"i1",0],[4,"i1",0]]},
oyun:function(D){
  var sec = -1;
  var e = D.ekran('<style>'+css+'</style><h2>Kameradaki kim?</h2><div class="tsh"><div class="kmr" role="img" aria-label="Karanlık ve bulanık güvenlik kamerası karesi, yüz seçilmiyor" style="'+D.foto("s2")+'"></div><div class="alti">'+[0,1,2,3,4,5].map(function(i){ return '<button data-i="'+i+'" aria-pressed="false" aria-label="'+(i+1)+'. fotoğraf" style="'+D.foto("p")+';background-position:'+(i%3*50)+'% '+(i<3?0:100)+'%"></button>'; }).join("")+'</div></div><p class="ak" aria-live="polite">Programın verdiği isim bu altı kişinin içinde. Birini seç.</p><div class="ik kr"><button class="tb r" data-k="tut" disabled>Bu kişiyi tutukla</button><button class="tb" data-k="ara" disabled>Başka delil ara</button></div><button class="tb" data-k="hic">Bu görüntüden kimse seçilemez</button>', {});
  D.$$(".alti button", e).forEach(function(b){ b.onclick = function(){ sec = +b.dataset.i; D.$$(".alti button", e).forEach(function(x){ x.setAttribute("aria-pressed", x === b); }); D.$$(".kr .tb", e).forEach(function(x){ x.disabled = false; }); D.$(".ak", e).textContent = sec+1+". fotoğrafı seçtin. Neye bakarak?"; }; });
  D.$$("[data-k]", e).forEach(function(b){ b.onclick = function(){ var k = b.dataset.k; D.bitir(k === "tut" ? "Polis de tutukladı." : k === "hic" ? "Doğru cevap buydu." : "Polis aramadı.", ""); }; });
},
soru:{b:"Suçlu kim?", p:"", arka:"s3", sn:2, sec:[["Program","Yanlış ismi o verdi."],["Dedektif","Uyarıyı okudu, yine de gitti."],["Programı alanlar","Kural koymadan kullandırdılar."]]},
sonArka:"s5",
/* ikinci aşama */
yine:{on:["y0","y1","y2"], onkes:[[[0,"s2",0]],[[0,"s4",0]],[[0,"d1",0]]], efekt:[["kapi",4,1.72,.62]], kagit:"k1", resim:["k1","s1b","y1b"], sesler:["b","t0","t1","t2","it","bd","gk","son","t3"]},
kural:function(D){
  var $ = D.$, $$ = D.$$, k = D.kac, BAS = "Bilgisayar bir isim verirse,", SON = "kimsenin kapısı çalınmaz.", SUC = ["Suçlu program.","Suçlu dedektif.","Suçlu, programı alanlar."];
  /* üç hazır söz; gerçek iki olayla sınanır: ikisinde de teşhis eden biri ve mahkeme izni vardı, bağımsız delil yoktu */
  var CIP = [["bir insan bakıp onaylamadan","İkisinde de bir insan bakıp “bu” demişti. Kapı yine çalınırdı.","bir insan baktı"],["hâkim izin vermeden","İkisinde de izin kâğıdı vardı. Kapı yine çalınırdı.","izin vardı"],["programdan bağımsız delil bulunmadan","İkisinde de yoktu. Tanığın önüne o yüzü koyan da programdı. Bu kuralla polis o iki kapıya gidemezdi.","bağımsız delil yok"]];
  var ITZ = [{s:"Kural kural. Beklesinler.", b:"O anne bekleyecek.", kim:"anne", yaz:"Her durumda."},{s:"Kapıyı çalsınlar, kelepçe takmasınlar.", b:"Masum birinin kapısı yine çalınabilir.", kim:"kapi", sil:1, yaz:"kimse kelepçelenmez."},{s:"Çocuk kayıpsa kural uygulanmasın.", b:"Yarın başkası da “bizimki de acil” diyecek.", kim:"bos", yaz:"Kayıp çocuk hariç."}];
  var silik = [], soz = "", kalan = [0,1,2], itz = null, imza = null, sebep = "";
  function bosluk(s){ return s.trim().replace(/\s+/g, " ").replace(/[.,;:!…]+$/, ""); }
  function tam(s){ return s.charAt(0).toLocaleUpperCase("tr")+s.slice(1)+(/[.!?…]$/.test(s) ? "" : "."); }
  function w(s){ return s.split(" ").map(function(x, i){ return '<span class="w" style="--i:'+i+'">'+k(x)+'</span>'; }).join(" "); }
  function cumle(yeni, temiz){
    return BAS+" "+(temiz ? [] : silik).map(function(s){ return '<del class="ely on">'+w(s)+'</del> '; }).join("")+(soz ? '<span class="ely'+(yeni === 1 ? ' yaz' : '')+'">'+w(soz)+'</span> ' : '<span class="bos" aria-label="boşluk"></span> ')+
      (itz && itz.sil ? temiz ? '' : '<del class="'+(yeni === 2 ? '' : 'on')+'">'+w(SON)+'</del> ' : SON+' ')+(itz ? '<ins class="ely'+(yeni === 2 ? ' yaz' : '')+'">'+w(itz.yaz)+'</ins>' : '');
  }
  function ft(a, b, y, s){ return '<figure class="ft '+s+'"><div class="fg"><i style="'+D.foto(a)+'"></i><i class="b" style="'+D.foto(b)+'"></i></div><figcaption>'+y+'<span class="etk"></span></figcaption></figure>'; }
  /* sınamada öğrenilen her olgu iki fotoğrafın altına yazılır */
  function etiket(i){ $$(".etk", fot).forEach(function(x){ if(!$('[data-e="'+i+'"]', x)) x.insertAdjacentHTML("beforeend", '<b class="ely yaz" data-e="'+i+'">'+w(CIP[i][2])+'</b>'); }); }
  function foto(iyi, kim){ return '<div class="fot'+(iyi ? ' iyi' : '')+(kim ? ' k-'+kim : '')+'">'+ft("s1","s1b","Detroit, 2020","bir")+ft("y1","y1b","Detroit, 2023","iki")+(kim === "anne" || kim === "bos" ? '<figure class="ft uclu"><div class="fg"><i'+(kim === "anne" ? ' style="'+D.foto("i1")+'"' : '')+'></i></div><figcaption>'+(kim === "anne" ? "Bekleyen anne" : "Sıradaki kim?")+'</figcaption></figure>' : '')+'</div>'; }
  function yazi(e, d, f){ e.innerHTML = '<form class="ken"><input maxlength="70" autocomplete="off" autocapitalize="none" aria-label="'+d+'" placeholder="'+d+'"><button class="d" disabled>Yaz</button></form>'; var i = $("input", e), b = $("button", e); i.oninput = function(){ b.disabled = i.value.trim().length < 3; }; $("form", e).onsubmit = function(h){ h.preventDefault(); if(!b.disabled) f(i.value.trim().replace(/\s+/g, " ")); }; i.focus(); }

  /* 1: kural yazılır, iki kapıya götürülür */
  var e = D.kagit('<div class="yz"><h2>Bir daha olmasın.</h2><p class="cum"></p><div class="is" aria-live="polite"></div></div>'+foto(), {lamba:true}), cum = $(".cum", e), is = $(".is", e), fot = $(".fot", e);
  cum.innerHTML = cumle(); D.soyle("b", 700); D.bekle(2100, function(){ sec("Ne yazardın?"); });
  function sec(m, bek){
    is.innerHTML = '<p class="msj">'+m+'</p><div class="cipler">'+kalan.map(function(i){ return '<button class="cip" data-i="'+i+'">'+CIP[i][0]+'</button>'; }).join("")+'<button class="cip kn">Kendim yazayım</button></div>';
    $$("[data-i]", is).forEach(function(b){ b.onclick = function(){ var i = +b.dataset.i; D.sustur(); koy(CIP[i][0], function(){ dene(i); }); }; });
    if(bek){ var c = $(".cipler", is); c.inert = true; D.bekle(2400, function(){ c.inert = false; }); }
    $(".kn", is).onclick = function(){ D.sustur(); yazi(is, "Kendi sözün", function(s){ koy(bosluk(s), function(){ is.innerHTML = '<p class="msj">O iki kapıda bir insan bakmıştı, izin de vardı. Programdan bağımsız delil yoktu. Senin kuralın kapıyı durdurur muydu?</p><div class="cipler"><button class="d" data-e="1">Durdururdu</button><button class="d a" data-e="0">Yine çalınırdı</button></div>'; D.soyle("t3", 300); etiket(0); etiket(1); etiket(2); $$("[data-e]", is).forEach(function(b){ b.onclick = function(){ D.sustur(); b.dataset.e === "1" ? tuttu("İki kapı da çalınmadı.") : olmadi("Kapı yine çalındı."); }; }); }); }); };
  }
  function koy(s, sonra){ soz = s; is.innerHTML = ""; cum.innerHTML = cumle(1); D.bekle(900+s.split(" ").length*240, sonra); }
  function dene(i){ etiket(i); D.soyle("t"+i, i === 2 ? 2300 : 1000); if(i === 2) tuttu(CIP[2][1]); else{ kalan = kalan.filter(function(x){ return x !== i; }); olmadi(CIP[i][1]); } }
  function olmadi(m){
    D.cal("kapi", {g:.55}); fot.classList.remove("sars"); void fot.offsetWidth; fot.classList.add("sars"); sec(m, true);
    D.bekle(1300, function(){ silik.push(soz); soz = ""; cum.innerHTML = cumle(); var x = $$("del", cum).pop(); x.classList.remove("on"); void x.offsetWidth; D.ciz(cum, 60); });
  }
  function tuttu(m){ var y = $(".yz", e); fot.classList.add("iyi", "kalk"); y.classList.add("geri"); fot.scrollIntoView({block:"nearest", behavior:"smooth"}); D.bekle(2300, function(){ y.classList.remove("geri"); is.innerHTML = '<p class="msj">'+m+'</p><button class="d gel">Kuralım bu</button>'; $("button", is).onclick = function(){ D.film("it", itiraz); }; is.scrollIntoView({block:"nearest", behavior:"smooth"}); }); }

  /* 2: kuralın bedelini ödeyen biri itiraz eder; doğru cevap yok, her cevabın bedeli var */
  function itiraz(){
    var e = D.itiraz("i1", '<p class="serit">'+cumle(0, true)+'</p><h2>“Neyi bekliyorsunuz?”</h2><div class="sec">'+ITZ.map(function(x, i){ return '<button data-i="'+i+'">'+x.s+'<small>Bedeli: '+x.b+'</small></button>'; }).join("")+'<button class="kn">Kendim yazayım</button></div>');
    $$("[data-i]", e).forEach(function(b){ b.onclick = function(){ itz = ITZ[+b.dataset.i]; imzala(); }; });
    $(".kn", e).onclick = function(){ var s = $(".sec", e); yazi(s, "Kuralına ne eklersin?", function(m){ m = tam(m); itz = {yaz:m}; $(".serit", e).innerHTML = cumle(2, true); s.innerHTML = '<p class="msj">Bunun bedelini kim öder?</p>'+[["O anne ve çocuğu","anne"],["Kapısı çalınan masum biri","kapi"],["Henüz tanımadığım biri","bos"]].map(function(x){ return '<button data-kim="'+x[1]+'">'+x[0]+'</button>'; }).join(""); $$("button", s).forEach(function(b){ b.onclick = function(){ itz = {yaz:m, b:b.textContent+".", kim:b.dataset.kim}; imzala(); }; }); }); };
  }

  /* 3: kural değişir, bedeli altına yazılır, öğrenci imzalar */
  function imzala(){
    var e = D.kagit('<div class="yz"><p class="cum">'+cumle(2)+'</p><p class="bdl"><span>Bedeli</span> <b class="ely yaz">'+w(itz.b)+'</b></p><label class="rz"><span>Buna razıyım, çünkü</span><textarea rows="1" maxlength="90" autocomplete="off" autocapitalize="none" placeholder="sebebini yaz"></textarea></label><div class="imzala"><div class="imz"><canvas aria-label="imza yeri"></canvas><span>İstersen imzanı çiz</span></div><div class="sr"><button class="d">İmzalıyorum</button></div></div></div>'+foto(true, itz.kim), {}), b = $(".sr .d", e), ac = $(".imzala", e), c = $("canvas", e), r = $(".rz", e), g = $("textarea", r);
    ac.inert = true; g.oninput = function(){ g.style.height = "auto"; g.style.height = g.scrollHeight+"px"; if(ac.inert && bosluk(g.value).length > 5){ ac.inert = false; ac.classList.add("g"); D.bekle(500, function(){ ac.scrollIntoView({block:"nearest", behavior:"smooth"}); }); } }; g.onkeydown = function(h){ if(h.key === "Enter"){ h.preventDefault(); g.blur(); } };
    D.ciz(e, 700); D.soyle("bd", 1500); D.imza(c, function(u){ if(u > 60) imza = c; });
    b.onclick = function(){ sebep = bosluk(g.value.replace(/^\s*çünkü\s+/i, "")); if(sebep.length < 6){ r.classList.remove("eks"); void r.offsetWidth; r.classList.add("eks"); g.focus(); return; } gercek(); };
  }

  /* 4: olayın yaşandığı şehrin kuralı, öğrencininkinin altında */
  function gercek(){
    var L = ALTY.gk, e = D.kagit('<div class="yz krs"><p class="msj">Senin kuralın</p><p class="cum">'+cumle(0, true)+'</p><p class="msj sat">2024’te şehir, o babaya 300.000 dolar ödemeyi kabul etti. Bir de kural koydu:</p><p class="cum sat">Yalnız yüz eşleşmesiyle kimse tutuklanamaz.</p><div class="sat"><div class="sr"><button class="d">Devam</button></div></div></div>'+foto(true, itz.kim), {sinif:"izli"}), S = $$(".sat", e);
    D.soyle("gk", 800); [800, 800+L[2][0]*1000-120, 800+L[2][1]*1000+400].forEach(function(t, i){ D.bekle(t, function(){ S[i].classList.add("g"); S[i].scrollIntoView({block:"nearest", behavior:"smooth"}); }); });
    $(".sr .d", e).onclick = iz;
  }

  /* 5: iz. Anlatıcının her cümlesinin altında öğrencinin kendi sözü; son söz "Etik dediğimiz bu." */
  function iz(){
    var u = imza ? imza.toDataURL() : "", L = ALTY.son;
    var e = D.kagit('<div class="yz iz"><div class="sat"><p>'+L[0][2]+'</p><p class="cum ilk"><span class="ely">'+w(SUC[D.suclu||0])+'</span></p></div><div class="sat"><p>'+L[1][2]+'</p><p class="cum">'+cumle()+'</p></div><div class="sat"><p>'+L[2][2]+'</p><p class="cum ilk"><span class="ely">'+w(itz.b)+'</span> Buna razıyım, çünkü <span class="ely">'+w(sebep+".")+'</span>'+(u ? ' <img class="im" alt="imzan" src="'+u+'">' : ' <span class="ely im">imzaladım</span>')+'</p></div><h2 class="sat">'+L[3][2]+'</h2><div class="sat son"><div class="sr"><button class="d in">Kâğıdımı indir</button><a class="d a" href="../05/index.html">Sonraki bölüm</a><button class="nt bs">Baştan al</button><button class="nt kn2" aria-expanded="false">Kaynaklar ve notlar</button></div><div class="ntl" hidden>'+D.alt()+'<details><summary>Öğretmene</summary><p class="not">Dayandığı ilke: hesap verebilirlik ve insan denetimi (MEB, Eğitimde Yapay Zekâ Uygulamaları Etik Kılavuzu 2.6; AB’nin öğretmenler için yapay zekâ rehberi, 2026). Kılavuz, çıktıyı bir insanın denetleyip onaylamasını ister. Bu iki olayda da bir insan bakmıştı; öğrenci, bakmakla denetlemenin aynı şey olmadığını kendi bulur. Kâğıtta üç şeye bakın: Kural bir olguya dayanıyor mu? Gerçek bir bedeli görüyor mu? Sebep kuralla tutarlı mı? Doğru cevap yoktur; iki kâğıdı yan yana koyup farkı konuşturun. Kâğıdın altındaki “Sen ne yazardın?” satırını panoda okuyan doldurur.</p></details></div></div></div>'+foto(true, itz.kim), {sinif:"izli"}), S = $$(".sat", e);
    D.cal("son", {enc:4000}).then(function(){ L.forEach(function(x, i){ D.bekle(x[0]*1000-80, function(){ S[i].classList.add("g"); if(i > 1) S[i].scrollIntoView({block:"nearest", behavior:"smooth"}); }); }); D.bekle(L[3][1]*1000+500, function(){ S[4].classList.add("g"); }); D.bekle(L[3][1]*1000+1900, function(){ $(".sr", S[4]).scrollIntoView({block:"nearest", behavior:"smooth"}); }); });
    $(".bs", e).onclick = D.basaDon;
    $(".kn2", e).onclick = function(){ var n = $(".ntl", e), a = n.hidden; n.hidden = !a; this.setAttribute("aria-expanded", a); if(a) n.scrollIntoView({block:"start", behavior:"smooth"}); };
    $(".in", e).onclick = function(){ var d = this; d.disabled = true; D.kagidim({no:4, ad:"Detroit", foto:["s1b", itz.kim === "kapi" ? "y1" : "y1b"], satir:[["Önce geriye baktım, suçluyu aradım.", [["el", SUC[D.suclu||0]]]], ["Sonra ileriye baktım, kural koydum.", [["yz", BAS]].concat(silik.map(function(s){ return ["sil", s]; }), [["el", soz]], itz.sil ? [["silyz", SON]] : [["yz", SON]], [["el", itz.yaz]])], ["Bedelini bildim, altına imza attım.", [["el", itz.b], ["yz", "Buna razıyım, çünkü"], ["el", sebep+"."]]]], son:L[3][2], imza:imza}).then(function(b){ d.disabled = false; window.GO.kagit = b; D.indir(b, "etik-kosesi-detroit.png"); }); };
  }
},
koru:[["Eşleşme, delil değildir.","“Sistem öyle diyor” cümlesinin arkasından “başka ne var?” diye sor."],["Uyarıyı oku.","Çoğu sistem yanılabileceğini bir köşede yazar."],["En çok kimde yanılıyor?","Bir programın doğruluğu herkes için aynı olmayabilir."]],
bilgi:"İki olay da gerçek. İlkinde hırsızlık 2018'de oldu, tutuklama 9 Ocak 2020'de. Gözaltında yaşananlar, babanın dava dilekçesindeki anlatımıdır; şehir bazı ayrıntıları kabul etmedi ve uzlaşmada kusur üstlenmedi. Dosya 23 Ocak 2020'de düştü, 28 Haziran 2024'te 300.000 dolarlık uzlaşmaya varıldı. İkinci tutuklama 16 Şubat 2023'te oldu, suçlama bir ay sonra düştü; başka araştırma yapılmadığı, kadının dava dilekçesinde yazıyor. O dava 2025'te reddedildi. Kayıp çocuk sahnesi kurmacadır. Kimsenin gerçek fotoğrafını kullanmadık.",
kaynak:[["ACLU dava sayfası","https://www.aclu.org/cases/williams-v-city-of-detroit-face-recognition-false-arrest"],["Eşleşme kâğıdı","https://assets.aclu.org/live/uploads/2024/06/MSP-Investigative-Lead-Report.pdf"],["AP, CBS","https://www.cbsnews.com/detroit/news/detroit-will-300000-to-man-wrongly-accused-of-theft/"],["2023 olayı, NBC","https://www.nbcnews.com/news/us-news/detroit-woman-sues-city-falsely-arrested-8-months-pregnant-due-facial-rcna98447"],["Michigan Public","https://www.michiganpublic.org/criminal-justice-legal-system/2025-09-05/woman-wrongly-accused-of-carjacking-loses-lawsuit-against-detroit-police-who-used-facial-tech"]]});
})();
