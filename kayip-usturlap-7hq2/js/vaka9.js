/* Tüccarın Defteri — vaka verisi (Dosya 9)
   Dedektif: Ayşe Sümeyra Enç (oyuncu "sen") · Bursa, "İpek Hanı" (kurmaca), yaz fırtınası
   ÇİZELGE (metinler buna göre): 29 Kasım 2027 (1 Receb 1449) sayım: 55 denk, zekât 225.000 · Şubat 2028 Vedat işe girer · Mart 2028 defteri yazar (27 denk) ·
   14 Ağustos Pzt ikindi Halil'in anahtarı kaybolur · 15 Ağu Salı 08.40 Vedat "buldum" der · 23.04 boş el arabasıyla girer · 16 Ağu 02.31 boş arabayla çıkar · 17.30 Şule babasıyla konuşur ·
   17 Ağu Per 09.10 Nâfiz Bey boş rafları görür, 09.25 ambulans · 14.00 Vedat, Şakir Bey'i korkutur · 18 Ağu Cuma 08.30 Vedat → İdris, 09.15 İdris → Galip, 10.20 Galip → Cemile, 11.00 Şakir kapıda ·
   19 Ağu Cmt 10.30 Ayşe gelir · 20.50 Vedat handan çıkar · 21.05 elektrik kesilir · 22.00 kamyonet · 22.04 yakalanır · 23.20 son denk yukarıda · 20 Ağu Pazar hastane.
   SAYILAR: 225.000 × 40 = 9.000.000 = altın 2.000.000 + kumaş 5.500.000 (55 denk × 100.000) + alacak 2.500.000 − borç 1.000.000 · defterde kumaş 2.700.000 → 6.200.000 = 155.000 × 40 · fark 2.800.000 = 28 denk.
   1 RECEB (Diyanet takvimi): 21.12.2025, 10.12.2026, 29.11.2027 (aralar 354 gün). 21.12.2027 = 23 Receb. 19 Ağustos 2028 = 28 Rebîülevvel 1450: Ramazan'a, bayrama denk gelmez. */
