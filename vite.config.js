import { defineConfig } from 'vite';

// base './' 로 두어 어느 경로(아티팩트, GitHub Pages, 자체 서버)에 올려도 동작하게 한다.
export default defineConfig({
  base: './',
  build: {
    target: 'es2020',
    assetsInlineLimit: 0,
    chunkSizeWarningLimit: 2000
  },
  server: { host: true }
});
