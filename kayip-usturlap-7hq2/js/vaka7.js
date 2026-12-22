/* Kırık Zincir — vaka verisi (Dosya 7)
   Dedektif: Ayşe Sümeyra Enç (oyuncu "sen") · Konya, yatılı kız lisesi, yağmur
   ÇİZELGE (metinler buna göre): 2 Mayıs Salı 15.28 yazma okumaya çıktı · 16.10 Sinan yedek kartı aldı · 17.07 yazma dolaba döndü ·
   17.14 Meryem Hoca çıktı · 17.40 Müzeyyen Hanım yazmayı camdan gördü, çıktı · 18.05 Sinan → İrem · 18.20 Sinan → Vildan · 18.32 Sinan çıktı ·
   19.30–23.00 yağmur · 20.46 dolap yedek kartla açıldı · 20.52 Faruk Amca avluda · 3 Mayıs 07.30 Sinan girdi · 07.35 kart döndü · 08.05 dolap açıldı, "yok" ·
   08.20 Asya → müdire · 08.50 Perihan → müdire · 10.30 yağmur · 11.00 Zehra+Ayşe · 14.10 kasalar tartıldı · 15.30 Sinan izin aldı · 18.40 tren.
   GÖK (Konya, hesapla): yeni ay 24 Nisan 22.52 · ay batışı 26 Nisan 21.35, 27 Nisan 22.38, 28 Nisan 23.35 · ilk dördün 2 Mayıs · dolunay 8 Mayıs · 3 Mayıs = 8 Zilhicce 1449. */
