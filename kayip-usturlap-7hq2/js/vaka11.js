/* Erken Ezan — vaka verisi (Dosya 11)
   Dedektif: Ayşe Sümeyra Enç (oyuncu "sen") · Van, sisli bir pazar
   ÇİZELGE (metinler buna göre): 23 Ağustos kıblenümâ yerinde · eylül Cihan üç saati değiştirir · 3 Ekim İhsan Bey şüphelenir ·
   13 Ekim Cuma 22.40 Cihan Göl Pansiyon 4 · 14 Ekim Cumartesi 16.10 Cihan → alıcı mesajı · 16.52 Furkan evden çıktı · 17.00 kurma başladı · 17.02 Furkan saatçide ·
   17.10–18.05 Yakup Usta + Furkan çarşı saatinde · 17.17 şemsiyeli geldi · 17.18 onuncu saat · 17.21 olay, Meliha Hanım'ın fişi · 17.24 şemsiyeli çıktı ·
   17.35.20–17.36.50 sesli mesaj (17.36 akşam ezanı) · 18.12 Furkan amcasını buldu · 21.30 Ayşe+Zehra Van'da ·
   15 Ekim Pazar 09.10 polis saatleri dinledi · 10.00 Ayşe evde · 12.30 Cihan "yeni geldim" · 17.28 gün batımı, 17.35 akşam · 18.05 iskele · 18.35 kamara · 20.00 vapur.
   GÜNEŞ VE KIBLE (_yapim/araclar11/vakit_hesap.py): 14 Ekim akşam Van 17.36, İstanbul 18.32 (56 dk) · 15 Ekim Van batış 17.28, akşam 17.35 ·
   gölge en kısa 13–16 Ekim Van 11.52–11.53 · kıble İstanbul güneyden 28° doğu, Van 11° batı. 14 Ekim 2028 = 25 Cemâziyelevvel 1450 (özel gün değil). */
