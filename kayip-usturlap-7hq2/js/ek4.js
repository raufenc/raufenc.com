/* Dosya 4 eklentisi: "farkbul" — iki fotoğrafı parça parça karşılaştırma.
   Oyuncu bir parça seçer, iki fotoğrafta o parça büyür; "Aynı" ya da "Farklı" der.
   Hepsi doğru bilinince not açılır. Dokunmatik öncelikli (en az 52 px hedefler). */
(function () {
  const EK = (window.DELIL_TURLERI = window.DELIL_TURLERI || {});
  let sayac = 0;

  /* ---- kavanoz çizimi (200 x 300) ---- */
  const KAVANOZ_BAK = {
    ezik: "84 20 70 44",
    dugum: "30 26 70 44",
    bant: "40 60 124 40",
    kenar: "116 26 56 35",
    etiket: "40 140 120 96",
    bal: "28 214 144 80",
    tum: "26 18 148 274"
  };
  const KAVANOZ_CERCEVE = {
    ezik: [92, 28, 50, 20], dugum: [40, 34, 50, 40], bant: [44, 68, 116, 20],
    kenar: [138, 40, 24, 26], etiket: [50, 150, 100, 78], bal: [36, 232, 128, 46]
  };
  function kavanozSVG(v, bak, id, cerceve) {
    const n = "fb" + (++sayac);
    const asil = v === "asil";
    const sirt = [];
    for (let x = 46; x <= 154; x += 8) sirt.push(`<line x1="${x}" y1="40" x2="${x}" y2="64" stroke="#8a6420" stroke-width="1.4" opacity=".55"/>`);
    const benek = [[70, 250], [92, 262], [118, 248], [140, 266], [84, 236], [132, 240], [60, 268], [110, 272]]
      .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.2" fill="#f0b955" opacity=".55"/>`).join("");
    const ezik = asil
      ? `<path d="M96 32.5 Q113 46 131 32.5 Z" fill="#efe3c8"/>
         <path d="M96 34 Q113 46 131 34" fill="none" stroke="#7d5a17" stroke-width="1.6"/>
         <path d="M99 37 Q113 50 128 37" fill="none" stroke="#6e4e15" stroke-width="3" opacity=".45"/>
         <path d="M106 44 L109 50 M118 44 L116 50 M112 46 L112 52" stroke="#6e4e15" stroke-width="1.2" opacity=".7"/>`
      : "";
    const cizik = asil ? ""
      : `<path d="M142 44 L150 46 L147 51 L156 54 L151 58 L158 62 L146 60 L149 55 L141 52 Z" fill="#2f8f3e" stroke="#1d5a28" stroke-width="1"/>
         <path d="M140 47 L158 50 M143 57 L157 61" stroke="#e8e8e8" stroke-width=".9" opacity=".8"/>`;
    const dugum = asil
      ? `<path d="M62 52 C44 34 34 50 62 55 Z" fill="none" stroke="#c0262d" stroke-width="4.5" stroke-linejoin="round"/>
         <path d="M62 52 C80 34 90 50 62 55 Z" fill="none" stroke="#c0262d" stroke-width="4.5" stroke-linejoin="round"/>
         <circle cx="62" cy="53" r="5" fill="#a81e24"/>
         <path d="M62 56 L52 76 M62 56 L72 76" stroke="#c0262d" stroke-width="4" stroke-linecap="round"/>`
      : `<circle cx="62" cy="53" r="6.5" fill="#a81e24"/>
         <path d="M60 58 L58 78 M64 58 L66 78" stroke="#c0262d" stroke-width="4" stroke-linecap="round"/>`;
    const no = asil ? "0147" : "0174";
    const vurgu = cerceve ? Object.entries(KAVANOZ_CERCEVE).map(([p, r]) =>
      `<rect class="fb-bolge" data-fb-parca="${p}" x="${r[0]}" y="${r[1]}" width="${r[2]}" height="${r[3]}" rx="6"/>`).join("") : "";
    return `<svg viewBox="${bak}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="kavanoz">
      <defs>
        <linearGradient id="${n}b" x1="0" x2="1"><stop offset="0" stop-color="#5a2a08"/><stop offset=".45" stop-color="#9a5313"/><stop offset="1" stop-color="#4a2206"/></linearGradient>
        <linearGradient id="${n}k" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f1cd72"/><stop offset=".6" stop-color="#c9952f"/><stop offset="1" stop-color="#8d6519"/></linearGradient>
      </defs>
      <rect x="0" y="0" width="200" height="300" fill="#efe3c8"/>
      <ellipse cx="100" cy="286" rx="74" ry="8" fill="#000" opacity=".18"/>
      <rect x="34" y="84" width="132" height="198" rx="26" fill="url(#${n}b)" stroke="#e9dcb8" stroke-width="2.5"/>
      <rect x="46" y="64" width="108" height="26" rx="6" fill="url(#${n}b)" stroke="#e9dcb8" stroke-width="2"/>
      ${benek}
      <rect x="44" y="98" width="9" height="160" rx="4.5" fill="#fff" opacity=".22"/>
      <rect x="44" y="68" width="116" height="20" rx="3" fill="#f6efd9" stroke="#bba36a" stroke-width="1"/>
      <circle cx="146" cy="78" r="6" fill="none" stroke="#b3302c" stroke-width="1.6"/><circle cx="146" cy="78" r="2.4" fill="#b3302c"/>
      <text x="104" y="83" text-anchor="middle" font-family="IBM Plex Mono, ui-monospace, monospace" font-size="12.5" font-weight="700" fill="#3a2a14">No ${no}</text>
      <rect x="40" y="34" width="120" height="32" rx="7" fill="url(#${n}k)" stroke="#7d5a17" stroke-width="1.5"/>
      ${sirt.join("")}
      ${ezik}${cizik}
      <path d="M40 54 Q70 51 100 54 T160 54" fill="none" stroke="#c0262d" stroke-width="4" stroke-linecap="round"/>
      ${dugum}
      <rect x="50" y="150" width="100" height="78" rx="8" fill="#f3e6c4" stroke="#b7975a" stroke-width="1.5"/>
      <ellipse cx="90" cy="178" rx="9" ry="13" fill="#cfe6f3" opacity=".9" transform="rotate(-25 90 178)"/>
      <ellipse cx="106" cy="177" rx="9" ry="13" fill="#cfe6f3" opacity=".9" transform="rotate(25 106 177)"/>
      <ellipse cx="98" cy="194" rx="18" ry="11" fill="#e8b830" stroke="#3a2a12" stroke-width="1.4"/>
      <rect x="90" y="184" width="4" height="21" fill="#3a2a12"/><rect x="100" y="184" width="4" height="21" fill="#3a2a12"/>
      <circle cx="119" cy="193" r="6.5" fill="#3a2a12"/>
      <path d="M124 188 L130 182 M124 196 L130 200" stroke="#3a2a12" stroke-width="1.3"/>
      ${vurgu}
    </svg>`;
  }
  const CIZIM = { kavanoz: { svg: kavanozSVG, bak: KAVANOZ_BAK } };

  function bitti(st, k) { return k.parcalar.every((p) => st.c && st.c[p.id]); }

  EK.farkbul = {
    ad: "Karşılaştırma",
    notGizle(id, k, api) { return !bitti(api.durum(id), k); },
    html(id, k, api) {
      const st = api.durum(id); st.c = st.c || {};
      const cz = CIZIM[k.cizim] || CIZIM.kavanoz, e = api.esc;
      const say = k.parcalar.filter((p) => st.c[p.id]).length;
      const farkSay = k.parcalar.filter((p) => p.fark).length;
      const bulunan = k.parcalar.filter((p) => p.fark && st.c[p.id]).length;
      return `<div class="fb" id="fb-${id}">
        <p class="fb-ust">${e(k.ust || "")}</p>
        <div class="fb-ikili">
          <figure class="fb-foto"><div class="fb-cerceve">${cz.svg(k.sol.varyant, cz.bak.tum, id, true)}</div><figcaption>${e(k.sol.etiket)}</figcaption></figure>
          <figure class="fb-foto"><div class="fb-cerceve">${cz.svg(k.sag.varyant, cz.bak.tum, id, true)}</div><figcaption>${e(k.sag.etiket)}</figcaption></figure>
        </div>
        <div class="fb-sayac" id="fbSayac">Karşılaştırılan: <b>${say} / ${k.parcalar.length}</b> · Bulunan fark: <b>${bulunan} / ${farkSay}</b></div>
        <div class="fb-parcalar">${k.parcalar.map((p) => `<button class="fb-parca ${st.c[p.id] ? "tamam" : ""}" data-parca="${p.id}">
            <span class="fb-durum">${st.c[p.id] ? (p.fark ? "≠" : "=") : "?"}</span><span>${e(p.ad)}</span></button>`).join("")}</div>
        <div class="fb-detay" id="fbDetay" hidden></div>
      </div>`;
    },
    kur(id, k, api) {
      const kok = api.$("#fb-" + id); if (!kok) return;
      const st = api.durum(id); st.c = st.c || {};
      const cz = CIZIM[k.cizim] || CIZIM.kavanoz, e = api.esc;
      const detay = kok.querySelector("#fbDetay");
      function sayacYaz() {
        const say = k.parcalar.filter((p) => st.c[p.id]).length;
        const farkSay = k.parcalar.filter((p) => p.fark).length;
        const bulunan = k.parcalar.filter((p) => p.fark && st.c[p.id]).length;
        kok.querySelector("#fbSayac").innerHTML = `Karşılaştırılan: <b>${say} / ${k.parcalar.length}</b> · Bulunan fark: <b>${bulunan} / ${farkSay}</b>`;
      }
      function sec(pid) {
        const p = k.parcalar.find((x) => x.id === pid); if (!p) return;
        kok.querySelectorAll(".fb-parca").forEach((b) => b.classList.toggle("secili", b.dataset.parca === pid));
        kok.querySelectorAll(".fb-bolge").forEach((r) => r.classList.toggle("acik", r.dataset.fbParca === pid));
        const cevap = st.c[pid];
        detay.hidden = false;
        detay.innerHTML = `<div class="fb-d-baslik">${e(p.ad)} · büyütülmüş</div>
          <div class="fb-d-ikili">
            <figure><div class="fb-d-resim">${cz.svg(k.sol.varyant, cz.bak[pid] || cz.bak.tum, id, false)}</div><figcaption>${e(k.sol.etiket)}</figcaption></figure>
            <figure><div class="fb-d-resim">${cz.svg(k.sag.varyant, cz.bak[pid] || cz.bak.tum, id, false)}</div><figcaption>${e(k.sag.etiket)}</figcaption></figure>
          </div>
          ${cevap ? `<div class="fb-aciklama dogru"><b>${p.fark ? "Farklı!" : "Aynı."}</b> Solda: ${e(p.solT)} Sağda: ${e(p.sagT)}</div>`
            : `<div class="fb-karar"><button class="fb-k" data-karar="ayni">= Aynı</button><button class="fb-k" data-karar="farkli">≠ Farklı</button></div><div class="fb-aciklama" id="fbGeri"></div>`}`;
        detay.querySelectorAll("[data-karar]").forEach((b) => b.addEventListener("click", () => karar(p, b.dataset.karar)));
        requestAnimationFrame(() => { const r = detay.getBoundingClientRect(); if (r.bottom > innerHeight || r.top < 0) detay.scrollIntoView({ behavior: "smooth", block: "nearest" }); });
      }
      function karar(p, c) {
        const dogru = (c === "farkli") === !!p.fark;
        if (!dogru) {
          const g = detay.querySelector("#fbGeri");
          g.className = "fb-aciklama yanlis"; g.textContent = "Bir daha bak: büyütülmüş iki resmi yan yana, köşe köşe karşılaştır.";
          detay.classList.remove("titre"); void detay.offsetWidth; detay.classList.add("titre");
          api.Ses && api.Ses.tik && api.Ses.tik(220, .08, .05);
          return;
        }
        st.c[p.id] = c; api.kaydet();
        api.Ses && api.Ses.tik && api.Ses.tik(p.fark ? 900 : 650, .06, .06);
        const b = kok.querySelector(`.fb-parca[data-parca="${p.id}"]`);
        if (b) { b.classList.add("tamam"); b.querySelector(".fb-durum").textContent = p.fark ? "≠" : "="; }
        sayacYaz(); sec(p.id);
        if (bitti(st, k) && !st.tamam) {
          st.tamam = true; api.kaydet();
          api.bildir(k.bitti || "🔍 Karşılaştırma tamam!");
          if (k.not && !document.getElementById("mNot")) {
            const n = document.createElement("div"); n.className = "m-not fb-acilan"; n.id = "mNot"; n.textContent = k.not;
            kok.after(n); setTimeout(() => n.scrollIntoView({ behavior: "smooth", block: "nearest" }), 250);
          }
        }
      }
      kok.querySelectorAll(".fb-parca").forEach((b) => b.addEventListener("click", () => sec(b.dataset.parca)));
      kok.querySelectorAll(".fb-bolge").forEach((r) => r.addEventListener("click", () => sec(r.dataset.fbParca)));
    }
  };
})();
