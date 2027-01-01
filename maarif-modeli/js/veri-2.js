/* İlmek İlmek Maarif — veri 2: eğilimler, alan becerileri, bilgi türleri, programlar arası bileşenler (üst bilgi),
   öğrenme kanıtları, öğrenme-öğretme yaşantıları, farklılaştırma, program yapısı.
   "tanim" alanları Ortak Metin'den (2025) aynen; "en", "gunluk", "dunya", "ozgun" bu sitenin açıklamasıdır. */
window.MV = window.MV || {};

MV.egilimler = [
  { kod: "E1", ad: "Benlik Eğilimleri", en: "Self-related dispositions", renk: "#C9A24B",
    tanim: "Kişinin içsel özelliklerini ve kişiliğini, sergileyeceği becerilere yansıtmasını ifade eder.",
    liste: [
      { kod: "E1.1", ad: "Merak", en: "Curiosity", tanim: "Yeni ve ilginç bir bilgi veya nesneyle karşılaşıldığında duyulan gözlemleme, araştırma, keşfetme ve anlama arzusuna ilişkin zihinsel örüntüleri ifade eder.", gunluk: "“Bu neden böyle?” diye içinin kıpırdaması." },
      { kod: "E1.2", ad: "Bağımsızlık", en: "Independence / autonomy", tanim: "Başka kişi, grup ya da bir otoritenin etkisi ve baskısı olmadan düşünce, ifade ve eylemlerde özgür seçimler yapılarak ifade ve eylemlerin sorumluluğunu alabilmeye ilişkin zihinsel örüntüleri ifade eder.", gunluk: "Herkes aynı şeyi söylerken kendi hesabını kendin yapmak, sonucuna da sahip çıkmak." },
      { kod: "E1.3", ad: "Azim ve Kararlılık", en: "Perseverance / grit", tanim: "Bir işi/eylemi yerine getirme konusundaki gayreti ve bu yöndeki kararları her türlü zorluğa karşı yılmaksızın uygulama çabasına yönelik zihinsel örüntüleri ifade eder.", gunluk: "Üçüncü denemede de olmadı; dördüncüye oturmak." },
      { kod: "E1.4", ad: "Kendine İnanma (Öz Yeterlilik)", en: "Self-efficacy", tanim: "Belirlenen hedefleri gerçekleştirme sürecinde gerekli eylemleri planlama ve yürütme becerisine olan kişisel inanca ilişkin zihinsel örüntüleri ifade eder.", gunluk: "“Bu işin adımlarını atabilirim” inancı. Bandura'nın kavramı." },
      { kod: "E1.5", ad: "Kendine Güvenme (Öz Güven)", en: "Self-confidence", tanim: "Belirlenen bir hedefin, işin veya eylemin gerçekleştirebileceğine ilişkin yeteneğe, kapasiteye ve yargılara olan inancına ilişkin zihinsel örüntüleri ifade eder.", gunluk: "Öz yeterlilik “adımları atabilirim” der; öz güven “yeteneğime ve yargıma güvenirim” der." },
      { kod: "E1.6", ad: "Seçicilik", en: "Selectivity / discernment", tanim: "Bireyin bir bilgi, durum ya da eylem karşısında anlamlı ve etkili olanı ayırt etme; kendi amaç, değer, ilke ve ölçütlerine uygun olanı bilinçli biçimde tercih etme ya da tercih etmeme yönünde zihinsel eleme ve kullanmaya ilişkin zihinsel örüntüleri ifade eder. Bu eğilim, bireyin kendi birikimiyle uyumlu tercihler yapma, kararlarının arkasında gerekçeler bulundurma ve seçimlerinde öznel sorumluluğu üstlenme tutumunu yansıtır.", gunluk: "Önüne gelen her içeriği almamak; “bu bana, amacıma, ilkeme uyar mı?” diye süzmek." }
    ] },
  { kod: "E2", ad: "Sosyal Eğilimler", en: "Social dispositions", renk: "#D98A6A",
    tanim: "Kişinin içsel özelliklerini ve kişiliğini sosyal bir ortam içerisinde sergileyeceği becerilere yansıtmasını ifade eder.",
    liste: [
      { kod: "E2.1", ad: "Empati", en: "Empathy", tanim: "Çevresindeki kişilerin duygu ve düşüncelerini hissederek içselleştirip dönüt vermesine ilişkin zihinsel örüntüleri ifade eder.", gunluk: "Karşındakinin yerine geçmek ve bunu ona hissettirmek." },
      { kod: "E2.2", ad: "Sorumluluk", en: "Responsibility", tanim: "Üstlenilen görev doğru ve zamanında yerine getirilirken verilen kararların ve yerine getirilen eylemlerin sonuçlarını üstlenerek gerektiğinde bu sonuçlarla ilgili hesap verilmesine ilişkin zihinsel örüntüleri ifade eder.", gunluk: "Dikkat: sorumluluk hem eğilim (E2.2) hem değerdir (D16). Beceriyi eyleme geçirirken eğilim; duyguyu, düşünceyi, davranışı biçimlendirirken değer." },
      { kod: "E2.3", ad: "Girişkenlik", en: "Assertiveness", tanim: "Diğer kişilerin haklarına saygılı olmak koşuluyla belirli sınırlar içerisinde yapılmak istenileni ve istenilmeyi belirleyebilme gücü ve enerjisine ilişkin zihinsel örüntüleri ifade eder.", gunluk: "Kimseyi kırmadan “evet” ve “hayır” diyebilmek." },
      { kod: "E2.4", ad: "Güven", en: "Trust", tanim: "Arzulanan bir amaca ulaşmak için karşı tarafın niyet veya davranışlarının ahlaka uygun, adaletli, yapıcı ve fayda sağlaması açısından öngörülebilir olma inancına ilişkin zihinsel örüntüleri ifade eder.", gunluk: "Grup çalışmasında arkadaşına iş bırakabilmek." },
      { kod: "E2.5", ad: "Oyunseverlik", en: "Playfulness", tanim: "Bilgi/konu/kavram veya davranışı öğrenme sürecinin keyifli ve eğlenceli hâle getirilebilmesine ilişkin zihinsel örüntüleri ifade eder.", gunluk: "Çarpım tablosunu tekerlemeye çeviren çocuk. Bir programın “oyunseverlik”i resmî eğilim sayması az rastlanır." }
    ] },
  { kod: "E3", ad: "Entelektüel Eğilimler", en: "Intellectual dispositions", renk: "#1C9A9A",
    tanim: "Kişinin zihinsel ve düşünsel birikimlerini sergileyeceği becerilere yansıtmasını ifade eder.",
    liste: [
      { kod: "E3.1", ad: "Muhakeme", en: "Judiciousness / reasoning", tanim: "Bir konuya/duruma/olaya/olguya ilişkin bilgi, veri ve unsurları dikkatle değerlendirerek mantıklı, tutarlı ve doğru sonuçlara ulaşma; kavramlar ve düşünceler arasında anlamlı bağlantılar kurarak karşılaştırmalar yapabilmeye dair zihinsel süreçleri farkındalık, bakış açısı, tutum ve davranışa dönüştürmeye yönelik zihinsel örüntüleri ifade eder.", gunluk: "Muhakeme hem beceridir (KB2.16) hem eğilim (E3.1): yapabilmek ayrı, yapmaya meyilli olmak ayrı." },
      { kod: "E3.2", ad: "Odaklanma", en: "Focus / attention", tanim: "Belirlenen bir hedefe ulaşmak için gereken çabanın, zihinsel ve bedensel enerjinin en iyi düzeyde kullanılmasına ilişkin zihinsel örüntüleri ifade eder.", gunluk: "Telefonu öbür odaya bırakıp yirmi dakika tek işe bakmak." },
      { kod: "E3.3", ad: "Yaratıcılık", en: "Creativity", tanim: "Farklı açılardan olaylara bakabilme yeteneği ile geçmiş deneyimleri de işe katarak alışılagelmiş kalıpların dışında yeni durumlara uyum sağlayarak özgün ürün, fikir üretilmesine ve problemlere çözümler oluşturulmasına ilişkin zihinsel örüntüleri ifade eder.", gunluk: "Eldeki malzemeyle kimsenin denemediği bir çözüm kurmak. (Terim, Ortak Metin'deki resmî adıyla verilmiştir.)" },
      { kod: "E3.4", ad: "Gerçeği Arama", en: "Truth-seeking", tanim: "Gerçeği bulmak için nesnel ve dürüstçe bir yaklaşıma sahip olunmasına, sorgulama ve doğruya ulaşmak için kararlılıkla hareket edilmesine ilişkin zihinsel örüntüleri ifade eder.", gunluk: "İşine gelmese de doğrusunu öğrenmek istemek." },
      { kod: "E3.5", ad: "Açık Fikirlilik", en: "Open-mindedness", tanim: "Olaylar ve durumlara kalıpların dışına çıkarak meraklı, saygılı ve ön yargısız şekilde bakabilmeyi; farklı deneyimler, fikirler ve önerilere açık olabilmeyi içeren zihinsel örüntüleri ifade eder.", gunluk: "“Ben böyle biliyorum” yerine “bir de senden dinleyeyim” diyebilmek." },
      { kod: "E3.6", ad: "Analitiklik", en: "Analyticity", tanim: "Problemlerin çözümünde meydana gelebilecek durumları öngörerek nesnel kanıtlar kullanma ve akıl yürütme yoluyla çözüme ulaşılabilmesine ilişkin zihinsel örüntüleri ifade eder.", gunluk: "“Bence” demeden önce “kanıtım ne?” diye sormak." },
      { kod: "E3.7", ad: "Sistematiklik", en: "Systematicity", tanim: "Çeşitli durumların belirli bir yöntemle düzenli, örgütlü, odaklı ve gayretli şekilde ele alınmasına ilişkin zihinsel örüntüleri ifade eder.", gunluk: "İşi rastgele değil sırayla, yöntemle yürütmek." },
      { kod: "E3.8", ad: "Soru Sorma", en: "Inquisitiveness / questioning", tanim: "Kendisine, çevresine ve evrene ilişkin bilme ve anlama ihtiyacına yönelik öğrenme ve keşfetme arzusu ile özgürce sorgulamalar yapabilmesine ilişkin zihinsel örüntüleri ifade eder.", gunluk: "Parmak kaldırmaktan çekinmemek." },
      { kod: "E3.9", ad: "Şüphe Duyma", en: "Methodical doubt / scepticism", tanim: "Kendisine sunulan bir bilgi karşısında hissettiği emin olamama durumundan hareketle bu bilgiyi en küçük parçalarına kadar bölmesini ve her aşamada işlemlerini kontrol ederek emin olduğu her adımda bir üst basamağa çıkmasını hedefleyen zihinsel örüntüleri ifade eder.", gunluk: "Körü körüne inkâr değil; adım adım sağlamasını yaparak ilerlemek. Yöntemli şüpheyi hatırlatır." },
      { kod: "E3.10", ad: "Eleştirel Bakma", en: "Critical stance", tanim: "Bir düşünce, argüman ve bilginin doğruluğunun değerlendirilmesine; bilginin etkili bir şekilde elde edilmesine, karşılaştırılmasına ve kullanılmasına; ifadelerin anlaşılmasına, ifadelerin çelişik olup olmadığının yargılanmasına, güvenilir olup olmadığının tespit edilmesine, kesin yargılar ortaya konulup konulmadığının belirlenmesine ilişkin zihinsel örüntüleri ifade eder.", gunluk: "Eleştirel düşünme beceridir (KB3.3); eleştirel bakma, o beceriyi çalıştırmaya hazır duran zihin hâlidir." }
    ] }
];

