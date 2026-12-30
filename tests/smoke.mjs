// 실제 브라우저(헤드리스 크롬)로 게임을 켜서 화면 비율별 스크린샷과 오류를 확인한다.
// 사용: npm run build && node tests/smoke.mjs [dist 경로]
// 크롬 경로는 CHROME 환경변수 또는 @sparticuz/chromium 으로 찾는다.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(process.argv[2] || 'dist');
const outDir = path.resolve('tests/out'); fs.mkdirSync(outDir, { recursive: true });
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.webp': 'image/webp', '.json': 'application/json' };
const server = http.createServer((req, res) => {
  let f = path.join(root, decodeURIComponent(req.url.split('?')[0])); if (f.endsWith('/')) f += 'index.html';
  fs.readFile(f, (e, b) => { if (e) { res.writeHead(404); res.end(); return; } res.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' }); res.end(b); });
}).listen(0);
const port = server.address().port;

const { chromium } = await import(process.env.PW || 'playwright-core');
let exe = process.env.CHROME, args = [];
if (!exe) { const sc = (await import(process.env.SPARTICUZ || '@sparticuz/chromium')).default; exe = await sc.executablePath(); args = sc.args; }
const browser = await chromium.launch({ executablePath: exe, args: [...args, '--use-gl=angle', '--use-angle=swiftshader'], headless: true });

const VIEWS = [['phone-portrait', 390, 844], ['phone-landscape', 844, 390], ['fold-closed', 360, 820], ['fold-open', 760, 820], ['tablet', 1180, 820]];
const errors = [];
const only = process.env.VIEWS ? process.env.VIEWS.split(',') : null;
for (const [name, w, h] of VIEWS) {
  if (only && !only.includes(name)) continue;
  const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: true, isMobile: w < 900 });
  page.on('pageerror', e => errors.push(`${name}: ${e.message}`));
  page.on('console', m => { if (m.type() === 'error') errors.push(`${name}: ${m.text()}`); });
  await page.goto(`http://localhost:${port}/index.html`);
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await page.waitForSelector('#title button', { timeout: 20000 });
  await page.click('#title button[data-k="new"]');
  await page.waitForTimeout(1500);
  await page.screenshot({ path: `${outDir}/${name}-town.png` });
  if (name === 'phone-portrait' || process.env.FULL) {
    // 길찾기로 들판까지 → 던전까지 이동해 본다
    await page.evaluate(() => window.__bus?.emit?.('input:guide'));
    await page.click('#h-guide');
    await page.waitForTimeout(9000);
    await page.screenshot({ path: `${outDir}/${name}-guide.png` });
    const st = await page.evaluate(() => ({ zone: __store.state.floor.zone, lv: __store.state.player.lv }));
    console.log(name, 'after guide', JSON.stringify(st));
    await page.evaluate(() => __game.scene.getScene('World').travel(1, 'dungeon', 'field'));
    await page.waitForTimeout(2500);
    await page.screenshot({ path: `${outDir}/${name}-dungeon.png` });
    // 전투 손맛: 일반 공격 → 회오리 → 돌진 (오류 없이 도는지)
    await page.evaluate(() => { const w = __game.scene.getScene('World'); const m = w.mobs.find(m => !m.dead && !m.boss); if (m) { w.player.x = m.x - 1; w.player.y = m.y; } __store.state.player.mp = 999; w.playerAttack(true); });
    await page.waitForTimeout(450);
    await page.evaluate(() => __game.scene.getScene('World').useSkill(0));
    await page.waitForTimeout(200);
    await page.screenshot({ path: `${outDir}/${name}-whirl.png` });
    await page.waitForTimeout(400);
    await page.evaluate(() => __game.scene.getScene('World').useSkill(1));
    await page.waitForTimeout(90);
    await page.screenshot({ path: `${outDir}/${name}-dash.png` });
    await page.waitForTimeout(800);
    await page.evaluate(() => { const w = __game.scene.getScene('World'); const b = w.boss; w.player.x = b.x - 2; w.player.y = b.y; });
    await page.waitForTimeout(2500);
    await page.screenshot({ path: `${outDir}/${name}-boss.png` });
    await page.evaluate(() => { const w = __game.scene.getScene('World'); w.boss.hp = 1; w.hitMob(w.boss, 99999, 0, 0); });
    await page.waitForTimeout(2500);
    await page.screenshot({ path: `${outDir}/${name}-stairs.png` });
    const st2 = await page.evaluate(() => ({ max: __store.state.floor.maxUnlocked, goal: document.querySelector('#h-goal').textContent }));
    console.log(name, 'after boss', JSON.stringify(st2));
    await page.click('#h-guide'); await page.waitForTimeout(5000);
    const st3 = await page.evaluate(() => ({ floor: __store.state.floor.cur, zone: __store.state.floor.zone }));
    console.log(name, 'after stairs', JSON.stringify(st3));
    await page.screenshot({ path: `${outDir}/${name}-floor2.png` });
  }
  await page.close();
}
await browser.close(); server.close();
if (errors.length) { console.log('ERRORS\n' + [...new Set(errors)].join('\n')); process.exitCode = 1; } else console.log('no errors');
