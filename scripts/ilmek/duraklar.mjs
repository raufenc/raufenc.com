// İlmek İlmek Maarif: yolculuk verisi (sorular, oyunlar, dünya karşılaştırması). kur.mjs bunu veri.js'e yazar.
export const KOK = [
 ['mârifet','bilmek, tanımak','Bir şeyi ötekilerden ayıracak kadar yakından tanımaktır. Maarif bunun çoğuludur.'],
 ['irfan','derinden tanıyış','Bilginin kalbe inmiş hâli. "İrfan sahibi" dediğimiz kişi okuduğunu yaşar.'],
 ['ârif','tanıyan kişi','İrfan sahibi. "Ârife tarif gerekmez" sözünde aynı kök iki kere geçer.'],
 ['tarif','tanıtmak','Bir şeyi başkasına tanıtmak. Öğretmenin günde yüz kere yaptığı iş.'],
 ['itiraf','tanıyıp kabul etmek','Kendi hatasını tanımak. Öz değerlendirmenin başladığı yer.'],
 ['örf','herkesin tanıdığı','Toplumun ortaklaşa tanıyıp benimsediği güzel âdet.'],
 ['mâruf','iyiliği bilinen','Herkesçe tanınan ve beğenilen iyilik.'],
 ['maarif','bilgiyle olgunlaştırma işi','Hepsi bu kelimede buluşur: tanımak, tanıtmak, kendini bilmek ve iyiliği yaşatmak.'],
];
export const DENGE = [
 ['Madde','Mana','Yalnız madde: her şeyi var, niçin yaşadığını bilmiyor.','Yalnız mana: niyeti güzel, elinden iş gelmiyor.','Denge: dünyasını imar ederken gayesini unutmuyor.'],
 ['Akıl','Duygu','Yalnız akıl: hesabı doğru, kırdığı kalbin farkında değil.','Yalnız duygu: kalbi sıcak, kararı bulanık.','Denge: düşünerek seviyor, severek düşünüyor.'],
 ['Nefis','Vicdan','Yalnız nefis: istediğini yapıyor, sonra pişman oluyor.','Nefsini hiç tanımayan: kendini suçlamaktan adım atamıyor.','Denge: isteğini biliyor, dizginini vicdanına veriyor.'],
 ['İnsan','Toplum','Yalnız ben: özgür ama yalnız.','Yalnız kalabalık: kabul görüyor ama kendi sesi yok.','Denge: hem kendisi hem bizden biri.'],
 ['Zaman','Mekân','Yalnız zaman: hep dünü veya yarını düşünüyor, bulunduğu yeri görmüyor.','Yalnız mekân: bugünün köşesine sıkışmış, geçmişi ve geleceği yok.','Denge: nereden geldiğini biliyor, durduğu yeri güzelleştiriyor.'],
];
export const PROFIL = [
 ['ahlakli','Adil · Başkalarının haklarına saygı duyan · Tabiata ve toplumsal sorunlara duyarlı · Güvenilir · Saygılı · Doğru · Dürüst','Principled'],
 ['bilge','Bağımsız ve özgür düşünen · Belagat sahibi · Bilgilerini paylaşan · İlme ulaşan · Estetik duyarlılık sahibi','Knowledgeable, Reflective'],
 ['cesaretli','Yiğit ve mert · Risk alan · İnisiyatif alan · Öfkesini kontrol eden · Destekleyici · Girişimci','Risk-takers'],
 ['estetik-p','Güzelliğe duyarlı · Olgun · Seçici · Zarif · Ölçülü · Sanatsal yeteneklerini bilen ve kullanan',''],
 ['iradeli','Kararlı ve iddialı · Tutarlı · İlkeli · Kendine güvenen · Öfkesini kontrol eden · Sorumluluk alan',''],
 ['merhametli','Şefkatli · Affedici · İyiliksever · Yardımsever · Paylaşımcı · Sevecen','Caring'],
 ['saglikli','Sağlıklı beslenen · Düzenli uyuyan ve dinlenen · Düzenli spor ve egzersiz yapan · Temiz · Bağımlılıktan kaçınan ve bağımlılıkla mücadele eden · Manevi sağlığını koruyan','Balanced'],
 ['sorgulayici','Meraklı · Eleştirel düşünen · Araştırmacı · Esnek · İş birliği yapan · Problem çözen','Inquirers, Thinkers, Open-minded'],
 ['uretken','Hayal ve hedefleri olan · Çalışkan · Öğrenmeye istekli · Azimli ve sabırlı · İletişime ve dayanışmaya açık · Yaratıcı',''],
 ['vatansever','Bayrağını seven · Türkçeye sahip çıkan · Vatanını, milletini seven ve savunan · Gelişmiş bir devlet bilincine sahip olan · Ülke çıkarlarını üstün tutan · Vatandaşlık hak ve sorumluluklarını bilen · Millî kültürüne ve manevi değerlere bağlı',''],
];
// Çıktı tezgâhı: n yalın, i -i hâli, g -in hâli, e -e hâli
export const KONU = [
 {n:'Su döngüsü',i:'Su döngüsünü',g:'Su döngüsünün',e:'Su döngüsüne'},
 {n:'İpek Yolu',i:'İpek Yolu’nu',g:'İpek Yolu’nun',e:'İpek Yolu’na'},
 {n:'Mimar Sinan’ın eserleri',i:'Mimar Sinan’ın eserlerini',g:'Mimar Sinan’ın eserlerinin',e:'Mimar Sinan’ın eserlerine'},
 {n:'Deprem',i:'Depremi',g:'Depremin',e:'Depreme'},
 {n:'Sosyal medya haberleri',i:'Sosyal medya haberlerini',g:'Sosyal medya haberlerinin',e:'Sosyal medya haberlerine'},
 {n:'Aile bütçesi',i:'Aile bütçesini',g:'Aile bütçesinin',e:'Aile bütçesine'},
];
export const CIKTI = [
 {k:'kb2-4',ad:'Çözümleme',b:'{i} çözümleyebilme',s:['{g} parçalarını belirler.','{g} parçaları arasındaki ilişkileri belirler.']},
 {k:'kb2-3',ad:'Özetleme',b:'{i} özetleyebilme',s:['{n} ile ilgili çözümleme yapar.','{n} ile ilgili sınıflandırma yapar.','{i} kendi cümleleriyle aktarır.']},
 {k:'kb2-8',ad:'Sorgulama',b:'{i} sorgulayabilme',s:['{n} ile ilgili merak ettiği konuyu tanımlar.','{n} hakkında sorular sorar.','{n} hakkında bilgi toplar.','Topladığı bilgilerin doğruluğunu değerlendirir.','Topladığı bilgiler üzerinden çıkarım yapar.']},
 {k:'kb2-17',ad:'Değerlendirme',b:'{i} değerlendirebilme',s:['{e} ilişkin ölçüt belirler.','{e} ilişkin ölçme yapar.','Ölçme sonuçlarını belirlediği ölçütlerle karşılaştırır.','Karşılaştırmalarına ilişkin yargıda bulunur.']},
 {k:'kb3-3',ad:'Eleştirel düşünme',b:'{n} hakkında eleştirel düşünebilme',s:['{i} sorgular.','{n} ile ilgili akıl yürütür.','{n} hakkında akıl yürütmeyle ulaştığı çıkarımları yansıtır.']},
];
// Eylemden erdeme: [günlük davranış, eylem kodu, resmî eylem ifadesi, değer id, halka]
export const EYLEM = [
 ['Söz kesmeden dinlemek','D14.1.2','Söz hakkı vermek, söz kesmemek, etkin dinlemek gibi etkili iletişim becerilerini kullanır.','d14','cati'],
 ['Fazla para üstünü geri vermek','D1.2.2','Hakkı olmayanı verilse dahi almaz.','d1','cati'],
 ['Yanlışını telafi etmek','D16.3.3','Yanlış karar ve davranışlarının telafisi için çaba gösterir.','d16','cati'],
 ['Arkadaşını gıyabında savunmak','D4.3.5','Arkadaşının hakkını onun bulunmadığı ortamlarda da savunur.','d4','toplum'],
 ['Verdiği sözü vaktinde tutmak','D6.2.4','Söz verdiği işleri zamanında ve eksiksiz yapar.','d6','toplum'],
 ['Büyüklerin elinden tutmak','D2.3.7','Anne, baba ve aile büyüklerine hürmet gösterir.','d2','toplum'],
 ['Karşılık beklemeden yardım etmek','D20.4.4','Karşılık beklemeden yardım yapar.','d20','toplum'],
 ['İyi uyumak','D13.4.7','Yeterli ve düzenli uyku alışkanlığı edinir.','d13','insan'],
 ['Alışverişte fiş istemek','D17.1.2','Harcamalarında fiş ya da fatura alır.','d17','insan'],
 ['Öz güveni kibirden ayırmak','D10.2.3','Kibir ile öz güven ayrımını yapar.','d10','insan'],
 ['Kışın hayvanları gözetmek','D9.3.3','Hayvanlara karşı duyarlı olur.','d9','cevre'],
 ['Okul bahçesini temiz tutmak','D18.2.4','Ev, sınıf, okul bahçesi gibi ortak alanların temizliğinde görev alır.','d18','cevre'],
];
// Beceri mi, eğilim mi, değer mi?
export const AYIR = [
 ['Zeynep iki haritayı yan yana koydu, benzeyen ve benzemeyen yanlarını listeledi.','beceri','Karşılaştırma (KB2.7). Adımları olan bir iş yaptı.'],
 ['Konu kapandı ama Ali’nin içi içine sığmıyor: "Peki ama neden?"','egilim','Soru sorma (E3.8). Henüz bir iş yapmadı; içinde bir istek var.'],
 ['Elif bulduğu cüzdanı, kimse görmediği hâlde sahibine ulaştırdı.','deger','Dürüstlük (D6). Doğru bulduğu şeyi yaşadı.'],
 ['Kerem uzun yazıyı üç cümlede, kendi sözüyle anlattı.','beceri','Özetleme (KB2.3). Çözümledi, sınıflandırdı, aktardı.'],
 ['Uçurtması altı kez düştü; Ayşe yedinciyi denemek için can atıyor.','egilim','Azim ve kararlılık (E1.3). Onu ayakta tutan iç güç.'],
 ['Hatice taşları sertliğine göre ayırıp etiketledi.','beceri','Sınıflandırma (KB2.5). Ölçüt koydu, ayırdı, tasnif etti, etiketledi.'],
 ['Mehmet görevini geciktirdiğini kabul etti ve telafi etti.','deger','Sorumluluk, değer olarak (D16). Eylem kodu D16.3.3.'],
 ['Ömer hiç katılmadığı bir fikri sonuna kadar dinlemeye hazır.','egilim','Açık fikirlilik (E3.5). Kapıyı açık tutma yatkınlığı.'],
 ['Selim haberi sorguladı, delilleri tarttı, vardığı sonucu sınıfa açıkladı.','beceri','Eleştirel düşünme (KB3.3). Sorguladı, akıl yürüttü, yansıttı.'],
 ['Yusuf, haberin kaynağına bakmadan rahat edemiyor.','egilim','Eleştirel bakma (E3.10). Aynı işin istek hâli.'],
];
export const DERS = [
 ['temel-kabuller','Temel kabuller','Prior knowledge','Öğretmen plan defterine yazar: "Öğrenciler ışığın doğru boyunca yayıldığını ve Dünya’nın döndüğünü biliyor."',['bilgi']],
 ['on-degerlendirme','Ön değerlendirme','Pre-assessment','Derse notsuz iki soruyla başlar: "Gölge nasıl oluşur? Gece gölgen var mı?" Üç öğrencinin ışık bilgisinin eksik olduğunu görür ve not alır.',['bilgi','ders']],
 ['kopru-kurma','Köprü kurma','Bridging','"Dün teneffüste kim gölgesine basmaca oynadı? Öğlen neden zorlaştı?" Sınıf gülüşür; herkesin aklına kendi bahçesi gelir.',['egilim','bilgi']],
 ['uygulamalar','Uygulama','Learning practices','Bahçeye bir direk dikilir. Gruplar her saat başı gölgeyi ölçer, tabloya yazar. Soru sorarlar, bilgi toplarlar, doğrularlar, çıkarım yaparlar: sorgulamanın beş adımı yaşanmıştır.',['beceri','egilim','sdb','okur']],
 ['farklilastirma','Farklılaştırma','Differentiation','İsteyen grup "21 Aralık’ta gölge ne kadar olur?" sorusuna geçer (zenginleştirme). Işık konusunda eksiği olanlar el feneri ve kalemle küçük bir deney yapar (destekleme).',['ders']],
 ['ogrenme-kanitlari','Öğrenme kanıtı','Evidence of learning','Her grup, mahalle için bir güneş saati tasarlar. Öğretmen sonuca da sürece de bakar: ölçümü kim değiştirmeden yazdı, kim arkadaşını dinledi?',['beceri','deger']],
 ['ogretmen-yansitmalari','Öğretmen yansıtması','Teacher reflection','Akşam defterine düşer: "Bulut çıkınca plan aksadı, yedek gün koy. Ayşe’nin sorusu dersi açtı; gelecek yıl onunla başla."',['ders']],
];
export const KOD = [
 ['TDB.9.4.3','Kötü alışkanlıklar ve bağımlılıklar hakkında eleştirel düşünebilme','Gerçek bir öğrenme çıktısı (Temel Dinî Bilgiler, 9. sınıf)',[['TDB','Ders: Temel Dinî Bilgiler'],['9','Sınıf düzeyi'],['4','Ünite sırası'],['3','O ünitenin 3. öğrenme çıktısı']]],
 ['KB2.5.SB4','Nesneleri/olguları/olayları etiketlemek','Sınıflandırma becerisinin son adımı',[['KB','Kavramsal beceri'],['2','Bütünleşik beceriler grubu'],['5','Sınıflandırma'],['SB4','4. süreç bileşeni']]],
 ['SDB1.2.SB1.G1','İhtiyaçlarının olduğunu fark eder.','Öz düzenlemenin ilk göstergesi',[['SDB','Sosyal-duygusal öğrenme becerisi'],['1','Benlik becerileri grubu'],['2','Kendini düzenleme'],['SB1','1. süreç bileşeni'],['G1','1. gösterge: gözle görülen davranış']]],
 ['D1.2.2','Hakkı olmayanı verilse dahi almaz.','Adalet değerinin bir eylemi',[['D','Değer'],['1','Adalet'],['2','Hakkaniyetli davranmak'],['2','2. eylem']]],
 ['E3.8','Soru sorma','Bir entelektüel eğilim',[['E','Eğilim'],['3','Entelektüel eğilimler grubu'],['8','Soru sorma']]],
 ['OB1.1.SB1','Bilgi ihtiyacını fark etmek','Bilgi okuryazarlığının ilk adımı',[['OB','Okuryazarlık becerisi'],['1','Bilgi okuryazarlığı'],['1','Bilgi ihtiyacını fark etme'],['SB1','1. süreç bileşeni']]],
];
export const DUNYA = [
 {id:'oecd',ad:'OECD',belge:'Learning Compass 2030',u:'https://search.oecd.org/education/2030-project/teaching-and-learning/learning/learning-compass-2030',
  ne:'Öğrencinin eline bir pusula verir: bilmediği bir yerde yönünü kendisi bulsun. Bilgi, beceri, tutum ve değerler pusulanın kollarıdır.',
  ortak:'Bilginin dört türü iki metinde de aynıdır: disipline özgü, disiplinler arası, epistemik, işlemsel.',
  fark:'OECD tutum ile değeri tek başlıkta toplar (attitudes and values). Ortak Metin onları iki ayrı ip olarak dokur: eğilimler ve değerler.',
  takdir:'Öğrencinin kendi yolunu çizmesine (student agency) verdiği merkezî yer.'},
 {id:'sg',ad:'Singapur',belge:'21st Century Competencies',u:'https://www.moe.gov.sg/education-in-sg/21st-century-competencies',
  ne:'İç içe halkalar çizer. En içte altı değer vardır: saygı, sorumluluk, dayanıklılık, doğruluk, özen, uyum.',
  ortak:'Değerin merkeze konması. Saygı ve sorumluluk iki ülkede de temeldir.',
  fark:'Singapur değerleri birer cümleyle tarif eder. Bizde yirmi değerin her biri gözlenebilir eylemlere iner ve kodlanır. Aile bütünlüğü, tasarruf ve mahremiyet ayrı değerlerdir.',
  takdir:'Çerçevenin tek bakışta anlaşılan sadeliği.'},
 {id:'fi',ad:'Finlandiya',belge:'National Core Curriculum (2014)',u:'https://eurydice.eacea.ec.europa.eu/eurypedia/finland/teaching-and-learning-single-structure-education',
  ne:'Her derse yayılan yedi geniş yeterlik alanı (transversal competences) tanımlar. Belediyeler ulusal çerçeveye göre yerel program yazar.',
  ortak:'Bütün derslerin içinden geçen bileşenler, disiplinler arası çalışma ve okula bırakılan alan.',
  fark:'Finlandiya alanları geniş başlıklar hâlinde bırakır. Ortak Metin becerileri süreç bileşenine kadar açar; genç öğretmenin eline yol haritası verir.',
  takdir:'Yerel programlara tanıdığı geniş yetki.'},
 {id:'ib',ad:'IB',belge:'IB Learner Profile',u:'https://www.ibo.org/benefits/learner-profile/',
  ne:'Uluslararası Bakalorya okullarının ortak öğrenci tarifi. On özellik sayar.',
  ortak:'Profille yola çıkmak ve on özellik. Sorgulayan, ilkeli, bilgili, merhametli ve dengeli insan iki listede de vardır.',
  fark:'Estetik, iradeli, üretken ve vatansever bizde ana başlıktır. Merkezde de "yetkin ve erdemli insan" durur; ruh ve beden birlikte anılır.',
  takdir:'Profilin okul duvarından günlük dile kadar yaşatılması.'},
 {id:'eu',ad:'Avrupa Birliği',belge:'LifeComp (2020)',u:'https://joint-research-centre.ec.europa.eu/lifecomp_en',
  ne:'"Kişisel, sosyal ve öğrenmeyi öğrenme" yetkinliğini üç alanda dokuz başlıkla açar.',
  ortak:'Üç grup, dokuz beceri: sosyal-duygusal tablomuzla aynı sayı. Öz düzenleme, esneklik, iletişim ve iş birliği ikisinde de vardır.',
  fark:'LifeComp’un üçüncü alanı öğrenmeyi öğrenmektir. Bizim üçüncü grubumuz benlik ile toplumun kesişimidir: uyum, esneklik, sorumlu karar verme.',
  takdir:'Yetişkinleri de kapsayan hayat boyu bakışı.'},
 {id:'casel',ad:'CASEL',belge:'CASEL 5',u:'https://casel.org/fundamentals-of-sel/what-is-the-casel-framework/',
  ne:'ABD merkezli kuruluşun sosyal-duygusal öğrenme çerçevesi; beş alanı vardır ve dünyada çok kullanılır.',
  ortak:'Öz farkındalık, öz düzenleme, sosyal farkındalık, ilişki ve sorumlu karar verme.',
  fark:'Bizde öz yansıtma (kendine uyarlama), uyum ve esneklik ayrıca tanımlanır. Sosyal farkındalığın tarifinde "hemhâl olmak" geçer.',
  takdir:'Aile ve toplumla kurduğu halka yapısı.'},
 {id:'jp',ad:'Japonya',belge:'Courses of Study',u:'https://www.mext.go.jp/en/policy/education/elsec/title02/detail02/1373859.htm',
  ne:'"Yaşama gücü" (ikiru chikara) hedefini koyar: bilgi, ahlâk ve sağlığın dengeli gelişimi.',
  ortak:'Zihin, kalp ve bedeni birlikte ele almak; ahlâk eğitimini okulun aslî işi saymak.',
  fark:'Ortak Metin buna zamansal bütünlüğü (milletin hafızası) ve aksiyolojik olgunluğu (iyi ile güzelin birliği) adıyla ekler.',
  takdir:'Öğretmenlerin birlikte ders inceleme geleneği (lesson study).'},
];
export const IMZA = [
 ['Hedef cümlesinde iki kanat','Yetkin ve erdemli insan. Ahlâk, hedefin yanına iliştirilmemiş; hedefin yarısı olmuştur.','s. 5','yetkin-erdemli'],
 ['Dört büyük soru','Model beceri listesiyle başlamaz. Önce insanı, bilgiyi, zamanı ve değeri konuşur: ontolojik, epistemolojik, zamansal, aksiyolojik.','s. 5-6','ontolojik'],
 ['İsteğin de programı var','Yirmi bir eğilim tek tek tanımlanır, kodlanır ve ünite planına girer.','s. 21-24','egilim'],
 ['Düşünmenin basamakları','Yirmi üç düşünme becerisi adım adım açılır. "Düşün" demek yerine nasıl düşünüleceği gösterilir.','s. 15-20','surec-bileseni'],
 ['Eylemden erdeme','Yirmi değer, dört yüzden fazla gözlenebilir eylem. Değer, davranışta görünür.','s. 35-36, 131-147','ede'],
 ['Hemhâl olmak','Sosyal farkındalık, başkasının hâlini paylaşmak diye tarif edilir. Ortak/birleşik beceriler özgün bir gruptur.','s. 35, 127','sdb2-3'],
 ['Türkçemiz','Dil bir ders olmanın ötesinde, eğitim sisteminin temel politikasıdır.','s. 4','turkcemiz'],
 ['Örgü','Beceri, eğilim ve değer yan yana dizilmez; birbirinin içinden geçer.','s. 14','orgu'],
];
// Durak soruları: [soru, [seçenekler; ilki doğru], açıklama]
export const SORU = {
 kok:[
  ['"Maarif" kelimesi hangi kelimeyle aynı köktendir?',['irfan','tarih','marangoz'],'İkisi de "tanımak, bilmek" kökünden gelir. Mârifet, ârif, tarif ve örf de aynı ailedendir.'],
  ['Maarif ile "öğretim" arasındaki fark en iyi hangisinde görünür?',['Öğretim bilgiyi verir; maarif o bilgiyle insanı olgunlaştırır.','Öğretim okulda olur, maarif üniversitede.','İkisi aynı şeydir.'],'Metin maarif yaklaşımını bilgi, beceri, eğilim ve değere sahip yetkin ve erdemli insan hedefiyle tarif eder (s. 4).'],
  ['Ortak Metin nedir?',['Bütün öğretim programlarının dayandığı başvuru metni','Öğrencilerin okuyacağı ders kitabı','Sınav soruları kitapçığı'],'Program, kitap, ölçme, rehberlik ve öğretmen gelişimi çalışmaları ona dayanır (s. 5).']],
 insan:[
  ['"Bilgi neye yarar?" sorusu hangi bütünlüğün sorusudur?',['Epistemolojik bütünlük','Ontolojik bütünlük','Zamansal bütünlük'],'Episteme bilgi demektir. Metin burada bilgiden bilgeliğe giden yolu anlatır.'],
  ['Dedesinin ahilik hatırasını kendi işine taşıyan genç, hangi bütünlüğü yaşıyor?',['Zamansal bütünlük','Aksiyolojik olgunluk','Ontolojik bütünlük'],'Zamansal bütünlük öğrencinin bireysel geçmişiyle sınırlı değildir; milletin tecrübesini de katar (s. 6).'],
  ['Ahlâkî bilinç ile estetik bakışı birlikte anlatan kavram hangisi?',['Aksiyolojik olgunluk','Epistemolojik bütünlük','Hayat boyu öğrenme'],'Aksiyoloji değer bilgisidir: iyi ile güzel birlikte olgunlaşır.']],
 profil:[
  ['Profilin tam ortasında hangi ifade vardır?',['Yetkin ve erdemli insan','Başarılı öğrenci','Dijital nesil'],'Çevresinde ruh ve beden, onun da çevresinde on özellik yer alır (s. 7).'],
  ['Yetkinlik ile erdem arasındaki ilişki nedir?',['Birbirini tamamlarlar','Biri varsa öteki gerekmez','Erdem yetkinlikten sonra öğretilir'],'Metin "birbirini tamamlayan iki önemli değer" der (s. 5).'],
  ['"Öfkesini kontrol eden" ifadesi hangi iki özelliğin altında geçer?',['Cesaretli ve iradeli','Bilge ve sağlıklı','Estetik ve üretken'],'Öfkeyi tutmak hem cesaret hem irade sayılmıştır. Ne kadar ince bir bakış!']],
 beceri:[
  ['Bir öğrenme çıktısı nasıl oluşur?',['Bilgi kümesi bir beceriyle birleşir','Konu başlığı aynen yazılır','Öğretmen not verir'],'İçerik çerçevesi ile kavramsal beceri veya alan becerisi bağlanır (s. 32).'],
  ['Sınıflandırma becerisinin ilk adımı hangisi?',['Ölçütleri belirlemek','Etiketlemek','Yargıda bulunmak'],'Ölçüt, ayrıştırma, tasnif, etiket. Ölçütsüz sınıflandırma yığmadır.'],
  ['Hangisi üst düzey düşünme becerisidir (KB3)?',['Karar verme','Saymak','Gözlemleme'],'Üç tanedir: karar verme, problem çözme, eleştirel düşünme. Her biri en az iki bütünleşik beceri içerir.']],
 egilim:[
  ['Eğilimin beceriyle ilişkisi en iyi hangisiyle anlatılır?',['Eğilim beceriyi tetikler','Eğilim becerinin zor hâlidir','Eğilim beceriden sonra öğrenilir'],'Metin eğilimlere "becerileri tetikleyici, değerleri besleyici" der (s. 22).'],
  ['Eğilimin İngilizce karşılığı nedir?',['Disposition','Outcome','Assessment'],'Dispositions. "Habits of mind" da yakın bir kullanımdır.'],
  ['Kaç eğilim tanımlanmıştır?',['21','9','20'],'6 benlik, 5 sosyal, 10 entelektüel.']],
 kalp:[
  ['"Programlar arası" ne demektir?',['Bütün derslerin içinden geçen','İki ders arasında teneffüste yapılan','Yalnız seçmeli derslerde olan'],'Sosyal-duygusal öğrenme, Erdem-Değer-Eylem ve okuryazarlıklar her dersin parçasıdır.'],
  ['"Hemhâl olmak" hangi becerinin tarifinde geçer?',['Sosyal farkındalık','İletişim','Esneklik'],'Başkasının bakışını anlamak ve hâlini paylaşmak (SDB2.3).'],
  ['Uyum, esneklik ve sorumlu karar verme hangi gruptadır?',['Ortak/birleşik beceriler','Benlik becerileri','Sosyal yaşam becerileri'],'Benlik ile sosyal hayatın kesiştiği özgün grup (SDB3).']],
 deger:[
  ['Çatı değerler hangileridir?',['Saygı, sorumluluk, adalet','Sevgi, sabır, temizlik','Özgürlük, dostluk, estetik'],'Diğer on yedi değerle yoğun kesişirler, onları örterler (s. 36).'],
  ['Doğru sıra hangisi?',['Eylem, değer, erdem','Erdem, eylem, değer','Değer, not, erdem'],'Metin "eylemlerden değerlere, değerlerden erdemli insana" der.'],
  ['Merhamet hangi halkadadır?',['Yaşanabilir çevre','Huzurlu insan','Çatı değerler'],'Duyarlılık, estetik ve temizlikle birlikte çevre halkasındadır: tabiata da merhametle bakılır.']],
 okur:[
  ['Sistem düşüncesi neyi ister?',['Parçaları, aralarındaki bağı ve gayeyi birlikte görmeyi','Her parçayı ayrı ayrı ezberlemeyi','Yalnız bilgisayar sistemlerini öğrenmeyi'],'Farkında ol, parçaları bil, ilişkileri belirle, amacı anla (s. 37).'],
  ['"Mataraya geçtik" cümlesi hangi düzeydir?',['Eylemsellik','Farkındalık','İşlevsellik'],'Fark ettin, ilişkisini kurdun, şimdi harekete geçtin.'],
  ['Hangisi dokuz okuryazarlıktan biridir?',['Finansal okuryazarlık','Uzay okuryazarlığı','Hız okuryazarlığı'],'Bilgi, dijital, finansal, görsel, kültür, vatandaşlık, veri, sürdürülebilirlik, sanat.']],
 ders:[
  ['Öğretmen notsuz iki soruyla "Ne biliyoruz?" diye yokluyor. Bu hangi adımdır?',['Ön değerlendirme','Öğretmen yansıtması','Zenginleştirme'],'Temel kabuller gerçekten var mı diye bakıyor (s. 46).'],
  ['Hızlı bitiren öğrenciye ne vermek zenginleştirmedir?',['Daha derin bir soru','Aynısından on soru daha','Serbest zaman'],'Zenginleştirme miktarı değil, derinliği artırır.'],
  ['"Çorbayı pişerken tatmak" hangi değerlendirmedir?',['Geliştirici (biçimlendirici)','Sonuç değerlendirme','Yıl sonu sınavı'],'Süreç içinde geri bildirim verir; düzeltmeye vakit vardır.']],
 dunya:[
  ['OECD ile Ortak Metin’in birebir buluştuğu yer neresi?',['Bilginin dört türü','Yirmi değer listesi','Türkçenin yeri'],'Disipline özgü, disiplinler arası, epistemik, işlemsel.'],
  ['Bizde ayrı ayrı dokunan, OECD’de tek başlıkta duran iki ip hangisi?',['Eğilimler ve değerler','Bilgi ve beceri','Ders ve teneffüs'],'OECD "attitudes and values" der. Biz istek ile ahlâkı ayırırız.'],
  ['Modelin kendi yapısı için kullandığı kelime nedir?',['Örgü','Merdiven','Zincir'],'"Bir örgü temelinde kavramsallaştırılmış" (s. 14). Bu tezgâh adını oradan aldı.']],
};
