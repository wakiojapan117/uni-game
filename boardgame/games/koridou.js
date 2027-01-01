/* コーリドー：9×9マス。駒を進めるか、壁を置くか。先に反対の端へ着いた人の勝ち */
(()=>{
/* ---- ルールと読み ---- 盤は 行*9+列（0が左上）。方向 0上 1右 2下 3左。辺 0下 1左 2上 3右（時計回り）
   手：0〜80=そのマスへ進む、100+交点=横の壁、164+交点=縦の壁（交点は 行*8+列）、-1=動けないので休み */
const DD=[-9,1,9,-1],ST=[76,36,4,44],GOAL=[0,1,2,3].map(s=>Uint8Array.from({length:81},(_,q)=>[q<9,q%9==8,q>71,q%9==0][s]?1:0));
function init(n,first){const g={n,side:n==2?[0,2]:[0,1,2,3],pos:[],left:[],b:new Uint8Array(81),w:[new Uint8Array(64),new Uint8Array(64)],pt:new Uint8Array(100),t:first};
 for(let q=0;q<81;q++)g.b[q]=(q<9?1:0)|(q%9==8?2:0)|(q>71?4:0)|(q%9==0?8:0);g.side.forEach((s,i)=>{g.pos[i]=ST[s];g.left[i]=n==2?10:5});return g}
const flip=(g,o,i)=>{const b=g.b,q=(i>>3)*9+(i&7);if(o){b[q]^=2;b[q+1]^=8;b[q+9]^=2;b[q+10]^=8}else{b[q]^=4;b[q+9]^=1;b[q+1]^=4;b[q+10]^=1}};
/* 壁の3つの点（端・まん中・端）。2点以上が、ほかの壁や盤の端に触れない限り、道はふさがらない */
const TP=[0,1].map(o=>Array.from({length:64},(_,i)=>{const r=(i>>3)+1,c=(i&7)+1;return[-1,0,1].map(k=>o?(r+k)*10+c:r*10+c+k)}));
const EDGE=Uint8Array.from({length:100},(_,p)=>p<10||p>89||p%10==0||p%10==9?1:0);
const put=(g,o,i,v)=>{flip(g,o,i);g.w[o][i]=v>0?1:0;for(const p of TP[o][i])g.pt[p]+=v};
const free=(g,o,i)=>{const w=g.w[o];if(g.w[0][i]||g.w[1][i])return false;return o?!(i>7&&w[i-8]||i<56&&w[i+8]):!((i&7)>0&&w[i-1]||(i&7)<7&&w[i+1])};
/* いちばん近いゴールまでの歩数（ほかの駒は無いものとして数える）。par に来た道を残す */
const Q=new Uint8Array(81),dis=new Uint8Array(81),par=new Int8Array(81);
function dist(g,i){const b=g.b,G=GOAL[g.side[i]],s=g.pos[i];if(G[s])return 0;dis.fill(0);let h=0,t=0;Q[t++]=s;dis[s]=1;
 while(h<t){const q=Q[h++],m=b[q];for(let d=0;d<4;d++){if(m>>d&1)continue;const z=q+DD[d];if(dis[z])continue;dis[z]=dis[q]+1;par[z]=d;if(G[z]){last=z;return dis[z]-1}Q[t++]=z}}return 99}
let last=0;const route=(g,i)=>{if(dist(g,i)>98)return[];const o=[];let q=last;while(q!=g.pos[i]){const d=par[q];q-=DD[d];o.unshift([q,d])}return o};
function okWall(g,o,i){if(!free(g,o,i))return 1;let t=0;for(const p of TP[o][i])if(EDGE[p]||g.pt[p])t++;if(t<2)return 0;flip(g,o,i);let bad=0;for(let k=0;k<g.n&&!bad;k++)if(dist(g,k)>98)bad=2;flip(g,o,i);return bad}
/* 駒の動き。向かい合ったら飛び越す。後ろが壁・端・別の駒なら、その左右へ */
function steps(g,i=g.t){const o=[],b=g.b,p=g.pos[i],on=q=>g.pos.includes(q);for(let d=0;d<4;d++){if(b[p]>>d&1)continue;const z=p+DD[d];if(!on(z)){o.push(z);continue}
  if(!(b[z]>>d&1)&&!on(z+DD[d])){o.push(z+DD[d]);continue}for(const e of [(d+1)%4,(d+3)%4])if(!(b[z]>>e&1)&&!on(z+DD[e])&&!o.includes(z+DD[e]))o.push(z+DD[e])}return o}
const legal=(g,m)=>{if(!Number.isInteger(m))return false;if(m==-1)return !steps(g).length&&!g.left[g.t];if(m>=0&&m<81)return steps(g).includes(m);return m>99&&m<228&&g.left[g.t]>0&&!okWall(g,m-100>>6,m-100&63)};
function make(g,m){const i=g.t,u={m,p:g.pos[i]};if(m>99){put(g,m-100>>6,m-100&63,1);g.left[i]--}else if(m>=0)g.pos[i]=m;g.t=(i+1)%g.n;return u}
function undo(g,u){const i=g.t=(g.t+g.n-1)%g.n;if(u.m>99){put(g,u.m-100>>6,u.m-100&63,-1);g.left[i]++}else g.pos[i]=u.p}
const won=(g,i)=>GOAL[g.side[i]][g.pos[i]];
/* 相手の道をふさぐ壁の候補を、効きめ（相手の遠回り−自分の遠回り）の順に */
function walls(g,i,foes,lim,min){if(!g.left[i])return[];const base=g.pos.map((_,k)=>dist(g,k)),S=new Set,o=[];
 for(const f of foes)for(const [q,d] of route(g,f)){const r=q/9|0,c=q%9;if(d%2){const x=d==1?c:c-1;if(r<8)S.add(64+r*8+x);if(r>0)S.add(64+(r-1)*8+x)}else{const y=d==2?r:r-1;if(c<8)S.add(y*8+c);if(c>0)S.add(y*8+c-1)}}
 for(const k of S){const w=k>>6,x=k&63;if(!free(g,w,x))continue;flip(g,w,x);const me=dist(g,i);let v=me-base[i],bad=me>98;v=-v;for(let z=0;z<g.n&&!bad;z++)if(z!=i){const d=dist(g,z);if(d>98)bad=true;else v+=(d-base[z])*(foes.includes(z)?1:.2)}flip(g,w,x);if(!bad&&v>=min)o.push([v,100+k])}
 return o.sort((a,b)=>b[0]-a[0]).slice(0,lim).map(z=>z[1])}
let AH=1,KA=1.3,KW=.1;const WIN=10000,STOP={};let stopAt=0,nodes=0;
/* 2人：手番の側から見た点 */
function ev(g){const a=g.t,b=1-a,x=dist(g,a),y=dist(g,b),l=g.left[a],k=g.left[b];if(!k&&x<=y)return 900-x*9+y;if(!l&&y<x)return -900+y*9-x;return (y-x)*12+6+(l-k)*5+(l?0:-8)+(k?0:8)}
function search(g,dep,al,be){if(!(++nodes&63)&&stopAt&&performance.now()>stopAt)throw STOP;if(dep<=0)return ev(g);
 const i=g.t,G=GOAL[g.side[i]],R=route(g,i),nx=R.length?R[0][0]+DD[R[0][1]]:-1,ms=steps(g);for(const m of ms)if(G[m])return WIN-1;ms.sort((a,b)=>(b==nx)-(a==nx));
 const L=walls(g,i,[1-i],dep>1?9:5,1),all=ms.length?[ms[0],...L,...ms.slice(1)]:L;if(!all.length)return ev(g);let best=-WIN;
 for(const m of all){const u=make(g,m);let v;try{v=-search(g,dep-1,-be,-al)}finally{undo(g,u)}if(v>9000)v--;else if(v<-9000)v++;if(v>best)best=v;if(v>al)al=v;if(al>=be)break}return best}
function root(g,dep,order,seen){let al=-WIN-1;const o=[];for(const m of order){const u=make(g,m);let v;try{v=won(g,1-g.t)?WIN:-search(g,dep-1,-WIN-1,-al+9)}finally{undo(g,u)}if(m<81&&seen[m]&&Math.abs(v)<800)v-=seen[m]*5;o.push([v,m]);if(v>al)al=v;if(v>=WIN)break}return o.sort((a,b)=>b[0]-a[0])}
const order0=(g,U,lim)=>{const i=g.t,s=U.shuffle(steps(g)),foes=g.pos.map((_,k)=>k).filter(k=>k!=i);return[...s,...walls(g,i,foes,lim,-1)]};
/* 4人：残りの歩数・番の順・残りの壁から見た、自分が1番に着く見込み（0〜1）。先頭を止める手が得になるのは、本当に負けそうな時だけになる */
const ev4=(g,i)=>{let me=0,sum=0;for(let k=0;k<g.n;k++){if(won(g,k))return k==i?2:0;const e=Math.exp(-KA*(dist(g,k)+((k-g.t+g.n)%g.n)/g.n-g.left[k]*KW));sum+=e;if(k==i)me=e}return me/sum};
function best4(g,lim){const i=g.t,foes=g.pos.map((_,k)=>k).filter(k=>k!=i);let b=null,bv=-1e9;for(const m of [...steps(g),...walls(g,i,foes,lim,1)]){const u=make(g,m),v=ev4(g,i);undo(g,u);if(v>bv){bv=v;b=m}}return b==null?-1:b}
async function think(g,lv,U,seen,ms,rest){const i=g.t,s=steps(g);const go=s.find(m=>GOAL[g.side[i]][m]);if(go!=null)return go;if(!s.length&&!g.left[i])return -1;
 if(lv<2){ // よわい：だいたい近道を進み、ときどき思いつきで壁を置く
  const R=route(g,i),n=R.length?R[0][0]+DD[R[0][1]]:-1,w=g.left[i]&&U.random()<.3?walls(g,i,g.pos.map((_,k)=>k).filter(k=>k!=i),12,0):[];if(w.length)return U.pick(w);if(U.random()<(g.n>2?.34:.2)&&s.length)return U.pick(s);return s.includes(n)?n:s.length?s.slice().sort((a,b)=>{const f=m=>{const u=make(g,m),d=dist(g,i);undo(g,u);return d};return f(a)-f(b)})[0]:order0(g,U,20)[0]??fall(g)}
 let ord=order0(g,U,lv<3?14:26);if(!ord.length)return fall(g);
 if(g.n>2){if(lv<3)return U.random()<.07?ord[0]:best4(g,14);let b=ord[0],bv=-1e9,t0=performance.now();for(const m of ord){const u=[make(g,m)];for(let k=1;k<AH&&!won(g,(g.t+g.n-1)%g.n);k++)u.push(make(g,best4(g,5)));const v=ev4(g,i)-(m<81?(seen[m]||0)*.03:0)+U.random()*.004;while(u.length)undo(g,u.pop());if(v>bv){bv=v;b=m}if(rest&&performance.now()-t0>25){await rest();t0=performance.now()}}return b}
 if(lv<3){const r=root(g,1,ord,seen);return r[1]&&U.random()<.15&&r[1][0]>r[0][0]-20?r[1][1]:r[0][1]}
 const end=performance.now()+ms;let bm=root(g,1,ord,seen)[0][1],dep=2;ord=[bm,...ord.filter(m=>m!=bm)];
 while(dep<12){stopAt=Math.min(end,performance.now()+(rest?Math.min(400,30*2**dep):ms));let hard=false;try{const r=root(g,dep,ord,seen);bm=r[0][1];const a=r.map(z=>z[1]);ord=[...a,...ord.filter(m=>!a.includes(m))];if(Math.abs(r[0][0])>9000)break;dep++}catch(e){if(e!=STOP)throw e;hard=true}finally{stopAt=0}
  if(hard||performance.now()>=end)break;if(rest)await rest()}return bm}
/* どの手も思いつかない時の、必ず打てる手 */
function fall(g){const s=steps(g);if(s.length)return s[0];if(g.left[g.t])for(let k=0;k<128;k++)if(!okWall(g,k>>6,k&63))return 100+k;return -1}

/* ---- 画面 ---- 1マス10、みぞ2.6 */
const C=['#ea7751','#2b93a3','#8a78c6','#515b6b'],P=12.6,X=c=>c*P+5,E=112.8-2; // 112.8=9*10+8*2.6+1（端のすき間）
const rot=(r,c,k,m)=>{for(;k--;)[r,c]=[m-c,r];return[r,c]};
const CSS=`.koridou-top{flex:none;display:grid;gap:6px;height:46px}.koridou-c{min-width:0;border-radius:15px;background:#fff;box-shadow:var(--sh);display:flex;gap:6px;align-items:center;justify-content:center;padding:0 5px;transition:background .25s,color .25s}.koridou-c i{flex:none;width:27px;height:27px;border-radius:50%;background:var(--c);display:grid;place-items:center;transition:background .25s}.koridou-c i svg{width:20px;color:#fff}.koridou-c div{min-width:0;line-height:1.2}.koridou-c span{display:block;font-size:13px;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.koridou-c small{display:block;font-size:12px;font-weight:700;color:var(--sub);white-space:nowrap}
.koridou-c.on{background:var(--c);color:#fff}.koridou-c.on i{background:#ffffff3d}.koridou-c.on small{color:#fff}
.koridou-m{flex:none;height:54px;text-align:center;display:flex;flex-direction:column;justify-content:center}.koridou-m b{font-size:21px;font-weight:800;line-height:1.25}.koridou-m span{font-size:13px;font-weight:700;color:var(--sub);line-height:18px;min-height:18px}
.koridou-w{flex:1;min-height:0;container-type:size;display:grid;place-items:center;margin:0 -8px}.koridou-bd{position:relative;width:min(100cqw,100cqh);aspect-ratio:1;touch-action:none;user-select:none;-webkit-user-select:none}.koridou-bd img{position:absolute;pointer-events:none;-webkit-user-drag:none}.koridou-bd>img{inset:0;width:100%;height:100%;filter:drop-shadow(-5px 9px 9px #3f547340)}
.koridou-o{position:absolute;width:0;height:0;pointer-events:none}.koridou-o img{width:var(--w);height:var(--w);left:calc(var(--w)/-2);top:calc(var(--w)/-2)}.koridou-o .h{opacity:.55}.koridou-go{animation:koridou-g 1.5s ease-in-out infinite}@keyframes koridou-g{50%{opacity:.68}}
.koridou-b{flex:none;height:54px;display:flex;gap:8px;margin-top:10px}.koridou-b .btn{flex:1;min-height:0;font-size:16px;font-weight:800;padding:4px}.koridou-b .btn:last-child{flex:1.3}.koridou-b.no{visibility:hidden}
@media(max-height:700px){.koridou-top{height:42px}.koridou-m{height:48px}.koridou-m b{font-size:19px}.koridou-b{height:48px;margin-top:8px}}`;
/* 絵は Blender で描いた img/koridou。盤は10.6マス四方で、真上から14度かたむけてある。(r,c)=見た目の行・列（半端もよい） */
const BW=10.6,KY=.9703,IMG=n=>`img/koridou/${n}.webp?v=01011400`,xy=(r,c)=>`left:${(5.3+c-4)/BW*100}%;top:${(5.3+(r-4)*KY)/BW*100}%`,im=(n,w,cl='o')=>`<img class="${cl}" style="--w:${w/BW*100}cqmin" src="${IMG(n)}" alt="">`;
const obj=(r,c,h,cls='',z=Math.round(r*2)+2)=>`<div class="koridou-o ${cls}" style="${xy(r,c)};z-index:${z}">${h}</div>`,wallH=(o,r,c,k,cls)=>obj(r+.5,c+.5,im('h'+o,3,'h')+im('w'+k+o,2.3),cls);

SEA.add({id:'koridou',name:'コーリドー',kind:'board',icon:'ray',color:'var(--coral)',people:'1〜2人',min:2,max:2,total:2,
rules:['自分の駒を、反対がわの端の列まで先に運んだ人の勝ち。','自分の番には「駒を1マス進める」か「壁を1枚置く」のどちらか1つ。','駒は縦か横に進む。壁は越えられない。','壁は2マス分の長さ。一度置いたら動かせない。1人10枚。','相手のゴールへの道も自分の道も、完全にふさぐ置き方はできない。','相手の駒ととなり合ったら、飛び越して向こうへ進める。その後ろに壁や盤の端があれば、左右へ進む。'],
options:[],local:true,
_t:{set AH(v){[AH,KA,KW]=v},init,steps,okWall,make,undo,dist,legal,won,think,route,walls},
async start(ctx){
 const {el,root:R,sfx}=ctx,n=ctx.n,U=ctx.u,ps=ctx.players(),g=init(n,ctx.rnd(n)),me0=ctx.me,k=g.side[me0],show=()=>!ctx.auto&&!ctx.ff,seen=ps.map((_,i)=>({[g.pos[i]]:1}));
 let me=me0;// 1台を囲む時は、番の人に替わる
 const near=q=>ps.find(p=>ctx.mine(p.i)&&GOAL[g.side[p.i]][q]);// その列をゴールにする、この画面の人
 R.append(el(`<style id="css-koridou">${CSS}</style>`));
 const ord=ps.map((_,i)=>ps[(me+i)%n]),top=el(`<div class="koridou-top lite" style="grid-template-columns:repeat(${n},minmax(0,1fr))"></div>`),msg=el('<div class="koridou-m" aria-live="polite"><b></b><span></span></div>'),wrap=el('<div class="koridou-w"></div>'),bt=el('<div class="koridou-b no"><button class="btn sub">向きを変える</button><button class="btn">ここに置く</button></div>');
 let H='';// 自分のゴールの列は、自分の色をうすく敷く
 for(let r=0;r<9;r++)for(let c=0;c<9;c++){const [a,b]=rot(r,c,(4-k)%4,8),w=near(a*9+b);if(w)H+=obj(r,c,im('e'+w.i,1.1),'',0)}
 wrap.innerHTML=`<div class="koridou-bd"><img src="${IMG('bd')}" alt="">${H}<div data-go></div><div data-w></div><div data-p></div><div data-h style="position:absolute;inset:0;z-index:60;pointer-events:none"></div></div>`;R.append(top,msg,wrap,bt);
 const svg=wrap.firstChild,gGo=svg.querySelector('[data-go]'),gW=svg.querySelector('[data-w]'),gP=svg.querySelector('[data-p]'),gH=svg.querySelector('[data-h]'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const vq=q=>rot(q/9|0,q%9,k,8);
 gP.innerHTML=ps.map((p,i)=>obj(...vq(g.pos[i]),im('hp',2,'h')+im('p'+i,1.3))).join('');
 // 駒はぴょんと跳ねて進む。となりの駒や2マス先へは高く跳ぶ
 const hop=(i,a,b)=>{const e=gP.children[i],[r,c]=vq(b),[y,x]=vq(a);e.style.cssText=`${xy(r,c)};z-index:${Math.round(Math.max(r,y)*2)+3}`;if(!show()||still){e.style.zIndex=Math.round(r*2)+2;return}
  const u=svg.clientWidth/BW,dx=(x-c)*u,dy=(y-r)*u*KY,far=Math.abs(x-c)+Math.abs(y-r)>1,t=far?460:330,up=(far?1.05:.5)*u;e.animate([{translate:`${dx}px ${dy}px`},{translate:'0 0'}],{duration:t,easing:'cubic-bezier(.45,.05,.55,.95)'}).onfinish=()=>e.style.zIndex=Math.round(r*2)+2;
  e.querySelector('.o').animate([{transform:'scale(1.06,.9)',easing:'ease-out'},{transform:`translateY(${-up}px) scale(1.1)`,offset:.48,easing:'ease-in'},{transform:'scale(1)',offset:.84},{transform:'scale(1.09,.9)',offset:.92},{transform:'none'}],{duration:t+110});e.querySelector('.h').animate([{transform:'none'},{transform:`translate(${-up*.35}px,${up*.35}px) scale(1.12)`,opacity:.3,offset:.45},{transform:'none',offset:.8},{transform:'none'}],{duration:t+110})};
 // 壁は上から落ちて、みぞにはまる
 const fallW=e=>{if(!show()||still)return;const u=svg.clientWidth/BW;e.querySelector('.o').animate([{transform:`translateY(${-1.1*u}px) scale(1.14)`,opacity:0,easing:'cubic-bezier(.5,0,.9,.6)'},{transform:'translateY(4%)',opacity:1,offset:.6},{transform:'translateY(-3%)',offset:.78},{transform:'none'}],{duration:320});e.querySelector('.h').animate([{transform:`translate(${-.5*u}px,${.5*u}px) scale(1.15)`,opacity:0},{transform:'none',opacity:.55,offset:.6},{transform:'none',opacity:.55}],{duration:320})};
 const say=(a,b='')=>{msg.children[0].textContent=a;msg.children[1].textContent=b};
 const head=on=>{top.innerHTML=ord.map(p=>`<div class="koridou-c ${on==p.i?'on':''}" style="--c:${C[p.i]}"><i>${ctx.icon(p.icon,'#fff')}</i><div><span>${p.name}</span><small>壁 ${g.left[p.i]}枚</small></div></div>`).join('')};
 // 壁の番号を、見た目の向き・位置に直す（その逆も）
 const wv=(o,i,z)=>{const [r,c]=rot(i>>3,i&7,z,7);return[z%2?1-o:o,r,c]};
 /* ---- 自分の番 ---- gh：置こうとしている壁（見た目の向き・行・列） */
 let act=null,go=[],gh=null,dn=null;const real=()=>{const [o,r,c]=wv(gh.o,gh.r*8+gh.c,(4-k)%4);return[o,r*8+c]};
 const rest=()=>say(ctx.local?`${ps[me].name}の番`:'あなたの番',g.left[me]?'光るマスへ進むか、みぞを押して壁を置く':'光るマスへ進む（壁はもうない）');
 const ghost=()=>{bt.classList.toggle('no',!gh);if(!gh){gH.innerHTML='';return}const e=okWall(g,...real());gh.bad=e;gH.innerHTML=wallH(gh.o,gh.r,gh.c,e?'x':me);gH.style.opacity=e?.72:.84;bt.children[1].disabled=!!e;
  say(e==1?'ここには置けない':e==2?'道がなくなる':'壁を置く？',e==1?'ほかの壁と重なる':e==2?'ゴールへの道を、ふさぎきることはできない':'なぞると動く。よければ「ここに置く」')};
 const done=v=>{const a=act;act=null;dn=null;gh=null;go=[];gGo.innerHTML='';ghost();a(v)};
 const ui=()=>new Promise(z=>{act=z;go=steps(g);gGo.innerHTML=go.map(q=>{const [r,c]=vq(q);return obj(r,c,im('g'+me,1.1),'koridou-go',1)}).join('');rest();sfx('turn');if(!go.length&&!g.left[me])done(-1)});
 const pt=e=>{const m=svg.getBoundingClientRect();return[((e.clientX-m.left)/m.width*BW-5.3+4.405)*P,(((e.clientY-m.top)/m.height*BW-5.3)/KY+4.405)*P]};
 // 指の場所にいちばん近いみぞ。なぞっている間は、向きがちらつかないよう少しねばる
 const aim=(x,y,keep)=>{const cl=v=>Math.max(0,Math.min(7,v)),L=v=>cl(Math.round((v-11.3)/P)),dy=Math.abs(y-(L(y)*P+11.3)),dx=Math.abs(x-(L(x)*P+11.3));let o=dx<dy?1:0;if(keep&&gh&&Math.abs(dx-dy)<2.2)o=gh.o;const v={o,r:L(y),c:L(x)};if(!gh||gh.o!=v.o||gh.r!=v.r||gh.c!=v.c){gh=v;ghost();return true}return false};
 ctx.on(svg,'pointerdown',e=>{if(!act||dn||e.button)return;e.preventDefault();const [x,y]=pt(e),c=Math.floor(x/P),r=Math.floor(y/P),q=r>=0&&r<9&&c>=0&&c<9&&x-c*P<10&&y-r*P<10?(([a,b])=>a*9+b)(rot(r,c,(4-k)%4,8)):-1;
  dn={id:e.pointerId,x,y,q:go.includes(q)?q:-1,had:!!gh};if(dn.q<0){if(!g.left[me])return void say('壁はもうない','光るマスへ進む');if(aim(x,y))sfx('select')}});
 ctx.on(window,'pointermove',e=>{if(!dn||e.pointerId!=dn.id||!act)return;const [x,y]=pt(e);if(dn.q>=0){if(Math.hypot(x-dn.x,y-dn.y)<4||!g.left[me])return;dn.q=-1}if(g.left[me])aim(x,y,true)});
 ctx.on(window,'pointerup',e=>{if(!dn||e.pointerId!=dn.id)return;const d=dn;dn=null;if(!act||d.q<0)return;if(d.had){gh=null;ghost();rest();sfx('select');return}done(d.q)});// 壁を選んでいる時は、まず取り消すだけ（押しまちがいで進まないように）
 ctx.on(window,'pointercancel',e=>{if(dn&&e.pointerId==dn.id)dn=null});
 bt.children[0].onclick=()=>{if(!gh||!act)return;gh={...gh,o:1-gh.o};sfx('select');ghost()};
 bt.children[1].onclick=()=>{if(!gh||!act||gh.bad)return;const [o,i]=real();done(100+o*64+i)};
 ctx.debug={g,get act(){return act},P,wv,k};
 let win=-1,cnt=0;head(g.t);say('コーリドー','');await ctx.toast(`${ps[g.t].me?'あなた':ps[g.t].name}から始めます`,1300);if(ctx.dead)return;
 for(;;){const i=g.t,p=ps[i];head(i);if(ctx.mine(i))me=i;else say(`${p.name}の番`,p.cpu?'考え中…':'選んでいます');
  let v=await ctx.decide(i,ui,async()=>{const t=ctx.auto?0:Date.now(),m=await think(g,ctx.lvOf(i),U,seen[i],ctx.auto?45:800,ctx.auto?null:()=>ctx.wait(0));if(!ctx.auto)await ctx.wait(Math.max(0,750-(Date.now()-t)));return m});
  if(ctx.dead)return;act=null;gh=null;dn=null;gGo.innerHTML='';ghost();if(!legal(g,v))v=fall(g);
  const fr=g.pos[i];make(g,v);cnt++;if(SEA.check)SEA.check(g,v,i);
  if(v>99){const [o,r,c]=wv(v-100>>6,v-100&63,k);gW.insertAdjacentHTML('beforeend',wallH(o,r,c,i));fallW(gW.lastChild);sfx('play')}
  else if(v>=0){seen[i][v]=(seen[i][v]||0)+1;hop(i,fr,v);sfx('select')}
  else say(`${p.name}は動けない`,'1回休み');
  head(-1);if(won(g,i)){win=i;break}if(cnt>=600)break;// 進まない時の止め（ふつうは来ない）
  await ctx.wait(v>=0?380:900);if(ctx.dead)return}
 const d=ps.map((_,i)=>i==win?0:dist(g,i)),s=ps.slice().sort((a,b)=>d[a.i]-d[b.i]||a.i-b.i);say(win<0?'引き分け':ps[win].me?'ゴール！':`${ps[win].name}がゴール`,'');if(ctx.mine(win))sfx('good');await ctx.wait(1300);if(ctx.dead)return;
 ctx.result({title:win<0?'引き分け':ps[win].me?'あなたの勝ち':`${ps[win].name}の勝ち`,rows:s.map(p=>({seat:p.i,name:p.name,score:p.i==win?'ゴール':`あと${d[p.i]}歩`,me:p.me,rank:win<0?1:p.i==win?1:2}))})}});
})();
