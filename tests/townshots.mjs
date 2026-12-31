import http from 'node:http';import fs from 'node:fs';import path from 'node:path';
const root=path.resolve(process.env.DIST||'dist');const tag=process.env.TAG||'new';
const server=http.createServer((req,res)=>{let f=path.join(root,decodeURIComponent(req.url.split('?')[0]));if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,b)=>{if(e){res.writeHead(404);res.end();return}res.writeHead(200,{'content-type':{'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json'}[path.extname(f)]||'application/octet-stream'});res.end(b)})}).listen(0);
const {chromium}=await import('playwright-core');const sc=(await import('@sparticuz/chromium')).default;
const browser=await chromium.launch({executablePath:await sc.executablePath(),args:[...sc.args,'--use-gl=angle','--use-angle=swiftshader'],headless:true});
const page=await browser.newPage({viewport:{width:900,height:700},deviceScaleFactor:1});
page.on('pageerror',e=>console.log('E',e.message));
await page.goto(`http://localhost:${server.address().port}/index.html`,{timeout:90000,waitUntil:'domcontentloaded'});
await page.waitForFunction(()=>window.PHW&&PHW.ready,null,{timeout:90000});
await page.click('#iGo');await page.waitForTimeout(2500);
const hide=()=>{for(const e of document.querySelectorAll('body *')){const p=getComputedStyle(e).position;if((p==='fixed'||p==='absolute')&&e.tagName!=='CANVAS'&&!e.querySelector('canvas'))e.style.visibility='hidden'}};
for(const f of (process.env.FL||'1,11').split(',').map(Number)){
 await page.evaluate((f)=>{const F=LG.get('FLOORS').find(x=>x.f===f);LG.get('enterZone')(F.field);LG.get('S').zoom=0.75},f);
 await page.waitForTimeout(1500);
 const spots=await page.evaluate(()=>{const T=LG.get('TOWN'),CX=LG.get('CX'),CY=LG.get('CY');return [[CX,CY+80],[CX+T.R*.55,CY],[CX,CY+T.R*.6],[CX-T.R*.6,CY-T.R*.2]]});
 for(let i=0;i<spots.length;i++){await page.evaluate(([x,y])=>{const P=LG.get('P');P.x=x;P.y=y;for(const m of LG.get('mobs'))m.dead=true},spots[i]);await page.waitForTimeout(1800);await page.evaluate(hide);await page.screenshot({path:`/tmp/town_${tag}_${f}_${i}.png`})}
 console.log(f,'ok');
}
await browser.close();server.close();
