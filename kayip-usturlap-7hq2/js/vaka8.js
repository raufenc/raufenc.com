/* Fenerdeki Patlama — vaka verisi (Dosya 8)
   Dedektif: Ayşe Sümeyra Enç (oyuncu "sen") · Ege kıyısı, Kartalburnu, temmuz sisi
   Harita (metre, kuzey yukarı): patlama (0,0) · fener (-1500,800) 1700 m/5 sn · iskele (2400,1280) 2720 m/8 sn · barınak (1600,-3000) 3400 m/10 sn
   Kayalık Resif (-400,2600) · Kartal Kayası (-700,-300) · mağaralar kayaya 340 / 510 / 1020 / 1360 m */
(window.VAKALAR = window.VAKALAR || {})[8] = {
  no: 8,
  ad: "Fenerdeki Patlama",
  adParca: ["Fenerdeki", "Patlama"],
  dosyaNo: "2028/07",
  kapak: "s8_kapak",
  hava: "sis",
  girisAlt: "Ege'de sisli bir gece. Önce bir parlama, saniyeler sonra bir gümbürtü.<br>Bir tekne battı, bekçisi kayıp. Herkes ışığı gördü, kimse yerini bilmiyor.",
  bulutEk: "h",
  ifadeTarihi: "09.07.2028",
  bitisBaslik: "Hasan Reis bulundu!",
  kisilerAciklama: ["Öbür ifadeler 1. görevden sonra Barış Üsteğmen'den gelecek. Şimdilik Zehra Teyze'yi ve Salih Dede'yi dinleyebilirsin.", "İfadeleri delillerle karşılaştır. Önemli gördüğün cevaba dokunursan işaretlenir."],
  digerleri: [
    ["p8_hasan", "Hasan Reis", "Martı'nın bekçisi, 61 yaşında · dün geceden beri kayıp"],
    ["p8_baris", "Üsteğmen Barış Aksoy", "Sahil Güvenlik bot komutanı · hep yanında"],
    ["p_hande", "Komiser Hande Yılmaz", "Üsküdar Emniyeti · telefonla yardım ediyor"],
    ["p_ayse", "Ayşe Sümeyra Enç", "Sen! Teyzenle birlikte Kartalburnu Feneri'nde misafirsin."]
  ],
  gorevGrup: ["GÖREV 1 · MARTI NEREDE BATTI?", "GÖREV 2 · KİM, NEDEN?", "GÖREV 3 · HASAN REİS"],
  asama2: { bildirim: "📂 Yeni: 5 ifade ve 5 yer açıldı" },
  asama3: { yer: "bot", bildirim: "📻 Telsizde bir ses var! Sahil Güvenlik botundasın." },
  belge: {
    ust: "KARTALBURNU SAHİL GÜVENLİK BOT KOMUTANLIĞI",
    metin: "Bu belge, 8 Temmuz gecesi sisin içinde kaybolan bir teknenin yerini gözüyle, kulağıyla ve sabrıyla bulan; Hasan Reis'in evine sağ salim dönmesine yol gösteren",
    imza2: ["Barış Aksoy", "Üsteğmen"],
    imza1: ["Salih Usta", "Fener Bekçisi"],
    alt: "adına, bütün Kartalburnu'nun teşekkürüyle verilmiştir."
  },
  defterOrnek: "Örnek:\n23.05  Fenerin üstünde renkli ışıklar?\n23.14  Parlama. Ses kaç saniye sonra geldi?\nRıfat Bey o saatte neredeydi?",
  odak: { "kb-varis-salih": "82% 40%", "kb-patlama-ayse": "47% 24%", "kb-iskele-rifat": "33% 24%", "kb-iskele-baris": "62% 26%",
    "kb-emir-emir": "74% 28%", "kb-emir-salih": "55% 42%", "kb-kurtarma-hasan": "33% 45%", "kb-final-defter": "50% 40%", "kb-final-ayse": "24% 32%" },
  sohbetKisi: { ayse: ["p_ayse", "Sen"], zehra: ["p_zehra", "Zehra Teyze"], salih: ["p8_salih", "Salih Dede"], yasar: ["p8_yasar", "Yaşar"], baris: ["p8_baris", "Barış Üsteğmen"] },

  kisiler: {
    zehra:  { ad: "Zehra Aydın", rol: "Müze müdürü · teyzen", portre: "p_zehra" },
    salih:  { ad: "Salih Dede", rol: "Kartalburnu Feneri'nin bekçisi, 72 yaşında", portre: "p8_salih" },
    rifat:  { ad: "Rıfat Soylu", rol: "Martı'nın sahibi · evi iskelenin hemen üstünde", portre: "p8_rifat" },
    berna:  { ad: "Berna Tok", rol: "Sigorta eksperi (kazayı yerinde inceleyip rapor yazan kişi)", portre: "p8_berna" },
    emir:   { ad: "Emir", rol: "Salih Dede'nin torunu, 13 yaşında", portre: "p8_emir" },
    yasar:  { ad: "Yaşar Güneş", rol: "Balıkçı · Hasan Reis'le aylardır küs", portre: "p8_yasar" },
    defne:  { ad: "Defne Sayar", rol: "Dalış eğitmeni · Martı'nın altını temizledi", portre: "p8_defne" },
    baris:  { ad: "Üsteğmen Barış Aksoy", rol: "Sahil Güvenlik bot komutanı", portre: "p8_baris" },
    hasan:  { ad: "Hasan Reis", rol: "Martı'nın bekçisi", portre: "p8_hasan" },
    hande:  { ad: "Komiser Hande Yılmaz", rol: "Üsküdar Emniyeti", portre: "p_hande" },
    ayse:   { ad: "Ayşe Sümeyra", rol: "Dedektif", portre: "p_ayse" }
  },

  /* ---------- SİNEMALAR ---------- */
  sinema: {
    giris: [
      { img: "s8_varis", hareket: "kb-sag", efekt: "sis",
        metin: "8 Temmuz 2028, cumartesi. Ege kıyısında küçük bir balıkçı köyü: Kartalburnu. Burnun ucundaki beyaz fener yüz kırk yıldır aynı yerde. Bu gece misafirleri var: Zehra Teyze ve sen." },
      { img: "s8_varis", hareket: "kb-varis-salih", konusan: "salih",
        metin: "Hoş geldiniz! Müzeye vereceğimiz eski merceği yarın gösteririm. Bu gece erken yatın, körfeze sis basıyor. Temmuzda böylesini kırk yılda bir gördüm. Ömrüm bu fenerde geçti kızım; sis demek, kulakla görmek demek." },
      { img: "s8_patlama", hareket: "kb-yakin", efekt: "sis",
        metin: "Saat 23.14. Balkondasınız. Birden bütün sis turuncuya kesiyor. Işığın yeri belli değil; sanki denizin tamamı yandı. Derin bir sessizlik... Sonra camları titreten bir gümbürtü." },
      { img: "s8_patlama", hareket: "kb-patlama-ayse", konusan: "ayse",
        metin: "Dede, ne oldu orada? Tekne mi? Neresi yandı, göremiyorum! Her yer aynı renk!" },
      { img: "s8_iskele", hareket: "kb-yakin", efekt: "sis",
        metin: "Sabah acı haber geliyor: Rıfat Soylu'nun yirmi iki metrelik ahşap teknesi Martı yok. Bekçisi Hasan Reis de yok. Sahil Güvenlik bütün gece aradı; sis öyle kalın ki botun burnundan kıçı görünmüyor." },
      { img: "s8_iskele", hareket: "kb-iskele-rifat", konusan: "rifat",
        metin: "Hasan Reis tekneyi benden habersiz çıkarmış! Siste Kayalık Resif'e çarpmış, patlayıp batmış. Aramayı Resif'te yapın. Berna Hanım sigorta raporunu bile yazdı; belli bir kaza bu." },
      { img: "s8_iskele", hareket: "kb-iskele-baris", konusan: "baris",
        metin: "Resif'in çevresinde bir şey bulamadık. Körfez koca bir yer. Sis kalkmadan her yeri arayamam; öğleden sonra da poyraz çıkacak. Nereden başlayacağımızı bilmem lazım. Hasan Reis bir yerde bizi bekliyor olabilir." },
      { img: "s8_kapak", hareket: "kb-yakin", konusan: "hande", tel: true,
        metin: "Ayşe Sümeyra, Barış Üsteğmen'le konuştum. O gece sesli kayıt alan üç yer varmış; hepsini Sahil Güvenlik odasında topladı. Kulağına ve gözüne güveniyorum. Kural aynı: denize açılmak, kimseyle tek başına konuşmak yok. Teyzen hep yanında." },
      { baslik: true, img: "s8_kapak", metin: "Dedektif Ayşe Sümeyra Enç · Vaka Dosyası 8" }
    ],
    gorev1: [
      { img: "e8_masa", hareket: "kb-yakin", konusan: "ayse",
        metin: "Bakın! Üç çember tek bir noktada buluşuyor: Sağır Koy'un açığı. Resif'e hiçbiri uğramıyor. Martı Resif'e çarpmadı. Hem Rıfat Bey evindeyse, sisin içinde Resif'i nereden biliyor?" },
      { img: "e8_masa", hareket: "kb-yakin", konusan: "baris",
        metin: "Bot Sağır Koy'a gitti. Suda yakıt izi ve yanık tahtalar bulduk; Martı orada yatıyor. Ama teknenin küçük kayığı yok! Hasan Reis ona binmiş olabilir. Aramayı koyun kayalıklarına çeviriyorum." },
      { img: "s8_iskele", hareket: "kb-iskele-rifat", konusan: "rifat",
        metin: "Demek koydaymış... O zaman söyleyeyim: Dün gece Fener'den havai fişek atıldı! Kıvılcım tekneye sıçramıştır. Gidin bekçinin torununa sorun!" },
      { img: "s8_iskele", hareket: "kb-yakin", konusan: "hande", tel: true,
        metin: "İlginç. Resif sözü bir saatte havai fişeğe döndü. Savcılık soruşturma açtı; ifadeler dosyana geliyor. Rıfat Bey'in kayıkhanesi için de hâkimden arama kararı çıktı. Orada neye bakacağınızı Barış Bey gösterecek." },
      { img: "e8_avlu", hareket: "kb-yakin", konusan: "zehra",
        metin: "Bir yanda kayıp bir adam, bir yanda hakkında söylenmedik söz kalmayan bir adam... İkisi de aynı kişi, Ayşe. Hasan Reis burada değil ki kendini savunsun. O işi delillere bırakalım." }
    ],
    gorev2: [
      { img: "s8_emir", hareket: "kb-emir-emir", konusan: "emir",
        metin: "Dede... Uyumuyordum. Fişekleri ben attım. Sisin üstünde güzel durur sandım. Sonra o patlama oldu; “Tekneyi ben mi yaktım?” diye bütün gece gözümü kırpmadım. Kimseye söyleyemedim." },
      { img: "s8_emir", hareket: "kb-emir-salih", konusan: "salih",
        metin: "Tekneyi sen yakmadın, onu Ayşe'nin çemberleri söylüyor. Ama kuru otun yanında ateşle oynadın. Yarın birlikte itfaiyeye gidip anlatacağız, bahçeyi de birlikte temizleyeceğiz. Gel şimdi, titriyorsun." },
      { img: "e8_masa", hareket: "kb-yakin", konusan: "baris",
        metin: "Berna Hanım ifadesini değiştirdi. Raporu Rıfat Bey'in isteğiyle önceden yazdığını kabul etti. Rıfat Bey ise iskelede yok! Motoru çalıştırmadan, sisin içinde Kırlangıç'la nöbetçinin yanından süzülmüş. İkinci botumuz peşinde." },
      { img: "e8_bot", hareket: "kb-yakin", efekt: "sis",
        metin: "Saat 11.52. Komiser Hande'nin izniyle, teyzenle büyük geminin köprüsündesiniz. Can yelekleriniz üstünüzde, köprüden çıkmak yasak. Telsiz birden cızırdıyor. Dalga sesi... Sonra yorgun, boğuk bir ses: “Beni duyan var mı? Ben Hasan...”" }
    ],
    final: [
      { img: "s8_kurtarma", hareket: "kb-yakin",
        metin: "Saat 12.35. Turuncu bot alçak ağızdan içeri süzülüyor. Gemide kimse konuşmuyor. Bir dakika... İki dakika... Sonra karanlığın içinden ince, uzun bir düdük sesi. Ve bot, battaniyeye sarılı bir adamla güneşe çıkıyor." },
      { img: "s8_kurtarma", hareket: "kb-kurtarma-hasan", konusan: "hasan",
        metin: "Yankımı kim saydı? Bir çocuk mu? Allah senden razı olsun kızım! Telsizim ıslanmıştı, sabaha kadar koynumda kuruttum. İki dakika çalıştı, pil bitti. Sonra bir düdüğüm kaldı. “Onu bilen biri çıkar” dedim." },
      { img: "s8_kurtarma", hareket: "kb-yakin", konusan: "hasan",
        metin: "İlacımı almaya bindim, motor çalıştı. “Yarın alırsın” demişti; kızmasın diye kamarada ses etmedim. Koyda durunca yukarıdan duydum: Rıfat Bey telefonda, “Resif'e çarptı diye yazacaksın Berna” diyordu. Tekneyi batıracağını anlayınca kayığa atladım. Arkamdan seslendi, dönmedim. Sis, akıntı, kayalar... Kayık parçalandı, mağaraya tırmandım." },
      { img: "e8_resif", hareket: "kb-yakin", konusan: "baris",
        metin: "Rıfat Bey'i de bulduk. Kırlangıç'la açık denize kaçarken siste yolunu şaşırmış. Nerede karaya oturmuş, tahmin et: Kayalık Resif'te! Bu sefer gerçekten. Kendisine bir şey olmadı; botumuza ıslak bir ceketle çıktı." },
      { img: "e8_masa", hareket: "kb-yakin", konusan: "hande", tel: true,
        metin: "İkisi de avukatlarının yanında her şeyi kabul etti. Borçları varmış; boş tekneyi batırıp hem teknenin hem dolapların parasını alacaklarmış. Hasan Reis'in kayıkla denizde olduğunu da biliyormuş ve on dört saat susmuş. Savcı en çok bunun üstünde durdu, Ayşe. Ben de." },
      { img: "s8_final", hareket: "kb-yakin",
        metin: "İki akşam sonra fenerin terasında kocaman bir sofra. Körfez pırıl pırıl. Yaşar'la Hasan Reis aylar sonra ilk defa aynı masada. Yaşar üç kere çay tazeledi, hâlâ özür dilemeye çalışıyor." },
      { img: "s8_final", hareket: "kb-final-defter", konusan: "salih",
        metin: "Zehra kızım, bu defter dedemden kalma. Benden önce bu fenerin bekçisi oydu. Çocukken Üsküdar'da bir müderristen ders okumuş. Hocası ona bir yaprak vermiş, “Emanettir” demiş. Biz de hiç dokunmadık." },
      { img: "e8_yaprak_harf", hareket: "kb-yakin", konusan: "zehra",
        metin: "Ayşe... Bu el yazısını tanıyorum! Köşesinde yine süslü bir harf var: İ. Büyük dedem Ârif Efendi'nin İlim Defteri'nden bir yaprak daha. Dinle: “İkisi arasında geçen zamanı sayan, aradaki yolu da bilir.”" },
      { img: "s8_final", hareket: "kb-final-ayse", konusan: "ayse",
        metin: "O gece hepimiz ışığı gördük, kimse yerini bilemedi. Cevap sonradan gelen seste saklıymış. Meğer beklemek de bakmak gibi bir şeymiş, Salih Dede." }
    ]
  },

  /* ---------- YERLER ---------- */
  yerler: [
    { id: "fener", ad: "Fenerin Lamba Odası", img: "e8_fener", asama: 1,
      metin: "Yüz on iki basamak yukarıda, camlarla çevrili yuvarlak bir oda. Ortada insan boyunda eski bir mercek parlıyor. Pencerenin kenarında küçük bir sis kamerası var; hem görüntü hem ses alıyor. Salih Dede camı koluyla siliyor, dışarısı bembeyaz.",
      deliller: ["salih_anlatiyor", "nobet_defteri"] },
    { id: "masa", ad: "Sahil Güvenlik Odası", img: "e8_masa", asama: 1,
      metin: "Limandaki küçük odada büyük bir harita masası. Barış Üsteğmen gece ses kaydı almış üç yerin görüntüsünü ekranlara dizmiş. Haritanın üstünde pirinç bir pergel duruyor. “Bugün işimizi görecek alet bu” diyor.",
      deliller: ["uc_kayit", "korfez_haritasi", "korfez_duyuru"] },
    { id: "iskele", ad: "Kartalburnu İskelesi", img: "s8_iskele", asama: 1,
      metin: "Martı'nın bağlı durduğu yer boş; halatlar suya sarkıyor. Rıfat Bey elini kolunu sallayarak anlatıyor. Hasan Reis'in eşi Havva Hanım bankta, kucağında bir termosla oturuyor. “Gelince içer” diyor, başka bir şey demiyor.",
      deliller: ["rifat_dilekce", "marti_kart", "defne_dalis"] },
    { id: "barinak", ad: "Balıkçı Barınağı", img: "e8_barinak", asama: 1,
      metin: "Körfezin dibinde, mendireğin arkasında birkaç küçük tekne. Sabah hafif kuzey rüzgârı kıyıya bir şeyler getirmiş. Yaşar ağ ayıklıyor, başını kaldırmıyor.",
      deliller: ["parcalar", "yasar_ilk"] },

    { id: "sigorta", ad: "Berna Hanım'ın Masası", img: "e8_sigorta", asama: 2,
      metin: "Berna Hanım cuma gününden beri köydeki küçük otelde kalıyor, “tatildeyim” diyor. Masası derli toplu. Raporun bir örneğini sigorta şirketi savcılığa göndermiş; Barış Üsteğmen dosyayı size gösteriyor. Pencereden sisten başka bir şey görünmüyor.",
      deliller: ["police", "rapor", "rapor_foto"] },
    { id: "kayikhane", ad: "Rıfat Bey'in Kayıkhanesi", img: "e8_depo", asama: 2,
      metin: "Taş duvarlı, loş bir yer. Arama kararı kapıya asıldı. Römorkta kırmızı şeritli eski bir sürat motoru duruyor; Rıfat Bey'in her gün kullandığı bot Kırlangıç ise iskelede bağlı. Duvar boyunca örtülerin altında büyük bir şeyler var. Barış Üsteğmen örtünün ucunu kaldırıyor.",
      deliller: ["dolap_foto", "nakliye_fisi"] },
    { id: "liman", ad: "Liman Kayıtları", img: "e8_masa", asama: 2,
      metin: "Yine Sahil Güvenlik odasındasınız. Bu sefer ekranda iskelenin sessiz kamerası var. Yanında, büyük teknelerin yerini durmadan bildiren takip cihazının dökümü duruyor.",
      deliller: ["iskele_kamera", "takip_cihazi"] },
    { id: "avlu", ad: "Fenerin Arka Avlusu", img: "e8_avlu", asama: 2,
      metin: "Duvarın dibinde üç boş karton boru, taşta yuvarlak bir yanık izi. Yanında bir kova su. Az ötede kuru otlar başlıyor. Salih Dede boruları görünce uzun uzun susuyor.",
      deliller: ["fisek_foto", "fisek_kart"] },
    { id: "kulube", ad: "Hasan Reis'in Evi", img: "e8_kulube", asama: 2,
      metin: "Tek odalı, tertemiz bir ev. Duvarda halat düğümleri, rafta kendi yaptığı küçük tekneler. Havva Hanım sizi içeri kendisi aldı. Hasan Reis'in telefonu masada, şarjda duruyor; dün gece yanına almamış.",
      deliller: ["hasan_telefon", "bos_civi"] },

    { id: "bot", ad: "Sahil Güvenlik Gemisi", img: "e8_bot", asama: 3,
      metin: "Köprüdesiniz. Rüzgâr sisi parça parça söküyor. Telsizdeki konuşma kaydedildi. Barış Üsteğmen saatine bakıyor: “Kayalıklarda dört büyük mağara var. Birine yanaşıp içini aramak bir saati bulur. Dördüne vaktimiz yok, birini seçmeliyiz.”",
      deliller: ["telsiz_dokum", "telsiz_sure", "yanki_harita"] },
    { id: "falez", ad: "Kayalıklar ve Mağaralar", img: "e8_falez", asama: 3,
      metin: "Geminin camından kayalıklar görünüyor. Suyun kıyısında dört karanlık ağız. Önlerinde, denizin ortasında tek başına duran kocaman bir kaya: Kartal Kayası. Dalgalar her geçen dakika biraz daha yükseğe vuruyor.",
      deliller: ["magaralar", "dalga"] }
  ],

  /* ---------- İFADELER ---------- */
  ifadeler: [
    { kisi: "zehra", asama: 1, baslik: "Zehra Teyze anlatıyor",
      soru: [
        ["Dün gece ne gördün?", "Senin gördüğünü. Bir anda bütün sis turuncu oldu. Elimi omzuna koydum. Ses hemen gelmedi, onu iyi hatırlıyorum; tam “Neydi o?” diyecekken gümbürtü geldi."],
        ["Işık ne taraftaydı?", "Bilemem ki. Sis ışığı pamuk gibi dağıttı. Balkondan sağa baktım turuncu, sola baktım turuncu. İskeledekiler de, barınaktakiler de aynı şeyi söylüyor."],
        ["Buraya neden gelmiştik?", "Fenerin yüz kırk yıllık merceği müzemizdeki sergiye gelecek. Salih Bey bir de aileden kalma eski bir defterden söz etti, “İçinde bir emanet var” dedi. Şimdi onun sırası değil tabii."]
      ] },
    { kisi: "salih", asama: 1, baslik: "Salih Dede anlatıyor",
      soru: [
        ["Hasan Reis nasıl biridir?", "Kırk yıllık denizci. Sözü senettir. Birinin teknesini izinsiz çıkaracak adam değildir. Hele siste! Sisli gecede kürek bile çekmez, düdüğünü çalar, oturur bekler."],
        ["Patlama anında siz ne yaptınız?", "Ömrümce şimşeği görünce saydım. Dün gece saymadım! Elim ayağıma dolaştı, telsize koştum. İçim yanıyor kızım. Ama şu küçük sis kamerası benden soğukkanlıdır; ses de alır."],
        ["O saatte Emir neredeydi?", "Odasında uyuyordu. Öyle dedi. Çocuk sabahtan beri tuhaf, ağzını bıçak açmıyor. Hasan Reis'i çok sever, ondandır."]
      ] },
    { kisi: "rifat", asama: 2, baslik: "İfade tutanağı",
      soru: [
        ["Patlama sırasında neredeydiniz?", "Evimdeydim; iskelenin hemen üstünde, bilirsiniz. Balkonda oturuyordum. Birden ortalık aydınlandı, aynı anda da o müthiş gürültü! Işıkla ses bir geldi, göğsüme vurdu sanki. Saatime baktım: 23.14."],
        ["Martı'yı kim çıkardı?", "Hasan Reis. Kamera görmüştür, tekneye o bindi. Bana sormadı bile."],
        ["Kırlangıç dün gece neredeydi?", "Benim bot mu? İskelede bağlıydı. Anahtarı yalnız bendedir, kimseye vermem."],
        ["Teknedeki eski dolaplar ne oldu?", "Altı parça ceviz oyma dolap, dedemden kalma. Martı'yla birlikte dibe gittiler. Sekiz milyon liralık hatıra! Sigorta ödese ne olur, yerine gelmez."]
      ] },
    { kisi: "berna", asama: 2, baslik: "İfade tutanağı",
      soru: [
        ["Raporu ne zaman yazdınız?", "Bu sabah. Önce gidip yerinde inceledim, sonra yazdım. 09.15'te şirkete gönderdim. Ben işimi hızlı yaparım."],
        ["Resif'e nasıl gittiniz?", "Bir motorla, 08.30 gibi. Kayalarda taze çizikler gördüm, fotoğrafını çektim. Fotoğraf raporun içinde."],
        ["Rıfat Bey'i önceden tanır mıydınız?", "İş dolayısıyla. Dolaplarına haziranda ben değer biçmiştim. Buraya tatile geldim, denk geldi."]
      ] },
    { kisi: "emir", asama: 2, baslik: "Dedesinin yanında konuştuk",
      soru: [
        ["Dün gece 23.00'ten sonra neredeydin?", "Yatağımdaydım. Uyuyordum. Gürültüye uyandım."],
        ["Fenerden havai fişek atıldığını söylüyorlar.", "Ben... duymadım. Yani görmedim. Uyuyordum dedim ya."],
        ["Hasan Reis'i tanır mısın?", "Bana düğüm atmayı o öğretti. Bulunacak, değil mi? Lütfen bulun."]
      ] },
    { kisi: "yasar", asama: 2, baslik: "İfade tutanağı",
      soru: [
        ["Dün gece denize çıktınız mı?", "Çıktım. Sabah “Bir şey görmedim” dedim ya, doğru değildi. 21.15'te ağ atmaya açıldım. Sis bastırınca yavaş yavaş döndüm; 22.58'de barınaktaydım, kamera orada."],
        ["Ne gördünüz?", "22.45 gibi, dönerken. Sis bir an aralandı: Martı, Sağır Koy'un açığında demirli duruyordu. Işıkları sönüktü. Yanına Kırlangıç bağlıydı. “Rıfat Bey balığa çıkmış” dedim, geçtim."],
        ["Bunu neden sabah söylemediniz?", "Hasan Reis'le küsüz. Baharda ağım onun pervanesine dolandı, köyün ortasında bağırdım çağırdım. “Bu işi Yaşar yaptı” derler diye korktum. Ayıp ettim. Adam denizdeyken susulur mu?"],
        ["Başka dikkatinizi çeken bir şey?", "Barınağa bağladıktan az sonra, 23.05'te, Fener'in tam üstünde, sisin tepesinde üç renkli ışık gördüm. Kırmızı, yeşil, bir daha kırmızı. O kadar uzaktı ki sesini bile duymadım. O büyük parlama dokuz on dakika sonraydı."]
      ] },
    { kisi: "defne", asama: 2, baslik: "İfade tutanağı",
      soru: [
        ["Martı'da en son ne zaman bulundunuz?", "Cuma günü, 7 Temmuz. Rıfat Bey teknenin altını temizletti. Gövde sapasağlamdı."],
        ["İçine de girdiniz mi?", "Elimi yıkamaya girdim. Salon bomboştu! O meşhur oymalı dolapların yerinde toz izi vardı. Sordum, Rıfat Bey “Cilaya gitti” dedi."],
        ["İskeledeki videoyu neden çektiniz?", "Sis o kadar güzeldi ki... Lambanın altından denizi çekiyordum, öylece durdum, elim hiç oynamadı. Parlama da gürültü de kayda girdi. Rıfat Bey'in evi hemen arkamdaydı, kırk adım. Işıkları sönüktü."]
      ] }
  ],

  /* ---------- DELİLLER ---------- */
  deliller: {
    /* fener */
    salih_anlatiyor: { ad: "Salih Dede'yle konuşma", tur: "sohbet", ikon: "💬", img: "e8_fener",
      satirlar: [
        ["ayse", "Salih Dede, siste göz işe yaramayınca ne yapıyorsunuz?"],
        ["salih", "Sayıyorum kızım. Şimşeği görünce başlarım: bir, iki, üç... Gök gürleyene kadar üç sayarsam, bir kilometre ötede derim."],
        ["ayse", "Neden üç?"],
        ["salih", "Işık gelir, hemen gelir; sen gözünü kırpmadan buradadır. Ses ağır yolcudur. Saniyede üç yüz kırk metre kadar yürür. Üç saniyede bir kilometreyi buluverir."],
        ["zehra", "Yani aynı şimşeği iki köyden sayan iki kişi farklı sayı bulur."],
        ["salih", "Bulur tabii. Biri yakındır, biri uzak. Saymayı bilen, şimşeğin ne kadar uzağa düştüğünü evinden bilir."]
      ] },
    nobet_defteri: { ad: "Fenerin nöbet defteri", tur: "el", ikon: "📒",
      baslik: "8 Temmuz 2028, cumartesi",
      satirlar: [
        "20.41  Güneş battı, feneri yaktım.",
        "21.40  Sis bastı. Görüş elli metre bile değil.",
        "22.30  Hafif kuzey rüzgârı. Deniz sakin.",
        "23.14  DENİZDE BÜYÜK PARLAMA, ardından gümbürtü. Yeri belli değil.",
        "23.16  Sahil Güvenlik'e telsizle haber verdim.",
        "23.40  Bot denizde. Sis yüzünden arama çok yavaş."
      ] },

    /* sahil güvenlik odası */
    uc_kayit: { ad: "Üç gece kaydı", tur: "v8_kronometre", ikon: "⏱️",
      ust: "Aynı gece, aynı patlama, üç ayrı yer. Kaydı oynat. Sis parladığı an büyük düğmeye (ya da görüntüye) dokun, gürültü gelince bir daha dokun. Sesin kapalıysa alttaki mavi SES çizgisine bak.",
      kayitlar: [
        { id: "fener", ad: "Fener", sure: 5, sahne: "fener", etiket: "FENER · sis kamerası · 08.07.2028 · 23.14", alt: "Lamba odasının penceresindeki kamera, doğuya bakıyor." },
        { id: "iskele", ad: "İskele", sure: 8, sahne: "iskele", etiket: "İSKELE · Defne'nin telefonu · 08.07.2028 · 23.14", alt: "Defne iskelede, lambanın altında sisi çekiyormuş." },
        { id: "barinak", ad: "Barınak", sure: 10, sahne: "barinak", etiket: "BARINAK · mendirek kamerası · 08.07.2028 · 23.14", alt: "Balıkçı barınağının kamerası, denize bakıyor." }
      ],
      bildirim: "⏱ Üç süre de ölçüldü! Şimdi haritaya geç.",
      not: "Aynı patlama, üç ayrı süre: Fener'de yaklaşık 5, İskele'de 8, Barınak'ta 10 saniye. Parlama üçüne de o an vardı; gürültü her birine ayrı zamanda ulaştı. Bu süreler haritadaki pergelin yanına da yazıldı." },
    korfez_haritasi: { ad: "Körfez haritası ve pergel", tur: "v8_pergel", ikon: "🧭",
      ust: "Bir yer seç, haritada parmağını sürükleyip çemberini aç. Sonra “Sesi yürüt” de: o çemberden kalkan ses oraya kaç saniyede varıyor?",
      olcumDelil: "uc_kayit", cerceve: [-3300, 3080, 6500, 6600], pusula: [-2820, 2560], olcek: 1000,
      merkezler: [
        { id: "fener", ad: "Fener", kisa: "Fener'e", yer: [-1500, 800], sure: 5, renk: "#d8662c", ilk: 700, aci: 2.6, dx: -12, dy: 5, a: "end" },
        { id: "iskele", ad: "İskele", kisa: "İskele'ye", yer: [2400, 1280], sure: 8, renk: "#1b6fae", ilk: 900, aci: 2.4, dx: 12, dy: 5, a: "start" },
        { id: "barinak", ad: "Barınak", kisa: "Barınak'a", yer: [1600, -3000], sure: 10, renk: "#7a3fa0", ilk: 1100, aci: -2.0, dx: 0, dy: 24 }
      ],
      noktalar: [{ ad: "Kayalık Resif", yer: [-400, 2600], dy: 26 }],
      yazilar: [[700, 1900, "Kartalburnu Körfezi", "su"], [-560, -1240, "Sağır Koy", "su"], [-2350, 420, "Kartalburnu", "kara"]],
      sonuc: { yer: [0, 0], ad: "Sağır Koy'un açığı" },
      olculmedi: "Bu çember için önce süreyi bilmen gerek. “Üç gece kaydı”nı açıp kronometreyle ölç, sonra buraya dön.",
      basla: "Çember, sesin geldiği yerin o noktaya ne kadar uzak olabileceğini gösterir. Seç, sürükle, sesi yürüt.",
      bildirim: "🧭 Üç çember tek noktada buluştu!",
      bitti: "Üç çember <b>tek bir noktada</b> kesişti. Patlama orada oldu.",
      not: "Patlamanın yeri haritaya işaretlendi. Bir çember yetmedi, iki çember geriye iki yer bıraktı; üçüncüsü birini eledi." },
    korfez_duyuru: { ad: "Sahil Güvenlik duyurusu", tur: "duyuru", ikon: "⚠️",
      satirlar: ["SAHİL GÜVENLİK · DENİZCİLERE DUYURU", "KARTALBURNU KÖRFEZİ", "9 TEMMUZ 00.10 – 12.00", "ARAMA VE YOĞUN SİS", "SİVİL TEKNELERE KAPALIDIR"],
      notDuyuru: "Barış Üsteğmen: “Nöbetçimiz sabah 07.00 ile 10.00 arasında iskeleden tek bir sivil teknenin bile çıkmadığını yazdı. Defne Hanım'ı Resif'e biz götürdük. 08.30'da oradaki botumuz yirmi metre önünü göremiyordu.”" },

    /* iskele */
    rifat_dilekce: { ad: "Rıfat Bey'in dilekçesi", tur: "belge", ikon: "📄",
      baslik: "SİGORTA ŞİRKETİNE · 9 TEMMUZ 2028 · 08.05",
      satir: [
        ["Tekne", "Martı · 22 metre · ahşap"],
        ["Olay", "“Teknem dün gece siste Kayalık Resif'e çarpmış, çarpmanın etkisiyle patlayıp batmıştır.”"],
        ["Tekneyi kullanan", "“Bekçi Hasan. Benden habersiz çıkarmıştır.”"],
        ["İçindekiler", "“Altı adet ceviz oyma dolap tekneyle birlikte kaybolmuştur.”"],
        ["İstek", "Poliçedeki bedelin kaza maddesinden bir an önce ödenmesi"]
      ] },
    marti_kart: { ad: "Martı", tur: "kart", ikon: "⛵",
      ust: "MARTI\n22 metrelik ahşap tekne",
      alt: "Sahibi: Rıfat Soylu. Bekçisi: Hasan Reis; geceleri teknede kalır. Kıçında iki kişilik küçük bir kayık asılıdır. Sahil Güvenlik gece boyunca ne tekneyi ne kayığı bulabildi." },
    defne_dalis: { ad: "Defne'nin dalış notu", tur: "kayit", ikon: "🤿",
      baslik: "KAYALIK RESİF DALIŞI · 9 TEMMUZ · 07.10–07.50",
      alt: "Sahil Güvenlik botuyla gidildi · Defne Sayar",
      sutun: ["Yer", "Görülen"],
      satir: [
        ["Kayaların üstü", "Yosun ve midyeler yerinde. Kırık, çizik, boya izi yok."],
        ["Kuzey dibi, 9 metre", "Temiz kum. Tahta, halat, zincir yok."],
        ["Güney dibi, 12 metre", "Temiz kum. Bir eski lastik, bir çapa (üstü midye tutmuş, yıllardır orada)."],
        ["Su yüzü", "Yakıt lekesi yok."]
      ],
      dip: "22 metrelik bir tekne buraya çarpıp batsaydı bir iz bırakırdı." },

    /* barınak */
    parcalar: { ad: "Kıyıya vuranlar", tur: "foto", ikon: "🪵", img: "e8_barinak",
      bilgi: "Balıkçı barınağı · 9 Temmuz · 07.30 · Sahil Güvenlik fotoğrafı",
      not: "Cilalı tahta parçaları, bir can simidi, yanık bir halat. Barış Üsteğmen: “Martı'dan. Tahtaların kenarı kömürleşmiş; kayaya sürtünen tahta böyle olmaz.” Gece hafif kuzey rüzgârı vardı; suda yüzenleri körfezin dibine, buraya sürdü." },
    yasar_ilk: { ad: "Yaşar'la kısa konuşma", tur: "sohbet", ikon: "💬", img: "e8_barinak",
      satirlar: [
        ["ayse", "Yaşar Amca, dün gece bir şey gördünüz mü?"],
        ["yasar", "Görmedim. İşim var."],
        ["baris", "Şu parçaları sabah sen toplamışsın."],
        ["yasar", "Topladım. Kıyıda durmasın dedim. O simidi... o simidi Hasan Reis geçen yaz kendi eliyle boyamıştı."],
        ["zehra", "Bir şey hatırlarsanız biz Sahil Güvenlik odasındayız Yaşar Bey."],
        ["yasar", "Hı."]
      ] },

    /* sigorta */
    police: { ad: "Martı'nın sigorta poliçesi", tur: "belge", ikon: "📑",
      baslik: "TEKNE SİGORTA POLİÇESİ · MARTI",
      satir: [
        ["Eski bedel (Ocak)", "4.000.000 lira"],
        ["Yeni bedel (17 Haziran)", "14.000.000 lira: tekne 6.000.000 + altı ceviz oyma dolap 8.000.000"],
        ["Dolaplara değer biçen", "Eksper Berna Tok"],
        ["Kayaya çarpma, karaya oturma", "“Eksper raporu gelince on gün içinde ödenir.”"],
        ["Sebebi belirsiz yangın, patlama", "“Ayrıntılı inceleme yapılır; inceleme bitene kadar ödeme yapılmaz.”"]
      ] },
    rapor: { ad: "Berna Hanım'ın raporu", tur: "kayit", ikon: "🖨️",
      baslik: "EKSPER RAPORU · MARTI",
      alt: "Şirkete gönderilen bilgisayar dosyası ve dosyanın bilgi penceresi",
      sutun: ["Bölüm", "Yazan"],
      satir: [
        ["Sonuç", "“Tekne Kayalık Resif'e çarpıp batmıştır. Kazadır. Ödenmesi uygundur.”"],
        ["Yerinde inceleme", "“9 Temmuz, 08.30. Motorla Resif'e gidildi, fotoğraf çekildi.”"],
        ["Dolaplar", "“Altı dolap tekneyle birlikte kaybolmuştur.”"],
        ["Dosyanın ilk kaydı", "8 Temmuz 2028, 18.20 · İçinde tek cümle: “Tekne Kayalık Resif'e çarpıp batmıştır.”"],
        ["Dosyanın son kaydı", "9 Temmuz 2028, 09.12"],
        ["Gönderim", "9 Temmuz 2028, 09.15"]
      ],
      dip: "Kayıt saatlerini şirketin bilgi işlem bölümü de doğruladı." },
    rapor_foto: { ad: "Rapordaki Resif fotoğrafı", tur: "foto", ikon: "📷", img: "e8_resif",
      bilgi: "Raporda yazan: “9 Temmuz 2028, 08.30, Kayalık Resif, B. Tok”",
      not: "Büyüteçle bak. Deniz çarşaf gibi, gökyüzü masmavi, ta karşıdaki tepeler bile seçiliyor. Sen o sabah saat 08.30'da pencereden ne görüyordun?" },

    /* kayıkhane */
    dolap_foto: { ad: "Örtünün altındakiler", tur: "foto", ikon: "🚪", img: "e8_depo",
      bilgi: "Rıfat Bey'in kayıkhanesi · 9 Temmuz · 10.35 · arama kararıyla",
      not: "Say: altı tane ceviz oyma dolap, sapasağlam, kupkuru. Poliçedeki fotoğraflarla aynı oymalar. Rıfat Bey bunların Martı'yla dibe gittiğini yazmıştı." },
    nakliye_fisi: { ad: "Çekmecedeki fiş", tur: "fis", ikon: "🧾",
      satirlar: ["KÖRFEZ NAKLİYAT", "5 Temmuz 2028 · Çarşamba", "6 parça oymalı dolap", "Nereden: İskele, Martı teknesi", "Nereye: Soylu kayıkhanesi", "Teslim alan: R. Soylu", "Not: “Üstleri örtülecek, kimseye gösterilmeyecek.”"] },

    /* liman kayıtları */
    iskele_kamera: { ad: "İskele kamerası", tur: "kayit", ikon: "📹",
      baslik: "İSKELE KAMERASI · 8 TEMMUZ (SESSİZ)",
      alt: "Sisten yüzler seçilmiyor; döküm: Sahil Güvenlik",
      sutun: ["Saat", "Görülen"],
      satir: [
        ["20.30", "Hasan Reis tekneden inip köye doğru yürüyor."],
        ["21.52", "Biri köyden gelip Martı'ya biniyor. Boynunda sarı bir şey parlıyor."],
        ["22.01", "Koyu ceketli, açık pantolonlu biri Martı'ya biniyor. Kırlangıç'ı Martı'nın arkasına bağlıyor."],
        ["22.05", "Martı iskeleden ayrılıyor. Kırlangıç arkasında."],
        ["23.10", "Defne Sayar lambanın altında video çekiyor."],
        ["23.14", "Görüntü birden aydınlanıyor."],
        ["23.41", "Kırlangıç iskeleye dönüyor. İçinde tek kişi: koyu ceket, açık pantolon."]
      ],
      dip: "Kırlangıç 22.05 ile 23.41 arasında iskelede değil." },
    takip_cihazi: { ad: "Martı'nın takip cihazı", tur: "kayit", ikon: "🛰️",
      baslik: "TEKNE TAKİP CİHAZI · MARTI · 8 TEMMUZ",
      sutun: ["Saat", "Yer", "Yön"],
      satir: [
        ["22.05", "İskele", "Hareket etti"],
        ["22.12", "İskeleden 600 metre", "Batı-güneybatı"],
        ["22.20", "İskeleden 1.200 metre", "Batı-güneybatı"],
        ["22.20", "Sinyal bitti", "Cihaz ELLE KAPATILDI"]
      ],
      dip: "İskeleden Resif'e giden tekne batı-kuzeybatıya döner. Batı-güneybatıda Sağır Koy var." },

    /* avlu */
    fisek_foto: { ad: "Boş karton borular", tur: "foto", ikon: "🎆", img: "e8_avlu",
      bilgi: "Fenerin arka avlusu · 9 Temmuz · 10.10",
      not: "Üç boş havai fişek borusu. Külün içinde küçük bir spor ayakkabı izi var. Yanlarında bir kova su: atan kişi bir şey tutuşmasın diye korkmuş. Kuru otların bu kadar yakınında tek kıvılcım bütün burnu yakabilirdi; bir kova su ona yetmezdi." },
    fisek_kart: { ad: "Kutunun arkasındaki yazı", tur: "kart", ikon: "📦",
      ust: "ÜÇLÜ GÖSTERİ SETİ\n2 kırmızı · 1 yeşil",
      alt: "“En çok 80 metre yükselir. 18 yaşından küçüklere satılmaz. Kuru ot yakınında kullanılmaz.” Kutu, avludaki çöpün dibinde, gazeteye sarılı bulundu. Fenerin kamerasına da bakıldı: 23.05'te üç ışık avlunun üstünde açılıyor, üçü de orada sönüyor." },

    /* Hasan Reis'in evi */
    hasan_telefon: { ad: "Hasan Reis'in telefonu", tur: "mesaj", ikon: "📱", kisi: "Rıfat Bey", sahip: "Hasan Reis",
      mesajlar: [
        { kim: "o", saat: "8 Tem · 20.47", metin: "Hasan Reis bu gece teknede kalma. İzinlisin, git evinde dinlen." },
        { kim: "ben", saat: "20.50", metin: "Sağ ol Rıfat Bey. Tansiyon ilacım kamarada kaldı, gece uğrar alırım." },
        { kim: "o", saat: "20.51", metin: "Yarın alırsın. Bu gece tekneye çıkma!" }
      ],
      not: "Havva Hanım: “O ilacı içmeden uyuyamaz. ‘Alıp gelirim’ dedi, çıktı. Telefonu da şarjda bıraktı, on dakikalık iş diye.”" },
    bos_civi: { ad: "Duvardaki boş çivi", tur: "kart", ikon: "📌",
      ust: "Pirinç düdüğün yeri",
      alt: "Havva Hanım: “Dışarı çıkarken boynuna takar. Siste onu çalar, durur, dinler. ‘Ses gider, kayaya vurur, bana geri gelir; ne kadar geç gelirse kaya o kadar uzaktır’ der. Kırk yıldır kayaya bir kere çarpmadı.”" },

    /* gemi */
    telsiz_dokum: { ad: "Telsiz konuşması", tur: "kayit", ikon: "📻",
      baslik: "TELSİZ KAYDI · 9 TEMMUZ · 11.52",
      alt: "Ses çok zayıf, arada kesiliyor",
      sutun: ["Kim", "Söylenen"],
      satir: [
        ["Hasan Reis", "“...Ben Hasan. Martı'dan kayıkla kaçtım. Kayık parçalandı. Telsizi koynumda sakladım. Bir mağaranın ağzındayım, iyiyim, ama su yükseliyor.”"],
        ["Barış Üsteğmen", "“Hasan Reis, seni duyuyoruz! Hangi mağaradasın?”"],
        ["Hasan Reis", "“Bilemedim. Gece el yordamıyla girdim, başımı tavana çarptım... Demin bir an açıldı: tam karşımda Kartal Kayası'nı gördüm. Hepsi o.”"],
        ["Barış Üsteğmen", "“Kaya sana ne kadar uzak?”"],
        ["Hasan Reis", "“Göz siste şaşar. Pil bitiyor. Düdüğü çalacağım, sesi kayadan bana dönecek. Siz SAYIN...”"],
        ["—", "(Düdük. Bir süre sonra yankısı. Kayıt burada kesiliyor.)"]
      ] },
    telsiz_sure: { ad: "Düdük ve yankısı", tur: "v8_kronometre", ikon: "⏱️",
      ust: "Hasan Reis düdüğü çalıyor; ses Kartal Kayası'na gidip ona geri dönüyor, telsizi ikisini de alıyor. İlk düdükte başlat, yankı gelince durdur.",
      kayitlar: [{ id: "yanki", ad: "Düdük", sure: 3, sahne: "telsiz", etiket: "TELSİZ · 09.07.2028 · 11.53", alt: "Sesin kapalıysa alttaki SES çizgisine bak: önce büyük, sonra küçük bir titreşim göreceksin." }],
      bildirim: "⏱ Yankının süresi ölçüldü!",
      not: "Düdükle yankısı arasında yaklaşık 3 saniye var. Süre haritadaki pergelin yanına yazıldı." },
    yanki_harita: { ad: "Kayalıkların haritası", tur: "v8_pergel", kip: "yanki", ikon: "🧭",
      ust: "Çemberi Kartal Kayası'nın çevresinde aç: Hasan Reis bu çemberin üstünde bir yerde. “Düdüğü çal” de; ses çemberden kayaya gidip kaç saniyede geri dönüyor?",
      olcumDelil: "telsiz_sure", cerceve: [-1960, 420, 2180, 2210], pusula: [-1800, 240], olcek: 500, adim: 10, enAz: 150, enCok: 1500,
      merkezler: [{ id: "yanki", ad: "Kartal Kayası", kisa: "kayaya", yer: [-700, -300], sure: 3, renk: "#c8443a", ilk: 700, aci: 0.5, dx: 14, dy: -18, a: "start" }],
      noktalar: [
        { ad: "Güvercinli Mağara", yer: [-1000, -140], ikon: "magara", dx: -18, dy: -8, a: "end" },
        { ad: "Mavi Mağara", yer: [-1150, -540], ikon: "magara", dx: -18, dy: 4, a: "end" },
        { ad: "Derin Mağara", yer: [-1180, -1200], ikon: "magara", dx: -18, dy: 4, a: "end" },
        { ad: "Kuyu Mağarası", yer: [-1340, -1500], ikon: "magara", dx: -18, dy: 8, a: "end" }
      ],
      yazilar: [[-330, -900, "Sağır Koy", "su"]],
      olculmedi: "Önce “Düdük ve yankısı”nı aç, süreyi kronometreyle ölç. Sonra buraya dön.",
      basla: "Çemberi aç, sonra düdüğü çal. Haritadaki süre telsizde ölçtüğünle tutmalı.",
      bildirim: "📣 Yankı tuttu!",
      bitti: "Yankı tuttu. Hasan Reis bu çemberin üstünde bir yerde.",
      not: "Ses çemberden kalktı, kayaya vardı, aynı yoldan geri döndü. Kronometre gidişi de dönüşü de saydı. Dört mağaranın ağzına bir daha bak: çember hangisinden geçiyor?" },

    /* kayalıklar */
    magaralar: { ad: "Mağara listesi", tur: "kayit", ikon: "🕳️",
      baslik: "SAĞIR KOY MAĞARALARI",
      alt: "Defne Sayar'ın dalış okulu için hazırladığı liste",
      sutun: ["Mağara", "Ağzının yüksekliği", "Not"],
      satir: [
        ["Güvercinli", "2,5 metre", "Kuzeydeki ilk mağara. İçinde kuru bir raf var."],
        ["Mavi", "1,8 metre", "Ağzı alçak, içi geniş. Dipte kayadan bir basamak var."],
        ["Derin", "3 metre", "En büyüğü. Balıkçılar fırtınada buraya sığınır."],
        ["Kuyu", "2,2 metre", "En güneydeki. Tavanında gökyüzüne açılan bir delik var."]
      ],
      dip: "Dördünün ağzından da Kartal Kayası görünür." },
    dalga: { ad: "Dalga tahmini", tur: "kayit", ikon: "🌊",
      baslik: "METEOROLOJİ · 9 TEMMUZ · KARTALBURNU",
      alt: "Poyraz kuvvetleniyor",
      sutun: ["Saat", "Dalga yüksekliği"],
      satir: [["12.00", "0,4 metre"], ["13.00", "0,8 metre"], ["14.00", "1,3 metre"], ["15.00", "1,9 metre"]],
      dip: "Barış Üsteğmen: “Küçük kurtarma botu, dalga 1 metreyi geçti mi mağara ağzına giremez.”" }
  },

  /* ---------- GÖREVLER ---------- */
  gorevler: [
    { id: 1, ad: "Martı Nerede Battı", soruBaslik: "Işığı herkes gördü, yerini kim biliyor?",
      giris: "Rıfat Bey “Resif'e çarptı” diyor, Barış Üsteğmen Resif'te bir şey bulamıyor. Sis bütün ışığı dağıttı. Ama o gece üç yerde ses kaydı vardı. Martı'nın battığı yeri bul ki Hasan Reis doğru yerde aransın.",
      sorular: [
        { s: "Patlama Fener'den yaklaşık ne kadar uzakta oldu?", olc: "ses",
          c: ["Yaklaşık 850 metre", "Yaklaşık 1.700 metre", "Yaklaşık 2.700 metre", "Yaklaşık 3.400 metre"], d: 1 },
        { s: "Patlama nerede oldu?",
          c: ["Kayalık Resif'in üstünde", "Balıkçı barınağının önünde", "İskelenin hemen açığında", "Sağır Koy'un açığında"], d: 3 },
        { s: "Tekne Kayalık Resif'te patlasaydı Fener'deki kayıtta neyi fark ederdin?", olc: "ses",
          c: ["Gürültü daha geç gelirdi", "Gürültü daha erken gelirdi", "Parlama daha geç görünürdü", "Kayıtta hiçbir şey değişmezdi"], d: 0 },
        { s: "Resif sözünü başka hangi delil de çürütüyor?",
          c: ["Fenerin nöbet defterindeki sis notu", "Martı'nın kıçında bir kayık asılı olması", "Defne'nin dalışında hiç iz bulunmaması", "Dilekçenin sabah erkenden yazılması"], d: 2 }
      ],
      ipuclari: [
        "Lamba odasında Salih Dede'yi dinle: şimşeği görünce ne yapıyor? Sonra Sahil Güvenlik odasındaki üç kaydı aç; parlama ile gürültü arasını kendin ölç.",
        "Ses saniyede yaklaşık 340 metre yol alır. Fener'deki süreyi 340'la çarp; pergeli Fener'de o kadar aç. Aynısını İskele ve Barınak için de yap.",
        "Süreler 5, 8 ve 10 saniye. Fener için 5 kere 340 metre. Üç çember nerede kesişiyor, Resif Fener'in çemberinin içinde mi dışında mı kalıyor? İskelede Defne'nin dalış notunu da oku."
      ] },
    { id: 2, ad: "Kim, Neden", soruBaslik: "Kimin hikâyesi sise karışıyor?",
      giris: "Martı Sağır Koy'da battı ama Rıfat Bey sözünü değiştirdi: şimdi de havai fişekleri suçluyor. Hasan Reis burada yok, kendini savunamıyor. Beş ifade ve beş yer açıldı. Kim nerede olduğunu doğru söylüyor?",
      sorular: [
        { s: "Rıfat Bey'in hangi sözü, evinin önündeki kayda uymuyor?", olc: "ses",
          c: ["“Balkonda oturuyordum.”", "“Saatime baktım: 23.14.”", "“Işıkla ses bir geldi.”", "“Bana sormadı bile.”"], d: 2 },
        { s: "Fenerden atılan havai fişekler Martı'yı yakmış olabilir mi?",
          c: ["Hayır: hem dokuz dakika önceydi hem tekne çok uzaktaydı", "Hayır: fişekler ıslaktı, o gece hiçbiri patlamadı", "Evet: kuzey rüzgârı kıvılcımı tekneye kadar taşıdı", "Evet: fişeklerle parlama tam aynı anda oldu"], d: 0 },
        { s: "Berna Hanım'ın raporunu en çok ne ele veriyor?",
          c: ["Dolaplardan söz etmesi", "Şirkete bilgisayarla gönderilmesi", "Sonunda “Kazadır” yazması", "Patlamadan önce yazılmaya başlanması"], d: 3 },
        { s: "Deliller Martı'nın batışını en iyi nasıl açıklıyor?",
          c: ["Hasan Reis, izin alamayınca tekneyi kaçırıp yanlışlıkla batırdı", "Rıfat Bey, dolapları önceden indirip sigorta parası için batırdı", "Yaşar, yırtılan ağı yüzünden Hasan Reis'ten öcünü aldı", "Emir, fişek atarken tekneyi yanlışlıkla tutuşturdu"], d: 1 }
      ],
      ipuclari: [
        "Rıfat Bey'in evi iskelenin hemen üstünde. Aynı yerden alınan kayıtta parlamadan sonra kaç saniye beklemiştin? O ise ne diyor? Bir de iskele kamerasında Kırlangıç'a bak.",
        "Yaşar'ın ifadesinde renkli ışıkların saatini bul, patlamanın saatiyle karşılaştır. Sonra raporun kayıt saatlerine bak ve rapordaki fotoğrafta havanın nasıl olduğuna dikkat et.",
        "Dolaplar dilekçede denizin dibinde, kayıkhanede örtünün altında! Nakliye fişinin tarihine ve poliçenin haziranda nasıl değiştiğine bak. Hasan Reis'e o gece “Tekneye çıkma” diyen kim?"
      ] },
    { id: 3, ad: "Yankı", soruBaslik: "Hasan Reis hangi mağarada?",
      giris: "Telsizin pili bitti; elimizde bir düdük sesi ve yankısı kaldı. Dört mağara var, vakit birine yeter. Barış Üsteğmen de kendi hesabını yapıyor; botu indirmeden önce seninkiyle karşılaştıracak.",
      sorular: [
        { s: "Düdüğün sesi üç saniyede ne kadar yol aldı, Kartal Kayası Hasan Reis'e ne kadar uzak?", olc: "yanki",
          c: ["1.020 metre yol aldı; kaya 1.020 metre uzakta", "510 metre yol aldı; kaya 255 metre uzakta", "2.040 metre yol aldı; kaya 1.020 metre uzakta", "1.020 metre yol aldı; kaya 510 metre uzakta"], d: 3 },
        { s: "Barış Üsteğmen botu hangi mağaraya göndermeli?",
          c: ["Mavi Mağara'ya", "Derin Mağara'ya", "Güvercinli Mağara'ya", "Kuyu Mağarası'na"], d: 0 },
        { s: "Tablodaki saatlerden hangisi, botun mağara ağzından geçebileceği en geç saat?",
          c: ["15.00", "14.00", "13.00", "12.00"], d: 2 }
      ],
      ipuclari: [
        "Telsiz kaydındaki düdükle yankısının arasını kronometreyle ölç. Sonra haritada çemberi açıp düdüğü çal; süre tutana kadar değiştir.",
        "Havva Hanım ne demişti: “Ses gider, kayaya vurur, bana geri gelir.” Ses aynı yolu kaç kere yürümüş oluyor?",
        "3 kere 340, 1.020 metre eder. Bu yolun yarısı gidiş, yarısı dönüş. Çemberi 510 metreye getir: hangi mağaranın üstünden geçiyor? Son soru için dalga tahminine ve altındaki nota bak."
      ] }
  ],

  /* ---------- İLİM DEFTERİ YAPRAĞI ---------- */
  yaprak: {
    harf: "İ", baslik: "Işık Önce, Ses Sonra", kim: "Bîrûnî", img: "e8_yaprak_harf",
    metin: "Evlâdım, uzakta şimşek çakar; gözün onu o anda görür, kulağın sonra duyar. Bîrûnî (rahmetullahi aleyh) ışığın sesten kat kat hızlı olduğunu yazmıştır. İkisi arasında geçen zamanı sayan, aradaki yolu da bilir. Her haber de böyledir: önce parıltısı gelir, aslı arkadan yetişir. Parlayana hemen koşma. Dur, say, bekle. Geç gelen ses sana yerini söyler."
  },

  /* ---------- ZAMAN ÇİZELGESİ (son ekran) ---------- */
  zaman: [
    ["17 Haziran", "Berna Tok dolaplara 8 milyon lira değer biçer. Martı'nın sigorta bedeli 4 milyondan 14 milyon liraya çıkar."],
    ["5 Temmuz", "Altı ceviz dolap tekneden indirilir, Rıfat Bey'in kayıkhanesinde örtülerin altına konur."],
    ["7 Temmuz", "Defne teknenin altını temizler; salonun boş olduğunu görür."],
    ["8.07 · 18.20", "Berna Hanım “Resif'e çarptı” raporunu yazmaya başlar. Daha ortada kaza yoktur."],
    ["20.47", "Rıfat Bey Hasan Reis'e mesaj atar: “Bu gece teknede kalma.”"],
    ["21.52", "Hasan Reis tansiyon ilacını almak için Martı'ya biner, kamarasına iner."],
    ["22.05", "Rıfat Bey Martı'yı iskeleden çıkarır; Kırlangıç arkada bağlıdır. 22.20'de takip cihazını elle kapatır."],
    ["22.45", "Yaşar, Martı'yı Sağır Koy'un açığında demirli görür."],
    ["≈ 22.50", "Hasan Reis telefon konuşmasını duyar, küçük kayıkla kaçar. Rıfat Bey onu görür ama kimseye haber vermez."],
    ["23.05", "Emir fenerin avlusundan üç havai fişek atar."],
    ["23.14", "Martı patlayıp batar. Ses Fener'e 5, İskele'ye 8, Barınak'a 10 saniyede varır. Kırlangıç'la az ötede bekleyen Rıfat Bey'in kulağına ise neredeyse ışıkla birlikte gelir."],
    ["23.41", "Rıfat Bey Kırlangıç'la iskeleye döner."],
    ["Gece", "Hasan Reis'in kayığı kayalarda parçalanır; Mavi Mağara'ya tırmanır."],
    ["9.07 · 08.05", "Rıfat Bey “Resif'e çarptı” dilekçesini verir."],
    ["Sabah", "Ayşe Sümeyra üç kaydı ölçer; üç çember Sağır Koy'un açığında kesişir."],
    ["11.52", "Hasan Reis ıslak telsizini kurutup çalıştırmayı başarır. Bir dakika sonra düdüğünü çalar."],
    ["12.40", "Kurtarma botu Mavi Mağara'dan Hasan Reis'le çıkar."],
    ["13.10", "Kırlangıç'la kaçan Rıfat Bey, Kayalık Resif'e oturur."]
  ]
};