/* Alan becerileri: adlar ana metindeki bilgi görselinden; tanım ve süreç bileşenleri veri-ek.js içindeki ek tablolarından gelir */
MV.alanlar = [
  { kis: "TAB", ad: "Türkçe", ek: "Ek-1", renk: "#E05A4A", simge: "kalem",
    ozet: "Türkçe alan becerileri tüm beceri alanlarının, okuryazarlıkların, eğilimlerin ve değerlerin temel bileşeni olarak ele alınmıştır. Anlama (Dinleme/İzleme, Okuma) ve Anlatma (Konuşma, Yazma) çerçevesinde kurulur.",
    gruplar: [["Anlama", ["Dinleme/İzleme", "Okuma"]], ["Anlatma", ["Konuşma", "Yazma"]]],
    dunya: "Dört temel dil becerisi (listening, reading, speaking, writing); “izleme”nin eklenmesi Avustralya ve Kanada programlarındaki “viewing” ile aynı yönde.",
    ozgun: "Dört işlem: dilsel iletişim etkinliğini yönetme, anlam ve içerik oluşturma, üretilen anlamı çözümleme, kural uygulama. Sonuncu adım “kendine uyarlama (öz yansıtma)”: öğrenci kendi dinleyici, okuyucu, konuşmacı ve yazar kimliğini kurar." },
  { kis: "MAB", ad: "Matematik", ek: "Ek-2", renk: "#5FA8D3", simge: "pergel",
    ozet: "Süreç bileşenleri ile modellenebilen beceriler dikkate alınarak belirlenmiş beş beceri. Bütünleşik beceriler üzerine kurulmuş; onların karşılayamadığı yerde matematiğe özgü bütünleşik beceriler tanımlanmıştır.",
    gruplar: [["", ["Matematiksel Muhakeme", "Matematiksel Problem Çözme", "Matematiksel Temsil", "Veri ile Çalışma ve Veriye Dayalı Karar Verme", "Matematiksel Araç ve Teknoloji ile Çalışma"]]],
    dunya: "NCTM süreç standartları (problem solving, reasoning and proof, representation…); PISA 2022 “mathematical reasoning”.",
    ozgun: "Matematiksel muhakeme; çözümleme + yorumlama + çıkarım yapma üzerine “matematiksel doğrulama veya ispat yapma” eklenerek kurulmuştur. Yani genel düşünme becerisi ile alan becerisi aynı tuğlalardan örülür." },
  { kis: "FBAB", ad: "Fen Bilimleri", ek: "Ek-3", renk: "#6FBF8F", simge: "balon",
    ozet: "Öğrencilerden bilimsel araştırma süreçlerini yürütebilme ve değerlendirebilme, kanıtları analiz edip yorumlayabilme ve sonuçları farklı gösterim biçimleriyle temsil edebilme beklenir. On üç beceri birbiriyle ilişkilidir.",
    gruplar: [["", ["Bilimsel Gözlem", "Sınıflandırma", "Bilimsel Gözleme Dayalı Tahmin", "Bilimsel Veriye Dayalı Tahmin", "Operasyonel Tanımlama", "Hipotez Oluşturma", "Deney Yapma", "Bilimsel Çıkarım Yapma", "Bilimsel Model Oluşturma", "Tümevarımsal Akıl Yürütme", "Tümdengelimsel Akıl Yürütme", "Kanıt Kullanma", "Bilimsel Sorgulama"]]],
    dunya: "Bilimsel süreç becerileri (science process skills); ABD'deki NGSS “Science and Engineering Practices”.",
    ozgun: "Bazı beceriler birden fazla beceriyi içine alacak biçimde kurulmuştur: bilimsel sorgulama, ötekileri bir araya getiren çatı beceridir." },
  { kis: "SBAB", ad: "Sosyal Bilimler", ek: "Ek-4", renk: "#C9A24B", simge: "harita",
    ozet: "Yerli ve yabancı literatür, alanın kendine özgü yapısı ve çağın gereklilikleri gözetilerek belirlenmiş on yedi beceri. Her beceri, birbirini etkileyen ve ardışık olmayan süreçlerin modellenmesiyle açıklanmıştır.",
    gruplar: [["", ["Zamanı Algılama ve Kronolojik Düşünme", "Kanıta Dayalı Sorgulama ve Araştırma", "Tarihsel Empati", "Değişim ve Sürekliliği Algılama", "Sosyal Katılım", "Girişimcilik", "Mekânsal Düşünme", "Coğrafi Sorgulama", "Coğrafi Gözlem ve Saha Çalışması", "Harita", "Tablo, Grafik, Şekil ve/veya Diyagram", "Mantıksal Muhakeme", "Felsefi Sorgulama", "Felsefi Muhakeme", "Felsefi Düşünce Ortaya Koyma", "Eleştirel Sosyolojik Düşünme", "Tarihsel Sorun Analizi ve Karar Verme"]]],
    dunya: "Tarihsel düşünme becerileri (historical thinking: chronology, evidence, continuity and change, historical empathy); coğrafyada “spatial thinking” ve “geographic inquiry”; ABD'deki C3 çerçevesi.",
    ozgun: "Tarih, coğrafya, felsefe, mantık ve sosyolojinin düşünme biçimleri tek çatı altında, aynı süreç dilinde yazılmıştır." },
  { kis: "SAB", ad: "Sanat", ek: "Ek-5", renk: "#B98BD9", simge: "firca",
    ozet: "Sanat eğitimi; millet bilincinin gelişmesi, toplumsal değerlerin yerleşmesi ve kuşaklar arası bağların güçlenmesi açısından eğitimin temel unsurlarından biri sayılır. Görsel ve işitsel algıyı geliştiren on üç beceri.",
    gruplar: [["Görsel sanatlar", ["Sanatsal Algılama", "Görsel Mesajı Okuma", "Sanat Eserini İnceleme", "Sanatsal Üretim Yapma", "Sanatsal Tasarım Yapma"]], ["Müzik", ["Müziksel İşitme", "Müziksel Okuma", "Müziksel Yazma", "Müziksel Dinleme", "Müziksel Söyleme", "Müziksel Çalma", "Müziksel Yaratıcılık", "Müziksel Hareket"]]],
    dunya: "ABD National Core Arts Standards (creating, performing, responding, connecting); müzik okuryazarlığında Kodály ve Orff gelenekleri.",
    ozgun: "Sanat, “zevkiselim” idealinin derslikteki karşılığıdır; beceri olarak yazılmış bir estetik terbiye." },
  { kis: "BEOSAB", ad: "Beden Eğitimi, Oyun ve Spor", ek: "Ek-6", renk: "#D98A6A", simge: "top",
    ozet: "Hareket, yaşamın temel göstergelerinden biridir. On beceri; hareket yetkinliği, hareket ilke ve kavramları, fiziksel uygunluk, ritim algısı, takım çalışması ve liderliği kazandırmayı hedefler.",
    gruplar: [["", ["Hareketi Sergileme", "Hareket Kavramlarını Uygulama", "Taktik ve Strateji Geliştirme", "Fiziksel Aktiviteye Katılma", "Ritmik Hareket Etme", "Fiziksel Uygunluk Sağlama", "Eşle/Grupla Hareket Etme", "Adil Oyun Anlayışına Uygun Davranma", "Takım/Grup Liderliği Sergileme", "Güvenli Ortam Oluşturma"]]],
    dunya: "Bedensel okuryazarlık (physical literacy); SHAPE America standartları; “fair play”; oyunla öğretimde TGfU yaklaşımı.",
    ozgun: "“Adil oyun” ve “güvenli ortam” birer beceri olarak yazılmıştır: ahlak, sahada öğrenilen bir iştir." },
  { kis: "BTYAB", ad: "Bilişim Teknolojileri ve Yazılım", ek: "Ek-7", renk: "#7FD6CF", simge: "devre",
    ozet: "Öğrencilerin dijital teknolojileri yalnızca tüketmekle kalmayıp çözüm odaklı biçimde kullanabilmelerine yönelik altı beceri.",
    gruplar: [["", ["Bilişim Teknolojilerini Kullanma", "Bilgi İşlemsel Düşünme", "Yazılım Geliştirme", "Dijital Ürün Geliştirme", "Veri Yönetimi", "Dijital Güvenlik Önlemleri Alma"]]],
    dunya: "Bilgi işlemsel düşünme (computational thinking, Wing 2006); ISTE ve CSTA standartları; AB'nin DigComp çerçevesi.",
    ozgun: "Modelin “bilim ve teknolojinin yalnızca tüketicisi değil, üreticisi ve yöneticisi olma” hedefi bu alanda somutlaşır." },
  { kis: "TSRMAB", ad: "Tasarım", ek: "Ek-8", renk: "#E9D59A", simge: "gonye",
    ozet: "Tasarım, bir ihtiyacın karşılanması veya bir problemin çözülmesi sürecidir. Özgün, estetik, işlevsel, ekonomik ve sürdürülebilir tasarımlar oluşturmayı amaçlayan dört beceri.",
    gruplar: [["", ["Tasarım Ürünü Oluşturma", "Benzetişim/Benzetim", "Çoklu Ortam Sunum", "Doğa ve Canlıları Tasarımla İlişkilendirebilme/Esinlenme"]]],
    dunya: "Tasarım odaklı düşünme (design thinking); biyomimikri (biomimicry); STEAM; İngiltere'deki “Design and Technology” dersi.",
    ozgun: "Doğadan esinlenme ayrı bir beceri olarak yazılmıştır: tabiata bakıp ibret ve ilham alma alışkanlığı." },
  { kis: "DAB", ad: "Din Eğitimi ve Öğretimi", ek: "Ek-9", renk: "#8FB58A", simge: "rahle",
    ozet: "İlgili tüm dersleri kapsayan bir yapı esas alınarak belirlenmiş sekiz beceri. Temel hedeflerinden biri, öğrencilerin aksiyolojik olgunluğa ulaşmasına imkân verecek ortam ve süreçleri desteklemektir.",
    gruplar: [["", ["Temel Kaynakları Kullanma", "Dinî Kaynakları Tetkik", "Tahkik", "Tefekkür", "Dinî Delillere Başvurma", "Tatbik", "Tilavet", "Hitabet ve Mesleki Uygulama"]]],
    dunya: "Dünyada tam karşılığı yoktur. En yakın akrabaları: metin çözümleme (textual analysis), kaynak eleştirisi ve tefekküre dayalı uygulamalar (contemplative practices).",
    ozgun: "Tetkik, tahkik, tefekkür, tatbik, tilavet, hitabet: adlarını kendi ilim geleneğimizden alan, süreç bileşenleriyle çağdaş beceri diline çevrilmiş beceriler. Modelin en yerli sayfası." },
  { kis: "YDAB", ad: "Yabancı Dil", ek: "Ek-10", renk: "#5FA8D3", simge: "kure",
    ozet: "Alımlayıcı beceriler, üretici beceriler ve bunların tamamlayıcısı olan destekleyici beceriler. Aralarında sarmal, bütüncül ve etkileşimli bir ilişki vardır.",
    gruplar: [["Alımlayıcı", ["Dinleme/İzleme-Anlamlandırma", "Okuma-Anlamlandırma"]], ["Üretici", ["Konuşma-Anlatma", "Yazma-Anlatma"]], ["Destekleyici (YDDB)", ["Dil Bilgisi Seçme-Kullanma", "Sözcük Seçme-Kullanma", "Sesletim Seçme-Kullanma"]]],
    dunya: "Avrupa Dilleri Ortak Çerçevesi (CEFR): “receptive” ve “productive” beceriler.",
    ozgun: "Dil bilgisi, sözcük ve sesletim ayrı birer “konu” değil, “seçme-kullanma” becerisi olarak yazılmıştır. Üç yaklaşım: bütüncül, yarı bütüncül/yarı tümevarımsal, tümevarımsal." }
];

