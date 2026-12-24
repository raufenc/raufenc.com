/* yeni son: ortak iskelet ../kural.js */
window.YENI = {kim:[["Testi çözenler","Okumadan izin verdiler."],["Facebook","Sistemi buna izin veriyordu."],["Testi yapan ve bilgiyi satan","Söyledikleri amaç başkaydı."]], suc:["Suçlu, testi çözenler.","Suçlu Facebook.","Suçlu, bilgiyi satan."],
onkes:[[[0,"s1",0]],[[0,"s5",0]],[[0,"s6",0]]],
kes:[[0,"q1",0],[2,null,0,"#14000|hesap"],[3,"q1",0],[4,null,0,"#6900000|kişi"],[5,"s5",0],[6,"q1",0]],
ad:"Bedelini arkadaşları ödedi", dosya:"arkadas-bilgisi", foto:["s1","Kişilik testi, 2014","Gen testi, 2023"], ucuncu:"Kavuşan kardeşler",
bas:"Bir uygulama arkadaşlarımı isterse,", son:"izin vermem.",
cip:[["koşulları okumadan",["okuyan sensin","okuyan sensin"]],["parolamı güçlendirmeden",["parola çalınmadı","kapı akrabadan"]],["onlara tek tek sormadan",["soran olmadı","hırsız sormadı"]]],
kendi:["İkisinde de kapıyı bir kişi açtı, bilgisi giden başkalarıydı. Senin kuralın onların bilgisini korur muydu?","Korurdu","Yine giderdi","Liste kapalı kaldı.","Liste yine açıldı."],
is:{once:true, f:function(D, el, bitti){
  var S = [["Sen","Genlerinizin yaklaşık yarısı ortak."],["Annen","Kardeşinin genlerinin yarısı ondan geldi."],["Kuzenin","Uzak akraba listesinde o da çıkar."],["Yeğenin","Daha on yaşında. Kimse ona sormadı."]], n = 0;
  el.innerHTML = '<p class="msj" aria-live="polite">Kardeşin bir tüp gönderdi. Dokun: O tüp başka kimi anlatıyor?</p><div class="cipler">'+S.map(function(s, i){ return '<button class="cip" aria-pressed="false" data-s="'+i+'">'+s[0]+'</button>'; }).join("")+'</div>';
  D.$$("[data-s]", el).forEach(function(b){ b.onclick = function(){ if(b.getAttribute("aria-pressed") === "true") return; b.setAttribute("aria-pressed", "true"); D.$(".msj", el).textContent = S[+b.dataset.s][1]; if(++n === 4) D.bekle(1700, function(){ D.$(".msj", el).textContent = "Bir tüp, beş kişi. İzin veren yalnız biri."; D.ekle(el, '<button class="d gel">Devam</button>').onclick = bitti; }); }; });
}},
itiraz:[{s:"Yine de önce izin.", b:"O iki kardeş birbirini bulamaz.", kim:"anne", yaz:"Kardeşimi arasam da."},{s:"Aile arayana serbest olsun.", b:"Hırsız da “akrabayım” der.", kim:"kapi", yaz:"Ailemi arıyorsam hariç."},{s:"Yalnız o da arıyorsa eşleşsin.", b:"Aramaktan vazgeçen hiç bulunmaz.", kim:"bos", yaz:"O da arıyorsa olur."}],
oder:["Kardeşini arayan kadın","Bilgisi çalınan biri"],
ogretmen:"Dayandığı ilke: mahremiyet ve başkasının hakkı. Öğrenci, kendi adına verdiği iznin başkasının kapısını da açabildiğini kendi bulur. Rehber izni isteyen bir uygulamayı örnek alabilirsiniz.",
bilgi:"İkinci olay 23andMe’dir: hırsızlar başka sitelerden sızan parolalarla yaklaşık 14.000 hesaba girdi, akraba bulma özelliği üzerinden yaklaşık 6,9 milyon kişinin bilgisine ulaştı. O kişiler bilgilerini akrabalarıyla paylaşmayı kendileri seçmişti. Aile örneği bizimdir.",
kaynak:[["23andMe olayı, TechCrunch","https://techcrunch.com/2023/12/04/23andme-confirms-hackers-stole-ancestry-data-on-6-9-million-users/"]]};
