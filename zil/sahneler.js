// Zil Çaldı: bir okul günü. Kavram adı her sahnede EN SON gelir.
const SAHNE = [
{ saat: '08.40', ad: 'Parmak', alt: 'İlk ders', r: '#dc4f36', r2: '#f5b62e', async f() {
  sinifta({ kerem: 'sakin' });
  await soyle('ben', 'Günaydın 5-B! Hemen başlayalım. Yarım pidenin yarısı, kaç pide eder?');
  await soyle('zeynep', 'Ben! Ben! Ben biliyorum!', 'parlak');
  await soyle('ben', 'Parmağını gördüm Zeynep. Önce herkese yedi saniye düşünme payı. Sözü ondan sonra vereceğim.');
  await soyle('zeynep', 'Tamam. Ama unutmayın, ilk ben kaldırdım!', 'parlak');
  await soyle(null, 'Kerem’in dudakları kıpırdadı. Cevabı biliyor. Ama parmağı masanın altında.'); poz('kerem', 'sonuk'); kamera(10);
  let ilk = true, ok = false;
  while (!ok) {
    const n = await oyunla(() => beklemeOyunu(ilk), 'gecti');
    if (n === 'bekledi' || n === 'gecti') { ok = true; poz('kerem', 'parlak'); if (n === 'bekledi') isik('kerem') }
    else { poz('kerem', 'sonuk'); await (n === 'zeynep' ? soyle('zeynep', 'Çeyrek!', 'parlak') : soyle('ben', 'Çeyrek. Neyse, devam edelim.')); await soyle(null, 'Cevap geldi. Düşünmeye yeni başlayanlar kalemini bıraktı. Kerem’in parmağı masanın altında kaldı.'); ilk = false; await soyle('ben', 'Bir soru daha. Çeyreğin yarısı kaç eder? Bu sefer gerçekten herkese yedi saniye.') }
  }
  if (innerWidth < innerHeight) yer({ kerem: [38, 'parlak'], zeynep: [63, 'parlak'] }); poz('kerem', 'parlak'); poz('zeynep', 'parlak'); kamera(50); await soyle(null, 'İki parmak havada: Zeynep’inki… ve ilk defa Kerem’inki.'); kamera(50);
  const h = await sec('Zeynep ilk kaldırmıştı. Kerem ise ilk defa kaldırdı. Sözü nasıl verirsiniz?', ['Kerem, sen söyle! Zeynep, sen indir.', 'Önce Kerem. Zeynep, ardından senin yolunu dinleyeceğiz.', 'Hep birlikte söyleyin!']);
  if (h === 0) await soyle(null, 'Zeynep’in parmağı ağır ağır indi.');
  if (h === 2) { await soyle(null, 'Sesler birbirine karıştı. En kısık olanı Kerem’inkiydi.'); await soyle('ben', 'Böyle duyamadım. Tek tek: önce Kerem, sonra Zeynep.') }
  poz('zeynep', h ? 'sakin' : 'sonuk'); await soyle('kerem', ilk ? 'Çeyrek. Çünkü yarımı ikiye böldüm, dört tane olunca bir pide oluyor.' : 'Sekizde bir. Çeyreği de ikiye böldüm.', 'parlak');
  const c = await sec('Kerem parmak kaldırdı ve söyledi. Ne dersiniz?', ['Aferin, çok zekisin!', 'Bunu kafanda nasıl gördün? Anlatsana.', 'Doğru. Sıradaki soru.']);
  if (c === 1) { await soyle('kerem', 'Pideyi düşündüm. Sonra bizim evdeki tepsiyi… Tahtaya çizebilir miyim?', 'parlak'); isik('kerem', 'b') }
  else if (c === 0) await soyle('kerem', 'Teşekkür ederim. (Ya bir dahakine bilemezsem?)', 'dusunen'); else await soyle('kerem', 'Peki.', 'sakin');
  let gonul = h > 0;
  if (!h) { await soyle('zeynep', 'İlk ben kaldırmıştım ama…', 'sonuk'); gonul = await sec('Kerem’i kazandınız. Ya Zeynep?', ['Sen zaten hep biliyorsun.', 'Haklısın. Beklemeyi de bildin. Senin yolunu duyalım.']) === 1; if (!gonul) await soyle('zeynep', 'Peki. Bir daha kaldırmam.', 'sonuk') }
  else await soyle('ben', 'Zeynep, söz verdiğim gibi sıra sende. Sen nasıl buldun?');
  if (gonul) { await soyle('zeynep', ilk ? 'Ben pideyi baştan dörde böldüm. İki dilim yarım etti, biri çeyrek!' : 'Ben pideyi baştan sekize böldüm. İki dilim çeyrek etti, biri sekizde bir!', 'parlak'); isik('zeynep'); await soyle('kerem', 'Aa, bu yol da güzelmiş.', 'parlak'); await soyle(null, 'İki ayrı yol, aynı cevap. Kimsenin parmağı boşa kalkmadı.') }
  await kart('egilim', 'Kerem’in bilgisi de vardı, becerisi de. Eksik olan, parmağını kaldıran istekti. ' + (gonul ? 'Düşünme payını bütün sınıfa verdiniz: Kerem cesaretini buldu, Zeynep hevesini kaybetmedi.' : 'Kerem’inki uyandı, Zeynep’inki biraz söndü; çünkü o istek ilgisiz kalınca küsüyor.') + ' Bunun bir adı var:', ['e1-5', 'e1-4', 'kavramsal-beceri', 'd14', ...(c === 1 ? ['gelistirici'] : [])]);
} },
{ saat: '09.20', ad: 'Neden?', alt: 'Bahçe', r: '#2f7f8f', r2: '#f5b62e', async f() {
  sinifta(); await soyle('ayse', 'Öğretmenim! Sabah gölgem upuzundu. Öğlen nereye gidiyor?', 'parlak');
  await soyle('yusuf', 'Gölge işte! Eve yemeğe gidiyordur.', 'parlak'); poz('zeynep', 'parlak'); poz('ayse', 'sonuk'); await soyle(null, 'Sınıf güldü. Ayşe’nin omuzları düştü.');
  const c = await sec('Bir cümlelik vaktiniz var.', ['Güneş tepeye çıkar, gölge kısalır. Yazın.', 'Bu soru bugünün konusu değil Ayşe.', 'Ben de merak ettim. Haydi, gidip bakalım!']);
  if (c === 2) { isik('ayse'); await soyle('ayse', 'Gerçekten mi? Şimdi mi?', 'parlak') }
  else if (c === 0) { await soyle('ayse', 'Hmm. Tamam.', 'sakin'); await soyle(null, 'Cevap geldi, merak gitti.'); await soyle('kerem', 'Öğretmenim… bahçede bakabilirdik aslında.', 'dusunen') }
  else { await soyle('ayse', 'Peki öğretmenim.', 'sonuk'); await soyle('kerem', 'Öğretmenim, ben de merak ettim. Bahçe iki dakika.', 'dusunen') }
  yer({}, 'bahce'); const h = await oyunla(golgeOyunu, [9, 9]);
  yer({ ayse: [34, 'dusunen'], yusuf: [66, 'sakin'] }, 'bahce');
  await soyle('ayse', h[1] < h[0] || h[1] < 1.3 ? 'İkinci tahmininiz çok daha yakındı! Çünkü bu sefer bakmıştınız.' : 'Gölge öbür tarafa geçti! Bunu hiç beklemiyordum.', 'parlak');
  const d = await sec('Ayşe defterini açtı. Ne yazsın?', ['Gölge öğlen kaybolur.', 'Güneş yükseldikçe gölge kısalır, alçaldıkça uzar.', 'Gölge hep aynıdır, biz yürürüz.']);
  if (d === 1) { isik('ayse', 'b'); await soyle('ayse', 'Yazdım! Ama… kışın öğlen de uzun mudur acaba?', 'parlak'); await soyle('yusuf', 'Bir soru bitti, yenisi doğdu!') }
  else await soyle('ayse', 'Bir dakika, ölçtüğümüz bu değildi ki. Güneş yükseldikçe kısaldı. Öyle yazıyorum.', 'dusunen');
  await kart('kb2-8', 'Merak ettiniz, sordunuz, ölçtünüz, tahmininizi yokladınız, sonuca vardınız. Beş adım. Ayşe’nin “neden”i işte böyle bir yola dönüştü:', ['e1-1', 'e3-8', 'kb2-11', 'kb2-2', 'kb2-10', 'sorgulama-temelli', 'surec-bileseni']);
} },
{ saat: '10.10', ad: 'Yapraklar', alt: 'Herkes bir avuç getirdi', r: '#4d7a45', r2: '#dc4f36', async f() {
  sinifta({ zeynep: 'sakin' }); await soyle('omer', '…', 'sakin'); await soyle('zeynep', 'Yaprakları ayıracakmışız. Kolaymış. Ben başlıyorum!', 'parlak');
  bulanik(true); await oyunla(yaprakOyunu); bulanik(false); sinifta({ zeynep: 'parlak' });
  await soyle('zeynep', 'Bitti! Yine en hızlısı benim. Herkes yavaş.', 'parlak');
  const c = await sec('Zeynep’e ne dersiniz?', ['Evet, sınıfın en hızlısı sensin.', 'Otur ve ötekileri bekle.', 'Peki kimsenin görmediği üçüncü bir ölçüt bulabilir misin?']);
  if (c === 2) { await soyle('zeynep', 'Üçüncü mü? Dur… Damarları! Kimi tek kol, kimi el gibi açılıyor!', 'dusunen'); isik('zeynep'); await soyle('zeynep', 'Bunu kitap bile yazmamıştır.', 'parlak') }
  else if (c === 0) { await soyle('zeynep', 'Biliyorum.', 'sakin'); await soyle(null, 'Bir dakika sonra Zeynep’in canı yine sıkıldı.'); poz('zeynep', 'sonuk') } else await soyle('zeynep', 'Hep bekliyorum zaten.', 'sonuk');
  await kart('ogrenme-ciktisi', 'Yaprak bir bilgiydi. Ayırmak bir beceriydi. Ölçüt koydunuz, ayırdınız, topladınız, ad verdiniz. Bilgi ile beceri birbirine bağlanınca doğan şeyin adı:', ['kb2-5', 'icerik', 'kb2', 'fbab', ...(c === 2 ? ['zenginlestirme'] : [])]);
} },
{ saat: '11.00', ad: 'İki defter', alt: 'Aynı yanlış', r: '#1f4f43', r2: '#dc4f36', async f() {
  sinifta({ yusuf: 'sonuk' }); await soyle(null, 'Ödevleri topladınız. İki defterde tuhaf bir şey var.');
  bulanik(true); await oyunla(defterOyunu); bulanik(false);
  await soyle(null, 'Kerem’in yanlışı, Yusuf’ta da var. Harfi harfine. Yusuf bakışlarını kaçırdı.');
  const c = await sec('Nerede konuşursunuz?', ['Hemen, sınıfın önünde. Herkes ders alsın.', 'Teneffüste, yanına oturup baş başa.', 'Görmemiş gibi yaparım.']);
  let uzak = c !== 1; if (c === 0) { await soyle(null, 'Otuz göz Yusuf’a döndü. Yusuf küçüldü, küçüldü.'); await soyle('zeynep', 'Aaa, kopya mı çekmiş?', 'dusunen') } else if (c === 2) { await soyle(null, 'Sustunuz. Ama Yusuf sustuğunuzu gördü.'); await soyle('yusuf', 'Öğretmenim… Siz gördünüz, değil mi?', 'dusunen') }
  yer({ yusuf: [innerWidth > innerHeight ? 84 : 50, 'sonuk'] }, 'koridor'); await soyle(null, 'Koridor boş. Yusuf yanınızda. Sözlerinizi tartarak seçin.');
  let s = 'kotu', t = 0;
  while (s === 'kotu') {
    const r = await oyunla(teraziOyunu, { s: 'orta' }); s = r.s; t++;
    if (r.s === 'kotu') { poz('yusuf', 'sonuk'); await soyle(null, r.m); await soyle('ben', 'Dur Yusuf. Baştan alayım.') }
    else await soyle('yusuf', r.s === 'iyi' ? 'Dün gece kardeşim ateşlendi. Annem nöbetteydi. Sabaha kadar ben baktım.' : 'Dün gece… evde işler karışıktı öğretmenim.', 'dusunen');
  }
  await soyle('yusuf', 'Ama kopyalamam yanlıştı. Yarın kendi ödevimi getireceğim. Söz.', 'sakin'); isik('yusuf'); if (s === 'iyi' && t === 1 && !uzak) { isik('yusuf', 'b'); await soyle('yusuf', 'Bir de… kimseye söylemediğiniz için sağ olun.', 'parlak') }
  await kart('ede', 'Kuralı eğmediniz, Yusuf’u da kırmadınız. Ortak Metin’de bu davranışın kodu bile var, D1.3.1: “Adalet ve merhamet arasındaki dengeyi sağlar.” Küçük bir eylemi değere, değeri erdeme taşıyan çerçevenin adı:', ['d1', 'd9', 'd6', 'd16', 'deger', 'eylem', 'cati-deger', 'erdem', ...(c === 1 ? ['d8'] : [])]);
} },
{ saat: '12.15', ad: 'Çıngırak', alt: 'Öğle arası', r: '#3c5f7d', r2: '#8fcad4', async f() {
  yer({ omer: [50, 'sonuk'] }, 'koridor'); await soyle(null, 'Bahçeden sesler geliyor. Ömer pencerenin önünde, tek başına. Üç haftadır burada, pek konuşmadı.');
  const n = await oyunla(farkEt, 0); await soyle(null, n > 2 ? 'Beslenmesi duruyor, gözü dağlarda, avucunda küçük bir çıngırak. Ömer konuşmadı ama çok şey söyledi.' : 'Bir şeyler sezdiniz.');
  const a = await sec('Sizce Ömer’in içinde ne var?', ['Özlem', 'Öfke', 'Tembellik']); if (a !== 0) { poz('omer', 'sonuk'); await soyle(null, 'Çıngırağı biraz daha sıkı tuttu. Öfkeli birinin eli böyle tutmaz. Bu, özlem.') }
  const c = await sec('Nasıl yaklaşırsınız?', ['Niye yemeğini yemiyorsun?', 'Haydi neşelen, bak herkes oynuyor!', '(Yanına otururum, çıngırağa bakarım.) Sesi güzel mi?']);
  if (c !== 2) { await soyle('omer', c ? 'Tamam öğretmenim.' : 'Tokum.', 'sonuk'); await soyle(null, 'Kapı kapandı. Siz yine de gitmediniz. Yanına oturdunuz, bir süre birlikte dağlara baktınız.') }
  await soyle('omer', '…Pamuk’un bu. Keçim. Köyde kaldı.', 'dusunen'); if (c === 2) isik('omer'); await soyle('omer', 'Sabah olunca bunu sallardı. Ben öyle uyanırdım.', 'dusunen');
  const d = await sec(null, ['Üzülme, alışırsın.', 'Bugün son zili bununla çalalım mı?', 'Telefonda hayvan videosu izleyebilirsin.']);
  if (d === 1) { Ses.cingirak(); poz('omer', 'parlak'); isik('omer', 'b'); await soyle('omer', 'Gerçekten mi? Bütün okul duyar!', 'parlak'); Ses.cingirak(); D.c = 1; kaydet() } else { await soyle('omer', 'Olur öğretmenim.', 'sakin'); await soyle(null, 'Çıngırak cebine girdi.') }
  yer({ omer: [34, d === 1 ? 'parlak' : 'sakin'], ayse: [66, 'sakin'] }); await soyle('ayse', 'Aa, o ne? Keçin mi var? Adı ne? Kaç yaşında? Ne yer?', 'parlak');
  await kart('sdb2-3', 'Sormadan önce gördünüz. Konuşmadan önce yanına oturdunuz. Ortak Metin buna “hemhâl olmak” diyor: hâlini paylaşmak. Becerinin adı:', ['sdob', 'e2-1', 'sdb2-1', 'sdb3-1', 'sdb1-1', 'programlar-arasi', 'kalbiselim']);
} },
{ saat: '13.20', ad: 'Beş ayrı yol', alt: 'Bir soru, beş öğrenci', r: '#6b3a66', r2: '#f5b62e', async f() {
  sinifta({ zeynep: 'sonuk', omer: 'dusunen' }); await soyle('zeynep', 'Bitirdim. Yine.', 'sonuk'); await soyle('omer', 'Ben daha birinci soruyu okuyorum…', 'dusunen');
  await soyle(null, 'Aynı soru birine çok kolay, ötekine çok zor. Hepsi aynı tepeye çıkacak. Ama her birinin basamağı başka.');
  bulanik(true); const n = await oyunla(yolOyunu, 0); bulanik(false);
  sinifta({ zeynep: 'parlak', omer: 'parlak', kerem: 'sakin', ayse: 'parlak', yusuf: 'parlak' }); await bekle(500); isik('omer'); if (n >= 7) { await bekle(500); isik('zeynep') }
  await soyle('omer', 'Zor olanı da yaptım öğretmenim! Köyde hesabı hep ben tutardım.', 'parlak'); await soyle('zeynep', 'Ben takıldım. Takılmak fena değilmiş.', n >= 7 ? 'parlak' : 'dusunen');
  await kart('farklilastirma', 'Ömer zoru sevdi, Zeynep destek istedi. Kimseye “hızlı” ya da “yavaş” demediniz; o anda neye ihtiyacı varsa onu verdiniz. Hedef aynıydı, yol farklıydı. Bunun adı:', ['zenginlestirme', 'destekleme', 'gelistirici', 'temel-kabuller', 'e3-2', 'rehberlik']);
} },
{ saat: '14.00', ad: 'Bir damla', alt: 'Bahçedeki musluk', r: '#1d7f8c', r2: '#8fcad4', async f() {
  yer({ ayse: [34, 'dusunen'], yusuf: [66, 'sakin'] }, 'bahce'); Ses.su(); await soyle('ayse', 'Öğretmenim, şu musluk hep damlıyor.', 'dusunen'); Ses.su(); await soyle('yusuf', 'Bir damladan ne olur?');
  await soyle('ayse', 'Ölçtüm! Bir saatte bir bardak doluyor.', 'parlak'); await oyunla(damlaTahmin); await soyle('yusuf', 'Sekiz bin yedi yüz altmış bardak mı?!', 'dusunen');
  await oyunla(suYolu); await soyle(null, 'Bir damladan mahallenin musluğuna kadar tek bir ip uzanıyor.');
  const c = await sec('Peki şimdi?', ['Çok üzücü. Derse dönelim.', 'Altına kova koyup geçelim.', 'Ölçümü yazalım, müdürlüğe dilekçe verelim, tamir ettirelim.']);
  if (c === 2) { isik('ayse'); await soyle('ayse', 'Dilekçeyi ben yazarım! Yanına tabloyu da koyarım.', 'parlak') } else if (c === 1) { await soyle('ayse', 'Kova dolunca ne yapacağız?', 'dusunen'); await soyle('yusuf', 'Ben dilekçe yazalım derim. Dedem hep öyle yapar.', 'parlak') } else { await soyle('ayse', 'Ama biz ölçtük…', 'sonuk'); await soyle('yusuf', 'Dilekçe yazalım öğretmenim! Dedem hep öyle yapar.', 'parlak') }
  await kart('sistem-dusuncesi', 'Damlayı gördünüz (farkındalık), nereye vardığını buldunuz (işlevsellik), bir şey yaptınız (eylemsellik). Parçaya bakıp bütünü görmenin adı:', ['uc-duzey', 'ob7', 'ob8', 'ob6', 'okuryazarlik', 'kb3-1', ...(c === 2 ? ['e2-2'] : [])]);
} },
{ saat: '14.40', ad: 'Kanıt', alt: 'Öğrendiler mi?', r: '#6b4a2e', r2: '#f5b62e', async f() {
  sinifta(); await soyle(null, 'Gün bitiyor. Öğrendiklerini nereden bileceksiniz? Kâğıt dağıtmanıza gerek yok. Bakın, her yerde izi var.');
  const y = await oyunla(anOyunu, new Set()); for (const k of ['kerem', 'yusuf', 'zeynep']) if (y.has(k)) isik(k); await bekle(500);
  await soyle(null, y.size > 3 ? 'Elinizde tek bir not yok. Ama her çocuk için söyleyecek bir cümleniz var.' : 'Bir kısmını yakaladınız, bir kısmı geçip gitti. Öğrenme sessizdir; gözü üstünde olana görünür.');
  await kart('ogrenme-kanitlari', 'Kerem anlattı, Ayşe ölçümünü silmedi, Yusuf kendi yazdı. Öğrenmenin bıraktığı izlerin adı:', ['performans', 'oz-akran', 'sdb2-2', 'e3-4', 'kb2-3', 'yasantilar']);
} },
];
/* ——— 1. bekleme ——— */
function beklemeOyunu(ilk) {
  const T = 7000, el = alanAc(`<div class="bek"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="50" fill="#fbf7ec"/><circle cx="60" cy="60" r="50" fill="none" stroke="#f5b62e" stroke-width="13" stroke-dasharray="314" stroke-dashoffset="314" transform="rotate(-90 60 60)"/><text x="60" y="76" text-anchor="middle" font-family="GS" font-weight="800" font-size="46" fill="#1f2f3c">0</text></svg><p class="yaz">Herkes düşünüyor. Hiçbir şeye basmayın.</p></div>`);
  const h = $('circle:nth-child(2)', el), t = $('text', el), y = $('.yaz', el), soz = [[1500, 'Sessizlik uzun geliyor, değil mi?'], [3000, 'Kerem gözlerini kaldırdı…', 'dusunen'], [4700, 'Zeynep sözünü tutuyor, bekliyor. Siz de dayanın.', 'sakin'], [6000, 'Parmağı kıpırdadı!']];
  return new Promise(r => {
    const t0 = performance.now(); let bit = false, son = -1, si = 0; const kur = (ms, ad, m, st) => setTimeout(() => { if (bit || !el.isConnected) return; const b = document.createElement('button'); b.className = 'fis durt'; b.textContent = m; b.style.cssText = st; alan.append(b); Ses.pat(); b.onclick = () => ver(ad) }, ms / HIZ);
    kur(1100, 'zeynep', 'İlk parmağa söz ver', 'right:5%;bottom:34%'); kur(2700, 'ben', 'Ben söyleyeyim, geçelim', 'left:5%;bottom:20%'); kur(4200, 'zeynep', 'Haydi Zeynep, söyle!', 'right:9%;bottom:12%'); kur(5400, 'ben', 'Vakit yok!', 'left:14%;bottom:42%');
    const ver = s => { if (bit) return; bit = true; kapa(el); r(s) };
    const f = () => { if (bit || !el.isConnected) return; const g = (performance.now() - t0) * HIZ, n = g / 1000 | 0; h.setAttribute('stroke-dashoffset', 314 * (1 - Math.min(1, g / T))); if (n !== son) { son = n; t.textContent = Math.min(7, n); Ses.tik() } while (si < soz.length && g > soz[si][0]) { y.textContent = soz[si][1]; if (soz[si][2]) poz('kerem', soz[si][2]); si++ } if (g >= T) { poz('kerem', 'parlak'); Ses.dogru(); return ver('bekledi') } requestAnimationFrame(f) }; f();
  });
}
/* ——— 2. gölge ——— */
async function golgeOyunu() {
  const el = alanAc('<div class="gol"><svg></svg><p class="yaz"></p></div>'), s = $('svg', el), y = $('.yaz', el); el.style.position = 'absolute'; let g = 0, tas = 4, tasVar = false, gercek = null;
  const boyut = () => { const W = innerWidth, H = innerHeight, b = Math.min(W / 19, 62), ty = H * .74; return { W, H, b, ty } }, aci = t => (24 + t * 126) * Math.PI / 180, boy = t => -2.75 / Math.tan(aci(t));
  const ciz = () => { const { W, H, b, ty } = boyut(), cx = W / 2, a = aci(g), L = boy(g), R = Math.min(W * .44, H * .62), gx = cx + Math.cos(a) * R, gy = ty - Math.sin(a) * Math.min(R, H * .52) - 10;
    s.setAttribute('viewBox', `0 0 ${W} ${H}`); let c = ''; for (let i = -8; i <= 8; i++) c += `<g opacity=".72"><path d="M${cx + i * b} ${ty + 18}v${i % 2 ? 9 : 15}" stroke="#5a4020" stroke-width="3"/>${i % 2 ? '' : `<text x="${cx + i * b}" y="${ty + 54}" text-anchor="middle" font-family="GS" font-weight="700" font-size="${Math.max(14, b * .42)}" fill="#5a4020">${Math.abs(i)}</text>`}</g>`;
    s.innerHTML = `<g transform="translate(${gx} ${gy})"><circle r="${b * .95}" fill="#f5b62e"/><g fill="#f5b62e">${[...Array(12)].map((_, i) => `<path d="M-7 ${-b * 1.08}L0 ${-b * 1.5}L7 ${-b * 1.08}Z" transform="rotate(${i * 30 + g * 120})"/>`).join('')}</g><circle r="${b * .72}" fill="#ffd25e"/></g>${c}<path d="M${cx - 8} ${ty}L${cx + L * b - 4} ${ty + 9}v7L${cx + 8} ${ty + 12}Z" fill="#2a2a3c" opacity=".5"/><path d="M${cx - 9} ${ty + 10}V${ty - b * 3.1}l9-13 9 13V${ty + 10}Z" fill="#a8713a"/><path d="M${cx + 2} ${ty + 10}V${ty - b * 3.1 - 11}l7 11V${ty + 10}Z" fill="#7f5227"/>${gercek != null ? `<path d="M${cx + gercek * b} ${ty - 36}l-11 -22h22Z" fill="#3f8a4d"/>` : ''}${tasVar ? `<g transform="translate(${cx + tas * b} ${ty + 8})" style="cursor:grab"><circle r="${Math.max(30, b * .7)}" fill="#fff" opacity=".001"/><ellipse rx="${b * .46}" ry="${b * .34}" fill="#dc4f36"/><ellipse cx="-4" cy="-5" rx="${b * .24}" ry="${b * .14}" fill="#f08a72"/><path d="M0 ${-b * .5}V${-b * 1.3}" stroke="#dc4f36" stroke-width="4"/><path d="M0 ${-b * 1.3}h${b * .9}l-${b * .25} ${b * .25} ${b * .25} ${b * .25}h-${b * .9}Z" fill="#dc4f36"/></g>` : ''}`; };
  const cek = e => { if (!tasVar) return; const { W, b } = boyut(); tas = Math.max(-8, Math.min(8, (e.clientX - W / 2) / b)); ciz() }; let bas = false; el.onpointerdown = e => { if (e.target.closest('button')) return; bas = true; cek(e) }; el.onpointermove = e => bas && cek(e); el.onpointerup = el.onpointercancel = () => bas = false; const tus = e => { if (tasVar && /Arrow(Left|Right)/.test(e.key)) { tas = Math.max(-8, Math.min(8, tas + (e.key === 'ArrowLeft' ? -.5 : .5))); ciz() } }; addEventListener('keydown', tus); addEventListener('resize', ciz);
  const yur = async (a, b, ms) => { const t0 = performance.now(); for (;;) { const p = Math.min(1, (performance.now() - t0) * HIZ / ms); g = a + (b - a) * (p < .5 ? 2 * p * p : 1 - 2 * (1 - p) ** 2); ciz(); if (p === 1) break; await new Promise(requestAnimationFrame) } };
  ciz(); const H = []; y.textContent = 'Sabah. Gölge tam altı adım.'; await bekle(1900);
  for (const [t, m, son] of [[.43, 'Öğlen nereye gelir? Bayrağı oraya koyun.', 'Öğle'], [1, 'Ya ikindi vakti? Bayrağı koyun.', 'İkindi']]) {
    y.textContent = m; tasVar = true; gercek = null; if (t < 1) tas = -6; ciz(); await dugme('Burası', el); const tt = tas; Ses.pat(); tasVar = true; y.textContent = 'Bakalım…'; await yur(g, t, 2300); gercek = boy(t); tas = tt; tasVar = true; ciz(); const f = Math.abs(tt - gercek); H.push(f); f < 1.3 ? Ses.dogru() : Ses.pat(); y.textContent = f < .7 ? `${son}: tam isabet!` : `${son}: ${Math.round(f)} adım farkla.` + (t === 1 && tt < 0 ? ' Gölge öbür yana geçmiş!' : ''); const d = tasVar; tasVar = false; ciz(); tasVar = d; s.insertAdjacentHTML('beforeend', ''); await bekle(2300);
  }
  removeEventListener('keydown', tus); removeEventListener('resize', ciz); kapa(el); return H;
}
/* ——— 3. yaprak ——— */
const YR = { sari: ['#eab02f', '#c98a12'], kirmizi: ['#d5492f', '#a8321c'], yesil: ['#6d9a4b', '#4d7632'] };
function yaprakSvg({ r, k, a }) { const [c, d] = YR[r], n = 11; let p = 'M100 190'; const nokta = []; for (let i = 0; i <= n; i++) { const t = i / n, w = Math.sin(Math.PI * Math.pow(t, .8)) * 66, y = 180 - t * 160; nokta.push([w, y]) }
  const yan = s => (s > 0 ? nokta : [...nokta].reverse()).map(([w, y], i) => k === 'disli' ? `L${100 + s * (w + 9)} ${y - 4}L${100 + s * Math.max(0, w - 10)} ${y - 9}` : `L${100 + s * w} ${y}`).join(''); p += yan(1) + yan(-1) + 'Z'; if (k === 'duz') { p = 'M100 186C176 160 172 62 100 16C28 62 24 160 100 186Z' }
  return `<svg viewBox="0 0 200 230" style="transform:rotate(${a}deg)"><path d="${p}" fill="${c}"/><path d="M100 ${k === 'duz' ? 16 : 18}V186" stroke="${d}" stroke-width="5"/><path d="M100 160L140 128M100 160L60 128M100 124L144 92M100 124L56 92M100 90L134 62M100 90L66 62" stroke="${d}" stroke-width="3.5" fill="none"/><path d="M100 184Q104 208 116 222" stroke="${d}" stroke-width="7" fill="none" stroke-linecap="round"/></svg>` }