(window.VAKALAR = window.VAKALAR || {})[9] = {
  no: 9,
  ad: "Tüccarın Defteri",
  adParca: ["Tüccarın", "Defteri"],
  dosyaNo: "2028/08",
  kapak: "s9_kapak",
  hava: "yagmur",
  girisAlt: "Bursa'da eski bir ipek hanı, inik bir kepenk, önünde öfkeli bir kalabalık. “İflas ettiler” diyorlar, “emanetler de gitti.”<br>Yaşlı tüccar hastanede uyuyor. Ceketinden avuç içi kadar bir defter çıkıyor; içinde tek bir sayı var.",
  bulutEk: "i",
  ifadeTarihi: "19.08.2028",
  bitisBaslik: "Emanetler yerini buldu!",
  kisilerAciklama: ["Öteki ifadeleri Komiser Aslı Hanım alıyor; 1. görevden sonra gelecek. Şimdilik Zehra Teyze'yi ve Cemile Hanım'ı dinleyebilirsin.", "İfadeleri delillerle karşılaştır. Önemli gördüğün cevaba dokunursan işaretlenir."],
  digerleri: [
    ["p9_nafiz", "Nâfiz Uzel (Nâfiz Bey)", "Kumaşçı · hastanede, uyuyor; doktorlar iyileşeceğini söylüyor"],
    ["p9_asli", "Komiser Aslı Korkut", "Bursa Emniyeti · hep yanınızda"],
    ["p9b_idris", "İdris Efendi", "İpek Hanı'nın çaycısı · handa olan biteni o bilir"],
    ["p9b_nazli", "Nazlı", "Cemile Hanım'ın torunu · hemşirelik okulunu kazandı"],
    ["p_hande", "Komiser Hande Yılmaz", "Üsküdar Emniyeti · telefonla yardım ediyor"],
    ["p_ayse", "Ayşe Sümeyra Enç", "Sen! Teyzenle bir günlüğüne Bursa'dasın."]
  ],
  gorevGrup: ["GÖREV 1 · KIRKTA BİR", "GÖREV 2 · İKİ PUSULA", "GÖREV 3 · DÖRT HAN"],
  asama2: { bildirim: "📂 Yeni: 5 ifade ve 5 yer açıldı" },
  asama3: { yer: "meydan", bildirim: "⏱️ Saat 21.05! Elektrik kesik, Vedat Bey dört handan birine girdi." },
  belge: {
    ust: "İPEK HANI ESNAFI VE EMANET SAHİPLERİ",
    metin: "Bu belge, tek bir sayıdan yola çıkıp bir dükkânın bütün malını hesaplayan, yirmi sekiz denk ipeğin ve yirmi üç kesenin yerini bulan, bir ihtiyarın sırrını da kendine saklayan",
    imza2: ["Cemile Tekin", "Emanet Sahipleri Adına"],
    imza1: ["Nâfiz Uzel", "Kumaşçı"],
    alt: "adına, bir top turkuaz ipek ve bütün çarşının teşekkürüyle verilmiştir."
  },
  defterOrnek: "Örnek:\nZekât 225.000 → bütün mal ?\nCuma 08.30  ?  →  09.15  İdris → Galip\n1 Receb 2025: 21 Aralık, 2026: ?, 2027: ?\nHangi han hem ıslak hem böcekli?",
  odak: {
    "kb-varis-zehra": "10% 42%", "kb-varis-cemile": "78% 48%", "kb-varis-sakir": "96% 45%", "kb-varis-ayse": "18% 50%",
    "kb-sakir": "12% 45%", "kb-sakir-ayse": "62% 40%",
    "kb-takip-vedat": "88% 55%",
    "kb-zincir-cemile": "58% 60%", "kb-zincir-ayse": "82% 20%",
    "kb-has-nafiz": "38% 32%", "kb-has-ayse": "15% 25%", "kb-has-cemile": "85% 30%"
  },
  sohbetKisi: { ayse: ["p_ayse", "Sen"], zehra: ["p_zehra", "Zehra Teyze"] },

  kisiler: {
    zehra:  { ad: "Zehra Aydın", rol: "Müze müdürü · teyzen", portre: "p_zehra" },
    cemile: { ad: "Cemile Tekin (Cemile Hanım)", rol: "Terzi · emanet sahibi", portre: "p9_cemile" },
    sakir:  { ad: "Şakir Dinç (Şakir Bey)", rol: "Nâfiz Bey'in ortağı · otuz sekiz yıldır", portre: "p9_sakir" },
    vedat:  { ad: "Vedat Sönmez (Vedat Bey)", rol: "Dükkânın muhasebecisi · şubattan beri", portre: "p9_vedat" },
    halil:  { ad: "Halil Yurt", rol: "Çırak · 19 yaşında, hanın içinde kalıyor", portre: "p9_halil" },
    sule:   { ad: "Şule Kocabaş", rol: "Eczacı · Nâfiz Bey'in kızı", portre: "p9_sule" },
    galip:  { ad: "Galip Ötün (Galip Bey)", rol: "Karşı dükkândaki kumaşçı", portre: "p9_galip" },
    nafiz:  { ad: "Nâfiz Bey", rol: "Kumaşçı", portre: "p9_nafiz" },
    asli:   { ad: "Komiser Aslı", rol: "Bursa Emniyeti", portre: "p9_asli" },
    idris:  { ad: "İdris Efendi", rol: "Hanın çaycısı", portre: "p9b_idris" },
    nazli:  { ad: "Nazlı", rol: "Cemile Hanım'ın torunu", portre: "p9b_nazli" },
    hande:  { ad: "Komiser Hande Yılmaz", rol: "Üsküdar Emniyeti", portre: "p_hande" },
    ayse:   { ad: "Ayşe Sümeyra", rol: "Dedektif", portre: "p_ayse" }
  },

  /* ---------- SİNEMALAR ---------- */
  sinema: {
    giris: [
      { img: "s9_varis", hareket: "kb-sag", efekt: "yagmur",
        metin: "19 Ağustos 2028, Cumartesi. Bursa'da gök yarılmış gibi yağıyor. Çarşının ortasında tuğla kemerli bir han: İpek Hanı. Beş yüz yıldır bu avluda ipek satılır. Bu sabah kimsenin ipeğe baktığı yok." },
      { img: "s9_varis", hareket: "kb-varis-zehra", konusan: "zehra", efekt: "yagmur",
        metin: "Nâfiz Bey'den turkuaz ipek alacaktık, müzedeki kaftanın astarı için. “Telefonla ipek seçilmez, gel elinle bak” demişti. Perşembe günü kalbi sıkışmış, hastaneye kaldırmışlar. Dükkânı da... Bu kalabalık ne böyle?" },
      { img: "s9_varis", hareket: "kb-varis-cemile", konusan: "cemile",
        metin: "Açın şu kepengi! Torunumun okul parası içeride! Altı yıl iğne salladım ben o para için! Pazartesi kaydın son günü!" },
      { img: "s9_varis", hareket: "kb-varis-sakir", konusan: "sakir",
        metin: "Ne diyeyim komşular... İflas etmişiz. Emanetler de borca gitmiş. Vurmayın kepenge. Vurmayın, içeride bir şey yok." },
      { img: "e9_dukkan", hareket: "kb-yakin", konusan: "zehra",
        metin: "Bu çarşıda bankaya alışamayan yaşlılar, dullar, parasını Nâfiz Bey'e emanet eder. Kırk yıldır bir kuruşu eksilmemiş. Bir tüccarın malı batabilir Ayşe'ciğim. Ama emanet zaten onun malı değil ki batsın." },
      { img: "e9_dukkan", hareket: "kb-sag", konusan: "halil",
        metin: "Benim ustam iflas etmez abla. O, yere düşen iplik ucunu eğilip alan adamdır. Şu kırk gözlü dolabı görüyor musun? Bütün hesabı ondadır. Ama nasıl okunur, bana hiç anlatmadı." },
      { img: "s9_varis", hareket: "kb-varis-ayse", konusan: "ayse",
        metin: "Şakir Bey “iflas ettik” demedi. “Etmişiz” dedi. “Gitmiş” dedi. Görmemiş, birinden duymuş! O zaman kim söyledi?" },
      { img: "s9_kapak", hareket: "kb-yakin", konusan: "hande", tel: true,
        metin: "Kulağına sağlık Ayşe Sümeyra. Bursa'dan Komiser Aslı Hanım yanınızda. Eski kâğıtlar için teyzenden yardım istedi. Kurallar aynı: teyzenin yanından ayrılmak yok, kalabalığa karışmak yok, delile dokunmak yok. Hesap yapmak serbest." },
      { baslik: true, metin: "Dedektif Ayşe Sümeyra Enç · Vaka Dosyası 9" }
    ],
    gorev1: [
      { img: "e9_dukkan", hareket: "kb-yakin", konusan: "ayse",
        metin: "Teyze, hesap tuttu! Zekât gününde dokuz milyon liralık mal varmış. Vedat Bey'in defterinde yirmi sekiz denk ipek eksik, depoda da tam yirmi sekiz boş yer var. Bu dükkân batmamış, soyulmuş!" },
      { img: "e9_muhasebe", hareket: "kb-yakin", konusan: "vedat",
        metin: "Küçük hanım güzel hesap yapmış. Ama yanlış pusulayla. Son zekât pusulası bende: 155.000 lira. Kırkla çarpın, 6.200.000 eder. Benim defterim kuruşu kuruşuna tutuyor. Cebinden çıkan kâğıdı yanlış yazmıştır; yaşlı adam, karıştırmış." },
      { img: "s9_varis", hareket: "kb-varis-sakir",
        metin: "Vedat Bey bir kâğıt daha uzattı: “İlle de bir ipek arıyorsanız ortağına sorun. Teslim alan o.” Kâğıdın altında Şakir Bey'in imzası vardı. Bütün avlu Şakir Bey'e döndü. O ise tek kelime etmedi." },
      { img: "s9_varis", hareket: "kb-varis-cemile", konusan: "cemile",
        metin: "Otuz sekiz yıllık ortağı! Aynı tepsiden çay içerlerdi. Yazıklar olsun!" },
      { img: "e9_dukkan", hareket: "kb-sag", konusan: "zehra",
        metin: "İki pusula aynı yılı anlatıyor, ikisi birden doğru olamaz. Şakir Bey'e gelince... Ne “aldım” diyor ne “almadım”. İnsan bazen utandığından susar, bazen korktuğundan. Ellerine baktın mı? Titriyordu. Kimden korkuyor Ayşe'ciğim?" }
    ],
    gorev2: [
      { img: "s9_sakir", hareket: "kb-sakir", konusan: "sakir",
        metin: "Demek mor yazının imzadan sonra geldiğini gördün, ha? Doğru. Haziranda uzattı, okumadan imzaladım. Perşembe o kâğıdı burnuma dayadı: “Konuşursan hırsız sensin.” Kepenkteki yazıyı da o yazdırdı. Sustum. Ah be kızım... Korku insanın yalnız dilini bağlamıyor, belini de büküyor." },
      { img: "e9_zarf", hareket: "kb-yakin", konusan: "ayse",
        metin: "Teyze... Tezgâhın çekmecesindeki turkuaz iplik! O küçük fiyonk! Cemile Hanım'ın kapısına her kış gelen zarflar! O zarfları bırakan... Koşup söyleyeyim mi?" },
      { img: "e9_zarf", hareket: "kb-sag", konusan: "zehra",
        metin: "Defterinde ne yazıyordu? “Kimseye adını söyleme.” Sen bu vakada kayıp ipeği arıyorsun, onu bul. Bu sır kayıp değil ki; saklandığı yerde duruyor. Sahibi isterse anlatır." },
      { img: "s9_takip", hareket: "kb-takip-vedat", konusan: "asli", efekt: "firtina",
        metin: "20.50'de ışığı söndürüp handan çıktı. Savcımızla konuştum; şimdi alırsam ipeğin yerini söylemez. Bizi oraya kendi götürecek. Siz arka koltukta, kemerler bağlı. Farları kapatıyorum. İki adımda bir arkasına bakıyor..." },
      { img: "e9_meydan", hareket: "kb-yakin", konusan: "asli", efekt: "firtina",
        metin: "Bir şimşek, bütün çarşının elektriği gitti. Bir şimşek daha, sokak bomboş! Hanlar Meydanı'ndayız: dört han, dört karanlık kapı. Ekibim hazır, siz arabadan inmiyorsunuz. Ama yanlış kapıya gidersek öbüründen kaçar. Sen delilleri benden iyi biliyorsun Ayşe Sümeyra. Hangisi?" }
    ],
    final: [
      { img: "e9_meydan", hareket: "kb-sag", konusan: "asli", efekt: "yagmur",
        metin: "22.04, Kuşlu Han'ın alt kapısı. Vedat Bey, o dengi yavaşça yere bırakın. Cebinizdeki deponun kopya anahtarı değil mi? Kamyonetin şoförünün ağzı açık kaldı; yükün çalıntı olduğunu o da şimdi öğrendi." },
      { img: "s9_takip", hareket: "kb-takip-vedat", konusan: "vedat",
        metin: "Martta defteri eksik yazdım, ağustosta o kadarını taşıdım. Sandığı da aldım; herkes parasının peşine düşer, kimse ipek saymaz dedim. Sahte pusulayı kutudaki en üst kâğıda bakıp yazdım: 21 Aralık. Her yıl aynı gündür sandım. Bir takvime yenildim..." },
      { img: "s9_zincir", hareket: "kb-zincir-cemile", konusan: "cemile", efekt: "firtina",
        metin: "Dere taştı! Su, ipeğin durduğu bodruma doluyor! Ekip denkleri basamağa çıkarıyor ama elleri yetişmiyor. Ne bakıyorsunuz komşular? Sabah o kepenge vuran eller nerede? Erkekler şu yana, biz bu yana! Dizilin bakayım! Nâfiz Bey'in ipeği ıslanmayacak!" },
      { img: "s9_zincir", hareket: "kb-zincir-ayse", konusan: "ayse",
        metin: "Yirmi altı... yirmi yedi... yirmi sekiz! Hepsi yukarıda! Bir de demir sandık. Yirmi üç kese, yirmi üç isim. İğneyle işlenmiş, bir tanesi bile açılmamış!" },
      { img: "s9_hastane", hareket: "kb-has-nafiz",
        metin: "Pazar sabahı. Nâfiz Bey gözünü açtı, her şeyi dinledi, güldü: “Demek elden ele... Keşke uyanık olsaydım. Hamal parası vermeden mal taşıtmak kırk yıllık hayalimdi. Şakir! O gözlüğü tak artık. Okumadığın kâğıda imza atılmaz.”" },
      { img: "s9_hastane", hareket: "kb-has-cemile", konusan: "cemile",
        metin: "Kepenginize ben vurdum Nâfiz Bey, hakkınızı helâl edin. Nazlı'nın parası elimde, yarın kaydı var. Ah, bir de kapıma zarf bırakan o insanı bulsam! Ona bir tencere çorba borcum var." },
      { img: "s9_hastane", hareket: "kb-has-nafiz", konusan: "nafiz",
        metin: "Helâl olsun. Kepenk demirdir, alışıktır. O adamı bulursan söyle, kışın kalın giyinsin; gece sizin merdiven başı pek soğuk olur... Yani, olur herhâlde. Çorba da mercimek olsun. Belki sever." },
      { img: "e9_yaprak_harf", hareket: "kb-yakin", konusan: "nafiz",
        metin: "Kızım, sen turkuaz ipliği gördün, değil mi? Dosyana yazmamışsın. Öyleyse kırkıncı gözdeki kâğıt senin. O göz sıkışır, bir silkele. Dedeme hocası vermiş: “İlmin kıymetini bilen birine verirsin” demiş." },
      { img: "e9_yaprak_harf", hareket: "kb-sag", konusan: "zehra",
        metin: "Büyük dedem Müderris Ârif Efendi'nin yazısı! Demek Nâfiz Bey'in dedesi de onun talebesiymiş. İlim Defteri'nden bir yaprak daha. Köşesindeki süslü harf: M. Adı da “Helâl Lokma”." }
    ]
  },

  /* ---------- YERLER ---------- */
  yerler: [
    { id: "avlu", ad: "İpek Hanı'nın Avlusu", img: "s9_varis", asama: 1,
      metin: "Şemsiyeler birbirine değiyor. Kimi ağlıyor, kimi bağırıyor, kimi yalnız kepenge bakıyor. Komiser Aslı herkesin adını ve bıraktığı emaneti tek tek yazıyor. Çaycı İdris Efendi tepsisiyle aralarda dolaşıyor; bugün kimseden çay parası istemiyor.",
      deliller: ["kalabalik", "kapi_kagidi"] },
    { id: "hastane", ad: "Hastane Koridoru", img: "e9_esya", asama: 1,
      metin: "Nâfiz Bey uyuyor. Doktor “Yarın konuşur” dedi. Kızı Şule Hanım, babasının eşyasını sandalyeye bırakmış: ceket, gözlük, mezura. Ceketin iç cebinden avuç içi kadar bir defter çıktı. “Uykusunda hep ‘Kırk göz, kırk göz...’ diye sayıklıyor” diyor. Komiser Aslı sayfaların fotoğrafını çekiyor.",
      deliller: ["zekat_sayfasi", "kime_sayfasi", "cep_pusulasi"] },
    { id: "muhasebe", ad: "Muhasebe Odası", img: "e9_muhasebe", asama: 1,
      metin: "Avluya bakan, her şeyi cetvelle hizalanmış bir oda. Masada mor mürekkepli bir dolmakalem, yanında kalın bir defter. Vedat Bey “Buyurun, saklımız yok” deyip defteri kendi eliyle açtı. Şaşılacak kadar yardımsever.",
      deliller: ["defter_vedat"] },
    { id: "dukkan", ad: "Nâfiz Bey'in Dükkânı", img: "e9_dukkan", asama: 1,
      metin: "Halil yan kapıyı açtı. İçerisi ipek ve ceviz ağacı kokuyor. Tezgâhta iki kefeli eski bir terazi, duvarda kırk küçük gözlü bir dolap. Gözlerden biri azıcık açık kalmış. Ne işe yaradıklarını hastanedeki defter anlatabilir.",
      deliller: ["kirk_goz", "zarflar", "etiket"] },
    { id: "depo", ad: "Kumaş Deposu", img: "e9_depo", asama: 1,
      metin: "Dükkânın arkasında, avluya bakan taş kemerli bir depo. Kapısı zorlanmamış; anahtarla açılıp kapanmış. Nâfiz Bey perşembe sabahı buraya girmiş, çıktığında yüzü bembeyazmış. Neyi görmüş? Ya da neyi görememiş?",
      deliller: ["raflar", "teker_izi"] },

    { id: "tezgah", ad: "Tezgâhın Başı", img: "s9_kapak", asama: 2,
      metin: "Komiser Aslı dört kâğıdı tezgâha dizdi. Üçü Vedat Bey'in getirdiği kutudan, biri Nâfiz Bey'in ceketinden. Hepsi zekât pusulası, yani küçük birer hesap notu; her birinde bir tarih, bir de sayı var. Son ikisi aynı yılı anlatıyor. Biri sahte.",
      deliller: ["pusulalar"] },
    { id: "cay", ad: "İdris Efendi'nin Çay Ocağı", img: "e9_cay", asama: 2,
      metin: "Tek adımlık bir oda, kocaman bir çay kazanı. Kara tahtada kim, kaçta, kaç çay içmiş yazıyor. “Hanın kara kutusu benim” diyor İdris Efendi. “Yalnız benim düğmem yok, kendi kendime çalışırım.”",
      deliller: ["cay_sohbet", "cay_tahtasi"] },
    { id: "galipd", ad: "Galip Bey'in Dükkânı", img: "e9_galip", asama: 2,
      metin: "Çarşının en parlak vitrini. Galip Bey sizi görünce kasanın altından taşan bir dosyayı ayağıyla usulca itti. Komiser Aslı “Onu da görelim” deyince kulakları kızardı.",
      deliller: ["senet"] },
    { id: "halild", ad: "Halil'in Odası", img: "e9_halil", asama: 2,
      metin: "Merdiven altında, gemi kamarası gibi derli toplu bir oda. Yorganı ipek artıklarından dikilmiş, yama yama. Kapının arkasında tebeşir çizgileri, duvarda bir çivi, çivide yepyeni bir anahtar ipi. Halil o çiviye bakmamaya çalışıyor.",
      deliller: ["cetele", "anahtar"] },
    { id: "kapi", ad: "Hanın Büyük Kapısı", img: "e9_kapi", asama: 2,
      metin: "Hana giren de çıkan da bu kemerin altından geçer. Gece bekçisi yük defterini tutuyor, bir de kamera var. Bekçi elini göğsüne koyuyor: “Bu kapıdan benden habersiz bir mendil çıkmaz.”",
      deliller: ["kapi_defteri", "kamera"] },

    { id: "meydan", ad: "Hanlar Meydanı", img: "e9_meydan", asama: 3,
      metin: "Araba meydanın köşesinde. Yağmur camı dövüyor. Komiser Aslı fenerle birkaç adım gidip geldi. “Işıklar sönmeden gördüm” diyor, “Vedat Bey'in paltosunun altından sarkan bez şu basamağa takıldı.” Kopan parçanın fotoğrafını çekti. İdris Efendi telefonda, elinde hanların bakım defteri. Bezde ne görüyorsan, hangi handa bulunur?",
      deliller: ["bez", "hanlar_defteri", "yuk_mesaji"] },
    { id: "demir", ad: "Deponun Arkası", img: "e9_demir", asama: 3,
      metin: "Halil handan arıyor, sesi titriyor: “Abla, boş rafın altında teker varmış! İttim, kaydı. Arkasında demir bir kapı var!” Art arda fotoğraf gönderiyor. Demek ipek hanın büyük kapısından hiç çıkmamış.",
      deliller: ["demir_kapi", "plan"] }
  ],

  /* ---------- İFADELER ---------- */
  ifadeler: [
    { kisi: "zehra", asama: 1, baslik: "Zehra Teyze anlatıyor",
      soru: [
        ["Nâfiz Bey'i nereden tanıyorsun?", "Müzenin eski kumaşlarını onun ipliğiyle onarırız. Bir keresinde bana ipek satmadı. “Bunun boyası güneşte solar, müzeye yakışmaz” dedi. Malının kusurunu müşteriden önce o söyler."],
        ["Emanet işi nasıl yürüyor?", "Herkes parasını kendi kesesine koyar, üstüne adını işler, Nâfiz Bey de sandığa kilitler. İsteyen gelir, keseyi olduğu gibi geri alır. “Benim malım değil, bekçisiyim” der."],
        ["Vedat Bey'in defteri doğru olabilir mi?", "Olabilir de olmayabilir de. Bir defterin temiz yazılmış olması doğru yazıldığını göstermez. Yanına ikinci bir hesap koyacağız. Nâfiz Bey yılda bir gün bütün malını sayarmış: zekât günü. O günün izi bir yerde duruyorsa iş kolay."]
      ] },
    { kisi: "cemile", asama: 1, baslik: "Cemile Hanım anlatıyor",
      soru: [
        ["Ne kadar emanetiniz vardı?", "64.000 lira. Altı yılda biriktirdim. Kesenin üstüne adımı kırmızı iplikle kendim işledim. Torunum Nazlı hemşireliği kazandı; pazartesi kaydı yapılmazsa hakkı yanıyor."],
        ["İflası size kim söyledi?", "Galip Bey, cuma günü öğleden önce. Çay ısmarladı, ikinci yudumda söyledi. Çay da boğazımda kaldı, laf da."],
        ["Geçiminizi nasıl sağlıyorsunuz?", "Dikişle. Dar günüm de olur. Ama her kış, bir gece, kapımın önüne bir zarf bırakılır. Turkuaz ipek iplikle, küçücük bir fiyonkla bağlı; üstünde ne ad ne adres. Altı yıldır kim olduğunu bulamadım. İnsan dediğin öyle olur! Bir ona bak, bir Nâfiz Bey'e bak!"]
      ] },
    { kisi: "sakir", asama: 2, baslik: "İfade tutanağı", ekler: ["teslim_kagidi"],
      soru: [
        ["İflası size kim söyledi?", "Ben... Hesaptan anlamam. Öyleymiş. Kepenge o kâğıdı da ben astım."],
        ["Yirmi sekiz denk ipeği siz mi teslim aldınız?", "İmza benim. Başka bir şey söylemeyeyim."],
        ["İpeği almadıysanız neden “Ben almadım” demiyorsunuz?", "Bir bardak su içebilir miyim?"],
        ["Perşembe sabahı ne oldu?", "Nâfiz depoya girdi. Çıktığında beti benzi yoktu. “Şakir, yirmi sekiz” dedi. Bir daha “yirmi sekiz” dedi, tabureye oturdu. Sonra ambulans geldi. O sayı iki gündür kulağımda."]
      ] },
    { kisi: "vedat", asama: 2, baslik: "İfade tutanağı",
      soru: [
        ["Nâfiz Bey'in son zekât pusulası hangisi?", "Kutusunda duran: 21.12.2027, 155.000 lira. Arkasında kime ne verdiği de yazıyor. Kırkla çarpınca benim defterim çıkıyor. Rakam yalan söylemez hanımefendi."],
        ["Defterinize göre 6 milyon liralık mal var. Buna neden iflas diyorsunuz?", "Emanet sahipleri aynı gün kapıya dayanırsa kasada para yok, ona iflas denir. Hem o sözü ben çıkarmadım. Cuma günü saat 11.00'de Şakir Bey'den duydum, herkes gibi."],
        ["15 Ağustos gecesi neredeydiniz?", "Evimde. Erken yatarım."],
        ["Halil'in kayıp anahtarını siz mi buldunuz?", "Avluda, yerde duruyordu. Aldım, verdim. İyilik de mi suç oldu?"]
      ] },
    { kisi: "halil", asama: 2, baslik: "İfade tutanağı",
      soru: [
        ["Deponun anahtarı kimde durur?", "Bende. Gündüz cebimde, gece çivide. Hiç kaybetmedim."],
        ["Öyleyse çivideki anahtar ipi neden yepyeni?", "...Kaybettim. Eskisi de anahtarla gitti. Pazartesi ikindiden sonra baktım, yok. Avluyu üç kere süpürdüm. Salı sabahı Vedat Bey “Buldum” deyip verdi. Ustam hastaneye düşünce “Anahtar bir gece bende değildi” diyemedim. Bütün suç benim sandım."],
        ["Kasımdan beri depodan ipek çıktı mı?", "Önümden bir top bile çıkmadı. Ustam eylüldeki büyük siparişi bekliyordu. 29 Kasım'da birlikte saydık, kapımın arkasına çizdim."],
        ["Ustanı kırk gözlü dolabın başında gördün mü?", "Yılda bir gece. Kapıyı kapatır. Sabah gelirim, bir göz boş, ustam da pek keyifli olur."]
      ] },
    { kisi: "sule", asama: 2, baslik: "İfade tutanağı",
      soru: [
        ["Çarşamba günü babanızla neden tartıştınız?", "Tartışmadık. Konuştuk."],
        ["İdris Efendi sesinizi çay ocağından duymuş.", "O, iğne düşse duyar. Peki. Babamın kalbinin yorgun olduğunu iki aydır biliyordum. “Dükkânı bırak” dedim. O da bana, “Esnaf duymasın, telaş ederler” diye söz verdirdi. Sustum. Keşke susmasaydım."],
        ["Vedat Bey'in getirdiği listede “Şule K., 40.000 lira” yazıyor. Siz misiniz?", "Eczacı Şule K. çarşıda bir tane var, o da benim. Babam bana hediye alır; geçen bayram terlik almıştı, iki numara büyük. Ama o listede ne işim var, bilmiyorum. Babamın küçük defterini okuyun, orada kuralı yazıyor olmalı."],
        ["Vedat Bey'i işe kim aldı?", "Şubatta babam aldı. Gözleri küçük rakamları seçmiyordu artık. Yalnız zekât hesabını ona hiç anlatmadı. “O hesabı kendi elimle yaparım” der, kimseye bırakmaz."]
      ] },
    { kisi: "galip", asama: 2, baslik: "İfade tutanağı",
      soru: [
        ["Nâfiz Bey'e borcunuz var mı?", "Benim mi? Galip Ötün'ün kimseye borcu olmaz!"],
        ["Kasanızın altındaki senette 900.000 lira yazıyor.", "Yavaş söyleyin, kapı açık! Var. İki taksit de geciktim. Nâfiz Bey bir gün bile yüzüme vurmadı. Ben de herkesin içinde söyleyemedim, ondan bağırdım."],
        ["Dükkânı satın almak istediğiniz doğru mu?", "Vedat denen adam “Yarı fiyatına bırakırlar” dedi. Yabancının eline geçmesin diye bir baktım. Yarı fiyatı duyunca içime sinmedi. Karşı komşunun düştüğü günden kâr edilir mi?"],
        ["İflas haberini kimden aldınız?", "İdris Efendi'den. Cuma sabahı, çayımı getirirken. Ben de Cemile Hanım'ı gördüm, emaneti var diye uyarayım dedim. İyilik edeyim derken avluyu ayağa kaldırdım."]
      ] }
  ],

  /* ---------- DELİLLER ---------- */
  deliller: {
    /* avlu */
    kalabalik: { ad: "Kepengin önündeki konuşma", tur: "sohbet", ikon: "💬", img: "s9_varis",
      satirlar: [
        ["ayse", "Paranızı verirken bir kâğıt aldınız mı?"],
        ["cemile", "Ne kâğıdı kızım? Adımı kesenin üstüne işledim. Nâfiz Bey baktı, “İğneyle yazılan silinmez, bu senetten sağlam” dedi."],
        ["nazli", "Yirmi üç kişiyiz. Komiser Hanım saydı. Kiminin hac parası, kiminin düğün parası, benimki okul."],
        ["ayse", "İçinizde keselerin borca verildiğini gören var mı?"],
        ["idris", "Gören yok, duyan çok. Bu handa çay soğur, laf soğumaz."],
        ["cemile", "Şakir Bey söyledi ya işte! Ortağı bilmeyecek de kim bilecek?"],
        ["zehra", "Şakir Bey'in astığı kâğıda bir bakalım."]
      ] },
    kapi_kagidi: { ad: "Kepenkteki kâğıt", tur: "el", ikon: "📌",
      baslik: "18 Ağustos, Cuma",
      satirlar: ["KAPALIYIZ.", "Dükkânımız iflas etmiş.", "Emanetler de borçlara gitmiş.", "Hakkınızı helâl edin.", "Ş. Dinç"] },

    /* dükkân */
    kirk_goz: { ad: "Kırk gözlü dolap ve terazi", tur: "v9_kirk", ikon: "⚖️",
      goz: 40, birim: 225000, denk: 100000, eksik: 28,
      ust: "Halil: “Ustam yılda bir gece bütün malını bu kırk göze eşit eşit bölerdi, kâğıt üstünde. Sonra bir gözü boşaltırdı.” Boşalan gözün kâğıdında 225.000 yazıyor; ilk pul ondan. Parmağını kapalı gözlerin üstünde gezdir, her göz sol kefeye bir pul daha koyar.",
      ust2: "Sol kefede Nâfiz Bey'in zekât günündeki malı var. Şimdi sağ kefeye Vedat Bey'in defterindeki dört kalemi koy. Hangisi mala eklenir, hangisi maldan düşülür? Karar senin.",
      ust3: "Defterdeki dört kalem yerini buldu ama terazi hâlâ yatık. Boşluğu ipek dengiyle doldur; bir denk 100.000 lira. Terazi kaç denkte düzelecek?",
      kalemler: [
        { id: "altin", ad: "Altın", deger: 2000000, yon: 1, renk: "#d9a441" },
        { id: "kumas", ad: "Kumaş", deger: 2700000, yon: 1, renk: "#2a9d9a" },
        { id: "alacak", ad: "Alacak", deger: 2500000, yon: 1, renk: "#a9794a" },
        { id: "borc", ad: "Borç", deger: 1000000, yon: -1, renk: "#b8433a" }
      ],
      not: "Kırk göz, 225.000'er lira: 9.000.000 lira. Vedat Bey'in defteri: 2.000.000 + 2.700.000 + 2.500.000, eksi 1.000.000 borç: 6.200.000 lira. Terazi ancak 28 denk eklenince düzeldi: 2.800.000 lira." },
    zarflar: { ad: "Tezgâhın çekmecesi", tur: "foto", ikon: "✉️", img: "e9_zarf",
      bilgi: "Nâfiz Bey'in tezgâhı · 19 Ağustos 11.20",
      not: "Deste deste boş zarf. Hepsi turkuaz ipek iplikle, aynı küçük fiyonkla bağlanmış. Üstlerinde ne ad var ne adres. Halil: “Kışın bir gece bunları cebine doldurur, yürüyüşe çıkar. Dönünce cepleri boş olur. Nereye gider, sormadım.”" },
    etiket: { ad: "Kumaş etiketi", tur: "kart", ikon: "🏷️",
      ust: "SAF BURSA İPEĞİ\n1 DENK = 4 TOP", alt: "Bir dengin fiyatı: 100.000 lira" },

    /* hastane */
    zekat_sayfasi: { ad: "Defter: “Zekât günüm”", tur: "el", ikon: "📒",
      baslik: "1 Receb 1449",
      satirlar: ["Zekât günüm 1 Receb. Hicrî yıl 354 gündür, bazen 355; dolunca otururum hesaba.", "Nisap, altında yirmi miskal, yani 96 gram. Elimdeki çok üstünde.", "Altını, satılık kumaşı, alacağımı topladım. Borcumu düştüm.", "Kalanı kırk göze böldüm. Bir gözü benim değil: 225.000 lira. Verildi.", "Emanetler hesaba girmez, benim malım değil. 23 kese, demir sandıkta, üstlerinde adları."] },
    kime_sayfasi: { ad: "Defter: “Kime, nasıl?”", tur: "el", ikon: "📖",
      baslik: "Unutma Nâfiz",
      satirlar: ["Anaya, babaya, dedeye, nineye zekât verilmez.", "Kendi çocuğuna, toruna, hanımına da verilmez.", "Zekâtı ayırırken ya da verirken niyet et; niyetsiz verilen zekât olmaz. Açıktan ver, ama “Bu zekâttır” demek gerekmez.", "Kışın bıraktığın zarflar zekât değil, sadaka; onu gizli ver. Zarfı bırak, kapıyı çal, köşeyi dön. Dizlerin ağrıyorsa önce yolu ölç.", "Pusulaya da zarfa da ad yazma. Kimseye adını söyleme."] },
    cep_pusulasi: { ad: "Ceketten çıkan pusula", tur: "not", ikon: "🧾",
      baslik: "Nâfiz Bey'in el yazısı",
      satirlar: ["29.11.2027", "Zekât günüm.", "225.000 lira", "Verildi."] },

    /* muhasebe */
    defter_vedat: { ad: "Vedat Bey'in defteri", tur: "kayit", ikon: "📘",
      baslik: "SON ZEKÂT GÜNÜNDEKİ MEVCUT",
      alt: "Düzenleyen: Vedat Sönmez · Mart 2028",
      sutun: ["Kalem", "Lira", "Açıklama"],
      satir: [
        ["Altın", "2.000.000", "Banka kasasında"],
        ["Kumaş", "2.700.000", "Depoda 27 denk ipek"],
        ["Alacak", "2.500.000", "Esnaftan gelecek, senetli"],
        ["Borç", "1.000.000", "Kozacılara ödenecek"]
      ],
      dip: "Mor mürekkeple, cetvelle çizilmiş. Tek karalama yok.",
      not: "Komiser Aslı telefonla sordu: Banka kaydı da, senetler de, kozacıların hesabı da o günkü sayıları doğruluyor. “Üç kalemin şahidi var” diyor. “Kumaşın şahidi yalnız depo.”" },

    /* depo */
    raflar: { ad: "Boş raflar", tur: "foto", ikon: "📦", img: "e9_depo",
      bilgi: "Kumaş deposu · 19 Ağustos 13.10 · Komiser Aslı'nın fotoğrafı",
      not: "Beze sarılı 27 denk yerinde: bir kısmı solda, çoğu yan bölmede. Sağdaki dört raf boş ama tozu konuşuyor: her rafta yan yana yedi temiz dikdörtgen var. Oralarda yakın zamana kadar birer denk duruyormuş. Yan bölmede de dört küçük ayak izi var: emanetlerin durduğu demir sandığın yeri. O da yok." },
    teker_izi: { ad: "Yerdeki izler", tur: "el", ikon: "🛒",
      baslik: "Komiser Aslı'nın not defteri",
      satirlar: ["İki ince teker izi. El arabası.", "Kapıdan giriyor, boş rafa kadar geliyor.", "Rafın altına giriyor ve orada bitiyor!", "İzler üst üste ve derin: araba yüklü yüklü, defalarca gitmiş.", "Duvarın içine mi girmiş bu araba?"] },

    /* tezgâh */
    pusulalar: { ad: "Dört zekât pusulası", tur: "v9_fisler", ikon: "🌙",
      ust: "Nâfiz Bey'in zekât günü hep 1 Receb, yani hicrî Receb ayının ilk günü. 2025'te 21 Aralık'a gelmiş. Oku tut, takvimin üstünde ileri doğru çevir. Gökte ay on iki kere yenilenince yine 1 Receb olur; tam orada dur, iğneyi batır.",
      ust2: "İğneler yerinde. Şimdi pusulalara bak: Hangisi kendi yılının iğnesine oturmuyor? Ona dokun.",
      ust3: "Tarihi tutmayan pusulanın arkasında bir liste var. Vedat Bey “Zekâtı bunlara verdi” diyor. Nâfiz Bey'in defterindeki kurala göre bu listede kim olamaz? Adına dokun.",
      aylar: ["Receb", "Şaban", "Ramazan", "Şevval", "Zilkade", "Zilhicce", "Muharrem", "Safer", "Rebîülevvel", "Rebîülâhir", "Cemâzilevvel", "Cemâzilâhir"],
      pusula: [
        { tarih: "21.12.2025", tutar: "180.000", kimden: "Vedat Bey'in kutusundan", yil: 0 },
        { tarih: "10.12.2026", tutar: "200.000", kimden: "Vedat Bey'in kutusundan", yil: 1 },
        { tarih: "29.11.2027", tutar: "225.000", kimden: "Nâfiz Bey'in ceketinden", yil: 2 },
        { tarih: "21.12.2027", tutar: "155.000", kimden: "Vedat Bey'in kutusundan", yil: 2, sahte: true }
      ],
      liste: [
        { ad: "Mürüvvet A.", kim: "Mudanya'da oturan bir dul", tutar: "20.000" },
        { ad: "Halil Y.", kim: "Dükkânın çırağı", tutar: "25.000" },
        { ad: "Şule K.", kim: "Eczacı", tutar: "40.000", olmaz: true },
        { ad: "İdris B.", kim: "Hanın çaycısı", tutar: "25.000" },
        { ad: "Durmuş D.", kim: "Emekli hamal", tutar: "15.000" },
        { ad: "Fikriye S.", kim: "Terzi", tutar: "30.000" }
      ],
      not: "1 Receb: 21 Aralık 2025, 10 Aralık 2026, 29 Kasım 2027. Her seferinde on bir gün erken gelmiş. 21.12.2027 tarihli pusula o güne oturmuyor; o gün Receb'in 23'üymüş. Listesinde Şule K. da var: Nâfiz Bey'in kızı Şule Kocabaş. Üstelik öbür üç pusula lacivert mürekkeple yazılmış, arkaları boş; bu mor mürekkeple yazılmış, arkası isim dolu." },

    /* çay ocağı */
    cay_sohbet: { ad: "İdris Efendi'yle sohbet", tur: "sohbet", ikon: "🫖", img: "e9_cay",
      satirlar: [
        ["ayse", "İflası Galip Bey'e siz söylemişsiniz. Size kim söyledi?"],
        ["idris", "Vedat Bey. Cuma sabahı ilk çayını odasına bıraktım, o sırada söyledi. “İdris Efendi, biz battık. Aman kimse duymasın” dedi."],
        ["ayse", "Siz de?"],
        ["idris", "Ben de kimseye söylemedim. Bir Galip Bey'e söyledim. Bir de tepsiye söylemişimdir, yürürken kendi kendime konuşurum."],
        ["zehra", "Bir insan duyulmasını istemediği sözü neden size söyler İdris Efendi?"],
        ["idris", "...Hanımefendi, ben buna dünden beri niye hiç kafa yormadım?"],
        ["idris", "Bir de şu Halil var. Pazartesi avluyu üç kere süpürdü. O çocuk bir şey kaybetti de söyleyemiyor."]
      ] },
    cay_tahtasi: { ad: "Çay tahtası", tur: "kayit", ikon: "🟩",
      baslik: "18 AĞUSTOS CUMA · VERESİYE ÇAYLAR",
      alt: "Tahtanın fotoğrafından geçirildi",
      sutun: ["Saat", "Kim", "Ne"],
      satir: [
        ["08.30", "Vedat Bey (odası)", "1 açık çay"],
        ["09.15", "Galip Bey", "2 çay, 1 simit"],
        ["10.20", "Galip Bey", "2 çay; biri Cemile Hanım'a"],
        ["11.00", "Kepengin önü, Şakir Bey ve kalabalık", "14 çay, parası yazılmadı"]
      ],
      dip: "Perşembe satırı silinmiş. Yanında: “Nâfiz Bey'in çayı içilmedi. Bardağı yıkamadım, duruyor.”" },

    /* galip */
    senet: { ad: "Kasanın altındaki senet", tur: "belge", ikon: "📃",
      baslik: "BORÇ SENEDİ",
      satir: [["Borçlu", "Galip Ötün"], ["Alacaklı", "Nâfiz Uzel"], ["Kalan borç", "900.000 lira"], ["Gecikme", "Haziran ve temmuz taksitleri"], ["Kenarda, Nâfiz Bey'in yazısıyla", "“Sıkışmış. Sormayın, utanır.”"]] },

    /* halil */
    cetele: { ad: "Kapının arkasındaki çizgiler", tur: "el", ikon: "🖍️",
      baslik: "Tebeşirle",
      satirlar: ["29 Kasım. Ustamla saydık, parmaklarım dondu.", "|||||  |||||  |||||  |||||  |||||  |||||", "|||||  |||||  |||||  |||||  |||||", "Beşer beşer on bir demet: 55 denk.", "Ustam dedi ki: “Say Halil. Saymadığının kaybolduğunu bilemezsin.”"] },
    anahtar: { ad: "Yepyeni anahtar ipi", tur: "not", ikon: "🗝️",
      baslik: "Komiser Aslı'nın notu",
      satirlar: ["14 Ağustos Pazartesi: Depo anahtarı ikindide yok.", "Avlu üç kere süpürülmüş. Bulunamamış.", "15 Ağustos Salı 08.40: Vedat Bey getirmiş, ipi yokmuş. “Avluda, yerde duruyordu.”", "Bir gece boyunca anahtar kimdeydi? Eşi yapılmış olabilir mi?"] },

    /* kapı */
    kapi_defteri: { ad: "Bekçinin yük defteri", tur: "kayit", ikon: "📒",
      baslik: "İPEK HANI · BÜYÜK KAPI",
      alt: "14 – 18 Ağustos 2028",
      sutun: ["Gün", "Çıkan kumaş", "Not"],
      satir: [
        ["14 Pazartesi", "Yok", "Halil avluyu üç kere süpürdü"],
        ["15 Salı", "Yok", "23.04 Vedat Sönmez girdi. El arabası boş"],
        ["16 Çarşamba", "Yok", "02.31 Vedat Sönmez çıktı. Araba yine boş"],
        ["17 Perşembe", "Yok", "09.25 ambulans"],
        ["18 Cuma", "Yok", "11.00'den sonra kalabalık"]
      ],
      dip: "Kumaş denkleri bu kapıdan tek tek yazılarak çıkar. Kasımdan beri çıkan denk yok. Hanın sokağa açılan başka kapısı da yok." },
    kamera: { ad: "Kapı kamerası", tur: "kamera", ikon: "📹",
      kareler: [
        { kam: "İPEK HANI · büyük kapı", saat: "15.08.2028  23:04:11", img: "e9_kapi" }
      ],
      not: "Salı gecesi 23.04'te Vedat Bey boş bir el arabasıyla hana giriyor. Bekçiye “Dosya taşıyacağım” demiş. 02.31'de aynı arabayla, yine boş çıkıyor. Ortada dosya da yok. Deponun içinde kamera yok." },

    /* şakir */
    teslim_kagidi: { ad: "İmzalı teslim kâğıdı", tur: "belge", ikon: "🖋️",
      baslik: "TESLİM KÂĞIDI · 16 AĞUSTOS 2028",
      satir: [["Yazı (mor mürekkep)", "“Yirmi sekiz denk ipeği depodan teslim aldım.”"], ["İmza (lacivert mürekkep)", "Şakir Dinç"], ["Kâğıt", "Dörde katlanmış, kat yerleri eskimiş"]],
      not: "Zehra Teyze büyüteçle baktı: “Mor yazının kuyruğu imzanın üstünden geçiyor. Demek kâğıtta önce imza varmış, yazı sonradan eklenmiş.”" },

    /* meydan */
    bez: { ad: "Basamaktaki bez parçası", tur: "foto", ikon: "🔦", img: "e9_bez",
      bilgi: "Hanlar Meydanı · 21.12 · Komiser Aslı'nın fotoğrafı",
      not: "Denk bezinden kopmuş, ucunda turkuaz ipek. Üstünde yuvarlak bir nem lekesi, kenarı bembeyaz: ıslak taşın bıraktığı kireç. Üstüne yapışanlar: taze dut yaprağı kırpıntıları ve minik siyah taneler. Halil fotoğrafı görünce telefonda bağırdı: “Çay değil o abla! İpek böceğinin pisliği. Köyde tepsilerden az mı temizledim!”" },
    hanlar_defteri: { ad: "Hanların bakım defteri", tur: "kayit", ikon: "🏛️",
      baslik: "HANLAR MEYDANI · AĞUSTOS BAKIMI",
      alt: "İdris Efendi telefonda okuyor",
      sutun: ["Han", "Bodrumu", "Avlusunda bu ay"],
      satir: [
        ["Dutlu Han", "Kupkuru, yeni sıvandı", "Eski kitapçılar. Dut ağacı çoktan kesildi, adı kaldı"],
        ["Kuyulu Han", "Islak, kuyusu taşıyor", "Bakırcılar"],
        ["Çınarlı Han", "Kuru, tahta döşeli", "Canlı ipek böceği sergisi"],
        ["Kuşlu Han", "Islak; taşından su sızar, kireç bırakır", "Yaz sonu ipek böceği beslemesi, iki oda"]
      ],
      dip: "İdris Efendi ekliyor: “İpek böceği dut yaprağından başka bir şey yemez. Gece gündüz yer. Odasının kapısında durursan yağmur yağıyor sanırsın.”" },
    yuk_mesaji: { ad: "Kamyonetçinin mesajı", tur: "mesaj", ikon: "🚚", kisi: "Recai (nakliyeci)", sahip: "İdris Efendi",
      mesajlar: [
        { kim: "o", saat: "20.38", metin: "İdris abi, bu gece Hanlar Meydanı'ndan yük alacağım. Orayı su basar mı?" },
        { kim: "ben", saat: "20.40", metin: "Bu yağmurda oraya kayıkla girilir. Ne yükü gece gece?" },
        { kim: "o", saat: "20.41", metin: "28 denk kumaş, Mudanya'ya, sabah vapuruna. 22.00'de gel, alt kapıda bekle dedi. Hangi han olduğunu söylemedi, gelince arayacakmış." },
        { kim: "o", saat: "20.42", metin: "Parayı peşin verdi, adını vermedi. Bir tuhaf geldi bana da." },
        { kim: "ben", saat: "20.43", metin: "Bana hiç tuhaf gelmedi evlâdım. Ben hemen Komiser Hanım'ı arıyorum." }
      ] },

    /* demir kapı */
    demir_kapi: { ad: "Rafın arkasındaki kapı", tur: "foto", ikon: "🚪", img: "e9_demir",
      bilgi: "Kumaş deposu · 21.09 · Halil'in fotoğrafı",
      not: "Eski kervan yolu! Eşikte çamurlu teker izleri var. İleride su diz boyunu bulmuş. Komiser Aslı telefonda sesini yükseltti: “Halil, bir adım bile atma, kapıyı kapat, avluya çık!” Buradan artık kimse gidemez. Ama su gidiyor." },
    plan: { ad: "Kervan yollarının eski planı", tur: "v9_plan", ikon: "🗺️",
      ust: "Hanın duvarında asılı eski plan. Halil camını silip fotoğrafını çekti. Kesik çizgiler yer altındaki eski kervan yolları.",
      not: "İpek Hanı'nın altından iki yol çıkıyor: biri Dutlu Han'a, biri Kuşlu Han'a. Kuyulu Han ile Çınarlı Han'a yol yok." }
  },

  /* ---------- GÖREVLER ---------- */
  gorevler: [
    { id: 1, ad: "Kırkta Bir", soruBaslik: "Nâfiz Bey sahiden iflas etmiş mi?",
      giris: "Vedat Bey'in defteri bir şey söylüyor, Nâfiz Bey'in cebindeki küçük defter başka bir şey. Önce hastanedeki defteri oku. Sonra dükkânda kırk gözlü dolapla teraziyi kullan. En son depoya gir, tozun ne dediğine bak.",
      sorular: [
        { s: "Nâfiz Bey 225.000 lira zekât ayırmış. Ayırmadan önce, borcu düşülmüş bütün malı ne kadarmış?", olc: "kirk",
          c: ["2.250.000 lira", "5.625.000 lira", "9.000.000 lira", "8.775.000 lira"], d: 2 },
        { s: "Vedat Bey'in defterindeki toplam, bu hesaptan ne kadar eksik?",
          c: ["2.800.000 lira", "1.800.000 lira", "800.000 lira", "6.200.000 lira"], d: 0 },
        { s: "Defterde eksik gösterilen hangi kalem, bunu ne gösteriyor?",
          c: ["Altın; banka kasası bomboş çıkmış", "Alacak; senetlerin hepsi kaybolmuş", "Borç; kozacılar parasını çoktan almış", "Kumaş; depoda 28 denklik boş yer var"], d: 3 },
        { s: "“Emanetler borçlara gitmiş” sözü Nâfiz Bey'in defterine neden uymuyor?",
          c: ["Emanetler bankadaki altınların yanında duruyormuş", "Emanetler onun malı değil, ayrı keselerde duruyormuş", "Emanetler geçen yıl sahiplerine dağıtılmış", "Nâfiz Bey'in kimseye bir kuruş borcu yokmuş"], d: 1 }
      ],
      ipuclari: [
        "Hastanedeki defterde “Kalanı kırk göze böldüm” yazıyor. Dükkândaki dolabı aç, göz göz teraziye koy. Bir göz 225.000 ise hepsi ne eder?",
        "Terazide Vedat Bey'in dört kalemini koyarken defterin üçüncü satırını hatırla: altın, kumaş, alacak toplanıyor; borç düşülüyor. Sonra terazi düzelene kadar denk ekle, kaç denk koyduğunu say.",
        "40 × 225.000 = 9.000.000. Defter: 2.000.000 + 2.700.000 + 2.500.000 − 1.000.000 = 6.200.000. Aradaki farkı bul. Depodaki dört boş rafın her birinde yedi iz var: 4 × 7. Emanetler için küçük defterin son satırını oku."
      ] },
    { id: 2, ad: "İki Pusula", soruBaslik: "Hangi kâğıt sahte, sözü kim çıkarmış?",
      giris: "İki pusula aynı yılı anlatıyor: biri 225.000, biri 155.000 diyor. Tezgâhın başında takvimi çevir, hangisinin doğru güne oturduğunu bul. Sonra “iflas” sözünün izini geriye doğru sür. Herkese aynı şeyi sor: “Sen kimden duydun?”",
      sorular: [
        { s: "Hangi pusulanın tarihi zekât gününe oturmuyor, neden?", olc: "hicri2",
          c: ["21.12.2025; o yıl Receb kasımda başlamış", "10.12.2026; bir önceki yıldan on bir gün erken", "29.11.2027; zekât günü hep aralıkta olurmuş", "21.12.2027; o yıl 1 Receb 29 Kasım'a gelmiş"], d: 3 },
        { s: "Sahte pusulanın arkasındaki listede kimin adı olamaz, neden?", olc: "zekat_kime",
          c: ["Halil Y.; Nâfiz Bey'in çırağı olduğu için", "Şule K.; Nâfiz Bey'in kızı olduğu için", "İdris B.; aynı handa çalıştığı için", "Mürüvvet A.; başka ilçede oturduğu için"], d: 1 },
        { s: "“İflas” sözü çarşıya ilk kimin ağzından yayılmış?",
          c: ["Vedat Bey'in; cuma 08.30'da çaycıya söylemiş", "Şakir Bey'in; cuma 11.00'de kapıda söylemiş", "Galip Bey'in; cuma 10.20'de Cemile Hanım'a söylemiş", "İdris Efendi'nin; cuma 09.15'te Galip Bey'e söylemiş"], d: 0 },
        { s: "Bütün deliller birlikte en çok kimi gösteriyor?",
          c: ["Şakir Bey'i; teslim kâğıdında imzası var, iflası da o duyurmuş", "Halil'i; deponun anahtarı ondaymış, kaybettiğini de saklamış", "Vedat Bey'i; gece boş arabayla gelmiş, sahte pusula onun defterine uyuyor", "Galip Bey'i; borcunu saklamış, dükkânı ucuza almayı da düşünmüş"], d: 2 }
      ],
      ipuclari: [
        "Dört pusulanın durduğu tezgâhta oku ileri çevir, ay on iki kere yenilenince dur. Bir yıl sonraki 1 Receb yine 21 Aralık'a mı geldi? “İflas” için de çay ocağındaki tahtayı saat saat oku.",
        "Hicrî yıl 354, bazen 355 gün; duvar takvimindeki yıl 365. O yüzden Ramazan gibi Receb de her yıl on, on bir gün erken gelir. Liste için Nâfiz Bey'in “Kime, nasıl?” sayfasını oku, sonra Kişiler'de kimin kim olduğuna bak.",
        "1 Receb: 21 Aralık 2025, 10 Aralık 2026, 29 Kasım 2027. İnsan kendi çocuğuna zekât vermez; Şule'nin soyadı Kocabaş. Vedat Bey “Saat 11.00'de duydum” diyor ama İdris Efendi'ye 08.30'da kendisi söylemiş. Bekçinin defterinde 15 Ağustos gecesine de bak."
      ] },
    { id: 3, ad: "Dört Han", soruBaslik: "Yirmi sekiz denk hangi hanın altında?",
      giris: "21.05. Vedat Bey meydandaki dört handan birine girdi, kamyonet 22.00'de gelecek. Üstelik su yükseliyor. Bez parçasında ne varsa ipeğin durduğu yerde de o var. Bezi, hanların defterini ve eski planı yan yana koy.",
      sorular: [
        { s: "Kayıp ipek hangi hanın altında?",
          c: ["Dutlu Han", "Kuşlu Han", "Kuyulu Han", "Çınarlı Han"], d: 1 },
        { s: "Kervan yolu Dutlu Han'a da gidiyor. O hanı hangi bilgi eliyor?",
          c: ["Meydandaki dört hanın en eskisi olması", "Kamyonetçinin hanın adını duymamış olması", "İpek Hanı'na öbürlerinden daha uzak olması", "Bodrumunun kuru, avlusunun böceksiz olması"], d: 3 },
        { s: "Bu gece çağrılan kamyonetin kayıp ipek için geldiğini hangi ayrıntı gösteriyor?",
          c: ["Yükün 28 denk olması; terazide eksik çıkan sayı", "Saatin 22.00 olması; o saatte hanlar kapalı", "Paranın peşin ödenmesi; kumaşçılar peşin çalışır", "Yolun Mudanya'ya gitmesi; vapur oradan kalkıyor"], d: 0 }
      ],
      ipuclari: [
        "Bez parçasının notunda iki ayrı iz var: biri taşın bıraktığı leke, biri böceğin bıraktığı taneler. Hanların defterinde ikisi birden hangi satırda buluşuyor?",
        "Beyaz kenarlı nem lekesi ıslak bodrum demek: Kuyulu ya da Kuşlu. Dut yaprağı ile siyah taneler ipek böceği demek: Çınarlı ya da Kuşlu. Ada aldanma; Dutlu Han'da artık dut yok.",
        "İkisinde de geçen tek han Kuşlu Han. Eski planda da İpek Hanı'ndan oraya yol var. Kamyonetçinin mesajındaki denk sayısını, terazide eklediğin denk sayısıyla karşılaştır."
      ] }
  ],

  /* ---------- İLİM DEFTERİ YAPRAĞI ---------- */
  yaprak: {
    harf: "M", baslik: "Helâl Lokma", kim: "İmâm-ı A'zam Ebû Hanîfe (rahmetullahi aleyh)", img: "e9_yaprak_harf",
    metin: "Evlâdım, İmâm-ı A'zam Ebû Hanîfe (rahmetullahi aleyh) büyük bir âlimdi, geçimini de kumaş ticaretinden kazanırdı. Bir gün ortağı, içinde kusurlu bir kumaş bulunan malı sattı, kusuru söylemeyi unuttu; kime sattığını da bilmiyordu. İmâm öğrenince o malın bütün parasını sadaka olarak dağıttı. Terazinin bir kefesi çarşıda ise öbür kefesi kalbindedir. Kimse bakmazken de ikisini doğru tut."
  },

  /* ---------- ZAMAN ÇİZELGESİ (son ekran) ---------- */
  zaman: [
    ["29 Kasım 2027", "1 Receb 1449. Nâfiz Bey malını sayar: 55 denk ipekle birlikte 9.000.000 lira. Kırkta birini, 225.000 lirayı verir."],
    ["Mart 2028", "Yeni muhasebeci Vedat defteri baştan yazar; 55 dengi 27 gösterir."],
    ["Haziran", "Şakir Bey, Vedat'ın uzattığı boş kâğıdı okumadan imzalar."],
    ["14 Ağustos Pazartesi", "Halil'in depo anahtarı kaybolur. Vedat almıştır; eşini yaptırır, ertesi sabah “Buldum” diye geri verir."],
    ["15 Ağustos 23.04", "Vedat boş el arabasıyla hana girer. 28 dengi ve emanet sandığını rafın arkasındaki kervan yolundan Kuşlu Han'ın bodrumuna taşır."],
    ["16 Ağustos 02.31", "Boş arabayla çıkar. Büyük kapıdan çıkan kumaş yoktur."],
    ["17 Ağustos 09.10", "Nâfiz Bey boş rafları görür, kalbi sıkışır."],
    ["14.00", "Vedat imzalı kâğıtla Şakir Bey'i korkutur: “Konuşursan hırsız sensin.”"],
    ["18 Ağustos 08.30", "Vedat, iflas sözünü çaycı İdris Efendi'ye söyler. Söz 09.15'te Galip Bey'e, 10.20'de Cemile Hanım'a ulaşır."],
    ["11.00", "Şakir Bey kepenge kâğıdı asar. Kalabalık toplanır."],
    ["19 Ağustos 10.30", "Ayşe Sümeyra ile Zehra Teyze hana gelir."],
    ["20.50", "Vedat handan çıkar, Komiser Aslı'nın arabası peşindedir. 21.05'te elektrik kesilir."],
    ["22.04", "Kamyonete ilk dengi yüklerken Kuşlu Han'ın alt kapısında yakalanır."],
    ["22.15 – 23.20", "Dere taşar. Ekip denkleri bodrumdan basamaklara çıkarır, sabahki kalabalık iki sıra olur; 28 denk ve emanet sandığı elden ele yukarı taşınır."],
    ["20 Ağustos Pazar", "Nâfiz Bey uyanır, ortağına gözlük takmasını söyler. Turkuaz ipliğin lafını kimse etmez."]
  ]
};
