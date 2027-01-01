/* İlmek İlmek Maarif — çekirdek + İlmek 1–7 etkileşimleri */
(function () {
  'use strict';
  var MV = window.MV || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  };
  var W = {};
  var sakin = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var depo = {
    al: function (k, v) { try { var x = localStorage.getItem(k); return x ? JSON.parse(x) : v; } catch (e) { return v; } },
    koy: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* özel kip */ } }
  };
  function tikla(el, fn) {
    el.addEventListener('click', fn);
    if (el.tagName !== 'BUTTON' && el.tagName !== 'A') {
      el.setAttribute('tabindex', '0');
      el.setAttribute('role', 'button');
      el.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fn(e); }
      });
    }
  }
  function canli(el) { el.classList.remove('canli'); void el.offsetWidth; el.classList.add('canli'); }
  function satirlar(ad, n) {
    var k = String(ad).split(/\s+/), out = [], s = '';
    k.forEach(function (w) {
      if (s && (s + ' ' + w).length > n) { out.push(s); s = w; } else { s = s ? s + ' ' + w : w; }
    });
    if (s) out.push(s);
    return out;
  }
  function nokta(cx, cy, r, a) {
    var t = (a - 90) * Math.PI / 180;
    return [+(cx + r * Math.cos(t)).toFixed(1), +(cy + r * Math.sin(t)).toFixed(1)];
  }
  function dilim(cx, cy, r1, r2, a1, a2) {
    var p1 = nokta(cx, cy, r2, a1), p2 = nokta(cx, cy, r2, a2), p3 = nokta(cx, cy, r1, a2), p4 = nokta(cx, cy, r1, a1);
    var b = (a2 - a1) > 180 ? 1 : 0;
    return 'M' + p1 + 'A' + r2 + ' ' + r2 + ' 0 ' + b + ' 1 ' + p2 + 'L' + p3 + 'A' + r1 + ' ' + r1 + ' 0 ' + b + ' 0 ' + p4 + 'Z';
  }
  function metinSvg(x, y, lines, lh, ek) {
    var y0 = y - (lines.length - 1) * lh / 2;
    return '<text x="' + x + '" y="' + y0 + '" text-anchor="middle" dominant-baseline="middle" ' + (ek || '') + '>' +
      lines.map(function (l, i) { return '<tspan x="' + x + '" dy="' + (i ? lh : 0) + '">' + esc(l) + '</tspan>'; }).join('') + '</text>';
  }
  function sec(liste, el) { liste.forEach(function (x) { x.classList.toggle('sec', x === el); }); }

  /* ---------- ilerleme ---------- */
  var ANH = 'mm-ilmekler';
  var tamam = {};
  (depo.al(ANH, []) || []).forEach(function (id) { tamam[id] = 1; });
  var RENK = [['#1C9A9A', '#C9A24B'], ['#C4472F', '#E9D59A'], ['#C9A24B', '#173A5A'], ['#7FD6CF', '#0E6E73']];
  function ilerlemeCiz() {
    var b = MV.bolumler || [], n = 0;
    $$('#dokuma i').forEach(function (i, k) { var t = !!tamam[b[k].id]; i.classList.toggle('tamam', t); if (t) n++; });
    var s = $('#say'); if (s) s.textContent = n + ' / ' + b.length;
    $$('#menuliste a[data-b]').forEach(function (a) { a.classList.toggle('tamam', !!tamam[a.dataset.b]); });
  }
  function ilmekAt(id) {
    tamam[id] = 1; depo.koy(ANH, Object.keys(tamam)); ilerlemeCiz();
  }

  function ustKur() {
    var b = MV.bolumler || [], d = $('#dokuma');
    d.innerHTML = b.map(function (x, i) {
      var c = RENK[i % RENK.length];
      return '<i style="--c1:' + c[0] + ';--c2:' + c[1] + '" title="' + esc(x.no + '. ' + x.ad) + '"></i>';
    }).join('');
    var ml = $('#menuliste');
    ml.innerHTML = '<a href="#giris"><b>↑</b>Giriş</a><a href="#neden"><b>·</b>Neden “ilmek ilmek”?</a><div class="ayrac"></div>' +
      b.map(function (x) { return '<a href="#' + x.id + '" data-b="' + x.id + '"><b>' + x.no + '</b>' + esc(x.ad) + '</a>'; }).join('') +
      '<div class="ayrac"></div><a href="#ders"><b>◆</b>Bir ders, bütün model</a><a href="#dunya"><b>◆</b>Dünyadaki akrabaları</a>' +
      '<a href="#sozluk"><b>◆</b>Sözlük</a><a href="#icazet"><b>◆</b>Kilimi tamamla</a>';
    var cek = $('#cekmece'), perde = $('#perde'), dgm = $('#menudgm');
    function ac(v) {
      cek.classList.toggle('acik', v); perde.classList.toggle('acik', v); dgm.setAttribute('aria-expanded', v ? 'true' : 'false');
      if (v) { var k = $('#menukapat'); if (k) k.focus(); }
    }
    dgm.addEventListener('click', function () { ac(!cek.classList.contains('acik')); });
    $('#menukapat').addEventListener('click', function () { ac(false); });
    perde.addEventListener('click', function () { ac(false); });
    ml.addEventListener('click', function (e) { if (e.target.closest('a')) ac(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') ac(false); });

    var ust = $('#ust'), bekle = false;
    function kay() {
      bekle = false;
      ust.classList.toggle('gorunur', window.scrollY > window.innerHeight * 0.55);
    }
    window.addEventListener('scroll', function () { if (!bekle) { bekle = true; requestAnimationFrame(kay); } }, { passive: true });
    kay();

    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (!e.isIntersecting) return;
          var id = e.target.dataset.bolum, k = b.findIndex(function (x) { return x.id === id; });
          $$('#dokuma i').forEach(function (i, j) { i.classList.toggle('simdi', j === k); });
        });
      }, { rootMargin: '-45% 0px -50% 0px' });
      $$('section.bolum').forEach(function (s) { io.observe(s); });
    }
    ilerlemeCiz();
  }

  function gorunmeKur() {
    var hepsi = $$('.gor');
    if (!('IntersectionObserver' in window) || sakin) { hepsi.forEach(function (e) { e.classList.add('acik'); }); return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('acik'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    hepsi.forEach(function (e) { io.observe(e); });
    window.MU.gozle = function (el) { io.observe(el); };
  }

  function sayilarKur() {
    if (sakin) return;
    $$('#sayilar b[data-say]').forEach(function (b, i) {
      var hedef = +b.dataset.say, t0 = null, sure = 1100 + i * 120;
      b.textContent = '0';
      function adim(t) {
        if (!t0) t0 = t;
        var p = Math.min(1, (t - t0) / sure), e = 1 - Math.pow(1 - p, 3);
        b.textContent = Math.round(hedef * e);
        if (p < 1) requestAnimationFrame(adim);
      }
      setTimeout(function () { requestAnimationFrame(adim); }, 700);
    });
  }

  /* ---------- bölüm sonu üç soru ---------- */
  function sinavKur(el) {
    var id = el.dataset.sinav, sorular = (MV.sorular || {})[id] || [], b = MV.bolumler || [];
    var k = b.findIndex(function (x) { return x.id === id; });
    var sonraki = b[k + 1] ? '#' + b[k + 1].id : '#ders';
    var sonrakiAd = b[k + 1] ? 'İlmek ' + b[k + 1].no + ': ' + b[k + 1].ad : 'Bir ders, bütün model';
    el.className = 'sinav gor';
    el.innerHTML = '<h4><svg width="26" height="26" aria-hidden="true"><use href="#s-ilmek"/></svg>Üç soru</h4>' +
      '<p style="font-size:14.5px;color:var(--soft);margin:0">Üçünü de doğru cevaplayınca ilmek atılır. Yanlışta yeniden deneyebilirsiniz.</p>' +
      sorular.map(function (q, i) {
        return '<div class="soru" data-i="' + i + '"><p>' + (i + 1) + '. ' + esc(q.s) + '</p><div class="secenekler">' +
          q.c.map(function (c, j) { return '<button type="button" data-j="' + j + '">' + esc(c) + '</button>'; }).join('') +
          '</div><p class="acikla" hidden></p></div>';
      }).join('') +
      '<div class="ilmekat"><button type="button" class="dgm koyu" disabled>Bu ilmeği at</button>' +
      '<a class="dgm acikc kucuk" href="' + sonraki + '" hidden>Sıradaki → ' + esc(sonrakiAd) + '</a></div>';
    var dgm = $('.ilmekat button', el), ileri = $('.ilmekat a', el), dogru = 0;
    function bitti() {
      dgm.disabled = true; dgm.classList.add('tamam'); dgm.textContent = 'İlmek atıldı ✓'; ileri.hidden = false;
    }
    if (tamam[id]) bitti();
    $$('.soru', el).forEach(function (sd) {
      var q = sorular[+sd.dataset.i];
      $$('button', sd).forEach(function (bt) {
        bt.addEventListener('click', function () {
          if (+bt.dataset.j === q.d) {
            bt.classList.add('dogru');
            $$('button', sd).forEach(function (x) { x.disabled = true; });
            var a = $('.acikla', sd); a.textContent = q.a; a.hidden = false; canli(a);
            dogru++;
            if (dogru === sorular.length && !tamam[id]) { dgm.disabled = false; dgm.focus({ preventScroll: true }); }
          } else { bt.classList.add('yanlis'); bt.disabled = true; }
        });
      });
    });
    dgm.addEventListener('click', function () { ilmekAt(id); bitti(); });
  }

  /* ================= İLMEK 1 ================= */
  var SELIM_SVG = [
    '<svg viewBox="0 0 54 54"><g fill="none" stroke="#1C9A9A" stroke-width="2.4" stroke-linejoin="round"><path d="M27 5l6.5 15.5L49 27l-15.5 6.5L27 49l-6.5-15.5L5 27l15.5-6.5z"/><circle cx="27" cy="27" r="5" fill="#C9A24B" stroke="none"/></g></svg>',
    '<svg viewBox="0 0 54 54"><path d="M27 46S8 34 8 20.5A10.5 10.5 0 0 1 27 14a10.5 10.5 0 0 1 19 6.5C46 34 27 46 27 46z" fill="none" stroke="#C4472F" stroke-width="2.4" stroke-linejoin="round"/><circle cx="27" cy="25" r="4.5" fill="#C9A24B"/></svg>',
    '<svg viewBox="0 0 54 54"><g fill="none" stroke="#C9A24B" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M27 50V30"/><path d="M27 30c-9 0-13-7-13-17 4 0 7 2 9 5 0-5 2-9 4-12 2 3 4 7 4 12 2-3 5-5 9-5 0 10-4 17-13 17z" fill="rgba(201,162,75,.18)"/><path d="M27 44c-5 0-8-2-10-6M27 40c4 0 7-1 9-4" stroke="#1C9A9A"/></g></svg>'
  ];
  W.selim = function (el) {
    el.innerHTML = '<p class="wbas">Kartlara dokunun.</p><div class="selim">' + MV.selimler.map(function (s, i) {
      return '<button type="button" aria-expanded="false">' + SELIM_SVG[i] + '<h4>' + esc(s.ad) + '</h4><span class="en-et">' + esc(s.en) +
        '</span><p class="ne">' + esc(s.ne) + '</p><p class="ac">' + esc(s.aciklama) + '</p></button>';
    }).join('') + '</div>';
    $$('button', el).forEach(function (b) {
      b.addEventListener('click', function () {
        var a = b.classList.toggle('sec'); b.setAttribute('aria-expanded', a ? 'true' : 'false');
      });
    });
  };

  W.terazi = function (el) {
    var D = MV.dengeler, k = 0;
    el.innerHTML = '<div class="kart"><div class="cipler" style="margin-bottom:18px">' + D.map(function (d, i) {
      return '<button type="button" class="cip" data-i="' + i + '">' + esc(d.a) + ' – ' + esc(d.b) + '</button>';
    }).join('') + '</div><div class="terazi"><svg viewBox="0 0 400 270" role="img" aria-label="İki kefeli terazi">' +
      '<path d="M150 252h100l-14-14h-72z" fill="#C9A24B"/><rect x="196" y="72" width="8" height="170" rx="3" fill="#C9A24B"/>' +
      '<g class="kiris"><rect x="76" y="70" width="248" height="7" rx="3.5" fill="#0F2A43"/></g>' +
      '<circle cx="200" cy="73" r="10" fill="#E9D59A" stroke="#C9A24B" stroke-width="3"/>' +
      '<g class="kefe" data-y="sol"><path d="M80 74L50 152M80 74l30 78" stroke="#0F2A43" stroke-width="1.5" fill="none"/><path d="M38 152h84a42 27 0 0 1-84 0z" fill="#1C9A9A"/>' +
      '<text x="80" y="206" text-anchor="middle" font-family="Fraunces,serif" font-weight="600" font-size="17" fill="#0B1F33"></text></g>' +
      '<g class="kefe" data-y="sag"><path d="M320 74l-30 78M320 74l30 78" stroke="#0F2A43" stroke-width="1.5" fill="none"/><path d="M278 152h84a42 27 0 0 1-84 0z" fill="#C4472F"/>' +
      '<text x="320" y="206" text-anchor="middle" font-family="Fraunces,serif" font-weight="600" font-size="17" fill="#0B1F33"></text></g>' +
      '</svg><div><div class="uc"><span data-u="a"></span><span data-u="b"></span></div>' +
      '<input type="range" min="0" max="100" value="18" aria-label="Denge ayarı"><p class="en-et" data-u="en" style="margin:8px 0 0"></p>' +
      '<p class="denge-durum" aria-live="polite"></p></div></div></div>';
    var kiris = $('.kiris', el), sol = $('[data-y=sol]', el), sag = $('[data-y=sag]', el), inp = $('input', el), durum = $('.denge-durum', el);
    function ciz() {
      var d = D[k], v = +inp.value, aci = (v - 50) * 0.3, dy = 124 * Math.sin(aci * Math.PI / 180);
      kiris.style.transform = 'rotate(' + aci + 'deg)';
      sol.style.transform = 'translateY(' + (-dy) + 'px)'; sag.style.transform = 'translateY(' + dy + 'px)';
      var fark = Math.abs(v - 50);
      if (fark <= 5) { durum.className = 'denge-durum tam'; durum.textContent = 'Dengede. ' + d.yorum; }
      else {
        var agir = v < 50 ? d.a : d.b, hafif = v < 50 ? d.b : d.a;
        durum.className = 'denge-durum';
        durum.textContent = 'Kefe “' + agir + '” tarafına yatıyor; “' + hafif.toLocaleLowerCase('tr') + '” havada kalıyor. Sürgüyü ortaya getirin.';
      }
    }
    function yukle(i) {
      k = i; var d = D[k];
      sec($$('.cip', el), $$('.cip', el)[k]);
      $('[data-y=sol] text', el).textContent = d.a; $('[data-y=sag] text', el).textContent = d.b;
      $('[data-u=a]', el).textContent = d.a; $('[data-u=b]', el).textContent = d.b; $('[data-u=en]', el).textContent = d.en;
      inp.value = i % 2 ? 82 : 18; ciz();
    }
    $$('.cip', el).forEach(function (c) { c.addEventListener('click', function () { yukle(+c.dataset.i); }); });
    inp.addEventListener('input', ciz);
    yukle(0);
  };

  /* ================= İLMEK 2 ================= */
  W.butunluk = function (el) {
    var B = MV.butunlukler;
    el.innerHTML = '<p class="wbas">Bir soruya dokunun.</p><div class="sekmeler">' + B.map(function (b, i) {
      return '<button type="button" class="sekme" data-i="' + i + '">' + esc(b.soru) + '<small>' + esc(b.ad) + '</small></button>';
    }).join('') + '</div><div class="panel" aria-live="polite"></div>';
    var p = $('.panel', el);
    function goster(i) {
      var b = B[i]; sec($$('.sekme', el), $$('.sekme', el)[i]);
      p.innerHTML = '<h4 style="font-size:26px">' + esc(b.ad) + '</h4><p style="margin:2px 0 6px;font:italic 500 18px var(--serif);color:var(--soft)">' + esc(b.alt) +
        '</p><span class="en-et">' + esc(b.en) + '</span><p style="margin:14px 0 10px">' + esc(b.ozet) + '</p>' +
        '<span class="resmi">Resmî metin</span><p class="tanim">' + esc(b.metin) + '</p><div class="gunluk">' + esc(b.anahtar) + '</div>' +
        '<p style="font-size:14.5px;color:var(--soft);margin:0"><b style="color:var(--cini)">Dünyada:</b> ' + esc(b.dunya) + '</p>';
      canli(p);
    }
    $$('.sekme', el).forEach(function (s) { s.addEventListener('click', function () { goster(+s.dataset.i); }); });
    goster(0);
  };

  W.cark = function (el) {
    var P = MV.profil, n = P.length, a = 360 / n;
    var svg = '<svg viewBox="0 0 440 440" role="group" aria-label="Öğrenci profilinin on özelliği">';
    P.forEach(function (p, i) {
      var m = nokta(220, 220, 146, i * a + a / 2);
      svg += '<g class="yaprak" data-i="' + i + '" aria-label="' + esc(p.ad) + '"><path d="' + dilim(220, 220, 80, 208, i * a + 1, (i + 1) * a - 1) + '" fill="' + p.renk + '"/>' +
        metinSvg(m[0], m[1], satirlar(p.ad, 11), 15) + '</g>';
    });
    svg += '<circle cx="220" cy="220" r="70" fill="#0F2A43"/><circle cx="220" cy="220" r="62" fill="none" stroke="#C9A24B" stroke-width="1.5" stroke-dasharray="3 5"/>' +
      metinSvg(220, 220, ['Yetkin ve', 'Erdemli', 'İnsan'], 19, 'class="orta"') + '</svg>';
    el.innerHTML = '<div class="cark">' + svg + '<div class="panel" aria-live="polite"></div></div>';
    var kap = $('.cark', el), p = $('.panel', el), Y = $$('.yaprak', el);
    function goster(i) {
      var d = P[i]; kap.classList.add('secili'); sec(Y, Y[i]);
      p.innerHTML = '<h4 style="font-size:30px">' + esc(d.ad) + '</h4><span class="en-et">' + esc(d.en) + '</span> <span class="resmi" style="margin-left:8px">Resmî metin</span>' +
        '<ul class="altlar" style="--c:' + d.renk + '">' + d.alt.map(function (x) { return '<li><b>' + esc(x[0]) + '</b>' + esc(x[1]) + '</li>'; }).join('') + '</ul>';
      canli(p);
    }
    Y.forEach(function (y) { tikla(y, function () { goster(+y.dataset.i); }); });
    goster(1);
  };

  /* ================= İLMEK 3 ================= */
  W.halka = function (el) {
    var M = MV.modelBilesenleri, n = M.length, a = 360 / n;
    var svg = '<svg viewBox="0 0 500 500" role="group" aria-label="Modelin dokuz bileşeni">' +
      '<circle class="don" cx="250" cy="250" r="246" fill="none" stroke="#C9A24B" stroke-width="1.5" stroke-dasharray="2 9" opacity=".7"/>';
    M.forEach(function (m, i) {
      var c = nokta(250, 250, 183, i * a + a / 2);
      svg += '<g class="dilim" data-i="' + i + '" aria-label="' + esc(m.ad) + '"><path d="' + dilim(250, 250, 128, 238, i * a + 1.2, (i + 1) * a - 1.2) + '"/>' +
        metinSvg(c[0], c[1], satirlar(m.ad, 13), 14) + '</g>';
    });
    svg += '<circle cx="250" cy="250" r="112" fill="#C9A24B"/><circle cx="250" cy="250" r="101" fill="none" stroke="#0B1F33" stroke-width="1" stroke-dasharray="3 5" opacity=".6"/>' +
      metinSvg(250, 250, ['Yetkin ve', 'Erdemli İnsan'], 25, 'font-family="Fraunces,serif" font-weight="600" font-size="21" fill="#081624"') + '</svg>';
    el.innerHTML = '<div class="halka">' + svg + '<div class="panel" aria-live="polite"></div></div>';
    var p = $('.panel', el), D = $$('.dilim', el);
    function goster(i) {
      var m = M[i]; sec(D, D[i]);
      var git = m.git === 'pab' ? 'sdb' : m.git;
      p.innerHTML = '<span class="en-et">' + esc(m.en) + '</span><h4 style="font-size:28px;margin:4px 0">' + esc(m.ad) + '</h4>' +
        '<p style="font:italic 500 19px var(--serif);color:var(--gold2);margin:0 0 10px">' + esc(m.kisa) + '</p>' +
        (m.aciklama ? '<p style="font-size:15.5px">' + esc(m.aciklama) + '</p>' : '') +
        '<ul style="padding-left:18px;font-size:15px;margin:0 0 14px">' + m.madde.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' +
        '<a class="dgm cizgi kucuk" href="#' + git + '">Bu ilmeğe git →</a>';
      canli(p);
    }
    D.forEach(function (d) { tikla(d, function () { goster(+d.dataset.i); }); });
    goster(0);
  };

  /* ================= İLMEK 4 ================= */
  W.kb1 = function (el) {
    el.innerHTML = '<div class="kb1">' + MV.kb1.map(function (v) { return '<span>' + esc(v) + '</span>'; }).join('') + '</div>';
  };

  function basamakKur(kap, sb, dunya) {
    var acik = 1;
    kap.innerHTML = '<span class="resmi">Süreç bileşenleri</span><ol class="basamaklar">' + sb.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') +
      '</ol><div class="adimdgm"><button type="button" class="dgm koyu kucuk" data-a="ileri">Sonraki adım →</button>' +
      '<button type="button" class="dgm acikc kucuk" data-a="hepsi">Hepsini göster</button><span style="font-size:14px;color:var(--soft)" data-a="say"></span></div>' +
      (dunya ? '<p style="font-size:14.5px;color:var(--soft);margin:14px 0 0"><b style="color:var(--cini)">Dünyada:</b> ' + esc(dunya) + '</p>' : '');
    var li = $$('li', kap), ileri = $('[data-a=ileri]', kap), say = $('[data-a=say]', kap);
    function ciz() {
      li.forEach(function (l, i) { l.classList.toggle('acik', i < acik); l.classList.toggle('son', acik === sb.length && i === sb.length - 1); });
      say.textContent = acik + ' / ' + sb.length;
      ileri.textContent = acik >= sb.length ? 'Baştan ↺' : 'Sonraki adım →';
    }
    ileri.addEventListener('click', function () { acik = acik >= sb.length ? 1 : acik + 1; ciz(); });
    $('[data-a=hepsi]', kap).addEventListener('click', function () { acik = sb.length; ciz(); });
    ciz();
  }

  W.kb2 = function (el) {
    var K = MV.kb2;
    el.innerHTML = '<div class="kb2" id="kb2izgara">' + K.map(function (k, i) {
      return '<button type="button" data-i="' + i + '" data-kod="' + k.kod + '"><span class="kod">' + k.kod + '</span><b>' + esc(k.ad) + '</b></button>';
    }).join('') + '</div><div class="panel" style="margin-top:16px" aria-live="polite"></div>';
    var p = $('.panel', el), B = $$('.kb2 button', el);
    function goster(i, kaydir) {
      var k = K[i]; sec(B, B[i]);
      p.innerHTML = '<span class="en-et">' + k.kod + ' · ' + esc(k.en) + '</span><h4 style="font-size:28px;margin:4px 0 0">' + esc(k.ad) + '</h4>' +
        '<p class="tanim"><span class="resmi">Resmî metin</span> ' + esc(k.tanim) + '</p>' +
        '<div class="gunluk"><span class="yorum">Günlük hayatta</span> ' + esc(k.gunluk) + '</div><div data-b></div>';
      var kap = $('[data-b]', p);
      if (k.altlar) {
        kap.innerHTML = '<div class="sekmeler" style="margin-top:14px">' + k.altlar.map(function (a, j) {
          return '<button type="button" class="sekme" data-j="' + j + '">' + esc(a.ad) + '<small>' + esc(a.en) + '</small></button>';
        }).join('') + '</div><p data-t style="font-size:15.5px"></p><div data-bb></div>';
        var S = $$('.sekme', kap);
        var alt = function (j) {
          sec(S, S[j]);
          $('[data-t]', kap).innerHTML = '<span class="resmi">Resmî metin</span> ' + esc(k.altlar[j].tanim);
          basamakKur($('[data-bb]', kap), k.altlar[j].sb, j === k.altlar.length - 1 ? k.dunya : '');
        };
        S.forEach(function (s) { s.addEventListener('click', function () { alt(+s.dataset.j); }); });
        alt(0);
      } else { basamakKur(kap, k.sb, k.dunya); }
      canli(p);
      if (kaydir && p.getBoundingClientRect().top > window.innerHeight * 0.75) p.scrollIntoView({ behavior: sakin ? 'auto' : 'smooth', block: 'center' });
    }
    B.forEach(function (b) { b.addEventListener('click', function () { goster(+b.dataset.i, true); }); });
    goster(7);
  };

  W.kb3 = function (el) {
    var K = MV.kb3, ad = {};
    MV.kb2.forEach(function (k) { ad[k.kod] = k.ad; });
    el.innerHTML = '<div class="kb3">' + K.map(function (k, i) {
      return '<div class="kart" data-i="' + i + '"><span class="en-et">' + k.kod + ' · ' + esc(k.en) + '</span><h4 style="font-size:24px;margin:4px 0 8px">' + esc(k.ad) + '</h4>' +
        '<p style="font-size:14.5px;margin:0"><span class="resmi">Resmî metin</span> ' + esc(k.tanim) + '</p><ol>' + k.sb.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol>' +
        '<p style="font:700 11px var(--sans);letter-spacing:.12em;text-transform:uppercase;color:var(--soft);margin:10px 0 6px">İçinde çalışan bütünleşik beceriler</p><div class="cipler">' +
        k.icinde.map(function (c) { return '<span class="cip" style="font-size:13px;padding:4px 10px"><span class="kod">' + c + '</span>' + esc(ad[c] || '') + '</span>'; }).join('') + '</div>' +
        '<p style="font-size:13.5px;color:var(--soft);margin:12px 0 0"><b style="color:var(--cini)">Dünyada:</b> ' + esc(k.dunya) + '</p></div>';
    }).join('') + '</div>';
    var C = $$('.kart', el);
    C.forEach(function (c) {
      tikla(c, function () {
        var k = K[+c.dataset.i], ac = !c.classList.contains('sec');
        sec(C, ac ? c : null);
        $$('#kb2izgara button').forEach(function (b) { b.classList.toggle('isik', ac && k.icinde.indexOf(b.dataset.kod) > -1); });
      });
    });
  };

  /* ================= İLMEK 5 ================= */
  W.kandil = function (el) {
    el.innerHTML = '<div class="anahtarlar"><button type="button" class="salter" aria-pressed="true" data-k="b"><span class="ray"></span><b>Beceri</b><span>Soru sormayı biliyor.</span></button>' +
      '<button type="button" class="salter" aria-pressed="false" data-k="e"><span class="ray"></span><b>Eğilim</b><span>Soru sormaya istekli, merak ediyor.</span></button>' +
      '<div class="kandil"><svg viewBox="0 0 84 100" aria-hidden="true"><g class="alev"><path d="M42 10c10 14 14 22 14 30a14 14 0 0 1-28 0c0-8 4-16 14-30z" fill="#F2B544"/><path d="M42 28c5 7 7 11 7 15a7 7 0 0 1-14 0c0-4 2-8 7-15z" fill="#FFF1C2"/></g>' +
      '<rect x="38" y="50" width="8" height="14" rx="2" fill="#7A5A12"/><path d="M12 62h60c0 17-13 27-30 27S12 79 12 62z" fill="#C9A24B"/><rect x="25" y="89" width="34" height="6" rx="3" fill="#9A7A2C"/></svg><p aria-live="polite"></p></div></div>';
    var S = $$('.salter', el), k = $('.kandil', el), p = $('p', k);
    function ciz() {
      var b = S[0].getAttribute('aria-pressed') === 'true', e = S[1].getAttribute('aria-pressed') === 'true';
      k.classList.toggle('yaniyor', b && e); k.classList.toggle('yarim', !b && e);
      p.textContent = b && e ? 'Biliyor ve istiyor: soru sınıfta yankılanır. Beceri eyleme dönüştü.'
        : b ? 'Yağı dolu, fitili yanmamış kandil. Sormayı biliyor ama parmak kaldırmıyor.'
          : e ? 'Kıvılcım var, yağ yok. Merak ediyor ama sorusunu kuramıyor; alev tutunamaz.'
            : 'Ne beceri ne eğilim: kandil karanlık.';
    }
    S.forEach(function (s) {
      s.addEventListener('click', function () { s.setAttribute('aria-pressed', s.getAttribute('aria-pressed') === 'true' ? 'false' : 'true'); ciz(); });
    });
    ciz();
  };

  W.egilim = function (el) {
    var G = MV.egilimler;
    el.innerHTML = '<p class="wbas">Bir eğilime dokunun.</p><div class="egr">' + G.map(function (g, gi) {
      return '<div class="kol" style="--c:' + g.renk + '"><h4>' + esc(g.ad) + ' <small>' + g.kod + ' · ' + esc(g.en) + '</small></h4>' +
        '<p style="font-size:14.5px;color:var(--soft)">' + esc(g.tanim) + '</p><div class="cipler">' + g.liste.map(function (e, ei) {
          return '<button type="button" class="cip" data-g="' + gi + '" data-e="' + ei + '">' + esc(e.ad) + '</button>';
        }).join('') + '</div></div>';
    }).join('') + '</div><div class="panel" style="margin-top:18px" aria-live="polite"></div>';
    var p = $('.panel', el), C = $$('.cip', el);
    function goster(c) {
      var g = G[+c.dataset.g], e = g.liste[+c.dataset.e]; sec(C, c);
      p.style.borderLeft = '6px solid ' + g.renk;
      p.innerHTML = '<span class="en-et">' + e.kod + ' · ' + esc(e.en) + ' · ' + esc(g.ad) + '</span><h4 style="font-size:26px;margin:4px 0 0">' + esc(e.ad) + '</h4>' +
        '<p class="tanim"><span class="resmi">Resmî metin</span> ' + esc(e.tanim) + '</p><div class="gunluk" style="margin-bottom:0"><span class="yorum">Sınıfta</span> ' + esc(e.gunluk) + '</div>';
      canli(p);
    }
    C.forEach(function (c) { c.addEventListener('click', function () { goster(c); }); });
    goster(C[0]);
  };

  /* ================= İLMEK 6 ================= */
  W.atlas = function (el) {
    var A = MV.alanlar, E = (MV.ek || {}).alan || {};
    el.innerHTML = '<div class="atlas">' + A.map(function (a, i) {
      return '<button type="button" data-i="' + i + '" style="--c:' + a.renk + '"><span class="kis">' + a.kis + ' · ' + a.ek + '</span><b>' + esc(a.ad) + '</b><span class="adet">' + (E[a.kis] || []).length +
        ' <small style="font:500 12px var(--sans);color:inherit;opacity:.75">beceri</small></span></button>';
    }).join('') + '</div><div data-p style="margin-top:18px"></div>';
    var T = $$('.atlas button', el), P = $('[data-p]', el);
    function temiz(s) { return String(s || '').replace(/[¹²³]/g, ''); }
    function alan(i, kaydir) {
      var a = A[i], L = E[a.kis] || []; sec(T, T[i]);
      var son = null;
      P.innerHTML = '<div class="kart" style="border-top:6px solid ' + a.renk + '"><h4 style="font-size:26px;margin:0 0 6px">' + esc(a.ad) + ' alan becerileri</h4>' +
        '<p style="font-size:15.5px;margin:0 0 10px">' + esc(a.ozet) + '</p><div class="izgara iz2" style="gap:10px">' +
        '<p style="font-size:14px;margin:0;color:var(--soft)"><b style="color:var(--cini)">Dünyada:</b> ' + esc(a.dunya) + '</p>' +
        '<p style="font-size:14px;margin:0;color:var(--soft)"><b style="color:#7A5A12">Bize özgü:</b> ' + esc(a.ozgun) + '</p></div>' +
        '<div class="alanp"><div class="liste">' + L.map(function (b, j) {
          var g = b.g && b.g !== son ? '<div class="grup">' + esc(b.g) + '</div>' : ''; son = b.g || son;
          return g + '<button type="button" data-j="' + j + '"><span class="kod">' + esc(b.k) + '</span>' + esc(b.a) + '</button>';
        }).join('') + '</div><div class="panel" style="box-shadow:none;background:var(--paper)" aria-live="polite"></div></div></div>';
      var BL = $$('.liste button', P), pn = $('.panel', P);
      function beceri(j) {
        var b = L[j]; sec(BL, BL[j]);
        var govde = b.b.map(function (x) {
          var kb = /^KB/.test(x.k) ? '<span class="kb">' + esc(x.k) + '</span>' : '';
          return '<div class="bb" style="background:var(--card)">' + (x.a ? '<b>' + esc(x.a) + kb + '</b>' : '<b>Süreç bileşenleri</b>') +
            '<ol>' + x.sb.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol></div>';
        }).join('');
        pn.innerHTML = '<span class="en-et">' + esc(b.k) + (b.s ? ' · Ortak Metin s. ' + b.s : '') + '</span><h4 style="font-size:24px;margin:4px 0 0">' + esc(b.a) + '</h4>' +
          '<p style="font:500 16.5px/1.55 var(--serif);margin:8px 0 12px"><span class="resmi">Resmî metin</span> ' + esc(temiz(b.t)) + '</p>' + govde;
        canli(pn);
      }
      BL.forEach(function (x) { x.addEventListener('click', function () { beceri(+x.dataset.j); }); });
      if (L.length) beceri(0);
      canli(P.firstChild);
      if (kaydir) P.scrollIntoView({ behavior: sakin ? 'auto' : 'smooth', block: 'nearest' });
    }
    T.forEach(function (t) { t.addEventListener('click', function () { alan(+t.dataset.i, true); }); });
    alan(8);
  };

  /* ================= İLMEK 7 ================= */
  W.atolye = function (el) {
    var konular = [['Su döngüsü', 'Su döngüsünü'], ['Okul bahçesindeki canlılar', 'Okul bahçesindeki canlıları'], ['Mahalledeki trafik akışı', 'Mahalledeki trafik akışını'], ['Bir atasözünün anlamı', 'Bir atasözünün anlamını']];
    var kb = {}; MV.kb2.forEach(function (k) { kb[k.kod] = k; });
    var beceriler = [
      { kod: 'KB2.8', fiil: 'sorgulayabilme' }, { kod: 'KB2.2', fiil: 'gözlemleyebilme' },
      { kod: 'KB2.4', fiil: 'çözümleyebilme' }, { kod: 'KB2.14', fiil: 'yorumlayabilme' },
      { kod: 'KB1', ad: 'Belirleme (temel beceri)', fiil: 'belirleyebilme' }
    ];
    var ki = 0, bi = 0;
    el.innerHTML = '<div class="atolye"><div class="kol" style="--c:var(--krem)"><h4><i style="border:1px solid var(--line)"></i>Bilgi kümesi</h4><div class="sec-liste" data-l="k">' +
      konular.map(function (k, i) { return '<button type="button" data-i="' + i + '">' + esc(k[0]) + '</button>'; }).join('') +
      '</div></div><div class="isaret" aria-hidden="true">+</div><div class="kol" style="--c:var(--beceri)"><h4><i></i>Beceri</h4><div class="sec-liste" data-l="b">' +
      beceriler.map(function (b, i) { return '<button type="button" data-i="' + i + '">' + esc(b.ad || kb[b.kod].ad) + '</button>'; }).join('') +
      '</div></div><div class="isaret" aria-hidden="true">=</div><div class="kol sonuc" aria-live="polite"></div></div>' +
      '<p style="font-size:13.5px;color:var(--soft);margin:10px 0 0">Bu çıktılar yapıyı göstermek için kurulmuş temsilî örneklerdir; resmî programlardan alınmamıştır. Süreç bileşenleri Ortak Metin\'deki hâliyle verilmiştir; programlarda konuya uyarlanarak cümleye dönüşür.</p>';
    var KL = $$('[data-l=k] button', el), BL = $$('[data-l=b] button', el), S = $('.sonuc', el);
    function ciz() {
      sec(KL, KL[ki]); sec(BL, BL[bi]);
      var b = beceriler[bi], harf = 'abcdefgh';
      var sb = b.kod === 'KB1' ? null : kb[b.kod].sb;
      S.innerHTML = '<h4 style="color:#7A5A12"><i style="background:var(--gold)"></i>Öğrenme çıktısı</h4><p class="cumle">' + esc(konular[ki][1] + ' ' + b.fiil) + '</p>' +
        (sb ? '<ol>' + sb.map(function (s, i) { return '<li data-h="' + harf[i] + ')">' + esc(s) + '</li>'; }).join('') + '</ol>'
          : '<p style="font-size:14.5px;margin:0"><b>Süreç bileşeni yok.</b> “Belirlemek” bir temel beceridir (KB1); temel becerilerle kurulan çıktılara süreç bileşeni yazılmaz.</p>');
      canli(S);
    }
    KL.forEach(function (x) { x.addEventListener('click', function () { ki = +x.dataset.i; ciz(); }); });
    BL.forEach(function (x) { x.addEventListener('click', function () { bi = +x.dataset.i; ciz(); }); });
    ciz();
  };

  W.bilgi = function (el) {
    el.innerHTML = '<div class="izgara iz4">' + MV.bilgiTurleri.map(function (b) {
      return '<div class="cevir"><button type="button" aria-pressed="false"><span class="yuz on"><span class="en-et" style="color:var(--tq2)">' + esc(b.en) + '</span><h4>' + esc(b.ad) +
        '</h4><span class="soru">' + esc(b.soru) + '</span></span><span class="yuz arka"><span><span class="resmi">Resmî metin</span> ' + esc(b.tanim) + '</span><em>Örnek: ' + esc(b.ornek) + '</em></span></button></div>';
    }).join('') + '</div>';
    $$('button', el).forEach(function (b) {
      b.addEventListener('click', function () { var d = b.classList.toggle('don'); b.setAttribute('aria-pressed', d ? 'true' : 'false'); });
    });
  };

  window.MU = { $: $, $$: $$, esc: esc, W: W, depo: depo, tikla: tikla, canli: canli, satirlar: satirlar, dilim: dilim, nokta: nokta, metinSvg: metinSvg, sec: sec, sakin: sakin, MV: MV };

  function basla() {
    ustKur();
    $$('[data-w]').forEach(function (el) {
      var f = W[el.dataset.w];
      if (!f) return;
      try { f(el); } catch (e) { if (window.console) console.error('Bileşen kurulamadı: ' + el.dataset.w, e); }
    });
    $$('[data-sinav]').forEach(sinavKur);
    var u = $('#dersuyari'); if (u && MV.ornekDers) u.textContent = MV.ornekDers.uyari;
    gorunmeKur(); sayilarKur();
    if (location.hash && $(location.hash)) setTimeout(function () { $(location.hash).scrollIntoView(); }, 60);
  }
  if (document.readyState === 'complete') basla(); else document.addEventListener('DOMContentLoaded', basla);
})();
