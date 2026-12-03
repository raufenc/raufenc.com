#!/usr/bin/env python3
"""index.html'i ve basılı QR sayfalarını (1/, 2/, 3/) tek şablondan yazar.
Basılı adresler (/iyilik/1/ 2/ 3/) silinmez/taşınmaz; her biri <base href="/iyilik/"> içerir ve #kitap/N açar."""
import pathlib
ROOT = pathlib.Path(__file__).resolve().parent.parent
NAV = [('home', 'home', 'Ana sayfa'), ('konular', 'book', 'Konular'), ('boya', 'paint', 'Boya'), ('defter', 'star', 'Defterim'), ('buyuk', 'people', 'Büyükler')]
def page(book=None):
    pre = ''
    if book:
        pre = f'\n  <script>window.__iyKitap={book};if(!location.hash||location.hash==="#home"){{history.replaceState(null,"","/iyilik/#kitap/{book}")}}</script>'
    nav = ''.join(f'<a href="#{k}" data-nav="{k}" data-icon="{ic}"><i></i>{t}</a>' for k, ic, t in NAV)
    return f'''<!doctype html>
<html lang="tr">
<head>
  <meta charset="UTF-8">
  <base href="/iyilik/">{pre}
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <meta name="theme-color" content="#234c3c">
  <meta name="description" content="İyiliklerle Büyüyorum: kitabındaki sayfayı bul, dinle, oyna ve boya. Reklamsız, üyeliksiz, çevrimdışı çalışır.">
  <title>İyiliklerle Büyüyorum · Dinle, oyna, boya</title>
  <link rel="canonical" href="https://raufenc.com/iyilik/{f"{book}/" if book else ""}">
  <meta property="og:type" content="website">
  <meta property="og:title" content="İyiliklerle Büyüyorum · Dinle, oyna, boya">
  <meta property="og:description" content="Üç ciltlik boyama kitabının dijital keşif bahçesi: sesli anlatım, kitabın sayfalarını boyama, aile köşesi.">
  <meta property="og:url" content="https://raufenc.com/iyilik/{f"{book}/" if book else ""}">
  <meta property="og:image" content="https://raufenc.com/iyilik/vitrin/iyilik-og.jpg">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" type="image/svg+xml" href="assets/icon.svg">
  <link rel="apple-touch-icon" href="assets/icon-192.png">
  <link rel="manifest" href="manifest.webmanifest">
  <link rel="preload" as="font" type="font/woff2" href="font/nunito-latin.woff2" crossorigin>
  <link rel="preload" as="font" type="font/woff2" href="font/nunito-latin-ext.woff2" crossorigin>
  <link rel="stylesheet" href="css/app.css">
  <script type="module" src="js/app.js"></script>
  <script>window.va=window.va||function(){{(window.vaq=window.vaq||[]).push(arguments)}};
  /* Sayaç (3 Ara 2026): #kitap/1 gibi iç sayfalar /iyilik/kitap/1/ olarak sayılır; basılı cilt karekodu ilk açılışta /iyilik/1/ olarak.
     Olaylar /iyilik/olay/<ad>/ olarak sayılır (kişisel bilgi yok): boyandi/<cilt>/<sayfa>, bitirdi/…, indirdi/…, sure-1dk, sure-5dk, sure-15dk (sayfa açık ve görünürken geçen süre). */
  (function(){{var ilk=true,kuyruk=[];window.iyOlay=function(ad){{kuyruk.push(String(ad).replace(/[^a-z0-9\/_-]/gi,""));va("pageview",{{}})}};
  va("beforeSend",function(e){{if(e.type!=="pageview")return e;var p;if(kuyruk.length)p="/iyilik/olay/"+kuyruk.shift()+"/";else{{var h=location.hash.replace(/^#\/?/,"").replace(/[^a-z0-9\/_-]/gi,"");p="/iyilik/"+(h&&h!=="home"?h+"/":"");if(ilk&&window.__iyKitap)p="/iyilik/"+window.__iyKitap+"/";ilk=false}}e.url=location.origin+p;return e}});
  addEventListener("hashchange",function(){{va("pageview",{{}})}});
  var sn=0,esik=[[60,"sure-1dk"],[300,"sure-5dk"],[900,"sure-15dk"]];setInterval(function(){{if(document.hidden||!esik.length)return;sn+=15;if(sn>=esik[0][0])iyOlay(esik.shift()[1])}},15000)}})();</script>
  <script defer src="/_vercel/insights/script.js"></script>
</head>
<body>
  <a class="skip" href="#main">İçeriğe geç</a>
  <header class="top"><a class="brand" href="#home" aria-label="İyiliklerle Büyüyorum ana sayfa"><img src="assets/icon.svg" alt="" width="38" height="38"><span>İyiliklerle Büyüyorum</span></a><button class="ibtn" id="snd" aria-pressed="true" aria-label="Sesli ipuçları"></button></header>
  <main id="main" tabindex="-1"><noscript><p style="padding:20px">Bu site JavaScript ile çalışır. Lütfen tarayıcınızda JavaScript'i açın.</p></noscript></main>
  <nav class="nav" aria-label="Ana menü">{nav}</nav>
  <div id="toast" role="status" aria-live="polite"></div>
</body>
</html>
'''
(ROOT / 'index.html').write_text(page(), encoding='utf-8')
for n in (1, 2, 3):
    d = ROOT / str(n); d.mkdir(exist_ok=True)
    (d / 'index.html').write_text(page(n), encoding='utf-8')
print('yazıldı')
