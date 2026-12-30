// 화면에 서 있는 모든 존재(플레이어·몬스터·NPC)의 공통 부분:
// 타일 좌표, 방향, 애니메이션, 그림자, 깊이 정렬, 체력바.
import Phaser from 'phaser';
import { toScreen, dir8FromTileVel, sheetDir, depthOf } from '../systems/iso.js';
import { SPRITE } from '../config.js';

export class Actor {
  constructor(scene, key, x, y, o = {}) {
    this.scene = scene; this.key = key; this.x = x; this.y = y; this.z = o.z || 0;
    this.r = o.r || 0.35; this.dir = 's'; this.action = 'idle'; this.lockUntil = 0; this.dead = false;
    this.scale = (o.scale || 1) * SPRITE.scale * (256 / (scene.textures.get(`${key}_idle`).customData?.cell || 256));
    this.shadow = scene.add.image(0, 0, 'prop_shadow').setScale(0.55 * (o.scale || 1) * (this.r / 0.35), 0.28 * (o.scale || 1) * (this.r / 0.35)).setAlpha(0.8);
    this.sprite = scene.add.sprite(0, 0, `${key}_idle`, 's_0').setOrigin(0.5, 0.86).setScale(this.scale);
    if (o.tint) this.sprite.setTint(o.tint);
    this.baseTint = o.tint || null;
    this.play('idle', true);
    this.sync();
  }
  setDirFromVel(vx, vy) { if (Math.abs(vx) + Math.abs(vy) > 0.001) this.dir = dir8FromTileVel(vx, vy); }
  play(action, force = false) {
    const now = this.scene.time.now;
    if (!force && now < this.lockUntil && action !== 'death') return;
    const { row, flip } = sheetDir(this.dir);
    const ak = `${this.key}_${action}_${row}`;
    if (!this.scene.anims.exists(ak)) return;
    this.sprite.setFlipX(flip);
    if (this.sprite.anims.currentAnim?.key !== ak || action !== this.action) {
      const prog = (this.action === action) ? this.sprite.anims.getProgress() : 0;
      this.sprite.play(ak);
      if (prog && (action === 'walk' || action === 'idle')) this.sprite.anims.setProgress(prog); // 방향만 바뀔 때 걸음 박자 유지
    }
    this.action = action;
    if (action === 'attack' || action === 'hurt' || action === 'death') {
      const a = this.scene.anims.get(ak); this.lockUntil = now + (a.frames.length / a.frameRate) * 1000;
    }
  }
  flash(color = 0xffffff) {
    this.sprite.setTintFill(color);
    this.scene.time.delayedCall(70, () => { if (!this.sprite.active) return; this.sprite.clearTint(); if (this.baseTint) this.sprite.setTint(this.baseTint); });
  }
  sync() {
    const p = toScreen(this.x, this.y);
    this.sprite.setPosition(p.x, p.y - this.z);
    this.shadow.setPosition(p.x, p.y);
    const d = depthOf(this.x, this.y);
    this.sprite.setDepth(d + 5); this.shadow.setDepth(d + 1);
    if (this.hpBar) this.drawHp(p.x, p.y - this.sprite.displayHeight * 0.86 - 6 - this.z, d + 6);
  }
  makeHpBar(w = 40, color = 0xff5a6e) { this.hpBar = this.scene.add.graphics(); this.hpW = w; this.hpColor = color; }
  drawHp(x, y, depth) {
    const g = this.hpBar; g.clear().setDepth(depth);
    if (this.hp >= this.maxHp && !this.alwaysHp) return;
    g.fillStyle(0x000000, 0.55).fillRoundedRect(x - this.hpW / 2 - 1, y - 1, this.hpW + 2, 6, 2);
    g.fillStyle(this.hpColor, 1).fillRoundedRect(x - this.hpW / 2, y, this.hpW * Math.max(0, this.hp / this.maxHp), 4, 2);
  }
  destroy() { this.sprite.destroy(); this.shadow.destroy(); this.hpBar?.destroy(); this.label?.destroy(); }
}
