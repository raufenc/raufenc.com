/* İlmek İlmek Maarif — veri 3: bölümler, sınav soruları, sözlük, dünya karşılaştırması, örnek ders.
   Bu dosyadaki açıklamalar sitenin yorumudur; resmî tanımlar veri-1, veri-2 ve veri-ek dosyalarındadır. */
window.MV = window.MV || {};

MV.bolumler = [
  { id: "yaklasim", no: 1, ad: "Temel Yaklaşım", kisa: "Yaklaşım" },
  { id: "profil", no: 2, ad: "Öğrenci Profili", kisa: "Profil" },
  { id: "model", no: 3, ad: "Bütüncül Model", kisa: "Model" },
  { id: "kavramsal", no: 4, ad: "Kavramsal Beceriler", kisa: "Beceriler" },
  { id: "egilim", no: 5, ad: "Eğilimler", kisa: "Eğilimler" },
  { id: "alan", no: 6, ad: "Alan Becerileri", kisa: "Alanlar" },
  { id: "cikti", no: 7, ad: "Öğrenme Çıktısı ve İçerik", kisa: "Çıktı" },
  { id: "sdb", no: 8, ad: "Sosyal-Duygusal Öğrenme", kisa: "Sosyal-duygusal" },
  { id: "ede", no: 9, ad: "Erdem-Değer-Eylem", kisa: "Değerler" },
  { id: "ob", no: 10, ad: "Sistem Düşüncesi ve Okuryazarlık", kisa: "Okuryazarlık" },
  { id: "kanit", no: 11, ad: "Öğrenme Kanıtları", kisa: "Kanıtlar" },
  { id: "yasanti", no: 12, ad: "Öğrenme-Öğretme Yaşantıları", kisa: "Yaşantılar" },
  { id: "farkli", no: 13, ad: "Farklılaştırma", kisa: "Farklılaştırma" },
  { id: "okul", no: 14, ad: "Okul, Öğretmen ve Program Yapısı", kisa: "Okul" }
];

