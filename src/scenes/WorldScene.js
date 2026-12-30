// 게임 세계: 지도 그리기, 플레이어·몬스터·투사체·전리품, 층 이동.
import Phaser from 'phaser';
import { store } from '../core/store.js';
import { bus } from '../core/EventBus.js';
import { Rng } from '../core/rng.js';
import { getFloor, THEMES } from '../data/floors.js';
import { MOBS } from '../data/mobs.js';
import { ITEMS, makeItem, rollGear, itemDef } from '../data/items.js';
import { genZone, T } from '../systems/mapgen.js';
import { findPath } from '../systems/pathfind.js';
import { toScreen, screenDirToTile, depthOf } from '../systems/iso.js';
import { damage, playerStats } from '../systems/progression.js';
import { Actor } from '../entities/Actor.js';
import { Monster } from '../entities/Monster.js';
import { registerAnims } from '../systems/anims.js';
import { makeCharacterSheet } from '../systems/placeholderArt.js';
import { TILE_W, TILE_H, MAX_FLOOR } from '../config.js';
import { sfx } from '../audio/sfx.js';
import { music, trackFor } from '../audio/music.js';

const CHUNK = 16;
const WEAPON = {
  sword: { range: 1.7, arc: 1.4, cd: 0.42, mul: 1 },
  bow: { range: 7.5, cd: 0.55, mul: 0.9, shot: 0xfff2b0 },
  staff: { range: 6.5, cd: 0.7, mul: 1.15, shot: 0x9fd8ff, splash: 1.2 }
};

export class WorldScene extends Phaser.Scene {
  constructor() { super('World'); }

  init(data) {
    const st = store.state;
    this.floorNo = data.floor ?? st.floor.cur;
    this.zoneName = data.zone ?? st.floor.zone ?? 'town';
    this.entry = data.entry || 'spawn';
    // scene.restart 는 같은 객체를 다시 쓰므로 이전 방문의 값을 지운다
    this.leaving = false; this.bossDeadThisVisit = false; this.playerDead = false; this.boss = null; this.dark = null; this.autoPath = null; this.onArrive = null;
  }

  create() {
    this.world = this;
    this.floor = getFloor(this.floorNo);
    this.theme = THEMES[this.floor.theme] || THEMES.meadow;
    this.zone = genZone(this.floor, this.zoneName);
    this.rng = new Rng(Date.now());
    store.dispatch('enterZone', { floor: this.floorNo, zone: this.zoneName });
    this.cameras.main.setBackgroundColor(this.zone.kind === 'dungeon' ? '#07080f' : this.zone.kind === 'town' ? '#1b2a3a' : '#17263a');

    this.mobs = []; this.shots = []; this.loot = []; this.teles = []; this.fades = [];
    this.input2 = { mx: 0, my: 0 }; this.atkCd = 0; this.skillCd = [0, 0]; this.autoPath = null; this.regenT = 0; this.saveT = 0;
    this.explored = new Uint8Array(this.zone.grid.w * this.zone.grid.h);

    this.drawGround();
    this.drawWalls();
    this.drawProps();
    this.spawnObjects();
    this.spawnPlayer();
    this.zone.mobs.forEach(m => this.addMob(m));
    if (this.zone.boss && !this.bossDeadThisVisit) this.spawnBoss();

    const cam = this.cameras.main;
    cam.startFollow(this.player.sprite, true, 0.12, 0.12, 0, 20);
    this.fitZoom(); this.scale.on('resize', this.fitZoom, this);
    cam.fadeIn(350, 0, 0, 0);

    if (this.zone.kind === 'dungeon') this.makeDarkness();
    music.play(trackFor(this.floor.theme, this.zone.kind));

    this.unsubs = [
      bus.on('input:move', v => { this.input2 = v; if (v.mx || v.my) this.autoPath = null; }),
      bus.on('input:attack', () => this.playerAttack(true)),
      bus.on('input:skill', i => this.useSkill(i)),
      bus.on('input:interact', () => this.interact()),
      bus.on('input:guide', () => this.startGuide()),
      bus.on('input:potion', () => this.drinkPotion()),
      bus.on('travel', d => this.travel(d.floor, d.zone, d.entry))
    ];
    this.events.once('shutdown', () => { this.unsubs.forEach(u => u()); this.scale.off('resize', this.fitZoom, this); store.save(); });

    if (!this.scene.isActive('UI')) this.scene.launch('UI'); else this.scene.get('UI').events.emit('zoneChanged');
    this.emitZone();
    const title = this.zone.kind === 'town' ? this.floor.town : this.zone.kind === 'field' ? this.floor.field : this.floor.dun;
    bus.emit('banner', { top: `${this.floorNo}층 · ${this.floor.band.n}`, title, sub: this.zone.kind === 'town' && !store.state.floor.cleared[this.floorNo] ? this.floor.story : '' });
  }

  fitZoom() {
    const { width, height } = this.scale;
    const z = Phaser.Math.Clamp(Math.sqrt(width * height) / 720, 0.72, 1.45);
    this.cameras.main.setZoom(z);
  }

