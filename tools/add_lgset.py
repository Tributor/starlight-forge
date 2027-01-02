# 고급 세트 갑옷 그림(시트 25장)을 manifest 에 '입을 때만 불러오기'로 적고, 무기별 머리 위치 파일을 만든다.
# 사용: python3 tools/add_lgset.py b   (시트는 public/assets/sprites/hero_<fam>_lg<k>_<act>.png)
import json, sys, subprocess
k = sys.argv[1]; L = 'lg' + k
F = dict(idle=8, walk=10, attack=10, atk2=10, atk3=10, hurt=4, chop=8, mine=8, pick=8)
FAM = {'hero_a': ['idle', 'walk', 'attack', 'atk2', 'atk3', 'hurt', 'chop', 'mine', 'pick']}
for f in ['hero_bow', 'hero_staff', 'hero_gs', 'hero_sp']: FAM[f] = ['idle', 'walk', 'attack', 'hurt']
# 1/2: 'aw' 처럼 w 로 끝나면 세트 무기(창·활·지팡이)를 든 그림만
if k.endswith('w'): FAM = {f: ['idle', 'walk', 'attack', 'hurt'] for f in ['hero_bow', 'hero_staff', 'hero_sp']}
mp = 'public/assets/manifest.json'; m = json.load(open(mp))
m['sheets'] = [s for s in m['sheets'] if not s.get('key', '').endswith('_' + L)]
for fam, acts in FAM.items():
    for a in acts:
        m['sheets'].append({'key': f'{fam}_{L}', 'action': a, 'file': f'sprites/{fam}_{L}_{a}.png', 'cell': 256, 'frames': F[a], 'lazy': True})
json.dump(m, open(mp, 'w'), ensure_ascii=False, indent=1)
for fam in FAM: subprocess.run(['python3', 'tools/hero_anchors.py', f'{fam}_{L}'], check=True)
print('ok', L)
