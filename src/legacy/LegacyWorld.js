// 새 엔진 세계 그리기: 게임 규칙·저장·창은 기존판 코드(public/legacy/game.js)가 맡고,
// 이 장면은 그 상태를 읽어 바닥·벽·주인공·몬스터·마을 사람을 Phaser로 그린다.
// 새 그림이 없는 소품(집, 성벽, 문, 상자, 채집물, 떨어진 아이템 등)은 기존판의 그림 함수를
// 한 번 캔버스에 구워 Phaser 그림으로 올린다. 깊이(앞뒤)는 화면 y로 정렬한다.
import Phaser from 'phaser';
import { registerAnims, sliceSheet } from '../systems/anims.js';
import { sliceAtlas, aliasMissing } from '../scenes/BootScene.js';

const CELL = 100;                 // 기존판 한 칸(월드 단위)
const IA = 0.7071, IB = 0.39;     // 기존판 투영
const TW = CELL * IA * 2, TH = CELL * IB * 2; // 한 칸이 화면에서 차지하는 마름모 크기
const SUB = 2;                    // 한 칸을 2×2 작은 타일로 깔아 그림이 덜 늘어나게
const SX = TW / SUB / 64 * 1.03, SY = TH / SUB / 32 * 1.04; // 64×32 타일을 작은 마름모에 맞추는 배율(이음새 겹침 조금)
const BAKE_PER_FRAME = 8;
const WALL_LAYER = 40 * (TH / SUB / 32 * 1.04); // 작은 돌블록 앞면 높이(화면 px)
const BAKE_RES = 2;               // 구울 때 해상도 배율(휴대폰에서 선명하게)

// 테마별 대표색(바닥 g, 던전 바닥 d): 구역 색과 가장 가까운 타일 세트를 고른다
const THEMES = {
  meadow: ['#97be69', '#5a503e'], lake: ['#9dc892', '#5c6660'], forest: ['#789a54', '#3f4230'], mine: ['#c6a780', '#91755b'],
  canyon: ['#d09674', '#805442'], desert: ['#e3c58f', '#8c704f'], snow: ['#e9f1f4', '#78868e'], swamp: ['#747749', '#302e20'],
  volcano: ['#6f5448', '#382b26'], sky: ['#c3dfaf', '#999fa3']
};
const rgb = h => { h = (h || '#888').replace('#', ''); if (h.length === 3) h = h.split('').map(c => c + c).join(''); const n = parseInt(h, 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; };
// 칼 등급별 칼날 색: 1 나무 · 2 청동 · 3 은 · 4 별철(보라빛) · 5 서리(푸른빛)
// 12/31 요청 35·48번: 칼마다 생김새가 다르게. 시트에 그려진 칼날 자리를 찾아 지우고, 장착한 칼 그림(나무·청동·은빛 대검·별철 마검·서리달 검)을 같은 자리·각도로 그린다
const SWORD_ART = { 1: { x: 0, w: 62, gy: 178, lm: 1.0, wm: 1.0 }, 2: { x: 66, w: 67, gy: 182, lm: 1.05, wm: 1.0 }, 3: { x: 137, w: 74, gy: 174, lm: 1.18, wm: 1.5 }, 4: { x: 215, w: 92, gy: 171, lm: 1.1, wm: 1.0 }, 5: { x: 311, w: 64, gy: 174, lm: 1.08, wm: 1.0 } };
const STAFF_ART = { 1: { x: 0, w: 74, h: 128, m: 1.5 }, 2: { x: 78, w: 78, h: 128, m: 1.6 }, 3: { x: 160, w: 101, h: 128, m: 1.9 }, 4: { x: 265, w: 72, h: 128, m: 1.5 }, 5: { x: 341, w: 89, h: 128, m: 1.8 } };
const BOW_TINT = { 1: null, 2: [238, 226, 200, 0.75], 3: [70, 50, 110, 0.8], 4: [205, 210, 225, 0.72], 5: [140, 220, 255, 0.72] };
// 1/1 고급 장비(Lv 200~900): 아이콘 그림(lg_ico.png)을 손에 든 무기·방패 그림으로도 쓴다. 갑옷·장갑·신발은 세트 색으로 칠한다
const LGH = {"lga_lc":[397,5,165,181],"lgb_lc":[390,197,177,180],"lgc_lc":[390,389,178,180],"lgd_lc":[392,581,174,182],"lge_lc":[390,773,182,180],"lga_sw":[4,4,183,184],"lga_gs":[198,4,180,184],"lga_sh":[1752,4,143,184],"lgb_sw":[9,196,174,184],"lgb_gs":[202,196,172,184],"lgb_sh":[1751,196,145,184],"lgc_sw":[7,388,178,184],"lgc_gs":[201,388,173,184],"lgc_sh":[1748,388,151,184],"lgd_sw":[9,580,173,184],"lgd_gs":[199,580,177,184],"lgd_sh":[1750,580,147,184],"lge_sw":[6,772,180,184],"lge_gs":[199,772,178,184],"lge_sh":[1746,772,155,184]};
const LGC = { a: '#a6dcff', b: '#2fc4ad', c: '#5a2a33', d: '#e3a63a', e: '#ab8cff' }, LGW = { a: '#8fe6ff', b: '#3fe0c8', c: '#ff4a4a', d: '#ffb43c', e: '#d7b8ff' };
const SWORD_TINT = { 1: { k: 1, c: '#7a4c26', a: 0.9 }, 2: { k: 2, c: '#d9903e', a: 0.72 }, 3: { k: 3, c: '#eef4ff', a: 0.3, g: [18, 20, 26] }, 4: { k: 4, c: '#9a66ff', a: 0.72, g: [26, 8, 48] }, 5: { k: 5, c: '#7fe4ff', a: 0.66, g: [10, 34, 44] } };
function pickTheme(z) {
  if (z.snow) return 'snow';
  const c = rgb(z.g); let best = 'meadow', bd = 1e9;
  for (const [k, v] of Object.entries(THEMES)) { const t = rgb(v[z.dun ? 1 : 0]); const d = (t[0] - c[0]) ** 2 + (t[1] - c[1]) ** 2 + (t[2] - c[2]) ** 2; if (d < bd) { bd = d; best = k; } }
  return best;
}
const DIRS = ['e', 'se', 's', 'sw', 'w', 'nw', 'n', 'ne']; // 화면 각도 0=오른쪽부터 시계 방향
function dirOf(ang) { const i = ((Math.round(ang / (Math.PI / 4)) % 8) + 8) % 8; return DIRS[i]; }
function sheetDir(d) { // 시트에는 s se e ne n 만 있고 나머지는 좌우 반전
  if (d === 'sw') return ['se', true]; if (d === 'w') return ['e', true]; if (d === 'nw') return ['ne', true]; return [d, false];
}
const FLY = new Set(['bat', 'wisp', 'lantern', 'wraith']);

// 12/30 요청: 장갑·신발도 투구처럼 종류마다 생김새가 다르게 — 물들인 손·발 덩어리마다 장식을 그린다
function gearBlobs(M, W, H, cell, val, cx0, cy0, mid) {
  // 손·발은 몸 가운데를 기준으로 왼쪽·오른쪽 하나씩. 튀는 점은 빼고(5~95%) 덩어리 크기를 잰다
  const sides = [[], []];
  for (let y = 0; y < cell && cy0 + y < H; y++) for (let x = 0; x < cell; x++) if (M[(cy0 + y) * W + cx0 + x] === val) sides[cx0 + x < mid ? 0 : 1].push(cx0 + x, cy0 + y);
  const out = [];
  for (const P of sides) {
    const n = P.length / 2; if (n < (val === 2 ? 40 : 14)) continue;
    const xs = [], ys = []; for (let i = 0; i < P.length; i += 2) { xs.push(P[i]); ys.push(P[i + 1]); }
    xs.sort((p, q) => p - q); ys.sort((p, q) => p - q); const pc = (A, f) => A[Math.min(A.length - 1, Math.floor(A.length * f))];
    out.push({ x0: pc(xs, 0.05), x1: pc(xs, 0.95), y0: pc(ys, 0.06), y1: pc(ys, 0.96), n });
  }
  return out;
}
function gearDeco(g, M, W, H, cell, AA, dirs, gid, bid, RB) {
  const ln = (pts, fill, stroke, lw = 2) => { g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) g.lineTo(pts[i][0], pts[i][1]); g.closePath(); g.fillStyle = fill; g.fill(); g.lineWidth = lw; g.strokeStyle = stroke; g.lineJoin = 'round'; g.stroke(); };
  for (let r = 0; r * cell < H; r++) for (let fi = 0; fi * cell < W; fi++) {
    const L = AA && AA[dirs[r]], an = L && (L[fi] || L[0]); if (!an) continue;
    const mid = fi * cell + an[0], hw = an[2], back = dirs[r] === 'n', side = dirs[r] === 'e';
    // 1/1: 팔찌 — 장갑(손) 덩어리 윗부분(손목)에 등급 색 띠와 작은 보석을 두른다
    if (RB) for (const b0 of gearBlobs(M, W, H, cell, 1, fi * cell, r * cell, mid)) {
      // 손목 폭은 장갑 덩어리 맨 윗줄 몇 줄에서 실제로 잰다(덩어리 전체 폭을 쓰면 팔 밖으로 막대처럼 삐져나온다)
      const k = Math.max(1, Math.min(5, RB | 0)), C = ['#b07a44', '#d8924e', '#eef2f8', '#ffd34a', '#b8ecff'][k - 1], C2 = ['#7a4a22', '#9a5a26', '#9aa6b6', '#c08a1a', '#5fb0e0'][k - 1], D = ['#4a2a10', '#5e3010', '#56606e', '#6e4608', '#2f6f9e'][k - 1], J = ['#8fe07a', '#ff7a7a', '#7ad0ff', '#d08cff', '#ffffff'][k - 1];
      let y0 = -1, xa = 1e9, xb = -1; const lim = Math.min(b0.y1, b0.y0 + 6);
      for (let y = b0.y0; y <= lim; y++) { let a = -1, z = -1; for (let x = Math.floor(b0.x0); x <= b0.x1; x++) if (M[y * W + x] === 1) { if (a < 0) a = x; z = x; } if (a < 0) continue; if (y0 < 0) y0 = y; if (y - y0 >= 2) { xa = Math.min(xa, a); xb = Math.max(xb, z); } }
      if (y0 < 0 || xb < 0) continue; let w = xb - xa + 1; const cap = hw * 0.2; if (w > cap) { const m = (xa + xb) / 2; xa = m - cap / 2; xb = m + cap / 2; w = cap; }
      const th = Math.max(2.2, Math.min(4, w * 0.32)), yc = y0 + 2 + th / 2, cx = (xa + xb) / 2, rx = w / 2 + 0.8, ry = th / 2;
      g.save(); const gr = g.createLinearGradient(0, yc - ry, 0, yc + ry); gr.addColorStop(0, C); gr.addColorStop(1, C2); g.fillStyle = gr; g.beginPath(); g.ellipse(cx, yc, rx, ry + 0.6, 0, 0, 7); g.fill(); g.lineWidth = 0.9; g.strokeStyle = D; g.stroke();
      if (!back) { g.beginPath(); g.arc(cx + (side ? -rx * 0.35 : 0), yc, Math.max(1.1, ry * 0.85), 0, 7); g.fillStyle = J; g.fill(); g.lineWidth = 0.6; g.strokeStyle = D; g.stroke(); }
      if (k >= 3) { g.fillStyle = 'rgba(255,255,255,.7)'; g.fillRect(cx - rx * 0.6, yc - ry * 0.7, rx * 0.5, 0.9); }
      g.restore();
    }
    if (gid) for (const b0 of gearBlobs(M, W, H, cell, 1, fi * cell, r * cell, mid)) {
      const out0 = (b0.x0 + b0.x1) / 2 < mid ? -1 : 1, cap = hw * 0.3, b = { ...b0 }; if (b.x1 - b.x0 > cap) { if (out0 < 0) b.x1 = b.x0 + cap; else b.x0 = b.x1 - cap; }
      const w = b.x1 - b.x0 + 1, cx = (b.x0 + b.x1) / 2, out = out0, top = b.y0;
      if (gid === 'gl2') { // 강철 건틀릿: 넓게 벌어진 소매와 손등 판
        ln([[b.x0 - 3, top + 1], [b.x1 + 3, top + 1], [b.x1 + 1, top + 6], [b.x0 - 1, top + 6]], '#dfe6ef', '#5d6878');
        ln([[cx - w * 0.3, top + 9], [cx + w * 0.3, top + 9], [cx + w * 0.25, top + 13], [cx - w * 0.25, top + 13]], '#f4f7fb', '#6c7888', 1.5);
      } else if (gid === 'gl3') { // 거미비단 장갑: 손목에 묶은 리본
        g.save(); g.fillStyle = '#f3c8ff'; g.strokeStyle = '#7a3fa0'; g.lineWidth = 1.5;
        ln([[cx + out * 1, top + 2], [cx + out * 8, top - 3], [cx + out * 9, top + 5]], '#f3c8ff', '#7a3fa0', 1.5);
        ln([[cx + out * 1, top + 3], [cx + out * 6, top + 9], [cx + out * 2, top + 10]], '#e9b0ff', '#7a3fa0', 1.5); g.restore();
      } else if (gid === 'gl4') { // 서리꽃 건틀릿: 소매 위로 솟은 얼음 가시
        for (let i = 0; i < 3; i++) { const sx = b.x0 + (w * (i + 0.5)) / 3, hgt = i === 1 ? 9 : 6; ln([[sx - 3, top + 3], [sx, top - hgt], [sx + 3, top + 3]], '#effcff', '#4f9fd0', 1.5); }
      }
    }
    if (bid) for (const b0 of gearBlobs(M, W, H, cell, 2, fi * cell, r * cell, mid)) {
      const b = { ...b0 }, cap = hw * 0.4; if (b.x1 - b.x0 > cap) { const m = (b.x0 + b.x1) / 2; b.x0 = m - cap / 2; b.x1 = m + cap / 2; }
      const w = b.x1 - b.x0 + 1, cx = (b.x0 + b.x1) / 2, out = side ? -1 : cx < mid ? -1 : 1, top = b.y0;
      if (bid === 'bt2') { // 바람 장화: 발목 바깥으로 펼친 작은 날개
        const ax = out < 0 ? b.x0 + 2 : b.x1 - 2, ay = top + 6;
        for (let i = 0; i < 3; i++) ln([[ax, ay + i * 3], [ax + out * (14 - i * 3), ay - 6 + i * 4], [ax + out * (11 - i * 3), ay + 1 + i * 4]], i ? '#dff4ff' : '#ffffff', '#4b8fc8', 1.5);
      } else if (bid === 'bt3') { // 거미비단 신: 앞쪽 리본
        const bx = back ? cx : cx + (side ? 4 : 0), by = top + 4;
        ln([[bx, by], [bx - 7, by - 4], [bx - 7, by + 4]], '#f3c8ff', '#7a3fa0', 1.5); ln([[bx, by], [bx + 7, by - 4], [bx + 7, by + 4]], '#f3c8ff', '#7a3fa0', 1.5);
        g.fillStyle = '#c77dff'; g.beginPath(); g.arc(bx, by, 2.2, 0, Math.PI * 2); g.fill();
      } else if (bid === 'bt4') { // 서리꽃 장화: 흰 털 테두리와 얼음 가시
        g.fillStyle = '#ffffff'; g.strokeStyle = '#8fb9d8'; g.lineWidth = 1.5; g.beginPath(); g.ellipse(cx, top + 3, w / 2 + 1, 3, 0, 0, Math.PI * 2); g.fill(); g.stroke();
        const sx = out < 0 ? b.x0 : b.x1; ln([[sx, top + 8], [sx + out * 8, top + 4], [sx, top + 14]], '#effcff', '#4f9fd0', 1.5);
      }
    }
  }
}

export class LegacyWorld extends Phaser.Scene {
  constructor() { super('LegacyWorld'); }

  create() {
    const lg = window.LG; this.lg = lg; this.get = lg.get;
    this.PX = this.get('PX'); this.PY = this.get('PY');
    this.FLAT = this.get('FLAT');
    for (const k of ['hero_a', 'hero_bow', 'hero_staff', 'hero_gs', 'hero_sp', 'npc_dorna', 'npc_runa', 'npc_miru', ...['robe', 'leather', 'plate', 'scale', 'silk', 'frost'].flatMap(l => ['hero_a_' + l, 'hero_bow_' + l, 'hero_staff_' + l, 'hero_gs_' + l, 'hero_sp_' + l])]) registerAnims(this, k);
    this.mobKeys = new Set();
    // 11층 위 새 몬스터 그림은 처음 만날 때 불러 온다 (첫 화면을 빨리 띄우려고)
    this.lazyMob = new Map(); this.lazyBusy = new Set();
    (this.cache.json.get('manifest')?.atlases || []).forEach((a, i) => {
      if (a.lazy) { if (!this.lazyMob.has(a.key)) this.lazyMob.set(a.key, []); this.lazyMob.get(a.key).push([a, i]); return; }
      registerAnims(this, a.key); this.mobKeys.add(a.key);
    });
    this.makeShadow();
    this.tiles = []; this.walls = []; this.chunks = new Map();
    this.floorTint = 0xffffff; this.wallTint = 0xffffff;
    this.ents = new Map(); this.bakeQ = 0; this.frame = 0; this.zoneKey = null; this.artVer = '';
    this.mobSpr = new Map(); this.npcSpr = new Map();
    this.player = this.add.sprite(0, 0, 'hero_a_idle', 's_0').setOrigin(0.5, 0.86);
    this.helm = this.add.image(0, 0, '__DEFAULT').setOrigin(0.5, 1).setVisible(false);
    this.helmB = this.add.image(0, 0, '__DEFAULT').setOrigin(0.5, 0.5).setVisible(false);
    this.shield = this.add.image(0, 0, '__DEFAULT').setOrigin(0.5, 0.5).setVisible(false);
    this.anchors = {};
    window.__dollDraw = (g, w, h, di, t) => { try { return this.drawDoll(g, w, h, di, t); } catch (e) { return false; } };
    for (const k of (this.registry.get('anchorKeys') || ['hero_a', 'hero_bow', 'hero_staff', 'hero_gs'])) { const j = this.cache.json.get('anchors_' + k); if (j) this.anchors[k] = j; }
    this.pShadow = this.add.image(0, 0, 'lg_shadow');
    this.prev = { swing: 0, combo: 0 };
    this.dpr = Math.min(2, window.devicePixelRatio || 1);
    window.addEventListener('resize', () => this.fitCanvas());
    this.fitCanvas();
    // 이후로는 기존판 루프가 화면을 그린 직후에 한 걸음씩 돌린다(두 화면이 같은 순간을 그림)
    this.game.loop.stop();
    window.PHW = { scene: this, prebake: () => this.bodyReady(), ready: true, alive: performance.now(), lost: false, step: (ts, dt) => {
      if (window.PHW.lost) return;
      try { this.game.step(ts, dt * 1000); } catch (e) { console.warn('phaser step', e); window.__diagErr?.('새 엔진 오류: ' + e.message); }
    } };
    // 휴대폰 그래픽 메모리가 모자라 화면이 꺼지면 기존판 그리기로 바로 넘긴다
    const cv = this.game.canvas;
    cv.addEventListener('webglcontextlost', e => { e.preventDefault(); this.giveUp('그래픽 메모리 부족'); }, false);
    // 12/30: 상태 줄은 오류가 있을 때만 보인다
    document.body.classList.add('phw');
  }

  // 새 엔진 화면이 비어 있으면(그래픽 오류) 기존판이 세계까지 직접 그리게 한다
  giveUp(why) {
    if (window.PHW.lost) return;
    window.PHW.lost = true; window.PHW.alive = 0;
    document.body.classList.remove('phw');
    const el = document.getElementById('game'); if (el) el.style.display = 'none';
    window.__diagErr?.(why + ': 기존 그리기로 전환');
  }

