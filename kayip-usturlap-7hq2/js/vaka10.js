/* Kindî'nin Anahtarı — vaka verisi (Dosya 10)
   Dedektif: Ayşe Sümeyra Enç (oyuncu "sen") · İstanbul: müze, Üsküdar'da eski bir ev, Haliç'te eski tersane, buharlı vapur · yağmur
   ÇİZELGE: 1 Haziran harita arşivden çalındı · 21 Ağustos Onur haritayı Hoca'ya getirdi · 2 Eylül Zeynep fotoğrafı paylaştı ·
   14 Eylül Perşembe 17.20–17.32 Vahit saksı bıraktı · 17.55 Ragıp dükkânı kapattı · 18.22–18.26 Onur → Hoca · 18.41 Hoca gri araca bindi · 21.12 telefonu kapandı · 22.10 Ragıp dükkâna döndü ·
   15 Eylül 11.05–11.25 Hoca'nın telefonu açık (Ragıp yazdı) · 16 Eylül Cumartesi 08.50 birinci zarf müzede · 10.00 atölye · 10.55 Hoca'nın evi · 12.10 Onur ikinci zarfla · 12.35–13.05 Ragıp dükkânda (ifade 12.50) ·
   13.05 üçüncü mektubu Onur'a "at" diye verdi · 14.00 vapur düdüğü · 14.05 video geldi · 14.50 Onur anlattı · 15.20 iskele · 16.00 vapur kalktı · 16.09 bot çapanın önünde · 17.00 Ragıp yemeğe dönecekti.
   SES: 340 m/sn × 2 sn = 680 m. ŞİFRELER düz metinden çalışma anında üretilir (site/js/ek10.js); harf sayımı _yapim/araclar10/denetle10.js ile doğrulanır. */
