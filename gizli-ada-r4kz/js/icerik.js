// Gizli Ada — içerik: bölgeler, metinler, sorular, maddeler
(() => {
  const A = window.Ada;

  // Sesli yönergeler: sira = geçilecek kapı renkleri; yasak = "geçme" denilen renk
  A.YONERGE = {
    y1: { sira: ["mavi"] }, y2: { sira: ["sari"] }, y3: { sira: ["kirmizi"] }, y4: { sira: ["yesil"] },
    y5: { sira: ["kirmizi", "mavi"] }, y6: { sira: ["sari", "yesil"] }, y7: { sira: ["mavi", "sari"] }, y8: { sira: ["yesil", "kirmizi"] },
    y9: { sira: ["sari"], yasak: "mavi", tur: "olumsuz" }, y10: { sira: ["yesil"], yasak: "kirmizi", tur: "olumsuz" },
    y11: { sira: ["yesil", "kirmizi", "mavi"] }, y12: { sira: ["sari", "mavi", "yesil"] }, y13: { sira: ["kirmizi", "sari", "yesil"] },
    y14: { sira: ["yesil", "sari"], tur: "once" }, y15: { sira: ["mavi", "kirmizi"], tur: "sonra" }, y16: { sira: ["mavi", "kirmizi"], tur: "once" },
    y17: { sira: ["mavi", "yesil", "kirmizi", "sari"] }, y18: { sira: ["sari", "kirmizi", "mavi", "yesil"] }, y19: { sira: ["yesil", "mavi", "sari", "kirmizi"] },
    y20: { sira: ["kirmizi", "yesil", "mavi", "sari", "yesil"] }, y21: { sira: ["sari", "mavi", "yesil", "kirmizi", "mavi"] }, y22: { sira: ["mavi", "kirmizi", "sari", "yesil", "kirmizi"] },
  };

  // Okuma metinleri. s: soru, c: seçenekler (ilki doğru; ekranda karıştırılır), t: soru türü
  A.METIN = {
    a: {
      ad: "Fenerdeki Not", duzey: 1,
      yazi: "Adanın en yüksek yerinde eski bir deniz feneri vardır. Fenerin bekçisi Yaşar Amca, her akşam güneş batmadan önce merdivenleri çıkar ve büyük lambayı yakar. Lamba yanınca gemiler kayalıkları görür ve güvenle geçer. Bir akşam Yaşar Amca hastalandı ve yataktan kalkamadı. O gece lambayı torunu Defne yaktı. Sabah olunca balıkçılar Defne’ye bir sepet balık getirip teşekkür ettiler.",
      sorular: [
        { t: "bilgi", s: "Deniz feneri nerededir?", c: ["Adanın en yüksek yerinde", "Limanın yanında", "Köyün ortasında", "Ormanın içinde"] },
        { t: "bilgi", s: "Yaşar Amca lambayı ne zaman yakar?", c: ["Güneş batmadan önce", "Sabah erkenden", "Gece yarısı", "Öğle vakti"] },
        { t: "neden", s: "Lamba neden yakılır?", c: ["Gemiler kayalıkları görsün diye", "Balıklar kıyıya gelsin diye", "Ada sıcak olsun diye", "Bekçi kitap okusun diye"] },
        { t: "cikarim", s: "Balıkçılar Defne’ye neden teşekkür etti?", c: ["O gece lambayı o yaktığı için", "Onlara balık tuttuğu için", "Dedesine çorba yaptığı için", "Feneri boyadığı için"] },
        { t: "sira", s: "Olayları oluş sırasına göre diz.", sira: ["Yaşar Amca hastalandı.", "Defne lambayı yaktı.", "Balıkçılar balık getirdi."] },
      ],
    },
    b: {
      ad: "Karıncaların Yolu", duzey: 2,
      yazi: "Karıncalar yiyecek bulduklarında yuvaya dönerken yere gözle görülmeyen bir koku bırakır. Öteki karıncalar bu kokuyu izleyerek yiyeceğe ulaşır. Yiyecek ne kadar çoksa o kadar çok karınca aynı yoldan geçer ve koku güçlenir. Yiyecek bitince yoldan geçen karınca azalır, koku da yavaş yavaş kaybolur. Böylece karıncalar boş yere yürümez. Bilim insanları bu yöntemi inceleyip kargo araçlarına en kısa yolu bulduran bilgisayar programları yazdılar. Yani küçücük bir karınca, kocaman şehirlerdeki paketlerin evimize daha çabuk gelmesine yardım etmiş oldu.",
      sorular: [
        { t: "bilgi", s: "Karıncalar yuvaya dönerken yere ne bırakır?", c: ["Bir koku", "Küçük taşlar", "Yaprak parçaları", "Yiyecek kırıntıları"] },
        { t: "neden", s: "Koku ne zaman güçlenir?", c: ["Aynı yoldan çok karınca geçince", "Hava soğuyunca", "Yiyecek bitince", "Karıncalar uyuyunca"] },
        { t: "cikarim", s: "Yiyecek bitince koku neden kaybolur?", c: ["O yoldan geçen karınca azaldığı için", "Yağmur yağdığı için", "Karıncalar kokuyu sildiği için", "Yuva taşındığı için"] },
        { t: "kelime", s: "Yazıdaki “inceleyip” sözü hangi anlamda kullanılmış?", c: ["Dikkatle araştırıp", "Hemen unutup", "Yüksek sesle okuyup", "Küçültüp"] },
        { t: "anafikir", s: "Bu yazı en çok neyi anlatıyor?", c: ["Karıncaların yol bulma yönteminin insanlara da fikir verdiğini", "Karıncaların ne kadar hızlı koştuğunu", "Kargo araçlarının nasıl tamir edildiğini", "Karıncaların kışın ne yediğini"] },
      ],
    },
    c: {
      ad: "Pazardaki Terazi", duzey: 3,
      yazi: "Selim, cumartesi günleri dedesinin tezgâhında çalışırdı. Dedesi domatesleri tartarken terazinin kefesine her zaman bir tane fazla koyardı. Selim bir gün dayanamayıp sordu: “Dede, böyle yaparsan zarar etmez misin?” Dedesi gülümsedi, cevap vermedi. Öğleye doğru karşı tezgâhtaki satıcı bağırmaya başladı; bir müşteri eksik tartıldığını söylüyordu. Kalabalık toplandı, sonra kimse o tezgâha yaklaşmadı. Aynı saatlerde Selim’in dedesinin önünde uzun bir kuyruk oluşmuştu. Akşam kasayı sayarken Selim, karşı tezgâhın sandıklarının hâlâ dolu olduğunu, kendi sandıklarının ise boşaldığını gördü. Dedesi bozuk paraları keseye koyarken, “Bir domates,” dedi, “bazen bütün bir tezgâhı satar.” Selim o an sabahki sorusunun cevabını almıştı.",
      sorular: [
        { t: "bilgi", s: "Dedesi domatesleri tartarken ne yapardı?", c: ["Kefeye bir tane fazla koyardı", "Kefeden bir tane alırdı", "Teraziyi hiç kullanmazdı", "Domatesleri sayarak satardı"] },
        { t: "cikarim", s: "Karşı tezgâha neden kimse yaklaşmadı?", c: ["Eksik tarttığı duyulduğu için", "Domatesleri bittiği için", "Tezgâhını kapattığı için", "Fiyatı çok ucuz olduğu için"] },
        { t: "cikarim", s: "Dedesinin önünde neden uzun kuyruk oluştu?", c: ["İnsanlar ona güvendiği için", "Tezgâhı en büyük olduğu için", "Yüksek sesle bağırdığı için", "Domatesleri bedava verdiği için"] },
        { t: "mecaz", s: "“Bir domates bazen bütün bir tezgâhı satar” sözüyle dede ne demek istiyor?", c: ["Küçük bir cömertlik müşterinin güvenini kazandırır", "Bir domates çok pahalıya satılabilir", "Tezgâhta tek bir domates kalmalıdır", "Domates en çok satılan sebzedir"] },
        { t: "cikarim", s: "Selim’in sabahki sorusunun cevabı neydi?", c: ["Fazla vermek zarar değil, kazanç getirir", "Dedesi gerçekten zarar ediyordu", "Teraziyi değiştirmek gerekiyordu", "Cumartesi günleri çalışmamalıydı"] },
        { t: "sira", s: "Olayları oluş sırasına göre diz.", sira: ["Selim dedesine soru sordu.", "Karşı tezgâhta tartışma çıktı.", "Dedesinin önünde kuyruk oluştu.", "Akşam kasayı saydılar."] },
      ],
    },
  };

  // Dinleme hikâyeleri (ses: h1, h2)
  A.DINLE = {
    h1: {
      sorular: [
        { t: "bilgi", s: "Elif pazara ne zaman gitti?", c: ["Cumartesi sabahı", "Pazar akşamı", "Cuma öğlen", "Cumartesi akşamı"] },
        { t: "bilgi", s: "Annesi ondan kaç şey istemişti?", c: ["Üç", "İki", "Dört", "Beş"] },
        { t: "bilgi", s: "Elif ilk olarak ne aldı?", c: ["Limon", "Elma", "Maydanoz", "Armut"] },
        { t: "bilgi", s: "Elma yerine ne aldı?", c: ["Armut", "Portakal", "Limon", "Domates"] },
        { t: "bilgi", s: "Neyi almayı unuttu?", c: ["Maydanozu", "Limonu", "Armudu", "Ekmeği"] },
        { t: "neden", s: "Eve dönerken neden bekledi?", c: ["Yağmur başladığı için", "Çok yorulduğu için", "Arkadaşını gördüğü için", "Yolu şaşırdığı için"] },
      ],
    },
    h2: {
      sorular: [
        { t: "bilgi", s: "Kuş yemliğini her sabah kim doldururdu?", c: ["Kerem’in dedesi", "Kerem’in annesi", "Komşuları", "Kerem’in kardeşi"] },
        { t: "neden", s: "Kerem üçüncü gün yemliği neden doldurmadı?", c: ["Okula geç kaldığı için unuttu", "Yem bittiği için", "Yağmur yağdığı için", "Dedesi izin vermediği için"] },
        { t: "cikarim", s: "Akşam yemliğin çevresinde neden hiç kuş yoktu?", c: ["Yemlik boş kaldığı için", "Hava karardığı için", "Kediler kovaladığı için", "Kuşlar göç ettiği için"] },
        { t: "bilgi", s: "Ertesi sabah yemliğe ilk hangi kuş geldi?", c: ["Bir serçe", "Bir güvercin", "Bir karga", "Bir martı"] },
        { t: "cikarim", s: "Kerem ertesi sabah neden erkenden kalktı?", c: ["Unuttuğu işi telafi etmek için", "Okula erken gitmek için", "Dedesi geleceği için", "Uykusu kaçtığı için"] },
        { t: "anafikir", s: "Bu hikâye en çok neyi anlatıyor?", c: ["Üstlendiğin işi sahiplenmeyi", "Kuşların ne yediğini", "Köyde yaşamanın güzelliğini", "Erken kalkmanın zorluğunu"] },
      ],
    },
  };

  // Farklı olanı bul (ilk kelime farklı olandır; ekranda karıştırılır)
  A.FARKLI = [
    ["havuç", "elma", "armut", "kiraz"],
    ["bardak", "masa", "sandalye", "dolap"],
    ["ocak", "pazartesi", "cuma", "salı"],
    ["serçe", "kedi", "köpek", "at"],
    ["kalem", "kitap", "gazete", "dergi"],
    ["yorgun", "mutlu", "neşeli", "sevinçli"],
    ["dağ", "nehir", "göl", "deniz"],
    ["yürümek", "fısıldamak", "bağırmak", "konuşmak"],
    ["sıcak", "litre", "metre", "kilogram"],
    ["küp", "üçgen", "kare", "daire"],
  ];
  // Benzetmeler: [cümle, doğru, yanlış, yanlış, yanlış]
  A.BENZET = [
    ["Kuş uçar, balık …", "yüzer", "koşar", "öter", "sürünür"],
    ["Gece karanlıktır, gündüz …", "aydınlıktır", "soğuktur", "sessizdir", "uzundur"],
    ["Soğukta mont giyilir, yağmurda …", "şemsiye açılır", "şapka çıkarılır", "pencere açılır", "ayakkabı çıkarılır"],
    ["Parmak elin parçasıdır, yaprak …", "dalın parçasıdır", "toprağın parçasıdır", "çiçeğin rengidir", "rüzgârın sesidir"],
    ["Yazar kitap yazar, ressam …", "resim yapar", "şarkı söyler", "ev yapar", "kitap okur"],
    ["Hafta günlerden oluşur, yıl …", "aylardan oluşur", "saatlerden oluşur", "mevsimden oluşur", "takvimden oluşur"],
  ];

  // Örüntüler. Parça: [şekil, adet, renk, dönüş]. şekil: d daire, k kare, u üçgen, o ok
  const P = (s, n, r, a) => ({ s, n: n || 1, r: r || 0, a: a || 0 });
  A.ORUNTU = [
    { dizi: [P("d", 1, 0), P("d", 1, 1), P("d", 1, 0), P("d", 1, 1)], c: [P("d", 1, 0), P("d", 1, 1), P("k", 1, 0), P("d", 1, 2)] },
    { dizi: [P("u", 1, 1), P("k", 1, 1), P("d", 1, 1), P("u", 1, 1), P("k", 1, 1)], c: [P("d", 1, 1), P("u", 1, 1), P("k", 1, 1), P("d", 2, 1)] },
    { dizi: [P("d", 1, 2), P("d", 2, 2), P("d", 3, 2)], c: [P("d", 4, 2), P("d", 3, 2), P("d", 5, 2), P("k", 4, 2)] },
    { dizi: [P("o", 1, 0, 0), P("o", 1, 0, 90), P("o", 1, 0, 180)], c: [P("o", 1, 0, 270), P("o", 1, 0, 0), P("o", 1, 0, 90), P("o", 1, 0, 180)] },
    { dizi: [P("d", 1, 1), P("d", 1, 1), P("k", 1, 1), P("d", 1, 1), P("d", 1, 1)], c: [P("k", 1, 1), P("d", 1, 1), P("u", 1, 1), P("k", 2, 1)] },
    { dizi: [P("u", 1, 0), P("k", 1, 1), P("u", 1, 2), P("k", 1, 0), P("u", 1, 1)], c: [P("k", 1, 2), P("u", 1, 2), P("k", 1, 1), P("k", 1, 0)] },
    { dizi: [P("d", 1, 3), P("d", 3, 3), P("d", 5, 3)], c: [P("d", 7, 3), P("d", 6, 3), P("d", 8, 3), P("d", 5, 3)] },
    { dizi: [P("o", 1, 0, 0), P("o", 1, 1, 90), P("o", 1, 0, 180)], c: [P("o", 1, 1, 270), P("o", 1, 0, 270), P("o", 1, 1, 0), P("o", 1, 1, 180)] },
    { dizi: [P("d", 5, 2), P("k", 4, 2), P("d", 3, 2), P("k", 2, 2)], c: [P("d", 1, 2), P("k", 1, 2), P("d", 2, 2), P("d", 3, 2)] },
    { dizi: [P("k", 1, 3), P("k", 2, 3), P("k", 4, 3)], c: [P("k", 8, 3), P("k", 6, 3), P("k", 5, 3), P("k", 7, 3)] },
  ];

  // Sayı kapıları: düzeye göre soru üretir -> { q, a, d:[yanlış, yanlış] }
  A.sayiSorusu = (duzey) => {
    const R = (a, b) => a + A.rast(b - a + 1);
    const yanlislar = (a, aday) => { const s = []; A.karistir(aday).forEach((x) => { if (x !== a && x >= 0 && !s.includes(x) && s.length < 2) s.push(x); }); let k = 1; while (s.length < 2) { const x = a + k * (s.length ? -1 : 1) * (k + 1); if (x !== a && x >= 0 && !s.includes(x)) s.push(x); k++; } return s; };
    let q, a, d;
    if (duzey <= 1) { const x = R(3, 9), y = R(3, 9); a = x + y; q = `${x} + ${y}`; d = yanlislar(a, [a + 1, a - 1, a + 2, a - 2]); }
    else if (duzey === 2) { if (A.rast(2)) { const x = R(21, 54), y = R(11, 35); a = x + y; q = `${x} + ${y}`; } else { const x = R(45, 89), y = R(11, 34); a = x - y; q = `${x} − ${y}`; } d = yanlislar(a, [a + 10, a - 10, a + 1, a - 1]); }
    else if (duzey === 3) { if (A.rast(2)) { const x = R(27, 58), y = R(17, 39); a = x + y; q = `${x} + ${y}`; } else { const x = R(52, 93), y = R(17, 38); a = x - y; q = `${x} − ${y}`; } d = yanlislar(a, [a + 10, a - 10, a + 2, a - 2]); }
    else if (duzey === 4) { const x = R(3, 9), y = R(4, 9); a = x * y; q = `${x} × ${y}`; d = yanlislar(a, [a + x, a - x, a + y, a - y, a + 1]); }
    else if (duzey === 5) { const y = R(3, 9), a0 = R(4, 9); a = a0; q = `${y * a0} ÷ ${y}`; d = yanlislar(a, [a + 1, a - 1, a + 2, y]); }
    else if (duzey === 6) { const x = R(12, 34), y = R(3, 6); a = x * y; q = `${x} × ${y}`; d = yanlislar(a, [a + y, a - y, a + 10, a - 10]); }
    else if (duzey === 7) { if (A.rast(2)) { const x = R(2, 6), y = R(3, 6), z = R(2, 5); a = x + y * z; q = `${x} + ${y} × ${z}`; d = yanlislar(a, [(x + y) * z, a + 1, a - 1]); } else { const x = R(12, 28), a0 = R(13, 39); a = a0; q = `? + ${x} = ${x + a0}`; d = yanlislar(a, [a + 10, a - 10, x + a0 + x, a + 1]); } }
    else if (duzey === 8) { const secim = A.rast(3); if (secim === 0) { const n = R(6, 24) * 2; a = n / 2; q = `${A.ek.nin(n)} yarısı`; d = yanlislar(a, [n * 2, a + 2, a - 2]); } else if (secim === 1) { const n = R(3, 9) * 4; a = n / 4 * 3; q = `${A.ek.nin(n)} 3/4’ü`; d = yanlislar(a, [n / 4, n / 2, a + 3]); } else { const n = R(4, 12) * 3; a = n / 3; q = `${A.ek.nin(n)} 1/3’ü`; d = yanlislar(a, [n / 2, a + 1, a - 1, n * 3]); } }
    else if (duzey === 9) { const secim = A.rast(3); if (secim === 0) { const n = R(4, 20) * 4; a = n / 4; q = `${A.ek.nin(n)} %25’i`; d = yanlislar(a, [n / 2, n / 5, a + 5]); } else if (secim === 1) { const n = R(2, 9) * 10; a = n / 10; q = `${A.ek.nin(n)} %10’u`; d = yanlislar(a, [n / 5, a + 1, 10]); } else { const n = R(3, 15) * 2; a = n / 2; q = `${A.ek.nin(n)} %50’si`; d = yanlislar(a, [n / 4, n * 2, a + 2]); } }
    else { const x = R(2, 9), k = R(2, 5), b = R(1, 9); a = x; q = `${k}x + ${b} = ${k * x + b} ise x`; d = yanlislar(a, [a + 1, a - 1, a + 2, k]); }
    return { q, a, d, duzey };
  };

  // Bölgeler ve istasyonlar
  A.BOLGELER = [
    { no: 1, ad: "Kumsal", bg: "bg_kumsal", x: 23.7, y: 55, ist: [
      { oyun: "rota", ad: "Fısıltı Yolu", yazi: "Koşarken sesi dinle, söylenen kapılardan sırayla geç. Kaydır: şerit değiştir. Yukarı kaydır: zıpla.", prm: { uyarla: true, adet: 8 } },
      { oyun: "isik", ad: "Işık Taşları", yazi: "Taşlar sırayla yanacak. Aynı sırayla sen de dokun.", prm: {} },
      { oyun: "oku", ad: "Fenerdeki Not", yazi: "Kumsalda bir not buldun. Oku, sonra sorulara cevap ver.", prm: { metin: "a" } },
    ] },
    { no: 2, ad: "Orman", bg: "bg_orman", x: 39.4, y: 29, ist: [
      { oyun: "sayi", ad: "Sayı Kapıları", yazi: "Yukarıdaki işlemin sonucunu taşıyan kapıdan geç.", prm: { baslangic: 3, adet: 14 } },
      { oyun: "rakam", ad: "Papağanın Sayıları", yazi: "Papağan sayıları söyleyecek. Aynı sırayla tuşlara dokun.", prm: { ters: false } },
      { oyun: "dinle", ad: "Ormandaki Ses", yazi: "Kısa bir hikâye dinleyeceksin. Sonra birkaç soru gelecek.", prm: { ses: "h1" } },
    ] },
    { no: 3, ad: "Mağara", bg: "bg_magara", x: 51.6, y: 47, ist: [
      { oyun: "rota", ad: "Yankı Yolu", yazi: "Doğru geçtikçe koşu hızlanır, yönergeler uzar. İyi dinle.", prm: { uyarla: true, adet: 8 } },
      { oyun: "dokun", ad: "Ateş Böcekleri", yazi: "Ateş böceklerine dokun. Yarasa gelirse dokunma!", prm: { adet: 48 } },
      { oyun: "oku", ad: "Karıncaların Yolu", yazi: "Mağara duvarında bir yazı var. Oku, sonra sorulara cevap ver.", prm: { metin: "b" } },
    ] },
    { no: 4, ad: "Tepe", bg: "bg_tepe", x: 62.3, y: 25, ist: [
      { oyun: "sayi", ad: "Sayı Kapıları", yazi: "Yine işlemler! Sonucu taşıyan kapıdan geç.", prm: { baslangic: 4, adet: 14 } },
      { oyun: "rakam", ad: "Ters Papağan", yazi: "Papağan sayıları söyleyecek. Sen tersten dokun: son söylenen ilk.", prm: { ters: true } },
      { oyun: "dinle", ad: "Tepedeki Ses", yazi: "Yeni bir hikâye dinleyeceksin. Sonra birkaç soru gelecek.", prm: { ses: "h2" } },
      { oyun: "kelime", ad: "Kelime Avı", yazi: "Dört kelimeden biri ötekilere benzemiyor. Onu bul.", prm: {} },
    ] },
    { no: 5, ad: "Deniz Feneri", bg: "bg_fener", x: 78.4, y: 38.5, ist: [
      { oyun: "rota", ad: "Fener Yolu", yazi: "Son yol! Yönergeler şaşırtmalı olabilir. Dikkatle dinle.", prm: { uyarla: true, adet: 8 } },
      { oyun: "oruntu", ad: "Şekil Şifresi", yazi: "Şekiller bir kurala göre dizilmiş. Sıradaki hangisi?", prm: {} },
      { oyun: "oku", ad: "Pazardaki Terazi", yazi: "Fenerde eski bir defter buldun. Oku, sonra sorulara cevap ver.", prm: { metin: "c" } },
    ] },
  ];
})();
