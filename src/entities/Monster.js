// 몬스터 AI: 대기 → 배회 → 추적 → 공격 준비(빨간 예고) → 공격 → 휴식.
// 보스는 pat 목록의 패턴을 돌아가며 쓴다: slam ring summon charge blink
import { Actor } from './Actor.js';
import { MOBS, MOB_TIERS } from '../data/mobs.js';
import { mobStats } from '../systems/progression.js';

export class Monster extends Actor {
  constructor(scene, spawn, floor, o = {}) {
    const base = MOBS[spawn.mob];
    const tier = MOB_TIERS[o.tier || 0];
    const scale = o.boss ? 2.2 : spawn.elite ? 1.35 : 1;
    super(scene, base.art, spawn.x, spawn.y, { r: base.r * scale, scale, tint: o.boss ? null : tier.tint, z: base.fly ? 0 : 0 });
    this.base = base; this.spawn = spawn; this.boss = !!o.boss; this.elite = !!spawn.elite;
    const mul = tier.m * (this.boss ? 9 : this.elite ? 2.6 : 1);
    const st = mobStats(base, floor, mul);
    Object.assign(this, st);
    if (this.boss) { this.hp = Math.round(this.hp * 1.6); this.atk = Math.round(base.atk * (st.atk / base.atk / mul) * 2.2 * tier.m); }
    this.maxHp = this.hp; this.speed = base.spd * (this.boss ? 0.85 : 1);
    this.name = o.boss ? o.name : (this.elite ? '정예 ' : '') + tier.n + base.n;
    this.state = 'idle'; this.t = 0; this.cd = 0; this.home = { x: spawn.x, y: spawn.y };
    this.aggro = this.boss ? 12 : 6.5; this.pat = o.pat || []; this.patI = 0;
    this.makeHpBar(this.boss ? 0 : this.elite ? 52 : 38, this.elite ? 0xffb347 : 0xff5a6e);
    if (this.elite) { this.alwaysHp = true; this.label = scene.add.text(0, 0, this.name, { fontFamily: 'sans-serif', fontSize: '12px', color: '#ffd166', stroke: '#000', strokeThickness: 3 }).setOrigin(0.5, 1); }
  }

  update(dt, w) {
    if (this.dead) return;
    const p = w.player, dx = p.x - this.x, dy = p.y - this.y, dist = Math.hypot(dx, dy);
    this.t += dt; this.cd -= dt;
    const playerAlive = !w.playerDead;
    switch (this.state) {
      case 'idle':
        if (playerAlive && dist < this.aggro && w.zone.kind !== 'town') { this.state = 'chase'; break; }
        if (this.t > 1.5 + Math.random() * 2) { this.t = 0; this.state = 'wander'; const a = Math.random() * 6.28; this.wt = { x: this.home.x + Math.cos(a) * 2, y: this.home.y + Math.sin(a) * 2 }; }
        this.play('idle'); break;
      case 'wander': {
        if (playerAlive && dist < this.aggro) { this.state = 'chase'; break; }
        const wx = this.wt.x - this.x, wy = this.wt.y - this.y, wd = Math.hypot(wx, wy);
        if (wd < 0.2 || this.t > 3) { this.state = 'idle'; this.t = 0; break; }
        w.moveActor(this, wx / wd * this.speed * 0.45 * dt, wy / wd * this.speed * 0.45 * dt); this.setDirFromVel(wx, wy); this.play('walk'); break;
      }
      case 'chase': {
        if (!playerAlive || (!this.boss && Math.hypot(this.x - this.home.x, this.y - this.home.y) > 14)) { this.state = 'return'; break; }
        this.setDirFromVel(dx, dy);
        if (this.boss && this.cd <= 0) { this.startPattern(w); break; }
        const ai = this.base.ai, want = ai === 'ranged' ? 4.5 : 0.9 + this.r;
        if (ai === 'ranged' && dist < 7 && this.cd <= 0) { this.windup('shot', 0.55); break; }
        if (ai === 'charger' && dist < 5 && dist > 2 && this.cd <= 0) { this.windup('charge', 0.65); break; }
        if (dist < 0.9 + this.r + p.r && this.cd <= 0) { this.windup('melee', this.boss ? 0.6 : 0.42); break; }
        if (dist > want) { w.moveActor(this, dx / dist * this.speed * dt, dy / dist * this.speed * dt); this.play('walk'); }
        else if (ai === 'ranged' && dist < 3) { w.moveActor(this, -dx / dist * this.speed * 0.7 * dt, -dy / dist * this.speed * 0.7 * dt); this.play('walk'); }
        else this.play('idle');
        break;
      }
      case 'windup':
        if (this.sprite.anims.getProgress() >= 0.4) this.sprite.anims.pause();
        this.lockUntil = this.scene.time.now + 200;
        if (this.t >= this.wup) this.release(w);
        break;
      case 'dash': {
        const s = this.speed * 4.2 * dt;
        const moved = w.moveActor(this, this.dv.x * s, this.dv.y * s);
        this.play('walk');
        if (Math.hypot(p.x - this.x, p.y - this.y) < this.r + p.r + 0.2 && !this.dashHit) { this.dashHit = true; w.hitPlayer(this.atk * 1.3, this); }
        if (this.t > 0.42 || !moved) { this.state = 'chase'; this.cd = 1.4; }
        break;
      }
      case 'return': {
        const hx = this.home.x - this.x, hy = this.home.y - this.y, hd = Math.hypot(hx, hy);
        if (hd < 0.3) { this.state = 'idle'; this.hp = this.maxHp; break; }
        w.moveActor(this, hx / hd * this.speed * dt, hy / hd * this.speed * dt); this.setDirFromVel(hx, hy); this.play('walk');
        if (playerAlive && dist < this.aggro * 0.6) this.state = 'chase';
        break;
      }
    }
    this.sync();
    if (this.label) { this.label.setPosition(this.sprite.x, this.sprite.y - this.sprite.displayHeight * 0.86 - 10).setDepth(this.sprite.depth + 1); }
  }

