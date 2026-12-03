import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { verifyBookQr } from '../scripts/verify-book-qr.mjs';

// NöroTerbiye'deki üç basılı adres (Rauf, 26 Eki 2026). 3 Ara 2026'dan beri her biri ziyareti sayan
// bir sayfadır (k/git.js), hedefleri aynıdır.
const config = JSON.parse(readFileSync(new URL('../vercel.json', import.meta.url), 'utf8'));
const root = new URL('..', import.meta.url);
const readSite = (file) => readFileSync(new URL(file, root), 'utf8');
const PAGES = [
  'neuroterbiye-adalet/index.html',
  'neuroterbiye-nasilbuhalegeldik/index.html',
  'neuroterbiye-mhrs/index.html',
];
const withChange = (file, change) => (f) => {
  const html = readSite(f);
  return f === file ? change(html) : html;
};

test('current site preserves the printed book links', () => {
  assert.doesNotThrow(() => verifyBookQr(config, readSite));
});

test('removing any printed page blocks publishing', () => {
  for (const page of PAGES) {
    const read = (f) => { if (f === page) throw new Error('ENOENT'); return readSite(f); };
    assert.throws(() => verifyBookQr(config, read));
  }
});

test('changing a destination or dropping the counter blocks publishing', () => {
  for (const page of PAGES) {
    for (const change of [
      html => html.replaceAll(/data-hedef="[^"]+"/g, 'data-hedef="https://raufenc.com/"'),
      html => html.replace(/content="3; url=[^"]+"/, 'content="3; url=https://raufenc.com/"'),
      html => html.replace('src="/k/git.js"', 'src="/baska.js"'),
      html => html.replace('</head>', '<script src="/k/git.js" data-hedef="https://raufenc.com/"></script></head>'),
    ]) {
      assert.throws(() => verifyBookQr(config, withChange(page, change)));
    }
  }
});

test('a redirect rule that catches a printed address blocks publishing', () => {
  for (const source of ['/neuroterbiye-adalet', '/neuroterbiye-mhrs/', '/neuroterbiye-:ad', '/(.*)', '/:path*']) {
    const shadowed = structuredClone(config);
    shadowed.redirects.unshift({ source, destination: '/', permanent: true });
    assert.throws(() => verifyBookQr(shadowed, readSite), source);
  }
});

test('the counter script must still redirect', () => {
  const read = withChange('k/git.js', js => js.replace('location.replace(hedef)', 'void 0'));
  assert.throws(() => verifyBookQr(config, read));
});

test('removing the Vercel guard fails the repository check', () => {
  const changed = structuredClone(config);
  delete changed.buildCommand;
  assert.throws(() => verifyBookQr(changed, readSite));
});

test('unrelated redirects can still be added', () => {
  const changed = structuredClone(config);
  changed.redirects.push({ source: '/unrelated-old', destination: '/unrelated-new/', permanent: true });
  changed.redirects.push({ source: '/noroterbiye/:path*', destination: '/x/', permanent: false });
  assert.doesNotThrow(() => verifyBookQr(changed, readSite));
});
