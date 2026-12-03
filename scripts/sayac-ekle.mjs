// Ziyaret sayacı güvencesi (Rauf, 3 Aralık 2026: "bundan sonra ekleyeceğimiz her bölüme de bu lazım").
// Vercel yayınında (verify-book-qr.mjs'in sonunda) çalışır: sayaç etiketi olmayan her HTML sayfasının
// </head>'inden önce Vercel Web Analytics etiketini ekler. Yalnız yayına giden kopyayı değiştirir;
// depodaki dosyalara dokunmaz. Yeni bir bölüm etiketsiz eklense de yayında sayılır.
// Hata verirse yayını DURDURMAZ, yalnız uyarı yazar.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ETIKET = '<script defer src="/_vercel/insights/script.js"></script>';
const ATLA = new Set(['node_modules', '.git', '.github', '.vercel', '_video-studio', 'tools', 'tests']);

export function sayacEkle(kok) {
  let eklenen = 0, taranan = 0;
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
      if (t.includes('/_vercel/insights/script.js') || t.includes('src="/k/git.js"')) continue;
      if (/http-equiv="refresh"\s+content="0/i.test(t)) continue; // anında yönlenen ara sayfa
      const m = /<\/head>/i.exec(t);
      if (!m) continue; // parça / şablon
      writeFileSync(yol, t.slice(0, m.index) + ETIKET + '\n' + t.slice(m.index));
      eklenen++;
    }
  };
  gez(kok);
  return { eklenen, taranan };
}