(window.VAKALAR = window.VAKALAR || {})[10] = {
  no: 10,
  ad: "Kindî'nin Anahtarı",
  adParca: ["Kindî'nin", "Anahtarı"],
  dosyaNo: "2028/09",
  kapak: "s10_kapak",
  hava: "yagmur",
  girisAlt: "Kapının altından atılmış bir zarf. İçinde balıklar, anahtarlar, küçücük evler; tek bir harf yok.<br>Nihal Hoca “Gripim” diyor. Peki bu işaretler ne diyor?",
  bulutEk: "j",
  ifadeTarihi: "16.09.2028",
  bitisBaslik: "Mektup yerine ulaştı!",
  kisilerAciklama: ["Şimdilik Zehra Teyze'yi ve Zeynep'i dinleyebilirsin. Öteki ifadeler 1. görevden sonra Komiser Hande Hanım'dan gelecek.", "İfadeleri delillerle karşılaştır. Önemli gördüğün cevaba dokunursan işaretlenir."],
  digerleri: [
    ["p10_nihal", "Prof. Nihal Erguvan (Nihal Hoca)", "Şifre tarihi hocası · Zeynep'in anneannesi · kayıp"],
    ["p10_idris", "İdris Kaptan", "Haliç'in buharlı vapurunun kaptanı"],
    ["p_hande", "Komiser Hande Yılmaz", "Üsküdar Emniyeti · soruşturmayı o yürütüyor"],
    ["p_ayse", "Ayşe Sümeyra Enç", "Sen! Mektup senin adına yazılmış."]
  ],
  gorevGrup: ["GÖREV 1 · KİLİTLİ MEKTUP", "GÖREV 2 · KAPININ ARKASINDAKİ SES", "GÖREV 3 · VAPUR KALKMADAN"],
  asama2: { bildirim: "📂 Yeni: 5 ifade ve 5 yer açıldı" },
  asama3: { yer: "iskele", bildirim: "⏱️ Saat 15.20! Vapur 16.00'da kalkıyor." },
  belge: {
    ust: "HALİÇ TERSANESİ ARŞİVİ VE ŞİFRE ATÖLYESİ",
    metin: "Bu belge, anahtarı olmayan bir mektubu sayarak açan, kapının arkasındaki sesi tanıyan, bir düdüğün yolunu ölçüp hocasını yağmurlu bir pencerede bulan",
    imza2: ["Nihal Erguvan", "Şifre Tarihi Hocası"],
    imza1: ["Perran Uysal", "Tersane Arşivi Sorumlusu"],
    alt: "adına, bir bardak düzgün demlenmiş çayla birlikte verilmiştir."
  },
  defterOrnek: "Örnek:\nPerşembe 18.22  Hoca'yı kim aradı?\n18.41  Gri araç\n14.00  Düdük ... ?\n“Herkes” mi, “herkez” mi?",
  odak: {
    "kb-atolye-zehra": "16% 17%", "kb-atolye-ayse": "31% 20%", "kb-onur-onur": "71% 14%", "kb-onur-zehra": "16% 16%",
    "kb-iskele-hande": "40% 28%", "kb-iskele-ayse": "61% 33%", "kb-kurtarma-nihal": "69% 31%", "kb-camur-ragip": "41% 50%", "kb-camur-hande": "82% 14%",
    "kb-final-satilmis": "48% 38%", "kb-final-vahit": "38% 15%", "kb-final-nihal": "77% 40%"
  },
  sohbetKisi: { ayse: ["p_ayse", "Sen"], zehra: ["p_zehra", "Zehra Teyze"] },

  kisiler: {
    zehra:    { ad: "Zehra Aydın", rol: "Müze müdürü · teyzen", portre: "p_zehra" },
    zeynep:   { ad: "Zeynep Erguvan", rol: "Nihal Hoca'nın torunu · üniversite öğrencisi", portre: "p10_zeynep" },
    satilmis: { ad: "Satılmış Duman (Satılmış Efendi)", rol: "Apartmanın kapıcısı · 22 yıldır", portre: "p10_satilmis" },
    onur:     { ad: "Onur Bilir", rol: "Nihal Hoca'nın asistanı", portre: "p10_onur" },
    vahit:    { ad: "Prof. Vahit Sancar", rol: "Şifre tarihi hocası · Nihal Hoca'nın eski rakibi", portre: "p10_vahit" },
    ragip:    { ad: "Ragıp Elmas", rol: "Antikacı · Elmas Antika'nın sahibi", portre: "p10_ragip" },
    perran:   { ad: "Perran Uysal", rol: "Eski tersanenin arşiv sorumlusu", portre: "p10_perran" },
    nihal:    { ad: "Nihal Hoca", rol: "Şifre tarihi hocası", portre: "p10_nihal" },
    idris:    { ad: "İdris Kaptan", rol: "Buharlı vapurun kaptanı", portre: "p10_idris" },
    hande:    { ad: "Komiser Hande Yılmaz", rol: "Üsküdar Emniyeti", portre: "p_hande" },
    ayse:     { ad: "Ayşe Sümeyra", rol: "Dedektif", portre: "p_ayse" }
  },

  /* ---------- SİNEMALAR ---------- */
  sinema: {
    giris: [
      { img: "s10_atolye", hareket: "kb-sag", efekt: "yagmur",
        metin: "16 Eylül 2028, cumartesi. İstanbul'da yağmur. Müzede bugün Nihal Hoca'nın şifre atölyesi var: on çocuk, on kalem, on boş kâğıt. Masanın başındaki sandalye de boş." },
      { img: "s10_atolye", hareket: "kb-atolye-zehra", konusan: "zehra", efekt: "yagmur",
        metin: "Nihal Hoca bana üniversitede ders verdi. Kırk yıldır eski şifreleri çözer. Bir derse bir dakika geç kaldığını görmedim. Bugün kırk dakikadır yok." },
      { img: "s10_atolye", hareket: "kb-yakin",
        metin: "Sabah kapının altından bir zarf atılmış. İçinden iki kâğıt çıkıyor. Biri düz yazı: Hoca grip olmuş, gelemeyecekmiş. Öbüründe tek bir harf yok. Balıklar, anahtarlar, yapraklar, küçücük evler..." },
      { img: "s10_atolye", hareket: "kb-atolye-ayse", konusan: "ayse",
        metin: "Teyzeciğim, zarfın üstünde benim adım yazıyor! “Dedektif Ayşe Sümeyra için bulmaca.” Ama anahtarı yok. Hangi işaret hangi harf, hiçbir yerde yazmıyor." },
      { img: "s10_atolye", hareket: "kb-atolye-zehra", konusan: "zehra",
        metin: "Baharda sana söz vermişti: “Bir gün sana öyle bir mektup yazacağım ki anahtarını zarfa koymayı unutacağım.” Hoca hiçbir şeyi unutmaz. Grip olsa da yazmaz; arar, telefonda üç kere hapşırır, öyle söyler." },
      { img: "e10_calisma", hareket: "kb-yakin", konusan: "hande", tel: true,
        metin: "Telefonu kapalı, kapısını açan yok. Torunu Zeynep anahtarla gelmiş, ben de evdeyim. Siz de gelin. Belki bir şey yoktur. Ama kuralımız aynı, Ayşe Sümeyra: teyzenin yanından ayrılmak yok, eşyaya dokunmak yok. Sen bak, göster." },
      { img: "s10_kapak", hareket: "kb-yakin", konusan: "ayse",
        metin: "Kilitli kapıyı çilingir açar. Kilitli mektubu kim açar? Herhalde önce oturup sayan biri." },
      { baslik: true, metin: "Dedektif Ayşe Sümeyra Enç · Vaka Dosyası 10" }
    ],
    gorev1: [
      { img: "s10_atolye", hareket: "kb-atolye-ayse", konusan: "ayse",
        metin: "Hasta falan değilmiş! Deniz kenarında bir odada tutuluyor. Bir de çaylarını beğenmemiş. Teyze, insan kaçırılmışken çaydan şikâyet eder mi?" },
      { img: "s10_atolye", hareket: "kb-atolye-zehra", konusan: "zehra",
        metin: "Nihal Hoca eder. O satırı içimiz rahat etsin diye yazmış: “Bana kötü davranmıyorlar, aklım da yerinde” diyor." },
      { img: "e10_calisma", hareket: "kb-yakin", konusan: "hande",
        metin: "Savcıyla konuştum, soruşturma açıldı. Mektubu bizim merkeze de yollamıştım; onlar da aynı şeyi okudu, senden sonra. Kutlarım, dedektif. Ama İstanbul'un deniz kenarı bitmez. Bize yer lazım, bir de isim." },
      { img: "s10_onur", hareket: "kb-yakin", efekt: "yagmur",
        metin: "Saat 12.10. Müzenin kapısı çalınıyor. Eşikte saçından su damlayan bir genç duruyor: Nihal Hoca'nın asistanı Onur. Elinde ikinci bir zarf var." },
      { img: "s10_onur", hareket: "kb-onur-onur", konusan: "onur",
        metin: "Bu sabah posta kutumdan çıktı. Hocam bana yollamış, size vereyim diye. Çocuklara ikinci bir bulmaca varmış. Ben gideyim; her yeri ıslattım, kusura bakmayın." },
      { img: "s10_onur", hareket: "kb-onur-zehra", konusan: "zehra",
        metin: "Üstün başın su içinde Onur, gel bir çay iç. Hande Hanım Hoca'yı tanıyan herkesle konuşuyor. Seninle de konuşacak." }
    ],
    gorev2: [
      { img: "e10_dukkan", hareket: "kb-yakin", konusan: "ayse",
        metin: "Cebinde yarım saatte bir çalan saat, “herkeze” diye yazan bir el, çizmesinde midyeli çamur... Kapının arkasındaki ses Ragıp Bey'in sesi!" },
      { img: "s10_onur", hareket: "kb-onur-onur", konusan: "onur",
        metin: "Doğru. Perşembe günü Hoca'yı ben aradım, “Harita yerine dönüyor, araba aşağıda” dedim. Babamın borç senedi Ragıp Bey'in elinde. “Bir akşam konuşuruz, evine bırakırız” demişti. İnandım. İkinci mektubu size getirmeden çözdüm. “Ona kızma” yazıyordu. Kapınızda on dakika yağmurda durdum." },
      { img: "s10_onur", hareket: "kb-onur-onur", konusan: "onur",
        metin: "Hoca eski tersanede. Hangi binada, bilmiyorum; beni kapıdan içeri sokmadı. Grip notları inandırıcı dursun diye Hoca'nın yanlarına bulmaca koymasına ses çıkarmadı. Bana gösterip “İçinde bir şey var mı?” diye sordu. “Çocuk bulmacası” dedim. Bugün üçüncüsünü verdi, “At gitsin” dedi. Atamadım. Açmaya da yüzüm tutmadı. Buyurun." },
      { img: "e10_calisma", hareket: "kb-yakin", konusan: "zeynep",
        metin: "Haritanın fotoğrafını ben paylaşmıştım. Bu sabah korkup sildim, size de “Görmedim” dedim. Benim yüzümden oldu sandım... Bakın, anneannemin telefonundan bir video geldi! Başındaki adam “Torununa el salla da merak etmesin” demiş herhalde. Anneannem de sallarken kamerayı pencereye çevirmiş." },
      { img: "s10_iskele", hareket: "kb-iskele-hande", konusan: "hande", efekt: "yagmur",
        metin: "Tersanenin kıyısı bir buçuk kilometre, beş büyük bina var. Kara kapısını Ragıp Bey'in adamı bekliyor; yanlış yerden başlarsak haber uçurur. Ama buharlı vapur saat dörtte kalkıp tersanenin önünden geçiyor. Bizim bot onun arkasına saklanacak. Vapur kalkmadan bana tek bir bina söyleyin." }
    ],
    final: [
      { img: "s10_bot", hareket: "kb-sag", efekt: "yagmur",
        metin: "Saat 16.00. İdris Kaptan ipi çekiyor, vapur uzun uzun ötüyor. Bembeyaz buharın içinden lacivert bir bot sessizce ayrılıyor. Sen üst güvertedesin, teyzenin yanında. Dürbünü o kadar sıkmışsın ki parmakların beyazlamış." },
      { img: "s10_kurtarma", hareket: "kb-kurtarma-nihal", konusan: "nihal",
        metin: "Buyurun, buyurun. Ayaklarınızı silin; iki gündür süpürüyorum burayı. Çaya geç kaldınız ama zararı yok, kötüydü zaten. Ayşe Sümeyra vapurda mı? Ona soracağım var: İlk harfi kaç dakikada buldu?" },
      { img: "s10_camur", hareket: "kb-camur-hande", konusan: "hande",
        metin: "Kolay gelsin Ragıp Bey. Çizmelerinizi dükkânda unutmuşsunuz. Kızağın altında dört çukur saydım, en derini belinize geliyor. Aradığınız hazine orada hiç olmadı. Çıkın da ifadenizi kuru bir yerde, avukatınızın yanında alalım." },
      { img: "e10_harita", hareket: "kb-yakin", konusan: "nihal",
        metin: "Haritayı ilk gece çözdüm. Son satırında ne yazıyordu, biliyor musunuz? “Hazinem resimhanedeki sedirin içindedir.” Ben nerede oturuyordum? Resimhanede, o sedirin üstünde! İki gün, bile bile, hazineyi minder diye kullandım. İçinden yüz on dört gemi çizimi çıktı. Perran Hanım sevinçten ağladı." },
      { img: "s10_kurtarma", hareket: "kb-kurtarma-nihal", konusan: "nihal",
        metin: "Onur'a kızmayın dedim, hesap vermesin demedim. Önce babasına, sonra savcıya her şeyi kendi ağzıyla anlatacak. O borcun da kanunî yolu var, birlikte bakarız. Pazartesi dokuzda da derse gelecek. Geç kalırsa tahtaya onu kaldırırım." },
      { img: "s10_final", hareket: "kb-final-satilmis", konusan: "satilmis",
        metin: "Sayın Hocam. Bu benim ilk mektubumdur. Altmış üç yaşında yazıyorum. Saksıdaki kâğıdı okuyamadım diye çok utandım. Bundan böyle kimseye ‘Gözlüğüm yok’ demeyeceğim. Çayınız hazırdır. Talebeniz Satılmış." },
      { img: "s10_final", hareket: "kb-final-vahit", konusan: "vahit",
        metin: "Nihal Hanım, ben de menekşeyi bu sefer elden getirdim. 1998'de haklıydınız. Bakın, söyleyince bir şey olmuyormuş. Otuz yıl boşuna merdiven indim." },
      { img: "e10_yaprak_harf", hareket: "kb-yakin", konusan: "nihal",
        metin: "Şu saatin yanındaki çerçeveyi hiç merak etmedin mi? Dedem çocukken ona hocası vermiş, “Emanettir” demiş. Küçükken karşısına oturur, bakardım. Beni şifreci yapan odur. Mademki mektubu açan geldi, emanet de yoluna gitsin." },
      { img: "e10_yaprak_harf", hareket: "kb-sag", konusan: "zehra",
        metin: "Bu yazı... Büyük dedem Müderris Ârif Efendi'nin yazısı! İlim Defteri'nin on yaprağından biri yıllardır Hoca'nın duvarındaymış, ben de altında çay içmişim. Köşesinde süslü bir E. Adı “Harflerin Sayısı”." }
    ]
  },

  /* ---------- YERLER ---------- */
  yerler: [
    { id: "atolye", ad: "Müzenin Atölye Odası", img: "s10_atolye", asama: 1,
      metin: "On çocuk gözünü size dikmiş, kalemler havada. Zehra Teyze “Beş dakika çocuklar” diyor; o beş dakikanın uzayacağı belli. Nihal Hoca'nın önceden yolladığı atölye kutusunu açıyor. Sonra zarftan çıkan iki kâğıdı yan yana koyuyor: biri okunuyor, öbürü sana bakıyor.",
      deliller: ["kindi", "grip_notu", "mektup1"] },
    { id: "calisma", ad: "Nihal Hoca'nın Çalışma Odası", img: "e10_calisma", asama: 1,
      metin: "Cumbada koca bir ceviz masa, her yerde kitap. Duvarda büyük bir saat, yanında çerçeve içinde sararmış bir yaprak. Oda sıcak ama tuhaf bir sessizlik var. Sonra anlıyorsun: Saat tıkırdamıyor.",
      deliller: ["saat", "ajanda", "harita"] },
    { id: "mutfak", ad: "Mutfak", img: "e10_mutfak", asama: 1,
      metin: "Derli toplu, küçük bir mutfak. Açık kapıdan yatak odası görünüyor. Kapının önünde gri beyaz bir kedi oturmuş, hepinize tek tek hesap soruyor. Adı Nokta. Zeynep telefonunu size uzatıyor.",
      deliller: ["kedi", "zeynep_mesaj"] },
    { id: "apartman", ad: "Apartman Girişi", img: "e10_apartman", asama: 1,
      metin: "Mermer basamaklar, demir kafesli bir asansör, yanda ışığı yanan küçük bir kapıcı kulübesi. Kapının üstünde sokağı gören bir kamera var.",
      deliller: ["kamera", "saksi"] },

    { id: "kapi", ad: "Müzenin Kapısı", img: "s10_onur", asama: 2,
      metin: "Onur'un getirdiği zarf vestiyerin üstünde. Dışarıda bardaktan boşanırcasına yağıyor; Onur'un durduğu yerde küçük bir göl oldu. Zehra Teyze atölye kutusundan pirinç bir teker çıkarıyor: iç içe iki halka, iki alfabe.",
      deliller: ["zarf2", "not2", "mektup2"] },
    { id: "dosya", ad: "Hande Hanım'ın Dosyası", img: "e10_harita", asama: 2,
      metin: "Komiser Hande gelen bütün kayıtları tek dosyada toplamış. “Kâğıt sıkıcıdır, bilirim” diyor. “Ama saatler insanlardan az yanılır.”",
      deliller: ["telefon", "gonderi", "alarm"] },
    { id: "kulube", ad: "Kapıcı Kulübesi", img: "e10_kulube", asama: 2,
      metin: "İki adımlık, sıcacık bir yer. Küçük bir ocak, örgü minder, pencerede menekşe. Masanın üstünde mavi kaplı bir defter var. Satılmış Efendi deftere elini koyuyor, sonra yavaşça çekiyor. “Bakın” diyor.",
      deliller: ["okul_defteri", "saksi_kagidi"] },
    { id: "dukkan", ad: "Elmas Antika", img: "e10_dukkan", asama: 2,
      metin: "Pusulalar, gemi fenerleri, bir duvar dolusu saat. Ragıp Bey burada ifade verip çıkmış. Hande Hanım elinde arama izniyle içeride; sen ve Zehra Teyze eşikten bakıyorsunuz.",
      deliller: ["ilan", "cizme"] },
    { id: "vahitoda", ad: "Vahit Hoca'nın Odası", img: "e10_vahit", asama: 2,
      metin: "Üniversitenin en dağınık odası. İki koca bilgisayar, masayı kaplayan kâğıt yığınları, ağzına kadar dolu bir çöp sepeti, pencerenin önünde toprağı kalmış boş bir saksı tabağı. Vahit Hoca “Bilgisayarla sizden önce çözerdim” diye söyleniyor.",
      deliller: ["taslaklar", "vahit_sohbet"] },

    { id: "iskele", ad: "Vapurun Üst Güvertesi", img: "s10_iskele", asama: 3,
      metin: "Buharlı vapur iskeleye bağlı, bacası tütüyor. İdris Kaptan “Her gün öğleden sonra iki, dört, altı. Şaşmaz” diyor. “Kalkarken de uzun bir düdük, yoksa Haliç darılır.” Karşıda eski tersane, yağmurun içinde boydan boya uzanıyor.",
      deliller: ["duduk", "mektup3"] },
    { id: "tersane", ad: "Karşı Kıyı: Eski Tersane", img: "e10_tersane", asama: 3,
      metin: "Perran Hanım arşivden iki kâğıt getirdi, elleri titriyor. “Oralar benim çocukluğum” diyor. “Babam marangozhanedeydi.” Dürbünle bakınca duvarların tuğlaları bile seçiliyor.",
      deliller: ["tersane_foto", "envanter"] }
  ],

  /* ---------- İFADELER ---------- */
  ifadeler: [
    { kisi: "zehra", asama: 1, baslik: "Zehra Teyze anlatıyor",
      soru: [
        ["Nihal Hoca nasıl biridir?", "İlk dersimizde tahtaya bir satır şifre yazdı, “Çözen çıkabilir” dedi. İki saat uğraştık. Meğer “Kapı açık, buyurun” yazıyormuş. O günden beri hiçbir kâğıda ilk bakışta inanmam."],
        ["Neden düz yazıyla yardım istemesin?", "Mektubu bizden önce okuyan biri varsa düz yazamaz. Hoca ne yapar? Yazacağını herkesin gözünün önüne koyar, adına da “çocuk bulmacası” der."],
        ["Atölye kâğıdındaki Kindî kim?", "Dokuzuncu yüzyılda Bağdat'ta yaşamış bir ilim adamı. Harfleri sayarak şifre açmayı anlatan, bilinen en eski risaleyi, yani küçük kitabı o yazmış. Bir nüshası da burada, Süleymaniye Kütüphanesi'nde. Hoca onu ilk gördüğü akşam otobüste ineceği durağı unutmuş."]
      ] },
    { kisi: "zeynep", asama: 1, baslik: "Zeynep anlatıyor",
      soru: [
        ["Anneanneni en son ne zaman gördün?", "Geçen pazar. Perşembe akşamı mesaj attım, cevap gelmedi. Cuma öğleye doğru yazdı: grip olmuş. Bu sabah kek yapmaya geldim. Kapıyı açmayınca kendi anahtarımla girdim. Ev boştu."],
        ["Mesajlarda bir tuhaflık var mıydı?", "Vardı ama hastalığına verdim. Anneannem telefonda bile noktalı virgül kullanır."],
        ["Masadaki haritayı daha önce gördün mü?", "Yok. Yani... hayır, hiç görmedim. Niye sordunuz?"]
      ] },
    { kisi: "satilmis", asama: 2, baslik: "İfade tutanağı",
      soru: [
        ["Hoca'yı perşembe akşamı gördünüz mü?", "Gördüm. Merdivende telefonla konuşuyordu, “Peki evlâdım, hazırlanıp iniyorum” dedi. Bir çeyrek sonra çantasıyla indi, yüzü gülüyordu. “Satılmış Efendi, bir emanet yerine dönüyor, ben de şahidi olacağım” dedi. Kendi yürüdü, gri arabaya bindi."],
        ["Menekşeyi kim bıraktı?", "Beyaz saçlı bir bey. “Hoca Hanım'a verirsin” dedi. Kâğıdı da vardı. Okuyamadım, gözlüğüm yanımda değildi."],
        ["Gözlüğünüz gömleğinizin cebinde. Masadaki defter kimin?", "Torunumun... Değil. Benim. Hoca Hanım üç aydır bana okuma yazma öğretiyor. Dün akşam ders vardı, kapıyı açmayınca misafirliğe gitti sandım. Altmış üç yaşındayım, kime söyleyeyim? Okuyabilseydim o kâğıdı size hemen verirdim."],
        ["Cebinizde saat taşır mısınız?", "Yok. Kulübede bir çalar saat var, sabah altıda horoz gibi bağırır. Bana o yeter."]
      ] },
    { kisi: "onur", asama: 2, baslik: "İfade tutanağı",
      soru: [
        ["Nihal Hoca'yla ne zamandır çalışıyorsun?", "Dört yıldır. Şifreyi de beklemeyi de ondan öğrendim."],
        ["Haritayı Hoca'ya kim getirdi?", "Ağustosta ben götürdüm. Bir tanıdığımındı. Hoca arkasındaki damgayı görünce “Bu yerine dönsün” dedi."],
        ["O tanıdık kim?", "Onu söyleyemem. Lütfen sormayın."],
        ["Hoca'yla en son ne zaman konuştun?", "Çarşamba, derste. Perşembe günü Hoca'yla hiç konuşmadım."],
        ["Telefonun titriyor.", "Affedersiniz. Annemin ilaç saati, her gün öğlen hatırlatırım."]
      ] },
    { kisi: "vahit", asama: 2, baslik: "İfade tutanağı",
      soru: [
        ["Nihal Hoca'yla aranız nasıl?", "Otuz yıldır kötü. 1998'de bir toplantıda yanlış yaptığımı söyledi. Hem de kürsüde! O gün bugündür konuşmayız."],
        ["Perşembe günü neredeydiniz?", "Evimde. Kimsenin kapısına gitmedim."],
        ["Kamerada 17.20'de elinizde saksıyla görünüyorsunuz.", "...Menekşeydi. Özür dilemeye gittim, oldu mu? İki kat çıktım, bir kat kala döndüm. Saksıyı kapıcıya bırakıp kaçtım. Yetmiş yaşında adam özürden kaçar mı? Kaçtım işte."],
        ["Haritanın kaybolduğu gün arşivdeymişsiniz.", "Haziranda, doğru. Eski defterlere baktım, 1998'de kim haklıymış diye. O haklıymış. Ne yazık ki."]
      ] },
    { kisi: "ragip", asama: 2, baslik: "İfade tutanağı · saat 12.50",
      soru: [
        ["Nihal Erguvan'ı tanır mısınız?", "Tanışmadık. Değerli bir hocaymış. İnşallah gribi çabuk geçer."],
        ["Grip olduğunu size kim söyledi?", "(Bir an susuyor.) Öyle duymuştum. Piyasada laf çabuk dolaşır."],
        ["Tersane arşivinden kaybolan haritayı biliyor musunuz?", "Haziranda arşive uğradım, pusulalara baktım. Harita falan görmedim."],
        ["Perşembe akşamı neredeydiniz?", "Saat ona kadar dükkândaydım. Gemi fenerlerini parlattım, dışarı adım atmadım."],
        ["Bu ses de ne?", "(Saat 13.00. Yelek cebinden ince bir çan sesi geliyor.) Dedemden kalma cep saatim. Yarım saatte bir çalar. Müsaadenizle, işim var."]
      ] },
    { kisi: "perran", asama: 2, baslik: "Perran Hanım anlatıyor", ekler: ["arsiv_kaydi"],
      soru: [
        ["Kaybolan haritada ne var?", "Bizim eski tersane. 1878'de Ustabaşı Emin Efendi çizmiş, altına üç satır şifre yazmış. Yüz elli yıldır “hazine haritası” derler. Geceleri gizlice kazmaya gelen bile olmuş."],
        ["Tersane şimdi boş mu?", "Boş sayılır, müze olacak. Beş büyük bina ayakta. Kara kapısının bekçisi geçen ay değişti; yeni bekçiyi ben almadım, kimin aldığını da bana söyleyen olmadı."],
        ["Vahit Hoca ile Ragıp Bey'i arşivden tanıyor musunuz?", "Vahit Hoca bütün gün 1998'in dergilerine baktı, kendi kendine söylendi. Ragıp Bey ise harita dolabının önünden ayrılmadı."]
      ] }
  ],

  /* ---------- DELİLLER ---------- */
  deliller: {
    /* atölye */
    kindi: { ad: "Hoca'nın atölye kâğıdı", tur: "pano", ikon: "📜",
      baslik: "KİLİTLİ YAZI NASIL AÇILIR?",
      metin: "Okumaya kalkma, önce say! Bin yüz elli yıl kadar önce Kindî diye bir ilim adamı bunu yazdı: Yazıda en çok hangi işaret geçiyor? O dilde en çok hangi harf geçiyor? İkisini yan yana koy. Kısa mektupta sıra biraz şaşar; dene, olmazsa geri al. Gerisi sabır. (Nihal Hoca'nın kurşun kalemiyle: “Bir de şu var: Mektup dediğin, çoğu zaman yazıldığı kişinin adıyla başlar.”)" },
    grip_notu: { ad: "Zarftaki düz yazı", tur: "el", ikon: "✉️",
      baslik: "Zehra Hanım'a",
      satirlar: ["Zehra'cığım, grip oldum. Evde yatıyorum.", "Sesim gitti, telefon etme.", "Atölyeyi sen idare ediver.", "Genç dedektife ayrı bir bulmaca yazdım;", "zarfın üstündeki ada teslim et.", "Nihal Erguvan"] },
    mektup1: { ad: "İşaretli mektup", tur: "v10_siklik", ikon: "🐟",
      ust: "Her işaret bir harfin yerinde duruyor; aynı işaret her yerde aynı harf. Bir işarete dokun, sonra o işarete yakıştırdığın harfe. Yanılırsan geri al.",
      basla: "Bir işarete dokun: Mektupta nerelerde geçiyor, kaç kere?",
      sor: ["Hoca'nın sözünü hatırla: “Önce say.” İşaretlerin en kalabalığı hangisi? Türkçede en çok geçen harf hangisi? İkisini bir dene.",
        "Çerçeveli kelime mektubun ilk kelimesi. Hoca ne yazmıştı: Bir mektup kimin adıyla başlar? Zarfın üstünde kimin adı vardı?"],
      duz: "Ayşe, ben hasta değilim. Eski bir haritanın şifresini okuyana kadar beni deniz kenarında bir odada tutacaklar. Daha ilk gece okudum ama belli etmedim. Çayları berbat. Bunu hemen teyzene anlat. Öteki mektubun anahtarı duvardaki saatimdir. Herkese selam.",
      not: "Saydın, denedin, açtın. Zehra Teyze mektubu hemen Hande Hanım'a okudu. İkinci mektubun anahtarı da belli: Hoca'nın duvarındaki saat." },

    /* çalışma odası */
    saat: { ad: "Duvardaki saat", tur: "foto", ikon: "🕖", img: "e10_calisma",
      bilgi: "Nihal Hoca'nın çalışma odası · 16 Eylül 10.55",
      not: "Büyük duvar saati işlemiyor; tam yedide durmuş. Zeynep: “Ben bildim bileli yedidir. Anneannem kurmaz. ‘Günde iki kere doğruyu söylüyor, çoğu insandan iyi’ der.”" },
    ajanda: { ad: "Hoca'nın ajandası", tur: "el", ikon: "📓",
      baslik: "Ağustos – Eylül",
      satirlar: ["21 Ağustos  Onur eski bir harita getirdi. Bir tanıdığınınmış.", "22 Ağustos  Arkasında kabartma damga: Tersane Arşivi! Tanıdığının değil, devletin malı.", "23 Ağustos  Onur'a dedim ki: Yerine dönsün. Çözersem yalnız arşive söylerim.", "14 Eylül  Zeynep'e kek unu. Nokta'ya mama. Vahit'e cevap yazma, kendi gelsin."] },
    harita: { ad: "Haritanın kopyası", tur: "eser", ikon: "🗺️", img: "e10_harita",
      satir: [["Eser", "Eski tersanenin haritası (kopya; aslı arşive götürsün diye Onur'a verilmiş)"], ["Çizen", "Ustabaşı Emin Efendi, 1878"], ["Alt kenar", "Üç satır şifreli yazı varmış. Hoca yazıyı kopyaya geçirmemiş; o şerit bomboş duruyor."], ["Hoca'nın notu", "“Altın arayan bulamasın diye yazmış. Sevdim bu adamı.”"]] },

    /* mutfak */
    kedi: { ad: "Nokta'nın mama kabı", tur: "foto", ikon: "🐈", img: "e10_mutfak",
      bilgi: "Mutfak · 16 Eylül 10.20 · Zeynep'in içeri girince çektiği fotoğraf",
      not: "Mama kabı da su kabı da bomboş. Yatak odasındaki yatak hiç bozulmamış, ıhlamur kutusu açılmamış. Zeynep: “Anneannem kendi çorbasını unutur, Nokta'nınkini unutmaz.” Nokta o arada iki kap mama yedi." },
    zeynep_mesaj: { ad: "Zeynep'in telefonu", tur: "mesaj", ikon: "📱", kisi: "Anneannem", sahip: "Zeynep",
      mesajlar: [
        { kim: "ben", saat: "Perşembe 21.10", metin: "Anneanne, cumartesi kek yapmaya geliyorum. Nokta'yı özledim!" },
        { kim: "o", saat: "Cuma 11.06", metin: "kuzum grip oldum sesim cıkmıyo arama yaz" },
        { kim: "ben", saat: "Cuma 11.08", metin: "Geçmiş olsun! Çorba getireyim mi?" },
        { kim: "o", saat: "Cuma 11.20", metin: "gerek yok uyucam. herkeze selam" },
        { kim: "ben", saat: "Cuma 11.21", metin: "Tamam... Sen iyi misin gerçekten?" }
      ],
      not: "Zeynep: “Bayramda attığım mesajı virgüllerini düzeltip geri yollamıştı. Böyle yazan kadın o değil.”" },

    /* apartman */
    kamera: { ad: "Sokak kamerası", tur: "kamera", ikon: "📹",
      kareler: [
        { kam: "APARTMAN KAPISI", saat: "14.09.2028  18:41:06", img: "e10_kamera" },
        { kam: "YOKUŞUN BAŞI", saat: "14.09.2028  18:43:20", sinyalYok: true }
      ],
      not: "Perşembe 18.41. Nihal Hoca tek başına, acelesiz çıkıyor; onu bekleyen gri araca kendi biniyor. Plaka çıkarılmış, yerinde boş bir çerçeve var. Bir daha dönmüyor. Aynı kamera 17.20'de elinde saksıyla gelen, 17.32'de elleri boş çıkan beyaz saçlı bir beyi de kaydetmiş." },
    saksi: { ad: "Kulübenin önündeki menekşe", tur: "foto", ikon: "🪻", img: "e10_apartman",
      bilgi: "Apartman girişi · 16 Eylül 11.10",
      not: "Saksının yanında katlanmış küçük bir kâğıt duruyor. Satılmış Efendi: “Hoca Hanım'a geldi. Kâğıdı okuyamadım, gözlüğüm yanımda değildi.” Gözlüğünün sapı gömlek cebinden görünüyor." },

    /* kapı */
    zarf2: { ad: "Onur'un getirdiği zarf", tur: "belge", ikon: "✉️",
      baslik: "İKİNCİ ZARF · ÜSTÜNDE NE VAR?",
      satir: [["Pul", "Yok"], ["Posta damgası", "Yok"], ["Kâğıdın hâli", "Kupkuru. Onur'un üstü başı sırılsıklam, zarfı ceketinin içinde getirmiş."], ["Üstündeki yazı", "“Çocuklara ikinci bulmaca”"], ["Onur ne dedi?", "“Bu sabah posta kutumdan çıktı.”"]] },
    not2: { ad: "İkinci düz yazı", tur: "el", ikon: "📝",
      baslik: "Zehra Hanım'a",
      satirlar: ["Kırmızı kaplı şifre sözlüğüm lazım oldu.", "Evde, üçüncü rafta. Onur'a veriver.", "Çocuklara ikinci bulmaca da ektedir.", "Teker, atölye kutusunda.", "Nihal Erguvan"],
      not: "Zehra Teyze gülmeye başladı: “Hoca'nın kırmızı sözlüğü yok ki! Hiç olmadı. Onlara olmayan bir kitabı aratıyor.”" },
    mektup2: { ad: "Tekerli mektup", tur: "v10_teker", ikon: "⚙️",
      ust: "Bu mektupta harfler alfabede hep aynı sayıda ileri kaymış. İç halkayı parmağınla çevir: Küçük harfler zarftan çıkan yazı, altındakiler tekerin okuduğu.",
      kay: 7,
      duz: "Patronun yüzünü görmedim, hep kapının arkasından konuşuyor. Cebinde her yarım saatte bir çalan bir saat var. Beni telefonla kandıran ise korkmuş bir çocuk, ona kızma. Penceremin önünde kocaman eski bir çapa duruyor. Vapurun düdüğü bana kaç saniye geç geliyorsa son mektubun anahtarı odur.",
      not: "Teker yedide durunca yazı yerine oturdu: Hoca'nın saati de yedide duruyor. Mektupta patronu ele veren bir ses, Hoca'nın penceresinden bir manzara, bir de son mektubun anahtarı var." },

    /* dosya */
    telefon: { ad: "Nihal Hoca'nın telefon kaydı", tur: "kayit", ikon: "☎️",
      baslik: "N. ERGUVAN · TELEFON KAYDI",
      alt: "14 Eylül sabahından 16 Eylül 12.30'a kadar",
      sutun: ["Gün ve saat", "Ne olmuş?", "Kim / nerede"],
      satir: [
        ["14 Eylül 10.15", "Aradı, 2 dk", "Kedi maması dükkânı"],
        ["14 Eylül 18.22", "Arandı, 4 dk", "Onur Bilir"],
        ["14 Eylül 21.10", "Mesaj geldi", "Zeynep Erguvan"],
        ["14 Eylül 21.12", "Kapandı", "Haliç çevresi"],
        ["15 Eylül 11.05", "Açıldı, 20 dk sonra kapandı", "Haliç çevresi"]
      ],
      dip: "“Haliç çevresi” çok geniş bir yer; kayıt bundan fazlasını göstermiyor." },
    gonderi: { ad: "Silinmiş paylaşım", tur: "belge", ikon: "🖼️",
      baslik: "SİLİNMİŞ PAYLAŞIM · 2 EYLÜL 2028",
      satir: [["Paylaşan", "Zeynep"], ["Yazı", "“Anneannem 150 yıllık bir hazine haritası çözüyor. Az kalmış!”"], ["Fotoğraf", "Çalışma masası; haritanın yarısı görünüyor"], ["Bir yorum", "elmas_antika: “Çözülünce bize de haber verin.”"], ["Silinme zamanı", "16 Eylül 2028, 11.15"]] },
    alarm: { ad: "Antikacının alarm kaydı", tur: "kayit", ikon: "🔔",
      baslik: "ELMAS ANTİKA · ALARM KAYDI",
      alt: "Dükkân boşken alarm açık durur. Şifreyi yalnız sahibi biliyor.",
      sutun: ["Gün ve saat", "Alarm", "Yani"],
      satir: [
        ["14 Eylül 17.55", "Kuruldu", "Dükkân boş"],
        ["14 Eylül 22.10", "Kapatıldı", "Biri geldi"],
        ["14 Eylül 22.25", "Kuruldu", "Dükkân boş"],
        ["16 Eylül 12.35", "Kapatıldı", "Ragıp Bey geldi (ifade burada alındı)"]
      ] },

    /* kulübe */
    okul_defteri: { ad: "Mavi kaplı defter", tur: "el", ikon: "📘",
      baslik: "Mavi kaplı defterden bir sayfa",
      satirlar: ["A a a a a    E e e e e    İ i i i i", "A na.   E lif.   Nok ta.", "Nokta süt içdi.", "(kırmızı kalemle)  “içti” olacak. Aferin! N. E.", "Satılmış mektup yaz a cak."],
      not: "Kapağın içinde Nihal Hoca'nın yazısı var: “Salı ve cuma, akşam sekiz. Ders ücreti: bir bardak düzgün demlenmiş çay.”" },
    saksi_kagidi: { ad: "Menekşenin kâğıdı", tur: "el", ikon: "🪻",
      baslik: "Saksının yanındaki kâğıt",
      satirlar: ["Nihal Hanım,", "1998'deki o meselede siz haklıymışsınız.", "Söylemeye geldim, merdivende cesaretim bitti.", "Menekşe suyu sever, küslüğü sevmez.", "V. Sancar"] },

    /* dükkân */
    ilan: { ad: "Kapıdaki müzayede ilanı", tur: "duyuru", ikon: "🪧",
      satirlar: ["ELMAS ANTİKA", "BÜYÜK MÜZAYEDE · 23 EYLÜL 2028", "SALONUMUZ HERKEZE AÇIKTIR", "ÇAY İKRAMIMIZDIR"],
      notDuyuru: "Tezgâhtar: “İlanı Ragıp Bey kendi yazdı, matbaaya öyle verdi. ‘Bir harfi yanlış’ dedim, ‘Herkes anlar’ dedi.”" },
    cizme: { ad: "Perdenin arkası", tur: "foto", ikon: "🥾", img: "e10_dukkan",
      bilgi: "Elmas Antika · 16 Eylül 13.40 · Hande Hanım'ın fotoğrafı",
      not: "Kadife perdenin arkasında çamurlu bir çift çizme ile bir kürek. Çamurun içinden tuğla kırığı ve midye kabuğu çıkmış. Tezgâhtar: “Bu sabah bahçesine lale soğanı dikmiş.” Hande Hanım: “Bahçesinde midye yetişiyor demek.”" },

    /* vahit */
    taslaklar: { ad: "Buruşuk kâğıtlar", tur: "el", ikon: "🗑️",
      baslik: "Vahit Hoca'nın çöp sepeti",
      satirlar: ["1. deneme: Nihal Erguvan o kadar da haksız sayılmazdı.", "4. deneme: Nihal Erguvan bir ölçüde haklıydı.", "9. deneme: Nihal Erguvan haklıydı ama kürsüde söylemeyebilirdi.", "11. deneme: Nihal Erguvan haklıydı. Ben haksızdım. (Bunu dergiye yolla!)"] },
    vahit_sohbet: { ad: "Vahit Hoca'yla konuşma", tur: "sohbet", ikon: "💬", img: "e10_vahit",
      satirlar: [
        ["ayse", "Hocam, Nihal Hoca hiç yanlış yazar mı?"],
        ["vahit", "O mu? Bana kızdığı mektubu bile üç kere okuyup yollamıştı. Tek virgülü eksik değildi. İnsanın kızası kaçıyor."],
        ["ayse", "“Herkeze” diye yazar mı peki?"],
        ["vahit", "“Herkes”i z ile yazan öğrencinin kâğıdını okumadan geri verirdi. “Önce şu z harfini evine gönder” derdi. O mesajı başkası yazmış."],
        ["ayse", "Bir şey daha soracağım. Saatiniz kaç?"],
        ["vahit", "Saat taşımam. Derslerime hep geç kalırım, bütün üniversite bilir. Neden güldün?"]
      ] },

    arsiv_kaydi: { ad: "Arşivin kayıp bildirimi", tur: "belge", ikon: "🗄️",
      baslik: "TERSANE ARŞİVİ · KAYIP BİLDİRİMİ",
      satir: [["Kaybolan", "Emin Efendi'nin haritası, 1878; arkasında arşivin kabartma damgası"], ["Tarih", "1 Haziran 2028"], ["O gün gelenler", "Vahit Sancar (dergi okudu) · Ragıp Elmas (harita dolabına baktı)"]] },

    /* iskele */
    duduk: { ad: "Pencereden gelen video", tur: "v10_duduk", ikon: "📯",
      ust: "Video Hoca'nın telefonundan geldi; 14.00'te penceresinden çekmiş. Vapurun düdüğü buharla öter: Karşı iskelede kaptan ipi çekince beyaz buhar ile ses aynı anda çıkıyor. Buharla düdük sesinin arasını say, sonra haritada çemberi aç.",
      cemberSor: "Ses vapurdan çıktı, Hoca'nın penceresine 2 saniyede vardı. Çemberi sesin o sürede gidebileceği kadar aç: Hangi binaya değiyor?",
      sure: 2,
      binalar: [{ ad: "Halat Ambarı", m: 340 }, { ad: "Dökümhane", m: 510 }, { ad: "Resimhane", m: 680 }, { ad: "Marangozhane", m: 1020 }, { ad: "Kızak", m: 1360 }],
      not: "Buhar anında göründü, düdüğün sesi 2 saniye sonra geldi. Hoca'nın üçüncü mektup için söylediği sayı da bu." },
    mektup3: { ad: "Onur'un atamadığı mektup", tur: "v10_teker", ikon: "⚙️",
      ust: "Teker aynı, sayı başka. Hoca bu mektubun anahtarını ikinci mektubun son cümlesinde söylemişti.",
      kay: 2,
      duz: "Bu sabah patrona hazine kızağın altında dedim. Çamuru kazıp duruyor, beşte yemeğe dönecek. Kara kapısında adamı var. Denizden gelin. Gelirken bir demlik çay getirin.",
      not: "Ragıp Bey tersanenin öbür ucunda, olmayan bir hazineyi kazıyor. Zehra Teyze termosu çoktan doldurmuş bile." },

    /* tersane */
    tersane_foto: { ad: "Kıyının fotoğrafı", tur: "foto", ikon: "📷", img: "e10_tersane",
      bilgi: "Vapurun güvertesinden · 16 Eylül 15.15 · Perran Hanım'ın fotoğrafı",
      not: "Kıyıda tek değil, üç koca çapa var; her biri başka bir binanın önünde. Perran Hanım: “Çapası olan bina deyince ben de hangisini diyeceğimi bilemem.”" },
    envanter: { ad: "Tersanenin eşya listesi", tur: "kayit", ikon: "📋",
      baslik: "ESKİ TERSANE · BİNALAR VE ÖNLERİNDEKİ EŞYA",
      alt: "Hazırlayan: Perran Uysal · kıyı boyunca sırayla",
      sutun: ["Bina", "Nasıl bir yer?", "Önünde ne var?"],
      satir: [
        ["Halat Ambarı", "Tek katlı, upuzun", "Eski bir gemi çapası, iki tahta makara"],
        ["Dökümhane", "Yüksek bacalı", "Çatlak bir döküm kazanı"],
        ["Resimhane", "İki katlı, uzun pencereli; gemi planları burada çizilirmiş", "Eski bir gemi çapası, kırık bir fener direği"],
        ["Marangozhane", "Geniş kapılı", "Eski bir gemi çapası, kereste vinci"],
        ["Kızak", "Dört yanı açık, ahşap; içindeki rampadan gemiler suya inermiş", "Çamur ve yosun"]
      ],
      dip: "Kalan çapalar 2019'da müze bahçesine taşındı." }
  },

  /* ---------- GÖREVLER ---------- */
  gorevler: [
    { id: 1, ad: "Kilitli Mektup", soruBaslik: "Nihal Hoca gerçekten hasta mı?",
      giris: "Düz yazıda “Grip oldum, evdeyim” yazıyor. İşaretli mektup ne diyor? Atölyede işaretleri say, harflerini bul. Sonra Hoca'nın evine bak: Ev, hasta birinin evine benziyor mu?",
      sorular: [
        { s: "İşaretli mektupta en çok hangi işaret geçiyor ve hangi harfin yerinde duruyor?", olc: "siklik",
          c: ["Yaprak işareti, E harfinin yerinde", "Balık işareti, A harfinin yerinde", "Balık işareti, E harfinin yerinde", "Anahtar işareti, A harfinin yerinde"], d: 1 },
        { s: "Nihal Hoca işaretli mektupta aslında ne anlatıyor?",
          c: ["Haritayı alıp deniz kenarında saklandığını", "Haritayı çözemediği için eve dönemediğini", "Gribi geçince ikinci mektubu yazacağını", "Bir harita yüzünden bir odada tutulduğunu"], d: 3 },
        { s: "Evdeki hangi iki şey “Evde yatıyorum” sözünü yalanlıyor?",
          c: ["Bozulmamış yatak ve kedinin boş kabı", "Yedide duran saat ve ceviz masa", "Haritanın kopyası ve eski ajanda", "Menekşe saksısı ve demir asansör"], d: 0 },
        { s: "Nihal Hoca evinden ne zaman ve nasıl çıkmış?",
          c: ["Perşembe 17.32'de, elinde saksıyla", "Cuma 11.06'da, torununa yazdıktan sonra", "Perşembe 18.41'de, gri araca kendi binerek", "Cumartesi 08.50'de, müzeye zarf bırakarak"], d: 2 }
      ],
      ipuclari: [
        "Atölye kâğıdındaki usulü uygula: Önce en kalabalık işarete bak, sonra Türkçede en çok geçen harfe. Takılınca mektubun içindeki “Teyzeme sor” düğmesi her zaman çalışır, puan da götürmez.",
        "Mektubun ilk kelimesi zarftaki ad. O harfleri yerleştirince üç harfli “ben” ve “bir” kendini gösterir. Ev için mutfaktaki fotoğrafın notunu, çıkış için sokak kamerasını aç.",
        "Balık işaretine A, yaprak işaretine E, anahtar işaretine İ harfini dene. Kamerada iki ayrı kişi anlatılıyor: 17.20'de gelen saksılı bey ve 18.41'de çıkan Hoca. İkisini karıştırma."
      ] },
    { id: 2, ad: "Kapının Arkasındaki Ses", soruBaslik: "Patron kim, ona kim yardım etti?",
      giris: "İkinci mektup tekerle açılıyor; anahtarını birinci mektup söylemişti. Hoca patronun yüzünü görmemiş ama sesini duymuş. Beş ifadeyi, Hande Hanım'ın kayıtlarını ve beş yeri gez. Kim neyi saklıyor, neden saklıyor?",
      sorular: [
        { s: "İkinci mektup hangi sayıyla açıldı, bu sayı nereden çıktı?", olc: "kaydir",
          c: ["3; bugün Hoca'nın kayboluşunun üçüncü günü", "12; mektup müzeye saat on ikide geldi", "7; Hoca'nın duvarındaki saat yedide durmuş", "29; Türkçede yirmi dokuz harf var"], d: 2 },
        { s: "Onur'un hangi sözü telefon kaydına uymuyor?",
          c: ["“Perşembe günü Hoca'yla hiç konuşmadım.”", "“Haritayı ağustosta ben götürdüm.”", "“Dört yıldır birlikte çalışıyoruz.”", "“Hoca ‘Bu yerine dönsün’ dedi.”"], d: 0 },
        { s: "Satılmış Efendi'nin sakladığı defterde ne var?",
          c: ["Haritadaki üç satır şifrenin çözümü", "Nihal Hoca'nın verdiği okuma yazma dersleri", "Torununun okuldan kalan ev ödevleri", "Apartmana girip çıkanların gizli listesi"], d: 1 },
        { s: "Kapının arkasındaki patron kim? Onu hangi iki delil birlikte gösteriyor?",
          c: ["Vahit Hoca: otuz yıllık küslük ve perşembe günkü ziyaret", "Zeynep: silinmiş paylaşım ve evin anahtarı", "Satılmış Efendi: gizlediği defter ve cebindeki gözlük", "Ragıp Bey: yarım saatte bir çalan saat ve “herkeze” yazısı"], d: 3 }
      ],
      ipuclari: [
        "Birinci mektubun sondan ikinci cümlesine dön: Anahtar neredeymiş? O şeyin fotoğrafı çalışma odasında. Sonra ikinci mektupta patronun cebinden ne sesi geldiğine bak.",
        "İfadelerde herkesin saatini ara: Kim taşıyor, kiminki ne zaman çalıyor? Zeynep'e gelen mesajdaki yanlış yazılmış kelimeyi başka nerede gördün? Onur için telefon kaydındaki 14 Eylül satırlarını oku.",
        "Tekeri 7'ye getir. Ragıp Bey'in ifadesi biterken cebinden bir çan sesi geliyor. Dükkânın ilanındaki “herkeze” ile cuma günkü mesajı yan yana koy. Satılmış Efendi'nin defterinde kırmızı kalemle kim düzeltme yapmış?"
      ] },
    { id: 3, ad: "Vapur Kalkmadan", soruBaslik: "Hoca hangi binada?",
      giris: "Saat 15.20. Zeynep'e gelen videoda karşı iskeledeki vapur düdük çalıyor. Onur'un atamadığı mektup da elinizde. Bot 16.00'da vapurun buharına saklanıp gidecek. Hande Hanım tek bir bina adı bekliyor.",
      sorular: [
        { s: "Hoca'nın penceresi, düdük çalan vapurdan ne kadar uzakta?", olc: "ses2",
          c: ["Yaklaşık 170 metre", "Yaklaşık 340 metre", "Yaklaşık 680 metre", "Yaklaşık 1.020 metre"], d: 2 },
        { s: "Bot hangi binanın önüne yanaşmalı?",
          c: ["Halat Ambarı'nın önüne", "Resimhane'nin önüne", "Marangozhane'nin önüne", "Kızak'ın önüne"], d: 1 },
        { s: "Üçüncü mektuba göre ekip nasıl davranmalı?",
          c: ["Denizden gelmeli, saat beşi geçirmemeli", "Karadan gelmeli, bekçiyle konuşmalı", "Denizden gelmeli, hava kararınca yanaşmalı", "Karadan gelmeli, önce kızağa bakmalı"], d: 0 }
      ],
      ipuclari: [
        "Videoda buharı görünce ve düdüğü duyunca dokun, süreyi kendin ölç. İkinci mektubun son cümlesini hatırla: Üçüncü mektubun sayısı da bu. Çapa ise eşya listesinde birkaç binayı eliyor, hepsini değil.",
        "Işık hemen gelir, ses yolda oyalanır: saniyede aşağı yukarı 340 metre gider. Çemberi, videodaki saniye kadar yol açacak şekilde büyüt.",
        "2 saniye, 2 kere 340 metre eder. Kıyıda çapalı üç bina var; çemberin yalnız birine değiyor. Üçüncü mektup için tekeri 2'ye getir."
      ] }
  ],

  /* ---------- İLİM DEFTERİ YAPRAĞI ---------- */
  yaprak: {
    harf: "E", baslik: "Harflerin Sayısı", kim: "Kindî", img: "e10_yaprak_harf",
    metin: "Evlâdım, kilitli bir yazı görünce korkma; otur, harflerini say. Bağdatlı Kindî bin yılı aşkın zaman önce bunu yazdı: Her dilin çok sevdiği harfler vardır, saklanan yazı da onları saklayamaz. Biz çoğu zaman bağırana bakarız. Hâlbuki doğruyu, sessizce tekrar eden söyler. Aceleyle zorlanan kilit kırılır, sabırla sayılan kilit açılır."
  },

  /* ---------- ZAMAN ÇİZELGESİ (son ekran) ---------- */
  zaman: [
    ["1 Haziran", "Ragıp Elmas, tersane arşivinden 1878 tarihli haritayı çalar."],
    ["21–23 Ağustos", "Ragıp altındaki şifreyi okuyamayınca haritayı Onur'la Nihal Hoca'ya yollar. Hoca damgayı görür, “Yerine dönsün” der."],
    ["2 Eylül", "Zeynep masanın fotoğrafını paylaşır. Ragıp, haritanın çözülmek üzere olduğunu öğrenir."],
    ["14 Eylül 17.20", "Vahit Hoca özür dilemeye gelir, merdivenden döner; menekşeyi Satılmış Efendi'ye bırakır."],
    ["18.22", "Onur, Ragıp'ın baskısıyla Hoca'yı arar: “Harita yerine dönüyor, araba aşağıda.”"],
    ["18.41", "Hoca gri araca kendi biner. Tersanede, resimhanenin kapısı üstüne kilitlenir."],
    ["O gece", "Hoca haritayı çözer, kimseye söylemez. Ertesi gün “Atölyem var, haber vermezsem beni ararlar” deyip grip notunun yanına bulmaca da koyar."],
    ["15 Eylül 11.06", "Ragıp, Hoca'nın telefonundan Zeynep'e grip mesajını yazar; 11.20'de ekler: “herkeze selam.”"],
    ["16 Eylül 08.50", "Onur birinci zarfı müzenin kapısından atar. Saat onda atölye Hoca'sız başlar."],
    ["Sabah", "Hoca “Hazine kızağın altında” der. Ragıp çamuru kazmaya başlar."],
    ["12.10", "Onur ikinci mektubu getirir. İçinde kendisi için “Ona kızma” yazdığını bilmektedir."],
    ["12.50", "Ragıp ifade verir. Saat 13.00'te cebindeki saat çalar. Çıkınca üçüncü mektubu “At” diye Onur'a verir."],
    ["14.00", "Bekçi, torununa el sallasın diye Hoca'ya telefonunu iki dakikalığına verir. Hoca kamerayı pencereye çevirir: Vapur düdük çalıyor, buharla ses arası 2 saniye."],
    ["15.50", "Hande Hanım'a tek bir bina adı söylenir: Resimhane."],
    ["16.09", "Bot, vapurun buharından çıkıp çapanın önüne yanaşır. Ekip kilidi açar; Hoca kapıda, elinde çay bardağıyla durmaktadır."],
    ["16.25", "Ragıp, kızağın altında dördüncü çukurun içinde bulunur."],
    ["Bir hafta sonra", "Satılmış Efendi ilk mektubunu okur. İlim Defteri'nin beşinci yaprağı duvardan iner."]
  ]
};
