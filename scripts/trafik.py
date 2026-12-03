#!/usr/bin/env python3
"""Bir bölümün (ya da bütün sitenin) trafiği — Vercel Web Analytics, son en çok 31 gün (Hobby sınırı).

Kullanım:
  python3 scripts/trafik.py                 # bütün site, son 31 gün
  python3 scripts/trafik.py iyilik          # /iyilik ve altındaki bütün sayfalar
  python3 scripts/trafik.py noroterbiye 7   # son 7 gün

Gösterir: toplam kişi ve sayfa görüntüleme, gün gün, en çok bakılan sayfalar, nereden gelindiği,
ülke ve cihaz. Anahtar: Vercel CLI girişi; süresi geçtiyse önce `vercel whoami`.
"""
import datetime as dt, json, subprocess, sys, urllib.parse
from pathlib import Path

PROJE = "prj_yAsY8JRj5qlITCH23jhaEbmXxnQw"   # rauf-lab = raufenc.com
TAKIM = "team_oljixZeMChjLf1vZZt3xQqLq"
AUTH = Path.home() / "Library/Application Support/com.vercel.cli/auth.json"
TOKEN = None


def api(uc, **q):
    global TOKEN
    TOKEN = TOKEN or json.loads(AUTH.read_text())["token"]
    q.update(projectId=PROJE, teamId=TAKIM)
    url = f"https://api.vercel.com/v1/query/web-analytics/visits/{uc}?" + urllib.parse.urlencode(q)
    cikti = subprocess.run(["curl", "-s", "-H", f"Authorization: Bearer {TOKEN}", url],
                           capture_output=True, text=True, check=True).stdout
    veri = json.loads(cikti)
    if "error" in veri:
        sys.exit(f"Vercel hatası: {veri['error'].get('message')} (anahtar eskiyse: vercel whoami)")
    return veri["data"]


def main():
    args = [a for a in sys.argv[1:]]
    gun = 31
    if args and args[-1].isdigit():
        gun = min(int(args.pop()), 31)
    bolum = args[0].strip("/") if args else ""
    bugun = dt.date.today()
    ortak = {"since": (bugun - dt.timedelta(days=gun - 1)).isoformat(),
             "until": (bugun + dt.timedelta(days=1)).isoformat()}
    if bolum:
        ortak["filter"] = f"requestPath eq '/{bolum}' or startswith(requestPath,'/{bolum}/')"
    ad = f"/{bolum}/" if bolum else "bütün site"

    gunluk = api("aggregate", by="day", limit=40, **ortak)
    kisi = sum(r["visitors"] for r in gunluk)
    sayfa = sum(r["pageviews"] for r in gunluk)
    print(f"{ad} · son {gun} gün: {kisi} kişi-gün, {sayfa} sayfa görüntüleme")
    if not sayfa:
        print("  Bu dönemde kayıt yok.")
        return

    print("\nGün gün (kişi / sayfa)")
    en = max(r["pageviews"] for r in gunluk) or 1
    for r in gunluk:
        if r["pageviews"]:
            cubuk = "█" * max(1, round(24 * r["pageviews"] / en))
            print(f"  {r['timestamp'][:10]}  {r['visitors']:>4} / {r['pageviews']:<5} {cubuk}")

    for baslik, boyut, n in [("En çok bakılan sayfalar", "requestPath", 15),
                             ("Nereden geldiler", "referrerHostname", 8),
                             ("Ülke", "country", 6), ("Cihaz", "deviceType", 4)]:
        print(f"\n{baslik}")
        for r in api("aggregate", by=boyut, limit=n, **ortak):
            etiket = r.get(boyut) or ("(doğrudan: adres, karekod, WhatsApp…)" if boyut == "referrerHostname" else "?")
            print(f"  {etiket:<42} {r['visitors']:>5} kişi {r['pageviews']:>6} sayfa")


if __name__ == "__main__":
    main()
