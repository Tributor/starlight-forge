// 자동 사냥 시험: 층마다 던전 입구에서 자동 사냥만 켜고 시간을 빨리 돌려 보스방 도착·보스 처치까지 가는지 본다
import http from 'node:http';import fs from 'node:fs';import path from 'node:path';
const root=path.resolve(process.env.DIST||'dist');
const server=http.createServer((req,res)=>{let f=path.join(root,decodeURIComponent(req.url.split('?')[0]));if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,b)=>{if(e){res.writeHead(404);res.end();return}res.writeHead(200,{'content-type':{'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json'}[path.extname(f)]||'application/octet-stream'});res.end(b)})}).listen(0);
const {chromium}=await import('playwright-core');const sc=(await import('@sparticuz/chromium')).default;
const browser=await chromium.launch({executablePath:await sc.executablePath(),args:[...sc.args,'--use-gl=angle','--use-angle=swiftshader'],headless:true});
const page=await browser.newPage({viewport:{width:390,height:600}});
const errs=[];page.on('pageerror',e=>errs.push(e.message));page.on('console',m=>{if(m.type()==='error')errs.push(m.text().slice(0,200))});
await page.goto(`http://localhost:${server.address().port}/index.html`,{timeout:90000,waitUntil:'domcontentloaded'});
await page.waitForFunction(()=>window.PHW&&PHW.ready,null,{timeout:90000});
await page.click('#iGo');await page.waitForTimeout(2500);
const FL=(process.env.FL||'1,5,12,23,34,45,56,67,78,89,99').split(',').map(Number),SIM=+(process.env.SIM||900),GOD=!!process.env.GOD;
for(const f of FL){const r=await page.evaluate(([f,SIM,GOD,DBG])=>{const G=LG.get,S=G('S'),B=G('B'),F=G('FLOORS').find(x=>x.f===f),Z=G('ZONES');
  window.__pause=1;G('enterZone')(F.dun);const z=Z[F.dun];S.lv=Math.max(1,z.lv+2);
  const W=Object.keys(B).filter(k=>B[k].s==='weapon'&&B[k].wt==='sword').sort((a,b)=>B[a].t-B[b].t);const it=G('mkItem')(W[Math.min(W.length-1,G('tierOfFloorF')(f))],3,{c:1});it.e=6;S.eq.weapon=it;
  const A=Object.keys(B).filter(k=>B[k].s==='body').sort((a,b)=>B[a].t-B[b].t);if(A.length){const ar=G('mkItem')(A[Math.min(A.length-1,G('tierOfFloorF')(f))],3,{c:1});ar.e=6;S.eq.body=ar}
  S.con.pot1=40;S.auto=1;Object.assign(G('AUTO'),{bt:0,path:null,rt:0,force:0,pt:0});G('recompute')();const P=G('P'),ST=G('ST');P.hp=ST.hp;
  const up=G('update'),Wm=G('WMAP');const out={door:-1,f,theme:Wm&&Wm.th||z.th,rooms:Wm?Wm.rooms.length:0,err:[]};let t=0,deaths=0,seenBoss=-1,killed=-1,lastErr='';const pos=[];
  for(;t<SIM;t+=1/30){const P2=G('P');if(GOD)P2.hp=G('ST').hp*50;
   try{up(1/30)}catch(e){if(e.message!==lastErr){lastErr=e.message;out.err.push(Math.round(t)+'s '+e.message+' @'+(e.stack||'').split('\n')[1])}}
   const W2=G('WMAP');if(!W2){out.left=Math.round(t)+'s → '+G('S').zone+' at '+out.lastPos;break}out.lastPos=Math.round(G('P').x)+','+Math.round(G('P').y)+' r'+((G('roomAt')(G('P').x,G('P').y)||{}).k||'-');if(out.door<0&&t>2&&(G('AUTO').bt||0)>0)out.door=Math.round(t);if(out.door>=0&&!GOD)break;if(out.door>=0&&t>out.door+3)break;if(G('P').dead>0){deaths++;const mm=G('mobs').filter(m=>!m.dead&&Math.hypot(m.x-G('P').x,m.y-G('P').y)<400).map(m=>({n:m.name,mid:!!m.mid,atk:Math.round(m.atk),lv:m.lv}));out.killer=JSON.stringify(mm.slice(0,4))+' myHP '+Math.round(G('ST').hp)+' def '+Math.round(G('ST').def);break}
   if(seenBoss<0&&W2.boss&&W2.vis.has(W2.boss.i))seenBoss=Math.round(t);
   if(W2.boss&&W2.boss.cleared){killed=Math.round(t);break}
   if((t*30|0)%600===0&&DBG){const P=G('P'),A=G('AUTO'),W=W2,R=G('roomAt')(P.x,P.y);out.dbg=out.dbg||[];out.dbg.push([Math.round(t),Math.round(P.x),Math.round(P.y),R?R.i+R.k:'-',W.vis.size,A.dbg,JSON.stringify((A.path||[]).slice(0,3).map(p=>[Math.round(p.x),Math.round(p.y),p.door?(p.door.kind+(p.door.open?'o':'c')+(p.door.boss?'B':'')):'',p.stop?'STOP':''])),'go:'+(P.go?P.go.k:''),'ND:'+(G('NEARDOOR')?G('NEARDOOR').kind+(G('NEARDOOR').open?'o':'c'):''),'mob:'+G('mobs').filter(m=>!m.dead).length].join(' '));if(out.dbg.length>8)out.dbg.shift()}
   if((t*30|0)%300===0)pos.push(Math.round(G('P').x/10)+','+Math.round(G('P').y/10)+':'+(G('AUTO').dbg||''))}
  const W3=G('WMAP');out.vis=W3?W3.vis.size:0;out.bossRoom=seenBoss;out.bossKill=killed;out.deaths=deaths;out.t=Math.round(t);out.lastDbg=G('AUTO').dbg;
  const bm=G('mobs').find(m=>m.boss&&!m.dead);out.bossHp=bm?Math.round(bm.hp/bm.mhp*100)+'%':'-';out.trail=pos.slice(-6).join(' ');
  const r=W3&&G('roomAt')(G('P').x,G('P').y);out.room=r?r.i+'/'+r.k:'-';if(DBG)out.map=W3.rooms.map(r=>r.i+r.k+(r.main?'*':'')+(W3.vis.has(r.i)?'v':'')).join(',')+' doors:'+W3.doors.map(d=>d.kind+(d.open?'o':'')+(d.boss?'B':'')).join(' ')+' key:'+W3.key;return out},[f,SIM,GOD,!!process.env.DBG]);
 console.log(process.env.DBG?JSON.stringify(r,null,1):JSON.stringify(r))}
console.log('PAGEERR',JSON.stringify([...new Set(errs)].slice(0,10)));
await browser.close();server.close();
