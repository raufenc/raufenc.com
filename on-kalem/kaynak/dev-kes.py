"""Saydam zeminli tek bir dev resminden eklemli, kırılabilir kukla üretir -> dev.json + ../dev.webp
Kullanım: python3 dev-kes.py <dev.png> <cikti.webp>
Resim: önden, ayakta, kollar gövdeden ayrık, zemin saydam. Parça sınırları resmin yüzdesiyle PARCA içinde."""
import sys, json, math, random
import numpy as np, cv2
from shapely.geometry import Polygon, LineString
from shapely.ops import split, unary_union
PARCA = {  # ad: (sıra, eklem noktası, çokgen)
  'ustbacakS': (0, (37, 50), [(28,48),(43,50),(49,58),(45,67),(38,71),(27,69),(28,60)]),
  'altbacakS': (1, (35, 68), [(24,65),(39,65),(46,70),(45,84),(44,93),(20,93),(20,86),(24,82)]),
  'ustbacakR': (0, (63, 50), [(57,50),(72,48),(72,60),(73,68),(62,71),(55,67),(51,58)]),
  'altbacakR': (1, (65, 68), [(60,65),(74,65),(76,82),(80,86),(80,93),(55,93),(55,84),(54,70)]),
  'govde':     (2, (50, 48), [(30,12),(46,15),(57,15),(68,12),(71,20),(69,32),(67,40),(65,46),(66,50),(58,53),(52,59),(47,59),(42,53),(33,50),(35,46),(33,40),(30,30),(29,20)]),
  'bas':       (3, (49.5, 21), [(43,11),(56,11),(57.5,19),(54,23.5),(45,23.5),(42,18)]),
  'ustkolS':   (4, (26, 23), [(22,12),(33,12),(32.5,27),(30,33),(30,40),(27,43.5),(19,43),(14,38),(12,30),(14,18)]),
  'onkolS':    (5, (19, 41), [(3,34),(14,34),(20,40),(28,41),(27,50),(24,56),(26,65),(20,70),(3,69)]),
  'ustkolR':   (4, (74, 23), [(67,12),(79,12),(88,18),(89,30),(87,39),(81,43),(73,43.5),(70,40),(70,33),(67.5,27)]),
  'onkolR':    (5, (81, 41), [(98,34),(86,34),(80,40),(72,41),(73,50),(76,56),(74,65),(80,70),(98,69)]),
}
KIRIK = {'govde': 6, 'bas': 2, 'ustkolS': 3, 'ustkolR': 3, 'onkolS': 3, 'onkolR': 3}
im = cv2.imread(sys.argv[1], cv2.IMREAD_UNCHANGED); assert im.shape[2] == 4, 'saydam PNG gerekir'
H0, W0 = im.shape[:2]; ys, xs = np.where(im[..., 3] > 128); y0, y1, x0, x1 = ys.min(), ys.max(), xs.min(), xs.max()
# çokgenler, dev'in kutusu (x 4-96, y 12-92) üzerinden ölçülür: başka resimde de oturur
K = (4.0, 12.0, 95.7, 91.7)
def px(p): return (x0 + (p[0]-K[0])/(K[2]-K[0])*(x1-x0), y0 + (p[1]-K[1])/(K[3]-K[1])*(y1-y0))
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
json.dump(sonuc, open('dev.json', 'w'), separators=(',', ':')); print({k: len(v['k']) for k, v in sonuc['parca'].items()}, TW, TH)
