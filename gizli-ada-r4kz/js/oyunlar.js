// Gizli Ada — mini oyunlar: ışık taşları, papağanın sayıları, ateş böcekleri, okuma, dinleme, kelime, örüntü, düello
(() => {
  const A = window.Ada, el = A.el, bekle = A.bekle;
  const govde = (kap) => { const g = el("div", "govde"); kap.appendChild(g); return g; };
  const ortanca = (a) => { if (!a.length) return 0; const s = a.slice().sort((x, y) => x - y), m = s.length >> 1; return s.length % 2 ? s[m] : Math.round((s[m - 1] + s[m]) / 2); };
  const sapma = (a) => { if (a.length < 2) return 0; const o = a.reduce((x, y) => x + y, 0) / a.length; return Math.round(Math.sqrt(a.reduce((x, y) => x + (y - o) * (y - o), 0) / (a.length - 1))); };
  const asili = () => new Promise(() => {});   // yarıda bırakılan oyun burada bekler
  const noktalar = (n, i) => { const d = el("div", "ilerleme"); for (let k = 0; k < n; k++) d.appendChild(el("i", k < i ? "d" : "")); return d; };

  // Çoktan seçmeli tek soru. secenekler[0] doğrudur; ekranda karıştırılır. Doğru/yanlış gösterilmez.
  function soruSor(g, o) {
    return new Promise((ok) => {
      g.innerHTML = "";
      if (o.ilerleme) g.appendChild(noktalar(o.ilerleme[1], o.ilerleme[0]));
      if (o.ust) g.appendChild(o.ust);
      g.appendChild(el("div", "soru", o.soru));
      const kutu = el("div", "secenekler" + (o.iki ? " iki" : "")), t0 = A.simdi(); let bitti = false;
      A.karistir(o.secenekler.map((s, i) => ({ s, i }))).forEach((x) => {
        const b = el("button", "secenek" + (o.iki ? " orta" : ""), x.s);
        A.tikla(b, async () => { if (bitti) return; bitti = true; b.classList.add("secili"); A.Ses.fx("pop"); const ms = A.simdi() - t0; await bekle(380); ok({ dogru: x.i === 0 ? 1 : 0, secilen: x.s, ms }); });
        kutu.appendChild(b);
      });
      g.appendChild(kutu);
      if (o.alt) g.appendChild(o.alt);
    });
  }
  // Sıralama sorusu: cümlelere oluş sırasına göre dokunulur
  function siraSor(g, o) {
    return new Promise((ok) => {
      const t0 = A.simdi(); let sifir = 0;
      const ciz = () => {
        g.innerHTML = "";
        if (o.ilerleme) g.appendChild(noktalar(o.ilerleme[1], o.ilerleme[0]));
        g.appendChild(el("div", "soru", o.soru));
        g.appendChild(el("div", "altyazi", "İlk olana önce dokun."));
        const kutu = el("div", "secenekler"), secilen = [];
        const karisik = o.karisik || (o.karisik = A.karistir(o.sira.map((s, i) => ({ s, i }))));
        const tamam = el("button", "dugme deniz kucuk", "Tamam"); tamam.style.visibility = "hidden";
        karisik.forEach((x) => {
          const b = el("button", "secenek", x.s);
          A.tikla(b, () => { if (secilen.includes(x.i)) return; secilen.push(x.i); b.classList.add("secili"); b.innerHTML = `<span class="no">${secilen.length}</span>` + x.s; A.Ses.fx("tik"); if (secilen.length === o.sira.length) tamam.style.visibility = ""; });
          kutu.appendChild(b);
        });
        g.appendChild(kutu);
        const satir = el("div"); satir.style.cssText = "display:flex;gap:12px";
        const bas = el("button", "dugme acik kucuk", "Baştan"); A.tikla(bas, () => { sifir++; ciz(); });
        A.tikla(tamam, () => { const dogru = secilen.every((v, i) => v === i) ? 1 : 0; ok({ dogru, secilen: secilen.join(""), ms: A.simdi() - t0, sifirlama: sifir }); });
        satir.appendChild(bas); satir.appendChild(tamam); g.appendChild(satir);
      };
      ciz();
    });
  }

  A.ic = { govde, asili, noktalar, soruSor, siraSor };

  // ---------- Işık Taşları: görsel sıra belleği ----------
  A.oyunlar.isik = async (kap, prm, ctx) => {
    const g = govde(kap), y = el("div", "yonerge", "İzle…"), iz = el("div", "izgara"), taslar = [];
    for (let i = 0; i < 9; i++) { const t = el("div", "tas"); taslar.push(t); iz.appendChild(t); }
    g.appendChild(y); g.appendChild(iz);
    const olaylar = []; let uzunluk = prm.baslangic || 2, deneme = 0, hata = 0, enUzun = 0, bekleyen = null;
    taslar.forEach((t, i) => A.tikla(t, () => { if (!bekleyen) return; t.classList.add("bas"); setTimeout(() => t.classList.remove("bas"), 160); A.Ses.fx("tik"); bekleyen(i); }));
    await bekle(500);
    while (uzunluk <= 8) {
      const dizi = []; while (dizi.length < uzunluk) { const r = A.rast(9); if (r !== dizi[dizi.length - 1]) dizi.push(r); }
      y.textContent = "İzle…"; await bekle(650);
      if (ctx.iptal) return asili();
      for (const i of dizi) { taslar[i].classList.add("yan"); A.Ses.fx("pop"); await bekle(520); taslar[i].classList.remove("yan"); await bekle(230); }
      y.textContent = "Şimdi sen!"; const t0 = A.simdi(), cevap = [];
      await new Promise((ok) => { bekleyen = (i) => { cevap.push(i); if (cevap.length === dizi.length) { bekleyen = null; ok(); } }; });
      const dogru = cevap.join("") === dizi.join("") ? 1 : 0;
      olaylar.push({ uzunluk, dizi: dizi.join(""), cevap: cevap.join(""), dogru, ms: A.simdi() - t0 });
      deneme++; if (dogru) { enUzun = Math.max(enUzun, uzunluk); A.Ses.fx("ding"); const r = iz.getBoundingClientRect(); A.parla(r.left + r.width / 2, r.top); } else hata++;
      y.textContent = dogru ? "Güzel!" : "Yeni sıra geliyor…"; await bekle(750);
      if (deneme === 2) { if (hata === 2) break; uzunluk++; deneme = 0; hata = 0; }
    }
    return { ozet: { enUzun, deneme: olaylar.length }, olaylar };
  };

  // ---------- Papağanın Sayıları: işitsel sayı dizisi (düz / ters) ----------
  A.oyunlar.rakam = async (kap, prm, ctx) => {
    const g = govde(kap), y = el("div", "yonerge", "Dinle…"), kutu = el("div", "girilen", ""), tuslar = el("div", "tuslar");
    const pap = el("img", "figur salin"); pap.src = A.Gorsel.yol("papagan"); pap.alt = ""; pap.style.height = "min(20vh,150px)"; g.appendChild(pap);
    g.appendChild(y); g.appendChild(kutu); g.appendChild(tuslar);
    const olaylar = []; let uzunluk = prm.ters ? 2 : 3, deneme = 0, hata = 0, enUzun = 0, girdi = [], bekleyen = null, sessiz = 0;
    for (let i = 1; i <= 10; i++) { const n = i % 10, b = el("button", "tus", String(n)); A.tikla(b, () => { if (!bekleyen) return; girdi.push(n); A.Ses.fx("tik"); kutu.textContent = girdi.join(" "); bekleyen(); }); tuslar.appendChild(b); }
    const sil = el("button", "dugme acik kucuk", "Sil"); A.tikla(sil, () => { if (!bekleyen || !girdi.length) return; girdi.pop(); kutu.textContent = girdi.join(" "); }); g.appendChild(sil);
    tuslar.style.visibility = "hidden"; sil.style.visibility = "hidden";
    await A.Ses.cal(prm.ters ? "sayi_ters" : "sayi_duz");
    while (uzunluk <= 8) {
      const dizi = []; while (dizi.length < uzunluk) { const r = A.rast(10); if (r !== dizi[dizi.length - 1]) dizi.push(r); }
      y.textContent = "Dinle…"; kutu.textContent = ""; tuslar.style.visibility = "hidden"; sil.style.visibility = "hidden"; await bekle(700);
      for (const d of dizi) { if (ctx.iptal) return asili(); const ok = await A.Ses.cal("r" + d); if (!ok) { sessiz = 1; kutu.textContent = String(d); await bekle(800); kutu.textContent = ""; } await bekle(180); }
      y.textContent = prm.ters ? "Tersten dokun!" : "Aynı sırayla dokun!"; girdi = []; tuslar.style.visibility = ""; sil.style.visibility = ""; const t0 = A.simdi();
      await new Promise((ok) => { bekleyen = () => { if (girdi.length === dizi.length) { bekleyen = null; ok(); } }; });
      const hedef = prm.ters ? dizi.slice().reverse() : dizi, dogru = girdi.join("") === hedef.join("") ? 1 : 0;
      olaylar.push({ uzunluk, dizi: dizi.join(""), cevap: girdi.join(""), dogru, ms: A.simdi() - t0 });
      deneme++; if (dogru) { enUzun = Math.max(enUzun, uzunluk); A.Ses.fx("ding"); } else hata++;
      y.textContent = dogru ? "Güzel!" : "Yeni sayılar geliyor…"; await bekle(800);
      if (deneme === 2) { if (hata === 2) break; uzunluk++; deneme = 0; hata = 0; }
    }
    return { ozet: { ters: prm.ters ? 1 : 0, enUzun, deneme: olaylar.length, sessiz }, olaylar };
  };

  // ---------- Ateş Böcekleri: dokun / dokunma ----------
  A.oyunlar.dokun = async (kap, prm, ctx) => {
    const g = govde(kap), y = el("div", "yonerge", "Ateş böceğine dokun, yarasaya dokunma"), h = el("div", "hedef", ""), sayac = el("div", "altyazi", "");
    g.appendChild(y); g.appendChild(h); g.appendChild(sayac);
    const N = prm.adet || 48, tur = []; let ardYarasa = 0;
    for (let i = 0; i < N; i++) { let yarasa = i >= 3 && Math.random() < 0.27 && ardYarasa < 2; ardYarasa = yarasa ? ardYarasa + 1 : 0; tur.push(yarasa ? 0 : 1); }
    const olaylar = []; let acik = null;
    A.tikla(h, () => { if (acik && !acik.dokundu) { acik.dokundu = true; acik.rt = Math.round(performance.now() - acik.t0); if (acik.git) { A.Ses.fx("pop"); h.classList.add("vuruldu"); } } });
    await bekle(900);
    for (let i = 0; i < N; i++) {
      if (ctx.iptal) return asili();
      h.innerHTML = ""; h.classList.remove("dolu", "vuruldu"); await bekle(450 + A.rast(400));
      acik = { git: tur[i], t0: performance.now(), dokundu: false, rt: 0 };
      h.innerHTML = `<img src="${A.Gorsel.yol(tur[i] ? "atesbocegi" : "yarasa")}" alt="">`; h.classList.add("dolu");
      await bekle(850);
      olaylar.push([tur[i], acik.dokundu ? 1 : 0, acik.rt]); acik = null;
      sayac.textContent = (i + 1) + " / " + N;
    }
    const git = olaylar.filter((o) => o[0]), dur = olaylar.filter((o) => !o[0]), rt = git.filter((o) => o[1]).map((o) => o[2]);
    const yari = N >> 1, ilk = olaylar.slice(0, yari), ikinci = olaylar.slice(yari);
    const oran = (a, tip, dok) => { const b = a.filter((o) => o[0] === tip); return b.length ? Math.round(100 * b.filter((o) => o[1] === dok).length / b.length) : 0; };
    return { ozet: { deneme: N, isabet: oran(olaylar, 1, 1), kacirma: git.filter((o) => !o[1]).length, yanlisDokunma: dur.filter((o) => o[1]).length, yarasa: dur.length, rtOrtanca: ortanca(rt), rtSapma: sapma(rt), ilkYariIsabet: oran(ilk, 1, 1), ikinciYariIsabet: oran(ikinci, 1, 1) }, olaylar };
  };

  // ---------- Okuma: metin + sorular ----------
  A.oyunlar.oku = async (kap, prm) => {
    const m = A.METIN[prm.metin], g = govde(kap), olaylar = [];
    const metinKutu = () => { const k = el("div", "metin"), ic = el("div", "ic"); ic.appendChild(el("h3", "", m.ad)); ic.appendChild(el("p", "", m.yazi)); k.appendChild(ic); return k; };
    const t0 = A.simdi();
    await new Promise((ok) => { g.innerHTML = ""; g.appendChild(metinKutu()); const b = el("button", "dugme", "Okudum"); A.tikla(b, ok); g.appendChild(b); });
    const okumaSn = Math.round((A.simdi() - t0) / 1000), kelime = m.yazi.split(/\s+/).length;
    for (let i = 0; i < m.sorular.length; i++) {
      const s = m.sorular[i]; let bakma = 0, bakmaMs = 0, r;
      if (s.t === "sira") r = await siraSor(g, { soru: s.s, sira: s.sira, ilerleme: [i, m.sorular.length] });
      else {
        const bak = el("button", "dugme acik kucuk", "Yazıya tekrar bak");
        A.tikla(bak, () => {   // yazıyı üstte açar; kapatınca soruya döner
          bakma++; const tb = A.simdi(), ort = el("div", "ekran orta"); ort.style.cssText = "background:rgba(6,24,30,.72);z-index:20;gap:14px";
          ort.appendChild(metinKutu()); const kpt = el("button", "dugme", "Soruya dön"); A.tikla(kpt, () => { bakmaMs += A.simdi() - tb; ort.remove(); }); ort.appendChild(kpt); kap.appendChild(ort);
        });
        r = await soruSor(g, { soru: s.s, secenekler: s.c, ilerleme: [i, m.sorular.length], alt: bak });
      }
      olaylar.push(Object.assign({ no: i + 1, tur: s.t, bakma, bakmaMs }, r));
    }
    const dogru = olaylar.filter((o) => o.dogru).length, tureGore = {};
    olaylar.forEach((o) => { const a = tureGore[o.tur] || (tureGore[o.tur] = { n: 0, dogru: 0 }); a.n++; a.dogru += o.dogru; });
    return { ozet: { metin: prm.metin, duzey: m.duzey, soru: olaylar.length, dogru, tureGore, okumaSn, kelime, dakikadaKelime: okumaSn ? Math.round(kelime * 60 / okumaSn) : 0, bakma: olaylar.reduce((a, o) => a + o.bakma, 0) }, olaylar };
  };

  // ---------- Dinleme: sesli hikâye + sorular ----------
  A.oyunlar.dinle = async (kap, prm) => {
    const d = A.DINLE[prm.ses], g = govde(kap), olaylar = []; let tekrar = 0, sesVar = true;
    const kb = el("img", "figur salin"); kb.src = A.Gorsel.yol("kabuk"); kb.alt = ""; g.appendChild(kb); const y = el("div", "yonerge", "Dinle…"); g.appendChild(y);
    await A.Ses.cal("hikaye"); await bekle(300);
    sesVar = await A.Ses.cal(prm.ses);
    if (!sesVar) return { ozet: { ses: prm.ses, sessiz: 1 }, olaylar };
    await new Promise((ok) => {
      y.textContent = "Hazır mısın?";
      const satir = el("div"); satir.style.cssText = "display:flex;gap:12px;flex-wrap:wrap;justify-content:center";
      const tk = el("button", "dugme acik kucuk", "Bir daha dinle"), hz = el("button", "dugme", "Hazırım");
      let caliyor = false;
      A.tikla(tk, async () => { if (caliyor) return; caliyor = true; tekrar++; y.textContent = "Dinle…"; await A.Ses.cal(prm.ses); y.textContent = "Hazır mısın?"; caliyor = false; if (tekrar >= 2) tk.style.display = "none"; });
      A.tikla(hz, () => { if (!caliyor) ok(); });
      satir.appendChild(tk); satir.appendChild(hz); g.appendChild(satir);
    });
    for (let i = 0; i < d.sorular.length; i++) { const s = d.sorular[i], r = await soruSor(g, { soru: s.s, secenekler: s.c, ilerleme: [i, d.sorular.length] }); olaylar.push(Object.assign({ no: i + 1, tur: s.t }, r)); }
    const tureGore = {}; olaylar.forEach((o) => { const a = tureGore[o.tur] || (tureGore[o.tur] = { n: 0, dogru: 0 }); a.n++; a.dogru += o.dogru; });
    return { ozet: { ses: prm.ses, soru: olaylar.length, dogru: olaylar.filter((o) => o.dogru).length, tureGore, tekrar }, olaylar };
  };

  // ---------- Kelime Avı: farklı olan + benzetme ----------
  A.oyunlar.kelime = async (kap, prm) => {
    const FARKLI = prm.set === 2 ? A.FARKLI2 : A.FARKLI, BENZET = prm.set === 2 ? A.BENZET2 : A.BENZET;
    const g = govde(kap), olaylar = [], N = FARKLI.length + BENZET.length;
    for (let i = 0; i < FARKLI.length; i++) { const r = await soruSor(g, { soru: "Hangisi ötekilere benzemiyor?", secenekler: FARKLI[i], iki: true, ilerleme: [i, N] }); olaylar.push(Object.assign({ no: i + 1, tur: "farkli" }, r)); }
    for (let i = 0; i < BENZET.length; i++) { const b = BENZET[i], r = await soruSor(g, { soru: b[0], secenekler: b.slice(1), iki: true, ilerleme: [FARKLI.length + i, N] }); olaylar.push(Object.assign({ no: FARKLI.length + i + 1, tur: "benzetme" }, r)); }
    const say = (t) => olaylar.filter((o) => o.tur === t && o.dogru).length;
    return { ozet: { farkliDogru: say("farkli"), set: prm.set || 1, farkliSoru: FARKLI.length, benzetmeDogru: say("benzetme"), benzetmeSoru: BENZET.length }, olaylar };
  };

  // ---------- Şekil Şifresi: örüntü ----------
  const PALET = ["#E2483D", "#2F7DE1", "#F5B800", "#2FA866"];
  function sekilSvg(p) {
    const sut = p.n <= 1 ? 1 : p.n <= 4 ? 2 : 3, sat = Math.ceil(p.n / sut), h = 100 / Math.max(sut, sat), r = h * 0.36, renk = PALET[p.r % 4]; let ic = "";
    for (let i = 0; i < p.n; i++) {
      const cx = (i % sut + 0.5) * h + (100 - sut * h) / 2, cy = (Math.floor(i / sut) + 0.5) * h + (100 - sat * h) / 2;
      if (p.s === "d") ic += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${renk}"/>`;
      else if (p.s === "k") ic += `<rect x="${cx - r}" y="${cy - r}" width="${2 * r}" height="${2 * r}" rx="${r * 0.2}" fill="${renk}"/>`;
      else if (p.s === "u") ic += `<path d="M${cx} ${cy - r} L${cx + r} ${cy + r * 0.85} L${cx - r} ${cy + r * 0.85} Z" fill="${renk}"/>`;
      else ic += `<g transform="rotate(${p.a} ${cx} ${cy})"><path d="M${cx} ${cy - r} L${cx + r * 0.8} ${cy} L${cx + r * 0.3} ${cy} L${cx + r * 0.3} ${cy + r} L${cx - r * 0.3} ${cy + r} L${cx - r * 0.3} ${cy} L${cx - r * 0.8} ${cy} Z" fill="${renk}"/></g>`;
    }
    return `<svg viewBox="0 0 100 100" width="78%" height="78%" aria-hidden="true">${ic}</svg>`;
  }
  A.oyunlar.oruntu = async (kap, prm) => {
    const g = govde(kap), olaylar = [], LISTE = prm.set === 3 ? A.ORUNTU3 : prm.set === 2 ? A.ORUNTU2 : A.ORUNTU;
    for (let i = 0; i < LISTE.length; i++) {
      const o = LISTE[i];
      const r = await new Promise((ok) => {
        g.innerHTML = ""; g.appendChild(noktalar(LISTE.length, i));
        g.appendChild(el("div", "soru", "Sıradaki hangisi?"));
        const dz = el("div", "sekiller"); o.dizi.forEach((p) => dz.appendChild(el("div", "sekil", sekilSvg(p)))); dz.appendChild(el("div", "sekil soru2", "?")); g.appendChild(dz);
        const sc = el("div", "sekiller"), ipu = el("div", "altyazi", "&nbsp;"), t0 = A.simdi(), yan = []; let bitti = false; sc.style.marginTop = "10px"; ipu.style.visibility = "hidden";
        A.karistir(o.c.map((p, k) => ({ p, k }))).forEach((x) => { const b = el("div", "sekil sec", sekilSvg(x.p)); A.tikla(b, async () => { if (bitti) return; if (x.k !== 0) { yan.push(x.k); A.Ses.fx("yumusak"); b.style.opacity = 0.35; b.style.pointerEvents = "none"; ipu.textContent = o.ip || "Sırayla bak: şekil, sayı, renk, yön. Hangisi nasıl değişiyor?"; ipu.style.visibility = ""; return; } bitti = true; b.classList.add("secili"); A.Ses.fx(yan.length ? "pop" : "ding"); const ms = A.simdi() - t0; await bekle(450); ok({ dogru: yan.length ? 0 : 1, secilen: yan.length ? yan[0] : 0, deneme: yan.length + 1, ms }); }); sc.appendChild(b); });
        g.appendChild(sc); g.appendChild(ipu);
      });
      olaylar.push(Object.assign({ no: i + 1 }, r));
    }
    return { ozet: { set: prm.set || 1, soru: olaylar.length, dogru: olaylar.filter((o) => o.dogru).length, ilkBesDogru: olaylar.slice(0, 5).filter((o) => o.dogru).length, sonBesDogru: olaylar.slice(5).filter((o) => o.dogru).length }, olaylar };
  };

  // ---------- Düello: iki kişilik ----------
  A.oyunlar.duello = (kap, prm, ctx) => new Promise((ok) => {
    const kok = el("div", "duello"); kap.appendChild(kok);
    const ust = el("div", "yari ust2"), ortaC = el("div", "orta-cizgi"), alt = el("div", "yari alt2");
    kok.appendChild(ust); kok.appendChild(ortaC); kok.appendChild(alt);
    const skor = [0, 0], t0 = A.simdi(); let durum = "bekle", zaman = null, ip = 0, bitti = false; const HEDEF = prm.mod === "halat" ? 14 : 5;
    ctx.kapat(() => { bitti = true; clearTimeout(zaman); });
    const yaz = (a, b) => { ust.innerHTML = a; alt.innerHTML = b; };
    const cizgi = () => { ortaC.textContent = prm.mod === "halat" ? "Halat Çekme" : `Mor ${skor[0]}  —  ${skor[1]} Yeşil`; };
    const bitir = (kazanan) => { bitti = true; clearTimeout(zaman); A.Ses.fx("zafer"); yaz(kazanan === 0 ? "Kazandın!" : "Güzel oyundu!", kazanan === 1 ? "Kazandın!" : "Güzel oyundu!"); setTimeout(() => ok({ ozet: { mod: prm.mod, kazanan, skor: skor.join("-"), sn: Math.round((A.simdi() - t0) / 1000) }, olaylar: [] }), 1800); };
    if (prm.mod === "halat") {
      const ipEl = el("div"); ipEl.style.cssText = "position:absolute;left:50%;width:70px;height:70px;margin-left:-35px;border-radius:50%;background:#FFC53D;border:6px solid #fff;top:50%;margin-top:-35px;transition:top .08s;z-index:3;pointer-events:none"; kok.appendChild(ipEl);
      yaz("Hızlı hızlı dokun!<small>Topu kendine çek</small>", "Hızlı hızlı dokun!<small>Topu kendine çek</small>"); cizgi();
      const cek = (yon) => { if (bitti) return; ip += yon; A.Ses.fx("tik"); ipEl.style.top = (50 + ip * 3) + "%"; if (Math.abs(ip) >= HEDEF) bitir(ip < 0 ? 0 : 1); };
      A.tikla(ust, () => cek(-1)); A.tikla(alt, () => cek(1));
    } else {
      const yeniTur = () => {
        if (bitti) return; durum = "bekle"; ust.classList.remove("hazir", "erken"); alt.classList.remove("hazir", "erken");
        yaz("Bekle…<small>Yeşil olunca dokun</small>", "Bekle…<small>Yeşil olunca dokun</small>"); cizgi();
        zaman = setTimeout(() => { if (bitti) return; durum = "hazir"; ust.classList.add("hazir"); alt.classList.add("hazir"); yaz("DOKUN!", "DOKUN!"); A.Ses.fx("ding"); }, 1400 + A.rast(2600));
      };
      const dokun = (kim) => {
        if (bitti || durum === "ara") return;
        if (durum === "bekle") { clearTimeout(zaman); skor[1 - kim]++; (kim ? alt : ust).classList.add("erken"); yaz(kim === 0 ? "Erken oldu!" : "+1", kim === 1 ? "Erken oldu!" : "+1"); }
        else { skor[kim]++; A.Ses.fx("pop"); yaz(kim === 0 ? "+1" : "", kim === 1 ? "+1" : ""); }
        durum = "ara"; cizgi();
        if (skor[0] >= HEDEF || skor[1] >= HEDEF) bitir(skor[0] >= HEDEF ? 0 : 1); else zaman = setTimeout(yeniTur, 1100);
      };
      A.tikla(ust, () => dokun(0)); A.tikla(alt, () => dokun(1)); yeniTur();
    }
  });
})();
