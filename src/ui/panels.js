import { music } from '../audio/music.js';
// 창(가방·층 이동·공방·설정·대화). 한 번에 하나만 열린다.
import { bus } from '../core/EventBus.js';
import { store } from '../core/store.js';
import { GRADES, SLOTS, itemDef, itemName, itemPower, MATS } from '../data/items.js';
import { getFloor } from '../data/floors.js';
import { playerStats } from '../systems/progression.js';

const h = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
let cur = null;

export function closePanel() { cur?.remove(); cur = null; bus.emit('panel', null); }

function shell(title, body, cls = '') {
  closePanel();
  cur = h(`<div class="panel-wrap"><div class="panel ${cls}"><header><b>${title}</b><button class="x" aria-label="닫기">✕</button></header><div class="body"></div></div></div>`);
  cur.querySelector('.body').append(body);
  cur.addEventListener('pointerdown', e => { if (e.target === cur) closePanel(); });
  cur.querySelector('.x').addEventListener('click', closePanel);
  document.getElementById('ui-root').append(cur);
  bus.emit('panel', title);
  return cur;
}

export function openPanel(k) {
  if (k === 'bag') return bagPanel();
  if (k === 'warp') return warpPanel();
  if (k === 'forge') return forgePanel();
  if (k === 'menu') return menuPanel();
}

function itemIcon(it) {
  const d = itemDef(it), g = GRADES[it.grade || 0];
  const glyph = { weapon: d.wtype === 'bow' ? '🏹' : d.wtype === 'staff' ? '🪄' : '🗡️', body: '🥋', head: '⛑️', hands: '🧤', feet: '🥾', ring: '💍', neck: '📿' }[d.slot] || (it.id.startsWith('pot') ? '🧪' : '📦');
  return `<div class="slot g${it.grade || 0}" style="--c:${g.c}" data-uid="${it.uid}">${it.isNew ? '<em class="new">N</em>' : ''}<span class="gl">${glyph}</span>${it.enh ? `<b class="enh">+${it.enh}</b>` : ''}${it.qty > 1 ? `<b class="qty">${it.qty}</b>` : ''}</div>`;
}

function card(it, where) {
  const d = itemDef(it), g = GRADES[it.grade || 0], p = itemPower(it);
  const lines = [];
  if (p.atk) lines.push(`공격력 <b>${Math.round(p.atk)}</b>`);
  if (p.def) lines.push(`방어력 <b>${Math.round(p.def)}</b>`);
  if (p.hp) lines.push(`최대 체력 <b>${Math.round(p.hp)}</b>`);
  if (d.use?.heal) lines.push(`체력 ${d.use.heal * 100}% 회복`);
  (d.opt || []).forEach(o => lines.push(`<span class="opt">✦ ${o}</span>`));
  const cmp = d.slot && where === 'bag' ? compare(it, d.slot) : '';
  const btn = d.slot ? (where === 'bag' ? '<button class="btn primary" data-a="equip">장착</button>' : '') : d.use ? '<button class="btn primary" data-a="use">사용</button>' : '';
  return `<div class="card" style="--c:${g.c}"><div class="c-head">${itemIcon(it)}<div><b>${itemName(it)}</b><small>${g.n} · ${SLOTS[d.slot] || '소모품'}${d.unique ? ' · 보스 고유' : ''}</small></div></div><div class="c-lines">${lines.map(l => `<div>${l}</div>`).join('')}</div>${cmp}<div class="c-btns">${btn}</div></div>`;
}
function compare(it, slot) {
  const eq = store.state.equip[slot]; const a = itemPower(it), b = itemPower(eq);
  const diff = (k, n) => { const v = Math.round(a[k] - b[k]); return v ? `<span class="${v > 0 ? 'up' : 'down'}">${n} ${v > 0 ? '+' : ''}${v}</span>` : ''; };
  const s = [diff('atk', '공격'), diff('def', '방어'), diff('hp', '체력')].filter(Boolean).join(' ');
  return s ? `<div class="cmp">지금 장비보다 ${s}</div>` : '';
}

function bagPanel() {
  const st = store.state, ps = playerStats(st);
  const body = h(`<div class="bag">
    <div class="equip">${Object.entries(SLOTS).map(([k, n]) => `<div class="eq"><small>${n}</small>${st.equip[k] ? itemIcon(st.equip[k]) : '<div class="slot empty"></div>'}</div>`).join('')}</div>
    <div class="pstat">공격 <b>${ps.atk}</b> · 방어 <b>${ps.def}</b> · 체력 <b>${ps.maxHp}</b></div>
    <div class="grid">${st.bag.map(itemIcon).join('') || '<p class="empty-msg">아직 아무것도 없어요</p>'}</div>
    <div class="mats">${Object.entries(st.mats).map(([k, v]) => `<span>${MATS[k]?.n || k} <b>${v}</b></span>`).join('')}</div>
    <div class="detail"></div></div>`);
  shell('가방', body, 'wide');
  const find = uid => st.bag.find(b => b.uid === uid) || Object.values(st.equip).find(e => e?.uid === uid);
  body.addEventListener('click', e => {
    const s = e.target.closest('.slot[data-uid]');
    if (s) { const it = find(s.dataset.uid); const inBag = st.bag.includes(it); body.querySelector('.detail').innerHTML = card(it, inBag ? 'bag' : 'eq'); body.querySelector('.detail').dataset.uid = it.uid; body.querySelectorAll('.slot.sel').forEach(x => x.classList.remove('sel')); s.classList.add('sel'); return; }
    const a = e.target.closest('button[data-a]')?.dataset.a, uid = body.querySelector('.detail').dataset.uid;
    if (a === 'equip') { store.dispatch('equipItem', { uid }); bagPanel(); }
    if (a === 'use') { store.dispatch('useItem', { uid }); bagPanel(); }
  });
  store.dispatch('seenBag');
}

