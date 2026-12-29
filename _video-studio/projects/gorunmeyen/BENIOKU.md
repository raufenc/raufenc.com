# Görünmeyen (kısa film)

88 saniyelik dikey film. Bütün görüntü kodla çizilir: tek bir ışık çizgisi sahneleri çizer, sonunda dünyaya dönüşür. Kahraman hiç görünmez, yalnız bıraktığı ışık görünür.

Bu film stüdyonun storyboard motorunu kullanmaz; kendi betikleri vardır.

```bash
cd _video-studio/projects/gorunmeyen
node cek.cjs kare 12.9,61,86     # kontrol kareleri → kare/
python3 mix.py                   # ses izi → miks.wav (tam), miks_sade.wav (mırıltısız)
node cek.cjs video 30 4          # görüntü → goruntu.mp4 (yaklaşık 3 dakika)
node cek.cjs kapak               # kapak → cikti/gorunmeyen-kapak.jpg
ffmpeg -i goruntu.mp4 -i miks.wav -c:v copy -c:a aac -b:a 224k -movflags +faststart cikti/gorunmeyen.mp4
```

- `film.js`: sahneler, kamera, altyazılar (`SUB`) ve künye. Her kare yalnız saniyeye bağlıdır, bu yüzden parça parça çekilebilir.
- `mix.py`: anlatım cümlelerinin yerleri (`SEG`) ve efektler.
- Tempo: sahneler, altyazılar ve sesler iç zamanla yazılıdır. Film hızını yalnız `film.js` içindeki `WARP` tablosu belirler; `mix.py` aynı tabloyu okur.

## Değiştirilmemesi gerekenler

- "Allahü teâlâ gördü." cümlesinde ekrana yeni bir ışık ya da parıltı eklenmez, arkasından çizim geçmez. İlk sürümdeki orta parıltı göze benzediği için kaldırıldı.
- Defter bir bakkal hesap defteridir (sütunlar, çetele). Harfe benzeyen yazı konmaz; Mushaf sanılabilir.

## Dosyalar

- `ses/`: anlatım (Rauf Enç'in sesi, ElevenLabs v4), insan sesiyle mırıltı ve efektler. Çalgı kullanılmaz.
- `land.js`: Natural Earth 110m kıyı verisi (kamu malı); `geo/nokta.cjs` üretir (`world-atlas` ve `topojson-client` gerekir).
- `paylasim-metinleri.md`: sosyal medya metinleri.
