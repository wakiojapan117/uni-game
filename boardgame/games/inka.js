/* イーンカの黄金：沈没船に潜り、欲ばるか浮上するかを決める */
(()=>{
const HZ=[['shark','人食いザメ'],['jelly','毒クラゲ'],['urchin','トゲウニ'],['wave','大渦'],['octo','大ダコ']],
 GOLD=[1,2,3,4,5,5,7,7,9,11,11,13,14,15,17],ROUNDS=5;
const PC=['#ea7751','#2b93a3','#8877bc','#4a515c','#c4648a','#d29a2e','#5b87c5','#6d9b62'],IMG=n=>`img/inka/${n}.webp?v=12290340`;
// 宝石の置き場：真ん中から外へ六角にならべる
const HEX=[[0,0]];for(const k of [1,2])for(let i=0;i<6*k;i++){const s=Math.floor(i/k),t=(i%k)/k,p=a=>[k*Math.cos(a*Math.PI/3+.3),k*Math.sin(a*Math.PI/3+.3)],a=p(s),b=p(s+1);HEX.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t])}
const gems=(k,r,seed=0)=>Array.from({length:Math.min(k,19)},(_,i)=>{const [x,y]=k==2?[i-.5,0]:k==3?[[-.5,.3],[.5,.3],[0,-.55]][i]:HEX[i];return`<img class="inka-g" src="${IMG('g'+(i*2+seed)%5+(i+seed)%2)}" alt="" style="width:${3*r}px;left:${(x*2*r-1.5*r).toFixed(1)}px;top:${(y*1.7*r-1.5*r).toFixed(1)}px;z-index:${Math.round(20+y*6)}">`}).join('');
const CSS=`
.inka-top{flex:none;height:36px;display:grid;grid-template-columns:repeat(5,1fr);gap:6px}
.inka-hz{border-radius:13px;background:#fff;color:var(--sub);box-shadow:var(--sh);display:flex;align-items:center;justify-content:center;gap:4px;font-size:12px;font-weight:800;white-space:nowrap;transition:background .25s,color .25s}.inka-hz svg{width:21px;display:block}.inka-hz.on{background:#4b5570;color:#fff}.inka-hz.hit{background:#e0604c;color:#fff}
.inka-path{flex:none;height:66px;margin-top:9px;border-radius:19px;background:linear-gradient(#fdfeff,#f2f6fa);box-shadow:inset 0 2px 1px #fff,inset 0 -2px 2px #c9d5e2,0 1px 2px #3f547333,-3px 6px 12px #3f547330;display:flex;gap:5px;align-items:center;padding:0 9px;overflow-x:auto;scrollbar-width:none}.inka-path::-webkit-scrollbar{display:none}
.inka-c{position:relative;flex:none;width:calc((100% - 35px)/8);max-width:44px;aspect-ratio:1;animation:inka-i .35s cubic-bezier(.3,1.4,.5,1) both}@keyframes inka-i{from{transform:scale(.3);opacity:0}}.inka-c>img{position:absolute;width:142%;left:-21%;top:50%;transform:translateY(-52%);max-width:none}.inka-c span{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;gap:0;font-size:14px;font-weight:800;color:#7d5f24;transition:opacity .25s}.inka-c span img{width:24px;margin:0 -4px 0 -6px}.inka-c.no>img{opacity:.5}.inka-c.no span{opacity:.4}.inka-c.e:not(.x){border-radius:10px;box-shadow:inset 0 0 0 2px #dbe4ec;animation:none}
.inka-mid{flex:1;min-height:0;position:relative}.inka-rd{position:absolute;left:0;top:10px;z-index:3;border-radius:13px;background:#fff;box-shadow:var(--sh);padding:5px 10px;font-size:13px;font-weight:800}
.inka-b{position:absolute;left:50%;top:50%;width:var(--w);height:var(--w);transform:translate(-50%,-50%)}.inka-b>.d{position:absolute;width:186%;left:-43%;top:50%;transform:translateY(-46%);max-width:none}
.inka-k{position:absolute;inset:0}.inka-k>img{position:absolute;width:142%;left:-21%;top:50%;transform:translateY(-52%);max-width:none}.inka-k .bk{opacity:0}.inka-k.fl{animation:inka-f .5s cubic-bezier(.4,.1,.5,1) both}.inka-k.fl .fr,.inka-k.fl .in{animation:inka-on .5s both}.inka-k.fl .bk{animation:inka-off .5s both}@keyframes inka-f{0%{transform:translate(46%,-30%) scale(.75)}50%{transform:translateY(-20%) scale(1.06,.08)}100%{transform:none}}@keyframes inka-on{0%,49.9%{opacity:0}50%,100%{opacity:1}}@keyframes inka-off{0%,49.9%{opacity:1}50%,100%{opacity:0}}
.inka-k .in{position:absolute;inset:0}.inka-k .in b{position:absolute;left:0;right:0;top:62%;text-align:center;font-size:calc(var(--w)*.2);line-height:1;font-weight:800;color:#7d5f24}
.inka-k .in b small{font-size:.5em;margin-right:.18em;vertical-align:.12em}.inka-k .in b.w{font-size:calc(var(--w)*.115);top:66%}.inka-k .in b.go{animation:inka-n .4s cubic-bezier(.3,1.5,.5,1) both}
.inka-k.hit{animation:inka-f .5s cubic-bezier(.4,.1,.5,1) both,inka-h .45s .5s both}@keyframes inka-h{25%{transform:translateX(-7px) rotate(-3deg)}50%{transform:translateX(7px) rotate(3deg)}75%{transform:translateX(-4px)}}
.inka-g{position:absolute;max-width:none;pointer-events:none}.inka-fly{position:fixed;z-index:60;pointer-events:none}
.inka-re{position:absolute;right:0;top:10px;z-index:3;border-radius:13px;background:#f6d98c;color:#6b4a0c;box-shadow:var(--sh);padding:5px 10px;font-size:13px;font-weight:800;animation:fade .25s both}
.inka-msg{flex:none;height:58px;text-align:center;display:grid;align-content:center}.inka-msg b{font-size:25px;line-height:1.3;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.inka-msg span{font-size:14px;line-height:1.35;font-weight:700;color:var(--sub);word-break:keep-all;overflow-wrap:anywhere;text-wrap:balance}.inka-msg.bad b{color:#c94a37}.inka-msg.go>*{animation:inka-t .26s ease-out both}@keyframes inka-t{from{opacity:0;transform:translateY(6px)}}
.inka-ps{flex:none;display:grid;gap:2px 4px;margin:10px 0 10px;justify-content:center}
.inka-p{position:relative;height:122px;text-align:center;transition:opacity .3s}.inka-p .pl{position:absolute;width:88px;left:50%;top:14px;transform:translateX(-50%)}.inka-p .tk{position:absolute;width:44px;left:50%;top:-5px;transform:translateX(-50%);transition:transform .4s cubic-bezier(.3,1.4,.5,1)}.inka-p.up .tk{transform:translate(-50%,-5px)}
.inka-p .hp{position:absolute;z-index:0;left:50%;top:51px;width:0;height:0}.inka-p .v{z-index:2;position:absolute;left:50%;top:79px;transform:translate(-50%,-50%);min-width:34px;height:23px;padding:0 7px;border-radius:12px;background:#2f3640;color:#fff;display:grid;place-items:center;font-size:16px;font-weight:800;white-space:nowrap;transition:background .25s}.inka-p.up .v{background:#fff;color:var(--sub);font-size:13px;box-shadow:var(--sh)}.inka-p.lost .v{background:#e0604c}
.inka-p .n{position:absolute;left:0;right:0;top:91px;font-size:13px;line-height:16px;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.inka-p .s{position:absolute;left:-6px;right:-6px;top:106px;font-size:12px;line-height:16px;font-weight:700;color:var(--sub);white-space:nowrap}.inka-p .s b{font-size:14px;font-weight:800;color:#9a6d10;display:inline-block}.inka-p .s b.go{animation:inka-n .4s cubic-bezier(.3,1.5,.5,1) both}@keyframes inka-n{from{transform:scale(1.8)}}
.inka-p em{position:absolute;left:50%;top:28px;transform:translateX(-50%);z-index:4;font-style:normal;font-size:12px;line-height:18px;font-weight:800;border-radius:9px;padding:0 7px;background:#fff;box-shadow:0 1px 3px #3f547340;color:var(--sub);white-space:nowrap}.inka-p.up em{display:none}.inka-p.up em.go~.v{background:#ea7751;color:#fff}.inka-p em:empty{display:none}.inka-p em.go{background:#ea7751;color:#fff}
.inka-act{flex:none;height:56px;gap:8px}.inka-act .btn{border-radius:18px;font-size:18px;font-weight:800;min-height:0}
.inka-ps.many{gap:12px 4px;margin-bottom:12px}.many em{top:20px!important;line-height:16px!important}.inka-ps.many .inka-p{height:88px}.many .pl{width:66px!important;top:11px!important}.many .tk{width:34px!important;top:-4px!important}.many .hp{top:38px!important}.many .up .tk{transform:translateX(-50%)!important}.many .v{top:50px!important;height:20px!important;font-size:14px!important;min-width:28px!important}.many .n{top:64px!important;font-size:12px!important}.many .s{top:78px!important}.many .s b{font-size:13px!important}
@media(max-height:700px){.inka-top{height:32px}.inka-path{height:54px;margin-top:6px}.inka-msg{height:46px}.inka-msg b{font-size:20px}.inka-msg span{font-size:13px}.inka-act{height:50px}.inka-ps{margin:7px 0 6px}.inka-re span{display:inline-block}.inka-re{max-width:102px;text-align:center;line-height:1.3}.inka-p{height:112px}.inka-ps.many .inka-p{height:84px}}`;
SEA.add({id:'inka',name:'イーンカの黄金',kind:'card',icon:'ship',color:'var(--gold)',people:'1〜8人',min:3,max:8,total:5,
rules:['沈んだ船に潜って宝を集めます。全部で5回。','札をめくるたび、全員が同時に「潜る」か「浮上」を選びます。','宝は潜っている人で山分け。余りは道に残ります。','浮上すると手持ちが確定。同じ時に浮上した人で、道の余りも分けます。','秘宝が道に出たら、ひとりだけで浮上した人のもの。2人以上なら道に残ります。','秘宝は持ち帰った順に、3つ目までが5点、4つ目から10点。','同じ危険が2枚出たら、残っていた人は今回の手持ちを全部失います。2枚目の札は次の回から抜きます。'],
async start(ctx){
 const {root,el,icon,shuffle,sfx,u}=ctx,n=ctx.n;
 const ps=ctx.players().map(p=>({...p,color:PC[p.i%8],bag:0,safe:0,relics:0,in:true,fear:.7+u.random()*1.6})),me=ps[ctx.me];
 root.append(el(`<style id="css-inka">${CSS}</style>`));
 const top=el('<div class="inka-top lite"></div>'),path=el('<div class="inka-path"></div>'),mid=el('<div class="inka-mid"><div class="inka-rd"></div><div class="inka-b"></div></div>'),[rd,big]=mid.children,msgE=el('<div class="inka-msg" aria-live="polite"></div>'),many=n>5,box=el(`<div class="inka-ps ${many?'many':''}" style="grid-template-columns:repeat(${many?4:n},minmax(0,${many?88:78}px))"></div>`),act=el('<div class="inka-act row"></div>');
 root.append(top,path,mid,msgE,box,act);
 const still=ctx.auto||matchMedia('(prefers-reduced-motion:reduce)').matches,moving=()=>!still&&!ctx.ff;
 [...ps.slice(ctx.me),...ps.slice(0,ctx.me)].forEach(p=>{p.e=el(`<div class="inka-p"><img class="pl" src="${IMG('p'+p.i%8)}" alt=""><img class="tk" src="${IMG('k'+p.i%8)}" alt=""><span class="hp"></span><em></em><span class="v"></span><span class="n">${p.name}</span><span class="s">確定 <b>0</b></span></div>`);[p.hp,p.t,p.b]=['.hp','em','.v'].map(q=>p.e.querySelector(q));p.s=p.e.querySelector('.s b');p.shown=-1;p.s0=0;box.append(p.e)});
 const size=()=>big.style.setProperty('--w',Math.floor(Math.min(216,mid.clientHeight*.7))+'px');size();if(window.ResizeObserver)new ResizeObserver(size).observe(mid);
 let title='';const say=(t,s='',bad)=>{title=t;msgE.className='inka-msg'+(bad?' bad':'');msgE.innerHTML=`<b>${t}</b><span>${s}</span>`;void msgE.offsetWidth;msgE.classList.add('go')},ask2=s=>{msgE.lastChild.textContent=s},gone=[0,0,0,0,0];
 let round=0,deck=[],seen,loot,relics,taken=0,hitI=-1;
 // 秘宝の点は持ち帰った順で決まる：3つ目まで5点、4つ目から10点
 const rv1=k=>taken+k<3?5:10,rsum=()=>relics.reduce((a,_,k)=>a+rv1(k),0),bar=el('<div class="inka-re"></div>');
 const showRe=()=>{if(relics.length){bar.innerHTML=`<span>ひとり浮上で</span> <span>+${rsum()}点</span>`;if(!bar.isConnected)mid.append(bar)}else bar.remove()};
 const slots=()=>{path.querySelectorAll('.e').forEach(e=>e.remove());for(let i=path.children.length;i<8;i++)path.append(el('<div class="inka-c e"></div>'))};
 // 道の小さい札：残っている余りだけ、宝石と数で見せる
 const small=c=>{c.e.lastChild.innerHTML=c.left?`<img src="${IMG('g'+c.v%5+'0')}" alt="余り">${c.left}`:'';c.e.classList.toggle('no',!c.left)};
 // 大きい札の数：分けたあとは、この札に残った余りだけを見せる
 let cen=null;const remain=(c,t)=>{const b=big.querySelector('.in b');if(cen!==c||!b)return;[...big.querySelectorAll('.inka-g')].slice(c.left).forEach(e=>e.remove());b.innerHTML=c.left?`<small>残り</small>${c.left}`:t;b.className=c.left?'':'w';if(moving()){void b.offsetWidth;b.classList.add('go')}};
 // 大きい札：裏から返して見せる
 const show=(face,inner,hit)=>{cen=null;const W=big.clientWidth;big.innerHTML=`<img class="d" src="${IMG('dish')}" alt=""><div class="inka-k ${moving()?'fl':''} ${hit&&moving()?'hit':''}"><img class="bk" src="${IMG('cb')}" alt=""><img class="fr" src="${IMG(face)}" alt=""><div class="in">${inner(W)}</div></div>`};
 // 宝石を飛ばす。from の宝石を to の皿へ
 const fly=(els,tos)=>{if(!moving())return;els.forEach((e,i)=>{const a=e.getBoundingClientRect(),b=tos[i%tos.length].getBoundingClientRect(),f=e.cloneNode();f.className='inka-fly';f.style.cssText=`left:${a.x}px;top:${a.y}px;width:${a.width}px`;document.body.append(f);e.style.visibility='hidden';const x=b.x-a.x-a.width/2,y=b.y-a.y-a.height/2;f.animate([{transform:'none'},{transform:`translate(${x*.5}px,${y*.5-46}px) scale(1.12)`,offset:.45},{transform:`translate(${x}px,${y}px) scale(.55)`}],{duration:460,delay:i*24,easing:'ease-in-out',fill:'both'});ctx.later(()=>f.remove(),480+i*24)})};
 const draw=()=>{rd.textContent=`${round}回目 / ${ROUNDS}`;top.innerHTML=HZ.map(([ic,nm],i)=>`<div class="inka-hz ${i==hitI?'hit':seen[i]?'on':''}" aria-label="${nm} ${seen[i]?seen[i]+'枚出た':'まだ'}">${icon(ic,seen[i]?'#fff':'#93a0b4')}${i==hitI?'2枚目':seen[i]?'1枚目':'残り'+(3-gone[i])}</div>`).join('');
  ps.forEach(p=>{const up=!p.in&&!p.lost,t=up?'浮上':p.bag;p.b.textContent=t;if(p.shown!==p.bag){const drop=p.lost&&p.shown>0&&moving();if(drop)[...p.hp.children].forEach((x,i)=>x.animate([{transform:'none',opacity:1},{transform:`translate(${(i%3-1)*16}px,46px) rotate(${i%2?70:-70}deg)`,opacity:0}],{duration:520,delay:i*18,easing:'ease-in',fill:'both'}));else p.hp.innerHTML=gems(p.bag,(many?5.6:7.4)*(p.bag>7?.72:1),p.i);p.shown=p.bag}
   if(p.s0!==p.safe){p.s0=p.safe;p.s.textContent=p.safe;p.s.className='';void p.s.offsetWidth;p.s.className='go'}
   p.e.classList.toggle('up',up);p.e.classList.toggle('lost',!!p.lost)})};
 const tag=(p,t,go)=>{p.t.textContent=/潜水中|選ぶ番|失敗/.test(t)?'':t=='考え中'?'…':t;p.t.className=go?'go':''};
 // 残りの山の枚数と、出た危険だけを見て決める（山の順番は見ない）
 const cpu=p=>{const left=deck.length,inn=ps.filter(q=>q.in).length,pathSum=loot.reduce((a,c)=>a+c.left,0);
  let bad=0;HZ.forEach((_,i)=>{if(seen[i])bad+=2-gone[i]});const risk=bad/left;
  const best=Math.max(...ps.filter(q=>q!=p).map(q=>q.safe)),fear=p.fear*(round==ROUNDS&&p.safe+p.bag<best?.6:1);
  const now=p.bag+pathSum/Math.max(1,inn*.45)+(relics.length?rsum()/inn:0),
   next=(1-Math.min(.95,risk*fear))*(p.bag+pathSum/inn+6.5/inn+1);
  if(!p.bag&&!pathSum&&!relics.length)return true;
  const lv=ctx.lvOf(p.i);
  if(lv==1)return u.random()<.35?u.random()<.8:(1-risk*.6)*(p.bag+pathSum/inn+6.5/inn+3)+u.random()*2>now; // よわい：気まぐれで、危険を軽く見る
  if(lv==3){ // つよい：山の残りの枚数を数え、もう1枚めくる損得を比べる。係数は1万戦単位の模擬戦で決めた
   const gain=left?deck.reduce((a,c)=>a+(c.k=='g'?c.v/inn:0),0)/left:0,go=p.bag+pathSum/(1+(inn-1)*.38)+(relics.length?rsum()*Math.pow(.63,inn-1):0);
   if(round==ROUNDS&&best>=go+p.safe)return risk<.39;
   return (1-Math.min(.97,risk*(1.82+.62*((p.fear-.7)/1.6-.5))))*(p.bag+gain+pathSum/inn)+8.96/inn+(u.random()-.5)*3.3>go}
  if(u.random()<.12)return u.random()<.7;
  return next+u.random()*1.6-.8>now};
 const choose=()=>new Promise(r=>{act.innerHTML='';[['浮上する',false,'sub'],['もっと潜る',true,'']].forEach(([t,v,c])=>{const b=el(`<button class="btn ${c}">${t}</button>`);b.onclick=()=>{sfx('select');act.innerHTML='';r(v)};act.append(b)})});
 const T=(t,o)=>ctx.trace&&ctx.trace(t,{round,ps,pool,deck,loot,relics,gone,...o}); // 検査用
 const pace=ms=>ctx.wait(me.in?ms:ms*.75);
 let pool=[...GOLD.map(v=>({k:'g',v})),...HZ.flatMap((_,i)=>[0,1,2].map(()=>({k:'h',i})))];
 for(round=1;round<=ROUNDS;round++){
  pool.push({k:'r'});deck=shuffle(pool);seen=[0,0,0,0,0];loot=[];relics=[];hitI=-1;path.innerHTML='';slots();big.innerHTML=`<img class="d" src="${IMG('dish')}" alt=""><div class="inka-k"><img src="${IMG('cb')}" alt=""></div>`;
  ps.forEach(p=>{p.in=true;p.bag=0;p.lost=false;tag(p,'潜水中')});draw();T('round');
  say(`${round}回目`,'みんなで潜ります');sfx('turn');await ctx.wait(1000);
  let crash=false;
  while(deck.length){
   const c=deck.pop(),inn=ps.filter(p=>p.in);let e;
   const card=(face,txt)=>{e=el(`<div class="inka-c"><img src="${IMG(face)}" alt=""><span>${txt}</span></div>`);c.e=e;slots();const f=path.querySelector('.e');f?f.replaceWith(e):path.append(e);path.scrollTo({left:e.offsetLeft-path.clientWidth+70,behavior:moving()?'smooth':'auto'})};let sub='';
   if(c.k=='g'){const each=Math.floor(c.v/inn.length);c.left=c.v%inn.length;show('ct',W=>`<span style="position:absolute;left:50%;top:${c.v<8?35:33}%">${gems(c.v,W*(c.v<4?.1:c.v<8?.082:.062),c.v)}</span><b>${c.v}</b>`);cen=c;sfx('turn');await ctx.wait(560);
    inn.forEach(p=>p.bag+=each);loot.push(c);card('ct','');small(c);sfx('play');sub=!each?`${c.v}個は道に残る。`:inn.length>1?`${inn.length}人で${each}ずつ（${each*inn.length}個）${c.left?`、残り${c.left}`:''}。`:'';
    say(each?inn.length>1?`宝${c.v}を山分け`:`宝${c.v}をひとりじめ`:`宝${c.v}`,!each?`${inn.length}人では分けられず、${c.v}個とも道に残ります`:inn.length>1?`${inn.length}人で${each}ずつ（${each*inn.length}個）。${c.left?`残り${c.left}は道に`:'残りなし'}`:`${c.v}個すべて手持ちに入ります`);
    if(each){fly([...big.querySelectorAll('.inka-g')].slice(c.left),inn.map(p=>p.hp));await ctx.wait(420)}remain(c,'全部分けた')}
   else if(c.k=='r'){show('cr',()=>'');sfx('turn');await ctx.wait(560);relics.push(c);card('cr','');sfx('good');say('秘宝を発見！','ひとりで浮上した人のもの');sub='ひとりで浮上すると、もらえます。'}
   else{crash=seen[c.i]>0;show((crash?'x':'c')+c.i,()=>'',crash);sfx('turn');await ctx.wait(560);seen[c.i]++;card((crash?'x':'c')+c.i,'');c.e.dataset.h=c.i;sfx(crash?'bad':'turn');
    if(crash){hitI=c.i;path.querySelectorAll(`[data-h="${c.i}"]`).forEach(x=>{x.classList.add('x');x.firstChild.src=IMG('x'+c.i)});relics.forEach(x=>x.e.classList.add('no'));gone[c.i]++;pool.splice(pool.findIndex(x=>x.k=='h'&&x.i==c.i),1);say(`${HZ[c.i][1]}が2枚目！`,`残っていた${inn.length>1?inn.length+'人':inn[0].name}は、手持ちを失いました`,true);inn.forEach(p=>{p.bag=0;p.in=false;p.lost=true;tag(p,'失敗')})}
    else{say(`${HZ[c.i][1]}が出た`,'もう1枚出たら失敗です');sub='もう1枚出たら失敗。'}}
   showRe();draw();T('card',{c,crash});
   if(crash){bar.remove();await ctx.wait(2300);break}
   await pace(900);
   if(!deck.length)break;
   inn.forEach(p=>tag(p,p.me?'選ぶ番':'考え中'));
   const pick=new Map;
   await Promise.all(inn.map(async p=>{pick.set(p,await ctx.decide(p.i,()=>{ask2(sub+'もっと潜りますか？');return choose()},()=>cpu(p)));if(p.me)act.innerHTML='';if(inn.length>pick.size){tag(p,'決めた');if(p.me)ask2('ほかの人を待っています')}}));
   inn.forEach(p=>tag(p,pick.get(p)?'潜る':'浮上',!pick.get(p)));
   const out=inn.filter(p=>!pick.get(p));
   if(out.length){const sum=loot.reduce((a,c)=>a+c.left,0),each=Math.floor(sum/out.length);let rest=sum-each*out.length;
    loot.forEach(c=>{const k=Math.min(c.left,rest);if(c.left>k)fly([...c.e.querySelectorAll('span img')],out.map(p=>p.hp));const had=c.left;c.left=k;rest-=k;small(c);if(had>k)remain(c,'持ち帰った')});
    let rv=0;if(out.length==1&&relics.length){rv=rsum();out[0].relics+=relics.length;taken+=relics.length;relics.forEach(c=>{c.e.classList.add('no');pool.splice(pool.indexOf(c),1)});relics=[];showRe()}
    const stay=out.length>1&&relics.length;
    out.forEach(p=>{p.safe+=p.bag+each+rv;p.bag=0;p.in=false});T('out',{out});sfx('good');
    say(`${out.length>2?out.length+'人':out.map(p=>p.name).join('と')}が浮上`,[each?`余りから${each}${out.length>1?'ずつ':''}もらいました`:'宝を確定しました',rv?`秘宝 +${rv}点`:stay?'秘宝は道に残ります':''].filter(Boolean).join('。'));draw();await pace(1200);out.forEach(p=>tag(p,''))}
   else{say('全員、もっと潜る','次の札をめくります');await pace(600)}
   if(!ps.some(p=>p.in))break;
  }
  if(!crash)ps.filter(p=>p.in).forEach(p=>{p.safe+=p.bag;p.bag=0;p.in=false});
  relics.forEach(c=>pool.splice(pool.indexOf(c),1)); // 道に残った秘宝は沈んで消える
  T('end',{crash});
  bar.remove();draw();
  if(round<ROUNDS&&ctx.net){say(`${round}回目が終わり`,'確定した宝だけが残ります');await ctx.wait(1800)}
  else if(round<ROUNDS&&!ctx.auto){say(`${round}回目が終わり`,'確定した宝だけが残ります');act.innerHTML='';const b=el('<button class="btn">次の回へ</button>');act.append(b);await new Promise(r=>b.onclick=()=>{sfx('select');r()});act.innerHTML=''}
 }
 await ctx.wait(500);
 const o=[...ps].sort((a,b)=>b.safe-a.safe||b.relics-a.relics),same=(a,b)=>a.safe==b.safe&&a.relics==b.relics;
 const rows=o.map(p=>({seat:p.i,name:p.name,score:p.safe+'点'+(p.relics?`（秘宝${p.relics}）`:''),me:p.me,rank:1+o.findIndex(q=>same(q,p))}));
 const w=o.filter(p=>same(p,o[0]));
 ctx.result({title:w.length>1?'同点で1位':w[0].me?'あなたの勝ち':w[0].name+'の勝ち',rows,note:'同点なら秘宝の多い人が上です'});
}});
})();