MV.bilgiTurleri = [
  { ad: "Disipline özgü bilgi", en: "Disciplinary knowledge", soru: "Bu alanın temel taşları ne?",
    tanim: "Öğrencilerin dünyayı anlamasına ve diğer bilgi türlerini içselleştirmesine olanak sağlayan; disipline özgü genelleme, ilke, anahtar kavramlar ve sembollere yönelik geliştirilen derin bir anlayışı kapsamaktadır.",
    ornek: "“Su 100 °C'de kaynar”, “özne ile yüklem uyumludur”." },
  { ad: "Disiplinler arası bilgi", en: "Interdisciplinary knowledge", soru: "Bu bilgi başka hangi alana değiyor?",
    tanim: "Bir disiplinin konu ve kavramlarını farklı disiplinlerin konu ve kavramları ile ilişkilendirmeyi ifade etmektedir.",
    ornek: "Oran-orantı hem matematikte hem haritada hem müzikte hem mutfakta." },
  { ad: "Epistemik bilgi", en: "Epistemic knowledge", soru: "Uzmanı bunu nasıl bilir?",
    tanim: "Alan uzmanlarının nasıl çalıştığını ve düşündüğünü anlamaya yardımcı olan bilgi kümesidir.",
    ornek: "Bir tarihçi belgeye nasıl bakar? Bir kimyager sonucundan nasıl emin olur?" },
  { ad: "İşlemsel bilgi", en: "Procedural knowledge", soru: "Nasıl yapılır?",
    tanim: "Bir şeyin yapılma sürecini, bir hedefe ulaşmak için gerçekleştirilen eylem adımlarını anlamayı sağlayan bilgi türüdür.",
    ornek: "Bölme işleminin adımları, mikroskobu ayarlama sırası." }
];

