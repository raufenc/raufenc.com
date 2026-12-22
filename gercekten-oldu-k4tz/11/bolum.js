/* 11. bölüm: Londra 2023. Öğrencinin işi: jüri olup en iyi fotoğrafı seçmek, sonra kaçının gerçek olduğunu söylemek */
(function(){
"use strict";
var css = ".dort{display:grid;grid-template-columns:1fr 1fr;gap:10px;flex:1}.dort button{border:0;padding:0;background:#111;border-radius:6px;overflow:hidden;outline:5px solid transparent;outline-offset:-5px;min-height:200px;position:relative}.dort i{position:absolute;inset:0;background-size:cover;background-position:center;transition:transform .5s}.dort button:hover i{transform:scale(1.03)}.dort button[aria-pressed=true]{outline-color:#fff}.say{display:flex;gap:8px;flex-wrap:wrap}.say .tb{min-width:66px;text-align:center;font-size:1.3rem}@media(max-width:760px){.dort button{min-height:150px}.say{gap:6px;flex-wrap:nowrap}.say .tb{min-width:0;flex:1;padding:14px 0}}";
var A = ["Göl kenarında ağını toplayan balıkçı","Çamaşırların altında koşan çocuklar","Tren camına yansıyan yüz","Hamur açan eller"];
BOLUM({no:11, ad:"Birinci oldu. Ödülü almadı.", alt:"Londra, 2023. Bir sanatçı, fotoğraf yarışmasında birinci olan eserini sahnede geri çevirdi.", dugme:"Jüriye katıl", kapak:"s4",
medya:["s1","s3","s4","s5"], foto:["s2","f1","f2","f3","f4"], oyunda:["f1","f2","f3","f4"], konum:{s1:"50%",s2:"50%",s4:"50%",s5:"50%"},
kes:{
 f1:[[0,"s1",0],[2,"s2",0],[4,"s4",0],[6,"s4",3],[7,"s1",4],[8,"f1",0],[8,"f3",0,null,1.1],[8,"f4",0,null,2.1]],
 f2:[[0,"s5",0],[1,"s2",0],[2,"s4",1],[3,"s1",2],[4,"s1",5.5],[5,"s3",0],[6,"s3",4],[7,"s2",0],[8,"s5",4],[9,"s3",6]]},
oyun:function(D){
  var sec = -1;
  var e = D.ekran('<style>'+css+'</style><h2>Ödül hangisinin?</h2><div class="dort">'+A.map(function(a, i){ return '<button data-i="'+i+'" aria-pressed="false" aria-label="'+a+'"><i style="'+D.foto("f"+(i+1))+'"></i></button>'; }).join("")+'</div><div class="ad2"><p class="gor">En iyi bulduğuna dokun.</p></div>', {});
  D.$$(".dort button", e).forEach(function(b){ b.onclick = function(){ var ilk = sec < 0; sec = +b.dataset.i; D.$$(".dort button", e).forEach(function(x){ x.setAttribute("aria-pressed", x === b); });
    if(ilk){ D.$(".ad2", e).innerHTML = '<div class="gel" style="display:grid;gap:12px"><p>Peki bu dördünden kaçını bir insan, bir kamerayla çekti?</p><div class="say">'+[0,1,2,3,4].map(function(n){ return '<button class="tb" data-n="'+n+'">'+n+'</button>'; }).join("")+'</div></div>'; D.$$("[data-n]", e).forEach(function(x){ x.onclick = function(){ D.bitir(x.dataset.n === "0" ? "Bildin. Hiçbirini." : "Hiçbirini.", "Ödülü “"+A[sec]+"” karesine verdin. Dördünü de yapay zekâ hazırladı. Bunu öğrenince kararın değişti mi?"); }; }); D.$(".ad2", e).scrollIntoView({block:"nearest"}); }
  }; });
},
soru:{b:"Yapay zekâ görüntüsü fotoğraf yarışmasına girsin mi?", p:"", arka:"s3", sn:2, sec:[
 ["Girsin","Önemli olan sonuç.","O zaman kameranın önünde bekleyene ne diyeceğiz?","Bir fotoğraf, birinin orada olduğunu da söyler. Sis bastırmadan göle inen biri vardı, ya da yoktu."],
 ["Ayrı dalda yarışsın","İkisi başka iş.","Sanatçının dediği de buydu.","Resim ile fotoğraf nasıl ayrı yarışıyorsa bu da ayrı yarışabilir. Zor olan, karışık olanları ayırmak."],
 ["Girsin ama nasıl yapıldığı yazılsın","Saklamak yok.","Yazınca bile anlaşamadılar.","Bu olayda sanatçı söylediğini, düzenleyenler yanıltıldıklarını anlatıyor. Kural baştan açık yazılmazsa iyi niyet yetmiyor."]]},
sonArka:"s2",
koru:[["Beğenmeden önce değil, inanmadan önce sor.","Güzel olması, yaşandığını göstermez."],["Kendi işine de yaz.","Yapay zekâ kullandıysan altına bir satır ekle."],["Emeğin nerede olduğunu gör.","Beklemek mi, tarif etmek mi, seçmek mi? Üçü ayrı iş."]],
bilgi:"Olay gerçek. Yarışma, Sony Dünya Fotoğraf Ödülleri'nin herkese açık bölümüydü; eser oradaki dallardan birinde birinci oldu, yarışmanın genel birincisi değildi. Sanatçı, yapay zekâ kullandığını önceden söylediğini; düzenleyenler ise bunu bildiklerini ama yanıltıldıklarını anlatıyor. Gerçek eseri göstermiyoruz: filmdeki iki kadın görüntüsü bizim hazırladığımız ayrı bir karedir. Jüri fotoğraflarının dördü de yapay zekâ ürünüdür.",
kaynak:[["Sanatçının kendi sayfası","https://www.eldagsen.com/sony-world-photography-awards-2023/"],["The Art Newspaper","https://www.theartnewspaper.com/2023/04/18/the-camera-never-lies-creator-of-ai-image-rejects-prestigious-photo-award"],["Irish Times","https://www.irishtimes.com/culture/art/2023/04/18/photographer-refuses-prestigious-award-after-admitting-image-was-ai-generated"]]});
})();
