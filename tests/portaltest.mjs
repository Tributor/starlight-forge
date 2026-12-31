import http from 'node:http';import fs from 'node:fs';import path from 'node:path';
const root=path.resolve(process.env.DIST||'dist');
const server=http.createServer((req,res)=>{let f=path.join(root,decodeURIComponent(req.url.split('?')[0]));if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,b)=>{if(e){res.writeHead(404);res.end();return}res.writeHead(200,{'content-type':{'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json'}[path.extname(f)]||'application/octet-stream'});res.end(b)})}).listen(0);
const {chromium}=await import('playwright-core');const sc=(await import('@sparticuz/chromium')).default;
const browser=await chromium.launch({executablePath:await sc.executablePath(),args:[...sc.args,'--use-gl=angle','--use-angle=swiftshader'],headless:true});
const page=await browser.newPage({viewport:{width:390,height:600},deviceScaleFactor:1.5,hasTouch:true,isMobile:true});
page.on('pageerror',e=>console.log('E',e.message));page.on('console',m=>{if(m.type()==='error')console.log('C',m.text())});
await page.goto(`http://localhost:${server.address().port}/index.html`,{timeout:90000,waitUntil:'domcontentloaded'});
await page.waitForFunction(()=>window.PHW&&PHW.ready,null,{timeout:90000});
await page.click('#iGo');await page.waitForTimeout(2500);
for(const f of (process.env.FL||'1,11').split(',').map(Number)){
 const r=await page.evaluate((f)=>{const F=LG.get('FLOORS').find(x=>x.f===f);LG.get('enterZone')(F.dun);const P=LG.get('P');return {zone:LG.get('S').zone,px:P.x,py:P.y}},f);
 await page.waitForTimeout(2000);

 const info=await page.evaluate(()=>{const P=LG.get('P');const S=LG.get('S');const port=(LG.get('WPORTS')||[]);return {pz:S.zone,P:[P.x|0,P.y|0],ports:port.map(p=>[p.k,p.x|0,p.y|0,p.n])}});
 console.log('in dungeon',f,JSON.stringify(r),JSON.stringify(info));
 await page.evaluate(()=>{const P=LG.get("P");const t=LG.get("WPORTS").find(p=>p.k==="town");P.x=t.x+110;P.y=t.y+110;P.portCD=9;for(const m of LG.get("mobs"))m.dead=true});await page.waitForTimeout(1500);await page.evaluate(()=>{for(const e of document.querySelectorAll('div')){if(/눌러서 닫기/.test(e.textContent)&&e.children.length<30&&e.offsetHeight>100)e.style.display='none'}for(const e of document.querySelectorAll('body *')){if(e.tagName!=='CANVAS'&&!e.querySelector('canvas')&&getComputedStyle(e).position==='fixed'||getComputedStyle(e).position==='absolute'&&e.tagName!=='CANVAS'&&!e.querySelector('canvas'))e.style.visibility='hidden'}});await page.screenshot({path:`/tmp/port_dun_${process.env.TAG}_${f}.png`});
 // walk onto the town portal
 await page.evaluate(()=>{const P=LG.get('P');const t=LG.get('WPORTS').find(p=>p.k==='town');P.x=t.x;P.y=t.y+10;P.portCD=0});
 await page.waitForTimeout(1500);
 const o=await page.evaluate(()=>{const P=LG.get('P'),S=LG.get('S'),Z=LG.get('ZONES');const g=LG.get('WPORTS').find(p=>p.k==='dun');const T=LG.get('TOWN');return {zone:S.zone,n:Z[S.zone].n,dun:Z[S.zone].dun,P:[P.x|0,P.y|0],gate:g&&[g.x|0,g.y|0],dist:g?Math.hypot(P.x-g.x,P.y-g.y)|0:-1,can:LG.get('canAtF')(P.x,P.y),town:T&&{CX:LG.get('CX'),R:T.R}}});
 console.log('after portal',JSON.stringify(o));
 await page.waitForTimeout(1500);
 await page.evaluate(()=>{const P=LG.get('P');const g=LG.get('WPORTS').find(p=>p.k==='dun');P.x=g.x+110;P.y=g.y+110;P.portCD=9});await page.waitForTimeout(1500);await page.evaluate(()=>{for(const e of document.querySelectorAll('div')){if(/눌러서 닫기/.test(e.textContent)&&e.children.length<30&&e.offsetHeight>100)e.style.display='none'}for(const e of document.querySelectorAll('body *')){if(e.tagName!=='CANVAS'&&!e.querySelector('canvas')&&getComputedStyle(e).position==='fixed'||getComputedStyle(e).position==='absolute'&&e.tagName!=='CANVAS'&&!e.querySelector('canvas'))e.style.visibility='hidden'}});await page.screenshot({path:`/tmp/port_town_${process.env.TAG}_${f}.png`});
}
await browser.close();server.close();
