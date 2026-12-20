/* Kayıp Lale — vaka verisi (Dosya 2)
   Dedektif: Ayşe Sümeyra Enç (oyuncu "sen") */
(window.VAKALAR = window.VAKALAR || {})[2] = {
  no: 2,
  ad: "Kayıp Lale",
  adParca: ["Kayıp", "Lale"],
  dosyaNo: "2027/02",
  kapak: "s2_kapak",
  hava: "kar",
  girisAlt: "Karlı bir Bursa gecesi. Duvarda asılı duran bir ebru. Ve aynısı bir daha yapılamayan bir desen.<br>Bu sefer çalınan şey yerinde duruyor gibi görünüyor.",
  bulutEk: "b",
  ifadeTarihi: "06.02.2027",
  bitisBaslik: "Lale ebrusu bulundu!",
  kisilerAciklama: ["Şüphelilerin ifadeleri 1. görevden sonra Komiser Murat Bey'den gelecek. Şimdilik Zehra Teyze'yi dinleyebilirsin.", "İfadeleri delillerle karşılaştır. Cevaplara dokunursan işaretlenir."],
  digerleri: [
    ["p_hande", "Komiser Hande Yılmaz", "Üsküdar Emniyeti · telefonla yardım ediyor"],
    ["p2_murat", "Komiser Murat Kaya", "Bursa Emniyeti · karlı yollarda, yolda"],
    ["p2_saadet", "Saadet Ilgaz", "Ebrunun sahibi · Ebrucu Halim Efendi'nin torunu"],
    ["p_ayse", "Ayşe Sümeyra Enç", "Sen! Yarıyıl tatilinin son haftasında teyzenle Bursa'dasın."]
  ],
  gorevGrup: ["GÖREV 1 · SAHTE Mİ?", "GÖREV 2 · ŞÜPHELİLER", "GÖREV 3 · ASIL EBRU NEREDE?"],
  asama2: { bildirim: "📂 Yeni: 4 ifade ve 4 yer açıldı" },
  asama3: { yer: "sepet", bildirim: "⏱️ Saat 11.40! Çerçeve masasının sepetindesin." },
  belge: {
    ust: "MURADİYE EBRU KONAĞI",
    metin: "Bu belge, 6 Şubat sabahı sahtesiyle değiştirilen “Lale ile Sünbül” ebrusunu keskin gözü, sabrı ve dürüstlüğüyle bulan",
    imza2: ["Murat Kaya", "Komiser"],
    imza1: ["Zehra Aydın", "Sergi Danışmanı"],
    alt: "adına, konağımızın ve Saadet Ilgaz Hanım'ın minnetiyle verilmiştir."
  },
  defterOrnek: "Örnek:\n00.47  09 koduyla alarm kapandı...\n00.52  ?\nKim evden hiç çıkmadım diyor?",
  odak: { "kb-saadet": "30% 35%", "kb-ayse": "70% 40%", "kb-zehra": "40% 30%", "kb-kerem": "45% 40%", "kb-melike": "45% 35%",
    "kb-murat": "70% 25%", "kb-ayse2": "55% 45%", "kb-hasan": "40% 30%" },
  sohbetKisi: { ayse: ["p_ayse", "Sen"], hasan: ["p2_hasan", "Hasan Usta"], zehra: ["p_zehra", "Zehra Teyze"] },

  kisiler: {
    zehra:  { ad: "Zehra Aydın", rol: "Sergi danışmanı · teyzen", portre: "p_zehra" },
    saadet: { ad: "Saadet Ilgaz", rol: "Ebrunun sahibi · ustanın torunu", portre: "p2_saadet" },
    tarik:  { ad: "Tarık Günay", rol: "Çerçeve ustası · Gemlik", portre: "p2_tarik" },
    kerem:  { ad: "Kerem Aksoy", rol: "Sergi tasarımcısı, 26 yaşında", portre: "p2_kerem" },
    melike: { ad: "Melike Ersoy", rol: "Ebru sanatçısı · canlı gösteriler", portre: "p2_melike" },
    nihat:  { ad: "Nihat Sarıgül", rol: "Koleksiyoncu · İstanbul", portre: "p2_nihat" },
    murat:  { ad: "Komiser Murat Kaya", rol: "Bursa Emniyeti", portre: "p2_murat" },
    hasan:  { ad: "Hasan Usta", rol: "Belediye kar ekibi", portre: "p2_hasan" },
    hande:  { ad: "Komiser Hande Yılmaz", rol: "Üsküdar Emniyeti", portre: "p_hande" },
    ayse:   { ad: "Ayşe Sümeyra", rol: "Dedektif", portre: "p_ayse" }
  },

  /* ---------- SİNEMALAR ---------- */
  sinema: {
    giris: [
      { img: "s2_bursa", hareket: "kb-sag", efekt: "kar",
        metin: "Cuma akşamı, 5 Şubat. Bursa'ya lapa lapa kar yağıyor. Muradiye'nin dar sokaklarındaki eski konaklar yavaş yavaş beyaza bürünüyor." },
      { img: "s2_bursa", hareket: "kb-yakin", efekt: "kar",
        metin: "Zehra Teyze, Muradiye Ebru Konağı'ndaki “Su Üstünde Renkler” sergisinin danışmanı. Sen de yarıyıl tatilinin son haftasında onunla buradasın. Açılış yarın sabah saat on birde." },
      { img: "s2_saadet", hareket: "kb-yakin",
        metin: "Serginin en değerli parçası, Saadet Hanım'ın dedesi Ebrucu Halim Efendi'nin 1938'de yaptığı “Lale ile Sünbül” ebrusu. Üç hafta önce onu almaya gittiğinizde Saadet Hanım ebruyu kucağında tutmuştu." },
      { img: "s2_saadet", hareket: "kb-saadet", konusan: "saadet",
        metin: "Dedem derdi ki: “Ebru bir kere olur kızım. Su aynı suyu, boya aynı boyayı bir daha tutmaz.” Bu kâğıtta onun eli var. Sergiden sonra hemen bana geri getirin, olur mu?" },
      { img: "s2_salon", hareket: "kb-yakin",
        metin: "Cumartesi sabahı, 10.30. Açılışa yarım saat var. Misafirler gelmeye başlamış. Sen cebinden hiç çıkarmadığın büyüteçle lalenin yapraklarına bakıyorsun... ve kaşların havaya kalkıyor." },
      { img: "s2_salon", hareket: "kb-ayse", konusan: "ayse",
        metin: "Teyzeciğim... Bu lalenin rengi minicik minicik noktalardan yapılmış. Ebru böyle olmaz ki!" },
      { img: "s2_salon", hareket: "kb-zehra", konusan: "zehra",
        metin: "Ne diyorsun sen? ... Önce emin olalım; Saadet Hanım'a durumu sonra ben kendim anlatacağım. Misafirlere “bir eserde inceleme yapıyoruz” deyip açılışı erteliyorum. Hande Hanım'ı arıyorum." },
      { img: "s2_kapak", hareket: "kb-yakin", konusan: "hande", tel: true,
        metin: "Ayşe Sümeyra, yine sen! Bursa Emniyeti'nden Komiser Murat Bey'e haber verdim; ama kar yüzünden şehrin her yanında kaza var, ancak öğleye doğru yetişebilir. O gelene kadar gözün her yerde olsun. Yalnız şunu unutma: kimseyle tek başına yüzleşmek yok." },
      { baslik: true, metin: "Dedektif Ayşe Sümeyra Enç · Vaka Dosyası 2" }
    ],
    gorev1: [
      { img: "s2_salon", hareket: "kb-ayse2", konusan: "ayse",
        metin: "Duvardaki bir baskı. Asıl ebru perşembe akşamı yerindeydi. Bu gece, kar dindikten sonra, biri teknik ekibin koduyla içeri girip onu değiştirmiş." },
      { img: "e2_avlu", hareket: "kb-yakin", konusan: "zehra",
        metin: "Teknik ekip kodunu üç kişi biliyor: çerçeveci Tarık Bey, tasarımcımız Kerem ve ebrucumuz Melike Hanım. Üçü de şu an konakta, açılış için geldiler. Bir de Nihat Bey var; ebruyu satın almak için aylardır uğraşıyordu." },
      { img: "s2_kapak", hareket: "kb-yakin", konusan: "hande", tel: true,
        metin: "Murat Bey yoldan dördüyle de telefonda konuştu; ifadeleri dosyana gönderiyorum. Konağın önündeki sokağa, Kerem'in çalışma köşesine ve ebru atölyesine bak. Bir de sabah sokağı tuzlayan kar ekibiyle konuş." }
    ],
    gorev2: [
      { img: "s2_kerem", hareket: "kb-kerem", konusan: "kerem",
        metin: "Tamam, söyleyeceğim... Tarık Bey “paspartu penceresini kesmek için” tarama dosyasını istedi. Sözleşmede “kimseyle paylaşılmaz” yazıyordu, biliyordum. Yine de bağlantıyı gönderdim. Sonra korktum, kimseye diyemedim." },
      { img: "s2_kerem", hareket: "kb-zehra", konusan: "zehra",
        metin: "Önce saklamaya çalıştın Kerem, ama sonunda doğrusunu söyledin; bu önemli. Sözleşmeyi neden çiğnediğini Komiser Bey'e de kendin anlatacaksın." },
      { img: "s2_melike", hareket: "kb-melike", konusan: "melike",
        metin: "Ben de söyleyeyim: dün gece geri gelmem bunun içindi. Saadet Hanım dedesinin ebrusunu bize emanet etti. Teşekkür olsun diye ona kendi elimle bir lale ebrusu yapmak istedim. Sürpriz olacaktı." },
      { img: "s2_melike", hareket: "kb-ayse2", konusan: "ayse",
        metin: "Çok güzel olmuş... Hem bak, büyüteçle bakınca boyası bütün; hiç nokta yok. Gerçek ebru böyle." },
      { img: "e2_cerceve", hareket: "kb-yakin", konusan: "hande", tel: true,
        metin: "Tarık'a hiçbir şey belli etmeyin. Asıl ebru gece konaktan çıktı; şimdi nerede, onu bulmalıyız. Murat Bey nereye gideceğini bilmek istiyor." },
      { img: "e2_cerceve", hareket: "kb-yakin", konusan: "zehra",
        metin: "Asıl ebru nereye gitmiş olabilir ki? Tarık Bey sabah dokuzda geldiğinden beri hiç yanımdan ayrılmadı. Yalnız gelir gelmez önce çerçeve masasına gitti, bir kâğıdı yırtıp masanın altındaki sepete attı." },
      { img: "e2_cerceve", hareket: "kb-yakin", konusan: "ayse",
        metin: "Teyzeciğim, o kâğıt! Sabah gelir gelmez yırtıp atacağı kadar önemliyse ona bakmamız lazım. Melike Hanım onu salonda ışık ayarıyla oyalasın; biz birlikte sepete bakalım." }
    ],
    final: [
      { img: "e2_terminal", hareket: "kb-yakin",
        metin: "12.24. Komiser Murat Bey, terminal görevlisiyle birlikte 27 numaralı dolabı açtırıyor. İçinde gri bir karton dosya, dosyanın içinde ipek kâğıda sarılmış bir ebru..." },
      { img: "e2_terminal", hareket: "kb-yakin", konusan: "murat", tel: true,
        metin: "Lale ile Sünbül burada, sapasağlam. Dolabı 12.24'te açtırdık; alıcı yedi dakika sonra, 12.31'de geldi ve arkadaşlarımız onu karşıladı. Ayşe Sümeyra, biraz geç kalsak paket el değiştirmişti." },
      { img: "e2_terminal", hareket: "kb-yakin", konusan: "murat", tel: true,
        metin: "Tarık Bey de konakta her şeyi anlattı. Borçları varmış; internetten tanımadığı biri “Kimse fark etmez, baskı aslından ayırt edilmez” demiş, o da inanmış. Fark eden bir çocuğun büyüteci oldu." },
      { img: "s2_final", hareket: "kb-saadet", konusan: "saadet",
        metin: "Dedemin elinin değdiği kâğıt... Kızım, sen olmasan bunu bir daha göremezdim." },
      { img: "s2_final", hareket: "kb-murat", konusan: "murat",
        metin: "Hande Hanım bana senden bahsetmişti; abarttığını sanmıştım. Abartmamış. Avludaki iz, alarm kaydı, yırtık fiş... Hepsini sen birleştirdin." },
      { img: "s2_son", hareket: "kb-sag",
        metin: "Eksper Leyla Hanım asıl ebruyu yeniden inceleyip raporunu imzaladı. Açılış öğleden sonra saat üçte yapıldı; asıl ebru yine duvarında. Melike Hanım'ın lalesi de Saadet Hanım'ın kucağında; o da tek, o da bir daha yapılamaz." },
      { img: "s2_son", hareket: "kb-ayse2", konusan: "zehra",
        metin: "Taklit ne kadar benzerse benzesin, aslının yerini tutmuyor. Bir de şunu gördük: Kerem yanlışını sonunda açıkça söyledi; saklamayı seçenin planı ise bir çocuğun büyütecine takıldı. Değil mi Ayşe Sümeyra?" }
    ]
  },

  /* ---------- YERLER ---------- */
  yerler: [
    { id: "salon", ad: "Sergi Salonu", img: "s2_salon", asama: 1,
      metin: "Uzun, ahşap tavanlı salonda on iki ebru asılı. “Lale ile Sünbül” en güzel duvarda, kendi ışığının altında. Çerçevesi, camı, paspartusu yerinde. Uzaktan bakınca hiçbir şey eksik değil.",
      deliller: ["sahte_ebru", "uv_ebru", "eser_karti", "pano_ebru"] },
    { id: "ofis", ad: "Zehra Teyze'nin Ofisi", img: "e2_ofis", asama: 1,
      metin: "Konağın küçük bir odası Zehra Teyze'ye ofis olmuş. Masada kontrol listesi, beyaz pamuk eldivenler ve mor ışıklı bir fener. Duvar dibinde, kırmızı mühür bandı kesilmiş boş bir tahta sandık.",
      deliller: ["eksper_raporu", "kurulum_notu", "tarama"] },
    { id: "servis", ad: "Servis Kapısı", img: "e2_alarm", asama: 1,
      metin: "Avluya açılan ağır ahşap kapı. Yanında alarm paneli. Zehra Teyze: “Sabah 07.30'da alarmı ben kapattım. Kapı kilitliydi, zorlanmış bir yer yok.”",
      deliller: ["alarm_kaydi", "alarm_kodlari"] },
    { id: "avlu", ad: "Avlu", img: "e2_avlu", asama: 1,
      metin: "Avlunun eski ahşap kapısı kilitlenmez; asıl engel servis kapısı ve alarmdır. Bembeyaz karın üstünde, sokaktan servis kapısına uzanan izler var.",
      deliller: ["kar_izleri", "kar_raporu"] },

    { id: "sokak", ad: "Konağın Önündeki Sokak", img: "e2_sokak", asama: 2,
      metin: "Açılışa gelenlerin araçları sokağa park etmiş. Zehra Teyze tek tek söylüyor: “Beyaz kamyonet Tarık Bey'in, kırmızı küçük araba Melike Hanım'ın, yeşil arazi aracı Nihat Bey'in. Kerem'in arabası yok, her gün otobüsle gelir.”",
      deliller: ["lastikler"] },
    { id: "kerem", ad: "Kerem'in Çalışma Köşesi", img: "e2_kerem", asama: 2,
      metin: "Büyük bir ekran, bir dizüstü bilgisayar ve odanın yarısını kaplayan afiş yazıcısı. Ekranda lalenin dev bir yakın çekimi açık. Kerem sana bilgisayarını gösterirken eli titriyor.",
      deliller: ["paylasim_kaydi", "yazici_kaydi"] },
    { id: "atolye", ad: "Ebru Atölyesi", img: "e2_atolye", asama: 2,
      metin: "Melike Hanım'ın gösteri köşesi. Teknedeki koyu suyun üstünde yarım kalmış bir lale yüzüyor. İpte kurumaya asılmış ebrular sallanıyor.",
      deliller: ["melike_ebru", "ebru_nasil"] },
    { id: "karekibi", ad: "Kar Ekibi", img: "s2_hasan", asama: 2,
      metin: "Turuncu kar aracı köşede duruyor. Belediyenin kar ekibinden Hasan Usta termosundan çay dolduruyor. Zehra Teyze'yle birlikte yanına gidiyorsunuz.",
      deliller: ["hasan"] },

    { id: "sepet", ad: "Çerçeve Masasının Sepeti", img: "e2_sepet", asama: 3,
      metin: "Tarık Bey'in çalışma masasının altındaki hasır sepet. Talaş, paspartu kırpıntıları... ve en üstte yırtılmış dört küçük kâğıt parçası. Melike Hanım, Tarık Bey'i salonda ışık ayarıyla oyalıyor. Zehra Teyze eldivenlerini takıp parçaları masaya diziyor; sen yerlerini bulacaksın. Sonra hepsi bir zarfa konup Murat Bey'e verilecek.",
      deliller: ["yirtik_fis"] },
    { id: "kamyonet", ad: "Beyaz Kamyonet", img: "e2_sokak", asama: 3,
      metin: "Tarık Bey'in kamyoneti sokakta. İçine girmek yok; ama ön camın arkasında, herkesin görebileceği yerde bir fiş duruyor.",
      deliller: ["otopark_fisi"] }
  ],

  /* ---------- İFADELER ---------- */
  ifadeler: [
    { kisi: "zehra", asama: 1, baslik: "Zehra Teyze anlatıyor",
      soru: [
        ["Ebruyu en son ne zaman kesin olarak kontrol ettiniz?", "Perşembe akşamı 18.00'de. Sigorta eksperi Leyla Hanım bütün eserlere mor ışıkla tek tek baktı, raporunu yazdı. Sonra her eseri bir sandığa koyup sandıkları mühürledi."],
        ["Dün ebruyu kim astı?", "Akşam 20.30'da mühürlü sandığı ben açtım; mühür sağlamdı. Ebruyu Tarık Bey astı, ben başında durdum. Sonra camın arkasından büyüteçle baktım; boya, eksper raporundaki gibi bütündü, nokta yoktu. 21.30'da Tarık Bey çıktı, 21.40'ta alarmı kurup ben de çıktım."],
        ["Gece konakta kimse kalıyor mu?", "Hayır, bekçimiz yok. Gece alarm bekler. Avlunun eski kapısı zaten kilitlenmez; içeri girmek için servis kapısını açmak ve alarmı kapatmak gerekir."]
      ] },
    { kisi: "tarik", asama: 2, baslik: "İfade tutanağı", ekler: ["baski_siparis"],
      soru: [
        ["Cuma gecesi neredeydiniz?", "21.30'da konaktan çıktım, doğruca Gemlik'e, eve gittim. Bursa'ya otuz kilometre. Kar yüzünden yollar berbattı, zar zor vardım. Sabaha kadar evden hiç çıkmadım. Sabah dokuzda son ayarlar için buraya geldim."],
        ["Ebrunun tarama dosyası sizde var mı?", "Hayır. Neden olsun? Çerçeve ölçüsünü cetvelle alırım, dosyaya ihtiyacım yok."],
        ["Alarm kodunu biliyor musunuz?", "Teknik ekip kodunu biliyorum tabii, kurulum boyunca hep onunla girip çıktık. Ama dün geceden sonra hiç kullanmadım."]
      ] },
    { kisi: "kerem", asama: 2, baslik: "İfade tutanağı",
      soru: [
        ["Cuma gecesi neredeydiniz?", "19.40'ta sergi afişlerini bastım, 20.00'de otobüsle eve gittim. Ev arkadaşımla sabaha kadar katalogun son sayfalarına çalıştık. Arabam yok zaten."],
        ["Ebruyu kim taradı?", "Ben. 25 Ocak'ta, konakta, çok yüksek çözünürlükte taradım; en ince çizgisi bile görünüyor. Dosya sergi klasöründe duruyor."],
        ["Dosyayı kimseyle paylaştınız mı?", "Hayır. Sözleşmede yasak... Kimseyle paylaşmadım."]
      ] },
    { kisi: "melike", asama: 2, baslik: "İfade tutanağı",
      soru: [
        ["Cuma gecesi neredeydiniz?", "21.35'te çıktım. Sonra... 22.50'de geri geldim, teknik ekip koduyla girdim, atölyede çalıştım. 23.20'de çıktım. Kar hâlâ yağıyordu, arabamı zor çıkardım."],
        ["Neden geri döndünüz?", "Bitirmem gereken bir iş vardı. Ne olduğunu... şimdi söylemesem olur mu? Kimseye zararı yok, söz veriyorum."],
        ["Sergi salonuna girdiniz mi?", "Hayır. Atölyeden başka hiçbir yere gitmedim."]
      ] },
    { kisi: "nihat", asama: 2, baslik: "İfade tutanağı",
      ekler: ["otel_kaydi", "nihat_mesaj"],
      soru: [
        ["Cuma gecesi neredeydiniz?", "Otelimdeydim. 23.40'ta oda servisinden çorba istedim, sonra uyudum. Arabam sabaha kadar otelin otoparkındaydı; isterseniz sorun."],
        ["Ebruyu satın almak istediniz mi?", "İstedim, saklamıyorum. Saadet Hanım'a iki milyon teklif ettim. Kabul etmedi. Ben de dün gece teklifimi bir kez daha hatırlattım. Bu suç mu?"],
        ["Alarm kodunu biliyor musunuz?", "Ne kodu? Ben bu konağa yalnızca misafir olarak geldim."]
      ] }
  ],

  /* ---------- DELİLLER ---------- */
  deliller: {
    sahte_ebru: { ad: "Duvardaki ebru", tur: "foto", ikon: "🌷", img: "e2_ebru", raster: true,
      bilgi: "“Lale ile Sünbül” · salondaki çerçevenin içinden",
      not: "Büyüteci aç ve lalelerin üstünde gezdir. Ebruda boya kâğıda bütün hâlinde geçer. Burada ne görüyorsun?" },
    uv_ebru: { ad: "Mor ışıkla bak", tur: "uv", ikon: "🔦", img: "e2_ebru", parla: true,
      ust: "Zehra Teyze salonun ışıklarını söndürüyor ve sana mor ışıklı (UV) feneri veriyor. Resmin üstünde parmağını ya da fareni gezdir; fener nereye dokunursan orayı aydınlatır.",
      not: "Kâğıt mor ışıkta mavimsi beyaz parlıyor. Zehra Teyze: “Eksperin raporuna göre asıl ebrunun kâğıdı mor ışıkta mat kalmıştı. Bu kâğıt ise parlıyor. Yeni fabrika kâğıtlarının içinde beyazlatıcı olur; böyle parlamaları ondandır.”" },
    eser_karti: { ad: "Eser kartı", tur: "eser", ikon: "📜", img: "e2_ebru",
      satir: [
        ["Eser", "“Lale ile Sünbül” · çiçekli ebru"],
        ["Ustası", "Ebrucu Halim Efendi (1890–1968)"],
        ["Yılı", "1938, Bursa"],
        ["Ölçüsü", "48 × 68 cm"],
        ["Kâğıdı", "El yapımı, aharlı kâğıt (yüzü özel bir sıvıyla sıvanıp parlatılmış)"],
        ["Arkasında", "Ustanın mührü ve kurşun kalemle: “Saadet'e, dedesinden”"],
        ["Sahibi", "Saadet Ilgaz (ödünç)"]
      ] },
    pano_ebru: { ad: "Salondaki duvar panosu", tur: "pano", ikon: "🖼️",
      baslik: "EBRU: SU ÜSTÜNDE RESİM",
      metin: "Ebru, kâğıda fırçayla değil, suyun üstünden aktarılır. Usta, kitre denen bir bitki özüyle koyulaştırılmış suyla dolu bir tekneye boyaları serper, “biz” denen ince bir çubukla desen verir, sonra kâğıdı suyun üstüne yatırır. Boya kâğıda bütün hâlinde geçer. Su her seferinde başka türlü kıpırdadığı için hiçbir ebru ötekine benzemez; aynı ebru bir daha yapılamaz." },

    eksper_raporu: { ad: "Sigorta eksperinin raporu", tur: "belge", ikon: "📋",
      baslik: "EKSPER RAPORU · 4 ŞUBAT 2027 PERŞEMBE, 18.00",
      satir: [
        ["Eser", "Lale ile Sünbül (Eser no. 7)"],
        ["Büyüteçle", "Boya katmanı bütün, akışkan; tipik ebru dokusu"],
        ["Mor ışıkla (UV)", "Kâğıt mat ve sarımsı, parlamıyor; el yapımı eski kâğıt"],
        ["Arka yüz", "Usta mührü ve kurşun kalem notu yerinde"],
        ["Sonuç", "Eser asıldır. Sandığa konup mühürlendi (mühür no. 0731)."],
        ["Eksper", "Leyla Tan"]
      ] },
    kurulum_notu: { ad: "Zehra Teyze'nin kurulum notları", tur: "el", ikon: "📝",
      baslik: "Cuma, 5 Şubat · kurulum",
      satirlar: [
        "14.00  Duvar sensörleri takıldı (her esere bir tane). Sensör kaydı alarmla birlikte tutuluyor.",
        "19.00  Kar başladı. Melike Hanım atölyede.",
        "19.40  Kerem afişleri bastı, 20.00'de çıktı.",
        "20.30  7 numaralı sandığı açtım; mühür 0731 sağlam. Lale'yi Tarık Bey astı. Büyüteçle baktım: boya bütün, asıl.",
        "21.30  Tarık Bey çıktı. “Gemlik yolu kapanmadan gideyim.”",
        "21.35  Melike Hanım çıktı.",
        "21.40  Alarmı kurdum (01). Konakta kimse yok."
      ] },
    tarama: { ad: "Kerem'in taraması (25 Ocak)", tur: "foto", ikon: "🖥️", img: "e2_ebru",
      bilgi: "Dosya: lale_600dpi.tif · 25.01.2027 · asıl ebrunun taraması",
      not: "Bu, asıl ebrunun bilgisayardaki çok net taraması. Büyüteçle bak: boya nasıl görünüyor? Duvardakiyle karşılaştır." },

    alarm_kaydi: { ad: "Alarm ve sensör kaydı", tur: "kayit", ikon: "🚨",
      baslik: "ALARM PANELİ · OLAY KAYDI",
      alt: "Duvar sensörleri, alarm kurulu olmasa da her hareketi yazar",
      sutun: ["Saat", "Olay", "Kod / Yer"],
      satir: [
        ["21.40", "Alarm kuruldu", "Kod 01"],
        ["22.50", "Alarm kapatıldı", "Kod 09"],
        ["22.51", "Hareket", "Atölye"],
        ["23.20", "Alarm kuruldu", "Kod 09"],
        ["00.47", "Alarm kapatıldı", "Kod 09"],
        ["00.52", "Duvar sensörü 7", "Eser yerinden indirildi"],
        ["01.03", "Duvar sensörü 7", "Eser yerine asıldı"],
        ["01.12", "Alarm kuruldu", "Kod 09"],
        ["07.30", "Alarm kapatıldı", "Kod 01"]
      ],
      dip: "Duvar sensörü 7: “Lale ile Sünbül”. Gece başka hiçbir eserin sensörü kıpırdamamış." },
    alarm_kodlari: { ad: "Alarm kodları listesi", tur: "not", ikon: "🔢",
      baslik: "Kodlar (Zehra Teyze'nin listesi)",
      satirlar: [
        "01 · Zehra Aydın",
        "02 · Ferit Bey, konak müdürü (bu hafta Ankara'da, izinde)",
        "09 · Teknik ekip, kurulum süresince: Tarık Günay, Kerem Aksoy, Melike Ersoy",
        "Zehra Teyze: “09'u sergi açılınca iptal edecektim. Kodu bu üçünden başka kimse bilmez.”"
      ] },
    kar_izleri: { ad: "Kardaki izler", tur: "foto", ikon: "❄️", img: "e2_avlu",
      bilgi: "Avlu · Cumartesi 07.30 · Zehra Teyze'nin fotoğrafı",
      not: "Tek bir araç izi var: avlu kapısından girmiş, servis kapısının önünde durmuş, geri geri çıkmış. Bir sıra da bot izi: araçtan kapıya, kapıdan araca. İzlerin kenarları keskin; üstlerine hiç kar yağmamış." },
    kar_raporu: { ad: "Belediyenin kar bülteni", tur: "duyuru", ikon: "🌨️",
      satirlar: ["BURSA BÜYÜKŞEHİR · KAR BÜLTENİ", "5 ŞUBAT CUMA · OSMANGAZİ / MURADİYE", "KAR YAĞIŞI 19.00'DA BAŞLADI", "23.30'DA DURDU · KAR KALINLIĞI 15 CM", "KAR EKİPLERİ GECE BOYU ÇALIŞTI"],
      notDuyuru: "Belediyenin internet sayfasından. Zehra Teyze: “Kar 23.30'da durduysa, ondan önce açılan izlerin üstü karla dolar.”" },

    lastikler: { ad: "Araçların lastikleri", tur: "lastik", ikon: "🛞",
      iz: { desen: "dalga", genislik: "19,5 cm", ad: "Avludaki iz (Zehra Teyze'nin çizimi)" },
      araclar: [
        { id: "kamyonet", ad: "Beyaz kamyonet", renk: "#e9eef0", desen: "dalga", genislik: "19,5 cm", sahip: "Tarık Bey" },
        { id: "kirmizi", ad: "Kırmızı küçük araba", renk: "#c8372d", desen: "zikzak", genislik: "17,5 cm", sahip: "Melike Hanım" },
        { id: "yesil", ad: "Yeşil arazi aracı", renk: "#2f5a3c", desen: "blok", genislik: "26,5 cm", sahip: "Nihat Bey" }
      ],
      not: "Zehra Teyze sabah avludaki izi bozmadan yanına cetvel koyup tepeden fotoğraflamış, desenini de kâğıda çizmişti." },
    paylasim_kaydi: { ad: "Sergi klasörü paylaşım kaydı", tur: "kayit", ikon: "🔗",
      baslik: "SERGİ_ARŞİV / lale_600dpi.tif · ETKİNLİK",
      alt: "Kerem'in bilgisayarından",
      sutun: ["Tarih", "Saat", "Olay"],
      satir: [
        ["25.01", "16.12", "Kerem Aksoy dosyayı yükledi (612 MB)"],
        ["26.01", "10.05", "Kerem Aksoy indirme bağlantısı oluşturdu"],
        ["26.01", "10.06", "Bağlantı gönderildi: tarik.cerceve@…"],
        ["27.01", "22.48", "Dosya bağlantıdan indirildi · Gemlik"],
        ["06.02", "10.41", "Kerem Aksoy bağlantıyı sildi"]
      ],
      dip: "Ödünç sözleşmesi, madde 4: “Eserin yüksek çözünürlüklü görüntüsü kimseyle paylaşılmaz.”" },
    yazici_kaydi: { ad: "Afiş yazıcısının kaydı", tur: "kayit", ikon: "🖨️",
      baslik: "AFİŞ YAZICISI · SON İŞLER",
      sutun: ["Tarih", "Saat", "İş", "Kâğıt"],
      satir: [
        ["05.02", "19.40", "Sergi afişi, 70 × 100 cm (3 adet)", "Rulo afiş kâğıdı"],
        ["05.02", "19.52", "Yön levhaları (6 adet)", "Rulo afiş kâğıdı"],
        ["04.02", "11.20", "Eser etiketleri", "Rulo afiş kâğıdı"]
      ],
      dip: "Bu yazıcı yalnız rulo afiş kâğıdı basar; kalın sanat kâğıdı takılmaz. Gece hiç iş yok." },
    melike_ebru: { ad: "İpte kuruyan yeni ebru", tur: "foto", ikon: "🎨", img: "e2_atolye",
      bilgi: "İpteki en yeni ebru · köşesinde kurşun kalemle: “Saadet Hanım'a, emaneti için teşekkürle. M.E. 5 Şubat” · Yanındaki çalışma defterinde: “22.55 · Saadet Hanım'ın hediyesine başladım.”",
      not: "Lale deseni duvardakine benziyor ama aynısı değil; yaprakların kıvrımı da renklerin yeri de başka. Elle, suyun üstünde yapılmış." },
    ebru_nasil: { ad: "Melike Hanım anlatıyor", tur: "sohbet", ikon: "💬", img: "e2_atolye",
      satirlar: [
        ["ayse", "Melike Hanım, bir ebrunun aynısını yapabilir misiniz?"],
        ["melike", "Asla. Ben bile kendi ebrumun aynısını bir daha yapamam. Su her seferinde başka kıpırdar."],
        ["ayse", "Peki duvardaki gibi minik noktalar?"],
        ["melike", "Ebruda da boya benekleri olur ama her biri ayrı, düzensiz, suyun attığı yere düşer. Bilgisayardan basılan resimde ise bütün renkler aynı boyda, dizi dizi minik mürekkep noktalarından kurulur. Öyleyse o bir baskı."]
      ] },
    hasan: { ad: "Hasan Usta anlatıyor", tur: "sohbet", ikon: "🚛", img: "s2_hasan",
      satirlar: [
        ["hasan", "Ben her gece aynı yolu tuzlarım kızım; Muradiye'den gece biri gibi geçerim."],
        ["ayse", "Dün gece konağın avlusunda bir şey gördünüz mü?"],
        ["hasan", "Gördüm ya! Saat biri beş geçiyordu, radyoda haberler bitmişti. Avluda beyaz bir kamyonet, motoru çalışıyor, farları sönük. Gri iş ceketli bir adam, kucağında ince, büyük, yassı bir paketle kapıdan çıktı. Paketi kamyonetin arkasına koydu, sonra yine içeri girdi."],
        ["ayse", "Yüzünü gördünüz mü?"],
        ["hasan", "Kapıdan çıkarken arkası dönüktü. Ama kamyonete dönerken sokak lambasının altına girdi: kır saçlı, boynunda sarı bir mezura sallanıyordu. Akşamüstü konağın önünde bana el sallayan çerçeveci ustanın ta kendisiydi. Bu sefer el sallamadı."]
      ] },

    baski_siparis: { ad: "Baskı atölyesinin sipariş kaydı", tur: "fis", ikon: "🖨️",
      satirlar: ["RENK DİJİTAL BASKI · Osmangazi", "Sipariş no: 2027-0193", "Tarih: 28.01.2027  17.42", "Müşteri: T. Günay", "Dosya: lale_600dpi.tif", "Ölçü: 48 × 68 cm (birebir)", "Kâğıt: 300 gr mat sanat kâğıdı", "Adet: 1 · Teslim: 30.01.2027"],
      not: "Murat Bey yoldan, şehirdeki baskı atölyelerine Tarık Bey'in adını sordurmuş; biri bu kaydı göndermiş." },
    otel_kaydi: { ad: "Otel kayıtları", tur: "fis", ikon: "🏨",
      satirlar: ["ÇEKİRGE PALAS OTEL", "Oda 412 · N. Sarıgül", "Oda servisi: 23.40 (çorba)", "Oda kapısı kartı: 23.42 · sonra 08.55", "Otopark: araç giriş 18.20 · çıkış 09.50"] },
    nihat_mesaj: { ad: "Saadet Hanım'ın telefonu", tur: "mesaj", ikon: "📱", kisi: "Nihat Sarıgül",
      mesajlar: [
        { kim: "o", saat: "23.55", metin: "Saadet Hanım, teklifim hâlâ geçerli: iki milyon. Fikrinizi değiştirirseniz bir telefon yeter." },
        { kim: "ben", saat: "08.02", metin: "Nihat Bey, dedemin ebrusu satılık değil. Lütfen bir daha yazmayın." }
      ] },

    yirtik_fis: { ad: "Yırtık kâğıt parçaları", tur: "yapboz", ikon: "🧩",
      ust: "Dört parçayı doğru yerlerine koy. Bir parçaya dokun, sonra boş bir yere dokun. Yanlış yerdeki parçaya dokunursan geri gelir.",
      fis: ["BURSA ŞEHİRLERARASI OTOBÜS TERMİNALİ", "EMANET DOLABI", "Dolap no: 27 (büyük boy)", "Bırakış: 06.02.2027  08.10", "Süre: 6 saat (peşin ödendi)", "Dolap şifresi alıcıya mesajla"],
      elNot: "Alıcı 12.30'da gelip alacak",
      not: "Kâğıdın kenarına kurşun kalemle aceleyle bir not düşülmüş." },
    otopark_fisi: { ad: "Ön camdaki fiş", tur: "fis", ikon: "🅿️",
      satirlar: ["TERMİNAL OTOPARKI", "06.02.2027", "Giriş   07.58", "Çıkış   08.21", "Ücret   40,00 TL"],
      not: "Fiş camın arkasında, dışarıdan okunabiliyor. İçeri girmedin, hiçbir şeye dokunmadın." }
  },

  /* ---------- GÖREVLER ---------- */
  gorevler: [
    { id: 1, ad: "Sahte mi?", soruBaslik: "Duvardaki ebruya ne oldu?",
      giris: "Saadet Hanım ve misafirler bekliyor. Önce şunu kesinleştir: duvardaki ebru asıl mı, değilse ne zaman ve nasıl değiştirildi?",
      sorular: [
        { s: "Duvardaki ebrunun asıl olmadığını en açık ne gösteriyor?",
          c: ["Renkleri asıldakinden daha soluk", "Çerçevesi değiştirilmiş", "Büyüteçle bakınca desen minicik renkli noktalardan oluşuyor; bu bir baskı", "Kâğıdın köşesi yırtık"], d: 2 },
        { s: "Değiştirme ne zaman yapıldı?",
          c: ["Perşembe akşamı, eksper bakarken", "Cuma 20.30'da, ebru asılırken", "Cuma akşamı 22.50 ile 23.20 arasında", "Cumayı cumartesiye bağlayan gece, 00.47 ile 01.12 arasında"], d: 3 },
        { s: "Ebru indirilmeden hemen önce alarm nasıl kapatıldı?",
          c: ["Alarmın kablosu kesilerek", "Teknik ekibin 09 koduyla", "Zehra Teyze'nin 01 koduyla", "Alarm zaten kurulu değildi"], d: 1 },
        { s: "Avludaki izler ne söylüyor?",
          c: ["Yürüyerek geldi", "Kar yağarken geldi, izleri yarı yarıya doldu", "Kar durduktan sonra bir araçla avluya girdi", "Belediyenin kar aracıyla geldi"], d: 2 }
      ],
      ipuclari: [
        "Salondaki panoyu oku: ebruda boya kâğıda nasıl geçer? Sonra duvardaki ebruya ve Kerem'in taramasına büyüteçle bak; ikisini karşılaştır.",
        "Alarm gece 09 koduyla iki kez kapatılmış. Hangisinden sonra duvar sensörü 7 kıpırdamış?",
        "Kar kaçta durdu? İzlerin üstüne kar yağsaydı kenarları keskin kalır mıydı?"
      ] },
    { id: 2, ad: "Şüpheliler", soruBaslik: "Kim yaptı?",
      giris: "Dört kişinin ifadesi dosyanda. Dört yer daha açıldı: sokak, Kerem'in köşesi, ebru atölyesi ve kar ekibi. Önce herkesin gece nerede olduğunu söylediğine bak, sonra bunu delillerle tek tek karşılaştır.",
      sorular: [
        { s: "Kimin anlattığı gece hikâyesini deliller çürütüyor?",
          c: ["Kerem Aksoy", "Melike Ersoy", "Nihat Sarıgül", "Tarık Günay"], d: 3 },
        { s: "Avludaki keskin iz hangi araca ait?",
          c: ["Kırmızı küçük araba", "Beyaz kamyonet", "Yeşil arazi aracı", "Belediyenin kar aracı"], d: 1 },
        { s: "Sahte ebru nasıl yapıldı?",
          c: ["Melike Hanım elle bir kopyasını yaptı", "Konaktaki afiş yazıcısında basıldı", "Kerem'in paylaştığı tarama dosyası indirilip sanat kâğıdına bastırıldı", "Katalogdaki küçük fotoğraf büyütüldü"], d: 2 },
        { s: "Melike Hanım gece neden konağa döndü?",
          c: ["Ebruyu değiştirmek için", "Saadet Hanım'a teşekkür hediyesi olarak gizlice bir lale ebrusu yapmak için", "Alarmı denemek için", "Tarık Bey'e yardım etmek için"], d: 1 }
      ],
      ipuclari: [
        "Herkesin gece anlattığını bir delille karşılaştır: Nihat Bey'in aracının otopark kaydı, Melike Hanım'ın alarm saatleri, Hasan Usta'nın gördükleri... Kim “evden hiç çıkmadım” diyor?",
        "Sokaktaki araçların lastiklerine tek tek bak. Hangisinin deseni ve genişliği avludaki izle aynı?",
        "Kerem'in paylaşım kaydına bak: dosya kime gönderilmiş, nereden indirilmiş? Tarık Bey'in ifadesine eklenen baskı siparişini oku. Atölyedeki yeni ebrunun köşesindeki nota da bak."
      ] },
    { id: 3, ad: "Asıl Ebru Nerede", soruBaslik: "Saat 11.40, zaman daralıyor!",
      giris: "Asıl ebru gece konaktan çıktı. Şimdi nerede? Murat Bey yolda; ona nereye gideceğini söylemelisin.",
      sorular: [
        { s: "Komiser Murat Bey asıl ebruyu bulmak için nereye gitmeli?",
          c: ["Tarık Bey'in kamyonetine", "Gemlik'teki atölyesine", "Bursa Otobüs Terminali'ndeki 27 numaralı emanet dolabına", "Konağın deposuna"], d: 2 },
        { s: "Bu yeri ve dolap numarasını hangi delil veriyor?",
          c: ["Hasan Usta'nın gördüğü yassı paket", "Çerçeve masasının sepetinden çıkan yırtık emanet fişi", "Kerem'in yazıcı kaydı", "Nihat Bey'in mesajı"], d: 1 },
        { s: "Fişteki nota göre alıcı saat kaçta gelecek?",
          c: ["08.10", "12.30", "14.10", "18.00"], d: 1 }
      ],
      ipuclari: [
        "Sepetteki dört parçayı yapboz gibi birleştir. Ne tür bir fiş çıkıyor?",
        "Fişte dolabın numarası ve yeri yazıyor. Ön camdaki otopark fişi de Tarık Bey'in sabah nereye gittiğini doğruluyor.",
        "Kâğıdın kenarındaki kurşun kalem notunu oku. 14.10 neyin saati olurdu, 12.30 neyin?"
      ] }
  ],

  /* ---------- ZAMAN ÇİZELGESİ (son ekran) ---------- */
  zaman: [
    ["25.01", "Kerem asıl ebruyu çok yüksek çözünürlükte tarar."],
    ["26.01", "Tarık “paspartu için” dosyayı ister; Kerem, yasak olduğunu bile bile bağlantıyı gönderir."],
    ["27.01", "Tarık dosyayı Gemlik'te indirir; 28 Ocak'ta bir baskı atölyesinde sanat kâğıdına birebir boyda bastırır."],
    ["Per 18.00", "Eksper ebruyu mor ışıkla inceler: asıl. Sandık mühürlenir."],
    ["Cum 20.30", "Mühürlü sandık açılır; Tarık asıl ebruyu duvara asar."],
    ["22.50", "Melike sürpriz hediyesini yapmak için 09 koduyla atölyeye girer; 23.20'de çıkar."],
    ["23.30", "Kar durur. Melike'nin izleri çoktan karla dolmuştur."],
    ["00.47", "Tarık kamyonetiyle avluya girmiştir; alarm 09 koduyla kapatılır."],
    ["00.52", "Asıl ebruyu indirir, çerçeveyi açıp baskıyla değiştirir; 01.03'te yerine asar."],
    ["01.05", "Kar ekibinden Hasan Usta, yassı paketi kamyonete taşıyan Tarık'ı görür."],
    ["01.12", "Tarık alarmı yeniden kurar ve paketle uzaklaşır."],
    ["08.10", "Tarık asıl ebruyu terminaldeki 27 numaralı emanet dolabına bırakır."],
    ["09.00", "Konağa gelir; emanet fişini yırtıp çerçeve masasının sepetine atar."],
    ["10.30", "Ayşe Sümeyra büyüteçle baskının noktalarını görür."],
    ["12.24", "Murat Bey dolabı açtırır; 12.31'de alıcı karşılanır."]
  ]
};
