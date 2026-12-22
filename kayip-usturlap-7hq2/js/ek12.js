/* Vaka 12 eklenti araçları — window.DELIL_TURLERI
   "v12_su":    madalyon parmakla önce teraziye, sonra ağzına kadar dolu kaba götürülür; taşan su ölçülü tüpe dökülür.
                Çocuk kırmızı halkayı su çizgisine getirip sayıyı kendi okur. Araç hangisinin sahte olduğunu söylemez.
   "v12_cizgi": iki fotoğrafta teknenin su çizgisi okunur (1. adım), sonra modele yük bloğu konarak cuma çizgisi tutturulur (2. adım).
                1 blok 100 kilo, 1 kova 100 litre; aradaki eşitliği çocuk görür, araç söylemez. */
(function () {
  const EK = window.DELIL_TURLERI = window.DELIL_TURLERI || {};
  const tr = (x, n = 1) => x.toFixed(n).replace(".", ",");
  const sakin = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const sinir = (x, a, b) => Math.max(a, Math.min(b, x));

  /* kısa canlandırma: f(0..1) */
  function oynat(kok, ms, f, son) {
    const t0 = performance.now(), T = sakin() ? 60 : ms;
    (function adim() {
      if (!document.body.contains(kok)) return;
      const p = Math.min(1, (performance.now() - t0) / T); f(p);
      if (p < 1) requestAnimationFrame(adim); else if (son) son();
    })();
  }
  /* ekran noktasını SVG birimine çevirir */
  function nokta(svg, e) { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; const q = p.matrixTransform(svg.getScreenCTM().inverse()); return [q.x, q.y]; }

  /* ================================================================
     MADALYONLAR (merkez 0,0; yarıçap ~34)
     ================================================================ */
  const poli = (n, r, d = 0) => Array.from({ length: n }, (_, i) => { const a = Math.PI * 2 * i / n + d; return `${(r * Math.cos(a)).toFixed(1)} ${(r * Math.sin(a)).toFixed(1)}`; });
  const dilim = (n, r) => { let d = ""; for (let i = 0; i < n; i++) { const a = Math.PI * 2 * i / n, b = Math.PI * 2 * (i + 1) / n; d += `${i ? "" : `M${(r * Math.cos(a)).toFixed(1)} ${(r * Math.sin(a)).toFixed(1)}`}A${(r * 0.42).toFixed(1)} ${(r * 0.42).toFixed(1)} 0 0 1 ${(r * Math.cos(b)).toFixed(1)} ${(r * Math.sin(b)).toFixed(1)}`; } return d + "Z"; };
  const SEKIL = {
    lale: `M-35 0a35 35 0 1 0 70 0a35 35 0 1 0 -70 0Z`,
    karanfil: `M${poli(8, 36, Math.PI / 8).join("L")}Z`,
    gul: dilim(8, 31),
    nar: `M0 -39C20 -39 28 -20 28 0S20 39 0 39S-28 20 -28 0S-20 -39 0 -39Z`,
    sumbul: `M0 -42C8 -24 32 -14 32 9A32 30 0 0 1 -32 9C-32 -14 -8 -24 0 -42Z`
  };
  const CICEK = {
    lale: `M0 22V4M0 22C-10 18 -14 10 -15 2M0 22C10 18 14 10 15 2M0 5C-11 3 -12 -9 -8 -20C-4 -16 -2 -13 0 -9C2 -13 4 -16 8 -20C12 -9 11 3 0 5Z`,
    karanfil: `M0 23V4M0 16C-8 15 -11 11 -12 6M0 16C8 15 11 11 12 6M-6 4H6L15 -10L10 -9L9 -17L4 -12L0 -20L-4 -12L-9 -17L-10 -9L-15 -10Z`,
    gul: `M0 -4m-4 0a4 4 0 1 0 8 0a4 4 0 1 0 -8 0M-9 -4a9 9 0 0 1 18 0a9 9 0 0 1 -18 0M-15 -3a15 14 0 0 0 30 0M0 11V22M0 17C-7 17 -10 14 -11 11M0 17C7 17 10 14 11 11`,
    nar: `M0 27V8M0 20C-8 18 -11 13 -11 7M0 20C8 18 11 13 11 7M0 8C-12 8 -14 -6 -7 -12L-12 -23L-4 -17L0 -27L4 -17L12 -23L7 -12C14 -6 12 8 0 8Z`,
    sumbul: `M0 27V-20M0 24C-12 20 -16 12 -17 5M0 24C12 20 16 12 17 5` + [[-6, 6], [6, 6], [-7, -3], [7, -3], [-5, -12], [5, -12], [0, -21]].map(([x, y]) => `M${x - 3.6} ${y}a3.6 3.6 0 1 0 7.2 0a3.6 3.6 0 1 0 -7.2 0`).join("")
  };
  const madalyon = (id, ek = "") => `<g class="v12m" ${ek}><path d="${SEKIL[id]}" fill="url(#v12altin)" stroke="#7a4f12" stroke-width="2"/><path d="${SEKIL[id]}" transform="scale(.86)" fill="none" stroke="#8f6420" stroke-width="1.3" opacity=".75"/><path d="${CICEK[id]}" transform="scale(.95)" fill="none" stroke="#6b430d" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  const ALTIN = `<radialGradient id="v12altin" cx=".35" cy=".28" r=".9"><stop offset="0" stop-color="#fff0b0"/><stop offset=".38" stop-color="#efc04a"/><stop offset="1" stop-color="#b17a1d"/></radialGradient>`;

  /* ================================================================
     TERAZİ VE TAŞIRMA KABI   (sahne 760 × 500)
     ================================================================ */
  const TEPSI = (i) => [92 + i * 144, 58], KEFE = [104, 352], AGIR = [286, 352], KAP = { x: 398, y: 232, w: 150, h: 226 }, DIP = [473, 418];
  const TUP = { x: 648, w: 52, y0: 462, mL: 25 };      // 0 mL tabanı; 1 mL = 25 birim
  const tupY = (v) => TUP.y0 - v * TUP.mL;

  EK.v12_su = {
    ad: "Terazi ve taşırma kabı",
    notGizle(id, k, api) { return !api.durum(id).ok; },
    html(id, k, api) {
      const s = api.durum(id), esc = api.esc; s.g = s.g || {}; s.v = s.v || {};
      let t = "";
      for (let i = 0; i <= 20; i++) { const v = i / 2, y = tupY(v), tam = i % 2 === 0; t += `<path d="M${TUP.x + TUP.w} ${y}h${tam ? 16 : 9}" stroke="#f6ecd8" stroke-width="${tam ? 2 : 1.2}"/>${tam ? `<text x="${TUP.x + TUP.w + 21}" y="${y + 5}" class="v12s-no">${v}</text>` : ""}`; }
      return `<div class="v12s ${s.ok ? "cozuldu" : ""}" id="v12s_${id}">
        <p class="m-alt v12-ust">${esc(k.ust)}</p>
        <div class="v12s-ic"><div class="v12s-sahne"><svg id="v12sSvg" viewBox="0 0 760 500" aria-label="Terazi, dolu su kabı ve ölçülü tüp">
          <defs>${ALTIN}<linearGradient id="v12su" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fdcea" stop-opacity=".85"/><stop offset="1" stop-color="#2f8fae" stop-opacity=".85"/></linearGradient>
            <linearGradient id="v12pir" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8d6420"/><stop offset=".5" stop-color="#f0cc74"/><stop offset="1" stop-color="#8d6420"/></linearGradient>
            <linearGradient id="v12masa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6b4526"/><stop offset="1" stop-color="#3f2715"/></linearGradient></defs>
          <rect width="760" height="500" fill="#1d3a42"/><rect y="452" width="760" height="48" fill="url(#v12masa)"/>
          <rect x="14" y="8" width="732" height="102" rx="16" fill="#1b2a5a" stroke="#6b4526" stroke-width="5"/>
          ${k.madalyonlar.map((m, i) => `<g transform="translate(${TEPSI(i)})"><ellipse rx="46" ry="42" fill="#111c42"/></g>`).join("")}
          <g><rect x="188.5" y="178" width="13" height="268" fill="url(#v12pir)"/><path d="M130 452Q195 424 260 452Z" fill="url(#v12pir)"/><circle cx="195" cy="172" r="11" fill="#f0cc74" stroke="#7a4f12" stroke-width="2"/>
            <path d="M195 188l-5 34h10Z" fill="#c8443a" id="v12sDil"/></g>
          <g id="v12sKol"></g>
          <g id="v12sTarti" opacity="0"><rect x="133" y="122" width="124" height="38" rx="9" fill="#fbf4e4"/><text x="195" y="148" text-anchor="middle" class="v12s-g">${tr(k.gram)} g</text></g>
          <rect class="v12s-hedef" data-h="terazi" x="18" y="176" width="348" height="274" rx="18"/>
          <g><path d="M${KAP.x} ${KAP.y - 14}V${KAP.y + KAP.h - 12}q0 12 12 12h${KAP.w - 24}q12 0 12 -12V${KAP.y + 26}L${TUP.x + 14} ${KAP.y - 40 + 50}v-10L${KAP.x + KAP.w} ${KAP.y + 2}V${KAP.y - 14}" fill="rgba(230,250,255,.10)" stroke="#d9f1f5" stroke-width="3" stroke-linejoin="round"/>
            <rect x="${KAP.x + 4}" y="${KAP.y + 4}" width="${KAP.w - 8}" height="${KAP.h - 8}" rx="9" fill="url(#v12su)"/><path id="v12sYuz" d="" fill="none" stroke="#e9fbff" stroke-width="2.4"/></g>
          <g id="v12sBatan"></g>
          <path id="v12sAkan" d="" fill="none" stroke="#8fdcea" stroke-width="7" stroke-linecap="round" opacity="0"/>
          <rect class="v12s-hedef" data-h="kap" x="${KAP.x - 14}" y="176" width="${KAP.w + 28}" height="292" rx="18"/>
          <g><rect x="${TUP.x + 3}" y="${TUP.y0}" width="${TUP.w - 6}" height="0" fill="#54b9d2" id="v12sSu"/><path d="M${TUP.x} ${tupY(10) - 24}V${TUP.y0 - 8}q0 11 11 11h${TUP.w - 22}q11 0 11 -11V${tupY(10) - 24}" fill="rgba(230,250,255,.08)" stroke="#d9f1f5" stroke-width="3"/>${t}<text x="${TUP.x + TUP.w + 24}" y="${tupY(10) - 16}" class="v12s-no">mL</text></g>
          <g id="v12sHalka" class="v12s-halka"><rect x="${TUP.x - 36}" y="-26" width="${TUP.w + 70}" height="52" fill="transparent"/><path d="M${TUP.x - 6} 0h${TUP.w + 12}" stroke="#ff5a48" stroke-width="3.5"/><path d="M${TUP.x - 6} 0l-13 -9v18Z" fill="#ff5a48" stroke="#fff" stroke-width="1.5"/></g>
          <g id="v12sMad"></g>
        </svg></div>
        <div class="v12s-yan"><div class="v12-kagit"><h4>Kâğıdın</h4><table><thead><tr><th>Madalyon</th><th>Tartı</th><th>Taşan su</th></tr></thead><tbody id="v12sTablo"></tbody></table></div>
          <div class="v12s-oku"><button type="button" class="v12-yon" id="v12sAsagi" aria-label="Halkayı indir">▼</button><output id="v12sDeger">—</output><button type="button" class="v12-yon" id="v12sYukari" aria-label="Halkayı kaldır">▲</button></div>
          <button type="button" class="dugme altin" id="v12sYaz" disabled>✏️ Kâğıda yaz</button>
          <div class="v12-mesaj" id="v12sMesaj" aria-live="polite"></div></div></div></div>`;
    },
    kur(id, k, api) {
      const { $, $$, esc, Ses, kaydet, bildir } = api, s = api.durum(id), svg = $("#v12sSvg"), kok = $("#v12s_" + id);
      const M = k.madalyonlar, yer = {}, poz = {}; let sec = null, tut = null, mesgul = false, aci = 0, halka = 3, tup = 0, halkaTut = false;
      M.forEach((m, i) => { yer[m.id] = "tepsi"; poz[m.id] = TEPSI(i); });
      const suda = () => M.find((m) => yer[m.id] === "kap"), kefede = () => M.find((m) => yer[m.id] === "terazi");
      const mesaj = (t, c) => { const e = $("#v12sMesaj"); e.className = "v12-mesaj " + (c || ""); e.innerHTML = t; };
      const adi = (m) => esc(m.ad);

      function tablo() {
        $("#v12sTablo").innerHTML = M.map((m) => `<tr><td><svg viewBox="-44 -44 88 88">${madalyon(m.id)}</svg>${adi(m)}</td><td>${s.g[m.id] ? tr(k.gram) + " g" : "—"}</td><td>${s.v[m.id] !== undefined ? tr(s.v[m.id]) + " mL" : "—"}</td></tr>`).join("");
      }
      function kol() {
        const r = aci * Math.PI / 180, dx = 91 * Math.cos(r), dy = 91 * Math.sin(r), kefe = (x, y, ic) => `<path d="M${x} ${y}L${x - 44} ${y + 150}M${x} ${y}L${x + 44} ${y + 150}" stroke="#d9b25c" stroke-width="2"/>${ic}<path d="M${x - 54} ${y + 150}q54 34 108 0Z" fill="url(#v12pir)" stroke="#7a4f12" stroke-width="1.5"/>`;
        const x1 = 195 - dx, y1 = 172 + dy, x2 = 195 + dx, y2 = 172 - dy;
        const ag = kefede() ? [[-30, 26, 34], [-4, 20, 24], [18, 20, 24], [36, 10, 14]].map(([x, w, h]) => `<g transform="translate(${x2 + x} ${y2 + 151 - h})"><rect x="${-w / 2}" width="${w}" height="${h}" rx="3" fill="url(#v12pir)" stroke="#7a4f12"/><rect x="-4" y="-6" width="8" height="7" rx="3" fill="#d9b25c" stroke="#7a4f12"/></g>`).join("") : "";
        $("#v12sKol").innerHTML = `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="url(#v12pir)" stroke-width="9" stroke-linecap="round"/><path d="M${x1} ${y1}L${x2} ${y2}" stroke="#e5bd62" stroke-width="6" stroke-linecap="round"/>${kefe(x1, y1, "")}${kefe(x2, y2, ag)}`;
        $("#v12sDil").setAttribute("transform", `rotate(${aci} 195 172)`);
        const m = kefede(); if (m && tut !== m) { poz[m.id] = [x1, y1 + 118]; }
      }
      function ciz() {
        $("#v12sMad").innerHTML = M.map((m) => yer[m.id] === "kap" && tut !== m ? "" : `<g data-v12m="${m.id}" transform="translate(${poz[m.id][0]} ${poz[m.id][1]})" class="${sec === m ? "secili" : ""} ${s.v[m.id] !== undefined ? "bitti" : ""}"><circle r="46" fill="transparent"/>${madalyon(m.id)}</g>`).join("");
        const b = suda(); $("#v12sBatan").innerHTML = b && tut !== b ? `<path d="M${poz[b.id][0]} ${KAP.y - 40}V${poz[b.id][1] - 34}" stroke="#fbf4e4" stroke-width="1.6"/><g transform="translate(${poz[b.id][0]} ${poz[b.id][1]})" style="filter:saturate(.8) brightness(.9)">${madalyon(b.id)}</g>` : "";
        $$(".v12s-hedef", svg).forEach((h) => h.classList.toggle("acik", !!sec && !mesgul && !s.ok));
        $("#v12sSu").setAttribute("y", tupY(tup)); $("#v12sSu").setAttribute("height", tup * TUP.mL);
        const okur = !!b && !mesgul; $("#v12sHalka").setAttribute("transform", `translate(0 ${tupY(halka)})`); $("#v12sHalka").style.opacity = okur ? 1 : 0.25;
        $("#v12sDeger").textContent = okur ? tr(halka) + " mL" : "—"; $("#v12sYaz").disabled = !okur; $("#v12sAsagi").disabled = $("#v12sYukari").disabled = !okur;
      }
      const dalga = (g) => { let d = `M${KAP.x + 4} ${KAP.y + 4}`; for (let i = 0; i < 6; i++) d += `q12 ${(i % 2 ? 1 : -1) * g} ${(KAP.w - 8) / 6} 0`; $("#v12sYuz").setAttribute("d", d); };
      function don(m, ani) {            // tepsiye
        const i = M.indexOf(m), a = poz[m.id].slice(), b = TEPSI(i); yer[m.id] = "tepsi";
        if (ani) { poz[m.id] = b; ciz(); return; }
        oynat(svg, 260, (p) => { poz[m.id] = [a[0] + (b[0] - a[0]) * p, a[1] + (b[1] - a[1]) * p]; ciz(); });
      }
      function teraziye(m) {
        const eski = kefede(); if (eski && eski !== m) don(eski);
        yer[m.id] = "terazi"; sec = null; mesgul = true; $("#v12sTarti").setAttribute("opacity", 0); Ses.tik(420, 0.06, 0.08);
        mesaj(`Refik Usta öbür kefeye ağırlıkları koyuyor: elli, yirmi, yirmi, beş, bir, bir de yarım…`);
        oynat(svg, 1500, (p) => { aci = 13 * Math.cos(p * 13) * Math.pow(1 - p, 1.6) * -1; kol(); ciz(); }, () => {
          aci = 0; mesgul = false; kol(); $("#v12sTarti").setAttribute("opacity", 1); s.g[m.id] = true; kaydet(); Ses.tik(1300, 0.1, 0.07); tablo(); ciz();
          mesaj(`<b>${adi(m)}:</b> ${tr(k.gram)} gram. ${s.v[m.id] === undefined ? "Şimdi onu dolu kaba götür." : ""}`);
        });
      }
      function kaba(m) {
        if (!s.g[m.id]) { mesaj("Refik Usta: “Önce tart kızım. Islanınca terazi şaşar.”"); don(m); sec = m; return; }
        if (yer[m.id] === "terazi") $("#v12sTarti").setAttribute("opacity", 0);
        yer[m.id] = "kap"; sec = null; mesgul = true; halka = 3; tup = 0; if (!kefede()) { aci = 0; }
        kol(); mesaj("İpin ucunda, usulca…"); Ses.tik(300, 0.12, 0.07);
        oynat(svg, 900, (p) => { poz[m.id] = [DIP[0], KAP.y - 30 + (DIP[1] - KAP.y + 30) * p]; dalga(7 * Math.sin(p * Math.PI)); ciz(); }, () => {
          const ak = $("#v12sAkan"), x = TUP.x + TUP.w / 2; ak.setAttribute("opacity", 0.9);
          oynat(svg, 1700, (p) => { tup = m.ml * (1 - Math.pow(1 - p, 2)); ak.setAttribute("d", `M${KAP.x + KAP.w} ${KAP.y + 9}L${TUP.x + 14} ${KAP.y + 8}Q${x} ${KAP.y + 10} ${x} ${KAP.y + 34}V${tupY(tup)}`); ak.setAttribute("stroke-width", 7 * (1 - p * 0.75)); if (Math.random() < 0.08) Ses.tik(700 + Math.random() * 500, 0.03, 0.03); ciz(); }, () => {
            ak.setAttribute("opacity", 0); dalga(0); mesgul = false; tup = m.ml; ciz();
            mesaj("Taşan su tüpe doldu. Kırmızı halkayı suyun üst çizgisine getir; parmağınla sürükle ya da okları kullan. Olunca kâğıda yaz.");
          });
        });
      }
      function birak(m, h) { if (h === "terazi") teraziye(m); else if (h === "kap") kaba(m); else { don(m); } }
      const hedef = ([x, y]) => y > 150 && x < 380 ? "terazi" : y > 150 && x > 380 && x < 600 ? "kap" : "";
      function halkaya(y) { halka = sinir(Math.round((TUP.y0 - y) / TUP.mL * 10) / 10, 0, 10); ciz(); }

      let bas = null;
      svg.addEventListener("pointerdown", (e) => {
        if (mesgul || s.ok) return; e.preventDefault(); const p = nokta(svg, e);
        if (p[0] > TUP.x - 44) { if (p[1] > 150 && suda()) { halkaTut = true; try { svg.setPointerCapture(e.pointerId); } catch (h) {} halkaya(p[1]); } if (p[1] > 150) return; }
        const m = M.find((z) => yer[z.id] !== "kap" && Math.hypot(p[0] - poz[z.id][0], p[1] - poz[z.id][1]) < 50);
        if (m) {
          if (suda()) { mesaj(`Kapta ${adi(suda())} var. Önce tüpteki suyu oku, kâğıda yaz.`); return; }
          tut = m; bas = { p, o: poz[m.id].slice(), git: false }; try { svg.setPointerCapture(e.pointerId); } catch (h) {} return;
        }
        if (sec) { const h = hedef(p); if (h) birak(sec, h); }
      });
      svg.addEventListener("pointermove", (e) => {
        if (halkaTut) { halkaya(nokta(svg, e)[1]); return; } if (!tut) return;
        const p = nokta(svg, e); if (!bas.git && Math.hypot(p[0] - bas.p[0], p[1] - bas.p[1]) < 9) return;
        if (!bas.git) { bas.git = true; sec = tut; if (yer[tut.id] === "terazi") { yer[tut.id] = "elde"; $("#v12sTarti").setAttribute("opacity", 0); kol(); } }
        poz[tut.id] = [sinir(p[0], 30, 730), sinir(p[1], 30, 470)]; ciz();
      });
      const kalk = (e) => {
        if (halkaTut) { halkaTut = false; return; } if (!tut) return; const m = tut, git = bas.git; tut = null;
        if (!git) { sec = sec === m ? null : m; Ses.tik(800, 0.04, 0.05); ciz(); if (sec) mesaj(`${adi(m)} elinde. Götüreceğin yere dokun ya da parmağınla sürükle.`); return; }
        sec = null; e.type === "pointercancel" ? don(m) : birak(m, hedef(poz[m.id]));
      };
      svg.addEventListener("pointerup", kalk); svg.addEventListener("pointercancel", kalk);
      [["#v12sAsagi", -0.1], ["#v12sYukari", 0.1]].forEach(([q, d]) => $(q).addEventListener("click", () => { halka = sinir(Math.round((halka + d) * 10) / 10, 0, 10); Ses.tik(900, 0.02, 0.03); ciz(); }));
      $("#v12sYaz").addEventListener("click", () => {
        const m = suda(); if (!m || mesgul) return; const f = halka - m.ml;
        if (Math.abs(f) > 0.15) { Ses.hata(); mesaj(`Halka su çizgisinin ${f > 0 ? "üstünde" : "altında"} kalmış. Gözünü tüpe yaklaştır, bir daha bak.`); return; }
        s.v[m.id] = m.ml; kaydet(); Ses.kagit(); tablo(); tup = 0; don(m); const kalan = M.filter((z) => s.v[z.id] === undefined);
        if (kalan.length) { mesaj(`Yazdın: <b>${adi(m)}, ${tr(m.ml)} mL.</b> Refik Usta tüpü boşaltıp kabı yine ağzına kadar dolduruyor. ${kalan.length} madalyon kaldı.`, "iyi"); ciz(); return; }
        s.ok = true; kaydet(); Ses.basari(); kok.classList.add("cozuldu"); ciz(); mesaj("Beşi de ölçüldü. Şimdi kâğıdındaki iki sütunu oku.", "iyi"); bildir("💧 Beş madalyon ölçüldü!");
        if (k.not && !$("#mNot")) kok.insertAdjacentHTML("afterend", `<div class="m-not" id="mNot">${esc(k.not)}</div>`);
      });
      dalga(0); kol(); tablo(); ciz();
      mesaj(s.ok ? "Beşi de ölçüldü. Kâğıdındaki iki sütunu oku." : Object.keys(s.v).length ? "Kaldığın yerden devam: Ölçülmemiş bir madalyon al." : "Tepsiden bir madalyon al, teraziye götür.");
    }
  };

  /* ================================================================
     TEKNENİN SU ÇİZGİSİ
     ================================================================ */
  const CM0 = 56, CM1 = 71, PX = 24, FY = (cm) => 372 - (cm - CM0) * PX;       // fotoğrafta gövde cetveli
  function cetvelCm(x, y) { let h = ""; for (let c = CM0; c <= CM1; c++) { const tam = c % 2 === 0; h += `<path d="M${x} ${y(c)}h${tam ? 30 : 17}" stroke="#fff" stroke-width="${tam ? 3 : 2}"/>${tam ? `<text x="${x + 37}" y="${y(c) + 6}" class="v12c-no">${c}</text>` : ""}`; } return h; }
  function dalgaYolu(x0, x1, y, g) { let d = `M${x0} ${y}`; for (let x = x0, i = 0; x < x1; x += 26, i++) d += `q13 ${i % 2 ? g : -g} 26 0`; return d; }
  function fotoSVG(f, i) {
    const y = FY(f.cm), sabah = i === 1;
    return `<svg data-v12f="${f.id}" viewBox="0 0 480 400" aria-label="${f.ad} fotoğrafı"><defs>
      <linearGradient id="v12gok${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sabah ? "#8fa6b4" : "#d79a62"}"/><stop offset="1" stop-color="${sabah ? "#c9d3d4" : "#f0cf9b"}"/></linearGradient>
      <linearGradient id="v12dnz${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sabah ? "#4d7f8b" : "#2f6d78"}" stop-opacity=".93"/><stop offset="1" stop-color="#0f3440"/></linearGradient></defs>
      <rect width="480" height="400" fill="url(#v12gok${i})"/><path d="M0 74q90 -40 190 -12t290 -20v358H0Z" fill="${sabah ? "#768d92" : "#a07b5b"}" opacity=".55"/>
      <path d="M96 0H480V400H214Q120 250 96 0Z" fill="#2c6fa3"/><path d="M96 0H480V26H100Z" fill="#f4efe2"/><path d="M137 170Q162 296 214 400H480V170Z" fill="#a8392f"/><path d="M137 170H480" stroke="#f4efe2" stroke-width="5"/>
      ${[60, 104, 146].map((z) => `<path d="M${100 + z * 0.16} ${z}H480" stroke="#235a86" stroke-width="2"/>`).join("")}
      <rect x="288" y="10" width="92" height="386" fill="rgba(20,20,30,.22)"/>${cetvelCm(296, FY)}
      <path d="${dalgaYolu(-10, 500, y, 2)}V400H-10Z" fill="url(#v12dnz${i})"/><path d="${dalgaYolu(-10, 500, y, 2)}" fill="none" stroke="#eafaff" stroke-width="3"/>
      <g class="v12c-tut" id="v12cT_${f.id}"><rect x="0" y="-27" width="480" height="54" fill="transparent"/><path d="M8 0H424" stroke="#ffd84a" stroke-width="3" stroke-dasharray="10 6"/><rect x="396" y="-21" width="80" height="42" rx="12" fill="#ffd84a" stroke="#3a2a05" stroke-width="2"/><text x="436" y="7" text-anchor="middle" class="v12c-et"></text></g></svg>`;
  }

  EK.v12_cizgi = {
    ad: "Teknenin su çizgisi",
    notGizle(id, k, api) { return !api.durum(id).ok; },
    html(id, k, api) {
      const s = api.durum(id), esc = api.esc; s.f = s.f || {}; s.blok = s.blok || 0;
      return `<div class="v12c ${s.ok ? "cozuldu" : ""}" id="v12c_${id}"><p class="m-alt v12-ust">${esc(k.ust)}</p><div id="v12cGovde"></div></div>`;
    },
    kur(id, k, api) {
      const { $, $$, esc, Ses, kaydet, bildir } = api, s = api.durum(id), kok = $("#v12c_" + id), g = $("#v12cGovde"), F = k.fotolar;
      const mesaj = (t, c) => { const e = $("#v12cMesaj"); e.className = "v12-mesaj " + (c || ""); e.innerHTML = t; };

      /* ---- 1. adım: iki fotoğrafta çizgiyi oku ---- */
      function adim1() {
        g.innerHTML = `<div class="v12c-fotolar">${F.map((f, i) => `<figure><figcaption><b>${esc(f.ad)}</b><button type="button" class="dugme kucuk altin" data-v12y="${f.id}">✏️ Yaz</button></figcaption>${fotoSVG(f, i)}</figure>`).join("")}</div><div class="v12-mesaj" id="v12cMesaj" aria-live="polite"></div>`;
        const v = {}; F.forEach((f) => { v[f.id] = s.f[f.id] || 58.5; });
        const koy = (f) => { const e = $("#v12cT_" + f.id); e.setAttribute("transform", `translate(0 ${FY(v[f.id])})`); $("text", e).textContent = Number.isInteger(v[f.id]) ? v[f.id] : tr(v[f.id]); e.classList.toggle("tamam", !!s.f[f.id]); const b = $(`[data-v12y="${f.id}"]`); b.textContent = s.f[f.id] ? `✔ ${s.f[f.id]}` : "✏️ Yaz"; b.disabled = !!s.f[f.id]; };
        F.forEach((f) => {
          const svg = $(`[data-v12f="${f.id}"]`); let tut = false; koy(f);
          const git = (e) => { v[f.id] = sinir(Math.round((CM0 + (372 - nokta(svg, e)[1]) / PX) * 2) / 2, CM0, CM1 - 0.5); koy(f); };
          svg.addEventListener("pointerdown", (e) => { if (s.f[f.id]) return; e.preventDefault(); tut = true; try { svg.setPointerCapture(e.pointerId); } catch (h) {} git(e); });
          svg.addEventListener("pointermove", (e) => { if (tut) git(e); });
          ["pointerup", "pointercancel"].forEach((o) => svg.addEventListener(o, () => { tut = false; }));
          $(`[data-v12y="${f.id}"]`).addEventListener("click", () => {
            const d = v[f.id] - f.cm; if (Math.abs(d) > 0.25) { Ses.hata(); mesaj(`${esc(f.ad)}: Sarı çizgi suyun ${d > 0 ? "üstünde" : "altında"} kalmış. Suyun gövdeye değdiği yere getir.`); return; }
            s.f[f.id] = f.cm; kaydet(); Ses.kagit(); koy(f);
            if (F.every((z) => s.f[z.id])) { mesaj("İkisini de okudun. Aynı tekne, aynı iskele. Model tekneye geçiyoruz…", "iyi"); setTimeout(() => { if (document.body.contains(kok)) { Ses.tik(900, 0.06, 0.06); adim2(); } }, sakin() ? 200 : 1500); }
            else mesaj("Yazdın. Şimdi öteki fotoğraf.", "iyi");
          });
        });
        mesaj("Sarı çizgiyi parmağınla suyun gövdeye değdiği yere getir, sayıyı oku, “Yaz”a dokun.");
      }

      /* ---- 2. adım: modele yük koy ---- */
      const cmSimdi = () => F[0].cm + s.blok * k.cmBlok, MY = (cm) => 318 - (cm - 60) * 32;
      function adim2() {
        const fark = 0; let kareCm = cmSimdi(), oynuyor = 0;
        g.innerHTML = `<div class="v12c-model"><svg id="v12cSvg" viewBox="0 0 740 400" aria-label="Havuzdaki model tekne"><defs><linearGradient id="v12hav" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#58b3c6" stop-opacity=".9"/><stop offset="1" stop-color="#1c5c70" stop-opacity=".95"/></linearGradient></defs>
            <rect width="740" height="400" rx="12" fill="#1d3a42"/>
            <g id="v12cTekne"></g>
            <path d="M20 208h440v132H20Z" fill="url(#v12hav)" opacity=".82"/><path d="${dalgaYolu(20, 455, 208, 1.6)}" fill="none" stroke="#eafaff" stroke-width="2.5"/><path d="M14 190V340q0 8 8 8H458q8 0 8 -8V208l16 6" fill="none" stroke="#d9f1f5" stroke-width="5" stroke-linejoin="round"/>
            <g id="v12cKova"></g>
            <g><rect x="546" y="14" width="180" height="372" rx="16" fill="#a8392f" stroke="#f1c66a" stroke-width="5"/><text x="636" y="42" text-anchor="middle" class="v12c-bas">🔍 Gövdedeki cetvel</text>
              <svg x="549" y="50" width="174" height="333" viewBox="549 50 174 333">${(() => { let h = ""; for (let c = 58; c <= 67; c++) h += `<path d="M560 ${MY(c)}h34M560 ${MY(c + 0.5)}h17" stroke="#fff" stroke-width="2.6"/><text x="601" y="${MY(c) + 6}" class="v12c-no">${c}</text>`; return h; })()}<g id="v12cMercek"></g></svg></g></svg>
          <div class="v12c-yan"><div class="v12-kagit v12c-ozet">${F.map((f) => `<div><span>${esc(f.ad)}</span><b>${f.cm}</b></div>`).join("")}</div>
            <div class="v12c-say"><button type="button" class="v12-yon" id="v12cAz" aria-label="Bir blok indir">−</button><output id="v12cSayi"></output><button type="button" class="v12-yon" id="v12cCok" aria-label="Bir blok koy">+</button></div>
            <button type="button" class="dugme altin" id="v12cBak">Cumayla karşılaştır</button><div class="v12-mesaj" id="v12cMesaj" aria-live="polite"></div></div></div>`;
        const svg = $("#v12cSvg");
        const blok = (x, y, n, c = "") => `<g data-v12b="${n}" class="v12c-blok ${c}" transform="translate(${x} ${y})"><rect width="50" height="30" rx="5" fill="#caa15a" stroke="#4f3510" stroke-width="2.5"/><path d="M4 9H46M4 21H46" stroke="#8a6527" stroke-width="1.6"/><rect x="7" y="7" width="36" height="16" rx="3" fill="#fbf4e4"/><text x="25" y="19.5" text-anchor="middle">100 kg</text></g>`;
        const yer = (i) => i < 5 ? [128 + i * 52, 0] : [154 + (i - 5) * 52, -31];
        function ciz() {
          const bat = (kareCm - F[0].cm) * 5, y = 150 + bat;     // modelde abartılı batma; asıl ölçü mercekte
          $("#v12cTekne").innerHTML = `<g transform="translate(0 ${y})"><path d="M392 22V-52h-6M330 22" stroke="#6b4526" stroke-width="5" fill="none"/><path d="M50 12H436Q420 84 366 108H112Q70 84 50 12Z" fill="#2c6fa3" stroke="#0e2b3d" stroke-width="3"/><path d="M76 62H412Q396 94 366 108H112Q90 94 76 62Z" fill="#a8392f"/><path d="M50 12H436" stroke="#f4efe2" stroke-width="8"/><path d="M60 10V-50H118V10Z" fill="#f4efe2" stroke="#0e2b3d" stroke-width="3"/><rect x="72" y="-40" width="34" height="22" rx="4" fill="#86b9c6"/>${Array.from({ length: s.blok }, (_, i) => blok(yer(i)[0], yer(i)[1] - 24, i, "ustte")).join("")}</g>`;
          const kalan = k.enCok - s.blok; $("#v12cKova").innerHTML = `<text x="28" y="30" class="v12c-et2">Yük blokları (dokun ya da sürükle)</text>${Array.from({ length: kalan }, (_, i) => blok(28 + i * 56, 40, "y" + i)).join("")}
            <text x="28" y="392" class="v12c-et2">Yana itilen su · 1 kova 100 litre</text>${Array.from({ length: s.blok }, (_, i) => `<g transform="translate(${258 + i * 31} 366)"><path d="M0 0H25L21 28H4Z" fill="#c9d3d4" stroke="#33434c" stroke-width="2"/><path d="M2 5H23L20 26H5Z" fill="#54b9d2"/></g>`).join("")}`;
          const yy = MY(kareCm); $("#v12cMercek").innerHTML = `<path d="${dalgaYolu(545, 735, yy, 1.6)}V390H545Z" fill="#2a7c93" opacity=".72"/><path d="${dalgaYolu(545, 735, yy, 1.6)}" fill="none" stroke="#eafaff" stroke-width="3"/>${F.map((f, i) => `<path d="M632 ${MY(f.cm)}H724" stroke="${i ? "#ffd84a" : "#fff"}" stroke-width="3" stroke-dasharray="7 5"/><text x="722" y="${MY(f.cm) - 6}" text-anchor="end" class="v12c-et3" fill="${i ? "#ffd84a" : "#fff"}">${esc(f.ad.split(" ")[0])}</text>`).join("")}`;
          $("#v12cSayi").textContent = s.blok ? `${s.blok} blok` : "yük yok"; $("#v12cAz").disabled = s.ok || !s.blok; $("#v12cCok").disabled = s.ok || s.blok >= k.enCok; $("#v12cBak").disabled = !!s.ok;
        }
        function degis(d) {
          if (s.ok) return; const n = sinir(s.blok + d, 0, k.enCok); if (n === s.blok) return; s.blok = n; kaydet(); Ses.tik(d > 0 ? 260 : 520, 0.08, 0.08);
          const a = kareCm, b = cmSimdi(), ben = ++oynuyor; mesaj(d > 0 ? "Tekne biraz battı, kenardan su taştı." : "Tekne biraz kalktı.");
          oynat(svg, 420, (p) => { if (ben !== oynuyor) return; kareCm = a + (b - a) * p + 0.12 * Math.sin(p * 9) * (1 - p); ciz(); }, () => { if (ben === oynuyor) { kareCm = b; ciz(); } });
        }
        $("#v12cAz").addEventListener("click", () => degis(-1)); $("#v12cCok").addEventListener("click", () => degis(1));
        let el = null;
        svg.addEventListener("pointerdown", (e) => { const b = e.target.closest("[data-v12b]"); if (!b || s.ok) return; e.preventDefault(); el = { ust: b.classList.contains("ustte"), p: nokta(svg, e), son: nokta(svg, e), dug: null }; try { svg.setPointerCapture(e.pointerId); } catch (h) {} });
        svg.addEventListener("pointermove", (e) => { if (!el) return; el.son = nokta(svg, e); if (Math.hypot(el.son[0] - el.p[0], el.son[1] - el.p[1]) < 9 && !el.dug) return; if (!el.dug) { svg.insertAdjacentHTML("beforeend", `<g id="v12cElde">${blok(-25, -15, "e")}</g>`); el.dug = $("#v12cElde"); } el.dug.setAttribute("transform", `translate(${el.son[0]} ${el.son[1]})`); });
        const kalk = () => { if (!el) return; const t = el; el = null; if (t.dug) t.dug.remove(); const tekne = t.son[0] > 40 && t.son[0] < 470 && t.son[1] > 84 && t.son[1] < 345; if (t.ust ? (!t.dug || !tekne) : (!t.dug || tekne)) degis(t.ust ? -1 : 1); };
        svg.addEventListener("pointerup", kalk); svg.addEventListener("pointercancel", () => { if (el && el.dug) el.dug.remove(); el = null; });
        $("#v12cBak").addEventListener("click", () => {
          const d = cmSimdi() - F[1].cm;
          if (Math.abs(d) > 0.01) { Ses.hata(); mesaj(`Model: <b>${Number.isInteger(cmSimdi()) ? cmSimdi() : tr(cmSimdi())}</b> · Cuma: <b>${F[1].cm}</b>. ${d < 0 ? "Model daha yukarıda duruyor." : "Model fazla battı."}`); return; }
          s.ok = true; kaydet(); Ses.basari(); kok.classList.add("cozuldu"); ciz(); mesaj(`Tuttu! Model de ${F[1].cm}'te duruyor. Kaç blok koyduğuna, kaç kova su taştığına bak.`, "iyi"); bildir("🚤 Çizgi tuttu!");
          if (k.not && !$("#mNot")) kok.insertAdjacentHTML("afterend", `<div class="m-not" id="mNot">${esc(k.not)}</div>`);
        });
        ciz(); mesaj(s.ok ? "Model cuma çizgisinde. Bloklara ve kovalara bak." : "Model perşembe akşamki gibi duruyor. Bloklardan koy; çizgi cumaya gelince karşılaştır.", s.ok ? "iyi" : "");
      }
      F.every((f) => s.f[f.id]) ? adim2() : adim1();
    }
  };
})();
