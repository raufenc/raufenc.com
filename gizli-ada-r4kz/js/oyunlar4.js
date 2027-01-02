// Gizli Ada — Değirmen vakasının oyunları
(() => {
  const A = window.Ada, el = A.el, bekle = A.bekle, { govde, asili, noktalar } = A.ic;
  const resim = (ad, cls) => { const i = el("img", cls || ""); i.src = A.Gorsel.yol(ad); i.alt = ""; return i; };
  const yazi = (sinif, metin, tag) => { const d = el(tag || "div", sinif); d.textContent = metin; return d; };
  const dugme = (metin, sinif, f) => { const b = el("button", "dugme " + (sinif || ""), metin); A.tikla(b, f); return b; };
  const parlat = (n) => { const r = n.getBoundingClientRect(); A.parla(r.left + r.width / 2, r.top + r.height / 3); };
  const K = (k) => A.KISI[k];
  const sallan = (n) => { n.classList.remove("salla"); void n.offsetWidth; n.classList.add("salla"); };
  const buyuk = (s) => String(s || "").toLocaleUpperCase("tr").replace(/[^A-ZÇĞİÖŞÜI]/g, "").replace(/İ/g, "I");

  // konuşan kişi + balon
  function balon(kim, metin) { const d = el("div", "konus"), p = el("div", "portre" + (kim === "kaptan" ? " kus" : "")); p.appendChild(resim(K(kim).img)); d.appendChild(p); const b = el("div", "balon"); b.appendChild(yazi("", K(kim).ad, "b")); b.appendChild(yazi("", metin, "p")); d.appendChild(b); return d; }
  // satırlar sırayla: [kişi, metin, [[seçenek, cevap]…]?]
  async function konustur(g, satir, olaylar) {
    for (const [kim, metin, sec] of satir) {
      g.innerHTML = ""; g.appendChild(balon(kim, metin)); A.Ses.fx("pop"); const s = el("div", "satirdugme"); g.appendChild(s); const t0 = A.simdi();
      const c = await new Promise((ok) => { if (sec) sec.forEach((x) => s.appendChild(dugme(x[0], "deniz kucuk", () => ok(x)))); else s.appendChild(dugme("Devam", "kucuk", () => ok(null))); });
      if (olaylar) olaylar.push({ kim, ms: A.simdi() - t0, sec: c ? c[0] : "" });
      if (c && c[1]) { g.innerHTML = ""; g.appendChild(balon(kim, c[1])); A.Ses.fx("pop"); const s2 = el("div", "satirdugme"); g.appendChild(s2); await new Promise((ok) => s2.appendChild(dugme("Devam", "kucuk", ok))); }
    }
  }
  A.oyunlar.konusma = async (kap, prm) => { const g = govde(kap), olaylar = []; g.classList.add("vakali"); await konustur(g, prm.satir, olaylar); return { ozet: { satir: olaylar.length }, olaylar }; };

  // sayı tuşları; doğru cevap gelene kadar sorar. ipucu(n): n. yanlıştan sonra gösterilecek yazı
  function sayiSor(g, soru, dogru, ipucu, ust) {
    return new Promise((ok) => {
      g.innerHTML = ""; if (ust) g.appendChild(ust); g.appendChild(yazi("yonerge", soru)); const kutu = el("div", "girilen kisa", "&nbsp;"), not = yazi("altyazi", ""), t = el("div", "tuslar sayitus"); let v = "", kilit = false; const deneme = [], t0 = A.simdi(); not.style.visibility = "hidden";
      const yaz = () => { kutu.textContent = v || "\u00a0"; };
      [1, 2, 3, 4, 5, 6, 7, 8, 9, "⌫", 0, "✓"].forEach((n) => { const b = el("button", "tus" + (typeof n === "string" ? " ozel" : ""), String(n)); A.tikla(b, async () => {
        if (kilit) return; if (n === "⌫") { v = v.slice(0, -1); A.Ses.fx("tik"); return yaz(); } if (n !== "✓") { if (v.length < 3) v += n; A.Ses.fx("tik"); return yaz(); } if (!v) return;
        deneme.push(+v); if (+v === dogru) { kilit = true; A.Ses.fx("ding"); parlat(kutu); await bekle(450); return ok({ deneme, ms: A.simdi() - t0, ilk: deneme.length === 1 ? 1 : 0 }); }
        A.Ses.fx("yumusak"); sallan(kutu); v = ""; yaz(); not.textContent = ipucu(deneme.length); not.style.visibility = "";
      }); t.appendChild(b); });
      g.appendChild(kutu); g.appendChild(not); g.appendChild(t);
    });
  }

  Object.assign(A.ic, { balon, konustur, sayiSor });

  // ---------- Çuvallar: 24 çuvalın 1/3'ü, 1/4'ü arabalara ----------
  A.oyunlar.cuval = async (kap, prm, ctx) => {
    const g = govde(kap); g.classList.add("vakali"); const olaylar = [], N = prm.toplam, gitti = Array(N).fill(false);
    for (const [kim, pay, payda] of prm.araba) {
      const hedef = N * pay / payda; if (ctx.iptal) return asili(); g.innerHTML = ""; const t0 = A.simdi(), deneme = [];
      const y = el("div", "yonerge", `Sabahki ${N} çuvalın <b class="hedefsayi">${pay}/${payda}</b>’${{ 2: "si", 3: "ü", 4: "ü", 5: "i", 6: "sı" }[payda]} ${K(kim).ad}’${kim === "hatice" ? "ye" : "a"} gitti. Arabasına yükle!`); g.appendChild(y);
      const yer = el("div", "cuvallar"), not = yazi("altyazi", "Çuvallara dokun."), araba = el("div", "araba"), p = el("div", "portre ufak"); p.appendChild(resim(K(kim).img)); const say = yazi("", "0 çuval", "b"); araba.appendChild(p); araba.appendChild(say); const sec = new Set(), kutu = [];
      for (let i = 0; i < N; i++) { const c = el("div", "cuval" + (gitti[i] ? " bos" : "")); c.appendChild(resim("cuval")); A.tikla(c, () => { if (gitti[i]) { not.textContent = "O çuval çoktan yola çıktı. Ötekilerden seç."; return; } if (sec.has(i)) sec.delete(i); else sec.add(i); c.classList.toggle("secili", sec.has(i)); A.Ses.fx("tik"); say.textContent = sec.size + " çuval"; }); kutu.push(c); yer.appendChild(c); }
      g.appendChild(yer); const alt = el("div", "satirdugme"); alt.appendChild(araba); g.appendChild(alt); g.appendChild(not);
      await new Promise((ok) => alt.appendChild(dugme("Arabayı yolla", "", async () => {
        if (!sec.size) return; deneme.push(sec.size);
        if (sec.size === hedef) { A.Ses.fx("zafer"); sec.forEach((i) => { gitti[i] = true; kutu[i].classList.add("gidiyor"); }); await bekle(900); return ok(); }
        A.Ses.fx("yumusak"); sallan(araba);
        if (deneme.length === 1) { not.textContent = `${N} çuvalı ${payda} eş gruba ayırırsan bir grupta kaç çuval olur?`; }
        else { kutu.forEach((c, i) => { c.dataset.grup = Math.floor(i / (N / payda)) % 2; }); yer.classList.add("gruplu"); not.textContent = `İşte ${payda} eş grup. Bir grup kadar yükle.` + (gitti.some(Boolean) ? " Hangi çuvallar olduğu önemli değil, sayısı önemli." : ""); }
      })));
      olaylar.push({ adim: pay + "/" + payda, hedef, deneme, ilk: deneme.length === 1 ? 1 : 0, ms: A.simdi() - t0 });
    }
    const giden = prm.araba.map(([, a, b]) => N * a / b), kalan = N - giden.reduce((x, y) => x + y, 0), kayip = kalan - prm.var_;
    let r = await sayiSor(g, `${N} çuvaldan ${giden[0]} fırına, ${giden[1]} limana gitti. Depoda kaç çuval kalmalıydı?`, kalan, (n) => n < 2 ? `Giden çuvallar: ${giden[0]} + ${giden[1]}` : `${N} − ${N - kalan} = ?`); olaylar.push(Object.assign({ adim: "kalan" }, r));
    r = await sayiSor(g, `Ama bu sabah depoda yalnız ${prm.var_} çuval var. Kaç çuval kayıp?`, kayip, () => `${kalan} olmalıydı, ${prm.var_} var.`); olaylar.push(Object.assign({ adim: "kayip" }, r));
    await konustur(g, [["rustem", `Eyvah! ${kayip} çuval un… Ben de boşuna huzursuz olmamışım.`], ["rustem", "Kapı kilitliydi, pencere de sağlam. Nereye gider koca çuvallar?"]]);
    return { ozet: { ilk: olaylar.filter((o) => o.ilk).length, adim: olaylar.length }, olaylar };
  };

  // ---------- Kaptan yanılıyor mu? ----------
  A.oyunlar.yanilgi = async (kap, prm, ctx) => {
    const g = govde(kap); g.classList.add("vakali"); const olaylar = [];
    for (let i = 0; i < prm.tur.length; i++) {
      const t = prm.tur[i], t0 = A.simdi(); let yargi = [], duz = [];
      for (;;) {   // doğru mu, yanlış mı
        if (ctx.iptal) return asili(); g.innerHTML = ""; g.appendChild(noktalar(prm.tur.length, i)); g.appendChild(balon("kaptan", yargi.length ? t.iddia + " Öyle değil mi?" : t.iddia)); if (yargi.length) g.appendChild(yazi("altyazi", "Bir daha bakalım: " + t.ipucu));
        const s = el("div", "satirdugme"); g.appendChild(s); const c = await new Promise((ok) => { s.appendChild(dugme("Doğru, Kaptan", "deniz", () => ok(1))); s.appendChild(dugme("Yanıldın, Kaptan!", "", () => ok(0))); });
        yargi.push(c); A.Ses.fx("pop"); if (c === t.dogru) break; A.Ses.fx("yumusak");
      }
      if (!t.dogru) {
        const sira = A.karistir(t.duzelt.map((s, k) => [s, k]));
        g.innerHTML = ""; g.appendChild(noktalar(prm.tur.length, i)); g.appendChild(balon("kaptan", "Yanıldım mı? Nerede, göstersene!")); const kutu = el("div", "secenekler"), not = yazi("altyazi", ""); not.style.visibility = "hidden"; g.appendChild(kutu); g.appendChild(not);
        await new Promise((ok) => sira.forEach(([s, k]) => { const b = yazi("secenek", s, "button"); A.tikla(b, async () => { duz.push(k); if (k === 0) { b.classList.add("secili"); A.Ses.fx("ding"); await bekle(450); ok(); } else { A.Ses.fx("yumusak"); sallan(b); b.style.opacity = .45; not.textContent = "Kaptan gagasını kaşıdı: " + t.ipucu; not.style.visibility = ""; } }); kutu.appendChild(b); }));
      }
      await konustur(g, [["kaptan", t.sag]]);
      olaylar.push({ no: i + 1, iddia: t.iddia.slice(0, 60), yargi, duzelt: duz, ilk: yargi.length === 1 && duz.length <= 1 ? 1 : 0, ms: A.simdi() - t0 }); ctx.ara(olaylar);
    }
    return { ozet: { tur: olaylar.length, ilk: olaylar.filter((o) => o.ilk).length }, olaylar };
  };

  // ---------- Karanlık depo: ışıkla ipucu arama ----------
  A.oyunlar.fener = async (kap, prm, ctx) => {
    const g = govde(kap); g.classList.add("vakali", "fenerlik"); const kr = A.ONIZLEME ? 14 : Math.max(6, A.Durum.v.kristal || 0), olaylar = [], t0 = A.simdi();
    const y = yazi("yonerge", `${kr} kristal fenerini yaktı. Parmağınla ışığı gezdir!`), sah = el("div", "depo"), kar = el("div", "karanlik"), alt = yazi("altyazi", "0 / " + prm.nokta.length + " ipucu"); sah.style.backgroundImage = `url(${A.Gorsel.yol(prm.bg)})`; sah.appendChild(kar); g.appendChild(y); g.appendChild(sah); g.appendChild(alt);
    const R = Math.min(19, 11 + kr * .4); let son = A.simdi(), acikKart = false; const isik = (x, y2) => { kar.style.setProperty("--x", x + "%"); kar.style.setProperty("--y", y2 + "%"); kar.style.setProperty("--r", R + "cqw"); };
    isik(50, 45); const bul = new Set();
    await new Promise((ok) => {
      const noktaEl = prm.nokta.map(([id, x, y2]) => { const n = el("div", "iz"); n.style.left = x + "%"; n.style.top = y2 + "%"; sah.appendChild(n); return { id, x, y: y2, n }; });
      const gez = (e) => { if (acikKart) return; const r = sah.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * 100, y2 = (e.clientY - r.top) / r.height * 100; isik(x, y2); noktaEl.forEach((n) => { const u = Math.hypot(n.x - x, (n.y - y2) * r.height / r.width); n.n.classList.toggle("yakin", u < R * .8 && !bul.has(n.id)); }); };
      const kart = async (n) => {
        if (acikKart || bul.has(n.id)) return; acikKart = true; bul.add(n.id); n.n.classList.remove("yakin"); n.n.classList.add("bulundu"); A.Ses.fx("ding"); olaylar.push({ id: n.id, ms: A.simdi() - t0 }); son = A.simdi();
        const k = el("div", "ipkart"); k.appendChild(yazi("", A.IPUCU[n.id].ad, "h3")); k.appendChild(yazi("", A.IPUCU[n.id].yazi, "p")); k.appendChild(dugme("Deftere yaz", "kucuk", async () => { k.remove(); acikKart = false; A.Ses.fx("pop"); alt.textContent = bul.size + " / " + prm.nokta.length + " ipucu"; if (bul.size === prm.nokta.length) { kar.style.opacity = 0; await bekle(1100); ok(); } })); g.appendChild(k);
      };
      sah.addEventListener("pointerdown", (e) => { gez(e); const r = sah.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * 100, y2 = (e.clientY - r.top) / r.height * 100, n = noktaEl.filter((q) => !bul.has(q.id)).map((q) => [Math.hypot(q.x - x, (q.y - y2) * r.height / r.width), q]).sort((a, b) => a[0] - b[0])[0]; if (n && n[0] < 7) kart(n[1]); });
      sah.addEventListener("pointermove", gez);
      const z = setInterval(() => { if (!acikKart && A.simdi() - son > 22000) noktaEl.filter((q) => !bul.has(q.id)).slice(0, 1).forEach((q) => q.n.classList.add("goz")); }, 1500); ctx.kapat(() => clearInterval(z));
    });
    return { ozet: { bulunan: bul.size, sure: Math.round((A.simdi() - t0) / 1000), kristal: kr }, olaylar };
  };

  // ---------- Ayak izini ölç ----------
  A.oyunlar.ayakizi = async (kap, prm) => {
    const g = govde(kap); g.classList.add("vakali"); const olaylar = [], B = prm.bolme; let t0 = A.simdi(), yer = 0; const deneme = [];
    const tahta = el("div", "olcek"), iz = el("div", "basim", `<svg viewBox="0 0 240 90" preserveAspectRatio="none"><path d="M4 45C4 22 18 15 40 16l24 2c5 1 6 4 6 9v36c0 5-1 8-6 9l-24 2C18 75 4 68 4 45zM80 27c0-4 2-6 7-6 28 0 46-13 84-14 40-1 65 15 65 37s-26 39-66 38c-36-1-54-11-83-12-5 0-7-2-7-6z"/><g>${[20, 36, 52, 128, 148, 168, 188, 208].map((x) => `<path d="M${x} 26v38"/>`).join("")}</g></svg>`); iz.style.width = prm.uc / B * 100 + "%"; tahta.appendChild(iz); const cizgi = el("div", "isaret"); cizgi.appendChild(el("i"));
    for (let i = 0; i <= B; i++) { const c = el("b"); c.style.left = i / B * 100 + "%"; tahta.appendChild(c); } tahta.appendChild(cizgi);
    const y = yazi("yonerge", `Ölçü tahtası ${B} eş parça. İşareti izin ucuna sürükle.`), not = yazi("altyazi", "\u00a0"); g.appendChild(y); g.appendChild(tahta); g.appendChild(not);
    const koy = (e) => { const r = tahta.getBoundingClientRect(); yer = Math.max(0, Math.min(B, Math.round((e.clientX - r.left) / r.width * B))); cizgi.style.left = yer / B * 100 + "%"; not.textContent = `${yer} parça`; }; let bas = false; tahta.addEventListener("pointerdown", (e) => { bas = true; koy(e); A.Ses.fx("tik"); }); tahta.addEventListener("pointermove", (e) => { if (bas) koy(e); }); tahta.addEventListener("pointerup", () => { bas = false; });
    await new Promise((ok) => { const s = el("div", "satirdugme"); s.appendChild(dugme("Ucu burası", "", () => { deneme.push(yer); if (yer === prm.uc) { A.Ses.fx("ding"); ok(); } else { A.Ses.fx("yumusak"); not.textContent = yer < prm.uc ? "İz biraz daha ileri gidiyor." : "İz orada bitmiyor, biraz geri."; } })); g.appendChild(s); }); olaylar.push({ adim: "uc", deneme, ms: A.simdi() - t0 });
    // kaçta kaçı
    t0 = A.simdi(); const d2 = []; g.innerHTML = ""; g.appendChild(yazi("yonerge", `İz, ${B} parçanın ${prm.uc}’${{ 2: "si", 3: "ü", 4: "ü", 5: "i", 6: "sı", 7: "si" }[prm.uc]}. En sade hâliyle tahtanın kaçta kaçı?`)); g.appendChild(tahta); const kutu = el("div", "secenekler iki"), n2 = yazi("altyazi", ""); n2.style.visibility = "hidden"; g.appendChild(kutu); g.appendChild(n2);
    await new Promise((ok) => A.karistir([["3/4", 1], ["2/3", 0], ["4/6", 0], ["1/2", 0]]).forEach(([s, d]) => { const b = yazi("secenek orta", s, "button"); A.tikla(b, async () => { d2.push(s); if (d) { b.classList.add("secili"); A.Ses.fx("ding"); await bekle(400); ok(); } else { A.Ses.fx("yumusak"); sallan(b); b.style.opacity = .45; n2.textContent = "Parçaları ikişer ikişer grupla: 8 parça 4 grup olur, 6 parça kaç grup?"; n2.style.visibility = ""; } }); kutu.appendChild(b); })); olaylar.push({ adim: "sade", deneme: d2, ilk: d2.length === 1 ? 1 : 0, ms: A.simdi() - t0 });
    const san = prm.boy * prm.uc / B; const r = await sayiSor(g, `Tahtanın boyu ${prm.boy} santim. İz, bunun 3/4’ü. Kaç santim?`, san, (n) => n < 2 ? `Önce 1/4’ünü bul: ${prm.boy} ÷ 4` : `1/4’ü ${prm.boy / 4} santim. Ondan üç tane al.`); olaylar.push(Object.assign({ adim: "santim" }, r));
    // ayakkabılar
    t0 = A.simdi(); const d3 = [], sec = new Set(), AY = [["hatice", 24], ["dursun", 30], ["yunus", 24], ["rustem", 28]]; g.innerHTML = ""; g.appendChild(yazi("yonerge", `İz ${san} santim. Kimlerin ayakkabısı uyuyor? Hepsini seç.`)); const sira = el("div", "ayaklar"), n3 = yazi("altyazi", "\u00a0");
    AY.forEach(([k, c]) => { const b = el("button", "ayakkutu"); const p = el("div", "portre ufak"); p.appendChild(resim(K(k).img)); b.appendChild(p); b.appendChild(yazi("", K(k).ad, "b")); b.appendChild(yazi("", c + " santim", "span")); A.tikla(b, () => { sec.has(k) ? sec.delete(k) : sec.add(k); b.classList.toggle("secili", sec.has(k)); A.Ses.fx("tik"); }); sira.appendChild(b); }); g.appendChild(sira); g.appendChild(n3);
    await new Promise((ok) => { const s = el("div", "satirdugme"); s.appendChild(dugme("Tamam", "", () => { if (!sec.size) return; d3.push([...sec].join("+")); if (AY.every(([k, c]) => (c === san) === sec.has(k))) { A.Ses.fx("zafer"); ok(); } else { A.Ses.fx("yumusak"); n3.textContent = sec.size === 1 && AY.find((x) => sec.has(x[0]))[1] === san ? "Doğru, ama bir kişi daha var." : "Santimlere bir daha bak."; } })); g.appendChild(s); }); olaylar.push({ adim: "kim", deneme: d3, ms: A.simdi() - t0 });
    await konustur(g, [["kaptan", "İki kişi! Hatice Teyze ya da Yunus. Ama ayakkabı tek başına yetmez, dedektif. Kim neredeydi, onu da bilmeliyiz."]]);
    return { ozet: { ilk: olaylar.filter((o) => o.ilk).length }, olaylar };
  };

  // ---------- Sorgu: kendi cümlesiyle soru sorma ----------
  // internet yoksa kullanılacak cevaplar: [anahtar kelimeler, cevap]; ilk uyan, yoksa sondaki
  const HAZIR = {
    hatice: [[/simit|bekçi|fener|ışık/i, "23.30’da bekçi geldi, sıcak simit verdim. Tam o sırada değirmende bir fener yandı. Kimdi, seçemedim."], [/yunus/i, "İyi çocuktur, çalışkandır. Yanlış bir şey yapınca yüzü kızarır, söyleyemez."], [/çuval|un\b|kaç/i, "Pazar öğlen sekiz çuval aldım kızım, hepsi fırında."], [/ayak|numara|santim/i, "Ayakkabım 24 santim, küçücük!"], [/araba|teker|eşek/i, "Ben unu eşekle taşırım, tekerle işim olmaz."], [/gece|nere|ne yap/i, "Sabaha kadar fırındaydım, hamur yoğurdum."], [/./, "Onu bilmem ki kızım. Ben o gece fırından çıkmadım."]],
    dursun: [[/ses|duy|gıcır/i, "Rüzgârın içinde bir tekerlek gıcırtısı duydum. Dönüp bakmadım."], [/kayıkhane/i, "Kapısı kilitli değildir. Kıştan beri girmedim."], [/çuval|un\b|kaç/i, "İkindi vakti altı çuval aldım. Altısı da yerinde."], [/ayak|numara|santim/i, "30 santim! Denizci ayağı bu."], [/araba|teker/i, "Benim araba iki tekerlidir. O gece kıpırdamadı."], [/gece|nere|ne yap/i, "İskeledeydim. Fırtınaya karşı kayıkları bağladım."], [/./, "Orasını bilmem. Ben denize bakarım."]],
    yunus: [[/ısla|hamur|zemin|yağmur|kapa[kğ]/i, "Ben… kapağı yağmurdan önce kapattım. Belki bir yerden sızmıştır, bilmiyorum ki."], [/kork|üz|söyle/i, "Rüstem Usta bana çok güvenir… Neyse. Yok bir şey."], [/fener|ışık/i, "Fener mi? Ben… ben uyuyordum o saatte."], [/ayak|numara|santim/i, "24 santim. Ama herkes giyiyordur o boyu."], [/araba|teker/i, "El arabasını her gün kullanırım. İzi vardır tabii, her yerde vardır."], [/çuval|un\b|kaç/i, "Kaç çuval vardı, tam… saymadım ben."], [/gece|nere|ne yap|uyu/i, "Erkenden yattım. Gece depoya hiç inmedim."], [/./, "Bilmiyorum. Şimdi işim var da…"]],
  };
  A.icSorgu = HAZIR;
  const CIP = { hatice: ["Gece neredeydin?", "Bir şey gördün mü?"], dursun: ["Gece ne yaptın?", "Bir ses duydun mu?"], yunus: ["Tavan kapağını kapattın mı?", "Gece depoya indin mi?"] };
  A.oyunlar.sorgu = async (kap, prm, ctx) => {
    const g = govde(kap); g.classList.add("vakali", "sorgulu"); const olaylar = [], gec = {}; prm.kim.forEach((k) => { gec[k] = []; }); let hak = prm.hak, kim = prm.kim[0], mesgul = false;
    const ust = el("div", "kisiler"), sohbet = el("div", "sohbet"), cip = el("div", "satirdugme cipler"), satir = el("div", "sorusatir"), gir = el("input", "sorugir"), yolla = el("button", "dugme kucuk", "Sor"), alt = el("div", "satirdugme"), say = yazi("altyazi", ""); gir.maxLength = 200; gir.placeholder = "Sorunu yaz…"; gir.setAttribute("enterkeyhint", "send"); gir.autocomplete = "off";
    const pr = {}; prm.kim.forEach((k) => { const b = el("button", "kisisec"); const p = el("div", "portre ufak"); p.appendChild(resim(K(k).img)); b.appendChild(p); b.appendChild(yazi("", K(k).ad, "b")); A.tikla(b, () => { if (mesgul) return; kim = k; A.Ses.fx("pop"); ciz(); }); pr[k] = b; ust.appendChild(b); });
    const kabar = (s, c) => { const d = yazi("kabar" + (c ? " o" : ""), s); sohbet.appendChild(d); sohbet.scrollTop = 1e6; return d; };
    const ciz = () => { prm.kim.forEach((k) => pr[k].classList.toggle("secili", k === kim)); sohbet.innerHTML = ""; if (!gec[kim].length) kabar({ hatice: "Hoş geldin dedektif kızım! Sor bakalım.", dursun: "Buyur dedektif.", yunus: "Şey… merhaba. Bana da mı soracaksın?" }[kim], 1); gec[kim].forEach((x) => { kabar(x.s); kabar(x.c, 1); }); say.textContent = hak ? `${hak} soru hakkın kaldı` : "Soruların bitti"; cip.innerHTML = ""; if (hak && gec[kim].length < 1) CIP[kim].forEach((s) => cip.appendChild(dugme(s, "acik kucuk cip", () => { gir.value = s; gonder(); }))); satir.style.display = hak ? "" : "none"; bitir.style.display = olaylar.length >= 3 ? "" : "none"; };
    const bitir = dugme("Sorgu bitti", "deniz kucuk", () => { if (!mesgul) tamam(); }); let tamam; const son = new Promise((ok) => { tamam = ok; });
    async function gonder() {
      const s = gir.value.trim(); if (mesgul || !hak || s.length < 2) return; mesgul = true; gir.value = ""; gir.blur(); cip.innerHTML = ""; kabar(s); const b = kabar("…", 1); b.classList.add("bekliyor"); A.Ses.fx("pop"); const t0 = A.simdi(), k = kim; let v = null;
      const c = new AbortController(), z = setTimeout(() => c.abort(), 17000); try { const q = await fetch("/api/sorgu/", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ kisi: k, soru: s, gecmis: gec[k] }), signal: c.signal }); if (q.ok) v = await q.json(); } catch (e) {} clearTimeout(z);
      if (ctx.iptal) return; const cevap = v && typeof v.cevap === "string" && v.cevap ? v.cevap : HAZIR[k].find((x) => x[0].test(s))[1]; hak--; gec[k].push({ s, c: cevap }); olaylar.push({ kime: k, soru: s, cevap, hazir: v && v.cevap ? 0 : 1, hassas: v && v.hassas ? 1 : 0, ms: A.simdi() - t0 }); ctx.ara(olaylar); mesgul = false; A.Ses.fx("tik"); ciz(); if (!hak) { await bekle(600); bitir.style.display = ""; }
    }
    A.tikla(yolla, gonder); gir.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); gonder(); } });
    satir.appendChild(gir); satir.appendChild(yolla); alt.appendChild(say); alt.appendChild(bitir); g.appendChild(ust); g.appendChild(sohbet); g.appendChild(cip); g.appendChild(satir); g.appendChild(alt); ciz(); await son;
    // imzalı ifadeler: sorular nasıl geçerse geçsin vaka çözülebilir kalır
    g.innerHTML = ""; g.classList.remove("sorgulu"); g.appendChild(yazi("yonerge", "İfadeler imzalandı. Deftere geçti.")); const l = el("div", "ifadeler"); prm.kim.forEach((k) => { const d = el("div", "ifade"); const p = el("div", "portre ufak"); p.appendChild(resim(K(k).img)); d.appendChild(p); const q = el("div"); q.appendChild(yazi("", K(k).ad, "b")); q.appendChild(yazi("", "“" + A.IFADE[k] + "”", "p")); d.appendChild(q); l.appendChild(d); }); g.appendChild(l); A.Ses.fx("ding"); await new Promise((ok) => g.appendChild(dugme("Devam", "", ok)));
    const say2 = {}; prm.kim.forEach((k) => { say2[k] = gec[k].length; }); return { ozet: { soru: olaylar.length, kisi: say2, hazir: olaylar.filter((o) => o.hazir).length, kendi: olaylar.filter((o) => !Object.values(CIP).flat().includes(o.soru)).length, hassas: olaylar.some((o) => o.hassas) ? 1 : 0 }, olaylar };
  };

  // ---------- Söz ile iz: çelişki ----------
  A.oyunlar.celiski = async (kap, prm) => {
    const g = govde(kap); g.classList.add("vakali"); const olaylar = [], t0 = A.simdi(); let a = null, b = null; const not = yazi("altyazi", "Bir söz seç, bir ipucu seç."), tab = el("div", "celiski"), sol = el("div", "kol"), sag = el("div", "kol"), A1 = {}, B1 = {}; g.appendChild(yazi("yonerge", "Hangi söz, hangi ipucuyla birlikte doğru olamaz?"));
    sol.appendChild(yazi("kolad", "Sözler")); sag.appendChild(yazi("kolad", "İpuçları"));
    prm.ifade.forEach((k) => { const d = el("button", "karti"); const p = el("div", "portre ufak"); p.appendChild(resim(K(k).img)); d.appendChild(p); const q = el("div"); q.appendChild(yazi("", K(k).ad, "b")); q.appendChild(yazi("", A.IFADE[k], "p")); d.appendChild(q); A.tikla(d, () => { a = k; A.Ses.fx("tik"); Object.entries(A1).forEach(([x, n]) => n.classList.toggle("secili", x === k)); }); A1[k] = d; sol.appendChild(d); });
    prm.ipucu.forEach((k) => { const d = el("button", "karti"); const q = el("div"); q.appendChild(yazi("", A.IPUCU[k].ad, "b")); q.appendChild(yazi("", A.IPUCU[k].yazi, "p")); d.appendChild(q); A.tikla(d, () => { b = k; A.Ses.fx("tik"); Object.entries(B1).forEach(([x, n]) => n.classList.toggle("secili", x === k)); }); B1[k] = d; sag.appendChild(d); });
    tab.appendChild(sol); tab.appendChild(sag); g.appendChild(tab); g.appendChild(not);
    await new Promise((ok) => { const s = el("div", "satirdugme"); s.appendChild(dugme("Bu ikisi uyuşmuyor!", "", async () => {
      if (!a || !b) { not.textContent = "Bir söz ve bir ipucu seç."; return; } olaylar.push({ sec: a + "+" + b, ms: A.simdi() - t0 }); if (prm.dogru.includes(a + "+" + b)) { A.Ses.fx("zafer"); parlat(A1[a]); parlat(B1[b]); await bekle(900); return ok(); }
      A.Ses.fx("yumusak"); const n = olaylar.length; not.textContent = a === "yunus" ? "Söz ilginç. Ama bu ipucu onu tek başına yalanlamıyor. Ötekilere bak." : n < 3 ? "Bu ikisi birlikte doğru olabilir. İpucu doğruysa hangi söz yanlış olur?" : "Kapak yağmurdan önce kapandıysa, altı ıslanır mıydı?";
    })); g.appendChild(s); });
    const ilkmi = b === "islak" ? "Kapak kapalıysa… yer nasıl ıslanmış? Ben… ben bilmiyorum." : "Fener mi yanıyormuş? O saatte mi? Ben… uyuyordum. Galiba.";
    await konustur(g, [["yunus", ilkmi], ["yunus", "Şimdi gitmem lazım. Özür dilerim.", [["Yunus, kızmadım.", "…Sağ ol. Ama Rüstem Usta çok kızacak."], ["Bir şey mi saklıyorsun?", "…"], ["Git, sonra konuşuruz.", "Olur… sonra."]]]], olaylar);
    return { ozet: { deneme: olaylar.filter((o) => o.sec && o.sec.includes("+")).length }, olaylar };
  };

  // ---------- Zarf: ipucu evde ----------
  const zarfKagidi = (satir) => { const m = el("div", "metin zarfkagit"), ic = el("div", "ic"), t = el("table"); satir.forEach(([k, h]) => { const r = el("tr"); r.appendChild(yazi("", k, "td")); [...h].forEach((c) => r.appendChild(yazi("h", c, "td"))); t.appendChild(r); }); ic.appendChild(t); m.appendChild(ic); return m; };
  A.zarfKagidi = zarfKagidi;
  A.oyunlar.zarf = async (kap, prm) => {
    const g = govde(kap); g.classList.add("vakali"); const t0 = A.simdi(), deneme = []; let ekranda = 0;
    await konustur(g, [["kaptan", "Dedektif! Yunus koşarken cebinden bir kâğıt düşmüş. Şifreli! Postaya verdim, sizin eve."], ["kaptan", "Babana sor: “Değirmenden bana zarf geldi mi?” Şifreyi çözünce gel, kelimeyi bana söyle."]]);
    await new Promise((ok) => {
      const ciz = () => { g.innerHTML = ""; g.appendChild(yazi("yonerge", "Şifreden hangi kelime çıktı?")); if (ekranda) { g.appendChild(zarfKagidi(prm.satir)); } const gir = el("input", "sorugir buyuk"); gir.maxLength = 14; gir.autocomplete = "off"; gir.placeholder = "9 harf"; gir.setAttribute("enterkeyhint", "done"); const not = yazi("altyazi", ekranda ? "Her satırda: sonuç kaçsa, o sıradaki harfi al. 12’nin 1/4’ü 3 → üçüncü harf." : "Her satır sana bir harf verir."), s = el("div", "satirdugme");
        const dene = () => { const v = buyuk(gir.value); if (!v) return; deneme.push(v); if (v === prm.cevap) { gir.blur(); A.Ses.fx("zafer"); return ok(); } A.Ses.fx("yumusak"); sallan(gir); let n = 0; for (let i = 0; i < 9; i++) if (v[i] === prm.cevap[i]) n++; not.textContent = v.length === 9 ? n + " harf yerinde. Ötekileri bir daha hesapla." : "Kelime 9 harfli."; }; gir.addEventListener("keydown", (e) => { if (e.key === "Enter") dene(); });
        if (!ekranda) s.appendChild(dugme("Zarf gelmedi", "acik kucuk", () => { ekranda = 1; ciz(); })); s.appendChild(dugme("Söyle", "", dene)); g.appendChild(gir); g.appendChild(not); g.appendChild(s); }; ciz();
    });
    await konustur(g, [["kaptan", "KAYIKHANE! Dursun Kaptan’ın eski kayıkhanesi. Kimse uğramaz oraya…"]]);
    return { ozet: { deneme: deneme.length, ekranda, sure: Math.round((A.simdi() - t0) / 1000) }, olaylar: deneme.map((x) => ({ kelime: x })) };
  };

  // ---------- Mutfak deneyi ----------
  A.oyunlar.deney = async (kap) => {
    const g = govde(kap); g.classList.add("vakali"); const olaylar = [], t0 = A.simdi(); let mutfak = 0;
    await konustur(g, [["hatice", "Dedektif kızım, ıslanan una ne olur, bilir misin? Gel, dene de gör."]]);
    g.innerHTML = ""; g.appendChild(yazi("yonerge", "Mutfakta dene!")); const m = el("div", "metin tarif"), ic = el("div", "ic"), ol = el("ol"); ["Bir kâseye yarım (1/2) bardak un koy.", "Çeyrek (1/4) bardak su ekle.", "Kaşıkla karıştır. Ne oldu, parmağınla dokun."].forEach((x) => ol.appendChild(yazi("", x, "li"))); ic.appendChild(ol); m.appendChild(ic); g.appendChild(m); g.appendChild(yazi("altyazi", "Büyüklerinden izin al. Ellerini yıkamayı unutma."));
    mutfak = await new Promise((ok) => { const s = el("div", "satirdugme"); s.appendChild(dugme("Şimdi yapamam", "acik kucuk", () => ok(0))); s.appendChild(dugme("Yaptım!", "", () => ok(1))); g.appendChild(s); });
    const sor = (soru, sec, ust) => new Promise((ok) => { g.innerHTML = ""; if (ust) g.appendChild(ust); g.appendChild(yazi("yonerge", soru)); const k = el("div", "secenekler"); sec.forEach(([s, c]) => { const b = yazi("secenek", s, "button"); A.tikla(b, async () => { b.classList.add("secili"); A.Ses.fx("pop"); olaylar.push({ soru, cevap: s }); await bekle(320); ok(c); }); k.appendChild(b); }); g.appendChild(k); });
    if (mutfak) { const c = await sor("Un neye benzedi?", [["Yapış yapış hamur oldu", "Tam öyle! Un suyu içine çekip hamur olur."], ["Hâlâ toz gibi, yer yer topak", "Biraz daha karıştırınca o da hamur olur."], ["Cıvık, akıyor", "Su biraz bol gelmiş. Yine de un geri gelmez, değil mi?"]]); await konustur(g, [["hatice", c]]); }
    else await konustur(g, [["hatice", "Olsun, ben anlatayım: un suyu içine çeker, yapış yapış hamur olur. Sonra istersen evde dene."]]);
    let r = null; { const d = []; await new Promise((ok) => { g.innerHTML = ""; g.appendChild(yazi("yonerge", "1/2 bardak una 1/4 bardak su koyduk. 1 tam bardak una ne kadar su gerekir?")); const k = el("div", "secenekler iki"), n = yazi("altyazi", ""); n.style.visibility = "hidden"; A.karistir([["1/2 bardak", 1], ["1/4 bardak", 0], ["1/8 bardak", 0], ["1 bardak", 0]]).forEach(([s, x]) => { const b = yazi("secenek orta", s, "button"); A.tikla(b, async () => { d.push(s); if (x) { b.classList.add("secili"); A.Ses.fx("ding"); await bekle(400); ok(); } else { A.Ses.fx("yumusak"); sallan(b); b.style.opacity = .45; n.textContent = "Un iki katına çıktı. Su da iki kat olmalı: 1/4 + 1/4"; n.style.visibility = ""; } }); k.appendChild(b); }); g.appendChild(k); g.appendChild(n); }); r = d; } olaylar.push({ soru: "oran", deneme: r });
    await konustur(g, [["hatice", "Islanan un bir daha un olmaz. Ama o gün haber verseler hamur yapar, ekmek pişirirdim; ziyan olmazdı."]]);
    g.innerHTML = ""; g.appendChild(yazi("yonerge", "Biri ıslak çuvalları neden saklasın? Sence?")); const ta = el("textarea", "kisayanit"); ta.rows = 3; ta.placeholder = "Aklına geleni yaz…"; g.appendChild(ta); const dusunce = await new Promise((ok) => { const s = el("div", "satirdugme"); s.appendChild(dugme("Geç", "acik kucuk", () => ok(""))); s.appendChild(dugme("Deftere yaz", "", () => { ta.blur(); ok(ta.value.trim().slice(0, 800)); })); g.appendChild(s); }); olaylar.push({ soru: "neden saklasın", yazi: dusunce });
    return { ozet: { mutfak, oranIlk: r.length === 1 ? 1 : 0, dusunce: dusunce ? dusunce.split(/\s+/).length : 0, sure: Math.round((A.simdi() - t0) / 1000) }, olaylar };
  };

  // ---------- Çözüm: geceyi sırala, sonra Yunus'la ne yapalım ----------
  A.oyunlar.cozum = async (kap, prm) => {
    const g = govde(kap); g.classList.add("vakali"); const olaylar = [], t0 = A.simdi();
    await konustur(g, [["dursun", "Kayıkhanenin dibinden çıkardım… Vay! Dört çuval. Hepsi ıslanmış, kenarları hamur bağlamış."], ["dursun", "Sen anlat dedektif. O gece ne oldu?"]]);
    const OLAY = ["Yunus tavan kapağını kapatmayı unuttu", "22.00’de yağmur başladı", "Kapağın altındaki dört çuval ıslandı", "23.30’da Yunus fenerle depoya indi, çuvalları gördü", "Çuvalları tek tekerli arabayla kayıkhaneye sakladı", "“Gece depoya hiç inmedim” dedi"]; let sira = 0, yanlis = 0;
    await new Promise((ok) => { g.innerHTML = ""; g.appendChild(yazi("yonerge", "Oluş sırasına göre dokun.")); const k = el("div", "secenekler sirali"), n = yazi("altyazi", "Önce hangisi oldu?"); A.karistir(OLAY.map((s, i) => [s, i])).forEach(([s, i]) => { const b = el("button", "secenek"); const no = el("span", "no", "?"); b.appendChild(no); b.appendChild(document.createTextNode(s)); A.tikla(b, async () => { if (b.classList.contains("secili")) return; if (i === sira) { no.textContent = ++sira; b.classList.add("secili"); A.Ses.fx("ding"); n.textContent = sira < OLAY.length ? "Sonra?" : "Gece tamam!"; if (sira === OLAY.length) { await bekle(900); ok(); } } else { yanlis++; olaylar.push({ beklenen: sira, secilen: i }); A.Ses.fx("yumusak"); sallan(b); n.textContent = "Ondan önce bir şey daha oldu."; } }); k.appendChild(b); }); g.appendChild(k); g.appendChild(n); });
    await konustur(g, [["yunus", "Doğru… Hepsi doğru. Kapağı unuttum. Çuvalları görünce çok korktum. Sakladım, sonra da söyleyemedim."]]);
    let karar = ""; await new Promise((ok) => { g.innerHTML = ""; g.appendChild(balon("yunus", "Şimdi ne yapacağım?")); const k = el("div", "secenekler"); [["Rüstem Usta’ya kendin söyle, ben kapıda beklerim.", "kendi"], ["Gel, birlikte söyleyelim.", "birlikte"], ["İstersen ben söyleyeyim.", "ben"]].forEach(([s, d]) => { const b = yazi("secenek", s, "button"); A.tikla(b, async () => { karar = d; b.classList.add("secili"); A.Ses.fx("pop"); await bekle(350); ok(); }); k.appendChild(b); }); g.appendChild(k); }); olaylar.push({ karar });
    const SON = { kendi: [["yunus", "Usta… kapağı ben unuttum. Çuvalları da ben sakladım."], ["rustem", "Bunu kendin söyledin ya, Yunus, dört çuvaldan kıymetli."]], birlikte: [["yunus", "Usta, Ayşe’yle geldik. Kapağı ben unuttum. Çuvalları da ben sakladım."], ["rustem", "İyi ki birlikte geldiniz. Söylemesi zor iştir, bilirim."]], ben: [["rustem", "Demek öyle… Yunus, gel oğlum yanıma."], ["yunus", "Usta, ben unuttum. Keşke ilk gün söyleseydim."]] }[karar];
    await konustur(g, SON.concat([["rustem", "Ben de çıraklığımda bir değirmen taşını çatlatmıştım, üç gün sakladım. O üç gün, ustamın kızmasından beterdi."], ["rustem", "Un ıslanır, olur. Yarın kapağa bir ip takarız, unutulmaz. Hadi çorba hazır!"]])); A.Durum.v.degson = karar; A.Durum.sakla();
    return { ozet: { yanlis, karar, sure: Math.round((A.simdi() - t0) / 1000) }, olaylar };
  };

  // ---------- Kayık: renk ve ad; haritada kalır ----------
  A.KAYIKRENK = [["turkuaz", "Turkuaz", ""], ["mercan", "Mercan", "#D9482F"], ["sari", "Güneş", "#D9A012"], ["mor", "Menekşe", "#7A4FC0"], ["pembe", "Gül", "#D2558F"], ["yesil", "Zümrüt", "#2B8F4E"]];
  A.kayikResmi = (r) => { const h = (A.KAYIKRENK.find((x) => x[0] === r) || A.KAYIKRENK[0])[2], k = h && A.boya("kayik", h), i = el("img"); i.alt = ""; i.src = k && k.toDataURL ? k.toDataURL() : A.Gorsel.yol("kayik"); return i; };
  A.oyunlar.kayik = async (kap) => {
    const g = govde(kap); g.classList.add("vakali"); await konustur(g, [["dursun", "Şu köşedeki kayık yıllardır sahipsiz. Vakayı çözdün, artık senin. Boyası da adı da sana kalmış."]]);
    g.innerHTML = ""; let renk = (A.Durum.v.kayik || {}).renk || "turkuaz"; const sah = el("div", "kayiksahne"), ren = el("div", "renkler yatik"), gir = el("input", "sorugir buyuk"); gir.maxLength = 18; gir.placeholder = "Kayığının adı"; gir.autocomplete = "off"; gir.value = (A.Durum.v.kayik || {}).ad || "";
    const ciz = () => { sah.innerHTML = ""; sah.appendChild(A.kayikResmi(renk)); [...ren.children].forEach((b) => b.classList.toggle("secili", b.dataset.r === renk)); };
    A.KAYIKRENK.forEach(([r, ad, h]) => { const b = el("button", "renkyuv"); b.dataset.r = r; b.style.background = h || "#1B8C98"; b.setAttribute("aria-label", ad); A.tikla(b, () => { renk = r; A.Ses.fx("pop"); ciz(); }); ren.appendChild(b); }); g.appendChild(yazi("yonerge", "Kayığını boya, adını koy!")); g.appendChild(sah); g.appendChild(ren); g.appendChild(gir); const n = yazi("altyazi", "Haritada seni bekleyecek."); g.appendChild(n); A.Gorsel.al("kayik"); ciz(); setTimeout(ciz, 400);
    const ad = await new Promise((ok) => g.appendChild(dugme("Denize indir!", "", () => { const v = gir.value.trim(); if (!v) { n.textContent = "Adsız kayık denize inmez! Bir ad koy."; return; } gir.blur(); ok(v.slice(0, 18)); })));
    A.Durum.v.kayik = { renk, ad }; A.Durum.sakla(); A.Ses.fx("zafer"); sah.classList.add("yuzuyor"); await bekle(1500); return { ozet: { renk, ad }, olaylar: [] };
  };

  // ---------- Babaya tuzak: vakayı kız kurar ----------
  const TK = ["hatice", "dursun", "yunus", "kaptan"], UNLU = { 2: "yarısı", 3: "üçte biri", 4: "dörtte biri", 5: "beşte biri", 6: "altıda biri" };
  A.tuzakGecerli = (t) => !!t && [12, 18, 20, 24, 30, 36].includes(t.n) && [t.a, t.b].every((x) => x >= 2 && x <= 6 && t.n % x === 0) && t.n / t.a + t.n / t.b < t.n - 1 && t.k >= 1 && t.k < t.n - t.n / t.a - t.n / t.b && TK.includes(t.kim) && typeof t.ip === "string";
  A.oyunlar.tuzak = async (kap) => {
    const g = govde(kap); g.classList.add("vakali"); const t = { n: 24, a: 0, b: 0, k: 0, kim: "", ip: "" }, olaylar = []; const t0 = A.simdi();
    await konustur(g, [["kaptan", "Rolleri değiştirelim! Vakayı sen kur, baban çözsün. Kolay kurarsan hemen bulur, benden söylemesi."]]);
    const sec = (soru, liste, alt, kontrol) => new Promise((ok) => { g.innerHTML = ""; g.appendChild(yazi("yonerge", soru)); const k = el("div", "secenekler iki tuzakli"), n = yazi("altyazi", alt); liste.forEach(([s, v]) => { const b = yazi("secenek orta", s, "button"); A.tikla(b, async () => { const h = kontrol && kontrol(v); olaylar.push({ soru: soru.slice(0, 24), sec: v, olmadi: h ? 1 : 0 }); if (h) { A.Ses.fx("yumusak"); sallan(b); n.textContent = h; return; } b.classList.add("secili"); A.Ses.fx("ding"); await bekle(300); ok(v); }); k.appendChild(b); }); g.appendChild(k); g.appendChild(n); });
    t.n = await sec("Depoda kaç çuval un olsun?", [12, 18, 20, 24, 30, 36].map((x) => [String(x), x]), "Kolay bölünen bir sayı seç.");
    const payda = [2, 3, 4, 5, 6].map((x) => ["1/" + x, x]);
    t.a = await sec(`${t.n} çuvalın kaçta kaçı fırına gitsin?`, payda, "Çuvallar tam bölünmeli.", (x) => t.n % x ? `${t.n} çuval ${x} eş gruba ayrılmıyor. Çuval kesemeyiz!` : "");
    t.b = await sec(`Fırına ${t.n / t.a} gitti. Kaçta kaçı limana gitsin?`, payda, "Depoda da biraz kalsın.", (x) => t.n % x ? `${t.n} çuval ${x} eş gruba ayrılmıyor.` : t.n / t.a + t.n / x >= t.n - 1 ? "Depoda çuval kalmıyor! Daha küçük bir kesir seç." : "");
    const kal = t.n - t.n / t.a - t.n / t.b; t.k = await sec(`Depoda ${kal} çuval kalmalı. Kaçı kaybolsun?`, Array.from({ length: Math.min(6, kal - 1) }, (_, i) => [String(i + 1), i + 1]), `Baban ${kal} sayısını bilmeyecek, kendi bulacak.`);
    t.kim = await sec("Çuvalları kim götürsün?", TK.map((k) => [K(k).ad, k]), "Şaka yollu! Martı Kaptan bile olabilir.");
    t.ip = await new Promise((ok) => { g.innerHTML = ""; g.appendChild(yazi("yonerge", "Babana tek bir ipucu yaz. Adını söyleme, sezdir!")); g.appendChild(balon(t.kim, { hatice: "Ben eşekle taşırım, 24 santim giyerim.", dursun: "İki tekerli arabam var, 30 santim giyerim.", yunus: "Tek tekerli el arabam var, 24 santim giyerim.", kaptan: "Tüylerim beyaz, balık severim, hesapta şaşırırım." }[t.kim])); const ta = el("textarea", "kisayanit"); ta.rows = 2; ta.maxLength = 200; ta.placeholder = "Depoda şunu buldum…"; g.appendChild(ta); const n = yazi("altyazi", "Ne çok kolay ne çok zor olsun."); g.appendChild(n); g.appendChild(dugme("Tuzağı kur!", "", () => { const v = ta.value.trim(); if (v.length < 6) { n.textContent = "Babana bir şey yazmazsan nasıl bulsun?"; return; } if (buyuk(v).includes(buyuk(K(t.kim).ad.split(" ")[0]))) { n.textContent = "Adını yazmışsın, hemen bulur! Sezdirerek anlat."; return; } ta.blur(); ok(v.slice(0, 200)); })); });
    t.t = A.simdi(); A.Kayit.yaz("durum/tuzak", t); A.Durum.v.tuzak = t.t; A.Durum.sakla(); A.Ses.fx("zafer"); g.innerHTML = ""; g.appendChild(balon("kaptan", "Tuzak hazır! Babana şunu söyle: “Değirmende bir vaka var, sen çözemezsin!”")); await new Promise((ok) => g.appendChild(dugme("Hazır!", "", ok)));
    return { ozet: { n: t.n, a: t.a, b: t.b, k: t.k, kim: t.kim, ipucu: t.ip, sure: Math.round((A.simdi() - t0) / 1000) }, olaylar };
  };
  // Babanın ekranı (#baba): kızın kurduğu vakayı çözer; sonuç kızın dosyasında görünür
  A.babaEkrani = async () => {
    const e = A.ekran("", "bg_degirmen"), g = govde(e); g.style.inset = "0"; g.classList.add("vakali"); g.appendChild(yazi("yonerge", "Vaka aranıyor…")); const t = await A.Kayit.al("durum/tuzak"); g.innerHTML = "";
    if (!A.tuzakGecerli(t)) { g.appendChild(yazi("yonerge", "Kızın henüz bir tuzak kurmamış.")); g.appendChild(yazi("altyazi", "Değirmen vakası bitince burada bir vaka bulacaksın.")); return; }
    const t0 = A.simdi(), d1 = [], d2 = []; const kal = t.n - t.n / t.a - t.n / t.b;
    g.appendChild(yazi("yonerge", "Kızın sana bir vaka kurdu!")); const m = el("div", "metin"), ic = el("div", "ic"); ic.appendChild(yazi("", `Depoda ${t.n} çuval un vardı. ${UNLU[t.a][0].toLocaleUpperCase("tr") + UNLU[t.a].slice(1)} fırına, ${UNLU[t.b]} limana gitti. Sabah depoda ${kal - t.k} çuval kaldı.`, "p")); ic.appendChild(yazi("", "Dedektifin notu: “" + t.ip + "”", "p")); m.appendChild(ic); g.appendChild(m); await new Promise((ok) => g.appendChild(dugme("Çözüyorum", "", ok)));
    const r = await sayiSor(g, "Kaç çuval kayıp?", t.k, (n) => n < 3 ? "Olmadı. Önce gidenleri bul." : `${t.n} − ${t.n / t.a} − ${t.n / t.b} = ${kal} kalmalıydı.`); d1.push(...r.deneme);
    await new Promise((ok) => { g.innerHTML = ""; g.appendChild(yazi("yonerge", "Kim götürdü?")); g.appendChild(yazi("altyazi", "“" + t.ip + "”")); const s = el("div", "ayaklar"); TK.forEach((k) => { const b = el("button", "ayakkutu"); const p = el("div", "portre ufak" + (k === "kaptan" ? " kus" : "")); p.appendChild(resim(K(k).img)); b.appendChild(p); b.appendChild(yazi("", K(k).ad, "b")); A.tikla(b, () => { d2.push(k); if (k === t.kim) { A.Ses.fx("zafer"); ok(); } else { A.Ses.fx("yumusak"); sallan(b); b.style.opacity = .4; } }); s.appendChild(b); }); g.appendChild(s); });
    A.Kayit.yaz("durum/tuzakcevap", { tuzak: t.t, t: A.simdi(), sayi: d1, kim: d2, sure: Math.round((A.simdi() - t0) / 1000) }); g.innerHTML = ""; g.appendChild(yazi("yonerge", "Vaka çözüldü!")); g.appendChild(yazi("altyazi", `Çuval sayısı ${d1.length}. denemede, kişi ${d2.length}. denemede. Kızın bunu dosyasında görecek.`));
  };
})();
