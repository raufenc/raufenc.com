/* yeni son: ortak iskelet ../kural.js */
window.YENI = {kim:[["Araştıran avukat","Makineye güvendi, açıp bakmadı."],["İmzayı atan ortağı","Okumadan imzaladı."],["Sohbet robotunu yapan şirket","“Gerçek” diyen onların ürünü."]], suc:["Suçlu avukat.","Suçlu, imzayı atan.","Suçlu, robotu yapan şirket."],
onkes:[[[0,"s2",0]],[[0,"s4",0]],[[0,"s2",3]]],
kes:[[0,"s2",0],[2,"s4",0],[3,"q1",0],[5,null,0,"#1300"],[6,"q1",0],[7,null,0,"Dosyalar yine doldu."]],
ad:"Olmayan davalar", dosya:"olmayan-davalar", foto:["s2","New York, 2023","Dünya, 2026"], ucuncu:"Bekleyen kadın",
bas:"Yapay zekâ bir kaynak gösterirse,", son:"altına imza atılmaz.",
cip:[["makineye “emin misin?” demeden",["makine evet dedi","makine hep emin"]],["numarasına bakmadan",["numarası vardı","numarası vardı"]],["açıp kendin okumadan",["açan olmadı","açan olmadı"]]],
kendi:["Uydurma davaların adı, numarası, hâkimi vardı. Makine “gerçek” demişti. Kimse açıp okumamıştı. Senin kuralın imzayı durdurur muydu?","Durdururdu","Yine imzalanırdı","İmza atılmadı.","İmza yine atıldı."],
is:{dugme:"Şimdi sen imzala", f:function(D, el, bitti){
  var ger = [1,0,1,0,1], sn = 25, sahte = 0, ok = 0, kal = 5, bek = 0;
  el.innerHTML = '<p class="msj" aria-live="polite">Duruşmaya <b class="sn">25</b> saniye var. Açmak zaman alıyor, imzalamak almıyor.</p><div class="dosya">'+ger.map(function(x, i){ return '<div class="ds"><span>'+(i+1)+'. kaynak</span><button data-a="'+i+'">Aç</button><button data-m="'+i+'">İmzala</button></div>'; }).join("")+'</div>';
  function son(){ clearInterval(t); D.$(".msj", el).textContent = (sahte ? sahte+" uydurma davanın altında artık senin imzan var." : "Uydurma hiçbir davaya imza atmadın.")+(kal ? " "+kal+" dosya da masada kaldı." : ""); D.$(".dosya", el).inert = true; D.ekle(el, '<button class="d gel">Devam</button>').onclick = bitti; }
  function bit(i, m){ var d = D.$$(".ds", el)[i]; d.classList.add("bt"); D.$$("button", d).forEach(function(b){ b.remove(); }); D.ekle(d, '<em>'+m+'</em>'); if(!--kal) son(); }
  var t = D.tekrar(1000, function(){ sn--; var e = D.$(".sn", el); if(e) e.textContent = sn; if(sn <= 0 && kal) son(); });
  D.$$("[data-m]", el).forEach(function(b){ b.onclick = function(){ var i = +b.dataset.m; if(ger[i]) ok++; else sahte++; bit(i, "İmzalandı"); }; });
  D.$$("[data-a]", el).forEach(function(b){ b.onclick = function(){ if(bek) return; bek = 1; var i = +b.dataset.a; b.textContent = "Aranıyor"; D.$$("button", b.parentNode).forEach(function(x){ x.disabled = true; }); D.bekle(3200, function(){ bek = 0; if(sn <= 0) return; if(ger[i]){ ok++; bit(i, "Okudun, gerçek"); } else bit(i, "Böyle bir dava yok"); }); }; });
}},
itiraz:[{s:"Okuyamadığını yazma, az kararla git.", b:"Kadının dosyası zayıf kalır.", kim:"anne", yaz:"Okumadığını yazma."},{s:"Acele işte makineye güvenilsin.", b:"Uydurma dava, en çaresiz olana düşer.", kim:"kapi", yaz:"Acele işler hariç."},{s:"Okunmayanın yanına “okunmadı” yazılsın.", b:"Hâkim o satırları hiç ciddiye almaz.", kim:"bos", yaz:"Okunmayan işaretlenir."}],
oder:["Evinden çıkarılacak kadın","Uydurma davayla kaybeden biri"],
ogretmen:"Dayandığı ilke: doğruluk ve hesap verebilirlik. Öğrenci, uyarıyı bilmenin yetmediğini, imzanın “ben baktım” demek olduğunu kendi bulur. Ödevde kaynak göstermeyi de buradan konuşabilirsiniz.",
bilgi:"1.300 sayısı, mahkeme belgelerindeki yapay zekâ uydurmalarını sayan bir araştırmacının Nisan 2026’daki listesindendir; listeye yeni olaylar ekleniyor. Amerikan Barolar Birliği’nin 2024 tarihli görüşü, işe göre uygun ölçüde bağımsız kontrol ister; bağlayıcı kanun değildir.",
kaynak:[["1.300 olay, heise","https://heise.de/-11257675"],["Barolar Birliği görüşü","https://thebarexaminer.ncbex.org/article/fall-2024/generative-artificial-intelligence-tools/"]]};
