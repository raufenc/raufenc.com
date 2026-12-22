/* Vaka 6 eklenti bulmacaları — window.DELIL_TURLERI
   "v6_ay": lamba (Güneş), Dünya ve parmakla çevrilen Ay; gün ve saat değiştikçe Karagöl'den görünen gerçek gök çizilir.
   "v6_takvim": geriye çevrilen duvar takvimi; doğru yaprak fotoğrafın yanına iğnelenir.
   Ay ve Güneş'in yeri Meeus'un kısaltılmış dizileriyle hesaplanır; _yapim/araclar6/ay_hesap.py ile karşılaştırıldı (_test/ay_dogrula6.py). */
(function () {
  const EK = window.DELIL_TURLERI = window.DELIL_TURLERI || {};

  /* ================= GÖK HESABI ================= */
  const R = Math.PI / 180, sn = (x) => Math.sin(x * R), cs = (x) => Math.cos(x * R), mod = (x) => ((x % 360) + 360) % 360;
  const ENLEM = 37.0, BOYLAM = 32.0;
  const LT = [[0,0,1,0,6288774],[2,0,-1,0,1274027],[2,0,0,0,658314],[0,0,2,0,213618],[0,1,0,0,-185116],[0,0,0,2,-114332],[2,0,-2,0,58793],[2,-1,-1,0,57066],[2,0,1,0,53322],[2,-1,0,0,45758],[0,1,-1,0,-40923],[1,0,0,0,-34720],[0,1,1,0,-30383],[2,0,0,-2,15327],[0,0,1,2,-12528],[0,0,1,-2,10980],[4,0,-1,0,10675],[0,0,3,0,10034]];
  const BT = [[0,0,0,1,5128122],[0,0,1,1,280602],[0,0,1,-1,277693],[2,0,0,-1,173237],[2,0,-1,1,55413],[2,0,-1,-1,46271],[2,0,0,1,32573],[0,0,2,1,17198]];
  /* yıl, ay (1-12), gün, TSİ saat (24'ü geçebilir) → Jülyen günü */
  const jd = (y, a, g, s) => Date.UTC(y, a - 1, g) / 864e5 + 2440587.5 + (s - 3) / 24;
  function ayEkl(J) {
    const T = (J + 72 / 86400 - 2451545) / 36525;
    const L = 218.3164477 + 481267.88123421 * T, D = 297.8501921 + 445267.1114034 * T, M = 357.5291092 + 35999.0502909 * T,
      A = 134.9633964 + 477198.8675055 * T + 0.0087414 * T * T, F = 93.272095 + 483202.0175233 * T;
    let l = 0, b = 0;
    for (const [d, m, a, f, k] of LT) l += k * sn(d * D + m * M + a * A + f * F);
    for (const [d, m, a, f, k] of BT) b += k * sn(d * D + m * M + a * A + f * F);
    return { l: mod(L + l / 1e6), b: b / 1e6, p: 0.9508 + 0.0518 * cs(A) + 0.0095 * cs(2 * D - A) + 0.0078 * cs(2 * D) };
  }
  function gunesEkl(J) {
    const T = (J - 2451545) / 36525, M = 357.52911 + 35999.05029 * T;
    return { l: mod(280.46646 + 36000.76983 * T + 1.914602 * sn(M) + 0.019993 * sn(2 * M) - 0.0057), b: 0, p: 0 };
  }
  function yukseklik(J, k) {   // {y: yükseklik°, a: kuzeyden doğuya yön°}
    const e = 23.4356, ra = Math.atan2(sn(k.l) * cs(e) - Math.tan(k.b * R) * sn(e), cs(k.l)), de = Math.asin(sn(k.b) * cs(e) + cs(k.b) * sn(e) * sn(k.l));
    const H = (280.46061837 + 360.98564736629 * (J - 2451545) + BOYLAM) * R - ra;
    const y = Math.asin(sn(ENLEM) * Math.sin(de) + cs(ENLEM) * Math.cos(de) * Math.cos(H));
    const a = Math.atan2(Math.sin(H), Math.cos(H) * sn(ENLEM) - Math.tan(de) * cs(ENLEM));
    return { y: y / R - k.p * Math.cos(y), a: mod(a / R + 180) };
  }
  function gok(y, a, g, s) {
    const J = jd(y, a, g, s), m = ayEkl(J), gu = gunesEkl(J), M = yukseklik(J, m), G = yukseklik(J, gu);
    const uz = mod(m.l - gu.l), dA = G.a - M.a;
    return {
      ay: M, gunes: G, uz, k: (1 - cs(m.b) * cs(uz)) / 2,
      // aydınlık kenarın yönü: 0 = yukarı, 90 = sağ (güneye bakana göre)
      yon: Math.atan2(sn(dA) * cs(G.y), sn(G.y) * cs(M.y) - cs(G.y) * sn(M.y) * cs(dA)) / R
    };
  }
  /* s0–s1 saatleri arasında ufkun üstünde olduğu parçalar */
  function parcalar(y, a, g, s0, s1, ne, esik) {
    const o = [], f = (s) => gok(y, a, g, s)[ne].y - esik; let bas = f(s0) > 0 ? s0 : null, once = f(s0);
    for (let s = s0 + 0.25; s <= s1 + 1e-6; s += 0.25) {
      const v = f(s);
      if (once * v < 0) { let p = s - 0.25, q = s; for (let i = 0; i < 9; i++) { const m = (p + q) / 2; (f(p) * f(m) <= 0) ? q = m : p = m; } if (v > 0) bas = q; else { o.push([bas, q]); bas = null; } }
      once = v;
    }
    if (bas !== null) o.push([bas, s1]);
    return o;
  }
  const saatYaz = (s) => { const d = Math.round(s * 60) % 1440; return String(Math.floor(d / 60)).padStart(2, "0") + "." + String(d % 60).padStart(2, "0"); };
  const evreAdi = (k, artan) => k < 0.004 ? "ay görünmüyor" : k < 0.035 ? "ip gibi ince hilal" : k < 0.36 ? (artan ? "hilal" : "incelen ay") : k < 0.64 ? "yarım ay" : k < 0.975 ? "bir yanı eksik ay" : "yusyuvarlak ay";
  const yonAdi = (a) => a < 112 ? "doğuda" : a < 157 ? "güneydoğuda" : a < 203 ? "güneyde" : a < 248 ? "güneybatıda" : "batıda";
  const AYLAR = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
  window.V6GOK = { gok, parcalar, saatYaz };   // denemeler için

  /* ayın yüzü: r yarıçaplı daire, aydınlık kenarı "yon" yönünde (0 yukarı, 90 sağ) */
  function ayCiz(cx, cy, r, k, yon, ops) {
    const o = ops || {};
    if (k < 0.004 && !o.karanlik) return "";
    let E = Math.acos(1 - 2 * k) / R; if (k >= 0.004) E = Math.max(E, 27);   // çok ince hilal göze görünecek kadar kalınlaştırılır
    const c = Math.cos(E * R), rx = Math.abs(c) * r, id = "v6k" + Math.random().toString(36).slice(2, 8);
    const isik = `M0 ${-r}A${r} ${r} 0 0 1 0 ${r}A${rx.toFixed(2)} ${r} 0 0 ${c > 0 ? 0 : 1} 0 ${-r}Z`;
    const leke = r > 24 ? `<g clip-path="url(#${id})"><g transform="rotate(${90 - yon})" fill="#b9ad8d" opacity=".55"><ellipse cx="${-r * .3}" cy="${-r * .34}" rx="${r * .27}" ry="${r * .22}"/><ellipse cx="${r * .16}" cy="${-r * .28}" rx="${r * .2}" ry="${r * .17}"/><ellipse cx="${r * .38}" cy="${-r * .02}" rx="${r * .17}" ry="${r * .2}"/><ellipse cx="${-r * .46}" cy="${r * .08}" rx="${r * .2}" ry="${r * .3}"/><circle cx="${-r * .1}" cy="${r * .62}" r="${r * .08}"/></g></g>` : "";
    return `<g transform="translate(${cx} ${cy}) rotate(${(yon - 90).toFixed(1)})">${o.karanlik ? `<circle r="${r}" fill="#22303a" stroke="#40525e"/>` : ""}
      ${k < 0.004 ? "" : `<clipPath id="${id}"><path d="${isik}"/></clipPath><path d="${isik}" fill="${o.renk || "#fbf1cf"}"/>${leke}`}</g>`;
  }
  const yuz = (k, artan) => ayCiz(50, 50, 44, k, artan ? 90 : -90, { karanlik: true });

  /* ================= AY DÜZENİ ================= */
  const S0 = 17, S1 = 32, W = 460, H = 214, UFUK = 180;   // gök penceresi
  const gx = (a) => (a - 48) / 264 * W, gy = (y) => UFUK - y * 1.95;
  const YORUNGE = 122, MX = 190, MY = 172;                // düzenin ortası
  const YILDIZ = Array.from({ length: 110 }, (_, i) => { const u = (n) => { const x = Math.sin(i * 91.7 + n * 47.3) * 43758.5; return x - Math.floor(x); }; return [u(1) * W, u(2) * (UFUK - 6), 0.5 + u(3) * 1.1]; });

  EK.v6_ay = {
    ad: "Gök düzeni",
    notGizle(id, k, api) { return !api.durum(id).ok; },
    html(id, k, api) {
      const s = api.durum(id), esc = api.esc;
      if (!s.g) { s.g = 8; s.t = 21; s.yaz = {}; s.log = []; }
      return `<div class="v6ay" id="v6ay_${id}">
        <p class="m-alt v6-ust">${esc(k.ust)}</p>
        <div class="v6-iki">
          <div class="v6-duzen"><svg viewBox="0 0 380 344" id="v6Duzen" role="img" aria-label="Güneş, Dünya ve Ay düzeni"></svg></div>
          <div class="v6-sag">
            <div class="v6-gokbas" id="v6GokBas"></div>
            <svg class="v6-gok" viewBox="0 0 ${W} ${H}" id="v6Gok" role="img" aria-label="Karagöl'den görünen gök"></svg>
            <div class="v6-alt">
              <figure><img src="${api.img(k.foto)}" alt="Levent Bey'in fotoğrafı"><figcaption>Fotoğraf</figcaption></figure>
              <figure><svg viewBox="0 0 100 100" id="v6Yuz"></svg><figcaption>O günkü ay</figcaption></figure>
              <div class="v6-dugmeler"><div class="v6-gun"><button type="button" id="v6Eksi" aria-label="Bir gün geri">◀</button><b id="v6Gun"></b><button type="button" id="v6Arti" aria-label="Bir gün ileri">▶</button></div>
              <button type="button" class="dugme altin kucuk" id="v6Yaz">📝 Deftere yaz</button></div>
            </div>
          </div>
        </div>
        <div class="v6-cubuk" id="v6Cubuk"><svg viewBox="0 0 820 58" preserveAspectRatio="none" id="v6CubukSvg"></svg><div class="v6-yazilar" id="v6CubukYazi"></div><div class="v6-topuz" id="v6Topuz"><span></span></div></div>
        <div class="v6-hedef" id="v6Hedef"></div>
        <div class="v6-son" id="v6Son" aria-live="polite"></div>
      </div>`;
    },
    kur(id, k, api) {
      const { $, esc, Ses, kaydet, bildir } = api, s = api.durum(id), kok = $("#v6ay_" + id);
      const [Y, A, G] = k.gun0, tarih = (g) => { const d = new Date(Date.UTC(Y, A - 1, G + g - 1)); return d.getUTCDate() + " " + AYLAR[d.getUTCMonth()]; };
      const an = () => gok(Y, A, G + s.g - 1, s.t);
      let bekleyen = 0;
      const ciz = () => { if (!bekleyen) bekleyen = requestAnimationFrame(() => { bekleyen = 0; if (document.body.contains(kok)) hepsi(); }); };
      function hepsi() { const n = an(); duzen(n); gokCiz(n); cubuk(); hedefler(); }

      function duzen(n) {
        const x = (d, r) => MX + r * cs(d), y = (d, r) => MY - r * sn(d);
        const kisi = (s.t - 13) * 15;     // öğlen Güneş'e bakan yüz, gece yarısı arka yüz
        let h = `<defs><linearGradient id="v6isik" x1="1" x2="0"><stop offset="0" stop-color="#ffd977" stop-opacity=".34"/><stop offset="1" stop-color="#ffd977" stop-opacity="0"/></linearGradient>
          <clipPath id="v6cer"><rect width="380" height="344" rx="16"/></clipPath></defs><g clip-path="url(#v6cer)"><rect width="380" height="344" fill="#0c1a26"/>`;
        // Güneş ışığı
        h += `<rect x="150" y="0" width="230" height="344" fill="url(#v6isik)"/>`;
        for (let i = 0; i < 6; i++) h += `<path d="M366 ${36 + i * 55}h-26m7 -5l-7 5l7 5" stroke="#ffe39a" stroke-width="2" fill="none" opacity=".8"/>`;
        h += `<text x="372" y="20" class="v6-t" text-anchor="end" fill="#ffe39a">☀ Güneş bu yanda</text>`;
        // gözlemcinin görebildiği gök: Dünya'ya teğet çizginin üst yanı
        const tx = x(kisi, 30), ty = y(kisi, 30), ux = -sn(kisi), uy = -cs(kisi), dx = cs(kisi), dy = -sn(kisi), B = 520;
        h += `<path d="M${tx + ux * B} ${ty + uy * B}L${tx - ux * B} ${ty - uy * B}L${tx - ux * B + dx * B} ${ty - uy * B + dy * B}L${tx + ux * B + dx * B} ${ty + uy * B + dy * B}Z" fill="#8fd0e8" opacity=".13"/>
          <path d="M${tx + ux * B} ${ty + uy * B}L${tx - ux * B} ${ty - uy * B}" stroke="#8fd0e8" stroke-width="1.5" stroke-dasharray="5 5" opacity=".75"/>`;
        h += `<circle cx="${MX}" cy="${MY}" r="${YORUNGE}" fill="none" stroke="#5f7785" stroke-width="1.5" stroke-dasharray="2 6"/>`;
        // günler
        for (let g = 1; g <= 29; g++) { const u = gok(Y, A, G + g - 1, 23.5).uz, sec = g === s.g; h += `<text x="${x(u, 150).toFixed(1)}" y="${(y(u, 150) + 4).toFixed(1)}" text-anchor="middle" class="v6-g${sec ? " sec" : ""}">${g}</text>`; }
        // Dünya
        h += `<circle cx="${MX}" cy="${MY}" r="30" fill="#2f7fb0"/><path d="M${MX - 4} ${MY - 24}q14 2 16 13t-8 13t-14 -8t-4 -12t10 -6zM${MX - 20} ${MY + 6}q12 -3 14 6t-6 9q-9 -4 -8 -15z" fill="#5da26a"/>
          <path d="M${MX} ${MY - 30}A30 30 0 0 0 ${MX} ${MY + 30}Z" fill="#050b12" opacity=".72"/>`;
        h += `<g transform="translate(${tx} ${ty}) rotate(${90 - kisi})"><circle cy="-13" r="4.5" fill="#1c8f93"/><path d="M-5 0L0 -10L5 0Z" fill="#e2aa3c"/></g>`;
        // Ay
        const mx = x(n.uz, YORUNGE), my = y(n.uz, YORUNGE);
        h += `<circle cx="${mx}" cy="${my}" r="25" fill="#f1c66a" opacity=".16"/><circle cx="${mx}" cy="${my}" r="25" fill="none" stroke="#f1c66a" stroke-width="1.5" opacity=".8"/>
          <circle cx="${mx}" cy="${my}" r="15" fill="#232f38"/><path d="M${mx} ${my - 15}A15 15 0 0 1 ${mx} ${my + 15}Z" fill="#fbf1cf"/>`;
        h += `</g>`;
        $("#v6Duzen").innerHTML = h;
      }

      function gokCiz(n) {
        const g = n.gunes.y, m = n.ay, gece = Math.max(0, Math.min(1, (-g - 4) / 12)), parlak = m.y > 0 ? n.k * Math.min(1, m.y / 15) : 0;
        const ust = g > 3 ? "#4f93c4" : g > -4 ? "#3b5f8c" : g > -12 ? "#1c335c" : parlak > 0.5 ? "#13294a" : "#070f20";
        const alt = g > 3 ? "#bfe0ee" : g > -4 ? "#f0a35e" : g > -12 ? "#8c5a6b" : parlak > 0.5 ? "#2b4a70" : "#142238";
        let h = `<defs><linearGradient id="v6g" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${ust}"/><stop offset="1" stop-color="${alt}"/></linearGradient><radialGradient id="v6hale"><stop offset="0" stop-color="#fff3c4" stop-opacity=".5"/><stop offset="1" stop-color="#fff3c4" stop-opacity="0"/></radialGradient></defs>
          <rect width="${W}" height="${H}" fill="url(#v6g)"/>`;
        if (gece > 0) h += `<g fill="#fff" opacity="${(gece * (1 - parlak * 0.7)).toFixed(2)}">${YILDIZ.slice(0, Math.round(110 * (1 - parlak * 0.6))).map(([a, b, r]) => `<circle cx="${a.toFixed(1)}" cy="${b.toFixed(1)}" r="${r.toFixed(1)}"/>`).join("")}</g>`;
        if (g > -3) h += `<circle cx="${gx(n.gunes.a)}" cy="${gy(n.gunes.y)}" r="15" fill="#ffd35c"/><circle cx="${gx(n.gunes.a)}" cy="${gy(n.gunes.y)}" r="34" fill="url(#v6hale)"/>`;
        const my = gy(m.y) - 13 * Math.max(0, Math.min(1, (m.y + 0.5) / 2.5));   // ufuktan yeni çıkan ay dağın arkasında kalmasın
        if (m.y > -4 && n.k >= 0.004) h += (n.k > 0.3 && gece > 0.3 ? `<circle cx="${gx(m.a)}" cy="${my}" r="46" fill="url(#v6hale)" opacity="${n.k}"/>` : "") + `<g id="v6GokAy" opacity="${g > 0 ? 0.6 : 1}">${ayCiz(gx(m.a), my, 13, n.k, n.yon, { renk: g > -4 ? "#fffdf2" : "#fff3c9" })}</g>`;
        // ufuk: dağlar ve gözlemevi
        h += `<path d="M0 ${UFUK + 2}L40 ${UFUK - 5}L95 ${UFUK + 1}L150 ${UFUK - 6}L205 ${UFUK}L262 ${UFUK - 5}L330 ${UFUK + 1}L392 ${UFUK - 6}L${W} ${UFUK + 1}V${H}H0Z" fill="${g > 0 ? "#5c6f63" : "#0a1417"}"/>
          <path d="M216 ${UFUK + 6}v-8h28v8zM219 ${UFUK - 2}a11 11 0 0 1 22 0z" fill="${g > 0 ? "#e8ecec" : "#2b3c44"}"/>`;
        h += [["DOĞU", 90], ["GÜNEY", 180], ["BATI", 270]].map(([t, a]) => `<text x="${gx(a)}" y="${H - 9}" text-anchor="middle" class="v6-yon">${t}</text>`).join("");
        $("#v6Gok").innerHTML = h;
        $("#v6GokBas").innerHTML = `<b>${s.g} ${esc(k.ayAdi)}</b> · ${tarih(s.g)} ${s.t >= 24 ? "gecesi" : s.t < 19.5 ? "akşamı" : "gecesi"} · saat <b>${saatYaz(s.t)}</b>${s.t >= 30 ? " (sabaha karşı)" : ""}`;
        const n2 = gok(Y, A, G + s.g - 1, 23.5);
        $("#v6Yuz").innerHTML = yuz(n2.k, n2.uz < 180);
        $("#v6Gun").textContent = s.g + ". gün";
      }

      const cx = (t) => (t - S0) / (S1 - S0) * 820;
      function cubuk() {
        const g = G + s.g - 1, ay = parcalar(Y, A, g, S0, S1, "ay", -0.5), gu = parcalar(Y, A, g, S0, S1, "gunes", -0.83);
        let h = `<rect width="820" height="58" fill="#0a1522"/>` + gu.map(([a, b]) => `<rect x="${cx(a)}" width="${cx(b) - cx(a)}" height="58" fill="#5f93b8" opacity=".55"/>`).join("");
        h += ay.map(([a, b]) => `<rect x="${cx(a)}" y="22" width="${Math.max(3, cx(b) - cx(a))}" height="15" rx="7" fill="#f1c66a"/>`).join("");
        for (let t = 18; t < 32; t++) h += `<path d="M${cx(t)} 58v${t % 3 ? -6 : -11}" stroke="#a9bcc7" stroke-width="1.4"/>`;
        $("#v6CubukSvg").innerHTML = h;
        const p = (t) => (cx(t) / 8.2).toFixed(2) + "%";
        let y = "";
        for (const t of [18, 21, 24, 27, 30]) y += `<i style="left:${p(t)}">${saatYaz(t)}</i>`;
        ay.forEach(([a, b]) => { if (a > S0) y += `<u style="left:${p(a)}" class="${a > 30 ? "sola" : ""}">ay doğuyor ${saatYaz(a)}</u>`; if (b < S1) y += `<u style="left:${p(b)}" class="sag ${b < 19.5 ? "saga" : ""}">ay batıyor ${saatYaz(b)}</u>`; });
        if (!ay.length) y += `<u style="left:50%" class="orta">bu gece ay ufkun üstüne çıkmıyor</u>`;
        $("#v6CubukYazi").innerHTML = y;
        $("#v6Topuz").style.left = p(s.t);
      }

      function hedefler() {
        $("#v6Hedef").innerHTML = k.hedefler.map((h, i) => `<div class="${s.yaz[h.id] ? "tamam" : ""}"><span>${s.yaz[h.id] ? "✔" : i + 1}</span><p>${esc(h.ad)}${s.yaz[h.id] ? `<b>${esc(s.yaz[h.id])}</b>` : ""}</p></div>`).join("");
      }
      function yaz() {
        const n = an(), var_ = n.ay.y > -0.5 && n.k >= 0.004;
        const g23 = gok(Y, A, G + s.g - 1, 23.5);
        const gorunen = var_ ? `${evreAdi(n.k, n.uz < 180)}, ${yonAdi(n.ay.a)}` : "gökte ay yok";
        const satir = `${s.g} ${k.ayAdi}, ${saatYaz(s.t)}: ${gorunen}`;
        let buldu = null;
        if (g23.k >= 0.975 && var_) buldu = "dolun";
        if (s.g === 28 && Math.abs(s.t - 23.5) < 0.26 && !var_) buldu = "bos";
        if (s.g === 28 && var_ && n.ay.a < 180 && n.ay.y < 10) buldu = "dogus";
        const yeni = buldu && !s.yaz[buldu];
        if (yeni) s.yaz[buldu] = satir;
        kaydet(); hedefler();
        const son = $("#v6Son");
        son.textContent = "📝 " + satir + "."; son.classList.toggle("iyi", !!yeni);
        if (yeni) Ses.basari(); else Ses.kagit();
        if (!s.ok && k.hedefler.every((h) => s.yaz[h.id])) {
          s.ok = true; kaydet(); bildir("🌗 Üç gözlem de defterinde!");
          if (k.not && !$("#mNot")) kok.insertAdjacentHTML("afterend", `<div class="m-not" id="mNot">${esc(k.not)}</div>`);
        }
      }
      function gunAyarla(g) { g = (g + 28) % 29 + 1; if (g === s.g) return; s.g = g; Ses.tik(520 + g * 14, 0.03, 0.04); ciz(); }

      /* Ay'ı sürükleme */
      const dz = $("#v6Duzen"); let tut = false;
      const aci = (e) => { const r = dz.getBoundingClientRect(), px = (e.clientX - r.left) * 380 / r.width, py = (e.clientY - r.top) * 344 / r.height; return { a: mod(Math.atan2(MY - py, px - MX) / R), u: Math.hypot(px - MX, py - MY) }; };
      const enYakin = (a) => { let en = 1, f = 999; for (let g = 1; g <= 29; g++) { const d = Math.abs(((gok(Y, A, G + g - 1, 23.5).uz - a + 540) % 360) - 180); if (d < f) { f = d; en = g; } } return en; };
      dz.addEventListener("pointerdown", (e) => { const p = aci(e); if (p.u < 60) return; e.preventDefault(); tut = true; try { dz.setPointerCapture(e.pointerId); } catch (x) {} gunAyarla(enYakin(p.a)); });
      dz.addEventListener("pointermove", (e) => { if (tut) gunAyarla(enYakin(aci(e).a)); });
      const birak = () => { if (tut) { tut = false; kaydet(true); } };
      dz.addEventListener("pointerup", (e) => { if (tut) gunAyarla(enYakin(aci(e).a)); birak(); }); dz.addEventListener("pointercancel", birak);
      /* saat çubuğu: 5 dakikalık adımlar, 23.30'a kendiliğinden oturur */
      const cb = $("#v6Cubuk"); let kay = false;
      const saatAl = (e) => { const r = cb.getBoundingClientRect(); let t = S0 + Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * (S1 - S0); t = Math.round(t * 12) / 12; if (Math.abs(t - 23.5) < 0.13) t = 23.5; if (t !== s.t) { s.t = t; ciz(); } };
      cb.addEventListener("pointerdown", (e) => { e.preventDefault(); kay = true; try { cb.setPointerCapture(e.pointerId); } catch (x) {} saatAl(e); });
      cb.addEventListener("pointermove", (e) => { if (kay) saatAl(e); });
      const kayBirak = () => { if (kay) { kay = false; Ses.tik(700, 0.03, 0.04); kaydet(true); } };
      cb.addEventListener("pointerup", (e) => { if (kay) saatAl(e); kayBirak(); }); cb.addEventListener("pointercancel", kayBirak);
      $("#v6Eksi").addEventListener("click", () => { gunAyarla(s.g - 1); kaydet(true); });
      $("#v6Arti").addEventListener("click", () => { gunAyarla(s.g + 1); kaydet(true); });
      $("#v6Yaz").addEventListener("click", yaz);
      hepsi();
    }
  };

  /* ================= DUVAR TAKVİMİ ================= */
  const GUNLER = ["PAZAR", "PAZARTESİ", "SALI", "ÇARŞAMBA", "PERŞEMBE", "CUMA", "CUMARTESİ"];
  EK.v6_takvim = {
    ad: "Takvim",
    notGizle(id, k, api) { return !api.durum(id).ok; },
    html(id, k, api) {
      const s = api.durum(id), esc = api.esc; if (!s.g) s.g = k.son;
      return `<div class="v6tk" id="v6tk_${id}">
        <p class="m-alt v6-ust">${esc(k.ust)}</p>
        <div class="v6tk-iki">
          <div class="v6tk-sol"><div class="v6tk-blok"><div class="v6tk-civi"></div><div class="v6tk-yaprak" id="v6Yaprak"></div></div>
            <div class="v6tk-tus"><button type="button" class="dugme kucuk" id="v6Geri">◀ Bir gün geri</button><button type="button" class="dugme kucuk" id="v6Ileri">İleri ▶</button></div></div>
          <div class="v6tk-sag"><div class="v6tk-foto"><img src="${api.img(k.foto)}" alt="Levent Bey'in fotoğrafı"><div class="v6tk-igneli" id="v6Igneli" hidden></div></div>
            <button type="button" class="dugme altin" id="v6Ignele">📌 Fotoğraf bu gece çekilmiş</button>
            <div class="v6tk-kars" id="v6Kars" aria-live="polite"><p>Bir yaprak iğneleyince o geceyle fotoğrafı yan yana koyacağız.</p></div></div>
        </div></div>`;
    },
    kur(id, k, api) {
      const { $, esc, Ses, kaydet, bildir } = api, s = api.durum(id), y = $("#v6Yaprak"), kok = $("#v6tk_" + id);
      function yaprak(yon) {
        const g = s.g, h = g + k.hicri0, p = k.yapraklar[g], gu = parcalar(k.yil, k.ay, g, 4, 21, "gunes", -0.83)[0], d = new Date(Date.UTC(k.yil, k.ay - 1, g)).getUTCDay();
        y.innerHTML = `<div class="v6tk-ay">${esc(k.ayAdi)} ${k.yil}</div><div class="v6tk-no ${d === 0 ? "pazar" : ""}">${g}</div><div class="v6tk-gun">${GUNLER[d]}</div>
          <div class="v6tk-hicri">${h} ${esc(k.hicriAy)}</div><div class="v6tk-gunes">Güneş: doğuş ${saatYaz(gu[0])} · batış ${saatYaz(gu[1])}</div><div class="v6tk-el">${esc(p[1])}</div>`;
        y.dataset.gun = g;
        if (yon) { y.classList.remove("v6-g1", "v6-i1"); void y.offsetWidth; y.classList.add(yon); }
        $("#v6Geri").disabled = g <= 1; $("#v6Ileri").disabled = g >= k.son;
      }
      function cevir(n) { const g = Math.max(1, Math.min(k.son, s.g + n)); if (g === s.g) return; s.g = g; kaydet(true); Ses.kagit(); yaprak(n < 0 ? "v6-g1" : "v6-i1"); }
      function karsilastir(ses) {
        const g = s.i; if (!g) return;
        const n = gok(k.yil, k.ay, g, 23.5), ayT = n.k >= 0.975, gokT = k.yapraklar[g][0] === "acik", ok = g === k.cevap;
        const ig = $("#v6Igneli"); ig.hidden = false; ig.innerHTML = `<b>${g}</b><small>${esc(k.ayAdi)}</small>`; ig.className = "v6tk-igneli" + (ok ? " tamam" : "");
        const sat = (t, resim, yazi) => `<div class="${t ? "tut" : "tutma"}"><span>${t ? "✔" : "✘"}</span>${resim}<p>${yazi}</p></div>`;
        $("#v6Kars").innerHTML = sat(ayT, `<svg viewBox="0 0 100 100">${yuz(n.k, n.uz < 180)}</svg>`, `<b>Ay.</b> Fotoğrafta yusyuvarlak; ${g} ${k.ayAdi.charAt(0) + k.ayAdi.slice(1).toLocaleLowerCase("tr")} gecesi: ${evreAdi(n.k, n.uz < 180)}.`)
          + sat(gokT, `<i>${gokT ? "✨" : "☁️"}</i>`, `<b>Hava.</b> Fotoğrafta gök açık; o gün: ${gokT ? "açık" : "kapalı"}.`);
        if (ok && !s.ok) {
          s.ok = true; kaydet(); Ses.basari(); bildir("📅 Fotoğrafın gecesi bulundu!");
        } else if (ses) ok ? Ses.basari() : Ses.hata();
        if (s.ok && k.not && !$("#mNot")) kok.insertAdjacentHTML("afterend", `<div class="m-not" id="mNot">${esc(k.not)}</div>`);
      }
      $("#v6Geri").addEventListener("click", () => cevir(-1)); $("#v6Ileri").addEventListener("click", () => cevir(1));
      $("#v6Ignele").addEventListener("click", () => { s.i = s.g; kaydet(); karsilastir(true); });
      let x0 = null; y.addEventListener("pointerdown", (e) => { x0 = e.clientX; });
      y.addEventListener("pointerup", (e) => { if (x0 === null) return; const dx = e.clientX - x0; x0 = null; if (Math.abs(dx) > 30) cevir(dx > 0 ? -1 : 1); });
      y.addEventListener("pointercancel", () => { x0 = null; });
      yaprak(); karsilastir(false);
    }
  };
})();
