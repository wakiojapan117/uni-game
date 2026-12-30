/* うーぼんご：かけらを輪郭にぴったり入れる早解きパズル */
(()=>{
const norm=c=>{const r=Math.min(...c.map(x=>x[0])),k=Math.min(...c.map(x=>x[1]));return c.map(x=>[x[0]-r,x[1]-k]).sort((a,b)=>a[0]-b[0]||a[1]-b[1])};
const rot=c=>norm(c.map(([r,k])=>[k,-r])),rotL=c=>norm(c.map(([r,k])=>[-k,r])),flip=c=>norm(c.map(([r,k])=>[r,-k]));
const size=c=>[Math.max(...c.map(x=>x[0]))+1,Math.max(...c.map(x=>x[1]))+1];
const parse=s=>norm(s.split('/').flatMap((l,r)=>[...l].map((ch,k)=>ch=='#'?[r,k]:null).filter(Boolean)));
const orients=c=>{const m=new Map();for(let f=0;f<2;f++){for(let i=0;i<4;i++){m.set(JSON.stringify(c),c);c=rot(c)}c=flip(c)}return[...m.values()]};
const POOL=['###','##/#.','####','###/#..','###/.#.','##./.##','##/##','###/##.','####/#...','####/.#..','##../.###','###/.#./.#.','#.#/###','#../#../###','#../##./.##','.##/##./.#.','##./.#./.##'].map(parse);
const LOOK=[['#e58a86','dot','fish'],['#6fb7c4','ring','turtle'],['#e9b872','bar','ray'],['#b79be0','dia','jelly']];
const mark=(m,x,y,s)=>{const c=x+s/2,d=y+s/2,q=s*.13;return m=='dot'?`<circle cx="${c}" cy="${d}" r="${q}" fill="#34235f55"/>`:m=='ring'?`<circle cx="${c}" cy="${d}" r="${q*1.3}" fill="none" stroke="#34235f55" stroke-width="${s*.07}"/>`:m=='bar'?`<path d="M${c-q*1.4} ${d}h${q*2.8}" stroke="#34235f55" stroke-width="${s*.09}" stroke-linecap="round"/>`:`<path d="M${c} ${d-q*1.5}l${q*1.5} ${q*1.5}l${-q*1.5} ${q*1.5}l${-q*1.5} ${-q*1.5}z" fill="#34235f55"/>`};
/* 宝石：点・名前・色・形（色だけに頼らないよう、形と数字でも分ける） */
const GEM={4:['赤','#e58a86','M10 1L19 7 16 19H4L1 7Z'],3:['青','#8fb6ee','M10 1L19 10 10 19 1 10Z'],2:['緑','#8ecbaa','M6 1H14L19 10 14 19H6L1 10Z'],1:['茶','#d3a878','M10 1A9 9 0 1 1 10 19A9 9 0 1 1 10 1Z']};
const gem=v=>`<svg class="ubongo-gem" viewBox="0 0 20 20" aria-label="${GEM[v][0]}${v}点"><path d="${GEM[v][2]}" fill="${GEM[v][1]}"/><text x="10" y="14.2" text-anchor="middle" font-size="12" font-weight="900" fill="#241a4a">${v}</text></svg>`;
const cellsPath=(c,s)=>c.map(([r,k])=>`M${k*s} ${r*s}h${s}v${s}h${-s}z`).join('');
function pieceSVG(c,s,col,m){const [h,w]=size(c),d=cellsPath(c,s);return `<svg width="${w*s}" height="${h*s}" style="display:block;overflow:visible"><path d="${d}" fill="none" stroke="#2a1d52" stroke-width="4" stroke-linejoin="round"/><path d="${d}" fill="${col}" stroke="#34235f2e" stroke-width="1"/>${c.map(([r,k])=>mark(m,k*s,r*s,s)).join('')}</svg>`}
/* 操作の絵：矢印の向きに回る */
const ARW='<path d="M5.2 13.500A8 8 0 1 0 8.300 6.300" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><path d="M10.800 1.600L4.600 6.700L11.600 10.400Z" fill="currentColor" stroke="currentColor" stroke-width="1" stroke-linejoin="round"/>';
const ICO={l:ARW,r:`<g transform="translate(26 0) scale(-1 1)">${ARW}</g>`,f:'<path d="M13 3V23" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-dasharray="2.4 4.4"/><path d="M9.500 6V20H2.500Z" fill="currentColor" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M16.500 6V20H23.500Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>'};
const ibtn=(k,t)=>`<svg viewBox="0 0 26 26" aria-hidden="true">${ICO[k]}</svg><span>${t}</span>`;
/* 出題：かけらをくっつけて穴のない形を作る（作った並べ方が答えになるので必ず解ける） */
function make(n,rnd,shuffle){
 for(let t=0;t<4000;t++){
  const ps=shuffle(POOL).slice(0,n),tot=ps.reduce((a,p)=>a+p.length,0);
  if(n==3?(tot<11):(tot<15||tot>19))continue;
  // 盤は番号の表で持つ（画面を止めないよう速く調べる）。g：置いたマス、G：表、box：置いた範囲
  const g=new Map(),out=[],W=32,G=new Uint8Array(W*W),at=(y,x)=>(y+12)*W+x+12;let ok=true,y0=0,y1=0,x0=0,x1=0;
  for(let i=0;i<n&&ok;i++){const cand=[];
   for(const o of orients(ps[i])){if(!i){cand.push({o,r:0,c:0,v:0});continue}
    const [oh,ow]=size(o);
    for(let r=Math.max(-6,y1-5);r<=6&&r+oh-1-y0<=5;r++)for(let c=Math.max(-6,x1-5);c<=6&&c+ow-1-x0<=5;c++){let v=0,bad=false;
     for(const [a,b] of o){const k=at(a+r,b+c);if(G[k]){bad=true;break}v+=G[k+1]+G[k-1]+G[k+W]+G[k-W]}
     if(!bad&&v>=2)cand.push({o,r,c,v})}}
   if(!cand.length){ok=false;break}
   cand.sort((a,b)=>b.v-a.v);const p=cand[rnd(i?Math.ceil(cand.length*.5):cand.length)];
   p.o.forEach(([a,b])=>{const y=a+p.r,x=b+p.c;g.set(y+','+x,[y,x]);G[at(y,x)]=1;y0=Math.min(y0,y);y1=Math.max(y1,y);x0=Math.min(x0,x);x1=Math.max(x1,x)});out.push(p)}
  if(!ok)continue;
  const v=[...g.values()],r0=Math.min(...v.map(z=>z[0])),c0=Math.min(...v.map(z=>z[1])),cells=norm(v),[h,w]=size(cells);
  // 穴（外とつながらない空き）を調べる
  const S=new Set(cells.map(String)),seen=new Set(['-1,-1']),q=[[-1,-1]];
  while(q.length){const [y,x]=q.pop();for(const [dy,dx] of [[1,0],[-1,0],[0,1],[0,-1]]){const a=y+dy,b=x+dx,k=a+','+b;if(a<-1||b<-1||a>h||b>w||S.has(k)||seen.has(k))continue;seen.add(k);q.push([a,b])}}
  if(seen.size+S.size!=(h+2)*(w+2))continue;
  return{cells,h,w,S,sol:out.map(p=>({cells:p.o,r:p.r-r0,c:p.c-c0}))}}
 throw Error('ubongo: 出題できず')}
/* CPUが解く秒数のめやすと、解けない率：1よわい 2ふつう 3つよい */
const BASE={3:[0,38,24,13],4:[0,62,42,23]},FAIL=[0,.25,.08,.01];
const CSS=`.ubongo-top{display:flex;justify-content:space-between;gap:6px;min-height:36px;align-items:center}.ubongo-top .pl{font-size:13px;line-height:1.2}.ubongo-top small{font-size:12px;color:var(--mist)}
.ubongo-time{display:flex;align-items:center;gap:8px;font-weight:700;font-size:14px;height:22px;white-space:nowrap}.ubongo-time i{flex:1;height:8px;border-radius:4px;background:#ffffff1f;overflow:hidden}.ubongo-time i::after{content:"";display:block;height:100%;border-radius:4px;background:var(--c,var(--gold));width:var(--w,100%)}.ubongo-time b{width:3.4em;text-align:right}
.ubongo-play{flex:1;min-height:0;position:relative;touch-action:none;margin:4px 0 8px}
.ubongo-shape{position:absolute;pointer-events:none}.ubongo-slot{position:absolute;border-radius:14px;background:#ffffff12;pointer-events:none;transition:background .15s}.ubongo-slot.on{background:#ffffff2e}
.ubongo-pc{position:absolute;left:0;top:0;width:0;height:0;pointer-events:none;z-index:2}.ubongo-pc.go{transition:transform .17s cubic-bezier(.2,.8,.3,1)}.ubongo-pc>div{position:absolute;transform-origin:0 0;transition:scale .15s,opacity .4s}.ubongo-pc.up{z-index:5}.ubongo-pc.up svg{filter:drop-shadow(0 8px 5px #0007)}
.ubongo-pc.sel svg path:first-child{stroke:var(--cream)}
.ubongo-tl{gap:7px}.ubongo-tl>.btn{padding:4px 2px;min-height:54px;font-size:13px;line-height:1.15;white-space:nowrap;display:grid;place-items:center;align-content:center;gap:1px}.ubongo-tl>.btn svg{width:26px;height:26px}
.ubongo-ghost{position:absolute;pointer-events:none;z-index:1;display:none}
.ubongo-crea{position:absolute;z-index:6;pointer-events:none;transform:translate(-50%,-50%);animation:ubongo-swim 1.1s cubic-bezier(.2,.7,.3,1) both}
@keyframes ubongo-swim{0%{opacity:0;translate:0 14px;scale:.5}45%{opacity:1;translate:0 0;scale:1.1}100%{translate:0 -6px;scale:1}}
.ubongo-res{position:absolute;left:0;right:0;bottom:0;display:grid;grid-template-columns:1fr 1fr;gap:6px;align-content:center;animation:rise .3s both}.ubongo-res>div{background:#ffffff17;border-radius:12px;padding:5px 8px;display:flex;align-items:center;gap:6px;font-size:13px;font-weight:700;line-height:1.25}.ubongo-res>div:only-child{grid-column:1/3;justify-content:center}.ubongo-res i{width:26px;height:26px;border-radius:50%;display:grid;place-items:center;flex:none}.ubongo-res i svg{width:76%}.ubongo-res b{margin-left:auto;font-size:18px;color:var(--gold)}.ubongo-res small{font-size:12px;color:var(--mist)}.ubongo-res svg.ubongo-gem,svg.ubongo-gem{width:20px;height:20px;vertical-align:-4px;margin-right:2px}`;

SEA.add({id:'ubongo',name:'うーぼんご',kind:'board',icon:'shell',color:'var(--sand)',people:'1〜4人',min:1,max:4,total:2,
rules:['明るい形に、かけらを全部ぴったり入れれば完成。','指で引っぱって置く。軽く押すと右に回る。「左に回す」「右に回す」「裏返す」でも向きを変えられる。','解けた人は袋から宝石を1つ引く。赤4・青3・緑2・茶1点。','さらに1番は青、2番は茶を必ずもらう。','時間切れは宝石なし。全員だめなら1回だけやり直し。','合計点で勝負。同点は決定戦。ひとりの時は残り10秒ごとに1点おまけ。'],
options:[{key:'k',label:'むずかしさ',choices:[[3,'かけら3個'],[4,'かけら4個']],def:3},{key:'q',label:'問題の数',choices:[[5,'5問（短い版）'],[9,'9問（ふつう）']],def:5}],
async start(ctx){
 const {el,rnd,opts}=ctx,n=ctx.n,me=ctx.me,K=opts.k||3,P=ctx.players().map(p=>({...p,score:0,gems:[]})),LIM=K==3?60:90,Q=opts.q||5;
 // 袋に4色を10個ずつ。青と茶は問題の数だけ別に並べておく
 let bag=ctx.shuffle([4,3,2,1].flatMap(v=>Array(10).fill(v))),track=[Q,Q],lim=LIM,extra=false,again=false,champ=null;
 ctx.root.append(el(`<style id="css-ubongo">${CSS}</style>`));
 const top=el('<div class="ubongo-top"></div>'),time=el('<div class="ubongo-time"><span></span><i></i><b></b></div>'),msg=el('<div class="msg"></div>'),play=el('<div class="ubongo-play"></div>'),btns=el('<div class="row" style="min-height:54px"></div>');
 ctx.root.append(top,time,msg,play,btns);
 const say=t=>msg.textContent=t;
 const setBtns=a=>{btns.innerHTML='';btns.classList.toggle('ubongo-tl',a.length>2);a.forEach(b=>{const e=el(`<button class="btn ${b.sub?'sub':''}">${b.t}</button>`);e.onclick=b.f;btns.append(e)})};
 let q=0,pz,pcs=[],live=false,sel=null,drag=null,L={},shape,ghost,endRound=null,elapsed=0,res=[],st=[],run=false,cw=[],T=[],who=[],t0=0;
 const order=[...P.slice(me),...P.slice(0,me)],solved=i=>typeof st[i]=='number'&&st[i]>=0;
 const head=()=>{top.innerHTML=order.map(p=>ctx.plHTML(p,run&&solved(p.i),`${p.score}点${!run?'':solved(p.i)?'・とけた':st[p.i]===-1?'・あきらめ':''}`)).join('')};
 const clock=()=>{if(extra){time.children[0].textContent='決定戦';time.children[1].style.setProperty('--w','100%');time.children[1].style.setProperty('--c','var(--gold)');time.children[2].textContent=`${Math.floor(elapsed)}秒`;return}
  const r=Math.max(0,Math.min(LIM,lim-elapsed));time.children[0].textContent=again?`第${q}問 やり直し`:`第${q}問`;time.children[1].style.setProperty('--w',r/LIM*100+'%');time.children[1].style.setProperty('--c',r<=10?'var(--coral)':'var(--gold)');time.children[2].textContent=`${Math.ceil(r)}秒`};
 /* 置き場所の計算。盤も手元も同じ座標（play の左上が0,0）で扱う */
 function layout(){const W=play.clientWidth,H=play.clientHeight;if(!pz||!W)return;
  const slot=Math.min((W-(K-1)*8)/K,130,H*.34),s=Math.floor(Math.min(54,(W-12)/pz.w,(H-slot-22)/pz.h));
  L={W,H,slot,s,ts:Math.min(s,slot*.9/4),x:Math.round((W-pz.w*s)/2),y:Math.round((H-slot-12-pz.h*s)/2),sx:i=>(W-K*slot-(K-1)*8)/2+i*(slot+8),sy:H-slot};
  shape.style.cssText=`left:${L.x}px;top:${L.y}px`;const d=cellsPath(pz.cells,s);
  shape.innerHTML=`<svg width="${pz.w*s}" height="${pz.h*s}" style="display:block;overflow:visible"><path d="${d}" fill="none" stroke="#c6a3c6" stroke-width="9" stroke-linejoin="round"/><path d="${d}" fill="#fff1df" stroke="#e2cfd0" stroke-width="1"/></svg>`;
  pcs.forEach((p,i)=>{p.slot.style.cssText=`left:${L.sx(i)}px;top:${L.sy}px;width:${slot}px;height:${slot}px`;draw(p);home(p,false)})}
 function draw(p){const [h,w]=size(p.cells);p.h=h;p.w=w;p.in.innerHTML=pieceSVG(p.cells,L.s,p.col,p.mk);p.in.style.left=-w*L.s/2+'px';p.in.style.top=-h*L.s/2+'px';p.in.style.transformOrigin='50% 50%'}
 const at=(p,x,y)=>{p.x=x;p.y=y;p.el.style.transform=`translate(${x}px,${y}px)`};
 function home(p,anim=true){p.el.classList.toggle('go',anim);p.el.classList.remove('up');p.in.style.scale=p.pos?1:L.ts/L.s;
  if(p.pos)at(p,L.x+(p.pos.c+p.w/2)*L.s,L.y+(p.pos.r+p.h/2)*L.s);else at(p,L.sx(p.i)+L.slot/2,L.sy+L.slot/2)}
 const free=(p,r,c)=>p.cells.every(([a,b])=>pz.S.has((a+r)+','+(b+c))&&!pcs.some(o=>o!=p&&o.pos&&o.cells.some(([y,x])=>y+o.pos.r==a+r&&x+o.pos.c==b+c)));
 // 中心が(x,y)のとき、いちばん近い「はまる場所」
 function snap(p,x,y,lim=.85){const c=(x-L.x)/L.s-p.w/2,r=(y-L.y)/L.s-p.h/2;let b=null,bd=lim*lim;
  for(let i=Math.floor(r)-1;i<=r+2;i++)for(let j=Math.floor(c)-1;j<=c+2;j++){const d=(i-r)**2+(j-c)**2;if(d<bd&&free(p,i,j)){bd=d;b={r:i,c:j}}}return b}
 function choose(p){sel=p;pcs.forEach(o=>{o.el.classList.toggle('sel',o==p);o.slot.classList.toggle('on',o==p)})}
 function turn(p,f,kind){if(!live||drag&&drag.on)return;choose(p);const x=p.x,y=p.y,was=p.pos;p.cells=f(p.cells);p.pos=null;draw(p);
  if(was){p.pos=snap(p,x,y,1.05);if(!p.pos)say('そこでは入らないので手元に戻した')}
  home(p);ctx.sfx('select');
  p.in.firstChild.animate(kind!='f'?[{transform:`rotate(${kind=='r'?-90:90}deg)`},{transform:'rotate(0deg)'}]:[{transform:'scaleX(-1)'},{transform:'none'}],{duration:180,easing:'cubic-bezier(.2,.8,.3,1)'});check()}
 function check(){if(live&&pcs.every(p=>p.pos))finish(Math.min(Math.round(elapsed*1000),extra?Infinity:lim*1000-1))}
 // 自分の結果を送る：数=解けた時のミリ秒、null=時間切れ、-1=あきらめた
 function finish(v){if(!live)return;live=false;const f=endRound;endRound=null;setBtns([]);f(v)}
 /* 時計は端末ごとに持つ。部屋では実際の時刻で測り、画面を開き直しても残り時間から続ける。1台の時は窓を開いている間だけ止まる */
 const KEY=()=>ctx.game().gid+':'+q;
 function startClock(){elapsed=0;if(!ctx.net)return;t0=0;try{const [a,b]=(sessionStorage.bg_ubongo||'').split('|');if(a==KEY())t0=+b}catch(e){}
  if(!t0){t0=Date.now();if(!ctx.ff)try{sessionStorage.bg_ubongo=KEY()+'|'+t0}catch(e){}}}
 function ticker(){let last=performance.now();const tick=()=>{if(!run)return;const now=performance.now();if(ctx.net)elapsed=Math.max(0,Date.now()-t0)/1000;else if(!document.querySelector('.veil'))elapsed+=Math.min(now-last,500)/1000;last=now;
   if(live&&elapsed>=lim)finish(null);
   // 決定戦で、ほかの全員があきらめたら、その時点で勝ち
   if(live&&extra&&who.every(i=>i==me||st[i]===-1))finish(Math.round(elapsed*1000));
   cw=cw.filter(f=>!f());clock();ctx.later(tick,150)};tick()}
 /* CPU：解く秒数を先に決めておき、その時刻になったら答える。人がみんな終わっていたら待たずに答える */
 const peopleDone=()=>who.every(i=>ctx.isCpu(i)||st[i]!==undefined);
 const draw1=i=>{const lv=ctx.lvOf(i),u=ctx.u.random;return !extra&&u()<FAIL[lv]?Infinity:BASE[K][lv]*(.55+u()*1.1+(u()<.2?1.2:0))};
 function cpuSolve(i,lo){if(T[i]==null)T[i]=draw1(i);if(T[i]<lo)T[i]=lo+3+ctx.u.random()*LIM*.6;const t=T[i],v=()=>t<lim?Math.round(t*1000):null;
  return ctx.auto?v():new Promise(r=>cw.push(()=>{if(elapsed<Math.min(t,lim)&&!peopleDone())return false;r(v());return true}))}
 const play1=()=>new Promise(r=>{endRound=r;live=true;const T=(k,t,f)=>({t:ibtn(k,t),f:()=>sel?turn(sel,f,k):say('先にかけらを選ぶ')});setBtns([T('l','左に回す',rotL),T('r','右に回す',rot),T('f','裏返す',flip),{t:ctx.net?'あきらめる':'答えを見る',sub:true,f:()=>finish(-1)}])});
 const celebrate=()=>{ctx.sfx('good');say('ぴったり！');if(ctx.auto)return;setBtns([]);pcs.forEach((p,i)=>ctx.later(()=>{p.in.style.scale=.7;p.in.style.opacity=0;const m=L.s*Math.min(2.1,Math.max(1.6,Math.min(p.w,p.h)*1));
     // 影は、かけらの重心にいちばん近いマスの上に出す
     const gy=p.cells.reduce((a,z)=>a+z[0],0)/p.cells.length+.5,gx=p.cells.reduce((a,z)=>a+z[1],0)/p.cells.length+.5;
     play.append(el(`<div class="ubongo-crea" style="left:${L.x+(p.pos.c+gx)*L.s}px;top:${L.y+(p.pos.r+gy)*L.s}px;width:${m}px">${ctx.icon(p.cr,p.mk=='bar'?'#c98f3c':p.mk=='ring'?'#3d8797':p.mk=='dot'?'#cf6460':'#8461bd')}</div>`))},i*110))};
 const placed=()=>pcs.every(p=>p.pos),putSol=()=>{stopDrag();choose(null);pcs.forEach(p=>p.pos=null);pcs.forEach(p=>{p.cells=p.sol.cells;draw(p);if(!free(p,p.sol.r,p.sol.c))throw Error('ubongo: 答えが入らない');p.pos={r:p.sol.r,c:p.sol.c};home(p)})};
 const stopDrag=()=>{if(!drag)return;cancelAnimationFrame(drag.raf);drag.p.pos=null;ghost.style.display='none';home(drag.p);drag=null};
 /* ids の人が同時に解く。結果が1つ届くたびに、全員の画面に知らせる。順位は全部そろってから決める */
 const ask=(ids,lo,hi)=>Promise.all(ids.map(async i=>{const v=await ctx.decide(i,play1,()=>cpuSolve(i,lo));if(ctx.dead)return;
  st[i]=typeof v=='number'&&v>=0?Math.max(lo*1000,Math.min(v,hi*1000-1)):v===-1?-1:null;
  if(extra&&solved(i))lim=Math.min(lim,st[i]/1000);// 決定戦は、だれかが解いた時間より先はない
  head();const left=ids.some(j=>st[j]===undefined);
  if(i==me){live=false;endRound=null;setBtns([]);if(solved(i)&&placed())celebrate();
   if(st[i]===-1&&!ctx.auto)putSol();// あきらめた人の画面にだけ、すぐ答えを出す
   if(left&&!ctx.ff)say(solved(i)?'ぴったり！ ほかの人を待っています':st[i]===-1?'答えはこの形。ほかの人を待っています':'ほかの人を待っています')}
  else if(solved(i)&&left){ctx.sfx('turn');say(`${P[i].name}が解いた！${st[me]!==undefined?' ほかの人を待っています':''}`)}}));
 /* 指の操作 */
 const pt=e=>{const r=play.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
 function hit(x,y){if(y>=L.sy-6){const i=pcs.findIndex((p,i)=>x>=L.sx(i)-4&&x<=L.sx(i)+L.slot+4);return i>=0&&!pcs[i].pos?pcs[i]:null}
  let b=null,bd=L.s*.95;for(const p of pcs)if(p.pos)for(const [a,c] of p.cells){const d=Math.hypot(x-(L.x+(p.pos.c+c+.5)*L.s),y-(L.y+(p.pos.r+a+.5)*L.s));if(d<bd){bd=d;b=p}}return b}
 ctx.on(play,'pointerdown',e=>{if(!live||drag||e.button)return;const [x,y]=pt(e),p=hit(x,y);if(!p)return;e.preventDefault();choose(p);
  const z=p.pos?1:L.ts/L.s,hw=p.w*L.s/2,hh=p.h*L.s/2,cl=(v,m)=>Math.max(-m,Math.min(m,v));
  drag={id:e.pointerId,p,x0:x,y0:y,x,y,ox:cl((p.x-x)/z,hw),oy:cl((p.y-y)/z,hh),touch:e.pointerType!='mouse',on:false,was:p.pos}});
 const goal=d=>[d.x+d.ox,d.touch?d.y-26-d.p.h*L.s/2:d.y+d.oy-6];
 function follow(){const d=drag;if(!d||!d.on)return;const [gx,gy]=goal(d),t=Math.min(1,(performance.now()-d.t)/130),k=(1-t)**2;at(d.p,gx+(d.fx-gx)*k*(t<1?1:0),gy+(d.fy-gy)*k*(t<1?1:0));if(t<1&&!ctx.dead&&!d.raf)d.raf=requestAnimationFrame(()=>{d.raf=0;follow()})}
 ctx.on(window,'pointermove',e=>{const d=drag;if(!d||e.pointerId!=d.id)return;[d.x,d.y]=pt(e);
  if(!d.on){if(Math.hypot(d.x-d.x0,d.y-d.y0)<8)return;d.on=true;d.t=performance.now();d.fx=d.p.x;d.fy=d.p.y;d.p.pos=null;d.p.el.classList.remove('go');d.p.el.classList.add('up');d.p.in.style.scale=1}
  follow();const s=snap(d.p,...goal(d)),k=s&&s.r+','+s.c;
  if(k!=d.k){d.k=k;d.s=s;ghost.style.display=s?'block':'none';if(s){ghost.style.left=L.x+s.c*L.s+'px';ghost.style.top=L.y+s.r*L.s+'px';const [h,w]=size(d.p.cells);ghost.innerHTML=`<svg width="${w*L.s}" height="${h*L.s}" style="display:block;overflow:visible"><path d="${cellsPath(d.p.cells,L.s)}" fill="${d.p.col}" fill-opacity=".55" stroke="${d.p.col}" stroke-width="3" stroke-linejoin="round"/></svg>`}}});
 function drop(e,cancel){const d=drag;if(!d||e.pointerId!=d.id)return;drag=null;cancelAnimationFrame(d.raf);if(!d.on){if(!cancel&&live)turn(d.p,rot,'r');return}
  ghost.style.display='none';d.p.pos=cancel||!live?d.was:d.s||null;if(d.p.pos&&!free(d.p,d.p.pos.r,d.p.pos.c))d.p.pos=null;home(d.p);if(d.p.pos){ctx.sfx('play');const l=pcs.filter(p=>!p.pos).length;say(l?`あと${l}個`:'')}else say('かけらを明るい形の中へ');check()}
 ctx.on(window,'pointerup',e=>drop(e));ctx.on(window,'pointercancel',e=>drop(e,true));ctx.on(window,'resize',()=>{if(!drag)layout()});

 const top2=()=>{const m=Math.max(...P.map(p=>p.score));return P.map((p,i)=>i).filter(i=>P[i].score==m)};
 ctx.debug={P,get pz(){return pz},get pcs(){return pcs},get L(){return L},get bag(){return bag},get track(){return track},get live(){return live},get champ(){return champ},get elapsed(){return elapsed},set elapsed(v){elapsed=v},get q(){return q},Q,LIM};// 検査用
 for(q=1;;q++){
  who=P.map((_,i)=>i);
  if(q>Q){who=top2();if(who.length<2)break;extra=true;
   if(who.every(i=>P[i].cpu)){// CPUだけの決定戦は、解く速さだけ比べて終わり
    champ=who[await ctx.once(()=>{const t=who.map(draw1);return t.indexOf(Math.min(...t))})]??who[0];say('同点の決定戦');await ctx.toast(`${who.map(i=>P[i].name).join('と')}の決定戦。${P[champ].name}が先に解いた`,2200);break}}
  again=false;lim=extra?Infinity:LIM;st=[];T=[];cw=[];run=false;
  pz=make(K,rnd,ctx.shuffle);play.innerHTML='';sel=null;drag=null;elapsed=0;res=P.map(()=>null);
  shape=el('<div class="ubongo-shape"></div>');ghost=el('<div class="ubongo-ghost"></div>');play.append(shape,ghost);
  const ord=ctx.shuffle(pz.sol);pcs=ord.map((s,i)=>{const [col,mk,cr]=LOOK[i],p={i,sol:s,col,mk,cr,pos:null,cells:ctx.pick(orients(s.cells)),slot:el('<div class="ubongo-slot"></div>'),el:el('<div class="ubongo-pc"><div></div></div>')};p.in=p.el.firstChild;play.append(p.slot,p.el);return p});
  const inIt=who.includes(me);head();clock();setBtns([]);
  layout();say(inIt?'かけらを明るい形の中へ':`${who.map(i=>P[i].name).join('と')}の決定戦`);await ctx.toast(extra?'同点！ 先に解いた人の勝ち':`第${q}問`,extra?1500:800);if(ctx.dead)return;
  run=true;startClock();if(!ctx.auto)ticker();
  await ask(who,0,extra?Infinity:LIM);if(ctx.dead)return;
  // だれも解けなければ、砂時計をもう1回。あきらめた人は入らない
  if(!extra&&!who.some(solved)&&who.some(i=>st[i]===null)){again=true;lim=2*LIM;const ids=who.filter(i=>st[i]===null);ids.forEach(i=>delete st[i]);ctx.sfx('turn');say(st[me]===-1?'答えはこの形。ほかの人はもう一度挑戦中':'だれも解けていない。砂時計をもう一度！');await ask(ids,LIM,2*LIM);if(ctx.dead)return}
  run=false;live=false;const cut=extra?Infinity:again?2*LIM:LIM,ok=solved(me);
  stopDrag();choose(null);
  P.forEach((p,i)=>res[i]=solved(i)?st[i]/1000:null);if(ctx.auto&&ok)putSol();
  const rk=P.map((p,i)=>i).filter(i=>res[i]!=null).sort((a,b)=>res[a]-res[b]||a-b);let got=[];
  if(extra&&!rk.length){say('だれも解けなかった。もう一度');await ctx.wait(1500);continue}
  if(extra)champ=rk[0];
  else{const add=P.map(()=>[]);rk.forEach((i,r)=>{if(r<2){track[r]--;add[i].push(r?1:3)}add[i].push(bag.pop())});
   // だれも取らなかった青と茶は袋へ
   [3,1].forEach((v,r)=>{if(rk.length<=r){track[r]--;bag.push(v)}});bag=ctx.shuffle(bag);
   got=P.map((p,i)=>{const r=rk.indexOf(i);if(r<0)return null;const bonus=n==1?Math.max(0,Math.floor((LIM-res[i])/10)):0,sum=add[i].reduce((a,b)=>a+b,0)+bonus;p.gems.push(...add[i]);p.score+=sum;return{r,g:add[i],bonus,sum}})}
  if(SEA.check)SEA.check(ctx.debug,{res:res.slice(),got,cut,extra,ok});
  setBtns([]);
  if(ok&&placed()){say('ぴったり！');await ctx.wait(1350)}
  else{ctx.sfx(ok?'good':'bad');say(ok?'ぴったり！':extra?`${P[champ].name}が先に解いた。答えはこの形`:st[me]===null?'時間切れ。答えはこの形':'答えはこの形');putSol();await ctx.wait(500)}
  if(ctx.dead)return;head();
  if(!ctx.auto){pcs.forEach(p=>p.slot.style.display='none');
   play.append(el(`<div class="ubongo-res" style="height:${L.slot}px">${extra?`<div>決定戦は${P[champ].name}の勝ち</div>`:order.map(p=>{const i=p.i,g=got[i];return `<div><i style="background:${p.color}">${ctx.icon(p.icon,'#34235f')}</i><span>${g&&n>1?g.r+1+'番 ':''}${p.name}<br><small>${g?`${g.g.map(gem).join('')} ${res[i].toFixed(1)}秒${g.bonus?` 時間＋${g.bonus}`:''}`:'解けず'}</small></span><b>+${g?g.sum:0}</b></div>`}).join('')}</div>`));
   if(ctx.net){say(q<Q?'まもなく次の問題':extra?'決まり！':'これで全部');await ctx.wait(4500)}else await new Promise(r=>setBtns([{t:q<Q?'次の問題へ':!extra&&n>1&&top2().length>1?'決定戦へ':'結果を見る',f:()=>{ctx.sfx('select');r()}}]));if(ctx.dead)return}
  if(extra)break;
 }
 if(ctx.dead)return;const top1=champ!=null?P[champ]:null,s=P.slice().sort((a,b)=>b.score-a.score||(b==top1)-(a==top1));
 ctx.result({title:n==1?'おつかれさま':s[0].me?'あなたの勝ち':`${s[0].name}の勝ち`,rows:s.map(p=>({seat:p.i,name:p.name,score:p.score+'点',me:p.me,rank:top1&&p!=top1&&p.score==top1.score?2:s.findIndex(z=>z.score==p.score)+1})),note:order.map(p=>`${p.name}：${[4,3,2,1].map(v=>GEM[v][0]+p.gems.filter(g=>g==v).length).join(' ')}`).join('<br>')});
}});
})();