/* Her bölüm için üç soru: s soru, c seçenekler, d doğru seçeneğin sırası (0'dan), a açıklama */
MV.sorular = {
  yaklasim: [
    { s: "Model hangi dengeyi gözetenler arasında saymaz?", c: ["Madde-mana", "Akıl-duygu", "Hız-başarı", "Zaman-mekân"], d: 2, a: "Beş denge: madde-mana, akıl-duygu, nefis-vicdan, insan-toplum, zaman-mekân." },
    { s: "“Zevkiselim” neyi anlatır?", c: ["Doğru düşünen aklı", "Güzeli ayıran ince ölçüyü", "Hızlı karar vermeyi", "Çok bilgi sahibi olmayı"], d: 1, a: "Aklıselim doğru düşünmeyi, kalbiselim temiz duymayı, zevkiselim güzeli seçmeyi anlatır." },
    { s: "Ortak Metin'e göre eğitim, bir hak olmasının yanında nedir?", c: ["Bir ayrıcalık", "Bir ödev", "Bir yarış", "Bir hizmet satın alma"], d: 1, a: "Eğitim “temel bir hak” olarak görülür; eğitim alma ve öğrenme ise aynı zamanda “bir ödevdir”." }
  ],
  profil: [
    { s: "Değerlere bakışta öğrenci profiline temel olan kavram hangisidir?", c: ["Ontolojik bütünlük", "Epistemolojik bütünlük", "Zamansal bütünlük", "Aksiyolojik olgunluk"], d: 3, a: "İnsana bakışta ontolojik, bilgiye bakışta epistemolojik, sürece bakışta zamansal bütünlük; değerlere bakışta aksiyolojik olgunluk." },
    { s: "Öğrenci profilinde kaç özellik tanımlanır?", c: ["Dört", "Yedi", "On", "On iki"], d: 2, a: "Ahlaklı, bilge, cesaretli, estetik, iradeli, merhametli, sağlıklı, sorgulayıcı, üretken, vatansever." },
    { s: "“Türkçeye sahip çıkan” hangi özelliğin bileşenidir?", c: ["Bilge", "Vatansever", "Estetik", "Üretken"], d: 1, a: "Vatansever özelliğinin yedi bileşeninden biridir: “Türkçeye hâkimdir; güzel yazar, güzel konuşur ve dilini geliştirir.”" }
  ],
  model: [
    { s: "Modeldeki beceriler, değerler, okuryazarlıklar ve eğilimler neyin temelinde kavramsallaştırılmıştır?", c: ["Bir basamak", "Bir örgü", "Bir piramit", "Bir liste"], d: 1, a: "Metnin ifadesiyle: “anlam, ilişki, özellik ve işlevleri göz önünde bulundurularak bir örgü temelinde”." },
    { s: "Model, bilim ve teknoloji karşısında öğrenciden ne bekler?", c: ["Yalnız iyi bir kullanıcı olmasını", "Teknolojiden uzak durmasını", "Tüketicisi olduğu kadar üreticisi ve yöneticisi olmasını", "Yalnız kuramını bilmesini"], d: 2, a: "“Bilim ve teknolojinin yalnızca tüketicisi değil, aynı zamanda üreticisi ve yöneticisi olma.”" },
    { s: "Hangisi bütüncül modelin dokuz bileşeninden biri değildir?", c: ["Öğretmen Yansıtmaları", "Okul Temelli Planlama", "Sınav Sıralaması", "Program Dışı Etkinlikler"], d: 2, a: "Dokuz bileşen arasında sıralama yoktur; ölçme ve değerlendirme “öğrenme kanıtları” olarak yer alır." }
  ],
  kavramsal: [
    { s: "Temel beceriler ile bütünleşik beceriler arasında nasıl bir ilişki vardır?", c: ["Önce temel, sonra bütünleşik öğrenilir", "Aşamalılık ilişkisi yoktur", "Bütünleşik olan daha değerlidir", "Birbirinin yerine kullanılır"], d: 1, a: "“Temel ve bütünleşik beceriler arasında aşamalılık ilişkisi bulunmamaktadır.” İkisi birlikte üst düzey düşünmenin alt yapısını oluşturur." },
    { s: "Bilgi Toplama (KB2.6) becerisinde bilgiyi bulduktan sonraki adım hangisidir?", c: ["Paylaşmak", "Ezberlemek", "Doğrulamak", "Sunmak"], d: 2, a: "Dört adım: aracı belirle, bilgiyi bul, doğrula, kaydet." },
    { s: "Eleştirel Düşünme (KB3.3) hangi üç işlemin birleşimidir?", c: ["Okuma, yazma, sayma", "Sorgulama, akıl yürütme, yansıtma", "Gözlem, deney, rapor", "Tanım, örnek, tekrar"], d: 1, a: "“Karşılaşılan bilgilere ilişkin sorgulama, akıl yürütme ve yansıtma becerisini ifade eder.”" }
  ],
  egilim: [
    { s: "Eğilimler, beceriler açısından nasıl bir rol üstlenir?", c: ["Ölçücü", "Tetikleyici", "Sınırlayıcı", "Yedek"], d: 1, a: "Eğilimler “becerileri tetikleyici”, değerleri ise “besleyici” bir rol üstlenir." },
    { s: "“Oyunseverlik” hangi eğilim grubundadır?", c: ["Benlik eğilimleri", "Sosyal eğilimler", "Entelektüel eğilimler", "Hiçbiri"], d: 1, a: "Sosyal eğilimler: empati, sorumluluk, girişkenlik, güven, oyunseverlik." },
    { s: "Eleştirel düşünme bir beceridir. Onu çalıştırmaya hazır duran zihin hâline model ne ad verir?", c: ["Şüphecilik", "Eleştirel bakma", "İtiraz", "Yorumlama"], d: 1, a: "Eleştirel düşünme becerisi “becerilerin tetikleyicisi olan bir zihinsel örüntü olarak ele alındığında eleştirel bakma eğilimi olarak işlev görür.”" }
  ],
  alan: [
    { s: "Tetkik, tahkik, tefekkür ve tilavet hangi alanın becerileridir?", c: ["Türkçe", "Sosyal Bilimler", "Din Eğitimi ve Öğretimi", "Sanat"], d: 2, a: "Din eğitimi ve öğretimi alanının sekiz becerisi arasındadır." },
    { s: "Yabancı dilde “destekleyici beceriler” hangileridir?", c: ["Dinleme ve okuma", "Konuşma ve yazma", "Dil bilgisi, sözcük ve sesletim seçme-kullanma", "Çeviri ve ezber"], d: 2, a: "Alımlayıcı ve üretici becerilerin tamamlayıcısıdır." },
    { s: "Hangisi matematik alan becerilerinden biridir?", c: ["Matematiksel Temsil", "Hızlı İşlem", "Formül Ezberleme", "Test Çözme"], d: 0, a: "Beş beceri: muhakeme, problem çözme, temsil, veri ile çalışma ve veriye dayalı karar verme, araç ve teknoloji ile çalışma." }
  ],
  cikti: [
    { s: "Bir öğrenme çıktısı nasıl oluşur?", c: ["Konu başlığının yazılmasıyla", "Bilgi kümesinin bir beceriyle birleştirilmesiyle", "Sınav sorusundan geriye gidilerek", "Ders kitabındaki sıraya göre"], d: 1, a: "Öğrenme çıktıları, bilgi kümesinin ilişkili alan becerileri ya da kavramsal beceriler ile birleştirilmesi yoluyla oluşturulur." },
    { s: "“Alan uzmanlarının nasıl çalıştığını ve düşündüğünü anlamaya yardımcı olan bilgi kümesi” hangisidir?", c: ["Disipline özgü bilgi", "Disiplinler arası bilgi", "Epistemik bilgi", "İşlemsel bilgi"], d: 2, a: "Epistemik bilgi: bir tarihçi, bir kimyager nasıl bilir?" },
    { s: "Temel becerilerle oluşturulan öğrenme çıktılarına ne yazılmaz?", c: ["Konu", "Süreç bileşeni", "Sınıf düzeyi", "Kod"], d: 1, a: "“Temel beceriler ile oluşturulan öğrenme çıktılarına süreç bileşeni yazılmamalıdır.”" }
  ],
  sdb: [
    { s: "Ortak/Birleşik Beceriler (SDB3) nerede durur?", c: ["Benlik becerilerinin altında", "Benlik ile sosyal yaşam becerilerinin kesişiminde", "Sosyal yaşam becerilerinin üstünde", "Programın dışında"], d: 1, a: "Birey, becerilerin hem kişisel hem toplumsal yönünden beslenir." },
    { s: "“Kendine uyarlama” becerisinin öbür adı nedir?", c: ["Öz farkındalık", "Öz düzenleme", "Öz yansıtma", "Öz güven"], d: 2, a: "Kendini tanıma: öz farkındalık. Kendini düzenleme: öz düzenleme. Kendine uyarlama: öz yansıtma." },
    { s: "“Sorumlu karar verme” hangi gruptadır?", c: ["Benlik becerileri", "Sosyal yaşam becerileri", "Ortak/birleşik beceriler", "Kavramsal beceriler"], d: 2, a: "Uyum, esneklik ve sorumlu karar verme: ortak/birleşik beceriler." }
  ],
  ede: [
    { s: "Çatı değerler hangileridir?", c: ["Sevgi, sabır, temizlik", "Saygı, sorumluluk, adalet", "Dürüstlük, dostluk, özgürlük", "Merhamet, estetik, tasarruf"], d: 1, a: "Çatı değerler, diğer bütün değerlerle yoğun kesişim noktaları olan değer yapılarıdır." },
    { s: "Çerçevenin yönü hangisidir?", c: ["Erdemden eyleme", "Eylemlerden değerlere, değerlerden erdemli insana", "Bilgiden sınava", "Kuraldan cezaya"], d: 1, a: "Hedef: “Huzurlu Aile ve Toplum” ile “Yaşanabilir Çevrede Huzurlu İnsan”." },
    { s: "“Mahremiyet” değeri hangi alanda yer alır?", c: ["İnsan (kişisel hayat)", "Aile ve sosyal çevre", "Fiziksel çevre", "Çatı değerler"], d: 0, a: "İnsan alanı: tasarruf, sabır, mahremiyet, mütevazılık, sağlıklı yaşam, çalışkanlık." }
  ],
  ob: [
    { s: "Okuryazarlıkların üç düzeyi hangi sırayla ilerler?", c: ["Bilgi, kavrama, uygulama", "Farkındalık, işlevsellik, eylemsellik", "Giriş, gelişme, sonuç", "Temel, orta, ileri"], d: 1, a: "Farkında ol, ilişkiyi gör, eyleme geç." },
    { s: "Modelde kaç okuryazarlık türü yer alır?", c: ["Beş", "Yedi", "Dokuz", "On iki"], d: 2, a: "Bilgi, dijital, finansal, görsel, kültür, vatandaşlık, veri, sürdürülebilirlik, sanat." },
    { s: "Okuryazarlık becerileri öğrenme çıktılarında nasıl ele alınır?", c: ["Ayrı bir ders olarak", "Vurgulanmayan örtük bir yapıda", "Yalnız sınavlarda", "Hiç yer almaz"], d: 1, a: "Sınıf içi ve dışı etkinliklere “nüfuz ettirilerek” kazandırılır." }
  ],
  kanit: [
    { s: "Model hangi ölçme ve değerlendirme anlayışını benimser?", c: ["Yıl sonu tek sınav", "Sürekli, geliştirici (biçimlendirici)", "Yalnız çoktan seçmeli", "Yalnız sözlü"], d: 1, a: "“Öğrenmeleri iyileştirmek için sürekli, geliştirici (biçimlendirici) ölçme ve değerlendirme kullanılmış”tır." },
    { s: "Her ünite, tema ya da öğrenme alanında en az bir tane ne verilir?", c: ["Test", "Performans görevi", "Ezber ödevi", "Kitap özeti"], d: 1, a: "Performans görevleri gerçek hayatla ilişkili, bilginin transferine imkân sağlayan görevlerdir." },
    { s: "Öğretmen öğrencinin neyindeki gelişimi sistematik olarak izler?", c: ["Defter düzenini", "Becerinin süreç bileşenlerini", "Devam durumunu", "Sınav süresini"], d: 1, a: "Böylece geri bildirim, öğrencinin takıldığı adıma verilir." }
  ],
  yasanti: [
    { s: "“Mevcut bilgi ve beceriler ile edinilecek bilgi ve beceriler arasında bağlantı oluşturma süreci” hangisidir?", c: ["Temel kabuller", "Ön değerlendirme", "Köprü kurma", "Farklılaştırma"], d: 2, a: "Köprü kurma ayrıca öğrenilenin günlük hayatla ilişkilendirilmesidir." },
    { s: "Hangisi modelin beş temel öğrenme yaklaşımından biri değildir?", c: ["Yaşantı temelli öğrenme", "Sorgulamaya dayalı öğrenme", "Ezbere dayalı öğrenme", "İş birlikli öğrenme"], d: 2, a: "Beş yaklaşım: yaşantı temelli, bağlam temelli, proje temelli, sorgulamaya dayalı, iş birlikli." },
    { s: "“Temel kabuller” neyi ifade eder?", c: ["Okul kurallarını", "Öğrencinin ihtiyaç duyacağı ön öğrenmeleri", "Sınav ölçütlerini", "Öğretmenin görüşlerini"], d: 1, a: "Önceki öğrenme-öğretme süreçlerinden getirildiği kabul edilen bilgi ve becerilerdir." }
  ],
  farkli: [
    { s: "Farklılaştırmanın iki kolu hangisidir?", c: ["Hızlandırma ve yavaşlatma", "Zenginleştirme ve destekleme", "Ödül ve ceza", "Sınıf atlama ve tekrar"], d: 1, a: "İleri düzeydeki öğrenciye zenginleştirme; daha fazla zaman ve tekrara ihtiyacı olana destekleme." },
    { s: "Zenginleştirme ve destekleme hangi dört boyutta düzenlenir?", c: ["Dil, matematik, fen, sanat", "İçerik, süreç, ürün, öğrenme ortamı", "Okuma, yazma, dinleme, konuşma", "Bilgi, beceri, eğilim, değer"], d: 1, a: "Dünyadaki farklılaştırılmış öğretim alanyazınıyla aynı dört boyut." },
    { s: "Model farklılaştırmayı nasıl tarif eder?", c: ["Yarıştıran ve ayrıştıran", "Yarıştıran ve ayrıştıran değil, bireysel farklılıklara duyarlı", "Yalnız üstün yeteneklilere dönük", "Seçmeli ve isteğe bağlı"], d: 1, a: "“Yarıştıran ve ayrıştıran değil, bireysel farklılıklara duyarlı, nitelikli bir çeşitliliğin sağlanması.”" }
  ],
  okul: [
    { s: "Okul temelli planlama kapsamındaki çalışmaları kim kararlaştırır?", c: ["Bakanlık", "Zümre öğretmenler kurulu", "Okul aile birliği", "Ders kitabı yazarları"], d: 1, a: "Araştırma ve gözlem, sosyal etkinlikler, proje çalışmaları, yerel çalışmalar, okuma etkinlikleri gibi çalışmalara ayrılan süredir." },
    { s: "Daha esnek program yapısında hangisi yer almaz?", c: ["Öğrenme çıktıları", "İçerik çerçevesi", "Öğrenme kanıtları", "Eğilimler"], d: 2, a: "Esnek yapıda disiplinler arası ilişkiler, öğrenme kanıtları, öğrenme-öğretme yaşantıları ve farklılaştırma bölümleri bulunmaz; öğretmene bırakılır." },
    { s: "Öğretmen yansıtmalarının temel amacı nedir?", c: ["Öğretmeni denetlemek", "Öğretmen ve öğretimin gelişimini desteklemek", "Öğrenciyi sıralamak", "Evrak üretmek"], d: 1, a: "Öğretmen hem kendisinin hem programın güçlü ve iyileştirilmesi gereken yönlerini değerlendirir." }
  ]
};

