/* Kayıp Usturlap — oyun motoru */
(function () {
  "use strict";
  /* Kim oynuyor? Her numaranın bu cihazda AYRI bölmesi vardır ("<numara>:..."); çocukların kayıtları hiçbir yerde aynı kutuda durmaz.
     Sıra: çocuğa özel sayfa (window.COCUK) → bağlantıdaki ?k= → "Kim oynuyor?" cevabı → cihazdaki son numara → yeni numara. */
  const Ham = {
    al: (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } },
    koy: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} },
    json: (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }
  };
  const SAYFA = window.COCUK || null, ORTAK = "kayip-usturlap-kod", CIHAZ = "kayip-usturlap-cihaz";
  const BAGLANTI = (() => { const k = (new URLSearchParams(location.search).get("k") || "").toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 16); return k.length >= 4 ? k : ""; })();
  const SECILEN = (() => { try { return sessionStorage.getItem("kayip-usturlap-secilen") || ""; } catch (e) { return ""; } })();
  const sonKod = Ham.al(ORTAK) || (Ham.json("kayip-usturlap-v1") || {}).kod || "";
  const KOD = (SAYFA && SAYFA.kod) || BAGLANTI || SECILEN || sonKod || (() => {
    const h = "abcdefghjkmnpqrstuvwxyz23456789"; return [...crypto.getRandomValues(new Uint8Array(8))].map((b) => h[b % h.length]).join("");
  })();
  if (!Ham.al(ORTAK)) Ham.koy(ORTAK, sonKod || KOD);
  const DEFTERLER = Object.keys(window.VAKALAR).map((n) => +n === 1 ? "kayip-usturlap-v1" : "kayip-usturlap-d" + n);
  // bölmesiz eski kayıtlar sahibinin bölmesine geçer
  DEFTERLER.forEach((k) => {
    const e = Ham.json(k), kimin = e && (e.kod || sonKod); if (!kimin) return;
    const y = Ham.json(kimin + ":" + k); if (!y || (y.t || 0) < (e.t || 0)) Ham.koy(kimin + ":" + k, JSON.stringify(Object.assign(e, { kod: kimin })));
  });
  const PROFIL = SAYFA ? null : Ham.json(KOD + ":cocuk");   // {ad, tam, sor, kardes:[{kod, ad}]} ya da {} (sıradan oyuncu)
  const C = SAYFA || (PROFIL && PROFIL.ad ? PROFIL : null), BOLME = KOD + ":";
  const cihazdakiler = Ham.json(CIHAZ) || [];
  const sorulsunMu = (pr) => !SAYFA && !BAGLANTI && !SECILEN && !!(pr && pr.ad && (pr.sor || (pr.kardes || []).some((x) => cihazdakiler.includes(x.kod))));
  if (!SAYFA && !cihazdakiler.includes(KOD)) { cihazdakiler.push(KOD); Ham.koy(CIHAZ, JSON.stringify(cihazdakiler)); }
  const AD = C ? C.ad : "Ayşe Sümeyra", TAM = C ? C.tam : "Ayşe Sümeyra Enç";
  const Depo = { getItem: (k) => localStorage.getItem(BOLME + k), setItem: (k, v) => localStorage.setItem(BOLME + k, v) };
  const adla = (t) => t.replace(/Ayşe Sümeyra Enç/g, TAM).replace(/Ayşe Sümeyra|Ayşe/g, AD);
  if (C && AD !== "Ayşe Sümeyra") (function gez(o) {
    for (const k in o) { if (typeof o[k] === "string") o[k] = adla(o[k]); else if (o[k] && typeof o[k] === "object") gez(o[k]); }
  })(window.VAKALAR);
  const VNO = (() => {
    const u = +new URLSearchParams(location.search).get("vaka"); if (window.VAKALAR[u]) return u;
    let s = 0; try { s = +Depo.getItem("kayip-usturlap-dosya"); } catch (e) {}
    return window.VAKALAR[s] ? s : 1;
  })();
  const V = window.VAKALAR[VNO];
  window.VAKA = V;
  const KAYIT = VNO === 1 ? "kayip-usturlap-v1" : "kayip-usturlap-d" + VNO;
  try { Depo.setItem("kayip-usturlap-dosya", VNO); } catch (e) {}
  const OZET = "kayip-usturlap-ozet", SAYFAM = "kayip-usturlap-sayfam", BULUNAN = "kayip-usturlap-yaprak";   // öteki dosyaların durumu, İlim Defteri'ndeki kendi sayfası
  const EK = window.DELIL_TURLERI = window.DELIL_TURLERI || {};
  const yerelOku = (k) => { try { return JSON.parse(Depo.getItem(k)) || null; } catch (e) { return null; } };
  window.DEFTER = yerelOku; window.DEFTER.kod = KOD;   // denemeler için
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
    yapboz: {},          // çözülen yapbozlar
    ek: {},              // eklenti bulmacaların durumu: D.ek[delilId] = {...}
    lastik: {},          // bakılan araç lastikleri
    gonderim: [],        // her cevap gönderimi: {g, c, y (yanlış soru no'ları), s (süre)}
    bitis: {},           // görev bitince o anki süre: bitis[gorevId] = sn
    bekle: 0,            // yanlıştan sonra gönder düğmesi bu ana kadar kapalı
    kod: "",            // bulut kayıt kodu
    t: 0                // son değişiklik
  });
  let D = BOS();
  function yukle() { try { const k = JSON.parse(Depo.getItem(KAYIT)); if (k && k.asama) D = Object.assign(BOS(), k); } catch (e) {} }
  function kaydet(hafif) {
    D.t = Date.now();
    try { Depo.setItem(KAYIT, JSON.stringify(D)); } catch (e) {}
    Bulut.kirli(!hafif);
  }
  function sifirla() { const s = D.ses, k = D.kod; D = BOS(); D.ses = s; D.kod = k; kaydet(); }
  yukle();
  D.kod = KOD;
  setInterval(() => { if ($("#masa").classList.contains("aktif") && !document.hidden) { D.sure += 5; kaydet(true); } }, 5000);

  /* ---------------- bulut kaydı (Ders Odası Firebase, anonim giriş) ----------------
     İlerleme her değişiklikte sessizce sunucuya gider; kayıt koduyla başka cihazda geri gelir. */
  const tamEkranMi = () => !!(navigator.standalone || matchMedia("(display-mode: standalone), (display-mode: fullscreen)").matches);
  const Bulut = (() => {
    const FB = { k: "AIzaSyCr9eR9eEbLdc-KpTGdObr4wIE86K1eFM0", db: "https://ders-odasi-raufenc-default-rtdb.europe-west1.firebasedatabase.app", oda: "kusturlap" };
    const HARF = "abcdefghjkmnpqrstuvwxyz23456789", PARCA = 1900, EN_COK = 12, S = V.bulutEk || "", GK = "kayip-usturlap-v1-g";
    let tok = null, saat = null, kirliMi = false, durum = "bekliyor", son = 0;
    let girisHata = 0;   // giriş başarısızsa 30 sn yeniden deneme yok
    const temiz = (k) => String(k || "").toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 16);
    const goster = (k) => (k || "").toUpperCase().replace(/^(.{4})(.+)$/, "$1-$2");
    async function token() {
      if (tok && tok.son > Date.now()) return tok.t;
      try { const c = JSON.parse(Ham.al(GK)); if (c && c.son > Date.now()) { tok = c; return c.t; } if (c && c.r) tok = c; } catch (e) {}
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
      try { Ham.koy(GK, JSON.stringify(tok)); } catch (e) {}
      return tok.t;
    }
    async function gonder(kapanis) {
      clearTimeout(saat); saat = null;
      if (!D.kod || !kirliMi || !okundu) return;   // buluttaki kayıt okunmadan üstüne yazılmaz
      kirliMi = false;
      const metin = JSON.stringify(D), g = {}, k = D.kod, n = Math.ceil(metin.length / PARCA);
      if (n > EN_COK) return;
      for (let i = 0; i < EN_COK; i++) g[k + "-" + S + i] = i < n ? { m: metin.slice(i * PARCA, (i + 1) * PARCA) } : null;
      g[k + "-" + S + "ozet"] = { m: JSON.stringify({ n, dosya: VNO, t: D.t, asama: D.asama, sure: D.sure, ipucu: D.ipucu, yanlis: D.yanlis, ikon: tamEkranMi(), cihaz: navigator.userAgent.slice(0, 60) }) };
      try {
        const t = await token();
        const r = await fetch(`${FB.db}/do-odalar/${FB.oda}/kisiler.json?auth=${t}`, { method: "PATCH", keepalive: !!kapanis, body: JSON.stringify(g) });
        if (!r.ok) throw new Error(r.status);
        durum = "tamam"; son = Date.now();
      } catch (e) { kirliMi = true; durum = "hata"; if (!kapanis) saat = setTimeout(gonder, 20000); }
      const el = $("#bulutDurum"); if (el) el.innerHTML = yazi();
    }
    async function yonlendir(kod) {   // numara taşındıysa yenisini verir (<eski>-yeni kaydı)
      const t = await token();
      const r = await fetch(`${FB.db}/do-odalar/${FB.oda}/kisiler/${encodeURIComponent(kod + "-yeni")}.json?auth=${t}`);
      if (!r.ok) throw new Error(r.status);
      const j = await r.json(); return (j && temiz(j.m)) || kod;
    }
    async function profilAl(kod) {   // çocuğun adı ve kardeşleri (<kod>-cocuk kaydı)
      const t = await token();
      const r = await fetch(`${FB.db}/do-odalar/${FB.oda}/kisiler/${encodeURIComponent(kod + "-cocuk")}.json?auth=${t}`);
      if (!r.ok) throw new Error(r.status);
      const j = await r.json(); try { return (j && JSON.parse(j.m)) || {}; } catch (e) { return {}; }
    }
    async function oku(kod) {
      const t = await token();
      const q = `orderBy=${encodeURIComponent('"$key"')}&startAt=${encodeURIComponent('"' + kod + '-"')}&endAt=${encodeURIComponent('"' + kod + '-~"')}`;
      const r = await fetch(`${FB.db}/do-odalar/${FB.oda}/kisiler.json?auth=${t}&${q}`);
      if (!r.ok) throw new Error(r.status);
      const j = await r.json();
      if (j) try {   // öteki dosyaların durumu: raf ve İlim Defteri başka cihazda da doğru görünsün
        const y = {}; Object.entries(window.VAKALAR).forEach(([n, v]) => { const x = j[kod + "-" + (v.bulutEk || "") + "ozet"]; if (x) y[n] = JSON.parse(x.m).asama || 1; });
        if (kod === KOD) { Depo.setItem(OZET, JSON.stringify(y)); if (j[kod + "-defter"] && !Depo.getItem(SAYFAM)) Depo.setItem(SAYFAM, j[kod + "-defter"].m); }
      } catch (e) {}
      if (!j || !j[kod + "-" + S + "ozet"]) return null;
      const o = JSON.parse(j[kod + "-" + S + "ozet"].m); let m = "";
      for (let i = 0; i < o.n; i++) { if (!j[kod + "-" + S + i]) return null; m += j[kod + "-" + S + i].m; }
      return JSON.parse(m);
    }
    function yaz(v, kod) { const s = D.ses; D = Object.assign(BOS(), v); D.ses = s; D.kod = kod; try { Depo.setItem(KAYIT, JSON.stringify(D)); } catch (e) {} }
    function yazi() {
      const zaman = son ? new Date(son).toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" }) : "";
      return durum === "tamam" ? `☁️ Kaydedildi · ${zaman}` : durum === "hata" ? "⚠️ İnternet yok; cihazda duruyor, bağlanınca gönderilecek" : "☁️ Kayıt hazır";
    }
    async function sayfaYaz(m) {   // İlim Defteri'nin son sayfası (<kod>-defter)
      const t = await token();
      const r = await fetch(`${FB.db}/do-odalar/${FB.oda}/kisiler/${encodeURIComponent(D.kod + "-defter")}.json?auth=${t}`, { method: "PUT", body: JSON.stringify({ m }) });
      if (!r.ok) throw new Error(r.status);
    }
    let okundu = false;
    const ilkT = D.t || 0, SENK = KAYIT + "-senk", ileri = (x) => (x.asama || 1) * 1e6 + (x.sure || 0);
    async function basla() {
      try {
        if (!SAYFA) {
          const kod = await yonlendir(KOD);
          if (kod !== KOD) {   // numara taşınmış: bölmeyi yeni numaraya geçir
            DEFTERLER.forEach((k) => {
              const e = Ham.json(BOLME + k), y = Ham.json(kod + ":" + k);
              if (e && (e.t || 0) > ((y && y.t) || 0)) Ham.koy(kod + ":" + k, JSON.stringify(Object.assign(e, { kod })));
            });
            if (Ham.al(ORTAK) === KOD) Ham.koy(ORTAK, kod);
            if (BAGLANTI) { const q = new URLSearchParams(location.search); q.set("k", kod); location.replace("?" + q); } else if (Ham.al(ORTAK) === kod) location.reload();
            return;
          }
          const pr = await profilAl(kod), eski = JSON.stringify(PROFIL), yeni = JSON.stringify(pr);
          if (yeni !== eski) {
            Ham.koy(KOD + ":cocuk", yeni);
            if (Ham.al(KOD + ":cocuk") === yeni && ((pr.ad || "") !== ((PROFIL || {}).ad || "") || sorulsunMu(pr))) { location.reload(); return; }
          }
        }
        const v = await oku(KOD);
        const vt = (v && v.t) || 0, yeniVar = vt > ilkT;
        // bu cihaz bu kaydı hiç görmediyse ya da ikisi birden ilerlediyse: daha ileride olan kalır
        const kararsiz = !Depo.getItem(SENK) || (yeniVar && (D.t || 0) > ilkT);
        const buluttan = v && (kararsiz ? ileri(v) > ileri(D) : yeniVar);
        okundu = true; try { Depo.setItem(SENK, "1"); } catch (e) {}
        if (buluttan) {
          clearTimeout(saat); kirliMi = false; yaz(v, KOD);
          if (!$("#giris").classList.contains("aktif")) { location.reload(); return; }
          metinleriKur(); girisGuncelle(); bildir("☁️ Kaydın geri geldi. Kaldığın yerden devam!");
        } else if (D.t && D.t !== vt) { kirliMi = true; gonder(); }
        else if ($("#giris").classList.contains("aktif")) metinleriKur();
        durum = durum === "bekliyor" ? "tamam" : durum;
      } catch (e) { durum = "hata"; setTimeout(basla, 20000); }
      ortuKaldir();
    }
    addEventListener("pagehide", () => gonder(true));
    document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") gonder(true); });
    addEventListener("online", () => { if (okundu) gonder(); });
    setInterval(() => { if (kirliMi) gonder(); }, 60000);
    return {
      kirli(hemen) { kirliMi = true; if (hemen && durum !== "hata") { clearTimeout(saat); saat = setTimeout(gonder, 1200); } },
      basla, oku, sayfaYaz, yonlendir, temiz, goster, yazi, gonder: () => gonder()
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
          const f = ctx.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = V.hava === "kar" ? 520 : 1400;
          const f2 = ctx.createBiquadFilter(); f2.type = "highpass"; f2.frequency.value = 200;
          yagmurKazanc = ctx.createGain(); yagmurKazanc.gain.value = 0;
          k.connect(f).connect(f2).connect(yagmurKazanc).connect(ctx.destination); k.start();
          yagmurKazanc.gain.linearRampToValueAtTime(V.hava === "kar" ? 0.07 : 0.16, ctx.currentTime + 2);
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
    if (V.hava === "sis") { damlalar = Array.from({ length: 14 }, () => ({ x: Math.random() * tuval.width, y: Math.random() * tuval.height, r: (160 + Math.random() * 260) * devicePixelRatio, v: 0.15 + Math.random() * 0.35, a: 0.05 + Math.random() * 0.07 })); return; }
    damlalar = V.hava === "kar"
      ? Array.from({ length: Math.round(n * 0.6) }, () => ({ x: Math.random() * tuval.width, y: Math.random() * tuval.height, r: 1 + Math.random() * 2.8, v: 0.5 + Math.random() * 1.3, f: Math.random() * 6.3, a: 0.45 + Math.random() * 0.5 }))
      : Array.from({ length: n }, () => ({ x: Math.random() * tuval.width, y: Math.random() * tuval.height, h: 10 + Math.random() * 22, v: 9 + Math.random() * 10, a: 0.15 + Math.random() * 0.35 }));
  }
  function yagmurCiz(t) {
    c2.clearRect(0, 0, tuval.width, tuval.height);
    const r = devicePixelRatio, ruzgar = 3.2 * r;
    if (V.hava === "sis") {
      for (const d of damlalar) {
        const g = c2.createRadialGradient(d.x, d.y, 0, d.x, d.y, d.r);
        g.addColorStop(0, `rgba(225,232,236,${d.a})`); g.addColorStop(1, "rgba(225,232,236,0)");
        c2.fillStyle = g; c2.fillRect(d.x - d.r, d.y - d.r, d.r * 2, d.r * 2);
        d.x += d.v * r; if (d.x - d.r > tuval.width) { d.x = -d.r; d.y = Math.random() * tuval.height; }
      }
      yagmurRaf = requestAnimationFrame(yagmurCiz); return;
    }
    if (V.hava === "kar") {
      for (const d of damlalar) {
        c2.fillStyle = `rgba(255,255,255,${d.a})`; c2.beginPath(); c2.arc(d.x, d.y, d.r * r, 0, 6.283); c2.fill();
        d.f += 0.012; d.y += d.v * r; d.x += Math.sin(d.f) * 0.6 * r + 0.25 * r;
        if (d.y > tuval.height + 10) { d.y = -10; d.x = Math.random() * tuval.width; }
      }
      yagmurRaf = requestAnimationFrame(yagmurCiz); return;
    }
    c2.lineCap = "round";
    for (const d of damlalar) {
      c2.strokeStyle = `rgba(200,220,235,${d.a})`; c2.lineWidth = 1.1 * r;
      c2.beginPath(); c2.moveTo(d.x, d.y); c2.lineTo(d.x + ruzgar * d.h / 10, d.y + d.h * r); c2.stroke();
      d.y += d.v * r; d.x += ruzgar * 0.9;
      if (d.y > tuval.height) { d.y = -20; d.x = Math.random() * tuval.width * 1.1 - tuval.width * 0.1; }
    }
    if (V.simsek !== false && t > simsekZamani) { simsekZamani = t + 7000 + Math.random() * 9000; simsek(); }
    yagmurRaf = requestAnimationFrame(yagmurCiz);
  }
  function simsek() { const s = $("#simsek"); s.classList.remove("cak"); void s.offsetWidth; s.classList.add("cak"); Ses.gok(); }
  function yagmur(ac) {
    if (V.hava === "acik" || matchMedia("(prefers-reduced-motion: reduce)").matches) ac = false;   // "acik": yağışsız, sessiz gök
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
    const liste = V.sinema[ad].map((p, k, d) => p.img ? p : { ...p, img: (d.slice(0, k).reverse().find((q) => q.img) || {}).img || V.kapak || "s1_kapak" }); let i = 0, yaziyor = false, zam = 0, hedef = "";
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
      yagmur(!!p.efekt && p.efekt !== "yok" || ad === "giris" && i < 2);
      if (p.efekt === "firtina" && i === 0) setTimeout(simsek, 900);
      // başlık kartı
      $("#sinemaBaslik").hidden = !p.baslik;
      $("#sinemaKutu").hidden = !!p.baslik;
      if (p.baslik) { Ses.damga(); return; }
      // konuşan
      const k = p.konusan && (V.kisiler[p.konusan] || { ad: p.konusan });
      $("#sinemaKonusan").innerHTML = k ? `<img src="${img(k.portre)}" alt=""><b>${esc(k.ad)}</b>${p.tel ? `<span class="tel">${p.tel === "telsiz" ? "📻 telsizde" : "📞 telefonda"}</span>` : ""}` : "";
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
      "kb-kemal": "25% 25%", "kb-hande": "75% 20%", "kb-selin": "33% 30%", "kb-ayse3": "60% 45%", "kb-nevzat": "70% 40%", "kb-ayse4": "45% 50%", ...(V.odak || {}) })[h] || "center";
  }
  $("#sinema").addEventListener("click", (e) => { if (e.target.closest("[data-ses]") || e.target.closest("#sinemaGec")) return; sahne && sahne.ileri(); });
  $("#sinemaGec").addEventListener("click", (e) => { e.stopPropagation(); sahne && sahne.bitir(); });
  addEventListener("keydown", (e) => {
    if ($("#sinema").classList.contains("aktif") && (e.key === " " || e.key === "Enter" || e.key === "ArrowRight")) { e.preventDefault(); sahne && sahne.ileri(); }
    if (e.key === "Escape" && !$("#modal").hidden) modalKapat();
  });

  /* ---------------- GİRİŞ ---------------- */
  const YAPRAKLAR = Object.keys(window.VAKALAR).map(Number).filter((n) => window.VAKALAR[n].yaprak).sort((a, b) => a - b);
  function metinleriKur() {
    document.title = `${V.ad} · Dedektif ${TAM}`;
    $$(".giris-ust").forEach((e) => e.textContent = `DEDEKTİF ${TAM.toLocaleUpperCase("tr")} · VAKA DOSYASI ${VNO}`);
    $$(".belge-ad").forEach((e) => e.textContent = `Dedektif ${TAM}`);
    if (V.adParca) $$(".giris-baslik").forEach((e) => e.innerHTML = `<span>${esc(V.adParca[0])}</span> ${esc(V.adParca[1])}`);
    if (V.girisAlt) $(".giris-alt").innerHTML = V.girisAlt;
    if (V.kapak) $(".giris-resim").style.backgroundImage = `url(${img(V.kapak)})`;
    $(".dosya-etiket").innerHTML = `<b>DOSYA ${esc(V.dosyaNo)}</b><span>${esc(V.ad)}</span>`;
    if (V.belge) {
      $(".belge-ust").textContent = V.belge.ust; $("#sertifika p").textContent = V.belge.metin; if (V.belge.alt) $$("#sertifika p")[1].textContent = V.belge.alt;
      const im = $$(".belge-imza > div:not(.muhur)");
      im[0].innerHTML = `<span>${esc(V.belge.imza1[0])}</span>${esc(V.belge.imza1[1])}`;
      im[1].innerHTML = `<span>${esc(V.belge.imza2[0])}</span>${esc(V.belge.imza2[1])}`;
    }
    const ds = $("#dosyalar"); if (!ds) return;
    ds.innerHTML = Object.keys(window.VAKALAR).map(Number).sort((a, b) => a - b).map((n) => {
      const v = window.VAKALAR[n], as = asamasi(n);
      const durum = as >= 4 ? "✔ Çözüldü" : as ? "Devam ediyor" : "Yeni";
      return `<button class="dosya-sec ${n === VNO ? "secili" : ""}" data-dosya="${n}" style="background-image:url(${img(v.kapak)})"><small>DOSYA ${n}</small><b>${esc(v.ad)}</b><i>${durum}</i></button>`;
    }).join("");
    $$("[data-dosya]", ds).forEach((b) => b.addEventListener("click", () => dosyaAc(+b.dataset.dosya)));
    const sec = $(".dosya-sec.secili", ds); if (sec) requestAnimationFrame(() => { ds.scrollLeft = sec.offsetLeft - (ds.clientWidth - sec.offsetWidth) / 2; });
    const say = YAPRAKLAR.filter(yaprakVar).length, bd = $("#btnIlim");
    if (bd) { bd.hidden = !YAPRAKLAR.length; bd.innerHTML = `📖 İlim Defteri <b>${say}/10</b>`; }
  }
  /* bir dosyanın durumu: 0 yeni, 1-3 görev, 4 çözüldü (cihazdaki kayıt ile buluttaki özetin ileride olanı) */
  function asamasi(n) {
    const k = n === VNO ? D : yerelOku(n === 1 ? "kayip-usturlap-v1" : "kayip-usturlap-d" + n);
    const y = k && k.sinemaGoruldu && k.sinemaGoruldu.giris ? k.asama : 0;
    return Math.max(y, n === VNO ? 0 : (yerelOku(OZET) || {})[n] || 0);
  }
  function dosyaAc(n) {
    if (n === VNO || !window.VAKALAR[n]) return;
    const q = new URLSearchParams(location.search); q.set("vaka", n);
    try { Depo.setItem("kayip-usturlap-dosya", n); } catch (e) {}
    Bulut.gonder().finally(() => { location.search = q.toString(); });
  }

  /* ---------------- İLİM DEFTERİ: 6-15. dosyaların her birinde bir yaprak bulunur ---------------- */
  function yaprakVar(n) { return asamasi(n) >= 4 || (yerelOku(BULUNAN) || []).includes(n); }   // vaka baştan oynansa da yaprak kalır
  let yaprakAcik = 0;
  function ilimDefteri(n) {
    const var_ = YAPRAKLAR.filter(yaprakVar), hepsi = var_.length >= 10;
    yaprakAcik = n || yaprakAcik || var_[var_.length - 1] || 0;
    let e = $("#ilim"); if (!e) { e = document.createElement("div"); e.id = "ilim"; document.body.appendChild(e); }
    const harfler = [6, 7, 8, 9, 10, 11, 12, 13, 14, 15].map((x) => ({ x, v: window.VAKALAR[x], ac: YAPRAKLAR.includes(x) && yaprakVar(x) }));
    const goz = (h) => h.ac
      ? `<button class="il-goz acik ${h.x === yaprakAcik ? "secili" : ""}" data-yaprak="${h.x}"><i>${esc(h.v.yaprak.harf)}</i><span>${esc(h.v.yaprak.baslik)}</span></button>`
      : `<div class="il-goz"><i>?</i><span>${h.v ? `${h.x}. dosyada saklı` : "Henüz aranıyor"}</span></div>`;
    const y = yaprakAcik && yaprakAcik !== 99 && window.VAKALAR[yaprakAcik] ? window.VAKALAR[yaprakAcik].yaprak : null;
    let sag;
    if (yaprakAcik === 99 && hepsi) sag = `<h3>On birinci yaprak</h3><p class="il-kim">Senin yaprağın</p><p>“Defterin son sayfasını boş bıraktım. Ne öğrendiysen yaz, senden sonrakine emanet et.”</p>
        <textarea id="ilSayfam" maxlength="1500" placeholder="Buraya yaz…">${esc(Depo.getItem(SAYFAM) || "")}</textarea><button class="dugme altin kucuk" id="ilYaz">Deftere yaz</button>`;
    else if (y) sag = `${y.img ? `<img src="${img(y.img)}" alt="">` : ""}<h3>${esc(y.baslik)}</h3>${y.kim ? `<p class="il-kim">${esc(y.kim)}</p>` : ""}${y.metin.split("\n").map((s) => `<p>${esc(s)}</p>`).join("")}`;
    else sag = `<h3>Müderris Ârif Efendi'nin defteri</h3><p>On yaprak, on talebeye emanet edilmiş. Her birinin köşesinde bir harf var.</p><p>Yeni dosyaları çözdükçe yapraklar bir bir geri dönecek. Hepsi toplanınca son sayfa açılacak.</p>`;
    e.innerHTML = `<div class="il-kitap"><button class="il-kapat" aria-label="Kapat">✕</button>
      <div class="il-sol"><h2>İlim Defteri</h2><div class="il-gozler">${harfler.map(goz).join("")}</div>
        ${hepsi ? `<button class="il-son ${yaprakAcik === 99 ? "secili" : ""}" data-yaprak="99">İLİM EMANET · son sayfayı aç</button>` : `<p class="il-sayi">${var_.length} yaprak bulundu, ${10 - var_.length} yaprak kaldı</p>`}</div>
      <div class="il-sag">${sag}</div></div>`;
    $(".il-kapat", e).addEventListener("click", () => e.remove());
    e.onclick = (o) => { if (o.target === e) e.remove(); };
    $$("[data-yaprak]", e).forEach((b) => b.addEventListener("click", () => { Ses.kagit(); ilimDefteri(+b.dataset.yaprak); }));
    const yz = $("#ilYaz"); if (yz) yz.addEventListener("click", () => {
      const m = $("#ilSayfam").value.trim(); Depo.setItem(SAYFAM, m); Ses.damga();
      Bulut.sayfaYaz(m).then(() => bildir("📖 Sayfan deftere yazıldı."), () => bildir("📖 Yazıldı. İnternet gelince bu düğmeye bir daha bas."));
    });
  }
  window.ilimDefteri = ilimDefteri;
  metinleriKur();
  $("#btnIlim").addEventListener("click", () => ilimDefteri());
  function girisGuncelle() {
    $("#btnDevam").hidden = !D.sinemaGoruldu.giris;
    $("#btnBasla").textContent = D.sinemaGoruldu.giris ? "Baştan Başla" : "Vakayı Aç";
  }
  girisGuncelle();
  (function anaEkran() {
    const ipad = /iPad|iPhone/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    const tam = tamEkranMi();
    if (ipad && !tam) $("#anaEkranIpucu").hidden = false;
    if (tam) document.documentElement.classList.add("tam-ekran");
  })();
  /* açılış örtüsü ve "Kim oynuyor?" */
  function ortu(ic) { const o = document.createElement("div"); o.id = "ortu"; o.innerHTML = ic; document.body.appendChild(o); return o; }
  function ortuKaldir() { const o = $("#ortu"); if (o) o.remove(); }
  if (sorulsunMu(PROFIL)) {
    const o = ortu(`<h2>🔎 Kim oynuyor?</h2><div>${[{ kod: KOD, ad: PROFIL.ad }, ...PROFIL.kardes].sort((a, b) => a.ad.localeCompare(b.ad, "tr")).map((x) => `<button class="dugme altin" data-kim="${esc(x.kod)}">${esc(x.ad)}</button>`).join("")}</div>`);
    $$("[data-kim]", o).forEach((b) => b.addEventListener("click", () => { try { sessionStorage.setItem("kayip-usturlap-secilen", b.dataset.kim); } catch (e) {} location.reload(); }));
  } else {
    if (!SAYFA && !PROFIL && (BAGLANTI || SECILEN || sonKod)) { ortu("<h2>📂 Defterin açılıyor…</h2>"); setTimeout(ortuKaldir, 7000); }
    Bulut.basla();
  }
  $("#btnKod").addEventListener("click", kodlaGetir); if (C) $("#btnKod").hidden = true;
  async function kodlaGetir() {
    const g = prompt("Kayıt kodunu yaz (örnek: ABCD-EFGH). Kodu menüde görebilirsin.");
    let kod = Bulut.temiz(g); if (!kod) return;
    if (kod.length < 4) { alert("Bu kod çok kısa."); return; }
    try {
      kod = await Bulut.yonlendir(kod);
      const v = await Bulut.oku(kod);
      if (!v) { alert("Bu kodla bir kayıt bulunamadı. Harfleri kontrol eder misin?"); return; }
      const y = Ham.json(kod + ":" + KAYIT);   // buradaki oyuncunun kaydı kendi bölmesinde kalır
      if (!y || (y.t || 0) < (v.t || 0)) Ham.koy(kod + ":" + KAYIT, JSON.stringify(Object.assign(v, { kod })));
      Ham.koy(ORTAK, kod); try { sessionStorage.removeItem("kayip-usturlap-secilen"); } catch (e) {}
      const q = new URLSearchParams(location.search); q.set("k", kod); await Bulut.gonder(); location.search = q.toString();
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
    const gg = V.gorevGrup || ["GÖREV 1 · OLAY YERİ", "GÖREV 2 · ŞÜPHELİLER", "GÖREV 3 · USTURLAP NEREDE?"];
    const gruplar = [[1, gg[0]], [2, gg[1]], [3, gg[2]]];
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
    return V.deliller[d].asama || 2;
  }
  function turAdi(t) { return ({ kayit: "Kayıt", el: "El yazısı", foto: "Fotoğraf", kart: "Kart", eser: "Eser kartı", pano: "Pano", kamera: "Kamera", not: "Not", mesaj: "Mesajlar", kilit: "Kilit", duyuru: "Duyuru", sohbet: "Konuşma", belge: "Belge", fis: "Fiş", tarti: "Tartı", uv: "Mor ışık", lastik: "Karşılaştırma", yapboz: "Yapboz" })[t] || (EK[t] && EK[t].ad) || ""; }

  function kisilerHTML() {
    const ka = V.kisilerAciklama || ["Şüphelilerin ifadeleri 1. görevden sonra Komiser Hande Hanım'dan gelecek. Şimdilik Zehra Teyze'yi dinleyebilirsin.", "İfadeleri delillerle karşılaştır. Cevaplara dokunursan işaretlenir."];
    let h = `<h2>Kişiler</h2><p class="aciklama">${D.asama < 2 ? ka[0] : ka[1]}</p><div class="delil-izgara" style="grid-template-columns:repeat(auto-fill,minmax(280px,1fr))">`;
    V.ifadeler.forEach((f, n) => {
      const k = V.kisiler[f.kisi], kilit = f.asama > D.asama;
      h += `<button class="kisi-kart ${kilit ? "kilitli" : ""} ${!kilit && !D.kisiOkundu[f.kisi] ? "yeni" : ""}" data-kisi="${f.kisi}" style="animation-delay:${n * 60}ms">
        <img src="${img(k.portre)}" alt=""><span><b>${esc(k.ad)}</b><small>${esc(k.rol)}</small><span class="durum">${kilit ? "🔒 İfade bekleniyor" : D.kisiOkundu[f.kisi] ? "✔ Okundu" : "İfadesini oku ›"}</span></span></button>`;
    });
    const dg = V.digerleri || [["p_hande", "Komiser Hande Yılmaz", "Üsküdar Emniyeti · yolda, fırtına yüzünden gecikiyor"], ["p_ayse", TAM, "Sen! Teyzenin yanında yarıyıl tatilindesin."]];
    h += `</div><div class="asama-baslik">DİĞERLERİ</div><div class="delil-izgara" style="grid-template-columns:repeat(auto-fill,minmax(280px,1fr))">
      ${dg.map(([p, a, r]) => `<div class="kisi-kart" style="pointer-events:none"><img src="${img(p)}" alt=""><span><b>${esc(a)}</b><small>${esc(r)}</small></span></div>`).join("")}</div>`;
    return h;
  }
  function notHTML() {
    return `<div class="zaman-panel"><h2>Dedektif Defteri</h2><p class="aciklama">Gerçek dedektifler not tutar. Saatleri sıraya koy, şüphelerini yaz. Defterin otomatik kaydedilir.</p>
      <textarea maxlength="6000" placeholder="${esc(V.defterOrnek || "Örnek:\n21.03  Elektrik gitti...\n21.11  ?\nKim yalan söylüyor?")}"></textarea></div>`;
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
    if (t === "duyuru") h += `<div class="duyuru">${k.satirlar.map((s) => `<div>${esc(s)}</div>`).join("")}</div><div class="m-not">${esc(k.notDuyuru || "İskelenin dijital panosu. Zehra Teyze fotoğrafını çekiyor: “Dünden beri böyle yazıyormuş.”")}</div>`;
    if (t === "sohbet") h += sohbetHTML(k);
    if (t === "belge") h += `<div class="kagit"><h3>${esc(k.baslik)}</h3><table class="tablo"><tbody>${k.satir.map((s) => `<tr><td><b>${esc(s[0])}</b></td><td>${esc(s[1])}</td></tr>`).join("")}</tbody></table></div>`;
    if (t === "fis") h += `<div class="fis">${k.satirlar.map((s) => `<div>${esc(s)}</div>`).join("")}</div>`;
    if (t === "tarti") h += tartiHTML(k);
    if (t === "uv") h += uvHTML(k);
    if (t === "lastik") h += lastikHTML(k);
    if (t === "yapboz") h += yapbozHTML(id, k);
    if (EK[t]) h += EK[t].html(id, k, api());
    if (k.not && t !== "duyuru" && !(t === "uv" && !D.yapboz["uv_" + id]) && !(EK[t] && EK[t].notGizle && EK[t].notGizle(id, k, api()))) h += `<div class="m-not" id="mNot">${esc(k.not)}</div>`;
    modalAc(h);
    if (t === "foto") buyutecKur();
    if (t === "kamera") kameraKur(k);
    if (t === "kilit") kilitKur(id, k);
    if (t === "tarti") tartiKur(k);
    if (t === "uv") uvKur(id, k);
    if (t === "lastik") lastikKur(k);
    if (t === "yapboz") yapbozKur(id, k);
    if (EK[t] && EK[t].kur) EK[t].kur(id, k, api());
    isaretKur(id);
    if (ilk) setTimeout(() => bildir(`🧳 Çantaya eklendi: ${k.ad}`), 300);
  }

  /* eklentilere verilen araçlar */
  function api() {
    if (!D.ek) D.ek = {};
    return { $, $$, esc, img, V, D, kaydet, Ses, bildir, delilAc, durum: (id) => (D.ek[id] = D.ek[id] || {}) };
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
      <div class="foto-kutu" id="fotoKutu"><img src="${img(k.img)}" alt="${esc(k.ad)}" draggable="false"><div class="mercek ${k.raster ? "raster" : ""}" id="mercek"></div></div>`;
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
    return `<div class="telefon"><div class="ekr"><div class="ust"><i>${esc(k.kisi[0])}</i>${esc(k.kisi)}</div><div class="akis">
      ${k.mesajlar.map((m, i) => `<div class="balon ${m.kim} ${D.isaret[id + ":" + i] ? "isaret" : ""}" data-isaret="${id}:${i}">${m.ses ? `<div class="ses">▶<span></span>${esc(m.ses)}</div>` : ""}${esc(m.metin)}<small>${esc(m.saat)}</small></div>`).join("")}
      </div></div></div>`;
  }
  function sohbetHTML(k) {
    const p = Object.assign({ ayse: ["p_ayse", "Sen"], riza: ["p_riza", "Rıza Amca"] }, V.sohbetKisi || {},
      Object.fromEntries(Object.entries(V.kisiler).filter(([a]) => !(V.sohbetKisi || {})[a] && a !== "ayse").map(([a, x]) => [a, [x.portre, x.ad]])));
    return `<img class="sohbet-resim" src="${img(k.img)}" alt=""><div class="sohbet">${k.satirlar.map(([kim, m]) => `<div class="s ${kim === "ayse" ? "sag" : ""}"><img src="${img(p[kim][0])}" alt=""><div class="yazi"><b>${p[kim][1]}</b>${esc(m)}</div></div>`).join("")}</div>`;
  }

  function kilitHTML(id, k) {
    const acik = D.acikKilit[id];
    if (acik) return `<div class="kilit-ekran acildi"><div class="asma">🔓</div><p>${esc(k.acikMetin || "Klasör açık. İçinde katalog için çekilmiş 48 fotoğraf var. Usturlabın fotoğrafı da burada.")}</p>${k.acilinca ? `<button class="dugme altin" data-ac="${k.acilinca}">${esc(k.acikDugme || "KATALOG_014.jpg dosyasını aç")}</button>` : ""}</div>`;
    return `<div class="kilit-ekran" id="kilitEkran"><div class="asma">🔒</div><p>${esc(k.soru)}</p>
      <div class="haneler">${[0, 1, 2, 3].map((i) => `<div class="hane"><button data-h="${i}" data-y="1">▲</button><div id="hane${i}">0</div><button data-h="${i}" data-y="-1">▼</button></div>`).join("")}</div>
      <button class="dugme altin" id="kilitDene">Aç</button></div>`;
  }
  function kilitKur(id, k) {
    const ac = $("[data-ac]"); if (ac) { ac.addEventListener("click", () => delilAc(ac.dataset.ac)); return; }
    const h = [0, 0, 0, 0];
    $$("[data-h]").forEach((b) => b.addEventListener("click", () => { const i = +b.dataset.h; h[i] = (h[i] + +b.dataset.y + 10) % 10; $("#hane" + i).textContent = h[i]; Ses.tik(1000, .03, .06); }));
    $("#kilitDene").addEventListener("click", () => {
      if (h.join("") === k.cevap) { D.acikKilit[id] = true; kaydet(); Ses.basari(); bildir(k.acilBildirim || "🔓 Klasör açıldı!"); setTimeout(() => delilAc(id), 500); }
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

  /* ---------------- MOR IŞIK (UV) ---------------- */
  function uvHTML(k) {
    return `<p class="m-alt">${esc(k.ust || "")}</p><div class="uv-kutu" id="uvKutu"><img src="${img(k.img)}" alt="" draggable="false"><div class="uv-isik" id="uvIsik"></div></div>`;
  }
  function uvKur(id, k) {
    const kutu = $("#uvKutu"), l = $("#uvIsik"), im = $("img", kutu);
    l.style.backgroundImage = `url(${im.src})`; if (k.parla) l.classList.add("parla");
    let mesafe = 0, son = null;
    function tasi(e) {
      const r = kutu.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
      if (x < 0 || y < 0 || x > r.width || y > r.height) { l.classList.remove("gorunur"); return; }
      l.classList.add("gorunur"); l.style.left = x + "px"; l.style.top = y + "px";
      l.style.backgroundSize = `${r.width}px ${r.height}px`;
      const w = l.offsetWidth / 2; l.style.backgroundPosition = `${-(x - w)}px ${-(y - w)}px`;
      if (son) mesafe += Math.hypot(x - son[0], y - son[1]); son = [x, y];
      if (mesafe > r.width * 1.2 && !D.yapboz["uv_" + id]) {
        D.yapboz["uv_" + id] = true; kaydet(); Ses.basari();
        if (k.not && !$("#mNot")) kutu.insertAdjacentHTML("afterend", `<div class="m-not" id="mNot">${esc(k.not)}</div>`);
      }
    }
    kutu.addEventListener("pointermove", tasi);
    kutu.addEventListener("pointerdown", (e) => { kutu.setPointerCapture(e.pointerId); tasi(e); });
    kutu.addEventListener("pointerleave", () => l.classList.remove("gorunur"));
  }

  /* ---------------- LASTİK KARŞILAŞTIRMA ---------------- */
  function desenSVG(d, gen) {
    const w = 120, h = 200, cizgi = { dalga: "M10 0 Q35 14 60 0 T110 0", zikzak: "M8 0 L34 18 L60 0 L86 18 L112 0", blok: "", kaburga: "M10 0 L110 0" }[d];
    let ic = "";
    for (let y = 8; y < h; y += d === "blok" ? 34 : 22) {
      if (d === "blok") ic += `<rect x="10" y="${y}" width="44" height="26" rx="4"/><rect x="66" y="${y + 17}" width="44" height="26" rx="4"/>`;
      else ic += `<path d="${cizgi}" transform="translate(0 ${y})" fill="none" stroke-width="7" stroke-linecap="round"/>`;
    }
    if (d === "dalga") ic += `<line x1="40" y1="0" x2="40" y2="${h}" stroke-width="5"/><line x1="80" y1="0" x2="80" y2="${h}" stroke-width="5"/>`;
    return `<svg class="desen" viewBox="0 0 ${w} ${h}" aria-hidden="true"><rect width="${w}" height="${h}" rx="10" class="zemin"/><g class="cizim">${ic}</g></svg><div class="olcu">↔ ${esc(gen)}</div>`;
  }
  function lastikHTML(k) {
    return `<div class="lastik-sahne"><div class="lastik-iz"><div class="asama-baslik">${esc(k.iz.ad)}</div>${desenSVG(k.iz.desen, k.iz.genislik)}</div>
      <div class="lastik-araclar"><div class="asama-baslik">${esc(k.aracBaslik || "Sokaktaki araçlar · birine dokun, lastiğine bak")}</div><div class="lastik-dugmeler">
      ${k.araclar.map((a) => `<button class="arac" data-arac="${a.id}"><span class="arac-renk" style="background:${a.renk}"></span><b>${esc(a.ad)}</b><small>${esc(a.sahip)}</small></button>`).join("")}</div>
      <div class="lastik-goster" id="lastikGoster"><p class="m-alt">Bir araca dokun.</p></div></div></div>`;
  }
  function lastikKur(k) {
    function goster(id) {
      const a = k.araclar.find((x) => x.id === id); D.lastik[id] = true; kaydet();
      $$("[data-arac]").forEach((b) => b.classList.toggle("secili", b.dataset.arac === id));
      $("#lastikGoster").innerHTML = `<div class="asama-baslik">${esc(a.ad)} · ön lastik</div>${desenSVG(a.desen, a.genislik)}`;
      Ses.tik(700, .05, .06);
    }
    $$("[data-arac]").forEach((b) => b.addEventListener("click", () => goster(b.dataset.arac)));
  }

  /* ---------------- YAPBOZ (yırtık fiş) ---------------- */
  function fisIci(k) {
    return `<div class="fis-tam">${k.fis.map((s, i) => `<div class="${i < 2 ? "kalin" : ""}">${esc(s)}</div>`).join("")}${k.elNot ? `<div class="el-not">${esc(k.elNot)}</div>` : ""}</div>`;
  }
  function yapbozHTML(id, k) {
    if (D.yapboz[id]) return `<div class="yapboz-bitti">${fisIci(k)}</div>`;
    return `<p class="m-alt">${esc(k.ust || "")}</p><div class="yapboz-alan" id="ybAlan">${[0, 1, 2, 3].map((i) => `<div class="yb-yuva" data-yuva="${i}"></div>`).join("")}</div>
      <div class="yb-tepsi" id="ybTepsi"></div>`;
  }
  function yapbozKur(id, k) {
    if (D.yapboz[id]) return;
    const yer = [null, null, null, null]; let secili = null;
    const sira = [2, 0, 3, 1];
    const parca = (i) => `<div class="yb-parca p${i}" data-parca="${i}"><div class="yb-ic">${fisIci(k)}</div></div>`;
    function ciz() {
      $("#ybTepsi").innerHTML = sira.filter((i) => !yer.includes(i)).map(parca).join("") || "";
      $$(".yb-yuva").forEach((y, j) => { y.innerHTML = yer[j] === null ? "" : parca(yer[j]); });
      $$("[data-parca]").forEach((p) => p.classList.toggle("secili", +p.dataset.parca === secili));
    }
    $("#modalIcerik").addEventListener("click", function tik(e) {
      if (!$("#ybAlan")) { $("#modalIcerik").removeEventListener("click", tik); return; }
      const p = e.target.closest("[data-parca]"), y = e.target.closest("[data-yuva]");
      if (p && p.closest("#ybTepsi")) { secili = +p.dataset.parca; Ses.kagit(); ciz(); return; }
      if (y) {
        const j = +y.dataset.yuva;
        if (yer[j] !== null) { yer[j] = null; Ses.tik(500, .04, .05); ciz(); return; }
        if (secili === null) return;
        yer[j] = secili; secili = null; Ses.tik(900, .05, .06); ciz();
        if (yer.every((v, i) => v === i)) {
          D.yapboz[id] = true; kaydet(); Ses.basari(); bildir("🧩 Parçalar birleşti!");
          setTimeout(() => delilAc(id), 700);
        }
      }
    });
    ciz();
  }

  /* ---------------- İFADE ---------------- */
  function ifadeAc(kisi) {
    const f = V.ifadeler.find((x) => x.kisi === kisi), k = V.kisiler[kisi];
    D.kisiOkundu[kisi] = true; kaydet();
    const id = "ifade_" + kisi;
    let h = `<div class="tutanak"><div class="t-ust"><img src="${img(k.portre)}" alt=""><div><small>${esc(f.baslik.toUpperCase())} · ${esc(V.ifadeTarihi || "23.01.2027")}</small><b>${esc(k.ad)}</b><span>${esc(k.rol)}</span></div></div>
      ${f.soru.map(([s, c], i) => `<div class="sr"><div class="sor">S: ${esc(s)}</div><div class="cvp ${D.isaret[id + ":" + i] ? "isaret" : ""}" data-isaret="${id}:${i}">C: ${esc(c)}</div></div>`).join("")}
      ${f.ekler ? `<div class="ekler">${f.ekler.map((e) => `<button data-ek="${e}">📎 ${esc(V.deliller[e].ad)}</button>`).join("")}</div>` : ""}</div>`;
    modalAc(h); isaretKur(id);
    $$("[data-ek]").forEach((b) => b.addEventListener("click", () => delilAc(b.dataset.ek)));
  }

  /* ---------------- GÖREV ---------------- */
  function gorevKartGuncelle() {
    if (D.asama >= 4) { $("#gkNo").textContent = "VAKA KAPANDI"; $("#gkAd").textContent = V.bitisBaslik || "Usturlap bulundu!"; $("#gkIlerleme").style.width = "100%"; $("#btnCevapla").textContent = "Sonuç"; $("#gorevHapMetin").textContent = "Çözüldü ✔"; return; }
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
      <button class="dugme altin" id="btnGonder">Cevabımı Gönder</button></div>
      <div class="yildiz-durum" id="yildizDurum">${yildizDurum()}</div>`;
    modalAc(h);
    $$(".secenek").forEach((b) => b.addEventListener("click", () => {
      const i = +b.dataset.s, j = +b.dataset.c; sec[i] = j; kaydet();
      $$(`.secenek[data-s="${i}"]`).forEach((x) => x.classList.toggle("secili", +x.dataset.c === j)); Ses.tik(800, .04, .06);
    }));
    $("#btnIpucu").addEventListener("click", () => {
      if (D.ipucu[g.id] >= 3) return; D.ipucu[g.id]++; kaydet();
      $("#ipucuKutu").innerHTML = ipucuHTML(g);
      const b = $("#btnIpucu"); b.textContent = `💡 İpucu al (${3 - D.ipucu[g.id]} kaldı)`; if (D.ipucu[g.id] >= 3) b.disabled = true;
      const yd = $("#yildizDurum"); if (yd) yd.innerHTML = yildizDurum();
      Ses.tik(1200, .1, .06);
    });
    $("#btnGonder").addEventListener("click", () => gonder(g));
    bekleKur();
  }
  function yildizSay() {
    const ceza = (D.ipucu[1] + D.ipucu[2] + D.ipucu[3]) * 0.5 + D.yanlis[1] + D.yanlis[2] + D.yanlis[3];
    return ceza <= 2 ? 3 : ceza <= 5 ? 2 : 1;
  }
  function yildizDurum() {
    const y = yildizSay();
    return `Şu anki rütbe: <b>${"⭐".repeat(y)}${"☆".repeat(3 - y)}</b> · Her yanlış deneme 1, her ipucu yarım puan götürür.`;
  }
  let bekleSaat = null;
  function bekleKur() {
    const b = $("#btnGonder"); if (!b) return;
    clearInterval(bekleSaat);
    const tik = () => {
      if (!document.body.contains(b)) { clearInterval(bekleSaat); return; }
      const k = Math.ceil(((D.bekle || 0) - Date.now()) / 1000);
      if (k > 0) { b.disabled = true; b.textContent = `🔎 Delillere bak… ${k}`; }
      else { b.disabled = false; b.textContent = "Cevabımı Gönder"; clearInterval(bekleSaat); }
    };
    tik(); if ((D.bekle || 0) > Date.now()) bekleSaat = setInterval(tik, 250);
  }
  function ipucuHTML(g) { return g.ipuclari.slice(0, D.ipucu[g.id]).map((t, i) => `<div class="ipucu"><b>İpucu ${i + 1}:</b> ${esc(t)}</div>`).join(""); }

  function gonder(g) {
    const sec = D.cevap[g.id];
    if (g.sorular.some((q, i) => sec[i] === undefined)) { $("#sonucMesaj").innerHTML = `<div class="sonuc-mesaj yanlis">Önce bütün soruları cevapla.</div>`; Ses.hata(); return; }
    if ((D.bekle || 0) > Date.now()) return;
    const dogru = g.sorular.filter((q, i) => sec[i] === q.d).length;
    const hangi = g.sorular.map((q, i) => sec[i] === q.d ? 0 : i + 1).filter(Boolean);
    D.gonderim = (D.gonderim || []).concat({ g: g.id, c: g.sorular.map((q, i) => sec[i]).join(""), y: hangi.join(""), s: D.sure }).slice(-80);
    if (dogru === g.sorular.length) {
      D.bitis = D.bitis || {}; D.bitis[g.id] = D.sure; kaydet();
      Ses.basari(); Ses.damga();
      $("#sonucMesaj").innerHTML = `<div class="sonuc-mesaj dogru">✔ Hepsi doğru! Harika iş, Dedektif.</div>`;
      $("#btnGonder").disabled = true;
      setTimeout(() => { $("#modal").hidden = true; asamaGec(g.id); }, 1300);
    } else {
      D.yanlis[g.id]++;
      D.bekle = Date.now() + Math.min(10 * D.yanlis[g.id], 30) * 1000;
      kaydet(); Ses.hata();
      const f = $("#gorevForm"); f.classList.remove("titre"); void f.offsetWidth; f.classList.add("titre");
      const kalan = 3 - D.ipucu[g.id];
      const yol = D.yanlis[g.id] >= 3
        ? ` Bir daha bakman gereken: <b>${hangi.join(". ve ")}. soru</b>. Önce o sorunun delilini bul, sonra seç.`
        : D.yanlis[g.id] === 2
          ? " Dedektif tahmin etmez, delil gösterir. Her cevabın için kendine sor: “Bunu hangi delil söylüyor?” (Bir kez daha yanılırsan hangi soru olduğunu söylerim.)"
          : " Dedektif aceleye gelmez. Delillerine bir daha bak; her cevabın arkasında bir delil olsun.";
      const ip = kalan > 0 ? ` <br>Takıldıysan <b>💡 İpucu al</b>: ipucu, yanlış denemenin yarısı kadar puan götürür.` : "";
      $("#sonucMesaj").innerHTML = `<div class="sonuc-mesaj yanlis">Cevaplarından en az biri delillerle uyuşmuyor.${yol}${ip}</div>`;
      const yd = $("#yildizDurum"); if (yd) yd.innerHTML = yildizDurum();
      bekleKur();
    }
  }

  function asamaGec(id) {
    const a2 = V.asama2 || { bildirim: "📂 Yeni: 4 ifade ve 3 yer açıldı" }, a3 = V.asama3 || { yer: "fotograf", bildirim: "⏱️ Selin lobide! Fotoğraf odasındasın." };
    if (id === 1) sinema("gorev1", () => { D.asama = 2; kaydet(); masaAc(); sekme = "kisiler"; ciz(); bildir(a2.bildirim); setTimeout(kodKarti, 1600); });
    if (id === 2) sinema("gorev2", () => { D.asama = 3; kaydet(); masaAc(); sekme = "yerler"; yerAcik = a3.yer; D.ziyaret[a3.yer] = true; ciz(); bildir(a3.bildirim); });
    if (id === 3) sinema("final", () => { D.asama = 4; kaydet(); sonEkrani(); });
  }

  /* ilk görevden sonra bir kez: dedektif kartı (kayıt kodu) */
  window.kodKarti = () => kodKarti(true);
  function kodKarti(zorla) {
    let gor = false; try { gor = Depo.getItem("kayip-usturlap-kodkart") === D.kod || ["*", D.kod].includes(Ham.al("kayip-usturlap-kodkart")); } catch (e) {}
    if ((gor && !zorla) || !D.kod) return;
    try { Depo.setItem("kayip-usturlap-kodkart", D.kod); } catch (e) {}
    const kod = Bulut.goster(D.kod), bag = location.origin + location.pathname + (SAYFA ? "" : "?k=" + D.kod.toLowerCase());
    modalAc(`<h3>🪪 Dedektif Kartın</h3>
      <p class="m-alt">Tebrikler, ilk görevi çözdün! Bu senin dedektif numaran. İlerlemen bu numarayla saklanıyor.</p>
      <div class="kod-kart"><small>DEDEKTİF NO</small><b>${esc(kod)}</b><span>${esc(AD)} Dedektiflik Bürosu</span></div>
      <p class="m-alt">Bir kâğıda yaz ya da büyüklerine söyle. ${C ? "Başka bir cihazda oynarsan <b>kendi bağlantını</b> açman yeter." : "Başka bir cihazda oynarsan girişte <b>“Kayıt kodunla devam et”</b> düğmesine bu numarayı yazman yeter."} Numarayı menüde (☰) her zaman görebilirsin.</p>
      <div class="kod-dugmeler"><button class="dugme kucuk" id="kodKopya">Numarayı kopyala</button><button class="dugme kucuk" id="bagKopya">Kendi bağlantımı kopyala</button><button class="dugme altin" data-kapat>Tamam, devam!</button></div>`);
    const kopya = (t, el) => { (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => { el.textContent = "✔ Kopyalandı"; }, () => { prompt("Kopyala:", t); }); };
    $("#kodKopya").addEventListener("click", (e) => kopya(kod, e.currentTarget));
    $("#bagKopya").addEventListener("click", (e) => kopya(bag, e.currentTarget));
    $("#modalIcerik [data-kapat]").addEventListener("click", modalKapat);
  }

  /* ---------------- SON ---------------- */
  function sonEkrani() {
    ekran("son"); $("#son").scrollTop = 0;
    const ip = D.ipucu[1] + D.ipucu[2] + D.ipucu[3], yn = D.yanlis[1] + D.yanlis[2] + D.yanlis[3];
    const y = yildizSay();   // ipucu yarım ceza; ipucu almak yanlış denemekten iyidir
    $("#yildizlar").innerHTML = [0, 1, 2].map((i) => `<span class="${i < y ? "" : "bos"}" style="animation-delay:${0.9 + i * 0.25}s">⭐</span>`).join("");
    $("#rutbe").textContent = y === 3 ? "Rütbe: Baş Dedektif" : y === 2 ? "Rütbe: Usta Dedektif" : "Rütbe: Dedektif";
    const dk = Math.max(1, Math.round(D.sure / 60));
    $("#istatistik").textContent = `${dk} dakika · ${ip} ipucu · ${yn} yanlış deneme`;
    $("#sonZaman").innerHTML = V.zaman.map(([s, m], i) => `<li style="animation-delay:${1.4 + i * 0.18}s"><b>${s}</b>${esc(m)}</li>`).join("");
    const t = new Date();
    $("#belgeTarih").textContent = t.toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" }) + " · Vaka Dosyası " + V.dosyaNo;
    setTimeout(() => Ses.damga(), 400);
    const yk = $("#sonYaprak"); yk.hidden = !V.yaprak;
    if (V.yaprak) try { const b = yerelOku(BULUNAN) || []; if (!b.includes(VNO)) Depo.setItem(BULUNAN, JSON.stringify([...b, VNO])); } catch (e) {}
    if (V.yaprak) { yk.innerHTML = `<i>${esc(V.yaprak.harf)}</i><span><b>İlim Defteri'ne bir yaprak döndü</b>${esc(V.yaprak.baslik)}</span><em>Defteri aç ▸</em>`; yk.onclick = () => ilimDefteri(VNO); }
    if (V.yaprak && YAPRAKLAR.filter(yaprakVar).length >= 10) { yk.innerHTML = `<i>${esc(V.yaprak.harf)}</i><span><b>On yaprak tamamlandı!</b>İlim Defteri'nin son sayfası açıldı</span><em>Son sayfayı aç ▸</em>`; yk.onclick = () => ilimDefteri(99); }
    const sira = Object.keys(window.VAKALAR).map(Number).sort((a, b) => a - b), so = sira.find((n) => n > VNO && asamasi(n) < 4) || sira.find((n) => n !== VNO && asamasi(n) < 4);
    const bs = $("#btnSiradaki"); bs.hidden = !so; if (so) { bs.textContent = `Sıradaki: ${window.VAKALAR[so].ad} ▸`; bs.onclick = () => dosyaAc(so); }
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
      <div><b>📁</b><span><button class="dugme kucuk" id="mDosyalar">Vaka dosyaları (başka dosya seç)</button></span></div>
      ${YAPRAKLAR.length ? `<div><b>📖</b><span><button class="dugme kucuk" id="mIlim">İlim Defteri</button></span></div>` : ""}
      <div><b>☁️</b><span><strong>Kayıt kodun: <span class="kayit-kod">${esc(Bulut.goster(D.kod))}</span></strong><br><small id="bulutDurum">${Bulut.yazi()}</small><br>${C ? "<small>Bu defter yalnız " + esc(AD) + " içindir.</small>" : `<small>Başka bir cihazda devam etmek için bu kodu not et.</small><br><button class="dugme kucuk" id="mKod">Başka cihazdaki kaydı getir</button>`}</span></div>
      <div><b>🗑️</b><span><button class="dugme kucuk" id="mSifirla">Vakayı baştan başlat</button></span></div></div>`);
    $("#mKod") && $("#mKod").addEventListener("click", kodlaGetir);
    $("#mDosyalar").addEventListener("click", () => { $("#modal").hidden = true; metinleriKur(); girisGuncelle(); ekran("giris"); yagmur(true); });
    $("#mGiris").addEventListener("click", () => { $("#modal").hidden = true; sinema("giris", () => masaAc()); });
    $("#mRehber").addEventListener("click", rehberGoster);
    $("#mIlim") && $("#mIlim").addEventListener("click", () => { modalKapat(); ilimDefteri(); });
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
