#!/usr/bin/env node
// İlmek İlmek Maarif üreteci: node scripts/ilmek/kur.mjs  →  ilmek/index.html, ilmek/sozluk/, ilmek/tekrar/, ilmek/veri.js
import { writeFileSync, mkdirSync, readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import a from './kavramlar-1.mjs'; import b from './kavramlar-2.mjs'; import * as HAM from './duraklar.mjs';
const tir = (x, i) => typeof x === 'string' ? (/^https?:/.test(x) ? x : x.replace(/"([^"]*)"/g, i ? '‘$1’' : '“$1”').replace(/'/g, '’')) : Array.isArray(x) ? x.map(y => tir(y)) : x && typeof x === 'object' ? Object.fromEntries(Object.entries(x).map(([k, y]) => [k, k === 'r' ? uc(tir(y, 1)) : tir(y)])) : x;
const uc = r => (/^[a-zçğıöşü]/.test(r) ? '… ' : '') + r + (/[.!?”’]$/.test(r) ? '' : ' …'); // cümle ortasından alıntı
const H = Object.fromEntries(Object.entries(HAM).map(([k, x]) => [k, tir(x)])), D = H;
const K = tir([...a, ...b]), Kid = Object.fromEntries(K.map(k => [k.id, k]));
const O = new URL('../../ilmek/', import.meta.url).pathname;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const AILE = { temel: 'Temel yaklaşım ve insan anlayışı', profil: 'Öğrenci profili', bilgi: 'Bilgi: içerik çerçevesi', beceri: 'Beceriler', egilim: 'Eğilimler', sdb: 'Sosyal-duygusal öğrenme', deger: 'Erdem, değer, eylem', okur: 'Sistem düşüncesi ve okuryazarlıklar', ders: 'Dersin içinde' };
for (const m of [D.PROFIL.map(x => x[0]), D.CIKTI.map(x => x.k), D.EYLEM.map(x => x[3]), D.DERS.map(x => x[0]), D.IMZA.map(x => x[3])].flat()) if (!Kid[m]) throw Error('kavram yok: ' + m);
const veri = 'window.ILMEK=' + JSON.stringify({ K, AILE, ...D }) + ';';
writeFileSync(O + 'veri.js', veri);
const sur = f => createHash('sha1').update(readFileSync(O + f)).digest('hex').slice(0, 8);
const v = Object.fromEntries(['stil.css', 'veri.js', 'ilmek.js', 'yolculuk.js', 'tekrar.js'].map(f => [f, `/ilmek/${f}?v=${sur(f)}`]));
const kv = (id, t) => { if (!Kid[id]) throw Error('kavram yok: ' + id); return `<a class="kv" data-k="${id}" href="/ilmek/sozluk/#${id}">${t || Kid[id].ad}</a>` };
const KAYNAK = 'https://mufredat.meb.gov.tr/Dosyalar/2026121118172-ortakmetin.pdf';

const sayfa = ({ yol, bas, ac, ekHead = '', govde, betik = [], simdi }) => `<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${bas}</title>
<meta name="description" content="${ac}">
<link rel="canonical" href="https://raufenc.com/ilmek/${yol}">
<meta name="theme-color" content="#6d1210">
<meta property="og:type" content="website"><meta property="og:locale" content="tr_TR"><meta property="og:site_name" content="Rauf Enç">
<meta property="og:url" content="https://raufenc.com/ilmek/${yol}">
<meta property="og:title" content="${bas}"><meta property="og:description" content="${ac}">
<meta property="og:image" content="https://raufenc.com/ilmek/img/paylas.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/png" href="/ilmek/img/ikon.png"><link rel="apple-touch-icon" href="/ilmek/img/ikon.png">
<link rel="preload" href="/ilmek/font/pz-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${v['stil.css']}">
${ekHead}<script defer src="/lib/sayac.js"></script>
<script defer src="/_vercel/insights/script.js"></script>
</head>
<body>
<header class="ust"><a class="ev" href="/">raufenç</a><a class="ad" href="/ilmek/">İlmek <span>İlmek Maarif</span></a>
<nav aria-label="Bölümler">${[['', 'Yolculuk'], ['sozluk/', 'Sözlük'], ['tekrar/', 'Tekrar']].map(([h, t]) => `<a href="/ilmek/${h}"${h === simdi ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav>
<a class="say" href="/ilmek/#kilim" aria-label="Kilimim"><canvas aria-hidden="true"></canvas><b>0</b><i style="font-style:normal">ilmek</i></a></header>
<main>
${govde}
</main>
<footer class="ayak"><div class="w">
<div><h3>Kaynak</h3><p>Tanımların tamamı Millî Eğitim Bakanlığının <a href="${KAYNAK}" rel="noopener">Türkiye Yüzyılı Maarif Modeli Öğretim Programları Ortak Metni (2025)</a> belgesinden, sayfa numarasıyla alınmıştır. Sade anlatımlar, örnekler ve karşılaştırmalar bu site için yazılmıştır.</p><p>Bu sayfa bağımsız bir öğrenme çalışmasıdır; Bakanlığın resmî yayını değildir.</p></div>
<div><h3>Dünya kaynakları</h3><ul>${D.DUNYA.map(d => `<li><a href="${d.u}" rel="noopener">${d.ad}: ${d.belge}</a></li>`).join('')}<li><a href="https://eurydice.eacea.ec.europa.eu/news/turkiye-new-holistic-skills-based-curriculum-framework" rel="noopener">Eurydice: Century of Türkiye Education Model</a></li></ul></div>
<div><h3>Hazırlayan</h3><p><a href="/">Rauf Enç</a>. Ücretsiz, üyeliksiz, reklamsız. İlerlemeniz yalnız kendi cihazınızda saklanır.</p><p>Okumak yerine yaşamak isteyene: <a href="/zil/">Zil Çaldı</a>, aynı kavramlarla kurulmuş hikâyeli oyun.</p><p><a href="/maarif/">Maarif Modeli platformu</a> · <a href="/kok-atlasi/">Kök Atlası</a></p></div>
</div></footer>
<script src="${v['veri.js']}"></script>
<script src="${v['ilmek.js']}"></script>
${betik.map(x => `<script src="${v[x]}"></script>`).join('\n')}
</body>
</html>
`;
const bant = (id, ad) => `<canvas class="bant" data-b="${id}" role="img" aria-label="Kilim şeridi: ${ad}"></canvas>`;
const dugum = id => `<section class="dugum" data-s="${id}" aria-label="Düğüm soruları"></section>`;
const res = (f, w, h, alt) => `<div class="yakin"><img class="res" src="/ilmek/img/${f}.webp" width="${w}" height="${h}" alt="${alt}" loading="lazy" decoding="async"></div>`;
const yildiz = r => `<svg viewBox="0 0 60 60" aria-hidden="true"><path d="M30 2 38.2 10.2H49.8V21.8L58 30 49.8 38.2V49.8H38.2L30 58 21.8 49.8H10.2V38.2L2 30 10.2 21.8V10.2H21.8Z" fill="${r}"/><path d="M30 17 43 30 30 43 17 30Z" fill="#1b2a52"/><path d="M30 24 36 30 30 36 24 30Z" fill="#efe8da"/></svg>`;

const yolculuk = `
<section class="s kapak">
<picture class="orer"><source media="(max-width:860px)" srcset="/ilmek/img/mobil.webp"><img src="/ilmek/img/hero.webp" width="2200" height="1244" alt="Halı tezgâhının başında ilmek atan bir nine ile küçük torunu; tezgâhta kökler, çözgü iplerinin ardında gün doğumu" fetchpriority="high"></picture><div class="mekik"></div>
<div class="ic"><h1>İlmek İlmek Maarif</h1>
<p class="g">Türkiye Yüzyılı Maarif Modeli’nin Ortak Metni, ${K.length} kavramıyla ve dünyadaki karşılıklarıyla. Her kavramda bir ilmek atın; sonunda kendi kiliminiz çıksın.</p>
<div class="sira"><a class="dg" href="#altiip" data-sayac="basla">Tezgâhın başına geç</a></div></div>
</section>

<section class="s civit" id="altiip"><div class="w">
<div class="bas"><h2>Önce bir nefeste: altı ip</h2><p class="g">Ortak Metin 158 sayfadır. Özü ise altı ipin birbirinden geçmesidir. İpleri sırayla çekin, cümle tamamlansın.</p></div>
<div class="iki sol"><div>${res('dugum', 1400, 930, 'Kırmızı, çivit mavisi, sarı ve yeşil ipin çözgüler üzerinde tek düğümde birleşmesi')}</div>
<p class="cumle" id="cumle"><span>Ruh ve bedenden oluşan insanı merkeze al.</span> <span>Ona sağlam bilgi ver.</span> <span>Bilgiyi adım adım beceriye bağla.</span> <span>İçindeki isteği uyandır.</span> <span>Hepsini değerlerle, kalp terbiyesiyle ve hayat okuryazarlığıyla doku.</span> <span>Yaşayarak öğret, izine bak, dönüp kendini düzelt.</span></p></div>
<div class="ipler" id="ipler">${[['temel', 'İnsan', 'Kim için?'], ['bilgi', 'Bilgi', 'Ne bilecek?'], ['beceri', 'Beceri', 'Ne yapabilecek?'], ['egilim', 'Eğilim', 'Niçin yapmak isteyecek?'], ['deger', 'Değer', 'Nasıl bir insan olarak?'], ['ders', 'Ders', 'Nerede yaşanacak?']].map(([r, t, s]) => `<button type="button" aria-pressed="false"><i style="--r:var(--t-${r})"></i><b>${t}</b><small>${s}</small></button>`).join('')}</div>
<p class="g" style="margin-top:34px" id="altison">Altı ip düğümlenince karşımıza modelin nihaî hedefi çıkar: ${kv('yetkin-erdemli', 'yetkin ve erdemli insan')}. Aşağıda her ipi tek tek elimize alacağız. Noktalı altı çizili her kelimeye dokunabilirsiniz; tanımı, örneği ve İngilizcesi açılır.</p>
</div></section>

${bant('kok', 'su yolu')}
<section class="s ceviz" id="kok"><div class="w">
<div class="iki"><div class="bas"><h2>Kelimenin kökü: tanımak</h2>
<p class="g">Kök boya, toprağın altındaki kökten elde edilir. Kelimelerin rengi de kökünden gelir. ${kv('maarif')} kelimesinin kökünde üç harf vardır ve bu üç harf “tanımak” der.</p><div class="harf" lang="ar" aria-label="ayn, ra, fe">ع ر ف</div></div>
${res('kok', 1500, 996, 'Toprak altındaki tek kökten çıkan renk renk ipler, askıda kuruyan yün çileleri ve bakır boya kazanları')}</div>
<div class="kokler" id="kokler">${D.KOK.map((k, i) => `<button type="button" aria-pressed="${i === 7}"><b>${k[0]}</b><small>${k[1]}</small></button>`).join('')}</div>
<p class="g" id="kokbilgi" style="min-height:3.2em;padding-top:20px" aria-live="polite">${D.KOK[7][2]}</p>
<div class="iki" style="align-items:start;margin-top:30px"><div><h3>Biz ne deriz?</h3><p style="margin-top:12px">Devletimiz bu işin dairesini 1857’de kurarken adına “Maârif-i Umûmiyye Nezâreti” dedi. Ecdadımız öğretimi değil, tanıtmayı ve olgunlaştırmayı ad olarak seçti. Model bu adı bugüne taşır: <em>maarif</em>.</p></div>
<div><h3>Dünya ne der?</h3><p style="margin-top:12px">İngilizcedeki <span lang="en">education</span>, Latince “yetiştirmek” (educare) fiiline dayanır; “içeriden dışarı çıkarmak” (educere) fiiliyle de akrabadır. Almancada bir de Bildung vardır: bilgiyle birlikte kişiliğin yoğrulması. Maarife en yakın komşu odur.</p></div></div>
<p style="margin-top:20px">Bütün programların dayandığı belgeye ${kv('ortak-metin')}, başlığındaki söze de ${kv('koklerden')} denir.</p>
${dugum('kok')}</div></section>

${bant('insan', 'yıldız')}
<section class="s civit" id="insan"><div class="w">
<div class="bas"><h2>Model dört büyük soruyla başlar</h2><p class="g">Birçok çerçeve doğrudan beceri listesine geçer. Ortak Metin önce durur ve sorar: İnsan nedir? Bilgi neye yarar? Nereden gelip nereye gidiyoruz? İyi ve güzel nedir? Yabancı görünen dört kelime, bu dört sorunun adıdır.</p></div>
<div class="dort" role="tablist" aria-label="Dört bütünlük" id="dort">${[['ontolojik', 'İnsan nedir?', 'Çınar: kökü ve dalları birbirine denk büyük bir ağaç'], ['epistemolojik', 'Bilgi neye yarar?', 'Rahledeki kitaptan yükselen iplerin kandil alevine dönüşmesi'], ['zamansal', 'Nereden nereye?', 'Bir ucu eski taş, öteki ucu yeni yapı olan tek kemerli köprü'], ['aksiyolojik', 'İyi ve güzel nedir?', 'Bir kefesinde kalp, öteki kefesinde lale ve karanfil bulunan terazi']].map(([id, s, alt], i) => `<button type="button" role="tab" aria-selected="${!i}" data-d="${id}"><img src="/ilmek/img/${id}.webp" width="900" height="900" alt="${alt}" loading="lazy"><span>${s}<small>${Kid[id].ad}</small></span></button>`).join('')}</div>
<div class="acik" id="dortbilgi" aria-live="polite"></div>
<div class="ucselim"><div><h3>Aklıselim</h3><p>Öfkenin ve gürültünün bulandıramadığı ${kv('akliselim', 'sağlam akıl')}.<br><em lang="en">sound reason</em></p></div><div><h3>Kalbiselim</h3><p>Kinden ve kibirden arınmış ${kv('kalbiselim', 'temiz kalp')}.<br><em lang="en">a sound heart</em></p></div><div><h3>Zevkiselim</h3><p>Güzeli ve ölçüyü sezen ${kv('zevkiselim', 'ince beğeni')}.<br><em lang="en">refined taste</em></p></div></div>
<div class="iki terazi" id="terazi"><div><h3 style="margin-bottom:10px">Beş terazi</h3><p>Bu üç selim, beş dengenin üstünde durur (s. 4). Bir çift seçin, teraziyi elinizle ayarlayın.</p><div class="sira" role="group" aria-label="Denge çiftleri">${D.DENGE.map((d, i) => `<button type="button" class="cip" aria-pressed="${!i}">${d[0]} ve ${d[1]}</button>`).join('')}</div></div>
<div><svg viewBox="0 0 400 210" aria-hidden="true"><path d="M200 30V190M150 192H250" stroke="#e5ad2f" stroke-width="9" stroke-linecap="round"/><g id="kol"><path d="M60 50H340" stroke="#e5ad2f" stroke-width="8" stroke-linecap="round"/><circle cx="200" cy="50" r="12" fill="#a8231d" stroke="#e5ad2f" stroke-width="4"/></g><g id="kefe1"><path d="M0 0-38 70H38Z" fill="none" stroke="#efe8da" stroke-width="2"/><path d="M-48 70H48Q36 100 0 100T-48 70Z" fill="#e5ad2f"/></g><g id="kefe2"><path d="M0 0-38 70H38Z" fill="none" stroke="#efe8da" stroke-width="2"/><path d="M-48 70H48Q36 100 0 100T-48 70Z" fill="#e5ad2f"/></g></svg>
<div class="uc"><span></span><span></span></div><input type="range" id="tr" min="-100" max="100" value="-70" aria-label="Denge"><output for="tr" aria-live="polite"></output></div></div>
${dugum('insan')}</div></section>

${bant('profil', 'koçboynuzu')}
<section class="s" id="profil"><div class="w">
<div class="bas"><h2>Ortadaki insan</h2><p class="g">${kv('yetkinlik', 'Yetkinlik')}, işini bilmektir. ${kv('erdem', 'Erdem')}, iyi insan olmaktır. Çevrelerinde on özellik döner. Yapraklara dokunun.</p></div>
<div class="iki sol cifte"><div><div id="profilbilgi" aria-live="polite"></div>
<button type="button" class="cip" id="ibdugme" aria-pressed="false">IB öğrenci profiliyle karşılaştır</button><p class="kucuk" id="ibnot" style="margin-top:12px" hidden>Koyu kalan altı yaprağın IB’nin on maddelik listesinde yakın bir karşılığı vardır. Sarı yanan dört yaprak bizim listemizde kendi başına ana başlıktır. Eşleştirme bu siteye aittir.</p></div>
<div class="carkkap"><svg class="cark" id="cark" viewBox="-310 -310 620 620" role="group" aria-label="Öğrenci profili"></svg></div></div>
${dugum('profil')}</div></section>

${bant('beceri', 'tarak')}
<section class="s" id="beceri" style="--z:#7a1512"><div class="w">
<div class="iki"><div class="bas"><h2>Bilgi beceriye bağlanınca</h2><p class="g">Testereyi tahtasız öğrenemezsiniz; tahta da testeresiz masaya dönüşmez. ${kv('icerik', 'İçerik')} tahtadır, ${kv('kavramsal-beceri', 'beceri')} testeredir. İkisi bağlandığında ${kv('ogrenme-ciktisi', 'öğrenme çıktısı')} doğar. İngilizcesi: <em lang="en">learning outcome</em>.</p></div>
${res('alet', 1400, 930, 'Halı ustasının aletleri: kirman, kirkit, makas, mekik ve adım adım tamamlanan bir dokuma')}</div>
<div class="tez" style="margin-top:44px" id="tezgah"><div><h3 style="margin-bottom:20px">Kendi çıktını doku</h3><h4>Bilgi ipini seç</h4><div class="sira" data-t="konu">${D.KONU.map((k, i) => `<button type="button" class="cip" aria-pressed="${!i}">${k.n}</button>`).join('')}</div><h4>Beceri ipini seç</h4><div class="sira" data-t="bec">${D.CIKTI.map((k, i) => `<button type="button" class="cip" aria-pressed="${!i}">${k.ad}</button>`).join('')}</div></div>
<div><div class="kagit" aria-live="polite"><p class="cik"></p><ol></ol></div><p class="kucuk" style="margin-top:14px">Örnek cümleler bu site için, metindeki yazım kuralına göre kuruldu; programlardaki resmî çıktılar değildir.</p></div></div>
<div style="margin-top:70px"><h3 style="margin-bottom:12px">Düşünmenin yirmi üç hamlesi</h3><p>“Düşün!” demek kolaydır. Model, nasıl düşünüleceğini ${kv('surec-bileseni', 'süreç bileşenleriyle')} basamak basamak gösterir. Yirmi ${kv('kb2', 'bütünleşik beceri')} ve sarıyla işaretli üç ${kv('kb3', 'üst düzey beceri')}: birine dokunun, basamakları açılsın.</p>
<div class="yirmi">${K.filter(k => /^KB[23]\./.test(k.kod || '')).map(k => `<button type="button" data-k="${k.id}"${k.kod.startsWith('KB3') ? ' class="ust3"' : ''}>${k.ad}<small lang="en">${k.en.replace(/ \(.*/, '')}</small></button>`).join('')}</div></div>
<div class="iki" style="align-items:start" id="siralama"><div><h3>Basamakları sırala</h3><p style="margin-top:12px">Basamaklar karıştı. Doğru sırayla dokunun.</p><p class="g"><strong></strong></p><button type="button" class="cip">Başka beceri</button></div><div class="siralama" aria-live="polite"></div></div>
<p style="margin-top:44px">Her dersin kendi ustalığı da vardır: ${['tab', 'mab', 'fbab', 'sbab', 'sab', 'beosab', 'btyab', 'tsrmab', 'dab', 'ydab'].map(i => kv(i, Kid[i].ad.replace(' alan becerileri', ''))).join(', ')}. Bunlara ${kv('alan-becerisi', 'alan becerileri')} denir. İngilizcesi: <em lang="en">domain skills</em>.</p>
${dugum('beceri')}</div></section>

${bant('egilim', 'baklava')}
<section class="s civit" id="egilim" style="--z:var(--civit2)"><div class="w">
<div class="iki"><div class="bas"><h2>Kibrit var. Peki kim çakacak?</h2><p class="g">Okumayı bilen çoktur, kitabı eline alan azdır. Aradaki farkın adı ${kv('egilim', 'eğilim')}dir. Beceri kibrittir; eğilim onu çakan eldir. İngilizcesi: <em lang="en">dispositions</em>.</p>
<p class="alinti">“Öğrenmenin niteliği açısından becerileri tetikleyici, eğitimin niteliği açısından değerleri besleyici …”<cite>Ortak Metin, s. 22</cite></p></div>
${res('kandil', 1500, 996, 'Gece, elindeki çırayla sıra sıra kandilleri yakan bir çocuk; kandilleri birbirine bağlayan sarı ip')}</div>
<p class="g" style="margin:48px 0 26px">Yirmi bir kandil, yirmi bir eğilim. Hepsini yakın.</p>
<div class="kandiller" id="kandiller">${[['e1', 'Kendine dönük'], ['e2', 'İnsanlara dönük'], ['e3', 'Düşünmeye dönük']].map(([g, t]) => `<div><h3>${Kid[g].ad}<small>${t}</small></h3><div class="kandil">${K.filter(k => k.a === 'egilim' && k.id.startsWith(g + '-')).map(k => `<button type="button" data-e="${k.id}" aria-pressed="false"><svg viewBox="0 0 44 58" aria-hidden="true"><path d="M22 0V9" stroke="#b98a5a" stroke-width="2"/><path class="cam" d="M12 10H32L29 22Q40 28 40 38 40 54 22 54 4 54 4 38 4 28 15 22Z" stroke-width="2"/><path class="alev" d="M22 20Q31 32 27 39 24 44 20 43 14 41 16 34 17 29 22 20Z" fill="#ffd671"/></svg>${k.ad.replace(/ \(.*\)/, '')}</button>`).join('')}</div></div>`).join('')}</div>
<div class="kandilbilgi" id="kandilbilgi" aria-live="polite"><p class="g">Bir kandile dokunun.</p></div>
${dugum('egilim')}</div></section>

${bant('kalp', 'elibelinde')}
<section class="s erguvan" id="kalp"><div class="w">
<div class="iki"><div class="bas"><h2>Her dersin içinden geçen üç ip</h2><p class="g">Haftalık programda “dürüstlük” diye bir saat yoktur. Dürüstlük, deney sonucunu değiştirmeden yazarken öğrenilir. Modelin bu gizli iplerine ${kv('programlar-arasi', 'programlar arası bileşenler')} denir. İlki kalbin ve insan ilişkilerinin ipidir: ${kv('sdob', 'sosyal-duygusal öğrenme')}.</p></div>
${res('halka', 1400, 930, 'Kilimin üstünde halka olmuş dokuz çocuk; ellerindeki ipler ortada bir yıldız oluşturuyor')}</div>
<div class="dokuz" id="dokuz" style="margin-top:44px">${[['sdb1', 'İçe bakan'], ['sdb2', 'Dışa bakan'], ['sdb3', 'İkisinin kesiştiği']].map(([g, t]) => `<div><h3>${Kid[g].ad}</h3><p class="kucuk">${t}</p>${K.filter(k => k.id.startsWith(g + '-')).map(k => `<button type="button" data-k="${k.id}" data-c="${({ 'sdb1-1': 'Self-awareness', 'sdb1-2': 'Self-management', 'sdb2-1': 'Relationship skills', 'sdb2-2': 'Relationship skills', 'sdb2-3': 'Social awareness', 'sdb3-3': 'Responsible decision-making' })[k.id] || ''}">${k.ad.replace(/ \((.*)\)/, '')}<small lang="en">${k.en}</small></button>`).join('')}</div>`).join('')}</div>
<div class="iki" style="margin-top:28px;align-items:start"><div><button type="button" class="cip" id="caseldugme" aria-pressed="false">CASEL beşlisiyle eşleştir</button><p class="kucuk" id="caselnot" style="margin-top:12px" hidden>Açık renkliler dünyada en çok kullanılan CASEL çerçevesiyle buluşur. Sarı yananlar bizde ayrıca tanımlanır: kendine uyarlama, uyum ve esneklik. Eşleştirme bu siteye aittir.</p></div>
<p class="alinti">“… başkalarının bakış açılarını anlama ve onlarla hemhâl olmayı ifade eder.”<cite>Sosyal farkındalığın tarifi, s. 127. “Hemhâl olmak”, hâlini paylaşmak demektir. Hiçbir çeviri bu sıcaklığı tam taşımaz.</cite></p></div>
${dugum('kalp')}</div></section>

${bant('deger', 'hayat ağacı')}
<section class="s yaprak" id="deger"><div class="w">
<div class="iki"><div class="bas"><h2>Küçük bir iyilik nereye varır?</h2><p class="g">Model değerleri duvara asmaz, davranışa indirir. Metnin sözüyle: eylemlerden değerlere, değerlerden erdemli insana, oradan huzurlu aileye, topluma ve yaşanabilir çevreye. Adı ${kv('ede', 'Erdem-Değer-Eylem Çerçevesi')}dir. İngilizcesi: <em lang="en">Virtue-Value-Action Framework</em>.</p></div>
${res('cevre', 1500, 996, 'İç içe üç halka: fidan diken çocuk, asma altında kalabalık aile sofrası, dere boyunda tertemiz bir vadi')}</div>
<div class="iki" style="margin-top:54px" id="eylem"><div><h3 style="margin-bottom:16px">Bugün hangisini yaptınız?</h3><div class="sira">${D.EYLEM.map((e, i) => `<button type="button" class="cip" aria-pressed="${!i}">${e[0]}</button>`).join('')}</div><div class="adim3" aria-live="polite"></div></div>
<svg class="halka" id="halkasvg" viewBox="0 0 640 640" aria-label="Erdem-Değer-Eylem halkaları"></svg></div>
<p>Yirmi değerin hepsi: ${K.filter(k => /^D\d/.test(k.kod || '')).map(k => kv(k.id, k.ad.replace(' (değer)', ''))).join(', ')}.</p>
${dugum('deger')}</div></section>

${bant('okur', 'su yolu')}
<section class="s turkuaz" id="okur"><div class="w">
<div class="iki"><div class="bas"><h2>Bir ağaç kesilince şehirde ne olur?</h2><p class="g">${kv('sistem-dusuncesi')} parçaları, aralarındaki bağı ve gayeyi birlikte görmektir. Model, dokuz okuryazarlığı ayrı ayrı saymak yerine bu düşüncenin içinde toplar. İngilizcesi: <em lang="en">systems thinking</em>.</p></div>
${res('sistem', 1500, 996, 'Dağdan denize uzanan bir vadi; kar, dere, değirmen, tarla, şehir ve bulutları birbirine bağlayan turkuaz ip')}</div>
<div class="iki sis" id="sis" style="margin-top:54px"><div><h3 style="margin-bottom:12px">Vadinin ipini çekin</h3><label for="agac"><strong>Kesilen ağaç</strong></label><input type="range" id="agac" min="0" max="100" value="0"><div class="duzey"><span class="ac">Farkındalık</span><span>İşlevsellik</span><span>Eylemsellik</span></div><p id="sissoz" style="min-height:6.5em" aria-live="polite"></p><div class="sira"><button type="button" class="cip" data-o="fidan" aria-pressed="false">Fidan dikelim</button><button type="button" class="cip" data-o="damla" aria-pressed="false">Damla sulamaya geçelim</button></div><p class="kucuk" style="margin-top:14px">Temsilî bir modeldir; ilişkileri göstermek için sadeleştirilmiştir.</p></div>
<svg viewBox="0 0 600 470" role="img" aria-label="Orman, yağmur, dere, tarla ve şehir arasındaki bağlar"></svg></div>
<p style="margin-top:34px">Okuryazarlıklar üç düzeyde büyür: ${kv('uc-duzey', 'farkındalık, işlevsellik, eylemsellik')}. Dokuzu şunlardır: ${K.filter(k => /^OB\d/.test(k.kod || '')).map(k => kv(k.id, k.ad.replace(' okuryazarlığı', '').replace(' okuryazarlık', '').toLocaleLowerCase('tr'))).join(', ')}.</p>
${dugum('okur')}</div></section>

<section class="s cehri" id="ayir"><div class="w ayir">
<div class="bas"><h2>Beceri mi, eğilim mi, değer mi?</h2><p class="g">Modelin en çok karıştırılan yeri burasıdır. Çünkü aynı kelime bazen iki ipte birden geçer: ${kv('e2-2', 'sorumluluk')} hem eğilimdir hem ${kv('d16', 'değer')}. ${kv('kb3-3', 'Eleştirel düşünme')} beceridir, ${kv('e3-10', 'eleştirel bakma')} eğilim. Metin bunu örgünün bir özelliği olarak açıklar (s. 14).</p></div>
<div class="uckural"><p><b>Ne yapabiliyor?</b>Cevap adımlarla anlatılıyorsa beceridir.</p><p><b>Neye yatkın?</b>İçten gelen bir istek ve hazır oluşsa eğilimdir.</p><p><b>Neyi doğru bulup yaşıyor?</b>Kimse görmese de sürüyorsa değerdir.</p></div>
<div id="ayirt" aria-live="polite"></div></div></section>

${bant('ders', 'pıtrak')}
<section class="s yun" id="ders"><div class="w">
<div class="bas"><h2>“Gölge öğleyin niçin kısalır?”</h2><p class="g">Bunca kavram bir derste nasıl buluşur? Beşinci sınıftan bir ders hayal edelim. Yedi durak, tek soru. Her durak, modelin bir kavramıdır.</p></div>
<img class="dersres" src="/ilmek/img/sinif.webp" width="2000" height="857" alt="Aydınlık bir köy okulu sınıfı: su değirmeni yapan, kitap okuyan, bitki inceleyen ve çizim yapan öğrenciler; ipleri ortadaki küçük tezgâhta buluşuyor" loading="lazy">
<div class="adimlar" role="tablist" aria-label="Dersin adımları" id="adimlar">${D.DERS.map((d, i) => `<button type="button" role="tab" aria-selected="${!i}">${d[1]}</button>`).join('')}</div>
<div class="sahne"><div id="sahne" aria-live="polite"></div><div class="golgeler"><svg class="golge" viewBox="0 0 560 330" role="img" aria-label="Direk ve gölgesi"></svg><label for="saat"><strong>Saat <span id="saatyaz"></span></strong></label><input type="range" id="saat" min="7" max="17" step="0.25" value="8.5"></div></div>
<p>Yardımcı kavramlar: ${['gelistirici', 'performans', 'oz-akran', 'zenginlestirme', 'destekleme', 'disiplinler-arasi', 'beceriler-arasi', 'okul-temelli', 'program-disi', 'rehberlik', 'surec-detayli', 'esnek-tasarim'].map(i => kv(i)).join(', ')}.</p>
<div style="margin-top:60px"><h3 style="margin-bottom:12px">Kodların dilini çözün</h3><p>Programlardaki kodlar ilk bakışta telefon numarası gibidir. Oysa her harfin bir adresi vardır.</p><div class="sira" id="kodsec">${D.KOD.map((k, i) => `<button type="button" class="cip" aria-pressed="${!i}">${k[0]}</button>`).join('')}</div><div id="kodgoster" aria-live="polite"></div></div>
${dugum('ders')}</div></section>

${bant('dunya', 'yıldız')}
<div class="yakin"><img class="genis" src="/ilmek/img/dunya.webp" width="2000" height="857" alt="Gün batımında yan yana asılmış dünya dokumaları; ortada hayat ağaçlı büyük bir Anadolu halısı" loading="lazy"></div>
<section class="s civit" id="dunya"><div class="w">
<div class="bas"><h2>Dünya da dokuyor</h2><p class="g">Her milletin kendi deseni vardır. Başkasının dokumasına hürmetle bakan, kendi desenini daha iyi görür. Bir komşu seçin.</p></div>
<div class="sira" role="tablist" aria-label="Dünya çerçeveleri" id="ulkeler">${D.DUNYA.map((d, i) => `<button type="button" role="tab" class="cip" aria-selected="${!i}">${d.ad}</button>`).join('')}</div><div id="ulke" aria-live="polite"></div>
<div style="margin-top:84px"><h2 style="font-size:clamp(32px,4.4vw,54px)">Bizim imzamız</h2><p class="g" style="margin-top:16px">Selçuklu yıldızının sekiz köşesi gibi, modelin kendine has sekiz köşesi.</p>
<div class="imza">${D.IMZA.map((m, i) => `<a data-k="${m[3]}" href="/ilmek/sozluk/#${m[3]}">${yildiz(['#a8231d', '#e5ad2f', '#1f8490', '#6b8350'][i % 4])}<h3>${m[0]}</h3><p>${m[1]} <small>(${m[2]})</small></p></a>`).join('')}</div>
<p class="alinti" style="margin-top:56px" lang="en">“It establishes a holistic, student-centred and skills-based framework integrating knowledge, competences, values and dispositions.”<cite lang="tr">Avrupa Birliği’nin eğitim bilgi ağı Eurydice, modeli 7 Nisan 2026’da şöyle tanıttı: bilgiyi, yetkinlikleri, değerleri ve eğilimleri birleştiren bütüncül bir çerçeve.</cite></p></div>
${dugum('dunya')}</div></section>

<div class="yakin"><img class="genis" src="/ilmek/img/son.webp" width="2200" height="943" alt="Gün doğumuna doğru yol gibi açılan halının üstünde el ele yürüyen nine ile torunu ve önlerinde koşan çocuklar" loading="lazy"></div>
<section class="s" id="kilim"><div class="w kilimkap"><div><h2>Sizin kiliminiz</h2><p class="g" id="kilimsoz" style="margin-top:20px"></p><p>Ortadaki on şerit yolculuğun on durağıdır; düğüm sorularını çözdükçe dokunur. Kenar suyu ise <a href="/ilmek/tekrar/">Tekrar</a> bölümünde aklınızda tuttuğunuz her kavramla uzar. ${K.length} kavram bittiğinde çerçeve kapanır.</p>
<div class="sira" style="margin-top:24px"><a class="dg" href="/ilmek/tekrar/">Kenar suyunu doku</a><button type="button" class="dg sade" id="indir">Resmini indir</button></div>
<h3 style="margin-top:52px">Bir dakikada anlatın</h3><p style="margin-top:12px">Birine anlatabiliyorsanız öğrenmişsinizdir. Şu altı soruya kâğıda bakmadan cevap verin:</p><ol style="padding-left:1.2em;margin:0;max-width:60ch"><li>Maarif ile eğitim arasındaki ince fark nedir?</li><li>Model hangi dört soruyla başlar?</li><li>Bir öğrenme çıktısı nasıl doğar?</li><li>Eğilim olmadan beceriye ne olur?</li><li>Küçük bir eylem nasıl erdeme dönüşür?</li><li>Dünyadaki çerçevelerden bizi ayıran nedir?</li></ol></div>
<canvas id="buyuk" width="688" height="1240" role="img" aria-label="Öğrendikçe dokunan kiliminiz"></canvas></div></section>`;
mkdirSync(O + 'sozluk', { recursive: true }); mkdirSync(O + 'tekrar', { recursive: true });
const acik = 'Türkiye Yüzyılı Maarif Modeli Ortak Metni’ni kavram kavram, etkileşimli öğreten ücretsiz site. Resmî tanım, sade anlatım, hayattan örnek, İngilizcesi ve dünyadaki benzerleri.';
writeFileSync(O + 'index.html', sayfa({ yol: '', simdi: '', bas: 'İlmek İlmek Maarif: Maarif Modeli Ortak Metni, kavram kavram', ac: acik, govde: yolculuk, betik: ['yolculuk.js'],
  ekHead: `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'LearningResource', name: 'İlmek İlmek Maarif', url: 'https://raufenc.com/ilmek/', inLanguage: 'tr', isAccessibleForFree: true, description: acik, learningResourceType: 'Interactive', author: { '@type': 'Person', name: 'Rauf Enç', url: 'https://raufenc.com/' } })}</script>\n` }));

const kg = k => `<div class="kv-g"><div><p class="sade">${esc(k.n)}</p><dl><div><dt>Ortak Metin’de</dt><dd class="r">“${esc(k.r)}” <small style="font-style:normal">s. ${k.s}</small></dd></div>${k.sb ? `<div><dt>Süreç bileşenleri</dt><dd><ol>${k.sb.map(s => `<li>${esc(s)}</li>`).join('')}</ol></dd></div>` : ''}</dl></div><dl><div><dt>Hayattan</dt><dd>${esc(k.o)}</dd></div>${k.d ? `<div><dt>Dünyada</dt><dd>${esc(k.d)}</dd></div>` : ''}${k.f ? `<div><dt>İnce fark</dt><dd>${esc(k.f)}</dd></div>` : ''}</dl></div>`;
writeFileSync(O + 'sozluk/index.html', sayfa({ yol: 'sozluk/', simdi: 'sozluk/', bas: `Maarif Modeli Sözlüğü: ${K.length} kavram, İngilizceleriyle`, ac: `Türkiye Yüzyılı Maarif Modeli’nin ${K.length} kavramı: resmî tanım ve sayfa numarası, sade anlatım, örnek, İngilizce karşılık ve dünyadaki benzerleri.`,
  ekHead: `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'DefinedTermSet', name: 'Maarif Modeli Sözlüğü', url: 'https://raufenc.com/ilmek/sozluk/', inLanguage: 'tr', hasDefinedTerm: K.map(k => ({ '@type': 'DefinedTerm', name: k.ad, alternateName: k.en, termCode: k.kod, description: k.n, url: `https://raufenc.com/ilmek/sozluk/#${k.id}` })) })}</script>\n`,
  govde: `<section class="s" style="padding-bottom:44px"><div class="w"><div class="bas"><h1 style="font-size:clamp(40px,6vw,76px)">Kavram sözlüğü</h1><p class="g">${K.length} kavram. Her birinin resmî tanımı sayfa numarasıyla, sade hâli, hayattan örneği, İngilizcesi ve dünyadaki akrabası.</p></div><label class="ara"><span class="kucuk" style="opacity:1">Ara</span><input id="ara" type="search" placeholder="merak, disposition, KB2.4" autocomplete="off"></label><p class="kucuk" id="bulundu" style="margin:12px 0 0;min-height:1.5em" aria-live="polite"></p>