/* Sosyal-duygusal öğrenme becerileri: üst bilgi (tanım ve süreç bileşenleri veri-ek.js'te) */
MV.sdbMeta = {
  "SDB1.1": { en: "Self-awareness", casel: "CASEL: Self-awareness" },
  "SDB1.2": { en: "Self-regulation", casel: "CASEL: Self-management" },
  "SDB1.3": { en: "Self-reflection", casel: "CASEL'de ayrı bir başlık değildir; modele özgü vurgudur" },
  "SDB2.1": { en: "Communication", casel: "CASEL: Relationship skills" },
  "SDB2.2": { en: "Collaboration", casel: "CASEL: Relationship skills" },
  "SDB2.3": { en: "Social awareness", casel: "CASEL: Social awareness" },
  "SDB3.1": { en: "Adaptation", casel: "CASEL'de ayrı bir başlık değildir; OECD sosyal-duygusal beceri araştırmasındaki “adaptability” ile akraba" },
  "SDB3.2": { en: "Flexibility", casel: "CASEL'de ayrı bir başlık değildir; “resilience / cognitive flexibility” alanyazınıyla akraba" },
  "SDB3.3": { en: "Responsible decision-making", casel: "CASEL: Responsible decision-making" }
};
MV.sdbGruplar = [
  { kod: "SDB1", ad: "Benlik Becerileri", en: "Self skills", renk: "#C9A24B",
    tanim: "Kişinin ihtiyacı olan kişisel kaynakları geliştirerek kullanabilmesini ifade etmekte ve bu açıdan kendiliği ve kişiliği ile ilgili süreçleri yakından ilgilendirmektedir." },
  { kod: "SDB2", ad: "Sosyal Yaşam Becerileri", en: "Social life skills", renk: "#1C9A9A",
    tanim: "Kişinin toplumsal hayata etkin olarak katılabilmek ve günlük hayatta karşılaştığı problemlerin üstesinden gelebilmek için kullandığı becerileri ifade etmektedir ve bu açıdan kişinin toplumsal yönü ile ilişkilidir." },
  { kod: "SDB3", ad: "Ortak/Birleşik Beceriler", en: "Common / combined skills", renk: "#C4472F",
    tanim: "Benlik becerileri ile sosyal yaşam becerilerinin kesişim noktasında yer almaktadır. Bu sayede birey, becerilerin hem kişisel hem de toplumsal yönünden beslenmektedir." }
];

/* Erdem-Değer-Eylem: değerlerin alanı, İngilizce karşılığı */
MV.degerMeta = {
  D1: { en: "Justice", alan: "cati" }, D14: { en: "Respect", alan: "cati" }, D16: { en: "Responsibility", alan: "cati" },
  D3: { en: "Diligence", alan: "insan" }, D8: { en: "Privacy", alan: "insan" }, D10: { en: "Humility", alan: "insan" },
  D12: { en: "Patience", alan: "insan" }, D13: { en: "Healthy living", alan: "insan" }, D17: { en: "Thrift", alan: "insan" },
  D2: { en: "Family unity", alan: "toplum" }, D4: { en: "Friendship", alan: "toplum" }, D6: { en: "Honesty", alan: "toplum" },
  D11: { en: "Freedom", alan: "toplum" }, D15: { en: "Love", alan: "toplum" }, D19: { en: "Patriotism", alan: "toplum" }, D20: { en: "Benevolence", alan: "toplum" },
  D5: { en: "Sensitivity / care", alan: "cevre" }, D7: { en: "Aesthetics", alan: "cevre" }, D9: { en: "Compassion", alan: "cevre" }, D18: { en: "Cleanliness", alan: "cevre" }
};
MV.degerAlanlari = [
  { kod: "cati", ad: "Çatı Değerler", hedef: "Diğer bütün değerlerle yoğun kesişim noktaları olan değer yapıları", en: "Overarching values", renk: "#C9A24B" },
  { kod: "insan", ad: "Huzurlu İnsan", hedef: "Kişisel hayat açısından önemli olan değerler", en: "The person at peace", renk: "#1C9A9A" },
  { kod: "toplum", ad: "Huzurlu Aile ve Toplum", hedef: "Aile ve sosyal çevre alanındaki değerler", en: "Family and society at peace", renk: "#C4472F" },
  { kod: "cevre", ad: "Yaşanabilir Çevre", hedef: "Fiziksel çevre alanındaki değerler", en: "A liveable environment", renk: "#6FBF8F" }
];

/* Sistem okuryazarlığı: altı bütünleşik beceri (ana metindeki tablo, aynen) */
MV.sistem = [
  { ad: "Sistemin Parçalarını Belirleme", sb: ["Sistem parçalarının farkında olmak", "Sistem parçalarını tanımlamak"] },
  { ad: "Sistemi ve Bileşenlerini Çözümleme", sb: ["Sistem parçaları arasındaki ilişkileri anlamak", "Sistem parçaları arasındaki geri bildirim mekanizmalarını anlamak", "Sistem içerisinde yer alan doğrusal ve doğrusal olmayan bağlantıları tanımlamak", "Sistemler arasındaki ilişkileri belirlemek"] },
  { ad: "Sistemi Yapılandırma", sb: ["Mevcut sistemi inceleyerek hiyerarşik, nedensel ya da mantıksal ilişkiler ortaya koymak", "Mevcut sistemle ilgili öz bilgisiyle elde ettiği ilişkilere dayalı unsurlardan uyumlu bir bütün oluşturmak/ortaya koymak"] },
  { ad: "Sistem Davranışlarını Tahmin Eden Araçları Oluşturma/Seçme/Kullanma", sb: ["Sistemin davranışlarını tahmin etmeye yönelik hesaplamalar yapmak", "Sistemin davranışlarını tahmin etmeye yönelik modellemeler/simülasyonlar yapmak", "Geliştirilen araçlarla sistemin davranışlarını tahmin etmeye yönelik yargıda bulunmak"] },
  { ad: "Sistemdeki Problemleri Çözme", sb: ["Sistemle ilgili problemi yapılandırmak", "Sistemle ilgili problemi özetlemek", "Sistemle ilgili problemin çözümüne yönelik gözleme dayalı/mevcut bilgiye/veriye dayalı tahmin etmek", "Sistemle ilgili problemin çözümüne yönelik önermeler üzerinden akıl yürütmek", "Sistemle ilgili problemin çözümüne ilişkin yansıtmada/değerlendirmede bulunmak"] },
  { ad: "Sistemlerin Sürdürülebilirliği İçin Geliştirdiği Çözüm Önerilerini Eyleme Dönüştürme", sb: ["Sistemler için geliştirdiği çözüm önerilerini eyleme dönüştürmek için plan yapmak", "Belirlediği eylem planının olası çıktılarının etkilerini belirlemek için farklı taraflarla sosyal etkileşimlerde bulunmak", "Sosyal etkileşimler sonucunda düzenlediği eylem planını uygulamak", "Eylemlerinin sonuçlarının bireysel ve sistemsel değişikliklere olan etkilerini değerlendirmek", "Eylemleri ile sistem değişimini başlatmak ve güçlendirmek"] }
];

