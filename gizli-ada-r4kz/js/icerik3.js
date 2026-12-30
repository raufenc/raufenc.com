// Gizli Ada — üçüncü ada: 6. sınıf matematik 1. tema (çarpan ve kat, bölünebilme, asal sayılar, ortak kat)
(() => {
  const A = window.Ada;
  // false yapılırsa videolar çocuğun oyununda atlanır, yerine yalnız özet gelir; önizlemede hep görünür.
  A.DERS_ONAY = true;
  A.DERS = {
    carpan: { ad: "Çarpan ve kat", video: [{ id: "1rUVyezxA1k", ad: "Katları ve çarpanları anlayalım" }, { id: "LMsku0qS31E", ad: "Çarpanları ve katları bulma" }],
      on: { s: "12 kurabiyeyi hiç artmadan kaçar kişilik eşit tabaklara koyabilirsin?", c: ["4’erli", "5’erli", "7’şerli", "8’erli"] },
      ozet: ["3 × 4 = 12 ise 3 ve 4, 12’nin <b>çarpanıdır</b>. 12 de 3’ün ve 4’ün <b>katıdır</b>.", "Çarpan, sayıyı kalansız böler. 12’nin çarpanları: 1, 2, 3, 4, 6, 12.", "Çarpanlar biter, katlar bitmez: 3, 6, 9, 12, 15, 18 …", "1 her sayının çarpanıdır. Her sayı kendisinin hem çarpanı hem katıdır."],
      sorular: [
        { s: "Hangisi 20’nin çarpanıdır?", c: ["5", "40", "8", "3"], neden: "Çarpan, sayıyı kalansız böler. 20 ÷ 5 = 4, kalan yok. 40 ise 20’nin katıdır." },
        { s: "Hangisi 6’nın katıdır?", c: ["18", "3", "2", "16"], neden: "6’nın katları 6’şar sayarak bulunur: 6, 12, 18, 24 … 3 ve 2 ise 6’nın çarpanıdır." },
        { s: "Hangisi her sayının çarpanıdır?", c: ["1", "2", "0", "10"], neden: "Her sayı 1’e kalansız bölünür: 7 = 1 × 7, 15 = 1 × 15 …" },
      ] },
    bolunme: { ad: "Bölünebilme kuralları", video: [{ id: "uHQPLtDDtcc", ad: "Bölünebilme kuralları" }],
      on: { s: "Bölme yapmadan söyle: hangisi 5’e kalansız bölünür?", c: ["135", "153", "351", "513"] },
      ozet: ["<b>2</b>: son basamak çift. &nbsp; <b>5</b>: son basamak 0 ya da 5. &nbsp; <b>10</b>: son basamak 0.", "<b>3</b>: rakamların toplamı 3’ün katı. 471 → 4 + 7 + 1 = 12, bölünür.", "<b>9</b>: rakamların toplamı 9’un katı. 738 → 18, bölünür.", "<b>4</b>: son iki basamak 4’ün katı. 516 → 16, bölünür.", "<b>6</b>: hem 2’ye hem 3’e bölünüyorsa 6’ya da bölünür."],
      sorular: [
        { s: "Hangisi 3’e kalansız bölünür?", c: ["522", "523", "524", "526"], neden: "Rakamları topla: 5 + 2 + 2 = 9. 9, 3’ün katı olduğu için 522 bölünür. Son basamağa bakmak yetmez." },
        { s: "Hangisi 4’e kalansız bölünür?", c: ["732", "734", "742", "750"], neden: "Son iki basamağa bak: 32 = 4 × 8. 34, 42 ve 50 ise 4’ün katı değildir." },
        { s: "Hangisi 6’ya kalansız bölünür?", c: ["114", "116", "115", "106"], neden: "6 için iki şart var: sayı çift olmalı ve rakamları toplamı 3’ün katı olmalı. 114 çift; 1 + 1 + 4 = 6." },
      ] },
    asal: { ad: "Asal sayılar", video: [{ id: "bUa0jAf30ZY", ad: "Asal sayılar" }],
      on: { s: "7 bilyeyi eşit sıralara dizmek istiyorsun. Tek sıra yapmadan olur mu?", c: ["Olmaz, 7 başka türlü bölünmez", "Olur, 2 sıra yaparım", "Olur, 3 sıra yaparım", "Olur, 5 sıra yaparım"] },
      ozet: ["<b>Asal sayının</b> yalnız iki böleni vardır: 1 ve kendisi. 2, 3, 5, 7, 11, 13 …", "1 asal değildir, çünkü yalnız bir böleni var.", "2, çift olan tek asal sayıdır.", "Tek sayıların hepsi asal değil: 9 = 3 × 3, 21 = 3 × 7."],
      sorular: [
        { s: "Hangisi asal sayıdır?", c: ["23", "21", "27", "33"], neden: "21 = 3 × 7, 27 = 3 × 9, 33 = 3 × 11. 23’ü ise 1 ve 23’ten başka bölen yok." },
        { s: "1 neden asal değildir?", c: ["Yalnız bir böleni olduğu için", "Çok küçük olduğu için", "Tek sayı olduğu için", "Çift sayı olduğu için"], neden: "Asal olmak için tam iki farklı bölen gerekir. 1’in tek böleni yine 1’dir." },
        { s: "Çift olan asal sayı hangisidir?", c: ["2", "4", "6", "Hiç yok"], neden: "2’nin bölenleri 1 ve 2’dir, yani asaldır. Öbür çift sayılar 2’ye de bölündüğü için asal olamaz." },
      ] },
    ortak: { ad: "Ortak bölen, ortak kat", video: [{ id: "jhr-7svVO98", ad: "Ortak katı bulma" }],
      on: { s: "Bir otobüs 4, öbürü 6 dakikada bir geçiyor. Şimdi birlikte geçtiler. Kaç dakika sonra yine birlikte geçerler?", c: ["12", "10", "24", "6"] },
      ozet: ["4’ün katları: 4, 8, <b>12</b>, 16, 20, <b>24</b> … &nbsp; 6’nın katları: 6, <b>12</b>, 18, <b>24</b> …", "İkisinde de olanlar <b>ortak kattır</b>. İlk ortak kat 12.", "12’nin bölenleri: <b>1, 2, 3</b>, 4, <b>6</b>, 12. &nbsp; 18’in bölenleri: <b>1, 2, 3, 6</b>, 9, 18. Koyu olanlar <b>ortak bölendir</b>.", "“Ne zaman yine birlikte?” sorusunda ortak kat, “eşit ve en büyük parçalara böl” sorusunda ortak bölen aranır."],
      sorular: [
        { s: "6 ve 8’in ilk ortak katı kaçtır?", c: ["24", "48", "14", "2"], neden: "8’in katları: 8, 16, 24. Bunlardan 6’nın da katı olan ilki 24’tür. 48 de ortak kattır ama ilki değildir." },
        { s: "Hangisi 12 ve 20’nin ortak bölenidir?", c: ["4", "6", "5", "60"], neden: "12 ÷ 4 = 3 ve 20 ÷ 4 = 5; ikisini de kalansız böler. 6 yalnız 12’yi, 5 yalnız 20’yi böler." },
        { s: "24 ve 36 metrelik iki ip eşit uzunlukta parçalara kesilecek, hiç artmayacak. Ne aranır?", c: ["Ortak bölen", "Ortak kat", "İki sayının toplamı", "İki sayının çarpımı"], neden: "Parçanın uzunluğu iki ipi de kalansız bölmeli. Bu yüzden ortak bölen aranır." },
      ] },
    asalcarpan: { ad: "Asal çarpanlara ayırma", video: [{ id: "qUckVbgN4fo", ad: "Asal çarpanlara ayırma" }],
      on: { s: "12’yi yalnız asal sayıları çarparak nasıl yazarsın?", c: ["2 × 2 × 3", "2 × 6", "3 × 4", "1 × 12"] },
      ozet: ["Her sayı, asal sayıların çarpımı olarak yazılabilir. Bu, sayının <b>şifresi</b> gibidir.", "En küçük asaldan başla: 60 ÷ 2 = 30, 30 ÷ 2 = 15, 15 ÷ 3 = 5, 5 ÷ 5 = 1.", "60 = <b>2 × 2 × 3 × 5</b>", "Hangi yoldan gidersen git sonunda aynı asal sayılar çıkar."],
      sorular: [
        { s: "18’in asal çarpanlara ayrılmış hâli hangisidir?", c: ["2 × 3 × 3", "2 × 9", "3 × 6", "2 × 2 × 3"], neden: "9 ve 6 asal değildir, onlar da ayrılır: 18 = 2 × 9 = 2 × 3 × 3." },
        { s: "2 × 2 × 7 hangi sayının şifresidir?", c: ["28", "14", "11", "227"], neden: "Sırayla çarp: 2 × 2 = 4, 4 × 7 = 28." },
      ] },
  };
  A.BOLGELER.push(
    { no: 11, ad: "Taş Bahçe", bg: "bg_bahce", x: 0, y: 0, ist: [
      { oyun: "ders", ad: "Bahçenin Sırrı", yazi: "Bu adada kapıları sayılar açıyor. Önce ilk sırrı öğren.", prm: { ders: "carpan" } },
      { oyun: "tarla", ad: "Fidan Tarlası", yazi: "Fidanları dikdörtgen tarlalara diz. Bütün yolları bulabilir misin?", prm: { liste: [12, 18, 13, 24, 36] } },
      { oyun: "sayi", ad: "Çarpan Koşusu", yazi: "Tabeladaki sayının çarpanını taşıyan kapıdan geç!", prm: { konu: "carpan", adet: 14 } },
    ] },
    { no: 12, ad: "Asma Köprü", bg: "bg_kopru", x: 0, y: 0, ist: [
      { oyun: "ders", ad: "Köprünün Kuralı", yazi: "Köprüden geçmek için bölme yapmadan bilmen gereken kurallar var.", prm: { ders: "bolunme" } },
      { oyun: "sayi", ad: "Kural Koşusu", yazi: "Tabelaya uyan kapıdan geç. Bölme yapma, kuralı kullan!", prm: { konu: "bolunen", adet: 16 } },
      { oyun: "varil", ad: "Köprü Altı Varilleri", yazi: "Köprünün altından variller geçiyor. Yakala!", prm: { sn: 100 } },
    ] },
    { no: 13, ad: "Elmas Ocağı", bg: "bg_ocak", x: 0, y: 0, ist: [
      { oyun: "ders", ad: "Bölünmeyen Elmaslar", yazi: "Bazı sayılar elmas gibidir, parçalanmaz.", prm: { ders: "asal" } },
      { oyun: "kalbur", ad: "Elmas Kalburu", yazi: "Taşları ele, elmasları bul!", prm: { en: 50 } },
      { oyun: "sayi", ad: "Elmas Koşusu", yazi: "Üç kapıdan yalnız biri asal. Onu seç!", prm: { konu: "asal", adet: 14, engelli: true } },
    ] },
    { no: 14, ad: "İki Fener", bg: "bg_fenerler", x: 0, y: 0, ist: [
      { oyun: "ders", ad: "Fenerlerin Buluşması", yazi: "İki fener ne zaman birlikte yanar? Sırrı burada.", prm: { ders: "ortak" } },
      { oyun: "fenerler", ad: "Mercan ile Deniz", yazi: "Fenerlerin birlikte yanacağı ilk saniyeyi tahmin et.", prm: {} },
      { oyun: "plan", ad: "Gece Haritası", yazi: "Karanlıkta yolunu planla.", prm: { adet: 5 } },
    ] },
    { no: 15, ad: "Şifreli Kapı", bg: "bg_kapi", x: 0, y: 0, ist: [
      { oyun: "ders", ad: "Sayıların Şifresi", yazi: "Kapının üstünde şifreler var. Nasıl çözüldüğünü öğren.", prm: { ders: "asalcarpan" } },
      { oyun: "kirici", ad: "Şifre Kırıcı", yazi: "Sayıyı asal çarpanlarına ayır, kilitleri aç!", prm: { liste: [12, 30, 45, 56, 84, 99] } },
      { oyun: "sayi", ad: "Son Koşu", yazi: "Bütün kurallar bir arada. Tabelayı iyi oku!", prm: { konu: "karisik", adet: 18, engelli: true } },
      { oyun: "mesaj", ad: "Kaptana Ders", yazi: "Martı Kaptan asal sayıları hiç duymamış.", prm: { hikaye: "asal-anlat", sessiz: true, soru: "Martı Kaptan asal sayının ne olduğunu bilmiyor. Ona örnek vererek anlat!" } },
    ] },
  );
  [[29, 45], [40.8, 33], [51.4, 45], [61.4, 25], [71.5, 41]].forEach((k, i) => { A.BOLGELER[10 + i].x = k[0]; A.BOLGELER[10 + i].y = k[1]; });
  A.ADALAR.push({ ad: "Şifreli Ada", harita: "bg_harita3", bas: 10, son: 15, ses: "ada3" });
})();
