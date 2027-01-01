/* İlmek İlmek Maarif — veri 1: temel yaklaşım, öğrenci profili, model, kavramsal beceriler
   "tanim", "sb", "alt" alanları Ortak Metin'den (2025) aynen alınmıştır.
   "gunluk", "yorum", "dunya", "ozgun" alanları bu sitenin açıklamasıdır. */
window.MV = window.MV || {};

MV.dengeler = [
  { a: "Madde", b: "Mana", en: "matter · meaning",
    yorum: "Laboratuvar da lâzım, gönül de. Yalnız maddeyi bilen hesap yapar; manayı da bilen o hesabı nereye harcayacağını bilir." },
  { a: "Akıl", b: "Duygu", en: "reason · emotion",
    yorum: "Akıl yolu gösterir, duygu yola çıkarır. Biri eksik kalınca ya soğuk bir bilgi ya da yönsüz bir heyecan kalır elde." },
  { a: "Nefis", b: "Vicdan", en: "self · conscience",
    yorum: "İstek ile iç muhasebe. Eğitim, isteği yok saymaz; onu vicdanın terazisine koymayı öğretir." },
  { a: "İnsan", b: "Toplum", en: "individual · society",
    yorum: "Kendi potansiyelini gerçekleştiren kişi ile birlikte yaşamayı bilen kişi aynı kişidir. Ne ferdi ezen kalabalık ne de kalabalığı unutan fert." },
  { a: "Zaman", b: "Mekân", en: "time · place",
    yorum: "Nereden geldiğini bilen, nerede durduğunu da bilir. Bir ayak geçmişte, diğeri geleceğe açılan kapıda." }
];

MV.selimler = [
  { ad: "Aklıselim", en: "sound reason", ne: "Doğru düşünen akıl", aciklama: "Bilgiyi tartan, delile bakan, sağlıklı hüküm veren zihin. Modelde kavramsal beceriler ve entelektüel eğilimler bu damarı besler." },
  { ad: "Kalbiselim", en: "sound heart", ne: "Temiz duyan kalp", aciklama: "Merhameti, vicdanı, samimiyeti diri tutan iç dünya. Erdem-Değer-Eylem Çerçevesi ile sosyal-duygusal öğrenme becerileri bu damarı besler." },
  { ad: "Zevkiselim", en: "sound taste", ne: "İnce seçen zevk", aciklama: "Güzeli çirkinden, zarifi kabadan ayıran estetik ölçü. Profildeki “Estetik” özelliği, estetik değeri ve sanat okuryazarlığı bu damarı besler." }
];

MV.butunlukler = [
  { kod: "ontolojik", ad: "Ontolojik Bütünlük", alt: "Ruh ve Beden Bütünlüğü", en: "Ontological wholeness · whole person (body & soul)",
    soru: "İnsan nedir?",
    ozet: "Öğrenci yalnız bir zihin değildir. Beden insanın fizyolojik yapısını; ruh ise benliği meydana getiren entelektüel, ahlaki ve duygusal yetilerin tümünü ifade eder.",
    metin: "İnsanın ontolojik bütünlüğünü esas alan Türkiye Yüzyılı Maarif Modeli, öğrencinin bireysel gelişimini ruh ve beden boyutlarını içeren bütüncül bir bakış açısına dayanır.",
    anahtar: "Bütünlüğün korunmasında kişinin kendi kendini yönetme becerisine sahip olması temel koşuldur. Bu da akıl ve vicdanın birlikte hareket etmesiyle mümkündür.",
    dunya: "“Whole child / whole person” yaklaşımı (ASCD), OECD'nin “well-being” hedefi." },
  { kod: "epistemolojik", ad: "Epistemolojik Bütünlük", alt: "Bilgi ve Bilgelik", en: "Epistemological wholeness · knowledge & wisdom",
    soru: "Bilgi ne işe yarar?",
    ozet: "Öğrencinin nasıl düşündüğü, bilgiye nasıl eriştiği, bilgiyi nasıl öğrendiği ile ilgilenir. Hedef bilgiyi toplamak değil; onu sorun çözmek, ahlaki karar almak ve karmaşık durumları anlamlandırmak için kullanabilmektir.",
    metin: "Bilgi ve erdemin bir araya gelmesiyle gerçekleşen olgunluk ile insanın öz varlığını tanımasıyla oluşan ve çok yönlü bir bakış açısını ifade eden bilgelik, epistemolojik bütünlüğün diğer bir yönünü teşkil eder.",
    anahtar: "Bilgi → kullanılabilen bilgi → bilgelik. Bilge olan, bildiğini hayatın her alanında yerinde kullanandır.",
    dunya: "OECD Öğrenme Pusulası'nda “epistemic knowledge”; “knowledge vs. wisdom” ayrımı." },
  { kod: "zamansal", ad: "Zamansal Bütünlük", alt: "Geçmişten Geleceğe Eğitim", en: "Temporal wholeness · education from past to future",
    soru: "Eğitim ne zaman başlar, ne zaman biter?",
    ozet: "Eğitim hayatın her aşamasında sürer ve öğrencinin kendi geçmişiyle sınırlı değildir. Öğrenci, içinde büyüdüğü toplumla ortak bir geçmişe sahiptir; o toplumun tarihî tecrübesi de eğitimin parçasıdır.",
    metin: "Bu tecrübeyi sürece dâhil etmek; milletçe sahip olunan ortak bilinç, kültür ve değerlerin öğrenciye kazandırılmasıyla mümkündür.",
    anahtar: "“Köklerden Geleceğe” sloganının felsefi karşılığı budur: kök olmadan dal, dal olmadan meyve olmaz.",
    dunya: "Hayat boyu öğrenme (lifelong learning) ve kültürel miras eğitimi (heritage education) bir arada; bu ikisini tek kavramda toplamak modele özgüdür." },
  { kod: "aksiyolojik", ad: "Aksiyolojik Olgunluk", alt: "Ahlaki Bilinç ve Estetik Bakış Açısı", en: "Axiological maturity · ethical & aesthetic judgement",
    soru: "İyi ve güzel olan nedir?",
    ozet: "Etiğin ve estetik değer yargılarının olgunlaşmasıdır. Öğrencinin değerleri ve ahlaki ilkeleri anlayıp değerlendirmesini, onlara uygun davranmasını; çevresini algılarken, düşüncesini hayata geçirirken ve üretirken estetik duyarlılık taşımasını kapsar.",
    metin: "Aksiyolojik olgunluk, öğrenci profilinin birleştirici ve tamamlayıcı boyutu olarak Erdem-Değer-Eylem Çerçevesi'nin temelini oluşturmaktadır.",
    anahtar: "Diğer üçü “bütünlük”, bu ise “olgunluk” diye adlandırılır: değer bir anda tamamlanmaz, zamanla olgunlaşır.",
    dunya: "Karakter eğitimi (character education), değerler eğitimi (values education); etik ile estetiği aynı olgunluğun iki yüzü saymak modele özgüdür." }
];

