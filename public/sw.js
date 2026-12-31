/* 12/31 요청 103번: 인터넷 없이도 게임이 켜지게. 게임 파일을 이 기기에 담아 두고,
   인터넷이 되면 새 판 코드를 먼저 받아 온다(업데이트는 인터넷 될 때). 계정 저장·로그인(/api)은 건드리지 않는다. */
const VER = '__SF_VER__';
const CORE = 'sf-core-' + VER, RUN = 'sf-run';
const CODE = /(index\.html|\/$|legacy\/game\.js|legacy\/legacy\.css|assets\/index-[^/]+\.js|sw-list\.json)$/;
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil((async () => {
    try {
      const list = await (await fetch('sw-list.json', { cache: 'no-store' })).json();
      const c = await caches.open(CORE);
      for (let i = 0; i < list.length; i += 12) await Promise.all(list.slice(i, i + 12).map(u => c.add(new Request(u, { cache: 'reload' })).catch(() => {})));
    } catch (err) {}
  })());
});
self.addEventListener('activate', e => {
  e.waitUntil((async () => { for (const k of await caches.keys()) if (k.startsWith('sf-core-') && k !== CORE) await caches.delete(k); await self.clients.claim(); })());
});
/* 처음 켰을 때(아직 이 일꾼이 맡기 전) 이미 받아 둔 그림·소리도 담아 둔다 */
self.addEventListener('message', e => {
  const d = e.data; if (!d || d.t !== 'cache' || !Array.isArray(d.urls)) return;
  e.waitUntil((async () => { const c = await caches.open(RUN); for (const u of d.urls.slice(0, 600)) { try { const url = new URL(u); if (url.origin !== location.origin || url.pathname.includes('/api/')) continue; if (await caches.match(u, { ignoreSearch: true })) continue; const r = await fetch(u); if (r.ok) await c.put(u, r); } catch (err) {} } })());
});
async function fromCache(req) { return (await caches.match(req, { ignoreSearch: true })) || null; }
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return;
  const url = new URL(req.url); if (url.origin !== location.origin || url.pathname.includes('/api/')) return;
  if (req.mode === 'navigate' || CODE.test(url.pathname)) {
    e.respondWith((async () => {
      try {
        const ctl = new AbortController(); const tm = setTimeout(() => ctl.abort(), 5000);
        const r = await fetch(req, { signal: ctl.signal }); clearTimeout(tm);
        if (r.ok) { const c = await caches.open(RUN); c.put(req, r.clone()).catch(() => {}); }
        return r;
      } catch (err) { return (await fromCache(req)) || (req.mode === 'navigate' ? (await fromCache(new Request('index.html'))) : null) || Response.error(); }
    })());
    return;
  }
  e.respondWith((async () => {
    const hit = await fromCache(req); if (hit) return hit;
    try { const r = await fetch(req); if (r.ok) { const c = await caches.open(RUN); c.put(req, r.clone()).catch(() => {}); } return r; }
    catch (err) { return Response.error(); }
  })());
});
