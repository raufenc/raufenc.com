/* Zehirli Bal — vaka verisi (Dosya 4)
   Dedektif: Ayşe Sümeyra Enç (oyuncu "sen") */
(window.VAKALAR = window.VAKALAR || {})[4] = {
  no: 4,
  ad: "Zehirli Bal",
  adParca: ["Zehirli", "Bal"],
  dosyaNo: "2027/07",
  kapak: "s4_kapak",
  hava: "sis",
  girisAlt: "Bulutların üstünde bir yayla. Yolu heyelanla kapanmış. Sofrada üç kavanoz bal.<br>Ve ödüllü bir ustanın ilk kaşıkta söylediği söz: “Bu benim balım değil!”",
  bulutEk: "d",
  ifadeTarihi: "17.07.2027",
  bitisBaslik: "Kayıp kavanoz bulundu!",
  kisilerAciklama: ["Şüphelilerin ifadeleri 1. görevden sonra Kenan Bey'den gelecek. Şimdilik Zehra Teyze'yi dinleyebilirsin.", "İfadeleri delillerle karşılaştır. Cevaplara dokunursan işaretlenir."],
  digerleri: [
    ["p_hande", "Komiser Hande Yılmaz", "Üsküdar Emniyeti · telefonla yardım ediyor"],
    ["p4_kenan", "Kenan Öztürk", "Jandarma Karakol Komutanı · 14.30'da yaylada"],
    ["p4_nuri", "Nuri Karaca (Nuri Dede)", "Ödüllü bal ustası · hastanede"],
    ["p4_rasim", "Rasim Usta", "Teleferik görevlisi"],
    ["p_ayse", "Ayşe Sümeyra Enç", "Sen! Yaz tatilinde teyzenle Karadeniz'de bir yayladasın."]
  ],
  gorevGrup: ["GÖREV 1 · HANGİ KAVANOZ?", "GÖREV 2 · ŞÜPHELİLER", "GÖREV 3 · KAVANOZ NEREDE?"],
  asama2: { bildirim: "📂 Yeni: 5 ifade ve 3 yer açıldı" },
  asama3: { yer: "yol", bildirim: "⏱️ Saat 17.00! Son teleferik 18.00'de." },
  belge: {
    ust: "SİSLİDERE YAYLASI",
    metin: "Bu belge, 17 Temmuz günü yayla sofrasında değiştirilen bal kavanozunun izini keskin gözü, sabrı ve dürüstlüğüyle süren ve kayıp kavanozu son teleferikten önce bulduran",
    imza2: ["Kenan Öztürk", "Jandarma Karakol Komutanı"],
    imza1: ["Nuri Karaca", "Bal Ustası"],
    alt: "adına, yaylamızın ve bütün arıcılarının teşekkürüyle verilmiştir."
  },
  defterOrnek: "Örnek:\n10.32  Kavanoz serenderde, kapağı ezik\n10.45  Kilit kapandı\n11.40  ?\nKim “hiç dışarı çıkmadım” diyor?",
  odak: { "kb-nuri": "35% 30%", "kb-ayse": "60% 40%", "kb-zehra": "45% 35%", "kb-cem": "35% 35%", "kb-kenan": "45% 35%", "kb-ayse2": "65% 45%" },
  sohbetKisi: { ayse: ["p_ayse", "Sen"], rasim: ["p4_rasim", "Rasim Usta"], zehra: ["p_zehra", "Zehra Teyze"] },

  kisiler: {
    zehra:  { ad: "Zehra Aydın", rol: "Teyzen · Sevim Hanım'ın eski arkadaşı", portre: "p_zehra" },
    sevim:  { ad: "Sevim Karaca", rol: "Nuri Dede'nin kızı · serenderin anahtarı onda", portre: "p4_sevim" },
    cem:    { ad: "Cem Karaca", rol: "Nuri Dede'nin torunu, 24 yaşında", portre: "p4_cem" },
    orhan:  { ad: "Orhan Kayalı", rol: "Kayalı Bal'ın sahibi · yarışmada ikinci", portre: "p4_orhan" },
    selcuk: { ad: "Selçuk Demirtaş", rol: "Sislidere Bal Kooperatifi başkanı", portre: "p4_selcuk" },
    ferda:  { ad: "Ferda Aksu", rol: "Market zincirinin bal alım sorumlusu", portre: "p4_ferda" },
    nuri:   { ad: "Nuri Dede", rol: "Ödüllü bal ustası", portre: "p4_nuri" },
    kenan:  { ad: "Kenan Bey", rol: "Jandarma Karakol Komutanı", portre: "p4_kenan" },
    rasim:  { ad: "Rasim Usta", rol: "Teleferik görevlisi", portre: "p4_rasim" },
    hande:  { ad: "Komiser Hande Yılmaz", rol: "Üsküdar Emniyeti", portre: "p_hande" },
    ayse:   { ad: "Ayşe Sümeyra", rol: "Dedektif", portre: "p_ayse" }
  },

  /* ---------- SİNEMALAR ---------- */
  sinema: {
    giris: [
      { img: "s4_yayla", hareket: "kb-sag", efekt: "sis",
        metin: "Temmuz 2027, yaz tatili. Karadeniz'in yukarısında, bulutların üstünde bir yer: Sislidere Yaylası. Dün gece yağan yağmurdan sonra yayla yolunda heyelan oldu; yaylaya artık yalnız teleferikle çıkılıyor." },
      { img: "s4_yayla", hareket: "kb-yakin", efekt: "sis",
        metin: "Zehra Teyze'nin üniversiteden arkadaşı Sevim Hanım sizi bir haftalığına yaylaya çağırdı. Bugün, 17 Temmuz, Sevim Hanım'ın babası Nuri Dede'nin her yaz verdiği yayla sofrası var." },
      { img: "s4_sofra", hareket: "kb-nuri", konusan: "nuri",
        metin: "Hoş geldin küçük hanım! Şu kırmızı yünlü kavanozdaki kestane balı geçen yıl Rize'de birinci oldu. Bugün onu açıyoruz. Yaylanın âdetidir: kavanozu usta açar, ilk kaşığı usta alır." },
      { img: "s4_sofra", hareket: "kb-yakin",
        metin: "Saat 13.00. Nuri Dede ilk kaşığı alıyor. Bir an duruyor, kaşlarını çatıyor. “Bu tat... Bu benim balım değil!” diyor ve kapağı hemen kapatıyor: “Kimse yemesin!”" },
      { img: "s4_telas", hareket: "kb-sag", efekt: "sis",
        metin: "Yirmi dakika sonra Nuri Dede'nin başı dönüyor, benzi sararıyor. Zehra Teyze hemen 112'yi arıyor. Yol kapalı; ambulans teleferiğin aşağıdaki istasyonunda bekleyecek. 13.40'ta Nuri Dede, kızı Sevim Hanım'la birlikte aşağı iniyor." },
      { img: "s4_telas", hareket: "kb-ayse", konusan: "ayse",
        metin: "Teyzeciğim, bak! Sofradaki koyu kavanoz... yerinde yok! Herkes Nuri Dede'ye koşarken biri onu almış." },
      { img: "s4_kapak", hareket: "kb-yakin", konusan: "hande", tel: true,
        metin: "Ayşe Sümeyra, Zehra Hanım anlattı. Jandarma Karakol Komutanı Kenan Bey teleferikle yukarı çıkıyor. Doktorlar Nuri Bey'in tam olarak ne yediğini bilmek istiyor; o kavanoz çok önemli. Ama unutma: kimseyle tek başına yüzleşmek yok, hiçbir şeyi tatmak, koklamak yok, hiçbir delile dokunmak yok. Sen gör, anlat; dokunmayı jandarma yapar." },
      { baslik: true, metin: "Dedektif Ayşe Sümeyra Enç · Vaka Dosyası 4" }
    ],
    gorev1: [
      { img: "e4_serender_ic", hareket: "kb-yakin", konusan: "ayse",
        metin: "Sofradaki kavanoz Nuri Dede'nin yarışma kavanozu değildi. Serender kilitliyken biri anahtarla içeri girmiş, asıl kavanozu alıp yerine ona benzetilmiş başka bir kavanoz koymuş." },
      { img: "e4_serender", hareket: "kb-yakin", konusan: "kenan",
        metin: "Serenderin anahtarı üç yerde: Sevim Hanım'da, Nuri Bey'de ve kooperatifin anahtar dolabında. Tanıklarla tek tek konuştum; saatleri karşılaştırabilesin diye notlarımı dosyana koyuyorum. Sen fotoğraflara ve kayıtlara bak Ayşe Sümeyra; olay yerini biz inceleriz. Kavanoz bulunursa kimse açmayacak, koklamayacak, eline almayacak." },
      { img: "e4_istasyon", hareket: "kb-yakin", konusan: "zehra",
        metin: "Doktor yine aradı: Nuri Bey'in tedavisine başlamışlar, biraz daha iyi. Ama kavanozun içinde ne olduğu kesin bilinirse tedaviyi ona göre sürdürecekler. Son teleferik akşam 18.00'de iniyor." }
    ],
    gorev2: [
      { img: "s4_cem", hareket: "kb-cem", konusan: "cem",
        metin: "Sabah uyuduğumu söyledim... Yalandı. Dedem arıların üstünde dron uçurmamı yasaklamıştı, söz de vermiştim. Kızacak diye korktum. Ama kayıtta o adam var; daha önce göstermeliydim." },
      { img: "s4_cem", hareket: "kb-zehra", konusan: "zehra",
        metin: "Saklamakla doğru değişmez Cem, sadece geç kalır. Kaydı en başta gösterseydin aramaya çok daha erken başlardık. Ama sonunda kendin açtın; bunu deden de bilecek." },
      { img: "e4_kooperatif", hareket: "kb-yakin", konusan: "kenan",
        metin: "Selçuk Bey'e henüz hiçbir şey belli etmedik; Uzman Çavuş Emre kooperatifin önünde onun yanında. Ama sofradaki kavanoz hâlâ ortada yok. Yok edilmeden bulmalıyız." },
      { img: "e4_istasyon", hareket: "kb-yakin", konusan: "rasim", tel: true,
        metin: "Kenan Bey, telsizden söylüyorum: Selçuk Bey 16.35'te geldi, 18.00 seferine kendini ve bir koli yazdırdı. “Koliyi son anda getireceğim” dedi." },
      { img: "e4_kopru", hareket: "kb-yakin", konusan: "ayse",
        metin: "Nuri Dede fenalaşınca Selçuk Bey sedye getirmeye kooperatife koşmuştu. Kavanozu aldıysa o kısa sürede uzağa götüremez. Kenan Bey, o yolu birlikte yürüyelim; teyzem de yanımda olsun." }
    ],
    final: [
      { img: "s4_bulus", hareket: "kb-yakin",
        metin: "17.20. Kenan Bey kalın eldivenleriyle ortadaki kütük kovanın kapağını kaldırıyor. İçinde, yeşil bir beze sarılmış koyu renkli bir kavanoz... Kırmızı yünlü, 0174 numaralı bantlı." },
      { img: "s4_bulus", hareket: "kb-kenan", konusan: "kenan",
        metin: "İşte burada. Kimse dokunmasın. Önce yerinde fotoğraflıyoruz; sonra açmadan, dik duracağı sağlam ve sızdırmaz bir kaba koyup mühürlüyorum. Yerini, saatini, mühür numarasını yazdım. Uzman Çavuş Emre bunu 18.00 teleferiğiyle hastaneye götürüp imzayla teslim edecek." },
      { img: "e4_kooperatif", hareket: "kb-yakin",
        metin: "17.35. Savcının izniyle kooperatifte Selçuk Bey'in masası arandı. Çekmeceden asıl yarışma kavanozu çıktı: kapağı ezik, bandı 0147, kırmızı yünü Nuri Dede'nin düğümüyle bağlı. O da ayrıca paketlenip kayda geçti." },
      { img: "e4_istasyon", hareket: "kb-yakin",
        metin: "17.45. Selçuk Bey elinde boş bir koliyle istasyona geldiğinde Kenan Bey onu bekliyordu." },
      { img: "e4_kooperatif", hareket: "kb-yakin", konusan: "kenan",
        metin: "Selçuk Bey akşam savcılığa ifade verdi, her şeyi anlattı. Kooperatifin balına şeker şurubu karıştırıyormuş; Nuri Bey bunu sofrada Ferda Hanım'a söyleyecekti. Selçuk, bir numune kavanozuna insanı hasta eden bir şey katıp yarışma kavanozuna benzetmiş. Herkes “Nuri'nin balı bozukmuş” desin, sözüne kimse inanmasın istemiş. “Bu benim balım değil” diyeceğini hesaba katmamış. Kovana sakladığı kavanozu da son anda koliye koyup aşağı götürecekmiş. Bir yalanı örtmek için bir insanı tehlikeye atmış." },
      { img: "s4_final", hareket: "kb-yakin", konusan: "zehra",
        metin: "Doktor aradı! Laboratuvar kavanozdaki maddeyi akşam bulmuş; doktorlar tedaviyi ona göre sürdürmüş. Nuri Dede'nin tansiyonu, nabzı düzelmiş; tehlikeyi atlatmış. Asıl kavanozdaki bal da tertemiz çıkmış." },
      { img: "s4_final", hareket: "kb-nuri", konusan: "nuri",
        metin: "Üç gün sonra, yine yaylada. Küçük hanım, balın benim olmadığını ilk kaşıkta anladım; ama nereden geldiğini sen buldun. Bu kavanoz senin. Kırmızı yününü de kendi düğümümle ben bağladım." },
      { img: "s4_final", hareket: "kb-ayse2", konusan: "zehra",
        metin: "Cem'e doğruyu söylemek zor geldi; ama kaydı gösterince gerçeği bulmamıza yardım etti. Selçuk ise bir yalanı saklamak için daha büyüğüne girişti, sonunda hepsi ortaya çıktı. Doğru söz geç de kalsa yol açar Ayşe Sümeyra; saklanan yalan ise yükünü büyütür." }
    ]
  },

  /* ---------- YERLER ---------- */
  yerler: [
    { id: "sofra", ad: "Yayla Sofrası", img: "e4_sofra", asama: 1,
      metin: "Nuri Dede'nin bahçesindeki uzun sofra. Çay bardakları yarım kalmış, mısır ekmeği soğumuş. Açık renkli çiçek balı ile petekli bal yerinde duruyor. Ortadaki koyu kavanozun yeri boş; örtüde yuvarlak, yapışkan bir halka kalmış.",
      deliller: ["zehra_not", "sofra_adet", "ferda_foto", "doktor_mesaj"] },
    { id: "serender", ad: "Serender", img: "e4_serender", asama: 1,
      metin: "Dört uzun ayak üstünde duran ahşap ambar. Ayakların tepesindeki yassı taşlar, fareler tırmanamasın diye. Penceresi yok; tek kapısında asma kilit var. Sevim Hanım hastaneye inmeden önce kendi anahtarını Zehra Teyze'ye bıraktı.",
      deliller: ["karsilastir", "serender_ic", "anahtarlar"] },
    { id: "istasyon", ad: "Teleferik İstasyonu", img: "e4_istasyon", asama: 1,
      metin: "Yaylanın kenarındaki küçük istasyon. Teller sisin içinde kayboluyor. Rasim Usta her seferi, her yolcuyu, her koliyi defterine yazar. Yol kapalı olduğundan yayladan inmenin başka yolu yok.",
      deliller: ["yuk_defteri", "rasim", "heyelan"] },

    { id: "cemoda", ad: "Cem'in Odası", img: "e4_cem_oda", asama: 2,
      metin: "Evin üst katında, penceresi arılığa bakan küçük bir oda. Masada açık bir dizüstü bilgisayar, kolları katlanmış beyaz bir dron ve kumandası. Kenan Bey ve Zehra Teyze'yle birlikte buradasınız. Cem kumandayı size kendisi uzatıyor, gözünü yerden kaldırmadan.",
      deliller: ["dron_kayit", "dede_notu", "orhan_mesaj"] },
    { id: "kooperatif", ad: "Bal Kooperatifi", img: "e4_kooperatif", asama: 2,
      metin: "Taş bir binada kooperatifin deposu. Raflarda yüzlerce aynı kavanoz, bal süzme makinesi, masada bir mühür. Duvarda üç yeşil iş yeleği asılı; kooperatife gelen her işçi bunları giyebilir. Kenan Bey eldivenlerini takıp her şeyi size o gösteriyor.",
      deliller: ["numune_kolisi", "bant_defteri", "anahtar_dolabi"] },
    { id: "arilik", ad: "Nuri Dede'nin Arılığı", img: "e4_arilik", asama: 2,
      metin: "Yamaçta mavi, sarı, kırmızı boyalı kovanlar. Arılar orman güllerinin arasında vızıldıyor. Kovanların yanındaki küçük kulübe Nuri Dede'nin çalışma yeri.",
      deliller: ["nuri_defter", "arilik_pano"] },

    { id: "yol", ad: "Köprü Yolu", img: "e4_kopru", asama: 3,
      metin: "Nuri Dede'nin evinden kooperatife giden patika, derenin üstündeki eski taş köprüden geçer. Selçuk Bey 13.20'de sedye almaya bu yoldan koştu. Kenan Bey ve Zehra Teyze yanında; Uzman Çavuş Emre kooperatifin önünde Selçuk Bey'le birlikte.",
      deliller: ["kovanlar", "botlar", "sefer_1800"] }
  ],

  /* ---------- İFADELER ---------- */
  ifadeler: [
    { kisi: "zehra", asama: 1, baslik: "Zehra Teyze anlatıyor",
      soru: [
        ["Yarışma kavanozunu en son ne zaman gördünüz?", "Sabah 10.30'da Nuri Bey hepimizi serendere götürdü. Kavanozu raftan alıp gösterdi; 10.32'de elindeyken fotoğrafını çektim. Kapağında, yarışmada masadan düştüğü günden kalma bir ezik vardı. Sonra kavanozu rafa koydu. Biz misafirler kapının önünde konuşurken raf hep gözümün önündeydi; içeri kimse girmedi, kavanoza kimse dokunmadı. 10.45'te Sevim kapıyı asma kilitle kilitledi; yanındaydım."],
        ["Sonra ne yaptınız?", "10.50'den 12.25'e kadar Sevim'le mutfakta sofrayı hazırladık; Sevim bir an bile yanımdan ayrılmadı. Sen de bizimleydin, mısır ekmeğini sen kestin. 12.30'da Nuri Bey “Yarışma balını getir” dedi. Sevim kilidi anahtarıyla açtı, kırmızı yünlü kavanozu raftan alıp getirdi. “Kilit kilitliydi, her şey yerindeydi” dedi."],
        ["Kavanoz sofradayken ne oldu?", "12.30'dan 13.00'e kadar sofranın ortasında, herkesin gözü önünde durdu; kimse elini sürmedi. 13.00'te Nuri Bey açtı, ilk kaşığı aldı, “Bu benim balım değil, kimse yemesin!” deyip kapattı. Ondan başka kimse yemedi. 13.20'de fenalaşınca hepimiz ona koştuk; o kargaşada kavanoza kimse bakmadı."]
      ] },
    { kisi: "sevim", asama: 2, baslik: "İfade tutanağı · telefonla, hastaneden",
      soru: [
        ["Serenderin anahtarları kimde?", "Bir tane benim belimdeki halkadaydı; onu inerken Zehra'ya bıraktım. Bir tane babamın cebinde, o da burada, hastanede. Bir de yedek var: bal hasadında kooperatifin ekibi girebilsin diye kooperatifin anahtar dolabında durur."],
        ["12.30'da kavanozu alırken bir şey dikkatinizi çekti mi?", "Kırmızı yünlü kavanoz rafta, her zamanki yerindeydi. Acele ettim, dikkatli bakmadım. Keşke baksaydım..."],
        ["Babanız Cem'le tartışmış mı?", "Dün akşam tartıştılar. Orhan Bey arazimizi otel yapmak için istiyor; Cem “Satalım dede, rahat edersin” dedi. Babam kızdı. Ama Cem dedesini çok sever, ona kötülük etmez."]
      ] },
    { kisi: "cem", asama: 2, baslik: "İfade tutanağı",
      soru: [
        ["11.00 ile 12.30 arasında neredeydin?", "Odamdaydım. Uyuyordum. Gece geç yatmıştım; hiçbir şey görmedim, hiçbir şey duymadım. 12.20 gibi sofraya indim."],
        ["Dedenle neden tartıştınız?", "Orhan Bey araziyi almak istiyor; ben de “Satarsak dedem yorulmaz” dedim. Dedem “Arılarımı satmam” dedi. Ben de vazgeçtim zaten."],
        ["Dronun var mı?", "Var bir tane... Ama dedem arılığın üstünde uçurmama izin vermiyor. Ben de uçurmuyorum."]
      ] },
    { kisi: "orhan", asama: 2, baslik: "İfade tutanağı", ekler: ["yarisma_sonuc"],
      soru: [
        ["Sabah neredeydiniz?", "11.20'den 11.55'e kadar teleferik istasyonundaydım. Altı koli balımı aşağı gönderdim, Rasim Usta'nın defterine imza attım. Sonra sofraya geldim, saat 12.00 gibi."],
        ["Nuri Bey'le aranız nasıl?", "Geçen yıl yarışmada ikinci oldum, o birinci. Kızgınlıkla “Hakem kayırdı” dedim. Yanlış söyledim; balı gerçekten iyiydi. Arazisini de almak istedim, satmadı. Ben ticaret yaparım; kimseye zarar vermem."],
        ["Sofradaki kavanoza dokundunuz mu?", "Hayır. Nuri Bey “Kimse yemesin” deyince hiçbirimiz elimizi sürmedik. O fenalaşınca sedyeyi Cem'le ben taşıdım."]
      ] },
    { kisi: "selcuk", asama: 2, baslik: "İfade tutanağı",
      soru: [
        ["11.00 ile 12.00 arasında neredeydiniz?", "Kooperatifteydim; 15 Temmuz'da hazırladığım numune kolisini Ferda Hanım'a teslim için ayırdım, kâğıtlarını yazdım. Tek başımaydım. Hiç dışarı çıkmadım. 12.05'te sofraya geldim."],
        ["Kavanozların bantlarını kim kullanır?", "Bandı kavanoza biz yapıştırırız. Bant toplarını kasada kilitli tutarım, kasanın anahtarı yalnız bende. Hangi topun kime gittiğini deftere yazarım; düzen önemli."],
        ["Nuri Bey'le aranız nasıl?", "Çok iyi! O bizim yaylanın gururu. Kooperatifin bütün balını ona danışırız."],
        ["Nuri Bey fenalaşınca ne yaptınız?", "Kooperatife koştum, ilk yardım dolabından sedyeyle battaniyeyi getirdim. 13.30'da geri döndüm. Sofradaki kavanozu görmedim; aklımda o mu vardı?"]
      ] },
    { kisi: "ferda", asama: 2, baslik: "İfade tutanağı",
      soru: [
        ["Yaylaya neden geldiniz?", "Çalıştığım market zinciri Sislidere Kooperatifi'nden yılda yirmi ton bal almak istiyor. Sözleşme bugün imzalanacaktı. Ben de katalog için fotoğraf çekiyorum."],
        ["Sabah neredeydiniz?", "11.00'den 12.30'a kadar sofrada Nuri Bey'le oturdum; bana bal anlattı. Bir ara “Sözleşmeyi imzalamadan önce, yemekten sonra size söyleyeceklerim var” dedi. Ne olduğunu söylemedi."],
        ["Kavanozun fotoğrafını ne zaman çektiniz?", "12.50'de, katalog için. Fotoğrafı Zehra Hanım'a da gönderdim. Kavanoz sofraya geldiğinden beri tam karşımdaydı; kimse elini sürmedi."]
      ] }
  ],

  /* ---------- DELİLLER ---------- */
  deliller: {
    zehra_not: { ad: "Zehra Teyze'nin notları", tur: "el", ikon: "📝",
      baslik: "Sofra · 17 Temmuz",
      satirlar: [
        "12.30  Sofraya oturduk. Üç kavanoz: çiçek balı (açık renk), yarışma balı (koyu, kırmızı yünlü), petekli bal.",
        "12.35  Çiçek balından yiyenler: ben, Ayşe, Ferda Hanım, Selçuk Bey.",
        "12.40  Petekli baldan yiyenler: Orhan Bey, Cem, Sevim.",
        "13.00  Koyu kavanozu Nuri Bey açtı, ilk kaşığı o aldı. “Bu benim balım değil, kimse yemesin!” Kapattı.",
        "13.20  Nuri Bey'in başı döndü, benzi sarardı, nabzı yavaş. 112'yi aradım.",
        "13.40  Teleferikle indiler, Sevim yanında.",
        "Bize hiçbir şey olmadı. Çiçek balı da petekli bal da hâlâ masada."
      ] },
    sofra_adet: { ad: "Yayla sofrasının âdeti", tur: "pano", ikon: "🍯",
      baslik: "İLK KAŞIK USTANIN",
      metin: "Sislidere'de bal ustası yeni kavanozunu açınca ilk kaşığı kendisi alır, tadına bakar; “olmuş” derse misafirlere sunar. Yaylada bunu herkes bilir. Usta kendi balının tadını, insanın kendi el yazısını tanıdığı gibi tanır." },
    ferda_foto: { ad: "Ferda Hanım'ın fotoğrafı (12.50)", tur: "foto", ikon: "📷", img: "e4_sofra",
      bilgi: "Ferda Hanım'ın tableti · 12.50 · katalog için",
      not: "Çiçek balıyla petekli balın kâğıt bantları yırtılmış; onlar 12.35'te açılmıştı. Ortadaki koyu kavanozun bandı sağlam, kırmızı yün iple bağlı. Bu fotoğrafın büyütülmüş hâli serenderdeki karşılaştırmada, sabahki fotoğrafın yanında." },
    doktor_mesaj: { ad: "Zehra Teyze'nin telefonu", tur: "mesaj", ikon: "📱", kisi: "Dr. Elif Şahin · Acil Servis", sahip: "Zehra Teyze",
      mesajlar: [
        { kim: "o", saat: "14.05", metin: "Zehra Hanım, Nuri Bey geldi. Bilinci açık, konuşuyor. Tansiyonu düşük, kalbi yavaş atıyor; yakından izliyoruz." },
        { kim: "o", saat: "14.07", metin: "Tedaviye başladık. Ama içinde ne olduğunu kesin bilmemiz lazım; başka yiyen olup olmadığını da sormalıyım. Kavanozdan numune görmeden ne olduğunu söyleyemeyiz." },
        { kim: "ben", saat: "14.07", metin: "Ondan başka kimse yemedi doktor hanım. Kendisi “kimse yemesin” deyip kapattı." },
        { kim: "ben", saat: "14.08", metin: "Kavanoz sofradan kayboldu doktor hanım. Arıyoruz." },
        { kim: "o", saat: "14.10", metin: "Bulursanız kimse açmasın, tatmasın, koklamasın, eline almasın. Jandarma kapalı bir kaba koyup bize göndersin. Laboratuvar bu gece bakabilir; ne kadar erken, o kadar iyi." }
      ] },

    karsilastir: { ad: "İki fotoğrafı karşılaştır", tur: "farkbul", ikon: "🔍", cizim: "kavanoz",
      ust: "Solda Zehra Teyze'nin sabah 10.32'de serenderde çektiği fotoğraf: Nuri Dede'nin elindeki yarışma kavanozu. Sağda Ferda Hanım'ın öğlen 12.50'de sofrada çektiği fotoğraf. Aşağıdan bir parça seç; iki fotoğrafta o parça büyür. Aynı mı, farklı mı, sen karar ver.",
      sol: { etiket: "Sabah 10.32 · serender", varyant: "asil" },
      sag: { etiket: "Öğlen 12.50 · sofra", varyant: "sahte" },
      parcalar: [
        { id: "ezik", ad: "Kapağın üstü", fark: true,
          solT: "Kapağın üstünde, sağa yakın göçük bir ezik var.", sagT: "Kapağın üstü dümdüz, hiç ezik yok." },
        { id: "dugum", ad: "Yün düğümü", fark: true,
          solT: "Kırmızı yün iki ilmekli bir fiyonkla bağlanmış: Nuri Dede'nin arıcı düğümü.", sagT: "Kırmızı yün tek bir düğümle bağlanmış, ilmek yok, iki ucu düz sarkıyor." },
        { id: "bant", ad: "Boğazdaki bant", fark: true,
          solT: "Bantta “No 0147” yazıyor.", sagT: "Bantta “No 0174” yazıyor; rakamların yeri değişmiş." },
        { id: "kenar", ad: "Kapağın kenarı", fark: true,
          solT: "Kapağın sağ kenarı pürüzsüz, altın sarısı.", sagT: "Kapağın sağ kenarında bir çizik var; çiziğin içinden yeşil boya görünüyor." },
        { id: "etiket", ad: "Arılı etiket", fark: false,
          solT: "Krem renkli etiket, ortasında bir arı resmi.", sagT: "Aynı etiket, aynı arı." },
        { id: "bal", ad: "Balın rengi", fark: false,
          solT: "Koyu kestane rengi bal.", sagT: "Aynı koyu kestane rengi." }
      ],
      bitti: "🔍 4 fark bulundu: sofradaki kavanoz yarışma kavanozu DEĞİL!",
      not: "Dört fark! Sofradaki kavanoz, sabah Nuri Dede'nin elinde duran yarışma kavanozu değil. Biri ona benzetilmiş başka bir kavanozu yarışma kavanozunun yerine koymuş. Altın rengi boyanın altında yeşil bir kapak var." },
    serender_ic: { ad: "Serenderin içi", tur: "foto", ikon: "🏚️", img: "e4_serender_ic",
      bilgi: "Serenderin içi · 14.35 · Kenan Bey kapı eşiğinden çekti; içeri girilmedi",
      not: "Ortadaki rafta koyu kestane balları dizili. Sıranın ortasında bir kavanozluk boşluk var: yarışma kavanozunun durduğu yer. Sevim Hanım 12.30'da kırmızı yünlü kavanozu oradan almıştı." },
    anahtarlar: { ad: "Serenderin anahtarları", tur: "kart", ikon: "🔑",
      ust: "SERENDERİN ÜÇ ANAHTARI",
      alt: "1) Sevim Hanım'ın belindeki halkada (şimdi Zehra Teyze'de)  ·  2) Nuri Dede'nin cebinde (hastanede)  ·  3) Yedek: kooperatifin anahtar dolabında, bal hasadında kooperatif ekibi girebilsin diye. Kenan Bey kilide baktı: zorlanmamış, kırılmamış; anahtarla açılıp kapanmış." },

    yuk_defteri: { ad: "Teleferik defteri", tur: "kayit", ikon: "🚡",
      baslik: "SİSLİDERE TELEFERİĞİ · 17 TEMMUZ",
      alt: "Rasim Usta'nın defteri",
      sutun: ["Saat", "Yön", "Yolcu / yük", "İmza"],
      satir: [
        ["08.30", "Yukarı", "Zehra Aydın, Ayşe Sümeyra (2 yolcu)", "R."],
        ["09.15", "Yukarı", "Ferda Aksu (1 yolcu)", "R."],
        ["11.20", "Aşağı", "Kayalı Bal · 3 koli (yalnız yük)", "Orhan Kayalı üstte bekledi"],
        ["11.45", "Aşağı", "Kayalı Bal · 3 koli (yalnız yük)", "O. Kayalı (imza, 11.55)"],
        ["13.40", "Aşağı", "Nuri Karaca (hasta), Sevim Karaca", "R."],
        ["14.30", "Yukarı", "Kenan Öztürk ve Uzman Çavuş Emre (Jandarma)", "R."]
      ],
      dip: "Yol 16 Temmuz gecesi heyelanla kapandı. Sefer saat başı ve gerektikçe yapılır; son sefer 18.00." },
    rasim: { ad: "Rasim Usta anlatıyor", tur: "sohbet", ikon: "🚡", img: "e4_istasyon",
      satirlar: [
        ["ayse", "Rasim Usta, Orhan Bey sabah burada mıydı?"],
        ["rasim", "Buradaydı kızım. Yirmi geçe geldi, altı kolisini iki seferde indirdim. Elli beşe kadar başımda durdu, kolileri tek tek saydı; bir dakika bile ayrılmadı. Defterime de imza attı."],
        ["ayse", "Sabahtan beri başka kim indi?"],
        ["rasim", "Heyelandan beri aşağıya giden tek yol bu tel. Defterde ne yazıyorsa o: bugün yukarıdan aşağı yolcu olarak yalnız Nuri Abi'yle Sevim indi; Orhan Bey'in kolileri yalnız yük olarak indi, kendisi burada kaldı."],
        ["ayse", "Son teleferik kaçta?"],
        ["rasim", "Akşam altıda. Ondan sonra sabaha kadar durur; gece sis basınca tele çıkılmaz."]
      ] },
    heyelan: { ad: "İstasyondaki duyuru", tur: "duyuru", ikon: "⚠️",
      satirlar: ["YOL DURUMU", "SİSLİDERE YAYLA YOLU KAPALI", "16 TEMMUZ GECESİ HEYELAN", "AÇILMASI 2-3 GÜN SÜREBİLİR", "YAYLAYA ULAŞIM YALNIZ TELEFERİKLE"],
      notDuyuru: "İstasyonun panosuna asılmış. Rasim Usta: “Yolun yarısı göçtü; yürüyerek de inilmez.”" },

    dron_kayit: { ad: "Cem'in dron kaydı", tur: "kamera", ikon: "🛸",
      kareler: [
        { kam: "DRON · kalkıştan sonra", saat: "17.07.2027  11:33:10", img: "e4_dron1" },
        { kam: "DRON · serender üstü", saat: "17.07.2027  11:40:22", img: "e4_dron2" },
        { kam: "DRON · alçaldı", saat: "17.07.2027  11:43:05", img: "e4_dron3" }
      ],
      not: "Kumandanın kaydında: “Kullanıcı: Cem K. · uçuş 11.32–11.48 · kalkış ve dönüş: oda penceresi”. 11.33'te sofra görünüyor: başında yalnız Nuri Dede ve Ferda Hanım oturuyor. 11.40'ta yeşil yelekli, kısa kahverengi saçlı, omzunda bez çanta olan bir adam serenderin kilidini anahtarla açıyor. 11.43'te dron alçalmış: adam kapıyı kapatırken vızıltıya dönüp yukarı bakıyor; yüzü seçiliyor. Kişiler sekmesindeki portrelerle karşılaştır." },
    dede_notu: { ad: "Cem'in kapısındaki kâğıt", tur: "not", ikon: "📄",
      baslik: "Dedesinin el yazısı, kapıya iğneyle tutturulmuş",
      satirlar: [
        "Cem oğlum,",
        "Arılığın üstünde o uçan makineyi uçurma.",
        "Arılar ürker, huysuzlanır.",
        "Söz verdin, unutma. — Deden"
      ] },
    orhan_mesaj: { ad: "Cem'in telefonu", tur: "mesaj", ikon: "📱", kisi: "Orhan Kayalı", sahip: "Cem",
      mesajlar: [
        { kim: "o", saat: "16.07 · 18.02", metin: "Cem, dedeni ikna edersen arazi için iyi para veririm. Otel yaylaya iş getirir." },
        { kim: "ben", saat: "16.07 · 22.10", metin: "Orhan Bey, dedem satmaz. Ben de artık bu konuyu konuşmak istemiyorum." }
      ] },

    numune_kolisi: { ad: "Ferda Hanım'ın numune kolisi", tur: "foto", ikon: "📦", img: "e4_kooperatif",
      bilgi: "Kooperatifin deposu · numune kolisi ve raflar",
      not: "Kooperatifin bütün kavanozlarının kapağı yeşil. Kolinin etiketi: “15 Temmuz · Ferda Hanım'a numune · 10 kavanoz · hazırlayan S. Demirtaş”. Kolide dokuz kavanoz duruyor. Bantlarında 0171'den 0180'e kadar numaralar var; yalnız 0174 yok." },
    bant_defteri: { ad: "Kooperatifin bant defteri", tur: "kayit", ikon: "🏷️",
      baslik: "KAVANOZ BANTLARI · DAĞITIM DEFTERİ",
      alt: "Bantları kooperatif bastırır; yarışmada jüriye de kooperatif vermiş",
      sutun: ["Tarih", "Numaralar", "Kime", "Ne için"],
      satir: [
        ["12.09.2026", "0101–0150", "Rize Bal Yarışması jürisi", "Yarışma kavanozları (Nuri Karaca'nınki: 0147)"],
        ["01.07.2027", "0151–0170", "Kooperatif rafı", "Satış kavanozları"],
        ["15.07.2027", "0171–0180", "Selçuk Demirtaş", "Ferda Hanım'a numune kavanozları"],
        ["—", "0181–0200", "Kasada", "Kullanılmadı"]
      ],
      dip: "Bant topları kasada kilitli durur; kasanın anahtarı başkandadır." },
    anahtar_dolabi: { ad: "Kooperatifin anahtar dolabı", tur: "kart", ikon: "🗝️",
      ust: "ANAHTAR DOLABI",
      alt: "Kancalarda: Depo · Kasa · Süzme odası · Serender (Nuri Karaca, yedek). Serender anahtarı yerinde asılı. Kenan Bey eldivenle alıp bakıyor: halkasında taze, yapışkan bir bal izi var. Dolap kilitsiz; kooperatife giren herkes açabilir." },

    nuri_defter: { ad: "Nuri Dede'nin defteri", tur: "el", ikon: "📒",
      baslik: "Arılık kulübesinde, açık duruyor",
      satirlar: [
        "15 Temmuz. Kooperatifin Ferda Hanım'a numune diye ayırdığı kavanozlardan üçünü (0171, 0172, 0173) açıp baktım, sonra yerlerine koydum.",
        "Kıvamı, kokusu, ısıtınca hâli... Üçüne de şeker şurubu katılmış. Elli yıllık arıcıyım, yanılmam. Yine de Ferda Hanım'dan laboratuvarda incelettirmesini isteyeceğim.",
        "16 Temmuz akşamı Selçuk'a söyledim: “Yarın sofrada Ferda Hanım'a ben söyleyeceğim.”",
        "Yalvardı, “Kooperatif batar” dedi. Yalanın üstüne iş kurulmaz dedim.",
        "Yarın yemekten sonra konuşacağım."
      ] },
    arilik_pano: { ad: "Arılıktaki tahta pano", tur: "pano", ikon: "🐝",
      baslik: "ARILIĞIMA HOŞ GELDİNİZ · Nuri Karaca",
      metin: "Arı, balın kokusunu çok uzaktan alır. Kapalı bir kavanozun dışına bile bal bulaşırsa arılar oraya üşüşür; o yüzden kavanozlarımı hep silerim. Köprü başındaki üç eski kütük kovan babamdan kalma. On yıldır içlerinde arı yok, hatıra diye duruyorlar; içleri kuru, ufalanmış çürük odun tozu dolu. Kapakları kolay açılır, çocuklar oynamasın." },

    yarisma_sonuc: { ad: "Yarışma sonuçları", tur: "belge", ikon: "🏆",
      baslik: "RİZE BAL YARIŞMASI 2026 · KESTANE BALI",
      satir: [
        ["1.", "Nuri Karaca · Sislidere (kavanoz bandı 0147)"],
        ["2.", "Orhan Kayalı · Kayalı Bal"],
        ["3.", "Hatice Yılmaz · Çamlık Yaylası"],
        ["Not", "Birinci kavanoz, tören masasından düşüp kapağı ezildiği hâliyle ustasına geri verildi."]
      ] },

    kovanlar: { ad: "Köprü başındaki kütük kovanlar", tur: "foto", ikon: "🪵", img: "e4_kopru",
      bilgi: "Köprü başı · 16.55 · Kenan Bey'in fotoğrafı",
      not: "Üç eski kütük kovan. Soldaki ve sağdaki sessiz. Ortadakinin çevresinde arılar dönüyor; kapağının aralığından yeşil bir bez ucu görünüyor, bezden ince, koyu bir bal izi aşağı sızmış." },
    botlar: { ad: "Selçuk Bey'in botları", tur: "foto", ikon: "🥾", img: "e4_bot",
      bilgi: "Kooperatifin kapısı · 16.45 · Kenan Bey'in fotoğrafı",
      not: "Selçuk Bey'in kapının önüne çıkardığı çamurlu botlar. Burunlarında ve paçalarda açık renkli, ufalanmış çürük odun tozu var; bir burnunda yapışkan, koyu bir bal lekesi. İki arı lekenin üstünde dolaşıyor." },
    sefer_1800: { ad: "18.00 seferinin kaydı", tur: "fis", ikon: "🎫",
      satirlar: ["SİSLİDERE TELEFERİĞİ", "18.00 SEFERİ · YOLCU VE YÜK", "16.35 · Selçuk Demirtaş (yolcu)", "+ 1 koli · Kooperatif", "Not: “Koliyi son anda getireceğim.”", "R. Usta"],
      not: "Rasim Usta defterinin bu sayfasını telsizle okudu. Koli henüz istasyonda yok." }
  },

  /* ---------- GÖREVLER ---------- */
  gorevler: [
    { id: 1, ad: "Hangi Kavanoz", soruBaslik: "Nuri Dede'yi ne hasta etti?",
      giris: "Doktorlar bekliyor. Önce şunu kesinleştir: Nuri Dede fenalaşmadan önce hangi kavanozdan yedi, o kavanoz gerçekten onun yarışma kavanozu muydu, değilse ne zaman ve nasıl değiştirildi?",
      sorular: [
        { s: "Nuri Dede fenalaşmadan önce hangi kavanozdan bal yedi?",
          c: ["Açık renkli çiçek balından", "Petekli baldan", "Kırmızı yünlü koyu kavanozdan", "Hiçbirinden yemedi"], d: 2 },
        { s: "Sofradaki koyu kavanoz, Nuri Dede'nin yarışma kavanozu mu?",
          c: ["Hayır, başka bir kavanoz", "Evet, ta kendisi", "Evet, yalnız bandı yenilenmiş", "Fotoğraflardan anlaşılmaz"], d: 0 },
        { s: "Kavanoz ne zaman değiştirildi?",
          c: ["Geçen yıl, yarışmada", "12.30 ile 13.00 arasında, sofrada", "13.20'den sonra, kargaşada", "10.45 ile 12.30 arasında, serenderde"], d: 3 },
        { s: "Kilide ve anahtar kartına göre kapı en olası nasıl açıldı?",
          c: ["Kilit kırılarak", "Üç anahtardan biriyle", "Kapı menteşesinden sökülerek", "Kapı hiç kilitlenmemişti"], d: 1 }
      ],
      ipuclari: [
        "Zehra Teyze'nin notlarına bak: kim hangi kavanozdan yedi, kime bir şey oldu? Sonra yayla sofrasının âdetini oku.",
        "Serenderdeki karşılaştırmayı yap: sabah 10.32'deki fotoğrafla öğlen 12.50'deki fotoğrafın parçalarını tek tek büyüt. Kaç fark var?",
        "Zehra Teyze'nin ifadesinde saatlere bak: kavanoz en son ne zaman kesin göz önündeydi, kilit ne zaman kapandı, ne zaman açıldı? Sofradayken kimin gözü önündeydi? Anahtarlar kartında kilit için ne yazıyor?"
      ] },
    { id: 2, ad: "Şüpheliler", soruBaslik: "Kavanozu kim değiştirdi?",
      giris: "Beş kişinin ifadesi dosyanda. Üç yer daha açıldı: Cem'in odası, kooperatif ve Nuri Dede'nin arılığı. Herkesin 11.00 ile 12.30 arasında nerede olduğunu söylediğine bak; sonra bunu delillerle tek tek karşılaştır.",
      sorular: [
        { s: "Cem'in ifadesindeki hangi söz dron kaydıyla çelişiyor?",
          c: ["“Dedemle arazi yüzünden tartıştık.”", "“12.20 gibi sofraya indim.”", "“Orhan Bey araziyi almak istiyor.”", "“Odamdaydım, uyuyordum.”"], d: 3 },
        { s: "Orhan Bey 11.40'ta serendere giren adam olabilir mi?",
          c: ["Hayır, o saatte istasyondaydı", "Evet, sofradan kalkmış olabilir", "Evet, yeleği o da giyebilir", "Hayır, o saatte sofradaydı"], d: 0 },
        { s: "Sofradaki sahte kavanoz nereden geldi?",
          c: ["Kayalı Bal'ın kolilerinden", "Kooperatifin numune kolisinden", "Serenderdeki satış rafından", "Ferda Hanım'ın getirdiklerinden"], d: 1 },
        { s: "Kavanozu kim değiştirdi?",
          c: ["Cem Karaca", "Orhan Kayalı", "Selçuk Demirtaş", "Ferda Aksu"], d: 2 }
      ],
      ipuclari: [
        "Cem'in odasındaki dron kaydını kare kare izle; kumandanın kaydında kimin adı ve hangi saatler yazıyor? Cem'in ifadesini yeniden oku.",
        "Teleferik defterine ve Rasim Usta'nın anlattığına göre Orhan Bey 11.20 ile 11.55 arasında nerede? 11.43 karesindeki yüzü Kişiler sekmesindeki portrelerle karşılaştır.",
        "Karşılaştırmada kapağın çiziğinden ne renk göründü? Kooperatifin kavanozlarına, bant defterine ve numune kolisine bak: 0174 kimin hazırladığı koliden eksik? Kimin “hiç dışarı çıkmadım” sözü dron kaydıyla çelişiyor? Nuri Dede'nin defterini de oku."
      ] },
    { id: 3, ad: "Kavanoz Nerede", soruBaslik: "Saat 17.00, son teleferik 18.00!",
      giris: "Sofradan kaybolan kavanoz bulunmalı: doktorlar onu bekliyor, Selçuk Bey de 18.00 teleferiğine bir koli yazdırdı. Kenan Bey nereye bakacağını senden duymak istiyor.",
      sorular: [
        { s: "Kenan Bey kavanozu bulmak için nereye bakmalı?",
          c: ["Kooperatifin deposuna", "Selçuk Bey'in 18.00 kolisine", "Derenin dibine", "Ortadaki eski kütük kovana"], d: 3 },
        { s: "Bunu en iyi hangi deliller gösteriyor?",
          c: ["Kovandaki arılar ve botlardaki toz", "Teleferik defteri ve 18.00 kolisi", "Ferda Hanım'ın fotoğrafı ve serender", "Dron kaydı ve anahtar dolabı"], d: 0 },
        { s: "Selçuk Bey yarışma kavanozunu neden değiştirdi?",
          c: ["Nuri Dede'nin birinciliğini kıskandığı için", "Nuri Dede'nin arazisini istediği için", "Şurup hilesi anlatılmasın diye", "Ferda Hanım'ın marketine kızdığı için"], d: 2 }
      ],
      ipuclari: [
        "Arılıktaki panoyu yeniden oku: arılar nereye toplanır? Köprü başındaki eski kovanların içi nasıl olmalı?",
        "Köprü başındaki fotoğrafta üç kovanı karşılaştır. Sonra botlardaki toza ve lekeye bak: o toz nereden gelmiş olabilir?",
        "Nuri Dede'nin defterinde 15 ve 16 Temmuz'a bak: Selçuk Bey neyin ortaya çıkmasından korkuyordu?"
      ] }
  ],

  /* ---------- ZAMAN ÇİZELGESİ (son ekran) ---------- */
  zaman: [
    ["15.07", "Nuri Dede, kooperatifin numune ballarına şeker şurubu katıldığını fark eder."],
    ["16.07", "Akşam bunu Selçuk'a söyler: “Yarın sofrada Ferda Hanım'a anlatacağım.” Gece heyelan yayla yolunu kapatır."],
    ["17.07 08.30", "Ayşe Sümeyra ile Zehra Teyze teleferikle yaylaya çıkar."],
    ["10.32", "Zehra Teyze yarışma kavanozunu fotoğraflar: ezik kapak, arıcı düğümü, 0147 numaralı bant."],
    ["10.45", "Sevim Hanım serenderi kilitler."],
    ["11.20", "Orhan Bey istasyonda kolilerinin başına geçer; 11.55'e kadar oradadır."],
    ["11.40", "Selçuk kooperatifin yedek anahtarıyla serendere girer; asıl kavanozu çantasına alır, yerine içine zararlı bir şey kattığı, kapağını boyadığı 0174 bantlı numune kavanozunu koyar. Cem'in yasak dronu onu kaydeder."],
    ["12.05", "Selçuk hiçbir şey olmamış gibi sofraya gelir."],
    ["12.30", "Sevim Hanım sahte kavanozu sofraya getirir; 12.50'de Ferda Hanım fotoğrafını çeker."],
    ["13.00", "Nuri Dede ilk kaşığı alır: “Bu benim balım değil, kimse yemesin!”"],
    ["13.20–13.30", "Nuri Dede fenalaşır. Selçuk “sedye getireyim” diye koşarken kavanozu alır, köprü başındaki boş kütük kovana saklar."],
    ["13.40", "Nuri Dede teleferikle hastaneye iner."],
    ["14.30", "Jandarma Komutanı Kenan Bey yaylaya çıkar."],
    ["16.35", "Selçuk 18.00 seferine kendini ve bir koli yazdırır."],
    ["17.20", "Kenan Bey kavanozu kovanda bulur."],
    ["17.35", "Asıl yarışma kavanozu Selçuk'un çekmecesinden çıkar; 17.45'te Selçuk boş koliyle istasyona gelir."],
    ["18.00", "Emre kavanozu son teleferikle hastaneye götürüp teslim eder. Laboratuvar akşam maddeyi bulur; doktorlar tedaviyi buna göre sürdürür, Nuri Dede tehlikeyi atlatır."]
  ]
};
