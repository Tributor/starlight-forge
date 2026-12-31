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
  const r=await page.evaluate(([f,kind])=>{const F=LG.get('FLOORS').find(x=>x.f===f);const zi=F[kind];LG.get('enterZone')(zi);const z=LG.get('ZONES')[zi];return z.n+' th='+z.th+' scene='+PHW.scene.theme},[f,kind]);
  await page.waitForTimeout(3500);
  await page.evaluate(()=>{document.querySelectorAll('#hud,#panel,.toast,#story,.card,#bar,#skills,#joy').forEach(e=>e.style.visibility='hidden');for(const e of document.querySelectorAll('div')){if(/눌러서 닫기/.test(e.textContent)&&e.children.length<30&&e.offsetHeight>100)e.style.display='none'}});
  await page.waitForTimeout(500);
  await page.screenshot({path:`/tmp/th_${kind}_${f}.png`});console.log(f,r);
}
await browser.close();server.close();
