/**
 * Tek kaynak proje manifest'i + kategori meta.
 * Tum sayfalarda proje listesi, sayac ve kart icin bu dosya kullanilir.
 * Son guncelleme: 2027-01-01
 * satis: basılı eserin doğrudan satış sayfası (kartta "Satın al" düğmesi olarak çıkar)
 */
var PROJELER = [
  { emoji: '\u{1F514}', title: 'Zil Çaldı', desc: 'Bugün 5-B sizin. Beş çocuğun ışığını akşam ziline kadar yakabilir misiniz? Maarif Modeli’ni okuyarak değil, bir okul gününü yaşayarak öğreten hikâyeli oyun.', tag: 'Oyun', href: '/zil/', kategori: 'sinif', featured: true },
  { emoji: '\u{1F9F6}', title: 'İlmek İlmek Maarif', desc: 'Türkiye Yüzyılı Maarif Modeli Ortak Metni, 187 kavramıyla: resmî tanım, sade anlatım, hayattan örnek, İngilizcesi ve dünyadaki benzerleri. Öğrendikçe kendi kilimini doku.', tag: 'Rehber', href: '/ilmek/', kategori: 'sinif', featured: true },
  { emoji: '\u{1F319}', title: 'Mahya — Sevdiğine Bir Söz As', desc: 'İki minarenin arasında karanlıkta bir söz asılı. Parmağını gezdir, kandilleri yak, oku. Sonra annene, babana, dostuna bir mahya as; ne yazdığını kandilleri yakınca görsün.', tag: 'Uygulama', href: '/mahya/', kategori: 'tarih', featured: true },
  { emoji: '\u{2328}\u{FE0F}', title: 'On Kalem — On Parmak Yazma', desc: 'Yazdıkça toplar ateşlenir, taş devler surun önünde dağılır. Türkçe Q klavyede on parmak yazmayı oynarken öğren. Gündüz ve gece hücumları, taş kırma oyunları, altın sözler defteri, âyet meâlleri ve hadîs-i şerîfler.', tag: 'Oyun', href: '/on-kalem/', kategori: 'sinif', featured: true },
  {"emoji": "🖼️", "title": "NöroTerbiye — Duvar Kâğıtları", "desc": "50 yazısız resim. Kaydır, seç; telefonuna veya bilgisayarına indir, paylaş.", "tag": "Koleksiyon", "href": "/noroterbiye/duvar-kagitlari/", "kategori": "noroterbiye", "video": "noroterbiye-duvar-kagitlari"},
  {"emoji": "📖", "title": "Beyit Defteri", "desc": "Rauf Enç’in şiirleri, gazelleri ve ilk denemeleri. Mektûbât’tan elli gazel; beyitler, kelimeler ve aruzun ahengi.", "tag": "Şiir", "href": "/beyitdefteri/", "kategori": "dil", "featured": true, "video": "beyitdefteri"},
  { emoji: '\u{1F5FA}\u{FE0F}', title: 'Hazreti Hatice — Okuma Atlası', desc: 'Türkçeye kazandırmakla şereflendiğim kitabın dijital eşliği: kitapta geçen yerler, sayfa numaralarıyla harita üzerinde. Mekke’den Hira’ya, Şam diyarından Hacûn’a 17 durak.', tag: 'Uygulama', href: '/hazretihatice/', kategori: 'peygamberim', featured: true, satis: 'https://www.kitapyurdu.com/kitap/islamda-kadinin-izzeti-hz-hatice-ra/778773.html?publisher_id=1723' },
  { emoji: '\u{1F4DC}', title: 'Şair Ne Demek İstedi? — 52 Beyit', desc: 'Hayâtî İnanç Hocamızın resimlerle 52 beyit kitabının dijital eşliği: her beyit tablosuyla ve Hocamızın sesinden. Yayına hazırlamakla şerefyâb olduğum eser.', tag: 'Şiir', href: '/52beyit/', kategori: 'dil', featured: true, satis: 'https://hediyekitap.com/kitap/sair-ne-demek-istedi/' },
  {"emoji": "🎼", "title": "Fâilâtün — Aruz Atölyesi", "desc": "Aruzu Hayâtî İnanç Hocamızın ağzından öğrenin: “Şair Ne Demek İstedi?” kitabındaki 52 beyit, hece hece taktî, sekiz kalıp ve on ders. Dinleyin, tartın, ritmini duyun.", "tag": "Uygulama", "href": "/aruz/", "kategori": "dil", "featured": true, "video": "aruz"},
  { emoji: '\u{1F9E0}', title: 'NöroTerbiye', desc: 'Neden hep aynı hataları tekrarlıyoruz? Beynindeki düşmanı tanı, nefsinle yüzleş. Testler, oyunlar ve araçlarla dolu kitabın dijital dünyası.', tag: 'Uygulama', href: '/noroterbiye/', kategori: 'noroterbiye', featured: true, video: 'noroterbiye', satis: 'https://www.ktbkitap.com/urun/noroterbiye-rauf-enc' },
  { emoji: '\u{1F33C}', title: 'İyiliklerle Büyüyorum', desc: 'Üç ciltlik boyama kitabının dijital keşif bahçesi. 60 konu; hikâye, oyun, boyama ve aile rehberleri. Kitaptaki karekodla doğrudan açılır.', tag: 'Uygulama', href: '/iyilik/', kategori: 'peygamberim', video: 'iyilik', satis: 'https://hediyekitap.com/book.php?slug=iyiliklerle-buyuyorum-serisi-3-cilt' },
  { emoji: '\u{1F4DA}', title: 'MUALLİMO — Resim Kartları', desc: 'Çocuğunuza bir kitap okutun, 2.199 görsel kartla pekiştirsin. 24 kitap, 6 seri — her yaşa göre.', tag: 'Uygulama', href: '/muallimo/', kategori: 'dil', featured: true, video: 'muallimo' },
  { emoji: '\u{1F1EC}\u{1F1E7}', title: 'İngilizce Kelime Kartları', desc: 'Görselle öğren, sesle pekiştir. Günlük hayattan 237 kelime, 9 kategoride. Küçükler için biçilmiş kaftan.', tag: 'Uygulama', href: '/ingilizce-kelime/', kategori: 'dil', video: 'ingilizce-kelime' },
  { emoji: '\u{1F1F8}\u{1F1E6}', title: 'Arapça Kelime Kartları', desc: 'Selam vermekten alışveriş yapmaya — günlük Arapça\'nın 224 kelimesi. Görsel, ses ve Türkçe karşılığıyla.', tag: 'Uygulama', href: '/arapca-kelime/', kategori: 'dil', video: 'arapca-kelime' },
  { emoji: '\u{1F4DC}', title: 'Osmanlıca Lügat', desc: 'Ecdadımızın dilini keşfet. 454 Osmanlıca terim, hat görselleriyle hayat buluyor. Arayıp bul, öğrenip sınan.', tag: 'Uygulama', href: '/osmanlica/', kategori: 'dil', featured: true, video: 'osmanlica' },
  { emoji: '\u{1F9ED}', title: 'Kalbinin Haritası', desc: 'Kibir mi, sabır mı, ihlas mı? 17 farklı testle iç dünyana ayna tut. Yapay zekâ destekli nefs muhasebesi.', tag: 'Uygulama', href: '/kalbinin-haritasi/', kategori: 'dusunce', featured: true, video: 'kalbinin-haritasi' },
  { emoji: '\u{1F3AD}', title: 'Dokuz Tip Mizaç Testi', desc: 'Dünyaca tanınan Dokuz Tip Mizaç Modeli (DTMM / Enneagram) ile mizaç tipini keşfet. 45 soru, görsel sonuç haritası, güçlü yönler, gölge ve gelişim yolu — üstelik sonucunla sohbet edebilirsin.', tag: 'Uygulama', href: '/mizac/', kategori: 'dusunce', featured: true, video: 'mizac' },
  { emoji: '\u{1F5FA}\u{FE0F}', title: 'Yol Haritan', desc: 'Liselilere özel karakter (Beş Faktör / Big Five) ve meslek ilgisi (Holland / RIASEC) testi. 16 arketip, radar haritası, Türkiye bölüm önerileri ve aile/rehber sohbet kartları — tamamen cihazında, ücretsiz.', tag: 'Uygulama', href: '/yol-haritan/', kategori: 'dusunce', featured: true, video: 'yol-haritan' },
  { emoji: '\u{1F32C}\u{FE0F}', title: '4-7-8 Nefes Egzersizi', desc: 'Zihnin durulsun, beden gevşesin. 4 saniye al, 7 saniye tut, 8 saniyede ver — animasyonlu nefes küresi, sakinleştirici sesler ve Türkçe sesli rehberle. Uykuya hazırlan, kaygıyı yatıştır.', tag: 'Uygulama', href: '/nefes/', kategori: 'dusunce', featured: true, video: 'nefes' },
  { emoji: '\u{1F54C}', title: 'Özbekistan Evliyaları ve Âlimleri', desc: 'Buhara, Semerkant, Taşkent... 12 asırda yetişen 55 âlim ve evliyâ, harita üzerinde.', tag: 'Ansiklopedi', href: '/evliyalar/', kategori: 'tarih', video: 'evliyalar' },
  { emoji: '\u{1F333}', title: 'Kök Atlası', desc: 'Beş kutu, 180 kök, 900 kelime. Günün Kökü, Aileyi Tamamla ve Kökenini Bil oyunlarıyla kelimelerin ortak köklerini tanıyın.', tag: 'Oyun', href: '/kok-atlasi/', kategori: 'dil', featured: true },
  { emoji: '\u{1F333}', title: 'Kelime Aileleri', desc: 'Konuk, komşu ve konuşmak aynı kökten. Tele ile fon birleşince telefon olur. Dört kutu, 144 kelime ailesi, 720 kelime — yedişer oyunla keşfet.', tag: 'Oyun', href: '/kelime-aileleri/', kategori: 'dil', featured: true, video: 'kelime-aileleri' },
  { emoji: '\u{1F0CF}', title: 'Osmanlı Padişahları Kart Seti', desc: '623 yıllık imparatorluğun 36 padişahını tanı. Quiz, eşleştirme ve ipucuyla tahmin — tarih hiç bu kadar eğlenceli olmamıştı.', tag: 'Oyun', href: '/osmanli-kartlari/', kategori: 'tarih', video: 'osmanli-kartlari', satis: 'https://hediyekitap.com/book.php?slug=osmanli-padisahlari-kart-seti' },
  { emoji: '\u{1F31F}', title: 'İslam Bilim Yıldızları', desc: 'Cebirin babası kim? İlk hastaneyi kim kurdu? 126 âlimin keşiflerini oyunlarla öğren.', tag: 'Oyun', href: '/islam-bilim-yildizlari/', kategori: 'tarih', video: 'islam-bilim-yildizlari' },
  { emoji: '\u{1F52C}', title: 'Bilim Nedir, Ne Değildir?', desc: 'Bilim her şeyi açıklayabilir mi? Sınırları nerede başlıyor? 64 slaytlık felsefi bir yolculuk.', tag: 'Sunum', href: '/sunumlar/bilim/', kategori: 'dusunce', video: 'sunumlar-bilim' },
  { emoji: '\u{1F575}\u{FE0F}', title: 'Safsata Dedektifi', desc: 'Tartışmalarda kullanılan 13 mantık tuzağını öğren. Gerçek diyaloglarda dedektif gibi tespit et.', tag: 'Sunum', href: '/sunumlar/safsatalar/', kategori: 'dusunce', video: 'sunumlar-safsatalar' },
  { emoji: '\u{1F3AE}', title: 'İHO 7. Sınıf Arapça Oyunları', desc: 'Arapça dersi sıkıcı olmak zorunda değil. 45 oyunla kelime, cümle ve gramer — sınıfça yarışın!', tag: 'Oyun', href: '/7sinif/', kategori: 'sinif', video: '7sinif' },
  { emoji: '\u{1F916}', title: 'Yapay Zekâ Araç Atlası', desc: 'Hangi YZ aracı ne işe yarar? 32 aracı karşılaştır, ihtiyacına göre seç. Üstelik çoğu ücretsiz.', tag: 'Rehber', href: '/ai-atlasi/', kategori: 'ai', featured: true, video: 'ai-atlasi' },
  { emoji: '\u{1F9EC}', title: 'Beyin ↔ Yapay Zekâ', desc: 'İnsan beyni ile yapay zekâ arasındaki şaşırtıcı benzerlikler. 50 paralel keşif, 120 yıllık bir hikâye.', tag: 'Ansiklopedi', href: '/beyin-ve-yapay-zeka/', kategori: 'ai', video: 'beyin-ve-yapay-zeka' },
  { emoji: '\u{262A}\u{FE0F}', title: 'Sevgili Peygamberim', desc: 'Peygamber Efendimizin (sallallahü aleyhi ve sellem) mübarek hayatı, Prof. Dr. Ramazan Ayvallı Hocamızın eserinden. 72 bölüm, interaktif harita, kişi kartları ve quizlerle dolu bir yolculuk.', tag: 'Ansiklopedi', href: '/sevgili-peygamberim/', kategori: 'peygamberim', featured: true, video: 'sevgili-peygamberim' },
  { emoji: '\u{2709}\u{FE0F}', title: 'Davet Mektubu', desc: 'Ateist bir mühendise ne yazarsın? Agnostik bir doktora? 28 mesleğe özel, düşündürücü mektuplar.', tag: 'Uygulama', href: 'https://davetmektubu.com/', external: true, kategori: 'dusunce', video: 'davetmektubu' },
  { emoji: '\u{1F3F9}', title: 'Kayı I — Ertuğrul\'un Ocağı', desc: 'Bir uç beyliğinden cihan devletine — Osmanlı\'nın kuruluş destanını kişiler, olaylar ve haritalarla keşfet.', tag: 'Ansiklopedi', href: '/kayi/', kategori: 'tarih', video: 'kayi' },
  { emoji: '\u{1F4D6}', title: 'Program Rehberim', desc: 'Öğretmen el kitabı: Haftalık plan, ders akışı, 627 materyal, teknikler ve ölçme araçları. Maarif Modeli entegre.', tag: 'Rehber', href: '/maarif/#/rehber', kategori: 'sinif', featured: true, video: 'maarif-rehber' },
  { emoji: '\u{1F3F0}', title: 'Beylikten Cihana', desc: 'Zar yok, tarih var. Söğüt\'ten İstanbul\'a dokuz padişahın fethettiği şehirleri al, imar et, Cihan Puanıyla kazan. Aile ve Ders modu; dijital oyun + evde basılabilir premium set.', tag: 'Oyun', href: '/beylikten-cihana/', kategori: 'cihan-serisi', featured: true, video: 'beylikten-cihana' },
  { emoji: '\u{1F528}', title: 'Çıraktan Pîre', desc: 'Yamaklıktan Ahi Baba\'ya — çarşıda dükkân aç, ahlâkla kazan. Ahiliği ezberletmeden oynatarak öğretir, 7. sınıf müfredatına uygun.', tag: 'Oyun', href: '/ciraktan-pire/', kategori: 'cihan-serisi', featured: true, video: 'ciraktan-pire' },
  { emoji: '\u{1F5FA}\u{FE0F}', title: 'Diyardan Diyara', desc: 'Üç Kolda On İki Devir. Osmanlı yol kolları haritasında gizli yol kartlarıyla sefere çık; her şehrin hangi padişahımızın devrinde katıldığını oynayarak öğren. Dijital + evde basılabilir set.', tag: 'Oyun', href: '/diyardan-diyara/', kategori: 'cihan-serisi', featured: true, video: 'diyardan-diyara' },
  { emoji: '\u{2696}\u{FE0F}', title: 'Değer Oyunları', desc: 'Ortaokul öğrencileri için oyunla ahlâk eğitimi — Vicdan, Zaman Yolcusu, Vicdan Mahkemesi.', tag: 'Oyun', href: '/oyunlar/', kategori: 'sinif', featured: true, video: 'oyunlar' },
  { emoji: '\u{1F54B}', title: 'Doğru Taraf', desc: 'Kurban kesmek farz mı, vacip mi? Kartı doğru cevaba kaydır: 10 kategori, yüzlerce soru, seviye atla, rekor kır.', tag: 'Oyun', href: '/dogru-taraf/', kategori: 'peygamberim', featured: true, video: 'dogru-taraf' },
  { emoji: '\u{1F50E}', title: 'Hızlı Hafız', desc: 'Deve neyi hatırlatır, karınca hangi kıssada? İpucundan doğru sembolü bul. 8 tezhip kartı, 72 âyet kaynaklı bilgi kartı — tek başına ya da 2-4 kişi tablet ve akıllı tahtada yarışın.', tag: 'Oyun', href: '/hizli-hafiz/', kategori: 'sinif', featured: true, video: 'hizli-hafiz' },
  { emoji: '\u{1F518}', title: 'Basma!', desc: 'Tek düğme. İçindeki sözü oku; ışık sönmeden doğru sayıda bas ya da hiç basma. Kurallar birikir. Dikkat turu ve kısa bir Siyer turu.', tag: 'Oyun', href: '/basma/', kategori: 'sinif' }
];

