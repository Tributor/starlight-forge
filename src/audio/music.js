// 배경음: 기존판과 같은 4곡을 구역에 맞춰 틀고, 바꿀 때는 천천히 줄였다 키운다.
import { store } from '../core/store.js';

const SRC = ['assets/music/bgm0.m4a', 'assets/music/bgm1.m4a', 'assets/music/bgm2.m4a', 'assets/music/bgm3.m4a'];
const VOL = 0.42; // 기존판에서 기본 음량을 30% 줄인 값에 맞춤
let el = null, cur = -1, want = -1, fade = null, blocked = false;

// 0 들판·마을(초원) · 1 호수·숲 · 2 던전 · 3 거친 땅(광산·협곡·설원·사막·화산·늪·하늘)
export function trackFor(theme, kind) {
  if (kind === 'dungeon') return 2;
  if (theme === 'meadow') return 0;
  if (theme === 'lake' || theme === 'forest') return 1;
  return kind === 'town' ? 0 : 3;
}
function ensure() {
  if (el || typeof Audio === 'undefined') return el;
  el = new Audio(); el.loop = true; el.preload = 'auto'; el.playsInline = true; el.volume = 0;
  const retry = () => { if (blocked) { blocked = false; start(); } };
  window.addEventListener('pointerdown', retry, { passive: true }); window.addEventListener('keydown', retry);
  return el;
}
function target() { return store.state.settings.sound === false ? 0 : VOL; }
function ramp(to, ms, done) {
  clearInterval(fade); const from = el.volume, t0 = performance.now();
  fade = setInterval(() => { const k = Math.min(1, (performance.now() - t0) / ms); el.volume = from + (to - from) * k; if (k >= 1) { clearInterval(fade); done?.(); } }, 40);
}
function start() {
  if (!el || want < 0) return;
  if (cur !== want) { cur = want; el.src = SRC[want]; el.currentTime = 0; }
  const p = el.play(); if (p?.catch) p.catch(() => { blocked = true; });
  ramp(target(), 900);
}
export const music = {
  play(track) {
    if (!ensure()) return; want = track;
    if (cur === track && !el.paused) { ramp(target(), 400); return; }
    if (cur >= 0 && !el.paused) ramp(0, 500, start); else start();
  },
  refresh() { if (el && cur >= 0) ramp(target(), 300); },
  stop() { if (el) ramp(0, 500, () => el.pause()); }
};
