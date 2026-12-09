/* Dijital Kitap Hazırlayıcı kalıcı kaydı — Vercel Blob (gizli depo "kitap-kayit", fra1).
   Her olay bir JSON dosyası: kayit/<gün>/<zaman>-<tür>-<rastgele>.json
   Ortam: KITAP_KAYIT_READ_WRITE_TOKEN (depo bağlantısı). Yoksa kayıt sessizce atlanır.
   Şifre, anahtar ve dosyaların içi yazılmaz; yalnız ad, sayı, süre ve hata. */
import { put, list, get } from '@vercel/blob';

const token = () => process.env.KITAP_KAYIT_READ_WRITE_TOKEN || '';

export async function kayitYaz(tur, veri) {
  if (!token()) return false;
  const simdi = new Date();
  const gun = simdi.toISOString().slice(0, 10);
  const ad = `kayit/${gun}/${simdi.toISOString().replace(/[:.]/g, '-')}-${String(tur).replace(/[^a-z0-9-]/gi, '').slice(0, 20)}-${Math.random().toString(36).slice(2, 8)}.json`;
  try {
    await put(ad, JSON.stringify({ zaman: simdi.toISOString(), tur, ...veri }), {
      access: 'private', token: token(), contentType: 'application/json', addRandomSuffix: false,
    });
    return true;
  } catch (e) {
    console.error('kitap-kayit yazılamadı', e && e.message);
    return false;
  }
}

export async function kayitOku({ gunler, en = 400 }) {
  const sonuc = [];
  for (const gun of gunler) {
    let cursor;
    do {
      const r = await list({ prefix: `kayit/${gun}/`, cursor, limit: 1000, token: token() });
      for (const b of r.blobs) sonuc.push(b.pathname);
      cursor = r.hasMore ? r.cursor : undefined;
    } while (cursor && sonuc.length < 5000);
  }
  sonuc.sort();
  const secilen = sonuc.slice(-en);
  const kayitlar = await Promise.all(secilen.map(async (ad) => {
    try {
      const r = await get(ad, { access: 'private', token: token(), useCache: false });
      if (!r || r.statusCode !== 200) return { ad, hata: 'okunamadi' };
      return JSON.parse(await new Response(r.stream).text());
    } catch (e) { return { ad, hata: String(e && e.message) }; }
  }));
  return { toplam: sonuc.length, kayitlar };
}