var SINIF_ARACLARI = [];

var PROJE_SAYISI = PROJELER.length;

/**
 * Vitrin kategorileri — bento kartlarinin baglandigi tematik gruplar.
 * Her kategori /vitrin/[slug]/ adresinde acilir.
 */
var KATEGORILER = [
  { slug: 'noroterbiye',   name: 'NöroTerbiye',         desc: 'İçindeki düşmanı dosta çevir.',                          renk: 'noroterbiye',   boyut: 'tall' },
  { slug: 'dil',           name: 'Dil & Söz',           desc: 'İngilizce, Arapça ve Osmanlıca için kart setleri.',     renk: 'dil',           boyut: 'wide' },
  { slug: 'peygamberim',   name: 'Peygamberim & Ahlâk', desc: 'Siyer atlası ve çocuk ahlâk müfredatı.',                renk: 'peygamberim',   boyut: 'med'  },
  { slug: 'tarih',         name: 'Tarih & Medeniyet',   desc: 'Padişahlar, evliyalar, âlimler ve kuruluş destanları.', renk: 'tarih',         boyut: 'wide' },
  { slug: 'dusunce',       name: 'Düşünce Pusulası',    desc: 'Test, mantık, bilim felsefesi ve davet mektupları.',    renk: 'dusunce',       boyut: 'med'  },
  { slug: 'ai',            name: 'Yapay Zekâ',          desc: 'Araç atlası ve beyin–YZ paralelleri.',                  renk: 'ai',            boyut: 'wide' },
  { slug: 'sinif',         name: 'Sınıf Atölyesi',      desc: 'İHO Arapça oyunları, Değer Oyunları, Maarif rehberi ve Basma!.',renk: 'sinif',         boyut: 'wide' },
  { slug: 'cihan-serisi',  name: 'Cihan Serisi',        desc: 'Zar yok, tarih var — üç tarihî strateji oyunu.',  renk: 'cihan-serisi',  boyut: 'wide' }
];

/** Kategori slug'ından projeleri döndürür. */
function kategoriProjeleri(slug) {
  return PROJELER.filter(function(p) { return p.kategori === slug; });
}
