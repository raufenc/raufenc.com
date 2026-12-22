/* Vaka 8 eklenti araçları — window.DELIL_TURLERI
   "v8_kronometre": gece kayıtları (kodla çizilir). Parlama görününce başlat, ses gelince durdur; süreyi çocuk ölçer.
                    Ses kapalıyken de çözülür: kaydın altında IŞIK ve SES çizgileri vardır.
   "v8_pergel":     ölçekli harita. Tanığın çevresine çember açılır, "Sesi yürüt" ile o çemberden sesin kaç saniyede geldiği görülür.
                    kip "yanki": tek çember, ses gidip GERİ gelir.
   Harita birimi metredir; kuzey yukarı. */
(function () {
  const EK = window.DELIL_TURLERI = window.DELIL_TURLERI || {};
  const HIZ = 340;                                    // ses: saniyede yaklaşık 340 metre
  const tr = (x, n = 1) => x.toFixed(n).replace(".", ",");
  const bin = (x) => String(Math.round(x)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  const sakin = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- kendi sesi: gecikmesiz gümbürtü, düdük, deniz ---------- */
  const Efekt = (() => {
    let ctx = null, deniz = null;
    function hazir() {
      if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return false; } }
      if (ctx.state === "suspended") ctx.resume();
      return true;
    }
    function gurultu(sn) {
      const b = ctx.createBuffer(1, Math.round(ctx.sampleRate * sn), ctx.sampleRate), d = b.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      const k = ctx.createBufferSource(); k.buffer = b; return k;
    }
    return {
      denizAc(ac) {
        if (!ac) { if (deniz) { try { deniz.stop(); } catch (e) {} deniz = null; } return; }
        if (!hazir() || deniz) return;
        deniz = gurultu(4); deniz.loop = true;
        const f = ctx.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = 420;
        const g = ctx.createGain(); g.gain.value = 0.035;
        deniz.connect(f).connect(g).connect(ctx.destination); deniz.start();
      },
      gum(hacim) {
        if (!hazir()) return;
        const t = ctx.currentTime, k = gurultu(2.6), f = ctx.createBiquadFilter(), g = ctx.createGain();
        f.type = "lowpass"; f.frequency.setValueAtTime(420, t); f.frequency.exponentialRampToValueAtTime(70, t + 2.2);
        g.gain.setValueAtTime(hacim, t); g.gain.exponentialRampToValueAtTime(0.001, t + 2.5);
        k.connect(f).connect(g).connect(ctx.destination); k.start(t);
      },
      duduk(hacim) {
        if (!hazir()) return;
        const t = ctx.currentTime, o = ctx.createOscillator(), lfo = ctx.createOscillator(), lg = ctx.createGain(), g = ctx.createGain();
        o.type = "triangle"; o.frequency.value = 2250; lfo.frequency.value = 28; lg.gain.value = 130;
        lfo.connect(lg).connect(o.frequency);
        g.gain.setValueAtTime(hacim, t); g.gain.setValueAtTime(hacim, t + 0.28); g.gain.exponentialRampToValueAtTime(0.0008, t + 0.42);
        o.connect(g).connect(ctx.destination); o.start(t); lfo.start(t); o.stop(t + 0.45); lfo.stop(t + 0.45);
      }
    };
  })();

  /* ================================================================
     KRONOMETRE
     ================================================================ */
  const ONCE = 2.2, SONRA = 2.4;    // parlamadan önce ve sesten sonra kaydın uzunluğu (sn)

  EK.v8_kronometre = {
    ad: "Süre ölçümü",
    notGizle(id, k, api) { return !api.durum(id).ok; },
    an: null,                       // deneme betiği okur: {parlama, ses, bas} (performance.now)

    html(id, k, api) {
      const s = api.durum(id), esc = api.esc; s.o = s.o || {};
      const tek = k.kayitlar.length === 1;
      return `<div class="v8k ${s.ok ? "cozuldu" : ""}" id="v8k_${id}">
        <p class="m-alt v8-ust">${esc(k.ust || "")}</p>
        ${tek ? "" : `<div class="v8k-sec">${k.kayitlar.map((c, i) => `<button type="button" data-v8k="${i}"><b>${esc(c.ad)}</b><span data-v8o="${c.id}"></span></button>`).join("")}</div>`}
        <div class="v8k-ekran"><canvas id="v8kTuval" aria-label="Gece kaydı"></canvas>
          <div class="v8k-saat" id="v8kSaat">0,0</div><div class="v8k-etiket" id="v8kEtiket"></div></div>
        <div class="v8k-kol"><button type="button" class="dugme" id="v8kOynat">▶ Kaydı oynat</button>
          <button type="button" class="dugme altin v8k-bas" id="v8kBas" disabled>⏱ Kronometre</button></div>
        <div class="v8-mesaj" id="v8kMesaj" aria-live="polite"></div>
      </div>`;
    },

    kur(id, k, api) {
      const { $, $$, esc, Ses, kaydet, bildir, D } = api;
      const s = api.durum(id); s.o = s.o || {};
      const tv = $("#v8kTuval"), cx = tv.getContext("2d"), bas = $("#v8kBas"), oynat = $("#v8kOynat"), saat = $("#v8kSaat"), mesaj = $("#v8kMesaj");
      let secili = Math.max(0, k.kayitlar.findIndex((c) => !s.o[c.id])), c = k.kayitlar[secili];
      let W = 0, H = 0, dpr = 1, oyun = null, kare = 0;
      const tohum = Array.from({ length: 220 }, (_, i) => Math.abs(Math.sin(i * 91.7 + 3.1) * 43758.5) % 1);

      function boyut() {
        dpr = Math.min(window.devicePixelRatio || 1, 2); W = tv.clientWidth || 800; H = tv.clientHeight || 340;
        tv.width = Math.round(W * dpr); tv.height = Math.round(H * dpr); cx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      const yankiMi = () => c.sahne === "telsiz";
      const sureTop = () => ONCE + Math.max(...k.kayitlar.map((x) => x.sure)) + SONRA + 1;
      /* oynatım durumu: t = kayıt saniyesi, p = parlama/ilk düdük anı, g = sesin geldiği an */

      function ciz(t, p, g) {
        cx.clearRect(0, 0, W, H);
        const serit = yankiMi() ? 78 : 92, SH = H - serit;     // alttaki kayıt çizgileri
        const kp = t >= p ? Math.exp(-(t - p) * 1.5) * Math.min(1, (t - p) / 0.05) : 0;     // parlama
        const kg = t >= g ? Math.exp(-(t - g) * 1.6) : 0;                                    // ses
        cx.save();
        cx.beginPath(); cx.rect(0, 0, W, SH); cx.clip();
        if (kg > 0.03 && !sakin()) cx.translate(Math.sin(t * 71) * 7 * kg, Math.cos(t * 59) * 5 * kg);
        if (yankiMi()) telsiz(t, p, g, SH); else manzara(t, p, g, kp, kg, SH);
        cx.restore();
        cizgiler(t, p, g, SH, serit);
      }

      function manzara(t, p, g, kp, kg, SH) {
        const ufuk = SH * 0.5;
        let gr = cx.createLinearGradient(0, 0, 0, ufuk);
        gr.addColorStop(0, "#0a1626"); gr.addColorStop(1, "#22394b"); cx.fillStyle = gr; cx.fillRect(-10, -10, W + 20, ufuk + 10);
        gr = cx.createLinearGradient(0, ufuk, 0, SH);
        gr.addColorStop(0, "#1c3444"); gr.addColorStop(1, "#0a1a25"); cx.fillStyle = gr; cx.fillRect(-10, ufuk, W + 20, SH - ufuk + 10);
        if (c.sahne === "fener") {      // 8 Temmuz gecesi ay, doğu-güneydoğuda alçakta
          gr = cx.createRadialGradient(W * 0.8, SH * 0.24, 2, W * 0.8, SH * 0.24, 60);
          gr.addColorStop(0, "rgba(255,244,214,.75)"); gr.addColorStop(0.25, "rgba(255,240,205,.32)"); gr.addColorStop(1, "rgba(255,240,205,0)");
          cx.fillStyle = gr; cx.fillRect(W * 0.8 - 60, SH * 0.24 - 60, 120, 120);
        }
        // sis: ışık içinde dağılır, yeri belli olmaz
        for (let i = 0; i < 16; i++) {
          const r = 70 + tohum[i] * 130, x = ((tohum[i + 20] * (W + 400) + t * (6 + tohum[i + 40] * 9)) % (W + 400)) - 200, y = ufuk - 30 + tohum[i + 60] * (SH * 0.42);
          gr = cx.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, "rgba(178,196,206,.17)"); gr.addColorStop(1, "rgba(178,196,206,0)");
          cx.fillStyle = gr; cx.fillRect(x - r, y - r, r * 2, r * 2);
        }
        if (kp > 0.01) {
          cx.save(); cx.globalCompositeOperation = "lighter";
          gr = cx.createRadialGradient(W * 0.5, ufuk, 0, W * 0.5, ufuk, W * 0.75); gr.addColorStop(0, `rgba(255,170,80,${0.85 * kp})`); gr.addColorStop(0.45, `rgba(255,125,50,${0.5 * kp})`); gr.addColorStop(1, `rgba(200,80,40,${0.12 * kp})`);
          cx.fillStyle = gr; cx.fillRect(-10, -10, W + 20, SH + 20); cx.restore();
        }
        // dalgacıklar
        cx.strokeStyle = `rgba(190,214,224,${0.16 + 0.3 * kp})`; cx.lineWidth = 1.3;
        for (let i = 0; i < 26; i++) {
          const y = ufuk + 14 + tohum[i + 80] * (SH - ufuk - 20), x = tohum[i + 110] * W, u = 14 + (y - ufuk) * 0.34;
          cx.beginPath(); cx.moveTo(x, y + Math.sin(t * 1.6 + i) * 1.4); cx.lineTo(x + u, y + Math.sin(t * 1.6 + i + 1) * 1.4); cx.stroke();
        }
        // ses dalgası: suda ve havada yayılan halkalar
        if (t >= g && t < g + 1.8) {
          for (let i = 0; i < 3; i++) {
            const a = t - g - i * 0.18; if (a < 0) continue;
            cx.strokeStyle = `rgba(150,225,255,${Math.max(0, 0.75 - a * 0.45)})`; cx.lineWidth = 5 - i;
            cx.beginPath(); cx.ellipse(W * 0.5, ufuk + 8, 40 + a * W * 0.55, 14 + a * SH * 0.55, 0, 0, 6.283); cx.stroke();
          }
        }
        on(t, g, kg, kp, SH);
      }

      function on(t, g, kg, kp, SH) {     // her kaydın kendi ön planı
        cx.fillStyle = "#060d13"; cx.strokeStyle = "#060d13";
        const salla = kg > 0.02 ? Math.sin(t * 16) * 0.22 * kg : 0;
        function lamba(x, y, boy) {
          cx.lineWidth = 6; cx.beginPath(); cx.moveTo(x, SH + 5); cx.lineTo(x, y); cx.lineTo(x + 34, y); cx.stroke();
          cx.save(); cx.translate(x + 30, y); cx.rotate(salla);
          const gr = cx.createRadialGradient(0, 26, 2, 0, 26, boy); gr.addColorStop(0, "rgba(255,214,130,.9)"); gr.addColorStop(0.2, "rgba(255,196,100,.35)"); gr.addColorStop(1, "rgba(255,196,100,0)");
          cx.fillStyle = gr; cx.fillRect(-boy, 26 - boy, boy * 2, boy * 2);
          cx.fillStyle = "#060d13"; cx.fillRect(-1.5, 0, 3, 14); cx.fillRect(-9, 13, 18, 5); cx.fillStyle = "#ffe2a0"; cx.fillRect(-6, 18, 12, 14); cx.restore(); cx.fillStyle = "#060d13";
        }
        if (c.sahne === "fener") {
          const a = t * 0.9;                                   // fenerin dönen ışığı
          cx.save(); cx.globalCompositeOperation = "lighter"; cx.translate(W * 0.08, -SH * 0.05); cx.rotate(0.5 + Math.sin(a) * 0.35);
          const gr = cx.createLinearGradient(0, 0, W * 0.9, 0); gr.addColorStop(0, "rgba(255,240,190,.3)"); gr.addColorStop(1, "rgba(255,240,190,0)");
          cx.fillStyle = gr; cx.beginPath(); cx.moveTo(0, -6); cx.lineTo(W, -70); cx.lineTo(W, 70); cx.lineTo(0, 6); cx.closePath(); cx.fill(); cx.restore();
          cx.lineWidth = 7; cx.beginPath(); cx.moveTo(-10, SH - 58); cx.lineTo(W + 10, SH - 58); cx.moveTo(-10, SH - 14); cx.lineTo(W + 10, SH - 14); cx.stroke();
          cx.lineWidth = 4; for (let x = 18; x < W; x += 46) { cx.beginPath(); cx.moveTo(x, SH - 58); cx.lineTo(x, SH + 5); cx.stroke(); }
        }
        if (c.sahne === "iskele") {
          cx.beginPath(); cx.moveTo(W * 0.22, SH + 5); cx.lineTo(W * 0.4, SH * 0.66); cx.lineTo(W * 0.47, SH * 0.66); cx.lineTo(W * 0.52, SH + 5); cx.closePath(); cx.fill();
          [[0.24, 0.8], [0.34, 0.6], [0.51, 0.78], [0.48, 0.58]].forEach(([x, y]) => cx.fillRect(W * x, SH * y, 9, SH));
          lamba(W * 0.12, SH * 0.32, 100);
          const s0 = Math.sin(t * 1.3) * 3 + kg * Math.sin(t * 9) * 9;   // sallanan tekne
          cx.save(); cx.translate(W * 0.76, SH * 0.82); cx.rotate((s0 / 160)); cx.beginPath(); cx.moveTo(-92, -6); cx.quadraticCurveTo(0, 34, 96, -14); cx.lineTo(72, 24); cx.lineTo(-70, 24); cx.closePath(); cx.fill(); cx.fillRect(-4, -118, 6, 118); cx.lineWidth = 2; cx.beginPath(); cx.moveTo(-1, -116); cx.lineTo(90, -12); cx.moveTo(-1, -116); cx.lineTo(-86, -6); cx.stroke(); cx.restore();
        }
        if (c.sahne === "barinak") {
          cx.beginPath(); cx.moveTo(-10, SH + 5); cx.lineTo(-10, SH * 0.72);
          for (let i = 0; i <= 14; i++) cx.lineTo(W * 0.62 * i / 14, SH * (0.7 + tohum[i + 130] * 0.07 + i * 0.004));
          cx.lineTo(W * 0.68, SH + 5); cx.closePath(); cx.fill();
          lamba(W * 0.55, SH * 0.36, 90);
          for (let i = 0; i < 3; i++) { const x = W * (0.75 + i * 0.09), y = SH * (0.86 + i * 0.02), d = kg * Math.sin(t * 10 + i) * 6 + Math.sin(t * 1.2 + i * 2) * 2; cx.beginPath(); cx.moveTo(x - 36, y + d); cx.quadraticCurveTo(x, y + 20 + d, x + 38, y - 3 + d); cx.lineTo(x + 26, y + 16 + d); cx.lineTo(x - 26, y + 16 + d); cx.closePath(); cx.fill(); cx.fillRect(x - 2, y - 34 + d, 4, 36); }
        }
        if (t >= g && t < g + 2.2) {       // ses gelince havalanan martılar
          const a = t - g; cx.strokeStyle = `rgba(235,242,246,${Math.max(0, 0.9 - a * 0.4)})`; cx.lineWidth = 2.4;
          for (let i = 0; i < 6; i++) { const x = W * (0.3 + tohum[i + 160] * 0.5) + a * 60 * (i % 2 ? 1 : -1), y = SH * 0.62 - a * SH * 0.24 - i * 6, k2 = Math.sin(t * 18 + i) * 7; cx.beginPath(); cx.moveTo(x - 12, y - k2); cx.quadraticCurveTo(x - 5, y - 4, x, y); cx.quadraticCurveTo(x + 5, y - 4, x + 12, y - k2); cx.stroke(); }
        }
      }

      function telsiz(t, p, g, SH) {
        let gr = cx.createLinearGradient(0, 0, 0, SH); gr.addColorStop(0, "#17313c"); gr.addColorStop(1, "#0c1c25"); cx.fillStyle = gr; cx.fillRect(-10, -10, W + 20, SH + 20);
        const x = W / 2, y = SH / 2;
        cx.fillStyle = "#26333b"; yuvarlak(x - 210, y - 92, 420, 184, 22); cx.fill(); cx.strokeStyle = "#4a5d68"; cx.lineWidth = 3; cx.stroke();
        cx.fillStyle = "#26333b"; cx.fillRect(x - 176, y - 150, 14, 62);
        cx.fillStyle = "#11191e"; yuvarlak(x - 186, y - 66, 150, 132, 14); cx.fill();
        cx.fillStyle = "#33434c"; for (let i = 0; i < 6; i++) for (let j = 0; j < 7; j++) { cx.beginPath(); cx.arc(x - 171 + j * 20, y - 50 + i * 20, 4, 0, 6.283); cx.fill(); }
        const d1 = t >= p && t < p + 0.42, d2 = t >= g && t < g + 0.42;
        cx.fillStyle = "#0b2b22"; yuvarlak(x - 14, y - 62, 196, 74, 10); cx.fill();
        for (let i = 0; i < 24; i++) { const h = d1 ? 10 + Math.abs(Math.sin(t * 60 + i)) * 44 : d2 ? 6 + Math.abs(Math.sin(t * 60 + i)) * 24 : 3 + Math.abs(Math.sin(t * 7 + i * 1.7)) * 5; cx.fillStyle = d1 ? "#ffd36e" : d2 ? "#7fe0ff" : "#3f8f74"; cx.fillRect(x - 4 + i * 7.6, y - 25 - h / 2, 5, h); }
        [["#c8443a", 14], ["#3e9a5a", 62], ["#d9a441", 110]].forEach(([r, dx], i) => { cx.fillStyle = r; cx.globalAlpha = i === 1 && oyun ? 0.6 + 0.4 * Math.sin(t * 6) : 0.75; cx.beginPath(); cx.arc(x + dx, y + 44, 11, 0, 6.283); cx.fill(); cx.globalAlpha = 1; });
        [[p, "255,211,110", 6], [g, "127,224,255", 3.5]].forEach(([b, renk, kal]) => { const a = t - b; if (a >= 0 && a < 1.1) for (let i = 0; i < 3; i++) { const r = 60 + (a * 1.2 + i * 0.16) * 200; cx.strokeStyle = `rgba(${renk},${Math.max(0, 0.7 - a * 0.65)})`; cx.lineWidth = kal; cx.beginPath(); cx.arc(x - 111, y, r, 2.4, 3.9); cx.stroke(); cx.beginPath(); cx.arc(x + 100, y, r, -0.75, 0.75); cx.stroke(); } });
      }
      function yuvarlak(x, y, w, h, r) { cx.beginPath(); cx.moveTo(x + r, y); cx.arcTo(x + w, y, x + w, y + h, r); cx.arcTo(x + w, y + h, x, y + h, r); cx.arcTo(x, y + h, x, y, r); cx.arcTo(x, y, x + w, y, r); cx.closePath(); }

      /* kaydın alt şeridi: IŞIK ve SES çizgileri (sessizde de okunur) */
      function cizgiler(t, p, g, SH, serit) {
        cx.fillStyle = "#081319"; cx.fillRect(0, SH, W, serit);
        const x0 = 62, x1 = W - 14, T = sureTop(), X = (z) => x0 + (x1 - x0) * Math.min(1, z / T);
        const satir = yankiMi() ? [["SES", "#8fdcff"]] : [["IŞIK", "#ffcf6e"], ["SES", "#8fdcff"]], h = (serit - 12) / satir.length;
        satir.forEach(([ad, renk], n) => {
          const y = SH + 6 + h * n + h / 2;
          cx.fillStyle = "rgba(255,255,255,.05)"; cx.fillRect(x0, y - h / 2 + 2, x1 - x0, h - 4);
          cx.fillStyle = renk; cx.font = "700 14px Nunito, sans-serif"; cx.textBaseline = "middle"; cx.textAlign = "left"; cx.fillText(ad, 14, y);
          if (t <= 0) return;
          cx.strokeStyle = renk; cx.lineWidth = 2; cx.beginPath();
          for (let x = x0; x <= X(t); x += 2) {
            const z = (x - x0) / (x1 - x0) * T; let v = Math.sin(x * 1.9) * 1.1, A = h / 2 - 5;
            if (ad === "IŞIK") { if (z >= p) v -= A * 1.6 * Math.exp(-(z - p) * 2.2) - 0; }
            else {
              if (yankiMi() && z >= p && z < p + 0.42) v = (x % 4 < 2 ? -1 : 1) * A;
              if (yankiMi() ? z >= g && z < g + 0.42 : z >= g) v = (x % 4 < 2 ? -1 : 1) * A * (yankiMi() ? 0.55 : Math.exp(-(z - g) * 1.7));
            }
            const yy = ad === "IŞIK" ? y + h / 2 - 7 + v : y + v;
            x === x0 ? cx.moveTo(x, yy) : cx.lineTo(x, yy);
          }
          cx.stroke();
        });
        if (oyun) [[oyun.a, "#7dffa8"], [oyun.b, "#ff9b8a"]].forEach(([z, renk]) => { if (z === null) return; cx.strokeStyle = renk; cx.lineWidth = 3; cx.setLineDash([6, 4]); cx.beginPath(); cx.moveTo(X(z), SH + 4); cx.lineTo(X(z), SH + serit - 4); cx.stroke(); cx.setLineDash([]); });
      }

      function dongu() {
        kare = 0; if (!document.body.contains(tv)) { Efekt.denizAc(false); EK.v8_kronometre.an = null; return; }
        const t = (performance.now() - oyun.t0) / 1000;
        if (!oyun.p1 && t >= oyun.p) { oyun.p1 = true; if (yankiMi() && D.ses) Efekt.duduk(0.2); }
        if (!oyun.g1 && t >= oyun.g) { oyun.g1 = true; if (D.ses) yankiMi() ? Efekt.duduk(0.06) : Efekt.gum(0.95 - c.sure * 0.035); }
        ciz(t, oyun.p, oyun.g);
        if (oyun.a !== null) saat.textContent = tr((oyun.b === null ? t : oyun.b) - oyun.a);
        if (t < oyun.son && !(oyun.b !== null && t > oyun.g + 1.6)) { kare = requestAnimationFrame(dongu); return; }
        bitir();
      }
      function basla() {
        cancelAnimationFrame(kare);
        const p = ONCE + Math.random() * 1.2, t0 = performance.now();
        oyun = { t0, p, g: p + c.sure, son: p + c.sure + SONRA, a: null, b: null };
        EK.v8_kronometre.an = { parlama: t0 + p * 1000, ses: t0 + oyun.g * 1000 };
        saat.textContent = "0,0"; mesaj.className = "v8-mesaj";
        mesaj.textContent = yankiMi() ? "Bekle… ilk düdükte başlat, yankı dönünce durdur." : "Gözün sisin üstünde olsun… parladığı an başlat.";
        bas.disabled = false; bas.textContent = yankiMi() ? "⏱ Düdük!" : "⏱ Parladı!"; oynat.textContent = "↻ Baştan";
        if (D.ses) Efekt.denizAc(!yankiMi());
        dongu();
      }
      function dokun() {
        if (!oyun || oyun.bitti || bas.disabled) return;
        const t = (performance.now() - oyun.t0) / 1000;
        if (oyun.a === null) { oyun.a = t; bas.textContent = yankiMi() ? "🔊 Yankı geldi!" : "🔊 Ses geldi!"; mesaj.textContent = yankiMi() ? "Kronometre çalışıyor. Yankıyı bekle…" : "Kronometre çalışıyor. Şimdi gürültüyü bekle…"; Ses.tik(900, 0.05, 0.05); }
        else if (oyun.b === null && t - oyun.a > 0.25) { oyun.b = t; bas.disabled = true; Ses.tik(600, 0.05, 0.05); }
      }
      function bitir() {
        const o = oyun; o.bitti = true; bas.disabled = true; bas.textContent = "⏱ Kronometre"; Efekt.denizAc(false);
        const ilk = yankiMi() ? "ilk düdük" : "parlama", iki = yankiMi() ? "yankı" : "gürültü";
        if (o.a === null || o.b === null) { yaz(o.a === null ? `Kayıt bitti ama kronometre hiç başlamadı. ↻ Baştan de; ${ilk} görününce dokun.` : `Kronometre çalışıyordu ama durmadı. ↻ Baştan de; ${iki} gelince bir daha dokun.`); return; }
        const ea = o.a - o.p, eb = o.b - o.g, olcum = o.b - o.a;
        if (Math.abs(eb - ea) <= 0.3 && Math.abs(ea) < 0.9) {
          s.o[c.id] = Math.round(olcum * 10) / 10; kaydet(); Ses.basari();
          yaz(`✔ ${c.ad}: <b>${tr(s.o[c.id])} saniye</b>, yani yaklaşık <b>${Math.round(s.o[c.id])} saniye</b>. Süreyi not ettin.`, "iyi");
          tamamMi();
        } else {
          const n = [];
          if (ea < -0.12) n.push(`${ilk === "parlama" ? "parlamadan" : "ilk düdükten"} önce başlattın`); else if (ea > 0.3) n.push(`${ilk === "parlama" ? "parlamadan" : "ilk düdükten"} geç başlattın`);
          if (eb < -0.12) n.push(`${iki === "yankı" ? "yankı" : "ses"} gelmeden durdurdun`); else if (eb > 0.3) n.push(`${iki === "yankı" ? "yankıdan" : "sesten"} geç durdurdun`);
          yaz(`Alttaki çizgilere bak: yeşil çizgi başlattığın, kırmızı çizgi durdurduğun an. ${n.length ? "Bu sefer " + n.join(", ") + ". " : ""}Bir daha dene; kayıt kaçmıyor.`);
        }
        durumlar();
      }
      function yaz(m, sinif) { mesaj.className = "v8-mesaj " + (sinif || ""); mesaj.innerHTML = m; }
      function tamamMi() {
        if (s.ok || k.kayitlar.some((x) => !s.o[x.id])) return;
        s.ok = true; kaydet(); $("#v8k_" + id).classList.add("cozuldu"); bildir(k.bildirim || "⏱ Bütün süreler ölçüldü!");
        if (k.not && !$("#mNot")) $("#v8k_" + id).insertAdjacentHTML("afterend", `<div class="m-not" id="mNot">${esc(k.not)}</div>`);
      }
      function durumlar() {
        $$("[data-v8k]").forEach((b, i) => { b.classList.toggle("secili", i === secili); });
        $$("[data-v8o]").forEach((e) => { const v = s.o[e.dataset.v8o]; e.textContent = v ? `✔ ≈ ${Math.round(v)} sn` : "ölçülmedi"; e.classList.toggle("var", !!v); });
        $("#v8kEtiket").textContent = c.etiket || "";
      }
      function sec(i) {
        cancelAnimationFrame(kare); Efekt.denizAc(false); secili = i; c = k.kayitlar[i]; oyun = null; EK.v8_kronometre.an = null;
        bas.disabled = true; bas.textContent = "⏱ Kronometre"; oynat.textContent = "▶ Kaydı oynat"; saat.textContent = s.o[c.id] ? tr(s.o[c.id]) : "0,0";
        yaz(s.o[c.id] ? `✔ ${c.ad}: yaklaşık <b>${Math.round(s.o[c.id])} saniye</b> ölçtün. İstersen bir daha ölç.` : esc(c.alt || ""), s.o[c.id] ? "iyi" : "");
        durumlar(); ciz(0, 99, 99);
      }
      $$("[data-v8k]").forEach((b) => b.addEventListener("click", () => { sec(+b.dataset.v8k); Ses.tik(700, 0.04, 0.05); }));
      oynat.addEventListener("click", basla);
      bas.addEventListener("pointerdown", (e) => { e.preventDefault(); dokun(); });
      bas.addEventListener("keydown", (e) => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); dokun(); } });
      tv.addEventListener("pointerdown", (e) => { e.preventDefault(); if (!oyun || oyun.bitti) return; dokun(); });
      boyut(); sec(secili);
    }
  };

  /* ================================================================
     HARİTA (metre; kuzey yukarı → SVG'de y ters)
     Fener (−1500, 800) · İskele (2400, 1280) · Barınak (1600, −3000) · Patlama (0, 0) · Resif (−400, 2600)
     Kartal Kayası (−700, −300) · mağaralar kayaya 340, 510, 1020, 1360 m
     ================================================================ */
  const KIYI = [[-4200, 1900], [-3400, 1560], [-2800, 1500], [-2300, 1220], [-1850, 1180], [-1560, 990], [-1385, 830], [-1480, 640], [-1640, 480], [-1560, 250], [-1240, 60],
    [-1000, -140], [-1050, -340], [-1150, -540], [-1290, -780], [-1270, -1010], [-1180, -1200], [-1250, -1370], [-1340, -1500], [-1290, -1800], [-1010, -2130], [-560, -2380], [-60, -2560],
    [420, -2820], [960, -2850], [1330, -2790], [1610, -2915], [1880, -2780], [2240, -2420], [2480, -1960], [2820, -1500], [2700, -960], [2860, -420], [2790, 160], [2520, 620], [2440, 1000], [2355, 1280], [2520, 1620],
    [2900, 1980], [3060, 2440], [3500, 2900], [4600, 3300]];
  function yumusak(n) {
    let d = `M${n[0][0]} ${-n[0][1]}`;
    for (let i = 0; i < n.length - 1; i++) {
      const a = n[Math.max(0, i - 1)], b = n[i], c = n[i + 1], e = n[Math.min(n.length - 1, i + 2)], q = 6;
      d += `C${b[0] + (c[0] - a[0]) / q} ${-(b[1] + (c[1] - a[1]) / q)} ${c[0] - (e[0] - b[0]) / q} ${-(c[1] - (e[1] - b[1]) / q)} ${c[0]} ${-c[1]}`;
    }
    return d;
  }
  const kiyiD = yumusak(KIYI), karaD = kiyiD + "L4600 6000L-4200 6000Z";
  const RESIF = [[0, 0, 74], [-120, 60, 44], [105, 80, 52], [60, -110, 40], [-95, -90, 32], [190, -30, 28]];

  /* u: bir pikselin metre karşılığı (yaklaşık) */
  function haritaSVG(k, u) {
    const [x0, y1, gen, boy] = k.cerceve;          // sol, üst (kuzey), genişlik, yükseklik
    const et = (x, y, m, o = {}) => `<text x="${x}" y="${-y}" class="v8h-yazi ${o.s || ""}" font-size="${(o.b || 13) * u}" text-anchor="${o.a || "middle"}" stroke-width="${3.4 * u}">${m}</text>`;
    let g = `<defs><linearGradient id="v8su" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stop-color="#8fc3cb"/><stop offset="1" stop-color="#c9e2dc"/></linearGradient>
      <pattern id="v8dal" width="${64 * u}" height="${30 * u}" patternUnits="userSpaceOnUse"><path d="M${6 * u} ${15 * u}q${6 * u} ${-5 * u} ${12 * u} 0t${12 * u} 0" fill="none" stroke="#fff" stroke-opacity=".34" stroke-width="${1.2 * u}"/></pattern>
      <pattern id="v8kara" width="${26 * u}" height="${26 * u}" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><path d="M0 ${13 * u}H${26 * u}" stroke="#a98f5c" stroke-opacity=".17" stroke-width="${2 * u}"/></pattern></defs>
      <rect x="${x0}" y="${-y1}" width="${gen}" height="${boy}" fill="url(#v8su)"/><rect x="${x0}" y="${-y1}" width="${gen}" height="${boy}" fill="url(#v8dal)"/>
      <path d="${kiyiD}" fill="none" stroke="#e8f4ee" stroke-opacity=".5" stroke-width="${26 * u}"/><path d="${kiyiD}" fill="none" stroke="#e8f4ee" stroke-opacity=".6" stroke-width="${12 * u}"/>
      <path d="${karaD}" fill="#ead9a8"/><path d="${karaD}" fill="url(#v8kara)"/><path d="${kiyiD}" fill="none" stroke="#6d5a34" stroke-width="${2.4 * u}"/>`;
    // falez taramaları (batı kıyısı)
    let f = ""; KIYI.slice(9, 20).forEach(([x, y], i) => { for (let j = 0; j < 3; j++) f += `M${x - 30 * j * 0.6 - 40} ${-(y - 62 * j + 20)}l${-60 - (i % 2) * 24} ${-14}`; });
    g += `<path d="${f}" stroke="#8d7443" stroke-width="${1.6 * u}" stroke-linecap="round" opacity=".8"/>`;
    // zeytinlikler
    [[-2300, 700], [-2050, 300], [-2500, -200], [-2000, -700], [-2350, -1200], [-1900, -1900], [-1300, -2700], [-300, -3200], [700, -3300], [2400, -3000], [3000, -2300], [3250, -900], [3300, 300], [3150, 1300]].forEach(([x, y]) => { g += `<g fill="#7f9a5f" opacity=".75"><circle cx="${x}" cy="${-y}" r="70"/><circle cx="${x + 110}" cy="${-y + 40}" r="54"/><circle cx="${x + 30}" cy="${-y + 95}" r="48"/></g>`; });
    // Kartal Kayası
    g += `<path d="M-752 326q-14 -56 30 -74l34 -14 50 26 -26 14q26 34 6 62 -46 34 -94 -14Z" fill="#8a7750" stroke="#4d3f22" stroke-width="${1.8 * u}"/>`;
    // Resif
    g += `<g fill="#5b5140" stroke="#f3ead0" stroke-width="${1.4 * u}">${RESIF.map(([x, y, r]) => `<path d="M${-400 + x - r} ${-(2600 + y) + r * 0.5}l${r * 0.7} ${-r * 1.3} ${r * 0.8} ${r * 0.5} ${r * 0.5} ${r * 0.9}Z"/>`).join("")}</g>`;
    // iskele ve mendirek
    g += `<path d="M2370 -1280H2150M2230 -1280v-60M2300 -1280v-60" stroke="#6b4a2a" stroke-width="${4 * u}"/><path d="M1330 2790q40 -210 260 -230" fill="none" stroke="#77694a" stroke-width="${6 * u}" stroke-linecap="round"/>`;
    // ölçek ve pusula gülü
    const olcek = k.olcek || 1000, ox = x0 + 22 * u, oy = -y1 + boy - 20 * u;
    g += `<g><rect x="${ox - 8 * u}" y="${oy - 22 * u}" width="${olcek + 16 * u}" height="${34 * u}" rx="${6 * u}" fill="#fff8e4" opacity=".88"/><path d="M${ox} ${oy}h${olcek}M${ox} ${oy - 5 * u}v${10 * u}M${ox + olcek / 2} ${oy - 4 * u}v${8 * u}M${ox + olcek} ${oy - 5 * u}v${10 * u}" stroke="#3b3020" stroke-width="${2 * u}"/><text x="${ox + olcek / 2}" y="${oy - 8 * u}" class="v8h-yazi" font-size="${12 * u}" text-anchor="middle" stroke="none">${bin(olcek)} metre</text></g>`;
    const [px, py] = k.pusula; g += `<g transform="translate(${px} ${-py}) scale(${u})"><circle r="24" fill="#fff8e4" opacity=".88"/><path d="M0 -19 6 0 0 19 -6 0Z" fill="#3b3020"/><path d="M0 -19 6 0H-6Z" fill="#c8443a"/><text y="-27" text-anchor="middle" class="v8h-yazi" font-size="14" stroke-width="3">K</text></g>`;
    (k.yazilar || []).forEach(([x, y, m, s]) => { g += et(x, y, m, { s, b: s === "su" ? 15 : 13 }); });
    return g;
  }

  /* iki çemberin kesişimleri */
  function kesisim(a, ra, b, rb) {
    const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy);
    if (d > ra + rb || d < Math.abs(ra - rb) || !d) return [];
    const p = (ra * ra - rb * rb + d * d) / (2 * d), h = Math.sqrt(Math.max(0, ra * ra - p * p)), x = a[0] + p * dx / d, y = a[1] + p * dy / d;
    return [[x + h * dy / d, y - h * dx / d], [x - h * dy / d, y + h * dx / d]];
  }

  /* ================================================================
     PERGEL
     ================================================================ */
  EK.v8_pergel = {
    ad: "Harita ve pergel",
    HIZ, kesisim,
    notGizle() { return true; },   // notu araç kendi sağ sütununda gösterir; harita kaymaz

    html(id, k, api) {
      const s = api.durum(id), esc = api.esc, yanki = k.kip === "yanki";
      s.r = s.r || {}; s.t = s.t || {}; k.merkezler.forEach((m) => { if (!s.r[m.id]) s.r[m.id] = m.ilk || 800; });
      const [x0, y1, gen, boy] = k.cerceve, u = gen / 540;
      return `<div class="v8p ${yanki ? "v8p-yanki" : ""}" id="v8p_${id}">
        <p class="m-alt v8-ust">${esc(k.ust || "")}</p>
        <div class="v8p-ic"><div class="v8p-harita"><svg id="v8pSvg" viewBox="${x0} ${-y1} ${gen} ${boy}" aria-label="Ölçekli harita">${haritaSVG(k, u)}<g id="v8pKat"></g></svg></div>
          <div class="v8p-yan">${k.merkezler.map((m) => `<div class="v8p-tanik" data-v8m="${m.id}" style="--renk:${m.renk}" role="button" tabindex="0"><div class="v8p-ad"><i></i><b>${esc(m.ad)}</b><span data-v8s="${m.id}"></span></div>
              <div class="v8p-yari"><button type="button" data-v8a="${m.id}" data-y="-1" aria-label="Çemberi daralt">−</button><output data-v8r="${m.id}"></output><button type="button" data-v8a="${m.id}" data-y="1" aria-label="Çemberi genişlet">+</button></div></div>`).join("")}
            <button type="button" class="dugme altin v8p-yurut" id="v8pYurut">${yanki ? "📣 Düdüğü çal" : "🔊 Sesi yürüt"}</button>
            <div class="v8p-saat"><span id="v8pSaat">0,0</span> sn</div>
            <div class="v8-mesaj" id="v8pMesaj" aria-live="polite"></div>${s.ok && k.not ? `<div class="m-not" id="mNot">${esc(k.not)}</div>` : ""}</div></div>
      </div>`;
    },

    kur(id, k, api) {
      const { $, $$, esc, Ses, kaydet, bildir } = api;
      const s = api.durum(id), yanki = k.kip === "yanki", kok = $("#v8p_" + id), svg = $("#v8pSvg"), kat = $("#v8pKat"), mesaj = $("#v8pMesaj"), saat = $("#v8pSaat");
      const [x0, y1, gen, boy] = k.cerceve, u = gen / 540, ADIM = k.adim || 20;
      const olcum = (m) => ((api.durum(k.olcumDelil).o || {})[m.id]) || 0, gercek = (m) => m.sure * HIZ / (yanki ? 2 : 1);
      const acik = k.merkezler.filter((m) => olcum(m));
      let sec = acik.find((m) => !s.t[m.id]) || acik[0] || null, aci = {}, yuru = null, kare = 0;
      kaydet();
      const enCok = k.enCok || 4600, enAz = k.enAz || 200;

      function yaz(m, c) { mesaj.className = "v8-mesaj " + (c || ""); mesaj.innerHTML = m; }
      function ciz() {
        let h = "";
        k.merkezler.forEach((m) => {
          if (!olcum(m)) return;
          const r = s.r[m.id], x = m.yer[0], y = -m.yer[1], sc = sec === m;
          h += `<circle cx="${x}" cy="${y}" r="${r}" fill="${m.renk}" fill-opacity="${sc ? 0.09 : 0.04}" stroke="${m.renk}" stroke-width="${(sc ? 3.6 : 2.6) * u}" ${s.t[m.id] || s.ok ? "" : `stroke-dasharray="${9 * u} ${6 * u}"`}/>`;
          if (sc && !s.ok) {
            const a = aci[m.id] !== undefined ? aci[m.id] : m.aci || 0, kx = x + Math.cos(a) * r, ky = y + Math.sin(a) * r;
            h += `<path d="M${x} ${y}L${kx} ${ky}" stroke="${m.renk}" stroke-width="${1.8 * u}" stroke-dasharray="${4 * u} ${4 * u}"/><circle cx="${kx}" cy="${ky}" r="${15 * u}" fill="#fff8e4" stroke="${m.renk}" stroke-width="${3.4 * u}"/><path d="M${kx - 6 * u} ${ky}h${12 * u}M${kx} ${ky - 6 * u}v${12 * u}" stroke="${m.renk}" stroke-width="${2.4 * u}" stroke-linecap="round"/>`;
          }
        });
        // çemberlerin birbirini kestiği yerler
        const a = k.merkezler.filter((m) => olcum(m));
        if (!yanki && !s.ok) for (let i = 0; i < a.length; i++) for (let j = i + 1; j < a.length; j++) kesisim(a[i].yer, s.r[a[i].id], a[j].yer, s.r[a[j].id]).forEach(([x, y]) => { h += `<circle cx="${x}" cy="${-y}" r="${5 * u}" fill="#fff" stroke="#22303a" stroke-width="${1.8 * u}"/>`; });
        (k.noktalar || []).forEach((n) => {
          const [x, y] = n.yer, tut = yanki && acik.length && Math.abs(Math.hypot(x - k.merkezler[0].yer[0], y - k.merkezler[0].yer[1]) - s.r[k.merkezler[0].id]) < 16;
          h += n.ikon === "magara" ? `<g class="v8h-mag ${tut ? "ustunde" : ""} ${s.ok && tut ? "bulundu" : ""}"><path d="M${x - 11 * u} ${-y + 8 * u}v${-8 * u}a${11 * u} ${12 * u} 0 0 1 ${22 * u} 0v${8 * u}Z" fill="#20180f" stroke="#fff8e4" stroke-width="${2 * u}"/></g>` : "";
          h += `<text x="${x + (n.dx || 0) * u}" y="${-y + (n.dy || 0) * u}" class="v8h-yazi v8h-n" font-size="${13 * u}" text-anchor="${n.a || "middle"}" stroke-width="${3.6 * u}">${esc(n.ad)}</text>`;
        });
        k.merkezler.forEach((m) => {
          const x = m.yer[0], y = -m.yer[1];
          h += `<circle cx="${x}" cy="${y}" r="${7 * u}" fill="${m.renk}" stroke="#fff" stroke-width="${2.4 * u}"/><text x="${x + (m.dx || 0) * u}" y="${y + (m.dy || -14) * u}" class="v8h-yazi v8h-m" font-size="${14.5 * u}" text-anchor="${m.a || "middle"}" stroke-width="${4 * u}">${esc(m.ad)}</text>`;
        });
        if (s.ok && k.sonuc) {
          const [x, y] = k.sonuc.yer;
          h += `<g class="v8h-son"><circle class="v8h-halka" cx="${x}" cy="${-y}" r="${16 * u}" fill="none" stroke="#c8443a" stroke-width="${3 * u}" style="transform-origin:${x}px ${-y}px"/><circle cx="${x}" cy="${-y}" r="${9 * u}" fill="#c8443a" stroke="#fff" stroke-width="${3 * u}"/><text x="${x + 10 * u}" y="${-y - 22 * u}" class="v8h-yazi v8h-kir" font-size="${15 * u}" text-anchor="start" stroke-width="${4 * u}">${esc(k.sonuc.ad)}</text></g>`;
        }
        if (yuru) {
          const m = yuru.m, r = Math.max(1, yuru.r);
          h += `<circle cx="${m.yer[0]}" cy="${-m.yer[1]}" r="${r}" fill="none" stroke="${yuru.geri ? "#0d7ea3" : "#fff"}" stroke-width="${6 * u}" opacity=".95"/><circle cx="${m.yer[0]}" cy="${-m.yer[1]}" r="${r}" fill="none" stroke="${m.renk}" stroke-width="${2.4 * u}"/>`;
        }
        kat.innerHTML = h;
        $$("[data-v8m]", kok).forEach((e) => { const m = k.merkezler.find((z) => z.id === e.dataset.v8m); e.classList.toggle("secili", sec === m); e.classList.toggle("tuttu", !!s.t[m.id] || !!s.ok); e.classList.toggle("kapali", !olcum(m)); });
        $$("[data-v8r]", kok).forEach((e) => { e.textContent = bin(s.r[e.dataset.v8r]) + " m"; });
        $$("[data-v8s]", kok).forEach((e) => { const o = olcum(k.merkezler.find((z) => z.id === e.dataset.v8s)); e.textContent = o ? `⏱ ≈ ${Math.round(o)} sn` : "⏱ ölçülmedi"; });
      }
      function ayarla(m, r) {
        if (s.ok || yuru) return;
        r = Math.max(enAz, Math.min(enCok, Math.round(r / ADIM) * ADIM)); if (r === s.r[m.id]) return;
        s.r[m.id] = r; delete s.t[m.id]; ciz(); if (r % (ADIM * 5) === 0) Ses.tik(420 + r / 8, 0.02, 0.025);
      }
      const nokta = (e) => { const b = svg.getBoundingClientRect(), o = Math.min(b.width / gen, b.height / boy); return [x0 + (e.clientX - b.left - (b.width - gen * o) / 2) / o, y1 - (e.clientY - b.top - (b.height - boy * o) / 2) / o]; };
      let sur = false;
      const surukle = (e) => { const [x, y] = nokta(e), dx = x - sec.yer[0], dy = y - sec.yer[1]; aci[sec.id] = Math.atan2(-dy, dx); ayarla(sec, Math.hypot(dx, dy)); ciz(); };
      svg.addEventListener("pointerdown", (e) => {
        if (!sec || s.ok || yuru) return; e.preventDefault();
        const [x, y] = nokta(e), y0 = acik.find((m) => m !== sec && Math.hypot(x - m.yer[0], y - m.yer[1]) < 22 * u);
        if (y0) { sec = y0; ciz(); Ses.tik(700, 0.04, 0.05); return; }      // başka tanığa dokununca ona geç
        sur = true; try { svg.setPointerCapture(e.pointerId); } catch (h) {} surukle(e);
      });
      svg.addEventListener("pointermove", (e) => { if (sur) surukle(e); });
      const birak = () => { if (!sur) return; sur = false; kaydet(); tamamMi(); };
      svg.addEventListener("pointerup", birak); svg.addEventListener("pointercancel", birak);
      $$("[data-v8m]", kok).forEach((e) => e.addEventListener("click", () => { const m = k.merkezler.find((z) => z.id === e.dataset.v8m); if (yuru) return; if (!olcum(m)) { yaz(esc(k.olculmedi)); return; } sec = m; ciz(); }));
      $$("[data-v8a]", kok).forEach((b) => {
        let z = 0, bekle = 0; const m = k.merkezler.find((q) => q.id === b.dataset.v8a), bir = () => { if (!olcum(m)) return; sec = m; ayarla(m, s.r[m.id] + ADIM * +b.dataset.y); ciz(); };
        const dur = () => { clearInterval(z); clearTimeout(bekle); if (z || bekle) { z = bekle = 0; kaydet(); tamamMi(); } };
        b.addEventListener("pointerdown", (e) => { e.preventDefault(); bir(); bekle = setTimeout(() => { z = setInterval(bir, 60); }, 350); });
        b.addEventListener("pointerup", dur); b.addEventListener("pointerleave", dur); b.addEventListener("pointercancel", dur);
        b.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); bir(); kaydet(); tamamMi(); } });
      });

      /* ses, çemberden tanığa yürür; yankıda kayaya gidip geri döner */
      $("#v8pYurut").addEventListener("click", () => {
        if (!sec) { yaz(esc(k.olculmedi)); return; } if (yuru) return;
        const m = sec, r = s.r[m.id], T = r / HIZ * (yanki ? 2 : 1), kat2 = yanki ? 1 : 2, t0 = performance.now();
        $("#v8pYurut").disabled = true; yaz(yanki ? "Ses kayaya doğru gidiyor…" : "Ses çemberden tanığa doğru yürüyor…"); Ses.tik(yanki ? 2200 : 160, 0.18, 0.1);
        yuru = { m, r, geri: false };
        (function adim() {
          if (!document.body.contains(svg)) return;
          const t = Math.min(T, (performance.now() - t0) / 1000 * kat2); saat.textContent = tr(t);
          if (yanki) { const y = t * HIZ; if (y > r && !yuru.geri) { yuru.geri = true; yaz("Kayaya çarptı, geri dönüyor…"); Ses.tik(900, 0.05, 0.05); } yuru.r = y <= r ? r - y : y - r; } else yuru.r = r - t * HIZ;
          ciz();
          if (t < T) { kare = requestAnimationFrame(adim); return; }
          yuru = null; $("#v8pYurut").disabled = false; Ses.tik(yanki ? 2200 : 130, 0.25, 0.08); sonucla(m, r, T);
        })();
      });
      function sonucla(m, r, T) {
        const hedef = Math.round(olcum(m)), fark = T - hedef, yakin = Math.abs(r - gercek(m)) <= (yanki ? 20 : 60);
        if (yakin) { s.t[m.id] = true; kaydet(); ciz(); yaz(yanki ? `✔ Ses ${tr(T)} saniyede gidip geldi. Telsizde de ${hedef} saniye ölçmüştün: tuttu!` : `✔ Ses bu çemberden ${esc(m.kisa)} ${tr(T)} saniyede geldi. Kayıtta da ${hedef} saniye ölçmüştün: tuttu!`, "iyi"); tamamMi(true); }
        else yaz(`${yanki ? "Ses" : `Ses bu çemberden ${esc(m.kisa)}`} <b>${tr(T)} saniyede</b> ${yanki ? "gidip geldi" : "geldi"}. ${yanki ? "Telsizde" : "Kayıtta"} <b>${hedef} saniye</b> ölçmüştün. ${fark > 0 ? "Çember büyük: ses bu kadar yol almamış." : "Çember küçük: ses daha uzun yol almış."}`);
      }
      function tamamMi(yurudu) {
        if (s.ok) return;
        if (yanki) { if (!yurudu || !s.t[k.merkezler[0].id]) return; }
        else if (k.merkezler.some((m) => !olcum(m) || Math.abs(s.r[m.id] - gercek(m)) > 60)) return;
        k.merkezler.forEach((m) => { s.r[m.id] = gercek(m); s.t[m.id] = true; });
        s.ok = true; kaydet(); ciz(); kok.classList.add("cozuldu"); Ses.basari(); bildir(k.bildirim);
        yaz(k.bitti, "iyi");
        if (k.not && !$("#mNot")) mesaj.insertAdjacentHTML("afterend", `<div class="m-not" id="mNot">${esc(k.not)}</div>`);
      }
      if (s.ok) { kok.classList.add("cozuldu"); yaz(k.bitti, "iyi"); }
      else yaz(sec ? esc(k.basla) : esc(k.olculmedi));
      ciz();
    }
  };
})();
