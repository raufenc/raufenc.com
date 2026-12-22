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
  function bin(n) { return Number(n).toLocaleString('tr-TR'); }
  function boySinif(metin) { return metin.length <= 115 ? 'b' : metin.length <= 210 ? 'o' : 'k'; }
  function her(secici, is) { Array.prototype.forEach.call(document.querySelectorAll(secici), is); }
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
        s.ara = ' ' + sade(s.metin + ' ' + (s.takip || '')).s + ' ';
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
    { kod: 'dusun', ad: 'Düşündürdü', im: '💡' },
    { kod: 'cevap', ad: 'Cevabım var', im: '✍️' },
    { kod: 'emin', ad: 'Emin değilim', im: '🤔' },
    { kod: 'itiraz', ad: 'Soruya itirazım var', im: '✋' }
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
  var GRUP_ALT = 'Her kapı bir görüşe açılır. Üzerine gel, içeriden bir soru gör.';
  function kapi(m, i) {
    var bas = '<div class="kapi-ust"><span class="kapi-no">' + iki(m.sira) + '</span>';
    if (!m.adet) {
      return '<div class="kapi bekliyor" data-g="' + m.grup + '" style="--v:' + m.renk + ';--i:' + i + '">' + bas +
        '<span class="kapi-oran">hazırlanıyor</span></div><h3>' + esc(m.ad) + '</h3><p class="kapi-tanim">' + esc(m.tanim) + '</p></div>';
    }
    var n = islenen(m.sorular);
    var kisalar = m.sorular.filter(function (s) { return s.metin.length <= 130; });
    var ornek = (kisalar.length ? kisalar : m.sorular)[Math.floor(Math.random() * (kisalar.length || m.adet))];
    return '<a class="kapi" href="#/m/' + m.kod + '" data-g="' + m.grup + '" style="--v:' + m.renk + ';--i:' + i + '">' + bas +
      '<span class="kapi-oran">' + (n ? n + ' / ' + m.adet + '<i class="halka" style="--d:' + Math.max(4, Math.round(n / m.adet * 100)) + '%"></i>' : m.bolumler.length + ' bölüm') + '</span></div>' +
      '<h3>' + esc(m.ad) + '</h3>' +
      '<div class="kapi-degisen"><p class="kapi-tanim">' + esc(m.tanim) + '</p><p class="kapi-ornek" aria-hidden="true">' + esc(kirp(ornek.metin, 130)) + '</p></div>' +
      '<div class="kapi-alt"><b>' + m.adet + '</b><span>soru' + (m.kaynakca ? ' · ' + m.kaynakca.length + ' kaynak' : '') +
      '</span><span class="ok" aria-hidden="true">→</span></div></a>';
  }
  function temaKart(t) {
    var ms = temaMuhataplari(t.kod);
    if (ms.length < 2) return '';
    var n = ms.reduce(function (a, m) { return a + temaBolumleri(m, t.kod).reduce(function (x, b) { return x + b.sorular.length; }, 0); }, 0);
    return '<a class="tema-kart" href="#/tema/' + t.kod + '"><b>' + esc(t.ad) + '</b><span>' + esc(t.soru) + '</span>' +
      '<span class="kucuk-not">' + n + ' soru · ' + ms.map(function (m) { return esc(m.kisa); }).join(', ') + '</span><small aria-hidden="true">' +
      ms.map(function (m) { return '<i style="background:' + m.renk + '"></i>'; }).join('') + '</small></a>';
  }

  // soru destesi: her muhataptan bir soru; ilk kart günün sorusu
  var deste = null;
  function desteKur() {
    var g = gununSorusu();
    var l = karistir(DOLU).filter(function (m) { return m !== g.m; }).map(function (m) {
      var kisa = m.sorular.filter(function (s) { return s.metin.length <= 220; });
      var h = kisa.length ? kisa : m.sorular;
      return h[Math.floor(Math.random() * h.length)];
    });
    l.unshift(g);
    return l;
  }
  function desteIc(s, ilk) {
    return '<div class="deste-ust"><span class="etiket dolu">' + esc(s.m.ad) + '</span><span class="soru-no">' + (ilk ? 'Günün sorusu' : '№ ' + s.no) + '</span></div>' +
      '<a class="deste-metin ' + boySinif(s.metin) + '" href="' + yol(s) + '" draggable="false">' + esc(kirp(s.metin, 250)) + '</a>' +
      '<div class="deste-son"><span class="soluk">' + esc(s.b.ad) + '</span><a class="git" href="' + yol(s) + '" draggable="false">Soruyu aç →</a></div>';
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
  function desteIleri(yon) {
    if (!deste || deste.mesgul) return;
    deste.i++;
    desteGoster(yon || 1);
  }
  function meseleHtml(t) {
    var ms = karistir(temaMuhataplari(t.kod)).slice(0, 4).sort(function (a, b) { return a.sira - b.sira; });
    var kartlar = ms.map(function (m, i) {
      var bs = temaBolumleri(m, t.kod), b = bs[Math.floor(Math.random() * bs.length)];
      var s = b.sorular[Math.floor(Math.random() * b.sorular.length)];
      return '<a class="m-kart" href="' + yol(s) + '" style="--v:' + m.renk + ';--i:' + i + '"><span><span class="etiket dolu">' + esc(m.kisa) + '</span></span>' +
        '<b>' + esc(kirp(s.metin, 170)) + '</b><small>' + esc(b.ad) + ' · № ' + s.no + '</small></a>';
    }).join('');
    return '<div class="mesele-ust"><h3>' + esc(t.soru) + '</h3><div>' +
      '<button class="dugme kucuk" type="button" data-eylem="mesele" data-t="' + t.kod + '">↻ Başka sorular</button>' +
      '<a class="dugme kucuk dolu" href="#/tema/' + t.kod + '">Hepsini yan yana gör →</a></div></div>' +
      '<div class="mesele-kartlar" style="--n:' + ms.length + '">' + kartlar + '</div>';
  }
  function sayAnim() {
    var els = document.querySelectorAll('[data-say]');
    if (!els.length || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var t0 = null;
    function adim(t) {
      if (!els[0].isConnected) return;
      if (t0 === null) t0 = t;
      var p = Math.min((t - t0) / 1200, 1), e = 1 - Math.pow(1 - p, 3);
      Array.prototype.forEach.call(els, function (el) { el.textContent = bin(Math.round(el.dataset.say * e)); });
      if (p < 1) requestAnimationFrame(adim);
    }
    requestAnimationFrame(adim);
  }
  function anaSayfa() {
    deste = { liste: desteKur(), i: 0, mesgul: false };
    var temalar = V.temalar.filter(function (t) { return temaMuhataplari(t.kod).length > 1; });
    function kayan(gizli) {
      return temalar.map(function (t) {
        return '<a href="#/tema/' + t.kod + '"' + (gizli ? ' tabindex="-1" aria-hidden="true"' : '') + '>' + esc(t.soru.replace(/\?\s*$/, '')) + '</a>';
      }).join('');
    }
    var devam = '';
    var kayitlar = Object.keys(defter).sort(function (a, b) { return (defter[b].z || 0) - (defter[a].z || 0); });
    if (kayitlar.length) {
      var p = kayitlar[0].split('-'), son = M[p[0]].sorular[p[1] - 1], sonra = son.m.sorular[son.i + 1] || son;
      var isl = islenen(son.m.sorular);
      devam = '<a class="devam ac" href="' + yol(sonra) + '" style="--v:' + son.m.renk + '"><span class="devam-halka" aria-hidden="true"><i class="halka" style="--d:' +
        Math.max(3, Math.round(isl / son.m.adet * 100)) + '%"></i><b>' + isl + '</b></span>' +
        '<p><span class="ustyazi">Kaldığın yerden devam et · ' + esc(son.m.kisa) + '</span><b>' + esc(sonra.metin) + '</b></p><span class="git">Devam →</span></a>';
    }
    var sekme = '<div class="sekme" role="group" aria-label="Muhatap grubu"><button type="button" data-eylem="grup" data-g="" aria-pressed="true">Hepsi · ' + V.muhataplar.length + '</button>' +
      V.gruplar.map(function (gr) {
        var n = V.muhataplar.filter(function (m) { return m.grup === gr.kod; }).length;
        return n ? '<button type="button" data-eylem="grup" data-g="' + gr.kod + '" aria-pressed="false">' + esc(gr.kisa || gr.ad) + ' · ' + n + '</button>' : '';
      }).join('') + '</div>';
    var ilkTema = TEMA.ahlak && temalar.indexOf(TEMA.ahlak) > -1 ? TEMA.ahlak : temalar[0];
    return '<section class="sahne"><div class="sahne-isik" aria-hidden="true"></div>' +
      '<div class="ic sahne-ic"><div class="sahne-sol belir">' +
      '<p class="hap"><i></i>' + bin(ADET) + ' soru · ' + DOLU.length + ' muhatap</p>' +
      '<h1>Bize soruluyor.<br><em>Biz de soruyoruz.</em></h1>' +
      '<p class="giris">İnanan insana yıllardır soru soruluyor. Soru sormak tek taraflı bir hak değil. Burada her görüşe, kendi iddiası üzerinden, kaynağını göstererek soruyoruz. Oku, tart, cevabını yaz.</p>' +
      '<div class="eylemler"><button class="dugme dolu buyuk" type="button" data-eylem="rastgele">Bir soruyla başla →</button>' +
      '<button class="dugme buyuk" type="button" data-eylem="kaydir" data-hedef="muhataplar">Muhatabını seç</button></div>' +
      '<div class="sayilar">' + [[ADET, 'soru'], [DOLU.length, 'muhatap'], [BOLUM_SAYISI, 'bölüm'], [KAYNAK_SAYISI, 'kaynak']].map(function (x) {
        return '<div><b data-say="' + x[0] + '">' + bin(x[0]) + '</b><span>' + x[1] + '</span></div>';
      }).join('') + '</div></div>' +
      '<div class="deste belir" id="deste"><div class="deste-kart arka2" aria-hidden="true"></div><div class="deste-kart arka1" aria-hidden="true"></div>' +
      '<article class="deste-kart on gir" id="deste-on" aria-label="Soru destesi">' + desteIc(deste.liste[0], true) + '</article>' +
      '<div class="deste-alt"><div class="deste-sure" aria-hidden="true"><i id="deste-sure" class="akiyor"></i></div>' +
      '<button class="dugme kucuk" type="button" data-eylem="deste-ileri">Başka soru ↻</button></div></div>' +
      '</div></section>' +
      '<div class="kayan"><div class="kayan-ic">' + kayan(false) + kayan(true) + '</div></div>' +
      '<div class="ic">' + devam +
      '<div class="bolum-baslik ac" id="muhataplar"><h2>Kime soralım?</h2>' + sekme + '</div>' +
      '<p class="grup-alt" id="grup-alt">' + GRUP_ALT + '</p>' +
      '<div class="kapilar" id="kapilar">' + V.muhataplar.map(kapi).join('') + '</div>' +
      '<div class="bolum-baslik ac"><h2>Aynı mesele,<br>ayrı muhatap</h2><p>Bir mesele seç. Aynı konu farklı görüşlere nasıl soruluyor, yan yana gör.</p></div>' +
      '<div class="mesele ac"><div class="cipler" id="mesele-cipler">' + temalar.map(function (t) {
        return '<button class="cip" type="button" data-eylem="mesele" data-t="' + t.kod + '" aria-pressed="' + (t === ilkTema) + '">' + esc(t.ad) + '</button>';
      }).join('') + '</div><div id="mesele-govde">' + meseleHtml(ilkTema) + '</div></div>' +
      '<div class="bolum-baslik ac"><h2>Nasıl işler?</h2></div>' +
      '<div class="adimlar ac"><div class="adim"><h3>Oku</h3><p>Bir muhatap seç ya da yedi soruluk tura çık. Her soru tek başına, kendi sahnesinde açılır; kaynağı altındadır.</p></div>' +
      '<div class="adim"><h3>Tart</h3><p>Soru seni düşündürdü mü, cevabın hazır mı, yoksa soruya itirazın mı var? İşaretle; harita senin izinle dolsun.</p></div>' +
      '<div class="adim"><h3>Yaz</h3><p>Cevabını soru sayfasına yaz, takip sorusunu aç. Hepsi Defterim’de toplanır; istersen dosya olarak indirirsin.</p></div></div>' +
      '</div>';
  }

  // ---------- muhatap sayfası ----------
  function ust(m, ic, ekmek, yan) {
    return '<section class="sayfa-ust"><div class="ic belir"><nav class="ekmek" aria-label="Konum"><a href="#/">Muhataplar</a><span>›</span>' +
      (ekmek || '<span>' + esc(m.kisa) + '</span>') + '</nav>' +
      '<div class="ust-izgara"><div><h1>' + esc(m.ad) + '</h1>' + ic + '</div>' + (yan || '') + '</div></div></section>';
  }
  function hucre(s, sonuk) {
    var k = kayit(s.id);
    return '<a class="hucre' + (k.n ? ' not-var' : '') + (sonuk ? ' sonuk' : '') + '" href="' + yol(s) + '" data-no="' + s.no + '"' +
      (k.t ? ' data-t="' + k.t + '"' : '') +
      ' aria-label="Soru ' + s.no + (k.t ? ', ' + TEPKI_AD[k.t].ad : '') + '">' + s.no + '</a>';
  }
  function onizleme(s) {
    if (!s) {
      return '<p class="ustyazi">Önizleme</p><h3>Haritada bir numaraya gel</h3><p>Her satır bir bölüm, her kare bir soru. İşaretlediğin sorular renkle dolar.</p>';
    }
    return '<p class="ustyazi">№ ' + s.no + ' · ' + esc(s.b.ad) + '</p><p class="on-metin">' + esc(kirp(s.metin, 260)) + '</p>' +
      (durumYazi(s) ? '<p class="ustyazi" style="margin-top:14px">' + esc(durumYazi(s)) + '</p>' : '');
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
    var alt;
    if (secili) {
      var bi = islenen(secili.sorular);
      var sonrakiB = m.bolumler[secili.sira + 1];
      alt = '<div class="bolum-baslik" id="bolum-liste"><div><p class="ustyazi">Bölüm ' + iki(secili.sira + 1) + ' / ' + m.bolumler.length + '</p>' +
        '<h2 style="margin-top:10px">' + esc(secili.ad) + '</h2></div>' +
        (secili.tam_ad && secili.tam_ad !== secili.ad ? '<p>' + esc(secili.tam_ad) + '</p>' : '') + '</div>' +
        '<section class="bolum"><div class="bolum-kunye"><span>' + secili.sorular.length + ' soru' + (bi ? ' · ' + bi + ' işaretli' : '') + '</span>' +
        '<div class="ilerleme"><i style="width:' + Math.round(bi / secili.sorular.length * 100) + '%"></i></div>' +
        '<span class="cipler"><a class="cip" href="#/m/' + m.kod + '">← Tüm bölümler</a>' +
        (secili.tema && temaMuhataplari(secili.tema).length > 1 ? '<a class="cip" href="#/tema/' + secili.tema + '">Diğer muhataplarda gör</a>' : '') +
        (sonrakiB ? '<a class="cip" href="#/m/' + m.kod + '/' + sonrakiB.kod + '">Sonraki bölüm →</a>' : '') + '</span></div>' +
        '<ul class="liste">' + secili.sorular.map(function (s) { return satir(s); }).join('') + '</ul></section>';
    } else {
      alt = '<div class="bolum-baslik ac"><h2>Bölüm bölüm</h2><p>' + m.bolumler.length + ' başlık. Birini aç, sorularını sırayla gör.</p></div>' +
        '<div class="bolum-kartlar">' + m.bolumler.map(function (b) {
          var n = islenen(b.sorular);
          return '<a class="bolum-kart" href="#/m/' + m.kod + '/' + b.kod + '"><p class="ustyazi">Bölüm ' + iki(b.sira + 1) + ' · ' + b.sorular.length + ' soru</p>' +
            '<h3>' + esc(b.ad) + '</h3><p>' + esc(kirp(b.sorular[0].metin, 105)) + '</p>' +
            '<div class="ilerleme" aria-hidden="true"><i style="width:' + Math.round(n / b.sorular.length * 100) + '%"></i></div></a>';
        }).join('') + '</div>';
    }
    var hesaplar = m.hesaplar ? '<span class="hesaplar">' + Object.keys(m.hesaplar).map(function (k) {
      return '<a href="' + esc(guvenliBag(m.hesaplar[k])) + '" target="_blank" rel="noopener noreferrer">' + esc(k) + ' ↗</a>';
    }).join('') + '</span>' : '';
    var isl = islenen(m.sorular);
    var halka = '<div class="buyuk-halka" aria-hidden="true"><i class="halka" style="--d:' + (isl ? Math.max(2, Math.round(isl / m.adet * 100)) : 0) + '%"></i>' +
      '<div><b>' + isl + '</b><span>/ ' + m.adet + ' işaretli</span></div></div>';
    return ust(m, '<p class="giris">' + esc(m.tanim) + '</p>' +
      '<div class="eylemler"><a class="dugme dolu" href="#/tur/' + m.kod + '">7 soruluk tura çık →</a>' +
      '<button class="dugme" type="button" data-eylem="rastgele" data-m="' + m.kod + '">Rastgele soru</button>' +
      (m.kaynakca ? '<a class="dugme" href="#/kaynakca/' + m.kod + '">Kaynakça · ' + m.kaynakca.length + '</a>' : '') + hesaplar + '</div>', null, halka) +
      '<div class="ic">' +
      '<div class="bolum-baslik" style="margin-top:44px"><h2>Soru haritası</h2><p>' + m.adet + ' sorunun tamamı. Üzerine gel, önizle; tıkla, aç.' +
      (isl ? ' Şimdiye kadar ' + isl + ' soruyu işaretledin.' : '') + '</p></div>' +
      '<div class="harita-sar"><div class="harita-kutu"><div class="harita">' + harita + '</div>' +
      '<div class="lejant">' + TEPKI.map(function (t) { return '<span data-isaret="' + t.im + '">' + t.ad + '</span>'; }).join('') + '</div></div>' +
      '<aside class="onizleme" id="onizleme" aria-live="polite">' + onizleme(null) + '</aside></div>' + alt + '</div>';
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
  function soruSayfasi(s, tur, giris) {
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
        '<span class="sayac">Tur · <b>' + (i + 1) + '</b> / ' + L.length + '</span></div>' +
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
        '<span class="sayac"><b>' + s.no + '</b> / ' + m.adet + '</span></div>' +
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

    return '<div class="ic soru-sayfa">' + ustSerit + '<div class="soru-izgara"><div>' +
      '<article class="soru-kart ' + (giris || 'gir') + '" id="soru-kart">' +
      '<span class="buyuk-no" aria-hidden="true">' + s.no + '</span>' +
      '<div class="soru-kunye"><a class="etiket dolu" href="#/m/' + m.kod + '">' + esc(m.ad) + '</a>' +
      '<a class="etiket" href="#/m/' + m.kod + '/' + s.b.kod + '">' + esc(s.b.ad) + '</a></div>' +
      '<h1 class="soru-baslik ' + boySinif(s.metin) + '">' + esc(s.metin) + '</h1>' +
      (s.hedef ? '<p class="hedef"><b>Kime:</b> ' + esc(s.hedef) + '</p>' : '') +
      (s.takip ? '<details class="acilir takip"><summary><span>Takip sorusu</span><em>cevabın hazırsa aç</em></summary><p>' + esc(s.takip) + '</p></details>' : '') +
      kaynakBlok(s) +
      '<p class="tepki-baslik" id="tepki-baslik">Bu soru sende ne bıraktı?</p>' +
      '<div class="tepkiler" role="group" aria-labelledby="tepki-baslik">' + tepkiler + '</div>' +
      '<div class="not-alan"><label for="not">Cevabın ne olurdu?<span id="not-durum">' + (k.n ? 'kaydedildi' : 'yazdıkça kaydedilir') + '</span></label>' +
      '<textarea id="not" data-not placeholder="Buraya yaz. Yalnızca bu cihazda, defterinde saklanır.">' + esc(k.n || '') + '</textarea></div>' +
      '<div class="soru-eylem">' +
      '<button class="dugme sade kucuk yildiz" type="button" data-eylem="yildiz" aria-pressed="' + !!k.y + '">★ Kaydet</button>' +
      '<button class="dugme sade kucuk" type="button" data-eylem="kart">Kart olarak paylaş</button>' +
      '<button class="dugme sade kucuk" type="button" data-eylem="baglanti">Bağlantıyı kopyala</button>' +
      '<button class="dugme sade kucuk" type="button" data-eylem="metin">Metni kopyala</button></div>' +
      '</article><div class="gezinme">' + gezinme + '</div>' +
      '<p class="ipucu" aria-hidden="true"><span><kbd>←</kbd><kbd>→</kbd> gezin</span><span><kbd>1</kbd>–<kbd>4</kbd> işaretle</span>' +
      (s.takip ? '<span><kbd>T</kbd> takip sorusu</span>' : '') + '<span><kbd>R</kbd> rastgele</span><span><kbd>/</kbd> ara</span></p></div>' +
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
      '<div class="ozet-sayilar">' + TEPKI.map(function (t) { return '<div><i aria-hidden="true">' + t.im + '</i><b>' + (say[t.kod] || 0) + '</b><span>' + t.ad + '</span></div>'; }).join('') + '</div>' +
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
  var ONERI = ['ahlak', 'bilinç', 'mucize', 'teslis', 'karma', 'icmâ', 'tevessül', 'imamet'];
  // kelime başından eşleşir: "karma" → karma, karmanın; "çıkarmak" değil
  function araBul(q) {
    var kelimeler = sade(q).s.split(/\s+/).filter(function (k) { return k.length > 1; });
    var bulunan = kelimeler.length ? TUM.filter(function (s) { return kelimeler.every(function (k) { return s.ara.indexOf(' ' + k) > -1; }); }) : [];
    // kelimenin kendisi geçenler, onunla başlayan başka kelimelerden önce gelir
    function tam(s) { return kelimeler.filter(function (k) { return s.ara.indexOf(' ' + k + ' ') > -1; }).length; }
    bulunan = bulunan.map(function (s, i) { return [tam(s), i, s]; }).sort(function (a, b) { return b[0] - a[0] || a[1] - b[1]; }).map(function (x) { return x[2]; });
    return { kelimeler: kelimeler, bulunan: bulunan };
  }
  function vurgula(metin, kelimeler) {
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
  function aramaSonuc(q, sinir) {
    var r = araBul(q), bulunan = r.bulunan;
    if (!r.kelimeler.length) {
      return '<div class="bos"><b>Bir kelime yaz.</b>Örnek: ' + ONERI.join(', ') + '</div>';
    }
    if (!bulunan.length) return '<div class="bos"><b>Sonuç yok.</b>“' + esc(q) + '” için eşleşen soru bulunamadı.</div>';
    var dagilim = DOLU.map(function (m) {
      var n = bulunan.filter(function (s) { return s.m === m; }).length;
      return n ? '<span class="cip" style="--v:' + m.renk + '"><i></i>' + esc(m.kisa) + ' · ' + n + '</span>' : '';
    }).join('');
    return '<p class="sonuc-bilgi">' + bin(bulunan.length) + ' soru bulundu.</p><div class="cipler">' + dagilim + '</div>' +
      '<ul class="liste ara-liste" style="margin:18px 0 30px">' + bulunan.slice(0, sinir).map(function (s) {
        return '<li><a class="satir" href="' + yol(s) + '" style="--v:' + s.m.renk + '"><span class="no">' + esc(s.m.kisa) + '<br>№ ' + s.no + '</span>' +
          '<span class="sm">' + vurgula(s.metin, r.kelimeler) + '</span><span class="durum">' + esc(durumYazi(s)) + '</span></a></li>';
      }).join('') + '</ul>' +
      (bulunan.length > sinir ? '<p style="margin-bottom:60px"><button class="dugme" type="button" data-eylem="daha">Kalan ' + (bulunan.length - sinir) + ' sonucu göster</button></p>' : '<div style="height:40px"></div>');
  }
  function aramaSayfasi(q) {
    return '<section class="sayfa-ust"><div class="ic belir"><p class="ustyazi">' + bin(ADET) + ' soruda ara</p><h1>Ara</h1>' +
      '<div class="ara-kutu"><input id="ara" type="search" autocomplete="off" spellcheck="false" placeholder="Kelime ya da konu yaz…" value="' + esc(q) + '" aria-label="Sorularda ara"></div></div></section>' +
      '<div class="ic" id="ara-sonuc">' + aramaSonuc(q, ARA_SINIR) + '</div>';
  }

  // arama paleti: her sayfadan "/" ile açılır
  var paletSecili = -1, paletOnce = null;
  var PALET_ARKA = ['.ust', 'main', '.alt', '.alt-menu'];
  function paletCiz(q) {
    var kutu = document.getElementById('palet-sonuc');
    var r = araBul(q);
    paletSecili = -1;
    if (!r.kelimeler.length) {
      kutu.innerHTML = '<p class="palet-baslik">Şunları dene</p><div class="cipler">' + ONERI.map(function (k) {
        return '<button class="cip" type="button" data-eylem="palet-oner" data-q="' + esc(k) + '">' + esc(k) + '</button>';
      }).join('') + '</div><p class="palet-baslik">Muhataba git</p><div class="cipler">' + DOLU.map(function (m) {
        return '<a class="cip" href="#/m/' + m.kod + '" style="--v:' + m.renk + '"><i></i>' + esc(m.kisa) + '</a>';
      }).join('') + '</div>';
      return;
    }
    if (!r.bulunan.length) {
      kutu.innerHTML = '<p class="palet-baslik">Sonuç yok</p><p class="soluk" style="padding:0 10px 14px">“' + esc(q) + '” için eşleşen soru bulunamadı.</p>';
      return;
    }
    kutu.innerHTML = '<p class="palet-baslik">' + bin(r.bulunan.length) + ' soru</p>' + r.bulunan.slice(0, 8).map(function (s) {
      return '<a class="p-satir" href="' + yol(s) + '" style="--v:' + s.m.renk + '"><span class="etiket dolu">' + esc(s.m.kisa) + '</span><span>' + vurgula(s.metin, r.kelimeler) + '</span></a>';
    }).join('') + '<div class="palet-alt"><span><kbd>↑</kbd> <kbd>↓</kbd> seç · <kbd>↵</kbd> aç</span>' +
      '<a href="#/ara/' + encodeURIComponent(q.trim()) + '">' + (r.bulunan.length > 8 ? 'Tüm ' + bin(r.bulunan.length) + ' sonucu gör →' : 'Sonuç sayfasında aç →') + '</a></div>';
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
    ss[paletSecili].scrollIntoView({ block: 'nearest' });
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
      '<p class="giris">Soru, cevap aramak içindir; karşıdakini susturmak için değil. Amaç, verilen cevabın hangi yeni varsayımı gerektirdiğini görünür kılmaktır. Bu sitedeki sorular aşağıdaki altı ölçüye göre yazılır.</p></div></section>' +
      '<div class="ic"><div class="usul"><ol>' +
      '<li><b>Soru dine hizmet eder.</b><span>Her soru Ehl-i Sünnet itikadının doğru bildiği yerden sorulur. Mucizeyi, vahyi, âhireti inkâr edenin itirazını başka bir dine yöneltmeyiz; aynı mantıkla inancımıza dönecek soruyu sormayız.</span></li>' +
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
  var sonSoru = null; // son açılan soru: yeni kart hangi yönden girsin?
  var gozcu = 'IntersectionObserver' in window ? new IntersectionObserver(function (g) {
    g.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('gorundu'); gozcu.unobserve(x.target); } });
  }, { rootMargin: '0px 0px -6% 0px' }) : null;
  function git(h) { if (location.hash === h) ciz(); else location.hash = h; }
  function ciz() {
    var parca = location.hash.replace(/^#\/?/, '').split('/').map(function (p) { try { return decodeURIComponent(p); } catch (e) { return p; } });
    var html, renk = '', baslik = '', menu = '';
    var m, s, giris = 'gir', yeniSon = null;
    simdi = null;
    deste = null;
    switch (parca[0]) {
      case '':
        html = anaSayfa(); menu = 'ana'; renk = deste.liste[0].m.renk; break;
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
        if (sonSoru && sonSoru.m === m && !sonSoru.tur && sonSoru.i !== s.i) giris = s.i > sonSoru.i ? 'gir-sag' : 'gir-sol';
        yeniSon = { m: m, i: s.i };
        html = soruSayfasi(s, null, giris); renk = m.renk; baslik = kirp(s.metin, 70) + ' · ' + m.ad; menu = 'ana'; break;
      case 'tur':
        m = M[parca[1]];
        if (!m || !m.adet) { html = bulunamadi(); break; }
        var L = turOku(m);
        if (!parca[2] || !L) { L = turKur(m); history.replaceState(null, '', '#/tur/' + m.kod + '/1'); parca[2] = '1'; }
        renk = m.renk; menu = 'ana'; baslik = 'Tur · ' + m.ad;
        if (parca[2] === 'son') { html = turSonu(m, L); break; }
        var i = Math.min(Math.max((parseInt(parca[2], 10) || 1) - 1, 0), L.length - 1);
        if (sonSoru && sonSoru.m === m && sonSoru.tur && sonSoru.i !== i) giris = i > sonSoru.i ? 'gir-sag' : 'gir-sol';
        yeniSon = { m: m, i: i, tur: true };
        html = soruSayfasi(m.sorular[L[i] - 1], { i: i, liste: L }, giris); break;
      case 'tema':
        menu = 'tema';
        if (!parca[1]) { html = temalarSayfasi(); baslik = 'Temalar'; break; }
        if (!TEMA[parca[1]]) { html = bulunamadi(); break; }
        html = temaSayfasi(TEMA[parca[1]]); baslik = TEMA[parca[1]].ad + ' · Temalar'; break;
      case 'ara':
        html = aramaSayfasi(parca.slice(1).join('/')); baslik = 'Ara'; break;
      case 'defter':
        html = defterSayfasi(parca[1] || 'hepsi'); baslik = 'Defterim'; menu = 'defter'; break;
      case 'usul':
        html = usulSayfasi(); baslik = 'Usul'; menu = 'usul'; break;
      default:
        html = bulunamadi();
    }
    sonSoru = yeniSon;
    if (renk) kok.style.setProperty('--v', renk); else kok.style.removeProperty('--v');
    govde.innerHTML = html;
    document.body.classList.toggle('soru-modu', !!simdi);
    document.title = (baslik ? baslik + ' · ' : '') + 'Biz de Soruyoruz';
    her('[data-menu]', function (a) {
      if (a.dataset.menu === menu) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    rozetGuncelle();
    her('.ac', function (el) { if (gozcu) gozcu.observe(el); else el.classList.add('gorundu'); });
    if (parca[0] === '') sayAnim();
    if (parca[0] === 'ara') { var k = document.getElementById('ara'); k.focus(); k.setSelectionRange(k.value.length, k.value.length); }
  }
  var sonHash = null;
  function yonlen() {
    var ayniSayfa = sonHash !== null && sonHash.split('/').slice(0, 3).join('/') === location.hash.split('/').slice(0, 3).join('/') && /^#\/m\//.test(location.hash);
    sonHash = location.hash;
    paletKapat(true);
    ciz();
    if (!ayniSayfa) { window.scrollTo({ top: 0, behavior: 'instant' }); return; }
    var liste = document.getElementById('bolum-liste');
    if (liste) liste.scrollIntoView({ block: 'start' });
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
    var hazir = document.fonts && document.fonts.load ? Promise.all([
      document.fonts.load('650 64px ' + D), document.fonts.load('800 300px ' + D), document.fonts.load('700 28px ' + G)
    ]).catch(function () {}) : Promise.resolve();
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
        var dosyaAdi = 'biz-de-soruyoruz-' + s.id + '.png';
        function kaydet() { indir(b, dosyaAdi); bildir('Kart indirildi.'); }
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
    if (!d) return;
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
    } else if (eylem === 'deste-ileri') {
      desteIleri(1);
    } else if (eylem === 'grup') {
      var grup = d.dataset.g, n = 0;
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
  function temaRengi() {
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = kok.dataset.tema === 'acik' ? '#f1f2f7' : '#090a0f';
  }
  function canlandir(el, sinif) { if (!el) return; el.classList.remove(sinif); void el.offsetWidth; el.classList.add(sinif); }
  function tepkiVer(t) {
    var s = simdi.s, k = kayit(s.id), yeni = k.t === t ? '' : t;
    yaz(s.id, { t: yeni });
    her('.tepki', function (b) { b.setAttribute('aria-pressed', b.dataset.t === yeni); });
    if (yeni) {
      canlandir(document.querySelector('.tepki[data-t="' + yeni + '"]'), 'pat');
      canlandir(document.querySelector('.gezinme .dolu'), 'nabiz');
    }
    if (yeni === 'cevap' || yeni === 'itiraz') document.getElementById('not').focus();
    if (yeni === 'cevap') { var tk = document.querySelector('.takip'); if (tk) tk.open = true; }
    bildir(yeni ? TEPKI_AD[yeni].im + ' ' + TEPKI_AD[yeni].ad : 'İşaret kaldırıldı.');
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
    } else if (e.target.id === 'palet-ara') {
      paletCiz(e.target.value);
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
    if (!document.getElementById('palet').hidden) {
      if (e.key === 'Escape') { e.preventDefault(); paletKapat(); }
      else if (e.key === 'ArrowDown') { e.preventDefault(); paletSec(1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); paletSec(-1); }
      else if (e.key === 'Enter' && e.target.id === 'palet-ara') {
        var secili = document.querySelector('#palet-sonuc .p-satir[aria-selected="true"]');
        var q = e.target.value.trim();
        if (secili) git(secili.getAttribute('href')); else if (q) git('#/ara/' + encodeURIComponent(q));
      }
      return;
    }
    var yazi = /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName);
    if (e.key === 'Escape' && yazi) { e.target.blur(); return; }
    if (yazi) return;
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

  document.getElementById('alt-not').textContent = V.site.icerik_notu;
  temaRengi();
  yonlen();
})();
