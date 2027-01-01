# 고급 세트 시트 25장을 큰 그림 몇 장(가로 3072 이하, 세로 3840)에 줄지어 묶는다. 아티팩트 파일 수 한도(512개) 때문.
# 사용: python3 tools/pack_lgset.py b   (먼저 add_lgset.py 로 manifest 와 머리 위치를 만든 뒤)
import json, sys, os
from PIL import Image
k = sys.argv[1]; L = 'lg' + k; A = 'public/assets/'
mp = A + 'manifest.json'; m = json.load(open(mp))
ent = [s for s in m['sheets'] if s.get('key', '').endswith('_' + L)]
ims = {}
for s in ent:
    f = A + (s.get('file') or '')
    if not s.get('pack'): ims[id(s)] = Image.open(f).convert('RGBA')
if not ims: sys.exit('already packed')
MW, RH, ROWS = 3072, 1280, 3
order = sorted(ent, key=lambda s: -ims[id(s)].width)
rows = []
for s in order:
    w = ims[id(s)].width
    for r in rows:
        if r['w'] + w <= MW: r['items'].append(s); r['w'] += w; break
    else: rows.append({'w': w, 'items': [s]})
for bi in range(0, len(rows), ROWS):
    group = rows[bi:bi + ROWS]; W = max(r['w'] for r in group)
    pk = Image.new('RGBA', (W, RH * len(group)), (0, 0, 0, 0)); name = f'sprites/hero_{L}_pk{bi // ROWS}.png'
    for ri, r in enumerate(group):
        x = 0
        for s in r['items']:
            im = ims[id(s)]; pk.paste(im, (x, ri * RH))
            s.update(pack=name, px=x, py=ri * RH, w=im.width, h=im.height); os.remove(A + s['file']); x += im.width
    pk = pk.quantize(colors=255, method=Image.Quantize.FASTOCTREE, dither=Image.Dither.NONE); pk.save(A + name, optimize=True); print(name, pk.size, os.path.getsize(A + name) // 1024, 'KB')
json.dump(m, open(mp, 'w'), ensure_ascii=False, indent=1)
