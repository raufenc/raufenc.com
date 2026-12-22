/* 8. bölüm: Arizona 2023. Öğrencinin işi: dört dakika içinde kızın gerçekten nerede olduğunu öğrenmek */
(function(){
"use strict";
var css = ".sa{font-size:clamp(5rem,17vw,13rem);font-weight:800;letter-spacing:-.06em;line-height:.85;font-variant-numeric:tabular-nums}.sa.az{color:var(--v)}.kon3{min-height:6.2em;font-size:clamp(1.3rem,2.6vw,2rem)!important;font-weight:600;line-height:1.25;max-width:34ch!important;color:#fff!important}.kon3.sen{color:#ffd9d4!important}";
var Y = {
 oyala:{sen:"“O kadar param yok.”", c:"Adam öfkeleniyor. “Elli bin olsun” diyor. Bir milyondan elli bine bir anda indi.", ses:"a2", sure:48},
 sor:{sen:"“Kızıma sor, köpeğimizin adı neymiş?”", c:"Sessizlik. Sonra: “Soru sormayı bırak!” Cevap yok.", ses:"a3", sure:44},
 polis:{sen:"Yanındaki anneye telefonu göster. O, 112 gibi çalışan 911'i arasın.", c:"Görevli, “Bu bilinen bir dolandırıcılık” diyor. Ama sen az önce kızının ağladığını duydun. İnanabiliyor musun?", sure:40}
};
BOLUM({no:8, ad:"Kızının sesiydi. Kızı yatağındaydı.", alt:"Arizona, 2023. Bir annenin telefonu çaldı. Karşıda ağlayan kızı ve para isteyen bir adam vardı.", dugme:"Telefonu aç", kapak:"s1",
medya:["s1","s2","s3","s4"], foto:["s5"], konum:{s1:"56%",s2:"54%",s3:"94%",s4:"38%",s5:"24%"}, sesler:["kiz1","a1","a2","a3","kiz2","zil2"],
kes:{
 f1:[[0,"s1",0],[2,"s2",0],[4,"s1",3],[5,"s2",3],[7,"s5",0],[9,"s3",0],[11,"s5",0]],
 f2:[[0,"s4",0],[2,"s4",3.5],[3,"s3",2],[5,"s5",0],[6,"s1",1],[8,"s2",1],[10,"s3",4.6],[11,"s5",0],[11,"s4",4.5,null,1.5]]},
oyun:function(D){
  var kal = 240, son = false, yap = {}, hiz = 5;
  var e = D.ekran('<style>'+css+'</style><div class="sa">4:00</div><p class="kon3" aria-live="assertive">“Anne… Ben bir hata yaptım.”</p><div style="flex:1"></div><div class="ik"><button class="tb" data-a="oyala">Pazarlık et, zaman kazan</button><button class="tb" data-a="sor">Yalnız kızının bileceği bir şey sor</button><button class="tb" data-a="polis">Yanındaki anne polisi arasın</button><button class="tb" data-a="ara">Yanındaki anne kızının telefonunu arasın</button></div><button class="tb r" data-a="ode">Tamam, ödüyorum</button>', {arka:"s2", op:.28, gerilim:1});
  var sa = D.$(".sa", e), ko = D.$(".kon3", e);
  function yaz(t, sen){ ko.className = "kon3 gel"+(sen ? " sen" : ""); ko.textContent = t; }
  D.tekrar(1000, function(){ if(son) return; kal = Math.max(0, kal-hiz); sa.textContent = Math.floor(kal/60)+":"+("0"+kal%60).slice(-2); sa.classList.toggle("az", kal < 75); if(kal === 0){ son = true; D.sus(); D.bitir("Süre doldu. Kimseyi aramadın.", "Dört dakika boyunca kızını kimse aramadı. Panik, en basit soruyu unutturur: Şu an gerçekten nerede?"); } });
  D.cal("kiz1"); D.bekle(3600, function(){ yaz("“Kızın bende. Polisi arama. Bir milyon dolar istiyorum.”"); D.cal("a1"); });
  D.$$("[data-a]", e).forEach(function(b){ b.onclick = function(){
    if(son) return; var a = b.dataset.a; b.disabled = true;
    if(a === "ode"){ son = true; D.sus(); D.bitir("Gerçekte para ödenmedi.", "Ödemeyi seçtin. Kızı o sırada güvendeydi ve bunu öğrenmek tek bir telefona bakıyordu."); return; }
    if(a === "ara"){ son = true; D.$$(".tb", e).forEach(function(x){ x.disabled = true; }); yaz("Öbür telefon çalıyor…", true); D.sus(); D.cal("zil2"); D.bekle(3800, function(){ yaz("“Anne? Yataktayım. Ne oldu ki?”"); D.cal("kiz2"); D.bekle(4200, function(){ D.bitir("Kızı güvendeydi.", "Sen doğru kapıyı çaldın: Sesin geldiği yeri değil, kızın gerçekten olduğu yeri aradın."); }); }); return; }
    var y = Y[a]; yaz("Sen: "+y.sen, true); kal = Math.max(30, kal-y.sure); D.bekle(2300, function(){ if(son) return; yaz(y.c); if(y.ses) D.cal(y.ses); });
  }; });
},
soru:{b:"Annesi kızının sesini neden ayırt edemedi?", p:"", arka:"s3", sn:1, sec:[
 ["Ses birebir kopyaydı","Yapay zekâ bunu yapabiliyor.","Olabilir. Kanıtlanmadı.","Bugün kısa bir kayıttan ses kopyalanabiliyor. Bu olayda polis bunu doğrulamadı, bir uzman da kuşkulandı."],
 ["Çok korkmuştu","Panikte insan ayrıntı duymaz.","Dolandırıcı en çok buna güveniyor.","Acele, tehdit ve “kimseye söyleme” hep birlikte gelir. Amaç, düşünmene vakit bırakmamak."],
 ["Ağlayan her çocuk birbirine benzer","Kelime az, ağlama çok.","Bir uzman da buna dikkat çekti.","Eskiden aynı oyun, herhangi bir çocuğun ağlama kaydıyla da oynanıyordu. Yöntem eski, araç yeni."]]},
sonArka:"s4",
koru:[["Bir aile kelimeniz olsun.","Yalnız sizin bildiğiniz bir kelime. Bu akşam seçin."],["Onu başka telefondan ara.","Kapatamıyorsan yanındaki arasın."],["Acele ettiren cümlede dur.","“Hemen” ve “kimseye söyleme” birlikte geliyorsa bir oyun vardır."]],
bilgi:"Olay gerçek; anne bunu Haziran 2023'te ABD Senatosu'nda anlattı. Sesin yapay zekâyla kopyalandığına inanıyor, ama bu kanıtlanmadı. Olayın dört ya da beş dakika sürdüğü söyleniyor. Kız o sırada yaklaşık 180 kilometre ötede, kayak merkezindeydi. Konuşmalar anlatılanlara göre yazıldı; köpek sorusu canlandırmadır, tehdidin ağır kısımlarını almadık.",
kaynak:[["CNN haberi","https://keyt.com/?p=914221"],["Fox 10 Phoenix","https://www.fox10phoenix.com/news/ai-kidnapping-scam-targets-arizona-mother-youll-never-see-your-daughter-again"],["Scripps News","https://scrippsnews.com/stories/mother-falsely-told-her-daughter-was-kidnapped-in-ai-scam/"]]});
})();
