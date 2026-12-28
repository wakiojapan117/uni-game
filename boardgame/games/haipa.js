/* ハーイパーロボット：止まれない魚を、最短の手数で印のマスへ */
(()=>{
const N=16,DR=[-1,0,1,0],DC=[0,1,0,-1],FISH=[{n:'サカナ',i:'fish',c:'#f0968f'},{n:'カメ',i:'turtle',c:'#a9cf93'},{n:'クラゲ',i:'jelly',c:'#8fd0dc'},{n:'エイ',i:'ray',c:'#eebf76'}];
FISH[-1]={n:'どれか1匹',i:'star',c:'#fff1df'}; // だれでもよい印
const rock=c=>{const r=c>>4,k=c&15;return(r==7||r==8)&&(k==7||k==8)};
/* 海底づくり：四分割ごとにL字の壁4つ（魚4種が1つずつ）、どこか1つに「だれでもよい」印のL字、外周から出る壁を各辺2つ。w のビットは 上1 右2 下4 左8 */
function trySea(rnd,shuffle){const w=new Uint8Array(256),goals=[],gf=[],ex=rnd(4),wall=(r,c,d)=>{w[r*16+c]|=1<<d;const y=r+DR[d],x=c+DC[d];if(y>=0&&x>=0&&y<16&&x<16)w[y*16+x]|=1<<((d+2)%4)};
 for(let i=0;i<16;i++){wall(0,i,0);wall(15,i,2);wall(i,0,3);wall(i,15,1)}
 for(let c=0;c<256;c++)if(!rock(c))for(let d=0;d<4;d++){const y=(c>>4)+DR[d],x=(c&15)+DC[d];if(y>=0&&x>=0&&y<16&&x<16&&rock(y*16+x))wall(c>>4,c&15,d)}
 for(let q=0;q<4;q++){const fs=[...shuffle([0,1,2,3]),...(q==ex?[-1]:[])];for(const [n,t] of [...shuffle([0,1,2,3]),...(q==ex?[rnd(4)]:[])].entries())for(let k=0;k<200;k++){const r=(q>>1)*8+rnd(8),c=(q&1)*8+rnd(8);if(r<1||c<1||r>14||c>14||(r>5&&r<10&&c>5&&c<10)||goals.some(g=>Math.abs((g>>4)-r)<2&&Math.abs((g&15)-c)<2))continue;wall(r,c,t);wall(r,c,(t+1)%4);goals.push(r*16+c);gf.push(fs[n]);break}}
 for(let s=0;s<4;s++)for(let h=0;h<2;h++){const p=1+h*7+rnd(6);if(s==0)wall(0,p,1);if(s==1)wall(p,15,2);if(s==2)wall(15,p,1);if(s==3)wall(p,0,2)}
 const stop=new Uint8Array(1024);for(let c=0;c<256;c++)for(let d=0;d<4;d++){let x=c;while(!(w[x]&1<<d))x+=DR[d]*16+DC[d];stop[c*4+d]=x}
 return{w,goals,gf,stop}}
/* 使う前の検査：印が17、閉じたマスなし、どの印にも止まれる道がある（出す問題は、そのつど探索で着けると確かめた物だけ） */
function sound({w,goals,stop}){if(goals.length!=17)return false;const fill=(next)=>{const on=new Uint8Array(256);let n=0;return a=>{on.fill(0);n=0;const q=[a];on[a]=1;while(q.length){const c=q.pop();n++;for(const j of next(c))if(!on[j]){on[j]=1;q.push(j)}}return n}};
 const walk=fill(c=>[0,1,2,3].filter(d=>!(w[c]&1<<d)).map(d=>c+DR[d]*16+DC[d]));if(walk(0)!=252)return false;
 const from=Array.from({length:256},()=>[]);for(let c=0;c<256;c++)if(!rock(c))for(let d=0;d<4;d++)if(stop[c*4+d]!=c)from[stop[c*4+d]].push(c);const back=fill(c=>from[c]);return goals.every(g=>back(g)>1)}
function makeSea(rnd,shuffle){for(;;){const s=trySea(rnd,shuffle);if(sound(s))return s}}
function slide(sea,pos,f,d){const a=pos[f];let b=sea.stop[a*4+d];for(let i=0;i<4;i++){if(i==f)continue;const o=pos[i];
  if(d==1){if(o>a&&o<=b)b=o-1}else if(d==3){if(o<a&&o>=b)b=o+1}else if((o&15)==(a&15)){if(d==2){if(o>a&&o<=b)b=o-16}else if(o<a&&o>=b)b=o+16}}return b}
/* 今の並びから幅優先で調べる。一度の探索で「どの魚がどの印へ最短何手か」が全部分かる。12msごとに画面へ返す */
const HB=19,CAP=230000;let mem=null;
async function explore(ctx,sea,start,cap){mem=mem||{h:new Int32Array(1<<HB),s:new Uint32Array(CAP+20),p:new Int32Array(CAP+20),m:new Uint8Array(CAP+20)};const {h,s,p,m}=mem;h.fill(0);
 const isG=new Uint8Array(256);sea.goals.forEach(g=>isG[g]=1);const sols=new Map(),mask=(1<<HB)-1,t0=performance.now();
 const add=(key,par,mv)=>{let i=Math.imul(key,0x9E3779B1)>>>(32-HB);while(h[i]){if(s[h[i]-1]==key)return -1;i=(i+1)&mask}s[cnt]=key;p[cnt]=par;m[cnt]=mv;h[i]=++cnt;return cnt-1};
 let cnt=0,i=0,dep=1,slice=performance.now();const pos=[0,0,0,0];add((start[0]|start[1]<<8|start[2]<<16|start[3]<<24)>>>0,-1,0);let end=1;
 while(i<cnt&&cnt<cap){if(i==end){end=cnt;if(++dep>8)break}const k=s[i];pos[0]=k&255;pos[1]=k>>>8&255;pos[2]=k>>>16&255;pos[3]=k>>>24;
  for(let f=0;f<4;f++)for(let d=0;d<4;d++){const b=slide(sea,pos,f,d);if(b==pos[f])continue;const sh=f*8,j=add(((k&~(255<<sh))|b<<sh)>>>0,i,f*4+d);
   if(j>=0&&isG[b]){const q=f*256+b;let e=sols.get(q);if(!e)sols.set(q,e=[]);(e[dep]=e[dep]||[]).length<8&&e[dep].push(j)}}
  i++;if((i&255)==0){const n=performance.now();if(n-t0>850)break;if(n-slice>12){await ctx.wait(0);if(ctx.dead)return null;slice=performance.now()}}}
 return{sols,path(j){const o=[];while(p[j]>=0){o.push([m[j]>>2,m[j]&3]);j=p[j]}return o.reverse()}}}
/* 途中で印を通りすぎない道だけを残し、手数ごとの答えにする */
const who=f=>f<0?[0,1,2,3]:[f];
function answers(sea,start,X,f,g){const o=[],hit=p=>who(f).some(z=>p[z]==g);for(const z of who(f))(X.sols.get(z*256+g)||[]).forEach((l,d)=>{if(o[d])return;for(const j of l){const mv=X.path(j),pos=start.slice();let ok=true;mv.forEach(([a,b],i)=>{pos[a]=slide(sea,pos,a,b);if(i<mv.length-1&&hit(pos))ok=false});if(ok&&hit(pos)){o[d]=mv;break}}});return o}
/* 出せる問題：[印の番号, 最短手数]。印と同じ列・行にいる魚の問題は出さない。
   本家は「印へ行く魚は必ず一度は直角に曲がる」ので、まっすぐ着いてしまう並びをはじめから外す（ほかの列・行なら必ず曲がる） */
function chipsOf(sea,start,X,used){return sea.goals.map((g,k)=>{const F=who(sea.gf[k]);if(used.includes(k)||start.includes(g)||F.some(f=>start[f]>>4==g>>4||(start[f]&15)==(g&15)))return[k,-1];return[k,Math.min(...F.map(f=>{const e=X.sols.get(f*256+g);return e?e.findIndex(Boolean):99}))]}).filter(([,d])=>d>=2&&d<99)}

const CSS=`.haipa-top{display:flex;justify-content:space-between;align-items:center;gap:6px;min-height:36px;font-weight:700;font-size:14px}.haipa-top .pl{font-size:13px;line-height:1.2}.haipa-top small{font-size:12px;color:var(--mist)}.haipa-top em{font-style:normal;font-size:15px;background:#ffffff1f;border-radius:10px;padding:3px 10px;white-space:nowrap}
.haipa-top.vs{display:grid;gap:4px;min-height:0;margin-bottom:2px}
.haipa-p{display:grid;grid-template-columns:20px 1fr;column-gap:4px;align-items:center;border-radius:9px;padding:3px 6px;background:#ffffff12;font-size:11.5px;line-height:1.25;white-space:nowrap;overflow:hidden;transition:background .2s}.haipa-p i{width:20px;height:20px;border-radius:50%;background:var(--c);display:grid;place-items:center}.haipa-p i svg{width:78%}.haipa-p.me{box-shadow:inset 0 0 0 2px var(--sand)}.haipa-p.on{background:#8a6bb5}.haipa-p div{grid-column:1/3;display:flex;justify-content:space-between;font-size:12px}.haipa-p div b{color:var(--gold)}.haipa-p div u{text-decoration:none;color:var(--cream)}
.haipa-msg em{font-style:normal;font-size:13px;background:#ffffff1f;border-radius:9px;padding:1px 8px;white-space:nowrap;flex:none}.haipa-msg em:empty{display:none}.haipa-msg>span{font-size:15px;line-height:1.3}
.haipa-msg{display:flex;align-items:center;justify-content:center;gap:5px;margin:3px 0}.haipa-msg svg{width:24px;flex:none}
.haipa-w{flex:1;min-height:0;display:grid;place-items:center}.haipa-b{position:relative;touch-action:none;background:#2b235a;border-radius:8px}.haipa-b>svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.haipa-f{position:absolute;left:0;top:0;width:6.25%;height:6.25%;display:grid;place-items:center;z-index:3;pointer-events:none}.haipa-f i{width:96%;height:96%;border-radius:36%;background:var(--c);display:grid;place-items:center;box-shadow:0 1px 3px #0008}.haipa-f svg{width:86%}.haipa-f.on i{box-shadow:0 0 0 2.5px var(--cream),0 2px 6px #000a}
.haipa-g{position:absolute;width:6.25%;height:6.25%;z-index:1;display:grid;place-items:center;pointer-events:none}.haipa-g::before{content:"";position:absolute;inset:-14%;border-radius:36%;border:2.5px dashed var(--c);background:color-mix(in srgb,var(--c) 38%,transparent);animation:haipa-p 1.6s ease-in-out infinite}.haipa-g svg{width:100%;position:relative}@keyframes haipa-p{50%{inset:-26%;opacity:.75}}
.haipa-d{position:absolute;width:6.25%;height:6.25%;z-index:2;display:grid;place-items:center;pointer-events:none;animation:fade .2s both}.haipa-d::before{content:"";width:56%;height:56%;border-radius:50%;border:2px solid var(--c);background:color-mix(in srgb,var(--c) 30%,transparent)}
.haipa-a{position:absolute;width:6.25%;height:6.25%;z-index:4;display:grid;place-items:center;pointer-events:none;animation:fade .2s both}.haipa-a svg{width:88%;filter:drop-shadow(0 1px 2px #000a)}
.haipa-c{display:flex;gap:6px;margin:8px 0;align-items:stretch}.haipa-c button.k{flex:1;height:46px;border-radius:12px;background:#ffffff14;display:grid;place-items:center;transition:background .15s}.haipa-c button.k svg{width:32px}.haipa-c button.k.on{background:#ffffff40}.haipa-c .btn{min-height:46px;padding:4px 10px;font-size:14px;flex:1.7}
.haipa-r{gap:6px;min-height:50px}.haipa-r .btn{padding:6px 4px;font-size:15px}.haipa-r .st{flex:0 0 50px;font-size:24px}.haipa-r output{flex:0 0 58px;display:grid;place-items:center;font-size:21px;font-weight:900}
.haipa-t{stroke-linecap:round;animation:haipa-t .55s ease-out both}@keyframes haipa-t{from{opacity:.55}to{opacity:0}}`;

/* CPUの気づき方（1よわい 2ふつう 3つよい）：[最初に思いつく秒, 1手ごとに足す秒, ばらつき, 最短より何手多いか, 数えまちがい, あとで縮める率, 縮めた時の余り] */
const MIND=[0,[26,8,34,r=>1+r(3),.2,.25,r=>r(3)],[16,5,24,r=>r(3),.12,.4,r=>r(2)],[7,2.5,16,r=>r(2),0,.85,()=>0]];
/* 勝ちに必要なチップ：2人8・3人6・4人5。5人からは、17枚が全部なくなるまで（本家の説明書どおり） */
const NEED=n=>n==2?8:n==3?6:n==4?5:99;

SEA.add({id:'haipa',name:'ハーイパーロボット',kind:'board',icon:'fish',color:'var(--teal)',people:'1〜8人',min:1,max:8,total:1,
rules:['魚は動きだすと、壁・岩・ほかの魚に当たるまで止まれない。','上に出ている魚を、同じ絵の光る印にぴったり止める。通りすぎはだめ。星の印は、どの魚でもよい。','ほかの魚を先に動かして、壁の代わりに使ってもよい（その分も手数に入る）。魚は元の場所に戻らず、次の問題はそのまま続く。','ひとりで：最短と同じ手数なら5点。1手多いごとに1点減る。全5問。','勝負：何手でできるか宣言する。あとから減らせるが、増やせない。最初の宣言から60秒で締切。もう言わない人は「締切でいい」。全員が押せばすぐ締切。','少ない人から（同じ数なら先に言った人から）動かす。言った手数までに着けばチップ1枚。使い切ったら失敗で、次の人へ。だれもできなければ、魚を戻して別の印へ。','先に集めた人の勝ち。2人なら8枚、3人は6枚、4人は5枚。5人からは、17枚が全部なくなった時に多い人の勝ち。'],
options:[{key:'len',label:'終わり方（2人からの勝負）',choices:[[0,'チップを集める'],[5,'全5問']],def:0}],
make:{makeSea,explore,answers,chipsOf}, // 検算用
async start(ctx){
 const {el,rnd,opts}=ctx,n=ctx.n,me=ctx.me,vs=n>1,P=ctx.players().map(p=>({...p,score:0})),Q=5,race=vs&&opts.len!=5,need=NEED(n),all17=race&&n>4,last=()=>!race?q>=Q:all17?used.length>=17:P.some(p=>p.score>=need),log=[],order=[...P.slice(me),...P.slice(0,me)];
 ctx.root.append(el(`<style id="css-haipa">${CSS}</style>`));
 const top=el(`<div class="haipa-top ${vs?'vs':''}" ${vs?`style="grid-template-columns:repeat(${n>4?4:n},minmax(0,1fr))"`:''}></div>`),msg=el('<div class="msg haipa-msg"><em></em><span></span></div>'),wrap=el('<div class="haipa-w"><div class="haipa-b"></div></div>'),chips=el('<div class="haipa-c"></div>'),btns=el('<div class="row haipa-r"></div>');
 ctx.root.append(top,msg,wrap,chips,btns);const bd=wrap.firstChild;
 let sea,pos=[],start=[],q=0,sel=0,goal=null,hist=[],mode='wait',busy=false,queued=null,onMove=null,S=0,els=[],svg,bids=[],clock='',perfect=0,mvs=[],used=[],voted=new Set,act=null;
 const tag=()=>msg.firstChild.textContent=!vs?'':clock||(all17?`残り${17-P.reduce((a,p)=>a+p.score,0)}枚`:`第${q}問${race?'':'／5'}`),
  say=(t,f)=>{msg.querySelector('svg')?.remove();if(f!=null)msg.firstChild.after(el(SEA.icon(FISH[f].i,FISH[f].c)));msg.lastChild.innerHTML=t;tag()},clear=()=>{hist=[];mvs=[]};
 const head=()=>{tag();top.innerHTML=vs?order.map(p=>{const b=bids.find(z=>z.i==p.i);return`<div class="haipa-p ${b?'on':''} ${p.me?'me':''}" style="--c:${p.color}"><i>${SEA.icon(p.icon,'#34235f')}</i><span>${p.name}</span><div><b>${p.score}${race&&!all17?'/'+need:''}枚</b><u>${b?b.n+'手':voted.has(p.i)?'締切OK':''}</u></div></div>`}).join(''):`<span>第${q}問／${Q}</span><em>${hist.length}手</em><span>${P[0].score}点</span>`};
 const setBtns=a=>{btns.innerHTML='';a.forEach(b=>{const e=b.out!=null?el(`<output>${b.out}</output>`):el(`<button class="btn ${b.sub?'sub':''} ${b.c||''}" ${b.dis?'disabled':''} ${b.a?`aria-label="${b.a}"`:''}>${b.t}</button>`);if(b.f)e.onclick=b.f;btns.append(e)})};
 const xy=c=>`translate(${(c&15)*100}%,${(c>>4)*100}%)`,box=c=>`left:${(c&15)*6.25}%;top:${(c>>4)*6.25}%`;
 function layout(){S=Math.floor(Math.min(wrap.clientWidth,wrap.clientHeight)/16)*16;bd.style.width=bd.style.height=S+'px'}
 function drawSea(){let h='',lines='';for(let c=0;c<256;c++){const x=(c&15)*10,y=(c>>4)*10;if((x+y)/10%2)h+=`<rect x="${x}" y="${y}" width="10" height="10" fill="#ffffff0b"/>`;
   if(sea.w[c]&2&&(c&15)<15&&!rock(c)&&!rock(c+1))lines+=`M${x+10} ${y}v10`;if(sea.w[c]&4&&c<240&&!rock(c)&&!rock(c+16))lines+=`M${x} ${y+10}h10`}
  let gr='';for(let i=1;i<16;i++)gr+=`M${i*10} 0v160M0 ${i*10}h160`;
  const pr=sea.goals.map((g,k)=>`<g data-g="${k}" transform="translate(${(g&15)*10+1.6} ${(g>>4)*10+1.6}) scale(.068)" style="color:${FISH[sea.gf[k]].c}" fill="currentColor" opacity=".42">${SEA.P[FISH[sea.gf[k]].i]}</g>`).join('');
  bd.innerHTML=`<svg viewBox="0 0 160 160">${h}${pr}<path d="${gr}" stroke="#ffffff1c" stroke-width=".5"/><rect x="0" y="0" width="160" height="160" rx="3" fill="none" stroke="#c6a3c6" stroke-width="2"/><path d="M71 78Q70 71 78 71L84 70 90 74 89 83 88 89 80 90 72 88Z" fill="#8a76a8"/><path d="M74 80Q75 74 81 74M83 85l4-5" stroke="#b7a4cb" stroke-width="1.4" fill="none" stroke-linecap="round"/><path d="${lines}" stroke="#17143a" stroke-width="3.6" stroke-linecap="round"/><path data-w d="${lines}" stroke="#ffd3bd" stroke-width="2.3" stroke-linecap="round"/><g data-t></g></svg>`;
  svg=bd.querySelector('[data-t]');els=FISH.map((f,i)=>{const e=el(`<div class="haipa-f" style="--c:${f.c};transform:${xy(pos[i])}"><i>${SEA.icon(f.i,'#2a1d52')}</i></div>`);bd.append(e);return e})}
 function hints(){bd.querySelectorAll('.haipa-d,.haipa-a').forEach(e=>e.remove());els.forEach((e,i)=>e.classList.toggle('on',i==sel&&mode!='wait'));chips.querySelectorAll('.k').forEach((e,i)=>e.classList.toggle('on',i==sel&&mode!='wait'));
  if(ctx.auto||busy||mode=='wait')return;for(let d=0;d<4;d++){const b=slide(sea,pos,sel,d),a=pos[sel];if(b==a)continue;bd.append(el(`<div class="haipa-d" style="--c:${FISH[sel].c};${box(b)}"></div>`));
   if(mode=='move')bd.append(el(`<div class="haipa-a" style="${box(a+DR[d]*16+DC[d])}"><svg viewBox="0 0 20 20" style="rotate:${d*90}deg"><path d="M10 3L17 14H3Z" fill="#fff1df" stroke="#fff1df" stroke-width="2" stroke-linejoin="round"/></svg></div>`))}}
 const pickF=i=>{if(mode=='wait')return;sel=i;ctx.sfx('select');hints()};
 function chipRow(extra){chips.innerHTML='';FISH.forEach((f,i)=>{const e=el(`<button class="k" aria-label="${f.n}を選ぶ">${SEA.icon(f.i,f.c)}</button>`);e.onclick=()=>pickF(i);chips.append(e)});if(extra){const e=el(`<button class="btn sub">${extra.t}</button>`);e.onclick=extra.f;chips.append(e)}hints()}
 function showGoal(){bd.querySelectorAll('.haipa-g').forEach(e=>e.remove());if(goal)bd.append(el(`<div class="haipa-g" style="--c:${FISH[goal.f].c};${box(goal.g)}">${SEA.icon(FISH[goal.f].i,FISH[goal.f].c)}</div>`))}
 /* 送られてきた手順を確かめながら並べる。印に着くまでの手だけを認める */
 const walk=v=>{if(!Array.isArray(v))return null;const p=start.slice(),h=[];for(const m of v){if(h.length&&who(goal.f).some(f=>p[f]==goal.g)||!okMove(m,p))return null;h.push(p.slice());p[m[0]]=slide(sea,p,m[0],m[1])}return who(goal.f).some(f=>p[f]==goal.g)?{p,h}:null},
  okMove=(m,p)=>Array.isArray(m)&&[0,1,2,3].includes(m[0])&&[0,1,2,3].includes(m[1])&&slide(sea,p,m[0],m[1])!=p[m[0]];
 /* 1手すべらせる。長さに合わせて0.15〜0.35秒 */
 async function go(f,d){const a=pos[f],b=slide(sea,pos,f,d);sel=f;
  if(a==b){if(!ctx.auto)els[f].firstChild.animate([{translate:'0 0'},{translate:`${DC[d]*18}% ${DR[d]*18}%`},{translate:'0 0'}],{duration:150});hints();return false}
  busy=true;hist.push(pos.slice());mvs.push([f,d]);pos[f]=b;head();hints();const len=Math.abs((a>>4)-(b>>4))+Math.abs((a&15)-(b&15)),ms=150+200*(len-1)/14;
  if(!ctx.auto){ctx.sfx('play');els[f].style.transition=`transform ${ms}ms cubic-bezier(.35,.1,.35,1)`;els[f].style.transform=xy(b);const l=document.createElementNS('http://www.w3.org/2000/svg','path');l.setAttribute('d',`M${(a&15)*10+5} ${(a>>4)*10+5}L${(b&15)*10+5} ${(b>>4)*10+5}`);l.setAttribute('class','haipa-t');l.setAttribute('stroke',FISH[f].c);l.setAttribute('stroke-width',5);svg.append(l);ctx.later(()=>l.remove(),600)}
  await ctx.wait(ms);busy=false;return true}
 function setPos(p){pos=p.slice();els.forEach((e,i)=>{e.style.transition='transform .2s ease-out';e.style.transform=xy(pos[i])});head();hints()}
 const arrived=()=>who(goal.f).some(f=>pos[f]==goal.g);
 async function user(d,f=sel){if(mode!='move')return;if(busy||vs&&!act){queued=[d,f];return}queued=null;
  // 勝負の実演は、1手ずつ全員に送ってから動かす
  if(vs){if(slide(sea,pos,f,d)==pos[f])return void go(f,d);const a=act;act=null;return a([f,d])}
  const ok=await go(f,d);if(ctx.dead||mode!='move')return;if(ok&&onMove)onMove();if(mode=='move'){hints();if(queued){const [a,b]=queued;user(a,b)}}else queued=null}
 async function show(mv){mode='wait';hints();for(const [f,d] of mv){await ctx.wait(260);if(ctx.dead)return;await go(f,d);if(ctx.dead)return}}
 /* 指：なぞると、離す前に動きだす。押すと、魚を選ぶか、矢印・行き先へ動く */
 let sw=null;const pt=e=>{const r=bd.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]},ctr=c=>[((c&15)+.5)*S/16,((c>>4)+.5)*S/16];
 const nearF=(x,y,lim)=>{let b=-1,m=lim;pos.forEach((c,i)=>{const [a,z]=ctr(c),d=Math.hypot(a-x,z-y);if(d<m){m=d;b=i}});return[b,m]};
 ctx.on(bd,'pointerdown',e=>{if(e.button||mode=='wait'||sw)return;e.preventDefault();const [x,y]=pt(e);sw={id:e.pointerId,x,y,f:nearF(x,y,S/16*1.15)[0]}});
 ctx.on(window,'pointermove',e=>{if(!sw||e.pointerId!=sw.id||sw.done)return;const [x,y]=pt(e),dx=x-sw.x,dy=y-sw.y;if(Math.max(Math.abs(dx),Math.abs(dy))<20)return;sw.done=true;const d=Math.abs(dx)>Math.abs(dy)?(dx>0?1:3):(dy>0?2:0);if(mode=='move')user(d,sw.f>=0?sw.f:sel);else if(sw.f>=0)pickF(sw.f)});
 ctx.on(window,'pointerup',e=>{if(!sw||e.pointerId!=sw.id)return;const s=sw;sw=null;if(s.done||busy||mode=='wait')return;const u=S/16;let bf=nearF(s.x,s.y,u*1.4),bm=99,bdv=-1;
  if(mode=='move')for(let d=0;d<4;d++){const b=slide(sea,pos,sel,d);if(b==pos[sel])continue;for(const c of [b,pos[sel]+DR[d]*16+DC[d]]){const [a,z]=ctr(c),m=Math.hypot(a-s.x,z-s.y);if(m<Math.min(bm,u*1.5)){bm=m;bdv=d}}}
  if(bdv>=0&&(bf[0]<0||bm<bf[1]))user(bdv);else if(bf[0]>=0)pickF(bf[0])});
 ctx.on(window,'pointercancel',e=>{if(sw&&e.pointerId==sw.id)sw=null});ctx.on(window,'resize',layout);
 const KEY={ArrowUp:0,ArrowRight:1,ArrowDown:2,ArrowLeft:3};ctx.on(window,'keydown',e=>{if(e.key in KEY&&mode=='move'){e.preventDefault();user(KEY[e.key])}});

 const undo=()=>{if(busy||!hist.length||mode!='move')return;ctx.sfx('select');mvs.pop();setPos(hist.pop())},reset=()=>{if(busy||!hist.length||mode!='move')return;ctx.sfx('select');clear();setPos(start)};
 const until=(f)=>new Promise(f);
 // 問題のあと：答えを見るか、次へ
 async function after(ans,seen){if(ctx.auto||ctx.ff)return;
  if(ctx.net&&vs){await ctx.wait(seen?1800:2400);if(!seen){await replay(ans);await ctx.wait(1800)}return}
  for(;;){chipRow();const v=await until(r=>setBtns([...(seen?[]:[{t:'答えを見る',sub:true,f:()=>r(1)}]),{t:last()?'結果を見る':'次の問題へ',f:()=>r(0)}]));if(ctx.dead)return;ctx.sfx('select');if(!v)return;seen=true;setBtns([]);await replay(ans);if(ctx.dead)return}}
 /* 答えを見たあとは、本当の並び（成功した人の終わりの場所、失敗なら元の場所）へ戻す */
 const settle=p=>{clear();setPos(p)};
 async function replay(ans){mode='wait';clear();setPos(start);say(`最短の${ans.length}手はこう動く`,goal.f);await ctx.wait(500);if(ctx.dead)return;await show(ans);if(!ctx.dead)say(`これが最短の${ans.length}手`,goal.f)}

 sea=makeSea(rnd,ctx.shuffle);while(pos.length<4){const c=rnd(256);if(!rock(c)&&!pos.includes(c)&&!sea.goals.includes(c))pos.push(c)}
 drawSea();chipRow();setBtns([]);q=1;head();layout();const WANT=[[3,4],[3,5],[4,5],[4,6],[5,7],[4,6]];ctx.debug={sea,log,P,need,all17};
 /* 問題作り。探索は時間で打ち切るので、1台だけが行い、結果を全員に配る */
 async function pose(){const u=ctx.u,[a,b]=WANT[Math.min(q,6)-1],st=pos.slice(),moved=[];let us=used,reset=false;
  for(let t=0;t<60;t++){const X=await explore(ctx,sea,st,CAP);if(!X)return null;const c=chipsOf(sea,st,X,us);
   if(c.length){const far=d=>d<a?a-d:d>b?d-b:0,m=Math.min(...c.map(z=>far(z[1]))),k=u.pick(c.filter(z=>far(z[1])==m))[0];return{k,start:st,ans:answers(sea,st,X,sea.gf[k],sea.goals[k]),moved,reset}}
   // 残りの印がどれも出せない時：まず使った印を山に戻し、それでもだめなら魚を1匹だけ置き直す（17枚を取り切る時は、山に戻さない）
   if(!reset&&us.length&&!all17){us=[];reset=true}else{const f=u.rnd(4);let z;do z=u.rnd(256);while(rock(z)||st.includes(z)||sea.goals.includes(z));st[f]=z;moved.push(f)}}
  throw Error('haipa: 出題できず')}
 // 締切の時刻だけは、画面を開き直しても変わらないように控えておく
 const memo=v=>{if(!ctx.net)return 0;const k=ctx.game().gid+':'+q;try{if(v)sessionStorage.bg_haipa=k+'|'+v;else{const [a,b]=(sessionStorage.bg_haipa||'').split('|');return a==k?+b:0}}catch(e){}return 0};
 for(q=1;;q++){
  mode='wait';goal=null;clear();bids=[];voted=new Set;clock='';act=null;queued=null;head();showGoal();hints();say('問題を考え中…');setBtns([]);chipRow();
  const got=await ctx.once(pose);if(ctx.dead)return;const {k:k0,ans}=got;start=got.start.slice();if(got.reset)used=[];
  if(got.moved.length){setPos(start);got.moved.forEach(f=>log.push({moved:f}));await ctx.toast(`出せる問題がないので、${[...new Set(got.moved)].map(f=>FISH[f].n).join('と')}を置き直した`,1300);if(ctx.dead)return}
  const opt=ans.findIndex(Boolean),best=ans[opt];used.push(k0);
  goal={f:sea.gf[k0],g:sea.goals[k0]};sel=Math.max(0,goal.f);const rec={start:start.slice(),f:goal.f,g:goal.g,opt,best};log.push(rec);showGoal();head();const F=FISH[goal.f].n,task=goal.f<0?'どれか1匹を星のマスへ':`${F}を印のマスへ`;
  say(task,goal.f);await ctx.toast(`第${q}問${q==1&&race?`<br><small>${all17?'17枚がなくなるまで':`先に${need}枚で勝ち`}</small>`:''}`,q==1&&race?1300:700);if(ctx.dead)return;
  if(!vs){
   const v=await ctx.decide(0,()=>new Promise(r=>{mode='move';chipRow();onMove=()=>{if(arrived()){mode='wait';r(mvs)}};
    setBtns([{t:'1手戻す',sub:true,f:undo},{t:'最初に戻す',sub:true,f:reset},{t:'答えを見る',sub:true,f:()=>{if(!busy&&mode=='move'){mode='wait';r(null)}}}])}),()=>best);
   if(ctx.dead)return;onMove=null;mode='wait';const w=walk(v);if(ctx.auto&&!w)throw Error('haipa: 答えが違う');
   if(w){hist=w.h;mvs=v;setPos(w.p);const k=v.length,g=Math.max(1,5-(k-opt));if(k<opt)throw Error('haipa: 最短より短い');P[0].score+=g;if(k==opt)perfect++;ctx.sfx('good');head();say(k==opt?`${k}手でゴール！ 最短です。+${g}点`:`${k}手でゴール。最短は${opt}手。+${g}点`,goal.f);await after(best,k==opt);if(ctx.dead)return;settle(w.p)}
   else{setBtns([]);if(!ctx.ff)await replay(best);if(ctx.dead)return;await after(best,true);if(ctx.dead)return;settle(start)}
  }else{
   /* 宣言：早い者勝ち。届いた順がそのまま「先に言った順」になる。
      CPUがいつ何手と言うかは進行の乱数で先に決めるので、親が替わっても同じ予定を引き継げる */
   mode='look';const plan=[],r3=x=>rnd(x);
   P.forEach((p,i)=>{const [b,s,w,over,miss,re,rest]=MIND[ctx.lvOf(i)],t=b+opt*s+ctx.random()*w,d=opt+over(r3),route=n=>{let e=Math.min(n,ans.length-1);while(!ans[e])e--;return ans[e]};
    if(opt>3&&ctx.random()<miss)plan.push({i,t,n:opt-1,mv:best.slice(0,-1)});// 数えまちがい
    else{plan.push({i,t,n:d,mv:route(d)});if(d>opt&&ctx.random()<re){const e=opt+rest(r3);if(e<d)plan.push({i,t:t+8+ctx.random()*20,n:e,mv:route(e)})}}});
   plan.sort((a,b)=>a.t-b.t||a.i-b.i);
   let T=0,dead=null,open=true,num=6,seq=0,ended=false,sent=false,l=performance.now(),w0=Date.now();const t00=w0,mine=()=>bids.find(z=>z.i==me);
   const panel=()=>{if(ctx.auto||!open)return;const m=mine();if(m&&num>=m.n)num=Math.max(1,m.n-1);setBtns([{t:'−',sub:true,c:'st',a:'減らす',dis:num<=1,f:()=>{num--;ctx.sfx('select');panel()}},{out:num+'手'},{t:'＋',sub:true,c:'st',a:'増やす',dis:num>=(m?m.n-1:20),f:()=>{num++;ctx.sfx('select');panel()}},{t:m?'に下げる':'でできる！',dis:sent||m&&num>=m.n,f:()=>{sent=true;ctx.post({q,s:me,n:num});panel()}}])};
   const closer=()=>{const v=voted.has(me);chipRow({t:v?'ほかの人待ち':ctx.humans>1?'締切でいい':'待たずに締切',f:()=>{if(open&&!voted.has(me))ctx.post({q,s:me,ok:1})}});if(v)chips.lastChild.disabled=true};
   // 親の仕事：CPUの宣言と締切を、時間が来たら出す。人が全員「締切でいい」なら、残りのCPUの分をまとめて出して締める
   const boss=()=>{if(ctx.ff||ended)return;
    if(ctx.auto){const top=plan[0].t+60;for(const b of plan)if(!b.done&&b.t<=top&&(b.i==me||ctx.isCpu(b.i)&&ctx.leader)){b.done=true;ctx.post({q,s:b.i,n:b.n})}
     if(ctx.leader&&(!plan.some(b=>b.t<=top&&!bids.some(z=>z.i==b.i))||Date.now()-t00>2500)){ended=true;ctx.post({q,end:1})}return}
    if(!ctx.leader)return;const rush=P.every((p,i)=>ctx.isCpu(i)||voted.has(i)),ps=plan.filter(b=>ctx.isCpu(b.i)),lim=dead??(rush&&ps.length?ps[0].t+60:Infinity);
    for(const b of ps)if(!b.done&&b.t<=lim&&(rush||b.t<=T)){b.done=true;const o=bids.find(z=>z.i==b.i);if(!o||o.n>b.n)ctx.post({q,s:b.i,n:b.n})}
    if(rush||dead!=null&&T>=dead){ended=true;ctx.post({q,end:1})}};
   const tick=()=>{if(!open)return;const n=performance.now(),d=Date.now();if(ctx.net)T+=Math.max(0,d-w0)/1000;else if(!document.querySelector('.veil'))T+=Math.min(n-l,500)/1000;l=n;w0=d;
    if(dead!=null){clock=`残り${Math.max(0,Math.ceil(dead-T))}秒`;tag()}boss();ctx.later(tick,150)};
   closer();panel();say(`${task}。何手でできる？`,goal.f);tick();
   for(;;){const v=await ctx.nextPost();if(ctx.dead)return;if(!v||v.q!==q)continue;// 前の問題の遅れて届いた分は捨てる
    if(v.end)break;const p=P[v.s];if(!p)continue;
    if(v.ok){voted.add(v.s);if(v.s==me)closer();head();continue}
    if(v.s==me)sent=false;const old=bids.find(z=>z.i==v.s);if(!Number.isInteger(v.n)||v.n<1||v.n>20||old&&old.n<=v.n){if(v.s==me)panel();continue}
    bids=bids.filter(z=>z!=old);bids.push({i:v.s,n:v.n,t:seq++});
    if(dead==null){const s=memo();dead=T+(s?Math.max(0,60-(Date.now()-s)/1000):60);if(!s&&!ctx.ff)memo(Date.now());clock=`残り${Math.ceil(dead-T)}秒`}
    head();if(v.s==me)panel();ctx.sfx('turn');say(`${p.name}「${v.n}手でできる」`,goal.f)}
   open=false;mode='wait';hints();setBtns([]);chipRow();clock='';head();let won=null;if(!bids.length)say('だれも宣言しなかった',goal.f);
   for(const b of bids.slice().sort((x,y)=>x.n-y.n||x.t-y.t)){const p=P[b.i],mineNow=b.i==me&&!ctx.auto;clear();setPos(start);head();say(`${p.name}が${b.n}手でやってみる`,goal.f);await ctx.toast(p.me?`あなたの番<br>${b.n}手でゴールへ`:`${p.name}：${b.n}手`,1100);if(ctx.dead)return;
    let ok=null,back=true,run=true,late=false,r=45,l=performance.now(),w=Date.now();const e=plan.find(z=>z.i==b.i&&z.n==b.n),route=e?e.mv:b.n>=opt?best:best.slice(0,b.n);queued=null;
    const line=()=>say(`${mineNow?'':p.name+'：'}あと${b.n-hist.length}手で${F}を印へ`,goal.f);
    const tk=()=>{if(!run)return;const n=performance.now(),d=Date.now();if(ctx.net)r-=Math.max(0,d-w)/1000;else if(!document.querySelector('.veil'))r-=Math.min(n-l,500)/1000;l=n;w=d;clock=`残り${Math.max(0,Math.ceil(r))}秒`;tag();
     if(r<=0&&mineNow){late=true;if(act){const a=act;act=null;a('x')}}ctx.later(tk,150)};if(!ctx.auto&&(mineNow||!p.cpu))tk();
    const bt=()=>setBtns([{t:back?'1手戻す（1回だけ）':'もう戻せない',sub:true,dis:!back||!hist.length,f:()=>{if(act&&hist.length&&back){const a=act;act=null;a('u')}}},{t:'あきらめる',sub:true,f:()=>{if(act){const a=act;act=null;a('x')}}}]);
    if(mineNow)sel=Math.max(0,goal.f);line();
    while(ok==null){
     const v=await ctx.decide(b.i,()=>new Promise(z=>{if(late)return z('x');act=z;mode='move';bt();hints();if(queued){const [d,f]=queued;queued=null;user(d,f)}}),
      async()=>{await ctx.wait(300);return mvs.every((m,k)=>route[k]&&m[0]==route[k][0]&&m[1]==route[k][1])&&route[hist.length]||'x'});
     if(ctx.dead)return;act=null;
     if(v==='u'&&back&&hist.length){back=false;ctx.sfx('select');mvs.pop();setPos(hist.pop());line();continue}
     if(!okMove(v,pos)){ok=false;break}
     await go(v[0],v[1]);if(ctx.dead)return;line();if(arrived())ok=true;else if(hist.length>=b.n)ok=false}
    run=false;act=null;queued=null;mode='wait';setBtns([]);clock='';hints();b.mv=mvs.slice();
    if(ok){won=p;p.score++;ctx.sfx('good');head();say(`${p.name}が${hist.length}手で成功！ チップ+1${hist.length>opt?`（最短は${opt}手）`:''}`,goal.f);break}
    ctx.sfx('bad');say(`${p.name}は届かなかった`,goal.f);await ctx.toast('届かなかった',900);if(ctx.dead)return;settle(start)}
   if(!won&&!ctx.auto){say(`${bids.length?'だれも届かなかった':'だれも宣言しなかった'}。最短は${opt}手`,goal.f)}
   if(!won)used.pop();rec.bids=bids.map(b=>({...b}));rec.won=won?won.i:-1;const end=pos.slice();await after(best,ctx.net&&!!won&&hist.length==opt);if(ctx.dead)return;settle(end)}
  if(ctx.dead)return;rec.end=pos.slice();if(last())break}
 const s=P.slice().sort((a,b)=>b.score-a.score),tops=s.filter(p=>p.score==s[0].score);
 ctx.result({title:!vs?'おつかれさま':tops.length>1?(tops.some(p=>p.me)?'同点で1位':'同点で引き分け'):s[0].me?'あなたの勝ち':`${s[0].name}の勝ち`,rows:s.map(p=>({seat:p.i,name:p.name,score:p.score+(vs?'枚':'／25点'),me:p.me,rank:s.findIndex(z=>z.score==p.score)+1})),note:vs?'':`最短どおりに解けたのは${perfect}問`});
}});
})();
