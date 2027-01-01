// Gizli Ada — üç şeritli koşu oyunu ve ona dayalı görevler (rota, sayı kapıları, serbest koşu)
(() => {
  const A = window.Ada;
  const RENK = { mavi: "#2F7DE1", sari: "#F5B800", kirmizi: "#E2483D", yesil: "#2FA866", notr: "#7A5BD0" };
  A.RENK = RENK;

  A.Kosu = function (kap) {
    const kok = A.el("div", "kosu"); kap.appendChild(kok);
    const cv = A.el("canvas"); kok.appendChild(cv);
    const pano = A.el("div", "pano gizli"); kok.appendChild(pano);
    const g = cv.getContext("2d");
    let W = 0, H = 0, calisiyor = false, son = 0, kare = 0;
    let serit = 0, px = 0, yol = 0, zip = 0, yildiz = 0, satirNo = 0, carpti = false, zt = 0;   // zt: zıplamada kalan süre
    const ZIP = 0.58, havada = () => zt > ZIP * 0.12 && zt < ZIP * 0.9;
    let nesne = [], sayac = [], degisim = [];
    const api = { hiz: 14, carpma: null, fon: "bg_kosu", kalkan: 0, miknatis: 0, yumusak: false, carpisma: 0 };

    function boyut() {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      W = kok.clientWidth || 800; H = kok.clientHeight || 600;
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); g.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    const ufuk = () => H * 0.30, taban = () => H * 0.84;
    const olcek = (d) => 1 / (1 + Math.max(-0.5, d) * 0.045);
    const yE = (d) => ufuk() + (taban() - ufuk()) * olcek(d);
    const sw = () => Math.min(W * 0.30, 200);
    const xE = (s, d) => W / 2 + s * sw() * olcek(d);

    // ---- girdi
    let bas = null;
    function git(yon) { const y = Math.max(-1, Math.min(1, serit + yon)); if (y !== serit) { serit = y; degisim.push(Math.round(performance.now())); A.Ses.fx("tik"); } }
    function zipla() { if (zt <= 0) { zt = ZIP; A.Ses.fx("tik"); } }
    kok.addEventListener("pointerdown", (e) => { if (e.target.closest("button")) return; bas = { x: e.clientX, y: e.clientY, oldu: false }; });
    kok.addEventListener("pointermove", (e) => {
      if (!bas || bas.oldu) return; const dx = e.clientX - bas.x, dy = e.clientY - bas.y;
      if (Math.abs(dx) > 20 && Math.abs(dx) >= Math.abs(dy)) { bas.oldu = true; git(dx > 0 ? 1 : -1); }
      else if (dy < -24) { bas.oldu = true; zipla(); }
    });
    kok.addEventListener("pointerup", (e) => {
      if (!bas) return; const b0 = bas; bas = null; if (b0.oldu) return;
      const r = kok.getBoundingClientRect(), x = e.clientX - r.left; if (x < W * 0.42) git(-1); else if (x > W * 0.58) git(1); else zipla();
    });
    kok.addEventListener("pointercancel", () => { bas = null; });
    const tus = (e) => { if (!calisiyor) return; if (e.key === "ArrowLeft" || e.key === "a") git(-1); if (e.key === "ArrowRight" || e.key === "d") git(1); if (e.key === "ArrowUp" || e.key === "w" || e.key === " ") zipla(); };
    window.addEventListener("keydown", tus);

    // ---- çizim (resimler hazırsa onlarla, değilse sade şekillerle)
    const G = (ad) => A.Gorsel.hazir(ad), boyaDepo = {};
    function boyali(renk) {   // açık renkli taş kapıyı istenen renge boyar
      const im = G("kapi"); if (!im) return null; if (renk === "notr") return im;
      if (!boyaDepo[renk]) {
        const c = document.createElement("canvas"); c.width = im.naturalWidth; c.height = im.naturalHeight; const x = c.getContext("2d");
        x.drawImage(im, 0, 0); x.globalCompositeOperation = "multiply"; x.fillStyle = RENK[renk]; x.fillRect(0, 0, c.width, c.height);
        x.globalCompositeOperation = "destination-in"; x.drawImage(im, 0, 0); boyaDepo[renk] = c;
      }
      return boyaDepo[renk];
    }
    function yuvar(x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
    function resim(im, x, yAlt, w) { const h = w * (im.naturalHeight || im.height) / (im.naturalWidth || im.width); g.drawImage(im, x - w / 2, yAlt - h, w, h); return h; }
    function golge(x, y, w) { g.fillStyle = "rgba(40,25,5,.25)"; g.beginPath(); g.ellipse(x, y, w * 0.5, w * 0.11, 0, 0, 7); g.fill(); }
    function arka() {
      const u = ufuk(), fon = G(api.fon) || G("bg_kosu"), aksam = api.fon === "bg_kosu2";
      if (fon) { const ol = Math.max(W / fon.naturalWidth, u / (fon.naturalHeight * 0.66)), w = fon.naturalWidth * ol, h = fon.naturalHeight * ol; g.drawImage(fon, (W - w) / 2, u - h * 0.66, w, h); }
      else { const gr0 = g.createLinearGradient(0, 0, 0, u); gr0.addColorStop(0, "#7CCBE0"); gr0.addColorStop(1, "#D8F3F1"); g.fillStyle = gr0; g.fillRect(0, 0, W, u); }
      let gr = g.createLinearGradient(0, u, 0, H); gr.addColorStop(0, aksam ? "#C98F86" : "#F3DFA6"); gr.addColorStop(1, aksam ? "#A8685C" : "#E7C781"); g.fillStyle = gr; g.fillRect(0, u, W, H - u);
      const uzak = 150, yakin = -6;
      g.fillStyle = "rgba(255,255,255,.55)"; g.fillRect(0, u - 1, W, 3);
      // ahşap iskele: gövde, tahta aralıkları, şerit ipleri, kenar kirişleri
      gr = g.createLinearGradient(0, u, 0, H); gr.addColorStop(0, aksam ? "#8F6250" : "#C99A62"); gr.addColorStop(1, aksam ? "#744A38" : "#A9743F");
      g.fillStyle = gr; g.beginPath(); g.moveTo(xE(-1.6, uzak), yE(uzak)); g.lineTo(xE(1.6, uzak), yE(uzak)); g.lineTo(xE(1.6, yakin), yE(yakin) + 90); g.lineTo(xE(-1.6, yakin), yE(yakin) + 90); g.closePath(); g.fill();
      for (let i = 0; i < 60; i++) {
        const d = i * 2.6 - (yol % 2.6) - 5; if (d > uzak) break; const o = olcek(d), y = yE(d);
        g.strokeStyle = i % 2 ? "rgba(70,40,12,.42)" : "rgba(70,40,12,.28)"; g.lineWidth = Math.max(0.6, 3.2 * o);
        g.beginPath(); g.moveTo(xE(-1.6, d), y); g.lineTo(xE(1.6, d), y); g.stroke();
      }
      g.strokeStyle = "rgba(255,240,205,.55)"; g.lineWidth = 3; g.setLineDash([14, 12]); g.lineDashOffset = (yol * 18) % 26;
      for (const s of [-0.5, 0.5]) { g.beginPath(); g.moveTo(xE(s, uzak), yE(uzak)); g.lineTo(xE(s, yakin), yE(yakin) + 90); g.stroke(); }
      g.setLineDash([]);
      const hz = Math.min(1, Math.max(0, (api.hiz - 14) / 26));
      if (hz > 0) { g.strokeStyle = "rgba(255,255,255," + (0.16 + hz * 0.3) + ")"; g.lineWidth = 2.5; for (let i = 0; i < 16; i++) { const s = (i % 2 ? 1 : -1) * (2.0 + (i * 0.43) % 2.6), d0 = ((i * 13.7 - yol * 1.5) % 70 + 70) % 70, d1 = d0 + 2.5 + hz * 6; g.beginPath(); g.moveTo(xE(s, d0), yE(d0)); g.lineTo(xE(s, d1), yE(d1)); g.stroke(); } }
      for (const s of [-1.6, 1.6]) { g.strokeStyle = "#6B4423"; g.lineWidth = 9; g.beginPath(); g.moveTo(xE(s, uzak), yE(uzak)); g.lineTo(xE(s, yakin), yE(yakin) + 90); g.stroke(); g.strokeStyle = "rgba(255,225,170,.5)"; g.lineWidth = 2; g.beginPath(); g.moveTo(xE(s, uzak) - Math.sign(s) * 3, yE(uzak)); g.lineTo(xE(s, yakin) - Math.sign(s) * 3, yE(yakin) + 90); g.stroke(); }
    }
    function kenarlar() {   // yol kenarındaki palmiyeler, uzaktan yakına
      const pal = G("palmiye"), liste = [];
      for (let i = 0; i < 7; i++) for (const yan of [-1, 1]) { const d = ((i * 24 - (yol % 24)) + 24 * 7) % (24 * 7) - 3 + (yan > 0 ? 11 : 0); if (d < 140) liste.push({ d, yan }); }
      return liste.map((k) => ({ d: k.d, ciz: () => {
        const o = olcek(k.d), x = xE(k.yan * 2.5, k.d), y = yE(k.d);
        if (pal) { golge(x, y, 120 * o); resim(pal, x, y + 6 * o, 330 * o); }
        else { g.fillStyle = "#8A5A33"; g.fillRect(x - 5 * o, y - 110 * o, 10 * o, 110 * o); g.fillStyle = "#2E8F5B"; g.beginPath(); g.ellipse(x, y - 120 * o, 40 * o, 22 * o, 0, 0, 7); g.fill(); }
      } }));
    }
    function nesneCiz(n) {
      const o = olcek(n.d), x = xE(n.serit, n.d), y = yE(n.d), b = sw();
      if (n.d > 200 || n.d < -5) return;
      if (n.tip === "yildiz") {
        if (n.alindi) return; const im = G("yildiz"), yy = y - b * 0.18 * o + Math.sin(zip * 0.6 + n.d) * 4 * o;
        if (im) resim(im, x, yy, b * 0.44 * o); else { g.fillStyle = "#FFC53D"; g.beginPath(); g.arc(x, yy - b * 0.2 * o, b * 0.18 * o, 0, 7); g.fill(); }
      } else if (n.tip === "guc") {
        if (n.alindi) return; const im = G(n.guc), yy = y - b * 0.12 * o + Math.sin(zip * 0.5) * 7 * o; golge(x, y, b * 0.5 * o); if (im) resim(im, x, yy, b * 0.62 * o);
      } else if (n.tip === "engel") {
        if (n.yuksek) { const pal = G("palmiye"), w = b * 1.25 * o; golge(x, y, w * 0.5); if (pal) resim(pal, x, y + w * 0.03, w); else { g.fillStyle = "#8A5A33"; g.fillRect(x - w * 0.08, y - w * 1.2, w * 0.16, w * 1.2); } }
        else { const im = G("kaya"), w = b * 0.8 * o; golge(x, y, w);
          if (im) resim(im, x, y + w * 0.05, w); else { yuvar(x - w / 2, y - w * 0.55, w, w * 0.55, w * 0.12); g.fillStyle = "#8D6B4F"; g.fill(); } }
      } else if (n.tip === "kapi") {
        const im = boyali(n.renk), w = b * 1.02 * o; let h = w * 1.2;
        g.globalAlpha = n.gecti && !n.secildi ? 0.3 : 1;
        if (im && n.renk !== "notr") { const gr = g.createLinearGradient(0, y - w * 0.95, 0, y); gr.addColorStop(0, RENK[n.renk]); gr.addColorStop(1, RENK[n.renk] + "55"); g.fillStyle = gr; yuvar(x - w * 0.3, y - w * 0.92, w * 0.6, w * 0.92, w * 0.28); g.fill(); }
        if (im) h = resim(im, x, y + w * 0.03, w);
        else { g.fillStyle = RENK[n.renk] || RENK.notr; yuvar(x - w / 2, y - h, w, h, w * 0.28); g.fill(); g.fillStyle = "rgba(255,255,255,.3)"; yuvar(x - w * 0.36, y - h * 0.88, w * 0.72, h * 0.88, w * 0.2); g.fill(); }
        if (n.etiket) {
          const pw = w * 0.62, ph = w * 0.4, py = y - h * 0.5;
          g.fillStyle = "#FFF6DF"; yuvar(x - pw / 2, py - ph / 2, pw, ph, ph * 0.28); g.fill(); g.lineWidth = Math.max(1, w * 0.025); g.strokeStyle = "#8E7444"; g.stroke();
          g.fillStyle = "#3A2A18"; g.font = `800 ${Math.max(8, ph * (n.etiket.length > 2 ? 0.62 : 0.78))}px "Baloo 2", sans-serif`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(n.etiket, x, py + ph * 0.04);
        }
        g.globalAlpha = 1;
      }
    }
    function oyuncuCiz() {
      const b = sw(), x = W / 2 + px * b, yuk = zt > 0 ? Math.sin(Math.PI * (1 - zt / ZIP)) * b * 0.4 : 0, zipY = Math.abs(Math.sin(zip)) * b * 0.05 + yuk, im = A.kiz("kiz_arka");
      golge(x, taban() + b * 0.02, b * 0.62 * (1 - yuk / (b * 1.4)));
      if (im) { g.save(); g.translate(x, taban() - zipY); g.rotate((serit - px) * 0.16); resim(im, 0, b * 0.04, b * 0.86); g.restore();
        if (api.kalkan) { const ka = G("kalkan"); if (ka) { g.globalAlpha = 0.75; resim(ka, x, taban() - zipY + b * 0.2, b * 1.75); g.globalAlpha = 1; } } return; }
      const y = taban() - zipY, r = b * 0.27;
      g.fillStyle = "#E3A72F"; g.beginPath(); g.arc(x, y - r, r, 0, 7); g.fill(); g.fillStyle = "#1B7A86"; g.beginPath(); g.arc(x, y - r * 2.1, r * 0.6, 0, 7); g.fill();
    }

    // ---- oyun döngüsü
    function adim(t) {
      if (!calisiyor) return;
      const dt = Math.min(0.05, (t - son) / 1000 || 0); son = t;
      px += (serit - px) * Math.min(1, dt * 22); yol += api.hiz * dt; zip += dt * Math.min(api.hiz, 26) * 0.42; if (zt > 0) zt = Math.max(0, zt - dt); if (api.miknatis > 0) api.miknatis = Math.max(0, api.miknatis - dt);
      for (const n of nesne) {
        n.d -= api.hiz * dt;
        if (api.miknatis > 0 && n.tip === "yildiz" && !n.alindi && !n.gecti && n.d < 15) { n.serit += (px - n.serit) * Math.min(1, dt * 12); if (n.d < 3) { n.alindi = true; n.gecti = true; yildiz++; A.Ses.fx("pop"); } }
        if (!n.gecti && n.d <= 0.4) {
          n.gecti = true;
          if (n.tip === "yildiz" && n.serit === serit) { n.alindi = true; yildiz++; A.Ses.fx("pop"); }
          if (n.tip === "guc" && n.serit === serit) { n.alindi = true; A.Ses.fx("ding"); if (n.guc === "kalkan") api.kalkan = 1; else api.miknatis = 8; }
          if (n.tip === "engel" && n.serit === serit && !carpti && (n.yuksek || !havada())) {
            A.Ses.fx("yumusak"); api.carpisma++;
            if (api.kalkan) api.kalkan = 0; else if (!api.yumusak) { carpti = true; if (api.carpma) api.carpma(); }
          }
          if (n.tip === "kapi" && n.satir && !n.satir.bitti) {
            n.satir.bitti = true; nesne.forEach((m) => { if (m.satir === n.satir) m.gecti = true; });
            const sec = nesne.find((m) => m.satir === n.satir && m.serit === serit); if (sec) sec.secildi = true;
            n.satir.ok({ serit, kapi: sec || null, t: Math.round(performance.now()), degisim: degisim.filter((x) => x >= n.satir.t0) });
          }
        }
      }
      nesne = nesne.filter((n) => n.d > -6);
      for (const s of sayac) { s.kalan -= dt; if (s.kalan <= 0 && !s.bitti) { s.bitti = true; s.ok(); } }
      sayac = sayac.filter((s) => !s.bitti);
      arka();
      const cizilecek = kenarlar().concat(nesne.map((n) => ({ d: n.d, ciz: () => nesneCiz(n) }))).sort((a, b) => b.d - a.d);
      cizilecek.forEach((c) => { if (c.d >= 0) c.ciz(); }); oyuncuCiz(); cizilecek.forEach((c) => { if (c.d < 0) c.ciz(); });
      kare = requestAnimationFrame(adim);
    }

    // ---- dışa açılanlar
    api.basla = () => { boyut(); calisiyor = true; son = performance.now(); kare = requestAnimationFrame(adim); };
    api.bitir = () => { calisiyor = false; cancelAnimationFrame(kare); window.removeEventListener("keydown", tus); window.removeEventListener("resize", boyut); };
    api.sure = (sn) => new Promise((ok) => sayac.push({ kalan: sn, ok }));
    api.pano = (yazi, kucuk) => { if (yazi == null) { pano.className = "pano gizli"; return; } pano.className = "pano" + (kucuk ? " kucuk" : ""); pano.textContent = yazi; };
    api.kutla = (n) => { yildiz += n || 1; A.Ses.fx("ding"); const r = kok.getBoundingClientRect(); for (let i = 0; i < 5; i++) setTimeout(() => A.parla(r.left + W / 2 + px * sw() + (i - 2) * 30, r.top + taban() - sw() * 0.9), i * 60); };
    // kapı satırı: kapilar = [{renk, etiket}] soldan sağa; geçilince çözülür
    api.satir = (kapilar, mesafe) => new Promise((ok) => {
      const s = { ok, bitti: false, t0: Math.round(performance.now()), no: ++satirNo };
      kapilar.forEach((k, i) => nesne.push({ tip: "kapi", serit: i - 1, d: mesafe || 64, renk: k.renk, etiket: k.etiket, satir: s }));
    });
    api.geriIt = (m) => { nesne.forEach((n) => { if (n.tip === "kapi" && !n.gecti) n.d += m; }); };
    api.enYakinKapi = () => { let e = 999; nesne.forEach((n) => { if (n.tip === "kapi" && !n.gecti) e = Math.min(e, n.d); }); return e; };
    api.yildizDiz = (s, d0, adet) => { for (let i = 0; i < adet; i++) nesne.push({ tip: "yildiz", serit: s, d: d0 + i * 7 }); };
    api.gucKoy = (s, d, guc) => nesne.push({ tip: "guc", serit: s, d, guc });
    api.engelKoy = (s, d, yuksek) => nesne.push({ tip: "engel", serit: s, d, yuksek: !!yuksek });
    api.araYol = async (sn) => { api.yildizDiz(A.rast(3) - 1, 34, Math.max(2, Math.round(sn * api.hiz / 9))); await api.sure(sn); };
    Object.defineProperty(api, "yildiz", { get: () => yildiz });
    Object.defineProperty(api, "yol", { get: () => yol });
    Object.defineProperty(api, "serit", { get: () => serit });
    api.kok = kok;
    window.addEventListener("resize", boyut);
    return api;
  };

  // beklenen rengi ve çeldiricileri üç şeride dağıtır
  function satirKur(beklenen, anilan) {
    const hepsi = ["mavi", "sari", "kirmizi", "yesil"].filter((r) => r !== beklenen);
    const once = A.karistir(hepsi.filter((r) => anilan.includes(r))), sonra = A.karistir(hepsi.filter((r) => !anilan.includes(r)));
    const cel = once.concat(sonra).slice(0, 2);
    return A.karistir([beklenen, cel[0], cel[1]]).map((r) => ({ renk: r }));
  }

  // ---------- Sesli yönerge koşusu ----------
  A.oyunlar.rota = async (kap, prm, ctx) => {
    const k = A.Kosu(kap); ctx.kapat(() => k.bitir()); k.hiz = 24; k.basla();
    const olaylar = [];
    const tekrarDugme = A.el("button", "dugme acik kucuk", "Tekrar dinle");
    tekrarDugme.style.cssText = "position:absolute;right:16px;bottom:22px;z-index:6;display:none"; k.kok.appendChild(tekrarDugme);
    let tekrarIste = null; A.tikla(tekrarDugme, () => { if (tekrarIste) tekrarIste(); });
    await k.araYol(1.0);
    // uyarlamalı: iki tam doğru üst basamağa çıkarır, iki yanlış bir alta indirir; her doğruda koşu hızlanır
    const HAVUZ = { 1: ["y1", "y2", "y3", "y4"], 2: ["y5", "y6", "y7", "y8"], 3: ["y9", "y10"], 4: ["y11", "y12", "y13"], 5: ["y14", "y15", "y16"], 6: ["y17", "y18", "y19"], 7: ["y20", "y21", "y22"] }, EN = 7;
    const kayitli = A.Durum.v.rota || 0, kullanilan = {};
    let duzey = prm.uyarla ? Math.max(1, Math.min(EN, A.ayar("rota", kayitli ? kayitli - 1 : 2))) : 0, ust = 0, alt = 0, enYuksek = 0;
    const sec = (d) => { const h = HAVUZ[d], bos = h.filter((x) => !kullanilan[x]); const id = (bos.length ? bos : h)[A.rast((bos.length ? bos : h).length)]; kullanilan[id] = 1; return id; };
    const adet = prm.uyarla ? (prm.adet || 8) : prm.liste.length;
    for (let no = 0; no < adet; no++) {
      const id = prm.uyarla ? (no === 0 && !kayitli ? sec(1) : sec(duzey)) : prm.liste[no];
      const y = A.YONERGE[id], t0 = A.simdi(), buDuzey = prm.uyarla ? (no === 0 && !kayitli ? 1 : duzey) : 0, buHiz = Math.round(k.hiz); let tekrar = 0, sesVar = true;
      k.pano("Dinle…", true);
      sesVar = await A.Ses.cal(id);
      if (!sesVar) k.pano("Ses açılamadı", true); else k.pano(null);
      const anilan = y.sira.concat(y.yasak ? [y.yasak] : []);
      const kurulum = y.sira.map((r) => satirKur(r, anilan));
      const sonuc = kurulum.map((kap3, i) => k.satir(kap3, 82 + i * 42));
      tekrarDugme.style.display = "";
      let caliyor = false;
      tekrarIste = async () => { if (caliyor || k.enYakinKapi() < 26) return; caliyor = true; tekrar++; k.geriIt(120 - Math.min(120, k.enYakinKapi())); k.pano("Dinle…", true); await A.Ses.cal(id); k.pano(null); caliyor = false; };
      const r = await Promise.all(sonuc);
      tekrarIste = null; tekrarDugme.style.display = "none";
      const secilen = r.map((x) => (x.kapi ? x.kapi.renk : "-"));
      const dogruS = secilen.filter((s, i) => s === y.sira[i]).length, tam = dogruS === y.sira.length;
      if (tam) k.kutla(2);
      olaylar.push({ id, adim: y.sira.length, tur: y.tur || "sira", beklenen: y.sira.join(">"), secilen: secilen.join(">"), tam: tam ? 1 : 0, dogruAdim: dogruS, yasakSecildi: y.yasak && secilen.includes(y.yasak) ? 1 : 0, tekrar, ses: sesVar ? 1 : 0, duzey: buDuzey, hiz: buHiz, ms: A.simdi() - t0, degisim: r.reduce((a, x) => a + x.degisim.length, 0) });
      ctx.ara(olaylar);
      if (prm.uyarla) {
        if (tam) { enYuksek = Math.max(enYuksek, buDuzey); k.hiz = Math.min(38, k.hiz + 2); alt = 0; if (buDuzey === duzey && ++ust >= 2) { duzey = Math.min(EN, duzey + 1); ust = 0; } }
        else { k.hiz = Math.max(22, k.hiz - 2); ust = 0; if (buDuzey === duzey && ++alt >= 2) { duzey = Math.max(1, duzey - 1); alt = 0; } }
      }
      await k.araYol(1.1);
    }
    k.bitir();
    if (prm.uyarla) { A.Durum.v.rota = duzey; A.Durum.sakla(); }
    const tam = olaylar.filter((o) => o.tam).length;
    const adimaGore = {}; olaylar.forEach((o) => { const a = adimaGore[o.adim] || (adimaGore[o.adim] = { n: 0, tam: 0 }); a.n++; a.tam += o.tam; });
    return { ozet: { madde: olaylar.length, tam, adimaGore, sonDuzey: duzey, enYuksekDuzey: enYuksek, sonHiz: Math.round(k.hiz), tekrar: olaylar.reduce((a, o) => a + o.tekrar, 0), sessiz: olaylar.filter((o) => !o.ses).length, yildiz: k.yildiz }, olaylar };
  };

  // ---------- Sayı kapıları ----------
  A.oyunlar.sayi = async (kap, prm, ctx) => {
    const k = A.Kosu(kap); ctx.kapat(() => k.bitir()); k.hiz = 22; k.basla();
    const olaylar = []; let duzey = prm.konu ? 1 : prm.baslangic || A.ayar("sayi", Math.max(2, (A.Durum.v.sayi || 4) - 1)), ust = 0, hatasiz = true; k.yumusak = true;
    await k.araYol(0.9);
    for (let i = 0; i < (prm.adet || 12); i++) {
      if (prm.engelli && i > 0) { const bos = A.rast(3) - 1; [-1, 0, 1].forEach((x) => { if (x !== bos) k.engelKoy(x, 46, A.rast(10) < 4); }); }
      const s = prm.konu ? A.konuSorusu(prm.konu === "karisik" ? ["kat", "carpan", "bolunen", "asal", "ortak"][i % 5] : prm.konu, duzey) : A.sayiSorusu(duzey), sec = A.karistir([s.a].concat(s.d)), t0 = A.simdi();
      k.pano(s.q, !!prm.konu);
      const r = await k.satir(sec.map((v) => ({ renk: "notr", etiket: String(v) })), k.hiz * (prm.konu ? 5.2 + (prm.konu === "karisik" || duzey > 3 ? 1.4 : 0) : duzey >= 6 ? 8 : duzey >= 3 ? 5.5 : 4.2));
      const secilen = sec[r.serit + 1], dogru = secilen === s.a;
      olaylar.push({ no: i + 1, duzey, q: s.q, a: s.a, secilen, dogru: dogru ? 1 : 0, ms: A.simdi() - t0, degisim: r.degisim.length });
      if (dogru) { k.kutla(1); ust++; if (ust >= (hatasiz ? 1 : 2)) { duzey = Math.min(prm.konu ? 6 : 10, duzey + 1); ust = 0; } } else { hatasiz = false; duzey = Math.max(1, duzey - 1); ust = 0; }
      k.pano(null); ctx.ara(olaylar);
      await k.araYol(0.7);
    }
    k.bitir(); if (!prm.konu) { A.Durum.v.sayi = Math.max(1, duzey); A.Durum.sakla(); }
    const son6 = olaylar.slice(-6), ort = son6.reduce((a, o) => a + o.duzey, 0) / Math.max(1, son6.length);
    return { ozet: { konu: prm.konu || "", engelli: prm.engelli ? 1 : 0, carpisma: k.carpisma, madde: olaylar.length, dogru: olaylar.filter((o) => o.dogru).length, enYuksekDogru: Math.max(0, ...olaylar.filter((o) => o.dogru).map((o) => o.duzey)), sonDuzeyOrt: Math.round(ort * 10) / 10, yildiz: k.yildiz }, olaylar };
  };

  // ---------- Serbest koşu (ödül) ----------
  A.oyunlar.serbest = (kap, prm, ctx) => new Promise((ok) => {
    const k = A.Kosu(kap); ctx.kapat(() => k.bitir()); k.hiz = 24; k.basla();
    const t0 = A.simdi(); let bitti = false, sonMesafe = 4, sonGuc = 260, sira = 0;
    k.carpma = () => { if (bitti) return; bitti = true; setTimeout(() => { k.bitir(); ok({ ozet: { mesafe: Math.round(k.yol), yildiz: k.yildiz, sn: Math.round((A.simdi() - t0) / 1000) }, olaylar: [] }); }, 500); };
    (async () => {
      while (!bitti) {
        await k.sure(0.25);
        k.hiz = Math.min(50, 24 + (A.simdi() - t0) / 1000 * 0.5);
        k.pano(Math.round(k.yol) + " m" + (k.miknatis > 0 ? " · mıknatıs " + Math.ceil(k.miknatis) : ""), true); k.fon = Math.floor(k.yol / 1500) % 2 ? "bg_kosu2" : "bg_kosu";
        if (k.yol > sonMesafe) {
          sonMesafe = k.yol + k.hiz * 0.85 + A.rast(12);
          const bos = A.rast(3) - 1, iki = A.rast(10) < 5;
          [-1, 0, 1].forEach((s) => { if (s !== bos && (iki || A.rast(2))) k.engelKoy(s, 130, A.rast(10) < 4); });
          if (A.rast(10) < 3) k.engelKoy(bos, 130, false);   // bazen boş şeritte de atlanacak bir kaya
          else if (k.yol > sonGuc) { sonGuc = k.yol + 420 + A.rast(260); k.gucKoy(bos, 120, sira++ % 2 ? "kalkan" : "miknatis"); }
          else k.yildizDiz(bos, 112, 3);
        }
      }
    })();
  });
})();
