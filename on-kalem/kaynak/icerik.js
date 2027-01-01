// On Kalem: kelimeler, basamaklar, metinler.
// Seçim kuralları: TDK yazımı, günlük ve her yaşa uygun, şapkasız, yalın hâl.
// KIYMETLI listesindekiler oyunda kırılmaz, altın olur. Kırılanlara insan, hayvan ve hürmet edilen kelime konmaz.
const b = s => s.trim().split(/\s+/);

export const KIRILAN = b(`
taş kaya buz kum toz çakıl tuğla kiremit beton mermer granit tebeşir kireç maden demir bakır çelik cam
duvar kule köprü kemer sütun basamak merdiven çatı baca pencere kapı kilit anahtar zil koridor balkon bodrum
masa sandalye koltuk dolap çekmece raf ayna halı perde yastık yorgan battaniye lamba avize saat takvim vazo
kaşık çatal tabak bardak tencere tava kepçe süzgeç sürahi fincan çaydanlık tepsi kavanoz şişe kapak
karpuz kavun kabak patlıcan domates biber havuç turp lahana ıspanak pırasa soğan sarımsak patates fasulye
elma armut erik kiraz vişne üzüm incir nar ayva muz çilek portakal limon kayısı şeftali dut ceviz fındık
badem fıstık kestane leblebi şeker tuz reçel peynir zeytin yoğurt ayran çorba pilav köfte makarna börek
kurabiye pasta dondurma çikolata helva lokum baklava
ceket kazak gömlek pantolon etek çorap eldiven atkı bere şapka kemer çizme terlik düğme fermuar cep kumaş
ip iplik iğne makas çekiç çivi testere pense vida tornavida kürek kazma balta fırça boya rulo kova hortum
araba otobüs kamyon bisiklet tren uçak gemi vapur kayık yelken çapa pusula direk motor tekerlek fren korna
bagaj bilet durak garaj baraj plaj liman tünel kavşak kaldırım
top balon uçurtma misket topaç salıncak kaydırak kızak satranç domino yapboz kukla maske davul düdük flüt
piyano gitar keman kemençe zurna jeton pijama jöle ajanda projektör jimnastik masaj jaluzi viraj jant
yağmur kar dolu sis rüzgar fırtına şimşek bulut gökkuşağı deniz dalga göl nehir şelale ada yarımada sahil
dağ tepe vadi ova orman bozkır çöl buzul mağara yanardağ volkan uçurum gölge çamur
yaprak dal kök gövde kabuk çalı diken yosun saman ot sarmaşık papatya lale menekşe karanfil sümbül nilüfer
kutu çanta bavul sepet çuval torba paket zarf pul cetvel silgi kalemtıraş pergel pano tahta dosya
telefon ekran klavye kablo pil fener mercek dürbün teleskop mikrofon hoparlör radyo televizyon robot
mıknatıs termometre terazi kantar huni şemsiye baston çadır hamak mangal fırın soba ocak kazan kömür odun
zıpla koş atla tırman yuvarla fırlat topla çarp böl çıkar kır dök sars salla devir
hızlı yavaş büyük küçük uzun kısa kalın ince sert yumuşak sıcak soğuk ılık parlak mat ağır hafif derin
kırmızı sarı mavi yeşil turuncu mor pembe siyah gri lacivert
üçgen kare daire silindir küp koni piramit çember açı kenar köşe
dal kil disk asfalt kalas salkım şal şaka kaliks
`).filter(k => k !== 'kaliks');

export const KIYMETLI = b(`
anne baba dede nine kardeş aile evlat komşu dost arkadaş misafir öğretmen talebe
ekmek kitap kalem defter okul vatan bayrak toprak yuva emek
dua şükür sabır iyilik merhamet sevgi saygı selam niyet edep vefa tevazu bereket ilim gönül huzur yardım
teşekkür güven umut adalet doğruluk dürüstlük çalışkanlık cömertlik hürmet kanaat gayret samimiyet
tebessüm nezaket hoşgörü paylaşmak affetmek öğrenmek güzellik fazilet hikmet marifet hayır
ezan cami oruç bayram ramazan seher rahmet nur
`);

// Her basamak yeni harfler açar. Hepsi baştan açıktır; sıra yalnız tavsiyedir.
export const BASAMAKLAR = [
  { h: 'FJ',  ad: 'İşaret parmakları', not: 'Çıkıntılı iki tuş. Bütün yolculuk buradan başlar.' },
  { h: 'DK',  ad: 'Orta parmaklar', not: 'Ellerin yerinden kalkmadan.' },
  { h: 'SL',  ad: 'Yüzük parmakları', not: 'En tembel parmaklar; acele ettirme.' },
  { h: 'AŞİ', ad: 'Serçe parmaklar', not: 'Temel sıra tamam. İlk kelimeler geliyor.' },
  { h: 'GH',  ad: 'İçe uzanış', not: 'İşaret parmakları bir tuş içeri.' },
  { h: 'EI',  ad: 'Üst sıraya çıkış', not: 'I noktasız, sağ orta parmakta.' },
  { h: 'RU',  ad: 'Üst sıra, işaret', not: 'Uzan, bas, yerine dön.' },
  { h: 'TY',  ad: 'Üst sıra, orta', not: 'Kelimeler çoğalıyor.' },
  { h: 'OP',  ad: 'Üst sıra, sağ', not: 'Sağ yüzük ve serçe.' },
  { h: 'ĞÜ',  ad: 'Serçenin uzağı', not: 'Türkçenin en sağdaki harfleri.' },
  { h: 'NM',  ad: 'Alt sıra, sağ', not: 'Sağ işaret parmağı aşağı iner.' },
  { h: 'BV',  ad: 'Alt sıra, sol', not: 'İkisi de sol işaret parmağının.' },
  { h: 'CÖ',  ad: 'Alt sıra, orta', not: 'Orta parmaklar aşağıda.' },
  { h: 'ZÇ',  ad: 'Alt sıra, dış', not: 'Alfabe tamam.' },
  { h: 'QWX', ad: 'Misafir harfler', not: 'Türkçede yok ama klavyede var.' },
];

