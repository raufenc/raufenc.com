/* Biz de Soruyoruz — uygulama */
(function () {
  'use strict';

  var V = window.BDS;
  var govde = document.getElementById('govde');
  var kok = document.documentElement;
  if (!V) { govde.innerHTML = '<p style="padding:3rem">Soru verisi yüklenemedi (veri.js).</p>'; return; }

  // ---------- yardımcılar ----------
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function kucuk(s) { return String(s).toLocaleLowerCase('tr'); }
  function kirp(s, n) {
    s = String(s).trim();
    if (s.length <= n) return s;
    var k = s.slice(0, n);
    var b = k.lastIndexOf(' ');
    return (b > n * 0.6 ? k.slice(0, b) : k).replace(/[\s,;:.]+$/, '') + '…';
  }
  function karistir(d) {
    var a = d.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function iki(n) { return n < 10 ? '0' + n : '' + n; }
  // Arama için sadeleştirme: küçük harf, şapkasız (â→a), kesmesiz (Kur’ân → kuran).
  // dizin[i], sade metnin i. harfinin asıl metindeki yerini verir (vurgulamak için).
  function sade(metin) {
    var out = '', dizin = [];
    for (var i = 0; i < metin.length; i++) {
      var c = kucuk(metin[i]);
      if (c.length !== 1 || c === '’' || c === '\'' || c === '‘') continue;
      c = { 'â': 'a', 'î': 'i', 'û': 'u', 'ā': 'a', 'ī': 'i', 'ū': 'u', 'ś': 's', 'ṣ': 's', 'ṇ': 'n', 'ṭ': 't', 'ḍ': 'd', 'ñ': 'n', 'ṛ': 'r', 'ṁ': 'm', 'ḥ': 'h' }[c] || c;
      out += /[a-z0-9çğıöşü]/.test(c) ? c : ' ';
      dizin.push(i);
    }
    return { s: out, dizin: dizin };
  }
  function guvenliBag(u) { return /^https?:\/\//i.test(u) ? u : ''; }

  // ---------- veri dizini ----------
  var M = {};
  var TUM = [];
  var TEMA = {};
  V.temalar.forEach(function (t) { TEMA[t.kod] = t; });
  V.muhataplar.forEach(function (m, mi) {
    M[m.kod] = m;
    m.sira = mi + 1;
    m.sorular = [];
    m.kaynakDizin = {};
    (m.kaynakca || []).forEach(function (k) { if (k.kod) m.kaynakDizin[k.kod] = k; });
    (m.bolumler || []).forEach(function (b, bi) {
      b.sira = bi;
      b.m = m;
      b.sorular.forEach(function (s, si) {
        s.m = m; s.b = b; s.bsira = si;
        s.id = m.kod + '-' + s.no;
        s.i = m.sorular.length;
        s.ara = ' ' + sade(s.metin + ' ' + (s.takip || '')).s;
        m.sorular.push(s);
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
    { kod: 'dusun', ad: 'Düşündürdü', im: '✦' },
    { kod: 'cevap', ad: 'Cevabım var', im: '✎' },
    { kod: 'emin', ad: 'Emin değilim', im: '?' },
    { kod: 'itiraz', ad: 'Soruya itirazım var', im: '≠' }
  ];
  var TEPKI_AD = {};
  TEPKI.forEach(function (t) { TEPKI_AD[t.kod] = t; });

  // ---------- defter (yerel kayıt) ----------
  var ANAHTAR = 'bds.defter.v2';
  var defter = {};
  try { defter = JSON.parse(localStorage.getItem(ANAHTAR) || '{}') || {}; } catch (e) { defter = {}; }
  Object.keys(defter).forEach(function (id) { // artık var olmayan soruların kaydını gösterme
    var p = id.split('-');
    if (!M[p[0]] || !M[p[0]].sorular[p[1] - 1]) delete defter[id];
  });
  function kayit(id) { return defter[id] || {}; }
  function yaz(id, degisim) {
    var k = Object.assign({}, defter[id], degisim, { z: Date.now() });
    if (!k.t) delete k.t;
    if (!k.n) delete k.n;
    if (!k.y) delete k.y;
    if (!k.t && !k.n && !k.y) delete defter[id]; else defter[id] = k;
    try { localStorage.setItem(ANAHTAR, JSON.stringify(defter)); } catch (e) { bildir('Bu tarayıcıda kayıt kapalı; işaretler saklanamıyor.'); }
    rozetGuncelle();
  }
  function islenen(liste) { return liste.filter(function (s) { return defter[s.id]; }).length; }
  function rozetGuncelle() {
    var n = Object.keys(defter).length;
    var r = document.getElementById('defter-sayi');
    r.hidden = !n;
    r.textContent = n;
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
  function yol(s) { return '#/s/' + s.m.kod + '/' + s.no; }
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
      '<span class="sm">' + (vurgu ? vurgu(s.metin) : esc(s.metin)) + '</span>' +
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
  function kapi(m) {
    if (!m.adet) {
      return '<div class="kapi bekliyor" style="--v:' + m.renk + '"><div class="kapi-ust"><span class="kapi-no">' + iki(m.sira) +
        '</span><span class="kapi-oran">hazırlanıyor</span></div><h3>' + esc(m.ad) + '</h3><p>' + esc(m.tanim) + '</p></div>';
    }
    var n = islenen(m.sorular);
    var serit = m.bolumler.map(function (b) {
      return '<i style="--d:' + Math.round(islenen(b.sorular) / b.sorular.length * 100) + '%"></i>';
    }).join('');
    return '<a class="kapi" href="#/m/' + m.kod + '" style="--v:' + m.renk + '">' +
      '<div class="kapi-ust"><span class="kapi-no">' + iki(m.sira) + '</span><span class="kapi-oran">' +
      (n ? n + ' / ' + m.adet + ' işaretli' : m.bolumler.length + ' bölüm') + '</span></div>' +
      '<h3>' + esc(m.ad) + '</h3><p>' + esc(m.tanim) + '</p>' +
      '<div class="kapi-alt"><b>' + m.adet + '</b> <span>soru' + (m.kaynakca ? ' · ' + m.kaynakca.length + ' kaynak' : '') +
      '</span><div class="serit" aria-hidden="true">' + serit + '</div></div></a>';
  }
  function temaKart(t) {
    var ms = temaMuhataplari(t.kod);
    if (ms.length < 2) return '';
    var n = ms.reduce(function (a, m) { return a + temaBolumleri(m, t.kod).reduce(function (x, b) { return x + b.sorular.length; }, 0); }, 0);
    return '<a class="tema-kart" href="#/tema/' + t.kod + '"><b>' + esc(t.ad) + '</b><span>' + esc(t.soru) + '</span>' +
      '<span class="kucuk-not">' + n + ' soru · ' + ms.map(function (m) { return esc(m.kisa); }).join(', ') + '</span><small aria-hidden="true">' +
      ms.map(function (m) { return '<i style="background:' + m.renk + '"></i>'; }).join('') + '</small></a>';
  }
  function anaSayfa() {
    var g = gununSorusu();
    var gruplar = V.gruplar.map(function (gr) {
      var ms = V.muhataplar.filter(function (m) { return m.grup === gr.kod; });
      if (!ms.length) return '';
      return '<div class="grup-baslik"><h3>' + esc(gr.ad) + '</h3><p>' + esc(gr.alt) + '</p></div><div class="kapilar">' + ms.map(kapi).join('') + '</div>';
    }).join('');
    return '<section class="kahraman" style="--v:' + g.m.renk + '"><div class="kahraman-isaret" aria-hidden="true">?</div>' +
      '<div class="ic kahraman-ic"><div class="belir">' +
      '<p class="ustyazi">' + ADET + ' soru · ' + DOLU.length + ' muhatap · ' + KAYNAK_SAYISI + ' kaynak</p>' +
      '<h1>Bize soruluyor.<br><em>Biz de soruyoruz.</em></h1>' +
      '<p class="giris">İnanan insana yıllardır soru soruluyor. Soru sormak tek taraflı bir hak değil. Burada her görüşe, kendi iddiası üzerinden, kaynağını göstererek soruyoruz. Oku, tart, cevabını yaz.</p>' +
      '<div class="eylemler"><button class="dugme dolu" type="button" data-eylem="rastgele">Bir soruyla başla →</button>' +
      '<button class="dugme" type="button" data-eylem="kaydir" data-hedef="muhataplar">Muhatabını seç</button></div></div>' +
      '<a class="gunun belir" href="' + yol(g) + '"><span class="ustyazi">Günün sorusu · ' + esc(g.m.ad) + '</span>' +
      '<h2>' + esc(kirp(g.metin, 210)) + '</h2><span class="git">Soruyu aç →</span></a>' +
      '</div></section>' +
      '<div class="ic"><div class="sayilar">' +
      '<div><b>' + ADET + '</b><span>soru</span></div>' +
      '<div><b>' + DOLU.length + '</b><span>muhatap</span></div>' +
      '<div><b>' + BOLUM_SAYISI + '</b><span>bölüm</span></div>' +
      '<div><b>' + KAYNAK_SAYISI + '</b><span>kaynak</span></div></div>' +
      '<div class="bolum-baslik" id="muhataplar"><h2>Kime soruyoruz?</h2><p>Her kapı bir görüşe açılır. İçeride sorular bölümlere ayrılmış, numaralanmış ve haritalanmıştır.</p></div>' +
      gruplar +
      '<div class="bolum-baslik"><h2>Aynı mesele, ayrı muhatap</h2><p>Aynı konu farklı görüşlere nasıl soruluyor? Yan yana gör.</p></div>' +
      '<div class="tema-serit">' + V.temalar.map(temaKart).join('') + '</div>' +
      '<div class="bolum-baslik"><h2>Nasıl işler?</h2></div>' +
      '<div class="adimlar"><div class="adim"><h3>Oku</h3><p>Bir muhatap seç ya da yedi soruluk tura çık. Her soru tek başına, sakin bir sayfada açılır; kaynağı altındadır.</p></div>' +
      '<div class="adim"><h3>Tart</h3><p>Soru seni düşündürdü mü, cevabın hazır mı, yoksa soruya itirazın mı var? İşaretle; harita senin izinle dolsun.</p></div>' +
      '<div class="adim"><h3>Yaz</h3><p>Cevabını soru sayfasına yaz, takip sorusunu aç. Hepsi Defterim’de toplanır; istersen dosya olarak indirirsin.</p></div></div>' +
      '</div>';
  }

  // ---------- muhatap sayfası ----------
  function ust(m, ic, ekmek) {
    return '<section class="sayfa-ust"><div class="ic belir"><nav class="ekmek" aria-label="Konum"><a href="#/">Muhataplar</a><span>›</span>' +
      (ekmek || '<span>' + esc(m.kisa) + '</span>') + '</nav>' +
      '<h1>' + esc(m.ad) + '</h1>' + ic + '</div></section>';
  }
  function hucre(s, sonuk) {
    var k = kayit(s.id);
    return '<a class="hucre' + (k.n ? ' not-var' : '') + (sonuk ? ' sonuk' : '') + '" href="' + yol(s) + '" data-no="' + s.no + '"' +
      (k.t ? ' data-t="' + k.t + '" data-isaret="' + TEPKI_AD[k.t].im + '"' : '') +
      ' aria-label="Soru ' + s.no + '">' + s.no + '</a>';
  }
  function onizleme(s) {
    if (!s) {
      return '<p class="ustyazi">Önizleme</p><h3>Haritada bir numaraya gel</h3><p>Her satır bir bölüm, her kare bir soru. İşaretlediğin sorular renkle dolar.</p>';
    }
    return '<p class="ustyazi">№ ' + s.no + ' · ' + esc(s.b.ad) + '</p><p class="on-metin">' + esc(kirp(s.metin, 260)) + '</p>' +
      (durumYazi(s) ? '<p class="ustyazi" style="margin-top:12px">' + esc(durumYazi(s)) + '</p>' : '');
  }
  function muhatapSayfasi(m, bolumKod) {
    if (!m.adet) {
      return ust(m, '<p class="giris">' + esc(m.tanim) + '</p>') +
        '<div class="ic"><div class="bos"><b>Bu kapı henüz açılmadı.</b>Sorular hazırlanıyor.</div></div>';
    }
    var secili = bolumKod ? m.bolumler.filter(function (b) { return b.kod === bolumKod; })[0] : null;
    var harita = m.bolumler.map(function (b) {
      var sonuk = secili && secili !== b;
      return '<a class="h-ad' + (secili === b ? ' secili' : '') + '" href="#/m/' + m.kod + (secili === b ? '' : '/' + b.kod) + '">' + esc(b.ad) + '</a>' +
        '<div class="h-hucreler">' + b.sorular.map(function (s) { return hucre(s, sonuk); }).join('') + '</div>';
    }).join('');
    var cipler = '<a class="cip' + (secili ? '' : ' secili') + '" href="#/m/' + m.kod + '">Tümü · ' + m.adet + '</a>' +
      m.bolumler.map(function (b) {
        return '<a class="cip' + (secili === b ? ' secili' : '') + '" href="#/m/' + m.kod + '/' + b.kod + '">' + esc(b.ad) + ' · ' + b.sorular.length + '</a>';
      }).join('');
    var liste = (secili ? [secili] : m.bolumler).map(function (b) {
      var isl = islenen(b.sorular);
      return '<section class="bolum" id="b-' + b.kod + '"><div class="bolum-kunye"><p class="ustyazi">Bölüm ' + iki(b.sira + 1) + '</p>' +
        '<h3>' + esc(b.ad) + '</h3>' + (b.tam_ad && b.tam_ad !== b.ad ? '<p>' + esc(b.tam_ad) + '</p>' : '') +
        '<p>' + b.sorular.length + ' soru' + (isl ? ' · ' + isl + ' işaretli' : '') + '</p>' +
        '<div class="ilerleme"><i style="width:' + Math.round(isl / b.sorular.length * 100) + '%"></i></div>' +
        (b.tema && temaMuhataplari(b.tema).length > 1 ? '<p style="margin-top:14px"><a class="cip" href="#/tema/' + b.tema + '">Diğer muhataplarda gör →</a></p>' : '') +
        '</div><ul class="liste">' + b.sorular.map(function (s) { return satir(s); }).join('') + '</ul></section>';
    }).join('');
    var hesaplar = m.hesaplar ? '<span class="hesaplar">' + Object.keys(m.hesaplar).map(function (k) {
      return '<a href="' + esc(guvenliBag(m.hesaplar[k])) + '" target="_blank" rel="noopener noreferrer">' + esc(k) + ' ↗</a>';
    }).join('') + '</span>' : '';
    var isl = islenen(m.sorular);
    return ust(m, '<p class="giris">' + esc(m.tanim) + '</p>' +
      '<div class="eylemler"><a class="dugme dolu" href="#/tur/' + m.kod + '">7 soruluk tura çık →</a>' +
      '<button class="dugme" type="button" data-eylem="rastgele" data-m="' + m.kod + '">Rastgele soru</button>' +
      (m.kaynakca ? '<a class="dugme" href="#/kaynakca/' + m.kod + '">Kaynakça · ' + m.kaynakca.length + '</a>' : '') + hesaplar + '</div>') +
      '<div class="ic">' +
      '<div class="bolum-baslik" style="margin-top:38px"><h2>Soru haritası</h2><p>' + m.adet + ' sorunun tamamı. Üzerine gel, önizle; tıkla, aç.' +
      (isl ? ' Şimdiye kadar ' + isl + ' soruyu işaretledin.' : '') + '</p></div>' +
      '<div class="cipler">' + cipler + '</div>' +
      '<div class="harita-sar"><div><div class="harita">' + harita + '</div>' +
      '<div class="lejant">' + TEPKI.map(function (t) { return '<span data-isaret="' + t.im + '">' + t.ad + '</span>'; }).join('') + '</div></div>' +
      '<aside class="onizleme" id="onizleme" aria-live="polite">' + onizleme(null) + '</aside></div>' +
      '<div class="bolum-baslik"><h2>' + (secili ? esc(secili.ad) : 'Bölüm bölüm') + '</h2></div>' + liste + '</div>';
  }

  // ---------- kaynakça ----------
  function kunyeHtml(k, sayim) {
    var bag = guvenliBag(k.baglanti || '');
    return '<li>' + (k.kod ? '<span class="k-kod">' + esc(k.kod) + '</span>' : '<span class="k-kod bos-kod">·</span>') +
      '<span>' + esc(k.kunye) + (k.not ? '<small>' + esc(k.not) + '</small>' : '') +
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
      '<a href="#/m/' + m.kod + '">' + esc(m.kisa) + '</a><span>›</span><span>Kaynakça</span>') +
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
      (m.kaynakca ? ' · <a href="#/kaynakca/' + m.kod + '">künyeler</a>' : '') + '</p>';
  }
  function soruSayfasi(s, tur) {
    var m = s.m;
    var k = kayit(s.id);
    var onceki = m.sorular[s.i - 1];
    var sonraki = m.sorular[s.i + 1];
    simdi = { s: s, tur: tur, onceki: onceki ? yol(onceki) : null, sonraki: sonraki ? yol(sonraki) : null };
    var ustSerit, gezinme, yan = '';

    if (tur) {
      var i = tur.i, L = tur.liste;
      simdi.onceki = i > 0 ? '#/tur/' + m.kod + '/' + i : null;
      simdi.sonraki = '#/tur/' + m.kod + '/' + (i + 1 < L.length ? i + 2 : 'son');
      ustSerit = '<div class="soru-ust"><nav class="ekmek" aria-label="Konum"><a href="#/">Muhataplar</a><span>›</span><a href="#/m/' + m.kod + '">' + esc(m.kisa) + '</a><span>›</span><span>Tur</span></nav>' +
        '<span class="sayac">Tur · ' + (i + 1) + ' / ' + L.length + '</span></div>' +
        '<div class="tur-adimlar" aria-hidden="true">' + L.map(function (_, j) { return '<i class="' + (j < i ? 'gecti' : j === i ? 'simdi' : '') + '"></i>'; }).join('') + '</div>';
      gezinme = (simdi.onceki ? '<a class="dugme sade" href="' + simdi.onceki + '">← Geri</a>' : '<span></span>') +
        '<a class="dugme dolu" href="' + simdi.sonraki + '">' + (i + 1 < L.length ? 'Sonraki soru →' : 'Turu bitir →') + '</a>';
      yan = '<div class="kutu"><h3>Bu tur</h3><ul class="yan-liste">' + L.map(function (no, j) {
        var x = m.sorular[no - 1];
        return '<li><a href="#/tur/' + m.kod + '/' + (j + 1) + '"' + (j === i ? ' aria-current="true"' : '') + '><span class="no">' + (j + 1) + '</span><span>' + esc(x.b.ad) + '</span></a></li>';
      }).join('') + '</ul></div><div class="kutu"><p class="soluk" style="font-size:14.5px">Tur, yedi ayrı bölümden birer soru seçer. İşaretle ya da geç; sonunda özetini görürsün.</p></div>';
    } else {
      ustSerit = '<div class="soru-ust"><nav class="ekmek" aria-label="Konum"><a href="#/">Muhataplar</a><span>›</span><a href="#/m/' + m.kod + '">' + esc(m.kisa) + '</a>' +
        '<span>›</span><a href="#/m/' + m.kod + '/' + s.b.kod + '">' + esc(s.b.ad) + '</a></nav>' +
        '<span class="sayac">' + s.no + ' / ' + m.adet + '</span></div>' +
        '<div class="cubuk" aria-hidden="true"><i style="width:' + (s.no / m.adet * 100) + '%"></i></div>';
      gezinme = (onceki ? '<a class="dugme sade" href="' + yol(onceki) + '" rel="prev">← Önceki</a>' : '<span></span>') +
        '<span class="orta"><button class="dugme sade" type="button" data-eylem="rastgele" data-m="' + m.kod + '">Rastgele</button></span>' +
        (sonraki ? '<a class="dugme dolu" href="' + yol(sonraki) + '" rel="next">Sonraki →</a>' : '<a class="dugme dolu" href="#/m/' + m.kod + '">Haritaya dön</a>');
      if (s.b.tema) {
        var komsular = temaMuhataplari(s.b.tema).filter(function (x) { return x !== m; }).map(function (x) {
          var b = temaBolumleri(x, s.b.tema)[0];
          var es = b.sorular[Math.min(s.bsira, b.sorular.length - 1)];
          return '<a class="komsu" href="' + yol(es) + '" style="--v:' + x.renk + '"><small>' + esc(x.kisa) + ' · ' + esc(b.ad) + '</small><b>' + esc(kirp(es.metin, 110)) + '</b></a>';
        }).join('');
        if (komsular) yan += '<div class="kutu"><h3>Aynı mesele, başka muhatap</h3>' + komsular +
          '<p style="margin-top:12px"><a class="cip" href="#/tema/' + s.b.tema + '">' + esc(TEMA[s.b.tema].ad) + ' · yan yana gör →</a></p></div>';
      }
      yan += '<div class="kutu"><h3>' + esc(s.b.ad) + '</h3><ul class="yan-liste">' + s.b.sorular.map(function (x) {
        return '<li><a href="' + yol(x) + '"' + (x === s ? ' aria-current="true"' : '') + '><span class="no">' + x.no + '</span><span>' + esc(kirp(x.metin, 62)) + '</span></a></li>';
      }).join('') + '</ul></div>';
    }

    var tepkiler = TEPKI.map(function (t, j) {
      return '<button class="tepki" type="button" data-eylem="tepki" data-t="' + t.kod + '" aria-pressed="' + (k.t === t.kod) + '">' +
        '<span class="im" aria-hidden="true">' + t.im + '</span><span>' + t.ad + '</span><kbd>' + (j + 1) + '</kbd></button>';
    }).join('');
    var boy = s.metin.length <= 115 ? 'b' : s.metin.length <= 210 ? 'o' : 'k';

    return '<div class="ic soru-sayfa">' + ustSerit + '<div class="soru-izgara"><div>' +
      '<article class="soru-kart belir" id="soru-kart">' +
      '<span class="buyuk-no" aria-hidden="true">' + s.no + '</span>' +
      '<p class="ustyazi">' + esc(m.ad) + ' · ' + esc(s.b.ad) + '</p>' +
      '<h1 class="soru-baslik ' + boy + '">' + esc(s.metin) + '</h1>' +
      (s.hedef ? '<p class="hedef"><b>Kime:</b> ' + esc(s.hedef) + '</p>' : '') +
      (s.takip ? '<details class="acilir takip"><summary><span>Takip sorusu</span><em>cevabın hazırsa aç</em></summary><p>' + esc(s.takip) + '</p></details>' : '') +
      kaynakBlok(s) +
      '<p class="tepki-baslik" id="tepki-baslik">Bu soru sende ne bıraktı?</p>' +
      '<div class="tepkiler" role="group" aria-labelledby="tepki-baslik">' + tepkiler + '</div>' +
      '<div class="not-alan"><label for="not">Cevabın ne olurdu?<span id="not-durum">' + (k.n ? 'kaydedildi' : 'yazdıkça kaydedilir') + '</span></label>' +
      '<textarea id="not" data-not placeholder="Buraya yaz. Yalnızca bu cihazda, defterinde saklanır.">' + esc(k.n || '') + '</textarea></div>' +
      '<div class="soru-eylem">' +
      '<button class="dugme sade kucuk yildiz" type="button" data-eylem="yildiz" aria-pressed="' + !!k.y + '">★ Kaydet</button>' +
      '<button class="dugme sade kucuk" type="button" data-eylem="kart">Paylaşım kartı indir</button>' +
      '<button class="dugme sade kucuk" type="button" data-eylem="baglanti">Bağlantıyı kopyala</button>' +
      '<button class="dugme sade kucuk" type="button" data-eylem="metin">Metni kopyala</button></div>' +
      '</article><div class="gezinme">' + gezinme + '</div></div>' +
      '<aside class="yan" style="--v:' + m.renk + '">' + yan + '</aside></div></div>';
  }

  // ---------- tur ----------
  function turOku(m) {
    try {
      var l = JSON.parse(sessionStorage.getItem('bds.tur.' + m.kod) || 'null');
      if (Array.isArray(l) && l.length && l.every(function (no) { return m.sorular[no - 1]; })) return l;
    } catch (e) {}
    return null;
  }
  function turKur(m) {
    var secilen = karistir(m.bolumler).slice(0, 7).sort(function (a, b) { return a.sira - b.sira; });
    var l = secilen.map(function (b) {
      var yeni = b.sorular.filter(function (s) { return !defter[s.id]; });
      var h = yeni.length ? yeni : b.sorular;
      return h[Math.floor(Math.random() * h.length)].no;
    });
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
    var ss = L.map(function (no) { return m.sorular[no - 1]; });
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
    return '<div class="ic"><div class="ozet-kart belir"><p class="ustyazi">' + esc(m.ad) + ' · Tur bitti</p>' +
      '<h1>' + L.length + ' sorudan ' + isl + '’' + ekDat(isl) + ' işaret koydun.</h1><p class="soluk" style="font-size:18px">' + cumle + (notlu ? ' ' + notlu + ' soruya cevap yazdın.' : '') + '</p>' +
      '<div class="ozet-sayilar">' + TEPKI.map(function (t) { return '<div><b>' + (say[t.kod] || 0) + '</b><span>' + t.ad + '</span></div>'; }).join('') + '</div>' +
      '<ul class="liste">' + ss.map(function (s) { return satir(s); }).join('') + '</ul>' +
      '<div class="soru-eylem" style="margin-top:24px"><button class="dugme dolu" type="button" data-eylem="yeni-tur" data-m="' + m.kod + '">Yeni tur →</button>' +
      '<a class="dugme" href="#/m/' + m.kod + '">Soru haritası</a><a class="dugme" href="#/defter">Defterim</a></div></div></div>';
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
      return '<section class="sutun" style="--v:' + m.renk + '"><div class="sutun-ust"><h3><a href="#/m/' + m.kod + '" style="text-decoration:none">' + esc(m.kisa) + '</a></h3><p>' +
        bs.reduce(function (n, b) { return n + b.sorular.length; }, 0) + ' soru</p></div>' +
        bs.map(function (b) {
          return '<h4><a href="#/m/' + m.kod + '/' + b.kod + '">' + esc(b.ad) + '</a></h4><ul class="liste">' + b.sorular.map(function (s) { return satir(s); }).join('') + '</ul>';
        }).join('') + '</section>';
    }).join('');
    var diger = V.temalar.filter(function (x) { return temaMuhataplari(x.kod).length > 1; })
      .map(function (x) { return '<a class="cip' + (x === t ? ' secili' : '') + '" href="#/tema/' + x.kod + '">' + esc(x.ad) + '</a>'; }).join('');
    return '<section class="sayfa-ust"><div class="ic belir"><nav class="ekmek" aria-label="Konum"><a href="#/tema">Temalar</a><span>›</span><span>' + esc(t.ad) + '</span></nav>' +
      '<h1>' + esc(t.ad) + '</h1><p class="giris">' + esc(t.soru) + '</p><div class="cipler" style="margin-top:22px">' + diger + '</div></div></section>' +
      '<div class="ic"><div class="karsilastir">' + sutunlar + '</div></div>';
  }

  // ---------- arama ----------
  var ARA_SINIR = 60;
  function aramaSonuc(q, sinir) {
    var kelimeler = sade(q).s.split(/\s+/).filter(function (k) { return k.length > 1; });
    if (!kelimeler.length) {
      return '<div class="bos"><b>Bir kelime yaz.</b>Örnek: ahlak, bilinç, mucize, teslis, karma, icmâ, tevessül, imamet</div>';
    }
    // kelime başından eşleşir: "karma" → karma, karmanın; "çıkarmak" değil
    var bulunan = TUM.filter(function (s) { return kelimeler.every(function (k) { return s.ara.indexOf(' ' + k) > -1; }); });
    if (!bulunan.length) return '<div class="bos"><b>Sonuç yok.</b>“' + esc(q) + '” için eşleşen soru bulunamadı.</div>';
    function vurgu(metin) {
      var sd = sade(metin), alt = ' ' + sd.s, isaret = [];
      kelimeler.forEach(function (k) {
        var i = alt.indexOf(' ' + k);
        while (i > -1) {
          isaret.push([sd.dizin[i], sd.dizin[i + k.length - 1] + 1]);
          i = alt.indexOf(' ' + k, i + k.length);
        }
      });
      isaret.sort(function (a, b) { return a[0] - b[0]; });
      var out = '', p = 0;
      isaret.forEach(function (a) {
        if (a[0] < p) return;
        out += esc(metin.slice(p, a[0])) + '<mark>' + esc(metin.slice(a[0], a[1])) + '</mark>';
        p = a[1];
      });
      return out + esc(metin.slice(p));
    }
    var dagilim = DOLU.map(function (m) {
      var n = bulunan.filter(function (s) { return s.m === m; }).length;
      return n ? '<span class="cip" style="--v:' + m.renk + '"><i></i>' + esc(m.kisa) + ' · ' + n + '</span>' : '';
    }).join('');
    return '<p class="sonuc-bilgi">' + bulunan.length + ' soru bulundu.</p><div class="cipler">' + dagilim + '</div>' +
      '<ul class="liste ara-liste" style="margin:16px 0 30px">' + bulunan.slice(0, sinir).map(function (s) {
        return '<li><a class="satir" href="' + yol(s) + '" style="--v:' + s.m.renk + '"><span class="no">' + esc(s.m.kisa) + '<br>' + iki(s.no) + '</span>' +
          '<span class="sm">' + vurgu(s.metin) + '</span><span class="durum">' + esc(durumYazi(s)) + '</span></a></li>';
      }).join('') + '</ul>' +
      (bulunan.length > sinir ? '<p style="margin-bottom:60px"><button class="dugme" type="button" data-eylem="daha">Kalan ' + (bulunan.length - sinir) + ' sonucu göster</button></p>' : '<div style="height:40px"></div>');
  }
  function aramaSayfasi(q) {
    return '<section class="sayfa-ust"><div class="ic belir"><p class="ustyazi">' + ADET + ' soruda ara</p><h1>Ara</h1>' +
      '<div class="ara-kutu"><input id="ara" type="search" autocomplete="off" spellcheck="false" placeholder="Kelime ya da konu yaz…" value="' + esc(q) + '" aria-label="Sorularda ara"></div></div></section>' +
      '<div class="ic" id="ara-sonuc">' + aramaSonuc(q, ARA_SINIR) + '</div>';
  }

  // ---------- defter ----------
  function defterSayfasi(filtre) {
    var hepsi = TUM.filter(function (s) { return defter[s.id]; }).sort(function (a, b) { return (defter[b.id].z || 0) - (defter[a.id].z || 0); });
    var sayac = { hepsi: hepsi.length, not: 0, yildiz: 0 };
    TEPKI.forEach(function (t) { sayac[t.kod] = 0; });
    hepsi.forEach(function (s) { var k = defter[s.id]; if (k.t) sayac[k.t]++; if (k.n) sayac.not++; if (k.y) sayac.yildiz++; });
    var secenek = [['hepsi', 'Tüm işaretler']].concat(TEPKI.map(function (t) { return [t.kod, t.ad]; }), [['not', 'Cevap yazdıkların'], ['yildiz', 'Kaydettiklerin']]);
    if (!sayac.hasOwnProperty(filtre)) filtre = 'hepsi';
    var liste = hepsi.filter(function (s) {
      var k = defter[s.id];
      return filtre === 'hepsi' || (filtre === 'not' ? k.n : filtre === 'yildiz' ? k.y : k.t === filtre);
    });
    var ustu = '<section class="sayfa-ust"><div class="ic belir"><p class="ustyazi">Yalnızca bu cihazda</p><h1>Defterim</h1>' +
      '<p class="giris">İşaretlediğin sorular ve yazdığın cevaplar burada toplanır.</p>' +
      (hepsi.length ? '<div class="eylemler"><button class="dugme" type="button" data-eylem="defter-indir">Defteri indir (.txt)</button>' +
        '<button class="dugme sade" type="button" data-eylem="defter-sil">Defteri sıfırla</button></div>' : '') + '</div></section>';
    if (!hepsi.length) {
      return ustu + '<div class="ic"><div class="bos"><b>Defterin boş.</b>Bir soruyu işaretlediğinde ya da cevap yazdığında burada görünür.' +
        '<p style="margin-top:18px"><button class="dugme dolu" type="button" data-eylem="rastgele">Bir soruyla başla →</button></p></div></div>';
    }
    return ustu + '<div class="ic"><div class="defter-ozet">' + secenek.map(function (o) {
      return '<button type="button" data-eylem="defter-filtre" data-f="' + o[0] + '" aria-pressed="' + (filtre === o[0]) + '"><b>' + sayac[o[0]] + '</b><span>' + o[1] + '</span></button>';
    }).join('') + '</div>' +
      (liste.length ? liste.map(function (s) {
        var k = defter[s.id];
        return '<article class="kayit" style="--v:' + s.m.renk + '"><div class="kunye"><b>' + esc(s.m.kisa) + ' · № ' + s.no + '</b>' +
          esc(durumYazi(s)) + '</div><div><h3><a href="' + yol(s) + '">' + esc(s.metin) + '</a></h3>' +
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
    return satirlar.join('\n');
  }

  // ---------- usul ----------
  function usulSayfasi() {
    var dokum = DOLU.map(function (m) {
      return '<tr style="--v:' + m.renk + '"><th><a href="#/m/' + m.kod + '">' + esc(m.kisa) + '</a></th><td>' + m.adet + '</td><td>' +
        (m.kaynakca ? '<a href="#/kaynakca/' + m.kod + '">' + m.kaynakca.length + ' kaynak</a>' : '—') + '</td><td>' +
        (m.tur === 'yazim' ? (/yeni yazıldı/.test(m.kaynak) ? 'Aralık 2026’da yazıldı' : 'Aralık 2026’da yeniden yazıldı') : 'Mart 2026 tarihli kaynaklı liste') + '</td></tr>';
    }).join('');
    return '<section class="sayfa-ust"><div class="ic belir"><p class="ustyazi">Nasıl soruyoruz?</p><h1>Usul</h1>' +
      '<p class="giris">Soru, cevap aramak içindir; karşıdakini susturmak için değil. Amaç, verilen cevabın hangi yeni varsayımı gerektirdiğini görünür kılmaktır. Bu sitedeki sorular aşağıdaki beş ölçüye göre yazılır.</p></div></section>' +
      '<div class="ic"><div class="usul"><ol>' +
      '<li><b>Fikre sorarız, şahsa değil.</b><span>Muhatap bir insan ya da topluluk değil, bir görüştür. Kimseye niyet, ahlak ya da karakter atfetmeyiz.</span></li>' +
      '<li><b>İddiayı sahibinin ifadesiyle alırız.</b><span>Bir görüşü, onu savunanın kabul edeceği biçimde özetleriz. Görüşün içinde ayrılık varsa soruyu “… diyorsanız” diye kurarız.</span></li>' +
      '<li><b>Soru, soru olarak kalır.</b><span>Cevabı sorunun içine saklamayız. Hüküm okuyana aittir.</span></li>' +
      '<li><b>Kaynaksız söz yok.</b><span>Sorular hangi tartışmadan türediyse kaynağı altında gösterilir. Kaynağı gösterilemeyen alıntı, rakam ve tarih kullanılmaz.</span></li>' +
      '<li><b>Cevap hakkı saklıdır.</b><span>Her soruda “itirazım var” diyebilir, cevabını yazabilirsin. Bir soru haksızsa düzeltilmesi gerekir.</span></li>' +
      '</ol><h2 style="margin:34px 0 12px">Hangi sorular nereden?</h2>' +
      '<table class="dokum"><thead><tr><th>Muhatap</th><th>Soru</th><th>Kaynakça</th><th>Durum</th></tr></thead><tbody>' + dokum + '</tbody></table>' +
      '<div class="not-kutu"><b>İçerik notu.</b> ' + esc(V.site.icerik_notu) +
      ' Kaynaklar, soruların türetildiği tartışmaları gösterir; sorular birebir alıntı değildir. Bu ölçülere uymayan bir soru görürsen “Soruya itirazım var” ile işaretle.</div>' +
      '<p class="soluk">Son derleme: ' + esc(V.derleme) + ' · ' + ADET + ' soru, ' + BOLUM_SAYISI + ' bölüm, ' + DOLU.length + ' muhatap, ' + KAYNAK_SAYISI + ' kaynak.</p></div></div>';
  }

  function bulunamadi() {
    return '<div class="ic"><div class="bos" style="margin-top:60px"><b>Bu sayfa yok.</b><p style="margin-top:14px"><a class="dugme" href="#/">Ana sayfaya dön</a></p></div></div>';
  }

  // ---------- yönlendirme ----------
  function git(h) { if (location.hash === h) ciz(); else location.hash = h; }
  function ciz() {
    var parca = location.hash.replace(/^#\/?/, '').split('/').map(function (p) { try { return decodeURIComponent(p); } catch (e) { return p; } });
    var html, renk = '', baslik = '', menu = '';
    var m, s;
    simdi = null;
    switch (parca[0]) {
      case '':
        html = anaSayfa(); menu = 'ana'; break;
      case 'm':
        m = M[parca[1]];
        if (!m) { html = bulunamadi(); break; }
        html = muhatapSayfasi(m, parca[2]); renk = m.renk; baslik = m.ad; menu = 'ana'; break;
      case 'kaynakca':
        m = M[parca[1]];
        if (!m || !m.kaynakca) { html = bulunamadi(); break; }
        html = kaynakcaSayfasi(m); renk = m.renk; baslik = 'Kaynakça · ' + m.ad; menu = 'ana'; break;
      case 's':
        m = M[parca[1]]; s = m && m.sorular[(parseInt(parca[2], 10) || 0) - 1];
        if (!s) { html = bulunamadi(); break; }
        html = soruSayfasi(s); renk = m.renk; baslik = kirp(s.metin, 70) + ' · ' + m.ad; menu = 'ana'; break;
      case 'tur':
        m = M[parca[1]];
        if (!m || !m.adet) { html = bulunamadi(); break; }
        var L = turOku(m);
        if (!parca[2] || !L) { L = turKur(m); history.replaceState(null, '', '#/tur/' + m.kod + '/1'); parca[2] = '1'; }
        renk = m.renk; menu = 'ana'; baslik = 'Tur · ' + m.ad;
        if (parca[2] === 'son') { html = turSonu(m, L); break; }
        var i = Math.min(Math.max((parseInt(parca[2], 10) || 1) - 1, 0), L.length - 1);
        html = soruSayfasi(m.sorular[L[i] - 1], { i: i, liste: L }); break;
      case 'tema':
        menu = 'tema';
        if (!parca[1]) { html = temalarSayfasi(); baslik = 'Temalar'; break; }
        if (!TEMA[parca[1]]) { html = bulunamadi(); break; }
        html = temaSayfasi(TEMA[parca[1]]); baslik = TEMA[parca[1]].ad + ' · Temalar'; break;
      case 'ara':
        html = aramaSayfasi(parca.slice(1).join('/')); baslik = 'Ara'; menu = 'ara'; break;
      case 'defter':
        html = defterSayfasi(parca[1] || 'hepsi'); baslik = 'Defterim'; menu = 'defter'; break;
      case 'usul':
        html = usulSayfasi(); baslik = 'Usul'; menu = 'usul'; break;
      default:
        html = bulunamadi();
    }
    if (renk) kok.style.setProperty('--v', renk); else kok.style.removeProperty('--v');
    govde.innerHTML = html;
    document.title = (baslik ? baslik + ' · ' : '') + 'Biz de Soruyoruz';
    Array.prototype.forEach.call(document.querySelectorAll('.menu a'), function (a) {
      if (a.dataset.menu === menu) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    rozetGuncelle();
    if (parca[0] === 'ara') { var k = document.getElementById('ara'); k.focus(); k.setSelectionRange(k.value.length, k.value.length); }
  }
  var sonHash = null;
  function yonlen() {
    var ayniSayfa = sonHash !== null && sonHash.split('/').slice(0, 3).join('/') === location.hash.split('/').slice(0, 3).join('/') && /^#\/m\//.test(location.hash);
    sonHash = location.hash;
    ciz();
    if (!ayniSayfa) window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', yonlen);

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
  function kartIndir(s) {
    var hazir = document.fonts && document.fonts.load ? Promise.all([
      document.fonts.load('500 64px Fraunces'), document.fonts.load('italic 600 40px Fraunces'),
      document.fonts.load('italic 500 300px Fraunces'), document.fonts.load('600 28px "Instrument Sans"')
    ]).catch(function () {}) : Promise.resolve();
    hazir.then(function () {
      var W = 1080, H = 1350, P = 84;
      var c = document.createElement('canvas'); c.width = W; c.height = H;
      var x = c.getContext('2d');
      var serif = 'Fraunces, Georgia, serif', sans = '"Instrument Sans", Helvetica, Arial, sans-serif';
      x.fillStyle = '#17130f'; x.fillRect(0, 0, W, H);
      x.fillStyle = s.m.renk; x.fillRect(0, 0, W, 20);
      x.save(); x.globalAlpha = 0.16; x.fillStyle = s.m.renk; x.font = 'italic 500 1000px ' + serif; x.textAlign = 'right'; x.fillText('?', W + 30, 1010); x.restore();
      x.textBaseline = 'top';
      x.fillStyle = s.m.renk; x.font = '600 28px ' + sans;
      if ('letterSpacing' in x) x.letterSpacing = '4px';
      x.fillText(s.m.ad.toLocaleUpperCase('tr') + '  ·  № ' + s.no, P, 92);
      if ('letterSpacing' in x) x.letterSpacing = '0px';
      var alan = H - 200 - 190, boy = 78, satirlar;
      for (; boy >= 30; boy -= 2) {
        x.font = '500 ' + boy + 'px ' + serif;
        satirlar = sar(x, s.metin, W - 2 * P);
        if (satirlar.length * boy * 1.3 <= alan) break;
      }
      var y = 190 + Math.max(0, (alan - satirlar.length * boy * 1.3) / 2.6);
      x.fillStyle = '#f5ecdd';
      satirlar.forEach(function (l) { x.fillText(l, P, y); y += boy * 1.3; });
      x.fillStyle = '#3a342d'; x.fillRect(P, H - 150, W - 2 * P, 2);
      x.fillStyle = '#f5ecdd'; x.font = 'italic 600 40px ' + serif; x.fillText('Biz de Soruyoruz', P, H - 118);
      x.fillStyle = '#9b9082'; x.font = '500 26px ' + sans; x.textAlign = 'right'; x.fillText('Bize soruluyor. Biz de soruyoruz.', W - P, H - 106);
      c.toBlob(function (b) { indir(b, 'biz-de-soruyoruz-' + s.id + '.png'); bildir('Kart indirildi.'); }, 'image/png');
    });
  }

  // ---------- olaylar ----------
  document.addEventListener('click', function (e) {
    var d = e.target.closest('[data-eylem]');
    if (!d) return;
    var eylem = d.dataset.eylem, s = simdi && simdi.s, k;
    if (eylem === 'kaydir') {
      document.getElementById(d.dataset.hedef).scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (eylem === 'tema') {
      var koyu = kok.dataset.tema ? kok.dataset.tema === 'koyu' : matchMedia('(prefers-color-scheme: dark)').matches;
      kok.dataset.tema = koyu ? 'acik' : 'koyu';
      try { localStorage.setItem('bds.tema', kok.dataset.tema); } catch (x) {}
    } else if (eylem === 'rastgele') {
      git(yol(rastgele(M[d.dataset.m])));
    } else if (eylem === 'yeni-tur') {
      turKur(M[d.dataset.m]); git('#/tur/' + d.dataset.m + '/1');
    } else if (eylem === 'tepki' && s) {
      tepkiVer(d.dataset.t);
    } else if (eylem === 'yildiz' && s) {
      k = kayit(s.id);
      yaz(s.id, { y: k.y ? 0 : 1 });
      d.setAttribute('aria-pressed', !k.y);
      bildir(k.y ? 'Kayıt kaldırıldı.' : 'Defterine kaydedildi.');
    } else if (eylem === 'kart' && s) {
      kartIndir(s);
    } else if (eylem === 'baglanti' && s) {
      kopyala(location.href.split('#')[0] + yol(s), 'Bağlantı kopyalandı.');
    } else if (eylem === 'metin' && s) {
      kopyala(s.metin + '\n\n— ' + s.m.ad + ', № ' + s.no + '\n' + location.href.split('#')[0] + yol(s), 'Metin kopyalandı.');
    } else if (eylem === 'daha') {
      document.getElementById('ara-sonuc').innerHTML = aramaSonuc(document.getElementById('ara').value, 9999);
    } else if (eylem === 'defter-filtre') {
      history.replaceState(null, '', '#/defter/' + d.dataset.f); sonHash = location.hash; ciz();
    } else if (eylem === 'defter-indir') {
      indir(new Blob([defterMetni()], { type: 'text/plain;charset=utf-8' }), 'biz-de-soruyoruz-defterim.txt');
    } else if (eylem === 'defter-sil') {
      if (confirm('Defterdeki ' + Object.keys(defter).length + ' kayıt (işaretler ve yazdığın cevaplar) silinecek. Bu geri alınamaz. Silinsin mi?')) {
        defter = {};
        try { localStorage.removeItem(ANAHTAR); } catch (x) {}
        ciz(); bildir('Defter sıfırlandı.');
      }
    }
  });
  function tepkiVer(t) {
    var s = simdi.s, k = kayit(s.id), yeni = k.t === t ? '' : t;
    yaz(s.id, { t: yeni });
    Array.prototype.forEach.call(document.querySelectorAll('.tepki'), function (b) { b.setAttribute('aria-pressed', b.dataset.t === yeni); });
    if (yeni === 'cevap' || yeni === 'itiraz') document.getElementById('not').focus();
    if (yeni === 'cevap') { var tk = document.querySelector('.takip'); if (tk) tk.open = true; }
    bildir(yeni ? 'İşaretlendi: ' + TEPKI_AD[yeni].ad : 'İşaret kaldırıldı.');
  }

  var notZaman, araZaman;
  document.addEventListener('input', function (e) {
    if (e.target.matches('[data-not]') && simdi) {
      var s = simdi.s, deger = e.target.value;
      document.getElementById('not-durum').textContent = 'yazılıyor…';
      clearTimeout(notZaman);
      notZaman = setTimeout(function () {
        yaz(s.id, { n: deger.trim() ? deger : '' });
        var d = document.getElementById('not-durum');
        if (d) d.textContent = 'kaydedildi';
      }, 350);
    } else if (e.target.id === 'ara') {
      var q = e.target.value;
      clearTimeout(araZaman);
      araZaman = setTimeout(function () {
        history.replaceState(null, '', '#/ara' + (q.trim() ? '/' + encodeURIComponent(q.trim()) : ''));
        sonHash = location.hash;
        document.getElementById('ara-sonuc').innerHTML = aramaSonuc(q, ARA_SINIR);
      }, 140);
    }
  });

  // harita önizlemesi
  function onizle(e) {
    var h = e.target.closest && e.target.closest('.hucre');
    var kutu = document.getElementById('onizleme');
    if (!h || !kutu) return;
    var m = M[location.hash.split('/')[2]];
    var s = m && m.sorular[h.dataset.no - 1];
    if (s) kutu.innerHTML = onizleme(s);
  }
  document.addEventListener('mouseover', onizle);
  document.addEventListener('focusin', onizle);

  // klavye
  document.addEventListener('keydown', function (e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    var yazi = /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName);
    if (e.key === 'Escape' && yazi) { e.target.blur(); return; }
    if (yazi) return;
    if (e.key === '/') { e.preventDefault(); git('#/ara'); return; }
    if (!simdi) return;
    if (e.key === 'ArrowRight' && simdi.sonraki) git(simdi.sonraki);
    else if (e.key === 'ArrowLeft' && simdi.onceki) git(simdi.onceki);
    else if (/^[1-4]$/.test(e.key)) { e.preventDefault(); tepkiVer(TEPKI[e.key - 1].kod); }
    else if (e.key === 'r' || e.key === 'R') git(yol(rastgele(simdi.s.m)));
    else if (e.key === 't' || e.key === 'T') { var tk = document.querySelector('.takip'); if (tk) tk.open = !tk.open; }
  });

  // dokunmatik: kartı yana kaydır
  var dokunX = null, dokunY = null;
  document.addEventListener('touchstart', function (e) {
    if (!simdi || !e.target.closest('.soru-kart') || e.target.closest('textarea,button,a,summary')) { dokunX = null; return; }
    dokunX = e.touches[0].clientX; dokunY = e.touches[0].clientY;
  }, { passive: true });
  document.addEventListener('touchend', function (e) {
    if (dokunX === null || !simdi) return;
    var dx = e.changedTouches[0].clientX - dokunX, dy = e.changedTouches[0].clientY - dokunY;
    dokunX = null;
    if (Math.abs(dx) < 70 || Math.abs(dy) > 50) return;
    if (dx < 0 && simdi.sonraki) git(simdi.sonraki);
    if (dx > 0 && simdi.onceki) git(simdi.onceki);
  }, { passive: true });

  document.getElementById('alt-not').textContent = V.site.icerik_notu;
  yonlen();
})();