/* Öğrenci profili: 10 özellik ve bileşenleri (tanımlar aynen) */
MV.profil = [
  { ad: "Ahlaklı", en: "Principled / Ethical", renk: "#C9A24B", alt: [
    ["Adil", "Herkesin eşit haklara sahip olduğuna inanır ve adaleti benimser."],
    ["Başkalarının haklarına saygı duyan", "Dürüstlük, adalet, empati gibi ahlaki değerleri hayatının bir parçası hâline getirerek başkalarının hak ve mahremiyetlerine saygı gösterir."],
    ["Tabiata ve toplumsal sorunlara duyarlı", "Tabiata ve toplumsal sorunlara karşı duyarlıdır, toplumun daha adil ve eşit bir düzene sahip olması için çalışır."],
    ["Güvenilir", "Verdiği sözleri tutar, başkaları tarafından güvenilir biri olarak kabul edilir."],
    ["Saygılı", "İnsanlara, diğer canlılara, çevreye, farklı inançlara, başkalarının haklarına, üzerinde emeği olanlara saygı gösterir ve onları gözetir."],
    ["Doğru", "Akla, mantığa, gerçeğe veya kurala uygun davranır; yasa, yöntem ve ahlaka bağlı, dürüst ve namusludur."],
    ["Dürüst", "Sözünde ve davranışlarında doğruluktan ayrılmaz, kendisine güven duyulur, yalan söylemekten kaçınır."]
  ]},
  { ad: "Bilge", en: "Wise / Knowledgeable", renk: "#1C9A9A", alt: [
    ["Bağımsız ve özgür düşünen", "Kendi düşünce süreçlerini geliştirir, farklı görüşleri eleştirip analiz eder, düşünce ve inançlarını özgürce ifade etme becerisi kazanırken kendi değer ve inançlarıyla uyumlu bir şekilde düşünerek karar vermeyi öğrenir, başkalarının haklarına saygı duyar ve bağımsız düşünme becerilerini kullanır."],
    ["Belagat sahibi", "Dilin inceliklerini, söz sanatlarını ve iletişim becerilerini başarılı bir şekilde kullanır."],
    ["Bilgilerini paylaşan", "Bilgi ve deneyimlerini aktarır, iletişim yoluyla bilgi alışverişine katkı sağlar."],
    ["İlme ulaşan", "Dünyayı anlama ve anlamlandırma için bilgiye ulaşmaya istekli bir şekilde ilerler."],
    ["Estetik duyarlılık sahibi", "Çevresindeki sanat eserleri ve kültürel değerler konusunda bilinçli ve duyarlıdır."]
  ]},
  { ad: "Cesaretli", en: "Courageous / Risk-taker", renk: "#C4472F", alt: [
    ["Yiğit ve mert", "Korkularına rağmen cesur davranır, yolundan dönmez ve zorluklarla yüzleşmekten çekinmez."],
    ["Risk alan", "Yeni deneyim ve fırsatlara cesaretle yaklaşır, risk almaktan çekinmez."],
    ["İnisiyatif alan", "Kendi başına hareket etme yeteneğine sahiptir, fikir üretebilir. İşlerin başlatılması ve yönlendirilmesi konusunda liderlik yapar."],
    ["Öfkesini kontrol eden", "Duygusal zekâsı sayesinde olumsuz duygularını başkalarına zarar vermeden yönetir ve çatışmaları yapıcı bir şekilde çözer."],
    ["Destekleyici", "İnsanlara destek sağlamada duyarlıdır, yardım etmek için çaba gösterir."],
    ["Girişimci", "Gerekli durumlarda ilk adımı cesurca atan bir kişilik gösterir."]
  ]},
  { ad: "Estetik", en: "Aesthetic / Refined", renk: "#7FD6CF", alt: [
    ["Güzelliğe duyarlı", "Güzel bakmayı bilir, estetik değerlere duyarlıdır ve güzellikleri takdir eder. Ahlaki değerlerle uyumlu bir şekilde güzellik anlayışını oluşturur."],
    ["Olgun", "Zorlukları olgunlukla karşılar. Sorumluluklarını yerine getirme konusunda tutarlıdır."],
    ["Seçici", "Karar alırken seçicidir, seçimlerini dikkatli yapar, etkili ve nitelikli sonuçlar elde etmeye çalışır."],
    ["Zarif", "Hoşa giden, zarafetli bir davranış ve iletişim tarzına sahiptir, başkalarına saygılı ve nazik bir şekilde yaklaşır."],
    ["Ölçülü", "Dengeli bir şekilde davranır, aşırılıklardan kaçınır ve ölçülü bir hayat tarzını benimser."],
    ["Sanatsal yeteneklerini bilen ve kullanan", "Kendi sanatsal becerilerinin farkında olma, sanat eserleri üretme veya sanatsal ifadelerde bulunma konusunda isteklidir."]
  ]},
  { ad: "İradeli", en: "Self-disciplined / Resolute", renk: "#E9D59A", alt: [
    ["Kararlı ve iddialı", "Hedeflerine ulaşmak için kararlılıkla çalışır ve zorluklar karşısında yılmaz. Hedeflerini gerçekleştirme konusunda iddialı olur."],
    ["Tutarlı", "Farklı görevler ve öğrenme süreçlerinde tutarlıdır, sürekli çaba gösterir."],
    ["İlkeli", "Yaptığı iş ve görevlerde ahlaki kuralları temel alır, ahlaki ve toplumsal değerleri hayatının bir parçası hâline getirir."],
    ["Kendine güvenen", "Öz güveni yüksektir, zorluklarla karşılaştığında güveni sarsılmaz. Yeteneklerine güvenir ve potansiyeline inanır."],
    ["Öfkesini kontrol eden", "Zorlayıcı durumlar veya stresli anlarda öfkesini kontrol eder."],
    ["Sorumluluk alan", "Çalışmaları ve görevleriyle ilgili sorumluluk alır ve bu görevleri düzenli olarak yerine getirir."]
  ]},
  { ad: "Merhametli", en: "Compassionate / Caring", renk: "#D98A6A", alt: [
    ["Şefkatli", "İnsanlara şefkatli bir yaklaşım sergiler, onların ihtiyaçlarına duyarlıdır."],
    ["Affedici", "Hataları affedebilir, insanlara ikinci bir şans vermeye meyillidir."],
    ["İyiliksever", "İyilik yapmaktan mutluluk duyar ve topluma faydalı olmak için çalışır."],
    ["Yardımsever", "İhtiyaç sahibi olanlara yardım etmeye meyillidir, toplumsal sorumluluklarını yerine getirir."],
    ["Paylaşımcı", "Bilgiyi, kaynakları ve zamanını diğerleriyle paylaşır; iş birliği ve dayanışma içerisinde grup çalışmalarına katılır."],
    ["Sevecen", "İnsanlarla olumlu ilişkiler kurar, onlara sevgi ve saygıyla yaklaşır."]
  ]},
  { ad: "Sağlıklı", en: "Healthy / Balanced", renk: "#6FBF8F", alt: [
    ["Sağlıklı beslenen", "Yeterli ve dengeli beslenme alışkanlıklarını benimser."],
    ["Düzenli uyuyan ve dinlenen", "Yeterli uyku süresine özen gösterir."],
    ["Düzenli spor ve egzersiz yapan", "Fiziksel aktiviteleri düzenli olarak yerine getirir."],
    ["Temiz", "Kişisel temizlik kurallarına uyar, çevresini temiz ve düzenli tutar."],
    ["Bağımlılıktan kaçınan ve bağımlılıkla mücadele eden", "Zararlı alışkanlıklardan kaçınır. Madde kullanımı gibi bağımlılık yapıcı davranışlardan uzak durur, bağımlılıkla mücadele eder."],
    ["Manevi sağlığını koruyan", "İçsel huzur ve dengesini sürdürmek için manevi değerlere önem verir, ruhsal gelişimine özen gösterir ve manen gelişmiş hayat tarzını benimser."]
  ]},
  { ad: "Sorgulayıcı", en: "Inquirer / Thinker", renk: "#5FA8D3", alt: [
    ["Meraklı", "Öğrenme sürecine merakla yaklaşır ve konulara derinlemesine ilgi gösterir."],
    ["Eleştirel düşünen", "Bilgi, olgu, olay ve meseleleri değişik referans kaynaklarıyla değerlendirir."],
    ["Araştırmacı", "Sorun ve konuları daha iyi anlamak için araştırma yapmaya isteklidir, araştırmacılığı bir tavır olarak edinir."],
    ["Esnek", "Değişen koşullara uyum sağlama becerisine sahiptir ve yeni fikirlere açık bir şekilde öğrenmeye devam eder."],
    ["İş birliği yapan", "Etkili iletişim kurar, grup çalışmalarına katkı sağlar ve farklı bakış açılarına saygı duyar."],
    ["Problem çözen", "Karşılaştığı problemleri tanımlar, yaratıcı ve etkili bir şekilde çözer; çözüm odaklıdır."]
  ]},
  { ad: "Üretken", en: "Productive / Creative contributor", renk: "#B98BD9", alt: [
    ["Hayal ve hedefleri olan", "Ülkesi ve kendi geleceğiyle ilgili hayal kurar ve hedefler belirler. Bu hedeflere ulaşmak için plan yapar, kendini bu hayal ve hedeflere adar."],
    ["Çalışkan", "Öğrenme sürecine aktif ve düzenli bir şekilde katılır, öğrenmek için emek harcar."],
    ["Öğrenmeye istekli", "Hayat boyu öğrenir ve öğrenme fırsatlarını arar."],
    ["Azimli ve sabırlı", "Zorluklarla karşılaştığında yılmaz, hedeflerine ulaşmak için azimle çalışır."],
    ["İletişime ve dayanışmaya açık", "Etkili iletişim kurar, bir ekibin parçası olur, dayanışma içinde grup çalışmalarına katılır."],
    ["Yaratıcı", "Yeni fikirler üretme konusunda yeteneklidir. Sorunları farklı temel yaklaşımlardan ele alır ve yenilikçi çözümler geliştirir."]
  ]},
  { ad: "Vatansever", en: "Patriotic / Civic-minded", renk: "#E05A4A", alt: [
    ["Bayrağını seven", "Bayrağına ve millî sembollere saygı gösterir."],
    ["Türkçeye sahip çıkan", "Türkçeye hâkimdir; güzel yazar, güzel konuşur ve dilini geliştirir."],
    ["Vatanını, milletini seven ve savunan", "Vatanını, milletini sevgi ve bağlılıkla savunurken tarihini, kültürel mirasını anlar; toplumsal sorumluluklarını yerine getirme bilinci geliştirir."],
    ["Gelişmiş bir devlet bilincine sahip olan", "Devletin millet için anlamını bilir."],
    ["Ülke çıkarlarını üstün tutan", "Millî çıkarları ön planda tutar ve ülkesinin kalkınmasına katkı sağlamaya çalışır."],
    ["Vatandaşlık hak ve sorumluluklarını bilen", "Vatandaşlık hak ve sorumluluklarını bilir, bu hakları kullanırken sorumlu davranır ve topluma karşı sorumluluğunu yerine getirir."],
    ["Millî kültürüne ve manevi değerlerine bağlı", "Ülkesinin kültürel ve manevi değerlerine bağlıdır; gelenekleri ve tarihine saygı gösterir, bu değerleri gelecek nesillere aktarmaya önem verir, kültürüne duyarlıdır."]
  ]}
];

