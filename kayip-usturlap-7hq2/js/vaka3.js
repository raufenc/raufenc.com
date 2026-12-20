/* Kayıp Yolcu — vaka verisi (Dosya 3)
   Dedektif: Ayşe Sümeyra Enç (oyuncu "sen") */
(window.VAKALAR = window.VAKALAR || {})[3] = {
  no: 3,
  ad: "Kayıp Yolcu",
  adParca: ["Kayıp", "Yolcu"],
  dosyaNo: "2027/04",
  kapak: "s3_kapak",
  hava: "yagmur",
  girisAlt: "Fırtınalı bir Ege gecesi. Bir feribot, üç metrelik dalgalar ve küpeştede asılı kalmış ıslak bir palto.<br>Herkes “denize düştü” diyor. Ya düşmediyse?",
  bulutEk: "c",
  ifadeTarihi: "10.04.2027",
  bitisBaslik: "Kayıp yolcu bulundu!",
  kisilerAciklama: ["Diğer yolcuların ve mürettebatın ifadeleri 1. görevden sonra Süvari Halil Bey'den gelecek. Şimdilik Süvari Bey'i, Nermin Hanım'ı ve Zehra Teyze'yi dinleyebilirsin.", "İfadeleri delillerle karşılaştır. Cevaplara dokunursan işaretlenir."],
  digerleri: [
    ["p_hande", "Komiser Hande Yılmaz", "Üsküdar Emniyeti · telefonla yardım ediyor"],
    ["p3_cem", "Yüzbaşı Cem Arıkan", "Sahil Güvenlik · fırtınada, denizde, botta"],
    ["p_ayse", "Ayşe Sümeyra Enç", "Sen! Nisan ara tatilinde teyzenle Bodrum'a gidiyorsun."]
  ],
  gorevGrup: ["GÖREV 1 · DENİZE Mİ DÜŞTÜ?", "GÖREV 2 · KIÇ GÜVERTESİNDE NE OLDU?", "GÖREV 3 · NEREDE SAKLANIYOR?"],
  asama2: { bildirim: "📂 Yeni: 4 ifade ve 2 yer açıldı" },
  asama3: { yer: "arac", bildirim: "⏱️ Saat 05.40! Süvari Bey'le araç güvertesine iniyorsunuz." },
  belge: {
    ust: "KÖRFEZ DENİZCİLİK · YAKAMOZ FERİBOTU",
    metin: "Bu belge, 10 Nisan gecesi fırtınalı Ege'de “denize düştü” sanılan yolcunun izini keskin gözü, sabırlı hesabı ve dürüstlüğüyle süren",
    imza1: ["Halil Ertunç", "Süvari"],
    imza2: ["Cem Arıkan", "Sahil Güvenlik Yüzbaşısı"],
    alt: "adına, gemimizin bütün mürettebatının ve Sahil Güvenlik ekibinin teşekkürüyle verilmiştir."
  },
  defterOrnek: "Örnek:\n02.00  gemi E2'de\n02.14  sıçrama · gemi ?\n03.15  bot varıyor · nereye?",
  odak: { "kb-orhan": "20% 30%", "kb-orhan2": "62% 45%", "kb-nermin": "47% 30%", "kb-halil": "50% 28%", "kb-halil2": "82% 28%", "kb-halil3": "36% 20%",
    "kb-zehra": "18% 32%", "kb-ayse": "66% 42%", "kb-ayse2": "28% 40%", "kb-ayse3": "40% 50%", "kb-ayse4": "27% 40%",
    "kb-bulent": "25% 35%", "kb-gokhan": "57% 30%", "kb-cem": "75% 40%", "kb-deniz": "80% 35%" },
  sohbetKisi: { ayse: ["p_ayse", "Sen"], zehra: ["p_zehra", "Zehra Teyze"] },

  kisiler: {
    zehra:  { ad: "Zehra Aydın", rol: "Teyzen · yolculuk arkadaşın", portre: "p_zehra" },
    orhan:  { ad: "Orhan Tekin", rol: "Kayıp yolcu · kamara 214 · yat malzemeleri satıcısı", portre: "p3_orhan" },
    bulent: { ad: "Bülent Sezer", rol: "Orhan Bey'in iş ortağı · kamara 216", portre: "p3_bulent" },
    nermin: { ad: "Nermin Akgül", rol: "Emekli öğretmen · tanık", portre: "p3_nermin" },
    gokhan: { ad: "Gökhan Er", rol: "Çay ocağı görevlisi, 22 yaşında", portre: "p3_gokhan" },
    recep:  { ad: "Recep Aydın", rol: "Tır şoförü · kamara 230", portre: "p3_recep" },
    halil:  { ad: "Süvari Halil Ertunç", rol: "Yakamoz'un süvarisi (gemide kaptana süvari denir)", portre: "p3_halil" },
    deniz:  { ad: "İkinci Kaptan Deniz Yalçın", rol: "Gemi güvenliğinden sorumlu", portre: "p3_deniz" },
    cem:    { ad: "Yüzbaşı Cem Arıkan", rol: "Sahil Güvenlik", portre: "p3_cem" },
    hande:  { ad: "Komiser Hande Yılmaz", rol: "Üsküdar Emniyeti", portre: "p_hande" },
    ayse:   { ad: "Ayşe Sümeyra", rol: "Dedektif", portre: "p_ayse" }
  },

  /* ---------- SİNEMALAR ---------- */
  sinema: {
    giris: [
      { img: "s3_liman", hareket: "kb-sag", efekt: "yagmur",
        metin: "Cuma akşamı, 9 Nisan 2027. İzmir Limanı'na ince bir yağmur çiseliyor. Ara tatil başladı; sen de Zehra Teyze'yle Yakamoz feribotunun gece seferiyle Bodrum'a gidiyorsun. Gemi sabah yediye doğru varacak." },
      { img: "s3_liman", hareket: "kb-orhan", efekt: "yagmur",
        metin: "Rampada kocaman, sert kabuklu bir valizi çeken lacivert paltolu bir adam dikkatini çekiyor. Her birkaç adımda bir dönüp arkasına bakıyor. Sen de cebindeki büyüteci yokluyorsun; alışkanlık işte." },
      { img: "s3_kamara", hareket: "kb-ayse", efekt: "yagmur",
        metin: "Gece 01.49. Fırtına sertleşti, gemi beşik gibi sallanıyor. Uyuyamıyorsun. Koridordan tekerlekli bir valizin tıkırtısı geçiyor: tık tık tık... geminin arka tarafına, kıça doğru." },
      { img: "s3_kamara", hareket: "kb-ayse", konusan: "ayse",
        metin: "Teyzeciğim, gecenin ikisinde, bu fırtınada kim valiz çeker ki?" },
      { img: "s3_kamara", hareket: "kb-zehra", konusan: "zehra",
        metin: "Biri kamarasını şaşırmıştır kızım. Uyu hadi; sabah Bodrum'dayız." },
      { img: "s3_alarm", hareket: "kb-yakin", efekt: "firtina",
        metin: "02.20. Bütün gemide uzun, keskin bir düdük. Hoparlörden ikinci kaptanın sesi: “Denize adam düştü! Denize adam düştü! Bütün yolcular salona!” Tayfalar can yelekleriyle kıça koşuyor." },
      { img: "s3_alarm", hareket: "kb-nermin", konusan: "nermin", efekt: "yagmur",
        metin: "Gördüm! Şu pencereden gördüm! Kocaman, kapkara bir şey küpeşteden aşağı gitti, sonra “şlap” diye bir ses! Biri düştü, biri düştü!" },
      { img: "s3_kopru", hareket: "kb-halil", konusan: "halil",
        metin: "Saat 02.30. Salonda yoklama yaptık; biri eksik: 214 numaralı kamaradaki Orhan Tekin. Kamarasında da yok. Paltosu kıç güvertesinde küpeşteye takılı, telefonu yerde. İhbar gelir gelmez Sahil Güvenlik'e haber verdim; bot yolda. Ama dalgalar üç metre, gece zifiri karanlık." },
      { img: "s3_kopru", hareket: "kb-zehra", konusan: "zehra",
        metin: "Süvari Bey, yeğenim iki zor vakayı çözdü; gözü çok keskindir. Biz de Komiser Hande Hanım'ı aradık. İzin verirseniz yanınızda durup yardım etsin; ben de hiç yanından ayrılmam." },
      { img: "s3_kapak", hareket: "kb-yakin", konusan: "hande", tel: true, efekt: "yagmur",
        metin: "Ayşe Sümeyra, Süvari Halil Bey'le konuştum. Sahil Güvenlik aramaya başladı; kendi hesaplarını da yapacaklar. Ama doğru kareyi ne kadar erken bulursak o kadar iyi. Kıç güvertesine, kamaraya, köprüdeki kayıtlara bak. Yalnız şunu unutma: kimseyle tek başına konuşmak yok. Süvari Bey ya da teyzen hep yanında olacak." },
      { baslik: true, metin: "Dedektif Ayşe Sümeyra Enç · Vaka Dosyası 3" }
    ],
    gorev1: [
      { img: "e3_valiz", hareket: "kb-yakin", konusan: "cem", tel: "telsiz", efekt: "yagmur",
        metin: "Köprü, burası Sahil Güvenlik botu! Söylediğiniz karede projektöre bir şey takıldı: sert kabuklu, büyük bir valiz. İçinde hava kalmış, yarısı su üstündeydi. Sapında geminizin bagaj etiketi var: “Kamara 214”. İçinde tek bir giysi yok; ıslak eski gazeteler ve kapakları sıkı kapalı boş kavanozlar. Valizi o kavanozlar yüzdürmüş." },
      { img: "s3_kopru", hareket: "kb-halil", konusan: "halil",
        metin: "Valiz mi? Gazete dolu bir valiz... Peki Orhan Bey nerede?" },
      { img: "s3_kopru", hareket: "kb-ayse2", konusan: "ayse",
        metin: "Süvari Bey, biri gece ikide, içine giysi yerine gazete doldurduğu valizi neden denize atar? Hem yatağına hiç yatılmamış... Bence Nermin Hanım'ın gördüğü “kocaman kara şey” bu valizdi." },
      { img: "s3_kapak", hareket: "kb-yakin", konusan: "hande", tel: true,
        metin: "Dikkatli olalım: Cem Bey denizde aramayı sürdürecek, ikinci bot da yola çıktı; bir insan hayatı söz konusu. Ama sen gemide bak. Süvari Bey yolcuların ve ekibin ifadelerini dosyana gönderdi. Çay ocağına ve resepsiyondaki kayıtlara da bakabilirsin." }
    ],
    gorev2: [
      { img: "s3_gokhan", hareket: "kb-gokhan", konusan: "gokhan",
        metin: "Tamam... doğrusunu söyleyeceğim. Bardak yıkarken kartım suya girmesin diye askıya asıyorum. Kural, kartı hep boynunda taşımak. Gece ikiye doğru salona battaniye taşımaya gittim, kart askıda kaldı. Döndüğümde yoktu. Kovulurum diye korktum, “hep boynumdaydı” dedim." },
      { img: "s3_gokhan", hareket: "kb-halil2", konusan: "halil",
        metin: "Kuralı çiğnemenin hesabını vereceksin Gökhan. Ama sonunda doğruyu söyledin, bu çok önemli. Kartının kaybolduğunu hemen söyleseydin araç güvertesine çok daha erken bakardık." },
      { img: "s3_bulent", hareket: "kb-bulent", konusan: "bulent",
        metin: "Yani Orhan... yaşıyor mu? Dün akşam ona şirketin kasasındaki açığı sordum. Müşterilerin peşin verdiği paralar yok. Pazartesi Bodrum'da hesapları denetçiye gösterecektik. “Her şeyi anlatacaksın” dedim; hiç cevap vermedi." },
      { img: "s3_kopru", hareket: "kb-ayse2", konusan: "ayse",
        metin: "Kamerada tek bir adam var; valizi atıyor, paltosunu bırakıyor ve yürüyüp gidiyor. Sonra Gökhan Abi'nin kartıyla 02.19'da araç güvertesine iniyor. Oradan hiçbir kapıdan çıkış yok. Orhan Bey büyük ihtimalle hâlâ aşağıda!" },
      { img: "s3_kopru", hareket: "kb-halil", konusan: "halil",
        metin: "Araç güvertesine birlikte ineceğiz: ben, Deniz Hanım ve bir tayfa. Teyzen de sen de hep yanımızda olacaksınız. Kimse tek başına hiçbir şeye yaklaşmayacak; sen yalnızca gözünü kullanacaksın." }
    ],
    final: [
      { img: "s3_arac", hareket: "kb-halil3", konusan: "halil",
        metin: "Kimse tıra yaklaşmasın. Araç güvertesine girişi durduruyoruz; kaçış yolları boş kalacak, başında iki tayfa bekleyecek. Tır yerinde duracak, motoru çalıştırılmayacak. Polis teslim alana kadar araç çıkışı başlamayacak. Deniz Hanım, uzaktan seslenip içeridekinin iyi olup olmadığını sorun; sağlık görevlimiz hazır beklesin." },
      { img: "s3_arac", hareket: "kb-halil3",
        metin: "Deniz Hanım uzaktan, sakin bir sesle seslendi: “Orhan Bey, iyi misiniz? Sağlık görevlimiz burada.” Brandanın altından titrek bir ses geldi: “İyiyim... Üşüdüm sadece.” Sağlık görevlisi brandayı aralayıp ona bir battaniye uzattı; tayfa başında bekledi." },
      { img: "s3_arac", hareket: "kb-ayse3", konusan: "deniz",
        metin: "Tır gözetime alındıktan sonra kartı eldivenle aldım, poşete koydum; delil olarak Cem Bey'e vereceğim. Aferin Ayşe Sümeyra, izleri sen gördün." },
      { img: "s3_final", hareket: "kb-yakin",
        metin: "06.55. Fırtına dindi; Yakamoz pembe bir şafakta Bodrum Limanı'na yanaştı. Tır, polislerin gözü önünde rampadan ağır ağır indirildi; Yüzbaşı Cem mavi brandayı kaldırdı. Altından battaniyeye sarılı, ıslak gömlekli bir adam çıktı: Orhan Tekin." },
      { img: "s3_final", hareket: "kb-cem", konusan: "cem",
        metin: "Bütün gece iki botla, üç metrelik dalgaların içinde sizi aradık Orhan Bey. Arkadaşlarımız da canlarını tehlikeye attı. Gelin, şu battaniyeye sarının; konuşacak çok şeyimiz var." },
      { img: "s3_final", hareket: "kb-orhan2", konusan: "orhan",
        metin: "Müşterilerin parasını harcadım, geri ödeyemedim... “Denizde kayboldu” derlerse kimse beni aramaz, ben de kamyonla sessizce giderim sandım. Herkesi korkuttum. Özür dilerim." },
      { img: "s3_final", hareket: "kb-ayse4", konusan: "hande", tel: true,
        metin: "Bir yanlışı örtmek için çok daha büyük bir yanlış yapmış; bütün bir gemiyi, Sahil Güvenlik'i, ailesini korkutmuş. Şimdi hem parayı hem bu geceyi hesap verecek. Ayşe Sümeyra, valizin yerini hesaplaman ekiplerin işine çok yaradı. Aferin." },
      { img: "s3_son", hareket: "kb-sag",
        metin: "Öğlene doğru gökyüzü masmavi. Recep Bey kamyonuna yeniden branda bağlıyor, bu sefer düğümleri iki kez kontrol ederek. Nermin Hanım gözlüğünü takmış, herkese “Ben bir şey gördüm ama ne gördüğümü bilmiyormuşum!” diye gülüyor." },
      { img: "s3_son", hareket: "kb-zehra", konusan: "zehra",
        metin: "Gördün mü kızım? Gökhan küçük bir hatasını saklamaya kalktı ama sonunda doğruyu söyledi. Orhan Bey ise bir yalanı örtmek için daha büyüğünü kurdu. Yalan insanı kurtarmıyor; sadece daha derine çekiyor." }
    ]
  },

  /* ---------- YERLER ---------- */
  yerler: [
    { id: "kic", ad: "Kıç Güvertesi", img: "e3_kic", asama: 1,
      metin: "Geminin en arkasındaki açık güverte; denizciler buraya “kıç” der. Yağmur yatay yağıyor. Süvari Bey'in yanında, kapı ağzından bakıyorsunuz; daha ileri gitmek yasak. Küpeştede (geminin kenarındaki korkuluk) sırılsıklam lacivert bir palto, altında yerde bir telefon. Yan duvarda ekibin kullandığı kartlı çelik bir kapı.",
      deliller: ["palto", "kic_kapi"] },
    { id: "kamara", ad: "Kamara 214", img: "e3_kamara214", asama: 1,
      metin: "Orhan Bey'in tek kişilik kamarası. Süvari Bey ana kartla kapıyı açıyor; içeri girmeden, eşikten bakıyorsunuz. Her şey fazla düzenli.",
      deliller: ["bos_kamara", "bilet"] },
    { id: "kopru", ad: "Kaptan Köşkü", img: "s3_kopru", asama: 1,
      metin: "Geminin beyni. Yeşil ışıklı ekranlar, telsizler; ekip işinin başında. Süvari Bey seni ve teyzeni köprünün arka köşesindeki harita masasına alıyor: “Hiçbir şeye dokunmak yok.” İkinci Kaptan Deniz Hanım: “Sen sürüklenme hesabını yap, ben kontrol edip Sahil Güvenlik'e ileteyim. Onlar da kendi hesaplarıyla karşılaştıracak.”",
      deliller: ["seyir_defteri", "hava_raporu", "arama_haritasi"] },
    { id: "salon", ad: "Yolcu Salonu", img: "s3_nermin", asama: 1,
      metin: "Kocaman pencereleri kıç güvertesine bakan salon. Yolcular battaniyelere sarınmış, kimse uyumuyor. Nermin Hanım pencerenin dibindeki koltukta, elinde soğumuş bir çay.",
      deliller: ["nermin_mesaj", "salon_pencere"] },

    { id: "cayocagi", ad: "Çay Ocağı", img: "e3_cayocagi", asama: 2,
      metin: "Salonun köşesindeki küçük çay ocağı. Çift demlik hâlâ ocakta. Tezgâhın yanında, duvarda küçük bir metal askı var; boş.",
      deliller: ["bos_aski", "ekip_kurallari"] },
    { id: "resepsiyon", ad: "Resepsiyon", img: "e3_resepsiyon", asama: 2,
      metin: "Gece görevlisinin masası. Deniz Hanım bilgisayardan kapı ve kart kayıtlarını, kıç kamerasının kayıtlarını açıyor. Ekrana birlikte bakıyorsunuz.",
      deliller: ["kart_kaydi", "kamara_kaydi", "kamera"] },

    { id: "arac", ad: "Araç Güvertesi", img: "s3_arac", asama: 3,
      metin: "Geminin karnı. Soğuk floresan ışığı, sıra sıra araba ve tırlar, motor yağı kokusu. Süvari Bey, Deniz Hanım ve bir tayfa önde; Zehra Teyze elini omzuna koymuş. Kimse sesini yükseltmiyor. Kapının hemen önünde, ekibin arkasında durup yere bakıyorsun.",
      deliller: ["islak_iz", "dugumler", "arac_listesi"] }
  ],

  /* ---------- İFADELER ---------- */
  ifadeler: [
    { kisi: "halil", asama: 1, baslik: "Süvari Bey anlatıyor",
      soru: [
        ["Alarm nasıl verildi?", "02.17'de Nermin Hanım ile çay ocağından Gökhan köprüye geldi; Nermin Hanım kıçtan bir şeyin düştüğünü söyledi. Aynı dakika geminin yerini kaydettik, kıçtan ışıklı can simidi attırdık, gözcü koyduk, telsizle Sahil Güvenlik'e haber verdik ve dönüş manevrasına başladık. 02.20'de alarmı verip yolcuları salona topladık."],
        ["Gemide kim nereye girebilir?", "Yolcular salona, kamaralara, dış güvertelere çıkabilir. Kıç güvertesindeki çelik kapı ise ekip merdivenine açılır; oradan araç güvertesine iner. O kapılar yalnız ekip kartıyla açılır. Yolculuk boyunca araç güvertesine kimse inmez."],
        ["Orhan Bey'i en son kim gördü?", "Gökhan, onu gece birin yarısında çay ocağında tek başına çay içerken görmüş. Ondan sonra onu gören olmamış."]
      ] },
    { kisi: "nermin", asama: 1, baslik: "Nermin Hanım anlatıyor",
      soru: [
        ["Ne gördünüz?", "Pencerenin dibinde oturuyordum; gemide hiç uyuyamam. Saat 02.14'tü, salonun saatine baktım. Kıçta, küpeştenin üstünden kocaman, kapkara bir şey aşağı gitti. Sonra şlap diye bir ses. Az sonra küpeştede bir palto gördüm."],
        ["Düşen kişinin yüzünü gördünüz mü?", "Yüzünü mü? Yok... Gözlüğüm boynumda asılıydı, takmamıştım; uzağı da iyi göremem. Ama palto orada; kim olacak, o adam düştü işte!"],
        ["Yanınızda kim vardı?", "Çay ocağındaki genç, Gökhan. Saat ikiye doğru bana battaniye getirdi, “Teyzeciğim üşüme” dedi, yanıma oturdu. O da gördü, birlikte köprüye koştuk."]
      ] },
    { kisi: "zehra", asama: 1, baslik: "Zehra Teyze anlatıyor",
      soru: [
        ["Orhan Bey'i akşam gördün mü?", "İki kez. Akşam dokuz buçukta çay ocağında tır şoförü Recep Bey'le konuşuyordu; kamyonu sabah nereye gidecek diye soruyordu. Sonra 23.40'ta, biz çay içerken ortağı Bülent Bey'le yüksek sesle tartıştılar."],
        ["Ne konuşuyorlardı?", "Bülent Bey “Pazartesi her şeyi anlatacaksın!” dedi. Orhan Bey “Pazartesiyi kim görmüş” deyip gitti. Ben de seni alıp kamaraya döndüm; tartışmanın ortasında oturmak olmaz."],
        ["Gece valiz sesini sen de duydun mu?", "Duydum ama önemsemedim, kusura bakma. Sen saate baktın: 01.49 dedin. Ses bizim koridordan geçip kıça doğru gitti."]
      ] },
    { kisi: "bulent", asama: 2, baslik: "İfade tutanağı", ekler: ["hesap_ozeti"],
      soru: [
        ["Tartışmadan sonra ne yaptınız?", "23.50 gibi kamarama, 216'ya gittim. Kızgındım ama yorgundum; yattım. Alarm çalana kadar kamaradan hiç çıkmadım."],
        ["Orhan Bey'le ne konuştunuz?", "Şirketin kasasından para eksik. Sorduğumda paraya dair tek kelime etmedi. Müşteriler yat motorları için peşin para vermiş, motorlar hiç sipariş edilmemiş. Pazartesi Bodrum'da denetçiye hesapları gösterecektik."],
        ["Orhan Bey'e bir şey yaptınız mı?", "Ne? Hayır! Ona kızgınım ama... Ben kimseye el kaldırmam. Kayıtlara bakın."]
      ] },
    { kisi: "gokhan", asama: 2, baslik: "İfade tutanağı",
      soru: [
        ["Gece neredeydiniz?", "Gece boyu çay ocağındaydım. Saat ikiye doğru depodan salona battaniye taşıdım; Nermin Teyze'nin yanında oturuyordum, şlap sesini o zaman duyduk."],
        ["Ekip kartınız nerede?", "Kartım bütün gece boynumdaydı. Kimseye vermedim, hiç çıkarmadım."],
        ["Orhan Bey'i gördünüz mü?", "Gece birin yarısında çay ocağına geldi, bir çay içti. Çok sessizdi, hep tezgâhın yanındaki duvara bakıyordu."]
      ] },
    { kisi: "recep", asama: 2, baslik: "İfade tutanağı",
      soru: [
        ["Gece neredeydiniz?", "Kamaramda, 230'da. Yorgundum, yattım. Alarmla uyandım. Yolculukta araç güvertesine inmek yasak; zaten kapısı kartlı."],
        ["Kamyonunuz nerede, ne taşıyor?", "Araç güvertesinin ortasındaki mavi brandalı tır benim. Bodrum'a mermer tezgâh götürüyorum. Brandayı İzmir'de kendi ellerimle bağladım; hepsi kamyoncu düğümü, sıkı mı sıkı."],
        ["Orhan Bey sizinle konuştu mu?", "Konuştu. Akşam dokuz buçukta çay ocağında “Kamyonun sabah nereye gidiyor?” dedi. “Bodrum'dan iner inmez, saat yedi buçukta Muğla'ya” dedim. Meraklı bir adam diye düşündüm."]
      ] },
    { kisi: "deniz", asama: 2, baslik: "İfade tutanağı",
      soru: [
        ["İhbar geldiğinde neredeydiniz?", "02.16'da köprü merdiveninde Nermin Hanım'la Gökhan'ı karşıladım; ikisi de nefes nefeseydi, salondan koşup gelmişlerdi. Onları köprüye ben çıkardım; Gökhan 02.25'e kadar köprüde yanımızdaydı. Sonra kıç güvertesini, merdivenleri ve dış güverteleri aradık. Can filikalarını da tek tek saydım: altısı da yerinde, kapakları mühürlü, kimse açmamış."],
        ["Makine dairesine bakıldı mı?", "Makine dairesinde bütün gece iki makinistimiz nöbette; kimseyi görmemişler. Kapı kaydında alarmdan önce giriş yok; 03.40'taki tek giriş Süvari Bey'in kontrolü."],
        ["Araç güvertesine indiniz mi?", "Hayır. Yolculuk boyunca kapalı ve ışıkları kısık. Bir yolcunun oraya inebileceği aklımıza gelmedi; çünkü kapıları yalnız ekip kartıyla açılır. Bir ekip kartının kaybolduğunu da bilmiyorduk."]
      ] }
  ],

  /* ---------- DELİLLER ---------- */
  deliller: {
    palto: { ad: "Küpeştedeki palto ve telefon", tur: "foto", ikon: "🧥", img: "e3_kic",
      bilgi: "Kıç güvertesi · tayfanın 02.18'de bulduğu hâliyle · Süvari Bey'in fotoğrafı",
      not: "Lacivert yün palto küpeşteye düzgünce asılmış; rüzgâr çekiştirse de düşmemiş. Süvari Bey eldivenle cebine bakıyor: 214 numaralı kamaranın kartı. Telefon küpeştenin dibinde, paltonun hemen altında, ekranı yere dönük duruyor." },
    kic_kapi: { ad: "Çelik ekip kapısı", tur: "kart", ikon: "🚪",
      ust: "KIÇ EKİP MERDİVENİ · YALNIZ EKİP KARTIYLA",
      alt: "Süvari Bey: “Bu kapı ekip merdivenine açılır. Merdiven aşağıda araç güvertesine iner. Yolcu kartı bu kapıyı açmaz.”" },
    bos_kamara: { ad: "Kamara 214'ün içi", tur: "foto", ikon: "🛏️", img: "e3_kamara214",
      bilgi: "Kamara 214 · 02.35 · eşikten çekildi",
      not: "Yatak hiç bozulmamış, yastık bile kırışmamış. Bagaj rafı bomboş; limanda çektiği o kocaman valiz yok. Dolapta yalnız boş askılar. Prizde takılı bir şarj kablosu, ucunda telefon yok." },
    bilet: { ad: "Orhan Bey'in bileti", tur: "fis", ikon: "🎫",
      satirlar: ["KÖRFEZ DENİZCİLİK · YAKAMOZ", "İZMİR → BODRUM · 09.04.2027 · 21.00", "Yolcu: ORHAN TEKİN", "Kamara: 214 (tek kişilik)", "Araç: YOK · yaya yolcu", "Bagaj: 1 büyük valiz", "Bilet türü: TEK YÖN"],
      not: "Resepsiyondaki çıktısı. Orhan Bey'in gemide arabası yok; yürüyerek binmiş." },
    seyir_defteri: { ad: "Seyir defteri", tur: "kayit", ikon: "📘",
      baslik: "YAKAMOZ · SEYİR DEFTERİ · 9/10 NİSAN GECESİ",
      alt: "Geminin her yarım saatte bir yazılan konumu (haritadaki kare)",
      sutun: ["Saat", "Kare", "Not"],
      satir: [
        ["01.00", "A2", "Rota doğu. Hız sabit."],
        ["01.30", "C2", "Fırtına sertleşti, dalga 3 m."],
        ["02.00", "E2", "Rota ve hız aynı."],
        ["02.17", "—", "İhbar: kıçtan bir şey düştü. Yer kaydedildi, ışıklı can simidi atıldı, Sahil Güvenlik'e bildirildi. Makineler yavaş, dönüş başladı."],
        ["02.20", "—", "DENİZE ADAM DÜŞTÜ alarmı. Yolcular salonda toplanıyor."],
        ["02.30", "—", "Yoklama: 214'teki yolcu yok, kamarasında da değil. Sahil Güvenlik botu yolda, tahmini varış 03.15."]
      ],
      dip: "Kare yazılan saatlerde gemi o karenin tam ortasındaydı (haritadaki sarı noktalar). Gemi 01.00'den 02.17'ye kadar hep aynı hızla doğuya gitti; 02.17'de yavaşlayıp döndü. Haritada her kare 4 deniz mili." },
    hava_raporu: { ad: "Gece hava raporu", tur: "duyuru", ikon: "🌬️",
      satirlar: ["DENİZ HAVA RAPORU · EGE · 9/10 NİSAN", "RÜZGÂR: KUZEYDEN, ÇOK SERT", "DALGA: 3 METRE", "DENİZDE YÜZEN CİSİMLER:", "SAATTE 4 MİL GÜNEYE SÜRÜKLENİR"],
      notDuyuru: "Köprüdeki ekranda. Deniz Hanım: “Denize ne düştüyse rüzgâr ve akıntı onu güneye taşır. Bot, o şeyin düştüğü yere değil, bot vardığında olacağı yere gitmeli.”" },
    arama_haritasi: { ad: "Arama haritası", tur: "rota", ikon: "🗺️",
      ust: "Deniz Hanım haritayı masaya seriyor. Bot 03.15'te arama bölgesine varacak. Önce düşme anında geminin hangi karede olduğunu bul, sonra botun ilk bakacağı kareyi seç. Deniz Hanım hesabını kontrol edip Sahil Güvenlik'e iletecek.",
      sutun: ["A", "B", "C", "D", "E", "F", "G", "H"], satir: 6, olcek: "4 deniz mili",
      yol: ["A2", "B2", "C2", "D2", "E2", "F2", "G2", "H2"],
      nokta: ["A2", "C2", "E2"],
      gemi: "G2",
      kara: ["A5", "A6", "B6", "C6", "D6", "D4", "G6", "H4", "H5", "H6"],
      dusme: "F2", hedef: "F3",
      adim1: "Nermin Hanım sıçramayı 02.14'te gördü. Gemi o anda hangi karedeydi? Seyir defterine bak; rotanın üstündeki kareye dokun.",
      dogru1: "Evet! Gemi yarım saatte iki kare gidiyordu (01.30 C2, 02.00 E2); yani 02.15'e doğru bir kare daha: F2. Bir şey tam burada suya düştü.",
      yanlis1: "Gemi o anda orada değildi. Seyir defterine bak: 01.30'da ve 02.00'de neredeydi? Yarım saatte kaç kare gidiyor?",
      adim2: "Bot 03.15'te varacak. Rüzgâr ve akıntı yüzen şeyi o saate kadar nereye götürür? Hava raporuna bak, kareyi seç, sonra botu gönder.",
      yanlisYer: "Düştüğü yerde değil; o zamandan beri sürükleniyor olmalı. Hava raporu ne diyor?",
      yanlis2: "02.14'ten 03.15'e kaç saat geçiyor? O sürede yüzen şey hangi yöne, kaç kare gider?",
      dogru2: "Bot F3'te bir şey buldu! 02.14'ten 03.15'e yaklaşık bir saat geçti; saatte 4 mil, yani bir kare güneye.",
      bitti: "Bot F3 karesinde. Projektör suyun üstündeki bir şeye tutuldu.",
      bulundu: { img: "e3_valiz", metin: "03.15 · F3. Yüzbaşı Cem telsizden anlatıyor: “Sert kabuklu, büyük bir valiz; içinde hava kalmış, yarısı su üstündeydi. Sapında geminin bagaj etiketi var: Kamara 214. Açtık: içinde tek bir giysi yok. Islak, eski gazeteler ve kapakları sıkı kapalı boş kavanozlar; valizi onlar yüzdürmüş. İnsan araması için kendi hesabımızla aramayı sürdürüyoruz.”" },
      not: "Kamara 214, Orhan Bey'in kamarası. Limanda çektiği valiz de büyük ve sert kabukluydu; kamarasında şimdi valiz yok." },
    nermin_mesaj: { ad: "Nermin Hanım'ın telefonu", tur: "mesaj", ikon: "📱", kisi: "Torunum Elif",
      mesajlar: [
        { kim: "ben", saat: "02.12", metin: "Elif'im uyuyamadım yine. Çay ocağındaki Gökhan oğlum battaniye getirdi, yanımda oturuyor. Ne kibar çocuk." },
        { kim: "ben", saat: "02.15", metin: "Aman Allah'ım!! Biri denize düştü galiba! Gökhan'la köprüye koşuyoruz!" }
      ] },
    salon_pencere: { ad: "Salonun penceresinden", tur: "foto", ikon: "🪟", img: "s3_nermin",
      bilgi: "Nermin Hanım'ın koltuğu · kıç güvertesine bakan pencere",
      not: "Pencere kıç güvertesine bakıyor ama arada yağmur, karanlık ve yirmi metre var. Gözlüksüz biri buradan büyük ve koyu bir şeyi görebilir; ama yüzünü, hatta onun bir insan mı yoksa bir eşya mı olduğunu seçebilir mi?" },

    bos_aski: { ad: "Boş kart askısı", tur: "foto", ikon: "🪝", img: "e3_cayocagi",
      bilgi: "Çay ocağı · tezgâhın yanındaki duvar",
      not: "Askının altında, boyada küçük bir iz: oraya bir kart kayışı uzun süre asılı kalmış gibi. Askı şimdi boş." },
    ekip_kurallari: { ad: "Ekip panosu", tur: "pano", ikon: "📌",
      baslik: "EKİP KARTI KURALLARI",
      metin: "1. Ekip kartı her zaman boyunda taşınır; hiçbir yere bırakılmaz. 2. Kart kimseye ödünç verilmez. 3. Kaybolursa hemen köprüye haber verilir. Ekip kartı; ekip merdivenlerini, depoları ve araç güvertesinin kapılarını açar. Kim, hangi kapıyı, saat kaçta açtı; her geçiş kaydedilir." },
    kart_kaydi: { ad: "Ekip kartı kayıtları", tur: "kayit", ikon: "💳",
      baslik: "EKİP KARTI GEÇİŞLERİ · 10.04.2027",
      alt: "Gece 01.00–05.40 arası · kart okuyucular ve kapı algılayıcıları",
      sutun: ["Saat", "Kart", "Kapı"],
      satir: [
        ["01.56", "Gökhan Er", "Çay ocağı deposu (battaniye)"],
        ["02.16", "Gökhan Er", "Kıç ekip merdiveni"],
        ["02.19", "Gökhan Er", "Araç güvertesi kapısı · GİRİŞ"],
        ["02.21", "Deniz Yalçın", "Kıç ekip merdiveni"],
        ["03.40", "Halil Ertunç", "Makine dairesi (kontrol)"]
      ],
      dip: "Kayıt, kartın hangi kapıda ne zaman okutulduğunu gösterir; kartı kimin tuttuğunu göstermez. Araç güvertesinin bütün kapıları bu listede; her açılış algılayıcıya düşer. Acil çıkışlar içeriden kartsız açılır, açılınca köprüye uyarı gider. 02.19'dan 05.40'a kadar hiçbir kapı açılmamış, acil çıkış uyarısı da yok." },
    kamara_kaydi: { ad: "Kamara kapı kayıtları", tur: "kayit", ikon: "🔑",
      baslik: "KAMARA KAPILARI · 9/10 NİSAN GECESİ",
      sutun: ["Kamara", "Kapı açıldı", "Sonra açıldı", "Sonra açıldı"],
      satir: [
        ["214 · O. Tekin", "23.58", "01.48", "02.35 · Süvari, ana kartla (inceleme)"],
        ["216 · B. Sezer", "23.52", "02.24 (alarmdan sonra)", "—"],
        ["230 · R. Aydın", "22.30", "02.26 (alarmdan sonra)", "—"],
        ["208 · Z. Aydın", "23.47", "02.21 (alarmdan sonra)", "—"]
      ],
      dip: "Kapı her açıldığında kayıt düşülür. Alarm 02.20'de çaldı. 214 numaralı kamaranın kapısı 01.48'den sonra ancak 02.35'te, Süvari Bey incelemeye gelince açılmış." },
    kamera: { ad: "Kıç kamerası kayıtları", tur: "kamera", ikon: "📹",
      kareler: [
        { kam: "KAM-7 · KIÇ GÜVERTESİ", saat: "10.04.2027  02:13:20", img: "e3_kam1", gece: true },
        { kam: "KAM-7 · KIÇ GÜVERTESİ", saat: "10.04.2027  02:13:55", img: "e3_kam2", gece: true },
        { kam: "KAM-7 · KIÇ GÜVERTESİ", saat: "10.04.2027  02:14:10", img: "e3_kam3", gece: true },
        { kam: "KAM-7 · KIÇ GÜVERTESİ", saat: "10.04.2027  02:15:40", img: "e3_kam4", gece: true }
      ],
      not: "Fırtınada kamera yalnız hareket görünce kare kaydetmiş. Yağmur yüzünden yüzler seçilmiyor. İlk karede güverte boş; sonraki karelerde kaç kişi görüyorsun? Adam paltosunu çıkardıktan sonra ne yapıyor?" },
    hesap_ozeti: { ad: "Bülent Bey'in dosyası", tur: "belge", ikon: "📁",
      baslik: "TEKİN & SEZER YAT MALZEMELERİ · KASA ÖZETİ",
      satir: [
        ["Müşterilerden peşin alınan", "3.200.000 TL (11 yat motoru)"],
        ["Fabrikaya verilen sipariş", "Yok"],
        ["Orhan Tekin'in çektiği", "3.060.000 TL (6 ayda, şirket hesabından)"],
        ["Hesapta kalan", "140.000 TL"],
        ["Denetim", "12 Nisan Pazartesi · Bodrum"]
      ] },

    islak_iz: { ad: "Yerdeki ıslak izler", tur: "foto", ikon: "👣", img: "e3_iz",
      bilgi: "Araç güvertesi · kapının önü · 05.45",
      not: "Kapıdan başlayan soluk ayak izleri; kenarlarında beyaz tuz halkaları var. Bu güverte kapalı, yağmur buraya girmez; deniz suyu kuruyunca tuzu böyle iz bırakır. Islak ayakkabılı biri kıç güvertesinden buraya inmiş olmalı. İzler mavi brandalı tıra doğru gidiyor. Tırın arka tekerleğinin dibinde beyaz bir kart duruyor. Kimse yaklaşmıyor; Deniz Hanım uzaktan fotoğrafını çekiyor. Kart, Gökhan'ın kayıp kartına benziyor." },
    dugumler: { ad: "Brandanın ipleri", tur: "foto", ikon: "🪢", img: "e3_dugum",
      bilgi: "Mavi brandalı tır · arka köşe · uzaktan, el feneriyle",
      not: "Soldaki ip, Recep Bey'in anlattığı gibi sıkı bir kamyoncu düğümüyle bağlı. Sağdaki ise ayakkabı bağı gibi gevşek bir fiyonk; brandanın köşesi hafifçe kalkmış. Kimse ipe dokunmuyor." },
    arac_listesi: { ad: "Araç güvertesi listesi", tur: "kayit", ikon: "🚛",
      baslik: "ARAÇ GÜVERTESİ · YÜKLEME LİSTESİ",
      sutun: ["Yer", "Araç", "Sahibi", "Gideceği yer"],
      satir: [
        ["Ön sıra", "Beyaz minibüs", "Otel servisi", "Bodrum"],
        ["Orta", "Mavi brandalı tır", "Recep Aydın", "Muğla (limandan hemen yola çıkacak)"],
        ["Orta", "Kırmızı aile arabası", "Akın ailesi", "Bodrum"],
        ["Arka", "Gri kamyonet", "Bir mobilyacı", "Milas"],
        ["Arka", "Yeşil karavan", "Emekli bir çift", "Datça"]
      ],
      dip: "Liman çıkışında tırların brandası her zaman açılıp bakılmaz; yoğun sabahlarda araçlar sırayla çıkar." }
  },

  /* ---------- GÖREVLER ---------- */
  gorevler: [
    { id: 1, ad: "Denize mi Düştü?", soruBaslik: "Kıç güvertesinde ne oldu?",
      giris: "Bot yolda, deniz kapkaranlık. Önce Sahil Güvenlik'e nereye bakacağını söylemelisin. Kıç güvertesine, kamaraya ve köprüdeki kayıtlara bak; arama haritasını çöz.",
      sorular: [
        { s: "Nermin Hanım sıçramayı gördüğünde (02.14) gemi haritada hangi karedeydi?",
          c: ["E2", "F2", "G2", "F3"], d: 1 },
        { s: "Sahil Güvenlik botu 03.15'te hangi kareye gönderilmeli?",
          c: ["F2", "F3", "G3", "F4"], d: 1 },
        { s: "Bot denizde ne buldu?",
          c: ["Orhan Bey'in paltosunu", "Can simidine tutunmuş Orhan Bey'i", "İçinde giysi değil, ıslak eski gazeteler olan büyük, sert kabuklu bir valiz", "Hiçbir şey bulamadı"], d: 2 },
        { s: "Kamara 214'te dikkat çeken ne?",
          c: ["Orhan Bey erkenden yatıp uyumuş", "Yatağa hiç yatılmamış ve limandaki büyük valiz kamarada yok", "Kamara karıştırılmış, eşyalar yere saçılmış", "Kamarada başka birinin eşyaları var"], d: 1 }
      ],
      ipuclari: [
        "Seyir defterine bak: gemi 01.30'da C2'nin, 02.00'de E2'nin ortasındaydı ve 02.17'ye kadar aynı hızla gitti. Yarım saatte iki kare gidiyorsa 02.14'te nerede olur?",
        "Hava raporunu oku: yüzen şeyler saatte 4 mil güneye sürüklenir; her kare de 4 mil. 02.14'ten 03.15'e yaklaşık ne kadar zaman geçiyor?",
        "Arama haritasında botu doğru kareye gönderince ne bulunduğunu görürsün; bagaj etiketini oku. Sonra kamaradaki bagaj rafına ve yatağa bak."
      ] },
    { id: 2, ad: "Kıç Güvertesinde Ne Oldu?", soruBaslik: "Kim, ne yaptı?",
      giris: "Dört kişinin ifadesi dosyanda; çay ocağı ve resepsiyon açıldı. Kamera karelerine, kart kayıtlarına ve kamara kapılarına bak. Herkesin söylediğini tek tek kayıtlarla karşılaştır.",
      sorular: [
        { s: "Kamera karelerine göre kıç güvertesinde ne oldu?",
          c: ["İki adam küpeştenin yanında boğuştu", "Rüzgâr valizi küpeşteden aşağı düşürdü", "Tek bir adam valizi denize attı, paltosunu küpeşteye bıraktı ve çelik kapıya yürüdü", "Bir adam kayıp denize düştü"], d: 2 },
        { s: "Kimin kendisi hakkında söylediği kayıtlarla çelişiyor?",
          c: ["Bülent Sezer", "Recep Aydın", "Gökhan Er", "Deniz Yalçın"], d: 2 },
        { s: "Bülent Bey'in Orhan Bey'i denize ittiği şüphesini ne çürütüyor?",
          c: ["Bülent Bey'in kızgın olmaması", "Kamarasının kapısı 23.52'den alarmdan sonraki 02.24'e kadar hiç açılmamış; kamerada da tek bir kişi var", "Nermin Hanım'ın onu salonda görmesi", "Bülent Bey'in yüzme bilmemesi"], d: 1 },
        { s: "Eldeki delillere göre 02.16'da Gökhan'ın kartıyla çelik kapıdan geçen adam büyük ihtimalle kim?",
          c: ["Gökhan Er", "Bülent Sezer", "Recep Aydın", "Orhan Tekin"], d: 3 }
      ],
      ipuclari: [
        "Kamera karelerini sırayla izle. Kaç kişi görüyorsun? Son karede adam nereye gidiyor?",
        "Ekip kartı kaydında Gökhan'ın kartı 02.16 ve 02.19'da kullanılmış. Nermin Hanım'ın mesajlarına ve Deniz Hanım'ın ifadesine bak: Gökhan 02.12 ile 02.17 arasında neredeydi? Gökhan ifadesinde kartı için ne demişti?",
        "Kamara kapı kayıtlarında kim, alarmdan önce kapısını hiç açmamış? Paltonun cebinden kimin kamara kartı çıktı?"
      ] },
    { id: 3, ad: "Nerede Saklanıyor?", soruBaslik: "Saat 05.50, liman yaklaşıyor!",
      giris: "Orhan Bey 02.19'da araç güvertesine indi. Deniz Hanım: “05.45'te ekibimizle girdik; kapının iki yanında tayfa bekledi, kimse çıkmadı. Öteki kapılarda da çıkış ya da acil çıkış uyarısı yok.” Gemi bir saat sonra Bodrum'a yanaşacak; araçlar limandan çıkmaya başlayınca iş işten geçer. Süvari Bey'e nereye bakılması gerektiğini söyle; ama kimse bir şeye yaklaşmadan.",
      sorular: [
        { s: "Orhan Bey şu anda büyük ihtimalle nerede saklanıyor?",
          c: ["Can filikalarından birinde", "Makine dairesinde", "Mavi brandalı tırın brandasının altında", "Kendi arabasının bagajında"], d: 2 },
        { s: "Bunu en açık hangi iki iz gösteriyor?",
          c: ["Paltodaki kamara kartı ve telefon", "Kapıdan tıra giden tuzlu ıslak izler ve brandadaki gevşek fiyonk düğüm", "Kamera kareleri ve hava raporu", "Bülent Bey'in dosyası ve bilet"], d: 1 },
        { s: "Orhan Bey neden bu aracı seçmiş olabilir?",
          c: ["Tırın şoförü onun arkadaşı olduğu için", "Akşam Recep Bey'den tırın Bodrum'a varınca hemen, 07.30'da Muğla'ya çıkacağını öğrendiği için", "Tır araç güvertesinin kapısına en uzak araç olduğu için", "Brandanın altı sıcak olduğu için"], d: 1 },
        { s: "Süvari Bey şimdi ne yapmalı?",
          c: ["Ayşe Sümeyra brandayı kaldırıp baksın", "Herkes tırın etrafını sarıp Orhan Bey'e seslensin", "Kimse yaklaşmasın; araç güvertesine giriş durdurulsun, tayfa gözetlesin, Bodrum'da Sahil Güvenlik ve polis açsın", "Recep Bey tırını hemen limandan çıkarsın"], d: 2 }
      ],
      ipuclari: [
        "Deniz Hanım'ın ifadesine dön: filikalar ve makine dairesi için ne dedi? Biletinde Orhan Bey'in arabası var mıydı?",
        "Araç güvertesine yağmur girmez. Yerdeki tuzlu ıslak izler nereden gelmiş, nereye gidiyor? Recep Bey brandayı nasıl bağladığını söylemişti?",
        "Zehra Teyze ve Recep Bey, Orhan Bey'in akşam neyi sorduğunu anlattı. O tır Bodrum'a varınca ne yapacak? Son soruda unutma: kimseyle tek başına yüzleşmek yok."
      ] }
  ],

  /* ---------- ZAMAN ÇİZELGESİ (son ekran) ---------- */
  zaman: [
    ["Cum 21.00", "Yakamoz İzmir'den kalkar. Orhan Tekin büyük, sert kabuklu bir valizle, arabasız biner."],
    ["21.30", "Orhan, Recep Bey'e tırın sabah nereye gideceğini sorar: “Bodrum'dan 07.30'da Muğla'ya.”"],
    ["23.40", "Ortağı Bülent, kasadaki açığı sorar: “Pazartesi her şeyi anlatacaksın!”"],
    ["23.52", "Bülent kamarasına girer; alarma kadar çıkmaz."],
    ["01.30", "Orhan çay ocağında çay içer; gözü hep tezgâhın yanındaki askıdadır."],
    ["01.48", "Orhan valiziyle kamarasından çıkar; 01.49'da Ayşe Sümeyra koridorda tekerlek sesini duyar."],
    ["01.56", "Gökhan depodan battaniye alıp salona taşır; kartını askıda unutur. Kart oradan kaybolur."],
    ["02.12", "Gökhan salonda, Nermin Hanım'ın yanındadır."],
    ["02.14", "Orhan valizi F2 karesinde denize atar; paltosunu küpeşteye asar, telefonunu yere bırakır."],
    ["02.16", "Orhan, Gökhan'ın kartıyla çelik kapıdan girer; 02.19'da araç güvertesine iner, sonra tırın brandasının altına saklanır. Aynı dakikalarda Gökhan, Nermin Hanım'la köprü merdivenindedir."],
    ["02.17", "İhbar köprüye ulaşır; yer işaretlenir, ışıklı can simidi atılır, Sahil Güvenlik'e haber verilir."],
    ["02.20", "“Denize adam düştü!” alarmı. Gemi yavaşlayıp döner; 02.30'da sayımda Orhan'ın eksik olduğu anlaşılır."],
    ["03.15", "Bot, Ayşe Sümeyra'nın hesapladığı F3'te 214 etiketli valizi bulur. Denizde arama sürer."],
    ["05.20", "Kayıtlar incelenir; Gökhan kartını askıda bıraktığını itiraf eder."],
    ["05.45", "Araç güvertesinde tuzlu izler, gevşek düğüm ve kart görülür. Tır gözetime alınır, araçlar yerinde tutulur."],
    ["06.55", "Bodrum'da Sahil Güvenlik ve polis brandayı açar; Orhan Tekin sağ salim bulunur."]
  ]
};
