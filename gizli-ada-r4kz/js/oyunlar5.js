// Gizli Ada — Nora'nın İngilizce oyunları
(() => {
  const A = window.Ada, el = A.el, bekle = A.bekle, { govde, asili } = A.ic;
  const resim = (ad, cls) => { const i = el("img", cls || ""); i.src = A.Gorsel.yol(ad); i.alt = ""; return i; };
  const yazi = (sinif, metin, tag) => { const d = el(tag || "div", sinif); d.textContent = metin; return d; };
  const dugme = (metin, sinif, f) => { const b = el("button", "dugme " + (sinif || ""), metin); A.tikla(b, f); return b; };
  const parlat = (n) => { const r = n.getBoundingClientRect(); A.parla(r.left + r.width / 2, r.top + r.height / 3); };
  const sallan = (n) => { n.classList.remove("salla"); void n.offsetWidth; n.classList.add("salla"); };
  const rast = (a) => a[A.rast(a.length)];
  const soyle = (t, yavas) => { A.Ses.sus(); return A.Ses.cal("en/" + A.enAd(t) + (yavas ? "_y" : "")); };
  const onYukle = (L) => L.forEach((t) => A.Ses.hazirla && A.Ses.hazirla("en/" + A.enAd(t)));
  const kel = () => A.Durum.v.kel || (A.Durum.v.kel = {});
  const isle = (w, d) => { const k = kel()[w] || (kel()[w] = [0, 0]); k[d ? 0 : 1]++; };   // [doğru, yanlış]: sonraki günlerde zayıf kelime öne gelir
  const ustKisi = (soz) => { const u = el("div", "noraust"), p = el("div", "portre ufak2"); p.appendChild(resim("p_nora")); u.appendChild(p); const b = el("div", "norabalon"); u.appendChild(b); u.p = p; u.b = b; u.de = (t, gizli) => { b.innerHTML = ""; b.appendChild(yazi("", gizli ? "🔊 …" : t, "p")); p.classList.remove("konusuyor"); void p.offsetWidth; p.classList.add("konusuyor"); }; if (soz) u.de(soz); return u; };
  // dinleme düğmeleri: yeniden, yavaş, yazıyı göster
  const dinle = (al, sayac, goster) => { const s = el("div", "satirdugme dinle"); s.appendChild(dugme("🔊 Again", "deniz kucuk", () => { sayac.tekrar++; soyle(al()); })); s.appendChild(dugme("🐢 Slowly", "deniz kucuk", () => { sayac.yavas++; soyle(al(), 1); })); if (goster) s.appendChild(dugme("Yazıyı göster", "acik kucuk", () => { sayac.yazi++; goster(); })); return s; };

  // önceki kelimelerin çoğu üst basamaktaysa: daha çok kelime, daha az Türkçe
  const guclu = () => { const k = Object.values(kel()).filter((x) => x.length > 2); return k.length >= 4 && k.filter((x) => x[2] >= 3).length / k.length >= 0.7; };

  // ---------- Konuşma: Nora söyler, kız cevap seçer ----------
  A.oyunlar.enkonus = async (kap, prm, ctx) => {
    const g = govde(kap); g.classList.add("vakali"); const olaylar = [], say = { tekrar: 0, yavas: 0, yazi: 0, ceviri: 0 }; const destek = prm.destek === 2 && guclu() ? 1 : prm.destek; onYukle(prm.satir.map((x) => x.n));
    for (const x of prm.satir) {
      if (ctx.iptal) return asili(); g.innerHTML = ""; let simdi = x.n, simTr = ""; const t0 = A.simdi(), sec = [], kutu = el("div", "secenekler");
      const k = el("div", "konus"), p = el("div", "portre"); p.appendChild(resim("p_nora")); k.appendChild(p); const b = el("div", "balon ing"); b.appendChild(yazi("", "Nora", "b")); const m = yazi("", x.n, "p"), tr = yazi("ceviri", "", "p"); if (destek === 2) tr.textContent = x.tr; b.appendChild(m); b.appendChild(tr); k.appendChild(b); g.appendChild(k);
      const d = dinle(() => simdi, say); d.appendChild(dugme("Kaptan, ne dedi?", "acik kucuk", () => { say.ceviri++; tr.textContent = simdi === x.n ? x.tr : simTr || "Cevabın ona tuhaf geldi. Bir daha bak!"; if (destek) kutu.querySelectorAll("small").forEach((z) => { z.style.visibility = ""; }); })); g.appendChild(d); g.appendChild(kutu); await bekle(250); soyle(x.n); let oldu = false, son = 0;
      await new Promise((ok) => A.karistir(x.sec.map((s) => s)).forEach(([t, dogru, tepki, ttr, ttr2]) => { const c = yazi("secenek ingsec", t, "button"); if (ttr) { const z = yazi("", ttr, "small"); if (destek !== 2) z.style.visibility = "hidden"; c.appendChild(z); } let bitti = false; A.tikla(c, async () => { if (bitti || oldu) return; const no = ++son; sec.push(t.slice(0, 40)); if (dogru) { bitti = oldu = true; c.classList.add("secili"); A.Ses.fx("ding"); await soyle(t); await bekle(200); ok(); } else { A.Ses.fx("yumusak"); c.style.opacity = .5; await soyle(t); if (oldu || no !== son) return; simdi = tepki; simTr = ttr2; m.textContent = tepki; tr.textContent = destek === 2 ? ttr2 || "" : ""; soyle(tepki); } }); kutu.appendChild(c); }));
      olaylar.push({ n: x.n.slice(0, 50), sec, ilk: sec.length === 1 ? 1 : 0, ms: A.simdi() - t0 }); ctx.ara(olaylar);
    }
    return { ozet: Object.assign({ soru: olaylar.length, ilk: olaylar.filter((o) => o.ilk).length }, say), olaylar };
  };

  // ---------- Kelime merdiveni: gör-duy → 2 resim → 3 resim → yalnız kulak → yalnız yazı → cümle ----------
  // basamak 0: duy+oku, 2 resim · 1: duy+oku, 3 resim · 2: yalnız duy, 4 resim · 3: yalnız oku, 4 resim · 4: cümle duy+oku, 5 resim · 5: resme bak, yazısını bul
  A.oyunlar.enmerdiven = async (kap, prm, ctx) => {
    const g = govde(kap); g.classList.add("vakali", "enatli"); const olaylar = [], say = { tekrar: 0, yavas: 0 }, hizli = guclu() && (prm.ekstra || []).length > 0, yeniler = hizli ? prm.yeni.concat(prm.ekstra) : prm.yeni, hepsi = yeniler.concat(prm.tekrar), KL = A.ENKEL, bsm = (w) => (kel()[w] || [0, 0, 0])[2] || 0, koy = (w, n) => { const k = kel()[w] || (kel()[w] = [0, 0, 0]); k[2] = Math.max(0, Math.min(5, n)); }; onYukle(hepsi.flatMap((w) => [w, prm.cumle[w]]));
    // 1) tanışma: her yeni kelime büyük resimle
    if (hizli) yeniler.forEach((w) => { if (!kel()[w]) kel()[w] = [0, 0, 1]; });
    for (const [i, w] of yeniler.entries()) {
      if (ctx.iptal) return asili(); g.innerHTML = ""; g.appendChild(yazi("yonerge", (hizli && i >= prm.yeni.length ? "Sürpriz kelime " : "Yeni kelime ") + `${i + 1} / ${yeniler.length}`)); const k = el("div", "kelkart"); k.appendChild(resim(KL[w].r)); k.appendChild(yazi("", w, "b")); k.appendChild(yazi("", KL[w].tr, "small")); A.tikla(k, () => soyle(w)); g.appendChild(k); const s = el("div", "satirdugme"); g.appendChild(s); s.appendChild(dugme("🔊 Again", "deniz kucuk", () => soyle(w))); s.appendChild(dugme("🐢 Slowly", "deniz kucuk", () => soyle(w, 1))); await bekle(200); soyle(w); await new Promise((ok) => { s.appendChild(dugme("Ben de söyledim!", "", () => { A.Ses.fx("pop"); ok(); })); g.appendChild(yazi("altyazi", "Duyduğunu yüksek sesle tekrar et. Kimse not vermiyor.")); });
    }
    // 2) merdiven
    g.innerHTML = ""; const u = ustKisi(), dd = el("div", "satirdugme dinle"), su = el("div", "esyalar"), ipte = el("div", "ilerle"), tekne = resim("kayik", "itekne"), alt = yazi("altyazi", "\u00a0"), ser = el("div", "kombo sol"); let simdi = ""; const b1 = dugme("🔊 Again", "deniz kucuk", () => { say.tekrar++; soyle(simdi); }), b2 = dugme("🐢 Slowly", "deniz kucuk", () => { say.yavas++; soyle(simdi, 1); }); dd.appendChild(b1); dd.appendChild(b2); ipte.appendChild(el("i")); ipte.appendChild(tekne); [u, dd, su, ipte, alt, ser].forEach((x) => g.appendChild(x));
    const son = {}; let seri = 0, enSeri = 0, geri = []; const N = prm.tur + (hizli ? 12 : 0);
    for (let i = 0; i < N; i++) {
      if (ctx.iptal) return asili(); ipte.firstChild.style.width = i / N * 100 + "%"; tekne.style.left = i / N * 100 + "%";
      // sıradaki kelime: az önce şaşırdığı → yeni ve alt basamaktaki → en uzun süredir görülmeyen
      const hazir = geri.find((x) => x[1] <= i), uygun = hepsi.filter((w) => son[w] == null || i - son[w] > 1); let w; if (hazir) { w = hazir[0]; geri = geri.filter((x) => x !== hazir); } else { const P = (x) => (yeniler.includes(x) ? 0 : 1.6) + bsm(x) * 1.2 + (son[x] == null ? -2.5 : 3 / (i - son[x])) + Math.random(); w = (uygun.length ? uygun : hepsi).slice().sort((a, b) => P(a) - P(b))[0]; } son[w] = i;
      const b = bsm(w), t0 = A.simdi(), yan = [], resimli = b < 5, adet = [2, 3, 4, 4, 5, 3][b]; simdi = b === 4 ? prm.cumle[w] : w; const sesli = b !== 3 && b !== 5, yazili = b !== 2; su.innerHTML = ""; su.dataset.n = adet; su.dataset.w = w;
      u.de(b === 5 ? "What is this?" : yazili ? simdi : "🔊 …"); dd.style.visibility = sesli ? "" : "hidden"; alt.textContent = ["Hangisi?", "Hangisi?", "Yalnız kulağın!", "Ses yok, oku!", "Cümlenin içinde bul.", "Yazısını bul."][b];
      const celH = A.karistir(hepsi.filter((x) => x !== w)), ek = A.karistir(Object.keys(KL).filter((x) => x !== w && !hepsi.includes(x) && !KL[x].y === !KL[w].y)), L = A.karistir([w].concat(celH.concat(ek).slice(0, adet - 1)));
      if (!resimli) { const r = el("div", "soruresim"); r.appendChild(resim(KL[w].r)); su.appendChild(r); }
      await new Promise((ok) => { let bitti = false; L.forEach((x, j) => { const e = resimli ? el("button", "esya") : yazi("keltas", x, "button"); if (resimli) { e.style.animationDelay = -j * .6 + "s"; e.appendChild(resim(KL[x].r)); } A.tikla(e, async () => { if (bitti) return; if (x === w) { bitti = true; if (resimli) e.classList.add("gitti"); parlat(e); A.Ses.fx("pop", 1 + Math.min(seri, 15) * .05); ok(); } else { yan.push(x); seri = 0; ser.innerHTML = ""; A.Ses.fx("yumusak"); sallan(e); e.style.opacity = .45; alt.textContent = `O: ${x} (${KL[x].tr})`; u.de(simdi + (b < 4 ? "  ·  " + KL[w].tr : "")); dd.style.visibility = ""; await bekle(500); soyle(simdi, 1); } }); su.appendChild(e); }); if (sesli) setTimeout(() => soyle(simdi), 120); });
      const ilk = !yan.length, k = kel()[w] || (kel()[w] = [0, 0, 0]); k[ilk ? 0 : 1]++; if (ilk) { koy(w, b + 1); seri++; } else { koy(w, b - 1); geri.push([w, i + 2]); } enSeri = Math.max(enSeri, seri); ser.innerHTML = seri >= 3 ? `<b>${seri}</b> seri` : ""; u.de(w + "  ·  " + KL[w].tr); if (!sesli) soyle(w); olaylar.push({ w, basamak: b, yanlis: yan, ilk: ilk ? 1 : 0, ms: A.simdi() - t0 }); ctx.ara(olaylar); await bekle(ilk ? 620 : 1100);
    }
    ipte.firstChild.style.width = "100%"; tekne.style.left = "100%"; A.Durum.sakla(); A.Ses.fx("zafer"); su.innerHTML = ""; const ust = hepsi.filter((w) => bsm(w) >= 3); u.de("Super!"); alt.textContent = ust.length ? "Artık senin: " + ust.slice(0, 6).join(", ") : "Yarın yine çalışırız!"; await bekle(1700);
    const bas = {}; hepsi.forEach((w) => { bas[w] = bsm(w); }); return { ozet: Object.assign({ tur: olaylar.length, hizli: hizli ? 1 : 0, ilk: olaylar.filter((o) => o.ilk).length, enSeri, aciklama: "basamak: 0-1 resim ve yazıyla, 2 yalnız dinleyerek, 3 yalnız okuyarak, 4 cümle içinde, 5 yazısını bularak biliyor", basamak: bas, takildi: [...new Set(olaylar.filter((o) => !o.ilk).map((o) => o.w))] }, say), olaylar };
  };

  // ---------- At! Nora'nın istediği eşyayı bul ----------
  A.oyunlar.enat = async (kap, prm, ctx) => {
    const g = govde(kap); g.classList.add("vakali", "enatli"); const olaylar = [], say = { tekrar: 0, yavas: 0, yazi: 0 }, N = prm.tur, hepsi = prm.yeni.concat(prm.tekrar); let seri = 0, enSeri = 0, puan = 0, adet = 4, ciftSor = false; onYukle(Object.values(prm.cumle));
    const zayif = prm.tekrar.slice().sort((a, b) => { const q = (w) => { const k = kel()[w] || [0, 0]; return k[0] - 2 * k[1]; }; return q(a) - q(b); }), kuyruk = []; const yeni = A.karistir(prm.yeni), esk = zayif.slice(0, 6); while (kuyruk.length < N) { kuyruk.push(...A.karistir(yeni)); kuyruk.push(...A.karistir(esk).slice(0, 3)); }
    const u = ustKisi(), ipte = el("div", "ilerle"), tekne = resim("kayik", "itekne"), su = el("div", "esyalar"), alt = yazi("altyazi", ""), ser = el("div", "kombo sol"); ipte.appendChild(el("i")); ipte.appendChild(tekne); let simdi = ""; const dd = dinle(() => simdi, say, () => u.de(simdi)); g.appendChild(u); g.appendChild(dd); g.appendChild(su); g.appendChild(ipte); g.appendChild(alt); g.appendChild(ser);
    const ilerle = (i) => { const y = i / N * 100; ipte.firstChild.style.width = y + "%"; tekne.style.left = y + "%"; };
    for (let i = 0; i < N; i++) {
      if (ctx.iptal) return asili(); ilerle(i); let zor = false, istenen, cumle;
      if (i > 0 && i % 4 === 3) { su.innerHTML = ""; u.de("…"); alt.textContent = "Seç: hangisini denersin?"; zor = await new Promise((ok) => { const s = el("div", "satirdugme"); s.appendChild(dugme("Tek eşya ★", "deniz", () => ok(false))); s.appendChild(dugme("İki eşya ★★★", "", () => ok(true))); su.appendChild(s); }); A.Ses.fx("pop"); }
      if (zor) { const c = prm.cift[(olaylar.filter((o) => o.zor).length) % prm.cift.length]; istenen = [c[0], c[1]]; cumle = c[2]; } else { istenen = [kuyruk[i]]; cumle = prm.cumle[kuyruk[i]]; }
      simdi = cumle; const gizli = seri >= 3 && !zor; u.de(cumle, gizli); alt.textContent = gizli ? "Bu kez yazı yok, yalnız kulağın!" : zor ? "İki eşya istiyor." : "Ne istiyor?"; su.innerHTML = "";
      const cel = A.karistir(Object.keys(A.ENKEL).filter((w) => !istenen.includes(w) && !A.ENKEL[w].y === !A.ENKEL[istenen[0]].y && (hepsi.includes(w) || A.rast(4) === 0))).slice(0, adet - istenen.length + (zor ? 1 : 0)), L = A.karistir(istenen.concat(cel)), t0 = A.simdi(), yan = []; let bul = 0;
      su.dataset.n = L.length; await new Promise((ok) => { L.forEach((w, j) => { const b = el("button", "esya"); b.style.animationDelay = -j * .6 + "s"; b.appendChild(resim(A.ENKEL[w].r)); A.tikla(b, async () => { if (b.classList.contains("gitti")) return; if (istenen.includes(w)) { bul++; b.classList.add("gitti"); parlat(b); A.Ses.fx("pop", 1 + Math.min(seri, 15) * .05); isle(w, !yan.length); if (bul === istenen.length) ok(); } else { yan.push(w); isle(w, false); istenen.forEach((q) => isle(q, false)); A.Ses.fx("yumusak"); sallan(b); u.de(cumle); alt.textContent = `O: ${w} (${A.ENKEL[w].tr}). Bir daha dinle.`; seri = 0; ser.innerHTML = ""; soyle(cumle, yan.length > 1); } }); su.appendChild(b); }); soyle(cumle); });
      const ilk = !yan.length; if (ilk) { seri++; puan += (zor ? 3 : 1) * (seri >= 6 ? 2 : 1); } enSeri = Math.max(enSeri, seri); ser.innerHTML = seri >= 3 ? `<b>${seri}</b> seri${seri >= 6 ? " <i>x2</i>" : ""}` : ""; if (ilk && seri % 3 === 0) adet = Math.min(8, adet + 1); if (yan.length > 1) adet = Math.max(3, adet - 1);
      olaylar.push({ w: istenen.join("+"), zor: zor ? 1 : 0, gizli: gizli ? 1 : 0, yanlis: yan, ilk: ilk ? 1 : 0, ms: A.simdi() - t0 }); ctx.ara(olaylar); u.de(cumle); alt.textContent = puan + " ★"; if (i % 3 === 1) soyle(rast(A.ENORTAK.iyi)); await bekle(i % 3 === 1 ? 900 : 420);
    }
    ilerle(N); A.Durum.sakla(); A.Ses.fx("zafer"); su.innerHTML = ""; u.de("Super!"); alt.textContent = puan + " ★ · en uzun seri " + enSeri; await bekle(1300);
    return { ozet: Object.assign({ tur: olaylar.length, ilk: olaylar.filter((o) => o.ilk).length, zor: olaylar.filter((o) => o.zor).length, yazisiz: [olaylar.filter((o) => o.gizli && o.ilk).length, olaylar.filter((o) => o.gizli).length], enSeri, puan, takildi: [...new Set(olaylar.flatMap((o) => o.ilk ? [] : o.w.split("+")))] }, say), olaylar };
  };

  // ortak tur kalıbı: cümle çalar, kız yapar
  const turlu = (sinif) => async (kap, prm, ctx, L, kur) => {
    const g = govde(kap); g.classList.add("vakali", sinif); const olaylar = [], say = { tekrar: 0, yavas: 0, yazi: 0 }; let simdi = ""; const u = ustKisi(), alan = el("div", "alan"), alt = yazi("altyazi", "\u00a0"); g.appendChild(u); g.appendChild(dinle(() => simdi, say)); g.appendChild(alan); g.appendChild(alt); let seri = 0, enSeri = 0;
    for (let i = 0; i < L.length; i++) { if (ctx.iptal) return asili(); simdi = L[i].cumle; u.de(simdi); alt.textContent = i + 1 + " / " + L.length + (seri >= 3 ? " · " + seri + " seri!" : ""); const t0 = A.simdi(), yan = []; await bekle(120); soyle(simdi); await new Promise((ok) => kur(L[i], alan, (v) => { A.Ses.fx("ding", 1 + Math.min(seri, 12) * .05); ok(v); }, (v, ip) => { yan.push(v); seri = 0; A.Ses.fx("yumusak"); alt.textContent = ip || "Bir daha dinle."; soyle(simdi, yan.length > 1); }, u, alt)); if (!yan.length) seri++; enSeri = Math.max(enSeri, seri); olaylar.push({ c: simdi.slice(0, 44), yanlis: yan, ilk: yan.length ? 0 : 1, ms: A.simdi() - t0 }); ctx.ara(olaylar); await bekle(650); }
    A.Ses.fx("zafer"); A.Durum.sakla(); await bekle(300); return { ozet: Object.assign({ tur: olaylar.length, ilk: olaylar.filter((o) => o.ilk).length, enSeri }, say), olaylar };
  };

  // ---------- Boya ----------
  A.oyunlar.enboya = (kap, prm, ctx) => { let son = ""; const RT = { red: "kırmızı", yellow: "sarı", green: "yeşil", blue: "mavi", pink: "pembe", purple: "mor", orange: "turuncu" }; const sira = prm.basit ? [0, 1, 0, 2, 1, 3, 2, 4, 3, 0, 4, 1].slice(0, prm.tur || 10).map((i) => prm.renk[i]) : A.karistir(prm.renk); let gorulen = 1; return turlu("enboyali")(kap, prm, ctx, sira.map(([w, h, c]) => ({ w, h, cumle: c })), (x, alan, ok, olma) => {
    alan.innerHTML = ""; const t = el("div", "boyatekne"), ren = el("div", "renkler yatik"); const ciz = (h) => { const k = h && A.boya("kayik", h); t.innerHTML = ""; const i = el("img"); i.alt = ""; i.src = k && k.toDataURL ? k.toDataURL() : A.Gorsel.yol("kayik"); t.appendChild(i); }; A.Gorsel.al("kayik"); ciz(son); alan.appendChild(t); alan.appendChild(ren); let bitti = false;
    gorulen = Math.max(gorulen, prm.renk.findIndex((z) => z[0] === x.w) + 1); (prm.basit ? prm.renk.slice(0, Math.max(2, gorulen)) : prm.renk).forEach(([w, h]) => { const b = el("button", "renkyuv"); b.style.background = h; if (prm.basit) { b.classList.add("adli"); b.appendChild(yazi("", w, "span")); } b.setAttribute("aria-label", RT[w]); A.tikla(b, async () => { if (bitti) return; ciz(h); if (w === x.w) { bitti = true; son = h; isle(w, true); parlat(t); ok(w); soyle(rast(prm.sev)); await bekle(200); } else { isle(x.w, false); sallan(t); olma(w, `Bu ${w}: ${RT[w]}. Nora başka renk istedi.`); setTimeout(() => { if (!bitti) ciz(son); }, 900); } }); ren.appendChild(b); });
  }); };

  // ---------- Kaç tane ----------
  A.oyunlar.ensay = (kap, prm, ctx) => turlu("ensayili")(kap, prm, ctx, prm.tur.map(([w, n, c]) => ({ w, n, cumle: c })), (x, alan, ok, olma) => {
    alan.innerHTML = ""; const TURU = prm.raf || ["star", "shell", "flower"], sec = Object.fromEntries(TURU.map((q) => [q, 0])), sep = el("div", "sepet"), raf = el("div", "raf"); const ciz = () => { sep.innerHTML = ""; TURU.forEach((w) => { for (let i = 0; i < sec[w]; i++) { const b = el("button", "minik"); b.appendChild(resim(A.ENKEL[w].r)); A.tikla(b, () => { sec[w]--; A.Ses.fx("tik"); ciz(); }); sep.appendChild(b); } }); }; TURU.forEach((w) => { const b = el("button", "esya dur"); b.appendChild(resim(A.ENKEL[w].r)); A.tikla(b, () => { const tp = TURU.reduce((a, q) => a + sec[q], 0); if (tp < (prm.ust ? prm.ust + 2 : prm.basit ? 7 : 12)) sec[w]++; A.Ses.fx("tik"); ciz(); if (prm.basit && prm.sayi[tp]) soyle(prm.sayi[tp]); }); raf.appendChild(b); }); ciz();
    alan.appendChild(raf); alan.appendChild(sep); alan.appendChild(dugme("Here you are!", "", () => { const top = TURU.reduce((a, q) => a + sec[q], 0); if (sec[x.w] === x.n && top === x.n) { parlat(sep); ok(x.n); soyle(rast(A.ENORTAK.iyi)); } else { sallan(sep); olma(TURU.map((q) => sec[q]).join("-"), !top ? "Yukarıdakilere dokun, sepete düşsün." : sec[x.w] !== top ? "Sepete başka bir şey karışmış. Üstüne dokun, geri koy." : "Çeşidi doğru, sayısına bir daha kulak ver."); } }));
  });

  // ---------- Nereye: in, on, under, next to, behind ----------
  A.oyunlar.enyer = (kap, prm, ctx) => turlu("enyerli")(kap, prm, ctx, prm.tur.map(([h, y, c]) => ({ h, y, cumle: c })), (x, alan, ok, olma) => {
    const YER = { boat: [17, 74], rock: [41, 50], tree: [64, 80], yan: [95, 80], ark: [84, 46] }, TR = { boat: "teknenin içine", rock: "kayanın üstüne", tree: "ağacın altına", yan: "varilin yanına", ark: "varilin arkasına" }; alan.innerHTML = ""; const s = el("div", "yersahne"); s.style.backgroundImage = `url(${A.Gorsel.yol("bg_kumsal")})`; const koy = (r, x2, y2, w, z) => { const i = resim(r); i.style.cssText = `left:${x2}%;top:${y2}%;width:${w}%;z-index:${z}`; s.appendChild(i); return i; };
    koy("kayik", 17, 92, 30, 3); koy("kaya", 41, 90, 19, 2); koy("palmiye", 63, 88, 25, 1); koy("varil", 84, 90, 14, 3); const hay = resim(A.ENKEL[x.h].r, "hayvan"); hay.style.cssText = "left:50%;top:22%;width:12%;z-index:5"; s.appendChild(hay); let bitti = false;
    Object.entries(YER).forEach(([y, [a, b]]) => { const n = el("button", "yernokta"); n.style.left = a + "%"; n.style.top = b + "%"; A.tikla(n, () => { if (bitti) return; hay.style.left = a + "%"; hay.style.top = b + (y === "boat" ? 2 : y === "rock" ? 4 : 10) + "%"; hay.style.zIndex = y === "boat" || y === "ark" ? 2 : 5; if (y === x.y) { bitti = true; setTimeout(() => { parlat(hay); ok(y); soyle(rast(prm.sev)); }, 420); } else { olma(y, `Burası ${TR[y]}.`); setTimeout(() => { if (!bitti) { hay.style.left = "50%"; hay.style.top = "22%"; hay.style.zIndex = 5; } }, 1100); } }); s.appendChild(n); }); alan.appendChild(s);
  });

  // ---------- Yapabilir mi ----------
  A.oyunlar.enyap = (kap, prm, ctx) => turlu("enyapli")(kap, prm, ctx, A.karistir(prm.tur).map(([h, d, c]) => ({ h, d, cumle: c })), (x, alan, ok, olma) => {
    alan.innerHTML = ""; const r = resim(A.ENKEL[x.h].r, "buyukhayvan"); alan.appendChild(r); const s = el("div", "satirdugme"); let bitti = false; [["Yes, it can!", 1, prm.evet], ["No, it can't!", 0, prm.hayir]].forEach(([t, v, c]) => s.appendChild(dugme(t, v ? "deniz" : "", () => { if (bitti) return; if (v === x.d) { bitti = true; r.classList.add(v ? "ucus" : "salla"); ok(t); soyle(c); } else olma(t, "Bir daha düşün: " + A.ENKEL[x.h].tr + " bunu yapabilir mi?"); }))); alan.appendChild(s);
  });

  // ---------- Cümle kur ----------
  A.oyunlar.encumle = async (kap, prm, ctx) => {
    const g = govde(kap); g.classList.add("vakali"); const olaylar = [];
    for (const [tr, en] of prm.tur) {
      if (ctx.iptal) return asili(); const t0 = A.simdi(), son = en.slice(-1), L = en.slice(0, -1).split(" "), u = ustKisi("…"), cizgi = el("div", "cumlecizgi"), hav = el("div", "kelimeler"), alt = yazi("altyazi", tr); g.innerHTML = ""; g.appendChild(u); g.appendChild(alt); g.appendChild(cizgi); g.appendChild(hav); const sec = []; let den = 0;
      const ciz = () => { cizgi.innerHTML = ""; sec.forEach((i, k) => { const b = yazi("keltas", L[i], "button"); A.tikla(b, () => { sec.splice(k, 1); A.Ses.fx("tik"); ciz(); }); cizgi.appendChild(b); }); [...hav.children].forEach((b) => b.classList.toggle("kullanildi", sec.includes(+b.dataset.i))); }; let bitir;
      const p = new Promise((ok) => { bitir = ok; }); A.karistir(L.map((w, i) => i)).forEach((i) => { const b = yazi("keltas", L[i], "button"); b.dataset.i = i; A.tikla(b, async () => { if (sec.includes(i)) return; sec.push(i); A.Ses.fx("pop"); ciz(); if (sec.length === L.length) { den++; if (sec.map((q) => L[q]).join(" ") === L.join(" ")) { A.Ses.fx("ding"); u.de(en); parlat(cizgi); await soyle(en); await bekle(250); bitir(); } else { A.Ses.fx("yumusak"); sallan(cizgi); const n = sec.findIndex((q, k) => L[q] !== L[k]); alt.textContent = tr + " · İlk " + (n || "kelimeyi") + (n ? " kelime doğru." : " yeniden düşün."); if (den > 1) soyle(en, 1); await bekle(700); sec.splice(n); ciz(); } } }); hav.appendChild(b); });
      void son; await p; olaylar.push({ en, deneme: den, ilk: den === 1 ? 1 : 0, ms: A.simdi() - t0 }); ctx.ara(olaylar);
    }
    A.Ses.fx("zafer"); return { ozet: { cumle: olaylar.length, ilk: olaylar.filter((o) => o.ilk).length }, olaylar };
  };

  // ---------- Dinle ve anla ----------
  A.oyunlar.enoku = async (kap, prm, ctx) => {
    const g = govde(kap); g.classList.add("vakali"); const olaylar = [], say = { tekrar: 0, yavas: 0, yazi: 0 }; let yaziAcik = false; const u = ustKisi("Listen to my story!"); const m = el("div", "metin"), ic = el("div", "ic"), P = prm.metin.map((t) => { const p = yazi("gizlicumle", t, "p"); ic.appendChild(p); A.tikla(p, () => { say.tekrar++; soyle(t, 1); }); return p; }); m.appendChild(ic);
    const s = el("div", "satirdugme"), alt = yazi("altyazi", "Cümleye dokunursan yavaş okur."); g.appendChild(u); g.appendChild(m); g.appendChild(alt); g.appendChild(s); let dur = false; const oku = async () => { for (const [i, t] of prm.metin.entries()) { if (ctx.iptal || dur) return; P.forEach((p, k) => p.classList.toggle("okunuyor", k === i)); P[i].classList.add("acildi"); await soyle(t); await bekle(260); } P.forEach((p) => p.classList.remove("okunuyor")); };
    await bekle(300); await oku(); await new Promise((ok) => { s.appendChild(dugme("🔊 Again", "deniz kucuk", () => { say.tekrar++; oku(); })); s.appendChild(dugme("I am ready!", "", () => { dur = true; A.Ses.sus(); ok(); })); }); void yaziAcik;
    for (const [q, c] of prm.soru) { if (ctx.iptal) return asili(); g.innerHTML = ""; const u2 = ustKisi(q), k = el("div", "secenekler"), yan = [], t0 = A.simdi(); g.appendChild(u2); g.appendChild(dinle(() => q, say)); g.appendChild(k); soyle(q); await new Promise((ok) => A.karistir(c.map((x, i) => [x, i])).forEach(([x, i]) => { const b = yazi("secenek ingsec", x, "button"); A.tikla(b, async () => { if (i === 0) { b.classList.add("secili"); A.Ses.fx("ding"); await bekle(450); ok(); } else { yan.push(x); A.Ses.fx("yumusak"); sallan(b); b.style.opacity = .5; } }); k.appendChild(b); })); olaylar.push({ q, yanlis: yan, ilk: yan.length ? 0 : 1, ms: A.simdi() - t0 }); }
    return { ozet: Object.assign({ soru: olaylar.length, ilk: olaylar.filter((o) => o.ilk).length }, say), olaylar };
  };

  // ---------- Nora'ya kart: kendi İngilizcesi ----------
  A.oyunlar.enmektup = async (kap, prm, ctx) => {
    const g = govde(kap); g.classList.add("vakali"); const u = ustKisi("Write to me, please!"); g.appendChild(u); const k = el("div", "metin mektup"), ta = el("textarea"); ta.rows = 5; ta.placeholder = prm.mutfak ? "My menu: …" : "Dear Nora, …"; ta.setAttribute("lang", "en"); k.appendChild(ta); g.appendChild(k); const ip = el("div", "satirdugme cipler"); prm.ornek.forEach((o2) => { const t = prm.kolay ? o2[0] : o2, dg = dugme(t, "acik kucuk cip", () => { if (prm.kolay) { soyle(t); dg.style.opacity = .4; } ta.value += (ta.value && !/\s$/.test(ta.value) ? " " : "") + t + " "; ta.dispatchEvent(new Event("input")); if (!prm.kolay) ta.focus(); }); if (prm.kolay) dg.appendChild(yazi("", o2[1], "small")); ip.appendChild(dg); }); g.appendChild(ip); const s = el("div", "satirdugme"), yolla = el("button", "dugme", "Send it!"); yolla.style.visibility = "hidden"; ta.addEventListener("input", () => { yolla.style.visibility = ta.value.trim().length >= 6 ? "" : "hidden"; }); const t0 = A.simdi();
    const gonder = await new Promise((ok) => { s.appendChild(dugme("Şimdi değil", "acik kucuk", () => ok(0))); A.tikla(yolla, () => { if (ta.value.trim().length >= 6) ok(1); }); s.appendChild(yolla); g.appendChild(s); }); ta.blur(); const y = ta.value.trim().slice(0, 1200), olaylar = [{ yazi: y }]; let cevap = "";
    if (gonder) {
      g.innerHTML = ""; g.appendChild(resim("sise", "figur salin")); g.appendChild(yazi("yonerge", "Kart Nora’ya gidiyor…")); let v = null; const c = new AbortController(), z = setTimeout(() => c.abort(), 20000); try { const q = await fetch("/api/marti/", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ kime: "nora", duzey: prm.mutfak ? "mutfak" : prm.kolay ? "ilk" : "", mektup: y }), signal: c.signal }); if (q.ok) v = await q.json(); } catch (e) {} clearTimeout(z); if (ctx.iptal) return asili();
      const en = v && v.cevap ? v.cevap : prm.son, tr = v && v.cevap ? v.tr || "" : prm.sontr || "Teşekkürler Ayşe! Kartına bayıldım. Pazartesi görüşürüz!"; cevap = v && v.hassas ? "hassas" : v && v.cevap ? "cevap" : "hazir"; olaylar.push({ kim: "nora", yazi: en, hassas: v && v.hassas ? 1 : 0 }); g.innerHTML = ""; g.appendChild(ustKisi("You have a postcard!")); const m2 = el("div", "metin mektup cevap"), ic = el("div", "ic"), cv = yazi("kaptansoru", "", "p"); ic.appendChild(yazi("", en, "p")); ic.appendChild(cv); m2.appendChild(ic); g.appendChild(m2); A.Ses.fx("zafer"); if (!v || !v.cevap) soyle(prm.son); await new Promise((ok) => { const s2 = el("div", "satirdugme"); if (tr) s2.appendChild(dugme("Kaptan, ne yazmış?", "acik kucuk", () => { cv.textContent = tr; })); s2.appendChild(dugme("Bye, Nora!", "", ok)); g.appendChild(s2); });
    }
    return { ozet: { yollandi: gonder, kelime: y ? y.split(/\s+/).length : 0, cevap, ms: A.simdi() - t0 }, olaylar };
  };
})();
