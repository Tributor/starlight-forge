import Phaser from 'phaser';
import { BootScene } from './scenes/BootScene.js';
import { TitleScene } from './scenes/TitleScene.js';
import { WorldScene } from './scenes/WorldScene.js';
import { UIScene } from './scenes/UIScene.js';
import { store } from './core/store.js';
import { mountDom } from './ui/dom.js';

const config = {
  type: Phaser.AUTO,
  parent: 'game',
  backgroundColor: '#0d1020',
  pixelArt: false,
  antialias: true,
  scale: {
    mode: Phaser.Scale.RESIZE,
    width: window.innerWidth,
    height: window.innerHeight
  },
  input: { activePointers: 4 },
  fps: { target: 60, smoothStep: true },
  render: { powerPreference: 'high-performance', roundPixels: false },
  scene: [BootScene, TitleScene, WorldScene, UIScene]
};

const game = new Phaser.Game(config);
window.__game = game; // 디버그·테스트용
window.__store = store;
mountDom(game);