(window.VAKALAR = window.VAKALAR || {})[7] = {
  no: 7,
  ad: "Kırık Zincir",
  adParca: ["Kırık", "Zincir"],
  dosyaNo: "2028/05",
  kapak: "s7_kapak",
  hava: "yagmur",
  girisAlt: "Yağmur altında eski bir yatılı okul. Yerinde olmayan bir kitap. Ve bir gecede bütün okulu dolaşan tek cümle.<br>Herkes kitabı arıyor. Sen önce o cümlenin peşine düşüyorsun: Kim, kimden duymuş?",
  bulutEk: "g",
  ifadeTarihi: "03.05.2028",
  bitisBaslik: "Kırık halka bulundu!",
  kisilerAciklama: ["Öteki ifadeleri Başkomiser Serkan Bey alıyor; 1. görevden sonra gelecek. Şimdilik Zehra Teyze'yi ve Müzeyyen Hanım'ı dinleyebilirsin.", "İfadeleri delillerle karşılaştır. Önemli gördüğün cevaba dokunursan işaretlenir."],
  digerleri: [
    ["p7_serkan", "Başkomiser Serkan Aktaş", "Konya Emniyeti · hep yanınızda"],
    ["p7_hatice", "Hatice Gök (Hatice Teyze)", "Okulun aşçısı · izinli"],
    ["p7b_betul", "Betül, İrem, Rana, Asya", "9-B sınıfından dört arkadaş · okulda yatılı kalıyorlar"],
    ["p7b_perihan", "Perihan Soylu", "Okul aile birliği başkanı · bir öğrencinin annesi"],
    ["p7_ismet", "İsmet Usta", "Ankara'da ciltçi · kütüphanenin eski dostu"],
    ["p_hande", "Komiser Hande Yılmaz", "Üsküdar Emniyeti · telefonla yardım ediyor"],
    ["p_ayse", "Ayşe Sümeyra Enç", "Sen! Teyzenle bir günlüğüne Konya'dasın."]
  ],
  gorevGrup: ["GÖREV 1 · SÖZ NASIL BÜYÜDÜ?", "GÖREV 2 · KİM KİMDEN DUYDU?", "GÖREV 3 · DÖRT KASA"],
  asama2: { bildirim: "📂 Yeni: 5 ifade ve 5 yer açıldı" },
  asama3: { yer: "gar", bildirim: "⏱️ Saat 18.05! Ankara treni 18.40'ta kalkıyor." },
  belge: {
    ust: "GÜLBAHÇE KIZ LİSESİ VE YAZMA KÜTÜPHANESİ",
    metin: "Bu belge, bir cümlenin izini kişi kişi geriye doğru süren, kopuk halkayı bulan, iki yüz altmış yıllık bir çiçek kitabını yerine, bir öğretmenin adını da temizine kavuşturan",
    imza2: ["Müzeyyen Aksoy", "Yazma Eser Uzmanı"],
    imza1: ["Nuran Erdem", "Okul Müdürü"],
    alt: "adına, bütün okulun teşekkürüyle verilmiştir."
  },
  defterOrnek: "Örnek:\nNuran Hanım ← ? ← ? ← ?\n17.07  Yazma dolapta\n20.46  ?\nKim “gördüm”, kim “görmüşler” diyor?",
  odak: {
    "kb-varis-zehra": "26% 20%", "kb-varis-ayse": "38% 25%", "kb-fisilti-meryem": "53% 26%",
    "kb-suphe-ayse": "34% 26%", "kb-suphe-zehra": "53% 24%", "kb-suphe-faruk": "86% 22%",
    "kb-gar-serkan": "49% 20%", "kb-helal-ayse": "36% 18%", "kb-helal-faruk": "66% 27%",
    "kb-son-meryem": "40% 26%", "kb-son-irem": "55% 32%", "kb-son-nuran": "7% 24%"
  },
  sohbetKisi: { ayse: ["p_ayse", "Sen"], zehra: ["p_zehra", "Zehra Teyze"] },

  kisiler: {
    zehra:    { ad: "Zehra Aydın", rol: "Müze müdürü · teyzen", portre: "p_zehra" },
    muzeyyen: { ad: "Müzeyyen Aksoy", rol: "Yazma eser uzmanı · 38 yıldır bu kütüphanede", portre: "p7_muzeyyen" },
    meryem:   { ad: "Meryem Tunç (Meryem Hoca)", rol: "Edebiyat öğretmeni · 9-B kitap kulübünün hocası", portre: "p7_meryem" },
    sinan:    { ad: "Sinan Erkut", rol: "Kütüphane müdür yardımcısı", portre: "p7_sinan" },
    faruk:    { ad: "Faruk Çalı (Faruk Amca)", rol: "Okulun hademesi · bahçedeki odada kalıyor", portre: "p7_faruk" },
    vildan:   { ad: "Vildan Ünal", rol: "Kantinci", portre: "p7b_vildan" },
    nuran:    { ad: "Nuran Erdem", rol: "Okul müdürü", portre: "p7_nuran" },
    hatice:   { ad: "Hatice Teyze", rol: "Okulun aşçısı", portre: "p7_hatice" },
    ismet:    { ad: "İsmet Usta", rol: "Ciltçi, Ankara", portre: "p7_ismet" },
    perihan:  { ad: "Perihan Hanım", rol: "Okul aile birliği başkanı", portre: "p7b_perihan" },
    betul:    { ad: "Betül", rol: "9-B öğrencisi", portre: "p7b_betul" },
    irem:     { ad: "İrem", rol: "9-B öğrencisi", portre: "p7b_irem" },
    rana:     { ad: "Rana", rol: "9-B öğrencisi", portre: "p7b_rana" },
    asya:     { ad: "Asya", rol: "9-B öğrencisi · o sabah nöbetçi", portre: "p7b_asya" },
    serkan:   { ad: "Başkomiser Serkan", rol: "Konya Emniyeti", portre: "p7_serkan" },
    hande:    { ad: "Komiser Hande Yılmaz", rol: "Üsküdar Emniyeti", portre: "p_hande" },
    ayse:     { ad: "Ayşe Sümeyra", rol: "Dedektif", portre: "p_ayse" }
  },

  /* ---------- SİNEMALAR ---------- */
  sinema: {
    giris: [
      { img: "s7_varis", hareket: "kb-sag", efekt: "yagmur",
        metin: "3 Mayıs 2028, Çarşamba. Konya'da yağmur. Taş kemerli, gül bahçeli eski bir okul: Gülbahçe Kız Lisesi. Avlusunun bir köşesinde küçük bir yazma kütüphanesi var. Yarın arefe; öğlen iki yüz on öğrenci bayram için evine dağılacak." },
      { img: "s7_varis", hareket: "kb-varis-zehra", konusan: "zehra", efekt: "yagmur",
        metin: "Buraya bir çiçek kitabı için geldik. Şükûfenâme derler; iki yüz altmış yıl önce bir usta, bahçesindeki laleleri, gülleri tek tek resmetmiş. Bizim müzenin bahar sergisine emanet alacağız." },
      { img: "s7_varis", hareket: "kb-varis-ayse", konusan: "ayse",
        metin: "Teyzeciğim... Biz geçerken niye herkes susuyor?" },
      { img: "s7_fisilti", hareket: "kb-yakin",
        metin: "Kitap yerinde yoktu. Dün gece kaybolmuştu. Ve bu sabah bütün okul aynı cümleyle uyanmıştı: “Meryem Hoca satmış.”" },
      { img: "s7_fisilti", hareket: "kb-fisilti-meryem", konusan: "meryem",
        metin: "Sabah sınıfa girdim, kimse yüzüme bakmadı. Ben yaklaşınca susuyorlar, geçince yeniden başlıyorlar. İçlerinden biri gelip sorsaydı, anlatırdım. Kimse sormadı." },
      { img: "e7_mudur", hareket: "kb-yakin", konusan: "nuran",
        metin: "Görevden alma yazısı masamda. Saat beşte müfettiş gelecek. Ben bu sözü tek kişiden duymadım Zehra Hanım; iki ayrı yerden duydum. Ateş olmayan yerden duman çıkmaz." },
      { img: "e7_kutuphane", hareket: "kb-yakin", konusan: "ayse",
        metin: "Herkes kitabı arıyor. Ben önce o cümleyi arayacağım. Bir cümle kendi kendine yürüyemez; biri birine söylemiştir. Geriye doğru gidersem ilk söyleyeni bulurum." },
      { img: "s7_kapak", hareket: "kb-yakin", konusan: "hande", tel: true,
        metin: "Güzel fikir Ayşe Sümeyra. Konya'dan Başkomiser Serkan Bey yanınızda olacak. Kuralları biliyorsun: teyzenin yanından ayrılmak yok, kimseyle tek başına yüzleşmek yok, delile dokunmak yok. Sen dinle, karşılaştır, göster." },
      { baslik: true, metin: "Dedektif Ayşe Sümeyra Enç · Vaka Dosyası 7" }
    ],
    gorev1: [
      { img: "e7_kutuphane", hareket: "kb-yakin", konusan: "ayse",
        metin: "Meryem Hoca okuldan çıktığında kitap dolaptaydı! Çantasındaki de defterlermiş. Kitabı gece 20.46'da biri yedek kartla almış." },
      { img: "e7_mudur", hareket: "kb-yakin", konusan: "nuran",
        metin: "Bunu sabah bana biri gösterseydi... Yine de yedek karta Meryem Hanım'ın da eli uzanırdı. Müfettiş yolda, yarın çocuklar evlerine dağılacak; söz de onlarla iki yüz on eve gidecek. Bana “değildir” yetmez. Kim olduğunu bilmem lazım." },
      { img: "s7_suphe", hareket: "kb-suphe-ayse", konusan: "ayse",
        metin: "Yedek kart Faruk Amca'nın odasında dururmuş! Gece 20.52'de sırtında çuvalla avludan geçmiş. Bir de “Sekizde yattım” diyor. O almış işte! Kitap çuvaldaydı!" },
      { img: "s7_suphe", hareket: "kb-suphe-faruk",
        metin: "Koridorun köşesinde bir kova usulca yere kondu. Faruk Amca oradaydı. Hepsini duymuştu. Bir şey demedi. Süpürgesini aldı, yağmura çıktı." },
      { img: "s7_suphe", hareket: "kb-suphe-zehra", konusan: "zehra",
        metin: "Elindeki deliller bir kartın nerede durduğunu, bir adamın nereden geçtiğini söylüyor. Çuvalda ne olduğunu söyleyen bir delil gördün mü? Gel, bakalım. Bakmadan bilmeyelim." },
      { img: "e7_kutuphane", hareket: "kb-yakin", konusan: "muzeyyen",
        metin: "Kızım, haberin izini sürmeyi biz hadîs âlimlerinden (rahmetullahi aleyhim) öğrendik. Onlar, Peygamber Efendimiz'den (sallallahü aleyhi ve sellem) gelen her haberi, aktaranları tek tek araştırarak almışlar; arada bir halka eksikse “kesik” demişler. O büyük ilim nerede, okul lafı nerede; aynı terazide tartılmaz. Ama biz de o büyüklerden usul öğrenir, sormadan inanmayız." }
    ],
    gorev2: [
      { img: "e7_semsiye", hareket: "kb-yakin", konusan: "ayse",
        metin: "Haber, hırsızlıktan önce çıkmış! Sinan Bey 18.05'te “yok” diyordu; kitap o saatte dolaptaydı. Dolap boşaldığında yedek kart da ondaymış. En güçlü şüpheli o. Ama kitabı bulmadan “O almış” demeyeceğim. Bu sefer bakacağım." },
      { img: "e7_faruk", hareket: "kb-yakin", konusan: "ayse",
        metin: "Faruk Amca'nın çuvalında ise ayakkabı varmış. Kızların sökülen ayakkabıları... Ben koridorun ortasında, herkesin içinde “O almış” dedim. Ben de o cümleyi taşıyanlardan farklı bir şey yapmadım ki." },
      { img: "e7_faruk", hareket: "kb-sag", konusan: "zehra",
        metin: "Bunu fark ettin ya. Akşam ona kendin söylersin. Şimdi gel; yetişmemiz gereken bir tren var." },
      { img: "e7_evrak", hareket: "kb-yakin", konusan: "serkan",
        metin: "Sinan Bey 15.30'da izin alıp çıkmış. Yanında dört karton kasa götürmüş: “Ciltçiye gidiyor; ikisi boş, ikisinde örnek var” demiş. 18.40 Ankara trenine bileti var." },
      { img: "s7_gar", hareket: "kb-yakin", efekt: "yagmur",
        metin: "Yağmur, bayram trafiği, bir türlü yeşile dönmeyen ışıklar... Saat 18.05'te Konya Garı'ndasınız. Tren peronda. Sen Zehra Teyze'yle bariyerin arkasındasın. Serkan Bey telefonda savcıya soruyor; savcı da ona: “Hangi kasa? Neden o?”" }
    ],
    final: [
      { img: "s7_gar", hareket: "kb-gar-serkan", konusan: "serkan",
        metin: "18.31. İzin geldi. Yalnız üçüncü kasanın bandını kesiyorum... Gri kâğıtların, koruyucu bezin arasında altın çiçekli bir kapak! Sinan Bey, bu tren sizsiz kalkacak. İfadenizi avukatınızın yanında alacağız." },
      { img: "e7_evrak", hareket: "kb-yakin", konusan: "serkan",
        metin: "Hepsini anlattı. Borcu varmış; bir koleksiyoncu para vaat etmiş. Önce sözü yaymış, gece yedek kartla dolabı açmış, kitabı binadan hiç çıkarmadan karton kasaya koymuş. Avluda ayak sesi duyunca telaşla kaçmış, şemsiyesini de unutmuş. “Herkes Meryem Hoca'yı konuşurken kimse kasalara bakmaz” diye düşünmüş." },
      { img: "s7_helal", hareket: "kb-helal-ayse", konusan: "ayse",
        metin: "Faruk Amca... Okula döner dönmez size geldim. Ben sizin için “O almış” dedim. Görmemiştim, sormamıştım. Siz de duydunuz. Hakkınızı helâl eder misiniz?" },
      { img: "s7_helal", hareket: "kb-helal-faruk", konusan: "faruk",
        metin: "Helâl olsun kızım. Herkes yanılır; kapıyı çalıp söyleyen az çıkar. Yalnız şu ayakkabı işi var ya... İşte o, sahiden aramızda kalsın." },
      { img: "s7_son", hareket: "kb-son-nuran", konusan: "nuran",
        metin: "Meryem Hanım, iki yerden duydum diye emin oldum. İkisinin de aynı ağızdan çıktığını sormadım. En kötüsü, size sormadım. Yazıyı yırttım. Yarın çocuklar dağılmadan, bütün okulun önünde doğrusunu ben söyleyeceğim. Hakkınızı helâl edin." },
      { img: "s7_son", hareket: "kb-son-irem", konusan: "irem",
        metin: "Hocam, çantayla kitabı yan yana ben koydum. Bu akşam Rana'yla, Asya'yla bütün odaları dolaştık. Sözü kime söylediysek doğrusunu da ona söyledik. Kırk iki kapı! Yanlışı söylemek daha kısa sürmüştü." },
      { img: "s7_son", hareket: "kb-son-meryem", konusan: "meryem",
        metin: "Helâl olsun, helâl olsun... Bayramdan sonra yeni bir kompozisyon konumuz var: “-dı ile -mış arasındaki uçurum.” En uzununu da ben yazacağım; bugün epey malzeme birikti." },
      { img: "e7_yaprak_harf", hareket: "kb-yakin", konusan: "faruk",
        metin: "Kızım, gitmeden şunu al. Büyük dedemden kalma bir kâğıt; dolapta durur. “Bir gün soran olursa verin” demiş. Altmış yıldır soran olmadı ama sen her şeyi soruyorsun." },
      { img: "e7_yaprak_harf", hareket: "kb-sag", konusan: "zehra",
        metin: "Bu el yazısını tanıyorum! Büyük dedem Müderris Ârif Efendi'nin. İlim Defteri'nin on yaprağını on talebesine emanet etmişti; demek biri Faruk Bey'in büyük dedesiymiş. Bak, köşesinde süslü bir harf: L. Adı da “Sözün Yolu”." }
    ]
  },

  /* ---------- YERLER ---------- */
  yerler: [
    { id: "yatakhane", ad: "Yatakhane Koridoru", img: "e7_yatakhane", asama: 1,
      metin: "Uzun koridor, iki yanda ahşap kapılar. Her kapının önünde bir çift ayakkabı. Söz buradan geçmiş; sen de geldiği yolu geri yürüyorsun. Herkese aynı şeyi soruyorsun: “Tam olarak hangi kelimelerle?”",
      deliller: ["fisilti", "betul"] },
    { id: "mudur", ad: "Müdür Odası", img: "e7_mudur", asama: 1,
      metin: "Masada kapağı açık bir dolmakalem, yarım kalmış resmî bir yazı, soğumuş çay. Nuran Hanım pencerenin önünde, sırtı dönük.",
      deliller: ["taslak", "telefon_notu"] },
    { id: "kutuphane", ad: "Okuma Salonu", img: "e7_kutuphane", asama: 1,
      metin: "Ceviz raflar, uzun masa, dipte cam kapaklı bir yazma dolabı. İçindeki kadife sehpa boş. Dolabın kapağı kart okutmadan açılmıyor; Sinan Bey “Dolabın kayıt cihazı bozuk” demiş, kimse de bakmamış. Müzeyyen Hanım gözlüğünü takıp düğmeye basınca cihaz takır takır dökümü veriyor.",
      deliller: ["yazma_karti", "dolap_kaydi"] },
    { id: "ogretmen", ad: "Öğretmenler Odası", img: "e7_ogretmen", asama: 1,
      metin: "Meryem Hoca'nın masası pencerenin yanında. Kahverengi çantası sabah getirdiği gibi duruyor, ağzı açık. Yanında bir gül. Zımbanın altında katlanmış bir not var. Serkan Bey gösteriyor, siz bakıyorsunuz.",
      deliller: ["defterler", "masadaki_not"] },
    { id: "kapi", ad: "Avlu Kapısı", img: "s7_varis", asama: 1,
      metin: "Avluya açılan tek büyük kapı burası. Bekçi kim girdi, kim çıktı yazar; havayı bile not eder. Kütüphanenin ayrıca arka sokağa açılan küçük bir kapısı var; onun anahtarı kütüphanecilerde. Avluyu bir kamera görüyor.",
      deliller: ["kapi_defteri", "avlu_kamera"] },

    { id: "masa", ad: "Müzeyyen Hanım'ın Masası", img: "e7_kutuphane", asama: 2,
      metin: "Müzeyyen Hanım masayı boşaltıyor, önüne bir avuç kart koyuyor. Her kartta bir kişi. “Haberi baştan değil, sondan tut kızım” diyor. “Sana söyleyene sor: Sen kimden duydun? Sonra ona sor. Bir yerde ya hakikate varırsın ya boşluğa.”",
      deliller: ["zincir"] },
    { id: "etut", ad: "Kızların Etüt Salonu", img: "e7_etut", asama: 2,
      metin: "Uzun masalar, yeşil lambalar, pencerenin önünde küçük bir teleskop. Gök meraklısı kızlar her akşam ayı çizip panoya iğneliyor. Dört arkadaş yan yana oturmuş; hiçbiri başını kaldırmıyor.",
      deliller: ["kizlar", "ay_defteri"] },
    { id: "farukoda", ad: "Faruk Amca'nın Odası", img: "e7_faruk", asama: 2,
      metin: "Kazan dairesinin yanında, sıcacık küçük bir oda. Kapısı açık. Faruk Amca “Bakın, saklım yok” dedi, kendisi avluda kaldı. Çiviye asılı boş bir çuval, duvarda anahtarlar, ipe bağlı kalemiyle bir defter.",
      deliller: ["ayakkabilar", "kart_defteri"] },
    { id: "giris", ad: "Kütüphane Girişi", img: "e7_semsiye", asama: 2,
      metin: "Pirinç bir şemsiyelik, boş bir askı, küçük masada ziyaretçi defteri. Müzeyyen Hanım her sabah saat sekizde kapıyı açınca önce burayı süpürür.",
      deliller: ["semsiye", "ziyaret"] },
    { id: "mutfak", ad: "Okulun Mutfağı", img: "e7_mutfak", asama: 2,
      metin: "Hatice Teyze'nin mavi önlüğü çivide asılı; kendisi izinli. Kiler kapısındaki izin çizelgesinde “Hatice Gök: 29 Nisan – 8 Mayıs” yazıyor. Duvarda yapraklı bir takvim var.",
      deliller: ["hatice_mesaj", "bilet", "takvim"] },

    { id: "gar", ad: "Konya Garı, 2. Peron", img: "s7_gar", asama: 3,
      metin: "Bayram kalabalığı, bavullar, anonslar. Sinan Bey peronun ucunda, el arabasında dört gri karton kasayla duruyor; Serkan Bey yanında. İzin gelmeden kasalar açılamaz. Ama garın terazisinde herkesin yükü tartılır; görevli bekliyor, sen hangi kasayı göstereceksin?",
      deliller: ["tarti", "tren_pano", "ismet_mesaj"] },
    { id: "evrak", ad: "Kütüphanenin Evrak Odası", img: "e7_evrak", asama: 3,
      metin: "Müzeyyen Hanım okulda kaldı; bakmanız için buranın saat 14.10'da, kasalar tartılırken çekilmiş fotoğrafını gönderiyor. Kütüphaneden çıkan her paket burada tartılır, fişi kesilir. Çöp sepetinden de buruşturulmuş bir kâğıt çıkmış; polis memuru torbaya koyup fotoğrafını çekmiş.",
      deliller: ["cikis_fisi", "burusuk_not"] }
  ],

  /* ---------- İFADELER ---------- */
  ifadeler: [
    { kisi: "zehra", asama: 1, baslik: "Zehra Teyze anlatıyor",
      soru: [
        ["Kitap neden bu kadar önemli?", "Tek nüsha çünkü. Ustası bahçesindeki lalelere, güllere bakarak çizmiş; o lalelerin çoğu bugün hiçbir bahçede yok. Kaybolursa o çiçekleri bir daha kimse göremez."],
        ["Meryem Hoca'yı tanıyor musun?", "Telefondan. Bir aydır sergi için yazışıyoruz. Kulübündeki kızlarla her çiçeğin adını, hikâyesini çıkardılar. Bana gönderdiği her bilginin yanında “şu kitapta, şu sayfada gördüm” yazar. Böyle bir insandır."],
        ["Bugün neden bu kadar acele ediyoruz?", "Müfettiş saat beşte geliyor. Yarın da öğlen okul boşalacak. Bir söz okulun içindeyken toplanır; iki yüz on eve dağılınca kim toplayacak?"]
      ] },
    { kisi: "muzeyyen", asama: 1, baslik: "Müzeyyen Hanım anlatıyor",
      soru: [
        ["Kitabı en son ne zaman gördünüz?", "Dün 17.40'ta. Paltomu giyerken dolabın camından baktım, sehpasında duruyordu. Her akşam bakarım, otuz sekiz yıllık huy. Nuran Hanım'a da söyledim; Sinan Bey “Yaşlılık, yanlış hatırlıyordur” demiş."],
        ["Yokluğu ne zaman fark edildi?", "Bu sabah 08.05'te. Sinan Bey kartını okuttu, dolabı açtı, “Eyvah, yazma yok!” dedi. Ben arkasındaydım."],
        ["Kitabın İstanbul'a gitmesini istemediğiniz doğru mu?", "Doğru. Müdürlüğe dilekçe bile yazdım: “Yol yorar, gitmesin.” Ama istememek başka, almak başka. Saklayacak olsam dilekçe mi yazardım?"],
        ["Dolabın yedek kartı nerede durur?", "Faruk Bey'in odasındaki anahtar tahtasında. Bir şey olursa gece de açılabilsin diye."]
      ] },
    { kisi: "meryem", asama: 2, baslik: "İfade tutanağı", ekler: ["noter"],
      soru: [
        ["Kitabı ne yaptınız?", "Kulüp 17.00'de bitti. 17.05'te kitabı Sinan Bey'e elden verdim. Dolaba koyarken yanındaydım; sehpaya yerleştirdi, kapağı kapattı."],
        ["28 Nisan gecesi okulun bahçesinde miydiniz?", "Hayır. O hafta sonu Karaman'da, annemin yanındaydım. Kiminle pazarlık edecekmişim, onu da bilmiyorum."],
        ["Masanızdaki “Satış tamam” notu nedir?", "Arabam! Annem ameliyat olacak, arabamı sattım. Noter kâğıdı çantamda. Demek onu da kitaba saydılar..."],
        ["Bu sözü kimin çıkardığını düşünüyorsunuz?", "Bilmiyorum. Bilmeden ad söylemem. Bana yapılanı ben başkasına yapmayayım."]
      ] },
    { kisi: "sinan", asama: 2, baslik: "İfade tutanağı",
      soru: [
        ["Kitabı en son ne zaman gördünüz?", "Meryem Hanım 17.05'te getirdi, 17.07'de dolaba koydum, doğru. Ama saat altıda camdan bir baktım, yerinde yoktu. Akşam emin olamadım. Sabah Müzeyyen Hanım'ın yanında açınca kesinleşti."],
        ["“Meryem Hoca satmış” sözünü siz mi çıkardınız?", "Ne münasebet! Ben de duydum. Aşçımız Hatice Teyze anlattı: 28 Nisan gecesi, saat on ikiye on vardı, bahçede çardağın altındaydık. Meryem Hanım'ı kapıda bir adamla pazarlık ederken görmüş. Tam dolunay vardı, bahçe gündüz gibiydi; Hatice Teyze'nin yüzünü bile açık seçik görüyordum."],
        ["Dün akşam neredeydiniz?", "18.32'de çıktım, evime gittim. Bu sabah 07.30'a kadar okula adımımı atmadım."],
        ["Yedek kartı aldınız mı?", "Hayır. Kendi kartım var, yedekle işim olmaz."]
      ] },
    { kisi: "faruk", asama: 2, baslik: "İfade tutanağı",
      soru: [
        ["Dün gece kaçta yattınız?", "Sekizde yattım."],
        ["Kamerada 20.52'de avludasınız, sırtınızda çuval var.", "Yatmadım öyleyse. Doğru, avludaydım. Ama çuvalda ne olduğunu söylemem. Kötü bir şey değil. Söylersem başkaları mahcup olur. Siz beni ne sanarsanız sanın."],
        ["Avluda bir şey gördünüz mü?", "Kütüphanenin içinde bir ışık yandı söndü. Müzeyyen Hanım'dır dedim, üstünde durmadım. Keşke dursaydım."],
        ["Yedek kart sizde mi durur?", "Odamdaki tahtada asılı durur. Kim alırsa saatini deftere yazarım. Defter orada, bakın."],
        ["Meryem Hoca'yla ilgili sözü duydunuz mu?", "Dün akşam Vildan Hanım söyledi. İki kulağımdan girdi, ağzımdan çıkmadı. Gözümün görmediğini dilim niye taşısın?"]
      ] },
    { kisi: "vildan", asama: 2, baslik: "İfade tutanağı",
      soru: [
        ["Sözü kimden duydunuz?", "Sinan Bey'den. Dün 18.20'de, çayını alırken. “Meryem Hoca'yı bir adamla pazarlık ederken görmüşler. Aramızda kalsın” dedi."],
        ["Kime söylediniz?", "Bir Faruk Bey'e, bir Perihan Hanım'a. Perihan Hanım bu sabah 07.55'te bayram çöreğini sormak için aramıştı. Aramızda kalsın diyerek söyledim ama!"],
        ["Aynen mi söylediniz?", "Kelimesi kelimesine! Ben söze söz katmam. Perihan Hanım bir saat geçmeden müdür hanımı aramış, “Satmış, parasını da almış” demiş. Ben parayı ağzıma almadım."]
      ] },
    { kisi: "nuran", asama: 2, baslik: "Nuran Hanım anlatıyor",
      soru: [
        ["Sözü kimlerden duydunuz?", "08.20'de nöbetçi öğrenci Asya geldi. 08.50'de okul aile birliğinden Perihan Hanım telefon etti. Biri yatakhaneden, biri dışarıdan. Birbirleriyle konuşmamışlar. İki ayrı yerden duyunca “Demek doğru” dedim."],
        ["Onlara “Siz kimden duydunuz?” diye sordunuz mu?", "...Hayır."],
        ["Meryem Hoca'ya sordunuz mu?", "Hayır. İki kişi arasında söz taşımanın ne büyük günah olduğunu çocuklara ben anlatırım. O telefonu kapatınca kendim unuttum."]
      ] }
  ],

  /* ---------- DELİLLER ---------- */
  deliller: {
    /* yatakhane */
    fisilti: { ad: "Bir cümlenin beş hâli", tur: "v7_fisilti", ikon: "👂",
      ust: "Zehra Teyze'yle beş kişiye sordunuz: “Tam olarak hangi kelimelerle söyledin?” Söz ağızdan ağıza yukarıdan aşağıya inmiş. Her satırda, bir üst satırda hiç olmayan sözlere dokun.",
      satirlar: [
        { kim: "betul", ne: "2 Mayıs, akşam yemeğinde arkadaşlarına", kelime: [["Meryem Hoca'nın", 0], ["çantası", 0], ["çok", 0], ["ağırdı,", 0], ["kapıya kadar", 0], ["ben taşıdım.", 0]] },
        { kim: "irem", ne: "2 Mayıs, 21.30, Rana'ya · “Kitabı kimden duydun?” deyince susuyor", kelime: [["Meryem Hoca'nın", 0], ["çantası", 0], ["çok", 0], ["ağırmış,", 1], ["yazma da", 1], ["yerinde yokmuş.", 1]] },
        { kim: "rana", ne: "3 Mayıs, 07.15, kahvaltıda Asya'ya", kelime: [["Yazma", 0], ["yerinde yokmuş,", 0], ["Meryem Hoca'nın", 0], ["çantasındaymış.", 1]] },
        { kim: "asya", ne: "3 Mayıs, 08.20, Nuran Hanım'a", kelime: [["Meryem Hoca", 0], ["yazmayı", 0], ["çantasında", 0], ["götürmüş,", 1], ["satacakmış.", 1]] },
        { kim: "nuran", ne: "3 Mayıs, 09.30, resmî yazıda", kelime: [["Meryem Hoca", 0], ["yazmayı", 0], ["çantasında", 0], ["götürmüş", 0], ["ve satmıştır.", 1]] }
      ],
      not: "Betül'ün “ağırdı” dediği çanta, İrem'de “ağırmış” olmuş. “Yazma” söze İrem'de girmiş, “götürmek” ve “satmak” Asya'da. Sonunda resmî bir yazıya girmiş. Son cümlede ne çantanın ağırlığı kalmış ne de onu taşıyan." },
    betul: { ad: "Betül'le konuşma", tur: "sohbet", ikon: "💬", img: "e7_yatakhane",
      satirlar: [
        ["ayse", "Çantayı sen mi taşıdın Betül?"],
        ["betul", "Kapıya kadar. Yağmur başlamamıştı daha. Meryem Hoca'nın öbür eli katalog doluydu, çantayı ben aldım. Kolum koptu!"],
        ["ayse", "İçinde ne vardı?"],
        ["betul", "Bizim defterler! Bütün 9-B'nin kompozisyonları. Ağzı kapanmıyordu, benimki en üstteydi, mavi kabından tanıdım. “Bu gece okuyacağım” dedi."],
        ["ayse", "Bunu sabah söyledin mi?"],
        ["betul", "Kimse “İçinde ne vardı?” diye sormadı ki. Herkes “Ağır mıydı?” diye sordu."]
      ] },

    /* müdür odası */
    taslak: { ad: "Yarım kalmış yazı", tur: "belge", ikon: "📄",
      baslik: "GÜLBAHÇE KIZ LİSESİ MÜDÜRLÜĞÜ · 3 MAYIS 2028",
      satir: [["Konu", "Meryem Tunç'un görevden alınması"], ["Sebep", "“Meryem Hoca yazmayı çantasında götürmüş ve satmıştır.”"], ["Gören", "(boş bırakılmış)"], ["Durum", "İmzalanmadı. Müfettiş 17.00'de gelecek."]] },
    telefon_notu: { ad: "Nuran Hanım'ın not kâğıdı", tur: "el", ikon: "📞",
      baslik: "Bu sabah",
      satirlar: ["08.20  Asya geldi. “Meryem Hoca yazmayı çantasında götürmüş, satacakmış.”", "08.50  Perihan Hanım aradı. “Satmış, parasını da almış.”", "İki ayrı kişi. Biri içeriden, biri dışarıdan.", "Demek doğru."] },

    /* kütüphane */
    yazma_karti: { ad: "Kayıp kitabın kartı", tur: "eser", ikon: "🌷", img: "e7_yazma",
      satir: [["Eser", "Şükûfenâme (çiçek kitabı); yazma, yani elle yazılmış"], ["Tarih", "1768"], ["İçinde", "52 lale, 31 gül; elle boyanmış"], ["Ağırlık", "1,40 kg (kutusuz)"], ["Not", "Dünyada tek nüsha. Işığı ve nemi ayarlı dolapta, kadife sehpada durur."]] },
    dolap_kaydi: { ad: "Yazma dolabının kaydı", tur: "kayit", ikon: "🗄️",
      baslik: "YAZMA DOLABI · KAPAK KAYDI",
      alt: "Döküm: Müzeyyen Aksoy · cihaz çalışıyor, saati doğru",
      sutun: ["Gün ve saat", "Okutulan kart", "Kapak kapanınca sehpa"],
      satir: [
        ["2 Mayıs 15.28", "S. Erkut", "BOŞ (kitap okumaya çıktı)"],
        ["2 Mayıs 17.07", "S. Erkut", "DOLU"],
        ["2 Mayıs 20.46", "Yedek kart", "BOŞ"],
        ["3 Mayıs 08.05", "S. Erkut", "BOŞ"]
      ],
      dip: "Sehpanın altındaki algılayıcı, üstünde kitap varsa “DOLU” yazar. Kapak kart okutulmadan açılmaz; bu dört açılıştan başka açılış yok." },

    /* öğretmenler odası */
    defterler: { ad: "Meryem Hoca'nın çantası", tur: "foto", ikon: "💼", img: "e7_ogretmen",
      bilgi: "Öğretmenler odası · 3 Mayıs 11.40 · Serkan Bey'in fotoğrafı",
      not: "Çanta tıka basa mavi kaplı defter dolu; sığmayanlar masaya yığılmış. Serkan Bey tek tek saydı: 9-B'nin kompozisyon defterleri, 31 tane. Hepsinin altına kırmızı kalemle bir iki satır yazılmış. Hepsi birden 7,5 kilo." },
    masadaki_not: { ad: "Zımbanın altındaki not", tur: "not", ikon: "📝",
      baslik: "Meryem Hoca'nın el yazısı",
      satirlar: ["2 Mayıs", "Satış tamam. Parası yarın yatıyor.", "Bayramdan önce teslim.", "Annemi ara!"] },

    /* kapı */
    kapi_defteri: { ad: "Bekçinin defteri", tur: "kayit", ikon: "📒",
      baslik: "AVLU KAPISI · 2 – 3 MAYIS",
      alt: "Giren, çıkan, hava",
      sutun: ["Saat", "Kim / ne", "Not"],
      satir: [
        ["2 Mayıs 17.14", "Meryem Tunç çıktı", "Büyük çantayı kapıya kadar Betül taşıdı"],
        ["17.40", "Müzeyyen Aksoy çıktı", "—"],
        ["18.32", "Sinan Erkut çıktı", "Şemsiyesi elinde; hava kuru"],
        ["19.30", "Yağmur başladı", "—"],
        ["23.00", "Yağmur dindi", "—"],
        ["3 Mayıs 07.30", "Sinan Erkut girdi", "Elleri boş; hava açık, yerler kurudu"],
        ["08.00", "Müzeyyen Aksoy, Meryem Tunç girdi", "Meryem Hoca'nın çantası yine ağır"],
        ["10.30", "Yağmur yeniden başladı", "—"],
        ["11.00", "Zehra Aydın ve yeğeni girdi", "İstanbul'dan misafir"]
      ],
      dip: "Bekçi yalnız bu kapıyı görür. Kütüphanenin arka sokak kapısı ayrıdır." },
    avlu_kamera: { ad: "Avlu kamerası", tur: "kamera", ikon: "📹",
      kareler: [
        { kam: "AVLU · yatakhane yönü", saat: "02.05.2028  20:52:14", img: "e7_avlu" },
        { kam: "KÜTÜPHANE ARKA SOKAK", saat: "02.05.2028  20:52:14", sinyalYok: true }
      ],
      not: "20.52'de Faruk Amca sırtında dolu bir çuvalla avluyu geçiyor. Arka sokaktaki kamera o akşam yağmurda bağlantıyı kaybetmiş." },

    /* zincir */
    zincir: { ad: "Haberin zinciri", tur: "v7_zincir", ikon: "⛓️",
      ust: "Söz sonunda Nuran Hanım'a iki koldan geldi. Karta dokun, ne dediğini oku, sonra tahtadaki yerine dokun. Sağdan sola git: Ona kim söylemiş? Ona kim? Tutan halkalar altın rengi olur. İki kart artacak.",
      ust2: "Zincir dizildi. Şimdi üç mühür var. Söylenenleri dosyandaki delillerle karşılaştır.",
      ust3: "Haberin zinciri. Kırmızı mühür “evet”, boş mühür “hayır” demek.",
      son: "nuran", kokKisi: "hatice",
      sonNot: "“Bana 08.20'de Asya, 08.50'de Perihan Hanım söyledi.”",
      kisaAd: { nuran: "Nuran Hanım", hatice: "Hatice Teyze", sinan: "Sinan Bey", vildan: "Vildan Hanım", perihan: "Perihan Hanım", faruk: "Faruk Amca" },
      sorular: [
        { kisa: "Görüşmüşler mi?", soru: "Altı kişiden biri, “Ondan duydum” dediği kişiyle o gün, orada görüşmüş olamaz. Kim?", tek: { deger: false, dugme: "Bu görüşme olamaz" }, ipucu: "Söylenen yerde, söylenen saatte iki kişi de bulunabilir miydi? Biletlere, mesajlara, defterlere bak." },
        { kisa: "Olduğu gibi mi aktarmış?", soru: "Altı kişiden yalnız biri duyduğu sözü olduğu gibi aktarmış. Kim?", tek: { deger: true, dugme: "Bu kişi hiç değiştirmemiş" }, ipucu: "Duyduğu cümleyle söylediği cümleyi kelime kelime karşılaştır." },
        { kisa: "Sözü doğru çıkıyor mu?", soru: "Altı kişiden birinin kendisi için söylediği, dosyandaki kayıtlara uymuyor. Kim?", tek: { deger: false, dugme: "Bu kişinin sözü tutmuyor" }, ipucu: "Yanılmak başka, doğru söylememek başka. Kim, kendi yaptığını saklıyor? Kayıtlara bak." }
      ],
      kartlar: {
        asya: { kimden: "rana", kime: "nuran", not: "“Rana'dan duydum, kahvaltıda. Nöbetçiydim; 08.20'de Nuran Hanım'a ben söyledim.”", cevap: [true, false, true],
          bak: [["“Kahvaltıda Rana'dan duydum. Aynı masadaydık.”"], ["Duyduğu: “Yazma yerinde yokmuş, Meryem Hoca'nın çantasındaymış.”", "Söylediği: “Meryem Hoca yazmayı çantasında götürmüş, satacakmış.”"], ["“Müdür hanıma ben söyledim. ‘Satacakmış’ı da ben ekledim, öyle sandım.”"]] },
        rana: { kimden: "irem", kime: "asya", not: "“Gece İrem'den duydum, aynı odadayız. Sabah Asya'ya anlattım.”", cevap: [true, false, true],
          bak: [["“Gece 21.30'da İrem'den duydum. İkimiz de 12 numaralı odada kalıyoruz.”"], ["Duyduğu: “Meryem Hoca'nın çantası çok ağırmış, yazma da yerinde yokmuş.”", "Söylediği: “Yazma yerinde yokmuş, Meryem Hoca'nın çantasındaymış.”"], ["“Uykuluydum, karıştırmış olabilirim. Asya'ya ben söyledim, saklamıyorum.”"]] },
        irem: { kimden: "sinan", kime: "rana", not: "“Kütüphaneye kitap bırakmaya gitmiştim. Sinan Bey söyledi. Gece de Rana'ya anlattım.”", cevap: [true, false, true],
          bak: [["“2 Mayıs 18.05'te kütüphanede Sinan Bey'den duydum. Kitap bırakmaya gitmiştim.”"], ["Duyduğu: “Yazma yerinde yok. En son Meryem Hoca'daydı. Aramızda kalsın.”", "Söylediği: “Meryem Hoca'nın çantası çok ağırmış, yazma da yerinde yokmuş.”"], ["“Çantayı Betül'den duymuştum. İkisini yan yana ben koydum. Önce sustum, korktum. Ama ben yaptım.”"]] },
        perihan: { kimden: "vildan", kime: "nuran", not: "“Vildan Hanım'dan duydum, telefonda. Sonra Nuran Hanım'ı aradım.”", cevap: [true, false, true],
          bak: [["“Bu sabah 07.55'te telefonda Vildan Hanım'dan duydum.”"], ["Duyduğu: “Meryem Hoca'yı bir adamla pazarlık ederken görmüşler. Aramızda kalsın.”", "Söylediği: “Satmış, parasını da almış.”"], ["“08.50'de Nuran Hanım'ı ben aradım. Pazarlık varsa para da vardır diye düşündüm.”"]] },
        vildan: { kimden: "sinan", kime: "perihan", not: "“Dün akşam Sinan Bey'den duydum, çayını alırken. Sabah Perihan Hanım'a söyledim.”", cevap: [true, true, true],
          bak: [["“2 Mayıs 18.20'de kantinde Sinan Bey'den duydum. Çay aldı, simit aldı.”"], ["Duyduğu: “Meryem Hoca'yı bir adamla pazarlık ederken görmüşler. Aramızda kalsın.”", "Söylediği: “Meryem Hoca'yı bir adamla pazarlık ederken görmüşler. Aramızda kalsın.”"], ["“Hem Faruk Bey'e söyledim hem Perihan Hanım'a. İkisini de saklamıyorum.”"]] },
        sinan: { kimden: "hatice", kime: "irem", not: "“Ben de Hatice Teyze'den duydum. 28 Nisan gecesi, bahçede.”", cevap: [false, false, false],
          bak: [["“28 Nisan gecesi 23.50'de, okulun bahçesinde Hatice Teyze'den duydum.”"], ["Duyduğunu söylediği: “Meryem Hoca'yı kapıda bir adamla pazarlık ederken görmüş.”", "İrem'e söylediği: “Yazma yerinde yok. En son Meryem Hoca'daydı. Aramızda kalsın.”"], ["“Yedek kartı almadım. Saat altıda camdan baktım, kitap yerinde yoktu.”"]] },
        hatice: { kimden: null, kime: "sinan", not: "Sinan Bey'e göre sözün kaynağı o. Kendisi okulda yok, izinli.", cevap: [], bak: [] },
        betul: { kimden: null, kime: null, not: "“Ben kimseden duymadım. Çantayı taşıdım, ağırdı. Kitap için bir şey söylemedim.”", cevap: [], bak: [] },
        faruk: { kimden: "vildan", kime: null, not: "“Vildan Hanım'dan duydum. Kimseye söylemedim, bende kaldı.”", cevap: [], bak: [] }
      },
      not: "İki kol da aynı kişiye varıyor: Sinan Bey. Onun “Hatice Teyze'den duydum” halkası ise kopuk; o gece orada böyle bir konuşma olamaz. Vildan Hanım sözü hiç değiştirmeden taşımış ama başı kopuk olunca o da doğruya varmamış." },

    /* etüt */
    kizlar: { ad: "Dört arkadaşla konuşma", tur: "sohbet", ikon: "💬", img: "e7_etut",
      satirlar: [
        ["ayse", "Kızmaya gelmedim. Yalnız sırayı arıyorum: Sen kimden duydun?"],
        ["asya", "Rana'dan, kahvaltıda. Nöbetçiydim, haber vermek görevim sandım."],
        ["rana", "Bana gece İrem söyledi. Uyumak üzereydim."],
        ["irem", "Ben kimseye bir şey... Tamam. Bendim. Kütüphaneye kitap bırakmaya gitmiştim. Sinan Bey, “Yazma yerinde yok, en son Meryem Hoca'daydı. Aramızda kalsın” dedi."],
        ["ayse", "Çantayı da o mu söyledi?"],
        ["irem", "Hayır. Çantayı yemekte Betül söylemişti. İkisini yan yana ben koydum. Yan yana durunca doğru gibi göründü."],
        ["ayse", "Kapıların önündeki ayakkabılar ne güzel dikilmiş. Kim yapıyor?"],
        ["rana", "Bilmiyoruz! Tabanı açılan ayakkabıyı akşamdan kapıya koyuyoruz, sabah dikilmiş buluyoruz. Bir kere “Teşekkür ederiz, kimsiniz?” diye kâğıt bıraktık. Altına “Güle güle giy” yazmış, o kadar."]
      ] },
    ay_defteri: { ad: "Kızların gök defteri", tur: "kayit", ikon: "🔭",
      baslik: "HER AKŞAM BİR AY · NİSAN–MAYIS 2028",
      alt: "Teleskopla bakıp çiziyoruz. Saatler Konya'da, bizim pencereden.",
      sutun: ["Akşam", "Çizdiğimiz ay", "Ay kaçta battı?"],
      satir: [
        ["26 Nisan Çarşamba", "İp gibi incecik, batıda", "21.35"],
        ["27 Nisan Perşembe", "İnce hilal", "22.38"],
        ["28 Nisan Cuma", "— (hafta sonu izni, çizen yok)", "—"],
        ["1 Mayıs Pazartesi", "Yarıma az kalmış", "Yatma saati geçti"],
        ["2 Mayıs Salı", "Yarım ay; 19.10'da çizdik, sonra yağmur başladı", "Göremedik"]
      ],
      dip: "Asya'nın notu: Batış saatlerini alt alta yazınca bir sıra çıkıyor. Bir akşam atlasak bile ay sırasını bozmuyor." },

    /* faruk */
    ayakkabilar: { ad: "Tezgâhın üstü", tur: "foto", ikon: "🧵", img: "e7_faruk",
      bilgi: "Faruk Amca'nın odası · 3 Mayıs 13.10",
      not: "Deri delmeye yarayan sivri bir biz, mumlu iplik, tutkal. Altı çift kız ayakkabısı; bazılarının tabanı yeni dikilmiş. Yandaki kâğıtta kapı numaraları yazıyor: “12, 15, 15, 21, 30, 34. Hepsi yatınca bırak, ses etme.” Çividen sarkan boş çuvalın dibinde bir çocuk ayakkabısı bağcığı kalmış." },
    kart_defteri: { ad: "Anahtar tahtasının defteri", tur: "el", ikon: "🗝️",
      baslik: "Kim aldı, ne zaman getirdi",
      satirlar: ["18 Nisan 09.00  Yedek kart → Müzeyyen Hanım. Aynı gün 09.20 geldi.", "2 Mayıs 11.15  Spor salonu anahtarı → Beden hocası. 12.00 geldi.", "2 Mayıs 16.10  Yedek kart → Sinan Bey. “Benim kart okumuyor” dedi.", "3 Mayıs 07.35  Sinan Bey yedek kartı getirdi, kendi eliyle astı."] },

    /* giriş */
    semsiye: { ad: "Şemsiyelikteki şemsiye", tur: "foto", ikon: "☂️", img: "e7_semsiye",
      bilgi: "Kütüphane girişi · 3 Mayıs 08.00 · Müzeyyen Hanım'ın fotoğrafı",
      not: "Müzeyyen Hanım: “Kapıyı açtım, Sinan Bey'in şemsiyesi şemsiyelikteydi. Dün akşam ben çıkarken orası boştu. Altına bir avuç su birikmiş; sahibi unuttu diye fotoğrafını çektim.” Dışarısı kuru, yerler kuru." },
    ziyaret: { ad: "Ziyaretçi defteri", tur: "kayit", ikon: "📖",
      baslik: "GÜLBAHÇE YAZMA KÜTÜPHANESİ · ZİYARETÇİ DEFTERİ",
      sutun: ["Gün ve saat", "Gelen", "Ne için", "Görevli"],
      satir: [
        ["2 Mayıs 15.30–17.00", "9-B Kitap Kulübü (Meryem Tunç)", "Şükûfenâme çalışması", "M. Aksoy"],
        ["2 Mayıs 17.45", "Kapı ziyaretçiye kapandı", "—", "S. Erkut"],
        ["2 Mayıs 18.05–18.12", "İrem Koç (9-B)", "Kitap bıraktı (kapanıştan sonra, görevlinin izniyle)", "S. Erkut"],
        ["3 Mayıs 08.00", "Açılış", "—", "M. Aksoy"]
      ] },

    /* mutfak */
    hatice_mesaj: { ad: "Hatice Teyze'yle yazışma", tur: "mesaj", ikon: "📱", kisi: "Hatice Teyze (aşçı)", sahip: "Zehra Teyze",
      mesajlar: [
        { kim: "ben", saat: "13.42", metin: "Hatice Hanım, ben Zehra Aydın, okuldan yazıyorum. 28 Nisan gecesi bahçede Sinan Bey'e bir şey anlattınız mı?" },
        { kim: "o", saat: "13.47", metin: "Ne bahçesi Zehra Hanım? Ben 27'sinde sabah treniyle Ankara'ya geldim. 28'inde gözümden ameliyat oldum, o gece hastanede yattım, gözüm bantlıydı." },
        { kim: "ben", saat: "13.48", metin: "Kapıdaki çizelgede izniniz 29'unda başlıyor yazıyor." },
        { kim: "o", saat: "13.50", metin: "Ameliyatı öne aldılar. Çizelgeyi düzeltmeye vakit olmadı, bir Faruk Efendi bilir, bavulumu o taşıdı. Biletimi de hastane kâğıdımı da gönderiyorum: 28 Nisan'da yatmışım, 29'u sabah çıkmışım. Meryem Hoca'm için laf mı ediyorlar? O kızcağız kimsenin iğnesine dokunmaz." }
      ] },
    bilet: { ad: "Tren bileti", tur: "fis", ikon: "🎫",
      satirlar: ["YÜKSEK HIZLI TREN", "KONYA → ANKARA", "27 NİSAN 2028 PERŞEMBE", "KALKIŞ 07.30", "YOLCU: HATİCE GÖK", "DÖNÜŞ: 9 MAYIS 2028"] },
    takvim: { ad: "Duvar takvimi", tur: "pano", ikon: "📅",
      baslik: "3 MAYIS 2028 · ÇARŞAMBA",
      metin: "8 Zilhicce 1449. Yarın arefe. Güneş 19.43'te batıyor. Yaprağın altında aşçının el yazısı: “Bayram çöreği için un!”" },

    noter: { ad: "Noter kâğıdı", tur: "belge", ikon: "🚗",
      baslik: "ARAÇ SATIŞ SÖZLEŞMESİ · 2 MAYIS 2028",
      satir: [["Satan", "Meryem Tunç"], ["Satılan", "2014 model otomobil"], ["Ödeme", "3 Mayıs'ta banka hesabına"], ["Teslim", "4 Mayıs, arefe günü"]] },

    /* gar */
    tarti: { ad: "Garın terazisi", tur: "tarti", ikon: "⚖️",
      kasalar: [
        { id: "v7k1", ad: "1. kasa", renk: "#9aa0a6", kg: 0.95 },
        { id: "v7k2", ad: "2. kasa", renk: "#8b9198", kg: 2.55 },
        { id: "v7k3", ad: "3. kasa", renk: "#a5a9ae", kg: 2.35 },
        { id: "v7k4", ad: "4. kasa", renk: "#7f858c", kg: 2.05 }
      ] },
    tren_pano: { ad: "Peron panosu", tur: "duyuru", ikon: "🚄",
      satirlar: ["KONYA GARI · 2. PERON", "ANKARA · 18.40 · ZAMANINDA", "KAPILAR 18.35'TE KAPANIR", "ANKARA'YA VARIŞ 20.25", "BÜYÜK YÜKLER PERON GİRİŞİNDE TARTILIR"],
      notDuyuru: "Serkan Bey: “Dört kasayı birden açtıracak vaktimiz yok, savcı da gerekçe istiyor. Bana tek bir numara söyle, bir de sebebini.”" },
    ismet_mesaj: { ad: "Ciltçi İsmet Usta'nın mesajı", tur: "mesaj", ikon: "📱", kisi: "İsmet Usta (ciltçi)", sahip: "Zehra Teyze",
      mesajlar: [
        { kim: "ben", saat: "17.31", metin: "İsmet Usta, Gülbahçe Kütüphanesi'nden dört kasa istediniz mi? Mukavva, cilt bezi, iki de boş kasa..." },
        { kim: "o", saat: "17.36", metin: "Yok hanımım. Mukavvamı da bezimi de kendim keserim. Bayram için dükkânı dün kapattım zaten." },
        { kim: "o", saat: "17.37", metin: "Hem boş kasayı insan niye trenle taşır? Ankara'da kasa mı yok?" }
      ] },

    /* evrak */
    cikis_fisi: { ad: "Kasaların çıkış fişi", tur: "kayit", ikon: "🧾",
      baslik: "ÇIKIŞ FİŞİ · 3 MAYIS 2028, 14.10",
      alt: "Gülbahçe Yazma Kütüphanesi · Fişi kesen ve teslim alan: S. Erkut",
      sutun: ["Karton kasa", "İçinde ne var?", "İçindekinin ağırlığı"],
      satir: [["1. kasa", "BOŞ", "—"], ["2. kasa", "Mukavva örneği", "1,60 kg"], ["3. kasa", "BOŞ", "—"], ["4. kasa", "Cilt bezi örneği", "1,10 kg"]],
      dip: "Dört kasa birden terazide: 7,90 kg",
      not: "Müzeyyen Hanım altına yazmış: “Fişi Sinan Bey kendisi kesmiş; toplamı tutuyor mu diye bakan olmamış. Boş kasalarımızın hepsi aynıdır, içindeki koruyucu kâğıtla beziyle tanesi 0,95 kg gelir. Fişteki 1,60 ile 1,10 yalnız içindekilerin ağırlığıdır.”" },
    burusuk_not: { ad: "Buruşturulmuş kâğıt", tur: "el", ikon: "🗒️",
      baslik: "Evrak odası, çöp sepeti",
      satirlar: ["Çarşamba 20.25, Ankara Garı, saatin altı.", "Emanet elimde olacak, parayı hazır edin.", "Merak etmeyin. Burada herkes başka birini konuşuyor.", "S."] }
  },

  /* ---------- GÖREVLER ---------- */
  gorevler: [
    { id: 1, ad: "Söz Nasıl Büyüdü", soruBaslik: "“Meryem Hoca satmış” sözü doğru mu?",
      giris: "Bütün okul aynı cümleyi söylüyor. Yatakhanede cümlenin beş hâlini yan yana koy: Kim gözüyle görmüş, kim yalnız duymuş? Sonra dolabın kaydına ve çantaya bak. Kitap ne zaman kaybolmuş?",
      sorular: [
        { s: "Beş sözden hangisinde, söyleyen kendi gördüğünü anlatıyor?",
          c: ["Betül'ün sözünde", "İrem'in sözünde", "Rana'nın sözünde", "Asya'nın sözünde"], d: 0 },
        { s: "Bu beş söz içinde “yazma” ilk kez hangi adımda geçiyor?",
          c: ["Rana Asya'ya anlatırken", "Asya Nuran Hanım'a anlatırken", "Nuran Hanım yazıya dökerken", "İrem Rana'ya anlatırken"], d: 3 },
        { s: "2 Mayıs'ta Meryem Hoca'nın çantasını ağırlaştıran neydi?",
          c: ["Yazma ve kadife sehpası", "9-B'nin 31 kompozisyon defteri", "İstanbul sergisinin katalogları", "Arabasının satış kâğıtları"], d: 1 },
        { s: "Yazma dolaptan ne zaman alınmış?",
          c: ["17.14'te, Meryem Hoca okuldan çıkarken", "15.28'de; bir daha geri konmamış", "20.46'da, yedek kartla", "08.05'te, sabah dolap açılırken"], d: 2 }
      ],
      ipuclari: [
        "Yatakhanedeki beş cümlenin sonlarına bak. Kimi “-dı” diyor, kimi “-mış”. İnsan gördüğünü mü öyle söyler, duyduğunu mu?",
        "Okuma salonundaki dolap kaydını satır satır oku. “DOLU” ve “BOŞ” ne zaman değişiyor? Müzeyyen Hanım 17.40'ta ne görmüş?",
        "Bekçinin defterinde Meryem Hoca'nın çıkış saatini bul, dolap kaydıyla yan yana koy. Çanta için öğretmenler odasındaki fotoğrafın notunu ve Betül'ün anlattığını oku."
      ] },
    { id: 2, ad: "Kim Kimden Duydu", soruBaslik: "Zincirin ucu kimde?",
      giris: "Beş ifade daha geldi, beş yer daha açıldı. Müzeyyen Hanım'ın masasında haberin zincirini kur: Söz Nuran Hanım'a kadar kimlerden geçmiş, ilk kimden çıkmış? Sonra o ilk kişinin anlattıklarını dosyanla karşılaştır.",
      sorular: [
        { s: "Nuran Hanım “İki ayrı yerden duydum, demek doğru” diyor. Bu düşüncede ne yanlış?", olc: "zincir",
          c: ["İkisi de haberi sabah vermiş, bu yüzden geç kalınmış", "İki kol geriye gidince aynı kişiye çıkıyor", "İkisi de haberi yazıyla değil sözle vermiş", "İki haber birbirinin tersini söylüyor"], d: 1 },
        { s: "28 Nisan gecesi saat 23.50'de Konya'nın göğünde ay nasıldı?", olc: "ay2",
          c: ["Yusyuvarlaktı, bahçeyi aydınlatıyordu", "Yarımdı, tam tepede duruyordu", "Görünmüyordu; ince hilal batmıştı", "Görünmüyordu; dolunay gece yarısı doğacaktı"], d: 2 },
        { s: "Faruk Amca'nın o geceki çuvalında ne vardı?",
          c: ["Kızlara diktiği ayakkabılar", "Kütüphanenin dolabından alınan yazma", "Mutfağın bayram çöreği için un", "9-B'nin kompozisyon defterleri"], d: 0 },
        { s: "Yazmanın kaybında deliller en çok kimi gösteriyor?",
          c: ["Faruk Amca: yedek kart odasında, kendisi de avludaymış", "Müzeyyen Hanım: kitabın Konya'dan gitmesini istemiyormuş", "Meryem Hoca: “Satış tamam” diye bir not yazmış", "Sinan Bey: kitap yerindeyken “yok” demiş, yedek kart ondaymış"], d: 3 }
      ],
      ipuclari: [
        "Zinciri Nuran Hanım'dan geriye doğru kur, iki kolun nerede birleştiğine bak. Faruk Amca'nın odasını, kızların anlattığını ve kapıların önünü de unutma.",
        "Ay her akşam bir öncekinden aşağı yukarı bir saat geç batar ve hilalden dolunaya her gün biraz dolar. Kızların gök defterinde 26 ve 27 Nisan'ın batış saatleri var; atladıkları 28'ini sen bul. Hicrî ayın günü de ayın yaşını söyler.",
        "Mutfaktaki takvimde 3 Mayıs, 8 Zilhicce. Beş gün geri say: 28 Nisan 3 Zilhicce, yani ay daha üç dört günlük bir hilal; 23.35 sularında batmış. Sonra iki saati yan yana koy: Sinan Bey İrem'e kaçta “yok” demiş, dolap kaçta boşalmış? Yedek kart için Faruk Amca'nın defterine bak."
      ] },
    { id: 3, ad: "Dört Kasa", soruBaslik: "Yazma hangi kasada?",
      giris: "18.05. Sinan Bey'in el arabasında birbirinin aynı dört gri karton kasa var. Savcı tek bir kasa için, sağlam bir sebeple izin verecek. Kasaları garın terazisinde tart, çıkış fişinde yazanlarla karşılaştır. Tren 18.40'ta kalkıyor.",
      sorular: [
        { s: "Serkan Bey savcıya hangi kasayı söylemeli?",
          c: ["1. kasa (“boş”)", "2. kasa (“mukavva örneği”)", "3. kasa (“boş”)", "4. kasa (“cilt bezi örneği”)"], d: 2 },
        { s: "Bunu hangi hesap gösteriyor?",
          c: ["En ağır olan odur: 2,55 kg, demek kitap onda", "2,35 − 0,95 = 1,40 kg; kitabın ağırlığı tam bu", "2,05 − 0,95 = 1,10 kg; bez bu kadar çekmez", "0,95 kg; kitap hafif olduğu için belli olmaz"], d: 1 },
        { s: "Sinan Bey “Meryem Hoca” sözünü neden çıkarmış?",
          c: ["Meryem Hoca'nın kulübünü kapattırmak için", "Serginin İstanbul'da açılmasını önlemek için", "Nuran Hanım'ın yerine müdür olmak için", "Herkes ona bakarken kitabı rahatça kaçırmak için"], d: 3 }
      ],
      ipuclari: [
        "Dört kasayı da tart. Sonra evrak odasındaki çıkış fişini aç: Hangi kasada ne olduğu yazıyor? Yazanla tartı tutuyor mu?",
        "Boş bir kasa 0,95 kg. Tartıdan bunu çıkarınca içindekinin ağırlığı kalır. Mukavva 1,60, bez 1,10. Peki “boş” yazan iki kasada geriye ne kalıyor?",
        "Okuma salonundaki eser kartında kitabın ağırlığına bak: 1,40 kg. Sebep için de buruşturulmuş kâğıdın üçüncü satırını oku."
      ] }
  ],

  /* ---------- İLİM DEFTERİ YAPRAĞI ---------- */
  yaprak: {
    harf: "L", baslik: "Sözün Yolu", kim: "Hazreti Câbir bin Abdullah (radıyallahü anh)", img: "e7_yaprak_harf",
    metin: "Evlâdım, bir söz sana gelince önce sor: Kimden geldi, doğru mu? Hazreti Câbir bin Abdullah (radıyallahü anh), bir hadîs-i şerîfi, onu işitenin kendi ağzından dinlemek için bir ay yol gitti. Bir ay! Biz ise yan odaya gidip sormaya üşeniriz. Söz de emanettir. Kimden aldığını bilmeden kimseye verme; verirken de ne eksilt ne artır."
  },

  /* ---------- ZAMAN ÇİZELGESİ (son ekran) ---------- */
  zaman: [
    ["27 Nisan 07.30", "Hatice Teyze ameliyat için Ankara'ya gider. İzin çizelgesinde yanlışlıkla 29 Nisan yazılı kalır."],
    ["28 Nisan 23.50", "Sinan'ın “dolunay vardı, Hatice Teyze anlattı” dediği an. İnce hilal 23.35 sularında batmıştır, Hatice Teyze hastanededir."],
    ["2 Mayıs 16.10", "Sinan “Benim kart okumuyor” deyip Faruk Amca'dan yedek kartı alır."],
    ["17.07", "Kitap, kulüpten sonra dolaba döner."],
    ["17.14", "Meryem Hoca 31 kompozisyon defteriyle okuldan çıkar; çantayı Betül taşır."],
    ["17.40", "Müzeyyen Hanım kitabı dolabın camından görür."],
    ["18.05", "Kitap hâlâ dolaptayken Sinan, İrem'e “Yazma yerinde yok” der."],
    ["18.20", "Kantinde Vildan Hanım'a “Pazarlık ederken görmüşler” der. Söz iki koldan yola çıkar."],
    ["18.32", "Sinan şemsiyesiyle çıkar. 19.30'da yağmur başlar."],
    ["20.46", "Sinan arka sokak kapısından girer, yedek kartla dolabı açar, kitabı evrak odasında bir karton kasaya koyar. Ayak sesi duyunca şemsiyesini unutup kaçar."],
    ["20.52", "Faruk Amca dikilmiş ayakkabıları kapılara bırakmaya gider."],
    ["3 Mayıs 08.05", "Sinan dolabı açıp “Eyvah, yazma yok!” der."],
    ["08.20–08.50", "Söz, Asya ve Perihan Hanım'la Nuran Hanım'a iki koldan ulaşır."],
    ["11.00", "Ayşe Sümeyra ile Zehra Teyze okula gelir."],
    ["14.10", "Sinan dört kasaya çıkış fişi kestirir; üçüncü “boş” kasa 2,35 kilodur."],
    ["18.05", "Kasalar garda tartılır. 18.31'de izin gelir, kitap üçüncü kasadan çıkar."],
    ["18.40", "Tren Sinan'sız kalkar."],
    ["Akşam", "Ayşe Sümeyra, Faruk Amca'nın kapısını çalar. Sonra avluda Nuran Hanım ile kızlar Meryem Hoca'dan helâllik ister."]
  ]
};
