import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

// Printed in NöroTerbiye. Rauf's instruction, 2026-10-26: preserve these forever.
// 2026-12-03 (Rauf: "Evet, çevir"): the addresses and destinations stay exactly the same, but each address
// is now a small page that counts the scan (k/git.js → Vercel Web Analytics) and then opens the destination.
// Keep this list independent of the pages so a removed page or changed destination fails the build.
const bookLinks = [
  ['/neuroterbiye-adalet', 'https://www.youtube.com/watch?v=mZLrfNy2Ia8'],
  ['/neuroterbiye-nasilbuhalegeldik', 'https://www.youtube.com/watch?v=LBsY-GBSQwQ'],
  ['/neuroterbiye-mhrs', 'https://www.mhrs.gov.tr/'],
];

const siteRoot = new URL('..', import.meta.url);
const readSite = (file) => readFileSync(new URL(file, siteRoot), 'utf8');

// Rough path-to-regexp: enough to tell whether a vercel.json rule would catch a printed address first.
function ruleMatches(source, path) {
  let re = '';
  for (let i = 0; i < source.length;) {
    const named = /^:[A-Za-z_]\w*/.exec(source.slice(i));
    if (named) {
      i += named[0].length;
      if (source[i] === '(') {
        let depth = 0, j = i;
        do { if (source[j] === '(') depth++; else if (source[j] === ')') depth--; j++; } while (depth && j < source.length);
        re += source.slice(i, j); i = j;
      } else re += '[^/]+';
      if (source[i] === '*') { re += '.*'; i++; } else if (source[i] === '?' || source[i] === '+') { re += source[i]; i++; }
      continue;
    }
    if (source[i] === '(') {
      let depth = 0, j = i;
      do { if (source[j] === '(') depth++; else if (source[j] === ')') depth--; j++; } while (depth && j < source.length);
      re += source.slice(i, j); i = j; continue;
    }
    re += source[i].replace(/[.*+?^${}|[\]\\]/g, '\\$&'); i++;
  }
  try { return new RegExp(`^${re}$`).test(path); } catch { return true; }
}

const htmlAttr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');

export function verifyBookQr(config, read = readSite) {
  assert.ok(Array.isArray(config.redirects), 'vercel.json redirects listesi okunamadı.');
  for (const [path, destination] of bookLinks) {
    for (const p of [path, `${path}/`]) {
      const rule = config.redirects.find(r => !r.has && !r.missing && ruleMatches(r.source, p));
      assert.ok(!rule, `Basılı NöroTerbiye adresi ${p} bir yönlendirme kuralına takılıyor (${rule?.source}); sayaç sayfası açılmaz.`);
    }
    let html;
    try {
      html = read(`${path.slice(1)}/index.html`);
    } catch {
      throw new Error(`Basılı NöroTerbiye adresi eksik: ${path}/ (sayfa silinemez, taşınamaz).`);
    }
    const hedef = htmlAttr(destination);
    assert.ok(html.includes(`<script src="/k/git.js" data-hedef="${hedef}"></script>`),
      `${path}/ sayacı yükleyip tam olarak ${destination} adresine gitmeli.`);
    assert.ok(html.includes(`<meta http-equiv="refresh" content="3; url=${hedef}">`),
      `${path}/ betik çalışmasa da ${destination} adresine gitmeli.`);
    assert.equal(html.split('data-hedef=').length, 2, `${path}/ tek bir hedef taşımalı.`);
  }
  assert.ok(read('k/git.js').includes('location.replace(hedef)'), 'k/git.js hedefe yönlendirmeli.');
  assert.equal(
    config.buildCommand,
    'node scripts/verify-book-qr.mjs',
    'Kitap QR korumasını Vercel yayın adımından kaldırmayın.'
  );
}

// Printed in İyiliklerle Büyüyorum (3 volumes, inside front cover). Rauf's instruction, 2026-11-03:
// the site itself lives at /iyilik/, each volume's QR opens /iyilik/<n>/ directly. Never move or delete these pages.
const iyilikPages = [
  ['iyilik/index.html', null],
  ['iyilik/1/index.html', '#kitap/1'],
  ['iyilik/2/index.html', '#kitap/2'],
  ['iyilik/3/index.html', '#kitap/3'],
];

export function verifyIyilikPages(root = new URL('..', import.meta.url)) {
  for (const [file, route] of iyilikPages) {
    let html;
    try {
      html = readFileSync(new URL(file, root), 'utf8');
    } catch {
      throw new Error(`Basılı İyiliklerle Büyüyorum adresi eksik: /${file.replace(/index\.html$/, '')}`);
    }
    if (route) {
      assert.ok(html.includes('<base href="/iyilik/">') && html.includes(route),
        `/${file.replace(/index\.html$/, '')} doğrudan ${route} kitabını açmalı.`);
    }
  }
}

