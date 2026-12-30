// A* 길찾기 (4방향+대각, 타일 단위). 자동 이동·길안내에 쓴다.
export function findPath(grid, sx, sy, tx, ty, maxIter = 20000) {
  sx |= 0; sy |= 0; tx |= 0; ty |= 0;
  const W = grid.w, key = (x, y) => x + y * W;
  if (!grid.walkable(tx, ty)) {
    // 목표가 막혀 있으면 가장 가까운 빈칸으로
    let best = null;
    for (let r = 1; r < 4 && !best; r++) for (let oy = -r; oy <= r; oy++) for (let ox = -r; ox <= r; ox++) if (grid.walkable(tx + ox, ty + oy)) { best = [tx + ox, ty + oy]; break; }
    if (!best) return null; [tx, ty] = best;
  }
  const open = new Map(), g = new Map(), came = new Map(), closed = new Set();
  const h = (x, y) => Math.hypot(x - tx, y - ty);
  open.set(key(sx, sy), h(sx, sy)); g.set(key(sx, sy), 0);
  let it = 0;
  while (open.size && it++ < maxIter) {
    let cur = null, cf = Infinity;
    for (const [k, f] of open) if (f < cf) { cf = f; cur = k; }
    const cx = cur % W, cy = (cur / W) | 0;
    if (cx === tx && cy === ty) {
      const path = []; let k = cur;
      while (k !== undefined) { path.push({ x: (k % W) + 0.5, y: ((k / W) | 0) + 0.5 }); k = came.get(k); }
      return path.reverse();
    }
    open.delete(cur); closed.add(cur);
    for (let oy = -1; oy <= 1; oy++) for (let ox = -1; ox <= 1; ox++) {
      if (!ox && !oy) continue;
      const nx = cx + ox, ny = cy + oy, nk = key(nx, ny);
      if (!grid.walkable(nx, ny) || closed.has(nk)) continue;
      if (ox && oy && (!grid.walkable(cx + ox, cy) || !grid.walkable(cx, cy + oy))) continue; // 모서리 끼임 방지
      const ng = g.get(cur) + (ox && oy ? 1.414 : 1);
      if (ng < (g.get(nk) ?? Infinity)) { g.set(nk, ng); came.set(nk, cur); open.set(nk, ng + h(nx, ny)); }
    }
  }
  return null;
}
