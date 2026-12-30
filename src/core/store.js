// 게임 상태의 단일 출처. 모든 변경은 dispatch(액션) 으로만 한다.
// 이렇게 해 두면 나중에 협동 서버가 같은 액션을 검증·동기화할 수 있다.
import { bus } from './EventBus.js';
import { SAVE_KEY, MAX_LEVEL } from '../config.js';
import { expToNext, playerStats } from '../systems/progression.js';
import { ITEMS, makeItem, itemDef } from '../data/items.js';

export function freshState() {
  return {
    version: 1,
    createdAt: Date.now(),
    player: { name: '견습 장인', lv: 1, exp: 0, hp: 100, mp: 40, gold: 50, look: 'hero_a' },
    floor: { cur: 1, zone: 'town', maxUnlocked: 1, cleared: {}, bossKills: {} },
    equip: { weapon: makeItem('sword_wood'), body: null, head: null, hands: null, feet: null, ring: null, neck: null },
    bag: [makeItem('pot_s', { qty: 3 })],
    mats: {},
    stats: { kills: 0, deaths: 0, playMs: 0 },
    quests: { done: {}, active: null },
    settings: { sound: true, autoAttack: true }
  };
}

const ACTIONS = {
  gainExp(s, { amount }) {
    const p = s.player; let ups = 0;
    p.exp += amount;
    while (p.lv < MAX_LEVEL && p.exp >= expToNext(p.lv)) { p.exp -= expToNext(p.lv); p.lv++; ups++; }
    if (ups) { const st = playerStats(s); p.hp = st.maxHp; p.mp = st.maxMp; bus.emit('levelUp', { lv: p.lv, ups }); }
  },
  gainGold(s, { amount }) { s.player.gold += amount; },
  damagePlayer(s, { amount }) { s.player.hp = Math.max(0, s.player.hp - amount); },
  healPlayer(s, { amount }) { const st = playerStats(s); s.player.hp = Math.min(st.maxHp, s.player.hp + amount); },
  useMp(s, { amount }) { s.player.mp = Math.max(0, s.player.mp - amount); },
  regen(s, { hp, mp }) { const st = playerStats(s); s.player.hp = Math.min(st.maxHp, s.player.hp + hp); s.player.mp = Math.min(st.maxMp, s.player.mp + mp); },
  revive(s) { const st = playerStats(s); s.player.hp = st.maxHp; s.player.mp = st.maxMp; s.stats.deaths++; },
  addMat(s, { id, qty = 1 }) { s.mats[id] = (s.mats[id] || 0) + qty; },
  addItem(s, { item }) {
    const def = ITEMS[item.id];
    if (def?.stack) {
      const ex = s.bag.find(b => b.id === item.id);
      if (ex) { ex.qty += item.qty || 1; return; }
    }
    item.isNew = true;
    s.bag.push(item);
  },
  useItem(s, { uid }) {
    const i = s.bag.findIndex(b => b.uid === uid); if (i < 0) return;
    const it = s.bag[i], def = ITEMS[it.id];
    if (def.use?.heal) { const st = playerStats(s); s.player.hp = Math.min(st.maxHp, s.player.hp + st.maxHp * def.use.heal); }
    if (--it.qty <= 0) s.bag.splice(i, 1);
  },
  equipItem(s, { uid }) {
    const i = s.bag.findIndex(b => b.uid === uid); if (i < 0) return;
    const it = s.bag[i], slot = itemDef(it).slot; if (!slot) return;
    s.bag.splice(i, 1);
    if (s.equip[slot]) s.bag.push(s.equip[slot]);
    s.equip[slot] = it;
  },
  seenBag(s) { s.bag.forEach(b => { b.isNew = false; }); },
  enterZone(s, { floor, zone }) { s.floor.cur = floor; s.floor.zone = zone; },
  bossKilled(s, { floor }) {
    s.floor.bossKills[floor] = (s.floor.bossKills[floor] || 0) + 1;
    s.floor.cleared[floor] = true;
    s.floor.maxUnlocked = Math.max(s.floor.maxUnlocked, floor + 1);
  },
  kill(s) { s.stats.kills++; },
  tick(s, { ms }) { s.stats.playMs += ms; },
  setting(s, { key, value }) { s.settings[key] = value; }
};

class Store {
  constructor() { this.state = this.load() || freshState(); this.dirty = false; }
  dispatch(type, payload = {}) {
    const fn = ACTIONS[type];
    if (!fn) throw new Error('unknown action ' + type);
    fn(this.state, payload);
    this.dirty = true;
    bus.emit('state', { type, payload, state: this.state });
  }
  get stats() { return playerStats(this.state); }
  save() {
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(this.state)); this.dirty = false; } catch (e) { /* 저장 공간 부족 등 */ }
  }
  load() {
    try { const raw = localStorage.getItem(SAVE_KEY); if (!raw) return null; const s = JSON.parse(raw); return migrate(s); } catch { return null; }
  }
  hasSave() { try { return !!localStorage.getItem(SAVE_KEY); } catch { return false; } }
  reset() { this.state = freshState(); this.save(); bus.emit('state', { type: 'reset', state: this.state }); }
}

function migrate(s) {
  const base = freshState();
  // 새 필드가 생기면 기본값을 채운다
  for (const k of Object.keys(base)) if (s[k] === undefined) s[k] = base[k];
  return s;
}

export const store = new Store();
