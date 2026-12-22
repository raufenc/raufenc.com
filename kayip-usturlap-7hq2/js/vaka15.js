/* Vaka 15 — Üç Harfin Sırrı (büyük final)
   ÇİZELGE (betikle denetlendi: _yapim/araclar15/hesap.py)
   Hicrî 1211 (milâdî 1796–97) Sâliha Hatun, Serçeli Çeşme'yi ve önündeki arsayı vakfeder · 1288 (1871–72) mahalle haritası, çeşme çizili, arsada “mevkuf” yazıyor · 1290 (1873–74) Kudret'in kâğıdının tarihi, “boş arsa” diyor ·
   1929 ilkbaharı Ârif Efendi on talebesiyle kitabeyi kopya eder, kutuyu servili taşın altına koyar.
   2 Mayıs 2029 Çarşamba davetiyeler dağıtılır · 3 Mayıs Perşembe 14.00 Beyza sürtme alır, 14.40 yağmur, Kudret yanında ·
   4 Mayıs Cuma 15.40 Nilgün girer (kutu 3,2 kg) · 16.10 haritayı verir (0,8) · 16.20–16.45 Kudret Zehra'yı üst salonda oyalar · 16.55 Nilgün çıkar (3,2) · 17.05 oda kilitlenir ·
   22.25 Tahir Usta Merdivenli'de conta değiştirir · 23.40 Merdivenli, 00.10 Narlı, 00.45 Serçeli sökülür · 01.10 kamyonet Taş İskele yolunda · 01.20 vinç, 18 tur → 6 m → Kayıkhane → Mercan ·
   5 Mayıs Cumartesi 07.10 Kudret'in mesajı · 07.25 Safiye → Münir · 07.35 Münir → Beyza · 07.40 Beyza boşluğu görür · 08.15 kapak yok · 10.15 direk fotoğrafı · 13.01 öğle, kutu ·
   16.35 Kudret ofiste yok · 16.50 Mercan kalkar · 17.29 Kız Kulesi açığı · 8 Mayıs Salı akşamı taş yerine konur.
   Güneş (Üsküdar, 5 Mayıs 2029): doğuş 05.58, öğle 13.01 (gölge tam kuzeyde), batış 20.03. */
