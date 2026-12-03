#!/usr/bin/env python3
"""Ziyaret sayacı (Vercel Web Analytics) eksik sayfaları bulur.

  python3 scripts/sayac-denetle.py            # eksikleri listeler (varsa çıkış 1)
  python3 scripts/sayac-denetle.py --duzelt   # eksik sayfaların </head>'inden önce etiketi ekler

Atlananlar: yayına girmeyen _video-studio/, <head>'i olmayan parçalar, anında (0 sn) yönlenen ara
sayfalar ve k/git.js ile sayıp yönlenen karekod sayfaları. Masal sayfaları masal_site.py ile üretilir.
"""
import re, subprocess, sys
from pathlib import Path

KOK = Path(__file__).resolve().parent.parent
ETIKET = '<script defer src="/_vercel/insights/script.js"></script>'
GIT = "/Users/raufenc/pinokio/bin/miniconda/bin/git"


def main():
    duzelt = "--duzelt" in sys.argv
    dosyalar = subprocess.run([GIT, "ls-files", "--", "*.html"], cwd=KOK, capture_output=True,
                              text=True, check=True).stdout.splitlines()
    eksik = []
    for f in dosyalar:
        if f.startswith("_video-studio/"):
            continue
        p = KOK / f
        if not p.exists():
            continue
        t = p.read_text(encoding="utf-8", errors="replace")
        if "_vercel/insights" in t or 'src="/k/git.js"' in t:
            continue
        m = re.search(r"</head>", t, re.I)
        if not m or re.search(r'http-equiv="refresh"\s+content="0', t, re.I):
            continue
        eksik.append(f)
        if duzelt:
            p.write_text(t[:m.start()] + ETIKET + "\n" + t[m.start():], encoding="utf-8")
    for f in eksik:
        print(("eklendi: " if duzelt else "sayaçsız: ") + f)
    print(f"{len(eksik)} sayfa {'düzeltildi' if duzelt else 'sayaçsız'}")
    if eksik and not duzelt:
        sys.exit(1)


if __name__ == "__main__":
    main()