/* Okuryazarlıklar: İngilizce karşılık, dünyadaki akraba, düzey yerleşimi (Ortak Metin s. 40) */
MV.obMeta = {
  OB1: { en: "Information literacy", dunya: "UNESCO Medya ve Bilgi Okuryazarlığı; ACRL çerçevesi", F: ["OB1.1"], I: ["OB1.2", "OB1.3"], E: ["OB1.5", "OB1.4"], renk: "#5FA8D3" },
  OB2: { en: "Digital literacy", dunya: "AB DigComp 2.2 (Dijital Yetkinlik Çerçevesi)", F: ["OB2.1", "OB2.2"], I: ["OB2.3", "OB2.4", "OB2.5"], E: ["OB2.6", "OB2.7", "OB2.8", "OB2.9"], renk: "#7FD6CF" },
  OB3: { en: "Financial literacy", dunya: "OECD/INFE çekirdek yetkinlikleri; PISA finansal okuryazarlık", F: ["OB3.1"], I: ["OB3.1", "OB3.2", "OB3.5", "OB3.3"], E: ["OB3.3", "OB3.4"], renk: "#C9A24B" },
  OB4: { en: "Visual literacy", dunya: "Görsel okuryazarlık alanyazını (Debes, 1969); ACRL görsel okuryazarlık standartları", F: ["OB4.1"], I: ["OB4.2", "OB4.4"], E: ["OB4.4", "OB4.3"], renk: "#B98BD9" },
  OB5: { en: "Cultural literacy", dunya: "UNESCO kültürler arası yetkinlikler; AB “cultural awareness and expression”", F: ["OB5.1"], I: ["OB5.3"], E: ["OB5.2"], renk: "#D98A6A" },
  OB6: { en: "Civic literacy", dunya: "IEA ICCS (Uluslararası Yurttaşlık Eğitimi Araştırması); Avrupa Konseyi demokratik kültür yetkinlikleri", F: ["OB6.1"], I: ["OB6.2"], E: ["OB6.2", "OB6.3", "OB6.4"], renk: "#E05A4A", not: "“Vatandaşlık Hak ve Sorumluluklarını Kullanma” Ek-13 tablosunda yer alır; s. 40'taki görselde geçmez." },
  OB7: { en: "Data literacy", dunya: "Veri okuryazarlığı çerçeveleri; OECD 2030'da çekirdek temel", F: ["OB7.1"], I: ["OB7.2", "OB7.3", "OB7.4", "OB7.5"], E: ["OB7.6", "OB7.7", "OB7.8", "OB7.9"], renk: "#1C9A9A" },
  OB8: { en: "Sustainability literacy", dunya: "UNESCO Sürdürülebilir Kalkınma için Eğitim (ESD); AB GreenComp", F: ["OB8.1", "OB8.2"], I: ["OB8.3", "OB8.4", "OB8.5"], E: ["OB8.6", "OB8.7", "OB8.8"], renk: "#6FBF8F" },
  OB9: { en: "Arts literacy", dunya: "ABD National Core Arts Standards “artistic literacy”", F: ["OB9.1"], I: ["OB9.2", "OB9.3"], E: ["OB9.4"], renk: "#E9D59A" }
};
MV.obDuzeyler = [
  { kod: "F", ad: "Farkındalık", en: "Awareness", tanim: "Okuryazarlık türünde geçen temel bilgi, terim, kavram ve olguları tanımlama, anlama, bunların farkında olma ve duyarlılık göstermeye yönelik düzey." },
  { kod: "I", ad: "İşlevsellik", en: "Functionality", tanim: "Öğrencilerin bu bilgi, terim, kavram ve olgulara yönelik bütüncül ilişkiyi fark etmelerine yönelik düzey." },
  { kod: "E", ad: "Eylemsellik", en: "Agency / action", tanim: "Edinilen bilgilere yönelik öğrencilerin eyleme geçeceği düzey." }
];

MV.kanitlar = ["Öğrenci portfolyoları", "Ödevler", "Projeler", "Performans görevleri", "Sunumlar", "Kontrol listeleri", "Sınavlar", "Gözlem ve görüşme formları", "Öğrenci anketleri", "Rol yapma", "Grup çalışması", "Ölçekler", "Mezun anketleri", "Sınıf içi tartışmalar", "Öz/akran/grup değerlendirmeleri", "Yansıtma yazıları"];

MV.olcmeIlkeleri = [
  "Ölçme ve değerlendirme uygulamalarında öğretmenler, geliştirmek istedikleri bilgi ve becerilere odaklanmalıdır. Bilgi ve becerilerin ölçme ve değerlendirme süreci ölçülmek istenen yapıya bağlı olarak belirlenmelidir. Geliştirilecek ölçme araçları, öğretim programlarında tanımlanan öğrenme çıktılarının süreç bileşenlerini yoklayacak şekilde aşamalı olmalıdır.",
  "Öğrencilerin yetenek farklılıkları, özel gereksinimleri, öğrenme profilleri göz önünde bulundurularak ölçme ve değerlendirme yöntemleri çeşitlendirilmeli ve öğrenciler çok yönlü değerlendirilmelidir.",
  "Öğretim süreci devam ederken öğrencinin öğrenmesi sürekli olarak takip edilmeli, öğrenciye hem geri bildirim verilmeli hem de öğrenciden geri bildirim alınarak öğretim tasarımında düzenlemeler yapılmalıdır.",
  "Paydaşlar, etkili öğrenmenin bir özelliği olan öz düzenlemenin gelişimini desteklemek amacıyla yansıtıcı uygulamalara dâhil edilmelidir.",
  "Beceriye dayalı öğrenme çıktıları ölçülürken öğrencilere becerilerini gösterebilecekleri performans görevleri verilmelidir. Performans görevleri; gerçek hayatla ilişkili, bilginin transferine imkân sağlayan, öğrenci için anlamlı ve ilgi çekici olan, bireysel ilgi ve ihtiyaçlara göre farklılaşabilme konusunda esnekliğe imkân verecek şekilde belirlenmelidir.",
  "Her ünite/tema/öğrenme alanında en az bir tane performans görevinin verilmesi ve uygulanması esas alınmıştır.",
  "Değerlendirme kriterleri açık bir şekilde tanımlanmalıdır.",
  "Ölçme araçları ve değerlendirme süreçleri öğrencilere adil bir şekilde uygulanmalıdır.",
  "Öğretim tasarımı ve buna bağlı olarak ölçme ve değerlendirme yöntemleri gerektiğinde tekrar gözden geçirilmeli, esnek bir yaklaşım benimsenmelidir.",
  "Öğrencilerin aktif olarak ölçme ve değerlendirme süreçlerine katılımı sağlanmalıdır.",
  "Öğrenci gelişiminin takibi ve öğrencilerin ihtiyacına göre öğretim tasarımının bireyselleştirilmesi, mümkün olduğunca eğitim teknolojileri ve çevrim içi öğrenme platformları ile desteklenmelidir.",
  "Günümüzde değişen koşullar dikkate alındığında dijital teknolojilerin ölçme ve değerlendirme amacıyla kullanılması bir gerekliliktir. Dijital teknolojiler öğrencilerin kendilerini ifade etmelerini, bilgiye hızlı ulaşmalarını kolaylaştırmaktadır. Dijitalleşmeyle birlikte öğrenme yanında ölçme ve değerlendirme de bireyselleştirilmiş oyun ve senaryo tabanlı uygulamalarla zenginleştirilebilir. Özellikle performansa dayalı ölçme ve değerlendirme faaliyetlerinde dijital teknolojiler (simülasyon, senaryo oluşturma, eğitsel oyun vb.) kullanılabilir."
];

