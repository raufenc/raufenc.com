// Gizli Ada — yeni oyunlar: varil avı, hazine haritası, kim nerede, martıya mesaj, eş taşlar, zincir
(() => {
  const A = window.Ada, el = A.el, bekle = A.bekle, { govde, asili, noktalar } = A.ic;
  const resimEl = (ad, cls) => { const i = el("img", cls || ""); i.src = A.Gorsel.yol(ad); i.alt = ""; return i; };
  const parlat = (n) => { const r = n.getBoundingClientRect(); A.parla(r.left + r.width / 2, r.top + r.height / 3); };
  const OYUNCU = [["Mercan", "#E4573D"], ["Deniz", "#1C8F9E"], ["Güneş", "#D9930F"]];

  // ---------- Varil Avı: toplamı hedef olan varilleri yakala ----------
  // düzey: 1 tek basamak, 2 iki basamak eldesiz, 3 eldeli, 4 eldeli büyük, 5 üç varil, 6 üç varil büyük, 7 çarpım
  function varilTuru(dz) {
    const R = (a, b) => a + A.rast(b - a + 1), adet = dz === 5 || dz === 6 ? 3 : 2; let p, guard = 0;
    do {
      guard++;
      if (dz <= 1) p = [R(3, 9), R(3, 9)];
      else if (dz === 2) { const a = R(1, 5), b = R(1, 4), c = R(1, 5), d = R(1, 9 - c); p = [a * 10 + c, b * 10 + d]; }
      else if (dz === 3) p = [R(14, 48), R(14, 48)];
      else if (dz === 4) p = [R(35, 89), R(26, 78)];
      else if (dz === 5) p = [R(11, 39), R(11, 39), R(11, 29)];
      else if (dz === 6) p = [R(25, 69), R(25, 59), R(15, 49)];
      else p = [R(3, 12), R(4, 9)];
    } while (guard < 60 && (new Set(p).size !== p.length || ((dz === 3 || dz === 4) && (p[0] % 10) + (p[1] % 10) < 10)));
    const carp = dz >= 7, hedef = carp ? p[0] * p[1] : p.reduce((a, b) => a + b, 0), sonuc = (l) => (carp ? l[0] * l[1] : l.reduce((a, b) => a + b, 0));
    const sayi = p.slice(), kac = (l) => {   // hedefi tutturan küme sayısı
      let n = 0; const ara = (i, sec) => { if (sec.length === adet) { if (sonuc(sec) === hedef) n++; return; } for (let k = i; k < l.length; k++) ara(k + 1, sec.concat(l[k])); }; ara(0, []); return n;
    };
    const aday = [];
    if (!carp && dz >= 2) { aday.push(p[0] + 10, p[1] + 10, p[0] - 10, p[1] + 1, p[0] - 1); } else aday.push(p[0] + 1, p[1] + 1, p[0] + 2, p[1] - 1);
    for (let i = 0; i < 40; i++) aday.push(Math.max(2, p[A.rast(p.length)] + R(-9, 9)));
    for (const x of aday) { if (sayi.length >= 6) break; if (x > 1 && !sayi.includes(x) && kac(sayi.concat(x)) === 1) sayi.push(x); }
    let y = 2; while (sayi.length < 6) { if (!sayi.includes(y) && kac(sayi.concat(y)) === 1) sayi.push(y); y++; }
    return { hedef, p, adet, carp, sayi: A.karistir(sayi), elde: !carp && adet === 2 && (p[0] % 10) + (p[1] % 10) >= 10 ? 1 : 0 };
  }
  A.oyunlar.varil = async (kap, prm, ctx) => {
    // Süre yok: TUR kadar hedef. İlk varil seçilince "54 + ? = 62" görünür; iki yanlıştan sonra doğru varillerden biri parlar.
    const g = govde(kap); g.classList.add("varilli"); const TUR = prm.tur || 14;
    const pano = el("div", "yonerge", ""), sure = el("div", "surec"), dolgu = el("i"), alan = el("div", "variller"), yardim = el("div", "girilen toplam", ""), alt = el("div", "altyazi", "");
    sure.appendChild(dolgu); g.appendChild(pano); g.appendChild(sure); g.appendChild(alan); g.appendChild(yardim); g.appendChild(alt);
    const olaylar = []; let duzey = Math.max(1, Math.min(7, A.ayar("varil", A.Durum.v.varil || 1))), ust = 0, dus = 0, sandik = 0, seri = 0, enSeri = 0;
    for (let no = 0; no < TUR; no++) {
      if (ctx.iptal) return asili(); dolgu.style.width = (no / TUR * 100) + "%";
      const v = varilTuru(duzey), ts = A.simdi(), denemeler = [], isaret = v.carp ? " × " : " + "; let ipucu = 0;
      pano.innerHTML = (v.carp ? "Çarpımı " : "Toplamı ") + `<b class="hedefsayi">${v.hedef}</b> olan ${v.adet === 3 ? "üç" : "iki"} varil`;
      alan.innerHTML = ""; let sec = [], kilit = false; const kutular = [];
      const yaz = () => { const l = sec.map((x) => x.n); while (l.length < v.adet) l.push("?"); yardim.textContent = l.join(isaret) + " = " + v.hedef; }; yaz();
      const tamam = await new Promise((ok) => {
        v.sayi.forEach((n, i) => {
          const b = el("div", "varil"); b.style.animationDelay = (-i * 0.7) + "s"; b.appendChild(resimEl("varil")); b.appendChild(el("span", "", String(n))); kutular.push([b, n]);
          A.tikla(b, async () => {
            if (kilit) return; const k = sec.findIndex((x) => x.b === b);
            if (k >= 0) { sec.splice(k, 1); b.classList.remove("secili"); A.Ses.fx("tik"); yaz(); return; }
            sec.push({ b, n }); b.classList.add("secili"); A.Ses.fx("tik"); yaz(); if (sec.length < v.adet) return;
            kilit = true; const l = sec.map((x) => x.n), t = v.carp ? l[0] * l[1] : l.reduce((x, y) => x + y, 0); denemeler.push({ l, fark: t - v.hedef });
            if (t === v.hedef) { yardim.textContent = l.join(isaret) + " = " + t; await bekle(140); A.Ses.fx("ding"); sec.forEach((x) => { parlat(x.b); x.b.classList.add("patla"); }); await bekle(330); return ok(true); }
            A.Ses.fx("yumusak"); yardim.textContent = l.join(isaret) + " = " + t + (t > v.hedef ? ", biraz fazla" : ", biraz az"); await bekle(1100);
            sec.forEach((x) => x.b.classList.remove("secili")); sec = []; yaz();
            if (denemeler.length >= 2) { ipucu = 1; kutular.forEach(([q, m]) => q.classList.toggle("parlayan", m === Math.max(...v.p))); }
            if (denemeler.length >= 5) { yardim.textContent = v.p.join(isaret) + " = " + v.hedef; await bekle(1700); return ok(false); } kilit = false;
          });
          alan.appendChild(b);
        });
      });
      const ilk = tamam && denemeler.length === 1;
      olaylar.push({ duzey, hedef: v.hedef, p: v.p.join("+"), elde: v.elde, tamam: tamam ? 1 : 0, ilk: ilk ? 1 : 0, ipucu, deneme: denemeler, ms: A.simdi() - ts });
      if (tamam) { sandik++; seri = ilk ? seri + 1 : 0; enSeri = Math.max(enSeri, seri); }
      if (ilk) { dus = 0; if (++ust >= 2) { duzey = Math.min(7, duzey + 1); ust = 0; } } else if (!tamam || denemeler.length > 2) { ust = 0; if (++dus >= 2 || !tamam) { duzey = Math.max(1, duzey - 1); dus = 0; } }
      alt.textContent = sandik + " kez yakaladın" + (seri >= 3 ? "  ·  " + seri + " seri!" : ""); ctx.ara(olaylar);
    }
    A.Durum.v.varil = duzey; A.Durum.sakla(); dolgu.style.width = "100%";
    alan.innerHTML = ""; yardim.remove(); pano.textContent = sandik + " kez yakaladın!"; alan.appendChild(resimEl("hazine", "figur")); A.Ses.fx("zafer"); await bekle(1700);
    const el2 = olaylar.filter((o) => o.elde), el0 = olaylar.filter((o) => !o.elde);
    return { ozet: { bicim: 2, tur: olaylar.length, tamam: sandik, ilkDenemede: olaylar.filter((o) => o.ilk).length, ipuclu: olaylar.filter((o) => o.ipucu).length, enSeri, sonDuzey: duzey, eldeli: [el2.filter((o) => o.ilk).length, el2.length], eldesiz: [el0.filter((o) => o.ilk).length, el0.length], ondaKayan: olaylar.reduce((x, o) => x + o.deneme.filter((d) => Math.abs(d.fark) === 10).length, 0) }, olaylar };
  };

  // ---------- Hazine Haritası: önce bütün yolu planla, sonra yürüt ----------
  const OK = { "↑": 0, "→": 90, "↓": 180, "←": 270 }, okSvg = (d) => `<svg viewBox="0 0 24 24" width="62%" height="62%" style="transform:rotate(${OK[d]}deg)" aria-hidden="true"><path d="M12 3 L20 12 H15 V21 H9 V12 H4 Z" fill="currentColor"/></svg>`;
  const YON = { "↑": [0, -1], "→": [1, 0], "↓": [0, 1], "←": [-1, 0] };
  const PLAN = { 1: { b: 4, t: 4, en: 4 }, 2: { b: 5, t: 7, en: 6 }, 3: { b: 5, t: 9, en: 8 }, 4: { b: 6, t: 13, en: 10 }, 5: { b: 6, t: 14, en: 10, kristal: 1 }, 6: { b: 6, t: 14, en: 11, kristal: 1, gizli: 6 }, 7: { b: 7, t: 19, en: 13, kristal: 2, gizli: 7 } };
  function yolBul(b, tas, a, h) {   // en kısa yol uzunluğu
    const u = {}, k = [a]; u[a] = 0;
    while (k.length) { const c = k.shift(); if (c === h) return u[c]; const x = c % b, y = (c / b) | 0; for (const d in YON) { const nx = x + YON[d][0], ny = y + YON[d][1], n = ny * b + nx; if (nx < 0 || ny < 0 || nx >= b || ny >= b || tas.has(n) || n in u) continue; u[n] = u[c] + 1; k.push(n); } }
    return -1;
  }
  function planKur(dz) {
    const P = PLAN[dz], N = P.b * P.b; let enIyi = null;
    for (let i = 0; i < 500; i++) {
      const s = A.karistir([...Array(N).keys()]), bas = s[0], son = s[1], kr = s.slice(2, 2 + (P.kristal || 0)), tas = new Set(s.slice(2 + kr.length, 2 + kr.length + P.t));
      let ds; const y = (a, b) => yolBul(P.b, tas, a, b);
      if (!kr.length) ds = y(bas, son);
      else if (kr.length === 1) { const a = y(bas, kr[0]), c = y(kr[0], son); ds = a < 0 || c < 0 ? -1 : a + c; }
      else { const f = (p, q) => { const a = y(bas, p), c = y(p, q), d = y(q, son); return a < 0 || c < 0 || d < 0 ? 999 : a + c + d; }; ds = Math.min(f(kr[0], kr[1]), f(kr[1], kr[0])); if (ds >= 999) ds = -1; }
      if (ds < 0 || ds > 18) continue;
      const m = { b: P.b, bas, son, kr, tas, enKisa: ds, gizli: P.gizli || 0 };
      if (ds >= P.en) return m; if (!enIyi || ds > enIyi.enKisa) enIyi = m;
    }
    return enIyi;
  }
  A.oyunlar.plan = async (kap, prm, ctx) => {
    const g = govde(kap), olaylar = [], ADET = prm.adet || 6; let duzey = Math.max(1, Math.min(7, A.ayar("plan", (A.Durum.v.plan || 3) - 1))), dus = 0; g.classList.add("planli");
    for (let no = 0; no < ADET; no++) {
      if (ctx.iptal) return asili();
      const m = planKur(duzey), t0 = A.simdi(), EN = m.enKisa + 3; let prog = [], deneme = 0, yuruyor = false, ilkMs = 0, sebep = [], gosterildi = 0;
      g.innerHTML = ""; g.appendChild(noktalar(ADET, no));
      const y = el("div", "yonerge", m.kr.length ? "Kristali al, sandığa ulaş!" : "Sandığa giden yolu çiz!"); g.appendChild(y);
      const tahta = el("div", "tahta"); tahta.style.gridTemplateColumns = tahta.style.gridTemplateRows = `repeat(${m.b},minmax(0,1fr))`; const kare = [];
      for (let i = 0; i < m.b * m.b; i++) { const k = el("div", "kare"); if (m.tas.has(i)) k.appendChild(resimEl("kaya", "tasresim")); if (i === m.son) k.appendChild(resimEl("hazine")); if (m.kr.includes(i)) k.appendChild(resimEl("kristal", "kr" + i)); kare.push(k); tahta.appendChild(k); }
      const kiz = el("div", "yuruyen"), kr = A.kizResmi("kiz_arka"); kiz.appendChild(kr); tahta.appendChild(kiz); g.appendChild(tahta);
      const koy = (c) => { kiz.style.left = ((c % m.b) + 0.5) / m.b * 100 + "%"; kiz.style.top = (((c / m.b) | 0) + 0.5) / m.b * 100 + "%"; }; koy(m.bas);
      const serit = el("div", "program"), tuslar = el("div", "yontus"), islem = el("div", "satirdugme"); g.appendChild(serit); g.appendChild(tuslar); g.appendChild(islem);
      const ciz = () => { serit.innerHTML = prog.length ? prog.map((p) => `<i>${okSvg(p)}</i>`).join("") : "<span>Bütün adımları sırayla diz, sonra yürüt</span>"; };
      Object.keys(YON).forEach((d) => { const b = el("button", "tus yon", okSvg(d)); b.setAttribute("aria-label", d); A.tikla(b, () => { if (yuruyor || prog.length >= EN) return; prog.push(d); A.Ses.fx("tik"); ciz(); }); tuslar.appendChild(b); });
      const sil = el("button", "dugme acik kucuk", "Sil"), yuru = el("button", "dugme kucuk", "Yürü!"); A.tikla(sil, () => { if (yuruyor) return; prog.pop(); A.Ses.fx("tik"); ciz(); }); islem.appendChild(sil); islem.appendChild(yuru);
      let zam = null; const gizle = () => { if (m.gizli) { clearTimeout(zam); tahta.classList.remove("sakli"); zam = setTimeout(() => tahta.classList.add("sakli"), m.gizli * 1000); } };
      if (m.gizli) { const bak = el("button", "dugme acik kucuk", "Haritaya bak"); A.tikla(bak, () => { if (yuruyor || !tahta.classList.contains("sakli")) return; gosterildi++; tahta.classList.remove("sakli"); gizle(); }); islem.insertBefore(bak, yuru); y.textContent += " Kayalar sise girecek."; gizle(); }
      ciz();
      const tamam = await new Promise((ok) => {
        A.tikla(yuru, async () => {
          if (yuruyor || !prog.length) return; yuruyor = true; deneme++; if (!ilkMs) ilkMs = A.simdi() - t0; clearTimeout(zam); tahta.classList.remove("sakli");
          let c = m.bas; const al = new Set(); let son = "eksik"; koy(c); await bekle(200);
          for (let i = 0; i < prog.length; i++) {
            if (ctx.iptal) return; [...serit.children].forEach((x, k) => x.classList.toggle("simdi", k === i));
            const x = c % m.b + YON[prog[i]][0], yy = ((c / m.b) | 0) + YON[prog[i]][1], n = yy * m.b + x;
            if (x < 0 || yy < 0 || x >= m.b || yy >= m.b) { son = "kenar"; break; } if (m.tas.has(n)) { son = "kaya"; kare[n].classList.add("carp"); setTimeout(() => kare[n].classList.remove("carp"), 500); break; }
            c = n; koy(c); A.Ses.fx("tik"); if (m.kr.includes(c)) { al.add(c); const q = kare[c].firstChild; if (q) q.style.opacity = 0.15; A.Ses.fx("pop"); }
            await bekle(230); if (c === m.son && al.size === m.kr.length) { son = "vardi"; break; }
          }
          if (son === "eksik" && c === m.son && al.size < m.kr.length) { son = "kristalsiz"; m.kr.forEach((q) => { if (!al.has(q)) { kare[q].classList.add("parlakare"); setTimeout(() => kare[q].classList.remove("parlakare"), 2600); } }); }
          sebep.push(son);
          if (son === "vardi") { A.Ses.fx("ding"); parlat(kare[m.son]); y.textContent = prog.length === m.enKisa ? "En kısa yol! Harika." : "Sandığı buldun!"; await bekle(850); return ok(true); }
          A.Ses.fx("yumusak"); await bekle(420); koy(m.bas); m.kr.forEach((q) => { if (kare[q].firstChild) kare[q].firstChild.style.opacity = 1; }); ciz(); yuruyor = false;
          if (deneme >= 5) { y.textContent = "Yeni harita geliyor…"; await bekle(700); return ok(false); }
          y.textContent = son === "kristalsiz" ? "Sandık kilitli! Önce kristali al." : son === "kaya" ? "Orada kaya var. Yolu düzelt!" : son === "kenar" ? "Adanın kenarı! Yolu düzelt." : "Biraz daha adım gerek."; gizle();
        });
      });
      clearTimeout(zam);
      olaylar.push({ no: no + 1, duzey, enKisa: m.enKisa, adim: prog.length, tamam: tamam ? 1 : 0, deneme, sebep, ilkMs, gosterildi, ms: A.simdi() - t0 }); ctx.ara(olaylar);
      if (tamam && deneme === 1) { duzey = Math.min(7, duzey + 1); dus = 0; } else if (!tamam || deneme >= 3) { if (++dus >= (tamam ? 2 : 1)) { duzey = Math.max(1, duzey - 1); dus = 0; } }
    }
    A.Durum.v.plan = duzey; A.Durum.sakla();
    return { ozet: { harita: olaylar.length, tamam: olaylar.filter((o) => o.tamam).length, ilkDenemede: olaylar.filter((o) => o.tamam && o.deneme === 1).length, enUzunIlk: Math.max(0, ...olaylar.filter((o) => o.tamam && o.deneme === 1).map((o) => o.enKisa)), sonDuzey: duzey }, olaylar };
  };

  // ---------- Kim Nerede: ipuçlarından sırayı bul ----------
  const HAYVAN = [["marti", "Martı", "Martı’nın"], ["kaplumbaga", "Kaplumbağa", "Kaplumbağa’nın"], ["yengec", "Yengeç", "Yengeç’in"], ["ahtapot", "Ahtapot", "Ahtapot’un"], ["papagan", "Papağan", "Papağan’ın"]];
  const permler = (n) => { const c = []; const f = (a, k) => { if (!k.length) return c.push(a); k.forEach((x, i) => f(a.concat(x), k.slice(0, i).concat(k.slice(i + 1)))); }; f([], [...Array(n).keys()]); return c; };
  function ipucuHavuzu(n, kisi, kolay) {   // her ipucu: [yazı, yerler => doğru mu, güç]
    const ad = (i) => HAYVAN[kisi[i]][1], nin = (i) => HAYVAN[kisi[i]][2], h = [];
    for (let i = 0; i < n; i++) {
      h.push([`${ad(i)} en solda duruyor.`, (y) => y[i] === 0, 3], [`${ad(i)} en sağda duruyor.`, (y) => y[i] === n - 1, 3], [`${ad(i)} uçlardan birinde duruyor.`, (y) => y[i] === 0 || y[i] === n - 1, 1], [`${ad(i)} uçlarda durmuyor.`, (y) => y[i] > 0 && y[i] < n - 1, 1]);
      for (let j = 0; j < n; j++) if (i !== j) {
        h.push([`${ad(i)}, ${nin(j)} hemen sağında.`, (y) => y[i] === y[j] + 1, 2], [`${ad(i)}, ${nin(j)} solunda bir yerde.`, (y) => y[i] < y[j], 1]);
        if (i < j) { h.push([`${ad(i)} ile ${ad(j)} yan yana değil.`, (y) => Math.abs(y[i] - y[j]) !== 1, 1], [`${ad(i)} ile ${ad(j)} yan yana.`, (y) => Math.abs(y[i] - y[j]) === 1, 1]); if (n >= 4) h.push([`${ad(i)} ile ${ad(j)} arasında tam bir kişi var.`, (y) => Math.abs(y[i] - y[j]) === 2, 2]); }
      }
    }
    return kolay ? h : h.filter((x) => x[2] < 3);
  }
  function kimKur(dz) {
    const n = dz <= 1 ? 3 : dz <= 3 ? 4 : 5, tum = permler(n), kisi = A.karistir([0, 1, 2, 3, 4]).slice(0, n);
    for (let d = 0; d < 80; d++) {
      const y = tum[A.rast(tum.length)], h = A.karistir(ipucuHavuzu(n, kisi, dz === 1 || dz === 2 || dz === 4).filter((c) => c[1](y))); let kalan = tum, sec = [];
      for (const c of h) { const k = kalan.filter(c[1]); if (k.length < kalan.length) { sec.push(c); kalan = k; } if (kalan.length === 1) break; }
      if (kalan.length !== 1) continue;
      for (let i = sec.length - 1; i >= 0; i--) { const s = sec.filter((_, k) => k !== i); if (tum.filter((p) => s.every((c) => c[1](p))).length === 1) sec = s; }
      if (sec.length <= n + 1) return { n, kisi, y, ipucu: sec };
    }
    return kimKur(1);
  }
  A.oyunlar.kim = async (kap, prm, ctx) => {
    const g = govde(kap), olaylar = [], ADET = prm.adet || 5; let duzey = Math.max(1, Math.min(5, A.ayar("kim", A.Durum.v.kim || 2)));
    for (let no = 0; no < ADET; no++) {
      if (ctx.iptal) return asili();
      const m = kimKur(duzey), t0 = A.simdi(), yer = Array(m.n).fill(null); let deneme = 0, elde = null, hamle = 0; const yanlis = [];
      g.innerHTML = ""; g.appendChild(noktalar(ADET, no)); const y = el("div", "yonerge", "İskelede kim nerede duruyor?"); g.appendChild(y);
      const ip = el("div", "ipuclari"); m.ipucu.forEach((c) => { const s = el("div", "ipucu", c[0]); A.tikla(s, () => { s.classList.toggle("isaretli"); A.Ses.fx("tik"); }); ip.appendChild(s); }); g.appendChild(ip);
      const sira = el("div", "yerler"), havuz = el("div", "havuz"), tamamB = el("button", "dugme", "Tamam"); g.appendChild(sira); g.appendChild(havuz); g.appendChild(tamamB);
      const ciz = () => {
        sira.innerHTML = ""; havuz.innerHTML = "";
        for (let i = 0; i < m.n; i++) { const k = el("div", "yer" + (yer[i] == null ? "" : " dolu"), `<small>${i + 1}</small>`); if (yer[i] != null) k.appendChild(resimEl(HAYVAN[m.kisi[yer[i]]][0]));
          A.tikla(k, () => { if (elde != null) { const eski = yer.indexOf(elde); if (eski >= 0) yer[eski] = yer[i]; yer[i] = elde; elde = null; hamle++; A.Ses.fx("pop"); } else if (yer[i] != null) { elde = yer[i]; A.Ses.fx("tik"); } ciz(); }); if (elde != null && yer[i] === elde) k.classList.add("elde"); sira.appendChild(k); }
        m.kisi.forEach((h, i) => { if (yer.includes(i)) return; const k = el("div", "kisi" + (elde === i ? " elde" : ""), `<b>${HAYVAN[h][1]}</b>`); k.insertBefore(resimEl(HAYVAN[h][0]), k.firstChild); A.tikla(k, () => { elde = elde === i ? null : i; A.Ses.fx("tik"); ciz(); }); havuz.appendChild(k); });
        tamamB.style.visibility = yer.includes(null) ? "hidden" : "";
      };
      ciz();
      const tamam = await new Promise((ok) => A.tikla(tamamB, async () => {
        if (yer.includes(null)) return; deneme++; const yy = []; yer.forEach((k, i) => { yy[k] = i; });
        if (m.ipucu.every((c) => c[1](yy))) { A.Ses.fx("ding"); y.textContent = "Hepsi yerini buldu!"; parlat(sira); await bekle(900); return ok(true); }
        yanlis.push(m.ipucu.filter((c) => !c[1](yy)).length); A.Ses.fx("yumusak");
        if (deneme >= 4) { y.textContent = "Sıradaki iskeleye geçelim…"; await bekle(800); return ok(false); }
        y.textContent = "Bir ipucu tutmuyor. Tekrar bak.";
      }));
      olaylar.push({ no: no + 1, duzey, kisi: m.n, ipucu: m.ipucu.map((c) => c[0]), tamam: tamam ? 1 : 0, deneme, yanlis, hamle, ms: A.simdi() - t0 }); ctx.ara(olaylar);
      if (tamam && deneme === 1) duzey = Math.min(5, duzey + 1); else if (!tamam) duzey = Math.max(1, duzey - 1);
    }
    A.Durum.v.kim = duzey; A.Durum.sakla();
    return { ozet: { bulmaca: olaylar.length, tamam: olaylar.filter((o) => o.tamam).length, ilkDenemede: olaylar.filter((o) => o.tamam && o.deneme === 1).length, sonDuzey: duzey, enCokKisiIlk: Math.max(0, ...olaylar.filter((o) => o.tamam && o.deneme === 1).map((o) => o.kisi)) }, olaylar };
  };

  // ---------- Martıya Mesaj: kendi cümleleriyle anlatma ----------
  A.oyunlar.mesaj = async (kap, prm) => {
    const g = govde(kap); g.classList.add("mesajli");
    const ust = el("div", "mesajust"); ust.appendChild(resimEl("marti", "figur salin")); ust.appendChild(el("div", "yonerge", prm.soru || "Martı Kaptan hikâyeyi kaçırdı. Ona ne olduğunu anlat!")); g.appendChild(ust);
    const k = el("div", "metin mektup"), ta = el("textarea"); ta.placeholder = "Sevgili Martı Kaptan…"; ta.setAttribute("rows", "6"); k.appendChild(ta); g.appendChild(k);
    const s = el("div", "satirdugme"), gec = el("button", "dugme acik kucuk", "Şimdi değil"), yolla = el("button", "dugme", "Şişeyi denize bırak"); s.appendChild(gec); s.appendChild(yolla); g.appendChild(s);
    const t0 = A.simdi(); let ilk = 0, silme = 0; yolla.style.visibility = "hidden";
    ta.addEventListener("input", (e) => { if (!ilk) ilk = A.simdi() - t0; if (e.inputType && e.inputType.indexOf("delete") === 0) silme++; yolla.style.visibility = ta.value.trim().length >= 12 ? "" : "hidden"; });
    if (!prm.sessiz) A.Ses.cal("mesaj");
    const yollandi = await new Promise((ok) => { A.tikla(gec, () => ok(false)); A.tikla(yolla, () => { if (ta.value.trim().length >= 12) ok(true); }); });
    ta.blur(); A.Ses.sus(); const yazi = ta.value.trim().slice(0, 3000), ms = A.simdi() - t0;
    const yazisma = []; let cevapDurum = yollandi ? "hazir" : "";
    if (yollandi) {
      // Mektup şişeyle gider; cevap bu sırada istenir. 22 saniyede gelmezse hazır cümle gösterilir.
      const sor = async (o) => { if (A.ONIZLEME === "sessiz") return null; const c = new AbortController(), z = setTimeout(() => c.abort(), 22000); try { const q = await fetch("/api/marti/", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(o), signal: c.signal }); if (!q.ok) return null; const v = await q.json(); return v && typeof v.cevap === "string" && v.cevap ? v : null; } catch (e) { return null; } finally { clearTimeout(z); } };
      const yolda = async (is) => { g.innerHTML = ""; g.appendChild(resimEl("sise", "figur salin")); const y = el("div", "yonerge", "Şişe Martı Kaptan’a doğru yüzüyor…"); g.appendChild(y); A.Ses.fx("pop"); const z = setTimeout(() => { y.textContent = "Martı Kaptan gözlüğünü taktı, okuyor…"; }, 2600), [v] = await Promise.all([is, bekle(2200)]); clearTimeout(z); return v; };
      const goster = (v, soruVar) => new Promise((ok) => {
        g.innerHTML = ""; const u = el("div", "mesajust"); u.appendChild(resimEl("marti", "figur")); u.appendChild(el("div", "yonerge", "Martı Kaptan’dan cevap var!")); g.appendChild(u); A.Ses.fx("zafer");
        const m = el("div", "metin mektup cevap"), ic = el("div", "ic"), p1 = el("p"); p1.textContent = v.cevap; ic.appendChild(p1); if (soruVar) { const p2 = el("p", "kaptansoru"); p2.textContent = v.soru; ic.appendChild(p2); } m.appendChild(ic); g.appendChild(m);
        const d = el("div", "satirdugme"); if (!soruVar) { const b = el("button", "dugme", "Devam"); A.tikla(b, () => ok("")); d.appendChild(b); g.appendChild(d); return; }
        const t = el("textarea", "kisayanit"); t.setAttribute("rows", "2"); t.placeholder = "İstersen cevap yaz…"; g.appendChild(t); const b1 = el("button", "dugme acik kucuk", "Devam"), b2 = el("button", "dugme kucuk", "Cevabı yolla"); b2.style.visibility = "hidden"; t.addEventListener("input", () => { b2.style.visibility = t.value.trim().length >= 2 ? "" : "hidden"; }); A.tikla(b1, () => { t.blur(); ok(""); }); A.tikla(b2, () => { const x = t.value.trim(); if (x.length < 2) return; t.blur(); ok(x.slice(0, 1200)); }); d.appendChild(b1); d.appendChild(b2); g.appendChild(d);
      });
      const v1 = await yolda(sor({ hikaye: prm.hikaye, mektup: yazi }));
      if (!v1) { await goster({ cevap: "Mektubunu aldım, teşekkür ederim! Şimdi kamarama çekilip baştan okuyacağım." }, false); }
      else {
        cevapDurum = v1.hassas ? "hassas" : "cevap"; yazisma.push({ kim: "marti", yazi: v1.cevap, soru: v1.soru || "", hassas: v1.hassas ? 1 : 0 }); const yanit = await goster(v1, !!v1.soru);
        if (yanit) { yazisma.push({ kim: "cocuk", yazi: yanit }); const v2 = await yolda(sor({ hikaye: prm.hikaye, mektup: yazi, onceki: v1.cevap + "\n" + v1.soru, yanit })); const son = v2 || { cevap: "Cevabını da okudum, teşekkür ederim! Rüzgâr çıktı, yelkenlere koşmam gerek. Görüşürüz!" }; yazisma.push({ kim: "marti", yazi: son.cevap, hazir: v2 ? 0 : 1, hassas: son.hassas ? 1 : 0 }); if (son.hassas) cevapDurum = "hassas"; await goster(son, false); }
      }
    }
    return { ozet: { hikaye: prm.hikaye, yollandi: yollandi ? 1 : 0, cevap: cevapDurum, karsilik: yazisma.filter((x) => x.kim === "cocuk").length, kelime: yazi ? yazi.split(/\s+/).length : 0, cumle: yazi ? yazi.split(/[.!?\n]+/).filter((x) => x.trim()).length : 0, ilkMs: ilk, ms, silme }, olaylar: [{ yazi }].concat(yazisma) };
  };

  // ---------- Eş Taşlar: 1, 2 ya da 3 kişi ----------
  A.oyunlar.eslesme = async (kap, prm, ctx) => {
    const g = govde(kap), kisi = prm.kisi || 1, set = prm.set ? A.ESLER[prm.set] : null; g.classList.add("esli");
    const ciftler = set ? A.karistir(set).slice(0, prm.cift || 8).map((c, i) => [{ i, t: c[0] }, { i, t: c[1] }])
      : A.karistir(["marti", "kaplumbaga", "yengec", "ahtapot", "papagan", "yarasa", "atesbocegi", "kabuk", "yildiz", "hazine", "cicek", "pusula", "varil", "miknatis", "sise"]).slice(0, prm.cift || 10).map((r, i) => [{ i, r }, { i, r }]);
    const kart = A.karistir(ciftler.flat()), skor = Array(kisi).fill(0), olaylar = []; let sira = 0, acik = [], kilit = false, hamle = 0, kalan = ciftler.length; const gorulen = new Set(); let bosa = 0; const t0 = A.simdi();
    const y = el("div", "yonerge", ""), tahta = el("div", "eskart n" + kart.length); g.appendChild(y); g.appendChild(tahta);
    const yaz = () => { y.innerHTML = kisi === 1 ? (set ? "Anlamca eş olanları bul" : "Eşleri bul") : OYUNCU.slice(0, kisi).map((o, i) => `<span class="oy${i === sira ? " sirada" : ""}" style="--r:${o[1]}">${o[0]} ${skor[i]}</span>`).join(""); }; yaz();
    await new Promise((bitti) => {
      kart.forEach((c, k) => {
        const d = el("div", "ekart", `<div class="ic"><div class="on"></div><div class="yuz">${c.r ? `<img src="${A.Gorsel.yol(c.r)}" alt="">` : `<b>${c.t}</b>`}</div></div>`);
        A.tikla(d, async () => {
          if (kilit || ctx.iptal || d.classList.contains("acik")) return; d.classList.add("acik"); A.Ses.fx("tik"); acik.push({ d, c, k }); if (acik.length < 2) return;
          kilit = true; hamle++; const [a, b] = acik, es = a.c.i === b.c.i; if (!es && gorulen.has(a.k) && [...gorulen].some((q) => q !== a.k && kart[q].i === a.c.i)) bosa++;   // eşi daha önce görülmüştü
          gorulen.add(a.k); gorulen.add(b.k); olaylar.push([a.c.i, b.c.i, es ? 1 : 0, A.simdi() - t0]);
          await bekle(es ? 420 : 950);
          if (es) { skor[sira]++; kalan--; A.Ses.fx("ding"); parlat(b.d); a.d.classList.add("bulundu"); b.d.classList.add("bulundu"); } else { a.d.classList.remove("acik"); b.d.classList.remove("acik"); sira = (sira + 1) % kisi; }
          acik = []; kilit = false; yaz(); if (!kalan) bitti();
        });
        tahta.appendChild(d);
      });
    });
    const en = Math.max(...skor), kaz = skor.map((s, i) => (s === en ? OYUNCU[i][0] : null)).filter(Boolean);
    A.Ses.fx("zafer"); y.textContent = kisi === 1 ? hamle + " hamlede bitti!" : kaz.length > 1 ? "Berabere! " + kaz.join(" ve ") : kaz[0] + " kazandı!"; await bekle(1900);
    return { ozet: { kisi, cift: ciftler.length, hamle, unutma: bosa, set: prm.set || "", skor: skor.join("-"), sn: Math.round((A.simdi() - t0) / 1000) }, olaylar: kisi === 1 ? olaylar : [] };
  };

  // ---------- Zincir: sırayı tekrarla, bir taş ekle. 1, 2 ya da 3 kişi ----------
  A.oyunlar.zincir = async (kap, prm, ctx) => {
    const g = govde(kap), kisi = prm.kisi || 1, y = el("div", "yonerge", ""), iz = el("div", "izgara"), alt = el("div", "altyazi", ""), taslar = [];
    for (let i = 0; i < 9; i++) { const t = el("div", "tas"); taslar.push(t); iz.appendChild(t); } g.appendChild(y); g.appendChild(iz); g.appendChild(alt);
    let bekleyen = null; taslar.forEach((t, i) => A.tikla(t, () => { if (!bekleyen) return; t.classList.add("bas"); setTimeout(() => t.classList.remove("bas"), 170); A.Ses.fx("pop"); bekleyen(i); }));
    const dokunus = () => new Promise((ok) => { bekleyen = (i) => { bekleyen = null; ok(i); }; });
    const zincir = [], oyunda = [...Array(kisi).keys()]; let s = 0, enUzun = 0; const t0 = A.simdi();
    const yaz = (m) => { y.innerHTML = kisi === 1 ? m : `<span class="oy sirada" style="--r:${OYUNCU[oyunda[s]][1]}">${OYUNCU[oyunda[s]][0]}</span> ${m}`; };
    while (true) {
      if (ctx.iptal) return asili(); alt.textContent = "Zincir: " + zincir.length;
      if (kisi === 1) { let r; do r = A.rast(9); while (r === zincir[zincir.length - 1]); zincir.push(r); yaz("İzle…"); await bekle(550); for (const i of zincir) { taslar[i].classList.add("yan"); A.Ses.fx("pop"); await bekle(Math.max(260, 460 - zincir.length * 14)); taslar[i].classList.remove("yan"); await bekle(150); } yaz("Şimdi sen!"); }
      else yaz(zincir.length ? "tekrarla, sonra bir taş ekle" : "bir taş seç");
      let hata = false; for (let i = 0; i < zincir.length; i++) { const d = await dokunus(); if (d !== zincir[i]) { hata = true; break; } await bekle(60); }
      if (!hata) { enUzun = Math.max(enUzun, zincir.length); if (kisi > 1) { yaz("şimdi yeni taş!"); zincir.push(await dokunus()); A.Ses.fx("ding"); s = (s + 1) % oyunda.length; await bekle(350); } else { A.Ses.fx("ding"); await bekle(400); } continue; }
      A.Ses.fx("yumusak"); if (kisi === 1) break;
      const cikan = oyunda.splice(s, 1)[0]; if (oyunda.length === 1) { s = 0; break; } s = s % oyunda.length; y.textContent = OYUNCU[cikan][0] + " bu turu izliyor"; zincir.length = 0; await bekle(1400);
    }
    A.Ses.fx("zafer"); y.textContent = kisi === 1 ? enUzun + " taşlık zincir!" : OYUNCU[oyunda[0]][0] + " kazandı! En uzun zincir " + enUzun; await bekle(1900);
    return { ozet: { kisi, enUzun, sn: Math.round((A.simdi() - t0) / 1000) }, olaylar: [] };
  };
  A.icTest = { varilTuru, planKur, kimKur, permler };
})();
