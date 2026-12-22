/* 7. bölüm: Hangzhou 2018. Öğrencinin işi: hem kameraya dikkatli görünmek hem dersi dinlemek */
(function(){
"use strict";
var DR = ["Ahtapotun üç kalbi vardır.","İkisi solungaçlara kan yollar.","Üçüncüsü bütün vücuda.","Ahtapot yüzmeye başlayınca bu üçüncü kalp durur.","Bu yüzden yüzünce çabuk yorulur, sürünmeyi sever.","Kanı mavidir, çünkü içinde bakır taşır.","Soğuk suda bakırlı kan işini daha iyi görür."];
var css = ".tah{flex:1;display:grid;place-items:center;text-align:center;min-height:210px;border-radius:10px;background:#101f1a;padding:24px;font-size:clamp(1.5rem,3.6vw,2.7rem);font-weight:700;letter-spacing:-.03em;line-height:1.15;transition:filter .15s,opacity .15s}.tah.gz{filter:blur(16px);opacity:.35}.kst{display:grid;grid-template-columns:auto 1fr auto;gap:18px;align-items:center}.isk{width:22px;height:22px;border-radius:50%;background:#3a3d40}.isk.y{background:var(--v);box-shadow:0 0 0 10px rgba(255,69,48,.25)}.bak{min-height:84px;text-align:center!important;font-size:1.3rem;touch-action:none;user-select:none;-webkit-user-select:none}.bak.bs{background:#f4f4f2!important;color:#000}";
BOLUM({no:7, ad:"Kamera, dikkatini puanlıyor.", alt:"Hangzhou, 2018. Bir lise, sınıfa yüzleri okuyan kameralar taktı. Ders başladı, sen de içeridesin.", dugme:"Yerine otur", kapak:"s1",
medya:["s1","s2","s3","s5","s6"], foto:["s4"], konum:{s1:"50%",s2:"88%",s3:"52%",s4:"46%",s6:"78%"},
kes:{
 f1:[[0,"s5",0],[1,"s2",0],[2,"s1",0],[3,"s1",3],[4,"s3",0],[5,"s3",3],[6,"s4",0],[7,"s1",5],[8,"s5",4]],
 f2:[[0,"s6",0],[1,"s3",1],[2,"s2",2],[3,"s4",0],[4,"s2",5],[5,"s4",0],[6,"s3",4.5],[7,"s5",1],[8,"s6",4]]},
oyun:function(D){
  var bas = false, puan = 100, i = -1, tar = 0, kac = 0;
  var e = D.ekran('<style>'+css+'</style><div class="kst"><div class="isk"></div><div class="cb"><i style="width:100%"></i></div><b class="pu">100</b></div><div class="tah" aria-live="off"></div><button class="tb bak">Kameraya bak (basılı tut)</button><p class="gor">Kırmızı ışık yanınca kamera tarıyor. O an kameraya bakmıyorsan puanın düşer. Bakarken de tahtayı göremezsin.</p>', {});
  var t = D.$(".tah", e), b = D.$(".bak", e), isk = D.$(".isk", e);
  function tut(v){ bas = v; b.classList.toggle("bs", v); t.classList.toggle("gz", v); }
  b.onpointerdown = function(x){ x.preventDefault(); try{ b.setPointerCapture(x.pointerId); }catch(y){} tut(true); }; b.onpointerup = b.onpointercancel = b.onlostpointercapture = function(){ tut(false); };
  b.onkeydown = function(x){ if(x.key === " " || x.key === "Enter"){ x.preventDefault(); tut(true); } }; b.onkeyup = function(){ tut(false); }; b.oncontextmenu = function(x){ x.preventDefault(); };
  function satir(){ i++; if(i >= DR.length){ sinav(); return; } t.textContent = DR[i]; D.bekle(4300, satir); }
  function tara(){ if(i >= DR.length) return; isk.classList.add("y"); D.bekle(1100, function(){ tar++; if(!bas){ kac++; puan = Math.max(0, puan-15); } D.$(".cb i", e).style.width = puan+"%"; D.$(".pu", e).textContent = puan; D.$(".cb", e).classList.toggle("r", puan < 60); D.bekle(650, function(){ isk.classList.remove("y"); }); D.bekle(2500+(tar*733)%1500, tara); }); }
  t.textContent = "Ders başlıyor."; D.bekle(1800, satir); D.bekle(3600, tara);
  function sinav(){
    var k = D.ekran('<div style="flex:1"></div><p>Dikkat puanın: <b>'+puan+'</b></p><h2>Ders bitti. Ahtapot yüzerken hangi kalbi durur?</h2><button class="tb" data-k="0">Solungaçlara kan yollayan</button><button class="tb" data-k="1">Bütün vücuda kan yollayan</button><button class="tb" data-k="2">Hiçbirini duymadım</button>', {arka:"s6", op:.5});
    D.$$("[data-k]", k).forEach(function(b){ b.onclick = function(){ var d = b.dataset.k === "1"; D.bitir(puan >= 70 && !d ? "Puanın yüksek. Dersi kaçırdın." : puan >= 70 ? "İkisini birden başardın. Yoruldun mu?" : d ? "Dersi öğrendin. Kamera seni beğenmedi." : "Ne puan kaldı ne ders.", "Dikkat puanın "+puan+" çıktı, soruyu "+(d ? "bildin" : "bilemedin")+". Kamera yalnız birincisini görüyor."); }; });
  }
},
soru:{b:"Sınıfta böyle bir kamera olsun mu?", p:"", arka:"s1", sn:2, sec:[
 ["Olsun","Uyuyan uyanır, öğretmen dersini düzeltir.","Uyuyan uyanır. Dinleyen de rol yapmaya başlar.","Öğrenciler esnemekten bile çekindiklerini anlattı. İzlenen insan, izleyenin sevdiği gibi davranmayı öğreniyor."],
 ["Yalnız yoklama alsın","Yüz ifadesine karışmasın.","Okulun da vardığı yer buna yakın.","Yüz ifadesine puan vermekten vazgeçtiler. Yine de kamera duvarda kaldıysa yarın neyi ölçeceğine kim karar verecek?"],
 ["Hiç olmasın","Öğretmenin gözü yeter.","Öğretmen de yanılır, ama sorabilir.","Pencereye bakan öğrenciye “Ne düşünüyorsun?” diyebilen tek kişi o."]]},
koru:[["Ne ölçülüyor, ne görülüyor?","Kamera yüzü görür, düşünceyi göremez."],["Neden ve ne kadar süre?","Kaydın amacını ve ne zaman silineceğini sormak hakkındır."],["Puan için rol yapma.","Ölçüye benzemeye çalışırken işin kendisi kaybolabilir."]],
bilgi:"Olay gerçek. Okul, görüntünün değil kodların saklandığını ve sonucun nota katılmadığını söyledi; sonuçları yalnız öğretmenin görüp görmediği konusunda haberler ayrılıyor. Müdür yardımcısı sonradan yüz ifadesinin artık değerlendirilmediğini anlattı; sistemin tamamen kapatıldığını doğrulayamadık. Avrupa Birliği kuralı Çin'de geçerli değildir; tıbbi ve güvenlik amaçlı kullanım yasağın dışındadır. Oyun, tarama aralığını kısalttı.",
kaynak:[["Xinhua","https://www.xinhuanet.com/politics/2018-05/18/c_1122850119.htm"],["Sixth Tone","https://www.sixthtone.com/news/1003759"],["AB Yapay Zekâ Yasası, 5. madde","https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-5"]]});
})();
