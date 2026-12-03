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
    kapsam = f"(requestPath eq '/{bolum}' or startswith(requestPath,'/{bolum}/'))" if bolum else ""
    olay_f = (kapsam + " and " if kapsam else "") + "contains(requestPath,'/olay/')"
    ortak["filter"] = (kapsam + " and " if kapsam else "") + "not contains(requestPath,'/olay/')"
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
    olaylar(ortak, olay_f)


ADLAR = {
    "sure-1dk": "1 dakikadan fazla kaldı", "sure-5dk": "5 dakikadan fazla kaldı", "sure-15dk": "15 dakikadan fazla kaldı",
    "dinledi": "ses dinledi", "izledi": "video izledi", "dis-baglanti": "dışarı giden bağlantıya tıkladı",
    "boyandi": "boyamaya başladı", "bitirdi": "boyamayı bitirdi (Bitti)", "indirdi": "resmini indirdi",
    "test-basladi": "teste başladı", "test-yarisi": "testin yarısına geldi",
    "test-bitirdi": "testi bitirdi (sonucu gördü)", "test-paylasti": "sonucunu paylaştı",
    "beyit": "beyit açtı", "kart": "kart açtı", "album-tamam": "36 kartı tamamladı",
    "oyun-basladi": "oyuna başladı", "oyun-bitti": "oyunu bitirdi", "vurus-denedi": "ritim vurmayı denedi",
}


def olaylar(ortak, olay_f):
    """/olay/ kayıtları (lib/sayac.js): gerçek sayfa değil, ne yapıldığının sayımı."""
    satir = api("aggregate", by="requestPath", limit=100, **{**ortak, "filter": olay_f})
    satir = [r for r in satir if r.get("requestPath") != "Others"]
    if not satir:
        return
    toplam, ayrinti, huni = {}, {}, {}
    for r in satir:
        bolum, kalan = r["requestPath"].strip("/").split("/olay/", 1)
        parca = kalan.strip("/").split("/")
        ad, ayr = parca[0], "/".join(parca[1:])
        anahtar = (bolum, ad)
        t = toplam.setdefault(anahtar, [0, 0]); t[0] += r["visitors"]; t[1] += r["pageviews"]
        if ayr:
            ayrinti.setdefault(anahtar, []).append((ayr, r["pageviews"]))
        if ad.startswith("test-") and ayr:
            huni.setdefault(ayr, {})[ad] = r["visitors"]
    bolumler = sorted({b for b, _ in toplam})
    print("\nNe yaptılar (olay sayımı; 'kişi' ayrıntılar toplandığı için yaklaşık)")
    for b in bolumler:
        if len(bolumler) > 1:
            print(f"  [{b}]")
        for (bb, ad), (k, n) in sorted(toplam.items(), key=lambda x: -x[1][1]):
            if bb != b:
                continue
            print(f"    {ADLAR.get(ad, ad):<40} {k:>5} kişi {n:>6} kez")
            ust = sorted(ayrinti.get((bb, ad), []), key=lambda x: -x[1])[:5]
            if ust and not ad.startswith("test-"):
                print("      en çok: " + ", ".join(f"{a} ({n2})" for a, n2 in ust))
    if huni:
        print("\nTestler (kişi): başladı → yarısı → bitirdi → paylaştı · bitirme oranı")
        for test, h in sorted(huni.items(), key=lambda x: -x[1].get("test-basladi", 0)):
            b, y, s, pay = (h.get(k, 0) for k in ("test-basladi", "test-yarisi", "test-bitirdi", "test-paylasti"))
            oran = f"%{round(100 * s / b)}" if b else "-"
            print(f"  {test:<30} {b:>4} → {y:>4} → {s:>4} → {pay:>4}   {oran:>5}")


if __name__ == "__main__":
    main()
