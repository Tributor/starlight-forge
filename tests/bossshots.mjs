import http from 'node:http';import fs from 'node:fs';import path from 'node:path';
const root=path.resolve('dist');
const server=http.createServer((req,res)=>{let f=path.join(root,decodeURIComponent(req.url.split('?')[0]));if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,b)=>{if(e){res.writeHead(404);res.end();return}res.writeHead(200,{'content-type':{'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json'}[path.extname(f)]||'application/octet-stream'});res.end(b)})}).listen(0);
const {chromium}=await import('playwright-core');const sc=(await import('@sparticuz/chromium')).default;
const browser=await chromium.launch({executablePath:await sc.executablePath(),args:[...sc.args,'--use-gl=angle','--use-angle=swiftshader'],headless:true});
const page=await browser.newPage({viewport:{width:390,height:600},deviceScaleFactor:1.5,hasTouch:true,isMobile:true});
page.on('pageerror',e=>console.log('E',e.message));
await page.goto(`http://localhost:${server.address().port}/index.html`,{timeout:90000,waitUntil:'domcontentloaded'});
await page.waitForFunction(()=>window.PHW&&PHW.ready,null,{timeout:90000});
await page.click('#iGo');await page.waitForTimeout(2500);
const list=(process.env.FL||'1,3,11,21,31,61,71,81').split(',').map(Number);const kind=process.env.K||'dun';
for(const f of list){
  const r=await page.evaluate((f)=>{const F=LG.get('FLOORS').find(x=>x.f===f);LG.get('enterZone')(F.dun);const z=LG.get('ZONES')[F.dun];const W=LG.get('WMAP');const R=W.rooms.find(q=>q.k==='boss');const P=LG.get('P');P.x=R.cx;P.y=R.cy-90;P.x=R.cx+60;return z.n+' th='+z.th},f);
  await page.waitForTimeout(2500);
  await page.evaluate(()=>{for(const m of LG.get('mobs'))m.dead=true;document.querySelectorAll('#hud,#panel,.toast,#story,.card,#bar,#skills,#joy').forEach(e=>e.style.visibility='hidden')});
  await page.waitForTimeout(800);
  await page.screenshot({path:`/tmp/bp_room_${f}.png`});
  await page.evaluate(()=>{const P=LG.get('P');LG.get('bossIntro')({name:'시험 보스',x:P.x,y:P.y-200},'층 보스')});
  await page.waitForTimeout(900);
  await page.screenshot({path:`/tmp/bp_intro_${f}.png`});console.log(f,r);
  await page.waitForTimeout(2200);
}
await browser.close();server.close();
