/* Kayıp Usturlap — oyun motoru */
(function () {
  "use strict";
  const V = window.VAKA;
  const KAYIT = "kayip-usturlap-v1";
  const $ = (s, k = document) => k.querySelector(s);
  const $$ = (s, k = document) => [...k.querySelectorAll(s)];
  const img = (ad) => `img/${ad}.jpg`;
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  /* ---------------- durum ---------------- */
  const BOS = () => ({
    asama: 1,            // 1,2,3 = görev; 4 = bitti
    gorulen: {},         // delil id -> true
    yeniDelil: {},       // rozet için
    kisiOkundu: {},
    ziyaret: {},
    ipucu: { 1: 0, 2: 0, 3: 0 },
    yanlis: { 1: 0, 2: 0, 3: 0 },
    cevap: { 1: {}, 2: {}, 3: {} },
    acikKilit: {},
    tartilan: {},
    isaret: {},          // kayıt satırı vurguları
    defter: "",
    sure: 0,
    sinemaGoruldu: {},
    rehber: false,
    ses: true,
    kod: "",            // bulut kayıt kodu
    t: 0                // son değişiklik
  });
  let D = BOS();
  function yukle() { try { const k = JSON.parse(localStorage.getItem(KAYIT)); if (k && k.asama) D = Object.assign(BOS(), k); } catch (e) {} }
  function kaydet(hafif) {
    D.t = Date.now();
    try { localStorage.setItem(KAYIT, JSON.stringify(D)); } catch (e) {}
    Bulut.kirli(!hafif);
  }
  function sifirla() { const s = D.ses, k = D.kod; D = BOS(); D.ses = s; D.kod = k; kaydet(); }
  yukle();
  setInterval(() => { if ($("#masa").classList.contains("aktif") && !document.hidden) { D.sure += 5; kaydet(true); } }, 5000);

  /* ---------------- bulut kaydı (Ders Odası Firebase, anonim giriş) ----------------
     İlerleme her değişiklikte sessizce sunucuya gider; kayıt koduyla başka cihazda geri gelir. */
  const Bulut = (() => {
    const FB = { k: "AIzaSyCr9eR9eEbLdc-KpTGdObr4wIE86K1eFM0", db: "https://ders-odasi-raufenc-default-rtdb.europe-west1.firebasedatabase.app", oda: "kusturlap" };
    const HARF = "abcdefghjkmnpqrstuvwxyz23456789", PARCA = 1900, EN_COK = 12;
    let tok = null, saat = null, kirliMi = false, durum = "bekliyor", son = 0;
    let girisHata = 0;   // giriş başarısızsa 30 sn yeniden deneme yok
    const yeniKod = () => [...crypto.getRandomValues(new Uint8Array(8))].map((b) => HARF[b % HARF.length]).join("");
    const temiz = (k) => String(k || "").toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 16);
    const goster = (k) => (k || "").toUpperCase().replace(/^(.{4})(.+)$/, "$1-$2");
    async function token() {
      if (tok && tok.son > Date.now()) return tok.t;
      try { const c = JSON.parse(localStorage.getItem(KAYIT + "-g")); if (c && c.son > Date.now()) { tok = c; return c.t; } if (c && c.r) tok = c; } catch (e) {}
      let j = null;
      if (tok && tok.r) {
        try {
          const r = await fetch("https://securetoken.googleapis.com/v1/token?key=" + FB.k, { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: "grant_type=refresh_token&refresh_token=" + encodeURIComponent(tok.r) });
          const x = await r.json(); if (x.id_token) j = { idToken: x.id_token, refreshToken: x.refresh_token };
        } catch (e) {}
      }
      if (!j) {
        if (Date.now() - girisHata < 30000) throw new Error("bekle");
        const r = await fetch("https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=" + FB.k, { method: "POST", headers: { "Content-Type": "application/json" }, body: '{"returnSecureToken":true}' });
        j = await r.json();
      }
      if (!j.idToken) { girisHata = Date.now(); throw new Error("giriş"); }
      tok = { t: j.idToken, r: j.refreshToken, son: Date.now() + 50 * 60000 };
      try { localStorage.setItem(KAYIT + "-g", JSON.stringify(tok)); } catch (e) {}
      return tok.t;
    }
    async function gonder(kapanis) {
      clearTimeout(saat); saat = null;
      if (!D.kod || !kirliMi) return;
      kirliMi = false;
      const metin = JSON.stringify(D), g = {}, k = D.kod, n = Math.ceil(metin.length / PARCA);
      if (n > EN_COK) return;
      for (let i = 0; i < EN_COK; i++) g[k + "-" + i] = i < n ? { m: metin.slice(i * PARCA, (i + 1) * PARCA) } : null;
      g[k + "-ozet"] = { m: JSON.stringify({ n, t: D.t, asama: D.asama, sure: D.sure, ipucu: D.ipucu, yanlis: D.yanlis, cihaz: navigator.userAgent.slice(0, 60) }) };
      try {
        const t = await token();
        const r = await fetch(`${FB.db}/do-odalar/${FB.oda}/kisiler.json?auth=${t}`, { method: "PATCH", keepalive: !!kapanis, body: JSON.stringify(g) });
        if (!r.ok) throw new Error(r.status);
        durum = "tamam"; son = Date.now();
      } catch (e) { kirliMi = true; durum = "hata"; if (!kapanis) saat = setTimeout(gonder, 20000); }
      const el = $("#bulutDurum"); if (el) el.innerHTML = yazi();
    }
    async function oku(kod) {
      const t = await token();
      const q = `orderBy=${encodeURIComponent('"$key"')}&startAt=${encodeURIComponent('"' + kod + '-"')}&endAt=${encodeURIComponent('"' + kod + '-~"')}`;
      const r = await fetch(`${FB.db}/do-odalar/${FB.oda}/kisiler.json?auth=${t}&${q}`);
      if (!r.ok) throw new Error(r.status);
      const j = await r.json();
      if (!j || !j[kod + "-ozet"]) return null;
      const o = JSON.parse(j[kod + "-ozet"].m); let m = "";
      for (let i = 0; i < o.n; i++) { if (!j[kod + "-" + i]) return null; m += j[kod + "-" + i].m; }
      return JSON.parse(m);
    }
    function yaz(v, kod) { const s = D.ses; D = Object.assign(BOS(), v); D.ses = s; D.kod = kod; try { localStorage.setItem(KAYIT, JSON.stringify(D)); } catch (e) {} }
    function yazi() {
      const zaman = son ? new Date(son).toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" }) : "";
      return durum === "tamam" ? `☁️ Kaydedildi · ${zaman}` : durum === "hata" ? "⚠️ İnternet yok; cihazda duruyor, bağlanınca gönderilecek" : "☁️ Kayıt hazır";
    }
    async function basla() {
      const u = temiz(new URLSearchParams(location.search).get("k"));
      const kod = u.length >= 4 ? u : D.kod;
      if (!kod) { D.kod = yeniKod(); kaydet(); return; }
      try {
        const v = await oku(kod);
        const yerelAyni = D.kod === kod;
        if (v && (!yerelAyni || (v.t || 0) > (D.t || 0)) && $("#giris").classList.contains("aktif")) {
          yaz(v, kod); girisGuncelle(); bildir("☁️ Kaydın geri geldi. Kaldığın yerden devam!");
        } else if (!yerelAyni) { D.kod = kod; kaydet(); }
        else if (!v || (D.t || 0) > (v.t || 0)) { kirliMi = true; gonder(); }
        durum = durum === "bekliyor" ? "tamam" : durum;
      } catch (e) { if (!D.kod) D.kod = kod; durum = "hata"; }
    }
    addEventListener("pagehide", () => gonder(true));
    document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") gonder(true); });
    addEventListener("online", () => gonder());
    setInterval(() => { if (kirliMi) gonder(); }, 60000);
    return {
      kirli(hemen) { kirliMi = true; if (hemen && durum !== "hata") { clearTimeout(saat); saat = setTimeout(gonder, 1200); } },
      basla, oku, yaz, temiz, goster, yazi, gonder: () => { kirliMi = true; return gonder(); }
    };
  })();

  /* ---------------- ses (yalnız doğa ve efekt sesleri, müzik yok) ---------------- */
  const Ses = (() => {
    let ctx, yagmurDugum, yagmurKazanc;
    function hazir() {
      if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return false; } }
      if (ctx.state === "suspended") ctx.resume();
      return true;
    }
    function gurultu(sn) {
      const b = ctx.createBuffer(1, ctx.sampleRate * sn, ctx.sampleRate), d = b.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      return b;
    }
    return {
      yagmur(ac) {
        if (!D.ses && ac) return;
        if (!hazir()) return;
        if (ac && !yagmurDugum) {
          const k = ctx.createBufferSource(); k.buffer = gurultu(3); k.loop = true;
          const f = ctx.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = 1400;
          const f2 = ctx.createBiquadFilter(); f2.type = "highpass"; f2.frequency.value = 200;
          yagmurKazanc = ctx.createGain(); yagmurKazanc.gain.value = 0;
          k.connect(f).connect(f2).connect(yagmurKazanc).connect(ctx.destination); k.start();
          yagmurKazanc.gain.linearRampToValueAtTime(0.16, ctx.currentTime + 2);
          yagmurDugum = k;
        } else if (!ac && yagmurDugum) {
          const k = yagmurDugum, g = yagmurKazanc; yagmurDugum = null;
          g.gain.linearRampToValueAtTime(0, ctx.currentTime + 1.2);
          setTimeout(() => { try { k.stop(); } catch (e) {} }, 1400);
        }
      },
      gok() {
        if (!D.ses || !hazir()) return;
        const k = ctx.createBufferSource(); k.buffer = gurultu(3);
        const f = ctx.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = 220;
        const g = ctx.createGain(); const t = ctx.currentTime;
        g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.9, t + 0.15); g.gain.exponentialRampToValueAtTime(0.001, t + 2.8);
        k.connect(f).connect(g).connect(ctx.destination); k.start(t + 0.35);
      },
      kagit() {
        if (!D.ses || !hazir()) return;
        const k = ctx.createBufferSource(); k.buffer = gurultu(0.25);
        const f = ctx.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = 2600; f.Q.value = 0.8;
        const g = ctx.createGain(); const t = ctx.currentTime;
        g.gain.setValueAtTime(0.0, t); g.gain.linearRampToValueAtTime(0.22, t + 0.02); g.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
        k.connect(f).connect(g).connect(ctx.destination); k.start();
      },
      tik(fr = 900, sure = 0.06, hacim = 0.12) {
        if (!D.ses || !hazir()) return;
        const o = ctx.createOscillator(); o.type = "triangle"; o.frequency.value = fr;
        const g = ctx.createGain(); const t = ctx.currentTime;
        g.gain.setValueAtTime(hacim, t); g.gain.exponentialRampToValueAtTime(0.001, t + sure);
        o.connect(g).connect(ctx.destination); o.start(); o.stop(t + sure + 0.02);
      },
      damga() {
        if (!D.ses || !hazir()) return;
        const k = ctx.createBufferSource(); k.buffer = gurultu(0.4);
        const f = ctx.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = 500;
        const g = ctx.createGain(); const t = ctx.currentTime;
        g.gain.setValueAtTime(0.8, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.35);
        k.connect(f).connect(g).connect(ctx.destination); k.start();
      },
      hata() { this.tik(180, 0.18, 0.15); setTimeout(() => this.tik(140, 0.22, 0.15), 120); },
      basari() { [660, 880, 1100].forEach((f, i) => setTimeout(() => this.tik(f, 0.25, 0.09), i * 110)); }
    };
  })();

  function sesSimgesi() { $$("[data-ses]").forEach((b) => { const ik = D.ses ? "🔊" : "🔇"; if (b.querySelector("span")) b.firstChild.textContent = ik; else b.textContent = ik; }); }
  $$("[data-ses]").forEach((b) => b.addEventListener("click", (e) => {
    e.stopPropagation(); D.ses = !D.ses; kaydet(); sesSimgesi();
    if (!D.ses) Ses.yagmur(false); else if (yagmurAcik) Ses.yagmur(true);
  }));
  sesSimgesi();

  /* ---------------- yağmur ve şimşek ---------------- */
  const tuval = $("#yagmur"), c2 = tuval.getContext("2d");
  let damlalar = [], yagmurAcik = false, yagmurRaf = 0, simsekZamani = 0;
  function boyut() { tuval.width = innerWidth * devicePixelRatio; tuval.height = innerHeight * devicePixelRatio; }
  addEventListener("resize", boyut); boyut();
  function yagmurKur() {
    const n = Math.min(420, Math.floor(innerWidth * innerHeight / 3200));
    damlalar = Array.from({ length: n }, () => ({ x: Math.random() * tuval.width, y: Math.random() * tuval.height, h: 10 + Math.random() * 22, v: 9 + Math.random() * 10, a: 0.15 + Math.random() * 0.35 }));
  }
  function yagmurCiz(t) {
    c2.clearRect(0, 0, tuval.width, tuval.height);
    const r = devicePixelRatio, ruzgar = 3.2 * r;
    c2.lineCap = "round";
    for (const d of damlalar) {
      c2.strokeStyle = `rgba(200,220,235,${d.a})`; c2.lineWidth = 1.1 * r;
      c2.beginPath(); c2.moveTo(d.x, d.y); c2.lineTo(d.x + ruzgar * d.h / 10, d.y + d.h * r); c2.stroke();
      d.y += d.v * r; d.x += ruzgar * 0.9;
      if (d.y > tuval.height) { d.y = -20; d.x = Math.random() * tuval.width * 1.1 - tuval.width * 0.1; }
    }
    if (t > simsekZamani) { simsekZamani = t + 7000 + Math.random() * 9000; simsek(); }
    yagmurRaf = requestAnimationFrame(yagmurCiz);
  }
  function simsek() { const s = $("#simsek"); s.classList.remove("cak"); void s.offsetWidth; s.classList.add("cak"); Ses.gok(); }
  function yagmur(ac) {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) ac = false;
    if (ac === yagmurAcik) return;
    yagmurAcik = ac; tuval.classList.toggle("acik", ac); Ses.yagmur(ac);
    if (ac) { yagmurKur(); simsekZamani = performance.now() + 2500; yagmurRaf = requestAnimationFrame(yagmurCiz); }
    else { cancelAnimationFrame(yagmurRaf); setTimeout(() => !yagmurAcik && c2.clearRect(0, 0, tuval.width, tuval.height), 1000); }
  }

  /* ---------------- ekran geçişi ---------------- */
  function ekran(id) {
    $$(".ekran").forEach((e) => { if (e.id !== id) e.classList.remove("aktif"); });
    const e = $("#" + id); e.classList.add("aktif");
  }

  /* ---------------- bildirim ---------------- */
  let bildirimZ;
  function bildir(m) { const b = $("#bildirim"); b.textContent = m; b.classList.add("gorunur"); clearTimeout(bildirimZ); bildirimZ = setTimeout(() => b.classList.remove("gorunur"), 2600); }

  /* ---------------- SİNEMA ---------------- */
  let sahne = null;
  function sinema(ad, bitince) {
    const liste = V.sinema[ad]; let i = 0, yaziyor = false, zam = 0, hedef = "";
    ekran("sinema");
    const r1 = $("#sinemaResim"), r2 = $("#sinemaResim2");
    let onceki = null, aktifR = r1;
    function goster() {
      const p = liste[i];
      // resim
      if (p.img !== onceki || p.hareket) {
        const yeni = aktifR === r1 ? r2 : r1;
        yeni.className = "sinema-resim" + (yeni === r2 ? " ikinci" : "");
        yeni.style.backgroundImage = `url(${img(p.img)})`;
        yeni.style.backgroundPosition = "center"; yeni.style.transformOrigin = konum(p.hareket);
        void yeni.offsetWidth;
        yeni.classList.add("gorunur", hareketSinif(p.hareket));
        if (p.img !== onceki) aktifR.classList.remove("gorunur"); else { aktifR.classList.remove("gorunur"); }
        aktifR = yeni; onceki = p.img;
      }
      yagmur(p.efekt === "firtina" || ad === "giris" && i < 2);
      if (p.efekt === "firtina" && i === 0) setTimeout(simsek, 900);
      // başlık kartı
      $("#sinemaBaslik").hidden = !p.baslik;
      $("#sinemaKutu").hidden = !!p.baslik;
      if (p.baslik) { Ses.damga(); return; }
      // konuşan
      const k = p.konusan && (V.kisiler[p.konusan] || { ad: p.konusan });
      $("#sinemaKonusan").innerHTML = k ? `<img src="${img(k.portre)}" alt=""><b>${esc(k.ad)}</b>${p.tel ? '<span class="tel">📞 telefonda</span>' : ""}` : "";
      $("#sinemaSayac").textContent = `${i + 1} / ${liste.length}`;
      // daktilo
      hedef = p.konusan ? `“${p.metin}”` : p.metin;
      const m = $("#sinemaMetin"); m.textContent = ""; yaziyor = true; let j = 0;
      clearInterval(zam);
      zam = setInterval(() => { j += 2; m.textContent = hedef.slice(0, j); if (j % 6 === 0) Ses.tik(1400 + Math.random() * 300, 0.015, 0.02); if (j >= hedef.length) { clearInterval(zam); yaziyor = false; } }, 24);
      Ses.kagit();
    }
    function ileri() {
      if (yaziyor) { clearInterval(zam); $("#sinemaMetin").textContent = hedef; yaziyor = false; return; }
      i++;
      if (i >= liste.length) return bitir();
      goster();
    }
    function bitir() {
      clearInterval(zam); sahne = null; yagmur(false);
      D.sinemaGoruldu[ad] = true; kaydet();
      bitince && bitince();
    }
    sahne = { ileri, bitir };
    goster();
  }
  function hareketSinif(h) {
    if (!h) return "kb-yakin";
    if (["kb-yakin", "kb-sag", "kb-sol", "kb-konak"].includes(h)) return h;
    return "kb-odak";
  }
  // karakterlere odaklanan hareketler: resim konumu
  function konum(h) {
    return ({ "kb-zehra": "25% 30%", "kb-ayse": "70% 35%", "kb-burak": "30% 35%", "kb-zehra2": "65% 35%", "kb-ayse2": "85% 40%",
      "kb-kemal": "25% 25%", "kb-hande": "75% 20%", "kb-selin": "33% 30%", "kb-ayse3": "60% 45%", "kb-nevzat": "70% 40%", "kb-ayse4": "45% 50%" })[h] || "center";
  }
  $("#sinema").addEventListener("click", (e) => { if (e.target.closest("[data-ses]") || e.target.closest("#sinemaGec")) return; sahne && sahne.ileri(); });
  $("#sinemaGec").addEventListener("click", (e) => { e.stopPropagation(); sahne && sahne.bitir(); });
  addEventListener("keydown", (e) => {
    if ($("#sinema").classList.contains("aktif") && (e.key === " " || e.key === "Enter" || e.key === "ArrowRight")) { e.preventDefault(); sahne && sahne.ileri(); }
    if (e.key === "Escape" && !$("#modal").hidden) modalKapat();
  });

  /* ---------------- GİRİŞ ---------------- */
  function girisGuncelle() {
    $("#btnDevam").hidden = !D.sinemaGoruldu.giris;
    $("#btnBasla").textContent = D.sinemaGoruldu.giris ? "Baştan Başla" : "Vakayı Aç";
  }
  girisGuncelle();
  Bulut.basla();
  $("#btnKod").addEventListener("click", kodlaGetir);
  async function kodlaGetir() {
    const g = prompt("Kayıt kodunu yaz (örnek: ABCD-EFGH). Kodu menüde görebilirsin.");
    const kod = Bulut.temiz(g); if (!kod) return;
    if (kod.length < 4) { alert("Bu kod çok kısa."); return; }
    try {
      const v = await Bulut.oku(kod);
      if (!v) { alert("Bu kodla bir kayıt bulunamadı. Harfleri kontrol eder misin?"); return; }
      if (D.sinemaGoruldu.giris && D.kod !== kod && !confirm("Bu cihazdaki ilerlemenin yerine o kayıt gelecek. Emin misin?")) return;
      Bulut.yaz(v, kod); $("#modal").hidden = true; girisGuncelle(); bildir("☁️ Kaydın geri geldi!");
      if ($("#masa").classList.contains("aktif")) masaAc();
    } catch (e) { alert("Sunucuya ulaşılamadı. İnternet bağlantını kontrol edip tekrar dene."); }
  }
  $("#btnBasla").addEventListener("click", () => {
    if (D.sinemaGoruldu.giris && !confirm("Bütün ilerlemen silinip vaka baştan başlayacak. Emin misin?")) return;
    sifirla();
    sinema("giris", () => masaAc());
  });
  $("#btnDevam").addEventListener("click", () => { D.asama >= 4 ? sonEkrani() : masaAc(); });
  yagmur(true);
  document.addEventListener("pointerdown", function ilk() { if (yagmurAcik) Ses.yagmur(true); document.removeEventListener("pointerdown", ilk); }, { once: true });

  /* ---------------- MASA ---------------- */
  let sekme = "yerler", yerAcik = null;
  function masaAc() {
    yagmur(false); ekran("masa"); gorevKartGuncelle(); ciz();
    if (!D.rehber) { D.rehber = true; kaydet(); setTimeout(rehberGoster, 500); }
  }
  $$("#sekmeler button").forEach((b) => b.addEventListener("click", () => { sekme = b.dataset.sekme; yerAcik = null; ciz(); $("#icerik").scrollTop = 0; Ses.tik(700, .04, .06); }));

  function ciz() {
    $$("#sekmeler button").forEach((b) => b.classList.toggle("secili", b.dataset.sekme === sekme));
    const yeniSay = Object.keys(D.yeniDelil).length;
    $("#rozetDelil").hidden = !yeniSay; $("#rozetDelil").textContent = yeniSay;
    const okunmamis = V.ifadeler.filter((f) => f.asama <= D.asama && !D.kisiOkundu[f.kisi]).length;
    $("#rozetKisi").hidden = !okunmamis; $("#rozetKisi").textContent = okunmamis;
    const ic = $("#icerik");
    if (sekme === "yerler") ic.innerHTML = yerAcik ? yerDetayHTML(yerAcik) : yerlerHTML();
    if (sekme === "deliller") { ic.innerHTML = delillerHTML(); D.yeniDelil = {}; kaydet(); $("#rozetDelil").hidden = true; }
    if (sekme === "kisiler") ic.innerHTML = kisilerHTML();
    if (sekme === "zaman") { ic.innerHTML = notHTML(); const t = $("textarea", ic); t.value = D.defter; t.addEventListener("input", () => { D.defter = t.value; kaydet(); }); }
  }

  function yerTamam(y) { return y.deliller.every((d) => D.gorulen[d]); }
  function yerlerHTML() {
    const g = V.gorevler[Math.min(D.asama, 3) - 1];
    let h = `<h2>Yerler</h2><p class="aciklama">${D.asama >= 4 ? "Vaka çözüldü. İstediğin yere yeniden bakabilirsin." : esc(g.giris)}</p><div class="izgara">`;
    V.yerler.forEach((y, n) => {
      const kilit = y.asama > D.asama;
      const durum = kilit ? `🔒 Görev ${y.asama - 1}'den sonra` : yerTamam(y) ? "✔ İncelendi" : D.ziyaret[y.id] ? "İnceleniyor" : "YENİ";
      const cls = kilit ? "" : yerTamam(y) ? "tamam" : D.ziyaret[y.id] ? "" : "yeni";
      h += `<button class="yer-kart ${kilit ? "kilitli" : ""}" data-yer="${y.id}" style="animation-delay:${n * 60}ms">
        <img src="${img(y.img)}" alt="" loading="lazy"><span class="yk-durum ${cls}">${durum}</span><span class="yk-ad">${esc(y.ad)}</span></button>`;
    });
    return h + "</div>";
  }
  function yerDetayHTML(id) {
    const y = V.yerler.find((x) => x.id === id);
    let h = `<div class="yer-detay"><button class="geri" data-geri>← Bütün yerler</button>
      <div class="yer-buyuk"><img src="${img(y.img)}" alt=""><h2>${esc(y.ad)}</h2></div>
      <div class="anlatim">${esc(y.metin)}</div>
      <div class="asama-baslik">İNCELENECEKLER</div><div class="incele-liste">`;
    y.deliller.forEach((d, n) => {
      const k = V.deliller[d];
      h += `<button class="incele ${D.gorulen[d] ? "" : "yeni"}" data-delil="${d}" style="animation-delay:${n * 70}ms"><span class="ik">${k.ikon}</span><span><b>${esc(k.ad)}</b><small>${D.gorulen[d] ? "İncelendi · tekrar bak" : "Dokun ve incele"}</small></span></button>`;
    });
    return h + "</div></div>";
  }
  function delillerHTML() {
    let h = `<h2>Delil Çantası</h2><p class="aciklama">Topladığın her şey burada. Kayıtlarda bir satıra dokunursan sarıyla işaretlenir; önemli gördüklerini böyle not edebilirsin.</p>`;
    const gruplar = [[1, "GÖREV 1 · OLAY YERİ"], [2, "GÖREV 2 · ŞÜPHELİLER"], [3, "GÖREV 3 · USTURLAP NEREDE?"]];
    let bos = true;
    gruplar.forEach(([a, ad]) => {
      const ids = Object.keys(V.deliller).filter((d) => D.gorulen[d] && delilAsama(d) === a);
      if (!ids.length) return; bos = false;
      h += `<div class="asama-baslik">${ad}</div><div class="delil-izgara">`;
      ids.forEach((d) => { const k = V.deliller[d]; h += `<button class="incele ${D.yeniDelil[d] ? "yeni" : ""}" data-delil="${d}"><span class="ik">${k.ikon}</span><span><b>${esc(k.ad)}</b><small>${turAdi(k.tur)}</small></span></button>`; });
      h += "</div>";
    });
    if (bos) h += `<div class="anlatim">Çantan henüz boş. “Yerler” sekmesinden bir yere girip incelemeye başla.</div>`;
    return h;
  }
  function delilAsama(d) {
    const y = V.yerler.find((x) => x.deliller.includes(d)); if (y) return y.asama;
    const f = V.ifadeler.find((x) => (x.ekler || []).includes(d)); if (f) return f.asama;
    if (d === "katalog14") return 2;
    return 2;
  }
  function turAdi(t) { return ({ kayit: "Kayıt", el: "El yazısı", foto: "Fotoğraf", kart: "Kart", eser: "Eser kartı", pano: "Pano", kamera: "Kamera", not: "Not", mesaj: "Mesajlar", kilit: "Bilgisayar", duyuru: "Duyuru", sohbet: "Konuşma", belge: "Belge", fis: "Fiş", tarti: "Tartı" })[t] || ""; }

  function kisilerHTML() {
    let h = `<h2>Kişiler</h2><p class="aciklama">${D.asama < 2 ? "Şüphelilerin ifadeleri 1. görevden sonra Komiser Hande Hanım'dan gelecek. Şimdilik Zehra Teyze'yi dinleyebilirsin." : "İfadeleri delillerle karşılaştır. Cevaplara dokunursan işaretlenir."}</p><div class="delil-izgara" style="grid-template-columns:repeat(auto-fill,minmax(280px,1fr))">`;
    V.ifadeler.forEach((f, n) => {
      const k = V.kisiler[f.kisi], kilit = f.asama > D.asama;
      h += `<button class="kisi-kart ${kilit ? "kilitli" : ""} ${!kilit && !D.kisiOkundu[f.kisi] ? "yeni" : ""}" data-kisi="${f.kisi}" style="animation-delay:${n * 60}ms">
        <img src="${img(k.portre)}" alt=""><span><b>${esc(k.ad)}</b><small>${esc(k.rol)}</small><span class="durum">${kilit ? "🔒 İfade bekleniyor" : D.kisiOkundu[f.kisi] ? "✔ Okundu" : "İfadesini oku ›"}</span></span></button>`;
    });
    h += `</div><div class="asama-baslik">DİĞERLERİ</div><div class="delil-izgara" style="grid-template-columns:repeat(auto-fill,minmax(280px,1fr))">
      <div class="kisi-kart" style="pointer-events:none"><img src="${img("p_hande")}" alt=""><span><b>Komiser Hande Yılmaz</b><small>Üsküdar Emniyeti · yolda, fırtına yüzünden gecikiyor</small></span></div>
      <div class="kisi-kart" style="pointer-events:none"><img src="${img("p_ayse")}" alt=""><span><b>Ayşe Sümeyra Enç</b><small>Sen! Teyzenin yanında yarıyıl tatilindesin.</small></span></div></div>`;
    return h;
  }
  function notHTML() {
    return `<div class="zaman-panel"><h2>Dedektif Defteri</h2><p class="aciklama">Gerçek dedektifler not tutar. Saatleri sıraya koy, şüphelerini yaz. Defterin otomatik kaydedilir.</p>
      <textarea maxlength="6000" placeholder="Örnek:\n21.03  Elektrik gitti...\n21.11  ?\nKim yalan söylüyor?"></textarea></div>`;
  }

  $("#icerik").addEventListener("click", (e) => {
    const y = e.target.closest("[data-yer]"); if (y) { yerAcik = y.dataset.yer; D.ziyaret[yerAcik] = true; kaydet(); ciz(); $("#icerik").scrollTop = 0; Ses.kagit(); return; }
    if (e.target.closest("[data-geri]")) { yerAcik = null; ciz(); return; }
    const d = e.target.closest("[data-delil]"); if (d) { delilAc(d.dataset.delil); return; }
    const k = e.target.closest("[data-kisi]"); if (k) { ifadeAc(k.dataset.kisi); return; }
  });

  /* ---------------- MODAL ---------------- */
  function modalAc(html, sinif = "") {
    $("#modalIcerik").innerHTML = html; $("#modalKutu").className = "modal-kutu " + sinif;
    $("#modal").hidden = false; $("#modalKutu").scrollTop = 0; Ses.kagit();
  }
  function modalKapat() { $("#modal").hidden = true; $("#modalIcerik").innerHTML = ""; ciz(); gorevKartGuncelle(); }
  $$("[data-kapat]").forEach((b) => b.addEventListener("click", modalKapat));

  /* ---------------- DELİL GÖSTERİMİ ---------------- */
  function delilAc(id) {
    const k = V.deliller[id];
    const ilk = !D.gorulen[id];
    D.gorulen[id] = true;
    if (ilk && sekme !== "deliller") D.yeniDelil[id] = true;
    kaydet();
    let h = `<div class="m-baslik">${k.ikon} ${esc(k.ad)}</div>`;
    const t = k.tur;
    if (t === "kart") h += `<div class="kart-yazi"><div class="ust">${esc(k.ust)}</div><div class="alt">${esc(k.alt)}</div></div>`;
    if (t === "kayit") h += kayitHTML(id, k);
    if (t === "el" || t === "not") h += elHTML(id, k);
    if (t === "eser") h += `<div class="eser"><img src="${img(k.img)}" alt=""><div class="kagit"><h3>ESER KARTI</h3><table class="tablo"><tbody>${k.satir.map((s) => `<tr><td><b>${esc(s[0])}</b></td><td>${esc(s[1])}</td></tr>`).join("")}</tbody></table></div></div>`;
    if (t === "pano") h += `<div class="pano"><h3>${esc(k.baslik)}</h3><p>${esc(k.metin)}</p></div>`;
    if (t === "foto") h += fotoHTML(k);
    if (t === "kamera") h += kameraHTML(k);
    if (t === "mesaj") h += telefonHTML(id, k);
    if (t === "kilit") h += kilitHTML(id, k);
    if (t === "duyuru") h += `<div class="duyuru">${k.satirlar.map((s) => `<div>${esc(s)}</div>`).join("")}</div><div class="m-not">İskelenin dijital panosu. Zehra Teyze fotoğrafını çekiyor: “Dünden beri böyle yazıyormuş.”</div>`;
    if (t === "sohbet") h += sohbetHTML(k);
    if (t === "belge") h += `<div class="kagit"><h3>${esc(k.baslik)}</h3><table class="tablo"><tbody>${k.satir.map((s) => `<tr><td><b>${esc(s[0])}</b></td><td>${esc(s[1])}</td></tr>`).join("")}</tbody></table></div>`;
    if (t === "fis") h += `<div class="fis">${k.satirlar.map((s) => `<div>${esc(s)}</div>`).join("")}</div>`;
    if (t === "tarti") h += tartiHTML(k);
    if (k.not && t !== "duyuru") h += `<div class="m-not">${esc(k.not)}</div>`;
    modalAc(h);
    if (t === "foto") buyutecKur();
    if (t === "kamera") kameraKur(k);
    if (t === "kilit") kilitKur(id, k);
    if (t === "tarti") tartiKur(k);
    isaretKur(id);
    if (ilk) setTimeout(() => bildir(`🧳 Çantaya eklendi: ${k.ad}`), 300);
  }

  function kayitHTML(id, k) {
    return `<div class="kagit"><h3>${esc(k.baslik)}</h3><div class="k-alt">${esc(k.alt || "")}</div>
      <table class="tablo"><thead><tr>${k.sutun.map((s) => `<th>${esc(s)}</th>`).join("")}</tr></thead><tbody>
      ${k.satir.map((r, i) => `<tr data-isaret="${id}:${i}" class="${D.isaret[id + ":" + i] ? "isaret" : ""}">${r.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}
      </tbody></table>${k.dip ? `<div class="dip">${esc(k.dip)}</div>` : ""}<div class="isaret-ipucu">✏️ Önemli bir satıra dokun, sarıyla işaretlensin.</div></div>`;
  }
  function elHTML(id, k) {
    return `<div class="el-yazisi">${k.baslik ? `<h3>${esc(k.baslik)}</h3>` : ""}${k.satirlar.map((s, i) => `<div data-isaret="${id}:${i}" class="${D.isaret[id + ":" + i] ? "isaret" : ""}">${esc(s)}</div>`).join("")}</div>`;
  }
  function isaretKur(id) {
    $$("[data-isaret]", $("#modalIcerik")).forEach((el) => el.addEventListener("click", () => {
      const a = el.dataset.isaret; if (D.isaret[a]) delete D.isaret[a]; else D.isaret[a] = true;
      el.classList.toggle("isaret"); kaydet(); Ses.tik(1200, .03, .05);
    }));
  }

  function fotoHTML(k) {
    return `<div class="foto-arac"><button class="buyutec-dugme" id="btnBuyutec">🔍 Büyüteç</button>${k.bilgi ? `<span class="bilgi">${esc(k.bilgi)}</span>` : ""}</div>
      <div class="foto-kutu" id="fotoKutu"><img src="${img(k.img)}" alt="${esc(k.ad)}" draggable="false"><div class="mercek" id="mercek"></div></div>`;
  }
  function buyutecKur() {
    const kutu = $("#fotoKutu"), m = $("#mercek"), im = $("img", kutu), btn = $("#btnBuyutec");
    const Z = 3;
    m.style.backgroundImage = `url(${im.src})`;
    btn.addEventListener("click", () => { kutu.classList.toggle("buyutec"); btn.classList.toggle("acik"); btn.textContent = kutu.classList.contains("buyutec") ? "🔍 Büyüteç açık · fotoğrafın üstünde gezdir" : "🔍 Büyüteç"; Ses.tik(900, .05, .06); });
    function tasi(e) {
      if (!kutu.classList.contains("buyutec")) return;
      const r = kutu.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      if (x < 0 || y < 0 || x > r.width || y > r.height) { m.classList.remove("gorunur"); return; }
      m.classList.add("gorunur");
      m.style.left = x + "px"; m.style.top = (y - (e.pointerType === "touch" ? 70 : 0)) + "px";
      m.style.backgroundSize = `${r.width * Z}px ${r.height * Z}px`;
      const mw = m.offsetWidth / 2;
      m.style.backgroundPosition = `${-(x * Z - mw)}px ${-(y * Z - mw)}px`;
    }
    kutu.addEventListener("pointermove", tasi);
    kutu.addEventListener("pointerdown", (e) => { if (kutu.classList.contains("buyutec")) { kutu.setPointerCapture(e.pointerId); tasi(e); } });
    kutu.addEventListener("pointerleave", () => m.classList.remove("gorunur"));
    kutu.addEventListener("pointerup", (e) => { if (e.pointerType === "touch") m.classList.remove("gorunur"); });
  }

  function kameraHTML(k) {
    return `<div class="kamera-ekran" id="kameraEkran"></div><div class="kare-secici" id="kareSecici">${k.kareler.map((f, i) => `<button data-kare="${i}">${esc(f.saat.split("  ").pop())}<br><small>${esc(f.kam)}</small></button>`).join("")}</div>`;
  }
  function kameraKur(k) {
    const ekr = $("#kameraEkran");
    function kare(i) {
      const f = k.kareler[i];
      $$("#kareSecici button").forEach((b, j) => b.classList.toggle("secili", i === j));
      ekr.innerHTML = f.sinyalYok
        ? `<div class="sinyal-yok">SİNYAL YOK</div><div class="ks sol">${esc(f.kam)}</div><div class="ks alt">${esc(f.saat)}</div>`
        : `<img src="${img(f.img)}" class="${f.gece ? "gece" : ""}" alt=""><div class="ks sol"><span class="rec"></span>${esc(f.kam)}</div><div class="ks alt">${esc(f.saat)}</div><div class="ks sag">KAYIT</div>`;
      Ses.tik(500, .05, .05);
    }
    $$("#kareSecici button").forEach((b) => b.addEventListener("click", () => kare(+b.dataset.kare)));
    kare(0);
  }

  function telefonHTML(id, k) {
    return `<div class="telefon"><div class="ekr"><div class="ust"><i>B</i>${esc(k.kisi)}</div><div class="akis">
      ${k.mesajlar.map((m, i) => `<div class="balon ${m.kim} ${D.isaret[id + ":" + i] ? "isaret" : ""}" data-isaret="${id}:${i}">${m.ses ? `<div class="ses">▶<span></span>${esc(m.ses)}</div>` : ""}${esc(m.metin)}<small>${esc(m.saat)}</small></div>`).join("")}
      </div></div></div>`;
  }
  function sohbetHTML(k) {
    const p = { ayse: ["p_ayse", "Sen"], riza: ["p_riza", "Rıza Amca"] };
    return `<img class="sohbet-resim" src="${img(k.img)}" alt=""><div class="sohbet">${k.satirlar.map(([kim, m]) => `<div class="s ${kim === "ayse" ? "sag" : ""}"><img src="${img(p[kim][0])}" alt=""><div class="yazi"><b>${p[kim][1]}</b>${esc(m)}</div></div>`).join("")}</div>`;
  }

  function kilitHTML(id, k) {
    const acik = D.acikKilit[id];
    if (acik) return `<div class="kilit-ekran acildi"><div class="asma">🔓</div><p>Klasör açık. İçinde katalog için çekilmiş 48 fotoğraf var. Usturlabın fotoğrafı da burada.</p><button class="dugme altin" data-ac="${k.acilinca}">KATALOG_014.jpg dosyasını aç</button></div>`;
    return `<div class="kilit-ekran" id="kilitEkran"><div class="asma">🔒</div><p>${esc(k.soru)}</p>
      <div class="haneler">${[0, 1, 2, 3].map((i) => `<div class="hane"><button data-h="${i}" data-y="1">▲</button><div id="hane${i}">0</div><button data-h="${i}" data-y="-1">▼</button></div>`).join("")}</div>
      <button class="dugme altin" id="kilitDene">Aç</button></div>`;
  }
  function kilitKur(id, k) {
    const ac = $("[data-ac]"); if (ac) { ac.addEventListener("click", () => delilAc(ac.dataset.ac)); return; }
    const h = [0, 0, 0, 0];
    $$("[data-h]").forEach((b) => b.addEventListener("click", () => { const i = +b.dataset.h; h[i] = (h[i] + +b.dataset.y + 10) % 10; $("#hane" + i).textContent = h[i]; Ses.tik(1000, .03, .06); }));
    $("#kilitDene").addEventListener("click", () => {
      if (h.join("") === k.cevap) { D.acikKilit[id] = true; kaydet(); Ses.basari(); bildir("🔓 Klasör açıldı!"); setTimeout(() => delilAc(id), 500); }
      else { const e = $("#kilitEkran"); e.classList.remove("titre"); void e.offsetWidth; e.classList.add("titre"); Ses.hata(); }
    });
  }

  function tartiHTML(k) {
    const tablo = k.kasalar.map((c) => `<tr><td><span style="display:inline-block;width:12px;height:12px;border-radius:3px;background:${c.renk};margin-right:6px"></span>${c.ad}</td><td>${D.tartilan[c.id] ? c.kg.toFixed(2).replace(".", ",") + " kg" : "—"}</td></tr>`).join("");
    return `<p class="m-alt">Bir kasaya dokun; tartıya koyalım. Okunan değer aşağıdaki tabloya yazılır.</p>
      <div class="tarti-sahne"><div class="kasalar">${k.kasalar.map((c) => `<button class="kasa ${D.tartilan[c.id] ? "tartildi" : ""}" data-kasa="${c.id}" style="--renk:${c.renk}"><span>${c.ad}</span></button>`).join("")}</div>
      <div class="tarti"><div id="tartiUst"></div><div class="tabla" id="tabla"></div><div class="govde"></div><div class="lcd" id="lcd">0,00 kg</div></div>
      <div class="kagit tarti-tablo"><h3>TARTI NOTLARI</h3><table class="tablo"><thead><tr><th>Kasa</th><th>Bugünkü ağırlık</th></tr></thead><tbody id="tartiTablo">${tablo}</tbody></table></div></div>`;
  }
  function tartiKur(k) {
    let mesgul = false;
    $$("[data-kasa]").forEach((b) => b.addEventListener("click", () => {
      if (mesgul) return; mesgul = true;
      const c = k.kasalar.find((x) => x.id === b.dataset.kasa);
      $$("[data-kasa]").forEach((x) => x.classList.remove("uzerinde")); b.classList.add("uzerinde");
      $("#tartiUst").innerHTML = `<div class="kasa ustteki" style="--renk:${c.renk}"><span>${c.ad}</span></div>`;
      const tab = $("#tabla"); tab.classList.add("bas"); Ses.damga();
      const lcd = $("#lcd"); const t0 = performance.now(), sure = 1600;
      (function say(t) {
        const p = Math.min(1, (t - t0) / sure);
        const titresim = p < 1 ? (Math.random() - 0.5) * (1 - p) * 1.2 : 0;
        const v = Math.max(0, c.kg * (1 - Math.pow(1 - p, 3)) + titresim);
        lcd.textContent = v.toFixed(2).replace(".", ",") + " kg";
        if (p < 1) requestAnimationFrame(say);
        else {
          Ses.tik(1500, .12, .08); D.tartilan[c.id] = true; kaydet();
          b.classList.add("tartildi");
          $("#tartiTablo").innerHTML = k.kasalar.map((x) => `<tr><td><span style="display:inline-block;width:12px;height:12px;border-radius:3px;background:${x.renk};margin-right:6px"></span>${x.ad}</td><td>${D.tartilan[x.id] ? x.kg.toFixed(2).replace(".", ",") + " kg" : "—"}</td></tr>`).join("");
          setTimeout(() => { tab.classList.remove("bas"); mesgul = false; }, 400);
          gorevKartGuncelle();
        }
      })(t0);
    }));
  }

  /* ---------------- İFADE ---------------- */
  function ifadeAc(kisi) {
    const f = V.ifadeler.find((x) => x.kisi === kisi), k = V.kisiler[kisi];
    D.kisiOkundu[kisi] = true; kaydet();
    const id = "ifade_" + kisi;
    let h = `<div class="tutanak"><div class="t-ust"><img src="${img(k.portre)}" alt=""><div><small>${esc(f.baslik.toUpperCase())} · 23.01.2027</small><b>${esc(k.ad)}</b><span>${esc(k.rol)}</span></div></div>
      ${f.soru.map(([s, c], i) => `<div class="sr"><div class="sor">S: ${esc(s)}</div><div class="cvp ${D.isaret[id + ":" + i] ? "isaret" : ""}" data-isaret="${id}:${i}">C: ${esc(c)}</div></div>`).join("")}
      ${f.ekler ? `<div class="ekler">${f.ekler.map((e) => `<button data-ek="${e}">📎 ${esc(V.deliller[e].ad)}</button>`).join("")}</div>` : ""}</div>`;
    modalAc(h); isaretKur(id);
    $$("[data-ek]").forEach((b) => b.addEventListener("click", () => delilAc(b.dataset.ek)));
  }

  /* ---------------- GÖREV ---------------- */
  function gorevKartGuncelle() {
    if (D.asama >= 4) { $("#gkNo").textContent = "VAKA KAPANDI"; $("#gkAd").textContent = "Usturlap bulundu!"; $("#gkIlerleme").style.width = "100%"; $("#btnCevapla").textContent = "Sonuç"; $("#gorevHapMetin").textContent = "Çözüldü ✔"; return; }
    const g = V.gorevler[D.asama - 1];
    $("#gkNo").textContent = `GÖREV ${g.id} / 3`;
    $("#gkAd").textContent = `${g.ad}: ${g.soruBaslik}`;
    $("#gorevHapMetin").textContent = `Görev ${g.id} · ${g.ad}`;
    const yerler = V.yerler.filter((y) => y.asama === D.asama);
    let top = 0, gor = 0;
    yerler.forEach((y) => y.deliller.forEach((d) => { top++; if (D.gorulen[d]) gor++; }));
    if (D.asama === 2) V.ifadeler.filter((f) => f.asama === 2).forEach((f) => { top++; if (D.kisiOkundu[f.kisi]) gor++; });
    $("#gkIlerleme").style.width = (top ? Math.round(gor / top * 100) : 0) + "%";
    $("#btnCevapla").textContent = "Cevapla";
  }
  $("#btnCevapla").addEventListener("click", () => D.asama >= 4 ? sonEkrani() : gorevAc());
  $("#gorevHap").addEventListener("click", () => D.asama >= 4 ? sonEkrani() : gorevAc());

  function gorevAc(mesaj) {
    const g = V.gorevler[D.asama - 1], sec = D.cevap[g.id];
    let h = `<div class="asama-baslik" style="margin-top:0">GÖREV ${g.id} / 3 · ${esc(g.ad.toUpperCase())}</div><div class="m-baslik">${esc(g.soruBaslik)}</div>
      <p class="m-alt">${esc(g.giris)}</p><div class="gorev-form" id="gorevForm">`;
    g.sorular.forEach((q, i) => {
      h += `<div class="soru"><i>${i + 1}.</i>${esc(q.s)}</div><div class="secenekler">${q.c.map((c, j) => `<button class="secenek ${sec[i] === j ? "secili" : ""}" data-s="${i}" data-c="${j}">${esc(c)}</button>`).join("")}</div>`;
    });
    h += `</div><div id="sonucMesaj">${mesaj || ""}</div><div class="ipucu-kutu" id="ipucuKutu">${ipucuHTML(g)}</div>
      <div class="form-alt"><button class="dugme kucuk" id="btnIpucu" ${D.ipucu[g.id] >= 3 ? "disabled" : ""}>💡 İpucu al (${3 - D.ipucu[g.id]} kaldı)</button>
      <button class="dugme altin" id="btnGonder">Cevabımı Gönder</button></div>`;
    modalAc(h);
    $$(".secenek").forEach((b) => b.addEventListener("click", () => {
      const i = +b.dataset.s, j = +b.dataset.c; sec[i] = j; kaydet();
      $$(`.secenek[data-s="${i}"]`).forEach((x) => x.classList.toggle("secili", +x.dataset.c === j)); Ses.tik(800, .04, .06);
    }));
    $("#btnIpucu").addEventListener("click", () => {
      if (D.ipucu[g.id] >= 3) return; D.ipucu[g.id]++; kaydet();
      $("#ipucuKutu").innerHTML = ipucuHTML(g);
      const b = $("#btnIpucu"); b.textContent = `💡 İpucu al (${3 - D.ipucu[g.id]} kaldı)`; if (D.ipucu[g.id] >= 3) b.disabled = true;
      Ses.tik(1200, .1, .06);
    });
    $("#btnGonder").addEventListener("click", () => gonder(g));
  }
  function ipucuHTML(g) { return g.ipuclari.slice(0, D.ipucu[g.id]).map((t, i) => `<div class="ipucu"><b>İpucu ${i + 1}:</b> ${esc(t)}</div>`).join(""); }

  function gonder(g) {
    const sec = D.cevap[g.id];
    if (g.sorular.some((q, i) => sec[i] === undefined)) { $("#sonucMesaj").innerHTML = `<div class="sonuc-mesaj yanlis">Önce bütün soruları cevapla.</div>`; Ses.hata(); return; }
    const dogru = g.sorular.filter((q, i) => sec[i] === q.d).length;
    if (dogru === g.sorular.length) {
      Ses.basari(); Ses.damga();
      $("#sonucMesaj").innerHTML = `<div class="sonuc-mesaj dogru">✔ Hepsi doğru! Harika iş, Dedektif.</div>`;
      $("#btnGonder").disabled = true;
      setTimeout(() => { $("#modal").hidden = true; asamaGec(g.id); }, 1300);
    } else {
      D.yanlis[g.id]++; kaydet(); Ses.hata();
      const f = $("#gorevForm"); f.classList.remove("titre"); void f.offsetWidth; f.classList.add("titre");
      const yanlisSay = g.sorular.length - dogru;
      $("#sonucMesaj").innerHTML = `<div class="sonuc-mesaj yanlis">${dogru} / ${g.sorular.length} doğru. ${yanlisSay === 1 ? "Bir cevap" : yanlisSay + " cevap"} delillerle uyuşmuyor. Hangisi olduğunu söylemeyeceğim; delillere bir daha bak.</div>`;
    }
  }

  function asamaGec(id) {
    if (id === 1) sinema("gorev1", () => { D.asama = 2; kaydet(); masaAc(); sekme = "kisiler"; ciz(); bildir("📂 Yeni: 4 ifade ve 3 yer açıldı"); });
    if (id === 2) sinema("gorev2", () => { D.asama = 3; kaydet(); masaAc(); sekme = "yerler"; yerAcik = "fotograf"; D.ziyaret.fotograf = true; ciz(); bildir("⏱️ Selin lobide! Fotoğraf odasındasın."); });
    if (id === 3) sinema("final", () => { D.asama = 4; kaydet(); sonEkrani(); });
  }

  /* ---------------- SON ---------------- */
  function sonEkrani() {
    ekran("son"); $("#son").scrollTop = 0;
    const ip = D.ipucu[1] + D.ipucu[2] + D.ipucu[3], yn = D.yanlis[1] + D.yanlis[2] + D.yanlis[3];
    const ceza = ip + yn;
    const y = ceza <= 2 ? 3 : ceza <= 6 ? 2 : 1;
    $("#yildizlar").innerHTML = [0, 1, 2].map((i) => `<span class="${i < y ? "" : "bos"}" style="animation-delay:${0.9 + i * 0.25}s">⭐</span>`).join("");
    $("#rutbe").textContent = y === 3 ? "Rütbe: Baş Dedektif" : y === 2 ? "Rütbe: Usta Dedektif" : "Rütbe: Dedektif";
    const dk = Math.max(1, Math.round(D.sure / 60));
    $("#istatistik").textContent = `${dk} dakika · ${ip} ipucu · ${yn} yanlış deneme`;
    $("#sonZaman").innerHTML = V.zaman.map(([s, m], i) => `<li style="animation-delay:${1.4 + i * 0.18}s"><b>${s}</b>${esc(m)}</li>`).join("");
    const t = new Date();
    $("#belgeTarih").textContent = t.toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" }) + " · Vaka Dosyası 2027/01";
    setTimeout(() => Ses.damga(), 400);
  }
  $("#btnYazdir").addEventListener("click", () => print());
  $("#btnMasaya").addEventListener("click", () => masaAc());
  $("#btnYeniden").addEventListener("click", () => { if (!confirm("Vaka baştan başlasın mı? Bütün ilerleme silinecek.")) return; sifirla(); sinema("giris", () => masaAc()); });

  /* ---------------- MENÜ, DEFTER, REHBER ---------------- */
  $("#btnDefter").addEventListener("click", () => { sekme = "zaman"; yerAcik = null; ciz(); });
  $("#btnMenu").addEventListener("click", () => {
    modalAc(`<div class="m-baslik">Menü</div><div class="rehber">
      <div><b>🎬</b><span><button class="dugme kucuk" id="mGiris">Açılış sahnesini yeniden izle</button></span></div>
      <div><b>❓</b><span><button class="dugme kucuk" id="mRehber">Nasıl oynanır?</button></span></div>
      <div><b>☁️</b><span><strong>Kayıt kodun: <span class="kayit-kod">${esc(Bulut.goster(D.kod))}</span></strong><br><small id="bulutDurum">${Bulut.yazi()}</small><br><small>Başka bir cihazda devam etmek için bu kodu not et.</small><br><button class="dugme kucuk" id="mKod">Başka cihazdaki kaydı getir</button></span></div>
      <div><b>🗑️</b><span><button class="dugme kucuk" id="mSifirla">Vakayı baştan başlat</button></span></div></div>`);
    $("#mKod").addEventListener("click", kodlaGetir);
    $("#mGiris").addEventListener("click", () => { $("#modal").hidden = true; sinema("giris", () => masaAc()); });
    $("#mRehber").addEventListener("click", rehberGoster);
    $("#mSifirla").addEventListener("click", () => { if (!confirm("Bütün ilerleme silinecek. Emin misin?")) return; sifirla(); $("#modal").hidden = true; sinema("giris", () => masaAc()); });
  });
  function rehberGoster() {
    modalAc(`<div class="m-baslik">Nasıl oynanır, Dedektif?</div><p class="m-alt">Burada zar yok, tahmin yok; yalnız gözün, aklın ve sabrın var.</p>
      <div class="rehber">
        <div><b>🗺️</b><span><strong>Yerleri gez.</strong> Her yerde incelenecek şeyler var: kayıtlar, fotoğraflar, notlar. Her biri çantana girer.</span></div>
        <div><b>🔍</b><span><strong>Fotoğraflarda büyüteci kullan.</strong> Bazı ayrıntılar ilk bakışta görünmez.</span></div>
        <div><b>✏️</b><span><strong>İşaretle ve not al.</strong> Kayıtlardaki satırlara dokununca sarıyla işaretlenir. “Zaman” sekmesi senin defterin.</span></div>
        <div><b>🎯</b><span><strong>Üç görev var.</strong> Alttaki görev kartından cevaplarını gönder. Yanlışsa kaç tanesinin doğru olduğunu söylerim, hangisi olduğunu söylemem.</span></div>
        <div><b>💡</b><span><strong>Takılırsan ipucu al.</strong> Her görevde üç ipucu var; az ipucuyla çözersen daha çok yıldız kazanırsın.</span></div>
      </div><div class="form-alt"><span></span><button class="dugme altin" data-kapat2>Başlayalım!</button></div>`);
    $("[data-kapat2]").addEventListener("click", modalKapat);
  }

  // önceden kalmış kayıt varsa giriş ekranında "devam" görünür
})();
