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
    let nesne = [], sayac = [], degisim = [], satirlar = null;
    const api = { hiz: 14, carpma: null, fon: "bg_kosu", bolge: "kum", kalkan: 0, miknatis: 0, super: 0, sis: 0, yagmur: 0, yumusak: false, carpisma: 0, zaman: 0, hayalet: null, topla: null, kilPayi: null };
    let parca = [], simsek = 0, sisA = 0, sars = 0, dus = 0, adimNo = 0, sonSerit = 0, seritT = 9, yavas = 0, satirAra = 2, gecis = 0, eskiBolge = "kum";

    function boyut() {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      W = kok.clientWidth || 800; H = kok.clientHeight || 600; satirlar = null;
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); g.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    const ufuk = () => H * 0.30, taban = () => H * 0.84;
    const olcek = (d) => 1 / (1 + Math.max(-0.5, d) * 0.045);
    const yE = (d) => ufuk() + (taban() - ufuk()) * olcek(d);
    const sw = () => Math.min(W * 0.30, 200);
    const xE = (s, d) => W / 2 + s * sw() * olcek(d);

    // ---- girdi
    let bas = null;
    function git(yon) { const y = Math.max(-1, Math.min(1, serit + yon)); if (y !== serit) { sonSerit = serit; seritT = 0; serit = y; degisim.push(Math.round(performance.now())); A.Ses.fx("tik"); } }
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
    // --- zemin: doku, satır satır perspektife yatırılır
    const DOKU = {};
    function doku(ad, kat) {   // kat: uzak satırlar için yan yana dizilmiş küçük kopya
      const a = ad + kat; if (DOKU[a]) return DOKU[a]; const im = G(ad); if (!im) return null; const c = document.createElement("canvas"), x = c.getContext("2d"); c.width = im.naturalWidth; c.height = im.naturalHeight; const w = c.width / kat; for (let i = 0; i < kat; i++) x.drawImage(im, i * w, 0, w + 1, c.height); return (DOKU[a] = c);
    }
    function satirKur_() { satirlar = []; const u = ufuk(), tb = taban() - u; for (let y = u + 1; y < H + 2; y += satirAra) { const o = Math.max(0.02, (y - u) / tb); satirlar.push([y, o, (1 / o - 1) / 0.045]); } }
    function yay(ad, en, uz, kay, ort) {   // en: dokunun şerit cinsinden eni, uz: dokunun boyu (metre)
      const yakin = doku(ad, 1), uzak = doku(ad, 4); if (!yakin) return false; const b = sw(), th = yakin.height, tw = yakin.width;
      for (let i = 0; i < satirlar.length; i++) {
        const [y, o, d] = satirlar[i], kucuk = !ort && o < 0.36, im = kucuk ? uzak : yakin, w = en * (kucuk ? 4 : 1) * b * o; const d2 = satirlar[i + 1] ? satirlar[i + 1][2] : d - 0.2; let sh = Math.min(th * 0.2, Math.max(1, (d - d2) / uz * th)), sy = (((d2 + yol + kay) / uz) % 1 + 1) % 1 * th; sy = th - sy - sh; if (sy < 0) sy = 0;
        if (ort) g.drawImage(im, 0, sy, tw, sh, W / 2 - w / 2, y, w, satirAra + 0.6); else { let x = W / 2 - w * 0.5; while (x > 0) x -= w; for (; x < W; x += w) g.drawImage(im, 0, sy, tw, sh, x, y, w + 0.6, satirAra + 0.6); }
      }
      return true;
    }
    const RENKLER = { kum: ["#F6D58A", "255,236,190"], deniz: ["#149AAE", "190,240,245"], aksam: ["#C9825F", "255,176,140"], gece: ["#1D3A5C", "90,120,170"] };
    const gece = () => api.bolge === "gece", suda = () => api.bolge === "deniz" || api.bolge === "gece";
    function serme(a, c) { const u = ufuk(), b = sw(), k = (y) => b * (y - u) / (taban() - u), y0 = u + 2, y1 = H + 20; g.beginPath(); g.moveTo(W / 2 + a * k(y0), y0); g.lineTo(W / 2 + c * k(y0), y0); g.lineTo(W / 2 + c * k(y1), y1); g.lineTo(W / 2 + a * k(y1), y1); g.closePath(); g.fill(); }
    function arka() {
      const u = ufuk(), fon = G(api.bolge === "aksam" || gece() ? "bg_kosu2" : api.fon) || G("bg_kosu"), b = sw(), R = RENKLER[api.bolge] || RENKLER.kum; if (!satirlar) satirKur_();
      if (fon) { const ol = Math.max(W * 1.08 / fon.naturalWidth, u / (fon.naturalHeight * 0.66)), w = fon.naturalWidth * ol, h = fon.naturalHeight * ol; g.drawImage(fon, (W - w) / 2 - px * W * 0.02 + Math.sin(api.zaman * 0.05) * W * 0.012, u - h * 0.66, w, h); }
      else { g.fillStyle = "#8FD3E4"; g.fillRect(0, 0, W, u); }
      if (gece()) { g.fillStyle = "rgba(10,18,52,.72)"; g.fillRect(0, 0, W, u); for (let i = 0; i < 46; i++) { const x = (i * 97.3) % W, y = (i * 53.7) % (u * 0.62); g.fillStyle = `rgba(255,250,220,${0.35 + 0.5 * Math.abs(Math.sin(api.zaman * 1.3 + i))})`; g.fillRect(x, y, i % 5 ? 2 : 3, i % 5 ? 2 : 3); } }
      // denizde ışık kırpışması, gökte martılar
      if (!gece()) { for (let i = 0; i < 26; i++) { const f = Math.sin(api.zaman * 2.1 + i * 2.7); if (f < 0.2) continue; g.fillStyle = `rgba(255,255,255,${f * 0.55})`; g.fillRect((i * 131.7 + 40) % W, u * 0.80 + (i * 17.9) % (u * 0.19), 10 + i % 4 * 5, 1.6); } g.lineCap = "round"; for (let i = 0; i < 4; i++) { const x = ((i * 0.31 + api.zaman * (0.013 + i * 0.003)) % 1.2 - 0.1) * W, y = u * (0.2 + i * 0.13) + Math.sin(api.zaman * 0.8 + i) * 7, k = (8 + i * 2.4), c = Math.sin(api.zaman * (5 + i) + i) * k * 0.55; g.strokeStyle = "rgba(255,255,255,.95)"; g.lineWidth = 2.6; g.beginPath(); g.moveTo(x - k, y - c); g.quadraticCurveTo(x - k * 0.4, y - k * 0.3 - c * 0.3, x, y); g.quadraticCurveTo(x + k * 0.4, y - k * 0.3 - c * 0.3, x + k, y - c); g.stroke(); } g.lineCap = "butt"; }
      g.fillStyle = R[0]; g.fillRect(0, u, W, H - u);
      if (suda()) yay("bg_d_su", 5.2, 34, -yol * 0.35 + Math.sin(api.zaman * 0.9) * 0.8); else yay("bg_d_kum", 5.2, 30, 0);
      if (api.bolge === "aksam") { g.fillStyle = "rgba(150,60,70,.34)"; g.fillRect(0, u, W, H - u); }
      if (gece()) { g.fillStyle = "rgba(8,16,52,.58)"; g.fillRect(0, u, W, H - u); }
      if (suda()) {   // iskelenin suya düşen gölgesi
        g.fillStyle = "rgba(4,40,60,.38)"; serme(-1.75, 2.0);
      } else { g.fillStyle = "rgba(90,55,15,.24)"; serme(-1.66, 1.82); }
      if (!yay("bg_d_tahta", 3.2, 15, 0, true)) { g.fillStyle = "#A9743F"; g.beginPath(); g.moveTo(xE(-1.6, 150), yE(150)); g.lineTo(xE(1.6, 150), yE(150)); g.lineTo(xE(1.6, -6), H + 60); g.lineTo(xE(-1.6, -6), H + 60); g.fill(); }
      if (api.bolge === "aksam" || gece()) { g.fillStyle = gece() ? "rgba(10,18,58,.46)" : "rgba(150,50,50,.20)"; serme(-1.6, 1.6); }
      // şerit ipleri
      g.strokeStyle = "rgba(255,244,214,.42)"; g.lineWidth = 3; g.setLineDash([16, 14]); g.lineDashOffset = (yol * 18) % 30; for (const s of [-0.5, 0.5]) { g.beginPath(); g.moveTo(xE(s, 90), yE(90)); g.lineTo(xE(s, -6), yE(-6) + 90); g.stroke(); } g.setLineDash([]);
      let gr = g.createLinearGradient(0, u, 0, u + (H - u) * 0.3); gr.addColorStop(0, `rgba(${R[1]},.92)`); gr.addColorStop(0.35, `rgba(${R[1]},.42)`); gr.addColorStop(1, `rgba(${R[1]},0)`); g.fillStyle = gr; g.fillRect(0, u - 1, W, (H - u) * 0.3);
      const hz = Math.min(1, Math.max(0, (api.hiz - 20) / 30)) + (api.super > 0 ? 0.6 : 0);
      if (hz > 0) { g.lineWidth = 2.4; for (let i = 0; i < 14; i++) { const s = (i % 2 ? 1 : -1) * (2.1 + (i * 0.43) % 2.8), d0 = ((i * 13.7 - yol * 1.5) % 70 + 70) % 70, d1 = d0 + 2 + hz * 7; g.strokeStyle = "rgba(255,255,255," + (0.10 + hz * 0.26) * Math.min(1, olcek(d0) * 2) + ")"; g.beginPath(); g.moveTo(xE(s, d0), yE(d0) - 20 * olcek(d0)); g.lineTo(xE(s, d1), yE(d1) - 20 * olcek(d1)); g.stroke(); } }
    }
    // iskele babaları ve aralarındaki halat
    function babalar() {
      const l = []; for (let i = 0; i < 16; i++) { const d = i * 8 - (yol % 8) - 2; if (d > 118) break; l.push({ d: d + 0.01, ciz: () => { const o = olcek(d), o2 = olcek(d + 8), h = 62 * o, w = 19 * o; for (const s of [-1.66, 1.66]) { const x = xE(s, d), y = yE(d) + 6 * o, x2 = xE(s, d + 8), y2 = yE(d + 8) + 6 * o2; g.strokeStyle = gece() ? "#7C6A4A" : "#D9B777"; g.lineWidth = Math.max(1, 5 * o); g.beginPath(); g.moveTo(x, y - h * 0.8); g.quadraticCurveTo((x + x2) / 2, (y + y2) / 2 - h * 0.28, x2, y2 - 62 * o2 * 0.8); g.stroke(); const gr = g.createLinearGradient(x - w / 2, 0, x + w / 2, 0); gr.addColorStop(0, gece() ? "#3A2A22" : "#6B4423"); gr.addColorStop(0.4, gece() ? "#5E4838" : "#B47C46"); gr.addColorStop(1, gece() ? "#2A1E18" : "#55331A"); g.fillStyle = gr; g.fillRect(x - w / 2, y - h, w, h); g.fillStyle = gece() ? "#7A6450" : "#D7A567"; g.beginPath(); g.ellipse(x, y - h, w / 2, w * 0.2, 0, 0, 7); g.fill(); } } }); } return l;
    }
    const KENAR = { kum: ["palmiye", "cicek", "kaya", "palmiye", "yengec", "kabuk", "palmiye", "kaplumbaga", "cicek", "kaya", "palmiye", "hazine"], deniz: ["kaya", "varil", "kayik", "kaya", "sise", "ahtapot", "kaya", "kaplumbaga", "varil"], aksam: ["palmiye", "kaya", "cicek", "palmiye", "yengec", "palmiye", "kabuk"], gece: ["kaya", "kayik", "varil", "ahtapot", "kaya", "sise"] };
    const BOY = { palmiye: 330, kaya: 130, cicek: 56, yengec: 84, kabuk: 50, kaplumbaga: 104, hazine: 110, varil: 92, kayik: 250, sise: 62, ahtapot: 132 };
    function kenarlar() {   // yol kenarı: her biri kendi hâlinde kıpırdar
      const L = KENAR[api.bolge] || KENAR.kum, ARA = 13, liste = [], i0 = Math.floor(yol / ARA);
      for (let i = i0; i < i0 + 11; i++) for (const yan of [-1, 1]) { const d = i * ARA - yol + (yan > 0 ? 6 : 0), h = Math.abs(Math.sin(i * 12.9898 + yan * 78.233) * 43758.5) % 1; if (d > -4 && d < 138) liste.push({ d, yan, h, ad: L[Math.floor(h * 997) % L.length] }); }
      const z = api.zaman;
      return liste.map((k) => ({ d: k.d, ciz: () => {
        const im = G(k.ad); if (!im) return; const o = olcek(k.d), pal = k.ad === "palmiye", yuzen = suda(), w = BOY[k.ad] * o * (0.85 + k.h * 0.35); let s = k.yan * (2.35 + k.h * 1.5 + (pal ? 0.25 : 0)), y = yE(k.d), don = 0, sx = k.h > 0.5 ? 1 : -1; 
        if (k.ad === "yengec") { s += Math.sin(z * 1.6 + k.h * 9) * 0.5; y -= Math.abs(Math.sin(z * 9 + k.h * 9)) * 5 * o; don = Math.sin(z * 9) * 0.05; } else if (k.ad === "kaplumbaga" || k.ad === "cicek") don = Math.sin(z * 2.2 + k.h * 9) * 0.09;
        if (yuzen) { y += Math.sin(z * 1.8 + k.h * 9) * 6 * o; if (k.ad !== "kaya") don += Math.sin(z * 1.3 + k.h * 7) * 0.09; if (k.ad === "ahtapot") y += (0.5 + 0.5 * Math.sin(z * 1.1 + k.h * 9)) * 50 * o; }
        const x = xE(s, k.d), h = w * im.naturalHeight / im.naturalWidth; if (x < -w || x > W + w) return;
        if (yuzen) { const p = (z * 0.7 + k.h) % 1; g.strokeStyle = `rgba(255,255,255,${0.5 * (1 - p)})`; g.lineWidth = 2.4 * o; g.beginPath(); g.ellipse(x, y, w * (0.48 + p * 0.22), w * (0.10 + p * 0.05), 0, 0, 7); g.stroke(); } else golge(x + w * 0.08, y, w * (pal ? 0.5 : 0.9));
        g.save(); g.translate(x, y + 4 * o); if (pal) g.transform(1, 0, Math.sin(z * 1.4 + k.h * 9) * 0.045, 1, 0, 0); g.rotate(don); g.scale(sx, 1);
        if (yuzen && k.ad !== "kayik") { g.beginPath(); g.rect(-w, -h * 1.3, w * 2, h * 1.3 - h * (k.ad === "ahtapot" ? 0.2 : 0.14)); g.clip(); } g.drawImage(im, -w / 2, -h * (yuzen ? 0.92 : 1), w, h); g.restore();
      } })).concat(babalar());
    }
    // parçacıklar: toz, yıldız tozu, su
    function sac(x, y, n, renk, guc, tip) { for (let i = 0; i < n && parca.length < 90; i++) { const a = tip === "toz" ? -Math.PI * (0.15 + Math.random() * 0.7) : Math.random() * 6.283, v = guc * (0.4 + Math.random() * 0.8); parca.push({ x: x + (Math.random() - 0.5) * 18, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, t: 0, om: tip === "toz" ? 0.45 : 0.7, r: tip === "toz" ? 5 + Math.random() * 7 : 2 + Math.random() * 4, renk, tip }); } }
    function parcaCiz(dt) { parca = parca.filter((p) => (p.t += dt) < p.om); for (const p of parca) { p.x += p.vx * dt; p.y += p.vy * dt; if (p.tip !== "toz") p.vy += 520 * dt; const k = 1 - p.t / p.om; if (p.tip === "toz") { const t2 = pufla(p.renk), q = p.r * (4.2 - k * 2); g.globalAlpha = k * 0.42; g.drawImage(t2, p.x - q, p.y - q * 0.8, q * 2, q * 1.6); g.globalAlpha = 1; } else { g.fillStyle = `rgba(${p.renk},${k * 0.95})`; g.beginPath(); g.arc(p.x, p.y, p.r * k, 0, 7); g.fill(); } } }
    const PUF = {}; function pufla(renk) { if (PUF[renk]) return PUF[renk]; const q = document.createElement("canvas"); q.width = q.height = 48; const c = q.getContext("2d"), e = c.createRadialGradient(24, 24, 0, 24, 24, 24); e.addColorStop(0, `rgba(${renk},.9)`); e.addColorStop(1, `rgba(${renk},0)`); c.fillStyle = e; c.fillRect(0, 0, 48, 48); return (PUF[renk] = q); }
    let hale = null; function parilti(x, y, r, a) { if (!hale) { hale = document.createElement("canvas"); hale.width = hale.height = 64; const c = hale.getContext("2d"), q = c.createRadialGradient(32, 32, 0, 32, 32, 32); q.addColorStop(0, "rgba(255,236,150,.95)"); q.addColorStop(0.4, "rgba(255,210,90,.38)"); q.addColorStop(1, "rgba(255,210,90,0)"); c.fillStyle = q; c.fillRect(0, 0, 64, 64); } g.globalAlpha = a; g.drawImage(hale, x - r, y - r, r * 2, r * 2); g.globalAlpha = 1; }
    function nesneCiz(n) {
      const o = olcek(n.d), x = xE(n.serit, n.d), y = yE(n.d), b = sw();
      if (n.d > 200 || n.d < -8) return; if (sisA > 0.02 && n.d > 52) { const k = 1 - sisA * Math.min(1, (n.d - 52) / 22); if (k < 0.04) return; g.globalAlpha = k; } else g.globalAlpha = 1;
      if (n.tip === "yildiz") {
        if (n.alindi) return; const im = G("yildiz"), buy = n.deger === 3 ? 1.35 : n.ozel ? 1.7 : 1, yy = y - b * (0.20 + 0.05 * buy) * o + Math.sin(api.zaman * 4 + n.d * 0.3) * 5 * o, don = Math.cos(api.zaman * 4.2 + n.d * 0.22);
        if (im && o > 0.16) { const w = b * 0.44 * o * buy, h = w * im.naturalHeight / im.naturalWidth; golge(x, y, w * 0.7); parilti(x, yy - h / 2, w * (n.ozel ? 1.5 : 1.05) * (1 + 0.1 * Math.sin(api.zaman * 7)), n.ozel || n.deger === 3 ? 0.95 : 0.6); if (n.ozel) { g.save(); g.translate(x, yy - h / 2); g.rotate(api.zaman * 0.8); for (let i = 0; i < 8; i++) { g.rotate(0.7854); g.fillStyle = `hsla(${(api.zaman * 200 + i * 45) % 360},95%,65%,.55)`; g.beginPath(); g.moveTo(-w * 0.10, 0); g.lineTo(0, -w * 1.05); g.lineTo(w * 0.10, 0); g.fill(); } g.restore(); } g.save(); g.translate(x, yy - h / 2); g.scale(Math.max(0.16, Math.abs(don)), 1); if (n.ozel) g.filter = "hue-rotate(" + Math.round(api.zaman * 260 % 360) + "deg)"; g.drawImage(im, -w / 2, -h / 2, w, h); g.restore(); } else if (im) resim(im, x, yy, b * 0.44 * o * buy); else { g.fillStyle = "#FFC53D"; g.beginPath(); g.arc(x, yy - b * 0.2 * o, b * 0.18 * o, 0, 7); g.fill(); }
      } else if (n.tip === "guc") {
        if (n.alindi) return; const im = G(n.guc), yy = y - b * 0.12 * o + Math.sin(zip * 0.5) * 7 * o; golge(x, y, b * 0.5 * o); if (im) resim(im, x, yy, b * 0.62 * o);
      } else if (n.tip === "engel") {
        if (n.patladi) return;
        if (n.kirik) {   // kırık iskele: üç şeridi de kaplar, atlanır
          if (n.serit !== 0) return; const d2 = n.d + 5.5, y1 = yE(n.d), y2 = yE(d2), o2 = olcek(d2); g.fillStyle = gece() ? "#06182E" : "#0B5468"; g.beginPath(); g.moveTo(xE(-1.6, n.d), y1); for (let i = 1; i <= 12; i++) g.lineTo(xE(-1.6 + i * 0.2667, n.d), y1 + (i % 2 ? -7 : 5) * o); for (let i = 12; i >= 0; i--) g.lineTo(xE(-1.6 + i * 0.2667, d2), y2 + (i % 2 ? 6 : -4) * o2); g.closePath(); g.fill(); g.strokeStyle = "#3A2210"; g.lineWidth = Math.max(1, 5 * o); g.stroke(); g.strokeStyle = "rgba(190,240,250,.5)"; g.lineWidth = Math.max(1, 3 * o); for (let i = 0; i < 4; i++) { const sx = -1.2 + i * 0.75 + Math.sin(api.zaman * 2 + i) * 0.1; g.beginPath(); g.moveTo(xE(sx, n.d + 2.6), yE(n.d + 2.6)); g.lineTo(xE(sx + 0.35, n.d + 2.6), yE(n.d + 2.6)); g.stroke(); } return;
        }
        if (n.gez) { const im = G("yengec"), w = b * 0.72 * o, z = Math.abs(Math.sin(api.zaman * 11 + n.faz)) * 9 * o; golge(x, y, w * 0.9); if (im) { g.save(); g.translate(x, y - z); g.rotate(Math.sin(api.zaman * 11 + n.faz) * 0.09); const h = w * im.naturalHeight / im.naturalWidth; g.drawImage(im, -w / 2, -h, w, h); g.restore(); } return; }
        if (n.ek) { const im = G("varil"), w = b * 0.56 * o; golge(x, y, w * 1.5); if (im) { const h = w * im.naturalHeight / im.naturalWidth, z = Math.abs(Math.sin(api.zaman * 8 + n.faz)) * 7 * o; g.save(); g.translate(x, y - w * 0.46 - z); g.rotate(1.5708 + Math.sin(api.zaman * 9) * 0.05); g.drawImage(im, -w / 2, -h / 2, w, h); g.restore(); g.strokeStyle = "rgba(255,235,190,.55)"; g.lineWidth = Math.max(1, 4 * o); const f = (api.zaman * 2.4 + n.faz) % 1; g.beginPath(); g.moveTo(x - h * 0.3, y - z - w * (0.9 - f * 0.8)); g.lineTo(x + h * 0.3, y - z - w * (0.9 - f * 0.8)); g.stroke(); } return; }
        if (n.yuksek) { const pal = G("varil"), w = b * 0.46 * o; golge(x, y, w * 2); if (pal) { resim(pal, x - w * 0.5, y + w * 0.05, w); resim(pal, x + w * 0.5, y + w * 0.05, w); resim(pal, x, y - w * 1.02, w); } else { g.fillStyle = "#8A5A33"; g.fillRect(x - w * 0.08, y - w * 1.2, w * 0.16, w * 1.2); } }
        else { const im = G("kaya"), w = b * 0.78 * o; golge(x, y, w);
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
    // Koşu döngüsü: gorsel/kiz_kos.webp, 9 sütun x 2 satır. 0–15 koşu (iki adım), 16–17 zıplama
    const KARE = { n: 16, sut: 9, w: 329, h: 561, oran: 1.625, orta: 0.5437, alt: 0.027 };
    function kizKare(no, x, y, don, saydam, basik) {
      const b = sw(), im = A.kiz("kiz_kos"); if (!im) { const e = A.kiz("kiz_arka"); if (e) { g.save(); g.globalAlpha = saydam; g.translate(x, y); g.rotate(don); resim(e, 0, b * 0.04, b * 0.86); g.restore(); } return; }
      const h = b * KARE.oran, w = h * KARE.w / KARE.h; g.save(); g.globalAlpha = saydam; g.translate(x, y); g.rotate(don); g.scale(2 - basik, basik); g.drawImage(im, (no % KARE.sut) * KARE.w, Math.floor(no / KARE.sut) * KARE.h, KARE.w, KARE.h, -w * KARE.orta, -h * (1 - KARE.alt), w, h); g.restore();
    }
    function oyuncuCiz() {
      const b = sw(), x = W / 2 + px * b, u = 1 - zt / ZIP, yuk = zt > 0 ? Math.sin(Math.PI * u) * b * 0.46 : 0, no = zt > 0 ? (u < 0.2 || u > 0.82 ? 16 : 17) : Math.floor(zip / 6.2832 * KARE.n) % KARE.n, basik = zt > 0 ? 1 + 0.05 * Math.sin(Math.PI * u) : seritT > 9 ? 1 : 1, y = taban() - yuk;
      golge(x + b * 0.04, taban() + b * 0.02, b * 0.6 * (1 - yuk / (b * 1.3)));
      if (api.super > 0) { for (let i = 3; i > 0; i--) kizKare((no + 16 - i * 2) % 16, x - (serit - px) * i * 26, y + i * 9, 0, 0.16, 1); parilti(x, y - b * 0.75, b * (1.15 + 0.12 * Math.sin(api.zaman * 12)), 0.85); }
      kizKare(no, x, y, (serit - px) * 0.20 + (dus ? -0.10 * Math.min(1, dus * 5) : 0), 1, basik);
      if (api.kalkan) { const ka = G("kalkan"); if (ka) { g.globalAlpha = 0.55 + 0.2 * Math.sin(api.zaman * 5); resim(ka, x, y + b * 0.2, b * 1.75); g.globalAlpha = 1; } }
      if (dus) { const im = G("yildiz"); if (im) for (let i = 0; i < 4; i++) { const a = api.zaman * 5 + i * 1.57; resim(im, x + Math.cos(a) * b * 0.36, y - b * 1.42 + Math.sin(a) * b * 0.09, b * 0.15); } }
    }
    function hayaletCiz() {   // kendi en iyi koşusu, saydam
      const d = api.hayalet.d; if (d < -3 || d > 90) return; const o = olcek(d), x = xE(api.hayalet.s, d), b = sw(), im = A.kiz("kiz_kos"); if (!im) return; const h = b * KARE.oran * o, w = h * KARE.w / KARE.h, no = (Math.floor(zip / 6.2832 * 16) + 6) % 16; g.save(); g.globalAlpha = 0.40; g.filter = "brightness(1.6) saturate(.35)"; g.drawImage(im, (no % 9) * KARE.w, Math.floor(no / 9) * KARE.h, KARE.w, KARE.h, x - w * KARE.orta, yE(d) - h * (1 - KARE.alt), w, h); g.restore();
    }

    const ayni = (n) => Math.abs(n.serit - serit) < 0.5;
    function al(n) { n.alindi = true; yildiz += n.deger || 1; const x = xE(n.serit, 0.5), y = taban() - sw() * 0.42; sac(x, y, n.deger === 3 || n.ozel ? 16 : 7, "255,214,90", 260); if (api.topla) api.topla(n); else A.Ses.fx("pop"); }
    // ---- oyun döngüsü
    function adim(t) {
      if (!calisiyor) return;
      let dt = Math.min(0.05, (t - son) / 1000 || 0); son = t; yavas = yavas * 0.96 + dt * 0.04; if (yavas > 0.026 && satirAra < 4) { satirAra++; satirlar = null; yavas = 0.016; }   // yavaş cihazda zemin seyrelir
      if (dus) { dus += dt; dt *= Math.max(0, 1 - dus * 2.2); } api.zaman += dt; seritT += dt; if (api.super > 0) api.super = Math.max(0, api.super - dt);
      px += (serit - px) * Math.min(1, dt * 17); yol += api.hiz * dt; zip += dt * Math.min(api.hiz, 26) * 0.42; if (zt > 0) { zt = Math.max(0, zt - dt); if (!zt) { sac(W / 2 + px * sw(), taban() + 4, 9, suda() ? "215,245,250" : "236,205,150", 120, "toz"); sars = Math.max(sars, 2.5); } }
      const an = Math.floor(zip / Math.PI + 0.25); if (an !== adimNo) { adimNo = an; if (!zt && !dus) sac(W / 2 + px * sw() + (an % 2 ? 12 : -12), taban() + 3, 3, suda() ? "215,245,250" : "236,205,150", 70, "toz"); } if (api.miknatis > 0) api.miknatis = Math.max(0, api.miknatis - dt);
      for (const n of nesne) {
        n.d -= (api.hiz + (n.ek || 0)) * dt; if (n.gez) n.serit = Math.max(-1, Math.min(1, n.orta + Math.sin(api.zaman * n.gez + n.faz) * n.gen));
        if (api.miknatis > 0 && n.tip === "yildiz" && !n.alindi && !n.gecti && n.d < 15) { n.serit += (px - n.serit) * Math.min(1, dt * 12); if (n.d < 3) { n.gecti = true; al(n); } }
        if (!n.gecti && n.d <= 0.4) {
          n.gecti = true;
          if (n.tip === "yildiz") { if (n.serit === serit) al(n); else if (api.kacti) api.kacti(n); }
          if (n.tip === "guc" && n.serit === serit) { n.alindi = true; A.Ses.fx("ding"); if (n.guc === "kalkan") api.kalkan = 1; else api.miknatis = 8; }
          if (n.tip === "engel" && !ayni(n) && seritT < 0.34 && sonSerit === n.serit && api.kilPayi) api.kilPayi();
          if (n.tip === "engel" && ayni(n) && api.super > 0 && !n.kirik) { n.patladi = true; sac(xE(n.serit, 0), taban() - sw() * 0.3, 22, "214,160,96", 420); sars = 7; A.Ses.fx("zafer"); }
          else if (n.tip === "engel" && ayni(n) && !carpti && !(n.kirik && api.super > 0) && (n.yuksek || !havada())) { sars = 11; sac(xE(n.serit, 0), taban() - sw() * 0.25, 14, "240,225,190", 300);
            A.Ses.fx("yumusak"); api.carpisma++;
            if (api.kalkan) api.kalkan = 0; else if (!api.yumusak) { carpti = true; dus = 0.001; if (api.carpma) api.carpma(); }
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
      g.save(); if (sars > 0.2) { g.translate((Math.random() - 0.5) * sars, (Math.random() - 0.5) * sars); sars *= 0.86; }
      if (api.bolge !== eskiBolge) { eskiBolge = api.bolge; gecis = 1; } arka();
      const cizilecek = kenarlar().concat(nesne.map((n) => ({ d: n.d, ciz: () => nesneCiz(n) }))).sort((a, b) => b.d - a.d);
      if (api.hayalet) cizilecek.push({ d: api.hayalet.d, ciz: hayaletCiz }), cizilecek.sort((a, b) => b.d - a.d);
      sisA += ((api.sis ? 1 : 0) - sisA) * Math.min(1, dt * 1.6); cizilecek.forEach((c) => { if (c.d >= 0) { c.ciz(); g.globalAlpha = 1; } }); if (sisA > 0.02) { const u = ufuk(), q = g.createLinearGradient(0, u * 0.55, 0, u + (H - u) * 0.62); q.addColorStop(0, "rgba(214,226,232,0)"); q.addColorStop(0.35, `rgba(214,226,232,${0.93 * sisA})`); q.addColorStop(0.62, `rgba(214,226,232,${0.62 * sisA})`); q.addColorStop(1, "rgba(214,226,232,0)"); g.fillStyle = q; g.fillRect(-20, 0, W + 40, H); } oyuncuCiz(); parcaCiz(dt); cizilecek.forEach((c) => { if (c.d < 0) c.ciz(); });
      if (gece()) { const q = G("atesbocegi"); for (let i = 0; i < 7; i++) { const x = W * (0.5 + 0.46 * Math.sin(api.zaman * 0.23 + i * 2.1)), y = H * (0.42 + 0.2 * Math.sin(api.zaman * 0.4 + i * 1.7)); parilti(x, y, 26, 0.5 + 0.4 * Math.sin(api.zaman * 3 + i)); if (q) resim(q, x, y + 10, 24); } }
      if (api.yagmur) {   // yağmur ve uzak şimşek (yumuşak, seyrek)
        g.fillStyle = "rgba(20,34,58,.24)"; g.fillRect(-20, -20, W + 40, H + 40); g.strokeStyle = "rgba(205,228,245,.42)"; g.lineWidth = 1.6; g.beginPath(); const N = 70 * api.yagmur; for (let i = 0; i < N; i++) { const hz = 900 + (i * 37) % 500, x = ((i * 173.3 - api.zaman * hz * 0.22) % (W + 80) + W + 80) % (W + 80) - 40, y = (i * 91.7 + api.zaman * hz) % (H + 60) - 40; g.moveTo(x, y); g.lineTo(x - 5, y + 24); } g.stroke();
        if (simsek <= 0 && Math.random() < dt * 0.10) simsek = 1; if (simsek > 0) { g.fillStyle = `rgba(235,242,255,${simsek * 0.20})`; g.fillRect(-20, -20, W + 40, ufuk() + 20); simsek -= dt * 1.8; }
      }
      if (gecis > 0) { g.fillStyle = `rgba(255,250,235,${gecis * 0.5})`; g.fillRect(-20, -20, W + 40, H + 40); gecis = Math.max(0, gecis - dt * 2.6); } g.restore();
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
    api.yildizKoy = (s, d, o) => nesne.push(Object.assign({ tip: "yildiz", serit: s, d }, o));
    api.gucKoy = (s, d, guc) => nesne.push({ tip: "guc", serit: s, d, guc });
    api.engelKoy = (s, d, yuksek) => nesne.push({ tip: "engel", serit: s, d, yuksek: !!yuksek });
    api.ozelEngel = (o) => nesne.push(Object.assign({ tip: "engel", serit: 0, d: 130, faz: Math.random() * 6 }, o));
    api.kirikKoy = (d) => [-1, 0, 1].forEach((s) => nesne.push({ tip: "engel", serit: s, d, kirik: 1 }));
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
      if (prm.engelli && i === 0) k.bolge = "deniz"; if (prm.engelli && i > 0) { const bos = A.rast(3) - 1; [-1, 0, 1].forEach((x) => { if (x !== bos) k.engelKoy(x, 46, A.rast(10) < 4); }); }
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

  // ---------- Serbest koşu: hayaletle yarış, güç seçimi, seri, risk-ödül, hemen yeniden ----------
  const GUC = [["miknatis", "Mıknatıs", "Yıldızları çeker"], ["kalkan", "Kalkan", "Bir çarpmayı siler"], ["yildiz", "Çift yıldız", "Yıldızlar iki sayılır"]];
  const DALGA = [[0, "Fırtına başladı"], [600, "yürüyen yengeçler"], [1300, "yuvarlanan variller"], [2100, "kırık iskele, atla"], [3000, "çift engel"], [4000, "sis bastı"]];
  const BOLGE = [["kum", "Sahil"], ["deniz", "Deniz iskelesi"], ["aksam", "Gün batımı"], ["gece", "Ateş böcekleri"]], BOLGE_M = 700;
  A.oyunlar.serbest = async (kap, prm, ctx) => {
    const HK = "ada-hayalet-v1"; let hay = null, iptal = false, eski = null, son = null, kip = (ctx.durum ? ctx.durum() : {}).acik ? "firtina" : "sahil"; try { localStorage.removeItem(HK); } catch (e) {} ctx.kapat(() => { iptal = true; });
    const panel = () => new Promise((ok) => {
      const p = A.el("div", "kosupanel"), ic = A.el("div", "kosukart"); p.appendChild(ic);
      if (son) { ic.appendChild(A.el("h2", "", son.mesafe + " metre!")); const kal = son.enIyi - son.mesafe; ic.appendChild(A.el("p", son.rekor ? "rekor" : "", son.rekor ? "Yeni rekor!" : kal <= 250 ? "Az kaldı! Rekora yalnız " + kal + " metre." : "Rekorun: " + son.enIyi + " metre")); if (!son.rekor && son.enIyi) { const c = A.el("div", "rekorcubuk"), b = A.el("i"); b.style.width = Math.max(4, Math.min(100, son.mesafe / son.enIyi * 100)) + "%"; c.appendChild(b); ic.appendChild(c); } ic.appendChild(A.el("p", "ufak", son.yildiz + " yıldız · en uzun seri " + son.seri + (son.hayalet ? " · " + son.hayalet : ""))); ic.appendChild(A.el("p", "", "Bir daha! Gücünü seç:")); }
      else { ic.appendChild(A.el("h2", "", "Gücünü seç!")); ic.appendChild(A.el("p", "", "Ne kadar uzağa gidebilirsin?")); }
      const dr = ctx.durum ? ctx.durum() : {}; if (dr.acik) {   // kip seçimi: bildiği sahil ya da fırtına
        const q = A.el("div", "kipler"); [["sahil", "Sahil", dr.sahil], ["firtina", "Fırtına", dr.firtina]].forEach(([k2, ad, r]) => { const b = A.el("button", "kipsec " + k2 + (kip === k2 ? " secili" : ""), `<b>${ad}</b><small>${r ? "rekor " + r + " m" : "yeni!"}</small>`); A.tikla(b, () => { kip = k2; A.Ses.fx("pop"); q.querySelectorAll(".kipsec").forEach((z) => z.classList.toggle("secili", z === b)); }); q.appendChild(b); }); ic.insertBefore(q, ic.firstChild); if (!dr.firtina && !son) ic.insertBefore(A.el("p", "rekor", "10.000 metreyi geçtin: Fırtına Koşusu açıldı!"), q); }
      const s = A.el("div", "gucler"); GUC.forEach(([g, ad, ne]) => { const b = A.el("button", "guckart", `<img src="${A.Gorsel.yol(g)}" alt=""><b>${ad}</b><small>${ne}</small>`); A.tikla(b, () => { A.Ses.ac(); A.Ses.fx("zafer"); p.remove(); ok(g); }); s.appendChild(b); }); ic.appendChild(s); kap.appendChild(p);
    });
    const tur = (guc) => new Promise((ok) => {
      const k = A.Kosu(kap); if (eski) { eski.kok.remove(); eski.bitir(); } eski = k; ctx.kapat(() => k.bitir()); const F = kip === "firtina"; k.hiz = F ? 32 : 24; k.bolge = F ? "deniz" : "kum"; k.basla(); let dalga = 1, sonBos = 0, sisT = 0, bitti = false, sonMesafe = 4, sonGuc = 300, sonOzel = 700, sira = 0, seri = 0, enSeri = 0, puan = 0, kil = 0, risk = 0, bolge = 0, gecti = 0, cift = guc === "yildiz" ? 25 : 0, bildirim = 0; const iz = []; let izT = 0;
      if (guc === "kalkan") k.kalkan = 1; if (guc === "miknatis") k.miknatis = 14;
      const kom = A.el("div", "kombo"), hab = A.el("div", "haber"); k.kok.appendChild(kom); k.kok.appendChild(hab); const haber = (t) => { hab.textContent = t; hab.classList.remove("gel"); void hab.offsetWidth; hab.classList.add("gel"); };
      const kat = () => (seri >= 40 ? 4 : seri >= 20 ? 3 : seri >= 8 ? 2 : 1), komCiz = () => { kom.innerHTML = seri >= 4 ? `<b>${seri}</b> seri${kat() > 1 ? ` <i>x${kat()}</i>` : ""}` : ""; kom.classList.remove("zip"); void kom.offsetWidth; kom.classList.add("zip"); };
      k.topla = (n) => { const o = kat(); seri++; enSeri = Math.max(enSeri, seri); puan += (n.deger || 1) * (F ? 2 : 1) * kat() * (cift > k.zaman ? 2 : 1); A.Ses.fx("pop", 1 + Math.min(seri, 24) * 0.035); if (n.deger === 3) risk++; if (kat() > o) { A.Ses.fx("ding"); haber("Yıldızlar x" + kat() + "!"); } if (n.ozel) { k.super = 9; A.Ses.fx("zafer"); haber("Durdurulamaz!"); } komCiz(); };
      k.kacti = () => { if (seri >= 4) { seri = Math.floor(seri / 2); komCiz(); } else seri = 0; }; k.kilPayi = () => { kil++; seri += 2; enSeri = Math.max(enSeri, seri); haber("Kıl payı!"); A.Ses.fx("ding", 1.3); komCiz(); };
      const hk = null; 
      k.carpma = () => { if (bitti) return; bitti = true; kom.remove(); k.pano(null); setTimeout(() => { const m = Math.round(k.yol); ok({ ozet: { mod: kip, dalga: F ? dalga : 0, mesafe: m, yildiz: puan, seri: enSeri, guc, kilPayi: kil, risk, sn: Math.round(k.zaman), fark: hk ? Math.round(k.yol - (hk.y[Math.min(hk.y.length - 1, Math.floor(k.zaman * 2))] || 0)) : null }, iz: { y: iz.map((x) => x[0]), s: iz.map((x) => x[1]).join("") } }); }, 850); };
      (async () => {
        while (!bitti && !iptal) {
          await k.sure(0.12); if (bitti || iptal) return; const z = k.zaman;
          k.hiz = F ? Math.min(54, 32 + z * 0.45) + Math.min(16, Math.max(0, z - 49) * 0.07) + Math.min(5, seri * 0.12) + (k.super > 0 ? 12 : 0) : Math.min(50, 24 + z * 0.5) + Math.min(7, seri * 0.16) + (k.super > 0 ? 13 : 0);
          k.pano(Math.round(k.yol) + " m · " + puan + " ★" + (k.miknatis > 0 ? " · mıknatıs " + Math.ceil(k.miknatis) : "") + (cift > z ? " · x2 " + Math.ceil(cift - z) : ""), true);
          if (z >= izT) { izT += 0.5; iz.push([Math.round(k.yol), k.serit + 1]); }
          if (hk) { const q = z * 2, i = Math.floor(q), bit = i >= hk.y.length - 1, y = bit ? hk.y[hk.y.length - 1] : hk.y[i] + (hk.y[i + 1] - hk.y[i]) * (q - i); k.hayalet.d = y - k.yol + 1.5; k.hayalet.s += ((+(hk.s || "")[Math.min(i, hk.y.length - 1)] || 0) - 1 - k.hayalet.s) * 0.4; const on = k.yol > y + 3 ? 1 : k.yol < y - 3 ? -1 : gecti; if (on !== gecti && z > 3 && z > bildirim) { bildirim = z + 5; haber(on > 0 ? "Hayaletini geçtin!" : "Hayaletin öne geçti!"); if (on > 0) A.Ses.fx("ding"); } gecti = on; if (bit && !k.rekorda) { k.rekorda = 1; if (k.yol >= y) { haber("Hayaletin geride kaldı!"); A.Ses.fx("zafer"); } } }
          if (F) { const dn = DALGA.filter((x) => k.yol >= x[0]).length, sonD = DALGA[DALGA.length - 1][0], tam = dn < DALGA.length ? dn : DALGA.length + Math.floor((k.yol - sonD) / 1500); if (tam > dalga) { dalga = tam; haber(dalga + ". dalga: " + (DALGA[dalga - 1] ? DALGA[dalga - 1][1] : "hepsi birden") + "!"); A.Ses.fx("ding", 0.7); k.bolge = ["deniz", "aksam", "gece"][(dalga - 1) % 3]; k.yagmur = dalga >= 3 ? Math.min(2, 0.6 + dalga * 0.15) : 0; } if (dalga >= 6) { if (k.yol > sisT && !k.sis) { k.sis = 1; sisT = k.yol + k.hiz * 7; } else if (k.sis && k.yol > sisT) { k.sis = 0; sisT = k.yol + 700 + A.rast(500); } } }
          const bo = F ? bolge : Math.floor(k.yol / BOLGE_M) % BOLGE.length; if (bo !== bolge) { bolge = bo; k.bolge = BOLGE[bo][0]; haber(BOLGE[bo][1] + "!"); }
          if (F && k.yol > sonMesafe) {   // fırtına: dalga arttıkça yeni tehlike, aralar kısalır
            const h = k.hiz, ara = Math.max(0.6, 0.86 - dalga * 0.028), D0 = 132; let bos = Math.max(-1, Math.min(1, sonBos + A.rast(3) - 1)); if (A.rast(10) < 3) bos = A.rast(3) - 1; const uzak = Math.abs(bos - sonBos) > 1 ? 0.22 : 0; sonBos = bos; sonMesafe = k.yol + h * (ara + uzak) + A.rast(6); const z2 = A.rast(100), dg = [-1, 0, 1].filter((s) => s !== bos);
            if (k.yol > sonOzel && !(k.super > 0)) { sonOzel = k.yol + 1500 + A.rast(700); k.yildizKoy(bos, D0 - 4, { ozel: 1 }); dg.forEach((s) => k.engelKoy(s, D0, true)); continue; }
            if (k.yol > sonGuc) { sonGuc = k.yol + 900 + A.rast(500); k.gucKoy(bos, D0 - 6, sira++ % 2 ? "kalkan" : "miknatis"); dg.forEach((s) => k.engelKoy(s, D0, A.rast(2) > 0)); continue; }
            if (dalga >= 4 && z2 < 15) { k.kirikKoy(D0 + h * 0.25); k.yildizKoy(bos, D0 + h * 0.25 + 3, { deger: 3 }); sonMesafe = k.yol + h * (1.15 + ara * 0.5); continue; }
            if (dalga >= 2 && z2 < 34) { k.ozelEngel({ d: D0, gez: 1.5 + Math.min(1.6, dalga * 0.16), orta: 0, gen: 1 }); if (dalga >= 5) k.ozelEngel({ d: D0 + h * 0.5, gez: 1.9, orta: 0, gen: 1 }); k.yildizDiz(bos, D0 + 8, 2); sonMesafe += h * 0.22 + (dalga >= 5 ? h * 0.5 : 0); continue; }
            if (dalga >= 3 && z2 < 50) { k.ozelEngel({ d: D0 + 24, ek: 13 + Math.min(12, dalga * 1.2), serit: bos }); dg.forEach((s) => k.engelKoy(s, D0 - 2, true)); sonMesafe += h * 0.24; continue; }
            if (z2 < 66) { const guv = dg[A.rast(2)], uc = dg.find((s) => s !== guv), a2 = Math.max(24, h * 0.84); k.engelKoy(bos, D0, false); k.yildizKoy(bos, D0 + a2 * 0.5, { deger: 3 }); k.engelKoy(bos, D0 + a2, false); k.yildizKoy(bos, D0 + a2 * 1.45, { deger: 3 }); k.yildizKoy(guv, D0 + a2 * 0.6, {}); k.engelKoy(uc, D0 + 2, true); k.engelKoy(uc, D0 + 2 + a2, true); sonMesafe += a2 * 1.3; continue; }
            if (dalga >= 5 && z2 < 80) { const b2 = bos === 0 ? (A.rast(2) ? 1 : -1) : 0; dg.forEach((s) => k.engelKoy(s, D0, true)); [-1, 0, 1].forEach((s) => { if (s !== b2) k.engelKoy(s, D0 + h * 0.56, s !== bos); }); k.yildizKoy(b2, D0 + h * 0.56, { deger: 3 }); sonBos = b2; sonMesafe += h * 0.56; continue; }
            dg.forEach((s) => k.engelKoy(s, D0, A.rast(10) < 6)); if (A.rast(10) < 3) k.engelKoy(bos, D0, false); else k.yildizDiz(bos, D0 - 14, 3); continue;
          }
          if (!F && k.yol > sonMesafe) {
            const h = k.hiz; sonMesafe = k.yol + h * 0.85 + A.rast(12); const bos = A.rast(3) - 1, iki = A.rast(10) < 5;
            if (k.yol > sonOzel && !(k.super > 0)) { sonOzel = k.yol + 1100 + A.rast(500); k.yildizKoy(bos, 126, { ozel: 1 }); [-1, 0, 1].forEach((s) => { if (s !== bos) k.engelKoy(s, 130, true); }); continue; }
            if (k.yol > 150 && A.rast(10) < 2) {   // risk ve ödül: kayalı şeritte üç kat yıldız, boş şeritte tek yıldız
              const guv = [-1, 0, 1].filter((s) => s !== bos)[A.rast(2)], uc = [-1, 0, 1].find((s) => s !== bos && s !== guv), ara = Math.max(22, h * 0.86); k.engelKoy(bos, 126, false); k.yildizKoy(bos, 126 + ara * 0.5, { deger: 3 }); k.engelKoy(bos, 126 + ara, false); k.yildizKoy(bos, 126 + ara * 1.5, { deger: 3 }); k.yildizKoy(guv, 126 + ara * 0.6, {}); k.engelKoy(uc, 128, true); k.engelKoy(uc, 128 + ara, true); sonMesafe += ara * 1.3; continue;
            }
            [-1, 0, 1].forEach((s) => { if (s !== bos && (iki || A.rast(2))) k.engelKoy(s, 130, A.rast(10) < 4); });
            if (A.rast(10) < 3) k.engelKoy(bos, 130, false); else if (k.yol > sonGuc) { sonGuc = k.yol + 480 + A.rast(260); k.gucKoy(bos, 120, sira++ % 2 ? "kalkan" : "miknatis"); } else k.yildizDiz(bos, 112, 3);
          }
        }
      })();
    });
    while (!iptal) {
      const guc = await panel(); if (iptal) return; const r = await tur(guc); if (iptal) return; const e = ctx.kaydet ? ctx.kaydet(r.ozet) : { rekor: true, enIyi: r.ozet.mesafe };
      const gectiHay = !hay || !hay.y || r.ozet.mesafe > hay.y[hay.y.length - 1]; if (gectiHay) { hay = r.iz; }
      son = Object.assign({ rekor: e.rekor, enIyi: e.enIyi, yeniHay: gectiHay, hayalet: "" }, { mesafe: r.ozet.mesafe, yildiz: r.ozet.yildiz, seri: r.ozet.seri });
    }
  };
})();
