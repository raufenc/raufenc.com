// Ziyaret sayacı güvencesi (Rauf, 3 Aralık 2026: "bundan sonra ekleyeceğimiz her bölüme de bu lazım").
// Vercel yayınında (verify-book-qr.mjs'in sonunda) çalışır: sayaç etiketi olmayan her HTML sayfasının
// </head>'inden önce Vercel Web Analytics etiketini ekler. Yalnız yayına giden kopyayı değiştirir;
// depodaki dosyalara dokunmaz. Yeni bir bölüm etiketsiz eklense de yayında sayılır.
// Hata verirse yayını DURDURMAZ, yalnız uyarı yazar.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ETIKET = '<script defer src="/_vercel/insights/script.js"></script>';
// Ortak sayaç (süre, ses/video, dış bağlantı, data-sayac, uygulama olayları): Vercel etiketinden hemen önce
const SAYAC = '<script defer src="/lib/sayac.js"></script>';
const ATLA = new Set(['node_modules', '.git', '.github', '.vercel', '_video-studio', 'tools', 'tests']);

export function sayacEkle(kok) {
  let eklenen = 0, ortak = 0, taranan = 0;
  const gez = (dizin) => {
    for (const g of readdirSync(dizin, { withFileTypes: true })) {
      if (g.isDirectory()) {
        if (!ATLA.has(g.name)) gez(join(dizin, g.name));
        continue;
      }
      if (!g.isFile() || !/\.html?$/i.test(g.name)) continue;
      const yol = join(dizin, g.name);
      const t = readFileSync(yol, 'utf8');
      taranan++;
      if (t.includes('src="/k/git.js"')) continue;                  // karekod sayfası: kendi sayacı var
      if (/http-equiv="refresh"\s+content="0/i.test(t)) continue; // anında yönlenen ara sayfa
      let yeni = t;
      if (!yeni.includes('/_vercel/insights/script.js')) {
        const m = /<\/head>/i.exec(yeni);
        if (!m) continue; // parça / şablon
        yeni = yeni.slice(0, m.index) + ETIKET + '\n' + yeni.slice(m.index);
        eklenen++;
      }
      if (!yeni.includes('src="/lib/sayac.js"')) {
        const m = /<script[^>]*\/_vercel\/insights\/script\.js[^>]*>/i.exec(yeni);
        if (m) { yeni = yeni.slice(0, m.index) + SAYAC + '\n' + yeni.slice(m.index); ortak++; }
      }
      if (yeni !== t) writeFileSync(yol, yeni);
    }
  };
  gez(kok);
  return { eklenen, ortak, taranan };
}
