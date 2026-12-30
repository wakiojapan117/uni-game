/* うーぼんご：かけらを輪郭にぴったり入れる早解きパズル */
(()=>{
const norm=c=>{const r=Math.min(...c.map(x=>x[0])),k=Math.min(...c.map(x=>x[1]));return c.map(x=>[x[0]-r,x[1]-k]).sort((a,b)=>a[0]-b[0]||a[1]-b[1])};
const rot=c=>norm(c.map(([r,k])=>[k,-r])),rotL=c=>norm(c.map(([r,k])=>[-k,r])),flip=c=>norm(c.map(([r,k])=>[r,-k]));
const size=c=>[Math.max(...c.map(x=>x[0]))+1,Math.max(...c.map(x=>x[1]))+1];
const parse=s=>norm(s.split('/').flatMap((l,r)=>[...l].map((ch,k)=>ch=='#'?[r,k]:null).filter(Boolean)));
const orients=c=>{const m=new Map();for(let f=0;f<2;f++){for(let i=0;i<4;i++){m.set(JSON.stringify(c),c);c=rot(c)}c=flip(c)}return[...m.values()]};
const POOL=['###','##/#.','####','###/#..','###/.#.','##./.##','##/##','###/##.','####/#...','####/.#..','##../.###','###/.#./.#.','#.#/###','#../#../###','#../##./.##','.##/##./.#.','##./.#./.##'].map(parse);
const LOOK=[['#f2866f','#c9563f','fish'],['#46b4c2','#23808d','turtle'],['#f6bf55','#b97f14','ray'],['#a58ce4','#7455c0','jelly']],SEAT=['#ea7751','#2b93a3','#8877bc','#4a515c'];
/* 宝石：点・名前・色・形（色だけに頼らないよう、形と数字でも分ける） */
const GEM={4:['赤','#e58a86','M10 1L19 7 16 19H4L1 7Z'],3:['青','#8fb6ee','M10 1L19 10 10 19 1 10Z'],2:['緑','#8ecbaa','M6 1H14L19 10 14 19H6L1 10Z'],1:['茶','#d3a878','M10 1A9 9 0 1 1 10 19A9 9 0 1 1 10 1Z']};
const gem=v=>`<svg class="ubongo-gem" viewBox="0 0 20 20" aria-label="${GEM[v][0]}${v}点"><path d="${GEM[v][2]}" fill="${GEM[v][1]}"/><text x="10" y="14.2" text-anchor="middle" font-size="12" font-weight="900" fill="#241a4a">${v}</text></svg>`;
const cellsPath=(c,s)=>c.map(([r,k])=>`M${k*s} ${r*s}h${s}v${s}h${-s}z`).join('');
/* ---- 絵 ----
   かけらは、Blenderで描いたマスの絵を並べて作る（img/ubongo/k.webp）。横＝つながっている向き（上1 右2 下4 左8 の和）、縦＝色。
   絵の上の面がちょうど1マスで、下にだけ側面が少しはみ出す。向きが変わるたびに描き直すので、光はいつも左上から当たる */
const TP=128,TH=140,TV=135,PM=.12,SM=.6,AT=new Image;let ready=false;const onReady=new Set;AT.onload=()=>{ready=true;onReady.forEach(f=>f())};AT.src='img/ubongo/k.webp?v=12301100';
const dpr=()=>Math.min(3,window.devicePixelRatio||1);
// m＝まわりの余白（マス）。g は 1マス=q の座標で、余白の内側の角が原点
const cv=(w,h,s,m,f)=>{const q=Math.round(s*dpr()),c=document.createElement('canvas'),o=Math.round(m*q);c.width=w*q+2*o;c.height=h*q+2*o;c.style.cssText=`position:absolute;display:block;left:${-o/q*s}px;top:${-o/q*s}px;width:${c.width/q*s}px;height:${c.height/q*s}px`;const g=c.getContext('2d');g.translate(o,o);f(g,q);return c};
const rr=(g,x,y,w,h,r)=>{g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
const bodyArt=(c,s,k)=>{const [h,w]=size(c),H=new Set(c.map(String));return cv(w,h,s,PM,(g,q)=>{g.fillStyle=LOOK[k][0];c.forEach(([a,b])=>{if(H.has(a+1+','+b)&&H.has(a+','+(b+1))&&H.has(a+1+','+(b+1)))g.fillRect((b+.95)*q,(a+.95)*q,.1*q,.1*q)});if(ready)c.forEach(([a,b])=>{let i=0;[[-1,0],[0,1],[1,0],[0,-1]].forEach(([y,x],n)=>{if(H.has((a+y)+','+(b+x)))i|=1<<n});const t=i&4?TP:TV;g.drawImage(AT,i*TP,k*TH,TP,t,b*q,a*q,q,q*t/TP)});else{g.fillStyle=LOOK[k][0];c.forEach(([a,b])=>g.fillRect(b*q,a*q,q,q))}})};
const shadeArt=(c,s)=>{const [h,w]=size(c);return cv(w,h,s,SM,(g,q)=>{g.shadowColor='rgba(52,72,104,.62)';g.shadowBlur=.15*q;g.shadowOffsetX=9000;g.fillStyle='#000';g.beginPath();c.forEach(([a,b])=>g.rect(b*q-9000,a*q,q,q));g.fill()})};
const lineArt=(c,s)=>{const [h,w]=size(c);return cv(w,h,s,PM,(g,q)=>{g.strokeStyle='#2f3640';g.lineWidth=.12*q;g.lineJoin='round';g.beginPath();c.forEach(([a,b])=>g.rect((b+.02)*q,(a+.02)*q,.96*q,.96*q));g.stroke()})};
const tileArt=(g,q,a,b,c1,c2)=>{const n=g.createLinearGradient(b*q,a*q,(b+1)*q,(a+1)*q);n.addColorStop(0,c1);n.addColorStop(1,c2);g.fillStyle=n;g.beginPath();rr(g,(b+.03)*q,(a+.03)*q,.94*q,.94*q,.1*q);g.fill()};
// 盤のくぼみ。底のマスと、左上のふちが落とす影
const pitArt=(c,h,w,s)=>cv(w,h,s,.3,(g,q)=>{const e=.045*q,P=(x=0,y=0)=>c.forEach(([a,b])=>g.rect(b*q-e+x,a*q-e+y,q+2*e,q+2*e));
 g.fillStyle='#fff';g.beginPath();P(.035*q,.045*q);g.fill();g.fillStyle='#c4cfda';g.beginPath();P(-.02*q,-.025*q);g.fill();
 g.save();g.beginPath();P();g.clip();g.fillStyle='#b3c1cf';g.fillRect(-q,-q,(w+2)*q,(h+2)*q);c.forEach(([a,b])=>tileArt(g,q,a,b,'#e3eaf1','#d5dfe8'));
 // まわりの壁の影：形の外側だけを塗った物の影を、内側に落とす
 const o=document.createElement('canvas');o.width=g.canvas.width;o.height=g.canvas.height;const k=o.getContext('2d');k.setTransform(g.getTransform());k.fillStyle='#000';k.fillRect(-2*q,-2*q,(w+4)*q,(h+4)*q);k.globalCompositeOperation='destination-out';k.beginPath();c.forEach(([a,b])=>k.rect(b*q-e,a*q-e,q+2*e,q+2*e));k.fill();
 g.setTransform(1,0,0,1,0,0);g.shadowColor='rgba(48,68,100,.6)';g.shadowBlur=.17*q;g.shadowOffsetX=.07*q;g.shadowOffsetY=.11*q;g.drawImage(o,0,0);g.restore()});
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
const CSS=`.ubongo-top{flex:none;display:grid;gap:6px;height:46px}.ubongo-c{min-width:0;border-radius:15px;background:#fff;box-shadow:var(--sh);display:flex;gap:6px;align-items:center;justify-content:center;padding:0 4px;transition:background .25s,color .25s,opacity .3s}.ubongo-c i{flex:none;width:27px;height:27px;border-radius:50%;background:var(--c);display:grid;place-items:center;transition:background .25s}.ubongo-c i svg{width:20px;color:#fff}.ubongo-c div{min-width:0;line-height:1.2}.ubongo-c span{display:block;font-size:12px;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.ubongo-c b{display:block;font-size:14px;font-weight:800;white-space:nowrap}.ubongo-c.on{background:var(--c);color:#fff}.ubongo-c.on i{background:#ffffff44}.ubongo-c.out{opacity:.55}
.ubongo-time{flex:none;display:flex;align-items:center;gap:9px;font-weight:700;font-size:14px;height:22px;margin-top:7px;white-space:nowrap;padding:0 3px}.ubongo-time i{flex:1;height:9px;border-radius:5px;background:#cdd8e2;overflow:hidden}.ubongo-time i::after{content:"";display:block;height:100%;border-radius:5px;background:var(--c,#2b93a3);width:var(--w,100%);transition:width .15s linear,background .3s}.ubongo-time b{width:3.2em;text-align:right;font-weight:800}
.ubongo-m{flex:none;height:30px;margin:2px 0 4px;text-align:center;font-size:18px;line-height:30px;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ubongo-m.s{font-size:15px}
.ubongo-play{flex:1;min-height:0;position:relative;touch-action:none;margin:0 0 10px}
.ubongo-slab{position:absolute;pointer-events:none;border-radius:26px;background:linear-gradient(135deg,#fff,#f3f6f9);box-shadow:inset 0 2px 1px #fff,inset 0 0 0 1px #e3eaf0,0 5px 0 #d3dde6,3px 13px 18px #3f547340}
.ubongo-tray{position:absolute;pointer-events:none;border-radius:20px;background:#fbfcfd;box-shadow:inset 0 0 0 1px #e6ecf2,0 3px 0 #d3dde6,2px 8px 14px #3f547330}
.ubongo-shape{position:absolute;pointer-events:none}.ubongo-slot{position:absolute;border-radius:14px;background:#e2e9f0;box-shadow:inset 1px 2px 4px #3f54732e;pointer-events:none;transition:background .15s,box-shadow .15s}.ubongo-slot.on{background:#fff;box-shadow:inset 0 0 0 2.5px #2f3640}
.ubongo-pc{position:absolute;left:0;top:0;width:0;height:0;pointer-events:none;z-index:2}.ubongo-pc.go{transition:transform .22s cubic-bezier(.2,.8,.3,1)}.ubongo-pc.go.far{transition-duration:.42s}.ubongo-pc>div{position:absolute;transition:scale .2s cubic-bezier(.2,.8,.3,1),opacity .4s}.ubongo-pc.up{z-index:5}
.ubongo-pc>div>div{position:absolute;inset:0;transition:transform .2s cubic-bezier(.3,1.5,.5,1),opacity .2s}.ubongo-sh{transform:translate(calc(var(--s)*.05),calc(var(--s)*.09))}.ubongo-pc.up .ubongo-sh{transform:translate(calc(var(--s)*.3),calc(var(--s)*.5));opacity:.6}.ubongo-pc.up .ubongo-bd{transform:scale(1.05)}
.ubongo-pc>div>.ubongo-ln{opacity:0;transition:opacity .12s}.ubongo-pc.sel>div>.ubongo-ln{opacity:1}.ubongo-pc.up>div>.ubongo-ln{opacity:0}
.ubongo-b{flex:none;min-height:56px;padding-bottom:2px}.ubongo-tl{gap:7px}.ubongo-b.ubongo-tl>.btn{padding:4px 2px;min-height:54px;border-radius:17px;font-size:13px;font-weight:700;line-height:1.15;white-space:nowrap;display:grid;place-items:center;align-content:center;gap:1px}.ubongo-tl>.btn svg{width:26px;height:26px}.ubongo-b.ubongo-tl>.btn:last-child{background:#ffffff80;color:#51607a;box-shadow:none}
.ubongo-ghost{position:absolute;pointer-events:none;z-index:1;display:none}
.ubongo-crea{position:absolute;z-index:6;pointer-events:none;transform:translate(-50%,-50%);animation:ubongo-swim 1.1s cubic-bezier(.2,.7,.3,1) both}
@keyframes ubongo-swim{0%{opacity:0;translate:0 14px;scale:.5}45%{opacity:1;translate:0 0;scale:1.1}100%{translate:0 -6px;scale:1}}
.ubongo-res{position:absolute;z-index:4;display:grid;grid-template-columns:1fr 1fr;gap:5px;align-content:center;animation:rise .3s both}.ubongo-res.v{grid-template-columns:minmax(0,1fr)}.ubongo-res>div{background:#e9eef4;border-radius:13px;padding:2px 9px;white-space:nowrap;display:flex;align-items:center;gap:7px;font-size:13px;font-weight:700;line-height:1.2;min-width:0}.ubongo-res>div:only-child{grid-column:1/-1;justify-content:center}.ubongo-res i{width:26px;height:26px;border-radius:50%;display:grid;place-items:center;flex:none}.ubongo-res i svg{width:20px;color:#fff}.ubongo-res b{margin-left:auto;font-size:18px;font-weight:800;color:#c9563f}.ubongo-res small{font-size:12px;color:var(--mist);white-space:nowrap}.ubongo-res svg.ubongo-gem,svg.ubongo-gem{width:20px;height:20px;vertical-align:-4px;margin-right:2px}
@media(max-height:700px){.ubongo-top{height:42px}.ubongo-time{margin-top:5px}.ubongo-m{height:26px;line-height:26px;font-size:16px}.ubongo-play{margin-bottom:9px}}
@media(min-width:760px) and (min-height:700px){#app:has(.ubongo-play){max-width:900px}}
/* 横長の画面：盤を左、上の欄とボタンを右に分ける */
@media(orientation:landscape) and (min-width:640px){#app:has(.ubongo-play){max-width:1320px}.stage:has(.ubongo-play){display:grid;grid-template-columns:minmax(0,1fr) clamp(290px,34vw,380px);grid-template-rows:1fr auto auto auto auto 1fr;column-gap:20px}.stage>.ubongo-play{grid-column:1;grid-row:1/-1}.stage>:is(.ubongo-top,.ubongo-time,.ubongo-m,.ubongo-b){grid-column:2}.stage>.ubongo-top{grid-row:2}.stage>.ubongo-time{grid-row:3;margin:12px 0}.stage>.ubongo-m{grid-row:4;margin:2px 0 14px}.stage>.ubongo-b{grid-row:5}}`;

SEA.add({id:'ubongo',name:'うーぼんご',kind:'board',icon:'shell',color:'var(--sand)',people:'1〜4人',min:1,max:4,total:2,
rules:['くぼみに、かけらを全部ぴったり入れれば完成。','指で引っぱって置く。軽く押すと右に回る。「左に回す」「右に回す」「裏返す」でも向きを変えられる。','解けた人は袋から宝石を1つ引く。赤4・青3・緑2・茶1点。','さらに1番は青、2番は茶を必ずもらう。','時間切れは宝石なし。全員だめなら1回だけやり直し。','合計点で勝負。同点は決定戦。ひとりの時は残り10秒ごとに1点おまけ。'],
options:[{key:'k',label:'むずかしさ',choices:[[3,'かけら3個'],[4,'かけら4個']],def:3},{key:'q',label:'問題の数',choices:[[5,'5問（短い版）'],[9,'9問（ふつう）']],def:5}],
async start(ctx){
 const {el,rnd,opts}=ctx,n=ctx.n,me=ctx.me,K=opts.k||3,P=ctx.players().map(p=>({...p,score:0,gems:[]})),LIM=K==3?60:90,Q=opts.q||5;
 // 袋に4色を10個ずつ。青と茶は問題の数だけ別に並べておく
 let bag=ctx.shuffle([4,3,2,1].flatMap(v=>Array(10).fill(v))),track=[Q,Q],lim=LIM,extra=false,again=false,champ=null;
 ctx.root.append(el(`<style id="css-ubongo">${CSS}</style>`));
 const top=el(`<div class="ubongo-top lite" style="grid-template-columns:repeat(${n},minmax(0,1fr))"></div>`),time=el('<div class="ubongo-time"><span></span><i></i><b></b></div>'),msg=el('<div class="ubongo-m" aria-live="polite"></div>'),play=el('<div class="ubongo-play"></div>'),btns=el('<div class="row ubongo-b"></div>');
 ctx.root.append(top,time,msg,play,btns);
 const say=t=>{msg.textContent=t;msg.classList.toggle('s',t.length>17)};
 const setBtns=a=>{btns.innerHTML='';btns.classList.toggle('ubongo-tl',a.length>2);a.forEach(b=>{const e=el(`<button class="btn ${b.sub?'sub':''}">${b.t}</button>`);e.onclick=b.f;btns.append(e)})};
 let q=0,pz,pcs=[],live=false,sel=null,drag=null,L={},shape,ghost,slab,tray,endRound=null,elapsed=0,res=[],st=[],run=false,cw=[],T=[],who=[],t0=0;
 const order=[...P.slice(me),...P.slice(0,me)],solved=i=>typeof st[i]=='number'&&st[i]>=0;
 const hd=order.map(p=>{const e=el(`<div class="ubongo-c" style="--c:${SEAT[p.i]}"><i>${ctx.icon(p.icon,'#fff')}</i><div><span>${p.name}</span><b></b></div></div>`);top.append(e);return[p,e]});
 const head=()=>hd.forEach(([p,e])=>{const ok=run&&solved(p.i),no=run&&st[p.i]===-1;e.classList.toggle('on',ok);e.classList.toggle('out',no);e.querySelector('b').textContent=ok?'とけた！':no?'あきらめ':p.score+'点'});
 const clock=()=>{if(extra){time.children[0].textContent='決定戦';time.children[1].style.setProperty('--w','100%');time.children[1].style.setProperty('--c','#2b93a3');time.children[2].textContent=`${Math.floor(elapsed)}秒`;return}
  const r=Math.max(0,Math.min(LIM,lim-elapsed));time.children[0].textContent=again?`第${q}問 やり直し`:`第${q}問`;time.children[1].style.setProperty('--w',r/LIM*100+'%');time.children[1].style.setProperty('--c',r<=10?'#e5674f':'#2b93a3');time.children[2].textContent=`${Math.ceil(r)}秒`};
 /* 置き場所の計算。盤も手元も同じ座標（play の左上が0,0）で扱う */
 function layout(){const W=play.clientWidth,H=play.clientHeight;if(!pz||!W)return;
  // 横長なら手元の台を盤の右、ふつうは下に置く
  const side=W>H*1.15,rows=side?(K>3?2:3):1,cols=K>3&&side?2:side?1:K,G=8,TG=side?16:15;
  const slot=Math.floor(side?Math.min(132,(H-2*G-(rows-1)*G-4)/rows,(W*.44-(cols+1)*G)/cols):Math.min((W-2*G-(K-1)*G)/K,150,H*.32)),tw=cols*slot+(cols+1)*G,th=rows*slot+(rows+1)*G;
  const aw=side?W-tw-TG:W,ah=(side?H:H-th-TG)-6,pad=Math.min(24,Math.max(13,Math.min(aw,ah)*.05)),s=Math.floor(Math.min(92,(aw-2*pad)/pz.w,(ah-2*pad)/pz.h)),
   sw=Math.min(aw,Math.max(pz.w*s+2*pad,ah*1.02)),sh=Math.min(ah,Math.max(pz.h*s+2*pad,sw)),gx=side?(W-sw-TG-tw)/2:0,sx0=side?gx:(W-sw)/2,sy0=(ah-sh)/2,
   tx=side?gx+sw+TG:(W-tw)/2,ty=side?(H-6-th)/2:Math.min(H-th-4,sy0+sh+TG+(ah-sh)/2);
  L={W,H,side,slot,s,ts:Math.min(s,slot*.88/4),x:Math.round(sx0+(sw-pz.w*s)/2),y:Math.round(sy0+(sh-pz.h*s)/2),sx:i=>tx+G+(i%cols)*(slot+G),sy:i=>ty+G+Math.floor(i/cols)*(slot+G),tray:`left:${tx}px;top:${ty}px;width:${tw}px;height:${th}px`};
  play.style.setProperty('--s',s+'px');slab.style.cssText=`left:${sx0}px;top:${sy0}px;width:${sw}px;height:${sh}px`;tray.style.cssText=L.tray;
  shape.style.cssText=`left:${L.x}px;top:${L.y}px`;shape.replaceChildren(pitArt(pz.cells,pz.h,pz.w,s));
  pcs.forEach((p,i)=>{p.slot.style.cssText=`left:${L.sx(i)}px;top:${L.sy(i)}px;width:${slot}px;height:${slot}px`;draw(p);home(p,false)});const e=play.querySelector('.ubongo-res');if(e){e.style.cssText=resBox();e.classList.toggle('v',side)}}
 const resBox=()=>L.tray+';padding:'+(L.side?8:5)+'px 8px';
 function draw(p){const [h,w]=size(p.cells),s=L.s;p.h=h;p.w=w;const lay=(k,c)=>{const e=el(`<div class="ubongo-${k}"></div>`);e.append(c);return e};
  p.sh=shadeArt(p.cells,s);p.bd=bodyArt(p.cells,s,p.k);p.in.replaceChildren(lay('sh',p.sh),lay('ln',lineArt(p.cells,s)),lay('bd',p.bd));
  p.in.style.width=w*s+'px';p.in.style.height=h*s+'px';p.in.style.left=-w*s/2+'px';p.in.style.top=-h*s/2+'px'}
 const at=(p,x,y)=>{p.x=x;p.y=y;p.el.style.transform=`translate(${x}px,${y}px)`};
 function home(p,anim=true,far=false){p.el.classList.toggle('go',anim);p.el.classList.toggle('far',far);p.el.classList.remove('up');p.in.style.scale=p.pos?1:L.ts/L.s;
  if(p.pos)at(p,L.x+(p.pos.c+p.w/2)*L.s,L.y+(p.pos.r+p.h/2)*L.s);else at(p,L.sx(p.i)+L.slot/2,L.sy(p.i)+L.slot/2)}
 const free=(p,r,c)=>p.cells.every(([a,b])=>pz.S.has((a+r)+','+(b+c))&&!pcs.some(o=>o!=p&&o.pos&&o.cells.some(([y,x])=>y+o.pos.r==a+r&&x+o.pos.c==b+c)));
 // 中心が(x,y)のとき、いちばん近い「はまる場所」
 function snap(p,x,y,lim=.85){const c=(x-L.x)/L.s-p.w/2,r=(y-L.y)/L.s-p.h/2;let b=null,bd=lim*lim;
  for(let i=Math.floor(r)-1;i<=r+2;i++)for(let j=Math.floor(c)-1;j<=c+2;j++){const d=(i-r)**2+(j-c)**2;if(d<bd&&free(p,i,j)){bd=d;b={r:i,c:j}}}return b}
 function choose(p){sel=p;pcs.forEach(o=>{o.el.classList.toggle('sel',o==p);o.slot.classList.toggle('on',o==p)})}
 function turn(p,f,kind){if(!live||drag&&drag.on)return;choose(p);const x=p.x,y=p.y,was=p.pos;p.cells=f(p.cells);p.pos=null;draw(p);
  if(was){p.pos=snap(p,x,y,1.05);if(!p.pos)say('そこでは入らないので手元に戻した')}
  home(p);ctx.sfx('select');
  const K=kind=='f'?t=>`scaleX(${2*t-1})`:t=>`rotate(${(kind=='r'?-90:90)*(1-t)}deg)`,o={duration:230,easing:'cubic-bezier(.3,.7,.3,1)'};
  p.sh.animate([{transform:K(0)},{transform:K(1)}],o);p.bd.animate([{transform:K(0)+' scale(1)'},{transform:K(.55)+' scale(1.09)',offset:.5},{transform:K(1)+' scale(1)'}],o);check()}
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
 const play1=()=>new Promise(r=>{endRound=r;live=true;const T=(k,t,f)=>({t:ibtn(k,t),sub:true,f:()=>sel?turn(sel,f,k):say('先にかけらを選ぶ')});setBtns([T('l','左に回す',rotL),T('r','右に回す',rot),T('f','裏返す',flip),{t:ctx.net?'あきらめる':'答えを見る',sub:true,f:()=>finish(-1)}])});
 const celebrate=()=>{ctx.sfx('good');say('ぴったり！');if(ctx.auto)return;setBtns([]);pcs.forEach((p,i)=>ctx.later(()=>{p.in.style.scale=.7;p.in.style.opacity=0;const m=L.s*Math.min(2.1,Math.max(1.6,Math.min(p.w,p.h)*1));
     // 影は、かけらの重心にいちばん近いマスの上に出す
     const gy=p.cells.reduce((a,z)=>a+z[0],0)/p.cells.length+.5,gx=p.cells.reduce((a,z)=>a+z[1],0)/p.cells.length+.5;
     play.append(el(`<div class="ubongo-crea" style="left:${L.x+(p.pos.c+gx)*L.s}px;top:${L.y+(p.pos.r+gy)*L.s}px;width:${m}px">${ctx.icon(p.cr,LOOK[p.k][1])}</div>`))},i*110))};
 const placed=()=>pcs.every(p=>p.pos),putSol=()=>{stopDrag();choose(null);pcs.forEach(p=>p.pos=null);pcs.forEach(p=>{const turned=String(p.cells)!=String(p.sol.cells);p.cells=p.sol.cells;draw(p);if(!free(p,p.sol.r,p.sol.c))throw Error('ubongo: 答えが入らない');p.pos={r:p.sol.r,c:p.sol.c};home(p,true,true);
  if(turned&&!ctx.auto)p.in.animate([{opacity:0},{opacity:0,offset:.3},{opacity:1}],{duration:480,easing:'ease-out'})})};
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
 function hit(x,y){const i=pcs.findIndex((p,i)=>x>=L.sx(i)-4&&x<=L.sx(i)+L.slot+4&&y>=L.sy(i)-6&&y<=L.sy(i)+L.slot+8);if(i>=0)return pcs[i].pos?null:pcs[i];
  let b=null,bd=L.s*.95;for(const p of pcs)if(p.pos)for(const [a,c] of p.cells){const d=Math.hypot(x-(L.x+(p.pos.c+c+.5)*L.s),y-(L.y+(p.pos.r+a+.5)*L.s));if(d<bd){bd=d;b=p}}return b}
 ctx.on(play,'pointerdown',e=>{if(!live||drag||e.button)return;const [x,y]=pt(e),p=hit(x,y);if(!p)return;e.preventDefault();choose(p);
  const z=p.pos?1:L.ts/L.s,hw=p.w*L.s/2,hh=p.h*L.s/2,cl=(v,m)=>Math.max(-m,Math.min(m,v));
  drag={id:e.pointerId,p,x0:x,y0:y,x,y,ox:cl((p.x-x)/z,hw),oy:cl((p.y-y)/z,hh),touch:e.pointerType!='mouse',on:false,was:p.pos}});
 const goal=d=>[d.x+d.ox,d.touch?d.y-26-d.p.h*L.s/2:d.y+d.oy-6];
 function follow(){const d=drag;if(!d||!d.on)return;const [gx,gy]=goal(d),t=Math.min(1,(performance.now()-d.t)/130),k=(1-t)**2;at(d.p,gx+(d.fx-gx)*k*(t<1?1:0),gy+(d.fy-gy)*k*(t<1?1:0));if(t<1&&!ctx.dead&&!d.raf)d.raf=requestAnimationFrame(()=>{d.raf=0;follow()})}
 ctx.on(window,'pointermove',e=>{const d=drag;if(!d||e.pointerId!=d.id)return;[d.x,d.y]=pt(e);
  if(!d.on){if(Math.hypot(d.x-d.x0,d.y-d.y0)<8)return;d.on=true;d.t=performance.now();d.fx=d.p.x;d.fy=d.p.y;d.p.pos=null;d.p.el.classList.remove('go');d.p.el.classList.add('up');d.p.in.style.scale=1}
  follow();const s=snap(d.p,...goal(d)),k=s&&s.r+','+s.c;
  if(k!=d.k){d.k=k;d.s=s;ghost.style.display=s?'block':'none';if(s){ghost.style.left=L.x+s.c*L.s+'px';ghost.style.top=L.y+s.r*L.s+'px';const [h,w]=size(d.p.cells);ghost.replaceChildren(cv(w,h,L.s,0,(g,q)=>d.p.cells.forEach(([a,b])=>tileArt(g,q,a,b,'#ffe08f','#ffcb57'))))}}});
 function drop(e,cancel){const d=drag;if(!d||e.pointerId!=d.id)return;drag=null;cancelAnimationFrame(d.raf);if(!d.on){if(!cancel&&live)turn(d.p,rot,'r');return}
  ghost.style.display='none';d.p.pos=cancel||!live?d.was:d.s||null;if(d.p.pos&&!free(d.p,d.p.pos.r,d.p.pos.c))d.p.pos=null;home(d.p);if(d.p.pos){ctx.sfx('play');const l=pcs.filter(p=>!p.pos).length;say(l?`あと${l}個`:'')}else say('かけらをくぼみの中へ');check()}
 ctx.on(window,'pointerup',e=>drop(e));ctx.on(window,'pointercancel',e=>drop(e,true));ctx.on(window,'resize',()=>{if(!drag)layout()});const redo=()=>{if(!drag)layout()};onReady.add(redo);ctx.offs.push(()=>onReady.delete(redo));

 const top2=()=>{const m=Math.max(...P.map(p=>p.score));return P.map((p,i)=>i).filter(i=>P[i].score==m)};
 ctx.debug={P,get pz(){return pz},get pcs(){return pcs},get L(){return L},get bag(){return bag},get track(){return track},get live(){return live},get champ(){return champ},get elapsed(){return elapsed},set elapsed(v){elapsed=v},get q(){return q},Q,LIM};// 検査用
 for(q=1;;q++){
  who=P.map((_,i)=>i);
  if(q>Q){who=top2();if(who.length<2)break;extra=true;
   if(who.every(i=>P[i].cpu)){// CPUだけの決定戦は、解く速さだけ比べて終わり
    champ=who[await ctx.once(()=>{const t=who.map(draw1);return t.indexOf(Math.min(...t))})]??who[0];say('同点の決定戦');await ctx.toast(`${who.map(i=>P[i].name).join('と')}の決定戦。${P[champ].name}が先に解いた`,2200);break}}
  again=false;lim=extra?Infinity:LIM;st=[];T=[];cw=[];run=false;
  pz=make(K,rnd,ctx.shuffle);play.innerHTML='';sel=null;drag=null;elapsed=0;res=P.map(()=>null);
  slab=el('<div class="ubongo-slab"></div>');tray=el('<div class="ubongo-tray"></div>');shape=el('<div class="ubongo-shape"></div>');ghost=el('<div class="ubongo-ghost"></div>');play.append(slab,tray,shape,ghost);
  const ord=ctx.shuffle(pz.sol);pcs=ord.map((s,i)=>{const p={i,k:i,sol:s,cr:LOOK[i][2],pos:null,cells:ctx.pick(orients(s.cells)),slot:el('<div class="ubongo-slot"></div>'),el:el('<div class="ubongo-pc"><div></div></div>')};p.in=p.el.firstChild;play.append(p.slot,p.el);return p});
  const inIt=who.includes(me);head();clock();setBtns([]);
  layout();if(!ctx.auto&&!ctx.ff)pcs.forEach((p,i)=>p.in.animate([{opacity:0,transform:'translateY(-22px)'},{opacity:1,transform:'none'}],{duration:320,delay:80+i*70,easing:'cubic-bezier(.2,.9,.3,1)',fill:'backwards'}));say(inIt?'かけらをくぼみの中へ':`${who.map(i=>P[i].name).join('と')}の決定戦`);await ctx.toast(extra?'同点！ 先に解いた人の勝ち':`第${q}問`,extra?1500:800);if(ctx.dead)return;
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
   play.append(el(`<div class="ubongo-res${L.side?' v':''}" style="${resBox()}">${extra?`<div>決定戦は${P[champ].name}の勝ち</div>`:order.map(p=>{const i=p.i,g=got[i];return `<div><i style="background:${SEAT[p.i]}">${ctx.icon(p.icon,'#fff')}</i><span>${g&&n>1?g.r+1+'番 ':''}${p.name}<br><small>${g?`${g.g.map(gem).join('')} ${res[i].toFixed(1)}秒${g.bonus?` 時間＋${g.bonus}`:''}`:'解けず'}</small></span><b>+${g?g.sum:0}</b></div>`}).join('')}</div>`));
   if(ctx.net){say(q<Q?'まもなく次の問題':extra?'決まり！':'これで全部');await ctx.wait(4500)}else await new Promise(r=>setBtns([{t:q<Q?'次の問題へ':!extra&&n>1&&top2().length>1?'決定戦へ':'結果を見る',f:()=>{ctx.sfx('select');r()}}]));if(ctx.dead)return}
  if(extra)break;
 }
 if(ctx.dead)return;const top1=champ!=null?P[champ]:null,s=P.slice().sort((a,b)=>b.score-a.score||(b==top1)-(a==top1));
 ctx.result({title:n==1?'おつかれさま':s[0].me?'あなたの勝ち':`${s[0].name}の勝ち`,rows:s.map(p=>({seat:p.i,name:p.name,score:p.score+'点',me:p.me,rank:top1&&p!=top1&&p.score==top1.score?2:s.findIndex(z=>z.score==p.score)+1})),note:order.map(p=>`${p.name}：${[4,3,2,1].map(v=>GEM[v][0]+p.gems.filter(g=>g==v).length).join(' ')}`).join('<br>')});
}});
})();
