// Gizli Ada — Ada Mutfağı (11 Ocak 2027 haftası): altı mutfak günü, Nora'nın ikinci haftası, bostan ve ev görevleri
// Hikâye: Değirmen vakası bitti, un kurtuldu. Cumartesi akşamı bütün ada Hatice Teyze'nin sofrasında; çırağı yok, mutfağın başına Ayşe geçiyor.
(() => {
  const A = window.Ada, { E, k1, mer } = A.NY;
  // [resim, İngilizcesi, artikel, Türkçesi]; y: yemek (ilk haftanın çeldiricilerine karışmaz)
  [["m_yumurta", "egg", "an", "yumurta"], ["m_sut", "milk", "", "süt"], ["m_ekmek", "bread", "", "ekmek"], ["m_peynir", "cheese", "", "peynir"], ["m_domates", "tomato", "a", "domates"], ["m_sogan", "onion", "an", "soğan"], ["m_havuc", "carrot", "a", "havuç"], ["m_patates", "potato", "a", "patates"], ["m_biber", "pepper", "a", "biber"], ["m_sarimsak", "garlic", "", "sarımsak"], ["m_salatalik", "cucumber", "a", "salatalık"], ["m_tereyagi", "butter", "", "tereyağı"],
    ["m_tuz", "salt", "", "tuz"], ["m_un", "flour", "", "un"], ["m_pirinc", "rice", "", "pirinç, pilav"], ["m_limon", "lemon", "a", "limon"], ["m_balik", "fish", "a", "balık"], ["m_yogurt", "yogurt", "", "yoğurt"], ["m_zeytin", "olives", "", "zeytin"], ["m_elma", "apple", "an", "elma"], ["m_seker", "sugar", "", "şeker"], ["y_corba", "soup", "", "çorba"], ["y_salata", "salad", "a", "salata"], ["y_krep", "pancakes", "", "krep"]].forEach((x) => { A.ENKEL[x[1]] = { r: x[0], w: x[1], a: x[2], tr: x[3], y: 1 }; });

  // malzeme: [resim, ad, grup, çıtır mı]
  A.MALZEME = { yumurta: ["Yumurta", "protein"], sut: ["Süt", "süt"], ekmek: ["Ekmek", "tahıl", 1], peynir: ["Peynir", "süt"], domates: ["Domates", "sebze"], sogan: ["Soğan", "sebze"], havuc: ["Havuç", "sebze", 1], patates: ["Patates", "sebze"], biber: ["Biber", "sebze", 1], sarimsak: ["Sarımsak", "sebze"], salatalik: ["Salatalık", "sebze", 1], tereyagi: ["Tereyağı", "süt"], tuz: ["Tuz", ""], un: ["Un", "tahıl"], mercimek: ["Mercimek", "protein"], pirinc: ["Pirinç", "tahıl"], limon: ["Limon", "meyve"], balik: ["Balık", "protein"], yogurt: ["Yoğurt", "süt"], zeytin: ["Zeytin", "meyve"], elma: ["Elma", "meyve", 1], maydanoz: ["Maydanoz", "sebze"], patlican: ["Patlıcan", "sebze"], seker: ["Şeker", ""] };
  // yemek: ad, resim, yer, malzeme, pişme (sn), sipariş cümlesi
  const Y = (ad, r, yer, m, sn, en) => ({ ad, r, yer, m, sn, en: E(en) });
  A.YEMEK = {
    menemen: Y("Menemen", "y_menemen", "ocak", ["domates", "biber", "yumurta"], 7, "Menemen, please!"),
    omlet: Y("Peynirli omlet", "y_omlet", "ocak", ["yumurta", "peynir"], 5, "An omelette, please!"),
    corba: Y("Mercimek çorbası", "y_corba", "ocak", ["mercimek", "sogan", "havuc"], 9, "Soup, please!"),
    patates: Y("Patates", "y_patates", "ocak", ["patates", "tuz"], 6, "Potatoes, please!"),
    salata: Y("Çoban salata", "y_salata", "tahta", ["domates", "salatalik", "maydanoz"], 3, "Salad, please!"),
    pilav: Y("Pilav", "y_pilav", "ocak", ["pirinc", "tereyagi", "tuz"], 8, "Rice, please!"),
    balik: Y("Balık", "y_balik", "ocak", ["balik", "limon"], 8, "Fish, please!"),
    krep: Y("Krep", "y_krep", "ocak", ["un", "yumurta", "sut"], 6, "Pancakes, please!"),
    karniyarik: Y("Karnıyarık", "y_karniyarik", "ocak", ["patlican", "sogan", "domates"], 10, "Karnıyarık, please!"),
    kek: Y("Elmalı kek", "y_kek", "ocak", ["un", "elma", "seker"], 10, "Apple cake, please!"),
  };
  A.TESEKKUR = [E("Thank you, chef!"), E("Yummy!"), E("Delicious!")];

  const g = (no, ad, bg, kapanis, defter, ist) => ({ no, ad, bg, kapanis, defter, ist, vaka: true, mutfak: true });
  const o = (kisi, hedef, tarif, sey, cey, ipucu) => ({ kisi, hedef, sey, tarif, cey, ipucu });   // tarif ve cey: çeyrek bardak sayısı
  A.MUTFAK = {
    acik: true,              // babası 2 Ocak 2027’de "hazırla" dedi
    bas: "2027-01-11", zorunlu: 6, ad: "Ada Mutfağı",
    gunler: [
      g(111, "Önlüğünü Tak", "bg_mutfak", "İlk servis bitti, şef! Ama cumartesi çok daha kalabalık olacak. Yarın ölçüleri büyüteceğiz.", ["İlk servis", "Az pişen bekler, çok pişen yanar. Yeşil halkada almalı."], [
        { oyun: "konusma", ad: "Hatice Teyze’nin Derdi", yazi: "Fırından güzel kokular geliyor. Ama Hatice Teyze’nin canı sıkkın.", prm: { satir: [
          ["hatice", "Hoş geldin Ayşe kızım! Unu sen kurtardın, bu mutfak artık senin de mutfağın."],
          ["hatice", "Cumartesi akşamı bütün ada benim soframda: Nora, Rüstem Usta, Yunus, Dursun Kaptan… Bir de Martı Kaptan, o hep aç."],
          ["hatice", "Ama iki elim var, bir de ocağım. Tek başıma yetişemem. Bana bir şef lazım.", [["Ben varım!", "İşte bunu bekliyordum! Al şu önlüğü bakalım, şef."], ["Ya yakarsam?", "Ben de çok yaktım kızım. Yananı martılar yer, biz yenisini yaparız. Al şu önlüğü bakalım, şef."]]],
          ["hatice", "İşin sırrı şu: siparişi aklında tut, malzemeyi doğru tavaya at, tam vaktinde al. Hadi, ilk misafirler geldi!"],
        ] } },
        { oyun: "ocak", bg: "bg_ocakbasi", ad: "İlk Servis", yazi: "Üç yemek, iki tava. Halka yeşil olunca al!", prm: { no: 1, yemek: ["omlet", "patates", "menemen"], tava: 2, tahta: 0, misafir: 13, ayni: 2, sabir: 34 } },
        { oyun: "yanilgi", ad: "Kaptan Aşçı Olursa", yazi: "Martı Kaptan mutfağa da akıl veriyor. Dinleyelim mi?", prm: { tur: [
          { iddia: "Tarif 4 kişilik, biz 8 kişiyiz. Her şeyi iki katına çıkarırım!", dogru: 1, sag: "Bak, bu işi biliyorum ben!", ipucu: "8, 4’ün kaç katı?" },
          { iddia: "Yarım bardak şekerin iki katı, çeyrek bardaktır!", dogru: 0, duzelt: ["Yarımın iki katı 1 bardak eder", "Yarımın iki katı yine yarımdır", "Yarımın iki katı 2 bardak eder"], sag: "Çeyrek yarısıymış! Az kalsın keki şekersiz yapıyordum.", ipucu: "Yarım, bir yarım daha: bardak ne kadar dolar?" },
          { iddia: "Kısık ateşte 20 dakikada pişen çorba, en yüksek ateşte 1 dakikada pişer!", dogru: 0, duzelt: ["Dibi yanar, içi çiğ kalır", "Çorba hiç pişmez", "Tam kıvamında olur"], sag: "Demek geçen gün tencerenin dibini ben… Neyse, kimse görmedi.", ipucu: "Çok yüksek ateşte tencerenin dibine ne olur?" },
          { iddia: "Her dilim pastanın sekizde biri. Ben 3 dilim yedim, pastanın yarısını bitirdim!", dogru: 0, duzelt: ["3/8 yarımdan az; yarım 4 dilim eder", "3 dilim pastanın tamamıdır", "3/8 yarımdan çoktur"], sag: "O zaman bir dilim daha yiyebilirim! Tam yarım olsun.", ipucu: "8 dilimin yarısı kaç dilim?" },
        ] } },
      ]),
      g(112, "Altı Kişi Geldi", "bg_mutfak", "Ölçü artık senin elinde. Ama yarın fırından kötü haber var: ekmek kabarmamış!", ["Ölçü büyütme", "Önce 1 ya da 2 kişilik ölçüyü bul, sonra çoğalt."], [
        { oyun: "olcek", ad: "Kaç Bardak?", yazi: "Tarif 4 kişilik, sofra daha kalabalık. Bardakları sen doldur.", prm: { tur: [
          o(4, 8, 8, "un", 16, "8 kişi, 4’ün iki katı. 2 bardağın iki katı?"),
          o(4, 6, 8, "un", 12, "4 kişiye 2 bardaksa 2 kişiye 1 bardak. 6 kişi, üç tane 2 kişi eder."),
          o(4, 6, 4, "süt", 6, "4 kişiye 1 bardaksa 2 kişiye yarım. 1 bardak, bir de yarım."),
          o(4, 2, 6, "süt", 3, "2 kişi, 4’ün yarısı. 1 bardağın yarısı 1/2, yarımın yarısı 1/4."),
          o(4, 6, 2, "şeker", 3, "4 kişiye 1/2 ise 2 kişiye 1/4. Üç tane 1/4 lazım."),
          o(4, 10, 2, "yağ", 5, "2 kişiye 1/4. 10 kişide kaç tane 2 kişi var?"),
        ] } },
        { oyun: "ocak", bg: "bg_ocakbasi", ad: "Öğle Kalabalığı", yazi: "Salata tahtada hazırlanır, ötekiler tavada. Karıştırma!", prm: { no: 2, yemek: ["menemen", "omlet", "salata", "corba", "patates"], tava: 2, tahta: 1, misafir: 17, ayni: 3, sabir: 34 } },
      ]),
      g(113, "Ekmek Neden Kabarmadı?", "bg_mutfak", "Mutfak dedektifi bir vaka daha çözdü! Yarın pazara iniyoruz, keseyi hazırla.", ["Maya canlıdır", "Ilık suyu sever, şekerle beslenir, gaz çıkarır. Hamuru o gaz kabartır. Kaynar suda ölür."], [
        { oyun: "maya", ad: "Balonlu Şişeler", yazi: "Hatice Teyze’nin ekmeği taş gibi olmuş. Suçlu kim? Dene, gör, bul.", prm: {} },
        { oyun: "yanilgi", ad: "Kaptan’ın Fen Dersi", yazi: "Kaptan gözlem yapmış. Ama doğru mu anlamış?", prm: { tur: [
          { iddia: "Çaydanlıktan çıkan buhar yok olup gidiyor. Su bitiyor!", dogru: 0, duzelt: ["Yok olmaz, havaya karışır; soğuk cama değince yine su olur", "Buhar şekere dönüşür", "Buhar ateşe dönüşür"], sag: "Camdaki damlacıklar demek eski çayımmış!", ipucu: "Kışın mutfağın camına bak. Üstünde ne birikir?" },
          { iddia: "Şekeri çaya attım, karıştırdım, görünmez oldu. Ama tadı orada! Demek kaybolmadı, çözündü.", dogru: 1, sag: "Gördün mü, ben de bilim martısıyım!", ipucu: "Çayın tadına bak: şeker hâlâ orada mı?" },
          { iddia: "Tahta kaşık sıcak tencerede elimi yakmıyor, metal kaşık yakıyor. Metal ısıyı daha çabuk iletiyor!", dogru: 1, sag: "Kanadımın ucu da bunu öğrendi, hem de acı yoldan.", ipucu: "Hangisinin sapı çabuk ısınır?" },
          { iddia: "Pişen yumurtayı buzdolabına koyarsam soğuyunca yine çiğ olur!", dogru: 0, duzelt: ["Pişme geri dönmez; yalnız soğur", "Buzlukta olsa olurdu", "Bir gece beklerse olur"], sag: "Ama buz eriyince su, donunca yine buz oluyor. Yumurta öyle değilmiş!", ipucu: "Islanan una ne olmuştu? O da geri dönmemişti." },
        ] } },
      ]),
      g(114, "Pazar Yeri", "bg_carsi", "Filen dolu, kesende para da kaldı. Yarın jüri geliyor, bir de sürpriz kutu!", ["Ucuz olan hangisi?", "Fiyata değil, aynı miktarın fiyatına bakılır."], [
        { oyun: "pazar", ad: "Akıllı Alışveriş", yazi: "Her şeyden iki tezgâhta var. Hangisi daha hesaplı?", prm: { para: 600, tur: [
          { m: "peynir", lazim: "500 gram", a: ["250 gramı 95 lira", 190], b: ["500 gramı 170 lira", 170], ipucu: "250 gramdan iki tane alman gerekir." },
          { m: "yumurta", lazim: "30 tane", a: ["10’lu kutu 60 lira", 180], b: ["15’li kutu 84 lira", 168], ipucu: "10’ludan 3 kutu, 15’liden 2 kutu gerekir." },
          { m: "domates", lazim: "1,5 kilo", a: ["Kilosu 40 lira", 60], b: ["Yarım kilosu 18 lira", 54], ipucu: "1,5 kiloda kaç tane yarım kilo var?" },
          { m: "sut", lazim: "3 litre", a: ["Litresi 41 lira", 123], b: ["3 litrelik şişe 126 lira", 126], ters: 1, ipucu: "41 × 3 kaç eder? Büyük şişe her zaman ucuz olmaz!" },
        ] } },
        { oyun: "ocak", bg: "bg_ocakbasi", ad: "Akşam Servisi", yazi: "Üç tava, bir tahta. Bazı misafirler iki yemek istiyor!", prm: { no: 3, yemek: ["salata", "corba", "pilav", "balik", "krep", "menemen"], tava: 3, tahta: 1, misafir: 20, ayni: 3, sabir: 36, cift: 1 } },
      ]),
      g(115, "Sürpriz Kutu", "bg_mutfak", "Kendi yemeğin artık adanın menüsünde! Yarın büyük akşam.", ["Kendi tarifin", "Güzel tabak: sebze, protein, tahıl. Bir de çıtır bir şey!"], [
        { oyun: "kutu", ad: "Jüri Önünde", yazi: "Kutudan çıkanlarla kimsenin yapmadığı bir yemek yap. Jüri tadacak!", prm: { kutu: ["balik", "mercimek", "yumurta", "pirinc", "ekmek", "havuc", "domates", "biber", "limon", "yogurt", "elma", "maydanoz"] } },
        { oyun: "ocak", bg: "bg_ocakbasi", ad: "Ezbere Servis", yazi: "Tarif kartları kaldırıldı. Usta şefler ezbere pişirir!", prm: { no: 4, yemek: ["karniyarik", "pilav", "salata", "krep", "omlet", "corba"], tava: 3, tahta: 1, misafir: 20, ayni: 4, sabir: 38, cift: 1, ezber: 1 } },
      ]),
      g(116, "Ada Ziyafeti", "bg_ziyafet", "Bütün ada doydu, herkes seni konuşuyor. Şef Ayşe! Şimdi sıra gerçek mutfakta: babanla bir yemek yapın.", ["Büyük akşam", "Sondan başa planla: saat 18.00’de hepsi hazır olsun."], [
        { oyun: "zaman", ad: "Saat 18.00’e Yetiştir", yazi: "Tek fırın, tek ocak, beş yemek. Kim ne zaman girecek?", prm: {} },
        { oyun: "ocak", bg: "bg_ocakbasi", ad: "Büyük Ziyafet", yazi: "Bütün ada geldi! Öğrendiğin her şey bu serviste.", prm: { no: 5, yemek: ["menemen", "salata", "corba", "pilav", "balik", "krep", "karniyarik", "kek"], tava: 3, tahta: 1, misafir: 26, ayni: 4, sabir: 38, cift: 1, final: 1 } },
        { oyun: "konusma", ad: "Sofrada", yazi: "Fenerler yandı, tabaklar boşaldı. Herkes ayağa kalktı.", prm: { satir: [
          ["yunus", "Ayşe Abla, o çuvalları sakladığım gün çok korkmuştum. Şimdi o unla yaptığın ekmeği yiyorum. Teşekkür ederim."],
          ["dursun", "Otuz yıldır bu limandayım, böyle balık yemedim. Kayığımın adını “Şef Ayşe” koyacağım!"],
          ["kaptan", "Ben dört tabak yedim. Yani altı. Tamam, sekiz! Bir daha ne zaman pişiriyorsun?", [["Yarın!", "Yarın mı? Ben bu gece burada yatıyorum!"], ["Önce bulaşıkları yıka!", "Bulaşık mı? Kanadım ağrıyor da biraz… Peki peki, geliyorum!"]]],
          ["hatice", "Önlük sende kalsın kızım. Bu mutfağın iki şefi var artık."],
        ] } },
      ]),
    ],
  };

  // ---- Nora'nın ikinci haftası: mutfakta. Kelimeler yine merdivenle, cümleler 2–5 kelime.
  const n = (no, ad, kapanis, ist) => ({ no, ad, bg: "bg_mutfak", kapanis, ist, nora: true });
  const T = (emir, alet, el_, hedef) => ({ c: E(emir), alet, el: el_, hedef });
  A.NORA2 = { gunler: [
    n(206, "Hello, Chef!", "Dört yiyecek cebinde: egg, milk, bread, cheese. Yarın bıçak, kaşık, sürahi!", [
      { oyun: "enkonus", ad: "I Am Hungry!", yazi: "Nora mutfağa geldi. Burnu kokuyu almış!", prm: { destek: 2, satir: [
        k1("Hello, chef!", "Merhaba şef!", [["Hello, Nora! Welcome!", "Merhaba Nora! Hoş geldin!", 1], ["I am a potato.", "Ben bir patatesim.", 0, "A potato? Ha ha! Hello, potato!", "Patates mi? Ha ha! Merhaba patates!"]]),
        k1("I am hungry!", "Karnım aç!", [["Me too!", "Benim de!", 1], ["Sit down, please!", "Otur lütfen!", 1]]),
        k1("What is this? It smells good!", "Bu ne? Güzel kokuyor!", [["It is bread.", "Ekmek.", 1], ["It is a boat.", "Tekne.", 0, "A boat? In the kitchen? Ha ha!", "Tekne mi? Mutfakta mı? Ha ha!"]]),
        k1("I like bread! Can I have bread, please?", "Ekmeği severim! Ekmek alabilir miyim?", [["Here you are!", "Buyur!", 1], ["You are welcome!", "Rica ederim!", 0, "Ha ha! First: Here you are!", "Ha ha! Önce şu: Buyur!"]]),
      ] } },
      { oyun: "enmerdiven", ad: "Nora’nın Sepeti", yazi: "Sandık gitti, sepet geldi. İçinden yiyecek çıkıyor!", prm: mer(["egg", "milk", "bread", "cheese"], ["bowl", "bottle", "book", "boots"], 18, ["tomato", "salt", "butter"]) },
      { oyun: "yanilgi", ad: "Kaptan Çevirmen", yazi: "Martı Kaptan menüyü çeviriyor. Aman dikkat!", prm: { tur: [
        { iddia: "“Chef” şef demek! Okunuşu da aynı.", dogru: 1, sag: "Şef Kaptan! Kulağa ne güzel geliyor.", ipucu: "Nora sana nasıl seslenmişti?" },
        { iddia: "“Salt” salata demek. Bana bir tabak “salt” getirin!", dogru: 0, duzelt: ["“Salt” tuz demek. Salata: “salad”", "“Salt” süt demek", "“Salt” soğan demek"], sag: "Bir tabak tuz mu istemişim? Su! Su getirin!", ipucu: "Salad ile salt birbirine benzer ama biri çok tuzludur." },
        { iddia: "“Hungry” Macar demek. Nora Macarmış!", dogru: 0, duzelt: ["“Hungry” aç demek", "“Hungry” kızgın demek", "“Hungry” mutlu demek"], sag: "Haa, karnı açmış! O zaman ben her gün hungry’yim.", ipucu: "Nora bunu söyleyince ekmek istemişti." },
      ] } },
    ]),
    n(207, "Cut, Mix, Pour", "Kes, karıştır, dök… Hepsini İngilizce yaptın! Yarın sayılar büyüyor.", [
      { oyun: "enmerdiven", ad: "Nora’nın Sepeti", yazi: "Bugün sepette sebzeler var.", prm: mer(["tomato", "onion", "carrot", "potato"], ["egg", "milk", "bread", "cheese"], 18, ["pepper", "garlic", "cucumber"]) },
      { oyun: "enkomut", ad: "Nora Says", yazi: "Nora söyler, ellerin yapar. Doğru aleti al, sonra işi yap!", prm: { tur: [
        T("Cut the tomato!", "bicak", "kes", "m_domates"), T("Mix!", "kasik", "cevir"), T("Pour the milk!", "surahi", "basili"), T("Cut the carrot!", "bicak", "kes", "m_havuc"), T("Break the egg!", "yumurta", "dokun"), T("Mix the eggs!", "kasik", "cevir"), T("Add salt!", "tuz", "dokun"), T("Cut the onion!", "bicak", "kes", "m_sogan"), T("Bake the bread!", "firin", "basili"), T("Pour slowly!", "surahi", "basili"),
      ] } },
    ]),
    n(208, "Two Eggs, Please!", "Ona kadar sayıyorsun! Yarın Nora siparişleri İngilizce verecek.", [
      { oyun: "ensay", ad: "How Many?", yazi: "Nora’nın tarifi için say. Dokundukça o da sayar.", prm: { basit: 1, ust: 10, raf: ["egg", "tomato", "apple"], sayi: ["one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"].map((x) => E(x)), tur: [["egg", 2, "Two eggs, please!"], ["tomato", 4, "Four tomatoes, please!"], ["apple", 6, "Six apples, please!"], ["egg", 8, "Eight eggs, please!"], ["tomato", 7, "Seven tomatoes, please!"], ["apple", 10, "Ten apples, please!"], ["egg", 9, "Nine eggs, please!"]].map(([w, a, t]) => [w, a, E(t)]) } },
      { oyun: "enmerdiven", ad: "Nora’nın Sepeti", yazi: "Denizden ve bahçeden yeni şeyler.", prm: mer(["fish", "rice", "apple", "lemon"], ["tomato", "onion", "carrot", "potato", "egg", "cheese"], 18, ["yogurt", "flour", "olives"]) },
      { oyun: "encumle", ad: "Mutfak Cümleleri", yazi: "Kelimeleri sıraya diz, Nora duysun.", prm: { tur: [["Karnım aç.", "I am hungry."], ["İki yumurtaya ihtiyacım var.", "I need two eggs."], ["Domatesi kes.", "Cut the tomato."], ["Ekmek alabilir miyim?", "Can I have bread?"]].map(([t, e]) => [t, E(e)]) } },
    ]),
    n(209, "I Like Soup", "Siparişleri yalnız kulağınla aldın! Yarın son ders: Nora’nın gizli tarifi.", [
      { oyun: "enkonus", ad: "Yummy!", yazi: "Nora yemekleri tadıyor. Neyi sever, neyi sevmez?", prm: { destek: 2, satir: [
        k1("Mmm! I like soup. Do you like soup?", "Mmm! Çorbayı severim. Sen sever misin?", [["Yes, I do!", "Evet, severim!", 1], ["No, I don't.", "Hayır, sevmem.", 1]]),
        k1("I don't like onions. They make me cry!", "Soğanı sevmem. Beni ağlatıyor!", [["Ha ha! Me too!", "Ha ha! Beni de!", 1], ["I am a cucumber.", "Ben bir salatalığım.", 0, "A cucumber? You are a chef!", "Salatalık mı? Sen şefsin!"]]),
        k1("What is your favourite food?", "En sevdiğin yemek ne?", [["I like pancakes.", "Krep severim.", 1], ["I like rice.", "Pilav severim.", 1], ["I like fish.", "Balık severim.", 1]]),
      ] } },
      { oyun: "ocak", bg: "bg_ocakbasi", ad: "Nora Sipariş Veriyor", yazi: "Bu kez siparişler İngilizce. Dinle, pişir, ver!", prm: { no: 0, ing: 1, yemek: ["corba", "salata", "balik", "omlet", "krep"], tava: 2, tahta: 1, misafir: 12, ayni: 2, sabir: 40 } },
      { oyun: "enmerdiven", ad: "Büyük Sepet", yazi: "Bildiklerin karıştı. Hangileri aklında kaldı?", prm: mer(["soup", "salad"], ["fish", "rice", "apple", "lemon", "milk", "bread", "potato"], 16, ["pancakes", "sugar"]) },
    ]),
    n(210, "Nora’s Pancakes", "İngilizce tarif okuyup yemek yapabiliyorsun. Nora seninle gurur duyuyor!", [
      { oyun: "enkomut", ad: "Nora’s Secret Recipe", yazi: "Büyükannesinin krep tarifi. Adım adım, yalnız İngilizce!", prm: { tarif: "y_krep", tur: [T("Break two eggs.", "yumurta", "dokun"), T("Pour the milk.", "surahi", "basili"), T("Add the flour.", "un", "dokun"), T("Add a little salt.", "tuz", "dokun"), T("Mix, mix, mix!", "kasik", "cevir"), T("Cook it in the pan.", "tava", "basili"), T("Cut the apple.", "bicak", "kes", "m_elma"), T("Put it on a plate.", "tabak", "dokun")] } },
      { oyun: "enmerdiven", ad: "Haftanın Sepeti", yazi: "Haftanın bütün kelimeleri burada!", prm: mer([], ["egg", "milk", "bread", "cheese", "tomato", "onion", "carrot", "potato", "fish", "rice", "apple", "lemon", "soup", "salad"], 20) },
      { oyun: "enmektup", ad: "My Menu", yazi: "Nora’ya İngilizce bir menü kartı yaz. Ne pişireceksin?", prm: { kolay: 1, mutfak: 1, ornek: [["Hello, Nora!", "Merhaba Nora!"], ["I am a chef.", "Ben şefim."], ["I like soup.", "Çorbayı severim."], ["I like pancakes.", "Krep severim."], ["I don't like onions.", "Soğan sevmem."], ["Here you are!", "Buyur!"], ["Are you hungry?", "Aç mısın?"], ["Thank you!", "Teşekkürler!"]].map(([a, b]) => [E(a), b]), son: E("Yummy! Thank you, chef! I am very hungry!"), sontr: "Nefis! Teşekkürler şef! Çok açım!" } },
    ]),
  ] };

  // ---- Ev görevleri. en: şu günden sonra açılır; hafta 2: mutfak haftasında, yanında fasulye ölçüsü
  A.KARA.push(
    { en: "2027-01-08", ad: "İki Bardak Fasulye", yazi: "İki bardağa ıslak pamuk, her birine üçer kuru fasulye koy. Birini pencerenin önüne, birini karanlık bir dolaba yerleştir. Her gün birkaç damla su ver. Pazartesi oyundaki fasulye seninki kadar büyüyecek!", sor: "Sence hangisi daha çok uzar? Neden?", tip: "yazi" },
    { hafta: 2, ad: "Etiket Dedektifi", yazi: "Evde paketli bir yiyecek bul, arkasını çevir. En başta yazan, içinde en çok olandır. İlk üç malzemeyi oku.", sor: "Ürün neydi? İlk üç malzemesi ne?", tip: "yazi" },
    { hafta: 2, ad: "Buz ve Tuz", yazi: "İki tabağa birer buz koy. Birinin üstüne bir çay kaşığı tuz dök. On dakika sonra bak.", sor: "Hangisi önce eridi?", tip: "yazi" },
    { hafta: 2, ad: "Balonlu Şişe", yazi: "Bir büyüğünle: küçük şişeye bir kaşık kuru maya, iki kaşık şeker, yarım bardak ılık su koyun. Ağzına balon geçirin. Bir saat bekleyin.", sor: "Balona ne oldu?", tip: "yazi" },
    { hafta: 2, ad: "Aile Tarifi", yazi: "Ailenden birine sor: “Çocukken en sevdiğin yemek neydi, kim yapardı?” Ararsan da olur. Dinle, sonra yaz.", sor: "Hangi yemek, kim yaparmış?", tip: "yazi" },
    { hafta: 2, ad: "Menu", yazi: "Bu akşamın menüsünü İngilizce yaz, sofraya koy: soup, salad, bread, rice… Bilmediğini Nora gibi çizebilirsin.", sor: "Menüde neler vardı?", tip: "yazi" },
    { hafta: 2, ad: "Gerçek Sofra", yazi: "Babanla ya da annenle gerçek bir yemek yapın. Tarifi sen oku, ölçüleri sen koy. Ocak ve bıçak işi büyüklerin. Jüri, ev halkı!", sor: "Ne yaptınız, jüri ne dedi?", tip: "yazi" },
  );
})();
