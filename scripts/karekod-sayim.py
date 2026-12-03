#!/usr/bin/env python3
"""Karekod ve basılı adres sayımı (Vercel Web Analytics, son en çok 31 gün — Hobby sınırı).

Kullanım:
  python3 scripts/karekod-sayim.py          # son 31 gün
  python3 scripts/karekod-sayim.py 7        # son 7 gün

Anahtar: Vercel CLI girişi (~/Library/Application Support/com.vercel.cli/auth.json).
Süresi geçtiyse önce bir kez `vercel whoami` çalıştır, anahtar tazelenir.
Python SSL sorunu yüzünden istekler curl ile atılır.

Ne sayılır:
  /k/<ad>      karekod sayfası (k/kodlar.json) — her açılış bir okutma
  /k/sair-s108 Şair Ne Demek İstedi? s.108 karekodu (/aruz/?kitap)
  /masal/1..7  Pedagojik Masallar film karekodları
  /iyilik/1..3 İyiliklerle Büyüyorum cilt karekodları
  /52beyit     Şair Ne Demek İstedi? arka kapak (ve eski /bir-beyit-bir-alem)
  /neuroterbiye-adalet, -nasilbuhalegeldik, -mhrs  NöroTerbiye kitabı (3 Ara 2026'dan beri sayılıyor)
"""
import datetime as dt, json, subprocess, sys, urllib.parse
from pathlib import Path

PROJE = "prj_yAsY8JRj5qlITCH23jhaEbmXxnQw"   # rauf-lab = raufenc.com
TAKIM = "team_oljixZeMChjLf1vZZt3xQqLq"
AUTH = Path.home() / "Library/Application Support/com.vercel.cli/auth.json"
BASILI = ["/neuroterbiye-adalet", "/neuroterbiye-nasilbuhalegeldik", "/neuroterbiye-mhrs"] + ["/masal/%d" % i for i in range(1, 8)] + ["/masal", "/iyilik/1", "/iyilik/2", "/iyilik/3", "/52beyit"]


def sorgu(filtre, gun):
    bugun = dt.date.today()
    q = {
        "projectId": PROJE, "teamId": TAKIM, "by": "requestPath", "limit": 100,
        "since": (bugun - dt.timedelta(days=gun)).isoformat(), "until": (bugun + dt.timedelta(days=1)).isoformat(),
        "filter": filtre,
    }
    url = "https://api.vercel.com/v1/query/web-analytics/visits/aggregate?" + urllib.parse.urlencode(q)
    token = json.loads(AUTH.read_text())["token"]
    cikti = subprocess.run(["curl", "-s", "-H", f"Authorization: Bearer {token}", url],
                           capture_output=True, text=True, check=True).stdout
    veri = json.loads(cikti)
    if "error" in veri:
        sys.exit(f"Vercel hatası: {veri['error'].get('message')} (anahtar eskiyse: vercel whoami)")
    return [r for r in veri["data"] if r.get("requestPath") != "Others"]


def tablo(baslik, satirlar):
    print(f"\n{baslik}")
    if not satirlar:
        print("  (kayıt yok)")
        return
    for r in sorted(satirlar, key=lambda r: -r["pageviews"]):
        print(f"  {r['requestPath']:<28} {r['pageviews']:>6} açılış  {r['visitors']:>6} kişi")


def main():
    gun = min(int(sys.argv[1]) if len(sys.argv) > 1 else 31, 31)
    print(f"Son {gun} gün · raufenc.com")
    tablo("Karekod sayfaları (/k/)", sorgu("startswith(requestPath,'/k/')", gun))
    liste = ",".join(f"'{p}'" for p in BASILI)
    tablo("Basılı kitap adresleri", sorgu(f"requestPath in ({liste})", gun))


if __name__ == "__main__":
    main()
