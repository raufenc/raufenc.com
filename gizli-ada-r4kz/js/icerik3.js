// Gizli Ada — üçüncü ada: 6. sınıf matematik 1. tema (çarpan ve kat, bölünebilme, asal sayılar, ortak kat)
(() => {
  const A = window.Ada;
  // false yapılırsa videolar çocuğun oyununda atlanır, yerine yalnız özet gelir; önizlemede hep görünür.
  A.DERS_ONAY = true;
  // Her kilit: v = görevin sayıları değişen hâlleri, video = [başlangıç, bitiş] saniyesi, bak = izlerken aranacak şey, kural = püf noktası
  A.DERS = {
    carpan: { ad: "Çarpan ve kat", video: "LMsku0qS31E",
      ozet: ["3 × 4 = 12 ise 3 ve 4, 12’nin <b>çarpanıdır</b>. 12 de 3’ün ve 4’ün <b>katıdır</b>.", "Çarpan, sayıyı kalansız böler. Çarpanlar biter, katlar bitmez.", "1 her sayının çarpanıdır. Her sayı kendisinin hem çarpanı hem katıdır."],
      kilit: [
        { ad: "çarpan bul", video: [170, 206], bak: "İzlerken bul: Hoca 14’ün 154’ü böldüğünü nereden anlıyor?", kural: "Çarpan, sayıyı <b>kalansız</b> bölen sayıdır. 154 ÷ 14 = 11, kalan 0. Demek ki 14, 154’ün çarpanıdır.",
          v: [{ t: "sec", s: "24’ün bütün çarpanlarını topla", dogru: [2, 3, 6, 8, 12], yanlis: [5, 7, 9], neden: "2, 3, 6, 8 ve 12 sayılarının hepsi 24’ü kalansız böler." }, { t: "sec", s: "30’un bütün çarpanlarını topla", dogru: [2, 3, 5, 6, 10, 15], yanlis: [4, 8], neden: "30’u kalansız bölenler: 2, 3, 5, 6, 10, 15." }, { t: "sec", s: "20’nin bütün çarpanlarını topla", dogru: [2, 4, 5, 10], yanlis: [3, 6, 8, 40], neden: "20 = 2 × 10 = 4 × 5. 40 ise 20’nin katı." }] },
        { ad: "kat bul", video: [218, 304], bak: "İzlerken bul: 14’ün katlarını yazmak için hep ne ekliyor?", kural: "Katları bulmak için sayıyı <b>üst üste ekle</b>: 14, 28, 42, 56, 70 …",
          v: [{ t: "sec", s: "12’nin katlarını topla", dogru: [24, 36, 48, 60], yanlis: [26, 32, 50, 54], neden: "12’şer say: 12, 24, 36, 48, 60." }, { t: "sec", s: "15’in katlarını topla", dogru: [30, 45, 60, 75], yanlis: [25, 40, 55, 65], neden: "15’er say: 15, 30, 45, 60, 75." }, { t: "yaz", s: "9’un 7. katı kaçtır?", dogru: [63], neden: "9 × 7 = 63." }] },
        { ad: "ikisi birden", kural: "İki şartı sırayla dene. Önce 4’ün katı olanları ayır: 4, 8, 12, 16, 20, 40. Sonra bunlardan <b>40’ı kalansız bölenleri</b> bırak.",
          v: [{ t: "sec", s: "Hem 4’ün katı hem 40’ın çarpanı olanları topla", dogru: [4, 8, 20, 40], yanlis: [5, 10, 12, 16], neden: "4, 8, 20 ve 40: hem 4’ün katı hem 40’ı kalansız bölüyor." }, { t: "sec", s: "Hem 3’ün katı hem 36’nın çarpanı olanları topla", dogru: [3, 6, 9, 12, 18], yanlis: [4, 15, 24], neden: "3, 6, 9, 12 ve 18: hem 3’ün katı hem 36’yı kalansız bölüyor." }] },
      ] },
    bolunme: { ad: "Bölünebilme kuralları", video: "uHQPLtDDtcc",
      ozet: ["<b>2</b>: son basamak çift. &nbsp; <b>5</b>: son basamak 0 ya da 5. &nbsp; <b>10</b>: son basamak 0.", "<b>3</b> ve <b>9</b>: rakamları topla; toplam 3’ün (9’un) katıysa bölünür.", "<b>4</b>: son iki basamak 4’ün katı. &nbsp; <b>6</b>: hem 2’ye hem 3’e bölünür."],
      kilit: [
        { ad: "3 kuralı", video: [128, 181], bak: "İzlerken bul: Hoca 3’e bölünmeyi anlamak için rakamlara ne yapıyor?", kural: "Rakamları <b>topla</b>. Toplam 3’ün katıysa sayı 3’e bölünür: 5 + 6 + 7 + 0 = 18, olur.",
          v: [{ t: "bosluk", s: "Boş kutuya öyle bir rakam koy ki sayı 3’e bölünsün", kalip: "4_7", dogru: [1, 4, 7], ipucu: "Rakamların toplamı 3’ün katı olmadı.", neden: "4 + 7 = 11. Yanına 1, 4 ya da 7 gelince toplam 3’ün katı olur." }, { t: "bosluk", s: "Bu kez de sayı 3’e bölünsün", kalip: "8_3", dogru: [1, 4, 7], ipucu: "Rakamların toplamı 3’ün katı olmadı.", neden: "8 + 3 = 11. 12, 15 ya da 18’e tamamlaman gerekiyordu." }, { t: "bosluk", s: "Bu sayı da 3’e bölünsün", kalip: "26_", dogru: [1, 4, 7], ipucu: "Rakamların toplamı 3’ün katı olmadı.", neden: "2 + 6 = 8. 9, 12 ya da 15’e tamamla." }] },
        { ad: "4 kuralı", video: [191, 242], bak: "İzlerken bul: 4 için sayının neresine bakıyor?", kural: "Yalnız <b>son iki basamağa</b> bak. Son iki basamak 4’ün katıysa sayı 4’e bölünür.",
          v: [{ t: "sec", s: "4’e bölünen sayıları topla", dogru: [316, 524, 948], yanlis: [418, 730, 622], neden: "Son iki basamak: 16, 24 ve 48 hep 4’ün katı." }, { t: "sec", s: "4’e bölünen sayıları topla", dogru: [532, 760, 912], yanlis: [534, 750, 926], neden: "32, 60 ve 12, 4’ün katı; 34, 50 ve 26 değil." }] },
        { ad: "6 kuralı", video: [258, 295], bak: "İzlerken bul: 6’ya bölünmek için hangi iki şart gerekiyor?", kural: "İki şart birden: sayı <b>çift</b> olacak ve rakamları toplamı <b>3’ün katı</b> olacak.",
          v: [{ t: "bosluk", s: "Sayı 6’ya bölünsün", kalip: "53_", dogru: [4], ipucu: "Hem çift olmalı hem rakamları toplamı 3’ün katı.", neden: "534 çift, 5 + 3 + 4 = 12 de 3’ün katı." }, { t: "bosluk", s: "Bu sayı da 6’ya bölünsün", kalip: "71_", dogru: [4], ipucu: "Hem çift olmalı hem rakamları toplamı 3’ün katı.", neden: "714 çift, 7 + 1 + 4 = 12." }] },
        { ad: "5 ve 9 birden", video: [296, 350], bak: "İzlerken bul: 9’un kuralı hangi kurala benziyor?", kural: "5 için son basamak 0 ya da 5. 9 için rakamların toplamı <b>9’un katı</b>.",
          v: [{ t: "sec", s: "Hem 5’e hem 9’a bölünenleri topla", dogru: [135, 270, 405], yanlis: [145, 235, 395], neden: "135, 270 ve 405: rakamları toplamı 9, sonları 5 ya da 0." }, { t: "sec", s: "Hem 5’e hem 9’a bölünenleri topla", dogru: [225, 360, 585], yanlis: [215, 370, 580], neden: "2+2+5 = 9, 3+6+0 = 9, 5+8+5 = 18." }] },
      ] },
    asal: { ad: "Asal sayılar", video: "bUa0jAf30ZY",
      ozet: ["<b>Asal sayının</b> yalnız iki böleni vardır: 1 ve kendisi. 2, 3, 5, 7, 11, 13 …", "1 asal değildir, çünkü yalnız bir böleni var. 2, çift olan tek asal sayıdır.", "Tek sayıların hepsi asal değil: 51 = 3 × 17."],
      kilit: [
        { ad: "elmasları seç", video: [60, 129], bak: "İzlerken bul: Hoca 1’i neden asal saymıyor?", kural: "Asal sayının <b>tam iki</b> böleni vardır: 1 ve kendisi. 1’in tek böleni olduğu için asal değildir.",
          v: [{ t: "sec", s: "Asal olan taşları topla", dogru: [2, 5, 7, 11], yanlis: [1, 4, 9, 12], neden: "2, 5, 7 ve 11’in 1 ve kendisinden başka böleni yok. 1 asal değil, 9 = 3 × 3." }, { t: "sec", s: "Asal olan taşları topla", dogru: [3, 13, 17, 19], yanlis: [1, 6, 15, 21], neden: "15 = 3 × 5, 21 = 3 × 7. 1 ise asal değil." }] },
        { ad: "saklanan asal değiller", video: [315, 378], bak: "İzlerken bul: 16’nın asal olmadığını nasıl gösteriyor?", kural: "Asal mı diye anlamak için 2, 3, 5, 7 ile <b>bölmeyi dene</b>. Biri kalansız bölerse asal değildir.",
          v: [{ t: "sec", s: "Dikkat, tuzak var! Asal olanları topla", dogru: [23, 29, 31, 37], yanlis: [21, 27, 33, 39], neden: "21, 27, 33 ve 39’un hepsi 3’e bölünür." }, { t: "sec", s: "Yine tuzak var. Asal olanları topla", dogru: [41, 43, 47], yanlis: [35, 45, 49, 55], neden: "35, 45 ve 55, 5’e; 49 ise 7’ye bölünür." }] },
        { ad: "sahte elmas", video: [379, 412], bak: "İzlerken bul: 51 neden asal değilmiş?", kural: "Rakamları toplamak işe yarar: 5 + 1 = 6, demek ki 51, 3’e bölünür: 51 = 3 × 17.",
          v: [{ t: "yaz", s: "57 elmas gibi görünüyor ama değil. Kır onu!", on: "57 = 3 × ", dogru: [19], ipucu: "3 ile çarpınca 57 olmalı.", neden: "3 × 19 = 57." }, { t: "yaz", s: "87 de sahte. Kır!", on: "87 = 3 × ", dogru: [29], ipucu: "3 ile çarpınca 87 olmalı.", neden: "3 × 29 = 87." }] },
      ] },
    ortak: { ad: "Ortak kat, ortak bölen", video: "jhr-7svVO98",
      ozet: ["4’ün katları: 4, 8, <b>12</b>, 16 … &nbsp; 6’nın katları: 6, <b>12</b>, 18 … İlk <b>ortak kat</b> 12.", "İki sayıyı da kalansız bölen sayı <b>ortak bölendir</b>.", "“Ne zaman yine birlikte?” ortak kat; “eşit parçalara böl, artmasın” ortak bölen."],
      kilit: [
        { ad: "ilk ortak kat", video: [218, 250], bak: "İzlerken bul: İki sıra sayı yazıp neyi arıyor?", kural: "İki sayının katlarını <b>alt alta yaz</b>. İkisinde de görünen ilk sayı, ilk ortak kattır.",
          v: [{ t: "yaz", s: "8’in katı da olsun, 12’nin katı da. En küçüğü kaç?", dogru: [24], ipucu: "İkisinin de katı olmalı ve en küçüğü olmalı.", neden: "8, 16, 24 ve 12, 24: ilk buluştukları sayı 24." }, { t: "yaz", s: "6 ve 10’un ilk ortak katı kaç?", dogru: [30], ipucu: "İkisinin de katı olmalı ve en küçüğü olmalı.", neden: "10, 20, 30: 30, 6’nın da katı." }, { t: "yaz", s: "9 ve 6’nın ilk ortak katı kaç?", dogru: [18], ipucu: "İkisinin de katı olmalı ve en küçüğü olmalı.", neden: "9, 18: 18, 6’nın da katı." }] },
        { ad: "otobüsler", video: [218, 250], bak: "İzlerken düşün: Bu listeyi otobüslere nasıl uygularsın?", kural: "10’ar sayarak birinci otobüsün, 15’er sayarak ikinci otobüsün geçtiği dakikaları yaz. <b>İlk ortak dakikayı</b> bul.",
          v: [{ t: "yaz", s: "Bir otobüs 10, öbürü 15 dakikada bir geçiyor. Şimdi birlikte geçtiler. Kaç dakika sonra yine birlikte geçerler?", dogru: [30], ipucu: "İki otobüsün de o dakikada geçmesi gerek.", neden: "10, 20, 30 ve 15, 30: otuzuncu dakikada buluşurlar." }, { t: "yaz", s: "Mercan 12, Deniz 20 saniyede bir yanıyor. Şimdi birlikte yandılar. Kaç saniye sonra yine birlikte yanarlar?", dogru: [60], ipucu: "İki fenerin de o saniyede yanması gerek.", neden: "20, 40, 60: 60, 12’nin de katı." }] },
        { ad: "ortak bölen", kural: "Önce küçük sayının bölenlerini bul. Sonra bunlardan <b>öbür sayıyı da kalansız bölenleri</b> seç.",
          v: [{ t: "sec", s: "Hem 12’yi hem 18’i kalansız bölenleri topla", dogru: [1, 2, 3, 6], yanlis: [4, 9, 12, 5], neden: "1, 2, 3 ve 6 ikisini de böler. 4 yalnız 12’yi, 9 yalnız 18’i böler." }, { t: "sec", s: "Hem 20’yi hem 30’u kalansız bölenleri topla", dogru: [1, 2, 5, 10], yanlis: [3, 4, 6, 15], neden: "1, 2, 5 ve 10 ikisini de böler." }] },
      ] },
    asalcarpan: { ad: "Asal çarpanlara ayırma", video: "qUckVbgN4fo",
      ozet: ["Her sayı, asal sayıların çarpımı olarak yazılabilir. Bu, sayının <b>şifresi</b> gibidir.", "En küçük asaldan başla: 75 = 3 × 25 = <b>3 × 5 × 5</b>", "Hangi yoldan gidersen git sonunda aynı asal sayılar çıkar."],
      kilit: [
        { ad: "ilk adım", video: [138, 209], bak: "İzlerken bul: 75 için önce hangi sayıyı deniyor, sonra hangisi oluyor?", kural: "<b>En küçük asaldan</b> başla: 2 olur mu? Olmazsa 3, o da olmazsa 5, sonra 7.",
          v: [{ t: "yaz", s: "63’ü kalansız bölen en küçük asal sayı kaç?", dogru: [3], ipucu: "Asal olmalı, 63’ü bölmeli ve en küçüğü olmalı.", neden: "63 tek, 2 olmaz. 6 + 3 = 9, demek ki 3 böler." }, { t: "yaz", s: "35’i kalansız bölen en küçük asal sayı kaç?", dogru: [5], ipucu: "Asal olmalı, 35’i bölmeli ve en küçüğü olmalı.", neden: "2 olmaz, 3 olmaz (3 + 5 = 8). 5 böler." }] },
        { ad: "sonuna kadar kır", video: [210, 262], bak: "İzlerken bul: 25’e gelince neden durmuyor?", kural: "Kalan sayı asal olana kadar devam et: 75 = 3 × 25, 25 de 5 × 5.",
          v: [{ t: "kir", s: "45’i asal parçalarına ayır", n: 45, neden: "45 = 3 × 3 × 5." }, { t: "kir", s: "50’yi asal parçalarına ayır", n: 50, neden: "50 = 2 × 5 × 5." }] },
        { ad: "şifreyi oku", kural: "Şifreyi okumak için sayıları <b>sırayla çarp</b>: 2 × 2 = 4, 4 × 3 = 12, 12 × 5 = 60.",
          v: [{ t: "yaz", s: "2 × 3 × 3 × 5 hangi sayının şifresi?", dogru: [90], ipucu: "Sırayla çarp, acele etme.", neden: "2 × 3 = 6, 6 × 3 = 18, 18 × 5 = 90." }, { t: "yaz", s: "2 × 2 × 3 × 7 hangi sayının şifresi?", dogru: [84], ipucu: "Sırayla çarp, acele etme.", neden: "4 × 3 = 12, 12 × 7 = 84." }] },
      ] },
  };
  A.BOLGELER.push(
    { no: 11, ad: "Taş Bahçe", bg: "bg_bahce", x: 0, y: 0, ist: [
      { oyun: "ders", ad: "Üç Kilitli Sandık", yazi: "Martı Kaptan bir sandık buldu ama kilitleri sayılarla açılıyor. Sen açabilir misin?", prm: { ders: "carpan" } },
      { oyun: "tarla", ad: "Fidan Tarlası", yazi: "Fidanları dikdörtgen tarlalara diz. Bütün yolları bulabilir misin?", prm: { liste: [12, 18, 13, 24, 36] } },
      { oyun: "sayi", ad: "Çarpan Koşusu", yazi: "Tabeladaki sayının çarpanını taşıyan kapıdan geç!", prm: { konu: "carpan", adet: 14 } },
    ] },
    { no: 12, ad: "Asma Köprü", bg: "bg_kopru", x: 0, y: 0, ist: [
      { oyun: "ders", ad: "Köprünün Kilitleri", yazi: "Köprünün dört kilidi var. Bölme yapmadan açmanın yolu gizli.", prm: { ders: "bolunme" } },
      { oyun: "sayi", ad: "Kural Koşusu", yazi: "Tabelaya uyan kapıdan geç. Bölme yapma, kuralı kullan!", prm: { konu: "bolunen", adet: 16 } },
      { oyun: "varil", ad: "Köprü Altı Varilleri", yazi: "Köprünün altından variller geçiyor. Yakala!", prm: { sn: 100 } },
    ] },
    { no: 13, ad: "Elmas Ocağı", bg: "bg_ocak", x: 0, y: 0, ist: [
      { oyun: "ders", ad: "Elmas Sandığı", yazi: "Sandığı yalnız gerçek elmasları tanıyan açabilir. Tuzaklara dikkat!", prm: { ders: "asal" } },
      { oyun: "kalbur", ad: "Elmas Kalburu", yazi: "Taşları ele, elmasları bul!", prm: { en: 50 } },
      { oyun: "sayi", ad: "Elmas Koşusu", yazi: "Üç kapıdan yalnız biri asal. Onu seç!", prm: { konu: "asal", adet: 14, engelli: true } },
    ] },
    { no: 14, ad: "İki Fener", bg: "bg_fenerler", x: 0, y: 0, ist: [
      { oyun: "ders", ad: "Fenercinin Sandığı", yazi: "Fenerci sandığını ortak sayılarla kilitlemiş.", prm: { ders: "ortak" } },
      { oyun: "fenerler", ad: "Mercan ile Deniz", yazi: "Fenerlerin birlikte yanacağı ilk saniyeyi tahmin et.", prm: {} },
      { oyun: "plan", ad: "Gece Haritası", yazi: "Karanlıkta yolunu planla.", prm: { adet: 5 } },
    ] },
    { no: 15, ad: "Şifreli Kapı", bg: "bg_kapi", x: 0, y: 0, ist: [
      { oyun: "ders", ad: "Şifreli Sandık", yazi: "Son sandık! Her sayının gizli bir şifresi var.", prm: { ders: "asalcarpan" } },
      { oyun: "kirici", ad: "Şifre Kırıcı", yazi: "Sayıyı asal çarpanlarına ayır, kilitleri aç!", prm: { liste: [12, 30, 45, 56, 84, 99] } },
      { oyun: "sayi", ad: "Son Koşu", yazi: "Bütün kurallar bir arada. Tabelayı iyi oku!", prm: { konu: "karisik", adet: 18, engelli: true } },
      { oyun: "mesaj", ad: "Kaptana Ders", yazi: "Martı Kaptan asal sayıları hiç duymamış.", prm: { hikaye: "asal-anlat", sessiz: true, soru: "Martı Kaptan asal sayının ne olduğunu bilmiyor. Ona örnek vererek anlat!" } },
    ] },
  );
  [[29, 45], [40.8, 33], [51.4, 45], [61.4, 25], [71.5, 41]].forEach((k, i) => { A.BOLGELER[10 + i].x = k[0]; A.BOLGELER[10 + i].y = k[1]; });
  A.ADALAR.push({ ad: "Şifreli Ada", harita: "bg_harita3", bas: 10, son: 15, ses: "ada3" });
})();
