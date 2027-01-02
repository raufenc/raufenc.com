// Gizli Ada — açılış, harita, bölge akışı, ödüller ve kayıt
(() => {
  const A = window.Ada, el = A.el, AD = "Ayşe";
  let kapatList = [], aktif = null, adaNo = -1;
  const cihaz = () => ({ ua: navigator.userAgent.slice(0, 70), ekran: innerWidth + "x" + innerHeight, tam: !!(navigator.standalone || matchMedia("(display-mode: standalone)").matches) });
  const D = () => A.Durum.v;
  const gunD = (no) => D().gun[no] || { ist: [], tarih: "" };
  const bitti = (b) => b.ist.every((_, i) => gunD(b.no).ist[i]);
  function bolgeDurumu(b) {
    if (bitti(b)) return "bitti";
    if (A.ONIZLEME || b.no === 1) return "acik";
    const once = A.BOLGELER[b.no - 2];
    if (!bitti(once)) return "kilit";
    if (gunD(once.no).tarih >= A.bugun()) return "yarin";
    const v = vakaDurumu(), n = noraDurumu(); return v && v.zorunlu && (v.durum === "acik" || n.durum === "acik") ? "bekler" : "acik";   // bölge, o günün seferi bitince açılır
  }
  // Değirmen vakası: her gün bir adım; babası onaylayınca ve günü gelince açılır
  let VK = A.DEGIRMEN, NR = A.NORA, onizHafta = 1;
  // hafta: önce Değirmen + Nora; ikisi bitip günü gelince Ada Mutfağı + Nora'nın ikinci haftası
  const mutfakta = () => VK === A.MUTFAK;
  function haftaSec() {
    const M = A.MUTFAK, D1 = A.DEGIRMEN.gunler, N1 = A.NORA.gunler, ilk = [...D1.slice(0, 5), ...N1]; let iki = false;
    if (A.ONIZLEME) iki = onizHafta === 2; else if (M.acik && A.bugun() >= M.bas) iki = bitti(M.gunler[0]) || (ilk.every(bitti) && !ilk.some((b) => gunD(b.no).tarih >= A.bugun()));
    VK = iki ? M : A.DEGIRMEN; NR = iki ? A.NORA2 : A.NORA;
  }
  function vakaDurumu() {
    haftaSec();
    if (!VK || !(A.ONIZLEME || (VK.acik && A.bugun() >= VK.bas))) return null;
    const i = VK.gunler.findIndex((b) => !bitti(b)), once = i > 0 ? VK.gunler[i - 1] : null;
    return { i, durum: i < 0 ? "bitti" : once && !A.ONIZLEME && gunD(once.no).tarih >= A.bugun() ? "yarin" : "acik", zorunlu: !A.ONIZLEME && ((i >= 0 && i < (VK.zorunlu || 5)) || (noraDurumu() || { i: -1 }).i >= 0) };
  }
  function noraDurumu() {
    haftaSec();
    if (!NR || !(A.ONIZLEME || (VK.acik && A.bugun() >= VK.bas))) return null; const i = NR.gunler.findIndex((b) => !bitti(b)), once = i > 0 ? NR.gunler[i - 1] : null;
    return { i, durum: i < 0 ? "bitti" : once && !A.ONIZLEME && gunD(once.no).tarih >= A.bugun() ? "yarin" : "acik" };
  }
  // kara görevi: her gün bir tane, ekransız
  const karaD = () => D().kara || (D().kara = {});
  const karaSira = () => A.KARA.map((k, i) => i).filter((i) => { const k = A.KARA[i]; return k.hafta === 2 ? mutfakta() : k.en ? A.ONIZLEME ? mutfakta() : A.bugun() >= k.en : !mutfakta(); });
  function karaDurumu() {
    haftaSec(); const k = karaD(), L = karaSira(), x = L.find((n) => !k[n]), i = x == null ? -1 : x, bugunYapildi = Object.values(k).some((q) => q.t >= A.bugun());
    return { i, durum: i < 0 ? "bitti" : !A.ONIZLEME && bugunYapildi ? "yarin" : "acik" };
  }
  const bugunBitti = () => { const v = vakaDurumu(), n = noraDurumu(); if (v && v.zorunlu) return v.durum !== "acik" && n.durum !== "acik"; return bolgeBitti() || [...VK.gunler, ...NR.gunler].some((b) => bitti(b) && gunD(b.no).tarih === A.bugun()); };
  const bolgeBitti = () => A.BOLGELER.some((b) => bitti(b) && gunD(b.no).tarih === A.bugun()) || A.BOLGELER.every(bitti);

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
      await A.kartGoster({ rozet: kazandi ? "kristal" : null, baslik: ist.ad, yazi: (kazandi ? "+1 kristal! Sıradaki: " : "") + ist.yazi, dugme: "Başla", bg: ist.bg || b.bg, kiz: b.mutfak || (b.nora && b.no > 205) ? "kiz_asci" : true });
      const e = A.ekran("", ist.bg || b.bg), t0 = A.simdi(), yol = "kayitlar/g" + b.no + "i" + (i + 1) + "-" + t0;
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
      if (!tamam) return b.vaka ? dosya() : b.nora ? sefer() : harita();
      kazandi = true;
    }
    const g = D().gun[b.no]; if (g && !g.tarih) { g.tarih = A.bugun(); A.Durum.sakla(); }
    if (b.nora) { await A.kartGoster({ rozet: "yildiz", baslik: "Well done!", yazi: b.kapanis, dugme: "Sefere dön", bg: b.bg, kiz: true }); return sefer(); }
    if (b.vaka) { await A.kartGoster({ rozet: "yildiz", baslik: VK.gunler.indexOf(b) + 1 + ". gün tamam!", yazi: b.kapanis, dugme: b.mutfak ? "Mutfağa dön" : "Dosyaya dön", bg: b.bg, kiz: b.mutfak ? "kiz_asci" : true }); return dosya(); }
    A.Ses.cal("tamam");
    const son = A.BOLGELER.every(bitti), adaBitti = A.ADALAR.find((a) => a.son === b.no && !son);
    await A.kartGoster({ rozet: "yildiz", baslik: b.ad + " tamam!", yazi: son ? "Bütün adaları keşfettin. Oyun alanı artık hep açık!" : adaBitti ? (b.no === 5 ? "Fenerin ışığı sislerin içinde bir şey gösteriyor… " : "Kulenin tepesinden ufukta bir ada görünüyor… ") + "Yarın yeni bir ada açılacak! Oyun alanı açıldı." : "Yarın yeni bir bölge açılacak. Şimdi oyun alanı açıldı!", dugme: "Haritaya dön", bg: b.bg, kiz: true });
    harita();
  }

  // ---- ödül oyunları: serbest koşu ve iki kişilik oyunlar
  async function serbest() {
    const e = A.ekran("", "bg_kosu"); let cikti = false; ustBar(e, () => { cikti = true; kapat(); harita(); });
    await A.oyunlar.serbest(e, {}, { kapat: (f) => kapatList.push(f), ara() {}, kaydet: (o) => {
      const al = o.mod === "firtina" ? "firtina" : "enIyi", rekor = o.mesafe > (D()[al] || 0); if (rekor) { D()[al] = o.mesafe; A.Durum.sakla(); } const t0 = A.simdi() - o.sn * 1000; if (!cikti) A.Kayit.yaz("kayitlar/serbest-" + t0, { tur: "serbest", t0, tarih: A.bugun(), ozet: o }); return { rekor, enIyi: D()[al] || 0 };
    }, durum: () => ({ acik: A.ONIZLEME || (D().enIyi || 0) >= 10000, sahil: D().enIyi || 0, firtina: D().firtina || 0 }) });
  }
  function ikiKisilik() {
    const e = A.ekran("orta", "bg_kumsal"); ustBar(e, harita);
    const k = el("div", "kart"); k.appendChild(el("h2", "", "Arkadaşla oyna"));
    const satir = (yazi, liste) => { k.appendChild(el("p", "", yazi)); const s = el("div", "satirdugme"); liste.forEach(([ad, f]) => { const b = el("button", "dugme deniz kucuk", ad); A.tikla(b, () => { A.Ses.fx("pop"); f(); }); s.appendChild(b); }); k.appendChild(s); };
    satir("İki kişi, tableti aranıza koyun:", [["Hızlı Parmak", () => duello("hizli")], ["Halat Çekme", () => duello("halat")]]);
    satir("Eşini Bul:", [["1 kişi", () => masa("eslesme", 1)], ["2 kişi", () => masa("eslesme", 2)], ["3 kişi", () => masa("eslesme", 3)]]);
    satir("Zincir:", [["1 kişi", () => masa("zincir", 1)], ["2 kişi", () => masa("zincir", 2)], ["3 kişi", () => masa("zincir", 3)]]);
    e.appendChild(k);
  }
  async function masa(oyun, kisi) {
    const e = A.ekran("", oyun === "zincir" ? "bg_kumsal" : "bg_orman"), t0 = A.simdi(); let cikti = false; const ctx = { iptal: false, kapat: (f) => kapatList.push(f), ara() {} };
    ustBar(e, () => { cikti = true; ctx.iptal = true; kapat(); ikiKisilik(); });
    const r = await A.oyunlar[oyun](e, { kisi, cift: kisi === 1 ? 8 : 10 }, ctx); if (cikti) return; kapat();
    A.Kayit.yaz("kayitlar/" + oyun + "-" + t0, { tur: "masa", oyun, t0, tarih: A.bugun(), ozet: r.ozet }); ikiKisilik();
  }
  // dolap: eşarp, ceket ve etek; kristal arttıkça ve fırtınada koştukça yenileri açılır
  function dolap() {
    const e = A.ekran("orta", "bg_acilis"); const k = el("div", "kart dolap"), kr = D().kristal || 0; k.appendChild(el("h2", "", "Dolabın"));
    const RAF = [["esarp", "Eşarp", A.ESARP], ["ceket", "Ceket", A.CEKET], ["etek", "Etek", A.ETEK]], orta = el("div", "dolapic"), bebek = el("div", "bebek"), sag = el("div", "dolapsag"), sekme = el("div", "sekmeler"), renkler = el("div", "renkler"), not = el("p", "", "Kristal topladıkça yenileri açılır."), tuval = el("canvas", "kosanbebek"), g = tuval.getContext("2d"); let raf = 0, kare = null, t0 = 0;
    const acikMi = (x) => A.ONIZLEME || (x[5] ? (D().firtina || 0) >= x[5] : kr >= x[2]);
    const giy = () => { const i = A.kizResmi("kiz_on"); bebek.innerHTML = ""; bebek.appendChild(i); bebek.appendChild(tuval); setTimeout(() => { if (!k.isConnected) return; kare = A.kiz("kiz_kos"); A.kiz("kiz_arka"); }, 40); };
    const don = (t) => { if (!k.isConnected) return; if (kare && t - t0 > 52) { t0 = t; const W = kare.naturalWidth || kare.width, H = kare.naturalHeight || kare.height, w = W / 9, h = H / 2, n = Math.floor(t / 52) % 16; if (tuval.width !== Math.round(w)) { tuval.width = Math.round(w); tuval.height = Math.round(h); } g.clearRect(0, 0, tuval.width, tuval.height); g.drawImage(kare, (n % 9) * w, n > 8 ? h : 0, w, h, 0, 0, tuval.width, tuval.height); } else if (!kare) kare = A.kiz("kiz_kos"); requestAnimationFrame(don); };
    const kumas = (x) => { const c = el("canvas"); c.width = c.height = 76; A.kumasCiz(c, x); return c; };
    const ciz = () => {
      sekme.innerHTML = ""; RAF.forEach(([, ad, L], i) => { const b = el("button", "sekme" + (i === raf ? " secili" : ""), ad); A.tikla(b, () => { raf = i; A.Ses.fx("pop"); ciz(); }); sekme.appendChild(b); });
      const [alan, , L] = RAF[raf]; renkler.innerHTML = ""; renkler.className = "renkler" + (L.length > 9 ? " uclu" : "");
      L.forEach((x) => { const acik = acikMi(x), b = el("div", "renk" + (acik ? "" : " kapali") + ((D()[alan] || "") === x[0] ? " secili" : ""), `<i></i><b>${x[1]}</b><small>${acik ? "" : x[5] ? "Fırtına " + x[5] + " m" : x[2] + " kristal"}</small>`); b.firstChild.appendChild(kumas(x));
        A.tikla(b, () => { if (!acik) { A.Ses.fx("yumusak"); not.textContent = x[5] ? "Fırtına Koşusu’nda " + x[5] + " metreyi geç, bu senin." : x[1] + " için " + (x[2] - kr) + " kristal daha gerek."; return; } A.Ses.fx("ding"); D()[alan] = x[0]; A.Durum.sakla(); not.textContent = x[1] + " çok yakıştı!"; ciz(); giy(); }); renkler.appendChild(b); });
    };
    const sur = el("button", "dugme acik kucuk", "Şaşırt beni"); A.tikla(sur, () => { RAF.forEach(([alan, , L]) => { const u = L.filter(acikMi); D()[alan] = u[A.rast(u.length)][0]; }); A.Durum.sakla(); A.Ses.fx("zafer"); not.textContent = "İşte yeni kıyafetin!"; ciz(); giy(); });
    ustBar(e, harita); ciz(); giy(); sag.appendChild(sekme); sag.appendChild(renkler); orta.appendChild(bebek); orta.appendChild(sag); k.appendChild(orta); k.appendChild(not); k.appendChild(sur); e.appendChild(k); requestAnimationFrame(don);
  }
  async function duello(mod) {
    const e = A.ekran(), t0 = A.simdi(); let cikti = false;
    const u = ustBar(e, () => { cikti = true; kapat(); harita(); }); u.style.top = "calc(50% - 40px)"; u.lastChild.style.visibility = "hidden";
    const r = await A.oyunlar.duello(e, { mod }, { kapat: (f) => kapatList.push(f), ara() {} });
    if (cikti) return; kapat();
    A.Kayit.yaz("kayitlar/duello-" + t0, { tur: "duello", t0, tarih: A.bugun(), ozet: r.ozet });
    ikiKisilik();
  }

  // ---- Dedektif Bürosu: Dedektif Ayşe'nin vakalarına kapı. İlerleme buluttaki numarayla gelir; kalınan vaka açılır.
  const DOSYA = ["Kayıp Usturlap", "Kayıp Lale", "Kayıp Yolcu", "Zehirli Bal", "Kilitli Mağara", "Yalancı Ay", "Kırık Zincir", "Fenerdeki Patlama", "Tüccarın Defteri", "Kindî'nin Anahtarı", "Erken Ezan", "Batık Altınlar", "Sahte Vasiyet", "Cezerî'nin Kapısı", "Üç Harfin Sırrı"];
  let buroV = null; try { buroV = JSON.parse(localStorage.getItem("ada-buro-v1")); } catch (e) {}
  const buroSor = async () => { const v = await A.Kayit.buro().catch(() => null); if (v) { buroV = v; try { localStorage.setItem("ada-buro-v1", JSON.stringify(v)); } catch (e) {} } return v; };
  function siradaki() {   // en son oynanan bitmemiş vaka; yoksa çözülenlerin ardından gelen
    const d = (buroV && buroV.d) || {}, n = Object.keys(d).map(Number).filter((x) => DOSYA[x - 1]), ac = n.filter((x) => d[x].as < 4 && x === Math.max(...n)).sort((a, b) => d[b].t - d[a].t)[0];
    if (ac) return { n: ac, yazi: "devam ediyor" }; const s = Math.max(0, ...n.filter((x) => d[x].as >= 4)) + 1; return DOSYA[s - 1] ? { n: s, yazi: "yeni vaka" } : { n: DOSYA.length, yazi: "bütün vakalar çözüldü" };
  }
  function buroKapisi(e, altYazi) {
    const b = el("button", "buro"), r = el("i"), y = el("span"); b.appendChild(r); b.appendChild(y); e.appendChild(b);
    const ciz = () => { const s = siradaki(); r.style.backgroundImage = `url(/kayip-usturlap-7hq2/img/s${s.n === 1 ? "" : s.n}_kapak.jpg)`; y.innerHTML = "<b>Dedektif Bürosu</b>"; y.appendChild(el("small", "", buroV ? DOSYA[s.n - 1] + " · " + s.yazi : "Vakalar seni bekliyor")); }; ciz();
    if (!A.ONIZLEME) buroSor().then((v) => { if (v && b.isConnected) ciz(); });
    let gidiyor = false;
    A.tikla(b, async () => {
      A.Ses.ac(); if (gidiyor) return; if (A.ONIZLEME) { A.Ses.fx("yumusak"); altYazi.textContent = "Önizlemede büro kapalı: kızının vakasına karışmasın."; return; }
      gidiyor = true; A.Ses.fx("pop"); altYazi.textContent = "Büro açılıyor…"; if (!buroV) await buroSor();
      if (!buroV) { gidiyor = false; altYazi.textContent = "Büronun kapısı açılmadı. İnternete bağlanınca bir daha dene."; return; }
      const s = siradaki(); A.Kayit.yaz("kayitlar/buro-" + A.simdi(), { tur: "buro", dosya: s.n, t0: A.simdi(), tarih: A.bugun() }); await A.bekle(350);
      location.href = "/dedektif-ayse-k8wd/?vaka=" + s.n + "&ada=1";
    });
  }

  // ---- vaka dosyası: günler ve not defteri
  function dosya() {
    if (vakaDurumu() && mutfakta()) return mutfak();
    kapat(); const e = A.ekran("", "bg_degirmen"), v = vakaDurumu(); ustBar(e, sefer); if (!v) return harita(); const g = el("div", "govde vakali dosyali"); e.appendChild(g); g.appendChild(el("div", "yonerge", VK.ad));
    const t = el("div", "celiski"), sol = el("div", "kol"), sag = el("div", "kol defter"); sol.appendChild(el("div", "kolad", "Günler")); sag.appendChild(el("div", "kolad", "Not defteri")); const not = el("div", "altyazi", v.durum === "yarin" ? "Vakanın devamı yarın." : v.durum === "bitti" ? "Vaka çözüldü!" : "Seni bekliyorlar, dedektif.");
    VK.gunler.forEach((b, i) => {
      const d = bitti(b) ? "bitti" : i === v.i ? v.durum : "kilit", ac = d === "acik" || A.ONIZLEME, gor = d === "bitti" || ac, s = el("button", "gunsatir " + d); s.appendChild(el("i", "", d === "bitti" ? "✓" : ac ? "▶" : "🔒")); s.appendChild(el("b", "", (i + 1) + ". gün" + (gor ? ": " + b.ad : ""))); if (d === "acik" && !A.ONIZLEME) s.classList.add("parlak");
      A.tikla(s, () => { A.Ses.ac(); if (ac && !(A.ONIZLEME && d === "bitti")) { A.Ses.fx("pop"); return bolgeOyna(b); } if (A.ONIZLEME) { D().gun[b.no] = { ist: [], tarih: "" }; A.Ses.fx("pop"); return bolgeOyna(b); } A.Ses.fx("yumusak"); not.textContent = d === "bitti" ? "Bu günü tamamladın." : i === v.i ? "Vakanın devamı yarın." : "Sırası gelince açılacak."; }); sol.appendChild(s);
    });
    const var_ = Object.values(A.IPUCU).filter((x) => bitti(VK.gunler[x.gun - 1]) || (x.gun === 2 && x !== A.IPUCU.ayak && gunD(102).ist[0]) || (x === A.IPUCU.ayak && gunD(102).ist[1])); const kutu = el("div", "defteric"); if (!var_.length) kutu.appendChild(el("p", "", "Henüz boş. İlk ipucu değirmende."));
    var_.forEach((x) => { const q = el("div", "not"); q.appendChild(el("b", "", x.ad)); q.appendChild(el("p", "", x.yazi)); kutu.appendChild(q); }); if (gunD(103).ist[0]) Object.keys(A.IFADE).forEach((k) => { const q = el("div", "not"); q.appendChild(el("b", "", A.KISI[k].ad)); q.appendChild(el("p", "", "“" + A.IFADE[k] + "”")); kutu.appendChild(q); });
    sag.appendChild(kutu); t.appendChild(sol); t.appendChild(sag); g.appendChild(t); g.appendChild(not);
    if (v.durum === "bitti" && !A.ONIZLEME) { const b = el("button", "dugme kucuk", "Yeni tuzak kur"); A.tikla(b, async () => { A.Ses.fx("pop"); await oyna(VK.gunler[5], 0, false); dosya(); }); g.appendChild(b); }
    if (D().tuzak && !A.ONIZLEME) A.Kayit.al("durum/tuzakcevap").then((c) => { if (!not.isConnected) return; not.textContent = c && c.tuzak === D().tuzak ? `Baban vakanı çözdü! Çuvalları ${(c.sayi || []).length}. denemede, suçluyu ${(c.kim || []).length}. denemede buldu.` : "Tuzağın kurulu. Baban henüz çözemedi!"; });
  }
  // ---- Günün Seferi: Nora, vaka, kara görevi; sırayı kız seçer
  function sefer() {
    kapat(); const e = A.ekran("", vakaDurumu() && mutfakta() ? "bg_bostan" : "bg_iskele"), v = vakaDurumu(), n = noraDurumu(), k = karaDurumu(); ustBar(e, harita); if (!v) return harita(); const g = el("div", "govde vakali seferli"); e.appendChild(g);
    const IS = [["p_nora", "Nora", n, NR.gunler, "İngilizce", () => bolgeOyna(NR.gunler[n.i])], mutfakta() ? ["a_sapka", "Ada Mutfağı", v, VK.gunler, "Şef", () => mutfak()] : ["bg_degirmen", "Değirmen", v, VK.gunler, "Vaka", () => dosya()], mutfakta() ? ["f_3", "Bostan", k, A.KARA, "Evde", () => bostan()] : ["e_cizme", "Kara Görevi", k, A.KARA, "Ekransız", () => kara(k.i)]], tamam = IS.filter((x) => x[2].durum !== "acik").length;
    g.appendChild(el("div", "yonerge", "Günün Seferi")); const sira = el("div", "seferler");
    IS.forEach(([r, ad, d, L, tur, git]) => { const ac = d.durum === "acik", b = el("button", "seferkart " + d.durum), i = el("i"); i.style.backgroundImage = `url(${A.Gorsel.yol(r)})`; if (/^(e_cizme|a_sapka|f_3)$/.test(r)) i.classList.add("sigdir"); b.appendChild(i); b.appendChild(el("em", "", tur)); const a = el("b"); a.textContent = ad; b.appendChild(a); const y = el("small"); y.textContent = ac ? L[d.i].ad : d.durum === "bitti" ? "Hepsi tamam!" : "Bugünlük tamam"; b.appendChild(y); b.appendChild(el("u", "", ac ? "" : "✓")); A.tikla(b, () => { A.Ses.ac(); if (ac || ad === "Değirmen" || ad === "Ada Mutfağı" || ad === "Bostan") { A.Ses.fx("pop"); git(); } else { A.Ses.fx("yumusak"); not.textContent = d.durum === "bitti" ? "Bunun hepsini bitirdin!" : "Devamı yarın."; } }); sira.appendChild(b); }); g.appendChild(sira);
    const not = el("div", "altyazi", tamam === 3 ? "Bugünün seferi tamam! Oyun alanı senin." : tamam ? `${tamam} tamam, ${3 - tamam} kaldı. Sırayı sen seç.` : "Hangisinden başlamak istersin?"); g.appendChild(not);
    if (A.ONIZLEME) { const s = el("div", "satirdugme"); NR.gunler.forEach((b, x) => { const q = el("button", "dugme acik kucuk cip", "Nora " + (x + 1)); A.tikla(q, () => { D().gun[b.no] = { ist: [], tarih: "" }; bolgeOyna(b); }); s.appendChild(q); }); { const q = el("button", "dugme kucuk cip", mutfakta() ? "‹ Değirmen haftası" : "Ada Mutfağı haftası ›"); A.tikla(q, () => { onizHafta = mutfakta() ? 1 : 2; A.Ses.fx("pop"); sefer(); }); s.insertBefore(q, s.firstChild); } g.appendChild(s); }
    if (tamam === 3 && !A.ONIZLEME && [...VK.gunler, ...NR.gunler].some((b) => gunD(b.no).tarih === A.bugun())) { const S = D().sefer || (D().sefer = {}); if (!S[A.bugun()]) { S[A.bugun()] = 1; D().kristal = (D().kristal || 0) + 3; A.Durum.sakla(); A.Ses.fx("zafer"); not.textContent = "Üçü de tamam: +3 kristal! Oyun alanı senin."; } }
  }
  // ---- Ada Mutfağı: günler, tarif defteri, lokanta
  function mutfak() {
    kapat(); const e = A.ekran("", "bg_mutfak"), v = vakaDurumu(); ustBar(e, sefer); if (!v) return harita(); const g = el("div", "govde vakali dosyali"); e.appendChild(g); g.appendChild(el("div", "yonerge", VK.ad));
    const t = el("div", "celiski"), sol = el("div", "kol"), sag = el("div", "kol defter"); sol.appendChild(el("div", "kolad", "Günler")); sag.appendChild(el("div", "kolad", "Tarif defteri")); const not = el("div", "altyazi", v.durum === "yarin" ? "Mutfak yarın yine açık, şef." : v.durum === "bitti" ? "Bu mutfağın iki şefi var artık." : "Önlüğün askıda, seni bekliyor.");
    VK.gunler.forEach((b, i) => {
      const d = bitti(b) ? "bitti" : i === v.i ? v.durum : "kilit", ac = d === "acik" || A.ONIZLEME, gor = d === "bitti" || ac, s = el("button", "gunsatir " + d); s.appendChild(el("i", "", d === "bitti" ? "✓" : ac ? "▶" : "🔒")); s.appendChild(el("b", "", (i + 1) + ". gün" + (gor ? ": " + b.ad : ""))); if (d === "acik" && !A.ONIZLEME) s.classList.add("parlak");
      A.tikla(s, () => { A.Ses.ac(); if (ac) { if (A.ONIZLEME && d === "bitti") D().gun[b.no] = { ist: [], tarih: "" }; A.Ses.fx("pop"); return bolgeOyna(b); } A.Ses.fx("yumusak"); not.textContent = d === "bitti" ? "Bu günü tamamladın." : i === v.i ? "Mutfağın devamı yarın." : "Sırası gelince açılacak."; }); sol.appendChild(s);
    });
    const kutu = el("div", "defteric"), biten = VK.gunler.filter(bitti); if (!biten.length) kutu.appendChild(el("p", "", "Henüz boş. Her gün bir sır yazılacak.")); biten.forEach((b) => { const q = el("div", "not"); q.appendChild(el("b", "", b.defter[0])); q.appendChild(el("p", "", b.defter[1])); kutu.appendChild(q); });
    if (D().yemegim) { const q = el("div", "not"), b = el("b"); b.textContent = D().yemegim.ad; q.appendChild(b); const p = el("p"); p.textContent = D().yemegim.m.map((x) => A.MALZEME[x[0]][0]).join(", ") + ". " + D().yemegim.yontem + "."; q.appendChild(p); kutu.appendChild(q); }
    sag.appendChild(kutu); t.appendChild(sol); t.appendChild(sag); g.appendChild(t); g.appendChild(not);
    if (bitti(VK.gunler[0])) { const b = el("button", "dugme kucuk", "Lokantayı aç" + (D().servis ? " · en iyi " + D().servis + " ★" : "")); A.tikla(b, () => { const ac = A.ONIZLEME || bugunBitti(); if (!ac) { A.Ses.fx("yumusak"); not.textContent = "Lokanta, bugünün işleri bitince açılır."; return; } A.Ses.fx("pop"); lokanta(); }); g.appendChild(b); }
  }
  async function lokanta() {   // serbest servis: açtığı günlere göre büyür, istediği kadar oynar
    const n = A.MUTFAK.gunler.filter(bitti).length, hep = ["omlet", "patates", "menemen", "salata", "corba", "pilav", "balik", "krep", "karniyarik", "kek"], e = A.ekran("", "bg_ocakbasi"), t0 = A.simdi(); let cikti = false; const ctx = { iptal: false, kapat: (f) => kapatList.push(f), ara() {} }; ustBar(e, () => { cikti = true; ctx.iptal = true; kapat(); mutfak(); });
    const r = await A.oyunlar.ocak(e, { no: 9, yemek: hep.slice(0, n < 2 ? 3 : n < 4 ? 5 : n < 5 ? 8 : 10), tava: n < 4 ? 2 : 3, tahta: n < 2 ? 0 : 1, misafir: 16, ayni: 1, sabir: 34, cift: n > 2 ? 1 : 0 }, ctx); if (cikti) return; kapat(); A.Kayit.yaz("kayitlar/lokanta-" + t0, { tur: "lokanta", t0, tarih: A.bugun(), ozet: r.ozet }); mutfak();
  }
  // ---- Bostan: evdeki fasulyenin ölçüsü + günün ev görevi
  function bostan() {
    kapat(); const e = A.ekran("", "bg_bostan"), k = karaDurumu(), B = D().bostan || (D().bostan = {}), bg = A.bugun(); ustBar(e, sefer); const g = el("div", "govde vakali bostanli"); e.appendChild(g); g.appendChild(el("div", "yonerge", "Bostan")); const cz = el("div", "bostankutu"); g.appendChild(cz); A.bostanCiz(cz, B);
    const alt = el("div", "altyazi", B[bg] ? "Bugünün ölçüsü deftere yazıldı." : "Evdeki fasulyeni ölç. Buradaki de o kadar büyüsün!"); g.appendChild(alt);
    if (!B[bg]) { const s = el("div", "satirdugme olcugir"), gir = [["Penceredeki", 0], ["Dolaptaki", 1]].map(([ad]) => { const l = el("label"), i = el("input", "sorugir"); i.inputMode = "decimal"; i.maxLength = 5; i.placeholder = "cm"; l.appendChild(el("span", "", ad)); l.appendChild(i); s.appendChild(l); return i; }), b = el("button", "dugme kucuk", "Büyüt!"); A.tikla(b, () => { const c = gir.map((i) => parseFloat(String(i.value).replace(",", "."))); if (c.some((x) => !(x >= 0 && x < 300))) { A.Ses.fx("yumusak"); alt.textContent = "İkisine de bir sayı yaz. Filiz yoksa 0 yaz."; return; } gir.forEach((i) => i.blur()); B[bg] = c; A.Durum.sakla(); A.Kayit.yaz("kayitlar/bostan-" + A.simdi(), { tur: "bostan", pencere: c[0], dolap: c[1], t0: A.simdi(), tarih: bg }); A.Ses.fx("zafer"); bostan(); }); s.appendChild(b); g.appendChild(s); }
    const s2 = el("div", "satirdugme"); if (k.durum === "acik") { const b = el("button", "dugme", "Günün işi: " + A.KARA[k.i].ad); A.tikla(b, () => { A.Ses.fx("pop"); kara(k.i); }); s2.appendChild(b); } else s2.appendChild(el("div", "altyazi", k.durum === "bitti" ? "Ev görevlerinin hepsi tamam!" : "Bugünün işi tamam. Yarın yenisi var.")); g.appendChild(s2);
  }
  function kara(i) {
    const e = A.ekran("", mutfakta() ? "bg_bostan" : "bg_iskele"); ustBar(e, mutfakta() ? bostan : sefer); const K = A.KARA[i], g = el("div", "govde vakali"); e.appendChild(g); g.appendChild(el("div", "yonerge", K.ad)); const m = el("div", "metin"), ic = el("div", "ic"), p = el("p"); p.textContent = K.yazi; ic.appendChild(p); m.appendChild(ic); g.appendChild(m); const alt = el("div", "altyazi", "Tableti bırak, yap, sonra gel yaz. Acele yok."); g.appendChild(alt);
    const l = el("div", "karasor"); l.textContent = K.sor; g.appendChild(l); const gir = K.tip === "sayi" ? el("input", "sorugir buyuk") : el("textarea", "kisayanit"); if (K.tip === "sayi") { gir.inputMode = "numeric"; gir.maxLength = 5; gir.placeholder = "Sayı yaz"; } else { gir.rows = 2; gir.maxLength = 600; gir.placeholder = "Kısaca yaz…"; } g.appendChild(gir); const s = el("div", "satirdugme"), b0 = el("button", "dugme acik kucuk", "Sonra"), b1 = el("button", "dugme", "Yaptım!"); A.tikla(b0, () => { A.Ses.fx("pop"); sefer(); });
    A.tikla(b1, () => { const c = gir.value.trim(); if (!c) { A.Ses.fx("yumusak"); alt.textContent = "Ne bulduğunu yazmadan olmaz, dedektif."; return; } gir.blur(); karaD()[i] = { t: A.bugun(), c: c.slice(0, 600) }; D().kristal = (D().kristal || 0) + 1; A.Durum.sakla(); A.Kayit.yaz("kayitlar/kara-" + A.simdi(), { tur: "kara", no: i + 1, ad: K.ad, cevap: c.slice(0, 600), t0: A.simdi(), tarih: A.bugun() }); A.Ses.fx("zafer"); sefer(); }); s.appendChild(b0); s.appendChild(b1); g.appendChild(s);
  }
  function vakaKapisi(e, altYazi) {
    const v = vakaDurumu(); if (!v) return; const n = noraDurumu(), k = karaDurumu(), kalan = [v, n, k].filter((x) => x.durum === "acik").length, b = el("button", "buro degirmen" + (kalan && v.zorunlu ? " parlak" : "")), r = el("i"), y = el("span"); r.style.backgroundImage = `url(${A.Gorsel.yol("p_nora")})`; y.appendChild(el("b", "", "Günün Seferi")); y.appendChild(el("small", "", !kalan ? "Bugün tamam ✓" : v.i === 0 && n.i === 0 ? (mutfakta() ? "Yeni: Ada Mutfağı açıldı!" : "Yeni: mektup ve misafir!") : kalan + " iş seni bekliyor")); b.appendChild(r); b.appendChild(y); A.tikla(b, () => { A.Ses.ac(); A.Ses.fx("pop"); sefer(); }); e.appendChild(b);
    if (kalan && v.zorunlu && !bugunBitti()) { const d = karaD(), son = Object.keys(d).map(Number).sort((a, c) => c - a)[0]; altYazi.textContent = son === 1 && !mutfakta() && d[1].t < A.bugun() ? "Merhaba " + AD + "! Ayağın " + d[1].c + " santimmiş, dedektif." : "Merhaba " + AD + "! Bugünün seferi hazır."; }
  }

  // ---- harita
  function harita() {
    kapat();
    const acikAda = (i) => A.ONIZLEME || i === 0 || (bitti(A.BOLGELER[A.ADALAR[i].bas - 1]) && bolgeDurumu(A.BOLGELER[A.ADALAR[i].bas]) !== "yarin");
    if (adaNo < 0) { adaNo = 0; A.ADALAR.forEach((_, i) => { if (acikAda(i) && !A.ONIZLEME) adaNo = i; }); }
    const ada = A.ADALAR[adaNo];
    const e = A.ekran("denizli");
    const h = el("div", "harita"); h.style.setProperty("--harita", `url(${A.Gorsel.yol(ada.harita)})`); e.appendChild(h);
    e.appendChild(el("div", "baslikad", ada.ad));
    [[adaNo - 1, "‹ ", "", 84], [adaNo + 1, "", " ›", adaNo ? 146 : 84]].forEach(([i, on, son, yer]) => { if (!A.ADALAR[i] || !acikAda(i)) return; const g = el("button", "dugme acik kucuk adagec" + (on ? " once" : ""), on + A.ADALAR[i].ad + son); g.style.top = `calc(${yer}px + var(--us,env(safe-area-inset-top,0px)))`; A.tikla(g, () => { A.Ses.ac(); A.Ses.fx("pop"); adaNo = i; harita(); }); e.appendChild(g); });
    if (ada.ses && !D()[ada.ses] && !A.ONIZLEME) { D()[ada.ses] = 1; A.Durum.sakla(); setTimeout(() => A.Ses.cal(ada.ses), 500); }
    const altYazi = el("div", "baslikalt", A.ONIZLEME ? "Önizleme: kayıt tutulmuyor" : "Merhaba " + AD + (A.BOLGELER.slice(ada.bas, ada.son).some((b) => bolgeDurumu(b) === "acik") ? "! Parlayan bölgeye dokun." : bugunBitti() ? (A.BOLGELER.some((b) => bolgeDurumu(b) === "acik") ? "! Öbür adada yeni bir bölge açıldı." : "! Bugünlük bölgeler tamam. Koşu alanı senin!") : "! Bugünün seferi hazır.")); e.appendChild(altYazi);
    ustBar(e, () => {}).firstChild.style.visibility = "hidden"; buroKapisi(e, altYazi); vakaKapisi(e, altYazi);
    A.BOLGELER.slice(ada.bas, ada.son).forEach((b) => {
      const d = bolgeDurumu(b), n = el("div", "bolge " + d); n.style.left = b.x + "%"; n.style.top = b.y + "%";
      n.appendChild(el("div", "ad", b.ad));
      n.appendChild(el("div", "top", d === "kilit" || d === "yarin" || d === "bekler" ? "🔒" : d === "bitti" ? "✓" : String(b.no)));
      A.tikla(n, () => {
        A.Ses.ac();
        if (d === "acik") { A.Ses.fx("pop"); bolgeOyna(b); }
        else if (d === "bitti" && A.ONIZLEME) { D().gun[b.no] = { ist: [], tarih: "" }; bolgeOyna(b); }
        else { A.Ses.fx("yumusak"); altYazi.textContent = d === "bekler" ? "Bu bölge seni bekliyor. Önce Günün Seferi!" : d === "yarin" ? "Bu bölge yarın açılacak." : d === "bitti" ? "Bu bölgeyi keşfettin!" : "Önce parlayan bölgeyi bitir."; }
      });
      h.appendChild(n);
    });
    if (D().kayik && D().kayik.ad) {   // ada hatırlıyor: kızın boyadığı kayık
      const k = el("div", "kayigim"), yer = [[23, 84], [50, 93], [50, 93]][adaNo] || [50, 93]; k.style.left = yer[0] + "%"; k.style.top = yer[1] + "%"; const ciz = () => { k.innerHTML = ""; k.appendChild(A.kayikResmi(D().kayik.renk)); const ad = el("b"); ad.textContent = D().kayik.ad; k.appendChild(ad); }; A.Gorsel.al("kayik"); ciz(); setTimeout(() => { if (k.isConnected) ciz(); }, 700); A.tikla(k, () => { A.Ses.fx("pop"); altYazi.textContent = D().kayik.ad + " iskelede. Yunus her sabah suyunu boşaltıyormuş."; }); h.appendChild(k);
    }
    const alt = el("div", "altbar"), acik = A.ONIZLEME || bugunBitti();
    const k = el("button", "dugme" + (acik ? "" : " kilitli"), "Serbest Koşu"), du = el("button", "dugme deniz" + (acik ? "" : " kilitli"), "Arkadaşla"), dl = el("button", "dugme acik", "Dolap");
    A.tikla(dl, () => { A.Ses.ac(); A.Ses.fx("pop"); dolap(); });
    const ipucu = () => { A.Ses.fx("yumusak"); altYazi.textContent = "Bugünün bölgesini bitir, oyun alanı açılsın!"; };
    A.tikla(k, () => { A.Ses.ac(); if (acik) serbest(); else ipucu(); }); A.tikla(du, () => { A.Ses.ac(); if (acik) ikiKisilik(); else ipucu(); });
    alt.appendChild(k); alt.appendChild(du); alt.appendChild(dl); e.appendChild(alt);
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

  if (location.hash === "#baba") { A.babaEkrani(); return; }   // babanın ekranı: kızın kurduğu vakayı çözer
  A.Gorsel.onYukle();
  // buluttaki ilerleme gelince harita açıksa yenilenir
  A.Durum.buluttanAl().then(() => { if (document.querySelector(".harita")) { adaNo = -1; harita(); } });
  acilis();
})();
