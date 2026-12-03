/* Karekod sayacı: ziyareti Vercel Web Analytics'e yazar, sonra kişiyi hedefe gönderir.
   Kullanım (sayfanın <head>'inde, başka sayaç etiketi OLMADAN):
     <meta http-equiv="refresh" content="3; url=HEDEF">
     <script src="/k/git.js" data-hedef="HEDEF"></script>
   Sayım, sayfanın kendi adresiyle (/k/<ad>/, /masal/3/ ...) Web Analytics'te görünür.
   Sayaç yüklenemezse (reklam engelleyici vb.) kişi beklemeden hedefe gider. */
(function () {
  var s = document.currentScript, hedef = s && s.getAttribute('data-hedef');
  if (!hedef) return;
  var gitti = false;
  function git() { if (!gitti) { gitti = true; location.replace(hedef); } }
  window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };
  // Sayaç isteği keepalive ile gider; sayfa kapansa da ulaşır. Kısa pay bırakıp yönlendir.
  window.va('beforeSend', function (e) { setTimeout(git, 250); return e; });
  setTimeout(git, 2000);
  var a = document.createElement('script');
  a.src = '/_vercel/insights/script.js';
  a.onerror = git;
  document.head.appendChild(a);
})();
