// 그림 불러오기. manifest.json 에 적힌 시트를 읽고, 없는 것은 자동 그림으로 채운다.
import Phaser from 'phaser';
import { makeTiles, makeProps, makeCharacterSheet, makeWallShade } from '../systems/placeholderArt.js';
import { sliceSheet } from '../systems/anims.js';
import { bus } from '../core/EventBus.js';
import { SPRITE } from '../config.js';
// 목록은 코드에 함께 묶는다: 휴대폰 앱 화면에서 파일 요청(XHR)이 막혀도 시작할 수 있게
import MANIFEST from '../../public/assets/manifest.json';
import ANCHORS_HERO_A from '../../public/assets/anchors_hero_a.json';
import ANCHORS_HERO_BOW from '../../public/assets/anchors_hero_bow.json';
import ANCHORS_HERO_STAFF from '../../public/assets/anchors_hero_staff.json';
import ANCHORS_HERO_GS from '../../public/assets/anchors_hero_gs.json';
import HELMS from '../../public/assets/helms.json';
// 갑옷별 주인공 시트(hero_a_plate 등)의 머리 위치도 함께 읽는다
const ANCHORS_MORE = import.meta.glob(['../../public/assets/anchors_hero_a_*.json', '../../public/assets/anchors_hero_bow_*.json', '../../public/assets/anchors_hero_staff_*.json', '../../public/assets/anchors_hero_gs_*.json', '../../public/assets/anchors_hero_sp*.json', '../../public/assets/anchors_hero_ss_*.json'], { eager: true, import: 'default' });
const ANCHORS = { hero_a: ANCHORS_HERO_A, hero_bow: ANCHORS_HERO_BOW, hero_staff: ANCHORS_HERO_STAFF, hero_gs: ANCHORS_HERO_GS };
for (const [p, v] of Object.entries(ANCHORS_MORE)) ANCHORS[p.split('/').pop().replace(/^anchors_|\.json$/g, '')] = v;

// 진짜 그림이 있는 캐릭터의 빠진 동작은 자동 그림 대신 비슷한 동작으로 채운다
// (피격 → 대기 앞 4장, 쓰러짐 → 피격 또는 대기). 쓰러짐은 코드에서 흐려지며 사라진다.
const FALLBACK = { hurt: ['idle'], death: ['hurt', 'idle'], attack: ['idle'], walk: ['idle'] };
export function aliasMissing(scene, sheets) {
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

// 몬스터 아틀라스 한 장을 동작별 그림으로 자른다 (처음부터 불러 둔 것과 나중에 불러온 것 모두)
export function sliceAtlas(scene, a, i) {
  if (!scene.textures.exists(`${a.key}__atlas${i}`)) return;
  const img = scene.textures.get(`${a.key}__atlas${i}`).getSourceImage();
  a.actions.forEach(act => {
    if (scene.textures.exists(`${a.key}_${act.action}`)) return;
    const t = scene.textures.addImage(`${a.key}_${act.action}`, img);
    SPRITE.dirs.forEach((d, r) => { for (let i = 0; i < act.frames; i++) t.add(`${d}_${i}`, 0, i * a.cell, (act.row0 + r) * a.cell, a.cell, a.cell); });
    t.customData = { cell: a.cell, placeholder: false };
  });
}
export class BootScene extends Phaser.Scene {
  constructor() { super('Boot'); }
  preload() {
    this.load.on('loaderror', f => { console.warn('asset missing', f.key); window.__diagErr?.('그림 못 불러옴: ' + f.key); });
    this.load.on('progress', v => { bus.emit('loading', v); window.__lgload = '그림 ' + Math.round(v * 100) + '%'; });
    this.cache.json.add('manifest', MANIFEST);
    for (const [k, v] of Object.entries(ANCHORS)) this.cache.json.add('anchors_' + k, v);
    this.registry.set('anchorKeys', Object.keys(ANCHORS));
  }
  create() {
    const man = this.cache.json.get('manifest') || { sheets: [], images: [] };
    this.manifest = man;
    // 1/1: 고급 세트 갑옷 그림(lazy)은 그 갑옷을 처음 입을 때 불러 온다
    (man.sheets || []).forEach(s => { if (!s.lazy) this.load.image(`${s.key}_${s.action}`, 'assets/' + s.file); });
    this.load.image('helms', 'assets/sprites/helms.png');
    (man.images || []).forEach(s => this.load.image(s.key, 'assets/' + s.file));
    (man.atlases || []).forEach((a, i) => { if (!a.lazy) this.load.image(`${a.key}__atlas${i}`, 'assets/' + a.file); });
    (man.tilesets || []).forEach(t => this.load.image(`tileset_${t.theme}`, 'assets/' + t.file));
    if (man.propAtlas) this.load.image('props__atlas', 'assets/' + man.propAtlas.file);
    this.load.once('complete', () => {
      (man.sheets || []).forEach(s => { if (this.textures.exists(`${s.key}_${s.action}`)) sliceSheet(this, `${s.key}_${s.action}`, s.cell, s.frames, s.dirs); });
      // 방향마다 실제로 쓴 모습에서 오려 낸 모자·투구
      if (this.textures.exists('helms')) { const ht = this.textures.get('helms'); for (const [l, o] of Object.entries(HELMS)) for (const [d, r] of Object.entries(o)) ht.add(`${l}_${d}`, 0, r[0], r[1], r[2], r[3]); this.registry.set('helms', HELMS); }
      // 한 파일에 여러 동작을 세로로 쌓은 몬스터 아틀라스
      (man.atlases || []).forEach((a, i) => sliceAtlas(this, a, i));
      // 바닥·벽 세트: 4x4 주기 타일 (g 풀, p 길, d 던전 바닥 / w 벽, dw 던전 벽)
      (man.tilesets || []).forEach(ts => {
        const k = `tileset_${ts.theme}`; if (!this.textures.exists(k)) return;
        const t = this.textures.get(k), TW = 64, TH = 32, WH = 40;
        ['g', 'p', 'd'].forEach((s, r) => { for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) t.add(`${s}_${i}_${j}`, 0, (j * 4 + i) * TW, r * TH, TW, TH); });
        ['w', 'dw'].forEach((s, r) => { for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) t.add(`${s}_${i}_${j}`, 0, (j * 4 + i) * TW, 3 * TH + r * (TH + WH), TW, TH + WH); });
      });
      (man.images || []).forEach(s => { if (this.textures.exists(s.key) && s.scale) this.textures.get(s.key).customData = { scale: s.scale }; });
      aliasMissing(this, [...(man.sheets || []), ...(man.atlases || []).filter(a => !a.lazy).map(a => ({ key: a.key }))]);
      // 소품 아틀라스 → 소품마다 따로 쓰는 그림(prop_키)으로 잘라 둔다
      if (man.propAtlas && this.textures.exists('props__atlas')) {
        const src = this.textures.get('props__atlas').getSourceImage();
        for (const [k, [x, y, w, h]] of Object.entries(man.propAtlas.frames)) {
          const c = document.createElement('canvas'); c.width = w; c.height = h;
          c.getContext('2d').drawImage(src, x, y, w, h, 0, 0, w, h);
          const t = this.textures.addCanvas('prop_' + k, c); t.customData = { scale: man.propAtlas.scale };
        }
      }
      makeTiles(this); makeProps(this); makeWallShade(this);
      makeCharacterSheet(this, 'hero_a');
      bus.emit('loading', 1);
      this.scene.start(window.LG ? 'LegacyWorld' : 'Title');
    });
    this.load.start();
  }
}