/* Sözlük: elle yazılan çekirdek terimler. Beceri, eğilim, değer ve okuryazarlık adları veri dosyalarından otomatik eklenir. */
MV.sozluk = [
  ["Maarif", "education · (lit.) “knowledges”", "Arapça “ma‘rifet”in çoğulu: bilgiler, bilişler. Aynı kökten “irfan” ve “ârif” gelir. Osmanlı'da eğitim işlerine bakan kurumun adıydı (Maârif-i Umûmiyye Nezâreti, 1857). Kelime, bilgiyi olgunlukla birlikte düşünür.", "giris"],
  ["Türkiye Yüzyılı Maarif Modeli", "Türkiye Century Maarif Model", "Eğitim sisteminin amaçladığı “yetkin ve erdemli insan”a ulaştırmak amacıyla tüm bileşenlerin sistematik bir bütünlük içinde bir araya getirildiği eğitim modeli.", "model"],
  ["Ortak Metin", "Common text / curriculum framework document", "Bütün öğretim programlarının dayandığı çerçeve metin. Ders kitabından ölçmeye, rehberlikten öğretmen eğitimine kadar “başvuru metni” niteliğindedir.", "giris"],
  ["Yetkin ve erdemli insan", "competent and virtuous person", "Modelin nihai hedefi. Yetkinlik bilgi ve beceriye, erdem ruhsal olgunluğa bakar; ikisi birbirini tamamlar.", "profil"],
  ["Yetkinlik", "competence", "Belli bir alanda gerekli olan bilgi ve becerilere sahip olma.", "profil"],
  ["Erdem", "virtue", "Ruhsal olgunluk; ahlaken övülen meziyetler. Çerçevede kişiliğin güçlü yanlarını ifade eder.", "ede"],
  ["Aklıselim", "sound reason", "Doğru düşünen, sağlıklı hüküm veren akıl.", "yaklasim"],
  ["Kalbiselim", "sound heart", "Temiz duyan, vicdanı diri kalp.", "yaklasim"],
  ["Zevkiselim", "sound taste", "Güzeli ayıran ince estetik ölçü.", "yaklasim"],
  ["Bütüncül eğitim yaklaşımı", "holistic education", "İnsanın zihinsel, sosyal, duygusal, fiziksel ve ahlaki bakımdan çok yönlü gelişimini birlikte ele alan yaklaşım. Modelin kuramsal temeli.", "model"],
  ["Öğrenci profili", "learner profile", "Eğitim sonunda ulaşılmak istenen insanın tarifi: dört temel kavram ve on özellik.", "profil"],
  ["Ontolojik bütünlük", "ontological wholeness", "İnsana bakış: ruh ve beden bütünlüğü.", "profil"],
  ["Epistemolojik bütünlük", "epistemological wholeness", "Bilgiye bakış: bilgi ve bilgelik.", "profil"],
  ["Zamansal bütünlük", "temporal wholeness", "Eğitim sürecine bakış: geçmişten geleceğe eğitim.", "profil"],
  ["Aksiyolojik olgunluk", "axiological maturity", "Değerlere bakış: ahlaki bilinç ve estetik bakış açısı. Erdem-Değer-Eylem Çerçevesi'nin temeli.", "profil"],
  ["Beceri", "skill", "Bilgiyi işe koşarak bir işi yapabilme. Modelde her beceri, adım adım izlenebilen süreç bileşenleriyle tarif edilir.", "kavramsal"],
  ["Kavramsal beceriler", "conceptual (cognitive) skills", "Temel, bütünleşik ve üst düzey düşünme becerilerinden oluşan, bütün derslerde ortak olan düşünme becerileri kümesi.", "kavramsal"],
  ["Temel beceriler (KB1)", "basic skills", "Karmaşık bir süreç gerektirmeden edinilen, gözlenebilen eylemler: saymak, okumak, yazmak, ölçmek…", "kavramsal"],
  ["Bütünleşik beceriler (KB2)", "integrated skills", "Bilgiyi yapılandırırken süreç gerektiren yirmi beceri: gözlemleme, sorgulama, çıkarım yapma…", "kavramsal"],
  ["Üst düzey düşünme becerileri (KB3)", "higher-order thinking skills (HOTS)", "Bütünleşik becerilerden en az ikisini içeren, çok boyutlu zihinsel süreç gerektiren beceriler: karar verme, problem çözme, eleştirel düşünme.", "kavramsal"],
  ["Süreç bileşeni", "process component", "Bir becerinin gerçekleşmesi için yaşanması gereken adımlardan her biri. Hem öğretime hem ölçmeye yol gösterir.", "kavramsal"],
  ["Fiziksel beceriler", "physical / psychomotor skills", "Kol, bacak, gövde ve kas gruplarının doğru ve tutarlı hareketleri. Modelde zihinsel, sosyal ve duygusal boyutlarla birlikte ele alınır.", "egilim"],
  ["Eğilim", "disposition", "Becerinin niyet, duyarlılık, isteklilik ve değerlendirme ögeleri doğrultusunda gerektiğinde nasıl kullanıldığıyla ilgili zihinsel örüntü. Beceriyi tetikler.", "egilim"],
  ["Alan becerileri", "domain-specific skills", "Disipline özgü şekilde yapılandırılan beceriler. On alanda tanımlanır.", "alan"],
  ["Öğrenme çıktısı", "learning outcome", "Öğrencinin bir sürecin sonunda neyi bilmesi, anlaması ve yapabilmesinin beklendiğini açıklayan ifade. Bilgi kümesi ile becerinin birleşmesinden doğar.", "cikti"],
  ["İçerik çerçevesi", "content framework", "Öğrenme sürecinde ele alınan bilgi kümesi. “Öğrenci ne bilmeli?” sorusunun cevabı.", "cikti"],
  ["Bilgi kümesi", "body of knowledge", "Bir ünitede ele alınan, birbiriyle ilişkili bilgilerin bütünü. Dört türü vardır.", "cikti"],
  ["Ünite / tema / öğrenme alanı", "unit / theme / learning area", "Öğrenmenin anlamlı bir bağlamda ele alınması için dersin özelliğine göre belirlenen bölümler.", "cikti"],
  ["Disiplinler arası ilişkiler", "interdisciplinary connections", "Birbirleriyle bağlantılı farklı disiplinlere ait bilgi ve becerilerin anlamlı bir bütünlük içinde ilişkilendirilmesi.", "cikti"],
  ["Disiplinler üstü / disiplinler ötesi", "transdisciplinary", "Ders sınırlarını aşan, gerçek bir mesele etrafında kurulan öğrenme. Model gerektiğinde bu yaklaşımlardan da yararlanır.", "yaklasim"],
  ["Beceriler arası ilişkiler", "connections across skills", "Öğrenme çıktısında doğrudan yer almayan, ama öğrenme-öğretme yaşantılarında onunla ilişkilendirilerek kullanılan kavramsal beceriler.", "cikti"],
  ["Programlar arası bileşenler", "cross-curricular components", "Bütün derslere işlenen üç bileşen: sosyal-duygusal öğrenme becerileri, değerler, okuryazarlık becerileri.", "sdb"],
  ["Sosyal-duygusal öğrenme", "social and emotional learning (SEL)", "Duyguları yönetmek, empati yapmak, destekleyici ilişkiler kurmak ve sağlıklı bir benlik geliştirmek için gerekli bilgi, beceri ve eğilimler bütünü.", "sdb"],
  ["Erdem-Değer-Eylem Çerçevesi", "Virtue–Value–Action Framework", "Kişiyi erdemlere ulaştıran ve eylemleri aracılığıyla gözlemlenebilen değerlerin çerçevesi.", "ede"],
  ["Çatı değerler", "overarching values", "Saygı, sorumluluk, adalet. Diğer bütün değerlerle yoğun kesişim noktaları vardır.", "ede"],
  ["Sistem düşüncesi", "systems thinking", "Parçaları, aralarındaki ilişkileri ve bütünün amacını birlikte görebilme.", "ob"],
  ["Sistem okuryazarlığı", "systems literacy", "Dokuz okuryazarlığın üzerine kurulduğu çatı: sistemin farkında olma, parçalarını bilme, ilişkilerini belirleme, amacını anlama.", "ob"],
  ["Okuryazarlık becerileri", "literacies", "Yeni durumlara uyum sağlamayı, değişimi fark etmeyi ve gelişen teknolojik yenilikleri günlük hayatta uygulamayı sağlayan beceriler.", "ob"],
  ["Farkındalık · İşlevsellik · Eylemsellik", "awareness · functionality · action", "Her okuryazarlığın üç düzeyi: tanı, ilişkiyi gör, eyleme geç.", "ob"],
  ["Öğrenme kanıtları", "evidence of learning", "Öğrenme çıktılarının değerlendirilmesi ile uygun ölçme ve değerlendirme araçları.", "kanit"],
  ["Geliştirici (biçimlendirici) değerlendirme", "formative assessment", "Öğrenme sürerken yapılan, amacı not vermek değil öğrenmeyi iyileştirmek olan değerlendirme.", "kanit"],
  ["Performans görevi", "performance task", "Öğrencinin becerisini gerçek hayatla ilişkili bir işte gösterdiği görev. Her ünitede en az bir tane.", "kanit"],
  ["Öğrenme-öğretme yaşantıları", "teaching and learning experiences", "Öğrenme çıktıları, eğilimler, programlar arası bileşenler ve öğrenme kanıtları arasında kurulan anlamlı ilişkilere dayanan süreç.", "yasanti"],
  ["Temel kabuller", "prerequisite knowledge", "Önceki öğrenme-öğretme süreçlerinden getirildiği kabul edilen bilgi ve beceriler.", "yasanti"],
  ["Ön değerlendirme süreci", "pre-assessment", "Temel kabullerin değerlendirilmesi ile öğrenme sürecindeki ilgi ve ihtiyaçların belirlenmesi.", "yasanti"],
  ["Köprü kurma", "bridging", "Mevcut bilgi ve beceriler ile edinilecek olanlar arasında, ayrıca günlük hayat deneyimleriyle bağ kurma.", "yasanti"],
  ["Öğrenme ortamı", "learning environment", "Öğrenmenin gerçekleştiği fiziksel, sosyal ve dijital ortamların bütünü.", "yasanti"],
  ["Farklılaştırma", "differentiation", "Öğrenme profilleri bakımından farklılık gösteren öğrencilere yönelik zenginleştirme ve destekleme yaşantıları.", "farkli"],
  ["Zenginleştirme", "enrichment", "Akranlarından daha ileri düzeydeki öğrencilere genişletilmiş ve derinlemesine öğrenme fırsatları.", "farkli"],
  ["Destekleme", "support / scaffolding", "Daha fazla zaman ve tekrara ihtiyaç duyan öğrencilere ortam, içerik, süreç ve ürün bağlamında uyarlanmış yaşantılar.", "farkli"],
  ["Öğrenme profili", "learning profile", "Öğrencinin nasıl öğrendiğine dair özelliklerinin bütünü.", "farkli"],
  ["Okul temelli planlama", "school-based planning", "Zümre öğretmenler kurulunun kararlaştırdığı çalışmalara ayrılan süre. Öğretmene programı uyarlama imkânı tanır.", "okul"],
  ["Program dışı etkinlikler", "extracurricular activities", "Sosyal, kültürel, sanatsal, sportif, bilimsel etkinlikler. Çok yönlü gelişimi destekler.", "okul"],
  ["Sosyal sorumluluk programı", "service learning / community service", "Öğrencinin topluma hizmet ederek öğrendiği program dışı etkinlik programı.", "okul"],
  ["Öğretmen yansıtmaları", "teacher reflections", "Öğretmenin ve programın güçlü ve iyileştirilmesi gereken yönlerinin öğretmenlerin kendileri tarafından değerlendirilmesi.", "okul"],
  ["Süreç detaylı öğretim programı", "process-detailed curriculum", "Öğrenme çıktısından ölçmeye tüm sürece rehberlik eden program yapısı. Tutarlılığın ve uygulama birliğinin kritik olduğu derslerde kullanılır.", "okul"],
  ["Sarmal yapı", "spiral curriculum", "Aynı bileşenin okul öncesinden ortaöğretimin sonuna kadar her kademede derinleşerek yeniden ele alınması.", "ob"],
  ["Türkiye Yeterlilikler Çerçevesi", "Turkish Qualifications Framework (TQF)", "Ülkedeki bütün yeterlilikleri sekiz seviyede tanımlayan ulusal çerçeve. Avrupa Yeterlilikler Çerçevesi (EQF) ile uyumludur.", "yaklasim"]
];

