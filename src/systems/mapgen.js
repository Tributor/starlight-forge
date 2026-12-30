// 층 지도 생성기. 시드가 같으면 같은 지도.
//  T.VOID 빈칸 · T.FLOOR 바닥 · T.WALL 벽 · T.PATH 길 · T.WATER 물(못 지나감)
import { Rng, hashStr } from '../core/rng.js';

export const T = { VOID: 0, FLOOR: 1, WALL: 2, PATH: 3, WATER: 4 };

class Grid {
  constructor(w, h, fill = T.VOID) { this.w = w; this.h = h; this.t = new Uint8Array(w * h).fill(fill); this.block = new Uint8Array(w * h); }
  in(x, y) { return x >= 0 && y >= 0 && x < this.w && y < this.h; }
  get(x, y) { return this.in(x, y) ? this.t[y * this.w + x] : T.VOID; }
  set(x, y, v) { if (this.in(x, y)) this.t[y * this.w + x] = v; }
  walkable(x, y) { const v = this.get(x, y); return (v === T.FLOOR || v === T.PATH) && !this.block[y * this.w + x]; }
  rect(x0, y0, w, h, v) { for (let y = y0; y < y0 + h; y++) for (let x = x0; x < x0 + w; x++) this.set(x, y, v); }
}

function carveLine(g, a, b, v, width = 1, rng) {
  // L자 통로 (가로 먼저 또는 세로 먼저)
  const hFirst = rng ? rng.chance(0.5) : true;
  const pts = hFirst ? [[a.x, a.y], [b.x, a.y], [b.x, b.y]] : [[a.x, a.y], [a.x, b.y], [b.x, b.y]];
  for (let i = 0; i < 2; i++) {
    const [x0, y0] = pts[i], [x1, y1] = pts[i + 1];
    const dx = Math.sign(x1 - x0), dy = Math.sign(y1 - y0);
    let x = x0, y = y0;
    while (true) {
      for (let oy = 0; oy < width; oy++) for (let ox = 0; ox < width; ox++) {
        const cur = g.get(x + ox, y + oy);
        if (cur !== T.WATER || v === T.PATH) g.set(x + ox, y + oy, v);
      }
      if (x === x1 && y === y1) break;
      x += dx; y += dy;
    }
  }
}

function addWalls(g) {
  const out = [];
  for (let y = 0; y < g.h; y++) for (let x = 0; x < g.w; x++) {
    if (g.get(x, y) !== T.VOID) continue;
    let near = false;
    for (let oy = -1; oy <= 1 && !near; oy++) for (let ox = -1; ox <= 1; ox++) {
      const v = g.get(x + ox, y + oy); if (v === T.FLOOR || v === T.PATH) { near = true; break; }
    }
    if (near) out.push([x, y]);
  }
  out.forEach(([x, y]) => g.set(x, y, T.WALL));
}

