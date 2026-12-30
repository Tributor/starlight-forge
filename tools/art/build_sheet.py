#!/usr/bin/env python3
"""AI 가 만든 프레임(초록 배경 PNG/GIF)을 게임용 스프라이트 시트로 만든다.

사용:
  python3 build_sheet.py --out hero_a_walk.png --cell 256 --frames 10 \
      --row s:walk_s.gif --row se:walk_se.gif ... [--height 196] [--scale 0.4] [--colors 256]

- 초록 배경 제거(크로마키) + 가장자리 초록 번짐 제거
- 모든 프레임에서 발끝 줄을 셀의 y=220 에 맞추고, 몸통 가운데를 x=128 에 맞춘다
- 같은 캐릭터는 같은 배율로 줄인다(--scale 로 고정하거나 첫 행 대기 프레임 키 기준)
"""
import argparse, json, sys
from PIL import Image, ImageSequence
import numpy as np

FOOT_Y_FRAC = 220 / 256

def key_green(img):
    a = np.asarray(img.convert('RGBA')).astype(np.float32)
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    mx = np.maximum(r, b)
    greenness = g - mx                       # 초록이 다른 색보다 얼마나 센가
    alpha = np.clip(1 - (greenness - 28) / 60, 0, 1)   # 28 이하 = 불투명, 88 이상 = 투명
    alpha[(g < 80)] = 1
    # 번짐 제거: 초록이 붉은·파란 중 큰 값을 넘지 않게
    spill = greenness > 0
    a[..., 1] = np.where(spill, np.minimum(g, mx + 6), g)
    a[..., 3] = a[..., 3] * alpha
    out = Image.fromarray(a.clip(0, 255).astype(np.uint8), 'RGBA')
    return out

def load_frames(path, n):
    im = Image.open(path)
    frames = [f.convert('RGBA') for f in ImageSequence.Iterator(im)]
    if len(frames) == 1 and n > 1:
        # 한 장짜리 가로 띠(스트립)면 n 등분
        f = frames[0]; w = f.width // n
        frames = [f.crop((i * w, 0, (i + 1) * w, f.height)) for i in range(n)]
    if len(frames) > n:  # 고르게 골라 n 장으로
        idx = np.linspace(0, len(frames) - 1, n).round().astype(int)
        frames = [frames[i] for i in idx]
    while len(frames) < n: frames.append(frames[-1])
    return frames

def bbox_info(img):
    al = np.asarray(img)[..., 3]
    ys, xs = np.nonzero(al > 40)
    if len(ys) == 0: return None
    top, bot = ys.min(), ys.max()
    band = ys > bot - (bot - top) * 0.12      # 발 근처 띠
    cx_feet = xs[band].mean()
    cx_body = xs.mean()
    return dict(top=int(top), bot=int(bot), cx=float(cx_feet * 0.5 + cx_body * 0.5), left=int(xs.min()), right=int(xs.max()))

def place(img, cell, scale, info):
    w, h = int(img.width * scale), int(img.height * scale)
    im = img.resize((max(1, w), max(1, h)), Image.LANCZOS)
    canvas = Image.new('RGBA', (cell, cell), (0, 0, 0, 0))
    ox = int(round(cell / 2 - info['cx'] * scale))
    oy = int(round(cell * FOOT_Y_FRAC - info['bot'] * scale))
    canvas.paste(im, (ox, oy), im)  # 셀 밖으로 나가는 부분은 잘린다
    return canvas

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--out', required=True); ap.add_argument('--cell', type=int, default=256)
    ap.add_argument('--frames', type=int, required=True); ap.add_argument('--row', action='append', required=True)
    ap.add_argument('--height', type=float, default=196, help='기준 키(px). 셀 256 기준')
    ap.add_argument('--scale', type=float, default=0, help='배율을 직접 정함 (0=자동)')
    ap.add_argument('--no-key', action='store_true')
    ap.add_argument('--metric', default='h', choices=['h', 'hw'], help='크기 맞춤 기준: h=키, hw=키와 너비 중 큰 쪽(날개 달린 몬스터)')
    ap.add_argument('--first-frame-size', action='store_true', help='행의 첫 프레임 크기로 맞춤(쓰러짐처럼 자세가 크게 바뀌는 동작)')
    ap.add_argument('--colors', type=int, default=0, help='0 이 아니면 그 색 수로 줄여 파일 크기를 줄인다')
    a = ap.parse_args()
    rows = [r.split(':', 1) for r in a.row]
    sheet = Image.new('RGBA', (a.cell * a.frames, a.cell * len(rows)), (0, 0, 0, 0))
    report = []
    for ri, (d, path) in enumerate(rows):
        frames = load_frames(path, a.frames)
        if not a.no_key: frames = [key_green(f) for f in frames]
        infos = [bbox_info(f) for f in frames]
        valid = [i for i in infos if i]
        # 행마다 크기를 다시 맞춘다: AI 는 동작마다 확대 정도가 달라서
        size = lambda i: max(i['bot'] - i['top'], (i['right'] - i['left']) * 0.75) if a.metric == 'hw' else i['bot'] - i['top']
        if a.scale: scale = a.scale
        elif a.first_frame_size: scale = a.height / size(valid[0])
        else: hts = sorted(size(i) for i in valid); scale = a.height / hts[len(hts) // 2]
        # 발끝 줄은 행에서 가장 낮은 값, 가로 가운데는 행 평균으로 고정
        # → 프레임마다 그림이 흔들리지 않고 몸의 움직임만 남는다
        base = dict(bot=max(i['bot'] for i in valid), cx=sum(i['cx'] for i in valid) / len(valid))
        for fi, f in enumerate(frames):
            info = infos[fi] or base
            info = dict(info, bot=base['bot'], cx=base['cx'])
            sheet.paste(place(f, a.cell, scale, info), (fi * a.cell, ri * a.cell))
        report.append(dict(dir=d, frames=len(frames), scale=round(scale, 3)))
    if a.colors:
        sheet = sheet.quantize(colors=a.colors, method=Image.Quantize.FASTOCTREE, dither=Image.Dither.NONE)
    sheet.save(a.out, optimize=True)
    print(json.dumps(dict(out=a.out, rows=report)))

if __name__ == '__main__':
    main()
