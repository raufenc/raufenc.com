/* Vaka 15 eklentileri — window.DELIL_TURLERI
   "v15_kok":   on beş taş kelime. Çocuk akrabaları aynı rafa dizer, sonra rafın değişmeyen üç harfini kendisi bulur. Eksik kelime orada tamamlanır.
   "v15_ebced": son sözün beş harfini çizelgede bulur, sayılarını toplar, yılı kurar.
   Harfler: _yapim/araclar15/harf_denet.py ile doğrulanır. Yazı tipi: ek15.css içinde gömülü Amiri Bold alt kümesi (SIL OFL). */
(function () {
  const EK = window.DELIL_TURLERI = window.DELIL_TURLERI || {};
  /* id, Arapça yazılış, okunuş, anlam, harfler, kök */
  const KELIME = [
    ["kitap", "كتاب", "kitap", "yazılmış sayfalar", "ك ت ا ب", 0],
    ["emin", "أمين", "emin", "güvenilen", "أ م ي ن", 2],
    ["alim", "عالم", "âlim", "bilen", "ع ا ل م", 3],
    ["vakif", "وقف", "vakıf", "bağışlanmış mal", "و ق ف", 1],
    ["mektup", "مكتوب", "mektup", "yazılan", "م ك ت و ب", 0],
    ["son", "", "?", "", "خ ي ر ا ت", 4],
    ["muallim", "معلم", "muallim", "öğreten", "م ع ل م", 3],
    ["mevkuf", "موقوف", "mevkuf", "?", "م و ق و ف", 1],
    ["katip", "كاتب", "kâtip", "yazan", "ك ا ت ب", 0],
    ["emanet", "أمانة", "emanet", "emin olana bırakılan", "أ م ا ن ة", 2],
    ["ilim", "علم", "ilim", "bilgi", "ع ل م", 3],
    ["hayir", "خير", "hayır", "iyilik", "خ ي ر", 4],
    ["mektep", "مكتب", "mektep", "yazı öğrenilen yer", "م ك ت ب", 0],
    ["vakif2", "واقف", "vâkıf", "vakfeden", "و ا ق ف", 1],
    ["malum", "معلوم", "malum", "bilinen", "م ع ل و م", 3]
  ].map(([id, ar, tr, an, h, kok]) => ({ id, ar, tr, an, h: h.split(" "), kok }));
  const KOK = [["ك ت ب", "K-T-B"], ["و ق ف", "V-K-F"], ["أ م ن", "E-M-N"], ["ع ل م", "Ayn-L-M"], ["خ ي ر", "H-Y-R"]].map(([h, ad]) => ({ h: h.split(" "), ad }));
  const RAF = [4, 4, 3, 2, 2], bul = (id) => KELIME.find((w) => w.id === id);
  const KIRIK = `<span class="v15-kirik" dir="rtl"><b>خيـ</b><i></i><b>ـات</b></span>`;
  window.V15 = { KELIME, KOK };

  /* ortak sürükleme: taş kalkar, parmakla gider, bırakılınca hedefi söyler */
  function surukle(kok, sec, hedef, birak, engel) {
    let t = null;
    kok.addEventListener("pointerdown", (e) => { const b = e.target.closest(sec); if (!b || engel()) return; e.preventDefault(); t = { b, x: e.clientX, y: e.clientY, g: null }; try { kok.setPointerCapture(e.pointerId); } catch (x) {} });
    const altta = (e) => { const el = document.elementFromPoint(e.clientX, e.clientY); return el && kok.contains(el) ? el.closest(hedef) : null; };
    kok.addEventListener("pointermove", (e) => {
      if (!t) return;
      if (!t.g) { if (Math.hypot(e.clientX - t.x, e.clientY - t.y) < 8) return; const r = t.b.getBoundingClientRect(); t.g = t.b.cloneNode(true); t.g.classList.add("v15-ucan"); t.g.style.width = r.width + "px"; t.g.style.height = r.height + "px"; document.body.appendChild(t.g); t.b.classList.add("gitti"); }
      t.g.style.left = e.clientX + "px"; t.g.style.top = e.clientY + "px"; const h = altta(e);
      kok.querySelectorAll(".ustu").forEach((q) => q !== h && q.classList.remove("ustu")); if (h) h.classList.add("ustu");
    });
    const bitir = (e, iptal) => { if (!t) return; const s = t; t = null; const h = iptal ? null : altta(e); if (s.g) s.g.remove(); s.b.classList.remove("gitti"); kok.querySelectorAll(".ustu").forEach((q) => q.classList.remove("ustu")); if (!iptal) birak(s.b, s.g ? h : null, !s.g); };
    kok.addEventListener("pointerup", (e) => bitir(e)); kok.addEventListener("pointercancel", (e) => bitir(e, true));
  }

  /* ================= KÖK ================= */
  EK.v15_kok = {
    ad: "Kelime rafları",
    notGizle(id, k, api) { return !api.durum(id).ok; },
    html(id) { return `<div class="v15k" id="v15k_${id}"></div>`; },
    kur(id, k, api) {
      const { $, esc, Ses, kaydet, bildir } = api, s = api.durum(id), kok = $("#v15k_" + id);
      if (!s.r) Object.assign(s, { r: RAF.map(() => []), b: RAF.map(() => []), t: RAF.map(() => false) });
      let secili = null, acik = -1, soz = "", yok = [], salla = -1;
      const yerde = () => KELIME.filter((w) => !s.r.some((r) => r.includes(w.id)));
      const akraba = (i) => s.r[i].length === RAF[i] && s.r[i].every((q) => bul(q).kok === bul(s.r[i][0]).kok);
      const sayi = (n) => KELIME.filter((w) => w.kok === n).length;
      const yazi = (w, tam) => w.id !== "son" ? `<b dir="rtl">${w.ar}</b><small>${esc(w.tr)}</small>` : tam ? `<b dir="rtl">خيرات</b><small>hayrat</small>` : `${KIRIK}<small>son söz: ?</small>`;
      const tas = (w, i) => { const tam = i >= 0 && s.t[i]; return `<button type="button" class="v15-tas ${secili === w.id ? "sec" : ""} ${tam ? "tamam" : ""}" data-t="${w.id}" aria-label="${esc(w.id === "son" ? "Kırık kelime" : w.tr)}">${yazi(w, tam)}${tam ? `<em>${esc(w.id === "son" ? "hayır için yapılan" : w.an)}</em>` : `<span class="v15-harf" dir="rtl">${w.h.map((h) => w.id === "son" && h === "ر" ? "<i>·</i>" : `<i>${h}</i>`).join("")}</span>`}</button>`; };
      function koy(id2, i) {
        if (i >= 0 && (s.t[i] || s.r[i].length >= RAF[i] && !s.r[i].includes(id2))) { Ses.tik(260, .06, .05); soz = s.t[i] ? "O rafın ailesi tamam." : "O raf dolu. Önce birini geri al."; return ciz(); }
        s.r = s.r.map((r) => r.filter((q) => q !== id2)); if (i >= 0) s.r[i].push(id2);
        s.b = s.b.map((b, j) => s.t[j] ? b : []); secili = null; acik = -1; soz = ""; yok = []; Ses.tik(i >= 0 ? 880 : 560, .06, .06); kaydet(true); bak(i); ciz();
      }
      function bak(i) {
        if (i < 0 || s.r[i].length < RAF[i]) return;
        if (!akraba(i)) { soz = "Raf doldu, ama hepsi aynı aileden değil. Altlarındaki harfleri karşılaştır."; salla = i; Ses.tik(300, .1, .06); return; }
        if (sayi(bul(s.r[i][0]).kok) !== RAF[i]) { soz = "Bunlar akraba! Ama dışarıda kalan akrabaları var. Daha geniş bir raf seç."; salla = i; return; }
        acik = i; Ses.tik(1100, .1, .07);
      }
      function harf(h) {
        const i = acik, ws = s.r[i].map(bul), n = ws[0].kok; if (s.b[i].includes(h)) return;
        const olmayan = ws.filter((w) => !w.h.includes(h));
        if (olmayan.length) { yok = olmayan.map((w) => w.id); soz = `<b dir="rtl" class="v15-ar">${h}</b> harfi ${olmayan.map((w) => `“${esc(w.tr)}”`).join(", ")} ${olmayan.length > 1 ? "kelimelerinde" : "kelimesinde"} yok.`; Ses.tik(320, .08, .06); return ciz(); }
        yok = []; s.b[i].push(h); soz = ws.some((w) => w.id === "son") && h === "ر" ? "Bu harf kırık yere cuk oturdu!" : ""; Ses.tik(980 + 140 * s.b[i].length, .1, .07); kaydet(true);
        if (s.b[i].length < 3) return ciz();
        s.t[i] = true; s.b[i] = KOK[n].h.slice(); Ses.basari(); kaydet(); soz = n === 4 ? "Son söz tamamlandı: HAYRAT!" : `Bu ailenin kökü: ${KOK[n].ad}`; acik = -1;
        if (s.t.every(Boolean) && !s.ok) { s.ok = true; kaydet(); bildir("🧩 Beş aile de kavuştu!"); }
        /* harfi bulunmamış dolu bir raf kaldıysa onu aç */
        if (!s.ok) { const j = RAF.findIndex((_, q) => !s.t[q] && akraba(q) && sayi(bul(s.r[q][0]).kok) === RAF[q]); if (j >= 0) acik = j; }
        ciz();
      }
      function sol() {
        if (acik >= 0) {
          const ws = s.r[acik].map(bul), b = s.b[acik];
          return `<div class="v15-pan"><p class="v15-bas">${esc(k.ustHarf)}</p>${ws.map((w) => `<div class="v15-sat ${yok.includes(w.id) ? "yok" : ""}"><span class="v15-ad">${esc(w.id === "son" ? "son söz" : w.tr)}</span><span class="v15-dizi" dir="rtl">${w.h.map((h) => w.id === "son" && h === "ر" && !b.includes("ر") ? `<i class="v15-bos">?</i>` : `<button type="button" data-h="${h}" class="${b.includes(h) ? "ortak" : ""}">${h}</button>`).join("")}</span></div>`).join("")}
            <div class="v15-kokler" dir="rtl">${[0, 1, 2].map((i) => `<i class="${b[i] ? "dolu" : ""}">${b[i] || ""}</i>`).join("")}</div></div>`;
        }
        if (s.ok) return `<div class="v15-pan son"><p class="v15-bas">Aynı kalıp, başka kök:</p><table>${[["K-T-B", "kâtip", "yazan", "mektup", "yazılan"], ["Ayn-L-M", "âlim", "bilen", "malum", "bilinen"], ["V-K-F", "vâkıf", "vakfeden", "mevkuf", "?"]].map((r) => `<tr><th>${r[0]}</th><td><b>${r[1]}</b>${r[2]}</td><td><b>${r[3]}</b>${r[4]}</td></tr>`).join("")}</table><p class="v15-kitabe">Kitabenin beşinci satırı:<b dir="rtl">خيرات</b><span>HAYRAT</span></p></div>`;
        const y = yerde(); return `<div class="v15-tepsi" data-raf="-1">${y.map((w) => tas(w, -1)).join("") || `<p>Bütün taşlar raflarda.</p>`}</div>`;
      }
      function ciz() {
        const sy = salla; salla = -1;
        kok.innerHTML = `<p class="m-alt v15-ust">${esc(k.ust)}</p><div class="v15-iki"><div class="v15-sol">${sol()}</div><div class="v15-raflar">${RAF.map((n, i) => { const t = s.t[i], kk = t ? KOK[bul(s.r[i][0]).kok] : null; return `<div class="v15-raf ${t ? "tamam" : ""} ${acik === i ? "acik" : ""} ${sy === i ? "salla" : ""}" data-raf="${i}" data-n="${n}">${s.r[i].map((q) => tas(bul(q), i)).join("")}${Array.from({ length: n - s.r[i].length }, () => `<span class="v15-yuva"></span>`).join("")}${t ? `<span class="v15-kok"><b dir="rtl">${kk.h.join(" ")}</b><small>${kk.ad}</small></span>` : ""}</div>`; }).join("")}</div></div>
          <p class="v15-soz" aria-live="polite">${soz || (s.ok ? "Beş kök, beş aile." : acik >= 0 ? "Bir harfe dokun." : "Taşı parmağınla rafa çek. Ya da önce taşa, sonra rafa dokun.")}</p>`;
        if (s.ok && k.not && !$("#mNot")) kok.insertAdjacentHTML("afterend", `<div class="m-not" id="mNot">${esc(k.not)}</div>`);
      }
      const rafi = (el) => { const r = el && el.closest("[data-raf]"); return r ? +r.dataset.raf : null; };
      surukle(kok, ".v15-tas:not(.tamam)", "[data-raf]", (b, h, dokunus) => {
        const q = b.dataset.t, simdi = s.r.findIndex((r) => r.includes(q));
        if (dokunus) {
          if (secili && secili !== q && simdi >= 0) return koy(secili, simdi);
          if (simdi >= 0) { if (simdi === acik) return; return koy(q, -1); }
          secili = secili === q ? null : q; Ses.tik(700, .04, .05); return ciz();
        }
        const i = rafi(h); if (i === null || i === simdi) return ciz(); koy(q, i);
      }, () => s.ok);
      kok.addEventListener("click", (e) => {
        const h = e.target.closest("[data-h]"); if (h) return harf(h.dataset.h);
        if (s.ok || e.target.closest(".v15-tas")) return;
        const i = rafi(e.target); if (i === null || i < 0) return;
        if (secili) return koy(secili, i);
        if (!s.t[i] && s.r[i].length === RAF[i]) { bak(i); ciz(); }
      });
      const j = RAF.findIndex((_, q) => !s.t[q] && akraba(q) && sayi(bul(s.r[q][0]).kok) === RAF[q]); if (j >= 0) acik = j;
      ciz();
    }
  };

  /* ================= EBCED ================= */
  const EBCED = "ا1 ب2 ج3 د4 ه5 و6 ز7 ح8 ط9 ي10 ك20 ل30 م40 ن50 س60 ع70 ف80 ص90 ق100 ر200 ش300 ت400 ث500 خ600 ذ700 ض800 ظ900 غ1000".split(" ").map((x) => [x[0], +x.slice(1)]);
  const AD = { "خ": "hı", "ي": "ye", "ر": "rı", "ا": "elif", "ت": "te" }, SOZ = ["خ", "ي", "ر", "ا", "ت"], degeri = (h) => EBCED.find((x) => x[0] === h)[1];
  window.V15.EBCED = EBCED;
  EK.v15_ebced = {
    ad: "Harf çizelgesi",
    notGizle(id, k, api) { return !api.durum(id).ok; },
    html(id) { return `<div class="v15e" id="v15e_${id}"></div>`; },
    kur(id, k, api) {
      const { $, esc, Ses, kaydet, bildir } = api, s = api.durum(id), kok = $("#v15e_" + id);
      if (!s.c) Object.assign(s, { c: {}, y: [0, 0, 0, 0] });
      let sec = SOZ.findIndex((h) => !s.c[h]), soz = "", yanlis = "";
      const bitti = () => SOZ.every((h) => s.c[h]);
      function dene(h) {
        if (sec < 0) return; const a = SOZ[sec];
        if (h !== a) { yanlis = h; soz = `Çizelgede dokunduğun harf <b dir="rtl" class="v15-ar">${h}</b>, aradığın ise <b dir="rtl" class="v15-ar">${a}</b>. Çizgisine, noktalarına bak.`; Ses.tik(320, .08, .06); return ciz(); }
        s.c[a] = true; yanlis = ""; soz = ""; Ses.tik(1000, .1, .07); sec = SOZ.findIndex((q) => !s.c[q]); kaydet(true); ciz();
      }
      function topla() {
        const v = +s.y.join(""), t = SOZ.reduce((p, h) => p + degeri(h), 0);
        if (v !== t) { soz = v > t ? "Kurduğun yıl, taşların toplamından büyük. Bir daha topla." : "Kurduğun yıl, taşların toplamından küçük. Unuttuğun bir taş var mı?"; Ses.tik(320, .08, .06); return ciz(); }
        s.ok = true; soz = ""; Ses.basari(); kaydet(); bildir("🔢 Taşın yılı çıktı!"); ciz();
      }
      function ciz() {
        const b = bitti();
        kok.innerHTML = `<p class="m-alt v15-ust">${esc(b && !s.ok ? k.ustTop : k.ust)}</p><div class="v15e-iki">
          <div class="v15e-ciz ${b ? "sonuk" : ""}"><p>Zehra Teyze'nin harf çizelgesi</p><div dir="rtl">${EBCED.map(([h, n]) => `<button type="button" data-e="${h}" class="${s.c[h] ? "bulundu" : ""} ${yanlis === h ? "yanlis" : ""}" ${b ? "disabled" : ""}><b>${h}</b><small dir="ltr">${n}</small></button>`).join("")}</div></div>
          <div class="v15e-sag"><div class="v15e-tas"><b dir="rtl">خيرات</b><small>HAYRAT</small></div>
          <div class="v15e-harf" dir="rtl">${SOZ.map((h, i) => `<button type="button" data-i="${i}" class="${i === sec ? "sec" : ""} ${s.c[h] ? "tamam" : ""}"><b>${h}</b><i>${AD[h]}</i><small dir="ltr">${s.c[h] ? degeri(h) : "?"}</small></button>`).join("")}</div>
          ${s.ok ? `<div class="v15e-son"><b>1211</b><span>hicrî yıl</span><em>milâdî 1796–97</em></div>` : b ? `<div class="v15e-yil">${s.y.map((n, i) => `<div><button type="button" data-y="${i}" data-d="1" aria-label="Artır">▲</button><b>${n}</b><button type="button" data-y="${i}" data-d="-1" aria-label="Azalt">▼</button></div>`).join("")}<button type="button" class="dugme altin" id="v15Topla">Yıl bu!</button></div>` : ""}
          <p class="v15-soz" aria-live="polite">${soz || (s.ok ? "Kitabeyi yazan, yılı tek kelimenin içine saklamış." : b ? "Oklarla dört haneyi kur." : `Şimdi sıra şunda: <b dir="rtl" class="v15-ar">${SOZ[sec]}</b>`)}</p></div></div>`;
        if (s.ok && k.not && !$("#mNot")) kok.insertAdjacentHTML("afterend", `<div class="m-not" id="mNot">${esc(k.not)}</div>`);
      }
      kok.addEventListener("click", (e) => {
        if (s.ok) return;
        const c = e.target.closest("[data-e]"); if (c) return dene(c.dataset.e);
        const y = e.target.closest("[data-y]"); if (y) { const i = +y.dataset.y; s.y[i] = (s.y[i] + +y.dataset.d + 10) % 10; soz = ""; Ses.tik(760, .04, .05); kaydet(true); return ciz(); }
        if (e.target.closest("#v15Topla")) topla();
      });
      surukle(kok, ".v15e-harf button:not(.tamam)", "[data-e]", (b, h) => { sec = +b.dataset.i; yanlis = ""; soz = ""; if (h) dene(h.dataset.e); else { Ses.tik(700, .04, .05); ciz(); } }, () => s.ok || bitti());
      ciz();
    }
  };
})();