function bfs(g, sx, sy) {
  const d = new Int32Array(g.w * g.h).fill(-1), q = [sx + sy * g.w]; d[q[0]] = 0;
  for (let qi = 0; qi < q.length; qi++) {
    const i = q[qi], x = i % g.w, y = (i / g.w) | 0;
    for (const [ox, oy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nx = x + ox, ny = y + oy, ni = nx + ny * g.w;
      if (g.walkable(nx, ny) && d[ni] < 0) { d[ni] = d[i] + 1; q.push(ni); }
    }
  }
  return d;
}

/* ---------------- 마을 ---------------- */
export function genTown(floor) {
  const W = 34, H = 34, g = new Grid(W, H);
  const rng = new Rng(hashStr('town' + floor.f));
  g.rect(3, 3, W - 6, H - 6, T.FLOOR);
  // 십자 길 + 광장
  g.rect(15, 3, 4, H - 6, T.PATH); g.rect(3, 15, W - 6, 4, T.PATH); g.rect(12, 12, 10, 10, T.PATH);
  addWalls(g);
  const props = [];
  // 울타리처럼 둘레에 나무
  for (let i = 0; i < 46; i++) {
    const x = rng.int(4, W - 5), y = rng.int(4, H - 5);
    if (g.get(x, y) !== T.FLOOR) continue;
    if (Math.abs(x - 17) < 9 && Math.abs(y - 17) < 9) continue;
    props.push({ x, y, kind: rng.pick(['tree', 'tree2', 'tree', 'bush', 'flower']) });
    if (props[props.length - 1].kind.startsWith('tree')) g.block[y * W + x] = 1;
  }
  const c = 17;
  const objs = [
    { type: 'anvil', x: c - 3, y: c - 3, name: '공방 모루' },
    { type: 'warp', x: c + 3, y: c - 3, name: '층 이동석' },
    { type: 'npc', x: c - 4, y: c + 2, npc: 'dorna', name: '공방장 도르나' },
    { type: 'npc', x: c + 4, y: c + 2, npc: 'runa', name: '별샘지기 루네' },
    { type: 'npc', x: c, y: c - 5, npc: 'miru', name: '약초상 미루' },
    { type: 'exit', x: c + 1, y: H - 5, to: 'field', name: `${floor.field} 가는 문` }
  ];
  if (floor.f > 1) objs.push({ type: 'exit', x: c + 1, y: 4, to: 'downstairs', name: `${floor.f - 1}층으로 내려가는 계단` });
  objs.forEach(o => { g.block[o.y * W + o.x] = o.type === 'exit' ? 0 : 1; });
  // 마을 꾸미기: 광장 우물·가로등, 공방 옆 나무더미·통, 약초상 노점, 길가 벤치·화분·울타리
  const deco = (x, y, kind, solid = true) => {
    if (!g.in(x, y) || g.get(x, y) === T.WALL || g.block[y * W + x]) return;
    if (objs.some(o => Math.abs(o.x - x) + Math.abs(o.y - y) < 2)) return;
    props.push({ x, y, kind }); if (solid) g.block[y * W + x] = 1;
  };
  deco(c, c, 'well');
  [[12, 12], [21, 12], [12, 21], [21, 21]].forEach(([x, y]) => deco(x, y, 'lamp'));
  deco(c - 5, c - 4, 'logpile'); deco(c - 5, c - 2, 'barrel'); deco(c - 2, c - 5, 'crate');
  deco(c + 2, c - 7, 'stall'); deco(c - 2, c - 7, 'planter', false);
  deco(c + 5, c + 4, 'bench'); deco(c - 5, c + 4, 'bench');
  deco(c + 3, H - 6, 'sign'); deco(c - 2, H - 6, 'planter', false);
  for (let i = 0; i < 4; i++) { deco(6 + i, 10, 'fence'); deco(W - 7 - i, 10, 'fence'); deco(6 + i, H - 11, 'fence'); deco(W - 7 - i, H - 11, 'fence'); }
  [[7, 7], [W - 8, 7], [7, H - 8], [W - 8, H - 8]].forEach(([x, y]) => deco(x, y, rng.pick(['crate', 'barrel', 'logpile'])));
  for (let i = 0; i < 14; i++) deco(rng.int(4, W - 5), rng.int(4, H - 5), rng.pick(['flower', 'flower', 'grass', 'planter']), false);
  return { kind: 'town', grid: g, spawn: { x: c + 0.5, y: c + 3.5 }, props, objs, mobs: [] };
}

/* ---------------- 들판 ---------------- */
export function genField(floor) {
  const W = 72, H = 72, g = new Grid(W, H);
  const rng = new Rng(hashStr('field' + floor.f));
  // 원형에 가까운 섬 모양: 값 잡음
  const n = (x, y) => Math.sin(x * 0.21 + floor.f) * Math.cos(y * 0.17 - floor.f) + Math.sin((x + y) * 0.09) * 0.6;
  for (let y = 2; y < H - 2; y++) for (let x = 2; x < W - 2; x++) {
    const dx = (x - W / 2) / (W / 2), dy = (y - H / 2) / (H / 2);
    const r = Math.hypot(dx, dy) + n(x, y) * 0.08;
    if (r < 0.92) g.set(x, y, T.FLOOR);
  }
  // 연못
  for (let k = 0; k < 4; k++) {
    const cx = rng.int(14, W - 14), cy = rng.int(14, H - 14), rr = rng.int(2, 4);
    for (let y = -rr; y <= rr; y++) for (let x = -rr; x <= rr; x++) if (x * x + y * y <= rr * rr) g.set(cx + x, cy + y, T.WATER);
  }
  const start = { x: 17, y: 17 }, dEnt = { x: W - 19, y: H - 19 }; // 섬 모양 안쪽에 두어야 가장자리 벽에 끼지 않는다
  // 시작~던전 입구까지 길
  carveLine(g, start, { x: W / 2 | 0, y: H / 2 | 0 }, T.PATH, 2, rng);
  carveLine(g, { x: W / 2 | 0, y: H / 2 | 0 }, dEnt, T.PATH, 2, rng);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (g.get(x, y) === T.VOID) g.set(x, y, T.VOID);
  addWalls(g);
  const props = [];
  for (let i = 0; i < 260; i++) {
    const x = rng.int(3, W - 4), y = rng.int(3, H - 4);
    if (g.get(x, y) !== T.FLOOR) continue;
    if (Math.hypot(x - start.x, y - start.y) < 4 || Math.hypot(x - dEnt.x, y - dEnt.y) < 4) continue;
    const kind = rng.weighted([['tree', 3], ['tree2', 2], ['rock', 2], ['bush', 3], ['flower', 5], ['grass', 6]]);
    props.push({ x, y, kind });
    if (kind === 'tree' || kind === 'tree2' || kind === 'rock') g.block[y * W + x] = 1;
  }
  // 채집 지점
  for (let i = 0; i < 18; i++) {
    const x = rng.int(4, W - 5), y = rng.int(4, H - 5);
    if (!g.walkable(x, y)) continue;
    props.push({ x, y, kind: 'node', node: rng.pick(['wood', 'herb', 'ore', 'fiber']) });
  }
  const objs = [
    { type: 'exit', x: start.x - 1, y: start.y - 1, to: 'town', name: `${floor.town}(으)로 돌아가기` },
    { type: 'exit', x: dEnt.x, y: dEnt.y, to: 'dungeon', name: `${floor.dun} 입구` }
  ];
  const d = bfs(g, start.x, start.y);
  const mobs = [];
  for (let i = 0; i < 26; i++) {
    const x = rng.int(4, W - 5), y = rng.int(4, H - 5);
    if (!g.walkable(x, y) || d[x + y * W] < 10) continue;
    const pack = rng.int(1, 3);
    for (let k = 0; k < pack; k++) mobs.push({ x: x + rng.float(-1, 1), y: y + rng.float(-1, 1), mob: rng.pick(floor.fieldMobs) });
  }
  return { kind: 'field', grid: g, spawn: { x: start.x + 1.5, y: start.y + 1.5 }, props, objs, mobs, respawn: true };
}

/* ---------------- 던전 (BSP 방 + 통로 + 보스방) ---------------- */
export function genDungeon(floor) {
  const W = 64, H = 64, g = new Grid(W, H);
  const rng = new Rng(hashStr('dun' + floor.f));
  const leaves = [{ x: 2, y: 2, w: W - 4, h: H - 4 }];
  for (let it = 0; it < 5; it++) {
    const next = [];
    for (const l of leaves) {
      const horiz = l.w < l.h ? true : l.h < l.w ? false : rng.chance(0.5);
      const size = horiz ? l.h : l.w;
      if (size < 16) { next.push(l); continue; }
      const cut = rng.int(Math.floor(size * 0.38), Math.floor(size * 0.62));
      if (horiz) next.push({ x: l.x, y: l.y, w: l.w, h: cut }, { x: l.x, y: l.y + cut, w: l.w, h: l.h - cut });
      else next.push({ x: l.x, y: l.y, w: cut, h: l.h }, { x: l.x + cut, y: l.y, w: l.w - cut, h: l.h });
    }
    leaves.splice(0, leaves.length, ...next);
  }
  const rooms = leaves.map(l => {
    const w = rng.int(Math.max(6, l.w * 0.55 | 0), Math.max(6, l.w - 3));
    const h = rng.int(Math.max(6, l.h * 0.55 | 0), Math.max(6, l.h - 3));
    const x = l.x + rng.int(1, Math.max(1, l.w - w - 1)), y = l.y + rng.int(1, Math.max(1, l.h - h - 1));
    return { x, y, w, h, cx: x + (w >> 1), cy: y + (h >> 1) };
  });
  rooms.forEach(r => g.rect(r.x, r.y, r.w, r.h, T.FLOOR));
  // 가까운 방끼리 잇기 (최소 신장 트리 비슷하게)
  const linked = [rooms[0]], rest = rooms.slice(1);
  while (rest.length) {
    let best = null;
    for (const a of linked) for (const b of rest) {
      const d = Math.abs(a.cx - b.cx) + Math.abs(a.cy - b.cy);
      if (!best || d < best.d) best = { a, b, d };
    }
    carveLine(g, { x: best.a.cx, y: best.a.cy }, { x: best.b.cx, y: best.b.cy }, T.PATH, 2, rng);
    linked.push(best.b); rest.splice(rest.indexOf(best.b), 1);
  }
  // 고리 통로 몇 개 (막다른 길만 있지 않게)
  for (let k = 0; k < 2; k++) { const a = rng.pick(rooms), b = rng.pick(rooms); if (a !== b) carveLine(g, { x: a.cx, y: a.cy }, { x: b.cx, y: b.cy }, T.PATH, 2, rng); }
  addWalls(g);
  // 시작방 = 왼쪽 위에 가장 가까운 방, 보스방 = 거기서 가장 먼 방
  const startRoom = rooms.reduce((m, r) => (r.cx + r.cy < m.cx + m.cy ? r : m), rooms[0]);
  const dist = bfs(g, startRoom.cx, startRoom.cy);
  const bossRoom = rooms.reduce((m, r) => (dist[r.cx + r.cy * W] > dist[m.cx + m.cy * W] ? r : m), rooms[0]);
  // 보스방은 넓게
  g.rect(bossRoom.x - 1, bossRoom.y - 1, bossRoom.w + 2, bossRoom.h + 2, T.FLOOR);
  const props = [], mobs = [];
  rooms.forEach(r => {
    for (let i = 0; i < (r.w * r.h) / 14; i++) {
      const x = rng.int(r.x, r.x + r.w - 1), y = rng.int(r.y, r.y + r.h - 1);
      const kind = rng.weighted([['torch', 1], ['bones', 2], ['crystal', 1], ['rubble', 2]]);
      if (r === startRoom && kind !== 'torch') continue;
      props.push({ x, y, kind });
    }
    if (r === startRoom || r === bossRoom) return;
    const n = Math.max(3, Math.round((r.w * r.h) / 22));
    for (let i = 0; i < n; i++) mobs.push({ x: rng.float(r.x + 1, r.x + r.w - 1), y: rng.float(r.y + 1, r.y + r.h - 1), mob: rng.pick(floor.dunMobs), room: rooms.indexOf(r) });
    if (rng.chance(0.4)) mobs.push({ x: r.cx + 0.5, y: r.cy + 0.5, mob: rng.pick(floor.dunMobs), elite: true, room: rooms.indexOf(r) });
  });
  // 보스방 횃불
  [[0, 0], [bossRoom.w - 1, 0], [0, bossRoom.h - 1], [bossRoom.w - 1, bossRoom.h - 1]].forEach(([ox, oy]) => props.push({ x: bossRoom.x + ox, y: bossRoom.y + oy, kind: 'torch' }));
  const objs = [{ type: 'exit', x: startRoom.x, y: startRoom.y, to: 'field', name: '들판으로 나가기' }];
  return {
    kind: 'dungeon', grid: g, rooms, startRoom, bossRoom,
    spawn: { x: startRoom.cx + 0.5, y: startRoom.cy + 0.5 }, props, objs, mobs,
    boss: { x: bossRoom.cx + 0.5, y: bossRoom.cy + 0.5, ...floor.boss },
    stairs: { x: bossRoom.cx, y: bossRoom.cy + 2 }
  };
}

export function genZone(floor, zone) {
  if (zone === 'town') return genTown(floor);
  if (zone === 'field') return genField(floor);
  return genDungeon(floor);
}
export { bfs, Grid };
