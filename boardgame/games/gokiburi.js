/* ごーきぶりポーカー：伏せた札のうそを見ぬき、押しつけ合う */
(()=>{
// 相手の名前（カニ・タコなど）と重ならない8種
const K=[['fish','イワシ','#a9c0dc'],['whale','クジラ','#8fa9d8'],['shark','サメ','#9fb0b8'],['jelly','クラゲ','#cbb4e0'],['coral','サンゴ','#e8a29c'],['shell','貝','#efc592'],['urchin','ウニ','#c78fae'],['horse','タツノコ','#a5c4a0']];
const PC=['#ea7751','#2b93a3','#8877bc','#4a515c','#c4648a','#d29a2e'],IMG=n=>`img/gokiburi/${n}.webp?v=01011930`; // 絵は Blender で描いた厚い札。札の幅は絵の幅の 1/1.4
const CSS=`
.gokiburi-msg{flex:none;height:60px;display:flex;flex-direction:column;justify-content:center;text-align:center}.gokiburi-msg b{font-size:21px;line-height:1.3;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.gokiburi-msg b.l{font-size:18px}.gokiburi-msg span{font-size:13px;line-height:1.35;min-height:1.35em;font-weight:700;color:var(--sub);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.gokiburi-msg.go>*{animation:gokiburi-t .24s ease-out both}@keyframes gokiburi-t{from{opacity:0;transform:translateY(6px)}}
.gokiburi-ps{display:grid;grid-template-columns:1fr 1fr;gap:8px;flex:none}.gokiburi-ps.one{grid-template-columns:1fr}
.gokiburi-p{--t:27px;--o:4px;--sl:37px;position:relative;container-type:inline-size;background:#fff;border-radius:17px;box-shadow:var(--sh);padding:5px 6px 6px;text-align:left;width:100%;transition:opacity .25s,background .15s}
.gokiburi-p::after{content:"";position:absolute;inset:-2px;border-radius:19px;border:3px solid #ea7751;opacity:0;transition:opacity .18s;pointer-events:none}.gokiburi-p.can::after{opacity:1;animation:gokiburi-c 1.3s ease-in-out infinite}@keyframes gokiburi-c{50%{opacity:.35}}.gokiburi-p.can:active{background:#dbe4ec}.gokiburi-p.seen>*{opacity:.5}.gokiburi-p.fly{z-index:6}
.gokiburi-h{display:flex;align-items:center;gap:5px;height:23px;margin-bottom:4px;padding:0 7px 0 2px;border-radius:12px;font-weight:800;font-size:13px;white-space:nowrap;transition:background .25s,color .25s,opacity .25s}.gokiburi-h i{flex:none;width:20px;height:20px;border-radius:50%;background:var(--c);display:grid;place-items:center;transition:background .25s}.gokiburi-h i svg{width:76%}.gokiburi-h b{font-weight:800;overflow:hidden;text-overflow:ellipsis}.gokiburi-h small{margin-left:auto;flex:none;font-size:12px;color:var(--sub);font-weight:700}
.gokiburi-p.turn .gokiburi-h{background:var(--c);color:#fff}.gokiburi-p.turn .gokiburi-h i{background:#ffffff40}.gokiburi-p.turn small{color:#fff}
.gokiburi-k{display:grid;grid-template-columns:repeat(4,1fr);gap:3px;transition:opacity .25s}@container (min-width:300px){.gokiburi-k{grid-template-columns:repeat(8,1fr)}}
.gokiburi-k>span{position:relative;height:var(--sl);border-radius:9px;background:#e6eef4;box-shadow:inset 0 1px 2px #3f547326;transition:background .3s}.gokiburi-k svg{position:absolute;inset:0;margin:auto;width:20px;opacity:.85}
.gokiburi-k img{position:absolute;width:calc(var(--t)*1.4);max-width:none;left:calc(50% - var(--t)*.7 + var(--o)*(var(--j) - (var(--n) - 1)/2));top:calc(50% - var(--t)*.7 - 2px);filter:drop-shadow(-1px 1.5px 1px #3f547359);pointer-events:none}
.gokiburi-k u{position:absolute;right:-1px;bottom:-2px;min-width:16px;height:16px;padding:0 3px;border-radius:8px;background:#2f3640;color:#fff;text-decoration:none;font-size:12px;line-height:16px;font-weight:800;text-align:center}
.gokiburi-k .d{background:#fbd9cf;box-shadow:inset 0 0 0 2px #e0553d}.gokiburi-k .d u{background:#d8452c}
.gokiburi-mid{flex:1;min-height:84px;display:flex;align-items:center;justify-content:center;gap:16px;--m:min(96px,23vw)}
.gokiburi-c{position:relative;flex:none;width:var(--m);height:calc(var(--m)*1.06)}.gokiburi-c span{position:absolute;inset:0}.gokiburi-c img{position:absolute;width:140%;left:-20%;top:50%;transform:translateY(-50%);pointer-events:none;max-width:none}.gokiburi-c .sh{width:240%;left:-70%;opacity:.42}
.gokiburi-say{display:grid;gap:7px;justify-items:start}.gokiburi-w{display:flex;align-items:center;gap:5px;font-weight:800;font-size:14px;white-space:nowrap}.gokiburi-w i{width:22px;height:22px;border-radius:50%;background:var(--c);display:grid;place-items:center}.gokiburi-w i svg{width:76%}.gokiburi-w em{font-style:normal;color:var(--sub);padding:0 2px}
.gokiburi-b{position:relative;display:flex;align-items:center;gap:6px;background:#fff;box-shadow:var(--sh);border-radius:16px;padding:7px 15px 7px 9px;font-size:20px;font-weight:800;line-height:1.2;white-space:nowrap;transform-origin:0 50%}.gokiburi-b::before{content:"";position:absolute;left:-6px;top:calc(50% - 7px);border:7px solid transparent;border-right-color:#fff;border-left:0}.gokiburi-b img{width:40px;margin:-4px -5px}.gokiburi-b.pop{animation:gokiburi-p .34s .12s cubic-bezier(.3,1.5,.5,1) both}@keyframes gokiburi-p{from{opacity:0;transform:scale(.6)}}
.gokiburi-v{position:absolute;left:calc(100% - 9px);top:calc(50% - 13px);height:26px;padding:0 10px;border-radius:13px;background:#2b93a3;color:#fff;font-size:14px;line-height:26px;animation:gokiburi-p .32s .42s cubic-bezier(.3,1.5,.5,1) both;transform-origin:50% 50%}.gokiburi-v.x{background:#d8452c}
.gokiburi-pad{display:grid;grid-template-columns:repeat(4,1fr);gap:7px;flex:none}
.gokiburi-pad button{position:relative;height:56px;border-radius:16px;background:#fff;box-shadow:var(--sh);display:flex;align-items:center;padding:0 2px 0 0;transition:background .12s,opacity .2s}.gokiburi-pad img{flex:none;width:46px;margin:0 -6px 0 -2px;filter:drop-shadow(-1px 2px 1px #3f547350)}.gokiburi-pad span{flex:1;text-align:center;font-weight:800;font-size:11.5px;letter-spacing:-.03em;line-height:1.3;white-space:nowrap}.gokiburi-pad u{display:block;text-decoration:none;font-size:18px;line-height:1.15;font-weight:800}
.gokiburi-pad .z{opacity:.38}.gokiburi-pad .can{box-shadow:inset 0 0 0 2.5px #ea7751,var(--sh)}.gokiburi-pad .can:active{background:#dbe4ec}.gokiburi-pad s{position:absolute;left:5px;top:-7px;text-decoration:none;font-size:11.5px;line-height:17px;font-weight:800;border-radius:9px;padding:0 7px;background:#2f3640;color:#fff}
.gokiburi-act{height:54px;margin-top:9px;flex:none;gap:8px}.gokiburi-act .btn{padding:4px 6px;white-space:nowrap;min-height:0;font-weight:800;font-size:18px;border-radius:18px}
@media(max-height:700px){.gokiburi-msg{height:46px}.gokiburi-msg b{font-size:18px}.gokiburi-msg b.l{font-size:16px}.gokiburi-ps{gap:6px}.gokiburi-p{--t:22px;--o:3.6px;--sl:29px;padding:4px 5px 5px}.gokiburi-h{height:20px;margin-bottom:3px}.gokiburi-h i{width:18px;height:18px}.gokiburi-k svg{width:17px}.gokiburi-mid{--m:60px;min-height:74px}.gokiburi-pad{gap:5px}.gokiburi-pad button{height:45px;border-radius:13px}.gokiburi-pad img{width:42px}.gokiburi-pad u{font-size:16px}.gokiburi-act{height:46px;margin-top:6px}.gokiburi-b{font-size:17px;padding:4px 12px 4px 8px}}
@media(min-height:760px){.gokiburi-ps.one .gokiburi-p{--t:32px;--o:3px;--sl:50px}.gokiburi-ps.one .gokiburi-k svg{width:23px}}
@media(min-width:700px) and (min-height:760px){.gokiburi-p{--t:30px;--sl:44px}.gokiburi-ps.one .gokiburi-p{--t:42px;--o:7px;--sl:58px}.gokiburi-mid{--m:116px}.gokiburi-b{font-size:24px}.gokiburi-b img{width:52px}.gokiburi-w{font-size:17px}.gokiburi-pad span{font-size:15px}.gokiburi-pad button{padding-left:22px}}`;
SEA.add({id:'gokiburi',name:'ごーきぶりポーカー',kind:'card',icon:'crab',color:'var(--rose)',people:'1〜6人',min:2,max:6,total:4,
rules:['札を1枚伏せて誰かに渡し、「これはサメ」などと言います。うそでもかまいません。','渡された人は「本当」か「うそ」かを当てます。','外れたら自分が、当たったら渡した人が、その札を表にして引き取ります。','当てずに中を見て、まだ受け取っていない人へ回すこともできます。','札を引き取った人が、次に渡す人です。','同じ生き物が4枚並ぶか、渡す札がなくなった人の負け。負けるのは1人だけです。','2人で遊ぶ時は、10枚を抜いて始めます。見て回すことはできず、5枚で負けです。'],
async start(ctx){
 const {root,el,icon,rnd,shuffle,sfx,u}=ctx,n=ctx.n,two=n==2,LIM=two?5:4,off=rnd(n), // 余りも全部配る。1枚多い人は毎回変わる
  deck=shuffle(K.flatMap((_,k)=>Array(8).fill(k))).slice(two?10:0);
 const ps=ctx.players().map((p,i)=>({...p,color:PC[i],hand:deck.filter((_,j)=>(j+off)%n==i),up:Array(8).fill(0),lie:.4+u.random()*.25,told:0,lied:0})),my=ps[ctx.me]; // told/lied=表になって分かった本当とうその回数
 root.append(el(`<style id="css-gokiburi">${CSS}</style>`));
 const msgE=el('<div class="gokiburi-msg lite" aria-live="polite"><b></b><span></span></div>'),box=el(`<div class="gokiburi-ps ${n<4?'one':''}"></div>`),mid=el('<div class="gokiburi-mid"></div>'),pad=el('<div class="gokiburi-pad"></div>'),act=el('<div class="gokiburi-act row"></div>');
 root.append(msgE,box,mid,pad,act);
 [...ps.slice(ctx.me),...ps.slice(0,ctx.me)].forEach(p=>{p.e=el(`<button class="gokiburi-p ${p.me?'me':''}" style="--c:${p.color}" disabled></button>`);box.append(p.e)});
 if(n==5)my.e.style.gridColumn='1/-1';
 const still=ctx.auto||matchMedia('(prefers-reduced-motion:reduce)').matches,anim=(e,k,o)=>still||ctx.ff||!e||!e.animate?null:e.animate(k,{fill:'backwards',easing:'cubic-bezier(.3,.7,.3,1)',...o});
 [...K.keys()].forEach(i=>new Image().src=IMG('k'+i));new Image().src=IMG('bk');
 let said='';const say=(t,s='')=>{if(said==t+s)return;said=t+s;const [a,b]=msgE.children;a.textContent=t;a.className=t.length>14?'l':'';b.textContent=s;msgE.classList.remove('go');void msgE.offsetWidth;msgE.classList.add('go')},nm=k=>K[k][1];
 let turn=null,seen=[];
 const draw=()=>ps.forEach(p=>{p.e.disabled=true;p.e.onclick=null;p.e.classList.remove('can');p.e.classList.toggle('turn',p==turn);p.e.classList.toggle('seen',seen.includes(p)&&p!=turn);
  p.e.innerHTML=`<span class="gokiburi-h"><i>${icon(p.icon,'#fff')}</i><b>${p.name}</b><small>手札 ${p.hand.length}</small></span><span class="gokiburi-k">${p.up.map((c,j)=>`<span class="${c>=LIM-1?'d':''}" style="--n:${c}" aria-label="${nm(j)}${c}枚">${c?Array.from({length:c},(_,x)=>`<img src="${IMG('k'+j)}" style="--j:${x}" alt="">`).join('')+`<u>${c}</u>`:icon(K[j][0],'#c2d0dd')}</span>`).join('')}</span>`});
 // 下の8種：手札の枚数を常に見せ、渡す札・言う名前を選ぶ所にもなる
 const pads=(on,mode,out)=>{pad.innerHTML='';K.forEach((x,k)=>{const c=my.hand.filter(h=>h==k).length-(k===out),ok=on&&(mode=='say'||c),b=el(`<button class="${ok?'can':''} ${!ok&&!c?'z':''}" ${ok?'':'disabled'}><img src="${IMG('k'+k)}" alt=""><span>${x[1]}${mode=='say'?'':`<u>${c}</u>`}</span>${mode=='say'&&k===out?'<s>中身</s>':''}</button>`);if(ok)b.onclick=()=>{sfx('select');src=b.firstChild.getBoundingClientRect();on(k)};pad.append(b)})};
 // まん中の札。src=飛んでくる元（押した札や、渡した人の前）。裏→表に変わる時は、持ち上がってめくれる
 let src=null,cur=null;const who=p=>`<i style="--c:${p.color}">${icon(p.icon,'#fff')}</i>${p.name}`,mv=(a,b)=>`translate(${a.x+a.width/2-b.x-b.width/2}px,${a.y+a.height/2-b.y-b.height/2}px) scale(${a.width/b.width})`;
 const center=(card,face,from,to,claim,fly,res)=>{const old=cur,a=fly===true?from.e.querySelector('i').getBoundingClientRect():fly||null;if(!from){mid.innerHTML='';cur=null;return}
  const f=face?'k'+card:'bk',nc=!old||old.claim!==claim||old.from!==from;mid.innerHTML=`<div class="gokiburi-c"><img class="sh" src="${IMG('sh')}" alt=""><span><img src="${IMG(f)}" alt="${face?nm(card):'伏せた札'}"></span></div><div class="gokiburi-say"><div class="gokiburi-w">${who(from)}${to?`<em>→</em>${who(to)}`:'<em>が渡す札</em>'}</div>${claim!=null?`<div class="gokiburi-b ${nc?'pop':''}"><img src="${IMG('k'+claim)}" alt="">${nm(claim)}${res?`<span class="gokiburi-v ${res=='本当'?'':'x'}">${res}</span>`:''}</div>`:''}</div>`;
  cur={f,from,claim};const c=mid.querySelector('.gokiburi-c'),t=c.lastChild,sh=c.firstChild;if(still||ctx.ff)return;
  if(a){c.style.zIndex=8;anim(t,[{transform:mv(a,t.getBoundingClientRect())},{transform:'translateY(-14%) scale(1.06)',offset:.72},{transform:'none'}],{duration:480});anim(sh,[{opacity:0},{opacity:0,offset:.6},{opacity:.42}],{duration:480})}
  else if(old&&old.f!=f){const im=t.firstChild;im.src=IMG(old.f);anim(t,[{transform:'none'},{transform:'translateY(-22%) scale(.04,1.12)',offset:.45,easing:'cubic-bezier(.2,.7,.4,1)'},{transform:'translateY(-10%) scale(1.06)',offset:.75},{transform:'none'}],{duration:520});ctx.later(()=>im.src=IMG(f),232)}};
 // 中をのぞく：札の手前だけ少し持ち上がる
 const peek=()=>anim(mid.querySelector('.gokiburi-c>span'),[{transform:'none'},{transform:'translateY(-16%) scale(1.04,.72) rotate(-5deg)',offset:.35},{transform:'translateY(-16%) scale(1.04,.72) rotate(-5deg)',offset:.7},{transform:'none'}],{duration:850});
 // 引き取る：まん中から、その人の前の同じ種類の所へ飛んで重なる。終わりの枚数なら、そろった札が順に跳ねる
 const land=(p,k)=>{const o=mid.querySelector('.gokiburi-c>span>img'),a=o&&o.getBoundingClientRect();draw();mid.querySelector('.gokiburi-c')?.style.setProperty('visibility','hidden');const sl=p.e.querySelectorAll('.gokiburi-k>span')[k],l=sl.querySelectorAll('img'),e=l[l.length-1];sfx('play');if(!a||!e)return;
  p.e.classList.add('fly');anim(e,[{transform:mv(a,e.getBoundingClientRect())},{transform:'translateY(-30%) scale(1.25)',offset:.78},{transform:'none'}],{duration:520});anim(sl.querySelector('u'),[{transform:'scale(0)'},{transform:'scale(0)',offset:.7},{transform:'scale(1.5)',offset:.88},{transform:'none'}],{duration:680});
  anim(p.e,[{transform:'none'},{transform:'translateX(-4px)'},{transform:'translateX(4px)'},{transform:'translateX(-2px)'},{transform:'none'}],{duration:260,delay:500});
  if(p.up[k]>=LIM)l.forEach((x,j)=>ctx.later(()=>anim(x,[{transform:'none'},{transform:'translateY(-60%) scale(1.25)'},{transform:'none'}],{duration:360}),620+j*90))};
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
 const humanSay=async(k,q,out)=>{say(`${q.name}に何と言う？`,'うそでもかまいません');const c=await new Promise(r=>pads(r,'say',out??k));pads(null,'',out);return c};
 const T=(t,o)=>ctx.trace&&ctx.trace(t,{ps,...o});if(ctx.trace)ctx.debug={pTrue,cpuGive,cpuJudge,cpuPass}; // 検査用
 let giver=ps[rnd(n)],loser=null,why='';pads();T('deal');
 while(!loser){
  turn=giver;seen=[];draw();
  if(!giver.hand.length){loser=giver;why='渡す札がなくなりました';T('lose',{loser,k:null});say(`${giver.name}は渡す札がありません`);await ctx.wait(1500);break}
  let k,q,claim;const hist=[];by=[giver.i];center(null);
  if(!giver.me)say(`${giver.name}の番`,'渡す札を選んでいます');
  const g=await ctx.decide(giver.i,async()=>{sfx('turn');say('どれを渡す？','手札から1枚選んでください');const k=await new Promise(r=>pads(r));pads(null,'',k);center(k,true,giver,null,null,src);
    say('だれに渡す？','相手を押してください');const q=await humanTarget(ps.filter(p=>p!=giver));center(k,true,giver,q);return[k,q.i,await humanSay(k,q,k)]},
   async()=>{await ctx.wait(850);const x=cpuGive(giver);return[x.k,x.q.i,x.claim]});
  [k,q,claim]=Array.isArray(g)?g:[];if(!giver.hand.includes(k))k=giver.hand[0];q=ps[q];if(!q||q==giver)q=ps[(giver.i+1)%n];if(!K[claim])claim=k;
  giver.hand.splice(giver.hand.indexOf(k),1);aims.push(q.i);pads();draw();
  let from=giver;seen=[giver];T('give',{giver,q,k,claim});let verdict;
  while(true){
   hist.push(claim);turn=q;draw();const know=seen.includes(my);center(k,know,from,q,claim,!from.me||!cur);sfx('play');
   const rest=ps.filter(p=>p!=q&&!seen.includes(p));let v;
   if(!q.me)say(`${from.name}「これは${nm(claim)}」`,`${q.name}が考えています`);
   v=await ctx.decide(q.i,()=>{sfx('turn');say(`${from.name}「これは${nm(claim)}」`,rest.length?'本当か、うそか。見て回すこともできます':two?'本当か、うそか、当ててください':'最後の人なので、必ず当てます');return buttons([['本当',true],['うそ',false],...(rest.length?[['見て回す','p','sub']]:[])])},
    async()=>{await ctx.wait(1300);return cpuJudge(q,claim,hist,from,rest)});
   act.innerHTML='';if(v==='p'&&!rest.length)v=true;
   if(v!=='p'){verdict=v===true;break}
   seen.push(q);
   if(!q.me){say(`${q.name}は中を見た`,'ほかの人へ回します');peek()};
   const o=await ctx.decide(q.i,async()=>{draw();center(k,true,q,null,null);say(`中身は${nm(k)}。だれに回す？`,'相手を押してください');const x=await humanTarget(rest);center(k,true,q,x);return[x.i,await humanSay(k,x)]},
    async()=>{await ctx.wait(1000);const x=cpuPass(q,k,rest,claim);return[x.q.i,x.claim]});
   let[nq,nc]=Array.isArray(o)?o:[];nq=rest.find(x=>x.i===nq)||rest[0];if(!K[nc])nc=k;by.push(q.i);aims.push(nq.i);pads();draw();
   T('pass',{q,nq,nc,k});from=q;q=nq;claim=nc}
  // 判定
  say(`${q.name}「${verdict?'本当':'うそ'}だと思う」`,'札をめくります');await ctx.wait(900);
  const truth=k==claim,right=verdict==truth,taker=right?from:q;center(k,true,from,q,claim,null,truth?'本当':'うそ');
  taker.up[k]++;by.forEach((i,j)=>hist[j]==k?ps[i].told++:ps[i].lied++);T('judge',{from,q,k,claim,verdict,taker});seen=[];sfx(taker.me?'bad':'good');
  say(`中身は${nm(k)}。予想は${right?'当たり':'外れ'}`,`${taker.name}が引き取ります`);await ctx.wait(1050);turn=taker;land(taker,k);
  if(taker.up[k]>=LIM){loser=taker;why=`${nm(k)}が${LIM}枚そろいました`;T('lose',{loser,k});await ctx.wait(1700);break}
  if(taker.up[k]==LIM-1){await ctx.wait(900);say(`${taker.name}の${nm(k)}が${LIM-1}枚`,'あと1枚で負けです')}
  await ctx.wait(1300);giver=taker;
 }
 const mx=p=>Math.max(...p.up),sm=p=>p.up.reduce((a,b)=>a+b,0),o=[...ps].sort((a,b)=>(a==loser)-(b==loser)||mx(a)-mx(b)||sm(a)-sm(b)||a.i-b.i),same=(a,b)=>(a==loser)==(b==loser)&&mx(a)==mx(b)&&sm(a)==sm(b);
 ctx.result({title:loser.me?'あなたの負け':loser.name+'の負け',rows:o.map(p=>({seat:p.i,rank:1+o.findIndex(q=>same(p,q)),name:p.name+(p==loser?'（負け）':''),score:`表の札${sm(p)}枚`,me:p.me})),note:`${loser.name}：${why}`});
}});
})();
