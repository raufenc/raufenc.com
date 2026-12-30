// Pre A1 Arapça kitabı (v16) anketi. Hem sayfa hem /api/anket bu listeyi kullanır.
// tur: 'tek' (bir seçenek) ya da 'cok' (birden fazla). sor: seçilince sebep kutusu açılan seçenekler.
const U = ['Uygun', 'Uygun değil', 'Fark etmez'];
export const SORULAR = [
  { id: 'cezim', tur: 'tek', sayfa: 88, soru: 'Cezim, şedde, tenvin ve ال takısı 1. dersin sonuna alınsın', simdi: 'Şimdi 2. derste, diyalogların arasında (s. 88–103).', sec: U, sor: [1] },
  { id: 'med', tur: 'tek', sayfa: 37, soru: 'Med sayfaları azalsın, kısa harekeler bütün harflerle çalışılsın', simdi: 'Şimdi med harfleri yedi sayfa, kısa harekeler az harfle çalışılıyor (s. 32–45).', sec: U, sor: [1] },
  { id: 'hemze', tur: 'tek', sayfa: 49, soru: 'Hemze, ى ve ة iki sayfaya bölünsün, ؤ ile ئ yalnız tanıtılsın', simdi: 'Şimdi üçü tek sayfada (s. 49).', sec: U, sor: [1] },
  { id: 'sayilar', tur: 'tek', sayfa: 97, soru: 'Sayılar dört sayfadan ikiye insin', simdi: 'Şarkı ve rakam yazımı kalır (s. 96–99).', sec: U, sor: [1] },
  { id: 'sifir', tur: 'tek', sayfa: 99, soru: 'Sıfır (٠) eklensin mi?', simdi: 'İçerik çerçevesinde 1–10 yazıyor, sıfır geçmiyor.', sec: ['Eklensin', 'Eklenmesin', 'Fark etmez'], sor: [] },
  { id: 'semsi', tur: 'tek', sayfa: 100, soru: 'Şemsî ve kamerî harf sayfalarındaki kelimeler azalsın', simdi: 'Şimdi her harfe bir kelime var, toplam 28 (s. 100–101).', sec: U, sor: [1] },
  { id: 'ders', tur: 'tek', soru: 'Kitap kaç ders olsun?', simdi: 'Şimdi iki ders var: selamlaşma ve tanışma.', sec: ['İki ders kalsın, içi kısa bölümlere ayrılsın', '4–6 derse bölünsün', 'Şimdiki gibi kalsın'], sor: [] },
  { id: 'tenvin', tur: 'tek', sayfa: 92, soru: 'Tenvin hangi sırayla verilsin?', simdi: 'Harekeler بَ بُ بِ sırasıyla veriliyor.', sec: ['بًا بٌ بٍ harekelerle aynı sıra', 'بًا بٍ بٌ şimdiki sıra', 'Fark etmez'], sor: [] },
  { id: 'he', tur: 'tek', sayfa: 13, soru: 'Tek başına yazılan he nasıl gösterilsin?', simdi: 'Şimdi harf tablosunda ه yazıyor (s. 13).', sec: ['Tanıtım ve dinlemede هـ, yazma sayfalarında ه', 'Her yerde هـ', 'Her yerde ه'], sor: [] },
  { id: 'dikte', tur: 'tek', sayfa: 114, soru: 'Öğrenci modele bakmadan, yalnız duyarak kelime yazsın mı?', simdi: 'Alan becerileri belgesi bu seviyede yazmayı «model yardımıyla» diye tarif ediyor.', sec: ['Hayır, model hep olsun', 'Evet, ders sonlarında olsun', 'Fark etmez'], sor: [] },
  { id: 'misal', tur: 'tek', sayfa: 30, soru: 'Örneklerdeki «مِثال» yazısı kalsın mı?', simdi: 'Örnekler zaten kırmızı yazılıyor.', sec: ['Kalsın', 'Kalksın', 'Fark etmez'], sor: [] },
  { id: 'eklensin', tur: 'cok', soru: 'Hangileri mutlaka eklensin?', simdi: 'İstediğiniz kadar seçin.', sec: ['Harflerden önce çizgi çalışması', 'Yakın seslerin çıkışını gösteren ağız çizimi', 'Diyalogdan önce kısa cümle okuma', 'Ders sonunda kelime listesiz yazma sayfası', 'Ders aralarına bulmaca ve oyun', 'Öğrencilerin birbirine yönerge verdiği etkinlik'] },
  { id: 'etkinlik', tur: 'cok', soru: 'Gönderilen etkinliklerden hangileri mutlaka kitapta olsun?', simdi: 'Bu dokuzu v16’da yok ya da değiştirilerek kondu. Öbür 20 etkinlik kitapta var.', sec: ['Başı koyu, gerisi noktalı harfi tamamlama', 'Harekeyi değiştirip yeni kelime yazma (كَتَبَ / كُتِبَ)', 'Daktilo tuşlarından cümle kurma', 'Farklı harekeli olanı yazma', 'Okunmayan harfleri yazma', 'Med harfi ekleyip yeni kelime yazma (جَمَل / جَمال)', 'Benzer sesli 8 kelime çifti', 'İki özlü sözü noktalı yazma', 'Zincir biçiminde kelime ağı'] },
];