MV.ogrenmeIlkeleri = [
  "Öğrencinin aktif katılımını sağlayacak öğrenci merkezli etkinlikler temel alınır.",
  "Farklı öğrenci ihtiyaçlarını karşılayabilecek esnek ve zenginleştirilmiş öğrenme yaşantılarına dayanır.",
  "Derin öğrenmeyi sağlamak amacıyla anlamlı öğrenme bağlamları içinde gerçekleşir.",
  "Öğrencilerin bilgi ve becerilerini yapılandırması için araştırma ve sorgulamayı merkeze alır.",
  "Bilgi, beceri, eğilim ve değerleri birlikte kullanarak bütüncül gelişime odaklanır."
];

MV.yaklasimlar = [
  { ad: "Yaşantı temelli öğrenme", en: "Experiential learning", kim: "Dewey, Kolb",
    tanim: "Yaşantı temelli öğrenme, öğrenmeyi deneyimlerle şekillenen bir süreç olarak görür. Yaşantı temelli öğrenme sürecinde bilgi; değiştirilir, dönüştürülür ve deneyimlerle bağlantılı olarak yeniden yapılandırılır.",
    ayrinti: "Öğrenme, döngüsel bir süreç içinde deneyimlerin kavramsallaştırılması ve dönüştürülmesi yoluyla gerçekleşir. Öğrenci, bu döngünün kendisine uygun aşamasından başlayabilir.",
    ornek: "Önce fidanı dik, sonra “kök ne işe yarar?” diye konuş." },
  { ad: "Bağlam temelli öğrenme", en: "Context-based learning", kim: "Salters projeleri, REACT stratejisi",
    tanim: "Bilginin anlamlı ve gerçek yaşam durumlarını içeren bir yapı etrafında öğrenilmesini sağlamak üzere geliştirilmiş bir yaklaşımdır.",
    ayrinti: "Öğrencilerin ilgi ve deneyimleriyle ilişkili bir senaryo ya da örnek olay, öğrencinin bilgiyi yapılandırması için bir arayüz olarak kullanılır.",
    ornek: "Yüzde hesabını market fişindeki indirim üzerinden öğren." },
  { ad: "Proje temelli öğrenme", en: "Project-based learning (PBL)", kim: "Kilpatrick, Buck Institute (PBLWorks)",
    tanim: "Öğrencilerin farklı disiplinlerde öğrendikleri ön bilgileri sentezleyerek yeni bilgiyi yapılandırmalarını ve bu süreçte bilimsel araştırma basamaklarını kullanarak bir ürün oluşturmalarını odağa alan bir yaklaşımdır.",
    ayrinti: "Öğrenciler konu ve planlarını belirler, araştırır, ürün oluşturur; gelişimlerini izler, çözüm ve ürünlerini değerlendirirler.",
    ornek: "Okul bahçesine kuş yuvası: ölç, çiz, yap, as, gözle." },
  { ad: "Sorgulamaya dayalı öğrenme", en: "Inquiry-based learning", kim: "Dewey, Bruner, 5E modeli",
    tanim: "Bilginin öğrencilere sunulmasına değil öğrenciler tarafından bir sorgulama süreci içinde oluşturulmasına dayanır.",
    ayrinti: "Süreç bir soruyla başlar. Bu yaklaşımın uygulandığı sınıflar, yaşayan sınıflardır: öğrenciler sınıf içinde dolaşır, birbiriyle tartışır, materyaller oluşturur, araştırır ve sunum yaparlar.",
    ornek: "“Buz neden suda yüzer?” Cevabı öğretmen söylemez; deney söyler." },
  { ad: "İş birlikli öğrenme", en: "Cooperative learning", kim: "Johnson & Johnson, Slavin, Kagan",
    tanim: "Öğrencilerin kendileri ve birbirlerinin öğrenmesini en üst düzeye çıkarmak amacıyla küçük takımlar içinde birlikte çalışmalarını esas alan bir yaklaşımdır.",
    ayrinti: "Öğrenciler ortak bir amaç doğrultusunda etkileşime girer, birlikte çalışır, birbirlerinden öğrenirler.",
    ornek: "Dört kişilik grupta herkes bir parçanın uzmanı; sonra birbirine öğretir." }
];

MV.yasantiAkisi = [
  { ad: "Temel Kabuller", en: "Prerequisite knowledge", soru: "Öğrenci neyi bilerek geliyor?",
    tanim: "Öğrencilerin ünite/tema/öğrenme alanı ile ilgili ihtiyaç duyacağı ön öğrenmeler, öğretim programlarında temel kabuller olarak ifade edilmektedir.",
    ayrinti: "Kavram, ilke, genelleme, teorem gibi çeşitli şekillerde olabilir. Kazandırılacak becerinin içinde yer alan süreç bileşenleri ya da önceki beceriye ait süreç bileşenleri, temel kabullerin beceri boyutundaki yansımalarıdır.",
    dunya: "Ön koşul öğrenmeler (prerequisites); Ausubel: “Öğrenmeyi etkileyen en önemli etken, öğrencinin hâlihazırda bildiğidir.”" },
  { ad: "Ön Değerlendirme Süreci", en: "Pre-assessment", soru: "Gerçekten biliyor mu? Neye ihtiyacı var?",
    tanim: "İlgili ünite, tema veya öğrenme alanı için gerekli olan bilgilerin ifade edildiği temel kabullere öğrencilerin sahip olup olmadığının nasıl değerlendirileceğini ifade eden bölümdür.",
    adimlar: ["Öğrenme ortamını fiziksel olarak düzenle", "Duygusal hazırlık ve motivasyon (sosyal-duygusal öğrenme becerilerinden yararlan)", "Zihinsel hazırlık: öğrenme çıktılarına odaklan", "Derse hazırlık: materyale erişim ve ön bilgi", "Öğrenci kendi hedefiyle öğrenme çıktısını karşılaştırsın"],
    ayrinti: "Amaçları: mevcut bilgi ve beceri düzeylerini belirlemek, öğrencilerin öğrenme çıktı ve beklentilerini anlamak, öğretim programının içeriğini özelleştirmek.",
    dunya: "Tanılayıcı değerlendirme (diagnostic / pre-assessment)." },
  { ad: "Köprü Kurma", en: "Bridging", soru: "Bildiği ile öğreneceği nasıl bağlanır?",
    tanim: "Öğrencilerin mevcut bilgi ve becerileri ile edinecekleri bilgi ve beceriler arasında bağlantı oluşturma sürecini ifade eder.",
    ayrinti: "Bunun yanında köprü kurma, sınıfta öğrenilen bilgi ve becerilerin günlük hayatla ilişkilendirilmesidir. Öğretmenler benzerlik ve metaforlardan, somut örneklerden, akran iş birliğinden ve günlük yaşam deneyimlerinden yararlanır. Köprü kurma, düşünme sürecini başlatıcı bir rol üstlenir.",
    dunya: "Ön düzenleyiciler (advance organizers, Ausubel); ön bilgiyi harekete geçirme (activating prior knowledge); öğrenmenin transferi." },
  { ad: "Öğrenme-Öğretme Uygulamaları", en: "Teaching & learning practices", soru: "Derste ne yaşanacak?",
    tanim: "Programın temel öğrenme yaklaşımları ile uyumlu şekilde, öğrenci merkezli bir anlayış çerçevesinde yapılandırılmaktadır.",
    ayrinti: "Öğrenci soruları, seçimleri ve özerkliği ön plandadır. Öğretmenler öğretici rolünün yanında rehber ve kolaylaştırıcıdır; öğrenme sürecini tasarlayan tasarım uzmanları olarak görülür.",
    dunya: "Öğrenci merkezli öğretim (learner-centred teaching); öğretmen “facilitator” ve “learning designer”." },
  { ad: "Farklılaştırma", en: "Differentiation", soru: "Herkes aynı yoldan mı gidecek?",
    tanim: "Öğrenme profilleri bakımından farklılık gösteren öğrencilere yönelik çeşitli zenginleştirme ve desteklemeye ilişkin öğrenme-öğretme yaşantılarını ifade eder.",
    ayrinti: "Zenginleştirme: akranlarından daha ileri düzeydeki öğrencilere genişletilmiş ve derinlemesine fırsatlar. Destekleme: daha fazla zaman ve tekrara ihtiyaç duyan öğrencilere ortam, içerik, süreç ve ürün bağlamında uyarlanmış yaşantılar.",
    dunya: "Farklılaştırılmış öğretim (differentiated instruction, Tomlinson)." }
];

