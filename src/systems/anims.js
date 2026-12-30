// 시트 → Phaser 애니메이션 등록. 이름 규칙: `${key}_${action}_${dir}`
import { SPRITE } from '../config.js';

const FPS = { idle: 8, walk: 17, attack: 26, atk2: 28, atk3: 28, chop: 11, mine: 11, pick: 9, hurt: 14, death: 10 };

export function registerAnims(scene, key) {
  for (const act of Object.keys(SPRITE.actions)) {
    const tkey = `${key}_${act}`; if (!scene.textures.exists(tkey)) continue;
    const t = scene.textures.get(tkey);
    for (const d of SPRITE.dirs) {
      const ak = `${key}_${act}_${d}`; if (scene.anims.exists(ak)) continue;
      const frames = [];
      const take = t.customData?.alias === 'idle' && act === 'hurt' ? 4 : 64; // 별칭이면 원본 프레임 수만큼
      for (let i = 0; i < Math.min(take, 64); i++) { if (!t.has(`${d}_${i}`)) break; frames.push({ key: tkey, frame: `${d}_${i}` }); }
      if (!frames.length) continue;
      scene.anims.create({ key: ak, frames, frameRate: FPS[act] || 10, repeat: ['idle', 'walk', 'chop', 'mine', 'pick'].includes(act) ? -1 : 0 });
    }
  }
}

// 실제 그림 시트: 격자(행=방향, 열=프레임)를 프레임 이름으로 쪼갠다
export function sliceSheet(scene, tkey, cell, frames, dirs = SPRITE.dirs) {
  const t = scene.textures.get(tkey);
  dirs.forEach((d, r) => { for (let i = 0; i < frames; i++) t.add(`${d}_${i}`, 0, i * cell, r * cell, cell, cell); });
  t.customData = { cell, placeholder: false };
}