(window.VAKALAR = window.VAKALAR || {})[15] = {
  no: 15,
  ad: "Üç Harfin Sırrı",
  adParca: ["Üç Harfin", "Sırrı"],
  dosyaNo: "2029/05",
  kapak: "s15_kapak",
  hava: "acik",
  girisAlt: "Bir gecede üç çeşmenin yazısı söküldü.<br>Birinin hiç kimseye okutmak istemediği tek bir kelime var.",
  bulutEk: "o",
  ifadeTarihi: "05.05.2029",
  bitisBaslik: "Serçeli yine şırıl şırıl!",
  kisilerAciklama: ["Komiser Hande bu sefer telefonda değil, yanında. Üç ifade 1. görevden sonra gelecek.", "İfadeleri delillerle karşılaştır. Önemli gördüğün cevaba dokunursan işaretlenir."],
  digerleri: [
    ["p_hande", "Komiser Hande Yılmaz", "Üsküdar Emniyeti · bugün hep yanınızda"],
    ["p_kemal", "Kemal Usta", "Müzenin bekçisi · giren çıkan her kutuyu tartar"],
    ["p4_nuri", "Nuri Dede", "Bal ustası · sergiye Karadeniz'den geldi"],
    ["p7_faruk", "Faruk Amca", "Okul hademesi · sergiye Konya'dan geldi"],
    ["p8_hasan", "Hasan Reis", "Denizci · sergiye Ege'den geldi"],
    ["p_ayse", "Ayşe Sümeyra Enç", "Sen! Bu akşamki serginin en merak edilen misafiri."]
  ],
  gorevGrup: ["GÖREV 1 · KELİMELERİN AİLESİ", "GÖREV 2 · TAŞIN YAŞI", "GÖREV 3 · KIZ KULESİ'NE DOĞRU"],
  asama2: { bildirim: "📂 Yeni: 4 ifade ve 3 yer açıldı" },
  asama3: { yer: "kapi", bildirim: "⏱️ Kudret Bey ortada yok! Taş hâlâ İstanbul'da olabilir." },
  belge: {
    ust: "ÜSKÜDAR · SAKAYOKUŞU MAHALLESİ",
    metin: "Bu belge, on beş kelimeyi beş aileye kavuşturan, bir taşın yaşını tek sözünden okuyan, kendisine emanet edileni sahibine ulaştıran",
    imza1: ["Zehra Aydın", "Müze Müdürü"],
    imza2: ["Hande Yılmaz", "Komiser"],
    alt: "adına, Serçeli Çeşme'nin suyu yeniden aktığı akşam verilmiştir."
  },
  defterOrnek: "Örnek:\nk-t-b → kitap, kâtip, ...\nTaş onarıma gitti sözü: kim → kim → kim?\n18 tur = kaç metre?",
  odak: {
    "kb-sabah-ayse": "10% 42%", "kb-sabah-safiye": "82% 36%", "kb-muze-zehra": "27% 24%", "kb-golge-ayse": "64% 52%",
    "kb-teras-nuri": "52% 28%", "kb-teras-faruk": "66% 28%", "kb-teras-hasan": "84% 26%", "kb-bot-kudret": "22% 46%", "kb-su-tahir": "37% 30%"
  },
  sohbetKisi: { ayse: ["p_ayse", "Sen"], zehra: ["p_zehra", "Zehra Teyze"] },

  kisiler: {
    zehra:  { ad: "Zehra Aydın", rol: "Müze müdürü · teyzen", portre: "p_zehra" },
    beyza:  { ad: "Beyza Koç", rol: "Mimarlık öğrencisi · çeşmeleri ölçüyor", portre: "p15_beyza" },
    tahir:  { ad: "Tahir Yontar (Tahir Usta)", rol: "Taş ustası", portre: "p15_tahir" },
    kudret: { ad: "Kudret Alpman (Kudret Bey)", rol: "Emlakçı · arsaya otel yapmak istiyor", portre: "p15_kudret" },
    nilgun: { ad: "Nilgün Sezer (Nilgün Hanım)", rol: "Eski Kayıtlar Odası'nda memur", portre: "p15_nilgun" },
    munir:  { ad: "Münir Deniz (Münir Amca)", rol: "Emekli vapur kaptanı · balkonundan her şeyi görür", portre: "p15_munir" },
    safiye: { ad: "Safiye Gonca (Safiye Hanım)", rol: "Köşedeki çiçekçi", portre: "p15_safiye" },
    kemal:  { ad: "Kemal Usta", rol: "Müzenin bekçisi", portre: "p_kemal" },
    nuri:   { ad: "Nuri Dede", rol: "Bal ustası", portre: "p4_nuri" },
    faruk:  { ad: "Faruk Amca", rol: "Okul hademesi", portre: "p7_faruk" },
    hasan:  { ad: "Hasan Reis", rol: "Denizci", portre: "p8_hasan" },
    hande:  { ad: "Komiser Hande Yılmaz", rol: "Üsküdar Emniyeti", portre: "p_hande" },
    ayse:   { ad: "Ayşe Sümeyra", rol: "Dedektif", portre: "p_ayse" }
  },

  /* ---------- SİNEMALAR ---------- */
  sinema: {
    giris: [
      { img: "s15_kapak", hareket: "kb-yakin",
        metin: "5 Mayıs 2029, cumartesi. Üsküdar. Erguvanlar açmış, Boğaz ışıl ışıl. Bu akşam altıda teyzenin müzesinde bir sergi açılacak. Adı: “Elden Ele”." },
      { img: "s15_muze", hareket: "kb-yakin",
        metin: "Yüz yıl önce Müderris Ârif Efendi bir defter yazmış, on yaprağını on çocuk talebesine emanet etmişti. Dokuzu bir bir döndü, müzede bekliyor. Onuncusundan hâlâ ses yok. Bu akşam bu yapraklar defterin eski kapağına kavuşacak." },
      { img: "s15_muze", hareket: "kb-muze-zehra", konusan: "zehra",
        metin: "Kapak yok, Ayşe! Yapraklar yerinde, eldivenlerim yerinde, kapak yok! Kutusu bomboş. Dün ikindide elimle okşadım ben onu." },
      { img: "s15_sabah", hareket: "kb-yakin",
        metin: "Aynı saatlerde üst mahallede, Sakayokuşu'nda da herkes sokakta. Merdivenli Çeşme'nin yazılı taşı yok. Narlı'nınki yok. Serçeli'ninki yok. Üçü de dün gece yerindeydi." },
      { img: "s15_sabah", hareket: "kb-sabah-safiye", konusan: "safiye",
        metin: "Merak etmeyin canım, onarıma götürmüşler! Kim mi götürmüş? E... götürmüşler işte." },
      { img: "s15_sabah", hareket: "kb-sabah-ayse", konusan: "ayse",
        metin: "Bir gecede üç taş, bir de kapak. Teyze, hırsız ya çok meraklı ya da bir şeyi hiç kimse okumasın istiyor." },
      { img: "s15_kapak", hareket: "kb-sag", konusan: "hande",
        metin: "Bu sefer telefon yok, ben de geliyorum. Kurallar aynı: teyzenden ayrılma, kimseyle tek başına yüzleşme, dokunma, göster. Rıhtımda parmaklığın önüne geçmek de yok. Bir de... on beşinci dosya oldu Ayşe. Biraz da ben senden öğreneyim." },
      { baslik: true, metin: "Dedektif Ayşe Sümeyra Enç · Vaka Dosyası 15" }
    ],
    gorev1: [
      { img: "s15_golge", hareket: "kb-yakin",
        metin: "Saat 13.01. Direğin gölgesi kısala kısala bir çocuk boyundan da kısa kaldı, ucu servili taşın üstüne oturdu. Tahir Usta demirini taşın kenarına soktu. Taş inledi, kalktı." },
      { img: "e15_kutu", hareket: "kb-yakin", konusan: "ayse",
        metin: "Bakır bir kutu! Teyze, Ârif Efendi bizi yüz yıldır burada bekletmiş!" },
      { img: "e15_kutu", hareket: "kb-yakin", konusan: "zehra",
        metin: "İçinde Serçeli'nin vakfiyesinden bir kopya var, yani vakfedenin sözünün yazılı olduğu kâğıt. Ama tarihi yazmamış, altına not düşmüş: “Yılı, kitabenin son sözündedir.” Ah büyük dedem ah... Yine bilmece." },
      { img: "e15_ofis", hareket: "kb-sag", konusan: "kudret",
        metin: "Kutu mutu anlamam ben. Benim de kâğıdım var, hem de 1290'dan. Orası boş arsaymış, dedemin dedesi almış. Çeşmeyi sonradan kondurmuşlar. Pazartesi hakkımı istiyorum, buyurun." }
    ],
    gorev2: [
      { img: "e15_ofis", hareket: "kb-yakin", konusan: "hande",
        metin: "Taşların gittiğini kimse görmeden Kudret Bey biliyormuş. Ofisine gittik. Anahtarları masada, kendisi yok. Taş bu ağırlıkla uzağa gitmez. Bulacağız." },
      { img: "s15_sabah", hareket: "kb-yakin", konusan: "tahir",
        metin: "Komiserim, bir şey diyeceğim. Dün gece evde değildim. Merdivenli'nin musluğu damlıyordu, contasını değiştirdim. Yirmi yıldır üçünün contası da bendendir. İyiliğin lafını edersem tadı kaçar sandım." },
      { img: "s15_teras", hareket: "kb-teras-nuri", konusan: "nuri",
        metin: "Kızım! Bal getirdim. Yazısına değil tadına bak diye bu sefer etiket yapıştırmadım. Otobüstekilere de tattırdım, ilk kavanoz Bolu'da bitti." },
      { img: "s15_teras", hareket: "kb-teras-faruk", konusan: "faruk",
        metin: "Kapıda biri “sergi iptal” dedi. “Kimden duydun?” dedim, sustu. Ben de girdim. Bunu bana sen öğrettin kızım." },
      { img: "s15_teras", hareket: "kb-teras-hasan", konusan: "hasan",
        metin: "Hoş geldin faslı bitti mi? Ben denizi gözlüyorum. Bir taş kaçıracak adam bu yokuştan yukarı değil, aşağı gider. Aşağısı da su." }
    ],
    final: [
      { img: "s15_nilgun", hareket: "kb-yakin", konusan: "nilgun",
        metin: "Zehra Hanım... Beni kimse çağırmadı, kendim geldim. Kapağı dün ben çıkardım. Kudret Bey ev sahibim, üç aylık kira borcum vardı. “Bir gece bakıp geri vereceğim” dedi. Bu sabah çeşmeyi görünce ne yaptığımı anladım. Kapak hâlâ onda." },
      { img: "s15_nilgun", hareket: "kb-sag",
        metin: "Adı defterinde yazılı. Bunu söylemiyorsun. Defterini usulca kapatıyorsun; kendi ağzıyla anlatsın." },
      { img: "s15_nilgun", hareket: "kb-yakin", konusan: "zehra",
        metin: "Buraya kendi ayağınızla gelmek kolay değildi Nilgün Hanım. Savcıya da böyle anlatın, ben yanınızda gelirim. Yaptığınızın hesabı sorulacak. Ama bana selam vermeye de geleceksiniz. O kira işini de keşke bana söyleseydiniz." },
      { img: "s15_teras", hareket: "kb-teras-hasan", konusan: "hasan",
        metin: "Şu beyaz tekneye bak kızım. Burnu suya gömülmüş, taş gibi yükü var. Kız Kulesi'nin açığında dolanıyor, birini bekliyor. Komiserine söyle, kuzeyden insin. Akıntı arkasından itsin." },
      { img: "s15_bot", hareket: "kb-yakin",
        metin: "17.29. Teras parmaklığının arkasında kimse nefes almıyor. Aşağıda polis botu köpükten kocaman bir yay çiziyor. Mercan duruyor. Halıya sarılı taş güvertede, defterin kapağı da kamarada, sapasağlam." },
      { img: "s15_bot", hareket: "kb-bot-kudret", konusan: "kudret",
        metin: "Bir taş için mi bütün bu gürültü? Üstünde topu topu beş satır yazı var!" },
      { img: "s15_bot", hareket: "kb-sag", konusan: "hande",
        metin: "Evet, beş satır. Beşincisi tek bir kelime. Okunmasın diye söktünüz, bir çocuk okudu." },
      { img: "s15_su", hareket: "kb-su-tahir", konusan: "tahir",
        metin: "Salı akşamına yetiştirdik işte. Taş yerinde, su yerinde. Kızım, bu da senin. Dedem de taş ustasıydı, çocukken Ârif Efendi'den ders okumuş. “Çeşmenin son sözünü okuyan bir çocuk çıkarsa ona ver” derdi. Kırk yıldır takım çantamda, keskilerin altında." },
      { img: "e15_yaprak_harf", hareket: "kb-yakin", konusan: "zehra",
        metin: "Onuncu yaprak! Köşesindeki harf T, adı da “Kelimenin Kökü”. Demek üç harfin dersini Ârif Efendi yüz yıl önce yazıp bırakmış." },
      { img: "e15_onyaprak", hareket: "kb-yakin",
        metin: "Sergi cumartesi akşamı dokuz yaprakla açılmıştı. Bu gece, müzede, lambanın altında on yaprak yan yana. Zehra Teyze gözlüğünü siliyor, siliyor, bir türlü takmıyor. “Köşelerindeki harfleri sen oku” diyor. “Sırayla.”" },
      { img: "e15_onyaprak", hareket: "kb-sag", konusan: "ayse",
        metin: "Okudum, Teyze. İkinci kelimeyi zaten tanıyorum. Cumartesi günü onu “emin”in yanına ben koymuştum; kökleri aynıydı. Güvendiğin kişiye emin dersin, ona bıraktığına da... işte bunu." },
      { img: "e15_onyaprak", hareket: "kb-yakin", konusan: "zehra",
        metin: "On yaprağın arkasından bir sayfa daha çıktı Ayşe. Ben bakmadım. On yaprağı tamamlayan, İlim Defteri'nde onu da açarmış. Açan ben değilim." },
      { img: "s15_su", hareket: "kb-sag", konusan: "munir",
        metin: "Gürültü Defteri, 8 Mayıs, 21.10. Serçeli Çeşme, şırıl şırıl. Şikâyetim yoktur." }
    ]
  },

  /* ---------- YERLER ---------- */
  yerler: [
    { id: "muze", ad: "Müzenin Hazırlık Odası", img: "s15_muze", asama: 1,
      metin: "Uzun masa, pamuk eldivenler, camı yeni silinmiş bir vitrin. Dokuz yaprak yan yana duruyor, yanlarındaki kadife kutu boş. Kapı zorlanmamış. Zehra Teyze: “Cuma beşi beş geçe kilitledim. Kutunun kapağı kapalıydı, içine bakmadım. Bakacaktım ki...”",
      deliller: ["kapak_kutusu", "davetiye", "kapak_foto", "arif_mektup"] },
    { id: "serceli", ad: "Serçeli Çeşme", img: "e15_serceli", asama: 1,
      metin: "Tepesinde kuşlar için küçük bir su çanağı, çanağın kenarında da taştan serçeler var. Adını oradan almış. Bugün serçeler de şaşkın. Musluğun üstünde, yazılı taşın durduğu yer dikdörtgen bir boşluk. Taşı sökerken borusunu da zedelemişler, su damla damla geliyor. Beyza biraz ötede, elindeki tebeşiri arkasına saklıyor.",
      deliller: ["cesme_izi", "surtme"] },
    { id: "meydan", ad: "Direkli Meydan", img: "e15_direk", asama: 1,
      metin: "Serçeli'nin hemen önünde avuç içi kadar bir meydan. Ortasında adam boyunda eski bir taş direk, dört yanında dört işlemeli taş. Çocuklar burada sek sek oynarmış. Saat 10.15, güneş yandan vuruyor.",
      deliller: ["direk", "kroki"] },
    { id: "arsa", ad: "Tahta Perdenin Arkası", img: "e15_hafriyat", asama: 1,
      metin: "Çeşmenin yanındaki boş arsayı tahta perdeyle çevirmişler. Komiser Hande önden girdi, sonra sizi çağırdı: “Üç taş arıyorduk. İkisini moloz kasasında bulduk.”",
      deliller: ["iki_tas", "tabela"] },
    { id: "arsiv", ad: "Eski Kayıtlar Odası", img: "e15_arsiv", asama: 1,
      metin: "Tavana kadar gri kutular. Nilgün Hanım, müzeye verdiği eski haritanın bir eşini masaya seriyor. Eli titriyor, iki kere düşürüyor. Zehra Teyze masanın öbür ucuna geçti. Kırık taşlardaki, haritadaki, eski kâğıtlardaki on beş kelimeyi küçük taş parçalarına yazdı: “Ayşe'ciğim, ben bunlara tek tek bakınca bir şey göremiyorum. Sen bir de yan yana koy.”",
      deliller: ["harita", "kok"] },

    { id: "kutu", ad: "Servili Taşın Altı", img: "s15_golge", asama: 2,
      metin: "Bakır kutu yeşermiş, ama kapağı hâlâ sıkı. İçinden kalın bir kâğıt, bir tutam lavanta, bir de ceviz kadar, taştan bir serçe çıktı. Beyza çeşmenin tepesine bakıp güldü: “Demek küçüğü yüz yıldır buradaymış!”",
      deliller: ["vakfiye", "ebced"] },
    { id: "ofis", ad: "Kudret Bey'in Ofisi", img: "e15_ofis", asama: 2,
      metin: "Cam masada kocaman bir otel maketi. Komiser Hande önde, siz kapının yanındasınız. Kudret Bey: “Bakın, burası havuz!” Parmağını tam Serçeli Çeşme'nin durduğu yere koyuyor.",
      deliller: ["kudret_kagit", "ofis_foto"] },
    { id: "kose", ad: "Çiçekçinin Köşesi", img: "s15_sabah", asama: 2,
      metin: "Safiye Hanım'ın dükkânı köşede, Münir Amca'nın balkonu tam çeşmenin üstünde. Biri haberi dağıtıyor, öbürü saatini yazıyor. Komiser Hande: “Sizin gibi iki komşu daha olsa bu mahalleye kamera takmam.”",
      deliller: ["gurultu", "kamyonet", "safiye_mesaj", "mahalle_grubu"] },

    { id: "kapi", ad: "Kemal Usta'nın Masası", img: "e15_kapi", asama: 3,
      metin: "Saat 16.35. Müzenin girişi. Kemal Usta tartısını okşuyor: “O usturlap işinden beri giren çıkan her kutuyu tartarım. Alınan alınır, ben yazarım.” Komiser Hande de ofisten aldığı bloknotu poşetiyle masaya koydu.",
      deliller: ["kapi_defteri", "bloknot"] },
    { id: "vinc", ad: "Taş İskele'nin Vinci", img: "e15_vinc", asama: 3,
      metin: "Yokuşun dibi. Yüksek taş duvarın kenarında demirden, elle çevrilen eski bir vinç. Aşağıda üç küçük iskele var, her biri başka derinlikte. Sen teyzenle parmaklığın gerisindesin. Vincin ağzında taze mermer tozu parlıyor.",
      deliller: ["vinc", "iskele_olcu"] },
    { id: "iskele", ad: "Rıhtım Bekçisinin Kulübesi", img: "e15_iskele", asama: 3,
      metin: "Kulübenin duvarında çivili bir tekne defteri. Münir Amca aşağı inmiş, kaptanlığı tutmuş, durmadan denizi gösteriyor. Siz yukarıdaki geniş sahanlıktasınız. Saat 17.05.",
      deliller: ["sefer", "hali_parca"] }
  ],

  /* ---------- İFADELER ---------- */
  ifadeler: [
    { kisi: "zehra", asama: 1, baslik: "Zehra Teyze anlatıyor",
      soru: [
        ["Kapağın içinde ne vardı?", "Kendi değerinden başka bir şey daha vardı. Ârif Efendi 1929'da talebeleriyle Serçeli'nin başına gitmiş, taştaki yazıyı kapağın içine harf harf çekmiş. Davetiyeye de yazdık bunu. Yazmaz olaydık."],
        ["Fotoğrafını çekmedin mi?", "Çektim ama telefonla, lambanın altında. Tam son kelimenin üstünde kocaman bir parlama var. Doğru dürüst fotoğrafı bugün çekilecekti."],
        ["Cuma günü odada kimler vardı?", "Nilgün Hanım haritayı getirdi, teşekkür ettim. Sonra Kudret Bey geldi, “Üst salonu bir gösterin” dedi. Yirmi beş dakika avizeleri sordu. Adam avize almaya gelmiş sanırsın."],
        ["“Kitabe” ne demek?", "Çeşmenin, köprünün, okulun alnına konan yazılı taş. Kim yaptırdı, niçin yaptırdı, ne istedi, orada yazar."]
      ] },
    { kisi: "beyza", asama: 1, baslik: "Beyza anlatıyor",
      soru: [
        ["Tebeşir çizgileri senin mi?", "...Benim. Ödevim için çeşmeleri ölçüyorum. Sabah boşlukları görünce “Benden bilecekler” dedim, tebeşiri sakladım. Saklayınca daha beter oldu, değil mi?"],
        ["Serçeli'nin yazısını kâğıda aldın mı?", "Perşembe günü. Kâğıdı taşa koyup kurşun kalemle üstünden geçince yazı çıkıyor. Son kelimeye gelmiştim ki yağmur indirdi, kâğıdın ortası dağıldı."],
        ["Yanında kimse var mıydı?", "Kudret Bey. Elinde serginin davetiyesi vardı, çok kibardı. “Bu çeşmeleri ben onartacağım” dedi. Hangi taşta ne yazdığını tek tek sordu, ben de anlattım. Serçeli'nin taşında hem “vakfeyledi” yazdığını, hem yılının saklı olduğunu söyledim. Rengi değişti."],
        ["Taşların gittiğini nasıl öğrendin?", "Fırında Münir Amca söyledi, 07.35'te. “Onarıma gitmiş” dedi. Hiç aklım almadı, koştum. 07.40'ta gözümle gördüm, polisi aradım."]
      ] },
    { kisi: "tahir", asama: 1, baslik: "Tahir Usta anlatıyor",
      soru: [
        ["Bu taşları söken usta mı?", "Usta sökse köşesi kırılmaz. Üçünün de köşesi gitmiş. Acelesi varmış, ağırlığından da habersizmiş."],
        ["Dün gece neredeydiniz?", "Evdeydim kızım. Erkenden yattım. ...Öyle yani."],
        ["Serçeli'nin mermeri eski mi?", "Hem de nasıl. O damar Marmara'daki eski bir ocaktan. Dedem anlatırdı, o ocak 1840'larda kapanmış. Ondan sonra kimse o taştan bir çakıl bile bulamamış."],
        ["Meydandaki direk ne işe yarıyor?", "Çocukken gölgesine bakıp eve yemeğe koşardık. Sabah bir yanda, ikindi öbür yanda. Gölge kısalıp dibe toplandı mı bilirdik ki öğle oldu."]
      ] },
    { kisi: "kudret", asama: 2, baslik: "İfade tutanağı",
      soru: [
        ["Arsa neden sizin olsun?", "Kâğıdım var! 1290'da dedemin dedesi Kadri Ağa almış. Üstünde ne çeşme var ne ağaç. Hem haritada ne yazıyor? “Mevkuf”. Yani durdurulmuş, bırakılmış, bomboş arsa."],
        ["Vakıf olabilir mi?", "Hangi vakıf? Taşı görelim, okuyalım. Ha, taş yok mu? Ne yazık."],
        ["Taşların gittiğini nasıl duydunuz?", "Safiye Hanım'dan. Bütün mahalle ondan duyar. Ben sabah dokuza kadar evden çıkmadım, telefona da bakmadım."],
        ["Kamyonetiniz dün gece neredeydi?", "Tamircide. Çarşambadan beri. Arka lambası kırıktı."]
      ] },
    { kisi: "nilgun", asama: 2, baslik: "İfade tutanağı",
      soru: [
        ["Müzeye niçin geldiniz?", "Sergi için eski haritayı getirdim. Zehra Hanım'a teslim ettim, imzaladı."],
        ["Kutunuzda çıkarken ne vardı?", "Hiçbir şey. Boş kutuyla döndüm. ...Boştu."],
        ["Kudret Bey'i tanır mısınız?", "Ev sahibim. Yani... kirayı ona veriyorum. Vermeye çalışıyorum."],
        ["İyi misiniz?", "Bugün üç kişi sordu bunu. İyiyim. Bir bardak su içsem geçer."]
      ] },
    { kisi: "munir", asama: 2, baslik: "İfade tutanağı",
      soru: [
        ["Gece ne gördünüz?", "Gördüm değil, yazdım! Kırk yıl vapurda seyir defteri tuttum, o huy bende kaldı. Şimdi Gürültü Defteri tutuyorum. Kapı çarpan, kedi kovalayan, hepsi içinde."],
        ["Hırsızları görünce neden aramadınız?", "Dubaları vardı, tepelerinde sarı ışık dönüyordu. Belediye çalışıyor sandım. Hatta içimden “Aferin” dedim. İçimden dediğime çok utanıyorum."],
        ["Vinç sesi duydunuz mu?", "Cır, cır, cır! Kol tam on sekiz kere döndü. Uykum kaçınca sayı sayarım. Genelde koyun olur."],
        ["Taşların onarıma gittiğini kim söyledi?", "Safiye Hanım. Yediyi yirmi beş geçe, balkona doğru bağırdı. Ben de fırında Beyza kızıma söyledim."]
      ] },
    { kisi: "safiye", asama: 2, baslik: "İfade tutanağı",
      soru: [
        ["Taşların onarıma gittiğini nereden biliyorsunuz?", "Herkes biliyor kızım! Sabahtan beri herkese ben söyledim."],
        ["Size kim söyledi?", "A... Dur. Kimse bana gelip söylemedi. Telefonuma mesaj geldiydi. Bakıver, gözlüğüm çiçeklerin arasında kaldı."],
        ["Gidip çeşmeye baktınız mı?", "Bakmadım. Yok dediler ya, yok olan şeye nasıl bakayım?"]
      ] }
  ],

  /* ---------- DELİLLER ---------- */
  deliller: {
    /* müze */
    kapak_kutusu: { ad: "Boş kadife kutu", tur: "eser", ikon: "📦", img: "s15_muze",
      satir: [["Eser", "İlim Defteri'nin kapağı"], ["Nesi var", "Yeşil deri, içi tahta; iç yüzü kâğıt kaplı"], ["Boyu, eni", "35 × 25 cm"], ["Ağırlığı", "0,8 kg"], ["Durumu", "KAYIP. Dokuz yaprak yerinde, hiçbirine dokunulmamış."]],
      not: "Yaprakların her biri bir sergi parçası, ama hırsız hiçbirine dokunmamış. Yalnız kapağı almış." },
    davetiye: { ad: "Serginin davetiyesi", tur: "belge", ikon: "💌",
      baslik: "“ELDEN ELE” SERGİSİ",
      satir: [["Ne zaman", "5 Mayıs 2029 Cumartesi, saat 18.00"], ["Nerede", "Üsküdar Gökbilim Müzesi"], ["İlk defa göreceksiniz", "İlim Defteri'nin kapağı. İç yüzünde Serçeli Çeşme kitabesinin 1929'da alınmış tam kopyası var."], ["Dağıtıldığı gün", "2 Mayıs Çarşamba; bütün mahalleye"]] },
    kapak_foto: { ad: "Kapağın iç yüzü, okunuşuyla", tur: "el", ikon: "📷",
      baslik: "Zehra Teyze'nin telefonundaki fotoğraftan",
      satirlar: ["Sâliha Hatun bu suyu vakfeyledi", "Suyu kesilmeye, arsası satılmaya", "Gelene geçene emanettir", "Yılını soran son söze baksın:", "( . . . )"],
      not: "Yazı eski harflerle; Zehra Teyze bugünkü harflerle okudu. Son satırda tek bir kelime var. Lamba tam ortasına parlamış; baştan iki, sondan iki harfi seçiliyor." },
    arif_mektup: { ad: "Ârif Efendi'nin mektubu", tur: "el", ikon: "✉️",
      baslik: "Üsküdar, 1929 ilkbaharı",
      satirlar: ["Evlâtlarım,", "Serçeli'nin yazısını on talebemle kopya ettik. Aslının bir suretini de sakladık.", "Taşın başına bir hâl gelirse telaş etmeyin. Direğin yanına varın, gölgenin en kısa olduğu ânı bekleyin. Ucu hangi taşa bakarsa, emanet onun altındadır.", "Ârif"],
      not: "Zehra Teyze: “Taşın başına bir hâl gelirse, diyor. Gelmedi ki bakalım! Yüz yıl aile boyu merak ettik, kimse taşı kaldırmaya cesaret edemedi.”" },

    /* serçeli */
    cesme_izi: { ad: "Boşluğun kenarı", tur: "foto", ikon: "🔍", img: "e15_serceli",
      bilgi: "Serçeli Çeşme · polis fotoğrafı · 09.20",
      not: "Kenarda taze keski izleri var. Sağ alt köşede taştan üçgen bir parça kalmış. Beyaz tebeşir çaprazları ise izlerin altında: onlar sökülmeden önce çizilmiş." },
    surtme: { ad: "Beyza'nın kalem kopyası", tur: "not", ikon: "✏️",
      baslik: "Serçeli kitabesi · 3 Mayıs Perşembe, 14.00",
      satirlar: ["1. satır: “... vakfeyledi” (okunuyor)", "2. satır: “... arsası satılmaya” (okunuyor)", "3. satır: “... emanettir” (okunuyor)", "4. satır: “Yılını soran son söze baksın”", "5. satır: tek kelime. İlk iki harfi hı ile ye, son iki harfi elif ile te. Ortası yağmurda dağıldı!"] },

    /* meydan */
    direk: { ad: "Direk ve dört taş", tur: "foto", ikon: "☀️", img: "e15_direk",
      bilgi: "Direkli Meydan · 5 Mayıs 2029 · saat 10.15",
      not: "Taşların üstünde birer kabartma var: servi, lale, papatya, yıldız. Şu anda gölge uzun, laleli taşın yanına düşüyor." },
    kroki: { ad: "Beyza'nın meydan krokisi", tur: "kayit", ikon: "🧭",
      baslik: "DİREKLİ MEYDAN · KROKİ",
      alt: "Pusulayla ölçtüm.",
      sutun: ["Taş", "Direğin hangi yanında"],
      satir: [["Servili", "Kuzey"], ["Yıldızlı", "Doğu"], ["Papatyalı", "Güney"], ["Laleli", "Batı"]],
      dip: "Meydan güneye açık. Güneş sabah yıldızlı taraftan gelir, öğleyin papatyalı tarafta en tepeye çıkar, ikindide laleli tarafa geçer." },

    /* arsa */
    iki_tas: { ad: "Moloz kasasındaki taşlar", tur: "foto", ikon: "🪨", img: "e15_hafriyat",
      bilgi: "Tahta perdenin arkası · polis fotoğrafı · 09.45",
      not: "Kasada iki yazılı taş var: Narlı'nınki ile Merdivenli'ninki. Çöp gibi, yazıları alta gelecek biçimde atılmışlar. Serçeli'nin taşı burada yok. Üzerlerinde vakıf ya da arsa sözü geçmiyor; biri emanetten, biri ilimden söz ediyor." },
    tabela: { ad: "Arsadaki tabela", tur: "duyuru", ikon: "🏗️",
      satirlar: ["ÇOK YAKINDA BURADA", "BOĞAZ MANZARALI OTEL", "BEŞ KAT · YÜZME HAVUZU", "ALPMAN EMLAK"],
      notDuyuru: "Tabela çarşamba günü asılmış. Arsanın kime ait olduğu ise daha belli değil; Kudret Bey hakkını pazartesi isteyecekmiş." },

    /* arşiv */
    harita: { ad: "Sakayokuşu haritası", tur: "belge", ikon: "🗺️",
      baslik: "SAKAYOKUŞU MAHALLESİ · HİCRÎ 1288 (MİLÂDÎ 1871–72)",
      satir: [["Merdivenli Çeşme", "Mektebin yanında, çizili"], ["Narlı Çeşme", "Yokuşun ortasında, çizili"], ["Serçeli Çeşme", "Meydanın kenarında, çizili"], ["Önündeki arsa", "İçine tek kelime yazılmış: “mevkuf”"]] },
    kok: { ad: "On beş taş kelime", tur: "v15_kok", ikon: "🧩",
      ust: "Kelimelerin de ailesi olur. Birbirine akraba gelenleri aynı rafa diz. Altlarındaki harfler yardım eder; Arapça yazı sağdan sola okunur.",
      ustHarf: "Raf doldu. Bu ailede hangi üç harf hiç değişmiyor? Harflere dokun, bul.",
      not: "Kâtip yazan, mektup yazılan. Âlim bilen, malum bilinen. Vâkıf da vakfeden. “Mevkuf” onunla aynı rafta; kalıbı ise “mektup” ile “malum”un kalıbı. Kitabenin son kelimesi ise “hayır”ın rafında tamamlandı: HAYRAT." },

    /* kutu */
    vakfiye: { ad: "Kutudan çıkan kâğıt", tur: "el", ikon: "📜",
      baslik: "Serçeli Çeşme'nin vakfiyesinden",
      satirlar: ["Ben Sâliha Hatun. Kendi malımdan yaptırdığım bu çeşmeyi, suyunu ve önündeki arsayı vakfettim; mütevelliye teslim ettim.", "Şartım budur: Suyu kesilmeye, arsası satılmaya. Gelen geçen içe, kuş da içe.", "Suretini çıkaran: Ârif ve on talebesi, 1929", "Ârif'in notu: Yılı, kitabenin son sözündedir."],
      not: "Zehra Teyze: “Mütevelli, vakfa bakan kişi demek. Vakıf malı kimsenin mülkü değildir. Teslim edildikten sonra Sâliha Hatun'un kendisi bile geri alamazdı. Bir şart koştuysa ona da uymak lazımdır; hâkimin değiştirebileceği şartlar yalnız yedi tanedir.”" },
    ebced: { ad: "Son sözün sayısı", tur: "v15_ebced", ikon: "🔢",
      ust: "Eskiden her harf bir sayıyı da gösterirdi; buna ebced denirdi. Kitabelere yıl bazen rakamla değil, bir kelimeyle yazılırdı. Kelimedeki her harfi çizelgede bul, üstüne dokun.",
      ustTop: "Beş sayı da çıktı. Şimdi topla, yılı kur.",
      not: "HAYRAT: 600 + 10 + 200 + 1 + 400 = 1211. Serçeli Çeşme'nin yılı hicrî 1211, milâdî 1796–97." },

    /* ofis */
    kudret_kagit: { ad: "Kudret Bey'in kâğıdı", tur: "belge", ikon: "📃",
      baslik: "ARSA SATIŞ KÂĞIDI (FOTOĞRAFI)",
      satir: [["Tarihi", "Hicrî 1290 (milâdî 1873–74)"], ["Yeri", "Sakayokuşu, direkli meydanın kenarı"], ["Durumu", "“Boş arsadır. Üstünde çeşme, yapı, ağaç yoktur.”"], ["Satın alan", "Alpmanoğlu Kadri Ağa"], ["Komiser Hande'nin notu", "Aslı uzmana gitti. Gerçek mi, sahte mi, pazartesi öğreneceğiz."]] },
    ofis_foto: { ad: "Ofisin penceresi", tur: "foto", ikon: "🚐", img: "e15_ofis",
      bilgi: "Alpman Emlak · polis fotoğrafı · 14.20",
      not: "Maketteki havuz, çeşmenin tam üstüne gelmiş. Pencerenin önünde beyaz bir kamyonet duruyor. Sağ arka lambası kırık, kırmızı bantla yapıştırılmış." },

    /* köşe */
    gurultu: { ad: "Münir Amca'nın Gürültü Defteri", tur: "kayit", ikon: "📓",
      baslik: "GÜRÜLTÜ DEFTERİ · 4 MAYIS'I 5 MAYIS'A BAĞLAYAN GECE",
      sutun: ["Saat", "Gürültü"],
      satir: [["22.25", "Merdivenli'de Tahir Usta. Elinde kova, musluğu söktü taktı. Islık çalmadı, aferin."], ["23.40", "Merdivenli'ye beyaz kamyonet geldi. Sarı ışık, dubalar. Tak tak tak."], ["00.10", "Aynı kamyonet, Narlı. Tak tak."], ["00.45", "Aynı kamyonet, Serçeli. En uzun burada kaldı."], ["01.20", "Taş İskele'den vinç sesi. Kol 18 kere döndü."], ["01.40", "Sessizlik. Uyudum."]] },
    kamyonet: { ad: "Fırının kamerası", tur: "kamera", ikon: "📹",
      kareler: [{ kam: "FIRIN · Taş İskele yolu", saat: "05.05.2029  01:10:22", img: "e15_kamyonet", gece: true }],
      not: "Beyaz bir kamyonet iskeleye iniyor. Sağ arka lambası kırık, üstünde bant var." },
    safiye_mesaj: { ad: "Safiye Hanım'ın telefonu", tur: "mesaj", ikon: "📱", kisi: "Kudret Bey (Alpman Emlak)", sahip: "Safiye Hanım",
      mesajlar: [
        { kim: "o", saat: "5 Mayıs 07.10", metin: "Hayırlı sabahlar Safiye Hanım. Çeşmelerin taşlarını onarıma götürmüşler. Komşular telaş etmesin, bir haber veriverin." },
        { kim: "ben", saat: "5 Mayıs 07.22", metin: "Aa öyle mi, ben söylerim herkese 🌷" }
      ] },
    mahalle_grubu: { ad: "Mahalle grubu", tur: "mesaj", ikon: "💬", kisi: "Sakayokuşu Komşuları", sahip: "Safiye Hanım",
      mesajlar: [
        { kim: "ben", saat: "5 Mayıs 07.24", metin: "Komşular çeşmelerin taşları onarıma gitmiş, telaş yok 🌷" },
        { kim: "o", saat: "5 Mayıs 07.38", metin: "Münir Amca: Ben de duydum. Beyza kızıma da söyledim." },
        { kim: "o", saat: "5 Mayıs 07.44", metin: "Beyza: Şimdi baktım, taşlar SÖKÜLMÜŞ, köşeleri kırık! Onarım böyle olmaz. Polisi aradım." },
        { kim: "o", saat: "5 Mayıs 08.05", metin: "Komiser Hande: Görevlilere sordum. Onarım diye bir iş yok. Kimse bir şeye dokunmasın." }
      ] },

    /* kapı */
    kapi_defteri: { ad: "Kapıdaki tartı defteri", tur: "kayit", ikon: "⚖️",
      baslik: "4 MAYIS CUMA · GİREN ÇIKAN",
      sutun: ["Kim", "Girerken", "Çıkarken", "Not"],
      satir: [
        ["Tahir Usta", "14.05 · sandık 12,0 kg", "14.30 · sandık 4,0 kg", "8 kg'lık taş altlığı bıraktı"],
        ["Beyza", "15.10 · rulo 0,6 kg", "15.35 · rulo 0,6 kg", "Çizim gösterdi, geri aldı"],
        ["Nilgün Hanım", "15.40 · kutu 3,2 kg", "16.55 · kutu 3,2 kg", "0,8 kg'lık haritayı bıraktı"],
        ["Kudret Bey", "16.20 · eli boş", "16.45 · eli boş", "Avizeleri sordu, ceketi kolundaydı"]
      ],
      dip: "Kemal Usta: “Tarttım, yazdım, kimseye kutusunu açtırmadım. Misafire ayıp olur dedim. Hesabı size kaldı.”" },
    bloknot: { ad: "Bloknottaki iz", tur: "not", ikon: "🖊️",
      baslik: "Üst sayfa yırtılmış; altındaki sayfada kalemin izi kalmış",
      satirlar: ["Cumartesi 17.30", "K. Kulesi açığı", "Alıcı kendi teknesiyle gelecek", "Taş + kapak, parası elden"] },

    /* vinç */
    vinc: { ad: "Elle çevrilen vinç", tur: "foto", ikon: "⚙️", img: "e15_vinc",
      bilgi: "Taş İskele · polis fotoğrafı · 17.00",
      not: "Kol bir dönünce küçük çark da bir döner; o büyüğü, büyük de makarayı çevirir. Levha: “Küçük çark 12 diş, büyük çark 36 diş. Makara bir tam dönüşte 1 metre halat salar.”" },
    iskele_olcu: { ad: "Üç iskele", tur: "kayit", ikon: "🪜",
      baslik: "TAŞ İSKELE · VİNCİN AĞZINDAN AŞAĞIYA",
      sutun: ["İskele", "Kaç metre aşağıda"],
      satir: [["Çardaklı", "3 metre"], ["Kayıkhane", "6 metre"], ["Dip İskele", "9 metre"]],
      dip: "Rıhtım bekçisinin yazısı: “Yük vincin ağzından iner. Hangi iskeleye indirdiysen yaz.” Kimse yazmamış." },

    /* iskele */
    sefer: { ad: "Tekne defteri", tur: "kayit", ikon: "🛥️",
      baslik: "5 MAYIS CUMARTESİ · KALKIŞLAR",
      sutun: ["Tekne", "Bağlı olduğu iskele", "Kalkış", "Gideceği yer"],
      satir: [["Pamuk", "Çardaklı", "16.30", "Kanlıca"], ["Mercan", "Kayıkhane", "16.50", "Yakın sular, akşama dönecek"], ["Poyraz", "Dip İskele", "17.20", "Adalar"]],
      dip: "Bekçinin notu: Pamuk ile Poyraz bu sabah bağlandı. Mercan dün akşamdan beri buradaydı." },
    hali_parca: { ad: "İskeledeki kırıntılar", tur: "foto", ikon: "🧶", img: "e15_iskele",
      bilgi: "Kayıkhane · polis fotoğrafı · 17.05",
      not: "Tahtaların üstünde kahverengi bir halı parçası, birkaç mermer kırığı. Kayıkhane'nin tekne yeri bomboş." }
  },

  /* ---------- GÖREVLER ---------- */
  gorevler: [
    { id: 1, ad: "Kelimelerin Ailesi", soruBaslik: "Hırsız neyi okutmak istemiyor?",
      giris: "Üç taş sökülmüş, bir kapak çalınmış. Önce hırsızın aslında neyin peşinde olduğunu bul. Eski Kayıtlar Odası'ndaki on beş kelimeyi ailelerine ayır; haritadaki garip kelime de orada. Ârif Efendi'nin mektubunu da unutma: Öğle yaklaşıyor.",
      sorular: [
        { s: "Hırsız aslında hangi taşın peşindeydi?",
          c: ["Merdivenli'ninkinin: en eskisi odur", "Narlı'nınkinin: emanetten söz ediyor", "Serçeli'ninkinin: öbür ikisini kasaya atmış", "Üçünün de: hepsini satacaktı"], d: 2 },
        { s: "Müzeden neden yalnız defterin kapağı çalındı?",
          c: ["Yeşil derisi yapraklardan pahalı olduğu için", "İçinde Serçeli'nin yazısının kopyası olduğu için", "Sergi açılamasın, davetliler dönsün diye", "Yapraklarla birlikte götürürken düşürdükleri için"], d: 1 },
        { s: "Haritada arsanın içine yazılan “mevkuf” ne demek?", olc: "kok",
          c: ["Durdurulmuş, boş bırakılmış yer", "Yazılmış, kayda geçmiş yer", "Bilinen, tanınan yer", "Vakfedilmiş yer"], d: 3 },
        { s: "Ârif Efendi'nin emaneti hangi taşın altında?", olc: "golge2",
          c: ["Servili taşın", "Laleli taşın", "Papatyalı taşın", "Yıldızlı taşın"], d: 0 }
      ],
      ipuclari: [
        "Moloz kasasında kaç taş var, hangisi eksik? Sonra davetiyeyi oku: Kapağın içinde ne varmış? On beş kelimede ise anlama değil, harflere bak: “Kitap” ile “kâtip”i yan yana koy, ortak harfleri ara. Öbür aileler de böyle bulunur.",
        "Kâtip yazan, mektup yazılan. Vâkıf vakfeden; mevkuf da mektubun kalıbında. Direğe gelince: Gölge sabah uzundur, öğleye doğru kısalır, hep güneşin tam karşısına düşer. Öğleyin güneş hangi taşın tarafında? Beyza'nın krokisi söylüyor.",
        "Kasada Serçeli'nin taşı yok; kapağın içinde de onun kopyası var. Mevkuf, vakıfla aynı kökten: V-K-F, vakfedilmiş demek. Öğleyin güneş güneydedir, en kısa gölge kuzeye düşer. Krokide kuzeydeki taş servili."
      ] },
    { id: 2, ad: "Taşın Yaşı", soruBaslik: "Kudret Bey'in kâğıdı tutuyor mu?",
      giris: "Kudret Bey “1290'da orası boş arsaydı” diyor. Çeşme ne zamandan beri orada? Bakır kutunun yanında son sözün sayısını çıkar. Sonra mahalleye kulak ver: “Onarıma gitti” sözü ağızdan ağza dolaşmış. Başını bul.",
      sorular: [
        { s: "Kitabenin son sözü hangi yılı söylüyor?", olc: "ebced",
          c: ["Hicrî 811", "Hicrî 1201", "Hicrî 1210", "Hicrî 1211"], d: 3 },
        { s: "Kudret Bey'in kâğıdındaki hangi söz doğru olamaz?",
          c: ["“Yeri, meydanın kenarı”: Orada meydan yok", "“Üstünde çeşme yoktur”: Çeşme 79 yıl önce yapılmış, haritada da var", "“Satın alan Kadri Ağa”: Böyle biri yaşamamış", "“Hicrî 1290”: O yıllarda milâdî takvim vardı"], d: 1 },
        { s: "Kâğıt sahte olmasa bile, vakfiyedeki söze göre Kadri Ağa o arsayı satın alabilir miydi?", olc: "vakif",
          c: ["Alamazdı: Vakıf malı kimsenin mülkü değildir, şartı da bellidir", "Alabilirdi: Aradan yetmiş dokuz yıl geçmiş, eski söz düşer", "Alabilirdi: Ama çeşmenin suyunu kesmemesi gerekirdi", "Alamazdı: Onu yalnız Sâliha Hatun'un torunları alabilirdi"], d: 0 },
        { s: "“Taşlar onarıma gitti” sözü ilk kimden çıktı?", olc: "zincir3",
          c: ["Safiye Hanım'dan", "Münir Amca'dan", "Kudret Bey'den", "Beyza'dan"], d: 2 }
      ],
      ipuclari: [
        "Son sözün her harfini çizelgede bul, beş sayıyı topla. Sonra herkese aynı soruyu sor: Sen kimden duydun? Mesajların saatlerine dikkat et.",
        "Kâğıdın, haritanın ve çeşmenin yılını alt alta yaz; hangisi önce? Vakfiyedeki şartı bir daha oku. Söz de zincir gibidir: Baştaki halkayı bulana kadar geri git.",
        "600 + 10 + 200 + 1 + 400 = 1211. Demek çeşme 1290'dan 79 yıl önce yapılmış; 1288 haritasında da yerinde duruyor. Vakıf malı kimsenin mülkü olmaz; şart da “arsası satılmaya” diyor. Beyza Münir'den, Münir Safiye'den, Safiye 07.10'da Kudret Bey'in mesajından duymuş. Beyza ise boşluğu ilk 07.40'ta görmüş."
      ] },
    { id: 3, ad: "Kız Kulesi'ne Doğru", soruBaslik: "Kapak ve taş nerede?",
      giris: "Akşam yaklaşıyor, Kudret Bey kayıp. Kapağı müzeden biri çıkarmış, taşı biri vinçle denize indirmiş. Kemal Usta'nın tartısı, vincin çarkları, tekne defteri... Üçünü birleştir, Komiser Hande'ye tek bir yer söyle.",
      sorular: [
        { s: "Defterin kapağını müzeden kim çıkardı?",
          c: ["Tahir Usta, altlık sandığıyla", "Nilgün Hanım, arşiv kutusuyla", "Beyza, çizim rulosuyla", "Kudret Bey, ceketinin içinde"], d: 1 },
        { s: "Vincin kolu 18 kere döndü. Taş hangi iskeleye indi?", olc: "oran2",
          c: ["Çardaklı: 3 metre aşağı", "Dip İskele: 9 metre aşağı", "Hiçbirine: 18 metre halat denize ulaşır", "Kayıkhane: 6 metre aşağı"], d: 3 },
        { s: "Polis botu nereye gitmeli?",
          c: ["Kız Kulesi'nin açığına, Mercan'a", "Kanlıca'ya, Pamuk'un peşine", "Adalar'a, Poyraz'ın peşine", "Kız Kulesi'nin açığına, Poyraz'a"], d: 0 }
      ],
      ipuclari: [
        "Tartı defterinde girenle çıkanı karşılaştır, bıraktığını da düş. Kimin hesabı tutmuyor? Vinçte ise kol ile makara aynı hızda dönmüyor.",
        "Kapağın kaç kilo olduğu boş kutunun yanında yazıyor. Vinci düşün: Küçük çark bir tur atınca 12 diş ilerler, büyüğün 36 dişi var. Büyüğün bir kere dönmesi için küçük kaç tur atar? Sonra o iskeledeki teknenin adına bak.",
        "Nilgün Hanım 0,8 kiloluk haritayı bırakmış, kutusu yine 3,2 kilo: Yerine 0,8 kiloluk kapak girmiş. Kol 3 kere dönünce makara 1 kere döner; 18 tur 6 metre eder, orası Kayıkhane. Kayıkhane'deki tekne Mercan. Bloknotta “17.30, K. Kulesi açığı” yazıyor."
      ] }
  ],

  /* ---------- YAPRAK ---------- */
  yaprak: { harf: "T", baslik: "Kelimenin Kökü", kim: "Halîl bin Ahmed (rahmetullahi aleyh)", img: "e15_yaprak_harf",
    metin: "Evlâdım, kelimeler de ağaç gibidir; dalına bakıp şaşırırsan kökünü ara. Basralı Halîl bin Ahmed (rahmetullahi aleyh), Arapçanın ilk sözlüğü sayılan Kitâbü'l-Ayn'da kelimeleri kök harflerine göre topladı. Çoğu zaman üç harf bulur, çevresinde koca bir aile görürdü. Sen de bir sözün eğrisini doğrusunu bilemezsen acele etme, köküne in. Rüzgâr dalı eğer, kökü eğemez." },

  /* ---------- ZAMAN ÇİZELGESİ ---------- */
  zaman: [
    ["1211", "Sâliha Hatun, Serçeli Çeşme'yi ve önündeki arsayı vakfeder. Milâdî 1796–97."],
    ["1929", "Ârif Efendi on talebesiyle kitabeyi kopya eder, kutuyu servili taşın altına saklar."],
    ["Perşembe", "Beyza, Kudret'e taşta ne yazdığını anlatır. Kudret'in elinde serginin davetiyesi de vardır."],
    ["Cuma 16.55", "Nilgün Hanım, haritanın yerine kapağı koyduğu kutuyla müzeden çıkar."],
    ["22.25", "Tahir Usta Merdivenli'nin contasını gizlice değiştirir."],
    ["23.40", "Kudret'in kamyoneti: önce Merdivenli, sonra Narlı, en son Serçeli."],
    ["01.20", "Taş, 18 turda 6 metre aşağıya, Kayıkhane'deki Mercan'a iner."],
    ["07.10", "Kudret “onarıma gitti” sözünü Safiye Hanım'a yazar. Beyza boşluğu ancak yarım saat sonra görecektir."],
    ["13.01", "Gölge servili taşa düşer, kutu bulunur."],
    ["17.29", "Polis botu Mercan'ı Kız Kulesi'nin açığında durdurur."],
    ["Salı akşamı", "Taş yerine konur, su yeniden akar, onuncu yaprak verilir."]
  ]
};
