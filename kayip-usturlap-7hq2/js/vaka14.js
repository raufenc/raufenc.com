/* Cezerî'nin Kapısı — vaka verisi (Dosya 14)
   Dedektif: oyuncu ("sen") · Diyarbakır İçkale, bahar yağmuru. İçkale, Cezerî ve kitabı gerçek; dehliz, taş kapı, bronz kuş ve havuzlu bahçe KURMACA.
   KAYNAK (Cezerî): D. R. Hill, "al-Jazari", Dictionary of Scientific Biography; KÜRE Ansiklopedi "Cezerî, İsmâil b. Rezzâz" (rapora bak).
   ÇİZELGE (metinler buna göre; hesaplar _yapim/araclar14/tara.py):
   20 Şubat 6 bronz çark siparişi · 26 Şubat telefonla çinko kuş siparişi · 5 Şubat kuşun laboratuvar ölçüsü 1.760 g / 200 mL · 17 Mart koli gelir, Haluk kapıyı kaldırır, çarkları söküp sandığa koyar; kapı o günden beri açık.
   23 Mart Cuma: 17.30 Zana gider kapağına bakar, AÇIK · 18.00 Gül su saatinin kabını boşaltır · 18.10 Gül çıkar · 18.40–20.55 Behçet · 19.05–19.35 Vehbi · 20.20 Zana çıkar (hastane) ·
   20.45 Haluk girer · 21.30 asıl kuşu kaldırır, musluk kapanır, saat 42 cm'de durur · 21.40 robot yola çıkar · 22.00 Havuz Kapağı · 22.20 robot döner · 22.30 Haluk gider kapağını vidalar · 22.40 çıkar.
   24 Mart Cumartesi: 01.40 Zana'nın kızı dünyaya gelir · 07.55 Gül · 08.00 saat durmuş · 08.15 Behçet · 08.30 kuşu tartar 1.760 g · 08.50 Zana ·
   10.30 varış · 10.50 savak kalkar, su gelir · 10.55 su 20 cm, şamandıra kalkar, kapı iner · 11.14 kapı açılır (su 96 cm; sekiye 24 cm) · 11.20 su sekiye varacaktı · 11.16 ip merdiven hazır olacaktı (su sekiye 11.20'de varır; kimse suya kalmaz) ·
   11.50 kuş yeniden ölçülür 1.760 g / 250 mL · 12.32 Haluk çıkar · 12.50 polis bahçede · 13.00 bahçe açılır · akşam Vehbi Usta'nın dükkânı.
   SAYILAR: su 4 cm/dk; seki 120 cm. Kol 12 tur, kapı mili 1 tur: 12→36 ve 12→48 (sırası değişebilir; başka diziliş yok). Su saati 10 dakikada 2 cm → 42 cm = 210 dk → 21.30.
   Robot: teker 50 cm; gidiş 1.200 tur = 600 m = 180 + 220 + 200 → Havuz Kapağı. */
