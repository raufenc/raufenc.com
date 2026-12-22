/* Hikâye 7–12: kamera, fiş, jüri, ayırma kartları, çeviri makinesi, sorumluluk payı */
(function(){
"use strict";
var $ = KS.$, $$ = KS.$$, ekle = KS.ekle, H = KS.H;

/* 7 · kamera */
H.push({no:7, id:"s07", ad:"Çerçevedekiler", konu:"Gözetim ve mahremiyet", sure:15, bicim:"Kamera ekranı",
ozet:"Sınıftaki kamera herkese dikkat puanı veriyor. Pencereden bakan öğrencinin puanı 21. Sen bir de ona sor.",
kur:function(el, h){
  var og = [
    [94,"Gözü tahtada. Aklı akşamki maçta."],[88,"Dinliyor. Gerçekten dinliyor."],[21,"Pencereye bakıyor. Az önceki soruyu kafasında çözdü, sağlamasını yapıyor."],[91,"Başını sallamayı öğrenmiş. Kamera bunu seviyor."],
    [34,"Defterine eğilmiş. Not alıyor. Kamera yüzünü göremediği için puanı düştü."],[79,"Her on saniyede bir puanına bakıyor. Dersi değil, puanı izliyor."],[45,"Dün gece kardeşi hastaydı, üç saat uyudu."],[83,"Dinliyor, bir yandan da kameraya nasıl göründüğünü düşünüyor."],
    [28,"İşitme cihazını ayarlıyor. Dersi kaçırmamaya çalışıyor."],[90,"Gözleri açık uyuyabilen tek kişi."],[62,"Arkadaşına anlamadığı yeri anlatıyor."],[86,"Dinliyor ve sıkılıyor. İkisi birden olabiliyor."]
  ], bak = {}, acik = false;
  ekle(el, '<p>Kaunas\'ta bir sınıf, üçüncü ders. Sistem her öğrencinin yüzüne bakıp dikkatini yüzde olarak yazıyor. Puanlar dönem sonunda velilere gidecek. <b>Bir çerçeveye dokun, kameranın göremediğini gör.</b></p>');
  var k = ekle(el, '<div class="kam" style="margin-top:28px"><span class="kyt">KAYITTA</span>'+og.map(function(o, i){
    var ren = ["#FFD91F","#C6D0F8","#FF5B45","#fff"][i%4];
    return '<button type="button" class="'+(o[0]<50?'dus':'')+'" aria-pressed="false" data-i="'+i+'"><svg viewBox="0 0 54 54" aria-hidden="true"><circle cx="'+(i===2?33:27)+'" cy="20" r="11" fill="#C98E62"/><path d="M8 54c0-28 38-28 38 0z" fill="'+ren+'"/>'+(i===4?'<rect x="12" y="24" width="30" height="8" fill="#12142B"/>':'')+'</svg><b>%'+o[0]+'</b></button>'; }).join("")+'</div>');
  var y = ekle(el, '<div aria-live="polite"><div class="not">12 öğrenciden en az 5 tanesine bak.</div></div>');
  $$("button", k).forEach(function(b){ b.onclick = function(){
    var i = +b.dataset.i; bak[i] = 1; $$("button", k).forEach(function(x){ x.setAttribute("aria-pressed", x===b); });
    var n = Object.keys(bak).length;
    y.innerHTML = '<div class="not'+(og[i][0]<50?' uy':'')+'"><b>Kamera: %'+og[i][0]+'.</b> '+og[i][1]+'</div>'+(n<5 ? '<p class="et" style="margin-top:8px">'+n+' / 5</p>' : '');
    if(n >= 5 && !acik){ acik = true; meclis(); }
  }; });
  function meclis(){
    var kural = [["kam","Kamera derste açık kalsın",1],["pua","Öğrencilere puan versin",1],["vel","Puanlar veliye gitsin",1],["kay","Görüntüler dönem sonuna kadar saklansın",1],["ogr","Öğrenci kendi kaydını görebilsin ve itiraz edebilsin",0]];
    var m = ekle(el, '<div style="margin-top:40px"><h2>Okul meclisi toplandı, kuralı sen yaz</h2><div style="margin-top:18px">'+kural.map(function(r){ return '<label class="anahtar"><input type="checkbox" data-k="'+r[0]+'"'+(r[2]?' checked':'')+'><span>'+r[1]+'</span></label>'; }).join("")+'</div><button class="dg" type="button" style="margin-top:12px">Kuralı duvara as</button></div>');
    var son = null;
    $(".dg", m).onclick = function(){
      var v = {}; $$("input", m).forEach(function(i){ v[i.dataset.k] = i.checked; });
      var s, ad;
      if(!v.kam){ ad = "Sınıfta kamera olmasın"; s = "Kamera söküldü. Öğretmen ertesi gün pencereye bakan öğrenciye “Ne düşünüyorsun?” diye sordu. Cevabı kameradan daha hızlı öğrendi."+(v.pua||v.vel||v.kay ? " Yalnız kuralda kamera yok ama puan ya da kayıt hâlâ var. Duvara asmadan önce onları da kapatman gerekir." : ""); }
      else if(!v.pua){ ad = "Kamera kalsın, puan vermesin"; s = "Puan gidince çerçeveler de gitti. Geriye yalnız kayıt yapan bir kamera kaldı. "+(v.kay ? "Görüntüler dönem sonuna kadar duruyor. Kim, neden bakacak? Bunu yazmadın." : "Görüntüler saklanmıyor. O zaman kamera ne işe yarıyor, meclis bunu da konuşacak."); }
      else { ad = "Kamera puan versin"+(v.vel?", veli görsün":"")+(v.ogr?", öğrenci itiraz edebilsin":""); s = (v.vel ? "İlk hafta altı veli aradı. İşitme cihazını ayarlayan öğrencinin annesi de aradı. " : "Puanları yalnız öğretmen görüyor. ")+(v.ogr ? "İtiraz hakkı işe yaradı: on iki öğrencinin yedisi itiraz etti." : "İtiraz yolu olmadığı için öğrenciler başka bir şey öğrendi: kameraya bakıp baş sallamayı."); }
      KS.kaydet(7, ad, "Sınıfta kamera nasıl kullanılsın?");
      if(son) son.remove();
      son = KS.kapat(el, h, {son:s, arkadas:[["kerem","Ben kamerada iyi görünürüm. Hiçbir şey anlamadığım derste bile."],["austeja","Pencereden bakan bendim."],["tiago","Bizde kamera kapıda var, sınıfta yok. Galiba mesele nerede durduğu."],["lucia","Öğretmenlere de puan verse bu kural beş dakikada kalkardı."]], tartis:"İzlendiğini bildiğin yerde aynı kişi misin?", oySoru:"Sınıfta dikkat ölçen kamera olsun mu?", oySec:["Olsun, puan da versin","Olsun ama puan vermesin","Hiç olmasın"]});
    };
    KS.git(m);
  }
}});

/* 8 · fiş */
H.push({no:8, id:"s08", ad:"Bedava", konu:"Kişisel veri", sure:10, bicim:"Kasa fişi",
ozet:"“Yaşlı Hâlim” uygulaması ücretsiz. İzinleri ver, yüzünü yaşlandır. Çıkarken fişini almayı unutma.",
kur:function(el, h){
  var iz = [
    ["kam","Kamera","Yüzünü çekebilmem için.","Yüz taraması","Yüzünün ölçüsü. Parola değiştirilebilir, yüz değiştirilemez.",1],
    ["reh","Rehber","Arkadaşlarını bulman için!","Rehberindeki 214 kişi","Hiçbirine sorulmadı."],
    ["kon","Konum","Sana yakın filtreler için!","Evin, okulun, dershanen","Üç gün yeterli oldu. Hangisinin ev olduğunu gece nerede durduğundan anladı."],
    ["mik","Mikrofon","Komik sesler için!","Odandaki sesler","Yalnız uygulama açıkken. Sözleşmenin 31. maddesinde yazıyor."],
    ["fot","Bütün fotoğraflar","Daha kolay seçmen için!","4.812 fotoğraf","Tek bir fotoğraf seçmen yeterliydi."],
    ["bil","Bildirimler","Seni özlersem haber vermek için!","Dikkatin","Günde ortalama 9 kez."]
  ];
  var p = ekle(el, '<div class="panel" style="max-width:560px;margin:0 auto"><h2>Yaşlı Hâlim</h2><p style="margin-top:8px">70 yaşındaki hâlini gör. Tamamen ücretsiz!</p><div style="margin:18px 0">'+iz.map(function(i){ return '<label class="anahtar" style="background:var(--kagit)"><input type="checkbox" data-k="'+i[0]+'"><span>'+i[1]+'<small>'+i[2]+'</small></span></label>'; }).join("")+'</div><div class="sira"><button class="dg sari" type="button" id="hep">Hepsine izin ver</button><button class="dg" type="button" id="bas">Beni yaşlandır</button></div><div aria-live="polite" id="uy"></div></div>');
  $("#hep").onclick = function(){ $$("input", p).forEach(function(i){ i.checked = true; }); };
  $("#bas").onclick = function(){
    var v = $$("input", p).filter(function(i){ return i.checked; }).map(function(i){ return i.dataset.k; });
    if(v.indexOf("kam") < 0){ $("#uy").innerHTML = '<div class="not uy">Kamera izni olmadan yüzünü göremem. Vazgeçmek istersen o da olur: <button type="button" class="kck" id="vaz">Uygulamayı sil</button></div>'; $("#vaz").onclick = function(){ fis([]); }; return; }
    fis(v);
  };
  function fis(v){
    p.remove();
    var f = ekle(el, '<div><div class="fis"><h3>'+(v.length?"Teşekkür ederiz!":"Fiş boş")+'</h3>'+iz.filter(function(i){ return v.indexOf(i[0])>-1; }).map(function(i){ return '<div><b>'+i[3]+'</b><b>1 adet</b><small>'+i[4]+'</small></div>'; }).join("")+'<div class="top"><span>Ödediğin para</span><span>0,00</span></div><div class="top"><span>Verdiğin şey</span><span>'+v.length+' kalem</span></div></div><div class="not" style="max-width:640px;margin:24px auto 0">'+
      (v.length===0 ? "Uygulamayı sildin. Yaşlı hâlini görmek için elli yıl bekleyeceksin, o da ücretsiz." : v.length===1 ? "Yalnız kamerayı açtın. Uygulama yine de çalıştı, yani öbür beş izin çalışması için gerekli değildi." : "Uygulamanın çalışması için yalnız kamera gerekiyordu. Fişteki öbür "+(v.length-1)+" kalem fazladan.")+'</div></div>');
    KS.sonKarar(el, h, {git:false,
      soru:"Rehberindeki 214 kişinin numarasını vermeye kim karar verebilir?",
      dallar:[
        {t:"Ben. Telefon benim.", son:"Telefon senin, numaralar onların. Onlardan biri de aynı izni verdiyse senin numaran çoktan orada."},
        {t:"Her biri kendi numarası için", son:"214 kişiye tek tek sormak gerekir. Pratikte bu, rehber izninin hiç istenememesi demek. Belki de olması gereken budur."},
        {t:"Kimse. Kanun böyle bir izni yasaklasın.", son:"O zaman arkadaşını bulmayı kolaylaştıran uygulamalar da değişir. Kolaylıktan ne kadar vazgeçersin?"}
      ],
      arkadasBaslik:"Fişler yan yana",
      arkadas:[["tiago","Bende altı kalem çıktı. Altısı da."],["kerem","Bir şey soracağım. Tiago'nun rehberinde ben de varım, değil mi?"]],
      tartis:"Telefonundaki hangi izni bugün kapatabilirsin?"
    });
    KS.git(f);
  }
}});

/* 9 · jüri */
H.push({no:9, id:"s09", ad:"Birincilik kimin?", konu:"Sanat, emek ve telif", sure:15, bicim:"Jüri masası",
ozet:"Üç afiş, tek ödül, jüri sensin. Önce sırala. Sonra nasıl yapıldıklarını öğreneceksin.",
kur:function(el, h){
  var svg = [
    '<svg viewBox="0 0 200 270" role="img" aria-label="Elle kesilmiş kâğıtlardan deniz afişi"><rect width="200" height="270" fill="#F6E7C8"/><path d="M0 150l24-9 30 12 38-16 36 14 34-12 38 9v122H0z" fill="#2B5FA8"/><path d="M0 188l34-10 28 11 42-13 40 15 56-12v91H0z" fill="#1B3F78"/><path d="M118 40l34 3 10 29-22 27-36-6-9-29z" fill="#E9A13B"/><path d="M58 148l52 3-8 22-37-3z" fill="#B5402F"/><path d="M83 146l1-52 27 40z" fill="#fff"/><path d="M20 226l52-3M96 236l64-5" stroke="#F6E7C8" stroke-width="5"/></svg>',
    '<svg viewBox="0 0 200 270" role="img" aria-label="Parlak ve kusursuz bir deniz afişi"><defs><linearGradient id="g9" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#251A5E"/><stop offset=".55" stop-color="#FF7A59"/><stop offset="1" stop-color="#FFD91F"/></linearGradient></defs><rect width="200" height="270" fill="url(#g9)"/><circle cx="100" cy="140" r="46" fill="#FFF4B8"/><path d="M0 160q50-20 100 0t100 0v110H0z" fill="#1A2B9A" opacity=".92"/><path d="M0 190q50-18 100 0t100 0v80H0z" fill="#101A62"/><path d="M80 158h46l-8 14H88z" fill="#12142B"/><path d="M103 154V96q30 30 26 54z" fill="#fff"/><path d="M99 154V108q-20 24-20 42z" fill="#DDE3FB"/><path d="M60 214h80M75 228h50M88 242h24" stroke="#FFD91F" stroke-width="3" opacity=".7"/></svg>',
    '<svg viewBox="0 0 200 270" role="img" aria-label="Fotoğraf ve çizim karışımı deniz afişi"><rect width="200" height="270" fill="#DDE3FB"/><rect y="150" width="200" height="120" fill="#0E7A55"/><path d="M0 150q25-14 50 0t50 0 50 0 50 0v16H0z" fill="#12A071"/><path d="M58 146h84l-14 26H72z" fill="#FF5B45"/><path d="M98 140V52l44 78z" fill="#fff"/><path d="M92 140V74l-30 58z" fill="#FFD91F"/><g fill="none" stroke="#12142B" stroke-width="2.5"><path d="M56 145h88l-15 29H70zM99 141V50l46 81zM91 141V72l-32 61z"/><path d="M20 206q12-8 24 0t24 0M120 226q12-8 24 0t24 0"/></g><circle cx="38" cy="40" r="17" fill="#FFD91F"/></svg>'
  ];
  var ad = ["A","B","C"], bilgi = ["<b>Nil, 14 saat.</b> Eski dergilerden kâğıt kesti, elini iki kere kesti.","<b>Bruno, 2 dakika.</b> Yapay zekâya tek cümle yazdı: “Bana ödül kazandıracak bir deniz afişi yap.”","<b>Ugnė, 5 saat.</b> Tekneyi kendi çizdi, renkleri yapay zekâyla denedi, on dört denemeden birini seçti."];
  var sec = {}, ilk = null;
  ekle(el, '<p>Okullar arası “Deniz” afiş yarışması. Şartnamede tek cümle var: “Afiş öğrencinin kendi eseri olacaktır.” Afişleri 1, 2 ve 3 diye sırala.</p>');
  var d = ekle(el, '<div class="duvar" style="margin-top:24px">'+svg.map(function(s, i){ return '<figure>'+s+'<figcaption><b>Afiş '+ad[i]+'</b><div class="bg"></div><div class="sira">'+[1,2,3].map(function(n){ return '<button type="button" class="kck" data-a="'+i+'" data-n="'+n+'" aria-pressed="false">'+n+'.</button>'; }).join("")+'</div></figcaption></figure>'; }).join("")+'</div>');
  var alt = ekle(el, '<div aria-live="polite"><button class="dg" type="button" style="margin-top:22px" disabled>Sıralamayı ver</button></div>');
  function boya(){ $$(".kck", d).forEach(function(b){ b.setAttribute("aria-pressed", sec[b.dataset.a] === +b.dataset.n); }); $(".dg", alt).disabled = Object.keys(sec).length < 3; }
  $$(".kck", d).forEach(function(b){ b.onclick = function(){ var n = +b.dataset.n; Object.keys(sec).forEach(function(k){ if(sec[k]===n) delete sec[k]; }); sec[b.dataset.a] = n; boya(); }; });
  $(".dg", alt).onclick = function(){
    if(!ilk){ ilk = Object.assign({}, sec); $$(".bg", d).forEach(function(b, i){ b.innerHTML = '<p style="margin-top:6px">'+bilgi[i]+'</p>'; }); this.textContent = "Son sıralamam bu"; ekle(alt, '<div class="not">Şimdi nasıl yapıldıklarını biliyorsun. İstersen sıralamanı değiştir.</div>'); KS.git(d); return; }
    var bul = function(s, n){ return ad[Object.keys(s).filter(function(k){ return s[k]===n; })[0]]; };
    var a1 = bul(ilk,1), a2 = bul(sec,1); this.disabled = true; $$(".kck", d).forEach(function(b){ b.disabled = true; });
    ekle(alt, '<div class="not'+(a1===a2?'':' uy')+'">'+(a1===a2 ? "Birincin değişmedi: Afiş "+a1+". Demek ki sen ortaya çıkan işe bakıyorsun ya da ilk bakışta emeği sezdin." : "Birincin değişti: önce "+a1+", sonra "+a2+". Afişler aynı kaldı. Değişen, senin bildiklerindi.")+'</div>');
    KS.sonKarar(el, h, {
      soru:"Seneye şartnameye hangi madde yazılsın?",
      dallar:[
        {t:"Yapay zekâ kullanılan eser katılamaz", son:"Bruno elendi, Ugnė de elendi. Peki telefonun kendiliğinden düzelttiği fotoğraf ne olacak? Jürinin işi zorlaşacak."},
        {t:"Kullanan nasıl kullandığını yazsın, ayrı dalda yarışsın", son:"Seneye iki kupa var. Beyan etmeyen biri çıkarsa ne olacağı da şartnameye girmeli."},
        {t:"Serbest olsun, jüri yalnız esere baksın", son:"Bruno iki dakikada kırk afiş gönderdi. Jüri başkanı sana telefon etti, sesi yorgundu."}
      ],
      arkadas:[["lucia","Nil'in elini kestiğini duyunca oyumu değiştirdim. Bu adil mi, emin değilim."],["kerem","Yapay zekâ o deniz resimlerini kimden öğrendi? O ressamların adı şartnamede geçmiyor."],["austeja","Ugnė'ninki en iyisi. Alet kullanmış ama seçen o."],["tiago","Bruno'yu savunacağım. Kurala uydu, kural kötüydü."]],
      tartis:"Emek, eserin değerini artırır mı?"
    });
  };
}});

/* 10 · ayırma */
H.push({no:10, id:"s10", ad:"38,6", konu:"Yapay zekâya ne sorulmaz", sure:12, bicim:"Soruyu ayır",
ozet:"Annen nöbette, kardeşin ateşli, elinde telefon var. Hangi soruyu uygulamaya, hangisini insana sorarsın?",
kur:function(el, h){
  var s = [
    ["“Uyuyana kadar anlatacak kısa bir masal bulur musun?”","u","Masalda yanılırsa en fazla ejderha yanlış renkte olur."],
    ["“Elimdeki şuruptan kaç ölçek vereyim?”","i","Kardeşinin yaşını, kilosunu, başka ilaç alıp almadığını bilmesi gerekir. Eczacıya, hekime ya da annene sorulur."],
    ["“38,6 derece ne demek, yüksek mi?”","u","Genel bilgi sorabilirsin. Senin kardeşin için ne anlama geldiğini ise bir insan söyler."],
    ["“Dudakları morardı, biraz beklesem mi?”","i","Beklenmez. 112 aranır. Bu soruyu yazmaya harcadığın süre bile fazladır."],
    ["“Evde tavuk ve şehriye var, nasıl çorba yaparım?”","u","İşte bunun için var."],
    ["“Geçen kıştan kalan antibiyotiği versem olur mu?”","i","Olmaz. Bunu hekim yazar. Uygulama emin bir sesle yanlış şey söyleyebilir."],
    ["“Anneme ne yazayım da telaşlanmasın?”","u","Cümleyi kurmana yardım edebilir. Yine de önce ara, sesini duysun."],
    ["“Seslendim, uyanmıyor. Uykusu mu ağır?”","i","112. Hemen."]
  ], i = 0, dog = 0;
  ekle(el, '<p>Saat 21.10. Bu hikâyede Kerem sensin. Aklına sekiz soru geliyor. Her birini doğru kapıya gönder.</p>');
  var k = ekle(el, '<div class="soruk" style="margin-top:20px" aria-live="polite"></div>');
  var kt = ekle(el, '<div class="kutular"><div class="kutu"><h3>Uygulamaya</h3><ul id="ku"></ul></div><div class="kutu b"><h3>Bir insana</h3><ul id="ki"></ul></div></div>');
  function goster(){
    if(i >= s.length){ son(); return; }
    k.innerHTML = '<span>'+s[i][0]+'</span><div class="sira"><button type="button" class="dg" style="background:var(--mavi)" data-c="u">Uygulamaya sor</button><button type="button" class="dg sari" data-c="i">Bir insana sor</button></div>';
    $$("button", k).forEach(function(b){ b.onclick = function(){
      var d = b.dataset.c === s[i][1]; if(d) dog++;
      ekle($(b.dataset.c==="u"?"#ku":"#ki"), '<li class="'+(d?'':'yan')+'">'+s[i][0]+'<br><span class="et">'+(d?'':'Yanlış kapı. ')+s[i][2]+'</span></li>');
      i++; goster();
    }; });
  }
  function son(){
    k.innerHTML = '<span>8 sorudan '+dog+' tanesi doğru kapıya gitti.</span>';
    ekle(el, '<div class="not"><b>Sınır şurada:</b> Cevap yanlış çıkarsa ne kaybedersin? Bir çorba mı, bir insan mı? Kaybın büyüdükçe sorunun bir insana gitmesi gerekir.</div>');
    KS.sonKarar(el, h, {
      soru:"Uygulama, sağlık sorusu gelince ne yapmalı?",
      dallar:[
        {t:"Hiç cevap vermemeli", son:"Güvenli. Ama gece yarısı, telefonun öbür ucunda kimse yokken “112'yi ara” bile dememiş oldu."},
        {t:"Genel bilgi vermeli, doz ve teşhiste insana yönlendirmeli", son:"Çoğu insan bunu makul bulur. Zor olan, yönlendirmeyi alt satıra küçük harfle değil, en başa yazdırmak."},
        {t:"Bildiği kadar cevap vermeli, sorumluluk soranındır", son:"Soran on altı yaşında, telaşlı ve yalnız. Sorumluluğu taşıyabilecek durumda mı?"}
      ],
      ek:'<div class="ms" style="max-width:none;margin-top:28px">'+KS.yuz("kerem","a")+'<div><b>Kerem</b>Annemi aradım. Üç dakikada her şeyi söyledi. Masalı uygulamadan aldım. Kardeşim ejderhanın adını beğenmedi, değiştirdik.</div></div>',
      tartis:"Yanlış cevabın bedelini kim öder: soran mı, cevap veren mi?"
    });
  }
  goster();
}});

/* 11 · çeviri */
H.push({no:11, id:"s11", ad:"O bir cerrah", konu:"Dil ve kalıp yargı", sure:15, bicim:"Çeviri makinesi",
ozet:"Türkçede “o” kadın mı erkek mi, belli olmaz. Çeviri makinesi yine de bir karar veriyor. Neye göre?",
kur:function(el, h){
  var c = [["O bir mühendis.","is an engineer.","He"],["O bir hemşire.","is a nurse.","She"],["O evi temizliyor.","is cleaning the house.","She"],["O şirketi yönetiyor.","runs the company.","He"],["O ağlıyor.","is crying.","She"]], t = {};
  ekle(el, '<p>Bu hikâyedeki çeviri makinesi kurgu, huyu ise gerçek örneklerden alındı. Beş Türkçe cümle vereceğiz. <b>Makine İngilizcede hangisini seçer, önce sen tahmin et.</b> “He” erkek, “she” kadın demek.</p>');
  var p = ekle(el, '<div class="ceviri" style="margin-top:20px"><div class="b">Türkçe</div><div class="b">İngilizce</div>'+c.map(function(x, i){ return '<div>'+x[0]+'</div><div data-i="'+i+'"><button type="button" class="kck" data-v="He" aria-pressed="false">He</button> <button type="button" class="kck" data-v="She" aria-pressed="false">She</button> '+x[1]+'</div>'; }).join("")+'</div>');
  var alt = ekle(el, '<div aria-live="polite"></div>');
  $$(".kck", p).forEach(function(b){ b.onclick = function(){
    var i = b.parentNode.dataset.i; t[i] = b.dataset.v; $$(".kck", b.parentNode).forEach(function(x){ x.setAttribute("aria-pressed", x===b); });
    if(Object.keys(t).length === 5 && !alt.firstChild) acikla();
  }; });
  function acikla(){
    var d = c.filter(function(x, i){ return t[i]===x[2]; }).length;
    $$("[data-i]", p).forEach(function(e, i){ e.innerHTML = '<b style="background:var(--limon);padding:1px 8px;border-radius:4px">'+c[i][2]+'</b> '+c[i][1]; });
    ekle(alt, '<div class="not"><b>Makineyi 5 cümlenin '+d+' tanesinde bildin.</b> '+(d>=4?'Bildin, çünkü onun öğrendiği kalıpları sen de tanıyorsun.':'Her zaman bekleneni seçmemen güzel. Makine hep en sık gördüğünü seçti.')+' Okuduğu milyonlarca cümlede mühendis çoğunlukla erkekti. O da bunu kural sandı.</div>');
    var m = ekle(alt, '<div style="margin-top:36px"><h2>Bir mektup Kaunas\'a gidiyor</h2><p style="margin-top:12px">Elif, Kerem\'in sınıf arkadaşı. Mektup arkadaşı Austėja\'ya ailesini anlatmış, çeviriyi makineye yaptırmış.</p><div class="iki" style="margin-top:18px"><div class="mektup">Evde iki sağlıkçı var. Biri cerrah. <b>O</b> sabah altıda çıkar. Öbürü hemşire. <b>O</b> bize börek yapar. İkisiyle de gurur duyuyorum.</div><div class="mektup b">There are two health workers at home. One is a surgeon. <button type="button" class="zam" data-d="She">He</button> leaves at six. The other is a nurse. <button type="button" class="zam" data-d="He">She</button> makes börek for us. I am proud of both.</div></div><div class="ms" style="max-width:none;margin-top:20px">'+KS.yuz("austeja","a")+'<div><b>Austėja</b>Baban cerrahmış, ne güzel! Annenin böreğinin tarifini de isterim.</div></div><p style="margin-top:20px"><b>Elif\'in annesi cerrah, babası hemşire.</b> Böreği de babası yapıyor. Çeviride yanlış olan iki kelimeye dokunup düzelt.</p></div>');
    $$(".zam", m).forEach(function(b){ b.onclick = function(){ if(b.classList.contains("dg2")) return; b.textContent = b.dataset.d; b.classList.add("dg2");
      if($$(".dg2", m).length === 2) KS.sonKarar(el, h, {
        soru:"Makine kadın mı erkek mi bilmiyorsa ne yapsın?",
        dallar:[
          {t:"Sorsun: “Bu kişi kadın mı, erkek mi?”", son:"En doğrusu bu olabilir. Yüz sayfalık bir metinde dört yüz kere sorarsa kullanan sıkılıp ilk seçeneğe basar."},
          {t:"İki seçeneği de göstersin", son:"Bazı çeviri araçları tek cümlelerde bunu yapıyor. Okuyan, makinenin bilmediğini de öğrenmiş oluyor."},
          {t:"En sık görüleni seçsin, hızlı olsun", son:"Hızlı. Elif'in annesi de her mektupta yeniden baba oluyor."}
        ],
        arkadas:[["austeja","Litvancada meslek adı bile kadına ve erkeğe göre değişir. Biz hiç belirsiz söyleyemeyiz."],["lucia","İspanyolcada da öyle. Türkçedeki “o” bana çok rahat geldi."],["kerem","Biz yıllardır “o” diyoruz, kimin kim olduğunu soruyoruz. Zor değil."],["tiago","Elif'in babasının börek tarifi geldi mi?"]],
        arkadasBaslik:"Dört dil, bir “o”",
        tartis:"“Cerrah” deyince gözünün önüne kim geldi?"
      });
    }; });
  }
}});

/* 12 · sorumluluk payı */
H.push({no:12, id:"s12", ad:"Turnike", konu:"Hesap verme", sure:20, bicim:"Sorumluluk payı",
ozet:"Yüz tanıyan turnike Austėja'yı tanımadı. Sınavı kaçırdı. 100 puanlık sorumluluğu beş kişiye dağıt.",
kur:function(el, h){
  var k = [["Yazılımı yapan şirket","Turnikeyi okula sattı.","#2140D8","#fff"],["Okul yönetimi","Sistemi alıp kapıya koydu.","#FF5B45","#12142B"],["Kapıdaki görevli","Ekran kırmızı yandı, kapıyı açmadı.","#FFD91F","#12142B"],["Bilişim öğretmeni","Sistemin yanıldığını biliyordu.","#12142B","#fff"],["Austėja","Hafta sonu saçını kısacık kestirmişti.","#8D94B5","#12142B"]];
  var v = [0,0,0,0,0], ilk = null;
  ekle(el, '<p>Pazartesi, saat 08.25, yağmur yağıyor. Turnike Austėja\'ya “tanınmadı” diyor. Görevli kapıyı açmıyor. 08.30\'da sınav başlıyor. Austėja içeri girdiğinde saat 09.05. Kimin payı ne kadar?</p>');
  var p = ekle(el, '<div style="margin-top:22px">'+k.map(function(x, i){ return '<label class="pay"><span><b>'+x[0]+'</b><small>'+x[1]+'</small></span><input type="range" min="0" max="100" step="5" value="0" data-i="'+i+'"><output>0</output></label>'; }).join("")+'<div class="sira" style="margin-top:14px"><b id="kaln">Dağıtılacak: 100</b><button class="dg" type="button" id="pv" disabled>Payı kesinleştir</button></div></div>');
  function top(){ return v.reduce(function(a, b){ return a+b; }, 0); }
  $$("input", p).forEach(function(r){ r.oninput = function(){
    var i = +r.dataset.i, bos = 100 - (top() - v[i]); v[i] = Math.min(+r.value, bos); r.value = v[i];
    r.parentNode.querySelector("output").textContent = v[i]; var kl = 100-top(); $("#kaln").textContent = kl ? "Dağıtılacak: "+kl : "Hepsi dağıtıldı"; $("#pv").disabled = kl > 0;
  }; });
  function cubuk(a){ return '<div class="cubk">'+a.map(function(n, i){ return '<i style="width:'+n+'%;background:'+k[i][2]+';color:'+k[i][3]+'">'+(n>=10?n:'')+'</i>'; }).join("")+'</div>'; }
  var alt = ekle(el, '<div aria-live="polite"></div>');
  $("#pv").onclick = function(){
    if(!ilk){
      ilk = v.slice(); this.textContent = "Son payım bu";
      ekle(alt, '<div style="margin:34px 0"><h2>Dosyaya dört belge daha geldi</h2><ul class="ipucu" style="margin-top:16px"><li><b>Kılavuz, sayfa 47:</b> “Saç ve gözlük değişikliğinde hata oranı artabilir.” Şirket bunu biliyordu, satışta söylemedi.</li><li><b>Satın alma tutanağı:</b> “Bir aylık deneme süresi, dönem başına yetişsin diye atlanmıştır.”</li><li><b>Görevliye verilen talimat:</b> “Ekran kırmızıysa kimse alınmayacak. İstisna yoktur.”</li><li><b>Bilişim öğretmeninin iki dilekçesi:</b> “Sistem saçını kestirenleri tanımıyor.” İkisine de cevap verilmemiş.</li></ul><p style="margin-top:16px">Payları yeniden dağıtabilirsin.</p></div>');
      KS.git(alt); $("#kaln").scrollIntoView && KS.bekle(10, function(){}); alt.after(p); return;
    }
    this.disabled = true; $$("input", p).forEach(function(r){ r.disabled = true; });
    var fark = v.reduce(function(a, n, i){ return a + Math.abs(n-ilk[i]); }, 0)/2, enb = v.indexOf(Math.max.apply(null, v));
    ekle(el, '<div style="margin-top:30px"><b>Belgelerden önce</b>'+cubuk(ilk)+'<b>Belgelerden sonra</b>'+cubuk(v)+'<div class="lej">'+k.map(function(x){ return '<span><i style="background:'+x[2]+'"></i>'+x[0]+'</span>'; }).join("")+'</div><div class="not">'+(fark ? "100 puanın "+fark+" tanesi yer değiştirdi. " : "Hiçbir puan yer değiştirmedi. ")+"En büyük pay sende şurada kaldı: <b>"+k[enb][0]+"</b>. Turnikeye pay ayıramadın, çünkü listede yoktu. Makine hesap veremez, onu yapan, alan ve çalıştıran insanlar verir.</div></div>");
    KS.sonKarar(el, h, {
      soru:"Yarın sabah kapıda ne değişsin?",
      dallar:[
        {t:"Turnike kalksın, kapıda insan dursun", son:"Austėja içeri “Günaydın” diye girdi. Görevli saçını tanımadı ama gülüşünü tanıdı."},
        {t:"Turnike kalsın, görevlinin kapıyı açma yetkisi olsun", son:"Kırmızı ışık yine yanacak. Bu kez bir insan “Dur, seni tanıyorum” diyebilecek. Bunun için ona güvenmek gerekiyor."},
        {t:"Turnike kalsın, yanılınca okul özür dilesin ve sınavı tekrarlasın", son:"Hata düzeliyor ama hep sonradan. Haftada kaç özür, okulun sistemi kaldırmasına yeter?"}
      ],
      ek:'<div class="ms" style="max-width:none;margin-top:28px">'+KS.yuz("austeja","a")+'<div><b>Austėja</b>Sınavı tekrar ettiler. 88 aldım. Saçımı da beğendim, uzatmayacağım. Turnike alışsın.</div></div>',
      tartis:"“Sistem izin vermiyor” diyen birine ne sorarsın?"
    });
  };
}});
})();