MV.ortamlar = [
  ["Geleneksel fiziksel öğrenme ortamları", ["Sınıflar", "Laboratuvarlar", "Kütüphaneler", "Atölyeler"]],
  ["Çevrim içi öğrenme ortamları", ["Sanal sınıflar", "Eğitim portalleri", "Eğitim uygulamaları", "Web seminerleri"]],
  ["Sosyal öğrenme ortamları", ["Topluluk tabanlı öğrenme ortamları", "Kulüp ve organizasyonlar"]],
  ["Açık alan/sınıf dışı öğrenme ortamları", ["Doğal çevreler", "Sanatsal, bilimsel, kültürel ve sportif mekânlar"]],
  ["Sanal ve artırılmış gerçeklik tabanlı ortamlar", ["Sanal gerçeklik (VR)", "Artırılmış gerçeklik (AR)"]]
];

MV.farkIlkeleri = ["Esneklik", "Bireysel farklılıklara saygı", "Değişime açıklık", "Bireysel ve grup beklentileri dengesi", "Her öğrencinin kendi hızında ilerlemesi", "Sürekli, geliştirici (biçimlendirici) ve çeşitli değerlendirme yöntemleri"];

/* Zenginleştirme tablosu (aynen) */
MV.zenginlestirme = {
  "İçerik": [
    ["Soyutluk", "Bilgi seviyeleri (veri, kavram, genelleme, teori) arasında denge kurarak daha az veriye, daha çok soyut kavram ve genellemeye odaklanılmalı."],
    ["Karmaşıklık", "Teori ve genellemeler; soyut kavramları, ilişkileri ve disiplinler arası bağlantıları kapsamalı."],
    ["Çeşitlilik", "Öğretim programının dışındaki konu, ders ve disiplinlere yer verilmeli."],
    ["Organizasyon", "İçerik, temel kavramlar ve disiplinler arası bağlantılar etrafında düzenlenmeli."],
    ["Seçkin Kişiler", "Önemli kişilikler ve dehâlar üzerine yoğunlaşılarak öğrencilere bu kişilerle ilgili çalışma fırsatları sunulmalı."],
    ["Yöntemler", "Araştırma yöntemleri öğretilmeli ve bu yöntemler pratik uygulamalarla desteklenmeli."],
    ["Ekonomiklik", "Program içeriğinde zaman ve kaynaklar etkin bir şekilde kullanılmalı."]
  ],
  "Süreç": [
    ["Üst Düzey Düşünme", "Problem çözme, karar verme, eleştirel düşünme gibi üst düzey düşünme becerileri ön plana çıkarılmalı."],
    ["Açık Uçluluk", "Birden fazla çözüm yolu sunan problemlere odaklanılmalı."],
    ["Keşifçi Öğrenme", "Gözlem, deney, veri toplama gibi keşifçi öğrenme etkinliklerine yer verilmeli."],
    ["Akıl Yürütme", "Öğrenme çıktıları, akıl yürütme becerilerini geliştirmeyi hedeflemeli."],
    ["Seçimde Özgürlük", "Öğrencilere öğrenme yollarını seçme özgürlüğü tanınmalı."],
    ["Süreç Çeşitlendirmesi", "Farklı öğrenme-öğretme yöntemleri kullanılmalı."],
    ["Araştırma Yöntemleri", "Araştırma becerileri öğretilmeli ve bu beceriler uygulamalı olarak sunulmalı."],
    ["Öğretim Hızı", "Anlatım kısa tutulmalı ve tekrarlardan kaçınılmalı."],
    ["Grup Etkileşimi", "Akran öğretimi ve grup çalışmalarını destekleyen etkinliklere yer verilmeli."]
  ],
  "Ürün": [
    ["Gerçek Hayat Problemleri", "Gerçek ve ilgi çekici problemlere odaklanılmalı."],
    ["Gerçek Alıcı Kitle", "Projeler, gerçek hedef kitlelere sunulmalı."],
    ["Ürün Değerlendirmesi", "Değerlendirmeler, profesyonel ürün kriterlerine göre yapılmalı."],
    ["Sentez Ürün", "Yaratıcı ve orijinal ürünlere odaklanılmalı."],
    ["Üründe Çeşitlilik", "Ürün çeşitliliği teşvik edilmeli."],
    ["Dönüşümler", "Mevcut ürünler, yeni bağlamlarda kullanılmalı ve değiştirilmeli."]
  ],
  "Öğrenme Ortamı": [
    ["Ortamın Tanımı ve Önemi", "Öğrenme ortamı, öğrencilere etkileşim ve öğrenme fırsatları sunan alanlar olarak tanımlanmalı ve tasarlanmalı."],
    ["Tercihler", "Öğrencilerin öğrenme profilleri ve ortam tercihleri çeşitlidir ve bu tercihler değişken olmalı."],
    ["Öğrenen Merkezli Ortamlar", "Öğrencilerin kendi fikir ve ilgilerini keşfetmelerine olanak tanıyan, öğretmenin yönlendirici rolü üstlendiği öğrenci odaklı ortamlar oluşturulmalı."]
  ]
};

/* Destekleme tablosu (aynen): [Öğrenme İçin Evrensel Tasarım İlkeleri, Bireyselleştirme Ögeleri] */
MV.destekleme = {
  "İçerik": [
    ["Sesli kitaplar ve alt yazılı videolar kullanarak içeriği çeşitli formatlarda sunun.", "İçeriği küçük parçalara bölerek sunun ve her bir kavramı adım adım açıklayın."],
    ["Ortalamanın gerisinde olan öğrenciler için özelleştirilmiş okuma materyalleri sağlayın.", "Görsel ve işitsel materyallerle dersleri zenginleştirin."],
    ["İçeriği anlamayı kolaylaştırmak için simgeler ve görsel ipuçları kullanın.", "Öğrencilerin kendi hızlarında ilerlemelerine olanak tanıyan etkileşimli öğrenme araçları kullanın."]
  ],
  "Süreç": [
    ["Öğrencilere kendi öğrenme hızlarında ilerleme fırsatı sunun.", "Öğrenme sürecini oyunlaştırarak öğrencilerin motivasyonunu artırın."],
    ["Öğrenme materyallerine erişimde esneklik sağlayın (dijital kopyalar, interaktif uygulamalar vb.).", "Akran geri bildirimi ve iş birlikçi öğrenme fırsatları sağlayarak öğrencilerin birbirlerinden öğrenmelerini teşvik edin."],
    ["Bireyselleştirilmiş öğrenme planları oluşturun ve her öğrencinin bireysel ihtiyaçlarına uygun hedefler belirleyin.", "Basamaklandırılmış talimatlar ve kontrol listeleri kullanarak öğrencilere yapılandırılmış rehberlik sunun."]
  ],
  "Ürün": [
    ["Öğrencilere proje, sunum veya sözlü sınav gibi farklı görev tamamlama seçenekleri sunun.", "Öğrencilere kendi hedeflerini belirleme ve kendi çalışmalarını değerlendirme fırsatları sunun."],
    ["Uygun değerlendirme yöntemleri kullanın (uzatılmış zaman, alternatif ölçme ve değerlendirme biçimleri vb.).", "Öğrenme sürecinde kendi ilerlemelerini görselleştirebilecekleri portfolyolar oluşturmalarına yardımcı olun."],
    ["Geri bildirim ve değerlendirmelerde çoklu ortamlar kullanın (sözlü, yazılı, görsel vb.).", "Değerlendirmelerde çeşitliliği sağlayın (yaratıcı projeler, uygulamalı görevler vb.)."]
  ],
  "Öğrenme Ortamı": [
    ["Erişilebilir teknoloji araçları (ekran okuyucular, özel klavyeler vb.) sağlayın.", "Sınıf içinde belirli görev ve etkinlikler için açık ve düzenli alanlar oluşturun."],
    ["Sınıf içinde rahat edebilecekleri bir düzen oluşturun.", "Grup çalışmaları ve akran öğrenimi için alanlar oluşturarak sosyal etkileşimi teşvik edin."],
    ["Sessiz çalışma alanları ve bireysel çalışma seçenekleri sunun.", "Yapılandırılmış günlük bir rutin oluşturun."]
  ]
};

