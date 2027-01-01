# On Kalem: yapım notu

`../oyun.js` bu klasörden derlenir; elle düzenlenmez.

    npm i three esbuild
    npx esbuild oyun.js --bundle --minify --format=esm --target=es2021 --charset=utf8 --outfile=../oyun.js

- `icerik.js`: kelimeler, basamaklar, metinler. Kelime eklerken: TDK yazımı, şapkasız, en çok 11 harf. Hürmet edilen kelime `KIYMETLI` listesine konur (kırılmaz, altın olur). Meâl ve hadîs-i şerîf kaynağı yazılmadan eklenmez.
- `sahne.js`: three.js sahnesi. `ses.js`: tarayıcıda üretilen sesler. `oyun.js`: akış ve kayıt (localStorage `onkalem-v1`).
- `harf-kes.py`: Rowdies yazı tipinden harf ve kırık parçalarını üretir (`harfler.json`).
- Değişiklikten sonra `index.html` içindeki `?v=` sayılarını artır.
- `#kayit` ile açınca `window.__ok` kare kare ilerletmeye izin verir (tanıtım videosu böyle çekildi).
