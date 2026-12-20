/* Vaka 5 eklenti bulmacaları — window.DELIL_TURLERI
   "karala": yırtık sayfanın altındaki kâğıda kurşun kalemle sürt; bastırılarak yazılmış yazının izi beyaz harfler olarak çıksın.
   "tunel": 1964 tünel haritası; parçalara dokunup döndür, değirmen taşından çıkan yolun nereye vardığını bul. */
(function () {
  const EK = window.DELIL_TURLERI = window.DELIL_TURLERI || {};

  /* ================= KARALA ================= */
  EK.karala = {
    ad: "Kalem izi",
    notGizle(id, k, api) { return !api.durum(id).ok; },

    html(id, k, api) {
      const s = api.durum(id), esc = api.esc;
      return `<div class="karala" id="karala_${id}">
        <p class="m-alt">${esc(k.ust || "")}</p>
        <div class="karala-kutu" id="krKutu"><canvas id="krTuval" aria-label="Defterin yırtık sayfasının altındaki kâğıt"></canvas>
          <div class="karala-ipucu" id="krIpucu"${s.ok ? " hidden" : ""}>✏️ Parmağınla sürt</div></div>
        <div class="karala-cubuk"><div class="karala-dolu" id="krDolu" style="width:${s.ok ? 100 : 0}%"></div></div>
        <div class="karala-sonuc" id="krSonuc" aria-live="polite">${s.ok ? `<b>Okunan yazı:</b> ${esc(k.sonuc || k.satirlar.join(" "))}` : ""}</div>
      </div>`;
    },

    kur(id, k, api) {
      const { $, esc, Ses, kaydet, bildir } = api;
      const s = api.durum(id);
      const kutu = $("#krKutu"), tv = $("#krTuval");
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      let W = 0, H = 0, ctx, kagit, maske, grafit, gctx, ornek = [], kalem = 0, bas = null, ciziliyor = false, istek = 0;

      function kur() {
        W = Math.max(260, Math.round(kutu.clientWidth)); H = Math.round(Math.max(220, Math.min(W * 0.6, 440)));
        tv.width = W * dpr; tv.height = H * dpr; tv.style.height = H + "px";
        ctx = tv.getContext("2d"); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        kalem = Math.max(26, W / 13);
        // kâğıt
        kagit = document.createElement("canvas"); kagit.width = W * dpr; kagit.height = H * dpr;
        const kc = kagit.getContext("2d"); kc.setTransform(dpr, 0, 0, dpr, 0, 0);
        kc.fillStyle = "#f5ecd6"; kc.fillRect(0, 0, W, H);
        kc.strokeStyle = "rgba(90,130,190,.22)"; kc.lineWidth = 1;
        const satirA = H / 7.2;
        for (let y = satirA * 1.4; y < H; y += satirA) { kc.beginPath(); kc.moveTo(0, y); kc.lineTo(W, y); kc.stroke(); }
        kc.strokeStyle = "rgba(200,70,60,.35)"; kc.beginPath(); kc.moveTo(W * 0.07, 0); kc.lineTo(W * 0.07, H); kc.stroke();
        // üstteki yırtık sayfanın artığı
        kc.fillStyle = "#e9dcbd"; kc.beginPath(); kc.moveTo(0, 0); kc.lineTo(W, 0);
        for (let x = W; x >= 0; x -= 12) kc.lineTo(x, 8 + ((x * 7) % 11));
        kc.closePath(); kc.fill();
        // gizli yazının izi (maske)
        maske = document.createElement("canvas"); maske.width = W * dpr; maske.height = H * dpr;
        const mc = maske.getContext("2d"); mc.setTransform(dpr, 0, 0, dpr, 0, 0);
        const fs = Math.max(20, Math.min(W / 17, 34));
        mc.font = `700 ${fs}px Caveat, "Comic Sans MS", cursive`; mc.fillStyle = "#000"; mc.textBaseline = "middle";
        ornek = [];
        k.satirlar.forEach((t, i) => {
          const y = satirA * 1.4 + satirA * i - satirA * 0.35, x = W * 0.1 + (i % 2) * 6;
          mc.save(); mc.translate(x, y); mc.rotate(-0.012 * (i % 3)); mc.fillText(t, 0, 0); mc.restore();
          const g = Math.min(mc.measureText(t).width, W * 0.86);
          for (let sx = x; sx < x + g; sx += 12) ornek.push({ x: sx, y, d: false });
        });
        // kurşun kalem katmanı
        grafit = document.createElement("canvas"); grafit.width = W * dpr; grafit.height = H * dpr;
        gctx = grafit.getContext("2d"); gctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        if (s.ok) { tumu(); ornek.forEach((o) => (o.d = true)); }
        ciz();
      }
      function tumu() {
        gctx.globalCompositeOperation = "source-over"; gctx.fillStyle = "rgba(55,55,65,.62)"; gctx.fillRect(0, 12, W, H);
        gctx.globalCompositeOperation = "destination-out"; gctx.drawImage(maske, 0, 0, W, H);
      }
      function ciz() {
        ctx.clearRect(0, 0, W, H); ctx.drawImage(kagit, 0, 0, W, H); ctx.drawImage(grafit, 0, 0, W, H);
      }
      function surt(a, b) {
        gctx.globalCompositeOperation = "source-over";
        gctx.lineCap = "round"; gctx.lineJoin = "round"; gctx.lineWidth = kalem;
        gctx.strokeStyle = "rgba(55,55,65,.16)";
        gctx.beginPath(); gctx.moveTo(a.x, a.y); gctx.lineTo(b.x + 0.1, b.y + 0.1); gctx.stroke();
        gctx.lineWidth = kalem * 0.45; gctx.strokeStyle = "rgba(40,40,50,.10)";
        gctx.beginPath(); gctx.moveTo(a.x, a.y + 3); gctx.lineTo(b.x, b.y - 3); gctx.stroke();
        gctx.globalCompositeOperation = "destination-out"; gctx.drawImage(maske, 0, 0, W, H);
        // kapsama
        const adim = Math.max(1, Math.ceil(Math.hypot(b.x - a.x, b.y - a.y) / 8)), r = kalem * 0.6;
        for (let i = 0; i <= adim; i++) {
          const px = a.x + (b.x - a.x) * i / adim, py = a.y + (b.y - a.y) * i / adim;
          for (const o of ornek) if (!o.d && Math.abs(o.x - px) < r && Math.abs(o.y - py) < r) o.d = true;
        }
        if (!istek) istek = requestAnimationFrame(() => { istek = 0; ciz(); ilerleme(); });
      }
      function ilerleme() {
        if (s.ok) return;
        const oran = ornek.filter((o) => o.d).length / Math.max(1, ornek.length);
        const dolu = $("#krDolu"); if (dolu) dolu.style.width = Math.min(100, Math.round(oran / 0.7 * 100)) + "%";
        if (oran >= 0.7) bitir();
      }
      function bitir() {
        s.ok = true; kaydet(); Ses.basari();
        tumu(); ciz();
        $("#krIpucu").hidden = true; $("#krDolu").style.width = "100%";
        $("#krSonuc").innerHTML = `<b>Okunan yazı:</b> ${esc(k.sonuc || k.satirlar.join(" "))}`;
        if (k.not && !$("#mNot")) $("#karala_" + id).insertAdjacentHTML("afterend", `<div class="m-not" id="mNot">${esc(k.not)}</div>`);
        bildir("✏️ Kalem izi okundu!");
      }
      const nokta = (e) => { const r = tv.getBoundingClientRect(); return { x: (e.clientX - r.left) * W / r.width, y: (e.clientY - r.top) * H / r.height }; };
      tv.addEventListener("pointerdown", (e) => {
        if (s.ok) return; e.preventDefault(); tv.setPointerCapture && tv.setPointerCapture(e.pointerId);
        ciziliyor = true; bas = nokta(e); surt(bas, bas); $("#krIpucu").hidden = true;
      });
      tv.addEventListener("pointermove", (e) => { if (!ciziliyor || s.ok) return; const n = nokta(e); surt(bas, n); bas = n; });
      const birak = () => { ciziliyor = false; bas = null; };
      tv.addEventListener("pointerup", birak); tv.addEventListener("pointercancel", birak); tv.addEventListener("pointerleave", birak);
      kur();
      if (document.fonts && document.fonts.load) document.fonts.load("700 30px Caveat").then(() => { if (!ciziliyor && !ornek.some((o) => o.d) || s.ok) kur(); }).catch(() => {});
    }
  };

  /* ================= TÜNEL HARİTASI ================= */
  const KUZ = 1, DOG = 2, GUN = 4, BAT = 8;
  const TEMEL = { DD: KUZ | GUN, KK: KUZ | DOG, TT: KUZ | DOG | BAT, XX: 0 };
  const dondur = (m, r) => ((m << r) | (m >> (4 - r))) & 15;
  const KENAR_YON = { K: KUZ, D: DOG, G: GUN, B: BAT };
  const KARSI = { [KUZ]: GUN, [GUN]: KUZ, [DOG]: BAT, [BAT]: DOG };
  const ADIM = { [KUZ]: [-1, 0], [GUN]: [1, 0], [DOG]: [0, 1], [BAT]: [0, -1] };

  function boyut(k) { return { R: k.izgara.length, C: k.izgara[0].length }; }
  function baslangic(k) {
    const { R, C } = boyut(k), r = [];
    for (let i = 0; i < R; i++) for (let j = 0; j < C; j++) r.push(k.izgara[i][j] === "XX" ? 0 : (i * 3 + j * 2 + 1) % 4);
    return r;
  }
  function maskeAl(k, rot, i, j) { const { C } = boyut(k); return dondur(TEMEL[k.izgara[i][j]] || 0, rot[i * C + j]); }
  /* değirmen taşından ışık yayar: yanan hücreler ve ulaşılan çıkışlar */
  function akit(k, rot) {
    const { R, C } = boyut(k), yanan = new Set(), ulasilan = new Set();
    const g0 = k.giris.satir;
    if (!(maskeAl(k, rot, g0, 0) & BAT)) return { yanan, ulasilan };
    const kuyruk = [[g0, 0]]; yanan.add(g0 * C);
    while (kuyruk.length) {
      const [i, j] = kuyruk.shift(), m = maskeAl(k, rot, i, j);
      for (const y of [KUZ, DOG, GUN, BAT]) {
        if (!(m & y)) continue;
        const [di, dj] = ADIM[y], ni = i + di, nj = j + dj;
        if (ni < 0 || nj < 0 || ni >= R || nj >= C) {
          const c = k.cikislar.find((x) => KENAR_YON[x.kenar] === y && x.sira === (y === KUZ || y === GUN ? j : i));
          if (c) ulasilan.add(c.id);
          continue;
        }
        if (yanan.has(ni * C + nj)) continue;
        if (maskeAl(k, rot, ni, nj) & KARSI[y]) { yanan.add(ni * C + nj); kuyruk.push([ni, nj]); }
      }
    }
    return { yanan, ulasilan };
  }
  function boruSVG(m, gocuk) {
    if (gocuk) return `<svg viewBox="0 0 100 100" aria-hidden="true"><g class="tn-moloz"><circle cx="30" cy="34" r="13"/><circle cx="62" cy="28" r="10"/><circle cx="70" cy="64" r="15"/><circle cx="36" cy="70" r="11"/><circle cx="50" cy="50" r="9"/></g><path class="tn-carpi" d="M22 22 78 78M78 22 22 78"/></svg>`;
    const yol = [];
    if (m & KUZ) yol.push("M50 50V-2"); if (m & GUN) yol.push("M50 50V102"); if (m & DOG) yol.push("M50 50H102"); if (m & BAT) yol.push("M50 50H-2");
    const d = yol.join(" ");
    return `<svg viewBox="0 0 100 100" aria-hidden="true"><path class="tn-duvar" d="${d}"/><path class="tn-yol" d="${d}"/><circle class="tn-orta" cx="50" cy="50" r="15"/></svg>`;
  }

  EK.tunel = {
    ad: "Harita",
    notGizle(id, k, api) { return !api.durum(id).ok; },

    /* test ve denetim için: hedefe varan bir döndürme bulur */
    coz(k) {
      const { R, C } = boyut(k), rot = baslangic(k), gez = new Set();
      function dfs(i, j, gelen) {
        const t = k.izgara[i][j]; if (t === "XX") return false;
        gez.add(i * C + j);
        for (let r = 0; r < 4; r++) {
          const m = dondur(TEMEL[t], r); if (!(m & gelen)) continue;
          rot[i * C + j] = r;
          for (const y of [KUZ, DOG, GUN, BAT]) {
            if (y === gelen || !(m & y)) continue;
            const [di, dj] = ADIM[y], ni = i + di, nj = j + dj;
            if (ni < 0 || nj < 0 || ni >= R || nj >= C) {
              const c = k.cikislar.find((x) => KENAR_YON[x.kenar] === y && x.sira === (y === KUZ || y === GUN ? j : i));
              if (c && c.id === k.hedef) return true; continue;
            }
            if (!gez.has(ni * C + nj) && dfs(ni, nj, KARSI[y])) return true;
          }
        }
        gez.delete(i * C + j); return false;
      }
      return dfs(k.giris.satir, 0, BAT) ? rot : null;
    },

    html(id, k, api) {
      const s = api.durum(id), esc = api.esc, { R, C } = boyut(k);
      if (!s.r || s.r.length !== R * C) s.r = baslangic(k);
      const cik = (kenar, sira) => k.cikislar.find((x) => x.kenar === kenar && x.sira === sira);
      const isaret = (c, ek) => c ? `<div class="tn-cikis tn-${ek}" data-cikis="${c.id}" title="${esc(c.ad)}"><span>${c.ikon}</span></div>` : `<div class="tn-bos"></div>`;
      let g = "";
      for (let i = -1; i <= R; i++) for (let j = -1; j <= C; j++) {
        const kose = (i === -1 || i === R) && (j === -1 || j === C);
        if (kose) { g += `<div class="tn-bos"></div>`; continue; }
        if (i === -1) { g += isaret(cik("K", j), "k"); continue; }
        if (i === R) { g += isaret(cik("G", j), "g"); continue; }
        if (j === C) { g += isaret(cik("D", i), "d"); continue; }
        if (j === -1) {
          if (i === k.giris.satir) g += `<div class="tn-cikis tn-giris" title="Değirmen taşı"><span>🪨</span></div>`;
          else g += isaret(cik("B", i), "b");
          continue;
        }
        const t = k.izgara[i][j], go = t === "XX";
        g += go ? `<div class="tn-h tn-gocuk" aria-label="Göçük">${boruSVG(0, true)}</div>`
          : `<button type="button" class="tn-h" data-tn="${i * C + j}" aria-label="Tünel parçası, döndürmek için dokun"></button>`;
      }
      const lejant = `<div class="tn-giris-et">🪨 Değirmen taşı (Hoca'nın odası)</div>` +
        k.cikislar.map((c) => `<div class="tn-et" data-et="${c.id}">${c.ikon} ${esc(c.ad)}</div>`).join("");
      return `<div class="tunel" id="tunel_${id}">
        <p class="m-alt">${esc(k.ust || "")}</p>
        <div class="tn-kap"><div class="tn-izgara" style="--sut:${C}">${g}</div></div>
        <div class="tn-lejant">${lejant}<div class="tn-et tn-gocuk-et">✖ Göçük</div></div>
        <div class="tn-mesaj" id="tnMesaj" aria-live="polite"></div>
      </div>`;
    },

    kur(id, k, api) {
      const { $, $$, esc, Ses, kaydet, bildir } = api;
      const s = api.durum(id), kok = $("#tunel_" + id), { C } = boyut(k);
      kaydet();
      function ciz(yeni) {
        const { yanan, ulasilan } = akit(k, s.r);
        $$("[data-tn]", kok).forEach((b) => {
          const n = +b.dataset.tn, i = Math.floor(n / C), j = n % C;
          b.innerHTML = boruSVG(maskeAl(k, s.r, i, j), false);
          b.classList.toggle("isik", yanan.has(n));
        });
        $$("[data-cikis]", kok).forEach((c) => c.classList.toggle("ulasti", ulasilan.has(c.dataset.cikis)));
        $$("[data-et]", kok).forEach((c) => c.classList.toggle("ulasti", ulasilan.has(c.dataset.et)));
        const m = $("#tnMesaj");
        if (ulasilan.has(k.hedef)) {
          kok.classList.add("cozuldu");
          const c = k.cikislar.find((x) => x.id === k.hedef);
          m.className = "tn-mesaj iyi"; m.innerHTML = `✔ Kandilin ışığı yolun sonuna vardı: <b>${esc(c.ad)}</b>`;
          if (!s.ok) { s.ok = true; kaydet(); Ses.basari(); bildir("🗺️ Tünelin çıkışı bulundu!"); }
          if (k.not && !$("#mNot")) kok.insertAdjacentHTML("afterend", `<div class="m-not" id="mNot">${esc(k.not)}</div>`);
        } else {
          m.className = "tn-mesaj"; m.textContent = yanan.size ? `Işık ${yanan.size} parçaya ulaştı. Yolu devam ettir.` : "Işık değirmen taşından çıkamıyor. Taşın hemen yanındaki parçayı döndür.";
        }
        if (yeni) Ses.tik(520 + Math.min(yanan.size, 12) * 40, 0.04, 0.05);
      }
      $$("[data-tn]", kok).forEach((b) => b.addEventListener("click", () => {
        if (s.ok) { Ses.tik(300, 0.03, 0.03); return; }
        const n = +b.dataset.tn; s.r[n] = (s.r[n] + 1) % 4; kaydet();
        b.classList.remove("don"); void b.offsetWidth; b.classList.add("don");
        ciz(true);
      }));
      ciz(false);
    }
  };
})();