// gorunen: ekranda okunan metin. kaynak: altında yazılan dayanak.
export const METINLER = [
  { grup: 'Âyet-i kerîmeler', alt: 'meâlen', liste: [
    { m: 'Oku! Rabbin, en büyük kerem sahibidir. O, kalemle öğretti. İnsana bilmediğini öğretti.', k: 'Alak sûresi, 3-5' },
    { m: 'Nûn. Kaleme ve yazdıklarına andolsun.', k: 'Kalem sûresi, 1' },
    { m: 'Kim zerre kadar hayır yapmışsa onu görür.', k: 'Zilzâl sûresi, 7' },
    { m: 'Elbette zorlukla beraber bir kolaylık vardır.', k: 'İnşirâh sûresi, 6' },
    { m: 'İnsan için ancak çalıştığı vardır.', k: 'Necm sûresi, 39' },
    { m: 'Rabbim, ilmimi artır.', k: 'Tâhâ sûresi, 114' },
  ]},
  { grup: 'Hadîs-i şerîfler', alt: 'meâlen', liste: [
    { m: 'Ameller niyetlere göredir.', k: 'Buhârî, Bed’ü’l-vahy, 1' },
    { m: 'Amellerin Allahü teâlâya en sevimli olanı, az da olsa devamlı yapılanıdır.', k: 'Buhârî, Rikâk, 18; Müslim, Müsâfirîn, 218' },
    { m: 'Kim ilim öğrenmek için bir yola girerse, Allahü teâlâ ona Cennetin yolunu kolaylaştırır.', k: 'Müslim, Zikir, 39' },
    { m: 'İki nimet vardır ki, insanların çoğu bunlarda aldanmıştır: Sağlık ve boş vakit.', k: 'Buhârî, Rikâk, 1' },
    { m: 'İnsan ölünce, üç ameli dışında bütün amellerinin sevabı kesilir: Sadaka-i câriye, kendisinden istifade edilen ilim, arkasından dua eden hayırlı evlât.', k: 'Müslim, Vasıyyet, 14' },
  ]},
  { grup: 'Yunus Emre hazretleri', alt: 'şiir', liste: [
    { m: 'İlim ilim bilmektir, ilim kendin bilmektir. Sen kendini bilmezsin, ya nice okumaktır.', k: 'Yunus Emre hazretleri' },
    { m: 'Gelin tanış olalım, işi kolay kılalım, sevelim sevilelim, dünya kimseye kalmaz.', k: 'Yunus Emre hazretleri' },
  ]},
  { grup: 'Atasözleri', alt: 'dilimizin hazinesi', liste: [
    { m: 'Damlaya damlaya göl olur.', k: 'Atasözü' },
    { m: 'Emek olmadan yemek olmaz.', k: 'Atasözü' },
    { m: 'İşleyen demir ışıldar.', k: 'Atasözü' },
    { m: 'Bir elin nesi var, iki elin sesi var.', k: 'Atasözü' },
    { m: 'Bugünün işini yarına bırakma.', k: 'Atasözü' },
    { m: 'Söz gümüşse sükût altındır.', k: 'Atasözü' },
    { m: 'Tatlı dil yılanı deliğinden çıkarır.', k: 'Atasözü' },
    { m: 'Ağaç yaşken eğilir.', k: 'Atasözü' },
    { m: 'Sabrın sonu selamettir.', k: 'Atasözü' },
  ]},
];

export const NIYETLER = [
  'İlim öğrenmek ve öğretmek için',
  'Ailemin ve işimin yükünü hafifletmek için',
  'Ardımdan okunacak faydalı bir söz bırakmak için',
  'Vaktimi boşa harcamamak için',
];

const yalin = { 'Â': 'A', 'Î': 'İ', 'Û': 'U' };
export const buyut = s => s.toLocaleUpperCase('tr').replace(/[ÂÎÛ]/g, c => yalin[c]);
const HARF = /[^ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZQWX]/g;
export const sadelestir = s => buyut(s).replace(HARF, '');
// Bir metni yazılacak kelimelere böler: {y: ekrandaki parça, h: yazılacak harfler}
export function metniBol(m) {
  return m.replace(/[-–—/]/g, ' ').split(/\s+/).map(y => ({ y, h: sadelestir(y) })).filter(x => x.h);
}

const kiy = new Set(KIYMETLI.map(buyut));
export const HEPSI = [...new Set([...KIRILAN, ...KIYMETLI])].map(k => { const h = buyut(k); return { h, altin: kiy.has(h) }; });

const rast = a => a[Math.random() * a.length | 0];
function dizi(yeni, eski) { // henüz kelime kurulamayan basamaklarda ritimli harf dizisi
  const n = 3 + (Math.random() * 3 | 0); let s = '';
  for (let i = 0; i < n; i++) { let c; do c = Math.random() < .7 || !eski ? rast(yeni) : rast(eski); while (s.endsWith(c + c)); s += c; }
  return s;
}
export function basamakHavuzu(i) {
  const yeni = BASAMAKLAR[i].h, eski = BASAMAKLAR.slice(0, i).map(x => x.h).join(''), bilinen = new Set(yeni + eski);
  const kel = HEPSI.filter(w => [...w.h].every(c => bilinen.has(c)) && [...w.h].some(c => yeni.includes(c)));
  return { kel, uret: () => ({ h: dizi(yeni, eski), altin: false }) };
}
