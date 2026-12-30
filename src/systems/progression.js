// 레벨·능력치 곡선. 101층 동안 1→1000 레벨을 기준으로 잡는다.
import { itemPower } from '../data/items.js';
import { MAX_FLOOR, MAX_LEVEL } from '../config.js';

export function expToNext(lv) { return Math.floor(20 * Math.pow(lv, 1.55) + 30 * lv); }

// 층별 권장 레벨: 1층 1, 10층 약 40, 50층 약 420, 101층 1000
export function floorLevel(f) {
  const t = (Math.min(f, MAX_FLOOR) - 1) / (MAX_FLOOR - 1);
  return Math.max(1, Math.round(1 + (MAX_LEVEL - 1) * Math.pow(t, 1.35)));
}

export function playerStats(s) {
  const lv = s.player.lv;
  let atk = 8 + lv * 2.2, def = 2 + lv * 0.9, maxHp = 100 + lv * 18, maxMp = 40 + lv * 3, spd = 3.6; // 기존판(165px/s, 몸 크기 대비) 보다 약 7% 느리게: 사용자 요청
  for (const k of Object.keys(s.equip)) {
    const p = itemPower(s.equip[k]);
    atk += p.atk; def += p.def; maxHp += p.hp; spd += p.spd * 0.02;
  }
  return { atk: Math.round(atk), def: Math.round(def), maxHp: Math.round(maxHp), maxMp: Math.round(maxMp), spd, crit: 0.08, critDmg: 1.6 };
}

// 몬스터 능력치: 기본값 × 층 배율 × 등급 배율
export function mobStats(base, floor, tierMul = 1) {
  const L = floorLevel(floor);
  const k = 1 + (L - 1) * 0.11;
  return {
    lv: L,
    hp: Math.round(base.hp * k * k * 0.35 * tierMul + base.hp),
    atk: Math.round(base.atk * k * tierMul),
    def: Math.round(L * 0.6),
    exp: Math.round(base.exp * k * 1.2 * tierMul),
    gold: Math.round(base.gold * k * tierMul)
  };
}

export function damage(atk, def, mul = 1, crit = false, critDmg = 1.6) {
  const raw = atk * mul * (crit ? critDmg : 1);
  const v = raw * (100 / (100 + def * 2.5));
  return Math.max(1, Math.round(v * (0.9 + Math.random() * 0.2)));
}
