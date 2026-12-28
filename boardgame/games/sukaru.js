/* スーカル：伏せた札を何枚めくれるか、はったりで競る */
(()=>{
const CSS=`
.sukaru-msg{height:50px;display:grid;place-items:center;text-align:center;font-weight:700;line-height:1.35;flex:none}
.sukaru-info{display:flex;justify-content:center;gap:8px;flex:none;margin-bottom:8px}
.sukaru-info span{background:#ffffff17;border-radius:10px;padding:3px 12px;font-size:14px;font-weight:700}.sukaru-info .hi{background:var(--gold);color:var(--deep)}
.sukaru-os{flex:1;min-height:0;display:grid;gap:8px;align-content:center}
.sukaru-p{background:#2a2358d9;border-radius:14px;padding:7px 5px;display:flex;flex-direction:column;align-items:center;gap:4px;width:100%;transition:background .2s,opacity .3s;font-weight:700;font-size:13px;line-height:1.2}
.sukaru-p.turn{background:#6d4f9e}.sukaru-p.can{box-shadow:0 0 0 3px var(--gold)}.sukaru-p.can:active{background:#8063b3}.sukaru-p.out{opacity:.4}
.sukaru-h{display:flex;align-items:center;gap:5px;white-space:nowrap}.sukaru-h i{width:26px;height:26px;border-radius:50%;background:var(--c);display:grid;place-items:center}.sukaru-h i svg{width:76%}
.sukaru-win{display:inline-flex;gap:2px}.sukaru-win svg{width:15px;display:block}
.sukaru-pile{height:60px;display:flex;justify-content:center;align-items:flex-end;padding-left:16px}
.sukaru-pile .card{width:38px;margin-left:-16px;border-radius:8px;transition:transform .25s}.sukaru-pile .card.up{transform:translateY(-6px)}.sukaru-pile .bad,.sukaru-hand .bad{background:var(--coral)}
.sukaru-pile .mine{box-shadow:inset 0 0 0 3px #8d6fae;background:#b9a0c9}.sukaru-pile .mine.bad{background:#c08a9b}
.sukaru-s{font-size:12px;color:var(--mist);height:16px;white-space:nowrap}.sukaru-s b{color:var(--gold);font-size:14px}
.sukaru-me{flex:none;margin-top:8px;display:flex;gap:8px;align-items:stretch}.sukaru-me .sukaru-p{width:40%;flex:none}
.sukaru-hand{flex:1;background:#2a2358d9;border-radius:14px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;font-size:12px;color:var(--mist);padding:4px}
.sukaru-hand>div{display:flex;gap:4px;height:62px}.sukaru-hand .card{width:44px;transition:background .12s,box-shadow .2s}.sukaru-hand .can{box-shadow:0 0 0 3px var(--gold)}.sukaru-hand .can:active{background:var(--sand)}
.sukaru-act{height:54px;margin-top:10px;flex:none;align-items:stretch;gap:8px}.sukaru-act .st{flex:none;width:48px;padding:0;font-size:24px}.sukaru-act .btn{white-space:nowrap;padding:6px}`;
SEA.add({id:'sukaru',name:'スーカル',kind:'card',icon:'jelly',color:'var(--lilac)',people:'1〜6人',min:3,max:6,total:4,
rules:['全員がサンゴ3枚と毒クラゲ1枚を持ちます。','まず1枚ずつ伏せ、順番に「もう1枚伏せる」か「○枚めくれる」と宣言します。','宣言が出たら競り。数を増やすか、降りるかを選びます。','最後に残った人が挑戦。先に自分の山を全部めくり、足りない分は人の山を上からめくります。','クラゲが出たら失敗で、札を1枚失います。自分のクラゲなら失う札を選べ、人のクラゲなら運まかせ。0枚で脱落です。','次は挑戦した人から。脱落したら、クラゲの持ち主から始めます。','2回成功するか、最後の1人になれば勝ちです。'],
async start(ctx){
 const {root,el,icon,rnd,pick,sfx,u}=ctx,n=ctx.n;
 // own=持ち札（c=サンゴ, j=クラゲ）, pile=伏せた山（最後が一番上）
 // pj=まだクラゲを持っていそうな度合い（みんなに見えた事だけから数える）
 const ps=ctx.players().map(p=>({...p,own:['c','c','c','j'],pile:[],win:0,st:'',up:0,pj:1,bluff:.12+u.random()*.25,nerve:.36+u.random()*.2})),my=ps[ctx.me];
 root.append(el(`<style id="css-sukaru">${CSS}</style>`));
 const msgE=el('<div class="sukaru-msg" aria-live="polite"></div>'),info=el('<div class="sukaru-info"></div>'),os=el(`<div class="sukaru-os" style="grid-template-columns:repeat(${n==3||n==5?2:3},minmax(0,1fr))"></div>`),me=el('<div class="sukaru-me"><button class="sukaru-p" disabled></button><div class="sukaru-hand"><div></div><span></span></div></div>'),act=el('<div class="sukaru-act row"></div>');
 root.append(msgE,info,os,me,act);
 [...ps.slice(ctx.me),...ps.slice(0,ctx.me)].forEach(p=>{p.e=p.me?me.firstElementChild:el('<button class="sukaru-p" disabled></button>');p.e.style.setProperty('--c',p.color);if(!p.me)os.append(p.e)});
 const handE=me.querySelector('.sukaru-hand>div'),handT=me.querySelector('.sukaru-hand>span');
 const say=t=>msgE.innerHTML=t,alive=()=>ps.filter(p=>p.own.length),total=()=>ps.reduce((a,p)=>a+p.pile.length,0);
 const hand=p=>{const h=[...p.own];p.pile.forEach(c=>h.splice(h.indexOf(c),1));return h};
 const face=c=>icon(c=='c'?'coral':'jelly',c=='c'?'#a8566f':'#43306f');
 let turn=null,bid=0,found=0,phase='';
 const draw=fresh=>{ // fresh: 札が増えた人だけ動きを付ける
  info.innerHTML=`<span>場の札 ${total()}枚</span>`+(bid?`<span class="hi">${phase=='flip'?`めくった数 ${found} / ${bid}`:`いまの宣言 ${bid}枚`}</span>`:'');
  ps.forEach(p=>{p.e.disabled=true;p.e.onclick=null;p.e.classList.remove('can');p.e.classList.toggle('turn',p==turn);p.e.classList.toggle('out',!p.own.length);
   const cards=p.pile.map((c,i)=>{const up=i>=p.pile.length-p.up,an=fresh==p&&(p.up?i==p.pile.length-p.up:i==p.pile.length-1)?'in':'';
    return up?`<div class="card up ${an} ${c=='j'?'bad':''}">${face(c)}</div>`:p.me?`<div class="card mine ${an} ${c=='j'?'bad':''}">${face(c)}</div>`:`<div class="card back ${an}">${icon('wave','#8d6fae')}</div>`}).join('');
   p.e.innerHTML=`<span class="sukaru-h"><i>${icon(p.icon,'#34235f')}</i>${p.name}<span class="sukaru-win" aria-label="成功${p.win}回">${[0,1].map(i=>icon('pearl',i<p.win?'var(--gold)':'#ffffff2e')).join('')}</span></span><span class="sukaru-pile">${cards}</span><span class="sukaru-s">${p.own.length?p.st||(p.me?`伏せた札 ${p.pile.length}枚`:`残り${p.own.length-p.pile.length}枚`):'脱落'}</span>`});
  handE.innerHTML='';hand(my).sort().forEach(c=>handE.append(el(`<button class="card ${c=='j'?'bad':''}" data-c="${c}" disabled aria-label="${c=='c'?'サンゴ':'毒クラゲ'}">${face(c)}</button>`)));
  handT.textContent=my.own.length?hand(my).length?'手札':'手札はありません':'脱落しました'};
 const lay=(p,c)=>{p.pile.push(c);sfx('play');draw(p)};
 // 自分の手札から1枚選ばせる
 const tapHand=(res)=>handE.querySelectorAll('.card').forEach(b=>{b.disabled=false;b.classList.add('can');b.onclick=()=>{sfx('select');res(b.dataset.c)}});
 // --- CPU の頭：自分の札と、枚数・宣言・みんなに見えた札だけを見る ---
 const cpuLay=(p,first)=>{const h=hand(p),lv=ctx.lvOf(p.i),r=u.random();if(!h.includes('j'))return 'c';if(!h.includes('c'))return 'j';
  if(lv==3)return r<(first?(ps.some(q=>q!=p&&q.win)&&!p.win?.4:p.win?.24:.32):.22)?'j':'c';
  return r<(first?lv==1?.22:.27+p.bluff*.4:.3)?'j':'c'};
 // q の次の札がサンゴらしい度合い
 const trust=(p,q,up=q.up)=>{const m=q.pile.length,s=q.own.length,r=m-up;
  if(ctx.lvOf(p.i)<3){let t=1-1/(s+.4)*.95;if(s==1)t=.5;if(q.bid)t+=.1;if(m>2)t-=.06;return Math.max(.3,Math.min(.92,t))}
  if(!r)return 0;
  let j=q.pj*(m>=s?1:1-.68*Math.pow(.72,m-1)); // 山のどこかにクラゲがある度合い
  const lr=q.bid?q.bid>total()*.55?.15:.5:q.pass?1.25:1;j=j*lr/(j*lr+1-j);j=j*r/m/(j*r/m+1-j);return 1-j/r};
 const chance=(p,k)=>{if(p.pile.slice(-k).includes('j'))return 0;let need=k-p.pile.length,pr=1;if(need<=0)return 1;const lv=ctx.lvOf(p.i);
  const pool=ps.filter(q=>q!=p&&q.pile.length).flatMap(q=>q.pile.map((_,i)=>lv==3?trust(p,q,i):trust(p,q)-i*.08)).sort((a,b)=>b-a);
  for(let i=0;i<need;i++)pr*=pool[i]??0;return pr};
 // つよい：勝ちに近い度合いを点にし、「挑戦する／任せる」の先を比べる
 const pw=(w,c)=>w>1?99:[0,.3,.6,.83,1][c]*(w?2:1);
 const share=(p,q,dw,dc)=>{if(q&&q.win+dw>1)return q==p?1:0;const f=x=>pw(x.win+(x==q?dw:0),x.own.length+(x==q?dc:0));return f(p)/ps.reduce((a,x)=>a+f(x),0)};
 const rival=(p,h,k)=>{ // h が k 枚めくりきれそうな度合い（自分の山の中身は知っている）
  let pr=1,need=k;for(let i=0;i<h.pile.length&&need;i++,need--)pr*=trust(p,h,i);
  const cs=ps.filter(q=>q!=h&&q.pile.length).flatMap(q=>q.pile.map((_,i)=>q==p?p.pile[p.pile.length-1-i]=='j'?.05:p.pile.slice(p.pile.length-1-i).includes('j')?.05:1:trust(p,q,i)));
  const av=cs.reduce((a,b)=>a+b,0)/Math.max(1,cs.length);return pr*Math.pow(av,need)};
 const cpuBid3=(p,min,max)=>{const now=share(p),rest=alive().filter(q=>q!=p&&!q.pass),h=bid?ps.find(q=>q.bid==bid):null;
  const lose=(q,k)=>{const r=rival(p,q,k);return r*share(p,q,1,0)+(1-r)*share(p,q,0,-1)};
  const stay=h?lose(h,bid):now+.012;let best=0,bv=stay;
  for(let v=min;v<=max;v++){const c=chance(p,v),mine=c*share(p,p,1,0)+(1-c)*share(p,p,0,-1);
   const up=v>=max?0:1-Math.pow(1-.5*Math.pow(1-v/max,.7),rest.length),oth=rest.length?rest.reduce((a,q)=>a+lose(q,Math.min(max,v+1)),0)/rest.length:0;
   const e=up*oth+(1-up)*(mine-(1-c)*.07)+(u.random()-.5)*.02;if(e>bv){bv=e;best=v}}
  return best};
 const cpuBid=(p,min,max)=>{ // 言う枚数。0 は言わない／降りる
  const lv=ctx.lvOf(p.i),j=p.pile.includes('j');if(lv==3)return cpuBid3(p,min,max);
  if(lv==1){if(j)return min==1&&max>1&&u.random()<.35?1:0; // よわい：はったりは「1枚」だけ。本気の時は欲ばって多めに言う
   let k=0;for(let i=min;i<=max;i++)if(chance(p,i)>=.05+u.random()*.2)k=i;return k&&u.random()<.9?k:0}
  if(j){const lim=Math.max(1,Math.floor(max*.55));return min<=lim&&min<max&&u.random()<p.bluff+.2?min:0}
  let k=0;for(let i=min;i<=max;i++)if(chance(p,i)>=p.nerve+(p.win?-.04:.04))k=i;
  return k?(u.random()<.65?min:min+u.rnd(k-min+1)):0};
 const cpuTurn=p=>{const h=hand(p),T=total();if(!h.length)return cpuBid(p,1,T)||1;
  if(ctx.lvOf(p.i)==3)return T>=alive().length&&cpuBid(p,1,T)||cpuLay(p);
  return u.random()<.16+.17*(p.pile.length-1)+.03*(T-n)&&cpuBid(p,1,T)||cpuLay(p)};
 const cpuFlip=(p,cs)=>{const lv=ctx.lvOf(p.i),w=cs.map(x=>[x,lv==3?trust(p,x)+u.random()*.02:lv==1?u.random():trust(p,x)-x.up*.05+u.random()*.12]).sort((a,b)=>b[1]-a[1]);return w[0][0].i};
 // --- 人の操作 ---
 const humanBid=(min,max,canLay,canPass)=>new Promise(r=>{let v=min;const end=x=>{act.innerHTML='';handE.querySelectorAll('.card').forEach(b=>{b.disabled=true;b.classList.remove('can');b.onclick=null});r(x)};act.innerHTML='';
  if(canPass){const b=el('<button class="btn sub">降りる</button>');b.onclick=()=>{sfx('select');end(0)};act.append(b)}
  const m=el('<button class="btn sub st" aria-label="減らす">−</button>'),go=el('<button class="btn" style="flex:2"></button>'),a=el('<button class="btn sub st" aria-label="増やす">＋</button>');
  const up=()=>{go.textContent=`${v}枚めくれる！`;m.disabled=v<=min;a.disabled=v>=max};m.onclick=()=>{v--;sfx('select');up()};a.onclick=()=>{v++;sfx('select');up()};go.onclick=()=>{sfx('play');end(v)};up();act.append(m,go,a);
  if(canLay)tapHand(c=>end(c))});
 const TR=(t,o)=>ctx.trace&&ctx.trace(t,{ps,bid,found,...o});if(ctx.trace)ctx.debug={trust,chance,cpuBid,cpuLay,cpuTurn,cpuFlip}; // 検査用
 let start=rnd(n),winner=null,round=0;
 const next=p=>{let i=p.i;do i=(i+1)%n;while(!ps[i].own.length);return ps[i]};
 while(!winner){
  round++;bid=0;found=0;phase='lay';turn=null;ps.forEach(p=>{p.pile=[];p.st='';p.up=0;p.bid=0;p.pass=false});draw();
  // 1 全員が1枚伏せる
  say(my.own.length?'最初の1枚を伏せます':'みんなが最初の1枚を選んでいます');
  await Promise.all(alive().map(async p=>{let c=await ctx.decide(p.i,()=>{sfx('turn');say('最初の1枚を選んで伏せてください');return new Promise(r=>tapHand(r))},()=>cpuLay(p,true));
   if(!p.own.includes(c))c=p.own[0];p.pile.push(c);p.st='伏せた';
   if(p.me){sfx('play');draw(p);if(alive().some(q=>!q.pile.length))say('ほかの人を待っています')}
   else{const e=p.e.querySelector('.sukaru-pile');if(e&&!e.children.length)e.append(el(`<div class="card back in">${icon('wave','#8d6fae')}</div>`));p.e.querySelector('.sukaru-s').textContent='伏せた'}}));
  ps.forEach(p=>p.st='');
  draw();turn=ps[start];TR('first',{start});say(`全員が1枚伏せました。${turn.name}から始めます`);await ctx.wait(1000);
  // 2 もう1枚か、宣言
  let holder=null;
  while(!holder){
   const p=turn,h=hand(p),T=total();draw();let v;
   if(!p.me)say(`${p.name}が考えています`);
   v=await ctx.decide(p.i,()=>{sfx('turn');say(h.length?'あなたの番。手札を1枚押して伏せるか、<br>めくれる枚数を宣言します':'あなたの番。手札がないので、<br>めくれる枚数を宣言します');return humanBid(1,T,h.length>0,false)},async()=>{await ctx.wait(750);return cpuTurn(p)});act.innerHTML='';
   if(!h.includes(v)&&!(Number.isInteger(v)&&v>=1&&v<=T))v=h[0]||1;
   if(typeof v=='string'){lay(p,v);TR('lay',{p,v});say(`${p.name}がもう1枚伏せました`);turn=next(p);await ctx.wait(650)}
   else{bid=v;TR('bid',{p,v});p.bid=v;p.st=`<b>${v}枚！</b>`;holder=p;sfx('play');say(`${p.name}「${v}枚めくれる！」`);draw();await ctx.wait(950)}
  }
  // 3 競り
  phase='bid';
  while(bid<total()&&alive().filter(p=>!p.pass).length>1){
   do turn=next(turn);while(turn.pass);
   if(turn==holder)break;
   const p=turn,T=total();draw();let v;
   if(!p.me)say(`${p.name}が考えています`);
   v=await ctx.decide(p.i,()=>{sfx('turn');say(`いまは${holder.name}の${bid}枚。<br>数を増やすか、降りるかを選んでください`);return humanBid(bid+1,T,false,true)},async()=>{await ctx.wait(700);return cpuBid(p,bid+1,T)});act.innerHTML='';
   if(!(Number.isInteger(v)&&v>bid&&v<=T))v=0;
   if(v){bid=v;TR('bid',{p,v});p.bid=v;holder.st=holder.bid+'枚と宣言';holder=p;p.st=`<b>${v}枚！</b>`;sfx('play');say(`${p.name}「${v}枚めくれる！」`)}
   else{p.pass=true;TR('pass',{p});p.st='降りた';say(`${p.name}は降りました`)}
   draw();await ctx.wait(750)}
  // 4 挑戦
  phase='flip';const c=turn=holder;let hit=null;c.st='<b>挑戦中</b>';draw();sfx('turn');say(`${c.name}の挑戦。${bid}枚めくります`);await ctx.wait(1100);
  const flip=async q=>{q.up++;const card=q.pile[q.pile.length-q.up];if(card=='c')found++;else hit=q;TR('flip',{c,q,card});sfx(card=='c'?'play':'bad');draw(q);say(card=='c'?`${q.name}の山はサンゴ。あと${bid-found}枚`:`${q.name}の山から毒クラゲ！`);await ctx.wait(card=='c'?700:1400)};
  while(found<bid&&!hit&&c.up<c.pile.length)await flip(c);
  while(found<bid&&!hit){const cs=ps.filter(q=>q!=c&&q.up<q.pile.length);let q;
   if(!c.me)say(`あと${bid-found}枚。${c.name}がめくる山を選んでいます`);
   const v=await ctx.decide(c.i,()=>{say(`あと${bid-found}枚。めくりたい山を押してください`);return new Promise(r=>cs.forEach(x=>{x.e.disabled=false;x.e.classList.add('can');x.e.onclick=()=>r(x.i)}))},()=>cpuFlip(c,cs));
   q=cs.find(x=>x.i===v)||cs[0];draw();
   await flip(q)}
  // 5 結末
  if(!hit){c.win++;sfx('good');c.st='<b>成功！</b>';if(c.up>=c.own.length)c.pj=0;say(`${c.name}の挑戦は成功！（${c.win}回目）`);draw();await ctx.wait(1700);if(c.win>=2)winner=c;start=c.i;TR('ok',{c,start,winner})}
  else{let lost;
   if(hit==c&&new Set(c.own).size>1){if(!c.me)say(`${c.name}が失う札を選んでいます`);
    lost=await ctx.decide(c.i,()=>ctx.ask('失う札を選んでください',[{t:`サンゴを1枚失う（いま${c.own.filter(x=>x=='c').length}枚）`,v:'c'},{t:'毒クラゲを失う',v:'j',sub:true}],'<p style="text-align:center;margin:0 0 14px">何を失ったかは、ほかの人には分かりません。</p>'),()=>c.own.length>2||ctx.lvOf(c.i)<3&&u.random()<.4?'c':'j');
    if(!c.own.includes(lost))lost=c.own[0]}
   else if(hit==c)lost=c.own[0];
   else lost=pick(c.own);
   c.pj*=hit==c?[0,0,.4,.75,.85][c.own.length]:1-1/c.own.length;
   TR('lose',{c,lost,hit});c.own.splice(c.own.indexOf(lost),1);c.st='<b>失敗</b>';c.pile=[];c.up=0;
   say(c.me?`${lost=='c'?'サンゴ':'毒クラゲ'}を1枚失いました。残り${c.own.length}枚`:`${c.name}は札を1枚失いました。残り${c.own.length}枚`);draw();await ctx.wait(1600);
   if(!c.own.length){c.outAt=round;say(`${c.name}は脱落です`);await ctx.wait(1200)}
   if(alive().length==1)winner=alive()[0];
   // 次に始める人：残っていれば本人。脱落したらクラゲの持ち主。自分のクラゲで脱落したら本人が選ぶ
   if(c.own.length)start=c.i;else if(hit!=c)start=hit.i;
   else if(!winner){if(!c.me)say(`${c.name}が、次に始める人を選んでいます`);const v=await ctx.decide(c.i,()=>ctx.ask('次に始める人は？',alive().map(p=>({t:p.name,v:p.i}))),()=>u.pick(alive()).i);
    start=ps[v]&&ps[v].own.length?v:alive()[0].i;if(!c.me){say(`${c.name}は、次に始める人に${ps[start].name}を選びました`);await ctx.wait(1200)}}
   TR('ng',{c,hit,start,winner})}
 }
 const o=[...ps].sort((a,b)=>(b==winner)-(a==winner)||b.win-a.win||b.own.length-a.own.length||(b.outAt||99)-(a.outAt||99)||a.i-b.i);
 ctx.result({title:winner.me?'あなたの勝ち':winner.name+'の勝ち',rows:o.map((p,i)=>({seat:p.i,rank:i+1,name:p.name,score:p.own.length?`成功${p.win}回・札${p.own.length}枚`:'脱落',me:p.me})),note:winner.win>=2?'2回めくりきりました':'最後のひとりになりました'});
}});
})();
