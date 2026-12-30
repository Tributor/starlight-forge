import { sfx, unlockAudio } from '../audio/sfx.js';
// DOM 화면: 상단 정보, 목표 안내, 미니맵, 조이스틱, 전투 버튼, 알림.
// 글자는 DOM 이 더 선명하고, 화면 비율이 바뀌어도 CSS 로 자연스럽게 맞춰진다.
import { bus } from '../core/EventBus.js';
import { store } from '../core/store.js';
import { expToNext, playerStats } from '../systems/progression.js';
import { T } from '../systems/mapgen.js';
import { openPanel, closePanel, openDialog } from './panels.js';

const $ = (sel, root = document) => root.querySelector(sel);
const h = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };

export function mountDom(game) {
  // 브라우저 규칙상 첫 터치·키 입력 때 소리를 켠다
  const wake = () => unlockAudio(); window.addEventListener('pointerdown', wake, { passive: true }); window.addEventListener('keydown', wake);
  const root = document.getElementById('ui-root');
  root.innerHTML = '';
  root.append(h(`<div id="loading"><div class="logo">별빛 공방</div><div class="bar"><i></i></div></div>`));
  bus.on('loading', v => { const b = $('#loading i'); if (b) b.style.width = (v * 100 | 0) + '%'; if (v >= 1) setTimeout(() => $('#loading')?.remove(), 200); });
  bus.on('title', info => showTitle(root, info));
  bus.on('zone', () => ensureHud(root));
  bus.on('hud', d => updateHud(d));
  bus.on('state', () => updateStats());
  bus.on('toast', s => toast(s));
  bus.on('banner', b => banner(b));
  bus.on('bannerBig', b => banner({ ...b, big: true }));
  bus.on('levelUp', e => { banner({ top: '레벨 업!', title: `Lv ${e.lv}`, big: true }); sfx.levelUp(); });
  bus.on('pickup', it => pickup(it));
  bus.on('openPanel', k => openPanel(k));
  bus.on('dialog', d => openDialog(d));
  bindKeys();
}

function showTitle(root, info) {
  const el = h(`<div id="title">
    <div class="t-logo"><small>STARLIGHT FORGE</small>별빛 공방</div>
    <div class="t-sub">101층 탑을 오르는 장인의 모험</div>
    <div class="t-btns">
      ${info.hasSave ? `<button class="btn primary" data-k="cont">이어하기<small>Lv ${info.lv} · ${info.floor}층까지 열림</small></button>` : ''}
      <button class="btn ${info.hasSave ? '' : 'primary'}" data-k="new">새로 시작</button>
    </div>
    <div class="t-foot">Phaser 판 개발 버전</div></div>`);
  root.append(el);
  el.addEventListener('click', e => {
    const k = e.target.closest('button')?.dataset.k; if (!k) return;
    if (k === 'new' && info.hasSave && !confirm('지금 저장을 지우고 새로 시작할까요?')) return;
    el.remove(); bus.emit('title:start', { fresh: k === 'new' });
  });
}

let hud;
function ensureHud(root) {
  if (hud) return;
  hud = h(`<div id="hud">
    <div class="top-left">
      <div class="lv"><b id="h-lv">Lv 1</b><span id="h-gold">0 G</span></div>
      <div class="bar hp"><i></i><span></span></div>
      <div class="bar mp"><i></i><span></span></div>
      <div class="bar exp"><i></i></div>
    </div>
    <div class="goal"><div class="g-floor" id="h-floor"></div><div class="g-text" id="h-goal"></div><button id="h-guide" class="chip">길찾기</button></div>
    <div class="top-right">
      <canvas id="mini" width="132" height="132"></canvas>
      <div class="menu"><button data-p="bag" class="ic">가방<em id="h-new"></em></button><button data-p="warp" class="ic">층</button><button data-p="menu" class="ic">설정</button></div>
    </div>
    <div class="bossbar" id="h-boss"><b></b><div class="bar"><i></i></div></div>
    <div class="joy" id="joy"><div class="base"><div class="knob"></div></div></div>
    <div class="actions">
      <button class="act interact" id="b-int"></button>
      <button class="act sk s1" data-sk="0">회오리<br>베기<i></i></button>
      <button class="act sk s2" data-sk="1">돌진<br>베기<i></i></button>
      <button class="act pot" id="b-pot">물약<em id="h-pot"></em></button>
      <button class="act atk" id="b-atk">공격</button>
    </div>
  </div>`);
  root.append(hud);
  hud.querySelector('.menu').addEventListener('click', e => { const p = e.target.closest('button')?.dataset.p; if (p) openPanel(p); });
  $('#h-guide').addEventListener('click', () => bus.emit('input:guide'));
  bindPress($('#b-atk'), () => bus.emit('input:attack'), true);
  bindPress($('#b-pot'), () => bus.emit('input:potion'));
  bindPress($('#b-int'), () => bus.emit('input:interact'));
  hud.querySelectorAll('.sk').forEach(b => bindPress(b, () => bus.emit('input:skill', +b.dataset.sk)));
  bindJoystick($('#joy'));
  updateStats();
}

