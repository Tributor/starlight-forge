import { defineConfig } from 'vite';
import fs from 'node:fs';
import path from 'node:path';

// base './' 로 두어 어느 경로(아티팩트, GitHub Pages, 자체 서버)에 올려도 동작하게 한다.
// 12/31: 기존판 코드·스타일 주소에 만든 시각을 붙여, 휴대폰이 예전 판 파일을 그대로 쓰지 않게 한다
const BUILD = new Date(Date.now() + 9 * 3600e3).toISOString().slice(5, 16).replace('T', ' ');
const bust = { name: 'legacy-bust', transformIndexHtml(h) { const v = Date.now().toString(36); return h.replace('./legacy/game.js', './legacy/game.js?v=' + v).replace('./legacy/legacy.css', './legacy/legacy.css?v=' + v).replace('./legacy/online.js', './legacy/online.js?v=' + v).replace('./legacy/online.css', './legacy/online.css?v=' + v).replace('</head>', `<script>window.SF_BUILD=${JSON.stringify(BUILD)}</script></head>`); } };

// 12/31 요청 103번: 오프라인용 파일 목록(sw-list.json)과 서비스 워커 판 번호를 만든다. 몬스터 그림·음악은 쓸 때 담는다
const swList = { name: 'sw-list', closeBundle() { const d = path.resolve('dist'); const out = []; const walk = p => { for (const f of fs.readdirSync(p)) { const q = path.join(p, f); if (fs.statSync(q).isDirectory()) walk(q); else { const r = path.relative(d, q).split(path.sep).join('/'); if (/^assets\/music\//.test(r) || /^assets\/sprites\/(mob_|hero_)/.test(r) || r === 'sw.js' || r === 'sw-list.json') continue; out.push(r); } } }; walk(d); fs.writeFileSync(path.join(d, 'sw-list.json'), JSON.stringify(out)); const sw = path.join(d, 'sw.js'); if (fs.existsSync(sw)) fs.writeFileSync(sw, fs.readFileSync(sw, 'utf8').replace('__SF_VER__', Date.now().toString(36))); } };

// 1/2: 머리 위치 파일(anchors_*.json)은 코드에 이미 묶여 들어가므로 dist 에서 뺀다 (아티팩트 파일 수 한도 512개)
const dropAnchors = { name: 'drop-anchors', closeBundle() { const d = path.resolve('dist/assets'); for (const f of fs.readdirSync(d)) if (/^anchors_.*\.json$/.test(f)) fs.unlinkSync(path.join(d, f)); } };

export default defineConfig({
  base: './',
  plugins: [bust, dropAnchors, swList],
  build: {
    target: 'es2020',
    assetsInlineLimit: 0,
    chunkSizeWarningLimit: 2000
  },
  server: { host: true }
});