  /* ---------- 지도 그리기 ---------- */
  tileKey(x, y, v) {
    const n = this.floor.theme, h = ((x * 73856093) ^ (y * 19349663)) >>> 0;
    if (v === T.WATER) return [`tile_${n}_water`];
    // 그린 바닥 세트가 있으면 4x4 칸이 이어지는 진짜 재질 타일을 쓴다
    if (this.textures.exists(`tileset_${n}`)) {
      const k = this.zone.kind === 'dungeon' ? 'd' : v === T.PATH ? 'p' : 'g';
      return [`tileset_${n}`, `${k}_${x & 3}_${y & 3}`];
    }
    if (this.zone.kind === 'dungeon') return [`tile_${n}_d${h % 2}`];
    if (v === T.PATH) return [`tile_${n}_path`];
    return [`tile_${n}_g${h % 3}`];
  }
  drawGround() {
    const g = this.zone.grid, isWall = (x, y) => g.in(x, y) && g.get(x, y) === T.WALL;
    for (let cy = 0; cy < g.h; cy += CHUNK) for (let cx = 0; cx < g.w; cx += CHUNK) {
      const origin = toScreen(cx, cy);
      const w = CHUNK * TILE_W, h = CHUNK * TILE_H + TILE_H;
      const rt = this.add.renderTexture(origin.x - w / 2, origin.y, w, h).setOrigin(0, 0).setDepth(-10);
      rt.beginDraw();
      let any = false;
      for (let y = cy; y < Math.min(g.h, cy + CHUNK); y++) for (let x = cx; x < Math.min(g.w, cx + CHUNK); x++) {
        const v = g.get(x, y); if (v !== T.FLOOR && v !== T.PATH && v !== T.WATER) continue;
        const p = toScreen(x, y), [key, frame] = this.tileKey(x, y, v);
        const dx = p.x - origin.x + w / 2 - TILE_W / 2, dy = p.y - origin.y;
        rt.batchDrawFrame(key, frame, dx, dy);
        // 벽 바로 옆 바닥에는 벽 그늘을 얹어 바닥과 벽이 붙어 보이게 한다
        if (isWall(x - 1, y)) rt.batchDrawFrame('ao_w', undefined, dx, dy, this.zone.kind === 'dungeon' ? 0.75 : 0.5);
        if (isWall(x, y - 1)) rt.batchDrawFrame('ao_n', undefined, dx, dy, this.zone.kind === 'dungeon' ? 0.75 : 0.5);
        any = true;
      }
      rt.endDraw();
      if (!any) rt.destroy();
    }
  }
  drawWalls() {
    const g = this.zone.grid, n = this.floor.theme, dun = this.zone.kind === 'dungeon';
    const set = this.textures.exists(`tileset_${n}`), key = set ? `tileset_${n}` : `tile_${n}_${dun ? 'dwall' : 'wall'}`;
    this.walls = new Map();
    for (let y = 0; y < g.h; y++) for (let x = 0; x < g.w; x++) {
      if (g.get(x, y) !== T.WALL) continue;
      const p = toScreen(x + 0.5, y + 0.5);
      const im = this.add.image(p.x, p.y + TILE_H / 2, key, set ? `${dun ? 'dw' : 'w'}_${x & 3}_${y & 3}` : undefined).setOrigin(0.5, 1).setDepth(depthOf(x + 0.5, y + 0.5) + 3);
      this.walls.set(x + y * g.w, im);
    }
    this.fadedWalls = new Set();
  }
  drawProps() {
    this.nodes = [];
    for (const pr of this.zone.props) {
      let key = pr.kind === 'node' ? `prop_node_${pr.node}` : `prop_${pr.kind}`;
      if (!this.textures.exists(key)) key = pr.kind.startsWith('tree') ? 'prop_tree' : 'prop_rock';
      const p = toScreen(pr.x + 0.5, pr.y + 0.5);
      const flat = pr.kind === 'flower' || pr.kind === 'grass' || pr.kind === 'bones' || pr.kind === 'rubble';
      // 그린 소품은 2배 크기로 저장돼 있어 customData.scale(0.5)로 줄인다. 자동 그림은 예전 배율.
      const real = this.textures.get(key).customData?.scale;
      const sc = real ?? (pr.kind === 'tree' ? 1.25 : 0.8), jitter = real ? 1 + ((pr.x * 7 + pr.y * 13) % 7 - 3) * 0.03 : 1;
      const im = this.add.image(p.x, p.y + (real ? 2 : 6), key).setOrigin(0.5, real ? 0.9 : 0.92).setScale(sc * jitter).setDepth(flat ? -5 : depthOf(pr.x + 0.5, pr.y + 0.5) + 4);
      if (real && (pr.x + pr.y) % 2 && pr.kind !== 'sign' && pr.kind !== 'stall') im.setFlipX(true);
      if (pr.kind === 'torch') {
        const glow = this.add.image(p.x, p.y - (real ? 66 : 30), 'prop_spark').setTint(0xffb347).setAlpha(0.5).setScale(1.6).setBlendMode(Phaser.BlendModes.ADD).setDepth(im.depth + 1);
        this.tweens.add({ targets: glow, alpha: 0.3, scale: 1.4, yoyo: true, repeat: -1, duration: 300 + Math.random() * 200 });
      }
      if (pr.kind === 'node') { pr.im = im; pr.ready = true; this.nodes.push(pr); this.tweens.add({ targets: im, y: im.y - 3, yoyo: true, repeat: -1, duration: 900 }); }
    }
  }
  spawnObjects() {
    this.objs = [];
    for (const o of this.zone.objs) this.addObj(o);
  }
  addObj(o) {
    const p = toScreen(o.x + 0.5, o.y + 0.5);
    if (o.type === 'npc') {
      const key = `npc_${o.npc}`; makeCharacterSheet(this, key); registerAnims(this, key);
      const a = new Actor(this, key, o.x + 0.5, o.y + 0.5); a.dir = 'se'; a.play('idle', true); o.actor = a;
    } else {
      const key = o.type === 'exit' ? (o.to === 'downstairs' || o.to === 'next' ? 'prop_stairs' : 'prop_exit') : `prop_${o.type}`;
      const real = this.textures.get(key).customData?.scale;
      o.im = this.add.image(p.x, p.y + (real ? 2 : 8), key).setOrigin(0.5, 0.9).setScale(real ?? 1).setDepth(o.type === 'exit' && key === 'prop_exit' ? -4 : depthOf(o.x + 0.5, o.y + 0.5) + 4);
      if (o.type === 'exit' || o.type === 'warp') this.tweens.add({ targets: o.im, alpha: 0.65, yoyo: true, repeat: -1, duration: 800 });
    }
    const top = o.type === 'npc' ? 70 : o.im && o.im.texture.customData?.scale ? Math.max(58, o.im.displayHeight * 0.9 + 8) : 58;
    o.label = this.add.text(p.x, p.y - top, o.name, { fontFamily: 'sans-serif', fontSize: '13px', color: o.type === 'npc' ? '#ffe9a8' : '#ffffff', stroke: '#1a1430', strokeThickness: 4 }).setOrigin(0.5, 1).setDepth(depthOf(o.x, o.y) + 400);
    this.objs.push(o);
    return o;
  }
  spawnPlayer() {
    const look = store.state.player.look;
    makeCharacterSheet(this, look); registerAnims(this, look);
    let s = this.zone.spawn;
    if (this.entry !== 'spawn') {
      const ex = this.zone.objs.find(o => o.type === 'exit' && o.to === this.entry);
      if (ex) s = this.nearestFree(ex.x + 1.5, ex.y + 1.5);
    }
    this.player = new Actor(this, look, s.x, s.y, { r: 0.32 });
    const st = playerStats(store.state);
    if (store.state.player.hp <= 0) store.dispatch('revive');
    this.player.maxHp = st.maxHp;
  }
  nearestFree(x, y) {
    const g = this.zone.grid;
    for (let r = 0; r < 6; r++) for (let oy = -r; oy <= r; oy++) for (let ox = -r; ox <= r; ox++) if (g.walkable((x + ox) | 0, (y + oy) | 0)) return { x: ((x + ox) | 0) + 0.5, y: ((y + oy) | 0) + 0.5 };
    return this.zone.spawn;
  }
  addMob(spawn, o = {}) {
    const base = MOBS[spawn.mob]; if (!base) return null;
    makeCharacterSheet(this, base.art, { col: base.col, fly: base.fly }); registerAnims(this, base.art);
    const tier = (this.floor.tierBase || 0) + (spawn.elite ? 0 : 0);
    const m = new Monster(this, spawn, this.floorNo, { tier, ...o });
    this.mobs.push(m);
    return m;
  }
  spawnBoss() {
    const b = this.zone.boss;
    const kills = store.state.floor.bossKills[this.floorNo] || 0;
    this.boss = this.addMob({ x: b.x, y: b.y, mob: b.mob }, { boss: true, name: b.n, pat: b.pat, tier: Math.min(4, (this.floor.tierBase || 0) + Math.min(2, kills)) });
    this.boss.aggro = 7;
    bus.emit('boss', null);
  }
  makeDarkness() {
    const key = 'vignette';
    if (!this.textures.exists(key)) {
      const c = document.createElement('canvas'); c.width = c.height = 512; const x = c.getContext('2d');
      const g = x.createRadialGradient(256, 256, 60, 256, 256, 256); g.addColorStop(0, 'rgba(5,6,14,0)'); g.addColorStop(0.55, 'rgba(5,6,14,.35)'); g.addColorStop(1, 'rgba(5,6,14,.92)');
      x.fillStyle = g; x.fillRect(0, 0, 512, 512); this.textures.addCanvas(key, c);
    }
    this.dark = this.add.image(0, 0, key).setDepth(90000).setScrollFactor(1);
  }

