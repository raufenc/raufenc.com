#!/usr/bin/env python3
"""Karekod yönlendirme sayfalarını üretir: k/kodlar.json -> k/<ad>/index.html

Her karekod raufenc.com/k/<ad>/ adresine basılır. Sayfa ziyareti sayar (k/git.js,
Vercel Web Analytics) ve kişiyi hedefe gönderir. Hedef her yer olabilir: bu sitenin
bir sayfası, GitHub Pages sitesi, YouTube, PDF...

Kullanım:
  python3 scripts/karekod.py            # sayfaları yazar
  python3 scripts/karekod.py --denetle  # yalnız denetler, yazmaz (eksik/fazla sayfa varsa çıkış 1)
Sayım raporu: python3 scripts/karekod-sayim.py
"""
import html, json, re, sys
from pathlib import Path

KOK = Path(__file__).resolve().parent.parent
K = KOK / "k"
AD = re.compile(r"^[a-z0-9]+(?:-[a-z0-9]+)*$")


def sayfa(ad, hedef):
    h = html.escape(hedef, quote=True)
    return f"""<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Açılıyor… · raufenc.com</title>
<meta name="robots" content="noindex">
<link rel="canonical" href="https://raufenc.com/k/{ad}/">
<meta http-equiv="refresh" content="3; url={h}">
<script src="/k/git.js" data-hedef="{h}"></script>
<style>html,body{{margin:0}}body{{font-family:Georgia,"Times New Roman",serif;background:#f6f1e7;color:#2a2320;min-height:100vh;display:flex;align-items:center;justify-content:center;padding:24px;text-align:center}}a{{color:inherit}}p{{font-size:18px;line-height:1.5;margin:10px 0}}</style>
</head>
<body>
<main><p>Açılıyor…</p><p><a href="{h}">Açılmazsa buraya dokunun</a></p></main>
</body>
</html>
"""


def main():
    denetle = "--denetle" in sys.argv
    veri = json.loads((K / "kodlar.json").read_text(encoding="utf-8"))["kodlar"]
    hata = []
    for ad, k in veri.items():
        if not AD.match(ad):
            hata.append(f"geçersiz ad: {ad}")
        hedef = (k or {}).get("hedef", "")
        if not re.match(r"^(https://|/)", hedef):
            hata.append(f"{ad}: hedef https:// ya da / ile başlamalı")
    if hata:
        sys.exit("\n".join(hata))
    eksik = []
    for ad, k in veri.items():
        yol = K / ad / "index.html"
        icerik = sayfa(ad, k["hedef"])
        if yol.exists() and yol.read_text(encoding="utf-8") == icerik:
            continue
        eksik.append(ad)
        if not denetle:
            yol.parent.mkdir(exist_ok=True)
            yol.write_text(icerik, encoding="utf-8")
    sahipsiz = [p.name for p in K.iterdir() if p.is_dir() and p.name not in veri]
    if sahipsiz:
        print("UYARI: kodlar.json'da olmayan klasör (basılıysa silme!):", ", ".join(sahipsiz))
    if denetle:
        if eksik:
            sys.exit("güncel değil: " + ", ".join(eksik) + " -> python3 scripts/karekod.py")
        print(f"{len(veri)} karekod sayfası güncel")
    else:
        print(f"{len(veri)} karekod, {len(eksik)} sayfa yazıldı" + (f": {', '.join(eksik)}" if eksik else ""))


if __name__ == "__main__":
    main()
