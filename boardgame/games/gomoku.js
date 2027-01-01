/* 五目ならべ：15×15の盤に、黒と白の石を交互に置く。絵は Blender で描いた img/gomoku */
(()=>{
const N=15,IMG=n=>`img/gomoku/${n}.webp?v=01011359`,D=[[0,1],[1,0],[1,1],[1,-1]],inb=(r,c)=>r>=0&&c>=0&&r<N&&c<N;
/* ---- 決まり ---- 盤 b は行×15+列に 0=空き 1=先手(黒) 2=後手(白)。5つ以上ならべば勝ち（6つ以上も勝ち） */
// その石を通る並びのうち、5つ以上の所を返す
const lines=(b,q)=>{const s=b[q],r=q/N|0,c=q%N,o=[];if(s)for(const [y,x] of D){const L=[q];for(const z of [1,-1])for(let i=z;inb(r+y*i,c+x*i)&&b[(r+y*i)*N+c+x*i]==s;i+=z)z>0?L.push((r+y*i)*N+c+x*i):L.unshift((r+y*i)*N+c+x*i);if(L.length>4)o.push(L)}return o};
// 禁じ手（選んだ時だけ、先手だけ）：三三と四四。5つ以上ができる手はいつでも打てる。返り値 0=打てる 3=三三 4=四四
function foul(b,q){b[q]=1;let v=0;if(!lines(b,q).length){const r=q/N|0,c=q%N;let four=0,three=0;
 for(const [y,x] of D){const at=i=>inb(r+y*i,c+x*i)?b[(r+y*i)*N+c+x*i]:3,set=(i,s)=>{b[(r+y*i)*N+c+x*i]=s};
  // q を通る連続した石の端（l〜h）
  const run=()=>{let l=0,h=0;while(at(l-1)==1)l--;while(at(h+1)==1)h++;return[l,h]};
  const fives=()=>{let k=[];for(let i=-4;i<5;i++)if(at(i)==0){set(i,1);const [l,h]=run();if(h-l>3&&l<=i&&i<=h)k.push(i);set(i,0)}return k};
  const f=fives();if(f.length){const [l,h]=run();four+=f.length==2&&h-l==3?1:f.length;continue}
  // あと1つで「両端が空いた四」になるなら三
  let t=false;for(let i=-3;i<4&&!t;i++)if(at(i)==0){set(i,1);const [l,h]=run();if(h-l==3&&l<=i&&i<=h&&at(l-1)==0&&at(h+1)==0)t=true;set(i,0)}if(t)three++}
 v=four>1?4:three>1?3:0}b[q]=0;return v}
/* ---- CPU ---- 5つ続きの枠（572本）ごとに石を数え、そろい具合で点をつける */
const W=[],WC=Array.from({length:N*N},()=>[]);for(let r=0;r<N;r++)for(let c=0;c<N;c++)for(const [y,x] of D)if(inb(r+y*4,c+x*4)){const w=[0,1,2,3,4].map(i=>(r+y*i)*N+c+x*i);w.forEach(q=>WC[q].push(W.length));W.push(w)}
const EV=[0,1,10,62,420,1e5],MY=[1,9,48,420,1e6],OP=[1,7,40,300,1e5],INF=1e7;
function Pos(src){const b=new Uint8Array(N*N),n=[null,new Uint8Array(W.length),new Uint8Array(W.length)],four=[0,0,0];let ev=0,left=N*N;
 const P={b,n,four,get left(){return left},ev:p=>p==1?ev:-ev,
 put(q,p){const A=n[p],B=n[3-p],s=p==1?1:-1;for(const w of WC[q]){if(!B[w]){ev+=s*(EV[A[w]+1]-EV[A[w]]);if(A[w]==3)four[p]++;if(A[w]==4)four[p]--}else if(!A[w]){ev+=s*EV[B[w]];if(B[w]==4)four[3-p]--}A[w]++}b[q]=p;left--},
 del(q){const p=b[q],A=n[p],B=n[3-p],s=p==1?1:-1;for(const w of WC[q]){A[w]--;if(!B[w]){ev-=s*(EV[A[w]+1]-EV[A[w]]);if(A[w]==3)four[p]--;if(A[w]==4)four[p]++}else if(!A[w]){ev-=s*EV[B[w]];if(B[w]==4)four[3-p]++}}b[q]=0;left++},
 // p があと1つで5つになる所
 fin(p){const o=new Set;if(four[p])for(let w=0;w<W.length;w++)if(n[p][w]==4&&!n[3-p][w])for(const q of W[w])if(!b[q])o.add(q);return[...o]},
 pts(q,p){let a=0;const A=n[p],B=n[3-p];for(const w of WC[q]){if(!B[w])a+=MY[A[w]];if(!A[w])a+=OP[B[w]]}return a},
 // 石の近く（2つ以内）の空きを、よさそうな順に
 cand(p,k){const o=[];for(let q=0;q<N*N;q++){if(b[q])continue;const r=q/N|0,c=q%N;let near=false;for(let y=-2;y<3&&!near;y++)for(let x=-2;x<3;x++)if(inb(r+y,c+x)&&b[(r+y)*N+c+x]){near=true;break}if(near)o.push([P.pts(q,p)-Math.hypot(r-7,c-7)*.3,q])}o.sort((a,z)=>z[0]-a[0]||a[1]-z[1]);return o.slice(0,k)}};
 src.forEach((p,q)=>{if(p)P.put(q,p)});return P}
// 四を打ち続けて勝ちきれるか。勝てるなら最初の手を返す
function vcf(P,p,dep,nd,okq){if(!dep||nd.n++>nd.max)return -1;let ms=new Map;const A=P.n[p],B=P.n[3-p],must=P.fin(3-p);if(must.length>1)return -1;
 for(let w=0;w<W.length;w++)if(A[w]==3&&!B[w])for(const q of W[w])if(!P.b[q])ms.set(q,(ms.get(q)||0)+1);
 for(const [q] of [...ms].sort((a,z)=>z[1]-a[1]||a[0]-z[0])){if(must.length&&q!=must[0]||okq&&!okq(q))continue;P.put(q,p);const f=P.fin(p);let win=f.length>1&&!P.four[3-p];if(!win&&f.length){const d=f[0];P.put(d,3-p);win=P.fin(3-p).length<2&&vcf(P,p,dep-1,nd)>=0;P.del(d)}P.del(q);if(win)return q}return -1}
function neg(P,p,d,a,z,ply,nd){nd.n++;if(P.four[p])return INF-ply;if(!P.left)return 0;
 if(P.four[3-p]){const f=P.fin(3-p);if(f.length>1)return -(INF-ply-1);P.put(f[0],p);const v=-neg(P,3-p,ply>11?0:d,-z,-a,ply+1,nd);P.del(f[0]);return v}
 if(d<=0)return P.ev(p)+45;if(nd.n>nd.max||nd.n%64==0&&performance.now()>nd.t){nd.out=true;return P.ev(p)}
 let bst=-INF*2;for(const [,q] of P.cand(p,ply<2?12:8)){P.put(q,p);const v=-neg(P,3-p,d-1,-z,-a,ply+1,nd);P.del(q);if(v>bst)bst=v;if(v>a)a=v;if(a>=z)break}return bst==-INF*2?0:bst}
async function think(b0,p,lv,ban,U,ms,rest){const P=Pos(b0),b=b0.slice(),can=q=>!b[q]&&!(ban&&p==1&&foul(b,q)),all=[...b.keys()].filter(can);if(!all.length)return b.indexOf(0);
 const used=b.filter(Boolean).length;if(!used)return 7*N+7;
 const five=P.fin(p);if(five.length)return five[0];const blk=P.fin(3-p).filter(can);
 if(blk.length&&!(lv==1&&U.random()<.12))return blk[0];
 let L=P.cand(p,40).filter(x=>can(x[1]));if(!L.length)return U.pick(all);
 // よわい：近くに気まぐれに置く。三は見落とすことがある
 if(lv==1)return L.map(([v,q])=>[Math.min(v,900)*(.35+U.random()*.9)+U.random()*40,q]).sort((a,z)=>z[0]-a[0])[0][1];
 if(used<3)L=L.map(([v,q])=>[v+U.random()*(lv==2?60:26),q]).sort((a,z)=>z[0]-a[0]);
 const nd={n:0,max:lv==3?3e5:6000,t:performance.now()+ms,out:false};
 if(lv==3){const w=vcf(P,p,10,{n:0,max:3000},can);if(w>=0)return w}
 let R=L.slice(0,lv==3?16:10).map(x=>[x[0],x[1]]),best=R[0][1];
 for(let d=lv==3?2:1;d<=(lv==3?8:2);d+=lv==3?2:1){let a=-INF*2,now=[];for(const x of R){if(rest)await rest();P.put(x[1],p);let v=-neg(P,3-p,d-1,-INF*2,-a,1,nd);
   // つよい：その手のあと、相手に四の追い手で負けないか
   if(lv==3&&d==2&&v>-INF/2&&vcf(P,3-p,8,{n:0,max:700})>=0)v-=INF/4;P.del(x[1]);if(nd.out)break;if(lv==2)v+=U.random()*24;now.push([v,x[1]]);if(v>a)a=v}
  if(nd.out&&now.length<2)break;now.sort((x,z)=>z[0]-x[0]);if(now.length)best=now[0][1];if(nd.out||now[0][0]>INF/2)break;R=[...now,...R.filter(x=>!now.some(y=>y[1]==x[1]))];R=R.filter(x=>x[0]>-INF/8).length?R.filter(x=>x[0]>-INF/8):R}
 return best}
/* ---- 画面 ---- 盤の絵は16.9マス四方。真上から14度かたむけて描いてある */
const BW=16.9,KY=.9703,px=c=>(8.45+c-7)/BW*100,py=r=>(8.45+(r-7)*KY)/BW*100,NM=['黒','白'];
const CSS=`.gomoku-top{flex:none;display:grid;grid-template-columns:1fr 1fr;gap:8px;height:48px}.gomoku-c{min-width:0;border-radius:18px;background:#fff;box-shadow:var(--sh);display:flex;gap:6px;align-items:center;justify-content:center;padding:0 8px;transition:background .25s,color .25s}.gomoku-c i{flex:none;width:29px;height:29px;border-radius:50%;background:var(--c);display:grid;place-items:center;transition:background .25s}.gomoku-c i svg{width:21px;color:#fff}.gomoku-c div{min-width:0;line-height:1.25}.gomoku-c span{display:block;font-size:15px;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.gomoku-c small{display:flex;align-items:center;gap:2px;font-size:12px;font-weight:700;color:var(--sub);white-space:nowrap}
.gomoku-c small img{width:19px;height:19px;margin:-2px 0;filter:drop-shadow(0 1px 1px #3f547366)}.gomoku-c.on{background:var(--c);color:#fff}.gomoku-c.on i{background:#ffffff3d}.gomoku-c.on small{color:#fff}
.gomoku-m{flex:none;height:60px;text-align:center;display:flex;flex-direction:column;justify-content:center}.gomoku-m b{font-size:21px;font-weight:800;line-height:1.25}.gomoku-m span{font-size:13px;font-weight:700;color:var(--sub);line-height:18px;min-height:18px}.gomoku-m.bad b{color:#c94a37}
.gomoku-w{flex:1;min-height:0;container-type:size;display:grid;place-items:center;margin:0 -9px}.gomoku-bd{position:relative;width:min(100cqw,100cqh);aspect-ratio:1;touch-action:none;user-select:none;-webkit-user-select:none}.gomoku-bd img{position:absolute;pointer-events:none;-webkit-user-drag:none}.gomoku-bd>img{inset:0;width:100%;height:100%;filter:drop-shadow(-5px 9px 9px #3f547340)}
.gomoku-s{position:absolute;width:0;height:0;pointer-events:none}.gomoku-s img{width:${1.1/BW*100}cqmin;height:${1.1/BW*100}cqmin;left:${-.55/BW*100}cqmin;top:${-.55/BW*100}cqmin}.gomoku-s .h{width:${2/BW*100}cqmin;height:${2/BW*100}cqmin;left:${-1/BW*100}cqmin;top:${-1/BW*100}cqmin}.gomoku-s .h{opacity:.55}
.gomoku-l{position:absolute;width:${.24/BW*100}cqmin;height:${.24/BW*100}cqmin;margin:${-.19/BW*100}cqmin 0 0 ${-.12/BW*100}cqmin;border-radius:50%;background:#ea7751;pointer-events:none;box-shadow:0 0 0 1.5px #ffffffb0}
.gomoku-g{position:absolute;inset:0;pointer-events:none;opacity:0}.gomoku-g.s{opacity:1}.gomoku-g i{position:absolute;background:#ea7751;opacity:.75;border-radius:2px}.gomoku-g .gomoku-s{opacity:.72}.gomoku-g.bad .gomoku-s{opacity:.35}.gomoku-g.bad i{background:#c94a37}
.gomoku-x{position:absolute;width:10px;height:10px;margin:-5px 0 0 -5px;pointer-events:none}.gomoku-x::before,.gomoku-x::after{content:"";position:absolute;left:4px;top:-1px;width:2.4px;height:12px;border-radius:2px;background:#c94a37;transform:rotate(45deg)}.gomoku-x::after{transform:rotate(-45deg)}
.gomoku-bd svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:visible}.gomoku-bd.end .gomoku-s:not(.w){opacity:.5;transition:opacity .4s .3s}
.gomoku-b{flex:none;height:60px;margin-top:10px}.gomoku-b .btn{width:100%;height:100%;min-height:0;font-size:20px;font-weight:800;border-radius:19px}.gomoku-b.no{visibility:hidden}
@media(max-height:700px){.gomoku-top{height:42px}.gomoku-m{height:50px}.gomoku-m b{font-size:19px}.gomoku-b{height:50px;margin-top:8px}}`;
SEA.add({id:'gomoku',name:'五目ならべ',kind:'board',icon:'star',color:'var(--coral)',people:'1〜2人',min:2,max:2,total:2,local:true,
rules:['黒と白の石を、線の交わる所へ1つずつ交互に置く。黒が先。どちらが黒かはくじ引き。','たて・よこ・ななめのどれかに、自分の石を5つ続けてならべた人の勝ち。','6つ以上ならんでも勝ち。','盤を押すか、なぞって場所を選び、「ここに置く」で置く。同じ場所をもう一度押しても置ける。','禁じ手は、はじめは「なし」。「あり」にすると、黒だけ「三三」と「四四」になる所へ置けない（その手で5つ以上ならぶ時は置ける）。','置ける所がなくなったら引き分け。'],
options:[{key:'ban',label:'黒の禁じ手（三三・四四）',choices:[[0,'なし'],[1,'あり']],def:0}],
_t:{lines,foul,think,N},
async start(ctx){
 const {el,root:R,sfx}=ctx,U=ctx.u,ps=ctx.players(),b=Array(N*N).fill(0),ban=!!+ctx.opts.ban,fst=ctx.rnd(2),col=i=>i==fst?1:2,show=()=>!ctx.auto&&!ctx.ff,still=matchMedia('(prefers-reduced-motion:reduce)').matches;
 R.append(el(`<style id="css-gomoku">${CSS}</style>`));
 const top=el('<div class="gomoku-top lite"></div>'),msg=el('<div class="gomoku-m" aria-live="polite"><b></b><span></span></div>'),wrap=el(`<div class="gomoku-w"><div class="gomoku-bd"><img src="${IMG('bd')}" alt=""><div class="st"></div><div class="xx"></div><div class="gomoku-g"><i></i><i></i></div></div></div>`),bt=el('<div class="gomoku-b no"><button class="btn">ここに置く</button></div>');R.append(top,msg,wrap,bt);
 const bd=wrap.firstChild,st=bd.querySelector('.st'),xx=bd.querySelector('.xx'),gg=bd.querySelector('.gomoku-g'),go=bt.firstChild;
 const say=(a,c='',bad)=>{msg.children[0].textContent=a;msg.children[1].textContent=c;msg.classList.toggle('bad',!!bad)};
 const ord=[ps[ctx.me],ps[1-ctx.me]],chip=ord.map(p=>{const e=el(`<div class="gomoku-c" style="--c:${['#ea7751','#2b93a3'][p.i]}"><i>${ctx.icon(p.icon,'#fff')}</i><div><span>${p.name}</span><small><img src="${IMG('s'+(col(p.i)-1))}" alt="">${NM[col(p.i)-1]}・${col(p.i)==1?'先':'後'}</small></div></div>`);top.append(e);return e}),head=i=>ord.forEach((p,k)=>chip[k].classList.toggle('on',p.i==i));
 const stone=(q,s)=>{const r=q/N|0,c=q%N;return el(`<div class="gomoku-s" data-q="${q}" style="left:${px(c)}%;top:${py(r)}%;z-index:${r+1}"><img class="h" src="${IMG('sh')}" alt=""><img class="o" src="${IMG('s'+(s-1))}" alt=""></div>`)};
 let act=null,sel=-1,dn=null,hov=-1,lastE=null;const bad=new Map;
 const who=i=>ctx.local||!ps[i].me?ps[i].name:'あなた',rest=i=>say(ctx.local?`${ps[i].name}の番（${NM[col(i)-1]}）`:'あなたの番','置きたい所を押す。なぞっても選べる');
 let ti=0;const WH={3:'三三になる',4:'四四になる'};
 function ghost(q,quiet){sel=q;const on=q>=0;gg.classList.toggle('s',on);bt.classList.toggle('no',!act);go.disabled=!on||bad.has(q);if(!on)return;const r=q/N|0,c=q%N,[h,v]=gg.children;gg.classList.toggle('bad',bad.has(q));
  const A=px(0),Z=px(14),T=py(0),B=py(14);h.style.cssText=`left:${A}%;width:${Z-A}%;top:${py(r)}%;height:2px;margin-top:-1px`;v.style.cssText=`top:${T}%;height:${B-T}%;left:${px(c)}%;width:2px;margin-left:-1px`;gg.querySelector('.gomoku-s')?.remove();gg.append(stone(q,col(ti)));
  if(!quiet)bad.has(q)?say('ここには置けない',WH[bad.get(q)]+'（黒の禁じ手）',1):say('ここに置く？','なぞると動く')}
 const done=q=>{const a=act;act=null;dn=null;hov=-1;ghost(-1);xx.innerHTML='';a(q)};
 const ui=i=>()=>new Promise(z=>{ti=i;act=z;bad.clear();if(ban&&col(i)==1)b.forEach((s,q)=>{if(!s){const f=foul(b,q);if(f){bad.set(q,f);xx.append(el(`<div class="gomoku-x" style="left:${px(q%N)}%;top:${py(q/N|0)}%"></div>`))}}});ghost(-1);rest(i);sfx('turn')});
 const at=e=>{const m=bd.getBoundingClientRect(),c=Math.round((e.clientX-m.left)/m.width*BW-8.45+7),r=Math.round(((e.clientY-m.top)/m.height*BW-8.45)/KY+7);return[r,c]};
 // いちばん近い空きを選ぶ。指がすでに石のある所なら、となりの空きへ
 const aim=(e,first)=>{const [r,c]=at(e);if(first&&(r<-1||c<-1||r>N||c>N))return false;const R_=Math.max(0,Math.min(14,r)),C=Math.max(0,Math.min(14,c)),q=R_*N+C;if(b[q])return first?false:true;if(q!=sel){ghost(q);if(!first)sfx('select')}return true};
 ctx.on(bd,'pointerdown',e=>{if(!act||dn||e.button)return;e.preventDefault();const p=sel;if(!aim(e,true))return;const ms=e.pointerType=='mouse';dn={id:e.pointerId,same:p==sel&&(!ms||true),ms,x:e.clientX,y:e.clientY,mv:false};sfx('select')});
 ctx.on(window,'pointermove',e=>{if(!act)return;if(dn&&dn.id==e.pointerId){if(!dn.mv&&Math.hypot(e.clientX-dn.x,e.clientY-dn.y)<7)return;dn.mv=true;aim(e);return}
  if(e.pointerType=='mouse'&&!dn){const m=bd.getBoundingClientRect(),i=e.clientX>m.left&&e.clientX<m.right&&e.clientY>m.top&&e.clientY<m.bottom;if(i){const [r,c]=at(e),q=inb(r,c)?r*N+c:-1;if(q>=0&&!b[q]&&q!=sel)ghost(q)}}});
 ctx.on(window,'pointerup',e=>{if(!dn||dn.id!=e.pointerId)return;const d=dn;dn=null;if(act&&sel>=0&&!bad.has(sel)&&!d.mv&&d.same)done(sel)});
 ctx.on(window,'pointercancel',e=>{if(dn&&dn.id==e.pointerId)dn=null});
 go.onclick=()=>{if(act&&sel>=0&&!bad.has(sel))done(sel)};
 const drop=(q,s)=>{const e=stone(q,s);st.append(e);lastE?.remove();lastE=el(`<div class="gomoku-l" style="left:${px(q%N)}%;top:${py(q/N|0)}%;z-index:40"></div>`);st.append(lastE);if(!show())return;sfx('play');if(still)return;
  const o=e.querySelector('.o'),h=e.querySelector('.h');o.animate([{transform:'translateY(-95%) scale(1.3)',opacity:0,easing:'cubic-bezier(.5,0,.9,.6)'},{transform:'none',opacity:1,offset:.52},{transform:'translateY(-9%) scale(1.02)',offset:.7,easing:'ease-in'},{transform:'none'}],{duration:330});h.animate([{transform:'translate(-16%,16%) scale(1.5)',opacity:0},{transform:'none',opacity:.55,offset:.52},{transform:'none',opacity:.55}],{duration:330});lastE.animate([{scale:0},{scale:0,offset:.6},{scale:1.5,offset:.85},{scale:1}],{duration:480})};
 ctx.debug={b,ps,fst,ban,get act(){return act}};
 say('五目ならべ','');await ctx.toast(`${who(fst)}が黒。先に置きます`,1300);if(ctx.dead)return;
 let win=-1,cnt=0,L=[];for(let i=fst;;i=1-i){head(i);if(!ctx.mine(i))say(`${ps[i].name}の番`,ps[i].cpu?'考え中…':'選んでいます');
  let q=await ctx.decide(i,ui(i),async()=>{const t=performance.now(),m=await think(b,col(i),ctx.lvOf(i),ban,U,ctx.auto?40:900,ctx.auto?null:()=>ctx.wait(0));if(!ctx.auto)await ctx.wait(Math.max(0,650-(performance.now()-t)));return m});
  if(ctx.dead)return;act=null;dn=null;ghost(-1);xx.innerHTML='';
  // 届いた手を確かめる。おかしければ、どの端末でも同じ手に直す
  const ok=x=>Number.isInteger(x)&&b[x]===0&&!(ban&&col(i)==1&&foul(b,x));if(!ok(q)){q=b.findIndex((_,x)=>ok(x));if(q<0){if(!b.includes(0))break;say(`${who(i)}は置ける所がない`,'1回休み');await ctx.wait(900);continue}}
  b[q]=col(i);cnt++;drop(q,col(i));if(SEA.check)SEA.check(b,q,i);L=lines(b,q);if(L.length){win=i;break}if(!b.includes(0))break;await ctx.wait(260);if(ctx.dead)return}
 head(win);bt.classList.add('no');const len=L.length?Math.max(...L.map(l=>l.length)):0;
 if(win<0)say('引き分け','置ける所がなくなった');else{say(`${len}つならんだ！`,`${who(win)}（${NM[col(win)-1]}）の勝ち`);
  if(show()){await ctx.wait(380);if(ctx.dead)return;const ws=[...new Set(L.flat())];ws.forEach(q=>st.querySelector(`[data-q="${q}"]`)?.classList.add('w'));bd.classList.add('end');lastE?.remove();
   st.insertAdjacentHTML('beforebegin',`<svg viewBox="0 0 100 100">${L.map(l=>`<path pathLength="1" d="M${px(l[0]%N)} ${py(l[0]/N|0)}L${px(l.at(-1)%N)} ${py(l.at(-1)/N|0)}" stroke="#ea7751" stroke-width="7.4" stroke-linecap="round" opacity=".62"/>`).join('')}</svg>`);
   if(!still){bd.querySelectorAll('svg path').forEach(e=>e.animate([{strokeDasharray:'1 1',strokeDashoffset:1},{strokeDasharray:'1 1',strokeDashoffset:0}],{duration:520,easing:'ease-out'}));
    L.forEach(l=>l.forEach((q,k)=>{const e=st.querySelector(`[data-q="${q}"] .o`),h=st.querySelector(`[data-q="${q}"] .h`);e?.animate([{transform:'none',easing:'ease-out'},{transform:'translateY(-75%) scale(1.14)',offset:.4,easing:'ease-in'},{transform:'none',offset:.75},{transform:'scale(1.07,.93)',offset:.85},{transform:'none'}],{duration:620,delay:120+k*95});h?.animate([{transform:'none'},{transform:'translate(-9%,9%) scale(1.15)',opacity:.3,offset:.4},{transform:'none'}],{duration:620,delay:120+k*95});ctx.later(()=>sfx('select'),120+k*95)}))}
   if(ctx.mine(win))ctx.later(()=>sfx('good'),700)}}
 await ctx.wait(win<0?900:2100);if(ctx.dead)return;
 const o=win<0?[0,1]:[win,1-win];ctx.result({title:win<0?'引き分け':ps[win].me?'あなたの勝ち！':`${ps[win].name}の勝ち`,rows:o.map((i,k)=>({seat:i,rank:win<0?1:k+1,name:`${ps[i].name}（${NM[col(i)-1]}）`,score:win<0?'引き分け':k?'負け':`${len}つ`,me:ps[i].me})),note:`${cnt}手`})}});
})();