function bindPress(el, fn, repeat = false) {
  let iv = null;
  el.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); el.classList.add('down'); fn(); if (repeat) iv = setInterval(fn, 120); });
  const up = () => { el.classList.remove('down'); clearInterval(iv); iv = null; };
  el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up); el.addEventListener('pointerleave', up);
}

// 떠다니는 조이스틱: 왼쪽 화면 아무 곳이나 누르면 그 자리에 생긴다
function bindJoystick(zone) {
  const base = zone.querySelector('.base'), knob = zone.querySelector('.knob');
  let id = null, ox = 0, oy = 0; const R = 52;
  zone.addEventListener('pointerdown', e => {
    if (id !== null) return; id = e.pointerId; zone.setPointerCapture(id);
    const r = zone.getBoundingClientRect(); ox = e.clientX - r.left; oy = e.clientY - r.top;
    base.style.left = ox + 'px'; base.style.top = oy + 'px'; base.classList.add('on');
  });
  zone.addEventListener('pointermove', e => {
    if (e.pointerId !== id) return;
    const r = zone.getBoundingClientRect(); let dx = e.clientX - r.left - ox, dy = e.clientY - r.top - oy;
    const d = Math.hypot(dx, dy); if (d > R) { dx = dx / d * R; dy = dy / d * R; }
    knob.style.transform = `translate(${dx}px,${dy}px)`;
    const m = Math.min(1, d / R); const dead = 0.12;
    bus.emit('input:move', m < dead ? { mx: 0, my: 0 } : { mx: dx / R, my: dy / R });
  });
  const end = e => { if (e.pointerId !== id) return; id = null; knob.style.transform = ''; base.classList.remove('on'); bus.emit('input:move', { mx: 0, my: 0 }); };
  zone.addEventListener('pointerup', end); zone.addEventListener('pointercancel', end);
}

function bindKeys() {
  const keys = new Set();
  const send = () => {
    let x = 0, y = 0;
    if (keys.has('a') || keys.has('arrowleft')) x--; if (keys.has('d') || keys.has('arrowright')) x++;
    if (keys.has('w') || keys.has('arrowup')) y--; if (keys.has('s') || keys.has('arrowdown')) y++;
    const l = Math.hypot(x, y) || 1; bus.emit('input:move', { mx: x / l, my: y / l });
  };
  addEventListener('keydown', e => {
    const k = e.key.toLowerCase(); if (e.repeat && !'wasd'.includes(k) && !k.startsWith('arrow')) return;
    if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(k)) { keys.add(k); send(); }
    else if (k === ' ' || k === 'j') bus.emit('input:attack');
    else if (k === 'k') bus.emit('input:skill', 0);
    else if (k === 'l') bus.emit('input:skill', 1);
    else if (k === 'e') bus.emit('input:interact');
    else if (k === 'q') bus.emit('input:potion');
    else if (k === 'g') bus.emit('input:guide');
    else if (k === 'i' || k === 'b') openPanel('bag');
    else if (k === 'escape') closePanel();
  });
  addEventListener('keyup', e => { const k = e.key.toLowerCase(); if (keys.delete(k)) send(); });
}

function updateStats() {
  if (!hud) return;
  const s = store.state, st = playerStats(s), p = s.player;
  $('#h-lv').textContent = `Lv ${p.lv}`;
  $('#h-gold').textContent = `${p.gold.toLocaleString()} G`;
  setBar('.hp', p.hp / st.maxHp, `${Math.ceil(p.hp)} / ${st.maxHp}`);
  setBar('.mp', p.mp / st.maxMp, `${Math.ceil(p.mp)} / ${st.maxMp}`);
  setBar('.exp', p.exp / expToNext(p.lv));
  const pots = s.bag.filter(b => b.id.startsWith('pot')).reduce((a, b) => a + b.qty, 0);
  $('#h-pot').textContent = pots || '';
  $('#h-new').classList.toggle('on', s.bag.some(b => b.isNew));
}
function setBar(sel, v, label) { const b = hud.querySelector('.bar' + sel); b.querySelector('i').style.width = Math.max(0, Math.min(1, v)) * 100 + '%'; if (label !== undefined) b.querySelector('span').textContent = label; }

