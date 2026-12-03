/* Mektûbât Okumaları — sayfa davranışı */
(function () {
  const D = document, H = D.documentElement, LS = window.localStorage;
  const al = (k, v) => { try { const x = LS.getItem('mkt:' + k); return x === null ? v : JSON.parse(x); } catch (e) { return v; } };
  const koy = (k, v) => { try { LS.setItem('mkt:' + k, JSON.stringify(v)); } catch (e) {} };
  const VERI = window.MKT || {};

  /* ayarlar: gece, yazı boyu */
  if (al('gece', false)) H.classList.add('gece');
  H.style.setProperty('--boy', al('boy', 1));
  D.querySelectorAll('[data-ayar]').forEach(b => b.addEventListener('click', () => {
    const a = b.dataset.ayar;
    if (a === 'gece') { H.classList.toggle('gece'); koy('gece', H.classList.contains('gece')); }
    else if (a === 'boyut') { const sira = [1, 1.15, 1.3]; const boy = sira[(sira.indexOf(al('boy', 1)) + 1) % sira.length]; koy('boy', boy); H.style.setProperty('--boy', boy); b.textContent = boy === 1 ? 'Aa' : boy === 1.15 ? 'Aa+' : 'Aa++'; }
    else {
      let boy = al('boy', 1) + (a === 'buyut' ? .08 : -.08);
      boy = Math.min(1.4, Math.max(.84, Math.round(boy * 100) / 100));
      koy('boy', boy); H.style.setProperty('--boy', boy);
    }
  }));
  const menu = D.querySelector('.menu-dugme');
  if (menu) menu.addEventListener('click', () => D.querySelector('.ust nav').classList.toggle('acik'));

  /* okuma biçimi: Türkçesi / Farsça aslı / yan yana */
  const kipler = D.querySelectorAll('.kip-sec [data-kip]');
  function kipKur(k, kaydet) {
    if (k === 'yanyana' && innerWidth < 1000) k = 'terceme';
    D.body.dataset.kip = k;
    kipler.forEach(b => b.setAttribute('aria-pressed', b.dataset.kip === k));
    if (kaydet) koy('okuma', k);
  }
  if (kipler.length) {
    kipler.forEach(b => b.addEventListener('click', () => { kipKur(b.dataset.kip, true); D.querySelector('.kip-sec').scrollIntoView({ block: 'start', behavior: 'smooth' }); }));
    let ilk = new URLSearchParams(location.search).get('kip') || al('okuma', 'terceme'); if (ilk === 'asil') ilk = 'fa';
    kipKur(ilk, false);
  }
  const dilKur = d => { D.body.dataset.dil = d; koy('dil', d); };
  D.body.dataset.dil = new URLSearchParams(location.search).get('dil') || al('dil', 'fa');
  D.querySelectorAll('.dil-sec [data-dil]').forEach(b => b.addEventListener('click', () => dilKur(b.dataset.dil)));

  /* sözlük açılır kutusu */
  let pop = null;
  function popKapat() { if (pop) { pop.remove(); pop = null; } D.querySelectorAll('.c.secili').forEach(x => x.classList.remove('secili')); }
  function popKoy(el, html, genis) {
    pop = D.createElement('div'); pop.className = 'pop' + (genis ? ' cumle-pop' : ''); pop.setAttribute('role', 'dialog');
    pop.innerHTML = html; D.body.appendChild(pop);
    const r = el.getBoundingClientRect(), w = Math.min(genis ? 440 : 352, innerWidth - 24);
    pop.style.width = w + 'px';
    pop.style.left = Math.max(12, Math.min(innerWidth - w - 12, r.left + scrollX - 20)) + 'px';
    pop.style.top = (r.bottom + scrollY + 8) + 'px';
  }
  /* cümle karşılığı: Türkçe ↔ Farsça ↔ Arapça */
  const adi = d => { const x = D.querySelector(`.asl-metin[data-dil=${d}]`); return x ? x.dataset.ad : ''; };
  const DILLER = [['tr', 'Türkçesi', '.kunye-cumle .c, .tr-sutun .c'], ['fa', adi('fa'), '.asl-metin[data-dil=fa] .c'], ['ar', adi('ar'), '.asl-metin[data-dil=ar] .c']];
  const dkYaz = t => Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0');
  const grupMetni = (sec, g) => [...D.querySelectorAll(sec)].filter(x => x.dataset.g === g).map(x => x.textContent.trim()).join(' ');
  function cumleAc(c) {
    const g = c.dataset.g, kendi = c.closest('.asl-metin') ? c.closest('.asl-metin').dataset.dil : 'tr';
    D.querySelectorAll('.c').forEach(x => x.classList.toggle('secili', x.dataset.g === g));
    let govde = DILLER.filter(d => d[0] !== kendi).map(([dil, ad, sec]) => {
      const m = grupMetni(sec, g); if (!m) return '';
      return `<div class="cp-dil"><small>${ad}</small><div class="cp-metin"${dil === 'tr' ? '' : ` lang="${D.querySelector(`.asl-metin[data-dil=${dil}]`).lang}" data-dil="${dil}" dir="rtl"`}>${m.replace(/[&<>]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[ch]))}</div></div>`;
    }).join('');
    if (tasSatir(+g).length) govde += `<button class="cp-tas" data-tas="${g}">Taşbaskıda görün</button>`;
    const z = (VERI.cz || [])[+g];
    if (z) govde += `<button class="cp-dinle" data-oynat="${z[0]}" data-t="${z[1]}">▶ Hocadan dinleyin · ${dkYaz(z[1])}</button>`;
    const secili = D.querySelectorAll('.c.secili');
    popKoy([...secili].filter(x => x.closest('.asl-metin, .tr-sutun, .kunye-cumle') === c.closest('.asl-metin, .tr-sutun, .kunye-cumle')).pop() || c, govde, true);
    /* yan yana: öbür sütunu da o cümleye getir */
    if (D.body.dataset.kip === 'yanyana') {
      const yan = kendi === 'tr' ? D.querySelector('.fa-sutun') : null;
      const hedef = kendi === 'tr' ? [...yan.querySelectorAll('.dil-blok')].find(b => getComputedStyle(b).display !== 'none') : D.querySelector('.tr-sutun');
      const ilk = hedef && [...hedef.querySelectorAll('.c')].find(x => x.dataset.g === g);
      if (ilk && yan) yan.scrollTo({ top: ilk.getBoundingClientRect().top - yan.getBoundingClientRect().top + yan.scrollTop - 60, behavior: 'smooth' });
      else if (ilk) { const r = ilk.getBoundingClientRect(); if (r.top < 70 || r.bottom > innerHeight) scrollTo({ top: r.top + scrollY - 120, behavior: 'smooth' }); }
    }
  }
  D.addEventListener('click', e => {
    const t = e.target.closest('.t');
    if (!t) {
      if (e.target.closest('.pop')) return;
      popKapat();
      const c = e.target.closest('.c');
      if (c && !e.target.closest('a, button') && !String(getSelection())) cumleAc(c);
      return;
    }
    e.preventDefault(); popKapat();
    const m = (VERI.terimler || {})[t.dataset.t]; if (!m) return;
    popKoy(t, `<b>${m.ad}${m.ar ? ` <span class="osm" lang="ar" dir="rtl">${m.ar}</span>` : ''}</b><div>${m.kisa}</div><a href="/mektubat/kavram/${t.dataset.t}/">Kavramın izi</a> · <a href="/mektubat/sozluk/#${t.dataset.t}">Lügat</a>${m.dl ? ` · <a href="https://www.dinilugat.com/ne-demek/${m.dl}" target="_blank" rel="noopener">Dînî Lügat →</a>` : ''}`);
  });
  D.addEventListener('keydown', e => { if (e.key === 'Escape') popKapat(); });
  { const u = new URLSearchParams(location.search), q = !u.has('sohbet') && u.get('c'); const c = q && [...D.querySelectorAll('.tr-sutun .c, .kunye-cumle .c, .asl-metin .c')].find(x => x.dataset.g === q && x.offsetParent);
    if (c) (D.fonts ? D.fonts.ready : Promise.resolve()).then(() => { c.scrollIntoView({ block: 'center' }); cumleAc(c); }); }

  /* YouTube oynatıcı */
  let oy = null, oyHazir = false, bekleyen = null, simdikiVideo = null, izci = null;
  const kutu = D.getElementById('oynatici');
  function apiYukle() {
    if (window.YT && window.YT.Player) return Promise.resolve();
    return new Promise(res => {
      window.onYouTubeIframeAPIReady = res;
      const s = D.createElement('script'); s.src = 'https://www.youtube.com/iframe_api'; D.head.appendChild(s);
    });
  }
  function videoAdi(id) { const v = (VERI.videolar || []).find(x => x.id === id); return v ? v.ad : 'Ders'; }
  function oynat(id, t, basla = true) {
    if (!kutu) return;
    kutu.classList.add('acik'); kutu.classList.remove('kucuk');
    kutu.querySelector('.oy-ust span').textContent = videoAdi(id);
    apiYukle().then(() => {
      if (!oy) {
        oy = new YT.Player(kutu.querySelector('.oy-video > div'), {
          videoId: id, playerVars: { start: Math.floor(t), rel: 0, modestbranding: 1, playsinline: 1, autoplay: basla ? 1 : 0 },
          events: { onReady: () => { oyHazir = true; }, onStateChange: izle }
        });
        simdikiVideo = id;
      } else if (simdikiVideo !== id) { simdikiVideo = id; basla ? oy.loadVideoById({ videoId: id, startSeconds: t }) : oy.cueVideoById({ videoId: id, startSeconds: t }); }
      else { oy.seekTo(t, true); if (basla) oy.playVideo(); }
    });
  }
  /* ders çalarken: okunan cümle yanar, sayfa onu takip eder (okur kendisi kaydırınca 6 sn bekler) */
  let simdiG = -1, elle = 0;
  ['wheel', 'touchmove', 'keydown'].forEach(ev => addEventListener(ev, () => { elle = Date.now(); }, { passive: true }));
  function izle(e) {
    clearInterval(izci);
    if (e.data !== 1 || !VERI.cz) return;
    izci = setInterval(() => {
      if (!oy || !oy.getCurrentTime) return;
      const t = oy.getCurrentTime(); let g = -1;
      VERI.cz.forEach((x, i) => { if (x && x[0] === simdikiVideo && x[1] <= t + .3) g = i; });
      if (g === simdiG) return; simdiG = g;
      D.querySelectorAll('.c.okunuyor').forEach(x => x.classList.remove('okunuyor'));
      if (g < 0) return;
      const els = [...D.querySelectorAll('.c')].filter(x => x.dataset.g === String(g));
      els.forEach(x => x.classList.add('okunuyor'));
      D.dispatchEvent(new CustomEvent('mkt-okunan', { detail: g }));
      if (D.body.classList.contains('sohbet-acik') || Date.now() - elle < 6000) return;
      const yan = D.querySelector('.fa-sutun');
      const ana = els.find(x => x.offsetParent && !yan.contains(x)) || els.find(x => x.offsetParent);
      if (ana) { const r = ana.getBoundingClientRect(); if (r.top < 90 || r.bottom > innerHeight * .62) scrollTo({ top: r.top + scrollY - innerHeight * .28, behavior: 'smooth' }); }
      if (D.body.dataset.kip === 'yanyana' && yan) { const f = els.find(x => yan.contains(x) && x.offsetParent); if (f) yan.scrollTo({ top: f.getBoundingClientRect().top - yan.getBoundingClientRect().top + yan.scrollTop - 80, behavior: 'smooth' }); }
    }, 400);
  }
  D.addEventListener('click', e => {
    const b = e.target.closest('[data-oynat]'); if (!b) return;
    e.preventDefault(); oynat(b.dataset.oynat, parseFloat(b.dataset.t || 0));
  });
  if (kutu) {
    kutu.querySelector('[data-oy=kucult]').addEventListener('click', () => kutu.classList.toggle('kucuk'));
    kutu.querySelector('[data-oy=kapat]').addEventListener('click', () => { kutu.classList.remove('acik'); if (oy && oy.pauseVideo) oy.pauseVideo(); });
  }

  /* taşbaskıda yeri: grubun aslı hangi satırlarda */
  function tasSatir(g) {
    if (!VERI.tas || !VERI.gfa) return [];
    const bas = VERI.gfa[g], son = g + 1 < VERI.gfa.length ? VERI.gfa[g + 1] : VERI.fan;
    const hep = [];
    Object.keys(VERI.tas).map(Number).sort((a, b) => a - b).forEach(p => VERI.tas[p].s.forEach(x => hep.push({ p, i: x[0], y0: x[1], y1: x[2] })));
    return hep.filter((x, k) => { const e = k + 1 < hep.length ? hep[k + 1].i : VERI.fan; return x.i < son && e > bas; }).filter(x => x.y0 >= 0);
  }
  function tasAc(g) {
    const ss = tasSatir(g); if (!ss.length) return;
    popKapat();
    const kutu = D.createElement('div'); kutu.className = 'tas-kutu'; kutu.setAttribute('role', 'dialog');
    const sayfalar = [...new Set(ss.map(x => x.p))];
    kutu.innerHTML = `<div class="tas-ust"><b>Amritsar baskısı</b><span>s. ${sayfalar.join(', ')}</span><button data-tas-kapat aria-label="Kapat">✕ Kapat</button></div>` + sayfalar.map(p => {
      const t = VERI.tas[p], x0 = t.x[0] * 100, x1 = 100 - t.x[1] * 100;
      return `<figure><div class="tas-sayfa"><img src="/mektubat/fa/${String(p).padStart(3, '0')}.png" alt="Sayfa ${p}">` +
        ss.filter(x => x.p === p).map(x => `<i style="top:${(x.y0 - 6) / t.h * 100}%;height:${(x.y1 - x.y0 + 12) / t.h * 100}%;left:${x0}%;right:${x1}%"></i>`).join('') +
        `</div><figcaption>Sayfa ${p}</figcaption></figure>`;
    }).join('') + '<p class="tas-not">Satır yeri baskının görüntüsünden çıkarılmıştır; bir satır kayabilir.</p>';
    D.body.appendChild(kutu); D.body.classList.add('tas-acik');
    const ilk = kutu.querySelector('.tas-sayfa i'); const img = kutu.querySelector('img');
    const git = () => ilk && kutu.scrollTo({ top: ilk.getBoundingClientRect().top - kutu.getBoundingClientRect().top + kutu.scrollTop - innerHeight * .3 });
    img.complete ? git() : img.addEventListener('load', git);
    const kapat = () => { kutu.remove(); D.body.classList.remove('tas-acik'); };
    kutu.addEventListener('click', e => { if (e.target.closest('[data-tas-kapat]') || e.target === kutu) kapat(); });
    D.addEventListener('keydown', function k(e) { if (e.key === 'Escape') { kapat(); D.removeEventListener('keydown', k); } });
  }
  D.addEventListener('click', e => { const b = e.target.closest('[data-tas]'); if (b) tasAc(+b.dataset.tas); });
  if (new URLSearchParams(location.search).has('tas')) tasAc(+new URLSearchParams(location.search).get('tas'));

  /* sohbet ekranı: evde topluca okumak için, cümle cümle büyük yazı */
  const shAc = D.querySelector('[data-sohbet]');
  if (shAc) {
    const G = Math.max(...[...D.querySelectorAll('.c')].map(x => +x.dataset.g)) + 1;
    let i = 0, dil = 'fa', boy = al('sh-boy', 1);
    const sh = D.createElement('div'); sh.className = 'sohbet'; sh.setAttribute('role', 'dialog'); sh.setAttribute('aria-label', 'Sohbet ekranı');
    sh.innerHTML = `<div class="sh-ust"><b>${VERI.no}. Mektup</b><span class="sh-say"></span><span class="sh-ara"></span>
      <button data-sh="kucuk" aria-label="Yazıyı küçült">A−</button><button data-sh="buyuk" aria-label="Yazıyı büyüt">A+</button>
      <button data-sh="dil"></button><button data-sh="tam">Tam ekran</button><button data-sh="kapat" aria-label="Kapat">✕</button></div>
      <div class="sh-govde"><div class="sh-ic"><div class="sh-tr"></div><div class="sh-asl" dir="rtl"></div></div></div>
      <div class="sh-alt"><button data-sh="geri">‹ Önceki</button><button data-sh="dinle">▶ Hocadan dinleyin</button><button data-sh="ileri">Sonraki ›</button></div>`;
    D.body.appendChild(sh);
    const $ = q => sh.querySelector(q);
    function sigdir() {
      const ic = $('.sh-ic'), kap = $('.sh-govde'); let o = boy;
      ic.style.setProperty('--o', o);
      while (ic.scrollHeight > kap.clientHeight - 16 && o > .45) { o -= .05; ic.style.setProperty('--o', o); }
    }
    function goster(n) {
      i = Math.max(0, Math.min(G - 1, n));
      $('.sh-tr').textContent = grupMetni('.kunye-cumle .c, .tr-sutun .c', String(i));
      const a = $('.sh-asl'), kay = D.querySelector(`.asl-metin[data-dil=${dil}]`); a.lang = kay ? kay.lang : dil; a.textContent = grupMetni(`.asl-metin[data-dil=${dil}] .c`, String(i));
      $('.sh-say').textContent = `${i + 1} / ${G}`;
      const ob = $('[data-sh=dil]'); ob.hidden = !D.querySelector('.asl-metin[data-dil=ar]'); ob.textContent = dil === 'fa' ? adi('ar') : adi('fa');
      const z = (VERI.cz || [])[i]; $('[data-sh=dinle]').hidden = !z;
      sigdir();
    }
    function ac() {
      const s = D.querySelector('.c.secili, .c.okunuyor'); popKapat();
      D.body.classList.add('sohbet-acik'); goster(s ? +s.dataset.g : i);
    }
    function kapat() { D.body.classList.remove('sohbet-acik'); if (D.fullscreenElement) D.exitFullscreen(); const c = [...D.querySelectorAll('.tr-sutun .c, .kunye-cumle .c')].find(x => x.dataset.g === String(i)); if (c) c.scrollIntoView({ block: 'center' }); }
    shAc.addEventListener('click', ac);
    sh.addEventListener('click', e => {
      const b = e.target.closest('[data-sh]');
      if (!b) { if (!e.target.closest('.sh-alt, .sh-ust')) goster(i + (e.clientX > innerWidth / 3 ? 1 : -1)); return; }
      const k = b.dataset.sh;
      if (k === 'ileri') goster(i + 1); else if (k === 'geri') goster(i - 1);
      else if (k === 'kapat') kapat();
      else if (k === 'dil') { dil = dil === 'fa' ? 'ar' : 'fa'; goster(i); }
      else if (k === 'tam') { D.fullscreenElement ? D.exitFullscreen() : sh.requestFullscreen && sh.requestFullscreen(); }
      else if (k === 'buyuk' || k === 'kucuk') { boy = Math.min(1.6, Math.max(.6, Math.round((boy + (k === 'buyuk' ? .1 : -.1)) * 10) / 10)); koy('sh-boy', boy); goster(i); }
      else if (k === 'dinle') { const z = VERI.cz[i]; if (z) oynat(z[0], z[1]); }
    });
    D.addEventListener('keydown', e => {
      if (!D.body.classList.contains('sohbet-acik')) return;
      if (['ArrowRight', 'ArrowDown', 'PageDown', ' ', 'Enter'].includes(e.key)) { e.preventDefault(); goster(i + 1); }
      else if (['ArrowLeft', 'ArrowUp', 'PageUp', 'Backspace'].includes(e.key)) { e.preventDefault(); goster(i - 1); }
      else if (e.key === 'Escape') kapat();
    });
    let dx = null;
    sh.addEventListener('touchstart', e => { dx = e.touches[0].clientX; }, { passive: true });
    sh.addEventListener('touchend', e => { if (dx === null) return; const d = e.changedTouches[0].clientX - dx; if (Math.abs(d) > 50) goster(i + (d < 0 ? 1 : -1)); dx = null; });
    D.addEventListener('mkt-okunan', e => { if (D.body.classList.contains('sohbet-acik')) goster(e.detail); });
    addEventListener('resize', () => { if (D.body.classList.contains('sohbet-acik')) sigdir(); });
    if (new URLSearchParams(location.search).has('sohbet')) { const q = new URLSearchParams(location.search).get('c'); if (q) i = +q; ac(); }
  }

  /* kıssalar süzgeci */
  D.querySelectorAll('[data-ks]').forEach(b => b.addEventListener('click', () => {
    D.querySelectorAll('[data-ks]').forEach(x => x.setAttribute('aria-pressed', x === b));
    D.querySelectorAll('.ks').forEach(k => { k.hidden = b.dataset.ks && k.dataset.tur !== b.dataset.ks; });
    D.querySelectorAll('.ks-mektup').forEach(h => { let n = h.nextElementSibling, var_ = false; while (n && n.classList.contains('ks')) { if (!n.hidden) var_ = true; n = n.nextElementSibling; } h.hidden = !var_; });
  }));

  /* kaldığım yer + kişisel not */
  if (VERI.no) {
    const ps = D.querySelectorAll('.pasaj');
    if ('IntersectionObserver' in window && ps.length) {
      const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) koy('kaldigim', { no: VERI.no, p: x.target.id, tema: VERI.tema, z: Date.now() }); }), { rootMargin: '-40% 0px -50% 0px' });
      ps.forEach(p => io.observe(p));
    }
    const ta = D.querySelector('.not-alani textarea');
    if (ta) { ta.value = al('not:' + VERI.no, ''); ta.addEventListener('input', () => koy('not:' + VERI.no, ta.value)); }
  }
  const kal = D.querySelector('.kaldigim');
  if (kal) { const k = al('kaldigim', null); if (k) { kal.classList.add('var'); kal.querySelector('a').href = `/mektubat/${k.no}/#${k.p}`; kal.querySelector('b').textContent = `${k.no}. Mektup — ${k.tema || ''}`; } }

  /* paylaş, yazdır */
  D.querySelectorAll('[data-paylas]').forEach(b => b.addEventListener('click', async () => {
    const url = location.href.split('#')[0], baslik = D.title;
    if (navigator.share) { try { await navigator.share({ title: baslik, url }); } catch (e) {} }
    else { try { await navigator.clipboard.writeText(url); b.textContent = 'Bağlantı kopyalandı'; } catch (e) { location.href = 'https://wa.me/?text=' + encodeURIComponent(baslik + ' ' + url); } }
  }));
  D.querySelectorAll('[data-yaprak]').forEach(b => b.addEventListener('click', () => { D.body.classList.add('yaprak'); print(); setTimeout(() => D.body.classList.remove('yaprak'), 500); }));

  /* sözlük süzgeci */
  const sz = D.getElementById('sozluk-suz');
  const sade = s => s.toLocaleLowerCase('tr').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ı/g, 'i').replace(/[’'`]/g, '');
  if (sz) sz.addEventListener('input', () => {
    const q = sade(sz.value.trim());
    D.querySelectorAll('.madde').forEach(m => { m.hidden = q && !sade(m.textContent).includes(q); });
  });

  /* mektup listesi süzgeci */
  const ls = D.getElementById('liste-suz');
  if (ls) ls.addEventListener('input', () => {
    const q = sade(ls.value.trim());
    D.querySelectorAll('.s-satir').forEach(m => { const no = m.querySelector('.no').textContent; m.hidden = q && !(/^\d+$/.test(q) ? no === q : sade(m.textContent).includes(q)); });
  });

  /* arama */
  const ak = D.getElementById('arama-kutu');
  if (ak) {
    let dizin = null;
    const sonuc = D.getElementById('sonuclar');
    const yaz = () => {
      const q = sade(ak.value.trim()); history.replaceState(null, '', q ? '?q=' + encodeURIComponent(ak.value.trim()) : location.pathname);
      if (q.length < 2 || !dizin) { sonuc.innerHTML = ''; return; }
      const kel = q.split(/\s+/);
      const bul = dizin.filter(d => { const s = d._s || (d._s = sade(d.m)); return kel.every(k => s.includes(k)); }).slice(0, 80);
      sonuc.innerHTML = `<p style="font-family:var(--f-arayuz);color:var(--soluk)">${bul.length ? bul.length + (bul.length === 80 ? '+' : '') + ' sonuç' : 'Sonuç yok.'}</p>` + bul.map(d => {
        const s = d._s, i = Math.max(0, s.indexOf(kel[0]) - 90), parca = d.m.slice(i, i + 260);
        let h = parca.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
        return `<a class="sonuc" href="${d.u}"><small>${d.k}</small><b>${d.b}</b><div>${i ? '…' : ''}${h}…</div></a>`;
      }).join('');
      kel.forEach(k => sonuc.querySelectorAll('.sonuc div').forEach(div => {
        const harf = { a: '[aâAÂ]', i: '[iîıİIÎ]', u: '[uûUÛ]', o: '[oôOÔ]', e: '[eêEÊ]' };
        div.innerHTML = div.innerHTML.replace(new RegExp('(' + [...k].map(c => harf[c] || c.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('') + ')', 'gi'), (m) => `<mark>${m}</mark>`);
      }));
    };
    fetch('/mektubat/veri/arama.json').then(r => r.json()).then(j => { dizin = j; const q = new URLSearchParams(location.search).get('q'); if (q) { ak.value = q; } yaz(); });
    ak.addEventListener('input', yaz);
  }
})();
