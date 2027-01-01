# raufenc.com — basılı kitaplardaki kalıcı bağlantılar

Rauf'un 26 Ekim 2026 talimatı: NöroTerbiye kitabındaki üç QR adresini onar ve bir daha değiştirme. Bu adresler basılı kitaplarda bulunuyor; site yeniden tasarlansa veya başka sunucuya taşınsa da korunur.

| Kalıcı adres | Sabit hedef |
| --- | --- |
| `/neuroterbiye-adalet` | `https://www.youtube.com/watch?v=mZLrfNy2Ia8` |
| `/neuroterbiye-nasilbuhalegeldik` | `https://www.youtube.com/watch?v=LBsY-GBSQwQ` |
| `/neuroterbiye-mhrs` | `https://www.mhrs.gov.tr/` |

- `neuroterbiye` yazımını `noroterbiye` olarak düzeltme; QR kodlarda ilk yazım basılıdır.
- **3 Aralık 2026 (Rauf'un açık talimatı: "Evet, çevir")**: bu adresler artık `vercel.json` yönlendirmesi DEĞİL, ziyareti sayıp aynı hedefe giden sayfalardır: `neuroterbiye-adalet/index.html`, `neuroterbiye-nasilbuhalegeldik/index.html`, `neuroterbiye-mhrs/index.html` (`k/git.js` + 3 sn meta refresh). Sayfaları silme, taşıma, hedeflerini değiştirme; `vercel.json`'a bu adresleri yakalayan bir yönlendirme kuralı (joker dâhil) EKLEME, yoksa sayfa açılmaz ve yayın durur.
- `scripts/verify-book-qr.mjs`, Vercel `buildCommand`, `.vercelignore` içindeki bu dosyaya ait istisna ve `.github/workflows/book-qr-links.yml` korumalarını kaldırma veya atlatma. Kontrolü geçirmek için beklenen adresleri değiştirme.
- Hedef değişikliği ancak Rauf'un bu bağlantıya yönelik açık yeni talimatıyla yapılabilir; eski basılı adres yine korunur.
- Yayımdan önce `node scripts/verify-book-qr.mjs` ve `node --test tests/book-qr-redirects.test.mjs` çalıştır. Yayından sonra üç gerçek adresin doğru hedefe yönlendiğini kontrol et.
- GitHub `main` üzerinden yayımla. Daraltılmış yerel kopyayı Vercel CLI ile tüm site yerine yükleme. Göndermeden önce `git pull --rebase origin main` yap; zorla gönderim kullanma.
- Metin üslubu için `CLAUDE.md` kurallarını da koru.

## Pedagojik Masallar (kitaptaki yedi film karekodu)

18 Kasım 2026: Pedagojik Masallar kitabında her masalın sonundaki karekod bu sitedeki sabit bir adrese gider. Adres basılıdır, film değişebilir.

| Basılı adres | Açtığı yer |
| --- | --- |
| `https://raufenc.com/masal/1/` … `https://raufenc.com/masal/7/` | O kapının filmi (YouTube); film henüz yayında değilse "film yolda" sayfası |
| `https://raufenc.com/masal/` | Yedi kapının listesi (künyede anılır) |

- `masal/index.html` ve `masal/1/` … `masal/7/` sayfaları silinmez, taşınmaz, yeniden adlandırılmaz.
- Yönlendirme sayfanın içindedir (meta refresh + betik). `vercel.json` içine kalıcı (308) kural olarak YAZMA: tarayıcı kalıcı yönlendirmeyi önbelleğe alır, film yenilenince eski videoya gitmeye devam eder.
- Sayfalar elle düzenlenmez; `pedagojik-masallar/araclar/masal_site.py` içindeki FILM tablosu değiştirilir, betik sayfaları yeniden üretir.
- `scripts/verify-book-qr.mjs` içindeki `verifyMasalPages` kontrolünü kaldırma veya atlatma.

## İyiliklerle Büyüyorum (3 ciltlik boyama kitabı)

Rauf'un 3 Kasım 2026 talimatı: kitabın dijital sitesi yönlendirme olarak değil, bütünüyle bu sitede, `/iyilik/` altında yaşar. Her cildin ön iç kapağındaki karekod kendi kitabını doğrudan açar.

| Basılı adres | Açtığı yer |
| --- | --- |
| `https://raufenc.com/iyilik/1/` | 1. cilt, Rabbimi ve İbadetlerimi Seviyorum |
| `https://raufenc.com/iyilik/2/` | 2. cilt, Güzel Ahlaklı Oluyorum |
| `https://raufenc.com/iyilik/3/` | 3. cilt, Günlük Hayatımda Dinimi Yaşıyorum |

- `iyilik/1/`, `iyilik/2/`, `iyilik/3/` sayfaları silinmez, taşınmaz, yeniden adlandırılmaz. Site yeniden tasarlansa da bu adresler o kitabı açmaya devam eder.
- `scripts/verify-book-qr.mjs` içindeki `verifyIyilikPages` kontrolünü kaldırma veya atlatma.

## Ziyaret sayacı ve karekodlar (Rauf, 3 Aralık 2026: "hepsini sayabilmeliyiz")

Sitenin her sayfası Vercel Web Analytics ile sayılır; her karekod okutması da sayılır.

- **Her yeni HTML sayfasının `<head>`'ine** `<script defer src="/_vercel/insights/script.js"></script>` konur. Sayfa üreten betiklere (beyitdefteri, usturlab `kur.py`, iyilik `kabuk.py`, masal `masal_site.py`) etiket eklendi; yeni üreteç yazarken de ekle. Denetim: `python3 scripts/sayac-denetle.py` (eksik varsa `--duzelt`).
- **Güvence (yeni bölümler için):** Vercel yayınında `scripts/sayac-ekle.mjs` (verify-book-qr.mjs'in sonunda çalışır) etiketi unutulmuş her HTML sayfasına sayacı kendisi ekler; yeni bir bölüm etiketsiz gelse de yayında sayılır. Yine de etiketi kaynakta koy: yerel önizleme ve başka sunucular için. `.vercelignore`'daki `!scripts/sayac-ekle.mjs` istisnasını kaldırma.
- **Ortak sayaç `lib/sayac.js` (3 Aralık 2026, Rauf: "her şeye yapalım")**: yayında her sayfaya Vercel etiketinden hemen önce kendiliğinden eklenir (`scripts/sayac-ekle.mjs`). Kendiliğinden sayar: ekranda geçen süre (`sure-1dk|5dk|15dk`), ilk ses/video oynatma (`dinledi|izledi`, yalnız `<audio>/<video>`), dışarı giden bağlantı (`dis-baglanti/<site>`), `data-sayac="<ad>"` taşıyan öğeye ilk tıklama. Olaylar `/<bölüm>/olay/<ad>/<ayrıntı>/` sanal adresiyle gider (Vercel özel olayları Pro ister); aynı olay sayfa başına bir kez sayılır. Kişisel bilgi GÖNDERME.
  - Uygulama olayı: `window.sayac?.olay('ad', 'ayrinti')` (yükleme sırası yüzünden hep `?.` ile çağır).
  - `#` ile gezilen uygulama: head'de sayac.js'ten önce `window.SAYAC_HASH=1` (`#/beyit/12` → `/aruz/beyit/12/`); özel adres için `window.SAYAC_YOL=()=>'/yol/'`.
  - `va('beforeSend')` KULLANMA: tek bir beforeSend olabilir, sayac.js'inkini ezer. (İstisna: `k/git.js` sayfalarında sayac.js yok.)
  - Uygulamalara eklenen olaylar: İyilik `boyandi|bitirdi|indirdi/<cilt>/<sayfa>` (paint.js); NöroTerbiye testleri `test-basladi|yarisi|bitirdi|paylasti/<test>` (test-engine.js); Aruz `dinledi/<rota>` (failatun.js `cal`), `vurus-denedi`; 52 Beyit `beyit/<n>`, `dinledi/<n>` (YouTube oynatınca); Osmanlı Kartları `kart/<sıra>`, `album-tamam`, `oyun-basladi|oyun-bitti/<oyun>-<seviye>`.
- **Bir bölümün trafiği:** `python3 scripts/trafik.py <bölüm> [gün]` (ör. `trafik.py iyilik`): kişi, sayfa, gün gün, en çok bakılan sayfalar, nereden gelindiği.
- **Yeni basılacak her karekod `https://raufenc.com/k/<ad>/` adresine gider**, doğrudan hedefe değil. Hedef her yer olabilir (bu site, GitHub Pages, YouTube, PDF). Sayfa ziyareti sayar (`k/git.js`), sonra hedefe gönderir.
  1. `k/kodlar.json` içine `"<ad>": {"hedef": "...", "not": "hangi kitap, hangi sayfa"}` ekle (ad: küçük harf, rakam, tire).
  2. `python3 scripts/karekod.py` → `k/<ad>/index.html` yazılır.
  3. Karekodu `https://raufenc.com/k/<ad>/` için üret; adla birlikte commit + push.
  - Basılmış bir `/k/` adı silinmez, değiştirilmez; yalnız hedefi değişebilir. `verifyKarekodPages` yayın kontrolü bunu korur.
- **vercel.json'da dış adrese yönlendirme kuralı ile karekod yapma**: sayfa açılmadığı için sayılamaz. (Üç eski NöroTerbiye adresi de bu yüzden 3 Aralık'ta sayaç sayfasına çevrildi.)
- **Sayım raporu:** `python3 scripts/karekod-sayim.py [gün]`; `/k/` sayfaları ile basılı kitap adreslerini (NöroTerbiye üçlüsü, masal, iyilik, 52beyit, `/aruz/?kitap` → `/k/sair-s108`) listeler. Hobby planı yalnız son 31 günü verir; anahtar eskiyse önce `vercel whoami`.

## İlmek İlmek Maarif (`/ilmek/`)

Maarif Modeli Ortak Metni'ni öğreten bölüm. `ilmek/index.html`, `ilmek/sozluk/`, `ilmek/tekrar/` ve `ilmek/veri.js` üretilir, elle düzenlenmez.

- İçerik: `scripts/ilmek/kavramlar-1.mjs`, `kavramlar-2.mjs` (187 kavram) ve `duraklar.mjs` (sorular, oyunlar, dünya karşılaştırması). Değişiklikten sonra `node scripts/ilmek/kur.mjs`.
- Kavramların `r` alanı resmî metinden AYNEN alıntıdır, `s` basılı sayfa numarasıdır. Yayından önce `python3 scripts/ilmek/dogrula.py <ortak-metin.pdf>` çalıştır; 0 sorun olmalı. PDF: mufredat.meb.gov.tr (Ortak Metin 2025, 158 sayfa).
- Ortak Metin yenilenirse önce PDF'i değiştirip denetimi çalıştır; bulunamayan alıntıları yeni metne göre düzelt.
- Alt bilgideki "Bakanlığın resmî yayını değildir" notu ve kaynak bağlantısı kalır; MEB amblemi kullanılmaz.

## Zil Çaldı (`/zil/`)

Maarif Modeli'ni bir okul gününü yaşatarak öğreten hikâyeli oyun. `/ilmek/` ders kitabı olarak kalır; ikisi ayrıdır.

- `zil/motor.js` (sahne, konuşma, ses, kart, defter), `zil/sahneler.js` (sekiz sahne ve son), `zil/seksek.js` (seksek ve giriş ekranı). Kavram verisi `/ilmek/veri.js` dosyasından gelir; o dosya taşınırsa oyun açılmaz.
- Kural: kavramın adı her sahnede EN SON söylenir; önce yaşanır, sonra adı gelir. Konuşmalar kısa tutulur.
- Deneme: `?sahne=4` o sahneden başlatır, `?hiz=5` hızlandırır. Dosya değişince `zil/index.html` içindeki `?v=` sayısını artır.
