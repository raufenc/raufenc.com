/* Vaka 7 eklenti bulmacaları — window.DELIL_TURLERI
   "v7_fisilti": aynı sözün beş kişideki hâli; her satırda, üst satırda olmayan sözlere dokun, sözün nasıl büyüdüğünü gör.
   "v7_zincir": kişi kartlarını "kimden duydum" sırasına diz; sonra her kişiye üç soru sor, mührünü bas. Tutmayan halka kopar. */
(function () {
  const EK = window.DELIL_TURLERI = window.DELIL_TURLERI || {};

  /* ================= FISILTI ================= */
  EK.v7_fisilti = {
    ad: "Sözün yolu",
    notGizle(id, k, api) { return !api.durum(id).ok; },

    html(id, k, api) {
      return `<div class="v7f" id="v7f_${id}"><p class="m-alt">${api.esc(k.ust)}</p>
        <div class="v7f-liste" id="v7fListe"></div><div class="v7f-mesaj" id="v7fMesaj" aria-live="polite"></div></div>`;
    },

    kur(id, k, api) {
      const { $, $$, esc, img, V, Ses, kaydet, bildir } = api;
      const s = api.durum(id); if (!s.b) s.b = {};          // s.b["satır:kelime"] = true (bulunan yeni sözler)
      const kok = $("#v7f_" + id);
      const yeniler = (i) => k.satirlar[i].kelime.map((w, j) => (w[1] === 1 ? j : -1)).filter((j) => j >= 0);
      const bulunan = (i) => yeniler(i).filter((j) => s.b[i + ":" + j]).length;
      const tamam = (i) => bulunan(i) === yeniler(i).length;
      const acik = () => { let n = 1; while (n < k.satirlar.length && tamam(n)) n++; return n; };  // şu an çalışılan satır
      function ciz() {
        const a = acik(), son = k.satirlar.length;
        $("#v7fListe").innerHTML = k.satirlar.map((r, i) => {
          if (i > a) return `<div class="v7f-satir kapali"><span class="v7f-yuz bos">?</span><div class="v7f-soz">…</div></div>`;
          const ks = V.kisiler[r.kim], boy = [14, 24, 34, 46, 60][i];
          return `<div class="v7f-satir ${i === a ? "su-an" : "bitti"}" data-satir="${i}">
            <img class="v7f-yuz" src="${img(ks.portre)}" alt="">
            <div class="v7f-soz"><small><b>${esc(ks.ad)}</b> · ${esc(r.ne)}</small>
              <div class="v7f-kelimeler">${r.kelime.map((w, j) => {
                const b = s.b[i + ":" + j];
                return i === 0 || i !== a ? `<span class="v7f-k ${b ? "yeni" : ""}">${esc(w[0])}</span>` : `<button type="button" class="v7f-k ${b ? "yeni" : ""}" data-k="${j}">${esc(w[0])}</button>`;
              }).join("")}</div></div>
            <div class="v7f-top" aria-hidden="true"><i style="width:${boy}px;height:${boy}px"></i></div>
            ${i === a && i < son ? `<div class="v7f-say">${bulunan(i)} / ${yeniler(i).length}</div>` : i === 0 ? `<div class="v7f-say ilk">ilk söz</div>` : `<div class="v7f-say iyi">✔</div>`}</div>`;
        }).join("");
        $$("[data-k]", kok).forEach((b) => b.addEventListener("click", () => dokun(a, +b.dataset.k, b)));
        if (a >= son) {
          kok.classList.add("cozuldu");
          $("#v7fMesaj").className = "v7f-mesaj iyi";
          $("#v7fMesaj").innerHTML = `<b>İlk söz:</b> “${esc(k.satirlar[0].kelime.map((w) => w[0]).join(" "))}”<br><b>Son söz:</b> “${esc(k.satirlar[son - 1].kelime.map((w) => w[0]).join(" "))}”`;
          if (k.not && !$("#mNot")) kok.insertAdjacentHTML("afterend", `<div class="m-not" id="mNot">${esc(k.not)}</div>`);
        }
      }
      function dokun(i, j, b) {
        const w = k.satirlar[i].kelime[j], m = $("#v7fMesaj");
        if (s.b[i + ":" + j]) return;
        if (w[1] !== 1) {
          b.classList.remove("titre"); void b.offsetWidth; b.classList.add("titre"); Ses.tik(300, .06, .05);
          m.className = "v7f-mesaj"; m.textContent = `“${w[0].replace(/[.,]/g, "")}” üst satırda da var. Orada hiç olmayan sözü ara.`;
          return;
        }
        s.b[i + ":" + j] = true; m.textContent = ""; Ses.tik(700 + i * 120, .08, .07);
        const bitti = acik() >= k.satirlar.length;
        if (bitti && !s.ok) { s.ok = true; Ses.basari(); bildir("👂 Sözün nasıl büyüdüğünü gördün!"); }
        kaydet(); ciz();
      }
      ciz();
    }
  };

  /* ================= ZİNCİR ================= */
  const G = 860, Y = 268;
  /* yuvalar: sağdan (müdire) sola doğru; ust kol üç, alt kol iki kişi */
  const YUVA = {
    kok:  { x: 62,  y: 134 }, bas: { x: 200, y: 134 },
    u1:   { x: 350, y: 66 },  u2: { x: 484, y: 66 }, u3: { x: 618, y: 66 },
    a1:   { x: 416, y: 202 }, a2: { x: 568, y: 202 }, son: { x: 786, y: 134 }
  };
  const BAG = [["kok", "bas"], ["bas", "u1"], ["u1", "u2"], ["u2", "u3"], ["u3", "son"], ["bas", "a1"], ["a1", "a2"], ["a2", "son"]];
  const SIRA = ["u3", "u2", "u1", "a2", "a1", "bas"];   // mühür sırası

  function halkalar(p, q, durum) {   // iki yuva arasına zincir çizer
    const dx = q.x - p.x, dy = q.y - p.y, L = Math.hypot(dx, dy), aci = Math.atan2(dy, dx) * 180 / Math.PI;
    const b = 48, e = L - 48, n = Math.max(2, Math.round((e - b) / 17)), ad = (e - b) / n;
    let h = "";
    for (let i = 0; i < n; i++) {
      const m = (n - 1) / 2, kopuk = durum === "kopuk";
      if (kopuk && Math.abs(i - m) < 0.6) continue;
      const kay = kopuk ? (6 - Math.min(5, Math.abs(i - m))) * 2.4 : 0;
      h += i % 2 ? `<rect x="${b + ad * i - 1}" y="${-2.4 + kay}" width="${ad + 2}" height="4.8" rx="2.4"/>` : `<ellipse cx="${b + ad * (i + .5)}" cy="${kay}" rx="${ad / 2 + 2.5}" ry="6"/>`;
    }
    return `<g class="v7z-bag ${durum}" transform="translate(${p.x} ${p.y}) rotate(${aci})">${h}</g>`;
  }

  EK.v7_zincir = {
    ad: "Haber zinciri",
    notGizle(id, k, api) { return !api.durum(id).ok; },

    html(id, k, api) {
      return `<div class="v7z" id="v7z_${id}"><p class="m-alt" id="v7zUst"></p>
        <div class="v7z-kap"><div class="v7z-tahta" id="v7zTahta"></div></div>
        <div class="v7z-alt" id="v7zAlt" aria-live="polite"></div></div>`;
    },

    kur(id, k, api) {
      const { $, $$, esc, img, V, Ses, kaydet, bildir } = api;
      const s = api.durum(id), kok = $("#v7z_" + id);
      if (!s.y) s.y = {};           // yuva -> kişi
      if (!s.m) s.m = [{}, {}, {}]; // üç soru: kişi -> true/false
      if (s.tur === undefined) s.tur = -1;   // -1 dizme, 0..2 mühür turları, 3 bitti
      let secili = null, bakilan = null, uyari = "";
      const kisi = (y) => y === "son" ? k.son : s.y[y];
      const kart = (kid) => k.kartlar[kid];
      const tutar = (p, q) => { const a = kisi(p), b = kisi(q); if (!a || !b) return ""; return b === k.son ? (kart(a).kime === k.son ? "sag" : "gevsek") : (kart(b).kimden === a ? "sag" : "gevsek"); };
      const dizili = () => BAG.every(([p, q]) => tutar(p, q) === "sag");

      function bagDurum(p, q) {
        const t = tutar(p, q); if (!t) return "bos";
        if (s.tur > 0 && p === "kok") return "kopuk";
        return t;
      }
      function kartHTML(kid, ek = "") {
        const x = V.kisiler[kid];
        const muhur = s.tur >= 0 && s.y && k.kartlar[kid] && kid !== k.kokKisi ? `<span class="v7z-muhurler">${[0, 1, 2].map((t) => { const v = s.m[t][kid]; const goster = t < s.tur || (t === s.tur); return `<i class="${goster && v === true ? "var" : goster && v === false ? "yok" : ""}">${goster && v === true ? "✔" : goster && v === false ? "✖" : ""}</i>`; }).join("")}</span>` : "";
        return `<img src="${img(x.portre)}" alt=""><b>${esc(k.kisaAd[kid] || x.ad)}</b>${muhur}${ek}`;
      }
      function tahta() {
        const sv = BAG.map(([p, q]) => halkalar(YUVA[p], YUVA[q], bagDurum(p, q))).join("");
        $("#v7zTahta").innerHTML = `<svg viewBox="0 0 ${G} ${Y}" aria-hidden="true">${sv}</svg>` + Object.keys(YUVA).map((y) => {
          const kid = kisi(y), p = YUVA[y];
          const c = ["v7z-yuva"]; if (kid) c.push("dolu"); if (y === "son") c.push("sabit"); if (y === "kok" && s.tur > 0) c.push("dustu");
          if (s.tur >= 0 && s.tur < 3 && kid && kid === bakilan) c.push("bakilan");
          return `<button type="button" class="${c.join(" ")}" data-yuva="${y}" style="left:${p.x / G * 100}%;top:${p.y / Y * 100}%" aria-label="${kid ? esc(V.kisiler[kid].ad) : "boş yer"}">${kid ? kartHTML(kid) : "<span>?</span>"}</button>`;
        }).join("");
        $$("[data-yuva]", kok).forEach((b) => b.addEventListener("click", () => yuvaTik(b.dataset.yuva)));
      }

      /* --- 1. dizme --- */
      function yuvaTik(y) {
        if (s.tur >= 0) { if (s.tur < 3 && SIRA.includes(y)) { bakilan = s.y[y]; uyari = ""; ciz(); } return; }
        if (y === "son") { secili = null; bakilan = k.son; ciz(); return; }
        if (s.y[y] && !secili) { bakilan = s.y[y]; delete s.y[y]; Ses.tik(420, .05, .05); kaydet(); ciz(); return; }
        if (!secili) { uyari = "Önce aşağıdan bir kart seç, sonra yerine dokun."; ciz(); return; }
        s.y[y] = secili; bakilan = secili; secili = null; uyari = "";
        const kopan = BAG.filter(([p, q]) => (p === y || q === y) && tutar(p, q) === "gevsek").length;
        kopan ? Ses.tik(200, .12, .1) : Ses.tik(900, .06, .07);
        kaydet();
        if (dizili()) { Ses.basari(); bildir("⛓️ İki kol da yerine oturdu!"); setTimeout(() => { s.tur = 0; bakilan = s.y[SIRA[0]]; kaydet(); ciz(); }, 900); }
        ciz();
      }
      function dizAlt() {
        const bosta = Object.keys(k.kartlar).filter((x) => !Object.values(s.y).includes(x));
        const n = bakilan && (bakilan === k.son ? { not: k.sonNot } : kart(bakilan));
        $("#v7zAlt").innerHTML = `<div class="v7z-tepsi">${bosta.map((x) => `<button type="button" class="v7z-kart ${secili === x ? "secili" : ""}" data-kart="${x}">${kartHTML(x)}</button>`).join("")}</div>
          <div class="v7z-panel">${uyari ? `<p class="v7z-uyari">${esc(uyari)}</p>` : ""}${n ? `<p><b>${esc(V.kisiler[bakilan].ad)}:</b> ${esc(n.not)}</p>` : `<p>Bir karta dokun, ne dediğini oku.</p>`}</div>`;
        $$("[data-kart]", kok).forEach((b) => b.addEventListener("click", () => { const x = b.dataset.kart; secili = secili === x ? null : x; bakilan = x; uyari = ""; Ses.kagit(); ciz(); }));
      }

      /* --- 2. mühürler --- */
      const say = () => SIRA.filter((y) => s.m[s.tur][s.y[y]] !== undefined).length;
      function muhurAlt() {
        const t = k.sorular[s.tur], x = kart(bakilan);
        if (t.tek) return tekAlt(t, x);
        const v = s.m[s.tur][bakilan], ad = V.kisiler[bakilan].ad;
        $("#v7zAlt").innerHTML = `<div class="v7z-panel"><div class="v7z-soru"><i>${s.tur + 1}. mühür</i> ${esc(t.soru)}</div>
          <p><b>${esc(ad)}:</b> ${x.bak[s.tur].map((z) => `<span class="v7z-soz">${esc(z)}</span>`).join("")}</p>
          <div class="v7z-dugme"><button type="button" class="dugme kucuk evet ${v === true ? "secili" : ""}" data-m="1">✔ ${esc(t.evet)}</button><button type="button" class="dugme kucuk hayir ${v === false ? "secili" : ""}" data-m="0">✖ ${esc(t.hayir)}</button>
          <button type="button" class="dugme kucuk altin" id="v7zBas" ${say() < SIRA.length ? "disabled" : ""}>Mühürleri kontrol et (${say()}/${SIRA.length})</button></div>
          ${uyari ? `<p class="v7z-uyari">${esc(uyari)}</p>` : ""}</div>`;
        $$("[data-m]", kok).forEach((b) => b.addEventListener("click", () => {
          s.m[s.tur][bakilan] = b.dataset.m === "1"; uyari = ""; Ses.damga(); kaydet();
          const sira = SIRA.map((y) => s.y[y]), i = sira.indexOf(bakilan);
          const sonraki = [...sira.slice(i + 1), ...sira.slice(0, i)].find((z) => s.m[s.tur][z] === undefined);
          if (sonraki) bakilan = sonraki;
          ciz();
        }));
        $("#v7zBas").addEventListener("click", kontrol);
      }
      /* "tek" soru: altı kişiden yalnız biri ötekilerden ayrılır; oyuncu onu bulur, öbür mühürler kendiliğinden basılır */
      function tekAlt(t, x) {
        $("#v7zAlt").innerHTML = `<div class="v7z-panel"><div class="v7z-soru"><i>${s.tur + 1}. mühür</i> ${esc(t.soru)}</div>
          <p><b>${esc(V.kisiler[bakilan].ad)}:</b> ${x.bak[s.tur].map((z) => `<span class="v7z-soz">${esc(z)}</span>`).join("")}</p>
          <div class="v7z-dugme"><span class="v7z-yol">Tahtadaki kartlara dokun, sözlerini tek tek oku.</span><button type="button" class="dugme kucuk altin" id="v7zTek">${esc(t.tek.dugme)}</button></div>
          ${uyari ? `<p class="v7z-uyari">${esc(uyari)}</p>` : ""}</div>`;
        $("#v7zTek").addEventListener("click", () => {
          if (x.cevap[s.tur] !== t.tek.deger) { uyari = `${k.kisaAd[bakilan] || V.kisiler[bakilan].ad} değil. ${t.ipucu}`; Ses.hata(); ciz(); return; }
          SIRA.forEach((y) => { s.m[s.tur][s.y[y]] = kart(s.y[y]).cevap[s.tur]; }); Ses.damga(); kontrol();
        });
      }
      function kontrol() {
        const yanlis = SIRA.map((y) => s.y[y]).filter((z) => s.m[s.tur][z] !== kart(z).cevap[s.tur]);
        if (yanlis.length) {
          uyari = `${yanlis.length} mühür dosyandakilerle uyuşmuyor. ${k.sorular[s.tur].ipucu}`;
          bakilan = yanlis[0]; yanlis.forEach((z) => delete s.m[s.tur][z]); Ses.hata(); kaydet(); ciz(); return;
        }
        s.tur++; uyari = ""; bakilan = s.y[SIRA[0]];
        if (s.tur === 1) { Ses.damga(); bildir("⛓️ Bir halka koptu!"); } else Ses.basari();
        if (s.tur >= 3 && !s.ok) { s.ok = true; bildir("⛓️ Haberin zinciri çözüldü!"); }
        kaydet(); ciz();
      }
      function bitAlt() {
        $("#v7zAlt").innerHTML = `<div class="v7z-panel iyi"><p><b>Zincir tamam.</b> Üç mühür sırayla: ${k.sorular.map((q) => esc(q.kisa)).join(" · ")}</p></div>`;
        if (k.not && !$("#mNot")) kok.insertAdjacentHTML("afterend", `<div class="m-not" id="mNot">${esc(k.not)}</div>`);
      }
      function ciz() {
        $("#v7zUst").textContent = s.tur < 0 ? k.ust : s.tur < 3 ? k.ust2 : k.ust3;
        if (s.tur >= 0 && s.tur < 3 && (!bakilan || !SIRA.some((y) => s.y[y] === bakilan))) bakilan = s.y[SIRA.find((y) => s.m[s.tur][s.y[y]] === undefined) || SIRA[0]];
        tahta();
        s.tur < 0 ? dizAlt() : s.tur < 3 ? muhurAlt() : bitAlt();
        kok.classList.toggle("cozuldu", !!s.ok);
      }
      if (s.tur < 0 && dizili()) s.tur = 0;
      kaydet(); ciz();
    }
  };
})();