  windup(kind, sec) {
    this.state = 'windup'; this.t = 0; this.wup = sec; this.wkind = kind;
    const w = this.scene.world;
    // 공격 그림의 앞부분(준비 동작)을 예고 시간에 맞춰 천천히 재생하고, 나머지는 공격 순간에 재생
    this.play('attack', true);
    const an = this.sprite.anims.currentAnim;
    if (an) this.sprite.anims.timeScale = (an.frames.length / an.frameRate * 0.4) / Math.max(0.2, sec);
    if (kind === 'melee') this.tele = w.telegraph(this.x, this.y, 1.1 + this.r, sec);
    if (kind === 'charge') { this.dv = norm(w.player.x - this.x, w.player.y - this.y); this.tele = w.telegraphLine(this, this.dv, 4.5, sec); }
    if (kind === 'shot') this.sprite.setTint(0xfff0a0);
  }
  release(w) {
    this.sprite.anims.timeScale = 1; this.sprite.anims.resume(); this.lockUntil = this.scene.time.now + 250;
    if (this.baseTint) this.sprite.setTint(this.baseTint); else this.sprite.clearTint();
    const p = w.player;
    if (this.wkind === 'melee') { if (Math.hypot(p.x - this.x, p.y - this.y) < 1.2 + this.r + p.r) w.hitPlayer(this.atk, this); this.state = 'chase'; this.cd = 1.1 + Math.random() * 0.5; }
    else if (this.wkind === 'charge') { this.state = 'dash'; this.t = 0; this.dashHit = false; }
    else if (this.wkind === 'shot') { w.shoot(this, norm(p.x - this.x, p.y - this.y), { speed: 6.5, dmg: this.atk, color: this.base.shot || 0xffffff, hostile: true }); this.state = 'chase'; this.cd = 1.8 + Math.random(); }
    else if (this.wkind === 'slam') { w.aoe(this.slamAt.x, this.slamAt.y, 2.4, this.atk * 1.6, true); w.shake(160, 0.01); this.state = 'chase'; this.cd = 2.2; }
    else if (this.wkind === 'ring') { for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2 + this.patI; w.shoot(this, { x: Math.cos(a), y: Math.sin(a) }, { speed: 4.2, dmg: this.atk * 0.8, color: 0xff9ad5, hostile: true, size: 1.3 }); } this.state = 'chase'; this.cd = 2.4; }
    else if (this.wkind === 'summon') { w.summonAdds(this, 3); this.state = 'chase'; this.cd = 2.6; }
    else if (this.wkind === 'blink') { const a = Math.random() * 6.28; const nx = p.x + Math.cos(a) * 2.2, ny = p.y + Math.sin(a) * 2.2; if (w.zone.grid.walkable(nx | 0, ny | 0)) { w.fx(this.x, this.y, 0xb48cff); this.x = nx; this.y = ny; w.fx(nx, ny, 0xb48cff); } this.state = 'chase'; this.cd = 0.6; }
    else this.state = 'chase';
    this.tele?.destroy(); this.tele = null;
  }
  startPattern(w) {
    const pat = this.pat[this.patI++ % this.pat.length];
    const p = w.player;
    if (pat === 'slam') { this.slamAt = { x: p.x, y: p.y }; this.windup('slam', 0.9); this.tele = w.telegraph(p.x, p.y, 2.4, 0.9); }
    else if (pat === 'ring') { this.windup('ring', 0.8); this.tele = w.telegraph(this.x, this.y, 1.6, 0.8, 0xff9ad5); }
    else if (pat === 'charge') this.windup('charge', 0.8);
    else if (pat === 'summon') this.windup('summon', 0.7);
    else if (pat === 'blink') this.windup('blink', 0.4);
    else this.windup('melee', 0.6);
  }
  takeHit(dmg, kx = 0, ky = 0) {
    if (this.dead) return;
    this.hp -= dmg; this.flash();
    if (!this.boss && this.state !== 'windup' && this.state !== 'dash') { this.x += kx * 0.25; this.y += ky * 0.25; this.state = 'chase'; }
    if (this.hp <= 0) this.die();
  }
  die() {
    this.dead = true; this.state = 'dead'; this.tele?.destroy();
    this.play('death', true); this.sprite.anims.timeScale = 1;
    this.sprite.setTintFill(0xffffff);
    this.scene.time.delayedCall(60, () => { if (this.sprite.active) { this.sprite.clearTint(); if (this.baseTint) this.sprite.setTint(this.baseTint); } });
    const sy = this.sprite.scaleY;
    this.scene.tweens.add({ targets: this.sprite, scaleY: sy * 0.25, scaleX: this.sprite.scaleX * 1.3, alpha: 0, delay: 200, duration: 380, ease: 'Quad.in' });
    this.scene.tweens.add({ targets: this.shadow, alpha: 0, delay: 250, duration: 400, onComplete: () => this.destroy() });
    this.hpBar?.clear(); this.label?.destroy();
  }
}

function norm(x, y) { const l = Math.hypot(x, y) || 1; return { x: x / l, y: y / l }; }
