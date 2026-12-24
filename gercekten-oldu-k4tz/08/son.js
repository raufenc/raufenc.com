/* yeni son: ortak iskelet ../kural.js */
window.YENI = {kim:[["Arayan dolandırıcı","Korkuyu o kullandı."],["Ses kopyalayan aracı yapanlar","Kimin eline geçtiğine bakmadılar."],["Videolarını herkese açanlar","Sesimiz ortada duruyor."]], suc:["Suçlu dolandırıcı.","Suçlu, aracı yapanlar.","Suçlu, videosunu herkese açanlar."],
onkes:[[[0,"s1",0]],[[0,"s3",0]],[[0,"s2",0]]],
kes:[[0,null,0,"Florida"],[1,"q1",0],[4,null,0,"#15000|$"],[5,"s4",0],[6,"q1",0],[7,null,0,"Para gitmişti."]],
ad:"Telefondaki ses", dosya:"telefondaki-ses", foto:["s1","Arizona, 2023","Florida, 2025"], ucuncu:"Gerçekten arayan",
bas:"Telefonda sevdiğim biri ağlarsa,", son:"para göndermem.",
cip:[["sesini iyice dinlemeden",["“bu benim kızım”","“bu benim kızım”"]],["yanındaki adamla konuşmadan",["tehdit etti","“avukatım” dedi"]],["onu kendi numarasından aramadan",["kızı oteldeydi","kızı işindeydi"]]],
kendi:["İkisi de sesi tanıdı, ikisine de “hemen” dendi. İki kız da güvendeydi. Senin kuralın parayı durdurur muydu?","Durdururdu","Para yine giderdi","İki anne de kızının sesini duydu.","Para yine gitti."],
is:{dugme:"Telefon çalıyor, aç", f:function(D, el, bitti){
  var S = ["Ağlayan sesi tanıyorsun.","“Kapatma!”","“Kimseye söyleme!”","“Bir saatin var!”","“Hâlâ orada mısın?”"], i = 0, a = true;
  el.innerHTML = '<div class="tlf"><p class="msj" aria-live="assertive">'+S[0]+'</p><button class="d">Kapat</button></div>';
  D.tekrar(1700, function(){ if(a) D.$(".msj", el).textContent = S[++i%4+1]; });
  D.$(".d", el).onclick = function(){ a = false; el.innerHTML = '<p class="msj" aria-live="polite">Kapattın. Şimdi kimi arıyorsun?</p><div class="cipler"><button class="cip">Son arayan numara</button><button class="cip">Mesajla gelen numara</button><button class="cip" data-ok>Rehberimdeki numarası</button></div>'; D.$$(".cip", el).forEach(function(b){ b.onclick = function(){ if(b.dataset.ok == null){ b.disabled = true; D.$(".msj", el).textContent = "Aynı adam açtı. Bu numarayı sana o verdi."; return; } D.$(".msj", el).textContent = "“Alo? Ben iyiyim, ne oldu?”"; D.$(".cipler", el).innerHTML = '<button class="d">Devam</button>'; D.$(".d", el).onclick = bitti; }; }); };
}},
itiraz:[{s:"Numarası açılana kadar beklerim.", b:"Kardeşin o gece sana kırılır.", kim:"anne", yaz:"Kim olursa olsun."},{s:"Çok ağlıyorsa beklemem.", b:"Dolandırıcı da en çok ağlatır.", kim:"kapi", yaz:"Çok ağlıyorsa hariç."},{s:"Gizli kelimemizi sorarım.", b:"Korkan insan kelimeyi unutabilir.", kim:"bos", yaz:"Ulaşamazsam gizli kelimeyi sorarım."}],
oder:["Hastanedeki kardeşim","Parasını kaptıran biri"],
ogretmen:"Dayandığı ilke: güvenlik ve bilinçli kullanım. Öğrenci, sesi tanımanın yetmediğini, kuralı korkmadan önce koymak gerektiğini kendi bulur. Eve ödev: Ailece bir gizli kelime seçmek. Kelimeyi sınıfta söyletmeyin.",
bilgi:"İkinci olay da gerçek: Temmuz 2025’te Florida’da bir kadın 15.000 dolar kaptırdı. Ses kopyası olduğu ailenin ve haberlerin anlattığıdır; teknik olarak kanıtlandığını görmedik. Birinci olayda kızın nerede olduğu, telefonla ulaşılınca anlaşıldı.",
kaynak:[["Florida olayı, Fox 13","https://fox13news.com/news/dover-woman-loses-15k-after-scammers-used-artificial-intelligence-impersonate-daughter"],["FBI uyarısı","https://www.ic3.gov/PSA/2024/PSA241203"]]};
