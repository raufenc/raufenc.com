/* Vaka 14 eklenti araçları — window.DELIL_TURLERI
   "v14_carklar": sandıktaki altı çarktan dördü üç mile takılır, kol parmakla çevrilir. Dişler gerçek ölçüsüyle çizilir, her çark
                  komşusuna diş diş geçer. Önce zincir boştayken denenir: kapı mili bir turu bitirince kolun kaç tur attığı kâğıda yazılır.
                  Zincir takılınca kapının ağırlığı kola biner; az gelen dizilişte kol yerinden oynamaz. Araç kuralı söylemez.
   "v14_susaati": eş bardağa 5–30 dakika su damlatılır, büyük kabın çizgisi okunur, duvar saatinde durduğu an denenir.
   Bütün dizilişlerin taraması: _yapim/araclar14/tara.py ve denetle14.js (bu dosyadaki hesabı kullanır). */
(function () {
  const EK = window.DELIL_TURLERI = window.DELIL_TURLERI || {};
  const tr = (x, n = 1) => { const t = x.toFixed(n); return (n && /\.0+$/.test(t) ? t.replace(/\.0+$/, "") : t).replace(".", ","); };
  const sakin = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const sinir = (x, a, b) => Math.max(a, Math.min(b, x));
  function nokta(svg, e) { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; const q = p.matrixTransform(svg.getScreenCTM().inverse()); return [q.x, q.y]; }
  function oynat(kok, ms, f, son) {
    const t0 = performance.now(), T = sakin() ? 60 : ms;
    (function adim() { if (!document.body.contains(kok)) return; const p = Math.min(1, (performance.now() - t0) / T); f(p); if (p < 1) requestAnimationFrame(adim); else if (son) son(); })();
  }
  const TAU = Math.PI * 2;

  /* ================================================================
     ÇARK HESABI (birim: diş; bir çarkın yarıçapı = diş sayısı / 2)
     ================================================================ */
  const ARA = 50;                                   // kol mili ile kapı mili arası
  function yerlesim(a, b, c, d) {                   // çarkların diş sayıları (yoksa 0) → orta milin yeri, değiyor mu
    const r1 = a && b ? (a + b) / 2 : 0, r2 = c && d ? (c + d) / 2 : 0;
    if (r1 && r2) {
      if (r1 + r2 < ARA) return { x: r1, y: 0, sol: true, sag: false };
      const x = (r1 * r1 - r2 * r2 + ARA * ARA) / (2 * ARA), y = -Math.sqrt(Math.max(0, r1 * r1 - x * x)); return { x, y, sol: true, sag: true };
    }
    if (r1) { const f = -0.32; return { x: r1 * Math.cos(f), y: r1 * Math.sin(f), sol: true, sag: false }; }
    if (r2) { const f = Math.PI + 0.32; return { x: ARA + r2 * Math.cos(f), y: r2 * Math.sin(f), sol: false, sag: true }; }
    return { x: 25, y: -11, sol: false, sag: false };
  }
  /* sürücü çarkın açısı verilince komşusunun açısı: dişler birbirinin boşluğuna girer, yön ters döner */
  const komsu = (aci, na, nb, yon) => yon + Math.PI - Math.PI / nb + (yon - aci) * na / nb;
  const oran = (y) => y.every(Boolean) ? (y[1] * y[3]) / (y[0] * y[2]) : 0;
  window.V14 = { ARA, yerlesim, komsu, oran };

  function disli(n, u) {                            // diş diş çark yolu; 0 açısında bir dişin ortası durur
    const R = n * u / 2, dis = R + u * 0.92, kok = R - u * 1.12, p = TAU / n, h = [];
    for (let i = 0; i < n; i++) for (const [r, f] of [[kok, -0.33], [R, -0.235], [dis, -0.115], [dis, 0.115], [R, 0.235], [kok, 0.33]]) { const a = (i + f) * p; h.push((r * Math.cos(a)).toFixed(2) + " " + (r * Math.sin(a)).toFixed(2)); }
    return "M" + h.join("L") + "Z";
  }
  function carkSVG(n, u, renk) {                    // çarkın bütünü: dişler, kollar, göbek
    const R = n * u / 2, ic = R - u * 2.4, gob = Math.max(9, R * 0.17), del = [];
    if (n >= 24) { const k = n >= 36 ? 6 : 5, r1 = gob + u * 1.6, r2 = ic - u * 0.5; for (let i = 0; i < k; i++) { const a = TAU * i / k + 0.16, b = TAU * (i + 1) / k - 0.16, P = (r, t) => (r * Math.cos(t)).toFixed(1) + " " + (r * Math.sin(t)).toFixed(1); del.push(`M${P(r1, a + 0.12)}L${P(r2, a)}A${r2} ${r2} 0 0 1 ${P(r2, b)}L${P(r1, b - 0.12)}A${r1} ${r1} 0 0 0 ${P(r1, a + 0.12)}Z`); } }
    return `<path d="${disli(n, u)}${del.join("")}" fill="url(#v14${renk})" fill-rule="evenodd" stroke="#2a1a0a" stroke-width="1.5" stroke-linejoin="round"/>
      <circle r="${ic.toFixed(1)}" fill="none" stroke="rgba(40,22,6,.4)" stroke-width="1.4"/><circle r="${gob.toFixed(1)}" fill="url(#v14${renk})" stroke="#2a1a0a" stroke-width="1.5"/>
      <circle cx="${(R - u * 1.9).toFixed(1)}" r="${(u * 0.72).toFixed(1)}" fill="#ff5a48" stroke="#5c120a" stroke-width="1"/>`;
  }
  const BOYA = `<radialGradient id="v14a" cx=".35" cy=".3" r=".95"><stop offset="0" stop-color="#f3d58a"/><stop offset=".5" stop-color="#c4923c"/><stop offset="1" stop-color="#7f5518"/></radialGradient>
    <radialGradient id="v14b" cx=".35" cy=".3" r=".95"><stop offset="0" stop-color="#f2b48c"/><stop offset=".5" stop-color="#bf6d40"/><stop offset="1" stop-color="#74371a"/></radialGradient>
    <linearGradient id="v14tas" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4d5357"/><stop offset="1" stop-color="#2b3034"/></linearGradient>
    <linearGradient id="v14kapi" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8b8272"/><stop offset=".5" stop-color="#b1a690"/><stop offset="1" stop-color="#7c7363"/></linearGradient>
    <linearGradient id="v14su" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fd6e2" stop-opacity=".9"/><stop offset="1" stop-color="#2a86a2" stop-opacity=".92"/></linearGradient>`;

  /* ================================================================
     ÇARKLAR VE KAPI   (sahne 760 × 470)
     ================================================================ */
  const U = 6, KX = 160, KY = 292, DX = KX + ARA * U, KAPI = { x: 640, w: 104, y0: 96, y1: 430 };
  const YUVA = [["Kol mili", "a"], ["Orta mil, arka", "a"], ["Orta mil, ön", "b"], ["Kapı mili", "b"]];

  EK.v14_carklar = {
    ad: "Çarklar ve taş kapı",
    notGizle(id, k, api) { return !api.durum(id).ok; },
    html(id, k, api) {
      const s = api.durum(id), esc = api.esc; s.yuva = s.yuva || [-1, -1, -1, -1]; s.kayit = s.kayit || [];
      const duvar = Array.from({ length: 6 }, (_, r) => Array.from({ length: 7 }, (_, c) => `<rect x="${c * 118 - (r % 2) * 59 + 2}" y="${r * 78 + 2}" width="114" height="74" rx="5"/>`).join("")).join("");
      return `<div class="v14c ${s.ok ? "cozuldu" : ""}" id="v14c_${id}"><p class="m-alt v14-ust">${esc(k.ust)}</p><div class="v14c-ic">
        <div class="v14c-sahne"><svg id="v14cSvg" viewBox="0 0 760 470" aria-label="Duvardaki kol, üç mil ve taş kapı"><defs>${BOYA}<clipPath id="v14ag"><rect x="${KAPI.x - 8}" y="0" width="${KAPI.w + 16}" height="${KAPI.y1}"/></clipPath></defs>
          <rect width="760" height="470" fill="url(#v14tas)"/><g fill="none" stroke="rgba(0,0,0,.28)" stroke-width="3">${duvar}</g>
          <rect x="${KAPI.x - 8}" y="${KAPI.y0}" width="${KAPI.w + 16}" height="${KAPI.y1 - KAPI.y0}" fill="#ffd98a"/><path d="M${KAPI.x - 8} ${KAPI.y1}L${KAPI.x - 60} 470H760V${KAPI.y1}Z" fill="#ffd98a" opacity="0" id="v14cIsik"/>
          <g clip-path="url(#v14ag)"><g id="v14cKapi"><rect x="${KAPI.x}" y="${KAPI.y0}" width="${KAPI.w}" height="${KAPI.y1 - KAPI.y0}" fill="url(#v14kapi)" stroke="#3d382e" stroke-width="3"/>${[0, 1, 2].map((i) => `<path d="M${KAPI.x + 12} ${KAPI.y0 + 80 + i * 92}h${KAPI.w - 24}" stroke="#5e5748" stroke-width="3" opacity=".6"/>`).join("")}</g></g>
          <path d="M${KAPI.x - 14} ${KAPI.y0 - 12}h${KAPI.w + 28}v14h-${KAPI.w + 28}Z" fill="#23282b"/><rect y="${KAPI.y1}" width="760" height="40" fill="#1f2427"/>
          <path id="v14cZincir" fill="none" stroke="#c9a45a" stroke-width="5" stroke-dasharray="9 5"/>
          <g id="v14cCark"></g><g id="v14cMil"></g><g id="v14cKol" class="v14c-kol"></g>
          <g id="v14cSayac"></g></svg></div>
        <div class="v14c-yan">
          <div class="v14c-sandik" id="v14cSandik" aria-label="Sandıktaki çarklar"></div>
          <div class="v14c-yuvalar" id="v14cYuva"></div>
          <div class="v14c-dug"><button type="button" class="dugme altin" id="v14cCevir">▶ Bir tur çevir</button><button type="button" class="dugme" id="v14cKanca"></button></div>
          <div class="v14-kagit v14c-kayit" id="v14cKayit"></div>
          <div class="v14-mesaj" id="v14cMesaj" aria-live="polite"></div></div></div></div>`;
    },
    kur(id, k, api) {
      const { $, $$, esc, Ses, kaydet, bildir } = api, s = api.durum(id), svg = $("#v14cSvg"), kok = $("#v14c_" + id), C = k.carklar;
      let sec = -1, aci = 0, zincir = false, tut = null, titre = 0, otomatik = false, kapiTur = 0, sonTik = 0, yatis = 0;
      const n = (q) => s.yuva[q] < 0 ? 0 : C[s.yuva[q]], N = () => [0, 1, 2, 3].map(n);
      const mesaj = (t, c) => { const e = $("#v14cMesaj"); e.className = "v14-mesaj " + (c || ""); e.innerHTML = t; };
      const Y = () => yerlesim(...N()), bagli = () => { const y = Y(); return y.sol && y.sag; };
      const agir = () => zincir && bagli() && oran(N()) < k.gerek - 1e-9;
      const ac = (x, y) => Math.atan2(y, x);

      function acilar() {                          // kolun açısından öbür millerin açısı
        const [a, b, c, d] = N(), y = Y(), f1 = ac(y.x, y.y), f2 = ac(ARA - y.x, -y.y);
        const o = y.sol ? komsu(aci, a, b, f1) : 0, kp = y.sag ? komsu(o, c, d, f2) : 0;
        return { o, kp, ot: y.sol ? aci / TAU * a / b : 0, kt: y.sol && y.sag ? aci / TAU / oran([a, b, c, d]) : 0 };
      }
      function sandik() {
        $("#v14cSandik").innerHTML = `<h4>Sandık</h4><div>${C.map((z, i) => { const yok = s.yuva.includes(i), u = 58 / (z + 2); return `<button type="button" data-v14z="${i}" class="${i === sec ? "secili" : ""}" ${yok ? "disabled" : ""} aria-label="${z} dişli çark"><svg viewBox="-34 -34 68 68"><g transform="scale(${(0.5 + z / 96).toFixed(2)})">${carkSVG(z, u, "a")}</g></svg><b>${z}</b></button>`; }).join("")}</div>`;
        $("#v14cYuva").innerHTML = YUVA.map(([ad, r], q) => `<button type="button" data-v14y="${q}" class="yuva-${r} ${n(q) ? "dolu" : ""} ${sec >= 0 && !n(q) ? "bekler" : ""}"><small>${ad}</small><b>${n(q) || "—"}</b></button>`).join(`<i></i>`).replace(/<i><\/i>/g, (m, o, t) => "");
      }
      function kagit() {
        $("#v14cKayit").innerHTML = `<h4>Kapı mili 1 tur dönünce…</h4>${s.kayit.length ? s.kayit.slice(-3).map((r) => `<div><span>${r.y[0]}→${r.y[1]}, ${r.y[2]}→${r.y[3]}</span><b>kol ${tr(r.t, 1)} tur</b></div>`).join("") : "<p>Zincir boştayken kolu çevir. Kapı mili bir turu bitirince buraya yazılır.</p>"}`;
      }
      function kur() {                             // çarklar ve miller (yapı değişince)
        const y = Y(), M = [KX + y.x * U, KY + y.y * U], P = [[KX, KY], M, M, [DX, KY]];
        $("#v14cCark").innerHTML = `<path d="M${KX} ${KY}L${M[0]} ${M[1]}L${DX} ${KY}" fill="none" stroke="#16191b" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" opacity=".55"/>` + [0, 1, 2, 3].map((q) => n(q) ? `<g transform="translate(${P[q][0]} ${P[q][1]})" class="v14c-golge"><g data-v14d="${q}">${carkSVG(n(q), U, YUVA[q][1])}</g></g>` : `<circle cx="${P[q][0]}" cy="${P[q][1]}" r="${[40, 58, 34, 58][q]}" fill="none" stroke="${YUVA[q][1] === "a" ? "#f0cc74" : "#f0a07a"}" stroke-width="2" stroke-dasharray="6 7" opacity=".7"/>`).join("");
        const et = (x, yy, t) => `<g transform="translate(${x} ${yy})"><rect x="-37" y="-13" width="74" height="25" rx="8" fill="rgba(12,16,18,.82)"/><text y="5" text-anchor="middle" class="v14c-et">${t}</text></g>`;
        $("#v14cMil").innerHTML = P.filter((_, q) => q !== 2).map(([x, yy]) => `<circle cx="${x}" cy="${yy}" r="6" fill="#1c1f21" stroke="#e8e0cc" stroke-width="2"/>`).join("") + et(M[0], Math.max(16, M[1] - Math.max(n(1), n(2), 14) * U / 2 - 24), "orta mil") + et(KX, KAPI.y1 + 22, "kol mili") + et(DX, KAPI.y1 + 22, "kapı mili");
        $("#v14cZincir").setAttribute("d", zincir ? `M${DX + 7} ${KY}L${KAPI.x - 30} 74H${KAPI.x + KAPI.w / 2}V${KAPI.y0}` : `M${KAPI.x + KAPI.w / 2} ${KAPI.y0}V74H${KAPI.x - 30}V190`);
        const b = $("#v14cKanca"); b.textContent = zincir ? "⛓ Zinciri çıkar" : "⛓ Zinciri kapıya tak"; b.classList.toggle("acik", zincir);
        don();
      }
      function don() {                             // yalnız açılar (çevirirken)
        const A = acilar(), T = [aci, A.o, A.o, A.kp];
        $$("[data-v14d]", svg).forEach((g) => g.setAttribute("transform", `rotate(${(T[+g.dataset.v14d] * 180 / Math.PI).toFixed(2)})`));
        $("#v14cKol").innerHTML = `<g transform="translate(${KX} ${KY}) rotate(${((aci + yatis) * 180 / Math.PI).toFixed(2)})"><path d="M0 0L0 -92" stroke="#15181a" stroke-width="17" stroke-linecap="round"/><path d="M0 0L0 -92" stroke="#7f8a90" stroke-width="10" stroke-linecap="round"/><circle cy="-92" r="21" fill="#7a3b1c" stroke="#1d0d05" stroke-width="3"/><circle cy="-92" cx="-5" r="6" fill="#b86f44"/><circle r="12" fill="#5d676c" stroke="#15181a" stroke-width="3"/></g>`;
        const kac = s.ok ? 1 : zincir && !agir() ? sinir(A.kt, 0, 1) : 0, yuk = -(KAPI.y1 - KAPI.y0 - 16) * kac;
        $("#v14cKapi").setAttribute("transform", `translate(${titre ? Math.sin(titre * 40) * 2 : 0} ${yuk.toFixed(1)})`); $("#v14cIsik").setAttribute("opacity", (kac * 0.5).toFixed(2));
        const say = (x, ad, t, c, kati) => `<g transform="translate(${x} 10)"><rect width="104" height="50" rx="10" fill="rgba(12,16,18,.8)" stroke="${c}" stroke-width="2"/><text x="52" y="18" text-anchor="middle" class="v14c-sa">${ad}</text><text x="52" y="41" text-anchor="middle" class="v14c-ss">${tr(kati ? Math.floor(Math.abs(t) * 10 + 1e-6) / 10 : Math.abs(t))} tur</text></g>`;
        $("#v14cSayac").innerHTML = say(10, "KOL", aci / TAU, "#c3ccd1") + say(122, "ORTA MİL", A.ot, "#f0cc74") + say(234, "KAPI MİLİ", A.kt, "#f0a07a", true) +
          (zincir ? `<g transform="translate(352 10)"><rect width="196" height="50" rx="10" fill="rgba(12,16,18,.8)" stroke="#8f9aa0" stroke-width="2"/><text x="12" y="18" class="v14c-sa">KOLDAKİ YÜK</text><rect x="12" y="26" width="172" height="14" rx="7" fill="#3a4246"/><rect x="12" y="26" width="${(172 * (bagli() ? sinir(Math.sqrt(k.gerek / oran(N())) * 0.42, 0.05, 1) : 0.03)).toFixed(0)}" height="14" rx="7" fill="${agir() ? "#e2604c" : "#6fc58a"}"/><path d="M89 22v22" stroke="#fff" stroke-width="2.5"/><text x="184" y="18" text-anchor="end" class="v14c-ince">│ Zerrin'in gücü</text></g>` : "");
        return A;
      }
      function sifirla() { aci = 0; kapiTur = 0; yatis = 0; }
      const yaziyla = () => { const y = Y(), eksik = N().filter((z) => !z).length; if (eksik) return `${eksik} çark yeri boş. Kol, kapı miline ulaşmıyor.`; if (!y.sag) return "Çarklar küçük geldi; orta mildeki çark kapı milindekine değmiyor. Arada boşluk var."; return ""; };

      let sonAgir = 0;
      function cevir(d) {                          // d: kolun açı farkı
        if (s.ok) return false;
        if (agir()) {                              // ağırlık fazla: kol yerinden kıpırdar, geri gelir
          yatis = sinir(yatis + d * 0.12, -0.10, 0.10);
          if (Math.abs(yatis) > 0.08 && performance.now() - sonAgir > 1500) {
            sonAgir = performance.now(); Ses.hata(); titre = 1; oynat(svg, 420, (p) => { titre = p < 1 ? p + 0.01 : 0; don(); });
            mesaj("Kol bir parmak oynadı, geri geldi. Zerrin Hanım: “Bütün gücümle asılıyorum, kıpırdamıyor!” Kapı hafifçe titredi, o kadar.");
          }
          don(); return false;
        }
        const once = Math.floor(aci / TAU * 8); let yeni = aci + d;
        if (zincir && bagli()) yeni = sinir(yeni, 0, k.gerek * TAU);
        aci = yeni; const A = don();
        if (Math.floor(aci / TAU * 8) !== once && performance.now() - sonTik > 45) { sonTik = performance.now(); Ses.tik(zincir ? 170 : 420, 0.03, 0.05); }
        if (!zincir && bagli() && Math.floor(Math.abs(A.kt) + 1e-6) > kapiTur) {
          kapiTur++; if (kapiTur === 1) {
            const y = N(), t = oran(y); s.kayit = s.kayit.filter((r) => r.y.join() !== y.join()); s.kayit.push({ y, t }); if (s.kayit.length > 12) s.kayit.shift(); kaydet(); kagit(); Ses.tik(1200, 0.12, 0.08);
            mesaj(`Kapı mili bir turunu bitirdi. Kol o arada <b>${tr(t, 1)} tur</b> attı. Kâğıda yazdın.`);
          }
        }
        if (zincir && bagli() && aci >= k.gerek * TAU - 1e-6) bitti();
        else if (zincir && bagli()) { const t = Math.floor(aci / TAU + 1e-6); if (t > 0 && Math.floor((aci - d) / TAU + 1e-6) !== t) mesaj(t < 6 ? `${t}. tur. Kapı azıcık yükseldi. Işık giriyor!` : t < 10 ? `${t}. tur. Kapı yavaş yavaş, hiç durmadan çıkıyor.` : `${t}. tur. Az kaldı!`); }
        return true;
      }
      function bitti() {
        if (s.ok) return; s.ok = true; s.dogru = N(); otomatik = false; tut = null; kaydet(); Ses.basari(); kok.classList.add("cozuldu"); kur(); mesaj("Tık! On ikinci turda kapı yukarıda kendi yuvasına oturdu.", "iyi"); bildir("⚙️ Taş kapı açıldı!");
        if (k.not && !$("#mNot")) kok.insertAdjacentHTML("afterend", `<div class="m-not" id="mNot">${esc(k.not)}</div>`);
      }
      function tak(q, i) {
        if (s.ok) return; if (i >= 0) { const e = s.yuva.indexOf(i); if (e >= 0) s.yuva[e] = -1; }
        s.yuva[q] = i; sec = -1; zincir = false; sifirla(); kaydet(); Ses.tik(i < 0 ? 380 : 640, 0.07, 0.09); sandik(); kur();
        const t = yaziyla(); mesaj(t || "Çarklar diş dişe geçti. Şimdi kolu çevir.");
      }

      /* sandıktan alma, mile takma: dokun–dokun ya da sürükle */
      let el = null;
      const altta = (e) => { const h = document.elementFromPoint(e.clientX, e.clientY), b = h && h.closest("[data-v14y]"); if (b) return +b.dataset.v14y; const r = svg.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) return -1; const p = nokta(svg, e), y = Y(); if (Math.hypot(p[0] - KX, p[1] - KY) < 75) return 0; if (Math.hypot(p[0] - DX, p[1] - KY) < 75) return 3; if (Math.hypot(p[0] - KX - y.x * U, p[1] - KY - y.y * U) < 75) return n(1) && !n(2) ? 2 : 1; return -1; };
      $("#v14cSandik").addEventListener("pointerdown", (e) => { const b = e.target.closest("[data-v14z]"); if (!b || b.disabled || s.ok) return; e.preventDefault(); el = { i: +b.dataset.v14z, x: e.clientX, y: e.clientY, h: null, eski: sec }; try { $("#v14cSandik").setPointerCapture(e.pointerId); } catch (z) {} });
      $("#v14cSandik").addEventListener("pointermove", (e) => {
        if (!el) return; if (!el.h) { if (Math.hypot(e.clientX - el.x, e.clientY - el.y) < 9) return; el.h = document.createElement("div"); el.h.className = "v14c-elde"; el.h.innerHTML = `<svg viewBox="-40 -40 80 80">${carkSVG(C[el.i], 70 / (C[el.i] + 2), "a")}</svg>`; document.body.appendChild(el.h); sec = el.i; sandik(); }
        el.h.style.transform = `translate(${e.clientX - 45}px,${e.clientY - 45}px)`;
      });
      const birak = (e) => {
        if (!el) return; const t = el; el = null;
        if (t.h) { t.h.remove(); const q = e.type === "pointercancel" ? -1 : altta(e); if (q >= 0) tak(q, t.i); else { sec = -1; sandik(); } return; }
        sec = t.eski === t.i ? -1 : t.i; Ses.tik(800, 0.04, 0.05); sandik(); if (sec >= 0) mesaj(`<b>${C[sec]} dişli</b> çark elinde. Hangi mile takılsın? Yerine dokun.`);
      };
      $("#v14cSandik").addEventListener("pointerup", birak); $("#v14cSandik").addEventListener("pointercancel", birak);
      $("#v14cYuva").addEventListener("click", (e) => { const b = e.target.closest("[data-v14y]"); if (!b || s.ok) return; const q = +b.dataset.v14y; if (sec >= 0) tak(q, sec); else if (n(q)) tak(q, -1); else mesaj("Önce sandıktan bir çark seç."); });

      /* kolu parmakla çevirme */
      const kolAci = (p) => Math.atan2(p[1] - KY, p[0] - KX);
      svg.addEventListener("pointerdown", (e) => {
        if (s.ok) return; const p = nokta(svg, e);
        if (sec >= 0) { const q = altta(e); if (q >= 0) tak(q, sec); return; }
        if (Math.hypot(p[0] - KX, p[1] - KY) > 150 || otomatik) return; e.preventDefault(); tut = kolAci(p); try { svg.setPointerCapture(e.pointerId); } catch (h) {}
        const t = yaziyla(); if (t) mesaj(t + " Kol boşa dönüyor.");
      });
      svg.addEventListener("pointermove", (e) => { if (tut === null) return; const y = kolAci(nokta(svg, e)); let d = y - tut; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; tut = y; cevir(sinir(d, -1.2, 1.2)); });
      const kalk = () => { if (tut === null) return; tut = null; if (yatis) { const y = yatis; oynat(svg, 220, (p) => { yatis = y * (1 - p); don(); }, () => { yatis = 0; }); } };
      svg.addEventListener("pointerup", kalk); svg.addEventListener("pointercancel", kalk);

      /* düğmeyle çevirme: basılı tutunca sürer, bırakınca turu tamamlar */
      let basili = false;
      function otoBasla() {
        if (otomatik || s.ok) return; const t = yaziyla(); if (t) mesaj(t + " Kol boşa dönüyor.");
        otomatik = true; let son = performance.now(), kalan = TAU; const hiz = sakin() ? 30 : 8.6;
        (function adim(z) {
          if (!document.body.contains(svg) || s.ok) { otomatik = false; return; } const d = Math.min(kalan, Math.max(0, (z - son) / 1000 * hiz)); son = z; kalan -= d;
          if (agir()) { cevir(0.4); if (Math.abs(yatis) > 0.08) { otomatik = false; tut = 0; kalk(); return; } }
          else if (d > 0) cevir(d);
          if (kalan <= 1e-6) { if (basili) kalan = TAU; else { otomatik = false; return; } } requestAnimationFrame(adim);
        })(son);
      }
      const cv = $("#v14cCevir"); cv.addEventListener("pointerdown", (e) => { basili = true; try { cv.setPointerCapture(e.pointerId); } catch (h) {} otoBasla(); });
      ["pointerup", "pointercancel", "lostpointercapture"].forEach((o) => cv.addEventListener(o, () => { basili = false; })); cv.addEventListener("click", (e) => { if (e.detail === 0) otoBasla(); });
      $("#v14cKanca").addEventListener("click", () => {
        if (s.ok) return; const t = yaziyla(); if (!zincir && t) { Ses.hata(); mesaj(t + " Zincir takılsa da kapı kalkmaz."); return; }
        zincir = !zincir; sifirla(); Ses.tik(200, 0.12, 0.1); kur(); mesaj(zincir ? "Zincir gerildi. Şimdi kapının bütün ağırlığı çarklarda. Kolu çevir." : "Zincir çıktı. Kapı yerinde duruyor; çarkları boşta deneyebilirsin.");
      });
      if (s.ok) { zincir = true; aci = k.gerek * TAU; }
      sandik(); kagit(); kur();
      mesaj(s.ok ? "Kapı yukarıda. Taktığın dört çark yerinde duruyor." : N().some(Boolean) ? "Kaldığın yerden devam: Çarkları değiştir ya da kolu çevir." : "Sandıktan bir çark seç, sonra takılacağı mile dokun. Dört yer var.", s.ok ? "iyi" : "");
    }
  };

  /* ================================================================
     SU SAATİ   (sahne 760 × 470)
     ================================================================ */
  const KAB = { x: 46, w: 138, y0: 436, cm: 5.9, son: 60 }, BAR = { x: 322, w: 92, y0: 436, cm: 34, son: 7 }, SAAT = { x: 606, y: 206, r: 122 };
  const kabY = (c) => KAB.y0 - c * KAB.cm, barY = (c) => BAR.y0 - c * BAR.cm;
  const saatYaz = (dk) => { const t = 18 * 60 + dk; return `${String(Math.floor(t / 60) % 24).padStart(2, "0")}.${String(t % 60).padStart(2, "0")}`; };

  EK.v14_susaati = {
    ad: "Su saati",
    notGizle(id, k, api) { return !api.durum(id).ok; },
    html(id, k, api) {
      const s = api.durum(id), esc = api.esc; s.d = s.d || {}; if (s.dk === undefined) s.dk = 60; s.adim = s.adim || 1;
      const cam = (b, ust) => `<path d="M${b.x} ${ust}V${b.y0 - 10}q0 13 13 13h${b.w - 26}q13 0 13 -13V${ust}" fill="rgba(230,250,255,.09)" stroke="#d9f1f5" stroke-width="3.5"/>`;
      let c1 = "", c2 = ""; for (let c = 0; c <= KAB.son; c += 2) { const t = c % 10 === 0; c1 += `<path d="M${KAB.x + KAB.w} ${kabY(c)}h${t ? 17 : 9}" stroke="#f6ecd8" stroke-width="${t ? 2.4 : 1.4}"/>${t ? `<text x="${KAB.x + KAB.w + 23}" y="${kabY(c) + 5}" class="v14s-no">${c}</text>` : ""}`; }
      for (let c = 0; c <= BAR.son * 2; c++) { const t = c % 2 === 0; c2 += `<path d="M${BAR.x + BAR.w} ${barY(c / 2)}h${t ? 16 : 9}" stroke="#f6ecd8" stroke-width="${t ? 2.4 : 1.4}"/>${t ? `<text x="${BAR.x + BAR.w + 22}" y="${barY(c / 2) + 5}" class="v14s-no">${c / 2}</text>` : ""}`; }
      const kad = Array.from({ length: 60 }, (_, i) => { const a = i * 6, b = i % 5 === 0; return `<path d="M0 ${-SAAT.r + 9}v${b ? 12 : 6}" stroke="#3a2a14" stroke-width="${b ? 3.4 : 1.4}" transform="rotate(${a})"/>`; }).join("") + Array.from({ length: 12 }, (_, i) => { const a = (i + 1) * Math.PI / 6; return `<text x="${(Math.sin(a) * (SAAT.r - 35)).toFixed(1)}" y="${(-Math.cos(a) * (SAAT.r - 35) + 7).toFixed(1)}" text-anchor="middle" class="v14s-kad">${i + 1}</text>`; }).join("");
      return `<div class="v14s ${s.ok ? "cozuldu" : ""}" id="v14s_${id}"><p class="m-alt v14-ust">${esc(k.ust)}</p><div class="v14s-ic">
        <div class="v14c-sahne"><svg id="v14sSvg" viewBox="0 0 760 470" aria-label="Su saatinin kabı, deneme bardağı ve duvar saati"><defs>${BOYA}</defs>
          <rect width="760" height="470" fill="url(#v14tas)"/><rect y="446" width="760" height="24" fill="#4a3018"/>
          <g><path d="M20 60H${KAB.x + KAB.w / 2}V78" fill="none" stroke="#b1713c" stroke-width="9" stroke-linejoin="round"/><path d="M8 60h22" stroke="#b1713c" stroke-width="13"/>
            <g transform="translate(${KAB.x + KAB.w / 2} 42)"><path d="M-27 -2q-4 -17 15 -20q4 -9 12 -7q8 2 8 9l7 2l-8 4q0 13 -13 14q-8 0 -12 -2l-13 5Z" fill="#8a7a3c" stroke="#33290c" stroke-width="2"/><circle cx="2" cy="-22" r="1.8" fill="#1a1405"/><path d="M-3 0v12M3 0v12" stroke="#33290c" stroke-width="2.5"/></g>
            <rect x="${KAB.x + 3}" id="v14sSu" width="${KAB.w - 6}" fill="url(#v14su)"/><g id="v14sHay"></g>${cam(KAB, kabY(KAB.son) - 6)}${c1}<text x="${KAB.x + KAB.w + 23}" y="${kabY(KAB.son) - 14}" class="v14s-no">cm</text></g>
          <g id="v14sHalka" class="v14s-halka"><rect x="${KAB.x - 40}" y="-25" width="${KAB.w + 92}" height="50" fill="transparent"/><path d="M${KAB.x - 7} 0h${KAB.w + 14}" stroke="#ff5a48" stroke-width="3.5"/><path d="M${KAB.x - 7} 0l-18 -11v22Z" fill="#ff5a48" stroke="#fff" stroke-width="1.5"/></g>
          <g><path d="M${BAR.x - 56} 130H${BAR.x + BAR.w / 2}V150" fill="none" stroke="#b1713c" stroke-width="8"/><circle cx="${BAR.x + BAR.w / 2 - 30}" cy="130" r="10" fill="#d9a441" stroke="#33290c" stroke-width="2"/><g id="v14sDamla"></g>
            <rect x="${BAR.x + 3}" id="v14sBar" width="${BAR.w - 6}" fill="url(#v14su)"/>${cam(BAR, barY(BAR.son) - 8)}${c2}<text x="${BAR.x + BAR.w + 22}" y="${barY(BAR.son) - 14}" class="v14s-no">cm</text><text x="${BAR.x + BAR.w / 2}" y="112" text-anchor="middle" class="v14c-et">deneme bardağı</text><text x="${BAR.x + BAR.w / 2}" y="88" text-anchor="middle" class="v14s-dk" id="v14sGecen"></text></g>
          <g transform="translate(${SAAT.x} ${SAAT.y})" id="v14sKadran" class="v14s-kadran"><circle r="${SAAT.r + 9}" fill="#4a3018" stroke="#1d1206" stroke-width="3"/><circle r="${SAAT.r}" fill="#fbf4e4"/>${kad}<g id="v14sIbre"></g><circle r="8" fill="#3a2a14"/></g>
          <g transform="translate(${SAAT.x} ${SAAT.y + SAAT.r + 42})"><rect x="-62" y="-22" width="124" height="40" rx="10" fill="rgba(12,16,18,.85)"/><text y="7" text-anchor="middle" class="v14s-dij" id="v14sDij"></text></g></svg></div>
        <div class="v14c-yan"><div class="v14s-adim" id="v14sAdim">${["Damlat", "Kabı oku", "Saati bul"].map((t, i) => `<button type="button" data-v14a="${i + 1}"><i>${i + 1}</i>${t}</button>`).join("")}</div>
          <div class="v14-kagit" id="v14sKagit"></div><div id="v14sKumanda"></div><div class="v14-mesaj" id="v14sMesaj" aria-live="polite"></div></div></div></div>`;
    },
    kur(id, k, api) {
      const { $, $$, esc, Ses, kaydet, bildir } = api, s = api.durum(id), svg = $("#v14sSvg"), kok = $("#v14s_" + id);
      let halka = s.oku || 20, bar = 0, gecen = 0, mesgul = false, hayalet = null, tut = null;
      const mesaj = (t, c) => { const e = $("#v14sMesaj"); e.className = "v14-mesaj " + (c || ""); e.innerHTML = t; };
      const deneme = () => Object.keys(s.d).map(Number).sort((a, b) => a - b);
      function kagit() {
        const d = deneme(); $("#v14sKagit").innerHTML = `<h4>Kâğıdın</h4><table><thead><tr><th>Damladığı süre</th><th>Su kaç cm yükseldi?</th></tr></thead><tbody>${d.length ? d.map((x) => `<tr><td>${x} dakika</td><td>${tr(x * k.hiz, 1)} cm</td></tr>`).join("") : `<tr><td>—</td><td>—</td></tr>`}<tr class="buyuk"><td>Büyük kap</td><td>${s.oku ? s.oku + " cm" : "—"}</td></tr></tbody></table>`;
      }
      function ciz() {
        const g = (e, y0, h) => { e.setAttribute("y", y0 - h); e.setAttribute("height", h); };
        g($("#v14sSu"), KAB.y0, k.cm * KAB.cm); g($("#v14sBar"), BAR.y0, bar * BAR.cm);
        const H = $("#v14sHalka"); H.setAttribute("transform", `translate(0 ${kabY(halka)})`); H.style.opacity = s.adim === 2 || s.oku ? 1 : 0; H.classList.toggle("yazildi", !!s.oku);
        $("#v14sHay").innerHTML = hayalet === null ? "" : `<path d="M${KAB.x + 4} ${kabY(hayalet)}h${KAB.w - 8}" stroke="#ffe27a" stroke-width="4" stroke-dasharray="9 6"/><text x="${KAB.x + KAB.w / 2}" y="${kabY(hayalet) + (hayalet > k.cm ? -9 : 20)}" text-anchor="middle" class="v14s-hay">${tr(hayalet, 0)}</text>`;
        const m = (s.dk % 60) * 6, h = (18 * 60 + s.dk) / 2 % 360, son = s.adim === 3 || s.ok;
        $("#v14sKadran").style.opacity = son ? 1 : 0.35; $("#v14sIbre").innerHTML = `<path d="M0 12V-58" stroke="#3a2a14" stroke-width="9" stroke-linecap="round" transform="rotate(${h})"/><path d="M0 16V-92" stroke="#b1402f" stroke-width="6" stroke-linecap="round" transform="rotate(${m})"/>`;
        $("#v14sDij").textContent = son ? saatYaz(s.dk) : "18.00"; $("#v14sGecen").textContent = gecen ? `${Math.round(gecen)} dk` : "";
        if (!son) $("#v14sIbre").innerHTML = `<path d="M0 12V-58" stroke="#3a2a14" stroke-width="9" stroke-linecap="round" transform="rotate(180)"/><path d="M0 16V-92" stroke="#b1402f" stroke-width="6" stroke-linecap="round"/>`;
      }
      function kumanda() {
        $$("[data-v14a]").forEach((b) => { const a = +b.dataset.v14a; b.classList.toggle("secili", a === s.adim); b.classList.toggle("tamam", a === 1 ? deneme().length > 1 : a === 2 ? !!s.oku : !!s.ok); });
        const e = $("#v14sKumanda");
        e.innerHTML = s.adim === 1 ? `<div class="v14s-et">Kaç dakika damlasın?</div><div class="v14s-dugler">${k.sureler.map((d) => `<button type="button" class="dugme ${s.d[d] ? "bitti" : ""}" data-v14d="${d}">${d}</button>`).join("")}</div>`
          : s.adim === 2 ? `<div class="v14s-et">Kırmızı çizgiyi suyun üstüne getir.</div><div class="v14s-oku"><button type="button" class="v14-yon" id="v14sAs" aria-label="Çizgiyi indir">▼</button><output id="v14sDeger">${halka} cm</output><button type="button" class="v14-yon" id="v14sYu" aria-label="Çizgiyi kaldır">▲</button></div><button type="button" class="dugme altin" id="v14sYaz">✏️ Kâğıda yaz</button>`
          : `<div class="v14s-et">Saat 18.00'de kap bomboştu. Su ne zaman kesildi?</div><div class="v14s-oku"><button type="button" class="v14-yon" data-v14t="-10">−10</button><output id="v14sSaatY">${saatYaz(s.dk)}</output><button type="button" class="v14-yon" data-v14t="10">+10</button></div><button type="button" class="dugme altin" id="v14sDene">Bu saate kadar damlat</button>`;
        if (s.adim === 1) $$("[data-v14d]", e).forEach((b) => b.addEventListener("click", () => damlat(+b.dataset.v14d)));
        if (s.adim === 2) {
          $("#v14sAs").addEventListener("click", () => halkaya(halka - 1)); $("#v14sYu").addEventListener("click", () => halkaya(halka + 1));
          $("#v14sYaz").addEventListener("click", () => { const f = halka - k.cm; if (f) { Ses.hata(); mesaj(`Çizgi suyun ${f > 0 ? "üstünde" : "altında"} kaldı. Bir daha bak.`); return; } s.oku = k.cm; kaydet(); Ses.kagit(); kagit(); ciz(); git(deneme().length > 1 ? 3 : 1); });
        }
        if (s.adim === 3) { $$("[data-v14t]", e).forEach((b) => b.addEventListener("click", () => saate(s.dk + +b.dataset.v14t))); $("#v14sDene").addEventListener("click", dene); }
      }
      function halkaya(c) { if (s.oku) return; halka = sinir(Math.round(c), 0, KAB.son); const d = $("#v14sDeger"); if (d) d.textContent = halka + " cm"; Ses.tik(900, 0.02, 0.03); ciz(); }
      function saate(d) { if (mesgul || s.ok) return; d = sinir(Math.round(d / 10) * 10, 0, 300); if (d === s.dk) return; s.dk = d; hayalet = null; const o = $("#v14sSaatY"); if (o) o.textContent = saatYaz(d); Ses.tik(1100, 0.02, 0.04); kaydet(); ciz(); }
      function git(a) {
        if (mesgul || s.ok) return; s.adim = a; kaydet(); hayalet = null; bar = 0; gecen = 0; kumanda(); ciz();
        mesaj(a === 1 ? (deneme().length ? (deneme().length > 1 ? "İstersen bir süre daha dene." : "Bir süre daha dene ki emin olasın.") : "Bardak büyük kabın eşi; musluk da aynı hızda damlatıyor. Bir süre seç, bekle.")
          : a === 2 ? (s.oku ? `Okudun: ${s.oku} cm.` : "Su dün geceden beri aynı yerde. Kimse dokunmamış.")
          : deneme().length < 2 || !s.oku ? "Önce damlat, sonra büyük kabı oku. Kâğıdın dolmadan saati bulamazsın." : "Kâğıdındaki satırlara bak. Yelkovanı parmağınla çevir, bir saat seç, sonra dene.");
        const b = $("#v14sDene"); if (b) b.disabled = deneme().length < 2 || !s.oku;
      }
      function damlalar(p, x, y0, y1) { return [0, 0.33, 0.66].map((o) => { const q = (p * 9 + o) % 1; return `<path d="M${x} ${y0 + (y1 - y0) * q - 7}q6 9 0 12q-6 -3 0 -12Z" fill="#8fdcea"/>`; }).join(""); }
      function damlat(d) {
        if (mesgul || s.ok) return; mesgul = true; bar = 0; $$("[data-v14d]").forEach((b) => { b.disabled = true; }); mesaj("Damlıyor… (Kronometre hızlandırıldı.)");
        let t = 0; oynat(svg, 900 + d * 70, (p) => { gecen = d * p; bar = gecen * k.hiz; $("#v14sDamla").innerHTML = damlalar(p * d / 10, BAR.x + BAR.w / 2, 156, barY(bar)); if (Math.floor(p * d / 2) !== t) { t = Math.floor(p * d / 2); Ses.tik(900 + Math.random() * 300, 0.03, 0.04); } ciz(); }, () => {
          mesgul = false; $("#v14sDamla").innerHTML = ""; s.d[d] = 1; kaydet(); Ses.kagit(); kagit(); kumanda(); ciz();
          mesaj(`${d} dakikada su <b>${tr(d * k.hiz, 1)} cm</b> yükseldi. ${deneme().length < 2 ? "Bir süre daha dene ki emin olasın." : s.oku ? "Artık saati arayabilirsin." : "Şimdi büyük kabı oku."}`, deneme().length > 1 ? "iyi" : "");
        });
      }
      function dene() {
        if (mesgul || s.ok) return; mesgul = true; $("#v14sDene").disabled = true; const hedef = s.dk * k.hiz; mesaj(`Eş kap 18.00'den ${saatYaz(s.dk)}'e kadar damlıyor…`.replace(/'e kadar/, " saatine kadar")); let t = 0;
        oynat(svg, 700 + s.dk * 9, (p) => { hayalet = hedef * p; if (Math.floor(p * 14) !== t) { t = Math.floor(p * 14); Ses.tik(900 + t * 30, 0.03, 0.04); } ciz(); }, () => {
          mesgul = false; hayalet = hedef; ciz(); $("#v14sDene").disabled = false;
          if (Math.abs(hedef - k.cm) > 0.01) { Ses.hata(); mesaj(`Saat ${saatYaz(s.dk)} olsaydı su <b>${tr(hedef, 0)} cm</b>'de dururdu. Kaptaki çizgi daha ${hedef < k.cm ? "yukarıda" : "aşağıda"}.`); return; }
          s.ok = true; kaydet(); Ses.basari(); kok.classList.add("cozuldu"); kumanda(); ciz(); mesaj(`İki çizgi üst üste geldi: ${k.cm} cm. Su saati <b>${saatYaz(s.dk)}</b>'da durmuş.`, "iyi"); bildir("💧 Su saatinin durduğu an bulundu!");
          if (k.not && !$("#mNot")) kok.insertAdjacentHTML("afterend", `<div class="m-not" id="mNot">${esc(k.not)}</div>`);
        });
      }
      $("#v14sAdim").addEventListener("click", (e) => { const b = e.target.closest("[data-v14a]"); if (b) git(+b.dataset.v14a); });
      const yelkovan = (p) => { const a = (Math.atan2(p[0] - SAAT.x, SAAT.y - p[1]) / TAU * 60 + 60) % 60, su = s.dk % 60; let f = a - su; if (f > 30) f -= 60; if (f < -30) f += 60; return s.dk + f; };
      svg.addEventListener("pointerdown", (e) => {
        if (mesgul || s.ok) return; const p = nokta(svg, e);
        if (s.adim === 2 && !s.oku && p[0] < 260) tut = "halka"; else if (s.adim === 3 && Math.hypot(p[0] - SAAT.x, p[1] - SAAT.y) < SAAT.r + 14) tut = "saat"; else return;
        e.preventDefault(); try { svg.setPointerCapture(e.pointerId); } catch (h) {} if (tut === "halka") halkaya((KAB.y0 - p[1]) / KAB.cm);
      });
      svg.addEventListener("pointermove", (e) => { if (!tut) return; const p = nokta(svg, e); if (tut === "halka") halkaya((KAB.y0 - p[1]) / KAB.cm); else saate(yelkovan(p)); });
      ["pointerup", "pointercancel"].forEach((o) => svg.addEventListener(o, () => { tut = null; }));
      kagit(); if (s.ok) { s.adim = 3; hayalet = k.cm; kumanda(); ciz(); mesaj(`Su saati ${saatYaz(s.dk)}'da durmuş.`, "iyi"); } else git(s.adim);
    }
  };
})();
