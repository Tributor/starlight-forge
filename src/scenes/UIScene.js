// 화면 위 그림 요소: 목표 방향 화살표. (버튼·창은 DOM 쪽 ui/ 에서 그린다)
import Phaser from 'phaser';
import { bus } from '../core/EventBus.js';

export class UIScene extends Phaser.Scene {
  constructor() { super('UI'); }
  create() {
    this.arrow = this.add.triangle(0, 0, 0, -14, 26, 0, 0, 14, 0xffe08a).setStrokeStyle(2, 0x3a2a10).setAlpha(0.95).setVisible(false);
    this.tweens.add({ targets: this.arrow, alpha: 0.55, yoyo: true, repeat: -1, duration: 500 });
    this.off = bus.on('hud', h => this.onHud(h));
    this.events.once('shutdown', () => this.off());
  }
  onHud(h) {
    const a = h.arrow; if (!a || a.onScreen || a.dist < 2) { this.arrow.setVisible(false); return; }
    const { width, height } = this.scale, cx = width / 2, cy = height / 2;
    const rx = width / 2 - 46, ry = height / 2 - 120;
    const c = Math.cos(a.ang), s = Math.sin(a.ang);
    const k = Math.min(rx / Math.abs(c || 1e-6), ry / Math.abs(s || 1e-6));
    this.arrow.setVisible(true).setPosition(cx + c * k, cy + s * k).setRotation(a.ang);
  }
}
