/* Vaka 3 eklenti bulmacaları — window.DELIL_TURLERI
   "rota": deniz haritasında arama. 1) Geminin olay anındaki karesini bul.
   2) Sürüklenmeyi hesaba katıp Sahil Güvenlik botunu doğru kareye gönder. */
(function () {
  const EK = window.DELIL_TURLERI = window.DELIL_TURLERI || {};

  function harfler(k) { return k.sutun || ["A", "B", "C", "D", "E", "F", "G", "H"]; }

  EK.rota = {
    ad: "Harita",
    notGizle(id, k, api) { return (api.durum(id).adim || 1) < 3; },

    html(id, k, api) {
      const s = api.durum(id), H = harfler(k), n = k.satir || 6, esc = api.esc;
      let g = `<div class="rota-kose"><span>K</span>↑</div>` + H.map((h) => `<div class="rota-et">${h}</div>`).join("");
      for (let r = 1; r <= n; r++) {
        g += `<div class="rota-et">${r}</div>`;
        H.forEach((h) => {
          const c = h + r, kara = (k.kara || []).includes(c), yol = (k.yol || []).includes(c), nokta = (k.nokta || []).includes(c);
          g += `<button type="button" class="rota-h${kara ? " kara" : ""}${yol ? " yol" : ""}${nokta ? " nokta" : ""}${c === k.gemi ? " gemi" : ""}" data-hucre="${c}" aria-label="Kare ${c}"><i class="rota-ad">${c}</i></button>`;
        });
      }
      return `<div class="rota" id="rota_${id}">
        <div class="rota-ic">
          <div class="rota-sol">
            <div class="rota-ust">${esc(k.ust || "")}</div>
            <div class="rota-adim" id="rotaAdim"></div>
            <div class="rota-mesaj" id="rotaMesaj" aria-live="polite"></div>
            <div class="rota-dugmeler"><button type="button" class="dugme altin rota-gonder" id="rotaGonder" disabled>🚤 Botu bu kareye gönder</button></div>
          </div>
          <div class="rota-sag">
            <div class="rota-kap"><div class="rota-harita" style="--sut:${H.length}">${g}</div></div>
            <div class="rota-alt"><span>⛴️ geminin şimdiki yeri</span><span>┅ gece izlediği rota</span><span>▦ kara</span><span>1 kare = ${esc(k.olcek || "4 deniz mili")}</span></div>
          </div>
        </div>
        <div class="rota-sonuc" id="rotaSonuc"></div>
      </div>`;
    },

    kur(id, k, api) {
      const { $, $$, esc, img, Ses, kaydet, bildir } = api;
      const s = api.durum(id);
      if (!s.adim) s.adim = 1;
      const kok = $("#rota_" + id);
      const mesaj = (t, tur) => { const m = $("#rotaMesaj"); m.className = "rota-mesaj " + (tur || ""); m.innerHTML = t; };
      const hucre = (c) => kok.querySelector(`[data-hucre="${c}"]`);

      function ciz() {
        $$(".rota-h", kok).forEach((b) => b.classList.remove("secili", "dusme", "bulundu", "yanlis"));
        if (s.adim >= 2) hucre(k.dusme).classList.add("dusme");
        if (s.adim === 2 && s.sec) hucre(s.sec).classList.add("secili");
        if (s.adim >= 3) { hucre(k.hedef).classList.add("bulundu"); kok.classList.add("cozuldu"); }
        const a = $("#rotaAdim");
        if (s.adim === 1) a.innerHTML = `<b>1. ADIM</b> ${esc(k.adim1)}`;
        else if (s.adim === 2) a.innerHTML = `<b>2. ADIM</b> ${esc(k.adim2)}`;
        else a.innerHTML = `<b>✔ ÇÖZÜLDÜ</b> ${esc(k.bitti || "")}`;
        $("#rotaGonder").hidden = s.adim !== 2;
        $("#rotaGonder").disabled = !(s.adim === 2 && s.sec);
        if (s.adim >= 3) sonuc();
      }
      function sonuc() {
        const b = k.bulundu || {};
        let h = `<div class="rota-bulunan">${b.img ? `<img src="${img(b.img)}" alt="">` : ""}<p>${esc(b.metin || "")}</p></div>`;
        $("#rotaSonuc").innerHTML = h;
        if (k.not && !$("#mNot")) {
          const d = document.createElement("div"); d.className = "m-not"; d.id = "mNot"; d.textContent = k.not;
          kok.after(d);
        }
      }

      $$(".rota-h", kok).forEach((b) => b.addEventListener("click", () => {
        const c = b.dataset.hucre;
        if (s.adim === 1) {
          if (c === k.dusme) {
            s.adim = 2; s.sec = null; kaydet(); Ses.basari();
            mesaj(esc(k.dogru1 || "Doğru!"), "iyi");
          } else {
            s.hata = (s.hata || 0) + 1; kaydet(); Ses.hata();
            b.classList.add("yanlis"); setTimeout(() => b.classList.remove("yanlis"), 600);
            mesaj(esc((k.kara || []).includes(c) ? "Orası kara! Gemi denizde, rotanın üstünde ilerliyordu." : (k.yanlis1 || "Gemi o saatte orada değildi.")), "kotu");
          }
          return ciz();
        }
        if (s.adim === 2) {
          if ((k.kara || []).includes(c)) { Ses.hata(); mesaj("Orası kara; bot oraya gidemez.", "kotu"); return; }
          s.sec = c; kaydet(); Ses.tik(700, .04, .05);
          mesaj(`Seçtiğin kare: <b>${esc(c)}</b>. Emin misin? Öyleyse botu gönder.`, "");
          ciz();
        }
      }));

      $("#rotaGonder").addEventListener("click", () => {
        if (s.adim !== 2 || !s.sec) return;
        const c = s.sec, b = hucre(c);
        b.classList.add("arama");
        $("#rotaGonder").disabled = true;
        setTimeout(() => {
          b.classList.remove("arama");
          if (c === k.hedef) {
            s.adim = 3; kaydet(); Ses.basari();
            mesaj(esc(k.dogru2 || "Bot bir şey buldu!"), "iyi");
            bildir("🚤 Sahil Güvenlik botu " + c + " karesinde bir şey buldu!");
            setTimeout(() => { const r = $("#rotaSonuc"); r && r.scrollIntoView && r.scrollIntoView({ behavior: "smooth", block: "start" }); }, 300);
          } else {
            s.hata = (s.hata || 0) + 1; s.sec = null; kaydet(); Ses.hata();
            const yakin = c === k.dusme ? (k.yanlisYer || "") : (k.yanlis2 || "");
            mesaj(`Bot <b>${esc(c)}</b> karesinde projektörle aradı; dalgalardan başka bir şey yok. ${esc(yakin)}`, "kotu");
          }
          ciz();
        }, 1100);
      });

      ciz();
      if (s.adim === 3) mesaj(esc(k.dogru2 || ""), "iyi");
    }
  };
})();
