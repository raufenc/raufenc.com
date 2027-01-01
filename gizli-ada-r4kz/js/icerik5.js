// Gizli Ada — Nora ile İngilizce (ilk hafta) ve kara görevleri
// İngilizce her cümle E("…") ile yazılır; sesleri önceden üretilir: ses/en/<ad>.mp3 ve yavaşı <ad>_y.mp3
(() => {
  const A = window.Ada; A.ENGL = new Set();
  A.enAd = (t) => { let h = 7; for (const c of t) h = (h * 31 + c.charCodeAt(0)) >>> 0; return t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40) + "-" + h.toString(36); };
  const E = (t) => { A.ENGL.add(t); return t; };
  A.KISI.nora = { ad: "Nora", is: "Denizci", img: "p_nora" };
  // [resim, İngilizcesi, artikel, Türkçesi]
  const K = {}; [["e_halat", "rope", "a", "halat"], ["e_fener", "lantern", "a", "fener"], ["pusula", "compass", "a", "pusula"], ["sise", "bottle", "a", "şişe"], ["varil", "barrel", "a", "varil"], ["e_kitap", "book", "a", "kitap"], ["e_radyo", "radio", "a", "radyo"], ["e_cizme", "boots", "", "çizmeler"],
    ["yildiz", "star", "a", "yıldız"], ["kabuk", "shell", "a", "deniz kabuğu"], ["cicek", "flower", "a", "çiçek"], ["e_kase", "bowl", "a", "kâse"], ["e_bal", "honey", "", "bal"],
    ["yengec", "crab", "a", "yengeç"], ["kaplumbaga", "turtle", "a", "kaplumbağa"], ["papagan", "parrot", "a", "papağan"], ["e_kedi", "cat", "a", "kedi"], ["ahtapot", "octopus", "an", "ahtapot"],
    ["yarasa", "bat", "a", "yarasa"], ["marti", "seagull", "a", "martı"], ["atesbocegi", "firefly", "a", "ateş böceği"], ["hazine", "treasure", "", "hazine"], ["miknatis", "magnet", "a", "mıknatıs"]].forEach((x) => { K[x[1]] = { r: x[0], w: x[1], a: x[2], tr: x[3] }; });
  A.ENKEL = K; const ad = (w) => (K[w].a ? K[w].a + " " : "") + w;
  const KALIP = { iste: (w) => E(`I need ${ad(w)}, please.`), ver: (w) => E(`Can I have ${ad(w)}, please?`), bak: (w) => E(`Look! I can see ${ad(w)}.`) };
  const at = (yeni, tekrar, kalip, cift) => { const c = {}; yeni.concat(tekrar).forEach((w) => { c[w] = KALIP[kalip](w); }); return { yeni, tekrar, cumle: c, cift: cift.map(([a, b]) => [a, b, E(`I need ${ad(a)} and ${ad(b)}.`)]) }; };
  const g = (no, ad, kapanis, ist) => ({ no, ad, bg: "bg_iskele", kapanis, ist, nora: true });
  const s = (n, tr, sec) => ({ n: E(n), tr, sec: sec && sec.map(([t, ok, tepki]) => [E(t), ok, tepki ? E(tepki) : ""]) });

  A.NORA = { gunler: [
    g(201, "Hello, Nora!", "Nora’nın teknesine ilk parçaları verdin. Yarın boya günü!", [
      { oyun: "enkonus", ad: "İskelede Biri Var", yazi: "Fırtınada bir tekne yanaşmış. Denizci hiç Türkçe bilmiyor!", prm: { satir: [
        s("Hello! My name is Nora. What is your name?", "Merhaba! Benim adım Nora. Senin adın ne?", [["Hi, Nora! My name is Ayşe.", 1], ["I am twelve years old.", 0, "Oh, twelve! But what is your name?"], ["Goodbye, Nora!", 0, "Wait! Please don't go!"]]),
        s("Nice to meet you, Ayşe! Oh dear. My boat is broken.", "Tanıştığımıza sevindim Ayşe! Ah, teknem bozuldu.", [["Oh no! Can I help you?", 1], ["That is great!", 0, "Great? No! My boat is broken!"], ["I like pizza.", 0, "Pizza? Ha ha! I like pizza too. But my boat is broken!"]]),
        s("Yes, please! You are very kind. Are you ready?", "Evet, lütfen! Çok naziksin. Hazır mısın?", [["Yes, I am ready!", 1], ["No, thank you.", 0, "No? Please! I need your help."]]),
      ] } },
      { oyun: "enat", ad: "Throw It!", yazi: "Nora ne isterse onu at! Dinle, bul, dokun.", prm: Object.assign({ tur: 12 }, at(["rope", "lantern", "compass", "bottle", "barrel", "book", "radio", "boots"], [], "iste", [["rope", "lantern"], ["book", "bottle"], ["compass", "radio"], ["barrel", "boots"]])) },
      { oyun: "yanilgi", ad: "Kaptan Çevirmen", yazi: "Martı Kaptan İngilizce bildiğini söylüyor. Acaba?", prm: { tur: [
        { iddia: "“Rope” halat demek. Denizciyim ben, bunu bilirim!", dogru: 1, sag: "Gördün mü? Halattan anlarım.", ipucu: "Nora “rope” deyince ne atmıştın?" },
        { iddia: "“Soap” çorba demek. Karnım da acıktı, bir kâse “soap” alayım!", dogru: 0, duzelt: ["“Soap” sabun demek. Çorba: “soup”", "“Soap” tuz demek", "“Soap” ekmek demek"], sag: "Öğğ, ağzımdan köpük çıkıyor! Çorba “soup”muş.", ipucu: "Biri el yıkar, biri içilir. Yazılışları çok yakın: soap, soup." },
        { iddia: "“Boots” tekneler demek. Boat, boots!", dogru: 0, duzelt: ["“Boots” çizmeler. Tekne: “boat”", "“Boots” balıklar demek", "“Boots” kitaplar demek"], sag: "Demek Nora’ya iki tekne değil, bir çift çizme lazımmış!", ipucu: "Nora “boots” deyince ayağa giyilen bir şey atmıştın." },
      ] } },
    ]),
    g(202, "Paint the Boat", "Tekne rengârenk oldu. Yarın Nora’nın hayvanları kaçacak!", [
      { oyun: "enkonus", ad: "Good Morning!", yazi: "Nora sabah erkenden boya kutularını çıkarmış.", prm: { satir: [
        s("Good morning, Ayşe! How are you today?", "Günaydın Ayşe! Bugün nasılsın?", [["I am fine, thank you. And you?", 1], ["Good night, Nora!", 0, "Good night? But it is morning!"], ["It is a radio.", 0, "A radio? Where? How are you, Ayşe?"]]),
        s("I am happy! Today we can paint my boat. Do you like colours?", "Mutluyum! Bugün teknemi boyayabiliriz. Renkleri sever misin?", [["Yes, I do! I like pink.", 1], ["Yes, I do! I like green.", 1], ["I am a boat.", 0, "You are a boat? Ha ha! Do you like colours?"]]),
      ] } },
      { oyun: "enboya", ad: "Paint It!", yazi: "Nora hangi rengi söylerse tekneyi o renge boya.", prm: { renk: [["red", "#D9322B"], ["yellow", "#E3AE10"], ["green", "#2B8F4E"], ["blue", "#2C5FCB"], ["pink", "#DE5A98"], ["purple", "#7A4FC0"], ["orange", "#E8791C"]].map(([w, h]) => [w, h, E(`Paint the boat ${w}, please.`)]), sev: [E("Beautiful! I love it!"), E("Well done!"), E("Yes! That's it!")], olma: E("Hmm. Listen again, please.") } },
      { oyun: "ensay", ad: "How Many?", yazi: "Kaç tane istiyor? Doğru sayıda ver.", prm: { tur: [["star", 3, "three stars"], ["shell", 5, "five shells"], ["flower", 2, "two flowers"], ["star", 7, "seven stars"], ["shell", 4, "four shells"], ["flower", 6, "six flowers"]].map(([w, n, t]) => [w, n, E(`Give me ${t}, please.`)]) } },
      { oyun: "enat", ad: "Throw It Again!", yazi: "Dünkü eşyalar da karıştı. Kulağını aç!", prm: Object.assign({ tur: 10 }, at(["star", "shell", "flower", "bowl", "honey"], ["rope", "lantern", "compass", "boots", "bottle"], "ver", [["honey", "bowl"], ["star", "shell"], ["flower", "rope"]])) },
    ]),
    g(203, "Where Is It?", "Hayvanlar yerini buldu. Nora pazar gecesi bir ışık görmüş… Vakaya yarar mı?", [
      { oyun: "enkonus", ad: "A Light in the Night", yazi: "Nora pazar gecesi bir şey görmüş. Dedektif kulağıyla dinle!", prm: { satir: [
        s("Ayşe! You are a detective, right? I have a clue for you.", "Ayşe! Sen dedektifsin, değil mi? Sana bir ipucum var.", [["Yes, I am. What is it?", 1], ["No, I am a cat.", 0, "A cat? Meow! Are you a detective?"]]),
        s("On Sunday night, it was very dark. I saw a light near the mill.", "Pazar gecesi çok karanlıktı. Değirmenin yakınında bir ışık gördüm.", [["A light? Thank you, Nora!", 1], ["It was sunny.", 0, "Sunny? No, no. It was night! I saw a light."]]),
        s("You are welcome! Now, my animals are everywhere. Please help me!", "Rica ederim! Şimdi, hayvanlarım her yerde. Lütfen yardım et!", [["Don't worry. I can help.", 1], ["I don't like you.", 0, "Oh! That is not nice. Please help me."]]),
      ] } },
      { oyun: "enyer", ad: "Put It There", yazi: "Hayvanları Nora’nın söylediği yere koy.", prm: { yer: { boat: "in the boat", rock: "on the rock", tree: "under the tree", yan: "next to the barrel", ark: "behind the barrel" }, tur: [["crab", "rock"], ["cat", "boat"], ["turtle", "tree"], ["parrot", "yan"], ["octopus", "ark"], ["cat", "tree"], ["turtle", "rock"], ["crab", "ark"], ["parrot", "boat"]].map(([h, y]) => [h, y, E(`Put the ${h} ${({ boat: "in the boat", rock: "on the rock", tree: "under the tree", yan: "next to the barrel", ark: "behind the barrel" })[y]}.`)]), sev: [E("Perfect!"), E("Thank you, Ayşe!"), E("Great job!")] } },
      { oyun: "encumle", ad: "Build a Sentence", yazi: "Kelimeleri sıraya diz, Nora duysun.", prm: { tur: [["Kedi teknede.", "The cat is in the boat."], ["Yengeç kayanın üstünde.", "The crab is on the rock."], ["Bir ışık gördüm.", "I saw a light."], ["Kaplumbağa nerede?", "Where is the turtle?"]].map(([t, e]) => [t, E(e)]) } },
    ]),
    g(204, "Can It Fly?", "Yarın motor çalışacak! Nora’nın bir sürprizi var.", [
      { oyun: "enkonus", ad: "A Sad Boy", yazi: "Nora o geceyle ilgili bir şey daha hatırladı.", prm: { satir: [
        s("Good afternoon, detective! I remember something.", "İyi günler dedektif! Bir şey hatırladım.", [["Please tell me!", 1], ["Good morning!", 0, "It is the afternoon now. Listen, I remember something."]]),
        s("I saw a boy on Sunday night. He was very sad.", "Pazar gecesi bir oğlan gördüm. Çok üzgündü.", [["Was he sad? Why?", 1], ["He is a turtle.", 0, "A turtle? No, a boy! He was sad."]]),
        s("I don't know. Maybe he made a mistake. Everybody makes mistakes!", "Bilmiyorum. Belki bir hata yapmıştır. Herkes hata yapar!", [["Yes, I make mistakes too.", 1], ["Yes. It is okay.", 1]]),
      ] } },
      { oyun: "enyap", ad: "Yes or No?", yazi: "Çabuk karar ver: yapabilir mi, yapamaz mı?", prm: { tur: [["parrot", "fly", 1], ["turtle", "swim", 1], ["cat", "fly", 0], ["octopus", "climb a tree", 0], ["bat", "fly", 1], ["crab", "drive a boat", 0], ["cat", "climb a tree", 1], ["seagull", "swim", 1], ["turtle", "run fast", 0], ["parrot", "talk", 1], ["firefly", "make light", 1], ["octopus", "swim", 1]].map(([h, y, d]) => [h, d, E(`Can ${ad(h)} ${y}?`)]), evet: E("Yes, it can."), hayir: E("No, it can't.") } },
      { oyun: "enat", ad: "Look! Look!", yazi: "Nora dürbünle bakıyor. Gördüğü neyse sen de bul.", prm: Object.assign({ tur: 10 }, at(["crab", "turtle", "parrot", "octopus", "bat", "seagull", "firefly"], ["shell", "lantern", "compass", "flower"], "bak", [["magnet", "book"], ["honey", "boots"]])) },
      { oyun: "encumle", ad: "Build a Sentence", yazi: "Bugünün cümlelerini diz.", prm: { tur: [["Papağan uçabilir.", "A parrot can fly."], ["Kaplumbağa uçamaz.", "A turtle can't fly."], ["Yüzebilir misin?", "Can you swim?"], ["Herkes hata yapar.", "Everybody makes mistakes."]].map(([t, e]) => [t, E(e)]) } },
    ]),
    g(205, "The Engine Starts", "Tekne onarıldı! Nora pazartesi seni kendi adasına götürecek.", [
      { oyun: "enoku", ad: "Nora’s Story", yazi: "Nora başından geçeni anlatıyor. Dinle, sonra sorular var.", prm: { metin: ["My name is Nora. I love the sea.", "On Sunday night there was a big storm.", "My boat was broken. I was scared and alone.", "Then I saw an island and a girl with a pink scarf.", "She helped me every day. Now my boat is ready.", "Her name is Ayşe. She is my best friend."].map(E), soru: [["When was the storm?", ["On Sunday night", "On Friday morning", "On Monday"]], ["How was Nora that night?", ["She was scared", "She was hungry", "She was angry"]], ["Who helped Nora?", ["Ayşe", "The seagull", "The baker"]], ["Is the boat ready now?", ["Yes, it is", "No, it isn't", "I don't know"]]].map(([q, c]) => [E(q), c]) } },
      { oyun: "enat", ad: "Last Parts!", yazi: "Son parçalar. Haftanın bütün kelimeleri burada!", prm: Object.assign({ tur: 12 }, at(["treasure", "magnet"], ["rope", "lantern", "compass", "radio", "honey", "shell", "octopus", "seagull", "boots", "turtle"], "iste", [["rope", "compass"], ["treasure", "magnet"], ["radio", "lantern"], ["shell", "honey"]])) },
      { oyun: "enmektup", ad: "A Postcard for Nora", yazi: "Nora’ya İngilizce bir kart yaz. Bir iki cümle yeter.", prm: { ornek: ["Dear Nora,", "You are", "I like your", "See you on"], son: E("Thank you, Ayşe! I love your card. See you on Monday!") } },
    ]),
  ] };
  A.ENORTAK = { iyi: [E("Yes! Thank you!"), E("Great!"), E("Good catch!"), E("That's right!"), E("Super!")], degil: [E("Hmm, not that one."), E("Oh no, listen again."), E("Almost! Try again.")] };
  for (const w in K) E(w);

  // Kara görevleri: ekran kapanır, iş evde yapılır. tip: sayi | yazi
  A.KARA = [
    { ad: "Üçte Bir Avı", yazi: "Evde üç eş parçaya bölebileceğin bir şey bul: elma, ekmek, kâğıt… Üçe böl, birini babana götür: “Bu, 1/3!” de.", sor: "Neyi üçe böldün?", tip: "yazi" },
    { ad: "Ayak Dedektifi", yazi: "Bir kâğıda bas, ayağının çevresini çiz, cetvelle ölç. Evdekilerden birininkini de ölç.", sor: "Senin ayağın kaç santim?", tip: "sayi" },
    { ad: "Büyük Sorgu", yazi: "Babana ya da annene üç soru sor. Biri şu olsun: “Çocukken korkup sakladığın bir hatan oldu mu?”", sor: "En ilginç cevap neydi?", tip: "yazi" },
    { ad: "Kelime Etiketi", yazi: "Beş küçük kâğıda İngilizce kelime yaz: book, lantern, bowl, radio, boots… Evdeki eşyalara yapıştır.", sor: "Hangilerini yapıştırdın?", tip: "yazi" },
    { ad: "Akşam Anlatıcısı", yazi: "Akşam herkes otururken Yunus’un hikâyesini baştan sona anlat. Sonunu söylemeden önce dur, “Sizce kim?” diye sor.", sor: "Kim bildi?", tip: "yazi" },
    { ad: "Hafta Sonu Keşfi", yazi: "Bir çay bardağı, bir su bardağı al. Kaç çay bardağı su, bir su bardağını doldurur? Önce tahmin et.", sor: "Kaç çay bardağı doldurdu?", tip: "sayi" },
  ];
})();
