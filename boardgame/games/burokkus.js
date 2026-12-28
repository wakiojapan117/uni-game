/* ブーロックス：サンゴを角でつないで広げる陣取り */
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
const COL=['#ee9a90','#6fb7c4','#e9b872','#b79be0'];
const CSS=`.burokkus-top{display:flex;justify-content:space-around;gap:4px;min-height:38px;align-items:center}.burokkus-top .pl{font-size:13px;line-height:1.2}.burokkus-top small{font-size:12px;color:var(--mist);white-space:nowrap}.burokkus-top .out{opacity:.5}
.burokkus-w{flex:1;min-height:0;position:relative;display:grid;place-items:center}.burokkus-w canvas{touch-action:none;border-radius:12px;display:block;box-shadow:0 0 0 2px #c6a3c659}
.burokkus-tray{display:flex;gap:6px;overflow-x:auto;overflow-y:hidden;height:88px;flex:none;margin:8px -12px;padding:0 12px;scrollbar-width:none}.burokkus-tray::-webkit-scrollbar{display:none}
.burokkus-tray button{flex:none;min-width:48px;height:84px;padding:0 9px;border-radius:12px;background:#ffffff14;display:grid;place-items:center;touch-action:pan-x;transition:background .15s}.burokkus-tray button.on{background:#ffffff40}.burokkus-tray button.no{opacity:.3}.burokkus-tray svg{pointer-events:none}
.burokkus-b{gap:6px}.burokkus-b .btn{padding:6px 2px;font-size:15px;white-space:nowrap}.burokkus-b .btn.go{flex:1.5;font-size:17px}`;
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
function think(B,p,left,n,lv,rand){const N=B.N,opp=new Set();for(let q=0;q<n;q++)if(q!=p)B.corners(q).forEach(([r,c])=>opp.add(r*N+c));
 const t0=performance.now();let best=null,bv=-1e9,cnt=0;const m=(N-1)/2,early=Math.max(0,1-(21-left.length)/8);
 // 大きい順に見る。時間で打ち切って画面を止めない
 // よわい：初めての人のように、置きやすい3〜4マスから気まぐれに使い、自分の角の近くにかたまる（大きい物が後で余る）
 const ord=left.map(k=>[k,lv==1?rand():KINDS[k].length]).sort((a,b)=>b[1]-a[1]).map(x=>x[0]);
 B.moves(p,ord,(k,o,r,c)=>{cnt++;let v=lv==1?rand()*6-Math.abs(o.length-3.6)*1.1-Math.hypot(r-B.starts[p][0],c-B.starts[p][1])*.12:o.length*(lv==3?3:2)+rand()*(lv==3?1:7);
  if(lv==3){const own=new Set(o.map(([a,b])=>(a+r)*N+b+c)),nw=new Set();let near=99;for(const [a,b] of o){const y=a+r,x=b+c;near=Math.min(near,Math.hypot(y-m,x-m));if(opp.has(y*N+x))v+=1.6;
    for(const [e,f] of DX){const yy=y+e,xx=x+f,i=yy*N+xx;if(B.at(yy,xx)!=-1||own.has(i)||nw.has(i))continue;if(D4.some(([s,t])=>B.at(yy+s,xx+t)==p||own.has((yy+s)*N+xx+t)))continue;nw.add(i);v+=.9}}v-=near*early*1.3}
  if(v>bv){bv=v;best={k,o,r,c}}return cnt%256==0&&performance.now()-t0>120});return best}

