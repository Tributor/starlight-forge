// 별빛 공방 새 엔진판 시작점.
// 게임 규칙·저장·창(가방·제작·강화·성장·상점·수첩·탑 지도)·소리는 public/legacy/game.js 가 맡고,
// 세계 그림(바닥·벽·주인공·몬스터·소품)은 Phaser 장면 LegacyWorld 가 그린다.
import Phaser from 'phaser';
import { BootScene } from './scenes/BootScene.js';
import { LegacyWorld } from './legacy/LegacyWorld.js';

const dpr = Math.min(2, window.devicePixelRatio || 1);
const config = {
  type: Phaser.AUTO,
  parent: 'game',
  backgroundColor: '#203020',
  antialias: true,
  scale: { mode: Phaser.Scale.NONE, width: Math.round(window.innerWidth * dpr), height: Math.round(window.innerHeight * dpr), zoom: 1 / dpr },
  input: { mouse: false, touch: false, keyboard: false, gamepad: false },
  render: { antialias: true, antialiasGL: true, pixelArt: false, powerPreference: 'high-performance', roundPixels: false },
  scene: [BootScene, LegacyWorld]
};

function boot() {
  if (!window.LG) { setTimeout(boot, 30); return; }
  window.__game = new Phaser.Game(config);
}
boot();