/* Bütüncül modelin dokuz bileşeni (bilgi görselindeki ifadelerle) */
MV.modelBilesenleri = [
  { ad: "Öğrenme Çıktıları Çerçevesi", en: "Learning outcomes framework", kisa: "Ne kazanılacak?",
    madde: ["Alana ait bilgi kümeleri", "Kavramsal beceriler", "Alan becerileri"], git: "kavramsal" },
  { ad: "Ölçme ve Değerlendirme", en: "Assessment & evaluation", kisa: "Kazanıldığını nereden bileceğiz?",
    aciklama: "Her türlü ölçme ve değerlendirme sürecinde problem çözmeye dayalı; durum, süreç ve sonuç temelli; çok boyutlu ölçme ve değerlendirme.",
    madde: ["Süreç değerlendirme", "Öğretimsel değerlendirme", "Öğrenme kanıtları"], git: "kanit" },
  { ad: "Öğrenme Yaşantıları", en: "Learning experiences", kisa: "Nasıl yaşanacak?",
    aciklama: "Öğrencilerin bütüncül gelişimleri için çeşitli öğrenme süreçlerini deneyimlemesi.",
    madde: ["Becerilerin eğilimler ile desteklendiği öğrenme yaşantıları", "Yaşantı temelli öğrenme", "Bağlam temelli öğrenme", "Proje temelli öğrenme", "Sorgulamaya dayalı öğrenme", "İş birlikli öğrenme"], git: "yasanti" },
  { ad: "Farklılaştırılmış Öğretim", en: "Differentiated instruction", kisa: "Herkes kendi hızında",
    aciklama: "Yarıştıran ve ayrıştıran değil, bireysel farklılıklara duyarlı, nitelikli bir çeşitliliğin sağlanması.",
    madde: ["Zenginleştirme", "Destekleme"], git: "farkli" },
  { ad: "Programlar Arası Bileşenler", en: "Cross-curricular components", kisa: "Her dersin ortak dokusu",
    madde: ["Sosyal ilişkileri destekleyen ve insanı besleyen sosyal-duygusal öğrenme becerileri", "Ahlaki pusula olarak millî ve manevi değerlerimiz", "Öğretim programlarını zenginleştiren ve çeşitlendiren okuryazarlık becerileri"], git: "pab" },
  { ad: "Bilim / Teknoloji / Çevre", en: "Science · technology · environment", kisa: "Tüketen değil üreten",
    aciklama: "Bilim ve teknolojinin yalnızca tüketicisi değil, aynı zamanda üreticisi ve yöneticisi olma.",
    madde: ["Bilim/teknoloji/mühendislik/matematik", "Toplum", "Çevre"], git: "alan" },
  { ad: "Okul Temelli Planlama", en: "School-based planning", kisa: "Öğretmene alan, okula söz",
    aciklama: "Öğretim programlarının uygulanmasında esneklik sağlanması.",
    madde: ["Yerel ve bölgesel eğitim ihtiyaçlarının dikkate alınması", "Öğretmenlerin ihtiyaca yönelik iş birliğine dayalı karar verebilmesi", "Her ders özelinde ihtiyaca göre kullanılabilecek ders saatleri"], git: "okul" },
  { ad: "Program Dışı Etkinlikler", en: "Extracurricular activities", kisa: "Sınıfın duvarları biter, eğitim bitmez",
    aciklama: "Öğrencilerin çok yönlü gelişimlerinin desteklenmesinde disiplinler üstü/disiplinler ötesi yaklaşımların benimsendiği etkinlikler.",
    madde: ["Sosyal sorumluluk programı", "Hayat boyu öğrenme ve kariyer deneyimleri"], git: "okul" },
  { ad: "Öğretmen Yansıtmaları", en: "Teacher reflections", kisa: "Öğreten de öğrenir",
    madde: ["Uygulayıcının yorumlama, akıl yürütme, değerlendirme ve eleştirel düşünme becerilerini kullanarak beceri geliştirme sürecine ilişkin yansıtmaları", "Gelecekteki uygulamaların iyileştirilmesi"], git: "okul" }
];

