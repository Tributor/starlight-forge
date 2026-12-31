import { defineConfig } from 'vite';

// base './' 로 두어 어느 경로(아티팩트, GitHub Pages, 자체 서버)에 올려도 동작하게 한다.
// 12/31: 기존판 코드·스타일 주소에 만든 시각을 붙여, 휴대폰이 예전 판 파일을 그대로 쓰지 않게 한다
const BUILD = new Date(Date.now() + 9 * 3600e3).toISOString().slice(5, 16).replace('T', ' ');
const bust = { name: 'legacy-bust', transformIndexHtml(h) { const v = Date.now().toString(36); return h.replace('./legacy/game.js', './legacy/game.js?v=' + v).replace('./legacy/legacy.css', './legacy/legacy.css?v=' + v).replace('</head>', `<script>window.SF_BUILD=${JSON.stringify(BUILD)}</script></head>`); } };

export default defineConfig({
  base: './',
  plugins: [bust],
  build: {
    target: 'es2020',
    assetsInlineLimit: 0,
    chunkSizeWarningLimit: 2000
  },
  server: { host: true }
});
