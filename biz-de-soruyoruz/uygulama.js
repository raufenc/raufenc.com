/* Biz de Soruyoruz — uygulama */
(function () {
  'use strict';

  var V = window.BDS;
  var govde = document.getElementById('govde');
  var kok = document.documentElement;
  if (!V) { // sayfanın hazır gövdesi yerinde kalır; yalnız etkileşim açılmaz
    govde.insertAdjacentHTML('afterbegin', '<p class="ic" style="padding:18px 0 0">Etkileşimli bölümler yüklenemedi. Sayfayı yenilemeyi dene.</p>');
    kok.classList.remove('bekle');
    return;
  }
  var KOK = V.site.kok; // sitenin kök yolu, ör. "/biz-de-soruyoruz/"

  // ---------- yardımcılar ----------
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  // Görünen içerik metni. “Kur’ân-ı Kerîm”, “âyet-i kerîme”, “Hazret-i Ali” gibi tamlamalar tireden bölünüp
  // alt satıra “ı Kerîm” diye düşmesin diye tirenin ardına görünmez birleştirici (U+2060) konur.
  // Adres, form alanı ve veri özniteliği için esc() kullanılır.
  function yz(s) { return esc(s).replace(/-(?=[ıiuü](?![a-zçğıöşüâîû]))/gi, '-\u2060'); }
  function kucuk(s) { return String(s).toLocaleLowerCase('tr'); }
  function kirp(s, n) {
    s = String(s).trim();
    if (s.length <= n) return s;
    var k = s.slice(0, n);
    var b = k.lastIndexOf(' ');
    return (b > n * 0.6 ? k.slice(0, b) : k).replace(/[\s,;:.]+$/, '') + '…';
  }
  // Ana sayfa aynı geçmiş kaydında hep aynı sorularla çizilir: geri dönünce kart ve kaydırma yeri değişmez.
  var rast = Math.random;
  function tohumlu(a) {
    return function () {
      a = a + 0x6D2B79F5 | 0;
      var t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  function karistir(d) {
    var a = d.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(rast() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function iki(n) { return n < 10 ? '0' + n : '' + n; }
  function bin(n) { return Number(n).toLocaleString('tr-TR'); }
  function boySinif(metin) { return metin.length <= 115 ? 'b' : metin.length <= 210 ? 'o' : 'k'; }
  function her(secici, is) { Array.prototype.forEach.call(document.querySelectorAll(secici), is); }
  // Arama için sadeleştirme: küçük harf, şapkasız (â→a), kesmesiz (Kur’ân → kuran).
  // dizin[i], sade metnin i. harfinin asıl metindeki yerini verir (vurgulamak için).
  var HARF = Object.create(null); // harf → sade karşılığı; her harf bir kez hesaplanır
  function harfSade(h) {
    var c = kucuk(h);
    if (c.length !== 1 || c === '’' || c === '\'' || c === '‘' || c === '\u2060') return '';
    c = { 'â': 'a', 'î': 'i', 'û': 'u', 'ā': 'a', 'ī': 'i', 'ū': 'u', 'ś': 's', 'ṣ': 's', 'ṇ': 'n', 'ṭ': 't', 'ḍ': 'd', 'ñ': 'n', 'ṛ': 'r', 'ṁ': 'm', 'ḥ': 'h' }[c] || c;
    return /[a-z0-9çğıöşü]/.test(c) ? c : ' ';
  }
  function sade(metin) {
    var out = '', dizin = [];
    for (var i = 0; i < metin.length; i++) {
      var h = metin[i], c = HARF[h];
      if (c === undefined) c = HARF[h] = harfSade(h);
      if (!c) continue;
      out += c;
      dizin.push(i);
    }
    return { s: out, dizin: dizin };
  }
  // Türkçe klavyesi olmayan "mantik", "gunah" yazar: harfleri böyle yazılan kelime, metnin düz harfli hâlinde aranır.
  var DUZ = { 'ç': 'c', 'ğ': 'g', 'ı': 'i', 'ö': 'o', 'ş': 's', 'ü': 'u' };
  function duz(t) { return t.replace(/[çğıöşü]/g, function (h) { return DUZ[h]; }); }
  function duzMu(k) { return !/[çğıöşü]/.test(k); }
  function guvenliBag(u) { return /^https?:\/\//i.test(u) ? u : ''; }

  // ---------- veri dizini ----------
  var M = Object.create(null);
  var TUM = [];
  var TEMA = Object.create(null);
  V.temalar.forEach(function (t) { TEMA[t.kod] = t; });
  V.muhataplar.forEach(function (m, mi) {
    M[m.kod] = m;
    m.sira = mi + 1;
    m.sorular = [];
    m.noDizin = Object.create(null);   // numara → soru (numara kalıcıdır; arada boşluk olabilir)
    m.slugDizin = Object.create(null); // bölüm adresi → bölüm
    m.kaynakDizin = Object.create(null);
    (m.kaynakca || []).forEach(function (k) { if (k.kod) m.kaynakDizin[k.kod] = k; });
    (m.bolumler || []).forEach(function (b, bi) {
      b.sira = bi;
      b.m = m;
      m.slugDizin[b.slug] = b;
      b.sorular.forEach(function (s, si) {
        s.m = m; s.b = b; s.bsira = si;
        s.id = m.kod + '-' + s.no;
        s.i = m.sorular.length;
        s.ara = ' ' + sade(s.metin + ' ' + (s.takip || '')).s + ' ';
        s.araDuz = duz(s.ara);
        m.sorular.push(s);
        m.noDizin[s.no] = s;
        TUM.push(s);
      });
    });
    m.adet = m.sorular.length;
  });
  var DOLU = V.muhataplar.filter(function (m) { return m.adet; });
  var ADET = TUM.length;
  var BOLUM_SAYISI = DOLU.reduce(function (n, m) { return n + m.bolumler.length; }, 0);
  var KAYNAK_SAYISI = DOLU.reduce(function (n, m) { return n + (m.kaynakca ? m.kaynakca.length : 0); }, 0);
  function temaBolumleri(m, tema) { return m.bolumler.filter(function (b) { return b.tema === tema; }); }
  function temaMuhataplari(tema) { return DOLU.filter(function (m) { return temaBolumleri(m, tema).length; }); }

  var TEPKI = [
    { kod: 'dusun', ad: 'Düşündürdü', im: '💡' },
    { kod: 'cevap', ad: 'Cevabım var', im: '✍️' },
    { kod: 'emin', ad: 'Emin değilim', im: '🤔' },
    { kod: 'itiraz', ad: 'Soruya itirazım var', im: '✋' }
  ];
  var TEPKI_AD = Object.create(null);
  TEPKI.forEach(function (t) { TEPKI_AD[t.kod] = t; });

  // ---------- defter (yerel kayıt) ----------
  // Kayıt biçimi: {"<muhatap>-<no>": {t: işaret, n: yazılan cevap, y: yıldız, z: zaman}}
  var ANAHTAR = 'bds.defter.v3', ESKI_ANAHTAR = 'bds.defter.v2';
  var defter = {};  // sorusu yayında olan kayıtlar
  var emekli = {};  // sorusu yayından kalkmış kayıtlar: gösterilmez ama silinmez
  function soruBul(id) {
    var i = id.lastIndexOf('-'), kod = id.slice(0, i);
    return (Object.prototype.hasOwnProperty.call(M, kod) && M[kod].noDizin[id.slice(i + 1)]) || null;
  }
  // Önceki baskıda başka numara taşıyan sorunun bugünkü numarası; soru çıkarıldıysa 0.
  function gocNo(kod, no) {
    var g = V.goc && V.goc[kod];
    return g && Object.prototype.hasOwnProperty.call(g, no) ? g[no] : +no;
  }
  // Bozuk ya da yabancı kayıt sayfayı düşürmesin: yalnız tanınan alanlar, doğru türde alınır.
  function ayikla(k) {
    if (!k || typeof k !== 'object') return null;
    var t = {};
    if (typeof k.t === 'string' && TEPKI_AD[k.t]) t.t = k.t;
    if (typeof k.n === 'string' && k.n) t.n = k.n;
    if (k.y) t.y = 1;
    if (!t.t && !t.n && !t.y) return null;
    t.z = +k.z || 0;
    return t;
  }
  function oku(anahtar) {
    var ham = null;
    try { ham = localStorage.getItem(anahtar); } catch (e) { return null; }
    if (!ham) return null;
    try { ham = JSON.parse(ham); } catch (e) { // okunamayan defter silinmez, kenara konur
      try { localStorage.setItem(anahtar + '.bozuk', ham); } catch (x) {}
      return null;
    }
    return ham && typeof ham === 'object' && !Array.isArray(ham) ? ham : null;
  }
  // Önceki baskının defteri: kayıtlar yeni numaralara taşınır; çıkarılan sorunun kaydı "~" ile saklanır.
  function eskidenTasi(eski) {
    var ham = {};
    Object.keys(eski).forEach(function (id) {
      var i = id.lastIndexOf('-'), kod = id.slice(0, i), yeni = gocNo(kod, id.slice(i + 1));
      ham[yeni ? kod + '-' + yeni : '~' + id] = eski[id];
    });
    return ham;
  }
  function dagit(ham) {
    defter = {}; emekli = {};
    Object.keys(ham).forEach(function (id) {
      var k = ayikla(ham[id]);
      if (k) (soruBul(id) ? defter : emekli)[id] = k;
    });
  }
  function defterYukle() {
    var ham = oku(ANAHTAR), eski;
    if (!ham && (eski = oku(ESKI_ANAHTAR))) {
      ham = eskidenTasi(eski);
      try { localStorage.setItem(ANAHTAR, JSON.stringify(ham)); } catch (e) {}
    }
    dagit(ham || {});
  }
  defterYukle();
  var kayitKapali = false; // son yazma başarısız oldu: defter yalnız bellekte
  function sakla() {
    try {
      localStorage.setItem(ANAHTAR, JSON.stringify(Object.assign({}, emekli, defter)));
      kayitKapali = false;
    } catch (e) { kayitKapali = true; }
    return !kayitKapali;
  }
  window.addEventListener('storage', function (e) { // defter başka bir sekmede değişti
    if (e.key !== ANAHTAR && e.key !== null) return;
    defterYukle(); rozetGuncelle();
    if (!yaziyor()) ciz();
  });
  function yaziyor() { var a = document.activeElement; return !!a && /^(INPUT|TEXTAREA)$/.test(a.tagName); }
  function kayit(id) { return defter[id] || {}; }
  function yaz(id, degisim) {
    if (!kayitKapali) defterYukle(); // başka sekmenin yazdığı ezilmesin
    var k = ayikla(Object.assign({}, defter[id], degisim, { z: Date.now() }));
    if (k) defter[id] = k; else delete defter[id];
    var tamam = sakla();
    rozetGuncelle();
    if (!tamam) bildir('Kaydedilemedi: tarayıcının kaydı kapalı ya da dolu. Defterini indirip saklayabilirsin.');
    return tamam;
  }
  function islenen(liste) { return liste.filter(function (s) { return defter[s.id]; }).length; }
  function rozetGuncelle() {
    var n = Object.keys(defter).length;
    her('[data-rozet]', function (r) { r.hidden = !n; r.textContent = n; });
  }

  var bildirimZaman;
  function bildir(metin) {
    var b = document.getElementById('bildirim');
    b.textContent = metin;
    b.classList.add('acik');
    clearTimeout(bildirimZaman);
    bildirimZaman = setTimeout(function () { b.classList.remove('acik'); }, 2200);
  }

  // ---------- ortak parçalar ----------
  // Adresler. Yayında her sayfanın kendi dosyası vardır (arac/sayfalar.py aynı adresleri üretir).
  function yol(s) { return KOK + s.m.kod + '/' + s.no + '/'; }
  function yM(m) { return KOK + m.kod + '/'; }
  function yB(b) { return KOK + b.m.kod + '/' + b.slug + '/'; }
  function yK(m) { return KOK + m.kod + '/kaynakca/'; }
  function yTur(m, adim) { return KOK + m.kod + '/tur/' + (adim ? '?a=' + adim : ''); }
  function yT(t) { return KOK + 'tema/' + (t ? t.kod + '/' : ''); }
  function yAra(q) { return KOK + 'ara/' + (q ? '?q=' + encodeURIComponent(q) : ''); }
  function yDefter(f) { return KOK + 'defter/' + (f && f !== 'hepsi' ? '?f=' + encodeURIComponent(f) : ''); }
  var Y_USUL = KOK + 'usul/';
  function durumYazi(s) {
    var k = kayit(s.id);
    var p = [];
    if (k.t) p.push(TEPKI_AD[k.t].im + ' ' + TEPKI_AD[k.t].ad);
    if (k.n) p.push('not');
    if (k.y) p.push('★');
    return p.join(' · ');
  }
  function satir(s, vurgu) {
    return '<li><a class="satir" href="' + yol(s) + '" style="--v:' + s.m.renk + '">' +
      '<span class="no">' + iki(s.no) + '</span>' +
      '<span class="sm">' + (vurgu ? vurgu(s.metin) : yz(s.metin)) + '</span>' +
      '<span class="durum">' + esc(durumYazi(s)) + '</span></a></li>';
  }
  function rastgele(m) {
    var havuz = m ? m.sorular : TUM;
    var yeni = havuz.filter(function (s) { return !defter[s.id]; });
    var h = yeni.length ? yeni : havuz;
    return h[Math.floor(Math.random() * h.length)];
  }
  function gununSorusu() {
    var gun = Math.floor((Date.now() + 3 * 3600e3) / 864e5); // İstanbul günü
    return TUM[(gun * 7919) % TUM.length];
  }

  // ---------- ana sayfa ----------
  var FARE = !window.matchMedia || matchMedia('(hover: hover)').matches; // dokunmatikte "üzerine gel" denmez
  var GRUP_ALT = 'Her kapı bir görüşe açılır. ' + (FARE ? 'Üzerine gel, içeriden bir soru gör.' : 'Birine dokun, soruların haritasını gör.');
  function kapi(m, i) {
    var bas = '<div class="kapi-ust"><span class="kapi-no">' + iki(m.sira) + '</span>';
    if (!m.adet) {
      return '<div class="kapi bekliyor" data-g="' + m.grup + '" style="--v:' + m.renk + ';--i:' + i + '">' + bas +
        '<span class="kapi-oran">hazırlanıyor</span></div><h3>' + yz(m.ad) + '</h3><p class="kapi-tanim">' + yz(m.tanim) + '</p></div>';
    }
    var n = islenen(m.sorular);
    var kisalar = m.sorular.filter(function (s) { return s.metin.length <= 130; });
    var ornek = (kisalar.length ? kisalar : m.sorular)[Math.floor(rast() * (kisalar.length || m.adet))];
    return '<a class="kapi" href="' + yM(m) + '" data-g="' + m.grup + '" style="--v:' + m.renk + ';--i:' + i + '">' + bas +
      '<span class="kapi-oran">' + (n ? n + ' / ' + m.adet + '<i class="halka" style="--d:' + Math.max(4, Math.round(n / m.adet * 100)) + '%"></i>' : m.bolumler.length + ' bölüm') + '</span></div>' +
      '<h3>' + yz(m.ad) + '</h3>' +
      '<div class="kapi-degisen"><p class="kapi-tanim">' + yz(m.tanim) + '</p><p class="kapi-ornek" aria-hidden="true">' + yz(kirp(ornek.metin, 130)) + '</p></div>' +
      '<div class="kapi-alt"><b>' + m.adet + '</b><span>soru' + (m.kaynakca ? ' · ' + m.kaynakca.length + ' kaynak' : '') +
      '</span><span class="ok" aria-hidden="true">→</span></div></a>';
  }
  function temaKart(t) {
    var ms = temaMuhataplari(t.kod);
    if (ms.length < 2) return '';
    var n = ms.reduce(function (a, m) { return a + temaBolumleri(m, t.kod).reduce(function (x, b) { return x + b.sorular.length; }, 0); }, 0);
    return '<a class="tema-kart" href="' + yT(t) + '"><b>' + yz(t.ad) + '</b><span>' + yz(t.soru) + '</span>' +
      '<span class="kucuk-not">' + n + ' soru · ' + ms.map(function (m) { return yz(m.kisa); }).join(', ') + '</span><small aria-hidden="true">' +
      ms.map(function (m) { return '<i style="background:' + m.renk + '"></i>'; }).join('') + '</small></a>';
  }

  // soru destesi: her muhataptan bir soru; ilk kart günün sorusu
  var deste = null;
  function desteKur() {
    var g = gununSorusu();
    var l = karistir(DOLU).filter(function (m) { return m !== g.m; }).map(function (m) {
      var kisa = m.sorular.filter(function (s) { return s.metin.length <= 220; });
      var h = kisa.length ? kisa : m.sorular;
      return h[Math.floor(rast() * h.length)];
    });
    l.unshift(g);
    return l;
  }
  function desteIc(s, ilk) {
    return '<div class="deste-ust"><span class="etiket dolu">' + yz(s.m.ad) + '</span><span class="soru-no">' + (ilk ? 'Günün sorusu' : '№ ' + s.no) + '</span></div>' +
      '<a class="deste-metin ' + boySinif(s.metin) + '" href="' + yol(s) + '" draggable="false">' + yz(kirp(s.metin, 250)) + '</a>' +
      '<div class="deste-son"><span class="soluk">' + yz(s.b.ad) + '</span><a class="git" href="' + yol(s) + '" draggable="false">Soruyu aç →</a></div>';
  }
  function desteGoster(yon) {
    var kart = document.getElementById('deste-on');
    if (!kart || !deste) return;
    var d = deste, s = d.liste[d.i % d.liste.length];
    function koy() {
      if (!kart.isConnected || deste !== d) return;
      kart.style.transform = '';
      kart.className = 'deste-kart on gir';
      kart.innerHTML = desteIc(s, d.i === 0);
      kok.style.setProperty('--v', s.m.renk);
      var sure = document.getElementById('deste-sure');
      sure.style.setProperty('--sure', desteSure(s));
      sure.classList.remove('akiyor'); void sure.offsetWidth; sure.classList.add('akiyor');
      d.mesgul = false;
    }
    if (!yon) { koy(); return; }
    d.mesgul = true;
    kart.classList.remove('gir', 'surukle');
    kart.style.transform = '';
    kart.classList.add(yon > 0 ? 'cik-sol' : 'cik-sag');
    setTimeout(koy, 270);
  }
  function desteSure(s) { return Math.round(Math.min(18, Math.max(8, s.metin.length / 13))) + 's'; } // okumaya yetecek süre
  var desteDurdu = false; // ziyaretçi duraklattı (şerit de durur)
  function desteDurdur(dur) {
    desteDurdu = dur;
    document.body.classList.toggle('deste-durdu', dur);
    var b = document.querySelector('[data-eylem="deste-durdur"]');
    if (b) { b.textContent = dur ? '▶ Sürdür' : '❚❚ Duraklat'; }
  }
  function desteIleri(yon) {
    if (!deste || deste.mesgul) return;
    deste.i++;
    desteGoster(yon || 1);
  }
  function meseleHtml(t) {
    var ms = karistir(temaMuhataplari(t.kod)).slice(0, 4).sort(function (a, b) { return a.sira - b.sira; });
    var kartlar = ms.map(function (m, i) {
      var bs = temaBolumleri(m, t.kod), b = bs[Math.floor(rast() * bs.length)];
      var s = b.sorular[Math.floor(rast() * b.sorular.length)];
      return '<a class="m-kart" href="' + yol(s) + '" style="--v:' + m.renk + ';--i:' + i + '"><span><span class="etiket dolu">' + yz(m.kisa) + '</span></span>' +
        '<b>' + yz(kirp(s.metin, 170)) + '</b><small>' + yz(b.ad) + ' · № ' + s.no + '</small></a>';
    }).join('');
    return '<div class="mesele-ust"><h3>' + yz(t.soru) + '</h3><div>' +
      '<button class="dugme kucuk" type="button" data-eylem="mesele" data-t="' + t.kod + '">↻ Başka sorular</button>' +
      '<a class="dugme kucuk dolu" href="' + yT(t) + '">Hepsini yan yana gör →</a></div></div>' +
      '<div class="mesele-kartlar" style="--n:' + ms.length + '">' + kartlar + '</div>';
  }
  function anaSayfa() {
    deste = { liste: desteKur(), i: 0, mesgul: false };
    var temalar = V.temalar.filter(function (t) { return temaMuhataplari(t.kod).length > 1; });
    function kayan(gizli) {
      return temalar.map(function (t) {
        return '<a href="' + yT(t) + '"' + (gizli ? ' tabindex="-1" aria-hidden="true"' : '') + '>' + yz(t.soru.replace(/\?\s*$/, '')) + '</a>';
      }).join('');
    }
    var devam = '';
    var kayitlar = Object.keys(defter).sort(function (a, b) { return (defter[b].z || 0) - (defter[a].z || 0); });
    if (kayitlar.length) {
      var son = soruBul(kayitlar[0]), sonra = son.m.sorular[son.i + 1] || son;
      var isl = islenen(son.m.sorular);
      devam = '<a class="devam ac" href="' + yol(sonra) + '" style="--v:' + son.m.renk + '"><span class="devam-halka" aria-hidden="true"><i class="halka" style="--d:' +
        Math.max(3, Math.round(isl / son.m.adet * 100)) + '%"></i><b>' + isl + '</b></span>' +
        '<p><span class="ustyazi">Kaldığın yerden devam et · ' + yz(son.m.kisa) + '</span><b>' + yz(sonra.metin) + '</b></p><span class="git">Devam →</span></a>';
    }
    var sekme = '<div class="sekme" role="group" aria-label="Muhatap grubu"><button type="button" data-eylem="grup" data-g="" aria-pressed="true">Hepsi · ' + V.muhataplar.length + '</button>' +
      V.gruplar.map(function (gr) {
        var n = V.muhataplar.filter(function (m) { return m.grup === gr.kod; }).length;
        return n ? '<button type="button" data-eylem="grup" data-g="' + gr.kod + '" aria-pressed="false">' + esc(gr.kisa || gr.ad) + ' · ' + n + '</button>' : '';
      }).join('') + '</div>';
    var ilkTema = TEMA.ahlak && temalar.indexOf(TEMA.ahlak) > -1 ? TEMA.ahlak : temalar[0];
    return '<section class="sahne"><div class="sahne-isik" aria-hidden="true"></div>' +
      '<div class="ic sahne-ic"><div class="sahne-sol belir">' +
      '<p class="hap"><i></i>Ateizmden Hinduizme ' + DOLU.length + ' görüşe ' + bin(ADET) + ' soru</p>' +
      '<h1>Bize soruluyor.<br><em>Biz de soruyoruz.</em></h1>' +
      '<p class="giris">' + yz(V.site.giris) + '</p>' +
      '<div class="eylemler"><button class="dugme dolu buyuk" type="button" data-eylem="rastgele">Bir soruyla başla →</button>' +
      '<button class="dugme buyuk" type="button" data-eylem="kaydir" data-hedef="muhataplar">Muhatabını seç</button></div>' +
      '<p class="nasil"><a href="' + Y_USUL + '">Nasıl soruyoruz? Altı ölçümüz →</a></p>' +
      '<div class="sayilar">' + [[ADET, 'soru'], [DOLU.length, 'muhatap'], [BOLUM_SAYISI, 'bölüm'], [KAYNAK_SAYISI, 'kaynak']].map(function (x) {
        return '<div><b>' + bin(x[0]) + '</b><span>' + x[1] + '</span></div>';
      }).join('') + '</div></div>' +
      '<div class="deste belir" id="deste"><div class="deste-kart arka2" aria-hidden="true"></div><div class="deste-kart arka1" aria-hidden="true"></div>' +
      '<article class="deste-kart on gir" id="deste-on" aria-label="Soru destesi">' + desteIc(deste.liste[0], true) + '</article>' +
      '<div class="deste-alt"><div class="deste-sure" aria-hidden="true"><i id="deste-sure" class="akiyor" style="--sure:' + desteSure(deste.liste[0]) + '"></i></div>' +
      '<button class="dugme kucuk sade" type="button" data-eylem="deste-durdur">' + (desteDurdu ? '▶ Sürdür' : '❚❚ Duraklat') + '</button>' +
      '<button class="dugme kucuk" type="button" data-eylem="deste-ileri">Başka soru ↻</button></div></div>' +
      '</div></section>' +
      '<div class="kayan"><div class="kayan-ic">' + kayan(false) + kayan(true) + '</div></div>' +
      '<div class="ic">' + devam +
      '<div class="bolum-baslik ac" id="muhataplar"><h2>Kime soralım?</h2>' + sekme + '</div>' +
      '<p class="grup-alt" id="grup-alt">' + GRUP_ALT + '</p>' +
      '<div class="kapilar" id="kapilar">' + V.muhataplar.map(kapi).join('') + '</div>' +
      '<div class="bolum-baslik ac"><h2>Aynı mesele,<br>ayrı muhatap</h2><p>Bir mesele seç. Aynı konu farklı görüşlere nasıl soruluyor, yan yana gör.</p></div>' +
      '<div class="mesele ac"><div class="cipler" id="mesele-cipler">' + temalar.map(function (t) {
        return '<button class="cip" type="button" data-eylem="mesele" data-t="' + t.kod + '" aria-pressed="' + (t === ilkTema) + '">' + yz(t.ad) + '</button>';
      }).join('') + '</div><div id="mesele-govde">' + meseleHtml(ilkTema) + '</div></div>' +
      '<div class="bolum-baslik ac"><h2>Nasıl işler?</h2></div>' +
      '<div class="adimlar ac"><div class="adim"><h3>Oku</h3><p>Bir muhatap seç ya da yedi soruluk tura çık. Her soru tek başına, kendi sahnesinde açılır; bir metne dayanıyorsa kaynağı altındadır.</p></div>' +
      '<div class="adim"><h3>Tart</h3><p>Soru seni düşündürdü mü, cevabın hazır mı, yoksa soruya itirazın mı var? İşaretle; harita senin izinle dolsun.</p></div>' +
      '<div class="adim"><h3>Yaz</h3><p>Cevabını soru sayfasına yaz, takip sorusunu aç. Hepsi Defterim’de toplanır; istersen dosya olarak indirirsin.</p></div></div>' +
      '</div>';
  }

  // ---------- muhatap sayfası ----------
  function ust(m, ic, ekmek, yan, h1) {
    return '<section class="sayfa-ust"><div class="ic belir"><nav class="ekmek" aria-label="Konum"><a href="' + KOK + '">Muhataplar</a><span aria-hidden="true">›</span>' +
      (ekmek || '<span>' + yz(m.kisa) + '</span>') + '</nav>' +
      '<div class="ust-izgara"><div><h1>' + yz(h1 || m.ad) + '</h1>' + ic + '</div>' + (yan || '') + '</div></div></section>';
  }
  function hucre(s, sonuk) {
    var k = kayit(s.id);
    return '<a class="hucre' + (k.n ? ' not-var' : '') + (sonuk ? ' sonuk' : '') + '" href="' + yol(s) + '" data-no="' + s.no + '"' +
      (k.t ? ' data-t="' + k.t + '" data-isaret="' + TEPKI_AD[k.t].im + '"' : '') + (k.y ? ' data-y' : '') +
      ' aria-label="Soru ' + s.no + (k.t ? ', ' + TEPKI_AD[k.t].ad : '') + (k.n ? ', cevap yazdın' : '') + (k.y ? ', yıldızlı' : '') + '">' + s.no + '</a>';
  }
  function onizleme(s) {
    if (!s) {
      return '<p class="ustyazi">Önizleme</p><h2>' + (FARE ? 'Haritada bir numaraya gel' : 'Haritada bir numaraya dokun') + '</h2><p>Her satır bir bölüm, her kare bir soru. İşaretlediğin sorular renkle dolar.</p>';
    }
    return '<p class="ustyazi">№ ' + s.no + ' · ' + yz(s.b.ad) + '</p><p class="on-metin">' + yz(kirp(s.metin, 260)) + '</p>' +
      (durumYazi(s) ? '<p class="ustyazi" style="margin-top:14px">' + esc(durumYazi(s)) + '</p>' : '') +
      (FARE ? '' : '<p style="margin-top:14px"><a class="dugme kucuk dolu" href="' + yol(s) + '">Soruyu aç →</a></p>');
  }
  function haritaHtml(m) {
    return m.bolumler.map(function (b) {
      return '<a class="h-ad" href="' + yB(b) + '">' + yz(b.ad) + '</a>' +
        '<div class="h-hucreler">' + b.sorular.map(function (s) { return hucre(s); }).join('') + '</div>';
    }).join('');
  }
  function muhatapSayfasi(m) {
    var alt = '<div class="bolum-baslik ac"><h2>Bölüm bölüm</h2><p>' + m.bolumler.length + ' başlık. Birini aç, sorularını sırayla gör.</p></div>' +
      '<div class="bolum-kartlar">' + m.bolumler.map(function (b) {
        var n = islenen(b.sorular);
        return '<a class="bolum-kart" href="' + yB(b) + '"><p class="ustyazi">Bölüm ' + iki(b.sira + 1) + ' · ' + b.sorular.length + ' soru</p>' +
          '<h3>' + yz(b.ad) + '</h3><p>' + yz(kirp(b.sorular[0].metin, 105)) + '</p>' +
          '<div class="ilerleme" aria-hidden="true"><i style="width:' + Math.round(n / b.sorular.length * 100) + '%"></i></div></a>';
      }).join('') + '</div>';
    var hesaplar = m.hesaplar ? '<span class="hesaplar">' + Object.keys(m.hesaplar).map(function (k) {
      return '<a href="' + esc(guvenliBag(m.hesaplar[k])) + '" target="_blank" rel="noopener noreferrer">' + esc(k) + ' ↗</a>';
    }).join('') + '</span>' : '';
    var isl = islenen(m.sorular);
    var halka = '<div class="buyuk-halka" aria-hidden="true"><i class="halka" style="--d:' + (isl ? Math.max(2, Math.round(isl / m.adet * 100)) : 0) + '%"></i>' +
      '<div><b>' + isl + '</b><span>/ ' + m.adet + ' işaretli</span></div></div>';
    return ust(m, '<p class="giris">' + yz(m.tanim) + '</p>' +
      '<div class="eylemler"><a class="dugme dolu" href="' + yTur(m) + '">7 soruluk tura çık →</a>' +
      '<button class="dugme" type="button" data-eylem="rastgele" data-m="' + m.kod + '">Rastgele soru</button>' +
      (m.kaynakca ? '<a class="dugme" href="' + yK(m) + '">Kaynakça · ' + m.kaynakca.length + '</a>' : '') + hesaplar + '</div>', null, halka) +
      '<div class="ic">' +
      '<div class="bolum-baslik" style="margin-top:44px"><h2>Soru haritası</h2><p>' + m.adet + ' sorunun tamamı. ' + (FARE ? 'Üzerine gel, önizle; tıkla, aç.' : 'Bir numaraya dokun, soruyu gör; bir daha dokun, aç.') +
      (isl ? ' Şimdiye kadar ' + isl + ' soruyu işaretledin.' : '') + '</p></div>' +
      '<div class="harita-sar"><div class="harita-kutu"><div class="harita">' + haritaHtml(m) + '</div>' +
      '<div class="lejant">' + TEPKI.map(function (t) { return '<span data-isaret="' + t.im + '">' + t.ad + '</span>'; }).join('') + '<span data-isaret="●">Cevap yazdın</span><span data-isaret="★">Yıldızladın</span></div></div>' +
      '<aside class="onizleme" id="onizleme" aria-live="polite">' + onizleme(null) + '</aside></div>' + alt + '</div>';
  }

  // ---------- bölüm sayfası ----------
  function bolumSayfasi(b) {
    var m = b.m, n = islenen(b.sorular);
    var onceki = m.bolumler[b.sira - 1], sonraki = m.bolumler[b.sira + 1];
    var temaVar = b.tema && temaMuhataplari(b.tema).length > 1;
    return '<section class="sayfa-ust"><div class="ic belir"><nav class="ekmek" aria-label="Konum"><a href="' + KOK + '">Muhataplar</a><span aria-hidden="true">›</span>' +
      '<a href="' + yM(m) + '">' + yz(m.kisa) + '</a><span aria-hidden="true">›</span><span>' + yz(b.ad) + '</span></nav>' +
      '<p class="ustyazi bolum-ustyazi">' + yz(m.ad) + ' · Bölüm ' + iki(b.sira + 1) + ' / ' + m.bolumler.length + '</p>' +
      '<h1 class="bolum-h1">' + yz(b.ad) + '</h1>' +
      (b.tam_ad && b.tam_ad !== b.ad ? '<p class="giris">' + yz(b.tam_ad) + '</p>' : '') +
      '<div class="eylemler"><a class="dugme dolu" href="' + yol(b.sorular[0]) + '">İlk sorudan başla →</a>' +
      (temaVar ? '<a class="dugme" href="' + yT(TEMA[b.tema]) + '">Aynı mesele, diğer muhataplar</a>' : '') + '</div></div></section>' +
      '<div class="ic"><section class="bolum" id="bolum-liste"><div class="bolum-kunye"><span>' + b.sorular.length + ' soru' + (n ? ' · ' + n + ' işaretli' : '') + '</span>' +
      '<div class="ilerleme" aria-hidden="true"><i style="width:' + Math.round(n / b.sorular.length * 100) + '%"></i></div></div>' +
      '<ul class="liste">' + b.sorular.map(function (s) { return satir(s); }).join('') + '</ul></section>' +
      '<nav class="bolum-gecis" aria-label="Önceki ve sonraki bölüm">' +
      (onceki ? '<a class="bolum-kart" href="' + yB(onceki) + '"><p class="ustyazi">← Önceki bölüm</p><h3>' + yz(onceki.ad) + '</h3></a>' : '<span></span>') +
      (sonraki ? '<a class="bolum-kart" href="' + yB(sonraki) + '"><p class="ustyazi">Sonraki bölüm →</p><h3>' + yz(sonraki.ad) + '</h3></a>' :
        '<a class="bolum-kart" href="' + yM(m) + '"><p class="ustyazi">Son bölümdü</p><h3>Soru haritasına dön</h3></a>') + '</nav>' +
      '<nav class="cipler bolum-cipler" aria-label="' + yz(m.ad) + ': bütün bölümler">' + m.bolumler.map(function (x) {
        return '<a class="cip' + (x === b ? ' secili' : '') + '" href="' + yB(x) + '"' + (x === b ? ' aria-current="page"' : '') + '>' + yz(x.ad) + '</a>';
      }).join('') + '</nav></div>';
  }

  // ---------- kaynakça ----------
  // Künyedeki DOI tıklanır olsun (arac/sayfalar.py aynısını yapar)
  function kunyeMetni(t) {
    return yz(t).replace(/(DOI:?\s*|https?:\/\/(?:dx\.)?doi\.org\/)(10\.\d{4,}\/[^\s<]*[^\s<.,;)])/gi, function (_, o, d) {
      return '<a href="https://doi.org/' + d + '" target="_blank" rel="noopener noreferrer">' + o + d + '</a>';
    });
  }
  function kunyeHtml(k, sayim) {
    var bag = guvenliBag(k.baglanti || '');
    return '<li>' + (k.kod ? '<span class="k-kod">' + esc(k.kod) + '</span>' : '<span class="k-kod bos-kod">·</span>') +
      '<span>' + kunyeMetni(k.kunye) + (k.not ? '<small>' + yz(k.not) + '</small>' : '') +
      (bag ? ' <a href="' + esc(bag) + '" target="_blank" rel="noopener noreferrer">bağlantı ↗</a>' : '') +
      (sayim && k.kod && sayim[k.kod] ? '<small>' + sayim[k.kod] + ' soruda anılıyor</small>' : '') + '</span></li>';
  }
  function kaynakcaSayfasi(m) {
    var sayim = {};
    m.sorular.forEach(function (s) {
      (s.kaynak || '').split(/[,;]\s*/).forEach(function (p) { p = p.trim(); if (m.kaynakDizin[p]) sayim[p] = (sayim[p] || 0) + 1; });
    });
    var gruplar = [], dizin = {};
    m.kaynakca.forEach(function (k) {
      var g = k.grup || 'Kaynaklar';
      if (!dizin[g]) { dizin[g] = []; gruplar.push(g); }
      dizin[g].push(k);
    });
    return ust(m, '<p class="giris">Sorularda anılan ' + m.kaynakca.length + ' kaynağın künyesi. Kaynaklar, soruların türetildiği tartışmaları gösterir; sorular birebir alıntı değildir.</p>',
      '<a href="' + yM(m) + '">' + yz(m.kisa) + '</a><span aria-hidden="true">›</span><span>Kaynakça</span>', '', m.ad + ': Kaynakça') +
      '<div class="ic"><div class="kaynakca">' + gruplar.map(function (g) {
        return '<h2>' + esc(g) + '</h2><ol class="kunyeler">' + dizin[g].map(function (k) { return kunyeHtml(k, sayim); }).join('') + '</ol>';
      }).join('') + '</div></div>';
  }

  // ---------- soru sayfası ----------
  var simdi = null;

  function kaynakBlok(s) {
    if (!s.kaynak) return '';
    var m = s.m;
    var parcalar = s.kaynak.split(/[,;]\s*/).map(function (p) { return p.trim(); }).filter(Boolean);
    var cozulen = parcalar.filter(function (p) { return m.kaynakDizin[p]; });
    if (cozulen.length) {
      return '<details class="acilir kaynaklar"><summary><span>Kaynaklar</span><em>' + cozulen.length + ' kaynak</em></summary>' +
        '<ol class="kunyeler">' + cozulen.map(function (p) { return kunyeHtml(m.kaynakDizin[p]); }).join('') + '</ol></details>';
    }
    return '<p class="kaynak-satir"><b>Kaynak:</b> ' + esc(s.kaynak) +
      (m.kaynakca ? ' · <a href="' + yK(m) + '">künyeler</a>' : '') + '</p>';
  }
  var kisayolKapali = false; // tek tuşlu kısayollar kapatılabilir (sesle kumanda edenler için)
  try { kisayolKapali = localStorage.getItem('bds.kisayol') === 'kapali'; } catch (e) {}
  function ipucuHtml(s) {
    return '<p class="ipucu">' + (kisayolKapali ? '' : '<span aria-hidden="true"><kbd>←</kbd><kbd>→</kbd> gezin</span><span aria-hidden="true"><kbd>1</kbd>–<kbd>4</kbd> işaretle</span>' +
      (s.takip ? '<span aria-hidden="true"><kbd>T</kbd> takip sorusu</span>' : '') + '<span aria-hidden="true"><kbd>R</kbd> rastgele</span><span aria-hidden="true"><kbd>/</kbd> ara</span>') +
      '<button type="button" class="ipucu-dugme" data-eylem="kisayol">Klavye kısayollarını ' + (kisayolKapali ? 'aç' : 'kapat') + '</button></p>';
  }
  function soruSayfasi(s, tur, giris) {
    var m = s.m;
    var k = kayit(s.id);
    var onceki = m.sorular[s.i - 1];
    var sonraki = m.sorular[s.i + 1];
    simdi = { s: s, tur: tur, onceki: onceki ? yol(onceki) : null, sonraki: sonraki ? yol(sonraki) : null };
    var ustSerit, gezinme, yan = '';

    if (tur) {
      var i = tur.i, L = tur.liste;
      simdi.onceki = i > 0 ? yTur(m, i) : null;
      simdi.sonraki = yTur(m, i + 1 < L.length ? i + 2 : 'son');
      ustSerit = '<div class="soru-ust"><nav class="ekmek" aria-label="Konum"><a href="' + KOK + '">Muhataplar</a><span aria-hidden="true">›</span><a href="' + yM(m) + '">' + yz(m.kisa) + '</a><span aria-hidden="true">›</span><span>Tur</span></nav>' +
        '<span class="sayac">Tur · <b>' + (i + 1) + '</b> / ' + L.length + '</span></div>' +
        '<div class="tur-adimlar" aria-hidden="true">' + L.map(function (_, j) { return '<i class="' + (j < i ? 'gecti' : j === i ? 'simdi' : '') + '"></i>'; }).join('') + '</div>';
      gezinme = (simdi.onceki ? '<a class="dugme sade" href="' + simdi.onceki + '">← Geri</a>' : '<span></span>') +
        '<a class="dugme dolu" href="' + simdi.sonraki + '">' + (i + 1 < L.length ? 'Sonraki soru →' : 'Turu bitir →') + '</a>';
      yan = '<div class="kutu"><h2>Bu tur</h2><ul class="yan-liste">' + L.map(function (no, j) {
        var x = m.noDizin[no];
        return '<li><a href="' + yTur(m, j + 1) + '"' + (j === i ? ' aria-current="true"' : '') + '><span class="no">' + (j + 1) + '</span><span>' + yz(x.b.ad) + '</span></a></li>';
      }).join('') + '</ul></div><div class="kutu"><p class="soluk" style="font-size:14.5px">Tur, yedi ayrı bölümden birer soru seçer. İşaretle ya da geç; sonunda özetini görürsün.</p></div>';
    } else {
      ustSerit = '<div class="soru-ust"><nav class="ekmek" aria-label="Konum"><a href="' + KOK + '">Muhataplar</a><span aria-hidden="true">›</span><a href="' + yM(m) + '">' + yz(m.kisa) + '</a>' +
        '<span aria-hidden="true">›</span><a href="' + yB(s.b) + '">' + yz(s.b.ad) + '</a></nav>' +
        '<span class="sayac"><b>' + (s.i + 1) + '</b> / ' + m.adet + '</span></div>' +
        '<div class="cubuk" aria-hidden="true"><i style="width:' + ((s.i + 1) / m.adet * 100) + '%"></i></div>';
      gezinme = (onceki ? '<a class="dugme sade" href="' + yol(onceki) + '" rel="prev">← Önceki</a>' : '<span></span>') +
        '<span class="orta"><button class="dugme sade" type="button" data-eylem="rastgele" data-m="' + m.kod + '">Rastgele</button></span>' +
        (sonraki ? '<a class="dugme dolu" href="' + yol(sonraki) + '" rel="next">Sonraki →</a>' : '<a class="dugme dolu" href="' + yM(m) + '">Haritaya dön</a>');
      if (s.b.tema) {
        var komsular = temaMuhataplari(s.b.tema).filter(function (x) { return x !== m; }).map(function (x) {
          var b = temaBolumleri(x, s.b.tema)[0];
          var es = b.sorular[Math.min(s.bsira, b.sorular.length - 1)];
          return '<a class="komsu" href="' + yol(es) + '" style="--v:' + x.renk + '"><small>' + yz(x.kisa) + ' · ' + yz(b.ad) + '</small><b>' + yz(kirp(es.metin, 110)) + '</b></a>';
        }).join('');
        if (komsular) yan += '<div class="kutu"><h2>Aynı mesele, başka muhatap</h2>' + komsular +
          '<p style="margin-top:12px"><a class="cip" href="' + yT(TEMA[s.b.tema]) + '">' + yz(TEMA[s.b.tema].ad) + ' · yan yana gör →</a></p></div>';
      }
      yan += '<div class="kutu"><h2>' + yz(s.b.ad) + '</h2><ul class="yan-liste">' + s.b.sorular.map(function (x) {
        return '<li><a href="' + yol(x) + '"' + (x === s ? ' aria-current="true"' : '') + '><span class="no">' + x.no + '</span><span>' + yz(kirp(x.metin, 62)) + '</span></a></li>';
      }).join('') + '</ul></div>';
    }

    var tepkiler = TEPKI.map(function (t, j) {
      return '<button class="tepki" type="button" data-eylem="tepki" data-t="' + t.kod + '" aria-pressed="' + (k.t === t.kod) + '">' +
        '<span class="im" aria-hidden="true">' + t.im + '</span><span>' + t.ad + '</span><kbd>' + (j + 1) + '</kbd></button>';
    }).join('');

    return '<div class="ic soru-sayfa">' + ustSerit + '<div class="soru-izgara"><div>' +
      '<article class="soru-kart ' + (giris || 'gir') + '" id="soru-kart">' +
      '<span class="buyuk-no" aria-hidden="true">' + s.no + '</span>' +
      '<div class="soru-kunye"><a class="etiket dolu" href="' + yM(m) + '">' + yz(m.ad) + '</a>' +
      '<a class="etiket" href="' + yB(s.b) + '">' + yz(s.b.ad) + '</a></div>' +
      '<h1 class="soru-baslik ' + boySinif(s.metin) + '">' + yz(s.metin) + '</h1>' +
      (s.hedef ? '<p class="hedef"><b>Kime:</b> ' + yz(s.hedef) + '</p>' : '') +
      (s.takip ? '<details class="acilir takip"><summary><span>Takip sorusu</span><em>cevabın hazırsa aç</em></summary><p>' + yz(s.takip) + '</p></details>' : '') +
      kaynakBlok(s) +
      '<p class="tepki-baslik" id="tepki-baslik">Bu soru sende ne bıraktı?</p>' +
      '<div class="tepkiler" role="group" aria-labelledby="tepki-baslik">' + tepkiler + '</div>' +
      '<div class="not-alan"><label for="not">Cevabın ne olurdu?<span id="not-durum">' + (k.n ? 'kaydedildi' : 'yazdıkça kaydedilir') + '</span></label>' +
      '<textarea id="not" data-not placeholder="Buraya yaz. Yalnızca bu cihazda, defterinde saklanır.">' + esc(k.n || '') + '</textarea></div>' +
      '<p class="itiraz-bag" id="itiraz-bag"' + (k.t === 'itiraz' ? '' : ' hidden') + '>Bu işaret yalnız senin cihazında kalır. Soruda bir yanlış gördüysen ' +
      '<a href="' + V.site.adres + '/#iletisim" target="_blank" rel="noopener">bize yaz ↗</a>; sorunun adını ve numarasını ekle: ' + yz(m.ad) + ', № ' + s.no + '.</p>' +
      '<div class="soru-eylem">' +
      '<button class="dugme sade kucuk yildiz" type="button" data-eylem="yildiz" aria-pressed="' + !!k.y + '">' + (k.y ? '★ Yıldızlı' : '☆ Yıldızla') + '</button>' +
      (navigator.share ? '<button class="dugme sade kucuk" type="button" data-eylem="paylas">Paylaş</button>' : '') +
      '<button class="dugme sade kucuk" type="button" data-eylem="kart">Kart olarak indir</button>' +
      '<button class="dugme sade kucuk" type="button" data-eylem="baglanti">Bağlantıyı kopyala</button>' +
      '<button class="dugme sade kucuk" type="button" data-eylem="metin">Metni kopyala</button></div>' +
      '</article><div class="gezinme">' + gezinme + '</div>' +
      ipucuHtml(s) + '</div>' +
      '<aside class="yan" style="--v:' + m.renk + '">' + yan + '</aside></div></div>';
  }

  // ---------- tur ----------
  var turBellek = {}; // oturum kaydı kapalı tarayıcıda da tur ilerlesin
  function turOku(m) {
    try {
      var l = JSON.parse(sessionStorage.getItem('bds.tur.' + m.kod) || 'null');
      if (Array.isArray(l) && l.length && l.every(function (no) { return m.noDizin[no]; })) return l;
    } catch (e) {}
    return turBellek[m.kod] || null;
  }
  function turKur(m) {
    var secilen = karistir(m.bolumler).slice(0, 7).sort(function (a, b) { return a.sira - b.sira; });
    var l = secilen.map(function (b) {
      var yeni = b.sorular.filter(function (s) { return !defter[s.id]; });
      var h = yeni.length ? yeni : b.sorular;
      return h[Math.floor(Math.random() * h.length)].no;
    });
    turBellek[m.kod] = l;
    try { sessionStorage.setItem('bds.tur.' + m.kod, JSON.stringify(l)); } catch (e) {}
    return l;
  }
  function ekDat(n) { // "3’üne", "6’sına": yönelme eki
    var son = n % 10, on = n % 100;
    if (n === 0) return 'ına';
    if (son === 0) return ({ 10: 'una', 20: 'sine', 30: 'una', 40: 'ına', 50: 'sine', 60: 'ına', 70: 'ine', 80: 'ine', 90: 'ına' }[on] || 'üne');
    return ['', 'ine', 'sine', 'üne', 'üne', 'ine', 'sına', 'sine', 'ine', 'una'][son];
  }
  function turSonu(m, L) {
    var ss = L.map(function (no) { return m.noDizin[no]; });
    var say = {};
    ss.forEach(function (s) { var t = kayit(s.id).t; if (t) say[t] = (say[t] || 0) + 1; });
    var isl = ss.filter(function (s) { return kayit(s.id).t; }).length;
    var notlu = ss.filter(function (s) { return kayit(s.id).n; }).length;
    var cumle = !isl ? 'Hiçbirini işaretlemeden geçtin. Dönüp bakmak istersen sorular aşağıda.' :
      (say.cevap || 0) >= L.length / 2 ? 'Soruların çoğuna cevabın hazır. Onları yazıya döktün mü?' :
        (say.dusun || 0) + (say.emin || 0) >= L.length / 2 ? 'Bu tur seni düşündürmüş. Üzerinde durduğun soruları defterinde bulursun.' :
          (say.itiraz || 0) >= L.length / 2 ? 'Soruların çoğuna itirazın var. İtirazını soru sayfasına yazarsan defterinde kalır.' :
            isl < L.length / 2 ? 'Soruların çoğunu işaretlemeden geçtin. Dönüp bakmak istersen hepsi aşağıda.' :
              'İşaretlerin farklı yerlere dağıldı. Dökümü aşağıda.';
    simdi = null;
    return '<div class="ic"><div class="ozet-kart belir"><p class="ustyazi">' + yz(m.ad) + ' · Tur bitti</p>' +
      '<h1>' + (isl ? L.length + ' sorudan ' + isl + '’' + ekDat(isl) + ' işaret koydun.' : 'Tur bitti.') + '</h1><p class="soluk" style="font-size:18px">' + cumle + (notlu ? ' ' + notlu + ' soruya cevap yazdın.' : '') + '</p>' +
      '<div class="ozet-sayilar">' + TEPKI.map(function (t) { return '<div><i aria-hidden="true">' + t.im + '</i><b>' + (say[t.kod] || 0) + '</b><span>' + t.ad + '</span></div>'; }).join('') + '</div>' +
      '<ul class="liste">' + ss.map(function (s) { return satir(s); }).join('') + '</ul>' +
      '<div class="soru-eylem" style="margin-top:24px"><button class="dugme dolu" type="button" data-eylem="yeni-tur" data-m="' + m.kod + '">Yeni tur →</button>' +
      '<a class="dugme" href="' + yM(m) + '">Soru haritası</a><a class="dugme" href="' + yDefter() + '">Defterim</a></div></div></div>';
  }

  // ---------- temalar ----------
  function temalarSayfasi() {
    return '<section class="sayfa-ust"><div class="ic belir"><p class="ustyazi">Karşılaştırmalı okuma</p><h1>Temalar</h1>' +
      '<p class="giris">Aynı mesele, farklı muhataba farklı sorulur. Bölümler ortak temalarda yan yana durur.</p></div></section>' +
      '<div class="ic"><div class="tema-serit" style="margin:30px 0 70px">' + V.temalar.map(temaKart).join('') + '</div></div>';
  }
  function temaSayfasi(t) {
    var sutunlar = temaMuhataplari(t.kod).map(function (m) {
      var bs = temaBolumleri(m, t.kod);
      return '<section class="sutun" style="--v:' + m.renk + '"><div class="sutun-ust"><h2><a href="' + yM(m) + '" style="text-decoration:none">' + yz(m.kisa) + '</a></h2><p>' +
        bs.reduce(function (n, b) { return n + b.sorular.length; }, 0) + ' soru</p></div>' +
        bs.map(function (b) {
          return '<h3><a href="' + yB(b) + '">' + yz(b.ad) + '</a></h3><ul class="liste">' + b.sorular.map(function (s) { return satir(s); }).join('') + '</ul>';
        }).join('') + '</section>';
    }).join('');
    var diger = V.temalar.filter(function (x) { return temaMuhataplari(x.kod).length > 1; })
      .map(function (x) { return '<a class="cip' + (x === t ? ' secili' : '') + '" href="' + yT(x) + '">' + yz(x.ad) + '</a>'; }).join('');
    return '<section class="sayfa-ust"><div class="ic belir"><nav class="ekmek" aria-label="Konum"><a href="' + yT() + '">Temalar</a><span aria-hidden="true">›</span><span>' + yz(t.ad) + '</span></nav>' +
      '<h1>' + yz(t.ad) + '</h1><p class="giris">' + yz(t.soru) + '</p><div class="cipler" style="margin-top:22px">' + diger + '</div></div></section>' +
      '<div class="ic"><div class="karsilastir">' + sutunlar + '</div></div>';
  }

  // ---------- arama ----------
  var ARA_SINIR = 60;
  var ONERI = ['ahlak', 'bilinç', 'mucize', 'teslis', 'karma', 'icmâ', 'tevessül', 'imamet'];
  // kelime başından eşleşir: "karma" → karma, karmanın; "çıkarmak" değil
  function araBul(q) {
    var kelimeler = sade(q).s.split(/\s+/).filter(function (k) { return k.length > 1; });
    function suz() { return kelimeler.length ? TUM.filter(function (s) { return kelimeler.every(function (k) { return (duzMu(k) ? s.araDuz : s.ara).indexOf(' ' + k) > -1; }); }) : []; }
    var bulunan = suz();
    // İngilizce klavyenin büyük I'sı Türkçede ı olur ("Islam" → "ıslam"): sonuç yoksa düz harflerle bir daha bak
    if (!bulunan.length && kelimeler.some(function (k) { return !duzMu(k); })) { kelimeler = kelimeler.map(duz); bulunan = suz(); }
    // kelimenin kendisi geçenler, onunla başlayan başka kelimelerden önce gelir
    function tam(s) { return kelimeler.filter(function (k) { return (duzMu(k) ? s.araDuz : s.ara).indexOf(' ' + k + ' ') > -1; }).length; }
    bulunan = bulunan.map(function (s, i) { return [tam(s), i, s]; }).sort(function (a, b) { return b[0] - a[0] || a[1] - b[1]; }).map(function (x) { return x[2]; });
    return { kelimeler: kelimeler, bulunan: bulunan, yerler: yerBul(kelimeler) };
  }
  // Adı aranan muhatap, bölüm ya da tema: "ateist" yazan, ateist sorularının sayfasına gitmek ister.
  var YERLER = null;
  function yerBul(kelimeler) {
    if (!YERLER) {
      YERLER = [];
      function ekle(ad, alt, adres, renk, ek) { YERLER.push({ ad: ad, alt: alt, adres: adres, renk: renk, ara: ' ' + duz(sade(ad + ' ' + (ek || '')).s) + ' ' }); }
      DOLU.forEach(function (m) { ekle(m.ad, m.adet + ' soru', yM(m), m.renk, m.kisa); });
      V.temalar.forEach(function (t) { if (temaMuhataplari(t.kod).length > 1) ekle(t.ad, 'Tema', yT(t), ''); });
      DOLU.forEach(function (m) { m.bolumler.forEach(function (b) { ekle(b.ad, m.kisa + ' · bölüm', yB(b), m.renk); }); });
    }
    return kelimeler.length ? YERLER.filter(function (y) { return kelimeler.every(function (k) { return y.ara.indexOf(' ' + duz(k)) > -1; }); }).slice(0, 6) : [];
  }
  function yerSatirlari(r) {
    return r.yerler.map(function (y) {
      return '<a class="cip yer" href="' + y.adres + '"' + (y.renk ? ' style="--v:' + y.renk + '"' : '') + '><i></i>' + yz(y.ad) + '<small>' + yz(y.alt) + '</small></a>';
    }).join('');
  }
  function onerCipler(eylem) {
    return '<div class="cipler">' + ONERI.map(function (k) {
      return '<button class="cip" type="button" data-eylem="' + eylem + '" data-q="' + esc(k) + '">' + esc(k) + '</button>';
    }).join('') + '</div>';
  }
  function vurgula(metin, kelimeler) {
    var sd = sade(metin), asil = ' ' + sd.s, isaret = [];
    kelimeler.forEach(function (k) {
      var alt = duzMu(k) ? duz(asil) : asil, i = alt.indexOf(' ' + k);
      while (i > -1) {
        isaret.push([sd.dizin[i], sd.dizin[i + k.length - 1] + 1]);
        i = alt.indexOf(' ' + k, i + k.length);
      }
    });
    isaret.sort(function (a, b) { return a[0] - b[0]; });
    var out = '', p = 0;
    isaret.forEach(function (a) {
      if (a[0] < p) return;
      out += yz(metin.slice(p, a[0])) + '<mark>' + yz(metin.slice(a[0], a[1])) + '</mark>';
      p = a[1];
    });
    return out + yz(metin.slice(p));
  }
  function aramaSatirlari(r, bas, son) {
    return r.bulunan.slice(bas, son).map(function (s) {
      return '<li><a class="satir" href="' + yol(s) + '" style="--v:' + s.m.renk + '"><span class="no">' + yz(s.m.kisa) + '<br>№ ' + s.no + '</span>' +
        '<span class="sm">' + vurgula(s.metin, r.kelimeler) + '</span><span class="durum">' + esc(durumYazi(s)) + '</span></a></li>';
    }).join('');
  }
  function aramaSonuc(q, sinir) {
    var r = araBul(q), bulunan = r.bulunan;
    if (!r.kelimeler.length) {
      return '<div class="bos"><b>Bir kelime yaz.</b>Ya da bunlardan birini dene:' + onerCipler('ara-oner') + '</div>';
    }
    var yerler = r.yerler.length ? '<div class="cipler yerler">' + yerSatirlari(r) + '</div>' : '';
    if (!bulunan.length) return yerler + (yerler ? '<p class="sonuc-bilgi" style="margin-bottom:70px">Soru metinlerinde “' + esc(q) + '” geçmiyor.</p>' : '<div class="bos"><b>Sonuç yok.</b>“' + esc(q) + '” için eşleşen soru bulunamadı.</div>');
    var dagilim = DOLU.map(function (m) {
      var n = bulunan.filter(function (s) { return s.m === m; }).length;
      return n ? '<span class="cip" style="--v:' + m.renk + '"><i></i>' + yz(m.kisa) + ' · ' + n + '</span>' : '';
    }).join('');
    return yerler + '<p class="sonuc-bilgi">' + bin(bulunan.length) + ' soru bulundu.</p><div class="cipler">' + dagilim + '</div>' +
      '<ul class="liste ara-liste" style="margin:18px 0 30px">' + aramaSatirlari(r, 0, sinir) + '</ul>' +
      (bulunan.length > sinir ? '<p style="margin-bottom:60px"><button class="dugme" type="button" data-eylem="daha">Daha fazla göster · ' + (bulunan.length - sinir) + ' soru</button></p>' : '<div style="height:40px"></div>');
  }
  function aramaSayfasi(q) {
    return '<section class="sayfa-ust"><div class="ic belir"><p class="ustyazi">' + bin(ADET) + ' soruda ara</p><h1>Ara</h1>' +
      '<div class="ara-kutu"><input id="ara" type="search" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Kelime ya da konu yaz…" value="' + esc(q) + '" aria-label="Sorularda ara"></div></div></section>' +
      '<div class="ic" id="ara-sonuc">' + aramaSonuc(q, ARA_SINIR) + '</div>';
  }

  // arama paleti: her sayfadan "/" ile açılır
  var paletSecili = -1, paletOnce = null, paletDuyuru;
  var PALET_ARKA = ['.ust', 'main', '.alt', '.alt-menu'];
  function paletCiz(q) {
    var kutu = document.getElementById('palet-sonuc');
    var r = araBul(q);
    var giris = document.getElementById('palet-ara');
    paletSecili = -1;
    giris.removeAttribute('aria-activedescendant');
    giris.setAttribute('aria-expanded', !!(r.bulunan.length || r.yerler.length));
    clearTimeout(paletDuyuru);
    if (r.kelimeler.length) paletDuyuru = setTimeout(function () { document.getElementById('palet-durum').textContent = r.bulunan.length ? bin(r.bulunan.length) + ' soru bulundu' : 'Sonuç yok'; }, 500);
    if (!r.kelimeler.length) {
      kutu.innerHTML = '<p class="palet-baslik">Şunları dene</p>' + onerCipler('palet-oner') + '<p class="palet-baslik">Muhataba git</p><div class="cipler">' + DOLU.map(function (m) {
        return '<a class="cip" href="' + yM(m) + '" style="--v:' + m.renk + '"><i></i>' + yz(m.kisa) + '</a>';
      }).join('') + '</div>';
      return;
    }
    function secenek(ic, i, adres, renk, etiket) {
      return '<a class="p-satir" id="ps-' + i + '" role="option" aria-selected="false" tabindex="-1" href="' + adres + '"' + (renk ? ' style="--v:' + renk + '"' : '') + '><span class="etiket dolu">' + etiket + '</span><span>' + ic + '</span></a>';
    }
    var sr = 0, yerler = r.yerler.slice(0, 4).map(function (y) { return secenek(yz(y.ad) + ' →', sr++, y.adres, y.renk, yz(y.alt)); }).join('');
    if (!r.bulunan.length && !yerler) {
      kutu.innerHTML = '<p class="palet-baslik">Sonuç yok</p><p class="soluk" style="padding:0 10px 14px">“' + esc(q) + '” için eşleşen soru bulunamadı.</p>';
      return;
    }
    kutu.innerHTML = '<div role="listbox" id="palet-liste" aria-label="Arama sonuçları">' + yerler + (r.bulunan.length ? '<p class="palet-baslik" role="presentation">' + bin(r.bulunan.length) + ' soru</p>' : '') + r.bulunan.slice(0, 8).map(function (s) {
      return secenek(vurgula(s.metin, r.kelimeler), sr++, yol(s), s.m.renk, yz(s.m.kisa));
    }).join('') + '</div><div class="palet-alt"><span><kbd>↑</kbd> <kbd>↓</kbd> seç · <kbd>↵</kbd> aç</span>' +
      '<a href="' + yAra(q.trim()) + '">' + (r.bulunan.length > 8 ? 'Tüm ' + bin(r.bulunan.length) + ' sonucu gör →' : 'Sonuç sayfasında aç →') + '</a></div>';
  }
  function paletAc() {
    var p = document.getElementById('palet');
    if (!p.hidden) return;
    paletOnce = document.activeElement;
    p.hidden = false;
    PALET_ARKA.forEach(function (x) { her(x, function (el) { el.inert = true; }); });
    var g = document.getElementById('palet-ara');
    g.value = '';
    paletCiz('');
    g.focus();
  }
  function paletKapat(sessiz) {
    var p = document.getElementById('palet');
    if (p.hidden) return;
    p.hidden = true;
    PALET_ARKA.forEach(function (x) { her(x, function (el) { el.inert = false; }); });
    if (!sessiz && paletOnce && paletOnce.isConnected) paletOnce.focus();
  }
  function paletSec(yon) {
    var ss = document.querySelectorAll('#palet-sonuc .p-satir');
    if (!ss.length) return;
    paletSecili = (paletSecili + yon + ss.length + (paletSecili < 0 && yon < 0 ? 1 : 0)) % ss.length;
    Array.prototype.forEach.call(ss, function (a, i) { a.setAttribute('aria-selected', i === paletSecili); });
    document.getElementById('palet-ara').setAttribute('aria-activedescendant', ss[paletSecili].id);
    ss[paletSecili].scrollIntoView({ block: 'nearest' });
  }

  // ---------- defter ----------
  var YEDEK_AC = '<label class="dugme sade">Yedekten yükle<input class="gorunmez" type="file" accept=".json,application/json" data-yedek></label>';
  function defterSayfasi(filtre) {
    var hepsi = TUM.filter(function (s) { return defter[s.id]; }).sort(function (a, b) { return (defter[b.id].z || 0) - (defter[a.id].z || 0); });
    var sayac = { hepsi: hepsi.length, not: 0, yildiz: 0 };
    TEPKI.forEach(function (t) { sayac[t.kod] = 0; });
    hepsi.forEach(function (s) { var k = defter[s.id]; if (k.t) sayac[k.t]++; if (k.n) sayac.not++; if (k.y) sayac.yildiz++; });
    var secenek = [['hepsi', 'Tüm işaretler']].concat(TEPKI.map(function (t) { return [t.kod, t.ad]; }), [['not', 'Cevap yazdıkların'], ['yildiz', 'Yıldızladıkların']]);
    if (!sayac.hasOwnProperty(filtre)) filtre = 'hepsi';
    var liste = hepsi.filter(function (s) {
      var k = defter[s.id];
      return filtre === 'hepsi' || (filtre === 'not' ? k.n : filtre === 'yildiz' ? k.y : k.t === filtre);
    });
    var ustu = '<section class="sayfa-ust"><div class="ic belir"><p class="ustyazi">Yalnızca bu cihazda</p><h1>Defterim</h1>' +
      '<p class="giris">İşaretlediğin sorular ve yazdığın cevaplar burada toplanır.</p>' +
      (hepsi.length || Object.keys(emekli).length ? '<div class="eylemler"><button class="dugme" type="button" data-eylem="defter-indir">Defteri indir (.txt)</button>' +
        '<button class="dugme" type="button" data-eylem="yedek-indir">Yedek al</button>' + YEDEK_AC +
        '<button class="dugme sade" type="button" data-eylem="defter-sil">Defteri sıfırla</button></div>' +
        '<p class="soluk" style="margin-top:14px;font-size:14.5px">Bazı tarayıcılar, uzun süre açılmayan sitelerin kaydını siler. Yazdıkların kaybolmasın diye ara sıra yedek al.</p>' : '') + '</div></section>';
    if (!hepsi.length) {
      return ustu + '<div class="ic"><div class="bos"><b>Defterin boş.</b>Bir soruyu işaretlediğinde ya da cevap yazdığında burada görünür.' +
        '<div class="eylemler" style="justify-content:center"><button class="dugme dolu" type="button" data-eylem="rastgele">Bir soruyla başla →</button>' + (Object.keys(emekli).length ? '' : YEDEK_AC) + '</div></div></div>';
    }
    return ustu + '<div class="ic"><div class="defter-ozet">' + secenek.map(function (o) {
      return '<button type="button" data-eylem="defter-filtre" data-f="' + o[0] + '" aria-pressed="' + (filtre === o[0]) + '"><b>' + sayac[o[0]] + '</b><span>' + o[1] + '</span></button>';
    }).join('') + '</div>' +
      (liste.length ? liste.map(function (s) {
        var k = defter[s.id];
        return '<article class="kayit" style="--v:' + s.m.renk + '"><div class="kunye"><b>' + yz(s.m.kisa) + ' · № ' + s.no + '</b>' +
          esc(durumYazi(s)) + '</div><div><h2><a href="' + yol(s) + '">' + yz(s.metin) + '</a></h2>' +
          (k.n ? '<blockquote>' + esc(k.n) + '</blockquote>' : '') + '</div></article>';
      }).join('') : '<div class="bos"><b>Bu başlıkta kayıt yok.</b></div>') + '<div style="height:50px"></div></div>';
  }
  function defterMetni() {
    var satirlar = ['BİZ DE SORUYORUZ — DEFTERİM', new Date().toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' }), ''];
    DOLU.forEach(function (m) {
      var ss = m.sorular.filter(function (s) { return defter[s.id]; });
      if (!ss.length) return;
      satirlar.push('', '=== ' + m.ad.toLocaleUpperCase('tr') + ' ===', '');
      ss.forEach(function (s) {
        var k = defter[s.id];
        satirlar.push('№ ' + s.no + ' — ' + s.metin);
        if (k.t) satirlar.push('İşaret: ' + TEPKI_AD[k.t].ad);
        if (k.n) satirlar.push('Cevabım: ' + k.n);
        satirlar.push('');
      });
    });
    var kalkan = Object.keys(emekli).filter(function (id) { return emekli[id].n; });
    if (kalkan.length) {
      satirlar.push('', '=== YAYINDAN KALKAN SORULARA YAZDIKLARIN ===', '');
      kalkan.forEach(function (id) { satirlar.push(id.replace('~', '') + ': ' + emekli[id].n, ''); });
    }
    return satirlar.join('\n');
  }
  function yedekYukle(dosya) {
    var o = new FileReader();
    o.onload = function () {
      var y = null;
      try { y = JSON.parse(o.result); } catch (e) {}
      if (!y || y.tur !== ANAHTAR || !y.defter || typeof y.defter !== 'object') { bildir('Bu dosya bir defter yedeği değil.'); return; }
      if (!kayitKapali) defterYukle();
      var n = 0;
      Object.keys(y.defter).forEach(function (id) {
        var k = ayikla(y.defter[id]), hedef = soruBul(id) ? defter : emekli;
        if (k && /^~?[a-z]+-\d+$/.test(id) && (!hedef[id] || hedef[id].z < k.z)) { hedef[id] = k; n++; } // aynı soruda yeni olan kalır
      });
      var tamam = sakla();
      ciz();
      bildir(tamam ? n + ' kayıt yüklendi.' : 'Kaydedilemedi: tarayıcının kaydı kapalı ya da dolu.');
    };
    o.readAsText(dosya);
  }
  document.addEventListener('change', function (e) {
    if (e.target.matches('[data-yedek]') && e.target.files[0]) { yedekYukle(e.target.files[0]); e.target.value = ''; }
  });

  // ---------- usul ----------
  function usulSayfasi() { // metin icerik/_ayar.json içindedir; arac/sayfalar.py aynı metinden hazır sayfayı üretir
    var u = V.site.usul;
    var dokum = DOLU.map(function (m) {
      return '<tr style="--v:' + m.renk + '"><th><a href="' + yM(m) + '">' + yz(m.kisa) + '</a></th><td>' + m.adet + '</td><td>' +
        (m.kaynakca ? '<a href="' + yK(m) + '">' + m.kaynakca.length + ' kaynak</a>' : '') + '</td><td>' + esc(m.durum || '') + '</td></tr>';
    }).join('');
    return '<section class="sayfa-ust"><div class="ic belir"><p class="ustyazi">' + esc(u.ustyazi) + '</p><h1>Usul</h1>' +
      '<p class="giris">' + yz(u.giris) + '</p></div></section>' +
      '<div class="ic"><div class="usul"><ol>' + u.olculer.map(function (o) {
        return '<li><b>' + yz(o.ad) + '</b><span>' + yz(o.metin) + '</span></li>';
      }).join('') + '</ol>' + (u.notlar || []).map(function (n) {
        return '<div class="not-kutu"><b>' + yz(n.ad) + '</b> ' + yz(n.metin) + '</div>';
      }).join('') + '<h2 style="margin:34px 0 12px">Hangi sorular nereden?</h2>' +
      '<table class="dokum"><thead><tr><th>Muhatap</th><th>Soru</th><th>Kaynakça</th><th>Durum</th></tr></thead><tbody>' + dokum + '</tbody></table>' +
      '<p class="soluk">Son derleme: ' + esc(V.derleme) + ' · ' + bin(ADET) + ' soru, ' + BOLUM_SAYISI + ' bölüm, ' + DOLU.length + ' muhatap, ' + KAYNAK_SAYISI + ' kaynak.</p></div></div>';
  }

  function kalktiSayfasi(m, no) {
    return '<div class="ic"><div class="bos" style="margin-top:60px"><b>Bu soru yayından kaldırıldı.</b>' +
      '<p>' + yz(m.ad) + ' · № ' + no + '. Ölçülere uymadığı ya da başka bir soruyu tekrar ettiği görülen soru yayından kaldırılır; numarası başka soruya verilmez.</p>' +
      '<div class="eylemler" style="justify-content:center"><a class="dugme dolu" href="' + yM(m) + '">' + yz(m.ad) + ' →</a><a class="dugme" href="' + Y_USUL + '">Ölçüleri oku</a></div></div></div>';
  }
  function bulunamadi() {
    return '<div class="ic"><div class="bos" style="margin-top:60px"><b>Bu sayfa yok.</b><p style="margin-top:14px"><a class="dugme" href="' + KOK + '">Ana sayfaya dön</a></p></div></div>';
  }

  // ---------- yönlendirme ----------
  // Her sayfanın gerçek bir adresi vardır. Site içi geçişte sayfa yeniden yüklenmez; adres History API ile değişir.
  var sonSoru = null; // son açılan soru: yeni kart hangi yönden girsin?
  var sayfaM = null;  // şimdiki sayfanın muhatabı (harita önizlemesi için)
  var sonAdres = null, ilkCizim = true;
  var oturum = Math.floor(Math.random() * 1e9);
  try { oturum = +sessionStorage.getItem('bds.tohum') || oturum; sessionStorage.setItem('bds.tohum', oturum); } catch (e) {}
  var desteGozcu = 'IntersectionObserver' in window ? new IntersectionObserver(function (g) { // deste ekranda değilken dursun
    g.forEach(function (x) { x.target.classList.toggle('disarda', !x.isIntersecting); });
  }) : null;
  var gozcu = 'IntersectionObserver' in window ? new IntersectionObserver(function (g) {
    g.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('gorundu'); gozcu.unobserve(x.target); } });
  }, { rootMargin: '0px 0px -6% 0px' }) : null;
  function coz(x) { try { return decodeURIComponent(x); } catch (e) { return x; } }
  function var_(nesne, anahtar) { return Object.prototype.hasOwnProperty.call(nesne, anahtar); }

  function ciz() {
    try { return cizAsil(); } catch (e) { // tek bir hata siteyi boş bırakmasın
      console.error(e);
      simdi = null; deste = null;
      document.body.classList.remove('soru-modu');
      govde.innerHTML = '<div class="ic"><div class="bos" style="margin-top:60px"><b>Bu sayfa açılamadı.</b>İşaretlerin ve yazdıkların cihazında duruyor.' +
        '<p style="margin-top:14px"><button class="dugme dolu" type="button" data-eylem="yenile">Sayfayı yenile</button> <a class="dugme" href="' + KOK + '">Ana sayfaya dön</a></p></div></div>';
      return false;
    }
  }
  function cizAsil() {
    var yol_ = location.pathname, q = new URLSearchParams(location.search), AD = V.site.ad;
    var parca = yol_.indexOf(KOK) === 0 ? yol_.slice(KOK.length).split('/').filter(Boolean).map(coz) : null;
    var html = null, renk = '', baslik = '', menu = '', odakAra = false;
    var m, s, b, ek, giris = 'gir', yeniSon = null;
    simdi = null;
    deste = null;
    sayfaM = null;
    if (!parca) {
      // sitenin kökü dışında bir adres
    } else if (!parca.length) {
      rast = tohumlu(oturum + (simdikiK || 0) * 7919);
      html = anaSayfa(); rast = Math.random; menu = 'ana'; renk = deste.liste[0].m.renk; baslik = V.site.baslik;
    } else if (parca[0] === 'tema' && parca.length < 3) {
      menu = 'tema';
      if (!parca[1]) { html = temalarSayfasi(); baslik = 'Temalar · ' + AD; }
      else if (var_(TEMA, parca[1]) && temaMuhataplari(parca[1]).length > 1) {
        html = temaSayfasi(TEMA[parca[1]]); baslik = TEMA[parca[1]].ad + ': aynı mesele, ayrı muhatap · ' + AD;
      }
    } else if (parca.length === 1 && parca[0] === 'usul') {
      html = usulSayfasi(); baslik = 'Usul: nasıl soruyoruz? · ' + AD; menu = 'usul';
    } else if (parca.length === 1 && parca[0] === 'defter') {
      html = defterSayfasi(q.get('f') || 'hepsi'); baslik = 'Defterim · ' + AD; menu = 'defter';
    } else if (parca.length === 1 && parca[0] === 'ara') {
      html = aramaSayfasi(q.get('q') || ''); baslik = 'Ara · ' + AD; odakAra = true;
    } else if (parca.length < 3 && var_(M, parca[0]) && M[parca[0]].adet) {
      m = sayfaM = M[parca[0]]; ek = parca[1]; renk = m.renk; menu = 'ana';
      if (!ek) {
        html = muhatapSayfasi(m); baslik = m.ad + ' · ' + AD;
      } else if (/^[1-9]\d*$/.test(ek)) {
        if ((s = m.noDizin[ek])) {
          if (sonSoru && sonSoru.m === m && !sonSoru.tur && sonSoru.i !== s.i) giris = s.i > sonSoru.i ? 'gir-sag' : 'gir-sol';
          yeniSon = { m: m, i: s.i };
          html = soruSayfasi(s, null, giris); baslik = kirp(s.metin, 68) + ' · ' + m.ad;
        } else if (m.emekli && m.emekli.indexOf(+ek) > -1) {
          html = kalktiSayfasi(m, ek); baslik = 'Bu soru yayından kaldırıldı · ' + m.ad;
        }
      } else if (ek === 'kaynakca') {
        if (m.kaynakca) { html = kaynakcaSayfasi(m); baslik = 'Kaynakça · ' + m.ad + ' · ' + AD; }
      } else if (ek === 'tur') {
        var L = turOku(m), adim = q.get('a');
        if (!adim || !L) { L = turKur(m); adim = '1'; yerinde(yTur(m, 1)); }
        baslik = 'Tur · ' + m.ad + ' · ' + AD;
        if (adim === 'son') html = turSonu(m, L);
        else {
          var i = Math.min(Math.max((parseInt(adim, 10) || 1) - 1, 0), L.length - 1);
          if (sonSoru && sonSoru.m === m && sonSoru.tur && sonSoru.i !== i) giris = i > sonSoru.i ? 'gir-sag' : 'gir-sol';
          yeniSon = { m: m, i: i, tur: true };
          html = soruSayfasi(m.noDizin[L[i]], { i: i, liste: L }, giris);
        }
      } else if ((b = m.slugDizin[ek])) {
        html = bolumSayfasi(b); baslik = b.ad + ': ' + m.ad + ' · ' + AD;
      }
    }
    if (html === null) { html = bulunamadi(); renk = ''; menu = ''; baslik = 'Sayfa bulunamadı · ' + AD; sayfaM = null; simdi = null; }
    sonSoru = yeniSon;
    if (renk) kok.style.setProperty('--v', renk); else kok.style.removeProperty('--v');
    if (gozcu) gozcu.disconnect();
    if (desteGozcu) desteGozcu.disconnect();
    govde.innerHTML = html;
    if (deste && desteGozcu) desteGozcu.observe(document.getElementById('deste'));
    if (ilkCizim) { // sayfa hazır gövdesiyle açıldı: giriş hareketleri baştan oynamasın
      her('.belir', function (el) { el.classList.remove('belir'); });
      her('.soru-kart.gir, .deste-kart.gir', function (el) { el.classList.remove('gir'); });
      her('.kapi, .m-kart', function (el) { el.style.animation = 'none'; });
    }
    document.body.classList.toggle('soru-modu', !!simdi);
    document.title = baslik;
    var kanonik = document.querySelector('link[rel="canonical"]');
    if (kanonik) kanonik.href = V.site.adres + location.pathname;
    her('[data-menu]', function (a) {
      if (a.dataset.menu === menu) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    rozetGuncelle();
    her('.ac', function (el) {
      if (ilkCizim && el.getBoundingClientRect().top < window.innerHeight) el.classList.remove('ac'); // ekrandaki blok yeniden belirmesin
      else if (gozcu) gozcu.observe(el); else el.classList.add('gorundu');
    });
    if (deste) {
      desteDurdur(desteDurdu);
      var gk = history.state && history.state.g, gd = gk && document.querySelector('.sekme [data-g="' + gk + '"]');
      if (gd) gd.click();
    }
    if (odakAra) { var k = document.getElementById('ara'); k.focus({ preventScroll: true }); k.setSelectionRange(k.value.length, k.value.length); }
    return odakAra;
  }

  // Geçmiş kaydı başına kaydırma konumu: geri dönünce kalınan yer açılır.
  var sira = 0, simdikiK = null, kaydirlar = {};
  try {
    sira = +sessionStorage.getItem('bds.sira') || 0;
    kaydirlar = JSON.parse(sessionStorage.getItem('bds.kaydir') || '{}') || {};
  } catch (e) {}
  function yeniK() { sira++; try { sessionStorage.setItem('bds.sira', sira); } catch (e) {} return sira; }
  function kaydir(y) { window.scrollTo({ top: y, left: 0, behavior: 'instant' }); }
  function kaydirSakla() {
    if (simdikiK === null) return;
    kaydirlar[simdikiK] = Math.round(window.scrollY);
    var ks = Object.keys(kaydirlar);
    if (ks.length > 80) ks.slice(0, ks.length - 80).forEach(function (k) { delete kaydirlar[k]; });
    try { sessionStorage.setItem('bds.kaydir', JSON.stringify(kaydirlar)); } catch (e) {}
  }
  function duyur(metin) { var d = document.getElementById('duyuru'); if (d) d.textContent = metin; }
  function yerinde(adres) { // adresi, geçmişe yeni kayıt eklemeden değiştir
    history.replaceState(history.state, '', adres);
    sonAdres = location.pathname + location.search;
  }
  function git(adres) {
    var u = new URL(adres, location.href);
    notuHemenYaz();
    kaydirSakla();
    if (yeniSurum) { location.assign(u.href); return; } // site güncellendi: sayfa yeni hâliyle yüklensin
    if (u.pathname + u.search + u.hash !== location.pathname + location.search + location.hash) {
      simdikiK = yeniK();
      history.pushState({ k: simdikiK }, '', u.pathname + u.search + u.hash);
    }
    yonlen(false);
  }
  function yonlen(geri) {
    var ilk = ilkCizim, capa = null;
    paletKapat(true);
    clearTimeout(araZaman);
    surumBak();
    var odakli = ciz();
    ilkCizim = false;
    kok.classList.remove('hazir', 'bekle');
    sonAdres = location.pathname + location.search;
    if (location.hash.length > 1) capa = document.getElementById(coz(location.hash.slice(1)));
    if (geri && kaydirlar[simdikiK] != null) kaydir(kaydirlar[simdikiK]);
    else if (capa) capa.scrollIntoView();
    else if (!ilk) kaydir(0);
    if (ilk) return;
    if (!odakli) govde.focus({ preventScroll: true });
    duyur(document.title);
  }
  window.addEventListener('popstate', function () {
    var k = history.state && history.state.k;
    if (location.pathname + location.search === sonAdres) { if (k) simdikiK = k; return; } // yalnız sayfa içi çapa değişti
    notuHemenYaz();
    kaydirSakla();
    if (!k) { k = yeniK(); history.replaceState({ k: k }, '', location.href); }
    simdikiK = k;
    yonlen(true);
  });
  window.addEventListener('pagehide', function () { notuHemenYaz(); kaydirSakla(); });

  // Açık kalan sekme eski sürümde takılmasın: surum.txt en çok dakikada bir sorulur. Yazı yazılırken sayfa yenilenmez.
  var yeniSurum = false, surumZaman = Date.now(), DAMGA = ['script[src*="/veri.js"]', 'script[src*="/uygulama.js"]', 'link[href*="/stil.css"]'].map(function (x) {
    var el = document.querySelector(x); return ((el && (el.src || el.href) || '').split('?s=')[1] || '');
  }).join('-');
  function surumBak(donus) {
    if (yeniSurum || !window.fetch || Date.now() - surumZaman < 6e4) return;
    surumZaman = Date.now();
    fetch(KOK + 'surum.txt', { cache: 'no-store' }).then(function (c) { return c.ok ? c.text() : ''; }).then(function (t) {
      t = t.trim();
      if (!/^[0-9a-f]{8}(-[0-9a-f]{8}){2}$/.test(t) || t === DAMGA) return;
      yeniSurum = true;
      var denendi = null;
      try { denendi = sessionStorage.getItem('bds.surum'); sessionStorage.setItem('bds.surum', t); } catch (e) { denendi = t; }
      if (denendi === t) yeniSurum = false; // yenilendiği hâlde değişmediyse döngüye girme
      else if (donus && !yaziyor()) location.reload();
    }).catch(function () {});
  }
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) notuHemenYaz(); else surumBak(true);
  });
  window.addEventListener('pageshow', function (e) { if (e.persisted) { defterYukle(); rozetGuncelle(); surumBak(true); } });
  if (window.visualViewport) { // ekran klavyesi açılınca arama penceresi klavyenin altında kalmasın
    var gorunen = function () { kok.style.setProperty('--gb', Math.round(window.visualViewport.height) + 'px'); };
    window.visualViewport.addEventListener('resize', gorunen); gorunen();
  }
  // Yazdırırken kapalı duran takip sorusu ve kaynaklar da kâğıda çıksın.
  window.addEventListener('beforeprint', function () {
    her('details.acilir:not([open])', function (d) { d.open = true; d.dataset.basim = '1'; });
  });
  window.addEventListener('afterprint', function () {
    her('details[data-basim]', function (d) { d.open = false; d.removeAttribute('data-basim'); });
  });

  // Site içi bağlantı: sayfayı yeniden yüklemeden aç.
  function baglantiTik(e) {
    if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest('a[href]');
    if (!a || a.target || a.hasAttribute('download') || a.origin !== location.origin || a.pathname.indexOf(KOK) !== 0) return;
    if (/\.[a-z0-9]+$/i.test(a.pathname)) return; // dosya: site haritası, görsel
    if (a.pathname === location.pathname && a.search === location.search && a.hash) return; // sayfa içi çapa
    e.preventDefault();
    git(a.pathname + a.search + a.hash);
  }

  // Eski biçimli adres (…/#/s/ateist/5) yeni adrese çevrilir; önceki baskının numarası bugünkü numaraya taşınır.
  function eskiAdres() {
    if (location.pathname !== KOK || location.hash.indexOf('#/') !== 0) return false;
    var p = location.hash.slice(2).split('/').map(coz);
    var m = var_(M, p[1] || '') && M[p[1]].adet ? M[p[1]] : null, y = KOK, kalkti = false, b, no;
    if (p[0] === 'm' && m) {
      b = m.bolumler.filter(function (x) { return x.kod === p[2]; })[0];
      y = b ? yB(b) : yM(m);
    } else if (p[0] === 's' && m) {
      no = gocNo(m.kod, String(parseInt(p[2], 10)));
      if (no && m.noDizin[no]) y = yol(m.noDizin[no]); else { y = yM(m); kalkti = true; }
    } else if (p[0] === 'kaynakca' && m) y = m.kaynakca ? yK(m) : yM(m);
    else if (p[0] === 'tur' && m) y = yTur(m);
    else if (p[0] === 'tema') y = var_(TEMA, p[1] || '') ? yT(TEMA[p[1]]) : yT();
    else if (p[0] === 'defter') y = yDefter(/^[a-z]+$/.test(p[1] || '') ? p[1] : '');
    else if (p[0] === 'usul') y = Y_USUL;
    else if (p[0] === 'ara') y = yAra(p.slice(1).join('/'));
    history.replaceState(history.state, '', y);
    return kalkti;
  }

  // ---------- paylaşım ----------
  function kopyala(metin, tamam) {
    function yedek() {
      var t = document.createElement('textarea');
      t.value = metin; t.style.position = 'fixed'; t.style.opacity = '0';
      document.body.appendChild(t); t.select();
      try { document.execCommand('copy'); bildir(tamam); } catch (e) { bildir('Kopyalanamadı.'); }
      t.remove();
    }
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(metin).then(function () { bildir(tamam); }, yedek);
    else yedek();
  }
  function indir(blob, ad) {
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = ad;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
  }
  function sar(x, metin, en) {
    var satirlar = [], s = '';
    metin.split(/\s+/).forEach(function (k) {
      var d = s ? s + ' ' + k : k;
      if (x.measureText(d).width > en && s) { satirlar.push(s); s = k; } else s = d;
    });
    if (s) satirlar.push(s);
    return satirlar;
  }
  function saydam(hex, a) {
    var n = parseInt(hex.slice(1), 16);
    return 'rgba(' + (n >> 16) + ',' + ((n >> 8) & 255) + ',' + (n & 255) + ',' + a + ')';
  }
  function yuvarlak(x, l, t, w, h, r) {
    x.beginPath();
    x.moveTo(l + r, t); x.arcTo(l + w, t, l + w, t + h, r); x.arcTo(l + w, t + h, l, t + h, r);
    x.arcTo(l, t + h, l, t, r); x.arcTo(l, t, l + w, t, r); x.closePath();
  }
  function kartIndir(s) {
    var D = '"Bricolage Grotesque"', G = '"Instrument Sans"';
    var hazir = document.fonts && document.fonts.load ? Promise.race([new Promise(function (tamam) { setTimeout(tamam, 2500); }), Promise.all([
      document.fonts.load('650 64px ' + D), document.fonts.load('800 300px ' + D), document.fonts.load('700 28px ' + G)
    ]).catch(function () {})]) : Promise.resolve();
    hazir.then(function () {
      var W = 1080, H = 1350, P = 84, renk = s.m.renk;
      var c = document.createElement('canvas'); c.width = W; c.height = H;
      var x = c.getContext('2d');
      var baslik = D + ', Helvetica, Arial, sans-serif', govdeYazi = G + ', Helvetica, Arial, sans-serif';
      x.fillStyle = '#090a0f'; x.fillRect(0, 0, W, H);
      var isik = x.createRadialGradient(W * .9, 0, 0, W * .9, 0, 1000);
      isik.addColorStop(0, saydam(renk, .5)); isik.addColorStop(1, saydam(renk, 0));
      x.fillStyle = isik; x.fillRect(0, 0, W, H);
      isik = x.createRadialGradient(0, H, 0, 0, H, 800);
      isik.addColorStop(0, saydam(renk, .22)); isik.addColorStop(1, saydam(renk, 0));
      x.fillStyle = isik; x.fillRect(0, 0, W, H);
      x.save(); x.globalAlpha = .13; x.fillStyle = renk; x.font = '800 1100px ' + baslik; x.textAlign = 'right'; x.textBaseline = 'alphabetic'; x.fillText('?', W + 40, H - 40); x.restore();
      x.textBaseline = 'middle';
      x.font = '700 30px ' + govdeYazi;
      var ad = s.m.ad, en = x.measureText(ad).width + 56;
      x.fillStyle = renk; yuvarlak(x, P, 84, en, 64, 32); x.fill();
      x.fillStyle = '#090a0f'; x.fillText(ad, P + 28, 117);
      x.fillStyle = renk; x.textAlign = 'right'; x.fillText('№ ' + s.no, W - P, 117); x.textAlign = 'left';
      x.textBaseline = 'top';
      var alan = H - 230 - 220, boy = 84, satirlar;
      for (; boy >= 30; boy -= 2) {
        x.font = '650 ' + boy + 'px ' + baslik;
        satirlar = sar(x, s.metin, W - 2 * P);
        if (satirlar.length * boy * 1.16 <= alan) break;
      }
      if ('letterSpacing' in x) x.letterSpacing = (-boy * .02) + 'px';
      var y = 230 + Math.max(0, (alan - satirlar.length * boy * 1.16) / 2.4);
      x.fillStyle = '#f4f5f9';
      satirlar.forEach(function (l) { x.fillText(l, P, y); y += boy * 1.16; });
      if ('letterSpacing' in x) x.letterSpacing = '0px';
      x.fillStyle = 'rgba(255,255,255,.14)'; x.fillRect(P, H - 168, W - 2 * P, 2);
      x.fillStyle = renk; yuvarlak(x, P, H - 128, 64, 64, 20); x.fill();
      x.textBaseline = 'middle';
      x.fillStyle = '#090a0f'; x.font = '800 42px ' + baslik; x.textAlign = 'center'; x.fillText('?', P + 32, H - 94);
      x.textAlign = 'left'; x.fillStyle = '#f4f5f9'; x.font = '700 36px ' + baslik; x.fillText('Biz de Soruyoruz', P + 84, H - 96);
      x.fillStyle = '#9da4b8'; x.font = '500 26px ' + govdeYazi; x.textAlign = 'right'; x.fillText('raufenc.com/biz-de-soruyoruz', W - P, H - 94);
      c.toBlob(function (b) {
        if (!b) { bildir('Kart oluşturulamadı. Ekran görüntüsü alabilirsin.'); return; }
        var dosyaAdi = 'biz-de-soruyoruz-' + s.id + '.png';
        function kaydet() { indir(b, dosyaAdi); bildir(/Instagram|FBAN|FBAV|; wv\)/.test(navigator.userAgent) ? 'Kart inmediyse sayfayı tarayıcıda açıp yeniden dene.' : 'Kart hazır; indirilenlere bak.'); }
        var dosya = null;
        try { dosya = new File([b], dosyaAdi, { type: 'image/png' }); } catch (e) {}
        if (dosya && navigator.canShare && navigator.canShare({ files: [dosya] }) && matchMedia('(pointer: coarse)').matches) {
          navigator.share({ files: [dosya], title: 'Biz de Soruyoruz' }).catch(function (e) { if (!e || e.name !== 'AbortError') kaydet(); });
        } else kaydet();
      }, 'image/png');
    });
  }

  // ---------- olaylar ----------
  var surukTik = 0;
  document.addEventListener('click', function (e) {
    if (e.target.id === 'palet') { paletKapat(); return; }
    if (Date.now() - surukTik < 350 && e.target.closest('#deste-on')) { e.preventDefault(); return; }
    var d = e.target.closest('[data-eylem]');
    if (!d) { baglantiTik(e); return; }
    var eylem = d.dataset.eylem, s = simdi && simdi.s, k;
    if (eylem === 'kaydir') {
      document.getElementById(d.dataset.hedef).scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (eylem === 'tema') {
      var acik = kok.dataset.tema !== 'acik';
      kok.dataset.tema = acik ? 'acik' : 'koyu';
      temaRengi();
      try { localStorage.setItem('bds.tema', kok.dataset.tema); } catch (x) {}
    } else if (eylem === 'palet') {
      paletAc();
    } else if (eylem === 'palet-kapat') {
      paletKapat();
    } else if (eylem === 'palet-oner') {
      var g = document.getElementById('palet-ara');
      g.value = d.dataset.q; paletCiz(g.value); g.focus();
    } else if (eylem === 'ara-oner') {
      var ak = document.getElementById('ara');
      ak.value = d.dataset.q; yerinde(yAra(ak.value));
      document.getElementById('ara-sonuc').innerHTML = aramaSonuc(ak.value, ARA_SINIR);
    } else if (eylem === 'kisayol') {
      kisayolKapali = !kisayolKapali;
      try { localStorage.setItem('bds.kisayol', kisayolKapali ? 'kapali' : 'acik'); } catch (x) {}
      document.querySelector('.ipucu').outerHTML = ipucuHtml(s);
      bildir(kisayolKapali ? 'Klavye kısayolları kapatıldı.' : 'Klavye kısayolları açıldı.');
    } else if (eylem === 'deste-durdur') {
      desteDurdur(!desteDurdu);
    } else if (eylem === 'deste-ileri') {
      desteIleri(1);
    } else if (eylem === 'grup') {
      var grup = d.dataset.g, n = 0;
      try { history.replaceState(Object.assign({}, history.state, { g: grup }), ''); } catch (x) {}
      Array.prototype.forEach.call(d.parentNode.children, function (b) { b.setAttribute('aria-pressed', b === d); });
      her('#kapilar .kapi', function (kp) {
        var gor = !grup || kp.dataset.g === grup;
        kp.hidden = !gor;
        if (gor) { kp.style.setProperty('--i', n++); kp.style.animation = 'none'; void kp.offsetWidth; kp.style.animation = ''; }
      });
      var gr = V.gruplar.filter(function (x) { return x.kod === grup; })[0];
      document.getElementById('grup-alt').textContent = gr ? gr.alt : GRUP_ALT;
    } else if (eylem === 'mesele') {
      var t = TEMA[d.dataset.t];
      her('#mesele-cipler .cip', function (c) { c.setAttribute('aria-pressed', c.dataset.t === t.kod); });
      document.getElementById('mesele-govde').innerHTML = meseleHtml(t);
    } else if (eylem === 'rastgele') {
      git(yol(rastgele(M[d.dataset.m])));
    } else if (eylem === 'yeni-tur') {
      turKur(M[d.dataset.m]); git(yTur(M[d.dataset.m], 1));
    } else if (eylem === 'tepki' && s) {
      tepkiVer(d.dataset.t);
    } else if (eylem === 'yildiz' && s) {
      k = kayit(s.id);
      var oldu = yaz(s.id, { y: k.y ? 0 : 1 });
      d.setAttribute('aria-pressed', !k.y);
      d.textContent = k.y ? '☆ Yıldızla' : '★ Yıldızlı';
      if (oldu) bildir(k.y ? 'Yıldız kaldırıldı.' : 'Yıldızlandı; Defterim’de bulursun.');
    } else if (eylem === 'paylas' && s) {
      // Bağlantı, önizlemesinde sorunun kartıyla açılır; metni ayrıca eklemeye gerek yok.
      navigator.share({ title: s.m.ad + ' · № ' + s.no, text: s.metin, url: location.origin + yol(s) }).catch(function () {});
    } else if (eylem === 'kart' && s) {
      kartIndir(s);
    } else if (eylem === 'baglanti' && s) {
      kopyala(location.origin + yol(s), 'Bağlantı kopyalandı.');
    } else if (eylem === 'metin' && s) {
      kopyala(s.metin + '\n\n— ' + s.m.ad + ', № ' + s.no + '\n' + location.origin + yol(s), 'Metin kopyalandı.');
    } else if (eylem === 'daha') {
      var liste = document.querySelector('.ara-liste'), r = araBul(document.getElementById('ara').value), var_n = liste.children.length;
      liste.insertAdjacentHTML('beforeend', aramaSatirlari(r, var_n, var_n + ARA_SINIR));
      var kalan = r.bulunan.length - liste.children.length;
      if (liste.children[var_n]) liste.children[var_n].firstChild.focus({ preventScroll: true });
      if (kalan > 0) d.textContent = 'Daha fazla göster · ' + kalan + ' soru'; else d.remove();
    } else if (eylem === 'defter-filtre') {
      yerinde(yDefter(d.dataset.f)); ciz();
    } else if (eylem === 'defter-indir') {
      indir(new Blob([defterMetni()], { type: 'text/plain;charset=utf-8' }), 'biz-de-soruyoruz-defterim.txt');
    } else if (eylem === 'yedek-indir') {
      indir(new Blob([JSON.stringify({ tur: ANAHTAR, tarih: new Date().toISOString(), defter: Object.assign({}, emekli, defter) })], { type: 'application/json' }), 'biz-de-soruyoruz-yedek.json');
      bildir('Yedek dosyası hazır.');
    } else if (eylem === 'yenile') {
      location.reload();
    } else if (eylem === 'defter-sil') {
      if (confirm('Defterdeki ' + (Object.keys(defter).length + Object.keys(emekli).length) + ' kayıt (işaretler ve yazdığın cevaplar) silinecek. Bu geri alınamaz. Silinsin mi?')) {
        defter = {}; emekli = {};
        try { localStorage.removeItem(ANAHTAR); localStorage.removeItem(ESKI_ANAHTAR); } catch (x) {}
        ciz(); bildir('Defter sıfırlandı.');
      }
    }
  });
  function temaRengi() {
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = kok.dataset.tema === 'acik' ? '#f1f2f7' : '#090a0f';
  }
  function canlandir(el, sinif) { if (!el) return; el.classList.remove(sinif); void el.offsetWidth; el.classList.add(sinif); }
  function tepkiVer(t) {
    var s = simdi.s, k = kayit(s.id), yeni = k.t === t ? '' : t;
    var tamam = yaz(s.id, { t: yeni });
    her('.tepki', function (b) { b.setAttribute('aria-pressed', b.dataset.t === yeni); });
    if (yeni) {
      canlandir(document.querySelector('.tepki[data-t="' + yeni + '"]'), 'pat');
      canlandir(document.querySelector('.gezinme .dolu'), 'nabiz');
    }
    if (yeni === 'cevap' || yeni === 'itiraz') document.getElementById('not').focus();
    if (yeni === 'cevap') { var tk = document.querySelector('.takip'); if (tk) tk.open = true; }
    var ib = document.getElementById('itiraz-bag');
    if (ib) ib.hidden = yeni !== 'itiraz';
    if (tamam) bildir(yeni ? TEPKI_AD[yeni].im + ' ' + TEPKI_AD[yeni].ad : 'İşaret kaldırıldı.');
  }

  var notZaman, araZaman, bekleyenNot = null;
  function notuHemenYaz() { // bekleyen cevabı zamanlayıcıyı beklemeden kaydet
    if (!bekleyenNot) return;
    var b = bekleyenNot;
    bekleyenNot = null;
    clearTimeout(notZaman);
    var tamam = yaz(b.id, { n: b.n.trim() ? b.n : '' }), d = document.getElementById('not-durum');
    if (d && simdi && simdi.s.id === b.id) d.textContent = tamam ? 'kaydedildi' : 'kaydedilemedi';
  }
  document.addEventListener('focusout', function (e) { if (e.target.matches && e.target.matches('[data-not]')) notuHemenYaz(); });
  document.addEventListener('input', function (e) {
    if (e.target.matches('[data-not]') && simdi) {
      bekleyenNot = { id: simdi.s.id, n: e.target.value };
      document.getElementById('not-durum').textContent = 'yazılıyor…';
      clearTimeout(notZaman);
      notZaman = setTimeout(notuHemenYaz, 350);
    } else if (e.target.id === 'palet-ara') {
      paletCiz(e.target.value);
    } else if (e.target.id === 'ara') {
      var q = e.target.value;
      clearTimeout(araZaman);
      araZaman = setTimeout(function () {
        var kutu = document.getElementById('ara-sonuc');
        if (!kutu) return;
        yerinde(yAra(q.trim()));
        kutu.innerHTML = aramaSonuc(q, ARA_SINIR);
      }, 140);
    }
  });

  // deste: süre dolunca sıradaki soru (süre çubuğu durunca sayaç da durur)
  document.addEventListener('animationend', function (e) {
    if (e.target.id === 'deste-sure' && !document.hidden) desteIleri(1);
  });
  // deste: kartı tut, yana at
  var suruk = null;
  document.addEventListener('pointerdown', function (e) {
    var k = e.target.closest && e.target.closest('#deste-on');
    if (!k || (e.pointerType === 'mouse' && e.button !== 0) || (deste && deste.mesgul)) return;
    suruk = { k: k, x: e.clientX, y: e.clientY, dx: 0, oynadi: false };
  });
  document.addEventListener('pointermove', function (e) {
    if (!suruk) return;
    suruk.dx = e.clientX - suruk.x;
    if (!suruk.oynadi) {
      if (Math.abs(suruk.dx) < 8 || Math.abs(suruk.dx) < Math.abs(e.clientY - suruk.y)) return;
      suruk.oynadi = true;
      suruk.k.classList.remove('gir');
      suruk.k.classList.add('surukle');
    }
    suruk.k.style.transform = 'translateX(' + suruk.dx + 'px) rotate(' + (suruk.dx / 24) + 'deg)';
  });
  function surukBitir() {
    if (!suruk) return;
    var b = suruk;
    suruk = null;
    if (!b.oynadi) return;
    surukTik = Date.now();
    b.k.classList.remove('surukle');
    if (Math.abs(b.dx) > 90) desteIleri(b.dx < 0 ? 1 : -1); else b.k.style.transform = '';
  }
  document.addEventListener('pointerup', surukBitir);
  document.addEventListener('pointercancel', surukBitir);

  // dokunmatik: haritada ilk dokunuş önizler, aynı numaraya ikinci dokunuş açar
  var sonHucre = null;
  document.addEventListener('click', function (e) {
    if (FARE) return;
    var h = e.target.closest && e.target.closest('.hucre'), kutu = document.getElementById('onizleme');
    if (!h || !kutu || h === sonHucre || e.detail === 0) return; // klavye ve ekran okuyucu doğrudan açar
    e.preventDefault(); e.stopPropagation();
    if (sonHucre) sonHucre.classList.remove('secili');
    sonHucre = h;
    h.classList.add('secili');
    onizle(e);
    var ort = h.getBoundingClientRect().bottom - kutu.getBoundingClientRect().top; // seçilen kare önizlemenin altında kalmasın
    if (ort > -8 && kutu.getBoundingClientRect().bottom > h.getBoundingClientRect().top) window.scrollBy({ top: ort + 16, behavior: 'smooth' });
  }, true);

  // harita önizlemesi
  function onizle(e) {
    var h = e.target.closest && e.target.closest('.hucre');
    var kutu = document.getElementById('onizleme');
    if (!h || !kutu) return;
    var s = sayfaM && sayfaM.noDizin[h.dataset.no];
    if (s) { kutu.innerHTML = onizleme(s); kutu.classList.add('dolu'); }
  }
  document.addEventListener('mouseover', onizle);
  document.addEventListener('focusin', onizle);

  // klavye
  document.addEventListener('keydown', function (e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (!document.getElementById('palet').hidden) {
      if (e.key === 'Escape') { e.preventDefault(); paletKapat(); }
      else if (e.key === 'ArrowDown') { e.preventDefault(); paletSec(1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); paletSec(-1); }
      else if (e.key === 'Enter' && e.target.id === 'palet-ara') {
        var secili = document.querySelector('#palet-sonuc .p-satir[aria-selected="true"]');
        var q = e.target.value.trim();
        if (secili) git(secili.getAttribute('href')); else if (q) git(yAra(q));
      }
      return;
    }
    var yazi = /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName);
    if (e.key === 'Escape' && yazi) { e.target.blur(); return; }
    if (yazi || kisayolKapali) return;
    if (e.key === '/') { e.preventDefault(); paletAc(); return; }
    if (deste && !simdi && (e.key === 'ArrowRight' || e.key === 'ArrowLeft') && !e.target.closest('button,a')) { desteIleri(e.key === 'ArrowRight' ? 1 : -1); return; }
    if (!simdi) return;
    if (e.key === 'ArrowRight' && simdi.sonraki) git(simdi.sonraki);
    else if (e.key === 'ArrowLeft' && simdi.onceki) git(simdi.onceki);
    else if (/^[1-4]$/.test(e.key)) { e.preventDefault(); tepkiVer(TEPKI[e.key - 1].kod); }
    else if (e.key === 'r' || e.key === 'R') git(yol(rastgele(simdi.s.m)));
    else if (e.key === 't' || e.key === 'T') { var tk = document.querySelector('.takip'); if (tk) tk.open = !tk.open; }
  });

  // dokunmatik: soru kartı parmağı izler, yana atınca sıradaki soruya geçer
  var dokun = null;
  document.addEventListener('touchstart', function (e) {
    var kart = e.target.closest && e.target.closest('.soru-kart');
    if (!simdi || !kart || e.touches.length > 1 || e.target.closest('textarea,button,a,summary,input')) { dokun = null; return; }
    dokun = { k: kart, x: e.touches[0].clientX, y: e.touches[0].clientY, yatay: null };
  }, { passive: true });
  document.addEventListener('touchmove', function (e) {
    if (!dokun || !simdi) return;
    var dx = e.touches[0].clientX - dokun.x, dy = e.touches[0].clientY - dokun.y;
    if (dokun.yatay === null) {
      if (Math.abs(dx) < 10 && Math.abs(dy) < 10) return;
      dokun.yatay = Math.abs(dx) > Math.abs(dy) * 1.2;
      if (dokun.yatay) dokun.k.classList.remove('gir', 'gir-sag', 'gir-sol');
    }
    if (!dokun.yatay) return;
    var f = (dx < 0 ? simdi.sonraki : simdi.onceki) ? 1 : .22; // gidecek yer yoksa kart direnir
    dokun.k.style.transition = 'none';
    dokun.k.style.transform = 'translateX(' + dx * f + 'px) rotate(' + dx * f / 44 + 'deg)';
  }, { passive: true });
  function dokunBitir(e) {
    if (!dokun) return;
    var d = dokun;
    dokun = null;
    if (!d.yatay || !simdi) return;
    var dx = e.changedTouches && e.changedTouches[0] ? e.changedTouches[0].clientX - d.x : 0;
    var hedef = dx < -70 ? simdi.sonraki : dx > 70 ? simdi.onceki : null;
    d.k.style.transition = '';
    if (hedef) {
      d.k.style.transform = '';
      d.k.classList.add(dx < 0 ? 'cik-sol' : 'cik-sag');
      setTimeout(function () { git(hedef); }, 170);
    } else {
      d.k.style.transition = 'transform .35s cubic-bezier(.2,.8,.2,1)';
      d.k.style.transform = '';
    }
  }
  document.addEventListener('touchend', dokunBitir, { passive: true });
  document.addEventListener('touchcancel', dokunBitir, { passive: true });

  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  if (!history.state || !history.state.k) history.replaceState({ k: yeniK() }, '', location.href);
  simdikiK = history.state.k;
  var kalkti = eskiAdres();
  temaRengi();
  yonlen(true);
  if (kalkti) bildir('Bu soru yayından kaldırıldı.');
})();
