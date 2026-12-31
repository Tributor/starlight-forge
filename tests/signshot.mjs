import http from 'node:http';import fs from 'node:fs';import path from 'node:path';
const root=path.resolve(process.env.DIST||'dist');
const server=http.createServer((req,res)=>{let f=path.join(root,decodeURIComponent(req.url.split('?')[0]));if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,b)=>{if(e){res.writeHead(404);res.end();return}res.writeHead(200,{'content-type':{'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json'}[path.extname(f)]||'application/octet-stream'});res.end(b)})}).listen(0);
const {chromium}=await import('playwright-core');const sc=(await import('@sparticuz/chromium')).default;
const browser=await chromium.launch({executablePath:await sc.executablePath(),args:[...sc.args,'--use-gl=angle','--use-angle=swiftshader'],headless:true});
const page=await browser.newPage({viewport:{width:390,height:600},deviceScaleFactor:1.5,hasTouch:true,isMobile:true});
page.on('pageerror',e=>console.log('E',e.message));
await page.goto(`http://localhost:${server.address().port}/index.html`,{timeout:90000,waitUntil:'domcontentloaded'});
await page.waitForFunction(()=>window.PHW&&PHW.ready,null,{timeout:90000});
await page.click('#iGo');await page.waitForTimeout(2500);
const hide="for(const e of document.querySelectorAll('div')){if(/눌러서 닫기/.test(e.textContent)&&e.children.length<30&&e.offsetHeight>100)e.style.display='none'}for(const e of document.querySelectorAll('body *')){const p=getComputedStyle(e).position;if((p==='fixed'||p==='absolute')&&e.tagName!=='CANVAS'&&!e.querySelector('canvas'))e.style.visibility='hidden'}";
for(const f of (process.env.FL||'1,11').split(',').map(Number)){
 const r=await page.evaluate((f)=>{const F=LG.get('FLOORS').find(x=>x.f===f);LG.get('enterZone')(F.field);return F.town},f);
 await page.waitForTimeout(1500);
 const o=await page.evaluate(()=>{const T=LG.get('TOWN');const W=LG.get('WS');let s=null;for(const d of LG.get('VD')||[])if(d.t==='tsign')s=d;return s?{x:s.x,y:s.y,txt:s.txt,wall:T.th.wall,ttx:!!window.__ttxSign}:null});
 // find the sign in the full decor list
 const o2=await page.evaluate(()=>{const P=LG.get('P');const all=LG.get('allDecor')();const s=all.find(d=>d.t==='tsign');if(!s)return null;P.x=s.x+110;P.y=s.y+110;for(const m of LG.get('mobs'))m.dead=true;return {txt:s.txt,wall:LG.get('TOWN').th.wall}});
 await page.waitForTimeout(2500);
 await page.evaluate(new Function(hide));
 await page.screenshot({path:`/tmp/sign_${process.env.TAG||'new'}_${f}.png`});console.log(f,r,JSON.stringify(o2));
}
await browser.close();server.close();
