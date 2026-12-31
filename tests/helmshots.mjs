import http from 'node:http';import fs from 'node:fs';import path from 'node:path';
const root=path.resolve(process.env.DIST||'dist');const tag=process.env.TAG||'new';
const server=http.createServer((req,res)=>{let f=path.join(root,decodeURIComponent(req.url.split('?')[0]));if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,b)=>{if(e){res.writeHead(404);res.end();return}res.writeHead(200,{'content-type':{'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json'}[path.extname(f)]||'application/octet-stream'});res.end(b)})}).listen(0);
const {chromium}=await import('playwright-core');const sc=(await import('@sparticuz/chromium')).default;
const browser=await chromium.launch({executablePath:await sc.executablePath(),args:[...sc.args,'--use-gl=angle','--use-angle=swiftshader'],headless:true});
const page=await browser.newPage({viewport:{width:390,height:600},deviceScaleFactor:1.5,hasTouch:true,isMobile:true});
page.on('pageerror',e=>console.log('E',e.message));
await page.goto(`http://localhost:${server.address().port}/index.html`,{timeout:90000,waitUntil:'domcontentloaded'});
await page.waitForFunction(()=>window.PHW&&PHW.ready,null,{timeout:90000});
await page.click('#iGo');await page.waitForTimeout(2500);
await page.evaluate(()=>{const S=LG.get('S'),B=LG.get('B'),H=PHW.scene.registry.get('helms');const k=Object.keys(B).find(k=>B[k].s==='head'&&(H[k]||H[B[k].art]));S.eq.head=LG.get('mkItem')(k,3);LG.get('recompute')();S.zoom=1.5;for(const m of LG.get('mobs'))m.dead=true});
await page.waitForTimeout(1200);
const shots=[];
const modes=[['walk',()=>{}],['crit',null],['roll',null]];
for(const mode of ['crit','roll','walk']){
 for(let i=0;i<4;i++){
  const info=await page.evaluate(([mode,i])=>{const P=LG.get('P');P.face=0.3;
   if(mode==='crit'){P.swing=0.25-i*0.05;P.critT=0.5;PHW.scene.swCrit=1;PHW.scene.swN=2}
   if(mode==='roll'){P.dash=0.3;P.moving=true;P.x+=40;P.swing=0}
   if(mode==='walk'){P.moving=true;P.x+=26;P.y+=8;P.swing=0}
   const sc=PHW.scene,sp=sc.player,h=sc.helm;return {fr:sp.frame.name,sx:sp.scaleX.toFixed(3),ang:sp.angle.toFixed(1),hv:h.visible}},[mode,i]);
  await page.waitForTimeout(40);
  const b=await page.evaluate(()=>{const sc=PHW.scene,sp=sc.player,h=sc.helm,cam=sc.cameras.main;const p=cam.getWorldPoint?null:null;const r=document.querySelector('canvas').getBoundingClientRect();const Z=cam.zoom/ (window.devicePixelRatio||1);const m=sp.getBounds();const k=r.width/cam.width;return {x:r.left+(m.centerX-cam.worldView.x)*cam.zoom*k,y:r.top+(m.bottom-cam.worldView.y)*cam.zoom*k,hx:h.x,hy:h.y,px:sp.x,py:sp.y,hy0:h.getBounds().top,btop:m.top}});
  const f=`/tmp/helm_${tag}_${mode}_${i}.png`;if(mode==="crit")await page.screenshot({path:`/tmp/hfull_${tag}_${i}.png`});await page.screenshot({path:f,clip:{x:Math.max(0,b.x-70),y:Math.max(0,b.y-150),width:140,height:180}});console.log(mode,i,JSON.stringify(info),JSON.stringify(b));
 }
}
await browser.close();server.close();
