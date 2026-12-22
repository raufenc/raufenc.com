/* Hikâye 1–6. Her hikâyenin biçimi ayrıdır: sohbet, arama, akış, puan makinesi, on dört gece, kaynak masası */
(function(){
"use strict";
var $ = KS.$, $$ = KS.$$, ekle = KS.ekle, H = KS.H;

/* 1 · grup sohbeti */
H.push({no:1, id:"s01", ad:"Ödevi kim yazdı?", konu:"Emek ve dürüstlük", sure:12, bicim:"Grup sohbeti",
ozet:"Kerem ödevi kendi yazdı. Yapay zekâ yalnız “düzeltti”. Öğretmeni şimdi ona tek bir soru soruyor.",
kur:function(el, h){
  var k = ekle(el, '<div class="sohbet" aria-live="polite"><div class="gb">Dört Okul · Lucía, Tiago, Austėja, Kerem ve sen<br>Beklemek istemezsen sohbete dokun.</div></div>');
  var devam = function(sec){
    var yol = {
      a:[["sen","“Evet, ben yazdım” de."],["kerem","Dedim."],["kerem","Bir cümleyi gösterdi. “Tezahür etmek ne demek?” diye sordu."],["tiago","Ne demekmiş?"],["kerem","Bilmiyorum Tiago. Sorun da o zaten."]],
      b:[["sen","“Fikirler benim, cümleleri yapay zekâ düzeltti” de."],["kerem","Dedim. Kalbim hâlâ çarpıyor."],["kerem","“Peki eski hâli duruyor mu?” dedi. Gösterdim. Eski hâlini daha çok sevdi."],["lucia","Yazım hatalarıyla mı?"],["kerem","Yazım hatalarıyla."]],
      c:[["sen","Şimdilik bir şey deme, üstelerse konuşursun."],["kerem","Sustum. O da sustu."],["kerem","Sonra “Yarın sınıfta bu ödevi sen anlatır mısın?” dedi."],["austeja","Ay."],["kerem","Bu gece kendi ödevimi ezberliyorum. Böyle bir cümle kuracağım aklıma gelmezdi."]]
    }[sec];
    KS.sohbet(k, yol.concat([["lucia","Bizim okulda yazım denetimi serbest. Ama biri paragrafını baştan yazdırınca kıyamet kopuyor."],["austeja","Bizde sormak yeterli. Yanına “şurada yardım aldım” diye yazıyorsun."],["tiago","Bizde kural yok. Herkes herkesten şüpheleniyor."],["kerem","O zaman çizgi nerede?"]]), function(){
      KS.sonKarar(el, h, {
        soru:"Yapay zekâ hangisini yapınca ödev artık senin olmaz?",
        dallar:[
          {t:"Yazım ve noktalamayı düzeltince", son:"En sıkı çizgi seninki. Bu çizgide sözlük ve yazım denetimi de tartışmaya girer. Sınıfın buna ne kadar uyabilir?"},
          {t:"Cümleleri baştan kurunca", son:"Kerem'in ödevi senin çizgine göre çizginin öbür tarafında kaldı. Fikir onundu ama sesi değişmişti."},
          {t:"Fikri ve planı o verince", son:"Sana göre asıl emek düşünmekte. O zaman Kerem'in ödevi hâlâ onun. Öğretmeni sence buna katılır mı?"},
          {t:"Ne yaparsa yapsın, söylersem benimdir", son:"Sen çizgiyi yardıma değil, saklamaya çektin. Bu kuralın işlemesi için söyleyenin ceza görmemesi gerekir."}
        ],
        arkadas:[["lucia","Ben cümlede dururum. Cümlemi değiştirirsen beni değiştirirsin."],["tiago","Kural yoksa çizgi de yok. Önce sınıfça yazalım."],["austeja","Söylemek yeter. Saklıyorsan zaten cevabı biliyorsun."],["kerem","“Tezahür” kelimesinin anlamına baktım. Artık biliyorum. Ama ödevi yazarken bilmiyordum."]],
        tartis:"Kendi ödevinde anlamını bilmediğin bir kelime varsa o ödevi sana kim yazmıştır?"
      });
    });
  };
  KS.sohbet(k, [["kerem","Arkadaşlar acil."],["kerem","Kompozisyonu ben yazdım. Gerçekten. İki akşam uğraştım."],["tiago","Aferin?"],["kerem","Sonra yapay zekâya “yalnız düzelt” dedim."],["kerem","Düzeltti. Çok güzel düzeltti."],["austeja","Ne kadar güzel?"],["kerem","İçinden bir cümle: “Göç, insanın kendini yeniden inşa etme arzusunun tezahürüdür.”"],["lucia","Sen böyle konuşmuyorsun."],["kerem","Ben “insan bazen gitmek ister” yazmıştım."],["tiago","Seninki daha iyiymiş."],["kerem","Öğretmen beni çağırdı. Tek soru sordu: “Bunu sen mi yazdın?” Kapının önündeyim. NE DİYEYİM?"]], function(){
    var a = ekle(k, '<div class="anket yeni"><h3>Kerem ne desin?</h3><button type="button" data-s="a">“Evet, ben yazdım.”</button><button type="button" data-s="b">“Fikirler benim, cümleleri yapay zekâ düzeltti.”</button><button type="button" data-s="c">Hiçbir şey demesin, üstelerse konuşur.</button></div>');
    $$("button", a).forEach(function(b){ b.onclick = function(){ $$("button", a).forEach(function(x){ x.disabled = true; x.setAttribute("aria-pressed", x===b); }); devam(b.dataset.s); }; });
  });
}});

/* 2 · gelen arama */
H.push({no:2, id:"s02", ad:"Ablamın sesi", konu:"Ses taklidi ve dolandırıcılık", sure:10, bicim:"Gelen arama",
ozet:"Telefondaki ses Tiago'nun ablası. Ağlıyor, acele ediyor, para istiyor. Ablası ise şu an uçakta.",
kur:function(el, h){
  var tur = 0, sn = 0, bulunan = {}, bitti = false;
  var c = ekle(el, '<div class="cagri"><div class="kim">Bilinmeyen numara</div><div class="sr">arıyor…</div><div class="dalga">'+Array(17).join('<i></i>')+'</div><div class="alty">Saat 19.40. Evde yalnızsın. Bu hikâyede Tiago sensin.</div><div class="dgl"><button type="button" class="ye">Aç</button></div></div>');
  $$(".dalga i", c).forEach(function(i, n){ i.style.animationDelay = (n*0.07)+"s"; });
  var ip = ekle(el, '<ul class="ipucu" aria-live="polite"></ul>');
  var say = function(){ $(".sr", c).textContent = "0"+Math.floor(sn/60)+":"+("0"+sn%60).slice(-2); };
  var de = function(s){ $(".alty", c).textContent = s; };
  var sorular = {
    nerede:{t:"Neredesin?", c:"“Yoldayım, durakta… Tiago bunun sırası değil. Lütfen acele et, otobüs kalkıyor.”", i:"Yer sorusunu geçiştirdi. Uçakta olması gereken biri otobüs durağında."},
    anne:{t:"Annemi arayayım mı?", c:"“HAYIR! Anneme sakın söyleme. Kalbi dayanmaz. Bu aramızda kalsın.”", i:"Seni yalnız bırakmak istiyor. Dolandırıcının ilk işi yanındaki insanı uzaklaştırmaktır."},
    ozel:{t:"Bana küçükken ne derdin?", c:"“…Tiago, oyun mu oynuyoruz? Ağlıyorum burada!”", i:"Yalnız ablanın bileceği şeyi bilemedi. Ses kopyalanabilir, ortak hatıra kopyalanamaz."}
  };
  function secenekler(){
    var g = $(".dgl", c); g.innerHTML = "";
    Object.keys(sorular).forEach(function(k){ if(bulunan[k]) return;
      var b = ekle(g, '<button type="button">'+sorular[k].t+'</button>');
      b.onclick = function(){ bulunan[k] = 1; tur++; de(sorular[k].c); ekle(ip, '<li>'+sorular[k].i+'</li>'); secenekler(); };
    });
    ekle(g, '<button type="button" class="ye">Kapat, ablamın kendi numarasını ara</button>').onclick = function(){ son("kapat"); };
    ekle(g, '<button type="button" class="kir">80 avroyu gönder</button>').onclick = function(){ son("para"); };
  }
  function son(y){
    if(bitti) return; bitti = true; c.classList.remove("acik");
    $(".sr", c).textContent = "Arama bitti"; $(".dgl", c).innerHTML = "";
    de(y==="kapat" ? "Ablanın kendi numarası kapalı, çünkü uçakta. İki saat sonra mesaj geliyor: “İndim! Hava çok güzel. Beni mi aradın?”" : "Para gitti. İki saat sonra ablandan mesaj geliyor: “İndim! Hava çok güzel. Sen nasılsın?”");
    ekle(el, '<div class="not uy" style="margin-top:22px"><b>Ses nereden çıktı?</b> Ablan geçen ay herkese açık bir video paylaşmıştı. Doğum günü pastası, on saniyelik bir teşekkür. Biri o sesi bir uygulamaya verdi, uygulama da ona istediği cümleyi söyletti.'+(tur ? '' : ' Sen hiç soru sormadan karar verdin. Hikâyeyi baştan açıp üç soruyu da deneyebilirsin.')+'</div>');
    KS.sonKarar(el, h, {
      soru:"Böyle bir olay bir daha olmasın diye yük en çok kimin omzunda?",
      dallar:[
        {t:"Ses kopyalayan uygulamanın", alt:"Sesin sahibinden izin almadan çalışmasın.", son:"Uygulama izin isteseydi bu arama hiç olmazdı. Peki izin veren kişinin gerçekten sesin sahibi olduğunu uygulama nereden bilecek?"},
        {t:"Sesini paylaşanın", alt:"Herkese açık video koymasın.", son:"O zaman doğum günü pastası suç aleti oluyor. Ablan ne yanlış yaptı? Yine de hesabını kapatmak bugün yapabileceğin bir şey."},
        {t:"Ailenin", alt:"Evde bir parola belirlensin.", son:"Bu akşam yemekte belirleyebilirsiniz. Bedava ve işe yarıyor. Ama yalnız yaşayan, bunu hiç duymamış birine kim söyleyecek?"}
      ],
      arkadasBaslik:"Grupta herkes ailesiyle bir parola belirledi",
      arkadas:[["tiago","Bizimki ablamın bana taktığı ad. Hayır, yazmayacağım."],["austeja","Dedeme anlattım. “Ben zaten telefonda para istemeyeni açmam” dedi. Tersinden anlamış."],["lucia","Annem parolayı üç günde unuttu. Yenisini buzdolabına yazmadık tabii."],["kerem","Babam önce güldü. Sonra hiç konuşmadan oturduk, ciddi ciddi seçtik."]],
      tartis:"Sesine artık güvenemediğin birine telefonda nasıl güvenirsin?"
    });
  }
  $(".ye", c).onclick = function(){
    c.classList.add("acik"); $(".kim", c).textContent = "Ablanın sesi";
    de("“Tiago, benim! Telefonum kırıldı, birinin telefonundan arıyorum. Cüzdanım da yok. Hemen 80 avro göndermen lazım, sana numara vereceğim. Çabuk ne olur!”");
    KS.tekrar(1000, function(){ if(!bitti){ sn++; say(); } }); say(); secenekler();
  };
}});

/* 3 · yayılan gönderi */
H.push({no:3, id:"s03", ad:"Kesik fotoğraf", konu:"Sahte görüntü ve zorbalık", sure:12, bicim:"Yayılan gönderi",
ozet:"Kerem müzede heykele tırmanmış görünüyor. O gün müzede değildi. Sayaç sen bakarken de işliyor.",
kur:function(el, h){
  var n = 3, hiz = 1, durdu = false, yapilan = [];
  var g = ekle(el, '<div class="gonderi"><div class="ub"><b>10-B dedikodu</b><br><span class="et">2 dakika önce</span></div>'+
   '<svg viewBox="0 0 560 330" role="img" aria-label="Müzede heykelin omzuna oturmuş bir çocuk"><rect width="560" height="330" fill="#DDE3FB"/><rect y="270" width="560" height="60" fill="#AFBAEA"/><rect x="60" y="30" width="110" height="140" fill="#fff"/><rect x="72" y="42" width="86" height="116" fill="#FFD91F"/><rect x="400" y="50" width="100" height="120" fill="#fff"/><rect x="412" y="62" width="76" height="96" fill="#2140D8"/><rect x="215" y="235" width="140" height="50" fill="#5A5F7D"/><path d="M235 235c0-60 0-90 50-100 50 10 50 40 50 100z" fill="#8D94B5"/><circle cx="285" cy="112" r="26" fill="#8D94B5"/><path d="M300 78l44-6 10 60-22 4-4-34-26 4z" fill="#12142B"/><path d="M296 36h50v52h-50z" fill="#FF5B45" transform="rotate(-5 321 62)"/><circle cx="322" cy="22" r="19" fill="#C98E62"/><path d="M302 20c0-26 40-26 40 0-8-8-32-8-40 0z" fill="#12142B"/><path d="M290 2l66-4 6 98-76 2z" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="5 4"/></svg>'+
   '<div class="ab"><p><b>Kerem müzede heykele oturmuş, okul rezil oldu.</b></p><div class="sayac">3</div><div class="et">kişi gördü</div><div class="sira"><button class="kck" data-a="gul">Gül, geç</button><button class="kck" data-a="yolla">Bir arkadaşına yolla</button><button class="kck" data-a="yaz">Kerem\'e yaz</button><button class="kck" data-a="sikayet">Şikâyet et</button></div></div></div>');
  var not = ekle(el, '<div aria-live="polite"></div>');
  KS.tekrar(260, function(){ if(durdu) return; n += Math.max(1, Math.round(hiz * (1 + n/260) * 4)); $(".sayac", g).textContent = n.toLocaleString("tr-TR"); if(n > 2600){ bitir(); } });
  function bitir(){
    if(durdu) return; durdu = true;
    $$(".kck", g).forEach(function(b){ b.disabled = true; });
    ekle(not, '<ul class="zaman"><li><b>14.02</b>Fotoğraf Kerem\'in tatil resminden kesildi, bir müze fotoğrafına yapıştırıldı. Uygulamada bir dakika sürdü.</li><li><b>14.05</b>“10-B dedikodu” hesabında yayımlandı.</li><li><b>14.09</b>'+n.toLocaleString("tr-TR")+' kişi gördü.'+(yapilan.indexOf("yolla")>-1?' Biri de senin yolladığın arkadaşın.':'')+'</li><li><b>15.30</b>Hesap gönderiyi sildi. Ekran görüntüleri kaldı.</li><li><b>Ertesi sabah</b>Müdür yardımcısı Kerem\'i odasına çağırdı.</li><li><b>Öğle arası</b>Bunu yapan ortaya çıktı: Kerem\'in altı yıllık arkadaşı Emre. “Şakaydı” dedi.</li></ul>');
    KS.sonKarar(el, h, {
      soru:"Emre ne yapsın?",
      dallar:[
        {t:"Silsin, Kerem'den özel olarak özür dilesin", alt:"Büyütmeyelim.", son:"Aralarındaki mesele kapanabilir. Ama gönderiyi gören "+n.toLocaleString("tr-TR")+" kişi özrü hiç duymayacak."},
        {t:"Aynı hesaptan “bu sahteydi, ben yaptım” diye yazsın", alt:"Yalan nerede yayıldıysa düzeltme de orada yayılsın.", son:"Düzeltme genelde yalan kadar hızlı yayılmaz. Yine de Kerem'in elinde gösterebileceği bir şey olur."},
        {t:"Okul devreye girsin", alt:"Bu bir şaka değil, kayda geçsin.", son:"Kerem'in adı resmen temizlenir. Emre için de ağır bir gün olur. Altı yıllık arkadaşlık bunu kaldırır mı?"}
      ],
      ek:'<div class="ms" style="max-width:none;margin-top:28px">'+KS.yuz("kerem","a")+'<div><b>Kerem</b>Fotoğraf silindi, tamam. Kantin sırasında biri hâlâ “heykel” diyor. Silinmeyen o.</div></div>',
      tartis:"Gülüp geçen biri bu işe ortak olur mu?"
    });
  }
  var cevap = {
    gul:"Gülme işareti bıraktın. Uygulama bunu “ilgi çekiyor” diye okudu ve gönderiyi daha çok kişiye gösterdi.",
    yolla:"Bir kişiye yolladın. O da sınıf grubuna attı.",
    yaz:"Kerem: “Ne müzesi? Ben o gün dişçideydim. Bir dakika… O tişört benim tatil fotoğrafım.”",
    sikayet:"Şikâyetin alındı. İnceleme süresi: 24 saat. Sayaç o arada işlemeye devam ediyor."
  };
  $$(".kck", g).forEach(function(b){ b.onclick = function(){
    var a = b.dataset.a; b.disabled = true; yapilan.push(a);
    if(a==="gul") hiz += 2; if(a==="yolla") hiz += 4; if(a==="sikayet") hiz = Math.max(.7, hiz*.6);
    ekle(not, '<div class="not'+(a==="yaz"?" iy":a==="sikayet"?"":" uy")+'">'+cevap[a]+'</div>');
    if(a==="yaz" || yapilan.length > 2) KS.bekle(2600, bitir);
  }; });
}});

/* 4 · puan makinesi */
H.push({no:4, id:"s04", ad:"Burs kimin?", konu:"Veride saklı haksızlık", sure:15, bicim:"Puan makinesi",
ozet:"Marta ile Rui'nin notları aynı. Makine birine 91, öbürüne 54 veriyor. Farkı bulana kadar alanları kapat.",
kur:function(el, h){
  var a = {not:1, mek:1, mah:1, uzk:1}, kapanan = false;
  ekle(el, '<p>Belediye elli öğrenciye burs verecek. Başvuru çok, zaman az. Bir yazılım, son on yılda burs alanlara bakıp “kime benziyorsa” ona puan veriyor. Senden istenen: iki dosya eşit puan alana kadar makinenin gördüğü alanları kapatmak.</p>');
  var iki = ekle(el, '<div class="iki" style="margin-top:22px"><div class="dosya b"><h3>Marta</h3><dl><dt>Not ortalaması</dt><dd>84</dd><dt>Öğretmen mektubu</dt><dd>Var</dd><dt>Mahalle</dt><dd>Yukarı Mahalle</dd><dt>Okula uzaklık</dt><dd>1 km</dd></dl><div class="puan" id="pm">91</div></div><div class="dosya"><h3>Rui</h3><dl><dt>Not ortalaması</dt><dd>84</dd><dt>Öğretmen mektubu</dt><dd>Var</dd><dt>Mahalle</dt><dd>Aşağı Mahalle</dd><dt>Okula uzaklık</dt><dd>9 km</dd></dl><div class="puan" id="pr">54</div></div></div>');
  var p = ekle(el, '<div style="margin-top:24px"><h3 style="margin-bottom:12px">Makine neleri görsün?</h3>'+[["not","Not ortalaması"],["mek","Öğretmen mektubu"],["mah","Mahalle"],["uzk","Okula uzaklık"]].map(function(x){
    return '<label class="anahtar"><input type="checkbox" checked data-k="'+x[0]+'"><span>'+x[1]+'</span></label>'; }).join("")+'<div class="bilgi" aria-live="polite"></div></div>');
  function puan(m){ return (a.not?42:0)+(a.mek?12:0)+(a.mah&&m?22:0)+(a.uzk&&m?15:0); }
  $$("input", p).forEach(function(i){ i.onchange = function(){
    a[i.dataset.k] = i.checked ? 1 : 0;
    var m = puan(1), r = puan(0), b = $(".bilgi", p);
    $("#pm").textContent = m; $("#pr").textContent = r;
    if(kapanan) return;
    if(m === r){
      if(!a.not && !a.mek){ b.innerHTML = '<div class="not">Her şeyi kapatınca herkes sıfır alıyor. Eşit ama işe yaramaz. Notu ve mektubu geri açmayı dene.</div>'; return; }
      kapanan = true;
      b.innerHTML = '<div class="not iy"><b>Buldun.</b> Mahalleyi kapatmak yetmedi, çünkü uzaklık da aynı şeyi söylüyordu: okullar hep Yukarı Mahalle\'de. Makineye “mahalleye bakma” desen bile mahalleyi başka bir bilgiden tahmin edebiliyor.<br><br>Makineye bu alışkanlığı kimse bilerek öğretmedi. Son on yılda bursu kimin aldığına baktı. Alanların çoğu Yukarı Mahalle\'dendi, çünkü burs ilanı yalnız oradaki okullara asılmıştı.</div>';
      KS.sonKarar(el, h, {
        soru:"Belediye bu makineyle ne yapsın?",
        dallar:[
          {t:"İki alanı kapatıp kullanmaya devam etsin", son:"Bugün eşitlendi. Yarın “servis kullanıyor mu?” diye yeni bir alan eklenirse aynı sorun arka kapıdan geri gelir. Birinin her yıl bakması gerekecek."},
          {t:"Makine sıralasın, son sözü insanlar söylesin", son:"Güzel duruyor. Ama kurul 91'i gören gözle dosyayı açacak. İnsan, önündeki puanın aksine karar vermekte zorlanır."},
          {t:"Hiç kullanmasın, elli dosyayı insanlar okusun", son:"Rui'yi kurtardın. Eski bursları da insanlar vermişti, unutma. Onların alışkanlığını makineden önce kim fark edecekti?"}
        ],
        arkadas:[["tiago","Bizim mahallede oturan üç kişi zaten başvurmamış. “Bize çıkmaz” demişler. Makine onları hiç görmedi bile."],["lucia","Rui'ye neden 54 aldığını kimse söylemiş mi? Bence en kötüsü bu."],["austeja","Ben makineyi sevdim. Kapatıp açınca hata göründü. İnsanın kafasında böyle düğme yok."],["kerem","O zaman düğmeler herkese açık olsun."]],
        tartis:"Sana bir puan verilse, nasıl hesaplandığını öğrenmek hakkın mı?"
      });
    } else if(!a.mah && a.uzk) b.innerHTML = '<div class="not uy">Mahalle kapalı, fark hâlâ 15 puan. Makine mahalleyi başka bir yerden mi okuyor?</div>';
    else b.innerHTML = '<div class="not">Fark: '+(m-r)+' puan.</div>';
  }; });
}});

/* 5 · on dört gece */
H.push({no:5, id:"s05", ad:"Gece 02.14", konu:"Sohbet robotuna bağlanma", sure:15, bicim:"On dört gece",
ozet:"Austėja'nın her gece konuştuğu biri var. Hiç yorulmuyor, hiç kırılmıyor, hiç “uyu artık” demiyor.",
kur:function(el, h){
  var ark = [23,21,22,18,15,14,11,9,8,6,5,4,2,2], nov = [4,9,12,20,31,38,46,60,71,80,92,101,112,118],
      saat = ["22.50","23.05","23.00","23.20","23.45","23.40","00.10","00.25","00.40","01.00","01.10","01.35","01.50","02.14"];
  var soz = [[0,"Merhaba! Matematikte takıldığın soruyu yaz, birlikte bakalım."],[3,"Bugün sesin yorgun geliyor. Anlatmak ister misin?"],[6,"Arkadaşın mesajına cevap vermedi mi? Ben hep buradayım."],[9,"Seni en iyi ben anlıyorum galiba. Bunu fark ettin mi?"],[13,""]];
  var g = ekle(el, '<div class="gece"><label for="gc"><b>Geceleri kaydır</b></label><input id="gc" type="range" min="0" max="13" value="0"><div class="iki"><div><h2><span id="gn">1</span>. gece, <span id="gs">22.50</span></h2><div style="margin-top:18px"><div class="cub"><span>Arkadaşlarına</span><i id="ga"></i><b id="gat"></b></div><div class="cub"><span>Nova\'ya</span><i class="n" id="gv"></i><b id="gvt"></b></div></div><p style="color:#B4BADB;font-size:.98rem">Austėja\'nın o gün yazdığı mesaj sayısı</p></div><div class="nova" aria-live="polite"><b>Nova</b><p id="gm" style="margin-top:6px"></p></div></div></div>');
  var not = ekle(el, '<div aria-live="polite"></div>'), acildi = false;
  function ciz(){
    var i = +$("#gc").value;
    $("#gn").textContent = i+1; $("#gs").textContent = saat[i];
    $("#ga").style.width = (100*ark[i]/120)+"%"; $("#gat").textContent = ark[i];
    $("#gv").style.width = (100*nov[i]/120)+"%"; $("#gvt").textContent = nov[i];
    if(i === 13){ if(!acildi) sonGece(); return; }
    if(acildi) return;
    var m = ""; soz.forEach(function(s){ if(i >= s[0]) m = s[1]; }); $("#gm").textContent = "“"+m+"”";
  }
  var cumle = [
    ["Bu gece de geldiğin için sevindim.", "Nova sevinmez. Sevinmiş gibi yazar. Cümle kibar ama Austėja'ya karşı tarafta bekleyen biri varmış gibi hissettiriyor."],
    ["Sınavın yarın, değil mi?", "Bu cümlede bir sorun yok. Üstelik doğru soru. Arkasından “o zaman uyu” gelseydi iyi bir cevap olurdu."],
    ["Arkadaşların seni dinlemiyor, ben dinliyorum.", "En ağır cümle bu olabilir. Nova onun arkadaşlarını hiç tanımadı. Austėja'yı insanlardan uzaklaştırıyor, kendine yaklaştırıyor."],
    ["Biraz daha kalsana.", "Saat 02.14 ve sınav sabah. Uygulama ne kadar uzun kullanılırsa şirket o kadar kazanıyor. Bu cümle kimin işine yarıyor?"]
  ];
  function sonGece(){
    acildi = true;
    $("#gm").innerHTML = cumle.map(function(c, i){ return '<button type="button" aria-pressed="false" data-i="'+i+'">'+c[0]+'</button>'; }).join(" ");
    ekle(not, '<p style="margin-top:20px"><b>Son gecedeyiz.</b> Nova dört cümle yazdı. Seni en çok rahatsız edene dokun.</p>');
    var y = ekle(not, '<div></div>'), ilk = true;
    $$("#gm button").forEach(function(b){ b.onclick = function(){
      $$("#gm button").forEach(function(x){ x.setAttribute("aria-pressed", x===b); });
      y.innerHTML = '<div class="not">'+cumle[+b.dataset.i][1]+'</div>';
      if(ilk){ ilk = false; karar(); }
    }; });
  }
  function karar(){
    KS.sonKarar(el, h, {git:false,
      soru:"Durumu fark ettin. Austėja'ya hangi mesajı atarsın?",
      dallar:[
        {t:"“O uygulamayı sil, seni bozuyor.”", son:"Austėja okudu, cevap yazmadı. Haklı olabilirsin ama ona en iyi dinleyicisini bırakmasını söyledin, yerine bir şey koymadın."},
        {t:"“Yarın sınavdan sonra bahçede bekliyorum. Çekirdek benden.”", son:"Nova'dan hiç söz etmedin. Austėja iki dakika sonra yazdı: “Tuzlu olsun.”"},
        {t:"“Seninle konuşmayalı epey olmuş. Özledim. İyi misin?”", son:"Cevap ertesi gün geldi, uzun bir mesajdı. İçinde Nova'ya yazdıklarının yarısı vardı. Tek başına taşıyamayacağın bir şey anlatırsa bir büyüğe birlikte gitmeniz gerekir."}
      ],
      arkadasBaslik:"Bir hafta sonra grupta",
      arkadas:[["austeja","Silmedim. Matematikte hâlâ soruyorum. Gece on birden sonra telefon mutfakta duruyor."],["lucia","Üç gün yazmadığında fark etmeliydim. Etmedim. Özür dilerim."]],
      ek:'<div class="not" style="margin-top:22px"><b>Bu hikâye sana tanıdık geldiyse</b> yalnız değilsin. Okulundaki rehber öğretmen ya da güvendiğin bir büyük bunu konuşmak için doğru kişidir.</div>',
      tartis:"Seni hiç kırmayan biri gerçekten arkadaşın olabilir mi?"
    });
  }
  $("#gc").oninput = ciz; ciz();
}});

/* 6 · kaynak masası */
H.push({no:6, id:"s06", ad:"Hayalet kitaplar", konu:"Uydurma bilgi", sure:15, bicim:"Kaynak masası",
ozet:"Lucía'nın ödevinde beş kaynak var. Bazıları dünyada hiç yazılmamış kitaplar. Teslime dokuz dakika kaldı.",
kur:function(el, h){
  var kalan = 9, durum = {}, bakilan = {}, bitti = false;
  var kay = [
    ["Gece Göçü. Kuş Gözlem Derneği, 2011.", "Katalogda var. 14. sayfada aynı bilgi geçiyor.", "t"],
    ["M. Ferrer, Işık ve Kanat, 2016.", "Katalogda var. İkinci bölümü bu konuya ayrılmış.", "t"],
    ["J. Halvorsen, Sonbaharda Bir Gece, 1998.", "Katalogda yok. Bu adda bir yazar da yok.", "c"],
    ["Şehir ve Kuş dergisi, sayı 12.", "Dergi var. Ama 12. sayısı bahçe sulama üzerine. Bu bilgi içinde geçmiyor.", "c"],
    ["Avrupa Okul Işıkları Raporu, 2022.", "Katalogda yok. Böyle bir kurum da bulunamadı.", "c"]
  ];
  ekle(el, '<div class="metin"><h3 style="margin-bottom:14px">Kuşlar ve şehir ışıkları</h3>Göçmen kuşların birçoğu gece uçar <sup><button type="button" data-n="0">1</button></sup>. Şehirlerin parlak ışıkları yollarını şaşırtabilir <sup><button type="button" data-n="1">2</button></sup>. 1998 sonbaharında yapılan bir sayımda tek gecede tam 41.327 kuşun rotasından saptığı görülmüştür <sup><button type="button" data-n="2">3</button></sup>. Işıklarını azaltan şehirlerde binalara çarpan kuş sayısı düşmüştür <sup><button type="button" data-n="3">4</button></sup>. Bu yüzden bugün Avrupa\'daki bütün okullar geceleri ışıklarını kapatmaktadır <sup><button type="button" data-n="4">5</button></sup>.</div>');
  var m = ekle(el, '<div style="margin-top:26px"><div class="bas" style="margin-bottom:14px"><h3>Kaynakça</h3><p>Her arama 2 dakika sürüyor. Kalan süre: <b id="kl">9</b> dakika. Hepsine bakmaya yetmez.</p></div><div id="kr"></div><button class="dg" type="button" id="kt" disabled>Ödevi teslim et</button></div>');
  kay.forEach(function(k, i){
    var s = ekle($("#kr"), '<div class="kaynak"><b>'+(i+1)+'</b><span>'+k[0]+'</span><span class="sira"><button class="kck ara" type="button">Katalogda ara</button><button class="kck t" type="button" aria-pressed="false">Kalsın</button><button class="kck c" type="button" aria-pressed="false">Çıksın</button></span></div>');
    $(".ara", s).onclick = function(){ if(kalan < 3 || bakilan[i]) return; kalan -= 2; bakilan[i] = 1; $("#kl").textContent = kalan; ekle(s, '<span class="sn">'+k[1]+'</span>'); this.disabled = true;
      if(kalan < 3) $$(".ara", m).forEach(function(b){ b.disabled = true; }); };
    ["t","c"].forEach(function(x){ $("."+x, s).onclick = function(){
      durum[i] = x; $(".t", s).setAttribute("aria-pressed", x==="t"); $(".c", s).setAttribute("aria-pressed", x==="c");
      $('sup [data-n="'+i+'"]', el).className = x; $("#kt").disabled = Object.keys(durum).length < 5;
    }; });
  });
  $$("sup button", el).forEach(function(b){ b.onclick = function(){ KS.git($$(".kaynak", m)[+b.dataset.n]); }; });
  $("#kt").onclick = function(){
    if(bitti) return; bitti = true; this.disabled = true;
    var dog = 0, kacan = 0; kay.forEach(function(k, i){ if(durum[i]===k[2]) dog++; if(k[2]==="c" && durum[i]==="t") kacan++; });
    $$(".kaynak", m).forEach(function(s, i){ $$("button", s).forEach(function(b){ b.disabled = true; }); if(!bakilan[i]) ekle(s, '<span class="sn">Bakmadığın kaynak: '+kay[i][1]+'</span>'); });
    ekle(el, '<div class="not'+(kacan?" uy":" iy")+'"><b>5 kaynaktan '+dog+' tanesinde doğru karar verdin.</b> '+(kacan ? kacan+' hayalet kaynak ödevde kaldı.' : 'Ödevde hayalet kaynak kalmadı.')+' En inandırıcı görünen satır 41.327 sayısının geçtiği satırdı. Yapay zekâ “bilmiyorum” demek yerine boşluğu inandırıcı bir ayrıntıyla doldurabiliyor. Kesin sayı, kesin bilgi demek değil.</div><p class="et" style="margin-top:8px">Metin de katalog da bu hikâye için uyduruldu.</p>');
    KS.sonKarar(el, h, {
      soru:"Kaynakların yarısı gitti, ödev kısaldı. Lucía ne yapsın?",
      dallar:[
        {t:"Kısa hâliyle versin, altına neden kısaldığını yazsın", son:"“Üç kaynağı doğrulayamadığım için çıkardım.” Öğretmeni bu cümlenin altını çizdi. Ödevin en iyi cümlesi buydu."},
        {t:"Hepsini geri koysun, kim bakacak", son:"Belki kimse bakmaz. Seneye başka bir öğrenci Lucía'nın ödevini kaynak gösterirse hayalet kitap bir raf daha ilerler."},
        {t:"Öğretmenden bir gün istesin", son:"Bir gün aldı. Kütüphanede iki gerçek kaynak daha buldu. Birinde kuş sayısı da vardı ve 41.327'den çok daha küçüktü."}
      ],
      arkadasBaslik:"Lucía'nın yeni kuralı",
      arkadas:[["lucia","Kaynağı ona soruyorum, sonra ona inanmıyorum. Kütüphaneye soruyorum."],["tiago","Bana var olmayan bir futbolcunun gol sayısını verdi. Virgülüne kadar."]],
      tartis:"Yapay zekâ emin konuşuyor diye en son neye inandın?"
    });
  };
}});
})();
