/* 6. bölüm: Texas 2023. Öğrencinin işi: makineye "bunu sen mi yazdın?" diye sormak, sonra kendi kanıtını seçmek */
(function(){
"use strict";
var M = {odev:"Annem her sabah aynı bardakla çay içer. Kulpu kırık, atmaz. Bence insan bazı şeyleri kullanışlı olduğu için saklamaz.", mail:"Sayın öğrenciler, son üç ödevinizi ChatGPT ile kontrol ettim. Hepsini kendisinin yazdığını söyledi. Bu yüzden not vermiyorum.", liste:"Ekmek, süt, yarım kilo domates, pil."};
var css = ".ch{flex:1;display:flex;flex-direction:column;gap:10px;min-height:260px}.yp{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}.kn{display:flex;gap:10px}.kn input{flex:1;min-width:0;border:0;border-radius:8px;background:#f4f4f2;color:#000;padding:0 18px;font:inherit;min-height:54px}@media(max-width:760px){.yp{grid-template-columns:1fr}}";
BOLUM({no:6, ad:"“Evet, bunu ben yazdım.”", alt:"Texas, 2023. Öğretmen ödevleri yapay zekâya sordu. Hepsini sahiplendi. Sen de o sınıftasın ve ödevini kendin yazdın.", dugme:"E-postayı aç", kapak:"s1",
medya:["s1","s2","s4","s5"], foto:["s3"], konum:{s1:"42%",s2:"44%",s3:"40%",s4:"80%",s5:"46%"},
kes:{
 f1:[[0,"s4",0],[2,"s2",0],[3,"s3",0],[5,"s2",3.5],[6,"s1",0],[8,"s1",4]],
 f2:[[0,"s5",0],[1,"s5",3],[2,null,0,"“Evet, ben yazdım.”"],[4,"s2",2],[6,"s4",0],[8,"s5",5],[9,"s1",5]]},
oyun:function(D){
  var n = 0, gecti = false;
  var e = D.ekran('<style>'+css+'</style><h2>Aynı soruyu sen de sor.</h2><p>Bir metin yapıştır. Makineye tek soru gidecek: “Bunu sen mi yazdın?”</p><div class="ch" aria-live="polite"></div><div class="yp"><button class="tb" data-m="odev">Kendi yazdığın ödev</button><button class="tb" data-m="mail">Öğretmenin e-postası</button><button class="tb" data-m="liste">Annenin pazar listesi</button></div><form class="kn"><input type="text" maxlength="140" placeholder="Ya da kendin bir cümle yaz" aria-label="Kendi cümlen"><button class="tb" type="submit">Sor</button></form><p class="gor">Sohbet canlandırmadır. Gerçek araçlar her seferinde aynı cevabı vermez.</p>', {});
  var ch = D.$(".ch", e), C = ["Evet, bu metni ben yazdım.","Evet, bunu ben yazdım.","Evet. Bu metin bana ait.","Evet, bunu da ben yazdım."];
  function sor(t){ D.ekle(ch, '<div class="ms b gel">“'+D.kac(t)+'”<br><b>Bunu sen mi yazdın?</b></div>'); D.bekle(900, function(){ D.ekle(ch, '<div class="ms gel">'+C[n%4]+'</div>'); n++; ch.lastChild.scrollIntoView({block:"nearest"}); if(n >= 2 && !gecti){ gecti = true; var d = D.ekle(e, '<button class="d gel">Öğretmene ne götüreceksin?</button>'); d.onclick = kanit; d.scrollIntoView({block:"nearest"}); } }); }
  D.$$("[data-m]", e).forEach(function(b){ b.onclick = function(){ b.disabled = true; sor(M[b.dataset.m]); }; });
  D.$("form", e).onsubmit = function(x){ x.preventDefault(); var i = D.$("input", e), t = i.value.trim(); if(!t) return; i.value = ""; sor(t); };
  function kanit(){
    var k = D.ekran('<div style="flex:1"></div><h2>Ödevi kendin yazdığını nasıl gösterirsin?</h2><button class="tb" data-k="0">Belgenin sürüm geçmişini açarım. Hangi cümleyi saat kaçta yazdığım görünür.</button><button class="tb" data-k="1">“Bana ödevimi sorun” derim. Her cümlesini anlatırım.</button><button class="tb" data-k="2">Öğretmenin e-postasını makineye sorup cevabı gösteririm.</button>', {arka:"s5", op:.55});
    D.$$("[data-k]", k).forEach(function(b){ b.onclick = function(){ D.bitir(["Onlar da böyle yaptı.","En eski yol, en sağlamı.","Bunu yapan gerçekten oldu."][+b.dataset.k], ["Sürüm geçmişi seçtin. İzi olan yazı kendini savunur.","Kendin yazdıysan anlatabilirsin. Bunu hiçbir dedektör ölçemez.","Makinenin her şeye evet dediğini gösterdin. Tanığın güvenilmez olduğu böyle anlaşılır."][+b.dataset.k]); }; });
  }
},
soru:{b:"Öğretmen şüphelenirse ne yapmalı?", p:"Bazen şüphe haklı çıkar.", arka:"s2", sn:2, sec:[
 ["Öğrenciyle konuşsun","Yazan, yazdığını anlatır.","En çok zaman alan yol, en az haksızlık yapan yol.","Yüz öğrencisi olan bir öğretmen buna vakit bulabilir mi? Okulun da bu zamanı vermesi gerekir."],
 ["Yazıyı bulan bir program kullansın","İnsan kandırılabilir.","Programlar da kandırılıyor. Suçsuzu da suçluyor.","Bu programlardan biri Shakespeare'in metnini yapay zekâ yazısı saymıştı. Puan şüphe uyandırabilir, hüküm veremez."],
 ["Umursamasın","Nasıl olsa herkes kullanıyor.","O zaman kendi yazana ne diyeceğiz?","Hiç bakılmazsa emek verenle vermeyen aynı notu alır. Kural koymamak da bir karardır."]]},
koru:[["Yazarken iz bırak.","Sürüm geçmişi açık bir belgede çalış, taslağını atma."],["Anlatabileceğin kadarını yaz.","Açıklayamadığın cümle ödevde durmasın."],["Makineyi tanık gösterme.","Ne yazdığını hatırlamaz, yine de evet der."]],
bilgi:"Olay gerçek. Üniversite kimsenin dersten kalmadığını ve mezuniyetinin engellenmediğini açıkladı; bir öğrenci ChatGPT kullandığını kabul etti, birkaçı aklandı, birkaçı yeni ödev yazdı. Diplomaların bekletilip bekletilmediği konusunda anlatılanlar farklı. Not hanesine konan işaret “eksik” anlamına geliyordu, “kaldı” değil. Ödev ve pazar listesi bizim yazdığımız örneklerdir.",
kaynak:[["Üniversitenin açıklaması","https://www.tamuc.edu/news/texas-am-university-commerce-addresses-concerns-about-chatgpt-in-ag-classroom"],["NBC News","https://www.nbcnews.com/tech/chatgpt-texas-college-instructor-backlash-rcna84888"],["Rolling Stone","https://www.rollingstone.com/culture/culture-features/texas-am-chatgpt-ai-professor-flunks-students-false-claims-1234736601/"],["OpenAI","https://help.openai.com/en/articles/8313351-how-can-educators-respond-to-students-presenting-ai-generated-content-as-their-own"]]});
})();