MV.kb1 = ["saymak", "okumak", "yazmak", "çizmek", "bulmak", "seçmek", "belirlemek", "işaret etmek", "ölçmek", "sunmak", "çevirmek", "kaydetmek"];

/* 20 bütünleşik beceri: tanım ve süreç bileşenleri aynen */
MV.kb2 = [
  { kod: "KB2.1", ad: "Çelişki Giderme", en: "Resolving contradictions",
    tanim: "İki veya daha fazla olay/konu/durum arasındaki tutarsızlığı düzeltme çabasını ifade eder.",
    sb: ["Çelişkinin/tutarsızlığın nerede olduğunu belirlemek", "İlgili hedefe ulaşmak için olası yolları araştırmak", "Uygun yolu seçerek harekete geçmek ve takip etmek", "Elde edilen çözümü değerlendirmek"],
    gunluk: "Haritada “5 dakika” yazıyor, tabelada “2 km”. İkisi birden doğru olamaz; hangisi yanlış, nasıl anlarım?",
    dunya: "OECD 2030'un “reconciling tensions and dilemmas” yetkinliğiyle akraba; Piaget'nin bilişsel çelişkisi (cognitive conflict)." },
  { kod: "KB2.2", ad: "Gözlemleme", en: "Observing",
    tanim: "Doğal ortamdaki nesne ve olaylara ait özelliklerin duyular aracılığıyla belirlenmesini ifade eder.",
    sb: ["Gözleme ilişkin amaç-ölçüt belirlemek", "Uygun veri toplama aracı ile veri toplamak", "Toplanan verileri sınıflandırmak ve kaydetmek"],
    gunluk: "Balkondaki fesleğene bakmak gözlem değildir; “yaprak sayısı her gün artıyor mu?” diye bakıp deftere yazmak gözlemdir.",
    dunya: "Bilimsel süreç becerilerinin ilki (science process skills: observing)." },
  { kod: "KB2.3", ad: "Özetleme", en: "Summarizing",
    tanim: "Bir metnin ya da konuşmanın özünü anlamayı, anladıklarını mantıksal bir çerçevede ana hatlarıyla kısaltarak yorumlamayı ve kendi cümleleri ile aktarmayı/dönüştürmeyi ifade eder.",
    sb: ["Metin/olay/konu/durum ile ilgili çözümleme yapmak", "Metin/olay/konu/durum ile ilgili sınıflandırma yapmak", "Metin/olay/konu/durumu yorumlamak (kendi cümleleri ile aktarmak)"],
    gunluk: "Kırk dakikalık dersi arkadaşına üç cümleyle anlatmak. Dikkat: özetlemenin içinde çözümleme, sınıflandırma ve yorumlama saklıdır.",
    dunya: "Marzano'nun etkisi yüksek stratejilerinden “summarizing and note taking”." },
  { kod: "KB2.4", ad: "Çözümleme", en: "Analyzing",
    tanim: "Bir bütünü parçalarına ayırarak parçalar arasındaki ilişkileri belirlemeyi ifade eder.",
    sb: ["Nesne, olgu ve olaylara ilişkin parçaları belirlemek", "Parçalar arasındaki ilişkileri belirlemek"],
    gunluk: "Bozulan saati açıp çarkları tek tek görmek; sonra hangi çarkın hangisini döndürdüğünü bulmak.",
    dunya: "Bloom taksonomisinde “analysis / analyze” basamağı." },
  { kod: "KB2.5", ad: "Sınıflandırma", en: "Classifying",
    tanim: "Nesne, olgu ve olayları, gözlem ya da ölçme sonucunda belirlenen özelliklerine ve birbirleriyle ilişkilerine göre gruplara ayırmayı ifade eder.",
    sb: ["Nesne, olgu ve olaylara ilişkin değişkenleri/ölçütleri belirlemek", "Nesne, olgu ve olayları ayrıştırmak veya bölmek", "Nesne, olgu ve olayları tasnif etmek", "Nesne, olgu ve olayları etiketlemek"],
    gunluk: "Kitaplığı düzenlemek: önce ölçütü seç (konu mu, boy mu?), ayır, rafla, rafa etiket yapıştır.",
    dunya: "Bilimsel süreç becerisi (classifying); taksonomi kurma." },
  { kod: "KB2.6", ad: "Bilgi Toplama", en: "Information gathering",
    tanim: "Olay/konu/durum ile ilgili istenen bilgiyi çeşitli yöntemlerle elde etmeyi, doğrulamayı ve kaydetmeyi ifade eder.",
    sb: ["İstenen bilgiye ulaşmak için kullanacağı araçları belirlemek", "Belirlediği aracı kullanarak olay/konu/durum hakkındaki bilgileri bulmak", "Olay/konu/durumla ilgili ulaşılan bilgileri doğrulamak", "Olay/konu/durumla ilgili ulaşılan bilgileri kaydetmek"],
    gunluk: "“İnternette gördüm” bilgi toplamak değildir. Üçüncü adım şart: doğrula.",
    dunya: "Bilgi okuryazarlığının (information literacy) çekirdeği: bul, doğrula, kaydet." },
  { kod: "KB2.7", ad: "Karşılaştırma", en: "Comparing",
    tanim: "Birden fazla kavram veya durum arasındaki benzerlik ve farklılıkların belirlenmesini ifade eder.",
    sb: ["Birden fazla kavram veya duruma ilişkin özellikleri belirlemek", "Belirlenen özelliklere ilişkin benzerlikleri listelemek", "Belirlenen özelliklere ilişkin farklılıkları listelemek"],
    gunluk: "İki telefon arasında karar verirken önce bakılacak özellikleri yazarsın; sonra ortak yanları, sonra ayrılan yanları.",
    dunya: "Marzano: “identifying similarities and differences”; Venn şeması." },
  { kod: "KB2.8", ad: "Sorgulama", en: "Inquiry / questioning",
    tanim: "Olay/konu/duruma ilişkin farkında olma, anlamlı sorular sorma, bilgi edinme ve bunları değerlendirme sürecini ifade eder.",
    sb: ["Merak ettiği konuyu tanımlamak", "İlgili konu hakkında sorular sormak", "İlgili konu hakkında bilgi toplamak", "Toplanan bilgilerin doğruluğunu değerlendirmek", "Toplanan bilgiler üzerinden çıkarım yapmak"],
    gunluk: "“Neden bizim sokakta su hep akşam kesiliyor?” diye başlayan ve cevabı bulana kadar süren yol.",
    dunya: "Sorgulamaya dayalı öğrenmenin (inquiry-based learning) beceri hâli; Dewey'nin “inquiry” kavramı." },
  { kod: "KB2.9", ad: "Genelleme", en: "Generalizing",
    tanim: "Çeşitli olay/konu/durumları araştırma ve aralarındaki özellikleri ilişkilendirip genişleterek yargıya varmayı ifade eder.",
    sb: ["Olay/konu/durum hakkında bilgi toplamak", "Ortak özellikleri belirlemek", "Ortak olmayan özellikleri belirlemek", "Örüntüler üzerinden önermede bulunmak"],
    gunluk: "Üç farklı metalin ısınınca uzadığını gördün; “metaller ısınınca genleşir” dedin.",
    dunya: "Kavram öğretiminde “generalization”; tümevarımın ürünü." },
  { kod: "KB2.10", ad: "Çıkarım Yapma", en: "Inferring",
    tanim: "Önerme ve varsayımlara dayalı olarak sonuca ulaşmayı ifade eder.",
    sb: ["Mevcut bilgisi dâhilinde varsayımda bulunmak", "Örüntüleri listelemek", "Karşılaştırmak", "Önerme sunmak", "Değerlendirmek"],
    gunluk: "Kapının önünde ıslak şemsiye var: “Dışarıda yağmur yağmış olmalı.” Görmedin ama sonuca vardın.",
    dunya: "Okuduğunu anlamada ve bilimde “inference”; PISA okuma çerçevesi." },
  { kod: "KB2.11", ad: "Gözleme Dayalı Tahmin Etme", en: "Predicting from observation",
    tanim: "Mevcut olay/konu/durum ile ilgili ön gözlemlerden veya deneyimlerden yola çıkarak çıkarım yapmayı ve buna ilişkin yargıda bulunmayı ifade eder.",
    sb: ["Mevcut olay/konu/duruma ilişkin ön gözlem ve/veya deneyimi ilişkilendirmek", "Mevcut olay/konu/duruma ilişkin çıkarım yapmak", "Mevcut olay/konu/duruma ilişkin yargıda bulunmak"],
    gunluk: "Bulutlar karardı, rüzgâr çıktı: “Birazdan yağar.” Hesap yok, tecrübe var.",
    dunya: "Bilimsel süreç becerisi (predicting)." },
  { kod: "KB2.12", ad: "Mevcut Bilgiye/Veriye Dayalı Tahmin Etme", en: "Data-based prediction / estimation",
    tanim: "Mevcut olay/konu/duruma ilişkin eldeki veriler üzerinden hesaplamalar yaparak yargıda bulunmayı ifade eder.",
    sb: ["Mevcut olay/konu/duruma ilişkin bilgi/veri toplamak ya da ön bilgileri kullanmak", "Elde edilen veriler üzerinde kurala dayalı hesaplama yapmak", "Mevcut olay/konu/duruma ilişkin ileriye yönelik yargıda bulunmak"],
    gunluk: "Son beş ayın faturasına bakıp “bu gidişle kışın şu kadar öderiz” demek. Bir öncekinden farkı: burada hesap var.",
    dunya: "Veri okuryazarlığında “extrapolation”; istatistiksel kestirim." },
  { kod: "KB2.13", ad: "Yapılandırma", en: "Structuring / organizing",
    tanim: "Mevcut olay/konu/durumdan hareketle ilişkileri görme ve bunlardan uyumlu bir bütün oluşturma sürecini ifade eder.",
    sb: ["Mevcut olay/konu/durumu inceleyerek hiyerarşik, nedensel ya da mantıksal ilişkiler ortaya koymak", "Tespit ettiği ilişkilerle ilgili ön bilgilerden yararlanarak uyumlu bir bütün oluşturmak/ortaya koymak"],
    gunluk: "Dağınık notlardan kavram haritası çıkarmak: hangisi başlık, hangisi sebep, hangisi sonuç?",
    dunya: "Yapılandırmacılıktaki “organizing knowledge”; kavram haritası (Novak)." },
  { kod: "KB2.14", ad: "Yorumlama", en: "Interpreting",
    tanim: "Mevcut olay/konu/durumu bağlamından koparmadan yeniden açıklamayı ifade eder.",
    sb: ["Mevcut olay/konu/durumu incelemek", "Mevcut olay/konu/durumu bağlamdan kopmadan dönüştürmek", "Kendi ifadeleriyle olay/konu/durumu nesnel, doğru ve anlamı değiştirmeyecek şekilde yeniden ifade etmek"],
    gunluk: "Bir grafiğe bakıp “satışlar yazın artmış, kışın düşmüş” demek. Kendi cümlen, ama anlamı eğip bükmeden.",
    dunya: "Bloom'da “interpreting” (anlama düzeyi); metin ve veri yorumu." },
  { kod: "KB2.15", ad: "Yansıtma", en: "Reflecting",
    tanim: "Bir durumu gelecekteki durumlara uygulamak için deneyimlerden yola çıkarak gözden geçirmeyi, çıkarımda bulunmayı ve değerlendirmeyi ifade eder.",
    sb: ["Deneyimi gözden geçirmek", "Deneyime dayalı çıkarım yapmak", "Ulaşılan çıkarımları değerlendirmek"],
    gunluk: "Sınavdan çıktın: “Nerede zaman kaybettim? Bir dahakine nereden başlamalıyım?”",
    dunya: "Dewey ve Schön'ün “reflection” kavramı; OECD Pusulası'ndaki Öngörü–Eylem–Yansıtma döngüsü." },
  { kod: "KB2.16", ad: "Muhakeme (Akıl Yürütme)", en: "Reasoning",
    tanim: "Tümevarım/tümdengelim/analoji yaklaşımlarını kullanarak mevcut olay/konu/duruma ilişkin çıkarımlara ulaşma sürecini ifade eder.",
    sb: [],
    altlar: [
      { kod: "KB2.16.1", ad: "Tümevarımsal Akıl Yürütme", en: "Inductive reasoning",
        tanim: "Mevcut olay/konu/duruma ilişkin gözleme dayalı örüntü oluşturmayı ve genellemeler yapmayı ifade eder.",
        sb: ["Gözlem yapmak", "Örüntü bulmak", "Genelleme yapmak"] },
      { kod: "KB2.16.2", ad: "Tümdengelimsel Akıl Yürütme", en: "Deductive reasoning",
        tanim: "Olay/konu/duruma ilişkin genelden genele veya genelden özele ilişki kurarak düşünmeyi ifade eder.",
        sb: ["Olay/konu/durumu belirlemek", "Olay/konu/durum arasında bütün-bütün veya bütün-parça ilişkisi kurmak", "Genelden genele veya genelden özele çıkarım yapmak"] },
      { kod: "KB2.16.3", ad: "Analojik Akıl Yürütme", en: "Analogical reasoning",
        tanim: "En az mevcut iki olay/konu/durum arasındaki yapısal ve işlevsel benzerliklerden hareketle düşünmeyi ifade eder.",
        sb: ["Birden fazla durumu gözlemlemek", "Birden fazla durumun niteliklerini tespit etmek", "Benzerliklerden çıkarım yapmak"] }
    ],
    gunluk: "Üç yolu var: örneklerden kurala (tümevarım), kuraldan örneğe (tümdengelim), benzerden benzere (analoji).",
    dunya: "Mantıkta ve matematik eğitiminde “reasoning”; NCTM'nin “reasoning and proof” süreç standardı." },
  { kod: "KB2.17", ad: "Değerlendirme", en: "Evaluating",
    tanim: "Mevcut olay/konu/duruma ilişkin ölçüt belirleyerek ölçme yapmayı ve ölçme sonuçlarını belirlediği ölçütlerle karşılaştırarak yargıda bulunmayı ifade eder.",
    sb: ["Mevcut olay/konu/duruma ilişkin ölçüt belirlemek", "Mevcut olay/konu/duruma ilişkin ölçme yapmak", "Ölçme sonuçlarını belirlediği ölçütlerle karşılaştırmak", "Karşılaştırmalarına ilişkin yargıda bulunmak"],
    gunluk: "“Güzel olmuş” değerlendirme değildir. Önce ölçüt: neye göre güzel?",
    dunya: "Bloom'da “evaluate”; ölçüt dayanaklı değerlendirme (criterion-referenced judgement)." },
  { kod: "KB2.18", ad: "Tartışma", en: "Argumentation",
    tanim: "Herhangi bir konu hakkında görüşlerini mantıksal çerçevede sunmayı, başka görüşleri dinlemeyi ve kendi görüşlerini başka görüşlerle mantıksal açıdan kıyaslamayı ifade eder.",
    sb: ["Mantıksal temellendirme yapmak", "Mantıksal çelişkileri ve/veya tutarsızlıkları tespit etmek", "Çürütmek veya kabul etmek"],
    gunluk: "Sesini değil delilini yükseltmek. Son adım ikisine de açık: çürütmek ya da kabul etmek.",
    dunya: "Toulmin'in argüman modeli; fen eğitiminde “argumentation”." },
  { kod: "KB2.19", ad: "Mantıksal Denetleme", en: "Logical verification",
    tanim: "Bir önerme ya da çıkarımı formel (biçimsel) olarak akıl ilkeleri ve akıl yürütme biçimlerine uygun şekilde işe koşmayı ifade eder.",
    sb: ["Önermeleri dönüştürmek", "Ölçüt bağlamında kuralları uygulamak", "Ölçüt bağlamında yargıda bulunmak"],
    gunluk: "“Her kuş uçar, penguen kuştur, öyleyse uçar.” Sonuç yanlışsa öncüllerden biri sakattır; hangisi?",
    dunya: "Biçimsel mantık (formal logic); geçerlilik denetimi (validity check)." },
  { kod: "KB2.20", ad: "Sentezleme", en: "Synthesizing",
    tanim: "Parçalar arasında ilişki kurarak parçaları özgün bir bütün oluşturmak yolu ile bir araya getirme sürecini ifade eder.",
    sb: ["Parçaları belirlemek", "Parçalar arası ilişki kurmak", "Parçaları birleştirerek özgün bir bütün oluşturmak"],
    gunluk: "Üç ayrı kaynaktan okuduklarınla kendi yazını kurmak: alıntı yığını değil, yeni bir bütün.",
    dunya: "Bloom'un ilk taksonomisinde “synthesis”, yenilenmiş hâlinde “create” basamağı." }
];

