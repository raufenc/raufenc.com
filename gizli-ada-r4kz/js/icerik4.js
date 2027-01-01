// Gizli Ada — Değirmen vakası: "Değirmenin Kayıp Unu" (beş gün + babaya tuzak)
// Gerçek: Çırak Yunus yağmurdan önce tavan kapağını kapatmayı unuttu; 4 çuval ıslandı. Korktu, el arabasıyla kayıkhaneye sakladı, "inmedim" dedi. Kimse çalmadı.
(() => {
  const A = window.Ada;
  A.KISI = {
    rustem: { ad: "Rüstem Usta", is: "Değirmenci", img: "p_rustem" },
    hatice: { ad: "Hatice Teyze", is: "Fırıncı", img: "p_hatice" },
    dursun: { ad: "Dursun Kaptan", is: "Liman ve kayıkhane", img: "p_dursun" },
    yunus: { ad: "Yunus", is: "Değirmenin çırağı", img: "p_yunus" },
    kaptan: { ad: "Martı Kaptan", is: "", img: "marti" },
  };
  // Not defterine giren ipuçları; gun: hangi gün bulunur
  A.IPUCU = {
    hesap: { gun: 1, ad: "4 çuval kayıp", yazi: "24 çuvalın 8’i fırına, 6’sı limana gitti. 10 kalmalıydı, 6 var." },
    islak: { gun: 2, ad: "Islak zemin", yazi: "Tavan kapağının altındaki taşlar ıslak. Un suyla karışıp hamur olmuş." },
    teker: { gun: 2, ad: "Tek teker izi", yazi: "Dışarı giden iz tek tekerli. Değirmenin el arabası tek tekerli, limanınki iki." },
    bekci: { gun: 2, ad: "Bekçinin defteri", yazi: "22.00 Yağmur başladı. 23.30 Fırının önündeyim, Hatice Hanım bana simit verdi. Tam o sırada değirmende bir fener yandı." },
    ayak: { gun: 2, ad: "Ayak izi: 24 santim", yazi: "Hatice Teyze 24, Yunus 24, Rüstem Usta 28, Dursun Kaptan 30 santim giyiyor." },
  };
  A.IFADE = {
    hatice: "Bütün gece fırında hamur yoğurdum. Değirmene hiç gitmedim.",
    dursun: "Fırtınada kayıkları bağladım. Değirmene uğramadım.",
    yunus: "Yağmurdan önce tavan kapağını kapattım, erkenden yattım. Gece depoya hiç inmedim.",
  };
  const g = (no, ad, bg, kapanis, ist) => ({ no, ad, bg, kapanis, ist, vaka: true });
  A.DEGIRMEN = {
    acik: true,             // babası 1 Ocak 2027’de onayladı
    bas: "2027-01-02",
    ad: "Değirmenin Kayıp Unu",
    gunler: [
      g(101, "Mektup", "bg_degirmen", "Dört çuval kayıp! Depoda ıslak bir iz var. Yarın fenerini al, karanlık depoya ineceğiz.", [
        { oyun: "konusma", ad: "Değirmenden Mektup", yazi: "Rüstem Usta acele bir mektup yollamış.", prm: { satir: [
          ["rustem", "Dedektif Ayşe, hoş geldin! Beni hatırladın mı? Kapadokya’daki kandilci Rüstem. Bu kış adanın değirmenine bakıyorum. Şu gördüğün, değirmenin ambarı."],
          ["rustem", "Başım dertte. Dün sabah depoda tam 24 çuval un vardı. Bir kısmını fırına, bir kısmını limana yolladım."],
          ["rustem", "Bu sabah kalanı saydım, içime sinmedi. Sanki eksik. Ama ben hesapta pek iyi değilim."],
          ["rustem", "Gece fırtına vardı, adaya kayık yanaşamaz. Yani un hâlâ adada.", [["Kimler vardı adada?", "Fırıncı Hatice Teyze, limandan Dursun Kaptan, bir de çırağım Yunus. Gözlemevindeki Tolga’nın kardeşi, pek benzerler."], ["Önce sayalım.", "Hah, tam dedektif lafı! Yunus, Hatice Teyze, Dursun Kaptan… Kim ne aldı, birlikte sayalım."]]],
        ] } },
        { oyun: "cuval", ad: "Çuvalları Say", yazi: "Dünü baştan kuralım: arabaları sen yükle.", prm: { toplam: 24, araba: [["hatice", 1, 3], ["dursun", 1, 4]], var_: 6 } },
        { oyun: "yanilgi", ad: "Kaptan’ın Hesabı", yazi: "Martı Kaptan da hesap yapmış. Bakalım doğru mu?", prm: { tur: [
          { iddia: "Limana dörtte bir gitti, fırına üçte bir. Dört üçten büyük. Demek limana daha çok çuval gitti!", dogru: 0, duzelt: ["Bütün dörde bölününce parçalar küçülür, 1/4 daha azdır", "İkisi de aynıdır", "Limandaki çuvallar daha büyüktür"], sag: "Haa! Böreği dört kişi paylaşınca dilim küçülüyor. Anladım!", ipucu: "24’ün üçte biri 8, dörtte biri 6 çuval." },
          { iddia: "Fırına 8, limana 6 çuval gitti. Toplam 14 çuval yola çıkmış.", dogru: 1, sag: "Oh, bunu tutturmuşum!", ipucu: "8 ile 6’yı topla." },
          { iddia: "1/3 ile 1/4’ü toplarım: üstler 2, altlar 7. Demek çuvalların 2/7’si gitmiş!", dogru: 0, duzelt: ["Parçalar eşit değil, öyle toplanmaz. 24’ün 14’ü gitti", "Altları çarpmalıydın: 2/12", "Üstler 1 kalmalıydı: 1/7"], sag: "Demek farklı boyda dilimleri böyle toplayamıyorum. Çuvalları saymak daha sağlammış.", ipucu: "24 çuvalın 14’ü gitmişti. 24’ün 2/7’si tam sayı bile çıkmaz." },
          { iddia: "Öğütülen unu da tarttım: 38 kilo ile 47 kilo, eder 75 kilo!", dogru: 0, duzelt: ["8 ile 7, 15 eder; eldeki 1’i unuttun: 85", "Toplamayıp çıkarmalıydın: 9", "Birler yanlış: 74 olmalı"], sag: "Elde bir! Hep onu düşürüyorum, kanadımda durmuyor.", ipucu: "Önce birlere bak: 8 + 7 kaç eder?" },
        ] } },
      ]),
      g(102, "İz", "bg_depo", "Defterin doldu. Bir söz ile bir iz birbirini tutmayacak. Yarın sorgu var!", [
        { oyun: "fener", ad: "Karanlık Depo", yazi: "Kristallerini fenerine koy. Işığı gezdir, dört ipucunu bul.", prm: { bg: "bg_depo", nokta: [["islak", 46, 54], ["teker", 58, 90], ["ayak", 36, 74], ["bekci", 89, 58]] } },
        { oyun: "ayakizi", ad: "Ayak İzi", yazi: "İzi ölç. Ayakkabılarla karşılaştıracağız.", prm: { boy: 32, bolme: 8, uc: 6 } },
        { oyun: "sayi", ad: "İzi Takip Et", yazi: "Teker izi sahile gidiyor. Yağmur silmeden yetiş!", prm: { adet: 12, engelli: true } },
      ]),
      g(103, "Sorgu", "bg_carsi", "Yunus telaşla gitti. Acaba ne saklıyor? Yarın bir posta bekle!", [
        { oyun: "sorgu", ad: "Sorgu", yazi: "Üç kişi, sekiz soru. Ne soracağına sen karar ver.", prm: { hak: 8, kim: ["hatice", "dursun", "yunus"] } },
        { oyun: "celiski", ad: "Söz ve İz", yazi: "Birinin sözü bir ipucuyla uyuşmuyor. Hangisi?", prm: { ifade: ["hatice", "dursun", "yunus"], ipucu: ["islak", "teker", "bekci", "ayak"], dogru: ["yunus+islak", "yunus+bekci"] } },
      ]),
      g(104, "Zarf", "bg_degirmen", "Kayıkhane! Yarın Dursun Kaptan kapıyı açacak.", [
        { oyun: "zarf", ad: "Gerçek Zarf", yazi: "Bugün ipucu ekranda değil, evinizde.", prm: { cevap: "KAYIKHANE", satir: [["12’nin 1/4’ü", "MEKLAS"], ["10’un 1/5’i", "RATUNE"], ["20’nin 1/4’ü", "SOLEYK"], ["18’in 1/3’ü", "TAMERI"], ["8’in 1/2’si", "BUSKOL"], ["24’ün 1/8’i", "DEHARI"], ["30’un 1/5’i", "KUMSEA"], ["16’nın 1/8’i", "ONTIRA"], ["15’in 1/3’ü", "YULAEM"]] } },
        { oyun: "deney", ad: "Mutfak Deneyi", yazi: "Islanan una ne olur? Gözünle gör.", prm: {} },
      ]),
      g(105, "Kayıkhane", "bg_kayikhane", "Vaka kapandı, dedektif! Yarın sıra sende: babana bir vaka kurabilirsin.", [
        { oyun: "plan", bg: "bg_orman", ad: "Kayıkhane Yolu", yazi: "Kayalıkların arasından kayıkhaneye in.", prm: { adet: 4 } },
        { oyun: "cozum", ad: "O Gece Ne Oldu?", yazi: "Çuvallar burada! Şimdi geceyi sırasıyla anlat.", prm: {} },
        { oyun: "mesaj", ad: "Vaka Mektubu", yazi: "Martı Kaptan her şeyi senden duymak istiyor.", prm: { hikaye: "degirmen", sessiz: 1, soru: "Çuvallara ne olmuştu? Nasıl anladın? Martı Kaptan’a yaz!" } },
        { oyun: "kayik", ad: "Dursun Kaptan’ın Hediyesi", yazi: "Kayıkhanede sahipsiz bir kayık var. Artık senin!", prm: {} },
      ]),
      g(106, "Babaya Tuzak", "bg_degirmen", "Tuzağın kuruldu! Babana söyle: değirmende onu bir vaka bekliyor.", [
        { oyun: "tuzak", ad: "Babaya Tuzak", yazi: "Bu kez vakayı sen kur. Bakalım baban çözebilecek mi?", prm: {} },
      ]),
    ],
  };
})();
