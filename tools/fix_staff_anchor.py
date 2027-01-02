# 지팡이 머리(날개·초승달)가 머리카락에 붙어 머리 폭이 넓게 잡힌 칸을 고친다
import json, sys, numpy as np
from PIL import Image
key = sys.argv[1]; A = 'public/assets/'
man = json.load(open(A + 'manifest.json')); p = A + f'anchors_{key}.json'; an = json.load(open(p))
good = [f[2] for a in an.values() for d in a.values() for f in d if f[2] <= 92]; W = float(np.median(good)); n = 0
for sh in man['sheets']:
    if sh['key'] != key: continue
    im = Image.open(A + sh['pack']).convert('RGBA') if sh.get('pack') else Image.open(A + sh['file']).convert('RGBA')
    ox, oy = (sh.get('px', 0), sh.get('py', 0)); c = sh['cell']
    for r, d in enumerate(['s', 'se', 'e', 'ne', 'n']):
        for i, f in enumerate(an[sh['action']][d]):
            if f[2] <= 92: continue
            px = np.asarray(im.crop((ox + i * c, oy + r * c, ox + (i + 1) * c, oy + (r + 1) * c)))
            a = px[..., 3] > 120; ys, xs = np.nonzero(a); y0, y1 = ys.min(), ys.max()
            bx = np.median(xs[ys > y0 + (y1 - y0) * .45]); mn, mx = f[0] - f[2] / 2, f[0] + f[2] / 2
            lo, hi = (mx - W, mx) if bx > f[0] else (mn, mn + W)
            f[0] = round((lo + hi) / 2, 1); f[2] = int(W); n += 1
json.dump(an, open(p, 'w'), separators=(',', ':')); print(key, 'fixed', n, 'W', W)