MV.kb3 = [
  { kod: "KB3.1", ad: "Karar Verme", en: "Decision making",
    tanim: "Bir ihtiyaç hâlinde karar durumuna ilişkin amacı belirleme, bilgi arama/toplama, olası alternatif önermeler/seçenekler oluşturma, oluşturduğu önermeler/seçenekler üzerinde mantıksal denetleme yapma, ulaşılan yapıya dayalı seçim yapma ve kararın sonuçları üzerinde yansıtma yapma becerisini ifade eder.",
    sb: ["Karar durumuna ilişkin amacı belirlemek", "Karara ilişkin bilgi aramak/toplamak", "Karara ilişkin olası alternatif önermeler/seçenekler oluşturmak", "Alternatif önermeler/seçenekler üzerinde mantıksal denetleme yapmak", "Ulaştığı yapıya dayalı seçim yapmak", "Kararının sonuçları üzerinde yansıtma yapmak"],
    icinde: ["KB2.6", "KB2.19", "KB2.15"],
    dunya: "Karar bilimi (decision making); SEL'de “responsible decision-making”." },
  { kod: "KB3.2", ad: "Problem Çözme", en: "Problem solving",
    tanim: "Karşılaşılan sorunla baş edebilmek için duruma ilişkin yapılandırma, özetleme, gözleme dayalı/mevcut bilgiye/veriye dayalı tahmin etme, akıl yürütme, yansıtma/değerlendirmede bulunmayı kapsayan zihinsel işlemleri yürütebilmeyi ifade eder.",
    sb: ["Problemi yapılandırmak", "Problemi özetlemek", "Problemin çözümüne yönelik gözleme dayalı/mevcut bilgiye/veriye dayalı tahminde bulunmak", "Problemin çözümüne yönelik önermeler üzerinden akıl yürütmek", "Problemin çözümüne ilişkin yansıtma/değerlendirmede bulunmak"],
    icinde: ["KB2.13", "KB2.3", "KB2.11", "KB2.12", "KB2.16", "KB2.15", "KB2.17"],
    dunya: "Polya'nın dört adımı (anla, planla, uygula, geriye bak); PISA problem çözme çerçevesi." },
  { kod: "KB3.3", ad: "Eleştirel Düşünme", en: "Critical thinking",
    tanim: "Karşılaşılan bilgilere ilişkin sorgulama, akıl yürütme ve yansıtma becerisini ifade eder.",
    sb: ["Olay/konu/problem veya durumu sorgulamak", "Sorgulanan olay/konu/problem veya durum ile ilgili akıl yürütmek", "Akıl yürütmeyle ulaştığı çıkarımları yansıtmak"],
    icinde: ["KB2.8", "KB2.16", "KB2.15"],
    dunya: "Ennis ve Facione'nin eleştirel düşünme tanımları; APA Delphi Raporu (1990)." }
];
