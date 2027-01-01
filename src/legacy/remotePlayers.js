// 온라인(online.js)으로 같은 구역에 있는 다른 모험가를 새 엔진으로 그린다.
// 내 캐릭터를 그리는 syncPlayer 를 그대로 다시 쓰되, 잠깐 그 사람의 장비·머리색·무기 종류로 바꿔 끼운다.
// 그래서 장비를 바꾸면 다른 사람 화면에서도 그 모습(갑옷·투구·칼 색·각성 빛)이 똑같이 보인다.
const SLOT_KEYS = ['player', 'pShadow', 'prev', 'Pp', 'swN', 'swT', 'swCrit', 'heroKey', 'aura', 'auraP', 'helm'];

function fakeState(r, B) {
  const L = r.look || {};
  const eq = {};
  for (const [k, v] of Object.entries(L.eq || {})) if (v && B[v.b]) eq[k] = { b: v.b, g: v.g | 0, e: v.e | 0, sk: v.sk || null, aw: v.aw ? 1 : 0, jp: v.jp ? 1 : 0, subs: [], v: 1 };
  return { eq, look: L.look || {}, name: r.nm };
}
function fakeP(r, now) {
  const a = r.a || 'idle';
  // 공격 동작은 0.38초마다 새로 휘두르는 것처럼 보이게
  const ph = (now * 1000 / 380) % 1;
  return {
    face: typeof r.f === 'number' ? r.f : Math.PI / 2, moving: a === 'walk', dead: a === 'dead' ? 1 : 0,
    swing: a === 'atk' ? 0.25 * (1 - ph) + 0.001 : 0, gather: a === 'gather' ? { n: { k: 'tree' } } : null,
    hurt: 0, inv: 0, dash: 0, spin: 0, spd: 165,
  };
}

export function syncRemotes(scene) {
  const ON = window.SFON, NETB = window.SFNET;
  const list = scene.remotes || (scene.remotes = new Map());
  const S = scene.get('S');
  const live = new Set();
  if (ON && ON.room && NETB && S && ON.rp) {
    const B = scene.get('B'), HC = NETB.HCOL || [], now = performance.now() / 1000, g0 = scene.get;
    for (const r of ON.rp.values()) {
      if (r.z !== S.zone || r.x == null) continue;
      live.add(r.pid);
      let o = list.get(r.pid);
      if (!o) {
        o = {
          player: scene.add.sprite(0, 0, 'hero_a_idle', 's_0').setOrigin(0.5, 0.86),
          pShadow: scene.add.image(0, 0, 'lg_shadow'),
          helm: scene.add.image(0, 0, '__DEFAULT').setOrigin(0.5, 1).setVisible(false),
          prev: { swing: 0, combo: 0 }, swN: 0, swT: -9, swCrit: 0, heroKey: 'hero_a', aura: null, auraP: null, Pp: [0, 0],
        };
        list.set(r.pid, o);
      }
      const fs = fakeState(r, B), fp = fakeP(r, now);
      const hi = fs.look && fs.look.hc, hc = hi > 0 && HC[hi] ? HC[hi][1] : null;
      const w = fs.eq.weapon, wt = w && B[w.b] ? B[w.b].wt || 'sword' : 'sword';
      o.Pp = [scene.PX(r.x, r.y), scene.PY(r.x, r.y)];
      // 내 것 잠깐 치워 두고 그 사람 것으로
      const keep = {};
      for (const k of SLOT_KEYS) { keep[k] = scene[k]; scene[k] = o[k]; }
      scene.get = (k) => (k === 'S' ? fs : k === 'hairColNow' ? () => hc : k === 'wtype' ? () => wt : g0(k));
      try { scene.syncPlayer(fp, fs); } catch (e) { /* 그림이 덜 온 동안은 다음 프레임에 */ }
      finally {
        for (const k of SLOT_KEYS) { o[k] = scene[k]; scene[k] = keep[k]; }
        scene.get = g0;
      }
      o.player.setVisible(true); o.pShadow.setVisible(true);
      r.ph = 1;
    }
  }
  for (const [pid, o] of list) {
    if (live.has(pid)) continue;
    o.player.destroy(); o.pShadow.destroy(); o.helm.destroy();
    if (o.aura) { o.aura.destroy(); (o.auraP || []).forEach((c) => c.destroy()); }
    list.delete(pid);
    const r = ON && ON.rp && ON.rp.get(pid); if (r) r.ph = 0;
  }
}