async function yaprakOyunu() {
  const uret = n => kar([...Array(n)].map((_, i) => ({ r: ['sari', 'kirmizi', 'yesil'][i % 3], k: i % 2 ? 'disli' : 'duz', a: rast(70) - 35 })));
  const el = alanAc('<div class="yap"><div class="yaz"></div><div class="yprk"></div><div class="sepetler"><button class="sepet" data-s="0"></button><button class="sepet" data-s="1"></button></div></div>'); el.style.position = 'absolute'; const y = $('.yaz', el), yp = $('.yprk', el), S = $$('.sepet', el);
  const sepet = (a, b) => { S[0].innerHTML = a; S[1].innerHTML = b }; let coz = null; S.forEach((b, i) => b.onclick = () => coz?.(i)); const tus = e => { if (e.key === 'ArrowLeft') coz?.(0); if (e.key === 'ArrowRight') coz?.(1) }; addEventListener('keydown', tus);
  let x0 = null; yp.onpointerdown = e => { x0 = e.clientX; yp.setPointerCapture(e.pointerId) }; yp.onpointermove = e => { if (x0 != null) { const d = e.clientX - x0; yp.style.transform = `translateX(${d}px) rotate(${d / 12}deg)` } }; yp.onpointerup = e => { const d = e.clientX - x0; x0 = null; yp.style.transform = ''; if (Math.abs(d) > 55) coz?.(d > 0 ? 1 : 0) };
  const sor = (l, su) => new Promise(r => { yp.innerHTML = yaprakSvg(l); yp.classList.remove('gel'); void yp.offsetWidth; yp.classList.add('gel'); const z = su && setTimeout(() => { if (coz) { coz = null; r(-1) } }, Math.max(0, su)); coz = i => { coz = null; clearTimeout(z); Ses.kagit(); yp.animate([{ transform: 'none' }, { transform: `translate(${i ? 30 : -30}vw,34vh) scale(.3) rotate(${i ? 90 : -90}deg)` }], { duration: 190, easing: 'ease-in' }).onfinish = () => r(i) } });
  y.textContent = 'Yaprakları iki sepete ayırın.'; sepet('1. sepet', '2. sepet'); for (const l of uret(4)) await sor(l); if (!el.isConnected) return asili();
  yp.innerHTML = ''; await soyle('zeynep', 'Bir dakika! Neye göre ayırıyoruz?'); let o; while (!o) { if (!el.isConnected) return asili(); const c = await sec('Hay aksi. Kimse söylemedi. Ölçütümüz ne olsun?', ['Rengi', 'Kenarı: düz mü, dişli mi?', 'Güzel olanlar bir yana']); if (c === 2) { await soyle('kerem', 'Ama bence hepsi güzel öğretmenim.'); await soyle('yusuf', 'Bence hiçbiri.') } else o = c ? 'k' : 'r' } sus();
  const L = uret(12), dg = l => o === 'k' ? (l.k === 'duz' ? 0 : 1) : (l.r === 'yesil' ? 0 : 1); let d = 0; y.innerHTML = `<span>Şimdi hızlanın!</span><div class="cub"><i></i></div>`; sepet('?<small>Düşünün, siz karar verin</small>', '?'); sepet(...(o === 'k' ? ['düz<small>kenar</small>', 'dişli<small>kenar</small>'] : ['yeşil<small>yapraklar</small>', 'yeşil değil<small>sarı, kırmızı</small>']));
  const cub = $('.cub i', el); for (const [n, l] of L.entries()) { if (!el.isConnected) return asili(); const su = (3900 - n * 90) / HIZ; cub.style.transition = 'none'; cub.style.transform = 'none'; void cub.offsetWidth; cub.style.transition = `transform ${su}ms linear`; cub.style.transform = 'scaleX(0)'; const i = await sor(l, su), ok = i === dg(l); d += ok; ok ? Ses.dogru() : Ses.yanlis(); const b = S[i < 0 ? dg(l) : i]; b.classList.add(ok ? 'ev' : 'ha'); setTimeout(() => b.classList.remove('ev', 'ha'), 230); $('span', y).textContent = `${d} / ${n + 1}` }
  removeEventListener('keydown', tus); yp.innerHTML = ''; y.textContent = `${L.length} yapraktan ${d} tanesi yerinde.`; await bekle(1300); if (!el.isConnected) return asili(); const et = await sec('Son adım: soldaki sepete bir etiket yazın.', o === 'k' ? ['Düz kenarlı yapraklar', 'Ayşe’nin yaprakları', 'Yapraklar'] : ['Yeşil yapraklar', 'Ağaçlar', 'Yapraklar']); if (et) await soyle('omer', 'Öyle yazarsak… başkası bakınca anlamaz ki.', 'dusunen'); kapa(el);
}
/* ——— 4. defter ve terazi ——— */
function defterOyunu() {
  const A = ['6 × 4 = 24', '9 × 3 = 27', '7 × 8 = 54', '5 × 9 = 45', '8 × 6 = 48'], B = ['6 × 4 = 24', '9 × 3 = 27', '7 × 8 = 54', '5 × 9 = 45', '8 × 6 = 48'];
  const el = alanAc(`<div style="display:grid;gap:18px;justify-items:center;width:100%"><p class="yaz">İkisinde de aynı olan yanlışı bulun.</p><div class="iki"><div class="sayfa"><h3 style="color:#2c4a73">Kerem</h3>${A.map(x => `<button type="button">${x}</button>`).join('')}</div><div class="sayfa"><h3 style="color:#c03a2b">Yusuf</h3>${B.map(x => `<button type="button">${x}</button>`).join('')}</div></div></div>`);
  return new Promise(r => $$('.sayfa button', el).forEach((b, i) => b.onclick = async () => { if (i % 5 !== 2) { Ses.yanlis(); $('.yaz', el).textContent = 'Bu doğru. Yedi kere sekizi bir düşünün…'; return } const B = $$('.sayfa button', el); B[2].classList.add('bul'); B[7].classList.add('bul'); Ses.dogru(); $('.yaz', el).textContent = '7 × 8 = 56. İkisinde de 54.'; B.forEach(x => x.disabled = true); await bekle(1700); kapa(el); r() }));
}
function teraziOyunu() {
  const F = kar([['a', 2, 'Bu ödev senin emeğin değil.'], ['a', 1, 'Yarın kendi yaptığını getir.'], ['a', 3, 'Sıfır. Konuşacak bir şey yok.'], ['m', 2, 'Önce anlat, dün ne oldu?'], ['m', 1, 'Yardım gerekirse buradayım.'], ['m', 3, 'Boş ver, herkes yapıyor.']]), K = new Set();
  const el = alanAc(`<div class="trz"><p class="yaz">Teraziyi dengeleyin, sonra konuşun.</p><svg viewBox="0 0 560 250"><path d="M280 40V228M220 232H340" stroke="#8a5a2b" stroke-width="15" stroke-linecap="round"/><g class="kol"><path d="M90 58H470" stroke="#b67a3c" stroke-width="13" stroke-linecap="round"/><circle cx="280" cy="58" r="17" fill="#f5b62e"/></g>${['a', 'm'].map(x => `<g class="kefe" data-k="${x}"><path d="M0 0L-52 78H52Z" fill="none" stroke="#fbf7ec" stroke-width="3"/><path d="M-68 78H68Q50 118 0 118T-68 78Z" fill="${x === 'a' ? '#2f5f8f' : '#c9502f'}"/><text y="106">${x === 'a' ? 'Adalet' : 'Merhamet'}</text><g class="yk"></g></g>`).join('')}</svg><div class="fisler">${F.map((f, i) => `<button type="button" class="fis" data-i="${i}" aria-pressed="false" style="--r:${f[0] === 'a' ? '#2f5f8f' : '#c9502f'}">${f[2]}</button>`).join('')}</div><button type="button" class="ana y" disabled style="opacity:.5">Konuş</button></div>`);
  let aci = 0, hed = 0, bit = false; const top = k => [...K].reduce((a, i) => a + (F[i][0] === k ? F[i][1] : 0), 0);
  const ciz = () => { if (bit || !el.isConnected) return; aci += (hed - aci) * .12; const r = aci * Math.PI / 180, x = Math.cos(r) * 190, y = Math.sin(r) * 190; $('.kol', el).setAttribute('transform', `rotate(${aci} 280 58)`); const [a, m] = $$('.kefe', el); a.setAttribute('transform', `translate(${280 - x} ${58 - y})`); m.setAttribute('transform', `translate(${280 + x} ${58 + y})`); requestAnimationFrame(ciz) }; ciz();
  return new Promise(r => { const k = $('.ana', el); $$('.fis', el).forEach(b => b.onclick = () => { const i = +b.dataset.i; K.has(i) ? K.delete(i) : K.add(i); b.classList.toggle('kon', K.has(i)); b.setAttribute('aria-pressed', K.has(i)); Ses.pat(); hed = Math.max(-17, Math.min(17, (top('m') - top('a')) * 5.5)); for (const x of ['a', 'm']) $(`.kefe[data-k=${x}] .yk`, el).innerHTML = [...K].filter(i => F[i][0] === x).map((i, n) => `<rect x="${-30 + n * 6}" y="${64 - n * 15}" width="${26 + F[i][1] * 12}" height="14" fill="#fbf7ec" stroke="#1f2f3c" stroke-width="2"/>`).join(''); k.disabled = !K.size; k.style.opacity = K.size ? 1 : .5 });
    k.onclick = () => { const a = top('a'), m = top('m'), u = [...K].some(i => F[i][1] === 3); bit = true; kapa(el); Ses.dokun(); if (u && a && m) r({ s: 'kotu', m: '“Sıfır” dediniz, sonra “boş ver” dediniz. Yusuf’un kafası karıştı.' }); else if (!m || a - m > 1) r({ s: 'kotu', m: 'Yusuf’un yüzü kapandı. Haklıydınız ama artık sizi duymuyor.' }); else if (!a || m - a > 1) r({ s: 'kotu', m: 'Yusuf rahatladı. Ama yanlışının ne olduğunu anlamadı.' }); else r({ s: a === m ? 'iyi' : 'orta' }) } });
}
/* ——— 5. fark et ——— */
function farkEt() {
  const C = [['Beslenme çantası açılmamış.', 'left:12%;bottom:15%', '<rect x="14" y="34" width="72" height="50" rx="6" fill="#dc4f36"/><rect x="14" y="34" width="72" height="17" rx="5" fill="#b83a24"/><path d="M36 34V22h28v12" fill="none" stroke="#8f2b19" stroke-width="7"/><rect x="43" y="45" width="14" height="14" rx="3" fill="#f5b62e"/>'], ['Gözü uzaktaki dağlarda.', 'left:calc(50% - 50px);top:17%', '<path d="M6 82L36 30l17 26 13-18 28 44Z" fill="#4f7d94"/><path d="M36 30l-9 16 9-4 8 6Z" fill="#fff"/><circle cx="74" cy="22" r="9" fill="#f5b62e"/>'], ['Defterine hep aynı evi çizmiş.', 'right:11%;bottom:20%', '<rect x="16" y="14" width="68" height="74" rx="4" fill="#fbf7ec"/><rect x="16" y="14" width="11" height="74" fill="#5d7a4c"/><path d="M36 58l18-16 18 16v20H36Z" fill="none" stroke="#1f2f3c" stroke-width="4"/><path d="M49 78V64h10v14" fill="none" stroke="#1f2f3c" stroke-width="3"/>'], ['Avucunda küçük bir çıngırak var.', 'right:20%;top:39%', '<path d="M50 20c20 0 24 22 27 42H23c3-20 7-42 27-42Z" fill="#d9a032"/><path d="M50 20c20 0 24 22 27 42H56c0-20 0-32-6-42Z" fill="#b67c1a"/><circle cx="50" cy="70" r="8" fill="#8a5a14"/><path d="M42 20q8-16 16 0" fill="none" stroke="#6b4a2e" stroke-width="5"/>']];
  const el = alanAc(`<div style="position:absolute;inset:0"><p class="yaz" style="position:absolute;left:0;right:0;bottom:4vh;padding:0 16px">Hemen konuşmayın. Önce bakın.</p>${C.map((c, i) => `<button type="button" class="ipu" data-i="${i}" style="${c[1]}" aria-label="Bak"><svg viewBox="0 0 100 100">${c[2]}</svg></button>`).join('')}</div>`); let n = 0;
  return new Promise(r => $$('.ipu', el).forEach(b => b.onclick = async () => { if (b.classList.contains('ok2')) return; b.classList.add('ok2'); n++; b.dataset.i === '3' ? Ses.cingirak() : Ses.pat(); if (b.dataset.i === '3') poz('omer', 'dusunen'); $('.yaz', el).textContent = C[b.dataset.i][0]; if (n === 4) { await bekle(1700); kapa(el); r(n) } }));
}
/* ——— 6. beş ayrı yol ——— süre yok, kaybetmek yok: yanlış araç çekilir, doğru olana kadar kalanlardan seçilir */
const ARAC = { p: ['Parçala', 'Soruyu küçült'], b: ['Karışma', 'Kendi bulsun'], d: ['Derinleştir', 'Daha zorunu ver'] };
const YOL = {
  omer: [['Soru çok uzun öğretmenim. Nereden başlayacağımı bilmiyorum.', 'p', 'Yalnız ilk cümle mi? Tamam, onu yaparım.', 'dusunen'], ['İlkini buldum! Dur, ikincisi de geliyor…', 'b', 'Buldum! Kendim buldum!', 'sakin'], ['Bu kadar mıydı? Köyde hesabı ben tutardım.', 'd', 'Zorunu mu veriyorsunuz? Verin!', 'sakin']],
  zeynep: [['Bitti. Şimdi ne yapayım?', 'd', 'Soruyu tersinden mi kuracağım? Oo, bu güzelmiş.', 'sonuk'], ['Şşt. Düşünüyorum…', 'b', 'Oldu! Oh, kimse karışmadı.', 'dusunen'], ['Takıldım. Ama ben hiç takılmam ki!', 'p', 'Önce küçüğünü denedim. Haa, tamam!', 'sonuk']],
  kerem: [['(Kalemi hızla gidiyor. Dudakları kıpırdıyor.)', 'b', 'Oldu galiba.', 'dusunen'], ['Şey… bitti. Söylesem mi bilemedim.', 'd', 'Böyle bir soruyu ilk defa görüyorum!', 'sakin']],
  ayse: [['On tane sorum var, hepsi birbirine karıştı!', 'p', 'Tek tek gidince açıldı.', 'dusunen'], ['Bir dakika… Galiba bir kural buluyorum.', 'b', 'Buldum! Hep iki katı oluyor!', 'dusunen']],
  yusuf: [['Anladım dedim ama… aslında anlamadım.', 'p', 'Haa, önce buradan başlıyormuş.', 'sonuk'], ['Bunu ben yaptım! Başka var mı?', 'd', 'Bu zormuş. Ama denerim!', 'sakin']],
};
const OLMADI = { pb: 'Tam bulacaktım, siz söylediniz…', pd: 'Bunu zaten biliyorum öğretmenim.', bp: 'Siz gidince daha da kayboldum.', bd: 'Beklerken canım sıkıldı.', dp: 'Daha mı zor? Ben buna bile başlayamadım.', db: 'Durun, daha bunu bitirmedim!' };
function yolOyunu() {
  const O = Object.fromEntries(SIRA.map(k => [k, 0])), HEP = 12; let ilk = 0, adim = 0, sec_ = 'zeynep', dene = new Set(), mesgul = false;
  const el = alanAc(`<div class="yolo"><p class="yaz">Dinleyin. Sonra ne gerekiyorsa onu verin.</p><div class="tepe"><b class="hedef">Hepsi buraya</b>${SIRA.map(k => `<button type="button" class="kol2" data-k="${k}" aria-label="${KISI[k].ad}">${YOL[k].map(() => '<i></i>').reverse().join('')}<img src="img/${k}-yuz.webp" alt=""><span>${KISI[k].ad}</span></button>`).join('')}</div><div class="dinle"><img alt=""><div><b></b><p aria-live="polite"></p></div></div><div class="araclar">${Object.entries(ARAC).map(([a, [t, m]]) => `<button type="button" data-a="${a}"><svg viewBox="0 0 48 40" aria-hidden="true">${{ p: '<path d="M2 38V28h11V18h11V8h11" fill="none" stroke="currentColor" stroke-width="5"/><path d="M35 8h11" stroke="currentColor" stroke-width="5"/>', b: '<path d="M14 34V12q0-4 3.500-4t3.500 4v-5q0-4 3.500-4t3.500 4v5q0-4 3.500-4t3.500 4v14q0 12-12 12-9 0-13-9l-5-9q3-4 7 2Z" fill="currentColor"/>', d: '<path d="M4 38V6h6M4 38h40" stroke="currentColor" stroke-width="5" fill="none"/><path d="M14 30L38 6M38 6H25M38 6v13" stroke="currentColor" stroke-width="5" fill="none"/>' }[a]}</svg><strong>${t}</strong><small>${m}</small></button>`).join('')}</div></div>`);
  const T = $('.tepe', el), yaz = m => { $('.dinle p', el).textContent = m }, res = p => { const g = $('.dinle img', el); g.src = `img/${sec_}-${POZ[p] + 1}.webp`; g.animate?.([{ transform: 'translateY(14px) scale(.96)' }, { transform: 'none' }], { duration: 260, easing: 'cubic-bezier(.3,1.6,.5,1)' }) };
  const ciz = () => { for (const k of SIRA) { const b = $(`[data-k=${k}]`, T), n = YOL[k].length; b.classList.toggle('sec', k === sec_); b.classList.toggle('bitti', O[k] === n); $$('i', b).forEach((x, j) => x.classList.toggle('v', n - j <= O[k])); b.style.setProperty('--y', O[k] / n) } $$('.araclar button', el).forEach(b => b.disabled = dene.has(b.dataset.a)) };
  const dinle = k => { sec_ = k; dene = new Set(); const s = YOL[k][O[k]]; $('.dinle b', el).textContent = KISI[k].ad; $('.dinle b', el).style.color = KISI[k].r; if (s) { yaz(s[0]); res(s[3]) } else { yaz('Tepedeyim!'); res('parlak') } ciz() };
  return new Promise(r => {
    $$('.kol2', T).forEach(b => b.onclick = () => { if (mesgul || O[b.dataset.k] === YOL[b.dataset.k].length) return; Ses.pat(); dinle(b.dataset.k) });
    const ver = async a => {
      if (mesgul || dene.has(a) || !el.isConnected) return; const [, dg, iyi] = YOL[sec_][O[sec_]], k = sec_; mesgul = true;
      if (a !== dg) { dene.add(a); Ses.yanlis(); yaz(OLMADI[a + dg]); res('sonuk'); const b = $(`[data-k=${k}] img`, T); b.animate?.([{ translate: '0' }, { translate: '-6px' }, { translate: '6px' }, { translate: '0' }], { duration: 300 }); ciz(); await bekle(900); mesgul = false; return }
      if (!dene.size) ilk++; O[k]++; adim++; Ses.hop(); yaz(iyi); res('parlak'); ciz(); setTimeout(() => el.isConnected && Ses.dogru(), 260); const bitti = O[k] === YOL[k].length; if (bitti) { const q = $(`[data-k=${k}] img`, T).getBoundingClientRect(); setTimeout(() => el.isConnected && konfeti(q.left + q.width / 2, q.top - 20, 16), 420) }
      await bekle(1700); if (!el.isConnected) return; mesgul = false;
      if (adim === HEP) { $('.yaz', el).textContent = `Beşi de tepede! ${HEP} adımın ${ilk} tanesi ilk seferde.`; Ses.isik(); await bekle(2300); kapa(el); return r(ilk) }
      const sira = SIRA.filter(x => O[x] < YOL[x].length).sort((x, y) => O[x] / YOL[x].length - O[y] / YOL[y].length); dinle(sira.find(x => x !== k) || sira[0]);
    };
    $$('.araclar button', el).forEach(b => b.onclick = () => ver(b.dataset.a)); const tus = e => { if (!el.isConnected) return removeEventListener('keydown', tus); const a = { 1: 'p', 2: 'b', 3: 'd' }[e.key]; if (a) ver(a) }; addEventListener('keydown', tus); dinle('zeynep');
  });
}
/* ——— 7. damla ——— */
async function damlaTahmin() {
  const el = alanAc(`<div class="levha" style="text-align:center"><h2 style="font-size:clamp(25px,4vw,38px)">Saatte bir bardak. Yılda kaç bardak eder?</h2><p class="buyuk" style="margin:20px 0 4px">500</p><input type="range" min="0" max="100" value="40" aria-label="Tahmininiz"><p class="son" style="min-height:3em;font-size:19px"></p></div>`), g = $('input', el), b = $('.buyuk', el), d = () => { const n = 100 * Math.pow(200, g.value / 100); return Math.round(n / (n > 1000 ? 100 : 10)) * (n > 1000 ? 100 : 10) }; const y = () => b.textContent = d().toLocaleString('tr'); g.oninput = () => { y(); Ses.tik() }; y(); await dugme('Tahminim bu', el); g.disabled = true; const t = d(); for (let i = 0; i <= 30; i++) { b.textContent = Math.round(8760 * (i / 30) ** 2).toLocaleString('tr'); if (i % 3 === 0) Ses.su(); await bekle(45) } Ses.dogru(); $('.son', el).textContent = `24 saat × 365 gün = 8.760 bardak. Siz ${t.toLocaleString('tr')} dediniz.`; await dugme('Vay canına', el); kapa(el);
}
function suYolu() {
  const C = ['Okulun deposu daha hızlı boşalıyor', 'Şehir şebekesinden daha çok su çekiliyor', 'Barajdaki su azalıyor', 'Ağustosta mahallenin suyu kesiliyor'], el = alanAc(`<div class="levha"><h2 style="font-size:clamp(24px,3.6vw,36px)">Damla nereye kadar gider? Sırayla dokunun.</h2><div class="boru"><i style="width:8%"></i></div><div class="su"><button type="button" class="fis tam" disabled>1. Musluk damlıyor</button>${kar(C).map(c => `<button type="button" class="fis">${c}</button>`).join('')}</div></div>`); let n = 0;
  return new Promise(r => $$('.su .fis:not(.tam)', el).forEach(b => b.onclick = async () => { if (b.textContent !== C[n]) { Ses.yanlis(); b.classList.remove('sal'); void b.offsetWidth; b.classList.add('sal'); return } n++; b.textContent = `${n + 1}. ${b.textContent}`; b.classList.add('tam'); b.style.order = n; $$('.su .fis', el).forEach(x => x.classList.contains('tam') || (x.style.order = 9)); Ses.su(); $('.boru i', el).style.width = 8 + n * 23 + '%'; if (n === 4) { Ses.dogru(); await bekle(1500); kapa(el); r() } }));
}
/* ——— 8. anı yakala ——— */
function anOyunu() {
  const A = [['kerem', 1, 'Yaprakların nasıl ayrıldığını Ömer’e anlatıyor.'], ['ayse', 0, 'Kurdelesini düzeltiyor.'], ['ayse', 1, 'Yanlış ölçtüğünü görünce silmedi, yanına doğrusunu yazdı.'], ['yusuf', 0, 'Yeni kalemini gösteriyor.'], ['yusuf', 1, 'Ödevini baştan, kendi cümlesiyle yazıyor.'], ['zeynep', 0, 'Saate bakıyor.'], ['zeynep', 1, 'Arkadaşını sözünü kesmeden, sonuna kadar dinliyor.'], ['kerem', 0, 'Gözlüğünü siliyor.'], ['omer', 1, 'Köyünün sabah gölgesini tahtaya çiziyor.']], y = new Set();
  const el = alanAc(`<div style="position:absolute;inset:0;pointer-events:none"><p class="yaz" style="position:absolute;bottom:3.5vh;left:0;right:0;padding:0 14px">Öğrenmenin izini görünce dokunun. Öteki anları bırakın.</p></div>`); el.insertAdjacentHTML('beforeend', '<div id="flas"></div>');
  return (async () => { await bekle(1900); for (const [i, [k, v, m]] of A.entries()) { if (!el.isConnected) return asili(); kamera(KISI[k].x); poz(k, v ? 'dusunen' : 'sakin'); const b = document.createElement('button'); b.className = 'fis an'; b.style.pointerEvents = 'auto'; b.innerHTML = `<b style="color:${KISI[k].r}">${KISI[k].ad}</b>${m}`; el.append(b); await bekle(60); const r = KISI[k].e.getBoundingClientRect(); b.style.left = Math.max(10, Math.min(innerWidth - b.offsetWidth - 10, r.left - b.offsetWidth / 2)) + 'px'; b.style.top = Math.max(118, innerHeight * .16) + (i % 2) * 14 + 'px'; Ses.kagit();
      const c = await Promise.race([new Promise(r => b.onclick = () => r(1)), bekle(5200 - i * 90)]); b.onclick = null; if (c) { Ses.deklansor(); const f = $('#flas', el); f.classList.remove('v'); void f.offsetWidth; f.classList.add('v'); if (v) { y.add(k); b.classList.add('cekti'); poz(k, 'parlak'); $('.yaz', el).textContent = 'İşte bu bir kanıt!'; Ses.dogru() } else { b.classList.add('bos'); $('.yaz', el).textContent = 'Güzel bir an, ama öğrenmeyi göstermiyor.' } await bekle(950) } else if (v) { $('.yaz', el).textContent = 'Bu bir izdi, geçip gitti…'; await bekle(300) } b.remove() } kapa(el); return y })();
}
/* ——— son ——— */
async function final() {
  const c = D.c; yer(Object.fromEntries(SIRA.map(k => [k, [KISI[k].x, isikTop(k) > 1 ? 'parlak' : 'sakin']])), 'aksam'); saat('15.00'); kamera(50);
  if (c) { await soyle('omer', 'Öğretmenim, vakti geldi mi?', 'dusunen'); Ses.cingirak(); poz('omer', 'parlak'); await soyle(null, 'Pamuk’un çıngırağı bütün okulda çınladı. Gün bitti.'); Ses.cingirak() } else { Ses.zil(); await soyle(null, 'Son zil çaldı. Gün bitti.') }
  const s = await sec('Boş sınıfta defterinizi açtınız. Yarın için ne yazarsınız?', ['Yarın daha uzun bekleyeceğim.', 'Ayşe’nin yeni sorusuyla başlayacağım.', 'Yusuf’un kardeşini soracağım.']); D.y = s; kaydet();
  await kart('ogretmen-yansitmalari', 'Dersten sonra kendine ve derse ayna tutmak. Döngü burada kapanır ve yarın sabah yeniden açılır. Adı:', ['kb2-15', 'sdb1-3', 'e3-1']);
  await soyle(null, 'Defterin arkasından bir not düştü. Nermin Öğretmen’in yazısı:'); await soyle(null, '“Bugün yaptıklarınızı bir kitaba bakarak yapmadınız. Ama her birinin kitapta bir yeri var.”');
  sus(); const H = [['08.40', 'Bütün sınıfa düşünme payı verdiniz', 'egilim'], ['09.20', '“Neden” sorusunun peşinden bahçeye çıktınız', 'kb2-8'], ['10.10', 'Yaprağı ölçütle buluşturdunuz', 'ogrenme-ciktisi'], ['11.00', 'Kuralı ve kalbi birlikte korudunuz', 'ede'], ['12.15', 'Sessiz bir çocuğun hâlini paylaştınız', 'sdb2-3'], ['13.20', 'Beş çocuğa beş ayrı yol açtınız', 'farklilastirma'], ['14.00', 'Damladan barajı gördünüz', 'sistem-dusuncesi'], ['14.40', 'Not yerine iz topladınız', 'ogrenme-kanitlari'], ['15.00', 'Kendinize ayna tuttunuz', 'ogretmen-yansitmalari']];
  const e = document.createElement('div'); e.id = 'son'; $('#oyun').append(e); SIRA.forEach(k => KISI[k].e.classList.add('yok'));
  e.innerHTML = `<h2 class="puan" style="font-size:clamp(28px,5vw,54px)">Bugün bir model yaşadınız</h2><div class="hrt">${H.map((h, i) => `<div style="animation-delay:${i * .42 / HIZ}s"><time>${h[0]}</time><span>${h[1]}</span><button type="button" style="--r:${RENK[Kid[h[2]].a]}" data-h="${h[2]}">${esc(sadeAd(Kid[h[2]]))}<small lang="en">${esc(Kid[h[2]].en.replace(/ \(.*/, ''))}</small></button></div>`).join('')}</div>`; $$('[data-h]', e).forEach(b => b.onclick = () => kartBak(b.dataset.h, b)); for (let i = 0; i < 9; i++) setTimeout(Ses.kagit, i * 420 / HIZ); await bekle(4100); await dugme('Bunun adı ne?', e);
  e.style.visibility = 'hidden'; await kart('model', 'Dokuz parça, tek gün, tek örgü. Birini çekseniz öteki sökülürdü. Bütününün adı:', ['maarif', 'yetkin-erdemli', 'profil', 'orgu', 'butuncul', 'ortak-metin']); e.style.visibility = '';
  const Z = { kerem: ['Yarın ilk parmak onun.', 'Dudakları kıpırdıyor. Az kaldı.', 'Cevabı hâlâ masanın altında.'], ayse: ['Kışın gölgesini ölçmek için takvim yapmış.', 'Soruyor, ama önce etrafına bakıyor.', 'Bugün soru sormadı.'], omer: ['Yarın herkese Pamuk’u anlatacak.', 'Artık camdan değil, sınıftan yana oturuyor.', 'Hâlâ dağlara bakıyor.'], zeynep: ['Kimsenin görmediğini aramayı sevdi.', 'Hızlı. Derine inmeyi öğreniyor.', 'Yine ilk o bitirdi. Yine sıkıldı.'], yusuf: ['Ödevi kendinin. Başı dik.', 'Sözünü tutacak gibi.', 'Gözlerini hâlâ kaçırıyor.'] };
  const T = isikHep(); D.r = Math.max(D.r || 0, T); D.bit = 1; D.m = SAHNE.length - 1; D.s = SAHNE.length; kaydet(); sayac('gun-bitti', T); T > 9 ? Ses.isik() : Ses.kagit();
  e.innerHTML = `<h2 class="puan">${T} / 15 ışık</h2><div class="karne">${SIRA.map(k => { const n = isikTop(k); return `<div><img src="img/${k}-${n > 1 ? 3 : n ? 2 : 1}.webp" alt=""><h3>${KISI[k].ad}</h3><p class="nk" aria-label="${n} ışık">${'●'.repeat(n)}<span style="opacity:.25">${'●'.repeat(3 - n)}</span></p><p>${Z[k][n === 3 ? 0 : n ? 1 : 2]}</p></div>` }).join('')}</div><p class="yaz">${T === 15 ? 'Beşinin de ışığını yaktınız. 5-B sizi unutmaz.' : T > 9 ? 'Nermin Öğretmen yarın sınıfı zor tanıyacak.' : 'Her gün yeni bir zil çalar. Yarın bir daha.'}</p><div class="sg"><button type="button" class="ana" data-b="yeni">Günü yeniden yaşa</button><button type="button" class="ana s" data-b="seksek">Seksek oyna</button><button type="button" class="ana y" data-b="resim">Sınıf fotoğrafı</button></div><p style="color:#fff"><a href="/ilmek/" style="color:#fff">Derinleşmek isteyene: ders kitabı</a></p>`; e.scrollTop = 0;
  $('[data-b=yeni]', e).onclick = () => { D = { ...D, s: 0, i: {}, c: 0 }; kaydet(); yuzYaz(); e.remove(); oyna(0) }; $('[data-b=seksek]', e).onclick = () => { e.remove(); seksek() }; $('[data-b=resim]', e).onclick = () => fotograf(T);
}
async function fotograf(T) {
  const c = document.createElement('canvas'), x = c.getContext('2d'), yuk = s => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.src = s }); c.width = 1200; c.height = 1200; const b = await yuk('img/aksam.webp'), o = Math.max(1200 / b.width, 1200 / b.height); x.drawImage(b, (1200 - b.width * o) * .55, 1200 - b.height * o, b.width * o, b.height * o); const g = x.createLinearGradient(0, 0, 0, 520); g.addColorStop(0, 'rgba(20,35,45,.72)'); g.addColorStop(1, 'rgba(20,35,45,0)'); x.fillStyle = g; x.fillRect(0, 0, 1200, 520);
  for (const [n, k] of ['ayse', 'kerem', 'yusuf', 'zeynep', 'omer'].entries()) { const p = isikTop(k) > 1 ? 3 : isikTop(k) ? 2 : 1, i = await yuk(`img/${k}-${p}.webp`), h = (n > 2 ? 455 : 640) * OLCU[k][p - 1][0], w = i.width * h / i.height, cx = [600, 190, 1010, 400, 800][n]; x.shadowColor = 'rgba(0,0,0,.4)'; x.shadowBlur = 18; x.drawImage(i, cx - w * OLCU[k][p - 1][1], 1200 - h, w, h) }
  x.shadowBlur = 20; x.textAlign = 'center'; x.fillStyle = '#fff'; x.font = '800 128px GS'; x.fillText('Zil Çaldı', 600, 158); x.font = '700 50px GS'; x.fillText(`5-B’de bir gün: ${T} / 15 ışık`, 600, 232); x.font = '700 34px GS'; x.fillText('raufenc.com/zil', 600, 288);
  c.toBlob(async bl => { const f = new File([bl], 'zil-caldi.jpg', { type: 'image/jpeg' }); try { if (navigator.canShare?.({ files: [f] }) && matchMedia('(pointer:coarse)').matches) return await navigator.share({ files: [f] }) } catch (e) { if (e.name === 'AbortError') return } const a = document.createElement('a'); a.href = URL.createObjectURL(bl); a.download = f.name; a.click() }, 'image/jpeg', .9); sayac('fotograf');
}
/* ——— akış ——— */
async function oyna(n = 0) {
  $('#giris')?.remove(); $('#ust').classList.remove('gizli'); yuzYaz(); kartEkle([]); if (n === 0) await acilis(); n = Math.max(0, n); // -1: açılış konuşması olmadan ilk sahne
  for (; n < SAHNE.length; n++) { const s = SAHNE[n]; D.s = n; D.m = Math.max(D.m || 0, n); kaydet(); await perde(s.ad, `${s.saat} · ${s.alt}`, s.r, s.r2, () => { saat(s.saat); if (n % 2 === 0) Ses.zil() }); await s.f(); sayac('sahne', n + 1) }
  await perde('Son zil', '15.00', '#c9702f', '#3c4f6d', () => saat('15.00')); await final();
}
async function acilis() {
  saat('08.30'); await perde('Zil çaldı', '08.30', '#1f4f43', '#f5b62e', () => { Ses.zil(); yer({}, 'sinif') }); kamera(50);
  await soyle(null, 'Masada bir not var: “Kıymetli meslektaşım, bugün yokum. 5-B size emanet. Nermin.”'); await soyle(null, '“Size notlarını değil, birer cümlelerini bırakıyorum.”');
  for (const [k, m, p] of [['kerem', 'Her şeyi bilir. Parmak kaldırmaz.', 'sakin'], ['ayse', 'Soru sorar. Sonra bir soru daha.', 'parlak'], ['omer', 'Üç haftadır burada. Pek konuşmadı.', 'sakin'], ['zeynep', 'Herkesten önce bitirir. Sonra canı sıkılır.', 'sonuk'], ['yusuf', 'Bugün gözünüze bakmayabilir.', 'dusunen']]) { const e = KISI[k].e; e.style.left = KISI[k].x + '%'; KISI[k].sx = KISI[k].x; e.classList.remove('yok'); poz(k, p); kamera(KISI[k].x); Ses.hop(); await soyle(null, `${KISI[k].ad}: “${m}”`) }
  kamera(50); await soyle(null, '“Her birinin içinde bir ışık var. Akşam ziline kadar yakabilir misiniz?”');
}
