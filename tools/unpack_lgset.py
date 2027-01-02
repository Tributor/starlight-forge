# 묶어 둔 고급 세트 그림(pk)을 다시 시트 낱장으로 푼다. 그림 일부를 바꿔 다시 묶을 때 쓴다.
# 사용: python3 tools/unpack_lgset.py bw
import json, sys, os
from PIL import Image
k = sys.argv[1]; L = 'lg' + k; A = 'public/assets/'
m = json.load(open(A + 'manifest.json'))
cache = {}
for s in m['sheets']:
    if not s.get('key', '').endswith('_' + L) or not s.get('pack'): continue
    pk = cache.setdefault(s['pack'], Image.open(A + s['pack']).convert('RGBA'))
    pk.crop((s['px'], s['py'], s['px'] + s['w'], s['py'] + s['h'])).save(A + s['file']); print('out', s['file'])
