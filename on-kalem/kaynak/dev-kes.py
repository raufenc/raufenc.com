"""Saydam zeminli tek bir dev resminden eklemli, kırılabilir kukla üretir -> <ad>.json + ../<ad>.webp
Kullanım: python3 dev-kes.py <dev1.png> <../dev1.webp> <dev1.json>
Resim: önden, ayakta, kollar gövdeden ayrık, zemin saydam. Parça sınırları resmin ölçüsüyle SOL içinde."""
import sys, json, math, random
import numpy as np, cv2
from shapely.geometry import Polygon, LineString
from shapely.ops import split, unary_union
SOL = {  # sol yan ve orta; ad: (sıra, eklem, çokgen). Ölçü: 1086x1448 px çizim. Sağ yan aynadan gelir.
  'ustbacakS': (0, (410, 640), [(330,600),(470,590),(525,740),(505,830),(440,945),(380,925),(265,915),(270,700)]),
  'altbacakS': (1, (355, 900), [(300,868),(410,868),(452,950),(482,1030),(475,1120),(412,1210),(432,1340),(448,1446),(100,1446),(105,1350),(165,1300),(165,1200),(185,1000)]),
  'govde':     (2, (545, 610), [(400,90),(690,90),(705,180),(775,235),(805,330),(795,425),(745,462),(700,522),(750,560),(745,620),(640,645),(600,780),(490,780),(450,645),(325,620),(325,560),(380,522),(335,462),(278,425),(272,330),(315,260),(372,185)]),
  'bas':       (3, (547, 190), [(482,40),(612,40),(632,165),(590,200),(505,200),(462,165)]),
  'ustkolS':   (4, (265, 250), [(40,100),(180,0),(402,0),(408,120),(372,195),(348,278),(275,330),(272,440),(215,500),(150,545),(68,470),(62,340),(40,300)]),
  'onkolS':    (5, (140, 490), [(0,440),(75,440),(190,490),(250,560),(250,660),(205,705),(252,780),(252,885),(130,960),(15,925),(0,840)]),
}
BAS2 = [(488,60),(560,0),(668,0),(668,110),(618,150),(612,215),(500,222),(478,170)]  # boynuzlu kara dev
ikinci = 'dev2' in sys.argv[3]
def kay(p): x, y = p; return (x, y + (27*min(1, max(0, (y-200)/240), 1)*min(1, max(0, (1300-y)/300)) if ikinci else 0))
PARCA = {}
for ad, (z, e, c) in SOL.items():
    if ad == 'bas' and ikinci: c = BAS2
    PARCA[ad] = (z, kay(e), [kay(p) for p in c] if not (ad == 'bas' and ikinci) else c)
    ayna = 1060 if 'bacak' in ad else 1078
    if ad.endswith('S'): PARCA[ad[:-1]+'R'] = (z, kay((ayna-e[0], e[1])), [kay((ayna-x, y)) for x, y in c][::-1])
KIRIK = {'govde': 6, 'bas': 2, 'ustkolS': 3, 'ustkolR': 3, 'onkolS': 3, 'onkolR': 3}
im = cv2.imread(sys.argv[1], cv2.IMREAD_UNCHANGED); assert im.shape[2] == 4, 'saydam PNG gerekir'
H0, W0 = im.shape[:2]; ys, xs = np.where(im[..., 3] > 128); y0, y1, x0, x1 = ys.min(), ys.max(), xs.min(), xs.max()
def px(p): return (p[0]*W0/1086, p[1]*H0/1448)
pay = 6; kes = im[max(0,y0-pay):y1+pay, max(0,x0-pay):x1+pay]; ox, oy = max(0,x0-pay), max(0,y0-pay)
boy = 1000; o = boy/kes.shape[0]; kucuk = cv2.resize(kes, None, fx=o, fy=o, interpolation=cv2.INTER_AREA)
# kenar sızmasın: saydam bölgeye komşu rengi yay
a = kucuk[..., 3]; rgb = kucuk[..., :3].copy(); m = (a < 250).astype(np.uint8); rgb = cv2.inpaint(rgb, cv2.dilate(m, np.ones((3,3))) & cv2.dilate((a > 5).astype(np.uint8), np.ones((9,9))), 3, cv2.INPAINT_TELEA)
cv2.imwrite(sys.argv[2], np.dstack([rgb, a]), [cv2.IMWRITE_WEBP_QUALITY, 86])
TH, TW = kucuk.shape[:2]; yukseklik = (y1-y0)*o; ay = (y1-oy)*o; cx = ((x0+x1)/2-ox)*o
def birim(p): return (round((p[0]-cx)/yukseklik, 4), round((ay-p[1])/yukseklik, 4))
mask = cv2.morphologyEx((a > 110).astype(np.uint8), cv2.MORPH_CLOSE, np.ones((9,9))); ks, _ = cv2.findContours(mask, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE); sil = unary_union([Polygon(k[:,0,:]).buffer(0) for k in ks if len(k) > 30])
def parcala(g): return [g] if g.geom_type == 'Polygon' else [q for q in getattr(g, 'geoms', []) if q.geom_type == 'Polygon']
def catlak(r, x, y, a, L): return LineString([(x+math.cos(a)*t*L-math.sin(a)*k, y+math.sin(a)*t*L+math.cos(a)*k) for t, k in [(t/7-1, r.uniform(-9, 9)) for t in range(15)]])
def bol(g, n, r):
    ps = [g]
    for _ in range(40):
        if len(ps) >= n: break
        ps.sort(key=lambda p: -p.area); b = ps.pop(0); a0, b0, a1, b1 = b.bounds; yan = (a1-a0) > (b1-b0)
        q = [x for x in split(b, catlak(r, r.uniform(a0+.35*(a1-a0), a1-.35*(a1-a0)), r.uniform(b0+.35*(b1-b0), b1-.35*(b1-b0)), (math.pi/2 if yan else 0)+r.uniform(-.5, .5), 900)).geoms if x.area > 250]
        ps += q if len(q) > 1 and min(x.area for x in q) > .16*b.area else [b]
    return ps
r = random.Random(7); sonuc = {'oran': round(TW/TH, 4), 'boy': round(TH/yukseklik, 4), 'taban': round((TH-ay)/yukseklik, 4), 'sol': round(cx/yukseklik, 4), 'parca': {}}
for ad, (sira, ek, cok) in PARCA.items():
    g = Polygon([((px(p)[0]-ox)*o, (px(p)[1]-oy)*o) for p in cok]).buffer(0).intersection(sil); g = max(parcala(g), key=lambda p: p.area); e = px(ek)
    sonuc['parca'][ad] = {'z': sira, 'e': birim(((e[0]-ox)*o, (e[1]-oy)*o)), 'k': [[birim(p) for p in list(q.simplify(1.6).exterior.coords)[:-1]] for q in bol(g, KIRIK.get(ad, 3), r)]}
json.dump(sonuc, open(sys.argv[3], 'w'), separators=(',', ':')); print({k: len(v['k']) for k, v in sonuc['parca'].items()}, TW, TH)
