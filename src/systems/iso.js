// 아이소메트릭(쿼터뷰) 좌표 변환. 게임 로직은 모두 "타일 좌표(실수)"로 하고,
// 그릴 때만 화면 좌표로 바꾼다.
import { TILE_W, TILE_H } from '../config.js';

export const toScreen = (tx, ty) => ({ x: (tx - ty) * TILE_W / 2, y: (tx + ty) * TILE_H / 2 });
export const toTile = (sx, sy) => ({ x: sx / TILE_W + sy / TILE_H, y: sy / TILE_H - sx / TILE_W });

// 화면에서의 방향 벡터(조이스틱) → 타일 공간 방향
export function screenDirToTile(dx, dy) {
  const a = dx / TILE_W + dy / TILE_H, b = dy / TILE_H - dx / TILE_W;
  const l = Math.hypot(a, b) || 1;
  return { x: a / l, y: b / l };
}

// 타일 공간 속도 → 화면 방향 8방위 (스프라이트 행 선택용)
const DIR8 = ['e', 'se', 's', 'sw', 'w', 'nw', 'n', 'ne'];
export function dir8FromTileVel(vx, vy) {
  const sx = (vx - vy), sy = (vx + vy) * 0.5;
  const ang = Math.atan2(sy, sx); // 0 = 오른쪽(e)
  const i = ((Math.round(ang / (Math.PI / 4)) % 8) + 8) % 8;
  return DIR8[i];
}

// 8방위 → 시트 행(5방향) + 좌우 반전
const MIRROR = { sw: 'se', w: 'e', nw: 'ne' };
export function sheetDir(d) { return MIRROR[d] ? { row: MIRROR[d], flip: true } : { row: d, flip: false }; }

export const depthOf = (tx, ty) => (tx + ty) * 10;