// Printed in "Şair Ne Demek İstedi?" (Hayati İnanç; eski adı Bir Beyit, Bir Âlem).
// Arka kapak karekodu → raufenc.com/52beyit/ ; s.108 karekodu → raufenc.com/aruz/?kitap (Rauf, 2026-11-25).
// Deneme baskısı ve 106 sayfalık eski baskı → raufenc.com/bir-beyit-bir-alem → vercel.json ile /52beyit/'e yönlenir.
// Bu adresler basılı; asla kaldırılmaz.
export function verifyBirBeyitPage(root = new URL('..', import.meta.url)) {
  const read = (file) => {
    try {
      return readFileSync(new URL(file, root), 'utf8');
    } catch {
      throw new Error(`Basılı Şair Ne Demek İstedi? karekod sayfası eksik: /${file}`);
    }
  };
  const html = read('52beyit/index.html');
  assert.ok(html.includes('app.js'), '52beyit sayfası beyitleri yükleyen app.js dosyasını çağırmalı.');
  read('52beyit/app.js');
  const data = JSON.parse(read('52beyit/beyitler.json'));
  const numbers = (data.poems || []).map(poem => poem.number).sort((a, b) => a - b);
  assert.deepEqual(numbers, Array.from({ length: 52 }, (_, i) => i + 1),
    '52beyit: beyitler.json kitaptaki 52 beytin hepsini 1–52 sırasıyla taşımalı.');
  const vercel = JSON.parse(read('vercel.json'));
  const yon = (vercel.redirects || []).find(r => r.source === '/bir-beyit-bir-alem/:yol*');
  const kok = (vercel.redirects || []).find(r => r.source === '/bir-beyit-bir-alem/');
  assert.ok(kok && kok.destination === '/52beyit/', 'Basılı karekodun kendisi /bir-beyit-bir-alem/ → /52beyit/ yönlenmeli (:yol* boş yolu yakalamıyor).');
  assert.ok(yon && yon.destination === '/52beyit/:yol*', 'Eski basılı adres /bir-beyit-bir-alem/ → /52beyit/ yönlendirmesi vercel.json\'da olmalı.');
  assert.ok(read('aruz/index.html').includes('failatun.js'), 'Kitabın iç karekodu /aruz/ sayfasına gider; sayfa yerinde olmalı.');
}

// Printed in Pedagojik Masallar (seven film QR codes → raufenc.com/masal/1 … /masal/7). 2026-11-18:
// these pages are the book's QR targets; never move or delete them. The film behind a page may change
// (the redirect lives inside the page), the address may not.
export function verifyMasalPages(root = new URL('..', import.meta.url)) {
  const read = (file) => {
    try {
      return readFileSync(new URL(file, root), 'utf8');
    } catch {
      throw new Error(`Basılı Pedagojik Masallar karekod sayfası eksik: /${file.replace(/index\.html$/, '')}`);
    }
  };
  read('masal/index.html');
  for (let n = 1; n <= 7; n += 1) {
    const html = read(`masal/${n}/index.html`);
    assert.ok(html.includes(`data-kapi="${n}"`), `/masal/${n}/ sayfası ${n}. kapıyı açmalı.`);
  }
}

// Karekod sayacı (Rauf, 3 Aralık 2026): basılan her yeni karekod raufenc.com/k/<ad>/ adresine gider;
// sayfa ziyareti Vercel Web Analytics'e yazıp hedefe yönlendirir. k/kodlar.json'daki her ad için sayfa
// yerinde olmalı; basılmış bir ad silinmez. Sayfalar: python3 scripts/karekod.py
export function verifyKarekodPages(root = new URL('..', import.meta.url)) {
  const read = (file) => {
    try {
      return readFileSync(new URL(file, root), 'utf8');
    } catch {
      throw new Error(`Karekod sayfası eksik: /${file.replace(/index\.html$/, '')} (python3 scripts/karekod.py)`);
    }
  };
  assert.ok(read('k/git.js').includes('/_vercel/insights/script.js'), 'k/git.js sayaç betiğini yüklemeli.');
  const { kodlar } = JSON.parse(read('k/kodlar.json'));
  for (const ad of Object.keys(kodlar)) {
    assert.ok(read(`k/${ad}/index.html`).includes('src="/k/git.js"'), `/k/${ad}/ sayfası sayaçla yönlendirmeli.`);
  }
  return Object.keys(kodlar).length;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  try {
    verifyBookQr(JSON.parse(readFileSync(new URL('../vercel.json', import.meta.url), 'utf8')));
    console.log('NöroTerbiye: 3 basılı QR adresi sayaç sayfasıyla yerinde, hedefleri aynı.');
    verifyIyilikPages();
    console.log('İyiliklerle Büyüyorum: /iyilik/ ve 3 basılı kitap adresi yerinde.');
    verifyBirBeyitPage();
    console.log('Şair Ne Demek İstedi?: /52beyit/ (dış karekod), /aruz/ (iç karekod) ve eski adres yönlendirmesi yerinde.');
    verifyMasalPages();
    console.log('Pedagojik Masallar: /masal/ ve 7 basılı karekod adresi yerinde.');
    console.log(`Karekod sayacı: /k/ altında ${verifyKarekodPages()} karekod sayfası yerinde.`);
  } catch (error) {
    console.error(`Yayın durduruldu: ${error.message}`);
    process.exitCode = 1;
  }
  // Yalnız Vercel yayınında: etiketi unutulmuş sayfalara ziyaret sayacını ekle (depoya dokunmaz).
  if (process.env.VERCEL && !process.exitCode) {
    try {
      const { sayacEkle } = await import('./sayac-ekle.mjs');
      const { eklenen, ortak, taranan } = sayacEkle(fileURLToPath(new URL('..', import.meta.url)));
      console.log(`Ziyaret sayacı: ${taranan} sayfa tarandı, ${eklenen} sayfaya Vercel etiketi, ${ortak} sayfaya ortak sayaç (lib/sayac.js) eklendi.`);
    } catch (error) {
      console.warn(`UYARI: ziyaret sayacı eklenemedi (yayın sürüyor): ${error.message}`);
    }
  }
}