function warpPanel() {
  const st = store.state, max = st.floor.maxUnlocked;
  const rows = [];
  for (let f = max; f >= 1; f--) { const F = getFloor(f); rows.push(`<button class="row ${f === st.floor.cur ? 'cur' : ''}" data-f="${f}"><b>${f}층</b><span>${F.town}</span><small>권장 Lv ${F.lv}${st.floor.cleared[f] ? ' · 보스 처치' : ''}</small></button>`); }
  const body = h(`<div class="warp"><p class="hint">보스를 쓰러뜨린 층의 다음 층까지 열려요. 마을의 층 이동석에서 바로 갈 수 있어요.</p>${rows.join('')}</div>`);
  shell('층 이동', body);
  body.addEventListener('click', e => {
    const f = +e.target.closest('[data-f]')?.dataset.f; if (!f) return;
    if (st.floor.zone !== 'town') { bus.emit('toast', '층 이동은 마을의 층 이동석에서 할 수 있어요'); return; }
    closePanel(); bus.emit('travel', { floor: f, zone: 'town', entry: 'spawn' });
  });
}

function forgePanel() {
  const body = h(`<div class="forge"><p>제작·강화·마법 부여는 한 페이지 버전의 규칙(등급 5단계, +20 강화, 강화석, 특수 옵션)을 그대로 옮겨 오는 중이에요.</p><p class="hint">옮기기가 끝나면 이 모루에서 바로 쓸 수 있어요.</p></div>`);
  shell('공방 모루', body);
}

function menuPanel() {
  const st = store.state;
  const body = h(`<div class="menu-p">
    <label class="tog"><input type="checkbox" data-k="sound" ${st.settings.sound !== false ? 'checked' : ''}> 소리 (배경음·효과음)</label>
    <label class="tog"><input type="checkbox" data-k="autoAttack" ${st.settings.autoAttack ? 'checked' : ''}> 멈춰 있으면 자동 공격</label>
    <button class="btn" data-a="save">지금 저장</button>
    <button class="btn danger" data-a="reset">처음부터 다시</button>
    <p class="hint">조작: 왼쪽 화면을 눌러 이동 · 키보드는 WASD 이동, 스페이스 공격, K·L 기술, E 상호작용, Q 물약, G 길찾기</p></div>`);
  shell('설정', body);
  body.addEventListener('change', e => { const k = e.target.dataset.k; if (k) { store.dispatch('setting', { key: k, value: e.target.checked }); if (k === 'sound') music.refresh(); } });
  body.addEventListener('click', e => {
    const a = e.target.closest('button')?.dataset.a;
    if (a === 'save') { store.save(); bus.emit('toast', '저장했어요'); }
    if (a === 'reset' && confirm('저장을 지우고 1층부터 다시 시작할까요?')) { store.reset(); location.reload(); }
  });
}

const NPC_LINES = {
  dorna: f => [`좋은 장비는 좋은 손에서 나오지.`, f.f === 1 ? '먼저 들판에서 재료를 모아 오게. 몬스터는 장비와 재료를 떨어뜨린다네.' : `${f.dun} 깊은 곳의 보스는 좋은 장비를 떨어뜨린다더군.`],
  runa: f => [f.story, `보스를 쓰러뜨리면 보스방 가운데에 다음 층 계단이 나타나요. 한 번 연 층은 층 이동석으로 언제든 갈 수 있어요.`],
  miru: f => ['반짝이는 풀숲과 바위에서 재료를 캘 수 있어요!', '체력이 모자라면 물약 버튼을 누르세요. 마을에 있으면 체력이 빨리 차요.']
};
export function openDialog(d) {
  const lines = (NPC_LINES[d.npc] || (() => ['…']))(d.floor);
  let i = 0;
  const body = h(`<div class="dialog"><p></p><button class="btn primary">다음</button></div>`);
  const show = () => { body.querySelector('p').textContent = lines[i]; body.querySelector('button').textContent = i < lines.length - 1 ? '다음' : '닫기'; };
  shell(d.name, body, 'talk'); show();
  body.querySelector('button').addEventListener('click', () => { if (++i >= lines.length) closePanel(); else show(); });
}