  // 가끔 화면 가운데 한 점을 읽어 정말 그려지는지 확인(바탕색은 불투명이라 0이면 안 그려진 것)
  checkPixel() {
    const r = this.game.renderer; if (!r || !r.snapshotPixel) return;
    if (r.contextLost) { this.giveUp('그래픽 화면 꺼짐'); return; }
    r.snapshotPixel(Math.floor(this.scale.width / 2), Math.floor(this.scale.height / 3), c => {
      if (c && c.alpha === 0) { this.blank = (this.blank || 0) + 1; if (this.blank >= 3) this.giveUp('새 엔진 화면이 비어 있음'); }
      else this.blank = 0;
    });
  }

  fitCanvas() {
    const iw = Math.max(1, window.innerWidth), ih = Math.max(1, window.innerHeight);
    // 큰 화면(펼친 폴드·태블릿)에서는 해상도를 조금 낮춰 그래픽 메모리를 아낀다
    this.dpr = Math.max(1, Math.min(2, window.devicePixelRatio || 1, Math.sqrt(2400000 / (iw * ih))));
    const w = Math.round(iw * this.dpr), h = Math.round(ih * this.dpr);
    this.fitW = iw; this.fitH = ih;
    this.scale.resize(w, h); this.scale.setZoom(1 / this.dpr);
  }

  makeShadow() {
    if (this.textures.exists('lg_shadow')) return;
    const c = document.createElement('canvas'); c.width = 64; c.height = 24; const g = c.getContext('2d');
    const gr = g.createRadialGradient(32, 12, 2, 32, 12, 32); gr.addColorStop(0, 'rgba(30,30,40,.45)'); gr.addColorStop(1, 'rgba(30,30,40,0)');
    g.fillStyle = gr; g.scale(1, 12 / 32); g.beginPath(); g.arc(32, 32, 32, 0, 7); g.fill();
    this.textures.addCanvas('lg_shadow', c);
  }

  // ---------- 매 프레임 ----------
  update() {
    const g = this.get, S = g('S'), P = g('P'); if (!S || !P) return;
    const V = this.lg.LGV; if (!V.ZM || !V.W) return;
    this.frame++;
    const ZONES = g('ZONES'), z = ZONES[S.zone], WMAP = g('WMAP');
    const zk = S.zone + ':' + (WMAP ? WMAP.zi + ':' + WMAP.n : 'f') + ':' + g('WS');
    if (zk !== this.zoneKey) this.enterZone(zk, z, WMAP);
    const av = this.artVersion(); if (av !== this.artVer) { this.artVer = av; this.dropBakes(); for (const [k, c] of this.chunks) { c.img?.destroy(); if (this.textures.exists(k)) this.textures.remove(k); } this.chunks.clear(); }

    // 카메라: 기존판 캔버스와 같은 원점·배율
    const cam = this.cameras.main, Z = V.ZM * this.dpr, cw = cam.width, ch = cam.height;
    cam.setZoom(Z); cam.setScroll(-V.ox - cw / 2 + cw / (2 * Z), -V.oy - ch / 2 + ch / (2 * Z));
    this.view = V; this.z = z; this.WMAP = WMAP; this.Pp = [this.PX(P.x, P.y), this.PY(P.x, P.y)];

    this.drawGround(z, WMAP, V);
    this.bakeQ = 0;
    this.syncEntities(z, WMAP, V, P, S);
    this.syncPlayer(P, S);
    this.syncMobs(z);
    this.sweep();
    if (window.innerWidth !== this.fitW || window.innerHeight !== this.fitH) this.fitCanvas();
    if (this.frame === 20 || this.frame % 240 === 0) this.checkPixel();
    if (!window.PHW.lost) window.PHW.alive = performance.now(); // 새 엔진이 끝까지 그렸다는 표시(멈추면 기존판 그리기로 돌아감)
  }

  artVersion() {
    const ART = this.get('ART'), TLZ = this.get('TLZ') || {};
    let n = 0; for (const k in TLZ) if (TLZ[k].ok) n++;
    return (ART && ART.ok ? 1 : 0) + ':' + n + ':' + (window.__townArtV || 0);
  }

  enterZone(zk, z, WMAP) {
    this.zoneKey = zk; this.theme = z.th && this.textures.exists('tileset_' + z.th) ? z.th : pickTheme(z);
    this.dropBakes(true);
    if (this.doorTx) { for (const e of this.doorTx.values()) { e.img.destroy(); if (this.textures.exists(e.key)) this.textures.remove(e.key); } this.doorTx.clear(); }
    for (const c of this.chunks.values()) { c.img?.destroy(); if (this.textures.exists(c.key)) this.textures.remove(c.key); }
    this.chunks.clear();
    for (const s of this.mobSpr.values()) { s.spr.destroy(); s.sh.destroy(); }
    this.mobSpr.clear();
    const bg = z.dun ? '#1c2024' : shade(z.g, -0.4);
    // 던전은 기존판처럼 어둡게: 바닥과 벽에 어두운 색을 곱한다
    this.floorTint = z.dun ? 0x9a9aa4 : 0xffffff; this.wallTint = z.dun ? 0xb4b0ac : 0xffffff;
    this.cameras.main.setBackgroundColor(bg);
  }

