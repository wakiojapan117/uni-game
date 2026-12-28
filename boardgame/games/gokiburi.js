/* ごーきぶりポーカー：伏せた札のうそを見ぬき、押しつけ合う */
(()=>{
// 相手の名前（カニ・タコなど）と重ならない8種
const K=[['fish','イワシ','#a9c0dc'],['whale','クジラ','#8fa9d8'],['shark','サメ','#9fb0b8'],['jelly','クラゲ','#cbb4e0'],['coral','サンゴ','#e8a29c'],['shell','貝','#efc592'],['urchin','ウニ','#c78fae'],['horse','タツノコ','#a5c4a0']];
const CSS=`
.gokiburi-msg{height:48px;display:grid;place-items:center;text-align:center;font-weight:700;line-height:1.35;flex:none}
.gokiburi-ps{display:grid;grid-template-columns:1fr 1fr;gap:6px;flex:none}
.gokiburi-p{background:#2a2358d9;border-radius:12px;padding:5px 5px 4px;text-align:left;width:100%;transition:background .2s,opacity .2s;min-height:62px}
.gokiburi-p.me{box-shadow:inset 0 0 0 2px var(--sand)}.gokiburi-p.turn{background:#6d4f9e}.gokiburi-p.can{box-shadow:0 0 0 3px var(--gold)}.gokiburi-p.can:active{background:#8063b3}.gokiburi-p.seen{opacity:.55}
.gokiburi-h{display:flex;align-items:center;gap:5px;font-weight:700;font-size:13px;line-height:1.2;white-space:nowrap}.gokiburi-h i{width:22px;height:22px;border-radius:50%;background:var(--c);display:grid;place-items:center}.gokiburi-h i svg{width:76%}.gokiburi-h small{margin-left:auto;font-size:11.5px;color:var(--mist);font-weight:500}
.gokiburi-k{display:grid;grid-template-columns:repeat(8,1fr);gap:2px;margin-top:4px}.gokiburi-k span{border-radius:6px;display:grid;justify-items:center;font-size:12px;font-weight:900;line-height:1.15;padding:2px 0 1px;color:#9080b5}.gokiburi-k svg{width:16px;display:block}
.gokiburi-k .h{background:#ffffff1f;color:var(--cream)}.gokiburi-k .d{background:var(--coral);color:var(--deep)}.gokiburi-k .new{animation:rise .3s both}
.gokiburi-mid{flex:1;min-height:84px;display:flex;align-items:center;justify-content:center;gap:14px}
.gokiburi-mid .card{width:56px;height:78px;aspect-ratio:auto;align-content:center;font-size:11px;line-height:1.2}.gokiburi-mid .card svg{width:36px;margin:auto}
.gokiburi-say{font-weight:700;font-size:14px;line-height:1.4;color:var(--mist)}.gokiburi-say b{display:flex;align-items:center;gap:6px;font-size:21px;color:var(--cream);font-weight:900}.gokiburi-say b svg{width:28px}
.gokiburi-pad{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;flex:none}
.gokiburi-pad button{height:48px;border-radius:11px;background:#ffffff17;display:flex;align-items:center;justify-content:center;gap:4px;font-weight:700;font-size:11.5px;white-space:nowrap;transition:background .12s,opacity .2s}
.gokiburi-pad svg{width:19px;flex:none}.gokiburi-pad u{text-decoration:none;font-size:15px;font-weight:900}.gokiburi-pad .z{opacity:.32}.gokiburi-pad .can{background:var(--cream);color:var(--ink)}.gokiburi-pad .can:active{background:var(--sand)}
.gokiburi-act{height:52px;margin-top:8px;flex:none;gap:8px}.gokiburi-act .btn{padding:4px 6px;white-space:nowrap}`;
SEA.add({id:'gokiburi',name:'ごーきぶりポーカー',kind:'card',icon:'crab',color:'var(--rose)',people:'1〜6人',min:2,max:6,total:4,
rules:['札を1枚伏せて誰かに渡し、「これはサメ」などと言います。うそでもかまいません。','渡された人は「本当」か「うそ」かを当てます。','外れたら自分が、当たったら渡した人が、その札を表にして引き取ります。','当てずに中を見て、まだ受け取っていない人へ回すこともできます。','札を引き取った人が、次に渡す人です。','同じ生き物が4枚並ぶか、渡す札がなくなった人の負け。負けるのは1人だけです。','2人で遊ぶ時は、10枚を抜いて始めます。見て回すことはできず、5枚で負けです。'],
async start(ctx){
 const {root,el,icon,rnd,shuffle,sfx,u}=ctx,n=ctx.n,two=n==2,LIM=two?5:4,off=rnd(n), // 余りも全部配る。1枚多い人は毎回変わる
  deck=shuffle(K.flatMap((_,k)=>Array(8).fill(k))).slice(two?10:0);
 const ps=ctx.players().map((p,i)=>({...p,hand:deck.filter((_,j)=>(j+off)%n==i),up:Array(8).fill(0),lie:.4+u.random()*.25,told:0,lied:0})),my=ps[ctx.me]; // told/lied=表になって分かった本当とうその回数
 root.append(el(`<style id="css-gokiburi">${CSS}</style>`));
 const msgE=el('<div class="gokiburi-msg" aria-live="polite"></div>'),box=el('<div class="gokiburi-ps"></div>'),mid=el('<div class="gokiburi-mid"></div>'),pad=el('<div class="gokiburi-pad"></div>'),act=el('<div class="gokiburi-act row"></div>');
 root.append(msgE,box,mid,pad,act);
 [...ps.slice(ctx.me),...ps.slice(0,ctx.me)].forEach(p=>{p.e=el(`<button class="gokiburi-p ${p.me?'me':''}" style="--c:${p.color}" disabled></button>`);box.append(p.e)});
 if(n%2)my.e.style.gridColumn='1/-1';
 const say=t=>msgE.innerHTML=t,ic=k=>icon(K[k][0],K[k][2]),dark=k=>icon(K[k][0],'#43306f'),nm=k=>K[k][1];
 let turn=null,seen=[];
 const draw=(who,k)=>ps.forEach(p=>{p.e.disabled=true;p.e.onclick=null;p.e.classList.remove('can');p.e.classList.toggle('turn',p==turn);p.e.classList.toggle('seen',seen.includes(p)&&p!=turn);
  p.e.innerHTML=`<span class="gokiburi-h"><i>${icon(p.icon,'#34235f')}</i>${p.name}<small>手札${p.hand.length}</small></span><span class="gokiburi-k">${p.up.map((c,j)=>`<span class="${c>=LIM-1?'d':c?'h':''} ${p==who&&j==k?'new':''}" aria-label="${nm(j)}${c}枚">${icon(K[j][0],c>=LIM-1?'#17143a':c?K[j][2]:'#7a69a6')}${c}</span>`).join('')}</span>`});
 // 下の8種：手札の枚数を常に見せ、渡す札・言う名前を選ぶ所にもなる
 const pads=(on,mode,out)=>{pad.innerHTML='';K.forEach((x,k)=>{const c=my.hand.filter(h=>h==k).length-(k===out),ok=on&&(mode=='say'||c),b=el(`<button class="${ok?'can':''} ${!ok&&!c?'z':''}" ${ok?'':'disabled'}>${ok?dark(k):ic(k)}<span>${x[1]}</span>${mode=='say'?'':`<u>${c}</u>`}</button>`);if(ok)b.onclick=()=>{sfx('select');on(k)};pad.append(b)})};
 const center=(card,face,from,to,claim,anim)=>mid.innerHTML=card==null&&!face&&!from?'':`<div class="card ${face?'':'back'} ${anim?'in':''}">${face?dark(card)+nm(card):icon('wave','#8d6fae')}</div><div class="gokiburi-say">${to?`${from.name} → ${to.name}`:`${from.name}が渡す札`}${claim!=null?`<b>「${ic(claim)}${nm(claim)}」</b>`:''}</div>`;
 const buttons=(list)=>new Promise(r=>{act.innerHTML='';list.forEach(([t,v,c])=>{const b=el(`<button class="btn ${c||''}">${t}</button>`);b.onclick=()=>{sfx('select');act.innerHTML='';r(v)};act.append(b)})});
 // --- CPU：表の札と自分の手札、自分が見た札だけを使う ---
 let aims=[],by=[]; // 最近ねらわれた人と、いまの札について言った人（どちらも全員に見えている）
 const shown=j=>ps.reduce((a,x)=>a+x.up[j],0),G=two?1:.4,
  harm=(q,j)=>(two?[.6,.8,1.2,2.6,9]:[.6,1,2.4,9])[Math.min(q.up[j],LIM-1)];
 // 同じ人ばかりねらわない：2回続けて、または最近の割合が多すぎる人は外す
 const fair=cs=>{if(cs.length<2)return cs;const r=aims.slice(-2*n),l=aims.slice(-2),o=cs.filter(q=>!(l.length==2&&l.every(i=>i==q.i))&&r.filter(i=>i==q.i).length<4);return o.length?o:cs};
 const target=(p,k,cs)=>{cs=fair(cs);return ctx.lvOf(p.i)==1?u.pick(cs):cs.map(q=>[q,q.up[k]*1.1+Math.max(...q.up)*.3+u.random()*2.4]).sort((a,b)=>b[1]-a[1])[0][0]};
 const claimFor=(p,k,q,prev)=>{const lv1=ctx.lvOf(p.i)==1;if(u.random()>(lv1?.28:p.lie))return k;const o=K.map((_,j)=>j).filter(j=>j!=k&&shown(j)<7);if(lv1)return o.length?u.pick(o):k;if(prev!=null&&prev!=k&&u.random()<.5)return prev;return o.length?o.map(j=>[j,q.up[j]*.5+u.random()*3]).sort((a,b)=>b[1]-a[1])[0][0]:k};
 // つよい：相手から見た残り枚数で「本当と言いそうか」を読み、札・相手・言う名前をまとめて選ぶ
 const plan=(p,kinds,cs)=>{let best=null;for(const q of fair(cs))for(const k of kinds)for(let c=0;c<8;c++){const left=8-shown(c);if(c!=k&&left<1)continue;
   const mine=p.hand.filter(h=>h==c).length+(c==k),unk=ps.reduce((a,x)=>a+(x==p?0:x.hand.length),0)||1,hid=left-Math.max(0,left-mine)*q.hand.length/unk;
   const yes=Math.max(.12,Math.min(.88,.5+(hid-5.1)*.1)),right=c==k?yes:1-yes;
   const v=(1-right)*G*harm(q,k)-right*harm(p,k)+u.random()*.35;if(!best||v>best.v)best={v,k,q,claim:c}}return best};
 const cpuGive=p=>{const cs=ps.filter(q=>q!=p),kinds=[...new Set(p.hand)],lv=ctx.lvOf(p.i);if(lv==3)return plan(p,kinds,cs);
  const k=lv==1?u.pick(p.hand):kinds.map(k=>[k,Math.max(...cs.map(q=>q.up[k]))-p.up[k]*.4+u.random()*2.2]).sort((a,b)=>b[1]-a[1])[0][0],q=target(p,k,cs);return{k,q,claim:claimFor(p,k,q)}};
 const cpuPass=(p,k,rest,prev)=>{if(ctx.lvOf(p.i)==3)return plan(p,[k],rest);const q=target(p,k,rest);return{q,claim:claimFor(p,k,q,prev)}};
 // つよい：残り枚数・言った人の順番・それぞれのうその割合から、中身の見込みを種類ごとに出す
 const post=(q,hist)=>{const w=K.map((_,j)=>{let v=Math.max(0,8-shown(j)-q.hand.filter(h=>h==j).length)*(1+.2*Math.max(...ps.filter(x=>x!=ps[by[0]]).map(x=>x.up[j])));
   hist.forEach((c,i)=>{const a=ps[by[i]],L=a?(3.1+a.lied)/(6+a.lied+a.told):.52,prev=hist[i-1];v*=c==j?1-L:L*(prev!=null&&prev!=j?(c==prev?.55:.45/6):1/7)});return v}),t=w.reduce((a,b)=>a+b,0);return t?w.map(x=>x/t):w.map((_,j)=>+(j==hist[hist.length-1]))};
 const pTrue=(p,claim,hist)=>{if(ctx.lvOf(p.i)==3)return post(p,hist)[claim];if(ctx.lvOf(p.i)==1)return u.random()<.6?.7:.3;
  const hid=8-shown(claim)-p.hand.filter(h=>h==claim).length;if(hid<=0)return 0;
  let t=.46+(hid-4)*.035;if(hist.length>1&&hist.every(c=>c==claim))t+=.07;if(p.up[claim]>=LIM-2)t+=.05;return Math.max(.08,Math.min(.9,t+(u.random()-.5)*.35))};
 const cpuJudge=(q,claim,hist,from,rest)=>{const lv=ctx.lvOf(q.i);
  if(lv==3){const w=post(q,hist);let yes=0,no=0,see=0;w.forEach((x,j)=>{const m=x*harm(q,j),f=x*G*harm(from,j);if(j==claim){yes-=f;no+=m}else{yes+=m;no-=f}if(rest.length)see+=.52*m-.48*x*G*rest.reduce((a,r)=>a+harm(r,j),0)/rest.length});
   return rest.length&&see+u.random()*.1<Math.min(yes,no)?'p':yes<=no}
  if(lv==1&&rest.length&&u.random()<.25)return 'p';
  const t=pTrue(q,claim,hist),sure=Math.abs(t-.5);return lv==2&&rest.length&&sure<.4&&u.random()<(sure<.1?.42:.18)?'p':t>=.5};
 const humanTarget=cs=>new Promise(r=>{cs.forEach(q=>{q.e.disabled=false;q.e.classList.add('can');q.e.onclick=()=>{sfx('select');cs.forEach(x=>{x.e.disabled=true;x.e.classList.remove('can');x.e.onclick=null});r(q)}})});
 const humanSay=async(k,q,out)=>{say(`${q.name}に何と言いますか。うそでもかまいません`);const c=await new Promise(r=>pads(r,'say'));pads(null,'',out);return c};
 const T=(t,o)=>ctx.trace&&ctx.trace(t,{ps,...o});if(ctx.trace)ctx.debug={pTrue,cpuGive,cpuJudge,cpuPass}; // 検査用
 let giver=ps[rnd(n)],loser=null,why='';pads();T('deal');
 while(!loser){
  turn=giver;seen=[];draw();
  if(!giver.hand.length){loser=giver;why='渡す札がなくなりました';T('lose',{loser,k:null});say(`${giver.name}は渡す札がありません`);await ctx.wait(1500);break}
  let k,q,claim;const hist=[];by=[giver.i];center(null);
  if(!giver.me)say(`${giver.name}が渡す札を選んでいます`);
  const g=await ctx.decide(giver.i,async()=>{sfx('turn');say('あなたが渡す番。手札から1枚選んでください');const k=await new Promise(r=>pads(r));pads(null,'',k);center(k,true,giver,null,null,true);
    say(`${nm(k)}を渡します。<br>渡す相手を押してください`);const q=await humanTarget(ps.filter(p=>p!=giver));center(k,true,giver,q);return[k,q.i,await humanSay(k,q,k)]},
   async()=>{await ctx.wait(850);const x=cpuGive(giver);return[x.k,x.q.i,x.claim]});
  [k,q,claim]=Array.isArray(g)?g:[];if(!giver.hand.includes(k))k=giver.hand[0];q=ps[q];if(!q||q==giver)q=ps[(giver.i+1)%n];if(!K[claim])claim=k;
  giver.hand.splice(giver.hand.indexOf(k),1);aims.push(q.i);pads();draw();
  let from=giver;seen=[giver];T('give',{giver,q,k,claim});let verdict;
  while(true){
   hist.push(claim);turn=q;draw();const know=seen.includes(my);center(k,know,from,q,claim,true);sfx('play');
   const rest=ps.filter(p=>p!=q&&!seen.includes(p));let v;
   if(!q.me)say(`${from.name}「これは${nm(claim)}」<br>${q.name}が考えています`);
   v=await ctx.decide(q.i,()=>{sfx('turn');say(`${from.name}は「${nm(claim)}」と言っています。<br>${rest.length?'当てるか、見て回すか選びます':two?'本当か、うそか、当ててください':'最後の人なので、必ず当てます'}`);return buttons([['本当',true],['うそ',false],...(rest.length?[['見て回す','p','sub']]:[])])},
    async()=>{await ctx.wait(1300);return cpuJudge(q,claim,hist,from,rest)});
   act.innerHTML='';if(v==='p'&&!rest.length)v=true;
   if(v!=='p'){verdict=v===true;break}
   seen.push(q);
   if(!q.me)say(`${q.name}は中を見て、ほかの人へ回します`);
   const o=await ctx.decide(q.i,async()=>{draw();center(k,true,q,null,null,true);say(`中身は${nm(k)}でした。<br>回す相手を押してください`);const x=await humanTarget(rest);center(k,true,q,x);return[x.i,await humanSay(k,x)]},
    async()=>{await ctx.wait(1000);const x=cpuPass(q,k,rest,claim);return[x.q.i,x.claim]});
   let[nq,nc]=Array.isArray(o)?o:[];nq=rest.find(x=>x.i===nq)||rest[0];if(!K[nc])nc=k;by.push(q.i);aims.push(nq.i);pads();draw();
   T('pass',{q,nq,nc,k});from=q;q=nq;claim=nc}
  // 判定
  say(`${q.name}「${verdict?'本当':'うそ'}だと思う」`);await ctx.wait(900);
  const truth=k==claim,right=verdict==truth,taker=right?from:q;center(k,true,from,q,claim,true);
  taker.up[k]++;by.forEach((i,j)=>hist[j]==k?ps[i].told++:ps[i].lied++);T('judge',{from,q,k,claim,verdict,taker});turn=taker;seen=[];draw(taker,k);sfx(taker.me?'bad':'good');
  say(`中身は${nm(k)}。${q.name}の予想は${right?'当たり':'外れ'}。<br>${taker.name}が引き取ります`);
  if(taker.up[k]>=LIM){loser=taker;why=`${nm(k)}が${LIM}枚そろいました`;T('lose',{loser,k});await ctx.wait(1700);break}
  if(taker.up[k]==LIM-1){await ctx.wait(1500);say(`${taker.name}の${nm(k)}が${LIM-1}枚。あと1枚で負けです`)}
  await ctx.wait(1700);giver=taker;
 }
 const mx=p=>Math.max(...p.up),sm=p=>p.up.reduce((a,b)=>a+b,0),o=[...ps].sort((a,b)=>(a==loser)-(b==loser)||mx(a)-mx(b)||sm(a)-sm(b)||a.i-b.i),same=(a,b)=>(a==loser)==(b==loser)&&mx(a)==mx(b)&&sm(a)==sm(b);
 ctx.result({title:loser.me?'あなたの負け':loser.name+'の負け',rows:o.map(p=>({seat:p.i,rank:1+o.findIndex(q=>same(p,q)),name:p.name+(p==loser?'（負け）':''),score:`表の札${sm(p)}枚`,me:p.me})),note:`${loser.name}：${why}`});
}});
})();