  /* ---------- 갱신 ---------- */
  update(time, dms) {
    const dt = Math.min(0.05, dms / 1000);
    store.dispatch('tick', { ms: dms });
    this.updatePlayer(dt);
    for (const m of this.mobs) m.update(dt, this);
    this.separateMobs();
    this.mobs = this.mobs.filter(m => !m.dead || m.sprite.active);
    this.updateShots(dt);
    this.updateLoot(dt);
    this.updateWalls();
    this.reveal();
    if (this.dark) { this.dark.setPosition(this.player.sprite.x, this.player.sprite.y - 30); const cam = this.cameras.main; this.dark.setScale(Math.max(cam.width, cam.height) / cam.zoom / 512 * 1.25); }
    this.atkCd -= dt; this.skillCd[0] -= dt; this.skillCd[1] -= dt;
    if ((this.regenT += dt) > 1) { this.regenT = 0; const st = playerStats(store.state); store.dispatch('regen', { hp: st.maxHp * (this.zone.kind === 'town' ? 0.08 : 0.012), mp: st.maxMp * 0.04 }); }
    if ((this.saveT += dt) > 10) { this.saveT = 0; store.save(); }
    if (this.zone.respawn) this.respawnMobs(dt);
    this.nearObj = this.findNearObj();
    bus.emit('hud', this.hudData());
  }

  updatePlayer(dt) {
    const p = this.player; if (this.playerDead) return;
    const st = playerStats(store.state); p.maxHp = st.maxHp;
    let { mx, my } = this.input2, vx = 0, vy = 0;
    if (mx || my) { const d = screenDirToTile(mx, my); const m = Math.min(1, Math.hypot(mx, my)); vx = d.x * m; vy = d.y * m; }
    else if (this.autoPath?.length) {
      const n = this.autoPath[0], dx = n.x - p.x, dy = n.y - p.y, d = Math.hypot(dx, dy);
      if (d < 0.25) { this.autoPath.shift(); if (!this.autoPath.length) { this.autoPath = null; this.onArrive?.(); this.onArrive = null; } }
      else { vx = dx / d; vy = dy / d; }
    }
    const now = this.time.now;
    if (p.dash) { this.updateDash(dt); p.sync(); return; }
    const moving = vx || vy;
    if (moving) {
      // 타격 순간이 지나면 이동으로 공격 동작을 끊을 수 있다 (손맛이 덜 답답하게)
      if (p.action === 'attack' && now >= (p.cancelAt || 0)) p.lockUntil = 0;
      const atk = p.action === 'attack' && now < p.lockUntil;
      const sp = st.spd * dt * (atk ? 0.35 : 1);
      this.moveActor(p, vx * sp, vy * sp);
      if (!atk) p.setDirFromVel(vx, vy);
      p.play('walk');
      if (p.action === 'walk') { p.sprite.anims.timeScale = Math.max(0.6, Math.hypot(vx, vy)) * (st.spd / 3.6); sfx.step(); } // 조이스틱을 살짝 밀면 천천히 걷는다
    } else { p.play('idle'); if (p.action === 'idle') p.sprite.anims.timeScale = 1; }
    if (store.state.settings.autoAttack && !moving && this.zone.kind !== 'town') this.playerAttack(false);
    p.sync();
  }

