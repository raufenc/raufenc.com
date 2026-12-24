/* yeni son: ortak iskelet ../kural.js */
window.YENI = {kim:[["Çalışan","Şüphelenmişti, yine de gönderdi."],["Şirket","Bu kadar para tek kişinin elindeydi."],["Yüz kopyalayan aracı yapanlar","Ne işe yarayacağını bilmeleri gerekirdi."]], suc:["Suçlu çalışan.","Suçlu şirket.","Suçlu, aracı yapanlar."],
onkes:[[[0,"s1",0]],[[0,"s5",0]],[[0,"y2",0]]],
kes:[[0,null,0,"İtalya"],[1,"q1",0],[4,"q1",0],[6,null,0,"Hangi kitap?"],[7,"q1",0],[8,"s1",0],[9,null,0,"Bu kez olmadı."]],
ad:"Sahte toplantı", dosya:"sahte-toplanti", foto:["s1","Hong Kong, 2024","İtalya, 2024"], ucuncu:"Bekleyen müdür",
bas:"Görüntüde kim olursa olsun,", son:"para gönderilmez.",
cip:[["yüzünü görmeden",["yüz tanıdık","ses tanıdık"]],["başka birine sormadan",["herkes sahte","patron sahte"]],["yalnız onun bileceği şeyi sormadan",["soru yok","tek soru"]]],
kendi:["Hong Kong’da yüzler de sesler de tanıdıktı, herkes sahteydi. Senin kuralın parayı durdurur muydu?","Durdururdu","Para yine giderdi","Para yerinde kaldı.","Para yine gitti."],
is:{dugme:"Şimdi sen sor", f:function(D, el, bitti){
  var S = [["“Şirket ne zaman kuruldu?”","Hemen cevapladı. Çünkü internette yazıyor."],["“Bu toplantının konusu ne?”","Hemen cevapladı. Konuyu zaten o uydurdu."],["“Geçen gün öğle yemeğinde neye güldük?”","Sustu. Sonra hat kapandı.",1]];
  el.innerHTML = '<p class="msj" aria-live="polite">Hattaki müdür sahte. Ona ne sorarsın?</p><div class="cipler">'+S.map(function(s, i){ return '<button class="cip" data-s="'+i+'">'+s[0]+'</button>'; }).join("")+'</div>';
  D.$$("[data-s]", el).forEach(function(b){ b.onclick = function(){ var s = S[+b.dataset.s]; D.$(".msj", el).textContent = s[1]; b.disabled = true; if(s[2]){ D.$(".cipler", el).innerHTML = '<button class="d">Devam</button>'; D.$(".d", el).onclick = bitti; } }; });
}},
itiraz:[{s:"Müdür de olsa bekler.", b:"Gemi kalkar, iş kaçar.", kim:"anne", yaz:"Müdür de olsa."},{s:"Küçük paralarda sormayayım.", b:"Dolandırıcı küçük küçük ister.", kim:"kapi", yaz:"Küçük paralar hariç."},{s:"Unutursa ikinci bir kişi onaylasın.", b:"O ikinci kişi de kandırılabilir.", kim:"bos", yaz:"Unutursa ikinci biri onaylar."}],
oder:["Gerçek müdür ve bekleyen iş","Parası giden biri"],
ogretmen:"Dayandığı ilke: güvenlik ve insan denetimi. Öğrenci, tanıdık yüzün ve sesin artık kanıt olmadığını, güvenin yerini bir yöntemin aldığını kendi bulur.",
bilgi:"İkinci olay da gerçek: Temmuz 2024’te Ferrari’de bir yöneticiyi, şirketin başındaki kişinin sesini taklit eden biri aradı; yönetici kitabı sorunca görüşme bitti, para gitmedi.",
kaynak:[["Ferrari olayı, Fortune","https://fortune.com/2024/07/27/ferrari-deepfake-attempt-scammer-security-question-ceo-benedetto-vigna-cybersecurity-ai/"]]};
