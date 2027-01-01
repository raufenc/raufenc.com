"""Alegreya Sans Black harflerini 3B için çokgenlere çevirir ve kırılma parçalarına böler -> harfler.json
Kullanım: python3 harf-kes.py <alegreya-sans-latin-900.woff2> <alegreya-sans-latin-ext-900.woff2>"""
import sys, json, random, math
from fontTools.ttLib import TTFont
from fontTools.pens.recordingPen import DecomposingRecordingPen
from shapely.geometry import Polygon, Point, LineString
from shapely.ops import split, unary_union
from shapely.affinity import scale

HARFLER = "ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZQWX"
fontlar = [TTFont(p) for p in sys.argv[1:3]]
N = 10  # eğri bölme sayısı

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

# Kırılma: kamış kalem ağzının eğimiyle (35 derece) inen, tırtıklı birkaç büyük çatlak.
def catlak(rnd, cx, cy, aci):
    dx, dy = math.cos(aci), math.sin(aci); pts = []; t = -1.6
    while t < 1.6:
        k = rnd.uniform(-.05, .05); pts.append((cx + dx*t - dy*k, cy + dy*t + dx*k)); t += rnd.uniform(.10, .24)
    return LineString(pts)
def bol(g, rnd):
    x0, y0, x1, y1 = g.bounds; en, iyi = x1-x0, None
    for _ in range(60):
        a = math.radians(35); ls = [catlak(rnd, rnd.uniform(x0+.25*en, x1-.25*en), rnd.uniform(.28, .72), a + rnd.uniform(-.2, .2)), catlak(rnd, (x0+x1)/2+rnd.uniform(-.2, .2)*en, rnd.uniform(.35, .65), a + math.pi/2 + rnd.uniform(-.35, .35))]
        if en > .6: ls.append(catlak(rnd, rnd.uniform(x0+.1*en, x1-.1*en), rnd.uniform(.15, .85), a + rnd.uniform(-.25, .25)))
        ps = [g]
        for l in ls: ps = [q for p in ps for q in split(p, l).geoms]
        # kırpıntıları komşusuna geri kat
        ps.sort(key=lambda p: p.area)
        while len(ps) > 3 and ps[0].area < .035:
            k = ps.pop(0); j = max(range(len(ps)), key=lambda i: ps[i].buffer(1e-4).intersection(k.buffer(1e-4)).area); u = unary_union([ps[j].buffer(1e-4), k.buffer(1e-4)]).buffer(-1e-4)
            if u.geom_type != 'Polygon': ps.append(k); break
            ps[j] = u; ps.sort(key=lambda p: p.area)
        puan = -abs(len(ps) - 5) - (max(p.area for p in ps) / g.area) * 3 + min(p.area for p in ps) * 8
        if iyi is None or puan > iyi[0]: iyi = (puan, ps)
    return iyi[1]

veri = {}
for h in HARFLER:
    f = next(f for f in fontlar if ord(h) in f.getBestCmap()); ad = f.getBestCmap()[ord(h)]
    buyuk = f['OS/2'].sCapHeight or 637
    g = scale(cokgen(konturlar(f, ad)), 1/buyuk, 1/buyuk, origin=(0,0)).simplify(0.0012)
    en = f['hmtx'][ad][0] / buyuk; rnd = random.Random(ord(h) * 7)
    kenar = unary_union([p.boundary for p in parcala(g)]); parca = []
    for q in [q for p in parcala(g) for q in (bol(p, rnd) if p.area > .2 else [p])]:
        for q in parcala(q):
            if q.area < .002: continue
            hk = [q.exterior, *q.interiors]
            def dis(r):
                c = list(r.coords); return [1 if kenar.distance(Point((a[0]+b[0])/2, (a[1]+b[1])/2)) < .005 else 0 for a, b in zip(c, c[1:])]
            parca.append({'h': [yuvarla(r) for r in hk], 'd': [dis(r) for r in hk], 'm': [round(q.centroid.x, 3), round(q.centroid.y, 3)], 'a': round(q.area, 3)})
    dis_hat = [[yuvarla(p.exterior), *[yuvarla(i) for i in p.interiors if Polygon(i).area > .004]] for p in parcala(g.buffer(.055, join_style=1, quad_segs=3).simplify(.008))]
    veri[h] = {'en': round(en, 3), 'k': dis_hat, 'b': [[yuvarla(p.exterior), *[yuvarla(i) for i in p.interiors]] for p in parcala(g)], 'p': parca}
json.dump(veri, open('harfler.json', 'w'), ensure_ascii=False, separators=(',', ':'))
print(len(veri), 'harf', sum(len(v['p']) for v in veri.values()), 'parça', {h: len(v['p']) for h, v in veri.items()})