const ZN = { town: '마을', field: '들판', dungeon: '던전' };
let miniT = 0, lastHud = null;
function updateHud(d) {
  if (!hud) return; lastHud = d;
  $('#h-floor').textContent = `${d.floor}층 · ${ZN[d.zone]}`;
  $('#h-goal').textContent = d.goal || '';
  $('#h-guide').classList.toggle('on', d.auto);
  const bi = $('#b-int'); bi.textContent = d.near || ''; bi.classList.toggle('show', !!d.near);
  hud.querySelectorAll('.sk').forEach((b, i) => { b.querySelector('i').style.height = (d.cd[i] * 100) + '%'; });
  hud.classList.toggle('in-town', d.zone === 'town');
  const bb = $('#h-boss');
  if (d.boss) { bb.classList.add('on'); bb.querySelector('b').textContent = d.boss.n; bb.querySelector('i').style.width = (d.boss.hp / d.boss.max * 100) + '%'; } else bb.classList.remove('on');
  const now = performance.now(); if (now - miniT > 250) { miniT = now; drawMini(); }
}

let zoneInfo = null;
bus.on('zone', z => { zoneInfo = z; });
function drawMini() {
  const c = $('#mini'); if (!c || !zoneInfo) return;
  const x = c.getContext('2d'), g = zoneInfo.grid, ex = zoneInfo.explored, sc = zoneInfo.scene;
  const W = c.width, cell = W / Math.max(g.w, g.h) * 1.9;
  const p = sc.player; x.clearRect(0, 0, W, W);
  x.save(); x.beginPath(); x.arc(W / 2, W / 2, W / 2 - 2, 0, 7); x.clip();
  x.fillStyle = 'rgba(10,12,24,.75)'; x.fillRect(0, 0, W, W);
  // 마름모로 돌려 그린다 (게임 화면과 같은 방향)
  x.translate(W / 2, W / 2); x.scale(1, 0.5); x.rotate(Math.PI / 4); x.translate(-p.x * cell, -p.y * cell);
  for (let ty = 0; ty < g.h; ty++) for (let tx = 0; tx < g.w; tx++) {
    if (!ex[tx + ty * g.w]) continue;
    const v = g.t[tx + ty * g.w];
    if (v === T.FLOOR || v === T.PATH) x.fillStyle = v === T.PATH ? '#d8cfa8' : (zoneInfo.kind === 'dungeon' ? '#6f7d8f' : '#7fb46a');
    else if (v === T.WALL) x.fillStyle = '#2a2f3f'; else if (v === T.WATER) x.fillStyle = '#4f9bd0'; else continue;
    x.fillRect(tx * cell, ty * cell, cell + 0.5, cell + 0.5);
  }
  for (const m of sc.mobs) { if (m.dead || !ex[(m.x | 0) + (m.y | 0) * g.w]) continue; x.fillStyle = m.boss ? '#ff3b6b' : m.elite ? '#ffb347' : '#ff7a7a'; const r = m.boss ? 3 : 1.6; x.fillRect(m.x * cell - r, m.y * cell - r, r * 2, r * 2); }
  for (const o of sc.objs) { x.fillStyle = o.type === 'exit' ? (o.to === 'next' ? '#c9b6ff' : '#ffe08a') : o.type === 'npc' ? '#7fe3ff' : '#ffffff'; x.fillRect((o.x + 0.5) * cell - 2.5, (o.y + 0.5) * cell - 2.5, 5, 5); }
  x.fillStyle = '#ffffff'; x.beginPath(); x.arc(p.x * cell, p.y * cell, 3, 0, 7); x.fill();
  x.restore();
  x.strokeStyle = 'rgba(255,224,138,.7)'; x.lineWidth = 2; x.beginPath(); x.arc(W / 2, W / 2, W / 2 - 2, 0, 7); x.stroke();
}

function toast(s) {
  const t = h(`<div class="toast">${s}</div>`); document.getElementById('ui-root').append(t);
  setTimeout(() => t.classList.add('out'), 1600); setTimeout(() => t.remove(), 2100);
}
function banner(b) {
  document.querySelector('.banner')?.remove();
  const el = h(`<div class="banner ${b.big ? 'big' : ''}"><small>${b.top || ''}</small><b>${b.title || ''}</b>${b.sub ? `<p>${b.sub}</p>` : ''}</div>`);
  document.getElementById('ui-root').append(el);
  setTimeout(() => el.classList.add('out'), b.sub ? 4200 : 2200); setTimeout(() => el.remove(), b.sub ? 4800 : 2800);
}
import { GRADES, itemName } from '../data/items.js';
function pickup(it) {
  const g = GRADES[it.grade || 0];
  const t = h(`<div class="pick" style="--c:${g.c}"><i></i><span>${itemName(it)}</span><small>${g.n}</small></div>`);
  let box = $('#picks'); if (!box) { box = h('<div id="picks"></div>'); document.getElementById('ui-root').append(box); }
  box.append(t); setTimeout(() => t.classList.add('out'), 2600); setTimeout(() => t.remove(), 3100);
}
