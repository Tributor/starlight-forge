import Phaser from 'phaser';
import { bus } from '../core/EventBus.js';
import { store } from '../core/store.js';

export class TitleScene extends Phaser.Scene {
  constructor() { super('Title'); }
  create() {
    const { width, height } = this.scale;
    this.stars = [];
    for (let i = 0; i < 140; i++) {
      const s = this.add.image(Math.random() * width, Math.random() * height, 'prop_spark').setScale(0.04 + Math.random() * 0.08).setAlpha(0.3 + Math.random() * 0.7).setBlendMode(Phaser.BlendModes.ADD);
      this.tweens.add({ targets: s, alpha: 0.15, yoyo: true, repeat: -1, duration: 900 + Math.random() * 1800, delay: Math.random() * 1000 });
      this.stars.push(s);
    }
    this.scale.on('resize', (sz) => this.stars.forEach(s => { s.x = Math.random() * sz.width; s.y = Math.random() * sz.height; }));
    bus.emit('title', { hasSave: store.hasSave(), lv: store.state.player.lv, floor: store.state.floor.maxUnlocked });
    const off = bus.on('title:start', ({ fresh }) => {
      off();
      if (fresh) store.reset();
      this.scene.start('World', { floor: store.state.floor.cur, zone: fresh ? 'town' : store.state.floor.zone === 'dungeon' ? 'field' : store.state.floor.zone });
    });
  }
}