MV.programDisi = [
  { ad: "Bireysel gelişim", metin: "Öğrencilere ilgi ve yeteneklerini keşfetme, öz güven oluşturma ve güçlü bir şahsiyet geliştirme fırsatları sunar." },
  { ad: "Zihinsel gelişim", metin: "Program dışı etkinliklere katılmak; karar vermeyi, eleştirel düşünmeyi ve problem çözmeyi geliştirir." },
  { ad: "Sosyal-duygusal gelişim", metin: "Öğrenciler bir takımın parçası olarak çalışmayı, birlikte daha iyi yaşamayı, çatışmaları çözmeyi ve saygılı bir şekilde iletişim kurmayı öğrenirler." },
  { ad: "Fiziksel gelişim", metin: "Kazandıkları becerileri hayat boyu yerine getirmeleri ve sağlıklı bir hayat tarzı benimsemeleri yönünde teşvik eder." },
  { ad: "Ahlaki gelişim", metin: "Öğrencilere birlikte çalışma, merhamet, dayanışma, adil rekabet, yardımlaşma gibi ahlaki değerleri deneyimleme ve içselleştirme fırsatı sunar." }
];

MV.yansitmaKaynaklari = ["Görüşme formları", "Öz değerlendirme formları", "Anekdot kayıtları", "Günlükler", "Münazara", "Zümre ve şube öğretmenler kurulu raporları", "Öğretmenler kurulu raporları", "Gelişim dosyaları", "Mikro öğretim değerlendirmeleri", "Ders raporları"];

/* Program yapısı: bir ünitenin anatomisi. esnek:true olanlar her iki yapıda da yer alır */
MV.programYapisi = [
  { ad: "Ünite/Tema/Öğrenme Alanı", esnek: true, tanim: "Ünitenin/temanın/öğrenme alanının adını ifade eder.", not: "Altında: “Bu ünitede/temada/öğrenme alanında … amaçlanmaktadır.”" },
  { ad: "Ders Saati", esnek: true, tanim: "Ünitenin/temanın/öğrenme alanının işleneceği süreyi ifade eder." },
  { ad: "Alan Becerileri", esnek: true, tanim: "Disipline özgü şekilde yapılandırılan becerileri ifade eder." },
  { ad: "Kavramsal Beceriler", esnek: true, tanim: "Karmaşık bir süreç gerektirmeden edinilen ve gözlenebilen temel beceriler ile soyut fikirleri ve karmaşık süreçleri eyleme dönüştürürken zihinsel faaliyetlerin bir ürünü olarak işe koşulan bütünleşik ve üst düzey düşünme becerilerini ifade eder." },
  { ad: "Eğilimler", esnek: true, tanim: "Öğrenme-öğretme sürecinde ilişkilendirilen sahip olunan becerilerin niyet, duyarlılık, isteklilik ve değerlendirme ögeleri doğrultusunda gerekli durumlarda nasıl kullanıldığı ile ilgili zihinsel örüntüleri ifade eder." },
  { ad: "Programlar Arası Bileşenler", esnek: true, tanim: "Öğrenme-öğretme sürecinde ilişkilendirilen sosyal-duygusal öğrenme becerilerini, değerleri ve okuryazarlık becerilerini ifade eder.",
    alt: [["Sosyal-Duygusal Öğrenme Becerileri", "Duyguları yönetmek, empati yapmak, destekleyici ilişkiler kurmak ve sağlıklı bir benlik geliştirmek için gerekli bilgi, beceri ve eğilimler bütününü ifade eder."], ["Değerler", "İnsani değerlerle birlikte millî ve manevi değerleri ifade eder."], ["Okuryazarlık Becerileri", "Yeni durumlara uyum sağlamayı, değişimi fark etmeyi ve gelişen teknolojik yenilikleri günlük hayatta uygulamayı sağlayan becerileri ifade eder."]] },
  { ad: "Disiplinler Arası İlişkiler", esnek: false, tanim: "Birbirleriyle bağlantılı farklı disiplinlere ait bilgi ve becerilerin ilişkilendirilmesini ifade eder." },
  { ad: "Beceriler Arası İlişkiler", esnek: true, tanim: "Öğrenme çıktılarında doğrudan kullanılmayan ancak öğrenme-öğretme yaşantılarında bu becerilerle ilişkilendirilerek kullanılan kavramsal becerileri ifade eder." },
  { ad: "Öğrenme Çıktıları ve Süreç Bileşenleri", esnek: true, tanim: "Öğrenme yaşantıları sonunda öğrenciye kazandırılması amaçlanan bilgi, beceri ve becerilerin süreç bileşenlerini ifade eder." },
  { ad: "İçerik Çerçevesi", esnek: true, tanim: "Öğrenme sürecinde ele alınan bilgi kümesini (bölüm/konu/alt konuya ilişkin sınırları) ifade eder.",
    alt: [["Genellemeler/İlkeler/Anahtar Kavramlar/Semboller vb.", "Disipline ait başlıca genelleme, ilke, anahtar kavramlar, sembolleri vb. ifade eder."]] },
  { ad: "Öğrenme Kanıtları (Ölçme ve Değerlendirme)", esnek: false, tanim: "Öğrenme çıktılarının değerlendirilmesi ile uygun ölçme ve değerlendirme araçlarını ifade eder." },
  { ad: "Öğrenme-Öğretme Yaşantıları", esnek: false, tanim: "Öğrenme çıktıları, eğilim, programlar arası bileşenler ve öğrenme kanıtları arasında kurulan ve anlamlı ilişkilere dayanan öğrenme-öğretme sürecini ifade eder.",
    alt: [["Temel Kabuller", "Önceki öğrenme-öğretme süreçlerinden getirildiği kabul edilen bilgi ve becerileri ifade eder."], ["Ön Değerlendirme Süreci", "Yeni bilgi ve becerilerin öğrenilmesi için sahip olunması gereken ön bilgileri ve/veya becerileri ifade eden temel kabullerin değerlendirilmesi ile öğrenme sürecindeki ilgi ve ihtiyaçların belirlenmesini ifade eder."], ["Köprü Kurma", "Mevcut bilgi ve beceriler ile edinilecek bilgi ve beceriler arasında bağlantı oluşturma sürecinin yanı sıra edinilecek bilgi ve beceriler ile günlük hayat deneyimleri arasında bağ kurmayı ifade eder."], ["Öğrenme-Öğretme Uygulamaları", "Hedeflenen öğrenci profili ve temel öğrenme yaklaşımları ile uyumlu öğrenme-öğretme yaşantılarının hayata geçirildiği uygulamaları ifade eder."]] },
  { ad: "Farklılaştırma", esnek: false, tanim: "Öğrenme profilleri bakımından farklılık gösteren öğrencilere yönelik çeşitli zenginleştirme ve desteklemeye ilişkin öğrenme-öğretme yaşantılarını ifade eder.",
    alt: [["Zenginleştirme", "Akranlarından daha ileri düzeydeki öğrencilere genişletilmiş ve derinlemesine öğrenme fırsatları sunan, onların bilgi ve becerilerini geliştiren öğrenme-öğretme yaşantılarını ifade eder."], ["Destekleme", "Öğrenme sürecinde daha fazla zaman ve tekrara ihtiyaç duyan öğrencilere ortam, içerik, süreç ve ürün bağlamında uyarlanmış öğrenme-öğretme yaşantılarını ifade eder."]] },
  { ad: "Öğretmen Yansıtmaları", esnek: true, tanim: "Öğretmenin ve programın güçlü ve iyileştirilmesi gereken yönlerinin öğretmenlerin kendileri tarafından değerlendirilmesini ifade eder." }
];
