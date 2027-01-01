// Yalnız burada yazan sözler asılabilir; serbest yazı bilerek yok.
// not: alan kişi kandilleri yakınca çıkan cümle (söz karşıdakine söylenir).
export const SOZLER = [
  { id: 'ramazan', ad: 'Hoş geldin Ramazan', satir: ['HOŞ GELDİN', 'RAMAZAN'], not: 'On bir ayın sultanı geldi.' },
  { id: 'kandil', ad: 'Hayırlı kandiller', satir: ['HAYIRLI', 'KANDİLLER'], not: 'Bu gece mübarek olsun.' },
  { id: 'annem', ad: 'Canım annem', satir: ['CANIM', 'ANNEM'], not: 'Duan üstümden eksik olmasın.' },
  { id: 'babam', ad: 'Canım babam', satir: ['CANIM', 'BABAM'], not: 'Duan üstümden eksik olmasın.' },
  { id: 'dua', ad: 'Duamdasın', satir: ['DUAMDASIN'], not: 'Bu gece adını andım.' },
  { id: 'helal', ad: 'Hakkını helâl et', satir: ['HAKKINI', 'HELÂL ET'], not: 'Bilerek, bilmeyerek kırdıysam.' },
  { id: 'iftar', ad: 'İftara bekleriz', satir: ['İFTARA', 'BEKLERİZ'], not: 'Soframızda yerin hazır.' },
  { id: 'iyiki', ad: 'İyi ki varsın', satir: ['İYİ Kİ', 'VARSIN'], not: 'Bunu söylemek istedim.' },
  { id: 'komsu', ad: 'Komşunu unutma', satir: ['KOMŞUNU', 'UNUTMA'], not: 'Bu akşam bir kapıyı çal.' },
  { id: 'gonul', ad: 'Gönül kırma', satir: ['GÖNÜL', 'KIRMA'], not: 'Kırdığın biri varsa, bu gece ara.' },
  { id: 'sabir', ad: 'Sabır ve şükür', satir: ['SABIR', 'VE ŞÜKÜR'], not: 'Darlıkta sabır, bollukta şükür.' },
  { id: 'bayram', ad: 'Hayırlı bayramlar', satir: ['HAYIRLI', 'BAYRAMLAR'], not: 'Bayram sofranız bereketli olsun.' },
];
// Kendi gelen ziyaretçiye günün sözü (2027; kandil geceleri ve bayramlar)
export function gunun(d = new Date()) { const t = (d.getMonth() + 1) * 100 + d.getDate(), y = d.getFullYear(); if (y !== 2027) return 'ramazan';
  if ((t >= 102 && t <= 104) || (t >= 121 && t <= 122) || (t >= 304 && t <= 305) || (t >= 812 && t <= 813)) return 'kandil'; if ((t >= 308 && t <= 311) || (t >= 515 && t <= 519)) return 'bayram'; return 'ramazan'; }
