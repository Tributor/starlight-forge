import http from 'node:http';import fs from 'node:fs';import path from 'node:path';
const root=path.resolve(process.env.DIST||'dist');const tag=process.env.TAG||'new';
const server=http.createServer((req,res)=>{let f=path.join(root,decodeURIComponent(req.url.split('?')[0]));if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,b)=>{if(e){res.writeHead(404);res.end();return}res.writeHead(200,{'content-type':{'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json'}[path.extname(f)]||'application/octet-stream'});res.end(b)})}).listen(0);
const {chromium}=await import('playwright-core');const sc=(await import('@sparticuz/chromium')).default;
const browser=await chromium.launch({executablePath:await sc.executablePath(),args:[...sc.args,'--use-gl=angle','--use-angle=swiftshader'],headless:true});
const page=await browser.newPage({viewport:{width:900,height:700}});
page.on('pageerror',e=>console.log('E',e.message));
await page.goto(`http://localhost:${server.address().port}/index.html`,{timeout:90000,waitUntil:'domcontentloaded'});
await page.waitForFunction(()=>window.PHW&&PHW.ready,null,{timeout:90000});
await page.click('#iGo');await page.waitForTimeout(2500);
for(const f of (process.env.FL||'1,11,41').split(',').map(Number)){
 const r=await page.evaluate((f)=>{const F=LG.get('FLOORS').find(x=>x.f===f);LG.get('enterZone')(F.dun);const W=LG.get('WMAP');const n=W.n,c=document.createElement('canvas');c.width=c.height=n*3;const g=c.getContext('2d');g.fillStyle='#111';g.fillRect(0,0,n*3,n*3);const col={1:'#bba',2:'#fd5',3:'#c6f'};for(let i=0;i<n*n;i++){const v=W.g[i];if(!v)continue;g.fillStyle=col[v]||'#f00';g.fillRect((i%n)*3,Math.floor(i/n)*3,3,3)}
  const CELL=LG.get('WS')/n;g.font='bold 14px sans-serif';for(const R of W.rooms){g.fillStyle='#e33';g.fillText(R.k,R.cx/CELL*3-10,R.cy/CELL*3)}
  return {url:c.toDataURL(),rooms:W.rooms.map(R=>R.k+':'+Math.round(R.w)+'x'+Math.round(R.h)).join(' '),n}},f);
 fs.writeFileSync(`/tmp/dmap_${tag}_${f}.png`,Buffer.from(r.url.split(',')[1],'base64'));console.log(f,r.n,r.rooms);
}
await browser.close();server.close();
