# 고급 세트 투구 그림 띠를 투구 아틀라스(helms.png) 아래 줄에 붙이고 helms.json 에 자리를 적는다.
# (한 줄로 길게 붙이면 휴대폰 그림 크기 한도를 넘으니, 세트 투구는 둘째 줄부터 채운다)
# 사용: python3 tools/add_helm.py lga_hd strip.png '{"s":[x,0,w,h,ox,oy,ww],...}'
import sys, json
from PIL import Image
key, strip, rel = sys.argv[1], sys.argv[2], json.loads(sys.argv[3])
ap, jp = 'public/assets/sprites/helms.png', 'public/assets/helms.json'
at0 = Image.open(ap).convert('RGBA'); J = json.load(open(jp)); st = Image.open(strip).convert('RGBA')
J.pop(key, None)
ROW = 113  # 첫 줄 높이(111) + 틈
used = [v[0] + v[2] for k, o in J.items() for v in o.values() if v[1] >= ROW]
x = (max(used) + 2) if used else 0
W = max(at0.width, x + st.width); H = max(at0.height, ROW + st.height)
at = Image.new('RGBA', (W, H), (0, 0, 0, 0)); at.paste(at0, (0, 0)); at.paste(st, (x, ROW))
J[key] = {d: [v[0] + x, ROW] + v[2:] for d, v in rel.items()}
at.save(ap, optimize=True); json.dump(J, open(jp, 'w'), separators=(',', ':'))
print(at.size, J[key])
