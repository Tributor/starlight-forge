import http from 'node:http';import fs from 'node:fs';import path from 'node:path';
const root=path.resolve(process.env.DIST||'dist');
const server=http.createServer((req,res)=>{let f=path.join(root,decodeURIComponent(req.url.split('?')[0]));if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,b)=>{if(e){res.writeHead(404);res.end();return}res.writeHead(200,{'content-type':{'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json'}[path.extname(f)]||'application/octet-stream'});res.end(b)})}).listen(0);
const {chromium}=await import('playwright-core');const sc=(await import('@sparticuz/chromium')).default;
const browser=await chromium.launch({executablePath:await sc.executablePath(),args:[...sc.args,'--use-gl=angle','--use-angle=swiftshader'],headless:true});
const page=await browser.newPage({viewport:{width:390,height:600}});
page.on('pageerror',e=>console.log('E',e.message));
await page.goto(`http://localhost:${server.address().port}/index.html`,{timeout:90000,waitUntil:'domcontentloaded'});
await page.waitForFunction(()=>window.PHW&&PHW.ready,null,{timeout:90000});
await page.click('#iGo');await page.waitForTimeout(2500);
const out=await page.evaluate(([FL,STRONG])=>{const G=LG.get,S=G('S'),B=G('B'),FLOORS=G('FLOORS'),Z=G('ZONES');const res=[];
 const W=Object.keys(B).filter(k=>B[k].s==='weapon'&&B[k].wt==='sword').sort((a,b)=>B[a].t-B[b].t);
 for(const f of FL){const F=FLOORS.find(x=>x.f===f);G('enterZone')(F.dun);const z=Z[F.dun];const sm=G('spawnMobF');const hp=[],at=[];
  hp.sort((a,b)=>a-b);at.sort((a,b)=>a-b);
  S.lv=Math.max(1,z.lv);if(STRONG){const it=G('mkItem')(W[Math.min(W.length-1,G('tierOfFloorF')(f)+1)],4,{c:1});it.e=9;S.eq.weapon=it}else S.eq.weapon=G('mkItem')(W.find(k=>B[k].t===Math.min(W.length,Math.max(1,G('tierOfFloorF')(f))))||W[W.length-1],2,{c:1});G('recompute')();for(let i=0;i<40;i++){const o=sm(false);if(!o.elite){hp.push(o.mhp);at.push(o.atk)}o.dead=true}const bo=sm(true);bo.dead=true;hp.sort((a,b)=>a-b);at.sort((a,b)=>a-b);const tier=Math.min(W.length,Math.max(1,G('tierOfFloorF')(f)));const wk=W.find(k=>B[k].t===tier)||W[W.length-1];
  const st=G('calcStats')();const hit=st.atk*st.skm;
  
  const D=G('DIFF');if(!STRONG){S.eq.weapon=G('mkItem')(wk,2,{c:1});G('recompute')()}const mh=hp[hp.length>>1],mid=D?Math.max(mh*D.mid,hit*D.midHits):mh*11;const DK=100+Math.max(0,z.lv-60)*14,md=at[at.length>>1]*DK/(DK+st.def*2);res.push({f,lv:z.lv,w:B[wk].n,hits:+(mh/hit).toFixed(1),mid:Math.round(mid/hit),boss:Math.round(bo.mhp/hit),mobHitPct:Math.round(md/st.hp*100)})}
 return res},[(process.env.FL||'1,5,10,11,21,31,41,51,61,71,81,91,101').split(',').map(Number),!!process.env.STRONG]);
console.log(JSON.stringify(out,null,0).replace(/},{/g,'},\n{'));
await browser.close();server.close();
