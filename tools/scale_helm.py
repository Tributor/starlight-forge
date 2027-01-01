# 세트 투구를 머리에 조금 더 크게(기본 1.1배) 씌우도록 helms.json 의 자리 값을 키운다.
# 사용: python3 tools/scale_helm.py lgb_hd [1.1]
import sys, json
key = sys.argv[1]; f = float(sys.argv[2]) if len(sys.argv) > 2 else 1.1
jp = 'public/assets/helms.json'; J = json.load(open(jp))
for d, v in J[key].items():
    x, y, fw, fh, ox, oy, ww = v; c = ox + ww / 2; ww2 = ww * f
    v[4] = round(c - ww2 / 2, 4); v[5] = round(oy - (ww2 - ww) * fh / fw * 0.5, 4); v[6] = round(ww2, 4)
json.dump(J, open(jp, 'w'), separators=(',', ':')); print(key, J[key])