/* Dünya karşılaştırması: [Maarif Modeli'nde, İngilizcesi, Dünyadaki akrabası, Bize özgü olan] */
MV.dunyaTablo = [
  ["Bilgi, beceri, eğilim, değer", "knowledge, skills, attitudes and values", "OECD Öğrenme Pusulası 2030 aynı dört ögeyi sayar.", "“Tutum” yerine “eğilim” denir ve eğilim, beceriyi tetikleyen ayrı bir bileşen olarak kodlanır (E1, E2, E3)."],
  ["Yetkin ve erdemli insan", "competent and virtuous person", "Singapur “Desired Outcomes of Education”, İskoçya “four capacities”, ABD'de “Portrait of a Graduate”.", "Yetkinliğin yanına “erdem” konur; profil ontolojik, epistemolojik, zamansal bütünlük ve aksiyolojik olgunluk üzerine kurulur."],
  ["Öğrenci profili (10 özellik)", "learner profile", "Uluslararası Bakalorya (IB) Learner Profile da on özellik sayar: inquirers, knowledgeable, thinkers, communicators, principled, open-minded, caring, risk-takers, balanced, reflective.", "Bilge, merhametli, iradeli, estetik, vatansever gibi özellikler kendi medeniyet dilimizden gelir; her özelliğin alt bileşenleri tanımlıdır."],
  ["Aklıselim, kalbiselim, zevkiselim", "sound reason, sound heart, sound taste", "Pestalozzi'nin “baş, kalp, el” üçlüsü; klasik felsefedeki “doğru, iyi, güzel”.", "Üçü de “selim” sıfatıyla birleşir: mesele aklın, kalbin, zevkin varlığı değil, sağlam olmasıdır."],
  ["Kavramsal beceriler ve süreç bileşenleri", "thinking skills · process components", "Bloom taksonomisi, Marzano'nun düşünme boyutları, bilimsel süreç becerileri, Harvard “Visible Thinking”.", "Her beceri, sırası belli adımlara bölünür ve kodlanır; öğretim de ölçme de aynı adımlara bakar. Temel ile bütünleşik beceri arasında basamak ilişkisi kurulmaz."],
  ["Üst düzey düşünme becerileri", "higher-order thinking skills", "HOTS; 21. yüzyıl becerilerinde “critical thinking, problem solving”.", "Üst düzey beceri ayrı bir yetenek değil, bütünleşik becerilerin birleşimi olarak gösterilir."],
  ["Eğilimler", "dispositions", "Facione'nin eleştirel düşünme eğilimleri, Perkins ve Ritchhart'ın “thinking dispositions”, Costa ve Kallick'in “Habits of Mind”.", "Yirmi bir eğilim üç grupta kodlanır ve her ünitenin künyesine yazılır. “Seçicilik” ve “oyunseverlik” gibi eğilimler modele özgüdür."],
  ["Alan becerileri", "disciplinary practices", "NCTM süreç standartları, NGSS uygulamaları, tarihsel düşünme becerileri, CEFR.", "On alan aynı dille yazılır; din eğitiminde tetkik, tahkik, tefekkür gibi kendi ilim geleneğimizin kavramları beceri olarak modellenir."],
  ["Dört bilgi türü", "disciplinary, interdisciplinary, epistemic, procedural knowledge", "OECD Öğrenme Pusulası 2030'daki dört bilgi türü ile bire bir örtüşür.", "İçerik, “bilgi kataloğu” olarak değil “sağlam, güvenilir, dayanıklı ve geçerli bilgi” olarak tarif edilir."],
  ["Öğrenme çıktısı", "learning outcome", "Avrupa Yeterlilikler Çerçevesi ve Bologna süreci: “knows, understands and is able to do”.", "Çıktı, beceri ile bilgi kümesinin birleşmesinden yazılır ve becerinin bütün süreç bileşenlerini taşır."],
  ["Sosyal-duygusal öğrenme becerileri", "social and emotional learning (SEL)", "CASEL'in beş yetkinliği; OECD Sosyal ve Duygusal Beceriler Araştırması.", "Benlik ile sosyal yaşamın kesişimine “ortak/birleşik beceriler” konur: uyum, esneklik, sorumlu karar verme."],
  ["Erdem-Değer-Eylem Çerçevesi", "virtue–value–action", "Karakter eğitimi (Lickona, Jubilee Centre), Singapur CCE, Japonya'da ahlak dersi, VIA karakter güçleri.", "Değer ayrı bir ders değildir; her ünitenin dokusuna işlenir. Üç çatı değer, üç alan ve eylem göstergeleri vardır. Hedef “huzurlu insan, huzurlu aile ve toplum, yaşanabilir çevre”dir."],
  ["Sistem düşüncesi ve okuryazarlıklar", "systems thinking · literacies", "Meadows ve Senge'nin sistem düşüncesi; DigComp, PISA finansal okuryazarlık, UNESCO medya ve bilgi okuryazarlığı, GreenComp.", "Dokuz okuryazarlık tek tek değil, sistem okuryazarlığı çatısı altında ve üç düzeyde (farkındalık, işlevsellik, eylemsellik) kurulur."],
  ["Öğrenme kanıtları", "evidence of learning · formative assessment", "Wiggins ve McTighe'nin “Understanding by Design”ı; Black ve Wiliam'ın biçimlendirici değerlendirme çalışmaları.", "Ölçmenin adı bile değişir: “sınav” değil “kanıt”. Kanıt, becerinin süreç bileşenlerine göre toplanır."],
  ["Temel kabuller, köprü kurma", "prerequisites · bridging", "Ausubel'in ön düzenleyicileri, Vygotsky'nin yakınsak gelişim alanı, Gagné'nin öğretim olayları.", "Her ünitede dört adım yazılıdır: temel kabuller, ön değerlendirme, köprü kurma, uygulamalar."],
  ["Farklılaştırma", "differentiated instruction", "Tomlinson'ın içerik, süreç, ürün, ortam boyutları; Maker modeli; CAST Evrensel Öğrenme Tasarımı.", "Zenginleştirme ve destekleme her ünitede ayrı ayrı yazılır. Tarifi nettir: “yarıştıran ve ayrıştıran değil”."],
  ["Okul temelli planlama", "school-based curriculum development", "Finlandiya'da yerel program, Hong Kong ve Yeni Zelanda'da okul temelli program geliştirme.", "Ulusal programın içinde, süre tablosunda yeri ayrılmış, zümreye bırakılmış bir esneklik payı."],
  ["Öğretmen yansıtmaları", "reflective practice", "Schön'ün “yansıtıcı uygulayıcı”sı; Japonya'daki ders araştırması (lesson study).", "Yansıtma, programın bir bölümü olarak her ünitenin sonuna yazılır: program öğretmenden öğrenmek ister."]
];

