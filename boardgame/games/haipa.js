/* ハーイパーロボット：止まれない魚を、最短の手数で印のマスへ */
(()=>{
const N=16,DR=[-1,0,1,0],DC=[0,1,0,-1],FISH=[{n:'サカナ',i:'fish',cn:'オレンジ',c:'#ea7751'},{n:'カメ',i:'turtle',cn:'緑',c:'#3c9e86'},{n:'クラゲ',i:'jelly',cn:'紫',c:'#8877bc'},{n:'エイ',i:'ray',cn:'黄色',c:'#dba338'}];
FISH[-1]={n:'どれか1匹',c:'#4a515c'}; // うず潮：どの魚でもよい印
// 印の絵柄。色（魚）4つ×絵柄4つ＋うず潮1つ＝17。同じ組み合わせは盤に1つだけ
const SIGN=['星','貝','いかり','しずく','うず潮'];
const rock=c=>{const r=c>>4,k=c&15;return(r==7||r==8)&&(k==7||k==8)};
/* 海底づくり：四分割ごとにL字の壁4つ（魚4種が1つずつ）、どこか1つに「だれでもよい」印のL字、外周から出る壁を各辺2つ。w のビットは 上1 右2 下4 左8 */
function trySea(rnd,shuffle){const w=new Uint8Array(256),goals=[],gf=[],ex=rnd(4),wall=(r,c,d)=>{w[r*16+c]|=1<<d;const y=r+DR[d],x=c+DC[d];if(y>=0&&x>=0&&y<16&&x<16)w[y*16+x]|=1<<((d+2)%4)};
 for(let i=0;i<16;i++){wall(0,i,0);wall(15,i,2);wall(i,0,3);wall(i,15,1)}
 for(let c=0;c<256;c++)if(!rock(c))for(let d=0;d<4;d++){const y=(c>>4)+DR[d],x=(c&15)+DC[d];if(y>=0&&x>=0&&y<16&&x<16&&rock(y*16+x))wall(c>>4,c&15,d)}
 for(let q=0;q<4;q++){const fs=[...shuffle([0,1,2,3]),...(q==ex?[-1]:[])];for(const [n,t] of [...shuffle([0,1,2,3]),...(q==ex?[rnd(4)]:[])].entries())for(let k=0;k<200;k++){const r=(q>>1)*8+rnd(8),c=(q&1)*8+rnd(8);if(r<1||c<1||r>14||c>14||(r>5&&r<10&&c>5&&c<10)||goals.some(g=>Math.abs((g>>4)-r)<2&&Math.abs((g&15)-c)<2))continue;wall(r,c,t);wall(r,c,(t+1)%4);goals.push(r*16+c);gf.push(fs[n]);break}}
 for(let s=0;s<4;s++)for(let h=0;h<2;h++){const p=1+h*7+rnd(6);if(s==0)wall(0,p,1);if(s==1)wall(p,15,2);if(s==2)wall(15,p,1);if(s==3)wall(p,0,2)}
 const stop=new Uint8Array(1024);for(let c=0;c<256;c++)for(let d=0;d<4;d++){let x=c;while(!(w[x]&1<<d))x+=DR[d]*16+DC[d];stop[c*4+d]=x}
 const pm=[0,1,2,3].map(()=>shuffle([0,1,2,3])),gs=gf.map(f=>f<0?4:pm[f].pop());return{w,goals,gf,gs,stop}}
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

/* 盤は少し手前に傾けて描いてあるので、縦は KY 倍 */
const KY=.9703,IMG=n=>`img/haipa/${n}.webp?v=12290315`,PC=['#ea7751','#2b93a3','#8877bc','#4a515c','#c4648a','#d29a2e','#5b87c5','#6d9b62'];
const CSS=`.haipa-top{flex:none;display:grid;gap:7px;padding-top:4px}
.haipa-p{display:flex;align-items:center;gap:5px;min-width:0;height:50px;border-radius:16px;padding:0 7px;background:#fff;box-shadow:var(--sh);white-space:nowrap;transition:background .2s,color .2s}.haipa-p i{flex:none;width:26px;height:26px;border-radius:50%;background:var(--c);display:grid;place-items:center}.haipa-p i svg{width:72%}
.haipa-p div{flex:1;min-width:0;line-height:1.25}.haipa-p b{display:block;font-size:13px;font-weight:800;overflow:hidden;text-overflow:ellipsis}.haipa-p small{display:block;font-size:12px;font-weight:700;color:var(--sub)}.haipa-p u{flex:none;text-decoration:none;font-size:16px;font-weight:800}.haipa-p u.k{font-size:12px;color:var(--sub)}.haipa-p.on{background:#2f3640;color:#fff}.haipa-p.on small,.haipa-p.on u.k{color:#c9d3de}
.haipa-top.many .haipa-p{height:44px;gap:4px;padding:0 5px;border-radius:14px}.haipa-top.many i{width:22px;height:22px}.haipa-top.many b{font-size:12px}.haipa-top.many small{font-size:12px;letter-spacing:-.03em}.haipa-top.many u{position:absolute;right:7px;bottom:4px;font-size:14px;line-height:1.2}
.haipa-p{position:relative}.haipa-p.ok{box-shadow:inset 0 0 0 2.5px #2b8c72,var(--sh)}.haipa-p em{position:absolute;right:8px;top:-9px;padding:0 8px;border-radius:9px;background:#22795f;color:#fff;font-style:normal;font-size:12px;line-height:18px;font-weight:800}.haipa-top.many .haipa-p.ok{background:#dcefe8}.haipa-top.many em{right:auto;left:4px;top:50%;margin-top:-12px;width:24px;height:24px;padding:0;border-radius:50%;font-size:0;background:#22795f url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M6.5 12.5l3.8 3.8 7.2-8' fill='none' stroke='%23fff' stroke-width='3.2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")}.haipa-p em.new{animation:haipa-v .35s cubic-bezier(.3,1.5,.5,1) both}@keyframes haipa-v{from{transform:scale(.3);opacity:0}}
.haipa-1{height:44px;display:flex;justify-content:space-between;align-items:center;border-radius:16px;padding:0 16px;background:#fff;box-shadow:var(--sh);font-size:15px;font-weight:800}.haipa-1 span{display:flex;gap:7px}.haipa-1 i{width:12px;height:12px;border-radius:50%;box-shadow:inset 0 0 0 2px #c3cdd8}.haipa-1 i.on{background:#ea7751;box-shadow:none}.haipa-1 i.now{box-shadow:inset 0 0 0 3px #ea7751}
.haipa-w{flex:1;min-height:0;display:grid;place-items:center}.haipa-b{position:relative;touch-action:none}.haipa-b>svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none}.haipa-b img{pointer-events:none;-webkit-user-drag:none}
.haipa-f{position:absolute;left:0;top:0;width:6.25%;height:6.25%;z-index:3;pointer-events:none}.haipa-f img{position:absolute;width:160%;left:-30%;top:50%;translate:0 -50%}.haipa-f::after{content:"";position:absolute;inset:-12%;border-radius:40%;border:2.5px solid #2f3640;opacity:0;transform:scale(1.4);transition:opacity .15s,transform .15s}.haipa-f.on::after{opacity:1;transform:none}
.haipa-g>*{transform-box:fill-box;transform-origin:center}.haipa-g image{animation:haipa-i .35s cubic-bezier(.3,1.5,.5,1) both}.haipa-g rect{fill:var(--c);animation:haipa-p 1.5s ease-out infinite}@keyframes haipa-p{from{transform:none;opacity:.7}to{transform:scale(2);opacity:0}}@keyframes haipa-i{from{transform:scale(.4);opacity:0}}
.haipa-k img{display:block;width:100%}.haipa-k img+img{position:absolute;inset:0}.haipa-k{position:absolute;left:50%;top:50%;width:13.75%;translate:-50% -50%;pointer-events:none;animation:haipa-k .45s cubic-bezier(.3,1.3,.5,1) both}@keyframes haipa-k{from{transform:perspective(200px) rotateX(90deg)}}
.haipa-d{position:absolute;width:6.25%;height:6.25%;z-index:2;pointer-events:none;animation:fade .2s both}.haipa-d::before{content:"";position:absolute;inset:14%;border-radius:50%;border:2px dashed var(--c);background:color-mix(in srgb,var(--c) 20%,transparent)}
.haipa-a{position:absolute;width:6.25%;height:6.25%;z-index:4;pointer-events:none;animation:fade .2s both}.haipa-a svg{position:absolute;inset:2%;width:96%;height:96%;background:#fff;border-radius:50%;box-shadow:0 0 0 2px var(--c)}
.haipa-msg{flex:none;height:62px;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:0 8px}.haipa-s{min-width:0}.haipa-s.go>*{animation:haipa-n .25s ease-out both}@keyframes haipa-n{from{opacity:0;transform:translateY(6px)}}.haipa-s b{display:block;font-size:27px;line-height:1.3;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.haipa-s.l b{font-size:21px}.haipa-s span{display:block;font-size:13.5px;line-height:1.35;font-weight:700;color:var(--sub);word-break:keep-all;overflow-wrap:anywhere}
.haipa-o{flex:none;width:58px;height:58px;border-radius:50%;display:grid;place-items:center;background:conic-gradient(#ea7751 var(--p,0%),#fff 0)}.haipa-o span{width:46px;height:46px;border-radius:50%;background:#e4ebf0;display:grid;place-content:center;text-align:center;font-size:20px;font-weight:800;line-height:1}.haipa-o small{display:block;font-size:12px;font-weight:700;color:var(--sub);line-height:1.1}
.haipa-c,.haipa-r{flex:none;display:flex;gap:7px;height:56px;margin:0}.haipa-r{margin-top:8px}.haipa-c button.k{flex:1;border-radius:18px;background:#fff;box-shadow:var(--sh);display:grid;place-items:center;transition:background .15s,box-shadow .15s}.haipa-c button.k img{width:62px;margin:-8px}.haipa-c button.k.on{box-shadow:inset 0 0 0 3px #2f3640,var(--sh)}.haipa-c button.k:active{background:#dbe4ec}
.haipa-c .btn{flex:1.35;min-height:0;padding:4px;font-size:13px;line-height:1.3;font-weight:800;border-radius:18px;word-break:keep-all}.haipa-c .btn:only-child{font-size:16px}.haipa-r .btn{flex:1;min-height:0;padding:4px;font-size:16px;font-weight:800;border-radius:18px;word-break:keep-all;line-height:1.25}.haipa-r .st{flex:0 0 54px;font-size:24px}.haipa-r output{flex:0 0 58px;display:grid;place-items:center;font-size:21px;font-weight:800}
@media(max-height:700px){.haipa-msg{height:54px}.haipa-s b{font-size:23px}.haipa-s.l b{font-size:19px}.haipa-s span{font-size:12.5px}.haipa-o{width:50px;height:50px}.haipa-o span{width:40px;height:40px;font-size:17px}.haipa-c,.haipa-r{height:48px}.haipa-c button.k img{width:54px}.haipa-r{margin-top:6px}.haipa-p{height:44px}.haipa-top.many{gap:5px}.haipa-top.many .haipa-p{height:38px}}
.haipa-num{position:absolute;left:8px;right:8px;bottom:8px;z-index:9;background:#fff;border-radius:24px;box-shadow:0 10px 34px #3f547355;padding:12px;display:grid;gap:9px;animation:haipa-u .22s cubic-bezier(.2,.8,.3,1) both}.haipa-num.out{transition:transform .18s,opacity .18s;transform:translateY(24px);opacity:0;pointer-events:none}@keyframes haipa-u{from{transform:translateY(30px);opacity:0}}
.haipa-num b{display:flex;align-items:center;gap:8px;font-size:18px;font-weight:800}.haipa-num b i{width:30px;height:30px;border-radius:50%;background:var(--c);display:grid;place-items:center}.haipa-num b i svg{width:20px}.haipa-num small{margin-left:auto;font-size:13px;font-weight:700;color:var(--sub)}
.haipa-num div{display:grid;grid-template-columns:repeat(7,1fr);gap:6px}.haipa-num div button{height:40px;border-radius:13px;background:#e9f0f6;font-size:18px;font-weight:800;transition:background .12s,color .12s}.haipa-num div button:active{background:#d4e0ea}.haipa-num div .on{background:var(--c)!important;color:#fff}.haipa-num div button:disabled{opacity:.28}
.haipa-num p{display:flex;gap:8px;margin:0}.haipa-num p .btn{flex:1;min-height:48px;padding:4px;font-size:17px;font-weight:800}.haipa-num p .btn:last-child{flex:2}
@media(min-width:760px){.haipa-num div{grid-template-columns:repeat(10,1fr)}.haipa-num div button{height:52px;font-size:21px}}@media(orientation:landscape) and (min-width:1000px) and (min-height:600px){.haipa-num{left:auto;right:12px;width:380px;bottom:max(12px,50% - 270px)}.haipa-num div{grid-template-columns:repeat(5,1fr)}}
.haipa-c .haipa-me{flex:1;min-width:0;background:var(--c)!important;color:#fff!important;font-size:17px;display:flex;align-items:center;justify-content:center;gap:5px}.haipa-me svg{width:24px;flex:none}.haipa-c:has(.haipa-me:nth-child(5)) .haipa-me svg{display:none}.haipa-me:disabled{opacity:.35}
.haipa-t{stroke-linecap:round;opacity:.36;fill:none}`;

/* CPUの気づき方（1よわい 2ふつう 3つよい）：[最初に思いつく秒, 1手ごとに足す秒, ばらつき, 最短より何手多いか, 数えまちがい, あとで縮める率, 縮めた時の余り] */
const MIND=[0,[26,8,34,r=>1+r(3),.2,.25,r=>r(3)],[16,5,24,r=>r(3),.12,.4,r=>r(2)],[7,2.5,16,r=>r(2),0,.85,()=>0]];
/* 勝ちに必要なチップ：2人8・3人6・4人5。5人からは、17枚が全部なくなるまで（本家の説明書どおり） */
const NEED=n=>n==2?8:n==3?6:n==4?5:99;

SEA.add({id:'haipa',name:'ハーイパーロボット',kind:'board',icon:'fish',color:'var(--teal)',people:'1〜8人',min:1,max:8,total:1,local:true,
rules:['魚は動きだすと、壁・岩・ほかの魚に当たるまで止まれない。','盤の真ん中が今回のお題。色が動かす魚、絵柄が行き先（例：オレンジの星なら、サカナをオレンジの星へ）。その印にぴったり止める。通りすぎはだめ。うず潮は、どの魚でもよい。','ほかの魚を先に動かして、壁の代わりに使ってもよい（その分も手数に入る）。魚は元の場所に戻らず、次の問題はそのまま続く。','ひとりで：最短と同じ手数なら5点。1手多いごとに1点減る。全5問。','勝負：何手でできるか宣言する。あとから減らせるが、増やせない。最初の宣言から60秒で締切。もう言わない人は「締切でいい」。押した人には「締切OK」の札（4人からは緑の✓）が付き、全員が押せばすぐ締切。','少ない人から（同じ数なら先に言った人から）動かす。言った手数までに着けばチップ1枚。使い切ったら失敗で、次の人へ。だれもできなければ、魚を戻して別の印へ。','先に集めた人の勝ち。2人なら8枚、3人は6枚、4人は5枚。5人からは、17枚が全部なくなった時に多い人の勝ち。','始める前の設定で「AIの最短手」を見せる方にすると、宣言した人の挑戦が全部終わったあとに、最短の動かし方が流れる。次の問題は、最短手で動いたあとの場所から始まる。だれかが最短で成功した時は流れない。'],
options:[{key:'len',label:'終わり方（2人からの勝負）',choices:[[0,'チップを集める'],[5,'全5問']],def:0},{key:'ans',label:'AIの最短手',choices:[[0,'出さない'],[1,'あとで見せる']],def:0}],
make:{makeSea,explore,answers,chipsOf}, // 検算用
async start(ctx){
 const {el,rnd,opts}=ctx,n=ctx.n,me=ctx.me,vs=n>1,P=ctx.players().map(p=>({...p,color:PC[p.i%8],score:0})),Q=5,race=vs&&opts.len!=5,need=NEED(n),all17=race&&n>4,last=()=>!race?q>=Q:all17?used.length>=17:P.some(p=>p.score>=need),log=[],order=[...P.slice(me),...P.slice(0,me)];
 ctx.root.append(el(`<style id="css-haipa">${CSS}</style>`));
 const top=el(`<div class="haipa-top ${n>3?'many':''}" style="grid-template-columns:repeat(${n>4?4:n},minmax(0,1fr))"></div>`),msg=el('<div class="haipa-msg lite"><div class="haipa-s" aria-live="polite"></div><div class="haipa-o"><span></span></div></div>'),wrap=el('<div class="haipa-w"><div class="haipa-b"></div></div>'),chips=el('<div class="haipa-c"></div>'),btns=el('<div class="haipa-r"></div>'),sayE=msg.firstChild,ring=msg.lastChild;
 ctx.root.append(top,wrap,msg,chips,btns);const bd=wrap.firstChild;
 let cmax=60,said='',sea,pos=[],start=[],q=0,sel=0,goal=null,hist=[],mode='wait',busy=false,queued=null,onMove=null,S=0,els=[],svg,bids=[],clock='',perfect=0,mvs=[],used=[],voted=new Set,fresh=-1,act=null,runner=null;
 // 右の丸：時間がある時は残り秒、ひとりの時は使った手数、ほかは何問目か
 const tag=()=>{const s=clock?parseInt(clock.slice(2)):0;ring.style.setProperty('--p',clock?s/cmax*100+'%':'0%');ring.firstChild.innerHTML=clock?`${s}<small>秒</small>`:!vs?`${hist.length}<small>手</small>`:all17?`${17-P.reduce((a,p)=>a+p.score,0)}<small>残り</small>`:`${q}<small>問目</small>`},
  say=(t,s='')=>{tag();if(said==t+s)return;said=t+s;sayE.className='haipa-s'+(t.length>8?' l':'');sayE.innerHTML=`<b>${t}</b><span>${s}</span>`;void sayE.offsetWidth;sayE.classList.add('go')},clear=()=>{hist=[];mvs=[]};
 const head=()=>{tag();top.innerHTML=vs?order.map(p=>{const b=bids.find(z=>z.i==p.i);return`<div class="haipa-p ${p==runner?'on':voted.has(p.i)?'ok':''}" style="--c:${p.color}"><i>${SEA.icon(p.icon,'#fff')}</i><div><b>${p.name}</b><small>${p.score}${race&&!all17?'/'+need:''}枚</small></div>${b?`<u>${b.n}手</u>`:''}${voted.has(p.i)?`<em class="${fresh==p.i?'new':''}">締切OK</em>`:''}</div>`}).join(''):`<div class="haipa-1">第${q}問<span>${Array.from({length:Q},(_,i)=>`<i class="${i<q-1?'on':i==q-1?'now':''}"></i>`).join('')}</span>${P[0].score}点</div>`};
 const setBtns=a=>{btns.innerHTML='';a.forEach(b=>{const e=b.out!=null?el(`<output>${b.out}</output>`):el(`<button class="btn ${b.sub?'sub':''} ${b.c||''}" ${b.dis?'disabled':''} ${b.a?`aria-label="${b.a}"`:''}>${b.t}</button>`);if(b.f)e.onclick=b.f;btns.append(e)})};
 const xy=c=>`translate(${(c&15)*100}%,${(c>>4)*100}%)`,box=c=>`left:${(c&15)*6.25}%;top:${(c>>4)*6.25}%`;
 function layout(){S=Math.floor(Math.min((wrap.clientWidth+22)/17.9,wrap.clientHeight/17.75/KY)*16);bd.style.width=S+'px';bd.style.height=S*KY+'px'}
 function drawSea(){const im=(n,x,y,w,o='')=>`<image href="${IMG(n)}" x="${x*10-w*5}" y="${y*10*KY-w*5}" width="${w*10}" height="${w*10}" ${o}/>`;let h='',v='';
  // 横の壁→縦の壁の順に重ねる。印は床の上、壁の下
  for(let c=0;c<256;c++){const x=c&15,y=c>>4;if(sea.w[c]&4&&c<240&&!rock(c)&&!rock(c+16))h+=im('wh',x+.5,y+1,2,`data-w="h ${c}"`);if(sea.w[c]&2&&x<15&&!rock(c)&&!rock(c+1))v+=im('wv',x+1,y+.5,2,`data-w="v ${c}"`)}
  const pr=sea.goals.map((g,k)=>im('c'+(sea.gf[k]<0?4:sea.gf[k])+sea.gs[k],(g&15)+.5,(g>>4)+.5-.02,1.16,`data-g="${g} ${sea.gf[k]} ${sea.gs[k]}" opacity="${sea.gf[k]==3?.85:.74}"`)).join('');
  bd.innerHTML=`<svg viewBox="0 0 160 ${160*KY}">${im('bd',8,8,18.2)}${pr}<g data-goal></g><g data-t></g>${h}${v}</svg>`;
  svg=bd.querySelector('[data-t]');els=FISH.map((f,i)=>{const e=el(`<div class="haipa-f" style="--c:${f.c};transform:${xy(pos[i])}"><img src="${IMG('f'+i)}" alt=""></div>`);bd.append(e);return e})}
 /* 通った道を薄く残す。今すべっている1本は、コマに合わせて伸びる */
 function trail(ms){if(ctx.auto)return;const p=c=>`${(c&15)*10+5} ${((c>>4)*10+5)*KY}`;svg.innerHTML=mvs.map(([f],i)=>`<path class="haipa-t" d="M${p(hist[i][f])}L${p((hist[i+1]||pos)[f])}" stroke="${FISH[f].c}" stroke-width="2.4"/><circle cx="${p(hist[i][f]).split(' ')[0]}" cy="${p(hist[i][f]).split(' ')[1]}" r="1.8" fill="${FISH[f].c}" opacity=".5"/>`).join('');
  const l=svg.querySelector('path:last-of-type');if(ms&&l&&l.animate){const n=l.getTotalLength();l.style.strokeDasharray=n;l.animate([{strokeDashoffset:n},{strokeDashoffset:0}],{duration:ms,easing:'cubic-bezier(.35,.1,.35,1)'})}}
 function hints(){bd.querySelectorAll('.haipa-d,.haipa-a').forEach(e=>e.remove());els.forEach((e,i)=>e.classList.toggle('on',i==sel&&mode=='move'));chips.querySelectorAll('.k').forEach((e,i)=>e.classList.toggle('on',i==sel&&mode=='move'));
  if(ctx.auto||busy||mode!='move')return;for(let d=0;d<4;d++){const b=slide(sea,pos,sel,d),a=pos[sel];if(b==a)continue;bd.append(el(`<div class="haipa-d" style="--c:${FISH[sel].c};${box(b)}"></div>`));
   bd.append(el(`<div class="haipa-a" style="--c:${FISH[sel].c};${box(a+DR[d]*16+DC[d])}"><svg viewBox="0 0 20 20" style="rotate:${d*90}deg"><path d="M10 6L14 12.5H6Z" fill="${FISH[sel].c}" stroke="${FISH[sel].c}" stroke-width="1.5" stroke-linejoin="round"/></svg></div>`))}}
 const pickF=i=>{if(mode!='move')return;sel=i;ctx.sfx('select');hints()};
 // 魚のボタンは、自分が動かす番だけ出す（fish）。待つ間は、押す意味のある物だけにする
 function chipRow(extra,fish){chips.innerHTML='';if(fish)FISH.forEach((f,i)=>{const e=el(`<button class="k" aria-label="${f.n}を選ぶ"><img src="${IMG('f'+i)}" alt="" draggable="false"></button>`);e.onclick=()=>pickF(i);chips.append(e)});if(extra){const e=el(`<button class="btn sub">${extra.t}</button>`);e.onclick=extra.f;chips.append(e)}hints()}
 function showGoal(){bd.querySelectorAll('.haipa-g,.haipa-k').forEach(e=>e.remove());if(goal){const k=goal.f<0?4:goal.f,x=(goal.g&15)*10+5,y=((goal.g>>4)*10+5)*KY;bd.querySelector('[data-goal]').innerHTML=`<g class="haipa-g" style="--c:${FISH[goal.f].c}"><rect x="${x-5}" y="${y-4.85}" width="10" height="9.7" rx="2.6"/><image href="${IMG('c'+k+goal.s)}" x="${x-6.5}" y="${y-6.7}" width="13" height="13"/></g>`;bd.append(el(`<span class="haipa-k"><img src="${IMG('k'+k)}" alt="今回は${FISH[goal.f].cn||''}の${SIGN[goal.s]}"><img src="${IMG('q'+goal.s)}" alt=""></span>`))}}
 /* 送られてきた手順を確かめながら並べる。印に着くまでの手だけを認める */
 const walk=v=>{if(!Array.isArray(v))return null;const p=start.slice(),h=[];for(const m of v){if(h.length&&who(goal.f).some(f=>p[f]==goal.g)||!okMove(m,p))return null;h.push(p.slice());p[m[0]]=slide(sea,p,m[0],m[1])}return who(goal.f).some(f=>p[f]==goal.g)?{p,h}:null},
  okMove=(m,p)=>Array.isArray(m)&&[0,1,2,3].includes(m[0])&&[0,1,2,3].includes(m[1])&&slide(sea,p,m[0],m[1])!=p[m[0]];
 /* 1手すべらせる。長さに合わせて0.15〜0.35秒 */
 async function go(f,d){const a=pos[f],b=slide(sea,pos,f,d);sel=f;
  if(a==b){if(!ctx.auto)els[f].firstChild.animate([{transform:'none'},{transform:`translate(${DC[d]*12}%,${DR[d]*12}%)`},{transform:'none'}],{duration:150});hints();return false}
  busy=true;hist.push(pos.slice());mvs.push([f,d]);pos[f]=b;head();hints();const len=Math.abs((a>>4)-(b>>4))+Math.abs((a&15)-(b&15)),ms=150+200*(len-1)/14;
  if(!ctx.auto){ctx.sfx('play');els[f].style.transition=`transform ${ms}ms cubic-bezier(.35,.1,.35,1)`;els[f].style.transform=xy(b);trail(ms);els[f].firstChild.animate([{transform:'none'},{transform:`translate(${DC[d]*9}%,${DR[d]*9}%) scale(${DC[d]?.9:1.06},${DC[d]?1.06:.9})`},{transform:'none'}],{duration:190,delay:ms-30,easing:'ease-out'})}
  await ctx.wait(ms);busy=false;return true}
 function setPos(p){pos=p.slice();els.forEach((e,i)=>{e.style.transition='transform .2s ease-out';e.style.transform=xy(pos[i])});trail();head();hints()}
 const arrived=()=>who(goal.f).some(f=>pos[f]==goal.g);
 async function user(d,f=sel){if(mode!='move')return;if(busy||vs&&!act){queued=[d,f];return}queued=null;
  // 勝負の実演は、1手ずつ全員に送ってから動かす
  if(vs){if(slide(sea,pos,f,d)==pos[f])return void go(f,d);const a=act;act=null;return a([f,d])}
  const ok=await go(f,d);if(ctx.dead||mode!='move')return;if(ok&&onMove)onMove();if(mode=='move'){hints();if(queued){const [a,b]=queued;user(a,b)}}else queued=null}
 /* 指：なぞると、離す前に動きだす。押すと、魚を選ぶか、矢印・行き先へ動く */
 let sw=null;const pt=e=>{const r=bd.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]},ctr=c=>[((c&15)+.5)*S/16,((c>>4)+.5)*S/16*KY];
 const nearF=(x,y,lim)=>{let b=-1,m=lim;pos.forEach((c,i)=>{const [a,z]=ctr(c),d=Math.hypot(a-x,z-y);if(d<m){m=d;b=i}});return[b,m]};
 ctx.on(bd,'pointerdown',e=>{if(e.button||mode!='move'||sw)return;e.preventDefault();const [x,y]=pt(e);sw={id:e.pointerId,x,y,f:nearF(x,y,S/16*1.15)[0]}});
 ctx.on(window,'pointermove',e=>{if(!sw||e.pointerId!=sw.id||sw.done)return;const [x,y]=pt(e),dx=x-sw.x,dy=y-sw.y;if(Math.max(Math.abs(dx),Math.abs(dy))<20)return;sw.done=true;const d=Math.abs(dx)>Math.abs(dy)?(dx>0?1:3):(dy>0?2:0);user(d,sw.f>=0?sw.f:sel)});
 ctx.on(window,'pointerup',e=>{if(!sw||e.pointerId!=sw.id)return;const s=sw;sw=null;if(s.done||busy||mode!='move')return;const u=S/16;let bf=nearF(s.x,s.y,u*1.4),bm=99,bdv=-1;
  for(let d=0;d<4;d++){const b=slide(sea,pos,sel,d);if(b==pos[sel])continue;for(const c of [b,pos[sel]+DR[d]*16+DC[d]]){const [a,z]=ctr(c),m=Math.hypot(a-s.x,z-s.y);if(m<Math.min(bm,u*1.5)){bm=m;bdv=d}}}
  if(bdv>=0&&(bf[0]<0||bm<bf[1]))user(bdv);else if(bf[0]>=0)pickF(bf[0])});
 ctx.on(window,'pointercancel',e=>{if(sw&&e.pointerId==sw.id)sw=null});ctx.on(window,'resize',layout);
 const KEY={ArrowUp:0,ArrowRight:1,ArrowDown:2,ArrowLeft:3};ctx.on(window,'keydown',e=>{if(e.key in KEY&&mode=='move'){e.preventDefault();user(KEY[e.key])}});

 const undo=()=>{if(busy||!hist.length||mode!='move')return;ctx.sfx('select');mvs.pop();setPos(hist.pop())},reset=()=>{if(busy||!hist.length||mode!='move')return;ctx.sfx('select');clear();setPos(start)};
 const until=(f)=>new Promise(f);
 // 問題のあと。設定で「最短手を見せる」にした時だけ、全員の挑戦が終わってから流し、次の問題はその動きのあとの並びから始める
 async function after(end,best){let p=end,again=null,stop=false,run=null;const show=!ctx.auto&&!ctx.ff,next=()=>last()?'結果を見る':'次の問題へ';
  if(opts.ans&&best){p=start.slice();for(const [f,d] of best)p[f]=slide(sea,p,f,d);
   const t=`最短は${best.length}手`,play=async()=>{runner=null;clear();setPos(start);say(t,'AIの動かし方です');await ctx.wait(700);
    for(const [f,d] of best){if(ctx.dead||stop)return;await go(f,d);await ctx.wait(300)}if(!ctx.dead&&!stop)say(t,last()?'これで全部の問題が終わりです':'次は、この場所から始まります')};
   if(show){setBtns([]);chipRow();await ctx.wait(1700);if(ctx.dead)return;await play();if(ctx.dead)return;again=play}}
  // 「もう一回見る」は自分の画面だけで流す。流している間はボタンを出さない
  const bar=b=>{const f=()=>{if(run||stop)return;setBtns([]);run=again().then(()=>{run=null;if(!ctx.dead&&!stop)f0()})},f0=()=>setBtns([...(again?[{t:'もう一回見る',sub:true,f}]:[]),b()]);f0();return()=>{if(!run)f0()}};
  if(!(ctx.net&&vs)){if(show){chipRow();await until(r=>bar(()=>({t:next(),f:()=>r(0)})));if(!ctx.dead)ctx.sfx('select')}}
  else if(!(opts.ans&&best)){if(show)await ctx.wait(2000)}
  else{// 部屋：全員が「次の問題へ」を押したら、そろって進む。60秒たっても押さない人がいれば先へ進む
   const ok=new Set,t0=Date.now();let sent=false,fin=false;chipRow();
   const send=()=>{if(!sent){sent=true;ctx.post({q,s:me,nx:1})}},draw=ctx.auto?()=>{}:bar(()=>sent?{t:`ほかの人待ち<wbr>（${ok.size}／${ctx.humans}人）`,dis:true}:{t:next(),f:()=>{ctx.sfx('select');send();draw()}});
   const boss=()=>{if(fin||ctx.dead)return;if(ctx.leader&&!ctx.ff&&(ok.size>=ctx.humans||Date.now()-t0>60000)){fin=true;return ctx.post({q,go:1})}ctx.later(boss,150)};
   if(ctx.auto)send();boss();
   for(;;){const v=await ctx.nextPost();if(ctx.dead)return;if(!v||v.q!==q)continue;if(v.go)break;if(v.nx){ok.add(v.s);if(v.s==me)sent=true;draw()}}
   fin=stop=true;if(run)await run;if(ctx.dead)return;setBtns([])}
  if(!ctx.dead)settle(p)}
 /* 次の問題が始まる並びにそろえる */
 const settle=p=>{clear();setPos(p)};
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
  mode='wait';goal=null;clear();bids=[];voted=new Set;clock='';act=null;queued=null;head();showGoal();hints();runner=null;say('考え中…','次の問題を作っています');setBtns([]);chipRow();
  const got=await ctx.once(pose);if(ctx.dead)return;const {k:k0,ans}=got;start=got.start.slice();if(got.reset)used=[];
  if(got.moved.length){setPos(start);got.moved.forEach(f=>log.push({moved:f}));await ctx.toast(`出せる問題がないので、${[...new Set(got.moved)].map(f=>FISH[f].n).join('と')}を置き直した`,1300);if(ctx.dead)return}
  const opt=ans.findIndex(Boolean),best=ans[opt];used.push(k0);
  goal={f:sea.gf[k0],g:sea.goals[k0],s:sea.gs[k0]};sel=Math.max(0,goal.f);const rec={start:start.slice(),f:goal.f,g:goal.g,opt,best};log.push(rec);showGoal();head();const F=FISH[goal.f].n,SG=SIGN[goal.s],CS=goal.f<0?SG:FISH[goal.f].cn+'の'+SG,task=goal.f<0?'どれか1匹を、うず潮へ':`${F}を、${CS}へ`;
  say(goal.f<0?'どれでもうず潮へ':`${F}を${SG}へ`,vs?`${CS}に、ぴったり止めます`:'矢印を押して、少ない手数で止めよう');await ctx.toast(`第${q}問${q==1&&race?`<br><small>${all17?'17枚がなくなるまで':`先に${need}枚で勝ち`}</small>`:''}`,q==1&&race?1300:700);if(ctx.dead)return;
  if(!vs){
   const v=await ctx.decide(0,()=>new Promise(r=>{mode='move';chipRow(null,true);onMove=()=>{if(arrived()){mode='wait';r(mvs)}};
    setBtns([{t:'1手戻す',sub:true,f:undo},{t:'最初に戻す',sub:true,f:reset},{t:'あきらめる',sub:true,f:()=>{if(!busy&&mode=='move'){mode='wait';r(null)}}}])}),()=>best);
   if(ctx.dead)return;onMove=null;mode='wait';chipRow();const w=walk(v);if(ctx.auto&&!w)throw Error('haipa: 答えが違う');
   if(w){hist=w.h;mvs=v;setPos(w.p);const k=v.length,g=Math.max(1,5-(k-opt));if(k<opt)throw Error('haipa: 最短より短い');P[0].score+=g;if(k==opt)perfect++;ctx.sfx('good');head();say('ゴール！',`${k}手。${opts.ans&&k==opt?'最短です！':''}+${g}点`);await after(w.p,k>opt&&best);if(ctx.dead)return}
   else{setBtns([]);say('ざんねん','この問題は0点です');await after(start,best);if(ctx.dead)return}
  }else{
   /* 宣言：早い者勝ち。届いた順がそのまま「先に言った順」になる。
      CPUがいつ何手と言うかは進行の乱数で先に決めるので、親が替わっても同じ予定を引き継げる */
   const plan=[],r3=x=>rnd(x);
   P.forEach((p,i)=>{const [b,s,w,over,miss,re,rest]=MIND[ctx.lvOf(i)],t=b+opt*s+ctx.random()*w,d=opt+over(r3),route=n=>{let e=Math.min(n,ans.length-1);while(!ans[e])e--;return ans[e]};
    if(opt>3&&ctx.random()<miss)plan.push({i,t,n:opt-1,mv:best.slice(0,-1)});// 数えまちがい
    else{plan.push({i,t,n:d,mv:route(d)});if(d>opt&&ctx.random()<re){const e=opt+rest(r3);if(e<d)plan.push({i,t:t+8+ctx.random()*20,n:e,mv:route(e)})}}});
   plan.sort((a,b)=>a.t-b.t||a.i-b.i);
   let T=0,dead=null,open=true,num=6,seq=0,ended=false,sent=false,l=performance.now(),w0=Date.now();const t00=w0,mine=()=>bids.find(z=>z.i==me);
   const panel=()=>{if(ctx.auto||!open)return;if(ctx.local)return setBtns([{t:'締め切る',sub:true,f:()=>{if(open)P.forEach(p=>{if(ctx.mine(p.i)&&!voted.has(p.i))ctx.post({q,s:p.i,ok:1})})}}]);const m=mine();if(m&&num>=m.n)num=Math.max(1,m.n-1);setBtns([{t:'−',sub:true,c:'st',a:'減らす',dis:num<=1,f:()=>{num--;ctx.sfx('select');panel()}},{out:num+'手'},{t:'＋',sub:true,c:'st',a:'増やす',dis:num>=(m?m.n-1:20),f:()=>{num++;ctx.sfx('select');panel()}},{t:num+(m?'手に下げる':'手でできる！'),dis:sent||m&&num>=m.n,f:()=>{sent=true;ctx.post({q,s:me,n:num});panel()}}])};
   // 1台を囲む時：名前を押す→数字を選ぶ→OK。だれかが入れている間は、ほかの人の名前は隠れる
   let np=null;const shut=()=>{if(!np)return;const e=np;np=null;e.classList.add('out');setTimeout(()=>e.remove(),ctx.auto?0:200)};
   const pad=p=>{const old=bids.find(z=>z.i==p.i),mx=old?old.n-1:20;let v=0;np=el(`<div class="haipa-num" style="--c:${p.color}"><b><i>${SEA.icon(p.icon,'#fff')}</i>${p.name}：何手でいける？${old?`<small>いまは${old.n}手</small>`:''}</b><div>${Array.from({length:20},(_,i)=>`<button data-n="${i+1}" ${i<mx?'':'disabled'}>${i+1}</button>`).join('')}</div><p><button class="btn sub">やめる</button><button class="btn" disabled>数字を選ぶ</button></p></div>`);
    const [no,ok]=np.querySelectorAll('p button');np.querySelector('div').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;v=+b.dataset.n;np.querySelectorAll('[data-n]').forEach(z=>z.classList.toggle('on',z==b));ok.disabled=false;ok.textContent=v+'手でOK';ctx.sfx('select')};
    no.onclick=()=>{ctx.sfx('select');shut()};ok.onclick=()=>{if(!open||!v)return;const n=v;shut();ctx.post({q,s:p.i,n})};ctx.root.append(np)};
   const closer=()=>{if(ctx.local){chips.innerHTML='';P.forEach(p=>{if(!ctx.mine(p.i))return;const e=el(`<button class="btn haipa-me" style="--c:${p.color}">${SEA.icon(p.icon,'#fff')}${p.name}</button>`);e.onclick=()=>{if(open){ctx.sfx('select');pad(p)}};chips.append(e)});return}const v=voted.has(me);chipRow({t:v?`ほかの人待ち（${voted.size}／${ctx.humans}人）`:ctx.humans>1?'締切で<wbr>いい':'待たずに<wbr>締切',f:()=>{if(open&&!voted.has(me))ctx.post({q,s:me,ok:1})}});if(v)chips.lastChild.disabled=true};
   // 親の仕事：CPUの宣言と締切を、時間が来たら出す。人が全員「締切でいい」なら、残りのCPUの分をまとめて出して締める
   const boss=()=>{if(ctx.ff||ended)return;
    if(ctx.auto){const top=plan[0].t+60;for(const b of plan)if(!b.done&&b.t<=top&&(ctx.mine(b.i)||ctx.isCpu(b.i)&&ctx.leader)){b.done=true;ctx.post({q,s:b.i,n:b.n})}
     if(ctx.leader&&(!plan.some(b=>b.t<=top&&!bids.some(z=>z.i==b.i))||Date.now()-t00>2500)){ended=true;ctx.post({q,end:1})}return}
    if(!ctx.leader)return;const rush=P.every((p,i)=>ctx.isCpu(i)||voted.has(i)),ps=plan.filter(b=>ctx.isCpu(b.i)),lim=dead??(rush&&ps.length?ps[0].t+60:Infinity);
    for(const b of ps)if(!b.done&&b.t<=lim&&(rush||b.t<=T)){b.done=true;const o=bids.find(z=>z.i==b.i);if(!o||o.n>b.n)ctx.post({q,s:b.i,n:b.n})}
    if(rush||dead!=null&&T>=dead){ended=true;ctx.post({q,end:1})}};
   const tick=()=>{if(!open)return;const n=performance.now(),d=Date.now();if(ctx.net)T+=Math.max(0,d-w0)/1000;else if(!document.querySelector('.veil'))T+=Math.min(n-l,500)/1000;l=n;w0=d;
    if(dead!=null){clock=`残り${Math.max(0,Math.ceil(dead-T))}秒`;tag()}boss();ctx.later(tick,150)};
   closer();panel();cmax=60;say('何手でいける？',ctx.local?'わかった人は、自分の名前を押す':`${task}止めよう`);tick();
   for(;;){const v=await ctx.nextPost();if(ctx.dead)return;if(!v||v.q!==q)continue;// 前の問題の遅れて届いた分は捨てる
    if(v.end)break;const p=P[v.s];if(!p)continue;
    if(v.ok){if(voted.has(v.s))continue;voted.add(v.s);if(voted.has(me))closer();fresh=v.s;head();fresh=-1;ctx.sfx('select');continue}
    if(v.s==me)sent=false;const old=bids.find(z=>z.i==v.s);if(!Number.isInteger(v.n)||v.n<1||v.n>20||old&&old.n<=v.n){if(v.s==me||ctx.local)panel();continue}
    bids=bids.filter(z=>z!=old);bids.push({i:v.s,n:v.n,t:seq++});
    if(dead==null){const s=memo();dead=T+(s?Math.max(0,60-(Date.now()-s)/1000):60);if(!s&&!ctx.ff)memo(Date.now());clock=`残り${Math.ceil(dead-T)}秒`}
    head();if(v.s==me||ctx.local)panel();if(ctx.local)closer();ctx.sfx('turn');say(`「${v.n}手！」`,`${p.name}が宣言。もっと少なくできる？`)}
   open=false;shut();ctx.sfx('bell');voted=new Set;mode='wait';hints();setBtns([]);chipRow();clock='';head();let won=null;if(!bids.length)say('宣言なし','だれも言いませんでした');
   for(const b of bids.slice().sort((x,y)=>x.n-y.n||x.t-y.t)){const p=P[b.i],mineNow=ctx.mine(b.i)&&!ctx.auto;clear();runner=p;cmax=45;setPos(start);head();say(`${p.name}の挑戦`,`${b.n}手までに、${task}`);await ctx.toast(p.me?`あなたの番<br>${b.n}手でゴールへ`:`${p.name}：${b.n}手`,1100);if(ctx.dead)return;
    let ok=null,back=true,run=true,late=false,rang=false,r=45,l=performance.now(),w=Date.now();const e=plan.find(z=>z.i==b.i&&z.n==b.n),route=e?e.mv:b.n>=opt?best:best.slice(0,b.n);queued=null;
    const line=()=>say(`あと${b.n-hist.length}手！`,mineNow?'矢印か、止まる場所を押して動かす':`${p.name}が動かしています`);
    const tk=()=>{if(!run)return;const n=performance.now(),d=Date.now();if(ctx.net)r-=Math.max(0,d-w)/1000;else if(!document.querySelector('.veil'))r-=Math.min(n-l,500)/1000;l=n;w=d;clock=`残り${Math.max(0,Math.ceil(r))}秒`;tag();if(r<=0&&!rang){rang=true;ctx.sfx('bell')}
     if(r<=0&&mineNow){late=true;if(act){const a=act;act=null;a('x')}}ctx.later(tk,150)};if(!ctx.auto&&(mineNow||!p.cpu))tk();
    const bt=()=>setBtns([{t:back?'1手戻す<wbr>（1回だけ）':'もう戻せない',sub:true,dis:!back||!hist.length,f:()=>{if(act&&hist.length&&back){const a=act;act=null;a('u')}}},{t:'あきらめる',sub:true,f:()=>{if(act){const a=act;act=null;a('x')}}}]);
    if(mineNow){sel=Math.max(0,goal.f);chipRow(null,true)}line();
    while(ok==null){
     const v=await ctx.decide(b.i,()=>new Promise(z=>{if(late)return z('x');act=z;mode='move';bt();hints();if(queued){const [d,f]=queued;queued=null;user(d,f)}}),
      async()=>{await ctx.wait(300);return mvs.every((m,k)=>route[k]&&m[0]==route[k][0]&&m[1]==route[k][1])&&route[hist.length]||'x'});
     if(ctx.dead)return;act=null;
     if(v==='u'&&back&&hist.length){back=false;ctx.sfx('select');mvs.pop();setPos(hist.pop());line();continue}
     if(!okMove(v,pos)){ok=false;break}
     await go(v[0],v[1]);if(ctx.dead)return;line();if(arrived())ok=true;else if(hist.length>=b.n)ok=false}
    run=false;act=null;queued=null;mode='wait';setBtns([]);chipRow();clock='';b.mv=mvs.slice();
    if(ok){won=p;p.score++;ctx.sfx('good');head();say('成功！',`${p.name}が${hist.length}手。${opts.ans&&hist.length==opt?'最短です！':''}チップ+1`);break}
    if(!rang)ctx.sfx('bad');say(rang?'時間切れ…':'届かなかった…',`${p.name}の挑戦は失敗`);await ctx.toast(rang?'時間切れ':'届かなかった',900);if(ctx.dead)return;settle(start)}
   if(!won&&!ctx.auto){say(bids.length?'全員失敗':'宣言なし',opts.ans?'最短の動かし方を見てみよう':'魚を戻して、別の印へ')}
   if(!won)used.pop();rec.bids=bids.map(b=>({...b}));rec.won=won?won.i:-1;const end=pos.slice();await after(end,!(won&&hist.length==opt)&&best);if(ctx.dead)return}
  if(ctx.dead)return;rec.end=pos.slice();if(last())break}
 const s=P.slice().sort((a,b)=>b.score-a.score),tops=s.filter(p=>p.score==s[0].score);
 ctx.result({title:!vs?'おつかれさま':tops.length>1?(tops.some(p=>p.me)?'同点で1位':'同点で引き分け'):s[0].me?'あなたの勝ち':`${s[0].name}の勝ち`,rows:s.map(p=>({seat:p.i,name:p.name,score:p.score+(vs?'枚':'／25点'),me:p.me,rank:s.findIndex(z=>z.score==p.score)+1})),note:vs?'':`最短どおりに解けたのは${perfect}問`});
}});
})();