  // ---------- 바닥 ----------
  drawGround(z, WMAP, V) {
    const tk = 'tileset_' + this.theme; if (!this.textures.exists(tk)) return;
    const WS = this.get('WS');
    const i0 = Math.max(0, Math.floor(V.wx0 / CELL)), i1 = Math.min(Math.ceil(WS / CELL) - 1, Math.floor(V.wx1 / CELL));
    const j0 = Math.max(0, Math.floor(V.wy0 / CELL)), j1 = Math.min(Math.ceil(WS / CELL) - 1, Math.floor(V.wy1 / CELL));
    let ti = 0, wi = 0; const n = WMAP?.n, G = WMAP?.g;
    const pc = this.Pp;
    const h = CELL / SUB;
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
      const cx = (i + 0.5) * CELL, cy = (j + 0.5) * CELL, px = (cx - cy) * IA, py = (cx + cy) * IB;
      if (px < V.vx0 - TW || px > V.vx1 + TW || py < V.vy0 - TH - 140 || py > V.vy1 + TH) continue;
      let kind = 'g';
      if (WMAP) {
        const k = j * n + i, v = G[k];
        if (!v) {
          // 걸을 수 있는 칸과 맞닿은 벽 칸에만 돌벽: 작은 돌블록 2×2를 두 층으로 쌓는다
          if (!(G[k + 1] || G[k - 1] || G[k + n] || G[k - n] || G[k + n + 1] || G[k + n - 1] || G[k - n + 1] || G[k - n - 1])) continue;
          const X1 = (i + 1) * CELL, Y1 = (j + 1) * CELL, bx = (X1 - Y1) * IA, by = (X1 + Y1) * IB;
          let al = 1; if (by > pc[1] && by - pc[1] < 260 && Math.abs(bx - pc[0]) < 110) al = 0.42;
          for (let lay = 0; lay < 2; lay++) for (let b = 0; b < SUB; b++) for (let a = 0; a < SUB; a++) {
            const sx1 = i * CELL + (a + 1) * h, sy1 = j * CELL + (b + 1) * h, qx = (sx1 - sy1) * IA, qy = (sx1 + sy1) * IB - lay * WALL_LAYER;
            const si = i * SUB + a, sj = j * SUB + b;
            this.wall(wi++, tk, `dw_${(si + lay) & 3}_${sj & 3}`, qx, qy, al, by - 8 - (SUB - 1 - a + SUB - 1 - b) * 0.01 + lay * 0.05);
          }
          continue;
        }
        kind = 'd';
      }
      for (let b = 0; b < SUB; b++) for (let a = 0; a < SUB; a++) {
        const qx0 = i * CELL + (a + 0.5) * h, qy0 = j * CELL + (b + 0.5) * h, si = i * SUB + a, sj = j * SUB + b;
        this.tile(ti++, tk, `${kind}_${si & 3}_${sj & 3}`, (qx0 - qy0) * IA, (qx0 + qy0) * IB);
      }
    }
    for (let k = ti; k < this.tiles.length; k++) this.tiles[k].setVisible(false);
    for (let k = wi; k < this.walls.length; k++) this.walls[k].setVisible(false);
    // 길·광장·방 무늬는 구역 조각마다 한 번 구워 바닥 위에 깐다
    this.groundChunks(z, WMAP, V);
  }
  tile(i, tk, fr, x, y) {
    let im = this.tiles[i];
    if (!im) { im = this.add.image(0, 0, tk, fr).setScale(SX, SY).setDepth(-3e5); this.tiles[i] = im; }
    if (im.texture.key !== tk || im.frame.name !== fr) im.setTexture(tk, fr);
    im.setPosition(x, y).setVisible(true);
    if (im.tintTopLeft !== this.floorTint) im.setTint(this.floorTint);
  }
  wall(i, tk, fr, x, y, al, d) {
    let im = this.walls[i];
    if (!im) { im = this.add.image(0, 0, tk, fr).setOrigin(0.5, 1).setScale(SX, SY); this.walls[i] = im; }
    if (im.texture.key !== tk || im.frame.name !== fr) im.setTexture(tk, fr);
    im.setPosition(x, y).setAlpha(al).setDepth(d).setVisible(true);
    if (im.tintTopLeft !== this.wallTint) im.setTint(this.wallTint);
  }

  groundChunks(z, WMAP, V) {
    const WCHK = 800, WS = this.get('WS');
    const a = Math.max(0, Math.floor(V.wx0 / WCHK)), b = Math.min(Math.floor(WS / WCHK), Math.floor(V.wx1 / WCHK));
    const c = Math.max(0, Math.floor(V.wy0 / WCHK)), d = Math.min(Math.floor(WS / WCHK), Math.floor(V.wy1 / WCHK));
    for (let j = c; j <= d; j++) for (let i = a; i <= b; i++) {
      const key = `lgc_${this.zoneKey}_${i}_${j}`;
      let ch = this.chunks.get(key);
      if (!ch) { if (this.bakeQ >= BAKE_PER_FRAME) continue; this.bakeQ++; ch = this.bakeChunk(key, i * WCHK, j * WCHK, WCHK, z, WMAP); this.chunks.set(key, ch); }
      ch.seen = this.frame;
    }
  }
  bakeChunk(key, x0, y0, s, z, WMAP) {
    const pxMin = (x0 - (y0 + s)) * IA, pxMax = ((x0 + s) - y0) * IA, pyMin = (x0 + y0) * IB, pyMax = (x0 + s + y0 + s) * IB;
    const R = 1.25, w = Math.ceil((pxMax - pxMin) * R), h = Math.ceil((pyMax - pyMin) * R);
    const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const g = cv.getContext('2d');
    g.scale(R, R); g.translate(-pxMin, -pyMin); g.transform(IA, IB, -IA, IB, 0, 0);
    g.beginPath(); g.rect(x0, y0, s, s); g.clip();
    const G = this.get, old = this.lg.setCx(g); window.__LGBAKE = 1; let drew = false;
    try {
      if (!WMAP) {
        const CX = G('CX'), CY = G('CY'), paths = G('paths') || [], sh = G('sh'), circ = G('circ'), TX = G('groundTex')(z);
        g.lineCap = 'round'; g.lineJoin = 'round';
        g.strokeStyle = sh(z.path, -0.12); g.lineWidth = 56; for (const pt of paths) { g.beginPath(); pt.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke(); }
        g.strokeStyle = TX.pp || z.path; g.lineWidth = 48; for (const pt of paths) { g.beginPath(); pt.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke(); }
        circ(CX, CY, 176, sh(z.path, -0.12)); circ(CX, CY, 170, TX.pp || z.path);
        g.strokeStyle = sh(z.path, -0.08); g.lineWidth = 2;
        for (let k = 0; k < 12; k++) { const an = k * Math.PI / 6; g.beginPath(); g.moveTo(CX + Math.cos(an) * 110, CY + Math.sin(an) * 110); g.lineTo(CX + Math.cos(an) * 170, CY + Math.sin(an) * 170); g.stroke(); }
        g.beginPath(); g.arc(CX, CY, 110, 0, Math.PI * 2); g.stroke();
        const tg = G('townGround'); if (tg) tg(z);
        drew = true;
      } else {
        const drf = G('drawRoomFloors'); if (drf) { drf(x0, x0 + s, y0, y0 + s); drew = true; }
      }
    } catch (e) { console.warn('chunk bake', e); }
    finally { this.lg.setCx(old); window.__LGBAKE = 0; }
    if (!drew) return { key, seen: this.frame };
    if (this.textures.exists(key)) this.textures.remove(key);
    this.textures.addCanvas(key, cv);
    const img = this.add.image(pxMin, pyMin, key).setOrigin(0, 0).setScale(1 / R).setDepth(-2.9e5);
    return { key, img, seen: this.frame };
  }

  // ---------- 소품·마을 사람·채집물·아이템 ----------
  syncEntities(z, WMAP, V, P, S) {
    const G = this.get, VD = G('VD') || [], nodes = G('nodes') || [], npcs = G('npcs') || [], loot = G('loot') || [];
    const inV = (x, y, m = 0) => x > V.vx0 - m && x < V.vx1 + m && y > V.vy0 - m && y < V.vy1 + m + 200;
    const drawDecor = G('drawDecor'), drawNode = G('drawNode'), drawNPC = G('drawNPC'), drawLoot = G('drawLoot');
    for (const d of VD) {
      if (!inV(d.px, d.py, 260)) continue;
      const flat = this.FLAT.has(d.t);
      const big = d.t === 'house' || d.t === 'shop' || d.t === 'fount' || (d.t && d.t[0] === 't' && d.t.length > 3) || d.t === 'portal' || d.t === 'door' || d.t === 'bossp';
      let sig = '';
      if (d.t === 'door') { const at = d.D.ot != null ? performance.now() / 1000 - d.D.ot : 9; sig = (d.D.open ? 'o' : 'c') + (at < 1.9 ? 'a' : '') + (window.LG.get('WMAP')?.key ? 'k' : ''); d.__live = at < 1.9 ? 1 : 0; }
      else if (d.t === 'chest') { const at = d.c.ot != null ? performance.now() / 1000 - d.c.ot : 9; sig = (d.c.open ? 'o' : 'c') + (at < 1.7 ? 'a' : ''); d.__live = at < 1.7 ? 1 : (!d.c.open ? 3 : 0); }
      else if (d.t === 'bossp') sig = window.LG.get('bpReady')(d.k) ? 'l' : '';
      const live = d.t === 'portal' || (d.t === 'bossp' && sig) ? 4 : (d.t === 'chest' || d.t === 'door') ? d.__live : 0;
      if (d.t === 'door') { this.doorEnt(d, sig, () => drawDecor(d, z)); continue; }
      this.ent(d, sig, () => drawDecor(d, z), d.px, d.py, big ? 640 : 320, flat ? -1e5 + d.py : d.py, live, d.t === 'twall' || d.t === 'ttower' || d.t === 'tgate' || d.t === 'house' || d.t === 'shop');
    }
    for (const n of nodes) {
      if (!inV(n.px, n.py, 160) || !(n.left > 0)) continue; // 다 캔 자리는 숨김
      this.ent(n, 'on', () => drawNode(n, z), n.px, n.py, 280, n.py, 0, false);
    }
    // 12/30 요청: 떨어진 아이템은 튀어 올랐다 떨어지고, 희귀(고급 이상)는 빛기둥이 선다
    if (!this.pillars) this.pillars = [];
    let pi = 0;
    if (!this.textures.exists('lg_pillar')) { const c = document.createElement('canvas'); c.width = 32; c.height = 256; const g2 = c.getContext('2d'), lg = g2.createLinearGradient(0, 0, 0, 256); lg.addColorStop(0, 'rgba(255,255,255,0)'); lg.addColorStop(0.7, 'rgba(255,255,255,.55)'); lg.addColorStop(1, 'rgba(255,255,255,.95)'); const hg2 = g2.createLinearGradient(0, 0, 32, 0); g2.fillStyle = lg; g2.fillRect(0, 0, 32, 256); g2.globalCompositeOperation = 'destination-in'; hg2.addColorStop(0, 'rgba(0,0,0,0)'); hg2.addColorStop(0.5, 'rgba(0,0,0,1)'); hg2.addColorStop(1, 'rgba(0,0,0,0)'); g2.fillStyle = hg2; g2.fillRect(0, 0, 32, 256); this.textures.addCanvas('lg_pillar', c); }
    const GRc = G('GR'), tnow = G('now');
    for (const L of loot) {
      const px = this.PX(L.x, L.y), py = this.PY(L.x, L.y); if (!inV(px, py, 80)) continue;
      this.ent(L, '', () => drawLoot(L), px, py, 160, py, 6, false);
      const e = this.ents.get(L), t = L.t || 0;
      if (e && e.img && t < 0.55) { const k = t / 0.55; e.img.y += -Math.sin(k * Math.PI) * 34 * (1 - k * 0.4); }
      const it = L.it;
      if (it && (it.g >= 3 || it.u) && GRc) {
        let p = this.pillars[pi]; if (!p) { p = this.add.image(0, 0, 'lg_pillar').setOrigin(0.5, 1).setBlendMode(Phaser.BlendModes.ADD); this.pillars.push(p); } pi++;
        const col = Phaser.Display.Color.HexStringToColor(it.u ? '#ff7ad9' : (GRc[it.g] && GRc[it.g].c) || '#ffd34a').color, grow = Math.min(1, t / 0.5);
        p.setPosition(px, py + 2).setTint(col).setScale((it.g >= 4 || it.u ? 1.25 : 0.95) * (1 + 0.08 * Math.sin(tnow * 5)), (it.g >= 4 || it.u ? 1.5 : 1.05) * grow).setAlpha(0.75 + 0.2 * Math.sin(tnow * 3)).setDepth(py - 0.5).setVisible(true);
      }
    }
    for (let i = pi; i < this.pillars.length; i++) this.pillars[i].setVisible(false);
    for (const n of npcs) {
      if (!inV(n.px, n.py, 120)) continue;
      const key = 'npc_' + n.k;
      if (this.anims.exists(key + '_idle_se')) { this.npcSprite(n, key); continue; }
      this.ent(n, (G('npcMark') ? String(G('npcMark')(n)) : ''), () => drawNPC(n), n.px, n.py, 240, n.py, 8, false);
    }
    const PET = G('PET');
    if (S.pet && PET && PET.x) { if (!this.syncPet(S, PET)) { const px = this.PX(PET.x, PET.y), py = this.PY(PET.x, PET.y); this.ent(PET, S.pet, () => G('drawPet')(), px, py, 200, py, 2, false, true); } } else if (this.petS) { this.petS.spr.setVisible(false); this.petS.sh.setVisible(false); this.petS.nm.setVisible(false); }
  }

  // 1/1 요청 148: 펫을 몬스터처럼 5방향으로 걷고 쉬는 움직이는 그림으로 그린다(같은 종류 몬스터 그림에 펫 색을 입힘)
  syncPet(S, PET) {
    const pd = (this.get('PETS') || []).find(p => p.k === S.pet); if (!pd) return false;
    // 1/2 요청 148: 펫 전용 고급 그림(mob_pet_*)이 있으면 그걸 쓰고, 색 필터는 입히지 않는다
    const pk = 'mob_pet_' + pd.k, own = this.mobKeys.has(pk) || (this.lazyMob && this.lazyMob.has(pk));
    const key = own ? pk : 'mob_' + pd.art;
    if (!this.mobKeys.has(key)) { this.needMob(key); return false; }
    let s = this.petS;
    if (!s || s.k !== pd.k || s.key !== key) {
      if (s) { s.spr.destroy(); s.sh.destroy(); s.nm.destroy(); }
      s = this.petS = { k: pd.k, key, spr: this.add.sprite(0, 0, key + '_idle', 's_0').setOrigin(0.5, 0.82), sh: this.add.image(0, 0, 'lg_shadow'), nm: this.add.text(0, 0, pd.n, { fontFamily: '"Do Hyeon", sans-serif', fontSize: '12px', color: '#bfe3ff', stroke: '#1a1020', strokeThickness: 3 }).setOrigin(0.5, 0).setResolution(2) };
      if (!own && s.spr.preFX && (pd.hue || (pd.sat && pd.sat !== 1))) { const cm = s.spr.preFX.addColorMatrix(); if (pd.hue) cm.hue(pd.hue); if (pd.sat && pd.sat !== 1) cm.saturate(pd.sat - 1, true); cm.brightness(1.25, true); }
      if (s.spr.preFX) s.spr.preFX.addGlow(0xbfe3ff, 2, 0, false, 0.08, 6);
    }
    const x = this.PX(PET.x, PET.y), y = this.PY(PET.x, PET.y), fa = PET.fa == null ? Math.PI / 2 : PET.fa;
    const ang = Math.atan2((Math.cos(fa) + Math.sin(fa)) * IB, (Math.cos(fa) - Math.sin(fa)) * IA), [sd, flip] = sheetDir(dirOf(ang));
    const act = PET.mv ? 'walk' : 'idle', ak = `${key}_${act}_${sd}`;
    if (this.anims.exists(ak) && s.spr.anims.currentAnim?.key !== ak) s.spr.play(ak);
    if (s.spr.anims.currentAnim) s.spr.anims.timeScale = PET.run ? 1.7 : PET.mv ? 1.15 : 0.8;
    const fly = FLY.has(pd.art), r = 9.5, h = r * (fly ? 2.4 : 2.6) * 1.25, sc = h / (192 * 0.62) * (own ? 0.82 : 1), t = PET.t || 0;
    const hop = fly ? r * 0.9 + Math.sin(t * 3) * r * 0.25 : 0, br = PET.mv ? 1 : 1 + Math.sin(t * 2.2) * 0.025;
    s.spr.setVisible(true).setPosition(x, y - hop).setScale(sc, sc * br).setFlipX(flip).setDepth(y);
    s.sh.setVisible(true).setPosition(x, y + 1).setScale(r / 32 * 1.1, r / 32 * 0.85).setDepth(y - 1).setAlpha(fly ? 0.5 : 0.9);
    // 펫 이름표가 주인 이름표와 겹치면 흐리게 감춘다
    const PL = this.get('P'); let na = 1;
    if (PL && PL.x != null) { const dx = Math.abs(this.PX(PL.x, PL.y) - x), dy = Math.abs(this.PY(PL.x, PL.y) - y); if (dx < 70 && dy < 34) na = 0; else if (dx < 100 && dy < 50) na = 0.45; }
    for (const n of (this.get('npcs') || [])) { if (n.px == null) continue; const ly = n._ly != null ? n._ly : n.py + 15; if (Math.abs(n.px - x) < 75 && Math.abs(ly - (y + 10)) < 16) { na = 0; break; } }
    s.nm.setVisible(na > 0).setAlpha(na).setPosition(x, y + 4).setDepth(y + 0.5);
    return true;
  }

  // 한 물체의 그림을 굽거나(처음 한 번) 다시 굽고(live: 몇 프레임마다), 위치·깊이를 맞춘다
  ent(o, sig, draw, ax, ay, size, depth, live, fade, moving) {
    let e = this.ents.get(o);
    const need = !e || e.sig !== sig || (live && this.frame - e.at >= live) || e.stale;
    if (e && e.img && e.sig && sig && e.sig[0] !== sig[0]) { e.img.destroy(); e.img = null; } // 닫힘↔열림이 바뀌면 그림을 새로 만든다
    if (need) {
      if (!e || !e.img || this.bakeQ < BAKE_PER_FRAME || live) {
        if (!live) this.bakeQ++;
        const r = this.bake(draw, ax, ay, size, e?.tex);
        if (!e) { e = { tex: null, img: null }; this.ents.set(o, e); }
        e.sig = sig; e.at = this.frame; e.stale = false; e.ax0 = ax; e.ay0 = ay;
        if (r) {
          if (!e.img) e.img = this.add.image(0, 0, r.key).setOrigin(0, 0);
          else e.img.setTexture(r.key);
          if (e.tex && e.tex !== r.key && this.textures.exists(e.tex)) this.textures.remove(e.tex);
          e.tex = r.key; e.offX = r.offX; e.offY = r.offY; e.img.setScale(1 / BAKE_RES);
        } else if (e.img) e.img.setVisible(false);
      }
    }
    if (!e || !e.img || !e.tex) return;
    e.seen = this.frame;
    // 움직이는 것(펫)은 구운 시점 위치 기준으로 옮긴다
    const dx = moving ? 0 : 0;
    e.img.setPosition(ax + e.offX + dx, ay + e.offY).setDepth(depth).setVisible(true);
    if (fade) { const pc = this.Pp; const near = Math.abs(pc[0] - ax) < 90 && pc[1] < ay && ay - pc[1] < 150; e.img.setAlpha(near ? 0.45 : 1); }
  }

  // 문: 열리는 연출이 매 프레임 바뀌므로 문마다 캔버스 그림 하나를 두고 다시 그린다
  doorEnt(d, sig, draw) {
    if (!this.doorTx) this.doorTx = new Map();
    let e = this.doorTx.get(d);
    const R = BAKE_RES, size = 600, ay0 = 0.8;
    if (!e) {
      const key = 'lgdoor_' + (this._dn = (this._dn || 0) + 1);
      const cvs = document.createElement('canvas'); cvs.width = cvs.height = size * R; cvs.getContext('2d', { willReadFrequently: true });
      const tex = this.textures.addCanvas(key, cvs);
      e = { key, tex, img: this.add.image(0, 0, key).setOrigin(0, 0).setScale(1 / R), sig: null, at: 0 };
      this.doorTx.set(d, e);
    }
    const live = d.__live;
    if (e.sig !== sig || (live && this.frame - e.at >= 1)) {
      const g = e.tex.context; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, size * R, size * R);
      g.setTransform(R, 0, 0, R, (size / 2 - d.px) * R, (size * ay0 - d.py) * R);
      const old = this.lg.setCx(g); window.__LGBAKE = 1;
      try { draw(); } catch (err) { /* 문 하나 실패해도 계속 */ } finally { this.lg.setCx(old); window.__LGBAKE = 0; }
      e.tex.refresh(); e.sig = sig; e.at = this.frame;
    }
    e.seen = this.frame;
    const pc = this.Pp, near = d.D.open && Math.abs(pc[0] - d.px) < 140 && pc[1] < d.py + 40 && d.py - pc[1] < 200;
    e.img.setPosition(d.px - size / 2, d.py - size * ay0).setDepth(d.py + 95).setAlpha(near ? 0.5 : 1).setVisible(true);
  }

  bake(draw, ax, ay, size, reuseKey) {
    const R = BAKE_RES, w = size * R, h = size * R, ay0 = 0.78;
    let cv = this._bc; if (!cv || cv.width !== w || cv.height !== h) { cv = document.createElement('canvas'); cv.width = w; cv.height = h; this._bc = cv; }
    const g = cv.getContext('2d');
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, w, h);
    g.setTransform(R, 0, 0, R, (size / 2 - ax) * R, (size * ay0 - ay) * R);
    const old = this.lg.setCx(g); window.__LGBAKE = 1;
    const OLs = this.get('OL');
    try { draw(); } catch (e) { /* 그림 하나 실패해도 게임은 계속 */ }
    finally { this.lg.setCx(old); window.__LGBAKE = 0; }
    // 그린 부분만 잘라 낸다: 1/8로 줄인 사본에서 경계를 찾아 큰 캔버스 읽기를 피한다
    const q = 8, sw = Math.ceil(w / q), shh = Math.ceil(h / q);
    let sm = this._sm; if (!sm || sm.width !== sw || sm.height !== shh) { sm = document.createElement('canvas'); sm.width = sw; sm.height = shh; this._sm = sm; }
    const sg = sm.getContext('2d', { willReadFrequently: true }); sg.clearRect(0, 0, sw, shh); sg.drawImage(cv, 0, 0, sw, shh);
    const d = sg.getImageData(0, 0, sw, shh).data; let x0 = sw, y0 = shh, x1 = -1, y1 = -1;
    for (let y = 0; y < shh; y++) for (let x = 0; x < sw; x++) if (d[(y * sw + x) * 4 + 3] > 0) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    if (x1 < 0) return null;
    x0 = Math.max(0, (x0 - 1) * q); y0 = Math.max(0, (y0 - 1) * q); x1 = Math.min(w - 1, (x1 + 2) * q); y1 = Math.min(h - 1, (y1 + 2) * q);
    const cw = x1 - x0 + 1, chh = y1 - y0 + 1;
    const out = document.createElement('canvas'); out.width = cw; out.height = chh; out.getContext('2d').drawImage(cv, x0, y0, cw, chh, 0, 0, cw, chh);
    const key = 'lgb_' + (this._bn = (this._bn || 0) + 1);
    this.textures.addCanvas(key, out);
    return { key, offX: x0 / R - size / 2, offY: y0 / R - size * ay0 };
  }

  dropBakes(all) {
    for (const [o, e] of this.ents) {
      if (all) { e.img?.destroy(); if (e.tex && this.textures.exists(e.tex)) this.textures.remove(e.tex); this.ents.delete(o); }
      else e.stale = true;
    }
    for (const s of this.npcSpr.values()) { s.spr.destroy(); s.sh.destroy(); }
    if (all) this.npcSpr.clear();
  }

  sweep() {
    if (this.frame % 30) { for (const e of this.ents.values()) if (e.img && e.seen !== this.frame) e.img.setVisible(false); }
    else for (const [o, e] of this.ents) {
      if (e.seen === this.frame) continue;
      if (e.img) e.img.setVisible(false);
      if (this.frame - (e.seen || 0) > 900) { e.img?.destroy(); if (e.tex && this.textures.exists(e.tex)) this.textures.remove(e.tex); this.ents.delete(o); }
    }
    if (this.doorTx) for (const e of this.doorTx.values()) if (e.seen !== this.frame) e.img.setVisible(false);
    for (const [k, c] of this.chunks) { if (c.img) c.img.setVisible(c.seen === this.frame); if (this.frame - c.seen > 300) { c.img?.destroy(); if (this.textures.exists(k)) this.textures.remove(k); this.chunks.delete(k); } }
    for (const [m, s] of this.mobSpr) if (s.seen !== this.frame) { s.spr.destroy(); s.sh.destroy(); this.mobSpr.delete(m); }
    for (const [n, s] of this.npcSpr) if (s.seen !== this.frame) { s.spr.setVisible(false); s.sh.setVisible(false); }
  }

  // ---------- 마을 사람(새 그림이 있는 3명) ----------
  npcSprite(n, key) {
    let s = this.npcSpr.get(n);
    if (!s) { s = { spr: this.add.sprite(0, 0, key + '_idle', 'se_0').setOrigin(0.5, 0.86), sh: this.add.image(0, 0, 'lg_shadow') }; s.spr.play(key + '_idle_se'); this.npcSpr.set(n, s); }
    s.seen = this.frame;
    const sc = 64 / 256 / 0.62;
    s.spr.setScale(sc).setFlipX(n.face < 0).setPosition(n.px, n.py).setDepth(n.py).setVisible(true);
    s.sh.setPosition(n.px, n.py + 1).setScale(0.5, 0.45).setDepth(n.py - 1).setVisible(true);
  }

  // ---------- 주인공 ----------
  // 1/1 요청: 고급 세트(Lv 200~900) 갑옷은 새로 그린 그림. 처음 입을 때 그 세트 시트만 불러 온다
  needLook(look) {
    this.lookBusy = this.lookBusy || new Set(); if (this.lookBusy.has(look)) return;
    const list = (this.cache.json.get('manifest')?.sheets || []).filter(s => s.lazy && s.key.endsWith('_' + look) && (look.startsWith('ss_') || !s.key.startsWith('hero_ss_'))); if (!list.length) return;
    this.lookBusy.add(look);
    const done = () => { const keys = [...new Set(list.map(s => s.key))]; aliasMissing(this, keys.map(key => ({ key }))); keys.forEach(k => registerAnims(this, k)); (this.lookReady = this.lookReady || new Set()).add(look); };
    // 1/2: 파일 수 한도 때문에 세트 시트 여러 장을 큰 그림 몇 장에 묶었다. 받아서 시트별로 잘라 쓴다
    if (list.some(s => s.pack)) {
      const packs = [...new Set(list.map(s => s.pack))];
      Promise.all(packs.map(f => fetch('assets/' + f).then(r => { if (!r.ok) throw new Error(f); return r.blob(); }).then(b => createImageBitmap(b)).then(bm => [f, bm]))).then(async got => {
        const M = new Map(got);
        for (const s of list) { const tk = `${s.key}_${s.action}`; if (this.textures.exists(tk)) continue;
          const bm = await createImageBitmap(M.get(s.pack), s.px, s.py, s.w, s.h); this.textures.addImage(tk, bm); sliceSheet(this, tk, s.cell, s.frames, s.dirs); }
        got.forEach(([, bm]) => bm.close && bm.close()); done();
      }).catch(e => { console.warn('set look load failed', e); this.lookBusy.delete(look); });
      return;
    }
    for (const s of list) if (!this.textures.exists(`${s.key}_${s.action}`)) this.load.image(`${s.key}_${s.action}`, 'assets/' + s.file);
    this.load.once('complete', () => {
      for (const s of list) if (this.textures.exists(`${s.key}_${s.action}`) && !this.textures.get(`${s.key}_${s.action}`).has('s_0')) sliceSheet(this, `${s.key}_${s.action}`, s.cell, s.frames, s.dirs);
      const keys = [...new Set(list.map(s => s.key))]; aliasMissing(this, keys.map(key => ({ key }))); keys.forEach(k => registerAnims(this, k));
      (this.lookReady = this.lookReady || new Set()).add(look); // 파일이 하나씩 도착하므로 전부 온 뒤에만 입힌다
    });
    if (!this.load.isLoading()) this.load.start();
  }
  // 입은 몸통 장비가 고급 세트면 새로 그린 세트 갑옷 모습, 아직 안 불러왔으면 불러 오는 동안 원래 모습
  lgBodyLook(b, fam) {
    if (!b || !b.lg) return b && b.look;
    const l = 'lg' + b.lg; if (this.lookReady && this.lookReady.has(l) && this.textures.exists(`${fam}_${l}_idle`)) return l;
    this.needLook(l); return b.look;
  }
  needMob(key) {
    const list = this.lazyMob && this.lazyMob.get(key); if (!list || this.lazyBusy.has(key)) return;
    this.lazyBusy.add(key);
    for (const [a, i] of list) this.load.image(`${a.key}__atlas${i}`, 'assets/' + a.file);
    this.load.once('complete', () => {
      for (const [a, i] of list) sliceAtlas(this, a, i);
      aliasMissing(this, [{ key }]); registerAnims(this, key);
      if (this.textures.exists(key + '_idle')) { this.mobKeys.add(key); this.lazyMob.delete(key); }
      // 이미 그려 둔 임시 모습은 지운다
      for (const m of (this.get('mobs') || [])) { const b = (m.d && (m.d.art || m.t)) || m.t, e = this.ents.get(m); if ('mob_' + b === key && e) { e.img?.destroy(); if (e.tex && this.textures.exists(e.tex)) this.textures.remove(e.tex); this.ents.delete(m); } }
      this.lazyBusy.delete(key);
    });
    if (!this.load.isLoading()) this.load.start();
  }
  syncPlayer(P, S) {
    const x = this.Pp[0], y = this.Pp[1], sang = this.get('sang');
    const ang = sang(P.face); const d = dirOf(ang); const [sd, flip] = sheetDir(d);
    const atk = P.swing > 0 || P.combo || P.rapid || P.charge || P.spin > 0;
    let act = 'idle';
    const gk = P.gather && P.gather.n ? ({ tree: 'chop', ore: 'mine' })[P.gather.n.k] || 'pick' : null;
    if (P.dead > 0) act = 'hurt'; else if (atk) act = 'attack'; else if (P.hurt > 0.15) act = 'hurt'; else if (gk && this.anims.exists(`hero_a_${gk}_s`)) act = gk; else if (P.moving) act = 'walk';
    const wt = this.get('wtype') ? this.get('wtype')() : 'sword';
    const Bg = this.get('B'), Sg = this.get('S'), wg = Sg && Sg.eq && Sg.eq.weapon, g2 = !!(wg && Bg && Bg[wg.b] && Bg[wg.b].g2);
    // 1/1 요청 163: 양손검은 두 손으로 쥔 그림(hero_gs)
    let hk = g2 && this.anims.exists(`hero_gs_idle_s`) ? 'hero_gs' : wt === 'spear' && this.anims.exists(`hero_sp_idle_s`) ? 'hero_sp' : wt === 'bow' && this.anims.exists(`hero_bow_idle_s`) ? 'hero_bow' : wt === 'staff' && this.anims.exists(`hero_staff_idle_s`) ? 'hero_staff' : 'hero_a';
    if (act === gk) hk = 'hero_a'; // 채집할 때는 무기 대신 도끼·곡괭이를 든 그림
    // 칼 평타는 베기 → 되베기 → 찌르기 순서로 이어진다(잠깐 쉬면 처음부터)
    const swingStart = P.swing > 0 && (this.prev.swing <= 0 || P.swing > this.prev.swing + 0.01);
    // 12/30 요청: 평타는 가로베기 → 되베기 → 내려찍기 → 올려베기 → 찌르기 다섯 동작을 돌고, 치명타·스킬은 따로 움직인다
    if (swingStart && !(P.spin > 0)) { const t = this.get('now'); this.swN = t - (this.swT || -9) < 1.3 ? ((this.swN || 0) + 1) % 5 : 0; this.swT = t; this.swCrit = 0; }
    if (P.critT > 0.3) this.swCrit = 1;
    if (act === 'attack' && hk === 'hero_a' && !(P.spin > 0)) { const v = ['attack', 'atk2', 'atk3', 'attack', 'atk3'][(P.combo ? (P.combo.n || 0) : (this.swN || 0)) % 5]; if (this.anims.exists(`hero_a_${v}_s`)) act = v; }
    // 입은 갑옷에 맞는 그림(시트가 있는 동작만, 없으면 기본 그림)
    { const bk = this.bodyKey(hk, act); if (bk.startsWith('hero_ss') && (act === 'atk2' || act === 'atk3')) act = 'attack'; if (bk !== hk && this.anims.exists(`${bk}_${act}_${sd}`)) hk = bk; }
    const k = `${hk}_${act}_${sd}`;
    this.heroKey = hk;
    const spr = this.player;
    const started = P.swing > 0 && (this.prev.swing <= 0 || P.swing > this.prev.swing + 0.01);
    if (this.anims.exists(k)) {
      if (spr.anims.currentAnim?.key !== k || ((act === 'attack' || act === 'atk2' || act === 'atk3') && started)) spr.play(k);
      if (act === 'attack' || act === 'atk2' || act === 'atk3') spr.anims.timeScale = 1.25;
      else if (act === 'walk') spr.anims.timeScale = Math.max(0.6, Math.min(1.6, (P.spd || 165) / 165));
      else spr.anims.timeScale = 1;
    }
    this.prev.swing = P.swing;
    const sc = 66 / 256 / 0.62;
    let al = 1; if (P.dead > 0) al = 0.45; else if (P.inv > 0 && P.dash <= 0 && Math.floor(this.get('now') * 18) % 2) al = 0.6;
    let ox = 0, oy = 0, pang = 0, scm = 1; const dirv = flip ? -1 : 1;
    if (atk && P.dead <= 0) {
      const pr = Math.max(0, Math.min(1, 1 - P.swing / 0.25)), e = Math.sin(pr * Math.PI), n = (this.swN || 0) % 5;
      if (P.rush) { ox = dirv * 12; pang = dirv * 8; }
      else if (wt === 'bow') { ox = -dirv * 5 * e; pang = (n % 2 ? -4 : 3) * e * dirv; }
      else if (wt === 'staff') { oy = -(n % 2 ? 8 : 3) * e; pang = (n % 3 - 1) * 5 * e * dirv; }
      else if (wt === 'fist') { ox = dirv * (n % 2 ? 10 : 6) * e; oy = n === 2 ? -6 * e : 0; }
      else if (n === 2) { oy = -4 * e; scm = 1 + 0.05 * e; pang = dirv * 6 * e; }
      else if (n === 3) { oy = -12 * e; pang = -dirv * 10 * e; }
      else if (n === 4) { ox = dirv * 16 * e; pang = dirv * 5 * e; }
      else if (n === 1) { pang = -dirv * 4 * e; }
      if (this.swCrit) { scm *= 1 + 0.14 * e; oy -= 6 * e; pang += dirv * 8 * e; }
    }
    // 12/31 요청: 때릴 때 몸 전체가 기울어 어색해 보여서 기울기는 아주 조금만, 앞으로 내딛는 움직임은 살린다
    spr.setScale(sc * scm).setFlipX(flip).setPosition(x + ox * 0.7, y + oy * 0.6).setDepth(y).setAlpha(al).setAngle(P.dead > 0 ? 75 : pang * 0.25);
    if (P.hurt > 0) spr.setTintFill(0xff5060).setAlpha(al * (0.55 + 0.45 * Math.cos(P.hurt * 40))); else if (this.swCrit && atk) spr.setTint(0xffe9a0); else spr.clearTint();
    if (P.hurt > 0 && P.hurt < 0.12) spr.clearTint();
    this.pShadow.setPosition(x, y + 1).setScale(0.5, 0.46).setDepth(y - 1);
    this.syncHelm(S, spr, sc, flip, al);
    try { this.syncShield(S, spr, sc, flip); } catch (e) { this.shield.setVisible(false); }
    // 각성한 무기: 몸 주위에 빛의 기운(무기 등급 색)이 맴돈다
    const wi = S.eq && S.eq.weapon;
    if (wi && wi.aw) {
      if (!this.aura) { if (!this.textures.exists('lg_glow')) { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'), rg = g.createRadialGradient(64, 64, 4, 64, 64, 64); rg.addColorStop(0, 'rgba(255,255,255,1)'); rg.addColorStop(0.45, 'rgba(255,255,255,.45)'); rg.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = rg; g.fillRect(0, 0, 128, 128); this.textures.addCanvas('lg_glow', c); } this.aura = this.add.image(0, 0, 'lg_glow').setBlendMode(Phaser.BlendModes.ADD); this.auraP = []; for (let i = 0; i < 6; i++) this.auraP.push(this.add.circle(0, 0, 3, 0xffffff).setBlendMode(Phaser.BlendModes.ADD)); }
      const ast = this.get('awSt') ? this.get('awSt')(wi) : 1, GR = this.get('GR'), col = Phaser.Display.Color.HexStringToColor((GR && GR[wi.g] && GR[wi.g].c) || '#ff9ef0').color, t = this.get('now');
      this.aura.setPosition(x, y - 24).setScale((0.95 + 0.15 * ast) * (1 + 0.07 * Math.sin(t * 4)), (1.15 + 0.2 * ast) * (1 + 0.07 * Math.sin(t * 4))).setTint(col).setAlpha((0.55 + 0.12 * ast) * al).setDepth(y - 0.5).setVisible(true);
      this.auraP.forEach((c, i) => { if (i >= 2 * ast) { c.setVisible(false); return; } const a = t * 1.6 + i * Math.PI / 3, r = 30 + 4 * Math.sin(t * 3 + i); c.setPosition(x + Math.cos(a) * r, y - 26 + Math.sin(a) * r * 0.45 - ((t * 22 + i * 9) % 30)).setFillStyle(col, 0.9).setAlpha(al * (0.5 + 0.5 * Math.sin(t * 5 + i))).setDepth(y + (Math.sin(a) > 0 ? 1 : -1)).setVisible(true); });
    } else if (this.aura) { this.aura.setVisible(false); this.auraP.forEach(c => c.setVisible(false)); }
  }

  vis(it) { const f = this.get('visIt'); return f && it ? f(it) : it; }
  // 12/31 요청: 접속하면 기본 옷이 먼저 보였다가 늦게 장비 모습이 입혀지던 것 → 시작 화면에서 미리 입혀 둔다
  bodyReady() {
    const S = this.get('S'), B = this.get('B'); if (!S || !B) return true;
    const w = S.eq && S.eq.weapon, wb = w && B[w.b], hk = wb && wb.g2 && this.textures.exists('hero_gs_idle') ? 'hero_gs' : wb && wb.wt === 'spear' && this.textures.exists('hero_sp_idle') ? 'hero_sp' : wb && wb.wt === 'bow' ? 'hero_bow' : wb && wb.wt === 'staff' ? 'hero_staff' : 'hero_a';
    try { this.bodyKey(hk); } catch (e) { return true; }
    const st = this.tintSt || {};
    if (Object.values(st).some(v => v === 1)) return false;
    if (this.swordArt && !this.swordArt.complete) return false;
    if (this.staffArt && !this.staffArt.complete) return false;
    return true;
  }
  // 몸통 장비의 생김새(look)로 갑옷을 입은 시트를 고른다
  bodyKey(hk, act) {
    // 12/31 요청: 캐릭터 만들 때 고른 머리색도 새 엔진 그림에 입힌다
    const hcf = this.get('hairColNow'), hc = hcf ? hcf() : null;
    const S = this.get('S'), B = this.get('B'), lk = (x) => this.lgLook(x), it = this.vis(S && S.eq && S.eq.body), b = it && B && B[it.b];
    const wr = S && S.eq && S.eq.wrist, wrb = wr && B && B[wr.b], RB = wrb ? Math.max(1, Math.min(5, wrb.t || 1)) : 0;
    // 1/2 요청 "창 들고 방패": 창과 방패를 함께 들면 방패를 왼팔에 끼운 그림(hero_ss)에 찬 창을 쥐어 준다
    if (hk === 'hero_sp' && !(act === 'chop' || act === 'mine' || act === 'pick')) { const so = S && S.eq && S.eq.off, sob = so && B && B[so.b]; if (sob) { const r = this.bodyKey('hero_a', act); if (r && r.startsWith('hero_ss')) return r; } }
    if (hk !== 'hero_a') {
      // 12/31 요청: 활·지팡이를 들어도 입은 갑옷 모습 그대로(갑옷별 활·지팡이 그림)
      let bl = this.lgBodyLook(b, hk);
      const wi2 = S && S.eq && S.eq.weapon, wb2 = wi2 && B && B[wi2.b];
      // 1/2: 같은 고급 세트의 창·활·지팡이를 들면 그 무기까지 새로 그린 그림(예: hero_bow_lgaw)
      const SW = b && b.lg && wb2 && wb2.lg === b.lg && ((hk === 'hero_bow' && wb2.wt === 'bow') || (hk === 'hero_staff' && wb2.wt === 'staff') || (hk === 'hero_sp' && wb2.wt === 'spear')) ? 'lg' + b.lg + 'w' : null;
      if (SW) { if (this.lookReady && this.lookReady.has(SW) && this.textures.exists(`${hk}_${SW}_idle`)) bl = SW; else this.needLook(SW); }
      const lb0 = bl && this.textures.exists(`${hk}_${bl}_idle`) ? bl : null, lb = lb0 ? `${hk}_${lb0}` : hk, L0 = lb0 && lk && !lb0.startsWith('lg') ? lk(it) : null, SWon = lb0 === SW && !!SW;
      const WX = !SWon && wb2 && (wb2.wt === 'bow' || wb2.wt === 'staff') ? Object.assign({ t: wb2.wt, k: Math.min(5, Math.max(1, wb2.t || 1)) }, wb2.lg ? { lg: wb2.lg } : null) : null;
      // 1/1 요청 163: 양손검 그림도 칼날을 등급별 양손검 그림으로 바꾼다
      const WG = hk === 'hero_gs' && wb2 && wb2.g2 ? Object.assign({}, SWORD_TINT[Math.min(5, Math.max(1, wb2.t || 1))], { gs: 1 }, wb2.lg && LGH[wi2.b] ? { lg: wi2.b } : null) : null;
      // 1/1: 창 전용 그림(hero_sp) — 창끝 쇠를 등급 색으로 칠하고(칼 그림은 안 씌움), 방패는 칼 안 든 손에
      const WSp = !SWon && hk === 'hero_sp' && wb2 && wb2.wt === 'spear' ? Object.assign({}, SWORD_TINT[Math.min(5, Math.max(1, wb2.t || 1))], { ns: 1 }, wb2.lg ? { c: LGW[wb2.lg], a: 0.72, k: 'L' + wb2.lg } : null) : null, RSp = hk === 'hero_sp' && S.eq && S.eq.off && B[S.eq.off.b] ? 1 : 0;
      if (WSp && this.textures.exists(`${lb}_idle`)) return this.tintBody(lb0, L0, null, null, null, null, hc, lb, WSp, null, RB, RSp) || lb;
      if (WG && this.textures.exists(`${lb}_idle`)) return this.tintBody(lb0, L0, null, null, null, null, hc, lb, WG, null, RB) || lb;
      if (SWon && RSp && this.textures.exists(`${lb}_idle`)) return this.tintBody(lb0, null, null, null, null, null, hc, lb, null, null, RB, RSp) || lb;
      if (!this.textures.exists(`${lb}_idle`) || (!hc && !L0 && !WX && !RB)) return lb;
      return this.tintBody(lb0, L0, null, null, null, null, hc, lb, null, WX, RB) || lb;
    }
    let look = this.lgBodyLook(b, 'hero_a'); if (look && !this.textures.exists(`hero_a_${look}_idle`)) look = null;
    const LG = !!(look && look.startsWith('lg')), L = look && lk && !LG ? lk(it) : null;
    // 장갑·신발도 등급 색(접두어가 있으면 그 색)으로 그림에 보이게 한다
    const gear = (slot, tc) => { const g = S && S.eq && S.eq[slot], gb = g && B && B[g.b]; if (!gb) return null; const gl = lk ? lk(g) : null; return gl ? gl.c : tc[Math.min(tc.length - 1, gb.t || 1)]; };
    const gc = LG ? null : gear('hands', [null, '#c8915a', '#d9a066', '#d4dbe6', '#b99cff', '#bfe6ff']), bc = LG ? null : gear('feet', [null, '#8a5a34', '#a8703e', '#6fb7ff', '#a48fe0', '#9fd3ff']); // 고급 세트 그림은 장갑·신발까지 그려져 있다
    const base = look ? `hero_a_${look}` : 'hero_a', gid = S.eq.hands && S.eq.hands.b, bid = S.eq.feet && S.eq.feet.b;
    // 12/31 요청: 칼마다 생김새가 달라 보이게. 칼날을 재질 색(나무·청동·은·별철·서리)으로 칠하고, 높은 등급은 빛이 난다
    const wi = S.eq && S.eq.weapon, wb = wi && B && B[wi.b], WT = wb && (wb.wt === 'sword' || wb.wt === 'spear') ? Object.assign({}, SWORD_TINT[Math.min(5, Math.max(1, wb.t || 1))], wb.wt === 'spear' ? { sp: 1 } : wb.g2 ? { gs: 1 } : null, wb.lg && LGH[wi.b] ? { lg: wi.b } : null) : null;
    const RS = S.eq && S.eq.off && B && B[S.eq.off.b] && !(wb && (wb.g2 || wb.wt === 'bow' || wb.wt === 'staff')) ? 1 : 0;
    // 1/2 요청 "방패 자연스럽게": 칼+방패면 방패를 왼팔에 끼운 그림(hero_ss_*)을 쓰고, 그림 속 방패 칸(분홍)에 찬 방패 그림을 입힌다
    if (RS && !(act === 'chop' || act === 'mine' || act === 'pick')) { const sl = look || 'base', lk2 = 'ss_' + sl;
      if (this.lookReady && this.lookReady.has(lk2) && this.textures.exists(`hero_ss_${sl}_idle`)) { const SH = this.shieldArt(S, B); if (SH) return this.tintBody(look, L, gc, bc, gc && gid, bc && bid, hc, `hero_ss_${sl}`, WT, null, RB, 0, SH) || base; } else this.needLook(lk2); }
    if (!L && !gc && !bc && !hc && !WT && !RB && !RS) return base;
    return this.tintBody(look, L, gc, bc, gc && gid, bc && bid, hc, null, WT, null, RB, RS) || base;
  }
  // 찬 방패의 앞면 그림(등급별 방패 그림, 고급 세트는 세트 방패 그림)
  shieldArt(S, B) {
    const si = this.vis(S.eq && S.eq.off) || (S.eq && S.eq.off), sb = si && B && B[si.b]; if (!sb) return null;
    if (sb.lg) { const k = this.lgShield(si.b); return k ? { img: this.textures.get(k).getSourceImage(), id: 'L' + si.b } : null; }
    // 1/2: 손에 든 방패는 가방 아이콘과 같은 그림·같은 색(고급 방패의 색 돌림까지)으로 입힌다
    const ART = this.get('ART'), ia = this.get('icoAlias'); if (ART && ART.ok && ART.map && ia) { const al = ia(si.b), ak = al ? al.a : si.b, r = ART.map['i_' + ak], im0 = r && ART.imgs && ART.imgs[r[4] | 0];
      if (im0 && im0.complete !== false) { const Lk = this.lgLook(si), id2 = `I${si.b}${Lk ? '_' + Lk.c.slice(1) + Math.round(Lk.a * 100) : ''}`, C2 = this.shArtC || (this.shArtC = {}); if (!C2[id2]) { const c = document.createElement('canvas'); c.width = r[2]; c.height = r[3]; const x = c.getContext('2d'); if (al && (al.h || al.s != null || al.b != null)) x.filter = `hue-rotate(${al.h || 0}deg) saturate(${al.s == null ? 1 : al.s}) brightness(${al.b == null ? 1 : al.b})`; x.drawImage(im0, r[0], r[1], r[2], r[3], 0, 0, r[2], r[3]);
          // 접두어(불꽃의·서리의…) 색도 가방 아이콘처럼 입힌다(밝기는 살리고 색만)
          if (Lk) { x.filter = 'none'; const id = x.getImageData(0, 0, r[2], r[3]), d = id.data, tr = parseInt(Lk.c.slice(1, 3), 16), tg = parseInt(Lk.c.slice(3, 5), 16), tb = parseInt(Lk.c.slice(5, 7), 16), amt = Lk.a;
            for (let i = 0; i < d.length; i += 4) { if (!d[i + 3]) continue; const Lm = (d[i] * .3 + d[i + 1] * .59 + d[i + 2] * .11) / 255, k = Lm < .5 ? 2 * Lm : 1, hi = Lm < .5 ? 0 : (Lm - .5) * 2; d[i] = d[i] * (1 - amt) + (tr * k + (255 - tr) * hi) * amt; d[i + 1] = d[i + 1] * (1 - amt) + (tg * k + (255 - tg) * hi) * amt; d[i + 2] = d[i + 2] * (1 - amt) + (tb * k + (255 - tb) * hi) * amt; }
            x.putImageData(id, 0, 0); }
          C2[id2] = c; } return { img: C2[id2], id: id2 }; } }
    const t = Math.min(5, sb.t || 1), hue = (sb.t || 1) > 5 ? Math.round(sb.hue || 0) : null, gg = Math.min(4, si.g | 0), id = `${gearIco() ? 'a' : 'p'}${t}_${hue == null ? 'x' : hue}_${gg}`;
    const C = this.shArtC || (this.shArtC = {}); if (!C[id]) C[id] = shieldCanvas('front', t, hue, gg); return { img: C[id], id };
  }
  // 갑옷 부분(머리 아래, 갑옷 색 범위)은 접두어 색, 장갑(손)·신발(발) 부분은 그 장비 색으로 물들인 시트를 만든다. 만드는 동안은 원래 색으로 보인다
  tintBody(look, L, gc, bc, gid, bid, hc, baseKey, WT, WX, RB, RS, SH) {
    const key0 = `${baseKey || 'hero_a'}_${look || 'base'}_t${L ? L.c.slice(1) + Math.round(L.a * 100) : 'x'}_${gc ? gc.slice(1) + (gid || '') : 'x'}_${bc ? bc.slice(1) + (bid || '') : 'x'}_${hc ? hc.slice(1) : 'x'}${WT ? '_w' + WT.k + (WT.sp ? 'p3' : '') + (WT.gs ? 'g1' : '') + (WT.ns ? 'n' : '') + (WT.lg ? 'L' + WT.lg : '') + 's2' : ''}${WX ? '_' + WX.t + WX.k + (WX.lg ? 'L' + WX.lg : '') + 'v2' : ''}` + (RB ? '_r' + RB : '') + (RS ? '_o1' : '');
    const key = key0 + (SH ? '_sh' + SH.id : '');
    if (WT && !this.swordArt) { this.swordArt = new Image(); this.swordArt.src = 'assets/swords.png'; }
    if (WT && WT.lg && !this.lgArt) { this.lgArt = new Image(); this.lgArt.src = 'legacy/art/lg_ico.png'; }
    if (WT && WT.lg && !(this.lgArt.complete && this.lgArt.naturalWidth)) return null;
    const SA = WT && SWORD_ART[WT.k] && this.swordArt && this.swordArt.complete && this.swordArt.naturalWidth ? SWORD_ART[WT.k] : null;
    if (WT && !SA && !(this.swordArt && this.swordArt.complete)) return null; // 칼 그림이 오기 전에는 잠깐 기본 그림
    // 1/1 요청 158: 창은 등급별 창 그림(gear_hand)으로 손에 쥔다
    if (WT && (WT.sp || WT.gs) && !this.gearHand) { this.gearHand = new Image(); this.gearHand.src = 'legacy/art/gear_hand.png'; }
    if (WT && (WT.sp || WT.gs) && !(this.gearHand.complete && this.gearHand.naturalWidth)) return null;
    if (WX && WX.t === 'staff' && !this.staffArt) { this.staffArt = new Image(); this.staffArt.src = 'assets/staffheads.png'; }
    if (WX && WX.t === 'staff' && !(this.staffArt.complete)) return null;
    this.tintSt = this.tintSt || {};
    if (this.tintSt[key] === 2) return key;
    if (this.tintSt[key]) return null;
    this.tintSt[key] = 1;
    const base = baseKey || (look ? `hero_a_${look}` : 'hero_a'), A = this.anchors[base] || this.anchors.hero_a || {}, acts = ['idle', 'walk', 'attack', 'atk2', 'atk3', 'hurt', 'chop', 'mine', 'pick'].filter(a => this.textures.exists(`${base}_${a}`));
    const rgb = (c) => [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)];
    const TW = WT ? [...rgb(WT.c), WT.a] : null, TH = hc ? [...rgb(hc), 0.9] : null, TA = L ? [...rgb(L.c), Math.min(0.85, L.a + 0.12)] : null, TG = gc ? [...rgb(gc), 0.78] : null, TB = bc ? [...rgb(bc), 0.72] : null;
    const brownBody = !look || look === 'leather';
    const inArmor = (h, sv, v) => look === 'robe' ? h > 60 && h < 170 && sv > 0.18 : look === 'scale' ? (h < 18 || h > 335) && sv > 0.42 && v > 0.22 : look === 'silk' ? h > 235 && h < 325 && sv > 0.07 : look === 'frost' ? h > 180 && h < 240 && sv > 0.1 && v > 0.35 : look === 'plate' ? sv < 0.14 && v > 0.32 : look === 'leather' ? h > 12 && h < 42 && sv > 0.3 && v > 0.18 && v < 0.62 : false;
    const brown = (h, sv, v) => h > 4 && h < 42 && sv > 0.25 && v > 0.1 && v < 0.85;
    const paint = (q, o, T) => { const R = q[o], G = q[o + 1], Bv = q[o + 2], Lm = (R * .3 + G * .59 + Bv * .11) / 255, k = Lm < .5 ? 2 * Lm : 1, hi = Lm < .5 ? 0 : (Lm - .5) * 2, m = T[3]; q[o] = R * (1 - m) + (T[0] * k + (255 - T[0]) * hi) * m; q[o + 1] = G * (1 - m) + (T[1] * k + (255 - T[1]) * hi) * m; q[o + 2] = Bv * (1 - m) + (T[2] * k + (255 - T[2]) * hi) * m; };
    const step = (i) => {
      if (i >= acts.length) { registerAnims(this, key); this.anchors[key] = A; this.tintSt[key] = 2; return; }
      const act = acts[i], src = this.textures.get(`${base}_${act}`), img = src.getSourceImage(), blade = TW && !(act === 'chop' || act === 'mine' || act === 'pick');
      const c = document.createElement('canvas'); c.width = img.width; c.height = img.height; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(img, 0, 0);
      const id = g.getImageData(0, 0, c.width, c.height), q = id.data, W = c.width, cell = 256, dirs = ['s', 'se', 'e', 'ne', 'n'], M = new Uint8Array(W * c.height);
      const SHd = WX && WX.t === 'staff' && WX.k > 0 && this.staffArt && this.staffArt.naturalWidth ? new Map() : null, BWc = WX && WX.t === 'bow' ? (WX.lg && LGW[WX.lg] ? [...rgb(LGW[WX.lg]), 0.78] : BOW_TINT[WX.k]) : null;
      // 방패 칸(분홍): 칸마다 가장 큰 분홍 덩어리를 찾아 둔다. 그 둘레는 장갑·신발·갑옷 색칠에서 뺀다
      const MG = SH ? new Uint8Array(W * c.height) : null, SB = SH ? new Map() : null;
      if (MG) { for (let p = 0, o = 0; p < W * c.height; p++, o += 4) { if (q[o + 3] > 60 && q[o] > 170 && q[o + 2] > 170 && q[o + 1] < 100 && Math.abs(q[o] - q[o + 2]) < 90) MG[p] = 1; else if (q[o + 3] > 60 && q[o + 1] > 170 && q[o + 2] > 170 && q[o] < 110 && Math.abs(q[o + 1] - q[o + 2]) < 70) MG[p] = 2; }
        const seen = new Uint8Array(W * c.height), st = [];
        for (let r = 0; r * cell < c.height; r++) for (let fi = 0; fi * cell < W; fi++) { let best = null;
          for (let y = r * cell; y < (r + 1) * cell; y++) for (let x = fi * cell; x < (fi + 1) * cell; x++) { const p = y * W + x; if (MG[p] !== 1 || seen[p]) continue;
            const comp = []; seen[p] = 1; st.push(p); while (st.length) { const u = st.pop(); comp.push(u); const ux = u % W, uy = (u / W) | 0; for (let oy = -1; oy <= 1; oy++) for (let ox = -1; ox <= 1; ox++) { const xx = ux + ox, yy = uy + oy; if (xx < fi * cell || xx >= (fi + 1) * cell || yy < r * cell || yy >= (r + 1) * cell) continue; const v2 = yy * W + xx; if (MG[v2] === 1 && !seen[v2]) { seen[v2] = 1; st.push(v2); } } }
            if (comp.length >= 20) (best = best || []).push(comp); }
          // 팔에 가려 분홍 칸이 둘로 나뉘어도 가까운 조각은 함께 채운다
          if (best) { const bb = (c2) => { let x0 = 1e9, y0 = 1e9, x1 = -1, y1 = -1; for (const u of c2) { const ux = u % W, uy = (u / W) | 0; if (ux < x0) x0 = ux; if (ux > x1) x1 = ux; if (uy < y0) y0 = uy; if (uy > y1) y1 = uy; } return { x0, y0, x1, y1 }; };
            best.sort((a2, b2) => b2.length - a2.length); if (best[0].length >= 40) { const B0 = bb(best[0]); let px = best[0].slice(); const U = { ...B0 };
              for (const c2 of best.slice(1)) { const B1 = bb(c2); if (B1.x0 <= B0.x1 + 25 && B1.x1 >= B0.x0 - 25 && B1.y0 <= B0.y1 + 25 && B1.y1 >= B0.y0 - 25) { px = px.concat(c2); U.x0 = Math.min(U.x0, B1.x0); U.y0 = Math.min(U.y0, B1.y0); U.x1 = Math.max(U.x1, B1.x1); U.y1 = Math.max(U.y1, B1.y1); } }
              SB.set(r * 64 + fi, { ...U, px }); } } } }
      const SAc = blade ? (WT && !WT.ns && SWORD_ART[WT.k] && this.swordArt && this.swordArt.naturalWidth ? SWORD_ART[WT.k] : null) : null, BL = SAc && !SH ? new Map() : null, bH = blade && !SH;
      for (let y = 0; y < c.height; y++) {
        const r = Math.floor(y / cell), cy = y - r * cell, AL = A[act] && A[act][dirs[r]];
        for (let x = 0; x < W; x++) {
          const o = (y * W + x) * 4; if (q[o + 3] < 8) continue;
          const fi = Math.floor(x / cell), an = AL && (AL[fi] || AL[0]); if (!an) continue;
          const yy = (cy - an[1]) / an[2], dx = Math.abs(x - fi * cell - an[0]) / an[2];
          let shZ = false; if (MG) { if (MG[y * W + x]) continue; const sbx = SB.get(r * 64 + fi); shZ = !!(sbx && x >= sbx.x0 - 6 && x <= sbx.x1 + 6 && y >= sbx.y0 - 6 && y <= sbx.y1 + 6); }
          const R = q[o], G = q[o + 1], Bv = q[o + 2], mx = Math.max(R, G, Bv), mn = Math.min(R, G, Bv), v = mx / 255, sv = mx ? (mx - mn) / mx : 0;
          let h = 0; if (mx !== mn) { const d = mx - mn; h = mx === R ? 60 * (((G - Bv) / d) % 6) : mx === G ? 60 * ((Bv - R) / d + 2) : 60 * ((R - G) / d + 4); if (h < 0) h += 360; }
          /* 1/1: 판금·서리 갑옷 가슴 앞을 지나는 칼날도 후보에 넣는다(색은 갑옷대로 칠하고, 칼날로 찾아지면 지운 뒤 칼 그림을 그린다) */
          if (BL && bH && sv < 0.16 && v > 0.3 && (sv < 0.06 || (h > 175 && h < 250)) && (look === 'plate' || look === 'frost' || /^lg/.test(look || '')) && yy > 0.95 && yy < 1.95 && dx < 0.62) { const ck = r * 64 + fi; let e = BL.get(ck); if (!e) BL.set(ck, e = { p: [], an, r, fi }); e.p.push(x, y); (e.z || (e.z = new Set())).add(y * W + x); }
          // 칼날: 회색빛 금속(눈 흰자·판금·서리 갑옷 몸통은 빼고)
          /* 1/1: 창(hero_sp)은 창끝만 등급 색 — 몸통 둘레(판금 어깨·팔, 허리 망치)는 칠하지 않는다 */
          const spSkip = WT && WT.ns && yy > 0.2 && !(dx > ((look === 'plate' || look === 'frost' || /^lg/.test(look || '')) ? 1.05 : 0.62));
          if (bH && !spSkip && sv < 0.16 && v > 0.3 && (sv < 0.06 || (h > 175 && h < 250)) && !(yy > 0.3 && yy < 0.95 && dx < 0.42) && !((look === 'plate' || look === 'frost' || /^lg/.test(look || '')) && yy > 0.95 && yy < 1.95 && dx < 0.62)) { if (BL) { const ck = r * 64 + fi; let e = BL.get(ck); if (!e) BL.set(ck, e = { p: [], an, r, fi }); e.p.push(x, y); } { const Lm = (q[o] * .3 + q[o + 1] * .59 + q[o + 2] * .11) / 255, f = Math.min(WT.k === 1 ? 1.05 : 1.25, Lm * 1.45), hl = Math.max(0, Lm - 0.82) * 3 * 255, m = TW[3]; for (let c = 0; c < 3; c++) q[o + c] = q[o + c] * (1 - m) + Math.min(255, TW[c] * f + hl) * m; } if (WT.g) { q[o] = Math.min(255, q[o] + WT.g[0]); q[o + 1] = Math.min(255, q[o + 1] + WT.g[1]); q[o + 2] = Math.min(255, q[o + 2] + WT.g[2]); } continue; }
          // 휘두를 때 남는 하얀 궤적도 칼 색으로(몸통은 빼고)
          if (bH && !WT.ns && WT.k !== 3 && (act === 'attack' || act === 'atk2' || act === 'atk3') && h > 160 && h < 235 && v > 0.72 && sv < 0.6 && (dx > 0.5 || yy < 0.3 || yy > 2.4)) { const m = WT.k <= 2 ? 0.55 : 0.7; q[o] = q[o] * (1 - m) + TW[0] * m; q[o + 1] = q[o + 1] * (1 - m) + TW[1] * m; q[o + 2] = q[o + 2] * (1 - m) + TW[2] * m; continue; }
          // 12/31 35·48번: 지팡이 머리(파란 수정)는 지팡이마다 다른 그림으로, 활은 활마다 다른 색으로
          if (SHd && h > 178 && h < 222 && sv > 0.28 && v > 0.72 && (yy < 0.9 || dx > 0.5)) { const ck = r * 64 + fi; let e = SHd.get(ck); if (!e) SHd.set(ck, e = { p: [], fi, r }); e.p.push(x, y); continue; }
          if (BWc && dx > 0.44 && yy > 0.5 && yy < 2.7 && h > 8 && h < 45 && sv > 0.25 && v > 0.12) { paint(q, o, BWc); continue; }
          // 머리카락: 머리 둘레의 갈색(눈 자리는 빼고)
          if (TH && yy < (dirs[r] === 'n' ? 1.1 : 1.0) && yy > -0.2 && h > 8 && h < 42 && sv > 0.36 && v > 0.12 && v < 0.86 && !(yy > 0.42 && yy < 0.82 && dx < 0.38 && dirs[r] !== 'n')) { paint(q, o, TH); continue; }
          if (yy < 0.95) continue;
          // 신발: 발 쪽 갈색
          if (TB && !shZ && yy > 2.22 && brown(h, sv, v) && v > 0.24) { paint(q, o, TB); M[y * W + x] = 2; continue; }
          // 장갑: 팔 끝 높이의 갈색(몸통 가운데 앞치마·허리띠는 빼고)
          if ((TG || RB || RS) && !shZ && yy > 1.25 && yy < 2.0 && dx > (brownBody ? 0.31 : 0.28) && brown(h, sv, v)) { if (TG) paint(q, o, TG); M[y * W + x] = 1; continue; }
          if (TA && !shZ && look && yy <= (look === 'leather' ? 2.1 : 2.35) && !((look === 'plate' || look === 'frost' || /^lg/.test(look || '')) && dx > 0.62) && inArmor(h, sv, v)) paint(q, o, TA);
        }
      }
      const SWD = [];
      if (BL) for (const e of BL.values()) {
        /* 1/1 버그 "칼이 다른 칼 됐다가 말았다가": 칼날 후보에 옷·눈 같은 회색 점이 섞이면 칼날을 못 찾아 그 프레임만 원래 칼이 보였다.
           가장 많은 점이 지나는 곧은 선(칼날)만 골라내서 찾는다 */
        { const P0 = e.p, N0 = P0.length >> 1; e.all = P0; if (N0 >= 18) { let sd = (e.r * 64 + e.fi) * 2654435761 >>> 0; const rnd = () => (sd = (sd * 1103515245 + 12345) >>> 0) / 4294967296; let best = null, bc = 0;
            for (let tr = 0; tr < 160; tr++) { const i = Math.floor(rnd() * N0) * 2, j = Math.floor(rnd() * N0) * 2, ddx = P0[j] - P0[i], ddy = P0[j + 1] - P0[i + 1], dl = Math.hypot(ddx, ddy); if (dl < 18) continue; const nx = -ddy / dl, ny = ddx / dl; let c2 = 0; for (let k = 0; k < P0.length; k += 2) if (Math.abs((P0[k] - P0[i]) * nx + (P0[k + 1] - P0[i + 1]) * ny) < 3.5) c2 += e.z && e.z.has(P0[k + 1] * W + P0[k]) ? 0.25 : 1; if (c2 > bc) { bc = c2; best = { x: P0[i], y: P0[i + 1], ux: ddx / dl, uy: ddy / dl, nx, ny } } }
            if (best && bc >= 12) { const pts = []; for (let k = 0; k < P0.length; k += 2) { const d = (P0[k] - best.x) * best.nx + (P0[k + 1] - best.y) * best.ny; if (Math.abs(d) < 5) pts.push([(P0[k] - best.x) * best.ux + (P0[k + 1] - best.y) * best.uy, P0[k], P0[k + 1]]) } pts.sort((a, b) => a[0] - b[0]);
              /* 선을 따라 끊김 없이 가장 길게 이어진 구간만 */ let bs = 0, be = 0, cs = 0; for (let k = 1; k <= pts.length; k++) { if (k === pts.length || pts[k][0] - pts[k - 1][0] > 9) { if (k - cs > be - bs) { bs = cs; be = k } cs = k } }
              const sel = pts.slice(bs, be); const outZ = e.z ? sel.filter(q2 => !e.z.has(q2[2] * W + q2[1])).length : sel.length; if ((sel.length >= 18 && outZ >= 5) || sel.length >= 30) { const f = []; for (const q2 of sel) f.push(q2[1], q2[2]); e.p = f } else e.p = [] } else e.p = [] } }
        const p = e.p, n = p.length / 2; if (n < 18) continue;
        let mx = 0, my = 0; for (let k = 0; k < p.length; k += 2) { mx += p[k]; my += p[k + 1]; } mx /= n; my /= n;
        let sxx = 0, syy = 0, sxy = 0; for (let k = 0; k < p.length; k += 2) { const dx = p[k] - mx, dy = p[k + 1] - my; sxx += dx * dx; syy += dy * dy; sxy += dx * dy; }
        sxx /= n; syy /= n; sxy /= n; const th = 0.5 * Math.atan2(2 * sxy, sxx - syy), tr = sxx + syy, dt = Math.sqrt(Math.max(0, (sxx - syy) * (sxx - syy) / 4 + sxy * sxy)), l1 = tr / 2 + dt, l2 = Math.max(0.3, tr / 2 - dt);
        if (l1 / l2 < 6) continue; // 길쭉한 칼날 모양일 때만
        const ux = Math.cos(th), uy = Math.sin(th); let t0 = 1e9, t1 = -1e9; for (let k = 0; k < p.length; k += 2) { const t = (p[k] - mx) * ux + (p[k + 1] - my) * uy; if (t < t0) t0 = t; if (t > t1) t1 = t; }
        if (t1 - t0 < 22) continue;
        const ax = mx + ux * t0, ay = my + uy * t0, bx = mx + ux * t1, by = my + uy * t1, an = e.an, hx = e.fi * cell + an[0], hy = e.r * cell + an[1] + an[2] * 1.6;
        const aNear = (ax - hx) ** 2 + (ay - hy) ** 2 < (bx - hx) ** 2 + (by - hy) ** 2;
        const hilt = aNear ? [ax, ay] : [bx, by], tip = aNear ? [bx, by] : [ax, ay];
        // 원래 칼날과 그 테두리(어두운 선)를 지운다
        for (let k = 0; k < p.length; k += 2) { const x0 = p[k], y0 = p[k + 1]; for (let oy = -2; oy <= 2; oy++) for (let ox = -2; ox <= 2; ox++) { const xx = x0 + ox, yy = y0 + oy; if (xx < e.fi * cell || xx >= (e.fi + 1) * cell || yy < e.r * cell || yy >= (e.r + 1) * cell) continue; const o = (yy * W + xx) * 4; if (ox === 0 && oy === 0) { q[o + 3] = 0; continue; } if (q[o + 3] > 0 && (q[o] * .3 + q[o + 1] * .59 + q[o + 2] * .11) < 95 && M[yy * W + xx] === 0) q[o + 3] = 0; } }
        /* 칼날 선 가까이에 남은 후보 점(갑옷 색으로 칠해진 칼날 가장자리)도 지운다 */if (e.all) { const sx = tip[0] - hilt[0], sy = tip[1] - hilt[1], sl = sx * sx + sy * sy || 1; for (let k = 0; k < e.all.length; k += 2) { const px = e.all[k], py = e.all[k + 1], tt = Math.max(0, Math.min(1, ((px - hilt[0]) * sx + (py - hilt[1]) * sy) / sl)); if (Math.hypot(px - hilt[0] - sx * tt, py - hilt[1] - sy * tt) < 4.5) q[(py * W + px) * 4 + 3] = 0; } }
        SWD.push({ e, hilt, tip });
      }
      if (SB && SB.size) fillShield(q, W, SB, SH);
      // 1/2: 방패 칠하기에서 빠진 작은 분홍 조각(팔에 가려 떨어진 점)은 방패 테두리 색으로 덮는다
      if (MG) for (let p = 0, o = 0; p < MG.length; p++, o += 4) { if (MG[p] !== 1) continue; const R = q[o], G = q[o + 1], Bv = q[o + 2]; if (!(R > 150 && Bv > 150 && G < 110)) continue; const v = Math.max(R, Bv) / 255; q[o] = 92 * v; q[o + 1] = 58 * v; q[o + 2] = 36 * v; }
      // 1/2: 그림 속 칼날은 하늘색(키 색)으로 그려 두었다. 칸마다 하늘색 칼날 선을 재고 지운 뒤, 찬 칼 그림을 그 자리에 쥐어 준다
      if (MG) for (let r = 0; r * cell < c.height; r++) for (let fi = 0; fi * cell < W; fi++) {
        const P = []; for (let y = r * cell; y < (r + 1) * cell; y++) for (let x = fi * cell; x < (fi + 1) * cell; x++) if (MG[y * W + x] === 2) P.push(x, y);
        const n = P.length >> 1; if (!n) continue;
        const Ld = A[act] && A[act][dirs[r]], an = Ld && (Ld[fi] || Ld[0]);
        let mx = 0, my = 0; for (let k = 0; k < P.length; k += 2) { mx += P[k]; my += P[k + 1]; } mx /= n; my /= n;
        let sxx = 0, syy = 0, sxy = 0; for (let k = 0; k < P.length; k += 2) { const dx = P[k] - mx, dy = P[k + 1] - my; sxx += dx * dx; syy += dy * dy; sxy += dx * dy; }
        const th = 0.5 * Math.atan2(2 * sxy, sxx - syy), ux = Math.cos(th), uy = Math.sin(th); let t0 = 1e9, t1 = -1e9; for (let k = 0; k < P.length; k += 2) { const t = (P[k] - mx) * ux + (P[k + 1] - my) * uy; if (t < t0) t0 = t; if (t > t1) t1 = t; }
        // 지우기: 하늘색과 그 둘레의 흐린 하늘색·어두운 테두리
        for (let k = 0; k < P.length; k += 2) { const x0 = P[k], y0 = P[k + 1]; for (let oy = -2; oy <= 2; oy++) for (let ox = -2; ox <= 2; ox++) { const xx = x0 + ox, yy = y0 + oy; if (xx < fi * cell || xx >= (fi + 1) * cell || yy < r * cell || yy >= (r + 1) * cell) continue; const o = (yy * W + xx) * 4; if (!q[o + 3]) continue; if ((ox === 0 && oy === 0) || (q[o + 1] > q[o] + 45 && q[o + 2] > q[o] + 45) || ((q[o] * .3 + q[o + 1] * .59 + q[o + 2] * .11) < 80 && M[yy * W + xx] === 0 && !(MG[yy * W + xx] === 1))) q[o + 3] = 0; } }
        if (n < 14 || t1 - t0 < 14 || !an) continue;
        // 칼끝은 가늘고 코등이 쪽은 넓다
        const wAt = (f) => { let c2 = 0; for (let k = 0; k < P.length; k += 2) { const t = (P[k] - mx) * ux + (P[k + 1] - my) * uy, z = (t - t0) / (t1 - t0); if (f ? z > 0.82 : z < 0.18) c2++; } return c2; };
        const a0 = [mx + ux * t0, my + uy * t0], a1 = [mx + ux * t1, my + uy * t1], tipAt1 = wAt(1) < wAt(0);
        const hilt = tipAt1 ? a0 : a1, tip = tipAt1 ? a1 : a0;
        if (SAc) SWD.push({ e: { r, fi, an }, hilt, tip });
        else { for (let k = 0; k < P.length; k += 2) { const o = (P[k + 1] * W + P[k]) * 4; q[o + 3] = 255; const f = 0.75 + 0.25 * ((P[k] + P[k + 1]) % 7) / 7; q[o] = 196 * f; q[o + 1] = 204 * f; q[o + 2] = 216 * f; } }
      }
      g.putImageData(id, 0, 0);
      if (SHd) for (const e of SHd.values()) {
        let p = e.p; if (p.length < 16) continue; { const xs = [], ys = []; for (let k = 0; k < p.length; k += 2) { xs.push(p[k]); ys.push(p[k + 1]); } xs.sort((a, b) => a - b); ys.sort((a, b) => a - b); const mx = xs[xs.length >> 1], my = ys[ys.length >> 1], f = []; for (let k = 0; k < p.length; k += 2) if (Math.abs(p[k] - mx) < 26 && Math.abs(p[k + 1] - my) < 30) f.push(p[k], p[k + 1]); p = f; if (p.length < 12) continue; } let x0 = 1e9, y0 = 1e9, x1 = -1, y1 = -1; for (let k = 0; k < p.length; k += 2) { x0 = Math.min(x0, p[k]); x1 = Math.max(x1, p[k]); y0 = Math.min(y0, p[k + 1]); y1 = Math.max(y1, p[k + 1]); }
        const g2 = this.staffArt, A3 = STAFF_ART[WX.k], sz = Math.min(64, Math.max(x1 - x0, y1 - y0) * A3.m), cxp = (x0 + x1) / 2, cyp = (y0 + y1) / 2;
        for (let k = 0; k < p.length; k += 2) { const o = (p[k + 1] * W + p[k]) * 4; q[o + 3] = 0; }
        e.d = [cxp, cyp, sz];
      }
      if (SHd) { g.putImageData(id, 0, 0); for (const e of SHd.values()) { if (!e.d) continue; const A3 = STAFF_ART[WX.k], [cxp, cyp, sz] = e.d; g.save(); g.beginPath(); g.rect(e.fi * cell, e.r * cell, cell, cell); g.clip(); g.drawImage(this.staffArt, A3.x, 0, A3.w, A3.h, cxp - sz / 2, cyp - sz * A3.h / A3.w * 0.62, sz, sz * A3.h / A3.w); g.restore(); } }
      if (SAc && BL) { window.__swd = window.__swd || {}; window.__swd[key + '|' + act] = { ok: SWD.map(d => d.e.r + ':' + d.e.fi), cand: [...BL.values()].map(e => e.r + ':' + e.fi + ':' + (e.p.length >> 1)), W, H: c.height }; }
      for (const d of SWD) {
        // 1/1 요청 "진짜 칼 들고 있는 모습으로": 칼 그림의 손잡이 한가운데를 손 위치에 맞춰 손이 손잡이를 쥐게 한다
        // (전에는 코등이를 칼날 시작점에 두어 손잡이·끝장식이 손 뒤로 길게 삐져나와 몸 옆에 떠 보였다)
        const A2 = SAc, bl = Math.hypot(d.tip[0] - d.hilt[0], d.tip[1] - d.hilt[1]), ux = (d.tip[0] - d.hilt[0]) / bl, uy = (d.tip[1] - d.hilt[1]) / bl;
        const hx = d.hilt[0] - ux * bl * 0.05, hy = d.hilt[1] - uy * bl * 0.05, gc = A2.gy + 26, reach = bl * 1.1 * A2.lm, sc2 = reach / gc, ang = Math.atan2(uy, ux) + Math.PI / 2;
        g.save(); g.beginPath(); g.rect(d.e.fi * cell, d.e.r * cell, cell, cell); g.clip(); g.globalCompositeOperation = 'destination-over';
        g.translate(hx, hy); g.rotate(ang); const dw = A2.w * sc2 * A2.wm, dh = 256 * sc2;
        if (WT.lg && LGH[WT.lg]) { g.restore(); g.save(); g.beginPath(); g.rect(d.e.fi * cell, d.e.r * cell, cell, cell); g.clip(); g.globalCompositeOperation = 'destination-over'; const f0 = WT.sp ? 0.55 : WT.gs ? 0.34 : 0.2, f1 = WT.sp ? 0.75 : 0.06; /* 1/2: 고급 세트 창은 칼보다 길게(손 앞뒤로 자루가 나오게) */drawGearDiag(g, this.lgArt, LGH[WT.lg], d.hilt[0] - ux * bl * f0, d.hilt[1] - uy * bl * f0, d.tip[0] + ux * bl * f1, d.tip[1] + uy * bl * f1); g.restore(); continue; }
        if (WT.sp) { g.restore(); drawSpear(g, d, cell, WT.k, act, this.gearHand); continue; }
        if (WT.gs) { g.restore(); g.save(); g.beginPath(); g.rect(d.e.fi * cell, d.e.r * cell, cell, cell); g.clip(); g.globalCompositeOperation = 'destination-over'; const p0x = d.hilt[0] - ux * bl * 0.34, p0y = d.hilt[1] - uy * bl * 0.34, p1x = d.tip[0] + ux * bl * 0.06, p1y = d.tip[1] + uy * bl * 0.06; drawGearDiag(g, this.gearHand, GEAR_HAND['gs' + Math.max(1, Math.min(5, WT.k | 0))], p0x, p0y, p1x, p1y); g.restore(); continue; }
        const cut = Math.min(256, gc + 20); g.drawImage(this.swordArt, A2.x, 0, A2.w, cut, -dw / 2, -gc * sc2, dw, cut * sc2); g.restore(); // 손 뒤로 삐져나오는 끝장식은 잘라 낸다
      }
      if (gid || bid || RB) gearDeco(g, M, W, c.height, cell, A[act], dirs, gid, bid, RB);
      // 1/1 요청 "방패 든 모습 자연스럽게": 프레임마다 방패를 쥘 손(칼을 안 든 손) 자리를 재 둔다
      if (RS) {
        const OH = this.offHand || (this.offHand = {}), mm = OH[`${key}_${act}`] = {}, LA = A[act];
        for (let r = 0; r * cell < c.height; r++) for (let fi = 0; fi * cell < W; fi++) {
          const Ld = LA && LA[dirs[r]], an = Ld && (Ld[fi] || Ld[0]); if (!an) continue;
          const mid = fi * cell + an[0], hw = an[2], bl = gearBlobs(M, W, c.height, cell, 1, fi * cell, r * cell, mid); if (!bl.length) continue;
          const sw = SWD.find(d => d.e.r === r && d.e.fi === fi), far = b => sw ? Math.hypot((b.x0 + b.x1) / 2 - sw.hilt[0], b.y0 - sw.hilt[1]) : 0;
          let pick = null;
          if (sw) { const sorted = [...bl].sort((a, b) => far(b) - far(a)); if (far(sorted[0]) > hw * 0.45) pick = sorted[0]; }
          else if (bl.length >= 2) { const spR = (baseKey || '').startsWith('hero_sp') && (dirs[r] === 's' || dirs[r] === 'se'), spL = (baseKey || '').startsWith('hero_sp'); pick = bl.find(b => spR ? (b.x0 + b.x1) / 2 > mid : (b.x0 + b.x1) / 2 < mid) || bl[0]; if (spL && !spR && dirs[r] === 'e') pick = null; }
          if (pick) mm[`${dirs[r]}_${fi}`] = [(pick.x0 + pick.x1) / 2 - fi * cell, pick.y0 - r * cell, pick.x1 - pick.x0 + 1];
        }
      }
      const t = this.textures.addCanvas(`${key}_${act}`, c);
      for (const n of src.getFrameNames()) { const f = src.get(n); t.add(n, 0, f.cutX, f.cutY, f.cutWidth, f.cutHeight); }
      t.customData = { ...(src.customData || {}) };
      setTimeout(() => step(i + 1), 30);
    };
    setTimeout(() => step(0), 30);
    return null;
  }
  // 투구 그림을 아이콘과 같은 접두어 색으로 물들인다(가방 아이콘과 같은 규칙)
  // 고급 장비 방패: 아이콘 그림을 그대로 방패 그림으로
  lgShield(itb) { const r = LGH[itb]; if (!r) return null; if (!this.lgArt) { this.lgArt = new Image(); this.lgArt.src = 'legacy/art/lg_ico.png'; } if (!(this.lgArt.complete && this.lgArt.naturalWidth)) return null; const key = 'lgsh_' + itb; if (!this.textures.exists(key)) { const c = document.createElement('canvas'); c.width = r[2]; c.height = r[3]; c.getContext('2d').drawImage(this.lgArt, r[0], r[1], r[2], r[3], 0, 0, r[2], r[3]); this.textures.addCanvas(key, c); } return key; }
  // 접두어 색이 없으면 고급 장비 세트 색
  lgLook(it) { const Bm = this.get('B'), bb = it && Bm && Bm[it.b]; if (bb && bb.lg && LGC[bb.lg]) return { c: LGC[bb.lg], a: 0.5 }; const f = this.get('itLook'); return f ? f(it) : null; }
  helmTex(it, look, d) {
    // 1/1 요청(136): '관' 투구는 월계관 — 등급별로 은빛(일반·고급)·금빛(희귀·걸작)·빛나는 잎(전설)
    { const Bm = this.get('B'), bb = it && Bm && Bm[it.b]; if (bb && bb.look === 'crown') { const f = this.textures.getFrame('helms', `${look}_${d}`); if (f) { const gg = (it.g | 0) >= 4 ? 4 : (it.g | 0) >= 2 ? 2 : 0, Lk = this.lgLook(it), hue = Math.round(bb.hue || 0), sat = bb.sat || 1, key = `lau2_${d}_${gg}_${hue}_${Lk ? Lk.c.slice(1) : 'x'}`; if (!this.textures.exists(key)) this.textures.addCanvas(key, laurelCanvas(f.cutWidth, f.cutHeight, d, gg, hue, sat, Lk && Lk.c)); return [key, null]; } } }
    // 1/1 요청: 고급 세트 투구는 세트마다 새로 그린 투구 그림을 그대로 쓴다(색 입히지 않음)
    if (/^lg[a-e]_hd$/.test(look || '')) return ['helms', `${look}_${d}`];
    const L = this.lgLook(it);
    if (!L) return ['helms', `${look}_${d}`];
    const key = `hc_${look}_${d}_${L.c}_${L.a}`;
    if (!this.textures.exists(key)) {
      const f = this.textures.getFrame('helms', `${look}_${d}`); if (!f) return ['helms', `${look}_${d}`];
      const c = document.createElement('canvas'); c.width = f.cutWidth; c.height = f.cutHeight; const g = c.getContext('2d', { willReadFrequently: true });
      g.drawImage(f.source.image, f.cutX, f.cutY, f.cutWidth, f.cutHeight, 0, 0, f.cutWidth, f.cutHeight);
      const id = g.getImageData(0, 0, c.width, c.height), q = id.data, tr = parseInt(L.c.slice(1, 3), 16), tg = parseInt(L.c.slice(3, 5), 16), tb = parseInt(L.c.slice(5, 7), 16), amt = L.a;
      for (let i = 0; i < q.length; i += 4) { if (!q[i + 3]) continue; const Lm = (q[i] * .3 + q[i + 1] * .59 + q[i + 2] * .11) / 255, k = Lm < .5 ? 2 * Lm : 1, hi = Lm < .5 ? 0 : (Lm - .5) * 2; q[i] = q[i] * (1 - amt) + (tr * k + (255 - tr) * hi) * amt; q[i + 1] = q[i + 1] * (1 - amt) + (tg * k + (255 - tg) * hi) * amt; q[i + 2] = q[i + 2] * (1 - amt) + (tb * k + (255 - tb) * hi) * amt; }
      g.putImageData(id, 0, 0); this.textures.addCanvas(key, c);
    }
    return [key, null];
  }
  // 12/30 요청: 가방 화면의 캐릭터도 필드와 같은 그림·같은 장비 모습으로 그린다
  drawDoll(g, W, H, di, t) {
    const S = this.get('S'); if (!S) return false;
    const D8 = ['s', 'se', 'e', 'ne', 'n', 'nw', 'w', 'sw'], d = D8[((di % 8) + 8) % 8], [sd, flip] = sheetDir(d);
    // 12/31: 착용 모습은 지금 든 무기(미리 입어 보기 중이면 고른 무기) 종류로 그린다
    const Bw = this.get('B'), w0 = S.eq && S.eq.weapon, wb0 = w0 && Bw && Bw[w0.b], hk = this.bodyKey(wb0 && wb0.g2 && this.textures.exists('hero_gs_idle') ? 'hero_gs' : wb0 && wb0.wt === 'spear' && this.textures.exists('hero_sp_idle') ? 'hero_sp' : wb0 && wb0.wt === 'bow' ? 'hero_bow' : wb0 && wb0.wt === 'staff' ? 'hero_staff' : 'hero_a'), key = hk + '_idle';
    if (!this.textures.exists(key)) return false;
    const tex = this.textures.get(key), names = tex.getFrameNames().filter(n => n.startsWith(sd + '_'));
    const fi = Math.floor(t * 8) % Math.max(1, names.length), fr = tex.get(`${sd}_${fi}`); if (!fr) return false;
    const img = fr.source.image, cell = 256, sc = Math.min(W, H) / cell * 1.25, ox = W / 2, oy = H * 0.92;
    g.save(); g.translate(ox, oy); if (flip) g.scale(-1, 1);
    g.drawImage(img, fr.cutX, fr.cutY, fr.cutWidth, fr.cutHeight, -cell * 0.5 * sc, -cell * 0.86 * sc, cell * sc, cell * sc);
    // 투구
    const B = this.get('B'), it = this.vis(S.eq && S.eq.head), b = it && B[it.b], HL = this.registry.get('helms'), look = it && (HL && HL[it.b] ? it.b : b && b.art);
    const A = this.anchors[hk] || this.anchors.hero_a, L = A && A.idle && A.idle[sd], an = L && (L[fi] || L[0]);
    if (b && b.look === 'crown' && an) {
      const base = this.crownTex(it, b, sd), hw = an[2], dx = sd === 'e' ? -0.06 : sd === 'se' ? -0.03 : sd === 'ne' ? -0.04 : 0, cxh = an[0] + dx * hw, cyh = an[1] + hw * CROWN_Y, W = hw * CROWN_W, Hh = W * 0.5;
      for (const k of ['_b', '_f']) { const im = this.textures.get(base + k).getSourceImage(); if (k === '_b') g.globalCompositeOperation = 'destination-over'; g.drawImage(im, (cxh - cell / 2 - W / 2) * sc, (cyh - cell * 0.86 - Hh / 2) * sc, W * sc, Hh * sc); g.globalCompositeOperation = 'source-over'; }
    } else if (HL && HL[look] && HL[look][sd] && an && this.textures.exists('helms')) {
      const r = HL[look][sd], [hx, hy, fw, fh, hox, hoy, ww] = r, hw = an[2], LZ = b && b.look === 'crown' ? 1.12 : 1, w = ww * hw * LZ, cxh = an[0] + hox * hw + ww * hw / 2, top = an[1] + hoy * hw + (LZ > 1 ? ww * hw * 0.16 : 0);
      const [hk2, hn2] = this.helmTex(it, look, sd), hf = hn2 ? this.textures.getFrame(hk2, hn2) : this.textures.get(hk2).get();
      if (hf) { g.drawImage(hf.source.image, hf.cutX, hf.cutY, hf.cutWidth, hf.cutHeight, (cxh - cell / 2 - w / 2) * sc, (top - cell * 0.86) * sc, w * sc, w * sc * fh / fw); }
    }
    // 1/1: 방패도 가방 그림에 같이
    { const si = S.eq && S.eq.off, sb = si && B && B[si.b], w1 = S.eq && S.eq.weapon, wb1 = w1 && B && B[w1.b];
      if (sb && !hk.startsWith('hero_ss') && !(wb1 && (wb1.wt === 'bow' || wb1.wt === 'staff' || wb1.g2)) && an) { const O = { s: [0.4, 1.78], se: [0.3, 1.78], e: [0.08, 1.72], ne: [-0.3, 1.72], n: [-0.4, 1.76] }[sd] || [0.4, 1.78], view = sd === 'e' ? 'side' : (sd === 'n' || sd === 'ne') ? 'back' : 'front', t = Math.min(5, sb.t || 1), hue = (sb.t || 1) > 5 ? Math.round(sb.hue || 0) : null;
        const lgk = sb.lg && view !== 'back' ? this.lgShield(si.b) : null, sc2 = lgk ? this.textures.get(lgk).getSourceImage() : shieldCanvas(view, t, hue, si.g | 0), hw = an[2]; let w = hw * (view === 'side' ? 0.34 : 0.6), h = hw * 0.76, cxs = an[0] + O[0] * hw, cys = an[1] + O[1] * hw, behind = view === 'side';
        /* 1/1: 가방 그림도 게임 속처럼 칼(창) 안 든 손에 쥔 모습으로 */
        const OHm = this.offHand && this.offHand[key], hand = OHm && OHm[`${sd}_${fi}`];
        if (hand && view !== 'side') { const out = hand[0] < an[0] ? -1 : 1; cxs = hand[0] + out * hw * 0.08; cys = hand[1] + hw * 0.2; w = hw * (view === 'back' ? 0.46 : 0.5); h = hw * 0.62; behind = view === 'back' && sd !== 'ne'; }
        if (view === 'side') { if (hk.startsWith('hero_sp')) { cxs = an[0] + hw * 0.16; cys = an[1] + hw * 1.6; w = hw * 0.3; h = hw * 0.62; behind = false; } else { cxs = an[0] + hw * 0.36; cys = an[1] + hw * 1.62; w = hw * 0.3; h = hw * 0.6; } }
        if (lgk) { const r = LGH[si.b]; w = h * r[2] / r[3] * (view === 'side' ? 0.55 : 1); }
        if (behind) g.globalCompositeOperation = 'destination-over'; g.drawImage(sc2, (cxs - cell / 2 - w / 2) * sc, (cys - cell * 0.86 - h / 2) * sc, w * sc, h * sc); g.globalCompositeOperation = 'source-over'; } }
    g.restore(); return true;
  }
  // 투구: 방향마다 캐릭터가 실제로 쓴 모습에서 오려 낸 그림을, 프레임마다 잰 머리 위치(가운데·정수리·폭)에 맞춰 씌운다
  // 1/1 요청(140): 방패 — 검·창을 들 때 반대 팔에 든다. 방향마다 팔 위치에 맞추고, 옆모습에서는 몸 뒤로
  syncShield(S, spr, sc, flip) {
    const B = this.get('B'), it = S.eq && S.eq.off, b = it && B && B[it.b], w0 = S.eq && S.eq.weapon, wb = w0 && B && B[w0.b];
    if (!b || (wb && (wb.wt === 'bow' || wb.wt === 'staff' || wb.g2)) || !spr.visible || (this.heroKey || '').startsWith('hero_ss')) { this.shield.setVisible(false); return; }
    const fr = (spr.anims && spr.anims.currentFrame && spr.anims.currentFrame.textureFrame) || spr.frame.name || 's_0', [d, idx] = fr.split('_'), act = (spr.texture.key.split('_').pop());
    const A = this.anchors[this.heroKey] || this.anchors.hero_a; const L = A && A[act] && A[act][d]; const an = L && (L[+idx] || L[0]);
    if (!an) { this.shield.setVisible(false); return; }
    /* 1/1: 나무 베기·광석 캐기·풀 뜯기는 두 손으로 도구를 쥐니 방패는 잠깐 내려 둔다(등 뒤로) */
    if (act === 'chop' || act === 'mine' || act === 'pick') { this.shield.setVisible(false); return; }
    const O = { s: [0.4, 1.78, 1], se: [0.3, 1.78, 1], e: [0.08, 1.72, 0], ne: [-0.3, 1.72, 1], n: [-0.4, 1.76, 1] }[d] || [0.4, 1.78, 1];
    const view = d === 'e' ? 'side' : (d === 'n' || d === 'ne') ? 'back' : 'front', t = Math.min(5, b.t || 1), hue = Math.round(b.hue || 0), key = `shd${gearIco() ? 'a' : ''}_${view}_${t}_${(b.t || 1) > 5 ? hue : 0}_${Math.min(4, it.g | 0)}`;
    if (!this.textures.exists(key)) this.textures.addCanvas(key, shieldCanvas(view, t, (b.t || 1) > 5 ? hue : null, it.g | 0));
    const lgk = b.lg && view !== 'back' ? this.lgShield(it.b) : null;
    const OHm = this.offHand && this.offHand[spr.texture.key], hand = OHm && OHm[`${d}_${idx}`];
    let hw = an[2], cell = 256, cxs = an[0] + O[0] * hw, cys = an[1] + O[1] * hw, ss = Math.abs(spr.scaleX) || sc, sz = hw * (view === 'side' ? 0.34 : 0.6), shH = hw * 0.76, front = !!O[2];
    if (hand) {
      // 방패는 칼을 안 든 손에 쥐고 팔 바깥쪽으로 살짝 내민다. 손목 바로 아래가 방패 가운데
      const out = hand[0] < an[0] ? -1 : 1; cxs = hand[0] + out * hw * (view === 'side' ? 0.02 : 0.08); cys = hand[1] + hw * 0.2;
      sz = hw * (view === 'side' ? 0.26 : view === 'back' ? 0.46 : 0.5); shH = hw * (view === 'side' ? 0.6 : 0.62); front = view !== 'back' || d === 'ne';
    }
    if (view === 'side') { // 옆모습: 칼 안 든 팔은 몸 뒤쪽이라, 방패는 몸 앞쪽(바라보는 쪽)으로 테두리만 살짝 보이게 몸 뒤에 둔다
      cxs = an[0] + hw * 0.36; cys = an[1] + hw * 1.62; sz = hw * 0.3; shH = hw * 0.6; front = false;
      /* 1/1: 창 그림은 창을 몸 뒤쪽 손에 들어서, 앞쪽(보는 사람 쪽) 빈손에 방패를 든다 */
      if ((spr.texture.key || '').startsWith('hero_sp')) { cxs = an[0] + hw * 0.16; cys = an[1] + hw * 1.6; sz = hw * 0.3; shH = hw * 0.62; front = true; }
    } else if (!hand && view === 'back') { sz = hw * 0.46; shH = hw * 0.6; }
    const rx = (cxs - cell / 2) * ss * (flip ? -1 : 1), ry = (cys - cell * 0.86) * ss, ra = spr.rotation, ca = Math.cos(ra), sa = Math.sin(ra);
    if (lgk) { const r = LGH[it.b]; sz = shH * r[2] / r[3] * (view === 'side' ? 0.55 : 1); }
    this.shield.setTexture(lgk || key).setDisplaySize(sz * ss, shH * ss).setFlipX(flip).setPosition(spr.x + rx * ca - ry * sa, spr.y + rx * sa + ry * ca).setDepth(spr.depth + (front ? 0.03 : -0.01)).setAlpha(spr.alpha).setAngle(spr.angle).setVisible(true);
    if (spr.isTinted && spr.tintFill) this.shield.setTintFill(0xff5060); else this.shield.clearTint();
  }
  crownTex(it, b, d) {
    const gg = (it.g | 0) >= 4 ? 4 : (it.g | 0) >= 2 ? 2 : 0, Lk = this.lgLook(it), hue = Math.round(b.hue || 0), sat = b.sat || 1, side = d === 'e' || d === 'se' || d === 'ne' ? 1 : 0, base = `crw3_${side}_${gg}_${hue}_${Lk ? Lk.c.slice(1) : 'x'}`;
    if (!this.textures.exists(base + '_f')) { const C = crownCanvas(gg, hue, sat, Lk && Lk.c, side); this.textures.addCanvas(base + '_f', C.f); this.textures.addCanvas(base + '_b', C.b); }
    return base;
  }
  syncCrown(it, b, d, an, spr, sc, flip) {
    const base = this.crownTex(it, b, d), hw = an[2], cell = 256, ss = Math.abs(spr.scaleX) || sc;
    const side = d === 'e' || d === 'se' || d === 'ne', dx = d === 'e' ? -0.06 : d === 'se' ? -0.03 : d === 'ne' ? -0.04 : 0;
    const cxh = an[0] + dx * hw, cyh = an[1] + hw * CROWN_Y, rx = (cxh - cell / 2) * ss * (flip ? -1 : 1), ry = (cyh - cell * 0.86) * ss, ra = spr.rotation, ca = Math.cos(ra), sa = Math.sin(ra);
    const X = spr.x + rx * ca - ry * sa, Y = spr.y + rx * sa + ry * ca, W = hw * CROWN_W * ss, Hh = W * 0.5;
    for (const [img, k, dz] of [[this.helm, '_f', 0.02], [this.helmB, '_b', -0.005]]) {
      img.setTexture(base + k).setOrigin(0.5, 0.5).setDisplaySize(W, Hh).setFlipX(flip).setPosition(X, Y).setDepth(spr.depth + dz).setAlpha(spr.alpha).setAngle(spr.angle).setVisible(spr.visible);
      if (spr.isTinted && spr.tintFill) img.setTintFill(0xff5060); else img.clearTint();
    }
  }
  syncHelm(S, spr, sc, flip, al) {
    const B = this.get('B'), it = this.vis(S.eq && S.eq.head), b = it && B[it.b];
    const H = this.registry.get('helms'), look = it && (H && H[it.b] ? it.b : b && b.art);
    if (!H || !H[look] || !this.textures.exists('helms')) { this.helm.setVisible(false); if (this.helmB) this.helmB.setVisible(false); return; }
    const fr = (spr.anims && spr.anims.currentFrame && spr.anims.currentFrame.textureFrame) || spr.frame.name || 's_0', [d, idx] = fr.split('_'), act = (spr.texture.key.split('_').pop());
    const A = this.anchors[this.heroKey] || this.anchors.hero_a; const L = A && A[act] && A[act][d]; const an = L && (L[+idx] || L[0]);
    // 1/1 18:41 요청(161): 관은 머리 둘레를 감싸는 띠 — 앞쪽 반은 머리 위(이마 위)에, 뒤쪽 반은 머리 뒤로 가려지게 두 장으로 그린다
    if (b && b.look === 'crown' && an) { this.syncCrown(it, b, d, an, spr, sc, flip); return; }
    if (this.helmB) this.helmB.setVisible(false);
    const r = H[look][d];
    if (!an || !r) { this.helm.setVisible(false); return; }
    const [, , fw, fh, ox, oy, ww] = r, hw = an[2], cell = 256;
    const LZ = b && b.look === 'crown' ? 1.12 : 1, w = ww * hw * LZ, cxh = an[0] + ox * hw + ww * hw / 2, top = an[1] + oy * hw + (LZ > 1 ? ww * hw * 0.16 : 0);
    { const [hk2, hn2] = this.helmTex(it, look, d); if (hn2) this.helm.setTexture(hk2, hn2); else this.helm.setTexture(hk2); } this.helm.setOrigin(0.5, 0);
    // 12/31 투구 점검: 몸 그림의 실제 크기·기울기·뒤집기를 그대로 따라가게(때릴 때 몸이 커지거나 기울어도 머리에 붙어 있게)
    const ss = Math.abs(spr.scaleX) || sc, rx = (cxh - cell / 2) * ss * (flip ? -1 : 1), ry = (top - cell * 0.86) * ss, ra = spr.rotation, ca = Math.cos(ra), sa = Math.sin(ra);
    this.helm.setDisplaySize(w * ss, w * ss * fh / fw);
    this.helm.setFlipX(flip).setPosition(spr.x + rx * ca - ry * sa, spr.y + rx * sa + ry * ca)
      .setDepth(spr.depth + 0.02).setAlpha(spr.alpha).setAngle(spr.angle).setVisible(spr.visible);
    if (spr.isTinted && spr.tintFill) this.helm.setTintFill(0xff5060); else this.helm.clearTint();
  }
  ensureArt2() {
    if (this.textures.exists('lg_art2')) return true;
    const ART = this.get('ART'); if (!ART || !ART.ok || !ART.imgs[2]) return false;
    const t = this.textures.addImage('lg_art2', ART.imgs[2]);
    for (const [k, r] of Object.entries(ART.map)) if (/^hg\d$/.test(k) && (r[4] | 0) === 2) t.add(k, 0, r[0], r[1], r[2], r[3]);
    return true;
  }

  // ---------- 몬스터 ----------
  syncMobs(z) {
    const G = this.get, mobs = G('mobs') || [], V = this.view, P = G('P');
    const drawMob = G('drawMob');
    // 몬스터 머리 위 체력바(맞았거나 싸우는 중이거나 보스일 때)
    if (!this.hpG) this.hpG = this.add.graphics().setDepth(9e6);
    const hg = this.hpG; hg.clear();
    const bar = (m, x, top) => {
      if (m.dead || !(m.mhp > 0)) return;
      const f = Math.max(0, Math.min(1, m.hp / m.mhp));
      if (!m.boss && !m.mid && f >= 1 && !(m.aggro > 0) && !(m.hit > 0)) return;
      const w = m.boss ? 96 : m.mid ? 80 : Math.max(36, Math.min(70, m.r * 1.7)), h = m.boss ? 8 : m.mid ? 7 : 6, bx = x - w / 2, by = top - h - 4;
      hg.fillStyle(0x1a1010, 0.8).fillRoundedRect(bx - 1.5, by - 1.5, w + 3, h + 3, 3);
      hg.fillStyle(m.boss ? 0xb02a5a : m.mid ? 0x9a3ad0 : f > 0.5 ? 0xe2463a : f > 0.25 ? 0xf08a2a : 0xf2c12e, 1).fillRoundedRect(bx, by, Math.max(0.01, w * f), h, 2);
      hg.fillStyle(0xffffff, 0.22).fillRect(bx + 1, by + 1, Math.max(0, w * f - 2), h * 0.35);
      // 12/31 요청: 중간 보스·보스는 체력바 위에 이름을 띄운다
      if ((m.boss || m.mid) && m.name) {
        let t = this.mobNames.get(m);
        if (!t) { t = this.add.text(0, 0, (m.boss ? '☠ ' : '◆ ') + m.name, { fontFamily: '"Do Hyeon", sans-serif', fontSize: m.boss ? '17px' : '15px', color: m.boss ? '#ffd27a' : '#ffb3e6', stroke: '#1a0c08', strokeThickness: 4 }).setOrigin(0.5, 1).setResolution(2); this.mobNames.set(m, t); }
        t.setPosition(x, by - 3).setDepth(9e6 + 1).setVisible(true); t.__seen = this.mobNameTick;
      }
    };
    if (!this.mobNames) this.mobNames = new Map();
    this.mobNameTick = (this.mobNameTick || 0) + 1;
    for (const [mm, t] of this.mobNames) { if (mm.dead || !mobs.includes(mm)) { t.destroy(); this.mobNames.delete(mm); } else if (t.__seen !== this.mobNameTick - 1) t.setVisible(false); }
    for (const m of mobs) {
      const x = this.PX(m.x, m.y), y = this.PY(m.x, m.y);
      if (x < V.vx0 - 100 || x > V.vx1 + 100 || y < V.vy0 - 100 || y > V.vy1 + 160) continue;
      const base = (m.d && (m.d.art || m.t)) || m.t, key = 'mob_' + (m.boss && base === 'moss' ? 'moss' : base);
      if (!this.mobKeys.has(key)) { this.needMob(key); this.ent(m, '', () => drawMob(m), x, y, 260, y, 1, false, true); bar(m, x, y - m.r * 2.9); continue; }
      let s = this.mobSpr.get(m);
      if (!s) {
        s = { spr: this.add.sprite(0, 0, key + '_idle', 's_0').setOrigin(0.5, 0.82), sh: this.add.image(0, 0, 'lg_shadow'), lx: m.x, ly: m.y, dir: 's', fx: null };
        if (m.d && (m.d.hue || (m.d.sat && m.d.sat !== 1) || (m.d.bri && m.d.bri !== 1)) && s.spr.preFX) {
          const cm = s.spr.preFX.addColorMatrix(); if (m.d.hue) cm.hue(m.d.hue); if (m.d.sat && m.d.sat !== 1) cm.saturate(m.d.sat - 1, true); if (m.d.bri && m.d.bri !== 1) cm.brightness(m.d.bri, true);
        }
        this.mobSpr.set(m, s);
      }
      s.seen = this.frame;
      const vx = m.x - s.lx, vy = m.y - s.ly; s.lx = m.x; s.ly = m.y;
      const sp = Math.hypot(vx, vy); s.v = (s.v || 0) * 0.8 + sp * 0.2;
      let ang;
      if (m.lunge > 0 || s.v < 0.3) { const px = this.PX(P.x, P.y), py = this.PY(P.x, P.y); ang = Math.atan2(py - y, px - x); }
      else ang = Math.atan2((vx + vy) * IB, (vx - vy) * IA);
      if (!m.dead) s.dir = dirOf(ang);
      const [sd, flip] = sheetDir(s.dir);
      const act = m.dead ? 'idle' : m.lunge > 0 ? 'attack' : s.v > 0.35 ? 'walk' : 'idle';
      const ak = `${key}_${act}_${sd}`;
      if (this.anims.exists(ak) && s.spr.anims.currentAnim?.key !== ak) s.spr.play(ak);
      const fly = FLY.has(base) || m.d?.dr === 'bat' || m.d?.dr === 'wisp';
      const h = m.r * (m.d?.dr === 'golem' ? 3.1 : fly ? 2.4 : 2.6) * 1.25;
      const sc = h / (192 * 0.62);
      const t = G('now') + (m.ph || 0);
      const hop = fly ? m.r * 0.9 + Math.sin(t * 3) * m.r * 0.22 : 0;
      const da = m.dead ? Math.max(0, m.dt / 0.6) : 1;
      // 12/30 요청 타격감: 맞으면 찌그러졌다 펴지고, 쓰러질 때는 맞은 쪽 반대로 튕겨 날아가며 돈다
      let fx = 0, fy = 0, rot = 0, sx = 1, sy = 1;
      if (m.sq > 0) { const k = m.sq / 0.14; sx = 1 + 0.18 * k; sy = 1 - 0.14 * k; }
      if (m.dead && m.fly) { const tt = 1 - da, ca = Math.cos(m.fa || 0), sa = Math.sin(m.fa || 0), dxs = (ca - sa) * IA, dys = (ca + sa) * IB, nl = Math.hypot(dxs, dys) || 1; fx = dxs / nl * 70 * tt; fy = dys / nl * 30 * tt - Math.sin(tt * Math.PI) * 46; rot = (dxs >= 0 ? 1 : -1) * tt * 2.4; sx = sy = 1 - tt * 0.35; }
      else if (m.dead) { sx = sy = 1 + (1 - da) * 0.3; }
      s.spr.setPosition(x + fx + (m.lunge > 0 ? (flip ? -6 : 6) : 0), y - hop + fy).setScale(sc * sx * (flip ? 1 : 1), sc * sy).setFlipX(flip).setDepth(y).setAlpha(m.dead ? Math.min(1, da * 1.6) : 1).setRotation(rot);
      if (m.hit > 0 || (m.dead && da > 0.75)) s.spr.setTintFill(0xffffff); else s.spr.clearTint();
      s.sh.setPosition(x, y + 1).setScale(m.r / 32 * 1.15, m.r / 32 * 0.9).setDepth(y - 1).setAlpha(fly ? 0.6 * da : da);
      bar(m, x, y - hop - h * 0.8);
    }
  }
}

