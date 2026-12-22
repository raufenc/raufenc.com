/* Dayanak: MEB, AB ve OECD belgeleri ile hikâye ve oyunların eşleştirmesi. Cümleler belgelerin özetidir, sayfa numaraları basılı sayfadır. */
(function(){
"use strict";
var $ = KS.$, $$ = KS.$$, ekle = KS.ekle;
var ILKE = KS.ILKE = [
 {ad:"İnsan merkezli ve hak temelli yaklaşım", k:"İnsan merkezlilik", s:9, oz:"Teknoloji amaç olmaz, öğrencinin gelişimine hizmet eder. Ekran süresi, dikkat ve duygusal iyilik gözetilir; bağımlılığı artıran tasarımlardan uzak durulur."},
 {ad:"Eşitlik ve kapsayıcılık", k:"Eşitlik", s:9, oz:"Cinsiyet, dil, yerleşim yeri ya da gelir durumu sonucu etkilememeli. Veri toplumun bütün kesimlerini temsil etmeli, sistem her grupta aynı doğrulukla çalışmalı."},
 {ad:"Şeffaflık ve açıklanabilirlik", k:"Şeffaflık", s:10, oz:"Kullanan kişi karşısındakinin yapay zekâ olduğunu bilir. Kararın hangi veriye dayandığı sade bir dille anlatılır, uydurma bilgi riski baştan söylenir."},
 {ad:"Mahremiyet, gizlilik ve veri yönetişimi", k:"Mahremiyet", s:10, oz:"Yalnız gereken en az veri toplanır. Fotoğraf, ses ve görüntü için açık rıza alınır. Herkes kendi verisini görebilir, düzelttirebilir, sildirebilir."},
 {ad:"Güvenilirlik, emniyet ve teknik sağlamlık", k:"Güvenilirlik", s:11, oz:"Araç kullanılmadan önce denenir, doğruluğu düzenli sınanır. Hata çıkarsa başvurulacak ikinci bir yol hazır durur."},
 {ad:"Hesap verebilirlik ve insan denetimi", k:"Hesap verebilirlik", s:11, oz:"Son karar da sorumluluk da insandadır. Burs, disiplin ve sınıf geçme gibi kararlarda yapay zekâ yalnız yardımcı olur. Haksız karara karşı itiraz yolu bulunur."},
 {ad:"Eğitsel değer ve nitelikli katkı", k:"Eğitsel değer", s:12, oz:"Kullanmanın gerekçesi moda olamaz, öğrenmeye açık bir katkı aranır. Öğrenci hazır bilgi alan kişi olmaktan çıkar, düşünen kişi olur."},
 {ad:"Millî ve manevi değerlere uyum", k:"Değerler", s:12, oz:"Nezaket, saygı ve sevgi esastır. Öğrenciler arasında akran nezaketi ve yapıcı bir dil desteklenir, aldatıcı içeriğe karşı korunma sağlanır."}
];
var RISK = KS.RISK = [
 {ad:"Veri gizliliği ve güvenliği", oz:"Öğrenci verisinin sızması, satılması ya da izinsiz kullanılması."},
 {ad:"Algoritmik önyargı ve ayrımcılık", oz:"Eski haksızlıkların veriden öğrenilip yeniden üretilmesi."},
 {ad:"Şeffaflık ve açıklanabilirlik eksikliği", oz:"Kararın nasıl çıktığının ve kimin hesap vereceğinin bilinmemesi."},
 {ad:"Akademik dürüstlük kaybı ve intihal", oz:"Yazarlığın belirsizleşmesi, uydurma bilgi ve kaynak."},
 {ad:"Pedagojik zorluklar", oz:"Öğretmenle bağın zayıflaması, düşünme işinin makineye bırakılması."},
 {ad:"Erişim ve fırsat eşitsizliği", oz:"Herkesin aynı imkânla başlamaması."},
 {ad:"Gözetim", oz:"Öğrencinin ve öğretmenin sürekli izlenip puanlanması."}
];
var YET = KS.YET = [
 ["Kullan 1","Yapay zekânın günlük hayattaki yerini ve etkisini tanır"],["Kullan 2","Nasıl çalıştığını, yanlış inanışları düzelterek anlatır"],["Kullan 3","Çıktıyı kabul mü, düzeltme mi, ret mi edeceğine karar verir"],["Kullan 4","Öneri sistemlerinin bakışını nasıl daralttığını inceler"],["Kullan 5","Enerji ve doğal kaynak tüketimini karşılaştırır"],["Kullan 6","Önyargıyı nasıl büyüttüğünü açıklar"],["Kullan 7","Bir kullanımın etik ilkelere uyup uymadığını çözümler"],
 ["Üret 1","Kendi fikrini yeni bakışlarla geliştirir"],["Üret 2","Fikirleri farklı araçlarla görselleştirir"],["Üret 3","Geri bildirim almak için yönlendirir"],["Üret 4","Özgünlük ve telif açısından değerlendirir"],
 ["Yönet 1","İşin türüne göre kullanıp kullanmamaya karar verir"],["Yönet 2","İşe uygun yöntemi seçer"],["Yönet 3","İşi parçalara ayırıp nerede kullanacağını belirler"],["Yönet 4","Süreç boyunca kullanımı izler"],
 ["Tasarla 1","Sistemin kimin için yapıldığını ve sınırını araştırır"],["Tasarla 2","Sistemi ölçütlerle ve deneme verisiyle sınar"],["Tasarla 3","Verinin seçiminin sonucu nasıl değiştirdiğini görerek tasarlar"],["Tasarla 4","Sistemi insanın iyiliği için düzeltir"]
];
/* i: ilke, r: risk, y: yeterlik (dizin) */
var BAG = KS.BAG = {
 1:{i:[5,6],r:[3],y:[10,11],n:"Kılavuz, yapay zekânın katkısı olan her çalışmada bu katkının açıkça yazılmasını ister.",k:"Kılavuz, s. 11"},
 2:{i:[3,7],r:[0],y:[2],n:"Ses de kişisel veridir. Kılavuz, toplanması ve işlenmesi için açık rıza arar.",k:"Kılavuz, s. 10"},
 3:{i:[7,3],r:[0],y:[0,10],n:"Kılavuz, dijital ortamdaki akran nezaketini etik ilkelerin içine koyar.",k:"Kılavuz, s. 12"},
 4:{i:[1,2,5],r:[1,2,5],y:[5,17],n:"Burs değerlendirmesi Kılavuz'da adıyla geçer: Yapay zekâ burada yalnız yardımcı olabilir.",k:"Kılavuz, s. 11"},
 5:{i:[0,2],r:[4],y:[1,6],n:"Kılavuz, aşırı kullanım ve bağımlılık riskini artıran tasarımlardan kaçınılmasını ister.",k:"Kılavuz, s. 9"},
 6:{i:[4,2],r:[3],y:[2],n:"MEB Rehberi'nin 6. senaryosu da aynı konuda: kontrol edilmeden sunuma giren uydurma kaynaklar.",k:"Rehber, s. 40"},
 7:{i:[3,0,5],r:[6],y:[6],n:"MEB Rehberi'nin 10. senaryosu, sınıfta dikkat ve duygu ölçen bir sistemi inceler. AB hukuku, tıbbi ve güvenlik amacı dışında, eğitim kurumlarında duygu çıkaran sistemleri yasaklar.",k:"Rehber, s. 48 · AB Kılavuzu, s. 18"},
 8:{i:[3],r:[0],y:[0,6],n:"Kılavuz'a göre yalnız gereken en az veri toplanır. Verinin satılması Rehber'de ayrı bir risk olarak sayılır.",k:"Kılavuz, s. 10 · Rehber, Tablo 1"},
 9:{i:[6,5],r:[3],y:[7,10],n:"Kılavuz, yapay zekânın öğrencinin özgün düşünmesini daraltmamasını, desteklemesini ister.",k:"Kılavuz, s. 12"},
 10:{i:[4,5,0],r:[4],y:[2,11],n:"Kılavuz'a göre çıktının sorumluluğu her durumda insandadır, riskli çıktıyı insan denetler.",k:"Kılavuz, s. 11"},
 11:{i:[1],r:[1],y:[2,5],n:"MEB Rehberi'nin 5. senaryosunda bir tercih programı cinsiyete göre farklı bölüm önerir. Buradaki makine de aynı yanlışı dilde yapıyor.",k:"Rehber, s. 38"},
 12:{i:[5,4],r:[2,0],y:[15,16],n:"Kılavuz, hatalı ya da haksız karara karşı öğrenci ve veli için itiraz yolu ister. Turnikede böyle bir yol yoktu.",k:"Kılavuz, s. 11"},
 13:{i:[1,4],r:[1],y:[16,17],n:"Kılavuz, verinin herkesi temsil etmesini ve sistemin farklı gruplarda eşit çalışmasını ister. Oyunda bunu siz sağlıyorsunuz.",k:"Kılavuz, s. 9"},
 14:{i:[0],r:[4],y:[3,18],n:"Kılavuz, öğrencinin ekran süresinin ve dikkatinin gözetilmesini ister. Oyunda bu ayar sizin elinizde.",k:"Kılavuz, s. 9"},
 15:{i:[4,2],r:[3],y:[2,10],n:"Kılavuz, kullanıcının çıktıyı sorgulamaya özendirilmesini ister.",k:"Kılavuz, s. 10"},
 16:{i:[5,1],r:[1,3],y:[5,16],n:"MEB Rehberi, tanıma sistemlerinin ana dili farklı öğrencilerin yazısını yanlışlıkla yapay zekâ ürünü sayabildiğini yazar.",k:"Rehber, s. 11"}
};
KS.parca = function(n){ return n > 12 ? KS.G[n-13] : KS.H[n-1]; };
KS.parcaYol = function(n){ return n > 12 ? "#/oyun/"+(n-12) : "#/hikaye/"+n; };
KS.belgede = function(n){ var b = BAG[n]; return '<aside class="belge"><b>Belgelerdeki yeri</b><p>'+b.n+'</p><div class="cip">'+b.i.map(function(i){ return '<a href="#/dayanak/'+i+'">'+ILKE[i].k+'</a>'; }).join("")+'<span>'+b.k+'</span></div></aside>'; };

/* üç sütunlu hat haritası */
KS.harita = function(ust, bas){
  var sag = "r", sec = {t:"i", n:bas==null?5:bas};
  var h = ekle(ust, '<div class="hrt"><svg class="hrtc" aria-hidden="true"></svg><div class="hrs" data-t="i"><h3>MEB’in sekiz ilkesi</h3>'+ILKE.map(function(x, n){ return '<button type="button" data-n="'+n+'">'+x.k+'</button>'; }).join("")+'</div><div class="hrs orta" data-t="p"><h3>Karar Sende</h3>'+KS.SIRA.concat([13,14,15,16]).map(function(n){ return '<button type="button" data-n="'+n+'" class="'+(n>12?'oy2':'')+'">'+KS.parca(n).ad+'</button>'; }).join("")+'</div><div class="hrs" data-t="r"><div class="sek" role="group" aria-label="Sağ sütun"><button type="button" class="kck" data-s="r" aria-pressed="true">MEB’in yedi riski</button><button type="button" class="kck" data-s="y" aria-pressed="false">AB–OECD yeterlikleri</button></div><div class="sagl"></div></div></div>');
  var a = ekle(ust, '<div class="hrta" aria-live="polite"></div>');
  function sagCiz(){ $(".sagl", h).innerHTML = (sag==="r" ? RISK.map(function(x, n){ return '<button type="button" data-n="'+n+'">'+x.ad+'</button>'; }) : YET.map(function(x, n){ return '<button type="button" class="ince" data-n="'+n+'">'+x[0]+'<small>'+x[1]+'</small></button>'; })).join(""); bagla(); }
  function parcalar(){ return Object.keys(BAG).map(Number); }
  function acik(){ var P = {}, I = {}, R = {}; parcalar().forEach(function(p){ var b = BAG[p], v = sec.t==="p" ? p===sec.n : sec.t==="i" ? b.i.indexOf(sec.n)>-1 : b[sag].indexOf(sec.n)>-1; if(v){ P[p] = 1; if(sec.t!=="i") b.i.forEach(function(x){ I[x] = 1; }); if(sec.t!=="r") b[sag].forEach(function(x){ R[x] = 1; }); } }); if(sec.t==="i") I[sec.n] = 1; if(sec.t==="r") R[sec.n] = 1; return {p:P,i:I,r:R}; }
  function ciz(sabit){
    h.classList.toggle("sabit", !!sabit);
    var o = acik(), s = $(".hrtc", h), k = h.getBoundingClientRect(), yol = "", ust2 = "";
    $$(".hrs", h).forEach(function(c){ $$("button[data-n]", c).forEach(function(b){ var t = c.dataset.t, n = +b.dataset.n; b.classList.toggle("yan", !!o[t][n]); b.classList.toggle("bas", sec.t===t && sec.n===n); b.setAttribute("aria-pressed", sec.t===t && sec.n===n); }); });
    if(getComputedStyle(s).display === "none") return;
    s.setAttribute("viewBox", "0 0 "+k.width+" "+k.height);
    var R = ["#2140D8","#FF5B45","#E3B900","#0E7A55","#7A4BD8","#12142B","#D6336C","#1391B8"];
    function y(e, sagda){ var q = e.getBoundingClientRect(); return [(sagda?q.right:q.left)-k.left, q.top-k.top+q.height/2]; }
    function cizgi(A, B, renk, v){ var m = (A[0]+B[0])/2, d = "M"+A[0]+" "+A[1]+"C"+m+" "+A[1]+" "+m+" "+B[1]+" "+B[0]+" "+B[1]; if(v) ust2 += '<path class="v" pathLength="1" d="'+d+'" style="stroke:'+renk+'"/>'; else yol += '<path d="'+d+'"/>'; }
    parcalar().forEach(function(p){ var e = $('[data-t="p"] [data-n="'+p+'"]', h); BAG[p].i.forEach(function(i){ var v = o.p[p] && (sec.t!=="i" || i===sec.n); cizgi(y($('[data-t="i"] [data-n="'+i+'"]', h),1), y(e,0), R[i], v); }); BAG[p][sag].forEach(function(r){ var v = o.p[p] && (sec.t!=="r" || r===sec.n); cizgi(y(e,1), y($('[data-t="r"] .sagl [data-n="'+r+'"]', h),0), R[BAG[p].i[0]], v); }); });
    s.innerHTML = yol+ust2;
  }
  function anlat(){
    var ic, L;
    if(sec.t==="p"){ var b = BAG[sec.n], p = KS.parca(sec.n); ic = '<h3>'+p.ad+'</h3><p>'+b.n+'</p><p class="et">'+b.k+'</p><a class="dg" href="'+KS.parcaYol(sec.n)+'">'+(sec.n>12?"Oyunu aç":"Hikâyeyi aç")+'</a>'; }
    else { L = parcalar().filter(function(p){ return (sec.t==="i"?BAG[p].i:BAG[p][sag]).indexOf(sec.n)>-1; }); var x = sec.t==="i" ? ILKE[sec.n] : sag==="r" ? RISK[sec.n] : {ad:YET[sec.n][0], oz:YET[sec.n][1]+"."};
      ic = '<h3>'+x.ad+'</h3><p>'+x.oz+'</p><p class="et">'+(sec.t==="i" ? "Etik Kılavuzu, s. "+x.s : sag==="r" ? "Etik Kullanım Rehberi, 2. bölüm" : "AILit Çerçevesi, 2026")+'</p>'+(L.length ? '<div class="cip">'+L.map(function(p){ return '<a href="'+KS.parcaYol(p)+'">'+KS.parca(p).ad+'</a>'; }).join("")+'</div>' : '<p><b>Bu yeterlik henüz işlenmedi.</b> Yeni bir durak için yer var.</p>'); }
    a.innerHTML = ic;
  }
  function bagla(){ $$("button[data-n]", h).forEach(function(b){ b.onclick = function(){ sec = {t:b.closest(".hrs").dataset.t, n:+b.dataset.n}; ciz(); anlat(); if(innerWidth < 900) KS.git(a); }; }); }
  $$("[data-s]", h).forEach(function(b){ b.onclick = function(){ sag = b.dataset.s; $$("[data-s]", h).forEach(function(q){ q.setAttribute("aria-pressed", q===b); }); if(sec.t==="r") sec = {t:"i",n:5}; sagCiz(); ciz(); anlat(); }; });
  sagCiz(); anlat(); ciz(); if(document.fonts) document.fonts.ready.then(function(){ if(h.isConnected) ciz(1); });
  var ro = window.ResizeObserver ? new ResizeObserver(function(){ ciz(1); }) : null; if(ro){ ro.observe(h); KS.cikis.push(function(){ ro.disconnect(); }); }
};

var BEL = [
 ["T.C. Millî Eğitim Bakanlığı","Eğitimde Yapay Zekâ Uygulamaları Etik Kullanım Rehberi","18 Aralık 2026","Yedi risk alanı, öğretmenler için on senaryo.","https://ttkbyayin.meb.gov.tr/yayin/369"],
 ["T.C. Millî Eğitim Bakanlığı","Eğitimde Yapay Zekâ Uygulamaları Etik Kılavuzu","Ocak 2026","Sekiz ilke, okul etik ekibi, beyan ve itiraz süreci.","https://ttkb.meb.gov.tr/meb_iys_dosyalar/2026_01/09152326_egitimdeyapayzekauygulamalari_etik_kilavuzu.pdf"],
 ["T.C. Millî Eğitim Bakanlığı","Yapay Zekâ Etiği Tavsiyeleri","Ekim 2025","Öğrenci, öğretmen, idareci ve veli için ayrı ayrı tavsiyeler.","https://yegitek.meb.gov.tr/meb_iys_dosyalar/2025_10/22165423_yapay_zeka_etigi_tavsiyeleri_22102025_webformati.pdf"],
 ["T.C. Millî Eğitim Bakanlığı","Eğitimde Yapay Zekâ Politika Belgesi ve Eylem Planı (2025–2029)","Haziran 2025","Bütün bu çalışmaların çıktığı çerçeve.","https://yegitek.meb.gov.tr/meb_iys_dosyalar/2025_06/17092340_egitimdeyapayzekapolitikabelgesiveeylemplani202520291.pdf"],
 ["Avrupa Komisyonu","Guidelines on the ethical use of artificial intelligence and data in teaching and learning for educators","2026, yenilenmiş baskı","Öğretmenin ve okulun soracağı sorular, Yapay Zekâ Yasası’nın okula etkisi.","https://op.europa.eu/en/publication-detail/-/publication/f692aa0b-17a7-11f1-8870-01aa75ed71a1/"],
 ["OECD ve Avrupa Birliği","Empowering Learners for the Age of AI (AILit)","2026","İlk ve ortaöğretim için dört alanda on dokuz yeterlik.","https://ailiteracyframework.org/"]
];
KS.sayfa.dayanak = function(el, n){
  var kul = {}; Object.keys(BAG).forEach(function(p){ BAG[p].y.forEach(function(y){ kul[y] = 1; }); });
  el.innerHTML = '<div class="obas"><div class="kap"><h1>Bu hat hangi zemine döşendi?</h1><p>Her hikâye ve oyun, yürürlükteki belgelerin bir maddesine karşılık geliyor. Bir ilkeye, bir durağa ya da bir riske dokunun; bağlandığı yerler yanar.</p></div></div><section class="blok"><div class="kap" id="hrk"></div></section>'+
  '<section class="blok"><div class="kap"><div class="bas"><h2>Altı belge</h2><p>Hepsi asıllarından okundu. Bağlantılar resmî sayfalara gider.</p></div><div class="belgeler">'+BEL.map(function(b){ return '<a href="'+b[4]+'" target="_blank" rel="noopener"><span class="et">'+b[0]+'</span><h3>'+b[1]+'</h3><p>'+b[3]+'</p><span class="et">'+b[2]+'</span></a>'; }).join("")+'</div></div></section>'+
  '<section class="blok"><div class="kap"><div class="yol"><div><h3>Sekiz ilkenin sekizi</h3><p style="margin-top:8px">Her ilke en az bir hikâyede karara dönüşüyor. Öğrenci ilkenin adını ezberlemiyor, onunla karşılaşıyor.</p></div><div><h3>Yedi riskin yedisi</h3><p style="margin-top:8px">Rehber bu riskleri öğretmenin gözünden anlatıyor. Burada aynı riskler öğrencinin başına geliyor.</p></div><div><h3>On dokuz yeterliğin '+Object.keys(kul).length+' tanesi</h3><p style="margin-top:8px">Öbür '+(19-Object.keys(kul).length)+' yeterlik daha çok üretim ve enerji konusunda. Onlar için henüz durak yok.</p></div></div><p class="et" style="margin-top:34px;max-width:90ch;display:block">Eşleştirmeyi biz yaptık. Bakanlığın, Avrupa Komisyonu’nun ya da OECD’nin onayı ve desteği anlamına gelmez. Yeterlik cümleleri, OECD ve Avrupa Birliği’nin “Empowering Learners for the Age of AI” (2026, CC BY 4.0) çalışmasından kısaltılarak Türkçeye uyarlandı. Bu bir uyarlamadır; içindeki görüşler OECD’nin, üye ülkelerinin ya da Avrupa Birliği’nin resmî görüşü sayılmaz.</p></div></section>';
  KS.harita($("#hrk"), /^[0-7]$/.test(n||"") ? +n : 5);
};

/* YAZEK hazırlığı */
KS.sayfa.yazek = function(el){
  var S = [["ogr","Öğrenci, ders kapsamında bir yapay zekâ aracını kullanacak ya da siz aracı sınıfta canlı çalıştıracaksınız.","A"],["ver","Öğrencinin ödevi, sesi, notu ya da başka bir verisi araca yüklenecek. İsimler gizlenmiş olsa da işaretleyin.","B"],["not","Aracın çıktısı not vermek, seviye belirlemek ya da yönlendirmek için kullanılacak.","C"]];
  el.innerHTML = '<div class="obas"><div class="kap"><h1>Etik beyan gerekir mi?</h1><p>Sınıfta yapay zekâ kullanan öğretmen, uygulamadan önce YAZEK’te beyan formu doldurur. Üç cümleye bakın, durumunuzu görün, formun taslağını burada hazırlayın.</p></div></div><section class="blok"><div class="kap sag"><div><h2 style="margin-bottom:18px">Hangileri doğru?</h2>'+S.map(function(s){ return '<label class="anahtar"><input type="checkbox" data-k="'+s[0]+'"><span>'+s[1]+'</span></label>'; }).join("")+'</div><div id="yzs" aria-live="polite"></div></div></section>'+
  '<section class="blok"><div class="kap"><div class="bas"><h2>Form taslağı</h2><p>Alanlar Kılavuz’da öğretmenden istenen bilgilere göre sıralandı (s. 24). Yazdıklarınız bu cihazdan çıkmaz.</p></div><div class="sag"><form class="panel" id="yzf">'+[["ad","Uygulamanın adı","Örnek: Hayalet kitaplar, kaynak doğrulama dersi"],["sinif","Sınıf düzeyi ve şube","Örnek: 10. sınıf, B şubesi"],["ders","Ders","Örnek: Türk dili ve edebiyatı"],["amac","Kapsam ve amaç","Örnek: Öğrencinin yapay zekâ çıktısını doğrulamayı öğrenmesi"],["arac","Kullanılacak yapay zekâ aracı","Örnek: Aracın adı ve sürümü"],["acik","Nasıl uygulanacak?","Örnek: Öğretmen aracı tahtada açar, öğrenciler hesap oluşturmaz"]].map(function(a){ return '<label class="al" for="y_'+a[0]+'">'+a[1]+'</label><input type="text" id="y_'+a[0]+'" data-ad="'+a[1]+'" placeholder="'+a[2]+'" maxlength="240">'; }).join("")+'</form><div><h3 style="margin-bottom:12px">Sekiz ilkeye göre bakın</h3>'+KS.ILKE.map(function(x, n){ return '<label class="anahtar"><input type="checkbox" data-i="'+n+'"><span>'+x.k+'<small>'+["Öğrencinin tercihi, dikkati ve iyiliği gözetiliyor.","Her öğrenci aynı imkânla katılabiliyor.","Öğrenci yapay zekâ kullanıldığını biliyor.","En az veri, gerekiyorsa açık rıza.","Aracı önceden kendim denedim.","Son kararı ben veriyorum, itiraz yolu açık.","Kazanıma açık bir katkısı var.","İçerik değerlerimize ve yaşa uygun."][n]+'</small></span></label>'; }).join("")+'<div class="sira" style="margin-top:14px"><button class="dg sari" type="button" id="yzk">Taslağı kopyala</button><b id="yzd" aria-live="polite"></b></div></div></div></div></section>'+
  '<section class="blok"><div class="kap"><div class="yol"><div><h3>Önce okul ekibi</h3><p style="margin:8px 0">Her okulda müdürün başkanlığında bir Yapay Zekâ Etiği Ekibi kurulur. Ekipte üç üye daha bulunur.</p><p class="et">Kılavuz, s. 14</p></div><div><h3>Onay beklenmez</h3><p style="margin:8px 0">Form kaydedilince uygulama başlayabilir. Ekip açık bir risk görürse durdurmanızı isteyebilir.</p><p class="et">Kılavuz, 4. bölüm</p></div><div><h3>İtiraz eden olursa</h3><p style="margin:8px 0">Öğrenci, veli ya da okul çalışanı dilekçe verir. Ekip en geç on beş gün içinde inceler.</p><p class="et">Kılavuz, s. 15</p></div></div><div class="not" style="margin-top:30px"><b>Karar Sende için:</b> Bu sitede öğrenci bir yapay zekâ aracına bağlanmaz. Metinler önceden yazıldı, oyunların hesabı tarayıcıda yapılır, öğrenci verisi dışarı çıkmaz. Yine de kendi okulunuzdaki kullanım için okul ekibine danışın. Bu sayfa bilgilendirme içindir; geçerli olan yürürlükteki Kılavuz ve <a href="https://yazek.meb.gov.tr/" target="_blank" rel="noopener">yazek.meb.gov.tr</a> adresindeki resmî sistemdir.</div></div></section>';
  function bak(){ var v = $$("[data-k]", el).filter(function(i){ return i.checked; }).map(function(i){ return S.filter(function(s){ return s[0]===i.dataset.k; })[0][2]; });
    $("#yzs").innerHTML = v.length ? '<div class="karartas ev"><b>Beyan gerekir</b><p>Durumunuz Kılavuz’daki Tablo 1’in '+v.join(", ")+' başlığına giriyor (s. 23). Form, uygulamadan önce doldurulur.</p>'+(v.indexOf("C")>-1?'<p>Yapay zekâ hiçbir koşulda notu tek başına belirleyemez.</p>':'')+'</div>' : '<div class="karartas"><b>Beyan gerekmez</b><p>Hiçbiri doğru değilse yapay zekâyı yalnız ders hazırlığında ya da kendi gelişiminiz için kullanıyorsunuz. Öğrencinin evde kendi isteğiyle kullanması da forma girmez (s. 23). Hazırladığınız materyalin doğruluğu yine sizin sorumluluğunuzda.</p></div>'; }
  $$("[data-k]", el).forEach(function(i){ i.onchange = bak; }); bak();
  $("#yzf").onsubmit = function(e){ e.preventDefault(); };
  $("#yzk").onclick = function(){
    var t = "ETİK BEYAN TASLAĞI\n\n"+$$("#yzf input").map(function(i){ return i.dataset.ad+": "+(i.value.trim()||"…"); }).join("\n")+"\n\nİlkelere uygunluk\n"+KS.ILKE.map(function(x, n){ return ($('[data-i="'+n+'"]', el).checked?"[x] ":"[ ] ")+x.ad; }).join("\n");
    var ok = function(){ $("#yzd").textContent = "Kopyalandı."; }, el2 = function(){ var a = ekle(document.body, '<textarea style="position:fixed;left:-999px"></textarea>'); a.value = t; a.select(); try{ document.execCommand("copy"); ok(); }catch(e){ $("#yzd").textContent = "Kopyalanamadı."; } a.remove(); };
    if(navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(t).then(ok, el2); else el2();
  };
};
KS.sayfa.ogretmen = function(el){ el.innerHTML = '<div class="obas"><div class="kap"><h1>Öğretmen odası</h1><p>Kurulum yok, öğrenci hesabı yok. Bir ekran ve kırk dakika yeterli.</p></div></div><section class="blok"><div class="kap">'+KS.odalar()+'</div></section>'; };
KS.odalar = function(){ return '<div class="odalar">'+[["#/rehber","Öğretmen rehberi","On altı ders planı: açılış sorusu, sınıftan gelecek cevaplar, sıkışınca söylenecek cümle."],["#/yazek","Etik beyan hazırlığı","YAZEK formu gerekir mi? Üç cümleyle öğrenin, taslağı kopyalayın."],["#/olcme","Ön test, son test","Öğrenci adını yazmadan sınıfın ne kadar ilerlediğini görün."],["#/kose","Dijital Etik Köşesi","Pano için altı afiş, basılmaya hazır on iki soru kartı."]].map(function(o){ return '<a href="'+o[0]+'"><h3>'+o[1]+'</h3><p>'+o[2]+'</p></a>'; }).join("")+'</div>'; };
})();
