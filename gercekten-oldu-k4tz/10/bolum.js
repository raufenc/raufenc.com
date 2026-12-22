/* 10. bölüm: Baltimore 2024. Öğrencinin işi: sınıf grubuna düşen kayıt karşısında ne yapacağını seçmek */
(function(){
"use strict";
var GR = [["Mia","Bunu dinlediniz mi??? Müdür!!!"],["Jay","Oha. Resmen onun sesi."],["Mia","Herkese yollayın, saklayamasınlar"],["Noah","Ben 40 kişiye attım"],["Ava","Yarın okula gitmiyorum"],["Jay","Evinin adresini bulan var"],["Mia","Sen niye susuyorsun?"]];
var css = ".gk{display:grid;grid-template-columns:1.4fr 1fr;gap:22px;flex:1}.gs{display:flex;flex-direction:column;gap:9px;justify-content:flex-end;min-height:300px;max-height:52vh;overflow:hidden}.kyd{display:flex;align-items:center;gap:3px;height:42px}.kyd i{width:4px;background:#fff;border-radius:2px}@media(max-width:760px),(max-width:1100px) and (orientation:portrait){.gk{grid-template-columns:1fr;gap:12px}.gs{min-height:200px;max-height:36vh}.gk .bz{font-size:3.2rem}}@media(min-width:761px) and (max-width:1100px) and (orientation:portrait){.gs{max-height:46vh}}";
BOLUM({no:10, ad:"Müdürün sesiydi. Müdür konuşmamıştı.", alt:"Baltimore, 2024. Bir ses kaydı, yarım saatte bütün okula yayıldı. Şimdi senin telefonunda.", dugme:"Grubu aç", kapak:"s1",
medya:["s1","s2","s4","s5"], foto:["s3","s6"], konum:{s1:"48%",s2:"42%",s3:"62%",s4:"66%",s5:"62%",s6:"72%"},
kes:{
 f1:[[0,"s4",0],[1,"s5",0],[3,"s3",0],[4,"s2",0],[6,"s1",0],[8,"s3",0]],
 f2:[[0,null,0,"#27000|paylaşım"],[1,"s2",2],[2,"s2",5],[3,"s6",0],[5,"s3",0],[7,"s5",1],[9,"s4",3],[10,null,0,"Ses sahteydi."],[11,null,0,"Tehditler gerçekti."]]},
oyun:function(D){
  var n = 214, i = 0, art = 1, sordu = false, son = false, h = ""; for(var k=0;k<26;k++) h += '<i style="height:'+(8+Math.abs(Math.sin(k*1.7)*Math.cos(k*.6))*34)+'px"></i>';
  var e = D.ekran('<style>'+css+'</style><div class="gk"><div class="gs" aria-live="polite"><div class="ms"><small>Mia</small><div class="kyd">'+h+'</div>Müdür kaydı, 0:42</div></div><div style="display:grid;gap:12px;align-content:end"><div class="bz">214</div><p class="gor">kişi paylaştı</p><button class="tb" data-a="ilet">Kaydı ilet</button><button class="tb" data-a="sor">“Bunu kim kaydetmiş?” diye sor</button><button class="tb" data-a="sus">Hiçbir şey yazma</button><button class="tb" data-a="haber">Güvendiğin bir öğretmene göster</button></div></div><p class="gor">Grup konuşması canlandırmadır. Kaydın içeriğini dinletmiyoruz.</p>', {});
  var gs = D.$(".gs", e), bz = D.$(".bz", e);
  function yaz(kim, t, ben){ D.ekle(gs, '<div class="ms gel'+(ben ? " b" : "")+'">'+(ben ? "" : "<small>"+kim+"</small>")+t+'</div>'); while(gs.children.length > 2 && gs.children[0].getBoundingClientRect().top < gs.getBoundingClientRect().top) gs.removeChild(gs.children[1]); }
  D.tekrar(180, function(){ if(son) return; n = Math.round(n+art*(3+n*.011)); bz.textContent = n.toLocaleString("tr-TR"); if(n > 26500){ son = true; D.$$(".tb", e).forEach(function(b){ b.disabled = true; }); yaz("Noah","Haberlere çıktık!!!"); D.bekle(1800, function(){ D.bitir("Sen seçmeden kayıt yayıldı.", sordu ? "“Bunu kim kaydetmiş?” diye soran bir tek sendin." : "Grupta kimse kaydın nereden geldiğini sormadı."); }); } });
  function sira(){ if(son || i >= GR.length) return; yaz(GR[i][0], GR[i][1]); i++; D.bekle(2300, sira); } D.bekle(1200, sira);
  D.$$("[data-a]", e).forEach(function(b){ b.onclick = function(){ if(son) return; var a = b.dataset.a; b.disabled = true;
    if(a === "sor"){ sordu = true; yaz("", "Bunu kim kaydetmiş? Nereden geldi?", true); D.bekle(1400, function(){ yaz("Mia","Ne fark eder ki, sesi belli"); }); return; }
    if(a === "sus"){ D.bekle(900, function(){ yaz("Mia","Görüldü attı. Müdürün tarafında."); }); return; }
    son = true; if(a === "ilet"){ yaz("", "Müdür kaydı, 0:42", true); D.bekle(1500, function(){ D.bitir("Sen de ilettin. 27.000 kişi gibi.", "Kaydı sen de ilettin. Kötü niyetin yoktu, öbürlerinin çoğunun da yoktu."); }); }
    else { yaz("", "Hocam bunu gördünüz mü? Doğru mu bilmiyorum.", true); D.bekle(1600, function(){ D.bitir("Bir kişi durdu.", "İletmedin, doğru mu diye bir büyüğe sordun. "+(sordu ? "Gruba da en iyi soruyu sen sordun." : "Kaydı bilen ilk yetişkinler de aynısını yapmalıydı.")); }); }
  }; });
},
soru:{b:"Kaydı iletenler suçlu mu?", p:"Çoğu, doğru olduğunu sanıyordu.", arka:"s1", sn:2, sec:[
 ["Hayır, kandırıldılar","Suçlu, kaydı yapan.","Kandırıldılar. Yine de tehditleri büyüten onlardı.","Sahteyi bir kişi yaptı, ama eve polis dikilmesine tek kişinin gücü yetmezdi."],
 ["Evet, sormadan yaydılar","İletmek de bir davranış.","İyi niyet, sonucu geri almıyor.","Yirmi yedi bin kişiden kaçı “Bu nereden çıktı?” diye sordu? Bir soru zinciri kırabilirdi."],
 ["En çok yetişkinler","İlk alan üç kişi okul çalışanıydı.","İlk kapı onlardaydı.","Kaydı bir öğretmen bir öğrenciye geçirdi. Bazıları da doğrulanmadan müdürü herkesin önünde kınadı."]]},
sonArka:"s2",
koru:[["Nereden geldi?","İlk paylaşan belli değilse beklemek en doğrusu."],["Kızdıysan bekle.","En hızlı yayılan şey, seni en çok kızdıran şeydir."],["Sesi duymak yetmez.","Tanıdığın ses, söylediği anlamına gelmiyor artık."]],
bilgi:"Olay gerçek. Paylaşım sayısı basına yansıyan en düşük rakamdır. Mahkûm edilen kişi suçu kabul etmedi; savcının elindeki delillerin yeterli olduğunu kabul eden bir anlaşma yaptı ve okul düzenini bozmaktan dört ay hapis cezası aldı. Öbür suçlamalar düştü. Kişilerin adını yazmadık, kaydın içeriğini anlatmadık.",
kaynak:[["Education Week","https://www.edweek.org/technology/deepfakes-expose-public-school-employees-to-new-threats/2024/05"],["CNN haberi","https://keyt.com/news/national-world/cnn-national/2024/04/26/a-school-principal-faced-threats-after-being-accused-of-offensive-language-on-a-recording-now-police-say-it-was-a-deepfake-2/"],["CBS Baltimore","https://www.cbsnews.com/amp/baltimore/news/maryland-pikesville-principal-ai-voice-impersonation-trial"]]});
})();
