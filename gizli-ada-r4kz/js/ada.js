// Gizli Ada — açılış, harita, bölge akışı, ödüller ve kayıt
(() => {
  const A = window.Ada, el = A.el, AD = "Ayşe";
  let kapatList = [], aktif = null;
  const cihaz = () => ({ ua: navigator.userAgent.slice(0, 70), ekran: innerWidth + "x" + innerHeight, tam: !!(navigator.standalone || matchMedia("(display-mode: standalone)").matches) });
  const D = () => A.Durum.v;
  const gunD = (no) => D().gun[no] || { ist: [], tarih: "" };
  const bitti = (b) => b.ist.every((_, i) => gunD(b.no).ist[i]);
  function bolgeDurumu(b) {
    if (bitti(b)) return "bitti";
    if (A.ONIZLEME || b.no === 1) return "acik";
    const once = A.BOLGELER[b.no - 2];
    if (!bitti(once)) return "kilit";
    return gunD(once.no).tarih < A.bugun() ? "acik" : "yarin";
  }
  const bugunBitti = () => A.BOLGELER.some((b) => bitti(b) && gunD(b.no).tarih === A.bugun()) || A.BOLGELER.every(bitti);

  function kapat() { kapatList.forEach((f) => { try { f(); } catch (e) {} }); kapatList = []; }
  function ustBar(e, cikis) {
    const u = el("div", "ust");
    const ev = el("button", "dugme acik yuvarlak", "‹"); ev.setAttribute("aria-label", "Haritaya dön");
    A.tikla(ev, () => { A.Ses.fx("pop"); cikis(); });
    const sag = el("div", "hap", `<img src="${A.Gorsel.yol("kristal")}" alt="">` + (D().kristal || 0));
    u.appendChild(ev); u.appendChild(sag); e.appendChild(u); return u;
  }

  // ---- bir durağı oynatır; bitince true, yarıda bırakılırsa false
  function oyna(b, i, kazandi) {
    return new Promise(async (bitir) => {
      const ist = b.ist[i];
      await A.kartGoster({ rozet: kazandi ? "kristal" : null, baslik: ist.ad, yazi: (kazandi ? "+1 kristal! Sıradaki: " : "") + ist.yazi, dugme: "Başla", bg: b.bg, kiz: true });
      const e = A.ekran("", b.bg), t0 = A.simdi(), yol = "kayitlar/g" + b.no + "i" + (i + 1) + "-" + t0;
      const temel = { tur: "istasyon", gun: b.no, ist: i + 1, oyun: ist.oyun, ad: ist.ad, prm: ist.prm, t0, tarih: A.bugun(), surum: A.SURUM, cihaz: cihaz() };
      let sonAra = 0, sonOlay = [], cikti = false;
      A.Kayit.yaz(yol, Object.assign({ durum: "basladi" }, temel));
      const ctx = { iptal: false, kapat: (f) => kapatList.push(f), ara: (ol) => { sonOlay = ol; if (A.simdi() - sonAra > 12000) { sonAra = A.simdi(); A.Kayit.yaz(yol, Object.assign({ durum: "suruyor", t1: A.simdi(), olaylar: ol }, temel)); } } };
      aktif = { yaz: (durum) => A.Kayit.yaz(yol, Object.assign({ durum, t1: A.simdi(), sure: Math.round((A.simdi() - t0) / 1000), olaylar: sonOlay }, temel)) };
      ustBar(e, () => { if (cikti) return; cikti = true; ctx.iptal = true; aktif.yaz("yarida"); aktif = null; kapat(); bitir(false); });
      let sonuc = null;
      try { sonuc = await A.oyunlar[ist.oyun](e, ist.prm, ctx); } catch (hata) { sonuc = { ozet: { hata: String(hata).slice(0, 120) }, olaylar: sonOlay }; }
      if (cikti) return;
      cikti = true; aktif = null; kapat();
      A.Kayit.yaz(yol, Object.assign({ durum: "bitti", t1: A.simdi(), sure: Math.round((A.simdi() - t0) / 1000), ozet: sonuc.ozet, olaylar: sonuc.olaylar }, temel));
      const g = D().gun[b.no] || (D().gun[b.no] = { ist: [], tarih: "" }); g.ist[i] = true; D().kristal = (D().kristal || 0) + 1; A.Durum.sakla();
      A.Ses.fx("zafer");
      bitir(true);
    });
  }

  async function bolgeOyna(b) {
    let kazandi = false;
    for (let i = 0; i < b.ist.length; i++) {
      if (gunD(b.no).ist[i]) continue;
      const tamam = await oyna(b, i, kazandi);
      if (!tamam) return harita();
      kazandi = true;
    }
    const g = D().gun[b.no]; if (g && !g.tarih) { g.tarih = A.bugun(); A.Durum.sakla(); }
    A.Ses.cal("tamam");
    const son = A.BOLGELER.every(bitti);
    await A.kartGoster({ rozet: "yildiz", baslik: b.ad + " tamam!", yazi: son ? "Bütün adayı keşfettin. Oyun alanı artık hep açık!" : "Yarın yeni bir bölge açılacak. Şimdi oyun alanı açıldı!", dugme: "Haritaya dön", bg: b.bg, kiz: true });
    harita();
  }

  // ---- ödül oyunları: serbest koşu ve iki kişilik oyunlar
  async function serbest() {
    const e = A.ekran(), t0 = A.simdi(); let cikti = false;
    ustBar(e, () => { cikti = true; kapat(); harita(); });
    const r = await A.oyunlar.serbest(e, {}, { kapat: (f) => kapatList.push(f), ara() {} });
    if (cikti) return; kapat();
    const rekor = r.ozet.mesafe > (D().enIyi || 0); if (rekor) { D().enIyi = r.ozet.mesafe; A.Durum.sakla(); }
    A.Kayit.yaz("kayitlar/serbest-" + t0, { tur: "serbest", t0, tarih: A.bugun(), ozet: r.ozet });
    await A.kartGoster({ rozet: "yildiz", baslik: r.ozet.mesafe + " metre!", yazi: rekor ? "Yeni rekor!" : "En iyin: " + (D().enIyi || 0) + " metre", dugme: "Bir daha", bg: "bg_kumsal", kiz: true });
    serbest();
  }
  function ikiKisilik() {
    const e = A.ekran("orta", "bg_kumsal"); ustBar(e, harita);
    const k = el("div", "kart"); k.appendChild(el("h2", "", "İki kişilik oyunlar")); k.appendChild(el("p", "", "Tableti aranıza koyun. Biri üstten, biri alttan oynar."));
    const s = el("div"); s.style.cssText = "display:flex;gap:12px;flex-wrap:wrap;justify-content:center";
    [["hizli", "Hızlı Parmak"], ["halat", "Halat Çekme"]].forEach(([mod, ad]) => { const b = el("button", "dugme deniz", ad); A.tikla(b, () => duello(mod)); s.appendChild(b); });
    k.appendChild(s); e.appendChild(k);
  }
  async function duello(mod) {
    const e = A.ekran(), t0 = A.simdi(); let cikti = false;
    const u = ustBar(e, () => { cikti = true; kapat(); harita(); }); u.style.top = "calc(50% - 40px)"; u.lastChild.style.visibility = "hidden";
    const r = await A.oyunlar.duello(e, { mod }, { kapat: (f) => kapatList.push(f), ara() {} });
    if (cikti) return; kapat();
    A.Kayit.yaz("kayitlar/duello-" + t0, { tur: "duello", t0, tarih: A.bugun(), ozet: r.ozet });
    ikiKisilik();
  }

  // ---- harita
  function harita() {
    kapat();
    const e = A.ekran("denizli");
    const h = el("div", "harita"); e.appendChild(h);
    e.appendChild(el("div", "baslikad", "Gizli Ada"));
    const altYazi = el("div", "baslikalt", A.ONIZLEME ? "Önizleme: kayıt tutulmuyor" : "Merhaba " + AD + "! Parlayan bölgeye dokun."); e.appendChild(altYazi);
    ustBar(e, () => {}).firstChild.style.visibility = "hidden";
    A.BOLGELER.forEach((b) => {
      const d = bolgeDurumu(b), n = el("div", "bolge " + d); n.style.left = b.x + "%"; n.style.top = b.y + "%";
      n.appendChild(el("div", "ad", b.ad));
      n.appendChild(el("div", "top", d === "kilit" || d === "yarin" ? "🔒" : d === "bitti" ? "✓" : String(b.no)));
      A.tikla(n, () => {
        A.Ses.ac();
        if (d === "acik") { A.Ses.fx("pop"); bolgeOyna(b); }
        else if (d === "bitti" && A.ONIZLEME) { D().gun[b.no] = { ist: [], tarih: "" }; bolgeOyna(b); }
        else { A.Ses.fx("yumusak"); altYazi.textContent = d === "yarin" ? "Bu bölge yarın açılacak." : d === "bitti" ? "Bu bölgeyi keşfettin!" : "Önce parlayan bölgeyi bitir."; }
      });
      h.appendChild(n);
    });
    const alt = el("div", "altbar"), acik = A.ONIZLEME || bugunBitti();
    const k = el("button", "dugme" + (acik ? "" : " kilitli"), "Serbest Koşu"), du = el("button", "dugme deniz" + (acik ? "" : " kilitli"), "İki Kişilik");
    const ipucu = () => { A.Ses.fx("yumusak"); altYazi.textContent = "Bugünün bölgesini bitir, oyun alanı açılsın!"; };
    A.tikla(k, () => { A.Ses.ac(); if (acik) serbest(); else ipucu(); }); A.tikla(du, () => { A.Ses.ac(); if (acik) ikiKisilik(); else ipucu(); });
    alt.appendChild(k); alt.appendChild(du); e.appendChild(alt);
  }

  // ---- açılış
  function acilis() {
    const e = A.ekran("acilis", "bg_acilis"); e.classList.remove("sahneli");
    e.appendChild(el("div", "ad", "Gizli Ada")); e.appendChild(el("div", "alt", "Her gün yeni bir bölge, yeni oyunlar"));
    const b = el("button", "dugme", "Adaya çık");
    A.tikla(b, async () => {
      A.Ses.ac(); A.Ses.onYukle(); A.Ses.fx("pop");
      const ilk = !D().ilk; if (ilk) { D().ilk = A.simdi(); A.Durum.sakla(); }
      A.Kayit.yaz("kayitlar/acilis-" + A.simdi(), { tur: "acilis", t0: A.simdi(), tarih: A.bugun(), cihaz: cihaz() });
      harita();
      if (ilk) A.Ses.cal("hosgeldin");
    });
    e.appendChild(b);
  }
  document.addEventListener("visibilitychange", () => { if (document.hidden && aktif) aktif.yaz("arkaplan"); });
  window.addEventListener("pagehide", () => { if (aktif) aktif.yaz("arkaplan"); });

  A.Gorsel.onYukle();
  // buluttaki ilerleme gelince harita açıksa yenilenir
  A.Durum.buluttanAl().then(() => { if (document.querySelector(".harita")) harita(); });
  acilis();
})();
