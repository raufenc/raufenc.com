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
  function popKapat() { if (pop) { pop.remove(); pop = null; } }
  D.addEventListener('click', e => {
    const t = e.target.closest('.t');
    if (!t) { if (pop && !e.target.closest('.pop')) popKapat(); return; }
    e.preventDefault(); popKapat();
    const m = (VERI.terimler || {})[t.dataset.t]; if (!m) return;
    pop = D.createElement('div'); pop.className = 'pop'; pop.setAttribute('role', 'dialog');
    pop.innerHTML = `<b>${m.ad}${m.ar ? ` <span class="osm" lang="ar" dir="rtl">${m.ar}</span>` : ''}</b><div>${m.kisa}</div><a href="/mektubat/sozluk/#${t.dataset.t}">Lügatte aç</a>${m.dl ? ` · <a href="https://www.dinilugat.com/ne-demek/${m.dl}" target="_blank" rel="noopener">Dînî Lügat →</a>` : ''}`;
    D.body.appendChild(pop);
    const r = t.getBoundingClientRect(), w = Math.min(352, innerWidth - 24);
    pop.style.width = w + 'px';
    pop.style.left = Math.max(12, Math.min(innerWidth - w - 12, r.left + scrollX - 20)) + 'px';
    pop.style.top = (r.bottom + scrollY + 8) + 'px';
  });
  D.addEventListener('keydown', e => { if (e.key === 'Escape') popKapat(); });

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
  function izle(e) {
    clearInterval(izci);
    if (e.data !== 1 || !VERI.hiz) return;
    izci = setInterval(() => {
      if (!oy || !oy.getCurrentTime) return;
      const t = oy.getCurrentTime(); let p = -1;
      VERI.hiz.forEach((h, i) => { if (h && h.video === simdikiVideo && h.t <= t + 1) p = i; });
      D.querySelectorAll('.pasaj.simdi').forEach(x => x.classList.remove('simdi'));
      if (p >= 0) { const el = D.getElementById('p' + (p + 1)); if (el) { el.classList.add('simdi'); if (D.body.classList.contains('kip-ders') && al('takip', true)) { const r = el.getBoundingClientRect(); if (r.top > innerHeight * .7 || r.bottom < 80) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); } } }
    }, 1500);
  }
  D.addEventListener('click', e => {
    const b = e.target.closest('[data-oynat]'); if (!b) return;
    e.preventDefault(); oynat(b.dataset.oynat, parseFloat(b.dataset.t || 0));
  });
  if (kutu) {
    kutu.querySelector('[data-oy=kucult]').addEventListener('click', () => kutu.classList.toggle('kucuk'));
    kutu.querySelector('[data-oy=kapat]').addEventListener('click', () => { kutu.classList.remove('acik'); if (oy && oy.pauseVideo) oy.pauseVideo(); });
  }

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
