/* 4. bölüm: Detroit 2020. Öğrencinin işi: bulanık kareyi altı fotoğrafla karşılaştırmak */
(function(){
"use strict";
var css = ".tsh{display:grid;grid-template-columns:1.15fr 1fr;gap:18px;align-items:start}.kmr{position:relative;border-radius:8px;overflow:hidden;aspect-ratio:3/2}.kmr img{width:100%;height:100%;object-fit:cover;display:block}.alti{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.alti button{border:0;padding:0;border-radius:6px;overflow:hidden;aspect-ratio:1;background-size:300% 200%;outline:4px solid transparent;outline-offset:-4px}.alti button[aria-pressed=true]{outline-color:#fff}@media(max-width:760px),(max-width:1100px) and (orientation:portrait){.tsh{grid-template-columns:1fr}.kmr{aspect-ratio:16/9;max-height:30vh;width:100%}.alti{width:100%;max-width:50vh;margin:0 auto}}";
BOLUM({no:4, ad:"Bilgisayar “bu o” dedi.", alt:"Detroit, 2020. Bir baba, evinin önünde, kızlarının gözü önünde kelepçelendi. Suçu, bir programın verdiği isim olmaktı.", dugme:"Dosyayı aç", kapak:"s1",
medya:["s1","s3","s4","s5"], foto:["s2","p"], konum:{s1:"62%",s2:"68%",s3:"36%",s4:"72%",s5:"58%"},
kes:{
 f1:[[0,"s2",0],[2,"s2",0,null,0,"contrast(1.3) brightness(1.15)"],[3,"s4",0],[5,"p",0],[6,"s4",3],[8,"s4",5.2],[9,"p",0]],
 f2:[[0,"s1",0],[2,"s3",0],[3,"s4",1],[5,"s3",4],[6,"s2",0],[7,"p",0],[8,"s5",0],[9,null,0,"#300000|$"],[10,"s1",4.5]]},
oyun:function(D){
  var sec = -1;
  var e = D.ekran('<style>'+css+'</style><h2>Kameradaki kim?</h2><div class="tsh"><div class="kmr"><img src="v/s2.jpg" alt="Karanlık ve bulanık güvenlik kamerası karesi, yüz seçilmiyor"></div><div class="alti">'+[0,1,2,3,4,5].map(function(i){ return '<button data-i="'+i+'" aria-pressed="false" aria-label="'+(i+1)+'. fotoğraf" style="background-image:url(v/p.jpg);background-position:'+(i%3*50)+'% '+(i<3?0:100)+'%"></button>'; }).join("")+'</div></div><p class="ak" aria-live="polite">Programın verdiği isim bu altı kişinin içinde. Birini seç.</p><div class="ik kr"><button class="tb r" data-k="tut" disabled>Bu kişiyi tutukla</button><button class="tb" data-k="ara" disabled>Başka delil ara</button></div><button class="tb" data-k="hic">Bu görüntüden kimse seçilemez</button>', {});
  D.$$(".alti button", e).forEach(function(b){ b.onclick = function(){ sec = +b.dataset.i; D.$$(".alti button", e).forEach(function(x){ x.setAttribute("aria-pressed", x === b); }); D.$$(".kr .tb", e).forEach(function(x){ x.disabled = false; }); D.$(".ak", e).textContent = sec+1+". fotoğrafı seçtin. Neye bakarak?"; }; });
  D.$$("[data-k]", e).forEach(function(b){ b.onclick = function(){ var k = b.dataset.k; D.bitir(k === "tut" ? "Polis de tutukladı." : k === "hic" ? "Doğru cevap buydu." : "Polis aramadı.", k === "hic" ? "Sen en baştan söyledin: O görüntüden kimse seçilemezdi." : k === "tut" ? "Sen de bulanık bir kareden bir yüz seçtin. İnsan, seçenek verilince seçmek istiyor." : "Bir yüz seçtin ama durup başka delil istedin. O gün eksik olan buydu."); }; });
},
soru:{b:"Bu hatayı kim yaptı?", p:"", arka:"s3", sn:2, sec:[
 ["Program","Yanlış ismi o verdi.","Program bir isim verdi. Kararı vermedi.","Çıkan kâğıtta bunun kesin kimlik olmadığı ve tutuklamaya yetmeyeceği yazıyordu. Uyarıyı okuyup geçen insandı."],
 ["Dedektif","Uyarıyı okudu, yine de gitti.","Makine söyleyince soru sormak zorlaşıyor.","Başka bir delil aranmamıştı. Yeni kural bunu zorunlu tutuyor."],
 ["Bu programı alanlar","Kural koymadan kullandırdılar.","Kural, hatadan dört yıl sonra geldi.","Şehir programı yasaklamadı, sınır koydu: yalnız ağır suçlarda, yanında bağımsız delille."]]},
sonArka:"s5",
koru:[["Eşleşme, delil değildir.","“Sistem öyle diyor” cümlesinin arkasından “başka ne var?” diye sor."],["Uyarıyı oku.","Çoğu sistem yanılabileceğini bir köşede yazar."],["En çok kimde yanılıyor?","Bir programın doğruluğu herkes için aynı olmayabilir."]],
bilgi:"Olay gerçek. Hırsızlık 2018'de oldu, tutuklama 9 Ocak 2020'de. Gözaltında yaşananlar, babanın dava dilekçesindeki anlatımıdır; şehir bazı ayrıntıları kabul etmedi ve uzlaşmada kusur üstlenmedi. Dosya 23 Ocak 2020'de düştü, 28 Haziran 2024'te 300.000 dolarlık uzlaşmaya varıldı. Bu, kamuoyuna yansıyan ilk örnektir, ilk örnek olduğu kesin değildir. Kimsenin gerçek fotoğrafını kullanmadık.",
kaynak:[["ACLU dava sayfası","https://www.aclu.org/cases/williams-v-city-of-detroit-face-recognition-false-arrest"],["Eşleşme kâğıdı","https://assets.aclu.org/live/uploads/2024/06/MSP-Investigative-Lead-Report.pdf"],["AP, CBS","https://www.cbsnews.com/detroit/news/detroit-will-300000-to-man-wrongly-accused-of-theft/"]]});
})();
