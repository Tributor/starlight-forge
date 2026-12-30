// 효과음: 파일 없이 Web Audio 로 바로 만든다 (가볍고 폰에서도 빠름).
// 브라우저는 사용자가 한 번 누른 뒤에만 소리를 낼 수 있어서, 첫 터치 때 켠다.
import { store } from '../core/store.js';

let ctx = null, master = null, noiseBuf = null;
const last = {};

export function unlockAudio() {
  if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return ctx; }
  const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null;
  ctx = new AC();
  master = ctx.createGain(); master.gain.value = 0.55;
  const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 4;
  master.connect(comp).connect(ctx.destination);
  noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 0.6, ctx.sampleRate);
  const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  return ctx;
}
export function audioCtx() { return ctx; }
export function masterOut() { return master; }
const on = () => ctx && store.state.settings.sound !== false;

function env(g, t, a, peak, dec) { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + dec); }
function tone(type, f0, f1, dur, vol, t = ctx.currentTime, dest = master) {
  const o = ctx.createOscillator(), g = ctx.createGain(); o.type = type;
  o.frequency.setValueAtTime(f0, t); if (f1) o.frequency.exponentialRampToValueAtTime(f1, t + dur);
  env(g, t, 0.005, vol, dur); o.connect(g).connect(dest); o.start(t); o.stop(t + dur + 0.05);
}
function noise(dur, vol, fType, f0, f1, q = 1, t = ctx.currentTime) {
  const s = ctx.createBufferSource(); s.buffer = noiseBuf;
  const f = ctx.createBiquadFilter(); f.type = fType; f.Q.value = q; f.frequency.setValueAtTime(f0, t); if (f1) f.frequency.exponentialRampToValueAtTime(f1, t + dur);
  const g = ctx.createGain(); env(g, t, 0.004, vol, dur);
  s.connect(f).connect(g).connect(master); s.start(t, Math.random() * 0.2); s.stop(t + dur + 0.05);
}
// 같은 소리가 한 프레임에 여러 번 겹치지 않게
function gate(name, ms) { const n = performance.now(); if (last[name] && n - last[name] < ms) return false; last[name] = n; return true; }

export const sfx = {
  swing(kind = 'sword') {
    if (!on() || !gate('swing', 60)) return;
    if (kind === 'bow') { noise(0.12, 0.25, 'bandpass', 2400, 900, 3); tone('triangle', 520, 180, 0.09, 0.12); return; }
    if (kind === 'staff') { tone('sine', 300, 900, 0.22, 0.12); noise(0.2, 0.12, 'bandpass', 1800, 3200, 4); return; }
    noise(0.16, 0.35, 'bandpass', 900, 3200, 1.4);
  },
  hit(crit) {
    if (!on() || !gate('hit', 35)) return;
    tone('square', crit ? 220 : 170, 55, 0.09, crit ? 0.32 : 0.24);
    noise(0.07, crit ? 0.5 : 0.35, 'lowpass', 2600, 500, 0.8);
    if (crit) tone('triangle', 1200, 700, 0.12, 0.12);
  },
  hurt() { if (!on() || !gate('hurt', 90)) return; tone('sawtooth', 200, 90, 0.16, 0.18); noise(0.1, 0.25, 'lowpass', 1200, 300); },
  mobDie() { if (!on() || !gate('die', 50)) return; tone('triangle', 420, 90, 0.22, 0.2); noise(0.18, 0.2, 'bandpass', 800, 200, 2); },
  coin() { if (!on() || !gate('coin', 45)) return; const t = ctx.currentTime; tone('square', 988, 0, 0.06, 0.07, t); tone('square', 1319, 0, 0.12, 0.07, t + 0.06); },
  pickup(grade = 0) {
    if (!on()) return; const t = ctx.currentTime, base = [523, 587, 659, 784, 880, 1047][grade] || 523;
    [1, 1.25, 1.5].forEach((m, i) => tone('triangle', base * m, 0, 0.14, 0.12, t + i * 0.06));
  },
  levelUp() { if (!on()) return; const t = ctx.currentTime; [523, 659, 784, 1047, 1319].forEach((f, i) => tone('triangle', f, 0, 0.22, 0.14, t + i * 0.08)); },
  skill(i) {
    if (!on()) return;
    if (i === 0) { noise(0.42, 0.4, 'bandpass', 500, 2600, 1.2); tone('sine', 180, 520, 0.4, 0.12); }
    else { noise(0.22, 0.45, 'highpass', 900, 4000, 0.7); tone('sawtooth', 140, 600, 0.18, 0.1); }
  },
  bossDown() { if (!on()) return; const t = ctx.currentTime; tone('sawtooth', 110, 40, 0.8, 0.3, t); [392, 494, 587, 784].forEach((f, i) => tone('triangle', f, 0, 0.5, 0.13, t + 0.25 + i * 0.12)); },
  ui() { if (!on() || !gate('ui', 40)) return; tone('sine', 880, 660, 0.05, 0.06); },
  portal() { if (!on()) return; tone('sine', 300, 1200, 0.5, 0.12); noise(0.5, 0.15, 'bandpass', 1500, 4000, 3); },
  step() { if (!on() || !gate('step', 230)) return; noise(0.05, 0.05, 'lowpass', 500, 200, 0.7); }
};
