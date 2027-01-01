// node yap.mjs → cikti/ (özel deneme sayfası) ve site/ (raufenc.com/mahya)
import { build } from 'esbuild'; import fs from 'fs';
const fontlar = [['Marcellus', 'marcellus', 400], ['Alegreya Sans', 'alegreya-sans', 400], ['Alegreya Sans', 'alegreya-sans', 700]];
const site = `<script>/* Hediye adları sunucuya ve sayaca gitmesin diye adresten hemen alınır. */(function(){var h=location.hash;try{if(/^#h-/.test(h)){sessionStorage.setItem('mahya-h',h);history.replaceState(null,'',location.pathname)}else if(!h){h=(performance.getEntriesByType('navigation')[0]||{}).type==='reload'?sessionStorage.getItem('mahya-h')||'':''}}catch(e){}window.HEDIYE=h})()</script>
<meta name="description" content="İki minarenin arasında karanlıkta bir söz asılı. Parmağını gezdir, kandilleri yak, oku; sonra sen de sevdiğine bir mahya as. Ücretsiz, üyeliksiz.">
<link rel="canonical" href="https://raufenc.com/mahya/">
<meta property="og:type" content="website"><meta property="og:locale" content="tr_TR"><meta property="og:site_name" content="Rauf Enç"><meta property="og:url" content="https://raufenc.com/mahya/">
<meta property="og:title" content="Sana bir mahya asıldı"><meta property="og:description" content="Ne yazdığını görmek için kandilleri yak."><meta property="og:image" content="https://raufenc.com/mahya/paylas.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.ico">
<script defer src="/lib/sayac.js"></script>
<script defer src="/_vercel/insights/script.js"></script>`;
for (const [d, den] of [['cikti', true], ['site', false]]) { fs.mkdirSync(d, { recursive: true }); let css = '';
  for (const [aile, ad, w] of fontlar) for (const k of ['latin', 'latin-ext']) { const f = `${ad}-${k}-${w}.woff2`; fs.copyFileSync(`node_modules/@fontsource/${ad}/files/${ad}-${k}-${w}-normal.woff2`, d + '/' + f); css += `@font-face{font-family:"${aile}";font-weight:${w};font-display:swap;src:url(${f}) format("woff2");unicode-range:${k === 'latin' ? 'U+0000-00FF,U+0131,U+2000-206F' : 'U+0100-0130,U+0132-02AF,U+1E00-1EFF'}}\n`; }
  await build({ entryPoints: ['kaynak/mahya.js'], bundle: true, format: 'esm', outfile: d + '/mahya.js', minify: true, target: 'es2020', legalComments: 'none', define: { DENEME: String(den) } });
  fs.writeFileSync(d + '/index.html', fs.readFileSync('kaynak/sayfa.html', 'utf8').replace('/*FONT*/', css).replace('<!--SITE-->\n', den ? '' : site + '\n')); }
