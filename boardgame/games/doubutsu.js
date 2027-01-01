/* どーうぶつしょうぎ：3×4マスの小さい将棋 */
(()=>{
/* 絵は Blender で描いた img/doubutsu。盤は 3.72×4.66 マスで、真上から14度かたむけてある */
const BW=3.72,BH=4.66,KY=.9703,IMG=n=>`img/doubutsu/${n}.webp?v=01011928`,U1=w=>w/BW*100+'cqw';
const CSS=`
.doubutsu-hand{--c:#ea7751;flex:none;height:62px;display:flex;align-items:center;gap:8px;background:#fff;border-radius:18px;box-shadow:var(--sh);padding:0 8px 0 12px;transition:background .25s,color .25s}.doubutsu-hand[data-s="1"]{--c:#2b93a3}
.doubutsu-hand>i{flex:none;width:32px;height:32px;border-radius:50%;background:var(--c);display:grid;place-items:center;transition:background .25s}.doubutsu-hand>i svg{width:23px;color:#fff}.doubutsu-hand>b{font-size:15px;font-weight:800;line-height:1.25;white-space:nowrap}.doubutsu-hand>b small{display:block;font-size:12px;font-weight:700;color:var(--sub);transition:color .25s}
.doubutsu-hand.on{background:var(--c);color:#fff}.doubutsu-hand.on>i{background:#ffffff3d}.doubutsu-hand.on>b small{color:#fff}
.doubutsu-hand>div{margin-left:auto;display:flex;gap:4px}.doubutsu-h{all:unset;box-sizing:border-box;cursor:pointer;flex:none;width:52px;height:52px;border-radius:14px;position:relative;background:#e6eff4;transition:background .15s}.doubutsu-h img{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;transition:transform .16s}.doubutsu-hand.on .doubutsu-h{background:#ffffff47}.doubutsu-h.n{visibility:hidden}
.doubutsu-h.doubutsu-sel{background:#fff!important;box-shadow:0 0 0 3px #2f3640}.doubutsu-h.doubutsu-sel img{transform:translateY(-4px) scale(1.06)}.doubutsu-h u{position:absolute;right:-4px;bottom:-3px;background:#2f3640;color:#fff;font-weight:800;font-size:13px;line-height:20px;min-width:20px;text-align:center;border-radius:10px;text-decoration:none}
.doubutsu-say{flex:none;height:54px;display:grid;place-items:center;text-align:center;font-weight:800;font-size:18px;line-height:1.3}.doubutsu-say small{display:block;font-size:13px;font-weight:700;color:var(--sub);line-height:1.35}.doubutsu-say.ck{color:#c94a37}
.doubutsu-mid{flex:1;min-height:0;container-type:size;display:grid;place-items:center;margin:0 -6px 10px}.doubutsu-bd{position:relative;width:min(100cqw,${BW/BH*100}cqh);aspect-ratio:${BW}/${BH};container-type:inline-size;user-select:none;-webkit-user-select:none}.doubutsu-bd>img{position:absolute;inset:0;width:100%;height:100%;filter:drop-shadow(-5px 9px 9px #3f547340);pointer-events:none}
.doubutsu-sq{all:unset;box-sizing:border-box;cursor:pointer;position:absolute;width:${U1(1)};height:${U1(1)};margin:${U1(-.5)} 0 0 ${U1(-.5)};-webkit-tap-highlight-color:transparent}.doubutsu-sq img{position:absolute;left:50%;top:50%;width:var(--w);height:var(--w);margin:calc(var(--w)/-2) 0 0 calc(var(--w)/-2);pointer-events:none;-webkit-user-drag:none}
.doubutsu-sq .h{opacity:.5;transition:transform .16s,opacity .16s}.doubutsu-sq .o{transition:transform .16s}.doubutsu-sq.doubutsu-sel .o{transform:translateY(-8%) scale(1.07)}.doubutsu-sq.doubutsu-sel .h{transform:translate(-4%,5%) scale(1.08);opacity:.36}
.doubutsu-sq .g{animation:doubutsu-g 1.5s ease-in-out infinite}@keyframes doubutsu-g{50%{opacity:.62}}.doubutsu-sq.last::before,.doubutsu-sq.from::before{content:"";position:absolute;inset:4.5%;border-radius:15%;box-shadow:inset 0 0 0 3px #2f364066}.doubutsu-sq.from::before{box-shadow:none;border:2.5px dashed #2f364040}
.doubutsu-sq.cap::after{content:"";position:absolute;inset:1%;border-radius:20%;border:4px solid #2f3640;z-index:3;animation:doubutsu-g 1.5s ease-in-out infinite}.doubutsu-fly{position:fixed;z-index:60;pointer-events:none}
.doubutsu-sq:focus-visible,.doubutsu-h:focus-visible{outline:3px solid #2f3640;outline-offset:-2px;border-radius:14px}
@media(max-height:700px){.doubutsu-hand{height:54px}.doubutsu-h{width:46px;height:46px}.doubutsu-say{height:46px;font-size:16px}.doubutsu-mid{margin-bottom:6px}}
@media(min-width:760px) and (min-height:700px){#app:has(.doubutsu-bd){max-width:760px}}
@media(orientation:landscape) and (min-width:1000px) and (min-height:600px){#app:has(.doubutsu-bd){max-width:1120px}.stage:has(.doubutsu-bd){display:grid;grid-template-columns:minmax(0,1fr) 380px;grid-template-rows:1fr auto auto auto auto 1fr;column-gap:24px}.stage>.doubutsu-mid{grid-column:1;grid-row:1/-1}.stage>.doubutsu-hand{grid-column:2;grid-row:2;height:70px}.stage>.doubutsu-hand:not(.op){grid-row:4}.stage>.doubutsu-say{grid-column:2;grid-row:3;height:96px}.stage>.row{grid-column:2;grid-row:5}}
`;
/* ---- ルールと読み ---- 盤は 行*3+列、0が上。側0は上へ進む。駒 1王 2カメ 3エイ 4稚魚 5サメ、側1は+8 */
const DV={1:[[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]],2:[[-1,0],[0,-1],[0,1],[1,0]],3:[[-1,-1],[-1,1],[1,-1],[1,1]],4:[[-1,0]],5:[[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,0]]};
const M=[0,1].map(s=>[0,1,2,3,4,5].map(t=>Array.from({length:12},(_,q)=>(DV[t]||[]).map(([y,x])=>s?[-y,-x]:[y,x]).map(([y,x])=>[(q/3|0)+y,q%3+x]).filter(([y,x])=>y>=0&&y<4&&x>=0&&x<3).map(([y,x])=>y*3+x))));
let zs=20261228;const ZN=()=>{zs^=zs<<13;zs^=zs>>>17;zs^=zs<<5;return zs|0},Z=[0,1].map(()=>({b:Array.from({length:12},()=>Array.from({length:14},ZN)),h:[0,1].map(()=>Array.from({length:5},()=>[0,ZN(),ZN()])),t:ZN()}));
const init=()=>({b:[2+8,1+8,3+8,0,4+8,0,0,4,0,3,1,2],h:[[0,0,0,0,0],[0,0,0,0,0]],t:0});
const keyOf=g=>g.b.join()+'|'+g.h[0].join('')+g.h[1].join('')+g.t;
const hash=(g,z)=>{let h=g.t?z.t:0;g.b.forEach((p,i)=>{if(p)h^=z.b[i][p]});for(const s of [0,1])for(let t=2;t<5;t++)h^=z.h[s][t][g.h[s][t]];return h};
/* 手 = 元*16+先。元が12以上は持ち駒（12+種類） */
function gen(g){const s=g.t,o=[],b=g.b;for(let q=0;q<12;q++){const p=b[q];if(!p||p>>3!=s)continue;for(const d of M[s][p&7][q]){const c=b[d];if(!c||c>>3!=s)o.push(q*16+d)}}
 for(let t=2;t<5;t++)if(g.h[s][t])for(let q=0;q<12;q++)if(!b[q])o.push((12+t)*16+q);return o}
const hit=(b,q,s)=>{for(let t=1;t<6;t++)for(const x of M[1-s][t][q])if(b[x]==t+s*8)return true;return false}; // 側sの駒がqに利くか
/* 指す。返り値は戻すための情報。win: 王を取った1 / 入って勝ち2 */
function make(g,m){const f=m>>4,d=m&15,s=g.t,b=g.b,u={m,c:b[d],p:0,win:0};
 if(f>11){g.h[s][f-12]--;b[d]=f-12+s*8}
 else{const p=u.p=b[f];b[f]=0;let t=p&7;if(t==4&&(d/3|0)==(s?3:0))t=5;b[d]=t+s*8;if(u.c){const k=u.c&7;if(k==1)u.win=1;else g.h[s][k==5?4:k]++}
  if(t==1&&!u.win&&(d/3|0)==(s?3:0)&&!hit(b,d,1-s))u.win=2}
 g.t=1-s;return u}
function undo(g,u){const f=u.m>>4,d=u.m&15,s=g.t=1-g.t;if(f>11){g.b[d]=0;g.h[s][f-12]++}else{g.b[f]=u.p;g.b[d]=u.c;const k=u.c&7;if(k>1)g.h[s][k==5?4:k]--}}
const inCheck=(g,s)=>hit(g.b,g.b.indexOf(1+s*8),1-s);
const V=[0,0,50,45,15,70],HV=[0,0,60,55,22];
function evalu(g){let v=0;const b=g.b;for(let q=0;q<12;q++){const p=b[q];if(!p)continue;const s=p>>3,t=p&7,y=q/3|0;let e=V[t]+M[s][t][q].length*2;if(t==1)e+=(s?y:3-y)*4;v+=s?-e:e}
 for(let t=2;t<5;t++)v+=(g.h[0][t]-g.h[1][t])*HV[t];return (g.t?-v:v)+6}
const WIN=10000,TS=1<<19;let T=null;
const tt=()=>T||(T={k:new Int32Array(TS),k2:new Int32Array(TS),v:new Int16Array(TS),d:new Int8Array(TS),f:new Int8Array(TS),m:new Int16Array(TS)});
let stopAt=0,nodes=0;const STOP={};
function search(g,dep,al,be){
 if(!(++nodes&511)&&stopAt&&performance.now()>stopAt)throw STOP;
 const s=g.t,ek=g.b.indexOf(1+(1-s)*8);if(hit(g.b,ek,s))return WIN-1;
 if(dep<=0)return evalu(g);
 const tb=tt(),h=hash(g,Z[0]),h2=hash(g,Z[1]),i=h&(TS-1);let bm=0;
 if(tb.k[i]==h&&tb.k2[i]==h2){bm=tb.m[i];const v=tb.v[i];if(tb.d[i]>=dep||Math.abs(v)>9000){const f=tb.f[i];if(f==0||f==1&&v>=be||f==2&&v<=al)return v}}
 const ms=gen(g);if(!ms.length)return -WIN;
 const val=m=>m==bm?999:(g.b[m&15]?100+V[g.b[m&15]&7]:0)+(m>>4<12?5:0);ms.sort((a,b)=>val(b)-val(a));
 let best=-WIN,a0=al,mv=ms[0];
 for(const m of ms){const u=make(g,m);let v;if(u.win)v=WIN-1;else{try{v=-search(g,dep-1,-be,-al)}catch(e){undo(g,u);throw e}if(v>9000)v--;else if(v<-9000)v++}
  undo(g,u);if(v>best){best=v;mv=m}if(v>al)al=v;if(al>=be)break}
 tb.k[i]=h;tb.k2[i]=h2;tb.v[i]=best;tb.d[i]=dep;tb.m[i]=mv;tb.f[i]=best>=be?1:best<=a0?2:0;return best}
/* 根の1段。seen: 前に出た局面の回数 */
function root(g,dep,seen,order,full){let al=-WIN-1;const out=[];for(const m of order){const u=make(g,m);let v;try{v=u.win?WIN:(seen&&seen[keyOf(g)]?0:-search(g,dep-1,-WIN-1,-al));if(!u.win){if(v>9000)v--;else if(v<-9000)v++}}finally{undo(g,u)}
  out.push([v,m]);if(v>al&&!full)al=v;if(v>=WIN)break}return out.sort((a,b)=>b[0]-a[0])}
/* つよい：短い区切りで中断→続き。読んだ結果は表に残るので画面が固まらない */
async function strong(g,seen,ms,rest,info){const end=performance.now()+ms;let ord=shuf(gen(g)),bm=ord[0],dep=1;
 while(dep<=30){stopAt=Math.min(end,performance.now()+28);try{const r=root(g,dep,seen,ord);bm=r[0][1];if(info){info.dep=dep;info.v=r[0][0]}const a=r.map(x=>x[1]);ord=[...a,...ord.filter(m=>!a.includes(m))];if(Math.abs(r[0][0])>9000&&dep>=WIN-Math.abs(r[0][0]))break;dep++}catch(e){if(e!=STOP)throw e}finally{stopAt=0}
  if(performance.now()>=end)break;await rest()}
 return bm}
let U=null;const shuf=a=>U.shuffle(a); // CPUの考え用の乱数（ctx.u）
function simple(g,lv,seen){const ms=shuf(gen(g));if(lv<2){ // よわい：取れる王は取る。ときどき思いつきで指す
  for(const m of ms){const u=make(g,m);undo(g,u);if(u.win)return m}if(U.random()<.4)return ms[0];return root(g,1+(U.random()<.5),seen,ms)[0][1]}
 const r=root(g,3,seen,ms,true);return r[1]&&U.random()<.12&&r[1][0]>-9000?r[1][1]:r[0][1]}

/* ---- 駒の絵 ---- */
const IC={1:['whale','クジラ'],2:['turtle','カメ'],3:['ray','エイ'],4:['fish','稚魚'],5:['shark','サメ']};
const pic=(t,s,up,cls='o')=>`<img class="${cls}" style="--w:${U1(1.06)}" decoding="sync" src="${IMG(`p${s}${t}${up?'u':'d'}`)}" alt="">`,piece=(p,flip)=>`<img class="h" style="--w:${U1(1.7)}" src="${IMG(flip?'hd':'hu')}" alt="">`+pic(p&7,p>>3,!flip);

SEA.add({id:'doubutsu',name:'どーうぶつしょうぎ',kind:'board',icon:'whale',color:'var(--sand)',people:'1〜2人',min:2,max:2,total:2,
rules:['交代で1つ動かします。駒の白い三角が、動ける方向です。','相手のクジラを取れば勝ち。','自分のクジラが一番奥の段に入り、次に取られなければ、それも勝ち。取れる所に入られたら、すぐ取らないと負けです。','取った駒は自分の持ち駒になり、空いたマスに置けます。','稚魚は奥の段へ進むとサメになります。置いただけではなりません。','同じ形が3回出たら引き分けです。'],
options:[{key:'vs',label:'相手',when:'offline',choices:[['cpu','CPU'],['two','ふたりで（1台）']],def:'cpu'},{key:'first',label:'あなたの番',when:'offline',choices:[[1,'先に指す'],[0,'後に指す']],def:1}],
_t:{use:u=>U=u,init,gen,make,undo,root,strong,simple,hit,inCheck,keyOf,M,evalu},
async start(ctx){
const {root:R,icon,el,plHTML,sfx}=ctx,net=ctx.net,two=!net&&ctx.opts.vs=='two',ME=two?0:ctx.me,YO=1-ME,g=init(),ps=ctx.players();U=ctx.u;
if(two){ps[0].name='手前の人';ps[1].name='奥の人'}
g.t=net?ctx.rnd(2):ctx.opts.first===0?1:0;const seen={[keyOf(g)]:1},hist=[];let sel=null,last=null,busy=true,over=false,res=null;
const vw=q=>ME?11-q:q,still=matchMedia('(prefers-reduced-motion:reduce)').matches;
R.innerHTML=`<style id="css-doubutsu">${CSS}</style><div class="doubutsu-hand op lite" data-s="${YO}"></div><div class="doubutsu-say"></div><div class="doubutsu-mid"><div class="doubutsu-bd"><img src="${IMG('bd')}" alt="">${[...Array(12).keys()].map(v=>{const q=vw(v),r=v/3|0,c=v%3;return`<button class="doubutsu-sq" data-q="${q}" style="left:${(BW/2+c-1)/BW*100}%;top:${(BH/2+(r-1.5)*KY)/BH*100}%;z-index:${r+1}"></button>`}).join('')}</div></div><div class="doubutsu-hand" data-s="${ME}"></div>${net?'':'<div class="row" style="flex:none;margin-top:10px"><button class="btn sub" style="width:100%" data-u>待った</button></div>'}`;
const sq=[];R.querySelectorAll('.doubutsu-sq').forEach(e=>sq[+e.dataset.q]=e);const hd=[1,0].reduce((o,s)=>(o[s]=R.querySelector(`.doubutsu-hand[data-s="${s}"]`),o),{}),say=R.querySelector('.doubutsu-say'),ub=R.querySelector('[data-u]');
const mine=s=>two||s==ME;
const goes=()=>sel==null?[]:gen(g).filter(m=>m>>4==sel).map(m=>m&15);
const zone=q=>q<3?1:q>8?0:-1,lay=(n,c='')=>`<img class="${c}" style="--w:${U1(1.1)}" src="${IMG(n)}" alt="">`;
const paint=()=>{if(ctx.auto||ctx.ff)return;const go=goes();sq.forEach((e,q)=>{const p=g.b[q],z=zone(q),on=go.includes(q);e.className=`doubutsu-sq ${last!=null&&(last&15)==q?'last':''} ${last!=null&&last>>4==q?'from':''} ${on&&p?'cap':''} ${sel==q?'doubutsu-sel':''}`;e.innerHTML=(z>=0?lay('e'+z):'')+(on&&!p?lay('g'+g.t,'g'):'')+(p?piece(p,p>>3!=ME):'');e.setAttribute('aria-label',p?(two?ps[p>>3].name+'の':p>>3!=ME?'相手の':'自分の')+IC[p&7][1]:'空き')});
 for(const s of [0,1]){const on=g.t==s&&!over,n=g.h[s][2]+g.h[s][3]+g.h[s][4];hd[s].classList.toggle('on',on);hd[s].innerHTML=`<i>${icon(ps[s].icon,'#fff')}</i><b>${ps[s].name}<small>持ち駒 ${n||'なし'}</small></b><div>`+[2,3,4].filter(t=>g.h[s][t]).map(t=>`<button class="doubutsu-h ${sel==12+t&&g.t==s?'doubutsu-sel':''}" data-t="${t}" aria-label="持ち駒の${IC[t][1]}">${pic(t,s,s==ME,'')}${g.h[s][t]>1?`<u>${g.h[s][t]}</u>`:''}</button>`).join('')+'</div>'}
 if(ub)ub.disabled=over||busy||!hist.length||hist.length<(two||hist[0].s==ME?1:2)};
const tell=(t,ck,sub)=>{say.innerHTML=`<div>${t}${sub?`<small>${sub}</small>`:''}</div>`;say.classList.toggle('ck',!!ck)};
let act=net?`くじ引きで、${ps[g.t].name}が先に指します`:'';
// 側sのクジラが奥の段にいるか。取られる所へ入った時だけ、ここまで勝負が続く
const arrived=s=>{const k=g.b.indexOf(1+s*8);return k>=0&&(k/3|0)==(s?3:0)};
const turn=()=>{const s=g.t,ck=inCheck(g,s),my=!two&&s==ME,cpu=ctx.isCpu(s);tell((arrived(1-s)&&(my||two)?'相手のクジラが奥の段に！ 取らないと負けです':ck?(two?`${ps[s].name}のクジラがねらわれています！`:my?'王手！ あなたのクジラがねらわれています':`王手！ ${ps[s].name}${cpu?'が考えています':'の番です'}`):two?`${ps[s].name}の番です`:my?'あなたの番。動かす駒を押してください':`${ps[s].name}${cpu?'が考えています':'の番です。待っています'}`),ck||arrived(1-s),act)};
const finish=(w,why)=>{over=true;if(ctx.trace)ctx.trace('fin',{w,why});paint();tell(why,1);const rows=(w<0?[0,1]:[w,1-w]).map((s,i)=>({seat:s,rank:w<0?1:i+1,name:ps[s].name,score:w<0?'引き分け':i?'負け':'勝ち',me:!two&&s==ME}));
 ctx.later(()=>ctx.result({title:w<0?'引き分け':!two&&w==ME?'あなたの勝ち！':`${ps[w].name}の勝ち`,rows,note:why}),1300)};
function play(m){const s=g.t,f=m>>4,d=m&15,fr=f>11?hd[s].querySelector(`[data-t="${f-12}"]`)?.getBoundingClientRect():sq[f].getBoundingClientRect(),kind=f>11?f-12:g.b[f]&7,sv={g:{b:g.b.slice(),h:g.h.map(x=>x.slice()),t:s},last,act,s};
 const u=make(g,m);if(ctx.trace)ctx.trace('move',{m,s,g,win:u.win});sel=null;last=m;hist.push(sv);const k=keyOf(g);seen[k]=(seen[k]||0)+1;sv.k=k;
 act=`${ps[s].name}：${IC[kind][1]}${f>11?'を置いた':(g.b[d]&7)!=kind?'がサメになった':u.c?`で${IC[u.c&7][1]}を取った`:'を動かした'}`;paint();
 if(!ctx.auto&&!ctx.ff){sfx(u.c?'good':'play');const to=sq[d].getBoundingClientRect(),o=sq[d].querySelector('.o'),h=sq[d].querySelector('.h');
  if(!still&&fr&&o){const x=fr.left+fr.width/2-to.left-to.width/2,y=fr.top+fr.height/2-to.top-to.height/2,w=to.width,T=f>11?420:340,up=w*(f>11?.5:.3),z=sq[d].style.zIndex;sq[d].style.zIndex=9;
   // ぴょんと跳ねて着地。サメになる時は、着地してから裏返る
   const at=(k,q)=>`translate(${x*(1-k)}px,${y*(1-k)-q}px)`;if(u.p&&(g.b[d]&7)!=kind){const big=o.src;o.src=IMG(`p${s}${kind}${s==ME?'u':'d'}`);ctx.later(()=>{const a=o.animate([{transform:'scaleX(1)'},{transform:'scaleX(0) translateY(-10%)'}],{duration:130,easing:'ease-in'});a.onfinish=()=>{o.src=big;o.animate([{transform:'scaleX(0) translateY(-10%)'},{transform:'scale(1.12)',offset:.7},{transform:'none'}],{duration:220,easing:'ease-out'})};sfx('select')},T+90)}
   o.animate([{transform:at(0,0)+' scale(1.03,.94)'},{transform:at(.5,up)+' scale(1.12)',offset:.45},{transform:at(1,0),offset:.8},{transform:'scale(1.06,.93)',offset:.9},{transform:'none'}],{duration:T+90,easing:'ease-in-out'});
   h.animate([{transform:at(0,0)},{transform:at(.5,0)+` translate(${-up*.3}px,${up*.35}px) scale(1.14)`,opacity:.26,offset:.45},{transform:at(1,0),offset:.8},{transform:'none'}],{duration:T+90,easing:'ease-in-out'}).onfinish=()=>sq[d].style.zIndex=z;
   // 取られた駒は、くるっと回って取った人の持ち駒へ飛ぶ
   if(u.c&&(u.c&7)!=1){const k=(u.c&7)==5?4:u.c&7,bt=hd[s].querySelector(`[data-t="${k}"]`),b2=bt?.getBoundingClientRect();if(b2){const e=document.createElement('img'),S=w*1.06;e.src=IMG(`p${1-s}${u.c&7}${s==ME?'d':'u'}`);e.alt='';e.className='doubutsu-fly';e.style.cssText=`left:${to.left+w/2-S/2}px;top:${to.top+to.height/2-S/2}px;width:${S}px;height:${S}px`;R.append(e);const q=b2.width/S,X=b2.left+b2.width/2-to.left-w/2,Y=b2.top+b2.height/2-to.top-to.height/2;if(g.h[s][k]==1)bt.classList.add('n');
     e.animate([{transform:'none'},{transform:'none',offset:.3},{transform:`translate(${X*.5}px,${Y*.5-w*.25}px) rotate(90deg) scale(${(1+q)/2+.12})`,offset:.65},{transform:`translate(${X}px,${Y}px) rotate(180deg) scale(${q})`}],{duration:620,easing:'ease-in-out',fill:'forwards'}).onfinish=()=>{e.remove();bt.classList.remove('n');hd[s].querySelector(`[data-t="${k}"] img`)?.animate([{transform:'scale(1.16)'},{transform:'none'}],{duration:180})}}}}}
 if(u.win)return finish(s,u.win==1?`${ps[s].name}がクジラを取りました`:`${ps[s].name}のクジラが奥の段に着きました`);
 if(arrived(1-s))return finish(1-s,'奥の段のクジラが取られませんでした');
 if(seen[k]>=3)return finish(-1,'同じ形が3回出ました');
 if(!gen(g).length)return finish(s,'動かせる駒がありません');
 if(hist.length>=300)return finish(-1,'長い勝負になったので引き分けです');
 if(inCheck(g,g.t))sfx('turn')}
// 人の番：盤を押して決めるのを待つ
const hand=()=>new Promise(r=>{res=r;busy=false;paint()});
// CPUの番。読みは時間で打ち切るので、この中（計算する1台）だけで行い、決めた手だけを全員に配る
const think=s=>async()=>{const c={b:g.b.slice(),h:g.h.map(x=>x.slice()),t:g.t},sn={...seen},lv=ctx.lvOf(s),t0=performance.now();await ctx.wait(300);const m=lv==3?await strong(c,sn,ctx.auto?60:750,()=>ctx.wait(0)):simple(c,lv,sn);await ctx.wait(Math.max(0,750-(performance.now()-t0)));return m};
async function run(){if(net&&!ctx.auto){turn();paint();await ctx.wait(700)}
 while(!over&&!ctx.dead){const s=g.t;busy=true;turn();paint();
  let m=two?await(ctx.auto?think(s)():hand()):await ctx.decide(s,hand,think(s));if(ctx.dead)return;
  res=null;busy=true;const ok=gen(g);if(!ok.includes(m))m=ok[0];play(m)}}
async function tryPlay(m){const s=g.t,bad=x=>{const u=make(g,x),r=!u.win&&inCheck(g,s);undo(g,u);return r};
 if(bad(m)&&gen(g).some(x=>!bad(x))){busy=true;const k=res,ok=await ctx.ask('クジラが取られます',[{t:'考え直す',v:0},{t:'このまま指す',v:1,sub:true}]);if(k!=res||over)return;busy=false;if(!ok){sel=null;paint();return}}
 res?.(m)}
ctx.on(R,'click',e=>{if(over||busy||!res||!mine(g.t))return;const h=e.target.closest('.doubutsu-h'),q=e.target.closest('.doubutsu-sq');
 if(h){if(+h.closest('.doubutsu-hand').dataset.s!=g.t)return;const v=12+ +h.dataset.t;sel=sel==v?null:v;sfx('select');paint();return}
 if(q){const i=+q.dataset.q,p=g.b[i];if(sel!=null&&goes().includes(i))return tryPlay(sel*16+i);
  if(p&&p>>3==g.t){sel=sel==i?null:i;sfx('select')}else sel=null;paint()}});
if(ub)ub.onclick=()=>{if(over||busy)return;sfx('select');const back=()=>{const x=hist.pop();seen[x.k]--;g.b=x.g.b;g.h=x.g.h;g.t=x.g.t;last=x.last;act=x.act};back();if(!two)while(g.t!=ME&&hist.length)back();sel=null;turn();paint()};
await run()}})})();