(window.VAKALAR = window.VAKALAR || {})[11] = {
  no: 11,
  ad: "Erken Ezan",
  adParca: ["Erken", "Ezan"],
  dosyaNo: "2028/10",
  kapak: "s11_kapak",
  hava: "sis",
  girisAlt: "Van'da sisli bir pazar. Yirmi antika saatli bir ev; yarısı susmuş.<br>Saatlerin sahibi artık anlatamıyor. Ama saatleri, notları ve ak kedisi hâlâ orada. Bir de çok sağlam görünen bir mazeret var.",
  bulutEk: "k",
  ifadeTarihi: "15.10.2028",
  bitisBaslik: "Vakit doğruyu söyledi!",
  kisilerAciklama: ["Öteki ifadeleri Başkomiser Haşim Bey alıyor; 1. görevden sonra gelecek. Şimdilik Zehra Teyze'yi ve Meliha Hanım'ı dinleyebilirsin.", "İfadeleri delillerle karşılaştır. Önemli gördüğün cevaba dokunursan işaretlenir."],
  digerleri: [
    ["p11_ihsan", "İhsan Karaduman (İhsan Bey)", "Saatlerin sahibi · emekli coğrafya öğretmeni · 71 yaşında vefat etti"],
    ["p11_hasim", "Başkomiser Haşim Korkut", "Van Emniyeti · hep yanınızda"],
    ["p11_bahri", "Kaptan Bahri", "İnci Kefali vapurunun kaptanı"],
    ["p_hande", "Komiser Hande Yılmaz", "Üsküdar Emniyeti · telefonla yardım ediyor"],
    ["p_ayse", "Ayşe Sümeyra Enç", "Sen! İhsan Bey'in mektubu üzerine teyzenle Van'a geldin."]
  ],
  gorevGrup: ["GÖREV 1 · SUSAN SAATLER", "GÖREV 2 · EZAN ŞAHİDİM", "GÖREV 3 · İNCİ KEFALİ VAPURU"],
  asama2: { bildirim: "📂 Yeni: 4 ifade ve 4 yer açıldı" },
  asama3: { yer: "iskele", bildirim: "⏱️ Saat 18.05! Vapur 20.00'de kalkıyor." },
  belge: {
    ust: "VAN · KARADUMAN SAAT ODASI",
    metin: "Bu belge, susan saatleri dinleyen, akşamın doğudan batıya yürüdüğünü gören, bir okun hangi şehirden baktığını bulan, üç emanet saati de evine döndüren",
    imza1: ["Hayriye Karaduman", "Saat Odasının Sahibi"],
    imza2: ["Haşim Korkut", "Başkomiser"],
    alt: "adına, yirmi saatin tıkırtısıyla verilmiştir."
  },
  defterOrnek: "Örnek:\n17.00  İlk saat kuruldu\n17.18  ?\nÇalışan saat kaç? Susan kaç?\nKim, saat kaçta, hangi şehirdeydi?",
  odak: {
    "kb-varis-hasim": "77% 31%", "kb-varis-ayse": "43% 38%", "kb-saatler-ayse": "46% 24%",
    "kb-sahit-cihan": "62% 25%", "kb-sahit-hayriye": "35% 40%", "kb-sahit-ayse": "17% 29%", "kb-sahit-hasim": "91% 24%",
    "kb-iskele-hasim": "75% 26%", "kb-sandik-cihan": "17% 14%", "kb-kurma-hayriye": "67% 27%", "kb-kurma-furkan": "83% 24%", "kb-kurma-yakup": "54% 38%",
    "kb-ogle-ayse": "69% 47%"
  },
  sohbetKisi: { ayse: ["p_ayse", "Sen"], zehra: ["p_zehra", "Zehra Teyze"] },

  kisiler: {
    zehra:   { ad: "Zehra Aydın", rol: "Müze müdürü · teyzen", portre: "p_zehra" },
    meliha:  { ad: "Meliha Tunca (Meliha Hanım)", rol: "Yan evin altındaki kahvaltı salonunun sahibi", portre: "p11_meliha" },
    hayriye: { ad: "Hayriye Karaduman (Hayriye Hanım)", rol: "İhsan Bey'in eşi · cumartesi Ankara'daydı", portre: "p11_hayriye" },
    cihan:   { ad: "Cihan Uslu", rol: "Hayriye Hanım'ın kardeşi · İstanbul'da antika alıp satıyor", portre: "p11_cihan" },
    yakup:   { ad: "Yakup Demirci (Yakup Usta)", rol: "Çarşıda saat tamircisi", portre: "p11_yakup" },
    furkan:  { ad: "Furkan Karaduman", rol: "İhsan Bey'in yeğeni · üniversite öğrencisi, 19 yaşında", portre: "p11_furkan" },
    ihsan:   { ad: "İhsan Bey", rol: "Emekli coğrafya öğretmeni", portre: "p11_ihsan" },
    hasim:   { ad: "Başkomiser Haşim", rol: "Van Emniyeti", portre: "p11_hasim" },
    bahri:   { ad: "Kaptan Bahri", rol: "İnci Kefali vapuru", portre: "p11_bahri" },
    hande:   { ad: "Komiser Hande Yılmaz", rol: "Üsküdar Emniyeti", portre: "p_hande" },
    ayse:    { ad: "Ayşe Sümeyra", rol: "Dedektif", portre: "p_ayse" }
  },

  /* ---------- SİNEMALAR ---------- */
  sinema: {
    giris: [
      { img: "s11_kapak", hareket: "kb-yakin",
        metin: "Geçen hafta Üsküdar'a, Zehra Teyze'nin müzesine Van'dan bir mektup geldi: “Evimde yirmi antika saat var. Biri bana yalan söylüyor. Gelin, bir de siz dinleyin. İhsan Karaduman.”" },
      { img: "s11_varis", hareket: "kb-sag",
        metin: "15 Ekim 2028, Pazar. Van'da ilk soğuk. Göl sisin içinde, kale sisin içinde. İhsan Bey'in kapısında ise bir polis arabası var." },
      { img: "s11_varis", hareket: "kb-varis-hasim", konusan: "hasim",
        metin: "Zehra Hanım siz misiniz? Ben Başkomiser Haşim. Başınız sağ olsun. İhsan Bey'i dün akşamüstü kaybettik. Yeğeni merdivenin dibinde bulmuş. Düşmüş diyoruz." },
      { img: "s11_varis", hareket: "kb-varis-ayse", konusan: "ayse",
        metin: "Ama... bizi bekliyordu. Ben ona soracağım soruları bile yazmıştım." },
      { img: "s11_saatler", hareket: "kb-yakin", konusan: "zehra",
        metin: "Üst katta bir oda dolusu saat var Ayşe'ciğim. Coğrafya öğretmeniydi; emekli olunca saatlere merak sarmış. Haşim Bey odaya bakmamıza izin verdi. Dinle... Bir tuhaflık yok mu?" },
      { img: "s11_saatler", hareket: "kb-saatler-ayse", konusan: "ayse",
        metin: "Var. Yarısı tıkırdıyor, yarısı susmuş. Teyze, saatler birbirine küsmez ki. İhsan Bey dün bir yerde durmuş. Nerede durduğunu bulursam, ne zaman olduğunu da bulurum." },
      { img: "s11_kapak", hareket: "kb-sag", konusan: "hande", tel: true,
        metin: "Kulağına güveniyorum Ayşe Sümeyra. Haşim Bey yanınızda olacak. Kurallar aynı: teyzenin yanından ayrılmak yok, kimseyle tek başına yüzleşmek yok, hiçbir şeye dokunmak yok. Sen bak, say, göster." },
      { baslik: true, metin: "Dedektif Ayşe Sümeyra Enç · Vaka Dosyası 11" }
    ],
    gorev1: [
      { img: "e11_mutfak", hareket: "kb-yakin", konusan: "ayse",
        metin: "On saati kurmuş, on birinciye geçememiş. Çünkü kapı çalmış! Aşağı inmiş, misafirine çay koymuş. Misafir ağzını bile sürmemiş. Demek evde biri daha varmış." },
      { img: "s11_varis", hareket: "kb-varis-hasim", konusan: "hasim",
        metin: "Hekimin raporu da şimdi geldi. İhsan Bey kendi düşmemiş. Evden çıkan o misafiri bulmamız gerekiyor." },
      { img: "s11_sahit", hareket: "kb-sahit-cihan", konusan: "cihan",
        metin: "Ben eniştemi çok severdim! Haberi alınca arabaya atladım, bütün gece sürdüm, daha yeni geldim. Dün akşam İstanbul'daydım. Ablama sesli mesaj bıraktım; arkada akşam ezanı okunuyor. Daha ne diyeyim? Ezan şahidim!" },
      { img: "s11_sahit", hareket: "kb-sahit-hayriye", konusan: "hayriye",
        metin: "Doğru söylüyor kızım. Mesajı Ankara'da dinledim, ezanı ben de duydum. Kardeşim sağ salim İstanbul'da diye içim rahat etmişti." },
      { img: "s11_sahit", hareket: "kb-sahit-ayse", konusan: "ayse",
        metin: "Ezan doğrudur. Ona bir şey demem. Yalnız... Hangi şehrin ezanı?" }
    ],
    gorev2: [
      { img: "e11_masa", hareket: "kb-yakin", konusan: "ayse",
        metin: "17.36'da İstanbul'da akşama daha elli altı dakika varmış! Kıble oku da İstanbul'un değil, Van'ın oku. Cihan Bey dün akşam bin altı yüz kilometre ötede değildi. Buradaydı, bu şehirdeydi." },
      { img: "s11_sahit", hareket: "kb-sahit-hasim", konusan: "hasim",
        metin: "Oturma odasında yok. Yirmi dakika önce “Biraz hava alayım” deyip çıkmış. Pansiyonları arattım. Göl Pansiyon, dört numara: Cihan Uslu cuma gecesinden beri orada kalıyormuş!" },
      { img: "e11_pansiyon", hareket: "kb-sag", konusan: "zehra",
        metin: "Yerde saman, masada ambalaj ipi... Asıl saatler bu odada sandığa konmuş. Bak, pencereden iskele görünüyor. Gölün öbür kıyısına vapur var." },
      { img: "s11_iskele", hareket: "kb-yakin",
        metin: "18.05. Akşam çoktan inmiş. Sis gölün üstüne çökmüş, vapurun ışıkları suda titriyor. İnci Kefali saat 20.00'de Tatvan'a kalkacak. Bir kalkarsa sandık karşı kıyıda kaybolur." }
    ],
    final: [
      { img: "s11_iskele", hareket: "kb-iskele-hasim", konusan: "hasim",
        metin: "18.35. Kaptanla beşinci kamaranın kapısındayız. Siz iskelede, polis arabasının yanındasınız. Durun... İçeriden tıkırtı geliyor." },
      { img: "s11_sandik", hareket: "kb-yakin", konusan: "bahri",
        metin: "“Kitap” diye yazdırmışlardı! On dört kilo kitap, bir milyon iki yüz bin lira... Ne okuyor bu insanlar, dedim kendi kendime. Meğer kitaplar tıkırdıyormuş!" },
      { img: "s11_sandik", hareket: "kb-sandik-cihan", konusan: "hasim",
        metin: "Alıcı Sermet de kamaradaydı; kıblenümâ onun çantasından çıktı. Cihan Uslu her şeyi anlattı: Saatleri birer birer sahteleriyle değiştirmiş. İhsan Bey anlayınca gelip susmasını istemiş, istediğini alamayınca da itmiş. Gerisi savcının işi." },
      { img: "s11_kurma", hareket: "kb-kurma-hayriye", konusan: "hayriye",
        metin: "O ezanı duyunca “Kardeşim iyi” diye sevinmiştim. Cihan onu yalanına şahit tutmuş; ezan ise doğruyu söylemiş. Nerede okunduğunu sormak bir senin aklına geldi kızım." },
      { img: "s11_ogle", hareket: "kb-yakin",
        metin: "Pazartesi. Sis kalktı, kale göründü, göl masmavi oldu. Bahçede bir çubuk, yanında bir ceviz kutu. Üstünde İhsan Bey'in yazısı: “Zehra Hanım'ın yeğenine. Saate bakmadan vakti söylesin, kutu onun.”" },
      { img: "s11_ogle", hareket: "kb-ogle-ayse", konusan: "ayse",
        metin: "Kısalıyor, kısalıyor... Durdu! Şimdi. On ikiye sekiz var! Telefona bakabilirsiniz." },
      { img: "e11_yaprak_harf", hareket: "kb-yakin", konusan: "zehra",
        metin: "11.52! Kutu senin. İçinde bir kâğıt var... Bu yazı büyük dedem Müderris Ârif Efendi'nin! Demek İhsan Bey'in dedesi de onun talebesiymiş. İlim Defteri'nden bir yaprak daha; köşesindeki harf M. Adı: “Vaktin Bekçisi”." },
      { img: "s11_kurma", hareket: "kb-kurma-furkan", konusan: "furkan",
        metin: "Amcam kırdığım saati biliyormuş! Defterinin arkasına yazmış: “Yüzü kıpkırmızıydı, sormadım. Pazartesi ona köstekli saati hediye edeyim de rahatlasın.” Bundan sonra saatleri ben kuracağım. Her gün, aynı sırayla." },
      { img: "s11_kurma", hareket: "kb-kurma-yakup", konusan: "yakup",
        metin: "17.00, birinci saat! Üç sahteyi de tezgâhımda söktüm. Şu yaldızlıya bakın: Dün akşamdan beri dört dakikaya yakın geri kalmış. Hiç bu kadar güzel geri kalan saat görmedim." }
    ]
  },

  /* ---------- YERLER ---------- */
  yerler: [
    { id: "kapi", ad: "Evin Önü", img: "s11_varis", asama: 1,
      metin: "Kalenin eteğinde iki katlı taş bir ev. Yan evin altında Meliha Hanım'ın kahvaltı salonu var; aradaki duvar ince. Üst kat penceresinden bembeyaz bir kedi bakıyor. Bir gözü mavi, bir gözü kehribar. Adı Dakika.",
      deliller: ["mektup", "salon_fisi"] },
    { id: "saatodasi", ad: "Saat Odası", img: "s11_saatler", asama: 1,
      metin: "Duvar, masa, raf; her yer saat. Haşim Bey “Sabah dokuzdan beri buradayım, hiçbirini kurdurmadım, durdurmadım” diyor. Kapının yanındaki çiviye kurma sırası asılı.",
      deliller: ["kurma_sirasi", "sabah_kaydi"] },
    { id: "mutfak", ad: "Mutfak ve Merdiven", img: "e11_mutfak", asama: 1,
      metin: "Dökme sobayı sabah polis memuru yakmış, ev buz gibiymiş. Saat odasının merdiveni buraya iniyor. Dün akşamdan beri masaya kimse dokunmamış.",
      deliller: ["cay"] },
    { id: "calisma", ad: "İhsan Bey'in Masası", img: "e11_masa", asama: 1,
      metin: "Kırk yıllık bir öğretmenin masası: cetvel, iletki, küre, duvarda kocaman bir harita. Haritada Van'dan Mekke'ye kırmızı bir ip gerilmiş. Defter açık duruyor.",
      deliller: ["vakit_defteri", "bos_kutu", "takvim", "tablet"] },
    { id: "bahce", ad: "Bahçe", img: "e11_bahce", asama: 1,
      metin: "Taşlardan bir çember, ortasında düz bir çubuk. Yanında eski bir güneş saati. Bugün ikisinin de gölgesi yok; sis hepsini silmiş. İhsan Bey güneşli her öğle burada ölçü alırmış.",
      deliller: ["golge", "hediye"] },

    { id: "oturma", ad: "Oturma Odası", img: "s11_sahit", asama: 2,
      metin: "Cihan Bey telefonunu kendi eliyle uzatıyor: “Bakın, saklım yok!” Haşim Bey ekranın fotoğrafını çekiyor. “Duvardaki saat Van'da da aynı, İzmir'de de” diyor. “Güneş ise öyle değil.”",
      deliller: ["sesli_mesaj", "aksam", "alici_mesaj"] },
    { id: "harita", ad: "Duvardaki Harita", img: "e11_masa", asama: 2,
      metin: "Zehra Teyze kırmızı ipe bakıyor: “İp Van'dan çıkmış, Mekke'ye varmış. Başka şehirden gersek başka yöne giderdi. Her şehrin kıble oku kendine göredir. Akşam ışığı bir bölgeyi gösterir; ok o bölgenin içinden şehri seçtirir.” Masadaki pusulayı haritanın önüne koyuyorsunuz.",
      deliller: ["kible"] },
    { id: "saatci", ad: "Yakup Usta'nın Dükkânı", img: "e11_yakup", asama: 2,
      metin: "Avuç içi kadar bir dükkân. Saat tik tak, Yakup Usta sus pus. Haşim Bey sipariş defterini açtırıyor.",
      deliller: ["serce", "siparis", "tamir_fisi", "kule"] },
    { id: "sokak", ad: "Sokağın Kamerası", img: "e11_sokak2", asama: 2,
      metin: "Sokağı gören tek kamera köşedeki fırının üstünde. Haşim Bey dünkü kaydı baştan sona izlemiş, iki kareyi ayırmış.",
      deliller: ["kamera"] },

    { id: "pansiyon", ad: "Göl Pansiyon, 4 Numara", img: "e11_pansiyon", asama: 3,
      metin: "İçeri yalnız polis girdi; sen fotoğraflara bakıyorsun. Masanın üstünde yuvarlak bir kıble oku. Haşim Bey yanına pusulasını koymuş: güneyden 11° batıya. Öte yanda buruşturulmuş bir kâğıt, yerde saman ve bir çekiç var.",
      deliller: ["pansiyon_defteri", "burusuk"] },
    { id: "iskele", ad: "Van İskelesi", img: "s11_iskele", asama: 3,
      metin: "Halatlar gıcırdıyor, sis lambaların etrafında dönüyor. Kaptan Bahri: “Hangi kamara, söyleyin, açayım. Ama koridorda polis dolaştırırsanız adam sandığı kaptığı gibi öbür merdivenden iner. Doğru kapıya bir kerede gidelim.”",
      deliller: ["yuk_listesi", "vapur_pano"] }
  ],

  /* ---------- İFADELER ---------- */
  ifadeler: [
    { kisi: "zehra", asama: 1, baslik: "Zehra Teyze anlatıyor",
      soru: [
        ["İhsan Bey'i tanıyor muydun?", "Yüzünü hiç görmedim. Beş yıldır mektuplaşırız. Her mektubun sonuna Van'da o gün güneşin kaçta battığını yazar. Bir keresinde “Dakika yazdırmadı, kâğıda oturdu” yazmıştı. Kedinin adı Dakika'ymış, sonradan anladım."],
        ["“Yalan söyleyen saat” ne demek?", "Ben de bozuk bir saat sandım. Ama bozuk saat için müzeden adam çağrılmaz, saatçiye gidilir. Başka bir derdi vardı."],
        ["Geleceğimizi kim biliyordu?", "Mektubunda “Evdekilere söyledim: Müzeden uzman geliyor” yazmış. Evdekiler kime söyledi, orasını bilmem."]
      ] },
    { kisi: "meliha", asama: 1, baslik: "Meliha Hanım anlatıyor",
      soru: [
        ["Dün akşamüstü ne duydunuz?", "Önce kapısı çaldı; duvar ince, zili bizde de duyulur. Çok geçmedi, bir gürültü. Paldır küldür. Tam fiş kesiyordum, iki müşterim vardı. “Yine bir saat düştü” dedim. Keşke koşup baksaydım. Hemen ardından Dakika bizim salona daldı, dolabın üstünden inmedi."],
        ["Saatlerden şikâyetçi miydiniz?", "Ohoo! Gece on ikide yirmi saat birden vurur mu? Belediyeye dilekçe verdim, saklamam. Ertesi gün İhsan Bey bir tepsi çörekle geldi, “Artık gece çalmayacaklar” dedi. O günden beri dargın değiliz."],
        ["Evden kimin çıktığını gördünüz mü?", "Göremedim, camlar buğuluydu. Yalnız İhsan Bey misafirine hep çay koyar. Çay içmeden adam göndermez."]
      ] },
    { kisi: "hayriye", asama: 2, baslik: "Hayriye Hanım anlatıyor",
      soru: [
        ["Dün neredeydiniz?", "Ankara'da, kızımın yanında. Cuma günü gitmiştim. Haber gelince gece uçağıyla döndüm."],
        ["Cihan Bey'in mesajını nasıl duydunuz?", "Telefon masadaydı, kızım sofrayı kuruyordu. Bir baktım kardeşimden sesli mesaj. Tam konuşurken ezan başladı. Bizim orada güneş daha balkondaydı ama aklıma bile gelmedi."],
        ["Geleceğimizi Cihan Bey'e siz mi söylediniz?", "Ben söyledim. Perşembe günüydü. “Pazar sabahı müzeden bir hanım gelecek, saatlere bakacak” dedim. Bir sustu. Hat kesildi sandım."],
        ["Kardeşiniz eve sık gelir miydi?", "Yazın iki kere geldi. İhsan'a “Saatlerini sileyim enişte” der, odaya çıkardı. Biz de ne hayırlı kardeş derdik."]
      ] },
    { kisi: "cihan", asama: 2, baslik: "İfade tutanağı",
      soru: [
        ["Dün 17.20'de neredeydiniz?", "İstanbul'da, Sirkeci'de. Oteldeydim, akşamüstü rıhtıma indim. Ablama oradan mesaj bıraktım. Ezan şahidim diyorum!"],
        ["Otelde olduğunuzu gösteren bir şey var mı?", "Alın telefonu, okuyun! Saat 16.10'da bir müşterime otel odamdan yazmışım. Odada masanın üstünde kıble oku bile vardı, onu da yazmışım. İnsan bunu uydurur mu?"],
        ["Kaçta öğrendiniz, nasıl geldiniz?", "Ablam 18.40'ta aradı. Arabayla çıktım, sabaha kadar sürdüm. Bugün 12.30'da buradaydım."],
        ["Kapının yanındaki siyah şemsiye sizin mi?", "Benim. Yanımdan ayırmam. Ne olmuş? Yağmur yağar diye aldım."],
        ["Sattığınız kıblenümâ kimin?", "Benim. Antikacıyım ben. Alırım, satarım."]
      ] },
    { kisi: "yakup", asama: 2, baslik: "İfade tutanağı",
      soru: [
        ["İhsan Bey'in saatlerinde bir tuhaflık fark ettiniz mi?", "Yok. Ne tuhaflığı? Saat işte."],
        ["Üç saatin arkasında küçücük bir serçe kazılı. Bu serçe dükkânınızın her yerinde var.", "...Benim işaretim o. Kırk yıldır elimden çıkan her saate bir serçe kazırım. O üçünü ben yaptım. Cihan “Eniştem sergiye kopyasını koyacak, asılları kasada duracak” dedi. İnandım. Hafta başında İhsan Bey gelip “Usta, benim saat düzelmiş” deyince anladım ne olduğunu. Söyleyemedim. Utandım."],
        ["Kopyaları asıllarından nasıl ayırırız?", "Yaldızlının aslı günde dört dakika geri kalır; zembereğini rahmetli dedesi eğmiş. Benimki hiç şaşmaz. İnsan övünür ya bununla, ben övünemiyorum."],
        ["Dün 17.20'de neredeydiniz?", "Çarşı saatinin tepesinde. 17.10'da çıktım, 18.05'te indim. Yanımda belediyeden memur vardı, bir de..."]
      ] },
    { kisi: "furkan", asama: 2, baslik: "İfade tutanağı",
      soru: [
        ["Dün evden kaçta çıktınız?", "Öğleden sonra. Akşama kadar yurttaydım. Sonra geldim, amcamı buldum. Saat 18.12 idi."],
        ["Kamerada 16.52'de elinizde bir paketle çıkıyorsunuz.", "Paket benimdi. Kötü bir şey yok içinde. Lütfen Hayriye yengeme söylemeyin, yeter ki amcam... Gerçi amcam artık..."],
        ["Cihan Bey'i dün gördünüz mü?", "Görmedim. Zaten İstanbul'daydı, değil mi?"],
        ["Amcanız size kızar mıydı?", "Bir kere bile kızmadı. Keşke kızsaydı. Kızsa söylerdim."]
      ] }
  ],

  /* ---------- DELİLLER ---------- */
  deliller: {
    /* evin önü */
    mektup: { ad: "İhsan Bey'in mektubu", tur: "el", ikon: "✉️",
      baslik: "Van, 6 Ekim 2028",
      satirlar: ["Zehra Hanım,", "Evimde yirmi antika saat var. Biri bana yalan söylüyor; belki birden fazlası. Gelin, bir de siz dinleyin.", "15'inde, pazar sabahı kahvaltıya bekliyorum. Evdekilere söyledim: “Müzeden uzman geliyor.”", "Yeğeniniz de gelsin. Dedektifmiş. Ona bir hediyem, bir de sorum var.", "Van'da güneş bugün 17.41'de battı.", "İhsan Karaduman"] },
    salon_fisi: { ad: "Kahvaltı salonunun fişi", tur: "fis", ikon: "🧾",
      satirlar: ["MELİHA KAHVALTI SALONU", "KALE MAHALLESİ, VAN", "14.10.2028  CUMARTESİ", "SAAT 17.21", "2 MURTUĞA, 2 ÇAY", "MASA 3 · 2 KİŞİ"] },

    /* saat odası */
    kurma_sirasi: { ad: "Kurma sırası", tur: "kayit", ikon: "🗝️",
      baslik: "HER AKŞAMÜSTÜ, AYNI SIRAYLA",
      alt: "İhsan Bey'in yazısı. İlk saat 17.00'de kurulur, iki dakikada bir sıradakine geçilir.",
      sutun: ["Sıra", "Saatler", "Kurma vakti"],
      satir: [
        ["1 – 4", "Duvar saatleri (3: oval duvar saati)", "17.00 · 17.02 · 17.04 · 17.06"],
        ["5 – 8", "Masa saatleri (7: yaldızlı masa saati)", "17.08 · 17.10 · 17.12 · 17.14"],
        ["9 – 12", "Raftaki saatler", "17.16 · 17.18 · 17.20 · 17.22"],
        ["13 – 16", "Köstekli saatler", "17.24 · 17.26 · 17.28 · 17.30"],
        ["17 – 20", "Yolcu saatleri (17: siyah yolcu saati), ayaklı saat", "17.32 · 17.34 · 17.36 · 17.38"]
      ],
      dip: "Not: Bir kurulan saat otuz saat kadar yürür, sonra susar. Bir akşam atlarsan ertesi sabah küsmüş bulursun." },
    sabah_kaydi: { ad: "Haşim Bey'in dinleme notu", tur: "kayit", ikon: "👂",
      baslik: "SAAT ODASI · 15 EKİM PAZAR, 09.10",
      alt: "Saatlere dokunulmadı; tek tek dinlendi.",
      sutun: ["Sıra numarası", "Durum"],
      satir: [["1, 2, 3, 4, 5", "Tıkırdıyor"], ["6, 7, 8, 9, 10", "Tıkırdıyor"], ["11, 12, 13, 14, 15", "Susmuş"], ["16, 17, 18, 19, 20", "Susmuş"]],
      dip: "Cuma günü yirmisi de kurulmuş. Kurma anahtarı odada yok; merdivenin en alt basamağında bulundu." },

    /* mutfak */
    cay: { ad: "Masadaki iki bardak", tur: "foto", ikon: "🫖", img: "e11_mutfak",
      bilgi: "Mutfak · 15 Ekim sabahı · polis fotoğrafı",
      not: "İki çay bardağı: biri boş, biri ağzına kadar dolu, hiç dokunulmamış. Boş olan İhsan Bey'inki; kendi çayını saatlere çıkmadan içermiş. Kurma anahtarı en alt basamakta; cebinden çıkarmaya fırsatı olmamış gibi. Kapıda zorlama yok; kapıyı İhsan Bey kendisi açmış." },

    /* masa */
    vakit_defteri: { ad: "Vakit Defteri", tur: "el", ikon: "📓",
      baslik: "İhsan Karaduman · Ekim",
      satirlar: [
        "3 Ekim. Dedemin yaldızlı saati kırk yıldır günde dört dakika geri kalır. Bu hafta hiç kalmadı. Yaşlandıkça düzelen bir o mu var? Şüphelendim.",
        "8 Ekim. Dakika yine sarkaç kovaladı. Sarkaç kazandı.",
        "10 Ekim. Yıllarca derste sordum: “Türkiye'de akşam her şehirde aynı dakikada mı olur?” Otuz el kalktı, otuzu da yanıldı. Güneş duvardaki saate bakmaz ki.",
        "12 Ekim. Misafirlerim pazar sabahı geliyor. Biri on iki yaşındaymış. Bakalım o da benim duyduğumu duyacak mı?"] },
    bos_kutu: { ad: "Boş kutunun kartı", tur: "eser", ikon: "🧭", img: "e11_kiblenuma",
      satir: [["Eser", "Kıblenümâ; kıble yönünü bulmaya yarayan eski bir pusula"], ["Yapıldığı yer", "Van; İhsan Bey'in dedesinden kalma"], ["Kutusu", "Masanın üstünde, açık ve BOŞ"], ["İhsan Bey'in notu", "“23 Ağustos: yerinde. 5 Ekim: YOK. Kimseye söylemedim.”"]] },
    takvim: { ad: "Duvar takvimi", tur: "pano", ikon: "📅",
      baslik: "YAPRAKLI TAKVİM · VAN",
      metin: "Dünkü yaprak hâlâ duruyor, koparan olmamış. 14 Ekim Cumartesi: akşam 17.36. Altından bugünün yaprağı görünüyor. 15 Ekim Pazar: güneşin batışı 17.28, akşam 17.35. Kenarda İhsan Bey'in yazısı: “Akşam her gün biraz daha erken geliyor. Kış yolda.”" },
    tablet: { ad: "Saat arşivi (tablet)", tur: "kilit", ikon: "📱",
      soru: "Ekranda bir not var: “Şifrem, bahçemde ölçtüğüm en kısa gölgenin saatidir. Dört hane.”",
      cevap: "1152", acilinca: "uc_saat", acikDugme: "“Bunlar benim değil” sayfasını aç",
      acikMetin: "Arşiv açıldı. İhsan Bey her saatin fotoğrafını çekmiş, huyunu suyunu yazmış. En son açılan sayfanın başlığı: “Bunlar benim değil.”",
      acilBildirim: "🔓 Saat arşivi açıldı!" },
    uc_saat: { ad: "“Bunlar benim değil”", tur: "kayit", ikon: "🔎",
      baslik: "SAAT ARŞİVİ · SON SAYFA, 11 EKİM",
      alt: "“Yerlerinde duruyorlar, yüzleri aynı. Ama huyları değişmiş.”",
      sutun: ["Saat", "Eskiden", "Şimdi"],
      satir: [
        ["3 · Oval duvar saati", "Kasası çatlaktı, parmağıma takılırdı", "Çatlak yok"],
        ["7 · Yaldızlı masa saati", "Günde dört dakika geri kalırdı", "Hiç şaşmıyor"],
        ["17 · Siyah yolcu saati", "Kapağı açılınca gıcırdardı", "Yağ gibi açılıyor"]
      ],
      dip: "Üçü birden mi gençleşmiş? Ben gençleşemedim, onlar nasıl becermiş?" },

    /* bahçe */
    golge: { ad: "Gölge çizelgesi", tur: "kayit", ikon: "📏",
      baslik: "BİR METRELİK ÇUBUĞUN GÖLGESİ",
      alt: "13 Ekim Cuma, güneşli. On dakikada bir ölçtüm. İ. K.",
      sutun: ["Saat", "Gölgenin boyu"],
      satir: [["11.32", "106,4 cm"], ["11.42", "105,7 cm"], ["11.52", "105,5 cm"], ["12.02", "105,7 cm"], ["12.12", "106,3 cm"]],
      dip: "Güneş en tepeye çıkınca gölge en kısa hâline gelir, sonra yeniden uzar. Güneşin tam ortası, saatin on ikisi değil!" },
    hediye: { ad: "Ceviz kutunun üstündeki kart", tur: "not", ikon: "🎁",
      baslik: "Zehra Hanım'ın yeğenine",
      satirlar: ["Saate bakmadan vakti söylesin,", "kutu onun.", "Kopya vereyim: Çubuk bahçede.", "İ. K."] },

    /* oturma */
    sesli_mesaj: { ad: "Cihan Bey'in sesli mesajı", tur: "mesaj", ikon: "🎙️", kisi: "Kardeşim Cihan", sahip: "Hayriye Hanım",
      mesajlar: [
        { kim: "o", saat: "17.35", ses: "1.30", metin: "“Ablacığım, nasılsınız? Ben İstanbul'dayım, işler güçler... Enişteme selam söyle, bugün arayamadım onu.” (17.36'da arkada akşam ezanı başlıyor.) “Bak, akşam ezanı da okunuyor. Kapatayım, sonra konuşuruz.”" },
        { kim: "ben", saat: "17.52", metin: "Aleykümselam Cihan'ım. Biz de sofraya oturacağız. Enişteni aradım, açmadı; saatlerinin başındadır." },
        { kim: "ben", saat: "18.38", metin: "Cihan ne olur telefonu aç. İhsan'ı kaybettik." }
      ] },
    aksam: { ad: "Akşamın yürüyüşü", tur: "v11_aksam", ikon: "🌆",
      ust: "14 Ekim akşamı. Haritada karanlığı parmağınla çek; akşam vakti gelen şehrin ışığı yansın. Sesli mesajın saati kesin: Haşim Bey telefon şirketinden sordu, 17.35.20'de başlamış.",
      ezan: 1056,
      hedefler: [{ id: "mesaj", ad: "Mesajda ezan başlarken kimin ışığı yanıyor?" }, { id: "ist", ad: "İstanbul'un ışığı tam kaçta yanıyor?" }],
      sehirler: [
        { ad: "Iğdır", en: 39.921, bo: 44.045, t: 1052, sol: true }, { ad: "Hakkâri", en: 37.574, bo: 43.741, t: 1056, sol: true }, { ad: "Van", en: 38.501, bo: 43.373, t: 1056, sol: true },
        { ad: "Erzurum", en: 39.905, bo: 41.266, t: 1064 }, { ad: "Trabzon", en: 41.003, bo: 39.717, t: 1069 }, { ad: "Diyarbakır", en: 37.914, bo: 40.23, t: 1070 },
        { ad: "Sivas", en: 39.748, bo: 37.016, t: 1081 }, { ad: "Kayseri", en: 38.722, bo: 35.487, t: 1088 }, { ad: "Ankara", en: 39.933, bo: 32.86, t: 1097 },
        { ad: "Antalya", en: 36.897, bo: 30.713, t: 1108 }, { ad: "İstanbul", en: 41.011, bo: 28.978, t: 1112 }, { ad: "İzmir", en: 38.419, bo: 27.129, t: 1121 }
      ],
      not: "Akşam doğudan geliyor. Mesajdaki ezan başlarken yalnız en doğudaki ışıklar yanıyordu: Van, Hakkâri, Iğdır. İstanbul'da güneş daha batmamıştı." },
    alici_mesaj: { ad: "Cihan Bey'in müşterisine yazdığı", tur: "mesaj", ikon: "📱", kisi: "Sermet Bey (müşteri)", sahip: "Cihan Bey",
      mesajlar: [
        { kim: "o", saat: "16.02", metin: "Şu pirinç kıblenümâ çalışıyor mu? Bozuk aleti ne yapayım?" },
        { kim: "ben", saat: "16.10", metin: "Çalışıyor. Şimdi otel odamdayım, masanın üstünde kıble oku yapıştırılmış. Telefonun pusulasıyla baktım: güneyden 11 derece batıya. Kıblenümâyı ona göre ayarladım, tıpatıp." },
        { kim: "o", saat: "16.14", metin: "Güzel. Görüşünce alırım." }
      ] },

    /* harita */
    kible: { ad: "Okun şehri", tur: "v11_kible", ikon: "🧭",
      ust: "Şehri seç, pusuladaki oku parmağınla çevir. Haritadaki yol Mekke'den geçince o şehrin kıble okunu bulmuş olursun. Kırmızı kesik ok, Cihan Bey'in mesajındaki ok.",
      mesajAz: 191,
      hedefler: [{ id: "ist", ad: "İstanbul'dan Mekke'ye uzanan ok nereye bakıyor?" }, { id: "mesaj", ad: "Mesajdaki ok hangi şehirden Mekke'ye varıyor?" }],
      sehirler: [
        { ad: "İstanbul", en: 41.011, bo: 28.978 }, { ad: "İzmir", en: 38.419, bo: 27.129 }, { ad: "Ankara", en: 39.933, bo: 32.86 }, { ad: "Kayseri", en: 38.722, bo: 35.487 },
        { ad: "Diyarbakır", en: 37.914, bo: 40.23 }, { ad: "Erzurum", en: 39.905, bo: 41.266 }, { ad: "Van", en: 38.501, bo: 43.373 }, { ad: "Hakkâri", en: 37.574, bo: 43.741 }
      ],
      not: "Aynı ok İstanbul'dan uzatılınca Afrika'ya gidiyor; Van'dan uzatılınca Mekke'ye varıyor. Cihan Bey'in “otel odası” İstanbul'da değil." },

    /* saatçi */
    serce: { ad: "Saatin arkasındaki serçe", tur: "foto", ikon: "🔍", img: "e11_serce",
      bilgi: "7 numara, yaldızlı masa saati · arka kapak · 10 kat büyütme",
      not: "Pirinç levhanın köşesinde, vida başı kadar bir serçe kazılı. Aynı serçe 3 ve 17 numaralı saatlerde de var. Öbür on yedi saatte yok. İhsan Bey'in dedesinden kalan bir saatte bu yeni kazınmış serçenin ne işi var?" },
    siparis: { ad: "Sipariş defteri", tur: "kayit", ikon: "📒",
      baslik: "YAKUP DEMİRCİ · SİPARİŞLER 2028",
      sutun: ["Tarih", "İş", "Kimin için"],
      satir: [
        ["12 Haziran", "Oval duvar saati, bire bir kopya", "Cihan Bey (sergi için)"],
        ["3 Temmuz", "Siyah yolcu saati, bire bir kopya", "Cihan Bey (sergi için)"],
        ["21 Ağustos", "Yaldızlı masa saati, bire bir kopya", "Cihan Bey (sergi için)"],
        ["9 Ekim", "İhsan Bey uğradı. “Benim saat düzelmiş” dedi.", "Cevap veremedim."]
      ],
      dip: "Son satırdaki yazı titrek." },
    tamir_fisi: { ad: "Tamir fişi", tur: "fis", ikon: "🧾",
      satirlar: ["YAKUP DEMİRCİ, SAATÇİ", "14.10.2028   17.02", "GÜMÜŞ CEP SAATİ", "CAMI KIRIK, KAPAĞI EZİK", "GETİREN: FURKAN", "NOT: AMCASI DUYMASIN"] },
    kule: { ad: "Çarşı saati bakım tutanağı", tur: "belge", ikon: "🕰️",
      baslik: "VAN BELEDİYESİ · ÇARŞI SAATİ BAKIMI",
      satir: [["Tarih", "14 Ekim 2028, Cumartesi"], ["Başlama / bitiş", "17.10 / 18.05"], ["Bakımı yapan", "Yakup Demirci"], ["Yardım eden", "Furkan Karaduman (merdiveni tuttu)"], ["Başında duran", "Belediye memuru. “İkisi de hiç ayrılmadı.”"]] },

    /* sokak */
    kamera: { ad: "Dünkü kareler", tur: "kamera", ikon: "📹",
      kareler: [
        { kam: "KALE SOKAK · fırının köşesi", saat: "14.10.2028  16:52:08", img: "e11_sokak1" },
        { kam: "KALE SOKAK · fırının köşesi", saat: "14.10.2028  17:24:31", img: "e11_sokak2" }
      ],
      not: "16.52'de Furkan, göğsüne bastırdığı bir paketle çıkıyor. 17.24'te siyah şemsiyeli biri evden uzaklaşıyor; yüzü hiç görünmüyor. Aynı şemsiye sokağa 17.17'de girmiş. Haşim Bey'in notu: “Taşları ıslatan sis. O gün Van'a bir damla yağmur düşmedi.”" },

    /* pansiyon */
    pansiyon_defteri: { ad: "Pansiyonun kayıt defteri", tur: "kayit", ikon: "📖",
      baslik: "GÖL PANSİYON · EKİM 2028",
      sutun: ["Oda", "Konuk", "Giriş", "Çıkış"],
      satir: [["2", "Öğretmen çift, Muş", "13 Ekim 15.00", "15 Ekim 11.00"], ["4", "Cihan Uslu, İstanbul", "13 Ekim 22.40", "—"], ["5", "Üç dağcı, İzmir", "14 Ekim 09.15", "—"]],
      dip: "4 numaraya not: “Çekiç istedi, saman istedi. Dün beş buçuktan sonra telaşla geldi, şemsiyesini kapıda bıraktı.”" },
    burusuk: { ad: "Buruşturulmuş kâğıt", tur: "el", ikon: "🗒️",
      baslik: "4 numara, masanın üstü",
      satirlar: ["Pazar, İnci Kefali. Akşam vaktinden tam bir saat sonra kamarada ol. Erken gelme, geç kalma.", "Müzeci pazar sabahı orada olacakmış. O gelmeden eniştenle konuş, sesini çıkarmasın.", "Sandık 14 kilo, saman dâhil. Kaptana sakın saat deme; listeye başka bir şey yazdır.", "Kâğıda gerçek satış bedelini yazdır; sigortasız yola çıkmam.", "Aracıya her zamanki gibi bedelin kırkta biri: 30.000 lira. Onu ben verdim.", "Sermet"] },

    /* iskele */
    yuk_listesi: { ad: "Kaptanın yük listesi", tur: "kayit", ikon: "📋",
      baslik: "İNCİ KEFALİ · KAMARADA TAŞINAN YÜKLER",
      alt: "15 Ekim 2028, Pazar · Van – Tatvan",
      sutun: ["Kamara", "Beyan edilen", "Yazdırılan bedel", "Ağırlık"],
      satir: [
        ["3", "Bakır semaver takımı", "1.200.000 lira", "26 kg"],
        ["5", "Kitap", "1.200.000 lira", "14 kg"],
        ["8", "Gümüş kemerler", "750.000 lira", "14 kg"],
        ["9", "İki kilim", "300.000 lira", "14 kg"],
        ["11", "Otlu peynir", "120.000 lira", "40 kg"]
      ],
      dip: "Kaptanın notu: “Kapağı çivili sandığa bakmam. Ne yazdırırlarsa onu yazarım.”" },
    vapur_pano: { ad: "İskelenin panosu", tur: "duyuru", ikon: "⛴️",
      satirlar: ["VAN İSKELESİ", "İNCİ KEFALİ · TATVAN", "KALKIŞ 20.00", "YOLCU ALIMI 18.15'TE BAŞLAR", "SİS NEDENİYLE DÜDÜK ÇALINACAKTIR"],
      notDuyuru: "Haşim Bey: “Adamlar kamarada buluşana kadar kapıyı çalmayalım; ikisini birden isterim. Saat kaçta orada olayım, hangi kapıya gideyim? İkisini de senden bekliyorum.”" }
  },

  /* ---------- GÖREVLER ---------- */
  gorevler: [
    { id: 1, ad: "Susan Saatler", soruBaslik: "Dün akşamüstü bu evde ne oldu?",
      giris: "Yirmi saatin yarısı susmuş. İhsan Bey her gün aynı sırayla, iki dakikada bir saat kurarmış. Saat odasında sırayı dinleme notuyla karşılaştır. Sonra mutfağa, masaya ve bahçeye bak: Onu ne durdurmuş, hangi saatinden şüphelenmiş?",
      sorular: [
        { s: "İhsan Bey saat kurmayı kaç sularında bırakmış?",
          c: ["17.00 sularında", "17.10 sularında", "17.20 sularında", "17.40 sularında"], d: 2 },
        { s: "Kurmayı neden yarıda bırakmış?",
          c: ["Kurma anahtarı elinde kırılmış", "Kalan saatler zaten kuruluymuş", "Kedi bir saati devirmiş", "Eve bir misafir gelmiş"], d: 3 },
        { s: "“Saatlerimden biri bana yalan söylüyor” derken ne anlatmak istemiş?",
          c: ["Asıl saatin yerine sahtesi konmuş", "Eski bir saat her gün geri kalıyor", "Bir saat gece yarısı yanlış vuruyor", "Yeğeni bir saati yanlış ayarlamış"], d: 0 }
      ],
      ipuclari: [
        "Saat odasındaki iki kâğıdı yan yana aç: kurma sırası ve dinleme notu. Son tıkırdayan saat kaç numara? Mutfaktaki bardakları da say.",
        "Dün kurulan saatler hâlâ yürüyor, kurulmayanlar susmuş. Onuncu saatin kurma vaktini bul. Meliha Hanım'ın fişindeki saate bak. Vakit Defteri'nde ise 3 Ekim gününü oku: Bir saat birden huy değiştirir mi?",
        "1'den 10'a kadar saatler tıkırdıyor; onuncusu 17.18'de kurulmuş, 17.20'deki on birinci kurulmamış. Masada dolu bir misafir bardağı var. Kırk yıldır geri kalan saat hiç geri kalmıyorsa o artık aynı saat değildir. Tabletin şifresi de gölge çizelgesindeki en kısa gölgenin saati: 11.52."
      ] },
    { id: 2, ad: "Ezan Şahidim", soruBaslik: "Misafir kimdi?",
      giris: "Cihan Bey “İstanbul'daydım, ezan şahidim” diyor. Oturma odasında akşamı doğudan batıya yürüt, duvardaki haritada da kıble okunu çevir. İki alet aynı şehri mi gösteriyor? Yakup Usta ile Furkan'ın sakladığı şeylere de bak.",
      sorular: [
        { s: "Mesajda akşam ezanının başladığı dakikada İstanbul'da durum neydi?", olc: "vakit",
          c: ["Akşam vakti tam o dakikada girmişti", "Akşam vakti 56 dakika önce girmişti", "Akşam vaktine daha 56 dakika vardı", "Akşam vaktine daha 4 dakika vardı"], d: 2 },
        { s: "Cihan Bey'in “otel odamda” dediği kıble oku hangi şehrin oku?", olc: "kible",
          c: ["İstanbul'un", "Van'ın", "Ankara'nın", "Erzurum'un"], d: 1 },
        { s: "Deliller 17.20'deki misafir için en çok kimi gösteriyor?",
          c: ["Cihan Bey: “İstanbul'dayım” dediği dakikada Van'daymış", "Yakup Usta: sahte saatleri kendi eliyle yapıp saklamış", "Furkan: evden göğsünde bir paketle, telaşla çıkmış", "Meliha Hanım: saatlerin sesinden belediyeye şikâyetçiymiş"], d: 0 },
        { s: "Furkan'ın sakladığı paketin içinde ne vardı?",
          c: ["Asıl yaldızlı masa saati", "Kayıp pirinç kıblenümâ", "Satılacak siyah yolcu saati", "Kırdığı gümüş cep saati"], d: 3 }
      ],
      ipuclari: [
        "İki aletin de alt köşesinde iki satır var. İkisini de tamamlayıp deftere yazdır. Yakup Usta'nın dükkânındaki kâğıtlarda da saatlere dikkat et: Kim, 17.20'de neredeymiş?",
        "Mesajda ezan 17.36'da başlıyor. İstanbul'un ışığı kaçta yanıyor? Aradaki dakikaları say. Kıble haritasında da şehirleri sırayla dene; kırmızı kesik ok hangisinden Mekke'ye varıyor? Bir de çarşı saatinin tutanağını oku.",
        "İstanbul'un ışığı 18.32'de yanıyor; 17.36'dan 18.32'ye 56 dakika var. Van'ın kıble oku güneyden 11° batıya bakıyor, mesajdaki ok da öyle. Yakup Usta ile Furkan 17.10–18.05 arasında çarşı saatindeymiş, Meliha Hanım 17.21'de fiş kesiyormuş. Siyah şemsiyenin sahibini Cihan Bey'in ifadesinden öğren. Paket için tamir fişine bak."
      ] },
    { id: 3, ad: "İnci Kefali Vapuru", soruBaslik: "Hangi kamara, saat kaçta?",
      giris: "18.05. Asıl saatler vapurda, bir kamaranın içinde. Pansiyonda bulunan kâğıtta buluşma saati, sandığın ağırlığı ve aracının payı yazıyor. Kaptanın yük listesiyle karşılaştır. Vapur 20.00'de kalkıyor.",
      sorular: [
        { s: "Haşim Bey saat kaçta kamaranın kapısında olmalı?", olc: "vakit2",
          c: ["18.35'te", "19.32'de", "17.35'te", "20.00'de"], d: 0 },
        { s: "Asıl saatler için kaç lirada anlaşmışlar?", olc: "kirk2",
          c: ["120.000 lirada", "300.000 lirada", "750.000 lirada", "1.200.000 lirada"], d: 3 },
        { s: "Saatler hangi kamarada?",
          c: ["3 numarada (semaver takımı)", "5 numarada (kitap)", "8 numarada (gümüş kemerler)", "9 numarada (iki kilim)"], d: 1 },
        { s: "Cihan Bey, İhsan Bey'in evine cumartesi günü neden gitmiş?",
          c: ["Ablasını Ankara'ya götürmek için", "Furkan'ın kırdığı saati almak için", "Müzeden uzman gelmeden susmasını istemek için", "Kedinin kırdığı saatlere bakmak için"], d: 2 }
      ],
      ipuclari: [
        "Buruşturulmuş kâğıdı satır satır oku. Vapur hangi şehirden kalkıyor? O şehrin bugünkü akşamı nerede yazılıydı? Bir de payla bütün arasındaki bağı düşün.",
        "İhsan Bey'in masasındaki takvimde Van'ın 15 Ekim akşamı var; üstüne bir saat koy. Pay için Bursa'daki İpek Hanı'nı hatırla: Orada da kırkta birini bilip bütün malı bulmuştun. Listede hem bedeli hem ağırlığı tutan tek satırı ara.",
        "Van'da akşam bugün 17.35; bir saat sonrası 18.35. 30.000 lira bedelin kırkta biriyse bedelin tamamı 30.000 × 40 = 1.200.000 lira. Listede bu bedelde iki kamara var ama 14 kilo olan yalnız biri. Sebep, Sermet'in kâğıdının ikinci satırında; Hayriye Hanım da perşembe günü kardeşine haber vermiş."
      ] }
  ],

  /* ---------- İLİM DEFTERİ YAPRAĞI ---------- */
  yaprak: {
    harf: "M", baslik: "Vaktin Bekçisi", kim: "İbnü'ş-Şâtır (rahmetullahi aleyh)", img: "e11_yaprak_harf",
    metin: "Evlâdım, Şam'da Emeviyye Camii'nin bir muvakkiti vardı; muvakkit, namaz vakitlerini hesaplayan kimsedir. Adı İbnü'ş-Şâtır (rahmetullahi aleyh). Beş asırdan fazla zaman önce büyük bir güneş saati yaptı. Güneş saatinin çarkı yoktur, yayı yoktur; yalnız gölgesi vardır. Gölge kimsenin hatırı için kısalmaz, kimsenin hatırı için uzamaz. Sözün de öyle olsun."
  },

  /* ---------- ZAMAN ÇİZELGESİ (son ekran) ---------- */
  zaman: [
    ["Yaz", "Cihan, Yakup Usta'ya “sergi için” üç kopya yaptırır; saatleri silme bahanesiyle asıllarıyla değiştirir. Kıblenümâyı da alır."],
    ["3 Ekim", "İhsan Bey, kırk yıldır geri kalan saatin birden düzeldiğini fark eder."],
    ["12 Ekim", "Hayriye Hanım kardeşine “Pazar sabahı müzeden uzman geliyor” der."],
    ["13 Ekim 22.40", "Cihan gizlice Van'a gelir, Göl Pansiyon'a yerleşir."],
    ["14 Ekim 16.10", "Pansiyondan alıcıya yazar: “Otel odamdayım, ok güneyden 11 derece batıya.”"],
    ["16.52", "Furkan, kırdığı cep saatini Yakup Usta'ya götürmek için evden çıkar."],
    ["17.00", "İhsan Bey saatleri kurmaya başlar."],
    ["17.17", "Cihan şemsiyesinin altında sokağa girer."],
    ["17.18", "Onuncu saat kurulur. Kapı çalar. 17.21'de olan olur; Meliha Hanım fişini keserken gürültüyü duyar."],
    ["17.24", "Şemsiye sokaktan geri döner."],
    ["17.36", "Cihan ablasına “İstanbul'dayım” derken Van'da akşam ezanı başlar. İstanbul'da akşama 56 dakika vardır."],
    ["18.12", "Furkan, Yakup Usta'nın yanından döner, amcasını bulur."],
    ["15 Ekim 10.00", "Ayşe Sümeyra ile Zehra Teyze evin kapısındadır."],
    ["12.30", "Cihan “Daha yeni geldim” diyerek eve girer."],
    ["18.35", "Haşim Bey beşinci kamaranın kapısını çalar. Üç saat tıkır tıkır çalışmaktadır; Cihan alıcıya göstermek için kurmuş."],
    ["16 Ekim 11.52", "Sis kalkar. Ayşe Sümeyra saate bakmadan vakti söyler."],
    ["17.00", "Furkan birinci saati kurar."]
  ]
};