  walkableCircle(x, y, r) {
    const g = this.zone.grid;
    return g.walkable((x - r) | 0, (y - r) | 0) && g.walkable((x + r) | 0, (y - r) | 0) && g.walkable((x - r) | 0, (y + r) | 0) && g.walkable((x + r) | 0, (y + r) | 0);
  }
  moveActor(a, dx, dy) {
    let moved = false;
    if (this.walkableCircle(a.x + dx, a.y, a.r)) { a.x += dx; moved = true; }
    if (this.walkableCircle(a.x, a.y + dy, a.r)) { a.y += dy; moved = true; }
    return moved;
  }
  separateMobs() {
    const ms = this.mobs;
    for (let i = 0; i < ms.length; i++) for (let j = i + 1; j < ms.length; j++) {
      const a = ms[i], b = ms[j]; if (a.dead || b.dead) continue;
      const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy), min = a.r + b.r;
      if (d > 0.001 && d < min) { const push = (min - d) / 2 / d; this.moveActor(a, -dx * push, -dy * push); this.moveActor(b, dx * push, dy * push); }
    }
  }
  updateWalls() {
    const g = this.zone.grid, p = this.player, px = p.x | 0, py = p.y | 0, now = new Set();
    for (let oy = 0; oy <= 3; oy++) for (let ox = 0; ox <= 3; ox++) {
      const im = this.walls.get((px + ox) + (py + oy) * g.w);
      if (im && (ox + oy) > 0) { im.setAlpha(0.35); now.add(im); }
    }
    for (const im of this.fadedWalls) if (!now.has(im)) im.setAlpha(1);
    this.fadedWalls = now;
  }
  reveal() {
    const g = this.zone.grid, p = this.player, R = this.zone.kind === 'dungeon' ? 7 : 10;
    for (let oy = -R; oy <= R; oy++) for (let ox = -R; ox <= R; ox++) {
      if (ox * ox + oy * oy > R * R) continue;
      const x = (p.x | 0) + ox, y = (p.y | 0) + oy; if (g.in(x, y)) this.explored[x + y * g.w] = 1;
    }
  }

  /* ---------- 전투 ---------- */
  weapon() { const w = store.state.equip.weapon; return { def: w ? itemDef(w) : null, ...WEAPON[w ? itemDef(w).wtype || 'sword' : 'sword'] }; }
  nearestMob(range) {
    let best = null, bd = range;
    for (const m of this.mobs) { if (m.dead) continue; const d = Math.hypot(m.x - this.player.x, m.y - this.player.y) - m.r; if (d < bd) { bd = d; best = m; } }
    return best;
  }
  playerAttack(manual) {
    if (this.atkCd > 0 || this.playerDead || this.zone.kind === 'town' || this.player.dash) return;
    const w = this.weapon(), target = this.nearestMob(manual ? w.range + 2 : w.range);
    if (!target && !manual) return;
    const p = this.player, st = playerStats(store.state);
    if (target) p.setDirFromVel(target.x - p.x, target.y - p.y);
    p.play('attack', true);
    const dur = p.lockUntil - this.time.now, hitMs = Math.round(dur * 0.42); // 휘두르는 그림의 가운데쯤에 맞는다
    p.cancelAt = this.time.now + hitMs + 40;
    this.atkCd = w.cd; this.combo = (this.combo || 0) + 1;
    sfx.swing(w.def?.wtype || 'sword');
    if (w.shot) {
      const dir = target ? norm(target.x - p.x, target.y - p.y) : this.facingVec();
      this.time.delayedCall(hitMs, () => this.shoot(p, dir, { speed: 13, dmg: st.atk * w.mul, color: w.shot, splash: w.splash, range: w.range + 1 }));
    } else {
      this.time.delayedCall(hitMs, () => {
        const f = target ? norm(target.x - p.x, target.y - p.y) : this.facingVec();
        this.slashFx(p, f, this.combo % 2 === 0);
        let hits = 0;
        for (const m of this.mobs) {
          if (m.dead) continue;
          const dx = m.x - p.x, dy = m.y - p.y, d = Math.hypot(dx, dy);
          if (d - m.r > w.range) continue;
          const dot = (dx * f.x + dy * f.y) / (d || 1);
          if (d > 0.7 && dot < Math.cos(w.arc)) continue;
          this.hitMob(m, st.atk * w.mul, dx / (d || 1), dy / (d || 1)); hits++;
        }
        if (hits) this.hitStop(55);
      });
    }
  }
  // 타격 순간 잠깐 멈춤: 맞은 느낌을 준다
  hitStop(ms) {
    if (this.stopping) return; this.stopping = true;
    const list = [this.player, ...this.mobs.filter(m => !m.dead && Math.hypot(m.x - this.player.x, m.y - this.player.y) < 4)].filter(a => a.sprite.anims.isPlaying);
    list.forEach(a => a.sprite.anims.pause());
    this.time.delayedCall(ms, () => { list.forEach(a => a.sprite.active && a.sprite.anims.resume()); this.stopping = false; });
  }
  updateDash(dt) {
    const p = this.player, d = p.dash; d.t += dt;
    const step = Math.min(dt, 0.02) * d.speed;
    for (let k = 0; k < 3; k++) this.moveActor(p, d.f.x * step / 3, d.f.y * step / 3);
    if ((d.ghostT = (d.ghostT || 0) - dt) <= 0) { d.ghostT = 0.03; this.ghost(p); }
    for (const m of this.mobs) {
      if (m.dead || d.hit.has(m)) continue;
      if (Math.hypot(m.x - p.x, m.y - p.y) - m.r < 1.1) { d.hit.add(m); this.hitMob(m, d.atk, d.f.x, d.f.y); this.hitStop(45); }
    }
    if (d.t >= d.dur) { p.dash = null; this.slashFx(p, d.f, false, 1.25); this.shake(70, 0.004); }
  }
  ghost(a) {
    const g = this.add.image(a.sprite.x, a.sprite.y, a.sprite.texture.key, a.sprite.frame.name).setOrigin(0.5, 0.86).setScale(a.sprite.scaleX, a.sprite.scaleY).setFlipX(a.sprite.flipX)
      .setTintFill(0x9fdcff).setAlpha(0.45).setDepth(a.sprite.depth - 1).setBlendMode(Phaser.BlendModes.ADD);
    this.tweens.add({ targets: g, alpha: 0, duration: 220, onComplete: () => g.destroy() });
  }
  facingVec() {
    const map = { e: [1, -1], se: [1, 0], s: [1, 1], sw: [0, 1], w: [-1, 1], nw: [-1, 0], n: [-1, -1], ne: [0, -1] };
    const [x, y] = map[this.player.dir]; return norm(x, y);
  }
  useSkill(i) {
    if (this.skillCd[i] > 0 || this.playerDead || this.zone.kind === 'town' || this.player.dash) return;
    const st = playerStats(store.state), p = this.player, cost = i === 0 ? 12 : 18;
    if (store.state.player.mp < cost) { bus.emit('toast', '마나가 부족해요'); return; }
    store.dispatch('useMp', { amount: cost });
    sfx.skill(i);
    if (i === 0) { // 회오리 베기: 한 바퀴 돌며 세 번 벤다
      this.skillCd[0] = 4;
      const DIRS = ['s', 'se', 'e', 'ne', 'n', 'nw', 'w', 'sw'], start = DIRS.indexOf(p.dir);
      for (let k = 0; k < 8; k++) this.time.delayedCall(k * 48, () => { p.dir = DIRS[(start + k + 1) % 8]; p.play('attack', true); p.sprite.anims.setProgress(0.45); });
      p.lockUntil = this.time.now + 420; p.cancelAt = this.time.now + 420;
      for (let k = 0; k < 3; k++) this.time.delayedCall(60 + k * 130, () => {
        const ring = this.add.image(p.sprite.x, p.sprite.y - 6, 'prop_ring').setDepth(p.sprite.depth + 2).setScale(0.5).setTint(0xaee6ff).setBlendMode(Phaser.BlendModes.ADD);
        this.tweens.add({ targets: ring, scale: 2.3, alpha: 0, duration: 320, onComplete: () => ring.destroy() });
        let hit = 0;
        for (const m of this.mobs) { if (m.dead) continue; const d = Math.hypot(m.x - p.x, m.y - p.y); if (d - m.r < 2.6) { this.hitMob(m, st.atk * 0.75, (m.x - p.x) / (d || 1), (m.y - p.y) / (d || 1)); hit++; } }
        if (hit) this.hitStop(40);
        this.shake(70, 0.003);
      });
    } else { // 돌진 베기: 잔상을 남기며 빠르게 미끄러진다
      this.skillCd[1] = 6;
      const t = this.nearestMob(6); const f = t ? norm(t.x - p.x, t.y - p.y) : this.facingVec();
      p.setDirFromVel(f.x, f.y); p.play('attack', true); p.sprite.anims.setProgress(0.3);
      p.dash = { f, t: 0, dur: 0.2, speed: 20, atk: st.atk * 2.6, hit: new Set() };
      this.fx(p.x, p.y, 0xaee6ff);
    }
  }
  hitMob(m, atk, kx, ky) {
    const st = playerStats(store.state), crit = Math.random() < st.crit;
    const dmg = damage(atk, m.def, 1, crit, st.critDmg);
    m.takeHit(dmg, kx, ky);
    this.dmgText(m, dmg, crit ? '#ffd166' : '#ffffff', crit);
    this.sparks(m, crit ? 0xffd166 : 0xffffff, crit ? 9 : 5, kx, ky);
    sfx.hit(crit); if (crit) this.shake(60, 0.0035);
    if (m.dead) this.onMobDeath(m);
  }
  hitPlayer(atk, src) {
    if (this.playerDead) return;
    const st = playerStats(store.state);
    const dmg = damage(atk, st.def);
    store.dispatch('damagePlayer', { amount: dmg });
    this.player.flash(0xff6b6b); if (!this.player.dash && this.player.action !== 'attack') this.player.play('hurt', true); sfx.hurt();
    this.dmgText(this.player, dmg, '#ff6b6b');
    this.cameras.main.shake(80, 0.003);
    if (store.state.player.hp <= 0) this.playerDie();
  }
  playerDie() {
    this.playerDead = true; this.player.play('death', true);
    bus.emit('toast', '쓰러졌어요… 마을에서 다시 일어나요');
    this.time.delayedCall(1600, () => { store.dispatch('revive'); this.travel(this.floorNo, 'town', 'spawn'); });
  }
  onMobDeath(m) {
    sfx.mobDie(); this.sparks(m, 0xffe9a8, 10, 0, 0, 1.6);
    store.dispatch('kill');
    store.dispatch('gainExp', { amount: m.exp });
    const drops = [];
    drops.push({ kind: 'gold', amount: m.gold });
    for (const [mat, p] of m.base.drop || []) if (Math.random() < p * (m.elite ? 2 : 1)) drops.push({ kind: 'mat', id: mat, qty: 1 });
    const gearP = m.boss ? 1 : m.elite ? 0.35 : 0.035;
    if (Math.random() < gearP) drops.push({ kind: 'item', item: rollGear(this.floorNo, m.lv, this.rng, m.boss ? 2 : m.elite ? 1 : 0) });
    if (Math.random() < 0.06) drops.push({ kind: 'item', item: makeItem(this.floorNo < 20 ? 'pot_s' : 'pot_m') });
    if (m.boss) {
      if (this.floor.boss.drop && ITEMS[this.floor.boss.drop]) drops.push({ kind: 'item', item: makeItem(this.floor.boss.drop, { grade: 2 }) });
      drops.push({ kind: 'item', item: rollGear(this.floorNo, m.lv, this.rng, 3) });
      this.onBossDown();
    }
    drops.forEach((d, i) => this.dropLoot(m.x, m.y, d, i, drops.length));
    if (m.spawn && this.zone.respawn && !m.summoned) m.spawn.deadAt = this.time.now;
  }
  onBossDown() {
    store.dispatch('bossKilled', { floor: this.floorNo }); sfx.bossDown();
    this.bossDeadThisVisit = true;
    this.shake(300, 0.012);
    const s = this.zone.stairs;
    if (this.floorNo < MAX_FLOOR) {
      const o = this.addObj({ type: 'exit', x: s.x, y: s.y, to: 'next', name: `${this.floorNo + 1}층으로 올라가는 계단` });
      o.im.setScale(0.2); this.tweens.add({ targets: o.im, scale: 1.1, duration: 600, ease: 'Back.out' });
      this.fx(s.x + 0.5, s.y + 0.5, 0xc9b6ff);
    }
    bus.emit('bannerBig', { title: '층 보스 처치!', sub: this.floorNo < MAX_FLOOR ? `보스방 가운데에 ${this.floorNo + 1}층 계단이 생겼어요` : '탑의 정상에 올랐어요' });
    bus.emit('boss', null);
  }
  dropLoot(x, y, d, i, n) {
    const a = (i / Math.max(1, n)) * Math.PI * 2 + Math.random();
    const tx = x + Math.cos(a) * 0.8, ty = y + Math.sin(a) * 0.8;
    const p = toScreen(x, y), q = toScreen(tx, ty);
    let col = 0xffd166, size = 0.18;
    if (d.kind === 'item') { const g = d.item.grade || 0; col = [0xdde3ea, 0x4fd27a, 0x4d9cff, 0xb36bff, 0xffa31a, 0xff4d6d][g]; size = 0.3; }
    if (d.kind === 'mat') col = 0x9ad66b;
    const im = this.add.image(p.x, p.y - 20, 'prop_spark').setTint(col).setScale(size).setBlendMode(Phaser.BlendModes.ADD).setDepth(depthOf(tx, ty) + 8);
    this.tweens.add({ targets: im, x: q.x, y: q.y - 6, duration: 420, ease: 'Quad.out' });
    if (d.kind === 'item' && d.item.grade >= 2) { const beam = this.add.rectangle(q.x, q.y - 40, 4, 80, col, 0.5).setBlendMode(Phaser.BlendModes.ADD).setDepth(im.depth); d.beam = beam; this.tweens.add({ targets: beam, alpha: 0.15, yoyo: true, repeat: -1, duration: 600 }); }
    this.loot.push({ ...d, x: tx, y: ty, im, t: 0 });
  }
  updateLoot(dt) {
    const p = this.player;
    for (const L of this.loot) {
      L.t += dt; if (L.t < 0.5 || L.taken) continue;
      const dx = p.x - L.x, dy = p.y - L.y, d = Math.hypot(dx, dy);
      const magnet = L.kind === 'gold' || L.kind === 'mat' ? 3.2 : 1.4;
      if (d < magnet) { L.x += dx / d * Math.min(d, 9 * dt); L.y += dy / d * Math.min(d, 9 * dt); const q = toScreen(L.x, L.y); L.im.setPosition(q.x, q.y - 6); L.beam?.setPosition(q.x, q.y - 40); }
      if (d < 0.45) {
        L.taken = true; L.im.destroy(); L.beam?.destroy();
        if (L.kind === 'gold') { store.dispatch('gainGold', { amount: L.amount }); this.floatText(p, `+${L.amount} G`, '#ffd166'); sfx.coin(); }
        if (L.kind === 'mat') { store.dispatch('addMat', { id: L.id, qty: L.qty }); sfx.coin(); }
        if (L.kind === 'item') { store.dispatch('addItem', { item: L.item }); bus.emit('pickup', L.item); sfx.pickup(L.item.grade || 0); }
      }
    }
    this.loot = this.loot.filter(L => !L.taken);
  }
  respawnMobs() {
    const now = this.time.now;
    for (const s of this.zone.mobs) {
      if (!s.deadAt || now - s.deadAt < 14000) continue;
      if (Math.hypot(s.x - this.player.x, s.y - this.player.y) < 9) continue;
      s.deadAt = 0; const m = this.addMob(s); if (m) { m.sprite.setAlpha(0); this.tweens.add({ targets: m.sprite, alpha: 1, duration: 500 }); }
    }
  }
  summonAdds(boss, n) {
    const pool = this.zone.kind === 'dungeon' ? this.floor.dunMobs : this.floor.fieldMobs;
    for (let i = 0; i < n; i++) { const a = Math.random() * 6.28; const s = this.nearestFree(boss.x + Math.cos(a) * 2, boss.y + Math.sin(a) * 2); const m = this.addMob({ x: s.x, y: s.y, mob: pool[i % pool.length] }); if (m) { m.summoned = true; m.state = 'chase'; this.fx(s.x, s.y, 0x9ad66b); } }
  }
  shoot(src, dir, o) {
    const p = toScreen(src.x, src.y);
    const im = this.add.image(p.x, p.y - 26, 'prop_spark').setTint(o.color).setScale(0.22 * (o.size || 1)).setBlendMode(Phaser.BlendModes.ADD);
    this.shots.push({ x: src.x + dir.x * 0.3, y: src.y + dir.y * 0.3, vx: dir.x * o.speed, vy: dir.y * o.speed, life: (o.range || 9) / o.speed, im, ...o });
  }
  updateShots(dt) {
    const g = this.zone.grid, p = this.player;
    for (const s of this.shots) {
      s.x += s.vx * dt; s.y += s.vy * dt; s.life -= dt;
      const q = toScreen(s.x, s.y); s.im.setPosition(q.x, q.y - 26).setDepth(depthOf(s.x, s.y) + 7);
      if (!g.walkable(s.x | 0, s.y | 0) && g.get(s.x | 0, s.y | 0) !== T.WATER) s.life = 0;
      if (s.hostile) { if (!this.playerDead && Math.hypot(p.x - s.x, p.y - s.y) < p.r + 0.2) { this.hitPlayer(s.dmg, null); s.life = 0; } }
      else for (const m of this.mobs) {
        if (m.dead) continue;
        if (Math.hypot(m.x - s.x, m.y - s.y) < m.r + 0.2) {
          this.hitMob(m, s.dmg, s.vx / 11, s.vy / 11);
          if (s.splash) for (const o of this.mobs) if (o !== m && !o.dead && Math.hypot(o.x - s.x, o.y - s.y) < s.splash) this.hitMob(o, s.dmg * 0.5, 0, 0);
          s.life = 0; break;
        }
      }
      if (s.life <= 0) { this.fx(s.x, s.y, s.color, 0.5); s.im.destroy(); }
    }
    this.shots = this.shots.filter(s => s.life > 0);
  }
  aoe(x, y, r, atk, hostile) {
    this.fx(x, y, 0xff9a6b, 1.6);
    if (hostile && Math.hypot(this.player.x - x, this.player.y - y) < r) this.hitPlayer(atk, null);
  }

  /* ---------- 연출 ---------- */
  telegraph(x, y, r, sec, col = 0xff3b3b) {
    const p = toScreen(x, y);
    const g = this.add.ellipse(p.x, p.y, r * TILE_W * 1.414, r * TILE_H * 1.414, col, 0.18).setStrokeStyle(2, col, 0.8).setDepth(-3);
    const fill = this.add.ellipse(p.x, p.y, 1, 1, col, 0.35).setDepth(-3);
    this.tweens.add({ targets: fill, displayWidth: r * TILE_W * 1.414, displayHeight: r * TILE_H * 1.414, duration: sec * 1000 });
    return { destroy: () => { g.destroy(); fill.destroy(); } };
  }
  telegraphLine(a, dir, len, sec) {
    const p = toScreen(a.x, a.y), q = toScreen(a.x + dir.x * len, a.y + dir.y * len);
    const g = this.add.graphics().setDepth(-3);
    g.lineStyle(18, 0xff3b3b, 0.28).lineBetween(p.x, p.y, q.x, q.y).lineStyle(2, 0xff3b3b, 0.8).lineBetween(p.x, p.y, q.x, q.y);
    return { destroy: () => g.destroy() };
  }
  slashFx(p, f, flip = false, sc = 1) {
    const s = toScreen(p.x + f.x * 0.75, p.y + f.y * 0.75);
    const ang = Math.atan2((f.x + f.y) * 0.5, f.x - f.y);
    const g = this.weapon().def?.grade || 0, col = [0xffffff, 0xbaffd0, 0xbfe0ff, 0xe3c8ff, 0xffd9a0, 0xffb3c2][g];
    const im = this.add.image(s.x, s.y - 24, 'prop_slash').setRotation(ang + Math.PI / 2).setScale(0.6 * sc, (flip ? -0.6 : 0.6) * sc).setTint(col).setDepth(p.sprite.depth + 2).setBlendMode(Phaser.BlendModes.ADD);
    this.tweens.add({ targets: im, alpha: 0, scaleX: 1.05 * sc, scaleY: (flip ? -1.05 : 1.05) * sc, duration: 200, ease: 'Quad.out', onComplete: () => im.destroy() });
  }
  // 맞은 자리에서 작은 불꽃이 튄다
  sparks(a, col, n, kx = 0, ky = 0, spread = 1) {
    const x0 = a.sprite.x, y0 = a.sprite.y - a.sprite.displayHeight * 0.45;
    const base = Math.atan2((kx + ky) * 0.5, kx - ky);
    for (let i = 0; i < n; i++) {
      const ang = (kx || ky) ? base + (Math.random() - 0.5) * 1.6 : Math.random() * 6.28, sp = (30 + Math.random() * 50) * spread;
      const im = this.add.image(x0, y0, 'prop_spark').setTint(col).setScale(0.06 + Math.random() * 0.06).setBlendMode(Phaser.BlendModes.ADD).setDepth(a.sprite.depth + 3);
      this.tweens.add({ targets: im, x: x0 + Math.cos(ang) * sp, y: y0 + Math.sin(ang) * sp * 0.6 - 10, alpha: 0, scale: 0.02, duration: 260 + Math.random() * 160, ease: 'Quad.out', onComplete: () => im.destroy() });
    }
  }
  fx(x, y, col = 0xffffff, sc = 1) {
    const p = toScreen(x, y);
    const im = this.add.image(p.x, p.y - 18, 'prop_spark').setTint(col).setScale(0.3 * sc).setBlendMode(Phaser.BlendModes.ADD).setDepth(depthOf(x, y) + 9);
    this.tweens.add({ targets: im, scale: 0.9 * sc, alpha: 0, duration: 320, onComplete: () => im.destroy() });
  }
  shake(ms, k) { this.cameras.main.shake(ms, k); }
  dmgText(a, v, color, big) { this.floatText(a, String(v), color, big ? 22 : 16); }
  floatText(a, s, color, size = 15) {
    const t = this.add.text(a.sprite.x + (Math.random() - 0.5) * 16, a.sprite.y - a.sprite.displayHeight * 0.8, s, { fontFamily: 'sans-serif', fontStyle: 'bold', fontSize: size + 'px', color, stroke: '#1a1430', strokeThickness: 4 }).setOrigin(0.5).setDepth(95000);
    t.setScale(1.5); this.tweens.add({ targets: t, scale: 1, duration: 120, ease: 'Back.out' });
    this.tweens.add({ targets: t, y: t.y - 34, alpha: 0, delay: 120, duration: 640, ease: 'Cubic.out', onComplete: () => t.destroy() });
  }

  /* ---------- 상호작용 · 이동 ---------- */
  findNearObj() {
    const p = this.player; let best = null, bd = 1.8;
    for (const o of this.objs) { const d = Math.hypot(o.x + 0.5 - p.x, o.y + 0.5 - p.y); if (d < bd) { bd = d; best = o; } }
    for (const n of this.nodes) { if (!n.ready) continue; const d = Math.hypot(n.x + 0.5 - p.x, n.y + 0.5 - p.y); if (d < Math.min(bd, 1.3)) { bd = d; best = { type: 'node', node: n, name: '채집하기' }; } }
    return best;
  }
  interact() {
    const o = this.nearObj; if (!o) return;
    if (o.type === 'exit') {
      if (o.to === 'field') this.travel(this.floorNo, 'field', this.zone.kind === 'town' ? 'town' : 'dungeon');
      else if (o.to === 'dungeon') this.travel(this.floorNo, 'dungeon', 'field');
      else if (o.to === 'town') this.travel(this.floorNo, 'town', 'field');
      else if (o.to === 'next') this.travel(this.floorNo + 1, 'town', 'downstairs');
      else if (o.to === 'downstairs') this.travel(this.floorNo - 1, 'town', 'spawn');
    } else if (o.type === 'warp') bus.emit('openPanel', 'warp');
    else if (o.type === 'anvil') bus.emit('openPanel', 'forge');
    else if (o.type === 'npc') bus.emit('dialog', { npc: o.npc, name: o.name, floor: this.floor });
    else if (o.type === 'node') this.gather(o.node);
  }
  gather(n) {
    n.ready = false; this.player.play('attack', true);
    store.dispatch('addMat', { id: n.node, qty: 1 + (Math.random() < 0.3 ? 1 : 0) });
    this.floatText(this.player, '채집!', '#9ad66b');
    this.tweens.add({ targets: n.im, alpha: 0.25, duration: 200 });
    this.time.delayedCall(20000, () => { n.ready = true; n.im.setAlpha(1); });
  }
  drinkPotion() {
    const pot = store.state.bag.find(b => ITEMS[b.id]?.use?.heal);
    if (!pot) { bus.emit('toast', '물약이 없어요'); return; }
    store.dispatch('useItem', { uid: pot.uid }); this.fx(this.player.x, this.player.y, 0x7dffa0);
  }
  travel(floor, zone, entry) { sfx.portal();
    if (this.leaving) return; this.leaving = true;
    store.save();
    this.cameras.main.fadeOut(260, 0, 0, 0);
    this.cameras.main.once('camerafadeoutcomplete', () => this.scene.restart({ floor, zone, entry }));
  }

  /* ---------- 길안내 ---------- */
  goal() {
    const st = store.state, cleared = !!st.floor.cleared[this.floorNo], z = this.zone;
    const exitTo = to => this.objs.find(o => o.type === 'exit' && o.to === to);
    if (z.kind === 'town') {
      if (cleared && this.floorNo < MAX_FLOOR && st.floor.maxUnlocked > this.floorNo) { const w = this.objs.find(o => o.type === 'warp'); return { text: `층 이동석에서 ${this.floorNo + 1}층으로`, x: w.x + 0.5, y: w.y + 1.5, obj: w }; }
      const e = exitTo('field'); return { text: `${this.floor.field}(으)로 나가기`, x: e.x + 0.5, y: e.y + 0.5, obj: e };
    }
    if (z.kind === 'field') { const e = exitTo('dungeon'); return { text: `${this.floor.dun} 입구로`, x: e.x + 0.5, y: e.y + 0.5, obj: e }; }
    const stairs = exitTo('next');
    if (stairs) return { text: `계단을 올라 ${this.floorNo + 1}층으로`, x: stairs.x + 0.5, y: stairs.y + 0.5, obj: stairs };
    const b = this.boss && !this.boss.dead ? this.boss : null;
    return { text: b ? `보스방의 ${this.floor.boss.n} 처치` : '보스방으로', x: z.bossRoom.cx + 0.5, y: z.bossRoom.cy + 0.5 };
  }
  startGuide() {
    const g = this.goal(); if (!g) return;
    const path = findPath(this.zone.grid, this.player.x, this.player.y, g.x, g.y);
    if (!path) { bus.emit('toast', '길을 찾지 못했어요'); return; }
    this.autoPath = path.slice(1);
    this.onArrive = () => { this.nearObj = this.findNearObj(); if (g.obj && this.nearObj === g.obj) this.interact(); };
  }

  /* ---------- UI로 보내는 정보 ---------- */
  hudData() {
    const g = this.goal(), p = this.player, cam = this.cameras.main;
    let arrow = null;
    if (g) {
      const s = toScreen(g.x, g.y), pp = toScreen(p.x, p.y);
      arrow = { ang: Math.atan2(s.y - pp.y, s.x - pp.x), dist: Math.hypot(g.x - p.x, g.y - p.y), onScreen: cam.worldView.contains(s.x, s.y) };
    }
    return {
      floor: this.floorNo, zone: this.zone.kind, goal: g?.text, arrow, near: this.nearObj ? this.interactLabel(this.nearObj) : null,
      boss: this.boss && !this.boss.dead && Math.hypot(this.boss.x - p.x, this.boss.y - p.y) < 13 ? { n: this.boss.name, hp: this.boss.hp, max: this.boss.maxHp } : null,
      cd: [Math.max(0, this.skillCd[0]) / 4, Math.max(0, this.skillCd[1]) / 6], auto: !!this.autoPath
    };
  }
  interactLabel(o) {
    if (o.type === 'exit') return o.to === 'next' ? `${this.floorNo + 1}층 올라가기` : o.to === 'downstairs' ? `${this.floorNo - 1}층 내려가기` : o.to === 'dungeon' ? '던전 들어가기' : o.to === 'town' ? '마을로' : '들판으로';
    if (o.type === 'warp') return '층 이동';
    if (o.type === 'anvil') return '공방';
    if (o.type === 'npc') return '대화';
    if (o.type === 'node') return '채집';
    return '확인';
  }
  emitZone() {
    bus.emit('zone', { floor: this.floorNo, kind: this.zone.kind, grid: this.zone.grid, explored: this.explored, scene: this });
  }
}

function norm(x, y) { const l = Math.hypot(x, y) || 1; return { x: x / l, y: y / l }; }
