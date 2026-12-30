// 그림 불러오기. manifest.json 에 적힌 시트를 읽고, 없는 것은 자동 그림으로 채운다.
import Phaser from 'phaser';
import { makeTiles, makeProps, makeCharacterSheet } from '../systems/placeholderArt.js';
import { sliceSheet } from '../systems/anims.js';
import { bus } from '../core/EventBus.js';
import { SPRITE } from '../config.js';

// 진짜 그림이 있는 캐릭터의 빠진 동작은 자동 그림 대신 비슷한 동작으로 채운다
// (피격 → 대기 앞 4장, 쓰러짐 → 피격 또는 대기). 쓰러짐은 코드에서 흐려지며 사라진다.
const FALLBACK = { hurt: ['idle'], death: ['hurt', 'idle'], attack: ['idle'], walk: ['idle'] };
function aliasMissing(scene, sheets) {
  const keys = [...new Set(sheets.map(s => s.key))];
  for (const key of keys) {
    for (const [act, alts] of Object.entries(FALLBACK)) {
      if (scene.textures.exists(`${key}_${act}`)) continue;
      const alt = alts.find(a => scene.textures.exists(`${key}_${a}`)); if (!alt) continue;
      const src = scene.textures.get(`${key}_${alt}`), img = src.getSourceImage();
      const t = scene.textures.addImage(`${key}_${act}`, img);
      for (const name of src.getFrameNames()) { const f = src.get(name); t.add(name, 0, f.cutX, f.cutY, f.cutWidth, f.cutHeight); }
      t.customData = { ...src.customData, alias: alt };
    }
  }
}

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
    (man.atlases || []).forEach((a, i) => this.load.image(`${a.key}__atlas${i}`, 'assets/' + a.file));
    this.load.once('complete', () => {
      (man.sheets || []).forEach(s => { if (this.textures.exists(`${s.key}_${s.action}`)) sliceSheet(this, `${s.key}_${s.action}`, s.cell, s.frames, s.dirs); });
      // 한 파일에 여러 동작을 세로로 쌓은 몬스터 아틀라스
      (man.atlases || []).forEach((a, i) => {
        if (!this.textures.exists(`${a.key}__atlas${i}`)) return;
        const img = this.textures.get(`${a.key}__atlas${i}`).getSourceImage();
        a.actions.forEach(act => {
          const t = this.textures.addImage(`${a.key}_${act.action}`, img);
          SPRITE.dirs.forEach((d, r) => { for (let i = 0; i < act.frames; i++) t.add(`${d}_${i}`, 0, i * a.cell, (act.row0 + r) * a.cell, a.cell, a.cell); });
          t.customData = { cell: a.cell, placeholder: false };
        });
      });
      aliasMissing(this, [...(man.sheets || []), ...(man.atlases || []).map(a => ({ key: a.key }))]);
      makeTiles(this); makeProps(this);
      makeCharacterSheet(this, 'hero_a');
      bus.emit('loading', 1);
      this.scene.start('Title');
    });
    this.load.start();
  }
}
