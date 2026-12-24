/* yeni son: ortak iskelet ../kural.js */
window.YENI = {kim:[["Okul","Kamerayı sınıfa o koydu."],["Programı satan şirket","Yüzden duygu okunur dedi."],["Buna izin verenler","Sınırını çizmediler."]], suc:["Suçlu okul.","Suçlu, programı satan.","Suçlu, izin verenler."],
onkes:[[[0,"s1",0]],[[0,"s2",0]],[[0,"s4",0]]],
kes:[[0,null,0,"İsveç"],[1,"q1",0],[3,"q1",0],[5,null,0,"Yine de ceza."],[6,"q1",0]],
ad:"Puanlayan kamera", dosya:"puanlayan-kamera", foto:["s1","Çin, 2018","İsveç, 2019"], ucuncu:"Soran baba",
bas:"Sınıfa kamera konacaksa,", son:"kimse izlenemez.",
cip:[["izin alınmadan",["okul karar verdi","izin vardı"]],["nota katılmayacağı söylenmeden",["nota katılmıyor","yalnız yoklama"]],["daha hafif bir yol denenmeden",["öğretmen vardı","öğretmen vardı"]]],
kendi:["Birinde nota katılmadığı söylendi, birinde izin alındı. İkisinde de öğrenciler izlendi. Senin kuralın kamerayı indirir miydi?","İndirirdi","Yine izlenirlerdi","İki duvar da boş kaldı.","Kamera yine açıldı."],
is:{dugme:"Şimdi kamerayı sen ayarla", f:function(D, el, bitti){
  var S = [["Duyguyu puanlar","Artık esneyebilirsin."],["Yüzü tanır","Artık kim olduğunu bilmiyor."],["Kaydı saklar","Yarın kimse geri dönüp bakamaz."],["Başkasına gönderir","Görüntün okulda kalıyor."],["Yoklama alır","Bunu öğretmen de yapar."]], n = 5;
  el.innerHTML = '<p class="msj" aria-live="polite">Bu kamera beş iş yapıyor. Dokun, istemediğini kapat.</p><div class="cipler">'+S.map(function(s, i){ return '<button class="cip isl" aria-pressed="true" data-s="'+i+'">'+s[0]+'</button>'; }).join("")+'</div><div class="sr" hidden><button class="d">Böyle kalsın</button></div>';
  D.$$("[data-s]", el).forEach(function(b){ b.onclick = function(){ var a = b.getAttribute("aria-pressed") === "true"; b.setAttribute("aria-pressed", !a); n += a ? -1 : 1; D.$(".sr", el).hidden = false; D.$(".msj", el).textContent = n === 0 ? "Hepsini kapattın. Geriye boş bir duvar kaldı." : a ? S[+b.dataset.s][1] : "Geri açtın. Bir sebebin var mı?"; }; });
  D.$(".d", el).onclick = bitti;
}},
itiraz:[{s:"Kamera olmasın, koridorda öğretmen dursun.", b:"Öğretmenin görmediği köşe yine kalır.", kim:"anne", yaz:"Göz lazımsa öğretmen baksın."},{s:"Koridora konsun, yüz tanımasın.", b:"Kayıt durdukça biri yüz aramak ister.", kim:"kapi", yaz:"Koridor hariç."},{s:"Yalnız kavga olunca kayda bakılsın.", b:"Neyin kavga olduğuna biri karar verecek.", kim:"bos", yaz:"Kayda yalnız kavgada bakılır."}],
oder:["Dövülen çocuk ve babası","Her gün izlenen biri"],
ogretmen:"Dayandığı ilke: mahremiyet ve ölçülülük. Öğrenci, iznin tek başına yetmediğini, önce “buna gerek var mı?” diye sormayı kendi bulur.",
bilgi:"İkinci olay İsveç’in Skellefteå şehrindedir: 22 öğrenci, üç hafta; veri kurumu 2019’da belediyeye 200.000 kron ceza kesti. Kurum, öğrenciyle okul arasındaki güç farkı yüzünden alınan izni geçerli saymadı. Belediye karara itiraz etti. Çin’deki okulun sonucun nota katılmadığını söylediğini haberlerden aldık.",
kaynak:[["Avrupa Veri Koruma Kurulu","https://edpb.europa.eu/news/national-news/2019/facial-recognition-school-renders-swedens-first-gdpr-fine_sv"],["İsveç veri kurumu","https://www.imy.se/en/about-us/arkiv/nyhetsarkiv/facial-recognition-in-school-renders-swedens-first-gdpr-fine/"]]};
