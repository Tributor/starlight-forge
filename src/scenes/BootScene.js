// 그림 불러오기. manifest.json 에 적힌 시트를 읽고, 없는 것은 자동 그림으로 채운다.
import Phaser from 'phaser';
import { makeTiles, makeProps, makeCharacterSheet } from '../systems/placeholderArt.js';
import { sliceSheet } from '../systems/anims.js';
import { bus } from '../core/EventBus.js';

export class BootScene extends Phaser.Scene {
  constructor() { super('Boot'); }
  preload() {
    this.load.on('loaderror', f => console.warn('asset missing', f.key));
    this.load.on('progress', v => bus.emit('loading', v));
    this.load.json('manifest', 'assets/manifest.json');
  }
  create() {
    const man = this.cache.json.get('manifest') || { sheets: [], images: [] };
    this.manifest = man;
    (man.sheets || []).forEach(s => this.load.image(`${s.key}_${s.action}`, 'assets/' + s.file));
    (man.images || []).forEach(s => this.load.image(s.key, 'assets/' + s.file));
    this.load.once('complete', () => {
      (man.sheets || []).forEach(s => { if (this.textures.exists(`${s.key}_${s.action}`)) sliceSheet(this, `${s.key}_${s.action}`, s.cell, s.frames, s.dirs); });
      makeTiles(this); makeProps(this);
      makeCharacterSheet(this, 'hero_a');
      bus.emit('loading', 1);
      this.scene.start('Title');
    });
    this.load.start();
  }
}
