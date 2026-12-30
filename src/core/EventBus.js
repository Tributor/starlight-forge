// 씬과 DOM UI 사이를 잇는 가벼운 이벤트 버스.
export class EventBus {
  constructor() { this.map = new Map(); }
  on(type, fn) {
    if (!this.map.has(type)) this.map.set(type, new Set());
    this.map.get(type).add(fn);
    return () => this.off(type, fn);
  }
  off(type, fn) { this.map.get(type)?.delete(fn); }
  emit(type, payload) {
    this.map.get(type)?.forEach(fn => { try { fn(payload); } catch (e) { console.error(e); } });
    this.map.get('*')?.forEach(fn => fn(type, payload));
  }
}
export const bus = new EventBus();