function shade(hex, k) {
  const [r, g, b] = rgb(hex); const f = v => Math.max(0, Math.min(255, Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k)));
  return '#' + [f(r), f(g), f(b)].map(v => v.toString(16).padStart(2, '0')).join('');
}

// 월계관 그림(투구 칸 크기에 맞춰 캔버스로 그림). d: 바라보는 방향(s, se, e, ne, n), g: 0 은 / 2 금 / 4 빛
// 관 띠: 가로 CROWN_W×머리폭, 세로 그 절반. 띠 가운데는 정수리에서 CROWN_Y×머리폭 아래
const CROWN_W = 0.98, CROWN_Y = 0.27;
function crownCanvas(g, hue, sat, tint, side) {
  const W = 192, H = 96, u = W / CROWN_W; // u = 머리폭 1만큼의 픽셀
  const hh = ((200 + (hue || 0)) % 360 + 360) % 360, sv = Math.max(20, Math.min(80, 48 * (sat || 1)));
  const light = tint || `hsl(${hh} ${sv}% 86%)`, mid = `hsl(${hh} ${sv + 8}% 70%)`, dark = `hsl(${hh} ${sv + 12}% 38%)`;
  const edge = g >= 4 ? '#fffbe6' : g >= 2 ? '#f2c94c' : '#e6edf3', glow = g >= 4 ? `hsl(${hh} 90% 80%)` : null;
  const cx0 = W / 2, cy0 = H / 2, rx = u * (side ? 0.33 : 0.355), ry = u * 0.135, L = u * 0.095;
  const mk = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; return c; };
  const out = { f: mk(), b: mk() };
  for (const part of ['b', 'f']) {
    const x = out[part].getContext('2d'), front = part === 'f';
    const leaf = (px, py, ang, len, shade) => { x.save(); x.translate(px, py); x.rotate(ang); const gr = x.createLinearGradient(-len, 0, len, 0); gr.addColorStop(0, shade ? mid : light); gr.addColorStop(0.6, mid); gr.addColorStop(1, dark); x.fillStyle = gr; x.beginPath(); x.moveTo(-len, 0); x.quadraticCurveTo(-len * 0.1, -len * 0.62, len, 0); x.quadraticCurveTo(-len * 0.1, len * 0.62, -len, 0); x.fill(); x.strokeStyle = edge; x.lineWidth = Math.max(0.8, len * 0.09); x.stroke(); x.strokeStyle = dark; x.lineWidth = Math.max(0.6, len * 0.05); x.beginPath(); x.moveTo(-len * 0.8, 0); x.lineTo(len * 0.8, 0); x.stroke(); x.restore(); };
    // 줄기(띠)
    x.strokeStyle = mid; x.lineWidth = Math.max(1.2, u * 0.018); x.beginPath(); x.ellipse(cx0, cy0, rx, ry, 0, front ? 0 : Math.PI, front ? Math.PI : Math.PI * 2); x.stroke();
    if (glow) { x.shadowColor = glow; x.shadowBlur = 6; }
    // 잎: 뒤(정수리 쪽 가운데)에서 앞(이마 가운데)으로 양쪽에서 모여 오는 월계관. 앞 가운데는 살짝 비운다
    const N = 12;
    for (const sd of [-1, 1]) for (let i = 0; i < N; i++) {
      const t = (i + 0.5) / N, th = Math.PI / 2 + sd * (Math.PI * 0.08 + t * Math.PI * 0.9); // 앞 가운데(π/2)에서 시작해 뒤로
      const isF = Math.sin(th) > 0; if (isF !== front) continue;
      const px = cx0 + Math.cos(th) * rx, py = cy0 + Math.sin(th) * ry, tx = -Math.sin(th) * rx, ty = Math.cos(th) * ry, ta = Math.atan2(ty, tx) + (sd > 0 ? Math.PI : 0);
      const out2 = i % 2 ? 1 : -1, tilt = 0.32 * out2, len = L * (isF ? 1 : 0.85) * (0.85 + 0.3 * Math.abs(Math.cos(th)));
      leaf(px + Math.cos(ta + tilt) * len * 0.55, py + Math.sin(ta + tilt) * len * 0.55 - (out2 > 0 ? len * 0.18 : 0), ta + tilt, len, !isF);
    }
    x.shadowBlur = 0;
    if (front && !side) { x.fillStyle = g >= 4 ? '#ffffff' : g >= 2 ? '#f2c94c' : light; x.strokeStyle = dark; x.lineWidth = 1; x.beginPath(); x.arc(cx0, cy0 + ry, Math.max(2.2, L * 0.3), 0, Math.PI * 2); x.fill(); x.stroke(); }
  }
  return out;
}
function laurelCanvas(W, H, d, g, hue, sat, tint) {
  // 1/1 요청: 잎 색은 같은 세트 갑옷 색(서리꽃은 얼음빛 파랑)에 맞추고, 등급은 잎 가장자리 빛으로만(은·금·빛)
  const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d');
  const hh = ((200 + (hue || 0)) % 360 + 360) % 360, sv = Math.max(20, Math.min(80, 48 * (sat || 1)));
  const light = tint || `hsl(${hh} ${sv}% 86%)`, mid = `hsl(${hh} ${sv + 8}% 72%)`, dark = `hsl(${hh} ${sv + 10}% 42%)`;
  const edge = g >= 4 ? '#fffbe6' : g >= 2 ? '#f2c94c' : '#e6edf3', glow = g >= 4 ? `hsl(${hh} 90% 80%)` : null;
  const back = d === 'n' || d === 'ne', side = d === 'e' || d === 'ne' || d === 'se';
  const cx0 = W / 2, cy0 = H * 0.62, rx = W * (side ? 0.36 : 0.4), ry = H * (side ? 0.2 : 0.24), L = Math.max(4, Math.min(W * 0.13, H * 0.44));
  const leaf = (px, py, ang, len, dim) => { x.save(); x.translate(px, py); x.rotate(ang); const gr = x.createLinearGradient(0, -len, 0, len); gr.addColorStop(0, light); gr.addColorStop(0.55, mid); gr.addColorStop(1, dark); x.globalAlpha = dim ? 0.82 : 1; x.fillStyle = gr; x.beginPath(); x.moveTo(0, -len); x.quadraticCurveTo(len * 0.7, 0, 0, len); x.quadraticCurveTo(-len * 0.7, 0, 0, -len); x.fill(); x.strokeStyle = edge; x.lineWidth = Math.max(0.7, len * 0.12); x.stroke(); x.globalAlpha = 1; x.strokeStyle = dark; x.lineWidth = Math.max(0.5, len * 0.07); x.beginPath(); x.moveTo(0, -len * 0.8); x.lineTo(0, len * 0.8); x.stroke(); x.restore(); };
  // 가는 줄기(관의 테)
  x.strokeStyle = mid; x.lineWidth = Math.max(1, H * 0.035); x.beginPath(); x.ellipse(cx0, cy0, rx, ry, 0, 0, Math.PI * 2); x.stroke();
  if (glow) { x.shadowColor = glow; x.shadowBlur = Math.max(3, W * 0.06); }
  const n = 8;
  for (const pass of [0, 1]) for (const sd of [-1, 1]) for (let i = 0; i < n; i++) {
    const u = (i + 0.5) / n, th = u * Math.PI * 0.96, px = cx0 + Math.sin(sd * th) * rx, py = cy0 - Math.cos(th) * ry * (back ? -1 : 1);
    const front = back ? u < 0.5 : u > 0.5; if ((pass === 0) === front) continue;
    const tang = Math.atan2(Math.sin(th) * ry * (back ? -1 : 1), sd * Math.cos(th) * rx);
    leaf(px, py, tang + Math.PI / 2 + (i % 2 ? 0.65 : -0.65), L * (front ? 1 : 0.78), !front);
  }
  if (!back) { x.shadowBlur = 0; x.fillStyle = g >= 4 ? '#ffffff' : g >= 2 ? '#f2c94c' : light; x.strokeStyle = dark; x.lineWidth = 0.8; x.beginPath(); x.arc(cx0, cy0 + ry, Math.max(1.6, L * 0.34), 0, Math.PI * 2); x.fill(); x.stroke(); }
  return c;
}

