/* Vaka 9 eklenti bulmacaları — window.DELIL_TURLERI
   "v9_kirk": kırk gözlü dolap ve terazi. Gözleri açınca bütün mal sol kefede kurulur; sağ kefeye defterdeki kalemler (borç düşülerek) konur, boşluk denkle doldurulur.
   "v9_fisler": takvim oku. 1 Receb'den bir sonraki 1 Receb'e çevirir, iğne batırır; dört pusuladan tarihi tutmayanı, sonra listedeki olamayacak adı bulur.
   "v9_plan": eski kervan yolları planı (bulmaca değil, bakılan delil). */
(function () {
  const EK = window.DELIL_TURLERI = window.DELIL_TURLERI || {};
  const L = (n) => n.toLocaleString("tr-TR");
  const notEkle = (api, kok, k) => { if (k.not && !api.$("#mNot")) kok.insertAdjacentHTML("afterend", `<div class="m-not" id="mNot">${api.esc(k.not)}</div>`); };

  /* ================= KIRK GÖZ ================= */
  EK.v9_kirk = {
    ad: "Terazi",
    notGizle(id, k, api) { return !api.durum(id).ok; },
    html(id) {
      return `<div class="v9k" id="v9k_${id}"><p class="m-alt" id="v9kUst"></p>
        <div class="v9k-iki"><div id="v9kSol"></div><div class="v9k-terazi" id="v9kTerazi"></div></div>
        <div class="v9-mesaj" id="v9kMesaj" aria-live="polite"></div></div>`;
    },
    kur(id, k, api) {
      const { $, $$, esc, Ses, kaydet, bildir } = api, s = api.durum(id), kok = $("#v9k_" + id);
      if (!s.goz) s.goz = [k.goz - 1];      // açılan gözler; sonuncusu Nâfiz Bey'in boşalttığı göz
      if (!s.yon) s.yon = {};               // kalem → 1 / -1
      if (s.adim === undefined) s.adim = 0; // 0 gözler, 1 kalemler, 2 denkler, 3 bitti
      if (!s.denk) s.denk = 0;
      const sol = () => s.goz.length * k.birim;
      const sagKalem = () => k.kalemler.reduce((t, x) => t + (s.yon[x.id] || 0) * x.deger, 0);
      const sag = () => sagKalem() + s.denk * k.denk;
      let aci = null;
      const mesaj = (m, iyi) => { const e = $("#v9kMesaj"); e.textContent = m || ""; e.className = "v9-mesaj" + (iyi ? " iyi" : ""); };

      /* --- terazi --- */
      const KOL = 158, ORTA = { x: 250, y: 58 }, IP = 176;
      function pullar() {                    // 5 sütun × 8 sıra; 9 milyon = 126 px
        return s.goz.map((_, i) => `<rect x="${-65 + (i % 5) * 26}" y="${-15.75 * (Math.floor(i / 5) + 1)}" width="25" height="14.75" rx="3" fill="${i % 2 ? "#e3b757" : "#d3a03c"}" stroke="#8a6320" stroke-width=".8"/>`).join("");
      }
      function hucreler() {                  // her hücre 100.000; 10 sütun, sıra başına 1 milyon
        let h = []; const eksi = [];
        ["alacak", "altin", "kumas", "borc"].forEach((a) => { const x = k.kalemler.find((z) => z.id === a), n = x.deger / k.denk; if (s.yon[a] === 1) for (let i = 0; i < n; i++) h.push(x.renk); if (s.yon[a] === -1) eksi.push(n); });
        h = h.slice(eksi.reduce((a, b) => a + b, 0));
        for (let i = 0; i < s.denk; i++) h.push("yeni");
        return h.map((c, i) => `<rect x="${-65 + (i % 10) * 13}" y="${-14 * (Math.floor(i / 10) + 1)}" width="12.2" height="13.2" rx="2" fill="${c === "yeni" ? "#8fe3dc" : c}" stroke="${c === "yeni" ? "#0d5f5c" : "rgba(0,0,0,.35)"}" stroke-width=".8"/>`).join("");
      }
      function terazi() {
        const fark = sol() - sag(), hedef = fark === 0 ? 0 : -Math.sign(fark) * Math.min(14, 2.2 + Math.abs(fark) / 9e6 * 22);
        if (aci === null) aci = hedef;
        const eski = aci; aci = hedef;
        const eksiler = k.kalemler.filter((x) => s.yon[x.id] === -1);
        $("#v9kTerazi").innerHTML = `<svg viewBox="0 0 500 318" role="img" aria-label="İki kefeli terazi">
          <path d="M250 60 L250 286" stroke="#8a6320" stroke-width="12" stroke-linecap="round"/><path d="M188 300 Q250 268 312 300 Z" fill="#a67a2c" stroke="#6d4e18" stroke-width="2"/>
          <g id="v9Kol"><path d="M${ORTA.x - KOL} ${ORTA.y} Q${ORTA.x} ${ORTA.y - 22} ${ORTA.x + KOL} ${ORTA.y}" fill="none" stroke="#c9973a" stroke-width="10" stroke-linecap="round"/></g>
          <circle cx="250" cy="52" r="11" fill="#f1c66a" stroke="#8a6320" stroke-width="2"/>
          ${["sol", "sag"].map((t) => `<g id="v9K${t}"><path d="M0 0 L-74 ${IP} M0 0 L74 ${IP}" stroke="#b9a071" stroke-width="1.6" fill="none"/><circle r="6" fill="#f1c66a"/>
            <g transform="translate(0 ${IP})">${t === "sol" ? pullar() : hucreler()}<path d="M-82 0 L82 0 Q70 20 0 20 Q-70 20 -82 0Z" fill="#c9973a" stroke="#6d4e18" stroke-width="2"/>
            ${t === "sag" && eksiler.length ? `<g transform="translate(0 26)"><rect x="-78" y="0" width="156" height="20" rx="10" fill="#b8433a"/><text y="14.5" text-anchor="middle" font-size="12.5" font-weight="800" fill="#fff">− ${L(eksiler.reduce((a, x) => a + x.deger, 0))} düşüldü</text></g>` : ""}</g></g>`).join("")}
        </svg><div class="v9k-toplam"><div><small>Nâfiz Bey'in gözleri</small><b>${L(sol())}</b></div><div class="${fark === 0 && s.adim ? "esit" : ""}"><small>Vedat Bey'in defteri${s.denk ? " + denkler" : ""}</small><b>${L(sag())}</b></div></div>`;
        const yaz = (d) => {
          const r = d * Math.PI / 180, dx = Math.cos(r) * KOL, dy = Math.sin(r) * KOL;
          $("#v9Kol").setAttribute("transform", `rotate(${d} ${ORTA.x} ${ORTA.y})`);
          $("#v9Ksol").setAttribute("transform", `translate(${ORTA.x - dx} ${ORTA.y - dy})`); $("#v9Ksag").setAttribute("transform", `translate(${ORTA.x + dx} ${ORTA.y + dy})`);
        };
        yaz(eski); const t0 = performance.now(), benim = aci;
        (function an(t) { if (!$("#v9Kol") || benim !== aci) return; const p = Math.min(1, Math.max(0, (t - t0) / 420)), e = 1 - Math.pow(1 - p, 3); yaz(eski + (hedef - eski) * e); if (p < 1) requestAnimationFrame(an); })(t0);
      }

      /* --- 1. gözler --- */
      function gozler() {
        $("#v9kSol").innerHTML = `<div class="v9k-dolap" id="v9kDolap">${Array.from({ length: k.goz }, (_, i) => `<button type="button" class="v9k-goz ${s.goz.includes(i) ? "acik" : ""} ${i === k.goz - 1 ? "ilk" : ""}" data-goz="${i}" aria-label="${i + 1}. göz">${i === k.goz - 1 ? "225.000" : ""}</button>`).join("")}</div>
          <div class="v9k-alt"><span id="v9kSay"></span><button type="button" class="dugme kucuk altin" id="v9kGoz">Bütün mal bu kadar</button></div>`;
        const d = $("#v9kDolap"); let basili = false;
        const ac = (e) => {
          const el = document.elementFromPoint(e.clientX, e.clientY), g = el && el.closest && el.closest("[data-goz]"); if (!g || !d.contains(g)) return;
          const i = +g.dataset.goz; if (s.goz.includes(i)) return;
          s.goz.push(i); g.classList.add("acik"); Ses.tik(480 + s.goz.length * 14, .05, .06); mesaj(""); say(); terazi(); kaydet(true);
        };
        d.addEventListener("pointerdown", (e) => { basili = true; try { d.releasePointerCapture(e.pointerId); } catch (x) {} ac(e); });
        d.addEventListener("pointermove", (e) => { if (basili) ac(e); });
        ["pointerup", "pointercancel", "pointerleave"].forEach((t) => d.addEventListener(t, () => { if (basili) kaydet(); basili = false; }));
        d.addEventListener("click", (e) => { const g = e.target.closest("[data-goz]"); if (g && !s.goz.includes(+g.dataset.goz)) { const r = g.getBoundingClientRect(); ac({ clientX: r.left + r.width / 2, clientY: r.top + r.height / 2 }); kaydet(); } });
        const say = () => { $("#v9kSay").textContent = `${s.goz.length} göz açık`; }; say();
        $("#v9kGoz").addEventListener("click", () => {
          if (s.goz.length < k.goz) { mesaj("Dolapta kapalı göz kaldı. Nâfiz Bey malını kaç göze bölmüş?"); Ses.hata(); return; }
          s.adim = 1; Ses.basari(); kaydet(); mesaj(""); ciz();
        });
      }

      /* --- 2. kalemler --- */
      function kalemler() {
        $("#v9kSol").innerHTML = `<div class="v9k-kalemler">${k.kalemler.map((x) => `<div class="v9k-kalem" style="--r:${x.renk}"><span><b>${esc(x.ad)}</b>${L(x.deger)} lira</span>
          <button type="button" class="${s.yon[x.id] === 1 ? "secili" : ""}" data-kalem="${x.id}" data-yon="1">＋ ekle</button><button type="button" class="eksi ${s.yon[x.id] === -1 ? "secili" : ""}" data-kalem="${x.id}" data-yon="-1">− düş</button></div>`).join("")}</div>
          <div class="v9k-alt"><span>Küçük defter ne diyordu?</span><button type="button" class="dugme kucuk altin" id="v9kKalem" ${k.kalemler.some((x) => !s.yon[x.id]) ? "disabled" : ""}>Dört kalem tamam</button></div>`;
        $$("[data-kalem]", kok).forEach((b) => b.addEventListener("click", () => { s.yon[b.dataset.kalem] = +b.dataset.yon; mesaj(""); Ses.damga(); kaydet(); kalemler(); terazi(); }));
        $("#v9kKalem").addEventListener("click", () => {
          if (k.kalemler.some((x) => s.yon[x.id] !== x.yon)) { mesaj("Bu, Nâfiz Bey'in usulüne uymuyor. Küçük defterin üçüncü satırını hatırla: Neleri toplamış, neyi düşmüş?"); Ses.hata(); return; }
          s.adim = 2; Ses.tik(900, .1, .08); kaydet(); mesaj(""); ciz();
        });
      }

      /* --- 3. denkler --- */
      function denkler() {
        $("#v9kSol").innerHTML = `<div class="v9k-denk"><div class="v9k-raf">${Array.from({ length: s.denk }, () => "<i></i>").join("")}</div><div class="v9k-denksay"><b>${s.denk}</b> denk</div>
          <div class="v9k-dugme"><button type="button" class="dugme" data-denk="-1">− 1</button><button type="button" class="dugme" data-denk="1">＋ 1</button><button type="button" class="dugme" data-denk="5">＋ 5</button></div></div>`;
        $$("[data-denk]", kok).forEach((b) => b.addEventListener("click", () => {
          const n = Math.max(0, Math.min(50, s.denk + +b.dataset.denk)); if (n === s.denk) return;
          s.denk = n; Ses.damga();
          if (sol() === sag()) { s.adim = 3; s.ok = true; Ses.basari(); bildir("⚖️ Terazi düzeldi!"); mesaj(""); }
          else mesaj(sag() > sol() ? "Bu sefer sağ kefe ağır bastı. Biraz fazla koydun." : "");
          kaydet(); ciz();
        }));
      }
      function bitti() {
        $("#v9kSol").innerHTML = `<div class="v9k-denk son"><div class="v9k-raf">${Array.from({ length: s.denk }, () => "<i></i>").join("")}</div><div class="v9k-denksay"><b>${s.denk}</b> denk eksikmiş</div></div>`;
        kok.classList.add("cozuldu"); notEkle(api, kok, k);
      }
      function ciz() {
        $("#v9kUst").textContent = [k.ust, k.ust2, k.ust3, "Terazi düz duruyor. Üstteki açık renkli kareler, defterde olmayan ipek."][s.adim];
        [gozler, kalemler, denkler, bitti][s.adim](); terazi();
      }
      ciz();
    }
  };

  /* ================= TAKVİM OKU VE PUSULALAR ================= */
  const AY = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"], GUN = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  const BAS = [Date.UTC(2025, 11, 21), Date.UTC(2026, 11, 10), Date.UTC(2027, 10, 29)], YIL = 354, YENI = 86400000;
  const tarih = (ms) => { const d = new Date(ms); return { g: d.getUTCDate(), a: d.getUTCMonth(), y: d.getUTCFullYear(), n: Math.round((ms - Date.UTC(d.getUTCFullYear(), 0, 1)) / YENI) }; };
  const nokta = (n, r) => { const t = n / 365 * 2 * Math.PI; return [200 + Math.sin(t) * r, 200 - Math.cos(t) * r]; };
  function ayResmi(f, r) {                    // f: 0 yeni ay, 0.5 dolunay (kuzey yarım küre)
    const c = Math.cos(f * 2 * Math.PI), rx = Math.abs(c) * r, buyuyen = f < .5;
    return `<circle r="${r}" fill="#26333b"/><path d="M0 ${-r} A${r} ${r} 0 0 ${buyuyen ? 1 : 0} 0 ${r} A${rx} ${r} 0 0 ${(c > 0) === buyuyen ? 0 : 1} 0 ${-r}Z" fill="#fdf3d0"/>`;
  }

  EK.v9_fisler = {
    ad: "Takvim ve pusulalar",
    notGizle(id, k, api) { return !api.durum(id).ok; },
    html(id) {
      return `<div class="v9f" id="v9f_${id}"><p class="m-alt" id="v9fUst"></p>
        <div class="v9f-iki"><div class="v9f-takvim"><svg viewBox="0 0 400 400" id="v9fSvg" role="img" aria-label="Yıl takvimi"></svg></div><div id="v9fSag"></div></div>
        <div class="v9-mesaj" id="v9fMesaj" aria-live="polite"></div></div>`;
    },
    kur(id, k, api) {
      const { $, $$, esc, Ses, kaydet, bildir } = api, s = api.durum(id), kok = $("#v9f_" + id);
      if (s.tur === undefined) s.tur = 0;     // 0,1: çevirme · 2: pusula · 3: liste · 4: bitti
      if (!s.gun) s.gun = 0;
      if (!s.bak) s.bak = {};
      const mesaj = (m, iyi) => { const e = $("#v9fMesaj"); e.textContent = m || ""; e.className = "v9-mesaj" + (iyi ? " iyi" : ""); };
      const gun = () => Math.round(s.gun);
      const suan = () => s.tur < 2 ? BAS[s.tur] + gun() * YENI : (s.tur === 2 ? BAS[2] : Date.UTC(2027, 11, 21));

      function takvim() {
        let dil = "", top = 0;
        GUN.forEach((g, i) => {
          const [x1, y1] = nokta(top, 186), [x2, y2] = nokta(top + g, 186), [x3, y3] = nokta(top + g, 142), [x4, y4] = nokta(top, 142), [tx, ty] = nokta(top + g / 2, 164);
          const don = (top + g / 2) / 365 * 360, ters = don > 90 && don < 270;
          dil += `<path d="M${x1} ${y1} A186 186 0 0 1 ${x2} ${y2} L${x3} ${y3} A142 142 0 0 0 ${x4} ${y4}Z" fill="${["#dfe7ea", "#d5dfe4", "#d9e8d3", "#cfe3c8", "#c9dfbd", "#f3e2ac", "#f0d892", "#ecd083", "#eacb9d", "#e2b98a", "#d8a97c", "#cfdbe2"][i]}" stroke="#7d6a4d" stroke-width="1"/>
            <text x="${tx}" y="${ty}" transform="rotate(${ters ? don + 180 : don} ${tx} ${ty})" text-anchor="middle" dominant-baseline="central" font-size="14" font-weight="800" fill="#3a2d1d">${AY[i]}</text>`;
          top += g;
        });
        let cizik = ""; for (let n = 0; n < 365; n += 5) { const [a, b] = nokta(n, 142), [c, d] = nokta(n, 136); cizik += `M${a} ${b}L${c} ${d}`; }
        const igne = BAS.slice(0, Math.min(3, s.tur + 1)).map((ms, i) => { const t = tarih(ms), [x, y] = nokta(t.n, 141), [u, v] = nokta(t.n, 84); return `<g class="v9f-igne"><path d="M${x} ${y}L${u} ${v}" stroke="#b03a2e" stroke-width="2.5"/><circle cx="${x}" cy="${y}" r="6.5" fill="#d9584b" stroke="#fff" stroke-width="1.5"/></g>`; }).join("");
        const t = tarih(suan()), [ox, oy] = nokta(t.n, 128), [ax, ay] = nokta(t.n, 112);
        const cevir = s.tur < 2, f = (gun() % 29.5) / 29.5;
        const hicri = !cevir ? "" : gun() >= YIL ? `Receb'in ${gun() - YIL + 1}. günü` : gun() === 0 ? "1 Receb" : `${k.aylar[Math.min(11, Math.floor(gun() / 29.5))]} ayı`;
        $("#v9fSvg").innerHTML = `<circle cx="200" cy="200" r="196" fill="#5a3d26"/><circle cx="200" cy="200" r="189" fill="#fbf4e4"/>${dil}<path d="${cizik}" stroke="#7d6a4d" stroke-width="1"/>${igne}
          <path d="M200 200L${ox} ${oy}" stroke="#2a2420" stroke-width="5" stroke-linecap="round" opacity=".85"/>
          <circle cx="200" cy="200" r="76" fill="#1b3340" stroke="#d9a441" stroke-width="3"/>
          <text x="200" y="186" text-anchor="middle" font-size="25" font-weight="800" fill="#fff">${t.g} ${AY[t.a]}</text><text x="200" y="208" text-anchor="middle" font-size="17" font-weight="700" fill="#f1c66a">${t.y}</text>
          <text x="200" y="232" text-anchor="middle" font-size="13.5" font-weight="700" fill="#e8dfc9">${cevir ? hicri : ""}</text>
          ${cevir ? `<g transform="translate(${ax} ${ay})"><circle r="21" fill="#d9a441"/><g>${ayResmi(f, 17)}</g></g>` : `<circle cx="${ox}" cy="${oy}" r="9" fill="#d9a441" stroke="#2a2420" stroke-width="2"/>`}`;
      }

      function aylar() {
        const g = gun();
        $("#v9fSag").innerHTML = `<div class="v9f-yil">${s.tur === 0 ? "1. tur: 2025 → 2026" : "2. tur: 2026 → 2027"}</div>
          <div class="v9f-aylar">${k.aylar.map((a, i) => { const p = Math.max(0, Math.min(1, (g - i * 29.5) / 29.5)); return `<div class="v9f-ay ${p >= 1 ? "dolu" : p > 0 ? "suan" : ""}"><i style="width:${p * 100}%"></i><span>${esc(a)}</span></div>`; }).join("")}</div>
          <div class="v9f-say"><b>${g}</b> gün geçti</div>
          <div class="v9f-dugme"><button type="button" class="dugme kucuk" data-gun="-1">‹ bir gün geri</button><button type="button" class="dugme kucuk" data-gun="1">bir gün ileri ›</button><button type="button" class="dugme kucuk altin" id="v9fIgne">📌 1 Receb burada</button></div>`;
        $$("[data-gun]", kok).forEach((b) => b.addEventListener("click", () => { oynat(+b.dataset.gun); kaydet(); }));
        $("#v9fIgne").addEventListener("click", igneBas);
      }
      function oynat(d) {
        const once = Math.floor(gun() / 29.5); s.gun = Math.max(0, Math.min(392, s.gun + d));
        if (Math.floor(gun() / 29.5) !== once) Ses.tik(700 + once * 30, .05, .06);
        mesaj(""); takvim(); aylar();
      }
      function igneBas() {
        const g = gun();
        if (g < YIL - 1) { const kalan = Math.ceil((YIL - g) / 29.5); mesaj(g < 20 ? "Oku tutup takvimin üstünde ileri doğru çevir. Aylar sağda birer birer dolacak." : `Henüz erken. ${kalan === 1 ? "Son ay" : kalan + " ay"} daha dolmadı.`); Ses.hata(); return; }
        if (g > YIL + 1) { mesaj(`Geçtin! On iki ay çoktan doldu, Receb'in ${g - YIL + 1}. gününe gelmişsin. Biraz geri al.`); Ses.hata(); return; }
        s.tur++; s.gun = 0; Ses.damga(); kaydet();
        const t = tarih(BAS[s.tur]);
        ciz(); mesaj(s.tur === 1 ? `İğne battı: ${t.g} ${AY[t.a]} ${t.y}. Geçen yılın iğnesine bak, üst üste gelmedi. Şimdi bir yıl daha çevir.` : "Üç iğne, üç ayrı gün. Aralarında nasıl bir düzen var?", true);
      }

      function pusulaKart(p, i, sinif = "") {
        const [g, a, y] = p.tarih.split(".");
        return `<button type="button" class="v9f-pusula ${p.sahte ? "mor" : ""} ${s.bak[i] ? "tamam" : ""} ${sinif}" data-pusula="${i}"><b>${g}.${a}.${y}</b><span>Zekât günüm</span><em>${esc(p.tutar)} lira</em><small>${esc(p.kimden)}</small></button>`;
      }
      function pusulalar() {
        $("#v9fSag").innerHTML = `<div class="v9f-pusulalar">${k.pusula.map((p, i) => pusulaKart(p, i)).join("")}</div>`;
        $$("[data-pusula]", kok).forEach((b) => b.addEventListener("click", () => {
          const p = k.pusula[+b.dataset.pusula];
          if (!p.sahte) { s.bak[b.dataset.pusula] = true; Ses.tik(900, .08, .07); kaydet(); pusulalar(); mesaj(`${p.tarih}: kendi yılının iğnesine tam oturuyor.`, true); return; }
          s.tur = 3; Ses.damga(); kaydet(); ciz(); mesaj("Ok 21 Aralık 2027'yi gösteriyor, o yılın iğnesi ise 29 Kasım'da. Arada 22 gün var. Kâğıdın arkasını çevir bakalım.", true);
        }));
      }
      function liste(bitti) {
        const i = k.pusula.findIndex((p) => p.sahte);
        $("#v9fSag").innerHTML = `<div class="v9f-arka"><div class="v9f-damga">TARİHİ TUTMUYOR</div><h4>${esc(k.pusula[i].tarih)} pusulasının arkası</h4><div class="v9f-liste">${k.liste.map((x, j) => `<button type="button" data-ad="${j}" ${bitti ? "disabled" : ""} class="${bitti && x.olmaz ? "olmaz" : ""}"><span><b>${esc(x.ad)}</b><small>${esc(x.kim)}</small></span><em>${esc(x.tutar)}</em></button>`).join("")}</div><div class="v9f-toplam">Toplam 155.000 lira</div></div>`;
        if (bitti) return;
        $$("[data-ad]", kok).forEach((b) => b.addEventListener("click", () => {
          const x = k.liste[+b.dataset.ad];
          if (!x.olmaz) { b.classList.remove("titre"); void b.offsetWidth; b.classList.add("titre"); Ses.hata(); mesaj(`Nâfiz Bey'in “Kime, nasıl?” sayfasında ${x.ad} için bir engel yazmıyor. O sayfanın ilk iki satırını, sonra kişilerin kim olduğunu düşün.`); return; }
          s.tur = 4; s.ok = true; Ses.basari(); bildir("🌙 Sahte pusula ortaya çıktı!"); kaydet(); mesaj(""); ciz();
        }));
      }

      /* oku çevirme */
      const svg = $("#v9fSvg"); let son = null;
      const aciAl = (e) => { const r = svg.getBoundingClientRect(); return Math.atan2(e.clientX - r.left - r.width / 2, -(e.clientY - r.top - r.height / 2)) * 180 / Math.PI; };
      svg.addEventListener("pointerdown", (e) => { if (s.tur > 1) return; son = aciAl(e); try { svg.setPointerCapture(e.pointerId); } catch (x) {} e.preventDefault(); });
      svg.addEventListener("pointermove", (e) => { if (son === null || s.tur > 1) return; const a = aciAl(e); let d = a - son; if (d > 180) d -= 360; if (d < -180) d += 360; son = a; oynat(d * 365 / 360); });
      ["pointerup", "pointercancel"].forEach((t) => svg.addEventListener(t, () => { if (son !== null) { son = null; kaydet(); } }));

      function ciz() {
        $("#v9fUst").textContent = s.tur < 2 ? k.ust : s.tur === 2 ? k.ust2 : s.tur === 3 ? k.ust3 : "Tarih tutmuyor, liste de tutmuyor. Bu pusulayı Nâfiz Bey yazmamış.";
        takvim(); svg.classList.toggle("durgun", s.tur > 1);
        s.tur < 2 ? aylar() : s.tur === 2 ? pusulalar() : liste(s.tur === 4);
        if (s.tur === 4) { kok.classList.add("cozuldu"); notEkle(api, kok, k); }
      }
      ciz();
    }
  };

  /* ================= KERVAN YOLLARI PLANI ================= */
  EK.v9_plan = {
    ad: "Eski plan",
    html(id, k, api) {
      const han = (x, y, w, h, ad, ek = "") => `<g><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="#e9d5a8" stroke="#6b4a24" stroke-width="3"/><rect x="${x + w * .24}" y="${y + h * .26}" width="${w * .52}" height="${h * .48}" fill="#f6ecd0" stroke="#6b4a24" stroke-width="1.6"/><text x="${x + w / 2}" y="${y + h / 2}" text-anchor="middle" dominant-baseline="central" font-size="${ad.length > 9 ? 17 : 18}" font-weight="800" fill="#3a2710" stroke="#f6ecd0" stroke-width="5" paint-order="stroke">${ad}</text>${ek}</g>`;
      return `<div class="v9p"><p class="m-alt">${api.esc(k.ust)}</p><svg viewBox="0 0 860 430" role="img" aria-label="Kervan yollarının planı">
        <rect width="860" height="430" rx="8" fill="#f1e0b5"/><rect x="10" y="10" width="840" height="410" fill="none" stroke="#8a6a3c" stroke-width="2"/>
        <path d="M20 392 C180 372 300 410 470 388 S760 376 842 396" fill="none" stroke="#7fa9b5" stroke-width="16" opacity=".75"/><text x="70" y="366" font-size="17" font-style="italic" font-weight="700" fill="#3f6f7d">Dere</text>
        <path d="M560 175 h110 v90 h-110z" fill="#e4cf9c" stroke="#a5824c" stroke-dasharray="3 5"/><text x="615" y="213" text-anchor="middle" font-size="16" font-weight="700" fill="#6b4a24">Hanlar</text><text x="615" y="233" text-anchor="middle" font-size="16" font-weight="700" fill="#6b4a24">Meydanı</text>
        <g fill="none" stroke="#a5372b" stroke-width="5" stroke-dasharray="14 9" stroke-linecap="round"><path d="M230 175 C300 110 380 82 470 82"/><path d="M230 255 C290 330 420 352 706 330"/></g>
        ${han(70, 150, 160, 130, "İpek Hanı")}${han(470, 34, 150, 96, "Dutlu Han")}${han(690, 60, 150, 100, "Çınarlı Han")}${han(400, 212, 140, 96, "Kuyulu Han")}${han(706, 276, 140, 96, "Kuşlu Han")}
        <g transform="translate(40 40)"><path d="M0 0h44" stroke="#a5372b" stroke-width="5" stroke-dasharray="14 9"/><text x="56" y="6" font-size="15" font-weight="700" fill="#5d4120">yer altı kervan yolu</text></g></svg></div>`;
    }
  };
})();
