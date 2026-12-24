/* yeni son: ortak iskelet ../kural.js */
window.YENI = {kim:[["Sanatçı","Yapay görüntüyü yarışmaya soktu."],["Jüri","Güzelliğine baktı, sormadı."],["Düzenleyenler","Kuralı baştan açık yazmadılar."]], suc:["Suçlu sanatçı.","Suçlu jüri.","Suçlu, düzenleyenler."],
onkes:[[[0,"s1",0]],[[0,"s3",0]],[[0,"s3",2]]],
kes:[[0,"s3",0],[2,"q1",0],[4,null,0,"Gerçek bir fotoğraf."],[5,"q1b",0],[6,"s3",0],[7,"q1",0]],
ad:"Çekilmemiş fotoğraf", dosya:"cekilmemis-fotograf", foto:["s3","Londra, 2023","Başka yarışma, 2024"], ucuncu:"Tarif eden ressam",
bas:"Yapay zekâyla yapılan iş,", son:"yarışmaya girebilir.",
cip:[["çok beğenilirse",["birinci seçildi","halk seçti"]],["jüri fark ederse",["tartışmalı","fark edilmedi"]],["nasıl yapıldığı altına yazılırsa",["satır yok","satır yok"]]],
kendi:["Birinde yapay görüntü fotoğraf dalını, birinde gerçek fotoğraf yapay zekâ dalını kazandı. Senin kuralın bu karışıklığı önler miydi?","Önlerdi","Yine karışırdı","Bakan herkes neye baktığını bildi.","Yine karıştı."],
is:{dugme:"Üç etiket de sen yaz", f:function(D, el, bitti){
  var S = ["Fotoğrafı sen çektin, gökyüzünü program değiştirdi.","Sen tarif ettin, resmi makine çizdi.","Şiiri sen yazdın, başlığını makine buldu."], E = ["Ben yaptım","Birlikte yaptık","Makine yaptı"], n = {};
  el.innerHTML = '<div class="etl">'+S.map(function(s, i){ return '<div role="group" aria-label="'+s+'"><p>'+s+'</p>'+E.map(function(x, j){ return '<button data-r="'+i+'" data-j="'+j+'" aria-pressed="false">'+x+'</button>'; }).join("")+'</div>'; }).join("")+'</div>';
  D.$$("[data-r]", el).forEach(function(b){ b.onclick = function(){ D.$$('[data-r="'+b.dataset.r+'"]', el).forEach(function(x){ x.setAttribute("aria-pressed", x === b); }); n[b.dataset.r] = 1; if(Object.keys(n).length === 3 && !D.$(".d", el)){ D.ekle(el, '<p class="msj">Yanındaki aynı etiketleri mi yazardı?</p>'); D.ekle(el, '<button class="d gel">Devam</button>').onclick = bitti; } }; });
}},
itiraz:[{s:"Yine de yazılsın.", b:"Ressamın emeği bir etikete takılır.", kim:"anne", yaz:"Her durumda yazılır."},{s:"Eli tutmayan yazmasın.", b:"Herkes kendini istisna sayar.", kim:"kapi", yaz:"Eli tutmayanlar yazmaz."},{s:"Kimin ne yaptığı tek tek yazılsın.", b:"Uzun etiketi kimse okumaz.", kim:"bos", yaz:"Kim ne yaptı, tek tek yazılır."}],
oder:["Eli fırça tutmayan ressam","Sabahı bekleyip çeken fotoğrafçı"],
ogretmen:"Dayandığı ilke: şeffaflık ve emek. Öğrenci, güzel bir işin de dürüst bir etikete ihtiyacı olduğunu kendi bulur. Okulunuzdaki resim ya da şiir yarışması için gerçek bir etiket yazdırabilirsiniz.",
bilgi:"Flamingo olayı da gerçek: Haziran 2024’te 1839 Awards yarışmasının yapay zekâ dalında halk oylamasını kazandı, jüri üçüncülüğü verdi; fotoğrafçı gerçeği açıklayınca yarışma dışı kaldı. Buradaki flamingo o fotoğraf değildir, yapay zekâyla hazırlanmış bir örnektir. Kuralını değiştiren yarışma World Press Photo’dur (Kasım 2023).",
kaynak:[["Flamingo, Smithsonian","https://www.smithsonianmag.com/smart-news/how-a-real-photo-of-a-flamingo-won-an-artificial-intelligence-photography-competition-180984558/"],["World Press Photo","https://www.worldpressphoto.org/news/2023/could-an-ai-generated-image-win-the-world-press-photo-contest"]]};
