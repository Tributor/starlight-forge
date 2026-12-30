// 아이템 정의. 아이콘(icon)은 아틀라스 프레임 이름. 그림이 없으면 자동 생성 아이콘을 쓴다.
let uidSeq = Date.now() % 1e6;
export const GRADES = [
  { k: 'common', n: '일반', c: '#b7c0cc', m: 1 },
  { k: 'fine', n: '고급', c: '#4fd27a', m: 1.3 },
  { k: 'rare', n: '희귀', c: '#4d9cff', m: 1.7 },
  { k: 'epic', n: '걸작', c: '#b36bff', m: 2.25 },
  { k: 'legend', n: '전설', c: '#ffa31a', m: 3 },
  { k: 'myth', n: '신화', c: '#ff4d6d', m: 4 }
];

export const SLOTS = { weapon: '무기', head: '머리', body: '몸', hands: '손', feet: '발', ring: '반지', neck: '목걸이' };

export const ITEMS = {
  sword_wood: { n: '나무 검', slot: 'weapon', wtype: 'sword', atk: 6, tier: 1 },
  sword_iron: { n: '철 장검', slot: 'weapon', wtype: 'sword', atk: 14, tier: 2 },
  bow_wood: { n: '사냥꾼 활', slot: 'weapon', wtype: 'bow', atk: 5, tier: 1 },
  staff_wood: { n: '견습 지팡이', slot: 'weapon', wtype: 'staff', atk: 5, tier: 1 },
  robe_grass: { n: '풀잎 로브', slot: 'body', def: 3, hp: 20, tier: 1 },
  armor_leather: { n: '가죽 갑옷', slot: 'body', def: 6, hp: 40, tier: 2 },
  hat_leaf: { n: '잎사귀 모자', slot: 'head', def: 1, hp: 10, tier: 1 },
  boots_cloth: { n: '천 신발', slot: 'feet', def: 1, spd: 4, tier: 1 },
  gloves_gen: { n: '가죽 장갑', slot: 'hands', def: 1, tier: 1 },
  pot_s: { n: '회복 물약', stack: true, use: { heal: 0.35 }, tier: 1 },
  pot_m: { n: '상급 회복 물약', stack: true, use: { heal: 0.7 }, tier: 2 },
  // 보스 고유 장비 (층마다 하나씩 늘려 간다)
  u_moss_crown: { n: '이끼 왕관', slot: 'head', def: 4, hp: 60, tier: 2, unique: 1, opt: ['보스에게 주는 피해 +8%'] }
};

export const MATS = {
  wood: { n: '나무토막' }, fiber: { n: '풀잎 섬유' }, herb: { n: '들풀 약초' }, ore: { n: '철광석' },
  jelly: { n: '끈끈이 젤리' }, leather: { n: '질긴 가죽' }, spore: { n: '포자 가루' }, feather: { n: '솜깃털' },
  essence: { n: '혼불 정수' }, dust: { n: '별가루' }
};

export function makeItem(id, o = {}) {
  const def = ITEMS[id];
  if (!def) throw new Error('item ' + id);
  return { uid: 'i' + (uidSeq++).toString(36), id, qty: o.qty || 1, grade: o.grade || 0, enh: o.enh || 0, opts: o.opts || [] };
}

export function itemDef(it) { return it.base ? { ...ITEMS[it.id], ...it.base } : ITEMS[it.id]; }
export function itemName(it) { const d = itemDef(it); return (it.enh ? `+${it.enh} ` : '') + d.n; }

export function itemPower(it) {
  if (!it) return { atk: 0, def: 0, hp: 0, spd: 0 };
  const d = itemDef(it), g = GRADES[it.grade || 0].m, e = 1 + (it.enh || 0) * 0.08;
  return { atk: (d.atk || 0) * g * e, def: (d.def || 0) * g * e, hp: (d.hp || 0) * g * e, spd: d.spd || 0 };
}

// 층에 맞는 장비 굴리기 (드랍용). 등급은 층·정예·보스에 따라 올라간다.
const GEN = {
  weapon: [['sword', '검', 'atk', 1.0], ['bow', '활', 'atk', 0.9], ['staff', '지팡이', 'atk', 0.95]],
  body: [['armor', '갑옷', 'def', 1.0]], head: [['helm', '투구', 'def', 0.45]], hands: [['glove', '장갑', 'def', 0.35]], feet: [['boots', '장화', 'def', 0.35]]
};
const PREFIX = ['풀내음', '물안개', '달그늘', '가시', '은망치', '모래시계', '별무덤', '잿불', '서리등불', '하늘정원'];
export function rollGear(floor, lv, rng, bonus = 0) {
  const slot = rng.weighted([['weapon', 3], ['body', 2], ['head', 1.5], ['hands', 1.2], ['feet', 1.2]]);
  const [wtype, noun, stat, k] = rng.pick(GEN[slot]);
  const grade = Math.min(5, rng.weighted([[0, 60], [1, 28], [2, 9 + bonus * 6], [3, 2.5 + bonus * 4], [4, 0.4 + bonus * 2], [5, bonus * 0.4]]));
  const base = { n: `${PREFIX[(floor - 1) % 10]} ${noun}`, slot, tier: floor };
  if (slot === 'weapon') { base.wtype = wtype; base.atk = Math.round((6 + lv * 2.4) * k); }
  else { base.def = Math.round((2 + lv * 0.8) * k); base.hp = Math.round((10 + lv * 6) * k); }
  const id = slot === 'weapon' ? `${wtype}_wood` : slot === 'body' ? 'armor_leather' : slot === 'head' ? 'hat_leaf' : slot === 'feet' ? 'boots_cloth' : 'gloves_gen';
  return { ...makeItem(id, { grade }), base };
}