(window.VAKALAR = window.VAKALAR || {})[14] = {
  no: 14,
  ad: "Cezerî'nin Kapısı",
  adParca: ["Cezerî'nin", "Kapısı"],
  dosyaNo: "2029/03",
  kapak: "s14_kapak",
  hava: "yagmur",
  girisAlt: "Diyarbakır'da, kara taşlı surların altında sekiz yüz yıllık bir su odası.<br>Taş kapı iniyor, su yükseliyor. Kapıyı açacak altı çark sandıkta. Yalnız kimse sırasını bilmiyor.",
  bulutEk: "n",
  ifadeTarihi: "24.03.2029",
  bitisBaslik: "Kuş yuvasına döndü!",
  kisilerAciklama: ["Şimdilik yanındakileri dinleyebilirsin: Zehra Teyze'yi ve Zerrin Hanım'ı. Öteki ifadeler kapı açılınca gelecek.", "İfadeleri delillerle karşılaştır. Önemli gördüğün cevaba dokunursan işaretlenir."],
  digerleri: [
    ["p14_tahsin", "Başkomiser Tahsin Öner", "Diyarbakır Emniyeti · açılışa davetliydi, işe koyuldu"],
    ["p14_hacer", "Hacer Yıldız", "İtfaiyeci · pompa ve ip merdiven onda"],
    ["p_hande", "Komiser Hande Yılmaz", "Üsküdar Emniyeti · telefonla yardım ediyor"],
    ["p_ayse", "Ayşe Sümeyra Enç", "Sen! Teyzenle su odasının açılışına geldin."]
  ],
  gorevGrup: ["GÖREV 1 · ON İKİ ÇENTİK", "GÖREV 2 · DURAN SAAT", "GÖREV 3 · SUYUN GİTTİĞİ YER"],
  asama2: { bildirim: "📂 Kapı açıldı! 5 ifade ve 5 yer geldi" },
  asama3: { yer: "gider", bildirim: "⏱️ Saat 12.35! Haluk Bey yok. Kuş da yok." },
  belge: {
    ust: "DİYARBAKIR · İÇKALE SU ODASI",
    metin: "Bu belge, altı çarktan dördünü doğru mile yakıştıran, duran bir saate geceyi anlattıran, bir robotun tekerini sayıp sekiz yüz yıllık bir kuşu yuvasına döndüren",
    imza1: ["Tahsin Öner", "Başkomiser"],
    imza2: ["Behçet Karakoç", "Müze Müdürü"],
    alt: "adına verilmiştir. Bu kâğıt ayraç olarak kullanılmayacaktır."
  },
  defterOrnek: "Örnek:\nKol 12 tur → kapı ?\nSu saati ne zaman durdu, o sırada içeride kim vardı?\nSu nereye gidiyor?",
  odak: { "kb-varis-gul": "82% 30%", "kb-varis-haluk": "96% 28%", "kb-varis-zana": "28% 38%", "kb-ic-zehra": "15% 35%", "kb-ic-ayse": "88% 40%", "kb-kapi-disari": "75% 25%",
    "kb-telsiz-zana": "68% 35%", "kb-kus-gul": "8% 20%", "kb-bahce-tahsin": "85% 10%", "kb-bahce-haluk": "58% 35%", "kb-kutu-ayse": "46% 38%", "kb-kutu-zana": "62% 20%" },
  sohbetKisi: { ayse: ["p_ayse", "Sen"], zehra: ["p_zehra", "Zehra Teyze"], behcet: ["p14_behcet", "Behçet Bey"], haluk: ["p14_haluk", "Haluk Bey"], zana: ["p14_zana", "Zana"], tahsin: ["p14_tahsin", "Tahsin Başkomiser"], hacer: ["p14_hacer", "İtfaiyeci Hacer Hanım"] },

  kisiler: {
    zehra:  { ad: "Zehra Aydın", rol: "Müze müdürü · teyzen", portre: "p_zehra" },
    zerrin: { ad: "Zerrin Baysal", rol: "Makine mühendisi · son denetim için geldi", portre: "p14_zerrin" },
    behcet: { ad: "Behçet Karakoç (Behçet Bey)", rol: "İçkale müzesinin müdürü", portre: "p14_behcet" },
    haluk:  { ad: "Haluk Peker (Haluk Bey)", rol: "Su saatini ve kapıyı onaran mühendis", portre: "p14_haluk" },
    zana:   { ad: "Zana Aktaş", rol: "Su odasının bakımını yapıyor", portre: "p14_zana" },
    gul:    { ad: "Gül Özmen (Gül Hanım)", rol: "Turist rehberi", portre: "p14_gul" },
    vehbi:  { ad: "Vehbi Kazancı (Vehbi Usta)", rol: "Bakırcı · çarkları o döktü", portre: "p14_vehbi" },
    tahsin: { ad: "Başkomiser Tahsin", rol: "Diyarbakır Emniyeti", portre: "p14_tahsin" },
    hacer:  { ad: "İtfaiyeci Hacer Hanım", rol: "Diyarbakır İtfaiyesi", portre: "p14_hacer" },
    hande:  { ad: "Komiser Hande Yılmaz", rol: "Üsküdar Emniyeti", portre: "p_hande" },
    ayse:   { ad: "Ayşe Sümeyra", rol: "Dedektif", portre: "p_ayse" }
  },

  /* ---------- SİNEMALAR ---------- */
  sinema: {
    giris: [
      { img: "e14_dis", hareket: "kb-sag",
        metin: "24 Mart 2029, cumartesi. Diyarbakır'da bahar yağmuru. Kara taşlı surlar ıslanınca daha da kararmış, aralarından ot fışkırmış. Aşağıda Dicle, geniş geniş akıyor." },
      { img: "s14_varis", hareket: "kb-yakin", konusan: "behcet",
        metin: "Zehra Hanım, hoş geldiniz! Bu da küçük dedektifimiz. Karpuza gelseydiniz eylülü bekleyecektiniz, ama size daha iyisini göstereceğim: Sekiz yüz yıllık bir su odası. Şuradaki de su saatimiz, tepesinde bronz kuşu. Bugün kapıları herkese açıyoruz." },
      { img: "s14_varis", hareket: "kb-varis-gul", konusan: "gul",
        metin: "Bu kuşu üç aydır her sabah fırçalıyorum. Bugün gözüme bir... tombul göründü. Kuş kilo alır mı? Neyse, heyecandandır." },
      { img: "s14_varis", hareket: "kb-varis-haluk", konusan: "haluk",
        metin: "Her şey yerli yerinde Müdür Bey. Saati de kapıyı da ben onardım, benden iyi bilen yok. Kapının çarklarını söküp sandığa koydum, kimse kurcalamasın." },
      { img: "s14_varis", hareket: "kb-yakin", konusan: "hande", tel: true,
        metin: "Tahsin Başkomiser de açılıştaymış, selamımı söyle. Kurallar bildiğin gibi Ayşe Sümeyra: Teyzenin yanından ayrılma, sekinin kenarına yaklaşma, döner bir şeye parmak uzatma. Dokunma, göster." },
      { img: "e14_yuva", hareket: "kb-sag",
        metin: "10.45. Mühendis Zerrin Hanım son denetimi yapacak; teyzenle sen de yanındasınız. Duvar boyunca yüksek, kupkuru bir taş seki uzanıyor. Beş dakika sonra Behçet Bey dışarıdan sesleniyor: “Suyu veriyorum, seyredin!”" },
      { img: "s14_ic", hareket: "kb-sag",
        metin: "Su, zemini ışıl ışıl kaplıyor. Güzel... Ama gitmesi gereken yere gitmiyor, birikiyor. Birkaç dakika sonra suyun üstündeki tahta top yükseliyor, kapıyı yukarıda tutan pimi çekiyor. Arkanızdaki taş kapı ağır ağır iniyor ve yerine oturuyor: GÜM." },
      { img: "s14_ic", hareket: "kb-ic-zehra", konusan: "zehra",
        metin: "Kimsenin saçının teli ıslanmadı, telsizimiz çalışıyor, tepede kocaman bir hava bacası var. Dışarıda bütün Diyarbakır bizi bekliyor. O zaman acele etmeden bakalım: Bu kapı nasıl açılır?" },
      { img: "s14_ic", hareket: "kb-ic-ayse", konusan: "ayse",
        metin: "Zerrin Hanım, sandıkta altı çark var. Duvarda da üç mil, bir kol. Bir de çentikler. Bu odayı yapan usta bize bir şey söylüyor bence!" },
      { baslik: true, metin: "Dedektif Ayşe Sümeyra Enç · Vaka Dosyası 14" }
    ],
    gorev1: [
      { img: "s14_kapi", hareket: "kb-yakin", konusan: "zerrin",
        metin: "On... on bir... on iki! Tık! Gördün mü? Dört yetişkinin kaldıramayacağı taşı tek kolumla kaldırdım. Kolum değil de çarklar kaldırdı. Dizilişi sen buldun, ben yalnız çevirdim." },
      { img: "s14_kapi", hareket: "kb-kapi-disari", konusan: "behcet",
        metin: "Saat 11.14! Suyun sekiye yirmi dört santimi kalmıştı. Ohh... Şimdi o sandalyeye gerçekten oturuyorum." },
      { img: "s14_telsiz", hareket: "kb-telsiz-zana",
        metin: "Su niye birikti? Gider kapağı kapalıymış da ondan. O kapağın bakımı Zana'da. Bütün gözler Zana'ya dönüyor. Zana çizmelerine bakıyor." },
      { img: "s14_kus", hareket: "kb-kus-gul", konusan: "gul",
        metin: "Bir de... Söylemem lazım. Sabah geldiğimde su saati durmuştu. Ben bozdum sandım, sustum. Kuşun kuyruğu da yuvasına girmiyor. Dün giriyordu." },
      { img: "s14_kus", hareket: "kb-yakin", konusan: "tahsin",
        metin: "Bir odada kapanan kapak, öbür odada duran saat, bir de kilo alan kuş. Aynı geceye üç tuhaflık fazla. Kapıdan kimse ayrılmasın demiyorum, ama çıkan bana haber versin. Kuşu bir tartalım, saate de sen bak küçük hanım." }
    ],
    gorev2: [
      { img: "s14_kus", hareket: "kb-yakin", konusan: "ayse",
        metin: "Saat 21.30'da durmuş. Yani asıl kuş o anda yerinden kalkmış. Sonra yerine şişman bir çinko kuş konmuş! O sırada içeride bir tek Haluk Bey varmış. Hem telsizde “gider kapağı kapalı” diyen de oydu. Kimse bilmiyorken o nereden biliyordu?" },
      { img: "e14_dolap", hareket: "kb-yakin", konusan: "zana",
        metin: "Ben de doğruyu söyleyeyim. Bu sabah kapağa bakmadım, çizelgeye “açık” yazdım. Gece kızım dünyaya geldi, sabaha kadar hastanedeydim. Kendi kendime “Dün açıktı, bugün de açıktır” dedim." },
      { img: "e14_dolap", hareket: "kb-sag", konusan: "zerrin",
        metin: "Çizelgeye baktığını değil, gördüğünü yazacaksın Zana. Kapağı kim kapattı, onu ayrıca bulacağız. Hem... gözün aydın! İnsan bunu en önce söyler!" },
      { img: "e14_kulube", hareket: "kb-yakin", konusan: "tahsin",
        metin: "Haluk Bey nerede? ...Kapıda 12.32 yazıyor. “Vida alıp geleceğim” demiş, çıkmış. Çantası bomboşmuş. Demek kuş bu kapıdan çıkmadı. Peki nereden çıktı?" },
      { img: "e14_gider", hareket: "kb-sag",
        metin: "12.35. Pompa suyu çekti, odanın zemini göründü. İtfaiyeci Hacer Hanım anahtarı eline alıyor: “Şu kapağı söküyorum, kalan su da gitsin.” Sen birden bağırıyorsun: “Durun! Daha sökmeyin!”" }
    ],
    final: [
      { img: "e14_havuz", hareket: "kb-yakin",
        metin: "12.50. Bahçe daha açılmadı, ama bekçi polise kapıyı aralıyor. Başkomiser Tahsin demir halkayı çekiyor. Kapağın altında taş bir basamak, basamakta tahta bir kutu. Kutunun içinde sekiz yüz yaşında bir kuş." },
      { img: "e14_havuz", hareket: "kb-sag", konusan: "tahsin", tel: true,
        metin: "Kuş bizde, sapasağlam! Behçet Bey, şişman kuşu niye yanıma aldığımı sormuştunuz ya... Şimdi onu kutuya koyuyorum. Kutu boş kalmasın, ayıp olur." },
      { img: "s14_bahce", hareket: "kb-yakin",
        metin: "13.00. Bahçe kapısı açılıyor. İlk ziyaretçi Haluk Bey. Sen teyzenle ta öbür uçta, şemsiyenin altındasın. Haluk Bey kapağı kaldırıyor, kutuyu açıyor. Kalakalıyor." },
      { img: "s14_bahce", hareket: "kb-bahce-tahsin", konusan: "tahsin",
        metin: "Kolay gelsin Haluk Bey. Tam 1.760 gram. Kendi kuşunuzu tanıdınız mı? Öbürünü sahibine götürdük. Buyurun, gerisini emniyette konuşuruz." },
      { img: "s14_bahce", hareket: "kb-bahce-haluk", konusan: "haluk",
        metin: "On üç ay uğraştım, panoda adım bile yoktu. “Kuşu satar, hakkımı alırım” dedim. Hakkım değilmiş. Kapağı, su kuşu götürmesin diye kapattım. Denemede içeri su verileceği o telaşta aklımdan çıkmış. Kimsenin içeride kalmasını istemezdim." },
      { img: "s14_varis", hareket: "kb-yakin", konusan: "zerrin",
        metin: "Cezerî tam tersini yapmış: Kendisinden sonra gelen de yapabilsin diye yazmış. Kapının dizilişini de bugün duvara asıyoruz. Kimse bir daha bir kişinin aklına mahkûm kalmasın." },
      { img: "s14_varis", hareket: "kb-varis-zana", konusan: "behcet",
        metin: "Zana, sana hiç sormadan senden şüphelendim. Hakkını helâl et. Bir de... diziliş kâğıdı kasada değildi, kitabımın arasındaydı. Ayraç yapmışım. Bunu gazeteye yazmasak olur mu?" },
      { img: "s14_kutu", hareket: "kb-yakin", konusan: "vehbi",
        metin: "Akşam oldu, dükkândayız. Raftaki şu eski kutu dedemden kalma. Çocukken İstanbul'da okumuş, hocası vermiş. Kolu döner, bir şey olmaz; biz bozuk bilirdik. Sen çarktan anlarsın kızım. Bir çevir bakalım." },
      { img: "s14_kutu", hareket: "kb-kutu-ayse", konusan: "ayse",
        metin: "Dokuz... on... on bir... Kimse buraya kadar çevirmemiş ki! On iki. TIK." },
      { img: "e14_yaprak_harf", hareket: "kb-yakin", konusan: "zehra",
        metin: "Büyük dedem Müderris Ârif Efendi'nin yazısı! İlim Defteri'nin dokuzuncu yaprağı. Köşesinde bir E. Geriye bir tek yaprak kaldı Ayşe'ciğim. Defterin kapağı da bizim müzede, camın arkasında onu bekliyor." },
      { img: "s14_kutu", hareket: "kb-kutu-zana", konusan: "zana",
        metin: "Kızımın adını koyduk: Dicle. Telefonda fotoğrafı var, bakın bakın, durmadan gülüyor. ...Tamam, gülmüyor, esniyor. Ama çok güzel esniyor." }
    ]
  },

  /* ---------- YERLER ---------- */
  yerler: [
    { id: "seki", ad: "Taş Sekinin Üstü", img: "s14_ic", asama: 1,
      metin: "Duvara oyulmuş yüksek bir seki, genişçe bir balkon gibi. Üstü kuru, su epey aşağıda. Duvarda eski bir su cetveli var. Zehra Teyze sandığın birine oturmuş, telsizi dizine koymuş. Termosunda çay bile var.",
      deliller: ["su_cetveli", "telsiz"] },
    { id: "yuva", ad: "Kol ve Üç Mil", img: "e14_yuva", asama: 1,
      metin: "Duvarın içinde bir kol, yanında üç mil; yani çarkların takıldığı kalın çubuklar. Çarkları sökülmüş. En sağdaki milden taş kapıya bir zincir çıkıyor. Zerrin Hanım kolun yanına geçiyor: “Sen söyle, ben takayım. Senin parmakların çarktan uzak dursun.”",
      deliller: ["carklar", "centikler"] },
    { id: "sandik", ad: "Çark Sandığı", img: "e14_sandik", asama: 1,
      metin: "Çuval bezi serili sağlam bir sandık. İçinde boy boy altı bronz çark, kapağının içine iğnelenmiş yağ lekeli bir kâğıt.",
      deliller: ["cark_listesi", "usta_notu"] },
    { id: "baca", ad: "Bacanın Altı", img: "e14_baca", asama: 1,
      metin: "Tepeden gün ışığı ve ılık bir yağmur kokusu geliyor. Yukarıdan bir ses: “Merhaba aşağıdakiler! Ben Hacer, itfaiyeden. Çay ister misiniz, sarkıtayım?” Bacanın dibinde bir de tanıtım panosu duruyor; açılışta duvara asılacakmış.",
      deliller: ["baca_plan", "tanitim"] },

    { id: "saat", ad: "Su Saatinin Başı", img: "e14_saat", asama: 2,
      metin: "Kapının önündeki büyük salon. Su saatinin kabında su kıpırtısız duruyor. Tahsin Başkomiser: “Dün geceden beri kabın suyuna kimse dokunmamış. Bu su bize bir saat söylüyor, ama hangi saat?” Az ötedeki masada terazi, bir de ağzına kadar dolu cam kap var. Tepedeki kuş hepinize tombul tombul bakıyor.",
      deliller: ["su_saati", "saat_kagidi", "kus_olcu"] },
    { id: "kulube", ad: "İçkale'nin Kapısı", img: "e14_kulube", asama: 2,
      metin: "Küçük bir bekçi kulübesi. Bütün çantalar gri cihazdan geçiyor. Bekçi defteri iki eliyle uzatıyor: “Giren çıkan burada. Bu kapıdan başka kapı da yok. Bir kedi giriyor yazmadığım, o da kadrolu.”",
      deliller: ["kapi_defteri"] },
    { id: "dolap", ad: "Zana'nın Dolabı", img: "e14_dolap", asama: 2,
      metin: "İşçi odasında gri dolaplar. Zana'nınki açık; askıda iş ceketi, rafta bir demet papatya, yanında avuç içine sığacak bir çift beyaz patik. Duvarda bir kontrol çizelgesi asılı.",
      deliller: ["cizelge", "zana_mesaj"] },
    { id: "ofis", ad: "Behçet Bey'in Odası", img: "e14_ofis", asama: 2,
      metin: "Masa kitap, sandalye kitap, yer kitap. Behçet Bey kasayı üçüncü kere açıp kapatıyor. “Buradaydı” diyor. “Yani buralardaydı.”",
      deliller: ["ayrac"] },
    { id: "carsi", ad: "Vehbi Usta'nın Dükkânı", img: "e14_atolye", asama: 2,
      metin: "Çarşı İçkale'ye beş dakika. İçeride çekiç sesi, tavanda bakır tepsiler. Vehbi Usta kapıdan girenlere çay söylüyor, çıkanlara da. Rafta, kenarında minicik bir kol olan eski bir kutu duruyor.",
      deliller: ["siparis", "kalip"] },

    { id: "gider", ad: "Gider Kapağının Başı", img: "e14_gider", asama: 3,
      metin: "Hacer Hanım elinde anahtarla bekliyor. Siz sekinin üstündesiniz, fener onda. Işığın ucunda yuvarlak bir kapak, köşede lastik tekerlekli küçük bir robot var. Robot su geçirmezmiş; sabah herkes onu olağan bir alet sanmış.",
      deliller: ["kapak_foto", "robot"] },
    { id: "salon", ad: "Haritanın Başı", img: "s14_telsiz", asama: 3,
      metin: "Tahsin Başkomiser haritayı masaya yaymış. “Şehirde bir Haluk arıyorum” diyor, “ama kuşu bulursam Haluk kendi gelir.” Su odasından çıkan su yolu, surların altından Dicle'ye kadar iniyor. Yolun üstünde üç kapak, ucunda da Dicle'ye açılan ağız var.",
      deliller: ["su_yolu", "bahce_levha", "hacer_sohbet"] }
  ],

  /* ---------- İFADELER ---------- */
  ifadeler: [
    { kisi: "zehra", asama: 1, baslik: "Zehra Teyze anlatıyor",
      soru: [
        ["Cezerî kimdi?", "Cezerî (rahmetullahi aleyh) sekiz yüz yıl önce burada, Diyarbakır'da, Artuklu sarayının hizmetindeydi. Yirmi beş yıl. Su saatleri, su yükselten düzenler, büyük bir saray kapısı... Hatta şifreli kilit!"],
        ["Bu kapıyı o mu yapmış?", "Bilmiyoruz. Kitabında böyle bir oda yok. Halk “Cezerî'nin Kapısı” demiş, öyle kalmış. Bilmediğimize “bilmiyoruz” deriz."],
        ["Peki onu niye bu kadar seviyorsun?", "Yaptığını saklamamış. Elli bölümlük bir kitaba yazmış, çizmiş. Sonradan gelen biri okuyup yapabilsin diye. Yapmışlar da: Saatlerinden birini 1976'da onun anlattığı gibi yeniden kurdular."],
        ["Korkuyor musun?", "Yok. Hacer Hanım merdiveni hazırlıyor, kapı açılmasa da çıkarız. Ama o güzelim kapıyı kestirmek istemem. Hem çayım soğuyor."]
      ] },
    { kisi: "zerrin", asama: 1, baslik: "Zerrin Hanım anlatıyor",
      soru: [
        ["Kapıyı elle kaldıramaz mıyız?", "Dört kişi asılsak bir parmak oynamaz. Eskiler bunun için çarkı bulmuş. Hangi çark hangisini çevirecek, bütün iş orada."],
        ["Dizilişi siz biliyor musunuz?", "Hayır. Haluk Bey'e üç kere sordum, “O benim işim” dedi. Bir kâğıda yazıp Behçet Bey'e vermiş, o kadar. Ben de bugün onu denetleyecektim."],
        ["Yanlış çark takarsak ne olur?", "Bir şey olmaz, kol ya boşa döner ya ağır gelir. Ben yavaş çeviririm. Önce zinciri çıkarıp boşta denersin; kapı kımıldamaz, sen de rahat rahat sayarsın."],
        ["Su niye yükseliyor?", "Yağmurdan kanal kabarmış, su bol geliyor. Normalde zemindeki giderden çekip gitmesi lazımdı. Gitmiyor. Birileri bize sonra bunu anlatacak."]
      ] },
    { kisi: "haluk", asama: 2, baslik: "İfade tutanağı",
      soru: [
        ["Cuma akşamı ne yaptınız?", "Dokuza çeyrek kala girdim, saate son bir yağ sürdüm. Çıkarken saat tıkır tıkır damlıyordu. Bozulduysa gece kendi bozulmuştur."],
        ["Diziliş kâğıdı neden tek nüsha?", "Herkes bilirse ben niye varım? On üç ayımı verdim o kapıya. Tanıtım panosuna adımı bile yazmadılar."],
        ["Robotu en son ne zaman kullandınız?", "Perşembe. Ondan beri köşede duruyor."],
        ["Su hâlâ odada. Ne yapalım?", "Pompayla çekin. Gider kapağını sakın açmayın! Yani... eski taşlar, birden boşalınca yerinden oynar. Pompayla, pompayla."]
      ] },
    { kisi: "behcet", asama: 2, baslik: "İfade tutanağı",
      soru: [
        ["Cuma akşamı neredeydiniz?", "Salonda konuşmamı ezberledim. Vehbi Usta ikram tepsilerini bırakmaya gelmişti, onu dinleyici yaptım; yarım saatte kaçtı. “Sayın misafirler”den sonrası gelmedi. Dokuza beş kala pes ettim, çıktım."],
        ["Kuşu bu sabah kontrol ettiniz mi?", "Elbette! Sekiz buçukta tarttım: 1.760 gram. Müzenin kaydında ne yazıyorsa o. Gönül rahatlığıyla yerine koydum."],
        ["Diziliş kâğıdı nerede?", "Kasada. Yani kasada olması lazım. Bakın, ben bir müze müdürüyüm, sekiz yüz yıllık eşyayı kaybetmem. Bir haftalık kâğıdı... bazen."]
      ] },
    { kisi: "zana", asama: 2, baslik: "İfade tutanağı",
      soru: [
        ["Gider kapağına en son ne zaman baktınız?", "Bu sabah yedi buçukta. Açıktı. Çizelgeye de yazdım."],
        ["Emin misiniz?", "...Açıktı işte. Dün akşam beş buçukta açıktı, onu gözümle gördüm."],
        ["Kapağı kapatmak kolay mı?", "Kapağın kendisi hafif, ama üç vida ister. Bende o vidadan yok. Atölyede var."],
        ["Vehbi Usta'nın kolisini siz mi taşıdınız?", "Evet, 17 Mart'ta. Atölyeye bıraktım, açmadım. Kolileri hep Haluk Bey açar."]
      ] },
    { kisi: "gul", asama: 2, baslik: "İfade tutanağı",
      soru: [
        ["Su saatini her akşam siz mi başlatırsınız?", "Evet. Altıda kabı boşaltırım, damla yeniden başlar. Dün de tam altıda yaptım, on dakika sonra çıktım."],
        ["Saatin durduğunu kime söylediniz?", "Kimseye. Sabah sekizde gördüm. Ben bozdum sandım, bütün açılış boyunca dilimi ısırdım. Rehber dilini ısırınca çok acıyor."],
        ["Kuşta ne gördünüz?", "Fırçam kanadının altına rahat girerdi, bugün girmedi. Kuyruğu da yuvasına sığmıyor. Aynı kuş, ama sanki bir beden büyük."]
      ] },
    { kisi: "vehbi", asama: 2, baslik: "İfade tutanağı",
      soru: [
        ["Çarkları siz mi döktünüz?", "Altısını da. Dördü iş görecek, ikisi fazladan. Haluk Bey “Hangisi lazım, sana ne” dedi. Usta ustaya öyle demez."],
        ["Bir de kuş dökmüşsünüz.", "Döktüm ya! Telefonla istediler, müzedenmiş. Hediyelik sandım. Ölçüsünü yolladılar, “Çinkodan olsun ama tam 1.760 gram gelsin” dediler."],
        ["Bunda zor olan neydi?", "Çinko, bronzdan hafiftir kızım. Aynı boyda dökersen terazide eksik gelir. Ağırlığı tutturayım diye her yanını kalınlaştırdım. Biraz pehlivan oldu garibim."],
        ["Telefondakinin sesini tanıdınız mı?", "Çekiç sesinden adamı mı tanıyacağım? Kimin aradığını sormadım. Keşke sorsaydım. Bunu size söylemeye de utandım."]
      ] }
  ],

  /* ---------- DELİLLER ---------- */
  deliller: {
    /* seki */
    su_cetveli: { ad: "Duvardaki su cetveli", tur: "kayit", ikon: "📏",
      baslik: "SU NE KADAR YÜKSELDİ?",
      alt: "Zerrin Hanım duvardaki eski cetvelden okudu, sen yazdın.",
      sutun: ["Saat", "Suyun yüksekliği", "Ne oldu?"],
      satir: [["10.50", "0 cm", "Su gelmeye başladı, zemin kuruydu"], ["10.55", "20 cm", "Tahta top pimi çekti, kapı indi"], ["—", "120 cm", "Sekinin üstü tam bu hizada"]],
      dip: "Zerrin Hanım: “Kanaldan gelen su değişmiyor. Yani hep aynı hızla yükselir.”" },
    telsiz: { ad: "Telsiz konuşması, 10.57", tur: "sohbet", ikon: "📻", img: "s14_telsiz",
      satirlar: [
        ["behcet", "Zehra Hanım! İyi misiniz? Bir “iyiyiz” deyin, ben de şu sandalyeye oturayım."],
        ["zehra", "İyiyiz Behçet Bey. Üçümüz de kupkuru, sekinin üstündeyiz. Oturabilirsiniz."],
        ["ayse", "Suyu kapatabilir misiniz?"],
        ["behcet", "Kapatamıyoruz! Yağmurdan kanal kabardı, önündeki tahta sıkıştı. İtfaiye geldi, uğraşıyor."],
        ["haluk", "Gider kapağı kapalı, su ondan birikiyor. Siz kapıyla uğraşmayın, bacadan ip merdiven indirsinler."],
        ["zana", "Kapak açıktı ama... Bu sabah baktım. Açıktı."],
        ["ayse", "Kapının çarkları burada, sandıkta. Hangisi nereye takılıyor?"],
        ["haluk", "Telsizden anlatılmaz o. Yanlış takarsınız. Bekleyin."],
        ["behcet", "Dizilişin kâğıdı bende, kasada! Bir saniye... Kasadaydı... Siz bir beş dakika oyalanın."]
      ] },

    /* yuva */
    carklar: { ad: "Çarklar ve taş kapı", tur: "v14_carklar", ikon: "⚙️",
      ust: "Çarkı seç, milini göster; Zerrin Hanım takıyor. Önce zincir boştayken çevirt, turları say. Sonra zinciri kapıya taktır.",
      carklar: [12, 12, 16, 24, 36, 48], gerek: 12,
      not: "Kapı açıldı! Kol tam on iki tur döndü, kapı mili tek bir tur. Küçük çark büyüğü çevirmiş, onun milindeki küçük de daha büyüğünü. Zerrin Hanım her adımda daha az zorlanmış." },
    centikler: { ad: "Taştaki çentikler", tur: "eser", ikon: "🪨", img: "e14_yuva",
      satir: [["Kolun başında", "Daire biçiminde on iki çentik"], ["Kapı milinin üstünde", "Tek bir çentik"], ["Orta milin yatağı", "Sabit değil; takılan çarklara göre yeri değişiyor"], ["Zincir", "Kapı milinden taş kapıya çıkıyor"]],
      not: "Zerrin Hanım: “Usta buraya yazı yazmamış, saymış. Kolun başında kaç, kapının başında kaç... Sence neyi sayıyordu?”" },

    /* sandık */
    cark_listesi: { ad: "Sandıktaki çarklar", tur: "kayit", ikon: "🧰",
      baslik: "ALTI ÇARK",
      alt: "Dişlerini tek tek saydın. Zerrin Hanım da saydı, aynısını buldu.",
      sutun: ["Çark", "Diş sayısı", "Kaç tane?"],
      satir: [["En küçükler", "12", "2"], ["Küçük", "16", "1"], ["Orta", "24", "1"], ["Büyük", "36", "1"], ["En büyük", "48", "1"]],
      dip: "Duvarda dört çarklık yer var: kol milinde bir, orta milde iki, kapı milinde bir. Demek ikisi fazla." },
    usta_notu: { ad: "Sandığın kapağındaki kâğıt", tur: "el", ikon: "📝",
      baslik: "Çarkları takacak olana",
      satirlar: ["Diş dişe değecek. Arada boşluk kalırsa kol boşa döner.", "Orta mile iki çark takılır, ikisi birlikte döner.", "Zorlama. Kol ağır geliyorsa dur, dizilişe bir daha bak.", "Sayarak çevir, sabırla çevir.", "Bakırcı Vehbi"] },

    /* baca */
    baca_plan: { ad: "Hacer Hanım'ın planı", tur: "belge", ikon: "🪜",
      baslik: "KAPI AÇILMAZSA",
      satir: [["Hava", "Bacadan geliyor, bol bol"], ["Baca ağzındaki demir", "Sökülüyor, on dört cıvatası var"], ["İp merdiven", "11.16'da hazır. Su sekiye varmadan üçünüz de yukarıdasınız"], ["Asıl dert", "Kapı kapalı kalırsa kolla çarklar su altında kalır, sekiz yüz yıllık taşı kesmek gerekir"]] },
    tanitim: { ad: "Tanıtım panosu", tur: "pano", ikon: "🪧",
      baslik: "CEZERÎ'NİN İZİNDE",
      metin: "Cezerî sekiz yüz yıl önce Diyarbakır'da yaşadı, Artuklu sarayının hizmetinde yirmi beş yıl çalıştı. Su saatlerini, su yükselten düzenleri, büyük bir saray kapısını kitabında çizimleriyle anlattı. Bu odanın ustasını ise bilmiyoruz; kapının “Cezerî'nin Kapısı” diye anılması halkın yakıştırmasıdır.",
      not: "Oyun notu: Diyarbakır İçkale, Cezerî ve kitabı gerçektir. Bu su odası, taş kapı, su saati ve bronz kuş ise bu hikâye için kuruldu." },

    /* su saati */
    su_saati: { ad: "Duran su saati", tur: "v14_susaati", ikon: "💧",
      ust: "Cuma 18.00'de kap bomboştu, su damlamaya başladı. Sonra bir an geldi, damla kesildi. Hangi saatte?",
      cm: 42, hiz: 0.2, sureler: [5, 10, 15, 20, 30],
      not: "Su saati cuma akşamı 21.30'da durmuş: 42 santim su, üç buçuk saatte birikmiş." },
    saat_kagidi: { ad: "Su saatinin bakım kâğıdı", tur: "belge", ikon: "📋",
      baslik: "SU SAATİ · BAKIM",
      satir: [["Her akşam 18.00", "Kap boşaltılır, saat yeniden başlar"], ["Damla", "Üst depodaki suda yüzen bir top musluğu ayarlar; su hep aynı hızla damlar"], ["Kuş", "Musluğun çubuğuna oturur. Kuş yerinden kalkarsa musluk kapanır, su o anda kesilir"], ["24 Mart 11.40 · Zerrin", "Üst depo dolu, musluk tıkalı değil. Damlayı kesen tek şey kuşun kalkması."], ["24 Mart 08.00 · Gül", "Saat durmuş. Dokunmadım."], ["24 Mart 11.40 · Zerrin", "Kuşun kuyruğu yuvasına kalın geliyor. Çubuğa basamıyor. Bu kuşla musluk açılmaz."]] },
    kus_olcu: { ad: "Kuşun ölçüleri", tur: "kayit", ikon: "🐦",
      baslik: "BRONZ KUŞ · ÜÇ ÖLÇÜ",
      alt: "Taşan su: Kuş, ağzına kadar dolu kaba bırakılıp bütünüyle batınca dökülen su.",
      sutun: ["Ne zaman?", "Ağırlığı", "Taşan su"],
      satir: [["5 Şubat, laboratuvar", "1.760 g", "200 mL"], ["24 Mart 08.30, Behçet Bey", "1.760 g", "ölçülmedi"], ["24 Mart 11.50, hep birlikte", "1.760 g", "250 mL"]],
      dip: "Behçet Bey: “Ama ağırlığı tuttu! Tuttu işte!” Zerrin Hanım cevap vermiyor, dökülen suya bakıyor." },

    /* kulübe */
    kapi_defteri: { ad: "Kapının defteri", tur: "kayit", ikon: "📓",
      baslik: "GİREN ÇIKAN · 23 MART CUMA",
      alt: "Saat 17.00'den sonra içeride bulunanlar.",
      sutun: ["Kim", "Girdi", "Çıktı", "Çanta"],
      satir: [["Zana Aktaş", "08.00", "20.20", "Temiz"], ["Gül Özmen", "09.00", "18.10", "Temiz"], ["Behçet Karakoç", "18.40", "20.55", "Temiz"], ["Vehbi Kazancı", "19.05", "19.35", "Temiz"], ["Haluk Peker", "20.45", "22.40", "Temiz"]],
      dip: "Cumartesi sabahı ilk girenler: Gül Özmen 07.55, Behçet Karakoç 08.15, Zana Aktaş 08.50, Haluk Peker 09.30. Cumartesi çıkışta da bütün çantalara bakılıyor. Kuşa benzer bir şey geçmedi." },

    /* dolap */
    cizelge: { ad: "Gider kapağı çizelgesi", tur: "kayit", ikon: "✅",
      baslik: "GİDER KAPAĞI · KONTROL",
      alt: "Kapak hep açık durur. Kapanırsa su odadan çıkamaz.",
      sutun: ["Gün ve saat", "Kapak", "Bakan"],
      satir: [["22 Mart 17.30", "Açık", "Zana"], ["23 Mart 08.10", "Açık", "Zana"], ["23 Mart 17.30", "Açık", "Zana"], ["24 Mart 07.30", "Açık", "Zana"]] },
    zana_mesaj: { ad: "Zana'nın telefonu", tur: "mesaj", ikon: "📱", kisi: "Ablam", sahip: "Zana",
      mesajlar: [
        { kim: "o", saat: "Cuma 20.10", metin: "Zana koş, hastaneye gidiyoruz! Vakit geldi!" },
        { kim: "ben", saat: "Cuma 20.12", metin: "Geliyorum!!" },
        { kim: "o", saat: "Cumartesi 01.44", metin: "Gözün aydın! Üç kilo iki yüz gram bir kızın var. Annesi de kendisi de çok iyi." },
        { kim: "ben", saat: "Cumartesi 08.20", metin: "Abla ben hâlâ hastanenin kapısındayım. Açılış var, gitmem lazım ama ayağım gitmiyor." },
        { kim: "o", saat: "Cumartesi 08.21", metin: "Git, işine bak. Ama önce çık, kızının yüzüne bir daha bak." }
      ] },

    /* ofis */
    ayrac: { ad: "Kitabın arasındaki kâğıt", tur: "foto", ikon: "🔖", img: "e14_ofis",
      bilgi: "Behçet Bey'in odası · 24 Mart 11.35",
      not: "Kasada olmayan kâğıt, masadaki kitabın arasında ayraç olmuş! Üstünde Haluk Bey'in yazısıyla iki satır: “12 ile 36, 12 ile 48.” Behçet Bey kulaklarına kadar kızarıyor. Senin bulduğunun aynısı." },

    /* çarşı */
    siparis: { ad: "Vehbi Usta'nın sipariş defteri", tur: "kayit", ikon: "📒",
      baslik: "SİPARİŞLER · 2029",
      sutun: ["Sipariş günü", "Ne istendi?", "Kim istedi?", "Teslim"],
      satir: [["20 Şubat", "6 bronz çark", "Haluk Peker, müze", "17 Mart"], ["26 Şubat", "1 çinko kuş, tam 1.760 gram; bronz rengine boyanacak", "Telefonla: “Müzeden arıyorum, adıma gerek yok”", "17 Mart, çarkların kolisinde"], ["10 Mart", "40 bakır tabak", "Köşedeki lokanta", "21 Mart"]],
      dip: "Kenarda: “Koliyi Zana aldı, müzedeki atölyeye bırakacak.”" },
    kalip: { ad: "Tezgâhtaki kalıp", tur: "foto", ikon: "🧱", img: "e14_kalip",
      bilgi: "Vehbi Usta'nın dükkânı · 24 Mart 12.05",
      not: "Kuşun kalıbı hâlâ tezgâhta. Yanında çinko parçaları ve bronz rengi boya var. Vehbi Usta: “Ben bunu vitrine koyarlar sanmıştım. Öbürünün yerine değil.”" },

    /* gider */
    kapak_foto: { ad: "Gider kapağı", tur: "foto", ikon: "🔩", img: "e14_gider",
      bilgi: "Su odasının zemini · 24 Mart 12.35",
      not: "Kapak üç yeni vidayla sıkı sıkı kapatılmış. Köşede su yolu robotu duruyor; arkasındaki küçük kızak bomboş, kancası açık." },
    robot: { ad: "Robotun hafızası", tur: "belge", ikon: "🤖",
      baslik: "SU YOLU ROBOTU · SON YOLCULUK",
      satir: [["Ne işe yarar?", "Su yolunun içinde gider, kamerasıyla bakar, arkasında küçük bir kızak çeker"], ["Tekeri", "Bir tur dönünce 50 santim yol alır"], ["Yola çıkış", "23 Mart Cuma 21.40, gider kapağından"], ["Kızaktaki yük", "Tahta kutu. İçindekiyle 2.260 gram; kutunun boşu 500 gram"], ["Gidiş", "Teker 1.200 tur döndü"], ["Vardığı yerde", "Kızaktaki tahta kutu bırakıldı"], ["Dönüş", "Teker yine 1.200 tur döndü"], ["Bitiş", "22.20, gider kapağı"]] },

    /* harita */
    su_yolu: { ad: "Su yolunun haritası", tur: "kayit", ikon: "🗺️",
      baslik: "SU YOLU VE KAPAKLARI",
      alt: "Su, odadaki gider kapağından çıkar, yokuş aşağı Dicle'ye iner.",
      sutun: ["Nereden nereye?", "Arası", "Vardığın kapak nasıl?"],
      satir: [["Gider → Dut Ağacı Kapağı", "180 m", "İçkale'nin içinde, mühürlü"], ["Dut Ağacı → Eski Çeşme Kapağı", "220 m", "Üstünden yol geçmiş, asfaltın altında"], ["Eski Çeşme → Havuz Kapağı", "200 m", "Surun dibindeki bahçede, demir halkalı"], ["Havuz → Dicle Ağzı", "600 m", "Kalın demir parmaklık; nehir kabarık"]] },
    bahce_levha: { ad: "Bahçenin levhası", tur: "duyuru", ikon: "🌳",
      satirlar: ["HAVUZLU BAHÇE", "HAFTA İÇİ 09.00 – 18.00", "CUMARTESİ 13.00 – 18.00", "PAZAR KAPALI"],
      notDuyuru: "Surun dibinde, İçkale'nin dışında küçük bir bahçe. Tahsin Başkomiser bekçisini aradı: “Cuma altıda kilitledim, daha açmadım. Gece on bire doğru bir bey geldi, ‘Beş dakika bakacağım’ dedi; ona da açmadım. Kapı saat birde açılır.”" },
    hacer_sohbet: { ad: "Hacer Hanım'la konuşma", tur: "sohbet", ikon: "💬", img: "e14_gider",
      satirlar: [
        ["hacer", "Kapağı söksem oda iki dakikada boşalırdı. Haluk Bey bırakmadı. Üç kere “Pompayla çekin” dedi."],
        ["ayse", "Kapak açılınca su nereye gider?"],
        ["hacer", "Su yolundan aşağı, Dicle'ye doğru. Hem de hızlı gider. Yolda ne bulursa önüne katar."],
        ["tahsin", "Su yolunda ne bulabilir ki?"],
        ["ayse", "Robotun kızağı neden boş, Başkomiserim?"]
      ] }
  },

  /* ---------- GÖREVLER ---------- */
  gorevler: [
    { id: 1, ad: "On İki Çentik", soruBaslik: "Taş kapı nasıl açılır?",
      giris: "Taş kapı indi, su yükseliyor. Siz güvendesiniz, bacadan merdiven hazırlanıyor. Ama su sekiye varırsa kolla çarklar su altında kalacak, kapıyı kesecekler. Cetvele bak, çentikleri say. Sonra çarkları dene; Zerrin Hanım taksın, sen söyle.",
      sorular: [
        { s: "Su hep aynı hızla yükselirse saat kaçta sekinin üstüne varır?", olc: "oran",
          c: ["11.10'da", "11.15'te", "11.25'te", "11.20'de"], d: 3 },
        { s: "Hangi iki çark çifti taş kapıyı kaldırdı? (Hangi çiftin önce geldiği önemli değil.)", olc: "disli",
          c: ["12 ile 24 ve 12 ile 48", "12 ile 36 ve 12 ile 48", "12 ile 36 ve 16 ile 48", "16 ile 36 ve 12 ile 48"], d: 1 },
        { s: "Zerrin Hanım kolu sağa çevirince öbür miller hangi yöne döndü?", olc: "disli",
          c: ["Orta mil sola, kapı mili sağa", "Orta mil sağa, kapı mili sola", "İkisi de sağa", "İkisi de sola"], d: 0 },
        { s: "Zerrin Hanım o ağır taşı tek başına nasıl kaldırabildi?", olc: "disli",
          c: ["Kolu çok hızlı çevirdiği için", "Yükselen su kapıyı alttan ittiği için", "Az güçle ama çok tur çevirdiği için", "Kapı yukarı çıktıkça hafiflediği için"], d: 2 }
      ],
      ipuclari: [
        "Cetvelde iki saat var: Beş dakikada su ne kadar yükselmiş? Sonra çentiklere bak. Kolun başında on iki, kapı milinin başında bir. Çarkları boşta çevir; kapı mili bir turunu bitirince kol kaç tur atmış, kâğıda yazılıyor.",
        "Küçük bir çark büyük bir çarkı çevirince büyüğü daha yavaş döner. Sende iki çift var, yavaşlatma iki kere oluyor. Kola küçük bir çark tak, orta mile büyüğünü. Orta milin öbür çarkı yine küçük olsun. Kolu çevirirken millerdeki kırmızı noktaların yönüne de bak.",
        "120 santim, 20 santimin altı katı: 5 dakika × 6 = 30 dakika. Su 10.50'de başlamıştı, 11.20 eder. Çarklarda 36, 12'nin üç katı; 48, 12'nin dört katı; 3 × 4 = 12. Yan yana iki çark hep ters yöne döner, üçüncü mil yine ilk yöne gelir."
      ] },
    { id: 2, ad: "Duran Saat", soruBaslik: "Cuma gecesi burada ne oldu?",
      giris: "Kapı açıldı, sıra kapağı kapatanda. Su saati durmuş, kuş “kilo almış”, Zana'nın yüzü kıpkırmızı. Önce saati konuştur. Sonra kapının defterine, kuşun ölçülerine ve herkesin sakladığı küçük şeye bak.",
      sorular: [
        { s: "Kuşun ölçüleriyle sipariş defteri yan yana gelince ne anlaşılıyor?", olc: "yogunluk2",
          c: ["Ağırlığı hiç değişmemiş, demek ki aynı kuş", "Ağırlığı aynı ama daha iri: başka madenden", "Daha çok su taşırmış, demek ki ağırlaşmış", "Kap bu sefer daha büyükmüş, ölçü yanlış"], d: 1 },
        { s: "Su saati cuma akşamı saat kaçta durmuş?", olc: "oran",
          c: ["19.24'te", "20.30'da", "22.12'de", "21.30'da"], d: 3 },
        { s: "Zana aslında neyi saklıyordu?",
          c: ["Bu sabah kapağa bakmadan “açık” yazdığını", "Cuma akşamı kapağı kendisinin kapattığını", "Kolinin içinde bir kuş gördüğünü", "Vidaları atölyeden kendisinin aldığını"], d: 0 },
        { s: "Deliller kuşu değiştiren olarak en çok kimi gösteriyor?",
          c: ["Behçet Bey: O akşam içerideymiş, kâğıdı da kaybetmiş", "Gül Hanım: Saati o başlatmış, durduğunu da saklamış", "Haluk Bey: Saat durunca içeride yalnız o varmış", "Zana: Koliyi o taşımış, çizelgeyi de yanlış yazmış"], d: 2 }
      ],
      ipuclari: [
        "Deneme bardağına iki ayrı süre su damlat, büyük kabın çizgisini oku. Bakım kâğıdında kuşla musluğun arasındaki bağ yazıyor: Saat neden durur?",
        "Kuşun üç ölçüsünde bir sütun hiç değişmemiş, öbürü değişmiş. Kaş'taki nar çiçeği madalyonunu hatırla: Terazi “aynı” demişti, su başka söylemişti. Saatin durduğu anı bulunca kapı defterini satır satır dolaş: O dakikada kim daha çıkmamış, kim çoktan girmiş?",
        "On dakikada 2 santim; 42 santim, 21 tane on dakika eder: 210 dakika, yani üç buçuk saat. 18.00'e ekle: 21.30. Defterde o saatte içeride yalnız 20.45'te girip 22.40'ta çıkan var. Zana'nın 07.30'da baktığını yazdığı sabah, kapıdan girişi 08.50."
      ] },
    { id: 3, ad: "Suyun Gittiği Yer", soruBaslik: "Asıl kuş nerede?",
      giris: "Haluk Bey elini kolunu sallayarak çıktı; çantası boştu. Demek kuş İçkale'den kapıyla çıkmadı. Robotun hafızasını ve su yolunun haritasını yan yana koy. Tahsin Başkomiser senden tek bir kapak adı istiyor.",
      sorular: [
        { s: "Haluk Bey neden “Gider kapağını açmayın, suyu pompayla çekin” dedi?",
          c: ["Eski kapağın kırılmasından korktuğu için", "Zana'nın işini kolaylaştırmak istediği için", "Boşalan su, yoldaki kuşu sürüklemesin diye", "Pompa kapaktan daha çabuk boşalttığı için"], d: 2 },
        { s: "Robot, kızaktaki kutuyu gider kapağından kaç metre öteye bırakmış?", olc: "oran",
          c: ["1.200 metre", "600 metre", "300 metre", "2.400 metre"], d: 1 },
        { s: "Haritaya göre kuşu nerede aramalı?",
          c: ["Dut Ağacı Kapağı", "Eski Çeşme Kapağı", "Dicle Ağzı", "Havuz Kapağı"], d: 3 },
        { s: "Haluk Bey kuşu oradan neden cuma gecesi alıp gitmedi?",
          c: ["Bahçe kilitliydi, cumartesi birde açılıyor", "Robotun geri dönmesini sabaha kadar beklemesi gerekti", "Kuşun ağırlığını bir daha tartmak istiyordu", "Nehir kabardığı için bahçeyi su basmıştı"], d: 0 }
      ],
      ipuclari: [
        "Robotun tekeri de bir çark gibi: Bir turda ne kadar yol alıyor, kaç tur dönmüş? Yalnız gidişi say; dönüşte robot aynı yoldan geri geliyor.",
        "Haritada her satır bir kapaktan öbürüne kadar olan yolu yazıyor. Gider kapağından başlayıp aralıkları üst üste ekle. Sonra o kapağın nerede olduğuna, bahçenin de ne zaman açıldığına bak.",
        "1.200 tur × 50 santim = 60.000 santim, yani 600 metre. 180 + 220 + 200 = 600: Havuz Kapağı. Gider kapağı açılırsa odadaki su aynı yoldan iner, önüne çıkanı sürükler. Levhada cumartesi saati 13.00."
      ] }
  ],

  /* ---------- İLİM DEFTERİ YAPRAĞI ---------- */
  yaprak: {
    harf: "E", baslik: "Çarkın Sabrı", kim: "Cezerî (rahmetullahi aleyh)", img: "e14_yaprak_harf",
    metin: "Evlâdım, küçük çark on iki kere döner, büyük çark bir kere. Ne küçüğü boşa yoruluyor san, ne büyüğü tembel; ağır kapıyı ikisi beraber kaldırır. Cezerî (rahmetullahi aleyh) yedi yüz yılı aşkın zaman önce yaptığı makineleri bir kitaba yazdı, çizdi ki sonra gelen de yapabilsin. Bildiğini saklayan, kapıyı içeriden kilitler. Sen öğret. Bir de sabret: On birinci turda bırakma."
  },

  /* ---------- ZAMAN ÇİZELGESİ (son ekran) ---------- */
  zaman: [
    ["26 Şubat 2029", "Haluk Peker, adını vermeden Vehbi Usta'ya çinko bir kuş ısmarlar: tam 1.760 gram."],
    ["17 Mart", "Kuş, çarklarla aynı kolide müzeye gelir. Haluk Bey taş kapıyı kaldırır, çarkları söküp sandığa koyar."],
    ["23 Mart 17.30", "Zana gider kapağına bakar: açık."],
    ["18.00", "Gül Hanım su saatini yeniden başlatır."],
    ["20.20", "Zana hastaneye koşar."],
    ["21.30", "Haluk Bey bronz kuşu yerinden kaldırır. Musluk kapanır, su saati 42 santimde durur."],
    ["21.40", "Robot, kızağında bronz kuşla su yoluna girer; 600 metre ötede, Havuz Kapağı'nın altına bırakır."],
    ["22.30", "Haluk Bey, su kuşu sürüklemesin diye gider kapağını vidalar."],
    ["23.00'e doğru", "Haluk Bey bahçeye girmek ister, bekçi açmaz."],
    ["24 Mart 01.40", "Zana'nın kızı Dicle dünyaya gelir."],
    ["10.50", "Su odasına su verilir. Gidemez, birikir."],
    ["10.55", "Su 20 santime çıkınca taş kapı iner."],
    ["11.14", "Ayşe Sümeyra'nın dizdiği çarklar kapıyı kaldırır."],
    ["12.32", "Haluk Bey “vida almaya” çıkar."],
    ["12.50", "Bronz kuş Havuz Kapağı'nın altında bulunur; yerine çinko kuş konur."],
    ["13.00", "Haluk Bey kutuyu açar, kendi kuşuyla karşılaşır."],
    ["Akşam", "Eski kutunun kolu ilk defa on iki tur döner."],
    ["Not", "Cezerî, kitabı ve Diyarbakır İçkale gerçektir. Su odası, taş kapı, su saati ve kuş bu hikâye için kuruldu."]
  ]
};