/* Bir Ders, Bütün Model: temsilî örnek. iplik: bilgi | beceri | egilim | deger | hepsi */
MV.ornekDers = {
  baslik: "Okulumuzda Su Nereye Gidiyor?",
  uyari: "Bu örnek, modelin bileşenlerinin bir derste nasıl buluştuğunu göstermek için bu site tarafından kurgulanmıştır. Resmî bir öğrenme çıktısı ya da ders planı değildir.",
  adimlar: [
    { bilesen: "Öğrenme çıktısı", iplik: "beceri", kisa: "Ne yapabilecek?",
      metin: "Okuldaki su tüketimini sorgulayabilme",
      liste: ["a) Merak ettiği konuyu tanımlar.", "b) Konu hakkında sorular sorar.", "c) Konu hakkında bilgi toplar.", "d) Topladığı bilgilerin doğruluğunu değerlendirir.", "e) Topladığı bilgiler üzerinden çıkarım yapar."],
      not: "Beceri: KB2.8 Sorgulama. Beş süreç bileşeninin beşi de çıktıda durur; eksiltme, ekleme yok." },
    { bilesen: "İçerik çerçevesi", iplik: "bilgi", kisa: "Ne bilecek?",
      metin: "Su kaynakları, tüketim, ölçme birimleri, tasarruf yolları",
      liste: ["Disipline özgü: suyun kullanım alanları, litre ve metreküp", "Disiplinler arası: veri tablosu ve grafik (matematik)", "Epistemik: bir araştırmacı verisinden nasıl emin olur?", "İşlemsel: sayaç nasıl okunur?"],
      not: "Bilgi amaç değil zemin: beceri bu bilginin üzerinde yürür." },
    { bilesen: "Eğilimler", iplik: "egilim", kisa: "Onu ne harekete geçirecek?",
      metin: "Merak, gerçeği arama, sistematiklik",
      liste: ["E1.1 Merak: “Bu kadar su nereye gidiyor?”", "E3.4 Gerçeği Arama: tahminle yetinmeyip ölçmek", "E3.7 Sistematiklik: her gün aynı saatte kayıt almak"],
      not: "Beceri motor ise eğilim kontak anahtarıdır." },
    { bilesen: "Programlar arası bileşenler", iplik: "deger", kisa: "Hangi insanı büyütecek?",
      metin: "İş birliği, tasarruf ve sorumluluk, veri ve sürdürülebilirlik okuryazarlığı",
      liste: ["SDB2.2 İş Birliği: ölçüm ekipleri", "D17 Tasarruf ve D16 Sorumluluk: israftan kaçınmak", "OB7 Veri Okuryazarlığı: veriyi görselleştirmek", "OB8 Sürdürülebilirlik Okuryazarlığı: çözümü eyleme dönüştürmek"],
      not: "Değer ayrıca anlatılmaz; işin içinde yaşanır." },
    { bilesen: "Öğrenme kanıtları", iplik: "beceri", kisa: "Öğrendiğini nereden bileceğiz?",
      metin: "Performans görevi: Okulumuzun Su Karnesi",
      liste: ["Gözlem formu: beş süreç bileşeni için ayrı satır", "Ürün: bir haftalık veri tablosu ve grafik", "Öz değerlendirme: “En çok hangi adımda zorlandım?”", "Akran değerlendirmesi: öbür ekibin çıkarımı verisine dayanıyor mu?"],
      not: "Kanıt sürecin içinden toplanır; geri bildirim takılınan adıma verilir." },
    { bilesen: "Öğrenme-öğretme yaşantıları", iplik: "hepsi", kisa: "Derste ne yaşanacak?",
      metin: "Temel kabuller, ön değerlendirme, köprü kurma, uygulama",
      liste: ["Temel kabuller: litreyi ve tablo okumayı biliyor.", "Ön değerlendirme: “Dün kaç kez musluk açtınız?”", "Köprü kurma: evdeki su faturası sınıfa gelir.", "Uygulama: sayaç okunur, bir hafta kayıt tutulur, grafik çizilir, çıkarım yapılır."],
      not: "Yaklaşım: sorgulamaya dayalı ve bağlam temelli öğrenme." },
    { bilesen: "Farklılaştırma", iplik: "hepsi", kisa: "Herkes aynı yoldan mı?",
      metin: "Zenginleştirme ve destekleme",
      liste: ["Zenginleştirme: ilçe ortalamasıyla karşılaştır; okul idaresine öneri mektubu yaz (gerçek alıcı kitle).", "Destekleme: hazır tablo şablonu, adım adım kontrol listesi, akran eşleşmesi."],
      not: "Hedef aynı; yol, süre ve destek farklı." },
    { bilesen: "Öğretmen yansıtmaları", iplik: "hepsi", kisa: "Ben ne öğrendim?",
      metin: "Ders bitti, öğretmenin defteri açık",
      liste: ["“Doğrulama adımında zorlandılar; sayacı bir kez okuyup geçtiler.”", "“Gelecek sefer iki ayrı ekibe aynı sayacı okutup sonuçları karşılaştıracağım.”"],
      not: "Program, öğretmenin bu notundan öğrenerek iyileşir." }
  ]
};
