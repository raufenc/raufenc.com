/* 5. bölüm: Amazon'un işe alım denemesi. Öğrencinin işi: özgeçmişten satır silerek puanı yükseltmek */
(function(){
"use strict";
var S = [["Bilgisayar mühendisliği, dereceyle",0,"m"],["5 yıl yazılım deneyimi",0,"d"],["Bir kadın üniversitesinden mezun",1.2,"k"],["Kadınlar satranç kulübü başkanı",1.5,"s"],["Java, C++, veri tabanları",0,"j"],["Ekibe yardım etti, projeyi destekledi",.6,"f"]];
var css = ".cv{display:grid;grid-template-columns:1fr auto;gap:24px;align-items:start}.cv .pn{display:grid;gap:8px}.cv .pn h3{margin:0 0 6px;font-size:1.7rem;letter-spacing:-.03em}.str{border:0;background:#fff;color:#111;border-radius:6px;text-align:left;padding:13px 16px;font-weight:600;line-height:1.25}.str:hover{background:#ffe9e5}.str.sil{text-decoration:line-through;opacity:.35}.yl{font-size:clamp(2.2rem,5vw,3.8rem);letter-spacing:.02em;line-height:1;white-space:nowrap}.yl i{font-style:normal;color:#3a3d40}.yl i.dol{color:#ffc93c}@media(max-width:760px){.cv{grid-template-columns:1fr}.cv>div:first-child{order:2}}";
BOLUM({no:5, ad:"Program kadınları eledi. Kimse öyle istemedi.", alt:"2014. Amazon'da bir ekip, işe alınacak kişiyi seçen bir program yazdı. Program bir şey öğrendi.", dugme:"Özgeçmişini ver", kapak:"s2",
medya:["s1","s2","s3","s5"], foto:["s4"], konum:{s3:"46%",s4:"78%",s5:"30%"},
kes:{
 f1:[[0,"s1",0],[2,"s1",3.4],[3,null,0,"★★★★★"],[4,"s2",0],[5,"s2",3],[6,"s3",0],[7,"s3",3],[8,"s4",0]],
 f2:[[0,"s4",0],[2,"s3",2],[3,"s1",0],[4,"s2",0],[5,"s1",5],[6,"s3",5],[7,"s2",4],[8,"s5",0],[9,"s5",3.5]]},
oyun:function(D){
  var sil = {}, puanlar = 0, bitti = false;
  var e = D.ekran('<style>'+css+'</style><h2>Beş yıldız almaya çalış.</h2><p class="ak" aria-live="polite">Bu senin özgeçmişin. Bir satıra dokunursan silinir, yeniden dokunursan geri gelir. Program neden puan kırıyor?</p><div class="cv"><div class="pn k"><h3>Yazılım mühendisi adayı</h3>'+S.map(function(s, i){ return '<button class="str" data-i="'+i+'">'+s[0]+'</button>'; }).join("")+'</div><div><div class="yl" aria-live="polite"></div><p class="gor pu" style="margin-top:10px"></p></div></div><p class="gor">Puanlar canlandırmadır. Kırılan kelimeler Reuters haberinden alındı.</p>', {});
  function puan(){ var p = 5; S.forEach(function(s, i){ if(!sil[i]) p -= s[1]; }); if(sil[0]) p -= 1.5; if(sil[1]) p -= 1; if(sil[4]) p -= 1; return Math.max(1, Math.min(5, p)); }
  function ciz(){ var p = puan(), t = ""; for(var i=1;i<=5;i++) t += '<i class="'+(p >= i-.3 ? "dol" : "")+'">★</i>'; D.$(".yl", e).innerHTML = t; D.$(".pu", e).textContent = p.toFixed(1).replace(".", ",")+" / 5"; return p; }
  D.$$(".str", e).forEach(function(b){ b.onclick = function(){ var i = +b.dataset.i, once = puan(); sil[i] = !sil[i]; b.classList.toggle("sil", !!sil[i]); var p = ciz(), ak = D.$(".ak", e);
    ak.textContent = p > once ? "Puan arttı. Sildiğin satır işini kötü yaptığını mı gösteriyordu?" : p < once ? "Puan düştü." : "Program buna aldırmadı.";
    if(p >= 4.9 && !bitti){ bitti = true; ak.textContent = "Beş yıldız. Sildiklerine bir daha bak."; var d = D.ekle(e, '<button class="d gel">Bu hâliyle gönder</button>'); d.onclick = function(){ D.bitir("Kendini sildin, beş yıldız aldın.", "Beş yıldıza ulaşmak için kadın olduğunu belli eden her satırı sildin. Mühendisliğin hiç değişmemişti."); }; }
  }; });
  ciz();
},
soru:{b:"Böyle bir program düzeltilebilir mi?", p:"", arka:"s2", sn:1, sec:[
 ["Evet, sorunlu kelimeleri temizleriz","Bulup çıkarınca biter.","Mühendisler bunu denedi.","İki kelimeyi temizlediler. Programın aynı bilgiyi başka bir ipucundan çıkarmayacağına kimse söz veremedi."],
 ["Hayır, geçmişten öğreniyorsa geçmişi tekrarlar","On yıllık kâğıtlar değişmez.","Geçmişe bakan, geleceği de ona benzetir.","Yine de veri seçilebilir, eksik olan eklenebilir. Zor olan, neyin eksik olduğunu fark etmek."],
 ["İnsanlar seçsin","Makineye gerek yok.","O on yılı da insanlar seçmişti.","Program kendi başına kötü değildi, insanların alışkanlığını gösterdi. Aynaya kızmak yüzümüzü değiştirmiyor."]]},
sonArka:"s5",
koru:[["Nereden öğrendi?","Bir programın önyargısı çoğu zaman kendisine verilen örneklerdedir."],["Aynı kişiyi iki kez dene.","Tek bir kelime değişince sonuç değişiyorsa orada bir sorun var."],["Dolaylı ipucuna bak.","Kadın yazmasa da kulüp, okul ya da mahalle aynı şeyi söyleyebilir."]],
bilgi:"Olay, Reuters'ın 10 Ekim 2018 tarihli haberine ve beş kaynağının anlattıklarına dayanıyor. Amazon, aracın adayları değerlendirmek için kullanılmadığını söyledi; haberin kaynakları ise işe alımcıların önerilere baktığını, yalnız ona dayanmadığını anlattı. Projenin bitmesinin tek sebebi bu değildi: araç, işe uygun olmayan kişileri de öneriyordu. Özgeçmiş ve puanlar canlandırmadır.",
kaynak:[["Reuters haberi, Irish Times","https://www.irishtimes.com/business/technology/amazon-scraps-secret-ai-recruiting-tool-that-showed-bias-against-women-1.3658651"]]});
})();
