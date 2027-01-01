/* İlmek İlmek Maarif — İlmek 8–14, örnek ders, dünya tablosu, sözlük, son sınav */
(function () {
  'use strict';
  var U = window.MU; if (!U) return;
  var $ = U.$, $$ = U.$$, esc = U.esc, W = U.W, MV = U.MV, tikla = U.tikla, canli = U.canli, sec = U.sec, sakin = U.sakin;
  var EK = MV.ek || {};
  function cipler(liste, ek) {
    return '<div class="cipler">' + liste.map(function (x) { return '<span class="cip"' + (ek || '') + '>' + esc(x) + '</span>'; }).join('') + '</div>';
  }
  function maddeler(liste) { return '<ol class="maddeler">' + liste.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol>'; }
  function trk(s) { return String(s).toLocaleLowerCase('tr'); }

  /* ================= İLMEK 8 ================= */
  W.sdb = function (el) {
    var S = EK.sdb || [], M = MV.sdbMeta || {}, G = MV.sdbGruplar || [];
    var kisa = function (a) { return a.replace(/\s*\(.*\)/, '').replace(/ Becerisi$/, ''); };
    var xs = [32, 200, 368], ys = [112, 166, 220], sira = { SDB1: 0, SDB3: 1, SDB2: 2 };
    var svg = '<svg viewBox="0 0 520 380" role="group" aria-label="Sosyal-duygusal öğrenme becerileri şeması">' +
      '<circle class="alan" cx="185" cy="190" r="168" fill="#C9A24B" stroke="#C9A24B"/><circle class="alan" cx="335" cy="190" r="168" fill="#C4472F" stroke="#C4472F"/>' +
      '<text class="bas" x="104" y="76" text-anchor="middle" fill="#7A5A12">Benlik</text><text class="bas" x="416" y="76" text-anchor="middle" fill="#8E2F1E">Sosyal Yaşam</text>' +
      '<text class="bas" x="260" y="292" text-anchor="middle" fill="#0B1F33">Ortak / Birleşik</text>';
    S.forEach(function (s, i) {
      var g = s.k.slice(0, 4), n = +s.k.slice(5) - 1, x = xs[sira[g]], y = ys[n], l = U.satirlar(kisa(s.a), 15);
      svg += '<g class="dugum" data-i="' + i + '" aria-label="' + esc(s.a) + '"><rect x="' + x + '" y="' + y + '" width="120" height="42" rx="10"/>' +
        U.metinSvg(x + 60, y + 22, l, 14) + '</g>';
    });
    svg += '</svg>';
    el.innerHTML = '<div class="sdbw">' + svg + '<div class="panel" aria-live="polite"></div></div>';
    var D = $$('.dugum', el), p = $('.panel', el);
    function goster(i) {
      var s = S[i], m = M[s.k] || {}, g = G.filter(function (x) { return x.kod === s.k.slice(0, 4); })[0] || {};
      sec(D, D[i]);
      p.innerHTML = '<span class="en-et">' + esc(s.k) + ' · ' + esc(m.en || '') + ' · ' + esc(g.ad || '') + '</span><h4 style="font-size:25px;margin:4px 0 0">' + esc(s.a) + '</h4>' +
        '<p class="tanim"><span class="resmi">Resmî metin</span> ' + esc(s.t) + '</p><span class="resmi">Süreç bileşenleri</span><ul class="sbl">' +
        s.sb.map(function (x) { return '<li><span>' + esc(x[0]) + '</span><small>' + x[1] + ' gösterge</small></li>'; }).join('') + '</ul>' +
        '<p style="font-size:14px;color:var(--soft);margin:12px 0 0"><b style="color:var(--cini)">Dünyada:</b> ' + esc(m.casel || '') + '</p>';
      canli(p);
    }
    D.forEach(function (d) { tikla(d, function () { goster(+d.dataset.i); }); });
    goster(2);
  };

  /* ================= İLMEK 9 ================= */
  W.deger = function (el) {
    var D = EK.deger || [], M = MV.degerMeta || {}, A = MV.degerAlanlari || [];
    el.innerHTML = '<div class="degerler">' + A.map(function (a) {
      var L = D.filter(function (d) { return (M[d.k] || {}).alan === a.kod; });
      return '<div class="kol" style="--c:' + a.renk + '"><h4>' + esc(a.ad) + '</h4><p>' + esc(a.hedef) + '</p><div class="cipler">' +
        L.map(function (d) { return '<button type="button" class="cip" data-k="' + d.k + '">' + esc(d.a) + '</button>'; }).join('') + '</div></div>';
    }).join('') + '</div><div class="panel" style="margin-top:16px" aria-live="polite"></div>';
    var C = $$('.cip', el), p = $('.panel', el);
    function goster(k, kaydir) {
      var d = D.filter(function (x) { return x.k === k; })[0], m = M[k] || {};
      var a = A.filter(function (x) { return x.kod === m.alan; })[0] || {};
      sec(C, C.filter(function (c) { return c.dataset.k === k; })[0]);
      var ne = d.alt.reduce(function (t, x) { return t + x.e.length; }, 0);
      p.style.borderLeft = '6px solid ' + (a.renk || 'var(--gold)');
      p.innerHTML = '<span class="en-et">' + esc(d.k) + ' · ' + esc(m.en || '') + ' · ' + esc(a.ad || '') + '</span><h4 style="font-size:28px;margin:4px 0 0">' + esc(d.a) + '</h4>' +
        '<p class="tanim"><span class="resmi">Resmî metin</span> ' + esc(d.t) + '</p><p style="font-size:14px;color:var(--soft);margin:0 0 6px">' + d.alt.length + ' alt boyut, ' + ne +
        ' eylem. Bir alt boyuta dokunun.</p>' + d.alt.map(function (x, i) {
          return '<details class="alt"' + (i === 0 ? ' open' : '') + '><summary><span><span class="en-et" style="margin-right:8px">' + esc(x.k) + '</span>' + esc(x.a) + '</span></summary><ul class="eylemler">' +
            x.e.map(function (e) { return '<li>' + esc(e) + '</li>'; }).join('') + '</ul></details>';
        }).join('');
      canli(p);
      if (kaydir) p.scrollIntoView({ behavior: sakin ? 'auto' : 'smooth', block: 'nearest' });
    }
    C.forEach(function (c) { c.addEventListener('click', function () { goster(c.dataset.k, true); }); });
    goster('D9');
  };
  W.yaklasimlar = function (el) { el.innerHTML = cipler(EK.yaklasim || [], ' style="font-size:13.5px;padding:5px 12px"'); };

  /* ================= İLMEK 10 ================= */
  W.sistem = function (el) {
    el.innerHTML = (MV.sistem || []).map(function (s, i) {
      return '<details class="alt" style="background:var(--card);border:1px solid var(--line)"' + (i === 0 ? ' open' : '') + '><summary><span><span class="en-et" style="margin-right:10px">' + (i + 1) +
        '</span>' + esc(s.ad) + '</span></summary><ol class="eylemler" style="color:var(--ink)">' + s.sb.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol></details>';
    }).join('');
  };
  W.matris = function (el) {
    var O = EK.ob || [], M = MV.obMeta || {}, ad = {};
    O.forEach(function (o) { o.b.forEach(function (b) { ad[b.k] = b.a; }); });
    function hucre(L, d) { return '<td data-d="' + d + '">' + (L || []).map(function (k) { return '<span>' + esc(ad[k] || k) + '</span>'; }).join('') + '</td>'; }
    el.innerHTML = '<table class="matris"><thead><tr><th>Okuryazarlık</th><th>Farkındalık<small>awareness</small></th><th>İşlevsellik<small>functionality</small></th><th>Eylemsellik<small>action</small></th></tr></thead><tbody>' +
      O.map(function (o, i) {
        var m = M[o.k] || {};
        return '<tr data-i="' + i + '" style="--c:' + (m.renk || '#1C9A9A') + '"><td>' + esc(o.a) + '<span class="en-et" style="padding:4px 0 0;font-family:var(--sans)">' + esc(m.en || '') + '</span></td>' +
          hucre(m.F, 'Farkındalık') + hucre(m.I, 'İşlevsellik') + hucre(m.E, 'Eylemsellik') + '</tr>';
      }).join('') + '</tbody></table><div class="panel" style="margin-top:14px" aria-live="polite"></div>';
    var R = $$('tbody tr', el), p = $('.panel', el);
    function goster(i, kaydir) {
      var o = O[i], m = M[o.k] || {}; sec(R, R[i]);
      p.style.borderLeft = '6px solid ' + (m.renk || 'var(--tq)');
      p.innerHTML = '<span class="en-et">' + esc(o.k) + ' · ' + esc(m.en || '') + '</span><h4 style="font-size:26px;margin:4px 0 8px">' + esc(o.a) + '</h4><span class="resmi">Bütünleşik beceriler ve süreç bileşenleri</span>' +
        '<div class="izgara iz2" style="margin-top:10px;gap:10px">' + o.b.map(function (b) {
          return '<div class="bb" style="margin:0"><b><span class="en-et" style="margin-right:8px">' + esc(b.k) + '</span>' + esc(b.a) + '</b><ol>' + b.sb.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol></div>';
        }).join('') + '</div><p style="font-size:14px;color:var(--soft);margin:12px 0 0"><b style="color:var(--cini)">Dünyada:</b> ' + esc(m.dunya || '') + '</p>' +
        (m.not ? '<p style="font-size:13px;color:var(--soft);margin:6px 0 0">Not: ' + esc(m.not) + '</p>' : '');
      canli(p);
      if (kaydir) p.scrollIntoView({ behavior: sakin ? 'auto' : 'smooth', block: 'nearest' });
    }
    R.forEach(function (r) { tikla(r.firstChild, function () { goster(+r.dataset.i, true); }); });
    goster(4);
  };

  /* ================= İLMEK 11 ================= */
  W.izle = function (el) {
    var k = MV.kb2.filter(function (x) { return x.kod === 'KB2.8'; })[0];
    var G = [
      'Elif henüz neyi merak ettiğini söyleyemiyor. Merakı uyandıracak bir durumla başlayın: bir fotoğraf, şaşırtan bir sayı, okuldan bir gözlem.',
      'Konusu belli, ama merakını soruya dökemiyor. Soru köklerini birlikte çalışın: Neden? Nasıl? Ne kadar? Ya öyle olmasaydı?',
      'Soruları hazır, bilgi toplamakta zorlanıyor. Nereye bakacağını gösterin: gözlem, ölçüm, kaynak kişi, güvenilir bir yayın.',
      'Bilgi topluyor, ama doğruluğunu tartmıyor. İki kaynağı yan yana koydurun: Hangisi neye dayanıyor?',
      'Elinde güvenilir bilgi var, sonuca varamıyor. “Bütün bunlar bize ne söylüyor?” sorusuyla çıkarıma yönlendirin.'
    ];
    el.innerHTML = '<div class="kart"><div class="izle"><div><span class="resmi">KB2.8 Sorgulama · süreç bileşenleri</span><div style="margin-top:10px">' +
      k.sb.map(function (s, i) { return '<label><input type="checkbox" data-i="' + i + '"' + (i < 2 ? ' checked' : '') + '><span>' + esc(s) + '</span></label>'; }).join('') +
      '</div></div><div class="geri"><h4>Öğretmenin geri bildirimi nereye gidecek?</h4><p aria-live="polite"></p><div class="cubuk"><i></i></div>' +
      '<p style="font:500 13px var(--sans);color:rgba(255,255,255,.65);margin-top:10px" data-s></p></div></div></div>';
    var I = $$('input', el), p = $('.geri p', el), c = $('.cubuk i', el), s = $('[data-s]', el);
    function ciz() {
      var n = I.filter(function (x) { return x.checked; }).length, ilk = -1;
      I.forEach(function (x, i) { if (!x.checked && ilk < 0) ilk = i; });
      p.textContent = ilk < 0 ? 'Beş adımın beşi de tamam. Elif sorgulayabiliyor; sırada daha zengin bir konu var.' : G[ilk];
      c.style.width = (n / I.length * 100) + '%';
      s.textContent = ilk < 0 ? 'Süreç tamamlandı.' : 'Takıldığı adım: ' + (ilk + 1) + '. ' + k.sb[ilk];
    }
    I.forEach(function (x) { x.addEventListener('change', ciz); });
    ciz();
  };
  W.kanitlar = function (el) { el.innerHTML = cipler(MV.kanitlar || []); };
  W.olcme = function (el) { el.innerHTML = maddeler(MV.olcmeIlkeleri || []); };

  /* ================= İLMEK 12 ================= */
  W.ilkeler = function (el) { el.innerHTML = maddeler(MV.ogrenmeIlkeleri || []); };
  W.akis = function (el) {
    var A = MV.yasantiAkisi || [];
    el.innerHTML = '<div class="akis">' + A.map(function (a, i) { return '<button type="button" data-i="' + i + '" data-n="' + (i + 1) + '">' + esc(a.ad) + '</button>'; }).join('') +
      '</div><div class="panel" aria-live="polite"></div>';
    var B = $$('.akis button', el), p = $('.panel', el);
    function goster(i) {
      var a = A[i];
      B.forEach(function (b, j) { b.classList.toggle('sec', j === i); b.classList.toggle('gecti', j < i); });
      p.innerHTML = '<span class="en-et">' + esc(a.en) + '</span><h4 style="font-size:28px;margin:4px 0">' + esc(a.ad) + '</h4>' +
        '<p style="font:italic 500 20px var(--serif);color:var(--gold2);margin:0 0 10px">' + esc(a.soru) + '</p><p style="font-size:16px"><span class="resmi">Resmî metin</span> ' + esc(a.tanim) + '</p>' +
        (a.adimlar ? '<ol style="padding-left:20px;font-size:15px;margin:0 0 12px">' + a.adimlar.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol>' : '') +
        '<p style="font-size:15px;color:rgba(255,255,255,.82)">' + esc(a.ayrinti) + '</p><p style="font-size:14px;color:rgba(255,255,255,.65);margin:0"><b style="color:var(--tq2)">Dünyada:</b> ' + esc(a.dunya) + '</p>' +
        (i < A.length - 1 ? '<p style="margin:16px 0 0"><button type="button" class="dgm ana kucuk" data-ileri>Sonraki durak →</button></p>' : '');
      canli(p);
      var ileri = $('[data-ileri]', p); if (ileri) ileri.addEventListener('click', function () { goster(i + 1); });
    }
    B.forEach(function (b) { b.addEventListener('click', function () { goster(+b.dataset.i); }); });
    goster(0);
  };
  W.yak = function (el) {
    el.innerHTML = '<div class="yak">' + (MV.yaklasimlar || []).map(function (y) {
      return '<div class="kart"><span class="en-et">' + esc(y.en) + '</span><h4>' + esc(y.ad) + '</h4><p><span class="resmi">Resmî metin</span> ' + esc(y.tanim) + '</p>' +
        '<p style="font-size:13.5px">' + esc(y.ayrinti) + '</p><p style="font-size:12.5px">Alanyazında: ' + esc(y.kim) + '</p><div class="orn">' + esc(y.ornek) + '</div></div>';
    }).join('') + '</div>';
  };
  W.ortam = function (el) {
    el.innerHTML = '<div class="izgara iz5">' + (MV.ortamlar || []).map(function (o) {
      return '<div class="kart" style="padding:16px"><h4 style="font-size:17px;margin:0 0 8px">' + esc(o[0]) + '</h4><ul style="margin:0;padding-left:18px;font-size:14px;color:var(--soft)">' +
        o[1].map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>';
    }).join('') + '</div>';
  };

  /* ================= İLMEK 13 ================= */
  W.farkilke = function (el) { el.innerHTML = cipler(MV.farkIlkeleri || []); };
  W.ftablo = function (el) {
    var Z = MV.zenginlestirme || {}, D = MV.destekleme || {}, boyutlar = Object.keys(Z), kol = 'z', by = boyutlar[0];
    el.innerHTML = '<div class="sekmeler" data-s="kol"><button type="button" class="sekme" data-k="z">Zenginleştirme<small>enrichment · ileri gidebilen için</small></button>' +
      '<button type="button" class="sekme" data-k="d">Destekleme<small>support · zamana ve tekrara ihtiyaç duyan için</small></button></div>' +
      '<div class="cipler" style="margin-bottom:14px">' + boyutlar.map(function (b) { return '<button type="button" class="cip" data-b="' + esc(b) + '">' + esc(b) + '</button>'; }).join('') +
      '</div><div class="ftablo" aria-live="polite"></div>';
    var K = $$('.sekme', el), B = $$('.cip', el), t = $('.ftablo', el);
    function ciz() {
      sec(K, K.filter(function (x) { return x.dataset.k === kol; })[0]); sec(B, B.filter(function (x) { return x.dataset.b === by; })[0]);
      if (kol === 'z') {
        t.innerHTML = (Z[by] || []).map(function (r) { return '<div class="sat"><b>' + esc(r[0]) + '</b><span>' + esc(r[1]) + '</span></div>'; }).join('');
      } else {
        t.innerHTML = '<div class="sat cift bas"><span>Öğrenme İçin Evrensel Tasarım İlkeleri</span><span>Bireyselleştirme Ögeleri</span></div>' +
          (D[by] || []).map(function (r) { return '<div class="sat cift"><span>' + esc(r[0]) + '</span><span>' + esc(r[1]) + '</span></div>'; }).join('');
      }
      canli(t);
    }
    K.forEach(function (x) { x.addEventListener('click', function () { kol = x.dataset.k; ciz(); }); });
    B.forEach(function (x) { x.addEventListener('click', function () { by = x.dataset.b; ciz(); }); });
    ciz();
  };

  /* ================= İLMEK 14 ================= */
  W.pde = function (el) {
    el.innerHTML = '<div class="izgara iz5">' + (MV.programDisi || []).map(function (o) {
      return '<div class="kart" style="padding:16px"><h4 style="font-size:17px;margin:0 0 8px">' + esc(o.ad) + '</h4><p style="margin:0;font-size:14px;color:var(--soft)">' + esc(o.metin) + '</p></div>';
    }).join('') + '</div>';
  };
  W.yansitma = function (el) {
    el.innerHTML = '<p style="font:700 11px var(--sans);letter-spacing:.14em;text-transform:uppercase;color:var(--soft);margin:18px 0 8px">Yansıtmada yararlanılabilecek kaynaklar</p>' +
      cipler(MV.yansitmaKaynaklari || [], ' style="font-size:13.5px;padding:5px 12px"');
  };
  W.anatomi = function (el) {
    var P = MV.programYapisi || [];
    el.innerHTML = '<div class="sekmeler"><button type="button" class="sekme sec" data-m="d">Süreç detaylı yapı<small>tüm sürece rehberlik eder</small></button>' +
      '<button type="button" class="sekme" data-m="e">Esnek yapı<small>yaşantı ve ölçmeyi öğretmene bırakır</small></button></div>' +
      '<div class="anatomi"><div class="kagit">' + P.map(function (x, i) { return '<button type="button" class="sat' + (x.esnek ? '' : ' yok') + '" data-i="' + i + '"><i></i>' + esc(x.ad) + '</button>'; }).join('') +
      '</div><div class="panel" aria-live="polite"></div></div>';
    var kap = $('.anatomi', el), S = $$('.sat', el), M = $$('.sekme', el), p = $('.panel', el);
    function goster(i) {
      var x = P[i]; sec(S, S[i]);
      p.innerHTML = '<span class="en-et">Bileşen ' + (i + 1) + ' / ' + P.length + (x.esnek ? '' : ' · esnek yapıda öğretmene bırakılır') + '</span><h4 style="font-size:25px;margin:4px 0 0">' + esc(x.ad) + '</h4>' +
        '<p class="tanim"><span class="resmi">Resmî metin</span> ' + esc(x.tanim) + '</p>' + (x.not ? '<div class="gunluk">' + esc(x.not) + '</div>' : '') +
        (x.alt ? '<ul class="altlar">' + x.alt.map(function (a) { return '<li><b>' + esc(a[0]) + '</b>' + esc(a[1]) + '</li>'; }).join('') + '</ul>' : '');
      canli(p);
    }
    S.forEach(function (s) { s.addEventListener('click', function () { goster(+s.dataset.i); }); });
    M.forEach(function (m) { m.addEventListener('click', function () { sec(M, m); kap.classList.toggle('esnek', m.dataset.m === 'e'); }); });
    goster(8);
  };

  /* ================= BİR DERS ================= */
  var IP = { bilgi: '#F1E6CE', beceri: '#2DB5B0', egilim: '#D9B45C', deger: '#D9593F' };
  var IPAD = { bilgi: 'Bilgi', beceri: 'Beceri', egilim: 'Eğilim', deger: 'Değer', hepsi: 'Dört iplik birlikte' };
  W.ders = function (el) {
    var D = MV.ornekDers, A = D.adimlar, n = A.length, acik = 0;
    var svg = '<svg viewBox="0 0 300 410" role="img" aria-label="Her adımda bir sıra daha dokunan kilim"><rect x="14" y="10" width="272" height="14" rx="4" fill="#8A5A2B"/><rect x="14" y="386" width="272" height="14" rx="4" fill="#8A5A2B"/>' +
      '<rect x="14" y="10" width="12" height="390" rx="4" fill="#6E4520"/><rect x="274" y="10" width="12" height="390" rx="4" fill="#6E4520"/>';
    for (var x = 42; x <= 258; x += 12) svg += '<line x1="' + x + '" y1="24" x2="' + x + '" y2="386" stroke="#F1E6CE" stroke-width="1" opacity=".28"/>';
    A.forEach(function (a, i) {
      var y = 346 - i * 40, ic = '';
      if (a.iplik === 'hepsi') {
        ['bilgi', 'beceri', 'egilim', 'deger'].forEach(function (k, j) { for (var q = 0; q < 3; q++) ic += '<rect x="' + (36 + (q * 4 + j) * 19) + '" y="' + y + '" width="19" height="36" fill="' + IP[k] + '"/>'; });
      } else { ic = '<rect x="36" y="' + y + '" width="228" height="36" fill="' + IP[a.iplik] + '"/>'; }
      var z = 'M36 ' + (y + 28);
      for (var k = 1; k <= 12; k++) z += 'L' + (36 + k * 19) + ' ' + (y + (k % 2 ? 8 : 28));
      ic += '<path d="' + z + '" fill="none" stroke="#0B1F33" stroke-width="2.2" opacity=".55"/>';
      for (var d = 0; d < 6; d++) ic += '<rect x="' + (51.5 + d * 38) + '" y="' + (y + 24) + '" width="7" height="7" transform="rotate(45 ' + (55 + d * 38) + ' ' + (y + 27.5) + ')" fill="#0B1F33" opacity=".5"/>';
      svg += '<g class="sira" data-i="' + i + '" style="transform-box:fill-box;transform-origin:left center">' + ic + '</g>';
    });
    svg += '</svg>';
    el.innerHTML = '<h3 class="gor" style="font-size:clamp(24px,3vw,34px);margin:8px 0 22px">' + esc(D.baslik) + '</h3><div class="ders"><div class="tezgah">' + svg +
      '<div class="lejant">' + Object.keys(IP).map(function (k) { return '<span><i style="background:' + IP[k] + '"></i>' + IPAD[k] + '</span>'; }).join('') + '</div>' +
      '<p style="margin:14px 0 0;display:flex;gap:8px;flex-wrap:wrap"><button type="button" class="dgm ana kucuk" data-a="ileri">İlk sırayı doku →</button><button type="button" class="dgm cizgi kucuk" data-a="bas">Baştan</button></p>' +
      '<p style="font:italic 500 17px var(--serif);color:var(--gold2);margin:12px 0 0;min-height:52px" data-a="son" aria-live="polite"></p></div><div>' +
      A.map(function (a, i) {
        var c = a.iplik === 'hepsi' ? '#E9D59A' : IP[a.iplik];
        return '<div class="dadim" data-i="' + i + '" style="--c:' + c + '"><small>' + (i + 1) + ' · ' + esc(a.bilesen) + ' · ' + IPAD[a.iplik] + '</small><h4>' + esc(a.metin) + '</h4><span class="soru">' + esc(a.kisa) +
          '</span><div class="gov">' + (a.liste && a.liste.length ? '<ul>' + a.liste.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' : '') +
          (a.not ? '<p class="not">' + esc(a.not) + '</p>' : '') + '</div></div>';
      }).join('') + '</div></div>';
    var R = $$('.sira', el), K = $$('.dadim', el), ileri = $('[data-a=ileri]', el), son = $('[data-a=son]', el);
    function ciz(kaydir) {
      R.forEach(function (r, i) { r.classList.toggle('acik', i < acik); });
      K.forEach(function (k, i) { k.classList.toggle('acik', i < acik); });
      ileri.textContent = acik === 0 ? 'İlk sırayı doku →' : acik >= n ? 'Kilim tamam ✓' : 'Sonraki sıra → (' + (acik + 1) + '/' + n + ')';
      ileri.disabled = acik >= n;
      son.textContent = acik >= n ? 'Sekiz sıra, dört iplik, tek kilim. Bir ders böyle dokunur.' : '';
      if (kaydir && acik > 0 && window.innerWidth > 980) K[acik - 1].scrollIntoView({ behavior: sakin ? 'auto' : 'smooth', block: 'center' });
    }
    ileri.addEventListener('click', function () { if (acik < n) { acik++; ciz(true); } });
    $('[data-a=bas]', el).addEventListener('click', function () { acik = 0; ciz(false); });
    K.forEach(function (k) { tikla(k, function () { var i = +k.dataset.i + 1; if (i > acik) { acik = i; ciz(false); } }); });
    ciz(false);
  };

  /* ================= DÜNYA ================= */
  W.dunya = function (el) {
    el.innerHTML = '<div class="dtablo"><div class="bas"><span>Maarif Modeli\'nde</span><span>Dünyadaki akrabası</span><span>Bize özgü olan</span></div>' +
      (MV.dunyaTablo || []).map(function (r, i) {
        return '<div class="sat gor' + (i % 3 ? ' g' + (i % 3 + 1) : '') + '"><div><b>' + esc(r[0]) + '</b><span>' + esc(r[1]) + '</span></div><div>' + esc(r[2]) + '</div><div>' + esc(r[3]) + '</div></div>';
      }).join('') + '</div>';
  };

  /* ================= SÖZLÜK ================= */
  W.sozluk = function (el) {
    var T = [], var_ = {};
    function ekle(ad, en, tanim, bolum, tur) {
      var k = trk(ad); if (var_[k] || !ad) return; var_[k] = 1;
      T.push({ ad: ad, en: en || '', tanim: tanim || '', bolum: bolum, tur: tur });
    }
    (MV.sozluk || []).forEach(function (s) { ekle(s[0], s[1], s[2], s[3], 'Kavram'); });
    (MV.butunlukler || []).forEach(function (b) { ekle(b.ad, b.en, b.metin, 'profil', 'Kavram'); });
    (MV.bilgiTurleri || []).forEach(function (b) { ekle(b.ad, b.en, b.tanim, 'cikti', 'Kavram'); });
    (MV.profil || []).forEach(function (p) { ekle(p.ad + ' (öğrenci profili)', p.en, 'Bileşenleri: ' + p.alt.map(function (a) { return a[0]; }).join(', ') + '.', 'profil', 'Profil'); });
    (MV.kb2 || []).forEach(function (k) {
      ekle(k.ad, k.en, k.tanim, 'kavramsal', 'Beceri');
      (k.altlar || []).forEach(function (a) { ekle(a.ad, a.en, a.tanim, 'kavramsal', 'Beceri'); });
    });
    (MV.kb3 || []).forEach(function (k) { ekle(k.ad, k.en, k.tanim, 'kavramsal', 'Beceri'); });
    (MV.egilimler || []).forEach(function (g) {
      ekle(g.ad, g.en, g.tanim, 'egilim', 'Eğilim');
      g.liste.forEach(function (e) { ekle(e.ad + (var_[trk(e.ad)] ? ' (eğilim)' : ''), e.en, e.tanim, 'egilim', 'Eğilim'); });
    });
    (EK.sdb || []).forEach(function (s) { ekle(s.a, (MV.sdbMeta[s.k] || {}).en, s.t, 'sdb', 'Sosyal-duygusal'); });
    (EK.deger || []).forEach(function (d) { ekle(d.a + (var_[trk(d.a)] ? ' (değer)' : ''), (MV.degerMeta[d.k] || {}).en, d.t, 'ede', 'Değer'); });
    (EK.ob || []).forEach(function (o) {
      ekle(o.a, (MV.obMeta[o.k] || {}).en, 'Bütünleşik becerileri: ' + o.b.map(function (b) { return b.a; }).join('; ') + '.', 'ob', 'Okuryazarlık');
    });
    T.sort(function (a, b) { return a.ad.localeCompare(b.ad, 'tr'); });
    var turler = ['Hepsi', 'Kavram', 'Beceri', 'Eğilim', 'Değer', 'Sosyal-duygusal', 'Okuryazarlık', 'Profil'], tur = 'Hepsi', q = '', liste = T, ei = 0, ezber = false, tumu = false, ILK = 18;

    el.innerHTML = '<div class="ara"><input type="search" placeholder="Türkçe ya da İngilizce ara: örneğin “eğilim” ya da “reasoning”" aria-label="Sözlükte ara">' +
      '<button type="button" class="dgm koyu kucuk" data-a="ezber">Ezber kartları</button></div><div class="cipler" style="margin-bottom:8px">' +
      turler.map(function (t) { return '<button type="button" class="cip" data-t="' + t + '">' + t + '</button>'; }).join('') +
      '</div><p style="font-size:13.5px;color:var(--soft)" data-a="say" aria-live="polite"></p><div data-a="govde"></div>';
    var inp = $('input', el), C = $$('.cip', el), say = $('[data-a=say]', el), g = $('[data-a=govde]', el), ez = $('[data-a=ezber]', el);
    function kart(t) {
      var bag = t.bolum && document.getElementById(t.bolum) ? '<a href="#' + t.bolum + '">İlmeğe git →</a>' : '';
      return '<div class="soz"><span class="tur">' + t.tur + '</span><b>' + esc(t.ad) + '</b><span class="en-et">' + esc(t.en) + '</span>' + esc(t.tanim) + ' ' + bag + '</div>';
    }
    function ezberCiz() {
      if (!liste.length) { g.innerHTML = '<p>Bu süzgeçte kart yok.</p>'; return; }
      ei = (ei + liste.length) % liste.length; var t = liste[ei];
      g.innerHTML = '<div class="ezber"><div class="cevir"><button type="button"><span class="yuz on"><h4>' + esc(t.ad) + '</h4><p>İngilizcesini ve tanımını söyleyin, sonra dokunup çevirin.</p></span>' +
        '<span class="yuz arka"><span class="en-et" style="font-size:16px;margin-bottom:10px">' + esc(t.en) + '</span><span>' + esc(t.tanim.length > 330 ? t.tanim.slice(0, 327) + '…' : t.tanim) + '</span></span></button></div>' +
        '<p style="display:flex;gap:8px;justify-content:center;margin:16px 0 0;flex-wrap:wrap"><button type="button" class="dgm acikc kucuk" data-e="-1">← Önceki</button><span style="align-self:center;font-size:14px;color:var(--soft)">' + (ei + 1) + ' / ' + liste.length +
        '</span><button type="button" class="dgm koyu kucuk" data-e="1">Sonraki →</button><button type="button" class="dgm acikc kucuk" data-e="k">Karıştır</button></p></div>';
      var b = $('.cevir button', g); b.addEventListener('click', function () { b.classList.toggle('don'); });
      $$('[data-e]', g).forEach(function (x) {
        x.addEventListener('click', function () {
          if (x.dataset.e === 'k') { liste = liste.slice().sort(function () { return Math.random() - 0.5; }); ei = 0; } else ei += +x.dataset.e;
          ezberCiz();
        });
      });
    }
    function ciz() {
      sec(C, C.filter(function (c) { return c.dataset.t === tur; })[0]);
      var s = trk(q.trim());
      liste = T.filter(function (t) { return (tur === 'Hepsi' || t.tur === tur) && (!s || trk(t.ad + ' ' + t.en + ' ' + t.tanim).indexOf(s) > -1); });
      say.textContent = liste.length + ' kavram';
      ez.textContent = ezber ? 'Listeye dön' : 'Ezber kartları';
      if (ezber) { ei = 0; ezberCiz(); return; }
      var kisa = !tumu && !s && tur === 'Hepsi' && liste.length > ILK;
      g.innerHTML = liste.length ? '<div class="sozluk">' + (kisa ? liste.slice(0, ILK) : liste).map(kart).join('') + '</div>' +
        (kisa ? '<p style="text-align:center;margin:18px 0 0"><button type="button" class="dgm koyu kucuk" data-a="tumu">Tümünü göster (' + liste.length + ' kavram)</button></p>' : '')
        : '<p>Aradığınız kavram bulunamadı. Başka bir kelimeyle deneyin.</p>';
      var tb = $('[data-a=tumu]', g); if (tb) tb.addEventListener('click', function () { tumu = true; ciz(); });
    }
    inp.addEventListener('input', function () { q = inp.value; ciz(); });
    C.forEach(function (c) { c.addEventListener('click', function () { tur = c.dataset.t; ciz(); }); });
    ez.addEventListener('click', function () { ezber = !ezber; ciz(); });
    ciz();
  };

  /* ================= SON SINAV ================= */
  function konfeti() {
    if (sakin) return;
    var k = document.createElement('div'); k.className = 'konfeti';
    var R = ['#C9A24B', '#1C9A9A', '#C4472F', '#E9D59A', '#7FD6CF', '#F1E6CE'];
    for (var i = 0; i < 70; i++) {
      var p = document.createElement('i');
      p.style.left = Math.random() * 100 + '%'; p.style.background = R[i % R.length];
      p.style.animationDuration = (2.4 + Math.random() * 2.2) + 's'; p.style.animationDelay = (Math.random() * 0.8) + 's';
      p.style.transform = 'rotate(' + Math.random() * 360 + 'deg)';
      k.appendChild(p);
    }
    document.body.appendChild(k); setTimeout(function () { k.remove(); }, 6000);
  }
  W.icazet = function (el) {
    var B = MV.bolumler || [], S = MV.sorular || {}, ESIK = 12;
    function sec1(a) { return a[Math.floor(Math.random() * a.length)]; }
    function hazirla() {
      var L = [], kalan = [];
      B.forEach(function (b) {
        var q = (S[b.id] || []).slice(); if (!q.length) return;
        var i = Math.floor(Math.random() * q.length); L.push({ q: q[i], b: b }); q.splice(i, 1);
        q.forEach(function (x) { kalan.push({ q: x, b: b }); });
      });
      if (kalan.length) L.push(sec1(kalan));
      return L.sort(function () { return Math.random() - 0.5; });
    }
    function giris() {
      var en = U.depo.al('mm-enyuksek', 0);
      el.innerHTML = '<div style="text-align:center;margin-top:26px"><button type="button" class="dgm ana" data-a="bas">Sınava başla</button>' +
        (en ? '<p style="font-size:14px;color:rgba(255,255,255,.65);margin-top:14px">En yüksek puanınız: ' + en + ' / 15</p>' : '') + '</div>';
      $('[data-a=bas]', el).addEventListener('click', baslat);
    }
    function baslat() {
      var L = hazirla(), i = 0, puan = 0, yanlis = [];
      function soru() {
        var x = L[i], q = x.q;
        el.innerHTML = '<div class="sinav" style="max-width:760px;margin:26px auto 0;color:var(--ink)"><div class="cubuk" style="background:var(--line);margin:0 0 14px"><i style="width:' + (i / L.length * 100) + '%"></i></div>' +
          '<span class="en-et">Soru ' + (i + 1) + ' / ' + L.length + ' · İlmek ' + x.b.no + ': ' + esc(x.b.ad) + '</span><div class="soru" style="margin-top:8px"><p>' + esc(q.s) + '</p><div class="secenekler">' +
          q.c.map(function (c, j) { return '<button type="button" data-j="' + j + '">' + esc(c) + '</button>'; }).join('') + '</div><p class="acikla" hidden></p></div>' +
          '<div class="ilmekat"><button type="button" class="dgm koyu kucuk" data-a="ileri" hidden>' + (i === L.length - 1 ? 'Sonucu gör' : 'Sonraki soru →') + '</button></div></div>';
        var Bt = $$('.secenekler button', el), a = $('.acikla', el), ileri = $('[data-a=ileri]', el);
        Bt.forEach(function (b) {
          b.addEventListener('click', function () {
            var d = +b.dataset.j === q.d;
            Bt.forEach(function (z) { z.disabled = true; }); Bt[q.d].classList.add('dogru');
            if (d) puan++; else { b.classList.add('yanlis'); yanlis.push(x.b); }
            a.textContent = q.a; a.hidden = false; ileri.hidden = false; ileri.focus({ preventScroll: true });
          });
        });
        ileri.addEventListener('click', function () { i++; if (i < L.length) soru(); else sonuc(); });
        canli(el.firstChild);
      }
      function sonuc() {
        var gecti = puan >= ESIK, en = U.depo.al('mm-enyuksek', 0);
        if (puan > en) U.depo.koy('mm-enyuksek', puan);
        var tekrar = [], gor = {};
        yanlis.forEach(function (b) { if (!gor[b.id]) { gor[b.id] = 1; tekrar.push(b); } });
        el.innerHTML = '<div class="belge" style="text-align:center">' + (gecti ? '<img src="img/20-icazet.webp" alt="Tamamlanmış küçük bir kilimin üzerinde mühürlü, püsküllü bir belge" width="1200" height="800" style="border-radius:8px;margin-bottom:18px">' : '') +
          '<div class="ustyazi" style="justify-content:center;color:#7A5A12">İlmek İlmek Maarif</div><h3 style="margin-top:10px">' + (gecti ? 'Kilim tamamlandı' : 'Birkaç ilmek kaldı') + '</h3>' +
          '<div class="puan">' + puan + ' / ' + L.length + '</div><p style="font:500 18px/1.5 var(--serif);max-width:520px;margin:0 auto 14px">' +
          (gecti ? 'Türkiye Yüzyılı Maarif Modeli\'nin kavramlarını, aralarındaki bağlarla birlikte biliyorsunuz. Şimdi sıra anlatmakta: bildiğini paylaşmak da profilin bir parçası.'
            : 'On ikiye ulaşmak için şu ilmeklere bir kez daha bakın; sonra yeniden deneyin.') + '</p>' +
          (tekrar.length ? '<div class="cipler" style="justify-content:center;margin-bottom:16px">' + tekrar.map(function (b) { return '<a class="cip" href="#' + b.id + '">İlmek ' + b.no + ': ' + esc(b.ad) + '</a>'; }).join('') + '</div>' : '') +
          '<p style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin:0"><button type="button" class="dgm koyu kucuk" data-a="yine">Yeni sorularla dene</button><a class="dgm acikc kucuk" href="#sozluk">Sözlüğe dön</a></p></div>';
        $('[data-a=yine]', el).addEventListener('click', baslat);
        if (gecti) konfeti();
        canli(el.firstChild);
      }
      soru();
    }
    giris();
  };
})();