// 1/1 요청(140): 창 — 칼날 자리에서 찾은 손 위치·방향을 따라 긴 자루와 창날을 그린다(단계별 색)
const SPEAR_C = { 1: ['#c9925a', '#8a5a2e', '#d8c6a0'], 2: ['#b77a3e', '#7a4a22', '#e0a050'], 3: ['#a06a3a', '#5e3a1e', '#eef4ff'], 4: ['#8a72b0', '#4e3c70', '#b48cff'], 5: ['#b9cedb', '#6f8798', '#aef0ff'] };
const GEAR_HAND = { lc1: [5, 3, 246, 250], lc2: [260, 3, 247, 250], lc3: [517, 3, 246, 250], lc4: [772, 3, 247, 250], lc5: [1029, 3, 245, 250], gs1: [8, 259, 240, 250], gs2: [263, 259, 241, 250], gs3: [519, 259, 241, 250], gs4: [775, 259, 241, 250], gs5: [1032, 259, 239, 250] };
// 그림 속 무기는 왼쪽 아래(손잡이 끝)에서 오른쪽 위(끝)로 놓여 있다. 그 대각선을 (x0,y0)→(x1,y1)에 맞춰 그린다
function drawGearDiag(g, img, r, x0, y0, x1, y1) {
  const [ox, oy, w, h] = r, bx = 0.03, by = 0.97, tx = 0.97, ty = 0.03, D = Math.hypot((tx - bx) * w, (ty - by) * h), T = Math.hypot(x1 - x0, y1 - y0), s = T / D;
  const a = Math.atan2(y1 - y0, x1 - x0), b = Math.atan2((ty - by) * h, (tx - bx) * w);
  g.save(); g.translate(x0, y0); g.rotate(a - b); g.scale(s, s); g.drawImage(img, ox, oy, w, h, -bx * w, -by * h, w, h); g.restore();
}
function drawSpear(g, d, cell, k, act, img) {
  const C = SPEAR_C[k] || SPEAR_C[1], bl = Math.hypot(d.tip[0] - d.hilt[0], d.tip[1] - d.hilt[1]), rest = act === 'idle' || act === 'walk' || act === 'hurt';
  // 서 있거나 걸을 때는 창끝이 위(뒤)로 가게 거꾸로 쥔다. 칼이 아래를 향한 자세 그대로 그리면 창끝이 땅에 닿아 보인다
  let ux = (d.tip[0] - d.hilt[0]) / bl, uy = (d.tip[1] - d.hilt[1]) / bl; if (rest) { const bx0 = d.e.fi * cell + d.e.an[0], sd = d.hilt[0] >= bx0 ? 1 : -1, l = Math.hypot(0.28, 1); ux = sd * 0.28 / l; uy = -1 / l; }
  const L = bl * 1.9, back = bl * (rest ? 0.75 : 0.45), x0 = d.hilt[0] - ux * back, y0 = d.hilt[1] - uy * back, x1 = d.hilt[0] + ux * (L - back), y1 = d.hilt[1] + uy * (L - back), nx = -uy, ny = ux, hw = Math.max(1.6, bl * 0.045);
  g.save(); g.beginPath(); g.rect(d.e.fi * cell, d.e.r * cell, cell, cell); g.clip(); g.globalCompositeOperation = 'destination-over';
  if (img && img.naturalWidth) { const hl0 = bl * 0.42; drawGearDiag(g, img, GEAR_HAND['lc' + Math.max(1, Math.min(5, k | 0))], x0, y0, x1 + ux * hl0, y1 + uy * hl0); g.restore(); return; }
  // 창날(나뭇잎 모양)
  const hl = bl * 0.42, hx = x1 + ux * hl, hy = y1 + uy * hl, bw = Math.max(3.5, bl * 0.13);
  g.fillStyle = C[2]; g.strokeStyle = 'rgba(30,20,30,.85)'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(x1, y1); g.quadraticCurveTo(x1 + ux * hl * 0.35 + nx * bw, y1 + uy * hl * 0.35 + ny * bw, hx, hy); g.quadraticCurveTo(x1 + ux * hl * 0.35 - nx * bw, y1 + uy * hl * 0.35 - ny * bw, x1, y1); g.fill(); g.stroke();
  g.strokeStyle = 'rgba(255,255,255,.7)'; g.lineWidth = 1; g.beginPath(); g.moveTo(x1 + ux * 2, y1 + uy * 2); g.lineTo(hx - ux * 3, hy - uy * 3); g.stroke();
  // 날 밑 장식
  g.fillStyle = k >= 4 ? C[2] : '#d9b24a'; g.beginPath(); g.moveTo(x1 + nx * bw * 0.8, y1 + ny * bw * 0.8); g.lineTo(x1 - nx * bw * 0.8, y1 - ny * bw * 0.8); g.lineTo(x1 - ux * 4, y1 - uy * 4); g.closePath(); g.fill();
  // 자루
  g.strokeStyle = 'rgba(40,24,14,.7)'; g.lineWidth = hw * 2 + 1; g.lineCap = 'round'; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke();
  const gr = g.createLinearGradient(x0 + nx * hw, y0 + ny * hw, x0 - nx * hw, y0 - ny * hw); gr.addColorStop(0, C[0]); gr.addColorStop(1, C[1]);
  g.strokeStyle = gr; g.lineWidth = hw * 2; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke();
  g.restore();
}

