/* ブーロックス：透き通ったブロックを角でつないで広げる陣取り */
(()=>{
const norm=c=>{const r=Math.min(...c.map(x=>x[0])),k=Math.min(...c.map(x=>x[1]));return c.map(x=>[x[0]-r,x[1]-k]).sort((a,b)=>a[0]-b[0]||a[1]-b[1])};
const rot=c=>norm(c.map(([r,k])=>[k,-r])),flip=c=>norm(c.map(([r,k])=>[r,-k]));
const size=c=>[Math.max(...c.map(x=>x[0]))+1,Math.max(...c.map(x=>x[1]))+1];
const orients=c=>{const m=new Map();for(let f=0;f<2;f++){for(let i=0;i<4;i++){m.set(JSON.stringify(c),c);c=rot(c)}c=flip(c)}return[...m.values()]};
/* 1〜5マスの形を小さい方から育てて全21種を作る */
const D4=[[1,0],[-1,0],[0,1],[0,-1]],DX=[[1,1],[1,-1],[-1,1],[-1,-1]];
const canon=c=>orients(c).map(x=>JSON.stringify(x)).sort()[0];
const KINDS=(()=>{let cur=[[[0,0]]],all=[...cur];for(let n=2;n<=5;n++){const m=new Map();cur.forEach(c=>c.forEach(([r,k])=>D4.forEach(([a,b])=>{if(c.some(z=>z[0]==r+a&&z[1]==k+b))return;const x=norm([...c,[r+a,k+b]]),q=canon(x);if(!m.has(q))m.set(q,JSON.parse(q))})));cur=[...m.values()];all.push(...cur)}
 return all.map(c=>orients(c).sort((a,b)=>size(a)[0]-size(b)[0])[0]).reverse()})();
const ORI=KINDS.map(orients),TOTAL=KINDS.reduce((a,c)=>a+c.length,0);
const COL=['#ea7751','#2b93a3','#8877bc','#4a515c'],INK='#2f3640';
/* ---- 透き通ったブロックの絵 ----
   Blenderで描いたブロックを、マスの四すみ×つながり方5種の部品に切ってある（img/burokkus/j.webp）。
   上の段＝下の色にかけ算する色（透け）、下の段＝足し算する光（つや）。だから下のマス目がちゃんと透けて見える */
const TP=.17,PM=.25,SM=.8,QS=[24,32,48,64,96,128],TINT=['255,120,70','40,170,190','145,115,225','75,92,118'],AT=new Image,GR=new Image;let ready=0;const onReady=new Set;
[[AT,'j'],[GR,'g']].forEach(([m,n])=>{m.onload=()=>{if(++ready==2)onReady.forEach(f=>f())};m.src=`img/burokkus/${n}.webp?v=12290500`});
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=Math.ceil(w);c.height=Math.ceil(h);return c},SPR=new Map;
function sprite(cs,p,want,seed){const q=QS.find(x=>x>=want-1)||128,key=[p,q,seed,cs].join();let o=SPR.get(key);if(o)return o;if(SPR.size>420)SPR.clear();
 const [h,w]=size(cs),H=new Set(cs.map(([a,b])=>a*9+b)),has=(a,b)=>b>=0&&b<9&&H.has(a*9+b),t=mk((w+2*PM)*q,(h+2*PM)*q),k=mk((w+2*PM)*q,(h+2*PM)*q),sh=mk((w+2*SM)*q,(h+2*SM)*q),T=t.getContext('2d'),K=k.getContext('2d'),G=sh.getContext('2d');
 T.fillStyle='#fff';T.fillRect(0,0,t.width,t.height);K.fillStyle='#000';K.fillRect(0,0,k.width,k.height);T.globalCompositeOperation='multiply';K.globalCompositeOperation='lighter';
 for(const [a,b] of cs)for(let y=0;y<2;y++)for(let x=0;x<2;x++){const v=has(a+(y?1:-1),b),z=has(a,b+(x?1:-1)),d=has(a+(y?1:-1),b+(x?1:-1)),i=(v&&z?(d?4:3):v?2:z?1:0)*4+y*2+x,X=(b+(x?.5:-PM)+PM)*q,Y=(a+(y?.5:-PM)+PM)*q,e=.75*q;T.drawImage(AT,i*96,p*192,96,96,X,Y,e,e);K.drawImage(AT,i*96,p*192+96,96,96,X,Y,e,e)}
 // 中に閉じこめた小さな泡
 let r=seed*7919+13;const rn=()=>(r=(r*16807+11)%2147483647)/2147483647;rn();T.globalCompositeOperation=K.globalCompositeOperation='source-over';
 for(const [a,b] of cs)for(let i=rn()<.45?1:2;i--;){const x=(b+PM+.2+rn()*.6)*q,y=(a+PM+.2+rn()*.6)*q,m=(.028+rn()*.036)*q;[[T,'0,0,0'],[K,'255,255,255']].forEach(([g,c])=>{g.fillStyle=`rgba(${c},.8)`;g.beginPath();g.arc(x,y,m,0,7);g.fill()})}
 // 色の付いた影。ブロックの真下は、透けの絵に入っているので抜く
 G.shadowColor=`rgba(${TINT[p]},.5)`;G.shadowBlur=.2*q;G.shadowOffsetX=5000-.2*q;G.shadowOffsetY=.2*q;G.fillStyle='#000';G.beginPath();cs.forEach(([a,b])=>G.rect((b+SM)*q-5000,(a+SM)*q,q,q));G.fill();
 o={t,k,sh,q,w,h,cut(){if(!o.sc){const c=mk(sh.width,sh.height),g=c.getContext('2d');g.drawImage(sh,0,0);g.globalCompositeOperation='destination-out';cs.forEach(([a,b])=>g.fillRect((b+SM+(has(a,b-1)?-.1:.04))*q,(a+SM-TP+.03)*q,(1-(has(a,b-1)?-.1:.04)+(has(a,b+1)?.1:-.04))*q,(1+TP-.05)*q));o.sc=c}return o.sc}};SPR.set(key,o);return o}
// (x,y)＝置き場所の左上、s＝1マスの大きさ。lift＝浮いている高さ（マス）
const putShadow=(g,o,x,y,s,lift=0,a=1)=>{g.save();g.globalAlpha=a*(1-Math.min(.4,lift*.3));g.globalCompositeOperation='multiply';g.drawImage(lift?o.sh:o.cut(),x-(SM+lift*.45)*s,y-(SM-lift*.4)*s,(o.w+2*SM)*s,(o.h+2*SM)*s);g.restore()};
const putBody=(g,o,x,y,s,a=1)=>{const X=x-PM*s,Y=y-(PM+TP)*s,W=(o.w+2*PM)*s,Z=(o.h+2*PM)*s;g.save();g.globalAlpha=a;g.globalCompositeOperation='multiply';g.drawImage(o.t,X,Y,W,Z);g.globalCompositeOperation='lighter';g.drawImage(o.k,X,Y,W,Z);g.restore()};
const S_=p=>`<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`,I_={rot:S_('<path d="M20 12a8 8 0 1 1-2.6-5.9M20 3v5h-5"/>'),flip:S_('<path d="M12 3v18M8 7L3 17h5zM16 7l5 10h-5z"/>'),zoom:S_('<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21M10.5 8v5M8 10.5h5"/>'),out:S_('<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21M8 10.5h5"/>')};
const CSS=`.burokkus-top{flex:none;display:grid;gap:6px;height:46px}.burokkus-c{min-width:0;border-radius:15px;background:#fff;box-shadow:var(--sh);display:flex;gap:4px;align-items:center;justify-content:center;padding:0 2px;transition:background .25s,color .25s,opacity .3s}.burokkus-c i{flex:none;width:25px;height:25px;border-radius:50%;background:var(--c);display:grid;place-items:center;transition:background .25s}.burokkus-c i svg{width:19px;color:#fff}.burokkus-c div{min-width:0;line-height:1.2}.burokkus-c span{display:block;font-size:12px;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.burokkus-c b{display:block;font-size:13.5px;letter-spacing:-.3px;font-weight:800;white-space:nowrap}.burokkus-c.on{background:var(--c);color:#fff}.burokkus-c.on i{background:#ffffff44}.burokkus-c.out{opacity:.55}
.burokkus-m{flex:none;height:54px;text-align:center;display:grid;align-content:center}.burokkus-m b{font-size:22px;line-height:1.25;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.burokkus-m span{font-size:13px;line-height:18px;height:18px;font-weight:700;color:var(--sub);white-space:nowrap}.burokkus-m.bad b{color:#c94a37}
.burokkus-w{flex:1;min-height:0;position:relative;display:grid;place-items:center}.burokkus-bd{padding:9px;border-radius:19px;background:linear-gradient(#fdfeff,#f3f7fa);box-shadow:inset 0 2px 1px #fff,inset 0 0 0 1px #dfe8ef,0 5px 0 #d5dfe8,-6px 12px 16px #3f54733d}.burokkus-w canvas{touch-action:none;display:block;border-radius:4px;box-shadow:0 0 0 1px #d3dee7}
.burokkus-pn{flex:none;position:relative;height:clamp(150px,47vh - 141px,226px);margin:14px 0 4px}.burokkus-tray,.burokkus-b{position:absolute;inset:0;transition:opacity .18s,transform .22s cubic-bezier(.2,.8,.3,1)}
.burokkus-tray{border-radius:20px;background:#fbfcfd;box-shadow:var(--sh);overflow:hidden}.burokkus-tray canvas{position:absolute;inset:0;pointer-events:none;width:100%;height:100%}.burokkus-tray button{position:absolute;border-radius:14px;touch-action:none;transition:background .15s}.burokkus-tray button:active{background:#ea77512e}.burokkus-tray p{position:absolute;inset:0;margin:0;display:grid;place-items:center;font-size:15px;font-weight:700;color:var(--sub)}
.burokkus-b{display:grid;grid-template-columns:repeat(6,1fr);grid-template-rows:1fr 1fr;gap:9px;padding:2px 0 6px}.burokkus-b .btn{grid-column:span 2;display:flex;align-items:center;justify-content:center;gap:6px;min-height:0;padding:0 4px;border-radius:19px;font-size:17px;font-weight:800;white-space:nowrap}.burokkus-b .go{grid-column:span 4;font-size:21px}.burokkus-b .go:disabled{opacity:.32}
.burokkus-pn:not(.s) .burokkus-b,.burokkus-pn.s .burokkus-tray{opacity:0;pointer-events:none;transform:translateY(10px)}.burokkus-pn:not(.s) .burokkus-b{visibility:hidden;transition:opacity .18s,transform .22s,visibility 0s .2s}
@media(max-height:700px){.burokkus-top{height:42px}.burokkus-m{height:44px}.burokkus-m b{font-size:19px}.burokkus-m span{line-height:16px;height:16px}.burokkus-pn{margin-top:11px}.burokkus-bd{padding:7px;border-radius:16px}}`;
/* 盤の決まり */
function Board(N,starts){const g=new Int8Array(N*N).fill(-1),pid=new Int16Array(N*N).fill(-1),at=(r,c)=>r<0||c<0||r>=N||c>=N?-2:g[r*N+c];
 const own=(p,r,c)=>D4.some(([a,b])=>at(r+a,c+b)==p),diag=(p,r,c)=>DX.some(([a,b])=>at(r+a,c+b)==p);
 const B={N,g,pid,at,used:starts.map(()=>false),starts,
  why(p,cs,r,c){let tch=false,side=false,cor=false;for(const [a,b] of cs){const y=a+r,x=b+c,v=at(y,x);if(v==-2)return 'out';if(v>=0)tch=true;if(own(p,y,x))side=true;if(B.used[p]?diag(p,y,x):y==starts[p][0]&&x==starts[p][1])cor=true}return tch?'hit':side?'side':cor?'':'far'},
  corners(p){if(!B.used[p])return[starts[p]];const o=[];for(let r=0;r<N;r++)for(let c=0;c<N;c++)if(g[r*N+c]<0&&diag(p,r,c)&&!own(p,r,c))o.push([r,c]);return o},
  // f が真を返したらそこで打ち切る
  moves(p,ks,f){const an=B.corners(p);for(const k of ks)for(const o of ORI[k])for(const [r,c] of an)for(const [a,b] of o)if(!B.why(p,o,r-a,c-b)&&f(k,o,r-a,c-b))return true;return false},
  put(p,o,r,c,id){o.forEach(([a,b])=>{g[(a+r)*N+b+c]=p;pid[(a+r)*N+b+c]=id});B.used[p]=true}};
 return B}
function think(B,p,left,n,lv,rand){const N=B.N,opp=new Set();for(let q=0;q<4;q++)if(q%n!=p%n)B.corners(q).forEach(([r,c])=>opp.add(r*N+c));
 const t0=performance.now();let best=null,bv=-1e9,cnt=0;const m=(N-1)/2,early=Math.max(0,1-(21-left.length)/8);
 // 大きい順に見る。時間で打ち切って画面を止めない
 // よわい：初めての人のように、置きやすい3〜4マスから気まぐれに使い、自分の角の近くにかたまる（大きい物が後で余る）
 const ord=left.map(k=>[k,lv==1?rand():KINDS[k].length]).sort((a,b)=>b[1]-a[1]).map(x=>x[0]);
 B.moves(p,ord,(k,o,r,c)=>{cnt++;let v=lv==1?rand()*6-Math.abs(o.length-3.6)*1.1-Math.hypot(r-B.starts[p][0],c-B.starts[p][1])*.12:o.length*(lv==3?3:2)+rand()*(lv==3?1:7);
  if(lv==3){const own=new Set(o.map(([a,b])=>(a+r)*N+b+c)),nw=new Set();let near=99;for(const [a,b] of o){const y=a+r,x=b+c;near=Math.min(near,Math.hypot(y-m,x-m));if(opp.has(y*N+x))v+=1.6;
    for(const [e,f] of DX){const yy=y+e,xx=x+f,i=yy*N+xx;if(B.at(yy,xx)!=-1||own.has(i)||nw.has(i))continue;if(D4.some(([s,t])=>B.at(yy+s,xx+t)==p||own.has((yy+s)*N+xx+t)))continue;nw.add(i);v+=.9}}v-=near*early*1.3}
  if(v>bv){bv=v;best={k,o,r,c}}return cnt%256==0&&performance.now()-t0>120});return best}

SEA.add({id:'burokkus',name:'ブーロックス',kind:'board',icon:'coral',color:'var(--coral)',people:'1〜4人',min:2,max:4,total:2,ok:n=>n!=3,local:true,
rules:['自分のブロックを1つずつ盤に置いて広げる。最初の1つは、盤の角のマス（丸い印）に重ねる。自分の角は左下。','2つ目からは、自分のブロックと角どうしでつなぐ。辺がくっつく所には置けない。','ほかの色とは、くっついても平気。','下から選び、盤の上で引っぱって動かす。軽く押すと回る。最後に「置く」。','置けなくなった人は休み。残ったマスが少ない人の勝ち。','全部置けたら+15点。最後が1マスのブロックなら、さらに+5点。','2人の時は、1人が2色を受け持つ。向かい合う2つの角から始めて2色を交互に置き、最後に2色分を合わせて数える。','3人で集まった時は、CPUが1人入って4人になる。'],
async start(ctx){
 const {el}=ctx,n=ctx.n,me=ctx.me,N=20;
 // 色は必ず4色。2人の時は1人が2色（席0＝色0と2、席1＝色1と3。どちらも向かい合う角）を受け持つ
 const CN=['オレンジ','青緑','紫','紺'],two=n==2,own=q=>ctx.mine(q%n);let my=me;// my＝いま手元に出している自分の色
 // 盤は自分の開始点が左下に来るよう、端末ごとに回して持つ。やりとりは回す前の番号（行×N+列）で行う
 const rt=me,toMy=(r,c)=>{for(let i=0;i<rt;i++)[r,c]=[N-1-c,r];return[r,c]},toAll=(r,c)=>{for(let i=0;i<rt;i++)[r,c]=[c,N-1-r];return r*N+c};
 const B=Board(N,[[19,0],[0,0],[0,19],[19,19]].map(([r,c])=>toMy(r,c)));
 const pack=m=>[m.k,...m.o.map(([a,b])=>toAll(a+m.r,b+m.c)).sort((a,b)=>a-b)];
 const unpack=v=>{const cs=v.slice(1).map(x=>toMy(Math.floor(x/N),x%N)),r=Math.min(...cs.map(z=>z[0])),c=Math.min(...cs.map(z=>z[1]));return{k:v[0],o:norm(cs),r,c}};
 // 届いた手を確かめる。おかしければ、どの端末でも同じになる手（番号の並びがいちばん小さい手）に直す
 const legal=(p,v)=>{if(Array.isArray(v)&&P[p].left.includes(v[0])&&v.slice(1).every(x=>Number.isInteger(x)&&x>=0&&x<N*N)&&v.length==KINDS[v[0]].length+1){const m=unpack(v);if(canon(m.o)==canon(KINDS[m.k])&&!B.why(p,m.o,m.r,m.c))return m}
  let b=null,bk='';B.moves(p,P[p].left,(k,o,r,c)=>{const x=pack({k,o,r,c}),q=x.map(z=>String(z).padStart(3,'0')).join();if(!b||q<bk){b=x;bk=q}});return unpack(b)};
 const PL=ctx.players(),P=[0,1,2,3].map(i=>({...PL[i%n],i,seat:i%n,nm:PL[i%n].name+(two?`（${CN[i]}）`:''),color:COL[i],left:KINDS.map((_,k)=>k),out:false,rest:TOTAL,lastK:-1}));
 ctx.root.append(el(`<style id="css-burokkus">${CSS}</style>`));
 const top=el(`<div class="burokkus-top lite" style="grid-template-columns:repeat(4,minmax(0,1fr))"></div>`),msg=el('<div class="burokkus-m" aria-live="polite"><b></b><span></span></div>'),wrap=el('<div class="burokkus-w"><div class="burokkus-bd"><canvas></canvas></div></div>'),pn=el(`<div class="burokkus-pn"><div class="burokkus-tray"></div><div class="burokkus-b"><button class="btn sub">${I_.rot}回す</button><button class="btn sub">${I_.flip}裏返す</button><button class="btn sub">${I_.zoom}<span>拡大</span></button><button class="btn sub">やめる</button><button class="btn go">置く</button></div></div>`),[tray,btns]=pn.children;
 ctx.root.append(top,msg,wrap,pn);const bd=wrap.firstChild,cv=bd.firstChild,g=cv.getContext('2d'),[bR,bF,bZ,bX,bP]=btns.children,still=matchMedia('(prefers-reduced-motion:reduce)').matches;
 let turn=-1,sel=null,drag=null,can=new Set(KINDS.keys()),shape=KINDS.map(c=>{const [h,w]=size(c);return h>=w?c:rot(c)}),ids=0,last=null,resolveMe=null,S=300,V={z:1,x:0,y:0},T=null,raf=0,corners=[],put=[],ver=0,anim=null,endT=0;
 const mine=()=>turn==my&&resolveMe,say=(a,b='',bad)=>{msg.children[0].textContent=a;msg.children[1].textContent=b;msg.classList.toggle('bad',!!bad)};
 const hd=[...P.slice(me),...P.slice(0,me)].map(p=>{const e=el(`<div class="burokkus-c" style="--c:${COL[p.i]}"><i>${ctx.icon(p.icon,'#fff')}</i><div><span>${p.name}</span><b></b></div></div>`);top.append(e);return[p,e]});
 const head=()=>hd.forEach(([p,e])=>{e.classList.toggle('on',p.i==turn);e.classList.toggle('out',p.out);e.querySelector('b').textContent=!p.left.length?'完了！':`${p.out?'終了':'残り'}${p.rest}`});
 /* ---- 盤の絵 ---- V: 拡大率 z と、左上に見えているマス(x,y) */
 const u=()=>S*V.z/N,vis=()=>N/V.z,fit=v=>{v.z=Math.max(1,Math.min(3,v.z));const m=N-N/v.z;v.x=Math.max(0,Math.min(m,v.x));v.y=Math.max(0,Math.min(m,v.y));return v};
 function outline(cs,r,c,col,w,dash){const s=u(),H=new Set(cs.map(([a,b])=>a*9+b)),X=v=>(v-V.x)*s,Y=v=>(v-V.y)*s;g.strokeStyle=col;g.lineWidth=w;g.lineCap='round';g.setLineDash(dash||[]);g.beginPath();
  cs.forEach(([a,b])=>{const y=a+r,x=b+c;if(!H.has((a-1)*9+b)){g.moveTo(X(x),Y(y));g.lineTo(X(x+1),Y(y))}if(!H.has((a+1)*9+b)){g.moveTo(X(x),Y(y+1));g.lineTo(X(x+1),Y(y+1))}if(b==0||!H.has(a*9+b-1)){g.moveTo(X(x),Y(y));g.lineTo(X(x),Y(y+1))}if(!H.has(a*9+b+1)){g.moveTo(X(x+1),Y(y));g.lineTo(X(x+1),Y(y+1))}});g.stroke();g.setLineDash([])}
 const why=()=>sel?B.why(my,sel.cells,sel.r,sel.c):'none';
 // 動かない物（盤と置いたブロック）は1枚に描いておき、見える範囲が変わった時だけ描き直す
 const base=mk(1,1);let gridC=null,bkey='';
 const wob=(k,a=.1)=>k<=0||k>=1?0:Math.sin(k*Math.PI*3)*(1-k)**2*a;// ぷるん
 function clipFor(c,m,X,Y,s){// 下のマスに別のブロックがある所は、手前の側面が隠れる
  const H=new Set(m.o.map(([a,b])=>a*99+b)),bad=m.o.filter(([a,b])=>!H.has((a+1)*99+b)&&B.at(m.r+a+1,m.c+b)>=0);if(!bad.length)return;c.beginPath();c.rect(-9,-9,S+18,S+18);bad.forEach(([a,b])=>c.rect(X(m.c+b),Y(m.r+a+1-TP+.03),s,s*(TP+.2)));c.clip('evenodd')}
 function drawBase(c,s,X,Y,dp,skip){
  if(!gridC){gridC=mk(N*64,N*64);const q=gridC.getContext('2d');for(let r=0;r<N;r++)for(let k=0;k<N;k++)q.drawImage(GR,k*64,r*64,64,64)}
  c.drawImage(gridC,X(0),Y(0),N*s,N*s);
  B.starts.forEach(([r,k],p)=>{if(!B.used[p]){c.fillStyle=COL[p]+(p==my?'99':'2e');c.strokeStyle=COL[p];c.lineWidth=Math.max(2,s*.12);c.beginPath();c.arc(X(k+.5),Y(r+.5),s*.32,0,7);c.fill();c.stroke()}});
  const L=put.filter(m=>m!=skip&&X(m.c+6)>0&&Y(m.r+6)>0&&X(m.c-1)<S&&Y(m.r-1)<S).sort((a,b)=>a.r-b.r);
  L.forEach(m=>putShadow(c,sprite(m.o,m.p,s*dp,m.k),X(m.c),Y(m.r),s));L.forEach(m=>{c.save();clipFor(c,m,X,Y,s);putBody(c,sprite(m.o,m.p,s*dp,m.k),X(m.c),Y(m.r),s);c.restore()})}
 // 真ん中を軸に、のび縮み・回転させて描く
 function block(o,r,c,s,X,Y,{lift=0,a=1,sx=1,sy=1,ro=0,sh=1}={}){const x=X(c+o.w/2),y=Y(r+o.h/2);g.save();g.translate(x,y);g.scale(sx,sy);g.rotate(ro);const w=-o.w*s/2,h=-o.h*s/2;if(sh)putShadow(g,o,w,h,s,lift,a);g.translate(0,-lift*s*.55);putBody(g,o,w,h,s,a);g.restore()}
 function draw(){raf=0;if(ctx.dead||ctx.auto||ready<2)return;const now=performance.now();let more=false;
  if(T){const k=Math.min(1,(now-T.t)/220),e=1-(1-k)**3;for(const a of 'zxy')V[a]=T.a[a]+(T.b[a]-T.a[a])*e;if(k<1)more=true;else T=null}
  if(drag&&drag.on&&!drag.pan&&V.z>1&&!T){const m=1.2,[fr,fc]=goal(),[h,w]=size(sel.cells),sp=.12/V.z*2;let dx=fc<V.x+m-1?-sp:fc+w>V.x+vis()-m+1?sp:0,dy=fr<V.y+m-1?-sp:fr+h>V.y+vis()-m+1?sp:0;if(dx||dy){const ox=V.x,oy=V.y;V.x+=dx;V.y+=dy;fit(V);if(V.x!=ox||V.y!=oy){more=true;aim()}}}
  const s=u(),dp=cv.width/S,X=v=>(v-V.x)*s,Y=v=>(v-V.y)*s,lt=last?(now-last.t)/620:1,mv=last&&lt<1?last:null,en=endT&&now-endT<1500;
  g.setTransform(dp,0,0,dp,0,0);g.globalAlpha=1;
  if(en){more=true;const all=put;put=[];drawBase(g,s,X,Y,dp);put=all;const L=all.slice().sort((a,b)=>a.r-b.r);L.forEach(m=>putShadow(g,sprite(m.o,m.p,s*dp,m.k),X(m.c),Y(m.r),s));L.forEach(m=>{const w=wob((now-endT-(m.c+N-m.r)*22)/600,.16);block(sprite(m.o,m.p,s*dp,m.k),m.r,m.c,s,X,Y,{sh:0,sx:1+w,sy:1-w})})}
  else{const key=[V.x,V.y,V.z,S,dp,ver,mv?mv.id:-1].join();if(key!=bkey||base.width!=cv.width){bkey=key;if(base.width!=cv.width)base.width=base.height=cv.width;const c=base.getContext('2d');c.setTransform(dp,0,0,dp,0,0);drawBase(c,s,X,Y,dp,mv)}
   g.setTransform(1,0,0,1,0,0);g.drawImage(base,0,0);g.setTransform(dp,0,0,dp,0,0)}
  if(mv){more=true;const o=sprite(mv.o,mv.p,s*dp,mv.k),d=.26,k=lt<d?lt/d:1,li=mv.from*(1-k*k),q=lt<d?0:(lt-d)/(1-d),w=wob(q,.13);
   if(q>0){g.strokeStyle=`rgba(${TINT[mv.p]},${.5*(1-q)})`;g.lineWidth=2.5;g.beginPath();const e=(.1+q*.7)*s;if(g.roundRect)g.roundRect(X(mv.c)-e,Y(mv.r)-e,o.w*s+2*e,o.h*s+2*e,s*.5+e);else g.rect(X(mv.c)-e,Y(mv.r)-e,o.w*s+2*e,o.h*s+2*e);g.stroke()}
   block(o,mv.r,mv.c,s,X,Y,{lift:li,a:mv.from>1?Math.min(1,k*1.6):1,sx:1+w,sy:1-w})}
  else if(last&&!en)outline(last.o,last.r,last.c,INK+'b0',1.6);
  if(turn>=0&&!P[my].out&&B.used[my])corners.forEach(([r,c])=>{g.fillStyle=COL[my];g.beginPath();g.arc(X(c+.5),Y(r+.5),Math.max(2.4,s*.17),0,7);g.fill()});
  if(sel){const bad=why(),on=drag&&drag.on&&!drag.pan,o=sprite(sel.cells,my,s*dp,sel.k);
   sel.cells.forEach(([a,b])=>{const x=X(b+sel.c),y=Y(a+sel.r);g.fillStyle=bad?'#6b768a3d':`rgba(${TINT[my]},.3)`;g.fillRect(x,y,s,s);if(bad){g.save();g.beginPath();g.rect(x,y,s,s);g.clip();g.strokeStyle='#6b768a80';g.lineWidth=1.4;g.beginPath();for(let i=-s;i<s;i+=Math.max(4.5,s/3)){g.moveTo(x+i,y+s);g.lineTo(x+i+s,y)}g.stroke();g.restore()}});
   let r=sel.r,c=sel.c,f={lift:.5,a:bad?.5:1};
   if(on){[r,c]=shown();f.lift=1.1;f.a=1;if(now-drag.t<140)more=true}
   else if(anim){const k=(now-anim.t)/200;if(k>=1)anim=null;else{more=true;const e=(1-k)**3;r+=anim.dr*e;c+=anim.dc*e;if(anim.k=='rot')f.ro=-Math.PI/2*e;else if(anim.k=='flip')f.sx=1-2*e;else f.a*=1-e}}
   outline(sel.cells,sel.r,sel.c,bad?'#6b768a':COL[my],bad?1.8:2.4,bad?[5,5]:0);block(o,r,c,s,X,Y,f)}
  if(more)paint()}
 const paint=()=>{if(!raf&&!ctx.auto)raf=requestAnimationFrame(draw)};
 const zlab=z=>{const o=z>1.05;if(bZ.o!=o){bZ.o=o;bZ.innerHTML=(o?I_.out:I_.zoom)+`<span>${o?'全体':'拡大'}</span>`}};
 const viewTo=v=>{T={t:performance.now(),a:{...V},b:fit(v)};zlab(v.z);paint()};
function layout(){const pd=(bd.offsetWidth-cv.offsetWidth)||18,s=Math.floor(Math.min(wrap.clientWidth-pd,wrap.clientHeight-pd-4));if(s<50)return;S=s;const d=Math.min(3,devicePixelRatio||1);cv.width=cv.height=S*d;cv.style.width=cv.style.height=S+'px';paint();trayAll()}
 /* ---- 影の操作 ---- */
 const near=(cs,r,c,lim)=>{let b=null,bd=lim*lim+.001;const m=Math.ceil(lim);for(let i=Math.floor(r)-m;i<=r+m+1;i++)for(let j=Math.floor(c)-m;j<=c+m+1;j++){const d=(i-r)**2+(j-c)**2;if(d<bd&&!B.why(my,cs,i,j)){bd=d;b=[i,j]}}return b};
 const clamp=(cs,r,c)=>{const [h,w]=size(cs);return[Math.max(0,Math.min(N-h,Math.round(r))),Math.max(0,Math.min(N-w,Math.round(c)))]};
 // 近くに置ける場所があれば吸い付く
 const settle=(r,c,lim)=>{[sel.r,sel.c]=near(sel.cells,r,c,lim)||clamp(sel.cells,r,c)};
 const WHY={out:'盤からはみ出している',hit:'ほかのブロックと重なっている',side:two?'同じ色のブロックと辺がくっついている':'自分のブロックと辺がくっついている',far:()=>B.used[my]?(two?'同じ色のブロックの角につなげて':'自分のブロックの角につなげて'):'盤の角の丸い印に重ねて'};
 function info(){pn.classList.toggle('s',!!sel);bX.disabled=!sel;const w=why();bP.disabled=!mine()||!!w;bR.disabled=bF.disabled=!sel;if(!mine())return;const t=WHY[w];if(!sel)say(ctx.local?`${P[my].nm}の番`:two?`あなたの番（${CN[my]}）`:'あなたの番',B.used[my]?'下のブロックを盤へ引っぱる':'最初は、盤の角の丸い印に重ねて置く');else if(w)say('ここは置けない',typeof t=='function'?t():t,1);else say('ここに置ける！',B.used[my]?'角がつながっています':'盤の角に重なっています')}
 // 手元：残りを全部、1枚の絵に並べる。押す所だけ上に重ねる
 const tc=mk(1,1),tg=tc.getContext('2d');let cells=[];tray.append(tc);
 function trayAll(){if(ctx.auto)return;const p=P[my],L=p.left,W=tray.clientWidth,H=tray.clientHeight;if(!W)return;tray.querySelectorAll('button,p').forEach(b=>b.remove());
  const C=7,rows=Math.max(2,Math.ceil(L.length/C)),bw=(W-14)/C,bh=(H-10)/rows;cells=L.map((k,i)=>({k,x:7+(i%C)*bw,y:5+Math.floor(i/C)*bh+(L.length<=C?bh/2:0),bw,bh}));
  cells.forEach(o=>{const b=el(`<button data-k="${o.k}" class="${can.has(o.k)?'':'no'}" aria-label="${KINDS[o.k].length}マスのブロック" style="left:${o.x}px;top:${o.y}px;width:${bw}px;height:${bh}px"></button>`);tray.append(b)});if(!L.length)tray.append(el('<p>全部置けました！</p>'));trayDraw()}
 function trayDraw(){if(ctx.auto||ready<2||!cells.length&&!tc.width)return;const d=Math.min(3,devicePixelRatio||1),W=tray.clientWidth,H=tray.clientHeight;tc.width=W*d;tc.height=H*d;tg.setTransform(d,0,0,d,0,0);tg.fillStyle='#fbfcfd';tg.fillRect(0,0,W,H);
  cells.forEach(({k,x,y,bw,bh})=>{const c=shape[k],[h,w]=size(c),s=Math.min(13.5,bh/5.9,bw/(w+.7)),o=sprite(c,my,s*d,k),a=can.has(k)?1:.28,X=x+(bw-w*s)/2+s*.1,Y=y+(bh-h*s)/2;putShadow(tg,o,X,Y,s,0,a);putBody(tg,o,X,Y,s,a)})}
 function choose(k,quiet){if(P[my].out)return;const o=sel;sel={k,cells:shape[k],r:0,c:0};anim=still?null:{t:performance.now(),k:'in',dr:.8,dc:0};
  if(!quiet){ctx.sfx('select');const [h,w]=size(sel.cells),r=o?o.r:B.used[my]?V.y+vis()/2-h/2:B.starts[my][0]-h+1,c=o?o.c:B.used[my]?V.x+vis()/2-w/2:B.starts[my][1];settle(r,c,N);
   // 拡大中に影が外に出たら追いかける
   if(V.z>1&&(sel.r<V.y||sel.c<V.x||sel.r+h>V.y+vis()||sel.c+w>V.x+vis()))viewTo({z:V.z,x:sel.c+w/2-vis()/2,y:sel.r+h/2-vis()/2})}
  info();paint()}
 function change(f){if(!sel||drag&&drag.on)return;const [h,w]=size(sel.cells),r=sel.r+h/2,c=sel.c+w/2;sel.cells=shape[sel.k]=f(sel.cells);const [h2,w2]=size(sel.cells);settle(r-h2/2,c-w2/2,1.6);anim=still?null:{t:performance.now(),k:f==rot?'rot':'flip',dr:r-h2/2-sel.r,dc:c-w2/2-sel.c};ctx.sfx('select');trayDraw();info();paint()}
 bR.onclick=()=>change(rot);bF.onclick=()=>change(flip);
 bX.onclick=()=>{sel=null;drag=null;ctx.sfx('select');info();if(!mine()&&turn>=0)say(`${P[turn].nm}の番`,'考え中');paint()};
 bZ.onclick=()=>{ctx.sfx('select');if((T?T.b.z:V.z)>1.05)return viewTo({z:1,x:0,y:0});const z=2.2,v=N/z;let r=N/2,c=N/2;if(sel){const [h,w]=size(sel.cells);r=sel.r+h/2;c=sel.c+w/2}viewTo({z,x:c-v/2,y:r-v/2})};
 bP.onclick=()=>{if(!mine()||why())return;const f=resolveMe;resolveMe=null;const m={k:sel.k,o:sel.cells,r:sel.r,c:sel.c};sel=null;f(m)};
 /* ---- 指 ---- */
 const pts=new Map();let pinch=null,pull=null;
 const loc=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)/r.width*S,(e.clientY-r.top)/r.height*S]};
 const goal=()=>{const d=drag,[h,w]=size(sel.cells),s=u();return[d.touch?(d.y-26)/s+V.y-h:d.y/s+V.y-d.oy,d.x/s+V.x-d.ox]};
 const shown=()=>{const [r,c]=goal(),k=Math.min(1,(performance.now()-drag.t)/130),e=(1-k)**2;return[r+(drag.fr-r)*e,c+(drag.fc-c)*e]};
 function aim(){const [r,c]=goal();settle(r,c,V.z>1.3?.9:1.3);info()}
 function begin(d,fr,fc){d.on=true;d.t=performance.now();d.fr=fr;d.fc=fc}
 ctx.on(cv,'pointerdown',e=>{if(e.button)return;e.preventDefault();const [x,y]=loc(e);pts.set(e.pointerId,[x,y]);
  if(pts.size==2){if(drag&&drag.on)drag=null;drag=null;T=null;const [a,b]=[...pts.values()];pinch={d:Math.hypot(a[0]-b[0],a[1]-b[1])||1,z:V.z,cx:(a[0]+b[0])/2/u()+V.x,cy:(a[1]+b[1])/2/u()+V.y};return}
  if(pts.size>2)return;const s=u(),bx=x/s+V.x,by=y/s+V.y;let on=false,ox=0,oy=0;
  if(sel){const [h,w]=size(sel.cells),m=Math.max(.3,14/s);on=bx>sel.c-m&&bx<sel.c+w+m&&by>sel.r-m&&by<sel.r+h+m;ox=on?Math.max(0,Math.min(w,bx-sel.c)):w/2;oy=on?Math.max(0,Math.min(h,by-sel.r)):h/2}
  drag={id:e.pointerId,x0:x,y0:y,x,y,on:false,ghost:on,ox,oy,touch:e.pointerType!='mouse',pan:!sel,vx:V.x,vy:V.y}});
 ctx.on(tray,'pointerdown',e=>{const b=e.target.closest('button');if(b&&!e.button)pull={id:e.pointerId,k:+b.dataset.k,x:e.clientX,y:e.clientY,touch:e.pointerType!='mouse'}});
 let pulled=0;ctx.on(tray,'click',e=>{const b=e.target.closest('button');if(b&&performance.now()-pulled>300)choose(+b.dataset.k)});
 ctx.on(tray,'dragstart',e=>e.preventDefault());
 ctx.on(window,'pointermove',e=>{
  if(pull&&pull.id==e.pointerId&&!drag){const dy=pull.y-e.clientY,dx=Math.abs(e.clientX-pull.x);if(Math.hypot(dx,dy)>10){const [x,y]=loc(e);if(P[my].out){pull=null;return}choose(pull.k,true);const [h,w]=size(sel.cells),s=u();drag={id:e.pointerId,x,y,ox:w/2,oy:h/2,touch:pull.touch};anim=null;begin(drag,y/s+V.y-h/2,x/s+V.x-w/2);pull=null;pulled=1e15}else return}
  const [x,y]=loc(e);if(pts.has(e.pointerId))pts.set(e.pointerId,[x,y]);
  if(pinch&&pts.size>=2){const [a,b]=[...pts.values()];V.z=Math.max(1,Math.min(3,pinch.z*Math.hypot(a[0]-b[0],a[1]-b[1])/pinch.d));V.x=pinch.cx-(a[0]+b[0])/2/u();V.y=pinch.cy-(a[1]+b[1])/2/u();fit(V);zlab(V.z);paint();return}
  const d=drag;if(!d||d.id!=e.pointerId)return;d.x=x;d.y=y;
  if(!d.on){if(Math.hypot(x-d.x0,y-d.y0)<8)return;if(d.pan)d.on=true;else begin(d,sel.r,sel.c)}
  if(d.pan){V.x=d.vx-(x-d.x0)/u();V.y=d.vy-(y-d.y0)/u();fit(V)}else if(sel)aim();paint()});
 const up=(e,cancel)=>{pts.delete(e.pointerId);if(pull&&pull.id==e.pointerId)pull=null;if(pulled>1e14)pulled=performance.now();if(pinch){if(!pts.size)pinch=null;return}
  const d=drag;if(!d||d.id!=e.pointerId)return;drag=null;if(d.on){if(!d.pan&&sel){info();if(!why())ctx.sfx('turn')}}
  else if(!cancel&&sel){if(d.ghost)change(rot);else{const [h,w]=size(sel.cells);settle(d.y/u()+V.y-h/2,d.x/u()+V.x-w/2,1.6);ctx.sfx('select');info()}}paint()};
 ctx.on(window,'pointerup',e=>up(e));ctx.on(window,'pointercancel',e=>up(e,true));ctx.on(window,'resize',layout);
 const rd=()=>{paint();trayDraw()};onReady.clear();onReady.add(rd);

 ctx.debug={B,P,N,n,KINDS};// 検査用
 head();trayAll();info();layout();if(!ctx.auto)ctx.later(layout,60);
 // 次に自分が使う色を手元に出す（2人の時だけ切り替わる）
 const swap=t=>{if(!two&&!ctx.local)return;let q=-1;for(let i=0;i<4&&q<0;i++){const k=(t+i)%4;if(own(k)&&!P[k].out)q=k}if(q<0||q==my)return;my=q;sel=null;drag=null;pull=null;ver++;can=new Set(P[my].left.filter(k=>B.moves(my,[k],()=>true)));corners=B.corners(my);trayAll();info();paint()};
 turn=ctx.rnd(n);swap(turn);say(`${P[turn].name}から`,'角と角をつないで広げる');await ctx.wait(1200);
 for(let guard=0;guard<400;guard++){if(ctx.dead)return;if(P.every(p=>p.out))break;const p=P[turn];
  if(p.out){turn=(turn+1)%4;continue}
  if(!p.left.length||!B.moves(turn,p.left,()=>true)){p.out=true;if(SEA.check)SEA.check(ctx.debug,'pass',turn);if(turn==my){sel=null;drag=null;can=new Set();trayAll();info();paint()}head();if(p.left.length){say(`${p.nm}はもう置けない`,`残り${p.rest}マスで終了`);await ctx.wait(1300)}turn=(turn+1)%4;continue}
  swap(turn);head();const mineNow=own(turn)&&!ctx.auto;
  if(!mineNow){if(!sel||!own(turn))say(`${p.nm}の番`,'考え中');bP.disabled=true}
  const got=await ctx.decide(p.seat,()=>{can=new Set(p.left.filter(k=>B.moves(my,[k],()=>true)));corners=B.corners(my);if(sel&&!(drag&&drag.on))settle(sel.r,sel.c,1.6);trayAll();ctx.sfx('turn');const w=new Promise(r=>resolveMe=r);info();paint();return w.then(pack)},
   async()=>{const t=performance.now(),q=P.some(z=>!ctx.isCpu(z.seat)&&!z.out)?1:.5;await ctx.wait(450*q);const m=think(B,turn,p.left,n,ctx.lvOf(p.seat),ctx.u.random);await ctx.wait(Math.max(0,750*q-(performance.now()-t)));return pack(m)});
  if(ctx.dead)return;const m=legal(turn,got);if(own(turn)){resolveMe=null;sel=null;drag=null}
  if(SEA.check)SEA.check(ctx.debug,'put',turn,m);
  B.put(turn,m.o,m.r,m.c,ids);p.left=p.left.filter(k=>k!=m.k);p.rest-=m.o.length;p.lastK=m.k;last={...m,p:turn,id:ids++,t:still||ctx.ff?-1e9:performance.now(),from:own(turn)?.5:1.5};put.push(last);ver++;ctx.sfx('play');corners=B.corners(my);
  if(turn==my){info();trayAll()}say(`${p.nm}が${m.o.length}マス置いた`,p.left.length?`残り${p.rest}マス`:'全部置けた！');head();if(sel)bP.disabled=true;paint();turn=(turn+1)%4;await ctx.wait(300)}
 turn=-1;sel=null;head();info();if(!still&&!ctx.ff)endT=performance.now();paint();say('みんな置けなくなった','残りのマスを数えます');await ctx.wait(1500);
 P.forEach(p=>p.score=p.left.length?-p.rest:15+(KINDS[p.lastK].length==1?5:0));const W=PL.map((p,i)=>{const L=P.filter(z=>z.seat==i),score=L.reduce((a,z)=>a+z.score,0),rest=L.reduce((a,z)=>a+z.rest,0);return{...p,i,score,txt:L.some(z=>!z.left.length)?`${score>0?'+':''}${score}点`:`残り${rest}マス`}}),s=W.sort((a,b)=>b.score-a.score);
 ctx.result({title:s[0].score==s[1].score?'引き分け':s[0].me?'あなたの勝ち':`${s[0].name}の勝ち`,rows:s.map(p=>({seat:p.i,name:p.name,score:p.txt,me:p.me,rank:s.findIndex(z=>z.score==p.score)+1})),note:two?'2色分の合計。残りが少ないほど上':'残りが少ないほど上'});
}});
})();
