// Gizli Ada — çekirdek: yardımcılar, ses, kayıt, durum
window.Ada = (() => {
  const SURUM = 14;
  const ONIZLEME = location.hash === "#onizleme";   // önizleme: her bölge açık, ilerleme saklanmaz
  const sahne = document.getElementById("sahne");
  const $ = (s, r = document) => r.querySelector(s);
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const bekle = (ms) => new Promise((r) => setTimeout(r, ms));
  const simdi = () => Date.now();
  const rast = (n) => Math.floor(Math.random() * n);
  const karistir = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rast(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const bugun = () => { const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
  // sayılara doğru ek: 3’ün, 6’nın, 40’ın · 3’e, 6’ya, 9’a
  const SAYIEK = (n) => { n = Math.abs(n); const b = n % 10, o = (n % 100) - b; if (n === 0) return ["ın", "a"]; if (b) return [["in", "e"], ["nin", "ye"], ["ün", "e"], ["ün", "e"], ["in", "e"], ["nın", "ya"], ["nin", "ye"], ["in", "e"], ["un", "a"]][b - 1]; if (o) return [["un", "a"], ["nin", "ye"], ["un", "a"], ["ın", "a"], ["nin", "ye"], ["ın", "a"], ["in", "e"], ["in", "e"], ["ın", "a"]][o / 10 - 1]; return n % 1000 ? ["ün", "e"] : ["in", "e"]; };
  const ek = { nin: (n) => n + "’" + SAYIEK(n)[0], e: (n) => n + "’" + SAYIEK(n)[1] };
  const tikla = (e, f) => { e.addEventListener("pointerdown", (ev) => { ev.preventDefault(); f(ev); }); return e; };

  // ---------- ses ----------
  const Ses = (() => {
    let ctx = null; const tampon = {}; let acik = true; let calan = null;
    const KLIPLER = ["hosgeldin", "tamam", "dinle", "sayi_duz", "sayi_ters", "hikaye", "h1", "h2",
      "r0", "r1", "r2", "r3", "r4", "r5", "r6", "r7", "r8", "r9",
      "y1", "y2", "y3", "y4", "y5", "y6", "y7", "y8", "y9", "y10", "y11", "y12", "y13", "y14", "y15", "y16", "y17", "y18", "y19", "y20", "y21", "y22", "h3", "h4", "ada2", "ada3", "mesaj"];
    function ac() {   // ilk dokunuşta çağrılır
      try { if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state === "suspended") ctx.resume(); } catch (e) {}
      return ctx;
    }
    async function yukle(ad) {
      if (tampon[ad] || !ctx) return tampon[ad];
      try { const r = await fetch("ses/" + ad + ".mp3"); if (!r.ok) throw new Error(r.status); const a = await r.arrayBuffer(); tampon[ad] = await new Promise((ok, hata) => { const z = ctx.decodeAudioData(a, ok, hata); if (z && z.catch) z.catch(() => {}); }); } catch (e) { tampon[ad] = null; }
      return tampon[ad];
    }
    function onYukle() { if (ctx) KLIPLER.forEach((k) => yukle(k)); }
    // klibi çalar; bitince çözülür. Ses yoksa hemen çözülür ve false döner.
    async function cal(ad) {
      ac(); const b = await yukle(ad);
      if (!b || !ctx) return false;
      return new Promise((ok) => {   // susturulsa da, tablet sesi kesse de mutlaka çözülür: oyun sesi beklerken takılmaz
        try { const s = ctx.createBufferSource(); s.buffer = b; s.connect(ctx.destination); s.bitir = ok; s.onended = () => { if (calan === s) calan = null; ok(true); }; calan = s; s.start(); setTimeout(() => ok(true), b.duration * 1000 + 1500); }
        catch (e) { ok(false); }
      });
    }
    function sus() { try { if (calan) { const c = calan; calan = null; c.onended = null; if (c.bitir) c.bitir(false); c.stop(); } } catch (e) {} }
    function sure(ad) { return tampon[ad] ? tampon[ad].duration : 0; }
    // küçük efektler: sentezlenir
    function fx(tur, kat) { kat = kat || 1;
      if (!ctx || !acik) return;
      try {
        const t = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain(); o.connect(g); g.connect(ctx.destination);
        const N = { ding: [880, 1320, .18, "sine"], pop: [520, 700, .09, "triangle"], yumusak: [300, 260, .12, "sine"], tik: [660, 660, .05, "square"], zafer: [660, 1320, .5, "triangle"] }[tur] || [600, 600, .1, "sine"];
        o.type = N[3]; o.frequency.setValueAtTime(N[0] * kat, t); o.frequency.exponentialRampToValueAtTime(N[1] * kat, t + N[2]);
        g.gain.setValueAtTime(tur === "tik" ? .04 : .12, t); g.gain.exponentialRampToValueAtTime(.001, t + N[2] + .05);
        o.start(t); o.stop(t + N[2] + .08);
      } catch (e) {}
    }
    return { ac, cal, sus, fx, hazirla: (ad) => { yukle(ad); }, onYukle, sure, get hazir() { return !!ctx; } };
  })();

  // ---------- kayıt ----------
  // İki arka uç: Claude sayfasında oradaki veritabanı; kendi sitede oda veritabanı (aynı kayıt, parça parça).
  const Kayit = (() => {
    const KUYRUK = "ada-kuyruk-v1", GK = "ada-giris-v1", PARCA = 1900; let akiyor = false, db = null, saat = null;
    const FB = { k: "AIzaSyCr9eR9eEbLdc-KpTGdObr4wIE86K1eFM0", db: "https://ders-odasi-raufenc-default-rtdb.europe-west1.firebasedatabase.app", oda: "gizliada" };
    const claudeVar = !!(window.claude && window.claude.use), fbVar = !claudeVar && !!FB.k;
    const oku = () => { try { return JSON.parse(localStorage.getItem(KUYRUK)) || []; } catch (e) { return []; } };
    const yazK = (k) => { try { localStorage.setItem(KUYRUK, JSON.stringify(k.slice(-60))); } catch (e) {} };
    let cn = ""; try { cn = localStorage.getItem("ada-cihaz") || ""; if (!cn) { cn = Math.random().toString(36).slice(2, 8); localStorage.setItem("ada-cihaz", cn); } } catch (e) {}

    // --- oda veritabanı: anonim giriş, kayıtlar <anahtar>-0..n ve <anahtar>-ozet olarak yazılır
    let tok = null, girisHata = 0;
    async function token() {
      if (tok && tok.son > simdi()) return tok.t;
      try { const c = JSON.parse(localStorage.getItem(GK)); if (c && c.son > simdi()) { tok = c; return c.t; } if (c && c.r) tok = c; } catch (e) {}
      let j = null;
      if (tok && tok.r) {
        try {
          const r = await fetch("https://securetoken.googleapis.com/v1/token?key=" + FB.k, { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: "grant_type=refresh_token&refresh_token=" + encodeURIComponent(tok.r) });
          const x = await r.json(); if (x.id_token) j = { idToken: x.id_token, refreshToken: x.refresh_token };
        } catch (e) {}
      }
      if (!j) {
        if (simdi() - girisHata < 30000) throw new Error("bekle");
        const r = await fetch("https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=" + FB.k, { method: "POST", headers: { "Content-Type": "application/json" }, body: '{"returnSecureToken":true}' });
        j = await r.json();
      }
      if (!j.idToken) { girisHata = simdi(); throw new Error("giriş"); }
      tok = { t: j.idToken, r: j.refreshToken, son: simdi() + 50 * 60000 };
      try { localStorage.setItem(GK, JSON.stringify(tok)); } catch (e) {}
      return tok.t;
    }
    const anahtar = (yol) => String(yol).replace(/[^A-Za-z0-9_-]+/g, "-");
    const adres = (ek) => FB.db + "/do-odalar/" + FB.oda + "/kisiler" + ek;
    async function fbYaz(yol, veri) {
      const metin = JSON.stringify(veri), n = Math.ceil(metin.length / PARCA), a = anahtar(yol), g = {};
      if (n > 40) return;   // sığmayacak kadar büyük kayıt atılır
      for (let i = 0; i < n; i++) g[a + "-" + i] = { m: metin.slice(i * PARCA, (i + 1) * PARCA) };
      g[a + "-ozet"] = { m: JSON.stringify({ n, t: simdi(), tur: veri.tur || "", durum: veri.durum || "", gun: veri.gun || 0, ist: veri.ist || 0, oyun: veri.oyun || "", cn }) };
      const t = await token();
      const r = await fetch(adres(".json?auth=" + t), { method: "PATCH", keepalive: true, body: JSON.stringify(g) });
      if (r.status === 401 && tok) tok.son = 0;   // giriş eskimiş olabilir; sonraki denemede yenilenir
      if (!r.ok) throw new Error(r.status);
    }
    // Dedektif Bürosu: numara, kızın kendi Dedektif sayfasındakiyle aynıdır. Dosyaların yalnız özeti okunur, oraya hiçbir şey yazılmaz
    async function buro() {
      if (!fbVar) return null; const k = "aysek4m7";
      const t = await token(), q = "&orderBy=" + encodeURIComponent('"$key"') + "&startAt=" + encodeURIComponent('"' + k + '-"') + "&endAt=" + encodeURIComponent('"' + k + '-~"');
      const r = await fetch(FB.db + "/do-odalar/kusturlap/kisiler.json?auth=" + t + q); if (!r.ok) return null;
      const d = {}; Object.entries(await r.json() || {}).forEach(([a, v]) => { if (/-[b-o]?ozet$/.test(a)) try { const o = JSON.parse(v.m); d[o.dosya] = { as: o.asama, t: o.t }; } catch (e) {} });
      return { d };
    }
    async function fbAl(yol) {
      const t = await token(), a = anahtar(yol);
      const q = "&orderBy=" + encodeURIComponent('"$key"') + "&startAt=" + encodeURIComponent('"' + a + '-"') + "&endAt=" + encodeURIComponent('"' + a + '-~"');
      const r = await fetch(adres(".json?auth=" + t + q)); if (!r.ok) return null;
      const j = await r.json(); if (!j || !j[a + "-ozet"]) return null;
      const o = JSON.parse(j[a + "-ozet"].m); let m = "";
      for (let i = 0; i < o.n; i++) { if (!j[a + "-" + i]) return null; m += j[a + "-" + i].m; }
      return JSON.parse(m);
    }

    const hazir = (async () => {
      if (claudeVar) { try { db = await window.claude.use("db"); } catch (e) { db = null; } }
      if (db || fbVar) akit();
      return db || (fbVar ? "oda" : null);
    })();
    const gonder = (s) => (db ? db.doc(s.yol).set(s.veri) : fbYaz(s.yol, s.veri));
    async function akit() {
      if (!(db || fbVar) || akiyor) return; akiyor = true; clearTimeout(saat);
      try {
        let k = oku();
        while (k.length) {
          const s = k[0];
          try { await gonder(s); }
          catch (e) {   // altı kez gönderilemeyen kayıt sıradan çıkar, ötekileri tıkamasın
            const k2 = oku(), bas = k2.find((x) => x.yol === s.yol && x.t === s.t);
            if (bas) { bas.h = (bas.h || 0) + 1; yazK(bas.h >= 6 ? k2.filter((x) => x !== bas) : k2); }
            throw e;
          }
          k = oku().filter((x) => !(x.yol === s.yol && x.t === s.t)); yazK(k);
        }
      } catch (e) { saat = setTimeout(akit, 20000); }
      akiyor = false;
    }
    // aynı yol yeniden yazılırsa kuyruktaki eskisinin yerini alır
    function yaz(yol, veri) {
      if (ONIZLEME) return;
      const k = oku().filter((x) => x.yol !== yol); k.push({ yol, veri: Object.assign({ cn }, veri), t: simdi() }); yazK(k); akit();
    }
    async function al(yol) {
      const d = await Promise.race([hazir, bekle(6000).then(() => null)]);
      if (!d) return null;
      try {
        if (db) { const s = await Promise.race([db.doc(yol).get(), bekle(6000).then(() => null)]); return s && s.exists ? s.data() : null; }
        return await Promise.race([fbAl(yol), bekle(8000).then(() => null)]);
      } catch (e) { return null; }
    }
    window.addEventListener("online", akit);
    return { yaz, al, buro, hazir, get bagli() { return !!db || fbVar; } };
  })();

  // ---------- durum (ilerleme) ----------
  const Durum = (() => {
    const ANAHTAR = "ada-durum-v3", BULUT = "durum/oyuncu3";   // v3: denemelerden kalan ilerleme sıfırlandı
    let d = { gun: {}, kristal: 0, enIyi: 0, ilk: 0 };
    try { const y = JSON.parse(localStorage.getItem(ANAHTAR)); if (y && y.gun) d = Object.assign(d, y); } catch (e) {}
    function birlestir(u) {   // buluttaki ile cihazdaki: ilerleyen kazanır
      if (!u || !u.gun) return;
      Object.keys(u.gun).forEach((g) => {
        const a = d.gun[g] || { ist: [], tarih: "" }, b = u.gun[g];
        const n = Math.max(a.ist.length, (b.ist || []).length), ist = [];
        for (let i = 0; i < n; i++) ist[i] = !!(a.ist[i] || (b.ist || [])[i]);
        d.gun[g] = { ist, tarih: a.tarih || b.tarih || "" };
      });
      d.kristal = Math.max(d.kristal || 0, u.kristal || 0); d.enIyi = Math.max(d.enIyi || 0, u.enIyi || 0); ["rota", "sayi", "varil", "plan", "kim", "ada2", "ada3", "firtina"].forEach((x) => { d[x] = Math.max(d[x] || 0, u[x] || 0); }); ["esarp", "ceket", "etek"].forEach((x) => { d[x] = d[x] || u[x] || ""; }); ["kayik", "degson"].forEach((x) => { if (!d[x] && u[x]) d[x] = u[x]; }); d.tuzak = Math.max(d.tuzak || 0, u.tuzak || 0); if (u.bostan) d.bostan = Object.assign({}, u.bostan, d.bostan); if (u.yemegim && !d.yemegim) d.yemegim = u.yemegim; d.servis = Math.max(d.servis || 0, u.servis || 0); if (u.kara) d.kara = Object.assign({}, u.kara, d.kara); if (u.sefer) d.sefer = Object.assign({}, u.sefer, d.sefer); if (u.kel) { d.kel = d.kel || {}; Object.keys(u.kel).forEach((w) => { const a = d.kel[w] || [0, 0], b = u.kel[w]; if (b[0] + b[1] > a[0] + a[1]) d.kel[w] = b; }); }
      d.ilk = d.ilk && u.ilk ? Math.min(d.ilk, u.ilk) : (d.ilk || u.ilk || 0);
    }
    function sakla() {
      if (ONIZLEME) return;
      try { localStorage.setItem(ANAHTAR, JSON.stringify(d)); } catch (e) {}
      Kayit.yaz(BULUT, Object.assign({ t: simdi(), surum: SURUM }, d));
    }
    async function buluttanAl() { const u = await Kayit.al(BULUT); if (u) { birlestir(u); try { localStorage.setItem(ANAHTAR, JSON.stringify(d)); } catch (e) {} } return d; }
    // Günlük takibin bıraktığı başlangıç düzeyleri: durum/ayar = { oyun: düzey, t }. Yalnız bilinen oyunlar ve küçük sayılar geçer.
    const ayarlar = {}; const SINIR = { rota: 7, sayi: 10, varil: 7, plan: 7, kim: 5 };
    Kayit.al("durum/ayar").then((u) => { if (!u) return; Object.keys(SINIR).forEach((k) => { const n = u[k]; if (Number.isInteger(n) && n >= 1 && n <= SINIR[k] && (u.t || 0) > (d.t_ayar && d.t_ayar[k] || 0)) ayarlar[k] = [n, u.t]; }); }).catch(() => {});
    const ayar = (k, yedek) => { const a = ayarlar[k]; if (!a) return yedek; delete ayarlar[k]; d.t_ayar = Object.assign({}, d.t_ayar, { [k]: a[1] }); return a[0]; };   // her ayar bir kez kullanılır
    return { get v() { return d; }, sakla, buluttanAl, ayar };
  })();

  // ---------- görseller ----------
  const Gorsel = (() => {
    const depo = {}, yol = (ad) => "gorsel/" + ad + (ad.indexOf("bg_") === 0 ? ".jpg" : ".webp");
    const al = (ad) => { if (!depo[ad]) { const i = new Image(); i.src = yol(ad); depo[ad] = i; } return depo[ad]; };
    const hazir = (ad) => { const i = al(ad); return i.complete && i.naturalWidth > 0 ? i : null; };
    const onYukle = () => ["bg_acilis", "bg_harita", "bg_kosu", "kiz_kos", "bg_d_tahta", "bg_d_kum", "bg_d_su", "kayik", "cicek", "bg_kumsal", "bg_orman", "bg_magara", "bg_tepe", "bg_fener", "kiz_on", "kiz_arka", "kiz_asci", "kapi", "yildiz", "kaya", "palmiye", "kristal", "tas", "papagan", "atesbocegi", "yarasa", "kabuk", "parsomen", "tahta", "bg_harita2", "bg_kosu2", "bg_batik", "bg_carsi", "bg_selale", "bg_yanardag", "bg_saat", "marti", "kaplumbaga", "yengec", "ahtapot", "varil", "sise", "hazine", "miknatis", "kalkan", "kartarka", "cicek", "pusula", "bg_harita3", "bg_bahce", "bg_kopru", "bg_ocak", "bg_fenerler", "bg_kapi"].forEach(al);
    return { yol, al, hazir, onYukle };
  })();

  // ---------- arayüz yardımcıları ----------
  // Ana ekrandan açılınca iPad saat satırının yüksekliğini 0 bildiriyor: ekran boyundan hesaplanır
  function ustBosluk() {
    const k = document.documentElement.style; k.removeProperty("--us"); if (!navigator.standalone) return;
    const o = document.createElement("div"); o.style.cssText = "position:fixed;top:0;height:env(safe-area-inset-top,0px);visibility:hidden"; document.body.appendChild(o); const e = o.offsetHeight; o.remove();
    const b = (innerWidth > innerHeight ? Math.min : Math.max)(screen.width, screen.height) - innerHeight; if (e < 5 && b >= 15 && b <= 64) k.setProperty("--us", b + "px");
  }
  if (document.body) ustBosluk(); else document.addEventListener("DOMContentLoaded", ustBosluk); addEventListener("resize", () => setTimeout(ustBosluk, 60));
  // Eşarp rengi: seçilen renge göre kızın resmini boyar (yalnız turkuaz tonlar değişir)
  const ESARP = [["", "Turkuaz", 0, "#1B7A86"], ["mercan", "Mercan", 5, "#D9482F"], ["mor", "Menekşe", 8, "#7A4FC0"], ["pembe", "Gül", 12, "#D2558F"], ["altin", "Altın", 16, "#C98A12"], ["yesil", "Zümrüt", 20, "#2B8F4E"], ["mavi", "Safir", 26, "#2C62C9"], ["gece", "Gece", 32, "#3A3F55"]];
  // ceket ve etek: [ad, isim, gereken kristal, renk, desen, koşuda gereken metre]
  const CEKET = [["", "Hardal", 0, "#CF8F17"], ["kiremit", "Kiremit", 6, "#B4492C"], ["zeytin", "Zeytin", 10, "#76803A"], ["gulkurusu", "Gül kurusu", 14, "#BE7482"], ["krem", "Krem", 18, "#DCCBA6"], ["orman", "Orman", 22, "#2F7150"], ["kot", "Kot", 26, "#4C73A6"], ["lila", "Lila", 34, "#9474C4"], ["komur", "Kömür", 42, "#4A4E60"]];
  const ETEK = [["", "Lacivert", 0, "#2C3560"], ["bordo", "Bordo", 6, "#7E2438"], ["cam", "Çam", 10, "#1F6650"], ["murdum", "Mürdüm", 14, "#5E3676"], ["kahve", "Kahve", 18, "#70492F"], ["puan", "Puantiyeli", 20, "#2C3560", "puan"], ["cicek", "Çiçekli", 24, "#7E2438", "cicek"], ["kum", "Kum", 28, "#BFA274"], ["yildiz", "Yıldızlı", 34, "#2A2456", "yildiz"], ["ekose", "Ekose", 40, "#2C6252", "ekose"], ["firtina", "Fırtına", 0, "#39456E", "simsek", 1500], ["kristal", "Kristal", 50, "#177F92", "kristal"]];
  const kizDepo = {}, onalti = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)), yumus = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  const kirp = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
  const KREM = [250, 238, 212], ALTIN = [255, 205, 84];
  const DESEN = {   // (u, v): kızın boyuna göre konum; [örtme, renk] döner
    puan: (u, v) => { const a = 0.042, j = Math.floor(v / a), x = ((u + (j % 2) * a / 2) % a) - a / 2, y = (v % a) - a / 2; return [1 - yumus(0.0078, 0.0098, Math.hypot(x, y)), KREM]; },
    cicek: (u, v) => { const a = 0.062, j = Math.floor(v / a), uu = u + (j % 2) * a / 2, i = Math.floor(uu / a), h = kirp(i, j), x = uu - (i + 0.5) * a - (h - 0.5) * 0.014, y = v - (j + 0.5) * a - (kirp(j, i) - 0.5) * 0.014, r = Math.hypot(x, y); if (r < 0.0055) return [1, ALTIN]; const s = (h < 0.5 ? 0.0205 : 0.016) * (0.62 + 0.38 * Math.abs(Math.cos(2.5 * Math.atan2(y, x) + h * 6))); return [1 - yumus(s - 0.002, s, r), h < 0.5 ? [255, 190, 200] : KREM]; },
    yildiz: (u, v) => { const a = 0.056, j = Math.floor(v / a), uu = u + (j % 2) * a / 2, i = Math.floor(uu / a), h = kirp(i, j), x = uu - (i + 0.5) * a - (h - 0.5) * 0.02, y = v - (j + 0.5) * a - (kirp(j, i) - 0.5) * 0.02, r = Math.hypot(x, y), R = h < 0.45 ? 0.0165 : 0.0095, t = Math.abs(((Math.atan2(y, x) / (Math.PI * 2) * 5 + h + 10) % 1) - 0.5) * 2, s = R * (0.42 + 0.58 * Math.pow(t, 1.5)); return [1 - yumus(s - 0.0016, s + 0.0006, r), ALTIN]; },
    ekose: (u, v) => { const a = 0.07, x = (u % a) / a, y = (v % a) / a, ac = (x > 0.1 && x < 0.38 ? 0.34 : 0) + (y > 0.1 && y < 0.38 ? 0.34 : 0), ince = (x > 0.68 && x < 0.74) || (y > 0.68 && y < 0.74); return ince ? [0.85, ALTIN] : [ac, [196, 60, 54]]; },
    simsek: (u, v) => { const a = 0.088, j = Math.floor(v / a), uu = u + (j % 2) * a / 2, i = Math.floor(uu / a), h = kirp(i, j), x = (uu - (i + 0.5) * a) / 0.034 - (h - 0.5) * 0.5, y = (v - (j + 0.5) * a) / 0.034 + 0.5; if (y < -0.35 || y > 1.35) return [0, KREM]; const ust = y < 0.52, mer = ust ? 0.28 - (y + 0.35) * 0.42 : 0.3 - (y - 0.42) * 0.52, en = ust ? 0.2 : 0.2 * (1.35 - y) / 0.9; return [1 - yumus(en - 0.05, en + 0.03, Math.abs(x - mer)), ALTIN]; },
    kristal: (u, v) => { const a = 0.05, b = 0.075, p = u / a + v / b, q = u / a - v / b, fp = p - Math.floor(p), fq = q - Math.floor(q), ken = Math.min(fp, 1 - fp, fq, 1 - fq); if (ken < 0.05) return [0.8, [214, 250, 255]]; return [0.16 + 0.34 * kirp(Math.floor(p), Math.floor(q)), fp > fq ? [120, 235, 245] : [40, 90, 190]]; },
  };
  const bul = (L, ad) => L.find((e) => e[0] === ad) || L[0];
  function kiz(ad) {
    const v = Durum.v; return v.esarp || v.ceket || v.etek ? giydir(ad, bul(ESARP, v.esarp || ""), bul(CEKET, v.ceket || ""), bul(ETEK, v.etek || "")) : Gorsel.hazir(ad);
  }
  function giydir(ad, es, ce, et) {   // eşarbı, ceketi ve eteği ayrı ayrı boyar; gölgeler kalır
    const im = Gorsel.hazir(ad); if (!im) return im; const a = es[0] + "/" + ce[0] + "/" + et[0]; if (kizDepo[ad] && kizDepo[ad].a === a) return kizDepo[ad].c;
    try {
      const c = document.createElement("canvas"), W = c.width = im.naturalWidth, H = c.height = im.naturalHeight, x = c.getContext("2d", { willReadFrequently: true }); x.drawImage(im, 0, 0); const veri = x.getImageData(0, 0, W, H), p = veri.data;
      const kos = ad === "kiz_kos", kw = kos ? W / 9 : W, kh = kos ? H / 2 : H, boy = ad === "kiz_on" ? H * 1.9 : kh, E = es[0] ? onalti(es[3]) : null, C = ce[0] ? onalti(ce[3]) : null, T = et[0] ? onalti(et[3]) : null, D = et[4] ? DESEN[et[4]] : null, R = [0, 0, 0];
      for (let i = 0, n = 0; i < p.length; i += 4, n++) {
        if (p[i + 3] < 8) continue; const r = p[i], g = p[i + 1], b = p[i + 2], mx = Math.max(r, g, b), f = mx - Math.min(r, g, b); if (f < 8) continue;
        if (mx === r) {   // ceket: doygun hardal (ten ve çanta dışarıda kalır)
          if (!C || g < b) continue; const ton = 60 * (g - b) / f, s = f / mx, ag = yumus(21, 26, ton) * (1 - yumus(46, 52, ton)) * yumus(0.6, 0.74, s); if (ag < 0.02) continue;
          const l = Math.pow(mx / 200, 0.9), ek = l > 1.08 ? (l - 1.08) * 80 : 0; for (let k = 0; k < 3; k++) p[i + k] = Math.min(255, p[i + k] * (1 - ag) + (C[k] * l + ek) * ag); continue;
        }
        const ton = mx === g ? 60 * (2 + (b - r) / f) : 60 * (4 + (r - g) / f);
        if (ton >= 158 && ton <= 205) { if (!E || f < 14) continue; const l = mx / 134; for (let k = 0; k < 3; k++) p[i + k] = Math.min(255, E[k] * l + (l > 1.1 ? (l - 1.1) * 60 : 0)); continue; }
        if (!T || ton < 205 || ton > 262) continue; const ag = yumus(0.08, 0.2, f / mx); if (ag < 0.02) continue;
        const l = Math.pow(mx / 92, 0.85); R[0] = T[0]; R[1] = T[1]; R[2] = T[2];
        if (D) { const px = n % W, py = (n / W) | 0, k2 = (l - 1) * 0.011, d = D((px % kw) / boy + 1 + k2, (py % kh) / boy + 1 + k2 * 0.6); for (let k = 0; k < 3; k++) R[k] += (d[1][k] - R[k]) * d[0]; }
        const ek = l > 1.15 ? (l - 1.15) * 46 : 0; for (let k = 0; k < 3; k++) p[i + k] = Math.min(255, p[i + k] * (1 - ag) + (R[k] * l + ek) * ag);
      }
      x.putImageData(veri, 0, 0); kizDepo[ad] = { a, c }; return c;
    } catch (e) { return im; }
  }
  function kumasCiz(c, x) {   // dolaptaki kumaş parçası
    const g = c.getContext("2d"), W = c.width, v = g.createImageData(W, W), T = onalti(x[3]), D = x[4] ? DESEN[x[4]] : null;
    for (let j = 0; j < W; j++) for (let i = 0; i < W; i++) { const n = (j * W + i) * 4, d = D ? D(1 + i / W * 0.13, 1 + j / W * 0.13) : null, l = 1.06 - 0.16 * j / W + 0.06 * Math.sin(i / W * 9); for (let k = 0; k < 3; k++) v.data[n + k] = Math.min(255, (d ? T[k] + (d[1][k] - T[k]) * d[0] : T[k]) * l); v.data[n + 3] = 255; }
    g.putImageData(v, 0, 0);
  }
  function boya(ad, renk) {   // turkuaz tonları verilen renge çevirir
    const im = Gorsel.hazir(ad); if (!im) return im; const a = ad + renk; if (kizDepo[a]) return kizDepo[a];
    const hr = [1, 3, 5].map((i) => parseInt(renk.slice(i, i + 2), 16));
    try {
      const c = document.createElement("canvas"); c.width = im.naturalWidth; c.height = im.naturalHeight; const x = c.getContext("2d", { willReadFrequently: true }); x.drawImage(im, 0, 0); const v = x.getImageData(0, 0, c.width, c.height), p = v.data;
      for (let i = 0; i < p.length; i += 4) {
        const r = p[i], g = p[i + 1], b = p[i + 2]; if (p[i + 3] < 8) continue; const mx = Math.max(r, g, b), mn = Math.min(r, g, b), f = mx - mn; if (f < 14 || mx === r) continue;
        const ton = mx === g ? 60 * (2 + (b - r) / f) : 60 * (4 + (r - g) / f); if (ton < 158 || ton > 208) continue;
        const l = mx / 134; for (let k = 0; k < 3; k++) p[i + k] = Math.min(255, hr[k] * l + (l > 1.1 ? (l - 1.1) * 60 : 0));
      }
      x.putImageData(v, 0, 0); kizDepo[a] = c; return c;
    } catch (e) { return im; }
  }
  function kizResmi(ad) { const k = kiz(ad), i = el("img"); i.alt = ""; i.src = k && k.toDataURL ? k.toDataURL() : Gorsel.yol(ad); return i; }

  function temizle() { Ses.sus(); sahne.innerHTML = ""; }
  function ekran(cls, bg) { temizle(); document.documentElement.style.background = document.body.style.background = /denizli/.test(cls || "") ? "#026e82" : ""; const e = el("div", "ekran " + (cls || "") + (bg ? " sahneli" : "")); if (bg) e.style.backgroundImage = "url(" + Gorsel.yol(bg) + ")"; sahne.appendChild(e); return e; }
  function parla(x, y) { const p = el("div", "parla"); p.style.left = x + "px"; p.style.top = y + "px"; sahne.appendChild(p); setTimeout(() => p.remove(), 800); }
  // başlık + tek cümle + düğme; düğmeye basılınca çözülür
  function kartGoster(o) {
    return new Promise((ok) => {
      const e = ekran("orta", o.bg);
      const k = el("div", "kart");
      if (o.kiz) { const kz = kizResmi(typeof o.kiz === "string" ? o.kiz : "kiz_on"); kz.className = "kiz"; k.appendChild(kz); }
      if (o.rozet) k.appendChild(el("div", "rozet", `<img src="${Gorsel.yol(o.rozet)}" alt="">`));
      k.appendChild(el("h2", "", o.baslik));
      if (o.yazi) k.appendChild(el("p", "", o.yazi));
      const b = el("button", "dugme" + (o.renk ? " " + o.renk : ""), o.dugme || "Başla");
      tikla(b, () => { Ses.ac(); Ses.fx("pop"); ok(); });
      k.appendChild(b); e.appendChild(k);
    });
  }

  return { SURUM, ONIZLEME, sahne, $, el, bekle, simdi, rast, karistir, bugun, ek, tikla, Ses, Gorsel, Kayit, Durum, temizle, ekran, parla, kartGoster, ESARP, CEKET, ETEK, kumasCiz, kiz, boya, kizResmi, ayar: (k, y) => Durum.ayar(k, y), oyunlar: {} };
})();
