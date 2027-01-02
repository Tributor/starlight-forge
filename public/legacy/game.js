
{
const $=i=>document.getElementById(i);
const SLOTN3=5; /* 공격 버튼 옆 스킬 칸 수 (12월 30일 요청: 3칸) */
const LGV={ox:0,oy:0,ZM:1,BW:0,BH:0,wx0:0,wx1:0,wy0:0,wy1:0,vx0:0,vx1:0,vy0:0,vy1:0,sx:0,sy:0};
const LGR={killMob:()=>killMob,doorTest:()=>((D,c,ox,oy)=>{const o=cx;cx=c;cx.save();cx.translate(ox-PX(D.x,D.y),oy-PY(D.x,D.y));try{drawDoor({D})}finally{cx.restore();cx=o}}),PRX:()=>({conBuy,matBuy,shGP,PFZ,sellP,shopStock,wardCost,fateCost,wsCost,repCost,incMin}),castAS:()=>castAS,STG:()=>STG,AMB:()=>amb,MATX:()=>MAT,mgNext:()=>mgNext,mgGo:()=>(typeof mgGo!=="undefined"?mgGo:null),SMP:()=>SMP,mobFam:()=>mobFam,au:()=>au,MOBSX:()=>MOBS,gridPath:()=>gridPath,snapWalk:()=>snapWalk,bossSkillF:()=>bossSkill,DIFF:()=>(typeof DIF!=="undefined"?DIF:null),spawnMobF:()=>spawnMob,tierOfFloorF:()=>tierOfFloor,allDecor:()=>()=>decor,WPORTS:()=>WPORT,canAtF:()=>(x,y)=>canAt(x,y,20),themeBossReward:()=>themeBossReward,SOUV:()=>SOUV,bpReady:()=>k=>!!bpImg(k),bossIntro:()=>bossIntro,BTH:()=>BTH,FLOORS:()=>FLOORS,mobs:()=>mobs,S:()=>S,P:()=>P,ZONES:()=>ZONES,WMAP:()=>WMAP,WS:()=>WS,CX:()=>CX,CY:()=>CY,paths:()=>paths,sh:()=>sh,circ:()=>circ,groundTex:()=>groundTex,townGround:()=>townGround,drawRoomFloors:()=>drawRoomFloors,VD:()=>VD,nodes:()=>nodes,npcs:()=>npcs,loot:()=>loot,drawDecor:()=>drawDecor,drawNode:()=>drawNode,drawNPC:()=>drawNPC,drawLoot:()=>drawLoot,npcMark:()=>npcMark,PET:()=>PET,drawPet:()=>drawPet,mobs:()=>mobs,loot:()=>loot,drawMob:()=>drawMob,now:()=>now,PX:()=>PX,PY:()=>PY,FLAT:()=>FLAT,sang:()=>sang,wtype:()=>wtype,B:()=>B,ART:()=>ART,TLZ:()=>TLZ,OL:()=>OL,mkItem:()=>mkItem,recompute:()=>recompute,enterZone:()=>enterZone,nearNode:()=>nearNode,nearNpc:()=>nearNpc,NEARDOOR:()=>NEARDOOR,paused:()=>paused,calcStats:()=>calcStats,TOWN:()=>TOWN,bossChest:()=>bossChest,FCH:()=>FCH,openP:()=>openP,mkItem:()=>mkItem,RC:()=>RC,startCraft:()=>startCraft,mgBegin:()=>mgBegin,MG:()=>MG,renderP:()=>renderP,dollDraw:()=>dollDraw,update:()=>update,WMAP:()=>WMAP,P:()=>P,ST:()=>ST,AUTO:()=>AUTO,mobs:()=>mobs,roomAt:()=>roomAt,walkCode:()=>walkCode,canAt:()=>canAt,openBigMap:()=>openBigMap,bmZoom:()=>bmZoom,bmMe:()=>bmMe,artIco:()=>artIco,itLook:()=>itLook,GR:()=>GR,awSt:()=>awSt,visIt:()=>visIt,hitMob:()=>hitMob,spawnMob:()=>spawnMob,CB:()=>CB,finishCraft:()=>finishCraft,reqMake:()=>reqMake,jpCh:()=>jpCh,hairColNow:()=>hairColNow,finishGather:()=>finishGather,floorBossKill:()=>floorBossKill,bpDo:()=>bpDo,openP:()=>openP,TAB:()=>TAB,WPORT:()=>WPORT,portalOpen:()=>portalOpen,openGate:()=>openGate};
window.LG={get:k=>{const f=LGR[k];if(!f)return undefined;try{return f()}catch(e){return undefined}},setCx:c=>{const o=cx;cx=c;texCache=null;TPAT=null;return o},LGV};
/* 화면에 작게 띄우는 문제 표시: 휴대폰에서 무엇이 막혔는지 캡처로 알 수 있게 */
const DIAG={errs:[],el:null,t:0};
function diagErr(m){m=String(m||'').slice(0,160);if(DIAG.errs.includes(m))return;DIAG.errs.push(m);if(DIAG.errs.length>4)DIAG.errs.shift();diagShow()}
function diagShow(){if(!DIAG.el){DIAG.el=document.createElement('div');DIAG.el.id='diag';document.body.appendChild(DIAG.el)}const ph=window.PHW;const st=ph?(ph.ready?(performance.now()-(ph.alive||0)<1500?'새 엔진':'새 엔진 멈춤→기존 그리기'):'새 엔진 준비 중'):'새 엔진 없음';DIAG.el.textContent='['+st+(window.__game&&__game.renderer?' · '+(__game.renderer.type===2?'WebGL':'Canvas'):'')+(window.__lgload?' · '+window.__lgload:'')+'] '+DIAG.errs.join(' | ');DIAG.el.style.display=DIAG.errs.length||window.__lgdiag?'block':'none';DIAG.el.style.background=DIAG.errs.length?'rgba(150,20,20,.85)':'rgba(0,0,0,.35)'}
window.addEventListener('error',e=>diagErr((e.message||'오류')+(e.filename?' @'+String(e.filename).split('/').pop()+':'+e.lineno:'')));
window.addEventListener('unhandledrejection',e=>diagErr('약속 실패: '+(e.reason&&e.reason.message||e.reason)));
window.__diagErr=diagErr;/* 12/30: 새 엔진 확인 끝, 상태 줄은 오류가 있을 때만 */

const cv=$("cv");let cx=cv.getContext("2d");
let W=0,H=0,DPR=1;
function resize(){DPR=Math.min(2,window.devicePixelRatio||1);W=window.innerWidth;H=window.innerHeight;cv.width=Math.round(W*DPR);cv.height=Math.round(H*DPR)}
window.addEventListener('resize',resize);resize();
const rand=(a,b)=>a+Math.random()*(b-a),ri=(a,b)=>Math.floor(rand(a,b+1)),pick=a=>a[Math.floor(Math.random()*a.length)],clamp=(v,a,b)=>v<a?a:v>b?b:v;
const fmt=n=>{n=Math.floor(n);return n>=1e8?(n/1e8).toFixed(1)+'억':n>=1e4?(n/1e4).toFixed(1)+'만':n.toLocaleString('ko-KR')};
const IA=.7071,IB=.39,PX=(x,y)=>(x-y)*IA,PY=(x,y)=>(x+y)*IB,sang=a=>Math.atan2((Math.cos(a)+Math.sin(a))*IB,(Math.cos(a)-Math.sin(a))*IA);
function s2w(sx,sy){const wx=sx/IA+sy/IB,wy=sy/IB-sx/IA,l=Math.hypot(wx,wy)||1;return[wx/l,wy/l]}
function seeded(s){return()=>{s=(s*16807)%2147483647;return(s-1)/2147483646}}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---------- 데이터 ---------- */
const GR=[{n:'일반',c:'#8b949e',m:1},{n:'고급',c:'#2da44e',m:1.3},{n:'희귀',c:'#2f81f7',m:1.7},{n:'걸작',c:'#a35cf0',m:2.25},{n:'전설',c:'#f08c00',m:3}];
const SLOTS=[['weapon','무기'],['head','머리'],['body','몸'],['hands','손'],['feet','발'],['ring','반지'],['neck','목걸이'],['tool','도구']];
const SLOTN=Object.fromEntries(SLOTS);
const MAT={wood:['나무토막','#b07a46'],fiber:['풀잎 섬유','#7cc35a'],herb:['들풀 약초','#3fa34d'],glowherb:['달빛 약초','#4fc3f7'],ore:['철광석','#7d8590'],silver:['은빛 광석','#a9b8cc'],star:['별철 조각','#f5b700'],mithril:['하늘빛 은','#6cc8ff'],jelly:['끈끈이 젤리','#8ad66b'],leather:['질긴 가죽','#c0874f'],feather:['솜깃털','#a99be0'],essence:['혼불 정수','#5fd8f5'],fur:['그림자 털가죽','#5b5f9e'],cloth:['망령 천','#b9b0d9'],scale:['별비늘','#ff8f6b'],spore:['포자 가루','#ff9e8f'],silk:['거미줄 실','#c9bff0'],frost:['서리 결정','#7cc9ff'],dust:['별가루','#f0b400']};
const CON={pot1:['회복 물약','체력 35% 회복 (한 번에 최대 1,500)'],pot2:['상급 회복 물약','체력 70% 회복 (한 번에 최대 15,000)'],pot3:['별빛 회복 물약','체력 80% 회복 (한도 없음) · 높은 층용'],elix:['힘의 영약','2분 동안 공격력 +25%'],frostpot:['서리 영약','2분 동안 서리 속성 피해 +20%'],luck:['행운의 향','3분 동안 재료·장비 드랍 2배'],whet:['숫돌','강화 성공률 +10%p'],whet2:['고급 숫돌','강화 성공률 +20%p'],whet3:['별빛 숫돌','강화 성공률 +30%p'],ward:['수호의 기름','강화에 실패해도 단계 유지·파괴 방지'],rune:['각인석','장비에 옵션 1줄 추가'],rune2:['재각인석','옵션 1줄을 다시 뽑기'],rune3:['고대 각인석','모든 옵션 수치 +10%']};
const B={
 rg1:{n:'구리 반지',s:'ring',t:1,atk:3},rg2:{n:'은빛 비취 반지',s:'ring',t:2,atk:7},rg3:{n:'청옥 금반지',s:'ring',t:3,atk:13},rg4:{n:'별빛 반지',s:'ring',t:4,atk:22},rg5:{n:'서리 결정 반지',s:'ring',t:5,atk:36},
 nk1:{n:'나무 부적 목걸이',s:'neck',t:1,hp:20},nk2:{n:'월광석 목걸이',s:'neck',t:2,hp:45},nk3:{n:'홍옥 목걸이',s:'neck',t:3,hp:85,def:2},nk4:{n:'별철 목걸이',s:'neck',t:4,hp:150,def:4},nk5:{n:'서리꽃 목걸이',s:'neck',t:5,hp:260,def:7},
 sw1:{n:'나무 검',s:'weapon',wt:'sword',t:1,atk:9},sw2:{n:'청동 장검',s:'weapon',wt:'sword',t:2,atk:20},sw3:{n:'은빛 대검',s:'weapon',wt:'sword',t:3,atk:38},sw4:{n:'별철 마검',s:'weapon',wt:'sword',t:4,atk:66},sw5:{n:'서리달 검',s:'weapon',wt:'sword',t:5,atk:108},
 bw1:{n:'사냥꾼 활',s:'weapon',wt:'bow',t:1,atk:8},bw2:{n:'솜깃 장궁',s:'weapon',wt:'bow',t:2,atk:18},bw3:{n:'달그림자 장궁',s:'weapon',wt:'bow',t:3,atk:34},bw4:{n:'거미비단 장궁',s:'weapon',wt:'bow',t:4,atk:60},bw5:{n:'서리깃 장궁',s:'weapon',wt:'bow',t:5,atk:99},
 st1:{n:'견습 지팡이',s:'weapon',wt:'staff',t:1,atk:8},st2:{n:'혼불 지팡이',s:'weapon',wt:'staff',t:2,atk:19},st3:{n:'별비늘 홀',s:'weapon',wt:'staff',t:3,atk:36},st4:{n:'등불 수정 지팡이',s:'weapon',wt:'staff',t:4,atk:62},st5:{n:'서리꽃 지팡이',s:'weapon',wt:'staff',t:5,atk:102},
 ar1:{n:'풀잎 로브',s:'body',look:'robe',t:1,hp:30,def:2},ar2:{n:'가죽 조끼',s:'body',look:'leather',t:2,hp:65,def:6,set:'hunter'},ar3:{n:'사슬 갑옷',s:'body',look:'plate',t:3,hp:120,def:14,set:'guard'},ar4:{n:'별비늘 갑주',s:'body',look:'scale',t:4,hp:230,def:26},ar5:{n:'거미비단 로브',s:'body',look:'silk',t:4,hp:200,def:20,set:'silk'},ar6:{n:'서리꽃 갑주',s:'body',look:'frost',t:5,hp:380,def:42,set:'frost'},
 hd1:{n:'가죽 모자',s:'head',look:'cap',t:2,hp:12,def:3,set:'hunter'},hd2:{n:'철테 투구',s:'head',look:'helm',t:3,hp:28,def:8,set:'guard'},hd3:{n:'거미비단 두건',s:'head',look:'hood',t:4,hp:45,def:12,set:'silk'},hd4:{n:'서리꽃 관',s:'head',look:'crown',t:5,hp:80,def:20,set:'frost'},
 gl1:{n:'가죽 장갑',s:'hands',t:2,atk:3,def:1,set:'hunter'},gl2:{n:'강철 건틀릿',s:'hands',t:3,atk:8,def:4,set:'guard'},gl3:{n:'거미비단 장갑',s:'hands',t:4,atk:15,def:6,set:'silk'},gl4:{n:'서리꽃 건틀릿',s:'hands',t:5,atk:26,def:10,set:'frost'},
 bt1:{n:'가죽 장화',s:'feet',t:2,def:2,mspd:5,set:'hunter'},bt2:{n:'바람 장화',s:'feet',t:3,def:6,mspd:10,set:'guard'},bt3:{n:'거미비단 신',s:'feet',t:4,def:10,mspd:12,set:'silk'},bt4:{n:'서리꽃 장화',s:'feet',t:5,def:16,mspd:14,set:'frost'},
 tl1:{n:'손도끼',s:'tool',t:1,gt:1},tl2:{n:'철 채집도구',s:'tool',t:2,gt:2},tl3:{n:'은빛 만능도구',s:'tool',t:3,gt:3},tl4:{n:'하늘빛 만능도구',s:'tool',t:5,gt:4}};
const SETS={hunter:{n:'가죽 사냥꾼',b2:{mspd:8},b4:{crit:8}},guard:{n:'강철 수호',b2:{defP:15},b4:{hpP:20}},silk:{n:'거미비단',b2:{aspd:10},b4:{fire:15}},frost:{n:'서리꽃',b2:{ice:15},b4:{atkP:20}}};
const RC=[
 {o:'sw1',c:'w',r:1,m:{wood:3,fiber:1}},{o:'bw1',c:'w',r:1,m:{wood:4,fiber:2}},{o:'st1',c:'w',r:1,m:{wood:3,jelly:2}},
 {o:'sw2',c:'w',r:4,m:{ore:4,wood:2,leather:1}},{o:'bw2',c:'w',r:4,m:{wood:3,feather:4,leather:1}},{o:'st2',c:'w',r:5,m:{wood:2,essence:3,ore:1}},
 {o:'sw3',c:'w',r:8,m:{silver:4,ore:3,fur:2}},{o:'bw3',c:'w',r:8,m:{fur:3,silver:2,feather:3}},{o:'st3',c:'w',r:9,m:{scale:2,silver:3,essence:3}},
 {o:'sw4',c:'w',r:12,m:{star:3,silver:3,scale:2}},{o:'bw4',c:'w',r:11,m:{silk:3,scale:2,silver:2}},{o:'st4',c:'w',r:11,m:{essence:4,silk:2,star:1}},
 {o:'sw5',c:'w',r:16,m:{mithril:3,frost:3,star:2}},{o:'bw5',c:'w',r:16,m:{mithril:2,frost:3,silk:2}},{o:'st5',c:'w',r:16,m:{mithril:2,frost:4,essence:3}},
 {o:'ar1',c:'a',r:1,m:{fiber:5,jelly:1}},{o:'hd1',c:'a',r:2,m:{leather:2,fiber:2}},{o:'gl1',c:'a',r:2,m:{leather:2,fiber:1}},{o:'bt1',c:'a',r:3,m:{leather:3}},{o:'ar2',c:'a',r:3,m:{leather:4,fiber:2}},
 {o:'ar3',c:'a',r:7,m:{ore:6,leather:2}},{o:'hd2',c:'a',r:7,m:{ore:4,leather:1}},{o:'gl2',c:'a',r:8,m:{ore:3,silver:1,leather:1}},{o:'bt2',c:'a',r:8,m:{fur:2,feather:3,leather:1}},
 {o:'ar4',c:'a',r:12,m:{scale:4,silver:3,cloth:2}},{o:'ar5',c:'a',r:10,m:{silk:5,cloth:2}},{o:'hd3',c:'a',r:10,m:{silk:3,cloth:1}},{o:'gl3',c:'a',r:10,m:{silk:2,leather:2}},{o:'bt3',c:'a',r:10,m:{silk:2,fur:2}},
 {o:'ar6',c:'a',r:15,m:{frost:4,mithril:3,silk:2}},{o:'hd4',c:'a',r:15,m:{frost:3,mithril:1}},{o:'gl4',c:'a',r:15,m:{frost:2,mithril:2}},{o:'bt4',c:'a',r:15,m:{frost:2,fur:2,mithril:1}},
 {o:'tl1',c:'t',r:1,m:{wood:3,fiber:1}},{o:'whet',c:'t',r:1,m:{ore:2}},{o:'tl2',c:'t',r:4,m:{ore:4,wood:2}},{o:'whet2',c:'t',r:6,m:{silver:2,ore:1}},{o:'tl3',c:'t',r:9,m:{silver:4,wood:3,leather:1}},{o:'whet3',c:'t',r:11,m:{star:1,silver:2}},{o:'tl4',c:'t',r:13,m:{mithril:3,wood:3}},
 {o:'pot1',c:'p',r:1,m:{herb:2,jelly:1}},{o:'elix',c:'p',r:3,m:{herb:2,leather:1}},{o:'luck',c:'p',r:4,m:{spore:2,herb:2}},{o:'pot2',c:'p',r:5,m:{glowherb:2,essence:1}},{o:'ward',c:'p',r:6,m:{glowherb:2,essence:2,dust:2}},{o:'frostpot',c:'p',r:8,m:{frost:1,spore:2}},
 {o:'rg1',c:'e',r:2,m:{copper:3,dust:2}},{o:'nk1',c:'e',r:2,m:{wood:2,leather:2,dust:2}},{o:'rg2',c:'e',r:5,m:{silver:3,herb:2,dust:3}},{o:'nk2',c:'e',r:5,m:{moonstone:2,silver:1,dust:3}},{o:'rg3',c:'e',r:9,m:{gold:3,bluestone:2,dust:5}},{o:'nk3',c:'e',r:9,m:{gold:2,rubyore:2,dust:5}},{o:'rg4',c:'e',r:12,m:{star:2,gold:2,essence:2}},{o:'nk4',c:'e',r:12,m:{star:2,darkiron:2,essence:2}},{o:'rg5',c:'e',r:15,m:{iceore:3,mithril:2,frost:2}},{o:'nk5',c:'e',r:15,m:{frost:3,mithril:2,crystalore:1}},
 {o:'rune',c:'e',r:1,m:{dust:3,jelly:1}},{o:'rune2',c:'e',r:4,m:{dust:4,essence:2}},{o:'rune3',c:'e',r:9,m:{dust:8,star:1}}];
const CAT={w:{n:'무기',sk:'wsmith'},a:{n:'방어구',sk:'asmith'},t:{n:'도구',sk:'tool'},p:{n:'연금술',sk:'alch'},e:{n:'마법 부여',sk:'ench'}};
const CATA=[{k:'dust',q:2,d:'등급이 한 단계 더 오를 확률 +25%'},{k:'jelly',q:2,d:'모든 판정 칸이 30% 넓어짐'},{k:'star',q:1,d:'기본 능력치 +15%'},{k:'spore',q:2,d:'추가 옵션 수치 +20%'},{k:'essence',q:1,d:'불꽃 속성 옵션이 반드시 붙음'},{k:'frost',q:1,d:'서리 속성 옵션이 반드시 붙음'}];
const SK=[
 {k:'sword',n:'검술',c:'전투',ti:['칼잡이','검객','검의 달인'],d:r=>`검을 쓰면 올라요 · 검 피해 +${(r-1)*6}%`},
 {k:'bow',n:'궁술',c:'전투',ti:['견습 사냥꾼','명사수','바람 궁수'],d:r=>`활을 쓰면 올라요 · 활 피해 +${(r-1)*6}%`},
 {k:'magic',n:'마법',c:'전투',ti:['견습 마도사','마도사','별빛 마도사'],d:r=>`지팡이를 쓰면 올라요 · 마법 피해 +${(r-1)*6}%`},
 {k:'wsmith',n:'무기 제작',c:'생산',ti:['망치 견습생','무기 장인','명검 장인'],d:r=>`무기 제작·강화로 올라요 · 판정 +${r*7}%`},
 {k:'asmith',n:'방어구 제작',c:'생산',ti:['재봉 견습생','갑주 장인','명갑 장인'],d:r=>`갑옷·의류 제작·강화로 올라요 · 판정 +${r*7}%`},
 {k:'tool',n:'도구 제작',c:'생산',ti:['손재주꾼','공방 기술자','기계 장인'],d:r=>`채집 도구·숫돌 제작으로 올라요`},
 {k:'alch',n:'연금술',c:'생산',ti:['약초꾼','연금술사','현자의 손'],d:r=>`물약·영약 제작으로 올라요 · 한 번에 더 많이`},
 {k:'ench',n:'마법 부여',c:'생산',ti:['각인 견습생','룬 각인사','마력 직조사'],d:r=>`각인석 제작·각인으로 올라요 · 옵션 수치 +${r*3}%`},
 {k:'gather',n:'채집',c:'생활',ti:['채집꾼','숲의 일꾼','대지의 손'],d:r=>`나무·풀·광석 채집으로 올라요 · 채집량 증가`}];
const SKN=Object.fromEntries(SK.map(s=>[s.k,s]));
const WSK={sword:'sword',bow:'bow',staff:'magic'},WR={sword:64,bow:250,staff:220},WI={sword:.55,bow:.75,staff:.85};
const SKILLN={sword:'회오리<br>베기',bow:'부채<br>화살',staff:'별불꽃'};
const SUB=[
 {k:'atkP',n:'공격력',v:l=>rand(3,6)+l*.15},{k:'crit',n:'치명타 확률',v:l=>rand(1.5,3.5)+l*.06},{k:'cdmg',n:'치명타 피해',v:l=>rand(6,14)+l*.35},
 {k:'hpP',n:'최대 체력',v:l=>rand(4,8)+l*.15},{k:'aspd',n:'공격 속도',v:l=>rand(3,6)+l*.08},{k:'mspd',n:'이동 속도',v:l=>rand(2,5)+l*.05},
 {k:'fire',n:'불꽃 속성 피해',v:l=>rand(4,8)+l*.18},{k:'ice',n:'서리 속성 피해 (둔화)',v:l=>rand(3,6)+l*.14},
 {k:'ls',n:'흡혈',v:l=>rand(.6,1.6)+l*.02},{k:'expP',n:'경험치 획득',v:l=>rand(4,9)+l*.12}];
const SUBN=Object.assign(Object.fromEntries(SUB.map(s=>[s.k,s.n])),{defP:'방어력'});
const MOBS={
 moss:{n:'이끼방울',hp:28,atk:5,spd:42,exp:6,gold:4,r:15,col:'#8ad66b',dr:'blob',v:'moss',drop:[['jelly',.6],['fiber',.4]]},
 bunny:{n:'뿔토끼',hp:34,atk:7,spd:70,exp:7,gold:5,r:14,col:'#fbf7ef',dr:'beast',v:'bunny',drop:[['leather',.5],['fiber',.25]]},
 shroom:{n:'버섯꼬마',hp:42,atk:8,spd:48,exp:8,gold:6,r:15,col:'#ff8a7a',dr:'shroom',drop:[['spore',.55],['herb',.2]]},
 frog:{n:'호숫가 두꺼비',hp:60,atk:10,spd:50,exp:11,gold:7,r:18,col:'#6fc2a5',dr:'blob',v:'frog',drop:[['leather',.45],['jelly',.4]]},
 bat:{n:'솜깃 박쥐',hp:44,atk:12,spd:85,exp:11,gold:8,r:13,col:'#a99be0',dr:'bat',drop:[['feather',.6]]},
 wisp:{n:'안개 혼불',hp:50,atk:14,spd:60,exp:13,gold:9,r:14,col:'#8fe6ff',dr:'wisp',rng:{c:'#bff3ff'},drop:[['essence',.5]]},
 fox:{n:'달그림자 여우',hp:85,atk:17,spd:95,exp:17,gold:12,r:16,col:'#6a6fb8',dr:'beast',v:'fox',drop:[['fur',.55],['leather',.25]]},
 golem:{n:'광석 골렘',hp:150,atk:20,spd:38,exp:22,gold:16,r:21,col:'#b9a184',dr:'golem',drop:[['ore',.8],['silver',.35]]},
 wraith:{n:'잿빛 망령',hp:100,atk:24,spd:62,exp:22,gold:16,r:16,col:'#d9d3f0',dr:'wisp',rng:{c:'#e9e4ff'},drop:[['cloth',.55],['essence',.3]]},
 spider:{n:'수정 거미',hp:130,atk:22,spd:68,exp:25,gold:18,r:18,col:'#8f7ad6',dr:'spider',rng:{c:'#f1edff',slow:1},drop:[['silk',.6],['silver',.2]]},
 lantern:{n:'등불 도깨비불',hp:110,atk:25,spd:58,exp:24,gold:17,r:14,col:'#ffb35c',dr:'wisp',rng:{c:'#ffd27a'},drop:[['essence',.5],['dust',.25]]},
 drake:{n:'별비늘 도마뱀',hp:190,atk:28,spd:62,exp:30,gold:22,r:21,col:'#ff8f6b',dr:'beast',v:'drake',drop:[['scale',.5],['star',.12]]},
 snowpup:{n:'눈뭉치 늑대',hp:200,atk:36,spd:100,exp:40,gold:30,r:18,col:'#f4f8ff',dr:'beast',v:'wolf',drop:[['fur',.4],['frost',.4]]},
 frostslime:{n:'서리방울',hp:190,atk:33,spd:50,exp:37,gold:28,r:17,col:'#a9dcff',dr:'blob',v:'ice',drop:[['frost',.6]]},
 icegolem:{n:'얼음 골렘',hp:300,atk:42,spd:38,exp:50,gold:36,r:22,col:'#bfe3ff',dr:'golem',drop:[['frost',.5],['mithril',.28]]}};
const ZONES=[
 {n:'초록바람 들판',lv:1,it:1,g:'#8fd46a',g2:'#a2de7e',path:'#ecdcae',d:{grass:9,flower:6,tree:3,bush:2,rock:1},nodes:{tree:8,herb:7,fiber:8,ore:6},mobs:['moss','bunny'],boss:{t:'moss',n:'대왕 이끼방울',pat:['slam','summon']},gh:0,go:{},amb:'petal',mus:0},
 {n:'안개 호숫가',lv:8,it:2,g:'#87d0ae',g2:'#9edcbe',path:'#e7dcb7',d:{grass:7,reed:5,flower:3,tree:3,rock:2,pond:1},nodes:{tree:6,herb:7,fiber:8,ore:7},mobs:['frog','bat','wisp'],boss:{t:'frog',n:'호수의 왕 꾸루룩',pat:['slam','summon','ring']},gh:.35,go:{silver:.08},amb:'petal',mus:1},
 {n:'달빛 숲',lv:15,it:3,g:'#71bb8a',g2:'#63ad7d',path:'#ddd2ab',d:{grass:6,tree:7,mush:4,flower:2,rock:1},nodes:{tree:9,herb:8,ore:7},mobs:['fox','wisp','bat'],boss:{t:'fox',n:'달그림자 우두머리',pat:['charge','slam','summon']},gh:.35,go:{silver:.2},amb:'firefly',mus:2},
 {n:'은빛 광산 고원',lv:23,it:3,g:'#cdb994',g2:'#dbc8a3',path:'#f1e5c6',d:{rock:7,crystal:4,grass:3,tree:1},nodes:{ore:14,herb:5},mobs:['golem','wraith'],boss:{t:'golem',n:'광산의 심장',pat:['slam','ring']},gh:.35,go:{silver:.45},amb:'dust',mus:3},
 {n:'별무덤 협곡',lv:32,it:4,g:'#e6ad8c',g2:'#efbf9f',path:'#f7e0c8',d:{rock:6,crystal:6,grass:2},nodes:{ore:12,herb:6},mobs:['drake','wraith','golem'],boss:{t:'drake',n:'떨어진 별의 수호룡',pat:['charge','ring','slam']},gh:.4,go:{silver:.45,star:.2},amb:'ember',mus:4,fin:1},
 {n:'이끼 동굴',lv:5,it:1,dun:1,g:'#6c7d74',g2:'#77897f',path:'#93a095',d:{stalag:5,mush:5,rock:4,crystal:1,torch:3},nodes:{ore:9,herb:5},mobs:['shroom','moss','bat'],boss:{t:'shroom',n:'왕포자 버섯',pat:['summon','slam']},gh:.2,go:{silver:.08},amb:'spore',mus:5},
 {n:'폐광 깊은 곳',lv:28,it:4,dun:1,g:'#625850',g2:'#6e6359',path:'#8b7f72',d:{stalag:4,rock:5,crystal:4,torch:3},nodes:{ore:14,herb:3},mobs:['spider','golem','lantern'],boss:{t:'spider',n:'수정 여왕거미',pat:['ring','summon','slam']},gh:.3,go:{silver:.5,star:.15},amb:'dust',mus:6},
 {n:'서리꽃 설원',lv:40,it:5,snow:1,g:'#eaf2f8',g2:'#dce9f4',path:'#c9dbe9',d:{pine:6,snowgrass:6,rock:3,crystal:3},nodes:{tree:6,ore:10,herb:5},mobs:['snowpup','frostslime','icegolem'],boss:{t:'icegolem',n:'서리꽃 거신',pat:['charge','ring','slam','summon']},gh:.5,go:{silver:.35,mithril:.3,star:.1},amb:'snow',mus:7,fin:2}];
const HAIRS=['#5b3a29','#f2c14e','#ff8fb1','#6aa7ff','#e9eef5','#3a3a4a'];
const RATE=[90,90,90,90,90,60,50,40,30,20,15,10,7,5,3,2,1.5,1,.5,.3];
let WS=1800,CX=WS/2,CY=WS/2;const BAGMAX=1e9,EMAX=20;/* 12/30 요청: 가방 칸 제한 없음 */
const FLAT=new Set(['grass','flower','pond','snowgrass']);
const GOALS=[
 {t:'이끼방울이나 뿔토끼 5마리 사냥',ok:()=>S.total>=5,rw:{gold:50}},
 {t:'반짝이는 나무·풀·광석 옆에서 채집 3번',ok:()=>S.gat>=3,rw:{wood:2,ore:2}},
 {t:'제작 › 무기에서 원하는 무기 만들기',ok:()=>S.crafted>=1,rw:{dust:3}},
 {t:'제작 › 방어구에서 풀잎 로브 만들어 입기',ok:()=>S.eq.body,rw:{leather:2}},
 {t:'강화에서 무기를 +3까지 올리기',ok:()=>S.eq.weapon&&S.eq.weapon.e>=3,rw:{whet:2}},
 {t:'들판 보스 처치 (보스 게이지가 차면 등장)',ok:()=>S.bk[0]>=1,rw:{gold:300,dust:5}},
 {t:'Lv 5가 되면 지역 › 이끼 동굴 던전 도전',ok:()=>S.bk[5]>=1,rw:{pot1:3,spore:3}},
 {t:'제작할 때 첨가 재료 넣어 보기',ok:()=>S.cat>=1,rw:{dust:6}},
 {t:'Lv 8 달성 후 안개 호숫가로 이동',ok:()=>S.vis[1],rw:{gold:400}},
 {t:'무기 제작이나 방어구 제작 랭크 5',ok:()=>S.sk.wsmith.r>=5||S.sk.asmith.r>=5,rw:{ward:1}},
 {t:'제작으로 걸작 등급 장비 만들기',ok:()=>S.mw,rw:{rune:2}},
 {t:'무기를 +7까지 강화하기',ok:()=>S.eq.weapon&&S.eq.weapon.e>=7,rw:{whet2:2}},
 {t:'세트 장비 2부위를 함께 착용',ok:()=>activeSets().some(s=>s.n>=2),rw:{gold:1200}},
 {t:'Lv 15 달성 후 달빛 숲으로',ok:()=>S.vis[2],rw:{gold:1500}},
 {t:'은빛 광산 고원까지 가기',ok:()=>S.vis[3],rw:{gold:4000,ward:2}},
 {t:'아무 장비나 +10 강화하기',ok:()=>SLOTS.some(([k])=>S.eq[k]&&S.eq[k].e>=10),rw:{whet3:1}},
 {t:'폐광 깊은 곳의 여왕거미 처치',ok:()=>S.bk[6]>=1,rw:{gold:8000,rune3:1}},
 {t:'별무덤 협곡의 수호룡 처치',ok:()=>S.bk[4]>=1,rw:{gold:20000}},
 {t:'서리꽃 설원의 거신 처치',ok:()=>S.bk[7]>=1,rw:{gold:50000,whet3:3}}];
/* ---------- 외형 ---------- */
const LOOK={hs:['짧은 머리','긴 생머리','양갈래','삐침 머리','올림 머리'],eye:['#6a4bb0','#2f81f7','#2da44e','#c2255c','#8a5a34','#e8590c'],skin:['#ffe4cc','#f6d2b2','#e0b08a','#b9805a'],cloth:['#7fb2ff','#ff8fa3','#8fd68a','#ffcf6b','#b48cff','#f2f2f2']};
/* ---------- 마을 사람 ---------- */
const NPCS=[
 {k:'runa',n:'별샘지기 루네',dx:-70,dy:-85,lk:{hs:1,hair:'#e9eef5',eye:'#2f81f7',skin:'#ffe4cc',cloth:'#b48cff',look:'silk',head:'hood'},prop:'staff',hi:'별조각이 떨어진 뒤로 몬스터들이 깨어났어요. 도와주실래요?'},
 {k:'dorna',n:'공방장 도르나',dx:120,dy:95,lk:{hs:3,hair:'#ff8a3d',eye:'#8a5a34',skin:'#e0b08a',cloth:'#c98b55',look:'leather'},prop:'hammer',hi:'좋은 장비는 좋은 손에서 나오지. 한번 만들어 볼 텐가?'},
 {k:'miru',n:'약초상 미루',dx:-135,dy:95,lk:{hs:2,hair:'#8fd68a',eye:'#2da44e',skin:'#ffe4cc',cloth:'#9ee07a',look:'robe',head:'leaf'},prop:'basket',hi:'반짝이는 풀숲에서 약초를 캘 수 있어요!'},
 {k:'kael',n:'경비대장 카엘',dx:95,dy:-75,lk:{hs:0,hair:'#3a3a4a',eye:'#c2255c',skin:'#f6d2b2',cloth:'#dfe5ee',look:'plate',head:'helm'},prop:'spear',hi:'마을 밖 몬스터 수를 줄여 주면 보상하지.'}];
const NPCN=Object.fromEntries(NPCS.map(n=>[n.k,n]));
const QS=[
 {id:'s1',npc:'runa',t:'떨어진 별의 흔적',d:'들판의 이끼방울이 별조각 기운에 깨어났어요. 8마리만 진정시켜 주세요.',g:{kill:'moss',n:8},rw:{gold:80,exp:60,dust:3}},
 {id:'s2',npc:'runa',t:'공방의 문을 두드리다',d:'지금 장비로는 위험해요. 공방에서 무기를 하나 만들어 보세요.',g:{craftW:1},rw:{gold:100,exp:80,wood:3}},
 {id:'s3',npc:'runa',t:'들판의 주인',d:'별조각을 삼킨 대왕 이끼방울이 나타났대요. 몬스터를 잡다 보면 모습을 드러낼 거예요.',g:{boss:0},rw:{gold:300,exp:300,dust:6}},
 {id:'s4',npc:'runa',lv:5,t:'동굴 속 포자',d:'이끼 동굴 깊은 곳에서 커다란 버섯이 별빛을 먹고 있어요.',g:{boss:5},rw:{gold:600,exp:600,spore:4,pot1:3}},
 {id:'s5',npc:'runa',lv:8,t:'안개 너머',d:'안개 호숫가의 왕 꾸루룩이 별조각을 품고 있대요.',g:{boss:1},rw:{gold:1500,exp:1500,ward:1}},
 {id:'s6',npc:'runa',lv:15,t:'달빛 아래 그림자',d:'달빛 숲의 우두머리 여우가 별조각을 지키고 있어요.',g:{boss:2},rw:{gold:4000,exp:4000,rune:2}},
 {id:'s7',npc:'runa',lv:23,t:'은빛 고원의 심장',d:'광산 고원의 골렘들이 별조각 하나를 둘러싸고 있어요.',g:{boss:3},rw:{gold:8000,exp:9000,whet2:2}},
 {id:'s8',npc:'runa',lv:28,t:'수정 여왕',d:'폐광 깊은 곳 여왕거미 둥지에 큰 별조각이 있대요.',g:{boss:6},rw:{gold:15000,exp:16000,rune3:1}},
 {id:'s9',npc:'runa',lv:32,t:'떨어진 별의 수호룡',d:'별무덤 협곡에서 수호룡이 깨어났어요.',g:{boss:4},rw:{gold:30000,exp:30000,whet3:2}},
 {id:'s10',npc:'runa',lv:40,t:'서리꽃의 거신',d:'마지막 별조각은 서리꽃 설원의 거신이 품고 있어요.',g:{boss:7},rw:{gold:80000,exp:80000,whet3:3,ward:3}},
 {id:'d1',npc:'dorna',t:'첫 망치질',d:'방어구를 하나 만들어 와. 가열, 망치질, 담금질 순서야.',g:{craftA:1},rw:{gold:120,leather:2}},
 {id:'d2',npc:'dorna',t:'강화의 맛',d:'아무 장비나 +5까지 강화해서 차고 와.',g:{enh:5},rw:{whet:3,dust:5}},
 {id:'d3',npc:'dorna',t:'첨가 재료의 비밀',d:'첨가 재료를 넣어서 하나 만들어 봐.',g:{cat:1},rw:{gold:400,star:1}},
 {id:'d4',npc:'dorna',lv:6,t:'장인의 증표',d:'걸작 등급 장비를 만들어 오면 인정해 주지.',g:{grade:3},rw:{gold:2000,whet2:2}},
 {id:'d5',npc:'dorna',lv:10,t:'세트의 힘',d:'같은 세트 장비 2부위를 입고 와.',g:{set:2},rw:{gold:3000,ward:2}},
 {id:'d6',npc:'dorna',lv:15,t:'초월의 문턱',d:'장비 하나를 +12까지 끌어올려 봐.',g:{enh:12},rw:{whet3:2,star:3}},
 {id:'m1',npc:'miru',t:'약초 바구니',d:'들풀 약초 6개를 가져다 주세요.',g:{give:'herb',n:6},rw:{pot1:3,gold:60}},
 {id:'m2',npc:'miru',t:'물약 연습',d:'회복 물약을 만들어서 3개 가져와 주세요.',g:{givec:'pot1',n:3},rw:{gold:200,jelly:3}},
 {id:'m3',npc:'miru',lv:5,t:'포자 모으기',d:'이끼 동굴 버섯꼬마의 포자 가루 5개가 필요해요.',g:{give:'spore',n:5},rw:{luck:2,gold:300}},
 {id:'m4',npc:'miru',lv:8,t:'달빛 약초',d:'달빛 약초 6개를 구해 주세요.',g:{give:'glowherb',n:6},rw:{pot2:3,gold:800}},
 {id:'m5',npc:'miru',lv:8,t:'수호의 기름',d:'수호의 기름을 하나 만들어 보여 주세요.',g:{givec:'ward',n:1},rw:{elix:3,gold:1500}}];
const QN=Object.fromEntries(QS.map(q=>[q.id,q]));

/* ================= 탑 101층 · 세계관 · 몬스터 변종 체계 =================
 세계관: 가상현실 게임 '별빛 공방 온라인'의 비공개 시험 서버.
 정식 오픈을 앞두고 운영 AI '회색 감독관'이 고장 나, 플레이어가 만든 장비와 설계도를 '녹'으로 지워 버리기 시작했다.
 생산 시험 참가자인 주인공은 1층 공방에서 망치를 잡고, 층마다 꺼진 '별의 모루'를 다시 지펴 지워진 설계도를 되살리며
 101층 꼭대기의 서버 심장부 '첫 모루'로 올라간다. 광석을 사들여 시장을 쥐려는 상회 '흑철 연합'이 감독관과 손잡고 앞을 막는다.
*/
const BANDS=[
 {a:1,b:10,n:'바람의 초원대',d:'초원·호수·숲·광산을 지나며 장인의 기본을 익히는 구역'},
 {a:11,b:20,n:'산호 해안대',d:'바다 동굴과 해적 요새, 진주·산호 광석'},
 {a:21,b:30,n:'태엽 도시대',d:'기계 골렘과 태엽 장치, 정밀 제작의 구역'},
 {a:31,b:40,n:'버섯 지하대',d:'빛나는 버섯 숲과 지하 왕국, 포자 연금술'},
 {a:41,b:50,n:'하늘 군도대',d:'떠 있는 섬과 바람 정령, 비행 탈것'},
 {a:51,b:60,n:'잿빛 황무지대',d:'녹이 번진 땅, 흑철 연합의 본거지'},
 {a:61,b:70,n:'수정 사원대',d:'수정 미궁과 각인 마법, 룬 장인의 구역'},
 {a:71,b:80,n:'용의 산맥대',d:'용과 용암, 전설 금속의 산지'},
 {a:81,b:90,n:'별그림자 경계대',d:'세계 데이터가 무너진 경계, 뒤집힌 지형'},
 {a:91,b:100,n:'천공 대장간대',d:'옛 명장들이 남긴 거대 대장간 유적'},
 {a:101,b:101,n:'첫 모루',d:'서버 심장부. 회색 감독관과의 마지막 담금질'}];
/* 몬스터 변종 등급: 그림은 기본형을 쓰고 이름·색·능력치·패턴을 바꿔 101층까지 겹치지 않게 채운다 */
const MTIER=[{k:'n',n:'',m:1},{k:'v',n:'변종',m:1.25,c:'#7ee0ff'},{k:'a',n:'고대',m:1.6,c:'#ffb35c'},{k:'c',n:'타락한',m:2.1,c:'#c36bff'},{k:'s',n:'별빛',m:2.8,c:'#ffe066'}];
function MV(k,base,n,hue,o={}){const b=MOBS[base];MOBS[k]=Object.assign({},b,{n,art:b.art||base,hue,sat:o.sat||1,bri:o.bri||1,col:o.col||b.col},o.st?{hp:b.hp*o.st,atk:b.atk*o.st}:{},o.drop?{drop:o.drop}:{},o.rng?{rng:o.rng}:{})}
MV('sbunny','bunny','사막 뿔토끼',25,{sat:.8,bri:1.05,drop:[['leather',.5],['rubyore',.12]]});
MV('poisfrog','frog','독늪 두꺼비',70,{sat:1.3,drop:[['jelly',.5],['herb',.3]]});
MV('thornshroom','shroom','가시 버섯',95,{sat:1.1,drop:[['spore',.6],['fiber',.3]]});
MV('mosqbat','bat','늪 모기박쥐',60,{sat:1.2,drop:[['feather',.5],['jelly',.2]]});
MV('swampwisp','wisp','늪 도깨비불',100,{rng:{c:'#b6ff9a'}});
MV('toxmoss','moss','독 이끼방울',-40,{sat:1.4,drop:[['jelly',.6],['glowherb',.08]]});
MV('rootspider','spider','고목 왕거미',-70,{sat:.7,drop:[['silk',.6],['wood',.4]]});
MV('treant','golem','이끼 나무정령',70,{sat:.9,drop:[['wood',.8],['glowherb',.15]]});
MV('lakeslug','moss','수로 물방울',170,{drop:[['jelly',.6],['bluestone',.2]]});
MV('sandgolem','golem','사암 골렘',-15,{sat:1.2,bri:1.1,drop:[['ore',.6],['gold',.15]]});
MV('mirage','lantern','신기루 불꽃',-20,{rng:{c:'#ffe7a0'}});
MV('templeghost','wraith','신전 수호령',35,{sat:1.6,rng:{c:'#ffe9a8'}});
MV('goldguard','golem','황금 수호상',20,{sat:1.8,bri:1.2,drop:[['gold',.4],['ore',.5]]});
MV('scorpider','spider','전갈 거미',-120,{sat:1.2,drop:[['silk',.4],['obsidian',.12]]});
MV('babystar','drake','새끼 별룡',40,{sat:1.2,drop:[['scale',.5],['star',.15]]});
MV('lavagolem','golem','용암 골렘',-30,{sat:2,bri:.95,drop:[['darkiron',.4],['obsidian',.15]]});
MV('firelizard','drake','화염 도마뱀',-15,{sat:1.5,drop:[['scale',.5],['rubyore',.15]]});
MV('embergob','lantern','잿불 도깨비',-30,{sat:1.5,rng:{c:'#ff8a5c'}});
MV('ironghost','wraith','불꽃 대장장이 망령',-20,{sat:2,rng:{c:'#ffb08a'},drop:[['cloth',.5],['darkiron',.2]]});
MV('lavaspider','spider','용암 거미',-90,{sat:1.8,drop:[['silk',.4],['obsidian',.2]]});
MV('icewisp','wisp','서리 혼불',20,{rng:{c:'#e6f7ff',slow:1}});
MV('crystspider','spider','얼음 수정거미',-150,{sat:.6,bri:1.25,rng:{c:'#dff4ff',slow:1},drop:[['silk',.4],['iceore',.2]]});
MV('cloudbat','bat','구름 박쥐',170,{sat:.5,bri:1.3,drop:[['feather',.7],['moonstone',.1]]});
MV('skyfox','fox','하늘여우',150,{sat:.9,bri:1.2,drop:[['fur',.5],['moonstone',.12]]});
MV('starspirit','wisp','별빛 정령',-150,{rng:{c:'#fff2a8'},drop:[['essence',.5],['star',.1]]});
MV('rustgolem','golem','녹슨 기계 골렘',-5,{sat:.5,bri:.85,drop:[['darkiron',.4],['steel',.15]]});
MV('nullghost','wraith','지워진 데이터 망령',180,{sat:.3,rng:{c:'#cfd3ff'},drop:[['cloth',.4],['crystalore',.12]]});
MV('rustdrake','drake','녹슨 용',-10,{sat:.4,bri:.85,drop:[['scale',.5],['starsteel',.05]]});
/* 새 지역 (기존 0~7은 저장 호환을 위해 그대로 두고 8~19를 덧붙임) */
ZONES.push(
 {n:'물방울 수로',tc:['#7fc8ff',.35],tf:'hue-rotate(150deg) saturate(.8) brightness(1.05)',lv:11,it:2,dun:1,g:'#5f8fa0',g2:'#6b9bab',path:'#9cc0c9',d:{stalag:3,rock:4,crystal:2,torch:3,mush:2},nodes:{ore:8,herb:4},mobs:['lakeslug','bat','frog'],boss:{t:'frog',n:'수로의 주인 큰입',pat:['slam','summon','ring']},gh:.25,go:{bluestone:.2,silver:.08},amb:'spore',mb:1},
 {n:'고목 뿌리굴',tc:['#a8c47e',.3],tf:'hue-rotate(40deg) saturate(.9) brightness(.9)',lv:18,it:3,dun:1,g:'#5e6f4e',g2:'#68795a',path:'#8f9a74',d:{stalag:3,mush:6,rock:3,torch:3,tree:1},nodes:{tree:6,herb:7,ore:4},mobs:['rootspider','treant','shroom'],boss:{t:'treant',n:'천년 고목의 정령',pat:['summon','slam','ring']},gh:.3,go:{silver:.15},amb:'spore',mb:2},
 {n:'가시덤불 늪',tk:'tgrass',tf:'hue-rotate(25deg) saturate(.65) brightness(.82)',lv:20,it:3,g:'#7a9a62',g2:'#86a66c',path:'#b8b088',d:{reed:6,bush:5,mush:3,tree:3,pond:2,grass:4},nodes:{tree:6,herb:9,fiber:7,ore:4},mobs:['poisfrog','thornshroom','mosqbat'],boss:{t:'poisfrog',n:'가시왕 두꺼비',pat:['slam','summon','ring']},gh:.4,go:{silver:.15},amb:'spore',mb:1},
 {n:'늪지 마녀굴',tc:['#8fb070',.4],tf:'hue-rotate(70deg) saturate(.7) brightness(.8)',lv:24,it:3,dun:1,g:'#4f5f55',g2:'#59695e',path:'#7d8a7c',d:{stalag:4,mush:5,rock:3,torch:3,crystal:1},nodes:{ore:7,herb:6},mobs:['swampwisp','toxmoss','rootspider'],boss:{t:'wraith',n:'늪의 혼령 군주',pat:['ring','summon','charge']},gh:.3,go:{silver:.2,darkiron:.1},amb:'spore',mb:2},
 {n:'붉은 모래 언덕',tk:'tdirt',tf:'hue-rotate(-12deg) saturate(1.5) brightness(1.15)',lv:31,it:4,g:'#e8c48c',g2:'#f0cf9a',path:'#f6e2bc',d:{rock:6,crystal:2,grass:1,bush:2},nodes:{ore:12,herb:3,fiber:3},mobs:['sbunny','sandgolem','mirage'],boss:{t:'sandgolem',n:'모래폭풍 거대 골렘',pat:['slam','ring','charge']},gh:.4,go:{gold:.2,rubyore:.12},amb:'dust',mb:3},
 {n:'잊힌 태양 신전',tc:['#ffd28a',.3],tk:'tdirt',tf:'saturate(1.2) brightness(.8)',lv:34,it:4,dun:1,g:'#9c8460',g2:'#a88f6a',path:'#cdb98f',d:{rock:5,crystal:4,torch:5,stalag:1},nodes:{ore:10,herb:3},mobs:['templeghost','goldguard','scorpider'],boss:{t:'goldguard',n:'태양 신전의 파수꾼',pat:['charge','ring','slam','summon']},gh:.35,go:{gold:.3,rubyore:.15},amb:'ember',mb:2},
 {n:'떨어진 별의 둥지',tc:['#a58cff',.4],tf:'hue-rotate(240deg) saturate(.9) brightness(.95)',lv:39,it:4,dun:1,g:'#6b5a6e',g2:'#76657a',path:'#a493a6',d:{crystal:7,rock:4,torch:3},nodes:{ore:12,herb:3},mobs:['babystar','lantern','wraith'],boss:{t:'drake',n:'별둥지의 어미룡',pat:['charge','ring','slam','summon']},gh:.4,go:{star:.25,moonstone:.15},amb:'ember',mb:2},
 {n:'잿불 화산 기슭',tc:['#ff8a5c',.25],tk:'tdirt',tf:'hue-rotate(-25deg) saturate(.9) brightness(.62)',lv:41,it:5,g:'#9a6f5e',g2:'#a77a68',path:'#c9a38e',d:{rock:7,crystal:3,torch:3},nodes:{ore:14,herb:3},mobs:['lavagolem','firelizard','embergob'],boss:{t:'lavagolem',n:'화산의 분노 거인',pat:['slam','ring','charge','summon']},gh:.45,go:{darkiron:.25,obsidian:.15,rubyore:.1},amb:'ember',mb:3},
 {n:'용암 대장간 유적',tc:['#ff6a3c',.5],tf:'hue-rotate(-30deg) saturate(1.6) brightness(.7)',lv:44,it:5,dun:1,g:'#5a3e38',g2:'#654640',path:'#8f6a5e',d:{stalag:3,rock:4,crystal:3,torch:6},nodes:{ore:14},mobs:['ironghost','lavaspider','lavagolem'],boss:{t:'wraith',n:'첫 대장장이의 잔영',pat:['charge','ring','slam','summon']},gh:.4,go:{darkiron:.3,obsidian:.2},amb:'ember',mb:2},
 {n:'얼음 수정 미궁',tk:'tsnow',tf:'hue-rotate(10deg) saturate(1.3) brightness(.9)',lv:49,it:5,dun:1,snow:1,g:'#b9d3e6',g2:'#c6dcec',path:'#a9c4da',d:{crystal:7,rock:3,stalag:3,torch:2},nodes:{ore:12,herb:3},mobs:['icewisp','crystspider','frostslime'],boss:{t:'crystspider',n:'얼음 미궁의 여왕',pat:['ring','summon','slam','charge']},gh:.45,go:{iceore:.3,mithril:.25},amb:'snow',mb:2},
 {n:'구름 위 하늘정원',tk:'tgrass',tf:'saturate(.7) brightness(1.18)',lv:52,it:5,g:'#bfe6c8',g2:'#cdeed5',path:'#f3f0e2',d:{flower:8,grass:6,tree:3,crystal:3,pond:1},nodes:{tree:7,herb:9,fiber:7,ore:6},mobs:['cloudbat','skyfox','starspirit'],boss:{t:'skyfox',n:'천공의 여우왕',pat:['charge','summon','ring']},gh:.45,go:{moonstone:.25,crystalore:.15,star:.1},amb:'petal',mb:0},
 {n:'회색 감독관의 심장',tf:'saturate(.2) brightness(.85)',lv:56,it:5,dun:1,g:'#5b5f6b',g2:'#666a76',path:'#8d919c',d:{crystal:6,rock:4,torch:4,stalag:2},nodes:{ore:12},mobs:['rustgolem','nullghost','rustdrake'],boss:{t:'rustgolem',n:'회색 감독관의 분신',pat:['charge','ring','slam','summon']},gh:.5,go:{crystalore:.2,mithril:.25,star:.15},amb:'dust',mb:2,last:1});
/* 기존 지역의 권장 레벨을 층 순서에 맞게 다시 맞춤 */
ZONES[3].lv=26;ZONES[6].lv=29;ZONES[4].lv=36;ZONES[7].lv=46;
ZONES.forEach((z,i)=>{if(z.mb==null)z.mb=[0,1,1,3,3,2,2,3][i]||0});
/* 1~10층 */
const FLOORS=[
 {f:1,town:'풍차언덕 마을',field:0,dun:5,st:'시험 서버에 처음 접속한 날. 공방장 도르나가 "녹이 번지고 있어. 망치를 쥘 사람이 필요해"라며 첫 망치를 건넨다.'},
 {f:2,town:'물안개 나루',field:1,dun:8,st:'나루의 배들이 녹슬어 가라앉고 있다. 수로 깊은 곳에서 녹을 퍼뜨리는 무언가가 움직인다.'},
 {f:3,town:'달그늘 마을',field:2,dun:9,st:'달그늘의 엘프 장인들은 설계도를 잃어 활을 만들지 못한다. 고목 뿌리 아래 첫 번째 별의 모루가 잠들어 있다.'},
 {f:4,town:'가시울타리 마을',field:10,dun:11,st:'흑철 연합이 늪의 약초를 몽땅 사들였다. 늪지 마녀굴의 혼령 군주가 그들과 거래한 흔적이 있다.'},
 {f:5,town:'은망치 요새',field:3,dun:6,st:'광부 길드가 흑철 연합에 광산을 넘기기 직전이다. 폐광의 수정 여왕을 쓰러뜨리면 광맥이 다시 열린다.'},
 {f:6,town:'모래시계 오아시스',field:12,dun:13,st:'사막의 신전에는 옛 명장이 남긴 황금 설계도가 있다는 소문. 파수꾼이 아직 그것을 지키고 있다.'},
 {f:7,town:'별무덤 기지',field:4,dun:14,st:'별조각이 떨어진 협곡. 별철을 녹이려면 어미룡의 숨결을 품은 비늘이 필요하다.'},
 {f:8,town:'잿불 대장간촌',field:15,dun:16,st:'화산 아래 유적은 이 세계 첫 대장장이의 공방이었다. 그의 잔영이 시험을 내린다.'},
 {f:9,town:'서리등불 마을',field:7,dun:17,st:'얼어붙은 미궁 속에 감독관이 지운 설계도의 원본이 갇혀 있다.'},
 {f:10,town:'하늘정원 도시',field:18,dun:19,st:'구름 위 정원 한가운데, 회색 감독관이 첫 분신을 내보냈다. 11층으로 가는 계단은 그 너머에 있다.'}];
const FLOOR_OF={};function regFloors(){FLOORS.forEach(F=>{FLOOR_OF[F.field]=F.f;FLOOR_OF[F.dun]=F.f;ZONES[F.field].fl=F.f;ZONES[F.dun].fl=F.f;ZONES[F.field].town=F.town;ZONES[F.field].fboss=1;ZONES[F.dun].dboss=1})}regFloors();
/* 층은 바로 아래층 보스 처치 기록으로만 열린다. 예전 저장의 '가 본 층' 기록은 해금으로 치지 않는다(지금 있는 층은 그대로 머물 수 있음) */
function floorOpen(f){if(f<=1)return true;const p=FLOORS[f-2];if(p&&S.bk[p.dun])return true;const z=ZONES[S.zone];return !!(z&&z.fl===f)}
function maxFloor(){let m=1;for(const F of FLOORS)if(floorOpen(F.f))m=F.f;return m}
function bandOf(f){return BANDS.find(b=>f>=b.a&&f<=b.b)}
/* 101층 확장용 자동 층 설계 (11층 이후): 구역 테마 + 몬스터 변종 등급으로 채움 */
function planFloor(f){const b=bandOf(f),tier=MTIER[Math.min(4,Math.floor((f-1)/20))];return{f,band:b.n,tier:tier.n||'일반',lv:Math.round(1+f*5.4),town:`${b.n} ${f}층 거점`}}
/* 보스 처치 · 층 돌파 · 이야기 카드 */
function floorBossKill(m,z){const F=FLOORS.find(x=>x.f===z.fl);if(!F)return;S.flags=S.flags||{};if(Math.random()<(z.dun?.85:.6)){const u=bossUnique(m,z);if(u){loot.push({x:m.x,y:m.y,it:u,t:0});setTimeout(()=>toast(`보스 전용 아이템 · ${u.nm}`,'#ff7ad9'),300)}}
 if(z.dboss){if(Math.random()<.5)loot.push({x:m.x+rand(-30,30),y:m.y+rand(-20,20),it:genDrop(m.lv+4,true),t:0});
  const k=(Math.random()<.5?'ori':'er')+(F.f>=6?3:2);S.con[k]=(S.con[k]||0)+1+Math.floor(F.f/4);
  if(S.bk[F.dun]===1){S.flags.fl=Math.max(S.flags.fl||1,F.f+1);setTimeout(()=>{const N=FLOORS[F.f];storyCard(`${F.f}층 돌파`,N?`${F.town}의 별의 모루가 다시 타올랐어요. ${N.f}층 ${N.town}(으)로 가는 계단이 열렸어요. 탑 지도에서 이동할 수 있어요.`:F.f>=101?'회색 감독관이 무너지고 첫 모루가 다시 타올랐어요. 당신이 이 탑의 새 명장이에요.':'다음 층은 곧 열려요. 지금은 심층과 강화로 더 강해질 수 있어요.')},900)}}
 else{S.flags['fb'+F.f]=(S.flags['fb'+F.f]||0)+1}}
/* 1/1 요청: 던전 입장 안내창 — 크고 또렷하게, 닫기 단추는 크게 */
function dunCard(i){const z=ZONES[i];if(!z||!WMAP)return;const F=z.fl&&FLOORS[z.fl-1];let d=document.getElementById('dunIn');if(!d){d=document.createElement('div');d.id='dunIn';document.body.appendChild(d);d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-dx]')){d.className='';document.body.classList.remove('sbusy')}})}
 const BT=typeof BTH!=='undefined'&&BTH[z.th]||null,col=(BT&&(BT.c||BT.col))||'#ffd34a';const rows=[['🏰',`방 ${WMAP.rooms.length}개 · 가장 안쪽 보스방의 층 보스를 쓰러뜨리면 다음 층 계단이 열려요`],['🚪','중간 보스 방과 보스방은 문 앞에서 「문 열기」를 눌러요'],['🎁','정예·중간 보스 방을 정리하면 보상 상자가 나와요'],['🗝','잠긴 보물방은 갈림길 깊은 곳 상자의 열쇠로 열어요'],['⚠','바닥의 붉은 원(함정)은 피하세요'],['🗺','미니맵을 누르면 전체 지도 · 가 본 야영지로 순간이동']];
 const tr=z.tr&&typeof trLine==='function'?trLine(z):'';
 d.innerHTML=`<div class="dibox" style="--tc:${col}"><button class="dix" data-dx aria-label="닫기">✕</button><div class="dirib">${z.fl?z.fl+'층 ':''}던전${F&&F.town?' · '+esc(F.town):''}</div><h2>${esc(z.n)}</h2>${z.boss?`<div class="diboss">층 보스 <b>${esc(z.boss.n)}</b> · 권장 Lv ${z.lv||'?'}</div>`:''}${tr?`<div class="ditr">몬스터 특색: ${esc(tr)}</div>`:''}<ul>${rows.map(([ic,t])=>`<li><i>${ic}</i><span>${esc(t)}</span></li>`).join('')}</ul><button class="dibtn" data-dx>모험 시작</button></div>`;
 d.className='on';document.body.classList.add('sbusy')}
function storyCard(t,txt){let d=document.getElementById('story');if(!d){d=document.createElement('div');d.id='story';document.body.appendChild(d);d.addEventListener('click',()=>{d.className='';document.body.classList.remove('sbusy')})}
 d.innerHTML=`<b>${esc(t)}</b><p>${esc(txt)}</p><span>눌러서 닫기</span>`;d.className='on';document.body.classList.add('sbusy');clearTimeout(d._t);d._t=setTimeout(()=>{d.className='';document.body.classList.remove('sbusy')},9000)}
/* 1/1 요청: 장소에 들어갈 때 위에 뜨는 안내를 '장식 배너'로 — 금장 테두리·리본·큰 이름·층과 구역·테마 색, 부드럽게 나타났다 사라짐 */
const PBANDC=['#7fd36b','#4fc3e8','#e0a84a','#a98bff','#ff7a4a','#7ee0c8','#ff8fc8','#d4d9ff','#ffcf4a','#ff5c7a','#c9f0ff'];
function placeCol(z){const BT=typeof BTH!=='undefined'&&BTH[z.th];if(BT&&(BT.c||BT.col))return Array.isArray(BT.c)?BT.c[0]:(BT.c||BT.col);const F=z.fl&&FLOORS[z.fl-1],bi=F?BANDS.indexOf(bandOf(F.f)):0;return PBANDC[Math.max(0,bi)%PBANDC.length]}
let PBQ=null;
function placeBan(o){if(typeof PAN!=='undefined'&&PAN&&!o.big){return}let d=document.getElementById('pban');if(!d){d=document.createElement('div');d.id='pban';document.body.appendChild(d);d.addEventListener('click',()=>pbanHide())}
 if(o.dun&&!o.q){PBQ={o,seen:0,t:Date.now()};return}
 d.style.setProperty('--tc',o.col||'#ffd34a');
 d.innerHTML=`<div class="pbf"><i class="pc tl"></i><i class="pc tr"></i><i class="pc bl"></i><i class="pc br"></i><div class="prb"><span>${esc(o.rib)}</span></div><div class="pnm">${esc(o.nm)}</div>${o.sub?`<div class="psub">${esc(o.sub)}</div>`:''}<div class="pdv"><i></i><b>◆</b><i></i></div>${o.st?`<p class="pst">${esc(o.st)}</p>`:''}${(o.chips||[]).length?`<div class="pch">${o.chips.map(c=>`<span>${esc(c)}</span>`).join('')}</div>`:''}${o.big?'<em>눌러서 닫기</em>':''}<div class="psh"></div></div>`;
 d.className='';void d.offsetWidth;d.className='on'+(o.big?' big':'');if(o.big)document.body.classList.add('sbusy');clearTimeout(d._t);d._t=setTimeout(pbanHide,o.big?9000:3800)}
function pbanHide(){const d=document.getElementById('pban');if(!d||!d.classList.contains('on'))return;d.classList.add('out');document.body.classList.remove('sbusy');clearTimeout(d._t);setTimeout(()=>{d.className=''},520)}
function floorEnter(i){const z=ZONES[i];if(!z.fl)return;const F=FLOORS[z.fl-1];S.flags=S.flags||{};S.flags.fl=Math.max(S.flags.fl||1,z.fl);
 const bd=bandOf(F.f),first=!S.flags['st'+z.fl]&&!z.dun;if(first)S.flags['st'+z.fl]=1;
 const chips=[];if(F.pk&&!z.dun)chips.push(`${TPK[F.pk].ic} ${TPK[F.pk].n} · ${TPK[F.pk].d}`);if(z.tr&&typeof trLine==='function')chips.push(`몬스터 특색 · ${trLine(z)}`);
 const o={rib:`제 ${z.fl} 층${bd?' · '+bd.n:''}`,nm:z.dun?z.n:F.town,sub:z.dun?`던전 · 층 보스 ${z.boss?z.boss.n:''} · 권장 Lv ${z.lv}`:`${z.n} · 권장 Lv ${z.lv}`,col:placeCol(z),chips:first?chips:chips.slice(0,1),st:first?F.st:'',big:first,dun:!!z.dun};
 setTimeout(()=>placeBan(o),first?500:350)}
setInterval(()=>{if(PBQ){const di=document.getElementById('dunIn'),on=di&&di.classList.contains('on');if(on)PBQ.seen=1;if((PBQ.seen&&!on)||(!PBQ.seen&&Date.now()-PBQ.t>2500)){const o=PBQ.o;o.q=1;PBQ=null;setTimeout(()=>placeBan(o),250)}}},200);
/* 메인 스토리 퀘스트: 층마다 필드 보스 → 층 보스 */
function buildMain(){for(let i=QS.length-1;i>=0;i--)if(/^(s([3-9]|10)|f\d+[ab])$/.test(QS[i].id))QS.splice(i,1);
{const chain=[];for(const F of FLOORS){const fz=ZONES[F.field],dz=ZONES[F.dun];
 chain.push({id:'f'+F.f+'a',npc:'runa',lv:Math.max(1,fz.lv-2),fl:F.f,main:1,t:`${F.f}층 · ${fz.boss.n}`,d:`${F.town} 밖 ${fz.n}에 필드 보스가 나타났어요. 몬스터를 잡다 보면 모습을 드러내요.`,g:{boss:F.field},rw:{gold:Math.round(80*Math.pow(F.f,2.1)),exp:Math.round(70*Math.pow(F.f,2.2)),dust:2+F.f}});
 chain.push({id:'f'+F.f+'b',npc:'runa',lv:Math.max(1,dz.lv-2),fl:F.f,main:1,t:`${F.f}층 돌파 · ${dz.boss.n}`,d:`${dz.n} 가장 깊은 곳의 층 보스를 쓰러뜨리면 별의 모루가 다시 타오르고 ${F.f+1}층 계단이 열려요.`,g:{boss:F.dun},rw:{gold:Math.round(160*Math.pow(F.f,2.1)),exp:Math.round(150*Math.pow(F.f,2.2)),ori2:1+Math.floor(F.f/3),er2:1+Math.floor(F.f/3)}})}
 QS.splice(2,0,...chain);for(const q of QS)QN[q.id]=q}}
buildMain();

const MUSIC_SRCS=['./assets/music/bgm0.mp3','./assets/music/bgm1.mp3','./assets/music/bgm2.mp3','./assets/music/bgm3.mp3','./assets/music/th_batcave.mp3','./assets/music/th_rootwood.mp3','./assets/music/th_coral.mp3','./assets/music/th_clock.mp3','./assets/music/th_fungus.mp3','./assets/music/th_ash.mp3','./assets/music/th_crystal.mp3','./assets/music/th_dragon.mp3','./assets/music/th_void.mp3','./assets/music/th_forge.mp3'];
/* 12/31 요청: 테마마다 다른 배경 음악 */const THMI={batcave:4,rootwood:5,coral:6,clock:7,fungus:8,ash:9,crystal:10,dragon:11,void:12,forge:13};

/* ---------- 소리 (모두 직접 합성) ---------- */
const SND={c:null,m:null,fx:null,mu:null,nb:null,mode:0,last:{},zone:-1,seq:null,step:0,next:0,heat:null};
function au(){if(typeof MUS!=='undefined'&&MUS.el&&MUS.cur===-2){MUS.ra=0}if(SND.c){if(SND.c.state==='suspended')SND.c.resume().catch(()=>{});return SND.c}
 try{const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;const c=new C();SND.c=c;SND.m=c.createGain();SND.m.gain.value=.9;SND.m.connect(c.destination);
  SND.fx=c.createGain();SND.fx.gain.value=.5;SND.fx.connect(SND.m);SND.mu=c.createGain();SND.mu.gain.value=.112;SND.mu.connect(SND.m);
  const len=c.sampleRate;const b=c.createBuffer(1,len,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<len;i++)d[i]=Math.random()*2-1;SND.nb=b;applySnd();sampLoad()}catch(e){SND.c=null}return SND.c}
function applySnd(){if(!SND.c)return;const t=SND.c.currentTime;SND.fx.gain.setTargetAtTime(SND.mode<2?.5:0,t,.05);SND.mu.gain.setTargetAtTime(SND.mode===0?.112:0,t,.2)}
function tone(f,d,o={}){const c=SND.c;if(!c||SND.mode>=2)return;const t=c.currentTime+(o.at||0);const os=c.createOscillator(),g=c.createGain();os.type=o.w||'sine';os.frequency.setValueAtTime(f,t);if(o.to)os.frequency.exponentialRampToValueAtTime(Math.max(20,o.to),t+d);
 const v=o.v??.3,a=o.a??.005;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0008,t+d);os.connect(g);
 if(o.lp){const fl=c.createBiquadFilter();fl.type='lowpass';fl.frequency.value=o.lp;g.connect(fl);fl.connect(o.dst||SND.fx)}else g.connect(o.dst||SND.fx);os.start(t);os.stop(t+d+.05)}
function noise(d,o={}){const c=SND.c;if(!c||SND.mode>=2)return;const t=c.currentTime+(o.at||0);const s=c.createBufferSource();s.buffer=SND.nb;s.loop=true;const f=c.createBiquadFilter();f.type=o.ft||'bandpass';f.frequency.setValueAtTime(o.f||1000,t);if(o.to)f.frequency.exponentialRampToValueAtTime(o.to,t+d);f.Q.value=o.q||1;
 const g=c.createGain(),v=o.v??.3;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+(o.a||.005));g.gain.exponentialRampToValueAtTime(.0008,t+d);s.connect(f);f.connect(g);g.connect(o.dst||SND.fx);s.start(t,Math.random()*.5);s.stop(t+d+.05)}
/* 12/31 요청 102번: 때리는 소리·죽는 소리를 진짜 효과음으로 — 무기(칼·활·지팡이)마다, 몬스터 종류(골렘·짐승·거미·슬라임·유령·기계·새·도마뱀·버섯)마다 다르게, 매번 높낮이를 조금씩 바꿔 같은 소리가 반복되지 않게 */
const SMP={b:{},ld:0,G:{beast_d:0.82,beast_h:0.63,bow1:1.8,bow2:1.74,bug_d:1.8,bug_h:1.8,crit1:0.64,crit2:0.91,fly_d:0.7,fly_h:0.72,metal_d:1.15,metal_h:0.87,plant_d:1.8,plant_h:1.55,rept_d:0.6,rept_h:0.74,slime_d:1.8,slime_h:1.41,st1:0.91,st2:0.91,stone_d:0.76,stone_h:0.85,sw1:0.99,sw2:0.66,undead_d:1.8,undead_h:0.99},last:{},mv:new WeakMap()};
const SMPN=['sw1','sw2','bow1','bow2','st1','st2','crit1','crit2','stone_h','stone_d','beast_h','beast_d','bug_h','bug_d','slime_h','slime_d','undead_h','undead_d','metal_h','metal_d','fly_h','fly_d','rept_h','rept_d','plant_h','plant_d'];
function sampLoad(){if(SMP.ld||!SND.c)return;SMP.ld=1;for(const n of SMPN)fetch('assets/sfx/'+n+'.mp3').then(r=>r.ok?r.arrayBuffer():Promise.reject()).then(a=>new Promise((ok,no)=>SND.c.decodeAudioData(a,ok,no))).then(b=>{SMP.b[n]=b}).catch(()=>{})}
function playS(n,o={}){const c=SND.c,b=SMP.b[n];if(!c||SND.mode>=2||!b)return false;const t=performance.now();if(t-(SMP.last[n]||0)<(o.gap??40))return true;SMP.last[n]=t;
 const s=c.createBufferSource();s.buffer=b;s.playbackRate.value=(o.rate||1)*(0.92+Math.random()*.16);const g=c.createGain();g.gain.value=(o.v??.9)*(SMP.G[n]||1);s.connect(g);g.connect(SND.fx);s.start(c.currentTime+(o.at||0));return true}
const MFAM={golem:'stone',icegolem:'stone',crysent:'stone',lavaturt:'stone',gargoyle:'stone',gear:'metal',rknight:'metal',mimic:'metal',bunny:'beast',fox:'beast',snowpup:'beast',ashhound:'beast',shadecat:'beast',cloudsheep:'beast',drake:'rept',salam:'rept',wyvern:'rept',spider:'bug',beetle:'bug',scarab:'bug',crab:'bug',runemoth:'bug',bat:'fly',harpy:'fly',owl:'fly',imp:'fly',skywhale:'fly',icefairy:'fly',wisp:'undead',wraith:'undead',lantern:'undead',skel:'undead',phantom:'undead',eye:'undead',moss:'slime',frog:'slime',frostslime:'slime',voidjelly:'slime',shroom:'plant'};
const DRFAM={blob:'slime',beast:'beast',bat:'fly',golem:'stone',spider:'bug',wisp:'undead',shroom:'plant'};
const NFAM=[[/해골|유령|망령|혼불|원혼|사령|리치|좀비/,'undead'],[/거미|딱정벌레|풍뎅이|전갈|나방|집게|개미|벌레/,'bug'],[/골렘|석상|수호상|가고일|돌 /,'stone'],[/태엽|기사|미믹|갑옷|기계|인형/,'metal'],[/젤리|슬라임|방울/,'slime'],[/용$|룡|도마뱀|도롱뇽|뱀|거북|악어/,'rept'],[/박쥐|바람새|부엉이|까마귀|하피|와이번|새$/,'fly'],[/나무|버섯|덩굴|꽃잎|뿌리|씨앗|가시나무/,'plant']];
function mobFam(m){if(m._fam)return m._fam;const d=m.d||{},k=d.art||m.t,n=m.name||d.n||'';let f=null;for(const[r,x]of NFAM)if(r.test(n)){f=x;break}return m._fam=f||MFAM[k]||MFAM[m.t]||DRFAM[d.dr]||'beast'}
const SKW={fan:'bow',pierce:'bow',rapid:'bow',trap:'bow',snipe:'bow',bow:'bow',bomb:'bow',star:'staff',frostring:'staff',meteor:'staff',staff:'staff',chain:'staff'};
function hitSnd(m,cr,sk){if(!SMP.b.sw1)return false;const w=SKW[sk]||wtype();const wk=w==='bow'?'bow':w==='staff'?'st':'sw';
 playS(cr?(Math.random()<.5?'crit1':'crit2'):wk+(Math.random()<.5?1:2),{v:cr?1:.75,gap:cr?60:45});
 const t=performance.now(),lm=SMP.mv.get(m)||0;if(t-lm>(m.boss||m.mid?700:380)){SMP.mv.set(m,t);playS(mobFam(m)+'_h',{v:m.boss||m.mid?.95:.6,rate:m.boss?.78:m.mid?.86:1,gap:90,at:.02})}return true}
function killSnd(m){return playS(mobFam(m)+'_d',{v:m.boss||m.mid?1.1:.8,rate:m.boss?.75:m.mid?.85:1,gap:110})}
function sfx(k,x){if(!SND.c||SND.mode>=2)return;const n=performance.now();if(n-(SND.last[k]||0)<(x&&x.gap||35))return;SND.last[k]=n;
 switch(k){
 case'swing':noise(.13,{f:900,to:3200,q:1.2,v:.18});break;
 case'hit':tone(190,.09,{w:'square',to:90,v:.12,lp:1400});noise(.05,{ft:'highpass',f:2500,v:.12});break;
 case'crit':tone(240,.12,{w:'square',to:80,v:.15,lp:1800});tone(1180,.16,{w:'triangle',v:.12,at:.02});noise(.08,{ft:'highpass',f:3000,v:.15});break;
 case'arrow':tone(700,.1,{w:'triangle',to:260,v:.15});noise(.06,{f:2500,v:.08});break;
 case'magic':tone(520,.22,{to:1250,v:.12});tone(780,.25,{w:'triangle',to:1700,v:.07,at:.03});break;
 case'boom':noise(.45,{ft:'lowpass',f:900,to:90,v:.35});tone(90,.35,{to:40,v:.25});break;
 case'kill':tone(520,.07,{w:'square',v:.07,lp:2500});tone(780,.1,{w:'square',v:.07,lp:2500,at:.06});break;
 case'hurt':tone(230,.12,{w:'sawtooth',to:110,v:.12,lp:900});break;
 case'pick':tone(880,.07,{w:'triangle',v:.12});tone(1320,.1,{w:'triangle',v:.12,at:.06});break;
 case'door':{const k=x&&x.k||0;tone(70,1.1,{w:'sawtooth',to:45,v:.12,lp:300});noise(1,{ft:'lowpass',f:500,to:150,v:.25,a:.1});tone(110,.18,{w:'square',v:.1,lp:600});if(k===0)[0,4,7].forEach((st,i)=>tone(660*Math.pow(2,st/12),.25,{w:'triangle',v:.08,at:.9+i*.08}));if(k>=1)tone(k===2?98:147,1.4,{w:'sawtooth',v:.07,lp:900,at:.6});if(k===2)noise(.8,{ft:'lowpass',f:200,v:.3,at:.8});break}
 case'mine2':{const p=.94+Math.random()*.12;[1180,1770,2650,3900].forEach((f,i)=>tone(f*p,.22-i*.035,{w:i%2?'triangle':'square',v:.085-i*.012,lp:6000}));tone(140*p,.12,{w:'triangle',to:70,v:.2});noise(.07,{ft:'highpass',f:2600,v:.28});noise(.16,{ft:'bandpass',f:900,v:.14,at:.01});break}
 case'chop2':{const p=.92+Math.random()*.16;tone(115*p,.16,{to:62,v:.32});tone(320*p,.06,{w:'triangle',to:180,v:.14});noise(.06,{ft:'lowpass',f:1400,v:.34});noise(.12,{ft:'bandpass',f:600,v:.16,at:.015});break}
 case'herb2':{noise(.18,{ft:'bandpass',f:3200,v:.16,a:.03});noise(.1,{ft:'highpass',f:5000,v:.08,at:.05});tone(640+Math.random()*120,.08,{w:'triangle',v:.05,at:.09});break}
 case'chest':{const g=x&&x.g||0;tone(180,.22,{w:'sawtooth',to:120,v:.06,lp:700});noise(.12,{ft:'lowpass',f:600,v:.22,at:.02});setTimeout(()=>{tone(220,.08,{w:'square',v:.1,lp:1200});noise(.06,{ft:'highpass',f:2000,v:.14});[0,4,7,12,16,19].slice(0,3+g).forEach((st,i)=>tone(523*Math.pow(2,st/12),.3,{w:'triangle',v:.11,at:i*.07}));if(g>=3)tone(2093,.8,{v:.09,at:.3});if(g>=4){tone(1568,1,{w:'triangle',v:.08,at:.45});noise(.6,{ft:'highpass',f:5000,v:.08,at:.3})}},320);break}
 case'loot':[0,4,7,12].forEach((s,i)=>tone(660*Math.pow(2,s/12),.18,{w:'triangle',v:.1,at:i*.06}));break;
 case'wood':noise(.09,{ft:'lowpass',f:700,v:.3});tone(150,.1,{w:'triangle',to:90,v:.15});break;
 case'ore':tone(1250,.18,{w:'triangle',v:.12});tone(1880,.14,{v:.08,at:.01});noise(.05,{ft:'highpass',f:3500,v:.1});break;
 case'herb':noise(.18,{ft:'highpass',f:2200,v:.12,a:.03});break;
 case'clang':{const p=x&&x.p||1;[820,1312,2150,3010].forEach((f,i)=>tone(f*(.98+Math.random()*.04),.32-i*.05,{w:i%2?'triangle':'square',v:.07,lp:5000}));noise(.06,{ft:'highpass',f:3000,v:.2});if(p>=3)tone(2637,.6,{v:.12,at:.04});break}
 case'miss':tone(160,.12,{w:'square',to:110,v:.08,lp:800});break;
 case'quench':noise(.7,{ft:'highpass',f:3500,to:1800,v:.22,a:.02});break;
 case'bubble':for(let i=0;i<4;i++)tone(500+Math.random()*700,.07,{v:.08,to:900+Math.random()*600,at:i*.07});break;
 case'rune':tone(660,.4,{v:.08});tone(990,.45,{w:'triangle',v:.06,at:.05});tone(1320,.5,{v:.05,at:.1});break;
 case'charge':tone(220,.7,{to:1250,v:.1,a:.2});tone(330,.7,{w:'triangle',to:1660,v:.06,a:.2});break;
 case'succ':[0,4,7,12,16].forEach((s,i)=>tone(523*Math.pow(2,s/12),.32,{w:'triangle',v:.12,at:i*.07}));tone(2093,.8,{v:.06,at:.35});break;
 case'big':[0,4,7,12,16,19,24].forEach((s,i)=>tone(392*Math.pow(2,s/12),.4,{w:'square',v:.06,lp:3000,at:i*.06}));noise(.8,{ft:'highpass',f:6000,v:.06,at:.3});break;
 case'fail':tone(330,.45,{w:'sawtooth',to:150,v:.1,lp:1100});tone(250,.5,{w:'triangle',to:120,v:.08,at:.08});break;
 case'break':noise(.7,{ft:'highpass',f:2000,v:.25});for(let i=0;i<6;i++)tone(1800+Math.random()*2400,.12,{w:'triangle',v:.06,at:i*.04});tone(140,.6,{w:'sawtooth',to:60,v:.12,lp:600});break;
 case'lvup':[0,4,7,12,7,12,16].forEach((s,i)=>tone(392*Math.pow(2,s/12),.22,{w:'square',v:.06,lp:2600,at:i*.075}));break;
 case'rank':tone(784,.15,{w:'triangle',v:.1});tone(1175,.25,{w:'triangle',v:.1,at:.1});break;
 case'potion':for(let i=0;i<5;i++)tone(400+i*120,.09,{v:.08,to:700+i*150,at:i*.05});break;
 case'boss':tone(110,1.1,{w:'sawtooth',v:.14,lp:600,a:.15});tone(165,1.1,{w:'sawtooth',v:.1,lp:600,a:.2});break;
 case'dash':noise(.2,{f:500,to:2500,q:.8,v:.15});break;
 case'web':noise(.25,{f:1800,q:4,v:.1});break;
 case'click':tone(700,.04,{w:'triangle',v:.06});break;
 case'craft':[0,7,12].forEach((s,i)=>tone(587*Math.pow(2,s/12),.25,{w:'triangle',v:.1,at:i*.08}));break;
 case'legend':[0,4,7,11,12,16,19,23,24].forEach((s,i)=>tone(440*Math.pow(2,s/12),.5,{w:'triangle',v:.09,at:i*.07}));tone(55,1.4,{w:'sawtooth',v:.08,lp:400});break;
 }}
function heatSnd(on){const c=SND.c;if(!c||SND.mode>=2){return}if(on&&!SND.heat){const s=c.createBufferSource();s.buffer=SND.nb;s.loop=true;const f=c.createBiquadFilter();f.type='lowpass';f.frequency.value=500;const g=c.createGain();g.gain.value=0;g.gain.setTargetAtTime(.25,c.currentTime,.1);s.connect(f);f.connect(g);g.connect(SND.fx);s.start();SND.heat={s,f,g}}
 else if(!on&&SND.heat){const h=SND.heat;h.g.gain.setTargetAtTime(0,c.currentTime,.05);setTimeout(()=>{try{h.s.stop()}catch(_){}},300);SND.heat=null}}
function heatLevel(v){if(SND.heat)SND.heat.f.frequency.setTargetAtTime(400+v*2200,SND.c.currentTime,.05)}
/* 배경 음악: 지역마다 다른 오리지널 선율을 규칙으로 만들어 연주 */
function makeSeq(i){const r=seeded(777+i*131);const minor=[5,6].includes(i);const root=[60,62,57,55,59,57,52,64][i]||60;const sc=minor?[0,3,5,7,10]:[0,2,4,7,9];
 const prog=minor?[0,8,3,10]:i%2?[0,5,9,7]:[0,7,9,5];const bpm=[96,88,82,90,100,78,72,84][i]||90;const mel=[];let deg=5;
 for(let b=0;b<4;b++)for(let s=0;s<16;s++){const on=[0,3,6,8,11,12,14].includes(s)?r()<.82:r()<.12;if(!on){mel.push(null);continue}deg=clamp(deg+Math.round((r()-.5)*4),0,9);mel.push(root+12+Math.floor(deg/5)*12+sc[deg%5])}
 return{root,prog,mel,bpm,minor,len:64}}
function bgmTick(){if(musTick(1/60))return;const c=SND.c;if(!c||SND.mode!==0||!S)return;const bA=P&&bossActive(),zk=bA?(bA.boss?'B':'M'):MUS.win>performance.now()?'W':S.zone;if(zk==='W'){SND.zone='W';return}if(SND.zone!==zk){SND.zone=zk;SND.seq=bA?bossSeq(!!bA.boss):makeSeq(S.zone);SND.step=0;SND.next=c.currentTime+.15}
 const q=SND.seq,sp=60/q.bpm/4;if(SND.next<c.currentTime-.5)SND.next=c.currentTime+.05;
 while(SND.next<c.currentTime+.3){const st=SND.step,bar=Math.floor(st/16),s=st%16,t=SND.next-c.currentTime;const ch=q.root+q.prog[bar];
  const n=q.mel[st];if(n!=null)tone(midi(n),sp*1.8,{w:'triangle',v:.13,a:.01,at:t,dst:SND.mu});
  if(s===0||s===8)tone(midi(ch-24),sp*7,{w:'sine',v:.22,a:.02,at:t,dst:SND.mu});
  if(s===0){const third=q.minor?3:4;[0,third,7].forEach(k=>tone(midi(ch-12+k),sp*15,{w:'sine',v:.05,a:.3,at:t,dst:SND.mu}))}
  if(s%4===2)noise(.04,{ft:'highpass',f:7000,v:.025,at:t,dst:SND.mu});
  if(q.boss){if(s%4===0)tone(52,.18,{w:'sine',v:.35,a:.005,at:t,dst:SND.mu});if(s===4||s===12)noise(.12,{ft:'bandpass',f:1800,v:.09,at:t,dst:SND.mu});if(s%2===1)tone(midi(ch-12+(s%4===1?0:7)),sp*.9,{w:'sawtooth',v:.035,a:.005,lp:1400,at:t,dst:SND.mu});if(q.boss>1&&s%8===0)tone(midi(ch-24),sp*6,{w:'sawtooth',v:.07,a:.05,lp:500,at:t,dst:SND.mu})}
  SND.step=(st+1)%q.len;SND.next+=sp}}
const midi=n=>440*Math.pow(2,(n-69)/12);
/* 보스 전용 곡: 단조, 빠른 박자, 북과 낮은 금관 느낌. 중간 보스는 조금 가볍게 */
function bossSeq(big){const q=makeSeq(big?6:5);q.minor=true;q.bpm=big?156:140;q.root=big?50:52;q.prog=big?[0,1,0,-2]:[0,3,0,-2];q.boss=big?2:1;const r=seeded(big?4242:2424),sc=[0,3,5,7,8,10];q.mel=[];for(let st=0;st<64;st++){const on=st%4===0?r()<.9:st%2===0?r()<.45:r()<.15;q.mel.push(on?q.root+12+sc[Math.floor(r()*sc.length)]+(r()<.25?12:0):null)}return q}
/* 12/30 요청: 중간 보스·보스가 나오면 화면이 어두워지고 이름이 크게 뜨며, 위쪽에 체력 막대와 전용 배경음 */
function bossIntro(m,kind){try{let d=document.createElement('div');d.className='bintro'+(kind==='중간 보스'?' mid':'');const zt=ZONES[S.zone]&&ZONES[S.zone].th,BT=BTH[zt];if(BT){d.style.setProperty('--bt',BT.c[0]);d.classList.add('th')}d.innerHTML=`<div class="bw">⚠ 경고 ⚠</div><div class="bk">${esc(kind)}</div><div class="bn">${esc(m.name)}</div>`+(BT?`<div class="bl">${esc(BT.n)} · ${esc(BT.l)}</div>`:'');if(BT){setTimeout(()=>{burst(m.x,m.y,60,70,BT.c.concat('#fff'),380,{l:1.1,g:BT.g??120});thSnd(BT.s,1.6)},250);BPF.t=performance.now()}document.body.appendChild(d);setTimeout(()=>d.remove(),2600);
 const c=SND.c;if(c&&SND.mode<2){tone(55,1.6,{w:'sawtooth',v:.12,lp:300});tone(82,1.6,{w:'sawtooth',v:.08,lp:400,at:.05});[0,.45,.9].forEach(t=>tone(880,.25,{w:'square',v:.05,at:t,lp:2000}))}shake=Math.max(shake,.45)}catch(e){}}
function bossActive(){let b=null,bd=1e9;for(const m of mobs){if(m.dead||!(m.boss||m.mid))continue;const d=Math.hypot(m.x-P.x,m.y-P.y);if(d<1600&&d<bd){bd=d;b=m}}return b}
function bossBar(){let el=document.getElementById('bossHP');const b=P&&bossActive();if(!b){if(el)el.style.display='none';return}if(!el){el=document.createElement('div');el.id='bossHP';el.innerHTML='<b></b><div class="bt"><i class="lag"></i><i class="cur"></i></div><span></span>';document.body.appendChild(el)}
 el.style.display='block';el.classList.toggle('mid',!!b.mid&&!b.boss);const f=Math.max(0,b.hp/b.mhp);el.querySelector('b').textContent=b.name;el.querySelector('.cur').style.width=(f*100)+'%';b._lag=b._lag==null?f:Math.max(f,b._lag-.004);el.querySelector('.lag').style.width=(b._lag*100)+'%';el.querySelector('span').textContent=fmt(Math.ceil(b.hp))+' / '+fmt(b.mhp)}
function victoryJingle(){const c=SND.c;if(!c||SND.mode>=2)return;[0,4,7,12,16,19,24].forEach((s,i)=>tone(523*Math.pow(2,s/12),.35,{w:'triangle',v:.1,at:i*.09}));tone(131,1.2,{w:'sine',v:.15,at:.1});MUS.win=performance.now()+3500}

/* 오케스트라 배경음 (Higgsfield로 만든 곡). 파일을 못 읽으면 위의 합성 배경음으로 돌아가요 */
const MUSIC_URLS=typeof MUSIC_SRCS!=='undefined'?MUSIC_SRCS:[];const ZMUS=[0,1,1,3,3,2,2,3];
const MUS={el:null,cur:-1,ok:MUSIC_URLS.length>=4,vol:0,fail:false,win:0};
function musTick(dt){if(!MUS.ok||MUS.fail||!S)return false;if(!MUS.el){if(typeof Audio==='undefined'){MUS.fail=true;return false}MUS.el=new Audio();MUS.el.loop=true;MUS.el.preload='auto';MUS.el.playsInline=true;MUS.el.addEventListener('error',()=>{MUS.fail=true})}
 const bA=P&&bossActive();if(bA||MUS.win>performance.now()){/* 보스전: 오케스트라 곡을 줄이고 보스 전용 합성 곡으로 */if(MUS.el&&MUS.cur>=0){MUS.vol=Math.max(0,MUS.vol-dt*1.5);MUS.el.volume=MUS.vol;if(MUS.vol<=.01){MUS.el.pause();MUS.cur=-3}}return false}
 const ZZ=ZONES[S.zone],want=SND.mode===0&&SND.c?(ZZ.mb!=null?ZZ.mb:THMI[ZZ.th]!=null?THMI[ZZ.th]:ZMUS[S.zone])||0:-1,el=MUS.el;
 if(want!==MUS.cur){if(MUS.cur===-2&&performance.now()<MUS.ra)return true;if(MUS.vol>.02&&MUS.cur>=0){MUS.vol=Math.max(0,MUS.vol-dt*1.2);el.volume=MUS.vol;return true}MUS.cur=want;if(want<0){el.pause();return true}el.src=MUSIC_URLS[want];el.currentTime=0;const p=el.play();if(p&&p.catch)p.catch(()=>{MUS.cur=-2;MUS.ra=performance.now()+1500})}
 if(MUS.cur>=0){MUS.vol=Math.min(.385,MUS.vol+dt*.5);el.volume=MUS.vol}return true}

/* ---------- 상태 ---------- */
const KEY0='byeolbit_gongbang_v1',SLOT=(()=>{try{return Math.max(1,Math.min(4,+localStorage.getItem('sf_slot')||1))}catch(e){return 1}})(),KEY=SLOT>1?KEY0+'_c'+SLOT:KEY0;/* 1/1 요청 167: 캐릭터 칸 4개, 1번 칸은 예전 저장 그대로 */
let npcs=[],nearNpc=null;let S,ST,P,mobs=[],nodes=[],loot=[],projs=[],eprojs=[],fx=[],parts=[],texts=[],decor=[],patches=[],paths=[],amb=[];
let paused=true,now=0,spawnT=0,saveT=0,hudT=0,goalT=0,shake=0,hitstop=0,flash=0,flashC='#fff',bossAlive=false,hintT=25,nearNode=null,hasSave=false;
const cam={x:0,y:0};
function freshSave(){const sk={};for(const s of SK)sk[s.k]={r:1,x:0};return{name:'모험가',hair:0,lv:1,exp:0,gold:30,uid:1,zone:0,maxZ:0,kills:0,total:0,bosses:0,gat:0,crafted:0,gi:0,mw:false,cat:0,snd:0,bk:{},vis:{0:1},flags:{},eq:{weapon:null,head:null,body:null,hands:null,feet:null,ring:null,neck:null,tool:null},bag:[],mat:{wood:6,fiber:5,jelly:3,herb:4,ore:2,dust:4},con:{pot1:3,ori1:6,er1:4},sk,newb:0,look:{hs:0,hair:0,eye:0,skin:0,cloth:0},qa:{},qd:{},bounty:null,as:{},slots:[null,null,null],hid:{},deep:{},gt:480}}
function load(d){let s=d&&d.S;if(!s){try{s=JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){s=null}}
 const f=freshSave();
 if(s&&typeof s==='object'&&s.sk){S=Object.assign(f,s);S.eq=Object.assign(freshSave().eq,s.eq||{});S.mat=Object.assign({},s.mat||{});S.con=Object.assign({},s.con||{});if(!S.flags.st4){S.flags.st4=1;S.con.ori1=(S.con.ori1||0)+8;S.con.er1=(S.con.er1||0)+6}setTimeout(()=>{try{for(const it of[...Object.values(S.eq||{}),...(S.bag||[])]){if(it&&it.e>=6&&!(it.sp&&it.sp.length))spSync(it);if(it&&it.u&&it.ub==null){const mt=/^x[a-z](\d+)$/.exec(it.b);it.ub=mt?Math.max(0,+mt[1]-5):0}}recompute()}catch(e){}},0);S.bk=Object.assign({},s.bk||{});S.vis=Object.assign({},s.vis||{});S.flags=Object.assign({},s.flags||{});S.look=Object.assign({hs:0,hair:s.hair|0,eye:0,skin:0,cloth:0},s.look||{});S.qa=Object.assign({},s.qa||{});S.qd=Object.assign({},s.qd||{});S.as=Object.assign({},s.as||{});S.hid=Object.assign({},s.hid||{});S.deep=Object.assign({},s.deep||{});S.slots=Array.isArray(s.slots)?s.slots.slice(0,5):[null,null,null,null,null];while(S.slots.length<5)S.slots.push(null);
  for(const k of SK)if(!S.sk[k.k])S.sk[k.k]={r:1,x:0};if(!Array.isArray(S.bag))S.bag=[];if(s.bosses&&!s.bk)S.bk[0]=1;for(let i=0;i<=(s.maxZ|0)&&i<5;i++)S.vis[i]=1;if(!ZONES[S.zone])S.zone=0;S.flags=S.flags||{};for(const id in S.qa||{})if(!QN[id])delete S.qa[id];if(!S.flags.flm){S.flags.flm=1;let f=1;for(const k in S.vis){const z=ZONES[k];if(z&&z.fl)f=Math.max(f,z.fl)}S.flags.fl=Math.max(S.flags.fl||1,f)}return true}
 S=f;S.eq.weapon=mkItem('sw1',0);return false}
function save(){try{if(CL&&!CL.ready&&CL.loc==null)CL.loc=S.svT||0;S.svT=Date.now();localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}cloudSoon()}
/* 12/30 요청: PC와 휴대폰에서 이어서 하기. 같은 Claude 계정이면 저장이 계정에 함께 올라간다(본인만 읽고 씀).
   더 최근 저장이 계정에 있으면 덮어쓰기 전에 물어본다. 계정 저장을 못 쓰는 곳에서는 저장 코드로 옮긴다. */
var cldOk=0;var CL={db:null,id:null,st:'확인 중',t:0,busy:0,cloudT:0,asked:0};
function cloudDoc(){return CL.db&&CL.id?CL.db.doc('data/users/'+CL.id+'/'+(SLOT>1?'c'+SLOT:'main')):null}
function siteDb(){return{doc:()=>({get:async()=>{const r=await fetch('/api/save'+(SLOT>1?'?slot='+SLOT:''),{credentials:'include',cache:'no-store'});if(r.status===404)return{exists:false,metadata:{fromCache:false}};if(!r.ok)throw new Error('save '+r.status);const d=await r.json();return{exists:true,data:()=>d}},set:async o=>{const r=await fetch('/api/save'+(SLOT>1?'?slot='+SLOT:''),{method:'PUT',credentials:'include',headers:{'content-type':'application/json'},body:JSON.stringify(o)});if(!r.ok)throw new Error('save '+r.status)}})}}
async function siteInit(){CL.site=1;try{const r=await fetch('/api/me',{credentials:'include',cache:'no-store'});if(r.status===401){CL.st='구글로 로그인하면 계정 저장이 켜져요';CL.out=1;return 0}if(!r.ok){CL.st='계정 저장을 확인하지 못했어요';return 0}const u=await r.json();CL.me=u;CL.db=siteDb();CL.id=u.id;return 1}catch(e){CL.st='계정 저장을 확인하지 못했어요';return 0}}
async function cloudInit(){if(cloudOff())return;try{if(!window.claude||!window.claude.use){if(location.protocol.startsWith('http')&&/\/game\//.test(location.pathname)){if(!(await siteInit()))return}else{CL.st='이 화면에서는 계정 저장을 쓸 수 없어요';return}}else{const [db,us]=await Promise.all([window.claude.use('db'),window.claude.use('user')]);if(!db||!us){CL.st='로그인한 Claude 계정에서만 계정 저장이 돼요';return}CL.db=db;CL.id=await us.id();if(!CL.id){CL.db=null;CL.st='계정을 확인하지 못했어요';return}}
  const snap=await cloudDoc().get();if(snap.exists){const d=snap.data();CL.cloudT=d.t||0;const mine=CL.loc!=null?CL.loc:(S&&S.svT||0);CL.ready=1;if(d.t>mine+15000&&d.s){CL.st='계정에 더 최근 저장이 있어요';cloudAsk(d)}else{CL.st='계정 저장 켜짐';cloudPush(1)}}else if(!snap.metadata||!snap.metadata.fromCache){CL.ready=1;CL.st='계정 저장 켜짐';cloudPush(1)}else{CL.st='계정 저장을 확인하지 못했어요';CL.db=null}}catch(e){CL.st='계정 저장을 확인하지 못했어요';CL.db=null}}
function cloudSoon(){if(!CL||!CL.db||!CL.ready||CL.asked===1)return;const n=Date.now();if(n-CL.t>20000)cloudPush();else if(!CL.tm)CL.tm=setTimeout(()=>{CL.tm=0;cloudPush()},20000-(n-CL.t))}
async function cloudPush(force){if(!CL.db||!CL.ready||CL.busy||CL.asked===1)return;if(cloudOff())return;CL.busy=1;CL.t=Date.now();try{const js=JSON.stringify(S);if(js.length>900000){CL.st='저장이 너무 커서 계정에 못 올렸어요 · 가방을 조금 정리해 주세요'}else{await cloudDoc().set({t:S.svT||Date.now(),lv:S.lv,fl:(typeof maxFloor==='function'?maxFloor():1),nm:S.name||'',s:js});CL.cloudT=S.svT;CL.st='계정 저장 켜짐 · 방금 저장했어요'}}catch(e){CL.st='계정에 저장하지 못했어요 · 잠시 뒤 다시 시도해요'}CL.busy=0}
function cloudAsk(d){CL.asked=1;const w=document.createElement('div');w.className='cldlg';const when=new Date(d.t).toLocaleString('ko-KR',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'});
 w.innerHTML=`<div class="cbox"><h3>다른 기기의 저장이 더 최근이에요</h3><p>계정 저장: <b>Lv ${+d.lv||1}</b> · ${+d.fl||1}층 · ${esc(when)}</p><p>이 기기: <b>Lv ${S.lv}</b> · ${typeof maxFloor==='function'?maxFloor():1}층</p><p class="muted">불러오면 이 기기의 진행은 계정 저장으로 바뀌어요.</p><div class="btns"><button class="btn w" id="cldY">계정 저장 불러오기</button><button class="btn o" id="cldN">이 기기 것으로 계속</button></div></div>`;document.body.appendChild(w);
 w.querySelector('#cldY').onclick=()=>{try{localStorage.setItem(KEY,d.s)}catch(e){}w.remove();CL.asked=2;try{const o=JSON.parse(d.s);S=null;load({S:o});DRES=1;enterZone(S.zone||0);dposRestore();recompute();hud();toast('계정 저장을 불러왔어요','#9be7ff')}catch(e){location.reload()}};
 w.querySelector('#cldN').onclick=()=>{w.remove();CL.asked=2;S.svT=Date.now();save();cloudPush(1);toast('이 기기의 진행으로 계속해요 · 계정 저장도 이걸로 바뀌어요')}}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden'&&CL.db&&CL.asked!==1){try{S.svT=Date.now();localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}cloudPush(1)}});
setTimeout(cloudInit,1500);
/* 12/31 요청 103번: 인터넷이 끊겨도 이 기기에는 계속 저장하고, 다시 연결되면 계정에 올린다 */
function cloudOff(){if(navigator.onLine===false){CL.st='오프라인 · 이 기기에 저장 중이에요 · 인터넷이 되면 계정에 올려요';return true}return false}
window.addEventListener('offline',()=>{CL.off=1;cloudOff();try{toast('인터넷이 끊겼어요 · 그대로 계속 플레이하면 이 기기에 저장되고, 연결되면 계정에 올려요','#ffd27a')}catch(e){}});
window.addEventListener('online',()=>{const was=CL.off;CL.off=0;if(!CL.db||!CL.ready){CL.asked=CL.asked===1?1:0;cloudInit().then(()=>{if(CL.ready&&was)try{toast('인터넷이 다시 연결됐어요 · 계정 저장을 맞췄어요','#9be7ff')}catch(e){}})}else{cloudPush(1).then(()=>{if(was)try{toast('인터넷이 다시 연결됐어요 · 오프라인 진행을 계정에 올렸어요','#9be7ff')}catch(e){}})}});
setInterval(()=>{if(navigator.onLine===false){cloudOff();return}if(!CL.db&&!CL.out&&!CL.ini){CL.ini=1;cloudInit().finally(()=>{CL.ini=0})}else if(CL.db&&CL.ready&&S&&(S.svT||0)>(CL.cloudT||0)+1000)cloudPush()},60000);
function saveCode(){try{return btoa(unescape(encodeURIComponent(JSON.stringify(S))))}catch(e){return''}}
function cloudCard(){const who=CL.site?(CL.me?`<b>${esc(CL.me.name||'구글 계정')}</b>(으)로 로그인했어요. `:''):'';const lg=CL.site?(CL.out?`<a class="btn" href="/api/auth/google/start?return=%2Fgame%2F" target="_top">구글로 로그인</a>`:`<a class="btn o" href="/api/auth/logout?return=%2F" target="_top">로그아웃</a>`):'';return`<div class="card"><h3>기기 사이 이어하기</h3><p class="muted" style="margin:0 0 6px">${CL.site?who+'같은 구글 계정으로 로그인하면 PC와 휴대폰에서 진행이 이어져요.':'같은 Claude 계정으로 이 게임을 열면 PC와 휴대폰에서 진행이 이어져요.'} 지금 상태: <b>${esc(CL.st)}</b></p>${lg?`<div class="btns">${lg}</div>`:''}
 <div class="btns"><button class="btn" data-a="cldnow">지금 계정에 저장</button><button class="btn o" data-a="cldcopy">저장 코드 복사</button><button class="btn o" data-a="cldpaste">저장 코드 붙여넣기</button></div><textarea id="cldTx" class="bq" style="display:none;height:80px" placeholder="다른 기기에서 복사한 저장 코드를 여기에 붙여넣고 아래 단추를 누르세요"></textarea><button class="btn w" data-a="cldload" id="cldLb" style="display:none">이 코드로 불러오기</button></div>`}


/* ---------- 아이템 ---------- */
const enhM=e=>1+e*.1+Math.max(0,e-5)*.06+Math.max(0,e-10)*.12+Math.max(0,e-15)*.25;
function rollSub(ilv,ex,boost,force){const pool=SUB.filter(s=>!ex.includes(s.k));const s=force?SUB.find(x=>x.k===force):pick(pool);return{k:s.k,v:+(s.v(ilv)*boost).toFixed(1)}}
function mkItem(bid,g,o={}){const b=B[bid];const ilv=o.ilv||Math.round(b.t*8*(b.lg?1.35:1));const it={id:S.uid++,b:bid,g,e:0,c:o.c?1:0,by:o.by||'',ilv,v:+(o.v||rand(.92,1.08)).toFixed(3),subs:[],p:0};
 if(b.s!=='tool')for(let i=0;i<g;i++)it.subs.push(rollSub(ilv,it.subs.map(s=>s.k),(1+g*.12)*(o.boost||1)));return it}
function mainOf(it){const b=B[it.b],o={};/* 1/2: 나중에 추가되는 장비(팔찌·방패 고급판 등)는 시작 순간엔 아직 표에 없을 수 있다 */if(!b)return o;const m=(it.dur!=null&&it.dur<=0?.5:1)*GR[it.g].m*(it.c?1.12:.9)*it.v*enhM(it.e)*(1+.03*(it.gl||0))*(it.aw?1.25*(1+.1*(awSt(it)-1)):1);for(const k of['atk','def','hp'])if(b[k])o[k]=b[k]*m;if(b.mspd)o.mspd=b.mspd*(1+it.g*.15);if(b.gt)o.gt=b.gt+Math.floor(it.g/2)+Math.floor((it.e||0)/4);return o}
const subMul=it=>1+.1*Math.floor(it.e/5);
const AFX={atkP:'강력한',crit:'날카로운',cdmg:'치명적인',hpP:'튼튼한',aspd:'재빠른',mspd:'바람의',fire:'불꽃의',ice:'서리의',ls:'흡혈의',expP:'현자의',defP:'단단한'};
function iname(it){const af=!it.nm&&it.g>=2&&it.subs&&it.subs[0]&&AFX[it.subs[0].k]?AFX[it.subs[0].k]+' ':'';return(it.jp?'✦':'')+(it.e?'+'+it.e+' ':'')+(it.aw?'각성한 ':'')+(it.nm||af+B[it.b].n)+(it.eg?' 「'+it.eg+'」':'')}
function maxSubs(it){return Math.min(5,it.g+1)+(it.subs&&it.subs.some(x=>x.mk)?1:0)+(it.jp?1:0)}
function craftPerk(rk){return{extra:Math.min(.6,rk*.03),cap:rk>=10?1:0,mk:Math.floor(rk/5),val:Math.round(rk*3.5)}}
function rollGrade(w){let t=0;for(const x of w)t+=x;let r=Math.random()*t;for(let i=0;i<w.length;i++){if((r-=w[i])<0)return i}return 0}
function genDrop(lv,boss){const tier=ZONES[S.zone].it;const pool=Object.keys(B).filter(k=>B[k].t<=tier&&B[k].t>=tier-1);const sft=ZONES[S.zone].it*.6+(typeof deepOn==='function'&&deepOn()?2:0)+Math.max(0,(lv-ZONES[S.zone].lv)*.05);const g=rollGrade(boss?[Math.max(4,20-sft*3),40,28+sft,10+sft*1.5,2+sft*.8]:[Math.max(30,70-sft*6),22+sft*2,6.5+sft*2.2,1.4+sft*1.2,.1+sft*.25]);return mkItem(pick(pool),g,{ilv:lv})}
const ICO={ring:'M12 8a6 6 0 1 0 0.01 0M10 4h4l-2 3z',neck:'M5 4c0 8 3 11 7 11s7-3 7-11M12 15v3M10 20a2 2 0 1 0 4 0 2 2 0 0 0-4 0',sword:'M19 4L9 14M19 4h-4M19 4v4M7 12l5 5M8.5 15.5L4 20',bow:'M6 3a17 17 0 0 1 15 15M6 3l15 15M13 11L4 20M4 20h4M4 20v-4',staff:'M5 21L15 9M18 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5z',body:'M8 4L4 7l2 4 2-1v10h8V10l2 1 2-4-4-3c-1 1.5-2.5 2-4 2s-3-.5-4-2z',head:'M4 16a8 8 0 0 1 16 0v3H4zM12 8V5',hands:'M7 21v-7l-2-4 2-1 2 3V5h2v6V4h2v7V5h2v7l1-2h2l-2 7v4z',feet:'M8 3h5v9l6 3v5H6V3z',tool:'M14 3l7 7-3 3-7-7zM12.5 8.5L4 17l3 3 8.5-8.5',pot:'M9 3h6M10 3v5l-5 8a3 3 0 0 0 3 5h8a3 3 0 0 0 3-5l-5-8V3',stone:'M4 15l5-8h6l5 8-8 5z',rune:'M12 3l7 4v10l-7 4-7-4V7zM12 8v8M9 10l3 2 3-2'};
function svgP(p){return`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="${p}"/></svg>`}
function icoOf(bid,sz){if(typeof artIco==='function'){const h=artIco(bid,sz||26);if(h)return h}const b=B[bid];if(b)return svgP(ICO[b.s==='weapon'?b.wt:b.s]);if(bid.startsWith('pot')||['elix','ward','luck','frostpot'].includes(bid))return svgP(ICO.pot);if(bid.startsWith('whet'))return svgP(ICO.stone);return svgP(ICO.rune)}
function powerWith(it){const s=it?B[it.b].s:null;const old=S.eq[s];S.eq[s]=it;const p=calcStats().power;S.eq[s]=old;return p}

/* ---------- 능력치·기술 ---------- */
function wtype(){return S.eq.weapon?B[S.eq.weapon.b].wt:'sword'}
function activeSets(){const c={};for(const [k] of SLOTS){const it=S.eq[k];if(it&&B[it.b].set)c[B[it.b].set]=(c[B[it.b].set]||0)+1}return Object.entries(c).map(([k,n])=>({k,n,s:SETS[k]}))}
function calcStats(){const st={atk:6+S.lv*2.2,hp:90+S.lv*16,def:S.lv*.6,crit:5,cdmg:150,aspd:0,mspd:0,ls:0,atkP:0,hpP:0,defP:0,expP:0,gt:0,fire:0,ice:0};
 for(const [k] of SLOTS){const it=S.eq[k];if(!it)continue;const m=mainOf(it);for(const s in m)st[s]+=m[s];const sm=subMul(it);for(const o of it.subs)st[o.k]+=o.v*sm;for(const o of it.sp||[])st[o.k]+=o.v;for(const o of it.uo||[])st[o.k]+=o.v}
 for(const a of activeSets()){if(a.n>=2)for(const k in a.s.b2)st[k]+=a.s.b2[k];if(a.n>=4)for(const k in a.s.b4)st[k]+=a.s.b4[k];if(a.n>=6&&a.s.b6)for(const k in a.s.b6)st[k]+=a.s.b6[k]}
 extraStats(st);souvStats(st);qolStats(st);usetStats(st);st.skm=1+.06*(S.sk[WSK[wtype()]].r-1);if(P&&P.buff>0)st.atkP+=25;if(P&&P.fbuf>0)st.ice+=20;
 st.atk*=1+st.atkP/100;st.hp=Math.round(st.hp*(1+st.hpP/100));st.def*=1+st.defP/100;st.crit=Math.min(75,st.crit);
 st.power=Math.round(st.atk*st.skm*(1+(st.fire+st.ice)/100)*(1+st.crit/100*(st.cdmg/100-1))*(1+st.aspd/100)*4+st.hp*.5+st.def*6);return st}
function recompute(){const r=P&&ST?P.hp/ST.hp:1;ST=calcStats();if(P)P.hp=Math.min(ST.hp,Math.max(1,r*ST.hp))}
/* 1/1 요청: 레벨 1000에 맞춰 생산 랭크(무기·방어구·도구·연금술·마법 부여 제작, 채집 등) 상한 20 → 100. 20 넘어서는 필요 경험치가 완만하게 오른다 */const skNeed=r=>r<20?Math.floor(22*Math.pow(r,1.5)):Math.floor(22*Math.pow(20,1.5)+(r-20)*60);const SKCAP=k=>(typeof PROD!=='undefined'&&PROD.includes(k))?100:20;const skMax=k=>S.sk[k].r>=SKCAP(k);
const tierOf=r=>r>=13?2:r>=6?1:0;
function titleOf(){const ht=S.hid&&hidTitle();if(ht)return ht;return titleBase()}
function titleBase(){const mk=masterOf();if(mk)return SKN[mk].n+' 명장';const tn=x=>x.s.ti[tierOf(S.sk[x.s.k].r)];const arr=SK.map(s=>({s,v:S.sk[s.k].r+S.sk[s.k].x/skNeed(S.sk[s.k].r)})).sort((a,b)=>b.v-a.v);const a=arr[0];if(a.v<2)return'새내기 모험가';const b=arr.find(x=>x.s.c!==a.s.c);if(b&&b.v>=4&&b.v>=a.v-1.5)return tn(a)+' · '+tn(b);return tn(a)}
function skXp(k,x){const s=S.sk[k];if(s.r>=SKCAP(k))return;const before=titleOf();s.x+=x;let up=false;while(s.r<SKCAP(k)&&s.x>=skNeed(s.r)){s.x-=skNeed(s.r);s.r++;up=true;toast(`${SKN[k].n} 랭크 ${s.r} 달성!`,'#ffd34a');sfx('rank');if(PROD.includes(k)){const pp=PPERK.find(p=>p[0]===s.r);if(pp)setTimeout(()=>toast(`✦ 생산 전용 스킬 '${pp[1]}' 열림! ${pp[2]}`,'#ffd34a'),700);if(s.r===20)setTimeout(()=>toast(`[마을 소문] ${S.name} 님이 ${SKN[k].n} 명장이 됐대요!`,'#ffb35c'),1500)}}
 if(up){S.skNew=1;checkHid();if(SKN[k].c==='전투')recompute();const t=titleOf();if(t!==before)toast(`새 칭호: ${t}`,'#ffb3d1')}}
const LVMAX=1000;const need=l=>Math.floor(18*Math.pow(l,1.55)+20);
function gainExp(x){if(S.lv>=LVMAX){S.exp=0;return}S.exp+=x;let up=0;while(S.lv<LVMAX&&S.exp>=need(S.lv)){S.exp-=need(S.lv);S.lv++;up++}
 if(up){recompute();P.hp=ST.hp;fx.push({k:'lv',t:0,d:1.4});sfx('lvup');toast(`레벨 업! Lv ${S.lv}`,'#ffd34a');for(let i=0;i<24;i++)parts.push({x:PX(P.x,P.y)+rand(-20,20),y:PY(P.x,P.y)-rand(0,30),vx:rand(-40,40),vy:-rand(60,180),t:0,l:rand(.8,1.3),c:i%2?'#ffe27a':'#fff',r:rand(2,4),g:-20});
  ZONES.forEach((z,i)=>{if(z.lv>S.lv-up&&z.lv<=S.lv)toast(`새 지역 '${z.n}'에 갈 수 있어요`,'#9be7ff')})}}

/* ---------- 맵 ---------- */
function genMap(i){const z=ZONES[i],r=seeded(4321+i*977);decor=[];patches=[];paths=[];nodes=[];
 for(let k=0;k<34;k++)patches.push({x:r()*WS,y:r()*WS,rx:70+r()*170,ry:40+r()*110,v:r()});
 for(let a=0;a<4;a++){const ang=a*Math.PI/2+r()*.6-.3;const pts=[];let x=CX,y=CY,h=ang;for(let s=0;s<16;s++){pts.push([x,y]);h+=(r()-.5)*.5;x+=Math.cos(h)*70;y+=Math.sin(h)*70}paths.push(pts)}
 const far=(x,y,d)=>Math.hypot(x-CX,y-CY)>d;const bag=[];for(const k in z.d)for(let n=0;n<z.d[k];n++)bag.push(k);
 for(let k=0;k<(z.dun?300:360);k++){const t=bag[Math.floor(r()*bag.length)];const x=r()*WS,y=r()*WS;if(!far(x,y,FLAT.has(t)?170:230))continue;decor.push({t,x,y,s:.75+r()*.6,v:r()})}
 const edge=z.dun?'stalag':z.snow?'pine':z.d.tree?'tree':'rock';for(let k=0;k<=WS;k+=64)for(const [x,y] of [[k,-34],[k,WS+40],[-34,k],[WS+34,k]])decor.push({t:edge,x:x+(r()-.5)*26,y:y+(r()-.5)*26,s:1.15+r()*.4,v:r()});
 if(z.dun){decor.push({t:'camp',x:CX,y:CY,s:1,v:0});for(let a=0;a<6;a++)decor.push({t:'torch',x:CX+Math.cos(a*1.05)*150,y:CY+Math.sin(a*1.05)*150,s:1,v:r()})}
 else{decor.push({t:'fount',x:CX,y:CY,s:1,v:0});decor.push({t:'house',x:CX-210,y:CY-120,s:1,v:.1,roof:'#ff8f8f'},{t:'house',x:CX+215,y:CY-130,s:1,v:.6,roof:'#7fb2ff'},{t:'shop',x:CX+180,y:CY+150,s:1,v:.3,roof:'#ffb347'},{t:'house',x:CX-195,y:CY+160,s:.9,v:.8,roof:'#b48cff'})}
 for(const nk in z.nodes)for(let n=0;n<z.nodes[nk];n++){let x,y,tr=0;do{x=60+r()*(WS-120);y=60+r()*(WS-120);tr++}while(tr<20&&!far(x,y,260));nodes.push({k:nk,x,y,left:3,re:0,v:r()})}
 npcs=z.dun?[]:NPCS.map(n=>Object.assign({},n,{x:CX+n.dx,y:CY+n.dy,px:PX(CX+n.dx,CY+n.dy),py:PY(CX+n.dx,CY+n.dy),ph:r()*7,face:r()<.5?1:-1}));
 for(const d of decor){d.px=PX(d.x,d.y);d.py=PY(d.x,d.y)}for(const n of nodes){n.px=PX(n.x,n.y);n.py=PY(n.x,n.y)}decor.sort((a,b)=>a.py-b.py);texCache=null}
const bossK=()=>ZONES[S.zone].dun?1e9:28;
function enterZone(i){S.zone=i;floorEnter(i);S.vis[i]=1;S.maxZ=Math.max(S.maxZ,i);mobs=[];loot=[];projs=[];eprojs=[];fx=[];parts=[];texts=[];amb=[];bossAlive=false;S.kills=Math.min(S.kills,bossK()-1);
 P={x:CX,y:CY+40,hp:1,face:Math.PI/2,atkT:0,skT:0,dsT:0,dash:0,dx:0,dy:0,inv:1,dead:0,swing:0,moving:false,lastHit:9,walk:0,buff:0,fbuf:0,lbuf:0,gather:null,spin:0,hurt:0,slow:0,tg:null};
 recompute();P.hp=ST.hp;cam.x=PX(P.x,P.y);cam.y=PY(P.x,P.y)-24;genMap(i);for(let k=0;k<(ZONES[i].dun?34:12);k++)spawnMob();hud()}
function spawnMob(boss,near){const z=ZONES[S.zone];let x,y,tr=0;
 if(near){x=clamp(near.x+rand(-80,80),40,WS-40);y=clamp(near.y+rand(-80,80),40,WS-40)}
 else{const sp0=spawnPos(boss);if(!sp0)return null;x=sp0.x;y=sp0.y;if(sp0.room!=null)var spR=sp0.room}
 const t=boss?z.boss.t:pick(z.mobs),d=MOBS[t],lv=boss?z.lv+6:z.lv+ri(0,4),m=1+.33*(lv-1);
 const o={t,d,lv,x,y,boss:!!boss,name:boss?z.boss.n:d.n,mhp:Math.round(d.hp*m*(boss?(z.dun?18:12):z.dun?.85:1)),atk:d.atk*(1+.22*(lv-1))*(boss?2:1),spd:d.spd*(boss?.8:1),r:d.r*(boss?2.1:1),atkT:1,hit:0,kbx:0,kby:0,aggro:!!near,wx:x,wy:y,wt:0,ph:Math.random()*7,vx:1,dead:false,dt:0,skT:3,shT:rand(1,2.5),ch:null};
 if(typeof spR!=='undefined'&&spR!=null)o.room=spR;modMob(o);o.hp=o.mhp;mobs.push(o);if(near)fx.push({k:'boom',x,y,t:0,d:.4,r:30,c:'#c39bff'});if(boss){bossAlive=true;toast(`${z.dun?'층 보스':'필드 보스'} '${o.name}' 출현!`,z.dun?'#ff9be0':'#ff9f7a');sfx('boss');shake=.4;bossIntro(o,z.dun?'층 보스':'필드 보스')}return o}

/* ---------- 입력 ---------- */
const joy={id:null,ox:0,oy:0,x:0,y:0},keys={};
function wake(){au()}
cv.addEventListener('pointerdown',e=>{wake();if(paused)return;if(joy.id===null&&e.clientY>H*.16){const jb=joyBase(),dj=Math.hypot(e.clientX-jb.x,e.clientY-jb.y);joy.id=e.pointerId;if(dj<jb.r*1.25){joy.ox=jb.x;joy.oy=jb.y}else{joy.ox=e.clientX;joy.oy=e.clientY}joy.x=joy.y=0;hintT=0;try{cv.setPointerCapture(e.pointerId)}catch(_){}}});
cv.addEventListener('pointermove',e=>{if(e.pointerId!==joy.id)return;let dx=e.clientX-joy.ox,dy=e.clientY-joy.oy;const d=Math.hypot(dx,dy),R=56;if(d>R){joy.ox+=dx/d*(d-R);joy.oy+=dy/d*(d-R);dx=e.clientX-joy.ox;dy=e.clientY-joy.oy}joy.x=dx/R;joy.y=dy/R});
const jend=e=>{if(e.pointerId===joy.id){joy.id=null;joy.x=joy.y=0}};cv.addEventListener('pointerup',jend);cv.addEventListener('pointercancel',jend);
const KM={KeyW:'u',ArrowUp:'u',KeyS:'d',ArrowDown:'d',KeyA:'l',ArrowLeft:'l',KeyD:'r',ArrowRight:'r'};
window.addEventListener('keydown',e=>{if(e.target.tagName==='INPUT')return;wake();if(KM[e.code]){keys[KM[e.code]]=1;e.preventDefault()}else if(e.code==='Space'||e.code==='KeyJ'){useSkill();e.preventDefault()}else if(e.code==='KeyK'||e.code==='ShiftLeft')useDash();else if(e.code==='KeyE')startGather();else if(e.code==='KeyQ')usePot()});
window.addEventListener('keyup',e=>{if(KM[e.code])keys[KM[e.code]]=0});
const tap=(id,f)=>$(id).addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();wake();f()});
tap('bSk',()=>useSkill());tap('bDs',()=>useDash());tap('bPt',()=>usePot());tap('bGt',()=>startGather());for(let i=0;i<SLOTN3;i++)tap('s'+(i+1),()=>{const k=S.slots[i];if(k)castAS(k);else{toast('성장 › 기술 슬롯에서 기술을 끼워요');openP('skill')}});
tap('sndB',()=>{S.snd=SND.mode=(SND.mode+1)%3;applySnd();sfx('click');hud();save()});
document.querySelectorAll('#menu button').forEach(b=>b.addEventListener('click',()=>{if(!$('intro').hidden)return;sfx('click');openP(b.dataset.m)}));
function inDir(){const sx=joy.x+(keys.r?1:0)-(keys.l?1:0),sy=joy.y+(keys.d?1:0)-(keys.u?1:0);const l=Math.min(1,Math.hypot(sx,sy));if(l<.01)return[0,0,0];const w=s2w(sx,sy);return[w[0],w[1],l]}

/* ---------- 전투 ---------- */
function wtext(x,y,h,s,c,o={}){texts.push(Object.assign({x:PX(x,y)+rand(-8,8),y:PY(x,y)-h,s,c,t:0,vy:o.sm?-30:-150,vx:o.sm?0:rand(-30,30)},o))}
function burst(x,y,h,n,cols,sp=160,o={}){const X=PX(x,y),Y=PY(x,y)-h;for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,v=rand(.3,1)*sp;parts.push(Object.assign({x:X,y:Y,vx:Math.cos(a)*v,vy:Math.sin(a)*v*.7-40,t:0,l:rand(.35,.7),c:pick(cols),r:rand(1.8,4),g:280},o))}}
/* 12/30 요청 타격감: 콤보·연속 처치 */
const CB={n:0,t:0,best:0},MK={n:0,t:-9,shown:0};
function shadeC(c){try{const n=parseInt(c.slice(1),16);return'#'+[16,8,0].map(k=>Math.round(((n>>k)&255)*.55).toString(16).padStart(2,'0')).join('')}catch(e){return'#553'}}
function comboHit(m){CB.n++;CB.t=2.6;if(CB.n>CB.best)CB.best=CB.n;cbShow();if(CB.n===10||CB.n===30||CB.n===50||(CB.n>50&&CB.n%50===0))comboBonus(CB.n,m)}
function comboBonus(n,m){const tier=n>=50?3:n>=30?2:1,gd=Math.round((20+S.lv*6)*tier*tier*gapMul());S.gold+=gd;wtext(P.x,P.y,92,`${n}콤보 보너스! +${fmt(gd)}골드`,'#ffd34a',{big:1});
 const dr=(m&&m.d&&m.d.drop)||[];if(dr.length){const k=dr[Math.floor(Math.random()*dr.length)][0];if(MAT[k])addMat(k,tier*2,m.x,m.y)}
 if(tier>=3&&m)loot.push({x:m.x+rand(-14,14),y:m.y+rand(-10,10),it:genDrop(m.lv+1,false),t:0});
 sfx(tier>=2?'big':'rank',{gap:0});burst(P.x,P.y,30,18+tier*8,['#ffd34a','#fff','#ff9f7a'],260);if(!S.noShake)shake=Math.max(shake,.12*tier)}
function cbShow(){let el=$('combo');if(!el){el=document.createElement('div');el.id='combo';el.innerHTML='<b></b><span>콤보</span>';document.body.appendChild(el)}if(CB.n<3){el.className='';return}el.firstChild.textContent=CB.n;el.className='';void el.offsetWidth;el.className='on'+(CB.n>=50?' c3':CB.n>=30?' c2':CB.n>=10?' c1':'')}
function comboTick(dt){if(CB.n>0){CB.t-=dt;if(CB.t<=0){CB.n=0;const el=$('combo');if(el)el.className='out'}}}
/* 12/30 요청: 연속 처치 — 글씨는 가운데에 작게, 소리는 가볍게, 10·20·30…마다 경험치·체력 보상 */
const KS={n:0,t:-99};
function multiKill(m){if(now-MK.t<.45)MK.n++;else{MK.n=1;MK.shown=0}MK.t=now;
 if(now-KS.t<4)KS.n++;else KS.n=1;KS.t=now;
 if(MK.n>=3&&MK.n>MK.shown){MK.shown=MK.n;mkShow(`${MK.n}연속 처치!`);if(MK.n===3||MK.n%5===0)sfx('kill',{gap:120});if(MK.n>=5)S.gold+=Math.round(MK.n*(5+S.lv)*gapMul())}
 if(KS.n%10===0){const step=KS.n/10,ex=Math.round(expNeedNow()*Math.min(.12,.02*step)*gapMul()),hp=Math.min(.15,.03*step);gainExp(ex);P.hp=Math.min(ST.hp,P.hp+ST.hp*hp);mkShow(`${KS.n}연속 처치! 경험치 +${fmt(ex)} · 체력 ${Math.round(hp*100)}% 회복`,1);sfx('rank',{gap:0});burst(P.x,P.y,26,16,['#8fe08a','#fff','#7fd8ff'],220)}}
function mkShow(t,rw){let el=$('mkill');if(!el){el=document.createElement('div');el.id='mkill';document.body.appendChild(el)}el.textContent=t;el.className='';void el.offsetWidth;el.className='on'+(rw?' rw':'')}
function expNeedNow(){try{return need(S.lv)}catch(e){return 100*S.lv}}
function hitMob(m,mult,sk){if(m.dead)return;const cr=Math.random()*100<ST.crit;let dmg=ST.atk*ST.skm*mult*rand(.9,1.1)*(cr?ST.cdmg/100:1)*(1+(ST.fire+ST.ice)/100);if(ST.ice>0)m.slow=1.2;dmg=Math.max(1,Math.round(dmg));dmg=trDmg(m,dmg);m.hp-=dmg;m.hit=.12;m.aggro=true;
 const a=Math.atan2(m.y-P.y,m.x-P.x),kb=m.boss?30:m.mid?110:m.elite?170:220;m.kbx=Math.cos(a)*kb;m.kby=Math.sin(a)*kb;m.sq=.14;
 /* 12/30 요청 타격감: 맞는 순간 멈칫·흔들림, 치명타는 더 길게. 연속 타격은 콤보 */
 if(!S.noShake){hitstop=Math.max(hitstop,cr?.085:.035);shake=Math.max(shake,cr?.2:.08)}comboHit(m);
 wtext(m.x,m.y,m.r*1.9,fmt(dmg),cr?'#ffb400':ST.fire>ST.ice&&ST.fire>0?'#ffd0b0':ST.ice>0?'#d4efff':'#ffffff',{big:cr});
 burst(m.x,m.y,m.r,cr?10:5,cr?['#ffd34a','#fff']:[m.d.col,'#fff'],cr?220:150);if(ST.fire>0&&Math.random()<.4)burst(m.x,m.y,m.r,3,['#ff8a3d','#ffcf4a'],80,{g:-60});
 if(cr)P.critT=.35;if(!hitSnd(m,cr,sk)){if(cr)sfx('crit');else sfx('hit')}
 durWear(['weapon'],.02);if(ST.ls>0)P.hp=Math.min(ST.hp,P.hp+Math.min(dmg*ST.ls/100,ST.hp*ST.ls*.004));if(sk)skXp(sk,1);if(m.hp<=0)killMob(m,sk)}
function addMat(k,n,x,y){S.mat[k]=(S.mat[k]||0)+n;wtext(x,y,30,`+${MAT[k][0]}${n>1?' ×'+n:''}`,MAT[k][1],{sm:1,t:-.12})}
function killMob(m,sk){m.dead=true;m.dt=.6;m.fa=Math.atan2(m.y-P.y,m.x-P.x);m.fly=!m.boss&&!m.mid;onKill(m);awKill();multiKill(m);if(!S.noShake){hitstop=Math.max(hitstop,m.boss?.22:.06);shake=Math.max(shake,m.boss?.5:.14)}const lm=P.lbuf>0?2:1;const zf=ZONES[S.zone].fl||1;const ex=Math.round(m.d.exp*(1+.25*(m.lv-1))*(m.boss?20:1)*(1+ST.expP/100)*(1+Math.max(0,zf-10)*.03)*(m.elite?2:1)*(tpk('hunt')?1.25:1)*(m.dm||1)*gapMul());const gd=Math.round(m.d.gold*(1+.2*(m.lv-1))*(m.boss?25:1)*rand(.8,1.2)*trGold(ZONES[S.zone])*(m.dm||1)*gapMul()*(typeof boostOn==='function'&&boostOn('dr')?1.3:1));
 S.gold+=gd;S.total++;qKill(m.t);if(sk)skXp(sk,2);gainExp(ex);wtext(m.x,m.y,m.r*2.7,`+${ex} EXP`,'#7fd8ff',{sm:1,t:-.08});if(!killSnd(m))sfx('kill');
 burst(m.x,m.y,m.r*.8,26,[m.d.col,shadeC(m.d.col),'#fff6c9','#ffffff'],300);
 /* 12/30 요청: 일반 몬스터는 제작 재료를 넉넉히, 좋은 장비는 보스가 */
 for(const [k,p] of m.d.drop)if(Math.random()<Math.min(1,p*(m.boss||m.mid?3:1.6)*lm))addMat(k,m.boss?ri(4,8):m.mid?ri(3,5):(m.elite?ri(2,3):1+(Math.random()<.4?1:0)),m.x,m.y);
 const gch=(m.boss?1:m.mid?.7:m.elite?.05:.012)*(1+(typeof cbBonus==='function'?cbBonus():0))*gapMul()*(typeof boostOn==='function'&&boostOn('dr')?1.3:1);if(Math.random()<gch*(m.boss||m.mid?1:lm*(tpk('hunt')?1.4:1)))loot.push({x:m.x+rand(-18,18),y:m.y+rand(-12,12),it:genDrop(m.lv+(m.boss?3:m.mid?2:0),!!(m.boss||m.mid)),t:0});
 if(m.boss&&Math.random()<.6)loot.push({x:m.x+rand(-30,30),y:m.y+rand(-20,20),it:genDrop(m.lv+5,true),t:0});
 if(m.boss){const z=ZONES[S.zone];bossAlive=false;S.kills=0;S.bosses++;S.bk[S.zone]=(S.bk[S.zone]||0)+1;floorBossKill(m,z);bossChest(m,z);themeBossReward(m,z);addMat('dust',8+z.it*4,m.x,m.y);if(z.it>=3)addMat('star',ri(1,z.it),m.x,m.y);if(z.it>=5)addMat('mithril',ri(2,4),m.x,m.y);
  toast(`${m.name} 처치!`,'#ffb02e');shake=.5;victoryJingle();flash=.6;flashC='#fff3c4';sfx('big');burst(m.x,m.y,m.r,40,['#ffd34a','#fff','#ff9f7a'],320);for(const o of mobs)if(o.minion&&!o.dead){o.hp=0;killMob(o)}}
 else if(!m.minion){S.kills++;if(S.kills>=bossK()&&!bossAlive)spawnMob(true)}}
function hurtPlayer(a,o={}){if(P.inv>0||P.dead>0||P.dash>0)return;if(P.guard>0){a*=.3;guardHit()}const DK=100+Math.max(0,ZONES[S.zone].lv-60)*14;const dmg=Math.max(1,Math.round(a*DK/(DK+ST.def*2)*rand(.9,1.1)));P.hp-=dmg;P.lastHit=0;P.hurt=.2;durWear(['body','head','hands','feet'],.05);P.gather=null;if(o.slow)P.slow=1.6;
 texts.push({x:PX(P.x,P.y),y:PY(P.x,P.y)-58,s:'-'+fmt(dmg),c:'#ff4d6d',t:0,vy:-120,vx:rand(-20,20)});shake=Math.max(shake,.14);sfx('hurt');
 if(P.hp<=0){P.hp=0;P.dead=2.6;const lost=Math.floor(S.gold*.05);S.gold-=lost;toast(`쓰러졌어요… 골드 ${fmt(lost)} 잃음`,'#ff8fa3');for(const m of mobs)m.aggro=false}}
function useSkillOld(){if(paused||!P||P.dead>0||P.skT>0)return;const wt=wtype(),sk=WSK[wt];P.skT=Math.max(2.5,5-.1*S.sk[sk].r);P.gather=null;skXp(sk,3);
 if(wt==='sword'){fx.push({k:'spin',x:P.x,y:P.y,t:0,d:.45,r:125});P.spin=.45;sfx('swing',{gap:0});for(const m of mobs)if(!m.dead&&Math.hypot(m.x-P.x,m.y-P.y)-m.r<125)hitMob(m,2.4,sk);shake=.15}
 else if(wt==='bow'){for(let i=-3;i<=3;i++){const a=P.face+i*.16;projs.push({k:'arrow',x:P.x,y:P.y,vx:Math.cos(a)*600,vy:Math.sin(a)*600,t:0,l:.6,m:1.15,sk,hit:new Set(),pierce:1})}P.swing=.22;sfx('arrow',{gap:0})}
 else{let tg=null,b=1e9;for(const m of mobs){if(m.dead)continue;const d=Math.hypot(m.x-P.x,m.y-P.y);if(d<300&&d<b){b=d;tg=m}}const tx=tg?tg.x:P.x+Math.cos(P.face)*140,ty=tg?tg.y:P.y+Math.sin(P.face)*140;fx.push({k:'warn',x:tx,y:ty,r:110,t:0,d:.35,ally:1,sk});P.swing=.3;sfx('magic',{gap:0})}}
function useDash(){if(paused||!P||P.dead>0||P.dsT>0)return;P.dsT=2.2;const [dx,dy,l]=inDir();if(l<.1){P.dx=Math.cos(P.face);P.dy=Math.sin(P.face)}else{P.dx=dx;P.dy=dy}P.dash=.2;P.inv=.35;P.gather=null;P.slow=0;sfx('dash')}
const POTH={pot1:[.35,1500],pot2:[.7,15000],pot3:[.8,1e12]};function potHeal(k){const[r,c]=POTH[k];return Math.min(ST.hp*r,c)}
/* 싼 물약부터: 체력이 30% 넘게 남았으면 가장 싼 것, 위험하면 가장 센 것. 단 싼 물약이 빈 체력의 1/3도 못 채우면 한 단계 위 */
function potPick(){const miss=ST.hp-P.hp;const have=['pot1','pot2','pot3'].filter(k=>S.con[k]>0);if(!have.length)return null;if(P.hp<ST.hp*.3)return have.sort((a,b)=>potHeal(b)-potHeal(a))[0];for(const k of have){if(potHeal(k)>=miss*.33)return k}return have[have.length-1]}
function usePot(){if(paused||!P||P.dead>0)return;const k=potPick();if(!k){toast('물약이 없어요. 마을 상점에서 사거나 제작 › 연금술에서 만들 수 있어요');return}if(P.hp>=ST.hp){toast('체력이 가득해요');return}
 S.con[k]--;P.hp=Math.min(ST.hp,P.hp+potHeal(k));sfx('potion');burst(P.x,P.y,30,14,['#ff7aa8','#ffc2d6','#fff'],90,{g:-120});wtext(P.x,P.y,62,'회복','#ff5c8a',{sm:1})}
function startGather(){if(paused||!P||P.dead>0)return;if(nearNpc){openNpc(nearNpc);return}if(NEARDOOR){openGate(NEARDOOR);return}if(!nearNode||P.gather)return;P.gather={n:nearNode,t:0,d:1.1*(1-(typeof psv==='function'?psv('c_quick')*.04:0)),s:0}}
const NODEN={tree:'나무',herb:'약초',fiber:'풀',ore:'광석'};
/* ---------- 채집 숙련도: 많이 캘수록 더 많이, 더 좋은 재료 ---------- */
const PROFN={tree:'벌목',ore:'채굴',herb:'약초 캐기',fiber:'풀 베기'},PROFMAX=50;
function profOf(k){if(!S.prof)S.prof={};return S.prof[k]||(S.prof[k]={lv:1,x:0})}
const profNeed=l=>Math.floor(8+l*l*0.8);
function profB(k){const l=profOf(k).lv;return{cnt:Math.floor(l/10),ch:(l%10)*.07,rare:l*.02,big:Math.min(.3,l*.006),spd:Math.min(.4,(l-1)*.008)}}
function profTxt(k){const b=profB(k);return `${b.cnt?`+${b.cnt}개 · `:''}추가 확률 ${Math.round(b.ch*100)}% · 좋은 재료 +${Math.round(b.rare*100)}% · 풍년 ${Math.round(b.big*100)}%`}
function profXp(k,x){const p=profOf(k);if(p.lv>=PROFMAX)return;p.x+=x;while(p.lv<PROFMAX&&p.x>=profNeed(p.lv)){p.x-=profNeed(p.lv);p.lv++;toast(`${PROFN[k]} 숙련도 Lv ${p.lv}! 더 많이·더 좋은 재료가 나와요`,'#9ee86a');sfx('rank')}}
function finishGather(n){const z=ZONES[S.zone],r=Math.random();let k;
 if(n.k==='tree')k='wood';else if(n.k==='fiber')k='fiber';else if(n.k==='herb')k=r<z.gh?'glowherb':'herb';
 else{k='ore';let acc=0;const rb=1+profB('ore').rare*3;for(const [m,p] of Object.entries(z.go)){acc+=p*(m==='ore'?1:rb);if(r<acc){k=m;break}}}
 if(n.k==='herb'&&k==='herb'&&z.gh>0&&Math.random()<profB('herb').rare*1.5)k='glowherb';
 const gt=S.eq.tool?mainOf(S.eq.tool).gt:0;const pb=profB(n.k);let cnt=1+(tpk('mine')?1:0)+gt+(S.sk.gather.r>=8?1:0)+(Math.random()<.3?1:0)+pb.cnt+(Math.random()<pb.ch?1:0);if(typeof wsL==='function'&&Math.random()<.04*wsL('shelf'))cnt++;const big=Math.random()<pb.big;if(big){cnt*=2;texts.push({x:PX(n.x,n.y),y:PY(n.x,n.y)-70,s:'풍년! ×2',c:'#ffe066',t:0,vy:-70,vx:0})}addMat(k,cnt,n.x,n.y);S.gat++;cntAdd('gather');skXp('gather',3);profXp(n.k,2);n.left--;if(n.left<=0)n.re=18;
 burst(n.x,n.y,14,10,[MAT[k][1],'#fff'],140);sfx(n.k==='tree'?'wood':n.k==='ore'?'ore':'herb',{gap:0})}

/* ---------- 업데이트 ---------- */
function bossSkill(m,pat){if(pat==='slam'){fx.push({k:'warn',x:P.x,y:P.y,r:95,t:0,d:1,atk:m.atk*2.2})}
 else if(pat==='charge'){const a=Math.atan2(P.y-m.y,P.x-m.x);m.ch={t:.75,go:0,a};fx.push({k:'line',m,a,t:0,d:.75})}
 else if(pat==='summon'){const n=mobs.filter(o=>o.minion&&!o.dead).length;for(let i=0;i<Math.min(3,6-n);i++){const o=spawnMob(false,m);o.minion=1}}
 else if(pat==='meteor'){/* 12/31 요청 21번: 내 주위로 세 번 떨어지는 운석 */for(let i=0;i<3;i++)setTimeout(()=>{if(!P||m.dead)return;const a=rand(0,6.283),d=i===0?0:rand(60,140);fx.push({k:'warn',x:P.x+Math.cos(a)*d,y:P.y+Math.sin(a)*d,r:85,t:0,d:1,atk:m.atk*1.8})},i*450);wtext(m.x,m.y,m.r*2.6,'운석!','#ffb03a',{sm:1})}
 else if(pat==='quake'){/* 보스를 중심으로 퍼지는 큰 충격파(가까이 있으면 크게 아프다) */fx.push({k:'warn',x:m.x,y:m.y,r:210,t:0,d:1.3,atk:m.atk*2.4});shake=Math.max(shake,.2);wtext(m.x,m.y,m.r*2.6,'땅울림!','#ff8a5a',{sm:1})}
 else if(pat==='ring'){for(let i=0;i<14;i++){const a=i/14*Math.PI*2+rand(0,.2);eprojs.push({x:m.x,y:m.y,vx:Math.cos(a)*170,vy:Math.sin(a)*170,t:0,l:3,dmg:m.atk*.8,c:m.d.col,r:9})}sfx('magic',{gap:0})}}
function update(dt){now+=dt;comboTick(dt);shake=Math.max(0,shake-dt);flash=Math.max(0,flash-dt*2);hintT=Math.max(0,hintT-dt);const z=ZONES[S.zone];
 if(P.dead>0){P.dead-=dt;if(P.dead<=0&&z.dun){P.dead=0;P.hp=ST.hp;P.toTown=1}else if(P.dead<=0){P.x=CX;P.y=CY+40;P.hp=ST.hp;P.inv=2;toast(z.dun?'야영지에서 다시 일어났어요':'마을 별샘에서 다시 일어났어요')}}
 else{
  const [ix,iy,il]=inDir();P.moving=il>.18;
  P.skT=Math.max(0,P.skT-dt);P.dsT=Math.max(0,P.dsT-dt);P.inv=Math.max(0,P.inv-dt);P.atkT-=dt;P.lastHit+=dt;P.swing=Math.max(0,P.swing-dt);P.spin=Math.max(0,P.spin-dt);P.hurt=Math.max(0,P.hurt-dt);P.slow=Math.max(0,P.slow-dt);
  for(const b of['buff','fbuf','lbuf'])if(P[b]>0){P[b]-=dt;if(P[b]<=0){P[b]=0;recompute();toast('효과가 끝났어요')}}
  if(P.dash>0){P.dash-=dt;P.x+=P.dx*640*PDT;P.y+=P.dy*640*PDT;parts.push({x:PX(P.x,P.y),y:PY(P.x,P.y)-14,vx:0,vy:0,t:0,l:.25,c:'rgba(255,255,255,.75)',r:7})}
  else if(P.moving){const sp=165*(1+ST.mspd/100)*(P.slow>0?.6:1);P.x+=ix*il*sp*PDT;P.y+=iy*il*sp*PDT;P.face=Math.atan2(iy,ix);P.walk+=Math.min(sp,260)*dt*.095;P.gather=null}
  goTick(dt);asTick(dt);P.x=clamp(P.x,24,WS-24);P.y=clamp(P.y,24,WS-24);
  if(P.gather){P.gather.t+=dt*(1+profB(P.gather.n.k).spd+toolSpd(S.eq.tool)+((ST.gspd||0)/100));const k=P.gather.n.k,cyc=k==='tree'||k==='ore'?.727:.89,hit=k==='tree'||k==='ore'?.45:.5;P.gather.rt=(P.gather.rt||0)+dt;if(P.gather.rt>=hit+(P.gather.hn||0)*cyc){P.gather.hn=(P.gather.hn||0)+1;P.gather.s=P.gather.t;sfx(k==='tree'?'chop2':k==='ore'?'mine2':'herb2',{gap:0});burst(P.gather.n.x,P.gather.n.y,16,3,['#fff',MAT[k==='tree'?'wood':k==='ore'?'ore':'herb'][1]],100)}if(P.gather.t>=P.gather.d){finishGather(P.gather.n);P.gather=null}}
  const wt=wtype(),R=WR[wt];let tg=null,best=1e9;for(const m of mobs){if(m.dead)continue;const d=Math.hypot(m.x-P.x,m.y-P.y)-m.r;if(d<R&&d<best){best=d;tg=m}}P.tg=tg;
  if(tg&&!P.gather){if(!P.moving||(wt!=='sword'&&wt!=='spear'))P.face=Math.atan2(tg.y-P.y,tg.x-P.x);
   if(P.atkT<=0){P.atkT=WI[wt]/(1+ST.aspd/100);P.swing=.22;const sk=WSK[wt];const fa=Math.atan2(tg.y-P.y,tg.x-P.x);
    if(wt==='sword'||wt==='spear'){P.face=fa;sfx('swing');fx.push({k:wt==='spear'?'thrust':'slash',x:PX(P.x,P.y),y:PY(P.x,P.y)-20,a:sang(fa),t:0,d:.2,r:R+14,c:S.eq.weapon?GR[S.eq.weapon.g].c:'#fff'});for(const m of mobs){if(m.dead)continue;const dd=Math.hypot(m.x-P.x,m.y-P.y)-m.r;if(dd>R+6)continue;let da=Math.atan2(m.y-P.y,m.x-P.x)-fa;da=Math.atan2(Math.sin(da),Math.cos(da));if(m===tg||Math.abs(da)<(wt==='spear'?.5:1))hitMob(m,1,sk)}}
    else if(wt==='bow'){sfx('arrow');projs.push({k:'arrow',x:P.x,y:P.y,vx:Math.cos(fa)*620,vy:Math.sin(fa)*620,t:0,l:.55,m:1,sk,hit:new Set(),pierce:0})}
    else{sfx('magic');projs.push({k:'orb',x:P.x+Math.cos(fa)*18,y:P.y+Math.sin(fa)*18,tg,sp:360,vx:Math.cos(fa)*360,vy:Math.sin(fa)*360,t:0,l:1.4,m:1.15,sk,aoe:46})}}}
  /* 1/1 요청: 포션이 필요하게 — 자연 회복을 줄였다(싸우는 중 0.1%/초, 5초 안 맞으면 1%/초) */P.hp=Math.min(ST.hp,P.hp+ST.hp*(P.lastHit>5?.01:.001)*dt);
 }
 nearNpc=null;if(P.dead<=0){let b=64;for(const n of npcs){const d=Math.hypot(n.x-P.x,n.y-P.y);if(d<b){b=d;nearNpc=n}}}
 nearNode=null;if(P.dead<=0&&!nearNpc){let b=78;for(const n of nodes){if(n.left<=0)continue;const d=Math.hypot(n.x-P.x,n.y-P.y);if(d<b){b=d;nearNode=n}}}
  /* 채집물 옆에 멈춰 서면 잠깐 뒤 저절로 채집 (적이 가까우면 하지 않음) */
  if(nearNode&&!P.gather&&!P.moving&&!P.tg&&!NEARDOOR&&P.dead<=0&&S.autoG!==0){P.idleG=(P.idleG||0)+dt;if(P.idleG>.45){P.idleG=0;P.face=Math.atan2(nearNode.y-P.y,nearNode.x-P.x);P.gather={n:nearNode,t:0,d:1.1*(1-(typeof psv==='function'?psv('c_quick')*.04:0)),s:0}}}else P.idleG=0;
 for(const n of nodes)if(n.left<=0){n.re-=dt;if(n.re<=0)n.left=3}
 for(const p of projs){p.t+=dt;if(p.k==='orb'&&p.tg&&!p.tg.dead){const a=Math.atan2(p.tg.y-p.y,p.tg.x-p.x);p.vx+=(Math.cos(a)*p.sp-p.vx)*Math.min(1,dt*8);p.vy+=(Math.sin(a)*p.sp-p.vy)*Math.min(1,dt*8)}
  p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.k==='orb')parts.push({x:PX(p.x,p.y),y:PY(p.x,p.y)-28,vx:0,vy:0,t:0,l:.3,c:'rgba(150,220,255,.9)',r:4});
  for(const m of mobs){if(m.dead||p.t>p.l)continue;if(Math.hypot(m.x-p.x,m.y-p.y)<m.r+10){if(p.k==='orb'){for(const o of mobs)if(!o.dead&&Math.hypot(o.x-p.x,o.y-p.y)<p.aoe+o.r)hitMob(o,p.m,p.sk);fx.push({k:'boom',x:p.x,y:p.y,t:0,d:.3,r:p.aoe,c:'#9fe3ff'});sfx('boom',{gap:80});p.t=9;break}
   else if(!p.hit.has(m)){p.hit.add(m);hitMob(m,p.m,p.sk);if(p.pierce--<=0){p.t=9;break}}}}}
 projs=projs.filter(p=>p.t<=p.l);
 for(const p of eprojs){p.t+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;if(P.dead<=0&&Math.hypot(P.x-p.x,P.y-p.y)<16){hurtPlayer(p.dmg,{slow:p.slow});if(p.slow)sfx('web');p.t=99}}
 eprojs=eprojs.filter(p=>p.t<p.l);
 const inTown=Math.hypot(P.x-CX,P.y-CY)<(z.dun?130:TWR()+40);
 for(const m of mobs){if(m.sq>0)m.sq-=dt;if(m.dead){m.dt-=dt;continue}
  m.hit=Math.max(0,m.hit-dt);m.slow=Math.max(0,(m.slow||0)-dt);m.atkT-=dt;m.x+=m.kbx*dt;m.y+=m.kby*dt;const kd=Math.pow(.002,dt);m.kbx*=kd;m.kby*=kd;
  if(m.stun>0){m.stun-=dt;m.lunge=0;continue}const dx=P.x-m.x,dy=P.y-m.y,d=Math.hypot(dx,dy)||1;const sl=m.slow>0?.55:1;
  if(d>1500&&!m.boss&&!m.ch&&!m.minion){m.lunge=0;continue}/* 멀리 있는 몬스터는 쉬게 해서 폰을 가볍게 */
  if(m.ch){m.ch.t-=dt;if(!m.ch.go){if(m.ch.t<=0){m.ch.go=1;m.ch.t=.45;sfx('dash',{gap:0})}}else{m.x+=Math.cos(m.ch.a)*520*dt;m.y+=Math.sin(m.ch.a)*520*dt;parts.push({x:PX(m.x,m.y),y:PY(m.x,m.y)-m.r,vx:0,vy:0,t:0,l:.3,c:'rgba(255,255,255,.6)',r:m.r*.4});if(d<m.r+16){hurtPlayer(m.atk*1.6);m.ch=null}else if(m.ch.t<=0)m.ch=null}m.vx=Math.cos(m.ch?m.ch.a:0)-Math.sin(m.ch?m.ch.a:0)}
  else if(P.dead<=0&&!inTown&&(d<220||m.aggro&&d<560)){m.aggro=true;const rg=m.d.rng&&!m.boss;
   if(rg){if(d>200){m.x+=dx/d*m.spd*sl*dt;m.y+=dy/d*m.spd*sl*dt}else if(d<120){m.x-=dx/d*m.spd*.6*sl*dt;m.y-=dy/d*m.spd*.6*sl*dt}m.vx=dx-dy;m.shT-=dt;if(m.shT<=0&&d<260){m.shT=rand(1.8,2.6);const a=Math.atan2(dy,dx);eprojs.push({x:m.x,y:m.y,vx:Math.cos(a)*230,vy:Math.sin(a)*230,t:0,l:1.6,dmg:m.atk,c:m.d.rng.c,r:m.d.rng.slow?8:6,slow:m.d.rng.slow});m.lunge=.15}}
   else if(d>m.r+14){m.x+=dx/d*m.spd*sl*dt;m.y+=dy/d*m.spd*sl*dt;m.vx=dx-dy}else if(m.atkT<=0){m.atkT=(m.boss?1.3:1.2)*DIF.cd*(m.cdm||1);hurtPlayer(m.atk);m.lunge=.15}
   if(m.boss&&d<420){m.skT-=dt*(m.hp<m.mhp*.5?1.5:1);if(m.skT<=0){m.skT=m.enr2?2.4:m.enr1?3:3.6;const pl=z.boss.pat.concat(z.dun?['meteor']:['meteor','quake']);bossSkill(m,pick(pl))}}}
  else{m.aggro=false;m.wt-=dt;if(m.wt<=0){m.wt=rand(1.5,4);m.wx=clamp(m.x+rand(-150,150),40,WS-40);m.wy=clamp(m.y+rand(-150,150),40,WS-40)}const wx=m.wx-m.x,wy=m.wy-m.y,wd=Math.hypot(wx,wy);if(wd>6){m.x+=wx/wd*m.spd*.35*dt;m.y+=wy/wd*m.spd*.35*dt;m.vx=wx-wy}}
  const td=Math.hypot(m.x-CX,m.y-CY),safe=z.dun?140:TWR()+60;if(td<safe){m.x=CX+(m.x-CX)/td*safe;m.y=CY+(m.y-CY)/td*safe;m.aggro=false}
  m.x=clamp(m.x,20,WS-20);m.y=clamp(m.y,20,WS-20);m.lunge=Math.max(0,(m.lunge||0)-dt)}
 for(let i=0;i<mobs.length;i++){const a=mobs[i];if(a.dead)continue;for(let j=i+1;j<mobs.length;j++){const b=mobs[j];if(b.dead)continue;const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy),mn=(a.r+b.r)*.85;if(d>0&&d<mn){const push=(mn-d)/2;a.x-=dx/d*push;a.y-=dy/d*push;b.x+=dx/d*push;b.y+=dy/d*push}}}
 mobs=mobs.filter(m=>!m.dead||m.dt>0);
 spawnT-=dt;if(spawnT<=0){const al=mobs.filter(m=>!m.dead&&!m.minion).length,cap=Math.round(((z.dun?32:20)+Math.floor(z.it))*trCap(z));spawnT=z.dun?(al<cap*.6?.18:.35):(al<cap*.6?.35:.6);if(al<cap){spawnMob();if(al<cap*.5)spawnMob()}}
 for(const l of loot){l.t+=dt;const d=Math.hypot(l.x-P.x,l.y-P.y);if(P.dead<=0&&d<90&&l.t>.5){l.x+=(P.x-l.x)*dt*5;l.y+=(P.y-l.y)*dt*5}if(d<24&&l.t>.5){l.got=1;pickLoot(l)}}
 loot=loot.filter(l=>!l.got);
 for(const f of fx){f.t+=dt;if(f.k==='warn'&&f.t>=f.d&&!f.done){f.done=1;fx.push({k:'boom',x:f.x,y:f.y,t:0,d:.4,r:f.r,c:f.ally?(f.c||'#ffd34a'):'#ff7a5c'});if(f.ally&&f.slow)for(const m of mobs)if(!m.dead&&Math.hypot(m.x-f.x,m.y-f.y)<f.r+m.r)m.slow=Math.max(m.slow||0,2);sfx('boom',{gap:0});if(f.ally){for(const m of mobs)if(!m.dead&&Math.hypot(m.x-f.x,m.y-f.y)<f.r+m.r)hitMob(m,f.mult||2.8,f.sk);shake=.2}else{shake=.25;if(Math.hypot(P.x-f.x,P.y-f.y)<f.r)hurtPlayer(f.atk)}burst(f.x,f.y,4,18,f.ally?['#ffd34a','#fff']:['#ff7a5c','#ffcf9a'],260)}}
 fx=fx.filter(f=>f.t<f.d);
 for(const p of parts){p.t+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.g)p.vy+=p.g*dt}parts=parts.filter(p=>p.t<p.l);if(parts.length>500)parts.splice(0,parts.length-500);
 for(const t of texts){t.t+=dt;t.x+=(t.vx||0)*dt;t.y+=t.vy*dt;if(!t.sm)t.vy+=420*dt}texts=texts.filter(t=>t.t<1);
 ambTick(dt,z);thAmbTick(dt,z);
 cam.x+=(PX(P.x,P.y)-cam.x)*Math.min(1,dt*7);cam.y+=(PY(P.x,P.y)-24-camLift(dt)-cam.y)*Math.min(1,dt*7);
 saveT-=dt;if(saveT<=0){saveT=5;save()}}
/* 12/31 요청: 테마별 주변 소리 (박쥐 동굴 물방울, 태엽 공장 톱니 등). 모두 합성, 효과음 크기를 따른다 */
const THAMB={batcave:['drip','bat'],rootwood:['bird','creak'],coral:['wave','bubble'],clock:['tick','gear'],fungus:['bubble','spore'],ash:['wind','ember'],crystal:['chime'],dragon:['rumble','ember'],void:['hum','chime'],forge:['anvil','rumble'],
 meadow:['bird'],lake:['wave'],forest:['bird','creak'],swamp:['frog','bubble'],mine:['drip','anvil'],desert:['wind'],canyon:['wind','hawk'],volcano:['rumble'],snow:['wind','chime'],sky:['wind','bird']};
const THA={t:2,last:''};
function thAmbTick(dt,z){if(!SND.c||SND.mode>=2||!z||paused)return;const L=THAMB[z.th];if(!L)return;THA.t-=dt;if(THA.t>0)return;THA.t=2.5+Math.random()*4.5;let k=L[Math.floor(Math.random()*L.length)];if(k===THA.last&&L.length>1)k=L[(L.indexOf(k)+1)%L.length];THA.last=k;thSnd(k,.6)}
function thSnd(k,v){if(!SND.c||SND.mode>=2)return;const R=Math.random;
 switch(k){
 case'drip':{const f=900+R()*700;tone(f,.09,{to:f*.45,v:.07*v});tone(f*.7,.12,{to:f*.3,v:.025*v,at:.22});break}
 case'bat':for(let i=0;i<7;i++)noise(.035,{f:2200+R()*900,q:3,v:.05*v,at:i*.055});break;
 case'bird':{const b=2300+R()*900;for(let i=0;i<3;i++)tone(b,.07,{w:'triangle',to:b*1.35,v:.04*v,at:i*.11});break}
 case'creak':tone(85+R()*30,.9,{w:'sawtooth',to:68,v:.04*v,lp:420,a:.2});break;
 case'wave':noise(2.4,{ft:'lowpass',f:700,to:260,v:.09*v,a:1});break;
 case'bubble':for(let i=0;i<4;i++)tone(300+R()*400,.07,{v:.045*v,to:600+R()*400,at:i*.09});break;
 case'tick':for(let i=0;i<6;i++)tone(i%2?1500:1900,.03,{w:'square',v:.025*v,lp:3500,at:i*.42});break;
 case'gear':noise(.9,{f:350,to:700,q:6,v:.05*v,a:.2});tone(140,.5,{w:'square',to:110,v:.02*v,lp:500,at:.3});break;
 case'spore':for(let i=0;i<3;i++)tone(900+R()*500,.35,{v:.02*v,a:.1,at:i*.18});break;
 case'wind':noise(3,{f:380,to:900,q:.7,v:.07*v,a:1.2});break;
 case'ember':for(let i=0;i<5;i++)noise(.025,{ft:'highpass',f:4000,v:.05*v,at:R()*.8});break;
 case'chime':[0,4,7].forEach((st,i)=>tone(1568*Math.pow(2,st/12),.9,{w:'triangle',v:.025*v,at:i*.16}));break;
 case'rumble':tone(42,1.6,{w:'sawtooth',to:34,v:.06*v,lp:140,a:.4});noise(1.4,{ft:'lowpass',f:220,v:.08*v,a:.4});break;
 case'hum':tone(110,2.6,{v:.035*v,a:1});tone(164.8,2.6,{v:.025*v,a:1.2,to:155});break;
 case'anvil':[1320,1980,2970].forEach((f,i)=>tone(f,.35-i*.08,{w:i?'triangle':'square',v:.025*v,lp:5000}));break;
 case'frog':for(let i=0;i<2;i++)tone(160,.12,{w:'square',to:120,v:.035*v,lp:700,at:i*.2});break;
 case'hawk':tone(2600,.7,{w:'triangle',to:1500,v:.03*v,a:.05});break;
 }}
/* 12/31 요청: 테마 보스방 — 방 가운데 테마 장식, 보스 등장 때 테마 문구·색·소리 */
const BTH={batcave:{n:'박쥐 동굴',l:'뼈 제단 위로 박쥐 떼가 날아올라요',c:['#3a2f45','#8d7aa8','#d8c9a8'],s:'bat'},rootwood:{n:'나무뿌리 숲',l:'뿌리 왕좌가 꿈틀거려요',c:['#6fa84a','#c3e07a','#7a5233'],s:'creak',g:-40},coral:{n:'산호 동굴',l:'거대한 조개가 입을 열었어요',c:['#ff8fa8','#ffd1dc','#fff6e0'],s:'wave',g:-60},
 clock:{n:'태엽 공장',l:'거대 시계의 톱니가 돌기 시작해요',c:['#d9a441','#f5d27a','#8a6a3a'],s:'tick'},fungus:{n:'버섯 굴',l:'포자 구름이 피어올라요',c:['#b58cff','#7ee0d0','#f0d8ff'],s:'spore',g:-80},ash:{n:'잿빛 폐허',l:'잿더미 속 기사상이 깨어나요',c:['#8a8a8a','#ff9a4a','#3a3a3a'],s:'ember',g:-60},
 crystal:{n:'수정 사원',l:'수정탑이 빛을 뿜어요',c:['#b48cff','#e4d4ff','#8af0ff'],s:'chime',g:-30},dragon:{n:'용의 둥지',l:'금화 더미 위에서 깨어났어요',c:['#ffd75a','#fff1a8','#ff9a3d'],s:'rumble'},void:{n:'경계의 틈',l:'별 사이의 틈이 열렸어요',c:['#3a4cff','#8af0ff','#1a1a40'],s:'hum',g:-100},
 forge:{n:'전설의 대장간',l:'모루에서 불꽃이 튀어요',c:['#ff8a2a','#ffd07a','#ffffff'],s:'anvil'},meadow:{n:'초원',l:'돌 고리의 룬이 빛나요',c:['#9fe07a','#e8ffb0','#7ad0ff'],s:'chime',g:-30},lake:{n:'호수',l:'물의 사당이 출렁여요',c:['#5ac8ff','#c8f0ff','#ffffff'],s:'wave'},
 forest:{n:'숲',l:'고목 그루터기에서 무언가 깨어나요',c:['#6fa84a','#e8ff9a','#8a6a3a'],s:'creak',g:-40},swamp:{n:'늪',l:'마녀의 솥이 끓어 넘쳐요',c:['#9fe04a','#4a7a2a','#d8ff9a'],s:'bubble',g:-50},mine:{n:'광산',l:'광석 수레가 무너져 내려요',c:['#ffd75a','#8af0ff','#ff7ad9'],s:'anvil'},
 desert:{n:'사막',l:'황금 관의 뚜껑이 열려요',c:['#e8c87a','#ffd75a','#b08a4a'],s:'wind'},canyon:{n:'협곡',l:'토템이 울부짖어요',c:['#d07a4a','#ffb07a','#8a4a2a'],s:'hawk'},volcano:{n:'화산',l:'불의 제단이 타올라요',c:['#ff5a2a','#ffb03a','#ffe08a'],s:'rumble',g:-60},
 snow:{n:'설원',l:'얼음 왕좌에 서리가 내려요',c:['#c8f0ff','#ffffff','#8ad0ff'],s:'chime',g:60},sky:{n:'하늘',l:'날개 석상이 빛나요',c:['#ffffff','#ffe08a','#bfe3ff'],s:'wind',g:-40}};
const BPX={},BPF={t:0},BPGLOW={crystal:'#b48cff',void:'#4a6aff',volcano:'#ff6a2a',forge:'#ff8a2a',lake:'#5ac8ff',fungus:'#9a7aff',meadow:'#7ad0ff',dragon:'#ffd75a'};
function bpImg(k){let im=BPX[k];if(!im){im=new Image();im.src='./legacy/boss/bp_'+k+'.png';BPX[k]=im}return im.complete&&im.naturalWidth?im:null}
{const _dd4=drawDecor;drawDecor=function(d,z){if(d.t!=='bossp')return _dd4(d,z);const im=bpImg(d.k);const x=d.px,y=d.py;if(!im)return;const h=d.h,w=h*im.naturalWidth/im.naturalHeight;
 cx.globalAlpha=.45;shadow(x,y-h*.05,w*.46,h*.13);cx.globalAlpha=1;const gl=BPGLOW[d.k],pu=Math.max(0,1-(performance.now()-BPF.t)/1800);
 if(gl||pu>0){cx.globalCompositeOperation='lighter';cx.globalAlpha=(gl?.14+.05*Math.sin(now*2+d.v*6):0)+pu*.45;circ(x,y-h*.45,w*.62,gl||(BTH[d.k]&&BTH[d.k].c[0])||'#fff');cx.globalAlpha=1;cx.globalCompositeOperation='source-over'}
 cx.drawImage(im,x-w/2,y-h*.9,w,h)}}
/* 12/31 요청: 테마 날씨 — 테마마다 날리는 것이 다르다 */
const WTH={batcave:'dust',rootwood:'leaf',coral:'bubble',clock:'spark',fungus:'spore',ash:'ash',crystal:'glint',dragon:'ember',void:'star',forge:'spark',mine:'dust',desert:'sand',canyon:'sand',snow:'snow',swamp:'firefly',volcano:'ember'};
function ambK(z){return (z&&WTH[z.th])||z.amb}
function ambDraw(k,a,al){switch(k){
 /* 12/31 아이디어 98번 확인: 어두운 바닥에서 안 보이던 재·불씨를 밝고 크게 */case'ash':cx.save();cx.translate(a.x,a.y);cx.rotate(now*1.5+a.ph);if(a.ph>6.2){cx.globalCompositeOperation='lighter';cx.fillStyle='#ff9a4a';cx.fillRect(-1.6,-1.6,3.2,3.2)}else{cx.fillStyle=a.ph>3.5?'#d8d4cc':'#a8a29a';cx.fillRect(-3,-1.6,6,3.2)}cx.restore();return true;
 case'ember':{cx.globalCompositeOperation='lighter';const fl=.6+.4*Math.sin(now*9+a.ph*3);cx.globalAlpha=al*fl;const rg=cx.createRadialGradient(a.x,a.y,0,a.x,a.y,6);rg.addColorStop(0,'rgba(255,220,140,1)');rg.addColorStop(.35,'rgba(255,140,40,.8)');rg.addColorStop(1,'rgba(255,80,20,0)');cx.fillStyle=rg;cx.fillRect(a.x-6,a.y-6,12,12);cx.globalCompositeOperation='source-over';return true}
 case'leaf':cx.save();cx.translate(a.x,a.y);cx.rotate(Math.sin(now*2+a.ph)*1.2);ell(0,0,4,2,a.ph>4.5?'#d9a441':a.ph>2.3?'#8fc45a':'#6fa84a');cx.restore();return true;
 case'dust':circ(a.x,a.y,1.3,'rgba(230,210,180,.55)');return true;
 case'bubble':cx.strokeStyle='rgba(220,245,255,.75)';cx.lineWidth=1.2;cx.beginPath();cx.arc(a.x,a.y,2+a.ph%2.5,0,6.283);cx.stroke();circ(a.x-1,a.y-1,.8,'#fff');return true;
 case'spark':cx.globalCompositeOperation='lighter';circ(a.x,a.y,1.6,'#ffd07a');cx.globalAlpha=al*.4;circ(a.x,a.y+4,1.2,'#ff8a2a');cx.globalCompositeOperation='source-over';return true;
 case'sand':cx.globalAlpha=al*.5;cx.fillStyle='#e8c87a';cx.fillRect(a.x,a.y,10+a.ph*2,1.4);return true;
 case'glint':case'star':{cx.globalCompositeOperation='lighter';const tw=.4+.6*Math.abs(Math.sin(now*3+a.ph*2)),c=k==='glint'?(a.ph>3.5?'#e4d4ff':'#8af0ff'):(a.ph>4?'#ffffff':'#8aa8ff'),r=(k==='glint'?3.2:2.4)*tw;cx.globalAlpha=al*tw;cx.fillStyle=c;cx.fillRect(a.x-r,a.y-.6,r*2,1.2);cx.fillRect(a.x-.6,a.y-r,1.2,r*2);circ(a.x,a.y,1.1,'#fff');cx.globalCompositeOperation='source-over';return true}
 }return false}
/* 12/31 요청: 테마 보스 보상 — 테마마다 다른 보상 연출, 골드, 처음 잡으면 테마 기념품(영구 능력치) */
const SOUV={batcave:['박쥐 송곳니 부적','ls',.5,'흡혈'],rootwood:['고목 뿌리 반지','hpP',2,'체력'],coral:['진주 조개 목걸이','defP',2,'방어력'],clock:['황동 톱니 장식','aspd',1.5,'공격 속도'],fungus:['빛버섯 포자병','expP',3,'경험치'],ash:['잿빛 기사 문장','defP',2,'방어력'],crystal:['자수정 파편','crit',1,'치명타 확률'],dragon:['용의 금화 왕관','atkP',2,'공격력'],void:['별 틈의 조각','cdmg',4,'치명타 피해'],forge:['전설의 모루 망치','atkP',2,'공격력'],
 meadow:['룬 조약돌','expP',2,'경험치'],lake:['물고기 석상 조각','hpP',2,'체력'],forest:['반딧불 고목 가지','mspd',2,'이동 속도'],swamp:['마녀 솥 국자','ls',.4,'흡혈'],mine:['반짝이 광석','crit',1,'치명타 확률'],desert:['스카라브 인장','defP',2,'방어력'],canyon:['독수리 토템 깃털','aspd',1.5,'공격 속도'],volcano:['불의 제단 숯','fire',3,'화염 피해'],snow:['얼음 왕좌 조각','ice',3,'냉기 피해'],sky:['황금 날개 깃털','mspd',2,'이동 속도']};
const TGM={dragon:3,mine:2,desert:1.6,forge:1.6};
function souvStats(st){const o=S.souv;if(!o)return;for(const k in o){const v=SOUV[k];if(v&&o[k]>0)st[v[1]]=(st[v[1]]||0)+v[2]}}
function themeBossReward(m,z){try{const th=z&&z.th,BT=BTH[th],SV=SOUV[th];if(!BT||!SV)return;S.souv=S.souv||{};
 const gd=Math.round((60+S.lv*18)*(TGM[th]||1.2));S.gold+=gd;
 for(let i=0;i<(th==='dragon'?90:50);i++){const X=PX(m.x,m.y)+rand(-260,260),Y=PY(m.x,m.y)-rand(260,520);parts.push({x:X,y:Y,vx:rand(-30,30),vy:rand(0,80),t:0,l:rand(1,1.6),c:pick(th==='dragon'?['#ffd75a','#fff1a8','#e8a93a']:BT.c),r:rand(2.4,4.6),g:520})}
 sfx(th==='dragon'?'chest':'loot',{g:3});thSnd(BT.s,1.4);
 setTimeout(()=>wtext(m.x,m.y,120,`${BT.n} 보상! +${fmt(gd)}골드`,'#ffd34a',{big:1}),400);
 const first=!S.souv[th];S.souv[th]=(S.souv[th]||0)+1;
 if(first){recompute();const n=Object.keys(S.souv).filter(k=>SOUV[k]).length;setTimeout(()=>toast(`테마 기념품 「${SV[0]}」 획득! ${SV[3]} +${SV[2]}${SV[1]==='ls'?'':'%'} 영구 · 모은 기념품 ${n}/20`,BT.c[0]),1600);flash=.3;flashC=BT.c[0]}
 else{const bonus=Math.round(gd*.5);S.gold+=bonus;setTimeout(()=>toast(`「${SV[0]}」을(를) 또 찾았어요 · 골드 +${fmt(bonus)}`,BT.c[0]),1600)}}catch(e){}}
function ambTick(dt,z){const k=ambK(z);if(amb.length<(k==='snow'||k==='ash'?70:k==='sand'?46:k==='firefly'||k==='spark'?26:k==='dust'?40:30)&&Math.random()<dt*20){const o={x:rand(-40,W+40),y:k==='ember'||k==='spore'?H+10:rand(-H*.1,H),t:0,l:rand(5,10),ph:Math.random()*7};if(k==='snow'||k==='petal'||k==='ash'||k==='leaf')o.y=rand(-10,H*.75);if(k==='bubble'||k==='spark'||k==='ember'||k==='spore')o.y=rand(H*.25,H+10);if(k==='sand'){o.x=-30;o.l=rand(2.5,4)}amb.push(o)}
 for(const a of amb){a.t+=dt;const s=Math.sin(now*1.5+a.ph);if(k==='snow'){a.x+=(-10+s*14)*dt;a.y+=40*dt}else if(k==='petal'){a.x+=(30+s*20)*dt;a.y+=30*dt}else if(k==='firefly'){a.x+=Math.cos(now+a.ph)*18*dt;a.y+=Math.sin(now*1.3+a.ph)*14*dt}else if(k==='ember'||k==='spore'){a.x+=s*16*dt;a.y-=52*dt}else if(k==='ash'){a.x+=(16+s*12)*dt;a.y+=40*dt}else if(k==='leaf'){a.x+=(18+s*28)*dt;a.y+=34*dt}else if(k==='dust'){a.x+=s*5*dt;a.y+=9*dt}else if(k==='bubble'){a.x+=s*10*dt;a.y-=42*dt}else if(k==='spark'){a.x+=s*22*dt;a.y-=70*dt}else if(k==='sand'){a.x+=210*dt;a.y+=s*12*dt}else if(k==='glint'||k==='star'){a.x+=Math.cos(now*.4+a.ph)*7*dt;a.y+=Math.sin(now*.5+a.ph)*5*dt-4*dt}else{a.x+=8*dt;a.y+=s*6*dt}}
 amb=amb.filter(a=>a.t<a.l&&a.y<H+30&&a.y>-40)}
function pickLoot(l){const it=l.it;if(S.auto&&S.autoSalv&&it.g<S.autoSalv&&!it.u){const d=salv(it);S.mat.dust=(S.mat.dust||0)+d;wtext(P.x,P.y,60,`분해 · 별가루 +${d}`,'#c9b8ff',{sm:1});return}if(S.bag.length>=BAGMAX){const d=salv(it);S.mat.dust=(S.mat.dust||0)+d;toast(`가방이 가득 차서 자동 분해했어요 · 별가루 +${d}`);return}
 it.nw=1;S.bag.push(it);wrAdd(it);S.newb++;toast(`[${GR[it.g].n}] ${it.nm||B[it.b].n} 획득`,it.u?'#ff7ad9':GR[it.g].c);sfx(it.g>=4?'legend':it.g>=3?'big':it.g>=2?'loot':'pick');if(it.g>=3){flash=.35;flashC=GR[it.g].c;burst(P.x,P.y,40,24,[GR[it.g].c,'#fff'],240);if(it.g>=4)shake=.3}}
const salv=it=>[1,2,4,8,15][it.g]+it.e;
const sellP=it=>Math.max(it.bp?Math.round(it.bp*.2):0,Math.round((8+it.ilv*3)*(1+it.g*1.2)*(1+it.e*.3)*(tpk('trade')?1.3:1)*sellK()));
function checkGoals(){let g=GOALS[S.gi];while(g&&g.ok()){const rw=[];for(const k in g.rw){if(k==='gold')S.gold+=g.rw[k];else if(CON[k])S.con[k]=(S.con[k]||0)+g.rw[k];else S.mat[k]=(S.mat[k]||0)+g.rw[k];rw.push((k==='gold'?'골드':CON[k]?CON[k][0]:MAT[k][0])+' '+g.rw[k])}toast(`목표 달성! 보상: ${rw.join(', ')}`,'#a6f28b');sfx('craft');S.gi++;g=GOALS[S.gi]}}

/* ---------- 퀘스트 ---------- */
function qGoalN(q){const g=q.g;return g.n||g.enh||g.set||1}
function qVal(q){const g=q.g,a=S.qa[q.id]||0;if(g.kill||g.craftW||g.craftA||g.cat||g.grade)return a;if(g.boss!=null)return S.bk[g.boss]?1:0;if(g.enh)return Math.max(0,...SLOTS.map(([k])=>S.eq[k]?S.eq[k].e:0));if(g.set)return Math.max(0,...activeSets().map(x=>x.n));if(g.give)return S.mat[g.give]||0;if(g.givec)return S.con[g.givec]||0;return 0}
function qOk(q){return qVal(q)>=qGoalN(q)}
function qDesc(q){const g=q.g,v=Math.min(qVal(q),qGoalN(q)),n=qGoalN(q);if(g.kill)return`${MOBS[g.kill].n} 처치 ${v}/${n}`;if(g.craftW)return`무기 제작 ${v}/${n}`;if(g.craftA)return`방어구 제작 ${v}/${n}`;if(g.cat)return`첨가 재료 넣어 제작 ${v}/${n}`;if(g.grade)return`걸작 이상 제작 ${v}/${n}`;if(g.boss!=null)return`${ZONES[g.boss].boss.n} 처치 (${ZONES[g.boss].n}) ${v}/1`;if(g.enh)return`장비 +${n} 강화 (지금 최고 +${qVal(q)})`;if(g.set)return`같은 세트 ${n}부위 착용 ${v}/${n}`;if(g.give)return`${MAT[g.give][0]} 전달 ${v}/${n}`;if(g.givec)return`${CON[g.givec][0]} 전달 ${v}/${n}`;return''}
function qAvail(k){for(const q of QS){if(q.npc!==k||S.qd[q.id])continue;if(q.id in S.qa)return null;if(q.lv&&S.lv<q.lv)return null;return q}return null}
function qActive(k){return QS.find(q=>q.npc===k&&(q.id in S.qa))||null}
function qKill(t){for(const id in S.qa){const q=QN[id];if(q&&q.g.kill===t)S.qa[id]++}if(S.bounty&&S.bounty.mob===t&&S.bounty.p<S.bounty.n){S.bounty.p++;if(S.bounty.p===S.bounty.n)toast('현상금 목표 달성! 경비대장에게 가 보세요','#a6f28b')}}
function qCraft(b,g,usedCat){for(const id in S.qa){const q=QN[id];if(!q)continue;if(q.g.craftW&&b.s==='weapon')S.qa[id]++;if(q.g.craftA&&['body','head','hands','feet'].includes(b.s))S.qa[id]++;if(q.g.cat&&usedCat)S.qa[id]++;if(q.g.grade&&g>=q.g.grade)S.qa[id]++}}
function giveRw(rw){const out=[];for(const k in rw){const v=rw[k];if(k==='gold')S.gold+=v;else if(k==='exp')gainExp(v);else if(CON[k])S.con[k]=(S.con[k]||0)+v;else S.mat[k]=(S.mat[k]||0)+v;out.push(k==='gold'?`${fmt(v)}골드`:k==='exp'?`경험치 ${fmt(v)}`:`${CON[k]?CON[k][0]:MAT[k][0]} ${v}`)}return out.join(', ')}
function qAccept(id){const q=QN[id];if(!q||S.qd[id]||id in S.qa)return;S.qa[id]=0;toast(`퀘스트 수락: ${q.t}`,'#9be7ff');sfx('rank');qAcceptCard(q)}
function qTurnIn(id){const q=QN[id];if(!q||!(id in S.qa)||!qOk(q))return;if(q.g.give)S.mat[q.g.give]-=q.g.n;if(q.g.givec)S.con[q.g.givec]-=q.g.n;delete S.qa[id];S.qd[id]=1;const t=giveRw(q.rw);toast(`퀘스트 완료! ${t}`,'#a6f28b');sfx('succ',{gap:0});flash=.3;flashC='#fff8d6'}
function makeBounty(){const zi=ZONES[S.zone].dun?0:S.zone,z=ZONES[zi],m=pick(z.mobs),n=10+ri(0,6);return{mob:m,n,p:0,zone:zi,gold:Math.round(MOBS[m].gold*(1+.2*(z.lv+2))*n*2.5),exp:Math.round(need(S.lv)*.22)}}
function npcMark(n){if(n.k==='kael')return S.bounty?(S.bounty.p>=S.bounty.n?'?':'…'):'!';const a=qActive(n.k);if(a)return qOk(a)?'?':'…';return qAvail(n.k)?'!':''}
function trackQ(){const act=Object.keys(S.qa).map(id=>QN[id]).filter(Boolean);act.sort((a,b)=>(qOk(b)-qOk(a))||((b.npc==='runa')-(a.npc==='runa')));return act[0]||null}

/* ---------- 기술 슬롯·액티브 기술 ---------- */
const AS={
 whirl:{n:'회오리 베기',t:'sword',w:'sword',r:1,cd:5,d:'주변의 적을 크게 베어요',b:1},
 guard:{n:'철벽 반격',t:'sword',w:'sword',r:2,cd:9,d:'2초 동안 받는 피해 70% 감소, 맞으면 바로 반격'},
 rush:{n:'돌진 베기',t:'sword',w:'sword',r:4,cd:7,d:'앞으로 돌진하며 지나가는 적을 모두 베어요'},
 combo:{n:'연속 베기',t:'sword',w:'sword',r:6,cd:6,d:'앞쪽을 네 번 빠르게 베어요'},
 quake:{n:'대지 가르기',t:'sword',w:'sword',r:10,cd:12,d:'땅을 내리쳐 앞쪽 적에게 큰 피해, 기절'},
 fan:{n:'부채 화살',t:'bow',w:'bow',r:1,cd:5,d:'화살 일곱 발을 부채꼴로 쏴요',b:1},
 pierce:{n:'꿰뚫는 화살',t:'bow',w:'bow',r:3,cd:6,d:'모든 적을 꿰뚫고 나가는 강한 화살'},
 rapid:{n:'연사',t:'bow',w:'bow',r:5,cd:8,d:'가까운 적에게 화살 여섯 발을 빠르게'},
 trap:{n:'가시 덫',t:'bow',w:null,r:7,cd:12,d:'발밑에 덫을 놓아 밟은 적을 묶고 피해'},
 snipe:{n:'조준 사격',t:'bow',w:'bow',r:11,cd:14,d:'잠깐 조준한 뒤 아주 강한 한 발'},
 star:{n:'별불꽃',t:'magic',w:'staff',r:1,cd:5,d:'목표 지점에 별불꽃을 떨어뜨려요',b:1},
 frostring:{n:'서리 고리',t:'magic',w:'staff',r:4,cd:8,d:'주변을 얼려 피해를 주고 느리게 해요'},
 meteor:{n:'유성우',t:'magic',w:'staff',r:9,cd:14,d:'별똥별 다섯 개를 연달아 떨어뜨려요'},
 hammer:{n:'망치 내려치기',t:'wsmith',w:null,r:3,cd:8,d:'대장장이 망치로 내려쳐 주변 적을 기절시켜요'},
 temper:{n:'즉석 담금질',t:'wsmith',w:null,r:6,cd:25,d:'12초 동안 공격력 +30%'},
 mend:{n:'응급 수선',t:'asmith',w:null,r:3,cd:20,d:'체력 25% 회복, 10초 동안 방어력 +40%'}};
const ASK=Object.keys(AS),WBASE={sword:'whirl',bow:'fan',staff:'star'},WN={sword:'검',bow:'활',staff:'지팡이'};
let asR=k=>(S.as[k]||{r:1}).r,asLearned=k=>S.sk[AS[k].t].r>=AS[k].r;const asNeed=r=>4+r*3;
const asMul=k=>1+.08*(asR(k)-1);
function asXp(k){const o=S.as[k]=S.as[k]||{r:1,x:0};if(o.r>=10)return;o.x++;if(o.x>=asNeed(o.r)){o.x=0;o.r++;toast(`${AS[k].n} 랭크 ${o.r}! 체력·공격력이 올랐어요`,'#ffd34a');sfx('rank');recompute();S.skNew=1}}
function asCd(k){return AS[k].cd*(1-.03*(asR(k)-1))}
function asReady(k){return!!k&&asLearned(k)&&!((P.cd||{})[k]>0)&&(!AS[k].w||wtype()===AS[k].w)}
function nearestMob(R){let tg=null,b=1e9;for(const m of mobs){if(m.dead)continue;const d=Math.hypot(m.x-P.x,m.y-P.y);if(d<R&&d<b){b=d;tg=m}}return tg}
function inCone(m,R,fa,w){const d=Math.hypot(m.x-P.x,m.y-P.y)-m.r;if(d>R)return false;let da=Math.atan2(m.y-P.y,m.x-P.x)-fa;da=Math.atan2(Math.sin(da),Math.cos(da));return Math.abs(da)<w}
function faceTarget(R){const tg=nearestMob(R);if(tg)P.face=Math.atan2(tg.y-P.y,tg.x-P.x);return tg}
/* 스킬·물약·구르기 그림 아이콘 (ui/skill_icons.png, 5칸×4줄) */
const SKI=['whirl','guard','rush','combo','quake','fan','pierce','rapid','trap','snipe','star','frostring','meteor','hammer','temper','mend','dash','pot1','pot2','plus'];
function skIco(k,name){const i=Math.max(0,SKI.indexOf(typeof SKIA!=='undefined'&&SKIA[k]||k));return `<i class="ski${k==='plus'?' plus':''}" style="--x:${i%5};--y:${Math.floor(i/5)}"></i>${name?`<span class="skn">${name}</span>`:''}`}
function castAS(k){if(paused||!P||P.dead>0||!k)return;const a=AS[k];P.cd=P.cd||{};
 if(!asLearned(k)){toast(`${SKN[a.t].n} 랭크 ${a.r}에 배워요`);return}
 if(a.w&&wtype()!==a.w){toast(`${WN[a.w]}을 들어야 쓸 수 있어요`);return}
 if(P.cd[k]>0)return;P.cd[k]=asCd(k);P.gather=null;P.go=null;asXp(k);skXp(a.t,3);const m=asMul(k),sk=a.t==='wsmith'||a.t==='asmith'?WSK[wtype()]:a.t;
 const hid=S.hid||{};
 switch(k){
 case'whirl':fx.push({k:'spin',x:P.x,y:P.y,t:0,d:.45,r:125});P.spin=.45;sfx('swing',{gap:0});for(const o of mobs)if(!o.dead&&Math.hypot(o.x-P.x,o.y-P.y)-o.r<125)hitMob(o,2.4*m,sk);shake=.15;break;
 case'guard':P.guard=2;sfx('clang',{gap:0});fx.push({k:'boom',x:P.x,y:P.y,t:0,d:.35,r:50,c:'#bfe0ff'});break;
 case'rush':{faceTarget(260);P.dx=Math.cos(P.face);P.dy=Math.sin(P.face);P.dash=.3;P.inv=.4;P.rush={hit:new Set(),m};P.swing=.3;sfx('dash',{gap:0});break}
 case'combo':faceTarget(140);P.combo={n:4,t:0,m};break;
 case'quake':{faceTarget(200);const fa=P.face;P.swing=.3;shake=.35;sfx('boom',{gap:0});for(let i=1;i<=3;i++)fx.push({k:'boom',x:P.x+Math.cos(fa)*55*i,y:P.y+Math.sin(fa)*55*i,t:-i*.06,d:.45,r:44+i*8,c:'#e0b080'});for(const o of mobs)if(!o.dead&&inCone(o,190,fa,.7)){hitMob(o,3.4*m,sk);o.stun=1.3}break}
 case'fan':for(let i=-3;i<=3;i++){const an=P.face+i*.16;projs.push({k:'arrow',x:P.x,y:P.y,vx:Math.cos(an)*600,vy:Math.sin(an)*600,t:0,l:.6,m:1.15*m,sk,hit:new Set(),pierce:1})}P.swing=.22;sfx('arrow',{gap:0});break;
 case'pierce':{faceTarget(320);const an=P.face;projs.push({k:'arrow',x:P.x,y:P.y,vx:Math.cos(an)*820,vy:Math.sin(an)*820,t:0,l:.8,m:4*m,sk,hit:new Set(),pierce:99,big:1});P.swing=.25;sfx('arrow',{gap:0});shake=.1;break}
 case'rapid':P.rapid={n:6,t:0,m};break;
 case'trap':fx.push({k:'trap',x:P.x,y:P.y,t:0,d:10,r:46,n:3,m:1.6*m*(hid.trapper?1.5:1),sk:'bow'});sfx('web',{gap:0});break;
 case'snipe':faceTarget(380);P.charge={t:.6,m};sfx('charge',{gap:0});break;
 case'star':{const tg=nearestMob(300);const tx=tg?tg.x:P.x+Math.cos(P.face)*140,ty=tg?tg.y:P.y+Math.sin(P.face)*140;fx.push({k:'warn',x:tx,y:ty,r:110,t:0,d:.35,ally:1,sk,mult:2.8*m});P.swing=.3;sfx('magic',{gap:0});break}
 case'frostring':fx.push({k:'boom',x:P.x,y:P.y,t:0,d:.5,r:135,c:'#bfe8ff'});for(const o of mobs)if(!o.dead&&Math.hypot(o.x-P.x,o.y-P.y)-o.r<135){hitMob(o,1.8*m,sk);o.slow=3}P.swing=.3;sfx('magic',{gap:0});break;
 case'meteor':{const tg=nearestMob(320),cx0=tg?tg.x:P.x+Math.cos(P.face)*150,cy0=tg?tg.y:P.y+Math.sin(P.face)*150;for(let i=0;i<5;i++)fx.push({k:'warn',x:cx0+rand(-70,70),y:cy0+rand(-70,70),r:70,t:-i*.18,d:.55,ally:1,sk,mult:2.2*m});P.swing=.3;sfx('charge',{gap:0});break}
 case'hammer':{const hm=m*(1+S.sk.wsmith.r*.04)*(hid.smithwar?1.3:1);fx.push({k:'boom',x:P.x+Math.cos(P.face)*30,y:P.y+Math.sin(P.face)*30,t:0,d:.45,r:100,c:'#ffb35c'});shake=.3;sfx('clang',{gap:0});sfx('boom',{gap:0});P.swing=.3;for(const o of mobs)if(!o.dead&&Math.hypot(o.x-P.x,o.y-P.y)-o.r<100){hitMob(o,2.8*hm,sk);o.stun=1}break}
 case'temper':P.temper=12;recompute();sfx('quench',{gap:0});burst(P.x,P.y,30,18,['#ffb35c','#fff6c9','#ff7a3d'],160);wtext(P.x,P.y,62,'공격력 상승','#ffb35c',{sm:1});break;
 case'mend':P.hp=Math.min(ST.hp,P.hp+ST.hp*.25);P.mend=10;recompute();sfx('potion',{gap:0});burst(P.x,P.y,30,14,['#9fe3ff','#fff'],120,{g:-120});wtext(P.x,P.y,62,'방어력 상승','#9fe3ff',{sm:1});break}
 hud()}
function useSkill(){castAS(WBASE[wtype()])}
function asTick(dt){if(!P.cd)P.cd={};for(const k in P.cd)P.cd[k]=Math.max(0,P.cd[k]-dt);
 if(P.guard>0)P.guard-=dt;P.cT=Math.max(0,(P.cT||0)-dt);
 for(const b of['temper','mend'])if(P[b]>0){P[b]-=dt;if(P[b]<=0){P[b]=0;recompute()}}
 if(P.rush){if(P.dash>0){for(const o of mobs)if(!o.dead&&!P.rush.hit.has(o)&&Math.hypot(o.x-P.x,o.y-P.y)<o.r+36){P.rush.hit.add(o);hitMob(o,2.2*P.rush.m,'sword')}}else P.rush=null}
 if(P.combo){P.combo.t-=dt;if(P.combo.t<=0){P.combo.t=.13;P.combo.n--;const fa=P.face;P.swing=.12;sfx('swing',{gap:0});fx.push({k:'slash',x:PX(P.x,P.y),y:PY(P.x,P.y)-20,a:sang(fa)+(P.combo.n%2?.5:-.5),t:0,d:.18,r:90,c:'#fff6c9'});for(const o of mobs)if(!o.dead&&inCone(o,92,fa,1.1))hitMob(o,1.05*P.combo.m,'sword');if(P.combo.n<=0)P.combo=null}}
 if(P.rapid){P.rapid.t-=dt;if(P.rapid.t<=0){P.rapid.t=.1;P.rapid.n--;const tg=faceTarget(300);const an=P.face+rand(-.05,.05);projs.push({k:'arrow',x:P.x,y:P.y,vx:Math.cos(an)*700,vy:Math.sin(an)*700,t:0,l:.55,m:.9*P.rapid.m,sk:'bow',hit:new Set(),pierce:0});P.swing=.1;sfx('arrow',{gap:0});if(P.rapid.n<=0)P.rapid=null}}
 if(P.charge){P.charge.t-=dt;if(Math.random()<.6)parts.push({x:PX(P.x,P.y)+rand(-14,14),y:PY(P.x,P.y)-30+rand(-14,14),vx:0,vy:-30,t:0,l:.3,c:'#fff3a6',r:2.5});if(P.charge.t<=0){faceTarget(380);const an=P.face;projs.push({k:'arrow',x:P.x,y:P.y,vx:Math.cos(an)*1100,vy:Math.sin(an)*1100,t:0,l:.6,m:7*P.charge.m,sk:'bow',hit:new Set(),pierce:2,big:1});P.swing=.3;shake=.2;sfx('crit',{gap:0});P.charge=null}}
 for(const f of fx)if(f.k==='trap'&&f.t>0&&f.n>0)for(const o of mobs)if(!o.dead&&Math.hypot(o.x-f.x,o.y-f.y)<f.r+o.r*.5&&!(o.tr>0)){o.tr=1.2;o.stun=o.boss?.6:2;hitMob(o,f.m,f.sk);f.n--;burst(o.x,o.y,10,8,['#c9a36b','#fff'],120);sfx('web',{gap:0});if(f.n<=0){f.t=f.d}}
 for(const o of mobs)if(o.tr>0)o.tr-=dt}
function guardHit(){if(P.cT>0)return;P.cT=.35;sfx('clang',{gap:0});fx.push({k:'boom',x:P.x,y:P.y,t:0,d:.3,r:80,c:'#dfefff'});for(const o of mobs)if(!o.dead&&Math.hypot(o.x-P.x,o.y-P.y)-o.r<90)hitMob(o,1.6*asMul('guard'),'sword');wtext(P.x,P.y,70,'반격!','#bfe0ff',{sm:1})}
function drawTrap(f,p){const a=f.n>0?.9:.3*(1-p);cx.globalAlpha=a;OL='#5a3a24';circ(f.x,f.y,f.r*.7,'rgba(140,100,60,.35)');OL=null;cx.strokeStyle='#8a5a34';cx.lineWidth=3;for(let i=0;i<8;i++){const an=i*Math.PI/4+.2;cx.beginPath();cx.moveTo(f.x+Math.cos(an)*f.r*.3,f.y+Math.sin(an)*f.r*.3);cx.lineTo(f.x+Math.cos(an)*f.r*.75,f.y+Math.sin(an)*f.r*.75);cx.stroke()}cx.globalAlpha=1}

/* ---------- 숨은 칭호·성장 시너지 ---------- */
const HT=[
 {k:'smithwar',n:'전장의 대장장이',h:'검술과 무기 제작을 함께 키우면…',c:()=>S.sk.sword.r>=8&&S.sk.wsmith.r>=8,d:'공격력 +5%, 망치 내려치기 피해 +30%'},
 {k:'trapper',n:'덫사냥꾼',h:'활과 도구, 채집을 함께 키우면…',c:()=>S.sk.bow.r>=8&&S.sk.tool.r>=6&&S.sk.gather.r>=6,d:'가시 덫 피해 +50%, 채집량 +1'},
 {k:'staralch',n:'별빛 연금술사',h:'마법과 연금술을 함께 키우면…',c:()=>S.sk.magic.r>=8&&S.sk.alch.r>=8,d:'최대 체력 +8%, 마법 피해 +8%'},
 {k:'runeknight',n:'룬 기사',h:'검술과 마법 부여를 함께 키우면…',c:()=>S.sk.sword.r>=10&&S.sk.ench.r>=8,d:'치명타 +6%'},
 {k:'windwalk',n:'바람의 방랑자',h:'활과 채집을 아주 많이 하면…',c:()=>S.sk.bow.r>=10&&S.sk.gather.r>=10,d:'이동 속도 +10%'},
 {k:'legend',n:'전설의 장인',h:'무기와 방어구 제작을 끝까지 키우면…',c:()=>S.sk.wsmith.r>=14&&S.sk.asmith.r>=14,d:'전설 등급이 나올 확률 +10%p, 방어력 +5%'},
 {k:'allround',n:'만능 모험가',h:'모든 기술을 고르게 키우면…',c:()=>SK.every(s=>S.sk[s.k].r>=5),d:'공격력·체력·방어력 +5%'}];
function checkHid(){if(!S.hid)S.hid={};let n=0;for(const h of HT)if(!S.hid[h.k]&&h.c()){S.hid[h.k]=1;n++;toast(`숨은 칭호 해금: ${h.n}`,'#ffb3d1');sfx('legend');S.skNew=1}if(n)recompute()}
function hidTitle(){const h=S.hid||{};const order=['legend','allround','runeknight','smithwar','staralch','windwalk','trapper'];for(const k of order)if(h[k])return HT.find(x=>x.k===k).n;return null}
function selfMade(it){return it&&it.c&&it.by===S.name}
function extraStats(st){const h=S.hid||{};
 for(const s of SK){const r=S.sk[s.k].r-1;st.hp+=r*6;if(s.c==='전투')st.atk+=r*.8;else st.def+=r*.3}
 for(const k in S.as||{}){const r=S.as[k].r-1;st.hp+=r*4;st.atk+=r*.4}
 if(selfMade(S.eq.weapon))st.atkP+=S.sk.wsmith.r;for(const k of['head','body','hands','feet'])if(selfMade(S.eq[k]))st.defP+=S.sk.asmith.r*.5;
 if(h.smithwar)st.atkP+=5;if(h.trapper)st.gt+=1;if(h.staralch){st.hpP+=8;if(wtype()==='staff')st.atkP+=8}if(h.runeknight)st.crit+=6;if(h.windwalk)st.mspd+=10;if(h.legend)st.defP+=5;if(h.allround){st.atkP+=5;st.hpP+=5;st.defP+=5}
 if(P&&P.temper>0)st.atkP+=30;if(P&&P.mend>0)st.defP+=40}
function craftRk(k){let c=0;for(const s of SK)if(s.c==='전투')c=Math.max(c,S.sk[s.k].r);return Math.min(20,S.sk[k].r)+Math.floor(c/4)}/* 20 넘는 랭크는 판정·옵션 공식은 그대로 두고 따로 명장 단계 보너스로 준다 */function mastLv(k){return Math.max(0,(S.sk[k]?.r||0)-20)}

/* ---------- 장비 숙련(성장)·정예·심층 ---------- */
const glNeed=l=>Math.floor(60*Math.pow(l+1,1.7));
function gearXp(x){for(const [k] of SLOTS){const it=S.eq[k];if(!it||k==='tool')continue;it.gl=it.gl||0;if(it.gl>=10)continue;it.gx=(it.gx||0)+x;if(it.gx>=glNeed(it.gl)){it.gx=0;it.gl++;toast(`${iname(it)} 손에 익음 Lv ${it.gl}`,GR[it.g].c);if(it.gl>=10&&!it.aw){it.aw=1;if(it.subs.length<maxSubs(it)+1){it.subs.push(rollSub(it.ilv,it.subs.map(x=>x.k),1.3));toast(`${iname(it)} 각성! 옵션이 하나 더 붙었어요`,'#ffd34a');sfx('legend')}}recompute()}}}
function deepOn(){return!!(S.deep&&S.deep[S.zone])}
/* 12/31 요청: 전체 난이도 올리기. 몬스터 체력·공격력을 올리고, 제작 무기로 한 방에 끝나지 않게 '같은 층 일반 몹은 내 평타 3~4대' 아래로 내려가지 않게 한다. 보스·중간 보스는 훨씬 튼튼하게 */
/* 12/31 15:43 요청: 보통 몬스터 5배, 보스·중간 보스 10배 강하게(체력은 그 배수, 공격력은 1.5배: 2배로 올리면 한 대에 쓰러지는 층이 생겨서) *//* 1/1 요청: 체력은 30%에 40% 더 줄여 원래의 42%, 공격력은 30% 올림 (일반·보스 모두) *//* 1/1 18:42 요청: 몬스터 공격력 전체 +50% */const DIF={hp:6.5*.42,atk:2.0*1.3*1.2*1.3*1.5,boss:4,bossAtk:2.25,mid:40,midAtk:3.9,minHits:[7,9],eliteHits:5,bossHits:588,fbossHits:378,midHits:210,cd:.85};
/* 12/31 요청 "몬스터 한방에 죽는디": 몬스터 체력의 기준을 '치명타·속성 피해까지 넣은 실제 한 대'로 잡는다.
   전에는 맨 공격력만 기준이라, 치명타 피해(187% 등)·불/얼음 피해·기술 배율이 붙으면 기술 한 번에 쓰러졌다 */
function pHit(){if(!ST)return 1;const cr=Math.min(1,(ST.crit||0)/100),cd=Math.max(1,(ST.cdmg||150)/100);return Math.max(1,ST.atk*ST.skm*(1+cr*(cd-1))*(1+((ST.fire||0)+(ST.ice||0))/200))}
/* 장비를 바꿔 한 대가 세지면, 이미 나와 있던 몬스터 체력도 그만큼 맞춰 올린다 (남은 체력 비율은 그대로) */
let PH0=0;function mobRescale(){const ph=pHit();if(!PH0){PH0=ph;return}if(ph>PH0*1.25){const k=ph/PH0;for(const m of mobs){if(m.dead)continue;const f=m.hp/m.mhp;m.mhp=Math.round(m.mhp*k);m.hp=Math.max(1,Math.round(m.mhp*f))}}PH0=ph}
setInterval(()=>{try{if(typeof mobs!=='undefined'&&ST)mobRescale()}catch(e){}},1000);
/* 1/1 밸런스: 처음 몇 층(지역 Lv 40 아래)은 몬스터 공격을 줄여 새로 시작한 사람이 쓰러지지 않게. Lv 1에서 40%, Lv 60부터 100% */
/* 1/1 요청(151): 레벨이 그 지역 권장보다 한참 높으면 골드·경험치·장비 드랍을 줄인다(채집은 그대로) */
function gapMul(){const z=ZONES[S.zone];if(!z)return 1;const d=S.lv-(z.lv||1);return d>=60?.05:d>=40?.2:d>=20?.5:1}
function earlyAtk(){const lv=(ZONES[S.zone]||{}).lv||1;return Math.min(1,.4+.6*Math.max(0,lv-1)/59)*(1-Math.min(.35,Math.max(0,lv-120)/500))}
function modMob(o){if(deepOn()){o.lv+=12;o.mhp=Math.round(o.mhp*1.9);o.atk*=1.6;o.deep=1}
 o.mhp=Math.round(o.mhp*DIF.hp);o.atk*=DIF.atk*earlyAtk();const ph=pHit(),z=ZONES[S.zone];
 if(o.boss){o.mhp=Math.round(o.mhp*DIF.boss);o.atk*=DIF.bossAtk;o.mhp=Math.max(o.mhp,Math.round(ph*(z&&z.dun?DIF.bossHits:DIF.fbossHits)));return}
 o.mhp=Math.max(o.mhp,Math.round(ph*rand(DIF.minHits[0],DIF.minHits[1])));
 if(Math.random()<(deepOn()?.12:.07)){o.elite=1;o.mhp=Math.round(o.mhp*3.2);o.atk*=1.5;o.r*=1.25;o.name='정예 '+o.name;o.mhp=Math.max(o.mhp,Math.round(ph*DIF.eliteHits))}}
/* 보스·중간 보스 광폭화: 체력 50% 아래에서 분노(공격력·속도·공격 빈도 상승), 보스는 25% 아래에서 한 번 더 */
function bossRage(dt){for(const m of mobs){if(m.dead||!(m.boss||m.mid))continue;const f=m.hp/m.mhp;
 if(!m.enr1&&f<.5){m.enr1=1;m.atk*=1.3;m.spd*=1.2;m.cdm=.75;wtext(m.x,m.y,m.r*2.6,'분노!','#ff4d6d',{big:1});shake=Math.max(shake,.35);sfx('boss');burst(m.x,m.y,m.r,30,['#ff4d6d','#ffb03a','#fff'],260)}
 if(m.boss&&!m.enr2&&f<.25){m.enr2=1;m.atk*=1.25;m.spd*=1.1;m.cdm=.6;wtext(m.x,m.y,m.r*2.6,'광폭화!','#ff2a4a',{big:1});shake=Math.max(shake,.5);sfx('boom');flash=.35;flashC='#ff4d6d'}}}
function onKill(m){ptjKill(m.t);stDrop(m);dexAdd(m.t);cntAdd('kill');if(m.elite)cntAdd('elite');if(m.boss)cntAdd('boss');gearXp(Math.max(1,Math.round(m.lv*(m.elite?4:m.boss?20:1))));
 if(m.elite){addMat('dust',2+ZONES[S.zone].it,m.x,m.y);loot.push({x:m.x,y:m.y,it:genDrop(m.lv,Math.random()<.35),t:0});gainExp(Math.round(m.d.exp*(1+.25*(m.lv-1))*3))}
 if(m.deep&&Math.random()<.15)addMat(pick(['star','dust','essence','silk','frost']),1,m.x,m.y);
 checkHid()}

/* ---------- 화면을 눌러 채집·대화 ---------- */
const tp={id:null,x:0,y:0,t:0};
cv.addEventListener('pointerdown',e=>{if(tp.id===null){tp.id=e.pointerId;tp.x=e.clientX;tp.y=e.clientY;tp.t=performance.now()}},true);
cv.addEventListener('pointerup',e=>{if(e.pointerId!==tp.id)return;tp.id=null;if(paused||!P||P.dead>0)return;if(Math.hypot(e.clientX-tp.x,e.clientY-tp.y)>12||performance.now()-tp.t>450)return;tapWorld(e.clientX,e.clientY)},true);
cv.addEventListener('pointercancel',e=>{if(e.pointerId===tp.id)tp.id=null},true);
function tapWorld(sx,sy){const BW=W/ZM,BH=H/ZM;const px=sx/ZM-BW/2+cam.x,py=sy/ZM-BH/2+cam.y;let best=null,bd=46;
 for(const n of npcs){const d=Math.hypot(n.px-px,n.py-30-py);if(d<bd){bd=d;best={k:'npc',o:n}}}
 for(const n of nodes){if(n.left<=0)continue;const hh=n.k==='tree'?45:14;const d=Math.hypot(n.px-px,n.py-hh-py);if(d<bd){bd=d;best={k:'node',o:n}}}
 if(!best)return;P.go=best;P.gather=null;const o=best.o;fx.push({k:'boom',x:o.x,y:o.y,t:0,d:.3,r:26,c:'#ffffff'});sfx('click')}
/* ---------- 자동 사냥 (12월 30일) ---------- */
const AUTO={hold:0,potT:0,skT:0,st:0,lx:0,ly:0};
function autoClear(x0,y0,x1,y1){const d=Math.hypot(x1-x0,y1-y0),n=Math.ceil(d/40);for(let i=1;i<n;i++){const t=i/n;if(!canAt(x0+(x1-x0)*t,y0+(y1-y0)*t,10))return false}return true}
/* 12/31: 자동 사냥이 기둥·장식에 막히면 칸 지도에서 길을 찾아 돌아간다(7층 시작 방에서 기둥 뒤에 묶이던 문제) */
const GP={k:'',t:0,pts:null};
/* 가운데가 구덩이·기둥인 방(도넛·구덩이 모양)에서는 방 한가운데 대신 가장 가까운 걸을 수 있는 곳을 목표로 */
function snapWalk(x,y){if(!WMAP||canAt(x,y,14))return{x,y};for(let r=CELL;r<=CELL*8;r+=CELL/2)for(let k=0;k<16;k++){const a=k/16*6.283,nx=x+Math.cos(a)*r,ny=y+Math.sin(a)*r;if(canAt(nx,ny,14))return{x:nx,y:ny}}return{x,y}}
function gridPath(x0,y0,x1,y1){const W=WMAP,n=W.n,g=W.g,c0=Math.floor(x0/CELL)+Math.floor(y0/CELL)*n,c1=Math.floor(x1/CELL)+Math.floor(y1/CELL)*n;if(c0===c1)return[{x:x1,y:y1}];
 const prev=new Int32Array(n*n).fill(-1);prev[c0]=c0;const q=new Int32Array(n*n);let h=0,tl=0;q[tl++]=c0;let found=false,cnt=0;
 let cg=c1;const tw=canAt(x1,y1,12);while(h<tl&&cnt<60000){const c=q[h++];cnt++;if(c===c1||!tw&&Math.hypot((c%n+.5)*CELL-x1,(((c/n)|0)+.5)*CELL-y1)<170){found=true;cg=c;break}const cx=c%n,cy=(c/n)|0;
  for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const nx=cx+dx,ny=cy+dy;if(nx<0||ny<0||nx>=n||ny>=n)continue;const nc=ny*n+nx;if(prev[nc]>=0||g[nc]!==1)continue;if(dx&&dy&&(g[cy*n+nx]!==1||g[ny*n+cx]!==1))continue;prev[nc]=c;q[tl++]=nc}}
 if(!found)return null;const pts=[];let c=cg;while(c!==c0){pts.unshift({x:(c%n+.5)*CELL,y:(((c/n)|0)+.5)*CELL});c=prev[c]}if(tw&&pts.length)pts[pts.length-1]={x:x1,y:y1};return pts.length?pts:[{x:x1,y:y1}]}
function autoMove(x,y){if(WMAP&&!autoClear(P.x,P.y,x,y)){const k=Math.floor(x/CELL)+','+Math.floor(y/CELL);if(GP.k!==k||now-GP.t>2||!GP.pts){GP.k=k;GP.t=now;GP.pts=gridPath(P.x,P.y,x,y)}const ps=GP.pts;if(ps&&ps.length){let j=0;for(let i=Math.min(ps.length-1,12);i>=0;i--)if(autoClear(P.x,P.y,ps[i].x,ps[i].y)){j=i;break}while(ps.length>1&&j>0){ps.shift();j--}if(Math.hypot(ps[0].x-P.x,ps[0].y-P.y)<30&&ps.length>1)ps.shift();x=ps[0].x;y=ps[0].y}}
 autoMove0(x,y)}
function autoMove0(x,y){const dx=x-P.x,dy=y-P.y,d=Math.hypot(dx,dy)||1,sp=165*(1+ST.mspd/100)*(P.slow>0?.6:1),nx=P.x+dx/d*sp*PDT,ny=P.y+dy/d*sp*PDT;
 if(canAt(nx,P.y,12))P.x=nx;if(canAt(P.x,ny,12))P.y=ny;P.face=Math.atan2(dy,dx);P.walk+=Math.min(sp,260)*PDT*.095;P.moving=true}
function autoBtn(){const zb=$('zoomB');if(zb&&S)zb.textContent=zoomLbl();const b=$('autoB');if(!b)return;b.classList.toggle('on',!!S.auto);b.innerHTML=S.auto?'자동 <b>켬</b>':'자동 <b>끔</b>'}
function autoTick(dt){if(!S.auto||paused||!P||P.dead>0)return;const[,,il]=inDir();if(il>.18){AUTO.hold=1.2;return}if(AUTO.hold>0){AUTO.hold-=dt;return}
 AUTO.potT-=dt;const th=(S.autoPot==null?45:S.autoPot)/100;{const np=(S.con.pot1||0)+(S.con.pot2||0)+(S.con.pot3||0);if(!np&&P.hp<ST.hp*.25&&ZONES[S.zone].dun&&!(AUTO.backT>now)){AUTO.backT=now+30;P.toTownMsg='물약이 떨어져서 마을로 돌아왔어요 · 물약을 사거나 만들어 두세요';P.toTown=1;return}}if(th>0&&AUTO.potT<=0&&P.hp<ST.hp*th&&((S.con.pot1||0)+(S.con.pot2||0)+(S.con.pot3||0))>0){AUTO.potT=2.5;usePot()}
 const wt=wtype(),R=WR[wt];let tg=null,b=1e9;
 if(WMAP){const vs=WMAP.vis.size;if(AUTO.pv!==vs||AUTO.pw2!==WMAP){AUTO.pv=vs;AUTO.pw2=WMAP;AUTO.pt=now}/* 1/1: 싸우는 중·줍는 중에는 '길을 못 찾음' 시계를 멈춘다(보스전이 길어도 딴 데로 가지 않게) */if(AUTO.busy>now)AUTO.pt=now;if(now-(AUTO.pt||now)>45&&!(AUTO.force>now)){AUTO.force=now+25;AUTO.pt=now;AUTO.path=null;AUTO.rt=0}}const forcing=WMAP&&AUTO.force>now;
 const cr0=WMAP&&roomAt(P.x,P.y),roomLeft=cr0&&mobs.some(m=>!m.dead&&m.room===cr0.i),trav=WMAP&&(!roomLeft||forcing),rad0=WMAP?(forcing?150:trav?240:620):(S.autoG!==0?430:620);for(const m of mobs){if(m.dead||(m.askip||0)>now)continue;if(WMAP&&cr0&&m.room!=null&&m.room!==cr0.i&&!m.boss)continue;const d=Math.hypot(m.x-P.x,m.y-P.y)-m.r;/* 12/31: 다음 방으로 가는 길에는 쫓아오는 몬스터와 바로 옆 몬스터만 상대한다 */if(WMAP&&trav&&!m.aggro&&!m.boss&&!(cr0&&m.room===cr0.i)&&d>110)continue;const inR=cr0&&m.room===cr0.i&&!forcing;if((d<rad0||inR&&d<900||m.boss&&d<900)&&d<b&&(d<R+20||autoClear(P.x,P.y,m.x,m.y))){b=d;tg=m}}
 /* 1/1: 보스방에 들어왔는데 보스가 멀리 있으면(900 밖) 멈춰 서 있지 말고 보스에게 간다 */if(!tg&&cr0){for(const m of mobs){if(m.dead||!(m.boss||m.mid))continue;const inRoom=m.room===cr0.i||Math.abs(m.x-cr0.cx)<cr0.w/2+40&&Math.abs(m.y-cr0.cy)<cr0.h/2+40;const d=Math.hypot(m.x-P.x,m.y-P.y)-m.r;if(inRoom&&d<3000&&d<b){b=d;tg=m}}}
 /* 1/1 요청: 보스·중간 보스, 그리고 한 번 붙은 몬스터는 쓰러질 때까지 목표를 바꾸지 않는다 */{const L=AUTO.lock;if(L&&L.dead){if(L.boss||L.mid||L.elite)AUTO.lootT=now+(L.boss||L.mid?12:5);AUTO.lock=null}else if(L&&mobs.includes(L)&&Math.hypot(L.x-P.x,L.y-P.y)<1500&&(AUTO.lockT||0)>now){tg=L;b=Math.hypot(L.x-P.x,L.y-P.y)-L.r}else AUTO.lock=null;
  if(tg&&!AUTO.lock&&(tg.boss||tg.mid||b<R+60)){AUTO.lock=tg;AUTO.lockT=now+(tg.boss||tg.mid?120:20)}if(tg)AUTO.busy=now+3}
 AUTO.skT-=dt;if(tg&&b<R+150&&AUTO.skT<=0){const ks=[WBASE[wt],...(S.slots||[])].filter(Boolean);for(const k of ks){if(!asReady(k))continue;if(k==='mend'&&P.hp>ST.hp*.6)continue;castAS(k);AUTO.skT=.7;break}}
 if(P.go&&P.go.k==='node'&&!P.gather){const mv0=Math.hypot(P.x-AUTO.lx,P.y-AUTO.ly);AUTO.lx=P.x;AUTO.ly=P.y;if(mv0<.3){AUTO.gs=(AUTO.gs||0)+dt;if(AUTO.gs>1.5){AUTO.gs=0;P.go.o.askip=now+30;P.go=null}}else AUTO.gs=0;return}
 if(P.gather||P.go||P.dash>0)return;
 const mv=Math.hypot(P.x-AUTO.lx,P.y-AUTO.ly);AUTO.lx=P.x;AUTO.ly=P.y;
 AUTO.dbg=tg?'tg:'+Math.round(b):'none';if(tg){if(b>R*.8){if((AUTO.side||0)>now){const a=Math.atan2(tg.y-P.y,tg.x-P.x)+AUTO.sdir*1.2;autoMove(P.x+Math.cos(a)*120,P.y+Math.sin(a)*120)}else autoMove(tg.x,tg.y);if(mv<.3){AUTO.st+=dt;if(AUTO.st>1.2){AUTO.st=0;if(tg.boss||tg.mid||AUTO.lock===tg){AUTO.side=now+.7;AUTO.sdir=Math.random()<.5?-1:1;AUTO.sk2=(AUTO.sk2||0)+1;if(AUTO.sk2>8&&!tg.boss&&!tg.mid){tg.askip=now+6;AUTO.lock=null;AUTO.sk2=0}}else{tg.askip=now+6}}}else{AUTO.st=0;AUTO.sk2=0}}return}
 const lootT=(AUTO.lootT||0)>now;let lb=null,ld=lootT?1000:forcing?200:WMAP&&trav?260:420;for(const l of loot){if((l.askip||0)>now)continue;const d=Math.hypot(l.x-P.x,l.y-P.y);if(d<ld&&autoClear(P.x,P.y,l.x,l.y)){ld=d;lb=l}}if(lb){AUTO.dbg='loot';AUTO.busy=now+2;if(ld<110){lb.x+=(P.x-lb.x)*PDT*6;lb.y+=(P.y-lb.y)*PDT*6}autoMove(lb.x,lb.y);if(mv<.3){AUTO.ls=(AUTO.ls||0)+PDT;if(AUTO.ls>1){AUTO.ls=0;lb.askip=now+10}}else AUTO.ls=0;return}
 if(S.autoG!==0&&!forcing){let nb=null,nd=WMAP?260:700;for(const n of nodes){if(n.left<=0||(n.askip||0)>now)continue;const d=Math.hypot(n.x-P.x,n.y-P.y);if(d<nd&&autoClear(P.x,P.y,n.x,n.y)){nd=d;nb=n}}if(nb){P.go={k:'node',o:nb};return}}
 if(lootT&&loot.some(l=>(l.askip||0)<=now&&Math.hypot(l.x-P.x,l.y-P.y)<1400)){const l=loot.filter(l=>(l.askip||0)<=now).sort((a,c)=>Math.hypot(a.x-P.x,a.y-P.y)-Math.hypot(c.x-P.x,c.y-P.y))[0];autoMove(l.x,l.y);if(mv<.3){AUTO.ls=(AUTO.ls||0)+PDT;if(AUTO.ls>1.5){AUTO.ls=0;l.askip=now+10}}return}
 autoRoam(dt,mv)}
/* 12/30 요청: 자동 사냥이 제자리만 돌지 않고 던전 끝(보스방 문)까지 간다. 필드에서는 넓게 돌아다닌다 */
function segD(x,y,sg){const[x0,y0,x1,y1]=sg,dx=x1-x0,dy=y1-y0,l=dx*dx+dy*dy||1,t=Math.max(0,Math.min(1,((x-x0)*dx+(y-y0)*dy)/l));return Math.hypot(x-(x0+dx*t),y-(y0+dy*t))}
function dunAdj(W){if(W._adj)return W._adj;const A=W.rooms.map(()=>[]);for(const[a,b,segs]of W.links){let dr=null;for(const D of W.doors)if(segs.some(sg=>segD(D.x,D.y,sg)<70)){dr=D;break}const via=[segs[0][2],segs[0][3]],d0=dr?segD(dr.x,dr.y,segs[0])<segD(dr.x,dr.y,segs[1]):0;A[a.i].push({to:b.i,via,door:dr,dfirst:d0});A[b.i].push({to:a.i,via,door:dr,dfirst:!d0})}return W._adj=A}
function dunRoute(W,from){const A=dunAdj(W),pass=e=>!e.door||e.door.open||(e.door.kind==='key'&&W.key)||(e.door.kind==='gate'&&!e.door.boss);
 const prev=new Map([[from,null]]),q=[from];let goal=null,stopDoor=null;while(q.length){const c=q.shift();if(c!==from&&!W.vis.has(c)&&W.rooms[c].main){goal=c;break}/* 본 길(보스방 쪽) 방을 먼저, 곁방은 건너뛴다 */for(const e of A[c]){if(prev.has(e.to))continue;if(!pass(e)){if(e.door&&e.door.boss&&!stopDoor)stopDoor={D:e.door,from:c};continue}prev.set(e.to,{c,e});q.push(e.to)}}
 /* 가 볼 방이 없으면: 아직 살아 있는 보스가 있으면 보스방 문, 아니면 몬스터가 남은 방 */
 if(goal==null){if(stopDoor&&!(W.boss&&W.boss.cleared)){goal=stopDoor.from}else{let bd=1e9;for(const[c]of prev){if(c===from)continue;const R=W.rooms[c];const alive=mobs.some(m=>!m.dead&&Math.abs(m.x-R.cx)<R.w/2&&Math.abs(m.y-R.cy)<R.h/2);if(alive){const d=Math.hypot(R.cx-P.x,R.cy-P.y);if(d<bd){bd=d;goal=c}}}}}
 if(goal==null)return null;const pts=[];let c=goal;while(c!==from){const st=prev.get(c);if(!st)break;const R=W.rooms[c],e=st.e,dp=e.door?{x:e.door.x,y:e.door.y,door:e.door}:null;pts.unshift(snapWalk(R.cx,R.cy));if(dp&&!e.dfirst)pts.unshift(dp);pts.unshift({x:e.via[0],y:e.via[1]});if(dp&&e.dfirst)pts.unshift(dp);c=st.c}
 if(goal===stopDoor?.from&&!W.vis.has(W.boss.i))pts.push({x:stopDoor.D.x,y:stopDoor.D.y,stop:stopDoor.D});return pts}
function autoRoam(dt,mv){AUTO.rt=(AUTO.rt||0)-dt;
 if(WMAP){const W=WMAP,R=roomAt(P.x,P.y);if(R)AUTO.cr=R.i;
  if(!AUTO.path||!AUTO.path.length||AUTO.rt<=0||AUTO.pw!==W||!(AUTO.path[0].door&&!AUTO.path[0].door.open)&&!autoClear(P.x,P.y,AUTO.path[0].x,AUTO.path[0].y)&&(AUTO.nc=(AUTO.nc||0)+dt)>1.2){AUTO.rt=8;AUTO.nc=0;AUTO.pw=W;let from=AUTO.cr;if(from==null||!W.rooms[from]){let bd=1e9;for(const Q of W.rooms){const d=Math.hypot(Q.cx-P.x,Q.cy-P.y);if(d<bd){bd=d;from=Q.i}}}
   const pts=dunRoute(W,from);AUTO.path=pts||[];/* 12/31: 다시 길을 잡을 때 이미 지나온 지점(방 가운데)으로 되돌아가지 않는다(넓은 쉼터 방에서 왔다 갔다 하던 문제) */while(AUTO.path.length>1){const a0=AUTO.path[0],a1=AUTO.path[1];if(Math.hypot(P.x-a1.x,P.y-a1.y)<Math.hypot(a0.x-a1.x,a0.y-a1.y)-20&&!(a0.door&&!a0.door.open))AUTO.path.shift();else break}/* 방 가운데서 출발하지 않아도 되면 첫 지점은 건너뛴다 */if(AUTO.path.length>1&&autoClear(P.x,P.y,AUTO.path[1].x,AUTO.path[1].y)&&!AUTO.path[0].door)AUTO.path.shift()}
  /* 다음 지점이 바로 보이면 지금 지점은 건너뛴다(기둥에 막힌 모서리에 묶이지 않게) */while(AUTO.path.length>1&&!(AUTO.path[0].door&&!AUTO.path[0].door.open)&&autoClear(P.x,P.y,AUTO.path[1].x,AUTO.path[1].y))AUTO.path.shift();
  const pt=AUTO.path[0];if(!pt)return;
  if(pt.soft&&Math.hypot(pt.x-P.x,pt.y-P.y)<260){AUTO.path.shift();return}
  if(pt.stop){if(pt.stop.open){AUTO.path.shift();return}if(Math.hypot(pt.x-P.x,pt.y-P.y)<pt.stop.hw+150){P.moving=false;if((AUTO.bt||0)<now){AUTO.bt=now+25;toast('자동 사냥: 보스방 문 앞에 왔어요 · 준비되면 「문 열기」를 눌러 주세요','#ffd27a')}return}}
  {const D=NEARDOOR;if(D&&!D.open&&D.kind==='gate'){if(!D.boss){P.moving=false;AUTO.dw=(AUTO.dw||0)+dt;if(AUTO.dw>.8){AUTO.dw=0;openGate(D);AUTO.rt=0}return}else if(!(W.boss&&W.boss.cleared)&&AUTO.path.some(q=>q.stop)){/* 12/31: 보스방 문 옆을 지나가기만 할 때는 멈추지 않는다(아직 안 가 본 방이 남았는데 문 앞에 서 버리던 문제) */P.moving=false;if((AUTO.bt||0)<now){AUTO.bt=now+25;toast('자동 사냥: 보스방 문 앞에 왔어요 · 준비되면 「문 열기」를 눌러 주세요','#ffd27a')}return}}}
  if(pt.door&&pt.door.open&&Math.hypot(pt.x-P.x,pt.y-P.y)<90){AUTO.path.shift();return}
  if(Math.hypot(pt.x-P.x,pt.y-P.y)<55){AUTO.path.shift();AUTO.st=0;return}
  autoMove(pt.x,pt.y);if(mv<.3){AUTO.st+=dt;if(AUTO.st>1.6){AUTO.st=0;AUTO.sc=(AUTO.sc||0)+1;if(AUTO.sc>=2&&AUTO.path.length>1&&!pt.door){AUTO.path.shift();AUTO.sc=0;return}AUTO.path=null;AUTO.rt=0;const a=Math.random()*6.28;for(let k=0;k<8;k++){const x=P.x+Math.cos(a+k)*60,y=P.y+Math.sin(a+k)*60;if(canAt(x,y,12)){P.x=x;P.y=y;break}}}}else AUTO.st=0;return}
 /* 필드: 마을 밖을 넓게 돈다 */
 if(TOWN&&Math.hypot(P.x-CX,P.y-CY)<500&&!AUTO.wp){}
 if(!AUTO.wp||Math.hypot(AUTO.wp.x-P.x,AUTO.wp.y-P.y)<60||AUTO.rt<-12){AUTO.rt=0;AUTO.wp=null;for(let k=0;k<24&&!AUTO.wp;k++){const a=Math.random()*Math.PI*2,d=k<12?rand(600,1100):rand(250,600),x=P.x+Math.cos(a)*d,y=P.y+Math.sin(a)*d;if(x<120||y<120||x>WS-120||y>WS-120)continue;if(TOWN&&Math.hypot(x-CX,y-CY)<700)continue;if(canAt(x,y,14)&&autoClear(P.x,P.y,x,y))AUTO.wp={x,y}}if(!AUTO.wp)return}
 autoMove(AUTO.wp.x,AUTO.wp.y);if(mv<.3){AUTO.st+=dt;if(AUTO.st>1.4){AUTO.st=0;AUTO.wp=null}}else AUTO.st=0}
function pAuto(){const th=S.autoPot==null?45:S.autoPot;const opt=v=>`<button class="btn${th===v?'':' o'}" data-a="autopot" data-v="${v}">${v?v+'% 아래':'안 씀'}</button>`;
 return `<div class="card"><div class="row"><h3 class="sp">자동 사냥</h3><button class="btn${S.auto?'':' o'}" data-a="autotog">${S.auto?'켜짐':'꺼짐'}</button></div><p class="muted">가까운 몬스터를 찾아가 싸우고, 쓸 수 있는 스킬을 알아서 써요. 떨어진 아이템도 주워요. 조이스틱을 움직이면 잠깐 직접 조종하고, 손을 떼면 다시 자동으로 돌아와요.</p></div>
 <div class="card"><h3>물약 자동 사용</h3><p class="muted">체력이 이만큼 아래로 내려가면 물약을 마셔요.</p><div class="btns">${[0,30,45,60].map(opt).join('')}</div></div>
 <div class="card"><div class="row"><h3 class="sp">싸울 몬스터가 없으면 자동 채집</h3><button class="btn${S.autoG!==0?'':' o'}" data-a="autog">${S.autoG!==0?'켜짐':'꺼짐'}</button></div><p class="muted">던전에서는 몬스터를 정리하며 아직 안 가 본 방으로 계속 나아가고, 중간 보스 문은 알아서 열어요. 보스방 문 앞에서는 멈추고 알려 드려요. 필드에서는 마을 밖을 넓게 돌아다녀요.</p></div>
 <div class="card"><h3>자동 사냥 중 주운 장비 자동 분해</h3><p class="muted">고른 등급보다 낮은 장비는 줍자마자 별가루로 바꿔요. 보스 고유 장비는 분해하지 않아요.</p><div class="btns">${[[0,'안 함'],[1,'일반'],[2,'고급까지'],[3,'희귀까지']].map(([v,n])=>`<button class="btn${(S.autoSalv||0)===v?'':' o'}" data-a="autosalv" data-v="${v}">${n}</button>`).join('')}</div></div>`}
let FCH=[];
function bossChest(m,z){const c={x:m.x,y:m.y+30,kind:'boss',open:false,id:900+S.bosses,room:-1,tmp:1,z:S.zone,w:WMAP};chestG(c);FCH.push(c);decor.push({t:'chest',c,x:c.x,y:c.y,s:1,v:0,px:PX(c.x,c.y),py:PY(c.x,c.y)});decor.sort((a,b)=>a.py-b.py);setTimeout(()=>toast(`보스가 ${CHG[c.g].n} 보물상자를 남겼어요!`,CHG[c.g].c),900)}
function fchTick(){if(!FCH.length)return;FCH=FCH.filter(c=>c.z===S.zone&&c.w===WMAP&&!(c.open&&performance.now()/1000-c.ot>60));for(const c of FCH)if(!c.open&&P.dead<=0&&Math.hypot(P.x-c.x,P.y-c.y)<60)openChest(c)}
function goTick(dt){fchTick();econTick(dt);qolTick(dt);autoTick(dt);if(!P.go)return;const[,,il]=inDir();if(il>.18){P.go=null;return}const o=P.go.o,dx=o.x-P.x,dy=o.y-P.y,d=Math.hypot(dx,dy);
 if(P.go.k==='node'&&o.left<=0){P.go=null;return}
 if(d<(P.go.k==='npc'?56:44)){const g=P.go;P.go=null;P.moving=false;if(g.k==='npc')openNpc(o);else{P.face=Math.atan2(dy,dx);P.gather={n:o,t:0,d:1.1*(1-psv('c_quick')*.04),s:0}}return}
 const sp=165*(1+ST.mspd/100)*(P.slow>0?.6:1);P.x+=dx/d*sp*PDT;P.y+=dy/d*sp*PDT;P.face=Math.atan2(dy,dx);P.walk+=Math.min(sp,260)*dt*.095;P.moving=true}

/* ---------- 강화석 (무기: 오리하르콘, 방어구: 에르늄) ---------- */
Object.assign(CON,{ori1:['오리하르콘 강화석','무기 강화에 써요'],ori2:['고급 오리하르콘 강화석','무기 강화 성공률 +10%p'],ori3:['최고급 오리하르콘 강화석','무기 강화 성공률 +20%p'],ori4:['축복받은 오리하르콘 강화석','성공하면 +1~3 단계 상승'],
 er1:['에르늄 강화석','방어구 강화에 써요'],er2:['고급 에르늄 강화석','방어구 강화 성공률 +10%p'],er3:['최고급 에르늄 강화석','방어구 강화 성공률 +20%p'],er4:['축복받은 에르늄 강화석','성공하면 +1~3 단계 상승']});
const STB=[0,0,10,20,5];
/* 강화 확률: +1~+5는 90%, +6부터 급격히 어려워짐. 강화석·숫돌은 +6 이상에서 비율로만 보정 */
function enRate(it,sp){const e=it.e,base=RATE[e];const w=(ENO.whet?1:0)+(ENO.whet2?2:0)+(ENO.whet3?3:0);
 if(e<5)return Math.min(100,base+STB[sp.t]+w*3+(it.p||0));
 const mul=(1+[0,0,.1,.25,.05][sp.t])*(1+w*.05);const pity=Math.min(base*.5,it.p||0);return Math.min(95,+(base*mul+pity+townEnB(it)).toFixed(1))}
const SPO=[['atkP','공격력',8],['crit','치명타 확률',4],['cdmg','치명타 피해',18],['ls','흡혈',2],['aspd','공격 속도',7],['hpP','최대 체력',9],['defP','방어력',9],['mspd','이동 속도',5],['fire','불꽃 속성 피해',10],['ice','서리 속성 피해',8],['expP','경험치 획득',10]];
const SPN=Object.fromEntries(SPO.map(x=>[x[0],x[1]]));
function spSync(it){it.sp=it.sp||[];const need=Math.max(0,it.e-5);const out=[];while(it.sp.length>need)it.sp.pop();
 while(it.sp.length<need){const wpn=B[it.b].s==='weapon';const pool=SPO.filter(x=>!it.sp.some(y=>y.k===x[0])&&(wpn?!['defP','hpP'].includes(x[0]):!['atkP','cdmg','fire','ice'].includes(x[0])));const o=pick(pool.length?pool:SPO);const lv=it.sp.length+1;
  const v=+(o[2]*(1+it.g*.15)*(1+lv*.12)*rand(.85,1.15)).toFixed(1);it.sp.push({k:o[0],v});out.push(o[1]+' +'+v+'%')}return out}
function stFam(it){const s=B[it.b].s;return s==='weapon'||s==='tool'||s==='ring'?'ori':'er'}
function stPick(it){const f=stFam(it);let t=ENO.st||1;if(!(S.con[f+t]>0)){for(const k of[1,2,3,4])if(S.con[f+k]>0){t=k;break}}return{f,t,k:f+t,have:S.con[f+t]>0}}
function stDrop(m){const t=ZONES[S.zone].it;const fam=Math.random()<.5?'ori':'er';let n=0,tier=1;
 if(m.boss){n=ri(2,4);tier=t>=4?3:t>=2?2:1}else if(m.elite){n=Math.random()<.5?1:0;tier=t>=3?2:1}else if(Math.random()<.04+t*.01){n=1;tier=t>=5&&Math.random()<.2?2:1}
 if(n){S.con[fam+tier]=(S.con[fam+tier]||0)+n;wtext(m.x,m.y,44,`+${CON[fam+tier][0]}${n>1?' ×'+n:''}`,fam==='ori'?'#ffb35c':'#9fd3ff',{sm:1})}
 if((m.boss&&Math.random()<.35)||(m.elite&&Math.random()<.06)){const k=(Math.random()<.5?'ori':'er')+'4';S.con[k]=(S.con[k]||0)+1;toast(`${CON[k][0]}을 얻었어요!`,'#ffe066');sfx('legend')}}
const CONV2={ori1:40,ori2:160,ori3:520,ori4:2400,er1:40,er2:160,er3:520,er4:2400};
/* ---------- 광석·합금·첨가재 ---------- */
Object.assign(MAT,{copper:['구리 광석','#c87533'],bluestone:['청석','#6f9fd8'],moonstone:['월광석','#cfd8ff'],gold:['금광석','#ffcf4a'],darkiron:['흑철 광석','#4a4f5c'],rubyore:['홍옥 원석','#ff5c6b'],obsidian:['흑요석','#5b4a7a'],crystalore:['수정 원석','#c9b3ff'],iceore:['빙결석','#a9e0ff'],
 bronze:['청동 주괴','#d08a4a'],steel:['강철 주괴','#9aa7b8'],moonsteel:['은월 합금','#dfe6ff'],starsteel:['별철 합금','#ffd76a'],frostmith:['빙결 미스릴','#8fe0ff'],flux:['정련 융제','#e8c9a0'],plan:['장인의 도면','#f2e6c8']});
CATA.push({k:'flux',q:1,d:'판정 칸이 20% 넓어짐'},{k:'plan',q:1,d:'등급이 한 단계 더 오를 확률 +30%'},{k:'bronze',q:2,d:'기본 능력치 +8%'},{k:'steel',q:2,d:'기본 능력치 +12%'},{k:'moonsteel',q:1,d:'기본 능력치 +15%, 흡혈 옵션'},{k:'starsteel',q:1,d:'기본 능력치 +20%'},{k:'frostmith',q:1,d:'기본 능력치 +25%, 서리 옵션'},
 {k:'rubyore',q:1,d:'치명타 옵션이 반드시 붙음'},{k:'moonstone',q:2,d:'흡혈 옵션이 반드시 붙음'},{k:'obsidian',q:1,d:'공격력 % 옵션이 반드시 붙음'},{k:'crystalore',q:1,d:'옵션 한 줄 추가 확률 +50%'});
const CATM={bronze:1.08,steel:1.12,moonsteel:1.15,starsteel:1.2,frostmith:1.25};
const FORCE=[['essence','fire'],['frost','ice'],['frostmith','ice'],['moonsteel','ls'],['rubyore','crit'],['moonstone','ls'],['obsidian','atkP']];
function catMul(){let m=1;for(const k in CATM)if(MG.cats[k])m=Math.max(m,CATM[k]);return m}
const ALLOY=[{k:'bronze',m:{copper:3,ore:1},lv:1},{k:'steel',m:{ore:4,darkiron:1},lv:5},{k:'moonsteel',m:{silver:2,moonstone:2},lv:8},{k:'starsteel',m:{star:2,gold:1,darkiron:1},lv:11},{k:'frostmith',m:{mithril:2,iceore:2},lv:14}];
const ZORE=[{copper:.3},{copper:.15,bluestone:.18},{moonstone:.16,bluestone:.1},{gold:.12,darkiron:.18},{rubyore:.12,gold:.1,darkiron:.12},{copper:.2,bluestone:.08},{obsidian:.14,crystalore:.12,darkiron:.12},{iceore:.2,crystalore:.06}];
ZONES.forEach((z,i)=>{const o=ZORE[i]||{};const tot=Object.values(z.go).reduce((a,b)=>a+b,0)+Object.values(o).reduce((a,b)=>a+b,0);const sc=tot>.92?.92/tot:1;for(const k in z.go)z.go[k]*=sc;for(const k in o)z.go[k]=(z.go[k]||0)+o[k]*sc});
const MATV={wood:3,fiber:3,herb:4,glowherb:14,ore:6,silver:18,star:60,mithril:90,jelly:4,leather:6,feather:8,essence:22,fur:18,cloth:20,scale:40,spore:8,silk:30,frost:45,dust:12,copper:5,bluestone:12,moonstone:26,gold:40,darkiron:34,rubyore:70,obsidian:60,crystalore:80,iceore:55,bronze:30,steel:70,moonsteel:120,starsteel:240,frostmith:300,flux:40,plan:150};
const CONV={pot1:20,pot2:70,pot3:260,elix:120,frostpot:120,luck:150,whet:60,whet2:220,whet3:700,ward:600,rune:180,rune2:260,rune3:900};
function smelt(k){const a=ALLOY.find(x=>x.k===k);if(!a)return;if(S.sk.wsmith.r<a.lv){toast(`무기 제작 랭크 ${a.lv}에 제련할 수 있어요`);return}for(const m in a.m)if((S.mat[m]||0)<a.m[m]){toast('광석이 모자라요');return}for(const m in a.m)S.mat[m]-=a.m[m];S.mat[k]=(S.mat[k]||0)+1;skXp('wsmith',4);sfx('clang');toast(`${MAT[k][0]} 1개 완성`,MAT[k][1])}

/* ---------- 게임 시간(하루 24분)·아르바이트 ---------- */
function gDay(){return Math.floor((S.gt||0)/1440)}function gHour(){return Math.floor(((S.gt||0)%1440)/60)}
function timeTick(dt){S.gt=(S.gt||480)+dt}
function dayTint(){const h=((S.gt||0)%1440)/60;if(h>=7&&h<17)return null;if(h>=17&&h<19)return['rgba(255,140,60,',(h-17)/2*.18];if(h>=5&&h<7)return['rgba(255,170,110,',(7-h)/2*.16];return['rgba(20,30,80,',.32]}
const PTJ={dorna:{n:'공방 아르바이트',from:9,to:16,k:'make'},miru:{n:'약초 가게 아르바이트',from:7,to:14,k:'give'},kael:{n:'경비대 아르바이트',from:12,to:21,k:'hunt'},runa:{n:'별샘 심부름',from:10,to:18,k:'deliver'}};
function ptjRank(k){const c=(S.ptjc||{})[k]||0;return c>=30?2:c>=10?1:0}
const PTJR=['초급','중급','고급'];
function ptjMake(k){const z=ZONES[S.zone],rk=ptjRank(k),t=z.it,q=[1,1.6,2.4][rk];const d=gDay();
 if(k==='dorna'){const ores=Object.keys(z.go).filter(x=>MAT[x]);const m=ores.length?ores[d%ores.length]:'ore';return{k,day:d,zone:S.zone,kind:'give',m,n:Math.round((4+t*2)*q),gold:Math.round((60+t*80)*q),exp:Math.round(need(S.lv)*.06*q)}}
 if(k==='miru'){const m=d%2?'herb':(z.gh>0?'glowherb':'fiber');return{k,day:d,zone:S.zone,kind:'give',m,n:Math.round((5+t*2)*q),gold:Math.round((50+t*70)*q),exp:Math.round(need(S.lv)*.06*q)}}
 if(k==='kael'){const mob=pick(z.mobs);return{k,day:d,zone:S.zone,kind:'hunt',mob,n:Math.round((8+t*3)*q),p:0,gold:Math.round((80+t*100)*q),exp:Math.round(need(S.lv)*.1*q)}}
 const tz=ZONES.map((x,i)=>[x,i]).filter(([x,i])=>!x.dun&&i!==S.zone&&S.vis[i]&&S.lv>=x.lv);if(!tz.length)return{k,day:d,zone:S.zone,kind:'give',m:'wood',n:6,gold:60+t*60,exp:Math.round(need(S.lv)*.05)};
 const [tzz,ti]=pick(tz);return{k,day:d,zone:S.zone,kind:'deliver',to:ti,gold:Math.round((120+tzz.it*120)*q),exp:Math.round(need(S.lv)*.1*q)}}
function ptjOpen(k){const h=gHour(),p=PTJ[k];return h>=p.from&&h<p.to}
function ptjCard(n){const k=n.k,p=PTJ[k];if(!p)return'';S.ptj=S.ptj||{};const cur=S.ptj[k];const done=(S.ptjd||{})[k]===gDay();
 const dl=S.ptjDel;let h='';if(dl&&dl.to===S.zone&&n.k==='runa')h+=`<div class="card qc"><b>심부름 물건 도착</b><p>${esc(ZONES[dl.from].n)}에서 보낸 꾸러미군요. 잘 받았어요!</p><div class="btns"><button class="btn w" data-a="ptjdel">전해 주기</button></div></div>`;
 if(cur&&cur.day===gDay()){const ok=cur.kind==='give'?(S.mat[cur.m]||0)>=cur.n:cur.kind==='hunt'?cur.p>=cur.n:cur.kind==='deliver'?!!cur.dv:false;
  const what=cur.kind==='give'?`${MAT[cur.m][0]} ${cur.n}개 가져오기 (보유 ${S.mat[cur.m]||0})`:cur.kind==='hunt'?`${MOBS[cur.mob].n} ${cur.n}마리 처치 (${cur.p}/${cur.n})`:`${ZONES[cur.to].n} 별샘지기에게 꾸러미 전하기${cur.dv?' (완료)':''}`;
  return h+`<div class="card qc"><b>${p.n} · ${PTJR[ptjRank(k)]}</b><p>${esc(what)}</p><div class="muted">23시 전까지 보고 · 보상 하나를 골라요</div><div class="btns">${ok?`<button class="btn w" data-a="ptjrw" data-k="${k}" data-r="g">골드 ${fmt(cur.gold*1.5)}</button><button class="btn w" data-a="ptjrw" data-k="${k}" data-r="e">경험치 ${fmt(cur.exp*1.5)}</button><button class="btn w" data-a="ptjrw" data-k="${k}" data-r="i">재료 꾸러미</button>`:'<button class="btn" disabled>아직이에요</button>'}</div></div>`}
 if(done)return h+`<div class="card empty-n">오늘 ${p.n}는 끝났어요. 내일 ${p.from}시부터 다시 받아요.</div>`;
 if(!ptjOpen(k))return h+`<div class="card empty-n">${p.n}는 ${p.from}시~${p.to}시에 받아요. 지금은 ${gHour()}시예요.</div>`;
 return h+`<div class="card qc"><b>${p.n} · ${PTJR[ptjRank(k)]}</b><p>오늘 일을 도와줄래요? 여러 번 할수록 더 어렵고 보상이 큰 일을 맡겨요.</p><div class="btns"><button class="btn" data-a="ptjtake" data-k="${k}">일 받기</button></div></div>`}
function ptjAct(a,k,r){S.ptj=S.ptj||{};S.ptjc=S.ptjc||{};S.ptjd=S.ptjd||{};
 if(a==='take'){S.ptj[k]=ptjMake(k);if(S.ptj[k].kind==='deliver'){S.ptjDel={from:S.zone,to:S.ptj[k].to,k};toast(`${ZONES[S.ptj[k].to].n}에 꾸러미를 전해 주세요`)}return}
 if(a==='del'){const dl=S.ptjDel;if(dl&&S.ptj[dl.k]){S.ptj[dl.k].dv=1;S.ptjDel=null;toast('꾸러미를 전했어요. 맡긴 사람에게 보고하세요')}return}
 if(a==='rw'){const c=S.ptj[k];if(!c)return;if(c.kind==='give'){if((S.mat[c.m]||0)<c.n)return;S.mat[c.m]-=c.n}
  if(r==='g'){S.gold+=Math.round(c.gold*1.5);toast(`${fmt(Math.round(c.gold*1.5))}골드 받았어요`)}else if(r==='e')gainExp(Math.round(c.exp*1.5));else{const t=ZONES[S.zone].it;const pool=Object.keys(ZORE[S.zone]||{copper:1});for(let i=0;i<2+t;i++){const m=pick(pool.concat(['flux','dust']));S.mat[m]=(S.mat[m]||0)+1}if(t>=3&&Math.random()<.4)S.mat.plan=(S.mat.plan||0)+1;toast('재료 꾸러미를 받았어요')}
  S.ptjc[k]=(S.ptjc[k]||0)+1;S.ptjd[k]=c.day;delete S.ptj[k];sfx('succ');skXp(k==='dorna'?'wsmith':k==='miru'?'alch':k==='kael'?WSK[wtype()]:'gather',6)}}
function ptjKill(t){const c=(S.ptj||{}).kael;if(c&&c.kind==='hunt'&&c.mob===t&&c.p<c.n)c.p++}

/* ---------- 마을 상점 ---------- */
function townZ(){const z=ZONES[S.zone];if(!z.dun){S.lastTown=S.zone;return S.zone}return S.lastTown!=null?S.lastTown:0}
function shopStock(zi){const z=ZONES[zi],t=z.it,d=gDay(),r=seeded(zi*977+d*31+7);const gmax=t>=4?3:t>=2?2:1;const items=[];
 const pool=Object.keys(B).filter(k=>B[k].t<=t&&B[k].t>=Math.max(1,t-1));for(let i=0;i<5;i++){const bk=pool[Math.floor(r()*pool.length)];const g=Math.min(gmax,Math.floor(r()*(gmax+1)));items.push({id:'s'+i,bk,g,v:+(.95+r()*.1).toFixed(3)})}
 const con=['ori1','er1',t>=3&&'ori2',t>=3&&'er2',t>=5&&'ori3',t>=5&&'er3','pot1',t>=2&&'pot2',t>=6&&'pot3','whet',t>=3&&'whet2',t>=5&&'whet3',t>=4&&'ward','rune',t>=3&&'rune2',t>=5&&'rune3',t>=2&&'elix'].filter(Boolean);
 const mats=['flux',t>=3&&'plan','dust',...Object.keys(ZORE[zi]||{}),t>=2&&'bronze',t>=3&&'steel',t>=4&&'moonsteel',t>=5&&'starsteel',t>=3&&'essence',t>=4&&'frost'].filter(Boolean);
 return{items,con,mats:[...new Set(mats)],t}}
const shopBuyMul=t=>1.6-t*.06;
/* 1/1 요청: 마을 상점 값을 '벌리는 돈'에 맞춘다. 재어 본 한 시간 사냥 수입 ≈ 지역 레벨×8,000골드(11층 약 60만, 19층 약 122만, 31층 약 200만).
   기준: 회복 물약 1개 = 그 지역 사냥 약 5초, 장비 1개 = 약 30분, 되팔기 = 산 값의 20% 또는 그 지역 시세 */
function incMin(lv){return Math.max(300,133*(lv||1))}
function PFZ(zi){const z=ZONES[zi]||ZONES[0];return Math.max(1,incMin(z.lv)*.08/30)}
function sellK(){return 1+PFZ(townZ())*.1}
function shGP(o,zi){return Math.round(gearPrice(o.bk,o.g,o.v)*shopBuyMul(ZONES[zi].it)*PFZ(zi)*4)}
function gearPrice(bk,g,v){const b=B[bk];return Math.round((8+b.t*8*3)*(1+g*1.2)*v*4.2)}
function shopSellMul(it,zi){const t=ZONES[zi].it,bt=B[it.b].t;let m=.5+t*.1;if(bt>t+1)m*=.55;if(it.g>=3&&t>=4)m*=1.35;if(it.g>=3&&t<=2)m*=.7;return m}
function matSell(k,zi){return Math.max(1,Math.round((MATV[k]||5)*(.45+ZONES[zi].it*.07)*(tpk('trade')?1.3:1)*(1+PFZ(zi)*.1)))}
function matBuy(k,zi){return Math.round((MATV[k]||5)*shopBuyMul(ZONES[zi].it)*1.6*PFZ(zi)*(tpk('mine')?.75:1)*(tpk('trade')?.8:1))}
function conBuy(k,zi){return Math.round((CONV[k]||CONV2[k]||50)*shopBuyMul(ZONES[zi].it)*1.3*PFZ(zi)*(/^pot/.test(k)?.6*Math.min(1,.5+(ZONES[zi].lv||1)/80):1)*(tpk('alch')?.6:1)*(tpk('trade')?.8:1))}
function shopBought(zi){S.sb=S.sb||{};const key=zi+':'+gDay();if(S.sb.k!==key)S.sb={k:key,ids:{}};return S.sb.ids}

/* ---------- 거래소 (지금은 이 기기 안의 가상 모험가들, 나중에 서버로 바꿔 끼울 수 있게 MARKET 한 곳에 모음) ---------- */
const SELLERS=['하늘빛 리아','떠돌이 무쇠','별줍는 토토','은방울 세라','바람개비 준','달빛 미카','망치손 보르','고양이발 니나','새벽 사냥꾼 휘','작은 연금술사 포포'];
const MARKET={
 _st(){S.mk=S.mk||{list:[],mine:[],earn:0,t:0,idx:{}};return S.mk},
 fair(o){return (o.it?gearPrice(o.it.b,o.it.g,o.it.v||1)*(1+o.it.e*.35)*.9:(MATV[o.m]||5)*o.n*1.25)*sellK()},
 refresh(force){const s=this._st();const nowT=Date.now();if(!force&&nowT-s.t<90000&&s.list.length)return;s.t=nowT;const tier=Math.max(1,...ZONES.filter((z,i)=>S.vis[i]).map(z=>z.it));
  s.list=s.list.filter(o=>Math.random()<.5).slice(0,8);while(s.list.length<14){const r=Math.random();let o;
   if(r<.55){const pool=Object.keys(B).filter(k=>B[k].t<=Math.min(5,tier+1));const bk=pick(pool);const g=Math.min(4,rollGrade([40,32,18,8,2]));const it=mkItem(bk,g,{ilv:B[bk].t*8+ri(0,6)});it.e=Math.random()<.4?ri(1,Math.min(12,3+B[bk].t*2)):0;it.c=Math.random()<.5?1:0;it.by=it.c?pick(SELLERS):'';o={id:'m'+(S.uid++),it}}
   else{const pool=Object.keys(MATV).filter(k=>MAT[k]);const m=pick(pool);o={id:'m'+(S.uid++),m,n:ri(1,6)}}
   o.seller=pick(SELLERS);o.price=Math.max(5,Math.round(this.fair(o)*rand(.75,1.35)));s.list.push(o)}},
 list(){this.refresh();return this._st().list},
 buy(id){const s=this._st(),o=s.list.find(x=>x.id===id);if(!o)return'gone';if(S.gold<o.price)return'gold';if(o.it&&S.bag.length>=BAGMAX)return'bag';S.gold-=o.price;if(o.it){o.it.id=S.uid++;S.bag.push(o.it);S.newb++}else S.mat[o.m]=(S.mat[o.m]||0)+o.n;s.list=s.list.filter(x=>x!==o);return'ok'},
 post(o){const s=this._st();if(s.mine.length>=6)return'full';const fee=Math.max(1,Math.round(o.price*.02));if(S.gold<fee)return'fee';S.gold-=fee;o.id='y'+(S.uid++);o.at=Date.now();s.mine.push(o);return'ok'},
 cancel(id){const s=this._st(),o=s.mine.find(x=>x.id===id);if(!o)return;if(o.it){if(S.bag.length>=BAGMAX)return'bag';o.it.nw=1;S.newb=(S.newb||0)+1;S.bag.push(o.it)}else S.mat[o.m]=(S.mat[o.m]||0)+o.n;s.mine=s.mine.filter(x=>x!==o);return'ok'},
 tick(){const s=this._st();for(const o of s.mine.slice()){if(Date.now()-o.at<20000)continue;const ratio=o.price/Math.max(1,this.fair(o));const p=ratio<=.9?.5:ratio<=1.1?.25:ratio<=1.4?.08:.01;if(Math.random()<p){s.mine=s.mine.filter(x=>x!==o);const got=Math.round(o.price*.92);s.earn+=got;toast(`거래소: ${o.it?iname(o.it):MAT[o.m][0]+' ×'+o.n} 판매됨 (+${fmt(got)}골드 받을 수 있어요)`,'#8fe08a')}else o.at=Date.now()}},
 collect(){const s=this._st();const g=s.earn;S.gold+=g;s.earn=0;return g}};
let mkT=0;function econTick(dt){timeTick(dt);mkT+=dt;if(mkT>20){mkT=0;MARKET.tick()}
 const h=gHour();if(S.ptj)for(const k in S.ptj){const c=S.ptj[k];if(c.day!==gDay()||h>=23){delete S.ptj[k];toast(`${PTJ[k].n} 시간이 지났어요`);if(S.ptjDel&&S.ptjDel.k===k)S.ptjDel=null}}}

/* ---------- 상점·거래소 화면 ---------- */
let SHT='town',mkSel=null;
function pShop(){const zi=townZ(),z=ZONES[zi];let h=`<div class="tabs"><button class="${SHT==='town'?'on':''}" data-a="sht" data-k="town">${esc(z.n)} 상점</button><button class="${SHT==='smelt'?'on':''}" data-a="sht" data-k="smelt">제련</button><button class="${SHT==='mk'?'on':''}" data-a="sht" data-k="mk">거래소</button></div>`;
 if(SHT==='town'){const st=shopStock(zi),bo=shopBought(zi);h+=`<div class="card"><div class="muted">${esc(z.n)} · 마을 등급 ${st.t} · 지금 ${gHour()}시 · 물건은 하루마다 바뀌어요. 등급이 높은 마을일수록 좋은 물건을 팔고, 좋은 장비를 비싸게 사 줘요.</div></div>`;
  h+=`<div class="card"><h3>장비</h3>${st.items.map(o=>{const b=B[o.bk],pr=shGP(o,zi);return`<div class="row shr"><span style="color:${GR[o.g].c}">${icoOf(o.bk)} ${GR[o.g].n} ${esc(b.n)}</span>${bo[o.id]?'<span class="muted">팔림</span>':`<button class="btn" data-a="shbuy" data-t="g" data-k="${o.id}">${fmt(pr)}골드</button>`}</div>`}).join('')}</div>`;
  h+=`<div class="card"><h3>소모품</h3>${st.con.map(k=>`<div class="row shr"><span>${icoOf(k)} ${esc(CON[k][0])} <span class="muted">${esc(CON[k][1])}</span></span><button class="btn" data-a="shbuy" data-t="c" data-k="${k}">${fmt(conBuy(k,zi))}골드</button></div>`).join('')}</div>`;
  h+=`<div class="card"><h3>제작 재료·첨가재</h3>${st.mats.map(k=>`<div class="row shr"><span>${matIco(k)} ${esc(MAT[k][0])} <span class="muted">보유 ${S.mat[k]||0}</span></span><button class="btn" data-a="shbuy" data-t="m" data-k="${k}">${fmt(matBuy(k,zi))}골드</button></div>`).join('')}</div>`;
  const ks=Object.keys(S.mat).filter(k=>S.mat[k]>0&&MAT[k]);h+=`<div class="card"><h3>재료 팔기</h3>${ks.length?ks.map(k=>`<div class="row shr"><span>${matIco(k)} ${esc(MAT[k][0])} ×${S.mat[k]}</span><button class="btn o" data-a="shsell" data-k="${k}" data-n="1">1개 ${fmt(matSell(k,zi))}</button><button class="btn o" data-a="shsell" data-k="${k}" data-n="all">모두 ${fmt(matSell(k,zi)*S.mat[k])}</button></div>`).join(''):'<div class="muted">팔 재료가 없어요</div>'}<p class="muted">장비는 가방에서 고른 뒤 판매를 누르면 이 마을 시세로 팔려요.</p></div>`}
 else if(SHT==='smelt'){h+=`<div class="card"><h3>제련</h3><p class="muted">광석을 녹여 합금 주괴를 만들어요. 주괴를 제작에 첨가하면 기본 능력치가 오르고, 희귀 원석은 특별한 옵션을 붙여 줘요. 제련하면 무기 제작 랭크가 올라요.</p>${ALLOY.map(a=>`<div class="row shr"><span>${matIco(a.k)} <b>${esc(MAT[a.k][0])}</b> <span class="muted">${Object.entries(a.m).map(([m,n])=>`${MAT[m][0]} ${S.mat[m]||0}/${n}`).join(' · ')} · 랭크 ${a.lv}</span></span><button class="btn w" data-a="smelt" data-k="${a.k}" ${S.sk.wsmith.r>=a.lv&&Object.entries(a.m).every(([m,n])=>(S.mat[m]||0)>=n)?'':'disabled'}>제련</button></div>`).join('')}</div>`}
 else{const s=MARKET._st();const L=MARKET.list();h+=`<div class="card"><div class="row"><div class="sp muted">다른 모험가들이 올린 물건이에요. 시세는 계속 움직여요. 판매 수수료 5%.</div>${s.earn>0?`<button class="btn w" data-a="mkcol">판매 대금 ${fmt(s.earn)} 받기</button>`:''}</div></div>`;
  h+=`<div class="card"><h3>매물</h3>${L.map(o=>`<div class="row shr"><span>${o.it?`<b style="color:${GR[o.it.g].c}">${icoIt(o.it,26)} ${esc(iname(o.it))}</b>`:`${matIco(o.m)} ${esc(MAT[o.m][0])} ×${o.n}`} <span class="muted">${esc(o.seller)}</span></span><button class="btn" data-a="mkbuy" data-k="${o.id}">${fmt(o.price)}</button></div>`).join('')}<div class="btns"><button class="btn o" data-a="mkref">새로 고침</button></div></div>`;
  h+=`<div class="card"><h3>내 판매 목록 ${s.mine.length}/6</h3>${s.mine.length?s.mine.map(o=>`<div class="row shr"><span>${o.it?esc(iname(o.it)):esc(MAT[o.m][0])+' ×'+o.n} · ${fmt(o.price)}골드</span><button class="btn o" data-a="mkcan" data-k="${o.id}">내리기</button></div>`).join(''):'<div class="muted">올린 물건이 없어요</div>'}</div>`;
  const it=sel!=null?findIt(sel):null;const cand=S.bag.slice(0,24);
  h+=`<div class="card"><h3>올리기</h3><p class="muted">장비를 고르면 시세가 나와요. 시세보다 싸게 올리면 빨리 팔려요.</p><div class="grid">${cand.map(x=>itBtn(x,{a:'mksel',sel:mkSel===x.id,noUp:1})).join('')}</div>${mkSel!=null&&S.bag.find(x=>x.id===mkSel)?(()=>{const x=S.bag.find(y=>y.id===mkSel),f=Math.round(MARKET.fair({it:x}));return`<div class="btns">${[.85,1,1.2].map(r=>`<button class="btn w" data-a="mkpost" data-k="${mkSel}" data-p="${Math.round(f*r)}">${fmt(Math.round(f*r))}골드${r<1?' (빨리)':r>1?' (비싸게)':' (시세)'}</button>`).join('')}</div>`})():''}</div>`}
 return h}
function matIco(k){return (typeof artIco==='function'&&artIco(k,20))||`<span class="mi" style="--c:${MAT[k][1]}"></span>`}
function shopClick(a,b){const zi=townZ();
 switch(a){case'sht':SHT=b.dataset.k;return true;
 case'shbuy':{const t=b.dataset.t,k=b.dataset.k;if(t==='g'){const st=shopStock(zi),o=st.items.find(x=>x.id===k),bo=shopBought(zi);if(!o||bo[k])return true;const pr=shGP(o,zi);if(S.gold<pr){toast(goldMsg(pr),'#ffb3b3');return true}if(S.bag.length>=BAGMAX){toast('가방이 가득 찼어요');return true}S.gold-=pr;const it=mkItem(o.bk,o.g,{v:o.v});it.bp=pr;it.nw=1;S.newb=(S.newb||0)+1;S.bag.push(it);S.newb++;bo[k]=1;toast(`${iname(it)} 구매`)}
  else if(t==='c'){const pr=conBuy(k,zi);if(S.gold<pr){toast(goldMsg(pr),'#ffb3b3');return true}S.gold-=pr;S.con[k]=(S.con[k]||0)+1;toast(`${CON[k][0]} 구매`)}
  else{const pr=matBuy(k,zi);if(S.gold<pr){toast(goldMsg(pr),'#ffb3b3');return true}S.gold-=pr;S.mat[k]=(S.mat[k]||0)+1;toast(`${MAT[k][0]} 구매`)}sfx('loot');return true}
 case'shsell':{const k=b.dataset.k,n=b.dataset.n==='all'?S.mat[k]:1;if(!(S.mat[k]>=n))return true;S.mat[k]-=n;const g=matSell(k,zi)*n;S.gold+=g;toast(`${fmt(g)}골드 받았어요`);sfx('loot');return true}
 case'smelt':smelt(b.dataset.k);return true;
 case'mkref':MARKET.refresh(true);return true;
 case'mkbuy':{const r=MARKET.buy(b.dataset.k);toast({ok:'구매했어요',gold:goldMsg(),bag:'가방이 가득 찼어요',gone:'이미 팔렸어요'}[r]);if(r==='ok')sfx('loot');return true}
 case'mksel':mkSel=+b.dataset.id;return true;
 case'mkpost':{const id=+b.dataset.k,x=S.bag.find(y=>y.id===id);if(!x)return true;if(x.lk){toast('잠긴 장비는 올릴 수 없어요');return true}const r=MARKET.post({it:x,price:+b.dataset.p});if(r==='full'){toast('한 번에 6개까지 올릴 수 있어요');return true}if(r==='fee'){toast(goldMsg(Math.max(1,Math.round(+b.dataset.p*.02)))+' (등록 수수료 2%)','#ffb3b3');return true}S.bag=S.bag.filter(y=>y!==x);mkSel=null;toast('거래소에 올렸어요');return true}
 case'mkcan':{const r=MARKET.cancel(b.dataset.k);if(r==='bag')toast('가방이 가득 찼어요');return true}
 case'mkcol':{const g=MARKET.collect();toast(`${fmt(g)}골드 받았어요`);sfx('loot');return true}
 case'ptjtake':ptjAct('take',b.dataset.k);return true;
 case'ptjrw':ptjAct('rw',b.dataset.k,b.dataset.r);return true;
 case'ptjdel':ptjAct('del');return true}
 return false}

/* ================= 1/1 요청: 상점·거래소 개편 + 골드 쓸 곳 + 캐쉬 자리 =================
 - 탭: 마을 상점(구매·팔기) / 거래소 / 특별 서비스 / 제련 / 캐쉬(준비 중)
 - 물건은 그림 칸으로, 누르면 아래 칸에 자세히·구매 단추
 - 거래소 매물은 지금 층 티어에 맞춰 나오고, 재료 시세는 하루마다 움직인다
 - 특별 서비스: 강화 보호 주문서 · 옵션 재설정 · 떠돌이 상인 · 내 공방 꾸미기 · 운명의 상자
 - 캐쉬: 골드와 별개인 화폐 자리(S.gem)와 상품 목록 초안만. 결제는 없다 */
let SHS='buy',SHP=null,RRS=null,RRL={},FATE=null,MKF='all';
const CASH_NAME='별빛 보석';
const CASH_ITEMS=[
 {k:'lookbox',n:'겉모습 상자',d:'장비 위에 덧입는 특별한 겉모습 하나',p:300,ic:'xa12'},
 {k:'dye',n:'염색약 묶음',d:'장비 색을 원하는 색으로 바꾸기 5회',p:120,ic:'elix'},
 {k:'hair',n:'머리 모양 바꾸기',d:'머리 모양·색을 다시 고르기',p:100,ic:'luck'},
 {k:'title',n:'반짝이 칭호',d:'이름 위에 빛나는 칭호 테두리',p:200,ic:'rune3'},
 {k:'stash',n:'창고 칸 +50',d:'마을 창고 칸 늘리기',p:180,ic:'whet3'},
 {k:'rename',n:'이름 바꾸기',d:'모험가 이름 한 번 바꾸기',p:80,ic:'rune'},
 {k:'skinm',n:'이달의 한정 무기 스킨',d:'한 달에 한 종만 파는 무기 겉모습 (2,200~4,400원 예정)',p:0,ic:'sw5'}];
function shTier(){return tierOfFloor(maxFloor())}
function shGuide(k,steps){S.shgd=S.shgd||{};if(S.shgd[k])return`<button class="chip shgq" data-a="shgd" data-k="${k}">쓰는 법 보기</button>`;return`<div class="shg"><div class="row"><b class="sp">이렇게 써요</b><button class="chip" data-a="shgd" data-k="${k}">알겠어요</button></div><ol>${steps.map(s=>`<li>${s}</li>`).join('')}</ol></div>`}
function shTile(o){return`<button class="it shi${o.sel?' sel':''}${o.sold?' sold':''}" data-a="${o.a}" data-k="${o.k}"${o.t?` data-t="${o.t}"`:''} style="--g:${o.c||'#b08a4a'}" aria-label="${esc(o.n)}">${o.ico}${o.badge?`<i class="shb ${o.bc||''}">${o.badge}</i>`:''}${o.up?'<i class="up">▲</i>':''}<span class="cnm">${esc(o.n)}</span><em class="pr">${o.sold?'팔림':o.pr}</em></button>`}
function gold(n){return`<span class="gcoin">${fmt(n)}</span>`}
/* 상점 물건을 미리 만들어 두고 전투력 비교에 쓴다 */
const SHPV={};function shPrev(o){const k=o.id+':'+gDay();if(!SHPV[k]){const u=S.uid;SHPV[k]=mkItem(o.bk,o.g,{v:o.v});S.uid=u}return SHPV[k]}
/* 재료 시세: 하루마다 ±35% 안에서 움직임 */
function mkRate(k){const d=gDay();let h=0;for(const ch of k)h=(h*31+ch.charCodeAt(0))>>>0;const r=seeded((h^(d*2654435761>>>0))%2147483646+1);r();const v=.65+r()*.7;return v}
function mkRateY(k){const d=gDay()-1;let h=0;for(const ch of k)h=(h*31+ch.charCodeAt(0))>>>0;const r=seeded((h^(d*2654435761>>>0))%2147483646+1);r();return .65+r()*.7}
{const f0=MARKET.fair.bind(MARKET);MARKET.fair=function(o){return o.it?f0(o):(MATV[o.m]||5)*o.n*1.25*mkRate(o.m)}}
/* 거래소 매물을 층 진행에 맞춘다(전에는 5티어까지만 나왔다) */
MARKET.refresh=function(force){const s=this._st();const nowT=Date.now();if(!force&&nowT-s.t<90000&&s.list.length)return;s.t=nowT;const tier=shTier();
 s.list=s.list.filter(o=>Math.random()<.5&&(!o.it||B[o.it.b]&&Math.abs(B[o.it.b].t-tier)<=2)).slice(0,8);const need=needMats();
 while(s.list.length<16){const r=Math.random();let o;
  if(r<.55){const pool=Object.keys(B).filter(k=>B[k].t>=Math.max(1,tier-1)&&B[k].t<=tier+1&&B[k].s!=='tool'&&!B[k].boss);const bk=pick(pool.length?pool:Object.keys(B));const g=Math.min(4,rollGrade([40,32,18,8,2]));const it=mkItem(bk,g,{ilv:B[bk].t*8+ri(0,6)});it.e=Math.random()<.4?ri(1,Math.min(12,3+B[bk].t)):0;it.c=Math.random()<.5?1:0;it.by=it.c?pick(SELLERS):'';o={id:'m'+(S.uid++),it}}
  else{const pool=need.length&&Math.random()<.6?need:Object.keys(MATV).filter(k=>MAT[k]);const m=pick(pool);o={id:'m'+(S.uid++),m,n:ri(1,6)}}
  o.seller=pick(SELLERS);o.price=Math.max(5,Math.round(this.fair(o)*rand(.7,1.35)));s.list.push(o)}};
/* 지금 만들 수 있는 제작법에 들어가는 재료 */
function needMats(){const out=new Set();for(const r of RC){if(!r.m)continue;if(r.fl&&maxFloor()<r.fl)continue;const sk=S.sk[CAT[r.c].sk];if(!sk||sk.r<r.r)continue;for(const k in r.m)if(MAT[k]&&MATV[k])out.add(k)}return[...out]}
/* 떠돌이 상인 */
function wmOn(){return S.wm&&S.wm.until>Date.now()}
function wmSpawn(){if(wmOn())return;const tier=shTier(),need=needMats();const rare=Object.keys(MATV).filter(k=>MAT[k]&&MATV[k]>=8).sort((a,b)=>MATV[b]-MATV[a]);const pool=[...new Set([...need.filter(k=>MATV[k]>=6),...rare.slice(0,14)])];const items=[];for(let i=0;i<4&&pool.length;i++){const m=pool.splice(ri(0,pool.length-1),1)[0];const n=ri(2,5);items.push({id:'w'+i,m,n,price:Math.round((MATV[m]||10)*n*26*(1+tier*.08))})}
 const pbk=Object.keys(B).filter(k=>B[k].t===Math.min(15,tier+1)&&B[k].s!=='tool'&&!B[k].boss);if(pbk.length){const bk=pick(pbk);items.push({id:'wg',bk,g:2+(Math.random()<.25?1:0),price:Math.round(gearPrice(bk,3,1.05)*22)})}
 S.wm={until:Date.now()+8*60000,items,bought:{},fl:maxFloor()};toast('떠돌이 상인이 나타났어요! 상점 › 특별 서비스에서 8분 동안 만날 수 있어요','#ffd34a');sfx('chest')}
{const _ez3=enterZone;enterZone=function(i,at){_ez3(i,at);try{const z=ZONES[i];if(z&&!z.town&&!wmOn()&&Math.random()<.16)setTimeout(wmSpawn,2500)}catch(e){}}}
/* 내 공방 꾸미기 */
const WSX=[{k:'anvil',n:'단단한 모루',d:'판정 칸이 단계마다 2% 넓어져요',ic:'sw5'},{k:'furnace',n:'큰 용광로',d:'제작 등급이 한 단계 더 오를 확률 단계마다 +1%',ic:'essence'},{k:'shelf',n:'채집 도구 선반',d:'채집할 때 하나 더 얻을 확률 단계마다 +4%',ic:'tl4'},{k:'bench',n:'연금술 작업대',d:'물약·소모품 제작 때 하나 더 나올 확률 단계마다 +3%',ic:'pot2'}];
const WSMAX=10;function wsL(k){return(S.ws&&S.ws[k])|0}
function wsCost(k){const L=wsL(k);return Math.round(8000*Math.pow(2.05,L)*(1+shTier()*.35))}
/* 강화 보호 주문서(수호의 기름) 값: 가진 장비의 최고 강화 단계가 높을수록 비싸다 */
function topE(){let e=0;for(const k in S.eq)if(S.eq[k])e=Math.max(e,S.eq[k].e|0);for(const it of S.bag)e=Math.max(e,it.e|0);return e}
function wardCost(){const e=topE();return Math.round(6000*(1+Math.pow(e,1.6)/4)*(1+shTier()*.15))}
/* 옵션 재설정 값 */
function rrCost(it){const base=gearPrice(it.b,it.g,it.v||1)*.6*(1+it.subs.length*.25);const locked=Object.values(RRL).filter(Boolean).length;return Math.round(base*10*(locked?2+locked:1))}
/* 운명의 상자 */
function fateCost(){const t=shTier();const pool=Object.keys(B).filter(k=>B[k].t===t&&B[k].s!=='tool');const bk=pool[0]||'sw1';return Math.round(gearPrice(bk,2,1)*24)}
function fateOpen(){const c=fateCost();if(S.gold<c){toast(goldMsg(c),'#ffb3b3');return}const t=Math.min(15,shTier()+(Math.random()<.08?1:0));const pool=Object.keys(B).filter(k=>B[k].t===t&&B[k].s!=='tool'&&!B[k].boss);if(!pool.length)return;S.gold-=c;const g=rollGrade([38,34,19,8,1]);const it=mkItem(pick(pool),g,{});it.nw=1;S.newb=(S.newb||0)+1;S.bag.push(it);FATE={id:it.id,g,at:Date.now()};sfx(g>=3?'legend':'chest');if(typeof wrAdd==='function')wrAdd(it)}
pShop=function(){const zi=townZ(),z=ZONES[zi];const T=[['town','🏪 마을 상점'],['sp2','🎁 특산품'],['mk','📈 거래소'],['spc','✨ 특별 서비스'],['smelt','🔥 제련'],['cash','💎 캐쉬']];
 let h=`<div class="shtop"><div class="shgold"><span class="gcoin gbig">${fmt(S.gold)}</span><span class="muted">가진 골드</span></div>${wmOn()?`<button class="wmflag" data-a="sht" data-k="spc">떠돌이 상인 ${Math.ceil((S.wm.until-Date.now())/60000)}분</button>`:''}</div><div class="tabs shtabs">${T.map(([k,n])=>`<button class="${SHT===k?'on':''}" data-a="sht" data-k="${k}">${n}</button>`).join('')}</div>`;
 if(SHT==='town'){const st=shopStock(zi),bo=shopBought(zi);
  h+=shGuide('town',['<b>구매</b>: 그림을 누르면 아래에 자세히 나와요. 초록 ▲는 지금보다 강해지는 장비예요','<b>팔기</b>: 남는 재료를 이 마을 시세로 팔아요. 장비는 가방에서 골라 팔아요',`이 마을은 <b>${st.t}등급</b>이에요. 물건은 하루마다 바뀌어요`]);
  h+=`<div class="seg"><button class="${SHS==='buy'?'on':''}" data-a="shs" data-k="buy">구매</button><button class="${SHS==='sell'?'on':''}" data-a="shs" data-k="sell">팔기</button></div>`;
  if(SHS==='buy'){
   h+=`<div class="card"><div class="row"><h3 class="sp">장비</h3><span class="muted" style="font-size:12px">${esc(z.n)} · ${gHour()}시</span></div><div class="grid shg2">${st.items.map(o=>{const pr=shGP(o,zi);const pv=shPrev(o);return shTile({a:'shpick',t:'g',k:o.id,c:GR[o.g].c,ico:icoOf(o.bk,44),n:B[o.bk].n,pr:gold(pr),sold:bo[o.id],up:!bo[o.id]&&powerWith(pv)>ST.power,sel:SHP&&SHP.t==='g'&&SHP.k===o.id})}).join('')}</div></div>`;
   h+=`<div class="card"><h3>소모품</h3><div class="grid shg2">${st.con.map(k=>shTile({a:'shpick',t:'c',k,c:'#a35cf0',ico:icoOf(k,40),n:CON[k][0],pr:gold(conBuy(k,zi)),badge:S.con[k]?'×'+S.con[k]:'',sel:SHP&&SHP.t==='c'&&SHP.k===k})).join('')}</div></div>`;
   h+=`<div class="card"><h3>제작 재료·첨가재</h3><div class="grid shg2">${st.mats.map(k=>shTile({a:'shpick',t:'m',k,c:MAT[k][1],ico:(artIco(k,40)||matIco(k)),n:MAT[k][0],pr:gold(matBuy(k,zi)),badge:S.mat[k]?'×'+S.mat[k]:'',sel:SHP&&SHP.t==='m'&&SHP.k===k})).join('')}</div></div>`;
   if(SHP){let body='',btn='';if(SHP.t==='g'){const o=st.items.find(x=>x.id===SHP.k);if(o){const pv=shPrev(o),pr=shGP(o,zi);body=itCard(pv,false).replace(/<div class="btns[\s\S]*$/,'');btn=bo[o.id]?'<span class="muted">오늘은 다 팔렸어요</span>':`<button class="btn big shbuyb" data-a="shbuy" data-t="g" data-k="${o.id}">${gold(pr)} 에 구매</button>`}}
    else if(SHP.t==='c'){const k=SHP.k;body=`<div class="row"><span class="cbig">${icoOf(k,60)}</span><div class="sp"><h3 style="margin:0">${esc(CON[k][0])}</h3><div class="muted">가지고 있는 것 ${S.con[k]||0}개</div></div></div><p>${esc(CON[k][1])}</p>`;btn=[1,5].map(n=>`<button class="btn shbuyb" data-a="shbuyn" data-t="c" data-k="${k}" data-n="${n}">${n}개 ${gold(conBuy(k,zi)*n)}</button>`).join('')}
    else{const k=SHP.k;const used=RC.filter(r=>r.m&&r.m[k]).length;body=`<div class="row"><span class="cbig">${artIco(k,60)||matIco(k)}</span><div class="sp"><h3 style="margin:0">${esc(MAT[k][0])}</h3><div class="muted">가지고 있는 것 ${S.mat[k]||0}개 · 제작법 ${used}가지에 들어가요</div></div></div>`;btn=[1,5,10].map(n=>`<button class="btn shbuyb" data-a="shbuyn" data-t="m" data-k="${k}" data-n="${n}">${n}개 ${gold(matBuy(k,zi)*n)}</button>`).join('')}
    h+=`<div class="selsheet shsheet"><button class="selx" data-a="shpick" data-t="${SHP.t}" data-k="${SHP.k}" aria-label="닫기">✕</button>${body}<div class="btns">${btn}</div></div>`}}
  else{const ks=Object.keys(S.mat).filter(k=>S.mat[k]>0&&MAT[k]);const need=new Set(needMats());
   h+=`<div class="card"><div class="row"><h3 class="sp">재료 팔기</h3><span class="muted" style="font-size:12px">제작에 쓰는 재료는 🔨 표시</span></div>${ks.length?`<div class="grid shg2">${ks.map(k=>shTile({a:'shpick',t:'s',k,c:MAT[k][1],ico:(artIco(k,40)||matIco(k)),n:MAT[k][0],pr:gold(matSell(k,zi)),badge:'×'+S.mat[k],bc:need.has(k)?'nd':'',sel:SHP&&SHP.t==='s'&&SHP.k===k})).join('')}</div>`:'<div class="empty-n">팔 재료가 없어요</div>'}<p class="muted">장비는 가방에서 고른 뒤 「판매」를 누르거나 「골라서 팔기」로 한꺼번에 팔아요.</p></div>`;
   if(SHP&&SHP.t==='s'&&S.mat[SHP.k]>0){const k=SHP.k,n=S.mat[k],p=matSell(k,zi);h+=`<div class="selsheet shsheet"><button class="selx" data-a="shpick" data-t="s" data-k="${k}" aria-label="닫기">✕</button><div class="row"><span class="cbig">${artIco(k,60)||matIco(k)}</span><div class="sp"><h3 style="margin:0">${esc(MAT[k][0])} ×${n}</h3><div class="muted">${need.has(k)?'지금 만들 수 있는 제작법에 들어가요. 남길 만큼은 두세요':'지금 제작법에는 쓰지 않아요'}</div></div></div><div class="btns">${[1,10].filter(q=>q<n).map(q=>`<button class="btn o" data-a="shsell" data-k="${k}" data-n="${q}">${q}개 ${gold(p*q)}</button>`).join('')}<button class="btn" data-a="shsell" data-k="${k}" data-n="all">모두 ${gold(p*n)}</button></div></div>`}}}
 else if(SHT==='mk'){const s=MARKET._st();const L=MARKET.list();
  h+=shGuide('mk',['<b>구매</b>: 다른 모험가가 올린 물건이에요. 초록 「N% 쌈」 표시가 붙은 건 시세보다 싸요','<b>팔기</b>: 아래 「올리기」에서 가방 장비를 골라 값을 정해요. 시세보다 싸면 빨리 팔려요','팔리면 맨 위 「판매 대금 받기」로 골드를 받아요 (올릴 때 등록 수수료 2%, 팔리면 거래세 8%)']);
  if(s.earn>0)h+=`<div class="card mkearn"><div class="row"><b class="sp">팔린 물건 대금이 기다려요</b><button class="btn big" data-a="mkcol">${gold(s.earn)} 받기</button></div></div>`;
  const need=needMats().slice(0,10);if(need.length)h+=`<div class="card"><div class="row"><h3 class="sp">오늘의 재료 시세</h3><span class="muted" style="font-size:12px">지금 제작에 쓰는 재료 · 어제보다</span></div><div class="mkrate">${need.map(k=>{const a=mkRate(k),y=mkRateY(k),d=Math.round((a/y-1)*100);return`<div class="mkr">${artIco(k,26)||matIco(k)}<span class="sp">${esc(MAT[k][0])}</span><b>${fmt(Math.round((MATV[k]||5)*1.25*a))}</b><i class="${d>0?'up':d<0?'dn':''}">${d>0?'▲':d<0?'▼':'–'}${Math.abs(d)}%</i></div>`}).join('')}</div><p class="muted" style="margin:6px 0 0">값이 ▼ 내려간 날 사 두고, ▲ 오른 날 파는 게 이득이에요.</p></div>`;
  const F=L.filter(o=>MKF==='all'||(MKF==='g'?o.it:!o.it));
  h+=`<div class="card"><div class="row"><h3 class="sp">매물 ${F.length}</h3><button class="btn o" data-a="mkref">새로 고침</button></div><div class="bagf">${[['all','전체'],['g','장비'],['m','재료']].map(([k,n])=>`<button class="chip${MKF===k?' on':''}" data-a="mkf" data-k="${k}">${n}</button>`).join('')}</div><div class="grid shg2">${F.map(o=>{const f=MARKET.fair(o),r=Math.round((1-o.price/f)*100);const bd=r>=10?`${r}% 쌈`:r<=-15?`${-r}% 비쌈`:'';return shTile({a:'mkpick',k:o.id,c:o.it?GR[o.it.g].c:MAT[o.m][1],ico:o.it?icoIt(o.it,44):(artIco(o.m,40)||matIco(o.m)),n:o.it?iname(o.it):MAT[o.m][0]+' ×'+o.n,pr:gold(o.price),badge:bd,bc:r>=10?'deal':r<=-15?'dear':'',up:o.it&&powerWith(o.it)>ST.power,sel:SHP&&SHP.t==='mk'&&SHP.k===o.id})}).join('')}</div></div>`;
  if(SHP&&SHP.t==='mk'){const o=L.find(x=>x.id===SHP.k);if(o){const f=MARKET.fair(o);h+=`<div class="selsheet shsheet"><button class="selx" data-a="mkpick" data-k="${o.id}" aria-label="닫기">✕</button>${o.it?itCard(o.it,false).replace(/<div class="btns[\s\S]*$/,''):`<div class="row"><span class="cbig">${artIco(o.m,60)||matIco(o.m)}</span><div class="sp"><h3 style="margin:0">${esc(MAT[o.m][0])} ×${o.n}</h3></div></div>`}<p class="muted" style="margin:6px 0">판 사람 ${esc(o.seller)} · 시세 ${fmt(Math.round(f))}골드</p><div class="btns"><button class="btn big shbuyb" data-a="mkbuy" data-k="${o.id}">${gold(o.price)} 에 구매</button></div></div>`}}
  h+=`<div class="card"><h3>내 판매 목록 ${s.mine.length}/6</h3>${s.mine.length?s.mine.map(o=>`<div class="row shr"><span>${o.it?icoIt(o.it,26)+' '+esc(iname(o.it)):(artIco(o.m,22)||'')+esc(MAT[o.m][0])+' ×'+o.n} · ${gold(o.price)}</span><button class="btn o" data-a="mkcan" data-k="${o.id}">내리기</button></div>`).join(''):'<div class="muted">올린 물건이 없어요</div>'}</div>`;
  const cand=S.bag.filter(x=>!x.lk).slice(0,30);
  h+=`<div class="card"><h3>올리기</h3><p class="muted">팔 장비를 고르면 시세와 값 단추가 나와요.</p><div class="grid">${cand.map(x=>itBtn(x,{a:'mksel',sel:mkSel===x.id,noUp:1})).join('')}</div>${mkSel!=null&&S.bag.find(x=>x.id===mkSel)?(()=>{const x=S.bag.find(y=>y.id===mkSel),f=Math.round(MARKET.fair({it:x}));return`<p style="margin:8px 0 4px"><b>${esc(iname(x))}</b> 시세 ${gold(f)}</p><div class="btns">${[.85,1,1.2].map(r=>`<button class="btn w" data-a="mkpost" data-k="${mkSel}" data-p="${Math.round(f*r)}">${fmt(Math.round(f*r))}골드${r<1?' · 빨리 팔림':r>1?' · 천천히':' · 시세'}</button>`).join('')}</div>`})():''}</div>`}
 else if(SHT==='spc'){
  h+=shGuide('spc',['골드로 장비를 더 강하게 만드는 곳이에요','<b>보호 주문서</b>는 강화할 때, <b>옵션 재설정</b>은 장비 옵션이 마음에 안 들 때 써요','<b>공방 꾸미기</b>는 한 번 사면 계속 효과가 있어요']);
  if(wmOn()){const w=S.wm,left=Math.ceil((w.until-Date.now())/1000);h+=`<div class="card wmcard"><div class="row"><h3 class="sp">🧳 떠돌이 상인</h3><span class="wmt">${Math.floor(left/60)}분 ${left%60}초 뒤 떠나요</span></div><p class="muted" style="margin:2px 0 8px">희귀 재료와 한 티어 위 장비를 비싸게 팔아요. 시간이 지나면 떠나요.</p><div class="grid shg2">${w.items.map(o=>o.bk?shTile({a:'wmbuy',k:o.id,c:GR[o.g].c,ico:icoOf(o.bk,44),n:B[o.bk].n,pr:gold(o.price),sold:w.bought[o.id],badge:'한 티어 위',bc:'deal'}):shTile({a:'wmbuy',k:o.id,c:MAT[o.m][1],ico:artIco(o.m,40)||matIco(o.m),n:MAT[o.m][0]+' ×'+o.n,pr:gold(o.price),sold:w.bought[o.id]})).join('')}</div></div>`}
  else h+=`<div class="card wmcard off"><div class="row"><h3 class="sp">🧳 떠돌이 상인</h3><span class="muted">지금은 없어요</span></div><p class="muted" style="margin:2px 0 0">사냥터나 던전에 들어갈 때 가끔 나타나요. 나타나면 알려 드려요.</p></div>`;
  {const rc=repAll(),eqs=Object.values(S.eq).filter(x=>x&&B[x.b]&&B[x.b].s!=='tool');h+=`<div class="card spc"><div class="row"><span class="cbig">🔧</span><div class="sp"><h3 style="margin:0">장비 수리</h3><div class="muted">싸우면 장비가 닳아요. 내구도가 0이 되면 능력치가 절반이 돼요.</div></div></div><div class="durg">${eqs.map(x=>`<span class="${(x.dur??100)<=20?'lo':''}">${icoIt(x,22)} ${Math.round(x.dur??100)}</span>`).join('')}</div><div class="btns">${rc?`<button class="btn big shbuyb" data-a="repall">모두 수리 ${gold(rc)}</button>`:'<span class="muted">모든 장비가 멀쩡해요</span>'}</div></div>`}
  const wc=wardCost(),te=topE();h+=`<div class="card spc"><div class="row"><span class="cbig">${icoOf('ward',52)}</span><div class="sp"><h3 style="margin:0">강화 보호 주문서</h3><div class="muted">강화에 실패해도 단계가 떨어지지 않고 부서지지 않아요 (수호의 기름과 같아요). 가진 장비 최고 +${te} 기준 값이에요.</div></div></div><div class="btns"><span class="muted sp">가진 것 ${S.con.ward||0}개</span>${[1,3].map(n=>`<button class="btn shbuyb" data-a="wardbuy" data-n="${n}">${n}장 ${gold(wc*n)}</button>`).join('')}</div></div>`;
  const rit=RRS!=null?findIt(RRS):null;h+=`<div class="card spc"><div class="row"><span class="cbig">${icoOf('rune2',52)}</span><div class="sp"><h3 style="margin:0">옵션 재설정</h3><div class="muted">장비의 추가 옵션을 골드로 다시 뽑아요. 마음에 드는 줄은 🔒 눌러 고정하면 나머지만 바뀌어요 (고정하면 값이 올라요).</div></div></div>`;
  const rc=[...Object.values(S.eq).filter(Boolean),...S.bag].filter(x=>x.subs&&x.subs.length&&B[x.b].s!=='tool').slice(0,30);
  h+=rc.length?`<div class="grid">${rc.map(x=>itBtn(x,{a:'rrsel',sel:RRS===x.id,noUp:1})).join('')}</div>`:'<div class="muted">옵션이 붙은 장비가 없어요</div>';
  if(rit){const it=rit.it;h+=`<div class="rrbox"><b style="color:${GR[it.g].c}">${esc(iname(it))}</b>${it.subs.map((x,i)=>{const s=SUB.find(q=>q.k===x.k);return`<div class="row rrl${RRL[i]?' lk':''}"><span class="sp">${s?esc(s.n):x.k} <b>+${x.v}${s&&s.u!=null?s.u:''}</b></span><button class="chip${RRL[i]?' on':''}" data-a="rrlk" data-k="${i}">${RRL[i]?'🔒 고정됨':'고정'}</button></div>`}).join('')}<div class="btns"><button class="btn big shbuyb" data-a="rrgo" ${Object.values(RRL).filter(Boolean).length>=it.subs.length?'disabled':''}>다시 뽑기 ${gold(rrCost(it))}</button></div></div>`}
  h+=`</div>`;
  h+=`<div class="card spc"><h3>🏠 내 공방 꾸미기</h3><p class="muted" style="margin:2px 0 8px">마을 공방에 시설을 들여요. 한 번 사면 계속 효과가 있어요. 시설마다 ${WSMAX}단계까지.</p>${WSX.map(w=>{const L=wsL(w.k);return`<div class="wsx"><span class="cbig sm">${icoOf(w.ic,40)}</span><div class="sp"><b>${w.n}</b> <span class="wsl">${'★'.repeat(L)}${'☆'.repeat(WSMAX-L)}</span><div class="muted" style="font-size:12px">${w.d}</div></div>${L>=WSMAX?'<span class="muted">최고 단계</span>':`<button class="btn shbuyb" data-a="wsup" data-k="${w.k}">${L?'늘리기':'들이기'} ${gold(wsCost(w.k))}</button>`}</div>`}).join('')}</div>`;
  const fc=fateCost(),fr=FATE&&findIt(FATE.id);h+=`<div class="card spc fate"><div class="row"><span class="cbig fbox${FATE&&Date.now()-FATE.at<1500?' open':''}">🎁</span><div class="sp"><h3 style="margin:0">운명의 상자</h3><div class="muted">지금 층(${shTier()}티어) 장비가 하나 나와요. 8% 확률로 한 티어 위. 전설도 가끔 나와요.</div></div></div><div class="fatep">${['일반','고급','희귀','영웅','전설'].map((n,i)=>`<span style="color:${GR[i].c}">${n} ${[38,34,19,8,1][i]}%</span>`).join('')}</div>${fr?`<div class="fres" style="--g:${GR[fr.it.g].c}">${itBtn(fr.it,{noUp:1})}<b>${esc(iname(fr.it))}</b> 나왔어요!</div>`:''}<div class="btns"><button class="btn big shbuyb" data-a="fate">상자 열기 ${gold(fc)}</button></div></div>`}
 else if(SHT==='smelt'){h+=shGuide('smelt',['광석을 녹여 합금 주괴를 만들어요','주괴를 제작에 첨가하면 기본 능력치가 오르고, 희귀 원석은 특별한 옵션을 붙여 줘요','제련하면 무기 제작 랭크도 올라요']);
  h+=`<div class="card"><h3>제련</h3><div class="grid shg2">${ALLOY.map(a=>{const ok=S.sk.wsmith.r>=a.lv&&Object.entries(a.m).every(([m,n])=>(S.mat[m]||0)>=n);return`<div class="it shi smt${ok?'':' no'}" style="--g:${MAT[a.k][1]}">${artIco(a.k,40)||matIco(a.k)}<span class="cnm">${esc(MAT[a.k][0])}</span><span class="smr">${Object.entries(a.m).map(([m,n])=>`${esc(MAT[m][0])} ${S.mat[m]||0}/${n}`).join('<br>')}</span><button class="btn w" data-a="smelt" data-k="${a.k}" ${ok?'':'disabled'}>${S.sk.wsmith.r>=a.lv?'제련':`랭크 ${a.lv}`}</button></div>`}).join('')}</div></div>`}
 else{h+=`<div class="card cashc"><div class="row"><span class="gem gembig">💎 캐쉬 상점</span><span class="muted sp" style="text-align:right">지금은 시험용이에요 · 결제되지 않아요</span></div><p class="muted" style="margin:6px 0 0">가격은 정식으로 열릴 때 기준이에요. 지금 누르면 돈이 나가지 않고 바로 받아요.</p></div>`;
  h+=`<div class="card"><h3>제작 축복 부적</h3><p class="muted" style="margin:2px 0 8px">무기 제작 창의 「제작 축복 부적」 칸에서 골라 써요. 한 번 제작에 1회 쓰여요. <b>효과·확률 안내</b>: 망치질 타이밍 막대가 적힌 만큼 느려지고, 놓침이 될 때마다 적힌 확률로 좋음으로 바뀌어요(놓침마다 따로 굴림). 제작 성공이 보장되지는 않아요.</p><div class="grid shg2">${CASH_SHOP.map(c=>`<div class="it shi cash" style="--g:#4fb8ff">${icoOf(c.k,42)}<span class="cnm">${esc(c.n)}</span><span class="smr">${c.uses}회 · 막대 ${CHARM[c.k]*100}% 느리게<br>놓침→좋음 ${CHARM[c.k]*100}%<br>가진 것 ${S.con[c.k]||0}회</span><em class="pr">${c.won.toLocaleString('ko-KR')}원</em><button class="btn w cashb" data-a="cashbuy" data-k="${c.k}">구매 (시험용)</button></div>`).join('')}</div></div>`;
  h+=`<div class="card"><h3>준비 중인 상품</h3><div class="grid shg2">${CASH_ITEMS.map(c=>`<div class="it shi cash off" style="--g:#9ab8d8">${icoOf(c.ic,40)}<span class="cnm">${esc(c.n)}</span><span class="smr">${esc(c.d)}</span><em class="pr">준비 중</em></div>`).join('')}</div></div>`}
 return h};
{const _sc=shopClick;shopClick=function(a,b){const zi=townZ();
 switch(a){
 case'sht':SHT=b.dataset.k;SHP=null;return true;
 case'shs':SHS=b.dataset.k;SHP=null;return true;
 case'shgd':{S.shgd=S.shgd||{};const k=b.dataset.k;S.shgd[k]=!S.shgd[k];return true}
 case'shpick':{const t=b.dataset.t,k=b.dataset.k;SHP=SHP&&SHP.t===t&&SHP.k===k?null:{t,k};return true}
 case'mkpick':{const k=b.dataset.k;SHP=SHP&&SHP.t==='mk'&&SHP.k===k?null:{t:'mk',k};return true}
 case'mkf':MKF=b.dataset.k;return true;
 case'shbuyn':{const t=b.dataset.t,k=b.dataset.k,n=+b.dataset.n||1;const pr=(t==='c'?conBuy(k,zi):matBuy(k,zi))*n;if(S.gold<pr){toast(goldMsg(pr),'#ffb3b3');return true}S.gold-=pr;if(t==='c')S.con[k]=(S.con[k]||0)+n;else S.mat[k]=(S.mat[k]||0)+n;toast(`${t==='c'?CON[k][0]:MAT[k][0]} ${n}개 샀어요`);sfx('loot');return true}
 case'mkbuy':{const r=_sc(a,b);if(SHP&&SHP.k===b.dataset.k)SHP=null;return r}
 case'shbuy':{const r=_sc(a,b);if(b.dataset.t==='g')SHP=null;return r}
 case'wmbuy':{if(!wmOn())return true;const w=S.wm,o=w.items.find(x=>x.id===b.dataset.k);if(!o||w.bought[o.id])return true;if(S.gold<o.price){toast(goldMsg(o.price),'#ffb3b3');return true}S.gold-=o.price;w.bought[o.id]=1;if(o.bk){const it=mkItem(o.bk,o.g,{v:1.05});it.nw=1;S.newb=(S.newb||0)+1;S.bag.push(it);toast(`${iname(it)} 샀어요`)}else{S.mat[o.m]=(S.mat[o.m]||0)+o.n;toast(`${MAT[o.m][0]} ×${o.n} 샀어요`)}sfx('loot');return true}
 case'wardbuy':{const n=+b.dataset.n||1,c=wardCost()*n;if(S.gold<c){toast(goldMsg(c),'#ffb3b3');return true}S.gold-=c;S.con.ward=(S.con.ward||0)+n;toast(`강화 보호 주문서 ${n}장 샀어요`);sfx('loot');return true}
 case'rrsel':{const id=+b.dataset.id;RRS=RRS===id?null:id;RRL={};return true}
 case'rrlk':{const i=+b.dataset.k;RRL[i]=!RRL[i];return true}
 case'rrgo':{const f=RRS!=null&&findIt(RRS);if(!f)return true;const it=f.it,c=rrCost(it);if(S.gold<c){toast(goldMsg(c),'#ffb3b3');return true}S.gold-=c;for(let i=0;i<it.subs.length;i++){if(RRL[i])continue;const ex=it.subs.filter((_,j)=>j!==i).map(x=>x.k);it.subs[i]=rollSub(it.ilv,ex,1+craftRk('ench')*.02)}recompute();toast('옵션을 다시 뽑았어요','#c9a8ff');sfx('rank');return true}
 case'wsup':{const k=b.dataset.k,L=wsL(k);if(L>=WSMAX)return true;const c=wsCost(k);if(S.gold<c){toast(goldMsg(c),'#ffb3b3');return true}S.gold-=c;S.ws=S.ws||{};S.ws[k]=L+1;toast(`${WSX.find(w=>w.k===k).n} ${L+1}단계!`,'#ffd34a');sfx('succ');return true}
 case'fate':fateOpen();return true;
 case'repall':{const c=repAll();if(!c)return true;if(S.gold<c){toast(goldMsg(c),'#ffb3b3');return true}S.gold-=c;for(const k in S.eq)if(S.eq[k])S.eq[k].dur=100;recompute();toast(`장비를 모두 고쳤어요 (-${fmt(c)}골드)`,'#9fe3ff');sfx('clang');return true}
 case'cashbuy':cashBuy(b.dataset.k);return true}
 return _sc(a,b)}}

/* ================= 11~101층: 구역(10층 단위) 생성기 · 장비 티어 6~15 · 보스 전용 아이템 =================
 레벨 곡선: 1~10층은 Lv 1~56, 11층부터 층마다 약 10.4씩 올라 101층이 Lv 1000.
 몬스터 힘은 레벨을 따라 커지지만 캐릭터 기본 능력은 레벨에 비례해 천천히 커지므로, 층을 오르려면 장비 티어·등급·강화가 필요하다.
*/
const ICA={};const BAND_ON=10; /* 열린 구역 수(1=11~20층). 밤사이 순서대로 늘림 */
/* 새 몬스터 기본형 (그림: m8 시트) */
Object.assign(MOBS,{
 crab:{n:'산호 집게',hp:170,atk:24,spd:52,exp:26,gold:18,r:18,col:'#ff8f8f',dr:'spider',drop:[['scale',.4],['jelly',.3]]},
 skel:{n:'해골 병사',hp:150,atk:30,spd:66,exp:28,gold:22,r:16,col:'#efe9dc',dr:'beast',drop:[['cloth',.4],['ore',.4]]},
 gear:{n:'태엽 기사',hp:220,atk:28,spd:46,exp:30,gold:24,r:19,col:'#d9a441',dr:'golem',drop:[['ore',.6],['copper',.3]]},
 beetle:{n:'수정 딱정벌레',hp:190,atk:26,spd:58,exp:27,gold:20,r:17,col:'#2fbf71',dr:'spider',drop:[['scale',.3],['fiber',.4]]},
 harpy:{n:'바람새',hp:140,atk:32,spd:96,exp:29,gold:22,r:15,col:'#8fb8ff',dr:'bat',drop:[['feather',.7]]},
 mimic:{n:'상자 괴물',hp:240,atk:34,spd:40,exp:40,gold:60,r:18,col:'#c98b55',dr:'blob',drop:[['dust',.6],['gold',.2]]},
 salam:{n:'불도롱뇽',hp:180,atk:33,spd:70,exp:30,gold:22,r:17,col:'#ff8a3d',dr:'beast',drop:[['scale',.4],['essence',.3]]},
 eye:{n:'떠도는 눈알',hp:130,atk:36,spd:62,exp:30,gold:22,r:15,col:'#a77bff',dr:'wisp',rng:{c:'#e3d1ff'},drop:[['essence',.5]]}});
Object.assign(MOBS,{
 rknight:{n:'흑철 기사',hp:260,atk:36,spd:50,exp:34,gold:26,r:18,col:'#4a4a55',dr:'beast',drop:[['ore',.5]]},
 ashhound:{n:'잿불 사냥개',hp:180,atk:38,spd:104,exp:32,gold:24,r:16,col:'#9a9aa8',dr:'beast',drop:[['fur',.5]]},
 crysent:{n:'수정 파수병',hp:280,atk:32,spd:40,exp:34,gold:26,r:20,col:'#c3a6ff',dr:'golem',drop:[['crystalore',.2]]},
 runemoth:{n:'룬 나방',hp:150,atk:36,spd:88,exp:30,gold:22,r:15,col:'#bfe3ff',dr:'bat',drop:[['dust',.5]]},
 lavaturt:{n:'용암 거북',hp:340,atk:34,spd:34,exp:38,gold:28,r:21,col:'#ff7a50',dr:'golem',drop:[['obsidian',.2]]},
 wyvern:{n:'꼬마 와이번',hp:200,atk:40,spd:92,exp:36,gold:26,r:17,col:'#e84a4a',dr:'bat',drop:[['scale',.5]]},
 voidjelly:{n:'공허 젤리',hp:220,atk:34,spd:46,exp:32,gold:24,r:17,col:'#7a5aff',dr:'blob',drop:[['jelly',.5],['essence',.2]]},
 shadecat:{n:'그림자 고양이',hp:170,atk:42,spd:110,exp:34,gold:26,r:15,col:'#2b2d42',dr:'beast',drop:[['fur',.5]]},
 owl:{n:'달빛 부엉이',hp:160,atk:34,spd:86,exp:30,gold:22,r:15,col:'#d9a441',dr:'bat',drop:[['feather',.5],['copper',.2]]},
 skywhale:{n:'아기 하늘고래',hp:300,atk:28,spd:40,exp:34,gold:26,r:20,col:'#9fd3ff',dr:'wisp',drop:[['essence',.4]]},
 cloudsheep:{n:'구름 양',hp:230,atk:26,spd:60,exp:30,gold:22,r:17,col:'#f4f8ff',dr:'beast',drop:[['cloth',.5]]},
 imp:{n:'불꽃 꼬마악마',hp:160,atk:40,spd:96,exp:32,gold:24,r:14,col:'#ff5c3d',dr:'bat',drop:[['essence',.4]]},
 icefairy:{n:'얼음 요정',hp:150,atk:38,spd:80,exp:32,gold:24,r:14,col:'#dff4ff',dr:'wisp',rng:{c:'#e6f7ff',slow:1},drop:[['frost',.4]]},
 scarab:{n:'황금 풍뎅이',hp:240,atk:34,spd:58,exp:34,gold:40,r:17,col:'#ffd34a',dr:'spider',drop:[['gold',.3]]},
 gargoyle:{n:'돌 가고일',hp:320,atk:36,spd:52,exp:36,gold:28,r:19,col:'#9a9aa0',dr:'golem',drop:[['ore',.6]]},
 phantom:{n:'잿빛 사서 유령',hp:190,atk:42,spd:62,exp:34,gold:26,r:16,col:'#c8c8d0',dr:'wisp',rng:{c:'#e9e4ff'},drop:[['cloth',.4],['dust',.3]]}});
const NOUN={moss:'방울이',bunny:'뿔토끼',shroom:'버섯',frog:'두꺼비',bat:'박쥐',wisp:'혼불',fox:'여우',golem:'골렘',wraith:'망령',spider:'거미',lantern:'도깨비불',drake:'비늘룡',snowpup:'늑대',frostslime:'젤리',icegolem:'거인',crab:'집게',skel:'해골',gear:'태엽병',beetle:'딱정벌레',harpy:'바람새',mimic:'미믹',salam:'도롱뇽',eye:'눈알',rknight:'기사',ashhound:'사냥개',crysent:'파수병',runemoth:'나방',lavaturt:'거북',wyvern:'와이번',voidjelly:'젤리',shadecat:'고양이',owl:'부엉이',skywhale:'하늘고래',cloudsheep:'구름양',imp:'꼬마악마',icefairy:'요정',scarab:'풍뎅이',gargoyle:'가고일',phantom:'유령'};
const BTITLE=['왕','군주','여왕','대장','수호자','폭군','장군','지배자','파수꾼','원로'];
/* 장비 티어 6~15 */
function tierOfFloor(f){return f<=10?Math.max(1,Math.min(5,Math.ceil(f/2))):Math.min(15,5+Math.ceil((f-10)/10))}
const TBASE={sw:'sw5',bw:'bw5',st:'st5',ar:'ar6',hd:'hd4',gl:'gl4',bt:'bt4'};
const LOOKS=['plate','leather','robe','scale','silk','frost'],LOOKB={plate:'ar3',leather:'ar2',robe:'ar1',scale:'ar4',silk:'ar5',frost:'ar6'},HEADS=['helm','cap','hood','crown'],HEADB={helm:'hd2',cap:'hd1',hood:'hd3',crown:'hd4'};
function tierKey(slot,t,wt){if(t<=5){if(slot==='weapon')return{sword:'sw',bow:'bw',staff:'st'}[wt]+t;if(slot==='ring')return'rg'+t;if(slot==='neck')return'nk'+t;if(slot==='body')return['ar1','ar2','ar3','ar4','ar6'][t-1];if(slot==='head')return['hd1','hd1','hd2','hd3','hd4'][t-1];if(slot==='hands')return['gl1','gl1','gl2','gl3','gl4'][t-1];return['bt1','bt1','bt2','bt3','bt4'][t-1]}
 return(slot==='weapon'?{sword:'xs',bow:'xw',staff:'xt'}[wt]:{body:'xa',head:'xh',hands:'xg',feet:'xb',ring:'xr',neck:'xn'}[slot])+t}
function addTier(t,sp){const f=Math.pow(1.42,t-5),h=sp.hue||0,o={hue:h,sat:sp.sat||1,bri:sp.bri||1};const P=sp.gp;
 const W=[['xs','sw5','sword','검'],['xw','bw5','bow','장궁'],['xt','st5','staff','지팡이']];
 for(const[k,bk,wt,nm]of W){const b=B[bk];B[k+t]=Object.assign({},b,o,{n:`${P} ${nm}`,t,atk:Math.round(b.atk*f),art:bk,set:'t'+t})}
 const lk=LOOKS[t%6],hb=HEADS[t%4];
 B['xa'+t]=Object.assign({},B.ar6,o,{n:`${P} ${({plate:'판금 갑옷',leather:'가죽 갑옷',robe:'로브',scale:'비늘 갑주',silk:'비단 로브',frost:'결정 갑주'})[lk]}`,t,look:lk,hp:Math.round(B.ar6.hp*f),def:Math.round(B.ar6.def*f),art:LOOKB[lk],set:'t'+t});
 B['xh'+t]=Object.assign({},B.hd4,o,{n:`${P} ${({helm:'투구',cap:'모자',hood:'두건',crown:'관'})[hb]}`,t,look:hb,hp:Math.round(B.hd4.hp*f),def:Math.round(B.hd4.def*f),art:HEADB[hb],set:'t'+t});
 B['xg'+t]=Object.assign({},B.gl4,o,{n:`${P} 건틀릿`,t,atk:Math.round(B.gl4.atk*f),def:Math.round(B.gl4.def*f),art:'gl4',set:'t'+t});
 B['xr'+t]=Object.assign({},B.rg5,o,{n:`${P} 반지`,t,atk:Math.round(B.rg5.atk*f),art:'rg5',set:'t'+t});B['xn'+t]=Object.assign({},B.nk5,o,{n:`${P} 목걸이`,t,hp:Math.round(B.nk5.hp*f),def:Math.round(B.nk5.def*f),art:'nk5',set:'t'+t});
 B['xb'+t]=Object.assign({},B.bt4,o,{n:`${P} 장화`,t,def:Math.round(B.bt4.def*f),mspd:B.bt4.mspd+Math.min(10,t-5),art:'bt4',set:'t'+t});
 if(typeof SETS!=='undefined')SETS['t'+t]={n:`${P} 세트`,b2:{atkP:4+t,hpP:4+t},b4:{crit:3+t*.4,cdmg:10+t*2,defP:8+t}};
 const m=sp.mat,rk=Math.min(20,14+Math.ceil(t/2));
 const fl0=sp.a;for(const[k]of W)RC.push({o:k+t,c:'w',r:rk,fl:fl0,m:{[m.alloy.k]:3+Math.floor(t/3),[m.ore.k]:3,[m.core.k]:1}});
 for(const k of['xa','xh','xg','xb'])RC.push({o:k+t,c:'a',r:rk,fl:fl0,m:{[m.alloy.k]:k==='xa'?4:2,[m.mon.k]:3,[m.core.k]:k==='xa'?1:0}});
 for(const k of['xr','xn'])RC.push({o:k+t,c:'e',r:rk,fl:fl0,m:{[m.ore.k]:4,[m.mon.k]:2,[m.core.k]:1,dust:6+t}});
 for(const r of RC.slice(-9))for(const k in r.m)if(!r.m[k])delete r.m[k]}
function addMats(sp){const m=sp.mat;for(const k of['ore','alloy','mon','core']){const x=m[k];MAT[x.k]=[x.n,x.c];ICA[x.k]={a:x.a,h:x.h||0,s:x.s,b:x.b};if(typeof MATV!=='undefined')MATV[x.k]=x.v}
 ALLOY.push({k:m.alloy.k,m:{[m.ore.k]:3,flux:1},lv:Math.min(20,12+sp.bi)});if(typeof CATM!=='undefined')CATM[m.alloy.k]=1.25+sp.bi*.03}
/* 층 생성 */
function lvOfFloor(f){return f<=10?null:Math.round(56+(f-10)*10.37)}
function makeBand(sp){const T=tierOfFloor(sp.a);addMats(sp);addTier(T,sp);const tier=MTIER[Math.min(4,Math.floor((sp.a-1)/20))];
 for(let i=0;i<sp.n;i++){const f=sp.a+i,lv=sp.lv?sp.lv(i):lvOfFloor(f),dl=lv+5;
  const mk=(pool,pfx,j,off)=>{const base=pool[(i+j)%pool.length],k=`${pfx}${f}_${j}`;MV(k,base,`${sp.pre[i]} ${NOUN[base]}`,(sp.hue||0)+((i*37+j*53+off)%120)-60,{sat:(sp.sat||1)*(1+((i+j)%3)*.08),bri:sp.bri||1,st:tier.m*(1+i*.02),drop:[[sp.mat.mon.k,.35],[sp.mat.ore.k,.12],...(MOBS[base].drop||[]).slice(0,1)]});return k};
  const fm=[0,1,2].map(j=>mk(sp.fpool,'m',j,0)),dm=[0,1,2].map(j=>mk(sp.dpool,'d',j,40));
  const fbn=sp.fb?sp.fb[i]:`${sp.pre[i]} ${NOUN[MOBS[fm[0]].art||fm[0]]} ${BTITLE[i%10]}`,dbn=sp.db[i];
  const zi=ZONES.length;
  ZONES.push(Object.assign({n:sp.fields[i],lv,it:T,d:sp.fd,nodes:sp.fn||{tree:5,herb:6,fiber:5,ore:9},mobs:fm,boss:{t:fm[0],n:fbn,pat:['slam','summon','ring','charge']},gh:.5,go:{[sp.mat.ore.k]:.3,gold:.08},amb:sp.famb||'dust',mb:sp.fmb||0},sp.fz));
  ZONES.push(Object.assign({n:sp.duns[i],lv:dl,it:T,dun:1,d:sp.dd,nodes:{ore:12,herb:3},mobs:dm,boss:{t:dm[0],n:dbn,pat:['charge','ring','slam','summon']},gh:.45,go:{[sp.mat.ore.k]:.35,star:.08},amb:sp.damb||'dust',mb:2},sp.dz));
  FLOORS.push({f,town:sp.towns[i],field:zi,dun:zi+1,st:sp.story[i],band:sp.bi})}
 regFloors()}
/* 보스 전용 아이템: 보스마다 이름·전용 옵션이 정해진 장비 */
const UQW={weapon:['송곳니','심장검','뿔','발톱'],body:['껍질 갑옷','비늘 외투','가죽'],head:['왕관','투구','눈'],hands:['손아귀','집게'],feet:['발굽','걸음'],ring:['인장 반지','눈물 반지'],neck:['심장 목걸이','비늘 부적']};
const UQO=[['atkP',10],['cdmg',30],['crit',6],['ls',3],['aspd',10],['hpP',14],['defP',14],['fire',16],['ice',12],['expP',15],['mspd',8]];
function bossUnique(m,z){const F=FLOORS.find(x=>x.f===z.fl);if(!F)return null;const t=tierOfFloor(F.f);const sl=['weapon','body','head','hands','feet','ring','neck','weapon'];
 let h=0;for(const ch of z.boss.n)h=(h*31+ch.charCodeAt(0))>>>0;const slot=sl[h%8],wt=['sword','bow','staff'][(h>>>3)%3];const bk=tierKey(slot,t,wt);if(!B[bk])return null;
 const g=Math.min(4,(z.dun?3:2)+(Math.random()<(z.dun?.25:.15)?1:0));const it=mkItem(bk,g,{ilv:m.lv});const w=UQW[slot][(h>>>5)%UQW[slot].length];
 it.nm=`${z.boss.n}의 ${w}`;it.u=1;it.ub=F.band||0;it.ic=uqIcon(F,slot,wt,h);const o1=UQO[(h>>>7)%UQO.length],o2=UQO[(h>>>11)%UQO.length];const sc=(1+F.f*.04)*(z.dun?1.3:1);
 it.uo=[{k:o1[0],v:+(o1[1]*sc).toFixed(1)}];if(z.dun&&o2[0]!==o1[0])it.uo.push({k:o2[0],v:+(o2[1]*sc*.7).toFixed(1)});it.v=+(it.v*1.12).toFixed(3);return it}
/* ---------- 구역 데이터 (11~101층) ---------- */
const BANDSPEC=[
{bi:1,a:11,n:10,gp:'산호',hue:160,sat:1.1,
 mat:{ore:{k:'pearlore',n:'진주석',c:'#f6d6e8',a:'moonstone',h:300,v:60},alloy:{k:'tidesteel',n:'조류강',c:'#5ec8c0',a:'steel',h:170,v:180},mon:{k:'coralshell',n:'산호 껍질',c:'#ff9a8a',a:'scale',h:150,v:40},core:{k:'tidecore',n:'해룡의 비늘핵',c:'#4fd1c5',a:'scale',h:200,b:1.2,v:600}},
 fpool:['crab','frog','bat','skel'],dpool:['skel','crab','wisp','mimic'],
 fd:{rock:5,reed:4,pond:3,grass:4,crystal:2,flower:2},dd:{stalag:3,rock:4,crystal:3,torch:4},fz:{tk:'tdirt',tf:'hue-rotate(-8deg) saturate(1.1) brightness(1.28)',g:'#f2e2b8',g2:'#f6e8c4',path:'#fff3d6'},dz:{tc:['#6fd8d0',.4],g:'#4f7f86',g2:'#5a8a90',path:'#8fb8bb'},fmb:1,famb:'petal',
 pre:['파도','모래톱','소금','진주','암초','난파선','등대','해무','썰물','심해'],
 towns:['갈매기 부두','모래톱 어촌','소금꽃 마을','진주 상인항','암초 감시탑','난파선 시장','등대지기 마을','해무 항구','썰물 시장','심해 관문'],
 fields:['파도치는 해변','모래톱 갯벌','소금꽃 염전','진주 만','붉은 암초 해안','난파선 해안','등대 곶','해무 낀 절벽','썰물의 바닷길','심해 낭떠러지'],
 duns:['파도 동굴','갯벌 땅굴','소금 광산','진주 조개 굴','암초 미로','난파선 선창','등대 지하실','해무 해적굴','물에 잠긴 신전','심해 궁전'],
 db:['동굴 집게 대장','갯벌 해골 선장','소금 거인 골렘','진주 여왕 미믹','암초 지배자 집게','유령선 선장','등대 혼불 군주','해적왕 해골','잠긴 신전의 수호자','심해 군주 레비아'],
 story:['11층 부두에는 녹슨 닻이 쌓여 있다. 흑철 연합이 산호 광맥을 노린다는 소문이 돈다.','갯벌 어민들이 배를 고칠 못을 구하지 못해 쩔쩔맨다. 첫 조류강을 녹여 볼 때다.','소금꽃 염전의 소금이 녹을 막아 준다는 비밀을 찾아낸다.','진주 상인들은 진주석으로 만든 장비만 산다. 당신의 솜씨를 보여 줄 기회다.','암초 감시탑의 경비병이 흑철 연합의 배를 봤다고 귀띔한다.','난파선 시장에는 감독관이 지운 설계도 조각이 떠다닌다.','등대가 꺼지면 해무 속 몬스터가 마을을 덮친다. 등대의 별의 모루를 지펴야 한다.','해무 항구의 해적들이 흑철 연합과 손잡았다.','썰물 때만 열리는 바닷길 끝에 잠긴 신전이 있다.','심해 궁전의 군주가 첫 번째 녹 결정을 품고 있다. 산호 해안대의 마지막 관문.']},
{bi:2,a:21,n:10,gp:'태엽',hue:30,sat:.9,
 mat:{ore:{k:'brassore',n:'황동광',c:'#d9a441',a:'copper',h:20,s:1.2,v:90},alloy:{k:'clocksteel',n:'태엽강',c:'#c8a060',a:'bronze',h:15,b:1.15,v:260},mon:{k:'cog',n:'톱니 부품',c:'#b9a184',a:'plan',h:0,s:.4,v:60},core:{k:'clockheart',n:'태엽 심장',c:'#ffb35c',a:'crystalore',h:-150,s:1.3,v:900}},
 fpool:['gear','golem','beetle','owl'],dpool:['gear','mimic','eye','scarab'],
 fd:{rock:5,crystal:2,torch:4,bush:2,grass:2},dd:{rock:4,crystal:3,torch:6,stalag:2},fz:{tk:'tdirt',tf:'saturate(.55) brightness(.95)',g:'#cdb994',g2:'#d6c3a0',path:'#efe3c6'},dz:{tc:['#d9a441',.35],g:'#6b5e4e',g2:'#766858',path:'#a3927c'},fmb:3,
 pre:['톱니','증기','황동','시계탑','태엽','배관','나사','용광로','기어','시간'],
 towns:['톱니바퀴 마을','증기 정거장','황동 공방촌','시계탑 광장','태엽 장인 거리','배관공 마을','나사 시장','용광로 도시','기어 요새','시간의 성채'],
 fields:['톱니 언덕','증기 평원','황동 채석장','시계탑 외곽','태엽 들판','배관 골짜기','나사 고물장','용광로 굴뚝길','기어 성벽','시간이 멈춘 거리'],
 duns:['톱니 지하 공장','증기 보일러실','황동 주조장','시계탑 내부','태엽 미궁','배관 하수도','고물 창고','용광로 심장부','기어 감옥','멈춘 시계의 방'],
 db:['톱니 공장장','증기 거인','황동 수호기사','시계탑 관리자','태엽 미궁의 주인','하수도 집게왕','고물 미믹왕','용광로 골렘 장군','기어 간수장','시간을 먹는 태엽룡'],
 story:['태엽 도시대는 장인의 도시였다. 감독관이 시계를 멈추자 기계들이 미쳐 버렸다.','증기 정거장의 기관사가 태엽강으로 만든 부품을 찾는다.','황동 공방의 장인들이 당신에게 정밀 제작의 비밀을 알려 준다.','시계탑 광장의 큰 시계가 멈춘 이유는 꺼진 별의 모루 때문이다.','태엽 장인 거리에서 흑철 연합이 장인들의 도구를 빼앗고 있다.','배관공들이 하수도 깊은 곳에서 녹 결정을 봤다고 한다.','나사 시장의 상인들은 태엽 심장을 비싸게 산다.','용광로 도시의 불이 꺼져 간다. 다시 지피려면 강한 장비가 필요하다.','기어 요새에 갇힌 장인들을 구해야 한다.','멈춘 시계의 방에서 시간을 먹는 태엽룡이 기다린다.']},
{bi:3,a:31,n:10,gp:'균사',hue:-140,sat:.9,
 mat:{ore:{k:'sporecrys',n:'포자 결정',c:'#c39bff',a:'crystalore',h:60,v:120},alloy:{k:'myceliron',n:'균사철',c:'#9a7ad6',a:'darkiron',h:90,s:1.3,b:1.2,v:360},mon:{k:'glowcap',n:'빛버섯 갓',c:'#8fe6ff',a:'spore',h:-120,v:80},core:{k:'sporecore',n:'왕포자의 핵',c:'#ff8fb1',a:'spore',h:0,s:1.4,b:1.1,v:1300}},
 fpool:['shroom','beetle','spider','moss'],dpool:['shroom','eye','runemoth','voidjelly'],
 fd:{mush:9,grass:3,rock:2,crystal:2},dd:{mush:6,stalag:4,crystal:3,torch:2},fz:{tk:'tgrass',tf:'hue-rotate(200deg) saturate(.75) brightness(.78)',g:'#6f5f8f',g2:'#7a6a9a',path:'#a594b8'},dz:{tc:['#b48cff',.35],g:'#4f4466',g2:'#5a4f70',path:'#8a7fa0'},fmb:2,famb:'spore',damb:'spore',
 pre:['빛버섯','포자','균사','이끼등','동굴꽃','독안개','뿌리','반딧불','달팽이','지저'],
 towns:['빛버섯 마을','포자 장터','균사 다리 마을','이끼등 오두막','동굴꽃 정원','안개 막사','뿌리 성당','반딧불 숲집','달팽이 역참','지저 왕도'],
 fields:['빛버섯 숲','포자 평원','균사 다리','이끼등 길','동굴꽃 들판','독안개 늪','뿌리 숲','반딧불 호수','달팽이 언덕','지저 왕국 성문'],
 duns:['빛버섯 굴','포자 둥지','균사 미궁','이끼등 갱도','동굴꽃 지하정원','독안개 소굴','고대 뿌리굴','반딧불 수정굴','달팽이 껍질탑','지저 왕궁'],
 db:['빛버섯 대왕','포자 여왕','균사 군주','이끼 골렘 원로','동굴꽃 마녀','독안개 망령왕','고대 뿌리 정령','반딧불 눈알왕','껍질탑의 수호자','지저 왕 미코르'],
 story:['땅 아래로 내려간 탑의 31층. 빛버섯이 유일한 빛이다.','포자 장터의 연금술사가 포자 결정으로 강한 촉매를 만드는 법을 알려 준다.','균사 다리가 녹아내리고 있다. 균사철로 다리를 보강해야 한다.','이끼등 오두막의 노인이 감독관이 이곳 데이터를 지우는 장면을 봤다고 한다.','동굴꽃 정원의 마녀는 장비를 보고 사람을 판단한다.','독안개 속에서 흑철 연합의 정찰대가 포자를 모으고 있다.','고대 뿌리에 꺼진 별의 모루가 엉켜 있다.','반딧불 호수에 비친 설계도의 그림자를 따라간다.','달팽이 역참의 상인이 지저 왕국으로 가는 길을 알려 준다.','지저 왕 미코르는 녹에 물든 채 왕좌를 지킨다.']},
{bi:4,a:41,n:10,gp:'창공',hue:190,sat:.8,bri:1.1,
 mat:{ore:{k:'skyiron',n:'운철',c:'#bfe3ff',a:'silver',h:190,v:160},alloy:{k:'windsteel',n:'바람강',c:'#9fd3ff',a:'moonsteel',h:140,v:480},mon:{k:'stormfeather',n:'폭풍 깃털',c:'#d6ecff',a:'feather',h:160,v:100},core:{k:'stormcore',n:'폭풍 깃 핵',c:'#7fc8ff',a:'crystalore',h:-60,b:1.2,v:1800}},
 fpool:['harpy','skywhale','cloudsheep','bat'],dpool:['harpy','wyvern','icefairy','eye'],
 fd:{flower:6,grass:6,tree:3,crystal:3},dd:{crystal:6,rock:3,torch:3},fz:{tk:'tsnow',tf:'saturate(.8) brightness(1.06)',tc:['#cfe4ff',.3],g:'#dfeefb',g2:'#e8f3fc',path:'#fff8e6'},dz:{tc:['#8fc8ff',.55],g:'#7d93ad',g2:'#889eb8',path:'#b8c9db'},fmb:0,famb:'petal',
 pre:['구름','바람','무지개','깃털','번개','하늘섬','별비','회오리','새벽','천공'],
 towns:['구름다리 마을','바람개비 섬','무지개 항구','깃털 둥지촌','번개 탑 마을','하늘섬 시장','별비 정원','회오리 요새','새벽 신전','천공 왕성'],
 fields:['구름 초원','바람의 섬','무지개 다리','깃털 숲','번개 고원','떠도는 섬들','별비 내리는 들','회오리 협곡','새벽 해안','천공의 정원'],
 duns:['구름 동굴','바람 미로','무지개 수정굴','둥지 탑','번개 감옥','하늘섬 지하','별비 우물','회오리 눈','새벽의 탑','천공 성채'],
 db:['구름 거인','바람 여왕 하르피','무지개 수정룡','둥지의 어미새','번개 군주','하늘섬 해적왕','별비 정령왕','회오리 폭군','새벽의 파수꾼','천공의 용왕'],
 story:['41층부터는 탑 밖으로 떠 있는 섬들이 이어진다.','바람개비 섬 사람들은 바람강으로 날개를 만든다.','무지개 항구의 상인이 운철 거래를 독점하려는 흑철 연합을 경계한다.','깃털 둥지촌의 아이들이 폭풍 깃털을 모아 달라고 부탁한다.','번개 탑이 꺼지자 섬들이 천천히 가라앉기 시작했다.','하늘섬 시장에서 감독관의 분신을 봤다는 소문이 돈다.','별비 정원에 꺼진 모루가 별빛을 기다린다.','회오리 요새의 기사단이 당신의 장비를 시험하려 한다.','새벽 신전의 사제가 첫 모루의 위치를 알고 있다.','천공 왕성의 용왕은 녹이 하늘까지 번지는 것을 막고 있었다.']},
{bi:5,a:51,n:10,gp:'흑철',hue:-20,sat:.6,bri:.85,
 mat:{ore:{k:'rustore',n:'녹철광',c:'#a0704f',a:'darkiron',h:-20,s:.8,v:220},alloy:{k:'blacksteel',n:'흑철강',c:'#4a4a55',a:'steel',h:-10,b:.65,v:650},mon:{k:'ashcloth',n:'잿빛 천',c:'#9a9aa8',a:'cloth',h:0,s:.3,v:130},core:{k:'ironseal',n:'흑철 인장',c:'#3a3a48',a:'obsidian',h:-30,b:.9,v:2500}},
 fpool:['ashhound','rknight','skel','beetle'],dpool:['rknight','gear','wraith','gargoyle'],
 fd:{rock:7,bush:3,crystal:1},dd:{rock:5,torch:5,crystal:2,stalag:2},fz:{tk:'tdirt',tf:'saturate(.3) brightness(.72)',g:'#8a8478',g2:'#958f83',path:'#b5ada0'},dz:{tc:['#6a6a7a',.3],g:'#4a4a50',g2:'#55555b',path:'#7f7f86'},fmb:3,
 pre:['잿빛','녹슨','폐허','흑철','굴뚝','쇳가루','검은비','감시','징발','연합'],
 towns:['잿빛 피난촌','녹슨 철길 마을','폐허 야영지','저항군 은신처','굴뚝 아래 마을','쇳가루 장터','검은비 수용소','감시탑 아래','징발소 마을','연합 성채 앞 진지'],
 fields:['잿빛 황무지','녹슨 철길','무너진 도시','흑철 채굴장','굴뚝 숲','쇳가루 사막','검은비 들판','감시탑 지대','징발 도로','연합 성벽 앞'],
 duns:['잿빛 지하도','녹슨 열차 터널','폐허 지하 금고','흑철 갱도','굴뚝 내부','쇳가루 폭풍굴','검은비 하수도','감시탑 지하','징발 창고','흑철 연합 본부'],
 db:['잿빛 골렘 반장','녹슨 열차 괴수','금고지기 미믹','갱도 감독 골렘','굴뚝 불도롱뇽왕','쇳가루 거인','하수도 망령왕','감시탑 눈알 군주','징발관 태엽기사','흑철 연합 총수 볼칸'],
 story:['51층 잿빛 황무지는 녹이 가장 먼저 번진 땅이다. 흑철 연합의 본거지가 여기 있다.','녹슨 철길 마을 사람들이 연합에 광석을 빼앗기고 있다.','폐허 속 금고에 옛 명장들의 설계도가 남아 있다는 지도를 얻는다.','저항군이 흑철강을 다룰 줄 아는 대장장이를 찾는다.','굴뚝 아래 마을의 공기는 쇳가루로 가득하다.','쇳가루 장터에서 연합의 상인이 강화석 시세를 조작한다.','검은비 수용소에 갇힌 장인들을 풀어 준다.','감시탑의 눈알 군주가 당신의 움직임을 연합에 알리고 있다.','징발소에 쌓인 장비들은 원래 플레이어들의 것이었다.','흑철 연합 총수 볼칸이 감독관과의 거래를 털어놓기 전에 쓰러진다.']},
{bi:6,a:61,n:10,gp:'룬각인',hue:-60,sat:1.1,bri:1.05,
 mat:{ore:{k:'runecrys',n:'룬 수정',c:'#d6c3ff',a:'crystalore',h:-60,v:300},alloy:{k:'runesilver',n:'각인은',c:'#c9d6ff',a:'moonsteel',h:-40,v:880},mon:{k:'glyphdust',n:'문양 가루',c:'#f1edff',a:'dust',h:-100,v:180},core:{k:'runecore',n:'룬 핵',c:'#a77bff',a:'rune3',h:0,s:1.3,v:3300}},
 fpool:['crysent','runemoth','icefairy','wisp'],dpool:['crysent','phantom','mimic','eye'],
 fd:{crystal:8,grass:3,flower:2,rock:2},dd:{crystal:8,torch:3,rock:2},fz:{tk:'tgrass',tf:'hue-rotate(150deg) saturate(.55) brightness(1.08)',g:'#c6d8ee',g2:'#d0e0f2',path:'#eef2fb'},dz:{tc:['#c3a6ff',.4],g:'#5f5a7d',g2:'#6a6588',path:'#9f9abb'},fmb:1,
 pre:['수정','룬','문양','거울','성가','빛기둥','봉인','예언','별자리','성좌'],
 towns:['수정 순례자 마을','룬 학자의 탑','문양 공방 거리','거울 호숫가','성가대 마을','빛기둥 광장','봉인지기 마을','예언자의 집','별자리 관측소','성좌의 대사원'],
 fields:['수정 들판','룬 돌밭','문양의 길','거울 호수','성가 언덕','빛기둥 평원','봉인된 숲','예언의 절벽','별자리 고원','성좌의 정원'],
 duns:['수정 사원','룬 서고','문양 미궁','거울의 방','성가 지하묘지','빛기둥 성소','봉인 감옥','예언의 탑','별자리 천문대','성좌 대성당'],
 db:['수정 사원의 수호자','룬 서고의 사서','문양 미궁의 주인','거울 마녀','지하묘지 망령 성가대장','빛기둥 수정룡','봉인된 미믹 군주','예언의 눈','천문대 수정거인','성좌의 대사제'],
 story:['61층 수정 사원대는 각인 마법을 다루던 룬 장인들의 땅이다.','룬 학자가 장비에 새기는 문양이 감독관의 녹을 튕겨 낸다고 말한다.','문양 공방에서 각인은을 다루는 법을 배운다.','거울 호수는 지워진 설계도를 비춘다.','성가대의 노래가 끊기자 수정들이 깨지기 시작했다.','빛기둥 광장에서 흑철 연합의 잔당이 룬 수정을 캐 간다.','봉인지기가 지키는 감옥에는 감독관의 첫 실수가 갇혀 있다.','예언자가 101층 첫 모루의 비밀 일부를 들려준다.','별자리 관측소에서 탑의 설계도 전체를 볼 수 있다.','성좌의 대사제는 감독관을 신이라 믿는다. 그를 설득하려면 힘을 보여야 한다.']},
{bi:7,a:71,n:10,gp:'용린',hue:-20,sat:1.3,bri:.9,
 mat:{ore:{k:'dragonblood',n:'용혈석',c:'#e84a4a',a:'rubyore',h:-10,s:1.3,v:420},alloy:{k:'dragonsteel',n:'용린강',c:'#ff7a50',a:'starsteel',h:-40,s:1.2,v:1200},mon:{k:'dragonscale',n:'용 비늘',c:'#ff8f6b',a:'scale',h:-15,s:1.4,v:260},core:{k:'dragonheart',n:'용의 심장',c:'#ff3d3d',a:'rubyore',h:-5,s:1.6,b:1.2,v:4500}},
 fpool:['wyvern','lavaturt','salam','drake'],dpool:['drake','lavaturt','imp','rknight'],
 fd:{rock:7,crystal:3,torch:3},dd:{rock:4,crystal:3,torch:6,stalag:2},fz:{tk:'tdirt',tf:'hue-rotate(-22deg) saturate(1.1) brightness(.66)',g:'#8f5f4f',g2:'#9a6a5a',path:'#c39a86'},dz:{tc:['#ff6a3c',.5],g:'#5a3a32',g2:'#65453c',path:'#8f6a5e'},fmb:3,famb:'ember',damb:'ember',
 pre:['용암','화염','용뼈','비늘','불꽃','화산재','붉은달','용의 길','불사조','용왕'],
 towns:['용암 강가 마을','화염 대장간촌','용뼈 협곡 야영지','비늘 상인 마을','불꽃 신전 마을','화산재 피난처','붉은달 요새','용의 길 역참','불사조 둥지 마을','용왕의 성문'],
 fields:['용암 강','화염 고원','용뼈 협곡','비늘 산비탈','불꽃 평원','화산재 사막','붉은달 계곡','용의 길','불사조 봉우리','용왕의 산맥'],
 duns:['용암 동굴','화염 굴','용뼈 무덤','비늘 둥지','불꽃 신전','화산재 지하','붉은달 동굴','용의 산길 터널','불사조 둥지','용왕의 둥지'],
 db:['용암 비늘룡','화염 도롱뇽왕','용뼈 해골룡','둥지의 어미 비늘룡','불꽃 신전의 화신','화산재 거인','붉은달 늑대룡','산길의 수문장','불사조 수호룡','용왕 이그니스'],
 story:['71층 용의 산맥대. 이곳 금속은 용의 숨결로만 녹는다.','화염 대장간촌의 장인들이 용린강 제련법을 숨겨 왔다.','용뼈 협곡에서 옛 명장의 망치를 발견한다.','비늘 상인들은 용 비늘 하나에 금화 천 닢을 부른다.','불꽃 신전의 불이 녹에 꺼지려 한다.','화산재 피난처의 아이들이 용을 무서워한다.','붉은달 요새의 기사들이 마지막 흑철 연합 부대를 막고 있다.','용의 길 역참에서 감독관의 분신이 길을 막는다.','불사조의 깃털은 장비에 두 번째 생명을 준다고 한다.','용왕 이그니스는 녹에 물들기 전 첫 모루를 지키던 수호자였다.']},
{bi:8,a:81,n:10,gp:'공허',hue:220,sat:.9,bri:.85,
 mat:{ore:{k:'voidstone',n:'공허석',c:'#5a4a8f',a:'obsidian',h:40,v:560},alloy:{k:'shadowsteel',n:'별그림자강',c:'#7a6aff',a:'starsteel',h:220,v:1600},mon:{k:'nullshard',n:'지워진 조각',c:'#cfd3ff',a:'crystalore',h:180,s:.4,v:340},core:{k:'voidcore',n:'공허 결정',c:'#9f7aff',a:'crystalore',h:200,s:1.5,b:.9,v:6000}},
 fpool:['voidjelly','shadecat','eye','phantom'],dpool:['voidjelly','shadecat','wraith','mimic'],
 fd:{crystal:7,rock:3,grass:2},dd:{crystal:8,torch:2,rock:2},fz:{tk:'tcave',tf:'hue-rotate(250deg) saturate(.9) brightness(.85)',g:'#4a4566',g2:'#555070',path:'#8a85a6'},dz:{tc:['#7a6aff',.45],g:'#3a3550',g2:'#45405b',path:'#6f6a8a'},fmb:2,
 pre:['경계','뒤집힌','깨진','잔상','오류','메아리','허공','반전','유령 좌표','끝자락'],
 towns:['경계 감시소','뒤집힌 마을','깨진 시계 마을','잔상의 거리','오류 수리소','메아리 골목','허공 정거장','반전된 성','유령 좌표 야영지','끝자락 피난처'],
 fields:['경계의 들판','뒤집힌 숲','깨진 하늘','잔상의 호수','오류 지대','메아리 계곡','허공 다리','반전된 사막','유령 좌표','세계의 끝자락'],
 duns:['경계 균열','뒤집힌 탑','깨진 미궁','잔상의 방','오류 핵심부','메아리 동굴','허공 감옥','반전된 신전','유령 서버실','끝자락 심연'],
 db:['균열의 감시자','뒤집힌 거인','깨진 시간의 용','잔상 여왕','오류 덩어리','메아리 눈알 군주','허공 간수','반전된 대사제','유령 관리자','심연의 그림자'],
 story:['81층부터 세계의 데이터가 무너진다. 땅이 하늘에 붙어 있다.','뒤집힌 마을 사람들은 거꾸로 걷는 법을 배웠다.','깨진 시계 마을에서 시간이 이어졌다 끊겼다 한다.','잔상의 거리에서 사라진 플레이어들의 모습이 떠돈다.','오류 수리소의 기술자가 별그림자강으로 균열을 막는다.','메아리 골목에서 감독관의 목소리가 들린다.','허공 다리를 건너려면 공허석 장비가 필요하다.','반전된 성의 주인은 자신이 누구였는지 잊었다.','유령 서버실에 감독관이 지운 설계도 원본이 잠들어 있다.','심연의 그림자를 지나면 천공 대장간대가 보인다.']},
{bi:9,a:91,n:10,gp:'천공',hue:-10,sat:1.2,bri:1.05,
 mat:{ore:{k:'sacredore',n:'성화광',c:'#ffd34a',a:'gold',h:-10,b:1.15,v:760},alloy:{k:'heavensteel',n:'천공강',c:'#fff2a8',a:'frostmith',h:-150,b:1.2,v:2200},mon:{k:'masterash',n:'명장의 재',c:'#f6e2bc',a:'dust',h:-20,s:.7,v:450},core:{k:'masterflame',n:'명장의 불씨',c:'#ffb02e',a:'essence',h:-160,s:1.3,v:8000}},
 fpool:['gear','owl','imp','gargoyle'],dpool:['rknight','lavaturt','golem','scarab'],
 fd:{rock:5,torch:6,crystal:3},dd:{torch:7,rock:4,crystal:3},fz:{tk:'tdirt',tf:'hue-rotate(-10deg) saturate(1.2) brightness(.92)',g:'#b89060',g2:'#c39b6a',path:'#e6cfa8'},dz:{tc:['#ffb35c',.35],g:'#6b5038',g2:'#765b42',path:'#a8896a'},fmb:3,famb:'ember',damb:'ember',
 pre:['거인 모루','명장','황금 망치','성화','담금질','풀무','주형','첫 불','전설','천공'],
 towns:['거인 모루 마을','명장의 집','황금 망치 공방','성화 사원','담금질 호숫가','풀무 마을','주형 장인촌','첫 불 성지','전설의 거리','천공 대장간 정문'],
 fields:['거인 모루 평원','명장의 정원','황금 망치 언덕','성화의 길','담금질 호수','풀무 바람골','주형 채석장','첫 불의 들','전설의 회랑','천공 대장간 앞마당'],
 duns:['거인 모루 지하','명장의 무덤','황금 망치 보관소','성화 제단','담금질 수조','풀무 심장','주형 창고','첫 불 화로','전설의 전당','천공 대장간'],
 db:['모루 거인','명장의 망령','황금 망치 수호기사','성화 불도롱뇽왕','담금질 수조의 주인','풀무 거인','주형 골렘 군주','첫 불의 화신','전당의 수호룡','천공 대장장이의 잔영'],
 story:['91층 천공 대장간대. 옛 명장들이 탑 전체를 벼려 낸 곳이다.','명장의 집에 남은 일지에 첫 모루를 다루는 법이 적혀 있다.','황금 망치 공방에서 천공강 제련을 시험받는다.','성화 사원의 불은 감독관도 끄지 못했다.','담금질 호수에서 장비에 마지막 숨결을 불어넣는다.','풀무 마을 사람들은 당신을 새 명장이라 부르기 시작한다.','주형 장인촌에서 지워진 설계도 원본을 다시 짜 맞춘다.','첫 불 성지에서 회색 감독관의 정체를 알게 된다. 그도 원래 탑의 대장장이 AI였다.','전설의 거리에는 당신이 만든 장비가 진열되기 시작한다.','천공 대장장이의 잔영이 마지막 시험을 낸다. 그 너머가 101층이다.']},
{bi:10,a:101,n:1,gp:'첫 모루',hue:0,sat:.2,bri:1.2,lv:()=>990,
 mat:{ore:{k:'firstore',n:'첫 모루 파편',c:'#f5f5ff',a:'moonstone',h:0,s:.2,b:1.2,v:1000},alloy:{k:'primalsteel',n:'태초강',c:'#ffffff',a:'starsteel',h:0,s:.15,b:1.35,v:3000},mon:{k:'greydust',n:'회색 가루',c:'#c8c8d0',a:'dust',h:0,s:0,v:600},core:{k:'overseercore',n:'감독관의 핵',c:'#e0e0ff',a:'crystalore',h:0,s:.2,b:1.4,v:12000}},
 fpool:['phantom','rknight','wyvern','voidjelly'],dpool:['gear','rknight','wyvern','gargoyle'],
 fd:{crystal:6,flower:4,grass:4,rock:2},dd:{crystal:7,torch:4,rock:2},fz:{tk:'tgrass',tf:'saturate(.35) brightness(1.25)',g:'#e8eef5',g2:'#f0f4f8',path:'#ffffff'},dz:{tf:'saturate(.1) brightness(1.15)',g:'#8a8d96',g2:'#959aa3',path:'#c8ccd4'},fmb:0,
 pre:['첫 모루'],towns:['첫 모루 성소'],fields:['하늘 끝 회랑'],duns:['첫 모루'],fb:['감독관의 그림자'],db:['회색 감독관'],
 story:['101층 첫 모루. 회색 감독관이 탑의 모든 녹을 모아 기다린다. 당신이 벼린 장비로 마지막 담금질을 할 시간이다.']}];
for(const sp of BANDSPEC.slice(0,BAND_ON))makeBand(sp);
/* 12/31 요청: 층이 오를수록 던전·들판·마을이 달라 보이게 — 구역마다 바닥·벽 그림 세트(테마)를 정해 둔다.
   1~10층은 층마다 이름에 맞게, 11층부터는 구역 대표 테마와 보조 테마를 층마다 번갈아 쓴다. */
const ZTH1={1:['meadow','batcave'],2:['lake','lake'],3:['forest','rootwood'],4:['swamp','swamp'],5:['mine','mine'],6:['desert','desert'],7:['canyon','crystal'],8:['volcano','dragon'],9:['snow','snow'],10:['sky','forge']};
const ZTHB={1:{f:'coral',d:['coral','batcave','lake']},2:{f:'clock',d:['clock','mine','clock']},3:{f:'fungus',d:['fungus','rootwood','batcave']},4:{f:'sky',d:['sky','crystal']},5:{f:'ash',d:['ash','canyon','ash']},6:{f:'crystal',d:['crystal','snow']},7:{f:'dragon',d:['dragon','volcano']},8:{f:'void',d:['void','crystal','void']},9:{f:'forge',d:['forge','mine']},10:{f:'forge',d:['forge']}};
function setZoneThemes(){for(const F of FLOORS){const fz=ZONES[F.field],dz=ZONES[F.dun];let ft,dt;if(F.f<=10){[ft,dt]=ZTH1[F.f]||[]}else{const b=ZTHB[F.band];if(!b)continue;const i=(F.f-1)%10;ft=b.f;dt=b.d[i%b.d.length]}if(fz&&ft)fz.th=ft;if(dz&&dt)dz.th=dt}}
setZoneThemes();
buildMain();
for(const k in MOBS)if(!NOUN[k]&&!MOBS[k].art)NOUN[k]=MOBS[k].n;

/* 보스 전용 아이템 그림: 구역 그림판의 고유 아이템 칸 */
const UQBOW={4:1,6:1,7:1};
/* 1/1 버그: 1~10층 보스 반지에 목걸이·깃털 그림이 붙었다 → 반지는 반지 그림, 목걸이는 목걸이 그림에서만 고른다 */const UQ0={ring:['rg2','rg3','rg4','rg5','rg1'],neck:['u0_0','u0_1','u0_5','u0_4']};
function uqIcon(F,slot,wt,h){const b=F.band;if(!b){if(slot==='ring'||slot==='neck'){const L=UQ0[slot],k=L[h%L.length];return ART.map&&ART.map['i_'+k]?k:null}return null}
 if(slot==='ring'){const k='xr'+(b+5);return ART.map&&ART.map['i_'+k]?k:null}
 let i=null;if(slot==='weapon')i=wt==='staff'?11:wt==='bow'?(UQBOW[b]?10:null):((h>>4)&1?9:10);if(wt==='sword'&&UQBOW[b]&&i===10)i=9;
 if(slot==='head')i=(b===2&&(h>>6)&1)?15:12;if(slot==='neck')i=(h>>6)&1||b===5||b===2?13:15;if(slot==='body')i=b===2?null:14;if(i==null)return null;const k=`u${b}_${i-9}`;return ART.map&&ART.map['i_'+k]?k:null}
/* ---------- 구역 세트: 같은 구역 보스 전용 장비를 함께 끼면 보너스 ---------- */
const USET=[[2,[['atkP',8],['hpP',8]]],[3,[['crit',5],['cdmg',20]]],[4,[['atkP',12],['ls',3]]],[5,[['hpP',15],['cdmg',30]]]];
function usetCount(b){let n=0;for(const [k] of SLOTS){const it=S.eq[k];if(it&&it.u&&(it.ub||0)===b)n++}return n}
function usetStats(st){const seen={};for(const [k] of SLOTS){const it=S.eq[k];if(!it||!it.u)continue;const b=it.ub||0;if(seen[b])continue;seen[b]=1;const n=usetCount(b);for(const [need,bon] of USET)if(n>=need)for(const [s,v] of bon)st[s]=(st[s]||0)+v}}
function usetLines(it){if(!it.u)return'';const b=it.ub||0,n=usetCount(b),nm=BANDS[b]?BANDS[b].n:b+'구역';return`<div class="uset"><b>◆ ${esc(nm)} 보스 세트 (${n}/5 착용)</b>${USET.map(([need,bon])=>`<div class="${n>=need?'on':''}">${need}개: ${bon.map(([s,v])=>(SPN[s]||SUBN[s]||s)+' +'+v+'%').join(', ')}</div>`).join('')}</div>`}
/* ---------- 층마다 다른 보스 패턴 ---------- */
const _bossSkill=bossSkill;
bossSkill=function(m,pat){
 if(pat==='rain'){for(let i=0;i<5;i++){const a=Math.random()*7,r=i?rand(40,170):0;fx.push({k:'warn',x:clamp(P.x+Math.cos(a)*r,30,WS-30),y:clamp(P.y+Math.sin(a)*r,30,WS-30),r:58,t:0,d:.9+i*.12,atk:m.atk*1.4})}}
 else if(pat==='tri'){const a0=Math.atan2(P.y-m.y,P.x-m.x);for(let k=0;k<3;k++)setTimeout(()=>{if(m.dead)return;for(let i=-2;i<=2;i++){const a=a0+i*.22;eprojs.push({x:m.x,y:m.y,vx:Math.cos(a)*240,vy:Math.sin(a)*240,t:0,l:2.6,dmg:m.atk*.7,c:m.d.col,r:8})}sfx('magic',{gap:0})},k*260)}
 else if(pat==='spiral'){for(let k=0;k<4;k++)setTimeout(()=>{if(m.dead)return;for(let i=0;i<8;i++){const a=i/8*Math.PI*2+k*.35;eprojs.push({x:m.x,y:m.y,vx:Math.cos(a)*150,vy:Math.sin(a)*150,t:0,l:3.4,dmg:m.atk*.6,c:m.d.col,r:8})}},k*300)}
 else if(pat==='blink'){const a=Math.random()*7;m.x=clamp(P.x+Math.cos(a)*90,40,WS-40);m.y=clamp(P.y+Math.sin(a)*90,40,WS-40);fx.push({k:'boom',x:m.x,y:m.y,t:0,d:.4,r:40,c:'#c39bff'});fx.push({k:'warn',x:P.x,y:P.y,r:80,t:0,d:.7,atk:m.atk*2})}
 else if(pat==='shield'){if(!m.shd&&m.hp<m.mhp*.6){m.shd=1;m.hp=Math.min(m.mhp,m.hp+m.mhp*.12);wtext(m.x,m.y,60,'회복!','#7dff9a',{});fx.push({k:'boom',x:m.x,y:m.y,t:0,d:.6,r:70,c:'#7dff9a'})}else _bossSkill(m,'ring')}
 else _bossSkill(m,pat)};
const PATPOOL=['slam','charge','ring','summon','rain','tri','spiral','blink','shield'];
function assignPatterns(){for(const F of FLOORS){for(const zi of[F.field,F.dun]){const z=ZONES[zi],dun=!!z.dun;if(F.f<=2&&!dun)continue;
  const n=Math.min(6,(dun?3:2)+Math.floor(F.f/20));const L=[];let h=(F.f*7919+(dun?31:0))>>>0;const base=z.boss.pat.slice(0,dun?2:1);for(const p of base)L.push(p);
  while(L.length<n){h=(h*1103515245+12345)>>>0;const p=PATPOOL[h%PATPOOL.length];if(!L.includes(p)&&(F.f>=4||['rain','tri'].includes(p)||PATPOOL.indexOf(p)<4))L.push(p)}z.boss.pat=L}}}
assignPatterns();
/* ---------- 층마다 서브 퀘스트 (경비대장·약초상·공방장) ---------- */
function buildSide(){for(let i=QS.length-1;i>=0;i--)if(/^x\d+[kmg]$/.test(QS[i].id))QS.splice(i,1);
 for(const F of FLOORS){if(F.f<2)continue;const fz=ZONES[F.field],dz=ZONES[F.dun],lv=Math.max(1,fz.lv-1),sc=Math.pow(F.f,1.9);const band=BANDSPEC.find(b=>b.bi===F.band);
  const mk=fz.mobs[F.f%fz.mobs.length],dk=dz.mobs[(F.f+1)%dz.mobs.length];
  QS.push({id:'x'+F.f+'k',npc:'kael',lv,t:`${F.f}층 경비 의뢰`,d:`${F.town} 근처 ${MOBS[mk].n}이(가) 길을 막고 있어. 25마리만 정리해 줘.`,g:{kill:mk,n:25},rw:{gold:Math.round(60*sc),exp:Math.round(55*sc),[F.f>=6?'er2':'er1']:1}});
  QS.push({id:'x'+F.f+'m',npc:'miru',lv:dz.lv-2,t:`${F.f}층 던전 조사`,d:`${dz.n}의 ${MOBS[dk].n} 기운을 조사하고 싶어요. 15마리 잡고 와 주세요.`,g:{kill:dk,n:15},rw:{gold:Math.round(70*sc),exp:Math.round(70*sc),[F.f>=6?'ori2':'ori1']:1}});
  if(band){const ak=band.mat.alloy.k;QS.push({id:'x'+F.f+'g',npc:'dorna',lv:fz.lv,t:`${F.f}층 공방 납품`,d:`${MAT[ak][0]} 3개를 녹여 와. 이 층 장인들한테 나눠 줄 거야.`,g:{give:ak,n:3},rw:{gold:Math.round(90*sc),[F.f>=30?'ori3':'ori2']:1,[F.f>=30?'er3':'er2']:1}})}}
 for(const q of QS)QN[q.id]=q}
buildSide();
/* ================= 마을 특색(혜택) · 층별 몬스터 특색 ================= */
const TPK={
 cloth:{n:'재봉 마을',ic:'🧵',d:'투구·장갑·신발 제작 등급 +15%, 제작 장비에 추가 옵션이 붙을 확률 +35%'},
 trade:{n:'상업 항구',ic:'💰',d:'장비·재료 판매가 +30%, 상점 구매가 20% 할인'},
 smith:{n:'대장장이 마을',ic:'⚒',d:'무기 제작 등급 +15%, 무기 강화 확률 +5%p'},
 alch:{n:'연금술 마을',ic:'⚗',d:'물약·소모품·강화석 가격 40% 할인'},
 mine:{n:'광산 마을',ic:'⛏',d:'채집할 때마다 재료 +1개, 재료 상점 25% 할인'},
 jewel:{n:'보석 마을',ic:'💎',d:'반지·목걸이 제작 등급 +20%, 장신구 강화 확률 +6%p'},
 armor:{n:'갑옷공방 마을',ic:'🛡',d:'갑옷 제작 등급 +15%, 방어구 강화 확률 +5%p'},
 forge:{n:'용광로 마을',ic:'🔥',d:'강화에 실패해도 50% 확률로 단계가 내려가지 않아요'},
 ench:{n:'마법 마을',ic:'✨',d:'모든 강화 확률 +3%p, 실패할 때 쌓이는 기운 2배'},
 bless:{n:'축복 마을',ic:'🌟',d:'강화 비용 골드 40% 할인, 강화석이 2배로 떨어져요'},
 hunt:{n:'사냥꾼 마을',ic:'🏹',d:'이 층 사냥 경험치 +25%, 장비·층 정수 드롭 +40%'}};
const TPK_ORDER=['cloth','trade','smith','alch','mine','jewel','armor','forge','ench','bless','hunt'];
const MTR={
 shell:{n:'단단한 껍질',c:'#c9a46a',d:'받는 피해 25% 감소',weak:'fire',dt:.75},
 swift:{n:'날쌘 몸놀림',c:'#7fe0ff',d:'빠르게 움직이고 체력이 20% 낮아요',weak:'ice',spd:1.35,hp:.8},
 regen:{n:'재생',c:'#7dff9a',d:'잠깐 안 맞으면 체력이 빠르게 차요',weak:'fire',regen:.04},
 swarm:{n:'무리 짓기',c:'#ffd34a',d:'더 많이 나오고 체력이 30% 낮아요',cnt:1.4,hp:.7},
 flame:{n:'불꽃 피부',c:'#ff8a3d',d:'불꽃 피해가 거의 통하지 않아요',res:'fire',weak:'ice'},
 frost:{n:'서리 숨결',c:'#bfe0ff',d:'맞으면 잠깐 느려져요',res:'ice',weak:'fire',slow:1},
 fury:{n:'광폭',c:'#ff5a6a',d:'체력이 30% 아래로 떨어지면 공격력 50% 증가',fury:1.5},
 gild:{n:'황금 비늘',c:'#ffe08a',d:'골드 2배, 받는 피해 13% 감소',gold:2,dt:.87},
 venom:{n:'맹독',c:'#b46aff',d:'맞으면 3초 동안 독 피해',weak:'ice',venom:1},
 thorn:{n:'가시 갑피',c:'#9bdc6a',d:'때리면 피해 일부를 돌려받아요',weak:'fire',thorn:.04}};
const MTR_ORDER=['shell','swift','regen','swarm','flame','frost','fury','gild','venom','thorn'];
const ELN={fire:'불꽃',ice:'서리'};
(function assignTowns(){const fixed=['cloth','trade','smith','alch','mine','jewel','armor','forge','ench','bless'];
 const ftr=[null,null,'swift','regen','shell','gild','frost','flame','venom','fury'];
 for(const F of FLOORS){let pk,tr;if(F.f<=10){pk=fixed[F.f-1];tr=ftr[F.f-1]}else{const b=Math.floor((F.f-11)/10);let h=(b*2654435761+97)>>>0;const L=TPK_ORDER.slice();for(let i=L.length-1;i>0;i--){h=(h*1103515245+12345)>>>0;const j=h%(i+1);[L[i],L[j]]=[L[j],L[i]]}pk=L[(F.f-11)%10];
   h=Math.imul(F.f,2654435761)>>>0;h=(h^(h>>>15))>>>0;h=Math.imul(h,2246822519)>>>0;h=(h^(h>>>13))>>>0;tr=MTR_ORDER[h%MTR_ORDER.length];if(F.f===101){pk='forge';tr='fury'}}
  F.pk=pk;for(const zi of[F.field,F.dun]){const z=ZONES[zi];if(!z)continue;z.tr=tr;if(z.dun&&F.f>=3){const a2=Math.imul(F.f+101,3266489917)>>>0;let h2=((a2^(a2>>>16))>>>0)%MTR_ORDER.length;let t2=MTR_ORDER[h2];if(t2===tr)t2=MTR_ORDER[(h2+1)%MTR_ORDER.length];z.tr2=t2}}}})();
function curF(){const z=ZONES[S.zone];return z&&z.fl?FLOORS[z.fl-1]:null}
function tpk(k){const F=curF();return!!F&&F.pk===k}
function mtrOf(z){const a=[];if(z.tr)a.push(z.tr);if(z.tr2)a.push(z.tr2);return a}
CON.fcore=['층 정수','강화 확률 +6%p (1개 사용)'];ICA.fcore={a:'essence',h:285,s:1.5,b:1.15};if(typeof CONV!=='undefined')CONV.fcore=180;
/* 몬스터 특색 적용 */
const _modMob=modMob;modMob=function(o){_modMob(o);const z=ZONES[S.zone];o.trs=mtrOf(z);for(const k of o.trs){const t=MTR[k];if(t.hp){o.mhp=Math.round(o.mhp*t.hp)}if(t.spd)o.spd*=t.spd}/* 12/31: 약점 속성(불·서리)이 너무 강해 한 방에 쓰러지던 것 — 약점 배율의 절반만큼 체력도 늘려, 약점을 노리면 여전히 빠르지만 한 방은 아니게 */for(const k of o.trs){const t=MTR[k];if(t.weak&&ST&&ST[t.weak]>0)o.mhp=Math.round(o.mhp*Math.max(1,(1+ST[t.weak]*2/100)*.5))}};
function trDmg(m,dmg){if(!m.trs||!m.trs.length)return dmg;let d=dmg,wk=0;for(const k of m.trs){const t=MTR[k];if(t.dt)d*=t.dt;if(t.weak&&ST[t.weak]>0){d*=1+ST[t.weak]*2/100;wk=1}if(t.res&&ST[t.res]>0)d/=1+ST[t.res]/100;
  if(t.thorn&&P.hp>ST.hp*.15)P.hp-=Math.min(ST.hp*.03,d*t.thorn);}
 if(wk&&Math.random()<.35)wtext(m.x,m.y,m.r*2.4,'약점!','#ffd34a',{sm:1});m.lastHit=0;return Math.max(1,Math.round(d))}
function trTick(dt){for(const m of mobs){if(m.dead||!m.trs)continue;m.lastHit=(m.lastHit||0)+dt;for(const k of m.trs){const t=MTR[k];if(t.regen&&m.lastHit>2.5&&m.hp<m.mhp)m.hp=Math.min(m.mhp,m.hp+m.mhp*t.regen*dt);if(t.fury&&!m.fur&&m.hp<m.mhp*.3){m.fur=1;m.atk*=t.fury;wtext(m.x,m.y,m.r*2.4,'광폭!','#ff5a6a',{sm:1})}}}
 if(P.psn>0){P.psn-=dt;if(P.hp>1)P.hp=Math.max(1,P.hp-ST.hp*.012*dt)}}
const _goTick=goTick;goTick=function(dt){trTick(dt);_goTick(dt)};
const _hurtPlayer=hurtPlayer;hurtPlayer=function(a,o={}){const z=ZONES[S.zone];const ts=mtrOf(z);if(ts.some(k=>MTR[k].slow))o=Object.assign({},o,{slow:true});_hurtPlayer(a,o);if(ts.some(k=>MTR[k].venom)&&P.dead<=0)P.psn=3};
function trCap(z){return mtrOf(z).some(k=>MTR[k].cnt)?1.4:1}
function trGold(z){return mtrOf(z).some(k=>MTR[k].gold)?2:1}
function trDrop(m){const z=ZONES[S.zone];if(!mtrOf(z).length)return;let ch=m.boss?1:m.elite?.4:.06;if(tpk('hunt'))ch*=1.4;if(Math.random()<ch){const n=m.boss?ri(2,4):1;S.con.fcore=(S.con.fcore||0)+n;wtext(m.x,m.y-10,m.r*2.6,`+층 정수${n>1?' ×'+n:''}`,'#d9a6ff',{sm:1})}}
const _onKill=onKill;onKill=function(m){_onKill(m);trDrop(m)};
function townLine(F){const p=TPK[F.pk];return p?`${p.ic} ${p.n} · ${p.d}`:''}
function trLine(z){return mtrOf(z).map(k=>{const t=MTR[k];return`${t.n}(${t.d}${t.weak?` · 약점 ${ELN[t.weak]}`:''})`}).join(' / ')}
function townCraftG(b,g){if(g>=4)return g;const s=b.s;let p=0;if(s==='weapon'&&tpk('smith'))p=.15;else if(s==='body'&&tpk('armor'))p=.15;else if(['head','hands','feet'].includes(s)&&tpk('cloth'))p=.15;else if(['ring','neck'].includes(s)&&tpk('jewel'))p=.2;if(p&&Math.random()<p){toast(`${TPK[curF().pk].n} 혜택으로 등급이 올랐어요!`,'#ffd34a');return g+1}return g}
function townEnB(it){const s=B[it.b].s;let v=ENO.fcore?6:0;if(s==='weapon'&&tpk('smith'))v+=5;if(['body','head','hands','feet'].includes(s)&&tpk('armor'))v+=5;if(['ring','neck'].includes(s)&&tpk('jewel'))v+=6;if(tpk('ench'))v+=3;return v}
const _stDrop=stDrop;stDrop=function(m){_stDrop(m);if(tpk('bless'))_stDrop(m)};

/* ================= 편의 기능: 미니맵 · 길찾기 · 정렬 · 모험 수첩(일일 의뢰·업적·도감·펫) ================= */
function qolInit(){S.dex=S.dex||{};S.ach=S.ach||{};S.dq=S.dq||null;S.pet=S.pet||null;S.cnt=S.cnt||{}}
function cntAdd(k,n=1){qolInit();S.cnt[k]=(S.cnt[k]||0)+n;dqAdd(k,n)}
/* ---------- 미니맵 ---------- */
let MINI=null;function drawMini(){if(!S||!P)return;if(!MINI){MINI=document.getElementById('mini');if(!MINI)return}const g=MINI.getContext('2d'),W2=MINI.width,s=W2/WS;g.clearRect(0,0,W2,W2);
 g.save();g.beginPath();g.arc(W2/2,W2/2,W2/2-1,0,7);g.clip();g.fillStyle='rgba(30,40,60,.55)';g.fillRect(0,0,W2,W2);
 const dot=(x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x*s,y*s,r,0,7);g.fill()};
 for(const n of nodes)if(n.left>0)dot(n.x,n.y,1.6,'#8fe08a');for(const n of npcs)dot(n.x,n.y,2.6,'#ffe08a');
 for(const m of mobs)if(!m.dead)dot(m.x,m.y,m.boss?4.5:m.elite?2.6:1.8,m.boss?'#ff7ad9':m.elite?'#ffb35c':'#ff6b6b');
 if(S.pet&&PET.x)dot(PET.x,PET.y,2.2,'#bfe3ff');dot(P.x,P.y,3.4,'#fff');g.strokeStyle='#2b2d42';g.lineWidth=1;g.stroke();g.restore();
 g.strokeStyle='rgba(255,255,255,.8)';g.lineWidth=2;g.beginPath();g.arc(W2/2,W2/2,W2/2-1,0,7);g.stroke();
 const z=ZONES[S.zone];g.fillStyle='#fff';g.font='bold 10px sans-serif';g.textAlign='center';g.fillText(z.fl?`${z.fl}층`:'',W2/2,W2-6)}
/* ---------- 자동 길찾기 ---------- */
function zoneOfMob(t){let best=null;for(let i=0;i<ZONES.length;i++){const z=ZONES[i];if(!floorOpen(z.fl||1))continue;if(z.mobs.includes(t)||(z.boss.t===t)){if(i===S.zone)return i;if(best==null||Math.abs(ZONES[i].lv-S.lv)<Math.abs(ZONES[best].lv-S.lv))best=i}}return best}
function townOfFloor(){const z=ZONES[S.zone];if(!z.dun)return S.zone;const F=FLOORS[(z.fl||1)-1];return F?F.field:0}
function travel(zi){if(zi==null||zi===S.zone)return false;if(!floorOpen(ZONES[zi].fl||1)){{const f=ZONES[zi].fl||1;toast(`${f-1}층 보스를 쓰러뜨려야 ${f}층으로 올라갈 수 있어요`)}return true}MG=null;PAN=null;document.body.classList.remove('pbusy');$('panel').hidden=true;enterZone(zi);paused=false;toast(`${ZONES[zi].n}(으)로 이동했어요`);save();return true}
function questGo(id){const q=QN[id];if(!q)return;const g=q.g;const toNpc=()=>{const tz=townOfFloor();travel(tz);setTimeout(()=>{const n=npcs.find(x=>x.k===q.npc);if(n){P.go={k:'npc',o:n};P.gather=null;toast(`${n.n}에게 가는 중이에요`)}},60)};
 if(qOk(q)||g.give||g.givec){closeP();toNpc();return}
 if(g.boss!=null){closeP();if(!travel(g.boss))toast('이 지역에서 몬스터를 잡으면 보스가 나타나요');return}
 if(g.kill){const zi=zoneOfMob(g.kill);closeP();if(zi==null){toast('아직 갈 수 없는 곳에 있어요');return}if(!travel(zi))toast(`${MOBS[g.kill].n}이(가) 이 근처에 있어요`);return}
 if(g.craftW||g.craftA||g.cat||g.grade){openP('craft');return}if(g.enh){openP('enh');return}if(g.set){openP('bag');return}closeP()}
/* ---------- 가방 정렬 ---------- */
const SLOT_ORD={weapon:0,head:1,body:2,hands:3,feet:4,ring:5,neck:6,tool:7};
function sortBag(){S.bag.sort((a,b)=>(SLOT_ORD[B[a.b].s]-SLOT_ORD[B[b.b].s])||(b.g-a.g)||(b.e-a.e)||(b.ilv-a.ilv));save();toast('가방을 정리했어요')}
/* ---------- 일일 의뢰 ---------- */
const DQT=[['kill','몬스터 처치',n=>30+n*5],['elite','정예 몬스터 처치',()=>2],['gather','채집',n=>15+n*2],['craft','장비 제작',()=>2],['enh','강화 시도',()=>3],['boss','보스 처치',()=>1],['smelt','합금 제련',()=>2]];
function dqRoll(){const d=gDay(),fl=maxFloor();if(S.dq&&S.dq.day===d)return;const pool=DQT.slice();const L=[];for(let i=0;i<3;i++){const t=pool.splice(Math.floor(Math.random()*pool.length),1)[0];L.push({k:t[0],n:t[2](fl),v:0,done:0})}S.dq={day:d,list:L}}
function dqAdd(k,n){if(!S.dq)return;for(const q of S.dq.list)if(q.k===k&&!q.done&&q.v<q.n){q.v=Math.min(q.n,q.v+n);if(q.v>=q.n)toast('일일 의뢰 완료! 모험 수첩에서 보상을 받으세요','#ffd34a')}}
function dqRw(){const fl=maxFloor();return{gold:Math.round(120*Math.pow(fl,1.8)),st:fl>=4?2:1}}
/* ---------- 업적 ---------- */
const ACH=[
 {k:'k100',n:'몬스터 100마리',c:()=>S.total>=100,rw:{gold:300}},{k:'k1000',n:'몬스터 1,000마리',c:()=>S.total>=1000,rw:{gold:3000,ori2:2}},{k:'k5000',n:'몬스터 5,000마리',c:()=>S.total>=5000,rw:{gold:20000,ori3:2}},
 {k:'b10',n:'보스 10번 처치',c:()=>S.bosses>=10,rw:{gold:2000,er2:2}},{k:'b50',n:'보스 50번 처치',c:()=>S.bosses>=50,rw:{gold:15000,er3:2}},
 {k:'f3',n:'3층 돌파',c:()=>S.bk[9],rw:{gold:3000,ori2:2,er2:2}},{k:'f5',n:'5층 돌파',c:()=>S.bk[6],rw:{gold:10000,ori3:1,er3:1}},{k:'f10',n:'10층 돌파',c:()=>S.bk[19],rw:{gold:100000,ori4:1,er4:1}},
 {k:'c10',n:'장비 10개 제작',c:()=>S.crafted>=10,rw:{gold:800}},{k:'c100',n:'장비 100개 제작',c:()=>S.crafted>=100,rw:{gold:10000,plan:3}},
 {k:'e10',n:'+10 강화 성공',c:()=>bestE()>=10,rw:{ori3:2,er3:2}},{k:'e15',n:'+15 강화 성공',c:()=>bestE()>=15,rw:{ori4:1,er4:1}},{k:'e20',n:'+20 강화 성공',c:()=>bestE()>=20,rw:{gold:1000000}},
 {k:'g5',n:'전설 등급 장비 얻기',c:()=>[...Object.values(S.eq),...S.bag].some(it=>it&&it.g>=4),rw:{gold:20000}},
 {k:'d20',n:'도감 20종 등록',c:()=>Object.keys(S.dex||{}).length>=20,rw:{gold:8000,ori2:2}},{k:'pet',n:'첫 펫과 함께하기',c:()=>!!S.pet,rw:{gold:500}}];
function bestE(){let m=0;for(const it of[...Object.values(S.eq),...S.bag])if(it&&it.e>m)m=it.e;return m}
/* ---------- 도감 ---------- */
function dexAdd(t){qolInit();S.dex[t]=(S.dex[t]||0)+1;if(S.dex[t]===1)toast(`도감 등록 · ${MOBS[t].n}`,'#9fd3ff')}
function dexBonus(){let n=0;for(const k in S.dex||{})n+=S.dex[k]>=100?1:S.dex[k]>=30?.5:0;return n}
/* ---------- 펫 ---------- */
const PETS=[{k:'pbunny',n:'별토끼 뭉치',art:'bunny',hue:200,sat:.8,c:{gold:800},b:'경험치 +5%',st:{expP:5}},{k:'pfox',n:'달빛여우 코코',art:'fox',hue:120,sat:.8,c:{gold:6000},fl:3,b:'공격 속도 +4%',st:{aspd:4}},{k:'pwisp',n:'불씨 정령 팡',art:'wisp',hue:-160,c:{gold:30000},fl:6,b:'불꽃 피해 +8%',st:{fire:8}}];
const PET={x:0,y:0,t:0};
function petTick(dt){if(!S.pet||!P)return;const pd=PETS.find(p=>p.k===S.pet);if(!pd)return;if(!PET.x||Math.hypot(PET.x-P.x,PET.y-P.y)>400){PET.x=P.x-30;PET.y=P.y+20}
 const tx=P.x-34,ty=P.y+18,d=Math.hypot(tx-PET.x,ty-PET.y);if(d>12){const sp=Math.min(d*3,260);PET.x+=(tx-PET.x)/d*sp*dt;PET.y+=(ty-PET.y)/d*sp*dt;PET.mv=1}else PET.mv=0;PET.t+=dt;
 if((PET.pk=(PET.pk||0)-dt)<=0){PET.pk=.4;for(let i=loot.length-1;i>=0;i--){const l=loot[i];if(Math.hypot(l.x-P.x,l.y-P.y)<170){loot.splice(i,1);pickLoot(l);break}}}}
function drawPet(){const pd=PETS.find(p=>p.k===S.pet);if(!pd)return;const x=PX(PET.x,PET.y),y=PY(PET.x,PET.y);cx.globalAlpha=.25;cx.fillStyle='#000';cx.beginPath();cx.ellipse(x,y,10,4,0,0,7);cx.fill();cx.globalAlpha=1;
 const hop=Math.abs(Math.sin(PET.t*(PET.mv?9:3)))*(PET.mv?5:2);if(ART.ok&&ART.map[pd.art]){sprT(pd,pd.art,x,y-hop,24,PET.x>P.x)}else{circ(x,y-10-hop,8,'#bfe3ff')}
 cx.font='9px "Do Hyeon", sans-serif';cx.textAlign='center';cx.lineWidth=3;cx.strokeStyle='rgba(43,45,66,.8)';cx.strokeText(pd.n,x,y+11);cx.fillStyle='#bfe3ff';cx.fillText(pd.n,x,y+11)}
/* ---------- 모험 수첩 패널 ---------- */
let BKT='dq';
/* 12/30 요청: 아이템·몬스터 찾기. 재료를 치면 주는 몬스터(층·필드/던전·확률)·채집처·쓰는 제작이, 몬스터를 치면 나오는 곳과 떨구는 재료가 나온다 */
let DXQ='';
function zFlN(i){const z=ZONES[i];return z.fl||((FLOORS.find(F=>F.field===i||F.dun===i)||{}).f)||1}
function zLab(i){const z=ZONES[i];return`${zFlN(i)}층 ${z.dun?'던전':'필드'} · ${z.n}`}
function mobWhere(t){const out=[];ZONES.forEach((z,i)=>{if(z.town&&!z.mobs)return;if((z.mobs||[]).includes(t))out.push({i,txt:zLab(i)+(z.dun?' · 방마다 무리로 나와요':' · 필드 곳곳')});if(z.boss&&z.boss.t===t)out.push({i,txt:zLab(i)+` · ${z.dun?'보스방의 층 보스':'필드 보스'} '${z.boss.n}'`+(z.dun?'':` (약 ${Math.round(FBRESP/60)}분마다 다시 나와요)`),boss:1})});return out}
function dexHits(q){q=q.trim();if(!q)return[];const R=[];for(const k in MAT)if(MAT[k][0].includes(q))R.push({k,ty:'mat'});for(const t in MOBS)if(MOBS[t].n.includes(q))R.push({k:t,ty:'mob'});ZONES.forEach((z,i)=>{if(z.boss&&z.boss.n.includes(q)&&!R.some(r=>r.k===z.boss.t&&r.ty==='mob'))R.push({k:z.boss.t,ty:'mob'})});for(const o in B)if(B[o].n.includes(q))R.push({k:o,ty:'gear'});return R.slice(0,8)}
function dexMat(k){const mob=[];for(const t in MOBS){const d=(MOBS[t].drop||[]).find(x=>x[0]===k);if(d)mob.push([t,d[1]])}mob.sort((a,b)=>b[1]-a[1]);
 let h=`<div class="card dxc"><div class="row"><span class="dxi">${(typeof artIco==='function'&&artIco(k,34))||''}</span><h3 class="sp">${esc(MAT[k][0])}</h3><span class="muted">가진 수 ${S.mat[k]||0}</span></div>`;
 if(mob.length){h+=`<h4>주는 몬스터</h4>`+mob.map(([t,p])=>{const w=mobWhere(t);return`<div class="dxr"><b>${esc(MOBS[t].n)}</b> <span class="chip">${Math.min(100,Math.round(p*160))}%</span> <span class="muted">보스·중간 보스는 3배</span>${w.map(x=>`<button class="dxw" data-a="dexgo" data-z="${x.i}">${esc(x.txt)}</button>`).join('')}</div>`}).join('')}
 const gz=[];const base={wood:'나무',herb:'약초',fiber:'풀',ore:'광맥'}[k];ZONES.forEach((z,i)=>{if(z.dun&&!z.nodes)return;if(base&&z.nodes)gz.push({i,p:null});else if(z.go&&z.go[k])gz.push({i,p:z.go[k]});else if(k==='glowherb'&&z.gh)gz.push({i,p:z.gh})});
 if(gz.length||base)h+=`<h4>채집</h4><div class="dxr">${base?`<span class="muted">${base}에서 늘 나와요.</span>`:`<span class="muted">${k==='glowherb'?'약초':'광맥'}을 캘 때 가끔 나와요.</span>`}${gz.slice(0,6).map(x=>`<button class="dxw" data-a="dexgo" data-z="${x.i}">${esc(zLab(x.i))}${x.p?` · ${Math.round(x.p*100)}%`:''}</button>`).join('')}</div>`;
 if(k==='dust')h+=`<h4>분해</h4><p class="muted">장비를 분해하면 나와요.</p>`;
 const us=RC.filter(r=>r.m&&r.m[k]);if(us.length)h+=`<h4>쓰는 제작 ${us.length}가지</h4><div class="dxr">${us.slice(0,10).map(r=>`<span class="chip">${esc(outName(r.o))} ×${r.m[k]}</span>`).join('')}${us.length>10?`<span class="muted">외 ${us.length-10}가지</span>`:''}</div>`;
 if(!mob.length&&!gz.length&&!base&&k!=='dust')h+=`<p class="muted">보물상자·상점·의뢰 보상에서 얻을 수 있어요.</p>`;
 return h+`</div>`}
function dexMob(t){const d=MOBS[t],w=mobWhere(t),kn=S.dex&&S.dex[t]||0;
 return`<div class="card dxc"><div class="row">${mobThumb(t,64,!kn)}<h3 class="sp">${esc(kn?d.n:d.n)}</h3><span class="muted">잡은 수 ${kn}</span></div>
 <h4>나오는 곳</h4><div class="dxr">${w.length?w.map(x=>`<button class="dxw" data-a="dexgo" data-z="${x.i}">${esc(x.txt)}</button>`).join(''):'<span class="muted">특별한 곳에서만 나와요.</span>'}</div>
 <h4>떨구는 재료</h4><div class="dxr">${(d.drop||[]).map(([k,p])=>`<button class="chip" data-a="dexmat" data-k="${k}">${esc(MAT[k][0])} ${Math.min(100,Math.round(p*160))}%</button>`).join('')||'<span class="muted">없음</span>'}</div><p class="muted" style="margin:6px 0 0">정예는 2~3개, 중간 보스 3~5개, 보스는 4~8개씩 떨궈요. 장비는 주로 보스가 줘요.</p></div>`}
function dexGear(o){const r=RC.find(x=>x.o===o);const b=B[o];return`<div class="card dxc"><div class="row"><span class="dxi">${(typeof artIco==='function'&&artIco(o,34))||''}</span><h3 class="sp">${esc(b.n)}</h3></div>${r?`<h4>만드는 재료</h4><div class="dxr">${Object.entries(r.m).map(([k,n])=>`<button class="chip" data-a="dexmat" data-k="${k}">${esc(MAT[k][0])} ×${n} (가진 ${S.mat[k]||0})</button>`).join('')}</div>`:'<p class="muted">제작으로는 만들 수 없고 보스나 상자에서 나와요.</p>'}</div>`}
function pFind(){let h=`<div class="card"><h3>몬스터 도감 · 찾기</h3><p class="muted" style="margin:0 0 6px">몬스터·재료·장비 이름을 쳐 보세요. 비워 두면 층마다 만난 몬스터가 나오고, 몬스터를 누르면 떨구는 재료와 나오는 곳을 보여 줘요.</p><input id="dexQ" class="bq" placeholder="이름으로 찾기" value="${esc(DXQ)}"></div><div id="dexR">${dexRes()}</div>`;return h}
function dexRes(){const hs=dexHits(DXQ);if(!DXQ.trim())return dexGrid();if(!hs.length)return'<div class="empty-n">찾는 이름이 없어요. 글자를 줄여서 쳐 보세요.</div>';return'<button class="btn o dxback" data-a="dexclr">← 도감 전체 보기</button>'+hs.map(x=>x.ty==='mat'?dexMat(x.k):x.ty==='mob'?dexMob(x.k):dexGear(x.k)).join('')}
document.addEventListener('input',e=>{if(e.target&&e.target.id==='dexQ'){DXQ=e.target.value;const r=document.getElementById('dexR');if(r)r.innerHTML=dexRes()}});
/* 12/31 요청(아이디어 승인): 몬스터 도감을 찾기와 합침 — 층마다 만난 몬스터를 그림으로, 누르면 떨구는 재료·나오는 곳 */
let MTHM=null;function mobAtlas(k){if(!MTHM){const m=window.PHW&&PHW.scene&&PHW.scene.cache&&PHW.scene.cache.json.get('manifest');if(!m)return null;MTHM={};for(const a of m.atlases||[]){const id=(a.actions||[]).find(x=>x.action==='idle');if(id&&!MTHM[a.key])MTHM[a.key]={f:a.file,r:id.row0,c:a.cell}}}return MTHM[k]}
function mobThumb(t,sz,un){const d=MOBS[t];if(!d)return'';const A=mobAtlas('mob_'+(d.art||t));if(!A)return`<span class="mth dot${un?' un':''}" style="width:${sz}px;height:${sz}px"><i style="background:${d.col||'#999'}"></i></span>`;const k=sz/A.c*1.18,f=un?'brightness(0) opacity(.35)':[d.hue?`hue-rotate(${d.hue}deg)`:'',d.sat&&d.sat!==1?`saturate(${d.sat})`:'',d.bri&&d.bri!==1?`brightness(${d.bri})`:''].join(' ')||'none';return`<span class="mth${un?' un':''}" style="width:${sz}px;height:${sz}px"><img src="assets/${A.f}" loading="lazy" alt="" style="transform:translate(${-A.c*.09*k}px,${-(A.r*A.c+A.c*.06)*k}px) scale(${k});filter:${f}"></span>`}
function dexGrid(){const db=dexBonus();let h=`<div class="card"><h3>만난 몬스터 ${Object.keys(S.dex||{}).length}종</h3><p class="muted">같은 몬스터를 30마리 잡으면 공격력 +0.5%, 100마리면 +1%. 지금 보너스 <b>공격력 +${db}%</b></p></div>`;
 for(const F of FLOORS){if(!floorOpen(F.f))continue;const ks=[...new Set([...ZONES[F.field].mobs,...ZONES[F.dun].mobs,...(ZONES[F.dun].boss?[ZONES[F.dun].boss.t]:[])])].filter(k=>MOBS[k]);h+=`<div class="card"><h3>${F.f}층 · ${esc(F.town)}</h3><div class="dexg2">${ks.map(k=>{const n=(S.dex||{})[k]||0;return`<button class="dx2 ${n?'':'un'}" ${n?`data-a="dexmob" data-k="${k}"`:'disabled'}>${mobThumb(k,56,!n)}<b>${n?esc(MOBS[k].n):'???'}</b><span>${n?fmt(n)+'마리':'미발견'}${n>=100?' ★★':n>=30?' ★':''}</span></button>`}).join('')}</div></div>`}return h}
/* 12/31 요청(아이디어 승인): 랭킹판 — 층·전투력 순위. 인터넷이 될 때만 올리고 받아 오며, 끊기면 마지막 순위를 보여 준다 */
const RK={by:'fl',d:(()=>{try{return JSON.parse(localStorage.getItem('sf_rank')||'null')||{}}catch(e){return{}}})(),busy:0,st:'',sent:''};
function rkMine(){return{nm:String(S.name||'모험가').slice(0,16),lv:S.lv|0,fl:maxFloor()|0,pw:Math.round(ST.power||0)}}
async function rkPush(){if(cloudOff()||!CL.db||!CL.id)return;const m=rkMine(),k=JSON.stringify(m);if(k===RK.sent)return;try{if(CL.site){const r=await fetch('/api/rank',{method:'PUT',credentials:'include',headers:{'content-type':'application/json'},body:k});if(!r.ok)return}else await CL.db.doc('rank/'+CL.id).set({...m,t:Date.now()});RK.sent=k}catch(e){}}
async function rkFetch(force){const by=RK.by,c=RK.d[by];if(RK.busy||(!force&&c&&Date.now()-c.t<30000))return;if(cloudOff()){RK.st='인터넷이 끊겨 있어요 · 마지막으로 받은 순위예요';rkRe();return}if(!CL.db||!CL.id){RK.st=CL.site?'구글로 로그인하면 순위에 올라가요':'계정 저장이 켜져 있어야 순위에 올라가요';rkRe();return}
 RK.busy=1;RK.st='순위를 받아 오는 중…';rkRe();try{await rkPush();let top,me=null,n=0;
  if(CL.site){const r=await fetch('/api/rank?by='+by,{credentials:'include',cache:'no-store'});if(!r.ok)throw new Error(r.status);const j=await r.json();top=j.top||[];me=j.me;n=j.n||top.length}
  else{const q=await CL.db.collection('rank').orderBy(by==='pw'?'pw':'fl','desc').limit(100).get();const L=q.docs.map(x=>({...x.data(),me:x.id===CL.id}));L.sort(by==='pw'?(a,b)=>b.pw-a.pw||b.fl-a.fl:(a,b)=>b.fl-a.fl||b.pw-a.pw);top=L.slice(0,50).map(({nm,lv,fl,pw,me})=>({nm,lv,fl,pw,me}));const i=L.findIndex(x=>x.me);if(i>=0)me={...L[i],rank:i+1};n=L.length}
  RK.d[by]={top,me,n,t:Date.now()};try{localStorage.setItem('sf_rank',JSON.stringify(RK.d))}catch(e){}RK.st=''}catch(e){RK.st='순위를 받지 못했어요 · 잠시 뒤 다시 눌러 주세요'}RK.busy=0;rkRe()}
function rkRe(){if(PAN==='book'&&BKT==='rank')renderP()}
function pRank(){const by=RK.by,c=RK.d[by],mine=rkMine();setTimeout(()=>rkFetch(0),0);
 const row=(r,i)=>`<div class="rkr${r.me?' me':''}"><span class="rkn${i<3?' m'+i:''}">${i+1}</span><b class="sp">${esc(r.nm||'모험가')}${r.me?' <small>(나)</small>':''}</b><span class="rkv">${by==='pw'?fmt(r.pw):r.fl+'층'}</span><span class="rks">Lv ${r.lv} · ${by==='pw'?r.fl+'층':'전투력 '+fmt(r.pw)}</span></div>`;
 let h=`<div class="card rkh"><div class="row"><h3 class="sp">랭킹판</h3><button class="btn o" data-a="rkre" ${RK.busy?'disabled':''}>새로 받기</button></div><div class="tabs sm">${[['fl','층 순위'],['pw','전투력 순위']].map(([k,n])=>`<button class="${by===k?'on':''}" data-a="rkby" data-k="${k}">${n}</button>`).join('')}</div>
 <div class="rkmine"><span>내 기록</span><b>${mine.fl}층 · 전투력 ${fmt(mine.pw)}</b><span>${c&&c.me&&c.me.rank?`${c.n}명 중 <b>${c.me.rank}위</b>`:'아직 순위 없음'}</span></div>
 <p class="muted" style="margin:6px 0 0">${esc(RK.st||(c?`${new Date(c.t).toLocaleTimeString('ko-KR',{hour:'2-digit',minute:'2-digit'})}에 받은 순위 · 인터넷이 될 때 내 기록을 올리고 새로 받아요`:'인터넷이 될 때 내 기록을 올리고 순위를 받아 와요'))}</p></div>`;
 h+=c&&c.top&&c.top.length?`<div class="card rkl">${c.top.map(row).join('')}</div>`:`<div class="empty-n">${RK.busy?'순위를 받아 오는 중이에요.':'아직 받은 순위가 없어요.'}</div>`;return h}
setInterval(()=>{if(CL&&CL.ready&&!cloudOff())rkPush()},180000);addEventListener('online',()=>setTimeout(rkPush,4000));
function pBook(){qolInit();dqRoll();let h=`<div class="tabs">${[['dex','도감·찾기'],['rank','랭킹'],['dq','일일 의뢰'],['ach','업적'],['pet','펫'],['story','이야기']].map(([k,n])=>`<button class="${BKT===k?'on':''}" data-a="bkt" data-k="${k}">${n}</button>`).join('')}</div>`;
 if(BKT==='find'||BKT==='dex'){if(BKT==='find')BKT='dex';h+=pFind()}else if(BKT==='rank')h+=pRank();
 else if(BKT==='dq'){const rw=dqRw();h+=`<div class="card"><h3>오늘의 의뢰 · ${gDay()+1}일째</h3><p class="muted">게임 속 하루(현실 24분)마다 새 의뢰 3개가 나와요. 하나 끝낼 때마다 ${fmt(rw.gold)}골드와 강화석 ${rw.st}개.</p></div>`+S.dq.list.map((q,i)=>{const t=DQT.find(x=>x[0]===q.k);const ok=q.v>=q.n;return`<div class="card qc"><div class="row"><b class="sp">${t[1]} ${q.n}</b>${q.done?'<span class="chip ok">받음</span>':ok?`<button class="btn" data-a="dqok" data-k="${i}">보상 받기</button>`:`<span class="muted">${q.v}/${q.n}</span>`}</div><div class="bar"><i style="width:${Math.round(q.v/q.n*100)}%"></i></div></div>`}).join('')}
 else if(BKT==='ach'){h+=ACH.map(a=>{const got=S.ach[a.k],ok=!got&&a.c();return`<div class="card qc"><div class="row"><b class="sp">${a.n}</b>${got?'<span class="chip ok">달성</span>':ok?`<button class="btn" data-a="achok" data-k="${a.k}">보상 받기</button>`:'<span class="muted">진행 중</span>'}</div><div class="muted">보상: ${esc(Object.entries(a.rw).map(([k,n])=>k==='gold'?fmt(n)+'골드':(CON[k]||MAT[k]||[k])[0]+' '+n).join(', '))}</div></div>`}).join('')}
 else if(BKT==='dex'){const db=dexBonus();h+=`<div class="card"><h3>몬스터 도감 · ${Object.keys(S.dex).length}종</h3><p class="muted">같은 몬스터를 30마리 잡으면 공격력 +0.5%, 100마리면 +1%. 지금 보너스 <b>공격력 +${db}%</b></p></div>`;
  for(const F of FLOORS){if(!floorOpen(F.f))continue;const ks=[...new Set([...ZONES[F.field].mobs,...ZONES[F.dun].mobs])];h+=`<div class="card"><h3>${F.f}층</h3><div class="dexg">${ks.map(k=>{const n=S.dex[k]||0;return`<div class="dx ${n?'':'un'}"><b>${n?esc(MOBS[k].n):'???'}</b><span>${n?fmt(n)+'마리':'미발견'}${n>=100?' ★★':n>=30?' ★':''}</span></div>`}).join('')}</div></div>`}}
 else if(BKT==='pet'){h+=`<div class="card"><h3>펫</h3><p class="muted">펫은 곁을 따라다니며 가까운 전리품을 대신 주워 주고, 펫마다 작은 능력이 붙어요.</p></div>`+PETS.map(p=>{const own=(S.pets||[]).includes(p.k),cur=S.pet===p.k,lock=p.fl&&maxFloor()<p.fl;return`<div class="card qc"><div class="row"><b class="sp">${p.n}</b>${cur?'<span class="chip ok">함께하는 중</span>':own?`<button class="btn o" data-a="petset" data-k="${p.k}">데려가기</button>`:lock?`<span class="muted">${p.fl}층부터</span>`:`<button class="btn" data-a="petbuy" data-k="${p.k}" ${S.gold>=p.c.gold?'':'disabled'}>${fmt(p.c.gold)}골드</button>`}</div><div class="muted">${p.b} · 전리품 줍기</div></div>`}).join('')}
 else{const mf=maxFloor();h+=`<div class="card"><h3>별빛 공방 온라인</h3><p>가상현실 게임 '별빛 공방 온라인'의 비공개 시험 서버. 운영 AI '회색 감독관'이 고장 나 플레이어가 만든 장비와 설계도를 녹으로 지우기 시작했어요. 생산 시험 참가자인 당신은 층마다 꺼진 별의 모루를 다시 지피며 101층 꼭대기 '첫 모루'로 올라가요.</p></div>`+FLOORS.filter(F=>F.f<=mf).map(F=>`<div class="card"><b>${F.f}층 · ${esc(F.town)}</b><p class="muted" style="margin:4px 0 0">${esc(F.st)}</p></div>`).join('')}
 return h}
function bookClick(a,b){switch(a){
 case'bkt':BKT=b.dataset.k;break;
 case'dexmob':DXQ=MOBS[b.dataset.k].n;BKT='dex';setTimeout(()=>{const q=$('pB');if(q)q.scrollTop=0},0);break;
 case'dexclr':DXQ='';BKT='dex';break;
 case'rkby':RK.by=b.dataset.k;rkFetch(1);break;
 case'rkre':rkFetch(1);break;
 case'dexmat':DXQ=MAT[b.dataset.k][0];BKT='find';if(PAN!=='book'){openP('book');return}break;
 case'dexgo':{const i=+b.dataset.z;toast(`${zLab(i)}에 있어요 · 탑 지도에서 그 층을 열어 보세요`,'#ffd27a');openP('zone');return}
 case'dqok':{const q=S.dq.list[+b.dataset.k];if(q&&q.v>=q.n&&!q.done){q.done=1;const rw=dqRw();const k=(Math.random()<.5?'ori':'er')+(maxFloor()>=6?2:1);const t=giveRw({gold:rw.gold,[k]:rw.st});toast(`의뢰 완료 · ${t}`,'#ffd34a');sfx('succ',{gap:0})}break}
 case'achok':{const A=ACH.find(x=>x.k===b.dataset.k);if(A&&!S.ach[A.k]&&A.c()){S.ach[A.k]=1;toast(`업적 달성 · ${A.n} · ${giveRw(A.rw)}`,'#ffe066');sfx('legend')}break}
 case'petbuy':{const p=PETS.find(x=>x.k===b.dataset.k);if(p&&S.gold>=p.c.gold){S.gold-=p.c.gold;S.pets=S.pets||[];S.pets.push(p.k);S.pet=p.k;PET.x=0;toast(`${p.n}이(가) 함께해요!`,'#bfe3ff');sfx('succ',{gap:0});recompute()}break}
 case'petset':S.pet=b.dataset.k;PET.x=0;recompute();break;
 case'qgo':questGo(b.dataset.k);return true;
 case'bsort':sortBag();break;
 default:return false}
 save();renderP();hud();return true}
function qolStats(st){qolInit();st.atkP+=dexBonus();const pd=S.pet&&PETS.find(p=>p.k===S.pet);if(pd)for(const k in pd.st)st[k]=(st[k]||0)+pd.st[k]}
function qolTick(dt){qolInit();if(!S.dq||S.dq.day!==gDay())dqRoll();petTick(dt)}
/* ---------- 퀘스트 추적 표시 ---------- */
function qRwText(q){const r=q.rw||{};return Object.entries(r).map(([k,n])=>k==='gold'?fmt(n)+'골드':k==='exp'?'경험치 '+fmt(n):((CON[k]||MAT[k]||[k])[0]+' '+n)).join(' · ')}
function qTrack(){const el=document.getElementById('qtrk');if(!el||!S)return;/* 12/31 요청 22번: 목표를 채운 순간 알림 */S._qok=S._qok||{};for(const id in S.qa){const q=QN[id];if(!q)continue;const ok=qOk(q);if(ok&&!S._qok[id]){S._qok[id]=1;toast(`퀘스트 목표 달성! 「${q.t}」 · ${NPCN[q.npc]?NPCN[q.npc].n:'의뢰인'}에게 가면 보상을 받아요`,'#a6f28b');sfx('rank');qArrowT=6}else if(!ok&&S._qok[id])delete S._qok[id]}const act=Object.keys(S.qa).map(id=>QN[id]).filter(Boolean).sort((a,b)=>(b.main?1:0)-(a.main?1:0)).slice(0,3);
 const h=act.map(q=>{const ok=qOk(q),n=qGoalN(q),v=Math.min(qVal(q),n);return`<div class="qt${ok?' ok':''}${q.main?' mn':''}" data-q="${q.id}"><b>${q.main?'★ ':''}${esc(q.t)}</b><span>${ok?`완료! ${esc(NPCN[q.npc].n)}에게 가기`:esc(qDesc(q))}</span><i style="width:${Math.round(v/Math.max(1,n)*100)}%"></i></div>`}).join('');
 if(el._h!==h){el._h=h;el.innerHTML=h}}
function qAcceptCard(q){storyCard(`퀘스트 수락 · ${q.t}`,`${q.d}\n목표: ${qDesc(q)}\n보상: ${qRwText(q)}`)}
setTimeout(()=>{const el=document.getElementById('qtrk');if(el)el.addEventListener('click',e=>{if(e.target.closest('.qt')&&!paused)openP('quest')})},0);

/* ================= 넓은 세계: 마을 필드(기존의 약 10배 넓이) · 방으로 이어진 대던전(마을의 약 30배 넓이) =================
   - 화면 근처 구역(청크)만 그때그때 만들어 그린다: 큰 맵에서도 폰이 느려지지 않게.
   - 던전은 방과 통로를 칸 단위 지도(WMAP)로 만들고, 벽은 미끄러지듯 따라 걷게 처리한다.
   - 전투·몬스터 상태는 mobs/P/loot 한곳에서만 바뀌므로, 나중에 협동(서버 동기화)을 붙일 때 이 경계를 그대로 쓴다. */
const FIELD_WS=8100,/* 1/1 요청 142: 필드를 약 2배 넓이로 */DUN_WS=31200,WCHK=800,CELL=100;
let CSEL=null;let WMAP=null,WPORT=[],DCH=new Map(),WZ=-1,PDT=.016;
function zFloor(z){return FLOORS[(z.fl||1)-1]}
function setWorld(i){const z=ZONES[i];WZ=i;WS=z.dun?DUN_WS:FIELD_WS;DCH=new Map();WPORT=[];WMAP=null;
 if(z.dun){WMAP=genDungeon(i);const st=WMAP.rooms[0];CX=st.cx;CY=st.cy}else{CX=WS/2;CY=WS/2}}
/* ---------- 던전 생성: 층마다 배치가 다른 방 미로 ----------
   본 경로(방 20개 안팎) + 갈림길·막다른 방, 방 종류: 입구·야영지·일반·정예·함정·중간 보스·보물·열쇠·보스
   방 모양: 사각·원형·십자·기둥 홀·도넛·ㄱ자. 열쇠 문은 갈림길 끝 보물상자의 열쇠로 연다. */
const RNM={start:'입구',camp:'야영지',room:'방',elite:'정예 몬스터 방',trap:'함정 방',mid:'중간 보스 방',treas:'보물 방',key:'열쇠 방',boss:'보스방',side:'막다른 방',garden:'약초 동굴'};
function genDungeon(i){const z=ZONES[i],fl=z.fl||1,r=seeded(97+i*7919),M=8,C=DUN_WS/M,n=Math.ceil(DUN_WS/CELL),g=new Uint8Array(n*n);
 const key=(a,b)=>a*M+b,L=fl<=5?7+fl:fl<=10?12+(fl-5):Math.min(26,17+Math.floor(fl/8));/* 12/30 요청: 초반 던전은 작게, 층이 오를수록 커지게 */let path=[],seen=new Set();
 for(let tries=0;tries<40&&path.length<L;tries++){const st=[Math.floor(r()*2)*7,Math.floor(r()*M)];const P2=[st],S2=new Set([key(st[0],st[1])]);let guard=0;
  const dfs=()=>{if(P2.length>=L||guard++>5000)return P2.length>=L;const [a,b]=P2[P2.length-1];const nb=[[1,0],[0,1],[0,-1],[-1,0]].map(([dx,dy])=>[a+dx,b+dy]).filter(([x,y])=>x>=0&&y>=0&&x<M&&y<M&&!S2.has(key(x,y)));
   for(let q=nb.length-1;q>0;q--){const j=Math.floor(r()*(q+1));[nb[q],nb[j]]=[nb[j],nb[q]]}
   for(const p of nb){P2.push(p);S2.add(key(p[0],p[1]));if(dfs())return true;P2.pop();S2.delete(key(p[0],p[1]))}return false};
  dfs();if(P2.length>path.length){path=P2.slice();seen=new Set(S2)}}
 const Lr=path.length,mid=Math.floor(Lr/2),lockK=Math.floor(Lr*.72),SH=['rect','round','cross','pillar','donut','ell','oct','hall','notch','pit','oct','notch'];/* 12/31 요청 20번: 방 모양 4종 추가(팔각·기둥 회랑·모서리 깎은 방·가운데 구덩이) */
 const rooms=path.map(([a,b],k)=>{const last=k===Lr-1,first=k===0;let kind=first?'start':last?'boss':k===mid?'mid':(k%5===0?'camp':null);
  if(!kind){const q=r();kind=q<.5?'room':q<.72?'elite':'trap'}
  const big=kind==='boss'||kind==='mid';const w=first?1800:big?3500:2300+r()*1200,h=first?1800:big?3500:2300+r()*1200;
  const shape=first||kind==='camp'?'round':kind==='boss'?'arena':kind==='mid'?'oct':SH[Math.floor(r()*SH.length)];
  const cx=(a+.5)*C+(r()-.5)*(C-w-400)*.6,cy=(b+.5)*C+(r()-.5)*(C-h-400)*.6;return{cx,cy,w,h,k:kind,shape,i:k,gx:a,gy:b,main:1}});
 /* 갈림길: 본 경로 옆 빈칸에 1~2칸 깊이로 붙인다 */
 const addSide=(base,kind)=>{const opts=[[1,0],[-1,0],[0,1],[0,-1]].map(([dx,dy])=>[base.gx+dx,base.gy+dy]).filter(([x,y])=>x>=0&&y>=0&&x<M&&y<M&&!seen.has(key(x,y)));if(!opts.length)return null;
  const [x,y]=opts[Math.floor(r()*opts.length)];seen.add(key(x,y));const w=1900+r()*1200,h=1900+r()*1200;const R={cx:(x+.5)*C+(r()-.5)*300,cy:(y+.5)*C+(r()-.5)*300,w,h,k:kind,shape:SH[Math.floor(r()*SH.length)],i:rooms.length,from:base.i,gx:x,gy:y};rooms.push(R);return R};
 /* 열쇠 갈림길: 잠긴 문보다 앞쪽 방에서 갈라져 정예가 지키는 방 → 열쇠 상자 방 */
 let keyR=null;for(let t=0;t<30&&!keyR;t++){const base=rooms[1+Math.floor(r()*(lockK-2))];if(!base||base.k==='start')continue;const g1=addSide(base,'elite');if(!g1)continue;keyR=addSide(g1,'key')||(g1.k='key',g1)}
 for(let pass=0;pass<(fl<=5?1:fl<=10?2:3);pass++)for(const base of rooms.slice(0,Lr)){if(base.k==='boss'||base.k==='start'||r()<.5)continue;const q=r();const R=addSide(base,q<.45?'treas':q<.7?'garden':q<.85?'elite':'side');if(R&&r()<.35)addSide(R,r()<.6?'treas':'trap')}
 const inRect=(x,y,R)=>Math.abs(x-R.cx)<R.w/2&&Math.abs(y-R.cy)<R.h/2;
 const cellsOf=(R)=>{const out=[];const x0=Math.floor((R.cx-R.w/2)/CELL),x1=Math.floor((R.cx+R.w/2)/CELL),y0=Math.floor((R.cy-R.h/2)/CELL),y1=Math.floor((R.cy+R.h/2)/CELL);
  for(let y=Math.max(1,y0);y<=Math.min(n-2,y1);y++)for(let x=Math.max(1,x0);x<=Math.min(n-2,x1);x++){const px=(x+.5)*CELL-R.cx,py=(y+.5)*CELL-R.cy,u=px/(R.w/2),v=py/(R.h/2);let ok=true;
   if(R.shape==='round')ok=u*u+v*v<=1;else if(R.shape==='cross')ok=Math.abs(u)<.38||Math.abs(v)<.38;else if(R.shape==='donut')ok=!(Math.abs(u)<.34&&Math.abs(v)<.34);else if(R.shape==='ell')ok=!(u>.15&&v<-.15);
   else if(R.shape==='oct')ok=Math.abs(u)+Math.abs(v)<=1.42;
   else if(R.shape==='notch')ok=!(Math.abs(u)>.7&&Math.abs(v)>.7);
   else if(R.shape==='pit')ok=!(u*u+v*v<.09);
   else if(R.shape==='hall'){const wide=R.w>=R.h,a2=wide?u:v,b2=wide?v:u,fa=((a2+1)*3)%1;ok=Math.abs(b2)<.62&&!(Math.abs(Math.abs(b2)-.36)<.07&&fa>.42&&fa<.58&&Math.abs(a2)<.85)}
   else if(R.shape==='arena'){const rr=u*u+v*v,an=Math.atan2(v,u),fa=((an/(Math.PI*2))*8+8)%1;ok=rr<=1&&!(Math.abs(Math.sqrt(rr)-.68)<.05&&fa>.42&&fa<.58)}
   else if(R.shape==='pillar'){const fu=((u+1)*3.5)%1,fv=((v+1)*3.5)%1;ok=!(Math.abs(u)<.8&&Math.abs(v)<.8&&fu>.38&&fu<.62&&fv>.38&&fv<.62&&!(Math.abs(u)<.2&&Math.abs(v)<.2))}
   if(ok)out.push(y*n+x)}return out};
 for(const R of rooms)for(const c of cellsOf(R))g[c]=1;
 /* 방 안의 기둥·무너진 벽 조각: 방마다 다르게 */
 /* 12/31 요청 20번: 아무 데나 박힌 벽 조각 대신, 방 가운데를 기준으로 좌우·상하 대칭인 기둥 무리(방마다 배치가 다르게) */
 for(const R of rooms){if(R.k==='start'||R.k==='camp'||R.k==='boss'||R.k==='mid'||R.shape==='hall'||R.shape==='pillar')continue;const nb=ri(1,3);for(let q=0;q<nb;q++){const bw=1+Math.floor(r()*2),bh=bw;const ox=(.18+r()*.2)*R.w,oy=(.18+r()*.2)*R.h;
  for(const [sx,sy] of [[1,1],[-1,1],[1,-1],[-1,-1]]){const px=R.cx+sx*ox,py=R.cy+sy*oy;if(Math.hypot(px-R.cx,py-R.cy)<420)continue;const x0=Math.floor(px/CELL)-(bw>>1),y0=Math.floor(py/CELL)-(bh>>1);for(let y=y0;y<y0+bh;y++)for(let x=x0;x<x0+bw;x++)if(x>1&&y>1&&x<n-2&&y<n-2)g[y*n+x]=0}}}
 const carve=(x0,y0,x1,y1)=>{const a=Math.max(1,Math.floor(Math.min(x0,x1)/CELL)),b=Math.min(n-2,Math.floor(Math.max(x0,x1)/CELL)),c=Math.max(1,Math.floor(Math.min(y0,y1)/CELL)),d=Math.min(n-2,Math.floor(Math.max(y0,y1)/CELL));for(let y=c;y<=d;y++)for(let x=a;x<=b;x++)g[y*n+x]=1};
 const links=[],doors=[];
 const corr=(A,B,wd,door)=>{const hw=wd/2,hz=r()<.5;let segs;if(hz)segs=[[A.cx,A.cy,B.cx,A.cy],[B.cx,A.cy,B.cx,B.cy]];else segs=[[A.cx,A.cy,A.cx,B.cy],[A.cx,B.cy,B.cx,B.cy]];
  for(const [x0,y0,x1,y1] of segs)carve(x0-hw,y0-hw,x1+hw,y1+hw);links.push([A,B,segs]);
  if(door){/* 문은 두 방 사이 통로 위, 어느 방에도 겹치지 않는 지점 */let best=null;for(const sg of segs)for(let t=.2;t<=.8;t+=.05){const x=sg[0]+(sg[2]-sg[0])*t,y=sg[1]+(sg[3]-sg[1])*t;if(rooms.some(R=>inRect(x,y,{cx:R.cx,cy:R.cy,w:R.w+260,h:R.h+260})))continue;best={x,y,hzs:sg[1]===sg[3]};break}
   if(!best){const sg=segs[1];best={x:(sg[0]+sg[2])/2,y:(sg[1]+sg[3])/2,hzs:sg[1]===sg[3]}}
   const cells=[];const along=best.hzs;for(let dy=-hw-CELL;dy<=hw+CELL;dy+=CELL/2)for(let dd=-60;dd<=60;dd+=CELL/2){const x=best.x+(along?dd:dy),y=best.y+(along?dy:dd),c=Math.floor(y/CELL)*n+Math.floor(x/CELL);if(!cells.includes(c))cells.push(c)}
   doors.push({x:best.x,y:best.y,hz:along,cells,kind:door,open:false,id:doors.length,hw})}};
 for(let k=1;k<Lr;k++)corr(rooms[k-1],rooms[k],340,(k===mid||k===Lr-1)?'gate':null);
 const leafT=rooms.filter(R=>R.k==='treas'&&R.from!=null&&!rooms.some(Q=>Q.from===R.i)).pop();
 for(const R of rooms)if(R.from!=null)corr(rooms[R.from],R,320,R===leafT?'key':null);
 for(const D of doors)if(D.kind==='gate')D.boss=Math.hypot(D.x-rooms[Lr-1].cx,D.y-rooms[Lr-1].cy)<Math.hypot(D.x-rooms[mid].cx,D.y-rooms[mid].cy);
 for(const D of doors)for(const c of D.cells)if(g[c])g[c]=2;
 /* 방 입구(봉인용): 방 사각형 바로 바깥 한 칸 둘레 중 걸을 수 있는 칸 */
 for(const R of rooms){if(!['elite','mid','trap','boss'].includes(R.k))continue;const x0=Math.floor((R.cx-R.w/2)/CELL)-1,x1=Math.floor((R.cx+R.w/2)/CELL)+1,y0=Math.floor((R.cy-R.h/2)/CELL)-1,y1=Math.floor((R.cy+R.h/2)/CELL)+1;const ring=[];
  for(let x=x0;x<=x1;x++)for(const y of[y0,y1])if(x>0&&y>0&&x<n&&y<n&&g[y*n+x]===1)ring.push(y*n+x);for(let y=y0+1;y<y1;y++)for(const x of[x0,x1])if(x>0&&y>0&&x<n&&y<n&&g[y*n+x]===1)ring.push(y*n+x);R.ring=ring}
 const chests=[];for(const R of rooms){if(R.k==='treas')chests.push({x:R.cx,y:R.cy,kind:r()<.35?'rare':'gold',room:R.i,open:false,id:chests.length});if(R.k==='key')chests.push({x:R.cx,y:R.cy,kind:'key',room:R.i,open:false,id:chests.length})}
 if(!keyR){const m=rooms[mid];m.dropKey=1}
 let mc=null;try{mc=document.createElement('canvas');mc.width=n;mc.height=n;const mg=mc.getContext('2d'),id=mg.createImageData(n,n);
 for(let k=0;k<n*n;k++){const o=k*4;if(g[k]===1){id.data[o]=150;id.data[o+1]=135;id.data[o+2]=110;id.data[o+3]=255}else if(g[k]===2){id.data[o]=230;id.data[o+1]=190;id.data[o+2]=70;id.data[o+3]=255}}mg.putImageData(id,0,0)}catch(e){mc=null}
 const W0={n,g,rooms,links,doors,chests,mc,vis:new Set([0]),boss:rooms[Lr-1],inBoss:false,cur:null,sealed:null,trapT:0,hintT:0,zi:i};dpLoad(W0);return W0}
/* 던전 진행(가 본 방·연 문·연 상자·정리한 방·열쇠)은 층마다 저장 */
function dpOf(i){S.dp=S.dp||{};return S.dp[i]=S.dp[i]||{v:[0],d:[],c:[],cl:[],k:0}}
function dpLoad(W0){const d=dpOf(W0.zi);for(const v of d.v)W0.vis.add(v);for(const id of d.d){const D=W0.doors[id];if(D){D.open=true;for(const c of D.cells)if(W0.g[c]===2)W0.g[c]=1}}for(const id of d.c)if(W0.chests[id])W0.chests[id].open=true;for(const ri of d.cl)if(W0.rooms[ri])W0.rooms[ri].cleared=1;W0.key=d.k}
function dpSave(){if(!WMAP)return;const d=dpOf(WMAP.zi);d.v=[...WMAP.vis];d.d=WMAP.doors.filter(x=>x.open).map(x=>x.id);d.c=WMAP.chests.filter(x=>x.open).map(x=>x.id);d.cl=WMAP.rooms.filter(x=>x.cleared).map(x=>x.i);d.k=WMAP.key|0}
function walkable(x,y){if(x<24||y<24||x>WS-24||y>WS-24)return false;if(!WMAP)return true;const c=Math.floor(x/CELL),d=Math.floor(y/CELL);return WMAP.g[d*WMAP.n+c]===1}
function canAt(x,y,r){return walkable(x,y)&&walkable(x-r,y)&&walkable(x+r,y)&&walkable(x,y-r)&&walkable(x,y+r)}
function roomAt(x,y){if(!WMAP)return null;for(const R of WMAP.rooms)if(Math.abs(x-R.cx)<R.w/2&&Math.abs(y-R.cy)<R.h/2)return R;return null}
/* 이동을 시도하고 막히면 벽을 따라 미끄러진다: 이것이 '보이지 않는 벽에 걸리는 느낌'을 없앤다 */
function slideTo(o,ox,oy,r){const nx=o.x,ny=o.y;if(canAt(nx,ny,r))return;o.x=ox;o.y=oy;const dx=nx-ox,dy=ny-oy;if(!dx&&!dy)return;
 if(canAt(nx,oy,r)){o.x=nx;return}if(canAt(ox,ny,r)){o.y=ny;return}
 for(const a of[.6,-.6,1.1,-1.1]){const c=Math.cos(a),s=Math.sin(a),rx=dx*c-dy*s,ry=dx*s+dy*c;if(canAt(ox+rx,oy+ry,r)){o.x=ox+rx;o.y=oy+ry;return}}
 if(!canAt(ox,oy,r)){const p=nearWalk(ox,oy);o.x=p.x;o.y=p.y}}
function nearWalk(x,y){if(walkable(x,y))return{x,y};for(let d=CELL;d<3000;d+=CELL)for(let a=0;a<12;a++){const xx=x+Math.cos(a*.52)*d,yy=y+Math.sin(a*.52)*d;if(canAt(xx,yy,16))return{x:xx,y:yy}}return{x:CX,y:CY}}
/* ---------- 몬스터 출현 위치: 플레이어 근처의 걸을 수 있는 곳 ---------- */
function spawnPos(boss){const z=ZONES[S.zone];
 if(boss&&WMAP){const R=WMAP.boss;return{x:R.cx,y:R.cy-R.h*.2}}
 /* 12/31: 자동 사냥 중 던전에서는 지나온 방·통로에 다시 나오지 않고 아직 안 가 본 방에만 나온다(뒤로 끌려가 보스방에 못 가던 문제) */
 if(WMAP&&S.auto&&!boss){const Rs=WMAP.rooms.filter(R=>!WMAP.vis.has(R.i)&&R.k!=='boss'&&R.k!=='start'&&R.k!=='camp');for(let t=0;t<40&&Rs.length;t++){const R=pick(Rs),x=R.cx+(Math.random()-.5)*R.w*.7,y=R.cy+(Math.random()-.5)*R.h*.7;if(Math.hypot(x-P.x,y-P.y)<420||!canAt(x,y,30))continue;return{x,y,room:R.i}}return null}
for(let t=0;t<60;t++){const a=Math.random()*6.283,d=rand(boss?420:460,boss?800:1150),x=P.x+Math.cos(a)*d,y=P.y+Math.sin(a)*d;
  if(!canAt(x,y,30))continue;if(Math.hypot(x-CX,y-CY)<(z.dun?520:TWR()+300))continue;if(WMAP){const R=roomAt(x,y);if(R&&(R.k==='boss'||R.k==='start'))continue}return{x,y}}
 const p=nearWalk(P.x+rand(-600,600),P.y+rand(-600,600));return p}
/* ---------- 청크: 장식·채집물을 화면 근처에서만 만든다 ---------- */
function chunk(ci,cj){const k=ci*1000+cj;let L=DCH.get(k);if(L)return L;L=[];DCH.set(k,L);const z=ZONES[S.zone],r=seeded(1+((WZ*131071+ci*7919+cj*104729)>>>0)%2147483000);
 const x0=ci*WCHK,y0=cj*WCHK;if(x0>WS||y0>WS||x0<0||y0<0)return L;
 const bag=[];for(const t in z.d)for(let n=0;n<z.d[t];n++)bag.push(t);const far=(x,y,d)=>Math.hypot(x-CX,y-CY)>d;
 const gate=WPORT.find(p=>p.k==='dun');
 /* 12/30 요청: 바닥 잡동사니 줄이기 — 던전은 벽가에만 드문드문, 필드는 반 이하로, 채집물과 헷갈리는 수정·버섯은 길가에서 뺀다 */const nearW=(x,y)=>{if(!WMAP)return true;const n=WMAP.n,cx3=Math.floor(x/CELL),cy3=Math.floor(y/CELL);for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const q=(cy3+dy)*n+cx3+dx;if(q>=0&&q<WMAP.g.length&&!WMAP.g[q])return true}return false};
 const cnt=z.dun?6:7;for(let q=0;q<cnt;q++){const t=bag[Math.floor(r()*bag.length)],x=x0+r()*WCHK,y=y0+r()*WCHK;if(!z.dun&&t==='torch')continue;if((t==='crystal'||t==='mush')&&r()<.7)continue;if(z.dun&&t!=='torch'&&!nearW(x,y))continue;if(!far(x,y,FLAT.has(t)?170:240))continue;if(gate&&Math.hypot(x-gate.x,y-gate.y)<160)continue;if(z.dun&&!canAt(x,y,40))continue;L.push({t,x,y,s:.75+r()*.6,v:r()})}
 if(WMAP){/* 벽 가장자리에 바위·종유석을 세워 벽처럼 보이게 */const n=WMAP.n;for(let cy=Math.floor(y0/CELL);cy<Math.floor((y0+WCHK)/CELL);cy++)for(let cx2=Math.floor(x0/CELL);cx2<Math.floor((x0+WCHK)/CELL);cx2++){if(cx2<1||cy<1||cx2>=n-1||cy>=n-1)continue;if(WMAP.g[cy*n+cx2])continue;const nb=WMAP.g[cy*n+cx2+1]|WMAP.g[cy*n+cx2-1]|WMAP.g[(cy+1)*n+cx2]|WMAP.g[(cy-1)*n+cx2];if(nb&&r()<.06)L.push({t:r()<.6?'stalag':'rock',x:cx2*CELL+50+(r()-.5)*40,y:cy*CELL+50+(r()-.5)*40,s:1.05+r()*.5,v:r(),wall:1})}}
 else{/* 필드 가장자리 */const edge=z.snow?'pine':z.d.tree?'tree':'rock';for(let k=0;k<WCHK;k+=64){if(y0===0)L.push({t:edge,x:x0+k,y:-34+(r()-.5)*26,s:1.15+r()*.4,v:r()});if(x0===0)L.push({t:edge,x:-34+(r()-.5)*26,y:y0+k,s:1.15+r()*.4,v:r()});if(y0+WCHK>=WS&&y0<WS)L.push({t:edge,x:x0+k,y:WS+40,s:1.15+r()*.4,v:r()});if(x0+WCHK>=WS&&x0<WS)L.push({t:edge,x:WS+34,y:y0+k,s:1.15+r()*.4,v:r()})}}
 /* 채집물: 기존 밀도에 맞춰 구역마다 조금씩 */
 for(const nk in z.nodes){const exp=z.nodes[nk]*(WCHK*WCHK)/(1800*1800)*(z.dun?.5:.55);let m=Math.floor(exp)+(r()<exp%1?1:0);while(m--){const x=x0+30+r()*(WCHK-60),y=y0+30+r()*(WCHK-60);if(!far(x,y,260)||!canAt(x,y,30))continue;const nd={k:nk,x,y,left:3,re:0,v:r(),px:PX(x,y),py:PY(x,y)};nodes.push(nd)}}
 for(const d of L){d.px=PX(d.x,d.y);d.py=PY(d.x,d.y)}L.sort((a,b)=>a.py-b.py);return L}
let VD=[];
function visDecor(wx0,wx1,wy0,wy1){const a=Math.max(0,Math.floor((wx0-200)/WCHK)),b=Math.min(Math.floor(WS/WCHK),Math.floor((wx1+200)/WCHK)),c=Math.max(0,Math.floor((wy0-200)/WCHK)),d=Math.min(Math.floor(WS/WCHK),Math.floor((wy1+200)/WCHK));
 const out=[];for(let i=a;i<=b;i++)for(let j=c;j<=d;j++){const L=chunk(i,j);for(const o of L)out.push(o)}for(const o of decor)out.push(o);VD=out;return out}
/* ---------- 맵 만들기(기존 genMap 대체): 고정 장식은 decor, 나머지는 청크 ---------- */
genMap=function(i){const z=ZONES[i],r=seeded(4321+i*977);decor=[];patches=[];paths=[];nodes=[];DCH=new Map();
 if(WMAP){for(const R of WMAP.rooms){for(let k=0;k<6;k++)patches.push({x:R.cx+(r()-.5)*R.w*.8,y:R.cy+(r()-.5)*R.h*.8,rx:90+r()*200,ry:50+r()*120,v:r()});
   for(const [sx,sy] of [[-1,-1],[1,-1],[-1,1],[1,1]]){const x=R.cx+sx*(R.w/2-160),y=R.cy+sy*(R.h/2-160);if(canAt(x,y,30))decor.push({t:'torch',x,y,s:1,v:r()})}
   if(R.k==='start'||R.k==='camp')decor.push({t:'camp',x:R.cx,y:R.cy,s:1,v:0});
   if(R.k==='boss'||R.k==='mid')for(let a=0;a<8;a++){const x=R.cx+Math.cos(a*.785)*R.w*.36,y=R.cy+Math.sin(a*.785)*R.h*.36;if(canAt(x,y,30))decor.push({t:'torch',x,y,s:1.2,v:r()})}
   if((R.k==='boss'||R.k==='mid')&&z.th&&BTH[z.th]){decor.push({t:'bossp',k:z.th,x:R.cx,y:R.cy-(R.k==='boss'?200:140),h:R.k==='boss'?300:200,v:r()});bpImg(z.th)}
   if(R.k==='trap')for(let k=0;k<26;k++){const x=R.cx+(r()-.5)*R.w*.8,y=R.cy+(r()-.5)*R.h*.8;if(canAt(x,y,20))decor.push({t:'spike',x,y,s:.8+r()*.5,v:r()})}
   if(R.k==='boss'||R.k==='mid'){const nb=R.k==='boss'?4:2;for(let k=0;k<nb*3&&nodes.filter(q=>q.room===R.i).length<nb;k++){const a=r()*6.283,d=.28+r()*.12,x=R.cx+Math.cos(a)*R.w*d,y=R.cy+Math.sin(a)*R.h*d;if(canAt(x,y,34))nodes.push({k:k%2?'herb':'ore',sp:k%2?'star':'gem',room:R.i,bossR:R.k==='boss'?1:0,x,y,left:3,re:0,v:r(),px:PX(x,y),py:PY(x,y)})}}
   if(R.k==='garden')for(let k=0;k<10;k++){const x=R.cx+(r()-.5)*R.w*.7,y=R.cy+(r()-.5)*R.h*.7;if(canAt(x,y,30))nodes.push({k:r()<.6?'herb':'ore',x,y,left:3,re:0,v:r(),px:PX(x,y),py:PY(x,y)})}
   if(R.k==='treas'||R.k==='key'||R.k==='side')for(let k=0;k<4;k++){const x=R.cx+(r()-.5)*R.w*.6,y=R.cy+(r()-.5)*R.h*.6;if(canAt(x,y,30))decor.push({t:'crystal',x,y,s:1.1+r()*.4,v:r()})}}
  for(const D of WMAP.doors)decor.push({t:'door',D,x:D.x,y:D.y,s:1,v:0});
  for(const c of WMAP.chests)decor.push({t:'chest',c,x:c.x,y:c.y,s:1,v:0});
  const st=WMAP.rooms[0];WPORT.push({k:'town',x:st.cx-380,y:st.cy-380,n:'마을로 나가기'});
  WPORT.push({k:'next',x:WMAP.boss.cx,y:WMAP.boss.cy+WMAP.boss.h*.32,n:'다음 층으로',off:1})}
 else{for(let k=0;k<Math.round(340*WS*WS/(5700*5700));k++)patches.push({x:r()*WS,y:r()*WS,rx:70+r()*170,ry:40+r()*110,v:r()});
  for(let a=0;a<6;a++){const ang=a*Math.PI/3+r()*.5-.25;const pts=[];let x=CX,y=CY,h=ang;for(let s=0;s<44;s++){pts.push([x,y]);h+=(r()-.5)*.45;x+=Math.cos(h)*70;y+=Math.sin(h)*70;if(x<80||y<80||x>WS-80||y>WS-80)break}paths.push(pts)}
  decor.push({t:'fount',x:CX,y:CY,s:1,v:0});decor.push({t:'house',x:CX-210,y:CY-120,s:1,v:.1,roof:'#ff8f8f'},{t:'house',x:CX+215,y:CY-130,s:1,v:.6,roof:'#7fb2ff'},{t:'shop',x:CX+180,y:CY+150,s:1,v:.3,roof:'#ffb347'},{t:'house',x:CX-195,y:CY+160,s:.9,v:.8,roof:'#b48cff'});
  const F=zFloor(z);if(F&&ZONES[F.dun])WPORT.push({k:'dun',x:CX+330,y:CY-330,n:`${ZONES[F.dun].n} 입구`,to:F.dun});
  for(const p of WPORT)for(let a=0;a<6;a++)decor.push({t:'torch',x:p.x+Math.cos(a*1.05)*120,y:p.y+Math.sin(a*1.05)*120,s:.9,v:r()})}
 for(const p of WPORT){p.px=PX(p.x,p.y);p.py=PY(p.x,p.y);decor.push({t:'portal',p,x:p.x,y:p.y,s:1,v:0})}
 npcs=z.dun?[]:NPCS.map(n=>Object.assign({},n,{x:CX+n.dx,y:CY+n.dy,px:PX(CX+n.dx,CY+n.dy),py:PY(CX+n.dx,CY+n.dy),ph:r()*7,face:r()<.5?1:-1}));
 for(const d of decor){d.px=PX(d.x,d.y);d.py=PY(d.x,d.y)}decor.sort((a,b)=>a.py-b.py);texCache=null};
{const _ez=enterZone;enterZone=function(i,at){setWorld(i);_ez(i);if(at){const p=nearWalk(at.x,at.y);P.x=p.x;P.y=p.y;cam.x=PX(P.x,P.y);cam.y=PY(P.x,P.y)-24}P.portCD=1.2;
  if(WMAP)setTimeout(()=>dunCard(i),700);else if(0)setTimeout(()=>storyCard(ZONES[i].n,`방 ${WMAP.rooms.length}개로 이루어진 던전이에요.\n\n· 가장 안쪽 보스방에서 층 보스를 쓰러뜨리면 다음 층 문이 열려요\n· 방과 방 사이는 자유롭게 오갈 수 있어요\n· 중간 보스 방과 보스방은 문 앞에서 「문 열기」를 눌러 열어요\n· 정예·중간 보스 방을 정리하면 보상 상자가 나와요\n· 보물방 하나는 잠겨 있어요 · 갈림길 깊은 곳 상자의 열쇠로 열어요\n· 함정 방은 바닥의 붉은 원을 피하세요\n· 쓰러지면 마을에서 다시 시작해요 (가 본 방과 연 문은 기억돼요)\n· 미니맵을 누르면 전체 지도, 가 본 야영지로 순간이동`),700)}}
/* ---------- 문(포털) ---------- */
function portalOpen(p){if(p.k==='next'){const F=zFloor(ZONES[S.zone]);return !!(F&&FLOORS[F.f]&&floorOpen(F.f+1))}return true}
function usePortal(p){const z=ZONES[S.zone],F=zFloor(z);
 if(p.k==='dun'){sfx('portal');enterZone(p.to);toast(`${ZONES[p.to].n}에 들어왔어요`,'#c9a6ff');save();return}
 if(p.k==='town'){sfx('portal');const fi=F?F.field:0;enterZone(fi,{x:FIELD_WS/2+330+90,y:FIELD_WS/2-330+90});toast('마을로 나왔어요');save();return}
 if(p.k==='next'){if(!portalOpen(p)){toast('층 보스를 쓰러뜨려야 다음 층 문이 열려요','#ffb3b3');P.portCD=2;return}const N=FLOORS[F.f];sfx('portal');stairFx(N.f);enterZone(N.field);toast(`${N.f}층 · ${N.town}에 도착했어요`,'#ffe08a');save()}}
let NEARDOOR=null;
function openGate(D){if(!D||D.open||!WMAP)return;D.open=true;D.ot=performance.now()/1000;sfx('door',{k:D.boss?2:1});for(const c of D.cells)if(WMAP.g[c]===2)WMAP.g[c]=1;NEARDOOR=null;sfx('rank');burst(D.x,D.y,12,26,['#ffe27a','#fff','#c9a6ff'],220);toast(D.boss?'보스방 문이 열렸어요!':'중간 보스 방 문이 열렸어요!','#ffe08a');dpSave()}
function worldTick(dt){if(!WMAP)NEARDOOR=null;if(!P)return;if(P.toTown){P.toTown=0;const F=zFloor(ZONES[S.zone]);dpSave();enterZone(F?F.field:0);toast(P.toTownMsg||'쓰러져서 마을에서 다시 일어났어요 · 던전에서 가 본 방과 연 문은 그대로예요','#ffd27a');P.toTownMsg=null;save();return}P.portCD=Math.max(0,(P.portCD||0)-dt);bossRage(dt);
 if(P.dead<=0&&P.portCD<=0)for(const p of WPORT){/* 12/31: 자동 사냥 중 손대지 않았으면 「마을로 나가기」 문을 밟아도 마을로 나가지 않는다 */if(p.k==='town'&&S.auto&&inDir()[2]<.18)continue;if(Math.hypot(P.x-p.x,P.y-p.y)<46){usePortal(p);return}}
 if(WMAP)dunTick(dt);
 /* 멀리 떨어진 일반 몬스터는 정리해서 가까운 곳에 다시 나오게 */
 const lim=WMAP?2300:2100;for(const m of mobs)if(!m.dead&&!m.boss&&!m.minion&&m.room==null&&!m.mid&&!m.aggro&&Math.hypot(m.x-P.x,m.y-P.y)>lim){m.dead=true;m.dt=0;m.gone=1}}
/* ---------- 충돌 처리: update 전후로 위치를 비교해 벽을 따라 미끄러지게 ---------- */
{const _up=update;update=function(dt){if(!P||!S){_up(dt);return}const pp=[P.x,P.y],mp=mobs.map(m=>[m,m.x,m.y]);
  _up(dt);
  if(P.x!==pp[0]||P.y!==pp[1])slideTo(P,pp[0],pp[1],14);
  if(WMAP){for(const [m,x,y] of mp)if(!m.dead&&(m.x!==x||m.y!==y)){slideTo(m,x,y,Math.min(28,m.r*.6));if(m.ch&&!canAt(m.x+Math.cos(m.ch.a)*40,m.y+Math.sin(m.ch.a)*40,10))m.ch=null}
   for(const m of mobs)if(!m.dead&&m.wx!=null&&!walkable(m.wx,m.wy)){m.wx=m.x;m.wy=m.y}
   projs=projs.filter(p=>walkable(p.x,p.y));eprojs=eprojs.filter(p=>walkable(p.x,p.y));for(const l of loot)if(!walkable(l.x,l.y)){const q=nearWalk(l.x,l.y);l.x=q.x;l.y=q.y}}
  worldTick(dt)}}
/* ---------- 그리기 도우미 ---------- */
function drawWalkGround(cx,z,wx0,wx1,wy0,wy1,TX){const n=WMAP.n,a=Math.max(0,Math.floor(wx0/CELL)),b=Math.min(n-1,Math.floor(wx1/CELL)),c=Math.max(0,Math.floor(wy0/CELL)),d=Math.min(n-1,Math.floor(wy1/CELL));
 for(const fs of [z.g,TX.p]){if(!fs)continue;cx.fillStyle=fs;for(let y=c;y<=d;y++){let s=-1;for(let x=a;x<=b+1;x++){const w=x<=b&&WMAP.g[y*n+x];if(w&&s<0)s=x;else if(!w&&s>=0){cx.fillRect(s*CELL-1,y*CELL-1,(x-s)*CELL+2,CELL+2);s=-1}}}}
 cx.fillStyle='rgba(0,0,0,.35)';for(let y=c;y<=d;y++)for(let x=a;x<=b;x++){if(!WMAP.g[y*n+x])continue;if(y>0&&!WMAP.g[(y-1)*n+x])cx.fillRect(x*CELL,y*CELL,CELL,16);if(x>0&&!WMAP.g[y*n+x-1])cx.fillRect(x*CELL,y*CELL,16,CELL)}}
function drawPortal(d){const p=d.p,x=d.px,y=d.py,open=portalOpen(p),t=now;if(p.k==='next'&&typeof TTX!=='undefined'&&TTX[open?'stair_open':'stair_lock']){drawStair(d,p,x,y,open,t);return}if((p.k==='town'||p.k==='dun')&&typeof TTX!=='undefined'&&TTX['portal_'+p.k]){drawGateArt(p,x,y,t);return}const col=p.k==='next'?(open?'#ffd86b':'#777'):p.k==='town'?'#8fd0ff':'#c49bff';
 cx.save();cx.globalAlpha=.9;cx.fillStyle='rgba(0,0,0,.35)';cx.beginPath();cx.ellipse(x,y,48,20,0,0,7);cx.fill();
 cx.strokeStyle='#5a4630';cx.lineWidth=10;cx.beginPath();cx.moveTo(x-34,y);cx.lineTo(x-34,y-88);cx.quadraticCurveTo(x,y-128,x+34,y-88);cx.lineTo(x+34,y);cx.stroke();
 cx.strokeStyle='#c9a46a';cx.lineWidth=3;cx.stroke();
 if(open){cx.globalCompositeOperation='lighter';const g=cx.createRadialGradient(x,y-56,6,x,y-56,52);g.addColorStop(0,'#ffffff');g.addColorStop(.35,col);g.addColorStop(1,'rgba(0,0,0,0)');cx.fillStyle=g;cx.globalAlpha=.75+.2*Math.sin(t*3);cx.beginPath();cx.ellipse(x,y-56,30,52,0,0,7);cx.fill();
  for(let k=0;k<5;k++){const q=(t*.6+k/5)%1;cx.globalAlpha=1-q;cx.fillStyle=col;cx.beginPath();cx.arc(x+Math.sin(k*2.1+t)*22,y-10-q*100,2.5,0,7);cx.fill()}cx.globalCompositeOperation='source-over'}
 else{cx.fillStyle='rgba(30,30,40,.8)';cx.beginPath();cx.ellipse(x,y-56,30,52,0,0,7);cx.fill()}
 cx.globalAlpha=1;cx.font='bold 13px "Do Hyeon", sans-serif';cx.textAlign='center';cx.lineWidth=4;cx.strokeStyle='rgba(20,12,6,.9)';const lb=p.k==='next'&&!open?'다음 층 문 (보스를 쓰러뜨리면 열림)':p.n;cx.strokeText(lb,x,y-136);cx.fillStyle=open?'#ffe9b0':'#bbb';cx.fillText(lb,x,y-136);cx.restore()}
function stairFx(f){try{let o=document.getElementById('stairFx');if(!o){o=document.createElement('div');o.id='stairFx';o.style.cssText='position:fixed;inset:0;z-index:99990;pointer-events:none;display:flex;align-items:center;justify-content:center;flex-direction:column;opacity:0;transition:opacity .35s;background:radial-gradient(circle at 50% 60%,rgba(255,236,170,.95),rgba(255,190,80,.75) 35%,rgba(40,24,6,.92) 80%);font-family:"Do Hyeon",sans-serif;color:#3a2200;text-shadow:0 0 12px #fff8d8';document.body.appendChild(o)}
 o.innerHTML='<div style="font-size:15px;letter-spacing:4px;opacity:.8">별빛 계단을 오르는 중</div><div style="font-size:44px;margin-top:6px">✦ '+f+'층 ✦</div>';o.style.opacity='1';setTimeout(()=>{o.style.opacity='0'},1100)}catch(e){}}
/* 12/31 요청: 마을로 나가기·던전 입구 포털을 고급스러운 귀환문·계단 그림으로 */
function drawGateArt(p,x,y,t){const tw=p.k==='town',im=TTX['portal_'+p.k],W=tw?200:220,H=W*im.height/im.width,col=tw?'#8af0ff':'#c49bff';
 cx.save();cx.fillStyle='rgba(0,0,0,.32)';cx.beginPath();cx.ellipse(x,y+16,W*.48,W*.16,0,0,7);cx.fill();
 cx.globalCompositeOperation='lighter';const g=cx.createRadialGradient(x,y-H*.35,10,x,y-H*.35,W*.7);g.addColorStop(0,tw?'rgba(140,240,255,.5)':'rgba(196,155,255,.45)');g.addColorStop(1,'rgba(0,0,0,0)');cx.globalAlpha=.55+.25*Math.sin(t*2.2);cx.fillStyle=g;cx.beginPath();cx.ellipse(x,y-H*.35,W*.7,H*.6,0,0,7);cx.fill();cx.globalCompositeOperation='source-over';cx.globalAlpha=1;
 cx.drawImage(im,x-W/2,y+30-H,W,H);
 cx.globalCompositeOperation='lighter';for(let k=0;k<8;k++){const q=(t*.5+k/8)%1;cx.globalAlpha=(1-q)*.85;cx.fillStyle=k%2?'#ffffff':col;cx.beginPath();cx.arc(x-50+((k*29)%100)+Math.sin(k*1.9+t)*7,y-10-q*(tw?160:120),2+(k%3),0,7);cx.fill()}cx.globalCompositeOperation='source-over';
 cx.globalAlpha=1;cx.font='bold 14px "Do Hyeon", sans-serif';cx.textAlign='center';cx.lineWidth=4;cx.strokeStyle='rgba(20,12,6,.9)';const lb=tw?'✦ 마을로 나가기':'✦ '+p.n;cx.strokeText(lb,x,y+24-H);cx.fillStyle=tw?'#c8f6ff':'#e4d4ff';cx.fillText(lb,x,y+24-H);cx.restore()}
/* 1/1 요청: 계단이 공중에 떠 보이지 않게 바닥에 붙인다. 아래쪽을 바닥 그늘로 어둡게 물들인 그림을 한 번 만들어 두고, 발판 가장자리 바로 밑에 진한 접지 그림자를 깐다 */
const STGRD={};function stairGround(im){const k=im.src||im.width+'x'+im.height;if(STGRD[k])return STGRD[k];const c=document.createElement('canvas');c.width=im.width;c.height=im.height;const g=c.getContext('2d');g.drawImage(im,0,0);g.globalCompositeOperation='source-atop';g.fillStyle='rgba(24,18,34,.16)';g.fillRect(0,0,c.width,c.height);const lg=g.createLinearGradient(0,c.height*.70,0,c.height);lg.addColorStop(0,'rgba(18,12,26,0)');lg.addColorStop(.65,'rgba(18,12,26,.30)');lg.addColorStop(1,'rgba(10,6,16,.62)');g.fillStyle=lg;g.fillRect(0,0,c.width,c.height);STGRD[k]=c;return c}
function drawStair(d,p,x,y,open,t){const im0=TTX[open?'stair_open':'stair_lock'],im=stairGround(im0),W=230,H=W*im.height/im.width;
 cx.save();{const by=y+34-H*0.06;const rg=cx.createRadialGradient(x,by,8,x,by,140);rg.addColorStop(0,'rgba(0,0,0,.55)');rg.addColorStop(.55,'rgba(0,0,0,.32)');rg.addColorStop(1,'rgba(0,0,0,0)');cx.fillStyle=rg;cx.save();cx.translate(x,by);cx.scale(1,.34);cx.translate(-x,-by);cx.beginPath();cx.arc(x,by,140,0,7);cx.fill();cx.restore();
 cx.fillStyle='rgba(0,0,0,.42)';cx.beginPath();cx.ellipse(x+2,y+30,W*.47,15,0,0,7);cx.fill()}
 if(open){cx.globalCompositeOperation='lighter';const g=cx.createRadialGradient(x,y-60,10,x,y-60,150);g.addColorStop(0,'rgba(255,220,120,.55)');g.addColorStop(1,'rgba(0,0,0,0)');cx.globalAlpha=.6+.25*Math.sin(t*2.4);cx.fillStyle=g;cx.beginPath();cx.ellipse(x,y-60,150,120,0,0,7);cx.fill();cx.globalCompositeOperation='source-over';cx.globalAlpha=1}
 cx.drawImage(im,x-W/2,y+34-H,W,H);
 if(open){cx.globalCompositeOperation='lighter';for(let k=0;k<9;k++){const q=(t*.45+k/9)%1;cx.globalAlpha=(1-q)*.9;cx.fillStyle=k%2?'#fff3c0':'#ffd86b';cx.beginPath();cx.arc(x-60+((k*37)%120)+Math.sin(k*1.7+t)*8,y+10-q*170,2.2+(k%3),0,7);cx.fill()}cx.globalCompositeOperation='source-over'}
 else{const a=.5+.5*Math.sin(t*3);cx.globalCompositeOperation='lighter';cx.globalAlpha=.25+.3*a;cx.fillStyle='#ff3040';cx.beginPath();cx.arc(x+4,y+34-H*0.72,14,0,7);cx.fill();cx.globalCompositeOperation='source-over'}
 cx.globalAlpha=1;cx.font='bold 14px "Do Hyeon", sans-serif';cx.textAlign='center';cx.lineWidth=4;cx.strokeStyle='rgba(20,12,6,.9)';const lb=open?'✦ 다음 층으로 가는 계단':'다음 층 계단 (보스를 쓰러뜨리면 열림)';cx.strokeText(lb,x,y+28-H);cx.fillStyle=open?'#ffe9b0':'#ccc';cx.fillText(lb,x,y+28-H);cx.restore()}
{const _dd=drawDecor;drawDecor=function(d,z){if(d.t==='portal'){drawPortal(d);return}return _dd(d,z)}}
/* ---------- 미니맵(플레이어 주변, 화면과 같은 비스듬한 방향) + 누르면 전체 지도 ---------- */
function mapXf(g,s,ox,oy){g.setTransform(IA*s,IB*s,-IA*s,IB*s,ox,oy)}
function mapPt(x,y,s,ox,oy){return[(x-y)*IA*s+ox,(x+y)*IB*s+oy]}
function drawWorldMap(g,Wd,Hd,full){const z=ZONES[S.zone];let s,ox,oy;
 if(full){let x0=0,y0=0,x1=WS,y1=WS;if(WMAP){x0=1e9;y0=1e9;x1=-1e9;y1=-1e9;for(const R of WMAP.rooms){x0=Math.min(x0,R.cx-R.w/2);y0=Math.min(y0,R.cy-R.h/2);x1=Math.max(x1,R.cx+R.w/2);y1=Math.max(y1,R.cy+R.h/2)}}
  const pts=[[x0,y0],[x1,y0],[x0,y1],[x1,y1]].map(([x,y])=>[(x-y)*IA,(x+y)*IB]);const sx0=Math.min(...pts.map(p=>p[0])),sx1=Math.max(...pts.map(p=>p[0])),sy0=Math.min(...pts.map(p=>p[1])),sy1=Math.max(...pts.map(p=>p[1]));
  s=Math.min(Wd/(sx1-sx0),Hd/(sy1-sy0))*.92;ox=Wd/2-(sx0+sx1)/2*s;oy=Hd/2-(sy0+sy1)/2*s;{const zz=BMZ.z;s*=zz;ox=Wd/2+(ox-Wd/2)*zz+BMZ.px;oy=Hd/2+(oy-Hd/2)*zz+BMZ.py}BMX={s,ox,oy}}
 else{const R=WMAP?2600:2000;s=Wd/(R*2*IA*1.2);const [px,py]=[(P.x-P.y)*IA*s,(P.x+P.y)*IB*s];ox=Wd/2-px;oy=Hd/2-py}
 g.save();mapXf(g,s,ox,oy);
 if(WMAP){g.imageSmoothingEnabled=false;g.globalAlpha=.95;if(WMAP.mc)g.drawImage(WMAP.mc,0,0,WMAP.n*CELL,WMAP.n*CELL);g.globalAlpha=1;
  for(const R of WMAP.rooms){const v=WMAP.vis.has(R.i);g.fillStyle=R.k==='boss'?'rgba(255,80,120,.35)':R.k==='side'?'rgba(120,200,255,.22)':v?'rgba(255,220,150,.22)':'rgba(0,0,0,.25)';g.fillRect(R.cx-R.w/2,R.cy-R.h/2,R.w,R.h);
   g.strokeStyle=R.k==='boss'?'#ff6b8b':v?'#ffd27a':'rgba(255,255,255,.35)';g.lineWidth=full?60:40;g.strokeRect(R.cx-R.w/2,R.cy-R.h/2,R.w,R.h)}}
 else{g.fillStyle=sh(z.g,-.1);g.fillRect(0,0,WS,WS);g.fillStyle=z.path;g.beginPath();g.arc(CX,CY,240,0,7);g.fill();g.strokeStyle=z.path;g.lineWidth=60;for(const pt of paths){g.beginPath();pt.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke()}g.strokeStyle='rgba(255,255,255,.6)';g.lineWidth=full?40:24;g.strokeRect(0,0,WS,WS)}
 g.setTransform(1,0,0,1,0,0);
 const dot=(x,y,r,c,st)=>{const [a,b]=mapPt(x,y,s,ox,oy);g.fillStyle=c;g.beginPath();g.arc(a,b,r,0,7);g.fill();if(st){g.strokeStyle=st;g.lineWidth=1.5;g.stroke()}return[a,b]};
 const lab=(x,y,t,c)=>{const [a,b]=mapPt(x,y,s,ox,oy);g.font=`bold ${full?13:9}px sans-serif`;g.textAlign='center';g.lineWidth=3;g.strokeStyle='rgba(0,0,0,.8)';g.strokeText(t,a,b);g.fillStyle=c;g.fillText(t,a,b)};
 for(const n of nodes)if(n.left>0)dot(n.x,n.y,full?2:1.6,'#8fe08a');for(const n of npcs)dot(n.x,n.y,full?3.5:2.4,'#ffe08a');
 for(const m of mobs)if(!m.dead)dot(m.x,m.y,m.boss?(full?7:4.5):m.elite?2.6:1.8,m.boss?'#ff7ad9':m.elite?'#ffb35c':'#ff6b6b');
 for(const p of WPORT){dot(p.x,p.y,full?7:4,p.k==='next'?(portalOpen(p)?'#ffd86b':'#888'):p.k==='town'?'#8fd0ff':'#c49bff','#000');if(full)lab(p.x,p.y-260,p.k==='next'?(portalOpen(p)?'다음 층 문':'다음 층 문(잠김)'):p.n,'#fff')}
 if(WMAP&&full){for(const R of WMAP.rooms){const v=WMAP.vis.has(R.i);if(R.k==='boss')lab(R.cx,R.cy,'☠ 보스방','#ffb3c6');else if(R.k==='start')lab(R.cx,R.cy,'입구','#bfe3ff');else if(v){const t={camp:'야영지',elite:'정예',trap:'함정',mid:'중간 보스',treas:'보물',key:'열쇠',garden:'약초',side:'막다른 방'}[R.k];if(t)lab(R.cx,R.cy,(R.cleared&&R.k!=='camp'?'✓ ':'')+t,R.k==='mid'?'#ff9be0':'#ffd27a')}else if(R.k==='mid')lab(R.cx,R.cy,'중간 보스?','#ff9be0');else lab(R.cx,R.cy,'?','rgba(255,255,255,.5)')}
  for(const D of WMAP.doors)if(!D.open)lab(D.x,D.y,D.kind==='gate'?(D.boss?'보스방 문':'중간 보스 문'):'보물방 잠긴 문','#ffd86b');for(const c of WMAP.chests)if(!c.open&&WMAP.vis.has(c.room))lab(c.x,c.y,'상자','#ffd86b');if(WMAP.key)lab(P.x,P.y-500,'열쇠 보유','#ffe08a')}
 if(!WMAP&&full)lab(CX,CY+40,zFloor(z)?zFloor(z).town:z.n,'#fff');
 const [a,b]=dot(P.x,P.y,full?6:3.6,'#fff','#2b2d42');const sa=sang(P.face||0);g.fillStyle='#fff';g.beginPath();g.moveTo(a+Math.cos(sa)*(full?14:8),b+Math.sin(sa)*(full?14:8));g.lineTo(a+Math.cos(sa+2.5)*6,b+Math.sin(sa+2.5)*6);g.lineTo(a+Math.cos(sa-2.5)*6,b+Math.sin(sa-2.5)*6);g.fill();
 g.restore();return{s,ox,oy}}
drawMini=function(){if(!S||!P)return;if(!MINI){MINI=document.getElementById('mini');if(!MINI)return;MINI.style.pointerEvents='auto';MINI.style.cursor='pointer';MINI.width=220;MINI.height=220;MINI.addEventListener('click',e=>{e.stopPropagation();openBigMap()})}
 const g=MINI.getContext('2d'),W2=MINI.width;g.clearRect(0,0,W2,W2);g.save();g.beginPath();g.arc(W2/2,W2/2,W2/2-2,0,7);g.clip();g.fillStyle=WMAP?'rgba(12,10,8,.82)':'rgba(30,40,30,.6)';g.fillRect(0,0,W2,W2);drawWorldMap(g,W2,W2,false);g.restore();
 g.strokeStyle='#c9a46a';g.lineWidth=4;g.beginPath();g.arc(W2/2,W2/2,W2/2-2,0,7);g.stroke();
 const z=ZONES[S.zone];g.font='bold 18px sans-serif';g.textAlign='center';g.lineWidth=4;g.strokeStyle='#000';const t=z.fl?`${z.fl}층${z.dun?' 던전':''}`:'';g.strokeText(t,W2/2,W2-14);g.fillStyle='#ffe9b0';g.fillText(t,W2/2,W2-14)};
let BIGT=0,BMX=null;function openBigMap(){let d=$('bigmap');if(!d){d=document.createElement('div');d.id='bigmap';d.innerHTML='<div class="bmh"><b id="bmT"></b><button id="bmX">닫기</button></div><canvas id="bmC"></canvas><div class="bml" id="bmL"></div>';document.body.appendChild(d);$('bmX').onclick=closeBigMap;$('bmC').addEventListener('click',e=>{if(!WMAP||!BMX||BMZ.drag)return;const rc=$('bmC').getBoundingClientRect(),mx=(e.clientX-rc.left)*DPR,my=(e.clientY-rc.top)*DPR;let best=null,bd=40*DPR;for(const R of WMAP.rooms){if(!(R.k==='camp'||R.k==='start')||!WMAP.vis.has(R.i))continue;const [a,b]=mapPt(R.cx,R.cy,BMX.s,BMX.ox,BMX.oy);const dd=Math.hypot(a-mx,b-my);if(dd<bd){bd=dd;best=R}}if(best){if(mobs.some(m=>m.aggro&&!m.dead&&Math.hypot(m.x-P.x,m.y-P.y)<400)){toast('싸우는 중에는 이동할 수 없어요');return}P.x=best.cx;P.y=best.cy+60;CX=best.cx;CY=best.cy;cam.x=PX(P.x,P.y);cam.y=PY(P.x,P.y)-24;sfx('portal');toast('야영지로 이동했어요','#ffd27a');closeBigMap()}});d.addEventListener('click',e=>{if(e.target===d)closeBigMap()})}
 /* 12/30 요청: 지도를 띄운 채로 계속 움직이고 싸운다. 투명도는 조절 */d.hidden=false;const c=$('bmC'),w=Math.min(innerWidth*.94,760),h=Math.min(innerHeight*(innerWidth>innerHeight?.5:.46),560);c.width=Math.round(w*DPR);c.height=Math.round(h*DPR);c.style.width=w+'px';c.style.height=h+'px';
 BMZ.z=1;BMZ.px=0;BMZ.py=0;bmRedraw();bmZoomUI();
 const z=ZONES[S.zone];$('bmT').textContent=(z.fl?z.fl+'층 · ':'')+(z.dun?z.n:(zFloor(z)?zFloor(z).town:z.n))+(WMAP?` · 찾은 방 ${WMAP.vis.size}/${WMAP.rooms.length}`:'');$('bmL').textContent=WMAP?'흰 화살표가 나예요 · 가 본 야영지를 누르면 그곳으로 이동해요 · 금빛 문: 다음 층 · 하늘색 문: 마을':'흰 화살표가 나예요 · 보라색 문으로 들어가면 이 층 던전이에요'}
/* 12/30 요청: 큰 지도 확대·축소·끌어서 이동, 내 위치·전체 보기 단추 */
var BMZ={z:1,px:0,py:0,drag:0};
function bmRedraw(){const c=$('bmC');if(!c)return;const w=parseFloat(c.style.width),h=parseFloat(c.style.height);const g=c.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,c.width,c.height);g.scale(DPR,DPR);g.fillStyle=WMAP?'#15110c':'#203020';g.fillRect(0,0,w,h);g.save();drawWorldMapScaled(g,w,h);g.restore();const zl=$('bmZl');if(zl)zl.textContent=Math.round(BMZ.z*100)+'%'}
function bmZoom(f,cx_,cy_){const c=$('bmC');const nz=Math.max(1,Math.min(8,BMZ.z*f));const k=nz/BMZ.z;if(cx_==null){cx_=c.width/2;cy_=c.height/2}
 /* 손가락·마우스 아래 지점이 그대로 있도록 */BMZ.px=(cx_-c.width/2)*(1-k)+BMZ.px*k;BMZ.py=(cy_-c.height/2)*(1-k)+BMZ.py*k;BMZ.z=nz;if(nz===1){BMZ.px=0;BMZ.py=0}bmRedraw()}
function bmMe(){const c=$('bmC');if(BMZ.z<2.5)bmZoom(2.5/BMZ.z);const [a,b]=mapPt(P.x,P.y,BMX.s,BMX.ox,BMX.oy);BMZ.px+=c.width/2-a;BMZ.py+=c.height/2-b;bmRedraw()}
function bmZoomUI(){if($('bmZ'))return;const c=$('bmC'),bar=document.createElement('div');bar.id='bmZ';bar.className='bmz';bar.innerHTML='<button data-z="in" aria-label="확대">＋</button><span id="bmZl">100%</span><button data-z="out" aria-label="축소">－</button><button data-z="me">내 위치</button><button data-z="all">전체</button><label class="bmo">투명도<input id="bmO" type="range" min="20" max="100" step="5"></label>';c.insertAdjacentElement('afterend',bar);
 bar.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;e.stopPropagation();const k=b.dataset.z;if(k==='in')bmZoom(1.5);else if(k==='out')bmZoom(1/1.5);else if(k==='me')bmMe();else{BMZ.z=1;BMZ.px=0;BMZ.py=0;bmRedraw()}});
 {const o=$('bmO');o.value=S.bmOp||85;const ap=()=>{const v=+o.value;S.bmOp=v;$('bigmap').style.setProperty('--bmo',v/100)};ap();o.addEventListener('input',ap);o.addEventListener('change',()=>save());['pointerdown','click'].forEach(ev=>o.addEventListener(ev,e=>e.stopPropagation()))}
 c.addEventListener('wheel',e=>{e.preventDefault();const r=c.getBoundingClientRect();bmZoom(e.deltaY<0?1.2:1/1.2,(e.clientX-r.left)*DPR,(e.clientY-r.top)*DPR)},{passive:false});
 const pts=new Map();let last=null,pinch=0,moved=0;c.style.touchAction='none';
 c.addEventListener('pointerdown',e=>{c.setPointerCapture(e.pointerId);pts.set(e.pointerId,{x:e.clientX,y:e.clientY});moved=0;BMZ.drag=0;if(pts.size===2){const [p1,p2]=[...pts.values()];pinch=Math.hypot(p1.x-p2.x,p1.y-p2.y)}last={x:e.clientX,y:e.clientY}});
 c.addEventListener('pointermove',e=>{if(!pts.has(e.pointerId))return;const pr=pts.get(e.pointerId);pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(pts.size>=2){const [p1,p2]=[...pts.values()];const d=Math.hypot(p1.x-p2.x,p1.y-p2.y);if(pinch>0&&Math.abs(d-pinch)>2){const r=c.getBoundingClientRect();bmZoom(d/pinch,((p1.x+p2.x)/2-r.left)*DPR,((p1.y+p2.y)/2-r.top)*DPR);pinch=d;BMZ.drag=1}return}
  const dx=e.clientX-pr.x,dy=e.clientY-pr.y;moved+=Math.abs(dx)+Math.abs(dy);if(moved>6&&BMZ.z>1){BMZ.drag=1;BMZ.px+=dx*DPR;BMZ.py+=dy*DPR;bmRedraw()}});
 const up=e=>{pts.delete(e.pointerId);if(pts.size<2)pinch=0;if(BMZ.drag)setTimeout(()=>BMZ.drag=0,60)};c.addEventListener('pointerup',up);c.addEventListener('pointercancel',up)}
function drawWorldMapScaled(g,w,h){/* drawWorldMap은 setTransform을 쓰므로 DPR을 직접 곱한 캔버스에 그린다 */const c=g.canvas,tmp=document.createElement('canvas');tmp.width=c.width;tmp.height=c.height;const t=tmp.getContext('2d');drawWorldMap(t,c.width,c.height,true);g.setTransform(1,0,0,1,0,0);g.drawImage(tmp,0,0)}
function closeBigMap(){const d=$('bigmap');if(d)d.hidden=true;if(!PAN&&$('panel').hidden)paused=false}
/* ---------- 던전 방 진행: 무리 등장 · 봉인 · 함정 · 상자 · 열쇠 문 · 보스 ---------- */
function roomDepth(R){const W=WMAP;if(!W)return 0;const Lm=W.rooms.filter(q=>q.main).length||1;let q=R,add=0,g=0;while(q&&!q.main&&g++<6){add+=.5;q=W.rooms[q.from]}return Math.min(1,((q?q.i:0)+add)/Math.max(1,Lm-1))}
function roomPack(R,opt){const z=ZONES[S.zone];R.pt=now;const t=roomDepth(R);const at=(rx,ry)=>{const p=nearWalk(R.cx+rx,R.cy+ry);return p};const mk=(el)=>{const p=opt&&opt.at?nearWalk(opt.at.x+rand(-260,260),opt.at.y+rand(-260,260)):at(rand(-R.w*.3,R.w*.3),rand(-R.h*.3,R.h*.3));const o=spawnMob(false,p);o.room=R.i;o.aggro=true;/* 보스방에 가까울수록 강하고 보상도 많게 */o.mhp=Math.round(o.mhp*(1+.9*t));o.hp=o.mhp;o.atk*=1+.5*t;o.dm=1+.8*t;if(!el&&Math.random()<.12*t)el=1;if(el&&!o.elite){o.elite=1;o.mhp=Math.round(o.mhp*3.2);o.hp=o.mhp;o.atk*=1.5;o.r*=1.25;o.name='정예 '+o.name}return o};
 /* 12/30 요청: 보스방에는 일반 방의 3배쯤 되는 호위 무리(정예 섞임), 보스 체력이 줄면 더 불러낸다 */
 if(opt&&opt.summon){for(let k=0;k<opt.summon;k++)mk(k<2?1:0);return}
 if(R.k==='boss'){const n=ri(46,56);for(let k=0;k<n;k++)mk(0);for(let k=0;k<ri(5,7);k++)mk(1);setTimeout(()=>toast('보스의 호위 무리가 몰려와요!','#ff9be0'),600);return}
 if(R.k==='room'){const horde=Math.random()<.3;const n=horde?ri(28,34):ri(15,25);for(let k=0;k<n;k++)mk(0);const ne=Math.random()<.3+.5*t?ri(1,3):0;for(let k=0;k<ne;k++)mk(1);if(horde)setTimeout(()=>toast('몬스터 무리가 몰려왔어요!','#ffb070'),200)}
 else if(R.k==='elite'){for(let k=0;k<5;k++)mk(1);for(let k=0;k<12;k++)mk(0)}
 else if(R.k==='trap')for(let k=0;k<14;k++)mk(0);
 else if(R.k==='side')for(let k=0;k<ri(12,18);k++)mk(0);
 else if(R.k==='treas'||R.k==='garden'||R.k==='key'){for(let k=0;k<ri(8,12);k++)mk(0);if(Math.random()<.5)mk(1)}
 else if(R.k==='key'||R.k==='treas'){for(let k=0;k<2;k++)mk(R.k==='key')}
 else if(R.k==='side'||R.k==='garden')for(let k=0;k<3;k++)mk(0);
 else if(R.k==='mid'){const o=mk(0);o.elite=0;o.mid=1;o.mhp=Math.max(Math.round(o.mhp*DIF.mid),Math.round(pHit()*DIF.midHits));o.hp=o.mhp;o.atk*=DIF.midAtk;o.r*=1.8;o.spd*=.9;o.name='중간 보스 '+MOBS[o.t].n;for(let k=0;k<4;k++)mk(0);toast(`'${o.name}'이(가) 길을 막아요!`,'#ff9be0');sfx('boss');bossIntro(o,'중간 보스')}}
function seal(R,on){if(!R.ring)return;for(const c of R.ring)WMAP.g[c]=on?3:1;WMAP.sealed=on?R:null;if(on){toast('문이 봉인됐어요! 방 안의 적을 모두 쓰러뜨리세요','#c9a6ff');sfx('magic')}}
function walkCode(x,y){const c=Math.floor(x/CELL),d=Math.floor(y/CELL);return WMAP.g[d*WMAP.n+c]}
function openChest(c){const z=ZONES[S.zone];const cg=chestG(c),CG=CHG[cg];c.open=true;c.ot=performance.now()/1000;sfx('chest',{g:cg});setTimeout(()=>burst(c.x,c.y,20+cg*8,30,[CG.c,'#fff',CG.c],260+cg*40),330);
 if(c.kind==='key'){WMAP.key=1;toast('열쇠를 얻었어요! 보물방의 잠긴 문을 열 수 있어요','#ffe08a')}
 else{const g=Math.round((40+z.lv*22)*rand(.8,1.3)*CG.x);S.gold+=g;wtext(c.x,c.y,40,`+${fmt(g)} 골드`,'#ffd34a',{});
  const n=CG.it+(Math.random()<.6?1:0);for(let k=0;k<n;k++)loot.push({x:c.x+rand(-40,40),y:c.y+rand(10,50),it:genDrop(z.lv+CG.lv,cg>=2),t:0});
  const mk=Object.keys(z.nodes||{});if(mk.length&&typeof trDrop==='function'){}toast(`${CG.n} 보물상자를 열었어요!`,CG.c)}
 if(WMAP&&!c.tmp)dpSave();save()}
function dunTick(dt){const W0=WMAP,R=roomAt(P.x,P.y);W0.hintT=Math.max(0,W0.hintT-dt);
 if(R){const deep=Math.abs(P.x-R.cx)<R.w/2-160&&Math.abs(P.y-R.cy)<R.h/2-160;
  if(!W0.vis.has(R.i)){W0.vis.add(R.i);dpSave();const msg={camp:'야영지를 찾았어요 · 지도에서 이곳으로 순간이동할 수 있어요',boss:'보스방에 들어왔어요!',elite:'정예 몬스터 방이에요',trap:'함정 방이에요 · 붉은 원을 피하세요',mid:'중간 보스 방이에요',treas:'보물 방을 찾았어요',key:'열쇠가 있는 방이에요',side:'막다른 방이에요',garden:'약초가 자라는 동굴이에요'}[R.k];if(msg)toast(msg,R.k==='boss'||R.k==='mid'?'#ff9be0':'#ffd27a')}
  if(W0.cur!==R.i){W0.cur=R.i;if(R.packed&&R.k!=='mid'&&now-(R.pt||0)>40&&!mobs.some(m=>!m.dead&&m.room===R.i)&&!(S.auto&&W0.vis.size<W0.rooms.length))R.packed=0;/* 방마다 다시 나오기 */if(!R.packed&&(!R.cleared||R.k!=='mid')&&R.k!=='start'&&R.k!=='camp'&&R.k!=='boss'){R.packed=1;roomPack(R)}}
  const inB=R.k==='boss';if(inB&&deep&&!W0.inBoss&&!bossAlive){spawnMob(true);if(!mobs.some(m=>!m.dead&&m.room===R.i)){R.packed=1;roomPack(R)}}W0.inBoss=inB&&deep}
 else W0.cur=null;
 /* 방 정리 판정 */
 for(const Q of W0.rooms){if(!Q.packed||Q.cleared)continue;if(mobs.some(m=>!m.dead&&m.room===Q.i))continue;Q.cleared=1;
  if(W0.sealed===Q){seal(Q,0);toast('봉인이 풀렸어요!','#9be7ff')}
  if(Q.k==='elite'||Q.k==='mid'||Q.k==='trap'){const c={x:Q.cx,y:Q.cy,kind:Q.k==='mid'?'rare':'reward',room:Q.i,open:false,id:W0.chests.length};W0.chests.push(c);const d={t:'chest',c,x:c.x,y:c.y,s:1,v:0,px:PX(c.x,c.y),py:PY(c.x,c.y)};decor.push(d);decor.sort((a,b)=>a.py-b.py);if(Q.dropKey&&!W0.key){W0.key=1;toast('중간 보스가 열쇠를 떨어뜨렸어요!','#ffe08a')}}
  dpSave()}
 /* 봉인 중 방 밖으로 밀려나지 않게 */
 /* 함정 */
 if(R&&R.k==='trap'&&!R.cleared){W0.trapT-=dt;if(W0.trapT<=0){W0.trapT=1.5;const z=ZONES[S.zone],atk=MOBS[z.mobs[0]].atk*(1+.22*(z.lv-1))*1.3;for(let k=0;k<3;k++){const a=Math.random()*7,d=k?rand(60,220):0;const x=P.x+Math.cos(a)*d,y=P.y+Math.sin(a)*d;if(canAt(x,y,10))fx.push({k:'warn',x,y,r:62,t:0,d:.95,atk})}}}
 /* 상자 */
 for(const c of W0.chests)if(!c.open&&Math.hypot(P.x-c.x,P.y-c.y)<60&&P.dead<=0)openChest(c);
 /* 열쇠 문 */
 NEARDOOR=null;for(const D of W0.doors){if(D.open)continue;const d=Math.hypot(P.x-D.x,P.y-D.y);if(D.kind==='gate'){if(d<D.hw+190){NEARDOOR=D;if(W0.hintT<=0){W0.hintT=5;toast(D.boss?'보스방 문이에요 · 준비되면 「문 열기」를 누르세요':'중간 보스 방 문이에요 · 「문 열기」를 누르면 열려요','#ffd27a')}}continue}if(d<D.hw+150){if(W0.key){D.open=true;D.ot=performance.now()/1000;sfx('door',{k:0});W0.key=0;for(const c of D.cells)if(W0.g[c]===2)W0.g[c]=1;sfx('rank');toast('열쇠로 문을 열었어요!','#ffe08a');burst(D.x,D.y,10,24,['#ffe27a','#fff'],200);dpSave()}else if(W0.hintT<=0){W0.hintT=4;toast('잠긴 문이에요 · 갈림길 깊은 곳의 상자에서 열쇠를 찾아 오세요','#ffb3b3')}}}
 const np=WPORT.find(p=>p.k==='next');if(np){const op=portalOpen(np);if(op&&np.off){np.off=0;toast('다음 층 문이 열렸어요! 보스방의 빛나는 문으로 가세요','#ffe08a')}np.off=op?0:1}}
/* 던전 문 (12/30 요청): 0 보물방(열쇠) · 1 중간 보스 · 2 보스. 틀(df)과 문짝(dl)을 따로 그려 열릴 때 문짝이 양쪽으로 젖혀진다 */
const DRM=[[300,303,47,253],[300,325,61,239],[300,340,67,233]],DRC=['#ffd27a','#c08cff','#ff5a4a'];
const DRI={};{const DH=[303,325,340],im=new Image();im.onload=()=>{for(let k=0;k<3;k++)['f','l'].forEach((p,j)=>{const c=document.createElement('canvas');c.width=300;c.height=DH[k];c.getContext('2d').drawImage(im,j*300,k*340,300,DH[k],0,0,300,DH[k]);DRI[p+k]=c});window.__townArtV=(window.__townArtV||0)+6};im.src='./legacy/door/doors.png'}
function doorT(D){return D.kind==='gate'?(D.boss?2:1):0}
const LDK=new Map();function leafDark(im){let c=LDK.get(im);if(!c){c=document.createElement('canvas');c.width=im.width;c.height=im.height;const x=c.getContext('2d');x.drawImage(im,0,0);x.globalCompositeOperation='source-atop';x.fillStyle='#07040a';x.fillRect(0,0,c.width,c.height);LDK.set(im,c)}return c}
function drawDoor(d){const D=d.D,k=doorT(D),M=DRM[k],F=DRI['f'+k],Lf=DRI['l'+k],hw=D.hw+20;
 const ax=D.hz?0:1,ay=D.hz?1:0;let p0=[PX(D.x-ax*hw,D.y-ay*hw),PY(D.x-ax*hw,D.y-ay*hw)],p1=[PX(D.x+ax*hw,D.y+ay*hw),PY(D.x+ax*hw,D.y+ay*hw)];if(p1[0]<p0[0]){const q=p0;p0=p1;p1=q}
 const at=window.__doorAt!=null?window.__doorAt:D.ot!=null?performance.now()/1000-D.ot:(D.open?9:-1);
 if(!F||!Lf){if(D.open)return;cx.save();cx.strokeStyle='#3a2c1e';cx.lineWidth=10;cx.beginPath();cx.moveTo(p0[0],p0[1]-60);cx.lineTo(p1[0],p1[1]-60);cx.stroke();cx.restore();return}
 const dx=p1[0]-p0[0],dy=p1[1]-p0[1],L=Math.hypot(dx,dy)||1,sc=L*1.08/M[0],H=M[1]*sc,X0=L/2-M[0]*sc/2;
 cx.save();cx.transform(dx/L,dy/L,0,1,p0[0],p0[1]);
 // 바닥 그림자
 cx.fillStyle='rgba(0,0,0,.3)';cx.beginPath();cx.ellipse(L/2,2,L*.5,7,0,0,7);cx.fill();
 const oL=X0+M[2]*sc,oR=X0+M[3]*sc,cxm=L/2;
 /* 1/1 요청(128): 문이 '진짜처럼' 열리게 — ① 봉인이 풀리는 빛 문양 ② 무거운 문짝이 원근을 따라 천천히 안쪽으로 젖혀짐 ③ 틈으로 쏟아지는 빛줄기 ④ 끝에 '쿵' 하고 먼지 */
 const U=k===2?.9:k?.55:.25,SW=k===2?2.4:k?1.7:1.1,tt=D.open?Math.max(0,Math.min(1,(at-U)/SW)):0,ee=(1-Math.cos(Math.PI*tt))/2,th=ee*Math.PI/2*.88;
 const c0=Lf.width/2,wl=(c0-M[2])*sc,wr=(M[3]-c0)*sc,ih=Lf.height,col=DRC[k];
 if(D.open&&at>=0&&at<U+SW+1.2){/* 문 너머 빛 */const gap=Math.max(2,(wl+wr)*(1-Math.cos(th))*.5+(at<U?0:3)),f=at<U?0:at<U+SW?Math.min(1,(at-U)/.5):Math.max(0,1-(at-U-SW)/1.2);
  cx.save();cx.globalCompositeOperation='lighter';cx.globalAlpha=.55*f;let g=cx.createLinearGradient(cxm-gap,0,cxm+gap,0);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.5,'#ffe9b8');g.addColorStop(1,'rgba(0,0,0,0)');cx.fillStyle=g;cx.fillRect(cxm-gap,-H*.98,gap*2,H*.98);
  g=cx.createRadialGradient(cxm,-H*.45,4,cxm,-H*.45,L*.95);g.addColorStop(0,col);g.addColorStop(1,'rgba(0,0,0,0)');cx.globalAlpha=.6*f;cx.fillStyle=g;cx.fillRect(-L*.5,-H*1.2,L*2,H*1.5);
  if(k===2){cx.globalAlpha=.22*f;for(let r=0;r<7;r++){const a=-.9+r*.3+Math.sin(at*1.3+r)*.04;cx.fillStyle=r%2?'#fff3c8':col;cx.beginPath();cx.moveTo(cxm-gap*.6,-H*.6);cx.lineTo(cxm+gap*.6,-H*.6);cx.lineTo(cxm+Math.sin(a)*L*1.1+gap,H*.9);cx.lineTo(cxm+Math.sin(a)*L*1.1-gap*2.2,H*.9);cx.closePath();cx.fill()}}
  cx.globalAlpha=f;for(let q=0;q<(k===2?22:10);q++){const ph=(q*.137+at*.18)%1,mx=cxm+Math.sin(q*12.9)*gap*1.6+Math.sin(at*2+q)*6,my=-H*(.1+ph*.85);cx.fillStyle=q%3?'#fff6d0':col;cx.beginPath();cx.arc(mx,my,1.2+((q*7)%3)*.6,0,7);cx.fill()}cx.restore()}
 if(D.open&&at>=U&&!D._rb){D._rb=1;if(!S.noShake)shake=Math.max(shake,.18)}
 if(D.open&&tt>=1&&!D._th){D._th=1;if(!S.noShake)shake=Math.max(shake,k===2?.45:.25);try{sfx('door',{k:k||1})}catch(e){}}
 /* 문짝: 힌지를 축으로 젖혀지며 먼 쪽이 작아짐(세로 띠로 원근) · 다 열린 뒤에도 얇게 남김 */
 {const sh=D.open&&at>=U&&at<U+.3?Math.sin(at*70)*1.6*(1-(at-U)/.3):0,NS=16,cth=Math.cos(th),sth=Math.sin(th),DK=L*2.4;
  for(const side of[0,1]){const w=side?wr:wl,srcA=side?M[3]:M[2],srcB=c0,hx=(side?oR:oL)+sh;
   for(let q=0;q<NS;q++){const u0=q/NS,u1=(q+1)/NS,x0=u0*w*cth,x1=u1*w*cth,z=(u0+u1)/2*w*sth,pf=1/(1+z/DK),hh=H*pf,sx0=srcA+(srcB-srcA)*u0,sx1=srcA+(srcB-srcA)*u1;
    const dx0=side?hx-x1:hx+x0,dw=Math.max(.6,x1-x0)+.6;
    if(side)cx.drawImage(Lf,sx1,0,Math.max(.5,sx0-sx1),ih,dx0,-hh,dw,hh);else cx.drawImage(Lf,sx0,0,Math.max(.5,sx1-sx0),ih,dx0,-hh,dw,hh);
    if(th>0){const LD=leafDark(Lf);cx.globalAlpha=Math.min(.75,sth*.62+u0*sth*.2);if(side)cx.drawImage(LD,sx1,0,Math.max(.5,sx0-sx1),ih,dx0,-hh,dw,hh);else cx.drawImage(LD,sx0,0,Math.max(.5,sx1-sx0),ih,dx0,-hh,dw,hh);cx.globalAlpha=1}}}}
 if(D.open&&at>=0&&at<U+.7){/* 봉인 문양 */const f=at<U?Math.min(1,at/(U*.6)):Math.max(0,1-(at-U)/.7),R=(k===2?H*.26:H*.18)*(1+(at<U?at/U*.15:.15+(at-U)*.8));cx.save();cx.globalCompositeOperation='lighter';cx.translate(cxm,-H*.52);cx.globalAlpha=.9*f;cx.strokeStyle=col;cx.lineWidth=2.2;cx.shadowColor=col;cx.shadowBlur=16;cx.beginPath();cx.arc(0,0,R,0,7);cx.stroke();cx.beginPath();cx.arc(0,0,R*.72,0,7);cx.stroke();cx.rotate(at*1.8);for(let q=0;q<8;q++){cx.rotate(Math.PI/4);cx.beginPath();cx.moveTo(R*.72,0);cx.lineTo(R,R*.08);cx.lineTo(R*.86,-R*.1);cx.closePath();cx.stroke()}cx.rotate(-at*3.2);cx.beginPath();for(let q=0;q<6;q++){const a=q*Math.PI/3;cx.lineTo(Math.cos(a)*R*.5,Math.sin(a)*R*.5)}cx.closePath();cx.stroke();cx.restore()}
 // 틀
 cx.drawImage(F,0,0,F.width,F.height,X0,-H,M[0]*sc,H);
 // 먼지
 {const U2=k===2?.9:k?.55:.25,SW2=k===2?2.4:k?1.7:1.1;if(at>=U2+SW2-.2&&at<U2+SW2+1.6){const t=(at-(U2+SW2-.2))/1.8;cx.save();for(let q=0;q<14;q++){const u=((q*53)%100)/100*L,r=6+((q*29)%9)+t*14;cx.globalAlpha=(1-t)*.45;cx.fillStyle=q%2?'#b8a890':'#8a7a66';cx.beginPath();cx.ellipse(u+(u-cxm)*t*.5,-4-t*16-((q*17)%10),r,r*.55,0,0,7);cx.fill()}cx.restore()}}
 cx.restore();
 if(!D.open){const mx=(p0[0]+p1[0])/2,my=(p0[1]+p1[1])/2-H-12;cx.save();cx.font='bold 13px "Do Hyeon", sans-serif';cx.textAlign='center';cx.lineWidth=4;cx.strokeStyle='rgba(0,0,0,.85)';const tx=k?(k===2?'보스방 · 「문 열기」':'중간 보스 · 「문 열기」'):(WMAP.key?'열쇠로 열 수 있어요':'잠긴 문 · 열쇠 필요');cx.strokeText(tx,mx,my);cx.fillStyle=k===2?'#ffb0a0':k?'#e2c8ff':'#ffe2a0';cx.fillText(tx,mx,my);cx.restore()}}
/* 등급별 보물상자 (12/30 요청): 0 나무 · 1 철 · 2 은 · 3 금 · 4 전설 */
const CHG=[{n:'나무',c:'#e0b070',x:1,it:0,lv:1},{n:'철',c:'#b8cce0',x:1.6,it:1,lv:2},{n:'은',c:'#8fe0ff',x:2.6,it:2,lv:4},{n:'금',c:'#ffd24a',x:4,it:3,lv:6},{n:'전설',c:'#ff6af0',x:7,it:4,lv:9}];
const CHM={c:[[0,63,147],[160,59,151],[320,57,153],[480,58,152],[640,60,150]],o:[[0,30,180],[160,27,183],[320,27,183],[480,27,183],[640,26,184]]};
const CHI={};['c','o'].forEach(k=>{const im=new Image();im.onload=()=>{CHI[k]=im;window.__townArtV=(window.__townArtV||0)+1};im.src='./legacy/chest/ch_'+k+'.png'});
function chestG(c){if(c.g!=null)return c.g;const z=ZONES[S.zone]||{},fl=z.fl||1,h=((((c.id|0)+1)*9301+((c.room|0)+3)*49297+fl*233)%233280)/233280;
 let g=c.kind==='boss'?3:c.kind==='rare'?2:c.kind==='reward'||c.kind==='key'?1:0;if(c.kind==='gold'&&fl>=40)g=1;
 if(h<.14)g++;if(c.kind==='boss'&&fl%10===0)g=4;return c.g=Math.min(4,g)}
function drawChest(d){const c=d.c,x=d.px,y=d.py,g=chestG(c),G=CHG[g];
 const at=c.ot!=null?performance.now()/1000-c.ot:9;
 if(!CHI.c||!CHI.o){cx.save();rr(x-26,y-30,52,28,4,'#7a4a22');cx.restore();return}
 cx.save();cx.fillStyle='rgba(0,0,0,.35)';cx.beginPath();cx.ellipse(x,y,26,9,0,0,7);cx.fill();
 // 닫힌 상자: 등급색 빛이 은은하게 숨쉰다
 if(!c.open||at<1.4){cx.globalCompositeOperation='lighter';const pu=c.open?Math.max(0,1-at/1.4):.25+.18*(g/4)+.12*Math.sin(now*3+(c.id|0));cx.globalAlpha=Math.min(1,pu*(c.open?1.4:1));const r0=34+g*6+(c.open?at*50:0),gr=cx.createRadialGradient(x,y-26,4,x,y-26,r0);gr.addColorStop(0,G.c);gr.addColorStop(1,'rgba(0,0,0,0)');cx.fillStyle=gr;cx.fillRect(x-r0,y-26-r0,r0*2,r0*2);cx.globalCompositeOperation='source-over';cx.globalAlpha=1}
 // 여는 연출: 0~.32초 덜컹 흔들림 → 뚜껑 열림(튀어오름) + 빛기둥
 const open=c.open&&at>=.32;const M=CHM[open?'o':'c'][g],w=50+g*2,h=w*M[2]/160;let sx=1,sy=1,ox=0;
 if(c.open&&at<.32){ox=Math.sin(at*70)*3*(1-at/.32);sy=1-.06*Math.sin(at/.32*Math.PI)}
 else if(c.open&&at<.62){const t=(at-.32)/.3;sy=1+.16*Math.sin(t*Math.PI);sx=1-.06*Math.sin(t*Math.PI)}
 if(c.open&&at>=.32&&at<1.6){const t=(at-.32)/1.28;cx.save();cx.globalCompositeOperation='lighter';cx.globalAlpha=(1-t)*.85;const bh=100+g*25;const lg=cx.createLinearGradient(0,y-30-bh,0,y-30);lg.addColorStop(0,'rgba(0,0,0,0)');lg.addColorStop(1,G.c);cx.fillStyle=lg;cx.beginPath();cx.moveTo(x-16-g*3,y-28);cx.lineTo(x-34-g*6,y-30-bh);cx.lineTo(x+34+g*6,y-30-bh);cx.lineTo(x+16+g*3,y-28);cx.closePath();cx.fill();
  for(let k=0;k<6+g*3;k++){const a=k*2.399+(c.id|0),rr2=(20+((k*37)%40))*(.4+t),px=x+Math.cos(a)*rr2,py=y-40-t*(60+((k*53)%50))-Math.sin(a)*8;cx.globalAlpha=(1-t);cx.fillStyle=k%3?G.c:'#fff';cx.beginPath();cx.arc(px,py,1.5+((k*7)%3),0,7);cx.fill()}cx.restore()}
 cx.save();cx.translate(x+ox,y+2);cx.scale(sx,sy);cx.drawImage(CHI[open?'o':'c'],M[0],M[1],160,M[2],-w/2,-h,w,h);cx.restore();
 cx.restore()}
function drawSpike(d){const x=d.px,y=d.py,s=d.s;cx.save();cx.fillStyle='rgba(30,20,20,.55)';cx.beginPath();cx.ellipse(x,y,20*s,8*s,0,0,7);cx.fill();for(let k=0;k<4;k++){const ox=(k-1.5)*9*s;cx.fillStyle='#9aa3b2';cx.beginPath();cx.moveTo(x+ox-4*s,y);cx.lineTo(x+ox,y-14*s);cx.lineTo(x+ox+4*s,y);cx.fill();cx.fillStyle='#e6ebf2';cx.fillRect(x+ox-1,y-12*s,1.5,8*s)}cx.restore()}
{const _dd2=drawDecor;drawDecor=function(d,z){if(d.t==='door')return drawDoor(d);if(d.t==='chest')return drawChest(d);if(d.t==='spike')return drawSpike(d);return _dd2(d,z)}}
function drawSeal(){if(!WMAP||!WMAP.sealed)return;const R=WMAP.sealed,n=WMAP.n;cx.save();cx.globalCompositeOperation='lighter';for(const c of R.ring){const x=(c%n+.5)*CELL,y=(Math.floor(c/n)+.5)*CELL;const px=PX(x,y),py=PY(x,y);if(Math.abs(px-cam.x)>W||Math.abs(py-cam.y)>H)continue;cx.globalAlpha=.35+.2*Math.sin(now*6+c);const g=cx.createLinearGradient(px,py,px,py-110);g.addColorStop(0,'#c49bff');g.addColorStop(1,'rgba(120,60,255,0)');cx.fillStyle=g;cx.fillRect(px-36,py-110,72,110)}cx.restore()}
/* ---------- 입체 돌벽: 걸을 수 있는 칸과 맞닿은 벽 칸마다 돌블록을 세운다(깊이 정렬) ---------- */
const WALLH=118;
function wallItems(list,wx0,wx1,wy0,wy1){const n=WMAP.n,g=WMAP.g,a=Math.max(1,Math.floor((wx0-200)/CELL)),b=Math.min(n-2,Math.floor((wx1+200)/CELL)),c=Math.max(1,Math.floor((wy0-200)/CELL)),d=Math.min(n-2,Math.floor((wy1+300)/CELL));
 for(let y=c;y<=d;y++)for(let x=a;x<=b;x++){const k=y*n+x;if(g[k])continue;if(!(g[k+1]||g[k-1]||g[k+n]||g[k-n]||g[k+n+1]||g[k+n-1]||g[k-n+1]||g[k-n-1]))continue;
  const X1=(x+1)*CELL,Y1=(y+1)*CELL;list.push([PY(X1,Y1)-8,7,k])}}
function drawWall(k){const n=WMAP.n,x=k%n,y=Math.floor(k/n),z=ZONES[S.zone],X0=x*CELL,Y0=y*CELL,X1=X0+CELL,Y1=Y0+CELL;
 const A=[PX(X0,Y0),PY(X0,Y0)],B=[PX(X1,Y0),PY(X1,Y0)],C=[PX(X1,Y1),PY(X1,Y1)],D=[PX(X0,Y1),PY(X0,Y1)],h=WALLH;
 const pc=[PX(P.x,P.y),PY(P.x,P.y)];let al=1;if(C[1]>pc[1]&&C[1]-pc[1]<260&&Math.abs(C[0]-pc[0])<110)al=.42;
 const base=z.dun?(z.path||'#8d919c'):'#888',sd=sh(base,-.42),fr=sh(base,-.25),tp=sh(base,-.55);cx.save();cx.globalAlpha=al;
 const g=WMAP.g,open=(i)=>g[i]===1||g[i]===2||g[i]===3;
 /* 앞면 두 장: 아래쪽이 열린 칸일 때만 보인다 */
 if(open(k+n)){cx.fillStyle=fr;cx.beginPath();cx.moveTo(D[0],D[1]);cx.lineTo(C[0],C[1]);cx.lineTo(C[0],C[1]-h);cx.lineTo(D[0],D[1]-h);cx.fill();
  cx.strokeStyle='rgba(0,0,0,.28)';cx.lineWidth=1.2;for(let r=1;r<4;r++){const t=r/4;cx.beginPath();cx.moveTo(D[0],D[1]-h*t);cx.lineTo(C[0],C[1]-h*t);cx.stroke();const off=(r%2)*.5;for(let q=0;q<2;q++){const u=(q+off+.25)/2,xx=D[0]+(C[0]-D[0])*u,yy=D[1]+(C[1]-D[1])*u;cx.beginPath();cx.moveTo(xx,yy-h*t);cx.lineTo(xx,yy-h*(t-.25));cx.stroke()}}}
 if(open(k+1)){cx.fillStyle=sd;cx.beginPath();cx.moveTo(C[0],C[1]);cx.lineTo(B[0],B[1]);cx.lineTo(B[0],B[1]-h);cx.lineTo(C[0],C[1]-h);cx.fill();
  cx.strokeStyle='rgba(0,0,0,.3)';cx.lineWidth=1.2;for(let r=1;r<4;r++){const t=r/4;cx.beginPath();cx.moveTo(C[0],C[1]-h*t);cx.lineTo(B[0],B[1]-h*t);cx.stroke()}}
 cx.fillStyle=tp;cx.beginPath();cx.moveTo(A[0],A[1]-h);cx.lineTo(B[0],B[1]-h);cx.lineTo(C[0],C[1]-h);cx.lineTo(D[0],D[1]-h);cx.fill();
 cx.strokeStyle='rgba(255,240,210,.12)';cx.lineWidth=1.5;cx.beginPath();if(open(k+n)){cx.moveTo(D[0],D[1]-h);cx.lineTo(C[0],C[1]-h)}if(open(k+1)){cx.moveTo(C[0],C[1]-h);cx.lineTo(B[0],B[1]-h)}cx.stroke();
 if(((x*7+y*13)%9)===0&&open(k+n)){cx.fillStyle='rgba(90,140,70,.45)';cx.beginPath();cx.ellipse((D[0]+C[0])/2,(D[1]+C[1])/2-h*.85,10,5,0,0,7);cx.fill()}
 cx.restore()}
/* 방 바닥 장식: 특별한 방은 문양 원과 색 */
/* 12/31 다듬기: 횃불·모닥불 빛을 딱딱한 동그라미 대신 부드럽게 번지는 빛으로 */function sglow(x,y,r,c){const g=cx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,c);g.addColorStop(.2,c);g.addColorStop(1,'rgba(0,0,0,0)');const o=cx.globalAlpha;cx.globalAlpha=o*.6;cx.fillStyle=g;cx.beginPath();cx.arc(x,y,r,0,7);cx.fill();cx.globalAlpha=o}
function drawRoomFloors(wx0,wx1,wy0,wy1){/* 12/31 다듬기: 형광 띠처럼 보이던 방 표시를 바닥에 새긴 룬 원으로 */const col={boss:'200,40,70',mid:'150,70,220',elite:'230,140,40',trap:'160,60,40',treas:'240,200,80',key:'90,140,240',camp:'255,190,110',start:'140,200,255'};
 for(const R of WMAP.rooms){if(R.cx+R.w/2<wx0||R.cx-R.w/2>wx1||R.cy+R.h/2<wy0||R.cy-R.h/2>wy1)continue;const c=col[R.k];if(!c)continue;const big=R.k==='boss'||R.k==='mid',rad=Math.min(R.w,R.h)*(big?.33:.22),C=a=>`rgba(${c},${a})`;
  const rg=cx.createRadialGradient(R.cx,R.cy,rad*.2,R.cx,R.cy,rad*1.15);rg.addColorStop(0,C(big?.16:.11));rg.addColorStop(.7,C(big?.07:.05));rg.addColorStop(1,C(0));cx.fillStyle=rg;cx.beginPath();cx.arc(R.cx,R.cy,rad*1.15,0,7);cx.fill();
  cx.strokeStyle='rgba(0,0,0,.26)';cx.lineWidth=9;cx.beginPath();cx.arc(R.cx,R.cy,rad,0,7);cx.stroke();
  cx.strokeStyle='rgba(255,255,255,.07)';cx.lineWidth=2;cx.beginPath();cx.arc(R.cx,R.cy,rad+5,0,7);cx.stroke();
  cx.strokeStyle=C(big?.5:.38);cx.lineWidth=2.5;cx.beginPath();cx.arc(R.cx,R.cy,rad,0,7);cx.stroke();
  cx.setLineDash([10,14]);cx.strokeStyle=C(big?.34:.24);cx.lineWidth=1.6;cx.beginPath();cx.arc(R.cx,R.cy,rad*.8,0,7);cx.stroke();cx.setLineDash([]);
  const nn=big?12:8;for(let k=0;k<nn;k++){const a=k/nn*6.283;cx.save();cx.translate(R.cx+Math.cos(a)*rad*.9,R.cy+Math.sin(a)*rad*.9);cx.rotate(a);cx.fillStyle='rgba(0,0,0,.22)';cx.beginPath();cx.moveTo(0,-9);cx.lineTo(6,0);cx.lineTo(0,9);cx.lineTo(-6,0);cx.closePath();cx.fill();cx.fillStyle=C(big?.55:.42);cx.beginPath();cx.moveTo(0,-6);cx.lineTo(4,0);cx.lineTo(0,6);cx.lineTo(-4,0);cx.closePath();cx.fill();cx.restore()}
  if(big){cx.strokeStyle=C(.3);cx.lineWidth=2;cx.beginPath();for(let k=0;k<6;k++){const a=k/6*6.283,b=a+2*6.283/6;cx.moveTo(R.cx+Math.cos(a)*rad*.78,R.cy+Math.sin(a)*rad*.78);cx.lineTo(R.cx+Math.cos(b)*rad*.78,R.cy+Math.sin(b)*rad*.78)}cx.stroke()}}}

/* ================= 스킬 포인트: 레벨업마다 포인트를 받아 공격 스킬·패시브(전투/제작·생활)를 배우고 올린다 =================
   - 레벨 1마다 1점, 10레벨마다 2점 더.
   - 공격 스킬은 무기 종류에 맞춰 쓰고, 공격 버튼 옆 스킬 칸(3칸)에 끼운다.
   - 패시브는 늘 켜져 있고, 마을 특색과 맞는 패시브는 그 마을에 있을 때 +2레벨로 계산된다. */
const AS2={
 warcry:{n:'전투의 함성',t:'sword',w:null,r:2,cd:20,d:'10초 동안 공격력 +25%, 치명타 +10%'},
 gale:{n:'질풍 걸음',t:'bow',w:null,r:2,cd:16,d:'6초 동안 이동속도 +45%, 공격속도 +20%'},
 drain:{n:'흡혈 베기',t:'sword',w:'sword',r:5,cd:9,d:'주변을 베고 준 피해의 일부만큼 체력 회복'},
 chain:{n:'연쇄 번개',t:'magic',w:'staff',r:6,cd:9,d:'번개가 적 다섯을 차례로 튀며 때려요'},
 bomb:{n:'폭탄 화살',t:'bow',w:'bow',r:8,cd:11,d:'맞은 자리에서 크게 터지는 화살'},
 aegis:{n:'수호 결계',t:'magic',w:null,r:9,cd:28,d:'8초 동안 받는 피해 50% 감소, 초당 체력 회복'}};
Object.assign(AS,AS2);ASK.push(...Object.keys(AS2));
/* 1/1 요청: 직업마다 원거리 광범위 스킬 2개씩 */
const AS3={
 swave:{n:'검기 폭풍',t:'sword',w:'sword',r:6,cd:10,d:'검기 다섯 줄기를 부채꼴로 멀리 날려 모든 적을 꿰뚫어요'},
 skyfall:{n:'천검 낙하',t:'sword',w:'sword',r:9,cd:16,d:'먼 곳의 적 무리 위로 빛의 검 여덟 자루를 떨어뜨려요'},
 arain:{n:'화살비',t:'bow',w:'bow',r:6,cd:12,d:'먼 곳에 화살비를 퍼부어 넓은 곳의 적을 연달아 때려요'},
 thunder:{n:'천둥 화살',t:'bow',w:'bow',r:9,cd:15,d:'멀리 날아가며 지나간 길에 번개를 떨어뜨리는 화살'},
 blizzard:{n:'눈보라',t:'magic',w:'staff',r:7,cd:18,d:'먼 곳에 3초 동안 눈보라를 일으켜 넓게 얼리고 느리게 해요'},
 comet:{n:'거대 혜성',t:'magic',w:'staff',r:10,cd:20,d:'잠깐 뒤 먼 곳에 거대한 혜성이 떨어져 아주 넓게 폭발해요'}};
Object.assign(AS,AS3);ASK.push(...Object.keys(AS3));
const SKIA={pot3:'pot2',swave:'whirl',skyfall:'quake',arain:'fan',thunder:'pierce',blizzard:'frostring',comet:'meteor'};
const PSV={
 /* 전투 */
 p_str:{g:'전투',n:'근력 단련',mx:10,lv:1,d:l=>`공격력 +${l*3}%`},
 p_vit:{g:'전투',n:'체력 단련',mx:10,lv:1,d:l=>`최대 체력 +${l*4}%`},
 p_def:{g:'전투',n:'방어 숙련',mx:10,lv:3,d:l=>`방어력 +${l*4}%`},
 p_crit:{g:'전투',n:'급소 노리기',mx:10,lv:5,d:l=>`치명타 확률 +${(l*1.5).toFixed(1)}%`},
 p_cdmg:{g:'전투',n:'치명 일격',mx:10,lv:10,d:l=>`치명타 피해 +${l*6}%`},
 p_aspd:{g:'전투',n:'빠른 손놀림',mx:10,lv:8,d:l=>`공격속도 +${l*2}%`},
 p_ls:{g:'전투',n:'피의 갈증',mx:10,lv:15,d:l=>`흡혈 +${(l*.4).toFixed(1)}%`},
 p_mspd:{g:'전투',n:'질주',mx:10,lv:6,d:l=>`이동속도 +${l*2}%`},
 p_cd:{g:'전투',n:'기술 집중',mx:10,lv:12,d:l=>`모든 기술 재사용 시간 -${l*2}%`},
 p_exp:{g:'전투',n:'사냥꾼의 지혜',mx:10,lv:4,d:l=>`경험치 +${l*3}%`,tw:'hunt'},
 p_drop:{g:'전투',n:'보물 사냥꾼',mx:10,lv:7,d:l=>`장비 드롭률 +${l*4}%`,tw:'hunt'},
 p_gold:{g:'전투',n:'행운의 주머니',mx:10,lv:3,d:l=>`골드 획득 +${l*5}%`,tw:'trade'},
 /* 제작·생활 */
 c_wsmith:{g:'제작',n:'무기 대장장이',mx:10,lv:1,d:l=>`무기 제작 판정 랭크 +${Math.floor(l/2)}, 한 단계 높은 등급 확률 +${(l*.8).toFixed(1)}%`,tw:'smith',sk:'wsmith'},
 c_asmith:{g:'제작',n:'갑옷 대장장이',mx:10,lv:1,d:l=>`갑옷 제작 판정 랭크 +${Math.floor(l/2)}, 높은 등급 확률 +${(l*.8).toFixed(1)}%`,tw:'armor',sk:'asmith'},
 c_tailor:{g:'제작',n:'재봉',mx:10,lv:3,d:l=>`투구·장갑·신발 높은 등급 확률 +${(l*.8).toFixed(1)}%`,tw:'cloth'},
 c_alch:{g:'제작',n:'연금술',mx:10,lv:3,d:l=>`물약 회복량 +${l*5}%, 연금 판정 랭크 +${Math.floor(l/2)}`,tw:'alch',sk:'alch'},
 c_great:{g:'제작',n:'장인의 손',mx:10,lv:10,d:l=>`모든 제작 대성공(한 등급 위) 확률 +${(l*1.2).toFixed(1)}%`,tw:'forge'},
 c_save:{g:'제작',n:'재료 절약',mx:10,lv:6,d:l=>`제작할 때 ${l*3}% 확률로 재료 일부를 돌려받아요`},
 c_enh:{g:'제작',n:'강화 감각',mx:10,lv:8,d:l=>`강화 성공 확률 +${(l*.6).toFixed(1)}%p`,tw:'ench'},
 c_mine:{g:'생활',n:'채광',mx:10,lv:1,d:l=>`광석을 캘 때 ${l*6}% 확률로 하나 더`,tw:'mine'},
 c_herb:{g:'생활',n:'채집',mx:10,lv:1,d:l=>`나무·약초·섬유를 캘 때 ${l*6}% 확률로 하나 더`},
 c_quick:{g:'생활',n:'손빠른 채집',mx:10,lv:4,d:l=>`채집 시간 -${l*4}%`}};
const PSK=Object.keys(PSV);
function spInit(){if(!S)return;if(!S.spl){S.spl={};S.sp=S.lv+Math.floor(S.lv/10)*2;/* 기존 캐릭터: 기본 기술과 예전에 배운 기술은 1레벨로 */for(const k of ASK)if(AS[k].b||(S.as&&S.as[k]&&AS[k].t&&S.sk[AS[k].t]&&S.sk[AS[k].t].r>=AS[k].r)){if(!AS[k].b)S.sp=Math.max(0,S.sp-1);S.spl[k]=1}}if(S.slots.length>SLOTN3)S.slots.length=SLOTN3;while(S.slots.length<SLOTN3)S.slots.push(null)}
function spLv(k){return (S&&S.spl&&S.spl[k])||0}
/* 마을 특색과 맞으면 +2 */
function psv(k){const l=spLv(k);if(!l)return 0;const p=PSV[k];return l+(p&&p.tw&&typeof tpk==='function'&&tpk(p.tw)?2:0)}
function asReq(k){return AS[k].b?1:Math.max(2,AS[k].r*4)}
function psReq(k){return PSV[k].lv}
asLearned=k=>!!AS[k]&&(AS[k].b||spLv(k)>0);
asR=k=>Math.max(1,spLv(k));
asXp=function(k){};
{const _cd=asCd;asCd=function(k){return AS[k].cd*(1-.03*(asR(k)-1))*(1-psv('p_cd')*.02)}}
/* 패시브와 버프를 능력치에 */
{const _ex=extraStats;extraStats=function(st){_ex(st);st.atkP+=psv('p_str')*3;st.hpP+=psv('p_vit')*4;st.defP+=psv('p_def')*4;st.crit+=psv('p_crit')*1.5;st.cdmg+=psv('p_cdmg')*6;st.aspd+=psv('p_aspd')*2;st.ls+=psv('p_ls')*.4;st.mspd+=psv('p_mspd')*2;st.expP+=psv('p_exp')*3;
 if(P&&P.warcry>0){st.atkP+=25;st.crit+=10}if(P&&P.gale>0){st.mspd+=45;st.aspd+=20}if(P&&P.aegis>0)st.defP+=30}}
{const _cr=craftRk;craftRk=function(k){let b=_cr(k);for(const pk of PSK)if(PSV[pk].sk===k)b+=Math.floor(psv(pk)/2);return b}}
{const _cg=townCraftG;townCraftG=function(b,g){g=_cg(b,g);if(g>=4)return g;const s=b.s;let p=psv('c_great')*.012;if(s==='weapon')p+=psv('c_wsmith')*.008;else if(s==='body')p+=psv('c_asmith')*.008;else if(['head','hands','feet'].includes(s))p+=psv('c_tailor')*.008;if(Math.random()<p){g++;setTimeout(()=>toast('장인의 손! 한 단계 높은 등급으로 완성됐어요','#ffd34a'),200)}return g}}
{const _eb=townEnB;townEnB=function(it){return _eb(it)+psv('c_enh')*.6}}
{const _tg=trGold;trGold=function(z){return _tg(z)*(1+psv('p_gold')*.05)}}
{const _fg=finishGather;finishGather=function(n){_fg(n);const k=n.k==='tree'?'wood':n.k==='fiber'?'fiber':n.k==='herb'?'herb':'ore';const lv=n.k==='ore'?psv('c_mine'):psv('c_herb');if(lv&&Math.random()<lv*.06&&MAT[k]){addMat(k,1,n.x,n.y);}}}
{const _fc=finishCraft;finishCraft=function(){const before=Object.assign({},S.mat);_fc();const l=psv('c_save');if(l&&Math.random()<l*.03){const used=Object.keys(before).filter(k=>(S.mat[k]||0)<before[k]);if(used.length){const k=pick(used),n=Math.max(1,Math.floor((before[k]-(S.mat[k]||0))/2));S.mat[k]=(S.mat[k]||0)+n;setTimeout(()=>toast(`재료 절약! ${MAT[k]?MAT[k][0]:k} ${n}개를 돌려받았어요`,'#9be7ff'),300)}}}}
/* 레벨업 포인트 */
{const _ge=gainExp;gainExp=function(x){const l0=S.lv;_ge(x);if(S.lv>l0){spInit();let g=0;for(let l=l0+1;l<=S.lv;l++)g+=1+(l%10===0?2:0);S.sp=(S.sp||0)+g;S.skNew=1;setTimeout(()=>toast(`스킬 포인트 +${g} · 스킬 창에서 배울 수 있어요`,'#9be7ff'),400)}}}
/* 새 공격 스킬 */
{const _ca=castAS;castAS=function(k){if(!AS2[k])return _ca(k);if(paused||!P||P.dead>0||!k)return;const a=AS[k];P.cd=P.cd||{};
 if(!asLearned(k)){toast('스킬 창에서 포인트로 먼저 배워요');return}if(a.w&&wtype()!==a.w){toast(`${WN[a.w]}을 들어야 쓸 수 있어요`);return}if(P.cd[k]>0)return;
 P.cd[k]=asCd(k);P.gather=null;P.go=null;skXp(a.t,3);const m=asMul(k),sk=a.t;
 switch(k){
 case'warcry':P.warcry=10;recompute();sfx('rank',{gap:0});shake=.2;fx.push({k:'boom',x:P.x,y:P.y,t:0,d:.5,r:140,c:'#ffb35c'});wtext(P.x,P.y,62,'전투의 함성!','#ffb35c',{sm:1});break;
 case'gale':P.gale=6;recompute();sfx('dash',{gap:0});burst(P.x,P.y,20,20,['#bfffe0','#fff'],180);wtext(P.x,P.y,62,'질풍!','#9fffd0',{sm:1});break;
 case'drain':{fx.push({k:'spin',x:P.x,y:P.y,t:0,d:.4,r:115});P.spin=.4;sfx('swing',{gap:0});let n=0;for(const o of mobs)if(!o.dead&&Math.hypot(o.x-P.x,o.y-P.y)-o.r<115){hitMob(o,2*m,sk);n++}if(n){const h=ST.hp*Math.min(.25,.04*n*(1+.05*(asR(k)-1)));P.hp=Math.min(ST.hp,P.hp+h);wtext(P.x,P.y,56,'+'+fmt(h),'#7dff9a',{sm:1})}break}
 case'chain':{let src={x:P.x,y:P.y};const hit=new Set();for(let j=0;j<5;j++){let b=null,bd=330;for(const o of mobs){if(o.dead||hit.has(o))continue;const d=Math.hypot(o.x-src.x,o.y-src.y);if(d<bd){bd=d;b=o}}if(!b)break;hit.add(b);fx.push({k:'bolt',x0:src.x,y0:src.y,x1:b.x,y1:b.y,t:-j*.06,d:.3});setTimeout(()=>{if(!b.dead)hitMob(b,2.3*m*(1-j*.1),sk)},j*60);src=b}P.swing=.3;sfx('magic',{gap:0});break}
 case'swave':{faceTarget(360);for(let i=-2;i<=2;i++){const an=P.face+i*.2;projs.push({k:'wave',x:P.x,y:P.y,vx:Math.cos(an)*680,vy:Math.sin(an)*680,t:0,l:.75,m:1.9*m,sk,hit:new Set(),pierce:99,c:S.eq.weapon?GR[S.eq.weapon.g].c:'#bfe8ff'})}P.swing=.3;shake=.12;sfx('swing',{gap:0});sfx('dash',{gap:0});break}
 case'skyfall':{const tg=nearestMob(460),cx0=tg?tg.x:P.x+Math.cos(P.face)*260,cy0=tg?tg.y:P.y+Math.sin(P.face)*260;for(let i=0;i<8;i++){const a=i*.785+rand(-.2,.2),r=i?rand(40,150):0;fx.push({k:'warn',x:cx0+Math.cos(a)*r,y:cy0+Math.sin(a)*r,r:64,t:-i*.12,d:.5,ally:1,sk,mult:2.2*m,c:'#e8f4ff'})}P.swing=.3;sfx('charge',{gap:0});break}
 case'arain':{const tg=nearestMob(480),cx0=tg?tg.x:P.x+Math.cos(P.face)*280,cy0=tg?tg.y:P.y+Math.sin(P.face)*280;for(let i=0;i<12;i++)fx.push({k:'warn',x:cx0+rand(-150,150),y:cy0+rand(-110,110),r:56,t:-i*.09,d:.42,ally:1,sk,mult:1.35*m,c:'#ffe9a8'});P.swing=.25;sfx('arrow',{gap:0});break}
 case'thunder':{faceTarget(480);const an=P.face;projs.push({k:'arrow',x:P.x,y:P.y,vx:Math.cos(an)*760,vy:Math.sin(an)*760,t:0,l:.8,m:2.4*m,sk,hit:new Set(),pierce:99,big:1});for(let i=1;i<=5;i++){const x=P.x+Math.cos(an)*i*100,y=P.y+Math.sin(an)*i*100;fx.push({k:'bolt',x0:x,y0:y-260,x1:x,y1:y,t:-i*.1,d:.3});fx.push({k:'warn',x,y,r:70,t:-i*.1,d:.3,ally:1,sk,mult:1.6*m,c:'#bfe0ff'})}P.swing=.25;sfx('arrow',{gap:0});sfx('magic',{gap:0});break}
 case'blizzard':{const tg=nearestMob(460),cx0=tg?tg.x:P.x+Math.cos(P.face)*260,cy0=tg?tg.y:P.y+Math.sin(P.face)*260;for(let i=0;i<14;i++)fx.push({k:'warn',x:cx0+rand(-170,170),y:cy0+rand(-120,120),r:62,t:-i*.2,d:.35,ally:1,sk,mult:1.15*m,c:'#cfefff',slow:1});fx.push({k:'boom',x:cx0,y:cy0,t:0,d:3,r:200,c:'rgba(190,230,255,.5)'});for(const o of mobs)if(!o.dead&&Math.hypot(o.x-cx0,o.y-cy0)<220)o.slow=3.5;P.swing=.3;sfx('magic',{gap:0});break}
 case'comet':{const tg=nearestMob(520),cx0=tg?tg.x:P.x+Math.cos(P.face)*300,cy0=tg?tg.y:P.y+Math.sin(P.face)*300;fx.push({k:'warn',x:cx0,y:cy0,r:190,t:-.5,d:.9,ally:1,sk,mult:5.5*m,c:'#ffb35c'});fx.push({k:'bolt',x0:cx0+180,y0:cy0-420,x1:cx0,y1:cy0,t:-.9,d:.5});P.swing=.3;sfx('charge',{gap:0});setTimeout(()=>{shake=.5;sfx('boom',{gap:0})},1300);break}
 case'bomb':{faceTarget(320);const an=P.face;projs.push({k:'arrow',x:P.x,y:P.y,vx:Math.cos(an)*640,vy:Math.sin(an)*640,t:0,l:.7,m:1.5*m,sk,hit:new Set(),pierce:0,bomb:3.2*m,big:1});P.swing=.25;sfx('arrow',{gap:0});break}
 case'aegis':P.aegis=8;recompute();sfx('magic',{gap:0});fx.push({k:'boom',x:P.x,y:P.y,t:0,d:.6,r:90,c:'#bfe0ff'});wtext(P.x,P.y,62,'수호 결계','#bfe0ff',{sm:1});break}
 hud()}}
/* 버프 시간·폭탄 화살·결계 회복 */
function spTick(dt){if(!P)return;if(!S.spl||S.slots.length!==SLOTN3)spInit();for(const b of['warcry','gale','aegis'])if(P[b]>0){P[b]-=dt;if(P[b]<=0){P[b]=0;recompute()}}
 if(P.aegis>0)P.hp=Math.min(ST.hp,P.hp+ST.hp*.03*dt);
 for(const p of projs)if(p.bomb&&(p.t>p.l||p.hit&&p.hit.size)){fx.push({k:'boom',x:p.x,y:p.y,t:0,d:.45,r:110,c:'#ffb35c'});sfx('boom',{gap:0});shake=.25;for(const o of mobs)if(!o.dead&&Math.hypot(o.x-p.x,o.y-p.y)<110+o.r)hitMob(o,p.bomb,p.sk);p.bomb=0;p.t=9}}
{const _up2=update;update=function(dt){_up2(dt);if(P&&S)spTick(dt)}}
{const _hp=hurtPlayer;hurtPlayer=function(d,o){if(P&&P.aegis>0)d*=.5;return _hp(d,o)}}
/* ---------- 스킬 창 ---------- */
let STAB='act';
asPanel=function(){spInit();const wt=wtype();let h=`<div class="card spbox"><div class="row"><h3 style="margin:0">스킬</h3><span class="sp"></span><b class="spn">남은 포인트 ${S.sp||0}</b></div><p class="muted" style="margin:6px 0">레벨이 오를 때마다 포인트 1점(10레벨마다 2점 더)을 받아요. 공격 스킬은 공격 버튼 둘레 스킬 링 1~4번에 끼워 써요.</p>
 <div class="tabs">${[['act','공격 스킬'],['cb','패시브 · 전투'],['cf','패시브 · 제작·생활']].map(([k,n])=>`<button class="${STAB===k?'on':''}" data-a="stab" data-k="${k}">${n}</button>`).join('')}</div>`;
 if(STAB==='act'){for(const k of ASK){const a=AS[k],l=spLv(k),req=asReq(k),can=!a.b&&l<10&&(S.sp||0)>0&&S.lv>=req,at=S.slots.indexOf(k),ok=asLearned(k);const wok=!a.w||a.w===(wt==='staff'?'staff':wt);
   h+=`<div class="skc ${ok?'':'lock'}"><b>${a.n} <span class="muted">${a.w?WN[a.w]+' 전용':'모든 무기'}${a.b?' · 기본 공격 스킬':''}</span></b><span class="rk">${ok?(a.b&&!l?'기본':'Lv '+Math.max(1,l)):'Lv '+req+' 필요'}</span><div class="muted">${a.d} · 재사용 ${asCd(k).toFixed(1)}초${ok?` · 위력 +${Math.round((asMul(k)-1)*100)}%`:''}${a.w&&!wok?' · 지금 무기로는 못 써요':''}</div>
   <div class="btns" style="margin:4px 0 0">${!a.b?`<button class="btn ${can?'w':'o'}" data-a="splearn" data-k="${k}" ${can?'':'disabled'}>${l?'레벨 올리기':'배우기'} (1점)</button>`:''}${ok&&!a.b?[0,1,2,3,4].map(i=>`<button class="btn ${at===i?'w':'o'}" data-a="slot" data-k="${k}" data-i="${i}">칸 ${i+1}</button>`).join(''):''}</div></div>`}}
 else{const grp=STAB==='cb'?['전투']:['제작','생활'];for(const gname of grp){h+=`<h3 style="margin:10px 0 4px">${gname}</h3>`;for(const k of PSK){const p=PSV[k];if(p.g!==gname)continue;const l=spLv(k),bon=psv(k)-l,can=l<p.mx&&(S.sp||0)>0&&S.lv>=p.lv;
   h+=`<div class="skc ${l?'':'lock'}"><b>${p.n}</b><span class="rk">${l?`Lv ${l}/${p.mx}`:`Lv ${p.lv} 필요`}</span><div class="muted">${l?p.d(psv(k)):p.d(1)+' (1레벨 기준)'}${bon>0?' · 이 마을 보너스 +2레벨':p.tw?` · ${TPK[p.tw]?TPK[p.tw].n:''} 마을에서 +2레벨`:''}</div><div class="btns" style="margin:4px 0 0"><button class="btn ${can?'w':'o'}" data-a="splearn" data-k="${k}" ${can?'':'disabled'}>${l?'레벨 올리기':'배우기'} (1점)</button></div></div>`}}}
 h+=`<div class="btns"><button class="btn r" data-a="spreset">포인트 되돌리기 (골드 ${fmt(spResetCost())})</button></div></div>`;
 h+=`<div class="card"><h3>숨은 칭호</h3>${HT.map(x=>S.hid[x.k]?`<div class="skc"><b>${x.n}</b><div class="muted">${x.d}</div></div>`:`<div class="skc"><b>???</b><div class="muted">${x.h}</div></div>`).join('')}</div>`;return h};
function spResetCost(){return Math.max(1000,S.lv*S.lv*20)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;const a=b.dataset.a,k=b.dataset.k;if(!['stab','splearn','spreset'].includes(a))return;e.stopPropagation();spInit();
 if(a==='stab')STAB=k;
 else if(a==='splearn'){const isA=!!AS[k],mx=isA?10:PSV[k].mx,req=isA?asReq(k):PSV[k].lv;if((S.sp||0)<=0){toast('스킬 포인트가 없어요');return}if(S.lv<req){toast(`레벨 ${req}부터 배울 수 있어요`);return}if(spLv(k)>=mx){toast('이미 최고 레벨이에요');return}
  S.spl[k]=spLv(k)+1;S.sp--;sfx('rank');toast(`${isA?AS[k].n:PSV[k].n} Lv ${S.spl[k]}`,'#ffd34a');if(isA&&S.spl[k]===1&&!S.slots.includes(k)){const i=S.slots.indexOf(null);if(i>=0){S.slots[i]=k;toast(`스킬 링 ${i+1}번에 끼웠어요`)}}recompute()}
 else if(a==='spreset'){const c=spResetCost();if(S.gold<c){toast(goldMsg(c),'#ffb3b3');return}S.gold-=c;let n=0;for(const x in S.spl){if(AS[x]&&AS[x].b){n+=Math.max(0,S.spl[x]-1);S.spl[x]=1;continue}n+=S.spl[x]}S.spl=Object.fromEntries(Object.entries(S.spl).filter(([x])=>AS[x]&&AS[x].b));S.sp=(S.sp||0)+n;S.slots=S.slots.map(x=>x&&asLearned(x)?x:null);toast(`포인트 ${n}점을 돌려받았어요`);recompute()}
 save();hud();openP('skill')},true);

const TA_SRC={"t1": "./legacy/art/t1.webp", "t11": "./legacy/art/t11.webp", "t21": "./legacy/art/t21.webp", "t31": "./legacy/art/t31.webp", "t41": "./legacy/art/t41.webp", "t51": "./legacy/art/t51.webp", "t61": "./legacy/art/t61.webp", "t71": "./legacy/art/t71.webp", "t81": "./legacy/art/t81.webp", "t91": "./legacy/art/t91.webp", "nat": "./legacy/art/nat.webp"};
const TA_MAP={"t1":{"tb1_0":[0,0,161,170],"tb1_3":[163,0,168,170],"tb1_4":[333,0,143,170],"tb1_6":[478,0,98,170],"tb2_0":[578,0,152,170],"tb2_1":[732,0,164,170],"tb2_2":[898,0,162,170],"tb2_3":[1062,0,169,170],"tb2_4":[1233,0,153,170],"tb2_5":[1388,0,133,170],"tb2_6":[1523,0,86,170],"tb3_0":[1611,0,155,170],"tb3_1":[1768,0,155,170],"tb3_3":[0,172,164,170],"tb3_4":[166,172,165,170],"tb3_6":[333,172,95,170],"tb4_0":[430,172,154,170],"tb4_3":[586,172,136,170],"tb4_4":[724,172,152,170],"tb4_6":[878,172,95,170],"tb5_0":[975,172,155,170],"tb5_1":[1132,172,160,170],"tb5_2":[1294,172,168,170],"tb5_4":[1464,172,119,170],"tb5_6":[1585,172,82,170],"tb6_3":[1669,172,157,170],"tb6_4":[1828,172,131,170],"tb6_6":[0,344,86,170],"tb7_0":[88,344,153,170],"tb7_4":[243,344,160,170],"tb7_6":[405,344,68,170],"tb8_0":[475,344,161,170],"tb8_1":[638,344,167,170],"tb8_3":[807,344,143,170],"tb8_4":[952,344,158,170],"tb8_6":[1112,344,68,170],"tb9_0":[1182,344,152,170],"tb9_1":[1336,344,163,170],"tb9_3":[1501,344,91,170],"tb9_4":[1594,344,127,170],"tb9_6":[1723,344,91,170],"tb10_0":[1816,344,154,170],"tb10_1":[0,516,152,170],"tb10_2":[154,516,157,170],"tb10_3":[313,516,139,170],"tb10_4":[454,516,151,170],"tb10_6":[607,516,119,170],"tb7_3":[728,516,170,168],"tb7_2":[900,516,170,167],"tb4_2":[1072,516,170,166],"tb1_1":[1244,516,170,165],"tb10_5":[1416,516,139,165],"tb6_0":[1557,516,170,163],"tb7_1":[1729,516,170,163],"tb9_2":[0,688,170,163],"tb3_2":[172,688,170,160],"tb6_5":[344,688,163,159],"tb3_5":[509,688,170,158],"tb5_3":[681,688,170,157],"tb1_2":[853,688,170,156],"tb4_1":[1025,688,170,154],"tb8_2":[1197,688,170,153],"tb6_1":[1369,688,170,152],"tb7_5":[1541,688,170,148],"tb8_5":[1713,688,170,146],"tb6_7":[0,853,168,145],"tb6_2":[170,853,170,140],"tb4_5":[342,853,170,139],"tb3_7":[514,853,170,136],"tb8_7":[686,853,170,136],"tb7_7":[858,853,170,134],"tb5_7":[1030,853,170,133],"tb5_5":[1202,853,169,130],"tb2_7":[1373,853,170,128],"tb4_7":[1545,853,170,126],"tb1_5":[1717,853,170,123],"tb9_7":[0,1000,170,122],"tb9_5":[172,1000,130,121],"tb1_7":[304,1000,170,117],"tb10_7":[476,1000,170,105]},"t11":{"tb11_0":[0,0,148,170],"tb11_1":[150,0,170,170],"tb11_2":[322,0,170,170],"tb11_3":[494,0,117,170],"tb11_4":[613,0,168,170],"tb11_6":[783,0,67,170],"tb12_0":[852,0,162,170],"tb12_3":[1016,0,104,170],"tb12_4":[1122,0,169,170],"tb12_6":[1293,0,90,170],"tb13_0":[1385,0,158,170],"tb13_1":[1545,0,168,170],"tb13_3":[1715,0,163,170],"tb13_4":[1880,0,150,170],"tb13_6":[0,172,94,170],"tb14_0":[96,172,154,170],"tb14_1":[252,172,170,170],"tb14_3":[424,172,141,170],"tb14_4":[567,172,160,170],"tb14_6":[729,172,70,170],"tb15_0":[801,172,161,170],"tb15_1":[964,172,159,170],"tb15_3":[1125,172,158,170],"tb15_4":[1285,172,159,170],"tb15_5":[1446,172,160,170],"tb15_6":[1608,172,83,170],"tb16_0":[1693,172,165,170],"tb16_1":[1860,172,167,170],"tb16_3":[0,344,169,170],"tb16_4":[171,344,168,170],"tb16_6":[341,344,88,170],"tb17_0":[431,344,161,170],"tb17_1":[594,344,159,170],"tb17_2":[755,344,157,170],"tb17_3":[914,344,166,170],"tb17_4":[1082,344,168,170],"tb17_6":[1252,344,60,170],"tb18_0":[1314,344,161,170],"tb18_1":[1477,344,152,170],"tb18_2":[1631,344,160,170],"tb18_3":[1793,344,164,170],"tb18_4":[0,516,165,170],"tb18_6":[167,516,94,170],"tb19_0":[263,516,150,170],"tb19_1":[415,516,141,170],"tb19_2":[558,516,163,170],"tb19_3":[723,516,145,170],"tb19_4":[870,516,159,170],"tb19_6":[1031,516,77,170],"tb20_0":[1110,516,161,170],"tb20_1":[1273,516,150,170],"tb20_4":[1425,516,168,170],"tb20_6":[1595,516,80,170],"tb15_2":[1677,516,170,167],"tb14_2":[1849,516,170,166],"tb13_2":[0,688,170,165],"tb20_2":[172,688,170,165],"tb20_3":[344,688,170,165],"tb20_5":[516,688,170,163],"tb12_1":[688,688,170,161],"tb12_2":[860,688,170,153],"tb16_2":[1032,688,170,152],"tb11_5":[1204,688,144,150],"tb19_7":[1350,688,170,148],"tb18_7":[1522,688,170,146],"tb19_5":[1694,688,170,145],"tb14_5":[1866,688,146,142],"tb13_5":[0,855,162,140],"tb15_7":[164,855,170,140],"tb20_7":[336,855,170,139],"tb18_5":[508,855,170,137],"tb12_5":[680,855,170,133],"tb12_7":[852,855,170,132],"tb14_7":[1024,855,170,132],"tb11_7":[1196,855,170,131],"tb17_7":[1368,855,170,131],"tb13_7":[1540,855,170,126],"tb16_7":[1712,855,170,126],"tb17_5":[0,997,170,124],"tb16_5":[172,997,170,120]},"t21":{"tb21_0":[0,0,155,170],"tb21_1":[157,0,168,170],"tb21_3":[327,0,152,170],"tb21_4":[481,0,152,170],"tb21_6":[635,0,53,170],"tb22_0":[690,0,156,170],"tb22_1":[848,0,168,170],"tb22_2":[1018,0,167,170],"tb22_3":[1187,0,130,170],"tb22_4":[1319,0,147,170],"tb22_6":[1468,0,91,170],"tb23_0":[1561,0,158,170],"tb23_1":[1721,0,170,170],"tb23_4":[0,172,154,170],"tb23_6":[156,172,70,170],"tb24_0":[228,172,161,170],"tb24_2":[391,172,170,170],"tb24_3":[563,172,163,170],"tb24_4":[728,172,163,170],"tb24_6":[893,172,75,170],"tb25_0":[970,172,168,170],"tb25_2":[1140,172,168,170],"tb25_4":[1310,172,147,170],"tb25_5":[1459,172,112,170],"tb25_6":[1573,172,78,170],"tb26_0":[1653,172,148,170],"tb26_1":[1803,172,157,170],"tb26_3":[0,344,143,170],"tb26_4":[145,344,153,170],"tb26_6":[300,344,85,170],"tb27_0":[387,344,155,170],"tb27_1":[544,344,153,170],"tb27_3":[699,344,142,170],"tb27_4":[843,344,157,170],"tb27_6":[1002,344,60,170],"tb28_0":[1064,344,143,170],"tb28_1":[1209,344,157,170],"tb28_2":[1368,344,152,170],"tb28_3":[1522,344,93,170],"tb28_4":[1617,344,150,170],"tb28_6":[1769,344,82,170],"tb29_0":[1853,344,154,170],"tb29_1":[0,516,146,170],"tb29_2":[148,516,166,170],"tb29_3":[316,516,162,170],"tb29_4":[480,516,158,170],"tb29_5":[640,516,152,170],"tb29_6":[794,516,81,170],"tb30_0":[877,516,156,170],"tb30_1":[1035,516,158,170],"tb30_4":[1195,516,165,170],"tb30_5":[1362,516,75,170],"tb30_6":[1439,516,84,170],"tb25_3":[1525,516,170,169],"tb30_2":[1697,516,170,166],"tb26_2":[1869,516,170,165],"tb24_5":[0,688,147,163],"tb25_1":[149,688,170,163],"tb27_2":[321,688,170,162],"tb30_3":[493,688,170,162],"tb21_2":[665,688,170,161],"tb24_1":[837,688,170,161],"tb28_5":[1009,688,132,160],"tb23_3":[1143,688,170,159],"tb26_5":[1315,688,170,158],"tb23_2":[1487,688,170,157],"tb27_5":[1659,688,115,156],"tb23_5":[1776,688,153,155],"tb22_5":[0,853,137,153],"tb29_7":[139,853,170,152],"tb21_7":[311,853,170,145],"tb22_7":[483,853,170,144],"tb26_7":[655,853,170,142],"tb23_7":[827,853,170,140],"tb28_7":[999,853,167,139],"tb25_7":[1168,853,170,138],"tb27_7":[1340,853,170,138],"tb21_5":[1512,853,120,136],"tb24_7":[1634,853,170,134],"tb30_7":[1806,853,170,129]},"t31":{"tb31_0":[0,0,147,170],"tb31_1":[149,0,146,170],"tb31_3":[297,0,154,170],"tb31_4":[453,0,156,170],"tb31_6":[611,0,96,170],"tb32_0":[709,0,145,170],"tb32_1":[856,0,169,170],"tb32_4":[1027,0,150,170],"tb32_6":[1179,0,100,170],"tb33_0":[1281,0,152,170],"tb33_1":[1435,0,156,170],"tb33_2":[1593,0,169,170],"tb33_3":[1764,0,165,170],"tb33_4":[0,172,161,170],"tb33_6":[163,172,89,170],"tb34_4":[254,172,161,170],"tb34_6":[417,172,61,170],"tb35_0":[480,172,156,170],"tb35_1":[638,172,151,170],"tb35_3":[791,172,135,170],"tb35_4":[928,172,156,170],"tb35_5":[1086,172,158,170],"tb35_6":[1246,172,93,170],"tb36_0":[1341,172,148,170],"tb36_1":[1491,172,163,170],"tb36_3":[1656,172,136,170],"tb36_4":[1794,172,157,170],"tb36_6":[1953,172,91,170],"tb37_0":[0,344,161,170],"tb37_3":[163,344,157,170],"tb37_4":[322,344,165,170],"tb37_6":[489,344,125,170],"tb38_0":[616,344,160,170],"tb38_4":[778,344,161,170],"tb38_6":[941,344,97,170],"tb39_0":[1040,344,151,170],"tb39_1":[1193,344,135,170],"tb39_2":[1330,344,168,170],"tb39_3":[1500,344,144,170],"tb39_4":[1646,344,157,170],"tb39_5":[1805,344,165,170],"tb39_6":[1972,344,74,170],"tb40_0":[0,516,160,170],"tb40_1":[162,516,161,170],"tb40_2":[325,516,155,170],"tb40_3":[482,516,94,170],"tb40_4":[578,516,160,170],"tb40_6":[740,516,77,170],"tb32_5":[819,516,170,169],"tb34_0":[991,516,170,168],"tb34_3":[1163,516,170,168],"tb38_1":[1335,516,170,167],"tb34_1":[1507,516,170,166],"tb38_2":[1679,516,170,166],"tb31_2":[1851,516,170,165],"tb32_2":[0,688,170,165],"tb34_2":[172,688,170,165],"tb36_2":[344,688,170,165],"tb37_2":[516,688,170,164],"tb38_3":[688,688,170,163],"tb35_2":[860,688,170,160],"tb37_1":[1032,688,170,160],"tb33_5":[1204,688,170,157],"tb37_5":[1376,688,170,157],"tb32_3":[1548,688,170,155],"tb31_5":[1720,688,164,152],"tb38_5":[0,855,170,148],"tb37_7":[172,855,170,144],"tb35_7":[344,855,170,143],"tb40_5":[516,855,170,143],"tb34_5":[688,855,143,142],"tb33_7":[833,855,170,141],"tb32_7":[1005,855,170,139],"tb36_5":[1177,855,155,135],"tb39_7":[1334,855,170,130],"tb31_7":[1506,855,170,129],"tb40_7":[1678,855,168,125],"tb38_7":[1848,855,170,124],"tb34_7":[0,1005,170,121],"tb36_7":[172,1005,170,121]},"t41":{"tb41_0":[0,0,161,170],"tb41_1":[163,0,163,170],"tb41_2":[328,0,152,170],"tb41_4":[482,0,146,170],"tb41_5":[630,0,146,170],"tb41_6":[778,0,103,170],"tb42_0":[883,0,164,170],"tb42_1":[1049,0,156,170],"tb42_3":[1207,0,134,170],"tb42_4":[1343,0,160,170],"tb42_5":[1505,0,154,170],"tb42_6":[1661,0,85,170],"tb43_0":[1748,0,156,170],"tb43_1":[0,172,162,170],"tb43_2":[164,172,168,170],"tb43_3":[334,172,163,170],"tb43_4":[499,172,160,170],"tb43_5":[661,172,146,170],"tb43_6":[809,172,65,170],"tb44_0":[876,172,149,170],"tb44_1":[1027,172,157,170],"tb44_3":[1186,172,149,170],"tb44_4":[1337,172,158,170],"tb44_6":[1497,172,66,170],"tb45_0":[1565,172,148,170],"tb45_1":[1715,172,158,170],"tb45_3":[1875,172,140,170],"tb45_4":[0,344,154,170],"tb45_6":[156,344,75,170],"tb46_0":[233,344,143,170],"tb46_1":[378,344,159,170],"tb46_2":[539,344,159,170],"tb46_3":[700,344,163,170],"tb46_4":[865,344,148,170],"tb46_5":[1015,344,126,170],"tb46_6":[1143,344,135,170],"tb46_7":[1280,344,152,170],"tb47_0":[1434,344,154,170],"tb47_2":[1590,344,158,170],"tb47_3":[1750,344,162,170],"tb47_4":[0,516,157,170],"tb47_6":[159,516,57,170],"tb48_0":[218,516,158,170],"tb48_1":[378,516,123,170],"tb48_4":[503,516,168,170],"tb48_6":[673,516,100,170],"tb49_0":[775,516,161,170],"tb49_1":[938,516,166,170],"tb49_2":[1106,516,170,170],"tb49_3":[1278,516,168,170],"tb49_4":[1448,516,166,170],"tb49_5":[1616,516,132,170],"tb49_6":[1750,516,84,170],"tb50_0":[1836,516,153,170],"tb50_3":[0,688,87,170],"tb50_4":[89,688,159,170],"tb50_6":[250,688,95,170],"tb47_1":[347,688,170,168],"tb48_2":[519,688,170,167],"tb50_1":[691,688,170,167],"tb47_7":[863,688,170,166],"tb50_5":[1035,688,151,166],"tb41_3":[1188,688,170,165],"tb42_2":[1360,688,170,165],"tb48_5":[1532,688,153,165],"tb44_5":[1687,688,141,163],"tb45_5":[1830,688,142,163],"tb45_2":[0,860,170,161],"tb44_2":[172,860,170,160],"tb50_2":[344,860,170,159],"tb48_3":[516,860,170,158],"tb41_7":[688,860,170,157],"tb45_7":[860,860,165,152],"tb42_7":[1027,860,170,151],"tb47_5":[1199,860,170,147],"tb50_7":[1371,860,168,146],"tb49_7":[1541,860,166,136],"tb43_7":[1709,860,170,135],"tb48_7":[0,1023,170,130],"tb44_7":[172,1023,170,129]},"t51":{"tb51_0":[0,0,164,170],"tb51_4":[166,0,163,170],"tb51_6":[331,0,80,170],"tb52_0":[413,0,142,170],"tb52_1":[557,0,161,170],"tb52_4":[720,0,148,170],"tb52_5":[870,0,127,170],"tb52_6":[999,0,96,170],"tb53_3":[1097,0,149,170],"tb53_4":[1248,0,145,170],"tb54_0":[1395,0,163,170],"tb54_1":[1560,0,163,170],"tb54_3":[1725,0,160,170],"tb54_4":[1887,0,155,170],"tb54_6":[0,172,104,170],"tb55_0":[106,172,152,170],"tb55_2":[260,172,161,170],"tb55_3":[423,172,165,170],"tb55_4":[590,172,161,170],"tb55_6":[753,172,81,170],"tb56_0":[836,172,160,170],"tb56_1":[998,172,167,170],"tb56_3":[1167,172,146,170],"tb56_4":[1315,172,159,170],"tb56_6":[1476,172,81,170],"tb57_0":[1559,172,159,170],"tb57_2":[1720,172,167,170],"tb57_3":[1889,172,140,170],"tb57_4":[0,344,154,170],"tb57_6":[156,344,103,170],"tb58_0":[261,344,154,170],"tb58_1":[417,344,156,170],"tb58_2":[575,344,151,170],"tb58_3":[728,344,163,170],"tb58_4":[893,344,155,170],"tb58_6":[1050,344,86,170],"tb59_0":[1138,344,168,170],"tb59_4":[1308,344,154,170],"tb59_6":[1464,344,75,170],"tb60_0":[1541,344,154,170],"tb60_2":[1697,344,165,170],"tb60_3":[1864,344,95,170],"tb60_4":[0,516,151,170],"tb60_6":[153,516,73,170],"tb60_1":[228,516,170,169],"tb55_1":[400,516,170,168],"tb51_3":[572,516,170,167],"tb51_5":[744,516,170,167],"tb51_1":[916,516,170,166],"tb52_2":[1088,516,170,166],"tb53_6":[1260,516,170,166],"tb59_2":[1432,516,170,163],"tb54_2":[1604,516,170,160],"tb56_2":[1776,516,170,160],"tb52_3":[0,688,170,159],"tb59_1":[172,688,170,157],"tb57_1":[344,688,170,154],"tb51_2":[516,688,170,153],"tb53_0":[688,688,170,153],"tb55_5":[860,688,141,153],"tb56_5":[1003,688,140,153],"tb57_5":[1145,688,143,152],"tb59_7":[1290,688,161,152],"tb59_3":[1453,688,170,151],"tb53_1":[1625,688,170,150],"tb57_7":[1797,688,170,148],"tb53_5":[0,849,170,146],"tb59_5":[172,849,149,145],"tb52_7":[323,849,170,143],"tb54_5":[495,849,170,143],"tb53_2":[667,849,170,142],"tb54_7":[839,849,170,140],"tb55_7":[1011,849,168,140],"tb51_7":[1181,849,170,132],"tb58_5":[1353,849,139,132],"tb58_7":[1494,849,163,132],"tb56_7":[1659,849,170,130],"tb60_7":[1831,849,151,130],"tb60_5":[0,997,151,121],"tb53_7":[153,997,170,105]},"t61":{"tb61_0":[0,0,156,170],"tb61_1":[158,0,153,170],"tb61_3":[313,0,164,170],"tb61_4":[479,0,159,170],"tb61_6":[640,0,62,170],"tb62_0":[704,0,162,170],"tb62_1":[868,0,156,170],"tb62_3":[1026,0,118,170],"tb62_4":[1146,0,163,170],"tb62_6":[1311,0,87,170],"tb63_0":[1400,0,157,170],"tb63_1":[1559,0,151,170],"tb63_2":[1712,0,152,170],"tb63_3":[1866,0,160,170],"tb63_4":[0,172,163,170],"tb63_5":[165,172,128,170],"tb63_6":[295,172,68,170],"tb64_0":[365,172,157,170],"tb64_1":[524,172,157,170],"tb64_3":[683,172,159,170],"tb64_4":[844,172,161,170],"tb64_6":[1007,172,88,170],"tb65_0":[1097,172,157,170],"tb65_3":[1256,172,137,170],"tb65_4":[1395,172,154,170],"tb65_5":[1551,172,132,170],"tb65_6":[1685,172,74,170],"tb66_0":[1761,172,149,170],"tb66_2":[0,344,156,170],"tb66_3":[158,344,133,170],"tb66_4":[293,344,158,170],"tb66_6":[453,344,85,170],"tb67_0":[540,344,154,170],"tb67_4":[696,344,165,170],"tb67_6":[863,344,64,170],"tb68_0":[929,344,152,170],"tb68_1":[1083,344,162,170],"tb68_3":[1247,344,161,170],"tb68_4":[1410,344,156,170],"tb68_6":[1568,344,123,170],"tb69_0":[1693,344,155,170],"tb69_1":[1850,344,164,170],"tb69_3":[0,516,161,170],"tb69_4":[163,516,152,170],"tb69_6":[317,516,72,170],"tb70_0":[391,516,162,170],"tb70_1":[555,516,160,170],"tb70_2":[717,516,162,170],"tb70_3":[881,516,113,170],"tb70_4":[996,516,160,170],"tb70_6":[1158,516,53,170],"tb65_1":[1213,516,170,169],"tb67_2":[1385,516,170,169],"tb61_2":[1557,516,170,168],"tb69_2":[1729,516,170,168],"tb62_2":[0,688,170,167],"tb66_5":[172,688,128,167],"tb67_1":[302,688,170,166],"tb64_2":[474,688,170,165],"tb65_2":[646,688,170,164],"tb68_2":[818,688,170,164],"tb67_5":[990,688,166,161],"tb69_5":[1158,688,163,158],"tb67_3":[1323,688,170,157],"tb68_5":[1495,688,148,157],"tb70_5":[1645,688,145,154],"tb61_5":[1792,688,139,153],"tb66_1":[0,857,170,152],"tb62_5":[172,857,156,151],"tb63_7":[330,857,170,149],"tb69_7":[502,857,170,143],"tb64_7":[674,857,170,141],"tb70_7":[846,857,165,138],"tb66_7":[1013,857,170,133],"tb67_7":[1185,857,170,131],"tb65_7":[1357,857,165,130],"tb68_7":[1524,857,170,127],"tb64_5":[1696,857,141,126],"tb62_7":[1839,857,149,124],"tb61_7":[0,1011,170,123]},"t71":{"tb71_0":[0,0,159,170],"tb71_2":[161,0,154,170],"tb71_3":[317,0,169,170],"tb71_4":[488,0,154,170],"tb71_6":[644,0,56,170],"tb72_0":[702,0,158,170],"tb72_2":[862,0,164,170],"tb72_3":[1028,0,163,170],"tb72_4":[1193,0,162,170],"tb72_6":[1357,0,89,170],"tb73_0":[1448,0,157,170],"tb73_4":[1607,0,161,170],"tb73_5":[1770,0,168,170],"tb73_6":[1940,0,104,170],"tb74_0":[0,172,152,170],"tb74_1":[154,172,167,170],"tb74_3":[323,172,141,170],"tb74_4":[466,172,162,170],"tb74_6":[630,172,103,170],"tb75_0":[735,172,153,170],"tb75_1":[890,172,159,170],"tb75_3":[1051,172,160,170],"tb75_4":[1213,172,162,170],"tb75_6":[1377,172,64,170],"tb76_0":[1443,172,145,170],"tb76_2":[1590,172,163,170],"tb76_4":[1755,172,161,170],"tb76_6":[1918,172,62,170],"tb77_0":[0,344,162,170],"tb77_1":[164,344,164,170],"tb77_3":[330,344,158,170],"tb77_4":[490,344,163,170],"tb77_6":[655,344,85,170],"tb78_0":[742,344,158,170],"tb78_1":[902,344,161,170],"tb78_2":[1065,344,170,170],"tb78_3":[1237,344,168,170],"tb78_4":[1407,344,168,170],"tb78_5":[1577,344,145,170],"tb78_6":[1724,344,78,170],"tb79_0":[1804,344,160,170],"tb79_1":[0,516,148,170],"tb79_3":[150,516,133,170],"tb79_4":[285,516,162,170],"tb79_6":[449,516,90,170],"tb79_7":[541,516,121,170],"tb80_0":[664,516,157,170],"tb80_1":[823,516,159,170],"tb80_2":[984,516,166,170],"tb80_3":[1152,516,101,170],"tb80_4":[1255,516,158,170],"tb80_6":[1415,516,101,170],"tb80_7":[1518,516,134,170],"tb72_1":[1654,516,170,168],"tb75_2":[1826,516,170,167],"tb75_5":[0,688,154,166],"tb77_2":[156,688,170,166],"tb73_2":[328,688,170,163],"tb74_2":[500,688,170,162],"tb77_5":[672,688,140,160],"tb73_3":[814,688,170,158],"tb73_1":[986,688,170,156],"tb71_5":[1158,688,148,155],"tb79_2":[1308,688,170,154],"tb76_1":[1480,688,170,152],"tb71_1":[1652,688,170,150],"tb76_3":[1824,688,170,150],"tb80_5":[0,856,158,143],"tb71_7":[160,856,170,137],"tb75_7":[332,856,170,137],"tb76_5":[504,856,170,137],"tb78_7":[676,856,170,136],"tb76_7":[848,856,170,134],"tb73_7":[1020,856,170,133],"tb79_5":[1192,856,170,130],"tb74_7":[1364,856,157,129],"tb72_7":[1523,856,170,124],"tb77_7":[1695,856,170,124],"tb74_5":[1867,856,152,116],"tb72_5":[0,1001,166,108]},"t81":{"tb81_0":[0,0,156,170],"tb81_1":[158,0,165,170],"tb81_3":[325,0,165,170],"tb81_4":[492,0,161,170],"tb81_6":[655,0,62,170],"tb82_0":[719,0,154,170],"tb82_1":[875,0,160,170],"tb82_2":[1037,0,159,170],"tb82_3":[1198,0,166,170],"tb82_4":[1366,0,131,170],"tb82_6":[1499,0,89,170],"tb83_0":[1590,0,152,170],"tb83_1":[1744,0,165,170],"tb83_2":[0,172,160,170],"tb83_4":[162,172,155,170],"tb83_5":[319,172,124,170],"tb83_6":[445,172,74,170],"tb84_0":[521,172,160,170],"tb84_2":[683,172,170,170],"tb84_3":[855,172,160,170],"tb84_4":[1017,172,155,170],"tb84_6":[1174,172,82,170],"tb85_0":[1258,172,154,170],"tb85_3":[1414,172,140,170],"tb85_4":[1556,172,152,170],"tb85_6":[1710,172,71,170],"tb86_0":[1783,172,158,170],"tb86_1":[0,344,158,170],"tb86_2":[160,344,163,170],"tb86_3":[325,344,142,170],"tb86_4":[469,344,160,170],"tb86_6":[631,344,82,170],"tb87_0":[715,344,164,170],"tb87_1":[881,344,129,170],"tb87_2":[1012,344,165,170],"tb87_3":[1179,344,160,170],"tb87_4":[1341,344,160,170],"tb87_6":[1503,344,77,170],"tb88_0":[1582,344,146,170],"tb88_1":[1730,344,158,170],"tb88_2":[0,516,169,170],"tb88_3":[171,516,159,170],"tb88_4":[332,516,159,170],"tb88_5":[493,516,169,170],"tb88_6":[664,516,69,170],"tb89_0":[735,516,153,170],"tb89_3":[890,516,122,170],"tb89_4":[1014,516,156,170],"tb89_6":[1172,516,92,170],"tb90_0":[1266,516,162,170],"tb90_3":[1430,516,118,170],"tb90_4":[1550,516,163,170],"tb90_6":[1715,516,61,170],"tb87_5":[1778,516,161,169],"tb89_1":[0,688,170,169],"tb89_2":[172,688,170,169],"tb85_1":[344,688,170,168],"tb90_1":[516,688,170,168],"tb83_3":[688,688,170,166],"tb90_2":[860,688,170,166],"tb84_1":[1032,688,170,164],"tb86_5":[1204,688,117,164],"tb85_2":[1323,688,170,163],"tb81_2":[1495,688,170,158],"tb85_7":[1667,688,167,151],"tb89_5":[1836,688,148,147],"tb90_5":[0,859,170,146],"tb89_7":[172,859,170,143],"tb82_5":[344,859,114,139],"tb83_7":[460,859,170,139],"tb85_5":[632,859,156,137],"tb81_7":[790,859,170,136],"tb84_7":[962,859,148,135],"tb81_5":[1112,859,170,134],"tb90_7":[1284,859,170,132],"tb87_7":[1456,859,170,131],"tb88_7":[1628,859,170,129],"tb82_7":[1800,859,125,121],"tb84_5":[0,1007,170,117],"tb86_7":[172,1007,149,111]},"t91":{"tb91_0":[0,0,149,170],"tb91_1":[151,0,164,170],"tb91_2":[317,0,159,170],"tb91_3":[478,0,116,170],"tb91_4":[596,0,149,170],"tb91_5":[747,0,154,170],"tb91_6":[903,0,73,170],"tb92_0":[978,0,163,170],"tb92_3":[1143,0,169,170],"tb92_4":[1314,0,162,170],"tb92_6":[1478,0,77,170],"tb93_0":[1557,0,157,170],"tb93_1":[1716,0,162,170],"tb93_3":[1880,0,129,170],"tb93_4":[0,172,155,170],"tb93_6":[157,172,76,170],"tb94_0":[235,172,156,170],"tb94_1":[393,172,156,170],"tb94_2":[551,172,165,170],"tb94_3":[718,172,138,170],"tb94_4":[858,172,152,170],"tb94_6":[1012,172,75,170],"tb95_0":[1089,172,155,170],"tb95_2":[1246,172,155,170],"tb95_3":[1403,172,165,170],"tb95_4":[1570,172,157,170],"tb95_6":[1729,172,100,170],"tb96_0":[1831,172,159,170],"tb96_1":[0,344,164,170],"tb96_2":[166,344,165,170],"tb96_3":[333,344,142,170],"tb96_4":[477,344,150,170],"tb96_6":[629,344,91,170],"tb97_0":[722,344,158,170],"tb97_1":[882,344,168,170],"tb97_3":[1052,344,143,170],"tb97_4":[1197,344,156,170],"tb97_6":[1355,344,83,170],"tb98_0":[1440,344,152,170],"tb98_1":[1594,344,165,170],"tb98_2":[1761,344,162,170],"tb98_3":[0,516,165,170],"tb98_4":[167,516,152,170],"tb98_6":[321,516,68,170],"tb99_0":[391,516,154,170],"tb99_1":[547,516,154,170],"tb99_2":[703,516,165,170],"tb99_3":[870,516,167,170],"tb99_4":[1039,516,157,170],"tb99_6":[1198,516,117,170],"tb100_0":[1317,516,158,170],"tb100_2":[1477,516,165,170],"tb100_4":[1644,516,155,170],"tb100_6":[1801,516,61,170],"tb101_0":[1864,516,162,170],"tb101_1":[0,688,153,170],"tb101_2":[155,688,169,170],"tb101_3":[326,688,149,170],"tb101_4":[477,688,160,170],"tb101_6":[639,688,65,170],"tb92_1":[706,688,170,169],"tb96_5":[878,688,148,169],"tb100_1":[1028,688,170,169],"tb100_3":[1200,688,170,165],"tb92_2":[1372,688,170,163],"tb97_2":[1544,688,170,162],"tb94_5":[1716,688,143,158],"tb95_1":[1861,688,170,157],"tb95_5":[0,860,170,157],"tb99_5":[172,860,96,156],"tb101_5":[270,860,137,155],"tb92_5":[409,860,127,153],"tb93_2":[538,860,170,153],"tb100_7":[710,860,170,151],"tb97_5":[882,860,146,150],"tb91_7":[1030,860,170,149],"tb100_5":[1202,860,170,142],"tb99_7":[1374,860,160,141],"tb92_7":[1536,860,170,140],"tb94_7":[1708,860,163,138],"tb95_7":[1873,860,170,137],"tb97_7":[0,1019,170,136],"tb93_5":[172,1019,155,134],"tb98_7":[329,1019,170,134],"tb96_7":[501,1019,170,132],"tb101_7":[673,1019,170,132],"tb98_5":[845,1019,161,130],"tb93_7":[1008,1019,169,123]},"nat":{"na_0":[0,0,230,150],"na_1":[232,0,230,167],"na_2":[464,0,230,150],"na_3":[696,0,230,165],"na_4":[928,0,201,230],"na_5":[1131,0,149,230],"na_6":[1282,0,191,161],"na_7":[1475,0,230,159],"nb_0":[1707,0,230,199],"nb_1":[0,232,230,192],"nb_2":[232,232,151,230],"nb_3":[385,232,230,175],"nb_4":[617,232,176,230],"nb_5":[795,232,230,147],"nb_6":[1027,232,230,176],"nb_7":[1259,232,230,179]}};

/* ================= 층마다 다른 마을 그림 · 필드 자연물 · 필드 보스 둥지 =================
   - 마을 그림은 10층 묶음 아틀라스로 나눠, 그 층에 들어갈 때 불러온다(처음 화면이 무겁지 않게).
   - 필드 자연물(연못·나무·바위·둥지 등)은 시작할 때 한 번 불러온다.
   - 그림이 아직 안 왔으면 예전 그림(fb)으로 그린다. */
const TLZ={};let TLZN=20;
function lazyAtlas(id){const src=(typeof TA_SRC!=='undefined'&&TA_SRC[id]),map=typeof TA_MAP!=='undefined'&&TA_MAP[id];if(!src||!map||TLZ[id])return;const idx=TLZN++;TLZ[id]={idx,ok:false};if(typeof Image==='undefined')return;
 const im=new Image();im.onload=()=>{ART.imgs[idx]=im;for(const k in map){const r=map[k];ART.map[k]=[r[0],r[1],r[2],r[3],idx]}TLZ[id].ok=true;texCache=null};im.onerror=()=>{};im.src=src}
function atlasBand(f){return f<=10?1:Math.floor((f-1)/10)*10+1}
lazyAtlas('nat');
{const _sw=setWorld;setWorld=function(i){_sw(i);const z=ZONES[i];if(z&&z.fl)lazyAtlas('t'+atlasBand(z.fl))}}
/* 그림 키가 있으면 그것으로, 없으면 대체 그림으로 */
const TBH=[150,140,160,190,125,52,72,64];
function drawTB(d,z){const k=d.k;if(!ART.ok||!ART.map[k])return false;const x=d.px,y=d.py,h=d.h;const r=ART.map[k];
 cx.globalAlpha=.5;shadow(x+2,y-h*.04,Math.min(h,r[2]*h/r[3])*.42,h*.12);cx.globalAlpha=1;
 if(d.sway){const sw=Math.sin(now*1.3+d.v*9)*.012;cx.save();cx.translate(x,y);cx.transform(1,0,sw,1,0,0);spr(k,0,0,h,d.fl);cx.restore()}else spr(k,x,y,h,d.fl);return true}
{const _dd3=drawDecor;drawDecor=function(d,z){
 if(d.t==='tbs'){if(drawTB(d,z))return;if(d.fb){const o=Object.assign({roof:'#c96f4a',s:1},d,{t:d.fb});return _dd3(o,z)}return}
 /* 필드 자연물: 그림이 있으면 새 그림으로 */
 if(!z.dun&&ART.ok&&TLZ.nat&&TLZ.nat.ok){const alt={tree:d.v<.5?['na_4',140,1]:null,bush:d.v<.6?['na_6',58,0]:null,rock:d.v<.6?['na_7',52,0]:null}[d.t];
  if(alt&&ART.map[alt[0]]){drawTB({k:alt[0],px:d.px,py:d.py,h:alt[1]*(d.s||1),sway:alt[2],v:d.v,fl:d.v>.25&&d.v<.5},z);return}
  if(d.t==='pond'&&ART.map['na_'+(d.v<.33?0:d.v<.66?1:3)]){drawTB({k:'na_'+(d.v<.33?0:d.v<.66?1:3),px:d.px,py:d.py+30*(d.s||1),h:120*(d.s||1),v:d.v},z);return}}
 return _dd3(d,z)}}
/* 연못을 원 대신 그림으로: draw.js의 평면 연못 그리기를 건너뛴다 */
function pondArt(){return ART.ok&&TLZ.nat&&TLZ.nat.ok&&ART.map.na_0}
/* ---------- 마을 배치: 그 층 마을 그림 8장 ---------- */
{const _gm=genMap;genMap=function(i){_gm(i);const z=ZONES[i];if(WMAP||!z.fl)return;const f=z.fl,r=seeded(77+f*131);
 /* 예전 집·가게를 그 층 그림으로 바꾼다 */
 const slots=[['house',0,-210,-120],['house',1,215,-130],['shop',2,180,150],['house',0,-195,160]];
 decor=decor.filter(d=>!(d.t==='house'||d.t==='shop'));
 slots.forEach(([fb,ki,dx,dy],j)=>decor.push({t:'tbs',k:`tb${f}_${j===3?1:ki}`,fb,x:CX+dx,y:CY+dy,h:TBH[j===3?1:ki]*(j===3?.92:1),fl:j===3,v:r()}));
 decor.push({t:'tbs',k:`tb${f}_3`,fb:'fount',x:CX+20,y:CY-330,h:TBH[3],v:r()});
 for(let a=0;a<6;a++){const ang=a*1.047+.5,rr=300+r()*70;decor.push({t:'tbs',k:`tb${f}_4`,fb:'tree',x:CX+Math.cos(ang)*rr*1.25,y:CY+Math.sin(ang)*rr,h:TBH[4]*(.85+r()*.3),sway:1,v:r(),fl:r()<.5})}
 for(let a=0;a<8;a++){const ang=a*.785+.2;decor.push({t:'tbs',k:`tb${f}_5`,fb:'bush',x:CX+Math.cos(ang)*235,y:CY+Math.sin(ang)*205,h:TBH[5],v:r(),fl:r()<.5})}
 decor.push({t:'tbs',k:`tb${f}_6`,fb:'flower',x:CX-120,y:CY-250,h:TBH[6],v:r()},{t:'tbs',k:`tb${f}_6`,fb:'flower',x:CX+260,y:CY+40,h:TBH[6],v:r(),fl:1});
 decor.push({t:'tbs',k:`tb${f}_7`,fb:'rock',x:CX-280,y:CY+20,h:TBH[7],v:r()},{t:'tbs',k:`tb${f}_7`,fb:'rock',x:CX+90,y:CY+270,h:TBH[7],v:r(),fl:1});
 /* 필드 표지물: 우물·표지판·야영지·다리·쓰러진 통나무 */
 decor.push({t:'tbs',k:'nb_4',fb:'rock',x:CX-60,y:CY+330,h:96,v:r()});
 const gate=WPORT.find(p=>p.k==='dun');if(gate)decor.push({t:'tbs',k:'nb_2',fb:'torch',x:gate.x-160,y:gate.y+120,h:96,v:r()});
 for(let q=0;q<5;q++){const a=r()*6.283,d=900+r()*1600;const x=clamp(CX+Math.cos(a)*d,200,WS-200),y=clamp(CY+Math.sin(a)*d,200,WS-200);decor.push({t:'tbs',k:q<2?'nb_3':q<4?'nb_7':'nb_6',fb:'mush',x,y,h:q<2?92:q<4?70:60,v:r()})}
 /* 필드 보스 둥지: 마을에서 먼 곳 */
 const la=r()*6.283;FLAIR={x:clamp(CX+Math.cos(la)*2000,500,WS-500),y:clamp(CY+Math.sin(la)*2000,500,WS-500),t:0};decor.push({t:'tbs',k:f%2?'nb_0':'nb_1',fb:'camp',x:FLAIR.x,y:FLAIR.y+40,h:150,v:0,lair:1});
 for(const d of decor){d.px=PX(d.x,d.y);d.py=PY(d.x,d.y)}decor.sort((a,b)=>a.py-b.py)}}
/* ---------- 필드 보스: 둥지에 4분마다(또는 몬스터 28마리째) 등장 ---------- */
let FLAIR=null;const FBRESP=240;
{const _sp=spawnPos;spawnPos=function(boss){if(boss&&!WMAP&&FLAIR)return{x:FLAIR.x,y:FLAIR.y};return _sp(boss)}}
function lairTick(dt){if(WMAP||!FLAIR||!S)return;
 /* 12/31 요청 21번: 필드 보스를 둥지에서 멀리 끌고 가 도망치면, 둥지로 돌아가며 체력을 회복한다(꼼수 방지) */
 for(const m of mobs){if(m.dead||!m.boss)continue;const dl=Math.hypot(m.x-FLAIR.x,m.y-FLAIR.y),dp=Math.hypot(m.x-P.x,m.y-P.y);if(!m.home&&dl>1100&&dp>650){m.home=1;wtext(m.x,m.y,m.r*2.6,'둥지로 돌아가요','#ffd0a0',{sm:1})}
  if(m.home){const a=Math.atan2(FLAIR.y-m.y,FLAIR.x-m.x);m.x+=Math.cos(a)*m.spd*1.6*dt;m.y+=Math.sin(a)*m.spd*1.6*dt;m.hp=Math.min(m.mhp,m.hp+m.mhp*.06*dt);m.aggro=false;if(dl<160||dp<220){m.home=0;m.aggro=dp<220}}}const z=ZONES[S.zone];if(!z.fboss&&!z.fl)return;S.flt=S.flt||{};const k=S.zone;
 if(bossAlive){FLAIR.t=0;return}
 S.flt[k]=(S.flt[k]||0)+dt;if(S.flt[k]>=FBRESP){S.flt[k]=0;spawnMob(true);toast(`필드 보스 '${z.boss.n}'이(가) 둥지에 나타났어요! 지도에서 위치를 확인하세요`,'#ff9f7a')}}
function lairLeft(){if(!S||!S.flt)return FBRESP;return Math.max(0,FBRESP-(S.flt[S.zone]||0))}
{const _up3=update;update=function(dt){_up3(dt);if(P&&S)lairTick(dt)}}
/* 지도에 둥지 표시 */
{const _dwm=drawWorldMap;drawWorldMap=function(g,Wd,Hd,full){const o=_dwm(g,Wd,Hd,full);if(!WMAP&&FLAIR&&o){const [a,b]=mapPt(FLAIR.x,FLAIR.y,o.s,o.ox,o.oy);g.save();g.fillStyle=bossAlive?'#ff5a7a':'#ffb35c';g.strokeStyle='#000';g.lineWidth=1.5;g.beginPath();g.arc(a,b,full?8:4,0,7);g.fill();g.stroke();
  if(full){g.font='bold 13px sans-serif';g.textAlign='center';g.lineWidth=3;g.strokeStyle='rgba(0,0,0,.8)';const t=bossAlive?'필드 보스 출현 중!':`필드 보스 둥지 · ${Math.ceil(lairLeft()/60)}분 뒤`;g.strokeText(t,a,b-14);g.fillStyle='#ffd0a0';g.fillText(t,a,b-14)}g.restore()}return o}}

/* ================= 협동(친구와 함께) 준비: 전투·몬스터 상태 변화를 한곳의 사건 통로(NET)로 내보낸다 =================
   지금은 혼자 하기(solo)라 아무 데도 보내지 않는다. 나중에 서버가 생기면 NET.on(...)으로 받아
   방장(host)의 몬스터·보스 상태를 다른 사람에게 그대로 전하면 된다. */
const NET={mode:'solo',subs:{},seq:0,on(t,f){(this.subs[t]=this.subs[t]||[]).push(f)},emit(t,d){const L=this.subs[t];if(L)for(const f of L)try{f(d)}catch(e){}}};
{const _sm=spawnMob;spawnMob=function(boss,near){const o=_sm(boss,near);if(o){o.id=++NET.seq;NET.emit('mob:spawn',{id:o.id,t:o.t,x:o.x,y:o.y,boss:!!boss,hp:o.hp})}return o}}
{const _hm=hitMob;hitMob=function(m,mul,sk){const h0=m.hp;const r=_hm(m,mul,sk);if(m.hp!==h0)NET.emit('mob:hit',{id:m.id,hp:m.hp,dmg:h0-m.hp});return r}}
{const _ok=onKill;onKill=function(m){_ok(m);NET.emit('mob:kill',{id:m.id,t:m.t,boss:!!m.boss})}}
{const _ez2=enterZone;enterZone=function(i,at){_ez2(i,at);NET.emit('zone:enter',{zone:i,floor:ZONES[i].fl||1})}}

/* ================= 진짜 마을: 성벽·성문·길·광장·상점가·주민 =================
   - 마을 크기는 층마다 다르다(반지름 1150~1690, 예전 마을의 10~23배 넓이).
   - 큰길 네 갈래와 둘레길, 가운데 광장, 동쪽 큰길은 노점이 늘어선 상점가.
   - 마을 테마(재봉·항구·대장간…)에 따라 성벽 재질, 지붕·차양 색, 노점 물건, 소품, 주민이 달라진다.
   - 1층은 이야기 속 네 사람(루네·도르나·미루·카엘)이 그대로 있고, 2층부터는 마을마다 다른 사람이 같은 일을 맡는다. */
let TOWN=null,TG=null;const TGC=25;
function TWR(){return TOWN&&!WMAP?TOWN.R:200}
const TTH={
 cloth:{wall:'stone',wc:'#cfc3ae',roof:'#c0587a',aw:['#e07aa0','#fff1f6'],goods:'cloth',props:['loom','rack','rack','barrel'],o:{runa:'s',dorna:'s',miru:'r',kael:'p'},
  roles:{runa:'별샘지기',dorna:'재단 명인',miru:'염료상',kael:'경비대장'},folk:[['실 잣는 할머니','s'],['염색공','r'],['옷감 상인','s'],['견습 재봉사','c'],['모자 장수','s'],['양치기','l']],
  hi:{runa:'실타래처럼 엉킨 별빛을 풀어 줄 사람이 왔군요.',dorna:'바늘땀 하나에도 성격이 묻어나요. 옷 한 벌 지어 볼래요?',miru:'꽃잎으로 낸 물감이에요. 약초도 같이 팔아요.',kael:'성문 밖 짐승들이 양 떼를 노려. 좀 솎아 줘.'},
  lines:['이 마을 옷감은 바람이 불어도 구김이 안 간대요.','염색 골목은 오후에 가 보세요. 천이 햇빛에 반짝여요.','투구랑 장갑은 여기서 만들면 옵션이 하나 더 붙곤 해요.','양털 경매가 끝나면 광장이 북적여요.']},
 trade:{wall:'stone',wc:'#d8cdb4',roof:'#3f7fb8',aw:['#3f7fb8','#f4efe3'],goods:'crate',props:['crates','barrel','anchor','crates'],o:{runa:'r',dorna:'l',miru:'s',kael:'k'},
  roles:{runa:'등대지기',dorna:'부두 대장장이',miru:'향신료 상인',kael:'항구 경비대장'},folk:[['선장','k'],['환전상','s'],['부두 일꾼','l'],['어부','c'],['항해사','l'],['경매인','s']],
  hi:{runa:'등대 불빛이 별조각을 따라 흔들려요. 탑 위가 수상해요.',dorna:'소금바람에도 녹슬지 않는 쇠를 다뤄. 뭐 만들어 줄까?',miru:'바다 건너 온 향신료랑 약초예요. 오늘은 싸게 드릴게요.',kael:'짐 실은 수레를 노리는 놈들이 있어. 정리 좀 해 줘.'},
  lines:['여기선 뭐든 비싸게 팔고 싸게 살 수 있어요. 항구니까요.','장비를 팔 거면 이 마을이 제일 후하게 쳐 줘요.','오늘 들어온 배엔 별빛 숫돌이 실려 있었대요.','경매장은 해 질 녘에 열려요.']},
 smith:{wall:'brick',wc:'#9a5a46',roof:'#5a4a44',aw:['#c25a2a','#f0d8b8'],goods:'blade',props:['anvil','anvil','rack','barrel'],o:{runa:'r',dorna:'l',miru:'c',kael:'p'},
  roles:{runa:'별샘지기',dorna:'대장간 우두머리',miru:'숯·약초 상인',kael:'경비대장'},folk:[['풀무꾼','l'],['숯 장수','c'],['검 수집가','k'],['견습 대장장이','l'],['광석 운반꾼','l'],['칼갈이','c']],
  hi:{runa:'망치 소리가 그치지 않는 마을이에요. 별의 모루 이야기를 들어 봤나요?',dorna:'칼은 불과 물이 만나는 순간에 성격이 정해지지. 한번 쳐 볼 텐가?',miru:'숯 한 자루, 약초 한 다발. 대장간엔 둘 다 필요하죠.',kael:'성벽 밖에서 쇳조각 먹는 놈들이 늘었어.'},
  lines:['이 마을에서 만든 무기는 등급이 한 단계 잘 나와요.','무기 강화도 여기서 하면 조금 더 잘 붙어요.','새벽 첫 담금질 소리가 마을 알람이에요.','검 수집가 아저씨는 전설 등급만 봐요.']},
 alch:{wall:'stone',wc:'#b9c4b0',roof:'#4f8a5a',aw:['#5fae6a','#f2f7e8'],goods:'potion',props:['cauldron','cauldron','barrel','herbs'],o:{runa:'r',dorna:'l',miru:'r',kael:'k'},
  roles:{runa:'별샘지기',dorna:'공방장',miru:'연금술사',kael:'경비대장'},folk:[['약재 상인','r'],['실험 조수','c'],['약초꾼','r'],['물약 시음가','s'],['유리공','l'],['점술가','r']],
  hi:{runa:'솥마다 다른 색 연기가 올라요. 별빛을 끓이는 법을 찾는 중이죠.',dorna:'연금술사들이 쓰는 도구도 내가 만들어. 장비 볼래?',miru:'물약은 여기가 제일 싸요. 실험이 남으면 덤도 드려요.',kael:'실험장 근처 슬라임이 또 넘쳤어. 부탁해.'},
  lines:['여기선 물약이랑 강화석이 훨씬 싸요.','보라색 연기가 나는 집은 들어가지 마세요.','유리병이 깨지는 소리가 나면 실험 실패예요.','약초꾼 할아버지는 새벽에만 약초를 캐요.']},
 mine:{wall:'wood',wc:'#8a6a48',roof:'#6b5a4a',aw:['#d09040','#f3e6c8'],goods:'ore',props:['cart','cart','barrel','crates'],o:{runa:'l',dorna:'l',miru:'c',kael:'k'},
  roles:{runa:'갱도 지기',dorna:'제련소장',miru:'등불 상인',kael:'광산 경비대장'},folk:[['광부','l'],['갱도 감독','k'],['수레꾼','c'],['광석 감정사','s'],['곡괭이 장수','l'],['등불지기','c']],
  hi:{runa:'갱도 깊은 곳에서 별빛 광맥이 울려요. 들리나요?',dorna:'캐 온 돌은 내가 녹여 주지. 뭐 만들 건가?',miru:'등불 기름이랑 약초예요. 갱도에 들어가면 꼭 필요해요.',kael:'갱도 입구에 몬스터가 막고 있어. 치워 줘.'},
  lines:['이 마을에선 캘 때마다 하나씩 더 나와요.','재료 상점도 여기가 제일 싸요.','광부들은 점심때 광장에 모여요.','수레 길 따라가면 광맥이 있어요.']},
 jewel:{wall:'marble',wc:'#e6e0f0',roof:'#7a5ab8',aw:['#9a72e0','#f6f0ff'],goods:'gem',props:['gemstand','gemstand','statue','crates'],o:{runa:'s',dorna:'s',miru:'s',kael:'p'},
  roles:{runa:'별샘지기',dorna:'세공 장인',miru:'원석 상인',kael:'경비대장'},folk:[['보석 감정사','s'],['귀금속 상인','s'],['원석 채굴꾼','l'],['반지 장인','s'],['귀부인','s'],['견습 세공사','c']],
  hi:{runa:'보석 속에 별빛이 갇힌 걸 본 적 있어요?',dorna:'반지 하나에 마음을 담아 깎지. 장신구 만들어 볼래?',miru:'원석이랑 약초, 둘 다 반짝이는 건 똑같죠?',kael:'보석 도둑 몬스터가 들끓어. 잡아 줘.'},
  lines:['반지랑 목걸이는 여기서 만들면 등급이 잘 나와요.','장신구 강화도 이 마을이 조금 더 잘 붙어요.','감정사 할머니 눈은 속일 수 없어요.','밤에 광장 바닥이 은은하게 빛나요.']},
 armor:{wall:'stone',wc:'#a8adb8',roof:'#4a5a7a',aw:['#5a6a90','#e8ecf4'],goods:'shield',props:['mannequin','mannequin','rack','barrel'],o:{runa:'r',dorna:'p',miru:'c',kael:'p'},
  roles:{runa:'별샘지기',dorna:'갑옷 장인',miru:'가죽·약초 상인',kael:'기사단장'},folk:[['가죽 무두장이','l'],['방패 장인','p'],['시험 기사','p'],['사슬 엮는 이','k'],['투구 장수','p'],['견습 기사','c']],
  hi:{runa:'성벽이 두꺼운 마을이에요. 그만큼 지킬 게 많죠.',dorna:'갑옷은 몸에 맞아야 진짜 갑옷이야. 한 벌 지어 볼까?',miru:'무두질한 가죽이랑 상처 약이에요.',kael:'기사단 훈련장 근처에 몬스터가 나타났다. 도와 다오.'},
  lines:['갑옷은 여기서 만들면 등급이 한 단계 잘 나와요.','방어구 강화도 이 마을이 조금 더 잘 붙어요.','시험 기사들은 매일 아침 광장에서 대련해요.','허수아비 갑옷이 모두 진짜 장비래요.']},
 forge:{wall:'brick',wc:'#7a4a3a',roof:'#3a3036',aw:['#e0602a','#2a2226'],goods:'ingot',props:['anvil','furnace','furnace','barrel'],o:{runa:'r',dorna:'l',miru:'c',kael:'k'},
  roles:{runa:'불씨지기',dorna:'용광로 장인',miru:'석탄 상인',kael:'경비대장'},folk:[['용광로지기','l'],['쇳물 장인','l'],['석탄 장수','c'],['불꽃 감시인','k'],['망치꾼','l'],['내화벽돌공','c']],
  hi:{runa:'용광로의 불이 꺼진 적이 없어요. 별조각이 떨어진 날부터요.',dorna:'여기 불은 실패도 녹여 버리지. 강화해 볼 텐가?',miru:'석탄이랑 화상 약이요. 둘 다 잘 팔려요.',kael:'열기 좋아하는 놈들이 성벽을 긁어 대.'},
  lines:['여기서 강화에 실패해도 절반은 단계가 안 내려가요.','용광로 근처는 겨울에도 따뜻해요.','쇳물 붓는 날엔 하늘이 붉게 물들어요.','불꽃 감시인은 잠을 안 자요.']},
 ench:{wall:'marble',wc:'#b8c4e8',roof:'#3a4ea8',aw:['#5a72e0','#eaf0ff'],goods:'crystal',props:['runestone','runestone','statue','herbs'],o:{runa:'r',dorna:'f',miru:'r',kael:'f'},
  roles:{runa:'별 관측가',dorna:'룬 장인',miru:'마법 약사',kael:'마법 경비대장'},folk:[['마법사','r'],['룬 조각가','f'],['마법서 사서','r'],['견습 마법사','c'],['수정 상인','s'],['점성술사','r']],
  hi:{runa:'오늘 밤 별자리가 탑 꼭대기를 가리켜요.',dorna:'룬을 새기면 쇠가 노래를 불러. 강화해 볼래?',miru:'마나 물약이랑 약초예요. 냄새는 좀 이상해도 효과는 좋아요.',kael:'마력에 끌려온 몬스터가 많아. 정리 부탁해.'},
  lines:['여기선 모든 강화가 조금씩 더 잘 붙어요.','실패할 때 쌓이는 기운도 두 배래요.','룬 돌 가까이 가면 머리카락이 쭈뼛 서요.','사서님은 책을 빌려 가면 꼭 기억해요.']},
 bless:{wall:'marble',wc:'#f0ece0',roof:'#c9a040',aw:['#e8c050','#fffaf0'],goods:'candle',props:['statue','statue','bell','herbs'],o:{runa:'r',dorna:'p',miru:'r',kael:'p'},
  roles:{runa:'대사제',dorna:'성기사 대장장이',miru:'성수 판매인',kael:'성기사단장'},folk:[['순례자','c'],['사제','r'],['성가대원','r'],['수녀','r'],['종지기','c'],['성기사','p']],
  hi:{runa:'별빛의 축복이 깃든 마을이에요. 쉬었다 가세요.',dorna:'축복받은 망치로 두드리면 비용이 덜 들어. 강화할 건가?',miru:'성수와 약초예요. 마음까지 맑아져요.',kael:'성지 밖에 어둠의 무리가 모였다. 힘을 보태 다오.'},
  lines:['여기선 강화 비용이 훨씬 싸요.','이 층에선 강화석이 두 배로 떨어져요.','종이 세 번 울리면 축복이 내려온대요.','순례자들은 101층까지 걸어 올라간대요.']},
 hunt:{wall:'wood',wc:'#7a5a3a',roof:'#5a6a3a',aw:['#7a8a3a','#f0ead0'],goods:'pelt',props:['hide','hide','barrel','crates'],o:{runa:'l',dorna:'l',miru:'l',kael:'l'},
  roles:{runa:'숲지기',dorna:'활 장인',miru:'약초꾼',kael:'사냥꾼 대장'},folk:[['사냥꾼','l'],['덫 장인','l'],['가죽 상인','c'],['매사냥꾼','l'],['추적자','k'],['활 장수','l']],
  hi:{runa:'숲이 소란스러워요. 큰 짐승이 깨어났나 봐요.',dorna:'시위 하나에 사냥이 갈려. 활이든 칼이든 만들어 주지.',miru:'숲에서 캔 약초예요. 상처엔 이게 최고예요.',kael:'사냥감이 넘쳐. 실력 좀 보여 줘.'},
  lines:['이 층에서 사냥하면 경험치가 더 많이 들어와요.','장비랑 층 정수도 더 잘 떨어져요.','매사냥꾼 아저씨 매는 보물을 물어 와요.','덫이 놓인 길은 피해서 다니세요.']}};
const TGEN=['층 보스를 쓰러뜨리면 다음 층 문이 열려요.','동쪽 성문 밖에 던전 입구가 있어요.','필드 보스는 둥지에서 4분마다 다시 나타나요.','지도를 누르면 마을 전체가 보여요.','아래층으로는 언제든 내려갈 수 있어요.'];
const TSYL=['아','리','세','노','다','하','유','미','카','레','로','벨','시','에','루','한','소','마','테','니','오','라','진','브','엘','피','토','제','윤','비','나','린','엔','솔','이','도','휘','온'];
function tName(r){const n=2+(r()<.35?1:0);let s='';for(let i=0;i<n;i++)s+=TSYL[Math.floor(r()*TSYL.length)];return s}
const TOUT=['c','r','l','p','k','s','f'];
function tLook(r,o,th){const hs=Math.floor(r()*5),hc=1+Math.floor(r()*(HCOL.length-1));const tints=[null,th.roof,th.aw[0],'#6a8a4a','#8a5a3a','#4a6aa8','#a84a5a','#c9a040'];return{hs,o:o||TOUT[Math.floor(r()*TOUT.length)],col:HCOL[hc][1],at:tints[Math.floor(r()*tints.length)]}}
/* ---------- 충돌 격자 ---------- */
function tgDisc(x,y,r){if(!TG)return;const n=Math.ceil(WS/TGC);const a=Math.max(0,Math.floor((x-r)/TGC)),b=Math.min(n-1,Math.floor((x+r)/TGC)),c=Math.max(0,Math.floor((y-r)/TGC)),d=Math.min(n-1,Math.floor((y+r)/TGC));
 for(let j=c;j<=d;j++)for(let i=a;i<=b;i++){const cx2=i*TGC+TGC/2,cy2=j*TGC+TGC/2;if((cx2-x)**2+(cy2-y)**2<=r*r)TG[j*n+i]=1}}
{const _wk=walkable;walkable=function(x,y){if(!_wk(x,y))return false;if(!WMAP&&TG&&TOWN){const n=Math.ceil(WS/TGC),i=Math.floor(x/TGC),j=Math.floor(y/TGC);if(i>=0&&j>=0&&i<n&&j<n&&TG[j*n+i])return false}return true}}
var TYN={smith:['대장간 마당','무기 손질터','쇠 식히는 곳'],forge:['용광로 마당','쇠 녹이는 곳','모루 골목'],cloth:['베틀 마당','옷감 말리는 곳','재봉 골목'],trade:['짐 부리는 곳','물건 쌓는 곳','닻 광장'],mine:['광차 정류장','광석 쌓는 곳','수레 골목'],jewel:['보석 진열장','세공 골목','조각상 뜰'],armor:['갑옷 전시장','무기 걸이 골목','수선 마당'],ench:['룬 돌 정원','마법 연구 뜰','약초 마당'],bless:['기도의 뜰','종탑 마당','성상 정원'],alch:['약초 밭','가마솥 마당','약 달이는 곳'],hunt:['가죽 말리는 곳','사냥꾼 야영지','짐승 손질터']};
/* ---------- 마을 만들기 ---------- */
{const _gm=genMap;genMap=function(i){_gm(i);const z=ZONES[i];TOWN=null;TG=null;if(WMAP||!z.fl)return;const f=z.fl,F=FLOORS[f-1],pk=F&&F.pk||'smith',th=TTH[pk]||TTH.smith,r=seeded(9001+f*7717);
 const R=1640+((f*7919)%10)*85,PR=340,RR=Math.round(R*.56),RW=150;/* 1/1 요청 142: 마을을 약 2배 넓이로 */
 TOWN={f,R,PR,RR,RW,pk,th,name:F?F.town:z.n,houses:[],wx:F&&F.band&&ZTHB[F.band]&&ZTHB[F.band].f!=='sky'?'wall_'+ZTHB[F.band].f:null};TG=new Uint8Array(Math.ceil(WS/TGC)**2);
 const gate=WPORT.find(p=>p.k==='dun');const og=gate?{x:gate.x,y:gate.y}:null;
 /* 마을 안쪽의 예전 장식은 치운다(문·횃불은 따로 옮긴다) */
 decor=decor.filter(d=>{if(d.t==='portal')return true;if(og&&Math.hypot(d.x-og.x,d.y-og.y)<200)return d.t==='torch';return Math.hypot(d.x-CX,d.y-CY)>R+80});
 if(gate){const nx=CX+R+340,ny=CY;for(const d of decor)if(d.t==='torch'&&Math.hypot(d.x-og.x,d.y-og.y)<200){d.x+=nx-og.x;d.y+=ny-og.y}gate.x=nx;gate.y=ny;gate.px=PX(nx,ny);gate.py=PY(nx,ny);for(const d of decor)if(d.t==='portal'&&d.p===gate){d.x=nx;d.y=ny}TOWN.dg={x:nx,y:ny}}
 nodes=nodes.filter(n=>Math.hypot(n.x-CX,n.y-CY)>R+120);
 /* 성문 밖으로 뻗는 흙길 */
 paths=[];for(const [gx,gy,a0] of [[CX+R,CY,0],[CX,CY+R,1.571],[CX-R,CY,3.142],[CX,CY-R,4.712]]){const pts=[[gx,gy]];let x=gx,y=gy,h=a0;for(let s=0;s<30;s++){h+=(r()-.5)*.4;h=a0+clamp(h-a0,-.7,.7);x+=Math.cos(h)*80;y+=Math.sin(h)*80;if(x<80||y<80||x>WS-80||y>WS-80)break;pts.push([x,y])}paths.push(pts)}
 /* 필드 보스 둥지: 성벽에서 멀리, 대각선 쪽 */
 if(typeof FLAIR!=='undefined'&&FLAIR){const la=(1+2*Math.floor(r()*4))*Math.PI/4,dd=Math.min(R+1300,WS/2-520);const nx=clamp(CX+Math.cos(la)*dd,450,WS-450),ny=clamp(CY+Math.sin(la)*dd,450,WS-450);for(const d of decor)if(d.lair){d.x=nx;d.y=ny+40}FLAIR.x=nx;FLAIR.y=ny}
 const add=o=>{o.v=o.v==null?r():o.v;decor.push(o);return o};
 /* 성벽: 둘레를 짧은 토막으로, 네 성문은 비운다 */
 const gw=96/R,segL=78,N=Math.ceil(2*Math.PI*R/segL),GA=[0,Math.PI/2,Math.PI,Math.PI*1.5];const inGate=a=>GA.some(g=>{let d=Math.abs(((a-g)%(2*Math.PI)+3*Math.PI)%(2*Math.PI)-Math.PI);return d<gw});
 for(let k=0;k<N;k++){const a1=k/N*2*Math.PI,a2=(k+1)/N*2*Math.PI;if(inGate(a1)||inGate(a2))continue;const x1=CX+Math.cos(a1)*R,y1=CY+Math.sin(a1)*R,x2=CX+Math.cos(a2)*R,y2=CY+Math.sin(a2)*R;add({t:'twall',x:(x1+x2)/2,y:(y1+y2)/2,x1,y1,x2,y2,k});for(let q=0;q<=4;q++)tgDisc(x1+(x2-x1)*q/4,y1+(y2-y1)*q/4,26)}
 for(let k=0;k<N;k+=9){const a=k/N*2*Math.PI;if(inGate(a)||inGate(a+gw*1.2)||inGate(a-gw*1.2))continue;add({t:'ttower',x:CX+Math.cos(a)*R,y:CY+Math.sin(a)*R,s:.85});tgDisc(CX+Math.cos(a)*R,CY+Math.sin(a)*R,40)}
 for(const g of GA){for(const sd of[-1,1]){const a=g+sd*gw*1.08,x=CX+Math.cos(a)*R,y=CY+Math.sin(a)*R;add({t:'ttower',x,y,s:1.1,gate:1});tgDisc(x,y,44)}
  const ox=Math.cos(g),oy=Math.sin(g);/* 12/31: 간판이 성문 옆 탑에 가려 안 보여서, 성문 앞 길가로 내어 세운다 */add({t:'tsign',x:CX+ox*(R+250)-oy*175,y:CY+oy*(R+250)+ox*175,txt:TOWN.name});tgDisc(CX+ox*(R+250)-oy*175,CY+oy*(R+250)+ox*175,14);
  add({t:'tgate',x:CX+ox*R,y:CY+oy*R,g})}
 /* 광장: 가운데 분수, 뒤쪽(화면 위)에 그 층 상징 건물 */
 add({t:'fount',x:CX,y:CY,s:1.15,v:0});tgDisc(CX,CY,62);
 const lx=CX-(PR+150)*.707,ly=CY-(PR+150)*.707;add({t:'tbs',k:`tb${f}_3`,fb:'fount',x:lx,y:ly,h:TBH[3]*1.25,v:r()});tgDisc(lx-40,ly-40,110);TOWN.houses.push({x:lx,y:ly,s:1.6});
 for(let a=0;a<8;a++){const an=a*Math.PI/4+Math.PI/8,x=CX+Math.cos(an)*(PR-30),y=CY+Math.sin(an)*(PR-30);add({t:a%2?'tbench':'tlamp',x,y,a:an});tgDisc(x,y,a%2?16:10)}
 for(let a=0;a<4;a++){const an=a*Math.PI/2+Math.PI/4,x=CX+Math.cos(an)*(PR+70),y=CY+Math.sin(an)*(PR+70);add({t:'tplant',x,y});tgDisc(x,y,30)}
 for(const g of GA)for(const sd of[-1,1]){const x=CX+Math.cos(g)*(PR+24)-Math.sin(g)*sd*(RW/2+30),y=CY+Math.sin(g)*(PR+24)+Math.cos(g)*sd*(RW/2+30);add({t:'tbanner',x,y,v:r()});tgDisc(x,y,12)}
 /* 큰길 가로등 */
 for(const g of GA){const ox=Math.cos(g),oy=Math.sin(g);for(let d=PR+120;d<R-60;d+=230)for(const sd of[-1,1]){const x=CX+ox*d-oy*sd*(RW/2+14),y=CY+oy*d+ox*sd*(RW/2+14);add({t:'tlamp',x,y});tgDisc(x,y,10)}}
 /* 상점가(동쪽 큰길): 노점이 양쪽으로 */
 const stalls=[];for(let d=PR+110;d<RR+60;d+=150)for(const sd of[-1,1]){const x=CX+d,y=CY+sd*(RW/2+58);if((d/150|0)%3===2&&sd>0)continue;stalls.push(add({t:'tstall',x,y,sd,g:th.goods}));tgDisc(x,y,40)}
 TOWN.stalls=stalls;
 /* 1/1 요청 142: 마을마다 특색 있는 일터 마당 3곳(대각선 골목), 그 마을 소품을 모아 둔다 */
 TOWN.yards=[];{const YN=TYN[pk]||['일터 마당'];const yd=(PR+RR)/2+40;for(let q=0;q<3;q++){const an=[Math.PI*1.25,Math.PI*.75,Math.PI*.25][q]+(r()-.5)*.18,x=CX+Math.cos(an)*yd,y=CY+Math.sin(an)*yd,Y={x,y,r:150,n:YN[q%YN.length]};TOWN.yards.push(Y);add({t:'tyard',x,y:y-150,yx:x,yy:y,r:150,v:r()});
  const P0=th.props;add({t:'tprop',x,y,k:P0[0],big:1.35});tgDisc(x,y,30);for(let k=0;k<6;k++){const a=k/6*6.283+r()*.4,rr2=92+r()*24,px2=x+Math.cos(a)*rr2,py2=y+Math.sin(a)*rr2*.8;add({t:'tprop',x:px2,y:py2,k:P0[(k+1)%P0.length]});tgDisc(px2,py2,20)}
  add({t:'tlamp',x:x-150,y:y+20});tgDisc(x-150,y+20,10);add({t:'tlamp',x:x+150,y:y+20});tgDisc(x+150,y+20,10);add({t:'tguide',x:x,y:y+135,txt:Y.n,to:null,yard:1});tgDisc(x,y+135,10)}}
 /* 길 안내 표지판: 둘레길과 큰길이 만나는 네 곳 */
 {const DG=TOWN.dg;for(const g of [0,Math.PI/2,Math.PI,Math.PI*1.5]){const ox=Math.cos(g),oy=Math.sin(g),x=CX+ox*RR-oy*(RW/2+40),y=CY+oy*RR+ox*(RW/2+40);add({t:'tguide',x,y,sx:x,sy:y,ways:[['광장',CX,CY],DG?['던전 입구',DG.x,DG.y]:null,g!==0?['상점가',CX+PR+200,CY]:null].filter(Boolean)});tgDisc(x,y,10)}}
 /* 집: 큰길·둘레길·광장을 피해 골목마다 */
 const onRoad=(x,y,pad)=>{const dx=x-CX,dy=y-CY,dd=Math.hypot(dx,dy);if(dd<PR+pad)return true;if(Math.abs(dd-RR)<45+pad)return true;if(Math.abs(dy)<RW/2+pad&&dd>PR-20)return true;if(Math.abs(dx)<RW/2+pad&&dd>PR-20)return true;return false};
 const okH=(x,y,s)=>{if(TOWN.yards&&TOWN.yards.some(Y=>Math.hypot(x-38*s-Y.x,(y-38*s-Y.y)*1.15)<Y.r+150*s))return false;if(onRoad(x-30*s,y-30*s,70*s))return false;if(Math.hypot(x-CX,y-CY)<PR+190)return false;const dd=Math.hypot(x-CX,y-CY);if(dd>R-150)return false;if(Math.hypot(x-lx,y-ly)<260)return false;for(const h of TOWN.houses)if(Math.hypot(h.x-x,h.y-y)<(h.s+s)*85)return false;return true};
 const step=158;for(let gx=CX-R;gx<=CX+R;gx+=step)for(let gy=CY-R;gy<=CY+R;gy+=step){const x=gx+(r()-.5)*50,y=gy+(r()-.5)*50,s=.82+r()*.3;if(r()<.14)continue;if(!okH(x,y,s))continue;
  const nearMk=Math.abs(y-CY)<RW/2+220&&x>CX+PR&&x<CX+RR+120;const ki=nearMk&&r()<.6?2:r()<.5?0:1;add({t:'tbs',k:`tb${f}_${ki}`,fb:ki===2?'shop':'house',roof:th.roof,x,y,h:TBH[ki]*s,fl:r()<.5});TOWN.houses.push({x,y,s});tgDisc(x-38*s,y-38*s,62*s)}
 /* 집 앞마당: 집마다 앞쪽 양옆에 꽃·풀숲·소품 */
 for(const h of TOWN.houses.slice(1)){const s2=h.s;for(const [ax,ay,c] of [[44,74,0],[78,40,1]]){const x=h.x+ax*s2,y=h.y+ay*s2;if(onRoad(x,y,6))continue;const q=r();if(c===0||q<.4)add({t:'tbs',k:`tb${f}_6`,fb:'flower',x,y,h:TBH[6]*.9,fl:r()<.5});else if(q<.75)add({t:'tbs',k:`tb${f}_5`,fb:'bush',x,y,h:TBH[5]*.85,fl:r()<.5});else add({t:'tprop',x,y,k:th.props[Math.floor(r()*th.props.length)]})}}
 /* 마당 꾸미기: 나무·풀숲·꽃·소품, 테마 소품 */
 let tries=0,nT=0;while(nT<Math.round(R/10)&&tries<6000){tries++;const a=r()*6.283,dd=PR+60+r()*(R-PR-160),x=CX+Math.cos(a)*dd,y=CY+Math.sin(a)*dd;if(onRoad(x,y,30))continue;if(TOWN.yards.some(Y=>Math.hypot(x-Y.x,y-Y.y)<Y.r+30))continue;if(TOWN.houses.some(h=>Math.hypot(h.x-38*h.s-x,h.y-38*h.s-y)<70*h.s+20))continue;const c=r();
  if(c<.28){add({t:'tbs',k:`tb${f}_4`,fb:'tree',x,y,h:TBH[4]*(.75+r()*.3),sway:1,fl:r()<.5});tgDisc(x,y,18)}else if(c<.5)add({t:'tbs',k:`tb${f}_5`,fb:'bush',x,y,h:TBH[5],fl:r()<.5});else if(c<.68)add({t:'tbs',k:`tb${f}_6`,fb:'flower',x,y,h:TBH[6],fl:r()<.5});
  else if(c<.82){add({t:'tbs',k:`tb${f}_7`,fb:'rock',x,y,h:TBH[7],fl:r()<.5});tgDisc(x,y,16)}else{add({t:'tprop',x,y,k:th.props[Math.floor(r()*th.props.length)]});tgDisc(x,y,22)}nT++}
 for(let q=0;q<6;q++){const a=q*1.047+.4,x=CX+Math.cos(a)*(PR+40),y=CY+Math.sin(a)*(PR+40);if(onRoad(x,y,-10)&&Math.abs(Math.hypot(x-CX,y-CY)-PR)>30)continue;add({t:'tprop',x,y,k:th.props[q%th.props.length]});tgDisc(x,y,22)}
 add({t:'tbs',k:'nb_4',fb:'rock',x:CX-RR*.707+60,y:CY+RR*.707+60,h:96});tgDisc(CX-RR*.707+60,CY+RR*.707+60,30);
 /* 사람들 */
 townNpcs(f,th,r);
 for(const d of decor){d.px=PX(d.x,d.y);d.py=PY(d.x,d.y)}decor.sort((a,b)=>a.py-b.py);texCache=null}}
function townNpcs(f,th,r){const T=TOWN,R=T.R,PR=T.PR,RW=T.RW;const spots={runa:[CX-150,CY-150],dorna:[CX+PR+150,CY+RW/2+30],miru:[T.stalls[1]?T.stalls[1].x:CX+PR+260,T.stalls[1]?T.stalls[1].y+(T.stalls[1].sd||1)*-55:CY-120],kael:[CX+R-170,CY-RW/2-30]};
 const base=NPCS.map(n=>{const [x,y]=spots[n.k]||[CX+n.dx,CY+n.dy];if(f===1)return Object.assign({},n,{x,y,ph:r()*7,face:r()<.5?1:-1,nm:n.n.split(' ')[1]});
  const nm=tName(r),lk=tLook(r,th.o[n.k],th);return Object.assign({},n,{n:`${th.roles[n.k]} ${nm}`,nm,hi:th.hi[n.k],x,y,ph:r()*7,face:r()<.5?1:-1,ck:lk,role:th.roles[n.k]})});
 for(const n of base)NPCN[n.k]=n;
 const folk=[];const cnt=8+Math.floor(r()*5);for(let i=0;i<cnt;i++){const [role,o]=th.folk[i%th.folk.length];let x,y,t=0;do{const a=r()*6.283,dd=r()<.4?r()*(PR-40):PR+r()*(R-PR-200);x=CX+Math.cos(a)*dd;y=CY+Math.sin(a)*dd;t++}while(t<40&&!canAt(x,y,16));
  const nm=tName(r);const ln=[th.lines[i%th.lines.length],th.lines[(i+2)%th.lines.length],TGEN[i%TGEN.length]];folk.push({k:'folk'+i,folk:1,n:`${role} ${nm}`,nm,role,hi:ln[0],ln,x,y,hx:x,hy:y,ph:r()*7,face:r()<.5?1:-1,ck:tLook(r,o,th),lk:{hs:Math.floor(r()*5),hair:HCOL[1+Math.floor(r()*12)][1],eye:'#2f81f7',skin:'#ffe4cc',cloth:th.aw[0],look:'leather'},wt:r()*3,mv:0,wk:0})}
 const hofN={k:'hof',n:'명예의 전당 관리인',nm:'관리인',hi:'광장 게시판에는 이 땅 최고의 장인들이 만든 작품이 걸려요. 당신 이름도 올라갈 수 있어요.',x:CX+PR*.55,y:CY-PR*.55,ph:r()*7,face:-1,lk:{hs:4,hair:'#d9c27a',eye:'#8a5a34',skin:'#f6d2b2',cloth:'#7a4fc9',look:'robe'},prop:'staff'};
 npcs=[...base,hofN,...folk];for(const n of npcs){n.px=PX(n.x,n.y);n.py=PY(n.x,n.y)}}
/* 마을 들어설 때 자리: 광장 앞쪽, 던전에서 나오면 던전 문 옆 */
{const _ez=enterZone;enterZone=function(i,at){_ez(i,at);if(TOWN&&!WMAP){if(at){P.x=TOWN.dg.x-110;P.y=TOWN.dg.y+40}else{P.x=CX+120;P.y=CY+120}cam.x=PX(P.x,P.y);cam.y=PY(P.x,P.y)-24;setTimeout(()=>{if(TOWN&&typeof toast==='function')toast(`${TOWN.f}층 · ${TOWN.name} · ${TPK[TOWN.pk]?TPK[TOWN.pk].ic+' '+TPK[TOWN.pk].n:''}`,'#ffe08a')},400)}}}
/* 테두리 밖의 청크 장식·채집물은 마을 안에 두지 않는다 */
{const _ch=chunk;chunk=function(ci,cj){const L=_ch(ci,cj);if(TOWN&&!WMAP){const R=TOWN.R+90;for(let q=L.length-1;q>=0;q--){const d=L[q];if(Math.hypot(d.x-CX,d.y-CY)<R)L.splice(q,1)}if(nodes.length&&nodes.some(n=>Math.hypot(n.x-CX,n.y-CY)<TOWN.R+120))nodes=nodes.filter(n=>Math.hypot(n.x-CX,n.y-CY)>TOWN.R+120)}return L}}
/* 주민이 길을 따라 천천히 걷는다 */
{const _up=update;update=function(dt){_up(dt);if(!TOWN||WMAP||!P)return;for(const n of npcs){if(!n.folk)continue;const pd=Math.hypot(P.x-n.x,P.y-n.y);if(pd<70||paused){n.mv=0;continue}
  if(n.wt>0){n.wt-=dt;n.mv=0;continue}if(!n.tx){let t=0;do{const a=Math.random()*6.283,d=40+Math.random()*200;n.tx=n.hx+Math.cos(a)*d;n.ty=n.hy+Math.sin(a)*d;t++}while(t<12&&!canAt(n.tx,n.ty,14));if(!canAt(n.tx,n.ty,14)){n.tx=0;n.wt=2;continue}}
  const dx=n.tx-n.x,dy=n.ty-n.y,d=Math.hypot(dx,dy);if(d<6){n.tx=0;n.wt=1.5+Math.random()*4;n.mv=0;continue}const sp=42,nx=n.x+dx/d*sp*dt,ny=n.y+dy/d*sp*dt;if(!canAt(nx,ny,12)){n.tx=0;n.wt=1;n.mv=0;continue}
  n.x=nx;n.y=ny;n.mv=1;n.wk+=dt*sp*.11;const sdx=(dx-dy),sdy=(dx+dy);n.face=sdx>0?1:-1;n.back=sdy<0;n.px=PX(n.x,n.y);n.py=PY(n.x,n.y)}}}
/* 마을 사람 그리기: 2층부터는 캐릭터 그림을 사람마다 다른 머리색·옷색으로 */
{const _dn=drawNPC;drawNPC=function(n){if(!n.ck||!ART.ok)return _dn(n);const L=n.ck,k=charKey(L.hs,L.o);if(!ART.map[k+'0'])return _dn(n);
 const fc=!n.mv&&Math.abs(P.x-n.x)+Math.abs(P.y-n.y)<260?(PX(P.x,P.y)>n.px?1:-1):n.face;let fr='0';
 if(n.mv){const u=((n.wk/(Math.PI*2))%1+1)%1,i=Math.floor(u*4)%4;fr=String(hasW(k)?(n.back?WCB[i]:WCF[i]):(n.back?(i%2?4:3):(i%2?1:2)))}else if(n.back)fr='3';
 const key=ART.map[k+fr]?k+fr:k+'0',r=ART.map[key],h=r[3]*CHK*.96,flip=n.back?fc<0:fc>0;shadow(n.px,n.py+1,15,5.5);
 const c=hairCanvas(key,L.hs,L.col,L.at),bob=n.mv?0:Math.sin(now*2.2+n.ph)*.6;if(c){const w=r[2]*h/r[3];cx.save();cx.translate(n.px,n.py+bob);if(flip)cx.scale(-1,1);cx.drawImage(c,-w/2,-h,w,h);cx.restore()}else spr(key,n.px,n.py+bob,h,flip);
 if(n.role&&!n.folk){const ic={runa:'✦',dorna:'⚒',miru:'⚗',kael:'⚔'}[n.k];if(ic){cx.font='12px sans-serif';cx.textAlign='center';cx.fillStyle='#ffe08a';cx.fillText(ic,n.px+16,n.py-h+6)}}
 const mk=n.folk?'':npcMark(n);if(mk){const by=n.py-74+Math.sin(now*4+n.ph)*3;OL='#2b2d42';circ(n.px,by,10,mk==='!'?'#ffd34a':mk==='?'?'#8fe08a':'#dfe3ec');OL=null;cx.fillStyle='#2b2d42';cx.font='15px "Do Hyeon", sans-serif';cx.textAlign='center';cx.fillText(mk,n.px,by+5)}}}
/* 대화 창: 주민은 이야기만, 일하는 사람은 원래 하던 일 그대로 */
{const _pn=pNpc;pNpc=function(){const n=TALK;if(!n||!n.folk)return _pn();const L=n.ln||[n.hi];const say=L[(n._li=((n._li||0)+1))%L.length];
 return`<div class="npcbox"><canvas id="pv" width="200" height="200"></canvas><div class="say"><b>${esc(n.n)}</b><p>${esc(say)}</p></div></div><div class="card"><b>${esc(TOWN?TOWN.name:'마을')} 이야기</b>${L.filter(x=>x!==say).map(x=>`<p class="muted">· ${esc(x)}</p>`).join('')}</div>`}}
{const _dp=drawPreview;drawPreview=function(id,lk,isP){const n=TALK;if(!isP&&n&&n.ck&&ART.ok&&PAN==='npc'){const el=$(id);if(!el)return;const g=el.getContext('2d');if(!g||!g.arc)return;const w=el.width,h=el.height;g.setTransform(1,0,0,1,0,0);const bg=g.createLinearGradient(0,0,0,h);bg.addColorStop(0,'#bfe3ff');bg.addColorStop(1,'#a6dc8a');g.fillStyle=bg;g.fillRect(0,0,w,h);
  const L=n.ck,k=charKey(L.hs,L.o)+'0',r=ART.map[k];if(!r)return _dp(id,lk,isP);const c=hairCanvas(k,L.hs,L.col,L.at),hh=h*.78,ww=r[2]*hh/r[3];if(c)g.drawImage(c,w/2-ww/2,h*.9-hh,ww,hh);else g.drawImage(AI(r),r[0],r[1],r[2],r[3],w/2-ww/2,h*.9-hh,ww,hh);return}return _dp(id,lk,isP)}}
/* ---------- 바닥: 돌길·광장 ---------- */
let TPAT=null;
function cobble(base){const c=document.createElement('canvas');c.width=c.height=120;const g=c.getContext('2d');if(!g||!g.arc)return null;g.fillStyle=sh(base,-.25);g.fillRect(0,0,120,120);const r=seeded(55);
 for(let y=0;y<120;y+=20)for(let x=(y/20%2)*12;x<132;x+=24){const w=19+r()*4,h=15+r()*3;g.fillStyle=sh(base,(r()-.5)*.16);g.beginPath();g.ellipse(x,y+10,w/2,h/2,0,0,7);g.fill();g.fillStyle='rgba(255,255,255,.12)';g.beginPath();g.ellipse(x-3,y+7,w/4,h/5,0,0,7);g.fill()}
 try{return cx.createPattern(c,'repeat')}catch(e){return null}}
function townGround(z){if(!TOWN||WMAP)return;const T=TOWN;if(!TPAT||TPAT.z!==z||TPAT.ctx!==cx)TPAT={z,ctx:cx,p:(T.wx&&tPat('cobble_'+T.wx.slice(5)))||tPat('cobble')||cobble(T.th.wall==='wood'?'#b09a7a':T.th.wall==='marble'?'#d8d4cc':T.th.wall==='brick'?'#a8887a':'#b8b4aa')};const pat=TPAT.p||'#b8b4aa';
 cx.globalAlpha=.35;circ(CX,CY,T.R-10,sh(z.path,.06));cx.globalAlpha=1;
 cx.lineCap='butt';cx.strokeStyle='rgba(60,50,40,.35)';cx.lineWidth=T.RW+14;cx.beginPath();cx.moveTo(CX-T.R-60,CY);cx.lineTo(CX+T.R+60,CY);cx.moveTo(CX,CY-T.R-60);cx.lineTo(CX,CY+T.R+60);cx.stroke();
 cx.strokeStyle=pat;cx.lineWidth=T.RW;cx.stroke();
 cx.strokeStyle='rgba(60,50,40,.3)';cx.lineWidth=98;cx.beginPath();cx.arc(CX,CY,T.RR,0,7);cx.stroke();cx.strokeStyle=pat;cx.lineWidth=86;cx.beginPath();cx.arc(CX,CY,T.RR,0,7);cx.stroke();
 circ(CX,CY,T.PR+10,'rgba(60,50,40,.35)');circ(CX,CY,T.PR,pat);
 cx.strokeStyle='rgba(255,255,255,.22)';cx.lineWidth=5;for(const rr2 of[T.PR*.45,T.PR*.75]){cx.beginPath();cx.arc(CX,CY,rr2,0,7);cx.stroke()}
 for(let k=0;k<16;k++){const a=k*Math.PI/8;cx.beginPath();cx.moveTo(CX+Math.cos(a)*T.PR*.45,CY+Math.sin(a)*T.PR*.45);cx.lineTo(CX+Math.cos(a)*T.PR*.75,CY+Math.sin(a)*T.PR*.75);cx.stroke()}
 cx.fillStyle='rgba(255,230,160,.18)';cx.beginPath();for(let k=0;k<16;k++){const a=k*Math.PI/8,rr2=k%2?T.PR*.2:T.PR*.42;cx.lineTo(CX+Math.cos(a)*rr2,CY+Math.sin(a)*rr2)}cx.closePath();cx.fill()}
/* ---------- 마을 물건 그리기 ---------- */
const WALLC={stone:['#cfc3ae','#a89c88','#e6dccb'],brick:['#9a5a46','#7a4232','#b87a62'],marble:['#ece8f2','#c8c2d4','#ffffff'],wood:['#8a6a48','#6a4e34','#a8865e']};
function tPoly(pts,c){cx.fillStyle=c;cx.beginPath();pts.forEach(([x,y],i)=>i?cx.lineTo(x,y):cx.moveTo(x,y));cx.closePath();cx.fill()}
function nearFade(px,py,rx){if(window.__LGBAKE)return 1;const ppx=PX(P.x,P.y),ppy=PY(P.x,P.y);return Math.abs(ppx-px)<rx&&ppy<py&&py-ppy<150?.42:1}
/* 마을 성벽·탑·광장 고화질 그림 (12월 30일 요청: 마을 퀄리티) — legacy/town/* */
const TTX={};window.__townArtV=0;
['wall_stone','wall_brick','wall_marble','wall_wood','wall_coral','wall_clock','wall_fungus','wall_ash','wall_crystal','wall_dragon','wall_void','wall_forge','cobble','portal_town','portal_dun','lamp_iron','lamp_wood','planter','banner','cobble_coral','cobble_clock','cobble_fungus','cobble_ash','cobble_crystal','cobble_dragon','cobble_void','cobble_forge','tower_stone','tower_brick','tower_marble','tower_wood','sign_stone','sign_brick','sign_marble','sign_wood','stair_lock','stair_open'].forEach(k=>{const im=new Image();im.onload=()=>{TTX[k]=im;TPAT=null;window.__townArtV++};im.src='./legacy/town/'+k+(k.startsWith('tower')||k.startsWith('sign')||k.startsWith('stair')||k.startsWith('portal')||k.startsWith('lamp')||k==='planter'||k==='banner'?'.png':'.jpg')});
/* 12/31 요청: 마을 입구 표지판을 고급스럽게. 마을 성벽 종류(나무·돌·벽돌·대리석)에 맞춘 장식 간판 그림 위에 마을 이름을 쓴다 */
const SIGNP={wood:{w:300,h:303,cx:160,cy:158,pw:237,c:'#fff3d6',o:'rgba(60,28,8,.95)'},stone:{w:300,h:287,cx:145,cy:126,pw:205,c:'#ffeacc',o:'rgba(30,16,6,.95)'},brick:{w:300,h:300,cx:176,cy:151,pw:229,c:'#5a2a18',o:'rgba(255,246,226,.9)'},marble:{w:300,h:296,cx:153,cy:136,pw:250,c:'#5a4416',o:'rgba(255,252,240,.9)'}};
const TPATC=new WeakMap();
function tPat(k){const im=TTX[k];if(!im)return null;let m=TPATC.get(cx);if(!m){m={};TPATC.set(cx,m)}if(m[k]&&m[k].im===im)return m[k].p;let p=null;try{p=cx.createPattern(im,'repeat')}catch(e){}if(p&&k.startsWith('cobble')&&p.setTransform&&typeof DOMMatrix!=='undefined')try{p.setTransform(new DOMMatrix().scale(.55))}catch(e){}m[k]={im,p};return p}
/* 텍스처를 벽면 사다리꼴에 정확히 입힌다: a→b 바닥선, 높이 H, 텍스처 세로가 벽 높이에 맞게 */
function texFace(k,a,b,H,shade,u0){const im=TTX[k],p=tPat(k);if(!im||!p)return false;const dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1,s=H/im.height;
 cx.save();cx.beginPath();cx.moveTo(a[0],a[1]);cx.lineTo(b[0],b[1]);cx.lineTo(b[0],b[1]-H);cx.lineTo(a[0],a[1]-H);cx.closePath();cx.clip();
 cx.transform(dx/L*s,dy/L*s,0,s,a[0],a[1]-H);cx.fillStyle=p;cx.translate(-(u0||0)/s,0);cx.fillRect((u0||0)/s-2,0,L/s+4,im.height);cx.restore();
 if(shade){cx.save();cx.fillStyle=shade;cx.beginPath();cx.moveTo(a[0],a[1]);cx.lineTo(b[0],b[1]);cx.lineTo(b[0],b[1]-H);cx.lineTo(a[0],a[1]-H);cx.closePath();cx.fill();cx.restore()}
 return true}
const TDRAW={
 twall(d){const T=TOWN;if(!T)return;const st=T.th.wall,C=WALLC[st]||WALLC.stone;const H=st==='wood'?62:56;
  const ix=(CX-d.x),iy=(CY-d.y),il=Math.hypot(ix,iy)||1,tx=ix/il*18,ty=iy/il*18;
  const a=[PX(d.x1,d.y1),PY(d.x1,d.y1)],b=[PX(d.x2,d.y2),PY(d.x2,d.y2)],a2=[PX(d.x1+tx,d.y1+ty),PY(d.x1+tx,d.y1+ty)],b2=[PX(d.x2+tx,d.y2+ty),PY(d.x2+tx,d.y2+ty)];
  cx.save();cx.globalAlpha=nearFade(d.px,d.py,70);
  const front=(a[1]+b[1])>(a2[1]+b2[1]),fa=front?a:a2,fb=front?b:b2,ba=front?a2:a,bb=front?b2:b;
  const wk=T.wx&&TTX[T.wx]?T.wx:'wall_'+st;if(TTX[wk]){const WH=st==='wood'&&wk==='wall_wood'?76:80,k=wk,u0=(d.k||0)*Math.hypot(fb[0]-fa[0],fb[1]-fa[1]);
   // 뒷면·윗면·앞면 순서로: 앞면만 그림, 나머지는 어둡게
   texFace(k,ba,bb,WH,'rgba(20,14,8,.45)',u0);
   const top=[[fa[0],fa[1]-WH],[fb[0],fb[1]-WH],[bb[0],bb[1]-WH],[ba[0],ba[1]-WH]];
   if(st!=='wood'){cx.save();cx.beginPath();top.forEach(([x,y],i)=>i?cx.lineTo(x,y):cx.moveTo(x,y));cx.closePath();cx.clip();cx.fillStyle=tPat(k)||C[2];cx.fill();cx.fillStyle='rgba(40,28,16,.22)';cx.fill();cx.restore()}
   texFace(k,fa,fb,WH,null,u0);
   // 아래쪽 그늘·위쪽 빛 테두리
   cx.save();const g0=cx.createLinearGradient(0,(fa[1]+fb[1])/2-WH,0,(fa[1]+fb[1])/2);g0.addColorStop(0,'rgba(255,245,220,.10)');g0.addColorStop(.8,'rgba(0,0,0,0)');g0.addColorStop(1,'rgba(30,20,10,.28)');cx.fillStyle=g0;cx.beginPath();cx.moveTo(fa[0],fa[1]);cx.lineTo(fb[0],fb[1]);cx.lineTo(fb[0],fb[1]-WH);cx.lineTo(fa[0],fa[1]-WH);cx.closePath();cx.fill();cx.restore();
   if(st==='wood'){// 통나무 끝을 뾰족하게
    const n=Math.max(3,Math.round(Math.hypot(fb[0]-fa[0],fb[1]-fa[1])/13));for(let q=0;q<n;q++){const t=(q+.5)/n,x=fa[0]+(fb[0]-fa[0])*t,y=fa[1]+(fb[1]-fa[1])*t-WH;tPoly([[x-6,y+1],[x,y-11],[x+6,y+1]],q%2?'#8a6a48':'#9c7a52');cx.strokeStyle='rgba(40,25,12,.6)';cx.lineWidth=1;cx.beginPath();cx.moveTo(x-6,y+1);cx.lineTo(x,y-11);cx.lineTo(x+6,y+1);cx.stroke()}}
   else{// 톱니 모양 성가퀴: 벽과 같은 돌 그림
    const n=Math.max(2,Math.round(Math.hypot(fb[0]-fa[0],fb[1]-fa[1])/34)),mh=13,bx=(bb[0]-fb[0])*.55,by=(bb[1]-fb[1])*.55;
    for(let q=0;q<n;q++){const t1=(q+.18)/n,t2=(q+.72)/n,p1=[fa[0]+(fb[0]-fa[0])*t1,fa[1]+(fb[1]-fa[1])*t1-WH],p2=[fa[0]+(fb[0]-fa[0])*t2,fa[1]+(fb[1]-fa[1])*t2-WH];
     texFace(k,p1,p2,mh,null,u0+q*40);cx.save();cx.beginPath();cx.moveTo(p1[0],p1[1]-mh);cx.lineTo(p2[0],p2[1]-mh);cx.lineTo(p2[0]+bx,p2[1]-mh+by);cx.lineTo(p1[0]+bx,p1[1]-mh+by);cx.closePath();cx.fillStyle=tPat(k)||C[2];cx.fill();cx.fillStyle='rgba(40,28,16,.10)';cx.fill();cx.restore();
     cx.strokeStyle='rgba(30,20,10,.45)';cx.lineWidth=1;cx.beginPath();cx.moveTo(p1[0],p1[1]);cx.lineTo(p1[0],p1[1]-mh);cx.lineTo(p2[0],p2[1]-mh);cx.lineTo(p2[0],p2[1]);cx.stroke()}}
   cx.strokeStyle='rgba(30,20,10,.5)';cx.lineWidth=1.4;cx.beginPath();cx.moveTo(fa[0],fa[1]);cx.lineTo(fb[0],fb[1]);cx.stroke();cx.restore();return}
  if(st==='wood'){for(let q=0;q<=4;q++){const t=q/4,x=fa[0]+(fb[0]-fa[0])*t,y=fa[1]+(fb[1]-fa[1])*t;OL='#3a2a1c';rr(x-6,y-H,12,H,4,q%2?C[0]:C[2]);OL=null;tPoly([[x-6,y-H+2],[x,y-H-12],[x+6,y-H+2]],C[1])}cx.restore();return}
  tPoly([ba,bb,[bb[0],bb[1]-H],[ba[0],ba[1]-H]],C[1]);
  tPoly([fa,fb,[fb[0],fb[1]-H],[fa[0],fa[1]-H]],C[0]);
  tPoly([[fa[0],fa[1]-H],[fb[0],fb[1]-H],[bb[0],bb[1]-H],[ba[0],ba[1]-H]],C[2]);
  cx.strokeStyle='rgba(0,0,0,.18)';cx.lineWidth=1;for(let q=1;q<4;q++){const yy=H*q/4;cx.beginPath();cx.moveTo(fa[0],fa[1]-yy);cx.lineTo(fb[0],fb[1]-yy);cx.stroke();for(let s2=0;s2<3;s2++){const t=(s2+(q%2?.5:0))/3,x=fa[0]+(fb[0]-fa[0])*t,y=fa[1]+(fb[1]-fa[1])*t;cx.beginPath();cx.moveTo(x,y-yy);cx.lineTo(x,y-yy-H/4);cx.stroke()}}
  for(let q=0;q<3;q++){const t=(q+.25)/3,t2=(q+.65)/3,p1=[fa[0]+(fb[0]-fa[0])*t,fa[1]+(fb[1]-fa[1])*t-H],p2=[fa[0]+(fb[0]-fa[0])*t2,fa[1]+(fb[1]-fa[1])*t2-H];tPoly([p1,p2,[p2[0],p2[1]-10],[p1[0],p1[1]-10]],C[0]);tPoly([[p1[0],p1[1]-10],[p2[0],p2[1]-10],[p2[0]+(bb[0]-fb[0])*.6,p2[1]-10+(bb[1]-fb[1])*.6],[p1[0]+(bb[0]-fb[0])*.6,p1[1]-10+(bb[1]-fb[1])*.6]],C[2])}
  cx.strokeStyle='rgba(0,0,0,.35)';cx.lineWidth=1.4;cx.beginPath();cx.moveTo(fa[0],fa[1]);cx.lineTo(fb[0],fb[1]);cx.lineTo(fb[0],fb[1]-H);cx.lineTo(fa[0],fa[1]-H);cx.closePath();cx.stroke();cx.restore()},
 ttower(d){const T=TOWN;if(!T)return;const st=T.th.wall,C=WALLC[st]||WALLC.stone,s=d.s||1,x=d.px,y=d.py,rw=30*s,H=(st==='wood'?92:104)*s;cx.save();cx.globalAlpha=nearFade(x,y,60);shadow(x,y+3,rw*1.3,rw*.5);
  {const im=TTX['tower_'+st];if(im){const w=rw*2*(st==='wood'?1.9:1.55),h=w*im.height/im.width;cx.drawImage(im,x-w/2,y-h*.93,w,h);cx.restore();return}}
  const gr=cx.createLinearGradient(x-rw,0,x+rw,0);gr.addColorStop(0,C[1]);gr.addColorStop(.45,C[2]);gr.addColorStop(1,C[1]);cx.fillStyle=gr;cx.beginPath();cx.moveTo(x-rw,y-H);cx.lineTo(x-rw,y);cx.ellipse(x,y,rw,rw*.42,0,Math.PI,0,true);cx.lineTo(x+rw,y-H);cx.closePath();cx.fill();
  cx.strokeStyle='rgba(0,0,0,.18)';cx.lineWidth=1;for(let q=1;q<5;q++){cx.beginPath();cx.ellipse(x,y-H*q/5,rw,rw*.42,0,0,Math.PI);cx.stroke()}
  ell(x,y-H,rw+4,(rw+4)*.42,C[2]);for(let q=0;q<6;q++){const a=q*Math.PI/3+.3,bx=x+Math.cos(a)*rw,by=y-H+Math.sin(a)*rw*.42;if(Math.sin(a)>-.2)rr(bx-5,by-11,10,11,1,C[0])}
  cx.fillStyle=T.th.roof;cx.beginPath();cx.moveTo(x-rw-6,y-H-6);cx.lineTo(x,y-H-58*s);cx.lineTo(x+rw+6,y-H-6);cx.closePath();cx.fill();cx.fillStyle='rgba(255,255,255,.18)';cx.beginPath();cx.moveTo(x-rw*.2,y-H-6);cx.lineTo(x,y-H-58*s);cx.lineTo(x+rw*.25,y-H-6);cx.closePath();cx.fill();
  rr(x-4,y-H*.6,8,14,3,'#2a2230');
  const wv=Math.sin(now*3+d.v*9);cx.strokeStyle='#5a4a3a';cx.lineWidth=2;cx.beginPath();cx.moveTo(x,y-H-58*s);cx.lineTo(x,y-H-82*s);cx.stroke();cx.fillStyle=T.th.aw[0];cx.beginPath();cx.moveTo(x,y-H-82*s);cx.quadraticCurveTo(x+12,y-H-80*s+wv*3,x+24,y-H-76*s+wv*4);cx.lineTo(x,y-H-70*s);cx.closePath();cx.fill();cx.restore()},
 tgate(d){const T=TOWN;if(!T)return;const g=d.g,gw=96/T.R*1.08,C=WALLC[T.th.wall]||WALLC.stone,wood=T.th.wall==='wood';if(wood)return;const A=[],nx=Math.cos(g)*11,ny=Math.sin(g)*11;
  for(const sd of[-1,1]){const a=g+sd*gw;A.push([CX+Math.cos(a)*T.R,CY+Math.sin(a)*T.R])}const Hb=wood?60:62,Ht=Hb+(wood?26:34),nx2=nx*1.6,ny2=ny*1.6;
  const pr=(x,y,h)=>[PX(x,y),PY(x,y)-h];cx.save();cx.globalAlpha=nearFade(d.px,d.py,110)<1?.55:1;
  const f0=[pr(A[0][0]+nx2,A[0][1]+ny2,Hb),pr(A[1][0]+nx2,A[1][1]+ny2,Hb)],b0=[pr(A[0][0]-nx2,A[0][1]-ny2,Hb),pr(A[1][0]-nx2,A[1][1]-ny2,Hb)];const up=([x,y])=>[x,y-(Ht-Hb)];
  const front=(f0[0][1]+f0[1][1])>(b0[0][1]+b0[1][1]),F=front?f0:b0,Bk=front?b0:f0;
  const wk2=T.wx&&TTX[T.wx]?T.wx:'wall_'+T.th.wall;if(TTX[wk2]){const k=wk2,im=TTX[k],pt=tPat(k),G0=[F[0][0],F[0][1]+Hb],G1=[F[1][0],F[1][1]+Hb],dx=G1[0]-G0[0],dy=G1[1]-G0[1],L=Math.hypot(dx,dy)||1,HH=124,s=80/im.height,w=L*.5,u1=(L-w)/2,u2=u1+w,hA=58,cu=L/2;
   cx.save();cx.transform(dx/L,dy/L,0,1,G0[0],G0[1]);
   const arc=()=>{cx.moveTo(u1,0);cx.lineTo(u1,-hA);cx.arc(cu,-hA,w/2,Math.PI,0,false);cx.lineTo(u2,0);cx.closePath()};
   // 문 안쪽 어둠 + 반쯤 올린 쇠창살
   cx.beginPath();arc();const gi=cx.createLinearGradient(0,-hA-w/2,0,0);gi.addColorStop(0,'rgba(18,12,8,.92)');gi.addColorStop(1,'rgba(58,44,32,.72)');cx.fillStyle=gi;cx.fill();
   cx.save();cx.beginPath();arc();cx.clip();cx.strokeStyle='#2a2a30';cx.lineWidth=2.4;for(let u=u1+6;u<u2;u+=9){cx.beginPath();cx.moveTo(u,-hA-w/2);cx.lineTo(u,-hA+6);cx.stroke()}for(let v=-hA-w/2+6;v<-hA+6;v+=10){cx.beginPath();cx.moveTo(u1,v);cx.lineTo(u2,v);cx.stroke()}cx.restore();
   // 벽면(문 구멍만 빼고)
   cx.save();cx.beginPath();cx.rect(0,-HH,L,HH);arc();cx.clip('evenodd');cx.scale(s,s);cx.fillStyle=pt;cx.fillRect(-4,-HH/s-4,L/s+8,HH/s+8);cx.restore();
   const gs=cx.createLinearGradient(0,-HH,0,0);gs.addColorStop(0,'rgba(255,245,220,.10)');gs.addColorStop(1,'rgba(30,20,10,.25)');cx.save();cx.beginPath();cx.rect(0,-HH,L,HH);arc();cx.clip('evenodd');cx.fillStyle=gs;cx.fillRect(0,-HH,L,HH);cx.restore();
   // 아치 돌테두리와 머릿돌
   cx.beginPath();cx.arc(cu,-hA,w/2+5,Math.PI,0,false);cx.strokeStyle='rgba(40,28,16,.75)';cx.lineWidth=12;cx.stroke();cx.strokeStyle='#d9c9a3';cx.lineWidth=9;cx.stroke();
   cx.strokeStyle='rgba(60,44,28,.7)';cx.lineWidth=1.2;for(let q=0;q<=8;q++){const an=Math.PI+q*Math.PI/8;cx.beginPath();cx.moveTo(cu+Math.cos(an)*(w/2+.5),-hA+Math.sin(an)*(w/2+.5));cx.lineTo(cu+Math.cos(an)*(w/2+9.5),-hA+Math.sin(an)*(w/2+9.5));cx.stroke()}
   cx.fillStyle='#e6d8b4';cx.strokeStyle='rgba(50,36,20,.8)';cx.lineWidth=1.4;cx.beginPath();cx.moveTo(cu-7,-hA-w/2-12);cx.lineTo(cu+7,-hA-w/2-12);cx.lineTo(cu+5,-hA-w/2+1);cx.lineTo(cu-5,-hA-w/2+1);cx.closePath();cx.fill();cx.stroke();
   // 꼭대기 성가퀴
   const n=Math.max(3,Math.round(L/26));for(let q=0;q<n;q++){const a0=(q+.15)/n*L,a1=(q+.7)/n*L;cx.save();cx.beginPath();cx.rect(a0,-HH-14,a1-a0,14);cx.clip();cx.scale(s,s);cx.fillStyle=pt;cx.fillRect(a0/s-2,(-HH-16)/s,(a1-a0)/s+4,18/s);cx.restore();cx.strokeStyle='rgba(30,20,10,.5)';cx.lineWidth=1;cx.strokeRect(a0,-HH-14,a1-a0,14)}
   cx.strokeStyle='rgba(30,20,10,.55)';cx.lineWidth=1.4;cx.strokeRect(0,-HH,L,HH);
   // 깃발 두 개
   for(const uu of[L*.12,L*.88]){cx.fillStyle='#4a3a2a';cx.fillRect(uu-1,-HH-44,2,30);cx.fillStyle=T.th.roof||'#3a5a9a';cx.beginPath();cx.moveTo(uu+1,-HH-44);cx.lineTo(uu+16,-HH-39);cx.lineTo(uu+1,-HH-32);cx.closePath();cx.fill()}
   cx.restore();cx.restore();return}
  if(!texFace('wall_'+T.th.wall,F[0],F[1],Ht-Hb,null,0))tPoly([F[0],F[1],up(F[1]),up(F[0])],wood?'#7a5a3a':C[0]);else{cx.fillStyle='rgba(255,240,210,.08)';}tPoly([up(F[0]),up(F[1]),up(Bk[1]),up(Bk[0])],wood?'#9a7650':C[2]);tPoly([F[0],F[1],Bk[1],Bk[0]],'rgba(0,0,0,.25)');
  cx.strokeStyle='rgba(0,0,0,.4)';cx.lineWidth=1.4;cx.beginPath();cx.moveTo(F[0][0],F[0][1]);cx.lineTo(F[1][0],F[1][1]);cx.lineTo(up(F[1])[0],up(F[1])[1]);cx.lineTo(up(F[0])[0],up(F[0])[1]);cx.closePath();cx.stroke();
  if(!wood){cx.strokeStyle='rgba(0,0,0,.16)';cx.lineWidth=1;for(let q=1;q<6;q++){const t=q/6,x=F[0][0]+(F[1][0]-F[0][0])*t,y=F[0][1]+(F[1][1]-F[0][1])*t;cx.beginPath();cx.moveTo(x,y);cx.lineTo(x,y-(Ht-Hb));cx.stroke()}}
  const U=[up(F[0]),up(F[1]),up(Bk[1]),up(Bk[0])];if(!wood)for(let q=0;q<4;q++){const t=(q+.2)/4,t2=(q+.6)/4,L=(P0,P1,t)=>[P0[0]+(P1[0]-P0[0])*t,P0[1]+(P1[1]-P0[1])*t];const p1=L(U[0],U[1],t),p2=L(U[0],U[1],t2),p3=L(U[3],U[2],t2),p4=L(U[3],U[2],t);tPoly([p1,p2,[p2[0],p2[1]-9],[p1[0],p1[1]-9]],C[0]);tPoly([[p1[0],p1[1]-9],[p2[0],p2[1]-9],[p3[0],p3[1]-9],[p4[0],p4[1]-9]],C[2])}
  else{cx.strokeStyle='rgba(40,25,12,.5)';cx.lineWidth=1;for(let q=1;q<3;q++){const yy=(Ht-Hb)*q/3;cx.beginPath();cx.moveTo(F[0][0],F[0][1]-yy);cx.lineTo(F[1][0],F[1][1]-yy);cx.stroke()}}
  cx.fillStyle='rgba(0,0,0,.22)';const mx=(F[0][0]+F[1][0])/2,my=(F[0][1]+F[1][1])/2;cx.beginPath();cx.ellipse(mx,my+2,Math.hypot(F[1][0]-F[0][0],F[1][1]-F[0][1])*.42,7,Math.atan2(F[1][1]-F[0][1],F[1][0]-F[0][0]),0,Math.PI);cx.fill();cx.restore()},
 tsign(d){const x=d.px,y=d.py;{const st=TOWN&&TOWN.th&&TOWN.th.wall,im=TTX['sign_'+st],G=SIGNP[st];if(im&&G){const W=150,sc=W/G.w,H=G.h*sc;shadow(x,y+2,W*.36,10);cx.drawImage(im,x-W/2,y-H*.97,W,H);const tx=x-W/2+G.cx*sc,ty=y-H*.97+G.cy*sc,mw=G.pw*sc*.86;let fs=17;cx.font=`${fs}px "Do Hyeon", sans-serif`;while(fs>10&&cx.measureText(d.txt).width>mw){fs--;cx.font=`${fs}px "Do Hyeon", sans-serif`}cx.textAlign='center';cx.textBaseline='middle';cx.lineJoin='round';cx.lineWidth=3;cx.strokeStyle=G.o;cx.strokeText(d.txt,tx,ty+1);cx.fillStyle=G.c;cx.fillText(d.txt,tx,ty+1);cx.textBaseline='alphabetic';return}}shadow(x,y+2,14,5);OL='#3a2a1c';rr(x-3,y-46,6,46,2,'#7a5233');rr(x-40,y-62,80,22,4,'#a8743f');OL=null;cx.font='bold 11px "Do Hyeon", sans-serif';cx.textAlign='center';cx.fillStyle='#fff3d6';cx.fillText(d.txt,x,y-47)},
 tlamp(d){const x=d.px,y=d.py;shadow(x,y+1,8,3);OL='#2a2230';rr(x-2,y-52,4,52,2,'#3a3440');rr(x-6,y-64,12,14,3,'#4a4450');OL=null;const fl=.75+.25*Math.sin(now*6+d.v*20);circ(x,y-57,4,'#ffe08a');cx.globalCompositeOperation='lighter';cx.globalAlpha=Math.min(1,(.18*fl)*1.5);sglow(x,y-57,(26)*1.45,'#ffcf6b');cx.globalAlpha=1;cx.globalCompositeOperation='source-over'},
 tbench(d){const a=d.a||0,tx=-Math.sin(a),ty=Math.cos(a),nx=Math.cos(a),ny=Math.sin(a),L=30,D=9;const pr=(u,v,h)=>[PX(d.x+tx*u+nx*v,d.y+ty*u+ny*v),PY(d.x+tx*u+nx*v,d.y+ty*u+ny*v)-h];
  shadow(d.px,d.py+2,26,8);cx.strokeStyle='#4a3220';cx.lineWidth=3;cx.lineCap='round';for(const [u,v] of [[-L+4,-D+2],[L-4,-D+2],[-L+4,D-2],[L-4,D-2]]){const p0=pr(u,v,0),p1=pr(u,v,13);cx.beginPath();cx.moveTo(p0[0],p0[1]);cx.lineTo(p1[0],p1[1]);cx.stroke()}
  const s0=[pr(-L,-D,13),pr(L,-D,13),pr(L,D,13),pr(-L,D,13)];tPoly(s0,'#b07a42');const s1=[pr(-L,D,13),pr(L,D,13),pr(L,D,10),pr(-L,D,10)];tPoly(s1,'#7a5230');const s2=[pr(-L,-D,13),pr(-L,D,13),pr(-L,D,10),pr(-L,-D,10)];tPoly(s2,'#8a5e38');
  cx.strokeStyle='rgba(60,35,15,.5)';cx.lineWidth=1;for(const v of [-3,3]){const p0=pr(-L,v,13),p1=pr(L,v,13);cx.beginPath();cx.moveTo(p0[0],p0[1]);cx.lineTo(p1[0],p1[1]);cx.stroke()}
  for(const u of [-L+4,L-4]){const p0=pr(u,D,13),p1=pr(u,D,30);cx.strokeStyle='#5a3a22';cx.lineWidth=3;cx.beginPath();cx.moveTo(p0[0],p0[1]);cx.lineTo(p1[0],p1[1]);cx.stroke()}
  tPoly([pr(-L,D,22),pr(L,D,22),pr(L,D,30),pr(-L,D,30)],'#a8743f');cx.strokeStyle='rgba(60,35,15,.6)';cx.lineWidth=1;cx.beginPath();const b0=pr(-L,D,22),b1=pr(L,D,22),b2=pr(L,D,30),b3=pr(-L,D,30);cx.moveTo(b0[0],b0[1]);cx.lineTo(b1[0],b1[1]);cx.lineTo(b2[0],b2[1]);cx.lineTo(b3[0],b3[1]);cx.closePath();cx.stroke()},
 tstall(d){const T=TOWN;if(!T)return;const x=d.px,y=d.py,[c1,c2]=T.th.aw;shadow(x,y+3,46,14);
  OL='#3a2a1c';tPoly([[x-40,y-20],[x,y-36],[x+40,y-20],[x,y-4]],'#a8743f');tPoly([[x-40,y-20],[x,y-4],[x,y+6],[x-40,y-10]],'#7a5233');tPoly([[x,y-4],[x+40,y-20],[x+40,y-10],[x,y+6]],'#8a5e38');OL=null;
  rr(x-40,y-74,4,56,1,'#6a4428');rr(x+36,y-74,4,56,1,'#6a4428');
  for(let q=0;q<6;q++){const t0=q/6,t1=(q+1)/6;tPoly([[x-46+92*t0,y-74-10*Math.sin(t0*Math.PI)],[x-46+92*t1,y-74-10*Math.sin(t1*Math.PI)],[x-40+80*t1,y-58],[x-40+80*t0,y-58]],q%2?c2:c1)}
  cx.strokeStyle='rgba(0,0,0,.3)';cx.lineWidth=1;cx.beginPath();for(let q=0;q<=6;q++){const t=q/6;cx.moveTo(x-40+80*t,y-58);cx.quadraticCurveTo(x-40+80*t,y-52,x-40+80*t+6,y-56)}cx.stroke();
  tGoods(d.g,x,y-26,d.v)},
 tprop(d){tProp(d.k,d.px,d.py,d.v)}};
function tGoods(g,x,y,v){const r=seeded(Math.floor(v*1e6)+3);for(let q=0;q<5;q++){const gx=x-26+q*13,gy=y-4+((q%2)?4:-2);switch(g){
 case'cloth':OL='rgba(0,0,0,.35)';rr(gx-6,gy-8,12,9,3,['#e07aa0','#7ab0e0','#f0d070','#9ae07a','#c09ae0'][q]);OL=null;break;
 case'crate':OL='#4a3220';rr(gx-6,gy-10,12,10,1,'#b08a5a');OL=null;break;
 case'blade':cx.save();cx.translate(gx,gy);cx.rotate(-.5+q*.25);rr(-1.5,-16,3,16,1,'#dfe6ee');rr(-4,-1,8,2,1,'#8a6a3a');cx.restore();break;
 case'potion':circ(gx,gy-4,5,['#ff5a6a','#5ab0ff','#7aff9a','#c08aff','#ffd34a'][q]);rr(gx-1.5,gy-12,3,5,1,'#e8e8f0');break;
 case'ore':OL='#3a3440';ell(gx,gy-4,6,4,['#8a8a9a','#c07a4a','#e8c050','#7ad0e0','#a0a0b0'][q]);OL=null;break;
 case'gem':cx.fillStyle=['#ff5a8a','#5ad0ff','#7aff9a','#c08aff','#ffd34a'][q];cx.beginPath();cx.moveTo(gx,gy-12);cx.lineTo(gx+5,gy-6);cx.lineTo(gx,gy);cx.lineTo(gx-5,gy-6);cx.closePath();cx.fill();break;
 case'shield':OL='#2a3040';cx.fillStyle=['#5a6a90','#9a3a3a','#c9a040','#4a7a4a','#8a8aa0'][q];cx.beginPath();cx.moveTo(gx-6,gy-12);cx.lineTo(gx+6,gy-12);cx.lineTo(gx+6,gy-5);cx.quadraticCurveTo(gx,gy+2,gx-6,gy-5);cx.closePath();fo();OL=null;break;
 case'ingot':OL='#5a3a1a';rr(gx-6,gy-6,12,6,1,['#e8a040','#c0c0c8','#ffd34a','#e86a3a','#a0a0a8'][q]);OL=null;break;
 case'crystal':cx.fillStyle=['#8aa0ff','#c08aff','#7ae0ff','#b0b8ff','#e0a0ff'][q];cx.beginPath();cx.moveTo(gx-3,gy);cx.lineTo(gx,gy-14);cx.lineTo(gx+3,gy);cx.closePath();cx.fill();break;
 case'candle':rr(gx-2,gy-11,4,11,1,'#fff6e0');circ(gx,gy-13,2,'#ffcf4a');break;
 case'pelt':OL='#3a2a1c';ell(gx,gy-4,7,4,['#a07a5a','#8a6a4a','#d0c0a8','#6a5040','#b09070'][q]);OL=null;break}}}
function tProp(k,x,y,v){switch(k){
 case'anvil':shadow(x,y+2,20,6);OL='#1e2028';rr(x-14,y-10,28,10,2,'#3a3e4a');rr(x-18,y-20,36,10,3,'#4a4f5e');OL=null;rr(x-14,y-20,10,3,1,'#7a8090');break;
 case'furnace':shadow(x,y+3,26,8);OL='#3a1e18';rr(x-20,y-44,40,44,6,'#8a4a3a');OL=null;rr(x-10,y-22,20,16,4,'#2a1410');{const fl=.7+.3*Math.sin(now*9+v*9);cx.globalCompositeOperation='lighter';cx.globalAlpha=.6*fl;circ(x,y-14,12,'#ff8a2a');cx.globalAlpha=.2*fl;circ(x,y-16,34,'#ffb35c');cx.globalAlpha=1;cx.globalCompositeOperation='source-over'}for(let q=0;q<3;q++){const t=(now*.6+q/3+v)%1;cx.globalAlpha=.35*(1-t);circ(x+Math.sin(t*6)*6,y-50-t*50,6+t*12,'#8a8a90');cx.globalAlpha=1}break;
 case'cauldron':shadow(x,y+2,20,6);OL='#1e2028';ell(x,y-12,18,13,'#2e3240');OL=null;ell(x,y-20,15,4,['#7aff9a','#c08aff','#ff8a5a'][Math.floor(v*3)]);for(let q=0;q<3;q++){const t=(now*.8+q/3+v)%1;cx.globalAlpha=.5*(1-t);circ(x-6+q*6,y-24-t*30,3+t*5,['#a0ffb8','#e0b8ff','#ffc0a0'][Math.floor(v*3)]);cx.globalAlpha=1}break;
 case'barrel':shadow(x,y+2,14,5);OL='#3a2a1c';rr(x-11,y-26,22,26,6,'#9a6a3a');OL=null;rr(x-11,y-20,22,3,1,'#5a4a3a');rr(x-11,y-8,22,3,1,'#5a4a3a');break;
 case'crates':shadow(x,y+2,22,7);OL='#4a3220';rr(x-20,y-18,22,18,2,'#b08a5a');rr(x,y-14,18,14,2,'#a07a4a');rr(x-12,y-32,18,14,2,'#c09a6a');OL=null;break;
 case'cart':shadow(x,y+3,26,8);OL='#3a2a1c';rr(x-22,y-24,44,16,3,'#7a5a3a');circ(x-14,y-6,7,'#4a3a2a');circ(x+14,y-6,7,'#4a3a2a');OL=null;for(let q=0;q<4;q++)ell(x-14+q*9,y-26,6,4,['#8a8a9a','#c07a4a','#e8c050','#7ad0e0'][q]);break;
 case'rack':shadow(x,y+2,22,6);OL='#3a2a1c';rr(x-20,y-40,4,40,1,'#7a5233');rr(x+16,y-40,4,40,1,'#7a5233');rr(x-20,y-40,40,4,1,'#8a6238');OL=null;for(let q=0;q<4;q++)rr(x-15+q*8,y-36,6,22,2,['#e07aa0','#7ab0e0','#f0d070','#9ae07a'][q]);break;
 case'loom':shadow(x,y+2,22,6);OL='#3a2a1c';rr(x-20,y-34,40,6,2,'#8a6238');rr(x-20,y-34,4,34,1,'#7a5233');rr(x+16,y-34,4,34,1,'#7a5233');OL=null;cx.strokeStyle='#f0e6d0';cx.lineWidth=1;for(let q=0;q<9;q++){cx.beginPath();cx.moveTo(x-14+q*3.5,y-28);cx.lineTo(x-14+q*3.5,y-8);cx.stroke()}rr(x-15,y-18,30,6,1,'#c0587a');break;
 case'anchor':shadow(x,y+2,16,5);cx.strokeStyle='#4a5260';cx.lineWidth=4;cx.beginPath();cx.moveTo(x,y-40);cx.lineTo(x,y-6);cx.moveTo(x-10,y-32);cx.lineTo(x+10,y-32);cx.stroke();cx.beginPath();cx.arc(x,y-14,12,.2,Math.PI-.2);cx.stroke();circ(x,y-42,4,'#4a5260');break;
 case'gemstand':shadow(x,y+2,14,5);OL='#3a3040';rr(x-8,y-24,16,24,3,'#6a5a7a');OL=null;{const c=['#ff5a8a','#5ad0ff','#c08aff'][Math.floor(v*3)];cx.fillStyle=c;cx.beginPath();cx.moveTo(x,y-46);cx.lineTo(x+9,y-34);cx.lineTo(x,y-24);cx.lineTo(x-9,y-34);cx.closePath();cx.fill();cx.globalCompositeOperation='lighter';cx.globalAlpha=Math.min(1,(.25+.1*Math.sin(now*3+v*9))*1.5);sglow(x,y-35,(20)*1.45,c);cx.globalAlpha=1;cx.globalCompositeOperation='source-over'}break;
 case'statue':shadow(x,y+3,20,7);OL='#6a6670';rr(x-16,y-14,32,14,2,'#c8c4cc');OL=null;ell(x,y-36,9,16,'#e0dce6');circ(x,y-56,7,'#e8e4ee');cx.strokeStyle='#e0dce6';cx.lineWidth=4;cx.beginPath();cx.moveTo(x+6,y-44);cx.lineTo(x+14,y-62);cx.stroke();break;
 case'runestone':shadow(x,y+2,14,5);OL='#3a4060';cx.fillStyle='#6a7290';cx.beginPath();cx.moveTo(x-10,y);cx.lineTo(x-8,y-38);cx.lineTo(x+2,y-46);cx.lineTo(x+10,y-36);cx.lineTo(x+10,y);cx.closePath();fo();OL=null;cx.globalAlpha=.6+.4*Math.sin(now*2+v*9);cx.strokeStyle='#9ad0ff';cx.lineWidth=2;cx.beginPath();cx.moveTo(x-3,y-32);cx.lineTo(x+3,y-26);cx.lineTo(x-3,y-18);cx.lineTo(x+3,y-12);cx.stroke();cx.globalAlpha=1;break;
 case'bell':shadow(x,y+2,18,6);OL='#3a2a1c';rr(x-16,y-50,4,50,1,'#7a5233');rr(x+12,y-50,4,50,1,'#7a5233');rr(x-16,y-52,32,5,1,'#8a6238');OL=null;cx.fillStyle='#d0a040';cx.beginPath();cx.moveTo(x-8,y-26);cx.quadraticCurveTo(x-7,y-46,x,y-46);cx.quadraticCurveTo(x+7,y-46,x+8,y-26);cx.closePath();cx.fill();break;
 case'herbs':shadow(x,y+2,16,5);OL='#3a2a1c';rr(x-14,y-12,28,12,3,'#8a6238');OL=null;for(let q=0;q<5;q++)circ(x-10+q*5,y-14-(q%2)*3,4,['#7ad06a','#9ae07a','#5ab05a','#c0e07a','#6ac08a'][q]);break;
 case'mannequin':{shadow(x,y+2,14,5);const c=['#8a8aa0','#5a6a90','#9a3a3a'][Math.floor(v*3)];OL='#3a2a1c';rr(x-12,y-4,24,5,2,'#7a5233');rr(x-2,y-46,4,44,1,'#8a6238');OL='#20242e';cx.fillStyle=c;cx.beginPath();cx.moveTo(x-11,y-44);cx.lineTo(x+11,y-44);cx.lineTo(x+9,y-26);cx.quadraticCurveTo(x,y-20,x-9,y-26);cx.closePath();fo();ell(x-12,y-43,6,4,sh(c,.15));ell(x+12,y-43,6,4,sh(c,.15));cx.fillStyle=sh(c,.1);cx.beginPath();cx.arc(x,y-50,7,Math.PI,0);cx.lineTo(x+7,y-47);cx.lineTo(x-7,y-47);cx.closePath();fo();OL=null;rr(x-6,y-40,3,12,1,'rgba(255,255,255,.35)');break}
 case'hide':shadow(x,y+2,20,6);OL='#3a2a1c';rr(x-18,y-42,3,42,1,'#7a5233');rr(x+15,y-42,3,42,1,'#7a5233');rr(x-18,y-42,36,3,1,'#8a6238');OL=null;ell(x,y-24,13,16,'#a07a5a');ell(x,y-24,8,10,'#8a6a4a');break}}
{const _dd=drawDecor;drawDecor=function(d,z){const f=TDRAW[d.t];if(f){f(d,z);return}return _dd(d,z)}}
/* 12/31 요청 19번 큰 마을 다듬기: 검은 막대 가로등 → 철제·나무 가로등 그림, 광장 화분·깃발 */
{const _tl=TDRAW.tlamp;TDRAW.tlamp=function(d,z){const st=TOWN&&TOWN.th&&TOWN.th.wall,wd=st==='wood'||st==='brick',im=TTX[wd?'lamp_wood':'lamp_iron'];if(!im)return _tl(d,z);const x=d.px,y=d.py,H=wd?92:100,W=H*im.width/im.height;shadow(x,y+1,W*.35,5);cx.drawImage(im,x-W/2,y-H,W,H);
 const lx=x+(wd?W*.28:W*.22),ly=y-H*(wd?.74:.8),fl=.75+.25*Math.sin(now*6+(d.v||0)*20);cx.globalCompositeOperation='lighter';cx.globalAlpha=Math.min(1,(.22*fl)*1.5);sglow(lx,ly,(30)*1.45,'#ffcf6b');cx.globalAlpha=.5*fl;circ(lx,ly,6,'#fff2c0');cx.globalAlpha=1;cx.globalCompositeOperation='source-over'};
 TDRAW.tplant=function(d){const im=TTX.planter;if(!im)return;const x=d.px,y=d.py,W=86,H=W*im.height/im.width;shadow(x,y+2,W*.42,10);cx.drawImage(im,x-W/2,y-H*.82,W,H)};
 TDRAW.tbanner=function(d){const im=TTX.banner;if(!im)return;const x=d.px,y=d.py,H=120,W=H*im.width/im.height,sw=Math.sin(now*1.6+(d.v||0)*7)*.02;shadow(x,y+1,W*.3,5);cx.save();cx.translate(x,y);cx.transform(1,0,sw,1,0,0);cx.drawImage(im,-W/2,-H,W,H);cx.restore()}}
/* ---------- 지도: 성벽·길·집 ---------- */
{const _dwm=drawWorldMap;drawWorldMap=function(g,Wd,Hd,full){const o=_dwm(g,Wd,Hd,full);if(!TOWN||WMAP||!o)return o;const T=TOWN;g.save();mapXf(g,o.s,o.ox,o.oy);
 g.strokeStyle='rgba(200,190,170,.85)';g.lineWidth=T.RW*.8;g.beginPath();g.moveTo(CX-T.R,CY);g.lineTo(CX+T.R,CY);g.moveTo(CX,CY-T.R);g.lineTo(CX,CY+T.R);g.stroke();g.lineWidth=60;g.beginPath();g.arc(CX,CY,T.RR,0,7);g.stroke();
 g.fillStyle='rgba(210,200,180,.9)';g.beginPath();g.arc(CX,CY,T.PR,0,7);g.fill();
 g.fillStyle='rgba(205,120,95,.95)';for(const h of T.houses){g.fillRect(h.x-60*h.s,h.y-60*h.s,90*h.s,90*h.s)}
 g.strokeStyle='#f2e6c8';g.lineWidth=full?34:28;g.beginPath();g.arc(CX,CY,T.R,0,7);g.stroke();g.restore();
  for(const n of npcs){const [x,y]=mapPt(n.x,n.y,o.s,o.ox,o.oy);g.fillStyle=n.folk?'#ffffff':'#ffe08a';g.beginPath();g.arc(x,y,full?(n.folk?2.4:3.5):(n.folk?1.6:2.4),0,7);g.fill()}return o}}

/* ================= 던전 벽 다시 그리기 =================
   바닥 색에서 뽑은 돌색으로 벽돌을 한 장씩 쌓고, 윗면은 밝은 갓돌, 아래는 굽돌, 모서리 밝은 선,
   균열·이끼·물자국·벽걸이 횃불을 칸마다 정해진 무늬로 붙인다. 플레이어 앞(화면 아래쪽)의 벽은 반투명. */
function mixHex(a,b,t){const p=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];const A=p(a),B2=p(b);return'#'+A.map((v,i)=>Math.round(v+(B2[i]-v)*t).toString(16).padStart(2,'0')).join('')}
let DWC=null;function dwCols(z){if(DWC&&DWC.z===z)return DWC;let base=mixHex(mixHex(z.g||'#6d717c',z.path||'#8d919c',.45),'#a8a29c',.25);if(z.tc&&/^#[0-9a-f]{6}$/i.test(z.tc[0]))base=mixHex(base,z.tc[0],Math.min(.45,z.tc[1]*1.3));DWC={z,base,top:sh(base,.12),top2:sh(base,-.08),fr:sh(base,-.16),sd:sh(base,-.34),mor:sh(base,-.55),hi:sh(base,.3),pl:sh(base,-.45),moss:z.g2&&/[0-9a-f]{6}/i.test(z.g2)?sh(z.g2,-.2):'rgba(90,140,70,.6)',bricks:[sh(base,-.1),sh(base,-.2),sh(base,-.05),sh(base,-.26),sh(base,-.14)]};return DWC}
const DWH=100;
function dwFace(P0,P1,h,cols,seed,dark){/* P0→P1 바닥선, 위로 h */const rows=5,rh=h/rows;const dx=P1[0]-P0[0],dy=P1[1]-P0[1];
 cx.fillStyle=cols.mor;cx.beginPath();cx.moveTo(P0[0],P0[1]);cx.lineTo(P1[0],P1[1]);cx.lineTo(P1[0],P1[1]-h);cx.lineTo(P0[0],P0[1]-h);cx.closePath();cx.fill();
 for(let r=0;r<rows;r++){const n=r%2?3:2,off=r%2?-.5:0;for(let q=0;q<=n;q++){let u0=(q+off)/n,u1=(q+1+off)/n;if(u1<=0||u0>=1)continue;u0=Math.max(0,u0)+.012;u1=Math.min(1,u1)-.012;const y0=r*rh+1.2,y1=(r+1)*rh-1.2;
   const c=cols.bricks[(seed*7+r*5+q*3)%cols.bricks.length];const a=[P0[0]+dx*u0,P0[1]+dy*u0],b=[P0[0]+dx*u1,P0[1]+dy*u1];
   cx.fillStyle=dark?sh2(c):c;cx.beginPath();cx.moveTo(a[0],a[1]-y0);cx.lineTo(b[0],b[1]-y0);cx.lineTo(b[0],b[1]-y1);cx.lineTo(a[0],a[1]-y1);cx.closePath();cx.fill();
   cx.fillStyle='rgba(255,255,255,.10)';cx.beginPath();cx.moveTo(a[0],a[1]-y1);cx.lineTo(b[0],b[1]-y1);cx.lineTo(b[0],b[1]-y1+2);cx.lineTo(a[0],a[1]-y1+2);cx.closePath();cx.fill()}}
 /* 굽돌 */cx.fillStyle=cols.pl;cx.beginPath();cx.moveTo(P0[0],P0[1]+2);cx.lineTo(P1[0],P1[1]+2);cx.lineTo(P1[0],P1[1]-8);cx.lineTo(P0[0],P0[1]-8);cx.closePath();cx.fill();
 /* 아래쪽 그늘 */const gr=cx.createLinearGradient(0,(P0[1]+P1[1])/2-h,0,(P0[1]+P1[1])/2);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,.28)');cx.fillStyle=gr;cx.beginPath();cx.moveTo(P0[0],P0[1]);cx.lineTo(P1[0],P1[1]);cx.lineTo(P1[0],P1[1]-h);cx.lineTo(P0[0],P0[1]-h);cx.closePath();cx.fill()}
function sh2(c){return c}
function dwDeco(P0,P1,h,cols,seed){const mx=(P0[0]+P1[0])/2,my=(P0[1]+P1[1])/2;
 if(seed%7===1){/* 균열 */cx.strokeStyle='rgba(20,15,10,.55)';cx.lineWidth=1.4;cx.beginPath();let x=mx-6,y=my-h*.85;cx.moveTo(x,y);for(let i=0;i<4;i++){x+=((seed>>i)&1?5:-4);y+=h*.14;cx.lineTo(x,y)}cx.stroke()}
 if(seed%5===2){/* 이끼 */cx.fillStyle=cols.moss;for(let i=0;i<4;i++){const u=.2+i*.18;cx.beginPath();cx.ellipse(P0[0]+(P1[0]-P0[0])*u,P0[1]+(P1[1]-P0[1])*u-h+3,7,4,0,0,7);cx.fill()}cx.fillRect(mx-1,my-h+4,2,10+(seed%3)*5)}
 if(seed%6===4){/* 물자국 */const g=cx.createLinearGradient(0,my-h,0,my-h*.3);g.addColorStop(0,'rgba(20,30,40,.35)');g.addColorStop(1,'rgba(20,30,40,0)');cx.fillStyle=g;cx.fillRect(mx-5,my-h,10,h*.7)}}
function dwTorch(P0,P1,h,seed){const mx=(P0[0]+P1[0])/2,my=(P0[1]+P1[1])/2-h*.55;OL='#1e1a16';rr(mx-2,my-2,4,14,1,'#3a3430');rr(mx-6,my-6,12,6,2,'#5a4a3a');OL=null;const fl=Math.sin(now*14+seed)*1.5;circ(mx,my-11+fl*.3,6,'#ff9a3d');circ(mx,my-13+fl*.5,3.5,'#ffe08a');cx.globalCompositeOperation='lighter';cx.globalAlpha=Math.min(1,(.22+.05*Math.sin(now*9+seed))*1.5);sglow(mx,my-10,(42)*1.45,'#ffb35c');cx.globalAlpha=1;cx.globalCompositeOperation='source-over'}
drawWall=function(k){const n=WMAP.n,x=k%n,y=Math.floor(k/n),z=ZONES[S.zone],X0=x*CELL,Y0=y*CELL,X1=X0+CELL,Y1=Y0+CELL,h=DWH;
 const A=[PX(X0,Y0),PY(X0,Y0)],B=[PX(X1,Y0),PY(X1,Y0)],C=[PX(X1,Y1),PY(X1,Y1)],D=[PX(X0,Y1),PY(X0,Y1)];const cols=dwCols(z),seed=(x*73856093^y*19349663)>>>0;
 const pc=[PX(P.x,P.y),PY(P.x,P.y)];let al=1;const dyp=C[1]-pc[1];if(dyp>0&&dyp<300&&Math.abs(C[0]-pc[0])<170+dyp*.3)al=.5;
 const g=WMAP.g,open=i=>g[i]===1||g[i]===2||g[i]===3;cx.save();cx.globalAlpha=al;
 const fS=open(k+n),fE=open(k+1);
 if(fS)dwFace(D,C,h,cols,seed);if(fE){dwFace(C,B,h,cols,seed+3);cx.fillStyle='rgba(0,0,0,.22)';cx.beginPath();cx.moveTo(C[0],C[1]);cx.lineTo(B[0],B[1]);cx.lineTo(B[0],B[1]-h);cx.lineTo(C[0],C[1]-h);cx.closePath();cx.fill()}
 if(fS)dwDeco(D,C,h,cols,seed);if(fE)dwDeco(C,B,h,cols,seed>>3);
 /* 갓돌(윗면) */cx.fillStyle=cols.top2;cx.beginPath();cx.moveTo(A[0],A[1]-h);cx.lineTo(B[0],B[1]-h);cx.lineTo(C[0],C[1]-h);cx.lineTo(D[0],D[1]-h);cx.closePath();cx.fill();
 const ins=.16,lerp=(p,q,t)=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t],ce=[(A[0]+C[0])/2,(A[1]+C[1])/2];const Ai=lerp(A,ce,ins),Bi=lerp(B,ce,ins),Ci=lerp(C,ce,ins),Di=lerp(D,ce,ins);
 cx.fillStyle=cols.top;cx.beginPath();cx.moveTo(Ai[0],Ai[1]-h);cx.lineTo(Bi[0],Bi[1]-h);cx.lineTo(Ci[0],Ci[1]-h);cx.lineTo(Di[0],Di[1]-h);cx.closePath();cx.fill();
 cx.strokeStyle='rgba(0,0,0,.25)';cx.lineWidth=1;cx.beginPath();cx.moveTo((Ai[0]+Bi[0])/2,(Ai[1]+Bi[1])/2-h);cx.lineTo((Di[0]+Ci[0])/2,(Di[1]+Ci[1])/2-h);cx.stroke();
 cx.strokeStyle=cols.hi;cx.lineWidth=1.6;cx.beginPath();if(fS){cx.moveTo(D[0],D[1]-h);cx.lineTo(C[0],C[1]-h)}if(fE){cx.moveTo(C[0],C[1]-h);cx.lineTo(B[0],B[1]-h)}cx.stroke();
 if(fS&&fE){cx.strokeStyle='rgba(255,255,255,.22)';cx.lineWidth=2;cx.beginPath();cx.moveTo(C[0],C[1]);cx.lineTo(C[0],C[1]-h);cx.stroke()}
 if(fS&&seed%11===3)dwTorch(D,C,h,seed);else if(fE&&seed%13===5)dwTorch(C,B,h,seed);
 cx.restore()};

/* ================= 채집물은 배경 장식과 확실히 다르게 =================
   - 바닥에 종류 색의 빛 고리, 그림 둘레에 같은 색 빛 테두리, 반짝이 가루
   - 가까이 가면 이름표(🪓 벌목 나무 · ⛏ 광맥 · 🌿 약초 · 🌾 풀)와 남은 횟수
   - 다 캐면 그루터기·깨진 돌·새싹으로 바뀌고, 다시 자랄 때까지 둥근 시계가 찬다
   - 미니맵·전체 지도에 종류별 색 아이콘 */
const NFX={tree:{c:'#9be36a',n:'벌목 나무',ic:'🪓'},herb:{c:'#5fe0a0',n:'약초',ic:'🌿'},fiber:{c:'#f0d36a',n:'풀 덤불',ic:'🌾'},ore:{c:'#ffb35c',n:'광맥',ic:'⛏'}};
function nfxOf(n,z){const b=NFX[n.k]||NFX.ore;if(n.k==='ore'&&z&&z.go&&(z.go.silver>.3||z.go.mithril))return{c:'#9fd8ff',n:'은빛 광맥',ic:'⛏'};return b}
{const _dn=drawNode;drawNode=function(n,z){const on=n.left>0,f=nfxOf(n,z),x=n.px,y=n.py,t=now;
 if(!on){/* 다 캔 모습 */const big=n.k==='tree';shadow(x,y+1,big?20:12,big?7:4);
  if(n.k==='tree'){OL='#3a2a1c';ell(x,y-6,16,7,'#8a5e38');rr(x-16,y-6,32,8,3,'#7a5233');ell(x,y-14,16,7,'#c8a070');OL=null;cx.strokeStyle='rgba(120,80,40,.6)';cx.lineWidth=1;for(const r of[4,8,12]){cx.beginPath();cx.ellipse(x,y-14,r,r*.44,0,0,7);cx.stroke()}}
  else if(n.k==='ore'){OL='#3a3440';for(const [dx,dy,r] of[[-8,-3,6],[6,-4,5],[0,-9,4]])ell(x+dx,y+dy,r,r*.7,'#8a8a96');OL=null}
  else{cx.strokeStyle='#6a9a4a';cx.lineWidth=2;cx.beginPath();cx.moveTo(x,y);cx.quadraticCurveTo(x-2,y-6,x-5,y-9);cx.moveTo(x,y);cx.quadraticCurveTo(x+2,y-6,x+5,y-10);cx.stroke()}
  const p=1-Math.max(0,n.re||0)/18;cx.strokeStyle='rgba(0,0,0,.35)';cx.lineWidth=4;cx.beginPath();cx.arc(x,y-30,8,0,7);cx.stroke();cx.strokeStyle=f.c;cx.lineWidth=3;cx.beginPath();cx.arc(x,y-30,8,-Math.PI/2,-Math.PI/2+p*6.283);cx.stroke();return}
 /* 바닥 빛 고리 */const pu=.5+.5*Math.sin(t*3+n.v*9),rw=n.k==='tree'?34:22;cx.save();cx.globalAlpha=.35+pu*.3;cx.strokeStyle=f.c;cx.lineWidth=3;cx.beginPath();cx.ellipse(x,y+2,rw+pu*4,(rw+pu*4)*.42,0,0,7);cx.stroke();cx.globalAlpha=.16;cx.fillStyle=f.c;cx.beginPath();cx.ellipse(x,y+2,rw,rw*.42,0,0,7);cx.fill();cx.restore();
 /* 그림 + 빛 테두리 */cx.save();cx.shadowColor=f.c;cx.shadowBlur=10+pu*6;_dn(n,z);cx.restore();
 /* 반짝이 */cx.save();cx.globalCompositeOperation='lighter';for(let i=0;i<3;i++){const ph=(t*.7+i/3+n.v)%1,ax=x+Math.sin((i+n.v)*7)*16,ay=y-10-ph*(n.k==='tree'?70:34);cx.globalAlpha=(1-ph)*.8;circ(ax,ay,1.6+(1-ph)*1.4,f.c)}cx.restore();
 /* 가까우면 이름표 */const d=Math.hypot(P.x-n.x,P.y-n.y);if(d<420){const top=y-(n.k==='tree'?104:46),txt=`${f.ic} ${f.n}`;cx.save();cx.globalAlpha=Math.min(1,(420-d)/120);cx.font='bold 11px sans-serif';cx.textAlign='center';const w=cx.measureText(txt).width+14;OL=null;rr(x-w/2,top-14,w,18,8,'rgba(30,22,12,.78)');cx.strokeStyle=f.c;cx.lineWidth=1.2;cx.strokeRect(x-w/2+3,top-12,w-6,14);cx.fillStyle='#fff6d6';cx.fillText(txt,x,top-1);
  for(let i=0;i<3;i++)circ(x-8+i*8,top+9,2.6,i<n.left?f.c:'rgba(255,255,255,.25)');cx.restore()}}}
{const _dwm=drawWorldMap;drawWorldMap=function(g,Wd,Hd,full){const o=_dwm(g,Wd,Hd,full);if(!o)return o;const z=ZONES[S.zone];for(const n of nodes){if(n.left<=0)continue;const [a,b]=mapPt(n.x,n.y,o.s,o.ox,o.oy);if(a<0||b<0||a>Wd||b>Hd)continue;const f=nfxOf(n,z);g.fillStyle=f.c;g.strokeStyle='rgba(0,0,0,.7)';g.lineWidth=1;g.beginPath();if(n.k==='ore'){const r=full?4:2.6;g.moveTo(a,b-r);g.lineTo(a+r,b);g.lineTo(a,b+r);g.lineTo(a-r,b);g.closePath()}else g.arc(a,b,full?3.4:2.2,0,7);g.fill();g.stroke()}
 if(full){g.font='11px sans-serif';g.textAlign='left';g.fillStyle='#fff';const lg=[['ore','⛏ 광맥'],['tree','🪓 나무'],['herb','🌿 약초']];lg.forEach(([k,t],i)=>{g.fillStyle=NFX[k].c;g.beginPath();g.arc(14,Hd-16-i*16,4,0,7);g.fill();g.fillStyle='#fff';g.fillText(t,24,Hd-12-i*16)})}return o}}

/* ---------- 그리기 도구 (외곽선 있는 애니풍 스프라이트) ---------- */
let OL=null;const OLW=1.7;
const shC=new Map();
function sh(hex,a){const key=hex+a;let v=shC.get(key);if(v)return v;const n=parseInt(hex.slice(1),16);const f=c=>Math.round(a<0?c*(1+a):c+(255-c)*a);v=`rgb(${f(n>>16)},${f(n>>8&255)},${f(n&255)})`;shC.set(key,v);return v}
function sOL(){if(OL){cx.lineWidth=OLW;cx.strokeStyle=OL;cx.stroke()}}
function fo(){cx.fill();sOL()}
function ell(x,y,rx,ry,c,rot=0){cx.fillStyle=c;cx.beginPath();cx.ellipse(x,y,Math.max(.1,rx),Math.max(.1,ry),rot,0,Math.PI*2);cx.fill();sOL()}
function circ(x,y,r,c){cx.fillStyle=c;cx.beginPath();cx.arc(x,y,Math.max(.1,r),0,Math.PI*2);cx.fill();sOL()}
function rr(x,y,w,h,r,c){cx.fillStyle=c;cx.beginPath();cx.moveTo(x+r,y);cx.arcTo(x+w,y,x+w,y+h,r);cx.arcTo(x+w,y+h,x,y+h,r);cx.arcTo(x,y+h,x,y,r);cx.arcTo(x,y,x+w,y,r);cx.closePath();cx.fill();sOL()}
function nol(f){const o=OL;OL=null;f();OL=o}
function shadow(x,y,rx,ry){nol(()=>ell(x,y,rx,ry,'rgba(40,50,60,.22)'))}
function hl(x,y,rx,ry,a=.45){nol(()=>ell(x,y,rx,ry,`rgba(255,255,255,${a})`))}
function grad(x,y,r,c1,c2){const g=cx.createRadialGradient(x-r*.35,y-r*.4,r*.1,x,y,r);g.addColorStop(0,c1);g.addColorStop(1,c2);return g}
function eyes(x,y,s,f,col,blink){nol(()=>{for(const o of[-1,1]){const ex=x+o*s*1.15+f*s*.35;if(blink){cx.strokeStyle='#2b2140';cx.lineWidth=1.6;cx.beginPath();cx.moveTo(ex-s*.5,y);cx.lineTo(ex+s*.5,y);cx.stroke();continue}ell(ex,y,s*.55,s*.75,col||'#2b2140');circ(ex+s*.18,y-s*.3,s*.24,'#fff');circ(ex-s*.15,y+s*.3,s*.1,'rgba(255,255,255,.8)')}})}
const blinkAt=ph=>((now+ph)%3.7)<.12;

/* ---------- 바닥 무늬 (손으로 칠한 듯한 타일) ---------- */
let texCache=null;
function mkTile(z,kind){const c=document.createElement('canvas');c.width=c.height=160;const g=c.getContext('2d');if(!g||!g.arc)return null;const r=seeded(99+z.lv*7+kind.length);
 const base=kind==='path'?z.path:z.g;g.fillStyle=base;g.fillRect(0,0,160,160);
 const tx=z.dun?'stone':z.snow?'snow':(z.d.tree||z.d.reed)?'grass':'dirt';const t=kind==='path'?'dirt':tx;
 for(let i=0;i<46;i++){g.globalAlpha=.05+r()*.07;g.fillStyle=r()<.5?sh(base,.18):sh(base,-.14);g.beginPath();g.arc(r()*160,r()*160,6+r()*22,0,Math.PI*2);g.fill()}
 g.globalAlpha=1;
 if(t==='grass'){const cs=[sh(base,-.24),sh(base,-.12),sh(base,.1),sh(base,.22)];g.lineCap='round';for(let i=0;i<1500;i++){const x=r()*160,y=r()*160,l=2.5+r()*4,a=-Math.PI/2+(r()-.5)*.9;g.strokeStyle=cs[Math.floor(r()*4)];g.lineWidth=r()<.3?1.4:1;g.globalAlpha=.55+r()*.45;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l);g.stroke()}}
 else if(t==='dirt'){for(let i=0;i<420;i++){g.globalAlpha=.4+r()*.5;g.fillStyle=r()<.5?sh(base,-.18):sh(base,.2);g.beginPath();g.ellipse(r()*160,r()*160,.8+r()*2.2,.6+r()*1.4,r()*3,0,Math.PI*2);g.fill()}}
 else if(t==='stone'){for(let i=0;i<26;i++){const x=r()*160,y=r()*160,w=14+r()*22,h=10+r()*16;g.globalAlpha=.5;g.fillStyle=r()<.5?sh(base,.08):sh(base,-.06);g.strokeStyle=sh(base,-.3);g.lineWidth=1.2;g.beginPath();g.ellipse(x,y,w/2,h/2,r()*3,0,Math.PI*2);g.fill();g.stroke()}for(let i=0;i<200;i++){g.globalAlpha=.5;g.fillStyle=sh(base,r()<.5?-.25:.18);g.fillRect(r()*160,r()*160,1.4,1.4)}}
 else{for(let i=0;i<320;i++){g.globalAlpha=.35+r()*.5;g.fillStyle=r()<.7?'#c4d6e6':'#ffffff';g.beginPath();g.arc(r()*160,r()*160,.6+r()*1.6,0,Math.PI*2);g.fill()}}
 g.globalAlpha=1;try{return cx.createPattern(c,'repeat')}catch(e){return null}}
function groundTex(z){if(texCache&&texCache.z===z&&texCache.ctx===cx)return texCache;texCache={z,ctx:cx,p:(ART.ok&&artTile(z,'g'))||mkTile(z,'g'),pp:(ART.ok&&artTile(z,'path'))||mkTile(z,'path')};return texCache}
/* ---------- 배경 오브젝트 ---------- */
function drawDecor(d,z){if(ART.ok&&artDecor(d,z))return;const x=d.px,y=d.py,s=d.s;
 switch(d.t){
 case'grass':cx.lineCap='round';cx.strokeStyle=sh(z.g,-.22);cx.lineWidth=2.2;cx.beginPath();for(let i=-1;i<=1;i++){cx.moveTo(x+i*4,y);cx.quadraticCurveTo(x+i*5,y-6*s,x+i*7*s,y-10*s)}cx.stroke();cx.strokeStyle=sh(z.g,.18);cx.lineWidth=1;cx.beginPath();cx.moveTo(x+1,y);cx.lineTo(x+2*s,y-8*s);cx.stroke();break;
 case'snowgrass':cx.strokeStyle='#b9cfe0';cx.lineWidth=2;cx.lineCap='round';cx.beginPath();for(let i=-1;i<=1;i++){cx.moveTo(x+i*4,y);cx.lineTo(x+i*6*s,y-8*s)}cx.stroke();circ(x,y-9*s,2,'#fff');break;
 case'flower':{const pc=['#ff9ec7','#fff3a6','#ffffff','#a8d4ff','#ffc58a'][Math.floor(d.v*5)];cx.strokeStyle=sh(z.g,-.25);cx.lineWidth=1.4;for(let i=0;i<3;i++){const fx_=x+i*8-8,fy=y+(i%2)*5;cx.beginPath();cx.moveTo(fx_,fy+6);cx.lineTo(fx_,fy);cx.stroke();for(let p=0;p<5;p++)circ(fx_+Math.cos(p*1.26)*2.7,fy+Math.sin(p*1.26)*2.7,2.2,pc);circ(fx_,fy,1.5,'#ffcf4a')}break}
 case'tree':{shadow(x+4,y+2,28*s,9*s);OL='#4e3a2c';rr(x-5*s,y-28*s,10*s,30*s,3,'#a0703f');OL=sh(z.g,-.6);const c1=sh(z.g,-.34),c2=sh(z.g,-.2),c3=sh(z.g,-.06);circ(x,y-44*s,26*s,c1);circ(x-13*s,y-36*s,17*s,c1);circ(x+13*s,y-38*s,18*s,c2);circ(x+2*s,y-55*s,18*s,c2);OL=null;circ(x-4*s,y-58*s,10*s,c3);circ(x+10*s,y-46*s,8*s,c3);hl(x-8*s,y-62*s,6*s,3.5*s,.35);break}
 case'pine':{shadow(x+3,y+2,22*s,8*s);OL='#4e3a2c';rr(x-4*s,y-16*s,8*s,18*s,2,'#8a5e38');OL='#3d6a6a';for(let i=0;i<3;i++){const w=(24-i*6)*s,yy=y-14*s-i*17*s;cx.fillStyle=i%2?'#5f9a8e':'#4f8a80';cx.beginPath();cx.moveTo(x-w,yy);cx.lineTo(x,yy-26*s);cx.lineTo(x+w,yy);cx.closePath();fo();OL=null;cx.fillStyle='#fff';cx.beginPath();cx.moveTo(x-w*.55,yy-11*s);cx.lineTo(x,yy-26*s);cx.lineTo(x+w*.55,yy-11*s);cx.quadraticCurveTo(x,yy-15*s,x-w*.55,yy-11*s);cx.fill();OL='#3d6a6a'}OL=null;break}
 case'bush':shadow(x,y+2,18*s,6*s);OL=sh(z.g,-.6);circ(x-8*s,y-8*s,11*s,sh(z.g,-.28));circ(x+8*s,y-8*s,11*s,sh(z.g,-.24));circ(x,y-14*s,12*s,sh(z.g,-.15));OL='#9b2c45';for(let i=0;i<3;i++)circ(x-7*s+i*7*s,y-10*s+(i%2)*4,2.4,'#ff5c7a');OL=null;break;
 case'rock':shadow(x,y+2,18*s,6*s);OL='#5d6270';ell(x,y-8*s,17*s,12*s,z.snow?'#c8d4e2':'#a9adb8');OL=null;ell(x-3*s,y-12*s,10*s,5.5*s,z.snow?'#ffffff':'#c9ced8');if(!z.snow&&!z.dun)ell(x+7*s,y-3*s,6*s,3*s,'#8ec46f');break;
 case'reed':cx.strokeStyle='#5f9e5a';cx.lineWidth=2.4;cx.beginPath();for(let i=0;i<4;i++){cx.moveTo(x+i*5-7,y);cx.quadraticCurveTo(x+i*5-7,y-20*s,x+i*6-9,y-34*s)}cx.stroke();OL='#6b4a2c';for(let i=0;i<4;i++)ell(x+i*6-9,y-36*s,2.5,6,'#a7764a');OL=null;break;
 case'mush':OL='#8a5a4a';rr(x-3*s,y-12*s,6*s,12*s,2,'#fff5e6');ell(x,y-13*s,11*s,8*s,z.dun?'#7fd8c7':'#ff6b6b');OL=null;circ(x-4*s,y-15*s,2,'#fff');circ(x+4*s,y-14*s,2.3,'#fff');circ(x,y-18*s,1.6,'#fff');if(z.dun){cx.globalCompositeOperation='lighter';cx.globalAlpha=Math.min(1,(.14)*1.5);sglow(x,y-12*s,(16*s)*1.45,'#7fd8c7');cx.globalAlpha=1;cx.globalCompositeOperation='source-over'}break;
 case'stalag':shadow(x,y+2,16*s,6*s);OL='#3f4a46';cx.fillStyle=sh(z.g,-.2);cx.beginPath();cx.moveTo(x-14*s,y);cx.lineTo(x-3*s,y-44*s);cx.lineTo(x+2*s,y-36*s);cx.lineTo(x+6*s,y-26*s);cx.lineTo(x+13*s,y);cx.closePath();fo();OL=null;cx.fillStyle=sh(z.g,.12);cx.beginPath();cx.moveTo(x-9*s,y-4);cx.lineTo(x-3*s,y-40*s);cx.lineTo(x-1*s,y-6);cx.fill();break;
 case'crystal':cx.globalAlpha=.92;OL='#7a5fc0';cx.fillStyle=z.snow?'#b8e2ff':'#c9b3ff';cx.beginPath();cx.moveTo(x-10*s,y);cx.lineTo(x-6*s,y-30*s);cx.lineTo(x,y-38*s);cx.lineTo(x+5*s,y-26*s);cx.lineTo(x+10*s,y);cx.closePath();fo();OL=null;cx.fillStyle='#f3eeff';cx.beginPath();cx.moveTo(x-6*s,y-30*s);cx.lineTo(x,y-38*s);cx.lineTo(x-1*s,y-4*s);cx.fill();cx.globalAlpha=1;if(z.dun){cx.globalCompositeOperation='lighter';cx.globalAlpha=Math.min(1,(.18+.08*Math.sin(now*2+d.v*9))*1.5);sglow(x,y-18*s,(26*s)*1.45,'#b49cff');cx.globalAlpha=1;cx.globalCompositeOperation='source-over'}break;
 case'torch':OL='#3b2b20';rr(x-3,y-34,6,34,2,'#7a5233');OL=null;{const fl=Math.sin(now*14+d.v*9)*2;circ(x,y-38+fl*.3,7,'#ff9a3d');circ(x,y-40+fl*.5,4,'#ffe08a');cx.globalCompositeOperation='lighter';cx.globalAlpha=Math.min(1,(.25)*1.5);sglow(x,y-38,(34)*1.45,'#ffb35c');cx.globalAlpha=1;cx.globalCompositeOperation='source-over'}break;
 case'camp':shadow(x,y+3,40,13);OL='#5a3a24';for(let i=0;i<5;i++)rr(x-22+i*9,y-6,7,9,3,'#8a5a34');OL=null;{const fl=Math.sin(now*12)*3;circ(x,y-14+fl*.2,13,'#ff8a3d');circ(x,y-20+fl*.4,8,'#ffd26b');circ(x,y-24,4,'#fff6cf');cx.globalCompositeOperation='lighter';cx.globalAlpha=Math.min(1,(.22)*1.5);sglow(x,y-18,(80)*1.45,'#ffb35c');cx.globalAlpha=1;cx.globalCompositeOperation='source-over'}break;
 case'fount':shadow(x,y+4,64,22);OL='#8a93a8';ell(x,y,60,24,'#e2e5ee');OL=null;ell(x,y-4,52,19,'#9ee0f5');hl(x-14,y-8,16,4,.7);OL='#8a93a8';rr(x-7,y-46,14,42,4,'#eef1f7');OL=null;{const gl=.6+.4*Math.sin(now*3);cx.globalAlpha=gl*.5;circ(x,y-58,22,'#fff3a6');cx.globalAlpha=1;OL='#c78a00';cx.fillStyle='#ffd34a';cx.beginPath();for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2+now*.5,r=i%2?6:13;cx.lineTo(x+Math.cos(a)*r,y-58+Math.sin(a)*r)}cx.closePath();fo();OL=null}
  for(let i=0;i<3;i++){const p=((now*.8+i/3)%1);nol(()=>circ(x+Math.cos(i*2.1)*30*p,y-6-Math.sin(p*Math.PI)*20,2.2,'rgba(255,255,255,.85)'))}break;
 case'house':case'shop':drawHouse(x,y,d.roof,d.t==='shop');break;
 }}
function drawHouse(x,y,roof,shop){const s=44,h=46,ax=2*s*IA,ay=2*s*IB;
 shadow(x+6,y+6,ax+12,ay+6);OL='#7a5a4a';
 cx.fillStyle='#f0e0c6';cx.beginPath();cx.moveTo(x-ax,y);cx.lineTo(x,y+ay);cx.lineTo(x,y+ay-h);cx.lineTo(x-ax,y-h);cx.closePath();fo();
 cx.fillStyle='#fff7ea';cx.beginPath();cx.moveTo(x,y+ay);cx.lineTo(x+ax,y);cx.lineTo(x+ax,y-h);cx.lineTo(x,y+ay-h);cx.closePath();fo();
 OL=null;cx.strokeStyle='#b8926b';cx.lineWidth=3;cx.beginPath();cx.moveTo(x-ax,y-h*.5);cx.lineTo(x,y+ay-h*.5);cx.lineTo(x+ax,y-h*.5);cx.moveTo(x-ax*.5,y+ay*.5);cx.lineTo(x-ax*.5,y+ay*.5-h);cx.stroke();
 cx.fillStyle='#cfbb98';cx.beginPath();cx.moveTo(x-ax,y);cx.lineTo(x,y+ay);cx.lineTo(x+ax,y);cx.lineTo(x+ax,y-6);cx.lineTo(x,y+ay-6);cx.lineTo(x-ax,y-6);cx.closePath();cx.fill();
 OL='#5a3a24';const dx=ax*.45,dy=ay*.55;cx.fillStyle='#b07a46';cx.beginPath();cx.moveTo(x+dx-9,y+ay-dy+3);cx.lineTo(x+dx+9,y+ay-dy-3);cx.lineTo(x+dx+9,y+ay-dy-36);cx.lineTo(x+dx-9,y+ay-dy-30);cx.closePath();fo();
 OL='#7a5a4a';cx.fillStyle='#a8dcff';cx.beginPath();cx.moveTo(x-ax*.72,y+ay*.28-14);cx.lineTo(x-ax*.38,y+ay*.62-14);cx.lineTo(x-ax*.38,y+ay*.62-31);cx.lineTo(x-ax*.72,y+ay*.28-31);cx.closePath();fo();
 OL='#b0405a';for(let i=0;i<3;i++)circ(x-ax*.66+i*ax*.12,y+ay*.34-12+i*ay*.12,2.6,i%2?'#ff9ec7':'#ffd34a');
 const top=y-h,ex=10,apex=top-ay-34;OL=sh(roof,-.55);
 rr(x+ax*.3,apex+8,10,24,2,'#a3866a');
 cx.fillStyle=sh(roof,-.18);cx.beginPath();cx.moveTo(x-ax-ex,top+2);cx.lineTo(x,top+ay+ex*.6);cx.lineTo(x,apex);cx.closePath();fo();
 cx.fillStyle=roof;cx.beginPath();cx.moveTo(x,top+ay+ex*.6);cx.lineTo(x+ax+ex,top+2);cx.lineTo(x,apex);cx.closePath();fo();
 OL=null;cx.strokeStyle='rgba(255,255,255,.35)';cx.lineWidth=2;for(let i=1;i<4;i++){const k=i/4;cx.beginPath();cx.moveTo(x+(ax+ex)*k,apex+(top+2-apex)*k);cx.lineTo(x,apex+(top+ay+ex*.6-apex)*k);cx.stroke()}
 if(shop){OL='#c75400';rr(x-30,apex-28,60,22,8,'#ffffff');OL=null;cx.fillStyle='#e8590c';cx.font='17px "Do Hyeon", sans-serif';cx.textAlign='center';cx.fillText('공방',x,apex-12);OL='#2b2d42';rr(x+ax+8,y-12,24,10,3,'#6b7280');rr(x+ax+15,y-4,10,10,2,'#4b5563');OL=null;const fl=Math.sin(now*10)*2;nol(()=>{circ(x+ax+20,y-18+fl*.3,4,'#ff9a3d')})}
 OL=null}
function drawNode(n,z){if(!(n.left>0))return; /* 다 캔 자리는 아무것도 남기지 않고, 다시 자라면 나타난다 */if(ART.ok&&artNode(n,z))return;const x=n.px,y=n.py,on=n.left>0;cx.globalAlpha=on?1:.5;
 if(n.k==='tree'){shadow(x+3,y+2,24,8);OL='#4e3a2c';rr(x-6,y-30,12,32,3,'#8a5a34');if(on){OL=z.snow?'#3d6a6a':'#2e6b33';const c=z.snow?['#5f9a8e','#6fae9f','#86c2b4']:['#4caf50','#5cbf5c','#7bd47b'];circ(x,y-48,24,c[0]);circ(x-12,y-40,16,c[1]);circ(x+12,y-42,17,c[1]);OL=null;circ(x+4,y-58,12,c[2]);for(let i=0;i<3;i++)circ(x-10+i*10,y-44+(i%2)*6,3,'#ff7a7a')}else rr(x-8,y-6,16,8,3,'#b07a46')}
 else if(n.k==='herb'){shadow(x,y+2,16,5);OL='#1f6b2c';cx.fillStyle='#3fa34d';for(let i=0;i<5;i++){cx.beginPath();cx.ellipse(x+(i-2)*5,y-9,3.5,10,(i-2)*.3,0,Math.PI*2);fo()}if(on)for(let i=0;i<3;i++)circ(x+(i-1)*7,y-19+(i%2)*3,3,z.gh>0?'#7fd8ff':'#ffffff')}
 else if(n.k==='fiber'){cx.strokeStyle='#4f9a3c';cx.lineWidth=3;cx.lineCap='round';cx.beginPath();for(let i=0;i<6;i++){cx.moveTo(x+(i-2.5)*4,y);cx.quadraticCurveTo(x+(i-2.5)*5,y-18,x+(i-2.5)*8,y-(on?28:10))}cx.stroke();if(on){cx.strokeStyle='#a6e08a';cx.lineWidth=1.2;cx.beginPath();cx.moveTo(x,y);cx.lineTo(x+3,y-24);cx.stroke()}}
 else{shadow(x,y+2,22,7);OL='#4b5160';ell(x,y-10,22,15,'#8f96a3');OL=null;ell(x-6,y-15,12,7,'#b4bac6');if(on){const c=z.go.mithril?'#8fe0ff':z.go.silver>.3?'#e6f0ff':'#d9b26b';OL='rgba(0,0,0,.25)';circ(x+8,y-9,3.2,c);circ(x-8,y-6,2.6,c);circ(x+2,y-17,2.3,c)}}
 OL=null;cx.globalAlpha=1;
 if(on){const tw=(Math.sin(now*4+n.v*9)+1)/2;cx.globalAlpha=.5+tw*.5;cx.fillStyle='#fffbd1';const sx=x+12,sy=y-(n.k==='tree'?72:30)-tw*4;cx.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4,r=i%2?2:6;cx.lineTo(sx+Math.cos(a)*r,sy+Math.sin(a)*r)}cx.fill();cx.globalAlpha=1}}

/* ---------- 캐릭터 ---------- */
const OUTF={tunic:['#7fb2ff','#5a8fe0','#ffffff'],robe:['#9ee07a','#5fb14a','#fff6c9'],leather:['#c98b55','#9c6436','#f2d3a3'],plate:['#dfe5ee','#9aa7b8','#ffd34a'],scale:['#ff9f7a','#e0704f','#ffe08a'],silk:['#c9b8ff','#8f7ad6','#ffffff'],frost:['#cfeaff','#7cb8e8','#ffffff']};
const METAL={1:'#d6a76a',2:'#e0a45a',3:'#eef3f9',4:'#9fe3ff',5:'#d8f2ff'},ORB={1:'#9be36b',2:'#7fe6ff',3:'#ff8f6b',4:'#ffcf7a',5:'#bfe8ff'};
function drawWeapon(la,bob){const it=S.eq.weapon,b=it?B[it.b]:null,wt=b?b.wt:'fist',t=b?b.t:1;const hx=7,hy=-15+bob;let a;
 const prog=P.swing>0?1-P.swing/.22:0;
 if(wt==='sword'||wt==='fist'){a=P.spin>0?now*28:P.swing>0?la-1.5+3*prog:-1.05}else if(wt==='bow')a=P.swing>0||P.tg?la:-.5;else a=P.swing>0?la:-1.35;
 cx.save();cx.translate(hx,hy);cx.rotate(a);
 if(wt==='fist'){OL='#4a3346';circ(3,0,4,'#ffe2c8');OL=null;cx.restore();return}
 const gc=GR[it.g].c,glow=it.g>=2||it.e>=3;
 if(glow){cx.globalCompositeOperation='lighter';cx.globalAlpha=Math.min(.6,.12+it.e*.03+it.g*.06);for(let i=0;i<4;i++)nol(()=>circ(10+i*7,0,7+it.e*.45,gc));cx.globalAlpha=1;cx.globalCompositeOperation='source-over'}
 OL='#3b2b3a';
 if(wt==='sword'){const L=18+t*4;rr(-4,-1.8,9,3.6,1.5,'#7a4a2a');rr(4,-5.5,3,11,1.5,'#f0c75e');cx.fillStyle=METAL[t];cx.beginPath();cx.moveTo(7,-3);cx.lineTo(7+L,-2);cx.lineTo(12+L,0);cx.lineTo(7+L,2);cx.lineTo(7,3);cx.closePath();fo();OL=null;cx.strokeStyle='rgba(255,255,255,.85)';cx.lineWidth=1;cx.beginPath();cx.moveTo(8,-1);cx.lineTo(6+L,-.6);cx.stroke();if(it.e>=15){cx.fillStyle=gc;nol(()=>circ(7+L*.5,0,2,'#fff'))}}
 else if(wt==='bow'){OL=null;cx.strokeStyle='#3b2b3a';cx.lineWidth=5;cx.beginPath();cx.arc(-4,0,15,-1.15,1.15);cx.stroke();cx.strokeStyle=t>=3?'#6a6fb8':'#b07a46';cx.lineWidth=3;cx.beginPath();cx.arc(-4,0,15,-1.15,1.15);cx.stroke();cx.strokeStyle='#fff';cx.lineWidth=1;cx.beginPath();cx.moveTo(-4+15*Math.cos(-1.15),15*Math.sin(-1.15));cx.lineTo(P.swing>0?-8:-4+15*Math.cos(1.15)-2,0);cx.lineTo(-4+15*Math.cos(1.15),15*Math.sin(1.15));cx.stroke();if(t>=2){OL='#3b2b3a';circ(-4+15*Math.cos(-1.15),15*Math.sin(-1.15),2.5,gc);circ(-4+15*Math.cos(1.15),15*Math.sin(1.15),2.5,gc)}}
 else{OL=null;cx.lineCap='round';cx.strokeStyle='#3b2b3a';cx.lineWidth=5.5;cx.beginPath();cx.moveTo(-10,0);cx.lineTo(24,0);cx.stroke();cx.strokeStyle='#a0703f';cx.lineWidth=3.4;cx.beginPath();cx.moveTo(-10,0);cx.lineTo(24,0);cx.stroke();const oc=ORB[t]||'#9be36b';cx.globalAlpha=.4+.2*Math.sin(now*5);circ(28,0,9,oc);cx.globalAlpha=1;OL='#3b2b3a';circ(28,0,5.5,oc);OL=null;circ(26.5,-1.5,1.8,'#fff')}
 OL=null;cx.restore()}
function animeEye(ex,ey,s,blink,iris='#6a4bb0'){if(blink){cx.strokeStyle='#3a2b4a';cx.lineWidth=1.8;cx.beginPath();cx.arc(ex,ey+s*.2,s*.55,Math.PI*1.1,Math.PI*1.9);cx.stroke();return}
 ell(ex,ey,s*.62,s*.9,'#ffffff');ell(ex,ey+s*.1,s*.5,s*.75,iris);ell(ex,ey+s*.25,s*.42,s*.45,sh(iris,.35));ell(ex,ey+s*.05,s*.24,s*.38,'#2b1f3d');circ(ex+s*.18,ey-s*.32,s*.24,'#fff');circ(ex-s*.2,ey+s*.4,s*.1,'#fff');
 cx.strokeStyle='#2b1f3d';cx.lineWidth=2;cx.lineCap='round';cx.beginPath();cx.ellipse(ex,ey,s*.66,s*.92,0,Math.PI*1.12,Math.PI*1.88);cx.stroke()}
function drawProp(k,la){cx.save();cx.translate(7,-15);OL='#3b2b3a';
 if(k==='hammer'){cx.rotate(-1.1+Math.sin(now*2)*.08);rr(-2,-2,22,4,2,'#8a5a34');rr(18,-7,10,14,2,'#7d8590');hl(20,-5,3,2,.5)}
 else if(k==='spear'){cx.rotate(-1.45);rr(-14,-1.8,50,3.6,1.5,'#8a5a34');cx.fillStyle='#e9eef5';cx.beginPath();cx.moveTo(36,-5);cx.lineTo(48,0);cx.lineTo(36,5);cx.closePath();fo()}
 else if(k==='staff'){cx.rotate(-1.35);rr(-10,-1.8,36,3.6,1.5,'#a0703f');OL='#3b2b3a';circ(28,0,6,'#bfe8ff');nol(()=>{cx.globalCompositeOperation='lighter';cx.globalAlpha=.35+.2*Math.sin(now*4);circ(28,0,11,'#9fd8ff');cx.globalAlpha=1;cx.globalCompositeOperation='source-over'})}
 else if(k==='basket'){rr(-4,-2,16,11,4,'#c98b55');OL=null;cx.strokeStyle='#9c6436';cx.lineWidth=1;for(let i=0;i<3;i++){cx.beginPath();cx.moveTo(-3,1+i*3);cx.lineTo(11,1+i*3);cx.stroke()}circ(0,-3,3,'#4caf50');circ(5,-4,3,'#7fd8ff');circ(9,-3,2.6,'#3fa34d')}
 OL=null;cx.restore()}
/* 2등신 캐릭터: 주인공·마을 사람·미리보기가 함께 씀 */
function drawChibi(o){const{x,y,f,back,bob,mv}=o;const sway=Math.sin(now*3+(o.walk||0))*(mv?3:1.2);
 const hair=o.hair,hairD=sh(hair,-.3),hairL=sh(hair,.4),skin=o.skin;const O=o.look?OUTF[o.look]:[o.cloth,sh(o.cloth,-.28),'#ffffff'];
 cx.save();cx.translate(x,y);cx.scale(f*(o.sc||1),(o.sc||1));if(o.dead){cx.rotate(1.3);cx.translate(-10,4)}
 OL='#4a3346';
 const cape=o.look&&!['robe','tunic','silk'].includes(o.look);
 const drawCape=()=>{if(!cape)return;cx.fillStyle=sh(O[1],-.12);cx.beginPath();cx.moveTo(-8,-22+bob);cx.lineTo(8,-22+bob);cx.quadraticCurveTo(12,-10+bob,8-sway,-1);cx.lineTo(-13-sway,-2);cx.quadraticCurveTo(-13,-12+bob,-8,-22+bob);cx.closePath();fo()};
 const hs=o.hs|0,hy=-35;
 const longBack=()=>{if(hs===1){cx.fillStyle=hairD;cx.beginPath();cx.moveTo(-14,hy-4);cx.quadraticCurveTo(-18-sway*.6,hy+16,-13-sway,hy+28+bob);cx.lineTo(13-sway,hy+28+bob);cx.quadraticCurveTo(18-sway*.6,hy+16,14,hy-4);cx.closePath();fo()}};
 if(!back){drawCape();longBack()}
 const lg=mv?Math.sin(o.walk)*3.5:0;rr(-7,-10+lg,6,10-lg,2.5,o.boot);rr(1,-10-lg,6,10+lg,2.5,o.boot);
 if(back&&o.wep)o.wep();
 cx.translate(0,bob);
 if(o.look==='robe'||o.look==='silk'){cx.fillStyle=O[1];cx.beginPath();cx.moveTo(-9,-20);cx.lineTo(9,-20);cx.lineTo(12.5,-4);cx.lineTo(-12.5,-4);cx.closePath();fo()}
 cx.fillStyle=grad(0,-16,13,sh(O[0],.25),O[0]);cx.beginPath();cx.moveTo(-3,-23);cx.arcTo(9,-23,9,-7,6);cx.arcTo(9,-7,-9,-7,5);cx.arcTo(-9,-7,-9,-23,5);cx.arcTo(-9,-23,9,-23,6);cx.closePath();fo();
 OL=null;cx.fillStyle=O[1];cx.fillRect(-9,-13,18,3.5);cx.fillStyle=O[2];cx.fillRect(-2,-13.5,4,4.5);ell(0,-22.5,6,2.4,O[2]);cx.fillStyle='rgba(0,0,0,.12)';cx.fillRect(2,-22,7,14);
 if(o.apron){cx.fillStyle='#8a5a34';cx.fillRect(-6,-17,12,13);cx.fillStyle='#a0703f';cx.fillRect(-6,-17,12,2)}
 OL='#4a3346';
 if(['plate','scale','frost'].includes(o.look)){circ(-9,-20,4.6,O[1]);circ(9,-20,4.6,O[1]);hl(-10,-21.5,2,1.2,.6)}
 if(!o.look&&!o.npc){OL=null;cx.fillStyle='#ff7a7a';cx.beginPath();cx.moveTo(-6,-22);cx.lineTo(6,-22);cx.lineTo(0,-15);cx.fill();OL='#4a3346'}
 circ(-9,-14,3.5,o.glove);
 if(back){longBack()}
 if(!back&&hs===0){cx.fillStyle=hairD;cx.beginPath();cx.moveTo(-10,hy-8);cx.quadraticCurveTo(-24-sway,hy+2,-18-sway,hy+16);cx.quadraticCurveTo(-12,hy+6,-8,hy+2);cx.closePath();fo()}
 if(hs===2)for(const s of[-1,1]){cx.fillStyle=hair;cx.beginPath();cx.moveTo(s*12,hy-6);cx.quadraticCurveTo(s*(26+sway*.5),hy+2,s*(20+sway),hy+22+bob*.5);cx.quadraticCurveTo(s*14,hy+8,s*11,hy+2);cx.closePath();fo();circ(s*13,hy-6,3,'#ff7aa8')}
 if(hs===4){circ(-3,hy-17,8,hairD);nol(()=>circ(-5,hy-19,2.5,hairL))}
 cx.fillStyle=grad(0,hy,16,hair,hairD);cx.beginPath();cx.arc(0,hy,15.5,0,Math.PI*2);fo();
 if(!back){OL='#7a4a40';circ(1.5,hy+1.5,13,skin);OL=null;nol(()=>ell(-4,hy+6,6,4,'rgba(255,255,255,.18)'));const bl=blinkAt(o.ph||0);animeEye(6.5,hy+3.5,4.6,bl,o.eye);animeEye(-2.5,hy+3.5,4.6,bl,o.eye);ell(10.5,hy+8.5,2.6,1.4,'rgba(255,120,150,.45)');ell(-6,hy+8.5,2.6,1.4,'rgba(255,120,150,.45)');cx.strokeStyle='#a0525a';cx.lineWidth=1.2;cx.beginPath();cx.arc(3,hy+9.5,1.8,.2,Math.PI-.2);cx.stroke();OL='#4a3346'}
 cx.fillStyle=grad(-3,hy-8,18,hairL,hair);cx.beginPath();cx.moveTo(-14.5,hy+4);cx.quadraticCurveTo(-16.5,hy-16,0,hy-16.5);cx.quadraticCurveTo(16.5,hy-16,15,hy+3);
 if(back){cx.lineTo(14,hy+11);cx.quadraticCurveTo(0,hy+14,-14,hy+11)}
 else if(hs===3){cx.lineTo(13,hy-4);cx.lineTo(10,hy+3);cx.lineTo(7,hy-7);cx.lineTo(3,hy+1);cx.lineTo(0,hy-8);cx.lineTo(-4,hy);cx.lineTo(-8,hy-7);cx.lineTo(-11,hy+1);cx.lineTo(-13,hy-3)}
 else{cx.lineTo(12.5,hy-2);cx.lineTo(9.5,hy+2);cx.lineTo(6.5,hy-4.5);cx.lineTo(2.5,hy+.5);cx.lineTo(-1.5,hy-5.5);cx.lineTo(-5.5,hy-.5);cx.lineTo(-9.5,hy-5);cx.lineTo(-12,hy+2)}
 cx.closePath();fo();
 if(hs===3){cx.fillStyle=hair;for(const [a,b] of [[-8,-14],[0,-17],[8,-14]]){cx.beginPath();cx.moveTo(a-5,hy+b+4);cx.lineTo(a+(a?a*.4:2),hy+b-9);cx.lineTo(a+5,hy+b+4);cx.closePath();fo()}}
 if(back&&hs===0){cx.fillStyle=hairD;cx.beginPath();cx.moveTo(-6,hy+6);cx.quadraticCurveTo(-14-sway,hy+22,-8-sway,hy+30);cx.quadraticCurveTo(-2,hy+18,4,hy+6);cx.closePath();fo()}
 else if(!back&&hs!==3){cx.fillStyle=hair;cx.beginPath();cx.moveTo(12,hy-2);cx.quadraticCurveTo(16,hy+6,13,hy+13+(hs===1?8:0));cx.quadraticCurveTo(11,hy+6,10,hy);cx.closePath();fo()}
 OL=null;cx.strokeStyle='rgba(255,255,255,.55)';cx.lineWidth=2;cx.beginPath();cx.arc(0,hy-4,11,Math.PI*1.15,Math.PI*1.5);cx.stroke();
 if(hs!==3){cx.strokeStyle=hair;cx.lineWidth=2.4;cx.lineCap='round';cx.beginPath();cx.moveTo(1,hy-16);cx.quadraticCurveTo(6,hy-27,11,hy-22+Math.sin(now*4)*1.5);cx.stroke()}
 OL='#4a3346';
 const L=o.head;if(L){if(L==='cap'){cx.fillStyle='#b8794a';cx.beginPath();cx.arc(0,hy-6,15.5,Math.PI,0);fo();rr(-4,hy-8,24,4,2,'#9c6436');circ(-5,hy-21,3,'#ff7a7a')}
  else if(L==='helm'){cx.fillStyle=grad(-4,hy-12,16,'#f3f6fb','#b8c2d2');cx.beginPath();cx.arc(0,hy-5,16.5,Math.PI,0);fo();rr(-17,hy-7,34,5,2,'#9aa7b8');rr(-1.5,hy-23,3,9,1.5,'#ff8a3d')}
  else if(L==='hood'){cx.fillStyle='#b9a6f2';cx.beginPath();cx.arc(0,hy-3,17,Math.PI*1.02,-.02);cx.lineTo(16,hy+8);cx.lineTo(12,hy+2);cx.quadraticCurveTo(0,hy-14,-12,hy+2);cx.lineTo(-16,hy+8);cx.closePath();fo()}
  else if(L==='leaf'){cx.fillStyle='#5cbf5c';cx.beginPath();cx.ellipse(4,hy-17,12,5,-.3,0,Math.PI*2);fo();cx.fillStyle='#7bd47b';cx.beginPath();cx.ellipse(-6,hy-16,8,4,.5,0,Math.PI*2);fo()}
  else{cx.fillStyle='#e8f6ff';cx.beginPath();cx.moveTo(-13,hy-10);for(let i=0;i<=6;i++)cx.lineTo(-13+i*26/6,hy-10-(i%2?11:4));cx.lineTo(13,hy-10);cx.closePath();fo();OL=null;circ(0,hy-18,2.5,'#7cc9ff');OL='#4a3346'}}
 if(!back){if(o.wep)o.wep();else if(o.prop)drawProp(o.prop)}
 OL=null;cx.restore()}
function playerLook(){const L=S.look,body=S.eq.body?B[S.eq.body.b]:null,head=S.eq.head?B[S.eq.head.b]:null;
 const ft=S.eq.feet?B[S.eq.feet.b].t:0,ht=S.eq.hands?B[S.eq.hands.b].t:0,skin=LOOK.skin[L.skin]||LOOK.skin[0];
 return{hair:HAIRS[L.hair]||HAIRS[0],hs:L.hs,eye:LOOK.eye[L.eye]||LOOK.eye[0],skin,cloth:LOOK.cloth[L.cloth]||LOOK.cloth[0],look:body?body.look:null,head:head?head.look:null,
  boot:ft>=5?'#9fd3ff':ft>=4?'#a48fe0':ft>=3?'#6fb7ff':ft?'#9a6436':'#7a5a44',glove:ht>=5?'#cfeaff':ht>=4?'#c9b8ff':ht>=3?'#cfd6e2':ht?'#b8794a':skin}}
function drawPlayer(){const x=PX(P.x,P.y),y=PY(P.x,P.y);let al=1;if(P.dead>0)al=.45;else if(P.inv>0&&P.dash<=0&&Math.floor(now*18)%2)al=.6;
 const sa=sang(P.face),cs=Math.cos(sa),sn=Math.sin(sa);if(Math.abs(cs)>.22||P._f==null)P._f=cs>=0?1:-1;if(sn<-.52)P._bk=true;else if(sn>-.3)P._bk=false;const f=P._f,back=!!P._bk,la=Math.atan2(Math.sin(sa),f*Math.cos(sa));
 let maxE=0;for(const [k] of SLOTS)if(S.eq[k])maxE=Math.max(maxE,S.eq[k].e);
 if(maxE>=10&&P.dead<=0){const gc=S.eq.weapon?GR[S.eq.weapon.g].c:'#ffd34a';cx.save();cx.globalCompositeOperation='lighter';cx.globalAlpha=.35+.15*Math.sin(now*4);cx.strokeStyle=gc;cx.lineWidth=3;cx.setLineDash([10,8]);cx.lineDashOffset=-now*30;cx.beginPath();cx.ellipse(x,y,26,10,0,0,Math.PI*2);cx.stroke();cx.setLineDash([]);if(maxE>=15)for(let i=0;i<5;i++){const a=now*2+i*1.256;nol(()=>circ(x+Math.cos(a)*24,y-24+Math.sin(a)*8-Math.sin(now*3+i)*6,2.2,'#fff'))}cx.restore()}
 if(P.slow>0){cx.globalAlpha=.6;cx.strokeStyle='#e8e2ff';cx.lineWidth=1;for(let i=0;i<6;i++){cx.beginPath();cx.moveTo(x,y-14);cx.lineTo(x+Math.cos(i)*18,y-14+Math.sin(i)*12);cx.stroke()}cx.globalAlpha=1}
 shadow(x,y+1,15,5.5);cx.globalAlpha=al;
 const mv=P.moving&&P.dead<=0;const bob=mv?-(0.5-0.5*Math.cos(4*Math.PI*(((P.walk/(Math.PI*2))%1)-.125)))*2.2:Math.sin(now*2.5)*.8;
 if(!(ART.ok&&artPlayer(x,y,f,back,bob,mv,la)))drawChibi(Object.assign(playerLook(),{x,y,f,back,bob,mv,walk:P.walk,dead:P.dead>0,wep:()=>drawWeapon(la,bob)}));cx.globalAlpha=1;
 if(P.gather){const p=P.gather.t/P.gather.d;cx.strokeStyle='rgba(43,45,66,.5)';cx.lineWidth=7;cx.beginPath();cx.arc(x,y-72,11,0,Math.PI*2);cx.stroke();cx.strokeStyle='#8fe08a';cx.lineWidth=5;cx.beginPath();cx.arc(x,y-72,11,-Math.PI/2,-Math.PI/2+p*Math.PI*2);cx.stroke()}}
function drawNPC(n){const x=n.px,y=n.py;shadow(x,y+1,15,5.5);const L=n.lk,bob=Math.sin(now*2.2+n.ph)*.8;
 const fc=Math.abs(P.x-n.x)+Math.abs(P.y-n.y)<260?(PX(P.x,P.y)>x?1:-1):n.face;
 if(!(ART.ok&&artNPC(n,fc)))drawChibi({x,y,f:fc,back:false,bob,mv:false,walk:0,hair:L.hair,hs:L.hs,eye:L.eye,skin:L.skin,cloth:L.cloth,look:L.look,head:L.head,boot:'#8a5a34',glove:L.skin,prop:n.prop,apron:n.k==='dorna',npc:1,ph:n.ph});
 const mk=npcMark(n);if(mk){const by=y-74+Math.sin(now*4+n.ph)*3;OL='#2b2d42';circ(x,by,10,mk==='!'?'#ffd34a':mk==='?'?'#8fe08a':'#dfe3ec');OL=null;cx.fillStyle='#2b2d42';cx.font='15px "Do Hyeon", sans-serif';cx.textAlign='center';cx.fillText(mk,x,by+5)}}
/* ---------- 몬스터 ---------- */
function drawMob(m){const x=PX(m.x,m.y),y=PY(m.x,m.y),r=m.r,t=now+m.ph;const da=m.dead?Math.max(0,m.dt/.45):1;cx.globalAlpha=da;const col=m.hit>0?'#ffffff':m.d.col,f=m.vx<0?-1:1,ln=m.lunge>0?f*6:0,bl=blinkAt(m.ph);
 const sc=m.dead?1+(1-da)*.4:1;
 shadow(x,y+2,r*1.05,r*.38);
 if(!(ART.ok&&artMob(m,x,y,f,da,sc))){cx.save();cx.translate(x+ln,y);cx.scale(sc,m.dead?2-sc:1);const X=0,Y=0;
 OL=m.hit>0?'#ffffff':sh(m.d.col,-.62);
 switch(m.d.dr){
 case'blob':{const sq=Math.sin(t*6)*.08,v=m.d.v,w=v==='frog'?1.25:1;cx.fillStyle=grad(X,Y-r*.9,r*1.1,sh(col,.3),col);cx.beginPath();cx.ellipse(X,Y-r*(.9-sq),r*(1+sq)*w,r*(.9-sq),0,0,Math.PI*2);fo();hl(X-r*.35,Y-r*1.3,r*.32,r*.18,.55);
  if(v==='moss'){OL='#2e6b33';cx.fillStyle='#4caf50';cx.beginPath();cx.ellipse(X-4,Y-r*1.75,4,8,-.6,0,Math.PI*2);fo();cx.beginPath();cx.ellipse(X+4,Y-r*1.75,4,8,.6,0,Math.PI*2);fo();eyes(X+f*r*.15,Y-r*.95,r*.2,f,null,bl)}
  else if(v==='ice'){OL='#5a9fd6';cx.fillStyle='#e6f6ff';cx.beginPath();cx.moveTo(X-5,Y-r*1.6);cx.lineTo(X,Y-r*2.3);cx.lineTo(X+5,Y-r*1.6);cx.closePath();fo();eyes(X+f*r*.15,Y-r*.95,r*.2,f,'#2a4a7a',bl)}
  else{circ(X-r*.45,Y-r*1.55,r*.33,col);circ(X+r*.45,Y-r*1.55,r*.33,col);eyes(X,Y-r*1.55,r*.38,f*.2,null,bl);OL=null;cx.strokeStyle='rgba(0,0,0,.35)';cx.lineWidth=1.5;cx.beginPath();cx.arc(X,Y-r*.95,r*.5,.3,Math.PI-.3);cx.stroke()}break}
 case'beast':{const lg=Math.sin(t*(m.aggro?14:6))*3,v=m.d.v,dk=sh(m.d.col,-.25);
  for(const o of[-.55,.45])rr(X+o*r-2,Y-r*.4+(o<0?lg:-lg)*.4,5,r*.45,2,dk);
  if(v==='fox'||v==='wolf'){cx.fillStyle=col;cx.beginPath();cx.ellipse(X-f*r*1.05,Y-r*.95,r*.75,r*.35,-f*.7,0,Math.PI*2);fo();nol(()=>circ(X-f*r*1.55,Y-r*1.35,r*.22,v==='wolf'?'#cfe6ff':'#fff'))}
  if(v==='drake'){cx.fillStyle=dk;for(let i=0;i<4;i++){cx.beginPath();cx.moveTo(X-f*r*.6+f*i*r*.35,Y-r*1.45);cx.lineTo(X-f*r*.45+f*i*r*.35,Y-r*1.9);cx.lineTo(X-f*r*.3+f*i*r*.35,Y-r*1.45);cx.closePath();fo()}const o=OL;OL=null;cx.strokeStyle=o;cx.lineWidth=r*.3+3;cx.lineCap='round';cx.beginPath();cx.moveTo(X-f*r*.9,Y-r*.8);cx.quadraticCurveTo(X-f*r*1.6,Y-r*.6,X-f*r*1.8,Y-r*1.1);cx.stroke();cx.strokeStyle=col;cx.lineWidth=r*.3;cx.stroke();OL=o}
  cx.fillStyle=grad(X,Y-r*.95,r*1.2,sh(col,.25),col);cx.beginPath();cx.ellipse(X,Y-r*.95,r*1.1,r*.65,0,0,Math.PI*2);fo();const hx=X+f*r*.85,hy=Y-r*1.45;circ(hx,hy,r*.62,col);
  if(v==='bunny'){for(const o of[-.25,.2]){cx.fillStyle=col;cx.beginPath();cx.ellipse(hx+o*r,hy-r*.85,r*.17,r*.55,o,0,Math.PI*2);fo();nol(()=>ell(hx+o*r,hy-r*.85,r*.08,r*.35,'#ffc7d6'))}cx.fillStyle='#ffd34a';cx.beginPath();cx.moveTo(hx-r*.08,hy-r*.5);cx.lineTo(hx+f*r*.05,hy-r*.95);cx.lineTo(hx+r*.12,hy-r*.5);cx.closePath();fo()}
  else if(v==='fox'||v==='wolf'){cx.fillStyle=col;for(const o of[-.4,.3]){cx.beginPath();cx.moveTo(hx+o*r-r*.18,hy-r*.35);cx.lineTo(hx+o*r,hy-r*1);cx.lineTo(hx+o*r+r*.2,hy-r*.35);cx.closePath();fo()}if(v==='wolf')nol(()=>ell(hx,hy+r*.25,r*.4,r*.2,'#dbeaff'))}
  hl(X-r*.4,Y-r*1.25,r*.35,r*.15,.4);eyes(hx+f*r*.12,hy,r*.18,f,v==='fox'?'#ffe066':v==='drake'?'#5b2b1b':v==='wolf'?'#3d6fb3':null,bl);nol(()=>ell(hx+f*r*.42,hy+r*.2,r*.08,r*.06,'#ff8fa3'));break}
 case'bat':{const fl=Math.sin(t*16),by=Y-r*2.1+Math.sin(t*4)*4;cx.fillStyle=sh(m.d.col,-.18);for(const s of[-1,1]){cx.beginPath();cx.moveTo(X+s*r*.5,by);cx.quadraticCurveTo(X+s*r*1.6,by-r*(1+fl*.7),X+s*r*2.2,by-r*.2);cx.quadraticCurveTo(X+s*r*1.5,by+r*.1,X+s*r*.6,by+r*.4);cx.closePath();fo()}cx.fillStyle=grad(X,by,r,sh(col,.3),col);cx.beginPath();cx.arc(X,by,r*.9,0,Math.PI*2);fo();hl(X-r*.3,by-r*.35,r*.25,r*.15,.5);eyes(X+f*r*.15,by,r*.25,f,null,bl);break}
 case'wisp':{const fy=Y-r*1.7+Math.sin(t*3)*5;cx.globalCompositeOperation='lighter';cx.globalAlpha=da*.25;nol(()=>circ(X,fy,r*1.8,m.d.col));cx.globalCompositeOperation='source-over';cx.globalAlpha=da*.92;cx.fillStyle=grad(X,fy,r*1.2,'#ffffff',col);cx.beginPath();cx.arc(X,fy,r,Math.PI,0);for(let i=0;i<=4;i++){const xx=X+r-i*r/2;cx.lineTo(xx,fy+r*1.1+(i%2?-r*.25:r*.15)*Math.sin(t*5+i))}cx.closePath();fo();cx.globalAlpha=da;eyes(X+f*r*.2,fy,r*.24,f,'#3a3a6a',bl);break}
 case'golem':{const dk=sh(m.d.col,-.15);rr(X-r*.95,Y-r*1.5,r*1.9,r*1.3,r*.4,col);rr(X-r*.6,Y-r*2.2,r*1.2,r*.85,r*.3,sh(m.d.col,.12));for(const s of[-1,1])rr(X+s*r*1.05-r*.25,Y-r*1.35+Math.sin(t*4+s)*2,r*.5,r*.9,r*.2,dk);hl(X-r*.5,Y-r*1.3,r*.4,r*.2,.35);nol(()=>{cx.globalCompositeOperation='lighter';circ(X,Y-r*.95,r*.36,m.t==='icegolem'?'rgba(140,220,255,.5)':'rgba(255,170,90,.5)');cx.globalCompositeOperation='source-over';circ(X,Y-r*.95,r*.2,m.t==='icegolem'?'#bff0ff':'#ffd08a')});eyes(X+f*r*.1,Y-r*1.8,r*.14,f,'#3a2b2b',bl);break}
 case'shroom':{const b=Math.abs(Math.sin(t*7))*3;rr(X-r*.4,Y-r*.95-b,r*.8,r*.95,r*.3,'#fff2e0');for(const o of[-1,1])rr(X+o*r*.3-3,Y-r*.3,6,r*.35,2,'#f2d9bf');cx.fillStyle=grad(X,Y-r*1.2-b,r*1.2,sh(col,.3),col);cx.beginPath();cx.ellipse(X,Y-r*1.15-b,r*1.15,r*.75,0,Math.PI,0);cx.quadraticCurveTo(X,Y-r*.85-b,X-r*1.15,Y-r*1.15-b);cx.closePath();fo();nol(()=>{circ(X-r*.45,Y-r*1.45-b,r*.17,'#fff');circ(X+r*.3,Y-r*1.6-b,r*.13,'#fff');circ(X+r*.6,Y-r*1.25-b,r*.1,'#fff')});eyes(X+f*r*.12,Y-r*.6-b,r*.16,f,null,bl);break}
 case'spider':{const lg=Math.sin(t*14);const o=OL;OL=null;cx.strokeStyle=o;cx.lineWidth=4.5;cx.lineCap='round';for(let i=0;i<4;i++)for(const s of[-1,1]){const a=(i-1.5)*.45,kx=X+s*r*(1+i*.15),ky=Y-r*.9+Math.sin(t*14+i+s)*3;cx.beginPath();cx.moveTo(X+s*r*.4,Y-r*.7);cx.quadraticCurveTo(kx,ky-r*.5,X+s*r*(1.4+i*.1),Y-r*.05+(i-1.5)*3);cx.stroke()}cx.strokeStyle=sh(m.d.col,-.25);cx.lineWidth=2.4;for(let i=0;i<4;i++)for(const s of[-1,1]){const kx=X+s*r*(1+i*.15),ky=Y-r*.9+Math.sin(t*14+i+s)*3;cx.beginPath();cx.moveTo(X+s*r*.4,Y-r*.7);cx.quadraticCurveTo(kx,ky-r*.5,X+s*r*(1.4+i*.1),Y-r*.05+(i-1.5)*3);cx.stroke()}OL=o;
  cx.fillStyle=grad(X-f*r*.4,Y-r*.9,r,sh(col,.3),col);cx.beginPath();cx.ellipse(X-f*r*.4,Y-r*.95,r*.85,r*.7,0,0,Math.PI*2);fo();circ(X+f*r*.5,Y-r*.85,r*.5,sh(col,.1));nol(()=>{cx.globalCompositeOperation='lighter';circ(X-f*r*.45,Y-r*1.1,r*.3,'rgba(220,200,255,.6)');cx.globalCompositeOperation='source-over'});eyes(X+f*r*.62,Y-r*.9,r*.13,f,'#ff6b9a',bl);break}}
 OL=null;cx.restore();}OL=null;cx.globalAlpha=1;
 if(m.ch&&!m.ch.go){cx.globalAlpha=.5+.5*Math.sin(now*30);nol(()=>circ(x,y-r*2.4,6,'#ff4d4d'));cx.globalAlpha=1}
 if(m.boss&&!m.dead){const cy_=y-r*(m.d.dr==='bat'?3.2:m.d.dr==='wisp'?3:2.6);OL='#9c6a00';cx.fillStyle='#ffcf4a';cx.beginPath();cx.moveTo(x-12,cy_);cx.lineTo(x-12,cy_-12);cx.lineTo(x-6,cy_-6);cx.lineTo(x,cy_-14);cx.lineTo(x+6,cy_-6);cx.lineTo(x+12,cy_-12);cx.lineTo(x+12,cy_);cx.closePath();fo();OL=null}
 if(!m.dead&&!m.boss&&m.hp<m.mhp){const w=r*2.2,by=y-r*(m.d.dr==='bat'?3.4:2.7);rr(x-w/2-1,by-1,w+2,7,3,'rgba(43,45,66,.7)');rr(x-w/2,by,w*Math.max(0,m.hp/m.mhp),5,2.5,'#ff5c7a')}}
function drawLoot(L){const x=PX(L.x,L.y),y=PY(L.x,L.y),it=L.it;const c=GR[it.g].c,b=Math.sin(now*4+L.x)*3;if(it.g>=1){const h=60+it.g*24;const gr=cx.createLinearGradient(0,y-h,0,y);gr.addColorStop(0,'rgba(255,255,255,0)');gr.addColorStop(1,c);cx.globalAlpha=.55;cx.fillStyle=gr;cx.fillRect(x-5-it.g,y-h,10+it.g*2,h);cx.globalAlpha=1}
 if(it.u){const h=150;const gr=cx.createLinearGradient(0,y-h,0,y);gr.addColorStop(0,'rgba(255,255,255,0)');gr.addColorStop(1,'#ff7ad9');cx.globalAlpha=.6+.2*Math.sin(now*5);cx.fillStyle=gr;cx.fillRect(x-9,y-h,18,h);cx.globalAlpha=1}
 shadow(x,y+2,9,3);const ik='i_'+(it.ic||(ART.map&&ART.map['i_'+it.b]?it.b:(B[it.b]&&B[it.b].art)||it.b));if(ART.ok&&ART.map&&ART.map[ik]){const al=!it.ic&&!ART.map['i_'+it.b]?B[it.b]:null;cx.save();cx.translate(x,y-4+b);const LK=itLook(it),CZc=LK&&colorize(ik,LK.c,LK.a);if(CZc){const r=ART.map[ik],ww=r[2]*30/r[3];cx.drawImage(CZc,-ww/2,-30,ww,30)}else if(al&&al.hue!=null)sprT(al,ik,0,0,30,false);else spr(ik,0,0,30,false);cx.restore()}else{cx.save();cx.translate(x,y-12+b);cx.rotate(Math.PI/4+Math.sin(now*2)*.2);OL='#2b2d42';rr(-6,-6,12,12,3,c);OL=null;hl(-2,-3,2.5,1.5,.8);cx.restore()}
 if(it.g>=3){cx.globalCompositeOperation='lighter';cx.globalAlpha=Math.min(1,(.3+.2*Math.sin(now*6))*1.5);sglow(x,y-12,(18)*1.45,c);cx.globalAlpha=1;cx.globalCompositeOperation='source-over'}}

/* ---------- 렌더 ---------- */
function renderWorld(W,H){const z=ZONES[S.zone];OL=null;
 let sx=0,sy=0;if(shake>0&&!S.noShake){const k=Math.min(1,shake*3)*5;sx=rand(-k,k);sy=rand(-k,k)}const ox=Math.round(W/2-cam.x+sx),oy=Math.round(H/2-cam.y+sy);
 cx.fillStyle=z.dun?'#1c2024':sh(z.g,-.4);cx.fillRect(0,0,W,H);cx.translate(ox,oy);
 const vx0=cam.x-W/2-90,vx1=cam.x+W/2+90,vy0=cam.y-H/2-60,vy1=cam.y+H/2+130;const inV=(x,y)=>x>vx0&&x<vx1&&y>vy0&&y<vy1;
 let wx0=1e9,wx1=-1e9,wy0=1e9,wy1=-1e9;for(const [a,b] of [[vx0,vy0],[vx1,vy0],[vx0,vy1],[vx1,vy1]]){const wx=(a/IA+b/IB)/2,wy=(b/IB-a/IA)/2;wx0=Math.min(wx0,wx);wx1=Math.max(wx1,wx);wy0=Math.min(wy0,wy);wy1=Math.max(wy1,wy)}
 visDecor(wx0,wx1,wy0,wy1);cx.save();cx.transform(IA,IB,-IA,IB,0,0);
 const TX=groundTex(z);if(WMAP){drawWalkGround(cx,z,wx0,wx1,wy0,wy1,TX);drawRoomFloors(wx0,wx1,wy0,wy1)}else{cx.fillStyle=z.g;cx.fillRect(0,0,WS,WS);}
 if(TX.p&&!WMAP){cx.fillStyle=TX.p;cx.fillRect(Math.max(0,wx0),Math.max(0,wy0),Math.min(WS,wx1)-Math.max(0,wx0),Math.min(WS,wy1)-Math.max(0,wy0))}
 cx.globalAlpha=.28;for(const p of patches)if(p.x+p.rx>wx0&&p.x-p.rx<wx1&&p.y+p.ry>wy0&&p.y-p.ry<wy1)ell(p.x,p.y,p.rx,p.ry,p.v>.5?z.g2:sh(z.g,-.07));cx.globalAlpha=1;
 cx.lineCap='round';cx.lineJoin='round';cx.strokeStyle=sh(z.path,-.12);cx.lineWidth=56;for(const pt of paths){cx.beginPath();pt.forEach(([x,y],i)=>i?cx.lineTo(x,y):cx.moveTo(x,y));cx.stroke()}cx.strokeStyle=TX.pp||z.path;cx.lineWidth=48;for(const pt of paths){cx.beginPath();pt.forEach(([x,y],i)=>i?cx.lineTo(x,y):cx.moveTo(x,y));cx.stroke()}
 circ(CX,CY,176,sh(z.path,-.12));circ(CX,CY,170,TX.pp||z.path);cx.strokeStyle=sh(z.path,-.08);cx.lineWidth=2;for(let k=0;k<12;k++){const a=k*Math.PI/6;cx.beginPath();cx.moveTo(CX+Math.cos(a)*110,CY+Math.sin(a)*110);cx.lineTo(CX+Math.cos(a)*170,CY+Math.sin(a)*170);cx.stroke()}cx.beginPath();cx.arc(CX,CY,110,0,Math.PI*2);cx.stroke();
 if(typeof townGround==='function')townGround(z);
 for(const d of VD)if(d.t==='pond'&&!pondArt()&&inV(d.px,d.py)){circ(d.x,d.y,64*d.s,'#d4f0f6');circ(d.x,d.y,56*d.s,'#93d5ea');ell(d.x-14,d.y-10,18*d.s,6*d.s,'rgba(255,255,255,.55)');for(let k=0;k<3;k++){const p=(now*.3+k/3)%1;cx.strokeStyle=`rgba(255,255,255,${.5*(1-p)})`;cx.lineWidth=2;cx.beginPath();cx.arc(d.x+10,d.y+8,8+p*30,0,Math.PI*2);cx.stroke()}}
 if(P.tg&&!P.tg.dead&&P.dead<=0){cx.strokeStyle='rgba(255,220,80,.9)';cx.lineWidth=3;cx.setLineDash([8,6]);cx.lineDashOffset=-now*40;cx.beginPath();cx.arc(P.tg.x,P.tg.y,P.tg.r+10,0,Math.PI*2);cx.stroke();cx.setLineDash([])}
 for(const f of fx){const p=f.t/f.d;if(f.k==='trap')drawTrap(f,p);else if(f.k==='warn'){cx.fillStyle=f.ally?`rgba(255,210,80,${.15+p*.25})`:`rgba(255,70,70,${.12+p*.25})`;cx.beginPath();cx.arc(f.x,f.y,f.r,0,Math.PI*2);cx.fill();cx.strokeStyle=f.ally?'rgba(255,190,40,.9)':'rgba(255,60,60,.85)';cx.lineWidth=4;cx.beginPath();cx.arc(f.x,f.y,f.r*p,0,Math.PI*2);cx.stroke();cx.beginPath();cx.arc(f.x,f.y,f.r,0,Math.PI*2);cx.stroke()}
  else if(f.k==='line'){const m=f.m;cx.save();cx.translate(m.x,m.y);cx.rotate(f.a);cx.fillStyle=`rgba(255,60,60,${.12+p*.25})`;cx.fillRect(0,-m.r,240,m.r*2);cx.strokeStyle='rgba(255,60,60,.8)';cx.lineWidth=3;cx.strokeRect(0,-m.r,240*p,m.r*2);cx.restore()}
  else if(f.k==='spin'){cx.globalAlpha=1-p;cx.strokeStyle='#fff6c9';cx.lineWidth=18*(1-p)+3;cx.beginPath();cx.arc(f.x,f.y,f.r*(.4+.6*p),0,Math.PI*2);cx.stroke();cx.strokeStyle='#ffcf4a';cx.lineWidth=6;cx.beginPath();cx.arc(f.x,f.y,f.r*(.3+.7*p),p*12,p*12+4);cx.stroke();cx.globalAlpha=1}
  else if(f.k==='boom'){cx.globalAlpha=1-p;circ(f.x,f.y,f.r*(.5+.6*p),f.c);cx.globalAlpha=(1-p)*.8;circ(f.x,f.y,f.r*.4*(1-p),'#fff');cx.strokeStyle=f.c;cx.lineWidth=4*(1-p)+1;cx.beginPath();cx.arc(f.x,f.y,f.r*(.6+.9*p),0,Math.PI*2);cx.stroke();cx.globalAlpha=1}}
 if(nearNode&&P.dead<=0){cx.strokeStyle='rgba(255,255,255,.9)';cx.lineWidth=4;cx.setLineDash([10,8]);cx.beginPath();cx.arc(nearNode.x,nearNode.y,34,0,Math.PI*2);cx.stroke();cx.setLineDash([])}
 cx.restore();drawSeal();
 for(const d of VD)if(FLAT.has(d.t)&&(d.t!=='pond'||pondArt())&&inV(d.px,d.py))drawDecor(d,z);
 const list=[];for(const d of VD)if(!FLAT.has(d.t)&&inV(d.px,d.py))list.push([d.py,0,d]);for(const n of nodes)if(inV(n.px,n.py))list.push([n.py,4,n]);
 for(const m of mobs){const y=PY(m.x,m.y);if(inV(PX(m.x,m.y),y))list.push([y,1,m])}for(const l of loot){const y=PY(l.x,l.y);if(inV(PX(l.x,l.y),y))list.push([y,2,l])}list.push([PY(P.x,P.y),3,null]);if(WMAP)wallItems(list,wx0,wx1,wy0,wy1);if(S.pet&&PET.x)list.push([PY(PET.x,PET.y),6,null]);for(const n of npcs)if(inV(n.px,n.py))list.push([n.py,5,n]);
 list.sort((a,b)=>a[0]-b[0]);for(const e of list){const k=e[1];if(k===0)drawDecor(e[2],z);else if(k===4)drawNode(e[2],z);else if(k===1)drawMob(e[2]);else if(k===2)drawLoot(e[2]);else if(k===5)drawNPC(e[2]);else if(k===6)drawPet();else if(k===7)drawWall(e[2]);else drawPlayer();OL=null}
 for(const p of projs){const px=PX(p.x,p.y),py=PY(p.x,p.y);if(p.k==='arrow'){const a=Math.atan2((p.vx+p.vy)*IB,(p.vx-p.vy)*IA);cx.save();cx.translate(px,py-22);cx.rotate(a);rr(-12,-1.2,18,2.4,1,'#8a5a34');cx.fillStyle='#e9eef5';cx.beginPath();cx.moveTo(6,-3.5);cx.lineTo(12,0);cx.lineTo(6,3.5);cx.fill();cx.fillStyle='#ff8fb1';cx.fillRect(-13,-3,4,6);cx.restore()}else if(p.k==='wave'){const a=Math.atan2((p.vx+p.vy)*IB,(p.vx-p.vy)*IA),q=1-p.t/p.l;cx.save();cx.translate(px,py-24);cx.rotate(a);cx.globalCompositeOperation='lighter';cx.globalAlpha=.35+.5*q;cx.strokeStyle=p.c||'#bfe8ff';cx.lineWidth=14;cx.lineCap='round';cx.beginPath();cx.arc(-18,0,34,-1.05,1.05);cx.stroke();cx.globalAlpha=.9*q;cx.strokeStyle='#fff';cx.lineWidth=4;cx.beginPath();cx.arc(-18,0,34,-.95,.95);cx.stroke();cx.restore()}else{circ(px,py-28,10,'rgba(150,225,255,.45)');circ(px,py-28,5,'#e8fbff')}}
 for(const p of eprojs){const px=PX(p.x,p.y),py=PY(p.x,p.y)-20;cx.globalAlpha=.4;circ(px,py,p.r*1.8,p.c);cx.globalAlpha=1;OL='rgba(43,45,66,.6)';circ(px,py,p.r,p.c);OL=null;circ(px-p.r*.3,py-p.r*.3,p.r*.35,'#fff');if(p.slow){cx.strokeStyle='rgba(255,255,255,.8)';cx.lineWidth=1;for(let i=0;i<4;i++){cx.beginPath();cx.moveTo(px,py);cx.lineTo(px+Math.cos(i*1.57+now*3)*p.r*1.6,py+Math.sin(i*1.57+now*3)*p.r*1.6);cx.stroke()}}}
 for(const f of fx){const p=f.t/f.d;
  if(f.k==='bolt'){if(f.t<0)continue;const a0=[PX(f.x0,f.y0),PY(f.x0,f.y0)-30],a1=[PX(f.x1,f.y1),PY(f.x1,f.y1)-30];cx.save();cx.globalCompositeOperation='lighter';cx.globalAlpha=1-p;for(const [lw,c] of [[9,'rgba(140,180,255,.5)'],[3,'#f4f8ff']]){cx.strokeStyle=c;cx.lineWidth=lw;cx.beginPath();cx.moveTo(a0[0],a0[1]);for(let q=1;q<6;q++){const t=q/6;cx.lineTo(a0[0]+(a1[0]-a0[0])*t+rand(-12,12),a0[1]+(a1[1]-a0[1])*t+rand(-12,12))}cx.lineTo(a1[0],a1[1]);cx.stroke()}cx.restore();continue}
  if(f.k==='thrust'){/* 1/1: 창은 휘두르는 궤적 대신 앞으로 곧게 찌르는 빛줄기 */const L0=f.r*(.3+p*.35),L1=f.r*(.75+p*.5),ca=Math.cos(f.a),sa=Math.sin(f.a);cx.globalAlpha=(1-p)*.9;cx.lineCap='round';cx.strokeStyle=f.c;cx.lineWidth=7*(1-p)+2;cx.beginPath();cx.moveTo(f.x+ca*L0,f.y+sa*L0);cx.lineTo(f.x+ca*L1,f.y+sa*L1);cx.stroke();cx.strokeStyle='#fff';cx.lineWidth=2.2*(1-p)+.6;cx.beginPath();cx.moveTo(f.x+ca*(L0+6),f.y+sa*(L0+6));cx.lineTo(f.x+ca*(L1+8),f.y+sa*(L1+8));cx.stroke();cx.globalAlpha=1}
  if(f.k==='slash'){cx.strokeStyle=f.c;cx.globalAlpha=1-p;cx.lineWidth=10*(1-p)+2;cx.lineCap='round';cx.beginPath();cx.arc(f.x,f.y,f.r*.8,f.a-1.1+p*.4,f.a+1.1*(p*1.2));cx.stroke();cx.strokeStyle='#fff';cx.lineWidth=3*(1-p);cx.beginPath();cx.arc(f.x,f.y,f.r*.8,f.a-.9+p*.4,f.a+.9*(p*1.2));cx.stroke();cx.globalAlpha=1}
  else if(f.k==='lv'){const X=PX(P.x,P.y),Y=PY(P.x,P.y);cx.globalAlpha=1-p;const g=cx.createLinearGradient(0,Y-190,0,Y);g.addColorStop(0,'rgba(255,240,150,0)');g.addColorStop(1,'rgba(255,220,90,.85)');cx.fillStyle=g;cx.fillRect(X-28,Y-190,56,192);cx.strokeStyle='#ffd34a';cx.lineWidth=3;for(let k=0;k<3;k++){const q=(p+k/3)%1;cx.beginPath();cx.ellipse(X,Y-q*120,24+q*16,9+q*5,0,0,Math.PI*2);cx.stroke()}cx.font='24px "Do Hyeon", sans-serif';cx.textAlign='center';cx.lineWidth=5;cx.strokeStyle='rgba(43,45,66,.8)';cx.strokeText('LEVEL UP',X,Y-96-p*30);cx.fillStyle='#ffcf4a';cx.fillText('LEVEL UP',X,Y-96-p*30);cx.globalAlpha=1}}
 for(const p of parts){cx.globalAlpha=Math.max(0,1-p.t/p.l);circ(p.x,p.y,p.r,p.c)}cx.globalAlpha=1;
 cx.translate(-ox,-oy);
 if(z.dun){const X=PX(P.x,P.y)+ox,Y=PY(P.x,P.y)+oy-20;const g=cx.createRadialGradient(X,Y,90,X,Y,Math.max(W,H)*.6);g.addColorStop(0,'rgba(10,12,28,0)');g.addColorStop(1,'rgba(10,12,28,.86)');cx.fillStyle=g;cx.fillRect(0,0,W,H);
  cx.globalCompositeOperation='lighter';for(const d of VD)if((d.t==='torch'||d.t==='camp'||d.t==='crystal')&&inV(d.px,d.py)){const a=(d.t==='crystal'?.08:.16)+.04*Math.sin(now*9+d.v*7);cx.globalAlpha=a;const gx=d.px+ox,gy=d.py+oy-30,rg=cx.createRadialGradient(gx,gy,4,gx,gy,d.t==='camp'?150:90);rg.addColorStop(0,d.t==='crystal'?'#b49cff':'#ffb35c');rg.addColorStop(1,'rgba(0,0,0,0)');cx.fillStyle=rg;cx.fillRect(gx-150,gy-150,300,300)}cx.globalAlpha=1;cx.globalCompositeOperation='source-over'}
 else{const g=cx.createRadialGradient(W/2,H/2,Math.min(W,H)*.45,W/2,H/2,Math.max(W,H)*.75);g.addColorStop(0,'rgba(40,60,90,0)');g.addColorStop(1,'rgba(40,60,90,.2)');cx.fillStyle=g;cx.fillRect(0,0,W,H);{const l=cx.createLinearGradient(0,0,W,H);l.addColorStop(0,'rgba(255,236,190,.16)');l.addColorStop(.55,'rgba(255,255,255,0)');l.addColorStop(1,'rgba(70,90,160,.14)');cx.fillStyle=l;cx.fillRect(0,0,W,H)}}
 return{ox,oy}}
/* 12/31 요청 22번: 화면 가장자리에 다음 목적지 화살표(보상 받을 사람, 없으면 퀘스트 주는 사람) */
let qArrowT=0;
function qArrow(o){if(!S||!P||WMAP||!npcs||!npcs.length||!o)return;const tq=trackQ();let tg=null,lab='';
 if(tq&&qOk(tq)){const n=npcs.find(o=>o.k===tq.npc);if(n){tg=n;lab=`보상 · ${n.nm||n.n}`}}
 else if(!tq){const n=npcs.find(o=>o.k==='runa');if(n){tg=n;lab=`퀘스트 · ${n.nm||n.n}`}}
 if(!tg)return;const tx=(PX(tg.x,tg.y)+o.ox)*ZM,ty=(PY(tg.x,tg.y)-30+o.oy)*ZM;if(tx>40&&tx<W-40&&ty>90&&ty<H-150)return;
 const cxp=(PX(P.x,P.y)+o.ox)*ZM,cyp=(PY(P.x,P.y)-30+o.oy)*ZM,a=Math.atan2(ty-cyp,tx-cxp),ex=clamp(cxp+Math.cos(a)*Math.min(W,H)*.42,46,W-46),ey=clamp(cyp+Math.sin(a)*Math.min(W,H)*.42,250,H-210),pul=1+.08*Math.sin(now*6);
 cx.save();cx.translate(ex,ey);cx.rotate(a);cx.scale(pul,pul);cx.fillStyle='rgba(20,12,4,.75)';cx.beginPath();cx.moveTo(20,0);cx.lineTo(-12,-14);cx.lineTo(-6,0);cx.lineTo(-12,14);cx.closePath();cx.fill();cx.fillStyle='#ffd34a';cx.beginPath();cx.moveTo(16,0);cx.lineTo(-9,-10);cx.lineTo(-4,0);cx.lineTo(-9,10);cx.closePath();cx.fill();cx.restore();
 const dm=Math.round(Math.hypot(tg.x-P.x,tg.y-P.y)/60);cx.font='bold 12px "Do Hyeon", sans-serif';cx.textAlign='center';cx.lineWidth=3;cx.strokeStyle='rgba(20,12,4,.9)';const lx=clamp(ex-Math.cos(a)*30,60,W-60),ly=clamp(ey-Math.sin(a)*30,240,H-200);const t=`${lab} ${dm}m`;cx.strokeText(t,lx,ly);cx.fillStyle='#ffe9a8';cx.fillText(t,lx,ly)}
function renderUI(o){drawMini();try{qArrow(o)}catch(e){}const z=ZONES[S.zone];if(!z.dun){const dtn=dayTint();if(dtn){cx.fillStyle=dtn[0]+dtn[1]+')';cx.fillRect(0,0,W,H)}}
 const k=ambK(z);for(const a of amb){const al=Math.min(1,a.t*2,(a.l-a.t)*2);cx.globalAlpha=al;if(ambDraw(k,a,al))continue;if(k==='snow')circ(a.x,a.y,2.2+a.ph%1.5,'#ffffff');else if(k==='petal'){cx.save();cx.translate(a.x,a.y);cx.rotate(now*2+a.ph);ell(0,0,3.5,1.8,a.ph>3.5?'#ffd1e3':'#ffffff');cx.restore()}else if(k==='firefly'){cx.globalCompositeOperation='lighter';cx.globalAlpha=al*(.5+.5*Math.sin(now*4+a.ph));circ(a.x,a.y,6,'rgba(200,255,140,.35)');circ(a.x,a.y,2,'#f4ffb0');cx.globalCompositeOperation='source-over'}else if(k==='ember'){circ(a.x,a.y,2,'#ffb35c')}else if(k==='spore'){circ(a.x,a.y,2.4,'rgba(255,170,160,.8)')}else circ(a.x,a.y,1.6,'rgba(255,240,210,.7)')}cx.globalAlpha=1;
 const bo=mobs.find(m=>m.boss&&!m.dead);if(bo){const dx=(PX(bo.x,bo.y)-cam.x)*ZM,dy=(PY(bo.x,bo.y)-cam.y)*ZM;if(Math.abs(dx)>W/2-20||Math.abs(dy)>H/2-20){const a=Math.atan2(dy,dx),ex=W/2+Math.cos(a)*(Math.min(W,H)/2-50),ey=H/2+Math.sin(a)*(Math.min(W,H)/2-50);cx.save();cx.translate(ex,ey);cx.rotate(a);cx.fillStyle='#ff7a3d';cx.beginPath();cx.moveTo(16,0);cx.lineTo(-8,-11);cx.lineTo(-3,0);cx.lineTo(-8,11);cx.fill();cx.restore()}}
 if(flash>0){cx.globalAlpha=Math.min(.7,flash);cx.fillStyle=flashC;cx.fillRect(0,0,W,H);cx.globalAlpha=1}
 if(P.hurt>0){cx.globalAlpha=P.hurt*2;const g=cx.createRadialGradient(W/2,H/2,Math.min(W,H)*.3,W/2,H/2,Math.max(W,H)*.7);g.addColorStop(0,'rgba(255,0,40,0)');g.addColorStop(1,'rgba(255,0,40,.45)');cx.fillStyle=g;cx.fillRect(0,0,W,H);cx.globalAlpha=1}
 {const jb=joyBase(),act=joy.id!==null,ox=act?joy.ox:jb.x,oy=act?joy.oy:jb.y,R=58;cx.save();cx.globalAlpha=act?.95:.42;
  const g=cx.createRadialGradient(ox,oy,8,ox,oy,R);g.addColorStop(0,'rgba(40,28,16,.15)');g.addColorStop(1,'rgba(40,28,16,.55)');cx.fillStyle=g;cx.beginPath();cx.arc(ox,oy,R,0,Math.PI*2);cx.fill();
  cx.strokeStyle='rgba(232,196,120,.9)';cx.lineWidth=3;cx.beginPath();cx.arc(ox,oy,R,0,Math.PI*2);cx.stroke();cx.strokeStyle='rgba(232,196,120,.35)';cx.lineWidth=1.5;cx.beginPath();cx.arc(ox,oy,R-9,0,Math.PI*2);cx.stroke();
  cx.fillStyle='rgba(240,214,150,.85)';for(let i=0;i<4;i++){const a=i*Math.PI/2-Math.PI/2;cx.save();cx.translate(ox+Math.cos(a)*(R-16),oy+Math.sin(a)*(R-16));cx.rotate(a+Math.PI/2);cx.beginPath();cx.moveTo(0,-6);cx.lineTo(6,4);cx.lineTo(-6,4);cx.closePath();cx.fill();cx.restore()}
  const kx=ox+(act?joy.x:0)*(R-4),ky=oy+(act?joy.y:0)*(R-4);const g2=cx.createRadialGradient(kx-6,ky-8,3,kx,ky,26);g2.addColorStop(0,'#fff3d0');g2.addColorStop(.5,'#d9b46a');g2.addColorStop(1,'#7a5a2a');cx.fillStyle=g2;cx.beginPath();cx.arc(kx,ky,24,0,Math.PI*2);cx.fill();cx.strokeStyle='rgba(60,40,20,.8)';cx.lineWidth=2;cx.stroke();cx.restore()}
 if(hintT>0&&!paused&&joy.id===null){const jb=joyBase();cx.globalAlpha=.6+.3*Math.sin(now*4);cx.fillStyle='#fff3d0';cx.font='13px "Do Hyeon", sans-serif';cx.textAlign='center';cx.fillText('끌어서 이동',jb.x,jb.y-70);cx.globalAlpha=1}
 if(P.dead>0){cx.fillStyle='rgba(30,30,50,.35)';cx.fillRect(0,0,W,H);cx.fillStyle='#fff';cx.font='28px "Do Hyeon", sans-serif';cx.textAlign='center';cx.fillText('쓰러졌어요',W/2,H/2-10);cx.font='16px "Do Hyeon", sans-serif';cx.fillText('곧 다시 일어나요',W/2,H/2+20)}}

function renderLabels(){cx.textAlign='center';cx.lineJoin='round';
 /* 1/2: 이름표끼리 겹치지 않게 — 내 캐릭터 이름표 자리를 먼저 잡고, NPC 이름표는 비어 있는 줄로 비켜 놓는다 */
 {const px_=PX(P.x,P.y),py_=PY(P.x,P.y),tt_=typeof ttlCur==='function'&&ttlCur();cx.font='10px "Do Hyeon", sans-serif';
  const bw=t=>cx.measureText(t).width;const boxes=[];const hit=(x,y,w,h)=>boxes.some(b=>Math.abs(b.x-x)*2<b.w+w&&Math.abs(b.y-y)*2<b.h+h);
  {const w=Math.max(bw(S.name),tt_?bw('「'+tt_.n+'」'):0)+8;boxes.push({x:px_,y:tt_?py_+17:py_+11,w,h:tt_?28:15})}
  cx.lineWidth=3;for(const n of [...npcs].sort((a,b)=>a.py-b.py)){const w=bw(n.n)+8;let ly=n.py+15;for(const o of [15,28,41,54,-58,-70]){if(!hit(n.px,n.py+o-3,w,13)){ly=n.py+o;break}}boxes.push({x:n.px,y:ly-3,w,h:13});n._ly=ly;
   cx.strokeStyle='rgba(43,45,66,.8)';cx.strokeText(n.n,n.px,ly);cx.fillStyle='#ffe08a';cx.fillText(n.n,n.px,ly)}}
 {const x=PX(P.x,P.y),y=PY(P.x,P.y);cx.strokeStyle='rgba(43,45,66,.8)';const tt=typeof ttlCur==='function'&&ttlCur();if(tt){const tl='「'+tt.n+'」';cx.strokeText(tl,x,y+15);cx.fillStyle='#ffd86b';cx.fillText(tl,x,y+15);cx.strokeStyle='rgba(43,45,66,.8)';cx.strokeText(S.name,x,y+28);cx.fillStyle='#fff';cx.fillText(S.name,x,y+28)}else{cx.strokeText(S.name,x,y+15);cx.fillStyle='#fff';cx.fillText(S.name,x,y+15)}}
 for(const t of texts){if(t.t<0)continue;const k=t.big&&t.t<.12?1+(.12-t.t)*4:1;cx.globalAlpha=1-Math.max(0,t.t-.65)/.35;const sz=(t.big?20:t.sm?11:15)*k;cx.font=`${sz}px "Do Hyeon", sans-serif`;cx.lineWidth=3.2;cx.strokeStyle='rgba(43,45,66,.9)';cx.strokeText(t.s,t.x,t.y);cx.fillStyle=t.c;cx.fillText(t.s,t.x,t.y)}cx.globalAlpha=1;
 /* 12/31: 보스 이름은 체력바 위 이름표 하나만(두 겹으로 겹쳐 보이던 것 정리) */if(!(window.PHW&&PHW.ready))for(const m of mobs)if(m.boss&&!m.dead){const X=PX(m.x,m.y),Y=PY(m.x,m.y);cx.font='12px "Do Hyeon", sans-serif';cx.lineWidth=3;cx.strokeStyle='rgba(43,45,66,.8)';const ty=Y-m.r*3.2;cx.strokeText(m.name,X,ty);cx.fillStyle='#ffcf4a';cx.fillText(m.name,X,ty)}}
let ZM=1.35;let lo=null,lx=null;
/* 12/30 요청: 화면 배율 — 75%·100%·125%·150%, 저장됨 */
const ZOOMS=[.75,1,1.25,1.5],ZMIN=.6,ZMAX=1.8;function zoomLbl(){return'🔍 '+Math.round((S&&S.zoom||1)*100)+'%'}
function render(){ZM=Math.max(1.25,Math.min(2.3,Math.min(W,H)/412*1.35))*((S&&S.zoom>0)?Math.max(ZMIN,Math.min(ZMAX,S.zoom)):1);const BW=Math.ceil(W/ZM),BH=Math.ceil(H/ZM);if(!lo||lo.width!==BW||lo.height!==BH){lo=document.createElement('canvas');lo.width=BW;lo.height=BH;lx=lo.getContext('2d');if(!lx||!lx.arc)lx=null}
 const main=cx;let o;LGV.ZM=ZM;LGV.BW=BW;LGV.BH=BH;
 if(window.PHW&&PHW.ready&&PHW.alive&&performance.now()-PHW.alive<1500){cx.setTransform(DPR*ZM,0,0,DPR*ZM,0,0);o=renderWorldPH(BW,BH)}
 else if(lx&&!ART.ok){cx=lx;cx.setTransform(1,0,0,1,0,0);try{o=renderWorld(BW,BH)}finally{cx=main}cx.setTransform(1,0,0,1,0,0);cx.imageSmoothingEnabled=false;cx.drawImage(lo,0,0,BW,BH,0,0,Math.round(BW*ZM*DPR),Math.round(BH*ZM*DPR));cx.imageSmoothingEnabled=true}
 else{cx.setTransform(DPR*ZM,0,0,DPR*ZM,0,0);o=renderWorld(BW,BH)}
 cx.setTransform(DPR*ZM,0,0,DPR*ZM,0,0);cx.translate(o.ox,o.oy);renderLabels();cx.setTransform(DPR,0,0,DPR,0,0);renderUI(o)}

/* 12/31 요청: 폰 세로 화면에서 창을 열면 캐릭터가 창 아래쪽 보이는 곳에 오도록 카메라를 올려 준다 */
let CLF=0,CLT=0,CLv=0;function camLift(dt){CLT-=dt;if(CLT<=0){CLT=.25;CLv=0;if(document.body.classList.contains('plive')&&H>W){const sh=document.querySelector('#panel .sheet'),mn=document.getElementById('menu');if(sh&&!document.getElementById('panel').hidden){const sb=sh.getBoundingClientRect().bottom,mb=mn?mn.getBoundingClientRect().top:H;CLv=Math.max(0,((sb+mb)/2-H/2)/ZM)}}}CLF+=(CLv-CLF)*Math.min(1,dt*6);return CLF}
/* 지금 층에 필요한 고급 그림을 얼마나 받았는지 (0~1). 아직 안 받은 몬스터 그림은 이때 받기 시작한다 */
function artReady(){const P=window.PHW,sc=P&&P.scene,z=ZONES[S.zone];const it=[!!(P&&P.ready),!!ART.ok];if(typeof TLZ!=='undefined'){if(TLZ.nat)it.push(!!TLZ.nat.ok);if(z&&z.fl){const tk='t'+atlasBand(z.fl);if(typeof TA_SRC!=='undefined'&&TA_SRC[tk])it.push(!!(TLZ[tk]&&TLZ[tk].ok))}}
 if(sc&&sc.lazyMob&&z){const ks=new Set([...(z.mobs||[]),...(z.boss?[z.boss.t]:[])].map(t=>'mob_'+((MOBS[t]&&MOBS[t].art)||t)));for(const k of ks){if(sc.lazyMob.has(k)){try{sc.needMob(k)}catch(e){}it.push(false)}else it.push(true)}}
 if(P&&P.prebake){let ok=true;try{ok=!!P.prebake()}catch(e){}it.push(ok)}return it.filter(Boolean).length/it.length}
/* 층을 옮길 때도 새 테마·몬스터 그림을 다 받을 때까지 잠깐 가린다 (최대 10초) */
let LDV=null;function ldVeil(){if(!$('intro')||!$('intro').hidden)return;let r=1;try{r=artReady()}catch(e){}if(r>=1)return;let d=$('ldv');if(!d){d=document.createElement('div');d.id='ldv';d.innerHTML='<div class="ldb"><b>고급 그림 불러오는 중…</b><i><u></u></i></div>';document.body.appendChild(d)}d.hidden=false;const st=performance.now();clearInterval(LDV);LDV=setInterval(()=>{let q=1;try{q=artReady()}catch(e){}d.querySelector('u').style.width=Math.round(q*100)+'%';if(q>=1||performance.now()-st>10000){clearInterval(LDV);d.hidden=true}},120)}
{const _sw2=setWorld;setWorld=function(i){_sw2(i);setTimeout(ldVeil,30)}}
function joyBase(){const land=W>H&&H<560;return{x:(land?84:92),y:H-(land?96:178),r:58}}

const ART_SRCS=["./legacy/art/art0.webp","./legacy/art/art1.webp","./legacy/art/art2.webp"];
const ART_MAP={"tcave":[0,0,256,256,0],"tdirt":[258,0,256,256,0],"tgrass":[516,0,256,256,0],"tpath":[774,0,256,256,0],"tsnow":[1032,0,256,256,0],"house":[1290,0,229,240,0],"shop":[1521,0,239,240,0],"pine":[1762,0,189,230,0],"tree":[0,258,221,230,0],"fount":[223,258,233,220,0],"nkael":[458,258,95,155,0],"camp":[555,258,148,150,0],"ndorna":[705,258,93,147,0],"nmiru":[800,258,98,146,0],"stalag":[900,258,112,146,0],"nruna":[1014,258,99,144,0],"torch":[1115,258,42,130,0],"bat":[1159,258,169,120,0],"bunny":[1330,258,121,120,0],"crystal":[1453,258,101,120,0],"drake":[1556,258,119,120,0],"fox":[1677,258,113,120,0],"frog":[1792,258,131,120,0],"frostslime":[0,490,126,120,0],"golem":[128,490,118,120,0],"icegolem":[248,490,113,120,0],"lantern":[363,490,92,120,0],"moss":[457,490,104,120,0],"mossking":[563,490,109,120,0],"shroom":[674,490,101,120,0],"snowpup":[777,490,114,120,0],"spider":[893,490,144,120,0],"wisp":[1039,490,90,120,0],"wraith":[1131,490,99,120,0],"reed":[1232,490,93,110,0],"bush":[1327,490,112,94,0],"silver":[1441,490,105,94,0],"fiber":[1548,490,60,90,0],"ore":[1610,490,109,90,0],"rock":[1721,490,96,84,0],"herb":[1819,490,82,76,0],"mush":[1903,490,69,66,0],"flower":[1974,490,70,52,0],"grass":[0,612,56,42,0],"snowgrass":[58,612,55,42,0],"h2k7":[0,0,95,132,1],"h2r7":[97,0,95,131,1],"h0c0":[194,0,67,130,1],"h0c1":[263,0,67,130,1],"h0c2":[332,0,68,130,1],"h0c6":[402,0,68,130,1],"h0f0":[472,0,68,130,1],"h0f1":[542,0,76,130,1],"h0f2":[620,0,76,130,1],"h0k0":[698,0,68,130,1],"h0k1":[768,0,78,130,1],"h0k2":[848,0,79,130,1],"h0k6":[929,0,75,130,1],"h0l1":[1006,0,69,130,1],"h0l2":[1077,0,69,130,1],"h0l6":[1148,0,67,130,1],"h0p0":[1217,0,67,130,1],"h0p1":[1286,0,67,130,1],"h0p2":[1355,0,67,130,1],"h0p6":[1424,0,67,130,1],"h0r0":[1493,0,67,130,1],"h0r1":[1562,0,67,130,1],"h0r2":[1631,0,68,130,1],"h0r6":[1701,0,68,130,1],"h0s0":[1771,0,67,130,1],"h0s1":[1840,0,67,130,1],"h0s2":[1909,0,68,130,1],"h0s6":[1979,0,68,130,1],"h1c4":[0,134,69,130,1],"h1f4":[71,134,69,130,1],"h1f8":[142,134,75,130,1],"h1k4":[219,134,69,130,1],"h1l1":[290,134,76,130,1],"h1l2":[368,134,76,130,1],"h1l6":[446,134,75,130,1],"h1l7":[523,134,73,130,1],"h1l8":[598,134,73,130,1],"h1p0":[673,134,73,130,1],"h1p1":[748,134,74,130,1],"h1p2":[824,134,76,130,1],"h1p6":[902,134,76,130,1],"h1r4":[980,134,69,130,1],"h1r7":[1051,134,72,130,1],"h1s4":[1125,134,70,130,1],"h1s8":[1197,134,72,130,1],"h2c1":[1271,134,101,130,1],"h2c2":[1374,134,100,130,1],"h2c4":[1476,134,94,130,1],"h2c6":[1572,134,101,130,1],"h2c7":[1675,134,95,130,1],"h2c8":[1772,134,94,130,1],"h2f1":[1868,134,101,130,1],"h2f2":[0,266,100,130,1],"h2f4":[102,266,94,130,1],"h2f7":[198,266,95,130,1],"h2k1":[295,266,100,130,1],"h2k2":[397,266,100,130,1],"h2k4":[499,266,94,130,1],"h2k6":[595,266,101,130,1],"h2l0":[698,266,100,130,1],"h2l1":[800,266,100,130,1],"h2l6":[902,266,101,130,1],"h2p0":[1005,266,100,130,1],"h2p1":[1107,266,100,130,1],"h2p6":[1209,266,101,130,1],"h2r1":[1312,266,101,130,1],"h2r2":[1415,266,100,130,1],"h2r4":[1517,266,94,130,1],"h2r6":[1613,266,101,130,1],"h2s1":[1716,266,101,130,1],"h2s2":[1819,266,100,130,1],"h2s4":[1921,266,94,130,1],"h2s6":[0,398,101,130,1],"h2s8":[103,398,94,130,1],"h3c0":[199,398,72,130,1],"h3c1":[273,398,72,130,1],"h3c2":[347,398,72,130,1],"h3f1":[421,398,73,130,1],"h3f2":[496,398,73,130,1],"h3f6":[571,398,72,130,1],"h3k0":[645,398,72,130,1],"h3k1":[719,398,75,130,1],"h3k2":[796,398,75,130,1],"h3k6":[873,398,73,130,1],"h3l1":[948,398,76,130,1],"h3l2":[1026,398,77,130,1],"h3l6":[1105,398,74,130,1],"h3p0":[1181,398,73,130,1],"h3p1":[1256,398,72,130,1],"h3p4":[1330,398,73,130,1],"h3p6":[1405,398,72,130,1],"h3r0":[1479,398,72,130,1],"h3r1":[1553,398,72,130,1],"h3r2":[1627,398,72,130,1],"h3r6":[1701,398,72,130,1],"h3s1":[1775,398,72,130,1],"h3s2":[1849,398,72,130,1],"h3s6":[1923,398,72,130,1],"h4c4":[0,530,75,130,1],"h4c8":[77,530,75,130,1],"h4f7":[154,530,75,130,1],"h4f8":[231,530,75,130,1],"h4k4":[308,530,75,130,1],"h4l4":[385,530,75,130,1],"h4p4":[462,530,76,130,1],"h4p7":[540,530,76,130,1],"h4p8":[618,530,76,130,1],"h4r8":[696,530,75,130,1],"h4s4":[773,530,75,130,1],"h4s8":[850,530,75,130,1],"h0c3":[927,530,64,129,1],"h0c4":[993,530,63,129,1],"h0c8":[1058,530,63,129,1],"h0f4":[1123,530,64,129,1],"h0f6":[1189,530,73,129,1],"h0f7":[1264,530,66,129,1],"h0k3":[1332,530,64,129,1],"h0k4":[1398,530,64,129,1],"h0k7":[1464,530,64,129,1],"h0l0":[1530,530,66,129,1],"h0r3":[1598,530,64,129,1],"h0r4":[1664,530,64,129,1],"h0r7":[1730,530,64,129,1],"h0r8":[1796,530,64,129,1],"h0s4":[1862,530,64,129,1],"h1c1":[1928,530,76,129,1],"h1c2":[0,662,77,129,1],"h1c6":[79,662,77,129,1],"h1c8":[158,662,72,129,1],"h1f1":[232,662,76,129,1],"h1f2":[310,662,76,129,1],"h1f6":[388,662,75,129,1],"h1k1":[465,662,76,129,1],"h1k2":[543,662,76,129,1],"h1k6":[621,662,75,129,1],"h1k7":[698,662,72,129,1],"h1l0":[772,662,73,129,1],"h1l4":[847,662,69,129,1],"h1r1":[918,662,76,129,1],"h1r2":[996,662,76,129,1],"h1r6":[1074,662,76,129,1],"h1s2":[1152,662,76,129,1],"h1s6":[1230,662,75,129,1],"h2c0":[1307,662,100,129,1],"h2f0":[1409,662,100,129,1],"h2f6":[1511,662,101,129,1],"h2f8":[1614,662,94,129,1],"h2k0":[1710,662,100,129,1],"h2k8":[1812,662,94,129,1],"h2l2":[1908,662,98,129,1],"h2p2":[0,793,96,129,1],"h2r0":[98,793,100,129,1],"h2s0":[200,793,101,129,1],"h2s7":[303,793,95,129,1],"h3c6":[400,793,72,129,1],"h3f0":[474,793,72,129,1],"h3l0":[548,793,72,129,1],"h3p2":[622,793,74,129,1],"h3p7":[698,793,72,129,1],"h3s0":[772,793,72,129,1],"h4c0":[846,793,80,129,1],"h4c1":[928,793,80,129,1],"h4c2":[1010,793,81,129,1],"h4c6":[1093,793,81,129,1],"h4c7":[1176,793,75,129,1],"h4f0":[1253,793,80,129,1],"h4f1":[1335,793,79,129,1],"h4k0":[1416,793,80,129,1],"h4k1":[1498,793,80,129,1],"h4k2":[1580,793,81,129,1],"h4k6":[1663,793,81,129,1],"h4l1":[1746,793,80,129,1],"h4p1":[1828,793,80,129,1],"h4p2":[1910,793,80,129,1],"h4p6":[0,924,80,129,1],"h4r0":[82,924,80,129,1],"h4r1":[164,924,80,129,1],"h4r2":[246,924,81,129,1],"h4r4":[329,924,75,129,1],"h4r6":[406,924,81,129,1],"h4s0":[489,924,80,129,1],"h4s1":[571,924,80,129,1],"h4s2":[653,924,81,129,1],"h4s6":[736,924,81,129,1],"h4s7":[819,924,75,129,1],"h0c7":[896,924,64,128,1],"h0f3":[962,924,64,128,1],"h0s3":[1028,924,64,128,1],"h1c0":[1094,924,72,128,1],"h1f0":[1168,924,72,128,1],"h1f7":[1242,924,72,128,1],"h1k0":[1316,924,72,128,1],"h1p3":[1390,924,69,128,1],"h1p4":[1461,924,70,128,1],"h1p7":[1533,924,70,128,1],"h1p8":[1605,924,70,128,1],"h1r0":[1677,924,72,128,1],"h1s0":[1751,924,72,128,1],"h1s1":[1825,924,76,128,1],"h2r8":[1903,924,96,128,1],"h3c4":[0,1055,70,128,1],"h3c7":[72,1055,70,128,1],"h3c8":[144,1055,70,128,1],"h3f4":[216,1055,70,128,1],"h3f7":[288,1055,69,128,1],"h3k4":[359,1055,70,128,1],"h3k7":[431,1055,70,128,1],"h3l3":[503,1055,70,128,1],"h3l4":[575,1055,70,128,1],"h3l7":[647,1055,71,128,1],"h3l8":[720,1055,70,128,1],"h3p3":[792,1055,71,128,1],"h3r4":[865,1055,70,128,1],"h3r7":[937,1055,69,128,1],"h3s4":[1008,1055,70,128,1],"h3s7":[1080,1055,70,128,1],"h3s8":[1152,1055,70,128,1],"h4c3":[1224,1055,75,128,1],"h4f2":[1301,1055,80,128,1],"h4f3":[1383,1055,75,128,1],"h4f4":[1460,1055,75,128,1],"h4f6":[1537,1055,80,128,1],"h4k3":[1619,1055,75,128,1],"h4k7":[1696,1055,75,128,1],"h4l0":[1773,1055,80,128,1],"h4l2":[1855,1055,80,128,1],"h4l3":[1937,1055,75,128,1],"h4l6":[0,1185,80,128,1],"h4l7":[82,1185,75,128,1],"h4p0":[159,1185,81,128,1],"h4p3":[242,1185,75,128,1],"h4r3":[319,1185,75,128,1],"h4r7":[396,1185,75,128,1],"h4s3":[473,1185,75,128,1],"h0c5":[550,1185,75,127,1],"h0f5":[627,1185,92,127,1],"h0f8":[721,1185,74,127,1],"h0k5":[797,1185,89,127,1],"h0k8":[888,1185,68,127,1],"h0l3":[958,1185,63,127,1],"h0l4":[1023,1185,63,127,1],"h0l7":[1088,1185,66,127,1],"h0l8":[1156,1185,66,127,1],"h0p4":[1224,1185,66,127,1],"h0p7":[1292,1185,67,127,1],"h0p8":[1361,1185,67,127,1],"h0r5":[1430,1185,75,127,1],"h0s5":[1507,1185,76,127,1],"h0s7":[1585,1185,64,127,1],"h0s8":[1651,1185,64,127,1],"h1c3":[1717,1185,69,127,1],"h1c7":[1788,1185,72,127,1],"h1f3":[1862,1185,69,127,1],"h1k3":[1933,1185,69,127,1],"h1k8":[0,1315,69,127,1],"h1l3":[71,1315,69,127,1],"h1r3":[142,1315,69,127,1],"h1r8":[213,1315,73,127,1],"h1s3":[288,1315,69,127,1],"h1s7":[359,1315,72,127,1],"h2c3":[433,1315,93,127,1],"h2c5":[528,1315,101,127,1],"h2f3":[631,1315,93,127,1],"h2k3":[726,1315,93,127,1],"h2k5":[821,1315,101,127,1],"h2l3":[924,1315,92,127,1],"h2l4":[1018,1315,92,127,1],"h2p3":[1112,1315,92,127,1],"h2p4":[1206,1315,92,127,1],"h2p5":[1300,1315,100,127,1],"h2r3":[1402,1315,93,127,1],"h2r5":[1497,1315,101,127,1],"h2s3":[1600,1315,94,127,1],"h3c3":[1696,1315,70,127,1],"h3f3":[1768,1315,70,127,1],"h3f8":[1840,1315,70,127,1],"h3k3":[1912,1315,70,127,1],"h3k8":[0,1444,70,127,1],"h3p8":[72,1444,73,127,1],"h3r3":[147,1444,70,127,1],"h3s3":[219,1444,70,127,1],"h4l8":[291,1444,75,127,1],"h0p3":[368,1444,63,126,1],"h1l5":[433,1444,83,126,1],"h1p5":[518,1444,88,126,1],"h2f5":[608,1444,101,126,1],"h2l5":[711,1444,100,126,1],"h2l7":[813,1444,91,126,1],"h2p7":[906,1444,92,126,1],"h2p8":[1000,1444,93,126,1],"h2s5":[1095,1444,101,126,1],"h3l5":[1198,1444,87,126,1],"h3p5":[1287,1444,88,126,1],"h3r8":[1377,1444,70,126,1],"h4k8":[1449,1444,75,126,1],"h0l5":[1526,1444,81,125,1],"h1c5":[1609,1444,83,125,1],"h1f5":[1694,1444,89,125,1],"h1k5":[1785,1444,87,125,1],"h1r5":[1874,1444,83,125,1],"h1s5":[1959,1444,83,125,1],"h2l8":[0,1573,91,125,1],"h4c5":[93,1573,76,125,1],"h4f5":[171,1573,90,125,1],"h4k5":[263,1573,88,125,1],"h4l5":[353,1573,77,125,1],"h4p5":[432,1573,83,125,1],"h4r5":[517,1573,76,125,1],"h4s5":[595,1573,76,125,1],"h0p5":[673,1573,84,124,1],"h3c5":[759,1573,77,124,1],"h3f5":[838,1573,84,124,1],"h3k5":[924,1573,84,124,1],"h3r5":[1010,1573,77,124,1],"h3s5":[1089,1573,77,124,1],"ashhound":[0,0,192,200,2],"crysent":[194,0,173,200,2],"gear":[369,0,162,200,2],"harpy":[533,0,185,200,2],"icefairy":[720,0,185,200,2],"imp":[907,0,173,200,2],"lavaturt":[1082,0,182,200,2],"owl":[1266,0,142,200,2],"phantom":[1410,0,139,200,2],"rknight":[1551,0,157,200,2],"skel":[1710,0,166,200,2],"voidjelly":[1878,0,148,200,2],"shadecat":[0,202,200,199,2],"wyvern":[202,202,200,197,2],"gargoyle":[404,202,200,190,2],"beetle":[606,202,200,185,2],"mimic":[808,202,200,181,2],"crab":[1010,202,200,180,2],"cloudsheep":[1212,202,200,175,2],"salam":[1414,202,200,171,2],"scarab":[1616,202,200,156,2],"runemoth":[1818,202,200,155,2],"w_bw1":[0,403,39,150,2],"w_bw2":[41,403,44,150,2],"w_bw3":[87,403,43,150,2],"w_bw4":[132,403,44,150,2],"w_bw5":[178,403,47,150,2],"w_st1":[227,403,41,150,2],"w_st2":[270,403,44,150,2],"w_st3":[316,403,56,150,2],"w_st4":[374,403,37,150,2],"w_st5":[413,403,53,150,2],"w_sw1":[468,403,45,150,2],"w_sw2":[515,403,52,150,2],"w_sw3":[569,403,52,150,2],"w_sw4":[623,403,52,150,2],"w_sw5":[677,403,51,150,2],"w_xs10":[730,403,56,150,2],"w_xs11":[788,403,55,150,2],"w_xs12":[845,403,50,150,2],"w_xs13":[897,403,52,150,2],"w_xs14":[951,403,64,150,2],"w_xs15":[1017,403,56,150,2],"w_xs6":[1075,403,56,150,2],"w_xs7":[1133,403,56,150,2],"w_xs8":[1191,403,56,150,2],"w_xs9":[1249,403,64,150,2],"w_xt10":[1315,403,43,150,2],"w_xt11":[1360,403,71,150,2],"w_xt12":[1433,403,61,150,2],"w_xt13":[1496,403,79,150,2],"w_xt14":[1577,403,71,150,2],"w_xt15":[1650,403,79,150,2],"w_xt6":[1731,403,50,150,2],"w_xt7":[1783,403,86,150,2],"w_xt8":[1871,403,81,150,2],"w_xt9":[1954,403,79,150,2],"w_xw10":[0,555,49,150,2],"w_xw11":[51,555,128,150,2],"w_xw12":[181,555,52,150,2],"w_xw13":[235,555,131,150,2],"w_xw14":[368,555,64,150,2],"w_xw15":[434,555,52,150,2],"w_xw6":[488,555,113,150,2],"w_xw7":[603,555,155,150,2],"w_xw8":[760,555,128,150,2],"w_xw9":[890,555,124,150,2],"skywhale":[1016,555,200,142,2],"eye":[1218,555,200,122,2],"hg0":[1420,555,93,110,2],"hg1":[1515,555,103,110,2],"hg2":[1620,555,92,110,2],"hg4":[1714,555,93,110,2],"hg5":[1809,555,103,110,2],"hg6":[1914,555,92,110,2],"i_ar1":[0,707,64,72,2],"i_ar2":[66,707,57,72,2],"i_ar3":[125,707,67,72,2],"i_ar5":[194,707,64,72,2],"i_bw1":[260,707,19,72,2],"i_bw2":[281,707,21,72,2],"i_bw3":[304,707,21,72,2],"i_bw4":[327,707,21,72,2],"i_bw5":[350,707,23,72,2],"i_crystalore":[375,707,59,72,2],"i_elix":[436,707,54,72,2],"i_er1":[492,707,71,72,2],"i_er2":[565,707,71,72,2],"i_er3":[638,707,57,72,2],"i_er4":[697,707,65,72,2],"i_essence":[764,707,43,72,2],"i_feather":[809,707,65,72,2],"i_flux":[876,707,63,72,2],"i_frost":[941,707,63,72,2],"i_frostpot":[1006,707,50,72,2],"i_glowherb":[1058,707,66,72,2],"i_hd2":[1126,707,62,72,2],"i_hd3":[1190,707,61,72,2],"i_herb":[1253,707,70,72,2],"i_iceore":[1325,707,60,72,2],"i_luck":[1387,707,61,72,2],"i_mithril":[1450,707,72,72,2],"i_nk1":[1524,707,71,72,2],"i_nk2":[1597,707,62,72,2],"i_nk3":[1661,707,58,72,2],"i_nk4":[1721,707,58,72,2],"i_nk5":[1781,707,72,72,2],"i_obsidian":[1855,707,63,72,2],"i_ori1":[1920,707,43,72,2],"i_ori2":[1965,707,48,72,2],"i_ori3":[0,781,39,72,2],"i_ori4":[41,781,54,72,2],"i_pot1":[97,781,51,72,2],"i_pot2":[150,781,41,72,2],"i_rg4":[193,781,69,72,2],"i_rg5":[264,781,68,72,2],"i_rune":[334,781,63,72,2],"i_rune3":[399,781,63,72,2],"i_scale":[464,781,70,72,2],"i_silk":[536,781,57,72,2],"i_st1":[595,781,20,72,2],"i_st2":[617,781,21,72,2],"i_st3":[640,781,27,72,2],"i_st4":[669,781,18,72,2],"i_st5":[689,781,26,72,2],"i_star":[717,781,71,72,2],"i_sw1":[790,781,22,72,2],"i_sw2":[814,781,25,72,2],"i_sw3":[841,781,25,72,2],"i_sw4":[868,781,25,72,2],"i_sw5":[895,781,24,72,2],"i_tl1":[921,781,34,72,2],"i_tl4":[957,781,71,72,2],"i_u0_0":[1030,781,62,72,2],"i_u0_1":[1094,781,59,72,2],"i_u0_2":[1155,781,59,72,2],"i_u0_4":[1216,781,54,72,2],"i_u0_5":[1272,781,55,72,2],"i_u10_0":[1329,781,61,72,2],"i_u10_1":[1392,781,31,72,2],"i_u10_2":[1425,781,30,72,2],"i_u10_4":[1457,781,47,72,2],"i_u10_5":[1506,781,67,72,2],"i_u10_6":[1575,781,41,72,2],"i_u1_0":[1618,781,24,72,2],"i_u1_1":[1644,781,25,72,2],"i_u1_2":[1671,781,30,72,2],"i_u1_4":[1703,781,46,72,2],"i_u1_5":[1751,781,70,72,2],"i_u1_6":[1823,781,55,72,2],"i_u2_0":[1880,781,48,72,2],"i_u2_1":[1930,781,33,72,2],"i_u2_2":[1965,781,41,72,2],"i_u2_4":[2008,781,28,72,2],"i_u2_5":[0,855,62,72,2],"i_u3_0":[64,855,30,72,2],"i_u3_1":[96,855,25,72,2],"i_u3_2":[123,855,55,72,2],"i_u3_4":[180,855,58,72,2],"i_u3_5":[240,855,57,72,2],"i_u3_6":[299,855,44,72,2],"i_u4_0":[345,855,33,72,2],"i_u4_1":[380,855,66,72,2],"i_u4_2":[448,855,29,72,2],"i_u4_4":[479,855,66,72,2],"i_u4_5":[547,855,72,72,2],"i_u5_0":[621,855,25,72,2],"i_u5_1":[648,855,65,72,2],"i_u5_2":[715,855,32,72,2],"i_u5_3":[749,855,64,72,2],"i_u5_4":[815,855,48,72,2],"i_u5_5":[865,855,65,72,2],"i_u6_0":[932,855,26,72,2],"i_u6_1":[960,855,52,72,2],"i_u6_2":[1014,855,40,72,2],"i_u6_3":[1056,855,58,72,2],"i_u6_4":[1116,855,48,72,2],"i_u6_5":[1166,855,57,72,2],"i_u6_6":[1225,855,56,72,2],"i_u7_0":[1283,855,32,72,2],"i_u7_1":[1317,855,61,72,2],"i_u7_2":[1380,855,32,72,2],"i_u7_4":[1414,855,44,72,2],"i_u7_5":[1460,855,66,72,2],"i_u7_6":[1528,855,58,72,2],"i_u8_0":[1588,855,61,72,2],"i_u8_1":[1651,855,28,72,2],"i_u8_2":[1681,855,44,72,2],"i_u8_3":[1727,855,56,72,2],"i_u8_5":[1785,855,58,72,2],"i_u8_6":[1845,855,52,72,2],"i_u9_0":[1899,855,51,72,2],"i_u9_1":[1952,855,61,72,2],"i_u9_2":[2015,855,31,72,2],"i_u9_4":[0,929,45,72,2],"i_u9_5":[47,929,70,72,2],"i_u9_6":[119,929,39,72,2],"i_ward":[160,929,36,72,2],"i_xa8":[198,929,62,72,2],"i_xb11":[262,929,62,72,2],"i_xb12":[326,929,71,72,2],"i_xb15":[399,929,69,72,2],"i_xg11":[470,929,67,72,2],"i_xg12":[539,929,71,72,2],"i_xg13":[612,929,71,72,2],"i_xg15":[685,929,72,72,2],"i_xg6":[759,929,71,72,2],"i_xg9":[832,929,71,72,2],"i_xh10":[905,929,54,72,2],"i_xh12":[961,929,61,72,2],"i_xh13":[1024,929,61,72,2],"i_xh14":[1087,929,61,72,2],"i_xh15":[1150,929,58,72,2],"i_xh6":[1210,929,64,72,2],"i_xh7":[1276,929,66,72,2],"i_xh9":[1344,929,60,72,2],"i_xn10":[1406,929,56,72,2],"i_xn11":[1464,929,52,72,2],"i_xn12":[1518,929,55,72,2],"i_xn13":[1575,929,55,72,2],"i_xn14":[1632,929,50,72,2],"i_xn15":[1684,929,51,72,2],"i_xn6":[1737,929,69,72,2],"i_xn7":[1808,929,66,72,2],"i_xn8":[1876,929,56,72,2],"i_xn9":[1934,929,63,72,2],"i_xr10":[0,1003,64,72,2],"i_xr11":[66,1003,67,72,2],"i_xr12":[135,1003,69,72,2],"i_xr13":[206,1003,66,72,2],"i_xr14":[274,1003,56,72,2],"i_xr15":[332,1003,59,72,2],"i_xr6":[393,1003,65,72,2],"i_xr7":[460,1003,70,72,2],"i_xr8":[532,1003,60,72,2],"i_xr9":[594,1003,69,72,2],"i_xs10":[665,1003,27,72,2],"i_xs11":[694,1003,26,72,2],"i_xs12":[722,1003,24,72,2],"i_xs13":[748,1003,25,72,2],"i_xs14":[775,1003,30,72,2],"i_xs15":[807,1003,27,72,2],"i_xs6":[836,1003,27,72,2],"i_xs7":[865,1003,27,72,2],"i_xs8":[894,1003,27,72,2],"i_xs9":[923,1003,31,72,2],"i_xt10":[956,1003,21,72,2],"i_xt11":[979,1003,34,72,2],"i_xt12":[1015,1003,29,72,2],"i_xt13":[1046,1003,38,72,2],"i_xt14":[1086,1003,34,72,2],"i_xt15":[1122,1003,38,72,2],"i_xt6":[1162,1003,24,72,2],"i_xt7":[1188,1003,42,72,2],"i_xt8":[1232,1003,39,72,2],"i_xt9":[1273,1003,38,72,2],"i_xw10":[1313,1003,24,72,2],"i_xw11":[1339,1003,61,72,2],"i_xw12":[1402,1003,25,72,2],"i_xw13":[1429,1003,63,72,2],"i_xw14":[1494,1003,31,72,2],"i_xw15":[1527,1003,25,72,2],"i_xw6":[1554,1003,54,72,2],"i_xw8":[1610,1003,61,72,2],"i_xw9":[1673,1003,59,72,2],"i_fiber":[1734,1003,72,71,2],"i_moonstone":[1808,1003,72,71,2],"i_rune2":[1882,1003,72,71,2],"i_xb6":[1956,1003,72,71,2],"i_xb9":[0,1077,72,71,2],"i_xg8":[74,1077,72,71,2],"i_ar6":[148,1077,72,70,2],"i_plan":[222,1077,72,70,2],"i_rg3":[296,1077,72,70,2],"i_rubyore":[370,1077,72,70,2],"i_u4_6":[444,1077,72,70,2],"i_u8_4":[518,1077,72,70,2],"i_xb13":[592,1077,72,70,2],"i_xw7":[666,1077,72,70,2],"i_gl4":[740,1077,72,69,2],"i_hd1":[814,1077,72,69,2],"i_rg2":[888,1077,72,69,2],"i_silver":[962,1077,72,69,2],"i_gl2":[1036,1077,72,68,2],"i_xb14":[1110,1077,72,68,2],"i_xb7":[1184,1077,72,68,2],"i_xg14":[1258,1077,72,68,2],"i_xg7":[1332,1077,72,68,2],"i_bt1":[1406,1077,72,67,2],"i_darkiron":[1480,1077,72,67,2],"i_gl3":[1554,1077,72,67,2],"i_gold":[1628,1077,72,67,2],"i_tl2":[1702,1077,72,67,2],"i_tl3":[1776,1077,72,67,2],"i_whet2":[1850,1077,72,67,2],"i_whet3":[1924,1077,72,67,2],"i_xa15":[0,1150,72,67,2],"i_copper":[74,1150,72,66,2],"i_ore":[148,1150,72,66,2],"i_whet":[222,1150,72,66,2],"i_xa12":[296,1150,72,66,2],"i_ar4":[370,1150,72,65,2],"i_bt2":[444,1150,72,65,2],"i_bt4":[518,1150,72,65,2],"i_gl1":[592,1150,72,65,2],"i_rg1":[666,1150,72,65,2],"i_wood":[740,1150,72,65,2],"i_xa9":[814,1150,72,65,2],"i_xa14":[888,1150,72,64,2],"i_xg10":[962,1150,72,64,2],"hg3":[1036,1150,110,63,2],"hg7":[1148,1150,110,63,2],"i_xa6":[1260,1150,72,63,2],"i_xb10":[1334,1150,72,62,2],"i_bluestone":[1408,1150,72,61,2],"i_u2_3":[1482,1150,72,61,2],"i_u7_3":[1556,1150,72,61,2],"i_xa11":[1630,1150,72,61,2],"i_xa13":[1704,1150,72,61,2],"i_xb8":[1778,1150,72,61,2],"i_u5_6":[1852,1150,72,60,2],"i_xa7":[1926,1150,72,60,2],"i_fur":[0,1219,72,59,2],"i_starsteel":[74,1219,72,59,2],"i_bronze":[148,1219,72,58,2],"i_frostmith":[222,1219,72,58,2],"i_leather":[296,1219,72,58,2],"i_moonsteel":[370,1219,72,58,2],"i_steel":[444,1219,72,58,2],"i_xa10":[518,1219,72,58,2],"i_cloth":[592,1219,72,57,2],"i_u4_3":[666,1219,72,56,2],"i_bt3":[740,1219,72,54,2],"i_jelly":[814,1219,72,54,2],"i_u2_6":[888,1219,72,54,2],"i_u3_3":[962,1219,72,54,2],"i_xh11":[1036,1219,72,54,2],"i_u9_3":[1110,1219,72,53,2],"i_dust":[1184,1219,72,52,2],"i_xh8":[1258,1219,72,52,2],"i_hd4":[1332,1219,72,50,2],"i_spore":[1406,1219,72,50,2],"i_u10_3":[1480,1219,72,50,2],"i_u1_3":[1554,1219,72,42,2],"i_u0_3":[1628,1219,72,40,2]};
const ART_META={"h0c0":[-18.6,-45.5,-0.9,-130.0,65.0],"h0c1":[-27.3,-45.1,-0.9,-130.0,65.0],"h0c2":[-22.5,-45.1,0.0,-130.0,65.9],"h0c3":[16.5,-45.5,0.0,-129.1,62.4],"h0c4":[23.8,-45.1,-0.4,-129.1,62.4],"h0c5":[30.8,-59.4,3.5,-126.5,66.7],"h0c6":[-19.9,-45.1,-0.9,-130.0,65.9],"h0c7":[15.6,-45.9,0.0,-128.3,62.4],"h0c8":[23.8,-45.1,0.0,-129.1,61.5],"h0f0":[-20.8,-45.1,-0.9,-130.0,65.9],"h0f1":[-32.1,-45.5,-5.2,-130.0,65.9],"h0f2":[-22.5,-45.1,4.3,-130.0,65.9],"h0f3":[18.2,-45.9,0.0,-128.3,62.4],"h0f4":[25.1,-45.1,0.0,-129.1,62.4],"h0f5":[39.0,-59.4,11.3,-126.5,67.6],"h0f6":[-22.5,-45.1,-3.5,-129.1,65.9],"h0f7":[19.1,-45.1,0.9,-129.1,62.4],"h0f8":[27.3,-44.2,4.8,-127.4,62.4],"h0k0":[-19.5,-45.5,-1.3,-130.0,65.9],"h0k1":[-32.9,-45.5,-6.5,-130.0,65.0],"h0k2":[-28.2,-45.1,5.6,-130.0,65.9],"h0k3":[16.5,-45.5,0.0,-129.1,62.4],"h0k4":[25.1,-45.1,0.0,-129.1,62.4],"h0k5":[37.7,-59.4,10.0,-126.5,67.6],"h0k6":[-22.1,-45.1,-4.8,-130.0,65.9],"h0k7":[15.6,-45.9,0.0,-129.1,62.4],"h0k8":[26.4,-44.2,1.7,-127.4,63.3],"h0l0":[-19.1,-46.8,-0.4,-129.1,65.0],"h0l1":[-28.6,-45.1,-1.3,-130.0,66.7],"h0l2":[-31.2,-47.2,0.9,-130.0,65.9],"h0l3":[16.9,-44.6,0.0,-126.5,61.5],"h0l4":[17.8,-44.2,0.0,-127.4,61.5],"h0l5":[33.4,-58.5,6.1,-124.8,66.7],"h0l6":[-20.4,-45.1,-0.4,-130.0,65.9],"h0l7":[28.6,-45.1,-1.3,-127.4,63.3],"h0l8":[26.9,-44.2,0.9,-127.4,62.4],"h0p0":[-20.4,-45.1,-0.4,-130.0,65.9],"h0p1":[-28.2,-45.1,-0.4,-130.0,65.9],"h0p2":[-22.1,-45.5,0.0,-130.0,65.0],"h0p3":[17.8,-45.1,0.0,-125.7,61.5],"h0p4":[25.1,-44.2,1.3,-127.4,61.5],"h0p5":[35.1,-57.6,8.2,-123.9,65.9],"h0p6":[-21.2,-45.5,-0.4,-130.0,65.9],"h0p7":[19.5,-44.6,1.7,-127.4,61.5],"h0p8":[23.0,-44.2,1.7,-126.5,61.5],"h0r0":[-22.1,-45.1,-0.9,-130.0,65.0],"h0r1":[-27.3,-45.5,-0.9,-130.0,65.0],"h0r2":[-24.3,-49.0,0.0,-130.0,65.9],"h0r3":[19.9,-45.1,0.0,-129.1,62.4],"h0r4":[19.9,-45.5,0.0,-129.1,62.4],"h0r5":[30.8,-59.4,3.5,-126.5,66.7],"h0r6":[-26.0,-45.1,-0.9,-130.0,65.9],"h0r7":[24.3,-45.1,0.0,-129.1,62.4],"h0r8":[23.4,-46.5,0.0,-129.1,62.4],"h0s0":[-18.6,-45.5,-0.9,-130.0,65.0],"h0s1":[-27.3,-45.5,-0.9,-130.0,65.0],"h0s2":[-23.4,-45.1,0.0,-130.0,65.9],"h0s3":[16.5,-45.1,0.0,-128.3,62.4],"h0s4":[24.3,-45.1,0.0,-129.1,62.4],"h0s5":[31.2,-59.4,3.9,-126.5,66.7],"h0s6":[-17.3,-45.9,-0.9,-130.0,65.9],"h0s7":[14.7,-52.9,0.0,-127.4,62.4],"h0s8":[25.1,-44.2,0.0,-127.4,62.4],"h1c0":[-30.8,-57.2,-4.3,-128.3,63.3],"h1c1":[-32.9,-45.1,-5.6,-129.1,65.0],"h1c2":[-35.1,-58.9,4.8,-129.1,65.9],"h1c3":[23.4,-69.3,3.5,-127.4,60.7],"h1c4":[29.5,-45.1,3.5,-130.0,60.7],"h1c5":[34.7,-59.8,6.9,-124.8,67.6],"h1c6":[-30.8,-58.1,-5.6,-129.1,65.9],"h1c7":[23.8,-69.3,4.8,-127.4,60.7],"h1c8":[29.9,-45.5,4.8,-129.1,60.7],"h1f0":[-30.8,-56.8,-4.3,-128.3,63.3],"h1f1":[-32.1,-45.9,-5.6,-129.1,65.0],"h1f2":[-33.8,-59.4,4.8,-129.1,65.0],"h1f3":[23.4,-69.3,3.5,-127.4,60.7],"h1f4":[29.5,-45.9,3.5,-130.0,60.7],"h1f5":[37.7,-59.8,10.0,-124.8,67.6],"h1f6":[-29.9,-57.6,-5.2,-129.1,65.0],"h1f7":[23.8,-69.3,4.8,-128.3,60.7],"h1f8":[31.2,-45.5,6.1,-130.0,60.7],"h1k0":[-30.8,-57.2,-4.3,-128.3,63.3],"h1k1":[-32.9,-45.1,-5.6,-129.1,65.0],"h1k2":[-34.7,-58.9,4.3,-129.1,65.9],"h1k3":[23.4,-69.3,3.5,-127.4,60.7],"h1k4":[28.6,-45.5,3.5,-130.0,60.7],"h1k5":[36.4,-59.8,8.7,-124.8,67.6],"h1k6":[-28.6,-58.1,-4.8,-129.1,65.0],"h1k7":[23.8,-70.2,4.8,-129.1,60.7],"h1k8":[23.4,-69.3,3.5,-127.4,60.7],"h1l0":[-31.2,-57.2,-4.3,-129.1,64.1],"h1l1":[-32.9,-45.5,-5.6,-130.0,65.0],"h1l2":[-34.7,-59.8,4.8,-130.0,65.0],"h1l3":[23.4,-69.3,3.5,-127.4,60.7],"h1l4":[29.5,-45.1,3.5,-129.1,60.7],"h1l5":[34.7,-60.7,6.9,-125.7,67.6],"h1l6":[-29.9,-58.5,-5.2,-130.0,65.0],"h1l7":[24.3,-45.1,4.3,-130.0,62.4],"h1l8":[31.2,-45.1,4.3,-130.0,62.4],"h1p0":[-31.2,-58.1,-4.3,-130.0,64.1],"h1p1":[-32.5,-45.1,-4.8,-130.0,64.1],"h1p2":[-34.7,-59.4,4.3,-130.0,65.9],"h1p3":[22.5,-69.3,3.5,-128.3,60.7],"h1p4":[29.0,-45.1,3.0,-128.3,60.7],"h1p5":[36.8,-60.2,9.1,-125.7,67.6],"h1p6":[-30.3,-58.5,-5.6,-130.0,65.0],"h1p7":[28.2,-45.1,3.9,-128.3,60.7],"h1p8":[28.2,-45.1,3.9,-128.3,60.7],"h1r0":[-30.8,-57.2,-4.3,-128.3,63.3],"h1r1":[-32.1,-45.9,-5.6,-129.1,65.0],"h1r2":[-34.7,-58.9,4.8,-129.1,65.0],"h1r3":[23.4,-56.8,3.5,-127.4,60.7],"h1r4":[28.6,-45.1,3.5,-130.0,60.7],"h1r5":[34.7,-59.8,6.9,-124.8,67.6],"h1r6":[-30.3,-58.1,-5.6,-129.1,65.0],"h1r7":[29.9,-45.9,4.8,-130.0,60.7],"h1r8":[31.2,-44.6,4.3,-127.4,60.7],"h1s0":[-30.8,-56.8,-4.3,-128.3,63.3],"h1s1":[-32.1,-45.5,-5.6,-128.3,65.0],"h1s2":[-34.7,-58.9,4.8,-129.1,65.0],"h1s3":[23.4,-69.3,3.5,-127.4,60.7],"h1s4":[29.9,-45.5,3.9,-130.0,60.7],"h1s5":[34.7,-59.8,6.9,-124.8,67.6],"h1s6":[-29.9,-58.1,-5.2,-129.1,65.0],"h1s7":[24.7,-68.5,4.8,-126.5,60.7],"h1s8":[29.9,-45.5,4.8,-130.0,60.7],"h2c0":[-23.0,-70.2,-0.4,-129.1,98.8],"h2c1":[-30.3,-45.5,-0.4,-130.0,99.7],"h2c2":[-21.2,-45.1,-0.4,-130.0,98.8],"h2c3":[29.9,-69.3,-0.4,-127.4,91.9],"h2c4":[29.5,-57.6,-0.4,-130.0,92.7],"h2c5":[32.9,-60.1,-0.4,-126.5,99.7],"h2c6":[-23.4,-70.2,-0.4,-130.0,99.7],"h2c7":[28.6,-70.2,-0.4,-130.0,94.5],"h2c8":[21.7,-45.1,-0.4,-130.0,92.7],"h2f0":[-23.0,-70.2,-0.4,-129.1,98.8],"h2f1":[-30.3,-45.5,-0.4,-130.0,99.7],"h2f2":[-25.6,-45.1,-0.4,-130.0,98.8],"h2f3":[30.8,-69.3,-0.4,-127.4,91.9],"h2f4":[29.9,-70.2,-0.4,-130.0,93.6],"h2f5":[32.9,-58.9,0.0,-125.7,98.8],"h2f6":[-24.3,-70.2,-0.4,-129.1,99.7],"h2f7":[28.6,-70.2,-0.4,-130.0,94.5],"h2f8":[30.3,-70.2,-0.4,-129.1,92.7],"h2k0":[-23.0,-70.2,-0.4,-129.1,98.8],"h2k1":[-29.9,-45.5,-0.4,-130.0,98.8],"h2k2":[-29.9,-45.1,-0.4,-130.0,98.8],"h2k3":[29.9,-69.3,-0.4,-127.4,91.9],"h2k4":[29.5,-53.7,-0.4,-130.0,92.7],"h2k5":[32.9,-60.1,-0.4,-126.5,99.7],"h2k6":[-23.4,-57.6,-0.4,-130.0,99.7],"h2k7":[28.6,-55.5,-0.4,-131.7,94.5],"h2k8":[27.3,-70.2,-0.4,-129.1,93.6],"h2l0":[-22.1,-53.7,-0.4,-130.0,98.8],"h2l1":[-29.9,-45.5,-0.4,-130.0,98.8],"h2l2":[-29.0,-45.1,-0.4,-129.1,97.1],"h2l3":[30.3,-69.3,-0.4,-127.4,91.0],"h2l4":[30.3,-69.3,-0.4,-127.4,91.0],"h2l5":[32.5,-59.5,-0.4,-125.7,98.8],"h2l6":[-23.4,-53.7,-0.4,-130.0,99.7],"h2l7":[30.8,-68.5,-0.4,-125.7,90.1],"h2l8":[30.8,-67.6,-0.9,-124.8,89.3],"h2p0":[-23.0,-70.2,-0.4,-130.0,98.8],"h2p1":[-30.8,-45.5,-0.4,-130.0,98.8],"h2p2":[-30.8,-70.2,-0.4,-129.1,95.3],"h2p3":[30.3,-69.3,-0.4,-127.4,91.0],"h2p4":[30.3,-68.5,-0.4,-126.5,91.0],"h2p5":[32.5,-59.8,-0.4,-126.5,98.8],"h2p6":[-24.3,-45.1,-0.4,-130.0,99.7],"h2p7":[30.3,-68.5,-0.4,-125.7,91.0],"h2p8":[30.8,-68.5,-0.4,-125.7,91.9],"h2r0":[-24.7,-45.5,-0.4,-129.1,98.8],"h2r1":[-30.3,-45.5,-0.4,-130.0,99.7],"h2r2":[-21.2,-48.9,-0.4,-130.0,98.8],"h2r3":[29.9,-69.3,-0.4,-127.4,91.9],"h2r4":[31.2,-45.9,-0.4,-130.0,92.7],"h2r5":[32.9,-60.1,-0.4,-126.5,99.7],"h2r6":[-25.1,-45.5,-0.4,-130.0,99.7],"h2r7":[28.6,-71.1,-0.4,-130.9,94.5],"h2r8":[32.5,-69.3,-0.4,-128.3,95.3],"h2s0":[-23.4,-70.2,-0.4,-129.1,99.7],"h2s1":[-30.3,-45.5,-0.4,-130.0,99.7],"h2s2":[-21.2,-45.1,-0.4,-130.0,98.8],"h2s3":[31.2,-69.3,-0.9,-127.4,91.9],"h2s4":[29.5,-70.2,-0.4,-130.0,92.7],"h2s5":[32.9,-59.2,-0.4,-125.7,99.7],"h2s6":[-23.4,-70.2,-0.4,-130.0,99.7],"h2s7":[30.3,-70.2,-0.4,-129.1,94.5],"h2s8":[30.3,-46.4,-0.4,-130.0,92.7],"h3c0":[-16.0,-45.9,-0.4,-130.0,69.3],"h3c1":[-25.6,-45.1,-0.4,-130.0,69.3],"h3c2":[-23.0,-45.1,-0.4,-129.1,69.3],"h3c3":[15.2,-44.6,-0.4,-125.7,67.6],"h3c4":[25.6,-45.1,-0.9,-127.4,68.5],"h3c5":[28.2,-58.1,2.2,-123.1,69.3],"h3c6":[-16.9,-45.1,-0.4,-129.1,69.3],"h3c7":[23.0,-45.1,-0.4,-127.4,67.6],"h3c8":[24.7,-45.1,-0.4,-127.4,67.6],"h3f0":[-17.8,-46.8,-0.4,-129.1,69.3],"h3f1":[-26.0,-45.1,-0.4,-130.0,70.2],"h3f2":[-23.4,-45.1,0.0,-129.1,69.3],"h3f3":[17.8,-44.2,-0.4,-125.7,67.6],"h3f4":[22.1,-45.1,-0.9,-127.4,68.5],"h3f5":[31.6,-58.1,5.6,-123.1,69.3],"h3f6":[-18.6,-45.1,-0.4,-130.0,69.3],"h3f7":[22.5,-45.1,-0.4,-128.3,66.7],"h3f8":[22.1,-44.2,-0.4,-126.5,67.6],"h3k0":[-17.8,-45.1,-0.4,-130.0,69.3],"h3k1":[-26.9,-45.1,-1.7,-130.0,69.3],"h3k2":[-31.6,-45.1,0.9,-129.1,70.2],"h3k3":[16.0,-45.1,-0.4,-125.7,67.6],"h3k4":[16.9,-45.1,-0.9,-127.4,68.5],"h3k5":[31.6,-58.1,5.6,-123.1,69.3],"h3k6":[-18.2,-45.1,-0.9,-130.0,69.3],"h3k7":[23.0,-45.1,-0.4,-127.4,67.6],"h3k8":[23.0,-44.2,-0.4,-127.4,67.6],"h3l0":[-16.9,-45.9,-0.9,-129.1,70.2],"h3l1":[-27.7,-45.1,-2.6,-130.0,69.3],"h3l2":[-28.2,-45.1,2.2,-129.1,69.3],"h3l3":[16.0,-45.9,-0.4,-128.3,67.6],"h3l4":[19.5,-45.1,-0.4,-127.4,67.6],"h3l5":[32.1,-58.1,6.5,-125.7,70.2],"h3l6":[-18.6,-45.9,-1.3,-130.0,69.3],"h3l7":[19.9,-45.1,-0.4,-127.4,68.5],"h3l8":[20.4,-45.1,-0.4,-127.4,67.6],"h3p0":[-18.2,-45.9,-0.4,-130.0,70.2],"h3p1":[-25.6,-45.1,-0.4,-130.0,69.3],"h3p2":[-24.7,-45.1,0.4,-128.3,69.3],"h3p3":[17.3,-45.9,-0.4,-128.3,68.5],"h3p4":[20.8,-45.1,0.0,-130.0,69.3],"h3p5":[32.9,-58.1,6.9,-124.8,71.1],"h3p6":[-17.8,-45.5,-0.4,-129.1,69.3],"h3p7":[16.9,-46.8,0.4,-128.3,69.3],"h3p8":[24.3,-44.2,0.0,-126.5,69.3],"h3r0":[-20.4,-45.1,-0.4,-130.0,69.3],"h3r1":[-25.6,-45.1,-0.4,-130.0,69.3],"h3r2":[-24.7,-48.5,-0.4,-129.1,69.3],"h3r3":[18.6,-44.2,-0.4,-125.7,67.6],"h3r4":[23.8,-45.1,-0.9,-127.4,68.5],"h3r5":[28.2,-58.1,2.2,-123.1,69.3],"h3r6":[-19.5,-45.1,-0.4,-130.0,69.3],"h3r7":[18.2,-45.1,-0.4,-128.3,66.7],"h3r8":[25.6,-44.2,-0.4,-124.8,67.6],"h3s0":[-18.6,-45.5,-0.4,-129.1,69.3],"h3s1":[-25.6,-45.1,-0.4,-130.0,69.3],"h3s2":[-24.7,-47.7,-0.4,-129.1,69.3],"h3s3":[17.8,-44.2,-0.9,-125.7,68.5],"h3s4":[23.0,-45.1,-0.4,-127.4,69.3],"h3s5":[28.2,-58.1,1.7,-123.1,70.2],"h3s6":[-18.6,-45.5,-0.4,-130.0,69.3],"h3s7":[23.0,-45.1,-0.4,-127.4,67.6],"h3s8":[23.0,-45.9,-0.4,-127.4,69.3],"h4c0":[-26.0,-70.2,-0.4,-129.1,78.9],"h4c1":[-34.7,-45.1,-0.4,-129.1,78.9],"h4c2":[-34.2,-45.5,-0.4,-129.1,79.7],"h4c3":[23.0,-69.3,-0.4,-128.3,74.5],"h4c4":[31.6,-45.9,-0.4,-130.0,74.5],"h4c5":[31.2,-59.8,2.2,-124.8,70.2],"h4c6":[-26.4,-70.2,-0.4,-129.1,79.7],"h4c7":[22.5,-70.2,-0.4,-129.1,73.7],"h4c8":[31.2,-45.9,-0.4,-130.0,73.7],"h4f0":[-26.0,-53.7,-0.4,-129.1,78.9],"h4f1":[-34.2,-45.5,-0.4,-129.1,78.0],"h4f2":[-33.8,-45.5,-0.4,-128.3,78.9],"h4f3":[23.0,-51.8,-0.4,-128.3,74.5],"h4f4":[23.0,-51.8,-0.4,-128.3,74.5],"h4f5":[38.1,-59.8,9.1,-124.8,70.2],"h4f6":[-25.1,-51.0,-0.4,-128.3,78.9],"h4f7":[23.0,-45.5,-0.4,-130.0,74.5],"h4f8":[31.2,-45.5,-0.4,-130.0,73.7],"h4k0":[-26.0,-57.6,-0.4,-129.1,78.9],"h4k1":[-34.7,-45.5,-0.4,-129.1,78.9],"h4k2":[-34.2,-45.5,-0.4,-129.1,79.7],"h4k3":[23.0,-57.2,-0.4,-128.3,74.5],"h4k4":[31.2,-45.5,-0.4,-130.0,73.7],"h4k5":[36.8,-59.8,8.2,-124.8,69.3],"h4k6":[-26.4,-57.6,-0.4,-129.1,79.7],"h4k7":[22.5,-69.3,-0.4,-128.3,73.7],"h4k8":[29.5,-44.2,-0.4,-125.7,73.7],"h4l0":[-26.0,-57.2,-0.4,-128.3,78.9],"h4l1":[-34.7,-45.1,-0.4,-129.1,78.9],"h4l2":[-18.2,-45.1,-0.4,-128.3,78.9],"h4l3":[23.0,-57.2,-0.4,-128.3,74.5],"h4l4":[30.8,-45.5,-0.4,-130.0,74.5],"h4l5":[31.6,-59.8,2.6,-124.8,70.2],"h4l6":[-26.9,-45.1,-0.4,-128.3,78.9],"h4l7":[23.8,-69.3,-0.4,-128.3,74.5],"h4l8":[29.0,-44.2,-0.4,-127.4,74.5],"h4p0":[-26.4,-45.1,-0.4,-128.3,79.7],"h4p1":[-34.7,-45.1,-0.4,-129.1,78.9],"h4p2":[-33.8,-45.1,-0.4,-129.1,78.9],"h4p3":[23.8,-53.5,-0.4,-128.3,74.5],"h4p4":[29.5,-45.1,-0.4,-130.0,75.4],"h4p5":[34.7,-59.8,5.2,-124.8,71.1],"h4p6":[-26.9,-45.1,-0.4,-129.1,78.9],"h4p7":[25.1,-45.1,-0.4,-130.0,75.4],"h4p8":[30.3,-45.1,-0.4,-130.0,75.4],"h4r0":[-27.7,-45.9,-0.4,-129.1,78.9],"h4r1":[-34.7,-45.1,-0.4,-129.1,78.9],"h4r2":[-34.2,-45.5,-0.4,-129.1,79.7],"h4r3":[24.7,-45.5,-0.4,-128.3,74.5],"h4r4":[31.6,-45.5,-0.4,-129.1,74.5],"h4r5":[31.2,-59.8,2.2,-124.8,70.2],"h4r6":[-27.3,-45.9,-0.4,-129.1,79.7],"h4r7":[24.3,-45.1,-0.4,-128.3,73.7],"h4r8":[31.6,-45.9,-0.4,-130.0,74.5],"h4s0":[-26.0,-70.2,-0.4,-129.1,78.9],"h4s1":[-34.7,-45.5,-0.4,-129.1,78.9],"h4s2":[-34.2,-45.5,-0.4,-129.1,79.7],"h4s3":[23.8,-69.3,-0.4,-128.3,74.5],"h4s4":[31.6,-45.5,-0.4,-130.0,74.5],"h4s5":[31.2,-59.8,2.2,-124.8,70.2],"h4s6":[-26.4,-70.2,-0.4,-129.1,79.7],"h4s7":[23.0,-70.2,-0.4,-129.1,74.5],"h4s8":[31.6,-45.9,-0.4,-130.0,74.5]};

/* ---------- 그림 (Higgsfield로 만든 원본 일러스트) ---------- */
const ART={ok:false,imgs:[],ws:[],map:ART_MAP,pat:null};
(function(){if(typeof Image==='undefined'||!ART_SRCS||!ART_SRCS.length)return;let n=0;ART_SRCS.forEach((src,i)=>{const im=new Image();im.onload=()=>{ART.imgs[i]=im;try{const c=document.createElement('canvas');c.width=im.width;c.height=im.height;const g=c.getContext('2d');if(g&&g.drawImage){g.drawImage(im,0,0);g.globalCompositeOperation='source-in';g.fillStyle='#ffffff';g.fillRect(0,0,c.width,c.height);ART.ws[i]=c}}catch(e){}
 if(++n===ART_SRCS.length){ART.ok=true;texCache=null;ART.pat=null;if(typeof refreshLookUI==='function')refreshLookUI();if(typeof icoCss==='function')icoCss()}};im.onerror=()=>{};im.src=src})})();
function AI(r){return ART.imgs[r[4]|0]}
const CHK=62/130;
const ADH={tree:104,pine:104,bush:36,rock:32,flower:18,crystal:46,stalag:56,mush:24,house:124,shop:128,fount:112,camp:58,reed:42,torch:50,grass:15,snowgrass:15};
function spr(n,x,y,h,flip,white){const r=ART.map[n];if(!r)return false;const s=h/r[3],w=r[2]*s;cx.save();cx.translate(x,y);if(flip)cx.scale(-1,1);cx.drawImage(AI(r),r[0],r[1],r[2],r[3],-w/2,-h,w,h);if(white&&ART.ws[r[4]|0]){cx.globalAlpha*=white;cx.drawImage(ART.ws[r[4]|0],r[0],r[1],r[2],r[3],-w/2,-h,w,h)}cx.restore();return true}
const OKEY={robe:'r',leather:'l',plate:'p',scale:'k',silk:'s',frost:'f'};
function outfitKey(){const b=S.eq.body?B[S.eq.body.b]:null;return b&&OKEY[b.look]||'c'}
function charKey(hs,o){const A=ART.map;let k='h'+(hs|0)+o;if(A[k+'0'])return k;const fb={r:'c',s:'c',k:'l',f:'p'}[o];if(fb&&A['h'+(hs|0)+fb+'0'])return'h'+(hs|0)+fb;k='h'+(hs|0)+'c';return A[k+'0']?k:'h4c'}
const META=typeof ART_META!=='undefined'?ART_META:{};
const HGI={cap:0,helm:1,hood:2,crown:3},HGF={cap:[1.04,.42],helm:[1.06,.72],hood:[1.12,1.02],crown:[.72,.24]};
const WCF=[1,6,2,6],WCB=[4,7,8,7];
function wcyc(){const u=((P.walk/(Math.PI*2))%1+1)%1,q=u*4,i=Math.floor(q)%4;return[i,q-Math.floor(q)]}
function hasW(k){return !!(ART.map&&ART.map[k+'6']&&ART.map[k+'7']&&ART.map[k+'8'])}
function poseOf(back,mv,f){if(P.swing>0||P.combo||P.rapid||P.charge)return[5,f<0];const s=Math.sin(P.walk);
 if(mv&&hasW(charKey(S.look.hs,outfitKey()))){const [i]=wcyc();return back?[WCB[i],f<0]:[WCF[i],f>0]}
 if(back){if(mv&&Math.abs(s)>.55)return[4,f<0];return[3,f<0]}
 if(mv){if(s>.55)return[1,f>0];if(s<-.55)return[2,f>0];return[0,f>0]}return[0,f>0]}
function artWeapon(k,p,fl,s,bob){const it=S.eq.weapon;const bk=it?it.b:null,b=bk?B[bk]:null;const M=META[k+p];if(!M)return;
 let [mx,my]=handBl(k,p);let hx=mx*s,hy=my*s+bob;if(fl)hx=-hx;const dir=fl?-1:1;
 const wt=b?b.wt:'fist';if(wt==='fist')return;const wk=ART.map['w_'+bk]?'w_'+bk:'w_'+(b.art||bk),r=ART.map[wk];if(!r)return;
 const prog=P.swing>0?1-P.swing/.25:0;let a,gr,H;
 let tr=null;if(wt==='sword'){H=30+Math.min(b.t,8)*2.4;gr=.13;const q=Math.min(1,prog*1.3),ak=P.ak||'side';
  if(p===5){if(ak==='down'){a=-2.6+3.3*q;tr=[-2.6,a]}else if(ak==='up'){a=1.5-3.3*q;tr=[1.5,a]}else if(ak==='thrust'||ak==='rush'){a=1.45;hx+=(fl?-1:1)*14*Math.sin(q*Math.PI)}else if(ak==='crit'){a=-3+6.6*q;tr=[-3,a]}else{a=-1.5+2.9*q;tr=[-1.5,a]}}
  else a=[3,4,7,8].includes(p)?.35:(-.5+Math.sin(P.walk)*.15*(P.moving?1:0));if(P.spin>0){a=now*28;tr=null}}
 else if(wt==='bow'){H=40;gr=.5;a=p===5?(P.ak==='crit'?-.25:P.cst%2?.15:-.1):[3,4,7,8].includes(p)?.2:.25;if(p===5)hx-=(fl?-1:1)*4*Math.sin(Math.min(1,prog)*Math.PI)}
 else{H=50;gr=.32;const q=Math.min(1,prog*1.2);a=p===5?(P.ak==='down'?-.8+1.9*q:P.ak==='up'?1.4-1.6*q:P.ak==='thrust'||P.ak==='rush'?1.3:P.ak==='crit'?q*6.28:.9):-.12;if(p===5&&(P.ak==='down'||P.ak==='crit'))hy-=6*Math.sin(q*Math.PI)}
 const gc=GR[it.g].c;cx.save();cx.translate(hx,hy);cx.scale(dir,1);if(tr&&prog<1)atkTrail(H,tr[0],tr[1],P.ak==='crit'?'#ffd34a':it.g>=2?gc:'#e8f4ff',P.ak==='crit');cx.rotate(a);
 if(it.g>=2||it.e>=3){cx.globalCompositeOperation='lighter';cx.globalAlpha=Math.min(.5,.1+it.e*.025+it.g*.06);nol(()=>ell(0,-H*(1-gr)*.5,H*.16+it.e*.3,H*.5,gc));cx.globalAlpha=1;cx.globalCompositeOperation='source-over'}
 const sc=H/r[3],w=r[2]*sc;cx.drawImage(AI(r),r[0],r[1],r[2],r[3],-w/2,-H*(1-gr),w,H);cx.restore()}
/* 걷기 중 손 위치를 프레임 사이에서 부드럽게 이어 줌 (프레임이 바뀌어도 무기가 튀지 않게) */
function handBl(k,p){const M=META[k+p];if(!P.moving||p===5||P.swing>0)return[M[0],M[1]];
 if(hasW(k)&&p!==0&&p!==3){const back=[4,7,8].includes(p),C=back?WCB:WCF;const [i,fr]=wcyc();const cur=META[k+C[i]],o=fr<.5?META[k+C[(i+3)%4]]:META[k+C[(i+1)%4]],w=fr<.5?.5-fr:fr-.5;if(cur&&o)return[cur[0]+(o[0]-cur[0])*w,cur[1]+(o[1]-cur[1])*w]}const back=p===3||p===4;const b0=META[k+(back?'3':'0')]||M;const sw=Math.sin(P.walk),a=Math.abs(sw);
 const nx=back?META[k+'4']:META[k+(sw>0?'1':'2')];if(!nx)return[M[0],M[1]];return[b0[0]+(nx[0]-b0[0])*a,b0[1]+(nx[1]-b0[1])*a]}
/* 걷는 프레임마다 머리 위치가 좌우로 몇 픽셀씩 달라서 생기는 흔들림 보정 */
function headFix(k,p,s,fl){if(!P.moving||p===5)return 0;const back=[3,4,7,8].includes(p);const b0=META[k+(back?'3':'0')],M=META[k+p];if(!b0||!M)return 0;const d=(b0[2]-M[2])*s*.85;return fl?-d:d}
function artHead(k,p,fl,s,bob){const hd=S.eq.head?B[S.eq.head.b]:null;if(!hd)return;const i=HGI[hd.look];if(i==null)return;const back=[3,4,7,8].includes(p);const n='hg'+(i+(back?4:0)),r=ART.map[n];const M=META[k+p];if(!r||!M)return;
 const [wm,dm]=HGF[hd.look];let cxh=M[2]*s;if(fl)cxh=-cxh;const hw=Math.min(M[4],64)*s,top=M[3]*s+bob;const w=hw*wm,h=w*r[3]/r[2];cx.save();cx.translate(cxh,top+hw*dm);if(fl)cx.scale(-1,1);cx.drawImage(AI(r),r[0],r[1],r[2],r[3],-w/2,-h,w,h);cx.restore()}
/* 12/30 요청: 공격 동작을 다양하게. 평타는 가로베기→세로베기→올려베기→찌르기 순으로 돌고,
   연속 베기·돌진·회전베기 같은 스킬과 치명타는 저마다 다른 자세. 무기 종류마다 움직임이 다르다 */
const AKN=['side','down','up','thrust'];
function atkKind(){if(P.swing>(P._lsw||0)+.01){P.cst=((P.cst||0)+1)%4;P.ak=P.spin>0?'spin':P.rush?'rush':P.combo?AKN[(P.combo.n||0)%4]:P.critT>0?'crit':AKN[P.cst]}P._lsw=P.swing;P.critT=Math.max(0,(P.critT||0)-PDT);if(P.swing<=0&&!P.combo&&!P.rapid)P.ak=null;return P.ak}
function atkBody(wt,fl){const k=P.ak;if(!k)return;const pr=P.swing>0?1-P.swing/.25:0,e=Math.sin(Math.min(1,pr)*Math.PI),d=fl?-1:1;
 if(k==='down'){cx.translate(0,-3*e);cx.transform(1,0,0,1-.06*e,0,0)}
 else if(k==='up'){cx.translate(0,-9*e)}
 else if(k==='thrust'||k==='rush'){cx.translate(d*10*e,0);cx.transform(1,0,-d*.12*e,1,0,0)}
 else if(k==='crit'){cx.translate(0,-6*e);cx.rotate(d*.18*e)}
 else if(k==='side'){cx.transform(1,0,-d*.06*e,1,0,0)}
 if(wt==='fist'&&P.swing>0){cx.translate(d*8*e,0)}}
function atkTrail(H,a0,a1,gc,big){const n=10;cx.save();cx.globalCompositeOperation='lighter';for(let i=0;i<n;i++){const t=i/n,a=a0+(a1-a0)*t;cx.globalAlpha=(t)*.35*(big?1.6:1);cx.strokeStyle=gc;cx.lineWidth=big?7:4;cx.beginPath();cx.arc(0,0,H*.85,a-Math.PI/2-.08,a-Math.PI/2+.08);cx.stroke()}cx.restore()}
function artPlayer(x,y,f,back,bob,mv,la){const k=charKey(S.look.hs,outfitKey());const [p,fl]=poseOf(back,mv,f);
 const r=ART.map[k+p]||ART.map[k+'0'];if(!r)return false;const pp=ART.map[k+p]?p:0;const h=r[3]*CHK,s=h/r[3];
 cx.save();cx.translate(x,y);if(P.dead>0){cx.rotate(1.3);cx.translate(-10,4)}
 const sw=Math.sin(P.walk);const cp=0.5+0.5*Math.cos(4*Math.PI*(((P.walk/(Math.PI*2))%1)-.125));const sq=mv?1-cp*.025:1+Math.sin(now*2.5)*.012;const lean=p===5?(fl?-1:1)*.06:mv&&!back?(f>0?1:-1)*.045:0;
 cx.transform(1,0,-lean,1,0,0);if(mv&&p!==5)cx.rotate(sw*.04);atkKind();if(p===5){const it_=S.eq.weapon,b_=it_&&B[it_.b];atkBody(b_?b_.wt:'fist',fl)}cx.translate(headFix(k,pp,s,fl),0);
 const wb=[3,4,7,8].includes(pp);if(wb)artWeapon(k,pp,fl,s,bob);
 cx.save();cx.translate(0,bob);cx.scale(1,sq);sprHair(k+pp,0,0,h,fl,P.hurt>0?.6*Math.min(1,P.hurt*4):0);cx.restore();
 artHead(k,pp,fl,s*sq,bob);if(!wb)artWeapon(k,pp,fl,s,bob);
 if(P.guard>0){cx.globalAlpha=.35+.15*Math.sin(now*20);nol(()=>ell(0,-h*.5,h*.42,h*.58,'#bfe0ff'));cx.globalAlpha=1}
 cx.restore();return true}
function artNPC(n,fc){const k='n'+n.k,r=ART.map[k];if(!r)return false;const bob=Math.sin(now*2.2+n.ph)*.6;spr(k,n.px,n.py+bob,r[3]*CHK*1.04,fc>0);return true}
function cmat(h,s,b){const a=h*Math.PI/180,C=Math.cos(a),Sn=Math.sin(a);const H=[[.213+C*.787-Sn*.213,.715-C*.715-Sn*.715,.072-C*.072+Sn*.928],[.213-C*.213+Sn*.143,.715+C*.285+Sn*.14,.072-C*.072-Sn*.283],[.213-C*.213-Sn*.787,.715-C*.715+Sn*.715,.072+C*.928+Sn*.072]];
 const Sm=[[.213+.787*s,.715-.715*s,.072-.072*s],[.213-.213*s,.715+.285*s,.072-.072*s],[.213-.213*s,.715-.715*s,.072+.928*s]];const M=[[0,0,0],[0,0,0],[0,0,0]];for(let i=0;i<3;i++)for(let j=0;j<3;j++){let v=0;for(let k=0;k<3;k++)v+=Sm[i][k]*H[k][j];M[i][j]=v*b}return M}
function recolor(g,w,h,hu,sa,br){try{const id=g.getImageData(0,0,w,h),d=id.data,M=cmat(hu,sa,br);for(let i=0;i<d.length;i+=4){if(!d[i+3])continue;const r=d[i],gg=d[i+1],bb=d[i+2];d[i]=M[0][0]*r+M[0][1]*gg+M[0][2]*bb;d[i+1]=M[1][0]*r+M[1][1]*gg+M[1][2]*bb;d[i+2]=M[2][0]*r+M[2][1]*gg+M[2][2]*bb}g.putImageData(id,0,0);return true}catch(e){return false}}
function parseF(s){const h=/hue-rotate\((-?[\d.]+)deg\)/.exec(s),sa=/saturate\(([\d.]+)\)/.exec(s),b=/brightness\(([\d.]+)\)/.exec(s);return[h?+h[1]:0,sa?+sa[1]:1,b?+b[1]:1]}
const TC={};function tintC(n,h,s,b){const key=n+'|'+h+'|'+s+'|'+b;if(key in TC)return TC[key];const r=ART.map[n];let c=null;try{c=document.createElement('canvas');c.width=r[2];c.height=r[3];const g=c.getContext('2d');g.drawImage(AI(r),r[0],r[1],r[2],r[3],0,0,r[2],r[3]);if(!recolor(g,r[2],r[3],h,s,b))c=null}catch(e){c=null}TC[key]=c;return c}
function sprT(d,n,x,y,h,flip,white){if(!d.hue&&d.sat==null)return spr(n,x,y,h,flip,white);const c=tintC(n,d.hue||0,d.sat||1,d.bri||1);if(!c)return spr(n,x,y,h,flip,white);const r=ART.map[n],w=r[2]*h/r[3];cx.save();cx.translate(x,y);if(flip)cx.scale(-1,1);cx.drawImage(c,-w/2,-h,w,h);if(white&&ART.ws[r[4]|0]){cx.globalAlpha*=white;cx.drawImage(ART.ws[r[4]|0],r[0],r[1],r[2],r[3],-w/2,-h,w,h)}cx.restore();return true}
const FLYK=new Set(['harpy','eye','runemoth','owl','skywhale','icefairy','phantom','wyvern','voidjelly','bat','wisp','ghost','fairy','moth','imp','jelly','spirit','bird']);
function mobGait(m){const px=m._gx,py=m._gy;m._gx=m.x;m._gy=m.y;if(px==null)return 0;const d=Math.hypot(m.x-px,m.y-py);const v=Math.min(400,d/Math.max(.001,(now-(m._gt||now))||.016));m._gt=now;m._v=(m._v||0)*.8+v*.2;m.wp=(m.wp||0)+d*.11;return m._v}
function artMob(m,x,y,f,da,sc){const k0=m.d.art||m.t,k=m.boss&&k0==='moss'&&ART.map.mossking?'mossking':k0,r=ART.map[k];if(!r)return false;const t=now+m.ph;
 {const sx=x;if(m._sx!=null&&Math.abs(sx-m._sx)>.25)m._f=sx>m._sx?1:-1;m._sx=sx;if(m._f)f=m.lunge>0?f:m._f}
 const v=mobGait(m),mv=v>12&&!m.dead,fly=m.d.dr==='bat'||m.d.dr==='wisp'||FLYK.has(k0),blob=m.d.dr==='blob'||m.d.dr==='shroom',hopk=/bunny|rabbit|frog|toad|slime|jelly|hare|kit/.test(k0)&&!fly,wp=m.wp||0;
 let hop=0,sq=1,rot=0;
 if(fly){hop=m.r*.9+Math.sin(t*3)*m.r*.22;sq=1+Math.sin(t*6)*.04;rot=Math.sin(t*2)*.05}
 else if(blob){hop=mv?Math.abs(Math.sin(wp*.8))*m.r*.3:0;sq=mv?1+Math.cos(wp*1.6)*.09:1+Math.sin(t*3)*.03}
 else if(hopk&&mv){const ph=(wp*.55)%Math.PI;hop=Math.sin(ph)*m.r*.5;sq=ph<.35||ph>Math.PI-.35?.9:1.06;rot=Math.sin(wp*.55)*.04}
 else if(mv){hop=Math.abs(Math.sin(wp))*m.r*.17;sq=1-Math.abs(Math.cos(wp))*.06+Math.abs(Math.sin(wp))*.03;rot=Math.sin(wp)*.1}
 else{sq=1+Math.sin(t*2.4)*.018}
 const ln=m.lunge>0?f*6:0;const h=m.r*(m.d.dr==='golem'?3.1:fly?2.4:2.6);
 cx.save();cx.translate(x+ln,y-hop);if(rot)cx.rotate(rot);cx.scale(sc/sq,(m.dead?2-sc:1)*sq);
 if(m.d.dr==='wisp'){cx.globalCompositeOperation='lighter';cx.globalAlpha=da*.25;nol(()=>circ(0,-h*.45,h*.55,m.d.col));cx.globalCompositeOperation='source-over';cx.globalAlpha=da}
 sprT(m.d,k,0,0,h,f>0,m.hit>0?.75:0);cx.restore();return true}
const DK={tree:'tree',pine:'pine',bush:'bush',rock:'rock',flower:'flower',crystal:'crystal',stalag:'stalag',mush:'mush',house:'house',shop:'shop',fount:'fount',camp:'camp',reed:'reed',torch:'torch',grass:'grass',snowgrass:'snowgrass'};
function artDecor(d,z){const k=DK[d.t];if(!k||!ART.map[k])return false;const x=d.px,y=d.py,s=d.s||1,h=ADH[k]*(k==='house'||k==='shop'||k==='fount'?1:s);
 if(k!=='grass'&&k!=='snowgrass'&&k!=='flower'){const bd=k==='house'||k==='shop'||k==='fount';cx.globalAlpha=bd?.55:1;shadow(x+2,y-(bd?h*.06:0),h*(k==='tree'||k==='pine'?.3:bd?.42:.45),h*(bd?.13:.11));cx.globalAlpha=1}
 const fl=d.v>.5&&k!=='house'&&k!=='shop';
 if(k==='crystal'&&z.dun){cx.globalCompositeOperation='lighter';cx.globalAlpha=Math.min(1,(.12)*1.5);sglow(x,y-h*.4,(h*.6)*1.45,'#c9b3ff');cx.globalAlpha=1;cx.globalCompositeOperation='source-over'}
 if(k==='tree'||k==='pine'){const sw=Math.sin(now*1.3+d.v*9)*.012;cx.save();cx.translate(x,y);cx.transform(1,0,sw,1,0,0);spr(k,0,0,h,fl);cx.restore()}else spr(k,x,y,h,fl);
 if(k==='torch'||k==='camp'){const fl2=Math.sin(now*14+d.v*9)*2;cx.globalCompositeOperation='lighter';cx.globalAlpha=Math.min(1,(.2+.05*Math.sin(now*9))*1.5);sglow(x,y-h*(k==='torch'?.85:.5)+fl2*.3,(k==='torch'?26:60)*1.45,'#ffb35c');cx.globalAlpha=1;cx.globalCompositeOperation='source-over'}
 if(k==='fount')for(let i=0;i<3;i++){const p=((now*.8+i/3)%1);nol(()=>circ(x+Math.cos(i*2.1)*30*p,y-16-Math.sin(p*Math.PI)*22,2.2,'rgba(255,255,255,.85)'))}
 return true}
function artNode(n,z){const on=n.left>0,x=n.px,y=n.py;let k=n.k==='tree'?(z.snow?'pine':'tree'):n.k==='herb'?'herb':n.k==='fiber'?'fiber':(z.go.silver>.3||z.go.mithril?'silver':'ore');if(!ART.map[k])return false;
 const h={tree:92,pine:92,herb:28,fiber:34,ore:34,silver:36}[k];cx.globalAlpha=on?1:.45;shadow(x,y+1,h*(k==='tree'||k==='pine'?.28:.5),h*.14);
 if(!on&&(k==='tree'||k==='pine')){cx.save();cx.translate(x,y);cx.scale(.55,.55);spr(k,0,0,h,false);cx.restore()}else spr(k,x,y,h,n.v>.5);
 cx.globalAlpha=1;
 if(on){const tw=(Math.sin(now*4+n.v*9)+1)/2;cx.globalAlpha=.5+tw*.5;cx.fillStyle='#fffbd1';const sx=x+12,sy=y-h-6-tw*4;cx.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4,r=i%2?2:6;cx.lineTo(sx+Math.cos(a)*r,sy+Math.sin(a)*r)}cx.fill();cx.globalAlpha=1}
 return true}
function artTile(z,kind){const nm=kind==='path'?'tpath':z.tk||(z.snow?'tsnow':z.dun?'tcave':(z.lv>=23?'tdirt':'tgrass'));const r=ART.map[nm];if(!r)return null;
 const c=document.createElement('canvas');c.width=c.height=200;const g=c.getContext('2d');if(!g||!g.drawImage)return null;g.drawImage(AI(r),r[0],r[1],r[2],r[3],0,0,200,200);if(z.tf&&kind!=='path'){const f=parseF(z.tf);recolor(g,200,200,f[0],f[1],f[2])}if(z.tc&&kind!=='path'){g.globalCompositeOperation='multiply';g.globalAlpha=z.tc[1];g.fillStyle=z.tc[0];g.fillRect(0,0,200,200);g.globalCompositeOperation='source-over';g.globalAlpha=1}
 if(kind!=='path'){g.globalCompositeOperation='multiply';g.globalAlpha=nm==='tgrass'?.35:.25;g.fillStyle=z.g;g.fillRect(0,0,200,200);g.globalCompositeOperation='source-over';g.globalAlpha=1}
 return cx.createPattern(c,'repeat')}
function artPreview(lk,w,h,isP,npcK){let k,r;if(npcK){k='n'+npcK}else{k=charKey(lk.hs,isP?outfitKey():'c')+'0'}r=ART.map[k];if(!r)return false;const hh=h*.78;(npcK?spr:sprHair)(k,w/2,h*.9,hh,false);if(isP&&!npcK){const ck=k.slice(0,-1),s=hh/r[3];cx.save();cx.translate(w/2,h*.9);artHead(ck,0,false,s,0);artWeapon(ck,0,false,s,0);cx.restore()}return true}

function icoCss(){if(!ART.ok)return;const st=document.createElement('style');st.textContent=ART_SRCS.map((u,i)=>`.ai${i}{background-image:url("${u}")}`).join('');document.head.appendChild(st)}
function artIco(k,sz){const al=icoAlias(k);const r=ART.map['i_'+(al?al.a:k)];if(!ART.ok||!r)return null;const tf=al&&(al.h||al.s!=null||al.b!=null)?`filter:hue-rotate(${al.h||0}deg) saturate(${al.s==null?1:al.s}) brightness(${al.b==null?1:al.b});`:'';const s=sz/Math.max(r[2],r[3]),im=ART.imgs[r[4]|0];const w=r[2]*s,h=r[3]*s;return`<span class="aic ai${r[4]|0}${/^(ori|er)4$/.test(k)?' bl':''}" style="width:${w.toFixed(1)}px;height:${h.toFixed(1)}px;background-size:${(im.width*s).toFixed(1)}px ${(im.height*s).toFixed(1)}px;background-position:${(-r[0]*s).toFixed(1)}px ${(-r[1]*s).toFixed(1)}px;${tf}"></span>`}

function icoAlias(k){if(k==='pot3')return{a:'pot2',h:200,s:1.3,b:1.15};if(ART.map&&ART.map['i_'+k])return null;if(ICA[k])return ICA[k];const b=B[k];if(b&&b.art)return{a:b.art,h:b.hue,s:b.sat,b:b.bri};return null}
/* ---------- 이름에 맞는 장비 생김새: 접두어(불꽃의·서리의…)마다 색과 기운, 등급마다 빛 ----------
   가방 아이콘·손에 든 모습·땅에 떨어진 모습이 같은 규칙을 쓴다. */
const AFV={fire:{c:'#ff5a1f',a:.62,fx:'fire'},ice:{c:'#7fd4ff',a:.6,fx:'ice'},ls:{c:'#c8102e',a:.62,fx:'blood'},crit:{c:'#f4f7ff',a:.45,fx:'shine'},atkP:{c:'#8a1f1f',a:.42,fx:'rune'},aspd:{c:'#2fe0c0',a:.55,fx:'wind'},mspd:{c:'#5fe06a',a:.55,fx:'wind'},expP:{c:'#9a5cff',a:.58,fx:'rune'},defP:{c:'#c89a50',a:.5},hpP:{c:'#ff8a6a',a:.5},cdmg:{c:'#ff3fd0',a:.55,fx:'rune'}};
function itLook(it){if(!it||it.nm||!it.subs)return null;const s=it.g>=2&&it.subs[0];return s&&AFV[s.k]?AFV[s.k]:null}
/* 밝기는 살리고 색만 접두어 색으로 물들인다 */
const CZ={};function colorize(n,col,amt){const key=n+col+amt;if(key in CZ)return CZ[key];const r=ART.map[n];let c=null;try{c=document.createElement('canvas');c.width=r[2];c.height=r[3];const g=c.getContext('2d');g.drawImage(AI(r),r[0],r[1],r[2],r[3],0,0,r[2],r[3]);
 const id=g.getImageData(0,0,r[2],r[3]),d=id.data,tr=parseInt(col.slice(1,3),16),tg=parseInt(col.slice(3,5),16),tb=parseInt(col.slice(5,7),16);
 for(let i=0;i<d.length;i+=4){if(!d[i+3])continue;const L=(d[i]*.3+d[i+1]*.59+d[i+2]*.11)/255,k=L<.5?2*L:1,hi=L<.5?0:(L-.5)*2;const nr=tr*k+(255-tr)*hi,ng=tg*k+(255-tg)*hi,nb=tb*k+(255-tb)*hi;d[i]=d[i]*(1-amt)+nr*amt;d[i+1]=d[i+1]*(1-amt)+ng*amt;d[i+2]=d[i+2]*(1-amt)+nb*amt}g.putImageData(id,0,0)}catch(e){c=null}CZ[key]=c;return c}
const CZU={};function icoIt(it,sz){if(!it)return'';if(it.ic&&/^u0_/.test(it.ic)&&B[it.b]&&B[it.b].s==='ring'){let h=0;for(const ch of String(it.nm||it.b))h=(h*31+ch.charCodeAt(0))>>>0;it.ic=UQ0.ring[h%5]}const k=it.ic||it.b,L=it.ic||(B[it.b]&&B[it.b].lg)?null:itLook(it);let h=null;
 if(L&&ART.ok){const al=icoAlias(k),ik='i_'+(al?al.a:k);if(ART.map[ik]){const key=ik+L.c;let u=CZU[key];if(u===undefined){const c=colorize(ik,L.c,L.a);try{u=c?c.toDataURL():null}catch(e){u=null}CZU[key]=u}if(u){const r=ART.map[ik],s=sz/Math.max(r[2],r[3]);h=`<img class="aic" src="${u}" style="width:${(r[2]*s).toFixed(1)}px;height:${(r[3]*s).toFixed(1)}px" alt="">`}}}
 if(!h)h=icoOf(k,sz);if(h&&it.g>=3)h=`<span class="glw g${it.g}">${h}</span>`;return h}
{const _aw=artWeapon;artWeapon=function(k,p,fl,s,bob){const it=S.eq.weapon,L=itLook(it);if(!L||!ART.ok){_aw(k,p,fl,s,bob);if(it)wepFx(k,p,fl,s,bob,it,null);return}
 /* 접두어 색으로 칠한 그림을 잠깐 지도에 바꿔 끼워 그린다 */const bk=it.b,b=B[bk],wk=ART.map['w_'+bk]?'w_'+bk:'w_'+(b.art||bk);const c=colorize(wk,L.c,L.a);if(!c){_aw(k,p,fl,s,bob);return}
 const oldR=ART.map[wk],oldI=ART.imgs;const key='__tw';ART.map[key]=[0,0,c.width,c.height,99];ART.imgs=Object.assign([],oldI);ART.imgs[99]=c;const sv=ART.map[wk];ART.map[wk]=ART.map[key];
 try{_aw(k,p,fl,s,bob)}finally{ART.map[wk]=sv;ART.imgs=oldI;delete ART.map[key]}wepFx(k,p,fl,s,bob,it,L)}}
/* 손에 든 무기의 기운: 접두어 효과 + 강화 단계 */
function wepFx(k,p,fl,s,bob,it,L){const M=META[k+p];if(!M)return;let [mx,my]=handBl(k,p);let hx=mx*s,hy=my*s+bob;if(fl)hx=-hx;const e=it.e||0;const fxk=L&&L.fx;if(!fxk&&e<6&&it.g<4)return;
 const b=B[it.b],wt=b?b.wt:'sword';const tipY=hy-(wt==='sword'?34:wt==='staff'?50:20);cx.save();cx.globalCompositeOperation='lighter';
 const n=fxk?3:2;for(let q=0;q<n;q++){const t=(now*1.6+q/n+(it.id%7)*.13)%1;const x=hx+Math.sin(now*3+q*2.1)*5,y=tipY+(hy-tipY)*(1-t)*.9-t*14;cx.globalAlpha=(1-t)*.8;
  const col=fxk==='fire'?(q%2?'#ff9a3c':'#ffd27a'):fxk==='ice'?'#bfe8ff':fxk==='blood'?'#ff4a5a':fxk==='wind'?'#9fffd0':fxk==='rune'?'#c9a6ff':fxk==='shine'?'#ffffff':GR[it.g].c;
  cx.fillStyle=col;cx.beginPath();if(fxk==='ice'||fxk==='shine'){const r=2.6*(1-t)+1;cx.moveTo(x,y-r*2);cx.lineTo(x+r*.6,y);cx.lineTo(x,y+r*2);cx.lineTo(x-r*.6,y)}else cx.arc(x,y,(fxk==='fire'?3.4:2.4)*(1-t*.5),0,7);cx.fill()}
 if(e>=6){cx.globalAlpha=Math.min(.55,.12+(e-6)*.04)*(0.75+.25*Math.sin(now*5));const g=cx.createRadialGradient(hx,(hy+tipY)/2,2,hx,(hy+tipY)/2,26+e);g.addColorStop(0,e>=15?'#ff6b3c':e>=10?'#ffd86b':'#9fd0ff');g.addColorStop(1,'rgba(0,0,0,0)');cx.fillStyle=g;cx.fillRect(hx-60,tipY-40,120,(hy-tipY)+80)}
 cx.restore()}
/* ---------- 머리색: 고른 색을 모든 자세의 머리카락에 칠한다 ----------
   머리 모양마다 맨 위쪽 띠에서 원래 머리색을 찾아 두고, 비슷한 색의 픽셀만 밝기를 살려 새 색으로 바꾼다. */
const HCOL=[['원래 색',null],['칠흑','#26222e'],['갈색','#6b4226'],['밤색','#8a3b22'],['금발','#f2c14e'],['은발','#e3e8f0'],['분홍','#ff8fb1'],['다홍','#e0453a'],['하늘','#6aa7ff'],['남색','#3a4ea8'],['보라','#9a62e0'],['청록','#2fb8a8'],['연두','#8fd65a']];
function rgb2hsl(r,g,b){r/=255;g/=255;b/=255;const mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2;let h=0,s=0;if(mx!==mn){const d=mx-mn;s=l>.5?d/(2-mx-mn):d/(mx+mn);h=mx===r?(g-b)/d+(g<b?6:0):mx===g?(b-r)/d+2:(r-g)/d+4;h*=60}return[h,s,l]}
function hsl2rgb(h,s,l){const c=(1-Math.abs(2*l-1))*s,x=c*(1-Math.abs((h/60)%2-1)),m=l-c/2;let r,g,b;if(h<60)[r,g,b]=[c,x,0];else if(h<120)[r,g,b]=[x,c,0];else if(h<180)[r,g,b]=[0,c,x];else if(h<240)[r,g,b]=[0,x,c];else if(h<300)[r,g,b]=[x,0,c];else[r,g,b]=[c,0,x];return[(r+m)*255,(g+m)*255,(b+m)*255]}
const HBASE={};function hairBase(hs){if(hs in HBASE)return HBASE[hs];const k=charKey(hs,'c')+'0',r=ART.map[k];let res=null;try{const c=document.createElement('canvas');c.width=r[2];c.height=r[3];const g=c.getContext('2d');g.drawImage(AI(r),r[0],r[1],r[2],r[3],0,0,r[2],r[3]);const d=g.getImageData(0,0,r[2],Math.floor(r[3]*.2)).data;
 const bins={};for(let i=0;i<d.length;i+=4){if(d[i+3]<200)continue;const [h,s,l]=rgb2hsl(d[i],d[i+1],d[i+2]);if(l<.08)continue;const key=Math.round(h/20)+','+Math.round(s*4)+','+Math.round(l*5);bins[key]=(bins[key]||{n:0,h:0,s:0,l:0});const B0=bins[key];B0.n++;B0.h+=h;B0.s+=s;B0.l+=l}
 let best=null;for(const k2 in bins)if(!best||bins[k2].n>best.n)best=bins[k2];if(best)res=[best.h/best.n,best.s/best.n,best.l/best.n]}catch(e){res=null}HBASE[hs]=res;return res}
const HCC={};function hairCanvas(n,hs,col,at){const key=n+col+at;if(key in HCC)return HCC[key];const r=ART.map[n],base=hairBase(hs);let c=null;if(!r){HCC[key]=null;return null}
 try{c=document.createElement('canvas');c.width=r[2];c.height=r[3];const g=c.getContext('2d');g.drawImage(AI(r),r[0],r[1],r[2],r[3],0,0,r[2],r[3]);const id=g.getImageData(0,0,r[2],r[3]),d=id.data,Wd=r[2],Hh=Math.floor(r[3]*.5),Hl=Math.floor(r[3]*.74),Ah=Math.floor(r[3]*.44);
  const T=col&&rgb2hsl(parseInt(col.slice(1,3),16),parseInt(col.slice(3,5),16),parseInt(col.slice(5,7),16)),A=at&&[parseInt(at.slice(1,3),16),parseInt(at.slice(3,5),16),parseInt(at.slice(5,7),16)];
  for(let i=0;i<d.length;i+=4){if(d[i+3]<40)continue;const y=Math.floor(i/4/Wd);const [h,s,l]=rgb2hsl(d[i],d[i+1],d[i+2]);
   const skinish=h>=12&&h<=40&&l>.7&&s>.48;if(T&&base&&!skinish&&(y<Hh||(hs===1&&y<Hl))){const [bh,bs,bl]=base,grey=bs<.18,lt=y<Hh?.42:.24;let dh=Math.abs(h-bh);dh=Math.min(dh,360-dh);const close=grey?(s<.3&&Math.abs(l-bl)<.3&&(bl>.3||l<.36)):((dh<24&&s>bs*.45&&s<Math.max(.5,bs*1.7)&&Math.abs(l-bl)<lt)||(bs<.45&&s<.25&&Math.abs(l-bl)<.3&&(y<Hh||l<.75)));
    if(close){const [th,ts,tl]=T;const nl=Math.max(.04,Math.min(.96,tl+(l-bl)*(tl<.25?.6:1))),ns=Math.min(1,ts*(grey?1:Math.max(.6,s/Math.max(.05,bs))));const [nr,ng,nb]=hsl2rgb(th,ns,nl);d[i]=nr;d[i+1]=ng;d[i+2]=nb;continue}}
   /* 갑옷 색: 머리 아래쪽, 피부와 아주 어두운 테두리는 그대로 */
   if(A&&y>Ah){const skin=h>8&&h<42&&s>.25&&l>.55;if(skin||l<.12)continue;const L=l,k=L<.5?2*L:1,hi=L<.5?0:(L-.5)*2,amt=.42;d[i]=d[i]*(1-amt)+(A[0]*k+(255-A[0])*hi)*amt;d[i+1]=d[i+1]*(1-amt)+(A[1]*k+(255-A[1])*hi)*amt;d[i+2]=d[i+2]*(1-amt)+(A[2]*k+(255-A[2])*hi)*amt}}
  g.putImageData(id,0,0)}catch(e){c=null}HCC[key]=c;return c}
/* 갑옷마다 고유한 색: 기본 갑옷은 종류별, 11층 이후 갑옷은 재료별 */
const ARC={robe:'#5f9a4e',silk:'#b48cf0',frost:'#8fd4ff',scale:'#3a6ad0',leather:null,plate:null},BANDC=['#ff7a6a','#c9a040','#9a7ad0','#6ac0ff','#3a3a48','#4a7aff','#c0392b','#5a2a8a','#f0e0a0','#ffb030'];
function armorTint(){const it=S.eq.body;if(!it)return null;const b=B[it.b];if(!b)return null;if(/^xa\d+$/.test(it.b))return BANDC[(b.t-6)%10]||null;return ARC[b.look]||null}
function hairColNow(){const i=S&&S.look&&S.look.hc;return i>0&&HCOL[i]?HCOL[i][1]:null}
/* 몸 그림을 그릴 때 머리색을 바꾼 그림을 쓴다 */
function sprHair(n,x,y,h,flip,white){const col=hairColNow(),at=armorTint();if(!col&&!at)return spr(n,x,y,h,flip,white);const hs=S.look.hs|0,c=hairCanvas(n,hs,col,at);if(!c)return spr(n,x,y,h,flip,white);const r=ART.map[n],w=r[2]*h/r[3];cx.save();cx.translate(x,y);if(flip)cx.scale(-1,1);cx.drawImage(c,-w/2,-h,w,h);if(white&&ART.ws[r[4]|0]){cx.globalAlpha*=white;cx.drawImage(ART.ws[r[4]|0],r[0],r[1],r[2],r[3],-w/2,-h,w,h)}cx.restore();return true}

/* ================= 투구·모자 맞추기 =================
   프레임마다 그림에서 이마(피부가 처음 나오는 줄)와 얼굴 너비를 재서, 투구 테두리를 이마에,
   너비를 얼굴·머리카락에 맞춘다. 뒷모습은 같은 머리 모양 앞모습 값을 쓴다.
   투구 그림의 투명 여백도 재서 실제로 보이는 부분 기준으로 놓는다. */
const HGEO={},HBOX={};
function pxData(r){try{const c=document.createElement('canvas');c.width=r[2];c.height=r[3];const g=c.getContext('2d');g.drawImage(AI(r),r[0],r[1],r[2],r[3],0,0,r[2],r[3]);return g.getImageData(0,0,r[2],r[3]).data}catch(e){return null}}
function hgBox(n){if(n in HBOX)return HBOX[n];const r=ART.map[n];if(!r)return null;const d=pxData(r);let x0=r[2],y0=r[3],x1=0,y1=0;if(d){for(let y=0;y<r[3];y++)for(let x=0;x<r[2];x++)if(d[(y*r[2]+x)*4+3]>60){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}}if(x1<=x0){x0=0;y0=0;x1=r[2];y1=r[3]}HBOX[n]=[x0,y0,x1+1,y1+1];return HBOX[n]}
function headGeo(k,p){const key=k+p;if(key in HGEO)return HGEO[key];const back=[3,4,7,8].includes(+p);const r=ART.map[key],M=META[key];if(!r||!M){HGEO[key]=null;return null}
 if(back){const f=headGeo(k,'0');if(!f){HGEO[key]=null;return null}const o={top:M[3],skin:M[3]+(f.skin-f.top),fw:f.fw,cx:M[2],hw:M[4]};HGEO[key]=o;return o}
 const d=pxData(r),W=r[2],H=r[3];let skin=null,fw=M[4]*.62;
 if(d){const c0=Math.round(W/2+M[2]),hw=Math.round(M[4]*.55),y0=Math.max(0,Math.round(H+M[3])),isS=(i)=>{const R=d[i],G=d[i+1],Bb=d[i+2];if(d[i+3]<150)return false;const [h,s,l]=rgb2hsl(R,G,Bb);return h>=12&&h<=38&&s>.5&&l>.7};
  for(let y=y0;y<Math.min(H,y0+Math.round(H*.45));y++){let n=0;for(let x=Math.max(0,c0-hw);x<Math.min(W,c0+hw);x++)if(isS((y*W+x)*4))n++;if(n>=6){skin=y-H;break}}
  if(skin!=null){let best=0;for(let y=Math.round(H+skin)+4;y<Math.round(H+skin)+18&&y<H;y++){let a=-1,b=-1;for(let x=Math.max(0,c0-hw*1.4);x<Math.min(W,c0+hw*1.4);x++)if(isS((y*W+x)*4)){if(a<0)a=x;b=x}if(a>=0&&b-a>best)best=b-a}if(best>8)fw=best}}
 if(skin==null||skin<M[3]+H*.22)skin=M[3]+H*.235;fw=Math.max(38,Math.min(47,fw));const o={top:M[3],skin,fw,cx:M[2],hw:M[4]};HGEO[key]=o;return o}
const HFIT={helm:{rim:.26,w:1.42,hw:.94},cap:{rim:.1,w:1.38,hw:.96},hood:{rim:.92,w:1.62,hw:1.12},crown:{rim:-1,w:.86,hw:0}};
artHead=function(k,p,fl,s,bob){const hd=S.eq.head?B[S.eq.head.b]:null;if(!hd)return;const i=HGI[hd.look];if(i==null)return;const back=[3,4,7,8].includes(p);const n='hg'+(i+(back?4:0)),r=ART.map[n];if(!r)return;
 const G=headGeo(k,p),F=HFIT[hd.look]||HFIT.cap;if(!G)return;const bx=hgBox(n);const bw=bx[2]-bx[0],bh=bx[3]-bx[1];
 let rim=F.rim<0?G.top+(G.skin-G.top)*.55:G.skin+G.fw*F.rim;let wv=Math.max(G.fw*F.w,Math.min(G.hw,G.fw*1.6)*F.hw);let hv=wv*bh/bw;
 if(F.rim>=0){const need=rim-G.top;if(hv<need+3){hv=need+3;wv=hv*bw/bh}else if(hv>need*1.3+6){hv=need*1.3+6;wv=hv*bw/bh}}
 const sc=wv/bw;let cxh=G.cx*s;if(fl)cxh=-cxh;cx.save();cx.translate(cxh,rim*s+bob);if(fl)cx.scale(-1,1);
 cx.drawImage(AI(r),r[0],r[1],r[2],r[3],(-bx[0]-bw/2)*sc*s,(-bx[3])*sc*s,r[2]*sc*s,r[3]*sc*s);cx.restore()};

/* ---------- HUD ---------- */
function hud(){try{placeMini()}catch(e){}if(!S||!P)return;qTrack();$('hLv').textContent=S.lv;$('hLv').dataset.n=String(S.lv).length;$('hNm').textContent=S.name;$('hTi').textContent=titleOf();
 $('hHp').style.width=(P.hp/ST.hp*100)+'%';$('hHpT').textContent=`${fmt(P.hp)} / ${fmt(ST.hp)}`;$('hEx').style.width=(S.exp/need(S.lv)*100)+'%';
 $('hPw').textContent=fmt(ST.power);$('hGd').textContent=fmt(S.gold)+' 골드';
 const z=ZONES[S.zone],tq=trackQ();const bf=[P.buff>0?'힘':'',P.fbuf>0?'서리':'',P.lbuf>0?'행운':''].filter(Boolean);
 const qt=tq?(qOk(tq)?`<b>완료!</b> ${esc(NPCN[tq.npc].n)}에게 가기`:`<b>${esc(tq.t)}</b> ${esc(qDesc(tq))}`):S.bounty?`<b>현상금</b> ${esc(MOBS[S.bounty.mob].n)} ${S.bounty.p}/${S.bounty.n}`:'<b>퀘스트</b> 마을 사람 머리 위 ! 를 찾아 말을 걸어 보세요';
 $('hGoal').innerHTML=`${qt} <span class="muted">· ${gHour()}시 · ${esc(z.n)}${deepOn()?' 심층':''} ${bossAlive?'· 보스 출현':(typeof bossLeft==='function'&&bossLeft(S.zone)>0)?`· 보스는 ${mmss(bossLeft(S.zone))} 뒤에`:z.dun?'· 보스는 가장 안쪽 방':`· 보스까지 ${Math.max(0,bossK()-S.kills)}마리`}${bf.length?' · '+bf.join('·')+' 효과':''}</span>`;
 const bo=mobs.find(m=>m.boss&&!m.dead);$('boss').hidden=!bo;if(bo){$('bNm').textContent=`${bo.name} Lv ${bo.lv}`;$('bHp').style.width=(bo.hp/bo.mhp*100)+'%'}
 {const bk=WBASE[wtype()];if($('bSkN').dataset.k!==bk){$('bSkN').dataset.k=bk;$('bSkN').innerHTML=skIco(bk,AS[bk].n)}$('bSk').style.setProperty('--cd',P.cd&&P.cd[bk]>0?P.cd[bk]/asCd(bk):0);for(let i=0;i<SLOTN3;i++){const k=S.slots[i],el=$('s'+(i+1));if(!el)continue;if(el.dataset.k!==(k||'')){el.dataset.k=k||'';el.innerHTML=k?skIco(k,AS[k].n):skIco('plus','비어 있음')}el.classList.toggle('off',!!k&&!asReady(k)&&!(P.cd&&P.cd[k]>0));el.style.setProperty('--cd',k&&P.cd&&P.cd[k]>0?P.cd[k]/asCd(k):0)}}$('bDs').style.setProperty('--cd',P.dsT/2.2);
 {const pk=potPick()||'pot1';if($('bPt').dataset.k!==pk){$('bPt').dataset.k=pk;$('bPt').innerHTML=skIco(pk)+'<small id="bPtN"></small>'}}$('bPtN').textContent=(S.con.pot1||0)+(S.con.pot2||0)+(S.con.pot3||0);$('bGt').hidden=!nearNpc&&!NEARDOOR&&!nearNode;$('bGt').classList.toggle('gnode',!!(nearNode&&!nearNpc&&!NEARDOOR));if(nearNode&&!nearNpc&&!NEARDOOR)$('bGt').innerHTML=`${PROFN[nearNode.k]||'채집'}<small>Lv ${profOf(nearNode.k).lv} · ${P.gather?'채집 중…':'멈추면 자동'}</small>`;if(!nearNpc&&NEARDOOR)$('bGt').innerHTML=`문 열기<small>${NEARDOOR.boss?'보스방':'중간 보스'}</small>`;if(nearNpc)$('bGt').innerHTML=`대화<small>${esc(nearNpc.nm||nearNpc.n.split(' ')[1]||'')}</small>`;
 $('sndB').textContent=['소리 켬','음악 끔','소리 끔'][SND.mode];
 $('dBag').textContent=S.newb?S.newb:'';$('dSk').textContent=S.skNew?'!':'';$('dCr').textContent=RC.some(r=>B[r.o]&&canCraft(r)&&S.sk[CAT[r.c].sk].r>=r.r&&!S.flags[r.o])?'!':''}
function toast(t,c){/* 12/31 다듬기: 같은 알림이 두 번 겹쳐 뜨지 않게 */{const bx=$('toasts');if(bx)for(const o of bx.children)if(o.textContent===t)return}const d=document.createElement('div');d.className='toast';d.textContent=t;if(c)d.style.boxShadow=`inset 3px 0 0 ${c}`;const box=$('toasts');box.appendChild(d);while(box.children.length>3)box.firstChild.remove();setTimeout(()=>d.remove(),2600)}

/* ---------- 연출 무대 (제작·강화 화면) ---------- */
const STG={ps:[],hit:0,heat:0,ray:0,rayC:'#ffd34a',flash:0,flashC:'#fff',charge:0,shk:0,t:0,smoke:0};
function sBurst(x,y,n,cols,sp,o={}){for(let i=0;i<n;i++){const a=o.a!=null?o.a+rand(-o.sprd,o.sprd):Math.random()*Math.PI*2,v=rand(.35,1)*sp;STG.ps.push(Object.assign({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,t:0,l:rand(.4,.9),c:pick(cols),r:rand(1.5,3.5),g:500,k:'dot'},o.p||{}))}}
const lerpC=(a,b,k)=>{const A=parseInt(a.slice(1),16),Bc=parseInt(b.slice(1),16);const f=s=>Math.round(((A>>s)&255)+(((Bc>>s)&255)-((A>>s)&255))*k);return`rgb(${f(16)},${f(8)},${f(0)})`};
function heatCol(h){const st=[[0,'#8d96a6'],[.35,'#c2402a'],[.6,'#ff8a2a'],[.85,'#ffe08a'],[1,'#fffbe8']];for(let i=1;i<st.length;i++)if(h<=st[i][0]){const k=(h-st[i-1][0])/(st[i][0]-st[i-1][0]);return lerpC(st[i-1][1],st[i][1],k)}return'#fffbe8'}
/* 12/31 요청 106번: 제작 화면 그래픽 — 대장간·연금술 공방·룬 작업실 배경 그림, 모루·망치 그림 */
const STGI={};function stgImg(k){let o=STGI[k];if(!o){o=STGI[k]={im:new Image(),ok:0};o.im.onload=()=>{o.ok=1};o.im.src='legacy/stg/'+k+(k==='anvil'||k==='hammer'||k==='cauldron'?'.png':'.jpg')}return o.ok?o.im:null}
function stgTick(dt){const el=$('stg');/* 1/1: 화면 크기에 맞춘 작업대 칸 비율대로 그림판 높이를 맞춘다(늘어나 보이지 않게) */if(el&&el.clientWidth>20){const want=Math.max(150,Math.min(520,Math.round(600*el.clientHeight/el.clientWidth)));if(Math.abs(el.height-want)>6)el.height=want}STG.t+=dt;STG.hit=Math.max(0,STG.hit-dt*6);STG.flash=Math.max(0,STG.flash-dt*2.5);STG.shk=Math.max(0,STG.shk-dt);STG.ray=Math.max(0,STG.ray-dt*.15);STG.smoke=Math.max(0,STG.smoke-dt);
 if(MG&&MG.stage==='heat'){STG.heat=MG.heatV}else if(MG&&MG.stage==='quench'){}else STG.heat=Math.max(0,STG.heat-dt*.04);
 for(const p of STG.ps){p.t+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=p.g*dt;if(p.k==='steam'){p.vx*=.98;p.r+=dt*14}}STG.ps=STG.ps.filter(p=>p.t<p.l);if(STG.ps.length>400)STG.ps.splice(0,STG.ps.length-400);
 if(!el)return;const g=el.getContext('2d');if(!g||!g.arc)return;const w=el.width,h=el.height;const mode=PAN==='enh'?'enh':MG?({w:'forge',a:'forge',t:'forge',p:'pot',e:'rune'}[MG.r.c]):'forge';
 g.setTransform(1,0,0,1,0,0);const sx=STG.shk>0?rand(-6,6)*STG.shk*3:0,sy=STG.shk>0?rand(-5,5)*STG.shk*3:0;g.translate(sx,sy);
 const bg=g.createRadialGradient(w/2,h*.85,20,w/2,h/2,w*.7);const pal={forge:['#6b3420','#1e1420'],pot:['#3d2b5a','#151225'],rune:['#1f3f6b','#0e1428'],enh:['#2a2f6b','#0d0f24']}[mode];bg.addColorStop(0,pal[0]);bg.addColorStop(1,pal[1]);g.fillStyle=bg;g.fillRect(-10,-10,w+20,h+20);{const bi=stgImg(mode==='enh'?'rune':mode);if(bi){const sc=Math.max((w+20)/bi.width,(h+20)/bi.height),iw=bi.width*sc,ih=bi.height*sc;/* 12/31 요청: 제작 화면이 어둡다 → 어둡게 덮던 막을 없애고 그림을 밝고 선명하게 */try{g.filter='brightness(1.32) saturate(1.12) contrast(1.04)'}catch(e){}g.drawImage(bi,(w-iw)/2,(h-ih)/2,iw,ih);try{g.filter='none'}catch(e){}const lg=g.createRadialGradient(w/2,h*.62,20,w/2,h*.62,w*.6);lg.addColorStop(0,mode==='forge'?'rgba(255,214,150,.22)':'rgba(220,210,255,.18)');lg.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=lg;g.fillRect(-10,-10,w+20,h+20)}}
 const glow=(x,y,r,c,a)=>{g.globalCompositeOperation='lighter';g.globalAlpha=a;const rg=g.createRadialGradient(x,y,1,x,y,r);rg.addColorStop(0,c);rg.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=rg;g.fillRect(x-r,y-r,r*2,r*2);g.globalAlpha=1;g.globalCompositeOperation='source-over'};
 const t=STG.t;
 if(STG.ray>0){g.save();g.translate(w/2,h*.5);g.rotate(t*.6);g.globalCompositeOperation='lighter';g.globalAlpha=Math.min(.6,STG.ray);g.fillStyle=STG.rayC;for(let i=0;i<12;i++){g.rotate(Math.PI/6);g.beginPath();g.moveTo(0,0);g.lineTo(w,-28);g.lineTo(w,28);g.closePath();g.fill()}g.restore();g.globalAlpha=1;g.globalCompositeOperation='source-over'}
 if(mode==='forge'){const fl=Math.sin(t*13)*.5+Math.sin(t*7.3)*.5;glow(60,h*.8,140+fl*10,'#ff7a2a',.55);for(let i=0;i<2;i++)if(Math.random()<.5)STG.ps.push({x:rand(30,100),y:h*.85,vx:rand(-10,10),vy:-rand(40,90),t:0,l:rand(.6,1.2),c:pick(['#ffb35c','#ff8a2a','#ffe08a']),r:rand(1,2.5),g:-20,k:'dot'});
  const ax=w/2,ay=h*.72,AV=stgImg('anvil');if(AV){const W=310,H=AV.height*W/AV.width;g.save();g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=18;g.shadowOffsetY=8;g.drawImage(AV,ax-W*.625,ay-14,W,H);g.restore()}else{g.fillStyle='#2b2d3a';g.beginPath();g.moveTo(ax-70,ay+60);g.lineTo(ax+70,ay+60);g.lineTo(ax+40,ay+20);g.lineTo(ax-40,ay+20);g.closePath();g.fill();g.fillStyle='#3e4252';g.fillRect(ax-30,ay,60,24);
  g.fillStyle='#4f5466';g.beginPath();g.moveTo(ax-150,ay-10);g.lineTo(ax+120,ay-10);g.lineTo(ax+120,ay+10);g.lineTo(ax-110,ay+10);g.quadraticCurveTo(ax-150,ay+4,ax-150,ay-10);g.closePath();g.fill();g.fillStyle='rgba(255,255,255,.18)';g.fillRect(ax-140,ay-10,255,4);}
  const hc=heatCol(STG.heat),slot=MG?(B[MG.o]?B[MG.o].s:'tool'):'weapon';g.fillStyle=hc;g.beginPath();
  if(slot==='weapon'){g.moveTo(ax-110,ay-14);g.lineTo(ax+70,ay-20);g.lineTo(ax+100,ay-14);g.lineTo(ax+70,ay-8);g.lineTo(ax-110,ay-12)}else if(slot==='tool'){g.moveTo(ax-50,ay-30);g.quadraticCurveTo(ax,ay-50,ax+50,ay-30);g.lineTo(ax+40,ay-22);g.quadraticCurveTo(ax,ay-36,ax-40,ay-22)}else{g.moveTo(ax-60,ay-12);g.quadraticCurveTo(ax-60,ay-40,ax-20,ay-44);g.lineTo(ax+20,ay-44);g.quadraticCurveTo(ax+60,ay-40,ax+60,ay-12)}
  g.closePath();g.fill();if(STG.heat>.25)glow(ax,ay-20,110,hc,Math.min(.8,STG.heat));
  /* 1/1 요청: 망치를 손에 쥐고 머리 위로 들었다가 위에서 아래로 모루를 내리친다(어깨를 축으로 크게 휘두름, 맞는 순간 멈칫하고 튕김) */
  {const k=Math.min(1.25,h/300),HH=175*k,T={x:ax+20*k,y:h*.69-HH*.2},HM=stgImg('hammer'),arm=50*k,L=arm+HH*.86,S0={x:T.x-L,y:T.y-8*k};
   const th=.06,tr=-1.35,e=window.__swE!=null?window.__swE:STG.t-(STG.swAt??-9);let a;const ein=x=>x*x,eout=x=>1-(1-x)*(1-x);
   if(e<.07)a=tr+(th-tr)*ein(e/.07);else if(e<.15)a=th-.1*Math.sin((e-.07)/.08*Math.PI);else if(e<.6)a=th+(tr-th)*eout((e-.15)/.45);else a=tr+Math.sin(t*1.6)*.05;
   const S={x:S0.x,y:S0.y+(e<.6&&e>.05?Math.sin(Math.min(1,(e-.05)/.1)*Math.PI)*4*k:0)};const H={x:S.x+Math.cos(a)*arm,y:S.y+Math.sin(a)*arm};
   /* 팔: 화면 왼쪽 아래에서 어깨로, 어깨에서 손으로 */g.save();g.lineCap='round';g.strokeStyle='#5a3a22';g.lineWidth=30*k;g.beginPath();g.moveTo(S.x-70*k,S.y+170*k);g.quadraticCurveTo(S.x-40*k,S.y+40*k,S.x,S.y);g.stroke();g.strokeStyle='#7a5234';g.lineWidth=24*k;g.beginPath();g.moveTo(S.x,S.y);g.lineTo(H.x,H.y);g.stroke();g.strokeStyle='rgba(255,220,170,.18)';g.lineWidth=6*k;g.beginPath();g.moveTo(S.x,S.y-6*k);g.lineTo(H.x,H.y-6*k);g.stroke();g.restore();
   if(HM){const HW=HM.width*HH/HM.height;g.save();g.translate(H.x,H.y);g.rotate(a+Math.PI/2);g.scale(-1,1);g.shadowColor='rgba(0,0,0,.45)';g.shadowBlur=10*k;g.shadowOffsetY=6*k;if(e<.07){g.globalAlpha=.35;g.drawImage(HM,-HW/2,-HH*.93,HW,HH);g.rotate(-.12);g.globalAlpha=.18;g.drawImage(HM,-HW/2,-HH*.93,HW,HH);g.rotate(.12);g.globalAlpha=1}g.drawImage(HM,-HW/2,-HH*.93,HW,HH);g.restore()}
   else{g.save();g.translate(H.x,H.y);g.rotate(a);g.fillStyle='#7a4a2a';g.fillRect(0,-5*k,HH*.86,10*k);g.translate(HH*.86,0);g.fillStyle='#5b6070';g.fillRect(-14*k,-30*k,28*k,60*k);g.restore()}
   /* 장갑 낀 손이 손잡이를 감싼다 */g.save();g.translate(H.x,H.y);g.rotate(a);g.fillStyle='#4a2e1a';g.beginPath();g.ellipse(4*k,0,15*k,13*k,0,0,7);g.fill();g.fillStyle='#6b4428';g.beginPath();g.ellipse(6*k,-3*k,11*k,8*k,0,0,7);g.fill();g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=1.5*k;for(let q=-1;q<=1;q++){g.beginPath();g.moveTo(10*k,q*5*k);g.lineTo(16*k,q*5*k);g.stroke()}g.restore();
   if(e<.18){const q=1-e/.18;g.save();g.globalCompositeOperation='lighter';g.globalAlpha=q*.9;const rg=g.createRadialGradient(T.x,T.y,2,T.x,T.y,70*k);rg.addColorStop(0,'#fff6c8');rg.addColorStop(.4,'rgba(255,190,80,.6)');rg.addColorStop(1,'rgba(255,120,30,0)');g.fillStyle=rg;g.beginPath();g.ellipse(T.x,T.y,90*k*(1.2-q*.4),30*k,0,0,7);g.fill();g.restore()}}}
 else if(mode==='pot'){const CD=stgImg('cauldron'),ax=w/2,ay=CD?h*.43:h*.62,lc=MG&&['pot2','ward'].includes(MG.o)?'#ff6b8a':MG&&MG.o==='frostpot'?'#7cc9ff':MG&&MG.o==='luck'?'#ffd34a':'#9be36b';const fl=STG.heat;glow(ax,h*.95,120+fl*80,'#ff7a2a',.25+fl*.5);
  if(CD){const W=236,sc=W/CD.width;g.save();g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=16;g.shadowOffsetY=6;g.drawImage(CD,ax-207*sc,ay-78*sc,W,CD.height*sc);g.restore();g.fillStyle=lc;g.beginPath();g.ellipse(ax+6,ay+3,150*sc*.95,31*sc,0,0,Math.PI*2);g.fill();g.fillStyle='rgba(255,255,255,.25)';g.beginPath();g.ellipse(ax-20,ay-2,60*sc,8*sc,0,0,Math.PI*2);g.fill();glow(ax,ay,140,lc,.35)}else{g.fillStyle='#2b2d3a';g.beginPath();g.ellipse(ax,ay+20,120,80,0,0,Math.PI);g.fill();g.fillStyle='#3a3d4d';g.beginPath();g.ellipse(ax,ay,120,26,0,0,Math.PI*2);g.fill();g.fillStyle=lc;g.beginPath();g.ellipse(ax,ay,104,20,0,0,Math.PI*2);g.fill();glow(ax,ay,140,lc,.35);}
  if(Math.random()<.3+fl)STG.ps.push({x:ax+rand(-90,90),y:ay,vx:0,vy:-rand(20,60),t:0,l:rand(.5,1),c:'rgba(255,255,255,.7)',r:rand(3,7),g:-10,k:'ring'})}
 else if(mode==='rune'||mode==='enh'){const ax=w/2,ay=h*.5,ch=STG.charge;g.save();g.translate(ax,ay);g.strokeStyle=mode==='enh'?'rgba(170,190,255,.8)':'rgba(120,200,255,.85)';g.lineWidth=2;g.globalCompositeOperation='lighter';for(let k=0;k<3;k++){g.save();g.rotate(t*(k%2?-.6:.4)*(1+ch*4));g.globalAlpha=.45+ch*.5;g.beginPath();g.arc(0,0,70+k*24,0,Math.PI*2);g.stroke();for(let i=0;i<8+k*4;i++){g.rotate(Math.PI*2/(8+k*4));g.beginPath();g.moveTo(70+k*24,-6);g.lineTo(78+k*24,0);g.lineTo(70+k*24,6);g.stroke()}g.restore()}g.restore();g.globalAlpha=1;g.globalCompositeOperation='source-over';glow(ax,ay,90+ch*80,mode==='enh'?'#9fb4ff':'#7fd8ff',.35+ch*.5);
  if(ch>0&&Math.random()<.8){const a=Math.random()*Math.PI*2,r=180;STG.ps.push({x:ax+Math.cos(a)*r,y:ay+Math.sin(a)*r*.7,vx:-Math.cos(a)*r*1.6,vy:-Math.sin(a)*r*1.1,t:0,l:.6,c:pick(['#ffffff','#ffe27a','#a9c4ff']),r:2.5,g:0,k:'dot'})}}
 /* 12/31 요청: 제작 화면을 더 멋있게 — 공방 안에 떠오르는 빛가루와 창으로 드는 빛줄기 */{const mc={forge:['#ffd58a','#ffb35c','#fff1c4'],pot:['#c7ff9a','#e2b8ff','#9ff0ff'],rune:['#9fe2ff','#e6d6ff','#ffffff'],enh:['#bcd0ff','#ffe9a8','#ffffff']}[mode]||['#ffe9a8'];/* 12/31 다시: 화로 불빛이 숨 쉬듯 일렁이고 불씨가 끊임없이 피어오르게 */if(mode==='forge'||mode==='enh'){const fx=w*.2,fy=h*.42,pu=.75+.25*Math.sin(t*3.1)+.1*Math.sin(t*11);g.save();g.globalCompositeOperation='lighter';const fg=g.createRadialGradient(fx,fy,4,fx,fy,h*.62);fg.addColorStop(0,`rgba(255,170,70,${.42*pu})`);fg.addColorStop(.45,`rgba(255,110,30,${.16*pu})`);fg.addColorStop(1,'rgba(255,90,20,0)');g.fillStyle=fg;g.fillRect(0,0,w,h);g.restore();if(STG.ps.length<420&&Math.random()<.7)STG.ps.push({k:'mote',x:fx+rand(-w*.06,w*.06),y:fy+rand(-4,10),vx:rand(4,26),vy:-rand(30,70),t:0,l:rand(1.2,2.4),c:pick(['#ffb347','#ffd27a','#ff8a3d','#fff1c4']),r:rand(1.6,3.4),g:-6})}
 if(STG.ps.length<380&&Math.random()<.45)STG.ps.push({k:'mote',x:rand(0,w),y:h+6,vx:rand(-10,10),vy:-rand(16,42),t:0,l:rand(2.6,4.8),c:pick(mc),r:rand(1.4,3),g:-3});
 g.save();g.globalCompositeOperation='lighter';for(let i=0;i<3;i++){const bx=w*(.62+i*.13)+Math.sin(t*.4+i)*12,al=.05+.03*Math.sin(t*.7+i*2);const lg2=g.createLinearGradient(bx,0,bx-140,h);lg2.addColorStop(0,`rgba(255,236,190,${al*1.6})`);lg2.addColorStop(1,'rgba(255,236,190,0)');g.fillStyle=lg2;g.beginPath();g.moveTo(bx-18,-5);g.lineTo(bx+22,-5);g.lineTo(bx-110,h+5);g.lineTo(bx-190,h+5);g.closePath();g.fill()}g.restore()}
 for(const p of STG.ps){const a=Math.max(0,1-p.t/p.l);g.globalAlpha=a;if(p.k==='mote'){g.globalCompositeOperation='lighter';const fl=.6+.4*Math.sin(p.t*7+p.x);g.globalAlpha=a*fl*Math.min(1,p.t*2);const rg=g.createRadialGradient(p.x,p.y,0,p.x,p.y,p.r*3.2);rg.addColorStop(0,p.c);rg.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=rg;g.fillRect(p.x-p.r*3.2,p.y-p.r*3.2,p.r*6.4,p.r*6.4);g.globalCompositeOperation='source-over';continue}if(p.k==='spark'){g.strokeStyle=p.c;g.lineWidth=2;g.beginPath();g.moveTo(p.x,p.y);g.lineTo(p.x-p.vx*.04,p.y-p.vy*.04);g.stroke()}else if(p.k==='steam'){g.fillStyle='rgba(235,240,250,.55)';g.beginPath();g.arc(p.x,p.y,p.r,0,Math.PI*2);g.fill()}else if(p.k==='ring'){g.strokeStyle=p.c;g.lineWidth=1.5;g.beginPath();g.arc(p.x,p.y,p.r,0,Math.PI*2);g.stroke()}else if(p.k==='shard'){g.save();g.translate(p.x,p.y);g.rotate(p.t*9);g.fillStyle=p.c;g.beginPath();g.moveTo(-6,-3);g.lineTo(6,-5);g.lineTo(2,6);g.closePath();g.fill();g.restore()}else{g.fillStyle=p.c;g.beginPath();g.arc(p.x,p.y,p.r,0,Math.PI*2);g.fill()}}g.globalAlpha=1;
 if(STG.smoke>0){g.globalAlpha=STG.smoke*.5;g.fillStyle='#8a8f9c';for(let i=0;i<6;i++){g.beginPath();g.arc(w/2+Math.cos(i*1.1+t)*40,h*.5+Math.sin(i*1.7+t)*20-(1-STG.smoke)*40,30+(1-STG.smoke)*30,0,Math.PI*2);g.fill()}g.globalAlpha=1}
 if(STG.flash>0){g.globalAlpha=Math.min(.85,STG.flash);g.fillStyle=STG.flashC;g.fillRect(-10,-10,w+20,h+20);g.globalAlpha=1}}

/* ---------- 패널 ---------- */
let TALK=null,PAN=null,TAB={bag:'eq',craft:'w'},sel=null,enSel=null,MG=null,ENR=null,ENB=false,ENO={},rsConfirm=false;
/* 12/30 요청: 가방·제작·강화·성장·상점·수첩·지도 창을 열어도 게임은 계속 진행(창은 위쪽 절반, 아래 조작 버튼은 그대로) */
/* 12/31 요청 100번: 왼쪽 위 레벨(초상) 누르면 캐릭터 정보 */
{const lv=document.getElementById('hLv');if(lv){lv.style.cursor='pointer';lv.setAttribute('role','button');lv.setAttribute('aria-label','캐릭터 정보');lv.addEventListener('click',e=>{e.stopPropagation();if(!S||!$('intro').hidden)return;sfx('click');if(PAN==='char'){closeP();return}openP('char')})}}
const LIVEP=new Set(['bag','craft','enh','skill','shop','book','zone','char']);
function openP(k){document.body.classList.add('pbusy');document.body.dataset.pan=k;document.body.classList.toggle('plive',LIVEP.has(k));if(PAN==='bag'&&k!=='bag')for(const x of S.bag)delete x.nw;PAN=k;paused=!LIVEP.has(k);joy.id=null;joy.x=joy.y=0;if(k==='bag'){S.newb=0;wrAll()}if(k==='skill')S.skNew=0;if(k==='enh'&&!findIt(enSel))enSel=S.eq.weapon?S.eq.weapon.id:null;ENR=null;rsConfirm=false;STG.ps=[];STG.ray=0;$('panel').hidden=false;renderP();hud()}
function closeP(){document.body.classList.remove('plive');if(MG&&MG.stage!=='prep'&&!MG.done)return;if(ENB)return;if(PAN==='bag')for(const x of S.bag)delete x.nw;if(MG&&MG.stage==='prep')MG=null;MG=null;PAN=null;document.body.classList.remove('pbusy');$('panel').hidden=true;paused=false;heatSnd(false);recompute();save();hud()}
$('pX').addEventListener('click',closeP);
$('panel').addEventListener('click',e=>{if(e.target.id==='panel')closeP()});
function renderP(){const T={char:'캐릭터 정보',bag:'가방',craft:'제작 공방',enh:'별빛 강화',skill:'성장 · 칭호',zone:'탑 지도 · 층 이동',npc:TALK?TALK.n:'대화',quest:'퀘스트',look:'외형 꾸미기',shop:'상점 · 거래소',book:'모험 수첩',auto:'자동 사냥'};$('pT').textContent=T[PAN];$('panel').dataset.p=PAN;const f={char:pChar,bag:pBag,craft:pCraft,enh:pEnh,skill:pSkill,zone:pZone,npc:pNpc,quest:pQuest,look:pLook,shop:pShop,book:pBook,auto:pAuto}[PAN];const sc=$('pB').scrollTop;$('pB').innerHTML=f();$('pB').scrollTop=sc}
function findIt(id){if(id==null)return null;for(const [k] of SLOTS)if(S.eq[k]&&S.eq[k].id===id)return{it:S.eq[k],eq:k};const it=S.bag.find(i=>i.id===id);return it?{it,eq:null}:null}
function itBtn(it,o={}){const pw_=!o.noUp&&!o.eq?powerWith(it):0,better=pw_>ST.power,worse=!o.noUp&&!o.eq&&!better&&S.eq[B[it.b].s]&&pw_<ST.power;return`<button class="it${o.sel?' sel':''}" data-a="${o.a||'sel'}" data-id="${it.id}" style="--g:${GR[it.g].c}" aria-label="${esc(iname(it))}">${icoIt(it,48)}${it.e?`<em class="en${it.e>=10?' hi':''}">+${it.e}</em>`:''}${it.u?'<i class="ub">★</i>':''}${it.nw?'<i class="nw">NEW</i>':''}${better?'<i class="up">▲</i>':worse?'<i class="up dn">▼</i>':''}</button>`}
/* 1/1 요청: 공격력·방어력·체력을 기본 / 강화 / 옵션으로 나눠 보여 준다 */
function statSplit(it,k){const m=mainOf(it),m0=mainOf(Object.assign({},it,{e:0})),P={atk:'atkP',def:'defP',hp:'hpP'}[k],sm=subMul(it);let op=0;for(const x of it.subs||[])if(x.k===P)op+=x.v*sm;for(const x of it.uo||[])if(x.k===P)op+=x.v;for(const x of it.sp||[])if(x.k===P)op+=x.v;const v=m[k]||0,b0=m0[k]||0;return{base:b0,enh:v-b0,op,fin:v*(1+op/100)}}
function statTxt(it,k){const q=statSplit(it,k);return`<b>${fmt(q.fin)}</b><span class="sbk">기본 ${fmt(q.base)}${q.enh>0.5?` · 강화 <i class="up">+${fmt(q.enh)}</i>`:''}${q.op>0?` · 옵션 <i class="op">+${q.op.toFixed(1)}%</i>`:''}</span>`}
/* 1/1 요청: 골드가 빠져나갈 곳 — 장비 내구도와 수리. 맞을 때 방어구, 때릴 때 무기가 닳고, 0이 되면 능력치가 절반 */
function durWear(sl,a){let warn=false;for(const k of sl){const it=S.eq[k];if(!it||!B[it.b]||B[it.b].s==='tool')continue;if(it.dur==null)it.dur=100;const d0=it.dur;it.dur=Math.max(0,it.dur-a);if(d0>20&&it.dur<=20)warn=true;if(d0>0&&it.dur<=0){toast(`${iname(it)} 내구도가 다 닳았어요 · 능력치가 절반이 돼요. 상점 › 특별 서비스에서 수리하세요`,'#ff9a7a');recompute()}}if(warn)toast('장비 내구도가 20 아래예요 · 상점에서 수리할 수 있어요','#ffb35c')}
function repCost(it){if(!it||it.dur==null||it.dur>=100)return 0;/* 수리비: 내구도 1당 그 지역 1분 수입의 1.2% × 등급·강화 가중 (한 시간 사냥 수리비 ≈ 수입의 7~16%) */return Math.max(1,Math.round(incMin(ZONES[townZ()].lv)*.012*(1+it.g*.15)*(1+(it.e||0)*.04)*(100-it.dur)))}
function repAll(){let c=0;for(const k in S.eq)c+=repCost(S.eq[k]);return c}
function statLines(it){const m=mainOf(it),L=[];if(m.atk)L.push(['공격력',statTxt(it,'atk')]);if(m.def)L.push(['방어력',statTxt(it,'def')]);if(m.hp)L.push(['최대 체력',statTxt(it,'hp')]);if(m.mspd)L.push(['이동 속도',`+${m.mspd.toFixed(1)}%`]);if(m.gt){L.push(['채집량',`+${m.gt}`]);L.push(['채집 속도',`+${Math.round(toolSpd(it)*100)}%`]);L.push(['제작 등급 상승',`+${(toolCraft(it)*100).toFixed(1)}%`])}const sm=subMul(it);
 return`<dl class="stl">${L.map(([a,b])=>`<dt>${a}</dt><dd>${b}</dd>`).join('')}${''}${(it.uo||[]).map(s=>`<dt class="sub uq">◆ 보스 전용 · ${SPN[s.k]||SUBN[s.k]}</dt><dd class="sub uq">+${s.v}%</dd>`).join('')}${(it.sp||[]).map(s=>`<dt class="sub sp">★ ${SPN[s.k]}</dt><dd class="sub sp">+${s.v}%</dd>`).join('')}${it.subs.map(s=>`<dt class="sub${s.k==='fire'?' fi':s.k==='ice'?' ic':''}${s.mk?' mk':''}">${s.dg?'🐉 용의 각인 · ':s.mk?'✦ 장인 각인 '+'★'.repeat(s.mk)+' · ':''}${SUBN[s.k]}</dt><dd class="sub${s.k==='fire'?' fi':s.k==='ice'?' ic':''}">+${(s.v*sm).toFixed(1)}%</dd>`).join('')}</dl>${sm>1?`<div class="muted">강화 보너스로 옵션 수치 +${Math.round((sm-1)*100)}%</div>`:''}${usetLines(it)}`}
function setInfo(b){if(!b.set)return'';const s=SETS[b.set],n=(activeSets().find(a=>a.k===b.set)||{n:0}).n;const L=o=>Object.entries(o).map(([k,v])=>`${SUBN[k]||k} +${v}%`).join(', ');return`<div class="setbox"><b>${s.n} 세트</b> <span class="muted">${n}/${s.b6?6:4} 착용</span><div class="${n>=2?'on':''}">2부위: ${L(s.b2)}</div><div class="${n>=4?'on':''}">4부위: ${L(s.b4)}</div>${s.b6?`<div class="${n>=6?'on':''}">6부위: ${L(s.b6)}</div>`:''}</div>`}
/* ---------- 12/30 요청: 겉모습 보관함 · 이름 새기기 ---------- */
let SKSEL=null,ENGSEL=null;
const SKSL=['head','body'];
function wrKey(it){const L=itLook(it);return it.b+'|'+(L&&it.subs&&it.subs[0]?it.subs[0].k:'')}
function wrAdd(it){if(!it||!B[it.b]||!SKSL.includes(B[it.b].s)||it.nm)return;S.ward=S.ward||{};const k=wrKey(it);if(!S.ward[k])S.ward[k]={b:it.b,k:k.split('|')[1]||''}}
function wrAll(){for(const [k] of SLOTS)wrAdd(S.eq[k]);for(const it of S.bag)wrAdd(it)}
function skinIt(sk){return{id:-1,b:sk.b,g:sk.k?2:0,e:0,subs:sk.k?[{k:sk.k,v:1}]:[]}}
function visIt(it){return it&&it.sk&&B[it.sk.b]?skinIt(it.sk):it}
function skinPick(it){const sl=B[it.b].s,L=Object.values(S.ward||{}).filter(w=>B[w.b]&&B[w.b].s===sl);
 return`<div class="card skp"><b>겉모습 보관함</b> <span class="muted">한 번이라도 가졌던 ${SLOTN[sl]} 장비 모습 ${L.length}가지 · 능력치는 그대로, 보이는 모습만 바뀌어요</span><div class="grid">${L.map(w=>{const f=skinIt(w),on=it.sk&&it.sk.b===w.b&&(it.sk.k||'')===w.k;return`<button class="it${on?' sel':''}" data-a="skinset" data-id="${it.id}" data-k="${w.b}|${w.k}" style="--g:${GR[f.g].c}" aria-label="${esc(B[w.b].n)}">${icoIt(f,48)}</button>`}).join('')}</div><div class="btns"><button class="btn o" data-a="skinset" data-id="${it.id}" data-k="">원래 모습으로</button><button class="btn" data-a="skin" data-id="${it.id}">닫기</button></div></div>`}
function engLine(it){if(!it.c)return'';return`<div class="engl">✒ <b>${esc(it.by||'이름 없는 장인')}</b> 作${it.eg?` · 「${esc(it.eg)}」`:''}</div>`}
function engBox(it){return`<div class="card"><b>이름 새기기</b><p class="muted" style="margin:4px 0 6px">내가 만든 장비에 이름을 새겨요. 장비 이름 뒤에 「」로 붙어요. (12자까지)</p><div class="row"><input id="engIn" maxlength="12" value="${esc(it.eg||'')}" placeholder="예: 첫 번째 명검" style="flex:1;min-width:0;height:40px;border-radius:10px;border:1px solid var(--line);padding:0 10px;font-size:15px"><button class="btn w" data-a="engset" data-id="${it.id}">새기기</button></div></div>`}
function itCard(it,eq){const b=B[it.b];const cur=S.eq[b.s];let cmp='';if(!eq){const d=powerWith(it)-ST.power;cmp=`<div style="margin-top:6px">전투력 변화 <span class="cmp ${d>=0?'up':'dn'}">${d>=0?'+':''}${fmt(d)}</span>${cur?` <span class="muted">(지금: ${esc(iname(cur))})</span>`:''}</div>`;if(PAN==='bag'&&PVSL.includes(b.s))cmp+=`<div class="pvbox"><canvas id="dollPv" width="240" height="300"></canvas><div><b>미리 입어 보기</b><span>장착하면 캐릭터가 이렇게 보여요.${cur?' 지금 장비와 바꿔 입은 모습이에요.':''}</span></div></div>`}
 const hasR=(S.con.rune||0)>0,hasR2=(S.con.rune2||0)>0,hasR3=(S.con.rune3||0)>0;
 return`<div class="card"><div class="ihd"><div class="ibig" style="--g:${GR[it.g].c}">${icoIt(it,84)}${it.e?`<em>+${it.e}</em>`:''}</div><div><div class="iname" style="color:${GR[it.g].c}">${esc(iname(it))}</div>${engLine(it)}${it.sk&&B[it.sk.b]?`<div class="muted">겉모습: ${esc(B[it.sk.b].n)}</div>`:''}<div class="muted">${GR[it.g].n} · ${SLOTN[b.s]} · 아이템 레벨 ${it.ilv}${it.u?' · <b style="color:#ff9be0">보스 전용</b>':''}</div></div></div><div><span class="chip" style="color:${GR[it.g].c}">${GR[it.g].n}</span><span class="chip">${SLOTN[b.s]}${b.wt?' · '+(b.g2?'양손검':{sword:'검',bow:'활',staff:'지팡이',spear:'창'}[b.wt]||''):''}</span>${it.c?`<span class="chip">제작: ${esc(it.by)}</span>`:'<span class="chip">사냥 획득</span>'}${eq?'<span class="chip">착용 중</span>':''}${it.p?`<span class="chip">기운 +${it.p}%</span>`:''}${b.s!=='tool'?`<span class="chip">손에 익음 Lv ${it.gl||0}${(it.gl||0)<10?` · ${Math.floor((it.gx||0)/glNeed(it.gl||0)*100)}%`:' · 각성'}</span>`:''}</div>${b.s!=='tool'?`<div class="durl${(it.dur??100)<=20?' lo':''}">내구도 <b>${Math.round(it.dur??100)}</b>/100${(it.dur??100)<=0?' · 능력치 절반':''}${repCost(it)?` · 수리비 ${fmt(repCost(it))}골드`:''}</div>`:''}${statLines(it)}${setInfo(b)}${cmp}
 <div class="btns">${SKSL.includes(b.s)?`<button class="btn" data-a="skin" data-id="${it.id}">겉모습</button>`:''}${it.c?`<button class="btn" data-a="eng" data-id="${it.id}">이름 새기기</button>`:''}${eq?`<button class="btn o" data-a="uneq" data-id="${it.id}">해제</button>`:`<button class="btn" data-a="equip" data-id="${it.id}">장착</button>`}<button class="btn w" data-a="goenh" data-id="${it.id}">강화</button>
 ${b.s!=='tool'?`<button class="btn o" data-a="rune" data-id="${it.id}" ${hasR&&it.subs.length<maxSubs(it)?'':'disabled'}>각인 (${S.con.rune||0})</button><button class="btn o" data-a="rune2" data-id="${it.id}" ${hasR2&&it.subs.length?'':'disabled'}>재각인 (${S.con.rune2||0})</button><button class="btn o" data-a="rune3" data-id="${it.id}" ${hasR3&&it.subs.length?'':'disabled'}>고대 각인 (${S.con.rune3||0})</button>`:''}
 ${eq?'':`<button class="btn o" data-a="salv" data-id="${it.id}">분해 · 별가루 ${salv(it)}</button><button class="btn r" data-a="sell" data-id="${it.id}">판매 · ${fmt(sellP(it))}골드</button>`}</div></div>${SKSEL===it.id?skinPick(it):''}${ENGSEL===it.id?engBox(it):''}`}
function tabs(key,list){return`<div class="tabs">${list.map(([k,n])=>`<button class="${TAB[key]===k?'on':''}" data-a="tab" data-k="${key}" data-v="${k}">${n}</button>`).join('')}</div>`}
let BQ='';
let DOLLA=0;
/* 12/31 요청(아이디어 승인): 장비 미리 입어 보기 — 가방에서 아직 안 입은 장비를 고르면 착용 모습에 먼저 입혀 보여 준다 */
const PVSL=['weapon','head','body','hands','feet'];function dollPv(){if(PAN!=='bag'||sel==null)return null;const f=findIt(sel);if(!f||f.eq)return null;const b=B[f.it.b];return b&&PVSL.includes(b.s)?{s:b.s,it:f.it}:null}
function dollDraw(){const pv=dollPv();let old;if(pv){old=S.eq[pv.s];S.eq[pv.s]=pv.it}try{dollDraw0();const c2=$('dollPv');if(pv&&c2)dollDraw0(c2)}finally{if(pv){if(old===undefined)delete S.eq[pv.s];else S.eq[pv.s]=old}}
 const c=$('doll');if(!c||!c.offsetWidth)return;const g=c.getContext('2d');g.setTransform(1,0,0,1,0,0);c.classList.toggle('pv',!!pv);if(!pv)return;const t='미리 입어 보는 중 · '+iname(pv.it);g.font='bold 22px "Do Hyeon", sans-serif';const w=Math.min(c.width-16,g.measureText(t).width+34),x=(c.width-w)/2;g.fillStyle='rgba(40,24,10,.82)';g.strokeStyle='#e8b44a';g.lineWidth=2;g.beginPath();g.roundRect(x,10,w,38,19);g.fill();g.stroke();g.fillStyle='#ffe7a8';g.textAlign='center';g.textBaseline='middle';g.fillText(t,c.width/2,30,w-20);g.textAlign='start';g.textBaseline='alphabetic'}
function dollDraw0(c){c=c||$('doll');if(!c||(PAN!=='bag'&&PAN!=='char')||!c.offsetWidth)return;const g=c.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,c.width,c.height);
 const rg=g.createRadialGradient(c.width/2,c.height*.62,10,c.width/2,c.height*.62,c.width*.6);rg.addColorStop(0,'rgba(255,230,170,.55)');rg.addColorStop(1,'rgba(255,230,170,0)');g.fillStyle=rg;g.fillRect(0,0,c.width,c.height);
 if(window.__dollDraw&&window.__dollDraw(g,c.width,c.height,DOLLA,now))return;const ang=[Math.PI/4-.35,Math.PI/4+.35,-Math.PI*.75+.35,-Math.PI*.75-.35][DOLLA%4];const sv={face:P.face,moving:P.moving,gather:P.gather,dead:P.dead,inv:P.inv,hurt:P.hurt,guard:P.guard,slow:P.slow,_f:P._f,_bk:P._bk};
 Object.assign(P,{face:ang,moving:false,gather:null,dead:0,inv:0,hurt:0,guard:0,slow:0,_f:null});const x=PX(P.x,P.y),y=PY(P.x,P.y),sc=c.height/118;const o=cx;cx=g;
 try{g.setTransform(sc,0,0,sc,c.width/2-x*sc,c.height*.9-y*sc);drawPlayer()}catch(e){window.__de=String(e)}cx=o;Object.assign(P,sv);g.setTransform(1,0,0,1,0,0)}
function bagList(){const f=TAB.bf||'all',q=BQ.trim();let L=S.bag.filter(it=>{const b=B[it.b];if(!b)return false;if(f==='w'&&b.s!=='weapon')return false;if(f==='a'&&!['head','body','hands','feet','shield'].includes(b.s))return false;if(f==='j'&&!['ring','neck'].includes(b.s))return false;if(f==='t'&&b.s!=='tool')return false;if(q&&!(it.nm||b.n).includes(q))return false;return true});
 if((TAB.bs||'g')==='g')L=L.slice().sort((x,y)=>y.g-x.g||(y.e||0)-(x.e||0)||y.id-x.id);else L=L.slice().sort((x,y)=>y.id-x.id);return L}
document.addEventListener('input',e=>{if(e.target&&e.target.id==='bq'){BQ=e.target.value;const g=document.getElementById('bagGrid');if(g)g.innerHTML=bagList().map(it=>itBtn(it,{sel:sel===it.id})).join('')}});
/* 12/31 요청 100번: 왼쪽 위 레벨을 누르면 캐릭터 정보 창 — 착용 모습, 장비 칸, 능력치(장비로 오른 만큼 따로) */
function baseStats(){const eq=S.eq;S.eq={};let b;try{b=calcStats()}finally{S.eq=eq}return b}
function pChar(){const st=calcStats(),bs=baseStats(),s=findIt(sel);
 const dS=k=>{const n=SLOTS.find(x=>x[0]===k)[1];return`<div class="dslot">${S.eq[k]?itBtn(S.eq[k],{eq:1,sel:sel===S.eq[k].id}):`<div class="it empty">${slotSil(k)}</div>`}<span class="dl">${n}</span></div>`};
 const as=activeSets().filter(a=>a.n>=2);
 let h=`<div class="card chhead"><div class="row"><div class="chlv">Lv ${S.lv}</div><div class="sp"><b class="chnm">${esc(S.name)}</b><div class="muted">${esc(titleOf())}</div></div><div class="chpw"><small>전투력</small><b>${fmt(ST.power)}</b></div></div>${(()=>{const nd=S.lv<LVMAX?need(S.lv):0;return nd?`<div class="chexp"><i style="width:${Math.min(100,S.exp/nd*100).toFixed(1)}%"></i><span>경험치 ${fmt(S.exp)} / ${fmt(nd)}</span></div>`:''})()}</div>`;
 h+=`<div class="card"><h3>착용 모습</h3><div class="doll"><div class="dcol l">${['head','neck','body','hands','wrist'].map(dS).join('')}</div><div class="dmid"><canvas id="doll" width="360" height="460" data-a="dollrot"></canvas><button class="btn o" data-a="dollrot">돌려 보기</button></div><div class="dcol r">${['weapon','off','ring','feet','tool'].map(dS).join('')}</div></div>${as.length?`<p class="muted" style="margin:8px 0 0">세트 효과: ${as.map(a=>`${a.s.n} ${a.n>=4?4:2}부위`).join(', ')}</p>`:''}</div>`;
 const L=[['공격력','atk',0],['최대 체력','hp',0],['방어력','def',1],['치명타 확률','crit',1,'%'],['치명타 피해','cdmg',0,'%'],['공격 속도','aspd',1,'%'],['이동 속도','mspd',1,'%'],['생명력 흡수','ls',1,'%'],['불 피해','fire',0,'%'],['얼음 피해','ice',0,'%'],['경험치 보너스','expP',0,'%'],['채집량','gt',0,'']];
 const v=(x,d,u)=>(d?(+x).toFixed(d).replace(/\.0$/,''):fmt(Math.round(x)))+(u||'');
 h+=`<div class="card"><h3>능력치</h3><div class="chst">${L.filter(([,k])=>(st[k]||0)!==0||['atk','hp','def','crit','cdmg'].includes(k)).map(([n,k,d,u])=>{const g=(st[k]||0)-(bs[k]||0);return`<div class="cs"><span>${n}</span><b>${v(st[k]||0,d,u)}</b>${Math.abs(g)>0.001?`<em class="${g>0?'up':'dn'}">장비 ${g>0?'+':''}${v(g,d,u)}</em>`:'<em></em>'}</div>`}).join('')}</div><p class="muted" style="margin:8px 0 0">초록 글씨는 지금 낀 장비로 오른 만큼이에요. 나머지는 레벨·칭호·기념품에서 와요.</p></div>`;
 if(s)h+=`<div class="selsheet"><button class="selx" data-a="sel" data-id="${s.it.id}" aria-label="닫기">✕</button>${itCard(s.it,s.eq)}</div>`;
 return h}
function pBag(){let h=tabs('bag',[['eq','장비'],['mat','재료'],['con','소모품']]);h+=`<div class="btns" style="margin:0 0 6px"><button class="btn o" data-a="bsort">가방 정렬</button></div>`;
 if(TAB.bag==='eq'){const s=findIt(sel);
  const as=activeSets().filter(a=>a.n>=2);
  const dS=k=>{const n=SLOTS.find(x=>x[0]===k)[1];return`<div class="dslot">${S.eq[k]?itBtn(S.eq[k],{eq:1,sel:sel===S.eq[k].id}):`<div class="it empty">${slotSil(k)}</div>`}<span class="dl">${n}</span></div>`};
  h+=`<div class="card"><h3>착용 중</h3><div class="doll"><div class="dcol l">${['head','neck','body','hands','wrist'].map(dS).join('')}</div><div class="dmid"><canvas id="doll" width="360" height="460" data-a="dollrot"></canvas><button class="btn o" data-a="dollrot">돌려 보기</button></div><div class="dcol r">${['weapon','off','ring','feet','tool'].map(dS).join('')}</div></div>${as.length?`<p class="muted" style="margin:8px 0 0">세트 효과: ${as.map(a=>`${a.s.n} ${a.n>=4?4:2}부위`).join(', ')}</p>`:''}</div>`;
  h+=`<div class="card"><div class="row"><h3 class="sp">가방 ${S.bag.length}개</h3><button class="btn o" data-a="bulk">일반·고급 모두 분해</button></div>${S.bag.length?`<div class="bagf">${[['all','전체'],['w','무기'],['a','방어구'],['j','장신구'],['t','도구']].map(([k,n])=>`<button class="chip${(TAB.bf||'all')===k?' on':''}" data-a="bagf" data-v="${k}">${n}</button>`).join('')}<span class="sp"></span>${[['g','등급순'],['n','최근순']].map(([k,n])=>`<button class="chip${(TAB.bs||'g')===k?' on':''}" data-a="bags" data-v="${k}">${n}</button>`).join('')}</div><input id="bq" class="bq" placeholder="이름으로 찾기" value="${esc(BQ)}"><div class="grid" id="bagGrid">${bagList().map(it=>itBtn(it,{sel:sel===it.id})).join('')}</div>`:'<div class="empty-n">아직 장비가 없어요. 사냥하거나 제작해 보세요.</div>'}<p class="muted">초록 ▲ 표시는 지금보다 전투력이 오르는 장비예요.</p></div>`;
  /* 고른 장비 설명은 맨 아래 고정 칸에 띄운다: 위쪽 칸들이 밀리지 않게 */
  if(s)h+=`<div class="selsheet"><button class="selx" data-a="sel" data-id="${s.it.id}" aria-label="닫기">✕</button>${itCard(s.it,s.eq)}</div>`}
 else if(TAB.bag==='mat'){const ks=Object.keys(MAT).filter(k=>S.mat[k]>0);h+=`<div class="card">${ks.length?`<div class="mats">${ks.map(k=>`<span class="mat" style="--c:${MAT[k][1]}">${(typeof artIco==='function'&&artIco(k,22))||'<i></i>'}${MAT[k][0]} ${S.mat[k]}</span>`).join('')}</div>`:'<div class="empty-n">재료가 없어요.</div>'}<p class="muted">재료는 몬스터 처치와 채집으로 모여요. 별가루는 장비를 분해하면 나와요.</p></div>`;h+=`<div class="card"><h3>채집 숙련도</h3>${Object.keys(PROFN).map(k=>{const p=profOf(k);return `<div class="prof"><div class="row"><b class="sp">${PROFN[k]} Lv ${p.lv}</b><span class="muted">${p.lv>=PROFMAX?'최고':`${p.x}/${profNeed(p.lv)}`}</span></div><div class="bar x"><i style="width:${p.lv>=PROFMAX?100:Math.round(p.x/profNeed(p.lv)*100)}%"></i></div><div class="muted" style="font-size:12px">${profTxt(k)}</div></div>`}).join('')}<p class="muted">숙련도가 오를수록 한 번에 더 많이 캐고, 은·별철 같은 좋은 광석과 달빛 약초가 더 자주 나와요.</p></div>`}
 else{/* 1/1 요청: 소모품도 장비 칸처럼 그림 칸으로 보여 준다 */const ks=Object.keys(CON).filter(k=>S.con[k]>0);const USE=['elix','frostpot','luck','home','tp','mealA','mealD','mealE','luck2'];
  const grp=k=>/^pot/.test(k)?0:USE.includes(k)?1:/^whet|ward|fcore|^ori\d|^er\d/.test(k)?2:/^rune/.test(k)?3:4;const GN=[['물약','#e0475a','사냥 중 체력이 줄면 저절로 마셔요'],['영약·향','#a35cf0','눌러서 쓰면 잠깐 동안 힘이 세져요'],['강화 재료','#2f8fe0','강화 화면에서 골라 넣어요'],['각인석','#e0a020','강화 화면의 각인 칸에서 써요'],['캐쉬템·기타','#4fb8ff','부적은 무기 제작 창에서 써요']];
  if(!ks.length)h+='<div class="card empty-n">소모품이 없어요. 제작 › 연금술·도구·마법 부여에서 만들 수 있어요.</div>';
  else{if(!ks.includes(CSEL))CSEL=null;for(let gi=0;gi<5;gi++){const g=ks.filter(k=>grp(k)===gi);if(!g.length)continue;h+=`<div class="card"><div class="row"><h3 class="sp">${GN[gi][0]}</h3><span class="muted" style="font-size:12px">${GN[gi][2]}</span></div><div class="grid cgrid">${g.map(k=>`<button class="it cit${CSEL===k?' sel':''}" data-a="csel" data-k="${k}" style="--g:${GN[gi][1]}" aria-label="${esc(CON[k][0])}">${icoOf(k,46)}<em class="cn">×${fmt(S.con[k])}</em><span class="cnm">${esc(CON[k][0])}</span></button>`).join('')}</div></div>`}
   if(CSEL){const k=CSEL,gi=grp(k);h+=`<div class="selsheet"><button class="selx" data-a="csel" data-k="${k}" aria-label="닫기">✕</button><div class="card ccard" style="--g:${GN[gi][1]}"><div class="row"><span class="cbig">${icoOf(k,64)}</span><div class="sp"><h3 style="margin:0;color:var(--g)">${esc(CON[k][0])}</h3><div class="muted">${GN[gi][0]} · ${fmt(S.con[k])}개 가지고 있어요</div></div></div><p style="margin:8px 0">${esc(CON[k][1])}</p>${USE.includes(k)?`<div class="btns"><button class="btn" data-a="usecon" data-k="${k}">지금 사용</button></div>`:`<p class="muted" style="margin:0">${GN[gi][2]||''}</p>`}</div></div>`}}}
 return h}
function canCraft(r){for(const k in r.m)if((S.mat[k]||0)<r.m[k])return false;return true}
function outName(o){return B[o]?B[o].n:CON[o][0]}
/* 모자란 재료를 어디서 얻는지: 가 본 곳 중 가장 낮은 지역의 채집물·몬스터 */
function matWhere(k){if(!MAT[k])return'';const seen=i=>!!(S.vis&&S.vis[i])||i<=(S.maxZ|0);const zs=ZONES.map((z,i)=>[z,i]).sort((a,b)=>a[0].lv-b[0].lv);const pick=f=>zs.find(([z,i])=>f(z)&&seen(i))||zs.find(([z])=>f(z));
 if(k==='dust')return'장비 분해';
 const nk={wood:'tree',fiber:'fiber',herb:'herb',glowherb:'herb'}[k];if(nk){const f=pick(z=>z.nodes&&z.nodes[nk]&&(k!=='glowherb'||z.gh>0));if(f)return`${f[0].n} · ${({tree:'나무 벌목',fiber:'풀 베기',herb:'약초 캐기'})[nk]}`}
 if(k==='ore'){const f=pick(z=>z.nodes&&z.nodes.ore);if(f)return`${f[0].n} · 광석 채굴`}
 const g=pick(z=>z.go&&z.go[k]>0&&z.nodes&&z.nodes.ore);if(g)return`${g[0].n} · 광석 채굴`;
 for(const [z] of zs.filter(([z,i])=>seen(i)).concat(zs)){for(const t of z.mobs||[]){const d=MOBS[t];if(d&&d.drop&&d.drop.some(([m])=>m===k))return`${z.n} · ${d.n}`}}
 return'상점·보스'}
function matChips(m){const miss=Object.entries(m).filter(([k,n])=>(S.mat[k]||0)<n);return`<div class="mats">${Object.entries(m).map(([k,n])=>`<span class="mat ${(S.mat[k]||0)<n?'no':''}" style="--c:${MAT[k][1]}">${(typeof artIco==='function'&&artIco(k,18))||'<i></i>'}${MAT[k][0]} ${S.mat[k]||0}/${n}</span>`).join('')}</div>${miss.length?`<div class="where">${miss.map(([k])=>`<span><b>${MAT[k][0]}</b> ${esc(matWhere(k))} <button class="dxw" data-a="dexmat" data-k="${k}">어디서 나와요?</button></span>`).join('')}</div>`:''}`}
function pCraft(){if(MG)return pMG();const c=TAB.craft;const CT=[...Object.entries(CAT).map(([k,v])=>[k,v.n]),['syn','재료 합성'],['exp','비법 실험'],['req','의뢰 게시판'],['bp','보스 설계도'],['hof','명예의 전당']];if(c==='hof')return tabs('craft',CT)+pHof();if(c==='bp')return tabs('craft',CT)+pBp();if(c==='syn')return tabs('craft',CT)+pSyn();if(c==='exp')return tabs('craft',CT)+pExp();if(c==='req')return tabs('craft',CT)+pReq();const sk=S.sk[CAT[c].sk];let h=tabs('craft',CT);
 h+=`<div class="card"><div class="row"><b class="sp">${SKN[CAT[c].sk].n} 랭크 ${sk.r}</b><span class="muted">${sk.x}/${skNeed(sk.r)}</span></div><div class="bar" style="height:7px;margin-top:6px"><i style="width:${sk.x/skNeed(sk.r)*100}%;background:#ffb340"></i></div><p class="muted" style="margin:6px 0 0">${c==='w'||c==='a'?'가열 → 망치질 → 담금질 순서로 만들어요. 첨가 재료로 등급과 옵션을 끌어올릴 수 있어요.':c==='e'?'룬을 새길 때 마력 주입 타이밍을 맞춰요. 각인석은 가방 › 장비에서 써요.':c==='p'?'불을 알맞게 올리고 저을 타이밍을 맞추면 여러 개가 나와요.':'좋은 채집 도구는 채집량을, 숫돌은 강화 성공률을 올려요.'}</p></div>`;
 for(const r of RC.filter(r=>r.c===c&&(!r.fl||maxFloor()>=r.fl))){const ok=canCraft(r),lock=sk.r<r.r;const b=B[r.o];let desc=b?(b.atk?`공격력 ${b.atk}`:'')+(b.hp?` 체력 ${b.hp}`:'')+(b.def?` 방어 ${b.def}`:'')+(b.gt?` 채집량 +${b.gt}`:'')+(b.mspd?` 이속 +${b.mspd}%`:''):CON[r.o][1];
  h+=`<div class="card rec"><div class="it" style="--g:${b?'#8b949e':'#ff8a3d'}">${icoOf(r.o,40)}</div><div><b>${outName(r.o)}</b>${b&&b.set?` <span class="chip">${SETS[b.set].n.replace(/ 세트$/,'')} 세트</span>`:''}<div class="muted">${desc.trim()}${b&&b.wt?' · '+(b.g2?'양손검':{sword:'검',bow:'활',staff:'지팡이',spear:'창'}[b.wt]||''):''}</div>${matChips(r.m)}</div>${lock?`<span class="muted">랭크 ${r.r}</span>`:`<button class="btn w" data-a="craft" data-o="${r.o}" ${ok?'':'disabled'}>제작</button>`}</div>`}
 return h}
function startCraft(o){const r=RC.find(x=>x.o===o);if(!r||!canCraft(r)||S.sk[CAT[r.c].sk].r<r.r)return;const b=B[o];
 MG={r,o,cats:{},stage:'prep',steps:[],si:0,sc:[],t:0,heatV:0,holding:false,fb:null,done:false,res:null};STG.ps=[];STG.ray=0;STG.heat=0;
 if(!(r.c==='w'||r.c==='a'))mgBegin();renderP()}
function mgBegin(){const{r,o}=MG,b=B[o];if(!canCraft(r)){MG=null;return}for(const k in r.m)S.mat[k]-=r.m[k];
 for(const ca of CATA)if(MG.cats[ca.k]){if((S.mat[ca.k]||0)>=ca.q){S.mat[ca.k]-=ca.q;S.cat++}else delete MG.cats[ca.k]}
 const rk=craftRk(CAT[r.c].sk),tier=b?b.t:1;const wide=(MG.cats.jelly?1.3:1)*(MG.cats.flux?1.2:1);
 /* 12/30 요청: 높은 등급일수록 바가 빠르고 퍼펙트 칸이 좁고 판정이 많다. 놓침 허용 수를 넘거나 판정마다 5초를 넘기면 제작 실패 */const fl0=r.fl||1,hard=tier+Math.min(3,(fl0-1)*.15);MG.pw=(.035+rk*.0025)*wide*Math.max(.45,1.15-.09*hard);MG.sp=1+hard*.38;MG.hw=(.07+rk*.003)*wide*Math.max(.55,1.12-.07*hard);MG.tc=rand(.6,.8);MG.c=rand(.2,.8);MG.mx=1+Math.floor(rk/5)+(MG.cats.jelly?1:0)+(MG.cats.flux?1:0);if(typeof wsL==='function'){const wa=1+.02*wsL('anvil');MG.pw*=wa;MG.hw*=wa}MG.ms=0;MG.jt=0;
 MG.steps=r.c==='w'||r.c==='a'?['heat',...Array(3+(tier>=2?1:0)+(tier>=3?1:0)+(tier>=4?1:0)+(tier>=5?1:0)).fill('hammer'),'quench']:r.c==='t'?(b?['hammer','hammer']:['hammer']):r.c==='p'?['heat','stir']:['inscribe'];
 MG.si=0;MG.stage=MG.steps[0];MG.t=0;save()}
function mgPos(){const x=(MG.t*MG.sp*(MG.stage==='quench'?1.5:1))%2;return x<1?x:2-x}
const JS=s=>`<b class="jm j${s}">${['✕','○','◎','★'][s]}</b>`;
/* 12/30 요청: 판정 순간 가운데에 크게 띄우고, 판정마다 소리를 다르게 */
function jPop(s,label){const st=$('stg');if(!st||!st.parentElement)return;const host=st.parentElement;host.style.position='relative';const d=document.createElement('div');d.className='jpop j'+s;d.innerHTML=`<i>${['✕','○','◎','★'][s]}</i><span>${esc(label||['놓침','좋음','훌륭함','퍼펙트!'][s])}</span>`;host.appendChild(d);setTimeout(()=>d.remove(),900);
 if(s===3){sfx('rank');setTimeout(()=>sfx('succ'),90)}else if(s===2)sfx('succ');else if(s===1)sfx('pick');else sfx('fail')}
function mgNext(s,label){jPop(s,label);MG.sc.push(s);MG.fb={s,label};MG.si++;MG.jt=0;if(s===0)MG.ms=(MG.ms||0)+1;if(MG.mx&&MG.ms>MG.mx){failCraft();return}if(MG.si>=MG.steps.length){finishCraft();return}MG.stage=MG.steps[MG.si];MG.c=rand(.15,.85);MG.t=Math.random()*2/MG.sp}
function strike(){if(!MG||MG.done||MG.stage==='prep'||MG.stage==='heat')return;const p=mgPos(),d=Math.abs(p-MG.c),pw=MG.pw*(MG.stage==='quench'?.85:MG.stage==='stir'?1.15:1);const s=d<pw?3:d<pw*2?2:d<pw*3.5?1:0;
 const st=$('stg'),W2=st?st.width/2:300,Hh=st?st.height:300;const st_=MG.stage;
 if(st_==='hammer'){STG.hit=1;STG.swAt=STG.t;STG.shk=s>=2?.15:.06;sBurst(W2,Hh*.68,6+s*10,['#ffe08a','#ffb35c','#fff'],260+s*80,{p:{k:'spark',g:600}});if(s===3){STG.flash=.5;STG.flashC='#fff3c4'}sfx(s?'clang':'miss',{gap:0,p:s});STG.heat=Math.max(.3,STG.heat-.08)}
 else if(st_==='quench'){for(let i=0;i<30;i++)STG.ps.push({x:W2+rand(-100,100),y:Hh*.66,vx:rand(-20,20),vy:-rand(40,120),t:0,l:rand(.8,1.6),c:'#fff',r:rand(6,14),g:-20,k:'steam'});STG.heat=0;sfx('quench',{gap:0});if(s===3){STG.flash=.4;STG.flashC='#e6f6ff'}}
 else if(st_==='stir'){sfx('bubble',{gap:0});sBurst(W2,Hh*.62,10+s*6,['#fff','#c3ffb0','#ffd1e3'],160,{p:{k:'ring',g:-80}});if(s===3){STG.flash=.35;STG.flashC='#f3ffe8'}}
 else{sfx('rune',{gap:0});STG.charge=.3+s*.25;sBurst(W2,Hh*.5,10+s*8,['#bfe8ff','#fff','#ffe27a'],220);if(s===3){STG.flash=.45;STG.flashC='#e6f2ff'}setTimeout(()=>STG.charge=0,500)}
 if(s>=2&&navigator.vibrate)try{navigator.vibrate(s===3?30:15)}catch(_){}
 mgNext(s,['MISS','GOOD','GREAT','PERFECT!'][s]);renderP();const ic=$('mgI');if(ic){ic.classList.remove('hit');void ic.offsetWidth;ic.classList.add('hit')}}
function heatDown(){if(!MG||MG.stage!=='heat'||MG.holding)return;MG.holding=true;heatSnd(true)}
function heatUp(){if(!MG||MG.stage!=='heat'||!MG.holding)return;MG.holding=false;heatSnd(false);const d=Math.abs(MG.heatV-MG.tc),hw=MG.hw;const over=MG.heatV>=1;const s=over?0:d<hw?3:d<hw*2?2:d<hw*3.2?1:0;
 sfx(s>=2?'rank':'miss',{gap:0});if(s===3){STG.flash=.3;STG.flashC='#fff0c4'}mgNext(s,over?'과열!':['너무 식었어요','GOOD','GREAT','PERFECT!'][s]);renderP()}
function xpRec(k,x){const s0=S.sk[k],r0=s0.r,p0=r0>=SKCAP(k)?1:s0.x/skNeed(r0),lv0=S.lv,e0=S.lv>=LVMAX?1:S.exp/need(S.lv);const cx_=Math.round(x*(1.2+S.lv*.04));skXp(k,x);gainExp(cx_);const s1=S.sk[k];MG.xp={k,x,cx:cx_,r0,r1:s1.r,p0,p1:s1.r>=SKCAP(k)?1:s1.x/skNeed(s1.r),lv0,lv1:S.lv,e0,e1:S.lv>=LVMAX?1:S.exp/need(S.lv)}}
function xpBar(lab,add,p0,p1,up,cls){const id='xb'+Math.random().toString(36).slice(2,7),E=()=>document.getElementById(id),go=(w,t)=>{const e=E();if(e){e.style.transition=t?'width '+t+'s ease-out':'none';e.style.width=(w*100)+'%'}};
 if(up){setTimeout(()=>go(1,.7),120);setTimeout(()=>go(0,0),900);setTimeout(()=>go(p1,.8),960)}else setTimeout(()=>go(p1,1.1),120);;
 return`<div class="xpb ${cls}"><div class="xl"><span>${lab}</span><b>+${fmt(add)}</b>${up?'<em>'+up+'</em>':''}</div><div class="xt"><i id="${id}" style="width:${p0*100}%"></i></div></div>`}
/* 12/31 요청 105번: 제작 숙련이 오른 것을 크게 보여 준다(작업대 그림 위 띠 + 랭크 업 축하) */
function mgRib(){const X=MG&&MG.xp;if(!X)return'';const sn=SKN[X.k].n,up=X.r1>X.r0;if(up&&!MG._rk){MG._rk=1;setTimeout(()=>{try{sfx('rank');const st=document.querySelector('#pB .mgst,#pB .stage');burst&&0}catch(e){}},350)}
 return`<div class="mgrib${up?' up':''}"><b>${esc(sn)} 숙련 +${fmt(X.x)}</b>${up?`<span>랭크 ${X.r1} 달성!</span>`:`<small>다음 랭크까지 ${Math.max(0,Math.round((1-X.p1)*100))}%</small>`}</div>`}
function xpBox(){const X=MG&&MG.xp;if(!X)return'';const sn=SKN[X.k].n;return`<div class="card xpcard">${xpBar(`${sn} 숙련 · 랭크 ${X.r1}`,X.x,X.p0,X.p1,X.r1>X.r0?'랭크 업!':'','sk')}${xpBar(`캐릭터 · Lv ${X.lv1}`,X.cx,X.e0,X.e1,X.lv1>X.lv0?'레벨 업!':'','ch')}</div>`}
function perkPrev(r,b){if(!b||b.s==='tool')return'';const skk=CAT[r.c].sk,rk=craftRk(skk),c=craftPerk(rk),pk=prodPerk(skk,S.sk[skk].r),nx=PPERK.find(p=>S.sk[skk].r<p[0]);return`<p class="muted" style="margin:4px 0 0">대박 작품 확률 <b>${(jpCh(skk,false)*100).toFixed(1)}%</b>(모두 퍼펙트면 +5%)${toolCraft(S.eq.tool)?` · 도구 덕분에 등급 상승 <b>+${(toolCraft(S.eq.tool)*100).toFixed(1)}%</b>`:''} · 전용 스킬 ${pk.length?pk.map(x=>`<b style="color:#a35cf0">${x}</b>`).join(', '):'없음'}${nx?` · 다음: ${nx[0]}랭크 '${nx[1]}'`:''}</p><p class="muted" style="margin:4px 0 0">지금 숙련도로: 옵션 수치 <b>+${c.val}%</b> · 옵션 하나 더 붙을 확률 <b>${Math.round(c.extra*100)}%</b>${c.cap?' · 옵션 칸 +1':''} · ${c.mk?`<b style="color:#a35cf0">장인 각인 ${'★'.repeat(c.mk)}</b> 확정`:'장인 각인은 숙련 5랭크부터'}</p><p class="muted" style="margin:4px 0 0">제작 랭크 <b>${S.sk[skk].r}</b>/100${mastLv(skk)?` · 명장 단계 +${mastLv(skk)}: 만든 장비 기본 능력치 <b>+${mastLv(skk)}%</b>`:' · 20랭크부터 한 랭크마다 만든 장비 기본 능력치 +1%'}</p>`}
function xpPrev(r,b){const k=CAT[r.c].sk,s0=S.sk[k],rk=craftRk(k),f=rk>r.r+6?.35:1;let lo,hi;if(b){lo=Math.round((8+b.t*7)*f);hi=Math.round((8+b.t*7+16)*f)}else{lo=hi=Math.round((8+r.r*3)*f)}const p=s0.r>=SKCAP(k)?100:Math.floor(s0.x/skNeed(s0.r)*100);
 return`<div class="card xpcard"><div class="xl"><span>${SKN[k].n} 숙련 · 랭크 ${s0.r}</span><b>${p}%</b></div><div class="xt"><i style="width:${p}%"></i></div><p class="muted" style="margin:6px 0 0">이번 제작으로 숙련 경험치 <b>+${lo}${hi>lo?'~'+hi:''}</b> · 모두 퍼펙트면 <b style="color:#d08a00">+${hi*2}</b>, 캐릭터 경험치도 함께 올라요.${f<1?' 지금 실력에 비해 쉬운 제작이라 경험치가 적어요.':''}</p>${perkPrev(r,b)}</div>`}
function failCraft(){const{r,o}=MG;MG.done=true;MG.stage='done';heatSnd(false);let back=[];for(const k in r.m){const n=Math.floor(r.m[k]*.5);if(n>0){S.mat[k]=(S.mat[k]||0)+n;back.push(`${MAT[k][0]} ${n}`)}}
 MG.res={fail:1,back};const st=$('stg'),W2=st?st.width/2:300,Hh=st?st.height:300;for(let i=0;i<40;i++)STG.ps.push({x:W2+rand(-90,90),y:Hh*.62,vx:rand(-30,30),vy:-rand(30,110),t:0,l:rand(1,2),c:'#555',r:rand(8,18),g:-15,k:'steam'});STG.heat=0;STG.flash=.4;STG.flashC='#3a2a20';sfx('miss',{gap:0});setTimeout(()=>sfx('hurt'),180);toast('제작에 실패했어요 · 재료 절반을 돌려받았어요','#ffb3b3');skXp(CAT[r.c].sk,3);save()}
/* 12/30 요청: 생산직 재미 — 생산 도구, 생산 전용 스킬·명장, 대박 작품, 숨은 레시피, 주문 제작 */
const PROD=['wsmith','asmith','tool','alch','ench'];
function toolSpd(t){if(!t||!B[t.b]||B[t.b].s!=='tool')return 0;return B[t.b].t*.04+(t.g||0)*.03+(t.e||0)*.02}
function toolCraft(t){if(!t||!B[t.b]||B[t.b].s!=='tool')return 0;return B[t.b].t*.008+(t.g||0)*.006+(t.e||0)*.004}
const PPERK=[[10,'쌍둥이 제작','장비를 만들 때 12% 확률로 하나 더'],[15,'재료 아끼기','20% 확률로 쓴 재료 절반 돌려받기'],[20,'명장','대박 작품 확률 +5%, 항상 고급 이상'],[30,'정교한 손','쌍둥이 제작 확률 +6%'],[45,'알뜰 장인','재료 아끼기 확률 +10%'],[60,'대명장','항상 희귀 이상'],[80,'전설의 대장장이','쌍둥이 제작 확률 +6%, 재료 아끼기 +10% 더'],[100,'별빛 장인','대박 작품 확률 +5% 더']];
function prodPerk(k,r){return PPERK.filter(p=>r>=p[0]).map(p=>p[1])}
function hasPerk(k,n){return S.sk[k]&&prodPerk(k,S.sk[k].r).includes(n)}
function masterOf(){let best=null;for(const k of PROD)if(S.sk[k].r>=20&&(!best||S.sk[k].x>S.sk[best].x))best=k;return best}
function jpCh(skk,allP){return .03+Math.min(20,S.sk[skk].r)*.003+mastLv(skk)*.001+(allP?.05:0)+(hasPerk(skk,'명장')?.05:0)+(hasPerk(skk,'별빛 장인')?.05:0)+toolCraft(S.eq.tool)*.5}
const HR=[
 {id:'h1',n:'별빛 숫돌',m:{star:1,silver:2,dust:3},out:['con','whet3',1],hint:'반짝이는 가루와 은빛 광석에, 별처럼 빛나는 무언가를…'},
 {id:'h2',n:'달빛 각인석',m:{glowherb:2,essence:2,feather:1},out:['con','rune',1],hint:'달빛 약초와 혼불 정수에 가벼운 깃털을 띄우면…'},
 {id:'h3',n:'행운의 향',m:{herb:3,silk:1,dust:2},out:['con','luck',1],hint:'들풀 향에 거미줄 실과 반짝이는 가루를 섞으면…'},
 {id:'h4',n:'수호의 기름',m:{jelly:4,scale:1,fur:1},out:['con','ward',1],hint:'끈끈이 젤리에 단단한 비늘과 부드러운 털가죽을…'},
 {id:'h5',n:'서리 영약',m:{frost:1,glowherb:2,jelly:2},out:['con','frostpot',2],hint:'서리 결정을 약초와 젤리에 녹이면…'},
 {id:'h6',n:'하늘빛 은 정제',m:{star:2,frost:1,essence:1},out:['mat','mithril',1],hint:'별철을 서리와 정수로 차갑게 식히면…'}];
let XP={};
function hrKnown(r){return S.hr&&S.hr[r.id]}
function hrGive(r,n){const [t,k,q]=r.out;if(t==='con')S.con[k]=(S.con[k]||0)+q*n;else S.mat[k]=(S.mat[k]||0)+q*n;return t==='con'?CON[k][0]+' ×'+q*n:MAT[k][0]+' ×'+q*n}
function hrMax(r){let n=99;for(const [k,q] of Object.entries(r.m))n=Math.min(n,Math.floor((S.mat[k]||0)/q));return Math.max(0,n)}
function xMix(){const ks=Object.keys(XP).filter(k=>XP[k]>0);if(ks.length<2){toast('재료를 두 가지 이상 골라 주세요');return}for(const k of ks)if((S.mat[k]||0)<XP[k]){toast('고른 재료가 모자라요');return}
 const hit=HR.find(r=>{const rk=Object.keys(r.m);return rk.length===ks.length&&rk.every(k=>(XP[k]||0)>=r.m[k])});
 if(hit){for(const [k,q] of Object.entries(hit.m))S.mat[k]-=q;S.hr=S.hr||{};const fresh=!S.hr[hit.id];S.hr[hit.id]=1;const got=hrGive(hit,1);skXp('alch',fresh?40:6);XP={};
  if(fresh){toast(`✦ 숨은 레시피 발견! '${hit.n}' · ${got}`,'#ffd34a');sfx('legend',{gap:0});setTimeout(()=>toast(`[마을 소문] ${S.name} 님이 새로운 비법 '${hit.n}'을 알아냈대요!`,'#ffb35c'),900)}else{toast(`${hit.n} 완성 · ${got}`,'#ffd34a');sfx('craft')}return}
 for(const k of ks)S.mat[k]-=1;XP={};let best=null,bo=0;for(const r of HR){if(hrKnown(r))continue;const o=ks.filter(k=>r.m[k]).length;if(o>bo){bo=o;best=r}}
 skXp('alch',2);sfx('hurt');if(best&&bo>=2)toast(`펑! 실패했어요… 하지만 느낌이 와요: ${best.hint}`,'#c9a6ff');else toast('펑! 아무 일도 일어나지 않았어요. 다른 재료를 섞어 볼까요?','#bbb')}
function hrDo(i){const r=HR[+i];if(!r||!hrKnown(r))return;if(!hrMax(r)){toast('재료가 모자라요');return}for(const [k,q] of Object.entries(r.m))S.mat[k]-=q;const got=hrGive(r,1);skXp('alch',6);toast(`${r.n} 완성 · ${got}`,'#ffd34a');sfx('craft')}
function pExp(){const known=HR.filter(hrKnown),pool=Object.keys(MAT).filter(k=>(S.mat[k]||0)>0);
 let h=`<div class="card"><b>비법 실험실</b><p class="muted" style="margin:4px 0 6px">재료를 골라 섞어 보세요. 맞는 조합이면 숨은 레시피가 열려요. 틀리면 고른 재료가 하나씩 사라지지만, 가까우면 힌트를 줘요. 찾은 비법 ${known.length}/${HR.length}</p>
 <div class="grid xpg">${pool.map(k=>`<button class="tog ${XP[k]?'on':''}" data-a="xadd" data-k="${k}"><b style="color:${MAT[k][1]}">${MAT[k][0]}</b><small>${XP[k]?`넣음 ${XP[k]} / `:''}보유 ${S.mat[k]}</small></button>`).join('')||'<p class="muted">재료가 없어요</p>'}</div>
 <div class="btns"><button class="btn w" data-a="xmix" ${Object.values(XP).some(v=>v>0)?'':'disabled'}>섞어 보기</button><button class="btn o" data-a="xclr">비우기</button></div></div>`;
 if(known.length){h+=`<div class="card"><b>찾은 비법</b></div>`;HR.forEach((r,i)=>{if(!hrKnown(r))return;const mx=hrMax(r),[t,k,q]=r.out,nm=t==='con'?CON[k][0]:MAT[k][0];h+=`<div class="card rec"><div class="it" style="--g:#a35cf0">${icoOf(k,40)}</div><div><b>${r.n}</b> <span class="muted">→ ${nm} ×${q}</span><div class="muted">${Object.entries(r.m).map(([k,q])=>`${MAT[k][0]} ${q} (${S.mat[k]||0})`).join(' + ')}</div></div><button class="btn w" data-a="hrdo" data-k="${i}" ${mx?'':'disabled'}>만들기</button></div>`})}
 return h}
/* 1/1 요청: 비법 실험 안내·찾은 개수·힌트·결과 연출 */
let XR=null;
{const _xm=xMix;xMix=function(){const before=Object.keys(S.hr||{}).length,ks=Object.keys(XP).filter(k=>XP[k]>0),pick0={...XP};_xm();const after=Object.keys(S.hr||{}).length;
 if(Object.keys(XP).length)return;/* 재료가 모자라 실패한 경우 XP가 남아 있다 */
 const hit=HR.find(r=>{const rk=Object.keys(r.m);return rk.length===ks.length&&rk.every(k=>(pick0[k]||0)>=r.m[k])});
 if(hit){XR={ok:1,fresh:after>before,id:hit.id,t:Date.now()};return}
 let best=null,bo=0;for(const r of HR){if(hrKnown(r))continue;const o=ks.filter(k=>r.m[k]).length;if(o>bo){bo=o;best=r}}
 if(best&&bo>=1){S.hrh=S.hrh||{};S.hrh[best.id]=Math.max(S.hrh[best.id]||0,bo)}XR={ok:0,close:best&&bo>=2?best.id:null,t:Date.now()}}}
function hrHint(r){const n=(S.hrh&&S.hrh[r.id])|0,ks=Object.keys(r.m);const shown=ks.slice(0,Math.min(ks.length-1,Math.max(1,n)));return ks.map(k=>shown.includes(k)?`<button class="hrk hrput" data-a="xput" data-k="${k}" title="솥에 넣기">${artIco(k,18)||''}${esc(MAT[k][0])}</button>`:'<span class="hrk q">?</span>').join('<i>+</i>')}
pExp=function(){const known=HR.filter(hrKnown),pool=Object.keys(MAT).filter(k=>(S.mat[k]||0)>0);S.shgd=S.shgd||{};
 let h='';
 if(!S.shgd.exp)h+=`<div class="shg"><div class="row"><b class="sp">비법 실험은 숨은 제작법을 찾는 곳이에요</b><button class="chip" data-a="shgd" data-k="exp">알겠어요</button></div><ol><li>아래 재료를 눌러 <b>솥에 넣어요</b> (두 가지 이상, 여러 번 누르면 개수가 늘어요)</li><li><b>섞어 보기</b>를 눌러요</li><li>맞는 조합이면 <b>비법이 열리고</b> 바로 만들어져요. 틀리면 넣은 재료가 하나씩 사라지지만, 가까우면 힌트가 나와요</li></ol></div>`;
 else h+=`<button class="chip shgq" data-a="shgd" data-k="exp">쓰는 법 보기</button>`;
 if(XR&&Date.now()-XR.t<6000){const r=XR.id&&HR.find(x=>x.id===XR.id),c=XR.close&&HR.find(x=>x.id===XR.close);h+=XR.ok?`<div class="xres ok"><span class="xbig">${r?icoOf(r.out[1],56):'✦'}</span><div><b>${XR.fresh?'✦ 새 비법 발견!':'완성!'}</b><div>${esc(r?r.n:'')}</div></div></div>`:`<div class="xres no"><span class="xbig">💨</span><div><b>펑! 실패했어요</b><div>${c?'느낌이 와요: '+esc(c.hint):'다른 재료를 섞어 볼까요?'}</div></div></div>`}
 h+=`<div class="card"><div class="row"><h3 class="sp">찾은 비법</h3><b class="hrcnt">${known.length} / ${HR.length}</b></div><div class="bar" style="height:8px;margin:4px 0 8px"><i style="width:${known.length/HR.length*100}%;background:linear-gradient(90deg,#c48cff,#ffd34a)"></i></div><div class="hrl">${HR.map((r,i)=>{const k=hrKnown(r),[t,o,q]=r.out;return k?`<div class="hrc ok"><button class="hri hrfill" data-a="xfill" data-k="${i}" title="재료를 솥에 넣기">${icoOf(o,36)}</button><div class="sp"><b>${esc(r.n)}</b><div class="hrmats">${Object.entries(r.m).map(([m,n])=>`<button class="hrk hrput${(S.mat[m]||0)>=n?'':' lack'}" data-a="xput" data-k="${m}" data-n="${n}">${artIco(m,18)||''}${esc(MAT[m][0])} ${n}<small>(${S.mat[m]||0})</small></button>`).join('<i>+</i>')}</div></div><button class="btn w" data-a="hrdo" data-k="${i}" ${hrMax(r)?'':'disabled'}>만들기</button></div>`:`<div class="hrc"><button class="hri sil hrfill" data-a="xhint" data-k="${i}" title="아는 재료를 솥에 넣기">${icoOf(o,36)}</button><div class="sp"><b>??? <span class="muted" style="font-weight:400">재료 ${Object.keys(r.m).length}가지</span></b><div class="hrh">${hrHint(r)}</div><div class="muted" style="font-size:11.5px">${esc(r.hint)}</div></div></div>`}).join('')}</div></div>`;
 const inP=Object.entries(XP).filter(([k,v])=>v>0);
 h+=`<div class="card xcard"><div class="pot"><div class="potin">${inP.length?inP.map(([k,v])=>`<button class="xin" data-a="xsub" data-k="${k}">${artIco(k,30)||''}<b>×${v}</b></button>`).join(''):'<span class="muted">아래에서 재료를 골라 넣어요</span>'}</div><div class="btns" style="justify-content:center;margin-top:8px"><button class="btn big shbuyb" data-a="xmix" ${inP.length>=2?'':'disabled'}>섞어 보기</button><button class="btn o" data-a="xclr">비우기</button></div></div>
 <div class="grid shg2" style="margin-top:8px">${pool.map(k=>`<button class="it shi${XP[k]?' sel':''}" data-a="xadd" data-k="${k}" style="--g:${MAT[k][1]}">${artIco(k,36)||matIco(k)}<span class="cnm">${esc(MAT[k][0])}</span><em class="pr">보유 ${S.mat[k]}</em>${XP[k]?`<i class="shb deal">넣음 ${XP[k]}</i>`:''}</button>`).join('')||'<p class="muted">재료가 없어요</p>'}</div></div>`;
 return h};

/* 1/1 요청: 캐쉬템 '제작 축복 부적' (무기 제작). 지금은 결제 없이 시험용으로 바로 받는다.
 효과: 그 한 번의 무기 제작 동안, 망치질 판정이 '놓침'이 될 때 p 확률로 '좋음'으로 바꿔 준다(제작 실패가 줄고 등급도 덜 떨어짐).
 확률 공개: 20%·40%·60%, 놓침이 날 때마다 따로 굴린다. 한 묶음 10회. */
CON.charm20=['제작 축복 부적 +20%','무기 제작 1회: 타이밍 막대 20% 느리게 + 놓침이 날 때마다 20% 확률로 좋음'];
CON.charm40=['제작 축복 부적 +40%','무기 제작 1회: 타이밍 막대 40% 느리게 + 놓침이 날 때마다 40% 확률로 좋음'];
CON.charm60=['제작 축복 부적 +60%','무기 제작 1회: 타이밍 막대 60% 느리게 + 놓침이 날 때마다 60% 확률로 좋음'];
ICA.charm20={a:'rune3',h:0,s:1.2,b:1.1};ICA.charm40={a:'rune3',h:120,s:1.4,b:1.1};ICA.charm60={a:'rune3',h:250,s:1.6,b:1.2};
const CHARM={charm20:.2,charm40:.4,charm60:.6};
const CASH_SHOP=[{k:'charm20',n:'제작 축복 부적 +20%',won:990,uses:10},{k:'charm40',n:'제작 축복 부적 +40%',won:1990,uses:10},{k:'charm60',n:'제작 축복 부적 +60%',won:3990,uses:10}];
/* 구매 처리는 여기 한 곳. 나중에 실제 결제를 붙일 때 이 함수 안만 바꾸면 된다 */
function cashBuy(k){const c=CASH_SHOP.find(x=>x.k===k);if(!c)return false;/* TODO 결제 연결: 지금은 시험용이라 돈이 나가지 않는다 */S.con[k]=(S.con[k]||0)+c.uses;S.cashLog=S.cashLog||[];S.cashLog.unshift({k,won:c.won,t:Date.now(),test:1});if(S.cashLog.length>50)S.cashLog.length=50;toast(`${c.n} ${c.uses}회 받았어요 (시험용 · 결제 없음)`,'#7cc9ff');sfx('succ');return true}
{const _mg=mgNext;mgNext=function(s,label){if(s===0&&MG&&MG.charm&&Math.random()<MG.charm){s=1;label='부적 보호!';MG.chSaved=(MG.chSaved||0)+1;if(typeof toast==='function')toast('✦ 축복 부적이 놓침을 막았어요','#9fe3ff')}return _mg(s,label)}}
{const _mb=mgBegin;mgBegin=function(){const k=MG&&MG.chk;_mb();if(MG&&k&&(S.con[k]||0)>0&&MG.r.c==='w'){S.con[k]--;MG.charm=CHARM[k];MG.chName=CON[k][0];MG.sp*=1-CHARM[k]}}}
function charmPrep(){if(!MG||MG.r.c!=='w')return'';const have=Object.keys(CHARM).filter(k=>S.con[k]>0);return`<div class="card chp"><h3>✦ 제작 축복 부적 <span class="muted" style="font-size:12px;font-weight:400">(캐쉬템 · 무기 제작에만)</span></h3>${have.length?`<div class="btns">${have.map(k=>`<button class="tog ${MG.chk===k?'on':''}" data-a="chsel" data-k="${k}">${icoOf(k,26)} <b>+${CHARM[k]*100}%</b> <small>남은 ${S.con[k]}회</small></button>`).join('')}</div><p class="muted" style="margin:6px 0 0">${MG.chk?`이번 제작에 +${CHARM[MG.chk]*100}% 부적을 써요: 타이밍 막대가 ${CHARM[MG.chk]*100}% 느려지고, 놓침이 날 때마다 ${CHARM[MG.chk]*100}% 확률로 좋음으로 바뀌어요. 시작하면 1회 줄어요.`:'고르면 이번 한 번의 제작에 적용돼요.'}</p>`:`<p class="muted" style="margin:0">가진 부적이 없어요. 상점 › 💎 캐쉬에서 받을 수 있어요.</p>`}</div>`}

/* 12/30 요청: 명예의 전당 — 대박 작품·전설을 만들면 광장 게시판에 걸린다 */
function hofAdd(it){S.hof=S.hof||[];S.hof.unshift({n:iname(it),b:it.b,g:it.g,jp:it.jp?1:0,by:S.name||'모험가',t:Date.now(),fl:typeof maxFloor==='function'?maxFloor():1});if(S.hof.length>30)S.hof.length=30;setTimeout(()=>toast(`🏆 명예의 전당에 올랐어요! 마을 광장 게시판에 '${iname(it)}'이(가) 걸렸어요`,'#ffd34a'),2600)}
function pHof(){const L=S.hof||[];let h=`<div class="card"><b>🏆 명예의 전당</b><p class="muted" style="margin:4px 0 0">대박 작품(✦)이나 전설 등급을 만들면 여기 걸려요. 마을 광장의 명예의 전당 관리인에게 말을 걸어도 볼 수 있어요. 지금 ${L.length}점</p></div>`;
 if(!L.length)return h+`<div class="card empty-n">아직 걸린 작품이 없어요. 제작에서 모두 퍼펙트를 노려 보세요!</div>`;
 L.forEach((e,i)=>{const d=new Date(e.t);h+=`<div class="card rec hof${i<3?' top':''}"><div class="it" style="--g:${GR[e.g].c}">${icoOf(e.b,40)}</div><div><b style="color:${GR[e.g].c}">${i<3?['🥇','🥈','🥉'][i]+' ':''}${esc(e.n)}</b><div class="muted">${e.jp?'<span class="chip" style="background:#ff7ad9;color:#fff">대박 작품</span> ':''}${GR[e.g].n} · 제작 ${esc(e.by)} · ${d.getMonth()+1}월 ${d.getDate()}일 · ${e.fl}층 시절</div></div></div>`});return h}
function finishCraft(){cntAdd('craft');const{r,o}=MG,skk=CAT[r.c].sk,rk=craftRk(skk),b=B[o];const sum=MG.sc.reduce((a,b)=>a+b,0),ratio=sum/(3*MG.sc.length);MG.done=true;MG.stage='done';S.crafted++;heatSnd(false);
 const st=$('stg'),W2=st?st.width/2:300,Hh=st?st.height:300;
 if(b){let g=ratio>=1?(Math.random()<.3+rk*.03+(S.hid&&S.hid.legend?.1:0)?4:3):ratio>=.85?3:ratio>=.6?2:ratio>=.34?1:0;if(g<3&&Math.random()<rk*.015)g++;if(MG.cats.dust&&g<4&&Math.random()<.25)g++;if(MG.cats.plan&&g<4&&Math.random()<.3)g++;for(const gk of['gruby','gsapph','gemer'])if(MG.cats[gk]&&g<4&&Math.random()<.4)g++;if(MG.cats.gdeye&&g<4)g++;g=townCraftG(b,g);if(g<4&&Math.random()<toolCraft(S.eq.tool))g++;if(typeof wsL==='function'&&g<4&&Math.random()<.01*wsL('furnace'))g++;if(hasPerk(skk,'명장')&&g<1)g=1;if(hasPerk(skk,'대명장')&&g<2)g=2;if(r.mg&&g<2)g=2;/* 1/2 요청 126: 명장 제작법은 희귀 이상 */
  const allP=MG.sc.length&&MG.sc.every(x=>x===3);const vb=(rand(.95,1.08)+ratio*.06)*(MG.cats.star?1.15:1)*catMul(),boost=(1+rk*.035)*(MG.cats.spore?1.2:1);
  const it=mkItem(o,g,{c:1,by:S.name,boost,v:+(vb*(1+mastLv(skk)*.01)).toFixed(3)});if(tpk('cloth')&&b.s!=='tool'&&it.subs.length<maxSubs(it)&&Math.random()<.35)it.subs.push(rollSub(it.ilv,it.subs.map(x=>x.k),boost));if(b.s!=='tool'){if(rk>=6&&it.subs.length<maxSubs(it)&&Math.random()<rk*.02)it.subs.push(rollSub(it.ilv,it.subs.map(x=>x.k),boost));
   if(MG.cats.crystalore&&it.subs.length<maxSubs(it)&&Math.random()<.5)it.subs.push(rollSub(it.ilv,it.subs.map(x=>x.k),boost));if(MG.cats.gemer&&it.subs.length<maxSubs(it)+1)it.subs.push(rollSub(it.ilv,it.subs.map(x=>x.k),boost*1.3));if(MG.cats.gdeye)gemDragon(it,boost);for(const [ck,sk2] of FORCE)if(MG.cats[ck]&&!it.subs.some(x=>x.k===sk2)){const ns=rollSub(it.ilv,[],boost*1.2,sk2);if(it.subs.length<maxSubs(it))it.subs.push(ns);else it.subs[ri(0,it.subs.length-1)]=ns}}
  /* 12/30 요청: 제작 숙련이 높을수록 옵션이 많고 좋게, 5랭크마다 장인 각인 */if(b.s!=='tool'){const cr=craftPerk(rk);if(Math.random()<cr.extra&&it.subs.length<maxSubs(it)+cr.cap)it.subs.push(rollSub(it.ilv,it.subs.map(x=>x.k),boost));if(cr.mk>0){const ex=it.subs.map(x=>x.k);const ns=rollSub(it.ilv,ex,boost*(1+.25*cr.mk));ns.mk=cr.mk;it.subs.push(ns);it.mkr=S.name||'모험가'}}
  if(r.mg&&b.s!=='tool')it.subs.push(rollSub(it.ilv,it.subs.map(x=>x.k),boost*1.2));if(g>=3)S.mw=true;if(g===4){it.nm=`${S.name}의 ${b.n}`;toast(`[알림] ${S.name} 님이 전설 '${b.n}'을 만들어냈어요!`,'#f08c00')}S.flags[o]=1;qCraft(b,g,Object.values(MG.cats).some(Boolean));
  let xp=Math.round((8+b.t*7+g*4)*(rk>r.r+6?.35:1));if(allP){xp*=2;S.allp=(S.allp||0)+1;setTimeout(()=>toast('★ 완벽한 작품! 모든 판정 퍼펙트 · 숙련 경험치 2배','#ffd24a'),400)}xpRec(skk,xp);MG.allP=allP;
  if(b.s!=='tool'&&Math.random()<jpCh(skk,allP)){it.jp=1;it.v=+(it.v*1.1).toFixed(3);it.subs.push(rollSub(it.ilv,it.subs.map(x=>x.k),boost*1.3));const jn=iname(it);setTimeout(()=>{toast(`✦ 대박 작품! 옵션이 하나 더 붙었어요`,'#ff7ad9');sfx('legend',{gap:0})},500);setTimeout(()=>toast(`[마을 소문] ${S.name} 님이 대박 작품 '${jn}'을 만들었대요!`,'#ffb35c'),1700);xpRec(skk,Math.round(xp*.5))}
  if(b.s!=='tool'&&hasPerk(skk,'쌍둥이 제작')&&Math.random()<.12+(hasPerk(skk,'정교한 손')?.06:0)+(hasPerk(skk,'전설의 대장장이')?.06:0)){const tw=mkItem(o,Math.max(0,g-1),{c:1,by:S.name,boost,v:+(vb*(1+mastLv(skk)*.01)).toFixed(3)});tw.nw=1;S.bag.push(tw);setTimeout(()=>toast(`✦ 쌍둥이 제작! ${iname(tw)}도 하나 더 만들었어요`,'#9be7ff'),1000)}
  if(hasPerk(skk,'재료 아끼기')&&Math.random()<.2+(hasPerk(skk,'알뜰 장인')?.1:0)+(hasPerk(skk,'전설의 대장장이')?.1:0)){for(const [k,q] of Object.entries(r.m||{}))if(MAT[k])S.mat[k]=(S.mat[k]||0)+Math.floor(q/2);setTimeout(()=>toast('✦ 재료 아끼기! 쓴 재료 절반을 돌려받았어요','#8fe08a'),1300)}
  if(it.jp||it.g>=4)hofAdd(it);
  it.nw=1;S.newb=(S.newb||0)+1;S.bag.push(it);if(S.bag.length>BAGMAX)toast('가방이 가득 찼어요. 정리해 주세요');MG.res={it,ratio};STG.ray=g>=2?1.2+g*.3:.5;STG.rayC=GR[g].c;STG.flash=.8;STG.flashC=g>=4?'#ffe9a8':'#ffffff';sBurst(W2,Hh*.5,30+g*25,[GR[g].c,'#fff','#ffe27a'],320+g*60);sfx(g>=4?'legend':g>=3?'big':'craft',{gap:0})}
 else{const cnt=r.c==='p'?1+(ratio>=.66?1:0)+(ratio>=1?1:0)+(rk>=10?1:0):r.c==='e'?1+(ratio>=1?1:0)+(rk>=8?1:0):1+(ratio>=1?1:0);S.con[o]=(S.con[o]||0)+cnt;xpRec(skk,Math.round((8+r.r*3)*(rk>r.r+6?.35:1))*(MG.sc.every(x=>x===3)?2:1));MG.res={cnt,ratio};STG.ray=.8;STG.rayC='#ffe27a';sBurst(W2,Hh*.5,40,['#fff','#ffe27a','#bfe8ff'],280);sfx('craft',{gap:0})}
 save()}
function pMG(){const{r,o}=MG,b=B[o],rk=S.sk[CAT[r.c].sk].r;const gc=MG.res&&MG.res.it?GR[MG.res.it.g].c:'#ff8a3d';
 const stage=`<div class="stage"><canvas id="stg" width="600" height="300"></canvas>${MG.done||MG.stage==='prep'?`<div class="sico${MG.done?' rev':''}" id="mgI" style="--g:${gc}">${icoOf(o)}</div>`:''}</div><!--/stage-->`;
 if(MG.stage==='prep'){return stage+`<div class="card"><div class="iname">${outName(o)}</div>${b&&b.set?`<span class="chip">${SETS[b.set].n.replace(/ 세트$/,'')} 세트</span>`:''}${matChips(r.m)}</div>
  <div class="card"><h3>첨가 재료 (선택)</h3><p class="muted" style="margin:0 0 8px">넣고 싶은 재료를 고르세요. 제작을 시작하면 함께 쓰여요.</p><div class="catg">${CATA.filter(ca=>!(b.s==='tool'&&['essence','frost','spore'].includes(ca.k))).slice().sort((x,y)=>((S.mat[y.k]||0)>=y.q)-((S.mat[x.k]||0)>=x.q)).map(ca=>{const have=(S.mat[ca.k]||0)-(r.m[ca.k]||0);return`<button class="tog cat ${MG.cats[ca.k]?'on':''}" data-a="cata" data-k="${ca.k}" ${have>=ca.q?'':'disabled'}><b>${MAT[ca.k][0]} ×${ca.q}</b><span>${ca.d}</span><small>보유 ${S.mat[ca.k]||0}</small></button>`}).join('')}</div></div>
  ${charmPrep()}${xpPrev(r,b)}<button class="big" data-a="mgstart">가열부터 시작</button><div class="btns"><button class="btn o" data-a="mgback">취소</button></div>`}
 if(MG.done){const it=MG.res.it;const cP=MG.sc.filter(x=>x===3).length,cG=MG.sc.filter(x=>x===1||x===2).length,cM=MG.sc.filter(x=>x===0).length;let h=stage+mgRib()+`<div class="hits big">${MG.sc.map(JS).join('')}</div>${xpBox()}<div class="mgcnt"><span class="p">퍼펙트 ${cP}</span><span class="g">좋음 ${cG}</span><span class="m">놓침 ${cM}</span></div>`;
  if(MG.res.fail){return h+`<div class="res-b f">제작 실패…</div><div class="card"><p class="muted" style="margin:0">놓침이 ${MG.mx}번을 넘었어요. ${MG.res.back.length?'돌려받은 재료: '+esc(MG.res.back.join(', ')):'돌려받은 재료가 없어요.'}</p></div><div class="btns"><button class="btn" data-a="mgback">제작 목록으로</button>${canCraft(r)?`<button class="btn w" data-a="craft" data-o="${o}">다시 도전</button>`:''}</div>`}
  if(MG.allP)h+=`<div class="res-b s allp">★ 완벽한 작품! ★</div>`;
  if(it)h+=`<div class="res-b s" style="color:${GR[it.g].c}">${GR[it.g].n} ${esc(it.nm||B[it.b].n)} 완성!</div>`+itCard(it,null);else h+=`<div class="res-b s">${CON[o][0]} ${MG.res.cnt}개 완성!</div>`;
  return h+`<div class="btns"><button class="btn" data-a="mgback">제작 목록으로</button>${canCraft(r)?`<button class="btn w" data-a="craft" data-o="${o}">한 번 더 만들기</button>`:''}</div>`}
 const stN={heat:r.c==='p'?'불 올리기':'가열',hammer:r.c==='t'?'다듬기':'망치질',quench:'담금질',stir:'젓기',inscribe:'마력 주입'}[MG.stage];
 const fb=MG.fb?`<div class="mgf ${['m','o','g','p'][MG.fb.s]}"><span>${esc(MG.fb.label)}</span></div>`:'<div class="mgf"></div>';
 const prog=`<div class="hits big">${MG.steps.map((s,i)=>i<MG.sc.length?JS(MG.sc[i]):i===MG.si?'<b class="jm jc">◆</b>':'<b class="jm jn">·</b>').join('')}</div>`+`<div class="mgtime"><i id="mgT" style="width:${Math.max(0,5-(MG.jt||0))/5*100}%"></i><span id="mgTn">${Math.max(0,5-(MG.jt||0)).toFixed(1)}초</span></div><div class="mgmiss">놓침 ${MG.ms||0} / ${MG.mx||1}번까지 괜찮아요</div>`;
 if(MG.stage==='heat'){const hw=MG.hw,tc=MG.tc;return stage+`<div class="mg"><b>${outName(o)}</b> · ${stN} ${MG.si+1}/${MG.steps.length}
  <div class="heatbar"><i class="hz3" style="left:${(tc-hw*3.2)*100}%;width:${hw*6.4*100}%"></i><i class="hz2" style="left:${(tc-hw*2)*100}%;width:${hw*4*100}%"></i><i class="hz1" style="left:${(tc-hw)*100}%;width:${hw*2*100}%"></i><b id="mgH" style="left:${MG.heatV*100}%"></b></div>
  ${fb}${prog}<button class="big hot" data-p="heat">누르고 있다가 노란 칸에서 떼기</button><p class="muted">너무 오래 누르면 과열돼요.</p></div>`}
 const z=MG.c,pw=MG.pw*(MG.stage==='quench'?.85:MG.stage==='stir'?1.15:1),zz=(w,cls)=>`<i class="${cls}" style="left:${Math.max(0,(z-w)*100)}%;width:${Math.min(100,w*200)}%"></i>`;
 return stage+`<div class="mg"><b>${outName(o)}</b> · ${stN} ${MG.si+1}/${MG.steps.length}
 ${MG.charm?`<div class="blessed">✦ 축복 적용 중 · 막대 ${Math.round(MG.charm*100)}% 느리게 · 놓침→좋음 ${Math.round(MG.charm*100)}%</div>`:''}<div class="mgbar${MG.charm?' bl':''}">${zz(pw*3.5,'z3')}${zz(pw*2,'z2')}${zz(pw,'z1')}<b id="mgM" style="left:${mgPos()*100}%"></b></div>
 ${fb}${prog}<button class="big" data-p="strike">${MG.stage==='quench'?'물에 담그기!':MG.stage==='stir'?'젓기!':MG.stage==='inscribe'?'주입!':'두드리기!'}</button><p class="muted">막대가 노란 칸에 올 때 누르세요. ★가 많을수록 높은 등급이 나와요.</p></div>`}
/* ---------- 12/30 아이디어: 재료 합성 · 장인 의뢰 게시판 · 강화 계승 · 각성 무기 ---------- */
const SYN=[{o:'silver',m:{ore:4},g:20},{o:'star',m:{silver:4},g:60},{o:'mithril',m:{star:4},g:150},{o:'glowherb',m:{herb:4},g:20},{o:'fur',m:{leather:4},g:40},{o:'silk',m:{fiber:4},g:40},{o:'cloth',m:{feather:3,fiber:1},g:40},{o:'essence',m:{jelly:3,herb:1},g:50},{o:'scale',m:{spore:3,essence:1},g:80},{o:'frost',m:{essence:3,silver:1},g:120},{o:'dust',m:{star:1},g:10,n:3}];
function synMax(r){let n=r.g?Math.floor(S.gold/r.g):99;for(const [k,q] of Object.entries(r.m))n=Math.min(n,Math.floor((S.mat[k]||0)/q));return Math.max(0,Math.min(99,n))}
function doSyn(i,all){const r=SYN[i];if(!r)return;const n=all?synMax(r):Math.min(1,synMax(r));if(!n){toast(r.g&&S.gold<r.g?goldMsg(r.g):'재료가 부족해요','#ffb3b3');return}for(const [k,q] of Object.entries(r.m))S.mat[k]-=q*n;S.gold-=r.g*n;const got=n*(r.n||1);S.mat[r.o]=(S.mat[r.o]||0)+got;skXp('alch',4*n);cntAdd('syn',n);toast(`합성 완료 · ${MAT[r.o][0]} +${got}`,MAT[r.o][1]);sfx('craft')}
function pSyn(){let h=`<div class="card"><b>재료 합성</b><p class="muted" style="margin:4px 0 0">흔한 재료를 모아 윗 단계 재료로 바꿔요. 연금술 숙련도도 조금 올라요.</p></div>`;
 SYN.forEach((r,i)=>{const mx=synMax(r);h+=`<div class="card rec"><div class="it" style="--g:${MAT[r.o][1]}">${icoOf(r.o,40)}</div><div><b>${MAT[r.o][0]}${r.n>1?' ×'+r.n:''}</b><div class="muted">${Object.entries(r.m).map(([k,q])=>`${MAT[k][0]} ${q} (${S.mat[k]||0})`).join(' + ')}${r.g?` + ${fmt(r.g)}골드`:''}</div></div><div class="btns"><button class="btn w" data-a="syn" data-k="${i}" ${mx?'':'disabled'}>1번</button><button class="btn" data-a="synall" data-k="${i}" ${mx>1?'':'disabled'}>최대 ${mx}</button></div></div>`});return h}
function reqPool(){return RC.filter(r=>B[r.o]&&B[r.o].s!=='tool'&&S.sk[CAT[r.c].sk].r>=r.r&&(!r.fl||maxFloor()>=r.fl))}
function reqMake(){const q=reqMake0();if(q&&B[q.b].s!=='tool'&&Math.random()<.4){q.opt=pick(['atkP','crit','cdmg','hpP','aspd','mspd','fire','ice','ls','expP']);q.g=Math.max(1,q.g);q.gold=Math.round(q.gold*2.4);q.x=Math.round(q.x*1.6);q.con=q.g>=3?'rune3':'rune2';q.who='주문 손님 · '+pick(['귀족 기사','떠돌이 용병단장','성의 보물 관리인','먼 나라 상인','은퇴한 영웅','왕실 사냥꾼'])}return q}
function reqMake0(){const pool=reqPool();if(!pool.length)return null;const r=pick(pool),b=B[r.o],rk=S.sk[CAT[r.c].sk].r,g=Math.min(3,Math.floor(Math.random()*(1+Math.min(3,1+Math.floor(rk/5)))));const t=b.t;return{b:r.o,g,sk:CAT[r.c].sk,gold:Math.round(90*Math.pow(t,1.6)*(1+g*.8)),x:Math.round(35*t*(1+g*.6)),con:g>=3?'rune':g>=2?'whet2':g>=1?'whet':null,who:pick(['마을 경비대장','떠돌이 모험가','광산 감독','약초상 할머니','기사단 견습생','상단 호위대'])};}
function reqFill(){qolInit();S.req=(S.req||[]).filter(Boolean);while(S.req.length<3){const q=reqMake();if(!q)break;S.req.push(q)}}
function reqFind(q){return S.bag.filter(it=>it.b===q.b&&it.g>=q.g&&!it.lk&&!it.u&&(!q.opt||(it.subs||[]).some(x=>x.k===q.opt))).sort((a,b)=>a.g-b.g||a.e-b.e)[0]}
function reqDone(i){reqFill();const q=S.req[i];if(!q)return;const it=reqFind(q);if(!it){toast('가방에 맞는 장비가 없어요');return}S.bag=S.bag.filter(x=>x!==it);S.gold+=q.gold;skXp(q.sk,q.x);if(q.con)S.con[q.con]=(S.con[q.con]||0)+1;cntAdd('req');toast(`의뢰 완료! ${fmt(q.gold)}골드${q.con?' · '+CON[q.con][0]:''} · 숙련도 +${q.x}`,'#ffd34a');sfx('rank');S.req[i]=reqMake();recompute()}
function reqNew(){const c=200+maxFloor()*20;if(S.gold<c){toast(goldMsg(c),'#ffb3b3');return}S.gold-=c;S.req=[];reqFill();toast('새 의뢰가 붙었어요')}
function pReq(){reqFill();let h=`<div class="card"><b>장인 의뢰 게시판</b><p class="muted" style="margin:4px 0 0">마을 사람들이 원하는 장비를 만들어 납품하면 골드·숙련도·강화 재료를 줘요. 등급이 높을수록 보상이 커요.</p></div>`;
 (S.req||[]).forEach((q,i)=>{const b=B[q.b],have=reqFind(q);h+=`<div class="card rec"><div class="it" style="--g:${GR[q.g].c}">${icoOf(q.b,40)}</div><div><b>${q.opt?'<span class="chip" style="background:#ff7ad9;color:#fff">주문 제작</span> ':''}<span style="color:${GR[q.g].c}">${GR[q.g].n} 이상</span> ${b.n}${q.opt?` · <span style="color:#a35cf0">'${SUBN[q.opt]}' 옵션 필수</span>`:''}</b><div class="muted">${q.who} · 보상 ${fmt(q.gold)}골드 · ${SKN[q.sk].n} +${q.x}${q.con?' · '+CON[q.con][0]:''}</div>${have?`<div class="muted" style="color:#2da44e">가방에 있어요: ${esc(iname(have))}</div>`:''}</div><button class="btn w" data-a="reqdo" data-k="${i}" ${have?'':'disabled'}>납품</button></div>`});
 h+=`<div class="btns" style="justify-content:center"><button class="btn" data-a="reqnew">의뢰 새로 받기 (${fmt(200+maxFloor()*20)}골드)</button></div>`;return h}
function inhCost(x){return Math.floor(150*Math.pow(x.e,2)*(1+x.g*.3))}
function inhCands(it){const sl=B[it.b].s;return[...SLOTS.map(([k])=>S.eq[k]).filter(Boolean),...S.bag].filter(x=>x!==it&&B[x.b].s===sl&&x.e-1>it.e).sort((a,b)=>b.e-a.e)}
function doInh(id){const s=findIt(enSel),src=findIt(+id);if(!s||!src)return;const it=s.it,x=src.it,c=inhCost(x);if(S.gold<c){toast(goldMsg(c),'#ffb3b3');return}S.gold-=c;it.e=x.e-1;x.e=0;it.p=0;if(x.aw)x.aw=0;spSync(it);spSync(x);ENR={c:'ok',t:`강화 계승! ${iname(it)}`};toast(`강화 계승 완료 · +${it.e}`,'#ffd34a');sfx('rank');recompute()}
const AWC={star:10,essence:6};function awCost(it){return Math.floor(4000*B[it.b].t*(1+it.g*.3))}
function awSt(it){return !it||!it.aw?0:1+((it.ak||0)>=500?1:0)+((it.ak||0)>=2000?1:0)}
function awKill(){const w=S.eq&&S.eq.weapon;if(!w||!w.aw)return;const b=awSt(w);w.ak=(w.ak||0)+1;if(awSt(w)>b){toast(`각성 무기가 ${awSt(w)}단계로 자랐어요! 공격력 +10% · 빛이 더 강해져요`,'#ff7ad9');sfx('legend');flash=.4;flashC='#ff9ef0';recompute()}}
function canAw(it){return B[it.b].s==='weapon'&&it.e>=10&&!it.aw}
function doAw(){const s=findIt(enSel);if(!s)return;const it=s.it;if(!canAw(it))return;const g=awCost(it);if(S.gold<g){toast(goldMsg(g),'#ffb3b3');return}if(Object.entries(AWC).some(([k,q])=>(S.mat[k]||0)<q)){toast('각성 재료가 모자라요');return}S.gold-=g;for(const [k,q] of Object.entries(AWC))S.mat[k]-=q;it.aw=1;ENR={c:'ok',t:`각성 성공! ${iname(it)} 의 힘이 깨어났어요`};toast('무기 각성! 공격력 +25% · 빛의 기운이 감돌아요','#ff7ad9');sfx('legend');flash=.5;flashC='#ff9ef0';recompute()}
function enhExtra(it){let h='';const cs=inhCands(it);if(cs.length){const x=cs[0],c=inhCost(x);h+=`<div class="card"><h3 style="margin:0 0 4px">강화 계승</h3><p class="muted" style="margin:0 0 6px">${esc(iname(x))} 의 강화 단계를 이 장비로 옮겨요. 한 단계 내려가고(+${x.e} → +${x.e-1}) 원래 장비는 +0이 돼요.</p><button class="btn w" data-a="inh" data-id="${x.id}" ${S.gold>=c?'':'disabled'}>계승하기 · ${fmt(c)}골드</button></div>`}
 if(B[it.b].s==='weapon'){if(it.aw){const st=awSt(it),nx=st===1?500:st===2?2000:0;h+=`<div class="card"><h3 style="margin:0">✦ 각성한 무기 · ${st}단계</h3><p class="muted" style="margin:4px 0 0">공격력 +${25+10*(st-1)}%, 몸에 빛의 기운이 감돌아요. 처치 ${fmt(it.ak||0)}${nx?` / ${fmt(nx)} (다음 단계까지)`:' · 최고 단계'}</p>${nx?`<div class="bar" style="height:7px;margin-top:6px"><i style="width:${Math.min(100,(it.ak||0)/nx*100)}%;background:#ff7ad9"></i></div>`:''}</div>`}else{const g=awCost(it),ok=canAw(it)&&S.gold>=g&&Object.entries(AWC).every(([k,q])=>(S.mat[k]||0)>=q);h+=`<div class="card"><h3 style="margin:0 0 4px">무기 각성</h3><p class="muted" style="margin:0 0 6px">+10 이상 무기를 깨우면 공격력 +25%, 캐릭터 주위에 빛의 기운이 생겨요. 깨운 뒤 몬스터를 잡을수록 3단계까지 자라요.<br>필요: +10 이상 · ${Object.entries(AWC).map(([k,q])=>`${MAT[k][0]} ${q} (${S.mat[k]||0})`).join(' · ')} · ${fmt(g)}골드</p><button class="btn w" data-a="awk" ${ok?'':'disabled'}>${it.e>=10?'각성하기':'+10 이상부터 가능'}</button></div>`}}
 return h}
function pEnh(){const s=findIt(enSel);const all=[...SLOTS.map(([k])=>S.eq[k]).filter(Boolean),...S.bag];let h=`<div class="stage"><canvas id="stg" width="600" height="300"></canvas>${s?`<div class="sico${ENB?' charge':''}" id="enI" style="--g:${GR[s.it.g].c}">${icoIt(s.it)}${s.it.e?`<em>+${s.it.e}</em>`:''}</div>`:''}</div><!--/stage-->`;
 if(ENR)h+=`<div class="res-b ${ENR.c}">${esc(ENR.t)}</div>`;
 if(s){const it=s.it,e=it.e;const sp=stPick(it);const rate=enRate(it,sp);const cost=enCost(it);const cur=mainOf(it),nxt=mainOf(Object.assign({},it,{e:e+1}));const mk=cur.atk?'atk':cur.def?'def':cur.hp?'hp':null;
  const risk=ENO.ward?'단계 유지 (수호의 기름)':e<5?'단계 유지':e<10?'1단계 하락':e<15?'1단계 하락 · 10% 확률로 파괴':'1단계 하락 · 15% 확률로 파괴';
  h+=`<div class="card" style="text-align:center"><div class="iname" style="color:${GR[it.g].c}">${esc(iname(it))}</div>
  ${e>=EMAX?'<p>최고 단계예요!</p>':`<dl class="stl" style="text-align:left"><dt>${mk?{atk:'공격력',def:'방어력',hp:'최대 체력'}[mk]:'효과'}</dt><dd>${mk?(()=>{const q0=statSplit(it,mk),q1=statSplit(Object.assign({},it,{e:e+1}),mk);return`${fmt(q0.fin)} → <span class="cmp up">${fmt(q1.fin)}</span> <span class="cmp up">(+${fmt(q1.fin-q0.fin)})</span><span class="sbk">기본 ${fmt(q0.base)} · 강화 +${fmt(q0.enh)} → +${fmt(q1.enh)}${q0.op>0?` · 옵션 +${q0.op.toFixed(1)}%${q1.op>q0.op+.05?` → +${q1.op.toFixed(1)}%`:''}`:''}</span>`})():'단계 상승'}</dd><dt>성공 확률</dt><dd>${rate}%${it.p?` <span class="muted">(쌓인 기운 +${it.p}%)</span>`:''}</dd><dt>비용</dt><dd>${fmt(cost.g)}골드${cost.d?` · 별가루 ${cost.d}`:''}${cost.s?` · 별철 ${cost.s}`:''}</dd><dt>실패하면</dt><dd>${risk}</dd>${(e+1)%5===0?`<dt>달성 보너스</dt><dd class="cmp up">옵션 수치 +10%</dd>`:''}${e+1>=6?`<dt>성공 보너스</dt><dd class="cmp up">★ 특별 옵션 1개 추가</dd>`:''}${e>=5?`<dt>실패하면</dt><dd class="muted">특별 옵션도 하나 사라져요</dd>`:''}</dl>
  <h3 style="margin:8px 0 4px">${sp.f==='ori'?'오리하르콘':'에르늄'} 강화석</h3><div class="btns stb" style="justify-content:center">${[1,2,3,4].map(t=>`<button class="tog st${t} ${sp.t===t?'on':''}" data-a="stsel" data-k="${t}" ${S.con[sp.f+t]>0?'':'disabled'}>${icoOf(sp.f+t)}${['','일반','고급','최고급','축복'][t]} ${S.con[sp.f+t]||0}</button>`).join('')}</div>${sp.t===4?'<p class="muted">축복받은 강화석: 성공하면 1~3단계가 한 번에 올라요</p>':''}<div class="btns" style="justify-content:center">${['whet','whet2','whet3','ward','fcore'].map(k=>`<button class="tog ${ENO[k]?'on':''}" data-a="opt" data-k="${k}" ${S.con[k]>0?'':'disabled'}>${CON[k][0]} ${S.con[k]||0}</button>`).join('')}</div>
  <button class="big" data-a="enh" ${S.gold>=cost.g&&(S.mat.dust||0)>=cost.d&&(S.mat.star||0)>=cost.s&&sp.have&&!ENB?'':'disabled'}>${sp.have?'':'강화석이 없어요 · '}${e>=15?'초월 강화':'별빛 강화'} +${e+1}</button><p class="muted">골드 ${fmt(S.gold)} · 별가루 ${S.mat.dust||0} · 별철 ${S.mat.star||0} · 실패할 때마다 다음 성공률이 올라요</p>`}</div>`}
 else h+='<div class="card empty-n">강화할 장비를 골라 주세요.</div>';
 if(s)h+=enhExtra(s.it);
 h+=`<div class="card"><h3>장비 고르기</h3><div class="grid">${all.map(it=>itBtn(it,{a:'esel',sel:it.id===enSel,noUp:1})).join('')}</div></div>`;return h}
function enCost(it){const e=it.e;return{g:Math.floor((30+B[it.b].t*40)*Math.pow(e+1,1.5)*(1+it.g*.25)*(tpk('bless')?.6:1)*(1+Math.max(0,e-9)*.3)),d:e>=3?Math.ceil((e-2)*(1+it.g*.4)):0,s:e>=15?e-13:0}}
function doEnh(){const s=findIt(enSel);if(!s||ENB)return;const it=s.it,e=it.e;if(e>=EMAX)return;const c=enCost(it);const sp=stPick(it);if(!sp.have){toast('강화석이 없어요. 상점이나 사냥에서 구할 수 있어요');return}if(S.gold<c.g){toast(goldMsg(c.g),'#ffb3b3');return}if((S.mat.dust||0)<c.d||(S.mat.star||0)<c.s){toast(`강화 재료가 모자라요 · 별가루 ${S.mat.dust||0}/${c.d}`+(c.s?`, 별철 조각 ${S.mat.star||0}/${c.s}`:''),'#ffb3b3');return}S.con[sp.k]--;cntAdd('enh');const bless=sp.t===4;
 S.gold-=c.g;S.mat.dust=(S.mat.dust||0)-c.d;S.mat.star=(S.mat.star||0)-c.s;const rate=enRate(it,sp);const ward=ENO.ward;for(const k of['whet','whet2','whet3','ward','fcore'])if(ENO[k]){S.con[k]--;if(S.con[k]<=0)ENO[k]=false}
 ENB=true;ENR=null;STG.charge=0;renderP();sfx('charge',{gap:0});const t0=performance.now();const ch=setInterval(()=>{STG.charge=Math.min(1,(performance.now()-t0)/900)},30);
 setTimeout(()=>{clearInterval(ch);STG.charge=0;ENB=false;const skk=B[it.b].s==='weapon'?'wsmith':'asmith';skXp(skk,2+e);const st=$('stg'),W2=st?st.width/2:300,Hh=st?st.height/2:150;
  if(Math.random()*100<rate){const up=bless?ri(1,3):1,e0=it.e;it.e=Math.min(EMAX,it.e+up);it.p=0;ENR={c:'s',t:bless&&it.e-e0>1?`축복! 한 번에 +${it.e-e0} · +${it.e}`:`강화 성공! +${it.e}`};if(Math.floor(it.e/5)>Math.floor(e0/5)&&it.e%5!==0)toast(`강화 보너스! 옵션 수치 +10%`,'#ffd34a');{const ns=spSync(it);for(const t of ns)toast(`★ 특별 옵션 추가 · ${t}`,'#ff9be0')}STG.ray=1+Math.min(2,it.e*.1);STG.rayC=it.e>=10?'#ffd34a':'#c9d6ff';STG.flash=.9;STG.flashC='#fff6d6';sBurst(W2,Hh,50+it.e*4,['#ffd34a','#fff','#bfe0ff'],380);sfx(it.e>=10?'big':'succ',{gap:0});
   if(it.e%5===0)toast(`강화 보너스! 옵션 수치 +10%`,'#ffd34a');if(it.e>=10)toast(`[알림] ${S.name} 님이 ${iname(it)} 강화에 성공했어요!`,'#ffd34a')}
  else if(ward||e<5||(tpk('forge')&&Math.random()<.5)){it.p=+((it.p||0)+Math.max(.5,RATE[e]*.15)*(tpk('ench')?2:1)).toFixed(1);ENR={c:'f',t:`강화 실패… 단계는 그대로예요${!ward&&e>=5?' (용광로 마을 혜택)':''} (기운 +${it.p}%)`};STG.smoke=1;sfx('fail',{gap:0})}
  else if(e>=10&&Math.random()<(e>=15?.15:.1)){if(s.eq)S.eq[s.eq]=null;else S.bag=S.bag.filter(x=>x!==it);enSel=null;ENR={c:'d',t:'장비가 부서졌어요…'};STG.shk=.5;for(let i=0;i<34;i++)STG.ps.push({x:W2,y:Hh,vx:rand(-320,320),vy:rand(-380,100),t:0,l:rand(.8,1.4),c:pick(['#cfd6e2','#8b949e',GR[it.g].c]),r:3,g:700,k:'shard'});sfx('break',{gap:0})}
  else{it.e--;spSync(it);it.p=+((it.p||0)+Math.max(.5,RATE[e]*.15)*(tpk('ench')?2:1)).toFixed(1);ENR={c:'f',t:`강화 실패… +${it.e}로 내려갔어요 (기운 +${it.p}%)`};STG.smoke=1;STG.shk=.2;sfx('fail',{gap:0})}
  recompute();save();renderP();hud()},900)}
function pSkill(){const t=titleOf();let h=`<div class="card"><div class="muted">기술 칭호 · 많이 쓴 기술로 정해져요</div><div class="title">${esc(t)}</div><div class="btns" style="margin:0 0 6px"><button class="btn o" data-a="golook">외형 꾸미기</button><button class="btn o" data-a="goquest">퀘스트 목록</button></div><p class="muted" style="margin:4px 0 0">직업은 고르지 않아요. 많이 쓴 기술이 칭호가 되고, 전투와 생산을 함께 키우면 두 칭호가 같이 붙어요.</p></div>`;
 h+=asPanel();
 for(const c of['전투','생산','생활']){h+=`<div class="card"><h3>${c}</h3>${SK.filter(s=>s.c===c).map(s=>{const v=S.sk[s.k];return`<div class="skc"><b>${s.n} <span class="muted">${s.ti[tierOf(v.r)]}</span></b><span class="rk">랭크 ${v.r}</span><div class="bar"><i style="width:${v.r>=20?100:v.x/skNeed(v.r)*100}%"></i></div><div class="muted">${s.d(v.r)} · 다음 칭호: ${v.r<6?s.ti[1]+' (랭크 6)':v.r<13?s.ti[2]+' (랭크 13)':'최고'}</div></div>`}).join('')}</div>`}
 const as=activeSets().filter(a=>a.n>=2);
 h+=`<div class="card"><h3>기록</h3><dl class="stl"><dt>전투력</dt><dd>${fmt(ST.power)}</dd><dt>공격력</dt><dd>${fmt(ST.atk*ST.skm)}</dd><dt>최대 체력</dt><dd>${fmt(ST.hp)}</dd><dt>방어력</dt><dd>${fmt(ST.def)}</dd><dt>치명타</dt><dd>${ST.crit.toFixed(1)}% · ${Math.round(ST.cdmg)}%</dd><dt>속성 피해</dt><dd>불꽃 ${ST.fire.toFixed(0)}% · 서리 ${ST.ice.toFixed(0)}%</dd><dt>세트 효과</dt><dd>${as.length?as.map(a=>a.s.n).join(', '):'없음'}</dd><dt>처치한 몬스터</dt><dd>${fmt(S.total)}</dd><dt>보스 처치</dt><dd>${S.bosses}</dd><dt>만든 물건</dt><dd>${S.crafted}</dd></dl></div>${cloudCard()}<div class="card"><div class="btns"><button class="btn r" data-a="reset">${rsConfirm?'정말 지울까요? 한 번 더 누르면 처음부터':'처음부터 다시 하기'}</button></div></div>`;return h}
function zRow(i,t,open){const z=ZONES[i];return`<div class="zc zr"><div><span class="chip ${z.dun?'dn':''}">${t}</span> <b>${esc(z.n)}</b> <span class="muted">권장 Lv ${z.lv}+</span><div class="muted">${z.mobs.map(m=>MOBS[m].n).join(', ')}</div>${z.tr?`<div class="trl">몬스터 특색: ${esc(trLine(z))}</div>`:''}<div class="muted">${z.dun?'층 보스':'필드 보스'} <b style="color:${z.dun?'#ff9be0':'#ffb35c'}">${esc(z.boss.n)}</b>${S.bk[i]?` · 처치 ${S.bk[i]}회`:''}</div></div><div class="zb">${S.bk[i]?`<button class="btn ${S.deep[i]?'w':'o'}" data-a="deep" data-z="${i}">${S.deep[i]?'심층 켜짐':'심층 켜기'}</button>`:''}${i===S.zone?'<span class="chip">지금 여기</span>':!open?'<span class="muted">잠김</span>':`<button class="btn" data-a="go" data-z="${i}">${S.lv<z.lv?'이동 (위험)':'이동'}</button>`}</div><div class="sw" style="background:linear-gradient(90deg,${z.g},${z.path})"></div></div>`}
function pZone(){const mf=maxFloor(),cur=ZONES[S.zone].fl||1;let h=`<div class="card"><h3>별빛 탑 · 지금 ${cur}층 · ${mf}층까지 열림</h3><p class="muted">층마다 마을이 있는 필드와 던전이 있어요. 던전 끝의 층 보스를 쓰러뜨리면 다음 층 계단이 열려요. 탑은 101층까지 이어져요.</p></div>`;
 let lastB=-1;for(const F of FLOORS){const open=floorOpen(F.f);const bd=bandOf(F.f);if(bd&&bd.a!==lastB){lastB=bd.a;h+=`<h3 class="bandh">${bd.a===bd.b?bd.a:bd.a+'~'+bd.b}층 · ${esc(bd.n)}</h3>`}if(!open&&F.f>maxFloor()+1)continue;h+=`<div class="card fl${open?'':' lk'}"><div class="row"><b class="sp">${F.f}층 · ${esc(F.town)}${F.pk?` <span class="chip tpk">${TPK[F.pk].ic} ${TPK[F.pk].n}</span>`:''}</b>${S.bk[F.dun]?'<span class="chip ok">돌파</span>':open?'<span class="chip">진행 중</span>':''}${open?bossChips(F):''}</div>${open?`<p class="muted" style="margin:4px 0">${esc(F.st)}</p>${F.pk?`<p class="tpkd">마을 혜택: ${esc(TPK[F.pk].d)}</p>`:''}${zRow(F.field,'필드',1)}${zRow(F.dun,'던전',1)}`:`<p class="muted">🔒 ${F.f-1}층 층 보스 <b>${esc(ZONES[FLOORS[F.f-2].dun].boss.n)}</b>를 쓰러뜨리면 올라갈 수 있어요. 내려가는 건 언제든 돼요.</p>`}</div>`}
 h+=`<div class="card"><h3>앞으로 열릴 구역</h3>${BANDS.filter(b=>!FLOORS.some(F=>F.f===b.a)).map(b=>`<div class="row"><b class="sp">${b.a===b.b?b.a:b.a+'~'+b.b}층 · ${esc(b.n)}</b><span class="muted">준비 중</span></div><div class="muted" style="margin-bottom:6px">${esc(b.d)}</div>`).join('')}</div>`;return h}
$('pB').addEventListener('pointerdown',e=>{wake();const b=e.target.closest('[data-p]');if(!b)return;e.preventDefault();if(b.dataset.p==='strike')strike();else if(b.dataset.p==='heat')heatDown()});
window.addEventListener('pointerup',()=>heatUp());window.addEventListener('pointercancel',()=>heatUp());
$('pB').addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;const a=b.dataset.a,id=b.dataset.id!=null?+b.dataset.id:null;const f=findIt(id);sfx('click');if(shopClick(a,b)){save();renderP();hud();return}if(bookClick(a,b))return;
 switch(a){
 case'tab':TAB[b.dataset.k]=b.dataset.v;break;
 case'autotog':S.auto=S.auto?0:1;autoBtn();break;
 case'autopot':S.autoPot=+b.dataset.v;break;
 case'dollrot':DOLLA++;break;
 case'bagf':TAB.bf=b.dataset.v;renderP();break;
 case'bags':TAB.bs=b.dataset.v;renderP();break;
 case'autosalv':S.autoSalv=+b.dataset.v;save();renderP();break;
 case'autog':S.autoG=S.autoG!==0?0:1;break;
 case'sel':sel=sel===id?null:id;break;
 case'equip':if(f&&!f.eq&&(typeof lgReqOk!=='function'||lgReqOk(f.it))){const s=B[f.it.b].s;const old=S.eq[s];S.bag=S.bag.filter(x=>x!==f.it);S.eq[s]=f.it;if(old)S.bag.push(old);/* 1/1 요청 163: 두 손 무기(양손검·활·지팡이)를 들면 방패는 못 든다 */let _w2=null;if(typeof twoHand==='function'&&twoHand()&&S.eq.off){if(s==='off'){S.bag=S.bag.filter(x=>x!==f.it);S.eq.off=old||null;if(old)S.bag=S.bag.filter(x=>x!==old);S.bag.push(f.it);recompute();toast('두 손 무기를 든 동안에는 방패를 들 수 없어요','#ffb3b3');sel=null;break}const sh=S.eq.off;S.eq.off=null;S.bag.push(sh);_w2=`두 손 무기라 ${iname(sh)}을(를) 가방에 넣었어요`}recompute();toast(`${iname(f.it)} 장착`);if(_w2)setTimeout(()=>toast(_w2,'#9fd8ff'),600);/* 12/31 요청: 장착하고 나면 장비 설명 창을 닫는다(기존 장비 창이 뜨던 것) */sel=null}break;
 case'uneq':if(f&&f.eq){if(S.bag.length>=BAGMAX){toast('가방이 가득 찼어요');break}S.eq[f.eq]=null;S.bag.push(f.it);recompute()}break;
 case'salv':if(f&&!f.eq){const d=salv(f.it);S.mat.dust=(S.mat.dust||0)+d;S.bag=S.bag.filter(x=>x!==f.it);sel=null;toast(`별가루 +${d}`)}break;
 case'sell':if(f&&!f.eq){const g=sellP(f.it);S.gold+=g;S.bag=S.bag.filter(x=>x!==f.it);sel=null;toast(`${fmt(g)}골드 받았어요`)}break;
 case'bulk':{let d=0,n=0;S.bag=S.bag.filter(it=>{if(!it.lk&&it.g<=1&&it.e===0&&powerWith(it)<=ST.power){d+=salv(it);n++;return false}return true});S.mat.dust=(S.mat.dust||0)+d;toast(n?`${n}개 분해 · 별가루 +${d}`:'분해할 장비가 없어요 (더 좋은 장비와 강화한 장비는 남겨요)');sel=null;break}
 case'rune':if(f&&S.con.rune>0&&f.it.subs.length<maxSubs(f.it)){S.con.rune--;const rk=S.sk.ench.r;const s=rollSub(f.it.ilv,f.it.subs.map(x=>x.k),(1+f.it.g*.12)*(1+rk*.03));f.it.subs.push(s);skXp('ench',8);recompute();sfx('rune',{gap:0});toast(`각인 성공 · ${SUBN[s.k]} +${s.v}%`,'#c3a6ff')}break;
 case'rune2':if(f&&S.con.rune2>0&&f.it.subs.length){S.con.rune2--;const rk=S.sk.ench.r;const i=ri(0,f.it.subs.length-1);const ex=f.it.subs.filter((_,j)=>j!==i).map(x=>x.k);f.it.subs[i]=rollSub(f.it.ilv,ex,(1+f.it.g*.12)*(1+rk*.03));skXp('ench',8);recompute();sfx('rune',{gap:0});toast(`재각인 · ${SUBN[f.it.subs[i].k]} +${f.it.subs[i].v}%`,'#c3a6ff')}break;
 case'rune3':if(f&&S.con.rune3>0&&f.it.subs.length){S.con.rune3--;for(const s of f.it.subs)s.v=+(s.v*1.1).toFixed(1);skXp('ench',14);recompute();sfx('rune',{gap:0});toast('고대 각인 · 모든 옵션 수치 +10%','#c3a6ff')}break;
 case'goenh':enSel=id;PAN='enh';ENR=null;STG.ps=[];break;
 case'usecon':{const k=b.dataset.k;if(S.con[k]>0){S.con[k]--;if(k==='home'||k==='tp'){if(!useScroll(k))S.con[k]++;break}if(k==='elix'){P.buff=120;toast('2분 동안 공격력 +25%','#ffb3b3')}else if(k==='frostpot'){P.fbuf=120;toast('2분 동안 서리 속성 피해 +20%','#bfe8ff')}else{P.lbuf=180;toast('3분 동안 드랍 2배','#ffe27a')}recompute();sfx('potion',{gap:0})}break}
 case'craft':MG=null;startCraft(b.dataset.o);return;
 case'cata':{const k=b.dataset.k;if(MG&&MG.stage==='prep'){MG.cats[k]=!MG.cats[k];if(k==='essence'&&MG.cats.essence)MG.cats.frost=false;if(k==='frost'&&MG.cats.frost)MG.cats.essence=false}break}
 case'chsel':if(MG&&MG.stage==='prep'){const k=b.dataset.k;MG.chk=MG.chk===k?null:k}break;
 case'mgstart':if(MG&&MG.stage==='prep'){mgBegin();if(!MG)toast('재료가 모자라요')}break;
 case'mgback':MG=null;heatSnd(false);break;
 case'esel':enSel=id;ENR=null;break;
 case'stsel':ENO.st=+b.dataset.k;break;
 case'opt':{const k=b.dataset.k;if(S.con[k]>0){ENO[k]=!ENO[k];if(ENO[k]&&k.startsWith('whet'))for(const o of['whet','whet2','whet3'])if(o!==k)ENO[o]=false}break}
 case'enh':doEnh();return;  case'xadd':{const k=b.dataset.k;const have=S.mat[k]||0;XP[k]=(XP[k]||0)+1;if(XP[k]>Math.min(have,9))XP[k]=0;break}  case'xclr':XP={};break;  case'xsub':{const k=b.dataset.k;if(XP[k])XP[k]--;break}  case'xmix':xMix();break;  case'hrdo':hrDo(b.dataset.k);break;  case'bpdo':bpDo(+b.dataset.k);break;  case'skin':SKSEL=SKSEL===id?null:id;ENGSEL=null;wrAll();break;  case'skinset':{const f=findIt(id);if(f){const k=b.dataset.k;if(!k)delete f.it.sk;else{const [bb,kk]=k.split('|');f.it.sk={b:bb,k:kk||''}}toast(k?'겉모습을 바꿨어요':'원래 모습으로 돌렸어요','#ffd34a');sfx('click')}break}  case'eng':ENGSEL=ENGSEL===id?null:id;SKSEL=null;break;  case'engset':{const f=findIt(id),v=(($('engIn')||{}).value||'').trim().slice(0,12);if(f){if(v)f.it.eg=v;else delete f.it.eg;ENGSEL=null;toast(v?`「${v}」 새김`:'새긴 이름을 지웠어요','#ffd34a');sfx('rank')}break}  case'syn':doSyn(+b.dataset.k,false);break;  case'synall':doSyn(+b.dataset.k,true);break;  case'reqdo':reqDone(+b.dataset.k);break;  case'reqnew':reqNew();break;  case'inh':doInh(b.dataset.id);break;  case'awk':doAw();break;
 case'qacc':qAccept(b.dataset.q);break;
 case'qdone':qTurnIn(b.dataset.q);break;
 case'bounty':if(!S.bounty){S.bounty=makeBounty();toast(`현상금 수락: ${MOBS[S.bounty.mob].n} ${S.bounty.n}마리`,'#9be7ff');sfx('rank')}break;
 case'bountyDone':if(S.bounty&&S.bounty.p>=S.bounty.n){const t=giveRw({gold:S.bounty.gold,exp:S.bounty.exp});S.bounty=null;toast(`현상금 보상! ${t}`,'#a6f28b');sfx('succ',{gap:0})}break;
 case'look':{S.look[b.dataset.k]=+b.dataset.v;break}
 case'golook':PAN='look';break;
 case'goquest':PAN='quest';break;
 case'gopan':{const k=b.dataset.k;PAN=k;if(b.dataset.t)TAB.craft=b.dataset.t;if(k==='enh'&&!findIt(enSel))enSel=S.eq.weapon?S.eq.weapon.id:null;STG.ps=[];break}
 case'slot':{const k=b.dataset.k,i=+b.dataset.i;S.slots=S.slots.map(x=>x===k?null:x);S.slots[i]=k;toast(`${AS[k].n} → 슬롯 ${i+1}`);save();break}
 case'deep':{const zi=+b.dataset.z;S.deep[zi]=!S.deep[zi];if(zi===S.zone){toast(S.deep[zi]?'별빛 심층으로 바뀌었어요. 몬스터가 훨씬 강해지고 보상이 좋아져요':'보통 난이도로 돌아왔어요');enterZone(zi)}save();break}
 case'go':{const zi=+b.dataset.z;if(floorOpen(ZONES[zi].fl||1)){MG=null;PAN=null;document.body.classList.remove('pbusy');$('panel').hidden=true;enterZone(zi);paused=false;toast(`${ZONES[zi].n}에 도착했어요`);save();return}break}
 case'cldnow':S.svT=Date.now();save();cloudPush(1).then(()=>renderP());toast(CL.db?'계정에 저장하고 있어요':'이 화면에서는 계정 저장을 쓸 수 없어요 · 저장 코드를 써 주세요');break;
 case'cldcopy':{const c=saveCode(),t=$('cldTx');const show=()=>{t.style.display='block';t.value=c;t.select();toast('코드를 길게 눌러 복사해 주세요')};if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(c).then(()=>toast('저장 코드를 복사했어요 · 다른 기기에서 붙여넣으세요','#9be7ff'),show);else show();break}
 case'cldpaste':{const t=$('cldTx');t.style.display='block';t.value='';t.focus();$('cldLb').style.display='inline-block';break}
 case'cldload':{const t=$('cldTx');let o=null;try{o=JSON.parse(decodeURIComponent(escape(atob(t.value.trim()))))}catch(e){}if(!o||!o.sk){toast('저장 코드가 올바르지 않아요','#ffb3b3');break}if(!cldOk){cldOk=1;toast(`Lv ${o.lv||1} 저장이에요 · 지금 진행을 덮어써요. 한 번 더 누르면 불러와요`,'#ffd27a');return}cldOk=0;S=null;load({S:o});S.svT=Date.now();save();DRES=1;enterZone(S.zone||0);dposRestore();recompute();closeP();hud();toast('저장 코드로 불러왔어요','#9be7ff');return}
 
case'reset':if(!rsConfirm){rsConfirm=true;break}try{localStorage.removeItem(KEY)}catch(_){}const nm=S.name,lk=S.look,sn=S.snd;S=null;load({});S.name=nm;S.look=lk;S.snd=sn;enterZone(0);rsConfirm=false;closeP();toast('처음부터 다시 시작해요');return;
 }
 save();renderP();hud()});

/* ---------- 루프 ---------- */
let last=0;
/* 미니맵은 오른쪽 위 전투력·골드 칸 바로 아래에 둔다 (12/30 요청: 겹침) */
/* 12/30 요청: 미니맵 바로 아래에 지금 층과 있는 곳 */
function floorTag(){if(!S||!P)return;let el=document.getElementById('flTag');if(!el){el=document.createElement('div');el.id='flTag';document.body.appendChild(el)}const m=document.getElementById('mini');if(!m)return;const b=m.getBoundingClientRect();if(!b.width){el.style.display='none';return}el.style.display='block';el.style.top=Math.round(b.bottom+4)+'px';el.style.left=Math.round(b.left+b.width/2)+'px';
 const z=ZONES[S.zone],fl=zFlN(S.zone);let w;if(WMAP){const R=roomAt(P.x,P.y);w=R&&R.k==='boss'?'보스방':R&&R.k==='mid'?'중간 보스방':'던전'}else w=(TOWN&&Math.hypot(P.x-CX,P.y-CY)<(typeof TWR==='function'?TWR():700))?'마을':'필드';const gm=gapMul();const bl=bossLeft(S.zone);const t=`<b>${fl}층</b> / 101층 · ${w}`+(bl>0?`<small class="bcd">보스 다시 나타나기까지 ${mmss(bl)}</small>`:'')+(gm<1?`<small class="gapw">레벨이 높아 보상 ${Math.round(gm*100)}%</small>`:'');if(el._t!==t){el._t=t;el.innerHTML=t;el.className=w.includes('보스')?'boss':''}const sb=document.getElementById('sndB');if(sb){const eb=el.getBoundingClientRect(),sr=sb.getBoundingClientRect();if(sr.top<eb.bottom+2&&sr.bottom>eb.top&&sr.right>eb.left&&sr.left<eb.right){sb.style.setProperty('top',Math.round(eb.top-2)+'px','important');sb.style.setProperty('right',Math.round(innerWidth-eb.left+6)+'px','important');sb.style.setProperty('left','auto','important')}}}
function placeMini(){const m=document.getElementById('mini'),r=document.querySelector('.res');if(!m||!r)return;const b=r.getBoundingClientRect(),mb=m.getBoundingClientRect();if(!b.height)return;const t=Math.round(b.bottom+8);if(placeMini.t!==t||Math.abs(mb.top-t)>2){placeMini.t=t;m.style.setProperty('top',t+'px','important');const sb=document.getElementById('sndB');if(sb&&innerHeight<=560&&innerWidth>innerHeight)sb.style.setProperty('top',(t+mb.height+6)+'px','important')}}
function loop(ts){requestAnimationFrame(loop);try{let dt=Math.min(.05,((ts-last)/1000)||0);last=ts;PDT=dt;
 if(hitstop>0){hitstop-=dt;dt=dt*.15}
 if(!paused)update(dt);
 if(PAN==='bag'||PAN==='char')dollDraw();
 try{floorTag()}catch(e){}
 {const bm=$('bigmap');if(bm&&!bm.hidden){BMZ.rt=(BMZ.rt||0)-PDT;if(BMZ.rt<=0){BMZ.rt=.2;try{bmRedraw()}catch(e){}}}}
 if(MG&&!MG.done&&MG.stage!=='prep'){MG.jt=(MG.jt||0)+dt;const tl=Math.max(0,5-MG.jt),tb=$('mgT');if(tb){tb.style.width=(tl/5*100)+'%';tb.classList.toggle('low',tl<1.6)}const tt=$('mgTn');if(tt)tt.textContent=tl.toFixed(1)+'초';if(MG.jt>5){if(MG.holding){MG.holding=false;heatSnd(false)}sfx('miss',{gap:0});mgNext(0,'시간 초과!');renderP()}}
 if(MG&&!MG.done){MG.t+=dt;if(MG.stage==='heat'){if(MG.holding){MG.heatV=Math.min(1,MG.heatV+dt*(.5+(B[MG.o]?B[MG.o].t:1)*.04));heatLevel(MG.heatV);if(MG.heatV>=1)heatUp()}const hb=$('mgH');if(hb)hb.style.left=(MG.heatV*100)+'%'}else{const m=$('mgM');if(m)m.style.left=(mgPos()*100)+'%'}}
 if(PAN==='craft'||PAN==='enh')stgTick(dt);
 if(ART.ok&&!$('intro').hidden&&!$('iNew').hidden)drawPreview('ipv',S.look,0);
 if(PAN==='look')drawPreview('pv',playerLook(),1);else if(PAN==='npc'&&TALK)drawPreview('pv',Object.assign({},TALK.lk,{npcK:TALK.k,boot:'#8a5a34',glove:TALK.lk.skin,prop:TALK.prop,apron:TALK.k==='dorna',npc:1}),0);
 bgmTick();
 try{render()}catch(e){diagErr('그리기 오류: '+e.message);try{cx.setTransform(1,0,0,1,0,0)}catch(_){}}if(window.PHW&&PHW.ready)PHW.step(ts,dt);DIAG.t-=dt;if(DIAG.t<=0){DIAG.t=1;diagShow()}hudT-=dt;if(hudT<=0&&!paused){hudT=.1;try{hud()}catch(e){diagErr("상단 표시 오류: "+e.message)};{const aw=$('autoW');if(aw)aw.style.display=$('intro').hidden?'':'none'}}}catch(e){diagErr("진행 오류: "+e.message)}}

/* ---------- 시작 ---------- */
function start(d){hasSave=load(d||{});SND.mode=S.snd|0;enterZone(clamp(S.zone|0,0,ZONES.length-1));
 $('hairs').innerHTML=HAIRS.map((c,i)=>`<button style="background:${c}" data-h="${i}" class="${i===S.look.hair?'on':''}" aria-label="머리색 ${i+1}"></button>`).join('');$('hss').innerHTML=hsNames().map((n,i)=>`<button class="tog ${i===S.look.hs?'on':''}" data-s="${i}">${n}</button>`).join('');$('hss').addEventListener('click',e=>{const b=e.target.closest('[data-s]');if(!b)return;S.look.hs=+b.dataset.s;[...$('hss').children].forEach(x=>x.classList.toggle('on',x===b))});
 $('hairs').addEventListener('click',e=>{const b=e.target.closest('[data-h]');if(!b)return;S.look.hair=+b.dataset.h;[...$('hairs').children].forEach(x=>x.classList.toggle('on',x===b))});
 if(hasSave){$('iNew').hidden=true;$('iTx').textContent=`${S.name} · Lv ${S.lv} · ${titleOf()}`;$('iGo').textContent='이어하기'}
 /* 12/31 요청: 시작하면 허접한 임시 그림이 먼저 보였다가 한참 뒤 고급 그림으로 바뀌던 것 —
    시작 화면에 있는 동안 지금 층의 고급 그림(새 엔진·바닥·소품·테마·몬스터 그림·장비 모습)을 모두 받아 두고, 다 받기 전엔 진행 막대로 기다린다 */
 {const pb=setInterval(()=>{try{if(artReady()>=1)clearInterval(pb)}catch(e){}},300);setTimeout(()=>clearInterval(pb),60000)}
 $('iGo').addEventListener('click',e=>{if(e.__ok)return;let r=1;try{r=artReady()}catch(_){}if(r>=1)return;e.stopImmediatePropagation();const b=$('iGo'),t0=b.textContent,st=performance.now();b.disabled=true;b.classList.add('ldg');
  const iv=setInterval(()=>{let q=1;try{q=artReady()}catch(_){}b.style.setProperty('--ld',Math.round(q*100)+'%');b.textContent=`고급 그림 불러오는 중… ${Math.round(q*100)}%`;if(q>=1||performance.now()-st>30000){clearInterval(iv);b.textContent=t0;b.disabled=false;b.classList.remove('ldg');const ev=new MouseEvent('click',{bubbles:true});ev.__ok=1;b.dispatchEvent(ev)}},150)},true);
 $('iGo').addEventListener('click',()=>{au();if(!hasSave){const n=$('nmIn').value.trim().slice(0,8);if(n)S.name=n}$('intro').hidden=true;paused=false;hintT=hasSave?6:25;save();hud();sfx('craft',{gap:0});if(!hasSave)toast('목표를 따라가 보세요. 위쪽에 보여요');floorEnter(S.zone)});
 $('hGoal').addEventListener('pointerdown',e=>{e.stopPropagation();if(!$('intro').hidden||!$('panel').hidden)return;sfx('click');openP('quest')});
 $('bDs').innerHTML=skIco('dash','구르기');
 /* 12/31 다듬기: 퀘스트 카드 아래 높이를 CSS에 알려서 자동 사냥 단추·알림이 겹치지 않게 */{const hb=()=>{const h=document.getElementById('hud');if(h)document.documentElement.style.setProperty('--hudB',Math.round(h.getBoundingClientRect().bottom)+'px')};try{new ResizeObserver(hb).observe(document.getElementById('hud'))}catch(e){}addEventListener('resize',hb);setInterval(hb,1500);hb()}
{const ab=document.createElement('div');ab.id='autoW';ab.innerHTML='<button class="pill" id="autoB"></button><button class="pill" id="autoS" aria-label="자동 사냥 설정">⚙</button><button class="pill" id="zoomB" aria-label="화면 배율"></button>';document.body.appendChild(ab);ab.style.display='none';$('autoB').addEventListener('click',e=>{e.stopPropagation();if(paused)return;S.auto=S.auto?0:1;autoBtn();sfx('click');toast(S.auto?'자동 사냥을 켰어요':'자동 사냥을 껐어요');save()});$('autoS').addEventListener('click',e=>{e.stopPropagation();if(!$('intro').hidden)return;sfx('click');openP('auto')});$('zoomB').addEventListener('click',e=>{e.stopPropagation();if(!S)return;{const z=S.zoom||1;S.zoom=ZOOMS.find(v=>v>z+.01)||ZOOMS[0]}$('zoomB').textContent=zoomLbl();sfx('click');toast(`화면 배율 ${Math.round(S.zoom*100)}% · ${S.zoom>1?'가까이 크게':S.zoom<1?'멀리 넓게':'기본'} 보여요`);save()});$('zoomB').textContent=zoomLbl();autoBtn()}
 if(window.__introReady)try{introPanes()}catch(e){diagErr('시작 화면 오류: '+e.message)}
 requestAnimationFrame(loop);
 try{window.claude?.hot?.snapshot?.(()=>({S}))}catch(e){diagErr('저장 연결 오류: '+e.message)}}
/* 1/2: 시작은 파일 끝에서(뒤에 추가되는 고급 방패·팔찌·세트 장비가 다 들어간 다음) 한다 — 옛 저장을 불러올 때 '시작 오류'가 나던 것 고침 */
window.__sfBoot=()=>{
/* 1/2 요청 126: 제작 랭크 구간별 새 제작법 — 생산 랭크(최대 100)가 20을 넘어도 새로 열리는 게 없던 것.
   랭크 30·45·60·80·100마다 그 구간 장비의 '명장' 제작법이 열린다(재료 두 배 + 용사의 혼, 희귀 이상 보장, 옵션 하나 더, 능력치 +20%) */
const MXB=[[30,8],[45,10],[60,12],[80,14],[100,15]];
try{for(const [rk,t] of MXB){for(const [pre,c] of [['xs','w'],['xw','w'],['xt','w'],['xl','w'],['xd','w'],['xa','a'],['xh','a'],['xg','a'],['xb','a'],['xsh','a'],['xr','e'],['xn','e'],['xbr','e']]){
  const bk=pre+t,b=B[bk],r0=RC.find(x=>x.o===bk);if(!b||!r0)continue;const k='m'+bk,m={};for(const [mk,q] of Object.entries(r0.m))m[mk]=Math.max(1,q*2);m.bsoul=(m.bsoul||0)+1;
  const f=1.2,nb=Object.assign({},b,{n:'명장 '+b.n,art:b.art||bk,mg:1});for(const st of ['atk','hp','def'])if(b[st])nb[st]=Math.round(b[st]*f);B[k]=nb;
  RC.push({o:k,c,r:rk,fl:r0.fl,m,mg:1})}}}catch(e){console.error(e)}

try{window.claude?.hot?.ready?window.claude.hot.ready(d=>{try{start(d)}catch(e){diagErr('시작 오류: '+e.message);console.error(e)}}):start(window.claude?.hot?.data??{})}catch(e){diagErr('시작 오류: '+e.message);console.error(e)}};

/* ---------- 대화·퀘스트·외형 ---------- */
function openNpc(n){TALK=n;openP('npc');sfx('click')}
function rwText(rw){return Object.entries(rw).map(([k,v])=>k==='gold'?`${fmt(v)}골드`:k==='exp'?`경험치 ${fmt(v)}`:`${CON[k]?CON[k][0]:MAT[k][0]} ${v}`).join(', ')}
function qCard(q,mode){const ok=qOk(q);return`<div class="card qc"><div class="row"><b class="sp">${esc(q.t)}</b>${q.npc==='runa'?'<span class="chip">이야기</span>':''}</div><p>${esc(q.d)}</p>${mode!=='offer'?`<div class="qprog ${ok?'ok':''}">${esc(qDesc(q))}</div>`:''}<div class="muted">보상: ${rwText(q.rw)}</div>
 ${mode==='offer'?`<div class="btns"><button class="btn w" data-a="qacc" data-q="${q.id}">수락하기</button></div>`:mode==='active'?`<div class="btns"><button class="btn" data-a="qdone" data-q="${q.id}" ${ok?'':'disabled'}>${ok?'완료하기':'아직이에요'}</button></div>`:''}</div>`}
function pNpc(){const n=TALK;if(!n)return'';let h=`<div class="npcbox"><canvas id="pv" width="200" height="200"></canvas><div class="say"><b>${esc(n.n)}</b><p>${esc(n.hi)}</p></div></div>`;if(n.k==='hof')return h+pHof();
 if(n.k==='kael'){const b=S.bounty;if(!b)h+=`<div class="card qc"><b>현상금 의뢰</b><p>요즘 ${esc(ZONES[ZONES[S.zone].dun?0:S.zone].n)} 쪽 몬스터가 많아. 정리해 주면 보상하지.</p><div class="btns"><button class="btn w" data-a="bounty">의뢰 받기</button></div></div>`;
  else h+=`<div class="card qc"><b>현상금: ${esc(MOBS[b.mob].n)}</b><p>${esc(ZONES[b.zone].n)}에서 ${esc(MOBS[b.mob].n)}를 처치해 줘.</p><div class="qprog ${b.p>=b.n?'ok':''}">${b.p}/${b.n}</div><div class="muted">보상: ${fmt(b.gold)}골드, 경험치 ${fmt(b.exp)}</div><div class="btns"><button class="btn" data-a="bountyDone" ${b.p>=b.n?'':'disabled'}>${b.p>=b.n?'보상 받기':'아직이에요'}</button></div></div>`}
 else{const a=qActive(n.k),v=qAvail(n.k);if(a)h+=qCard(a,'active');else if(v)h+=qCard(v,'offer');else{const nx=QS.find(q=>q.npc===n.k&&!S.qd[q.id]);h+=`<div class="card empty-n">${nx&&nx.lv?`Lv ${nx.lv}이 되면 다시 와 주세요. 부탁할 일이 있어요.`:'지금은 부탁할 일이 없어요. 고마워요!'}</div>`}}
 h+=ptjCard(n);
 const sv={dorna:`<button class="btn o" data-a="gopan" data-k="shop">상점</button><button class="btn o" data-a="gopan" data-k="craft" data-t="w">공방 열기</button><button class="btn o" data-a="gopan" data-k="enh">강화하기</button>`,miru:`<button class="btn o" data-a="gopan" data-k="shop">상점</button><button class="btn o" data-a="gopan" data-k="craft" data-t="p">연금술 하기</button>`,runa:`<button class="btn o" data-a="gopan" data-k="zone">다른 지역으로</button>`,kael:`<button class="btn o" data-a="gopan" data-k="quest">퀘스트 목록</button>`}[n.k];
 return h+`<div class="btns">${sv}</div>`}
function pQuest(){const act=Object.keys(S.qa).map(id=>QN[id]).filter(Boolean);let h=act.length?act.map(q=>`<div class="card qc"><div class="row"><b class="sp">${esc(q.t)}</b><span class="muted">${esc(NPCN[q.npc].n)}</span></div><div class="qprog ${qOk(q)?'ok':''}">${esc(qDesc(q))}</div>${qOk(q)?'<div class="muted">마을로 돌아가 완료하세요</div>':''}<button class="btn o" style="margin-top:6px" data-a="qgo" data-k="${q.id}">길찾기</button></div>`).join(''):'<div class="card empty-n">진행 중인 퀘스트가 없어요. 마을 사람 머리 위 ! 표시를 찾아 보세요.</div>';
 if(S.bounty)h+=`<div class="card qc"><b>현상금: ${esc(MOBS[S.bounty.mob].n)}</b><div class="qprog ${S.bounty.p>=S.bounty.n?'ok':''}">${S.bounty.p}/${S.bounty.n}</div></div>`;
 const done=QS.filter(q=>S.qd[q.id]).length;return h+`<p class="muted">완료한 퀘스트 ${done}/${QS.length}. 마을은 던전이 아닌 지역 가운데에 있어요.</p>`}
function pLook(){const L=S.look,sw=(k,arr)=>arr.map((c,i)=>`<button class="swt ${L[k]===i?'on':''}" style="background:${c}" data-a="look" data-k="${k}" data-v="${i}" aria-label="${i+1}번"></button>`).join('');
 return`<div class="stage lookst"><canvas id="pv" width="300" height="240"></canvas></div><div class="card"><h3>${ART.ok?'캐릭터':'머리 모양'}</h3><div class="btns">${hsNames().map((n,i)=>`<button class="tog ${L.hs===i?'on':''}" data-a="look" data-k="hs" data-v="${i}">${n}</button>`).join('')}</div>
 ${ART.ok?`<h3>머리색</h3><div class="sws">${HCOL.map(([n,c],i)=>`<button class="swt ${(L.hc|0)===i?'on':''}" style="background:${c||'linear-gradient(135deg,#fff 45%,#d33 50%,#fff 55%)'}" data-a="look" data-k="hc" data-v="${i}" aria-label="${n}" title="${n}"></button>`).join('')}</div><p class="muted">머리색은 걷기·공격·뒷모습까지 모든 자세에 적용돼요. 갑옷을 입으면 천옷, 가죽, 판금 차림으로 바뀌어요.</p></div>`:`<h3>머리색</h3><div class="sws">${sw('hair',HAIRS)}</div><h3>눈 색</h3><div class="sws">${sw('eye',LOOK.eye)}</div><h3>피부색</h3><div class="sws">${sw('skin',LOOK.skin)}</div><h3>기본 옷 색</h3><div class="sws">${sw('cloth',LOOK.cloth)}</div><p class="muted">갑옷을 입으면 갑옷 모양과 색으로 바뀌어요. 바꾼 외형은 바로 저장돼요.</p></div>`}`}
const ARTNM=['검은 머리 소년','은발 긴 머리','분홍 양갈래','주황 삐침 머리','갈색 옆묶음'];function hsNames(){return ART.ok?ARTNM:LOOK.hs}
function refreshLookUI(){const e=$('hss');if(e)[...e.children].forEach((b,i)=>b.textContent=hsNames()[i]);if($('ipv'))$('ipv').hidden=!ART.ok;if(PAN==='look')openP('look')}
function drawPreview(id,lk,isP){const el=$(id);if(!el)return;const g=el.getContext('2d');if(!g||!g.arc)return;const main=cx;cx=g;try{const w=el.width,h=el.height;cx.setTransform(1,0,0,1,0,0);const bg=cx.createLinearGradient(0,0,0,h);bg.addColorStop(0,'#bfe3ff');bg.addColorStop(1,'#a6dc8a');cx.fillStyle=bg;cx.fillRect(0,0,w,h);ell(w/2,h*.86,w*.32,h*.07,'rgba(40,70,40,.22)');
 if(!(ART.ok&&artPreview(lk,w,h,isP,lk.npcK))){cx.translate(w/2,h*.86);const s=h/80;cx.scale(s,s);const bob=Math.sin(now*2.5)*.8;drawChibi(Object.assign({},lk,{x:0,y:0,f:1,back:false,bob,mv:false,walk:0,ph:0,wep:isP?()=>drawWeapon(0,bob):null}))}}finally{cx=main}}

function asPanel(){let h=`<div class="card"><h3>기술 슬롯</h3><p class="muted" style="margin:0 0 6px">기술을 연습하면 랭크가 오르고, 랭크가 오를 때마다 체력과 공격력이 늘어요. 번호를 눌러 공격 버튼 옆 슬롯 1~3에 끼워요.</p>`;
 for(const k of ASK){const a=AS[k],ok=asLearned(k),o=S.as[k]||{r:1,x:0};const at=S.slots.indexOf(k);
  h+=`<div class="skc"><b>${a.n} <span class="muted">${SKN[a.t].n}${a.w?' · '+WN[a.w]:''}${a.b?' · 기본 기술':''}</span></b><span class="rk">${ok?'랭크 '+o.r:'잠김'}</span>${ok?`<div class="bar"><i style="width:${o.r>=10?100:o.x/asNeed(o.r)*100}%"></i></div>`:''}<div class="muted">${a.d} · 재사용 ${asCd(k).toFixed(1)}초${ok?'':` · ${SKN[a.t].n} 랭크 ${a.r}에 배움`}</div>${ok&&!a.b?`<div class="btns" style="margin:4px 0 0">${[0,1,2,3,4].map(i=>`<button class="btn ${at===i?'w':'o'}" data-a="slot" data-k="${k}" data-i="${i}">슬롯 ${i+1}</button>`).join('')}</div>`:''}</div>`}
 h+=`</div><div class="card"><h3>숨은 칭호</h3>${HT.map(x=>S.hid[x.k]?`<div class="skc"><b>${x.n}</b><div class="muted">${x.d}</div></div>`:`<div class="skc"><b>???</b><div class="muted">${x.h}</div></div>`).join('')}</div>`;
 const c=Math.max(...SK.filter(s=>s.c==='전투').map(s=>S.sk[s.k].r));
 h+=`<div class="card"><h3>성장 시너지</h3><dl class="stl"><dt>전투 → 제작</dt><dd>제작 판정 랭크 +${Math.floor(c/4)}</dd><dt>내가 만든 무기</dt><dd>${selfMade(S.eq.weapon)?'공격력 +'+S.sk.wsmith.r+'%':'착용 안 함'}</dd><dt>내가 만든 방어구</dt><dd>${['head','body','hands','feet'].filter(k=>selfMade(S.eq[k])).length}개 · 방어력 +${(['head','body','hands','feet'].filter(k=>selfMade(S.eq[k])).length*S.sk.asmith.r*.5).toFixed(1)}%</dd><dt>기본 칭호</dt><dd>${esc(titleBase())}</dd></dl></div>`;return h}
if(window.__DBG)window.__DBG({get S(){return S},get P(){return P},artPlayer,setCx:c=>{const o=cx;cx=c;return o},get ART(){return ART},set now(v){now=v},castAS,wtype});

/* 빈 착용 칸 회색 실루엣 */
const SIL={weapon:'<path d="M33 4l4 3-2 22h-6l-2-22z"/><path d="M22 29h20v4H22z"/><path d="M30 33h4v11h-4z"/><circle cx="32" cy="47" r="3"/>',
 head:'<path d="M12 36c0-12 9-22 20-22s20 10 20 22v4H12z"/><path d="M10 40h44v5H10z"/><path d="M30 8h4v7h-4z"/><path d="M22 40h20l-2 8H24z" opacity=".55"/>',
 body:'<path d="M20 10l-10 6 4 12 6-3v27h24V25l6 3 4-12-10-6c-2 4-6 6-12 6s-10-2-12-6z"/><path d="M26 28h12v3H26zM26 35h12v3H26z" opacity=".45"/>',
 hands:'<path d="M20 54V36l-6-9 4-3 6 7V12a3 3 0 0 1 6 0v14V9a3 3 0 0 1 6 0v17V11a3 3 0 0 1 6 0v16l3-5a3 3 0 0 1 5 3l-6 15v14z"/><path d="M20 46h24v4H20z" opacity=".45"/>',
 feet:'<path d="M18 8h14v26l16 6c4 1 6 4 6 8v6H14V12z"/><path d="M14 48h40v6H14z" opacity=".45"/>',
 tool:'<path d="M34 6l18 10-6 8-18-10z"/><path d="M36 18l5 3-17 31-6-3z"/>',
 ring:'<circle cx="32" cy="38" r="15" fill="none" stroke="currentColor" stroke-width="6"/><path d="M24 14h16l-4 9h-8z"/><path d="M28 10h8l4 4H24z" opacity=".6"/>',
 neck:'<path d="M14 8c0 16 8 24 18 24s18-8 18-24" fill="none" stroke="currentColor" stroke-width="4"/><path d="M32 32l9 9-9 13-9-13z"/>'};
function slotSil(k){const p=SIL[k];return p?`<svg class="sil" viewBox="0 0 64 64" fill="currentColor" aria-hidden="true">${p}</svg>`:''}

/* ================= 가방에서 쉽게 팔기 · 아이템 잠금 =================
   - 아이템 정보에서 잠금/풀기: 잠긴 아이템은 판매·분해·일괄 분해·장터 등록에서 빠진다.
   - 가방의 '골라서 팔기': 눌러서 여러 개 고르고, 등급별·약한 장비 한 번에 고르기, 합계 골드를 보고 한 번 더 확인한 뒤 판다.
   - 착용 중인 장비는 가방에 없으니 고를 수 없다. */
let BSM=null;/* {pk:Set, cf:false} */
(function(){const st=document.createElement('style');st.textContent=`.it .lk{position:absolute;left:2px;top:2px;font-size:12px;font-style:normal;filter:drop-shadow(0 1px 1px #000)}.it .pk{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-style:normal;font-size:26px;color:#fff;background:rgba(40,160,90,.45);border-radius:inherit;text-shadow:0 1px 2px #000}.it.lkd{opacity:.45}.bsbar{position:sticky;bottom:0;z-index:2;background:linear-gradient(#3a2a1ccc,#2a1c12f2);border:1px solid #c9a040;border-radius:12px;padding:8px;margin-top:8px}.bsbar b{color:#ffe08a}`;document.head.appendChild(st)})();
{const _ib=itBtn;itBtn=function(it,o={}){let h=_ib(it,o);if(it.lk)h=h.replace('</button>','<i class="lk">🔒</i></button>');if(BSM&&o.a==='bpick'){if(it.lk)h=h.replace('class="it','class="it lkd');if(BSM.pk.has(it.id))h=h.replace('</button>','<i class="pk">✓</i></button>')}return h}}
{const _ic=itCard;itCard=function(it,eq){let h=_ic(it,eq);const lb=`<button class="btn o" data-a="lock" data-id="${it.id}">${it.lk?'🔓 잠금 풀기':'🔒 잠금'}</button>`;
 if(it.lk)h=h.replace(/data-a="salv"/,'data-a="salv" disabled').replace(/data-a="sell"/,'data-a="sell" disabled');
 const i=h.lastIndexOf('</div></div>');return i>0?h.slice(0,i)+lb+h.slice(i):h+lb}}
function bsTotal(){let g=0,n=0,en=0,hi=0;for(const it of S.bag)if(BSM&&BSM.pk.has(it.id)&&!it.lk){g+=sellP(it);n++;if(it.e>0)en++;if(it.g>=2)hi++}return{g,n,en,hi}}
{const _pb=pBag;pBag=function(){if(!(BSM&&TAB.bag==='eq'))return _pb().replace('data-a="bulk">','data-a="bulk">').replace(/(<button class="btn o" data-a="bulk">[^<]*<\/button>)/,'<span class="btns" style="margin:0">$1<button class="btn r" data-a="bsel">골라서 팔기</button></span>');
 const T=bsTotal();let h=tabs('bag',[['eq','장비'],['mat','재료'],['con','소모품']]);
 if(BSM.cf){h+=`<div class="card"><h3>정말 팔까요?</h3><p>장비 <b>${T.n}개</b>를 <b style="color:#ffe08a">${fmt(T.g)}골드</b>에 팔아요.</p>${T.en?`<p class="muted">강화한 장비가 ${T.en}개 들어 있어요.</p>`:''}${T.hi?`<p class="muted">희귀 등급 이상이 ${T.hi}개 들어 있어요.</p>`:''}<p class="muted">판 장비는 되돌릴 수 없어요.</p><div class="btns"><button class="btn r" data-a="bsok">${T.n}개 판매 확정</button><button class="btn o" data-a="bsback">다시 고르기</button></div></div>`;return h}
 const gb=GR.map((g,i)=>i<=3?`<button class="btn o" data-a="bsg" data-v="${i}" style="color:${g.c}">${g.n} 모두</button>`:'').join('');
 h+=`<div class="card"><div class="row"><h3 class="sp">골라서 팔기</h3><button class="btn o" data-a="bsx">끝내기</button></div><p class="muted" style="margin:2px 0 6px">팔 장비를 눌러 고르세요. 🔒 잠긴 장비는 고를 수 없어요.</p><div class="btns">${gb}<button class="btn o" data-a="bsweak">지금보다 약한 것 모두</button><button class="btn o" data-a="bsnone">모두 해제</button></div>
 ${S.bag.length?`<div class="grid">${S.bag.map(it=>itBtn(it,{a:'bpick'})).join('')}</div>`:'<div class="empty-n">가방이 비었어요.</div>'}
 <div class="bsbar"><div class="row"><span class="sp">${T.n}개 선택 · 합계 <b>${fmt(T.g)}골드</b></span><button class="btn r" data-a="bsdo" ${T.n?'':'disabled'}>판매</button></div></div></div>`;return h}}
$('pB').addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;const a=b.dataset.a,id=b.dataset.id!=null?+b.dataset.id:null;let hit=true;
 switch(a){
 case'lock':{const f=findIt(id);if(f){f.it.lk=!f.it.lk;toast(f.it.lk?'잠갔어요. 판매·분해에서 빠져요':'잠금을 풀었어요')}break}
 case'bsel':BSM={pk:new Set(),cf:false};sel=null;break;
 case'csel':{const k=b.dataset.k;CSEL=CSEL===k?null:k;break}
 case'bsx':BSM=null;break;
 case'bpick':{if(!BSM)break;const it=S.bag.find(x=>x.id===id);if(!it)break;if(it.lk){toast('잠긴 장비예요. 아이템 정보에서 잠금을 풀 수 있어요');break}BSM.pk.has(id)?BSM.pk.delete(id):BSM.pk.add(id);break}
 case'bsg':{if(!BSM)break;const g=+b.dataset.v;for(const it of S.bag)if(it.g===g&&!it.lk)BSM.pk.add(it.id);break}
 case'bsweak':{if(!BSM)break;for(const it of S.bag)if(!it.lk&&powerWith(it)<=ST.power)BSM.pk.add(it.id);break}
 case'bsnone':if(BSM)BSM.pk.clear();break;
 case'bsdo':if(BSM&&bsTotal().n)BSM.cf=true;break;
 case'bsback':if(BSM)BSM.cf=false;break;
 case'bsok':{if(!BSM)break;const T=bsTotal();S.bag=S.bag.filter(it=>!(BSM.pk.has(it.id)&&!it.lk));S.gold+=T.g;BSM=null;sel=null;toast(`${T.n}개 팔고 ${fmt(T.g)}골드 받았어요`,'#ffe08a');sfx('loot',{gap:0});break}
 default:hit=false}
 if(hit){save();renderP();hud()}});
/* 잠긴 장비는 일괄 분해·장터 등록에서 빠진다 */
{const _oP=openP;openP=function(k){if(k!=='bag')BSM=null;return _oP(k)}}

/* ================= 업적 칭호: 차례로 얻고, 하나를 골라 달면 그 칭호의 혜택이 붙는다 =================
   - 얻은 칭호 하나마다 공격력 +0.5% (수집 보너스)
   - 고른 칭호는 캐릭터 이름 위에 표시 */
const TTL=[
 ['kill','사냥',[[100,'풋내기 사냥꾼',{atk:2}],[1000,'숙련 사냥꾼',{atk:4,crit:1}],[5000,'몬스터 학살자',{atk:7,crit:2}],[20000,'전장의 군주',{atk:12,cdmg:10}]],()=>S.total||0,'몬스터 처치'],
 ['boss','보스',[[3,'보스 사냥꾼',{cdmg:5}],[15,'용맹한 도전자',{cdmg:10,def:3}],[50,'보스 토벌대장',{cdmg:18,hp:5}],[150,'전설의 토벌자',{cdmg:30,hp:10}]],()=>S.bosses||0,'보스 처치'],
 ['floor','탑',[[5,'탑의 새내기',{mspd:3}],[10,'십층 정복자',{mspd:5,exp:3}],[30,'삼십층 등반가',{exp:6,hp:4}],[60,'높은 탑의 영웅',{exp:10,hp:8}],[101,'별의 정점',{atk:5,hp:5,def:5,exp:5}]],()=>typeof maxFloor==='function'?maxFloor():1,'층 돌파'],
 ['craft','제작',[[10,'견습 장인',{craft:1}],[50,'공방 장인',{craft:2}],[200,'명장',{craft:3}],[600,'전설의 대장장이',{craft:5}]],()=>Math.max(S.crafted||0,(S.cnt&&S.cnt.craft)||0),'장비·물건 제작'],
 ['allp','완벽',[[1,'첫 완벽한 작품',{craft:1}],[10,'흠 없는 손',{craft:2,crit:1}],[50,'완벽주의 장인',{craft:4,atk:3}]],()=>S.allp||0,'올 퍼펙트 제작'],
 ['legend','전설',[[1,'전설을 빚은 손',{craft:2,atk:3}],[5,'다섯 전설의 주인',{craft:3,atk:6}]],()=>S.leg||0,'전설 등급 제작'],
 ['enh','강화',[[20,'강화 입문자',{enh:1}],[100,'강화 장인',{enh:2}],[400,'별빛 강화사',{enh:3}]],()=>(S.cnt&&S.cnt.enh)||0,'강화 시도'],
 ['maxe','한계',[[10,'+10의 벽을 넘은 자',{atk:3,enh:1}],[15,'극한의 강화',{atk:5,enh:2}],[20,'별빛의 끝',{atk:10,enh:3}]],()=>{let m=0;for(const it of[...Object.values(S.eq||{}),...(S.bag||[])])if(it&&it.e>m)m=it.e;return m},'가장 높은 강화 단계'],
 ['gather','채집',[[50,'채집꾼',{gold:5}],[300,'숙련 채집꾼',{gold:10}],[1500,'대지의 벗',{gold:15,hp:5}]],()=>S.gat||0,'채집'],
 ['lv','성장',[[50,'성장하는 모험가',{hp:3}],[200,'노련한 모험가',{hp:6,def:3}],[500,'전설의 모험가',{hp:10,def:6}],[1000,'천 레벨의 별',{atk:8,hp:8,def:8,exp:8}]],()=>S.lv||1,'레벨']];
const TTLN={atk:'공격력',hp:'체력',def:'방어력',crit:'치명타',cdmg:'치명 피해',mspd:'이동속도',exp:'경험치',gold:'골드',craft:'제작 랭크',enh:'강화 확률'};
const TTLU={atk:'%',hp:'%',def:'%',crit:'%',cdmg:'%',mspd:'%',exp:'%',gold:'%',craft:'',enh:'%p'};
function ttlAll(){const out=[];for(const [k,g,L,fn,lab] of TTL)L.forEach(([need,n,b],i)=>out.push({id:k+i,k,g,need,n,b,i,fn,lab}));return out}
const TTLA=ttlAll(),TTLI=Object.fromEntries(TTLA.map(t=>[t.id,t]));
function ttlHas(id){return !!(S.ttls&&S.ttls[id])}
function ttlCur(){return S&&S.ttl&&ttlHas(S.ttl)?TTLI[S.ttl]:null}
function ttlBuff(k){const t=ttlCur();return t&&t.b[k]||0}
function ttlCount(){return S&&S.ttls?Object.keys(S.ttls).length:0}
function ttlCheck(){if(!S)return;S.ttls=S.ttls||{};let got=null;for(const t of TTLA){if(S.ttls[t.id])continue;const prev=t.i?t.k+(t.i-1):null;if(prev&&!S.ttls[prev])continue;if(t.fn()>=t.need){S.ttls[t.id]=Date.now();got=t;if(!S.ttl)S.ttl=t.id}}
 if(got){toast(`새 칭호: 「${got.n}」 · ${bText(got.b)}`,'#ffd86b');sfx('rank');recompute();save()}}
function bText(b){return Object.entries(b).map(([k,v])=>`${TTLN[k]} +${v}${TTLU[k]}`).join(', ')}
{const _ex=extraStats;extraStats=function(st){_ex(st);if(!S)return;const t=ttlCur();const b=t?t.b:{};st.atkP+=(b.atk||0)+ttlCount()*.5;st.hpP+=b.hp||0;st.defP+=b.def||0;st.crit+=b.crit||0;st.cdmg+=b.cdmg||0;st.mspd+=b.mspd||0;st.expP+=b.exp||0}}
{const _cr=craftRk;craftRk=function(k){return _cr(k)+ttlBuff('craft')}}
{const _eb=townEnB;townEnB=function(it){return _eb(it)+ttlBuff('enh')}}
{const _tg=trGold;trGold=function(z){return _tg(z)*(1+ttlBuff('gold')/100)}}
{const _fc=finishCraft;finishCraft=function(){_fc();const R=MG&&MG.res;if(R&&R.it&&R.it.g===4){S.leg=(S.leg||0)+1}ttlCheck()}}
let TTLT=0;{const _up=update;update=function(dt){_up(dt);TTLT-=dt;if(TTLT<=0){TTLT=1;ttlCheck()}}}
/* 성장·칭호 창 맨 위: 단 칭호, 칭호 목록(얻음/잠김, 조건, 혜택, 진행도) */
{const _ps=pSkill;pSkill=function(){ttlCheck();const c=ttlCur();let h=`<div class="card"><div class="row"><div class="sp"><div class="muted">달고 있는 칭호</div><div class="title" style="color:#ffd86b">${c?'「'+esc(c.n)+'」':'없음'}</div><div class="muted">${c?esc(bText(c.b)):'칭호를 얻으면 골라서 달 수 있어요'}</div></div></div><p class="muted" style="margin:6px 0 0">얻은 칭호 ${ttlCount()}/${TTLA.length} · 수집 보너스 공격력 +${(ttlCount()*.5).toFixed(1)}%</p>
  <div class="btns" style="margin-top:6px"><button class="btn o" data-a="ttlv">${TTLOPEN?'칭호 목록 접기':'칭호 목록 보기'}</button></div></div>`;
 if(TTLOPEN){for(const [k,g,L,fn,lab] of TTL){const v=fn();h+=`<div class="card"><h3>${g} <span class="muted" style="font-weight:400">· ${lab} ${fmt(v)}</span></h3>`;
  L.forEach(([need,n,b],i)=>{const id=k+i,has=ttlHas(id),on=S.ttl===id,open=i===0||ttlHas(k+(i-1));const pct=Math.min(100,Math.floor(v/need*100));
   h+=`<div class="row" style="padding:6px 0;border-top:1px solid rgba(201,160,64,.25);opacity:${has?1:.62}"><div class="sp"><b style="color:${has?'#ffd86b':'#cdb894'}">${has?'':'🔒 '}${esc(n)}</b><div class="muted">${lab} ${fmt(need)} · ${esc(bText(b))}</div>${!has&&open?`<div class="qprog" style="margin-top:3px">${fmt(Math.min(v,need))}/${fmt(need)} (${pct}%)</div>`:''}</div>${has?`<button class="btn ${on?'w':'o'}" data-a="ttlset" data-k="${id}" ${on?'disabled':''}>${on?'달고 있음':'달기'}</button>`:''}</div>`});h+=`</div>`}}
 return h+_ps()}}
let TTLOPEN=false;
$('pB').addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;const a=b.dataset.a;if(a==='ttlv'){TTLOPEN=!TTLOPEN;renderP()}else if(a==='ttlset'){const id=b.dataset.k;if(ttlHas(id)){S.ttl=id;recompute();save();toast(`「${TTLI[id].n}」 칭호를 달았어요`,'#ffd86b');renderP();hud()}}});

/* ================= 시작 화면 메뉴: 이어하기 · 새로 시작 · 캐릭터 · 설정 · 게임 소개 · 친구와 함께(준비 중) ================= */
const GVER=11;
function introPanes(){if(introPanes.done)return;introPanes.done=1;const pane=$('iPane');if(!pane)return;const has=typeof hasSave!=='undefined'&&hasSave;
 const show=(h)=>{pane.innerHTML=h;pane.hidden=false;sfx('click')};
 if(has){$('iNew').hidden=true;$('iNewB').hidden=false;const old=(S.ver||0)<GVER;$('iTx').textContent=`${S.name} · Lv ${S.lv} · ${titleOf()}${old?' · 새 버전이 나왔어요':''}`;if(old)$('iTx').insertAdjacentHTML('afterend','<p style="color:#ffd27a;font-size:12.5px;margin:-6px 0 10px">예전 저장으로 이어해도 되고, 새로 시작해서 처음부터 해 봐도 좋아요.</p>')}
 else{$('iNewB').hidden=true;$('iChar').hidden=true}
 $('iGo').addEventListener('click',()=>{S.ver=GVER;save()});
 const hz=$('hairs');if(hz){hz.innerHTML=HCOL.map(([n,c],i)=>`<button style="background:${c||'linear-gradient(135deg,#fff 45%,#d33 50%,#fff 55%)'}" data-hc="${i}" class="${(S.look.hc|0)===i?'on':''}" aria-label="머리색 ${n}" title="${n}"></button>`).join('');
  hz.addEventListener('click',e=>{const b=e.target.closest('[data-hc]');if(!b)return;e.stopImmediatePropagation();const i=+b.dataset.hc;S.look.hc=i;if(i>0)S.look.hair=i%HAIRS.length;[...hz.children].forEach(x=>x.classList.toggle('on',x===b));save()},true)}
 $('iNewB').onclick=()=>show(`<h4>새로 시작할까요?</h4>지금 캐릭터(${esc(S.name)} · Lv ${S.lv})와 가방·장비·진행 상황이 모두 지워지고 처음부터 시작해요. 되돌릴 수 없어요.<div class="btns"><button class="dz" id="iWipe">지우고 새로 시작</button><button id="iCan">취소</button></div>`);
 pane.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;
  if(t.id==='iWipe'){try{localStorage.removeItem(KEY)}catch(_){}location.reload()}
  else if(t.id==='iCan'){pane.hidden=true}
  else if(t.dataset.snd!=null){SND.mode=+t.dataset.snd;S.snd=SND.mode;applySnd();save();$('iSet').click()}
  else if(t.dataset.shk!=null){S.noShake=t.dataset.shk==='1';save();$('iSet').click()}});
 $('iChar').onclick=()=>{const n=$('iNew');n.hidden=!n.hidden;pane.hidden=true;$('nmIn').value=S.name;$('nmIn').oninput=()=>{const v=$('nmIn').value.trim().slice(0,8);if(v){S.name=v;save()}}};
 $('iSet').onclick=()=>show(`<h4>소리</h4><div class="btns">${['모두 켜기','효과음만','끄기'].map((n,i)=>`<button data-snd="${i}" class="${(SND.mode|0)===i?'on':''}">${n}</button>`).join('')}</div><h4>화면 흔들림</h4><div class="btns"><button data-shk="0" class="${S.noShake?'':'on'}">켜기</button><button data-shk="1" class="${S.noShake?'on':''}">끄기</button></div><p style="margin:8px 0 0;color:#cfae72">배경음은 기본보다 30% 작게 나와요.</p>`);
 $('iAbout').onclick=()=>show(`<h4>101층의 탑</h4>시작의 마을(1층)부터 101층까지 올라가는 모험이에요. 층마다 마을의 특색과 혜택, 몬스터의 특색이 달라요.
<h4>층 오르기</h4>마을의 던전 입구로 들어가 방들을 지나 가장 안쪽 보스방의 층 보스를 쓰러뜨리면 다음 층 문이 열려요. 내려가는 건 언제든 할 수 있어요.
<h4>던전</h4>정예 방, 함정 방, 중간 보스, 보물 방, 열쇠로 여는 문이 있어요. 미니맵을 누르면 전체 지도가 열리고, 가 본 야영지로 순간이동할 수 있어요.
<h4>성장</h4>직업을 고르지 않아요. 레벨이 오르면 스킬 포인트로 공격 스킬과 패시브(전투·제작·생활)를 배워요. 많이 쓴 기술은 숙련 랭크도 올라요.
<h4>제작과 강화</h4>재료를 모아 망치질로 무기와 갑옷을 만들고, 강화석으로 +20까지 강화해요. 장비는 일반·고급·희귀·걸작·전설 다섯 등급이에요.
<h4>필드 보스</h4>필드의 둥지에 정해진 시간마다 필드 보스가 나와요. 지도에서 남은 시간을 볼 수 있어요.`);
 $('iCoop').onclick=()=>show(`<h4>친구와 함께 (준비 중)</h4>친구를 초대해 보스와 사냥 던전을 같이 도는 기능을 준비하고 있어요. 계정과 서버가 생기면 열려요.`);
}
/* ================= 제작 연출 더하기: 등급 빛기둥 · 대성공/전설 문구 · 실패 연기 · 완벽한 망치질 표시 ================= */
STG.pil=0;STG.pilC='#fff';STG.ban='';STG.banT=0;STG.banC='#fff';STG.pf=[];
{const _fc2=finishCraft;finishCraft=function(){_fc2();const R=MG&&MG.res;if(!R)return;const it=R.it;
 if(it){const g=it.g;STG.pil=g>=2?1.8+g*.4:0;STG.pilC=GR[g].c;STG.ban=it.jp?'대박 작품!':g>=4?'전설 탄생!':g>=3?'걸작 완성!':R.ratio>=1?'대성공!':g>=2?'희귀 등급!':R.ratio<.34?'아쉬워요…':'완성!';STG.banC=g>=4?'#ffcf5a':g>=3?'#d9a6ff':R.ratio>=1?'#fff3a0':R.ratio<.34?'#bbb':'#ffffff';STG.banT=2.4;if(R.ratio<.34){STG.smoke=Math.max(STG.smoke||0,1.6);for(let i=0;i<14;i++)STG.ps.push({x:rand(240,360),y:rand(170,210),vx:rand(-30,30),vy:-rand(30,70),t:0,l:rand(1.2,2),c:'rgba(120,120,130,.55)',r:rand(8,14),g:-8,k:'steam'})}}
 else{STG.ban='완성!';STG.banC='#fff3a0';STG.banT=1.8}}}
{const _st=stgTick;stgTick=function(dt){_st(dt);const el=$('stg');if(!el)return;const g=el.getContext('2d');if(!g||!g.arc)return;const w=el.width,h=el.height;STG.pil=Math.max(0,STG.pil-dt*.5);STG.banT=Math.max(0,STG.banT-dt);
 if(STG.pil>0){g.save();g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='lighter';const a=Math.min(.8,STG.pil*.5);const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(.6,STG.pilC);gr.addColorStop(1,'#ffffff');g.globalAlpha=a;g.fillStyle=gr;const pw=60+30*Math.sin(STG.t*6);g.fillRect(w/2-pw/2,0,pw,h*.72);g.globalAlpha=a*.5;g.fillRect(w/2-pw,0,pw*2,h*.72);
  for(let i=0;i<3;i++)STG.ps.push({x:w/2+rand(-pw/2,pw/2),y:h*.7,vx:rand(-8,8),vy:-rand(120,260),t:0,l:rand(.5,1),c:pick([STG.pilC,'#fff']),r:rand(1.5,3),g:0,k:'dot'});g.restore()}
 if(STG.banT>0){const p=STG.banT,s=p>2.1?1+(p-2.1)*2:1;g.save();g.setTransform(1,0,0,1,0,0);g.globalAlpha=Math.min(1,p*1.5);g.translate(w/2,h*.2);g.scale(s,s);g.font='bold 40px "Do Hyeon", sans-serif';g.textAlign='center';g.textBaseline='middle';g.lineWidth=8;g.strokeStyle='rgba(30,15,5,.85)';g.strokeText(STG.ban,0,0);g.fillStyle=STG.banC;g.fillText(STG.ban,0,0);g.restore()}
 for(const t of STG.pf){t.t+=dt}STG.pf=STG.pf.filter(t=>t.t<.8);for(const t of STG.pf){g.save();g.setTransform(1,0,0,1,0,0);g.globalAlpha=1-t.t/.8;g.font='bold 24px "Do Hyeon", sans-serif';g.textAlign='center';g.lineWidth=5;g.strokeStyle='rgba(30,15,5,.85)';g.strokeText(t.s,t.x,t.y-t.t*40);g.fillStyle=t.c;g.fillText(t.s,t.x,t.y-t.t*40);g.restore()}}}
{const _sk=strike;strike=function(){const before=MG&&MG.sc?MG.sc.length:0;_sk();if(!MG||!MG.sc||MG.sc.length===before)return;const s=MG.sc[MG.sc.length-1];const st=$('stg'),w=st?st.width:600,h=st?st.height:300;
 STG.pf.push({s:['빗나감','좋아요','훌륭해요!','완벽!'][s],c:['#aaa','#bfe3ff','#ffe08a','#ffb35c'][s],x:w/2+rand(-60,60),y:h*.45,t:0});
 let c=0;for(let i=MG.sc.length-1;i>=0&&MG.sc[i]===3;i--)c++;if(c>=2)STG.pf.push({s:`연속 완벽 ×${c}`,c:'#ff9be0',x:w/2,y:h*.32,t:0})}}
/* 좋은 등급이 나오면 제작 숙련 경험치와 캐릭터 경험치를 더 준다 (희귀 ×1.5, 영웅 ×2.2, 전설 ×3.5) */
{const _fc3=finishCraft;finishCraft=function(){const r0=MG&&MG.r,o0=MG&&MG.o;_fc3();const R=MG&&MG.res;if(!R||!R.it||!r0)return;const g=R.it.g,b=B[o0];if(g<2||!b)return;
 const mul=[0,0,.5,1.2,2.5][g],sk=CAT[r0.c].sk,bx=Math.round((8+b.t*7+g*4)*mul),ex=Math.round(need(Math.min(S.lv,LVMAX-1))*[0,0,.03,.08,.2][g]);
 skXp(sk,bx);gainExp(ex);R.bx=bx;R.ex=ex;setTimeout(()=>toast(`${GR[g].n} 등급 보너스 · 제작 숙련 +${fmt(bx)} · 경험치 +${fmt(ex)}`,GR[g].c),300);save()}}


/* ================= 제작 목표: 다음에 무엇을 만들면 얼마나 강해지는지 =================
   (12월 30일 요청: 사냥 → 재료 → 제작 → 강화 순환이 이 게임의 핵심. 다음 목표가 늘 보이게) */
let CGM={};function craftGain(o){if(o in CGM)return CGM[o];const b=B[o];if(!b||b.s==='tool')return CGM[o]=0;const uid=S.uid;let it;try{it=mkItem(o,1,{c:1,v:1})}finally{S.uid=uid}const p0=calcStats().power,p1=powerWith(it);return CGM[o]=Math.round(p1-p0)}
function craftGoal(c){const recs=RC.filter(r=>r.c===c&&(!r.fl||maxFloor()>=r.fl)&&S.sk[CAT[r.c].sk].r>=r.r&&B[r.o]&&B[r.o].s!=='tool');let best=null;
 for(const r of recs){const g=craftGain(r.o);if(g<=0)continue;const miss=Object.entries(r.m).reduce((a,[k,n])=>a+Math.max(0,n-(S.mat[k]||0)),0);const sc=(canCraft(r)?1e6:0)-miss*50+g;if(!best||sc>best.sc)best={r,g,miss,sc}}return best}
{const _pc=pCraft;pCraft=function(){if(MG)return _pc();CGM={};let h=_pc();const c=TAB.craft;
 if(c==='w'||c==='a'){/* 레시피마다 전투력 변화 표시 */let from=0;for(const r of RC.filter(r=>r.c===c&&(!r.fl||maxFloor()>=r.fl))){const nm=`<b>${outName(r.o)}</b>`,i=h.indexOf(nm,from);if(i<0)continue;const g=craftGain(r.o);const chip=g>0?` <span class="chip up">전투력 +${fmt(g)}</span>`:'';h=h.slice(0,i+nm.length)+chip+h.slice(i+nm.length);from=i+nm.length+chip.length}
  const G=craftGoal(c);const at=h.indexOf('<div class="card rec">');
  if(G&&at>=0){const ok=canCraft(G.r);const card=`<div class="card goal"><div class="row"><div class="sp"><div class="muted">${ok?'지금 만들 수 있어요':'다음 제작 목표'}</div><b class="gname">${outName(G.r.o)}</b> <span class="chip up">전투력 +${fmt(G.g)}</span>${matChips(G.r.m)}</div>${ok?`<button class="btn w" data-a="craft" data-o="${G.r.o}">제작</button>`:''}</div></div>`;h=h.slice(0,at)+card+h.slice(at)}}
 return h}}
/* ================= 새 엔진(Phaser) 연결 =================
   바닥·벽·캐릭터·몬스터·소품은 Phaser가 그리고, 이 캔버스는 그 위에 효과·글자·조명·조이스틱만 그린다. */
function drawPlayerFX(){const x=PX(P.x,P.y),y=PY(P.x,P.y);let maxE=0;for(const [k] of SLOTS)if(S.eq[k])maxE=Math.max(maxE,S.eq[k].e);
 if(maxE>=10&&P.dead<=0){const gc=S.eq.weapon?GR[S.eq.weapon.g].c:'#ffd34a';cx.save();cx.globalCompositeOperation='lighter';cx.globalAlpha=.35+.15*Math.sin(now*4);cx.strokeStyle=gc;cx.lineWidth=3;cx.setLineDash([10,8]);cx.lineDashOffset=-now*30;cx.beginPath();cx.ellipse(x,y,26,10,0,0,Math.PI*2);cx.stroke();cx.setLineDash([]);if(maxE>=15)for(let i=0;i<5;i++){const a=now*2+i*1.256;nol(()=>circ(x+Math.cos(a)*24,y-24+Math.sin(a)*8-Math.sin(now*3+i)*6,2.2,'#fff'))}cx.restore()}
 if(P.slow>0){cx.globalAlpha=.6;cx.strokeStyle='#e8e2ff';cx.lineWidth=1;for(let i=0;i<6;i++){cx.beginPath();cx.moveTo(x,y-14);cx.lineTo(x+Math.cos(i)*18,y-14+Math.sin(i)*12);cx.stroke()}cx.globalAlpha=1}
 if(P.guard>0){cx.globalAlpha=.35+.15*Math.sin(now*20);nol(()=>ell(x,y-30,26,36,'#bfe0ff'));cx.globalAlpha=1}
 if(P.gather){const p=P.gather.t/P.gather.d;cx.strokeStyle='rgba(43,45,66,.5)';cx.lineWidth=7;cx.beginPath();cx.arc(x,y-72,11,0,Math.PI*2);cx.stroke();cx.strokeStyle='#8fe08a';cx.lineWidth=5;cx.beginPath();cx.arc(x,y-72,11,-Math.PI/2,-Math.PI/2+p*Math.PI*2);cx.stroke()}}
function renderWorldPH(W,H){const z=ZONES[S.zone];OL=null;
 let sx=0,sy=0;if(shake>0&&!S.noShake){const k=Math.min(1,shake*3)*5;sx=rand(-k,k);sy=rand(-k,k)}const ox=Math.round(W/2-cam.x+sx),oy=Math.round(H/2-cam.y+sy);
 cx.clearRect(0,0,W,H);cx.translate(ox,oy);
 const vx0=cam.x-W/2-90,vx1=cam.x+W/2+90,vy0=cam.y-H/2-60,vy1=cam.y+H/2+130;
 let wx0=1e9,wx1=-1e9,wy0=1e9,wy1=-1e9;for(const [a,b] of [[vx0,vy0],[vx1,vy0],[vx0,vy1],[vx1,vy1]]){const wx=(a/IA+b/IB)/2,wy=(b/IB-a/IA)/2;wx0=Math.min(wx0,wx);wx1=Math.max(wx1,wx);wy0=Math.min(wy0,wy);wy1=Math.max(wy1,wy)}
 Object.assign(LGV,{ox,oy,W,H,wx0,wx1,wy0,wy1,vx0,vx1,vy0,vy1});
 visDecor(wx0,wx1,wy0,wy1);cx.save();cx.transform(IA,IB,-IA,IB,0,0);
 if(P.tg&&!P.tg.dead&&P.dead<=0){cx.strokeStyle='rgba(255,220,80,.9)';cx.lineWidth=3;cx.setLineDash([8,6]);cx.lineDashOffset=-now*40;cx.beginPath();cx.arc(P.tg.x,P.tg.y,P.tg.r+10,0,Math.PI*2);cx.stroke();cx.setLineDash([])}
 for(const f of fx){const p=f.t/f.d;if(f.k==='trap')drawTrap(f,p);else if(f.k==='warn'){cx.fillStyle=f.ally?`rgba(255,210,80,${.15+p*.25})`:`rgba(255,70,70,${.12+p*.25})`;cx.beginPath();cx.arc(f.x,f.y,f.r,0,Math.PI*2);cx.fill();cx.strokeStyle=f.ally?'rgba(255,190,40,.9)':'rgba(255,60,60,.85)';cx.lineWidth=4;cx.beginPath();cx.arc(f.x,f.y,f.r*p,0,Math.PI*2);cx.stroke();cx.beginPath();cx.arc(f.x,f.y,f.r,0,Math.PI*2);cx.stroke()}
  else if(f.k==='line'){const m=f.m;cx.save();cx.translate(m.x,m.y);cx.rotate(f.a);cx.fillStyle=`rgba(255,60,60,${.12+p*.25})`;cx.fillRect(0,-m.r,240,m.r*2);cx.strokeStyle='rgba(255,60,60,.8)';cx.lineWidth=3;cx.strokeRect(0,-m.r,240*p,m.r*2);cx.restore()}
  else if(f.k==='spin'){cx.globalAlpha=1-p;cx.strokeStyle='#fff6c9';cx.lineWidth=18*(1-p)+3;cx.beginPath();cx.arc(f.x,f.y,f.r*(.4+.6*p),0,Math.PI*2);cx.stroke();cx.strokeStyle='#ffcf4a';cx.lineWidth=6;cx.beginPath();cx.arc(f.x,f.y,f.r*(.3+.7*p),p*12,p*12+4);cx.stroke();cx.globalAlpha=1}
  else if(f.k==='boom'){cx.globalAlpha=1-p;circ(f.x,f.y,f.r*(.5+.6*p),f.c);cx.globalAlpha=(1-p)*.8;circ(f.x,f.y,f.r*.4*(1-p),'#fff');cx.strokeStyle=f.c;cx.lineWidth=4*(1-p)+1;cx.beginPath();cx.arc(f.x,f.y,f.r*(.6+.9*p),0,Math.PI*2);cx.stroke();cx.globalAlpha=1}}
 if(nearNode&&P.dead<=0){cx.strokeStyle='rgba(255,255,255,.9)';cx.lineWidth=4;cx.setLineDash([10,8]);cx.beginPath();cx.arc(nearNode.x,nearNode.y,34,0,Math.PI*2);cx.stroke();cx.setLineDash([])}
 cx.restore();drawSeal();drawPlayerFX();
 for(const p of projs){const px=PX(p.x,p.y),py=PY(p.x,p.y);if(p.k==='arrow'){const a=Math.atan2((p.vx+p.vy)*IB,(p.vx-p.vy)*IA);cx.save();cx.translate(px,py-22);cx.rotate(a);rr(-12,-1.2,18,2.4,1,'#8a5a34');cx.fillStyle='#e9eef5';cx.beginPath();cx.moveTo(6,-3.5);cx.lineTo(12,0);cx.lineTo(6,3.5);cx.fill();cx.fillStyle='#ff8fb1';cx.fillRect(-13,-3,4,6);cx.restore()}else if(p.k==='wave'){const a=Math.atan2((p.vx+p.vy)*IB,(p.vx-p.vy)*IA),q=1-p.t/p.l;cx.save();cx.translate(px,py-24);cx.rotate(a);cx.globalCompositeOperation='lighter';cx.globalAlpha=.35+.5*q;cx.strokeStyle=p.c||'#bfe8ff';cx.lineWidth=14;cx.lineCap='round';cx.beginPath();cx.arc(-18,0,34,-1.05,1.05);cx.stroke();cx.globalAlpha=.9*q;cx.strokeStyle='#fff';cx.lineWidth=4;cx.beginPath();cx.arc(-18,0,34,-.95,.95);cx.stroke();cx.restore()}else{circ(px,py-28,10,'rgba(150,225,255,.45)');circ(px,py-28,5,'#e8fbff')}}
 for(const p of eprojs){const px=PX(p.x,p.y),py=PY(p.x,p.y)-20;cx.globalAlpha=.4;circ(px,py,p.r*1.8,p.c);cx.globalAlpha=1;OL='rgba(43,45,66,.6)';circ(px,py,p.r,p.c);OL=null;circ(px-p.r*.3,py-p.r*.3,p.r*.35,'#fff')}
 for(const f of fx){const p=f.t/f.d;
  if(f.k==='bolt'){if(f.t<0)continue;const a0=[PX(f.x0,f.y0),PY(f.x0,f.y0)-30],a1=[PX(f.x1,f.y1),PY(f.x1,f.y1)-30];cx.save();cx.globalCompositeOperation='lighter';cx.globalAlpha=1-p;for(const [lw,c] of [[9,'rgba(140,180,255,.5)'],[3,'#f4f8ff']]){cx.strokeStyle=c;cx.lineWidth=lw;cx.beginPath();cx.moveTo(a0[0],a0[1]);for(let q=1;q<6;q++){const t=q/6;cx.lineTo(a0[0]+(a1[0]-a0[0])*t+rand(-12,12),a0[1]+(a1[1]-a0[1])*t+rand(-12,12))}cx.lineTo(a1[0],a1[1]);cx.stroke()}cx.restore();continue}
  if(f.k==='thrust'){/* 1/1: 창은 휘두르는 궤적 대신 앞으로 곧게 찌르는 빛줄기 */const L0=f.r*(.3+p*.35),L1=f.r*(.75+p*.5),ca=Math.cos(f.a),sa=Math.sin(f.a);cx.globalAlpha=(1-p)*.9;cx.lineCap='round';cx.strokeStyle=f.c;cx.lineWidth=7*(1-p)+2;cx.beginPath();cx.moveTo(f.x+ca*L0,f.y+sa*L0);cx.lineTo(f.x+ca*L1,f.y+sa*L1);cx.stroke();cx.strokeStyle='#fff';cx.lineWidth=2.2*(1-p)+.6;cx.beginPath();cx.moveTo(f.x+ca*(L0+6),f.y+sa*(L0+6));cx.lineTo(f.x+ca*(L1+8),f.y+sa*(L1+8));cx.stroke();cx.globalAlpha=1}
  if(f.k==='slash'){cx.strokeStyle=f.c;cx.globalAlpha=1-p;cx.lineWidth=10*(1-p)+2;cx.lineCap='round';cx.beginPath();cx.arc(f.x,f.y,f.r*.8,f.a-1.1+p*.4,f.a+1.1*(p*1.2));cx.stroke();cx.strokeStyle='#fff';cx.lineWidth=3*(1-p);cx.beginPath();cx.arc(f.x,f.y,f.r*.8,f.a-.9+p*.4,f.a+.9*(p*1.2));cx.stroke();cx.globalAlpha=1}
  else if(f.k==='lv'){const X=PX(P.x,P.y),Y=PY(P.x,P.y);cx.globalAlpha=1-p;const g=cx.createLinearGradient(0,Y-190,0,Y);g.addColorStop(0,'rgba(255,240,150,0)');g.addColorStop(1,'rgba(255,220,90,.85)');cx.fillStyle=g;cx.fillRect(X-28,Y-190,56,192);cx.strokeStyle='#ffd34a';cx.lineWidth=3;for(let k=0;k<3;k++){const q=(p+k/3)%1;cx.beginPath();cx.ellipse(X,Y-q*120,24+q*16,9+q*5,0,0,Math.PI*2);cx.stroke()}cx.font='24px "Do Hyeon", sans-serif';cx.textAlign='center';cx.lineWidth=5;cx.strokeStyle='rgba(43,45,66,.8)';cx.strokeText('LEVEL UP',X,Y-96-p*30);cx.fillStyle='#ffcf4a';cx.fillText('LEVEL UP',X,Y-96-p*30);cx.globalAlpha=1}}
 for(const p of parts){cx.globalAlpha=Math.max(0,1-p.t/p.l);circ(p.x,p.y,p.r,p.c)}cx.globalAlpha=1;
 cx.translate(-ox,-oy);
 const inV=(x,y)=>x>vx0&&x<vx1&&y>vy0&&y<vy1;
 if(z.dun){const X=PX(P.x,P.y)+ox,Y=PY(P.x,P.y)+oy-20;const g=cx.createRadialGradient(X,Y,90,X,Y,Math.max(W,H)*.6);g.addColorStop(0,'rgba(10,12,28,0)');g.addColorStop(1,'rgba(10,12,28,.86)');cx.fillStyle=g;cx.fillRect(0,0,W,H);
  cx.globalCompositeOperation='lighter';for(const d of VD)if((d.t==='torch'||d.t==='camp'||d.t==='crystal')&&inV(d.px,d.py)){const a=(d.t==='crystal'?.08:.16)+.04*Math.sin(now*9+d.v*7);cx.globalAlpha=a;const gx=d.px+ox,gy=d.py+oy-30,rg=cx.createRadialGradient(gx,gy,4,gx,gy,d.t==='camp'?150:90);rg.addColorStop(0,d.t==='crystal'?'#b49cff':'#ffb35c');rg.addColorStop(1,'rgba(0,0,0,0)');cx.fillStyle=rg;cx.fillRect(gx-150,gy-150,300,300)}cx.globalAlpha=1;cx.globalCompositeOperation='source-over'}
 else{const g=cx.createRadialGradient(W/2,H/2,Math.min(W,H)*.45,W/2,H/2,Math.max(W,H)*.75);g.addColorStop(0,'rgba(40,60,90,0)');g.addColorStop(1,'rgba(40,60,90,.2)');cx.fillStyle=g;cx.fillRect(0,0,W,H);{const l=cx.createLinearGradient(0,0,W,H);l.addColorStop(0,'rgba(255,236,190,.16)');l.addColorStop(.55,'rgba(255,255,255,0)');l.addColorStop(1,'rgba(70,90,160,.14)');cx.fillStyle=l;cx.fillRect(0,0,W,H)}}
 return{ox,oy}}
/* Phaser 쪽에서 이 게임의 상태를 읽고, 옛 그림 함수로 소품을 구워 쓰게 하는 다리 */
/* eval 없이 이름표로 읽는다 (휴대폰 앱 화면의 보안 규칙이 eval을 막을 수 있음) */

/* ================= 제작·강화 창 한 화면 보기 (12월 30일 요청) =================
   넓은 화면에서는 왼쪽(작업대 그림·아이템·필요 재료)과 오른쪽(첨가 재료·버튼)을 나란히 둔다 */
function twoCol(a,b){return `<div class="two"><div class="col">${a}</div><div class="col">${b}</div></div>`}
{const _m=pMG;pMG=function(){const h=_m(),i=h.indexOf('<!--/stage-->');if(i<0)return h;let a=h.slice(0,i),b=h.slice(i+13);
 if(MG&&MG.stage==='prep'){const j=b.indexOf('<div class="card"><h3>첨가');if(j>0){a+=b.slice(0,j);b=b.slice(j)}const q=b.indexOf('<button class="big" data-a="mgstart"');if(q>0){a+=b.slice(q);b=b.slice(0,q)}}
 return twoCol(a,b)}}
{const _e=pEnh;pEnh=function(){const h=_e(),i=h.indexOf('<!--/stage-->');if(i<0)return h;const a=h.slice(0,i),b=h.slice(i+13),k=b.indexOf('<div class="card"><h3>장비 고르기</h3>');
 return k>=0?twoCol(a+b.slice(k),b.slice(0,k)):twoCol(a,b)}}
/* ---------- 12/31 요청 #45·#59: 보스방 특별 채집물 · 희귀 보석 · 보스 설계도 ----------
   보스방·중간 보스방 안에 빛나는 보석 광맥(◆)과 별빛 약초(✦)가 생긴다(다시 자라지 않음).
   보석 4가지는 제작 첨가 재료로 넣으면 등급이 오르고 정해진 옵션이 붙는다.
   층 보스를 처음 쓰러뜨리면 그 보스의 전용 장비 설계도가 열려, 제작 > 보스 설계도에서 직접 만들 수 있다. */
const GEMS={gruby:['불꽃 루비','#ff3b5c',{a:'rubyore',h:0,s:1.35,b:1.15}],gsapph:['바다 사파이어','#3f7bff',{a:'rubyore',h:215,s:1.3,b:1.1}],gemer:['숲 에메랄드','#28d47a',{a:'rubyore',h:125,s:1.25,b:1.1}],gdeye:['용의 눈','#ffb020',{a:'rubyore',h:38,s:1.6,b:1.35}]};
for(const k in GEMS){MAT[k]=[GEMS[k][0],GEMS[k][1]];if(typeof ICA!=='undefined')ICA[k]=GEMS[k][2];MATV[k]=k==='gdeye'?420:130}
CATA.push({k:'gruby',q:1,d:'등급이 한 단계 더 오를 확률 +40%, 불꽃 옵션이 반드시 붙음'},{k:'gsapph',q:1,d:'등급이 한 단계 더 오를 확률 +40%, 서리 옵션이 반드시 붙음'},{k:'gemer',q:1,d:'등급이 한 단계 더 오를 확률 +40%, 옵션 한 줄 더'},{k:'gdeye',q:1,d:'등급이 반드시 한 단계 오르고, 아주 강한 「용의 각인」 옵션 한 줄'});
FORCE.push(['gruby','fire'],['gsapph','ice']);
function gemDragon(it,boost){const ns=rollSub(it.ilv,it.subs.map(x=>x.k),(boost||1)*1.8);ns.mk=Math.max(ns.mk||0,1);ns.dg=1;it.subs.push(ns);it.dg=1}
function gemPick(boss){const r=Math.random();if(r<(boss?.1:.04))return'gdeye';return['gruby','gsapph','gemer'][Math.floor(Math.random()*3)]}
{const _fg=finishGather;finishGather=function(n){const sp=n.sp;_fg(n);if(!sp)return;
 if(sp==='gem'){const k=gemPick(n.bossR);addMat(k,1,n.x,n.y-20);toast(`◆ 희귀 보석 · ${MAT[k][0]}`,MAT[k][1]);if(k==='gdeye')toast('용의 눈! 제작에 넣으면 등급이 반드시 올라요','#ffb020')}
 else{addMat('glowherb',2,n.x,n.y-20);if(Math.random()<.3){const k=gemPick(n.bossR);addMat(k,1,n.x,n.y-40);toast(`◆ 희귀 보석 · ${MAT[k][0]}`,MAT[k][1])}}
 if(n.left<=0)n.re=1e9}}
{const _dn=drawNode;drawNode=function(n,z){_dn(n,z);if(!n.sp||!(n.left>0))return;const x=n.px,y=n.py;cx.save();cx.globalCompositeOperation='lighter';const g=cx.createRadialGradient(x,y-26,2,x,y-26,46);const c=n.sp==='gem'?(n.bossR?'255,190,80':'190,140,255'):'120,230,255';g.addColorStop(0,`rgba(${c},.42)`);g.addColorStop(1,`rgba(${c},0)`);cx.fillStyle=g;cx.beginPath();cx.ellipse(x,y-26,46,40,0,0,7);cx.fill();cx.globalCompositeOperation='source-over';
 const cols=n.sp==='gem'?['#ff3b5c','#3f7bff','#28d47a',n.bossR?'#ffb020':'#c08aff']:['#bff4ff','#7fe4ff','#fff6b0'];for(let i=0;i<(n.sp==='gem'?4:3);i++){const gx=x-20+i*13,gy=y-8-((i*7)%3)*5,h=n.sp==='gem'?13:9;cx.fillStyle=cols[i];cx.strokeStyle='rgba(30,20,40,.85)';cx.lineWidth=1.5;cx.beginPath();if(n.sp==='gem'){cx.moveTo(gx,gy-h);cx.lineTo(gx+5,gy-h*.35);cx.lineTo(gx,gy);cx.lineTo(gx-5,gy-h*.35)}else{for(let a=0;a<5;a++){const an=a*1.2566-1.5708,r1=h,r2=h*.45;cx.lineTo(gx+Math.cos(an)*r1,gy+Math.sin(an)*r1);cx.lineTo(gx+Math.cos(an+.628)*r2,gy+Math.sin(an+.628)*r2)}}cx.closePath();cx.fill();cx.stroke()}
 cx.font='bold 11px "Do Hyeon", sans-serif';cx.textAlign='center';cx.lineWidth=3;cx.strokeStyle='rgba(20,12,6,.9)';const lb=n.sp==='gem'?'◆ 보석 광맥':'✦ 별빛 약초';cx.strokeText(lb,x,y+18);cx.fillStyle=n.sp==='gem'?'#ffe08a':'#c9f4ff';cx.fillText(lb,x,y+18);cx.restore()}}
{const _fb=floorBossKill;floorBossKill=function(m,z){_fb(m,z);S.bp=S.bp||{};S.bpS=S.bpS||{};const zi=S.zone;if(S.bp[zi]||S.bpS[zi])return;const it=bossUnique({lv:z.lv,x:m.x,y:m.y},z);if(!it)return;S.bpS[zi]={n:it.nm,b:it.b};setTimeout(()=>{toast(`📜 보스 설계도 두루마리! 「${it.nm}」`,'#ffd24a');toast('제작 > 보스 설계도에서 미리 보고 배울 수 있어요','#ffe9b0')},900);save()}}
/* 1/1 요청(143): 보스 설계도 제대로 — 두루마리를 얻으면 미리 보고 「배우기」, 배우면 제작 목록에 올라가고
   보스의 영혼석 + 그 층 일반 재료 + 별가루 + 골드를 넣고 망치질(판정)로 만든다. 망치질을 잘할수록 등급이 오르고(최소 희귀), 보스 전용 옵션이 붙는다. 보석·용의 눈은 첨가 재료로 넣으면 더 좋아진다 */
function bpZ(zi){const z=ZONES[zi];if(!z||!z.boss)return null;const F=FLOORS.find(x=>x.f===z.fl);return F?{z,F,t:tierOfFloor(F.f)}:null}
const BPB={};function bpInfo(zi){if(zi in BPB)return BPB[zi];const q=bpZ(zi);if(!q)return null;const _u=S.uid;const u=bossUnique({lv:q.z.lv},q.z);S.uid=_u;return BPB[zi]=u?{b:u.b,ic:u.ic||u.b,nm:u.nm}:null}
function bpBase(zi){const i=bpInfo(zi);return i?i.b:null}
function bpIco(zi,sz){const i=bpInfo(zi);return i?icoOf(i.ic,sz):''}
function bpCost(zi){const q=bpZ(zi);if(!q)return{m:{bsoul:2},gold:1000,learn:500};const{z,t}=q,bk=bpBase(zi),rc=bk&&RC.find(x=>x.o===bk),m={bsoul:(z.dun?4:2)+Math.floor(t/3)};
 if(rc)for(const[k,n]of Object.entries(rc.m))m[k]=(m[k]||0)+Math.ceil(n*1.5);else m.ore=8;m.dust=(m.dust||0)+6+t*2;
 const inc=typeof incMin==='function'?incMin(z.lv):300*t;return{m,gold:Math.round(inc*(z.dun?20:12)),learn:Math.round(inc*(z.dun?6:4))}}
function bpGem(){return['gruby','gsapph','gemer'].filter(k=>(S.mat[k]||0)>0).sort((a,b)=>(S.mat[b]||0)-(S.mat[a]||0))[0]}
function bpPrev(zi){const q=bpZ(zi);if(!q)return'';const bk=bpBase(zi);if(!bk||!B[bk])return'';const _u=S.uid,lo=mkItem(bk,2,{ilv:q.z.lv}),hi=mkItem(bk,4,{ilv:q.z.lv});lo.c=hi.c=1;const ml=mainOf(lo),mh=mainOf(hi),u=bossUnique({lv:q.z.lv},q.z);S.uid=_u;
 const rg=[];for(const[k,n]of[['atk','공격력'],['def','방어력'],['hp','최대 체력']])if(ml[k])rg.push(`${n} ${fmt(Math.round(ml[k]))}~${fmt(Math.round(mh[k]))}`);
 return`<p class="muted" style="margin:2px 0">${SLOTN[B[bk].s]||''} · 희귀~전설 · ${rg.join(' · ')}</p><p style="margin:2px 0;color:#c2410c">${(u&&u.uo||[]).map(o=>`◆ ${SPN[o.k]||SUBN[o.k]} +${o.v}%`).join(' · ')}</p>`}
function pBp(){S.bp=S.bp||{};S.bpS=S.bpS||{};const LS=Object.entries(S.bpS),L=Object.entries(S.bp);
 let h=`<div class="card"><b>📜 보스 설계도</b><p class="muted" style="margin:4px 0 0">층 보스를 처음 쓰러뜨리면 설계도 두루마리가 나와요. 미리 보고 배우면 여기 제작 목록에 올라가고, 보스의 영혼석과 그 층 재료를 넣어 망치질로 만들어요. 망치질을 잘할수록 등급이 높아지고(최소 희귀), 보석·용의 눈을 첨가 재료로 더하면 옵션이 더 붙어요. 보스의 영혼석은 보스를 잡을 때마다 나와요(보스는 1시간마다 다시 나타나요).</p></div>`;
 if(LS.length){h+=`<div class="card"><h3>배울 수 있는 설계도 ${LS.length}장</h3>`;for(const[zi,bp]of LS){const c=bpCost(+zi),z=ZONES[+zi],ok=S.gold>=c.learn;h+=`<div class="rec" style="display:flex;gap:10px;align-items:flex-start;margin:6px 0"><div class="it" style="--g:#ff7ad9">${bpIco(+zi,40)}</div><div style="flex:1"><b>${esc((bpInfo(+zi)||bp).nm||bp.n)} 설계도</b> <span class="muted">${esc(z?z.n:'')}</span>${bpPrev(+zi)}<button class="btn${ok?'':' dis'}" data-a="bplearn" data-k="${zi}">배우기 · ${fmt(c.learn)} 골드</button></div></div>`}h+='</div>'}
 if(!L.length)return h+(LS.length?'':`<div class="card"><p class="muted" style="margin:0">아직 얻은 설계도가 없어요. 필드나 던전의 층 보스를 쓰러뜨려 보세요. 전체 목록은 수첩 › 도감에서 볼 수 있어요.</p></div>`);
 h+=`<div class="card"><h3>만들 수 있는 보스 장비 ${L.length}가지</h3><p class="muted" style="margin:0">가진 보스의 영혼석 ${fmt(S.mat.bsoul||0)}개</p></div>`;
 for(const[zi,bp]of L){const c=bpCost(+zi),z=ZONES[+zi],ok=canCraft({m:c.m})&&S.gold>=c.gold;
  h+=`<div class="card rec"><div class="it" style="--g:#ff7ad9">${bpIco(+zi,40)}</div><div><b>${esc((bpInfo(+zi)||bp).nm||bp.n)}</b> <span class="muted">${esc(z?z.n:'')}</span>${bpPrev(+zi)}${matChips(c.m)}<p class="muted" style="margin:2px 0">${fmt(c.gold)} 골드</p><button class="btn${ok?'':' dis'}" data-a="bpdo" data-k="${zi}">망치질로 만들기</button></div></div>`}
 return h}
function bpLearn(zi){const s=S.bpS&&S.bpS[zi];if(!s)return;const c=bpCost(zi);if(S.gold<c.learn){toast(goldMsg(c.learn),'#ffb3b3');return}S.gold-=c.learn;S.bp[zi]=s;delete S.bpS[zi];sfx('craft');toast(`📜 「${(bpInfo(zi)||s).nm||s.n}」 설계도를 배웠어요 · 제작 목록에 올라갔어요`,'#ffd24a');save()}
function bpDo(zi){const bp=S.bp&&S.bp[zi],q=bpZ(zi);if(!bp||!q)return;const c=bpCost(zi),bk=bpBase(zi);if(!bk||!B[bk])return;if(!canCraft({m:c.m})){toast('재료가 모자라요 · 보스의 영혼석은 보스를 잡으면 나와요','#ffb3b3');return}if(S.gold<c.gold){toast(goldMsg(c.gold),'#ffb3b3');return}
 if(S.bag.length>=BAGMAX){toast('가방이 가득 찼어요','#ffb3b3');return}S.gold-=c.gold;
 const r={o:bk,c:B[bk].s==='weapon'?'w':(B[bk].s==='ring'||B[bk].s==='neck')?'e':'a',r:1,fl:q.F.f,m:c.m,bp:+zi};if(!CAT[r.c])r.c='a';
 MG={r,o:bk,cats:{},stage:'prep',steps:[],si:0,sc:[],t:0,heatV:0,holding:false,fb:null,done:false,res:null};STG.ps=[];STG.ray=0;STG.heat=0;
 if(!(r.c==='w'||r.c==='a'))mgBegin();renderP()}
{const _fc=finishCraft;finishCraft=function(){const r=MG&&MG.r;_fc.apply(this,arguments);if(!r||r.bp==null||!MG.res||!MG.res.it)return;const it=MG.res.it,q=bpZ(r.bp);if(!q)return;
 if(it.g<2){it.g=2;while(it.subs.length<2)it.subs.push(rollSub(it.ilv,it.subs.map(x=>x.k),1.2))}
 const _u=S.uid,u=bossUnique({lv:q.z.lv},q.z);S.uid=_u;if(u){it.nm=u.nm;it.u=1;it.ub=u.ub;it.ic=u.ic;it.uo=u.uo;it.v=+(it.v*1.12).toFixed(3)}it.bpc=1;S.bpMade=(S.bpMade||0)+1;setTimeout(()=>toast(`📜 보스 장비 「${it.nm}」 완성! · ${GR[it.g].n}`,'#ffd24a'),600);save()}}
/* 도감: 보스 설계도 — 얻은 것은 색, 아직인 것은 그림자 */
function dexBp(){let n=0,all=0,h='';for(const F of FLOORS){if(!floorOpen(F.f))continue;let row='';for(const zi of[F.field,F.dun]){const q=bpZ(zi);if(!q)continue;if(!bpBase(zi))continue;all++;const got=(S.bp&&S.bp[zi])||(S.bpS&&S.bpS[zi]);if(got)n++;
  row+=`<div class="dx2 ${got?'':'un'}"><span class="bpsil${got?'':' sh'}">${bpIco(zi,48)}</span><b>${got?esc(bpInfo(zi).nm):'???'}</b><span>${got?(S.bp&&S.bp[zi]?'배움':'두루마리'):esc(q.z.boss.n)+' 처치'}</span></div>`}
  if(row)h+=`<div class="card"><h3>${F.f}층 · ${esc(F.town)}</h3><div class="dexg2">${row}</div></div>`}
 return`<div class="card"><h3>📜 보스 설계도 ${n}/${all}</h3><p class="muted" style="margin:0">층마다 필드 보스·던전 보스가 설계도를 하나씩 가지고 있어요. 아직 얻지 못한 건 그림자로 보여요.</p></div>`+h}
{const _dg=dexGrid;dexGrid=function(){const sub=window.DXT||'mob';const tb=`<div class="tabs sm">${[['mob','몬스터'],['bp','보스 설계도']].map(([k,n])=>`<button class="${sub===k?'on':''}" data-a="dxt" data-k="${k}">${n}</button>`).join('')}</div>`;return tb+(sub==='bp'?dexBp():_dg())}}
/* 1/1 요청(156): 던전 안내는 게임 화면 안에 반투명하게 잠깐 떴다가 저절로 사라진다(누를 필요 없음, 플레이를 막지 않음). 처음 가는 던전은 조금 길게. 자세한 안내는 탑 지도 창 맨 위에서 다시 볼 수 있다 */
function dunRows(z){return[['🏰',`방 ${WMAP?WMAP.rooms.length:'?'}개 · 가장 안쪽 보스방의 층 보스를 쓰러뜨리면 다음 층 계단이 열려요`],['🚪','중간 보스 방과 보스방은 문 앞에서 「문 열기」를 눌러요'],['🎁','정예·중간 보스 방을 정리하면 보상 상자가 나와요'],['🗝','잠긴 보물방은 갈림길 깊은 곳 상자의 열쇠로 열어요'],['⚠','바닥의 붉은 원(함정)은 피하세요'],['🗺','미니맵을 누르면 전체 지도 · 가 본 야영지로 순간이동']]}
dunCard=function(i){const z=ZONES[i];if(!z||!WMAP)return;if(!$('intro').hidden){setTimeout(()=>dunCard(i),600);return}if(S.zone!==i)return;PBQ=null;const F=z.fl&&FLOORS[z.fl-1];
 let d=document.getElementById('dunIn');if(!d){d=document.createElement('div');d.id='dunIn';document.body.appendChild(d)}d.onclick=()=>{d.className='mini'};document.body.classList.remove('sbusy');
 const BT=typeof BTH!=='undefined'&&BTH[z.th]||null,col=(BT&&(BT.c||BT.col))||'#ffd34a',tr=z.tr&&typeof trLine==='function'?trLine(z):'';S.dseen=S.dseen||{};const first=!S.dseen[i];S.dseen[i]=1;
 d.innerHTML=`<div class="dibox" style="--tc:${col}"><div class="dirib">${z.fl?z.fl+'층 ':''}던전${F&&F.town?' · '+esc(F.town):''}</div><h2>${esc(z.n)}</h2>${z.boss?`<div class="diboss">층 보스 <b>${esc(z.boss.n)}</b> · 권장 Lv ${z.lv||'?'}</div>`:''}${tr?`<div class="ditr">${esc(tr)}</div>`:''}${first?'<div class="dihint">자세한 안내는 탑 지도 창에서 볼 수 있어요</div>':''}</div>`;
 d.className='mini';void d.offsetWidth;d.className='mini on';clearTimeout(d._t);d._t=setTimeout(()=>{d.className='mini'},first?7000:4500)};
{const _pb=placeBan;placeBan=function(o){if(o&&o.dun)return;return _pb.apply(this,arguments)}}
{const _pz=pZone;pZone=function(){let h=_pz.apply(this,arguments);const z=ZONES[S.zone];if(z&&z.dun&&WMAP){const c=`<div class="card"><h3>지금 있는 던전 · ${esc(z.n)}</h3>${z.boss?`<p style="margin:2px 0">층 보스 <b>${esc(z.boss.n)}</b> · 권장 Lv ${z.lv||'?'}</p>`:''}<ul class="dirows">${dunRows(z).map(([ic,t])=>`<li><i>${ic}</i> ${esc(t)}</li>`).join('')}</ul></div>`;const k=h.indexOf('<div class="card');h=k>=0?h.slice(0,k)+c+h.slice(k):c+h}return h}}
/* 1/1 요청(157): 던전 중간에 꺼도 다시 켜면 그 자리에서 — 몇 초마다, 그리고 창을 닫거나 다른 앱으로 갈 때 위치·체력을 저장(가 본 방·연 문·상자·열쇠·정리한 방은 원래 저장됨). 계정 저장에도 같이 올라간다 */
let DRES=1;function dposSnap(){if(!S||!P||!WMAP||P.dead>0)return;const z=ZONES[S.zone];if(!z||!z.dun)return;S.dpos={zi:S.zone,x:Math.round(P.x),y:Math.round(P.y),hp:Math.round(P.hp),t:Date.now()};try{dpSave()}catch(e){}}
function dposRestore(){try{if(!DRES)return;if(!S||!S.dpos||!P){DRES=0;return}const z=ZONES[S.zone];if(!z||!z.dun||S.dpos.zi!==S.zone||!WMAP){DRES=0;return}if(!walkable(S.dpos.x,S.dpos.y)){DRES=0;return}DRES=0;P.x=S.dpos.x;P.y=S.dpos.y;if(S.dpos.hp>0)P.hp=Math.min(ST.hp||S.dpos.hp,S.dpos.hp);cam.x=PX(P.x,P.y);cam.y=PY(P.x,P.y)-24;P.portCD=1.5;setTimeout(()=>toast('던전에서 하던 자리부터 이어서 해요','#c9a6ff'),1400)}catch(e){}}
{const _ezR=enterZone;enterZone=function(i,at){const r=_ezR.apply(this,arguments);try{const z=ZONES[i];if(S&&(!z||!z.dun))delete S.dpos}catch(e){}return r}}
$('iGo').addEventListener('click',()=>{const iv=setInterval(()=>{if(!$('intro').hidden||(typeof paused!=='undefined'&&paused))return;clearInterval(iv);setTimeout(dposRestore,900)},250);setTimeout(()=>clearInterval(iv),60000)});
setInterval(()=>{if((typeof paused!=='undefined'&&paused)||DRES)return;const o=S&&S.dpos;dposSnap();if(S&&S.dpos&&(!o||o.x!==S.dpos.x||o.y!==S.dpos.y))save()},4000);
addEventListener('pagehide',()=>{if(!DRES)dposSnap();save()});document.addEventListener('visibilitychange',()=>{if(document.hidden){if(!DRES)dposSnap();save()}});
/* 1/1 요청(126): 제작 랭크 구간별 새 제작법 — 연금술은 8랭크 뒤로 비어 있어서 10·12·14·16·18랭크에, 도구는 16랭크에 하나 */
Object.assign(CON,{mealA:['휴대용 장인 스튜','먹으면 30분 동안 공격력 +15% (상점 스튜와 같은 효과)'],mealD:['휴대용 호밀빵','먹으면 30분 동안 방어력 +15%'],mealE:['별빛 경험 수프','먹으면 30분 동안 경험치 +20%'],luck2:['행운의 큰 향','10분 동안 재료·장비 드랍 2배']});
Object.assign(CONV,{mealA:60,mealD:60,mealE:120,luck2:150});
if(typeof ICA!=='undefined')Object.assign(ICA,{mealA:{a:'elix',h:-20,s:1.2},mealD:{a:'pot1',h:150,s:.8},mealE:{a:'pot2',h:40,s:1.4,b:1.15},luck2:{a:'luck',h:30,s:1.3,b:1.1}});
B.tl5={n:'명장의 만능도구',s:'tool',t:6,gt:5};
RC.push({o:'pot3',c:'p',r:10,m:{glowherb:3,essence:2,star:1}},{o:'mealA',c:'p',r:12,m:{leather:3,herb:3,essence:1}},{o:'mealD',c:'p',r:14,m:{fiber:4,herb:3,spore:2}},{o:'mealE',c:'p',r:16,m:{glowherb:3,star:2,spore:2}},{o:'luck2',c:'p',r:18,m:{spore:4,glowherb:3,star:2}},{o:'tl5',c:'t',r:16,m:{mithril:4,star:3,wood:4}});
const MEALF={mealA:'fa',mealD:'fd',mealE:'fe'};
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-a="usecon"]');if(!b)return;const k=b.dataset.k;if(!(k in MEALF)&&k!=='luck2')return;e.stopPropagation();e.preventDefault();if(!(S.con[k]>0))return;S.con[k]--;
 if(k==='luck2'){P.lbuf=Math.max(P.lbuf||0,600);toast('10분 동안 드랍 2배','#ffe27a')}else{const id=MEALF[k],f=FOODS[id];if(f){const key=f.g||id;S.fb=S.fb||{};S.fbv=S.fbv||{};const base=Math.max(Date.now(),S.fb[key]||0);S.fb[key]=base+30*60000;S.fbv[key]=Math.max(fbOn(key)?S.fbv[key]||0:0,f.v);toast(`${CON[k][0]} 먹었어요 · ${f.d}`,'#ffb36b')}}
 recompute();sfx('potion',{gap:0});save();renderP()},true);
/* 1/1 요청(136): '관' 투구를 월계관처럼 — 아이콘과 머리에 쓴 모습 모두 잎사귀 관. 등급별 잎 색: 일반·고급 은빛, 희귀·걸작 금빛, 전설 빛나는 잎 */
function lauPal(g){return g>=4?['#fffdf2','#ffe9a6','#9fe8ff']:g>=2?['#ffe27a','#c9921e',null]:['#eef3f7','#93a2b1',null]}
function laurelSvg(sz,g,hue){const hh=((200+(hue||0))%360+360)%360,a=`hsl(${hh} 55% 86%)`,b=`hsl(${hh} 60% 48%)`,ed=g>=4?'#fffbe6':g>=2?'#f2c94c':'#e6edf3',gl=g>=4?`hsl(${hh} 90% 80%)`:null;let L='';for(const sd of[-1,1])for(let i=0;i<7;i++){const t=(200+i*19)*Math.PI/180,x=32+sd*Math.cos(t)*-20,y=34-Math.sin(t)*-20*.95;L+=`<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="3.6" ry="7.5" transform="rotate(${(sd>0?-1:1)*(i*19-70)} ${x.toFixed(1)} ${y.toFixed(1)})" fill="url(#lg${g}_${hh})" stroke="${ed}" stroke-width="1"/>`}
 return`<svg viewBox="0 0 64 64" width="${sz}" height="${sz}" style="${gl?`filter:drop-shadow(0 0 4px ${gl})`:''}"><defs><linearGradient id="lg${g}_${hh}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><path d="M14 38 Q32 64 50 38" fill="none" stroke="${b}" stroke-width="2"/>${L}<circle cx="32" cy="52" r="3" fill="${g>=2?'#f2c94c':a}" stroke="${b}"/></svg>`}
{const _io=icoOf;icoOf=function(bid,sz){const b=B[bid];if(b&&b.look==='crown')return laurelSvg(sz||26,2,b.hue||0);return _io.apply(this,arguments)}}
{const _ii=icoIt;icoIt=function(it,sz){if(it&&!it.ic&&B[it.b]&&B[it.b].look==='crown')return laurelSvg(sz||26,it.g|0,B[it.b].hue||0);return _ii.apply(this,arguments)}}
{const _ah=artHead;artHead=function(k,p,fl,s,bob){const it=S.eq.head,hd=it?B[it.b]:null;if(!hd||hd.look!=='crown')return _ah.apply(this,arguments);const G=headGeo(k,p);if(!G)return;const back=[3,4,7,8].includes(+p),side=[1,2,5,6].includes(+p);
 const[a,b,gl]=lauPal(it.g|0),rim=G.top+(G.skin-G.top)*.5,rx=G.fw*.62,ry=G.fw*.2;let cxh=G.cx*s;if(fl)cxh=-cxh;cx.save();cx.translate(cxh,rim*s+bob);if(fl)cx.scale(-1,1);cx.scale(s,s);
 if(gl){cx.shadowColor=gl;cx.shadowBlur=6}const leaf=(x,y,ang,len)=>{cx.save();cx.translate(x,y);cx.rotate(ang);const gr=cx.createLinearGradient(0,-len,0,len);gr.addColorStop(0,a);gr.addColorStop(1,b);cx.fillStyle=gr;cx.beginPath();cx.ellipse(0,0,len*.36,len,0,0,Math.PI*2);cx.fill();cx.lineWidth=.5;cx.strokeStyle=b;cx.stroke();cx.restore()};
 const n=9,L=Math.max(2.2,G.fw*.13);for(const sd of[-1,1])for(let i=0;i<n;i++){const t=(back?-1:1)*(i/(n-1))*Math.PI*.92;const x=sd*Math.cos(t*.5+Math.PI/2*0)*rx*(side?.75:1)*Math.sin(Math.PI/2+t*.5)*0+sd*rx*Math.cos(i/(n-1)*Math.PI*.5),y=ry*Math.sin(i/(n-1)*Math.PI*.5)*(back?-1:1);leaf(x,y-L*.2,sd*(Math.PI*.5-i/(n-1)*Math.PI*.55)+(back?Math.PI:0),L)}
 if(!back&&(it.g|0)>=4){cx.fillStyle='#fff';cx.beginPath();cx.arc(0,ry+L*.2,L*.35,0,Math.PI*2);cx.fill()}cx.restore()}}
/* 1/1 요청(138, 최종): 캐쉬템은 전부 단품(월정액·시즌 패스 없음). 시험용 — 누르면 돈이 나가지 않고 바로 받는다. 가격은 연구 문서 추천가(임시) */
const CASH2=[
 {k:'ward3',n:'강화 보호권 3장',won:1990,ic:'ward',d:'강화에 실패해도 단계가 내려가지 않아요(성공 확률은 그대로). 수호의 기름과 같은 효과',give:{ward:3}},
 {k:'ward10',n:'강화 보호권 10장',won:5500,ic:'ward',d:'3장짜리보다 한 장에 약 17% 싸요',give:{ward:10}},
 {k:'xpb1',n:'경험치 부스터 1시간',won:990,ic:'pot2',d:'1시간 동안 경험치 +50% (사냥·퀘스트 모두)',bo:{xp:1}},
 {k:'xpb5',n:'경험치 부스터 5시간',won:3990,ic:'pot2',d:'5시간 동안 경험치 +50%',bo:{xp:5}},
 {k:'drb1',n:'드롭 부스터 1시간',won:990,ic:'luck',d:'1시간 동안 골드·재료 +30%, 장비가 나올 확률 ×1.3 (일반 몬스터 1.2% → 1.56%). 장비 등급 확률은 그대로',bo:{dr:1}},
 {k:'drb5',n:'드롭 부스터 5시간',won:3990,ic:'luck',d:'5시간 동안 드롭 부스터 효과',bo:{dr:5}},
 {k:'first',n:'첫 구매 꾸러미 (한 번만)',won:1100,ic:'rune3',d:'축복 부적 +20% 10회 + 경험치 부스터 1시간 + 드롭 부스터 1시간',give:{charm20:10},bo:{xp:1,dr:1},once:1},
 {k:'weekly',n:'주간 장인 꾸러미 (주 1회)',won:3300,ic:'whet3',d:'강화 보호권 3장 + 축복 부적 +20% 10회',give:{ward:3,charm20:10},week:1}];
function boostOn(k){return !!(S&&S.boost&&S.boost[k]>Date.now())}
function boostLeft(k){return S&&S.boost&&S.boost[k]?Math.max(0,S.boost[k]-Date.now()):0}
function wkKey(){const d=new Date(),day=(d.getDay()+6)%7;d.setHours(0,0,0,0);d.setDate(d.getDate()-day);return d.toISOString().slice(0,10)}
function cash2Buy(k){const c=CASH2.find(x=>x.k===k);if(!c)return false;S.cashOnce=S.cashOnce||{};if(c.once&&S.cashOnce[k]){toast('한 번만 살 수 있어요');return false}if(c.week&&S.cashOnce[k]===wkKey()){toast('이번 주에는 이미 샀어요 · 월요일에 다시 열려요');return false}
 /* TODO 결제 연결: 지금은 시험용이라 돈이 나가지 않는다 */
 for(const[g,n]of Object.entries(c.give||{}))S.con[g]=(S.con[g]||0)+n;S.boost=S.boost||{};for(const[b,h]of Object.entries(c.bo||{}))S.boost[b]=Math.max(Date.now(),S.boost[b]||0)+h*3600e3;
 if(c.once)S.cashOnce[k]=1;if(c.week)S.cashOnce[k]=wkKey();S.cashLog=S.cashLog||[];S.cashLog.unshift({k,won:c.won,t:Date.now(),test:1});if(S.cashLog.length>50)S.cashLog.length=50;recompute();toast(`${c.n} 받았어요 (시험용 · 결제 없음)`,'#7cc9ff');sfx('succ');save();return true}
{const _ge3=gainExp;gainExp=function(x){return _ge3(boostOn('xp')?Math.round(x*1.5):x)}}
{const _am=addMat;addMat=function(k,n,...r){if(boostOn('dr')&&n>0){const f=n*1.3;n=Math.floor(f)+(Math.random()<f-Math.floor(f)?1:0)}return _am.call(this,k,n,...r)}}
function cash2Html(){const now=Date.now();S.cashOnce=S.cashOnce||{};const bl=['xp','dr'].filter(boostOn).map(b=>`${b==='xp'?'경험치':'드롭'} 부스터 ${mmss(boostLeft(b))} 남음`).join(' · ');
 return`<div class="card"><h3>성장·편의 캐쉬템</h3><p class="muted" style="margin:2px 0 8px">모두 한 번씩 사는 단품이에요(월정액·시즌 패스 없음). 확률이 바뀌는 상품은 바뀌기 전과 후 숫자를 적어 뒀어요. 가격은 임시예요.${bl?`<br><b style="color:#2563eb">지금 켜진 것: ${bl}</b>`:''}</p><div class="grid shg2">${CASH2.map(c=>{const sold=(c.once&&S.cashOnce[c.k])||(c.week&&S.cashOnce[c.k]===wkKey());return`<div class="it shi cash${sold?' off':''}" style="--g:#4fb8ff">${icoOf(c.ic,42)}<span class="cnm">${esc(c.n)}</span><span class="smr">${esc(c.d)}</span><em class="pr">${c.won.toLocaleString('ko-KR')}원</em><button class="btn w cashb${sold?' dis':''}" data-a="cash2" data-k="${c.k}">${sold?(c.once?'샀어요':'이번 주 샀어요'):'구매 (시험용)'}</button></div>`}).join('')}</div></div>`}
{const _ps=pShop;pShop=function(){let h=_ps.apply(this,arguments);if(SHT==='cash'){const k=h.indexOf('<div class="card"><h3>준비 중인 상품</h3>');h=k>=0?h.slice(0,k)+cash2Html()+h.slice(k):h+cash2Html()}return h}}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-a="cash2"]');if(!b)return;e.stopPropagation();e.preventDefault();cash2Buy(b.dataset.k);renderP()},true);
{const _hd=hud;hud=function(){_hd.apply(this,arguments);try{if(!S)return;const bs=['xp','dr'].filter(boostOn);if(!bs.length)return;const g=$('hGoal');if(g&&!g.querySelector('.bst'))g.insertAdjacentHTML('beforeend',`<span class="bst"> · ${bs.map(b=>(b==='xp'?'경험치↑ ':'드롭↑ ')+Math.ceil(boostLeft(b)/60000)+'분').join(' · ')}</span>`)}catch(e){}}}
/* 1/1 요청(140): 창 — 칼보다 멀리(찌르기 폭은 좁게) 닿는 근접 무기. 검술 숙련으로 함께 성장. 전용 스킬 5개(원거리 광범위 2개) */
Object.assign(WSK,{spear:'sword'});Object.assign(WR,{spear:96});Object.assign(WI,{spear:.62});Object.assign(WN,{spear:'창'});Object.assign(WBASE,{spear:'sp_whirl'});Object.assign(SKILLN,{spear:'회오리<br>찌르기'});
ICO.spear='M20 4l-3 1-1 3 2-1 1-2zM17 7L4 20M8 14l2 2';
{const SPN0=[['lc1','나무 창',1],['lc2','청동 창',2],['lc3','은빛 장창',3],['lc4','별철 창',4],['lc5','서리달 창',5]];for(const[k,n,t]of SPN0){const sb=B['sw'+t];B[k]={n,s:'weapon',wt:'spear',t,atk:Math.round(sb.atk*1.05)}}
 for(const[k,,t]of SPN0){const r=RC.find(x=>x.o==='sw'+t);if(r){const m=Object.assign({},r.m);m.wood=(m.wood||0)+2;RC.push({o:k,c:'w',r:r.r,m})}}
 for(let t=6;t<=20;t++){const sb=B['xs'+t];if(!sb)continue;B['xl'+t]=Object.assign({},sb,{n:sb.n.replace(/검$/,'창'),wt:'spear',atk:Math.round(sb.atk*1.05)});const r=RC.find(x=>x.o==='xs'+t);if(r){const m=Object.assign({},r.m);RC.push({o:'xl'+t,c:'w',r:r.r,fl:r.fl,m})}}}
Object.assign(AS,{
 sp_whirl:{n:'회오리 찌르기',t:'sword',w:'spear',r:1,cd:5,d:'창을 크게 돌려 둘레의 적을 모두 베어요 (칼보다 넓게)',b:1},
 sp_thrust:{n:'관통 찌르기',t:'sword',w:'spear',r:2,cd:6,d:'앞으로 길게 찔러 한 줄의 적을 모두 꿰뚫어요'},
 sp_throw:{n:'창 던지기',t:'sword',w:'spear',r:4,cd:7,d:'멀리 창을 던져 지나가는 적을 모두 꿰뚫어요 (원거리)'},
 sp_rain:{n:'별창 비',t:'sword',w:'spear',r:6,cd:11,d:'멀리 있는 적 무리 위로 창 여덟 자루를 쏟아부어요 (원거리 광범위)'},
 sp_dragon:{n:'용오름 창',t:'sword',w:'spear',r:10,cd:14,d:'앞쪽으로 세 번 솟구치는 충격파, 맞은 적은 잠깐 기절 (원거리 광범위)'}});
ASK.push('sp_whirl','sp_thrust','sp_throw','sp_rain','sp_dragon');
Object.assign(SKIA,{sp_whirl:'whirl',sp_thrust:'rush',sp_throw:'pierce',sp_rain:'fan',sp_dragon:'quake'});
{const _cas=castAS;castAS=function(k){if(!k||!/^sp_/.test(k)||!AS[k])return _cas.apply(this,arguments);if(paused||!P||P.dead>0)return;const a=AS[k];P.cd=P.cd||{};
 if(!asLearned(k)){toast(`${SKN[a.t].n} 랭크 ${a.r}에 배워요`);return}if(wtype()!=='spear'){toast('창을 들어야 쓸 수 있어요');return}if(P.cd[k]>0)return;P.cd[k]=asCd(k);P.gather=null;P.go=null;asXp(k);skXp(a.t,3);const m=asMul(k),sk='sword';
 const near=R=>{let t=null,b=1e9;for(const o of mobs){if(o.dead)continue;const d=Math.hypot(o.x-P.x,o.y-P.y);if(d<R&&d<b){b=d;t=o}}return t};
 const line=(fa,len,w,mul,st)=>{for(const o of mobs){if(o.dead)continue;const dx=o.x-P.x,dy=o.y-P.y,al=dx*Math.cos(fa)+dy*Math.sin(fa),pe=Math.abs(-dx*Math.sin(fa)+dy*Math.cos(fa));if(al>-10&&al<len&&pe<w+o.r){hitMob(o,mul,sk);if(st)o.stun=Math.max(o.stun||0,st)}}};
 switch(k){
 case'sp_whirl':fx.push({k:'spin',x:P.x,y:P.y,t:0,d:.5,r:150});P.spin=.5;sfx('swing',{gap:0});for(const o of mobs)if(!o.dead&&Math.hypot(o.x-P.x,o.y-P.y)-o.r<150)hitMob(o,2.2*m,sk);shake=.15;break;
 case'sp_thrust':{faceTarget(280);const fa=P.face;P.swing=.25;sfx('swing',{gap:0});for(let i=1;i<=4;i++)fx.push({k:'boom',x:P.x+Math.cos(fa)*60*i,y:P.y+Math.sin(fa)*60*i,t:-i*.03,d:.25,r:22,c:'#dfe9ff'});line(fa,270,26,3*m);shake=.1;break}
 case'sp_throw':{faceTarget(480);const fa=P.face;P.swing=.22;sfx('arrow',{gap:0});projs.push({k:'arrow',x:P.x,y:P.y,vx:Math.cos(fa)*760,vy:Math.sin(fa)*760,t:0,l:.66,m:2.6*m,sk,hit:new Set(),pierce:99});break}
 case'sp_rain':{const t=near(460)||{x:P.x+Math.cos(P.face)*240,y:P.y+Math.sin(P.face)*240};P.face=Math.atan2(t.y-P.y,t.x-P.x);P.swing=.22;sfx('magic',{gap:0});for(let i=0;i<8;i++){const a=Math.random()*Math.PI*2,r=Math.random()*130,x=t.x+Math.cos(a)*r,y=t.y+Math.sin(a)*r;fx.push({k:'boom',x,y,t:-i*.07,d:.35,r:34,c:'#ffe9a6'});setTimeout(()=>{for(const o of mobs)if(!o.dead&&Math.hypot(o.x-x,o.y-y)-o.r<60)hitMob(o,1.25*m,sk)},120+i*70)}shake=.2;break}
 case'sp_dragon':{faceTarget(420);const fa=P.face;P.swing=.3;shake=.35;sfx('boom',{gap:0});for(let i=1;i<=3;i++){const x=P.x+Math.cos(fa)*130*i,y=P.y+Math.sin(fa)*130*i;fx.push({k:'boom',x,y,t:-i*.09,d:.5,r:60+i*10,c:'#9fe3ff'});setTimeout(()=>{for(const o of mobs)if(!o.dead&&Math.hypot(o.x-x,o.y-y)-o.r<95){hitMob(o,2.8*m,sk);o.stun=Math.max(o.stun||0,.8)}},i*90)}break}
 }hud()}}
/* 1/1 요청(140): 방패(보조손)·팔찌 — 방패는 검·창과 함께 들 때만(활·지팡이는 두 손), 막기 확률로 받는 피해를 줄인다. 팔찌는 공격력·체력 장신구 */
SLOTS.splice(SLOTS.findIndex(x=>x[0]==='tool'),0,['off','보조손'],['wrist','팔찌']);SLOTN.off='보조손';SLOTN.wrist='팔찌';
ICO.off='M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z';ICO.wrist='M5 12a7 4 0 1 0 14 0 7 4 0 1 0-14 0M8 10v4M12 9v6M16 10v4';
SIL.off='<path d="M32 8l18 7v13c0 13-8 21-18 27C22 49 14 41 14 28V15z"/>';SIL.wrist='<path d="M14 32a18 10 0 1 0 36 0 18 10 0 1 0-36 0zm6 0a12 5 0 1 1 24 0 12 5 0 1 1-24 0z"/>';
Object.assign(B,{sh1:{n:'나무 방패',s:'off',t:1,def:3,hp:15},sh2:{n:'청동 방패',s:'off',t:2,def:7,hp:35},sh3:{n:'은빛 방패',s:'off',t:3,def:13,hp:70},sh4:{n:'별철 방패',s:'off',t:4,def:22,hp:120},sh5:{n:'서리 방패',s:'off',t:5,def:34,hp:200},
 br1:{n:'가죽 팔찌',s:'wrist',t:1,atk:2,hp:10},br2:{n:'은실 팔찌',s:'wrist',t:2,atk:5,hp:25},br3:{n:'금빛 팔찌',s:'wrist',t:3,atk:10,hp:45},br4:{n:'별빛 팔찌',s:'wrist',t:4,atk:17,hp:80},br5:{n:'서리 결정 팔찌',s:'wrist',t:5,atk:28,hp:130}});
RC.push({o:'sh1',c:'a',r:2,m:{wood:4,leather:2}},{o:'sh2',c:'a',r:5,m:{ore:4,wood:2}},{o:'sh3',c:'a',r:8,m:{silver:4,ore:2,leather:1}},{o:'sh4',c:'a',r:12,m:{star:2,silver:3,scale:2}},{o:'sh5',c:'a',r:15,m:{mithril:3,frost:3}},
 {o:'br1',c:'e',r:2,m:{leather:2,copper:2,dust:2}},{o:'br2',c:'e',r:5,m:{silver:2,herb:2,dust:3}},{o:'br3',c:'e',r:9,m:{gold:2,moonstone:2,dust:5}},{o:'br4',c:'e',r:12,m:{star:2,gold:2,essence:1}},{o:'br5',c:'e',r:15,m:{frost:2,mithril:2,crystalore:1}});
for(const r of RC.slice(-10))for(const k2 in r.m)if(!MAT[k2])delete r.m[k2];
for(let t=6;t<=20;t++){const a=B['xa'+t];if(!a)continue;const f=Math.pow(1.42,t-5),P0=String(a.n).split(' ')[0],o={hue:a.hue||0,sat:a.sat||1,bri:a.bri||1,set:'t'+t};B['xsh'+t]=Object.assign({},o,{n:`${P0} 방패`,s:'off',t,def:Math.round(34*f),hp:Math.round(200*f)});B['xbr'+t]=Object.assign({},o,{n:`${P0} 팔찌`,s:'wrist',t,atk:Math.round(28*f),hp:Math.round(130*f)});
 const rg=RC.find(x=>x.o==='xg'+t),rr=RC.find(x=>x.o==='xr'+t);if(rg)RC.push({o:'xsh'+t,c:'a',r:rg.r,fl:rg.fl,m:Object.assign({},rg.m)});if(rr)RC.push({o:'xbr'+t,c:'e',r:rr.r,fl:rr.fl,m:Object.assign({},rr.m)})}
function twoHand(){const w=S.eq.weapon,b=w&&B[w.b];return !!(b&&(b.wt==='bow'||b.wt==='staff'||b.g2))}
function shieldOn(){return !!(S.eq.off&&!twoHand())}
function blkCh(){const it=S.eq.off;if(!it||twoHand())return 0;const b=B[it.b];return Math.min(30,6+(b.t||1)*1.6+(it.g||0)+(it.e||0)*.3)}
{const _cs=calcStats;calcStats=function(){if(S&&S.eq.off&&twoHand()){const o=S.eq.off;S.eq.off=null;try{return _cs.apply(this,arguments)}finally{S.eq.off=o}}return _cs.apply(this,arguments)}}
{const _hp2=hurtPlayer;hurtPlayer=function(a,o){if(P&&!(P.inv>0||P.dead>0||P.dash>0)&&Math.random()*100<blkCh()){a*=.35;texts.push({x:PX(P.x,P.y)+14,y:PY(P.x,P.y)-74,s:'막음!',c:'#9fd8ff',t:0,vy:-40});try{sfx('clang',{gap:80})}catch(e){}if(S.eq.off)durWear(['off'],.05)}return _hp2.call(this,a,o)}}
{const _sl=statLines;statLines=function(it){let h=_sl.apply(this,arguments);if(it&&B[it.b]&&B[it.b].s==='off'){const b=B[it.b],ch=Math.min(30,6+(b.t||1)*1.6+(it.g||0)+(it.e||0)*.3);h=h.replace('</dl>',`<dt>막기 확률</dt><dd>${ch.toFixed(1)}% · 막으면 피해 65% 줄임</dd><dt class="sub">같이 쓰는 무기</dt><dd class="sub">검·창 (활·지팡이는 두 손이라 못 써요)</dd></dl>`)}return h}}
{const SHI={};const shIco=(b,g,sz)=>{if(!window.__shieldIco||ART.imgs[41])return null;const k2=(b.t||1)+'_'+(b.hue||0)+'_'+(g|0);if(!(k2 in SHI))SHI[k2]=window.__shieldIco(b.t||1,(b.t||1)>5?(b.hue||0):null,g|0);return SHI[k2]?`<img src="${SHI[k2]}" width="${Math.round(sz*.8)}" height="${sz}" style="object-fit:contain" alt="">`:null};
 const _io2=icoOf;icoOf=function(bid,sz){const b=B[bid];if(b&&b.s==='off'){const h=shIco(b,2,sz||26);if(h)return h}return _io2.apply(this,arguments)};
 const _ii2=icoIt;icoIt=function(it,sz){const b=it&&B[it.b];if(b&&b.s==='off'){const h=shIco(b,it.g,sz||26);if(h)return h}return _ii2.apply(this,arguments)}}
/* 1/1 요청 142: 마을 소품(모루·화덕·가마솥·통·상자 등 16종)을 손그림 소품 그림으로 */
{const PRM={"anvil": [9, 4, 150, 160], "furnace": [184, 4, 136, 160], "cauldron": [364, 4, 111, 160], "barrel": [528, 4, 120, 160], "crates": [4, 176, 160, 156], "cart": [172, 195, 160, 137], "rack": [350, 172, 140, 160], "loom": [516, 172, 144, 160], "anchor": [22, 340, 123, 160], "gemstand": [173, 340, 157, 160], "statue": [381, 340, 77, 160], "runestone": [519, 340, 138, 160], "bell": [16, 508, 136, 160], "herbs": [172, 508, 160, 160], "mannequin": [382, 508, 75, 160], "hide": [524, 508, 128, 160]},PRH={anvil:36,furnace:66,cauldron:46,barrel:42,crates:46,cart:44,rack:56,loom:58,anchor:52,gemstand:46,statue:74,runestone:58,bell:58,herbs:50,mannequin:60,hide:54};let PIM=null;{const im=new Image();im.onload=()=>{PIM=im;TPAT=null;window.__townArtV=(window.__townArtV||0)+1};im.src='./legacy/town/props.png'}
const _tpO=tProp;tProp=function(k,x,y,v){const R=PRM[k];if(!PIM||!R)return _tpO(k,x,y,v);const H=PRH[k]*(.92+((v||0)%1)*.16),W=H*R[2]/R[3];shadow(x,y+2,W*.38,Math.max(5,W*.12));const fl=((v||0)*7%1)<.5&&k!=='statue'&&k!=='gemstand';cx.save();if(fl){cx.translate(x,0);cx.scale(-1,1);cx.translate(-x,0)}cx.drawImage(PIM,R[0],R[1],R[2],R[3],x-W/2,y-H+4,W,H);cx.restore();
 if(k==='furnace'){const f=.7+.3*Math.sin(now*9+v*9);cx.globalCompositeOperation='lighter';cx.globalAlpha=.35*f;circ(x+(fl?-1:1)*W*.08,y-H*.38,W*.2,'#ff8a2a');cx.globalAlpha=1;cx.globalCompositeOperation='source-over';for(let q=0;q<3;q++){const t=(now*.6+q/3+v)%1;cx.globalAlpha=.3*(1-t);circ(x+Math.sin(t*6)*5,y-H-t*44,5+t*11,'#8a8a90');cx.globalAlpha=1}}
 else if(k==='cauldron'){for(let q=0;q<3;q++){const t=(now*.8+q/3+v)%1;cx.globalAlpha=.45*(1-t);circ(x-6+q*6,y-H*.8-t*28,3+t*5,'#a0ffb8');cx.globalAlpha=1}}
 else if(k==='runestone'){cx.globalCompositeOperation='lighter';cx.globalAlpha=.18+.14*Math.sin(now*2.4+v*5);circ(x,y-H*.5,W*.42,'#5ad0ff');cx.globalAlpha=1;cx.globalCompositeOperation='source-over'}}}
/* 1/1 요청 142: 일터 마당 바닥·길 안내 표지판·큰 지도 이름 */

TDRAW.tyard=function(d){const x=PX(d.yx,d.yy),y=PY(d.yx,d.yy),st=TOWN&&TOWN.th&&TOWN.th.wall;const c=st==='wood'?['rgba(150,110,70,.55)','rgba(120,85,50,.5)']:st==='brick'?['rgba(170,120,100,.5)','rgba(130,85,70,.5)']:st==='marble'?['rgba(225,220,210,.6)','rgba(180,175,165,.55)']:['rgba(185,175,155,.55)','rgba(140,132,115,.5)'];const rx=d.r*1.25,ry=d.r*.66;cx.save();cx.fillStyle=c[0];cx.beginPath();cx.ellipse(x,y,rx,ry,0,0,7);cx.fill();cx.strokeStyle=c[1];cx.lineWidth=5;cx.setLineDash([14,9]);cx.beginPath();cx.ellipse(x,y,rx-6,ry-4,0,0,7);cx.stroke();cx.setLineDash([]);const rr3=seeded(Math.floor(d.v*1e6));cx.fillStyle=c[1];for(let q=0;q<26;q++){const a=rr3()*6.283,t=Math.sqrt(rr3())*.9;cx.beginPath();cx.ellipse(x+Math.cos(a)*rx*t,y+Math.sin(a)*ry*t,5+rr3()*7,3+rr3()*4,0,0,7);cx.fill()}cx.restore()};
TDRAW.tguide=function(d){const x=d.px,y=d.py;shadow(x,y+1,12,4);rr(x-3,y-66,6,66,2,'#6a4428');const ways=d.yard?[[d.txt,0,0]]:(d.ways||[]).map(w=>[w[0],PX(w[1],w[2])-x,PY(w[1],w[2])-y]);cx.save();cx.font='15px "Do Hyeon", sans-serif';cx.textBaseline='middle';ways.forEach((w,i)=>{const yy=y-60+i*22,ax=Math.abs(w[1]),ay=Math.abs(w[2]),dir=ax<30&&ay<30?0:ax>=ay*.8?(w[1]<0?-1:1):0,up=dir===0&&ay>=30?(w[2]<0?'▲ ':'▼ '):'',t=up+(dir<0?'◀ ':'')+w[0]+(dir>0?' ▶':''),tw=cx.measureText(t).width+16,bx=dir<0?x-tw+10:dir>0?x-10:x-tw/2;OL='#3a2a1c';rr(bx,yy-9,tw,18,3,d.yard?'#c9a063':'#b58a52');OL=null;cx.fillStyle='#2a1a0c';cx.fillText(t,bx+8,yy+1)});cx.restore()};
{const _tpB=tProp;tProp=function(k,x,y,v,big){if(big){cx.save();cx.translate(x,y);cx.scale(big,big);cx.translate(-x,-y);_tpB(k,x,y,v);cx.restore();return}_tpB(k,x,y,v)};const _tpr=TDRAW.tprop;TDRAW.tprop=function(d){tProp(d.k,d.px,d.py,d.v,d.big)}}
{const _dwm=drawWorldMap;drawWorldMap=function(g,Wd,Hd,full){const o=_dwm(g,Wd,Hd,full);if(!TOWN||WMAP||!o||!full)return o;const T=TOWN;g.save();const lab=(wx,wy,t,c)=>{const [a,b]=mapPt(wx,wy,o.s,o.ox,o.oy);g.font=`${Math.round(13*(window.devicePixelRatio||1))}px "Do Hyeon", sans-serif`;g.textAlign='center';g.textBaseline='middle';g.lineWidth=3;g.strokeStyle='rgba(20,14,8,.85)';g.strokeText(t,a,b);g.fillStyle=c||'#fff3c8';g.fillText(t,a,b)};
 g.save();mapXf(g,o.s,o.ox,o.oy);g.fillStyle='rgba(235,215,160,.55)';for(const Y of T.yards||[]){g.beginPath();g.ellipse(Y.x,Y.y,Y.r,Y.r*.8,0,0,7);g.fill()}g.restore();
 lab(CX,CY,'광장');if(o.s*T.R>150)lab(CX+T.PR+260,CY-T.RW,'상점가','#ffd9a0');if(o.s*T.R>150)for(const Y of T.yards||[])lab(Y.x,Y.y,Y.n,'#d8f0c0');if(T.dg)lab(T.dg.x,T.dg.y-170,'던전 입구','#e0c8ff');g.restore();return o}}
/* 1/1 요청 159: 돈이 모자라면 "골드가 부족해요 · N골드 모자라요" 알림. 골드가 모자라 꺼진 단추도 누르면 알려 준다 */
function goldMsg(need){const d=need!=null?Math.ceil(need-S.gold):0;return d>0?`골드가 부족해요 · ${fmt(d)}골드 모자라요`:'골드가 부족해요'}
{const gNeed=b=>{const t=(b.textContent||'').replace(/\s/g,''),m=t.match(/([\d,.]+)(만)?골드/);if(!m)return 0;let v=parseFloat(m[1].replace(/,/g,''));if(m[2])v*=1e4;return v};
 const conv=root=>{for(const b of root.querySelectorAll('button[disabled]')){const v=gNeed(b);if(v>0&&S&&S.gold<v){b.removeAttribute('disabled');b.classList.add('gdis');b.dataset.gneed=v}}};
 new MutationObserver(ms=>{for(const m of ms)for(const n of m.addedNodes)if(n.nodeType===1){if(n.matches&&n.matches('button[disabled]'))conv(n.parentNode||n);else conv(n)}}).observe(document.body,{childList:true,subtree:true});
 window.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('button.gdis');if(!b)return;const v=+b.dataset.gneed;if(S&&S.gold>=v){b.classList.remove('gdis');return}e.stopPropagation();e.preventDefault();toast(goldMsg(v),'#ffb3b3');try{sfx('err')}catch(_){}},true)}
LGR.ART=()=>ART;LGR.icoAlias=()=>icoAlias;LGR.startCraft=()=>startCraft;LGR.PETS=()=>PETS;LGR.save=()=>save;LGR.dexHits=()=>dexHits;LGR.MG=()=>MG;LGR.bpT=()=>({bpDo,bpLearn,fin:()=>finishCraft(),mg:()=>MG,tab:TAB});
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-a="dxt"],[data-a="bplearn"]');if(!b)return;e.stopPropagation();if(b.dataset.a==='dxt'){window.DXT=b.dataset.k;const r=document.getElementById('dexR');if(r)r.innerHTML=dexRes()}else{bpLearn(+b.dataset.k);renderP()}},true);
/* ================= 1/1 요청: 상점 '특산품' 코너 — 상점에서만 살 수 있는 물건으로 골드를 쓸 곳을 늘린다 =================
   값은 그 마을 지역의 '1분 사냥 수입'(incMin)을 기준으로 잡는다. 마을에서 쓴 골드만큼 그 구역 명성이 오르고, 명성이 오르면 고급 상품이 열린다. */
Object.assign(CON,{home:['귀환 두루마리','던전에서 바로 마을로 (가 본 방·연 문은 그대로)'],tp:['순간이동 두루마리','가장 높이 올라간 층의 던전 입구로 바로 이동']});
Object.assign(CONV,{home:40,tp:90});
Object.assign(ICA,{sp_fa:{a:'elix',h:-20,s:1.2},sp_fa2:{a:'elix',h:-40,s:1.5,b:1.1},sp_fd:{a:'pot1',h:150,s:.8},sp_fd2:{a:'pot1',h:170,s:1.2,b:1.1},sp_fg:{a:'luck',h:60},sp_fs:{a:'frostpot',h:-60,s:1.2},sp_fe:{a:'pot2',h:40,s:1.4,b:1.15},home:{a:'rune2',h:90},tp:{a:'rune3',h:200},sp_th:{a:'tl4',h:30,s:1.4,b:1.15},sp_tk:{a:'tl4',h:-30,s:1.3}});
const FOODS={fa:{n:'장인의 고기 스튜',d:'30분 동안 공격력 +15%',st:'atkP',v:15,m:6},fa2:{n:'명인의 특제 스튜',d:'30분 동안 공격력 +25%',st:'atkP',v:25,m:12,rep:2,g:'fa'},
 fd:{n:'단단한 호밀빵',d:'30분 동안 방어력 +15%',st:'defP',v:15,m:6},fd2:{n:'무쇠 장인 도시락',d:'30분 동안 방어력 +25%',st:'defP',v:25,m:12,rep:2,g:'fd'},
 fg:{n:'약초꾼의 차',d:'30분 동안 채집량 +50%',st:'gat',v:50,m:4},fs:{n:'바람 사탕',d:'30분 동안 이동 속도 +15%',st:'mspd',v:15,m:4},fe:{n:'별꿀 케이크',d:'30분 동안 경험치 +20%',st:'exp',v:20,m:10,rep:3}};
const REPN=['처음 온 손님','단골','믿을 만한 손님','상회 친구','명예 고객','전설의 후원자'],REPH=[0,.5,1.5,3,6,10];
function fbOn(k){return S.fb&&S.fb[k]>Date.now()}
function fbVal(st){let v=0;for(const k in FOODS){const f=FOODS[k];if(f.st===st&&fbOn(f.g||k))v=Math.max(v,S.fbv&&S.fbv[f.g||k]||f.v)}return v}
function spBand(zi){const F=zFloor(ZONES[zi]);return bandOf(F?F.f:1)||BANDS[0]}
function repOf(zi){const b=spBand(zi);S.rep=S.rep||{};const h=(S.rep[b.a]||0);let L=0;while(L<5&&h>=REPH[L+1])L++;return{L,h,b,next:L<5?REPH[L+1]:null}}
function repAdd(zi,gold){if(gold<=0)return;const b=spBand(zi),z=ZONES[zi];S.rep=S.rep||{};const L0=repOf(zi).L;S.rep[b.a]=(S.rep[b.a]||0)+gold/(incMin(z.lv)*60);const L1=repOf(zi).L;if(L1>L0){toast(`${b.n} 명성 ${L1}단계 「${REPN[L1]}」! 특산품 코너에 새 물건이 열렸어요`,'#ffd34a');sfx('rank')}}
function honorKey(zi,s){const F=zFloor(ZONES[zi]);const t=tierOfFloor(F?F.f:1);const ks=Object.keys(B).filter(k=>B[k].s===s&&!B[k].boss);ks.sort((a,b)=>Math.abs(B[a].t-t)-Math.abs(B[b].t-t)||B[b].t-B[a].t);return ks[0]}
function spGoods(zi){const z=ZONES[zi],m=incMin(z.lv),R=repOf(zi).L,d=gDay(),r=seeded(zi*131+d*17+3);const L=[];
 for(const k in FOODS){const f=FOODS[k];L.push({k:'f_'+k,id:k,kind:'food',n:f.n,d:f.d,ic:'sp_'+k,pr:Math.round(m*f.m),rep:f.rep||0})}
 L.push({k:'c_home',id:'home',kind:'con',n:CON.home[0],d:CON.home[1],ic:'home',pr:Math.round(m*1.5),rep:0});
 L.push({k:'c_tp',id:'tp',kind:'con',n:CON.tp[0],d:CON.tp[1],ic:'tp',pr:Math.round(m*3),rep:1});
 L.push({k:'t_th',id:'th',kind:'tool',n:'상회 장인 망치',d:'영구 · 무기·방어구 제작 때 놓침이 「좋음」으로 바뀔 확률 +6% (한 번만 사요)',ic:'sp_th',pr:Math.round(m*90),rep:1,once:1});
 L.push({k:'t_tk',id:'tk',kind:'tool',n:'상회 곡괭이 손잡이',d:'영구 · 채집 속도 +20% (한 번만 사요)',ic:'sp_tk',pr:Math.round(m*60),rep:0,once:1});
 const hg=R>=5?4:R>=4?3:2,hm=[0,0,45,120,300][hg];
 L.push({k:'h_ring',id:'ring',kind:'honor',n:`${spBand(zi).n.replace(/대$/,'')} 명예 반지`,d:`${GR[hg].n} 등급 · 이 구역 상점에서만 파는 반지 · 명성이 오를수록 좋은 등급 (하루 1개)`,ic:honorKey(zi,'ring'),pr:Math.round(m*hm),rep:1,daily:1,g:hg});
 L.push({k:'h_neck',id:'neck',kind:'honor',n:`${spBand(zi).n.replace(/대$/,'')} 명예 목걸이`,d:`${GR[hg].n} 등급 · 이 구역 상점에서만 파는 목걸이 (하루 1개)`,ic:honorKey(zi,'neck'),pr:Math.round(m*hm*1.1),rep:2,daily:1,g:hg});
 const deals=L.filter(o=>o.kind==='food'||o.kind==='con');const dl=deals[Math.floor(r()*deals.length)];if(dl){dl.deal=1;dl.pr0=dl.pr;dl.pr=Math.round(dl.pr*.7)}
 return L}
function spBought(zi){S.spb=S.spb||{};const key=zi+':'+gDay();if(S.spb.k!==key)S.spb={k:key,ids:{}};return S.spb.ids}
let SPP=null;
function spHtml(zi){const z=ZONES[zi],R=repOf(zi),G=spGoods(zi),bo=spBought(zi);S.spt=S.spt||{};
 let h=`<div class="card sprep"><div class="row"><span class="cbig">🏅</span><div class="sp"><h3 style="margin:0">${esc(R.b.n)} 명성 ${R.L}단계 · ${REPN[R.L]}</h3><div class="muted">이 구역 마을에서 골드를 쓸수록 명성이 올라요. 명성이 오르면 고급 음식, 순간이동 두루마리, 좋은 등급의 명예 장신구가 열려요.</div></div></div>${R.next!=null?`<div class="rpb"><i style="width:${Math.min(100,(R.h-REPH[R.L])/(R.next-REPH[R.L])*100)}%"></i></div><div class="muted" style="font-size:12px">다음 단계까지 약 ${fmt(Math.max(0,Math.ceil((R.next-R.h)*incMin(z.lv)*60)))}골드 더 쓰기</div>`:'<div class="muted">최고 명성이에요</div>'}</div>`;
 const dl=G.find(o=>o.deal);if(dl)h+=`<div class="card spdeal"><div class="row"><span class="dtag">오늘의 특가 30%</span><span class="sp">${artIco(dl.ic,34)||''} <b>${esc(dl.n)}</b></span><s class="muted">${fmt(dl.pr0)}</s>&nbsp;<b>${gold(dl.pr)}</b></div></div>`;
 const act=[];for(const k in FOODS)if(fbOn(k))act.push(`${FOODS[k].n} ${Math.ceil((S.fb[k]-Date.now())/60000)}분`);if(act.length)h+=`<div class="card"><b>먹은 음식</b> <span class="muted">${act.join(' · ')}</span></div>`;
 const grp=[['음식 (30분 버프)',o=>o.kind==='food'],['두루마리',o=>o.kind==='con'],['상회 도구 (영구)',o=>o.kind==='tool'],['명예 장신구 (이 구역 한정)',o=>o.kind==='honor']];
 for(const [gn,f] of grp){const its=G.filter(f);h+=`<div class="card"><h3>${gn}</h3><div class="grid shg2">${its.map(o=>{const lock=o.rep>R.L,sold=(o.once&&S.spt[o.id])||(o.daily&&bo[o.k]);return shTile({a:'sppick',k:o.k,c:lock?'#999':o.kind==='honor'?GR[o.g].c:'#c98a2a',ico:(lock?'<span class="lk">🔒</span>':'')+(artIco(o.ic,40)||icoOf(o.ic,40)),n:o.n,pr:lock?`명성 ${o.rep}`:gold(o.pr),badge:o.kind==='con'&&S.con[o.id]?'×'+S.con[o.id]:o.deal?'특가':'',bc:o.deal?'nd':'',sold,sel:SPP===o.k})}).join('')}</div></div>`}
 const o=SPP&&G.find(x=>x.k===SPP);if(o){const lock=o.rep>R.L,sold=(o.once&&S.spt[o.id])||(o.daily&&bo[o.k]);let btn='';if(lock)btn=`<span class="muted">명성 ${o.rep}단계 「${REPN[o.rep]}」부터 살 수 있어요</span>`;else if(sold)btn=`<span class="muted">${o.once?'이미 가지고 있어요':'오늘은 다 팔렸어요 · 내일 다시 들어와요'}</span>`;else{const ns=o.kind==='con'?[1,5]:o.kind==='food'?[1,3]:[1];btn=ns.map(n=>`<button class="btn shbuyb" data-a="spbuy" data-k="${o.k}" data-n="${n}">${n>1?n+'개 ':''}구매 ${gold(o.pr*n)}</button>`).join('')}
  h+=`<div class="selsheet shsheet"><button class="selx" data-a="sppick" data-k="${o.k}" aria-label="닫기">✕</button><div class="row"><span class="cbig">${artIco(o.ic,60)||icoOf(o.ic,60)}</span><div class="sp"><h3 style="margin:0">${esc(o.n)}</h3><div class="muted">${o.kind==='con'?`가지고 있는 것 ${S.con[o.id]||0}개`:o.kind==='honor'?`${GR[o.g].n} 등급`:o.kind==='tool'?'영구 효과':'먹으면 바로 효과'}</div></div></div><p>${esc(o.d)}</p><div class="btns">${btn}</div></div>`}
 return h}
function spBuy(zi,k,n){const o=spGoods(zi).find(x=>x.k===k);if(!o)return;const R=repOf(zi);if(o.rep>R.L){toast(`명성 ${o.rep}단계부터 살 수 있어요`);return}S.spt=S.spt||{};const bo=spBought(zi);if((o.once&&S.spt[o.id])||(o.daily&&bo[o.k]))return;n=Math.max(1,n|0);const pr=o.pr*n;if(S.gold<pr){toast(goldMsg(pr),'#ffb3b3');return}
 S.gold-=pr;repAdd(zi,pr);
 if(o.kind==='food'){const f=FOODS[o.id],key=f.g||o.id;S.fb=S.fb||{};S.fbv=S.fbv||{};const base=Math.max(Date.now(),S.fb[key]||0);S.fb[key]=base+30*60000*n;S.fbv[key]=Math.max(fbOn(key)?S.fbv[key]||0:0,f.v);recompute();toast(`${f.n} 먹었어요 · ${f.d.replace('30분',(30*n)+'분')}`,'#ffb36b');sfx('potion',{gap:0})}
 else if(o.kind==='con'){S.con[o.id]=(S.con[o.id]||0)+n;toast(`${o.n} ${n}개 샀어요 · 가방 › 소모품에서 써요`)}
 else if(o.kind==='tool'){S.spt[o.id]=1;toast(`${o.n}을(를) 손에 넣었어요 · ${o.d.split('(')[0]}`,'#ffd34a');sfx('rank')}
 else if(o.kind==='honor'){const it=mkItem(o.ic,o.g,{});it.nm=o.n;it.bp=pr;it.hx=1;it.nw=1;S.newb=(S.newb||0)+1;S.bag.push(it);bo[o.k]=1;toast(`${o.n} [${GR[o.g].n}] 샀어요 · 가방에서 껴 보세요`,GR[o.g].c);sfx('legend')}
 else sfx('loot')}
function useScroll(k){const z=ZONES[S.zone];if(k==='home'){if(!z.dun){toast('던전 안에서 쓸 수 있어요');return false}P.toTownMsg='귀환 두루마리로 마을에 돌아왔어요 · 가 본 방과 연 문은 그대로예요';P.toTown=1;sfx('rune',{gap:0});try{closeP()}catch(e){}return true}
 if(k==='tp'){const F=FLOORS[maxFloor()-1];if(!F){return false}if(S.zone===F.dun){toast('이미 그 층에 있어요');return false}enterZone(F.dun);toast(`${F.f}층 던전 입구로 순간이동했어요`,'#c9b3ff');sfx('rune',{gap:0});try{closeP()}catch(e){}return true}return false}
/* 음식 버프를 능력치·경험치·채집에 반영 */
{const _ex=extraStats;extraStats=function(st){_ex(st);st.atkP+=fbVal('atkP');st.defP+=fbVal('defP');st.mspd=(st.mspd||0)+fbVal('mspd');if(S.spt&&S.spt.tk)st.gspd=(st.gspd||0)+20}}
{const _ge=gainExp;gainExp=function(x){const v=fbVal('exp');return _ge(v?Math.round(x*(1+v/100)):x)}}
{const _am=addMat;let gat=false;const _fg=finishGather;finishGather=function(n){gat=true;try{return _fg(n)}finally{gat=false}};addMat=function(k,c,...a){if(gat){const v=fbVal('gat');if(v)c=Math.round(c*(1+v/100)+(Math.random()<(c*v/100)%1?1:0))}return _am(k,c,...a)}}
{const _mg2=mgNext;mgNext=function(s,label){if(s===0&&S.spt&&S.spt.th&&MG&&MG.r&&(MG.r.c==='w'||MG.r.c==='a')&&Math.random()<.06){s=1;label='장인 망치!'}return _mg2(s,label)}}
{let _fbT=0;const _et=econTick;econTick=function(dt){_et(dt);_fbT+=dt;if(_fbT>1){_fbT=0;S.fbs=S.fbs||{};let ch=false;for(const k in FOODS){const on=!!fbOn(k);if(!!S.fbs[k]!==on){S.fbs[k]=on;ch=true;if(!on)toast(`${FOODS[k].n} 효과가 끝났어요`,'#cfc3a8')}}if(ch)recompute()}}}
/* 상점 탭에 '특산품' 추가, 마을 상점에서 쓴 골드도 명성에 더함 */
{const _ps=pShop;pShop=function(){if(SHT!=='sp2')return _ps();const full=_ps();const i=full.indexOf('<div class="tabs shtabs">');const j=i<0?-1:full.indexOf('</div>',i);return(j<0?'':full.slice(0,j+6))+spHtml(townZ())}}
{const _sc=shopClick;shopClick=function(a,b){const zi=townZ();if(a==='sppick'){SPP=SPP===b.dataset.k?null:b.dataset.k;return true}if(a==='spbuy'){spBuy(zi,b.dataset.k,+b.dataset.n||1);return true}if(a==='sht'&&b.dataset.k==='sp2'){SHT='sp2';SPP=null;return true}const g0=S.gold;const r=_sc(a,b);if(S.gold<g0&&(SHT==='town'||SHT==='spc'))repAdd(zi,g0-S.gold);return r}}
{const _op=openP;openP=function(...a){try{pbanHide()}catch(e){}return _op(...a)}}
/* 1/1 밸런스: 특별 서비스·강화비는 '가장 높이 올라간 층의 1분 수입'에 맞춘 최저값을 둔다(10배 값보다 싸지지 않게) */
function topInc(){const F=FLOORS[maxFloor()-1];return incMin(F?ZONES[F.field].lv:1)}
{const _w=wardCost;wardCost=function(){return Math.round(Math.max(_w(),topInc()*10*(1+topE()/10)))}}
{const _f=fateCost;fateCost=function(){return Math.round(Math.max(_f(),topInc()*15))}}
{const _r=rrCost;rrCost=function(it){const locked=Object.values(RRL).filter(Boolean).length;return Math.round(Math.max(_r(it),topInc()*8*(locked?2+locked:1)))}}
{const _ws=wsCost;wsCost=function(k){return Math.round(Math.max(_ws(k),topInc()*15*Math.pow(2.05,wsL(k))))}}
{const _en=enCost;enCost=function(it){const c=_en(it),e=it.e|0;c.g=Math.round(Math.max(c.g,topInc()*.2*Math.pow(e+1,1.5)*(1+Math.max(0,e-9)*.3)*(tpk('bless')?.6:1)));return c}}
/* 1/1 요청(134): 콤보 혜택 — 낮은 콤보에도 작은 버프, 100콤보마다 강한 일격. 연속 처치 보상(KS)과는 따로 간다 */
const CBL=[{n:10,nm:'기세',d:'공격 속도 +5%',st:{aspd:5}},{n:30,nm:'열기',d:'공격 속도 +8% · 치명타 +5%',st:{aspd:8,crit:5}},{n:50,nm:'폭주',d:'공격력 +10% · 공격 속도 +10% · 치명타 +8%',st:{atkP:10,aspd:10,crit:8}}];
function cbLv(){let L=0;for(let i=0;i<CBL.length;i++)if(CB.n>=CBL[i].n)L=i+1;return L}
function cbNext(){const n=CB.n;for(const c of CBL)if(n<c.n)return{n:c.n,nm:c.nm};return{n:Math.floor(n/100)*100+100,nm:'별빛 일격'}}
let CBLV=0;
{const _ex2=extraStats;extraStats=function(st){_ex2(st);const L=typeof CB!=='undefined'?cbLv():0;if(L){const o=CBL[L-1].st;for(const k in o)st[k]=(st[k]||0)+o[k]}if(P&&P.sfT>now)st.atkP+=20}}
function cbCheck(){const L=cbLv();if(L!==CBLV){const up=L>CBLV;CBLV=L;recompute();if(up&&L){const c=CBL[L-1];mkShow(`${c.n}콤보 · ${c.nm}! ${c.d}`,1);sfx('rank',{gap:0})}}}
{const _ch=comboHit;comboHit=function(m){_ch(m);cbCheck();if(CB.n%100===0){P.starHit=1;P.sfT=now+10;S.cbBest=Math.max(S.cbBest||0,CB.n);recompute();mkShow(`${CB.n}콤보! 다음 공격은 별빛 일격 · 10초 동안 공격력 +20% · 드랍·경험치 +${Math.min(20,CB.n/100*5)}%`,1);sfx('legend',{gap:0});flash=.25;flashC='#ffe08a'}cbNextShow()}}
{const _ct=comboTick;comboTick=function(dt){const had=CB.n;_ct(dt);if(had&&!CB.n){cbCheck();cbNextShow()}}}
{const _hm=hitMob;hitMob=function(m,mult,sk){if(P&&P.starHit&&m&&!m.dead){P.starHit=0;const big=mult*3*Math.max(1.5,ST.cdmg/100);wtext(m.x,m.y,m.r*3,'별빛 일격!','#ffe08a',{big:1});burst(m.x,m.y,m.r,40,['#ffe08a','#fff','#ffd34a','#9fe3ff'],340);shake=Math.max(shake,.35);hitstop=Math.max(hitstop,.12);for(const o of mobs)if(o!==m&&!o.dead&&Math.hypot(o.x-m.x,o.y-m.y)<170)_hm(o,mult*1.5,sk);return _hm(m,big,sk)}return _hm(m,mult,sk)}}
/* 100콤보 이상이면 드랍·경험치 조금 더 (최대 +20%) */
function cbBonus(){return CB.n>=100?Math.min(.2,Math.floor(CB.n/100)*.05):0}
{const _ge2=gainExp;gainExp=function(x){const b=cbBonus();return _ge2(b?Math.round(x*(1+b)):x)}}
function cbNextShow(){const el=$('combo');if(!el)return;let t=el.querySelector('em');if(!t){t=document.createElement('em');el.appendChild(t)}if(CB.n<3){t.textContent='';return}const nx=cbNext(),L=cbLv();t.innerHTML=`${L?`<i>${CBL[L-1].nm}</i> `:''}다음 ${nx.n} · ${nx.nm}`}
/* 1/1 요청(141): 보스는 쓰러뜨리고 1시간 뒤에 다시 나타난다(게임을 꺼도 시간이 흐름). 남은 시간은 화면 위·탑 지도에 보인다. 보스 전리품도 좋게 */
Object.assign(MAT,{bsoul:['보스의 영혼석','#ff5c8a']});if(typeof MATV!=='undefined')MATV.bsoul=MATV.bsoul||400;
const BRESP=3600e3;
function bossLeft(zi){return S&&S.bossT&&S.bossT[zi]?Math.max(0,S.bossT[zi]-Date.now()):0}
function mmss(ms){const s=Math.ceil(ms/1000),m=Math.floor(s/60);return m>=60?`${Math.floor(m/60)}시간 ${m%60}분`:`${m}:${String(s%60).padStart(2,'0')}`}
function bossChips(F){const a=bossLeft(F.field),b=bossLeft(F.dun);let h='';if(a)h+=` <span class="chip bcd">필드 보스 ${mmss(a)}</span>`;if(b)h+=` <span class="chip bcd">층 보스 ${mmss(b)}</span>`;return h}
{const _sm=spawnMob;spawnMob=function(boss,near){if(boss&&bossLeft(S.zone)>0){const k='bcdT'+S.zone;if(!window[k]||Date.now()-window[k]>20000){window[k]=Date.now();toast(`보스가 쉬는 중이에요 · ${mmss(bossLeft(S.zone))} 뒤에 다시 나타나요`,'#ffb3a0')}return null}return _sm(boss,near)}}
{const _km=killMob;killMob=function(m,sk){const b=m&&m.boss&&!m.minion;_km(m,sk);if(b){S.bossT=S.bossT||{};S.bossT[S.zone]=Date.now()+BRESP;const z=ZONES[S.zone];const n=z.dun?ri(2,4):ri(1,2);addMat('bsoul',n,m.x,m.y);setTimeout(()=>toast(`보스의 영혼석 ${n}개 · 보스는 1시간 뒤에 다시 나타나요`,'#ff8fb1'),900);try{save()}catch(e){}}}}
{const _ll=lairLeft;lairLeft=function(){const b=bossLeft(S.zone)/1000;return Math.max(_ll(),b)}}
/* 1/1 요청(152): 삼성 인터넷(갤럭시의 앱 안 브라우저 포함)은 사이트가 막을 수 없는 '강제 다크'를 칠한다. 그때만 끄는 방법을 한 번 알려 준다 */
function dkTip(force){try{const sam=/SamsungBrowser/i.test(navigator.userAgent),dk=matchMedia('(prefers-color-scheme: dark)').matches;if(!force&&(!sam||!dk))return;if(!force&&localStorage.getItem('sf_dktip'))return;let d=document.getElementById('dkTip');if(!d){d=document.createElement('div');d.id='dkTip';document.body.appendChild(d)}
 d.innerHTML=`<div class="dkb"><b>화면이 어둡게 보이나요?</b><p>지금 쓰시는 <b>삼성 인터넷</b>이 폰 다크 모드일 때 모든 사이트를 억지로 어둡게 칠해요. 사이트 쪽에서는 이걸 끌 수 없어서, 아래 둘 중 하나를 해 주시면 원래 밝은 색으로 보여요.</p><ol><li>삼성 인터넷 메뉴(≡ 또는 ⋮) → <b>설정</b> → <b>실험실</b> → <b>「웹사이트 다크 테마 사용」</b> 켜기</li><li>또는 같은 메뉴에서 <b>라이트 모드</b>로 바꾸기 (폰 다크 모드는 그대로 둬도 돼요)</li></ol><p class="muted">크롬으로 열면 폰 다크 모드여도 밝게 보여요.</p><button data-dkx>알겠어요</button></div>`;
 d.className='on';d.onclick=e=>{if(e.target.closest('[data-dkx]')||e.target===d){d.className='';localStorage.setItem('sf_dktip','1')}}}catch(e){}}
setTimeout(()=>dkTip(false),2500);
/* 1/1 요청(154): 두 손가락 벌리기·오므리기로 화면 확대·축소 (PC는 마우스 휠). 게임 화면에서만, 창이 열려 있으면 안 먹음. 확대하는 동안 이동 패드는 멈춤 */
{const pzP=new Map();let pz=null,wT=0;const pOpen=()=>{const p=$('panel');return !!(p&&!p.hidden)||!$('intro').hidden};
 const setZ=z=>{if(!S)return;S.zoom=Math.max(ZMIN,Math.min(ZMAX,Math.round(z*100)/100));const b=$('zoomB');if(b)b.textContent=zoomLbl()};
 const lazySave=()=>{clearTimeout(wT);wT=setTimeout(()=>{try{save()}catch(x){}},400)};
 const pd=()=>{const [a,b]=[...pzP.values()];return Math.hypot(a.x-b.x,a.y-b.y)};
 cv.addEventListener('pointerdown',e=>{if(e.pointerType!=='touch')return;pzP.set(e.pointerId,{x:e.clientX,y:e.clientY});if(pzP.size===2&&!pOpen()&&S){pz={d:Math.max(20,pd()),z:S.zoom||1};joy.id=null;joy.x=joy.y=0;tp.id=null}},true);
 cv.addEventListener('pointermove',e=>{const q=pzP.get(e.pointerId);if(!q)return;q.x=e.clientX;q.y=e.clientY;if(pz&&pzP.size>=2){setZ(pz.z*pd()/pz.d);e.stopImmediatePropagation()}},true);
 const up=e=>{if(!pzP.delete(e.pointerId))return;if(pz&&pzP.size<2){pz=null;lazySave();toast('화면 배율 '+Math.round((S.zoom||1)*100)+'%')}};
 cv.addEventListener('pointerup',up,true);cv.addEventListener('pointercancel',up,true);
 for(const ev of ['gesturestart','gesturechange','gestureend'])document.addEventListener(ev,e=>e.preventDefault(),{passive:false});
 document.addEventListener('touchmove',e=>{if(e.touches.length>1&&!e.target.closest('#panel'))e.preventDefault()},{passive:false});
 cv.addEventListener('wheel',e=>{if(pOpen()||!S)return;e.preventDefault();setZ((S.zoom||1)*Math.exp(-e.deltaY*.0015));lazySave()},{passive:false});
 window.addEventListener('wheel',e=>{if(e.ctrlKey)e.preventDefault()},{passive:false});
 LGR.setZ=()=>setZ;}
window.__introReady=1;if(typeof S!=='undefined'&&S)try{introPanes()}catch(e){diagErr('시작 화면 오류: '+e.message)}
/* ================= 온라인(online.js)과 잇는 창구: 방·채팅·거래·같이 하기 (1월 1일) =================
   online.js 는 이 창구로만 게임 값을 읽고 바꾼다. 말풍선·이름표는 renderLabels 뒤(월드 좌표)에 그린다. */
{const _rl=renderLabels;renderLabels=function(){_rl.apply(this,arguments);const N_=window.SFNET;if(N_&&N_.draw)try{N_.draw(cx,now)}catch(e){}}}
{const _fc3=finishCraft;finishCraft=function(){_fc3.apply(this,arguments);const R=MG&&MG.res;if(R&&R.it)NET.emit('craft:done',{it:R.it})}}
{const _rd=reqDone;reqDone=function(i){const q=S.req&&S.req[i];_rd.apply(this,arguments);if(q&&!(S.req||[]).includes(q))NET.emit('req:done',{})}}
/* 1/1 요청 163: 양손검 — 검술로 성장하는 두 손 무기. 한손검보다 공격력 40% 높고 더 넓게 베지만 방패는 못 든다. 검 스킬 그대로 씀 */
{const GS0=[['gs1','나무 양손검',1],['gs2','청동 양손검',2],['gs3','은빛 대검',3],['gs4','별철 대검',4],['gs5','서리 대검',5]];
 for(const[k,n,t]of GS0){const sb=B['sw'+t];B[k]={n,s:'weapon',wt:'sword',g2:1,t,atk:Math.round(sb.atk*1.4)}}
 for(const[k,,t]of GS0){const r=RC.find(x=>x.o==='sw'+t);if(r){const m={};for(const q in r.m)m[q]=Math.ceil(r.m[q]*1.5);RC.push({o:k,c:'w',r:r.r+1,m})}}
 for(let t=6;t<=20;t++){const sb=B['xs'+t];if(!sb)continue;B['xd'+t]=Object.assign({},sb,{n:sb.n.replace(/검$/,'대검'),g2:1,atk:Math.round(sb.atk*1.4),art:'gs5'});const r=RC.find(x=>x.o==='xs'+t);if(r){const m={};for(const q in r.m)m[q]=Math.ceil(r.m[q]*1.5);RC.push({o:'xd'+t,c:'w',r:r.r,fl:r.fl,m})}}
 Object.assign(WN,{gsword:'양손검'});
 const _sl3=statLines;statLines=function(it){let h=_sl3.apply(this,arguments);const b=it&&B[it.b];if(b&&b.g2)h=h.replace('</dl>','<dt class="sub">두 손 무기</dt><dd class="sub">공격력이 한손검보다 40% 높고, 방패는 들 수 없어요</dd></dl>');return h}}
/* 1/1 요청 165: 비법 — 재료 그림을 누르면 가진 재료를 솥에 넣는다(찾은 비법은 그림을 누르면 한 번에 다 넣기). 없으면 모자란 재료를 알려 준다 */
{const need=(m)=>{const lack=Object.entries(m).filter(([k,q])=>(S.mat[k]||0)<q).map(([k,q])=>`${MAT[k][0]} ${q-(S.mat[k]||0)}개`);return lack};
 document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-a="xput"],[data-a="xfill"],[data-a="xhint"]');if(!b)return;e.stopPropagation();e.preventDefault();const a=b.dataset.a;
  if(a==='xput'){const k=b.dataset.k,n=+b.dataset.n||1,have=S.mat[k]||0;if(!have){toast(`재료가 부족해요 · ${MAT[k][0]}이(가) 없어요`,'#ffb3b3');return}XP[k]=b.dataset.n?Math.min(have,n):Math.min(have,(XP[k]||0)+1);toast(`${MAT[k][0]} ${XP[k]}개를 솥에 넣었어요`,'#c9b6ff')}
  else if(a==='xfill'){const r=HR[+b.dataset.k];if(!r)return;const lack=need(r.m);if(lack.length){toast('재료가 부족해요 · '+lack.join(', ')+' 모자라요','#ffb3b3');return}XP={};for(const k in r.m)XP[k]=r.m[k];toast(`'${r.n}' 재료를 솥에 넣었어요 · 섞어 보기를 누르세요`,'#c9b6ff')}
  else{const r=HR[+b.dataset.k];if(!r)return;const n=(S.hrh&&S.hrh[r.id])|0,ks=Object.keys(r.m),shown=ks.slice(0,Math.min(ks.length-1,Math.max(1,n)));const got=shown.filter(k=>(S.mat[k]||0)>0);if(!got.length){toast('재료가 부족해요 · 아는 재료를 갖고 있지 않아요','#ffb3b3');return}for(const k of got)XP[k]=Math.max(XP[k]||0,1);toast(`아는 재료 ${got.map(k=>MAT[k][0]).join('·')}를 솥에 넣었어요 · 나머지는 찾아보세요`,'#c9b6ff')}
  try{sfx('click')}catch(_){}renderP()},true)}
/* 1/1 요청 164: 스킬 포인트 — 레벨이 오를수록 포인트가 더 든다(1~10레벨 1점, 11~20 2점, 21~30 3점). 공격 스킬 최대 30, 패시브 최대 20, 궁극기(100·300·500·800레벨) 최대 5(한 번에 5점). 새 패시브 4개. 바뀐 규칙에 맞춰 예전 포인트는 한 번 모두 돌려준다 */
Object.assign(PSV,{
 p_regen:{g:'전투',n:'회복력',mx:10,lv:20,d:l=>`1초마다 최대 체력의 ${(l*.1).toFixed(1)}% 회복`},
 p_dodge:{g:'전투',n:'날렵한 몸놀림',mx:10,lv:25,d:l=>`공격을 ${(l*.8).toFixed(1)}% 확률로 피해요`},
 p_boss:{g:'전투',n:'거인 사냥꾼',mx:10,lv:40,d:l=>`보스·중간 보스에게 주는 피해 +${l*4}%`},
 c_dur:{g:'제작',n:'장비 손질',mx:10,lv:15,d:l=>`장비 내구도가 ${l*4}% 덜 닳아요`}});
PSK.length=0;PSK.push(...Object.keys(PSV));
const ULT={u_star:{n:'별빛 대폭발',lv:100,cd:60,d:'둘레의 모든 적에게 엄청난 별빛 폭발 (위력 900%)'},u_time:{n:'시간 멈춤',lv:300,cd:90,d:'둘레 500 안의 적을 4초 동안 멈춰요'},u_forge:{n:'대장장이의 분노',lv:500,cd:120,d:'15초 동안 공격력 +80%, 공격속도 +40%'},u_meteor:{n:'별똥비',lv:800,cd:100,d:'앞쪽 넓은 곳에 별똥별 20개를 떨어뜨려요 (한 개 위력 350%)'}};
for(const k in ULT){AS[k]={n:ULT[k].n,t:'sword',r:1,cd:ULT[k].cd,d:ULT[k].d,ult:1};if(!ASK.includes(k))ASK.push(k)}
Object.assign(SKIA,{u_star:'star',u_time:'frostring',u_forge:'whirl',u_meteor:'meteor'});
const SPMX=k=>AS[k]?(AS[k].ult?5:30):PSV[k]?PSV[k].mx*2:0;
const spCost=(k,l)=>AS[k]&&AS[k].ult?5:1+Math.floor(l/10);
const spSpent=(k,l)=>{let n=0;for(let i=AS[k]&&AS[k].b?1:0;i<l;i++)n+=spCost(k,i);return n};
const spEarned=lv=>lv+Math.floor(lv/10)*2;
{const _r=asReq;asReq=function(k){return AS[k]&&AS[k].ult?ULT[k].lv:_r(k)}}
/* 패시브 11레벨부터는 한 레벨이 0.6레벨 만큼 */
{const _p=psv;psv=function(k){const l=spLv(k);if(!l)return 0;const e=l<=10?l:10+(l-10)*.6,p=PSV[k];return e+(p&&p.tw&&typeof tpk==='function'&&tpk(p.tw)?2:0)}}
{const _cd2=asCd;asCd=function(k){if(AS[k]&&AS[k].ult)return AS[k].cd*(1-.06*(spLv(k)-1));return AS[k].cd*Math.max(.55,1-.03*(asR(k)-1))*(1-psv('p_cd')*.02)}}
let SPMG=0;function spMigrate(){if(!S||S.spv===2||SPMG)return;SPMG=1;S.spv=2;const base=Object.fromEntries(Object.entries(S.spl||{}).filter(([x])=>AS[x]&&AS[x].b).map(([x])=>[x,1]));const had=Object.keys(S.spl||{}).some(x=>!(AS[x]&&AS[x].b));S.spl=base;S.sp=spEarned(S.lv);S.slots=S.slots.map(x=>x&&asLearned(x)?x:null);SPMG=0;if(had)setTimeout(()=>toast(`스킬 포인트 규칙이 바뀌어 포인트 ${S.sp}점을 모두 돌려드렸어요 · 스킬 창에서 다시 배워요`,'#9be7ff'),2500);try{recompute()}catch(e){}}
{const _si=spInit;spInit=function(){_si();if(S&&S.spv!==2&&S.spl)spMigrate()}}
{const _ex2=extraStats;extraStats=function(st){_ex2(st);if(P&&P.uforge>0){st.atkP+=80;st.aspd+=40}}}
{const _hp3=hurtPlayer;hurtPlayer=function(a,o){if(P&&!(P.inv>0||P.dead>0)&&Math.random()*100<psv('p_dodge')*.8){texts.push({x:PX(P.x,P.y)+14,y:PY(P.x,P.y)-74,s:'피함!',c:'#bfffe0',t:0,vy:-40});return}return _hp3.call(this,a,o)}}
{const _hm=hitMob;hitMob=function(o,m,sk){if(o&&(o.boss||o.mid)&&psv('p_boss'))m*=1+psv('p_boss')*.04;return _hm.call(this,o,m,sk)}}
if(typeof durWear==='function'){const _dw=durWear;durWear=function(sl,amt){return _dw.call(this,sl,(amt||0)*(1-psv('c_dur')*.04))}}
{const _st=spTick;spTick=function(dt){_st(dt);if(!P||P.dead>0)return;const r=psv('p_regen');if(r&&P.hp<ST.hp)P.hp=Math.min(ST.hp,P.hp+ST.hp*r*.001*dt);if(P.uforge>0){P.uforge-=dt;if(P.uforge<=0){P.uforge=0;recompute()}}}}
{const _ca3=castAS;castAS=function(k){if(!k||!ULT[k])return _ca3.apply(this,arguments);if(paused||!P||P.dead>0)return;P.cd=P.cd||{};if(!asLearned(k)){toast(`레벨 ${ULT[k].lv}부터 스킬 창에서 배워요`);return}if(P.cd[k]>0)return;P.cd[k]=asCd(k);P.gather=null;P.go=null;const m=1+.2*(spLv(k)-1),sk=WSK[wtype()]||'sword';
 if(k==='u_star'){shake=.6;flash=.4;flashC='#fff3c0';sfx('boom',{gap:0});for(let i=0;i<3;i++)fx.push({k:'boom',x:P.x,y:P.y,t:-i*.12,d:.6,r:160+i*90,c:['#fff3c0','#ffd34a','#c8a8ff'][i]});for(const o of mobs)if(!o.dead&&Math.hypot(o.x-P.x,o.y-P.y)-o.r<360)hitMob(o,9*m,sk);wtext(P.x,P.y,70,'별빛 대폭발!','#ffd34a',{big:1})}
 else if(k==='u_time'){sfx('magic',{gap:0});fx.push({k:'boom',x:P.x,y:P.y,t:0,d:1,r:500,c:'rgba(180,210,255,.45)'});for(const o of mobs)if(!o.dead&&Math.hypot(o.x-P.x,o.y-P.y)<500){o.stun=Math.max(o.stun||0,4*(1+.1*(spLv(k)-1)))}wtext(P.x,P.y,70,'시간 멈춤!','#bfe0ff',{big:1})}
 else if(k==='u_forge'){P.uforge=15;recompute();sfx('rank',{gap:0});shake=.3;fx.push({k:'boom',x:P.x,y:P.y,t:0,d:.6,r:130,c:'#ff8a3a'});wtext(P.x,P.y,70,'대장장이의 분노!','#ff8a3a',{big:1})}
 else if(k==='u_meteor'){const t=nearestMob(560),cx0=t?t.x:P.x+Math.cos(P.face)*300,cy0=t?t.y:P.y+Math.sin(P.face)*300;for(let i=0;i<20;i++)fx.push({k:'warn',x:cx0+rand(-230,230),y:cy0+rand(-170,170),r:70,t:-i*.11,d:.45,ally:1,sk,mult:3.5*m,c:'#ffb35c'});sfx('charge',{gap:0});wtext(P.x,P.y,70,'별똥비!','#ffb35c',{big:1})}
 hud()}}
asPanel=function(){spInit();const wt=wtype();const cst=k=>spCost(k,spLv(k)),nx=k=>spLv(k)>=SPMX(k)?'최고 레벨':`${cst(k)}점`;
 let h=`<div class="card spbox"><div class="row"><h3 style="margin:0">스킬</h3><span class="sp"></span><b class="spn">남은 포인트 ${S.sp||0}</b></div><p class="muted" style="margin:6px 0">레벨이 오를 때마다 포인트 1점(10레벨마다 2점 더)을 받아요. 스킬 레벨이 오를수록 한 번에 드는 포인트가 늘어요: 1~10레벨 1점, 11~20레벨 2점, 21~30레벨 3점. 궁극기는 100·300·500·800레벨에 열리고 한 번에 5점이에요.</p>
 <div class="tabs">${[['act','공격 스킬'],['ult','궁극기'],['cb','패시브 · 전투'],['cf','패시브 · 제작·생활']].map(([k,n])=>`<button class="${STAB===k?'on':''}" data-a="stab" data-k="${k}">${n}</button>`).join('')}</div>`;
 if(STAB==='act'||STAB==='ult'){for(const k of ASK){const a=AS[k];if(!!a.ult!==(STAB==='ult'))continue;const l=spLv(k),req=asReq(k),mx=SPMX(k),c=cst(k),can=!a.b&&l<mx&&(S.sp||0)>=c&&S.lv>=req,at=S.slots.indexOf(k),ok=asLearned(k);const wok=!a.w||a.w===(wt==='staff'?'staff':wt);
   h+=`<div class="skc ${ok?'':'lock'}"><b>${a.n} <span class="muted">${a.ult?'궁극기 · 모든 무기':a.w?WN[a.w]+' 전용':'모든 무기'}${a.b?' · 기본 공격 스킬':''}</span></b><span class="rk">${ok?(a.b&&!l?'기본':`Lv ${Math.max(1,l)}/${mx}`):'Lv '+req+' 필요'}</span><div class="muted">${a.d} · 재사용 ${asCd(k).toFixed(1)}초${ok?` · 위력 +${Math.round(((a.ult?1+.2*(l-1):asMul(k))-1)*100)}%`:''}${a.w&&!wok?' · 지금 무기로는 못 써요':''}</div>
   <div class="btns" style="margin:4px 0 0">${!a.b?`<button class="btn ${can?'w':'o'}" data-a="splearn" data-k="${k}" ${l>=mx?'disabled':''}>${l?'레벨 올리기':'배우기'} (${nx(k)})</button>`:''}${ok&&!a.b?[0,1,2,3,4].map(i=>`<button class="btn ${at===i?'w':'o'}" data-a="slot" data-k="${k}" data-i="${i}">칸 ${i+1}</button>`).join(''):''}</div></div>`}}
 else{const grp=STAB==='cb'?['전투']:['제작','생활'];for(const gname of grp){h+=`<h3 style="margin:10px 0 4px">${gname}</h3>`;for(const k of PSK){const p=PSV[k];if(p.g!==gname)continue;const l=spLv(k),mx=SPMX(k),bon=psv(k)-(l<=10?l:10+(l-10)*.6),c=cst(k),can=l<mx&&(S.sp||0)>=c&&S.lv>=p.lv;
   h+=`<div class="skc ${l?'':'lock'}"><b>${p.n}</b><span class="rk">${l?`Lv ${l}/${mx}`:`Lv ${p.lv} 필요`}</span><div class="muted">${l?p.d(+psv(k).toFixed(1)):p.d(1)+' (1레벨 기준)'}${bon>0?' · 이 마을 보너스 +2레벨':p.tw?` · ${TPK[p.tw]?TPK[p.tw].n:''} 마을에서 +2레벨`:''}${l>=10&&l<mx?' · 11레벨부터는 효과가 조금씩 덜 올라요':''}</div><div class="btns" style="margin:4px 0 0"><button class="btn ${can?'w':'o'}" data-a="splearn" data-k="${k}" ${l>=mx?'disabled':''}>${l?'레벨 올리기':'배우기'} (${nx(k)})</button></div></div>`}}}
 h+=`<div class="btns"><button class="btn r" data-a="spreset">포인트 되돌리기 (골드 ${fmt(spResetCost())})</button></div></div>`;
 h+=`<div class="card"><h3>숨은 칭호</h3>${HT.map(x=>S.hid[x.k]?`<div class="skc"><b>${x.n}</b><div class="muted">${x.d}</div></div>`:`<div class="skc"><b>???</b><div class="muted">${x.h}</div></div>`).join('')}</div>`;return h};
window.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-a="splearn"],[data-a="spreset"]');if(!b||b.disabled)return;e.stopPropagation();e.preventDefault();spInit();const a=b.dataset.a,k=b.dataset.k;
 if(a==='splearn'){const isA=!!AS[k],mx=SPMX(k),req=isA?asReq(k):PSV[k].lv,c=spCost(k,spLv(k));if(S.lv<req){toast(`레벨 ${req}부터 배울 수 있어요`);return}if(spLv(k)>=mx){toast('이미 최고 레벨이에요');return}if((S.sp||0)<c){toast(`포인트가 부족해요 · ${c}점 필요 (남은 ${S.sp||0}점)`,'#ffb3b3');return}
  S.spl[k]=spLv(k)+1;S.sp-=c;sfx('rank');toast(`${isA?AS[k].n:PSV[k].n} Lv ${S.spl[k]} · ${c}점 사용`,'#ffd34a');if(isA&&S.spl[k]===1&&!S.slots.includes(k)){const i=S.slots.indexOf(null);if(i>=0){S.slots[i]=k;toast(`스킬 링 ${i+1}번에 끼웠어요`)}}recompute()}
 else{const c=spResetCost();if(S.gold<c){toast(goldMsg(c),'#ffb3b3');return}S.gold-=c;let n=0;for(const x in S.spl)n+=spSpent(x,S.spl[x]);S.spl=Object.fromEntries(Object.entries(S.spl).filter(([x])=>AS[x]&&AS[x].b).map(([x])=>[x,1]));S.sp=(S.sp||0)+n;S.slots=S.slots.map(x=>x&&asLearned(x)?x:null);toast(`포인트 ${n}점을 돌려받았어요`);recompute()}
 save();hud();openP('skill')},true);
/* 1/1 요청 166: 마법 부여 제작은 막대 대신 빙글빙글 도는 마력 원판에 다트를 던지는 확률 놀이. 좋은 칸일수록 좁고, 높은 등급·높은 층일수록 더 좁고 빨라진다. 칸 배치·속도·방향은 던질 때마다 바뀐다 */
function dartWheel(){const b=B[MG.o],tier=b?b.t:1,fl0=MG.r.fl||1,hard=tier+Math.min(3,(fl0-1)*.15),rk=craftRk(CAT[MG.r.c].sk),wide=(MG.cats.jelly?1.3:1)*(MG.cats.flux?1.2:1);
 const pf=Math.max(.025,Math.min(.12,(.05+rk*.0015-hard*.006)*wide)),gf=pf*2.5,of=pf*6;const parts=[[3,pf]],sp=(s,f,n)=>{for(let i=0;i<n;i++)parts.push([s,f/n*rand(.75,1.25)])};sp(2,gf,2);sp(1,of,3);const used=parts.reduce((a,p)=>a+p[1],0);sp(0,Math.max(.1,1-used),4);
 for(let i=parts.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[parts[i],parts[j]]=[parts[j],parts[i]]}const tot=parts.reduce((a,p)=>a+p[1],0);let a=0;MG.wh=parts.map(([s,f])=>{const a0=a;a+=f/tot*Math.PI*2;return{s,a0,a1:a}});
 MG.wa=Math.random()*Math.PI*2;MG.wv=(1.4+hard*.28)*rand(.8,1.3)*(Math.random()<.5?-1:1)*(1-(MG.charm||0)*.6);MG.dart=null;MG.wp={pf,gf,of}}
{const _mb=mgBegin;mgBegin=function(){_mb.apply(this,arguments);if(!MG||MG.r.c!=='e')return;const b=B[MG.o],tier=b?b.t:1;MG.steps=Array(4+(tier>=4?1:0)).fill('dart');MG.mx=MG.steps.length-1;MG.si=0;MG.stage='dart';MG.t=0;dartWheel()}}
{const _sk=strike;strike=function(){if(MG&&MG.stage==='dart'){if(MG.done||MG.dart)return;MG.dart={t:0};sfx('swing',{gap:0});const bt=$('mgDart');if(bt)bt.disabled=true;return}return _sk.apply(this,arguments)}}
const WCOL=['#5a4a6a','#6fb0ff','#b48cff','#ffd34a'],WNM=['빗나감','좋음','훌륭함','퍼펙트!'];
function drawWheel(){const c=$('mgW');if(!c||!MG||!MG.wh)return;const g=c.getContext('2d'),W=c.width,R=W*.44,cx0=W/2,cy0=W/2;g.clearRect(0,0,W,W);
 g.save();g.translate(cx0,cy0);g.rotate(MG.wa);for(const w of MG.wh){g.beginPath();g.moveTo(0,0);g.arc(0,0,R,w.a0,w.a1);g.closePath();g.fillStyle=WCOL[w.s];g.fill();g.strokeStyle='rgba(20,10,30,.55)';g.lineWidth=2;g.stroke();if(w.s===3){g.save();g.rotate((w.a0+w.a1)/2);g.fillStyle='#fff';g.font=`${Math.round(W*.06)}px sans-serif`;g.textAlign='center';g.fillText('★',R*.72,W*.02);g.restore()}}
 g.beginPath();g.arc(0,0,R*.16,0,7);g.fillStyle='#2a1a3a';g.fill();g.strokeStyle='#ffd34a';g.lineWidth=3;g.stroke();g.restore();
 g.strokeStyle='#ffe9a6';g.lineWidth=4;g.beginPath();g.arc(cx0,cy0,R+3,0,7);g.stroke();
 const fy=cy0-R-2;g.fillStyle='#ff5a6a';g.beginPath();g.moveTo(cx0,fy+14);g.lineTo(cx0-9,fy-6);g.lineTo(cx0+9,fy-6);g.closePath();g.fill();
 if(MG.dart){const k=Math.min(1,MG.dart.t/.35),y=W-10-(W-10-(cy0-R*.82))*k;g.save();g.translate(cx0,y);g.fillStyle='#e8eef6';g.fillRect(-2,0,4,26);g.fillStyle='#ff8a5a';g.beginPath();g.moveTo(0,-10);g.lineTo(-5,2);g.lineTo(5,2);g.closePath();g.fill();g.fillStyle='#7ad0ff';g.fillRect(-6,22,12,6);g.restore()}
 if(MG.hitS!=null&&MG.hitT>0){g.fillStyle=WCOL[MG.hitS];g.font=`bold ${Math.round(W*.08)}px "Do Hyeon",sans-serif`;g.textAlign='center';g.fillText(WNM[MG.hitS],cx0,cy0+W*.03)}}
{const _tk=stgTick;stgTick=function(dt){_tk(dt);if(!MG||MG.stage!=='dart'||MG.done)return;MG.wa+=MG.wv*dt;if(MG.hitT>0)MG.hitT-=dt;
 if(MG.dart){MG.dart.t+=dt;if(MG.dart.t>=.35){const rel=((-Math.PI/2-MG.wa)%(Math.PI*2)+Math.PI*4)%(Math.PI*2),w=MG.wh.find(x=>rel>=x.a0&&rel<x.a1)||MG.wh[0];let s=w.s;if(!s&&MG.charm&&Math.random()<MG.charm)s=1;MG.hitS=s;MG.hitT=.6;MG.dart=null;sfx(s?'clang':'miss',{gap:0,p:s});const si0=MG.si;mgNext(s,WNM[s]);if(MG&&MG.stage==='dart'&&MG.si>si0)dartWheel();renderP();return}}
 drawWheel()}}
{const _pm=pMG;pMG=function(){if(!MG||MG.stage!=='dart'||MG.done)return _pm.apply(this,arguments);const{o}=MG;const prog=`<div class="hits big">${MG.steps.map((s,i)=>i<MG.sc.length?JS(MG.sc[i]):i===MG.si?'<b class="jm jc">◆</b>':'<b class="jm jn">·</b>').join('')}</div><div class="mgtime"><i id="mgT" style="width:${Math.max(0,5-(MG.jt||0))/5*100}%"></i><span id="mgTn">${Math.max(0,5-(MG.jt||0)).toFixed(1)}초</span></div><div class="mgmiss">다트가 모두 빗나가면 실패해요 (빗나감 ${MG.ms||0}번)</div>`;
 const P2=MG.wp||{pf:0,gf:0,of:0},pc=x=>Math.round(x*100);
 return `<div class="mg dartmg"><b>${outName(o)}</b> · 마력 다트 ${MG.si+1}/${MG.steps.length}${MG.charm?`<div class="blessed">✦ 축복 적용 중 · 원판 ${Math.round(MG.charm*60)}% 느리게</div>`:''}<div class="dartw"><canvas id="mgW" width="260" height="260"></canvas></div>${prog}<button class="big" id="mgDart" data-p="strike">다트 던지기!</button><p class="muted">돌고 있는 원판 위쪽 빨간 표시에 다트가 꽂혀요. 칸 넓이(대략): ★ 퍼펙트 ${pc(P2.pf)}% · 훌륭함 ${pc(P2.gf)}% · 좋음 ${pc(P2.of)}% · 나머지는 빗나감. ★가 많을수록 높은 등급이 나와요.</p></div>`}}
/* 1/1 요청 167: 구글로 들어와도 캐릭터를 고르는 곳. 칸 4개(이름·레벨·층), 빈 칸은 새 캐릭터, 지우기는 두 번 눌러 확인. 다른 칸을 고르면 그 캐릭터로 다시 불러온다 */
window.SF_CHAR={slot:SLOT,id:'c'+SLOT,name:''};
function slotKey(n){return n>1?KEY0+'_c'+n:KEY0}
function slotLocal(n){try{const j=localStorage.getItem(slotKey(n));if(!j)return null;const d=JSON.parse(j);if(!d||!d.sk)return null;let fl=1;try{fl=Math.max(1,...Object.keys(d.fcl||{}).map(Number).filter(x=>x>0),(d.maxZ|0)>0?Math.floor((d.maxZ|0)/2)+1:1)}catch(e){}return{nm:d.name||'모험가',lv:d.lv|0||1,fl,t:d.svT||0,lk:d.look||null}}catch(e){return null}}
const SLT={cl:{},got:0,del:0};
async function slotCloud(){if(!CL||!CL.db||!CL.id||SLT.got)return;SLT.got=1;try{if(CL.site){const r=await fetch('/api/save?list=1',{credentials:'include',cache:'no-store'});if(r.ok){const j=await r.json();if(j&&Array.isArray(j.slots))for(const x of j.slots)if(x&&x.slot)SLT.cl[x.slot]=x}}else{for(let n=1;n<=4;n++){try{const sn=await CL.db.doc('data/users/'+CL.id+'/'+(n>1?'c'+n:'main')).get();if(sn.exists){const d=sn.data();if(d&&d.s)SLT.cl[n]={t:d.t,lv:d.lv,fl:d.fl,nm:d.nm}}}catch(e){}}}}catch(e){}slotRender()}
async function slotDelCloud(n){if(!CL||!CL.db||!CL.id)return;try{if(CL.site)await fetch('/api/save'+(n>1?'?slot='+n:''),{method:'DELETE',credentials:'include'});else await CL.db.doc('data/users/'+CL.id+'/'+(n>1?'c'+n:'main')).set({t:0,lv:0,fl:0,nm:'',s:''})}catch(e){}delete SLT.cl[n]}
function slotInfo(n){const l=n===SLOT&&typeof hasSave!=='undefined'&&hasSave&&S?{nm:S.name,lv:S.lv,fl:(typeof maxFloor==='function'?maxFloor():1),t:S.svT||0}:slotLocal(n),c=SLT.cl[n];if(c&&c.nm!=null&&(!l||(c.t||0)>(l.t||0)+15000))return{nm:c.nm||'모험가',lv:c.lv|0||1,fl:c.fl|0||1,t:c.t,cloud:1};return l}
function slotRender(){const box=$('iSlots');if(!box)return;let h='<div class="slh">캐릭터 고르기</div><div class="slg">';for(let n=1;n<=4;n++){const i=slotInfo(n),cur=n===SLOT;h+=`<div class="slw"><button class="slc${cur?' on':''}${i?'':' em'}" data-slot="${n}">${i?`<b>${esc(i.nm)}</b><span>Lv ${i.lv} · ${i.fl}층${i.cloud?' · 계정':''}</span>`:'<b>＋ 새 캐릭터</b><span>빈 칸</span>'}${cur?'<i>지금</i>':''}</button>${i&&!cur?`<button class="sldel${SLT.del===n?' ask':''}" data-sdel="${n}" aria-label="${n}번 캐릭터 지우기">${SLT.del===n?'정말 지울까요?':'지우기'}</button>`:''}</div>`}h+='</div>';box.innerHTML=h}
function slotPick(n){if(n===SLOT)return;try{if(typeof hasSave!=='undefined'&&hasSave)save()}catch(e){}try{localStorage.setItem('sf_slot',String(n));if(typeof hasSave!=='undefined'&&hasSave)localStorage.setItem('sf_slot_prev',String(SLOT))}catch(e){}sfx&&sfx('click');const b=$('iSlots');if(b)b.insertAdjacentHTML('beforeend','<div class="slwait">캐릭터를 불러오는 중…</div>');setTimeout(()=>location.reload(),150)}
document.addEventListener('click',e=>{const d=e.target.closest&&e.target.closest('[data-sdel]');if(d){e.preventDefault();e.stopPropagation();const n=+d.dataset.sdel;if(n===SLOT)return;if(SLT.del!==n){SLT.del=n;slotRender();return}SLT.del=0;try{localStorage.removeItem(slotKey(n))}catch(e){}slotDelCloud(n).then(slotRender);slotRender();toast&&toast(n+'번 캐릭터를 지웠어요','#ffb0a0');return}const c=e.target.closest&&e.target.closest('[data-slot]');if(c){e.preventDefault();SLT.del=0;slotPick(+c.dataset.slot)}},true);
{const mk=()=>{const g=$('iGo');if(!g||$('iSlots'))return;const d=document.createElement('div');d.id='iSlots';d.className='islots';g.parentNode.insertBefore(d,g);slotRender();let k=0;const w=setInterval(()=>{k++;if(CL&&CL.db&&CL.id){clearInterval(w);slotCloud()}else if(k>40)clearInterval(w)},500)};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mk);else setTimeout(mk,0)}
{const fire=()=>{try{window.SF_CHAR={slot:SLOT,id:'c'+SLOT,name:(S&&S.name)||''};window.dispatchEvent(new CustomEvent('sf:charchange',{detail:window.SF_CHAR}))}catch(e){}};setTimeout(fire,0);document.addEventListener('click',e=>{if(e.target&&e.target.id==='iGo')setTimeout(fire,0)})}
/* 1/1 요청: 캐릭터 칸 4개가 생겼으니 시작 화면의 '캐릭터' 단추는 뺀다 */
{const h=()=>{const b=$('iChar');if(b){b.hidden=true;b.style.display='none'}};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',h);else h();setTimeout(h,800)}
/* 1/1 요청: 새 캐릭터 만들기 — 뒤로 가기, 이름 없으면 못 만들기(2~8글자, 다른 칸과 같은 이름 막기), 만들기 전에 한 번 확인 */
const NEWC={ok:0};
function newcBack(){let p=0;try{p=+localStorage.getItem('sf_slot_prev')||0}catch(e){}if(!(p>=1&&p<=4&&p!==SLOT&&slotInfo(p))){p=0;for(let n=1;n<=4;n++)if(n!==SLOT&&slotInfo(n)){p=n;break}}return p}
function newcName(){const el=$('nmIn');return el?el.value.trim():''}
function newcErr(){const n=newcName();if(!n)return'이름을 입력해 주세요';if([...n].length<2)return'이름은 2글자 이상으로 지어 주세요';if([...n].length>8)return'이름은 8글자까지 쓸 수 있어요';if(/[<>&"'`\\]/.test(n))return'이름에 쓸 수 없는 기호가 있어요';for(let k=1;k<=4;k++){if(k===SLOT)continue;const i=slotInfo(k);if(i&&i.nm===n)return`${k}번 칸에 같은 이름의 캐릭터가 있어요`}return''}
function newcSync(){if(typeof hasSave==='undefined'||hasSave)return;const g=$('iGo');if(!g)return;const er=newcErr();g.classList.toggle('ngdis',!!er);let m=$('ncMsg');if(!m){m=document.createElement('div');m.id='ncMsg';m.className='ncmsg';const nw=$('iNew');if(nw)nw.appendChild(m)}m.textContent=newcName()?er:'이름을 입력하면 캐릭터를 만들 수 있어요';m.classList.toggle('bad',!!(er&&newcName()))}
function newcUI(){if(typeof hasSave==='undefined'||hasSave)return;const nw=$('iNew');if(!nw||$('ncBack'))return;const p=newcBack();if(p){const b=document.createElement('button');b.id='ncBack';b.className='ncback';b.textContent='← 캐릭터 고르기로 돌아가기';b.onclick=e=>{e.preventDefault();e.stopPropagation();try{localStorage.setItem('sf_slot',String(newcBack()||1))}catch(_){}sfx&&sfx('click');setTimeout(()=>location.reload(),120)};nw.parentNode.insertBefore(b,nw)}const inp=$('nmIn');if(inp){inp.setAttribute('maxlength','8');inp.addEventListener('input',newcSync)}const g=$('iGo');if(g)g.textContent='캐릭터 만들기';newcSync()}
window.addEventListener('click',e=>{const t=e.target;if(!t||t.id!=='iGo'||typeof hasSave==='undefined'||hasSave||NEWC.ok)return;e.preventDefault();e.stopImmediatePropagation();const er=newcErr();if(er){newcSync();toast&&toast(er,'#ffb0a0');const i=$('nmIn');if(i)i.focus();return}if($('ncAsk'))return;const w=document.createElement('div');w.id='ncAsk';w.className='cldlg';w.innerHTML=`<div class="cbox"><h3>「${esc(newcName())}」(으)로 만들까요?</h3><p>${SLOT}번 칸에 새 캐릭터가 생겨요.</p><div class="btns"><button class="big" id="ncYes">만들기</button><button class="btn o" id="ncNo">다시 고르기</button></div></div>`;document.body.appendChild(w);$('ncNo').onclick=()=>w.remove();$('ncYes').onclick=()=>{w.remove();NEWC.ok=1;const g=$('iGo');if(g)g.click()}},true);
{const go=()=>{setTimeout(newcUI,0);setTimeout(newcUI,1200)};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go()}
/* 1/1 요청: 새 캐릭터를 만들지 않고 돌아가도 캐릭터가 생기던 것 — 새 칸에서 시작 화면에 있는 동안은 저장·계정 올리기를 하지 않는다. 이미 잘못 생긴 빈 캐릭터(이름 모험가·Lv1·아무것도 안 한 것)는 빈 칸으로 정리 */
function newcPending(){try{return typeof hasSave!=='undefined'&&!hasSave&&!NEWC.ok&&$('intro')&&!$('intro').hidden}catch(e){return false}}
{const _sv=save;save=function(){if(newcPending())return;return _sv.apply(this,arguments)}}
{const _cp=cloudPush;cloudPush=function(){if(newcPending())return;return _cp.apply(this,arguments)}}
function slotPhantom(d){return d&&(d.name||'모험가')==='모험가'&&(d.lv|0)<=1&&!(d.exp>0)&&!(d.kills>0)&&!(d.total>0)&&!(d.gat>0)}
{const _sl=slotLocal;slotLocal=function(n){try{const j=localStorage.getItem(slotKey(n));if(j&&n!==SLOT){const d=JSON.parse(j);if(slotPhantom(d)){localStorage.removeItem(slotKey(n));return null}}}catch(e){}return _sl(n)}}
{const _si=slotInfo;slotInfo=function(n){const c=SLT.cl[n];if(c&&n!==SLOT&&(c.nm||'모험가')==='모험가'&&(c.lv|0)<=1){let l=null;try{l=localStorage.getItem(slotKey(n))}catch(e){}if(!l){delete SLT.cl[n];slotDelCloud(n)}}return _si(n)}}
/* 1/1 요청 148: 펫이 캐릭터 옆에 딱 붙어 통통 튀기만 하던 것 — 캐릭터 뒤쪽을 따라 걷고(가속·감속), 멈추면 주변을 어슬렁거리다 쉬고, 멀어지면 뛰어온다 */
{const _pt=petTick;petTick=function(dt){if(!S.pet||!P)return;const pd=PETS.find(p=>p.k===S.pet);if(!pd)return;
 if(!PET.x||Math.hypot(PET.x-P.x,PET.y-P.y)>420){PET.x=P.x-40;PET.y=P.y+20;PET.vx=PET.vy=0}
 PET.vx=PET.vx||0;PET.vy=PET.vy||0;PET.t+=dt;const pm=Math.hypot(P.x-(PET.px||P.x),P.y-(PET.py||P.y))/Math.max(dt,1e-3);PET.px=P.x;PET.py=P.y;
 if(pm>8){PET.still=0;PET.wt=null}else PET.still=(PET.still||0)+dt;
 const fa=typeof P.face==='number'?P.face:Math.PI/2;let tx,ty,fast=0;
 if(PET.still>2.2){if(!PET.wt||(PET.wtT=(PET.wtT||0)-dt)<=0){const a=Math.random()*Math.PI*2,r=38+Math.random()*34;PET.wt=[P.x+Math.cos(a)*r,P.y+Math.sin(a)*r];PET.wtT=2.5+Math.random()*3}tx=PET.wt[0];ty=PET.wt[1]}
 else{tx=P.x-Math.cos(fa)*44+Math.sin(fa)*16;ty=P.y-Math.sin(fa)*44-Math.cos(fa)*16}
 const dx=tx-PET.x,dy=ty-PET.y,d=Math.hypot(dx,dy);if(d>130)fast=1;
 const maxSp=PET.still>2.2?55:fast?330:Math.max(90,Math.min(230,pm*1.05+40));let wx=0,wy=0;if(d>6){const sp=Math.min(maxSp,d*3.2);wx=dx/d*sp;wy=dy/d*sp}
 const k=Math.min(1,dt*(d>6?7:10));PET.vx+=(wx-PET.vx)*k;PET.vy+=(wy-PET.vy)*k;PET.x+=PET.vx*dt;PET.y+=PET.vy*dt;
 const spd=Math.hypot(PET.vx,PET.vy);PET.mv=spd>14?1:0;PET.run=spd>200?1:0;if(spd>14)PET.fa=Math.atan2(PET.vy,PET.vx);else if(PET.still<=2.2)PET.fa=Math.atan2(P.y-PET.y,P.x-PET.x);
 if((PET.pk=(PET.pk||0)-dt)<=0){PET.pk=.4;for(let i=loot.length-1;i>=0;i--){const l=loot[i];if(Math.hypot(l.x-P.x,l.y-P.y)<170){loot.splice(i,1);pickLoot(l);break}}}}}
/* 1/1 요청(고급 장비): 레벨 200·300·500·700·900 이상만 입을 수 있는 고급 장비 세트.
   무기 5종(한손검·양손검·창·활·지팡이) + 투구·갑옷·장갑·신발·방패·팔찌 = 세트마다 11가지.
   그 레벨대 층 보스만 떨구는 전용 재료로 만들고, 같은 레벨대 층 장비보다 35% 강하다. 2·4·6부위 세트 효과 */
const LGS=[
 {k:'a',lv:200,n:'창공 기사',mk:'lgq_a',mn:'창공 결정',mc:'#8fd8ff',ma:'star',mh:190,hue:195,look:'plate',head:'helm',m:1},
 {k:'b',lv:300,n:'심해 군주',mk:'lgq_b',mn:'심해 진주핵',mc:'#3fd9c0',ma:'scale',mh:160,hue:165,look:'scale',head:'helm',m:1.35},
 {k:'c',lv:500,n:'흑요 제왕',mk:'lgq_c',mn:'흑요 왕핵',mc:'#ff5a5a',ma:'star',mh:350,hue:350,look:'plate',head:'helm',m:1.8},
 {k:'d',lv:700,n:'용왕',mk:'lgq_d',mn:'용왕의 심장석',mc:'#ffb43c',ma:'scale',mh:30,hue:35,look:'scale',head:'helm',m:2.4},
 {k:'e',lv:900,n:'별의 명장',mk:'lgq_e',mn:'별핵 결정',mc:'#c79bff',ma:'star',mh:270,hue:275,look:'frost',head:'helm',m:3.1}];
const LGSL=[['sw','xs','weapon','검','sw5',5],['gs','xd','weapon','대검','gs5',8],['lc','xl','weapon','창','lc5',5],['bw','xw','weapon','장궁','bw5',5],['st','xt','weapon','지팡이','st5',5],
 ['hd','xh','head','','',4],['ar','xa','body','','',6],['gl','xg','hands','건틀릿','gl4',4],['bt','xb','feet','장화','bt4',4],['sh','xsh','off','방패','sh5',5],['br','xbr','wrist','팔찌','br5',4]];
function lgFloor(lv){for(let f=11;f<=101;f++)if(lvOfFloor(f)>=lv-6)return f;return 101}
function lgReq(it){const b=it&&B[it.b];return b&&b.req||0}
function lgReqOk(it){const r=lgReq(it);if(r&&S.lv<r){toast(`Lv ${r}부터 입을 수 있어요 (지금 Lv ${S.lv})`,'#ffb3b3');return false}return true}
for(const G of LGS){const fl=lgFloor(G.lv),T=tierOfFloor(fl),bi=Math.min(BANDSPEC.length-1,Math.max(0,Math.floor((fl-11)/10))),sp=BANDSPEC[bi],m=sp&&sp.mat;G.fl=fl;G.T=T;
 MAT[G.mk]=[G.mn,G.mc];ICA[G.mk]={a:G.ma,h:G.mh,s:1.35,b:1.15};if(typeof MATV!=='undefined')MATV[G.mk]=Math.round(900*G.m);
 const HN={helm:'투구',cap:'모자',hood:'두건',crown:'왕관'},AN={plate:'판금 갑옷',leather:'가죽 갑옷',robe:'로브',scale:'비늘 갑주',silk:'비단 로브',frost:'결정 갑주'};
 for(const[s,bk,slot,nm,art,q]of LGSL){const src=B[bk+T];if(!src)continue;const k=`lg${G.k}_${s}`,mul=1.35;
  const o=Object.assign({},src,{n:`${G.n}의 ${s==='hd'?HN[G.head]:s==='ar'?AN[G.look]:nm}`,t:T,hue:G.hue,sat:1.15,bri:1.08,set:'lg'+G.k,req:G.lv,lg:G.k});
  for(const st of['atk','hp','def'])if(src[st])o[st]=Math.round(src[st]*mul);
  if(s==='hd'){o.look=G.head;o.art=HEADB[G.head]}else if(s==='ar'){o.look=G.look;o.art=LOOKB[G.look]}else o.art=art;
  if(s==='bt')o.mspd=(src.mspd||0)+2;B[k]=o;
  const mm={[G.mk]:q};if(m){mm[m.alloy.k]=6+Math.ceil(q*1.2);mm[m.core.k]=q>=6?3:2}mm.star=2+Math.ceil(q/2);if(G.lv>=500)mm.mithril=2+Math.ceil(q/3);
  RC.push({o:k,c:slot==='weapon'?'w':slot==='wrist'?'e':'a',r:Math.min(20,14+Math.ceil(T/2)),fl,m:mm,lg:G.k})}
 const x=G.m;SETS['lg'+G.k]={n:G.n,b2:{atkP:Math.round(8*x),hpP:Math.round(8*x)},b4:{crit:Math.round(6*x),cdmg:Math.round(20*x)},b6:{atkP:Math.round(12*x),defP:Math.round(12*x),expP:10}}}
/* 보스가 전용 재료를 떨군다: 그 레벨대 층부터 */
{const _fbk=floorBossKill;floorBossKill=function(m,z){_fbk(m,z);try{const f=z&&z.fl;if(!f)return;const L=LGS.filter(G=>f>=G.fl);if(!L.length)return;const G=L[L.length-1];
  if(Math.random()<(z.dun?.8:.5)){const n=1+(z.dun&&Math.random()<.4?1:0);addMat(G.mk,n,m.x,m.y);setTimeout(()=>toast(`${G.mn} ${n}개 · Lv ${G.lv} 고급 장비 재료`,G.mc),500)}
  if(L.length>1&&Math.random()<.3){const G2=L[Math.floor(Math.random()*(L.length-1))];addMat(G2.mk,1,m.x,m.y)}}catch(e){}}}
/* 장비 설명: 착용 레벨 */
{const _sl=statLines;statLines=function(it){const h=_sl(it),r=lgReq(it);if(!r)return h;const ok=S.lv>=r;return`<div class="lgreq ${ok?'ok':'no'}">Lv ${r} 이상 착용${ok?'':` · 지금 Lv ${S.lv}`}</div>`+h}}
/* 고급 장비 아이콘(lg_ico) */
{const GI={"lga_sw":[2,2,188,188],"lga_gs":[194,2,188,188],"lga_lc":[386,2,188,188],"lga_bw":[578,2,188,188],"lga_st":[770,2,188,188],"lga_hd":[962,2,188,188],"lga_ar":[1154,2,188,188],"lga_gl":[1346,2,188,188],"lga_bt":[1538,2,188,188],"lga_sh":[1730,2,188,188],"lga_br":[1922,2,188,188],"lgb_sw":[2,194,188,188],"lgb_gs":[194,194,188,188],"lgb_lc":[386,194,188,188],"lgb_bw":[578,194,188,188],"lgb_st":[770,194,188,188],"lgb_hd":[962,194,188,188],"lgb_ar":[1154,194,188,188],"lgb_gl":[1346,194,188,188],"lgb_bt":[1538,194,188,188],"lgb_sh":[1730,194,188,188],"lgb_br":[1922,194,188,188],"lgc_sw":[2,386,188,188],"lgc_gs":[194,386,188,188],"lgc_lc":[386,386,188,188],"lgc_bw":[578,386,188,188],"lgc_st":[770,386,188,188],"lgc_hd":[962,386,188,188],"lgc_ar":[1154,386,188,188],"lgc_gl":[1346,386,188,188],"lgc_bt":[1538,386,188,188],"lgc_sh":[1730,386,188,188],"lgc_br":[1922,386,188,188],"lgd_sw":[2,578,188,188],"lgd_gs":[194,578,188,188],"lgd_lc":[386,578,188,188],"lgd_bw":[578,578,188,188],"lgd_st":[770,578,188,188],"lgd_hd":[962,578,188,188],"lgd_ar":[1154,578,188,188],"lgd_gl":[1346,578,188,188],"lgd_bt":[1538,578,188,188],"lgd_sh":[1730,578,188,188],"lgd_br":[1922,578,188,188],"lge_sw":[2,770,188,188],"lge_gs":[194,770,188,188],"lge_lc":[386,770,188,188],"lge_bw":[578,770,188,188],"lge_st":[770,770,188,188],"lge_hd":[962,770,188,188],"lge_ar":[1154,770,188,188],"lge_gl":[1346,770,188,188],"lge_bt":[1538,770,188,188],"lge_sh":[1730,770,188,188],"lge_br":[1922,770,188,188]},IX=42,SRC='./legacy/art/lg_ico.png';for(const k in GI){const r=GI[k];ART.map['i_'+k]=[r[0],r[1],r[2],r[3],IX]}
 const im=new Image();im.onload=()=>{ART.imgs[IX]=im;const st=document.createElement('style');st.textContent=`.ai${IX}{background-image:url("${SRC}")}`;document.head.appendChild(st);try{texCache=null;if(PAN)hud()}catch(e){}};im.src=SRC}
/* 1/1 요청 158·160: 창·방패·팔찌·양손검 등급별 아이콘 그림(gear_ico). 높은 층 것은 5단계 그림에 그 세트 색을 입힌다 */
{const GI={lc1:[5,4,118,120],lc2:[133,4,118,120],lc3:[261,4,118,120],lc4:[388,4,119,120],lc5:[517,4,117,120],sh1:[4,132,120,120],sh2:[143,132,98,120],sh3:[271,132,97,120],sh4:[400,132,96,120],sh5:[527,132,97,120],br1:[4,260,120,119],br2:[132,261,120,117],br3:[260,261,120,117],br4:[388,261,120,117],br5:[516,263,120,114],gs1:[6,388,115,120],gs2:[134,388,116,120],gs3:[262,388,115,120],gs4:[390,388,115,120],gs5:[518,388,115,120]},IX=41,SRC='./legacy/art/gear_ico.png';
 for(const k in GI){const r=GI[k];ART.map['i_'+k]=[r[0],r[1],r[2],r[3],IX]}
 const im=new Image();im.onload=()=>{ART.imgs[IX]=im;const st=document.createElement('style');st.textContent=`.ai${IX}{background-image:url("${SRC}")}`;document.head.appendChild(st);try{texCache=null;if(PAN)hud()}catch(e){}};im.src=SRC;
 for(let t=6;t<=20;t++){if(B['xl'+t])B['xl'+t].art='lc5';if(B['xsh'+t])B['xsh'+t].art='sh5';if(B['xbr'+t])B['xbr'+t].art='br5'}}
/* 1/1 요청 158: 제작법은 레벨(층·랭크) 순서대로 — 나중에 붙인 창·방패·팔찌 제작법이 맨 뒤에 몰리지 않게 */
{const o=new Map(RC.map((r,i)=>[r,i]));RC.sort((a,b)=>(a.fl||0)-(b.fl||0)||(a.r||0)-(b.r||0)||o.get(a)-o.get(b))}
window.SFNET=Object.defineProperties(window.SFNET||{},Object.getOwnPropertyDescriptors({NET,get S(){return S},get P(){return P},get ST(){return ST},get mobs(){return mobs},get PAN(){return PAN},ZONES,FLOORS,GR,B,MAT,PX,PY,save,toast,iname,esc,fmt,sfx,hud,maxFloor,floorOpen,enterZone,closeP,openP,titleOf,HCOL}));
}
/* 1/2: 모든 장비·제작법이 정해진 뒤 게임을 시작한다 */
window.__sfBoot&&window.__sfBoot();
