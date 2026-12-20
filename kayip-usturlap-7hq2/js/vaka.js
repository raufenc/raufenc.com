/* Kayıp Usturlap — vaka verisi
   Dedektif: Ayşe Sümeyra Enç (oyuncu "sen") */
(window.VAKALAR = window.VAKALAR || {})[1] = {
  no: 1,
  ad: "Kayıp Usturlap",
  adParca: ["Kayıp", "Usturlap"],
  dosyaNo: "2027/01",
  kapak: "s_kapak",
  hava: "yagmur",

  kisiler: {
    zehra:  { ad: "Zehra Aydın", rol: "Müze müdürü · teyzen", portre: "p_zehra" },
    kemal:  { ad: "Kemal Usta", rol: "Gece bekçisi, 63 yaşında", portre: "p_kemal" },
    burak:  { ad: "Burak Demir", rol: "Stajyer restoratör, 24 yaşında", portre: "p_burak" },
    nevzat: { ad: "Nevzat Karaca", rol: "Koleksiyoner · usturlabın sahibi", portre: "p_nevzat" },
    selin:  { ad: "Selin Arslan", rol: "Serbest fotoğrafçı · katalog çekimleri", portre: "p_selin" },
    hande:  { ad: "Komiser Hande Yılmaz", rol: "Üsküdar Emniyeti", portre: "p_hande" },
    ayse:   { ad: "Ayşe Sümeyra", rol: "Dedektif", portre: "p_ayse" }
  },

  /* ---------- SİNEMALAR ---------- */
  sinema: {
    giris: [
      { img: "s_firtina", hareket: "kb-sag", efekt: "firtina",
        metin: "Cuma gecesi, 22 Ocak. Üsküdar'da lodos kükrüyor. Dalgalar sahil yolunu aşıyor; vapurlar iskeleye bağlanmış, sallanıp duruyor." },
      { img: "s_firtina", hareket: "kb-konak", efekt: "firtina",
        metin: "Tepedeki eski taş konakta, Üsküdar Gökbilim Müzesi'nde ışıklar hâlâ yanıyor. Yarın sabah müzenin en büyük sergisi açılacak: “Gökyüzünü Ölçenler”." },
      { img: "e_usturlap", hareket: "kb-yakin",
        metin: "Serginin yıldızı, 16. yüzyılın sonlarından kalma pirinç bir usturlap. Takiyüddin Efendi'nin İstanbul Rasathanesi döneminde yapıldığı düşünülüyor. Yıldızların yüksekliğini ölçen, namaz vakitlerini hesaplayan, dört yüz elli yıllık bir alet." },
      { img: "s_sabah", hareket: "kb-sol",
        metin: "Cumartesi sabahı, 08.31. Teyzen Zehra Aydın vitrinin önünde donakalıyor. Kadife altlık bomboş. Yerinde küçük bir kart duruyor: “Eser geçici olarak restorasyondadır.”" },
      { img: "s_sabah", hareket: "kb-zehra", konusan: "zehra",
        metin: "Restorasyonda değil bu, Ayşe Sümeyra! Dün akşam kendi ellerimle koydum oraya!" },
      { img: "s_sabah", hareket: "kb-ayse", konusan: "ayse",
        metin: "Teyzeciğim, sakin ol. Polis gelene kadar hiçbir şeye dokunmayalım. Ama bakmak serbest, değil mi?" },
      { img: "s_kapak", hareket: "kb-yakin", konusan: "hande", tel: true,
        metin: "Fırtına yüzünden yollar kapalı, ancak on bire orada olurum. Teyzen senin ne kadar dikkatli olduğunu anlattı. Gözünü dört aç, bulduklarını bana bildir. Ama kimseyle tek başına yüzleşme, anlaştık mı?" },
      { baslik: true, img: "s_kapak", hareket: "kb-yakin",
        metin: "Dedektif Ayşe Sümeyra Enç · Vaka Dosyası 1" }
    ],

    gorev1: [
      { img: "e_salter", hareket: "kb-yakin",
        metin: "Olayın iskeleti ortaya çıktı. Hırsız akşamdan beri binanın içindeydi. 21.03'te bodrumdaki ana şalteri indirdi; kameralar karardı." },
      { img: "s_sabah", hareket: "kb-sol",
        metin: "21.11'de şifreyle vitrini açtı, usturlabı aldı ve yerine restorasyon kartını koydu. Sonra arka kapıdan bahçeye, bahçe kapısından fırtınaya çıktı." },
      { img: "s_kapak", hareket: "kb-yakin", konusan: "hande", tel: true,
        metin: "Çok iyi, Ayşe Sümeyra! Şimdi asıl soru: Cuma akşamı binada kim vardı, vitrin şifresini kim öğrenebilirdi? Dört kişiyle telefonda konuştum; ifadelerini dosyana gönderiyorum. İfadeleri delillerle tek tek karşılaştır." }
    ],

    gorev2: [
      { img: "e_katalog14", hareket: "kb-yakin",
        metin: "Bütün deliller tek bir kişiyi gösteriyor: Selin Arslan. Kartını okutmuş ama kapıyı hiç açmamış. Binanın içinde saklanmış. Vapur hikâyesi de uydurma." },
      { img: "s_burak", hareket: "kb-sag",
        metin: "Tam o sırada Burak yanınıza geliyor. Yüzü kıpkırmızı." },
      { img: "s_burak", hareket: "kb-burak", konusan: "burak",
        metin: "Zehra Hocam... Söylemem gereken bir şey var. Cuma öğleden sonra gevşek alidat vidasını sıkıştırırken alidadı, yani üstündeki ince nişan cetvelini masaya düşürdüm. Ucunda minicik bir çizik oldu. Korktum, kimseye söyleyemedim. Sabah usturlap kaybolunca herkes benden şüphelenecek diye ödüm koptu." },
      { img: "s_burak", hareket: "kb-zehra2", konusan: "zehra",
        metin: "Burak'cığım, o çizik bir saatte cilalanır. Ama saklanan hata insanın içinde büyür. Söylediğin için sana eskisinden de çok güveniyorum." },
      { img: "s_burak", hareket: "kb-ayse2", konusan: "ayse",
        metin: "Demek ifadesinde “bir şey daha var” dediği buydu. Bir sır daha çözüldü." },
      { img: "s_fotograf", hareket: "kb-kemal", konusan: "kemal", tel: true,
        metin: "Zehra Hanım! Selin Hanım geldi, kapıda taksi bekliyor. Ekipmanlarını bugün götürecekmiş, başka bir çekimi varmış!" },
      { img: "s_kapak", hareket: "kb-yakin", konusan: "hande", tel: true,
        metin: "Ayşe Sümeyra, ona hiçbir şey belli etme. Yol açıldı, yirmi dakikaya oradayım. Usturlap müzeden çıkmamış olabilir. Şalter, karanlık, kart... Bu iş önceden planlanmış. Hiçbir kasa kapıdan çıkmasın!" },
      { img: "s_fotograf", hareket: "kb-sol", konusan: "zehra",
        metin: "Ben Selin Hanım'ı lobide oyalarım; komiser, kendisi gelene kadar hiçbir kasanın çıkmamasını istedi. Kemal Usta seninle gelsin: kasaları o kaldırır, sen tartıyı okursun!" }
    ],

    final: [
      { img: "s_final", hareket: "kb-yakin",
        metin: "Komiser Hande Hanım içeri girdiğinde sen yeşil bantlı kasanın başındaydın. Komiserin isteğiyle Selin kilidi açtı, siyah bez aralandı... Pirinç usturlap sabah ışığında parladı." },
      { img: "s_final", hareket: "kb-hande", konusan: "hande",
        metin: "Selin Hanım, açıklamak istediğiniz bir şey var mı?" },
      { img: "s_final", hareket: "kb-selin", konusan: "selin",
        metin: "Galata'da bir antikacı... Bana bir yıllık kazancımı teklif etti. “Kimse fark etmez” dedi. Fırtına çıkınca vapurlar iptal oldu; ıslanarak Marmaray'a yürüdüm. Usturlabı pazartesi kargoyla göndermeye karar vermiştim. Sabah her şeyin ortaya çıktığını duyunca korktum, kasaları hemen almaya geldim... Çok utanıyorum." },
      { img: "s_final", hareket: "kb-ayse3", konusan: "hande",
        metin: "Ayşe Sümeyra, yirmi yıllık meslek hayatımda bu kadar temiz bir dosya az gördüm. Pazartesi Galata'daki dükkânda paketi bekleyen “K. Bey”i biz karşılayacağız." },
      { img: "s_son", hareket: "kb-sag",
        metin: "Sergi bir gün gecikmeyle, pazar günü açıldı. Usturlap vitrininde parlıyor. Alidadın ucundaki minicik çizik müzenin raporuna yazıldı; usta bir restoratör onu özenle giderdi." },
      { img: "s_son", hareket: "kb-nevzat", konusan: "nevzat",
        metin: "Bu eser dedemden kaldı. Bundan sonra onun hikâyesi anlatılırken senin adın da anılacak, küçük hanım." },
      { img: "s_son", hareket: "kb-ayse4", konusan: "zehra",
        metin: "Doğruyu söyleyen Burak'ın içi rahatladı; saklayan Selin'in planı fırtınada dağıldı. Asıl keşif bu, değil mi Ayşe Sümeyra?" }
    ]
  },

  /* ---------- YERLER ---------- */
  yerler: [
    { id: "salon", ad: "Büyük Salon", img: "s_sabah", asama: 1,
      metin: "Vitrin kırılmamış; cam sapasağlam. Kapağı dört haneli şifreyle açılan elektronik bir kilitle kapanıyor. Zehra Teyze: “Şifreyi yalnızca ben ve Burak biliyoruz.”",
      deliller: ["vitrin_kart", "kilit_kaydi", "eser_karti", "pano"] },
    { id: "guvenlik", ad: "Güvenlik Odası", img: "e_kamera", asama: 1,
      metin: "Kemal Usta'nın küçük odası: üç kamera ekranı, ana kapının kart kayıt ekranı, soğumuş bir demlik çay. Kemal Usta sana yer açıyor: “Ne lazımsa bak kızım.”",
      deliller: ["kamera", "kapi_kaydi", "tur_defteri"] },
    { id: "bahce", ad: "Arka Kapı ve Bahçe", img: "e_bahce_iz", asama: 1,
      metin: "Mutfaktaki arka kapı sabah aralık bulunmuş. Kemal Usta: “Bu kapı kapanınca kendiliğinden kilitlenir, dışarıdan ancak anahtarla açılır. Rüzgâr çarpmış, dili yerine oturmamış.” Islak bahçe yolunda ayak izleri var.",
      deliller: ["arka_kapi", "ayak_izleri", "bahce_kapisi"] },
    { id: "bodrum", ad: "Bodrum", img: "e_salter", asama: 1,
      metin: "Dar taş basamaklardan iniyorsun; rutubet kokusu burnuna doluyor. Bodruma iki merdiven iniyor: biri güvenlik odasının yanından, öbürü mutfak koridorundan. Elektrik panosu duvarda.",
      deliller: ["salter", "gri_kart"] },

    { id: "restorasyon", ad: "Restorasyon Odası", img: "e_restorasyon", asama: 2,
      metin: "Burak'ın atölyesi. Masada pirinç tozu, cila bezleri, küçük tornavidalar. Köşede, üstünde “restorasyondadır” yazan boş kartların durduğu tahta kutu.",
      deliller: ["kart_kutusu", "restorasyon_defteri"] },
    { id: "ofis", ad: "Müdür Odası", img: "e_ofis", asama: 2,
      metin: "Zehra Teyze'nin odası. Masada telefonu ve bilgisayarı duruyor. “Katalog fotoğrafları bilgisayarda, kilitli bir klasörde. Şifre mi? Rasathanenin gökyüzünü ilk gözlediği yıl. Salondaki panoda yazıyor.”",
      deliller: ["telefon", "bilgisayar"] },
    { id: "iskele", ad: "Üsküdar İskelesi", img: "s_iskele", asama: 2,
      metin: "Zehra Teyze'yle birlikte beş dakikada iskeleye iniyorsunuz. Deniz hâlâ köpüklü. Simitçi Rıza Amca tezgâhını yeni açmış.",
      deliller: ["duyuru", "simitci"] },

    { id: "fotograf", ad: "Fotoğraf Odası", img: "s_fotograf", asama: 3,
      metin: "Dört siyah ekipman kasası; her biri renkli bir bantla işaretli. Hepsine Selin'in asma kilitleri takılı. Açamazsın... ama köşede müzenin koli tartısı duruyor. Kemal Usta kasaları senin için tartıya kaldırıyor.",
      deliller: ["irsaliye", "tarti", "selin_defter"] }
  ],

  /* ---------- KİŞİLER (ifadeler 2. aşamada açılır) ---------- */
  ifadeler: [
    { kisi: "zehra", asama: 1, baslik: "Zehra Teyze anlatıyor",
      soru: [
        ["Usturlabı vitrine ne zaman koydunuz?", "Cuma 17.35'te, Burak'la birlikte. Şifreyi Burak girdi, ben usturlabı yerleştirdim. Selin Hanım o sırada hemen yanımızda katalog için çekim yapıyordu."],
        ["Akşam kim kimdi?", "Nevzat Bey eserini son kez görmeye gelmişti, 17.46'da çıktı. Burak 18.40 gibi, ben 19.15'te çıktım. Selin Hanım fotoğraf odasında ekipmanını topluyordu. Kemal Usta 18.00'de nöbeti devraldı."],
        ["Vitrin şifresini kim biliyor?", "Yalnızca ben ve Burak. Kimseye söylemedik, hiçbir yere yazmadık."]
      ] },
    { kisi: "kemal", asama: 2, baslik: "İfade tutanağı",
      soru: [
        ["Elektrik gidince ne yaptınız?", "Önce pencereden baktım; sokak lambaları yanıyordu, karşı apartmanda ışıklar vardı. Demek ki sadece bizde, dedim. Feneri bulup bodruma indim. Ana şalter inikti, fırtınadan attı sandım. Bütün sigortaları tek tek kontrol ettim, 21.19'da şalteri kaldırdım."],
        ["Vitrini kontrol ettiniz mi?", "Saat 22.00 turunda salona baktım. Vitrinde Burak'ın “restorasyonda” kartını görünce “Burak almıştır” dedim, hiç şüphelenmedim. Çok utanıyorum kızım; kırk yıldır bekçiyim."],
        ["Vitrinin şifresini biliyor musunuz?", "Bilmem. Bana söylemediler, ben de sormadım."]
      ] },
    { kisi: "burak", asama: 2, baslik: "İfade tutanağı",
      soru: [
        ["Cuma akşamı neredeydiniz?", "18.41'de çıktım, Bağlarbaşı'ndaki eve gittim. Dokuza doğru şarj aletimi unuttuğumu fark ettim, telefonum yüzde üçteydi. Otobüse bindim, Zehra Hocam'a sesli mesaj attım. 21.31'de müzedeydim, aldım ve 21.36'da çıktım."],
        ["Salona girdiniz mi?", "Hayır! Restorasyon odasına gidip geldim, o kadar. O “restorasyonda” kartı benim kartım ama vitrine ben koymadım, yemin ederim."],
        ["Eklemek istediğiniz bir şey var mı?", "Bir şey daha var aslında ama... yok, onun bununla bir ilgisi yok. Gerçekten yok."]
      ],
      ekler: ["telefon"] },
    { kisi: "nevzat", asama: 2, baslik: "İfade tutanağı",
      soru: [
        ["Eserin sigortasını yakın zamanda değiştirdiniz mi?", "Evet. Geçen hafta değerini yeniden biçtirdim, poliçeyi güncelledim. Bu çok olağan bir şey; değerli eserler sergiye çıkmadan hep yapılır."],
        ["Cuma akşamı neredeydiniz?", "Rumeli yakasında, Bebek'te bir yemekteydim, 20.30'dan gece yarısına kadar. O fırtınada köprüden geçmek bile bir saat sürerdi."],
        ["Usturlap sizin için ne ifade ediyor?", "Dedemden kaldı. Satmayı hiç düşünmedim. Sergiye verdim ki herkes görsün."]
      ],
      ekler: ["police", "restoran_fis", "vale_fis"] },
    { kisi: "selin", asama: 2, baslik: "İfade tutanağı",
      soru: [
        ["Müzede ne iş yapıyorsunuz?", "Serginin kataloğu için iki haftadır eserlerin fotoğraflarını çekiyorum."],
        ["Cuma akşamı neredeydiniz?", "19.50 gibi işimi bitirdim, kartımı okutup çıktım. Üsküdar iskelesinden 20.15 Karaköy vapuruna bindim; dokuz gibi Cihangir'deki evimdeydim. Bütün gece evden fırtınayı izledim."],
        ["Ekipmanınız nerede?", "Müzede, fotoğraf odasında. Pazartesi kargo alacak."]
      ] }
  ],

  /* ---------- DELİLLER ---------- */
  deliller: {
    vitrin_kart: { ad: "Vitrindeki kart", tur: "kart", ikon: "🏷️",
      ust: "ESER GEÇİCİ OLARAK\nRESTORASYONDADIR",
      alt: "Üsküdar Gökbilim Müzesi · Restorasyon Birimi",
      not: "Zehra Teyze: “Bu kartlar restorasyon odasındaki kutuda durur. Onları Burak kullanır.”" },

    kilit_kaydi: { ad: "Vitrin kilidinin hafızası", tur: "kayit", ikon: "🔐",
      baslik: "VİTRİN 1 · ELEKTRONİK KİLİT HAFIZASI",
      alt: "Zehra Teyze'nin tabletinden",
      sutun: ["Tarih", "Saat", "Olay"],
      satir: [
        ["22.01.2027", "17.35", "Şifre doğru · Kapak açıldı"],
        ["22.01.2027", "17.37", "Kapak kapandı"],
        ["22.01.2027", "21.11", "Şifre doğru · Kapak açıldı"],
        ["22.01.2027", "21.12", "Kapak kapandı"],
        ["23.01.2027", "08.31", "Şifre doğru · Kapak açıldı"]
      ],
      dip: "Kilit pille çalışır; elektrik kesilse de kayıt tutmaya devam eder." },

    eser_karti: { ad: "Eser kartı", tur: "eser", ikon: "📜", img: "e_usturlap",
      satir: [
        ["Envanter no", "ÖDN-2027-004 (ödünç)"],
        ["Eser", "Pirinç usturlap"],
        ["Dönem", "16. yüzyıl sonu, İstanbul"],
        ["Çap", "21,6 cm"],
        ["Parçaları", "Pirinç gövde, yıldız ağı ve üstünde dönen ince nişan cetveli: alidat"],
        ["Ağırlık", "1.940 gram"],
        ["Sahibi", "Nevzat Karaca"],
        ["Sergide yeri", "Büyük Salon, Vitrin 1"]
      ] },

    pano: { ad: "Salondaki duvar panosu", tur: "pano", ikon: "🖼️",
      baslik: "İSTANBUL RASATHANESİ",
      metin: "Takiyüddin Efendi'nin Tophane sırtlarında kurduğu İstanbul Rasathanesi, 1577 yılında gökyüzünü gözlemeye başladı. Aynı yıl gökte parlak bir kuyruklu yıldız göründü; Takiyüddin ve öğrencileri onu haftalarca izleyip ölçümlerini kaydetti. Rasathane 1580'de kapatıldı, ama orada kullanılan aletlerin hatırası bu salonda yaşıyor." },

    kamera: { ad: "Kamera kayıtları", tur: "kamera", ikon: "📹",
      kareler: [
        { kam: "KAM-2 · SALON", saat: "22.01.2027  21:02:58", img: "e_kamera" },
        { kam: "KAM-1 · KAM-2 · KAM-3", saat: "21:03:04 → 21:19:36", sinyalYok: true },
        { kam: "KAM-2 · SALON", saat: "22.01.2027  21:19:41", img: "e_kamera_sonra" },
        { kam: "KAM-3 · ARKA BAHÇE", saat: "22.01.2027  21:19:41", img: "e_bahce_iz", gece: true }
      ],
      not: "Kameraların yedek güç kaynağı yok; Zehra Teyze “Satın alma listesindeydi...” diye iç çekiyor." },

    kapi_kaydi: { ad: "Ana kapı kart kaydı", tur: "kayit", ikon: "🪪",
      baslik: "ANA KAPI · KARTLI GEÇİŞ KAYDI",
      alt: "Güvenlik odası ekranından",
      sutun: ["Saat", "Kart sahibi", "Yön", "Kapı"],
      satir: [
        ["17.46", "Nevzat Karaca (misafir)", "Çıkış", "Açıldı · Kapandı"],
        ["18.00", "Kemal Usta", "Giriş", "Açıldı · Kapandı"],
        ["18.41", "Burak Demir", "Çıkış", "Açıldı · Kapandı"],
        ["19.15", "Zehra Aydın", "Çıkış", "Açıldı · Kapandı"],
        ["19.52", "Selin Arslan", "Çıkış", "—"],
        ["21.31", "Burak Demir", "Giriş", "Açıldı · Kapandı"],
        ["21.36", "Burak Demir", "Çıkış", "Açıldı · Kapandı"],
        ["07.58", "Zehra Aydın", "Giriş", "Açıldı · Kapandı"]
      ],
      dip: "Bilgi: Kart okutulduktan sonra kapı 10 saniye içinde açılmazsa kilit kendiliğinden yeniden kapanır. Kapının gerçekten açıldığını “Kapı” sütunu gösterir." },

    tur_defteri: { ad: "Kemal Usta'nın tur defteri", tur: "el", ikon: "📓",
      baslik: "Nöbet defteri · 22 Ocak Cuma",
      satirlar: [
        "18.00  Nöbeti devraldım.",
        "19.00  Tur. Salon tamam, usturlap vitrinde. Selin Hanım fotoğraf odasında toparlanıyor.",
        "19.15  Zehra Hanım çıktı.",
        "19.55  Ekranda Selin Hanım'ın kart okuttuğunu gördüm. Gitti herhalde.",
        "20.00  Bahçe kapısı kontrol edildi, kilitli. Arka mutfak kapısı kapalı.",
        "20.00-21.00  Fırtına çok arttı.",
        "21.03  Elektrik gitti! Pencereden baktım: sokak lambaları yanıyor, karşı apartmanda ışık var. Demek yalnız bizde.",
        "21.06  Feneri buldum.",
        "21.08  Bodruma indim. Ana şalter inik. Fırtınadan attı herhalde. Sigortaları tek tek kontrol ettim.",
        "21.19  Şalteri kaldırdım. Elektrik geldi.",
        "21.31  Burak geldi, şarj aletini aldı. Islak sıçana dönmüş. 21.36 çıktı.",
        "22.00  Tur. Salon: Vitrin 1'de “restorasyonda” kartı var. Burak almıştır.",
        "06.00  Tur. Her şey sakin."
      ] },

    arka_kapi: { ad: "Arka mutfak kapısı", tur: "foto", ikon: "🚪", img: "e_arka_kapi",
      not: "Kilit dili yuvasına oturmamış; kapı aralık kalmış. Kapı içeriden kolla açılıyor, dışarıdan ise yalnızca anahtarla." },

    ayak_izleri: { ad: "Bahçedeki ayak izleri", tur: "foto", ikon: "👣", img: "e_bahce_iz",
      not: "Islak bahçe yolunda tek sıra ayak izi var. Mutfak kapısından bahçe kapısına uzanıyor. İzlerin burun kısmı bahçe kapısını gösteriyor; ters yöne giden hiçbir iz yok." },

    bahce_kapisi: { ad: "Bahçe kapısı bilgisi", tur: "not", ikon: "🔒",
      baslik: "Bahçe kapısı nasıl açılır?",
      satirlar: [
        "Dışarıdan: yalnızca anahtarla. Anahtar Kemal Usta'da ve Zehra Teyze'de.",
        "İçeriden: itme koluyla, anahtarsız açılır. Kapanınca kendiliğinden kilitlenir.",
        "Bahçe duvarları 2,5 metre; üstü demir parmaklıklı.",
        "Kemal Usta 20.00'de kontrol etmiş: kilitli. Sabah da kilitli bulunmuş."
      ] },

    salter: { ad: "Elektrik panosu", tur: "foto", ikon: "⚡", img: "e_salter",
      not: "Kemal Usta şalteri 21.19'da kaldırmış. Kol tam aşağıda, “KAPALI” yazısının üstünde. Panonun kapağındaki etikette: “Aşırı yük ya da kısa devrede kol ORTA konuma düşer (ATTI). Tam aşağı ancak elle indirilir.” Panonun dibinde gri bir kart; tozlu basamakta küçük, taze bir bot izi var (Kemal Usta 44 numara lastik çizme giyiyor)." },

    gri_kart: { ad: "Gri kart", tur: "not", ikon: "🩶",
      baslik: "Panonun dibindeki gri kart",
      satirlar: [
        "Düz gri, kartpostal büyüklüğünde bir kart. Arkasında küçük harflerle: “%18 gri · beyaz ayarı”.",
        "Zehra Teyze: “Bu, fotoğrafçıların kullandığı bir şey. Çekimden önce ışığı ayarlamak için objektife tutarlar.”"
      ] },

    kart_kutusu: { ad: "Kart kutusu", tur: "not", ikon: "🗃️",
      baslik: "Restorasyon kartlarının kutusu",
      satirlar: [
        "Kutuda 11 boş “restorasyondadır” kartı var. Zehra Teyze'nin envanterine göre 12 olmalı.",
        "Kutu kapıya en yakın rafta, kilitsiz duruyor. Odaya giren herkes alabilirdi."
      ] },

    restorasyon_defteri: { ad: "Restorasyon defteri", tur: "el", ikon: "📒",
      baslik: "Burak'ın iş defteri · 22 Ocak",
      satirlar: [
        "14.00  Usturlap: tozdan arındırma, yumuşak fırça.",
        "15.30  Pirinç yüzeye koruyucu cila.",
        "17.05  Alidat vidası gevşekti, sıkıştırırken...",
        "         (satırın devamı kalemle karalanmış, okunmuyor)",
        "17.30  Usturlap vitrine teslim edildi."
      ] },

    telefon: { ad: "Zehra Teyze'nin telefonu", tur: "mesaj", ikon: "📱",
      kisi: "Burak (Stajyer)",
      mesajlar: [
        { saat: "18.43", kim: "o", metin: "Hocam iyi akşamlar, usturlap teslim 👍" },
        { saat: "18.44", kim: "ben", metin: "Eline sağlık Burak. Yarın erken gel." },
        { saat: "21.09", kim: "o", ses: "0:14", metin: "🔊 “Hocam şarj aletimi unutmuşum, telefon kapanmak üzere. Otobüsteyim, Altunizade'yi geçtik, on beş dakikaya oradayım. Kemal Usta'ya haber verir misiniz?” (Arkadan otobüs anonsu duyuluyor.)" },
        { saat: "21.38", kim: "o", metin: "Aldım çıktım hocam, Kemal Usta'ya selam. İyi geceler." }
      ] },

    bilgisayar: { ad: "Katalog klasörü", tur: "kilit", ikon: "💻",
      soru: "Klasör kilitli. Dört haneli şifre: Rasathanenin gökyüzünü ilk gözlediği yıl.",
      cevap: "1577",
      acilinca: "katalog14" },

    katalog14: { asama: 2, ad: "Katalog fotoğrafı 014", tur: "foto", ikon: "📷", img: "e_katalog14", gizli: true,
      bilgi: "Dosya: KATALOG_014.jpg (seri çekim 014–017, saniyede 4 kare) · Çekim: 22.01.2027  17:35:12 · Fotoğrafçı: Selin Arslan",
      not: "Usturlap yerine konurken çekilen seri fotoğrafların ilki. Büyüteçle vitrinin sağ yanını dikkatle incele. Klasördeki 015, 016 ve 017 numaralı karelerde aynı parmak sırayla üç başka tuşta." },

    duyuru: { ad: "İskele duyurusu", tur: "duyuru", ikon: "📢",
      satirlar: [
        "DUYURU",
        "22.01.2027 CUMA",
        "LODOS NEDENİYLE",
        "SAAT 19.45'TEN İTİBAREN",
        "BÜTÜN VAPUR SEFERLERİ",
        "İPTAL EDİLMİŞTİR"
      ] },

    simitci: { ad: "Simitçi Rıza Amca", tur: "sohbet", ikon: "🥯", img: "s_iskele",
      satirlar: [
        ["ayse", "Rıza Amca, dün akşam 20.15'te Karaköy vapuru kalktı mı?"],
        ["riza", "20.15 mi? Kızım dün yediyi geçe son vapur gitti, sonra hepsi iptal. Dalga iskelenin üstünden aşıyordu."],
        ["riza", "Ben dokuza kadar buradaydım. Yedi buçuktan sonra iskeleden tek vapur kalkmadı; üç beş kişi Marmaray'a yürüdü. Sekiz on beşte de kimse vapura binmedi, ona eminim."]
      ] },

    police: { ad: "Sigorta belgesi", tur: "belge", ikon: "🧾",
      baslik: "SİGORTA POLİÇESİ · DEĞİŞİKLİK BELGESİ",
      satir: [
        ["Tarih", "15.01.2027"],
        ["Sigortalı eser", "Pirinç usturlap (16. yy)"],
        ["Eski değer", "6.000.000 TL"],
        ["Yeni değer", "12.000.000 TL"],
        ["Gerekçe", "Uzman değerleme raporu · sergi öncesi güncelleme"]
      ] },

    restoran_fis: { ad: "Restoran fişi", tur: "fis", ikon: "🍽️",
      satirlar: ["BEBEK · SAHİL RESTORAN", "22.01.2027", "Masa 7 · 4 kişi", "------------------", "Açılış      20.38", "Hesap       22.41", "------------------", "Ödeme: N. KARACA", "Teşekkür ederiz"] },

    vale_fis: { ad: "Vale fişi", tur: "fis", ikon: "🚗",
      satirlar: ["VALE HİZMETİ · BEBEK", "22.01.2027", "Araç teslim  20.34", "Araç iade    23.52", "Plaka: 34 ** 1958", "Müşteri: N. Karaca"] },

    irsaliye: { ad: "Kargo irsaliyesi", tur: "kayit", ikon: "📦",
      baslik: "KARGO İRSALİYESİ · GELİŞ",
      alt: "11.01.2027 · Selin Arslan'ın ekipman kasaları müzeye teslim edildi",
      sutun: ["Kasa", "İçerik", "Ağırlık"],
      satir: [
        ["🟥 Kırmızı", "Işık başlıkları", "9,60 kg"],
        ["🟦 Mavi", "Tripod ve stantlar", "12,35 kg"],
        ["🟩 Yeşil", "Objektifler ve filtreler", "7,80 kg"],
        ["🟨 Sarı", "Fon kâğıtları ve kablolar", "14,10 kg"]
      ],
      dip: "Dönüş: 25.01.2027 Pazartesi 09.00 · Alıcı adresi: Kuledibi, Galata" },

    tarti: { ad: "Koli tartısı", tur: "tarti", ikon: "⚖️",
      kasalar: [
        { id: "kirmizi", ad: "Kırmızı", renk: "#c8443a", kg: 9.61 },
        { id: "mavi", ad: "Mavi", renk: "#2f6fb3", kg: 12.34 },
        { id: "yesil", ad: "Yeşil", renk: "#3e9a5a", kg: 9.74 },
        { id: "sari", ad: "Sarı", renk: "#e0b431", kg: 14.11 }
      ] },

    selin_defter: { ad: "Selin'in not defteri", tur: "el", ikon: "🗒️",
      baslik: "Masada unutulmuş bir defter sayfası",
      satirlar: [
        "Katalog: 1-48 tamam ✔",
        "Pzt 09.00 kargo · 4 kasa",
        "→ Galata, Kuledibi. K. Bey'in dükkânı",
        "K. Bey: “Paket bozulmadan gelsin.”",
        "Vapur?? (hava raporu: lodos!)"
      ] }
  },

  /* ---------- GÖREVLER ---------- */
  gorevler: [
    { id: 1, ad: "Olay Yeri", soruBaslik: "Ne zaman ve nasıl oldu?",
      giris: "Önce olayın nasıl olduğunu çöz; kimin yaptığını sonra düşüneceksin. Salonu, güvenlik odasını, bahçeyi ve bodrumu incele.",
      sorular: [
        { s: "Usturlap vitrinden saat kaçta alındı?",
          c: ["19.52", "21.03", "21.11", "21.19", "21.31", "22.00"], d: 2 },
        { s: "Kameralar neden 16 dakika boyunca kayıt yapmadı?",
          c: ["Fırtına bütün mahallenin elektriğini kesti", "Biri müzenin ana şalterini kendi eliyle indirdi", "Kemal Usta kameraları kapattı", "Kameraların hafızası doldu"], d: 1 },
        { s: "Hırsız hakkında ne söyleyebiliriz?",
          c: ["Bahçe kapısını açıp dışarıdan girdi", "Ana kapıdan kartıyla girdi", "O saatte zaten binanın içindeydi; işi bitince arka kapıdan bahçeye, oradan sokağa çıktı", "Pencereyi açıp içeri süzüldü"], d: 2 }
      ],
      ipuclari: [
        "Vitrinin kilidi her açılışı hafızasına yazıyor. Büyük Salon'daki kilit kaydına bak: akşamdan sabaha kadar kaç kez açılmış?",
        "Elektrik gidince Kemal Usta pencereden ne gördü? Sokak lambaları yanıyorsa fırtına mahalleyi karartmamış demektir. Sonra bodrumdaki elektrik panosuna bak: kol hangi konumda, etiket ne diyor?",
        "Bahçedeki izlerin burnu hangi yöne bakıyor? Bahçe kapısı dışarıdan nasıl açılıyor? Bu ikisini birleştir."
      ] },
    { id: 2, ad: "Şüpheliler", soruBaslik: "Kim yalan söylüyor?",
      giris: "Dört kişinin ifadesi dosyanda. Her birinin anlattığını delillerle karşılaştır. Yeni yerler de açıldı: restorasyon odası, müdür odası ve iskele.",
      sorular: [
        { s: "Hangi şüphelinin kendi anlattığı hikâyeyi deliller çürütüyor?",
          c: ["Kemal Usta", "Burak Demir", "Nevzat Karaca", "Selin Arslan"], d: 3 },
        { s: "Selin 19.52'de kartını okuttu. O anda ana kapıdan çıkmadığını hangi delil gösteriyor?",
          c: ["Kemal Usta'nın tur defteri", "Ana kapı kart kaydı", "Vitrin kilidinin hafızası", "Bahçedeki ayak izleri"], d: 1 },
        { s: "Anlattığı “20.15 vapuru” hikâyesini hangi delil çürütüyor?",
          c: ["Restoran fişi", "İskele duyurusu", "Burak'ın sesli mesajı", "Sigorta belgesi"], d: 1 },
        { s: "Vitrinin şifresini nasıl öğrenmiş olabilir?",
          c: ["Burak ona söyledi", "Zehra Teyze'nin defterinden okudu", "Katalog için çektiği seri fotoğraflar, şifrenin tuşlandığı anı kare kare yakaladı", "Rastgele denedi"], d: 2 }
      ],
      ipuclari: [
        "Her şüphelinin söylediğini bir delille karşılaştır: Burak'ın sesli mesajı, Kemal Usta'nın defteri, Nevzat Bey'in fişleri... Kimin hikâyesini destekleyen hiçbir delil yok, üstelik çürüten var?",
        "Kapı kaydının “Kapı” sütununa dikkat et. Dipteki nota da bak: kart okutulup kapı açılmazsa ne olur?",
        "Usturlap vitrine konurken Selin ne yapıyordu? Katalog fotoğrafının çekim saatini vitrin kilit kaydıyla karşılaştır. Sonra fotoğrafı büyüteçle incele; vitrinin sağ yanında ne var?"
      ] },
    { id: 3, ad: "Usturlap Nerede?", soruBaslik: "Selin kapıda, zaman daralıyor!",
      giris: "Selin taksiyle geldi; pazartesiyi beklemeden kasalarını hemen götürmek istiyor. Zehra Teyze onu lobide oyalıyor. Usturlap o dört kasadan birinde olabilir. Kasaları açmadan bulmalısın.",
      sorular: [
        { s: "Usturlap hangi kasada?",
          c: ["🟥 Kırmızı", "🟦 Mavi", "🟩 Yeşil", "🟨 Sarı"], d: 2 },
        { s: "Bunu nereden anladın?",
          c: ["O kasa irsaliyedekinden 1,94 kg ağır; bu tam usturlabın ağırlığı", "O kasa en hafif olanı", "O kasanın kilidi ötekilerden farklı", "Selin'in defterinde yazıyor"], d: 0 },
        { s: "Selin'in ilk planı neydi; usturlabı müzeden nasıl çıkaracaktı?",
          c: ["Gece çantasına koyup götürdü", "Pazartesi kargo görevlisi kasayı farkında olmadan Galata'daki alıcıya taşıyacaktı", "Nevzat Bey'e teslim edecekti", "Pencereden bahçeye bırakacaktı"], d: 1 }
      ],
      ipuclari: [
        "Kasaları açamazsın ama tartabilirsin. Kasalar müzeye geldiğinde ne kadar ağırdı? İrsaliyeye bak.",
        "Her kasanın bugünkü ağırlığını irsaliyedekiyle karşılaştır. Birkaç gramlık fark olağandır; büyük bir fark ise içine bir şey konduğunu gösterir.",
        "Eser kartında usturlabın ağırlığı yazıyor: 1.940 gram. Hangi kasa tam bu kadar ağırlaşmış?"
      ] }
  ],

  /* ---------- OLAYIN YENİDEN KURULUŞU ---------- */
  zaman: [
    ["17.35", "Burak vitrin şifresini girer. Selin tam o anda seri fotoğraf çeker; kareler, tuşlara sırayla basan parmağı yakalar."],
    ["19.45", "Lodos yüzünden bütün vapur seferleri iptal edilir."],
    ["19.52", "Selin kartını okutur ama kapıyı açmaz. Fotoğraf odasına dönüp saklanır."],
    ["21.03", "Selin bodrumda ana şalteri indirir. Kameralar kararır; gri kartı orada düşürür."],
    ["21.09", "Burak otobüsten sesli mesaj atar."],
    ["21.11", "Selin şifreyle vitrini açar, usturlabı alır, yerine restorasyon kartını koyar."],
    ["21.12", "Vitrini kapatır. Usturlabı siyah beze sarıp yeşil kasaya saklar."],
    ["21.15", "Arka kapıdan bahçeye, bahçe kapısının itme koluyla sokağa çıkar; bahçe kamerası döndüğünde yalnız dışarı giden izler kalmıştır. Islanarak Marmaray'a yürür."],
    ["21.19", "Kemal Usta şalteri kaldırır; kameralar yeniden açılır."],
    ["21.31", "Burak şarj aletini almaya gelir, beş dakikada çıkar."],
    ["22.00", "Kemal Usta restorasyon kartını görür, Burak'ın aldığını sanır."],
    ["08.31", "Zehra Teyze vitrini açar: usturlap yok."],
    ["09.30", "Selin kasalarını almaya gelir. Ama Dedektif Ayşe Sümeyra hazırdır."]
  ]
};
