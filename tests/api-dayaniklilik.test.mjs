// API uçları bozuk ya da kötü niyetli gövdeyle çökmemeli: her istek düzgün bir HTTP yanıtı (5xx çökme değil) almalı.
// Çalıştır: node --test tests/api-dayaniklilik.test.mjs   (ağa çıkmaz; fetch taklit edilir)
import test from 'node:test';
import assert from 'node:assert/strict';

process.env.OPENAI_API_KEY = 'test'; process.env.RESEND_API_KEY = 'test';
process.env.KITAP_CLAUDE_ANAHTAR = 'test'; process.env.KITAP_CLAUDE_SIFRE = 'dogru-sifre';
delete process.env.ANTHROPIC_API_KEY; delete process.env.KITAP_KAYIT_READ_WRITE_TOKEN;
console.error = () => {};
let dis = async () => { throw new Error('ag kapali'); };
globalThis.fetch = (...a) => dis(...a);

const al = async (ad) => { const m = await import(`../api/${ad}.js`); return m.default || m.POST; };
let no = 0;
const istek = (govde, { origin = 'https://raufenc.com', tur = 'application/json' } = {}) => new Request('https://raufenc.com/api/x/', {
  method: 'POST', body: govde,
  headers: { origin, 'content-type': tur, 'x-forwarded-for': `10.0.${no >> 8}.${no++ & 255}` },
});
const KOTU = ['', 'x', 'null', '[]', '0', '"a"', '{', '{}', '{"__proto__":{"a":1}}', '[null]',
  '{"seri":"toString","metin":"bir iki uc dort"}', '{"seri":"constructor","kanitlar":["a b c","d e f"]}', '{"seri":"__proto__","metin":"bir iki uc"}',
  '{"kind":"kalbinin-haritasi-v1","testKey":"constructor","percentages":{"tefrit":30,"fazilet":40,"ifrat":30},"otherKeys":["kibir"]}',
  '{"sifre":"dogru-sifre","karekodlar":[null],"dosyalar":[null]}', '{"history":[null,1,{"role":"user"}],"message":{"a":1}}',
  '{"query":{"a":1}}', '{"olay":"toString"}', '{"name":{"a":1},"email":[],"subject":"toString","message":null}'];

for (const [ad, secenek] of [['kelime-ac'], ['gemini'], ['mizac-sohbet'], ['kitap-esle'], ['kitap-kayit'], ['iletisim'], ['ilmihal-search', { origin: 'https://ilmihal.org' }]]) {
  test(`${ad}: bozuk gövdeler çökertmez, 500 dönmez`, async () => {
    const uc = await al(ad);
    for (const g of KOTU) {
      const r = await uc(istek(g, secenek));
      assert.ok(r instanceof Response, `${g} → yanıt yok`);
      assert.notEqual(r.status, 500, g);
    }
  });
  test(`${ad}: yabancı köken 403`, async () => {
    const r = await (await al(ad))(istek('{}', { origin: 'https://raufenc.com.evil.example' }));
    assert.equal(r.status, 403);
  });
  test(`${ad}: çok büyük gövde reddedilir`, async () => {
    const r = await (await al(ad))(istek(JSON.stringify({ a: 'x'.repeat(2_000_000) }), secenek));
    assert.ok([400, 413].includes(r.status), String(r.status));
  });
}

test('gemini: sağlayıcıya ulaşılamazsa 502 (çökme değil)', async () => {
  const g = JSON.stringify({ kind: 'kalbinin-haritasi-v1', testKey: 'kibir', percentages: { tefrit: 30, fazilet: 40, ifrat: 30 }, otherKeys: ['cesaret'] });
  assert.equal((await (await al('gemini'))(istek(g))).status, 502);
});

test('mizac-sohbet: yanıttaki <b> öznitelikleri ve diğer etiketler atılır', async () => {
  dis = async () => new Response(JSON.stringify({ choices: [{ message: { content: '<b onclick="alert(1)">iyi</b><img src=x onerror=alert(1)>' } }] }));
  const r = await (await al('mizac-sohbet'))(istek('{"message":"selam","tip":1}'));
  assert.equal((await r.json()).reply, '<b>iyi</b>');
});

test('arge-feed: tek bozuk tarih bütün akışı düşürmez', async () => {
  dis = async () => new Response('<rss><item><title>A</title><link>https://a.example/1</link><pubDate>bozuk tarih</pubDate></item></rss>');
  const r = await (await al('arge-feed'))(new Request('https://raufenc.com/api/arge-feed/?src=arge'));
  const j = await r.json();
  assert.equal(j.items.length, 1); assert.equal(j.errors.length, 0);
  assert.equal((await (await al('arge-feed'))(new Request('https://raufenc.com/api/arge-feed/?src=toString'))).status, 400);
});

test('middleware: iç dosyalar ve tarayıcı yolları kapalı, sayfalar açık', async () => {
  const mw = (await import('../middleware.js')).default;
  const d = async (yol) => (await mw(new Request('https://raufenc.com' + yol)))?.status;
  for (const y of ['/lib/kitap-kayit.js', '/lib/guvenlik.js', '/kocaeli-arge/firestore.rules', '/kocaeli-arge/storage.rules',
    '/ders-odasi/firebase-kurallari.json', '/dkab/vercel.json', '/dkab/data/sort_images.py', '/vercel.json', '/.env', '/.git/config', '/wp-login.php'])
    assert.equal(await d(y), 404, y);
  for (const y of ['/', '/lib/sayac.js', '/lib/error-logger.js', '/kocaeli-arge/data/seed.json', '/.well-known/security.txt', '/iyilik/1/', '/masal/1/', '/dkab/js/engines/e29-yaris.js'])
    assert.equal(await d(y), undefined, y);
});
