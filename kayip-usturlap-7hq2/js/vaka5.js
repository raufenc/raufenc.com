/* Kilitli Mağara — vaka verisi (Dosya 5)
   Dedektif: Ayşe Sümeyra Enç (oyuncu "sen") · Kapadokya, kar fırtınası */
(window.VAKALAR = window.VAKALAR || {})[5] = {
  no: 5,
  ad: "Kilitli Mağara",
  adParca: ["Kilitli", "Mağara"],
  dosyaNo: "2028/01",
  kapak: "s5_kapak",
  hava: "kar",
  girisAlt: "Kapadokya'da kar fırtınası. Kayaya oyulmuş bir otel ve içeriden sürgülenmiş bir kapı.<br>Herkes “kaza” diyor. Sen sürgüye, tozdaki izlere ve kandilin ışığına bakıyorsun.",
  bulutEk: "e",
  ifadeTarihi: "31.12.2027",
  bitisBaslik: "Kilitli mağaranın sırrı çözüldü!",
  kisilerAciklama: ["Şüphelilerin ifadeleri 1. görevden sonra Yüzbaşı Emre Bey'den gelecek. Şimdilik Zehra Teyze'yi ve Rüstem Usta'yı dinleyebilirsin.", "İfadeleri delillerle karşılaştır. Önemli gördüğün cevaba dokunursan işaretlenir."],
  digerleri: [
    ["p5_ferit", "Prof. Dr. Ferit Atalay", "Arkeolog · 45 yıl Kapadokya'da kazı yaptı · rahmetle anıyoruz"],
    ["p5_emre", "Yüzbaşı Emre Tan", "Karlıkaya Jandarma Karakolu komutanı · hep yanında"],
    ["p5_ayten", "Savcı Ayten Kılıç", "Cumhuriyet savcısı · soruşturmayı yönetiyor"],
    ["p_hande", "Komiser Hande Yılmaz", "Üsküdar Emniyeti · telefonla yardım ediyor"],
    ["p_ayse", "Ayşe Sümeyra Enç", "Sen! Yeni yılın ilk günlerinde teyzenle Kapadokya'dasın."]
  ],
  gorevGrup: ["GÖREV 1 · KİLİTLİ ODA", "GÖREV 2 · ŞÜPHELİLER", "GÖREV 3 · GİZLİ GEÇİT"],
  asama2: { bildirim: "📂 Yeni: 4 ifade ve 6 yer açıldı" },
  asama3: { yer: "tunel", bildirim: "🔦 1 Ocak, şafak. Tünel açıldı. Emre Bey önde, sen hep arkasındasın." },
  belge: {
    ust: "KARLIKAYA JANDARMA KARAKOLU",
    metin: "Bu belge, 30 Aralık gecesi kilitli bir mağara odasında olanları sabrı, dikkati ve dürüstlüğüyle aydınlatan; Prof. Dr. Ferit Atalay'ın emanetini sahibine, yani müzeye kavuşturan",
    imza2: ["Emre Tan", "Jandarma Yüzbaşı"],
    imza1: ["Zehra Aydın", "Müze Müdürü"],
    alt: "adına, Ferit Hoca'nın hatırasına hürmetle verilmiştir."
  },
  defterOrnek: "Örnek:\n21.35  Hoca kapıyı içeriden sürgüledi.\n22.40  Son not: ?\nTaş kırk yıldır oynamadı mı gerçekten?",
  odak: { "kb-varis-zehra": "23% 35%", "kb-sabah-rustem": "35% 45%", "kb-fotograf-foto": "22% 30%", "kb-fotograf-zehra": "53% 22%",
    "kb-fotograf-ayse": "70% 25%", "kb-emre-emre": "58% 30%", "kb-emre-tas": "82% 45%", "kb-balon-ayse": "43% 35%", "kb-balon-emre": "61% 30%",
    "kb-final-ayten": "58% 30%", "kb-final-emre": "47% 25%", "kb-son-ayse": "46% 30%", "kb-son-selim": "22% 30%", "kb-son-nalan": "33% 30%",
    "kb-son-zehra": "10% 30%" },
  sohbetKisi: { ayse: ["p_ayse", "Sen"], zehra: ["p_zehra", "Zehra Teyze"], rustem: ["p5_rustem", "Rüstem Usta"],
    emre: ["p5_emre", "Yüzbaşı Emre"], deniz: ["p5_deniz", "Deniz Yalın"], kaan: ["p5_kaan", "Kaan Demirel"] },

  kisiler: {
    zehra:  { ad: "Zehra Aydın", rol: "Müze müdürü · teyzen", portre: "p_zehra" },
    rustem: { ad: "Rüstem Usta", rol: "Otelin bekçisi ve kandilcisi, 63 yaşında", portre: "p5_rustem" },
    selim:  { ad: "Doç. Dr. Selim Oral", rol: "Kazı başkan yardımcısı · Hoca'nın eski öğrencisi", portre: "p5_selim" },
    nalan:  { ad: "Nalan Akın", rol: "Kandilli Kaya Oteli'nin sahibi", portre: "p5_nalan" },
    kaan:   { ad: "Kaan Demirel", rol: "Replika (eserin birebir kopyası) ustası · köydeki eski taş evde atölyesi var", portre: "p5_kaan" },
    deniz:  { ad: "Deniz Yalın", rol: "Kazı fotoğrafçısı · doktora öğrencisi", portre: "p5_deniz" },
    emre:   { ad: "Yüzbaşı Emre Tan", rol: "Jandarma karakol komutanı", portre: "p5_emre" },
    ayten:  { ad: "Savcı Ayten Kılıç", rol: "Cumhuriyet savcısı", portre: "p5_ayten" },
    hande:  { ad: "Komiser Hande Yılmaz", rol: "Üsküdar Emniyeti", portre: "p_hande" },
    ayse:   { ad: "Ayşe Sümeyra", rol: "Dedektif", portre: "p_ayse" }
  },

  /* ---------- SİNEMALAR ---------- */
  sinema: {
    giris: [
      { img: "s5_varis", hareket: "kb-sag", efekt: "kar",
        metin: "30 Aralık 2027, akşam. Kapadokya'ya lapa lapa kar yağıyor. Peribacalarının başları bembeyaz. Kayaya oyulmuş Kandilli Kaya Oteli'nin yolunda küçük kandiller yanıyor." },
      { img: "s5_varis", hareket: "kb-varis-zehra", konusan: "zehra", efekt: "kar",
        metin: "Ferit Hocam bizi yeraltı şehrinde bulduğu yeni odayı görmeye davet etti. Beni arkeolojiye o ısındırmıştı, kırk yıl önce. Yarın sabah gidip bakacağız. Dört bin yıllık tabletler, Ayşe! Kil üstüne çivi gibi işaretlerle yazılmış mektuplar." },
      { img: "s5_firtina", hareket: "kb-yakin", efekt: "kar",
        metin: "Gece kar bütün yolları kapattı. Köy beyaz bir sessizliğe gömüldü. Kimse fark etmedi ama karın içinde, toprağın altından gelen ince bir ışık bir yanıp bir söndü..." },
      { img: "s5_sabah", hareket: "kb-yakin",
        metin: "31 Aralık sabahı. Saat 07.00'de Rüstem Usta, Hoca'nın kahvaltısını götürdüğünde mağara odasının kapısı açılmadı; içeriden sürgülüydü. 07.20'de jandarma kapıyı menteşesinden indirdi. Ferit Hoca odasında vefat etmiş bulundu." },
      { img: "s5_sabah", hareket: "kb-sabah-rustem", konusan: "rustem",
        metin: "Merdivenin dibindeydi... Herkes “Gece alt nişe inerken düştü, kaza” diyor. Kırk yıllık Hoca'mızdı. Bütün köyün çocuklarına kazmayı, fırçayı o tutturdu." },
      { img: "s5_fotograf", hareket: "kb-fotograf-foto",
        metin: "Lobide otelin kandilleri yanıyor. Rafta Ferit Hoca'nın bir fotoğrafı duruyor: güneşli bir kazı günü, kahkahayla gülüyor. Zehra Teyze'nin gözleri dolu." },
      { img: "s5_fotograf", hareket: "kb-fotograf-ayse", konusan: "ayse",
        metin: "Allah rahmet eylesin... Teyzeciğim, Hoca hep “Toprak yalan söylemez, yeter ki sabırla bak” derdi, değil mi? O zaman bakalım. Bu bir kazaysa izler bize söyler. Değilse de söyler." },
      { img: "s5_emre", hareket: "kb-emre-emre", konusan: "emre",
        metin: "Ben Yüzbaşı Emre. Hande Komiser senden çok söz etti. Kapı içeriden sürgülüydü, oda kayaya oyulmuş, penceresi yok. İçeriye kimse girmemiş görünüyor. Yine de her şeye benimle birlikte bakacaksın; tek başına hiçbir yere yok." },
      { img: "s5_emre", hareket: "kb-yakin", konusan: "hande", tel: true,
        metin: "Ayşe Sümeyra, başın sağ olsun canım. Emre Bey çok iyi bir komutandır. Gözün sürgüde, tozda, kâğıtlarda olsun. Ama söz ver: Zehra Teyze'nin yanından ayrılmak yok, kimseyle tek başına konuşmak yok." },
      { baslik: true, metin: "Dedektif Ayşe Sümeyra Enç · Vaka Dosyası 5" }
    ],
    gorev1: [
      { img: "s5_emre", hareket: "kb-emre-tas", konusan: "ayse",
        metin: "Kapı kilitliydi ama oda kilitli değildi! Hoca kandilsiz nişe inmezdi. Alt nişteki değirmen taşı da yakın zamanda yuvarlanmış. Hoca'nın yırtılan son sayfasını alan kişi büyük ihtimalle bu yoldan gelip gitti." },
      { img: "s5_emre", hareket: "kb-emre-emre", konusan: "emre",
        metin: "Taşın arkasında karanlık bir tünel var. Rüstem Usta haklı: köyde herkes oranın göçük olduğunu sanıyordu. Fırtına yeniden başladı; tavan çökebilir. AFAD ekibi yollar açılınca gelecek. O zamana kadar oraya kimse girmeyecek." },
      { img: "s5_fotograf", hareket: "kb-yakin", konusan: "hande", tel: true,
        metin: "Emre Bey'le konuştum. Adli tıptan ilk bilgi geldi; tek cümle: “Düşmeyle açıklanamayacak bir darbe.” Yani bunu bir kaza diye kapatamayız, Ayşe. Kesin rapor sonra gelecek; o gece ne olduğunu savcılıkla birlikte araştıracağız. Bundan sonrası savcılığın işi; sen sadece dikkatli gözünle yardım edeceksin." },
      { img: "s5_fotograf", hareket: "kb-fotograf-zehra", konusan: "zehra",
        metin: "Gel buraya, bir sarılayım sana. Üzülmek de hakkımız. Ama Hoca'nın emeğine sahip çıkmak da borcumuz. Otelde dün gece kim varsa, Emre Bey herkesin ifadesini alıyor." },
      { img: "s5_emre", hareket: "kb-emre-emre", konusan: "emre",
        metin: "Dün akşam yemekte beş kişi vardı: Selim Hoca, otelin sahibi Nalan Hanım, replika ustası Kaan Bey (müzelere eserlerin birebir kopyasını yapar), fotoğrafçı Deniz Hanım ve Rüstem Usta. İfadeler dosyanda. Avluya, ofislere, kazı çadırına, Kaan Bey'in atölyesine de bakabilirsin. Ben hep yanındayım." }
    ],
    gorev2: [
      { img: "s5_balon", hareket: "kb-sag",
        metin: "1 Ocak 2028, şafak. Fırtına sonunda dindi. Gökyüzü pembeye döndü ve vadiden onlarca balon sessizce yükselmeye başladı. Yollar açıldı; AFAD ekibi otele vardı." },
      { img: "s5_balon", hareket: "kb-balon-ayse", konusan: "ayse",
        metin: "Kaan Bey otelden 20.00'de çıkıp atölyesine yürüdü, kardan hiç geri dönmedi. Ama 23.38'de Deniz Hanım onu mahzeninin merdiveninde, elinde kandille gördü. Mesaja cevap yazdığı saati de saklamıştı. Değirmen taşının arkasındaki tünel nereye çıkıyor, onu görmeliyiz." },
      { img: "s5_balon", hareket: "kb-balon-emre", konusan: "emre",
        metin: "Savcı Ayten Hanım geldi; hâkimden arama kararını da aldı. AFAD ekibi bir saattir tüneli yokluyor: tavan sağlam, gereken yerlere destek koydular. Ancak ondan sonra iniyoruz. Sen Zehra Hanım'la birlikte, hep benim arkamda yürüyeceksin." },
      { img: "s5_tunel", hareket: "kb-yakin",
        metin: "AFAD görevlisi taşın tünel tarafındaki demir halkadan çekince değirmen taşı oluğunda gıcırdayarak yuvarlanıyor; tek kişiyle bile kayıyor. Arkasında, insan boyundan alçak bir tünel kayanın içine dalıyor. Fenerler yanıyor. Burası binlerce yıl önce insanların sığındığı bir yeraltı şehri." }
    ],
    final: [
      { img: "s5_final", hareket: "kb-yakin",
        metin: "Tünel, Kaan Bey'in taş evinin mahzenine, raylı bir dolabın arkasına çıkıyor. Savcı Ayten Hanım ve Yüzbaşı Emre hâkimin arama kararıyla içeride. Sen Zehra Teyze'yle uzakta, merdivenin dibinde bekliyorsun." },
      { img: "s5_final", hareket: "kb-final-ayten", konusan: "ayten",
        metin: "Kaan Demirel, hâkimin arama kararı burada. Bulduklarımızı tek tek tutanağa geçiriyoruz. İfadenizi karakolda, avukatınızın yanında alacağız." },
      { img: "s5_final", hareket: "kb-final-emre", konusan: "emre",
        metin: "Mahzende kalıplar ve kopyalar var; 8 numaranın kopyası yarım kalmış. Asıl 7 numara gümrükte, güvende. Kırk tabletin kırkı da 2 Ocak'ta tutanakla Nevşehir Müzesi'ne teslim edilecek." },
      { img: "s5_balon", hareket: "kb-balon-emre", konusan: "emre",
        metin: "Öğleden sonra Kaan Bey ifadesini avukatının yanında verdi. Evi onarırken mahzende tüneli bulmuş, kimseye bildirmemiş. Kalıp almaya geldiği gün değirmen taşını görmüş, tünelin oraya çıktığını anlamış. 7 numarayı satıp yerine kopyasını koymuş." },
      { img: "s5_balon", hareket: "kb-yakin", konusan: "emre",
        metin: "O gece 23.10 sularında Hoca'yla konuşmak için tünelden gelmiş. Tartışmışlar; öfkesine yenilip Hoca'ya zarar verdiğini kabul etti. Hoca taşın gıcırtısını duyunca kandilini masada bırakıp nişe inmiş; tartışma basamaklarda olmuş. Kaan sayfayı yırtıp tünelden kaçmış, taşı arkasından yeniden yuvarlayıp kapatmış, kandilini kavşakta düşürmüş, mahzende yedek kandili yakmış. Yırtık sayfayı da mahzendeki sobada yakmış. “Bir yalan öbürünü çağırdı, çok pişmanım” dedi. Gerisini mahkeme karara bağlayacak." },
      { img: "s5_son", hareket: "kb-yakin",
        metin: "Ertesi sabah otelin terasında herkes bir arada. Balonlar yine yükseliyor. Sen Ferit Hoca'nın gülen fotoğrafını kucağında tutuyorsun." },
      { img: "s5_son", hareket: "kb-son-selim", konusan: "selim",
        metin: "Hoca'yla son konuşmamızda kızgındım; makaleye kendi adımı öne yazmak istiyordum. Haklıymış. Makale ekibin adıyla, en başta da Ferit Atalay adıyla çıkacak. Deniz'in adı da yanında olacak." },
      { img: "s5_son", hareket: "kb-son-nalan", konusan: "nalan",
        metin: "Tünellere otel odası yapma planımdan vazgeçtim. Hoca'nın çalışma mağarasını, kurul ve müze uygun görürse, küçük bir eğitim odasına çevirmek istiyoruz; her yaz köyün çocukları orada kazıyı öğrensin." },
      { img: "s5_son", hareket: "kb-son-zehra", konusan: "zehra",
        metin: "Hocam derdi ki: “Toprağın altındaki her şeyi sabırla ve dürüstçe çıkar; acele eden, yalana sapan kırar.” Sen bugün onun dediğini yaptın, Ayşe. Seninle gurur duyuyorum." },
      { img: "s5_son", hareket: "kb-son-ayse", konusan: "ayse",
        metin: "Dört bin yıl önce biri kile mektup yazmış ve o mektup bugüne kadar doğru kalmış. Ferit Hoca da ömrünü doğruyu bulmaya verdi. Onun tabletleri artık müzede, herkesin. Bence en güzel teşekkür bu." }
    ]
  },

  /* ---------- YERLER ---------- */
  yerler: [
    { id: "oda", ad: "Hoca'nın Çalışma Mağarası", img: "e5_oda", asama: 1,
      metin: "Kayaya oyulmuş geniş bir oda. Masada kâğıtlar dağınık, sandalye yana devrilmiş, kandil hâlâ yanıyor. Odanın dibinde altı taş basamak karanlık alt nişe (kayaya oyulmuş küçük oda) uzanıyor. Emre Bey kapıda bekliyor; hiçbir şeye eldivensiz dokunulmuyor.",
      deliller: ["tutanak", "defter", "masa"] },
    { id: "kapi", ad: "Kapı ve Sürgü", img: "e5_kapi", asama: 1,
      metin: "Ağır ahşap kapı menteşesinden indirilmiş, duvara yaslı. İç yüzünde kalın demir bir sürgü var; sürgü hâlâ kapalı, yani dışarı fırlamış duruyor.",
      deliller: ["surgu", "baca"] },
    { id: "nis", ad: "Alt Niş ve Değirmen Taşı", img: "e5_nis", asama: 1,
      metin: "Basamakların altında, raflarında tabletlerin durduğu serin bir niş. Arka duvarda dev, yuvarlak bir taş kapı oluğunda duruyor. Yeraltı şehirlerinde böyle taşlarla tüneller kapatılırdı; taşı yuvarlamak için genelde bir taraftan tutulur. Otelin koridorlarında süs diye duvara dayanmış değirmen taşları da var; ama bu, oluğunun içinde duran gerçek bir kapı.",
      deliller: ["tas", "raf"] },
    { id: "kandilhane", ad: "Rüstem Usta'nın Kandil Odası", img: "e5_kandilhane", asama: 1,
      metin: "Raflarda yüzlerce küçük kil kandil, bakır yağ kapları, fitiller. Rüstem Usta her akşam bütün kandilleri burada doldurup tek tek yerlerine götürür. Masada açık bir defter.",
      deliller: ["kandil_defteri", "rustem_anlatiyor"] },
    { id: "lobi", ad: "Otel Lobisi", img: "e5_lobi", asama: 1,
      metin: "Kemerli, kilimli, sıcacık bir salon. Hoca'nın çalışma mağarasına giden koridor buradan ayrılıyor; koridorun ağzını da, dış kapıyı da tavandaki kamera görüyor. Resepsiyonda eski bir misafir defteri açık.",
      deliller: ["misafir_defteri", "lobi_kamera"] },

    { id: "jandarma", ad: "Jandarma Masası", img: "e5_lobi", asama: 2,
      metin: "Emre Bey lobinin bir köşesine masa kurmuş. Hoca'nın telefonu savcılığın kararıyla uzman ekipçe incelenmiş; tutanak masada. Dışarıda fırtına yeniden başladı; meteorolojinin raporu da gelmiş.",
      deliller: ["hoca_telefon", "kar_raporu"] },
    { id: "avlu", ad: "Avlu ve Kardaki İzler", img: "e5_avlu", asama: 2,
      metin: "Aynı sabah, 08.30. Fırtına daha başlamamışken Emre Bey'le avluya çıktınız. Kemerli kapıdan dışarı dört sıra iz gidiyor. Emre Bey cetvelini sana uzatıyor: “Ölç bakalım dedektif.”",
      deliller: ["izler_foto", "iz_olcumu"] },
    { id: "ofis", ad: "Nalan Hanım'ın Ofisi", img: "e5_ofis", asama: 2,
      metin: "Masada büyük bir plan açık; yanında otelin kartondan bir maketi. Maketteki yeni odalar kayanın ta derinlerine, tünellere uzanıyor.",
      deliller: ["genisleme_plani", "hoca_mektubu"] },
    { id: "selim", ad: "Selim Hoca'nın Odası", img: "e5_selim", asama: 2,
      metin: "Masada makale taslakları, duvarda tablet fotoğrafları. Selim Hoca'nın gözlükleri kâğıtların üstünde. Selim Hoca taslaklarını kendisi açıp gösteriyor.",
      deliller: ["makale"] },
    { id: "cadir", ad: "Kazı Deposu (Çadır)", img: "e5_cadir", asama: 2,
      metin: "Yeraltı şehrinin ana girişindeki kazı çadırı. Kasalar, fotoğraf makinesi, mor ışıklı fener. Girişin demir kapısında jandarmanın mührü var. Deniz Hanım arşivini açıyor.",
      deliller: ["muhur", "uv_arsiv", "uv_tablet", "deniz_foto"] },
    { id: "atolye", ad: "Kaan Bey'in Atölyesi", img: "e5_atolye", asama: 2,
      metin: "Köyün aşağısındaki eski taş evin zemin katı. Raflarda kil kandiller, tabletler; kovalarda kırmızı kil. Emre Bey ve Zehra Teyze'yle birlikte giriyorsunuz; Kaan Bey güler yüzle karşılıyor. Yerdeki tahta kapak mahzene iniyor; Kaan Bey “Orası depo, dağınık” deyip kapağı kapatıyor. Emre Bey bir şey demiyor; mahzene bakmak için hâkimin arama kararı gerekiyor.",
      deliller: ["katalog", "siparis"] },

    { id: "tunel", ad: "Yeraltı Tüneli", img: "e5_tunel", asama: 3,
      metin: "Değirmen taşının arkasındaki tünel. Tavanı alçak, duvarları yumuşak tüf. AFAD ekibi önde, Emre Bey fenerle yolu aydınlatıyor. Bir kavşakta duruyorsunuz. Emre Bey cebinden 1964'te çizilmiş eski bir tünel haritası çıkarıyor; AFAD ekibi bu sabah hangi yolların göçük olduğunu yeniden doğruladı. Taşın tünel tarafında demir bir halka var.",
      deliller: ["harita", "dusen_kandil", "kil_izleri"] },
    { id: "mahzen", ad: "Taş Evin Mahzeni", img: "e5_mahzen", asama: 3,
      metin: "Tünelin sonu bir dolabın arkası. Dolap gizli raylarının üstünde kenara itilince bir mahzene çıkıyorsunuz. Emre Bey önce kendisi giriyor, sonra sizi çağırıyor.",
      deliller: ["kaliplar", "kargo_fisi", "hande_mesaj"] }
  ],

  /* ---------- İFADELER ---------- */
  ifadeler: [
    { kisi: "zehra", asama: 1, baslik: "Zehra Teyze anlatıyor",
      soru: [
        ["Dün akşam Hoca'yı en son ne zaman gördün?", "Akşam yemeğinde, 19.30'da. Çok neşeliydi. Tabletleri 2 Ocak'ta jandarma eşliğinde müzeye teslim edecekti. “Son bir kez her birine bakacağım” deyip 21.00'e doğru çalışma mağarasına indi."],
        ["Tabletler neden otelde duruyordu?", "Yeraltı şehrinde güzün bulunan kırk tablet. Asur tüccarlarının dört bin yıllık mektupları ve hesap kayıtları. Bu tür tabletlere eskiden “Kapadokya tabletleri” derlermiş. Müzenin deposu tadilattaydı; müzenin izniyle, tutanakla Hoca'ya zimmetlendi ve teslime kadar onun kilitli çalışma mağarasında kaldı."],
        ["Hoca'nın bir alışkanlığı var mıydı?", "Çalışırken kapısını hep içeriden sürgülerdi; kimse rahatsız etmesin diye. Bir de her tabletin arkasına, envanter numarasının yanına, mor ışıkta parlayan görünmez bir mürekkeple küçük bir yıldız koyardı. “Benim envanter işaretim” derdi."]
      ] },
    { kisi: "rustem", asama: 1, baslik: "Rüstem Usta anlatıyor",
      soru: [
        ["Sabah ne oldu?", "07.00'de kahvaltıyı götürdüm. Kapıyı çaldım, ses yok. İttim, sürgüye dayandı. Koşup Emre Bey'i çağırdım, karakol iki adım ötede. 07.20'de kapıyı menteşesinden söktük. Kapı içeriden sürgülüydü, ben kendi gözümle gördüm."],
        ["Gece kandilleri sen mi doldurdun?", "Her akşam 20.50'de başlar, bütün kandilleri doldururum. Önce avludaki kandiller, sonra lobi ve koridor. Hoca'nın kandilini 21.05'te götürdüm, 21.08'de çıktım. Hoca masasındaydı, tabletlere bakıyordu."],
        ["Nişteki o büyük yuvarlak taş ne?", "Değirmen taşı derler. Eskiden yeraltı şehrinin kapısıymış. Ben çocukken de yerinden oynamazdı; arkası göçük derlerdi. Kırk yıldır oynadığını görmedim. Oda tarafında tutacak bir yer yok; ancak tünel tarafından çekilir."]
      ] },
    { kisi: "selim", asama: 2, baslik: "İfade tutanağı",
      soru: [
        ["Dün gece Hoca'yla tartıştınız mı?", "Evet, saklamayacağım. 21.20 gibi odasına gittim. Makalede adımın önde olmasını istedim; o “Bulguyu ekip buldu, önce müze, sonra makale” dedi. Sesimizi yükselttik. 21.35 sularında çıktım; arkamdan sürgünün “şak” diye kapandığını duydum."],
        ["Sonra nereye gittiniz?", "Lobiye. Nalan Hanım'la 23.30'a kadar oturduk, ben taslak düzelttim. Sonra odama çıktım. Kamera da görmüştür."],
        ["Tabletlerin kopyası olduğunu biliyor muydunuz?", "Müze dükkânı için on tabletin birebir kopyası yapılacaktı, onu biliyordum. Kalıpları aralık başında Kaan Bey aldı, Hoca'nın odasında, Hoca'nın gözü önünde. Ama asılların yerine kopya konduğunu... hayır."]
      ] },
    { kisi: "nalan", asama: 2, baslik: "İfade tutanağı",
      soru: [
        ["Hoca'yla bir anlaşmazlığınız var mıydı?", "Var. Otelin yeni odalarını tünellere doğru açmak istiyorum. Hoca karşıydı, “Bu tüneller koruma altında” diye imza vermedi. Kızgındım ama o haklıydı galiba."],
        ["Gece neredeydiniz?", "21.40'tan 23.30'a kadar lobideydim, Selim Hoca da yanımdaydı. Sonra yattım. Lobiden geçmeden çalışma mağarasına gidilemez; koridorun ağzı da kamerada."],
        ["Kaan Bey otelden ne zaman çıktı?", "Yemekten sonra, saat 20.00 gibi. “Kar bastırmadan atölyeye yürüyeyim” dedi. Taş evi iki yıl önce aldı, çok güzel onardı."]
      ] },
    { kisi: "kaan", asama: 2, baslik: "İfade tutanağı",
      soru: [
        ["Dün gece neredeydiniz?", "20.00'de otelden çıktım, karda yürüyüp atölyeme gittim. Çok yorgundum; saat 22.00'de yattım, sabaha kadar uyudum. Evden hiç çıkmadım."],
        ["Hoca size dün gece mesaj attı mı?", "Atmış, sabah gördüm. Uyuyordum, telefona bakmadım. Ne yazdığını tam anlamadım zaten."],
        ["Tabletlerle ne işiniz vardı?", "Müze dükkânı için on tabletin kopyasını yapıyorum. Kalıplarını aralık başında Hoca'nın odasında aldım. Kopyalarım kırmızı Avanos kilinden olur; asıllarından ayırmak zordur, işim iyidir."]
      ] },
    { kisi: "deniz", asama: 2, baslik: "İfade tutanağı",
      soru: [
        ["Gece dışarı çıktınız mı?", "Evet. 22.00'de kazı çadırına gittim; fırtına çadırı yırtar diye korktum, ısıtıcıyı kontrol ettim, kasaların üstünü örttüm. Biraz da karlı gece fotoğrafı çektim. 23.45 sularında otele döndüm."],
        ["Dönerken bir şey gördünüz mü?", "Kaan Bey'in atölyesinin önünden geçtim. 23.38'de mahzenin alçak penceresinde bir kandil ışığı vardı. Merdivenden elinde kandille çıkan birini gördüm; kandilin ışığı yüzüne vurdu, Kaan Bey'di. Kırmızı önlüğü de üstündeydi. Gece yarısı çalışıyor sandım. Fotoğraf da çektim ama karanlıkta yalnız ışık çıktı."],
        ["Tabletlerin mor ışık fotoğraflarını siz mi çektiniz?", "Evet. Kasım'da kırkının da önünü, arkasını, mor ışıkta da çektim. Hepsinin arkasında Hoca'nın yıldızı parlıyordu. Arşiv çadırda."]
      ] }
  ],

  /* ---------- DELİLLER ---------- */
  deliller: {
    /* oda */
    tutanak: { ad: "Jandarmanın olay yeri tutanağı", tur: "kayit", ikon: "📋",
      baslik: "OLAY YERİ TUTANAĞI · 31.12.2027 · 07.20",
      alt: "Karlıkaya Jandarma Karakolu · Yüzbaşı Emre Tan",
      sutun: ["No", "Tespit"],
      satir: [
        ["1", "Oda kayaya oyulmuştur. Penceresi yoktur. Tek kapısı vardır."],
        ["2", "Kapı içeriden demir sürgüyle kapalı bulundu. Zorlama izi yok. Kapı menteşesinden sökülerek açıldı."],
        ["3", "Duvarın üst kısmında 12 × 12 santimlik bir havalandırma deliği var."],
        ["4", "Masadaki kandil yanıyor. Bir sandalye devrilmiş. Kâğıtlar dağınık."],
        ["5", "Masadaki çalışma defterinin son sayfası yırtılmış; yırtık sayfa odada bulunamadı."],
        ["6", "Hoca'nın telefonu masada. Savcılığın kararıyla incelenecek."],
        ["7", "Kapı açılınca önce 112 sağlık ekibi girdi. Giriş çıkışlar yazıldı; bulgular yerinde fotoğraflanıp numaralandı."],
        ["8", "Alt nişte, yuvarlak taş kapının önü fotoğraflandı."]
      ],
      dip: "Prof. Dr. Ferit Atalay alt nişin merdiveni dibinde vefat etmiş bulundu. Adli tıp incelemesi bekleniyor." },
    defter: { ad: "Çalışma defteri", tur: "karala", ikon: "✏️",
      ust: "Son sayfa yırtılmış. Ama Hoca kurşun kalemle bastırarak yazardı; yazının izi alttaki sayfaya geçmiş olabilir. Emre Bey: “Asıl defter laboratuvara gidecek; ona dokunmuyoruz. Ama alttaki sayfanın yan ışıkla çekilmiş bir kopyası var. Biz şimdi onunla bir fikir edinelim.” Kopyanın üstüne ince, yarı saydam bir kâğıt (aydınger) koyuyor, sana yumuşak bir kurşun kalem veriyor. Kalemi yatırıp kâğıdın üstünde parmağınla sağa sola sürt.",
      satirlar: ["30.12 · 22.40", "7 numara benim tabletim değil!", "Mor ışıkta yıldızım yok.", "Bu bir kopya. Asıl nerede?", "Sabah ilk iş Emre Bey'e."],
      sonuc: "30.12 · 22.40 — “7 numara benim tabletim değil! Mor ışıkta yıldızım yok. Bu bir kopya. Asıl nerede? Sabah ilk iş Emre Bey'e.”",
      not: "Hoca saat 22.40'ta 7 numaralı tabletin kopya olduğunu fark etmiş ve sabah jandarmaya haber verecekmiş. Sabah o sayfa yerinde yoktu. Kapı içeriden sürgülüyken sayfa nasıl kaybolabilir?" },
    masa: { ad: "Masadaki kandil", tur: "kart", ikon: "🪔",
      ust: "Kil kandil · hâlâ yanıyor · otelin kandillerinden",
      alt: "Rüstem Usta: “21.05'te ağzına kadar doldurdum. Hoca masada çalışırken kandili hep yanına koyardı. Alt nişe inerken de elinde götürürdü; karanlıkta o basamaklardan inilmez.” Kandil sabah masadaydı. Alt niş ise karanlıktı." },

    /* kapı */
    surgu: { ad: "Sürgü", tur: "foto", ikon: "🔩", img: "e5_kapi",
      bilgi: "Kapının iç yüzü · 31.12 · 07.25 · jandarma fotoğrafı",
      not: "Büyüteçle bak. Sürgü kapalı: dili dışarı fırlamış duruyor. Kapı menteşeden sökülmeseydi açılmazdı. Sürgü yalnız içeriden çekilir; dışarıdan ulaşılacak bir yeri yok." },
    baca: { ad: "Havalandırma deliği", tur: "kart", ikon: "🕳️",
      ust: "12 × 12 santim · kapının üstünde, yerden üç metre yüksekte",
      alt: "Emre Bey elini uzatıyor: “Bir kedi bile zor geçer. Buradan ne bir insan girer ne de sürgüye bir şey uzatılır; sürgü kapının öbür ucunda.”" },

    /* niş */
    tas: { ad: "Değirmen taşının önü", tur: "foto", ikon: "🪨", img: "e5_nis",
      bilgi: "Alt niş · fener ışığında · jandarma fotoğrafı",
      not: "Büyüteçle taşın dibine bak. Oda tarafında taşı tutacak bir yer yok. Tozda taze, yarım daire biçiminde bir sürtünme izi var. Taşın yuvarlandığı oluğun tozu silinmiş. Taşın kenarında kırmızımsı bir kil lekesi var. Otelin kayası ise açık pembe, krem renkli." },
    raf: { ad: "Tablet rafı sayımı", tur: "kayit", ikon: "🧮",
      baslik: "TABLET SAYIMI · 31.12 · 09.10",
      alt: "Emre Bey ve Zehra Teyze, eldivenle tek tek saydı",
      sutun: ["Tepsi", "Tablet no", "Durum"],
      satir: [
        ["1", "1 – 10", "9 tablet yerinde; 7 numaranın yeri boş"],
        ["2", "11 – 20", "10 tablet yerinde"],
        ["3", "21 – 30", "10 tablet yerinde"],
        ["4", "31 – 40", "10 tablet yerinde"],
        ["Masa", "7", "Hoca'nın masasında, büyütecin yanında"]
      ],
      dip: "Masadakiyle birlikte toplam 40 tablet sayıldı; sayıca eksik yok. Ama bu, hepsinin asıl olduğu anlamına gelir mi?" },

    /* kandilhane */
    kandil_defteri: { ad: "Rüstem Usta'nın kandil defteri", tur: "el", ikon: "📒",
      baslik: "30 Aralık",
      satirlar: [
        "20.50  Avlu duvarındaki kandiller dolduruldu.",
        "21.00  Lobi ve koridor kandilleri.",
        "21.05  Hoca'nın kandili. Hoca masada, tabletlere bakıyor.",
        "21.08  Çıktım.",
        "23.00  Kar durdu. Pencereden baktım; bir daha dışarı çıkmadım.",
        "Not: Hoca'nın nişine hiç kandil koymadım; oraya inerken kendi kandilini götürür."
      ] },
    rustem_anlatiyor: { ad: "Rüstem Usta'yla konuşma", tur: "sohbet", ikon: "💬", img: "e5_kandilhane",
      satirlar: [
        ["ayse", "Rüstem Usta, değirmen taşını hiç oynattınız mı?"],
        ["rustem", "Ben mi? Oda tarafından dört adam ancak kıpırdatır kızım; tutacak yeri yok. Ama oluğu tünele doğru eğikmiş; tünel tarafından çeken tek başına bile yuvarlar derler. Ben arkasına hiç geçmedim."],
        ["ayse", "Köyde tünellere başka bir yerden girilebilir mi?"],
        ["rustem", "Eskiden her evin mahzeni yeraltı şehrine açılırmış derler. 1963'te Derinkuyu'da biri evini onarırken duvarı yıkmış, koca bir yeraltı şehri çıkmış. Bizim köyde bilinen tek giriş kazı çadırının olduğu yer. Orası da mühürlü."],
        ["zehra", "Bulunan bir tüneli müzeye ya da jandarmaya bildirmek kanunen gerekir, Ayşe. Bu topraklar hepimizin."]
      ] },

    /* lobi */
    misafir_defteri: { ad: "Misafir defteri", tur: "kayit", ikon: "📖",
      baslik: "KANDİLLİ KAYA OTELİ · 30 ARALIK",
      sutun: ["Oda", "Misafir", "Not"],
      satir: [
        ["Mağara 1", "Prof. Dr. Ferit Atalay", "Çalışma mağarası ayrıca kendisinde"],
        ["Mağara 2", "Doç. Dr. Selim Oral", "—"],
        ["Mağara 3", "Deniz Yalın", "—"],
        ["Mağara 4", "Zehra Aydın, Ayşe Sümeyra Enç", "—"],
        ["Akşam yemeği", "Kaan Demirel (misafir)", "Konaklamıyor · 20.00 çıkış"]
      ] },
    lobi_kamera: { ad: "Lobi kamerasının dökümü", tur: "kayit", ikon: "📹",
      baslik: "LOBİ KAMERASI · 30.12 · 19.00 – 07.30",
      alt: "Kamera dış kapıyı ve çalışma mağarasına giden koridorun ağzını görüyor. Döküm: Yüzbaşı Emre",
      sutun: ["Saat", "Yer", "Görülen"],
      satir: [
        ["20.02", "Dış kapı", "Kaan Demirel dışarı çıkıyor"],
        ["20.48", "Dış kapı", "Rüstem Usta yağ kabıyla avluya çıkıyor"],
        ["20.55", "Koridor", "Ferit Atalay koridora giriyor"],
        ["20.56", "Dış kapı", "Rüstem Usta avludan dönüyor"],
        ["21.04", "Koridor", "Rüstem Usta elinde kandille koridora giriyor"],
        ["21.08", "Koridor", "Rüstem Usta koridordan çıkıyor"],
        ["21.19", "Koridor", "Selim Oral koridora giriyor"],
        ["21.36", "Koridor", "Selim Oral koridordan çıkıyor"],
        ["21.40", "Lobi", "Selim Oral ve Nalan Akın oturuyor"],
        ["22.00", "Dış kapı", "Deniz Yalın dışarı çıkıyor"],
        ["23.30", "Lobi", "Selim Oral ve Nalan Akın odalarına çıkıyor"],
        ["23.45", "Dış kapı", "Deniz Yalın içeri giriyor"],
        ["07.00", "Koridor", "Rüstem Usta kahvaltıyla koridora giriyor"]
      ],
      dip: "21.36'dan sabah 07.00'ye kadar koridora kimse girmemiş, kimse çıkmamış." },

    /* jandarma masası */
    hoca_telefon: { ad: "Hoca'nın telefonu", tur: "mesaj", ikon: "📱", kisi: "Kaan Demirel",
      mesajlar: [
        { kim: "ben", saat: "22.45", metin: "Kaan, 7 numaranın kopyasını sen mi koydun? Mor ışıkta yıldızım yok. Yarın sabah Emre Bey'e haber vereceğim. Önce senden duymak isterim." },
        { kim: "o", saat: "22.52", metin: "Hocam bir yanlış anlaşılma var. Lütfen kimseye söylemeyin, yarın her şeyi anlatacağım." }
      ],
      not: "Uzman ekibin inceleme tutanağı: Hoca'nın mesajı 22.45'te gönderilmiş, Kaan Bey'in cevabı 22.52'de gelmiş. Emre Bey: “Yani 22.52'de Kaan Bey uyanıktı ve mesajı okumuştu.”" },
    kar_raporu: { ad: "Meteorolojinin kar raporu", tur: "duyuru", ikon: "🌨️",
      satirlar: ["METEOROLOJİ · NEVŞEHİR / KARLIKAYA", "30 ARALIK 19.00 KAR BAŞLADI", "19.00–23.00 HER SAATTE 2 CM KAR", "23.00'TE KAR DURDU · SABAHA KADAR KAR VE RÜZGÂR YOK", "31 ARALIK 14.00 FIRTINA YENİDEN BAŞLADI"],
      notDuyuru: "Zehra Teyze: “Kar her saatte iki santim yağmış. Biri karda yürüyünce ayak izinin içi boş kalır; sonra yağan kar o izi doldurur. İzin içinde ne kadar kar varsa, iz o kadar eski demek.”" },

    /* avlu */
    izler_foto: { ad: "Kardaki dört iz", tur: "foto", ikon: "👣", img: "e5_avlu",
      bilgi: "Avlu kapısı · 31.12 · 08.30 · Emre Bey'in fotoğrafı",
      not: "Dört sıra iz var. Emre Bey her birinin nereye gittiğini takip etti. Atölyeden otele doğru gelen hiçbir iz yok. Kazı girişine giden başka iz de yok." },
    iz_olcumu: { ad: "Senin ölçümün", tur: "kayit", ikon: "📏",
      baslik: "İZ ÖLÇÜMÜ · 31.12 · 08.30",
      alt: "İzin içine dolan karın kalınlığı · cetvelle, Emre Bey'in yanında",
      sutun: ["İz", "Nereden → nereye", "İzin içindeki kar", "Kenarları"],
      satir: [
        ["1", "Avlu kapısı → Kaan Bey'in atölyesi", "yaklaşık 6 cm", "yumuşamış, zor seçiliyor"],
        ["2", "Avlu kapısı → avlu duvarındaki kandiller → kapı", "yaklaşık 4 cm", "yumuşamış"],
        ["3", "Avlu kapısı → kazı çadırı", "yaklaşık 2 cm", "hafif tozlanmış"],
        ["4", "Kazı çadırı → atölyenin önü → avlu kapısı", "0 cm", "keskin, temiz"]
      ],
      dip: "Atölyeden otele dönen iz: YOK." },

    /* ofis */
    genisleme_plani: { ad: "Otelin genişleme planı", tur: "belge", ikon: "📐",
      baslik: "KANDİLLİ KAYA · “YERALTI SÜİTLERİ” PROJESİ",
      satir: [["Proje", "Altı yeni oda; otelin eski ahırından yeraltı şehrinin tünellerine doğru"], ["Durum", "Koruma kurulu izni gerekli"], ["Gereken imza", "Kazı başkanı Prof. Dr. Ferit Atalay"], ["Not", "Hoca 20 Aralık'ta imzalamayı reddetti"]] },
    hoca_mektubu: { ad: "Hoca'nın Nalan Hanım'a notu", tur: "el", ikon: "✉️",
      baslik: "20 Aralık",
      satirlar: ["Nalan Hanım kızım,", "Otelinizi çok seviyorum. Ama o tüneller dört bin yıldır bütün insanlığın.", "İmza veremem. Gelin, oraya oda yerine çocuklar için bir atölye kuralım.", "Ferit Atalay"] },

    /* Selim */
    makale: { ad: "Makale taslağı", tur: "belge", ikon: "📄",
      baslik: "TASLAK · “KARLIKAYA'DA YENİ BULUNAN ASUR TİCARET TABLETLERİ”",
      satir: [["Yazarlar (Selim'in taslağı)", "S. Oral, F. Atalay"], ["Hoca'nın kırmızı kalemle notu", "“Selim'ciğim, ekip buldu. Deniz'in adı da olmalı. Önce müze, sonra makale.”"], ["Tarih", "29 Aralık 2027"]] },

    /* çadır */
    muhur: { ad: "Kazı girişinin mührü", tur: "kart", ikon: "🔒",
      ust: "Yeraltı şehri ana girişi · demir kapı · jandarma mührü",
      alt: "Emre Bey mührü büyüteçle inceliyor: “Sağlam. Kasım'dan beri kimse bu kapıdan girmemiş.” Çadırın etrafındaki karda yalnız Deniz Hanım'ın izleri var." },
    uv_arsiv: { ad: "Deniz'in mor ışık arşivi", tur: "kayit", ikon: "🗂️",
      baslik: "TABLET ARŞİVİ · MOR IŞIK ÇEKİMLERİ",
      alt: "Deniz Yalın · 14 Kasım 2027",
      sutun: ["Tablet", "Ağırlık", "Arkasında yıldız (mor ışıkta)"],
      satir: [
        ["5", "176 g", "var"], ["6", "171 g", "var"], ["7", "183 g", "var"], ["8", "168 g", "var"], ["9–40", "—", "hepsinde var"]
      ],
      dip: "Kasım'da kırk tabletin kırkında da Hoca'nın yıldızı var." },
    uv_tablet: { ad: "6 ve 7 numara mor ışıkta", tur: "uv", ikon: "🔦", img: "e5_tablet_uv", parla: true,
      ust: "Deniz Hanım mor ışıklı feneri alıyor, Emre Bey'le birlikte çalışma mağarasına iniyorsunuz. Emre Bey ışıkları kısıyor, Hoca'nın masasındaki 7 numaranın yanına raftaki 6 numarayı eldivenle koyuyor. Solda 6, sağda 7. Mor ışıklı feneri tabletlerin üstünde gezdir.",
      not: "Soldaki 6 numaranın köşesinde küçük bir yıldız parlıyor. Sağdaki 7 numarada hiçbir şey yok. Emre Bey 7 numarayı hassas terazide tartıyor: 164 gram. Kasım'da 183 gramdı. Eldivenle çevirince alt kenarda zımparayla silinmeye çalışılmış küçük bir mühür izi görünüyor. Bu, Kasım'dan sonra yerine konmuş bir kopya." },
    deniz_foto: { ad: "Deniz'in fotoğrafı · 23.38", tur: "foto", ikon: "📷", img: "s5_firtina",
      bilgi: "Fotoğraf makinesinin kaydı: 30.12.2027 · 23.38 · Kaan Bey'in taş evinin önü",
      not: "Büyüteçle bak: taş evin dibinde, karın içinden ince bir ışık sızıyor. Deniz Hanım: “O ışığı mahzenin alçak penceresinde gördüm, yanında da merdivenden çıkan birini. Fotoğraf karanlıkta bundan iyi çıkmadı.”" },

    /* atölye */
    katalog: { ad: "Atölyenin ürün kataloğu", tur: "belge", ikon: "🏺",
      baslik: "KD REPLİKA ATÖLYESİ · ÜRÜNLER",
      satir: [["Asur tableti kopyası", "Asıl tabletin kalıbından birebir · kırmızı Avanos kili · müze dükkânları için"], ["Eski kil kandil kopyası", "Kırmızı Avanos kili · altında “KD” mührü"], ["Not", "Bütün ürünlerimin altında KD mührü bulunur."]] },
    siparis: { ad: "Müze dükkânı siparişi", tur: "fis", ikon: "🧾",
      satirlar: ["NEVŞEHİR MÜZESİ DÜKKÂNI · SİPARİŞ", "1–10 numaralı tabletlerin birebir kopyası", "Kalıp alma: 3 Aralık 2027, Prof. Atalay'ın odasında, konservatör gözetiminde", "Teslim: 15 Ocak 2028", "Sorumlu: Kaan Demirel"] },

    /* tünel */
    harita: { ad: "1964 tünel haritası", tur: "tunel", ikon: "🗺️",
      ust: "Emre Bey'in fenerinde 1964'te çizilmiş eski harita. Bazı parçalar yerinden kaymış gibi duruyor. Değirmen taşından (🪨) başlayan yolu, parçalara dokunup döndürerek bağla. Göçük (✖) olan yerlerden geçilmez. Kandil ışığı yolun nereye vardığını gösterecek.",
      giris: { satir: 1 },
      hedef: "mahzen",
      cikislar: [
        { id: "kazi", ad: "Kazı girişi (mühürlü)", ikon: "⛏️", kenar: "K", sira: 4 },
        { id: "ahir", ad: "Otelin eski ahırı", ikon: "🏚️", kenar: "B", sira: 3 },
        { id: "kuyu", ad: "Eski kuyu", ikon: "🪣", kenar: "G", sira: 2 },
        { id: "mahzen", ad: "Köyün aşağısındaki taş evin mahzeni", ikon: "🏠", kenar: "D", sira: 2 }
      ],
      izgara: [
        ["DD", "TT", "KK", "DD", "XX", "KK"],
        ["DD", "TT", "KK", "TT", "DD", "KK"],
        ["KK", "DD", "KK", "DD", "DD", "DD"],
        ["XX", "KK", "XX", "TT", "KK", "DD"]
      ],
      not: "Harita tamam: değirmen taşından çıkan tek açık yol, köyün aşağısındaki eski taş evin, yani Kaan Bey'in atölyesinin mahzenine varıyor. Kazı girişi, ahır ve kuyu yolları göçükle kapalı." },
    dusen_kandil: { ad: "Kavşakta düşmüş kandil", tur: "kart", ikon: "🪔",
      ust: "Kırmızı kilden küçük bir kandil · içinde biraz yağ kalmış · kırılmamış",
      alt: "Emre Bey eldivenle çeviriyor. Altında iki harf mühürlü: KD. Otelin kandilleri ise krem renkli ve mühürsüz." },
    kil_izleri: { ad: "Tozdaki kırmızı izler", tur: "foto", ikon: "👣", img: "e5_tunel",
      bilgi: "Tünel kavşağı · 1 Ocak · 07.40 · jandarma fotoğrafı",
      not: "Büyüteçle bak: soluk tüf tozunun üstünde kırmızı kil bulaşmış bot izleri, kavşaktan doğuya, köyün aşağısına doğru gidiyor. Değirmen taşının kenarındaki leke de aynı renkti." },

    /* mahzen */
    kaliplar: { ad: "Mahzendeki kalıplar", tur: "kayit", ikon: "🧱",
      baslik: "ARAMA TUTANAĞI (bir bölüm) · 1 Ocak · 08.15",
      alt: "Sulh ceza hâkimliğinin arama kararıyla · Savcı Ayten Kılıç ve Yüzbaşı Emre Tan",
      sutun: ["No", "Bulunan"],
      satir: [
        ["1", "Gizli raylı dolap; arkasında yeraltı şehrine açılan tünel"],
        ["2", "Silikon tablet kalıpları; biri 7 numaralı tabletin kalıbı, içinde taze kırmızı kil"],
        ["3", "Kırmızı kil bulaşmış bir çift bot"],
        ["4", "Kandil kopyaları; altlarında KD mührü. Merdivende yeni sönmüş bir kandil daha"],
        ["5", "Bezlere sarılı tablet kopyaları; 8 numaranın kopyası yarım kalmış"]
      ] },
    kargo_fisi: { ad: "Kargo fişi", tur: "fis", ikon: "📦",
      satirlar: ["ULUSLARARASI KARGO · GÖNDERİ", "Tarih: 28.12.2027", "İçerik (beyan): “Hediyelik kil süs”", "Ağırlık: 0,4 kg", "Gönderen: K. Demirel · Karlıkaya",
        "Gönderi no: TR 2812 7740", "Alıcı: Yurt dışında bir antika satıcısı"] },
    hande_mesaj: { ad: "Hande Komiser'in mesajı", tur: "mesaj", ikon: "📱", kisi: "Komiser Hande",
      mesajlar: [
        { kim: "o", saat: "08.20", metin: "Ayşe, Emre Bey'e de ilettim: Yurt dışındaki bir satış sitesinde bir “Asur tableti” ilanı bulduk. İlandaki gönderi numarası, mahzendeki kargo fişinin numarasıyla aynı." },
        { kim: "o", saat: "08.22", metin: "Paket dünden beri gümrükte bekletiliyordu; savcılığın isteğiyle uzmanlar bu sabah açtı. Tableti tarttılar: 183 gram. Mor ışıkta arkasında Hoca'nın yıldızı parlıyor. Asıl 7 numara bu, güvende." },
        { kim: "ben", saat: "08.23", metin: "Çok şükür! Hoca'nın yıldızı da onun üstündedir." }
      ] }
  },

  /* ---------- GÖREVLER ---------- */
  gorevler: [
    { id: 1, ad: "Kilitli Oda", soruBaslik: "Oda gerçekten kilitli miydi?",
      giris: "Herkes “Hoca gece alt nişe inerken düştü” diyor. Kapı içeriden sürgülüydü. Önce şunu kesinleştir: kaza fikrini zayıflatan bir şey var mı, odaya kapıdan başka bir yoldan girilebilir miydi, girildiyse bunu hangi izler gösteriyor?",
      sorular: [
        { s: "Hoca'nın gece alt nişe kendi kendine inip düştüğü fikrini hangi gözlem zayıflatıyor?",
          c: ["Sandalyenin devrilmiş olması", "Kâğıtların dağınık olması", "Hoca nişe inerken kandilini hep yanına alırdı; ama kandil masada yanıyordu, niş karanlıktı", "Kapının sürgülü olması"], d: 2 },
        { s: "Kapı içeriden sürgülüyken odaya hangi yoldan girilebilir?",
          c: ["Havalandırma deliğinden", "Alt nişteki yuvarlak değirmen taşının arkasından", "Bir pencereden", "Hiçbir yerden"], d: 1 },
        { s: "Değirmen taşı yakın zamanda yuvarlandı mı?",
          c: ["Hayır, kırk yıldır yerinden oynamadı", "Evet: Rüstem Usta her akşam açıp kapatır", "Bunu anlamanın yolu yok", "Evet: önündeki tozda taze yarım daire izi var, oluğun tozu silinmiş, kenarında kırmızı kil var"], d: 3 },
        { s: "Yırtılan sayfanın kalem izinden ne öğrendin?",
          c: ["Hoca 22.40'ta 7 numaralı tabletin kopya olduğunu fark etmiş, sabah jandarmaya söyleyecekmiş", "Hoca 21.30'da Selim Hoca'yla tartıştığını yazmış", "Hoca 23.30'da yatacağını yazmış", "Hoca bütün tabletlerin sahte olduğunu yazmış"], d: 0 }
      ],
      ipuclari: [
        "Masadaki kandile ve Rüstem Usta'nın kandil defterine bak. Hoca alt nişe inerken yanına ne alırdı? Sabah o şey neredeydi?",
        "Kapı ve Sürgü'ye ve tutanağa bak: havalandırma deliği ne kadar büyük, odada pencere var mı? Sonra alt nişteki taşın fotoğrafını büyüteçle incele; tozda ne var?",
        "Çalışma mağarasındaki deftere kurşun kalemle sürt. Yazının izi hangi saati ve hangi tableti söylüyor?"
      ] },
    { id: 2, ad: "Şüpheliler", soruBaslik: "Kimin hikâyesi tutmuyor?",
      giris: "Dört kişinin ifadesi dosyanda. Altı yer daha açıldı. Herkesin gece nerede olduğunu söylediğine bak, sonra bunu kameraya, kardaki izlere, mesajlara ve tabletlere karşılaştır.",
      sorular: [
        { s: "Kaan Bey otelden ne zaman çıktı, karın üstünden geri döndü mü?",
          c: ["20.00 sularında çıktı; otele dönen izi yok", "22.00'de çıktı, 23.45'te döndü", "Hiç çıkmadı", "23.00'te çıktı, sabah döndü"], d: 0 },
        { s: "Kimin ifadesi bir delille çelişiyor?",
          c: ["Selim Oral: 21.36'da koridordan çıktığını söylüyor", "Nalan Akın: 23.30'a kadar lobide olduğunu söylüyor", "Kaan Demirel: 22.00'de uyuduğunu, mesajı sabah gördüğünü söylüyor; oysa 22.52'de cevap yazmış", "Deniz Yalın: 23.45'te döndüğünü söylüyor"], d: 2 },
        { s: "7 numaralı tablet hakkında hangisi doğru?",
          c: ["Asıl tablettir, Hoca yanılmıştır", "Kasım'da yıldızı vardı, şimdi yok, ağırlığı da değişmiş: yerine kopya konmuş; bu tabletin kalıbını aralıkta Kaan Bey almıştı", "Deniz Hanım yanlış fotoğraflamıştır", "Kopyayı Selim Hoca makale için yaptırmıştır"], d: 1 },
        { s: "Deniz Hanım gece 23.38'de ne gördü?",
          c: ["Kazı girişindeki mührün kırıldığını", "Lobide oturan Selim Hoca'yı", "Atölyenin mahzeninde kandil ışığını ve elinde kandille merdivenden çıkan Kaan Bey'i", "Otele dönen Kaan Bey'i"], d: 2 }
      ],
      ipuclari: [
        "Lobi kamerası Kaan Bey'in kaçta çıktığını söylüyor. Kar her saatte 2 cm yağdı ve 23.00'te durdu. İzin içinde yaklaşık 6 cm kar birikmişse iz, kar durmadan yaklaşık kaç saat önce açılmış? Atölyeden otele dönen iz var mı?",
        "Jandarma masasındaki telefonda Kaan Bey'in cevabının saatine bak. Kaan Bey ifadesinde ne diyor?",
        "Kazı çadırında Deniz Hanım'ın Kasım arşivini ve mor ışıkla bakılan tabletleri karşılaştır. Kalıpları kim, ne zaman aldı? Selim Hoca'nın ve Kaan Bey'in ifadelerine bak."
      ] },
    { id: 3, ad: "Gizli Geçit", soruBaslik: "Tünel kimin kapısına çıkıyor?",
      giris: "Fırtına dindi, tünel açıldı. Emre Bey önde, sen arkasındasın. Değirmen taşından çıkan yolu bul ve Ferit Hoca'nın odasına gece kimin geldiğini delille göster.",
      sorular: [
        { s: "Değirmen taşının arkasındaki tünel nereye varıyor?",
          c: ["Mühürlü kazı girişine", "Otelin eski ahırına", "Köyün aşağısındaki taş evin, Kaan Bey'in atölyesinin mahzenine", "Eski kuyuya"], d: 2 },
        { s: "Tünelde düşmüş kandil nereden?",
          c: ["Otelin kandillerinden", "Kaan Bey'in atölyesinde yapılmış bir kopya; altında KD mührü var", "Dört bin yıllık bir kazı buluntusu", "Rüstem Usta'nın kandil odasından"], d: 1 },
        { s: "Deliller, o gece tünelden Hoca'nın odasına gelen kişi olarak en çok kimi gösteriyor?",
          c: ["Selim Oral", "Deniz Yalın", "Nalan Akın", "Kaan Demirel"], d: 3 },
        { s: "Deliller onun neden geldiğini en iyi nasıl açıklıyor?",
          c: ["Asıl tableti gizlice satıp yerine kopya koyduğu ortaya çıkmasın diye", "Makalede adı olsun diye", "Otelin yeni odaları için", "Hoca'ya hediye getirmek için"], d: 0 }
      ],
      ipuclari: [
        "Tüneldeki 1964 haritasında parçaları döndür. Değirmen taşından çıkan yol hangi çıkışa ulaşabiliyor? Göçükler hangi yolları kapatıyor?",
        "Düşen kandilin altındaki iki harfe bak. Atölyenin kataloğunda bu harfler ne diyor?",
        "Mahzendeki arama tutanağını, kargo fişini ve Hande Komiser'in mesajını oku. Gönderi numaraları tutuyor mu? Gümrükteki tablet kaç gram, yıldızı var mı? Hoca'nın 22.45 mesajını da hatırla."
      ] }
  ],

  /* ---------- ZAMAN ÇİZELGESİ (son ekran) ---------- */
  zaman: [
    ["2025", "Kaan Demirel köydeki eski taş evi alır; onarırken mahzenin yeraltı şehrine açıldığını görür ama kimseye bildirmez."],
    ["Güz", "Ferit Hoca'nın ekibi kırk tableti bulur. 14 Kasım'da Deniz hepsini mor ışıkta fotoğraflar; hepsinde Hoca'nın yıldızı vardır."],
    ["3 Aralık", "Kaan, müze dükkânı için 1–10 numaralı tabletlerin kalıplarını Hoca'nın odasında alır; nişteki değirmen taşını görür."],
    ["Aralık", "Kaan tünelden gece gelip taşı yuvarlar, asıl 7 numarayı alır, yerine kopyasını koyar."],
    ["28 Aralık", "Asıl tablet “hediyelik kil süs” diye yurt dışına kargolanır."],
    ["30.12 · 20.02", "Kaan otelden çıkar, karda atölyesine yürür (6 cm dolan iz)."],
    ["20.50", "Rüstem Usta avlu kandillerini doldurur (4 cm dolan iz)."],
    ["21.05", "Rüstem Usta Hoca'nın kandilini doldurur."],
    ["21.19–21.36", "Selim makale yüzünden Hoca'yla tartışır; çıkarken sürgünün kapandığını duyar."],
    ["22.00", "Deniz kazı çadırına gider (2 cm dolan iz)."],
    ["22.40", "Hoca mor ışıkta 7 numaranın kopya olduğunu fark eder, defterine yazar."],
    ["22.45", "Hoca Kaan'a mesaj atar. Kaan 22.52'de cevap yazar."],
    ["23.00", "Kar durur."],
    ["≈ 23.10", "Kaan'ın ifadesine göre: mahzenden tünele iner, değirmen taşını tünel tarafından çekip odaya girer. Hoca sesi duyup kandilini masada bırakarak nişe iner. Tartışma çıkar; Ferit Hoca hayatını kaybeder. Kaan defterin son sayfasını yırtıp aynı yoldan döner, taşı arkasından kapatır, kandilini tünelde düşürür."],
    ["23.38", "Deniz, mahzende yedek kandille merdivenden çıkan Kaan'ı görür; fotoğrafta yalnız ışık çıkar."],
    ["31.12 · 07.20", "Jandarma sürgülü kapıyı menteşesinden açar. İlk açıklama “kaza” olur."],
    ["1.1.2028 · şafak", "Fırtına diner. AFAD tüneli güvenli hâle getirir; harita yolu taş eve çıkarır."],
    ["08.15", "Hâkimin arama kararıyla mahzende kalıplar, kopyalar ve kargo fişi bulunur."],
    ["08.22", "Gümrükte durdurulan pakette asıl 7 numara çıkar: 183 gram, yıldızı yerinde."],
    ["2 Ocak", "Kırk tablet tutanakla Nevşehir Müzesi'ne teslim edilir."]
  ]
};
