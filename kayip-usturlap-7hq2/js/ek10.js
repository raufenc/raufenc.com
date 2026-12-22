/* Vaka 10 eklenti bulmacaları — window.DELIL_TURLERI
   "v10_siklik": işaretlerle yazılmış mektup. İşaretler sayılır, Türkçedeki harf sıklığıyla yan yana konur; çocuk işarete harf verir, yazı canlanır.
   "v10_teker": iç içe iki harf tekeri; çevrildikçe kaydırmalı mektup canlı çözülür.
   "v10_duduk": telefon videosunda buharla düdüğün arası ölçülür; haritada vapurdan başlayan çember açılır. Sesin hızını araç söylemez, çocuk hatırlar.
   Şifreli metinler ÇALIŞMA ANINDA vakadaki düz metinden üretilir; motor çocuğun adını değiştirince şifre de kendiliğinden doğru kalır. */
(function () {
  const EK = window.DELIL_TURLERI = window.DELIL_TURLERI || {};
  const ALF = "ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ", BOY = ALF.length;
  /* Türkçede harf sıklığı (yüzde): üç kitap, 1,84 milyon harf; _yapim/araclar10/siklik.py */
  const SIK = { A: 11.7, E: 10.5, "İ": 9.1, N: 7.3, R: 7.0, L: 6.6, D: 4.6, K: 4.3, I: 4.1, M: 3.8, S: 3.3, T: 3.3, U: 3.0, Y: 2.9, B: 2.6, O: 2.1, H: 1.8, "Ü": 1.7, Z: 1.7, "Ş": 1.4, V: 1.3, G: 1.1, C: 0.9, "Ğ": 0.9, "Ç": 0.8, F: 0.7, P: 0.6, "Ö": 0.6, J: 0.1 };
  const HARFLER = Object.keys(SIK);
  const buyuk = (t) => t.toLocaleUpperCase("tr");
  const sayi = (x, n = 1) => x.toFixed(n).replace(".", ",");

  /* ---------- İŞARETLER: her harfin işareti sabittir ---------- */
  const ISARET = {
    A: ["Balık", '<path d="M3 12C7 5.5 13 5.5 17 12C13 18.5 7 18.5 3 12Z"/><path d="M16.5 12L22 7V17Z"/><circle cx="7.4" cy="11" r="1" class="d"/>'],
    E: ["Yaprak", '<path d="M4 20C3 9 10 3 21 3C21 14 15 21 4 20Z"/><path d="M4 20L15 9"/>'],
    "İ": ["Anahtar", '<circle cx="7" cy="8" r="4.5"/><path d="M10.4 11.2L20.5 21M16 16.6L19 13.8M18.6 19.2L21.4 16.6"/>'],
    N: ["Dalga", '<path d="M2 9C5 4.5 7.5 4.5 10 9S15 13.5 17.5 9S20.500 6 22 7M2 17C5 12.500 7.500 12.500 10 17S15 21.500 17.500 17S20.500 14 22 15"/>'],
    R: ["Kuş", '<path d="M2 9C6 4.500 10 6 12 12C14 6 18 4.500 22 9M12 12L12 17"/><path d="M9.500 19.500L12 17L14.500 19.500"/>'],
    L: ["Yelken", '<path d="M12 2.500V18M12 3.500L20.500 16H12M10 7L4 16H10"/><path d="M3 18.500H21L18.500 22H5.500Z" class="d"/>'],
    D: ["Mum", '<path d="M8.500 11H15.500V21.500H8.500Z"/><path d="M12 11V9"/><path d="M12 2C15 5 14.500 8 12 8S9 5 12 2Z" class="d"/>'],
    K: ["Kanca", '<circle cx="12" cy="4" r="2"/><path d="M12 6V14.500C12 21 4.500 21 4.500 14.500M4.500 14.500L2.500 17M4.500 14.500L7.500 16.500"/>'],
    I: ["Damla", '<path d="M12 2.500C17 9 19 12 19 15A7 7 0 0 1 5 15C5 12 7 9 12 2.500Z"/>'],
    M: ["Ev", '<path d="M2.500 12L12 3.500L21.500 12M5 10V21H19V10"/><path d="M10 21V15H14V21" class="d"/>'],
    S: ["Merdiven", '<path d="M7 2V22M17 2V22M7 6H17M7 10.500H17M7 15H17M7 19.500H17"/>'],
    T: ["Çadır", '<path d="M12 3L22 20.500H2Z"/><path d="M12 11L15 20.500H9Z" class="d"/>'],
    U: ["Köprü", '<path d="M2 8H22M2 8V18M22 8V18M2 18C2 10.500 11 10.500 11 18M13 18C13 10.500 22 10.500 22 18M11 18H13"/>'],
    Y: ["Güneş", '<circle cx="12" cy="12" r="4.500" class="d"/><path d="M12 1.500V4.500M12 19.500V22.500M1.500 12H4.500M19.500 12H22.500M4.600 4.600L6.700 6.700M17.300 17.300L19.400 19.400M4.600 19.400L6.700 17.300M17.300 6.700L19.400 4.600"/>'],
    B: ["Çiçek", '<circle cx="12" cy="9" r="2.200" class="d"/><circle cx="12" cy="4.200" r="2.600"/><circle cx="16.800" cy="8" r="2.600"/><circle cx="15" cy="13" r="2.600"/><circle cx="9" cy="13" r="2.600"/><circle cx="7.200" cy="8" r="2.600"/><path d="M12 15V22.500"/>'],
    O: ["Halka", '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.500"/>'],
    H: ["Tarak", '<path d="M3 5H21V10H3ZM5 10V20M9 10V20M13 10V20M17 10V20"/>'],
    "Ü": ["Fener", '<path d="M7 8H17V19H7ZM5.500 19H18.500V22H5.500ZM8.500 8L12 4.500L15.500 8M12 4.500V2"/><circle cx="12" cy="13.500" r="2.200" class="d"/>'],
    Z: ["Şimşek", '<path d="M14 2L5 13.500H11L9 22L19 9.500H12.500Z"/>'],
    "Ş": ["Terazi", '<path d="M12 3V20M7 21H17M4 6H20M4 6L1.500 13H6.500ZM20 6L17.500 13H22.500Z"/>'],
    V: ["Zarf", '<path d="M2.500 5H21.500V19H2.500ZM2.500 5L12 13L21.500 5"/>'],
    G: ["Göz", '<path d="M1.500 12C6 5 18 5 22.500 12C18 19 6 19 1.500 12Z"/><circle cx="12" cy="12" r="3.200" class="d"/>'],
    C: ["Çivi", '<path d="M6 3H18V6.500H6Z" class="d"/><path d="M10 6.500V17L12 22L14 17V6.500"/>'],
    "Ğ": ["Kaşık", '<ellipse cx="12" cy="6.500" rx="4" ry="5"/><path d="M12 11.500V22.500"/>'],
    "Ç": ["Şemsiye", '<path d="M2 12C2 1.500 22 1.500 22 12C19.500 9.500 17 9.500 15 12C13.500 9.500 10.500 9.500 9 12C7 9.500 4.500 9.500 2 12ZM12 10.500V19C12 22 8 22 8 19"/>'],
    F: ["Kum saati", '<path d="M5 2.500H19M5 21.500H19M7 2.500C7 9 11 10 11 12S7 15 7 21.500M17 2.500C17 9 13 10 13 12S17 15 17 21.500"/><path d="M9 20.500L12 16.500L15 20.500Z" class="d"/>'],
    P: ["Pusula", '<circle cx="12" cy="12" r="9.500"/><path d="M15.500 6L13.500 13.500L8.500 18L10.500 10.500Z" class="d"/>'],
    "Ö": ["Fincan", '<path d="M3 8H17V14C17 20 3 20 3 14ZM17 9.500C22 9 22 15 16.500 15M7 5C6 4 8 3 7 1.800M12 5C11 4 13 3 12 1.800"/>'],
    J: ["Makas", '<circle cx="6" cy="18.500" r="3"/><circle cx="18" cy="18.500" r="3"/><path d="M7.500 16L17 2.500M16.500 16L7 2.500"/>']
  };
  const cizim = (h, s = 22) => `<svg class="v10i" width="${s}" height="${s}" viewBox="0 0 24 24" aria-hidden="true">${ISARET[h][1]}</svg>`;
  const adi = (h) => ISARET[h][0];
  window.V10 = { ALF, SIK, ISARET, cizim, kaydir: (t, n) => [...buyuk(t)].map((c) => { const i = ALF.indexOf(c); return i < 0 ? c : ALF[(i + n + BOY) % BOY]; }).join("") };

  const say = (t) => { const c = {}; let n = 0; for (const h of t) if (ALF.includes(h)) { c[h] = (c[h] || 0) + 1; n++; } return { c, n }; };

  /* ================= İŞARETLİ MEKTUP ================= */
  EK.v10_siklik = {
    ad: "Şifreli mektup",
    notGizle(id, k, api) { return !api.durum(id).ok; },
    html(id, k, api) {
      return `<div class="v10s" id="v10s_${id}"><p class="m-alt v10-ust">${api.esc(k.ust)}</p>
        <div class="v10s-kagit" id="v10sKagit"></div>
        <div class="v10s-cubuk"><div class="v10s-soz" id="v10sSoz" aria-live="polite"></div>
          <div class="v10s-tus"><button type="button" class="dugme kucuk" id="v10sGeri">↩ Geri al</button><button type="button" class="dugme kucuk" id="v10sSil">Sil</button><button type="button" class="dugme altin kucuk" id="v10sSor">Teyzeme sor</button></div></div>
        <div class="v10s-bas"><b>Mektuptaki işaretler</b><span>çoktan aza</span></div>
        <div class="v10s-izgara isaretler" id="v10sIs"></div>
        <div id="v10sAlt"><div class="v10s-bas"><b>Türkçedeki harfler</b><span>çoktan aza · Nihal Hoca'nın sayımı</span></div>
        <div class="v10s-izgara harfler" id="v10sHarf"></div></div></div>`;
    },
    kur(id, k, api) {
      const { $, $$, esc, img, V, Ses, kaydet, bildir } = api, s = api.durum(id), kok = $("#v10s_" + id);
      const metin = buyuk(k.duz), { c: adet, n: top } = say(metin);
      const isler = Object.keys(adet).sort((a, b) => adet[b] - adet[a] || SIK[b] - SIK[a]);   // geçen işaretler, çoktan aza
      const kelimeler = metin.split(/\s+/).map((w) => [...w]);
      if (!s.h) s.h = {};                         // işaret -> verilen harf
      for (const h in s.h) if (!adet[h]) delete s.h[h];
      let secili = null, isik = -1, gecmis = [], son = null;
      const dogru = (h) => s.h[h] === h;
      const kelimeTamam = (w) => w.every((h) => !ALF.includes(h) || dogru(h));
      const kalan = () => isler.filter((h) => !dogru(h));

      function kagit() {
        $("#v10sKagit").innerHTML = kelimeler.map((w, i) => `<span class="v10s-k ${kelimeTamam(w) ? "tamam" : ""} ${i === isik ? "isik" : ""}" data-w="${i}">${w.map((h) => ALF.includes(h)
          ? `<button type="button" class="v10s-h ${h === secili ? "sec" : ""} ${s.h[h] ? "dolu" : ""} ${h === son ? "yeni" : ""}" data-i="${h}" tabindex="-1" aria-label="${adi(h)}">${cizim(h, 21)}<i>${s.h[h] || ""}</i></button>`
          : `<span class="v10s-n"><i>${esc(h)}</i></span>`).join("")}</span>`).join("");
      }
      function izgaralar() {
        const enCok = adet[isler[0]];
        $("#v10sIs").innerHTML = isler.map((h) => `<button type="button" class="${h === secili ? "sec" : ""} ${s.h[h] ? "dolu" : ""}" data-i="${h}" aria-label="${adi(h)}, ${adet[h]} kere">
          <u style="height:${Math.round(adet[h] / enCok * 100)}%"></u>${cizim(h, 26)}<b>${s.h[h] || ""}</b><small>${adet[h]} kere</small></button>`).join("");
        const kul = Object.values(s.h);
        if (!s.ok) $("#v10sHarf").innerHTML = HARFLER.map((h) => `<button type="button" class="${kul.includes(h) ? "kullanildi" : ""}" data-harf="${h}"><u style="height:${Math.round(SIK[h] / SIK.A * 100)}%"></u><b>${h}</b><small>%${SIK[h] < 1 ? "1'den az" : Math.round(SIK[h])}</small></button>`).join("");
      }
      function ciz() {
        kagit(); izgaralar(); son = null;
        $("#v10sGeri").disabled = !gecmis.length; $("#v10sSil").disabled = !(secili && s.h[secili]);
        if (s.ok) bitti();
      }
      function soz(m, teyze) { $("#v10sSoz").innerHTML = (teyze ? `<img src="${img(V.kisiler.zehra.portre)}" alt="Zehra Teyze">` : "") + `<p>${m}</p>`; }
      const isAdi = (h) => `<span class="v10s-ad">${cizim(h, 20)}<b>${adi(h)}</b></span>`;
      function sec(h) {
        secili = secili === h ? null : h; isik = -1; Ses.tik(620, .04, .05); ciz();
        if (secili) soz(`${isAdi(h)} ${adet[h]} kere geçiyor: her 100 işaretten ${Math.round(adet[h] / top * 100)} tanesi. ${s.h[h] ? "Harfini değiştirebilir ya da silebilirsin." : "Hangi harf olabilir? Aşağıdan dokun."}`);
        else soz(k.basla);
      }
      function ver(harf) {
        if (!secili) { soz("Önce mektuptan ya da üst sıradan bir işarete dokun, sonra harfine."); Ses.tik(300, .06, .05); return; }
        const h = secili, eski = Object.keys(s.h).find((x) => s.h[x] === harf);
        if (eski === h) { secili = null; ciz(); return; }
        gecmis.push(JSON.stringify(s.h)); if (gecmis.length > 60) gecmis.shift();
        const once = kelimeler.filter(kelimeTamam).length;
        if (eski) delete s.h[eski];
        s.h[h] = harf; son = h; secili = null; isik = -1; kaydet();
        const sonra = kelimeler.filter(kelimeTamam).length;
        if (sonra > once) Ses.basari(); else Ses.tik(880, .07, .07);
        const geri = kalan();
        if (!s.ok && geri.reduce((t, x) => t + adet[x], 0) <= 2 && geri.every((x) => !s.h[x])) {   // son iki harf kendiliğinden okunur
          geri.forEach((x) => { s.h[x] = x; }); 
        }
        if (!s.ok && !kalan().length) { s.ok = true; kaydet(); Ses.basari(); bildir("🗝️ Mektup açıldı!"); }
        ciz();
        if (!s.ok) soz(`${isAdi(h)} yerine <b>${harf}</b> koydun; ${adet[h]} yerde birden yazıldı.${eski ? ` ${harf} harfi ${isAdi(eski)} işaretinden geri alındı.` : ""}${sonra > once ? " Yazının bir parçası canlandı!" : ""}`);
      }
      function sor() {
        secili = null; isik = -1; const ilk = kelimeler[0], yanlis = isler.filter((h) => s.h[h] && !dogru(h)); let m;
        const bos = (w) => new Set(w.filter((h) => ALF.includes(h) && !s.h[h])).size, harfli = (w) => w.filter((h) => ALF.includes(h)).length;
        if (!Object.keys(s.h).length) m = k.sor[0];
        else if (yanlis.length) {
          const h = yanlis.sort((a, b) => adet[b] - adet[a])[0];
          let en = -1; kelimeler.forEach((w, i) => { if (w.includes(h) && (en < 0 || bos(w) < bos(kelimeler[en]) || (bos(w) === bos(kelimeler[en]) && harfli(w) > harfli(kelimeler[en])))) en = i; });
          isik = en; m = `Şu çerçeveli kelimeyi yavaşça oku. ${isAdi(h)} yerine koyduğun harf orada kulağına nasıl geliyor? Başka bir harf dene.`;
        } else if (!kelimeTamam(ilk)) { isik = 0; m = k.sor[1]; }
        else {
          let en = -1; kelimeler.forEach((w, i) => { const b = bos(w); if (b && (en < 0 || b < bos(kelimeler[en]) || (b === bos(kelimeler[en]) && harfli(w) > harfli(kelimeler[en])))) en = i; });
          isik = en; const b = bos(kelimeler[en]);
          m = b === 1 ? "Çerçeveli kelimede bir tek işaret kalmış. Kelimeyi içinden tamamla." : "Çerçeveli kelimeden devam et. Bildiğin harfleri oku, boşluklara Türkçede sık geçen harfleri dene.";
        }
        Ses.tik(1200, .08, .05); ciz(); soz(m, true);
      }
      function bitti() {
        kok.classList.add("cozuldu");
        $("#v10sAlt").innerHTML = `<div class="v10-acik"><small>Açılan mektup</small>${esc(k.duz)}</div>`;
        soz(`En çok geçen işaret ${isAdi(isler[0])} çıktı: ${adet[isler[0]]} kere. Türkçede en çok geçen harf de <b>A</b>.`);
        if (k.not && !$("#mNot")) kok.insertAdjacentHTML("afterend", `<div class="m-not" id="mNot">${esc(k.not)}</div>`);
      }
      kok.addEventListener("click", (e) => {
        if (s.ok) return;
        const a = e.target.closest("[data-i]"), b = e.target.closest("[data-harf]");
        if (a) sec(a.dataset.i); else if (b) ver(b.dataset.harf);
      });
      $("#v10sGeri").addEventListener("click", () => { if (!gecmis.length || s.ok) return; s.h = JSON.parse(gecmis.pop()); secili = null; isik = -1; kaydet(); Ses.kagit(); ciz(); soz("Son yaptığın geri alındı."); });
      $("#v10sSil").addEventListener("click", () => { if (!secili || !s.h[secili] || s.ok) return; gecmis.push(JSON.stringify(s.h)); delete s.h[secili]; kaydet(); Ses.kagit(); ciz(); soz(`${isAdi(secili)} yeniden boş.`); });
      $("#v10sSor").addEventListener("click", () => { if (!s.ok) sor(); });
      soz(Object.keys(s.h).length ? "Kaldığın yerden devam et: Bir işarete dokun, sonra harfine." : k.basla);
      ciz();
    }
  };

  /* ================= HARF TEKERİ ================= */
  EK.v10_teker = {
    ad: "Harf tekeri",
    notGizle(id, k, api) { return !api.durum(id).ok; },
    html(id, k, api) {
      return `<div class="v10t" id="v10t_${id}"><p class="m-alt v10-ust">${api.esc(k.ust)}</p><div class="v10t-iki">
        <div class="v10t-sol"><svg viewBox="0 0 400 400" id="v10tSvg" role="img" aria-label="İç içe iki harf tekeri"></svg>
          <div class="v10t-tus"><button type="button" class="dugme" id="v10tEksi" aria-label="Bir harf geri">◀ Bir geri</button><button type="button" class="dugme" id="v10tArti" aria-label="Bir harf ileri">Bir ileri ▶</button></div></div>
        <div class="v10t-kagit" id="v10tKagit"></div></div></div>`;
    },
    kur(id, k, api) {
      const { $, esc, Ses, kaydet, bildir } = api, s = api.durum(id), kok = $("#v10t_" + id);
      const sifre = window.V10.kaydir(k.duz, k.kay), ADIM = 360 / BOY;
      if (s.n === undefined) s.n = 0;
      let kayik = 0, saat = 0;     // sürüklerken ara açı
      const yer = (r, a) => [200 + r * Math.sin(a * Math.PI / 180), 200 - r * Math.cos(a * Math.PI / 180)];
      const halka = (r, sinif, seciliIx) => [...ALF].map((h, i) => { const [x, y] = yer(r, i * ADIM); return `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" class="${sinif} ${i === seciliIx ? "bas" : ""}" transform="rotate(${(i * ADIM).toFixed(2)} ${x.toFixed(1)} ${y.toFixed(1)})">${h}</text>`; }).join("");
      const cizgi = (r1, r2) => [...ALF].map((_, i) => { const [a, b] = yer(r1, (i + .5) * ADIM), [c, d] = yer(r2, (i + .5) * ADIM); return `<path d="M${a.toFixed(1)} ${b.toFixed(1)}L${c.toFixed(1)} ${d.toFixed(1)}"/>`; }).join("");
      $("#v10tSvg").innerHTML = `<defs><radialGradient id="v10pr"><stop offset="0" stop-color="#f6dfa4"/><stop offset="1" stop-color="#c8953c"/></radialGradient></defs>
        <circle cx="200" cy="200" r="196" fill="#2b2018"/><circle cx="200" cy="200" r="190" fill="url(#v10pr)"/><g class="v10t-c">${cizgi(144, 190)}</g>${halka(168, "dis", -1)}
        <g id="v10tIc"><circle cx="200" cy="200" r="143" fill="#7a5327"/><circle cx="200" cy="200" r="140" fill="#fbf1da"/><g class="v10t-c">${cizgi(98, 140)}</g>${halka(119, "ic", 0)}<circle cx="200" cy="200" r="97" fill="#e9d6ab"/>${[0, 120, 240].map((a) => { const [x, y] = yer(80, a); return `<circle cx="${x}" cy="${y}" r="7" fill="#a9803a"/>`; }).join("")}</g>
        <circle cx="200" cy="200" r="58" fill="#15262e" stroke="#d9a441" stroke-width="4"/><text x="200" y="196" class="v10t-no" id="v10tNo"></text><text x="200" y="226" class="v10t-alt">harf kaymış</text>`;
      const kagit = $("#v10tKagit");
      kagit.innerHTML = sifre.split(/\s+/).map((w) => `<span class="v10t-k">${[...w].map((c) => ALF.includes(c) ? `<span class="v10t-h"><small>${c}</small><b data-c="${ALF.indexOf(c)}"></b></span>` : `<span class="v10t-n"><b>${esc(c)}</b></span>`).join("")}</span>`).join("");
      const hucre = [...kagit.querySelectorAll("[data-c]")].map((e) => [e, +e.dataset.c]);
      let yazili = -1;
      function ciz() {
        $("#v10tIc").setAttribute("transform", `rotate(${(s.n * ADIM + kayik).toFixed(2)} 200 200)`);
        if (yazili !== s.n) { yazili = s.n; $("#v10tNo").textContent = s.n; hucre.forEach(([e, i]) => { e.textContent = ALF[(i - s.n + BOY) % BOY]; }); }
        kok.classList.toggle("cozuldu", s.n === k.kay && !!s.ok);
      }
      function bak() {   // teker durunca
        clearTimeout(saat); kaydet(true);
        saat = setTimeout(() => {
          if (!document.body.contains(kok) || s.n !== k.kay) return;
          if (!s.ok) { s.ok = true; kaydet(); Ses.basari(); bildir("🗝️ Yazı oturdu!"); }
          ciz(); notKoy();
        }, 500);
      }
      function notKoy() { if (k.not && !$("#mNot")) kok.insertAdjacentHTML("afterend", `<div class="m-not" id="mNot">${esc(k.not)}</div>`); }
      function git(n) { n = (n % BOY + BOY) % BOY; if (n !== s.n) { s.n = n; Ses.tik(500 + n * 14, .03, .05); } }
      const sv = $("#v10tSvg"); let tut = null;
      const aci = (e) => { const r = sv.getBoundingClientRect(); return Math.atan2(e.clientX - r.left - r.width / 2, -(e.clientY - r.top - r.height / 2)) * 180 / Math.PI; };
      sv.addEventListener("pointerdown", (e) => { e.preventDefault(); clearTimeout(saat); tut = { a: aci(e), t: s.n * ADIM }; try { sv.setPointerCapture(e.pointerId); } catch (x) {} });
      sv.addEventListener("pointermove", (e) => {
        if (!tut) return; const y = aci(e); let d = y - tut.a; d = ((d + 540) % 360) - 180; tut.t += d; tut.a = y;
        const n = Math.round(tut.t / ADIM); kayik = tut.t - n * ADIM; git(n); ciz();
      });
      const birak = () => { if (!tut) return; tut = null; kayik = 0; ciz(); bak(); };
      sv.addEventListener("pointerup", birak); sv.addEventListener("pointercancel", birak);
      $("#v10tEksi").addEventListener("click", () => { git(s.n - 1); ciz(); bak(); });
      $("#v10tArti").addEventListener("click", () => { git(s.n + 1); ciz(); bak(); });
      ciz();
    }
  };

  /* ================= VAPUR DÜDÜĞÜ ================= */
  const OL = 0.29, VX = 58, VY = 262, KIYI = VY - 330 * OL;   // harita: 1 m = 0,29 birim
  EK.v10_duduk = {
    ad: "Video ve harita",
    notGizle(id, k, api) { return !api.durum(id).ok; },
    html(id, k, api) {
      const esc = api.esc;
      return `<div class="v10d" id="v10d_${id}"><p class="m-alt v10-ust">${esc(k.ust)}</p><div class="v10d-iki">
        <div class="v10d-pan"><h4>Zeynep'in telefonundaki video</h4><div class="v10d-video" id="v10dVideo">${videoSVG()}</div>
          <canvas class="v10d-ses" id="v10dSes" width="820" height="88"></canvas>
          <div class="v10d-alt"><button type="button" class="dugme altin" id="v10dBas">▶ Videoyu oynat</button><div class="v10d-sayac" id="v10dSayac">0,0 sn</div></div>
          <p class="v10d-soz" id="v10dSoz" aria-live="polite"></p></div>
        <div class="v10d-pan"><h4>Haliç · vapur 14.00'te iskeledeydi</h4><svg class="v10d-harita" viewBox="0 0 480 300" id="v10dHarita" role="img" aria-label="Haliç haritası"></svg>
          <div class="v10d-alt"><button type="button" class="dugme yuvar" id="v10dEksi" aria-label="Çemberi küçült">−</button><input type="range" id="v10dR" min="100" max="1500" step="10" aria-label="Çemberin yarıçapı"><button type="button" class="dugme yuvar" id="v10dArti" aria-label="Çemberi büyüt">+</button></div>
          <p class="v10d-soz" id="v10dSoz2" aria-live="polite"></p></div></div></div>`;
    },
    kur(id, k, api) {
      const { $, esc, Ses, kaydet, bildir } = api, s = api.durum(id), kok = $("#v10d_" + id);
      if (!s.r) s.r = 200; if (!s.o) s.o = [];
      const yasiyor = () => document.body.contains(kok);
      /* --- video --- */
      const c = $("#v10dSes"), x = c.getContext("2d"), SURE = 7.5, BUHAR = 2.6, DUDUK = BUHAR + k.sure;
      let bas = 0, t0 = 0, caldi = false, evre = "dur";       // dur | izle | say
      const boru = (t) => (t > DUDUK && t < DUDUK + 1.7 ? Math.min(1, (t - DUDUK) * 9) * Math.min(1, (DUDUK + 1.7 - t) * 3) : 0);
      function sesCiz(t) {
        x.clearRect(0, 0, 820, 88); x.fillStyle = "#0b1a22"; x.fillRect(0, 0, 820, 88);
        for (let i = 0; i < 164; i++) { const u = i / 164 * SURE; if (u > t) break; const g = boru(u), r = Math.abs(Math.sin(i * 12.9898) * 43758.5453 % 1), y = 4 + r * 6 + g * (48 + r * 22); x.fillStyle = g > .1 ? "#f1c66a" : "#4f8595"; x.fillRect(i * 5, 44 - y / 2, 3, y); }
      }
      function kare() {
        if (!bas || !yasiyor()) return;
        const t = (performance.now() - bas) / 1000;
        const b = $("#v10vBuhar"), p = Math.max(0, Math.min(1, (t - BUHAR) / 1.9));
        b.setAttribute("opacity", t < BUHAR ? 0 : t > BUHAR + 2.6 ? Math.max(0, 1 - (t - BUHAR - 2.6)) : Math.min(1, (t - BUHAR) * 12)); b.setAttribute("transform", `translate(${p * 12} ${-p * 18}) scale(${.55 + p * .75})`);
        const g = boru(t); $("#v10vCay").setAttribute("transform", g ? `translate(${Math.sin(t * 70) * 1.6 * g} 0)` : "");
        $("#v10vHalka").setAttribute("opacity", g ? .9 : 0);
        if (g && !caldi) { caldi = true; [0, 1].forEach((i) => { Ses.tik(233 + i * 58, 1.6, .16); Ses.tik(117, 1.6, .16); }); }
        sesCiz(t);
        if (evre === "say") $("#v10dSayac").textContent = sayi((performance.now() - t0) / 1000) + " sn";
        if (t < SURE) requestAnimationFrame(kare);
        else { bas = 0; if (evre !== "dur") { evre = "dur"; dugme(); soz("Video bitti. Bir daha oynat; hazır ol: önce buhar, sonra düdük."); } }
      }
      function dugme() { const b = $("#v10dBas"); b.textContent = evre === "dur" ? (s.o.length ? "▶ Bir daha ölç" : "▶ Videoyu oynat") : evre === "izle" ? "☁️ Buharı gördüm!" : "📯 Düdüğü duydum!"; b.classList.toggle("v10-nabiz", evre !== "dur"); }
      function soz(m) { $("#v10dSoz").innerHTML = m; }
      $("#v10dBas").addEventListener("pointerdown", (e) => {
        e.preventDefault(); const an = performance.now(), t = (an - bas) / 1000;
        if (evre === "dur") { bas = an; caldi = false; evre = "izle"; $("#v10dSayac").textContent = "0,0 sn"; soz("Gözün vapurun bacasında olsun…"); dugme(); requestAnimationFrame(kare); return; }
        if (evre === "izle") { if (t < BUHAR) { soz("Daha buhar çıkmadı. Bacaya bak."); return; } t0 = an; evre = "say"; soz("Şimdi kulağın seste. Sesin kapalıysa alttaki çizgiye bak."); dugme(); return; }
        if (t < DUDUK - .05) { soz("Düdük daha gelmedi. Ses çizgisi büyüyünce dokun."); return; }
        const o = Math.round((an - t0) / 100) / 10; evre = "dur"; dugme();
        $("#v10dSayac").textContent = sayi(o) + " sn";
        const iyi = Math.abs(o - k.sure) <= .35;
        if (iyi) { s.o = [...s.o, o].slice(-3); s.olc = k.sure; if (!s.ok) { s.ok = true; Ses.basari(); bildir("📯 Süreyi yakaladın!"); } kaydet(); notKoy(); soz2(); soz(`Buhardan düdüğe: <b>${s.o.map((v) => sayi(v)).join(" · ")} sn</b>. Aşağı yukarı <b>${s.olc} saniye</b>.`); }
        else soz(`${sayi(o)} saniye saydın ama birinde geç kaldın. Buhar çıkar çıkmaz bas, düdük başlar başlamaz dur.`);
      });
      /* --- harita --- */
      function harita() {
        const r = s.r * OL; let h = `<defs><clipPath id="v10hc"><rect width="480" height="300" rx="14"/></clipPath></defs><g clip-path="url(#v10hc)"><rect width="480" height="300" fill="#2f6d7c"/>
          <path d="M0 0H480V${KIYI - 7}Q400 ${KIYI + 5} 300 ${KIYI - 2}T120 ${KIYI}T0 ${KIYI - 5}Z" fill="#d8c9a0"/><path d="M0 300V276Q60 268 120 278T260 284T480 276V300Z" fill="#c9bb92"/>
          ${[190, 212, 232, 250].map((y, i) => `<path d="M${20 + i * 90} ${y}q8 -5 16 0t16 0M${230 + i * 50} ${y + 8}q8 -5 16 0t16 0" stroke="#7fb3bd" stroke-width="1.500" fill="none"/>`).join("")}`;
        h += `<circle cx="${VX}" cy="${VY}" r="${r}" fill="#f1c66a" opacity=".13"/><circle cx="${VX}" cy="${VY}" r="${r}" fill="none" stroke="#ffdf8f" stroke-width="3"/>`;
        k.binalar.forEach((b, i) => { const bx = VX + Math.sqrt(b.m * b.m - 330 * 330) * OL, by = KIYI; h += `<g><rect x="${bx - 15}" y="${by - 24}" width="30" height="18" rx="2" fill="#a4503a" stroke="#4d2318" stroke-width="1.500"/><circle cx="${bx}" cy="${by}" r="3.500" fill="#fff" stroke="#4d2318" stroke-width="1.500"/><text x="${bx}" y="${by - (i % 2 ? 46 : 31)}" class="v10h-ad">${esc(b.ad)}</text>${i % 2 ? `<path d="M${bx} ${by - 42}V${by - 26}" stroke="#4d2318"/>` : ""}</g>`; });
        h += `<g transform="translate(${VX} ${VY})"><path d="M-22 0H22L16 9H-16Z" fill="#fff" stroke="#22333b" stroke-width="1.500"/><rect x="-12" y="-7" width="24" height="7" fill="#f4e7c8" stroke="#22333b"/><rect x="-3" y="-17" width="6" height="10" fill="#e8b23c" stroke="#22333b"/></g><text x="${VX}" y="292" class="v10h-ad">Vapur İskelesi</text>
          <g transform="translate(300 290)"><path d="M0 0H${200 * OL}M0 -4V4M${200 * OL} -4V4" stroke="#2a2420" stroke-width="2"/><text x="${200 * OL + 8}" y="4" class="v10h-ad" text-anchor="start" style="text-anchor:start">200 metre</text></g>`;
        const ly = r > 66 ? 208 : VY - 6, lx = Math.min(440, r > 66 ? VX + Math.sqrt(r * r - (VY - 208) ** 2) : VX + r + 40);
        h += `<g transform="translate(${lx} ${ly})"><rect x="-37" y="-14" width="74" height="22" rx="11" fill="#15262e" stroke="#f1c66a"/><text y="2" class="v10h-m">${s.r >= 1000 ? "1." + String(s.r % 1000).padStart(3, "0") : s.r} m</text></g></g>`;
        $("#v10dHarita").innerHTML = h;
      }
      function rAyar(r) { s.r = Math.max(100, Math.min(1500, Math.round(r / 10) * 10)); $("#v10dR").value = s.r; harita(); }
      const rg = $("#v10dR"); rg.value = s.r;
      rg.addEventListener("input", () => rAyar(+rg.value)); rg.addEventListener("change", () => kaydet(true));
      $("#v10dEksi").addEventListener("click", () => { rAyar(s.r - 10); kaydet(true); }); $("#v10dArti").addEventListener("click", () => { rAyar(s.r + 10); kaydet(true); });
      const hr = $("#v10dHarita"); let tut = false;
      const cek = (e) => { const b = hr.getBoundingClientRect(); rAyar(Math.hypot((e.clientX - b.left) * 480 / b.width - VX, (e.clientY - b.top) * 300 / b.height - VY) / OL); };
      hr.addEventListener("pointerdown", (e) => { e.preventDefault(); tut = true; try { hr.setPointerCapture(e.pointerId); } catch (z) {} cek(e); });
      hr.addEventListener("pointermove", (e) => { if (tut) cek(e); });
      const brk = () => { if (tut) { tut = false; kaydet(true); } }; hr.addEventListener("pointerup", brk); hr.addEventListener("pointercancel", brk);
      const soz2 = () => { $("#v10dSoz2").innerHTML = s.olc ? k.cemberSor : "Çemberi parmağınla ya da düğmelerle aç: Vapurdan ne kadar uzağa gidildiğini gösterir."; };
      function notKoy() { if (k.not && !$("#mNot")) kok.insertAdjacentHTML("afterend", `<div class="m-not" id="mNot">${esc(k.not)}</div>`); }
      sesCiz(0); harita(); dugme();
      soz(s.olc ? `Ölçtüğün: <b>${s.o.map((v) => sayi(v)).join(" · ")} sn</b>.` : "Düğmeye üç kere dokunacaksın: oynat, buharı görünce, düdüğü duyunca.");
      soz2(); if (s.ok) notKoy();
    }
  };
  /* Hoca'nın penceresinden Haliç (kodla çizim) */
  function videoSVG() {
    const yagmur = Array.from({ length: 46 }, (_, i) => { const a = Math.abs(Math.sin(i * 91.7) * 43758.5) % 1, b = Math.abs(Math.sin(i * 47.3) * 24634.6) % 1; return `<path d="M${(a * 420).toFixed(0)} ${(b * 230).toFixed(0)}l-4 13"/>`; }).join("");
    return `<svg viewBox="0 0 420 240" role="img" aria-label="Pencereden görünen vapur"><defs><linearGradient id="v10vg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#8798a3"/><stop offset="1" stop-color="#c3cbca"/></linearGradient></defs>
      <rect width="420" height="240" fill="url(#v10vg)"/><path d="M0 104Q50 74 110 88T230 78T340 90T420 80V132H0Z" fill="#77868a"/>
      <g fill="#8d8375">${[[20, 100, 22, 24], [52, 92, 18, 32], [82, 98, 26, 26], [250, 90, 24, 34], [284, 97, 20, 27], [316, 92, 30, 32], [362, 98, 22, 26]].map(([a, b, c, d]) => `<rect x="${a}" y="${b}" width="${c}" height="${d}"/>`).join("")}</g>
      <rect y="124" width="420" height="116" fill="#5a7f86"/><g stroke="#83a5a9" stroke-width="2" fill="none">${[144, 158, 172].map((y, i) => `<path d="M${10 + i * 22} ${y}q12 -5 24 0t24 0M${210 + i * 40} ${y + 5}q12 -5 24 0t24 0"/>`).join("")}</g>
      <path d="M120 128H214V133H120Z" fill="#5b4a38"/><g id="v10vVapur"><path d="M128 118H262L250 137H140Z" fill="#f3f3ee" stroke="#25343b" stroke-width="2"/><path d="M137 130H254L250 137H140Z" fill="#25343b"/><rect x="146" y="104" width="94" height="14" fill="#f8efd8" stroke="#25343b" stroke-width="2"/><path d="M154 111H232" stroke="#4e7e8c" stroke-width="6" stroke-dasharray="8 5"/><rect x="186" y="74" width="15" height="30" fill="#e8b23c" stroke="#25343b" stroke-width="2"/><rect x="186" y="74" width="15" height="7" fill="#25343b"/></g>
      <g transform="translate(204 78)"><g id="v10vBuhar" opacity="0" fill="#fff"><circle cx="4" cy="-4" r="9"/><circle cx="16" cy="-13" r="13"/><circle cx="33" cy="-20" r="16"/><circle cx="22" cy="-29" r="13"/><circle cx="50" cy="-30" r="13"/></g></g>
      <g stroke="#dfe8ea" stroke-width="1.500" opacity=".6">${yagmur}</g>
      <g fill="none" stroke="#4a3626" stroke-width="13"><rect x="5" y="5" width="410" height="230"/><path d="M300 5V235" stroke-width="8"/></g><rect y="212" width="420" height="28" fill="#6a4e36"/><path d="M0 213H420" stroke="#8b6a4b" stroke-width="3"/>
      <g id="v10vCay"><path d="M352 172C356 184 350 190 352 212H374C376 190 370 184 374 172Z" fill="#b5491f" stroke="#f5e9d6" stroke-width="2"/><ellipse cx="363" cy="172" rx="11" ry="3" fill="#d87a3a"/><path d="M344 213H382" stroke="#f5e9d6" stroke-width="4"/><g id="v10vHalka" opacity="0" stroke="#fff" stroke-width="2" fill="none"><path d="M342 180q-6 8 0 16M384 180q6 8 0 16M334 176q-9 12 0 24M392 176q9 12 0 24"/></g></g></svg>`;
  }
})();