SEA.add({id:'burokkus',name:'ブーロックス',kind:'board',icon:'coral',color:'var(--coral)',people:'1〜4人',min:2,max:4,total:2,ok:n=>n!=3,
rules:['自分のサンゴを1つずつ盤に植えて広げる。最初は丸い印の上（自分はいつも左下）。','2つ目からは、自分のサンゴと角どうしでつなぐ。辺がくっつく所には置けない。','ほかの色とは、くっついても平気。','下から選び、盤の上で引っぱって動かす。軽く押すと回る。最後に「置く」。','置けなくなった人は休み。残ったマスが少ない人の勝ち。','全部植えたら+15点。最後が1マスのサンゴなら、さらに+5点。','2人なら14マス、4人なら20マスの盤。3人で集まった時は、CPUが1人入って4人になる。'],
async start(ctx){
 const {el}=ctx,n=ctx.n,me=ctx.me,N=n==2?14:20;
 // 盤は自分の開始点が左下に来るよう、端末ごとに回して持つ。やりとりは回す前の番号（行×N+列）で行う
 const rt=n==2?me*2:me,toMy=(r,c)=>{for(let i=0;i<rt;i++)[r,c]=[N-1-c,r];return[r,c]},toAll=(r,c)=>{for(let i=0;i<rt;i++)[r,c]=[c,N-1-r];return r*N+c};
 const B=Board(N,(n==2?[[9,4],[4,9]]:[[19,0],[0,0],[0,19],[19,19]]).map(([r,c])=>toMy(r,c)));
 const pack=m=>[m.k,...m.o.map(([a,b])=>toAll(a+m.r,b+m.c)).sort((a,b)=>a-b)];
 const unpack=v=>{const cs=v.slice(1).map(x=>toMy(Math.floor(x/N),x%N)),r=Math.min(...cs.map(z=>z[0])),c=Math.min(...cs.map(z=>z[1]));return{k:v[0],o:norm(cs),r,c}};
 // 届いた手を確かめる。おかしければ、どの端末でも同じになる手（番号の並びがいちばん小さい手）に直す
 const legal=(p,v)=>{if(Array.isArray(v)&&P[p].left.includes(v[0])&&v.slice(1).every(x=>Number.isInteger(x)&&x>=0&&x<N*N)&&v.length==KINDS[v[0]].length+1){const m=unpack(v);if(canon(m.o)==canon(KINDS[m.k])&&!B.why(p,m.o,m.r,m.c))return m}
  let b=null,bk='';B.moves(p,P[p].left,(k,o,r,c)=>{const x=pack({k,o,r,c}),q=x.map(z=>String(z).padStart(3,'0')).join();if(!b||q<bk){b=x;bk=q}});return unpack(b)};
 const P=ctx.players().map((p,i)=>({...p,color:COL[i],left:KINDS.map((_,k)=>k),out:false,rest:TOTAL,lastK:-1}));
 ctx.root.append(el(`<style id="css-burokkus">${CSS}</style>`));
 const top=el('<div class="burokkus-top"></div>'),msg=el('<div class="msg"></div>'),wrap=el('<div class="burokkus-w"><canvas></canvas></div>'),tray=el('<div class="burokkus-tray"></div>'),btns=el('<div class="row burokkus-b"><button class="btn sub">回す</button><button class="btn sub">裏返す</button><button class="btn sub">拡大</button><button class="btn go">置く</button></div>');
 ctx.root.append(top,msg,wrap,tray,btns);const cv=wrap.firstChild,g=cv.getContext('2d'),[bR,bF,bZ,bP]=btns.children;
 let turn=-1,sel=null,drag=null,can=new Set(KINDS.keys()),shape=KINDS.slice(),ids=0,last=null,resolveMe=null,S=300,V={z:1,x:0,y:0},T=null,raf=0,corners=[];
 const mine=()=>turn==me&&resolveMe,say=t=>msg.textContent=t;
 const head=()=>{top.innerHTML=[...P.slice(me),...P.slice(0,me)].map(p=>`<span class="${p.out?'out':''}">${ctx.plHTML(p,p.i==turn,p.left.length?`${p.out?'終了':'残り'} ${p.rest}`:'全部置けた')}</span>`).join('')};
 /* ---- 盤の絵 ---- V: 拡大率 z と、左上に見えているマス(x,y) */
 const u=()=>S*V.z/N,vis=()=>N/V.z,fit=v=>{v.z=Math.max(1,Math.min(3,v.z));const m=N-N/v.z;v.x=Math.max(0,Math.min(m,v.x));v.y=Math.max(0,Math.min(m,v.y));return v};
 function mark(p,x,y,s,c){g.strokeStyle=g.fillStyle=c||'#34235f66';g.lineWidth=Math.max(1,s*.09);const q=s*.17,a=x+s/2,b=y+s/2;g.beginPath();
  if(p==0){g.arc(a,b,q*.85,0,7);g.fill()}else if(p==1){g.arc(a,b,q*1.1,0,7);g.stroke()}else if(p==2){g.moveTo(a-q*1.3,b+q*1.3);g.lineTo(a+q*1.3,b-q*1.3);g.stroke()}else{g.moveTo(a-q*1.2,b);g.lineTo(a+q*1.2,b);g.moveTo(a,b-q*1.2);g.lineTo(a,b+q*1.2);g.stroke()}}
 function outline(cs,r,c,col,w,dash){const s=u(),H=new Set(cs.map(([a,b])=>a*9+b)),X=v=>(v-V.x)*s,Y=v=>(v-V.y)*s;g.strokeStyle=col;g.lineWidth=w;g.lineCap='round';g.setLineDash(dash||[]);g.beginPath();
  cs.forEach(([a,b])=>{const y=a+r,x=b+c;if(!H.has((a-1)*9+b)){g.moveTo(X(x),Y(y));g.lineTo(X(x+1),Y(y))}if(!H.has((a+1)*9+b)){g.moveTo(X(x),Y(y+1));g.lineTo(X(x+1),Y(y+1))}if(b==0||!H.has(a*9+b-1)){g.moveTo(X(x),Y(y));g.lineTo(X(x),Y(y+1))}if(!H.has(a*9+b+1)){g.moveTo(X(x+1),Y(y));g.lineTo(X(x+1),Y(y+1))}});g.stroke();g.setLineDash([])}
 const why=()=>sel?B.why(me,sel.cells,sel.r,sel.c):'none';
 function draw(){raf=0;if(ctx.dead||ctx.auto)return;const now=performance.now();let more=false;
  if(T){const k=Math.min(1,(now-T.t)/220),e=1-(1-k)**3;for(const a of 'zxy')V[a]=T.a[a]+(T.b[a]-T.a[a])*e;if(k<1)more=true;else T=null}
  if(drag&&drag.on&&V.z>1&&!T){const m=1.2,[fr,fc]=goal(),[h,w]=size(sel.cells),sp=.12/V.z*2;let dx=fc<V.x+m-1?-sp:fc+w>V.x+vis()-m+1?sp:0,dy=fr<V.y+m-1?-sp:fr+h>V.y+vis()-m+1?sp:0;if(dx||dy){const ox=V.x,oy=V.y;V.x+=dx;V.y+=dy;fit(V);if(V.x!=ox||V.y!=oy){more=true;aim()}}}
  const s=u(),X=v=>(v-V.x)*s,Y=v=>(v-V.y)*s;g.setTransform(cv.width/S,0,0,cv.width/S,0,0);g.fillStyle='#251e4f';g.fillRect(0,0,S,S);
  g.strokeStyle='#ffffff17';g.lineWidth=1;g.beginPath();for(let i=0;i<=N;i++){g.moveTo(X(i),0);g.lineTo(X(i),S);g.moveTo(0,Y(i));g.lineTo(S,Y(i))}g.stroke();
  B.starts.forEach(([r,c],p)=>{if(!B.used[p]){g.strokeStyle=COL[p];g.lineWidth=2.5;g.beginPath();g.arc(X(c+.5),Y(r+.5),s*.34,0,7);g.stroke();mark(p,X(c),Y(r),s,COL[p])}});
  const lt=last?Math.min(1,(now-last.t)/260):1;if(lt<1)more=true;
  for(let r=0;r<N;r++)for(let c=0;c<N;c++){const v=B.g[r*N+c];if(v<0)continue;const x=X(c),y=Y(r);if(x>S||y>S||x<-s||y<-s)continue;const id=B.pid[r*N+c],nw=last&&last.id==id;let o=0;if(nw&&lt<1){g.globalAlpha=lt;o=-10*(1-lt)**2}
   g.fillStyle=COL[v];g.fillRect(x,y+o,s+.4,s+.4);mark(v,x,y+o,s);g.strokeStyle='#251e4f';g.lineWidth=1.6;g.beginPath();const d=(a,b)=>B.at(r+a,c+b)<0||B.pid[(r+a)*N+c+b]!=id;if(d(-1,0)){g.moveTo(x,y+o);g.lineTo(x+s,y+o)}if(d(1,0)){g.moveTo(x,y+s+o);g.lineTo(x+s,y+s+o)}if(d(0,-1)){g.moveTo(x,y+o);g.lineTo(x,y+s+o)}if(d(0,1)){g.moveTo(x+s,y+o);g.lineTo(x+s,y+s+o)}g.stroke();g.globalAlpha=1}
  if(last&&lt>=1)outline(last.o,last.r,last.c,'#fff1df',2);
  if(!P[me].out&&B.used[me])corners.forEach(([r,c])=>{g.fillStyle=COL[me]+'cc';g.beginPath();const a=X(c+.5),b=Y(r+.5),q=Math.max(2.2,s*.15);g.moveTo(a,b-q);g.lineTo(a+q,b);g.lineTo(a,b+q);g.lineTo(a-q,b);g.fill()});
  if(sel){const bad=why(),on=drag&&drag.on;
   sel.cells.forEach(([a,b])=>{const x=X(b+sel.c),y=Y(a+sel.r);if(!bad){g.globalAlpha=on?.55:.92;g.fillStyle=COL[me];g.fillRect(x,y,s+.3,s+.3);g.globalAlpha=1;if(!on)mark(me,x,y,s)}
    else{g.fillStyle='#9a93b8a0';g.fillRect(x,y,s+.3,s+.3);g.save();g.beginPath();g.rect(x,y,s,s);g.clip();g.strokeStyle='#2a1d52';g.lineWidth=2;g.beginPath();for(let i=-s;i<s;i+=Math.max(5,s/3)){g.moveTo(x+i,y+s);g.lineTo(x+i+s,y)}g.stroke();g.restore()}});
   outline(sel.cells,sel.r,sel.c,bad?'#d9d3e8':'#fff1df',bad?2:3,bad?[5,5]:0);
   if(on){const [fr,fc]=shown();if(performance.now()-drag.t<140)more=true;g.shadowColor='#000a';g.shadowBlur=10;g.shadowOffsetY=8;g.fillStyle=COL[me];sel.cells.forEach(([a,b])=>g.fillRect(X(b+fc),Y(a+fr),s+.4,s+.4));g.shadowColor='transparent';sel.cells.forEach(([a,b])=>mark(me,X(b+fc),Y(a+fr),s));outline(sel.cells,fr,fc,'#2a1d52',2)}}
  if(more)paint()}
 const paint=()=>{if(!raf&&!ctx.auto)raf=requestAnimationFrame(draw)};
 const viewTo=v=>{T={t:performance.now(),a:{...V},b:fit(v)};bZ.textContent=v.z>1.05?'全体':'拡大';paint()};
 function layout(){const s=Math.floor(Math.min(wrap.clientWidth,wrap.clientHeight));if(s<50)return;S=s;const d=Math.min(3,devicePixelRatio||1);cv.width=cv.height=S*d;cv.style.width=cv.style.height=S+'px';paint()}
 /* ---- 影の操作 ---- */
 const near=(cs,r,c,lim)=>{let b=null,bd=lim*lim+.001;const m=Math.ceil(lim);for(let i=Math.floor(r)-m;i<=r+m+1;i++)for(let j=Math.floor(c)-m;j<=c+m+1;j++){const d=(i-r)**2+(j-c)**2;if(d<bd&&!B.why(me,cs,i,j)){bd=d;b=[i,j]}}return b};
 const clamp=(cs,r,c)=>{const [h,w]=size(cs);return[Math.max(0,Math.min(N-h,Math.round(r))),Math.max(0,Math.min(N-w,Math.round(c)))]};
 // 近くに置ける場所があれば吸い付く
 const settle=(r,c,lim)=>{[sel.r,sel.c]=near(sel.cells,r,c,lim)||clamp(sel.cells,r,c)};
 const WHY={out:'盤からはみ出している',hit:'ほかのサンゴと重なっている',side:'自分のサンゴと辺がくっついている',far:()=>B.used[me]?'自分のサンゴの角につなげて':'丸い印の上に重ねて'};
 function info(){const w=why();bP.disabled=!mine()||!!w;bR.disabled=bF.disabled=!sel;if(!mine())return;const t=WHY[w];say(!sel?'あなたの番。下からサンゴを選ぶ':w?(typeof t=='function'?t():t):'ここに置ける。「置く」で決まり')}
 const dot=(x,y)=>me==0?`<circle cx="${x}" cy="${y}" r="1.9" fill="#34235f66"/>`:`<path d="${me==1?`M${x-2.4} ${y}a2.4 2.4 0 1 0 4.8 0a2.4 2.4 0 1 0 -4.8 0`:me==2?`M${x-2.6} ${y+2.6}l5.2 -5.2`:`M${x-2.6} ${y}h5.2M${x} ${y-2.6}v5.2`}" stroke="#34235f66" stroke-width="1.3" fill="none"/>`;// 盤と同じ印
 const pieceSVG=k=>{const c=shape[k],s=13,[h,w]=size(c);return `<svg width="${w*s+2}" height="${h*s+2}" viewBox="-1 -1 ${w*s+2} ${h*s+2}">${c.map(([a,b])=>`<rect x="${b*s}" y="${a*s}" width="${s}" height="${s}" fill="${COL[me]}" stroke="#34235f" stroke-width="1.2"/>${dot(b*s+s/2,a*s+s/2)}`).join('')}</svg>`};
 function trayAll(){if(ctx.auto)return;const x=tray.scrollLeft;tray.innerHTML=P[me].left.map(k=>`<button data-k="${k}" aria-label="${KINDS[k].length}マスのサンゴ" class="${sel&&sel.k==k?'on':''} ${can.has(k)?'':'no'}">${pieceSVG(k)}</button>`).join('');tray.scrollLeft=x}
 const trayOne=k=>{const b=tray.querySelector(`[data-k="${k}"]`);if(b)b.innerHTML=pieceSVG(k)};
 function choose(k,quiet){if(P[me].out)return;const o=sel;sel={k,cells:shape[k],r:0,c:0};tray.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.k==k));
  if(!quiet){ctx.sfx('select');const [h,w]=size(sel.cells),r=o?o.r:B.used[me]?V.y+vis()/2-h/2:B.starts[me][0]-h+1,c=o?o.c:B.used[me]?V.x+vis()/2-w/2:B.starts[me][1];settle(r,c,N);
   // 拡大中に影が外に出たら追いかける
   if(V.z>1&&(sel.r<V.y||sel.c<V.x||sel.r+h>V.y+vis()||sel.c+w>V.x+vis()))viewTo({z:V.z,x:sel.c+w/2-vis()/2,y:sel.r+h/2-vis()/2})}
  info();paint()}
 function change(f){if(!sel)return;const [h,w]=size(sel.cells),r=sel.r+h/2,c=sel.c+w/2;sel.cells=shape[sel.k]=f(sel.cells);const [h2,w2]=size(sel.cells);settle(r-h2/2,c-w2/2,1.6);ctx.sfx('select');trayOne(sel.k);info();paint()}
 bR.onclick=()=>change(rot);bF.onclick=()=>change(flip);
 bZ.onclick=()=>{ctx.sfx('select');if((T?T.b.z:V.z)>1.05)return viewTo({z:1,x:0,y:0});const z=N==20?2.2:1.8,v=N/z;let r=N/2,c=N/2;if(sel){const [h,w]=size(sel.cells);r=sel.r+h/2;c=sel.c+w/2}viewTo({z,x:c-v/2,y:r-v/2})};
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
  if(pull&&pull.id==e.pointerId&&!drag){const dy=pull.y-e.clientY,dx=Math.abs(e.clientX-pull.x);if(dy>10&&dy>dx){const [x,y]=loc(e);if(P[me].out){pull=null;return}choose(pull.k,true);const [h,w]=size(sel.cells),s=u();drag={id:e.pointerId,x,y,ox:w/2,oy:h/2,touch:pull.touch};begin(drag,y/s+V.y-h/2,x/s+V.x-w/2);pull=null;pulled=1e15}else return}
  const [x,y]=loc(e);if(pts.has(e.pointerId))pts.set(e.pointerId,[x,y]);
  if(pinch&&pts.size>=2){const [a,b]=[...pts.values()];V.z=Math.max(1,Math.min(3,pinch.z*Math.hypot(a[0]-b[0],a[1]-b[1])/pinch.d));V.x=pinch.cx-(a[0]+b[0])/2/u();V.y=pinch.cy-(a[1]+b[1])/2/u();fit(V);bZ.textContent=V.z>1.05?'全体':'拡大';paint();return}
  const d=drag;if(!d||d.id!=e.pointerId)return;d.x=x;d.y=y;
  if(!d.on){if(Math.hypot(x-d.x0,y-d.y0)<8)return;if(d.pan)d.on=true;else begin(d,sel.r,sel.c)}
  if(d.pan){V.x=d.vx-(x-d.x0)/u();V.y=d.vy-(y-d.y0)/u();fit(V)}else if(sel)aim();paint()});
 const up=(e,cancel)=>{pts.delete(e.pointerId);if(pull&&pull.id==e.pointerId)pull=null;if(pulled>1e14)pulled=performance.now();if(pinch){if(!pts.size)pinch=null;return}
  const d=drag;if(!d||d.id!=e.pointerId)return;drag=null;if(d.on){if(!d.pan&&sel){info();if(!why())ctx.sfx('turn')}}
  else if(!cancel&&sel){if(d.ghost)change(rot);else{const [h,w]=size(sel.cells);settle(d.y/u()+V.y-h/2,d.x/u()+V.x-w/2,1.6);ctx.sfx('select');info()}}paint()};
 ctx.on(window,'pointerup',e=>up(e));ctx.on(window,'pointercancel',e=>up(e,true));ctx.on(window,'resize',layout);

 ctx.debug={B,P,N,n,KINDS};// 検査用
 head();trayAll();info();layout();if(!ctx.auto)ctx.later(layout,60);
 turn=ctx.rnd(n);say('');await ctx.toast(`${P[turn].name}から始める`);
 for(let guard=0;guard<100*n;guard++){if(ctx.dead)return;if(P.every(p=>p.out))break;const p=P[turn];
  if(p.out){turn=(turn+1)%n;continue}
  if(!p.left.length||!B.moves(turn,p.left,()=>true)){p.out=true;if(SEA.check)SEA.check(ctx.debug,'pass',turn);if(turn==me){sel=null;drag=null;can=new Set();trayAll();info();paint()}head();if(p.left.length){say(`${p.name}はもう置けない`);await ctx.toast(`${p.name}はもう置けない`,900)}turn=(turn+1)%n;continue}
  head();const mineNow=turn==me&&!ctx.auto;
  if(!mineNow){say(`${p.name}が考え中`);bP.disabled=true}
  const got=await ctx.decide(turn,()=>{can=new Set(p.left.filter(k=>B.moves(me,[k],()=>true)));corners=B.corners(me);if(sel&&!(drag&&drag.on))settle(sel.r,sel.c,1.6);trayAll();ctx.sfx('turn');const w=new Promise(r=>resolveMe=r);info();paint();return w.then(pack)},
   async()=>{const t=performance.now(),q=P.some((z,i)=>!ctx.isCpu(i)&&!z.out)?1:.5;await ctx.wait(450*q);const m=think(B,turn,p.left,n,ctx.lvOf(turn),ctx.u.random);await ctx.wait(Math.max(0,750*q-(performance.now()-t)));return pack(m)});
  if(ctx.dead)return;const m=legal(turn,got);if(turn==me){resolveMe=null;sel=null;drag=null}
  if(SEA.check)SEA.check(ctx.debug,'put',turn,m);
  B.put(turn,m.o,m.r,m.c,ids);p.left=p.left.filter(k=>k!=m.k);p.rest-=m.o.length;p.lastK=m.k;last={...m,p:turn,id:ids++,t:performance.now()};ctx.sfx('play');corners=B.corners(me);
  if(turn==me)trayAll();say(`${p.name}が${m.o.length}マス置いた`);head();if(sel)bP.disabled=true;paint();turn=(turn+1)%n;await ctx.wait(turn==me?250:300)}
 turn=-1;head();paint();say('みんな置けなくなった');await ctx.wait(1500);
 P.forEach(p=>p.score=p.left.length?-p.rest:15+(KINDS[p.lastK].length==1?5:0));const s=P.slice().sort((a,b)=>b.score-a.score);
 ctx.result({title:s[0].score==s[1].score?'引き分け':s[0].me?'あなたの勝ち':`${s[0].name}の勝ち`,rows:s.map(p=>({seat:p.i,name:p.name,score:p.left.length?`残り${p.rest}マス`:`+${p.score}点`,me:p.me,rank:s.findIndex(z=>z.score==p.score)+1})),note:'残りが少ないほど上'});
}});
})();