// 방패 그림: 단계별 색(나무·청동·은·별철·서리, 높은 층은 그 세트 색), 앞·옆·뒤
// 1/1 요청 160: 방패는 등급별 방패 그림(gear_ico)으로. 옆모습은 얇게, 뒷모습은 뒤판(어둡게)
const GEAR_SH = { 1: [4, 132, 120, 120], 2: [143, 132, 98, 120], 3: [271, 132, 97, 120], 4: [400, 132, 96, 120], 5: [527, 132, 97, 120] };
let GEAR_ICO = null;
function gearIco() { if (!GEAR_ICO) { GEAR_ICO = new Image(); GEAR_ICO.src = 'legacy/art/gear_ico.png'; } return GEAR_ICO.complete && GEAR_ICO.naturalWidth ? GEAR_ICO : null; }
// 1/2: 그림 속 방패 칸(분홍 덩어리)에 찬 방패 그림을 입힌다. 분홍의 밝기를 그늘로 살리고, 팔에 가린 곳은 그대로 가려진다
function fillShield(q, W, SB, SH) {
  const im = SH.img; let D = im.__sd;
  if (!D) { const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const x = c.getContext('2d'); x.drawImage(im, 0, 0); const d = x.getImageData(0, 0, c.width, c.height).data; let x0 = 1e9, y0 = 1e9, x1 = -1, y1 = -1, sr = 0, sg = 0, sb = 0, n = 0;
    for (let y = 0; y < c.height; y++) for (let xx = 0; xx < c.width; xx++) { const o = (y * c.width + xx) * 4; if (d[o + 3] > 128) { if (xx < x0) x0 = xx; if (xx > x1) x1 = xx; if (y < y0) y0 = y; if (y > y1) y1 = y; sr += d[o]; sg += d[o + 1]; sb += d[o + 2]; n++; } }
    D = im.__sd = { d, w: c.width, x0, y0, aw: x1 - x0 + 1, ah: y1 - y0 + 1, avg: n ? [sr / n, sg / n, sb / n] : [120, 90, 60] }; }
  const pink = (o) => q[o] > q[o + 1] + 45 && q[o + 2] > q[o + 1] + 45 && Math.abs(q[o] - q[o + 2]) < 110;
  for (const b of SB.values()) {
    const bw = b.x1 - b.x0 + 1, bh = b.y1 - b.y0 + 1, set = new Set(b.px);
    // 가장자리의 흐린 분홍(테두리와 섞인 점)도 한 겹 넣는다
    for (const u of b.px) { const ux = u % W; for (const v2 of [u - 1, u + 1, u - W, u + W]) { if (set.has(v2) || Math.abs((v2 % W) - ux) > 1 || v2 < 0 || v2 * 4 >= q.length) continue; if (q[v2 * 4 + 3] > 20 && pink(v2 * 4)) set.add(v2); } }
    for (const u of set) { const ux = u % W, uy = (u / W) | 0, o = u * 4;
      const fx = ((ux - b.x0 + 0.5) / bw) * 0.9 + 0.05, fy = ((uy - b.y0 + 0.5) / bh) * 0.9 + 0.05, sx = Math.min(D.w - 1, D.x0 + Math.floor(fx * D.aw)), sy = D.y0 + Math.floor(fy * D.ah), so = (sy * D.w + sx) * 4;
      const ar = D.d[so + 3] > 100 ? [D.d[so], D.d[so + 1], D.d[so + 2]] : [D.avg[0] * 0.45, D.avg[1] * 0.45, D.avg[2] * 0.45];
      const R = q[o], G = q[o + 1], Bv = q[o + 2], v = Math.max(R, Bv) / 255, sh = Math.max(0.5, Math.min(1.12, v / 0.92)), m = Math.max(0, Math.min(1, (Math.min(R, Bv) - G) / 170));
      q[o] = R * (1 - m) + ar[0] * sh * m; q[o + 1] = G * (1 - m) + ar[1] * sh * m; q[o + 2] = Bv * (1 - m) + ar[2] * sh * m; }
  }
}
function shieldCanvas(view, t, hue, g) {
  const im = gearIco();
  if (im) { const r = GEAR_SH[Math.max(1, Math.min(5, t | 0))], W = 64, H = 80, c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d');
    if (hue != null) x.filter = `hue-rotate(${hue}deg) saturate(1.15)`;
    const s = Math.min(W / r[2], H / r[3]), w = r[2] * s, h = r[3] * s;
    if (view === 'back') { x.filter = (hue != null ? `hue-rotate(${hue}deg) ` : '') + 'brightness(.55) saturate(.7)'; x.translate(W, 0); x.scale(-1, 1); }
    x.drawImage(im, r[0], r[1], r[2], r[3], (W - w) / 2, (H - h) / 2, w, h);
    if (view === 'back') { x.setTransform(1, 0, 0, 1, 0, 0); x.filter = 'none'; x.fillStyle = 'rgba(90,60,35,.9)'; x.fillRect(W * .44, H * .3, W * .12, H * .4); }
    return c; }
  return shieldCanvasP(view, t, hue, g);
}
function shieldCanvasP(view, t, hue, g) {
  const W = 64, H = 80, c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d');
  const P = { 1: ['#c48a52', '#7a4a24', null], 2: ['#e0a45a', '#8a5a22', '#ffe08a'], 3: ['#e6edf4', '#8696a6', '#5a8fd8'], 4: ['#9a82d6', '#4e3c80', '#ffd34a'], 5: ['#c7ecff', '#5fa8d0', '#ffffff'] }[t] || ['#c48a52', '#7a4a24', null];
  let [face, rim, emb] = P; if (hue != null) { const hh = ((200 + hue) % 360 + 360) % 360; face = `hsl(${hh} 55% 78%)`; rim = `hsl(${hh} 45% 38%)`; emb = '#ffe9a6'; }
  const shape = () => { x.beginPath(); x.moveTo(W * 0.1, H * 0.08); x.lineTo(W * 0.9, H * 0.08); x.lineTo(W * 0.9, H * 0.45); x.quadraticCurveTo(W * 0.88, H * 0.8, W * 0.5, H * 0.96); x.quadraticCurveTo(W * 0.12, H * 0.8, W * 0.1, H * 0.45); x.closePath(); };
  if (view === 'side') { x.fillStyle = rim; x.strokeStyle = 'rgba(30,18,10,.85)'; x.lineWidth = 3; x.beginPath(); x.ellipse(W / 2, H / 2, W * 0.2, H * 0.44, 0, 0, Math.PI * 2); x.fill(); x.stroke(); x.fillStyle = face; x.beginPath(); x.ellipse(W / 2 + 4, H / 2, W * 0.1, H * 0.38, 0, 0, Math.PI * 2); x.fill(); return c; }
  if (g >= 3) { x.shadowColor = g >= 4 ? '#ffd34a' : '#c9a6ff'; x.shadowBlur = 8; }
  shape(); x.fillStyle = 'rgba(30,18,10,.9)'; x.fill(); x.shadowBlur = 0;
  x.save(); x.translate(W / 2, H / 2); x.scale(0.86, 0.88); x.translate(-W / 2, -H / 2); shape();
  if (view === 'back') { x.fillStyle = '#7a5230'; x.fill(); x.clip(); x.strokeStyle = 'rgba(40,24,12,.6)'; x.lineWidth = 1.5; for (let i = 1; i < 5; i++) { x.beginPath(); x.moveTo(W * i / 5, 0); x.lineTo(W * i / 5, H); x.stroke(); } x.fillStyle = '#4a3020'; x.fillRect(W * 0.2, H * 0.35, W * 0.6, H * 0.1); x.restore(); return c; }
  const gr = x.createLinearGradient(0, 0, W, H); gr.addColorStop(0, face); gr.addColorStop(1, rim); x.fillStyle = gr; x.fill(); x.restore();
  x.lineWidth = 3.5; x.strokeStyle = rim; x.save(); x.translate(W / 2, H / 2); x.scale(0.86, 0.88); x.translate(-W / 2, -H / 2); shape(); x.stroke(); x.restore();
  if (emb) { x.fillStyle = emb; x.strokeStyle = 'rgba(30,18,10,.7)'; x.lineWidth = 1.2; x.beginPath(); const cx0 = W / 2, cy0 = H * 0.44, R = W * 0.17; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? R * 0.45 : R; x.lineTo(cx0 + Math.cos(a) * r, cy0 + Math.sin(a) * r); } x.closePath(); x.fill(); x.stroke(); }
  else { x.fillStyle = rim; x.beginPath(); x.arc(W / 2, H * 0.44, W * 0.1, 0, Math.PI * 2); x.fill(); }
  x.fillStyle = 'rgba(255,255,255,.35)'; x.beginPath(); x.ellipse(W * 0.34, H * 0.26, W * 0.08, H * 0.12, -0.4, 0, Math.PI * 2); x.fill();
  return c;
}
window.__shieldIco = (t, hue, g) => { try { return shieldCanvas('front', Math.min(5, t || 1), hue, g | 0).toDataURL(); } catch (e) { return null; } };
