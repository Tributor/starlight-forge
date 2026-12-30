// 그림 파일이 아직 없을 때 쓰는 자동 생성 그림.
// 진짜 그림(public/assets/sprites)이 오면 같은 이름으로 덮어써진다.
import { TILE_W, TILE_H, SPRITE } from '../config.js';
import { THEMES } from '../data/floors.js';

const hex = (n, a = 1) => `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
const shade = (n, k) => {
  const r = Math.min(255, Math.max(0, ((n >> 16) & 255) * k)), g = Math.min(255, Math.max(0, ((n >> 8) & 255) * k)), b = Math.min(255, Math.max(0, (n & 255) * k));
  return (r << 16) | (g << 8) | b;
};

function canvas(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }

function diamond(ctx, ox, oy, w, h) {
  ctx.beginPath(); ctx.moveTo(ox + w / 2, oy); ctx.lineTo(ox + w, oy + h / 2); ctx.lineTo(ox + w / 2, oy + h); ctx.lineTo(ox, oy + h / 2); ctx.closePath();
}

export function makeTiles(scene) {
  const tex = scene.textures;
  for (const [name, th] of Object.entries(THEMES)) {
    const list = [
      ...th.ground.map((c, i) => [`g${i}`, c]), ['path', th.path], ['water', 0x5fb4e6],
      ...th.dunGround.map((c, i) => [`d${i}`, c])
    ];
    for (const [k, col] of list) {
      const key = `tile_${name}_${k}`; if (tex.exists(key)) continue;
      const c = canvas(TILE_W, TILE_H + 2), x = c.getContext('2d');
      diamond(x, 0, 0, TILE_W, TILE_H); x.fillStyle = hex(col); x.fill();
      // 잔무늬
      for (let i = 0; i < 9; i++) { x.fillStyle = hex(shade(col, 0.9 + Math.random() * 0.2), 0.6); x.fillRect(10 + Math.random() * 44, 8 + Math.random() * 16, 3, 2); }
      x.strokeStyle = hex(shade(col, 0.82), 0.5); x.lineWidth = 1; diamond(x, 0.5, 0.5, TILE_W - 1, TILE_H - 1); x.stroke();
      tex.addCanvas(key, c);
    }
    // 벽 블록 (높이 40)
    for (const [k, col] of [['wall', th.wall], ['dwall', th.dunWall]]) {
      const key = `tile_${name}_${k}`; if (tex.exists(key)) continue;
      const H = 40, c = canvas(TILE_W, TILE_H + H), x = c.getContext('2d');
      // 왼쪽 면
      x.beginPath(); x.moveTo(0, TILE_H / 2); x.lineTo(TILE_W / 2, TILE_H); x.lineTo(TILE_W / 2, TILE_H + H); x.lineTo(0, TILE_H / 2 + H); x.closePath(); x.fillStyle = hex(shade(col, 0.75)); x.fill();
      x.beginPath(); x.moveTo(TILE_W, TILE_H / 2); x.lineTo(TILE_W / 2, TILE_H); x.lineTo(TILE_W / 2, TILE_H + H); x.lineTo(TILE_W, TILE_H / 2 + H); x.closePath(); x.fillStyle = hex(shade(col, 0.58)); x.fill();
      diamond(x, 0, 0, TILE_W, TILE_H); x.fillStyle = hex(shade(col, 1.08)); x.fill();
      x.strokeStyle = 'rgba(0,0,0,.18)'; for (let r = 1; r < 4; r++) { x.beginPath(); x.moveTo(0, TILE_H / 2 + r * 10); x.lineTo(TILE_W / 2, TILE_H + r * 10); x.lineTo(TILE_W, TILE_H / 2 + r * 10); x.stroke(); }
      tex.addCanvas(key, c);
    }
  }
}

// 벽 옆 바닥 그늘: 마름모의 왼쪽 위 변(ao_w), 오른쪽 위 변(ao_n)에서 안쪽으로 옅어진다
export function makeWallShade(scene) {
  for (const [k, ex, ey] of [['ao_w', 0, 0], ['ao_n', TILE_W, 0]]) {
    if (scene.textures.exists(k)) continue;
    const c = canvas(TILE_W, TILE_H), x = c.getContext('2d');
    diamond(x, 0, 0, TILE_W, TILE_H); x.clip();
    // 변의 가운데에서 안쪽 방향으로 그라데이션
    const mx = (ex + TILE_W / 2) / 2, my = TILE_H / 4, ix = TILE_W / 2, iy = TILE_H / 2;
    const gr = x.createLinearGradient(mx, my, mx + (ix - mx) * 0.9, my + (iy - my) * 0.9);
    gr.addColorStop(0, 'rgba(10,8,14,.75)'); gr.addColorStop(1, 'rgba(10,8,14,0)');
    x.fillStyle = gr; x.fillRect(0, 0, TILE_W, TILE_H);
    scene.textures.addCanvas(k, c);
  }
}

export function makeProps(scene) {
  const tex = scene.textures;
  const P = {
    tree: (x) => { x.fillStyle = '#7a5134'; x.fillRect(44, 70, 12, 26); [[50, 52, 30, '#3f9a4c'], [38, 60, 20, '#4fae5b'], [62, 60, 20, '#47a654'], [50, 36, 22, '#5cbd66']].forEach(([cx, cy, r, c]) => { x.fillStyle = c; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); }); },
    rock: (x) => { x.fillStyle = '#8b8f99'; x.beginPath(); x.ellipse(50, 80, 26, 17, 0, 0, 7); x.fill(); x.fillStyle = '#a6abb5'; x.beginPath(); x.ellipse(44, 74, 14, 9, 0, 0, 7); x.fill(); },
    bush: (x) => { [[40, 82, 14], [58, 80, 15], [50, 72, 14]].forEach(([cx, cy, r]) => { x.fillStyle = '#58b65a'; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); }); },
    flower: (x) => { for (let i = 0; i < 5; i++) { x.fillStyle = ['#ff8fb3', '#ffd166', '#ffffff', '#b39dff'][i % 4]; x.beginPath(); x.arc(32 + i * 9, 84 + (i % 2) * 5, 4, 0, 7); x.fill(); } },
    grass: (x) => { x.strokeStyle = '#4f9e43'; x.lineWidth = 2; for (let i = 0; i < 7; i++) { x.beginPath(); x.moveTo(36 + i * 5, 90); x.lineTo(34 + i * 5 + Math.random() * 6, 74); x.stroke(); } },
    torch: (x) => { x.fillStyle = '#5a4030'; x.fillRect(47, 60, 6, 34); x.fillStyle = '#ffb347'; x.beginPath(); x.ellipse(50, 54, 8, 12, 0, 0, 7); x.fill(); x.fillStyle = '#fff1a8'; x.beginPath(); x.ellipse(50, 57, 4, 6, 0, 0, 7); x.fill(); },
    bones: (x) => { x.strokeStyle = '#e8e0cf'; x.lineWidth = 4; x.beginPath(); x.moveTo(34, 86); x.lineTo(62, 78); x.moveTo(40, 76); x.lineTo(58, 90); x.stroke(); },
    crystal: (x) => { x.fillStyle = '#8fd3ff'; x.beginPath(); x.moveTo(50, 50); x.lineTo(60, 86); x.lineTo(40, 86); x.closePath(); x.fill(); x.fillStyle = '#c9ecff'; x.beginPath(); x.moveTo(50, 54); x.lineTo(54, 84); x.lineTo(47, 84); x.closePath(); x.fill(); },
    rubble: (x) => { for (let i = 0; i < 4; i++) { x.fillStyle = '#6d6a66'; x.beginPath(); x.ellipse(36 + i * 9, 86 + (i % 2) * 3, 6, 4, 0, 0, 7); x.fill(); } },
    node_wood: (x) => { x.fillStyle = '#9b6a3f'; x.fillRect(32, 78, 36, 12); x.fillStyle = '#c8945e'; x.beginPath(); x.ellipse(34, 84, 5, 6, 0, 0, 7); x.fill(); },
    node_herb: (x) => { x.fillStyle = '#3fa34d'; for (let i = 0; i < 6; i++) { x.beginPath(); x.ellipse(40 + i * 4, 80, 3, 10, (i - 3) * 0.3, 0, 7); x.fill(); } },
    node_ore: (x) => { x.fillStyle = '#7d8590'; x.beginPath(); x.ellipse(50, 82, 20, 12, 0, 0, 7); x.fill(); x.fillStyle = '#ffd166'; x.fillRect(44, 78, 5, 4); x.fillRect(54, 82, 4, 3); },
    node_fiber: (x) => { x.strokeStyle = '#7cc35a'; x.lineWidth = 3; for (let i = 0; i < 6; i++) { x.beginPath(); x.moveTo(38 + i * 5, 90); x.quadraticCurveTo(36 + i * 6, 70, 44 + i * 4, 64); x.stroke(); } },
    anvil: (x) => { x.fillStyle = '#4a4f5c'; x.fillRect(40, 74, 20, 18); x.fillStyle = '#6c7384'; x.beginPath(); x.moveTo(24, 62); x.lineTo(76, 62); x.lineTo(70, 74); x.lineTo(30, 74); x.closePath(); x.fill(); x.fillStyle = '#ff9f43'; x.fillRect(46, 56, 8, 6); },
    warp: (x) => { x.fillStyle = '#5b5f9e'; x.beginPath(); x.ellipse(50, 88, 24, 10, 0, 0, 7); x.fill(); x.fillStyle = '#a7b6ff'; x.beginPath(); x.moveTo(50, 26); x.lineTo(62, 80); x.lineTo(38, 80); x.closePath(); x.fill(); x.fillStyle = '#e8ecff'; x.beginPath(); x.moveTo(50, 34); x.lineTo(54, 76); x.lineTo(47, 76); x.closePath(); x.fill(); },
    exit: (x) => { x.fillStyle = 'rgba(255,230,140,.25)'; x.beginPath(); x.ellipse(50, 84, 30, 14, 0, 0, 7); x.fill(); x.strokeStyle = '#ffe08a'; x.lineWidth = 3; x.beginPath(); x.ellipse(50, 84, 26, 12, 0, 0, 7); x.stroke(); },
    stairs: (x) => { for (let i = 0; i < 5; i++) { x.fillStyle = i % 2 ? '#c9b6ff' : '#a68cff'; x.beginPath(); x.moveTo(30 + i * 4, 90 - i * 9); x.lineTo(70 - i * 4, 90 - i * 9); x.lineTo(66 - i * 4, 82 - i * 9); x.lineTo(34 + i * 4, 82 - i * 9); x.closePath(); x.fill(); } x.fillStyle = 'rgba(255,240,160,.5)'; x.beginPath(); x.ellipse(50, 50, 10, 18, 0, 0, 7); x.fill(); },
    shadow: (x) => { const g = x.createRadialGradient(50, 50, 2, 50, 50, 46); g.addColorStop(0, 'rgba(0,0,0,.45)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, 100, 100); },
    spark: (x) => { const g = x.createRadialGradient(50, 50, 1, 50, 50, 48); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.3, 'rgba(255,255,255,.55)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 100, 100); },
    slash: (x) => {
      // 초승달 모양 칼 자국: 바깥은 밝고 안쪽으로 옅어진다
      x.save(); x.translate(50, 62);
      const g = x.createRadialGradient(0, 0, 22, 0, 0, 46); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.55, 'rgba(200,235,255,.55)'); g.addColorStop(0.9, 'rgba(255,255,255,1)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      x.fillStyle = g; x.beginPath(); x.arc(0, 0, 46, -2.75, -0.39); x.arc(8, 8, 34, -0.5, -2.62, true); x.closePath(); x.fill();
      x.restore();
    },
    ring: (x) => { x.strokeStyle = 'rgba(255,255,255,.9)'; x.lineWidth = 4; x.beginPath(); x.ellipse(50, 50, 46, 23, 0, 0, 7); x.stroke(); }
  };
  for (const [k, fn] of Object.entries(P)) {
    const key = 'prop_' + k; if (tex.exists(key)) continue;
    const c = canvas(100, 100); fn(c.getContext('2d')); tex.addCanvas(key, c);
  }
}

// ---------- 캐릭터·몬스터 자동 그림 (동작·방향별 시트) ----------
const BODY = {
  hero_a: { kind: 'human', skin: 0xffe0c4, hair: 0x6b4a32, cloth: 0x4f7cc9, trim: 0xffd166 },
  npc_dorna: { kind: 'human', skin: 0xe0b08a, hair: 0xff8a3d, cloth: 0xc98b55, trim: 0x4a3020 },
  npc_runa: { kind: 'human', skin: 0xffe4cc, hair: 0xe9eef5, cloth: 0xb48cff, trim: 0xffffff },
  npc_miru: { kind: 'human', skin: 0xffe4cc, hair: 0x8fd68a, cloth: 0x9ee07a, trim: 0x3f7a35 }
};

function drawHuman(x, b, dir, act, t) {
  const S = 128, cx = S / 2, foot = S * 0.86;
  const walk = act === 'walk' ? Math.sin(t * Math.PI * 2) : 0;
  const bob = act === 'walk' ? Math.abs(Math.sin(t * Math.PI * 2)) * 3 : act === 'idle' ? Math.sin(t * Math.PI * 2) * 1.5 : 0;
  const side = dir === 'e' ? 1 : dir === 'se' || dir === 'ne' ? 0.6 : 0;
  const back = dir === 'n' || dir === 'ne';
  x.save(); x.translate(cx, foot - bob);
  // 다리
  x.fillStyle = hex(shade(b.cloth, 0.6));
  x.fillRect(-9 + walk * 5 * (side ? 1 : 0.4), -24, 7, 22 + walk * 2);
  x.fillRect(2 - walk * 5 * (side ? 1 : 0.4), -24, 7, 22 - walk * 2);
  // 몸
  x.fillStyle = hex(b.cloth); x.beginPath(); x.roundRect(-14, -52, 28, 32, 8); x.fill();
  x.fillStyle = hex(b.trim); x.fillRect(-14, -30, 28, 4);
  // 팔 + 공격
  const sw = act === 'attack' ? Math.sin(Math.min(1, t * 1.6) * Math.PI) : 0;
  x.fillStyle = hex(b.skin);
  x.save(); x.translate(12 * (side ? 1 : 1), -46); x.rotate(-walk * 0.5 - sw * 2.2 * (side ? 1 : 0.8)); x.fillRect(-3, 0, 6, 20);
  if (act === 'attack' || act === 'idle' || act === 'walk') { x.fillStyle = '#d9dee8'; x.fillRect(-2, 16, 4, 26); x.fillStyle = '#8a6a3a'; x.fillRect(-5, 14, 10, 4); }
  x.restore();
  x.fillStyle = hex(b.skin); x.save(); x.translate(-12, -46); x.rotate(walk * 0.5); x.fillRect(-3, 0, 6, 18); x.restore();
  // 머리
  x.fillStyle = hex(b.skin); x.beginPath(); x.arc(side * 2, -66, 15, 0, 7); x.fill();
  x.fillStyle = hex(b.hair); x.beginPath(); x.arc(side * 2, -70, 16, Math.PI * 0.95, Math.PI * 2.05); x.fill();
  if (back) { x.beginPath(); x.arc(side * 2, -66, 15.5, 0, 7); x.fill(); }
  else {
    x.fillStyle = '#2b2440';
    const ex = side * 6;
    if (side < 1) x.fillRect(-7 + ex, -66, 3, 5);
    x.fillRect(4 + ex, -66, 3, 5);
    x.fillStyle = '#fff'; x.fillRect(5 + ex, -66, 1, 2);
  }
  if (act === 'hurt') { x.fillStyle = 'rgba(255,80,80,.35)'; x.fillRect(-20, -86, 40, 86); }
  x.restore();
}

function drawBlob(x, col, dir, act, t, shapeKind) {
  const S = 128, cx = S / 2, foot = S * 0.86;
  const sq = act === 'walk' ? Math.sin(t * Math.PI * 2) * 0.12 : act === 'idle' ? Math.sin(t * Math.PI * 2) * 0.05 : act === 'attack' ? Math.sin(t * Math.PI) * 0.25 : 0;
  const fly = shapeKind === 'fly';
  x.save(); x.translate(cx, foot - (fly ? 22 + Math.sin(t * Math.PI * 2) * 4 : 0));
  const w = 26 * (1 + sq), h = 22 * (1 - sq);
  x.fillStyle = hex(shade(col, 0.7)); x.beginPath(); x.ellipse(0, -h + 3, w + 2, h + 2, 0, 0, 7); x.fill();
  x.fillStyle = hex(col); x.beginPath(); x.ellipse(0, -h, w, h, 0, 0, 7); x.fill();
  x.fillStyle = 'rgba(255,255,255,.35)'; x.beginPath(); x.ellipse(-w * 0.35, -h * 1.45, w * 0.3, h * 0.25, -0.4, 0, 7); x.fill();
  if (fly) { const fl = Math.sin(t * Math.PI * 4) * 8; x.fillStyle = hex(shade(col, 1.15), 0.85); x.beginPath(); x.ellipse(-w - 6, -h - 6 + fl, 12, 6, -0.5, 0, 7); x.ellipse(w + 6, -h - 6 + fl, 12, 6, 0.5, 0, 7); x.fill(); }
  const back = dir === 'n' || dir === 'ne';
  if (!back) {
    const side = dir === 'e' ? 1 : dir === 'se' || dir === 'ne' ? 0.6 : 0, ex = side * 9;
    x.fillStyle = '#1e1830'; x.beginPath(); x.arc(-8 + ex, -h - 2, 3.5, 0, 7); x.arc(8 + ex, -h - 2, 3.5, 0, 7); x.fill();
    x.fillStyle = '#fff'; x.fillRect(-9 + ex, -h - 4, 1.5, 1.5); x.fillRect(7 + ex, -h - 4, 1.5, 1.5);
  }
  if (act === 'hurt') { x.fillStyle = 'rgba(255,255,255,.5)'; x.beginPath(); x.ellipse(0, -h, w, h, 0, 0, 7); x.fill(); }
  if (act === 'death') { x.globalAlpha = 1 - t; }
  x.restore();
}

// key_action 텍스처에 dir_i 이름의 프레임을 만든다 (실제 그림과 같은 규칙)
export function makeCharacterSheet(scene, key, opts = {}) {
  const tex = scene.textures, S = 128;
  for (const [act, n] of Object.entries(SPRITE.actions)) {
    const tkey = `${key}_${act}`;
    if (tex.exists(tkey)) continue;
    const c = canvas(S * n, S * SPRITE.dirs.length), x = c.getContext('2d');
    SPRITE.dirs.forEach((d, r) => {
      for (let i = 0; i < n; i++) {
        x.save(); x.translate(i * S, r * S);
        const t = i / n;
        if (BODY[key]) drawHuman(x, BODY[key], d, act, t);
        else drawBlob(x, opts.col ?? 0x9ad66b, d, act, t, opts.fly ? 'fly' : 'blob');
        x.restore();
      }
    });
    const texture = tex.addCanvas(tkey, c);
    SPRITE.dirs.forEach((d, r) => { for (let i = 0; i < n; i++) texture.add(`${d}_${i}`, 0, i * S, r * S, S, S); });
    texture.customData = { cell: S, placeholder: true };
  }
}
