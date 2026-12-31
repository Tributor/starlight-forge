import http from 'node:http';import fs from 'node:fs';import path from 'node:path';
const root=path.resolve(process.env.DIST||'dist');const tag=process.env.TAG||'new';
const server=http.createServer((req,res)=>{let f=path.join(root,decodeURIComponent(req.url.split('?')[0]));if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,b)=>{if(e){res.writeHead(404);res.end();return}res.writeHead(200,{'content-type':{'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json'}[path.extname(f)]||'application/octet-stream'});res.end(b)})}).listen(0);
const {chromium}=await import('playwright-core');const sc=(await import('@sparticuz/chromium')).default;
const browser=await chromium.launch({executablePath:await sc.executablePath(),args:[...sc.args,'--use-gl=angle','--use-angle=swiftshader'],headless:true});
const page=await browser.newPage({viewport:{width:390,height:600},deviceScaleFactor:3,hasTouch:true,isMobile:true});
page.on('pageerror',e=>console.log('E',e.message));
await page.goto(`http://localhost:${server.address().port}/index.html`,{timeout:90000,waitUntil:'domcontentloaded'});
await page.waitForFunction(()=>window.PHW&&PHW.ready,null,{timeout:90000});
await page.click('#iGo');await page.waitForTimeout(2500);
await page.evaluate(()=>{const S=LG.get('S');S.zoom=1.5;for(const m of LG.get('mobs'))m.dead=true;for(const e of document.querySelectorAll('body *')){const p=getComputedStyle(e).position;if((p==='fixed'||p==='absolute')&&e.tagName!=='CANVAS'&&!e.querySelector('canvas'))e.style.visibility='hidden'}});
const look=process.env.LOOK||'';
for(const k of (process.env.SW||'sw1,sw2,sw3,sw4,sw5').split(',')){
 await page.evaluate(([k,look])=>{const S=LG.get('S');S.eq.weapon=LG.get('mkItem')(k,2);if(look){const B=LG.get('B');const a=Object.keys(B).find(x=>B[x].s==='body'&&B[x].look===look);if(a)S.eq.body=LG.get('mkItem')(a,2)}LG.get('recompute')()},[k,look]);
 await page.waitForTimeout(5000);
 for(const [mode,face] of [['idle',0.4],['walk',2.5],['atk',0.4],['atk',-1.2]]){
  await page.evaluate(([mode,face])=>{const P=LG.get('P');P.face=face;P.moving=mode==='walk';P.swing=mode==='atk'?0.14:0;if(mode==='walk')P.x+=6},[mode,face]);
  await page.waitForTimeout(mode==='atk'?60:300);
  const b=await page.evaluate(()=>{const sc=PHW.scene,sp=sc.player,cam=sc.cameras.main,r=sc.game.canvas.getBoundingClientRect(),m=sp.getBounds(),k=r.width/cam.worldView.width;return {x:r.left+(m.centerX-cam.worldView.x)*k,y:r.top+(m.centerY-cam.worldView.y)*k,w:m.width*k,h:m.height*k,key:sp.texture.key}});
  await page.screenshot({path:`/tmp/sw_${tag}_${k}_${mode}_${face}.png`,clip:{x:Math.max(0,b.x-b.w*0.42),y:Math.max(0,b.y-b.h*0.5),width:b.w*0.84,height:b.h*0.95}});console.log(k,mode,b.key);
 }
}
await browser.close();server.close();