<div class="sira" style="margin-top:12px">${Object.entries(AILE).map(([i, t]) => `<a class="cip" style="text-decoration:none;display:inline-flex;align-items:center" href="#aile-${i}">${t}</a>`).join('')}</div></div></section>
<div class="s yun"><div class="liste">${Object.entries(AILE).map(([i, t]) => `<section id="aile-${i}" style="--r:var(--t-${i})"><h2>${t}</h2>${K.filter(k => k.a === i).map(k => `<details id="${k.id}"><summary><b>${esc(k.ad)}</b><span lang="en">${esc(k.en)}</span><code>${k.kod || ''}</code></summary>${kg(k)}</details>`).join('\n')}</section>`).join('\n')}</div></div>
<script>
{const t=s=>s.toLocaleLowerCase('tr').normalize('NFD').replace(/[\\u0300-\\u036f]/g,'').replace(/ı/g,'i'),D=[...document.querySelectorAll('details')].map(e=>({e,t:t(e.textContent),b:t(e.querySelector('summary').textContent)})),S=[...document.querySelectorAll('.liste section')],a=document.getElementById('ara'),b=document.getElementById('bulundu');
a.oninput=()=>{const q=t(a.value.trim());let n=0;for(const d of D){const v=!q||(q.length<3?d.b:d.t).includes(q);d.e.hidden=!v;n+=v}for(const s of S)s.hidden=!s.querySelector('details:not([hidden])');b.textContent=q?(n?n+' kavram bulundu':'Bulunamadı. Daha kısa bir kelime deneyin.'):''};
const ac=()=>{const e=document.getElementById(decodeURIComponent(location.hash.slice(1)));if(e&&e.tagName==='DETAILS'){e.open=true;e.scrollIntoView({block:'start'})}};addEventListener('hashchange',ac);ac()}
</script>` }));

writeFileSync(O + 'tekrar/index.html', sayfa({ yol: 'tekrar/', simdi: 'tekrar/', bas: 'Tekrar: Maarif Modeli kavramlarını aklınızda tutun', ac: 'Maarif Modeli’nin kavramlarını aralıklı tekrarla kalıcı hâle getirin. Her turda on soru; bildiğiniz kavram kiliminizin kenar suyuna işlenir.', betik: ['tekrar.js'],
  govde: `<section class="s" style="min-height:82vh"><div class="w"><div class="oyunalan" id="alan"><h1 style="font-size:clamp(40px,6vw,76px)">Tekrar</h1><p class="g">Her turda on soru. Bildiğiniz kavram ertesi gün, sonra üç, yedi, on altı ve otuz beş gün sonra yeniden sorulur. Unutmaya yüz tuttuğu anda hatırlamak, bilgiyi kalıcı kılar.</p><p id="durum" class="g"></p><div class="sira" id="sec" role="group" aria-label="Hangi ip?"></div><div class="sira"><button class="dg" id="basla" type="button">On soruya başla</button></div></div></div></section>` }));
console.log(K.length, 'kavram; veri.js', (veri.length / 1024 | 0) + ' KB');
