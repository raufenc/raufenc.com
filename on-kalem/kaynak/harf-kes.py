"""Rowdies Bold harflerini 3B için çokgenlere çevirir ve kırılma parçalarına böler -> harfler.json
Kullanım: python3 harf-kes.py <rowdies-latin-700.woff2> <rowdies-latin-ext-700.woff2>"""
import sys, json, random, math
from fontTools.ttLib import TTFont
from fontTools.pens.recordingPen import DecomposingRecordingPen
from shapely.geometry import Polygon, MultiPoint, Point
from shapely.ops import unary_union, voronoi_diagram
from shapely.affinity import scale

HARFLER = "ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZQWX"
fontlar = [TTFont(p) for p in sys.argv[1:3]]
N = 5  # eğri bölme sayısı

def konturlar(f, ad):
    pen = DecomposingRecordingPen(f.getGlyphSet()); f.getGlyphSet()[ad].draw(pen)
    out, cur = [], []
    for op, a in pen.value:
        if op == 'moveTo': cur = [a[0]]
        elif op == 'lineTo': cur.append(a[0])
        elif op == 'qCurveTo':
            pts = list(a); p0 = cur[-1]
            for i in range(len(pts) - 1):
                c = pts[i]
                e = pts[i+1] if i == len(pts) - 2 else ((pts[i][0]+pts[i+1][0])/2, (pts[i][1]+pts[i+1][1])/2)
                for k in range(1, N+1):
                    t = k/N; cur.append(tuple((1-t)**2*p0[j]+2*t*(1-t)*c[j]+t*t*e[j] for j in (0,1)))
                p0 = e
        elif op == 'curveTo':
            p0 = cur[-1]; c1, c2, e = a
            for k in range(1, N+1):
                t = k/N; cur.append(tuple((1-t)**3*p0[j]+3*t*(1-t)**2*c1[j]+3*t*t*(1-t)*c2[j]+t**3*e[j] for j in (0,1)))
        elif op in ('closePath', 'endPath'): out.append(cur)
    return out

def cokgen(ks):
    ps = sorted((Polygon(k).buffer(0) for k in ks if len(k) > 2), key=lambda p: -p.area)
    sonuc = None
    for p in ps:  # içtekiler deliktir (tek katman)
        if sonuc is None: sonuc = p
        elif sonuc.buffer(1).contains(p) and not sonuc.intersection(p).is_empty: sonuc = sonuc.difference(p)
        else: sonuc = sonuc.union(p)
    return sonuc

def yuvarla(r): return [[round(x,3), round(y,3)] for x, y in list(r.coords)[:-1]]
def parcala(g): return [g] if g.geom_type == 'Polygon' else [q for q in getattr(g,'geoms',[]) if q.geom_type == 'Polygon']

veri = {}
for h in HARFLER:
    f = next(f for f in fontlar if ord(h) in f.getBestCmap())
    ad = f.getBestCmap()[ord(h)]
    buyuk = f['OS/2'].sCapHeight or 700
    g = scale(cokgen(konturlar(f, ad)), 1/buyuk, 1/buyuk, origin=(0,0)).simplify(0.004)
    en = f['hmtx'][ad][0] / buyuk
    rnd = random.Random(ord(h)); x0, y0, x1, y1 = g.bounds
    nokta = []
    hedef = 9 if g.area < .45 else 12
    while len(nokta) < hedef:
        p = Point(rnd.uniform(x0,x1), rnd.uniform(y0,y1))
        if g.contains(p) and all(p.distance(q) > .17 for q in nokta): nokta.append(p)
        elif rnd.random() < .004: break
    parca = []
    for hucre in voronoi_diagram(MultiPoint(nokta), envelope=g.envelope.buffer(.5)).geoms:
        for q in parcala(g.intersection(hucre)):
            if q.area < .0015: continue
            halkalar = [q.exterior, *q.interiors]
            def dis(r):  # 1: harfin kendi kenarı, 0: kırık yüzey
                c = list(r.coords); return [1 if g.boundary.distance(Point((a[0]+b[0])/2,(a[1]+b[1])/2)) < .004 else 0 for a, b in zip(c, c[1:])]
            parca.append({'h': [yuvarla(r) for r in halkalar], 'd': [dis(r) for r in halkalar],
                          'm': [round(q.centroid.x,3), round(q.centroid.y,3)]})
    veri[h] = {'en': round(en,3), 'b': [[yuvarla(p.exterior), *[yuvarla(i) for i in p.interiors]] for p in parcala(g)], 'p': parca}
json.dump(veri, open('harfler.json','w'), ensure_ascii=False, separators=(',',':'))
print(len(veri), 'harf', sum(len(v['p']) for v in veri.values()), 'parça')
