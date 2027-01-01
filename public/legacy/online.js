/* ================= 별빛 공방 온라인: 방 · 채팅 · 말풍선 · 1:1 거래 · 선물 우편함 · 거래소 · 별빛 결정 · 같이 하기 · 음성 =================
   - 구글 로그인 사이트(/game/)에서만 켜진다. Claude 안에서 열면 안내만 보여 준다.
   - 게임 속 값은 game.js 끝의 window.SFNET 창구로만 읽고 바꾼다.
   - 주고받는 물건은 서버(D1)에 먼저 맡기고, 받는 사람이 우편함에서 한 번만 꺼낸다. 아이템마다 gid가 붙어 복사본은 거래가 안 된다. */
(function(){
'use strict';
const G=()=>window.SFNET;
const $=id=>document.getElementById(id);
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const N=n=>{const g=G();return g&&g.fmt?g.fmt(n|0):String(n|0)};
const ON={me:null,login:null,code:null,pw:'',ws:null,room:null,mem:[],chat:[],tab:'rooms',tr:null,rp:new Map(),bub:new Map(),retry:0,want:false,posT:0,lookK:'',ch:'room',unread:0,mail:0,vc:null,start:null,selfPid:null};
window.SFON=ON;
const onSite=()=>!window.claude&&/^https?:$/.test(location.protocol)&&/\/game\//.test(location.pathname);
const ERR={login:'구글로 로그인해야 온라인을 쓸 수 있어요',no_rt:'온라인 서버가 아직 준비 중이에요',pw:'비밀번호가 맞지 않아요',full:'방이 꽉 찼어요',gone:'없어진 방이거나 이미 처리된 일이에요',kick:'방장이 방에서 내보냈어요',busy:'이미 다른 거래를 하고 있어요',bound:'귀속 장비(각성·+15 이상)는 거래할 수 없어요',sc_only:'전설·대박 작품은 별빛 결정으로만 거래할 수 있어요',dupe:'이미 다른 사람에게 넘어간 아이템이라 거래할 수 없어요',no_user:'그 친구 코드를 가진 사람이 없어요',self:'나 자신에게는 보낼 수 없어요',bad_to:'친구 코드는 8자리예요',empty:'보낼 물건을 골라 주세요',limit:'거래소에는 한 번에 20개까지 올릴 수 있어요',bad_price:'가격을 확인해 주세요',changed:'가격이 바뀌었어요. 다시 확인해 주세요',need_sc:'전설·대박 작품을 받으려면 별빛 결정을 올려야 해요',mismatch:'올린 물건과 맞지 않아 거래가 취소됐어요',timeout:'상대가 응답하지 않아 거래가 취소됐어요',no:'상대가 거래를 거절했어요',noans:'상대가 답하지 않았어요',left:'상대가 방을 나가 거래가 취소됐어요',cancel:'거래가 취소됐어요',too_many:'한 번에 12개까지 보낼 수 있어요',bad_item:'보낼 수 없는 아이템이 섞여 있어요',error:'서버에서 문제가 생겼어요. 잠시 뒤 다시 해 주세요'};
const em=c=>ERR[String(c||'').split(':')[0]]||('잠시 뒤 다시 해 주세요 ('+E(c)+')');
const toast=(t,c)=>{const g=G();if(g&&g.toast)g.toast(t,c)};
async function api(path,body,method){try{const r=await fetch('/api/online/'+path,{method:method||(body?'POST':'GET'),credentials:'include',cache:'no-store',headers:body?{'content-type':'application/json'}:{},body:body?JSON.stringify(body):undefined});let d=null;try{d=await r.json()}catch(e){}return d||{ok:false,code:'net'+r.status}}catch(e){return{ok:false,code:'net'}}}
const S=()=>G()&&G().S;
const myNm=()=>{const s=S();return s&&s.name||'모험가'};
const sc=()=>{const s=S();return s?(s.sc|0):0};

/* ---------- 아이템 규칙 (서버와 같음) ---------- */
const rule=it=>it.aw||(it.e|0)>=15?'bound':(it.g|0)>=4||it.jp?'sc':'any';
const scMin=it=>((it.g|0)>=4?3:0)+(it.jp?2:0)+Math.max(0,(it.e|0)-9);
const equipped=it=>{const s=S();return s&&Object.values(s.eq||{}).some(x=>x===it)};
const tradeable=it=>it&&!equipped(it)&&!it.lk&&rule(it)!=='bound';
const uuid=()=>crypto.randomUUID?crypto.randomUUID():'10000000-1000-4000-8000-100000000000'.replace(/[018]/g,c=>(c^crypto.getRandomValues(new Uint8Array(1))[0]&15>>c/4).toString(16));
function gidOf(it){if(!it.gid){it.gid=uuid();G().save()}return it.gid}
function iNm(it){const g=G();let n;try{n=g.iname(it)}catch(e){n=(g.B[it.b]||{}).n||it.b}return n}
function iCol(it){const g=G();return(g.GR[it.g|0]||{}).c||'#888'}
function iHtml(it,extra){const r=rule(it);return`<span class="oi" style="--g:${iCol(it)}"><b>${E(iNm(it))}</b><small>${E((G().GR[it.g|0]||{}).n||'')}${r==='sc'?' · ✦결정 전용':r==='bound'?' · 귀속':''}</small>${extra||''}</span>`}
function matNm(k){const m=G().MAT[k];return m?m[0]:k}
function bunHtml(b){const p=[];for(const it of b.items||[])p.push(iHtml(it));for(const [k,n] of Object.entries(b.mats||{}))p.push(`<span class="oi m"><b>${E(matNm(k))}</b><small>×${N(n)}</small></span>`);if(b.gold)p.push(`<span class="oi m gd"><b>${N(b.gold)} 골드</b></span>`);if(b.sc)p.push(`<span class="oi m scc"><b>✦ 별빛 결정 ${N(b.sc)}</b></span>`);return p.join('')||'<span class="muted">비어 있음</span>'}
/* 가방에서 빼기 (있는지 먼저 확인) */
function takeBundle(b){const s=S();const its=[];for(const x of b.items||[]){const it=s.bag.find(q=>q.gid&&q.gid===x.gid);if(!it||!tradeable(it))return'가방에 없는 아이템이 있어요';its.push(it)}
 for(const [k,n] of Object.entries(b.mats||{}))if((s.mat[k]||0)<n)return`${matNm(k)}이(가) 모자라요`;
 if((s.gold||0)<(b.gold|0))return'골드가 모자라요';if(sc()<(b.sc|0))return'별빛 결정이 모자라요';
 s.bag=s.bag.filter(q=>!its.includes(q));for(const [k,n] of Object.entries(b.mats||{}))s.mat[k]-=n;s.gold-=b.gold|0;s.sc=sc()-(b.sc|0);G().save();try{G().hud()}catch(e){}return null}
function giveBundle(b){const s=S(),g=G();for(const x of b.items||[]){const it=JSON.parse(JSON.stringify(x));it.id=s.uid++;it.nw=1;delete it.lk;s.bag.push(it)}
 for(const [k,n] of Object.entries(b.mats||{}))s.mat[k]=(s.mat[k]||0)+n;s.gold=(s.gold||0)+(b.gold|0);s.sc=sc()+(b.sc|0);g.save();try{g.hud()}catch(e){}}
async function claim(id,quiet){const r=await api('mail/claim',{id});if(!r.ok){if(!quiet)toast(em(r.code));return false}giveBundle(r.bundle);if(!quiet)toast('받았어요: '+bunTxt(r.bundle),'#ffd34a');G().sfx&&G().sfx('coin');return true}
function bunTxt(b){const p=[];for(const it of b.items||[])p.push(iNm(it));for(const [k,n] of Object.entries(b.mats||{}))p.push(matNm(k)+' ×'+n);if(b.gold)p.push(N(b.gold)+' 골드');if(b.sc)p.push('별빛 결정 '+b.sc);return p.join(', ')}

/* ---------- 별빛 결정: 보스·고층·의뢰·대박 제작에서만 조금 ---------- */
function gainSc(n,why){const s=S();if(!s||n<=0)return;s.sc=sc()+n;G().save();toast(`✦ 별빛 결정 +${n} (${why})`,'#b48cff');paintBtn()}
function hookEvents(){const g=G();if(!g||!g.NET||hookEvents.done)return;hookEvents.done=1;
 g.NET.on('mob:kill',d=>{const s=S();if(!s)return;const z=g.ZONES[s.zone]||{},fl=z.fl||1;if(d.boss)gainSc(1+(fl>=20?1:0)+(fl>=50?1:0)+(fl>=80?1:0),'층 보스');else if(fl>=20&&Math.random()<.0025*(1+fl/50))gainSc(1,'고층 사냥')});
 g.NET.on('req:done',()=>{if(Math.random()<.35)gainSc(1,'의뢰')});
 g.NET.on('craft:done',d=>{const it=d&&d.it;if(!it)return;if(it.jp)gainSc(2,'대박 작품');else if((it.g|0)>=4)gainSc(1,'전설 제작')})}

/* ---------- 화면 ---------- */
function ui(){if($('onl'))return;const d=document.createElement('div');d.id='onl';d.hidden=true;d.innerHTML=`<div class="ob"><div class="oh"><b>함께 모험</b><span class="osc" id="onSc"></span><button class="btn o" id="onX">닫기</button></div><div class="tabs" id="onT"></div><div class="obody" id="onB"></div></div>`;document.body.appendChild(d);
 $('onX').onclick=()=>show(false);
 d.addEventListener('click',onClick);
 const c=document.createElement('div');c.id='onC';c.hidden=true;c.innerHTML=`<div class="ocl" id="onCL"></div><div class="oci"><button id="onCh" class="och">방</button><input id="onCI" maxlength="120" placeholder="채팅 입력" enterkeyhint="send"><button id="onCS">보내기</button></div>`;document.body.appendChild(c);
 $('onCS').onclick=sendChat;$('onCI').addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Enter')sendChat();if(e.key==='Escape')typing(false)});$('onCI').addEventListener('keyup',e=>e.stopPropagation());
 $('onCh').onclick=()=>{ON.ch=ON.ch==='room'?'party':'room';$('onCh').textContent=ON.ch==='room'?'방':'파티'};
 $('onCL').onclick=()=>{c.classList.toggle('big')};
 const cb=document.createElement('button');cb.id='onCB';cb.className='pill';cb.hidden=true;cb.textContent='💬';cb.onclick=()=>typing(!c.classList.contains('typing'));document.body.appendChild(cb);
 const b=document.createElement('button');b.id='onBtn';b.className='pill';b.innerHTML='👥<span id="onBn"></span>';b.onclick=()=>show(true,ON.room?'wait':'rooms');document.body.appendChild(b);
 const t=document.createElement('div');t.id='onTr';t.hidden=true;document.body.appendChild(t);t.addEventListener('click',onTrClick);t.addEventListener('input',onTrInput);
}
function paintBtn(){const b=$('onBn');if(!b)return;b.textContent=(ON.room?` ${ON.mem.length}명`:'')+(ON.mail?` ✉${ON.mail}`:'')+(ON.unread?` 💬${ON.unread}`:'');const s=$('onSc');if(s)s.textContent='✦ 별빛 결정 '+N(sc())}
function show(v,tab){ui();const d=$('onl');if(v){if(tab)ON.tab=tab;d.hidden=false;document.body.classList.add('onlopen');paint();if(ON.tab==='rooms')loadRooms();if(ON.tab==='mail')loadMail();if(ON.tab==='market')loadMarket()}else{d.hidden=true;document.body.classList.remove('onlopen')}}
function tabs(){const L=[['rooms','방 찾기'],['make','방 만들기']];if(ON.room)L.unshift(['wait','내 방']);L.push(['mail','우편함'+(ON.mail?` (${ON.mail})`:'')],['market','거래소'],['me','내 정보']);$('onT').innerHTML=L.map(([k,n])=>`<button data-tab="${k}" class="${ON.tab===k?'on':''}">${n}</button>`).join('')}
function paint(){if(!$('onl')||$('onl').hidden)return;tabs();paintBtn();const B=$('onB');
 if(!onSite()){B.innerHTML=`<div class="card">온라인(방·채팅·거래)은 <b>구글 로그인 사이트</b>에서 열면 쓸 수 있어요.<br><span class="muted">이 화면(Claude 안)에서는 혼자 하기만 돼요.</span></div>`;return}
 if(ON.login===false){B.innerHTML=`<div class="card">구글로 로그인하면 다른 모험가와 방을 만들고 대화하고 거래할 수 있어요.<div class="orow"><a class="btn" href="/api/auth/google/start?return=%2Fgame%2F" target="_top">구글로 로그인</a></div></div>`;return}
 ({rooms:pRooms,make:pMake,wait:pWait,mail:pMail,market:pMarket,me:pMe}[ON.tab]||pRooms)(B)}

/* 방 찾기 */
let ROOMS=[],RMT=0;
async function loadRooms(){const r=await api('rooms');if(r.ok){ROOMS=r.rooms||[];RMT=Date.now()}else if(r.code==='login')ON.login=false;else ROOMS=null;if(ON.tab==='rooms')paint()}
function pRooms(B){const mf=G().maxFloor();B.innerHTML=`<div class="card"><b>방 코드로 바로 들어가기</b><div class="orow"><input id="onCode" maxlength="5" placeholder="예: K7QX2" autocapitalize="characters" style="text-transform:uppercase"><input id="onPw" maxlength="16" placeholder="비밀번호(있으면)" type="password"><button class="btn" data-a="code">들어가기</button></div></div>
 <div class="orow sp"><b>열려 있는 방</b><button class="btn o" data-a="reload">새로 고침</button></div>
 ${ROOMS===null?'<div class="card muted">방 목록을 불러오지 못했어요. 잠시 뒤 새로 고침을 눌러 주세요.</div>':!ROOMS.length?'<div class="card muted">지금 열린 방이 없어요. 「방 만들기」에서 먼저 열어 보세요.</div>':ROOMS.map(r=>`<div class="card orm"><div><b>${r.locked?'🔒 ':''}${E(r.name)}</b><div class="muted">${r.fl}층 · ${r.n}/${r.max}명 · 방장 ${E(r.host)}${r.started?' · 모험 중':' · 대기 중'}</div></div><button class="btn${r.n>=r.max?' o':''}" data-a="join" data-c="${E(r.code)}" data-l="${r.locked?1:0}" ${r.n>=r.max?'disabled':''}>${r.n>=r.max?'꽉 참':r.fl>mf?'들어가기*':'들어가기'}</button></div>`).join('')}
 <p class="muted">* 내가 아직 못 간 층의 방이에요. 들어가서 대화·거래는 할 수 있고, 같이 출발은 그 층을 연 사람만 돼요.</p>`}
/* 방 만들기 */
function pMake(B){const mf=G().maxFloor();B.innerHTML=`<div class="card"><label>방 이름<input id="mkNm" maxlength="20" value="${E(myNm())}의 모험"></label>
 <label>비밀번호 <span class="muted">(정하면 아는 사람끼리만)</span><input id="mkPw" maxlength="16" placeholder="없으면 공개 방" type="password"></label>
 <div class="orow"><label>최대 인원<select id="mkMax">${[2,3,4,5,6].map(n=>`<option ${n===4?'selected':''}>${n}</option>`).join('')}</select></label>
 <label>목표 층<select id="mkFl">${Array.from({length:mf},(_,i)=>i+1).reverse().map(f=>`<option value="${f}">${f}층</option>`).join('')}</select></label></div>
 <div class="orow"><button class="btn" data-a="make">방 만들기</button></div></div>`}
/* 대기실 */
function pWait(B){const R=ON.room;if(!R){ON.tab='rooms';return pRooms(B)}const me=ON.mem.find(m=>m.pid===ON.selfPid)||{},host=me.host;const allReady=ON.mem.every(m=>m.host||m.ready),canFl=ON.mem.every(m=>(m.look&&m.look.mf||1)>=R.fl);
 B.innerHTML=`<div class="card"><div class="orow sp"><div><b>${R.locked?'🔒 ':''}${E(R.name)}</b><div class="muted">방 코드 <b class="ocode">${E(R.code)}</b> · ${R.fl}층 · ${ON.mem.length}/${R.max}명${R.started?' · 모험 중':''}</div></div><button class="btn o" data-a="invite">초대 링크 복사</button></div>
 ${host?`<div class="orow"><label>목표 층<select id="wFl">${Array.from({length:101},(_,i)=>i+1).filter(f=>f<=Math.max(...ON.mem.map(m=>m.look&&m.look.mf||1))).reverse().map(f=>`<option value="${f}" ${f===R.fl?'selected':''}>${f}층</option>`).join('')}</select></label></div>`:''}</div>
 <div class="omem">${ON.mem.map(m=>`<div class="card om ${m.pid===ON.selfPid?'me':''}"><div><b>${m.host?'👑 ':''}${E(m.nm)}</b> <span class="muted">Lv ${N(m.lv)} · ${m.look&&m.look.mf||1}층까지</span> ${m.vc?'🎙':''}<div class="${m.host||m.ready?'ok':'muted'}">${m.host?'방장':m.ready?'준비 완료':'준비 중'}</div></div><div class="ob2">${m.pid!==ON.selfPid?`<button class="btn o" data-a="trade" data-p="${E(m.pid)}">거래</button>${host?`<button class="btn o" data-a="kick" data-p="${E(m.pid)}">내보내기</button>`:''}`:''}</div></div>`).join('')}</div>
 <div class="orow">${host?`<button class="btn" data-a="start" ${allReady&&canFl?'':'disabled'}>${R.started?'다시 출발':'모험 시작'}</button>`:`<button class="btn" data-a="ready">${me.ready?'준비 취소':'준비 완료'}</button>`}<button class="btn o" data-a="vc">${ON.vc?'🎙 음성 끄기':'🎙 음성 켜기'}</button><button class="btn o" data-a="leave">방 나가기</button></div>
 ${host&&!allReady?'<p class="muted">모두 준비 완료를 누르면 시작할 수 있어요.</p>':''}${host&&!canFl?'<p class="muted">아직 이 층을 못 연 사람이 있어요. 목표 층을 낮춰 주세요.</p>':''}
 <div class="card ochat"><div class="ocl2" id="onWL">${ON.chat.slice(-40).map(chatLine).join('')}</div><div class="oci"><input id="onWI" maxlength="120" placeholder="대기실 채팅" enterkeyhint="send"><button class="btn" data-a="wsay">보내기</button></div></div>`;
 const wl=$('onWL');if(wl)wl.scrollTop=1e9;const wi=$('onWI');if(wi)wi.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Enter')say(wi)});
 const wf=$('wFl');if(wf)wf.onchange=()=>send({t:'set',fl:+wf.value})}
function chatLine(c){if(c.sys)return`<div class="osys">${E(c.msg)}</div>`;return`<div class="oln ${c.ch==='party'?'pt':''}"><b>${E(c.nm)}</b> ${E(c.msg)}</div>`}
/* 우편함 */
let MAIL=[],GIFT={items:[],mats:{},gold:0,sc:0};
async function loadMail(){const r=await api('mail');if(r.ok){MAIL=r.mail||[];ON.mail=MAIL.length;paintBtn()}else if(r.code==='login')ON.login=false;if(ON.tab==='mail')paint()}
const KIND={gift:'선물',trade:'1:1 거래',sold:'거래소 판매 대금',return:'돌려받은 물건',expired:'거래소 기간 끝'};
function pMail(B){B.innerHTML=`<div class="orow sp"><b>받은 우편 ${MAIL.length}개</b>${MAIL.length?'<button class="btn" data-a="claimall">모두 받기</button>':''}</div>
 ${MAIL.map(m=>`<div class="card"><div class="orow sp"><div><b>${E(KIND[m.kind]||m.kind)}</b> <span class="muted">${E(m.from_nm||'')}${m.note?' · '+E(m.note):''}</span></div><button class="btn" data-a="claim" data-id="${E(m.id)}">받기</button></div><div class="obun">${bunHtml(m.bundle)}</div></div>`).join('')||'<div class="card muted">우편함이 비어 있어요.</div>'}
 <div class="card"><b>선물 보내기</b><p class="muted">친구 코드로 보내요. 받는 사람이 우편함에서 꺼낼 때까지 서버에 맡겨져요. 전설·대박 작품과 귀속 장비는 선물로 못 보내요.</p>
 <label>받는 사람 친구 코드<input id="gTo" maxlength="8" placeholder="8자리" style="text-transform:uppercase"></label>
 <div class="obun">${bunHtml(GIFT)}</div><div class="orow"><button class="btn o" data-a="gpick">아이템·재료 고르기</button><label>골드<input id="gGd" type="number" min="0" value="${GIFT.gold||''}" placeholder="0"></label><label>별빛 결정<input id="gSc" type="number" min="0" value="${GIFT.sc||''}" placeholder="0"></label></div>
 <label>한마디<input id="gNote" maxlength="60" placeholder="(선택)"></label><div class="orow"><button class="btn" data-a="gsend">보내기</button></div></div>`}
/* 거래소 */
let MK=[],MINE=[],MKQ='',SELL=null;
async function loadMarket(){const [a,b]=await Promise.all([api('market?q='+encodeURIComponent(MKQ)),api('market?mine=1')]);if(a.ok)MK=a.list||[];else if(a.code==='login')ON.login=false;if(b.ok)MINE=b.list||[];if(ON.tab==='market')paint()}
function pMarket(B){const s=S();B.innerHTML=`<div class="card"><b>유저 거래소</b> <span class="muted">다른 모험가가 올린 장비를 사요. 파는 사람은 수수료 2%와 거래세 8%를 빼고 받아요. 전설·대박 작품은 별빛 결정으로만 사고팔아요.</span>
 <div class="orow"><input id="mkQ" placeholder="이름으로 찾기" value="${E(MKQ)}"><button class="btn o" data-a="mkq">찾기</button></div></div>
 ${MK.filter(x=>!x.mine).map(x=>`<div class="card orm"><div>${iHtml(x.item)}<div class="muted">${E(x.nm)} 판매</div></div><button class="btn" data-a="buy" data-id="${E(x.id)}">${x.cur==='sc'?'✦ '+N(x.price):N(x.price)+' 골드'}</button></div>`).join('')||'<div class="card muted">올라온 물건이 없어요.</div>'}
 <div class="orow sp"><b>내가 올린 물건 ${MINE.length}/20</b><button class="btn o" data-a="spick">팔 물건 올리기</button></div>
 ${SELL?`<div class="card">${iHtml(SELL)}<div class="orow"><label>받을 것<select id="sCur"><option value="gold" ${rule(SELL)==='sc'?'disabled':''}>골드</option><option value="sc" ${rule(SELL)==='sc'?'selected':''}>별빛 결정</option></select></label><label>가격<input id="sPr" type="number" min="1" placeholder="${rule(SELL)==='sc'?'최소 '+Math.max(1,scMin(SELL)):'골드'}"></label></div><div class="muted" id="sNet"></div><div class="orow"><button class="btn" data-a="sell">거래소에 올리기</button><button class="btn o" data-a="sclr">취소</button></div></div>`:''}
 ${MINE.map(x=>`<div class="card orm"><div>${iHtml(x.item)}<div class="muted">${x.cur==='sc'?'✦ '+N(x.price):N(x.price)+' 골드'}</div></div><button class="btn o" data-a="unlist" data-id="${E(x.id)}">내리기</button></div>`).join('')}`;
 const pr=$('sPr'),cu=$('sCur');if(pr){const f=()=>{const v=Math.floor(+pr.value||0);$('sNet').textContent=v>0?`팔리면 ${N(Math.floor(v*.9))} ${cu.value==='sc'?'별빛 결정':'골드'}를 받아요 (수수료 ${N(Math.floor(v*.02))} · 거래세 ${N(Math.floor(v*.08))})`:''};pr.oninput=f;cu.onchange=f}}
/* 내 정보 */
let LOG=[];
async function loadMe(){const [a,b]=await Promise.all([api('me'),api('log')]);if(a.ok)ON.me=a;else if(a.code==='login')ON.login=false;if(b.ok)LOG=b.log||[];if(ON.tab==='me')paint()}
const LK={gift:'선물',trade:'1:1 거래',list:'거래소 등록',unlist:'거래소에서 내림',buy:'거래소 구매'};
function pMe(B){if(!ON.me){loadMe();B.innerHTML='<div class="card muted">불러오는 중…</div>';return}B.innerHTML=`<div class="card"><b>내 친구 코드</b><div class="orow"><span class="ocode obig">${E(ON.me.code)}</span><button class="btn o" data-a="cpcode">복사</button></div><p class="muted">친구가 이 코드로 선물을 보낼 수 있어요.</p></div>
 <div class="card"><b>✦ 별빛 결정 ${N(sc())}개</b><p class="muted">귀한 거래용 돈이에요. 층 보스(높은 층일수록 많이), 20층 위 사냥, 의뢰, 대박 작품·전설 제작에서만 조금씩 나와요. 전설 등급과 대박 작품은 별빛 결정으로만 사고팔 수 있어요.</p></div>
 <div class="card"><b>거래 규칙</b><p class="muted">· 각성한 장비, +15 이상 강화한 장비는 귀속이라 거래할 수 없어요.<br>· 장착 중이거나 잠근 장비는 먼저 풀어야 올릴 수 있어요.<br>· 주고받는 물건은 서버에 맡겨졌다가 우편함으로 가고, 모든 거래는 기록돼요.<br>· 한 번 넘어간 아이템은 예전 주인이 다시 쓸 수 없어요.</p></div>
 <div class="card"><b>최근 거래 기록</b>${LOG.map(l=>`<div class="oln"><b>${E(LK[l.kind]||l.kind)}</b> <span class="muted">${new Date(l.at).toLocaleString('ko-KR',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'})}${l.out?'':' · 받음'}</span></div>`).join('')||'<div class="muted">아직 없어요.</div>'}</div>`}

/* ---------- 물건 고르기 창 (선물·거래·판매 공용) ---------- */
let PICK=null;
function openPick(mode,cb){const s=S();PICK={mode,cb,sel:new Set(),mats:{}};const its=s.bag.filter(it=>{if(!tradeable(it))return false;if(mode==='gift'&&rule(it)==='sc')return false;return true});
 const mats=Object.keys(s.mat||{}).filter(k=>s.mat[k]>0&&G().MAT[k]);
 const d=document.createElement('div');d.id='onPk';d.innerHTML=`<div class="ob"><div class="oh"><b>${mode==='sell'?'팔 장비 고르기':'보낼 것 고르기'}</b><button class="btn o" data-pk="x">닫기</button></div><div class="obody">
  <div class="opk">${its.map(it=>`<button class="opi" data-pk="it" data-u="${it.id}">${iHtml(it)}</button>`).join('')||'<div class="muted">거래할 수 있는 장비가 없어요. 장착·잠금을 풀었는지 확인해 주세요.</div>'}</div>
  ${mode==='sell'?'':`<b>재료</b><div class="opm">${mats.map(k=>`<label class="opq"><span>${E(matNm(k))} <small class="muted">${N(s.mat[k])}개</small></span><input type="number" min="0" max="${s.mat[k]}" data-mk="${E(k)}" placeholder="0"></label>`).join('')||'<span class="muted">재료가 없어요</span>'}</div>`}
  <div class="orow"><button class="btn" data-pk="ok">${mode==='sell'?'이걸로':'담기'}</button></div></div></div>`;
 document.body.appendChild(d);d.addEventListener('click',e=>{const b=e.target.closest('[data-pk]');if(!b)return;const k=b.dataset.pk;
  if(k==='x'){d.remove();PICK=null}
  else if(k==='it'){const u=+b.dataset.u;if(mode==='sell'){PICK.sel=new Set([u]);[...d.querySelectorAll('.opi')].forEach(x=>x.classList.toggle('on',x===b))}else{if(PICK.sel.has(u))PICK.sel.delete(u);else if(PICK.sel.size<12)PICK.sel.add(u);b.classList.toggle('on',PICK.sel.has(u))}}
  else if(k==='ok'){const items=s.bag.filter(it=>PICK.sel.has(it.id));items.forEach(gidOf);const m={};for(const inp of d.querySelectorAll('[data-mk]')){const n=Math.min(s.mat[inp.dataset.mk]|0,Math.floor(+inp.value||0));if(n>0)m[inp.dataset.mk]=n}d.remove();const p=PICK;PICK=null;p.cb(items,m)}})}
const bunOf=(items,mats,gold,s_)=>({items:items.map(it=>{const o=JSON.parse(JSON.stringify(it));delete o.id;delete o.nw;delete o.lk;return o}),mats:mats||{},gold:Math.max(0,Math.floor(gold||0)),sc:Math.max(0,Math.floor(s_||0))});

/* ---------- 클릭 ---------- */
async function onClick(e){const t=e.target.closest('[data-tab],[data-a]');if(!t)return;G().sfx&&G().sfx('click');
 if(t.dataset.tab){ON.tab=t.dataset.tab;paint();if(ON.tab==='rooms')loadRooms();if(ON.tab==='mail')loadMail();if(ON.tab==='market')loadMarket();if(ON.tab==='me'){ON.me=null;loadMe()}return}
 const a=t.dataset.a;
 if(a==='reload')loadRooms();
 else if(a==='code'){const c=($('onCode').value||'').trim().toUpperCase();if(!/^[A-Z0-9]{5}$/.test(c)){toast('방 코드는 5자리예요');return}join(c,$('onPw').value||'')}
 else if(a==='join'){if(t.dataset.l==='1'){const pw=prompt('이 방의 비밀번호를 넣어 주세요');if(pw==null)return;join(t.dataset.c,pw)}else join(t.dataset.c,'')}
 else if(a==='make'){t.disabled=true;const r=await api('rooms',{name:$('mkNm').value,pw:$('mkPw').value,max:+$('mkMax').value,fl:+$('mkFl').value,nm:myNm()});t.disabled=false;if(!r.ok){toast(em(r.code));return}join(r.code,$('mkPw').value)}
 else if(a==='invite'){copy(location.origin+location.pathname+'?room='+ON.room.code,'초대 링크를 복사했어요'+(ON.room.locked?'. 비밀번호는 따로 알려 주세요':''))}
 else if(a==='ready'){const me=ON.mem.find(m=>m.pid===ON.selfPid);send({t:'ready',v:!(me&&me.ready)})}
 else if(a==='start')send({t:'start',fl:ON.room.fl});
 else if(a==='leave'){if(confirm('방에서 나갈까요?'))leave()}
 else if(a==='kick'){if(confirm('이 사람을 방에서 내보낼까요?'))send({t:'kick',pid:t.dataset.p})}
 else if(a==='trade'){send({t:'tr:req',to:t.dataset.p});toast('거래를 신청했어요')}
 else if(a==='wsay')say($('onWI'));
 else if(a==='vc')voice(!ON.vc);
 else if(a==='claim'){t.disabled=true;if(await claim(t.dataset.id))MAIL=MAIL.filter(m=>m.id!==t.dataset.id);ON.mail=MAIL.length;paint()}
 else if(a==='claimall'){t.disabled=true;let n=0;for(const m of [...MAIL])if(await claim(m.id,true)){n++;MAIL=MAIL.filter(x=>x!==m)}ON.mail=MAIL.length;toast(`우편 ${n}개를 받았어요`,'#ffd34a');paint()}
 else if(a==='gpick')openPick('gift',(items,mats)=>{GIFT.items=items;GIFT.mats=mats;paint()});
 else if(a==='gsend')sendGift(t);
 else if(a==='mkq'){MKQ=$('mkQ').value.trim();loadMarket()}
 else if(a==='buy')buy(t);
 else if(a==='spick')openPick('sell',items=>{SELL=items[0]||null;paint()});
 else if(a==='sclr'){SELL=null;paint()}
 else if(a==='sell')sell(t);
 else if(a==='unlist')unlist(t);
 else if(a==='cpcode')copy(ON.me.code,'친구 코드를 복사했어요')}
function copy(s,msg){const ok=()=>toast(msg);try{navigator.clipboard.writeText(s).then(ok,()=>{prompt('복사해서 보내 주세요',s)})}catch(e){prompt('복사해서 보내 주세요',s)}}
async function sendGift(btn){const to=($('gTo').value||'').trim().toUpperCase();if(to.length!==8){toast(ERR.bad_to);return}
 const s=S(),items=GIFT.items.filter(it=>s.bag.includes(it)),b=bunOf(items,GIFT.mats,+$('gGd').value,+$('gSc').value);if(!b.items.length&&!Object.keys(b.mats).length&&!b.gold&&!b.sc){toast(ERR.empty);return}
 if(!confirm(`친구 코드 ${to}에게 보낼까요?\n${bunTxt(b)}`))return;btn.disabled=true;
 const err=takeBundle(b);if(err){toast(err);btn.disabled=false;return}
 const r=await api('gift',{to,bundle:b,nm:myNm(),note:$('gNote').value});btn.disabled=false;
 if(!r.ok){giveBundle(b);toast(em(r.code));return}GIFT={items:[],mats:{},gold:0,sc:0};toast('선물을 보냈어요','#ffd34a');paint()}
async function buy(btn){const x=MK.find(q=>q.id===btn.dataset.id);if(!x)return;const s=S();if(x.cur==='sc'?sc()<x.price:(s.gold||0)<x.price){toast(x.cur==='sc'?'별빛 결정이 모자라요':'골드가 모자라요');return}
 if(!confirm(`${iNm(x.item)}을(를) ${x.cur==='sc'?'별빛 결정 '+N(x.price)+'개':N(x.price)+' 골드'}에 살까요?`))return;btn.disabled=true;
 if(x.cur==='sc')s.sc=sc()-x.price;else s.gold-=x.price;G().save();
 const r=await api('market/buy',{id:x.id,price:x.price,cur:x.cur,nm:myNm()});
 if(!r.ok){if(x.cur==='sc')s.sc=sc()+x.price;else s.gold+=x.price;G().save();toast(em(r.code));loadMarket();return}
 giveBundle({items:[r.item],mats:{},gold:0,sc:0});toast('샀어요: '+iNm(r.item),'#ffd34a');G().sfx&&G().sfx('coin');loadMarket()}
async function sell(btn){const it=SELL,s=S();if(!it||!s.bag.includes(it)||!tradeable(it)){SELL=null;paint();return}const cur=$('sCur').value,price=Math.floor(+$('sPr').value||0);
 if(rule(it)==='sc'&&cur!=='sc'){toast(ERR.sc_only);return}if(cur==='sc'&&price<Math.max(1,scMin(it))){toast(`별빛 결정 ${Math.max(1,scMin(it))}개 이상으로 올려 주세요`);return}if(price<1){toast(ERR.bad_price);return}
 btn.disabled=true;gidOf(it);const o=bunOf([it]).items[0];s.bag=s.bag.filter(q=>q!==it);G().save();
 const r=await api('market/sell',{item:o,price,cur,nm:myNm(),name:iNm(it)});btn.disabled=false;
 if(!r.ok){s.bag.push(it);G().save();toast(em(r.code));return}SELL=null;toast('거래소에 올렸어요');loadMarket()}
async function unlist(btn){btn.disabled=true;const r=await api('market/cancel',{id:btn.dataset.id});if(!r.ok){toast(em(r.code));btn.disabled=false;return}giveBundle({items:[r.item],mats:{},gold:0,sc:0});toast('가방으로 돌아왔어요');loadMarket()}

/* ---------- 방 연결 ---------- */
function join(code,pw){leave(true);ON.code=code;ON.pw=pw||'';ON.want=true;ON.retry=0;connect()}
function connect(){if(!ON.want)return;const u=(location.protocol==='https:'?'wss://':'ws://')+location.host+'/api/online/ws?code='+encodeURIComponent(ON.code)+'&pw='+encodeURIComponent(ON.pw);let ws;try{ws=new WebSocket(u)}catch(e){toast('연결하지 못했어요');return}ON.ws=ws;
 ws.onopen=()=>{ON.retry=0;hello()};
 ws.onmessage=ev=>{let d;try{d=JSON.parse(ev.data)}catch(e){return}try{onMsg(d)}catch(e){console.error(e)}};
 ws.onclose=ev=>{if(ON.ws!==ws)return;ON.ws=null;if(ev.code===4000||ev.code===4002||ev.code===4001){if(ev.code!==4001)gone();return}if(ON.want&&ON.retry<6){ON.retry++;setTimeout(connect,1200*ON.retry)}else if(ON.want){toast('방 연결이 끊어졌어요');gone()}}}
function send(o){if(ON.ws&&ON.ws.readyState===1)ON.ws.send(JSON.stringify(o))}
function lookOf(){const s=S();if(!s)return null;const eq={};for(const [k,v] of Object.entries(s.eq||{}))if(v)eq[k]={b:v.b,g:v.g|0,e:v.e|0,sk:v.sk||null,aw:v.aw?1:0,jp:v.jp?1:0};return{look:s.look,eq,mf:G().maxFloor(),ti:(()=>{try{return G().titleOf()}catch(e){return''}})()}}
function hello(){const s=S();const lk=lookOf();ON.lookK=JSON.stringify(lk);send({t:'hello',nm:myNm(),lv:s?s.lv:1,look:lk})}
function leave(quiet){ON.want=false;voice(false);if(ON.ws){try{ON.ws.close()}catch(e){}ON.ws=null}if(ON.room&&!quiet)toast('방에서 나왔어요');ON.room=null;ON.mem=[];ON.rp.clear();ON.chat=[];ON.unread=0;closeTr();coop(false);if(ON.tab==='wait')ON.tab='rooms';paint();dock()}
function gone(){ON.want=false;ON.room=null;ON.mem=[];ON.rp.clear();closeTr();coop(false);voice(false);if(ON.tab==='wait')ON.tab='rooms';paint();dock()}
function onMsg(d){switch(d.t){
 case'err':toast(em(d.code));if(d.code==='pw'||d.code==='full'||d.code==='gone'||d.code==='kick')ON.want=false;break;
 case'hi':ON.selfPid=d.me;ON.room=d.room;ON.chat=(d.chat||[]).slice();ON.tab='wait';if($('onl').hidden)show(true,'wait');else paint();toast(`「${d.room.name}」 방에 들어왔어요`);try{history.replaceState(null,'',location.pathname)}catch(e){}if(d.room.started&&d.seed)ON.start={fl:d.room.fl,seed:d.seed,late:1};dock();break;
 case'room':ON.room=d.room;ON.mem=d.mem||[];for(const p of [...ON.rp.keys()])if(!ON.mem.some(m=>m.pid===p))ON.rp.delete(p);for(const m of ON.mem)if(m.pid!==ON.selfPid){const r=rp(m.pid);r.nm=m.nm;r.lv=m.lv;r.look=m.look}if(ON.vc)voiceSync();paint();paintBtn();dock();break;
 case'look':{const r=rp(d.pid);r.look=d.look;r.lv=d.lv;break}
 case'chat':ON.chat.push(d);if(ON.chat.length>80)ON.chat.shift();bubble(d.pid,d.msg);if(ON.tab!=='wait'||$('onl').hidden)ON.unread++;addLine(d);paintBtn();G().sfx&&d.pid!==ON.selfPid&&G().sfx('click');break;
 case'sys':ON.chat.push({sys:1,msg:d.msg});addLine({sys:1,msg:d.msg});break;
 case'bye':ON.rp.delete(d.pid);ON.bub.delete(d.pid);hangup(d.pid);break;
 case'start':ON.start={fl:d.fl,seed:d.seed};goStart();break;
 case'stop':toast('방장이 모험을 멈췄어요');break;
 case'pos':{const r=rp(d.pid);r.z=d.z;r.tx=d.x;r.ty=d.y;if(r.x==null||r.zz!==d.z){r.x=d.x;r.y=d.y;r.zz=d.z}r.f=d.f;r.a=d.a;r.hp=d.hp;r.mh=d.mh;r.t=performance.now();break}
 case'ev':(EVH[d.k]||(()=>{}))(d);break;
 case'rtc':onRtc(d.from,d.d);break;
 default:if(d.t&&d.t.startsWith('tr:'))onTr(d)}}
function rp(pid){let r=ON.rp.get(pid);if(!r){r={pid,nm:'',look:null};ON.rp.set(pid,r)}return r}
function say(inp){const v=(inp.value||'').trim();if(!v)return;send({t:'chat',msg:v,ch:'room'});inp.value=''}
function sendChat(){const i=$('onCI');const v=(i.value||'').trim();if(!v){typing(false);return}send({t:'chat',msg:v,ch:ON.ch});i.value='';typing(false)}
function typing(v){const c=$('onC');if(!c)return;c.classList.toggle('typing',v);const i=$('onCI');if(v)setTimeout(()=>i.focus(),30);else i.blur()}
function addLine(c){const wl=$('onWL');if(wl&&!$('onl').hidden&&ON.tab==='wait'){wl.insertAdjacentHTML('beforeend',chatLine(c));wl.scrollTop=1e9;ON.unread=0}
 if(c.ch==='party'&&c.pid!==ON.selfPid){const me=S(),r=ON.rp.get(c.pid);if(!me||!r||r.z!==me.zone)return}
 const cl=$('onCL');if(cl){cl.insertAdjacentHTML('beforeend',chatLine(c));while(cl.children.length>40)cl.firstChild.remove();cl.scrollTop=1e9;cl.classList.add('fresh');clearTimeout(addLine.t);addLine.t=setTimeout(()=>cl.classList.remove('fresh'),6000)}}
function dock(){const c=$('onC');if(!c)return;const intro=$('intro');c.hidden=!(ON.room&&(!intro||intro.hidden));const cb=$('onCB');if(cb)cb.hidden=c.hidden;paintBtn()}

/* ---------- 같이 출발: 모두 같은 층 던전으로 ---------- */
function goStart(){const st=ON.start;if(!st)return;const g=G();show(false);const intro=$('intro');
 const go=()=>{const s=S();if(!g.floorOpen(st.fl)){toast(`아직 ${st.fl}층을 못 열었어요. 대화와 거래는 계속 할 수 있어요`);return}const F=g.FLOORS[st.fl-1];if(!F)return;try{if(g.PAN)g.closeP()}catch(e){}if(s.zone!==F.dun)g.enterZone(F.dun);toast(`${st.fl}층 던전에서 함께 모험해요!`,'#7ad0ff');coop(true)};
 if(intro&&!intro.hidden){const b=$('iGo');if(b){b.click();const w=()=>{if(intro.hidden)setTimeout(go,300);else setTimeout(w,300)};w()}}else go();dock()}
function coop(v){const g=G();if(g&&g.NET)g.NET.mode=v?'coop':'solo'}

/* ---------- 1:1 거래 창 ---------- */
function onTr(d){const g=G();switch(d.t){
 case'tr:ask':{if(ON.tr){send({t:'tr:ans',id:d.id,ok:false});return}const ok=confirm(`${d.nm} 님이 거래를 신청했어요. 받을까요?`);send({t:'tr:ans',id:d.id,ok});break}
 case'tr:wait':toast(`${d.nm} 님의 답을 기다려요`);break;
 case'tr:open':ON.tr={id:d.id,a:d.a,b:d.b,an:d.an,bn:d.bn,off:{},ok:{},commit:false,mine:{items:[],mats:{},gold:0,sc:0},sent:false};show(false);trPaint();break;
 case'tr:upd':if(!ON.tr||ON.tr.id!==d.id)return;Object.assign(ON.tr,{off:d.off,ok:d.ok,commit:d.commit,need:d.need});trPaint();break;
 case'tr:commit':trCommit();break;
 case'tr:err':toast(d.code==='need_sc'?`이 거래에는 별빛 결정 ${d.n}개 이상을 올려야 해요`:em(d.code));break;
 case'tr:done':toast('거래가 끝났어요! 받은 물건을 가방에 넣어요','#ffd34a');claim(d.mail,true).then(ok=>{if(!ok){toast('받은 물건은 우편함에 있어요');loadMail()}});closeTr();break;
 case'tr:back':claim(d.mail,true).then(ok=>{if(ok)toast('맡겼던 물건을 돌려받았어요');else{toast('맡겼던 물건은 우편함에 있어요');loadMail()}});break;
 case'tr:end':if(ON.tr&&ON.tr.id===d.id){toast(d.by&&d.by===ON.selfPid?'거래를 취소했어요':em(d.why));closeTr()}break}}
function closeTr(){ON.tr=null;const t=$('onTr');if(t){t.hidden=true;t.innerHTML=''}}
function trPaint(){const T=ON.tr,t=$('onTr');if(!T||!t)return;const me=ON.selfPid,op=T.a===me?T.b:T.a,opn=T.a===me?T.bn:T.an;const mo=T.off[me]||T.mine,oo=T.off[op]||{items:[],mats:{},gold:0,sc:0};const need=(T.need||{})[me]|0;
 t.hidden=false;t.innerHTML=`<div class="ob"><div class="oh"><b>${E(opn)} 님과 거래</b><button class="btn o" data-t="x">거래 취소</button></div><div class="obody">
 <div class="otr"><div class="card"><b>받을 것</b> ${T.ok[op]?'<span class="ok">✔ 확인함</span>':''}<div class="obun">${bunHtml(oo)}</div></div>
 <div class="card"><b>내가 줄 것</b> ${T.ok[me]?'<span class="ok">✔ 확인함</span>':''}<div class="obun">${bunHtml(mo)}</div>
 ${T.commit?'':`<div class="orow"><button class="btn o" data-t="pick">고르기</button><label>골드<input data-tg="gold" type="number" min="0" value="${T.mine.gold||''}" placeholder="0"></label><label>별빛 결정<input data-tg="sc" type="number" min="0" value="${T.mine.sc||''}" placeholder="0"></label><button class="btn o" data-t="put">올리기</button></div>`}
 ${need?`<p class="muted">받을 것 중 결정 전용 장비가 있어 별빛 결정을 ${need}개 이상 올려야 해요.</p>`:''}</div></div>
 <div class="ofoot"><span class="muted">둘 다 「확인」을 누르면 물건이 서버에 맡겨지고 바로 바뀌어요. 올린 것이 바뀌면 확인이 풀려요.</span>${T.commit?'<b>바꾸는 중…</b>':`<button class="btn" data-t="ok">${T.ok[me]?'확인 풀기':'확인'}</button>`}</div></div></div>`}
function onTrInput(){}
function onTrClick(e){const b=e.target.closest('[data-t]');if(!b||!ON.tr)return;const T=ON.tr,k=b.dataset.t;G().sfx&&G().sfx('click');
 if(k==='x')send({t:'tr:cancel',id:T.id});
 else if(k==='pick')openPick('trade',(items,mats)=>{T.mine.items=items;T.mine.mats=mats;putTr()});
 else if(k==='put')putTr();
 else if(k==='ok'){send({t:'tr:ok',id:T.id,v:!T.ok[ON.selfPid]})}}
function putTr(){const T=ON.tr;if(!T)return;const t=$('onTr'),s=S();const gi=t.querySelector('[data-tg="gold"]'),si=t.querySelector('[data-tg="sc"]');if(gi)T.mine.gold=Math.min(s.gold|0,Math.max(0,Math.floor(+gi.value||0)));if(si)T.mine.sc=Math.min(sc(),Math.max(0,Math.floor(+si.value||0)));
 T.mine.items=T.mine.items.filter(it=>s.bag.includes(it)&&tradeable(it));T.mine.items.forEach(gidOf);T.sentB=bunOf(T.mine.items,T.mine.mats,T.mine.gold,T.mine.sc);send({t:'tr:put',id:T.id,b:T.sentB})}
function trCommit(){const T=ON.tr;if(!T||T.sent)return;T.sent=true;const b=T.off[ON.selfPid]||T.sentB||{items:[],mats:{},gold:0,sc:0};const err=takeBundle(b);if(err){toast(err);send({t:'tr:cancel',id:T.id});return}send({t:'tr:esc',id:T.id,b});trPaint()}

/* ---------- 말풍선 · 다른 플레이어 이름표 (게임 캔버스 위, 월드 좌표) ---------- */
function bubble(pid,msg){ON.bub.set(pid,{msg:String(msg).slice(0,60),t:performance.now()})}
function rr(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
function drawBub(g,x,y,b,tnow){const age=(tnow-b.t)/1000;if(age>6)return false;const a=age>5?6-age:1;g.save();g.globalAlpha=a;g.font='700 12px "Gothic A1",sans-serif';const lines=[];let cur='';for(const ch of b.msg){if(g.measureText(cur+ch).width>150){lines.push(cur);cur=ch}else cur+=ch}if(cur)lines.push(cur);const w=Math.min(160,Math.max(...lines.map(l=>g.measureText(l).width)))+14,h=lines.length*15+8;
 rr(g,x-w/2,y-h-8,w,h,8);g.fillStyle='rgba(255,255,255,.95)';g.fill();g.strokeStyle='rgba(43,45,66,.35)';g.lineWidth=1;g.stroke();g.beginPath();g.moveTo(x-5,y-8.5);g.lineTo(x,y-2);g.lineTo(x+5,y-8.5);g.fill();g.fillStyle='#2b2d42';g.textAlign='center';g.textBaseline='top';lines.forEach((l,i)=>g.fillText(l,x,y-h-4+i*15));g.restore();return true}
function draw(g){const s=S(),gg=G();if(!s||!ON.room)return;const P=gg.P,tn=performance.now();
 for(const r of ON.rp.values()){if(r.z!==s.zone||r.x==null)continue;const k=Math.min(1,(tn-(r.lt||tn))/100);r.lt=tn;if(r.tx!=null){r.x+=(r.tx-r.x)*Math.min(1,.18+k*.5);r.y+=(r.ty-r.y)*Math.min(1,.18+k*.5)}
  const x=gg.PX(r.x,r.y),y=gg.PY(r.x,r.y);if(!r.ph){g.save();g.globalAlpha=.9;g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.ellipse(x,y,16,7,0,0,Math.PI*2);g.fill();g.restore()}
  g.save();g.font='800 11.5px "Gothic A1",sans-serif';g.textAlign='center';g.lineWidth=3;g.strokeStyle='rgba(20,22,40,.8)';g.strokeText(r.nm,x,y-76);g.fillStyle='#9fe3ff';g.fillText(r.nm,x,y-76);if(r.mh){g.fillStyle='rgba(0,0,0,.45)';g.fillRect(x-18,y-72,36,4);g.fillStyle='#4fd27a';g.fillRect(x-18,y-72,36*Math.max(0,Math.min(1,r.hp/r.mh)),4)}g.restore();
  const b=ON.bub.get(r.pid);if(b&&!drawBub(g,x,y-88,b,tn))ON.bub.delete(r.pid)}
 const mb=ON.bub.get(ON.selfPid);if(mb&&P&&!drawBub(g,gg.PX(P.x,P.y),gg.PY(P.x,P.y)-72,mb,tn))ON.bub.delete(ON.selfPid)}

/* ---------- 위치 보내기 ---------- */
function tick(){requestAnimationFrame(tick);const s=S(),g=G();if(!s||!g||!ON.room||!ON.ws)return;const intro=$('intro');if(intro&&!intro.hidden)return;const t=performance.now();if(t-ON.posT<140)return;ON.posT=t;const P=g.P;if(!P)return;
 const a=P.dead>0?'dead':P.gather?'gather':P.swing>0?'atk':P.moving?'walk':'idle';send({t:'pos',z:s.zone,x:Math.round(P.x),y:Math.round(P.y),f:+(P.face||0).toFixed(2),a,hp:Math.round(P.hp||0),mh:Math.round(g.ST&&g.ST.hp||0)});
 if((tick.n=(tick.n||0)+1)%6===0){const lk=lookOf(),k=JSON.stringify(lk);if(k!==ON.lookK){ON.lookK=k;send({t:'look',look:lk,lv:s.lv})}}dock()}

/* ---------- 음성: 기기끼리 바로 연결 (STUN만, 회사·학교 망에서는 안 될 수 있음) ---------- */
const PCS=new Map();
async function voice(v){if(!v){if(ON.vc){ON.vc.getTracks().forEach(t=>t.stop());ON.vc=null}for(const p of [...PCS.keys()])hangup(p);if(ON.ws)send({t:'vc',v:false});paint();return}
 try{ON.vc=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true}})}catch(e){toast('마이크를 켜지 못했어요. 브라우저에서 마이크를 허용해 주세요');ON.vc=null;paint();return}
 send({t:'vc',v:true});toast('음성을 켰어요. 음성을 켠 사람끼리 들려요');paint()}
function voiceSync(){if(!ON.vc)return;for(const m of ON.mem){if(m.pid===ON.selfPid)continue;if(m.vc&&!PCS.has(m.pid)&&ON.selfPid<m.pid)call(m.pid);if(!m.vc&&PCS.has(m.pid))hangup(m.pid)}}
function pc(pid){let o=PCS.get(pid);if(o)return o;const c=new RTCPeerConnection({iceServers:[{urls:['stun:stun.l.google.com:19302','stun:stun1.l.google.com:19302']}]});o={c,au:null};PCS.set(pid,o);
 if(ON.vc)ON.vc.getTracks().forEach(t=>c.addTrack(t,ON.vc));c.onicecandidate=e=>{if(e.candidate)send({t:'rtc',to:pid,d:{ice:e.candidate}})};
 c.ontrack=e=>{if(!o.au){o.au=new Audio();o.au.autoplay=true;o.au.playsInline=true}o.au.srcObject=e.streams[0];o.au.play().catch(()=>{})};
 c.onconnectionstatechange=()=>{if(c.connectionState==='failed')toast('음성 연결이 안 돼요. 와이파이·데이터를 바꿔 보세요')};return o}
async function call(pid){const o=pc(pid);const of=await o.c.createOffer();await o.c.setLocalDescription(of);send({t:'rtc',to:pid,d:{sdp:o.c.localDescription}})}
async function onRtc(from,d){if(!ON.vc||!d)return;const o=pc(from);try{if(d.sdp){await o.c.setRemoteDescription(d.sdp);if(d.sdp.type==='offer'){const an=await o.c.createAnswer();await o.c.setLocalDescription(an);send({t:'rtc',to:from,d:{sdp:o.c.localDescription}})}}else if(d.ice)await o.c.addIceCandidate(d.ice)}catch(e){console.warn(e)}}
function hangup(pid){const o=PCS.get(pid);if(!o)return;try{o.c.close()}catch(e){}if(o.au)o.au.srcObject=null;PCS.delete(pid)}

/* ---------- 같이 하기 사건 (같은 층 보스 처치 알림 등) ---------- */
const EVH={kill:d=>{const r=ON.rp.get(d.pid);if(d.d&&d.d.boss)toast(`${r?r.nm:'동료'} 님이 ${E(d.d.n||'보스')}을(를) 쓰러뜨렸어요!`,'#ffd34a')}};
function hookCoop(){const g=G();if(!g||!g.NET||hookCoop.done)return;hookCoop.done=1;g.NET.on('mob:kill',d=>{if(ON.room&&d.boss){const s=S(),z=g.ZONES[s.zone]||{};send({t:'ev',k:'kill',d:{boss:1,n:(z.boss&&z.boss.n)||''}})}})}


/* ---------- 같은 구역 다른 모험가를 새 엔진(Phaser)으로 그리기: 내 캐릭터 그리는 syncPlayer 를 그 사람 장비로 잠깐 바꿔 다시 쓴다 ---------- */
const SLOT_KEYS = ['player', 'pShadow', 'prev', 'Pp', 'swN', 'swT', 'swCrit', 'heroKey', 'aura', 'auraP', 'helm'];

function fakeState(r, B) {
  const L = r.look || {};
  const eq = {};
  for (const [k, v] of Object.entries(L.eq || {})) if (v && B[v.b]) eq[k] = { b: v.b, g: v.g | 0, e: v.e | 0, sk: v.sk || null, aw: v.aw ? 1 : 0, jp: v.jp ? 1 : 0, subs: [], v: 1 };
  return { eq, look: L.look || {}, name: r.nm };
}
function fakeP(r, now) {
  const a = r.a || 'idle';
  // 공격 동작은 0.38초마다 새로 휘두르는 것처럼 보이게
  const ph = (now * 1000 / 380) % 1;
  return {
    face: typeof r.f === 'number' ? r.f : Math.PI / 2, moving: a === 'walk', dead: a === 'dead' ? 1 : 0,
    swing: a === 'atk' ? 0.25 * (1 - ph) + 0.001 : 0, gather: a === 'gather' ? { n: { k: 'tree' } } : null,
    hurt: 0, inv: 0, dash: 0, spin: 0, spd: 165,
  };
}

function syncRemotes(scene) {
  const ON = window.SFON, NETB = window.SFNET;
  const list = scene.remotes || (scene.remotes = new Map());
  const S = scene.get('S');
  const live = new Set();
  if (ON && ON.room && NETB && S && ON.rp) {
    const B = scene.get('B'), HC = NETB.HCOL || [], now = performance.now() / 1000, g0 = scene.get;
    for (const r of ON.rp.values()) {
      if (r.z !== S.zone || r.x == null) continue;
      live.add(r.pid);
      let o = list.get(r.pid);
      if (!o) {
        o = {
          player: scene.add.sprite(0, 0, 'hero_a_idle', 's_0').setOrigin(0.5, 0.86),
          pShadow: scene.add.image(0, 0, 'lg_shadow'),
          helm: scene.add.image(0, 0, '__DEFAULT').setOrigin(0.5, 1).setVisible(false),
          prev: { swing: 0, combo: 0 }, swN: 0, swT: -9, swCrit: 0, heroKey: 'hero_a', aura: null, auraP: null, Pp: [0, 0],
        };
        list.set(r.pid, o);
      }
      const fs = fakeState(r, B), fp = fakeP(r, now);
      const hi = fs.look && fs.look.hc, hc = hi > 0 && HC[hi] ? HC[hi][1] : null;
      const w = fs.eq.weapon, wt = w && B[w.b] ? B[w.b].wt || 'sword' : 'sword';
      o.Pp = [scene.PX(r.x, r.y), scene.PY(r.x, r.y)];
      // 내 것 잠깐 치워 두고 그 사람 것으로
      const keep = {};
      for (const k of SLOT_KEYS) { keep[k] = scene[k]; scene[k] = o[k]; }
      scene.get = (k) => (k === 'S' ? fs : k === 'hairColNow' ? () => hc : k === 'wtype' ? () => wt : g0(k));
      try { scene.syncPlayer(fp, fs); } catch (e) { /* 그림이 덜 온 동안은 다음 프레임에 */ }
      finally {
        for (const k of SLOT_KEYS) { o[k] = scene[k]; scene[k] = keep[k]; }
        scene.get = g0;
      }
      o.player.setVisible(true); o.pShadow.setVisible(true);
      r.ph = 1;
    }
  }
  for (const [pid, o] of list) {
    if (live.has(pid)) continue;
    o.player.destroy(); o.pShadow.destroy(); o.helm.destroy();
    if (o.aura) { o.aura.destroy(); (o.auraP || []).forEach((c) => c.destroy()); }
    list.delete(pid);
    const r = ON && ON.rp && ON.rp.get(pid); if (r) r.ph = 0;
  }
}

function hookPhaser(){const ph=window.PHW,sc=ph&&ph.scene;if(!sc||!sc.syncPlayer||sc.__onlHook){if(!(sc&&sc.__onlHook))setTimeout(hookPhaser,700);return}sc.__onlHook=1;const orig=sc.syncPlayer;let busy=0;sc.syncPlayer=function(P,S){orig.call(this,P,S);if(busy)return;busy=1;try{syncRemotes(this)}catch(e){}finally{busy=0}}}

/* ---------- 시작 ---------- */
function boot(){const g=G();if(!g||!g.S){setTimeout(boot,400);return}ui();hookEvents();hookCoop();g.draw=draw;paintBtn();
 const co=$('iCoop');if(co){co.classList.remove('off');const sm=co.querySelector('small');if(sm)sm.textContent=onSite()?'방·채팅·거래':'로그인 사이트에서';co.onclick=e=>{e.stopImmediatePropagation();show(true,ON.room?'wait':'rooms')}}
 if(onSite()){api('me').then(r=>{if(r.ok){ON.login=true;ON.me=r;loadMail()}else if(r.code==='login')ON.login=false;paint()});
  const q=new URLSearchParams(location.search).get('room');if(q&&/^[A-Za-z0-9]{5}$/.test(q)){const c=q.toUpperCase();api('room?code='+c).then(r=>{if(!r.ok||!r.exists){toast('초대받은 방이 없어졌어요');return}if(r.locked){const pw=prompt(`「${r.name}」 방의 비밀번호를 넣어 주세요`);if(pw==null)return;join(c,pw)}else join(c,'')})}
  setInterval(()=>{if(ON.login)loadMail()},90000)}
 else{const b=$('onBtn');if(b)b.hidden=true}
 requestAnimationFrame(tick);setInterval(dock,1000);hookPhaser();
 /* 캐릭터를 바꾸면(구글 계정 안 캐릭터 칸) 방·거래에서 나가고, 새 캐릭터로 다시 들어오게 */
 window.addEventListener('sf:charchange',()=>{if(ON.room||ON.ws){leave(true);toast('캐릭터를 바꿔서 방에서 나왔어요')}ON.rp.clear();ON.lookK='';paintBtn()})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
