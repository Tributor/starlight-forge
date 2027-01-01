# 주인공 시트의 프레임마다 머리 위치(가운데 x, 정수리 y, 머리 폭)를 찾아 투구를 맞춰 씌울 때 쓴다.
# 사용: python3 tools/hero_anchors.py [hero_a]  → public/assets/anchors_<key>.json
import json, sys
from PIL import Image
import numpy as np
key = sys.argv[1] if len(sys.argv) > 1 else 'hero_a'
man = json.load(open('public/assets/manifest.json'))
DIRS = ['s', 'se', 'e', 'ne', 'n']
out = {}
for sh in man['sheets']:
    if sh['key'] != key: continue
    im = np.asarray(Image.open('public/assets/' + sh['file']).convert('RGBA'))
    cell, n = sh['cell'], sh['frames']; act = sh['action']; out[act] = {}
    for r, d in enumerate(DIRS):
        L = []
        for i in range(n):
            px = im[r * cell:(r + 1) * cell, i * cell:(i + 1) * cell].astype(int)
            a = px[..., 3] > 120
            # 지팡이 끝 수정(푸른 빛)은 머리로 치지 않는다
            blue = (px[..., 2] > px[..., 0] + 25) & (px[..., 2] > 140) & (px[..., 1] > px[..., 0])
            ys0 = np.nonzero(a)[0]
            if len(ys0): a = a & ~(blue & (np.arange(cell)[:, None] < ys0.min() + (ys0.max() - ys0.min()) * .4))
            # 양손검: 머리 위·옆으로 솟은 칼날(회색 쇠)도 머리로 치지 않는다
            if 'gs' in key or 'sp' in key:
                r_, g_, b_ = px[..., 0], px[..., 1], px[..., 2]
                grey = (np.abs(r_ - g_) < 24) & (np.abs(g_ - b_) < 30) & (np.maximum(np.maximum(r_, g_), b_) > 95)
                a = a & ~grey
            ys, xs = np.nonzero(a)
            if len(ys) < 50: L.append(L[-1] if L else [cell / 2, cell * .2, 40]); continue
            y0, y1 = ys.min(), ys.max(); H = y1 - y0
            body_x = np.median(xs[ys > y0 + H * .45])
            rows = a.sum(1); top = next(y for y in range(y0, y1) if rows[y] >= 14)
            mn, mx = 1e9, -1e9
            for y in range(top, int(top + H * .26)):
                row = a[y]; xs_r = np.nonzero(row)[0]
                if not len(xs_r): continue
                # 몸 가운데와 가장 가까운 연속 구간(칼·활 같은 가는 물체를 피함)
                runs = np.split(xs_r, np.nonzero(np.diff(xs_r) > 1)[0] + 1)
                runs = [ru for ru in runs if len(ru) >= 6] or runs
                ru = min(runs, key=lambda ru: abs((ru[0] + ru[-1]) / 2 - body_x))
                mn = min(mn, ru[0]); mx = max(mx, ru[-1])
            L.append([round(float((mn + mx) / 2), 1), int(top), int(mx - mn)])
        out[act][d] = L
json.dump(out, open(f'public/assets/anchors_{key}.json', 'w'), separators=(',', ':'))
print({a: {d: v[0] for d, v in o.items()} for a, o in out.items()})
