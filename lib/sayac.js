/* raufenc.com ortak sayaç (Rauf, 3 Aralık 2026: "her şeye yapalım").
 * Vercel Web Analytics'in üstünde çalışır; Vercel özel olayları Pro ister, bu yüzden her olay
 * /<bölüm>/olay/<ad>/<ayrıntı>/ adresli sanal bir sayfa görüntülemesi olarak gönderilir.
 * Kişisel bilgi GÖNDERİLMEZ (Vercel sayacı çerezsizdir); yalnız toplam sayılar.
 *
 * Yerleşim: <head>'de Vercel etiketinden HEMEN ÖNCE
 *   <script defer src="/lib/sayac.js"></script>
 *   <script defer src="/_vercel/insights/script.js"></script>
 * Yayında scripts/sayac-ekle.mjs bunu her sayfaya kendisi ekler.
 *
 * Kendiliğinden sayılanlar (her sayfada):
 *   sure-1dk / sure-5dk / sure-15dk  sayfa ekranda görünürken geçen süre
 *   dinledi / izledi                 sayfadaki ilk ses / video oynatma (<audio>, <video>)
 *   dis-baglanti/<site>              dışarı giden bağlantıya tıklama (youtube, kitapyurdu…)
 *   <ad>                             data-sayac="<ad>" taşıyan öğeye ilk tıklama
 *
 * Uygulamalar için:
 *   sayac.olay(ad, ayrinti)   ör. sayac.olay('boyandi', '1/12'); aynı ad+ayrıntı sayfa başına bir kez
 *   window.SAYAC_HASH = 1     (head'de, bu dosyadan önce) #/beyit/12 → /<bölüm>/beyit/12/ olarak say
 *   window.SAYAC_YOL = fn     (head'de) adres üretici; fn() bir yol dönerse sayfa o adresle sayılır
 *   sayac.sayfa()             rota değişti, yeni sayfa görüntülemesi gönder
 */
(function () {
  if (window.sayac) return;
  window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };
  var bolum = location.pathname.split('/')[1] || 'ana';
  var kuyruk = [], gorulen = {};
  var temiz = function (s) {
    return String(s == null ? '' : s).toLowerCase()
      .replace(/[çğıöşü]/g, function (c) { return { 'ç': 'c', 'ğ': 'g', 'ı': 'i', 'ö': 'o', 'ş': 's', 'ü': 'u' }[c]; })
      .replace(/[^a-z0-9\/_-]+/g, '-').replace(/\/+/g, '/').replace(/^[\/-]+|[\/-]+$/g, '').slice(0, 80);
  };
  var hashYol = function () {
    var h = temiz(location.hash.replace(/^#!?\/?/, ''));
    return '/' + bolum + '/' + (h && h !== 'home' ? h + '/' : '');
  };

  window.va('beforeSend', function (e) {
    if (e.type !== 'pageview') return e;
    if (kuyruk.length) { e.url = location.origin + kuyruk.shift(); return e; }
    try {
      var y = typeof window.SAYAC_YOL === 'function' ? window.SAYAC_YOL() : null;
      if (!y && window.SAYAC_HASH) y = hashYol();
      if (y) e.url = location.origin + y;
    } catch (_) { /* sayaç hiçbir zaman sayfayı bozmasın */ }
    return e;
  });

  var S = window.sayac = {
    olay: function (ad, ayrinti) {
      try {
        var yol = '/' + bolum + '/olay/' + temiz(ad) + (ayrinti != null && ayrinti !== '' ? '/' + temiz(ayrinti) : '') + '/';
        if (gorulen[yol]) return;
        gorulen[yol] = 1;
        kuyruk.push(yol);
        window.va('pageview', {});
      } catch (_) {}
    },
    sayfa: function () { try { window.va('pageview', {}); } catch (_) {} },
    temiz: temiz
  };

  if (window.SAYAC_HASH) addEventListener('hashchange', function () { S.sayfa(); });

  // Görünür süre
  var sn = 0, esik = [[60, 'sure-1dk'], [300, 'sure-5dk'], [900, 'sure-15dk']];
  setInterval(function () {
    if (document.hidden || !esik.length) return;
    sn += 15;
    if (sn >= esik[0][0]) S.olay(esik.shift()[1]);
  }, 15000);

  // İlk ses / video oynatma
  document.addEventListener('play', function (ev) {
    S.olay(ev.target && ev.target.tagName === 'VIDEO' ? 'izledi' : 'dinledi');
  }, true);

  // data-sayac ve dış bağlantılar
  document.addEventListener('click', function (ev) {
    var t = ev.target;
    if (!t || !t.closest) return;
    var isaret = t.closest('[data-sayac]');
    if (isaret) S.olay(isaret.getAttribute('data-sayac'));
    var a = t.closest('a[href]');
    if (a && /^https?:/.test(a.href) && a.host !== location.host) {
      S.olay('dis-baglanti', a.hostname.replace(/^(www|m|l)\./, '').split('.')[0]);
    }
  }, true);
})();
