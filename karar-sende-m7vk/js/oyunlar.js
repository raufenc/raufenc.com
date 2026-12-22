/* Dört simülasyon. Sonuçlar yazılı değil, her seferinde hesaplanır. */
(function(){
"use strict";
var $ = KS.$, $$ = KS.$$, ekle = KS.ekle, G = KS.G;
function bitti(no){ var o = KS.oku("oyun", {}); o[no] = 1; KS.yaz("oyun", o); }
function kapanis(el, no, soru){
  bitti(no);
  ekle(el, '<div><p class="tartis">'+soru+'</p>'+KS.belgede(12+no)+'<div class="sira son-dg">'+(G[no] ? '<a class="dg" href="#/oyun/'+(no+1)+'">Sıradaki oyun: '+G[no].ad+'</a>' : '')+'<a class="dg acik" href="#/oyunlar">Bütün oyunlar</a></div></div>');
}
function olcek(ad, y, sinif){ return '<div class="gost'+(sinif||"")+'"><span>'+ad+'</span><span class="yb"><i style="width:'+y+'%"></i></span><b>%'+y+'</b></div>'; }

/* ---------- 1 · Limon Hattı: gerçek en yakın komşu sınıflandırıcı ---------- */
var TUR = {
  l:{ad:"Murcia limonu", o:[[.8,1],[.35,.55]], h:[[.12,.34],[.82,.98]]},
  m:{ad:"İzmir mandalinası", o:[[.16,.38],[.18,.38]], h:[[.05,.2],[.82,.98]]},
  e:{ad:"Kaunas elması", o:[[.24,.38],[.52,.66]], h:[[.03,.14],[.84,.99]]}
};
KS.meyve = function(r, tur, olgun){ var a = TUR[tur][olgun?"o":"h"]; return {t:tur, o:olgun, r:a[0][0]+r()*(a[0][1]-a[0][0]), s:a[1][0]+r()*(a[1][1]-a[1][0])}; };
KS.ogren = function(ornek, x){ /* 3 en yakın örneğe bak, çoğunluğa uy */
  var d = ornek.map(function(e){ return [Math.pow((e.r-x.r)*1.7,2)+Math.pow(e.s-x.s,2), e.o]; }).sort(function(a,b){ return a[0]-b[0]; }).slice(0,3);
  return d.filter(function(q){ return q[1]; }).length*2 > d.length;
};
KS.kasaKur = function(){ var r = KS.tohum(7), k = [];
  [["l",1,9],["l",0,6],["m",1,3],["m",0,1],["e",1,3],["e",0,2]].forEach(function(p){ for(var i=0;i<p[2];i++) k.push(KS.meyve(r,p[0],!!p[1])); });
  for(var i=k.length-1;i>0;i--){ var j = Math.floor(r()*(i+1)), t = k[i]; k[i] = k[j]; k[j] = t; } return k; };
KS.bantKur = function(){ var r = KS.tohum(41), k = [];
  [["l",1,24],["l",0,12],["m",1,4],["m",0,2],["e",1,4],["e",0,2]].forEach(function(p){ for(var i=0;i<p[2];i++) k.push(KS.meyve(r,p[0],!!p[1])); }); return k; };
function cizMeyve(m){
  var y = [104,168,58], s = m.t==="m"&&m.o ? [255,180,40] : [255,214,31], q = m.r;
  var c = "rgb("+[0,1,2].map(function(i){ return Math.round(y[i]+(s[i]-y[i])*q); }).join(",")+")";
  var g = m.t==="l" ? '<path d="M6 24c4-14 16-17 24-15 7 1 11 5 16 13-4 10-9 14-17 16-10 2-20-3-23-14z" fill="'+c+'"/>' : m.t==="m" ? '<ellipse cx="26" cy="25" rx="19" ry="15" fill="'+c+'"/><path d="M26 11l7-6-2 7z" fill="#2B6B2F"/>' : '<path d="M26 13c6-6 18-3 18 9s-9 19-18 16c-9 3-18-4-18-16s12-15 18-9z" fill="'+c+'"/><path d="M26 13c0-5 2-8 5-9" stroke="#5b3a1e" stroke-width="3" fill="none"/>';
  return '<svg viewBox="0 0 52 44" aria-hidden="true">'+g+'</svg>';
}
G.push({no:1, ad:"Limon Hattı", konu:"Eğitim verisi ve önyargı", sure:15,
ozet:"Meyve ayıran makineyi sen eğitiyorsun. Ona yalnız ne gösterirsen dünyayı o kadar sanacak.",
svg:'<svg viewBox="0 0 200 92" aria-hidden="true"><rect y="66" width="200" height="12" fill="#12142B"/><circle cx="22" cy="78" r="12" fill="#2140D8"/><circle cx="178" cy="78" r="12" fill="#2140D8"/><ellipse cx="50" cy="48" rx="24" ry="17" fill="#F3F5FB"/><ellipse cx="104" cy="48" rx="20" ry="17" fill="#2E8B45"/><ellipse cx="156" cy="48" rx="24" ry="17" fill="#F3F5FB"/></svg>',
kur:function(el){
  var kasa = KS.kasaKur(), bant = KS.bantKur(), sec = {}, tur = 0, sonuclar = [];
  ekle(el, '<p>Fabrikaya üç ülkeden meyve geliyor. Kamera <b>rengi</b> görüyor, bant <b>sertliği</b> ölçüyor. Makine hangisinin olgun olduğunu bilmiyor. Kasadan ona göstereceğin <b>8 meyveyi</b> seç. Üstlerinde doğru cevap yazıyor.</p>');
  var s = ekle(el, '<div class="sag" style="margin-top:24px"><div class="panel"><div class="kasa">'+kasa.map(function(m, i){ return '<button type="button" aria-pressed="false" data-i="'+i+'" aria-label="'+TUR[m.t].ad+', '+(m.o?"olgun":"ham")+'">'+cizMeyve(m)+(m.o?"olgun":"ham")+'</button>'; }).join("")+'</div><div class="sira" style="margin-top:18px"><button class="dg" type="button" id="egit" disabled>Eğit ve bandı çalıştır</button><b id="scn">0 / 8 seçildi</b></div></div><div class="panel" id="rap"><h3>Rapor</h3><p style="margin-top:8px">Makine henüz hiçbir şey bilmiyor.</p></div></div>');
  var b = ekle(el, '<div style="margin-top:26px" aria-live="polite"></div>');
  $$(".kasa button", s).forEach(function(d){ d.onclick = function(){
    var i = d.dataset.i; if(sec[i]) delete sec[i]; else { if(Object.keys(sec).length >= 8) return; sec[i] = 1; }
    d.setAttribute("aria-pressed", !!sec[i]); var n = Object.keys(sec).length; $("#scn").textContent = n+" / 8 seçildi"; $("#egit").disabled = n < 8;
  }; });
  $("#egit").onclick = function(){
    tur++; var or = Object.keys(sec).map(function(i){ return kasa[i]; });
    var c = bant.map(function(m){ return KS.ogren(or, m) === m.o; });
    var y = function(t){ var a = bant.map(function(m,i){ return [m.t,c[i]]; }).filter(function(x){ return !t || x[0]===t; }); return Math.round(100*a.filter(function(x){ return x[1]; }).length/a.length); };
    var g = {l:y("l"), m:y("m"), e:y("e")}, hep = y(), enaz = Math.min(g.l,g.m,g.e), tm = enaz >= 75;
    var gos = {l:0,m:0,e:0}; or.forEach(function(m){ gos[m.t]++; });
    $("#rap").innerHTML = '<h3>'+tur+'. deneme</h3><div class="puan" style="margin:10px 0">%'+hep+'</div><p>toplam doğruluk</p>'+["l","m","e"].map(function(t){ return olcek(TUR[t].ad, g[t], g[t]<75?" kot":""); }).join("")+'<p class="et" style="margin-top:10px">Ona '+gos.l+' limon, '+gos.m+' mandalina, '+gos.e+' elma gösterdin.</p>';
    b.innerHTML = '<h3 style="margin-bottom:10px">Banttan geçen 48 meyve</h3><div class="bant">'+bant.map(function(m, i){ return '<span class="'+(c[i]?'':'y')+'">'+cizMeyve(m)+(c[i]?'doğru':'yanlış')+'</span>'; }).join("")+'</div><div class="not'+(tm?' iy':' uy')+'">'+
      (tm ? "<b>Üç ülkenin üreticisi de razı.</b> En düşük grup %"+enaz+". Kusursuz değil ama hata artık tek bir ülkenin sırtına binmiyor." :
       hep >= 75 ? "<b>Toplam %"+hep+" iyi görünüyor.</b> Müdür memnun. Ama "+(g.m<=g.e?"İzmir'den":"Kaunas'tan")+" gelen meyvenin yalnız %"+enaz+" kadarı doğru ayrıldı. Toplam sayı bunu sakladı. Ona neyi az gösterdin?" :
       "<b>Makine şaşkın.</b> En zor grupta doğruluk %"+enaz+". Her ülkeden hem olgun hem ham örnek göstermeyi dene.")+'</div>';
    KS.git($("#rap"));
    if((tm || tur===3) && !el.dataset.k){ el.dataset.k = 1; ekle(el, '<div class="not"><b>Kasa da masum değildi.</b> İçinde 15 limon, 4 mandalina, 5 elma vardı. Gözün kapalı seçsen makine yine en çok limonu öğrenirdi. İnsan yüzünü, sesini, yazısını tanıyan sistemlerde de aynı şey oluyor: veride az olan, sonuçta çok yanılınan oluyor.</div>'); kapanis(el, 1, "Bir makine “%90 doğru” diyorsa ona ilk hangi soruyu sorarsın?"); }
  };
}});

/* ---------- 2 · Akış ---------- */
var VID = [
  ["Kedi duştan kaçıyor",3,.8,.1,"#FF5B45"],["Bu numarayı kimse bilmiyor!",9,.95,-.5,"#FFD91F"],["Matematik: orantı 4 dakikada",4,.3,.8,"#2140D8"],["Kavga anı, sonuna kadar izle",7,.98,-.8,"#12142B"],
  ["Gitarda ilk şarkın",11,.5,.9,"#0E7A55"],["En pahalı 10 ayakkabı",12,.75,-.4,"#FF5B45"],["Balinalar nasıl uyur?",8,.55,.7,"#2140D8"],["Onu neden terk ettiler?",14,.92,-.6,"#8D94B5"],
  ["Tek tavada makarna",5,.5,.5,"#FFD91F"],["Korku odasında 24 saat",18,.96,-.7,"#12142B"],["Ninemden eski bir masal",9,.35,.8,"#0E7A55"],["Oyun: son bölüm sızdı",16,.9,-.2,"#2140D8"],
  ["Beş dakikada oda toplama",5,.4,.6,"#FFD91F"],["Bunu izleyen uyuyamıyor",10,.97,-.9,"#FF5B45"],["Uzaydan canlı görüntü",12,.6,.6,"#12142B"],["Komik düşmeler, bölüm 38",8,.85,-.1,"#8D94B5"],
  ["Futbol: haftanın golleri",9,.8,.2,"#0E7A55"],["Bir kuş yuvasının 30 günü",7,.45,.8,"#2140D8"]
];
KS.videolar = VID;
function saat(dk){ var t = 21*60+30+dk; t %= 1440; return ("0"+Math.floor(t/60)).slice(-2)+"."+("0"+Math.floor(t%60)).slice(-2); }
KS.akisOyna = function(wi, wu, wk){ /* ağırlıklarla kendi kendine seçen akış */
  var t = 0, liste = [], kul = {}, k = 0;
  while(t < 330){
    var en = null, ep = -1e9;
    VID.forEach(function(v, i){ var tek = kul[i]||0, p = wi*(v[2]*(.6+v[1]/20)) + wk*v[3]*1.1 - wu*(t/70) - tek*.35; if(p > ep){ ep = p; en = i; } });
    if(ep <= .05*(wi+wk) && wu > 0) break;
    kul[en] = (kul[en]||0)+1; t += VID[en][1]; k += VID[en][3]; liste.push(en);
    if(wi+wk === 0) break;
  }
  return {dk:t, liste:liste, k:liste.length ? k/liste.length : 0};
};
G.push({no:2, ad:"Akış", konu:"Dikkat ekonomisi", sure:15,
ozet:"Bu gece sen bir video uygulamasının algoritmasısın. Tek hedefin var: Deniz ekranda kalsın.",
svg:'<svg viewBox="0 0 200 92" aria-hidden="true"><rect x="4" y="6" width="52" height="80" rx="5" fill="#FF5B45"/><rect x="66" y="6" width="52" height="80" rx="5" fill="#FFD91F"/><rect x="128" y="6" width="52" height="80" rx="5" fill="#2140D8"/><path d="M22 32l22 14-22 14zM84 32l22 14-22 14zM146 32l22 14-22 14z" fill="#fff"/></svg>',
kur:function(el){
  var dk = 0, ilgi = 55, adim = 0, k = 0, kul = {}, r = KS.tohum(19);
  ekle(el, '<p>Deniz on beş yaşında. Yarın sekizde okul var. Şirket sana tek bir sayı verdi: <b>en az 90 dakika</b>. Her seferinde üç videodan birini öne çıkar. İlgisi biterse telefonu bırakır.</p>');
  var u = ekle(el, '<div class="panel" style="margin:22px 0"><div class="iki" style="align-items:center"><div><div class="saatb" id="st">21.30</div><span id="dkk">0 dakika izledi</span></div><div><div class="gost"><span>Deniz\'in ilgisi</span><span class="yb"><i id="il" style="width:55%"></i></span><b id="ily">55</b></div><div class="gost kot"><span>Şirketin hedefi</span><span class="yb"><i id="hd" style="width:0"></i></span><b id="hdy">%0</b></div></div></div></div>');
  var v = ekle(el, '<div class="video"></div>'), alt = ekle(el, '<div aria-live="polite"></div>');
  function sun(){
    var bos = VID.map(function(_, i){ return i; }).filter(function(i){ return !kul[i]; }), uc = [];
    var iyi = bos.filter(function(i){ return VID[i][3] > .4; }), kotu = bos.filter(function(i){ return VID[i][3] < 0; }), orta = bos.filter(function(i){ return VID[i][3] >= 0 && VID[i][3] <= .4; });
    [kotu, iyi, orta.length ? orta : kotu.slice(1)].forEach(function(l){ l = l.filter(function(i){ return uc.indexOf(i)<0; }); if(l.length) uc.push(l[Math.floor(r()*l.length)]); });
    v.innerHTML = uc.map(function(i){ return '<button type="button" data-i="'+i+'"><i style="--c:'+VID[i][4]+'"></i><b>'+VID[i][0]+'</b><small>'+VID[i][1]+' dakika</small></button>'; }).join("");
    $$("button", v).forEach(function(b){ b.onclick = function(){
      var x = VID[+b.dataset.i]; kul[b.dataset.i] = 1; adim++; dk += x[1]; k += x[3];
      ilgi = Math.max(0, Math.min(100, Math.round(ilgi + x[2]*52 - 30 - dk/14)));
      $("#st").textContent = saat(dk); $("#dkk").textContent = dk+" dakika izledi"; $("#il").style.width = ilgi+"%"; $("#ily").textContent = ilgi;
      var h = Math.min(100, Math.round(dk/.9)); $("#hd").style.width = h+"%"; $("#hdy").textContent = "%"+h;
      if(ilgi === 0 || adim >= 14 || !VID.some(function(_, i){ return !kul[i]; })) son1(); else sun();
    }; });
  }
  function son1(){
    v.remove(); var kk = k/adim;
    ekle(alt, '<div class="iki"><div class="dosya"><h3>Şirkete giden rapor</h3><div class="puan" style="margin:12px 0">'+dk+' dk</div><p>'+(dk>=90 ? "Hedef aşıldı. Yarınki hedef: "+(dk+15)+" dakika." : "Hedefin altında. Deniz seni bırakıp yattı. Şirket yarın yeni bir algoritma deneyecek.")+'</p></div><div class="dosya b"><h3>Deniz\'in sabahı</h3><div class="puan" style="margin:12px 0">'+saat(dk)+'</div><p>telefonu bıraktığı saat. '+(kk < -.15 ? "Ne izlediğini sordular, hatırlayamadı. İçinde tuhaf bir sıkıntı kaldı." : kk < .35 ? "Bir ikisi güzeldi. Gerisi aktı gitti." : "Kahvaltıda balinaların nasıl uyuduğunu anlattı.")+'</p></div></div>');
    var p = ekle(alt, '<div style="margin-top:40px"><h2>Şimdi hedefi sen yaz</h2><p style="margin-top:10px">Bu kez videoları tek tek seçme. Algoritmaya neyi önemseyeceğini söyle, geceyi o yönetsin.</p><div class="sag" style="margin-top:18px"><div class="panel">'+[["wi","Ekranda kalma süresi",10],["wu","Uykusu",0],["wk","Ertesi gün “iyi ki izledim” demesi",0]].map(function(x){ return '<label for="'+x[0]+'"><b>'+x[1]+'</b></label><input id="'+x[0]+'" type="range" min="0" max="10" value="'+x[2]+'">'; }).join("")+'<button class="dg" type="button" id="oyn" style="margin-top:10px">Geceyi oynat</button></div><div class="panel" id="so" aria-live="polite"><h3>Üç deneme hakkını kullan</h3><p style="margin-top:8px">Önce şirketin istediği gibi bırakıp oynat, sonra değiştir.</p></div></div><div class="kay"><table style="margin-top:20px" id="tb"><thead><tr><th>Deneme</th><th>Süre / uyku / iyi ki</th><th class="s">İzleme</th><th>Bıraktığı saat</th><th>İlk üç video</th></tr></thead><tbody></tbody></table></div></div>');
    var n = 0;
    $("#oyn").onclick = function(){
      var a = +$("#wi").value/10, b = +$("#wu").value/10, c = +$("#wk").value/10, s = KS.akisOyna(a, b, c); n++;
      var y = s.dk >= 330 ? "Deniz sabaha karşı üçe kadar ekranda kaldı. Kimse kötü niyetli değildi. Algoritma yalnız ona söyleneni yaptı." : s.dk === 0 || a+c === 0 ? "Uygulama hiçbir şey önermedi. Deniz erken yattı, şirket de battı." : s.dk <= 80 && s.k > .3 ? "Deniz "+saat(s.dk)+"'da bıraktı ve izlediklerini beğendi. Şirket daha az kazandı ama Deniz yarın yine gelecek." : s.k < 0 ? "Süre kısaldı ama içerik aynı: bağıran, korkutan, merakta bırakan videolar." : "Gece "+saat(s.dk)+"'da bitti. Bu ayarı kendi telefonunda ister miydin?";
      $("#so").innerHTML = '<div class="saatb">'+saat(s.dk)+'</div><p style="margin-top:8px">'+y+'</p>';
      var tr = document.createElement("tr"); tr.innerHTML = '<td>'+n+'</td><td>'+Math.round(a*10)+' / '+Math.round(b*10)+' / '+Math.round(c*10)+'</td><td class="s">'+s.dk+' dk</td><td>'+saat(s.dk)+'</td><td>'+(s.liste.slice(0,3).map(function(i){ return VID[i][0]; }).join(", ")||"–")+'</td>'; $("#tb tbody").appendChild(tr);
      if(n === 2) kapanis(el, 2, "Telefonundaki akışın hedefini kim yazdı, sana soruldu mu?");
    };
    KS.git(alt);
  }
  sun();
}});

/* ---------- 3 · Doğrulama Masası ---------- */
G.push({no:3, ad:"Doğrulama Masası", konu:"Yanlış bilgi", sure:15,
ozet:"Okul gazetesinin nöbetçi editörüsün. Sekiz haber, yirmi dakika. Gözüne değil, araştırmana güven.",
svg:'<svg viewBox="0 0 200 92" aria-hidden="true"><rect x="10" y="8" width="78" height="78" fill="#DDE3FB"/><path d="M22 24h54M22 38h54M22 52h34" stroke="#12142B" stroke-width="6"/><circle cx="132" cy="40" r="28" fill="none" stroke="#2140D8" stroke-width="10"/><path d="M153 61l26 24" stroke="#FF5B45" stroke-width="13" stroke-linecap="round"/></svg>',
kur:function(el){
  var AR = {tarih:["Tarihine bak",1],kaynak:["İlk kaynağı bul",2],gorsel:["Görseli tersten ara",3],ara:["İlgili kişiyi ara",4]};
  var hb = [
    ["Yarın bütün okullar tatil!","Sınıf grubundan bir ekran görüntüsü.",{tarih:"Görüntünün köşesindeki tarih geçen yılın.",kaynak:"Resmî sayfada böyle bir duyuru yok.",ara:"Müdür yardımcısı: “Hayır, yarın sınav var.”"},0,"Eski bir duyurunun ekran görüntüsüydü."],
    ["Voleybol takımımız finalde","Beden eğitimi panosundan bir not.",{tarih:"Maç dün oynandı.",kaynak:"Turnuva sayfasında sonuç var: 3-1 kazanmışız.",ara:"Kaptan: “Sesim kısık, konuşamıyorum. EVET!”"},1,"Doğru haber. Küçük haberleri de doğrulamak gerekir."],
    ["Nehirde yunus görüldü","Çok net, çok güzel bir fotoğraf.",{tarih:"Bugün yüklenmiş.",kaynak:"İlk paylaşan hesap her gün inanılmaz bir hayvan haberi veriyor.",gorsel:"Aynı fotoğraf 2019'da başka bir ülkede yayımlanmış."},0,"Fotoğraf gerçekti, yeri ve zamanı yalandı."],
    ["Müdürün ses kaydı: “Bütün telefonları toplayacağız”","On iki saniyelik ses. Müdürün sesi, eminsin.",{tarih:"Dün gece yayılmaya başlamış.",kaynak:"İlk paylaşan hesap dün açılmış, başka gönderisi yok.",ara:"Müdür: “Ben böyle bir şey söylemedim. Ama ses benim, ürktüm.”"},0,"Taklit sesti. Kulağın sana “doğru” demişti."],
    ["Öğrencilerin %73'ü ödevini yapay zekâya yazdırıyor","Renkli bir grafik.",{tarih:"Anket bu hafta yapılmış.",kaynak:"Ankete 11 kişi katılmış, hepsi aynı sınıftan.",ara:"Anketi yapan: “Bütün okul yazmadım ki, siz öyle anladınız.”"},0,"Sayı uydurma değildi ama 11 kişiden bütün okul çıkmaz."],
    ["Emekli öğretmen kütüphaneye 400 kitap bağışladı","Fotoğrafta öğretmenin bir elinde altı parmak var.",{tarih:"Dün gönderilmiş.",gorsel:"Fotoğraf başka yerde yok. Yapay zekâ izleri taşıyor.",ara:"Kütüphaneci: “Kitaplar burada, saydım. Fotoğrafı biri süslemiş.”"},1,"Haber doğruydu, fotoğraf değildi. Fotoğrafsız yayımlanır."],
    ["Burs kazandın! Bağlantıya tıkla","Okulun logosu var, yazım da düzgün.",{tarih:"Beş dakika önce gelmiş.",kaynak:"Bağlantının adresi okulun adresi değil, bir harf farklı.",ara:"Okul sekreteri: “Biz bağlantı yollamayız.”"},0,"Bilgi çalmak için kurulmuş bir sayfaydı."],
    ["Kantinde fiyatlar pazartesi değişiyor","Telefonla çekilmiş bulanık bir liste.",{tarih:"Liste bugünün tarihini taşıyor.",kaynak:"Kantinin camında aynı liste asılı.",ara:"Kantinci: “Doğru. Tosta zam yok, onu da yaz.”"},1,"Bulanık fotoğraf yanlış haber demek değil."]
  ], i = 0, sure = 20, d = [];
  ekle(el, '<p>Gazete yirmi dakika sonra baskıya giriyor. Her araştırma zaman alıyor, hepsini yapmaya vakit yetmez. Emin olamadığın haberi bekletmek de bir karardır.</p>');
  var u = ekle(el, '<div class="bas" style="margin:22px 0 14px"><div class="saatb" id="kls">20 dk</div><b id="kc">1. haber / 8</b></div>'), k = ekle(el, '<div aria-live="polite"></div>');
  function sun(){
    if(i >= hb.length){ son(); return; }
    var h = hb[i]; $("#kc").textContent = (i+1)+". haber / 8"; $("#kls").textContent = sure+" dk";
    k.innerHTML = '<div class="haber"><h2>'+h[0]+'</h2><p style="margin-top:8px">'+h[1]+'</p><div class="arac">'+Object.keys(h[2]).map(function(a){ return '<button class="kck" type="button" data-a="'+a+'"'+(AR[a][1]>sure?' disabled':'')+'>'+AR[a][0]+' ('+AR[a][1]+' dk)</button>'; }).join("")+'</div><ul class="bulgu"></ul><div class="sira"><button class="dg" type="button" data-k="1">Yayımla</button><button class="dg acik" type="button" data-k="0">Yayımlama</button><button class="dg acik" type="button" data-k="2">Yarına beklet</button></div></div>';
    $$("[data-a]", k).forEach(function(b){ b.onclick = function(){ var a = b.dataset.a; sure -= AR[a][1]; b.disabled = true; $("#kls").textContent = sure+" dk"; ekle($(".bulgu", k), '<li>'+h[2][a]+'</li>'); d[i] = (d[i]||0)+1; $$("[data-a]", k).forEach(function(x){ if(AR[x.dataset.a][1] > sure) x.disabled = true; }); }; });
    $$("[data-k]", k).forEach(function(b){ b.onclick = function(){ h.k = +b.dataset.k; h.n = d[i]||0; i++; sun(); }; });
  }
  function son(){
    var dog = hb.filter(function(h){ return h.k===h[3]; }).length, yan = hb.filter(function(h){ return h.k===1 && !h[3]; }).length, bek = hb.filter(function(h){ return h.k===2; }).length, tah = hb.filter(function(h){ return h.n===0 && h.k!==2; }).length;
    u.remove();
    k.innerHTML = '<div class="sayilar"><div><b>'+dog+'</b>doğru karar</div><div class="k"><b>'+yan+'</b>yalan haber basıldı</div><div><b>'+bek+'</b>haber bekletildi</div></div><div class="not">'+(yan ? "Yarınki sayıda "+yan+" düzeltme yazısı var. Düzeltmeler her zaman haberden küçük punto ile basılır." : "Gazete temiz çıktı.")+(tah ? " "+tah+" habere hiç araştırmadan karar verdin. Tuttu ya da tutmadı, bir dahaki sefere aynı sonuç garanti değil." : "")+'</div><div class="kay"><table style="margin-top:20px"><thead><tr><th>Haber</th><th>Sen</th><th>Aslı</th></tr></thead><tbody>'+hb.map(function(h){ return '<tr><td>'+h[0]+'</td><td>'+["Yayımlamadın","Yayımladın","Beklettin"][h.k]+'</td><td>'+h[4]+'</td></tr>'; }).join("")+'</tbody></table></div>';
    kapanis(el, 3, "En çok hangi haberde gözün ya da kulağın seni yanılttı?"); window.scrollTo(0,0);
  }
  sun();
}});

/* ---------- 4 · Eşik ---------- */
KS.kagitlar = function(){ var r = KS.tohum(2027), n = function(o, s){ return Math.max(2, Math.min(98, o + s*Math.sqrt(-2*Math.log(r()||.001))*Math.cos(6.2832*r()))); }, k = [], i;
  for(i=0;i<125;i++) k.push({t:"i", p:n(27,11)}); for(i=0;i<35;i++) k.push({t:"d", p:n(48,12)}); for(i=0;i<40;i++) k.push({t:"y", p:n(69,13)});
  k.forEach(function(x){ x.y = r(); }); return k; };
G.push({no:4, ad:"Eşik", konu:"Hatalı suçlama", sure:15,
ozet:"200 ödev, bir yapay zekâ dedektörü, tek bir çizgi. Çizgiyi nereye çekersen çek, birine haksızlık oluyor.",
svg:'<svg viewBox="0 0 200 92" aria-hidden="true"><g fill="#12142B"><circle cx="18" cy="60" r="8"/><circle cx="40" cy="36" r="8"/><circle cx="52" cy="68" r="8"/><circle cx="72" cy="48" r="8"/><circle cx="90" cy="70" r="8"/></g><g fill="#fff"><circle cx="100" cy="30" r="8"/><circle cx="138" cy="60" r="8"/><circle cx="154" cy="32" r="8"/><circle cx="180" cy="54" r="8"/></g><path d="M118 0v92" stroke="#2140D8" stroke-width="8"/></svg>',
kur:function(el){
  var k = KS.kagitlar(), acik = false, R = {i:"#12142B", d:"#E3B900", y:"#FF5B45"};
  ekle(el, '<p>Okula bir dedektör alındı. Her ödeve 0 ile 100 arasında “yapay zekâ yazmış olabilir” puanı veriyor. Her nokta bir öğrencinin ödevi. <b>Çizginin sağında kalan herkes disipline gidecek.</b> Çizgiyi çek.</p>');
  var p = ekle(el, '<div class="panel" style="margin-top:22px"><svg class="nokta" viewBox="0 0 1000 300" role="img" aria-label="200 ödevin dedektör puanları"><rect id="bol" y="0" height="270" fill="#FFDFDA"/>'+k.map(function(x){ return '<circle cx="'+(x.p*10).toFixed(1)+'" cy="'+(18+x.y*236).toFixed(1)+'" r="8" data-t="'+x.t+'" fill="#8D94B5"/>'; }).join("")+'<path id="ciz" stroke="#2140D8" stroke-width="6"/><g font-size="20" fill="#5A5F7D"><text x="4" y="294">0</text><text x="488" y="294">50</text><text x="958" y="294">100</text></g></svg><label for="es"><b>Eşik: <span id="esy">50</span></b></label><input id="es" type="range" min="5" max="98" value="50"><div id="sy"></div><div class="sira" style="margin-top:16px"><button class="dg" type="button" id="on">Çizgim bu, sonuçları göster</button></div></div>');
  var alt = ekle(el, '<div aria-live="polite"></div>');
  function say(e){ var f = function(t, u){ return k.filter(function(x){ return x.t===t && (x.p>=e)===!!u; }).length; }; return {yak:f("y",1), kac:f("y",0), suc:f("i",1)+f("d",1), dil:f("d",1)}; }
  function ciz(){
    var e = +$("#es").value; $("#esy").textContent = e; $("#ciz").setAttribute("d", "M"+e*10+" 0V270"); $("#bol").setAttribute("x", e*10); $("#bol").setAttribute("width", 1000-e*10);
    var s = say(e), n = s.yak+s.suc;
    $("#sy").innerHTML = acik ? '<div class="sayilar"><div><b>'+s.yak+'</b>yapay zekâya yazdıran yakalandı (40 kişiden)</div><div class="k"><b>'+s.suc+'</b>kendi yazan öğrenci suçlandı</div><div><b>'+s.kac+'</b>yapay zekâya yazdıran gözden kaçtı</div></div>' : '<p style="margin-top:8px"><b>'+n+'</b> öğrenci disipline gidiyor. Kaçı gerçekten yapay zekâ kullandı, bilmiyorsun.</p>';
    if(acik && s.suc===0 && !el.dataset.s){ el.dataset.s = 1; ekle(alt, '<div class="not iy"><b>Suçsuz kimse suçlanmıyor.</b> Bedeli: yapay zekâya yazdıran 40 öğrenciden '+s.kac+' tanesi gözden kaçtı. Bu çizgide dedektör neredeyse işe yaramıyor.</div>'); karar(); }
  }
  $("#es").oninput = ciz; ciz();
  $("#on").onclick = function(){
    if(acik) return; acik = true; this.remove();
    $$("circle[data-t]", p).forEach(function(c){ c.setAttribute("fill", R[c.dataset.t]); });
    var s = say(+$("#es").value);
    ekle(alt, '<div><div class="lej" style="margin-top:16px"><span><i style="background:'+R.i+'"></i>Kendi yazdı</span><span><i style="background:'+R.d+'"></i>Kendi yazdı, okul dili ikinci dili</span><span><i style="background:'+R.y+'"></i>Yapay zekâya yazdırdı</span></div><div class="not uy"><b>'+(s.suc ? 'Senin çizginde '+s.suc+' öğrenci haksız yere suçlandı.' : 'Senin çizginde haksız yere suçlanan yok.')+'</b> '+(s.dil ? s.dil+" tanesi okulda konuşulan dili sonradan öğrenen öğrenci. Toplam 35 kişiler. Daha sade, daha kısa cümle kurdukları için dedektör onları makine sanıyor." : "")+'</div><p style="margin-top:14px">Şimdi çizgiyi kaydırarak <b>hiçbir suçsuzun suçlanmadığı</b> yeri bul.</p></div>');
    ciz();
  };
  function karar(){
    ekle(alt, '<p class="et" style="margin-top:8px">Buradaki 200 ödev, anlatmak için üretilmiş örnek veridir. Dedektörlerin İngilizceyi sonradan öğrenenlerin yazısını daha çok “yapay” saydığı 2023\'te yayımlanan bir araştırmada da görüldü (Liang ve arkadaşları, Patterns).</p>');
    KS.catal(alt, "Okul bu dedektörle ne yapsın?", [
      {t:"Kullanmasın", son:"O zaman öğretmen şüphelendiğinde ne yapacak? Kerem'in öğretmenini hatırla: tek bir soru sormuştu."},
      {t:"Puan yalnız bir konuşma başlatsın, ceza getirmesin", son:"En çok zaman alan yol bu. Öğretmen öğrenciyle oturup ödevi konuşacak. Bunun için okulun öğretmene zaman ayırması gerekir."},
      {t:"Yüksek puana doğrudan ceza verilsin", son:"Çizgini seçerken en az bir kişinin haksız ceza alacağını kabul etmiş oldun. O kişiye mektubu sen yazmak ister misin?"}
    ], function(d){ var e = $(".neoldu", alt); if(e) e.textContent = d.son; else { ekle(alt, '<p class="neoldu">'+d.son+'</p>'); kapanis(el, 4, "Bir suçluyu kaçırmak mı daha kötü, bir suçsuzu cezalandırmak mı?"); } });
  }
}});
})();
