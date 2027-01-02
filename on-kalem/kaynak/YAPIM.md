# On Kalem: yapım notu

`../oyun.js` bu klasörden derlenir; elle düzenlenmez.

    npm i three esbuild
    npx esbuild oyun.js --bundle --minify --format=esm --target=es2021 --charset=utf8 --outfile=../oyun.js

- `icerik.js`: kelimeler, basamaklar, metinler. Kelime eklerken: TDK yazımı, şapkasız, en çok 11 harf. Hürmet edilen kelime `KIYMETLI` listesine konur (kırılmaz, altın olur). Meâl ve hadîs-i şerîf kaynağı yazılmadan eklenmez.
- `sahne.js`: three.js sahnesi. `ses.js`: tarayıcıda üretilen sesler. `oyun.js`: akış ve kayıt (localStorage `onkalem-v2`).
- `harf-kes.py`: Alegreya Sans Black yazı tipinden harf ve kırık parçalarını üretir (`harfler.json`).
- Değişiklikten sonra `index.html` içindeki `?v=` sayılarını artır.
- `#kayit` ile açınca `window.__ok` kare kare ilerletmeye izin verir (tanıtım videosu böyle çekildi).
- Âyet ve hadîs metinlerinde `S.vakur` açıktır: patlama, konfeti, çarpma karesi ve ses yazısı çıkmaz. Böyle kalmalı.
- Kırılan kelimelere insan, hayvan, çiçek, yiyecek ve kişi adı konmaz.
- Hata sahneyi karartmaz, seriyi sıfırlamaz; yalnız bulunulan kademenin tabanına indirir.
- **Surlar (`kale.js`)**: ova `../ova.webp` (16:9, ufuk yukarıdan %42), dev `../dev.webp`. Dev tek saydam resimden kesilir: `python3 dev-kes.py dev.png ../dev.webp` (eklemler `PARCA` içinde yüzdeyle). Resimler yüklenemezse oyun kendiliğinden taş kırma ekranıyla açılır.
- Resimler Codex ile çizilir (Rauf, 2 Ocak 2027). Higgsfield kullanılmaz.
- Zorluk, oyuncunun ölçülen hızından hesaplanır (`kaleAkis`); dev durdurdukça ısınır (`M.isi`), sur vurulunca gevşer.
