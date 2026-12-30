// 1~101층 모든 지도에서: 시작점이 걸을 수 있고, 출구·보스방·계단 자리까지 길이 이어지는지 검사
import { getFloor } from '../src/data/floors.js';
import { genZone, bfs } from '../src/systems/mapgen.js';
let fail = 0;
for (let f = 1; f <= 101; f++) {
  const F = getFloor(f);
  for (const z of ['town', 'field', 'dungeon']) {
    const m = genZone(F, z), g = m.grid, sx = m.spawn.x | 0, sy = m.spawn.y | 0;
    const ok = (x, y) => { const d = bfs(g, sx, sy); for (let r = 0; r <= 2; r++) for (let oy = -r; oy <= r; oy++) for (let ox = -r; ox <= r; ox++) if (g.in(x + ox, y + oy) && d[(x + ox) + (y + oy) * g.w] >= 0) return true; return false; };
    if (!g.walkable(sx, sy)) { console.log(`${f}층 ${z}: 시작점이 막힘`); fail++; continue; }
    for (const o of m.objs) if (o.type === 'exit' && !ok(o.x, o.y)) { console.log(`${f}층 ${z}: ${o.name} 에 갈 수 없음`); fail++; }
    if (z === 'dungeon') {
      if (!ok(m.bossRoom.cx, m.bossRoom.cy)) { console.log(`${f}층: 보스방에 갈 수 없음`); fail++; }
      if (!ok(m.stairs.x, m.stairs.y)) { console.log(`${f}층: 계단 자리에 갈 수 없음`); fail++; }
      if (m.mobs.length < 8) { console.log(`${f}층: 던전 몬스터가 너무 적음 (${m.mobs.length})`); fail++; }
    }
  }
}
console.log(fail ? `실패 ${fail}건` : '지도 303개 모두 통과');
process.exitCode = fail ? 1 : 0;
