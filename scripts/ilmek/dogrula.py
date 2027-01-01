#!/usr/bin/env python3
"""İlmek İlmek Maarif: resmî alıntı denetimi.
Kullanım: python3 dogrula.py <ortak-metin.pdf>   (kaynak: mufredat.meb.gov.tr, Ortak Metin 2025, 158 s.)
Her kavramın `r` alanını, `s` ile verilen basılı sayfada (PDF sayfası = s + 1) kelimesi kelimesine arar."""
import json, re, subprocess, sys, pathlib
B = pathlib.Path(__file__).parent
js = "import a from './kavramlar-1.mjs';import b from './kavramlar-2.mjs';console.log(JSON.stringify([...a,...b]))"
K = json.loads(subprocess.run(['node', '--input-type=module', '-e', js], cwd=B, capture_output=True, text=True, check=True).stdout)
def d(s):
    s = s.replace('İ', 'i').replace('I', 'ı').lower()
    return re.sub(r'[^0-9a-zçğıöşüâîû]+', '', s)
S = {}
def sayfa(p):
    if p not in S:
        S[p] = [d(subprocess.run(['pdftotext', *ek, '-f', str(p), '-l', str(p), sys.argv[1], '-'], capture_output=True, text=True).stdout) for ek in ([], ['-raw'], ['-layout'])]
    return S[p]
kotu = 0; ids = set()
for k in K:
    if k['id'] in ids: print('ÇİFT KİMLİK', k['id']); kotu += 1
    ids.add(k['id'])
    for alan in ('id','ad','a','s','r','n','o','en'):
        if not k.get(alan): print('EKSİK', k['id'], alan); kotu += 1
    for par in k['r'].split('…'):
        q = d(par)
        if not any(q in t for t in sayfa(k['s'] + 1)):
            yer = [p for p in range(2, 159) if any(q in t for t in sayfa(p))]
            kotu += 1; print('BULUNAMADI', k['id'], 's.', k['s'], '-> başka sayfa:', [p - 1 for p in yer] or 'YOK', '|', par[:90])
E = json.loads(subprocess.run(['node', '--input-type=module', '-e', "import {EYLEM,KOD} from './duraklar.mjs';console.log(JSON.stringify([...EYLEM.map(e=>[e[1],e[2]]),...KOD.filter(k=>k[0]!='TDB.9.4.3').map(k=>[k[0],k[1]])]))"], cwd=B, capture_output=True, text=True, check=True).stdout)
for kod, m in E:  # eylem ve kod örnekleri: kod ile metin aynı sayfada mı
    if not any(d(kod) in t and d(m) in t for p in range(16, 159) for t in sayfa(p)): kotu += 1; print('BULUNAMADI', kod, m)
print(len(E), 'kod örneği'); print(len(K), 'kavram;', kotu, 'sorun'); sys.exit(bool(kotu))
