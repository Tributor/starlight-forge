# 방패 든 그림(hero_ss_<look>) 시트 4장을 manifest 에 '방패 찰 때만 불러오기'로 적고, 머리 위치를 만든 뒤 한 장으로 묶는다.
# 사용: python3 tools/ss_set.py frost   (시트는 public/assets/sprites/hero_ss_<look>_<act>.png)
import json, sys, subprocess, os
from PIL import Image
L = sys.argv[1]; key = f'hero_ss_{L}'; A = 'public/assets/'; mp = A + 'manifest.json'
F = dict(idle=8, walk=10, attack=10, hurt=4)
m = json.load(open(mp)); m['sheets'] = [s for s in m['sheets'] if s.get('key') != key]
for a, n in F.items(): m['sheets'].append({'key': key, 'action': a, 'file': f'sprites/{key}_{a}.png', 'cell': 256, 'frames': n, 'lazy': True})
json.dump(m, open(mp, 'w'), ensure_ascii=False, indent=1)
subprocess.run(['python3', 'tools/hero_anchors.py', key], check=True)
# 한 장(가로 3072, 세로 1280×3)에 묶기: 걷기 / 공격 / 대기+피격
m = json.load(open(mp)); ent = {s['action']: s for s in m['sheets'] if s.get('key') == key}
rows = [['walk'], ['attack'], ['idle', 'hurt']]; ims = {a: Image.open(A + ent[a]['file']).convert('RGBA') for a in F}
name = f'sprites/{key}_pk0.png'; pk = Image.new('RGBA', (max(sum(ims[a].width for a in r) for r in rows), 1280 * 3), (0, 0, 0, 0))
for ri, r in enumerate(rows):
    x = 0
    for a in r: pk.paste(ims[a], (x, ri * 1280)); ent[a].update(pack=name, px=x, py=ri * 1280, w=ims[a].width, h=ims[a].height); os.remove(A + ent[a]['file']); x += ims[a].width
pk.quantize(colors=255, method=Image.Quantize.FASTOCTREE, dither=Image.Dither.NONE).save(A + name, optimize=True)
json.dump(m, open(mp, 'w'), ensure_ascii=False, indent=1); print(name, os.path.getsize(A + name) // 1024, 'KB')
