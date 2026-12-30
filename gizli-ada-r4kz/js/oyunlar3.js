// Gizli Ada — ders durağı (kısa video + özet + sorular) ve ilk ünitenin oyunları: tarla, kalbur, fenerler, konu koşusu
(() => {
  const A = window.Ada, el = A.el, bekle = A.bekle, { govde, asili, noktalar, soruSor } = A.ic;
  const parlat = (n) => { const r = n.getBoundingClientRect(); A.parla(r.left + r.width / 2, r.top + r.height / 3); };
  const bolenler = (n) => { const b = []; for (let i = 1; i <= n; i++) if (n % i === 0) b.push(i); return b; };
  const asal = (n) => n > 1 && bolenler(n).length === 2;

  // ---------- Gömülü video: yalnız seçilen video oynar, yeni pencere açamaz, bitince kapanır ----------
  function video(kutu, v, ctx) {
    return new Promise((ok) => {
      const KOK = "https://www.youtube-nocookie.com", f = document.createElement("iframe"), t0 = A.simdi(); let durum = -1, sn = 0, top = 0, son = 0, bitti = false, hazir = false, ileri = 0, durma = 0;
      const p = new URLSearchParams({ enablejsapi: 1, playsinline: 1, rel: 0, iv_load_policy: 3, fs: 0, hl: "tr", origin: location.origin }); if (v.bas) p.set("start", v.bas); if (v.son) p.set("end", v.son);
      f.setAttribute("sandbox", "allow-scripts allow-same-origin allow-presentation"); f.setAttribute("allow", "autoplay; encrypted-media"); f.setAttribute("referrerpolicy", "strict-origin-when-cross-origin"); f.title = v.ad; f.src = KOK + "/embed/" + v.id + "?" + p;
      const yolla = (o) => { try { f.contentWindow.postMessage(JSON.stringify(Object.assign({ id: 1, channel: "widget" }, o)), KOK); } catch (e) {} };
      const kapat = (neden) => { if (bitti) return; bitti = true; clearInterval(el1); clearTimeout(zam); window.removeEventListener("message", dinle); f.remove(); ok({ neden, izlenen: Math.round(top), sure: Math.round(v.sure || 0), ileriSarma: ileri, durdurma: durma, ms: A.simdi() - t0 }); };
      const dinle = (e) => {
        if (e.origin !== KOK || e.source !== f.contentWindow) return; let m; try { m = JSON.parse(e.data); } catch (x) { return; } hazir = true;
        if (m.event === "onError") return kapat("acilmadi"); const i = m.info; if (!i || typeof i !== "object") return;
        if (i.videoData && i.videoData.video_id && i.videoData.video_id !== v.id) return kapat("baskaVideo");
        if (i.duration) v.sure = i.duration;
        if (typeof i.currentTime === "number") { const d = i.currentTime - sn; if (d > 0 && d < 3) top += d; else if (d > 6) ileri++; sn = i.currentTime; }
        if (typeof i.playerState === "number" && i.playerState !== durum) { durum = i.playerState; if (durum === 2) durma++; if (durum === 1) son = 1; if (durum === 0) kapat("bitti"); }
        if (son && v.sure && sn > v.sure - 1.2) kapat("bitti");
      };
      window.addEventListener("message", dinle); f.addEventListener("load", () => { yolla({ event: "listening" }); yolla({ event: "command", func: "addEventListener", args: ["onError"] }); });
      const el1 = setInterval(() => { if (!hazir) yolla({ event: "listening" }); }, 700), zam = setTimeout(() => { if (!hazir) kapat("acilmadi"); }, 12000);
      ctx.kapat(() => kapat("cikti")); kutu.appendChild(f); video.bitir = () => kapat("gecti");
    });
  }

  A.oyunlar.ders = async (kap, prm, ctx) => {
    const d = A.DERS[prm.ders], g = govde(kap), olaylar = []; g.classList.add("dersli");
    const on = await soruSor(g, { soru: d.on.s, secenekler: d.on.c }); olaylar.push(Object.assign({ asama: "once" }, on));
    for (const v of (A.DERS_ONAY || A.ONIZLEME ? d.video : [])) {
      if (ctx.iptal) return asili();
      g.innerHTML = ""; const y = el("div", "yonerge", "Kısa ders: " + v.ad), kutu = el("div", "video"), s = el("div", "satirdugme"), gec = el("button", "dugme acik kucuk", "Dersi bitirdim"); g.appendChild(y); g.appendChild(kutu); s.appendChild(gec); g.appendChild(s); gec.style.visibility = "hidden"; setTimeout(() => { gec.style.visibility = ""; }, 25000);
      const is = video(kutu, Object.assign({}, v), ctx); A.tikla(gec, () => video.bitir()); const r = await is; if (r.neden === "cikti") return asili(); olaylar.push(Object.assign({ asama: "video", id: v.id }, r));
    }
    const ozet = () => { const k = el("div", "metin"), ic = el("div", "ic"); ic.appendChild(el("h3", "", d.ad)); d.ozet.forEach((o) => ic.appendChild(el("p", "ozetsatir", o))); k.appendChild(ic); return k; };
    let t0 = A.simdi(); await new Promise((ok) => { g.innerHTML = ""; g.appendChild(el("div", "yonerge", "Aklında kalsın")); g.appendChild(ozet()); const b = el("button", "dugme", "Anladım"); A.tikla(b, ok); g.appendChild(b); }); olaylar.push({ asama: "ozet", ms: A.simdi() - t0 });
    // sorular: yanlışta özet yeniden gösterilir ve aynı soru bir kez daha gelir
    for (let i = 0; i < d.sorular.length; i++) {
      const q = d.sorular[i]; let r = await soruSor(g, { soru: q.s, secenekler: q.c, ilerleme: [i, d.sorular.length] }), ilk = r.dogru;
      if (!r.dogru) {
        await new Promise((ok) => { g.innerHTML = ""; g.appendChild(el("div", "yonerge", "Bir de şöyle bak")); const k = el("div", "metin"), ic = el("div", "ic"); ic.appendChild(el("p", "", q.neden)); k.appendChild(ic); g.appendChild(k); const b = el("button", "dugme", "Tekrar dene"); A.tikla(b, ok); g.appendChild(b); });
        const r2 = await soruSor(g, { soru: q.s, secenekler: q.c, ilerleme: [i, d.sorular.length] }); r = Object.assign(r, { ikinci: r2.dogru, ikinciSecilen: r2.secilen });
      } else { A.Ses.fx("ding"); }
      olaylar.push(Object.assign({ asama: "soru", no: i + 1, ilk }, r)); ctx.ara(olaylar);
    }
    const so = olaylar.filter((o) => o.asama === "soru"), vi = olaylar.filter((o) => o.asama === "video");
    return { ozet: { ders: prm.ders, once: on.dogru, soru: so.length, ilkDogru: so.filter((o) => o.ilk).length, sonDogru: so.filter((o) => o.ilk || o.ikinci).length, izlenen: vi.reduce((a, o) => a + o.izlenen, 0), videoSure: vi.reduce((a, o) => a + o.sure, 0), video: vi.map((o) => o.neden).join(",") }, olaylar };
  };

  // ---------- Tarla: N fidanı boşluksuz dikdörtgen olarak diz, bütün yollarını bul ----------
  A.oyunlar.tarla = async (kap, prm, ctx) => {
    const g = govde(kap), olaylar = [], LISTE = prm.liste || [12, 18, 13, 24, 36];
    for (let no = 0; no < LISTE.length; no++) {
      if (ctx.iptal) return asili(); const N = LISTE[no], hedef = bolenler(N).filter((b) => b * b <= N), bulunan = [], t0 = A.simdi(); let en = 2, boy = 2, yanlis = 0, pas = 0;
      g.innerHTML = ""; g.appendChild(noktalar(LISTE.length, no)); const y = el("div", "yonerge", ""), alan = el("div", "tarla"), ay = el("div", "ayar"), l = el("div", "bulunanlar"), s = el("div", "satirdugme"), dik = el("button", "dugme", "Dik!"), bit = el("button", "dugme acik kucuk", "Başka yol yok"); [y, alan, ay, l, s].forEach((x) => g.appendChild(x)); s.appendChild(bit); s.appendChild(dik);
      const yaz = (m) => { y.innerHTML = m || `<b class="hedefsayi">${N}</b> fidanı dikdörtgen tarlaya dik. Hepsini bul!`; }; yaz();
      const ciz = () => {
        const M = 18; alan.style.setProperty("--e", Math.max(en, 1)); alan.innerHTML = ""; const a = el("div", "parsel"); a.style.gridTemplateColumns = `repeat(${en},1fr)`; const h = Math.min(300 / en, 190 / boy, 40); a.style.width = h * en + "px"; for (let i = 0; i < en * boy; i++) { const f = el("i"); f.style.height = h + "px"; a.appendChild(f); } alan.appendChild(a);
        ay.innerHTML = ""; [["Sıra", () => boy, (v) => { boy = v; }], ["Her sırada", () => en, (v) => { en = v; }]].forEach(([ad, al, koy]) => { const k = el("div", "sayac", `<small>${ad}</small>`), e = el("button", "dugme deniz yuvarlak", "−"), b = el("b", "", String(al())), r = el("button", "dugme deniz yuvarlak", "+"); A.tikla(e, () => { koy(Math.max(1, al() - 1)); A.Ses.fx("tik"); ciz(); }); A.tikla(r, () => { koy(Math.min(ad === "Sıra" ? 9 : 40, al() + 1)); A.Ses.fx("tik"); ciz(); }); k.appendChild(e); k.appendChild(b); k.appendChild(r); ay.appendChild(k); });
        l.innerHTML = bulunan.map((b) => `<span>${b} × ${N / b}</span>`).join("") || "<em>Bulduğun yollar burada birikecek</em>";
      }; ciz();
      const sonuc = await new Promise((ok) => {
        let kilit = false;
        A.tikla(dik, async () => { if (kilit) return; if (en * boy !== N) { yanlis++; A.Ses.fx("yumusak"); yaz(en * boy < N ? `${boy} × ${en} = ${en * boy}. ${N - en * boy} fidan açıkta kaldı.` : `${boy} × ${en} = ${en * boy}. ${en * boy - N} fidan eksik.`); return; } const k = Math.min(en, boy); if (bulunan.includes(k)) { A.Ses.fx("tik"); yaz("Bunu buldun; ters çevirsen de aynı tarla. Başka bir yol?"); return; } bulunan.push(k); A.Ses.fx("ding"); parlat(alan); yaz(); ciz(); });
        A.tikla(bit, async () => { if (kilit) return; if (bulunan.length === hedef.length) { kilit = true; yaz(bulunan.length === 1 ? `Doğru! ${N} yalnız 1 × ${N} olur.` : `Hepsi bu! ${A.ek.nin(N)} çarpanları: ${bolenler(N).join(", ")}`); A.Ses.fx("zafer"); await bekle(2300); ok(1); } else { pas++; A.Ses.fx("yumusak"); if (pas >= 3) { kilit = true; yaz(`Kalan yollar: ${hedef.filter((h) => !bulunan.includes(h)).map((h) => h + " × " + N / h).join(", ")}`); await bekle(2800); ok(0); } else yaz("Bir yol daha var. Biraz daha ara!"); } });
      });
      olaylar.push({ n: N, hedef: hedef.length, bulunan: bulunan.join(","), tamam: sonuc, yanlis, erkenPes: pas, ms: A.simdi() - t0 }); ctx.ara(olaylar);
    }
    return { ozet: { tarla: olaylar.length, tamam: olaylar.filter((o) => o.tamam).length, yanlis: olaylar.reduce((a, o) => a + o.yanlis, 0), erkenPes: olaylar.reduce((a, o) => a + o.erkenPes, 0) }, olaylar };
  };

  // ---------- Kalbur: katları ele, asal elmaslar kalsın ----------
  A.oyunlar.kalbur = async (kap, prm, ctx) => {
    const EN = prm.en || 50, g = govde(kap), y = el("div", "yonerge", ""), t = el("div", "kalbur"), alt = el("div", "altyazi", ""), olaylar = [], kare = {}; [y, t, alt].forEach((x) => g.appendChild(x)); const silik = new Set([1]);
    for (let i = 1; i <= EN; i++) { const k = el("div", "tane", String(i)); if (i === 1) k.classList.add("elendi"); kare[i] = k; t.appendChild(k); }
    let dokun = null; Object.keys(kare).forEach((i) => A.tikla(kare[i], () => { if (dokun) dokun(+i); }));
    for (const p of [2, 3, 5, 7].filter((q) => q * q <= EN)) {
      if (ctx.iptal) return asili(); const kalan = new Set(); for (let i = p * 2; i <= EN; i += p) if (!silik.has(i)) kalan.add(i); if (!kalan.size) continue;
      kare[p].classList.add("secilen"); y.innerHTML = `<b class="hedefsayi">${p}</b> elmas! Onun öbür katlarını ele.`; const t0 = A.simdi(); let yanlis = [], toplam = kalan.size;
      await new Promise((ok) => { let zam = null; const yaz = () => { alt.textContent = "Kalan: " + kalan.size; }; yaz(); const ipucu = () => { clearTimeout(zam); zam = setTimeout(() => { const i = [...kalan][0]; if (i) { kare[i].classList.add("ipucu2"); } }, 9000); }; ipucu(); ctx.kapat(() => clearTimeout(zam));
        dokun = (i) => { ipucu(); if (kalan.has(i)) { kalan.delete(i); silik.add(i); kare[i].classList.remove("ipucu2"); kare[i].classList.add("elendi"); A.Ses.fx("pop"); yaz(); if (!kalan.size) { clearTimeout(zam); dokun = null; ok(); } } else if (!silik.has(i)) { yanlis.push(i); A.Ses.fx("yumusak"); alt.textContent = i === p ? `${p} kendisi kalsın: yalnız 1’e ve kendine bölünür.` : `${i}, ${A.ek.nin(p)} katı değil.`; } }; });
      kare[p].classList.remove("secilen"); kare[p].classList.add("elmas"); A.Ses.fx("ding"); olaylar.push({ p, elenen: toplam, yanlis, ms: A.simdi() - t0 }); ctx.ara(olaylar); await bekle(500);
    }
    for (let i = 2; i <= EN; i++) if (!silik.has(i)) { kare[i].classList.add("elmas"); await bekle(45); } A.Ses.fx("zafer"); y.textContent = "Kalanların hepsi asal sayı!"; alt.textContent = "Asal sayının yalnız iki böleni vardır: 1 ve kendisi."; const dv = el("button", "dugme", "Devam"); g.appendChild(dv); await new Promise((ok) => A.tikla(dv, ok));
    // asal mı, değil mi? hızlı ayıklama
    const sor = A.karistir([51, 57, 53, 59, 91, 61, 63, 67, 49, 71, 87, 73]).slice(0, 8); let dogru = 0; const hizli = [];
    for (let i = 0; i < sor.length; i++) { const n = sor[i], a = asal(n), r = await soruSor(g, { soru: `${n} elmas mı?`, iki: true, ilerleme: [i, sor.length], secenekler: a ? ["Asal", "Asal değil"] : ["Asal değil", "Asal"] }); dogru += r.dogru; hizli.push([n, r.dogru, r.ms]); if (!r.dogru) { g.innerHTML = ""; g.appendChild(el("div", "yonerge", a ? `${n} asal: 1 ve ${n} dışında böleni yok.` : `${n} = ${bolenler(n)[1]} × ${n / bolenler(n)[1]}, asal değil.`)); await bekle(2100); } else A.Ses.fx("ding"); }
    olaylar.push({ hizli }); return { ozet: { en: EN, yanlisEleme: olaylar.reduce((a, o) => a + (o.yanlis ? o.yanlis.length : 0), 0), hizliDogru: dogru, hizliSoru: sor.length }, olaylar };
  };

  // ---------- İki Fener: ne zaman birlikte yanacaklar? ----------
  A.oyunlar.fenerler = async (kap, prm, ctx) => {
    const TUR = prm.tur || [[2, 3], [4, 6], [3, 5], [6, 9], [8, 12]], g = govde(kap), olaylar = []; const ekok = (a, b) => { let i = Math.max(a, b); while (i % a || i % b) i++; return i; };
    for (let no = 0; no < TUR.length; no++) {
      if (ctx.iptal) return asili(); const [a, b] = TUR[no], C = ekok(a, b), SON = Math.min(60, Math.max(C + b, a * b, 12)), t0 = A.simdi(); let deneme = 0, sec = null; const tahmin = [];
      g.innerHTML = ""; g.appendChild(noktalar(TUR.length, no)); const y = el("div", "yonerge", `Mercan ${a}, Deniz ${b} saniyede bir yanıyor. İlk kez birlikte kaçıncı saniyede yanarlar?`), sahne = el("div", "ikifener", `<div class="fener m"><b>Mercan</b><i></i></div><div class="saat">0</div><div class="fener d"><b>Deniz</b><i></i></div>`), cizgi = el("div", "zaman"), bas = el("button", "dugme", "Fenerleri yak"); [y, sahne, cizgi, bas].forEach((x) => g.appendChild(x)); bas.style.visibility = "hidden";
      const k = []; for (let i = 1; i <= SON; i++) { const e = el("div", "sn", String(i)); A.tikla(e, () => { if (sec === "kilit") return; k.forEach((x) => x.classList.remove("secili")); e.classList.add("secili"); sec = i; bas.style.visibility = ""; A.Ses.fx("tik"); }); k.push(e); cizgi.appendChild(e); }
      const [fm, fd] = sahne.querySelectorAll(".fener"), st = sahne.querySelector(".saat"); let tamam = 0;
      while (!tamam && deneme < 3) {
        await new Promise((ok) => { const h = () => { if (typeof sec === "number") { bas.removeEventListener("pointerdown", h); ok(); } }; bas.addEventListener("pointerdown", h); }); const t = sec; sec = "kilit"; deneme++; tahmin.push(t); bas.style.visibility = "hidden"; k.forEach((x) => x.classList.remove("m", "d", "iki"));
        for (let i = 1; i <= C; i++) { if (ctx.iptal) return asili(); st.textContent = i; const m = i % a === 0, dd = i % b === 0; fm.classList.toggle("yan", m); fd.classList.toggle("yan", dd); if (m) k[i - 1].classList.add("m"); if (dd) k[i - 1].classList.add("d"); if (m && dd) { k[i - 1].classList.add("iki"); A.Ses.fx("ding"); } else if (m || dd) A.Ses.fx("tik"); await bekle(Math.max(130, 420 - C * 10)); }
        tamam = t === C ? 1 : 0; fm.classList.add("yan"); fd.classList.add("yan");
        if (tamam) { y.textContent = `Bildin! ${C}, hem ${A.ek.nin(a)} hem ${A.ek.nin(b)} katı.`; A.Ses.fx("zafer"); parlat(k[C - 1]); await bekle(1700); } else { y.textContent = `${C}. saniyede buluştular: ${A.ek.nin(a)} de ${A.ek.nin(b)} de ilk ortak katı.`; A.Ses.fx("yumusak"); await bekle(2600); break; }
      }
      olaylar.push({ a, b, cevap: C, tahmin, tamam, carpimSecti: tahmin.includes(a * b) && a * b !== C ? 1 : 0, ms: A.simdi() - t0 }); ctx.ara(olaylar);
    }
    return { ozet: { tur: olaylar.length, dogru: olaylar.filter((o) => o.tamam).length, carpimSecti: olaylar.reduce((a, o) => a + o.carpimSecti, 0) }, olaylar };
  };

  // ---------- Şifre Kırıcı: asal çarpanlara ayırma ----------
  A.oyunlar.kirici = async (kap, prm, ctx) => {
    const g = govde(kap), olaylar = [], ASAL = [2, 3, 5, 7, 11];
    for (let no = 0; no < prm.liste.length; no++) {
      if (ctx.iptal) return asili(); const N = prm.liste[no], t0 = A.simdi(), c = []; let k = N, yanlis = 0;
      g.innerHTML = ""; g.appendChild(noktalar(prm.liste.length, no)); const y = el("div", "yonerge", "Hangi asal sayı bunu kalansız böler?"), s = el("div", "sifre"), z = el("div", "girilen", ""), t = el("div", "tuslar"); [y, s, z, t].forEach((x) => g.appendChild(x));
      const ciz = () => { s.textContent = k; z.textContent = c.length ? N + " = " + c.join(" × ") + (k > 1 ? " × ?" : "") : N + " = ?"; }; ciz();
      await new Promise((ok) => ASAL.forEach((p) => { const b = el("button", "tus", String(p)); A.tikla(b, async () => { if (k === 1) return; if (k % p) { yanlis++; A.Ses.fx("yumusak"); y.textContent = `${k}, ${A.ek.e(p)} kalansız bölünmez.`; return; } k /= p; c.push(p); A.Ses.fx("ding"); y.textContent = k > 1 ? "Kırıldı! Devam et." : "Kilit açıldı!"; ciz(); if (k === 1) { parlat(s); await bekle(1500); ok(); } }); t.appendChild(b); }));
      olaylar.push({ n: N, carpan: c.join("x"), yanlis, ms: A.simdi() - t0 }); ctx.ara(olaylar);
    }
    return { ozet: { sayi: olaylar.length, hatasiz: olaylar.filter((o) => !o.yanlis).length, yanlis: olaylar.reduce((a, o) => a + o.yanlis, 0) }, olaylar };
  };

  // ---------- Konu koşusu: kapı soruları konuya göre ----------
  const R = (a, b) => a + A.rast(b - a + 1);
  A.konuSorusu = (konu, dz) => {
    let q, a, d = [], adet = 0; const ekle = (x) => { if (x > 1 && x !== a && !d.includes(x)) d.push(x); };
    if (konu === "kat") { const n = R(3, Math.min(9, 4 + dz)), k = R(2, 5 + dz); a = n * k; q = `${A.ek.nin(n)} katı`; while (d.length < 2 && adet++ < 60) { const x = a + R(-7, 7); if (x % n) ekle(x); } }
    else if (konu === "carpan") { const n = [12, 16, 18, 20, 24, 28, 30, 36, 40, 42, 48, 54, 60, 72][Math.min(13, A.rast(4 + dz * 2))], b = bolenler(n).filter((x) => x > 1 && x < n); a = b[A.rast(b.length)]; q = `${A.ek.nin(n)} çarpanı`; while (d.length < 2 && adet++ < 80) { const x = R(2, Math.min(n - 1, 20)); if (n % x) ekle(x); } }
    else if (konu === "bolunen") { const n = [2, 5, 10, 3, 4, 9, 6][Math.min(6, A.rast(2 + dz))], ust = dz >= 4 ? 90 : 25; a = n * R(12, ust); q = `${n} ile bölünür`; while (d.length < 2 && adet++ < 80) { const x = a + R(-9, 9); if (x % n) ekle(x); } }
    else if (konu === "asal") { const as = [], bi = []; for (let i = 2; i <= [20, 30, 50, 70, 100, 100][Math.min(5, dz)]; i++) (asal(i) ? as : bi).push(i); a = as[A.rast(as.length)]; q = "asal sayı"; const zor = bi.filter((x) => x % 2 && x % 5); while (d.length < 2 && adet++ < 80) ekle(dz >= 2 ? zor[A.rast(zor.length)] : bi[A.rast(bi.length)]); }
    else { const c = [[2, 3], [3, 4], [2, 5], [4, 6], [6, 8], [6, 9], [4, 10], [8, 12]][Math.min(7, A.rast(3 + dz))]; let e = Math.max(...c); while (e % c[0] || e % c[1]) e++; a = e * R(1, 3); q = `${c[0]} ve ${A.ek.nin(c[1])} ortak katı`; while (d.length < 2 && adet++ < 80) { const x = c[A.rast(2)] * R(2, 9); if (x % e) ekle(x); } }
    let i = 1; while (d.length < 2) { ekle(a + i); i++; } return { q, a, d, duzey: dz };
  };
  A.ic3 = { video, bolenler, asal };
})();
