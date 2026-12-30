// 실제 브라우저(헤드리스 크롬)로 새 엔진판을 켜서 화면 비율별 스크린샷과 오류를 확인한다.
// 사용: npm run build && node tests/smoke.mjs [dist 경로]   (VIEWS=phone-portrait 로 일부만)
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(process.argv[2] || 'dist');
const outDir = path.resolve('tests/out'); fs.mkdirSync(outDir, { recursive: true });
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.webp': 'image/webp', '.json': 'application/json', '.mp3': 'audio/mpeg' };
const server = http.createServer((req, res) => {
  let f = path.join(root, decodeURIComponent(req.url.split('?')[0])); if (f.endsWith('/')) f += 'index.html';
  fs.readFile(f, (e, b) => { if (e) { res.writeHead(404); res.end(); return; } res.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' }); res.end(b); });
}).listen(0);
const port = server.address().port;
const { chromium } = await import(process.env.PW || 'playwright-core');
let exe = process.env.CHROME, args = [];
if (!exe) { const sc = (await import(process.env.SPARTICUZ || '@sparticuz/chromium')).default; exe = await sc.executablePath(); args = sc.args; }
const browser = await chromium.launch({ executablePath: exe, args: [...args, '--use-gl=angle', '--use-angle=swiftshader', '--autoplay-policy=no-user-gesture-required'], headless: true });

const VIEWS = [['phone-portrait', 390, 844], ['phone-landscape', 844, 390], ['fold-closed', 360, 820], ['fold-open', 760, 820], ['tablet', 1180, 820]];
const errors = [];
const only = process.env.VIEWS ? process.env.VIEWS.split(',') : null;
const shots = process.env.SHOTS ? process.env.SHOTS.split(',') : ['town', 'field', 'dungeon'];
for (const [name, w, h] of VIEWS) {
  if (only && !only.includes(name)) continue;
  const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 2, hasTouch: true, isMobile: w < 900 });
  page.on('pageerror', e => errors.push(`${name}: ${e.message}`));
  page.on('console', m => { if (m.type() === 'error' && !/Failed to load resource|fonts/.test(m.text())) errors.push(`${name}: ${m.text()}`); });
  await page.goto(`http://localhost:${port}/index.html`);
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await page.waitForFunction(() => window.PHW && window.PHW.ready, null, { timeout: 30000 });
  await page.screenshot({ path: `${outDir}/${name}-intro.png` });
  await page.fill('#nmIn', '시험');
  await page.click('#iGo');
  await page.waitForTimeout(1200);
  await page.evaluate(() => { const d = document.getElementById('story'); if (d) d.click(); });
  await page.waitForTimeout(1500);
  if (shots.includes('town')) await page.screenshot({ path: `${outDir}/${name}-town.png` });
  if (name === 'phone-portrait' || process.env.FULL) {
    // 마을 밖으로: 들판 가장자리 쪽으로 순간 이동
    await page.evaluate(() => { const P = LG.get('P'), CX = LG.get('CX'); P.x = CX + 900; P.y = LG.get('CY') + 300; });
    await page.waitForTimeout(2500);
    if (shots.includes('field')) await page.screenshot({ path: `${outDir}/${name}-field.png` });
    // 가방·제작 창
    await page.evaluate(() => document.querySelector('[data-m="bag"]').dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })));
    await page.evaluate(() => document.querySelector('[data-m="bag"]').click());
    await page.waitForTimeout(600);
    await page.screenshot({ path: `${outDir}/${name}-bag.png` });
    await page.evaluate(() => document.getElementById('pX').click());
    // 던전
    await page.evaluate(() => { const Z = LG.get('ZONES'); const i = Z.findIndex(z => z.dun); LG.get('enterZone')(i); });
    await page.waitForTimeout(2500);
    await page.evaluate(() => { const d = document.getElementById('story'); if (d) d.click(); });
    await page.waitForTimeout(2500);
    if (shots.includes('dungeon')) await page.screenshot({ path: `${outDir}/${name}-dungeon.png` });
    const st = await page.evaluate(() => ({ mobs: LG.get('mobs').length, zone: LG.get('S').zone, tex: Object.keys(__game.textures.list).length }));
    console.log(name, JSON.stringify(st));
  }
  await page.close();
}
await browser.close(); server.close();
console.log(errors.length ? 'ERRORS:\n' + errors.join('\n') : 'no errors');
process.exit(errors.length ? 1 : 0);
