// 데이터 검사: 층마다 몬스터·보스가 정의돼 있고, 레벨 곡선이 1→1000 으로 늘어나는지
import { getFloor } from '../src/data/floors.js';
import { MOBS } from '../src/data/mobs.js';
import { floorLevel, expToNext } from '../src/systems/progression.js';
let fail = 0; const bad = m => { console.log(m); fail++; };
let prev = 0;
for (let f = 1; f <= 101; f++) {
  const F = getFloor(f);
  for (const k of [...F.fieldMobs, ...F.dunMobs, F.boss.mob]) if (!MOBS[k]) bad(`${f}층: 없는 몬스터 ${k}`);
  if (!F.boss.pat?.length) bad(`${f}층: 보스 패턴 없음`);
  const L = floorLevel(f); if (L < prev) bad(`${f}층: 권장 레벨이 줄어듦`); prev = L;
}
if (floorLevel(1) !== 1 || floorLevel(101) !== 1000) bad('레벨 곡선 끝값이 1·1000 이 아님');
for (let l = 1; l < 1000; l++) if (!(expToNext(l) > 0)) bad('경험치 곡선 오류 ' + l);
console.log(fail ? `실패 ${fail}건` : '데이터 검사 통과');
process.exitCode = fail ? 1 : 0;
