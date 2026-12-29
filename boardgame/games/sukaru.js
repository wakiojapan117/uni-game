/* スーカル：伏せた札を何枚めくれるか、はったりで競る */
(()=>{
const PC=['#ea7751','#2b93a3','#8877bc','#4a515c','#c4648a','#d29a2e'],IMG=(k,i)=>`img/sukaru/${k}${i}.webp?v=12290350`,tint=h=>'#'+[1,3,5].map(j=>Math.round(255-(255-parseInt(h.slice(j,j+2),16))*.34).toString(16).padStart(2,0)).join('');
const CSS=`
/* 丸テーブル。--u は部品の1単位の大きさ（px）。部品は38度ななめ上から描いてあり、奥行きは .788 倍、高さは .616 倍で見える */
.sukaru-msg{flex:none;height:78px;display:grid;place-items:center;position:relative}
.sukaru-say{text-align:center;width:100%;min-width:0}.sukaru-say b{display:block;font-size:29px;line-height:1.3;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.sukaru-say.l b{font-size:23px}.sukaru-say span{display:block;font-size:14px;line-height:1.4;font-weight:700;color:var(--sub);text-wrap:balance;word-break:keep-all;overflow-wrap:anywhere}.sukaru-say.bad b{color:#5a4b9c}
.sukaru-say.go>*{animation:sukaru-t .26s ease-out both}@keyframes sukaru-t{from{opacity:0;transform:translateY(6px)}}@keyframes sukaru-n{from{transform:scale(1.5);opacity:.2}}
.sukaru-w{flex:1;min-height:0;position:relative}.sukaru-t{position:absolute;left:50%;top:50%;width:0;height:0}.sukaru-t img{position:absolute;pointer-events:none;-webkit-user-drag:none;max-width:none}.sukaru-t>img{width:calc(var(--u)*7.2);left:calc(var(--u)*-3.6);top:calc(var(--u)*-3.6)}
.sukaru-all{position:absolute;left:-2px;top:-4px;z-index:2;background:#fff;box-shadow:var(--sh);border-radius:14px;padding:5px 11px;font-size:13px;font-weight:800;transition:opacity .25s}
.sukaru-c{position:absolute;transform:translate(-50%,-50%);width:calc(var(--u)*1.6);text-align:center;font-size:12px;font-weight:700;color:var(--sub);line-height:1.25;z-index:1}.sukaru-c span{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.sukaru-c b{display:block;font-size:33px;line-height:1.08;font-weight:800;color:var(--ink)}.sukaru-c b small{font-size:15px}.sukaru-c b.go{animation:sukaru-n .32s cubic-bezier(.3,1.5,.5,1) both}
.sukaru-p{position:absolute;width:calc(var(--u)*1.6*var(--m));height:calc(var(--u)*1.26*var(--m));transform:translate(-50%,-50%);border-radius:50%;background:none;transition:opacity .3s}
.sukaru-m,.sukaru-g{left:50%;top:50%;transform:translate(-50%,-50%);width:calc(var(--u)*1.9*var(--m));transition:opacity .3s}.sukaru-g{width:calc(var(--u)*1.95*var(--m));opacity:0}.sukaru-p.can .sukaru-g{opacity:1}.sukaru-p.can:active .sukaru-m{filter:brightness(.9)}
.sukaru-x{position:absolute;inset:0;transition:opacity .3s}.sukaru-x>.sh{width:calc(var(--u)*2.8*var(--s));left:calc(50% + var(--u)*var(--x,0));top:calc(50% - var(--u)*.037);transform:translate(-50%,-50%);transition:left .35s,opacity .2s}
.sukaru-d{position:absolute;width:0;height:0;left:calc(50% + var(--u)*var(--x));top:calc(50% - var(--u)*var(--y));transition:left .35s cubic-bezier(.3,.8,.3,1),top .35s cubic-bezier(.3,.8,.3,1)}
.sukaru-d>span{position:absolute;width:calc(var(--u)*1.3*var(--s));height:calc(var(--u)*1.3*var(--s));left:calc(var(--u)*-.65*var(--s));top:calc(var(--u)*-.65*var(--s))}.sukaru-d img{width:100%;left:0;top:0}.sukaru-d>.sh{width:calc(var(--u)*2.8*var(--s));left:calc(var(--u)*-1.4*var(--s));top:calc(var(--u)*-1.4*var(--s));opacity:.75;animation:fade .3s .25s both}
.sukaru-d.up .bk{opacity:0}.sukaru-d.fl>span{animation:sukaru-f .55s cubic-bezier(.4,.1,.5,1) both}.sukaru-d.fl .fr{animation:sukaru-on .55s both}.sukaru-d.fl .bk{animation:sukaru-off .55s both}.sukaru-d.dn>span{animation:sukaru-f .46s ease both}.sukaru-d.dn .fr{animation:sukaru-off .46s both}.sukaru-d.dn .bk{animation:sukaru-on .46s both}
@keyframes sukaru-f{0%,100%{transform:none}50%{transform:translateY(calc(var(--u)*-.62)) scale(1.06,.1)}}@keyframes sukaru-on{0%,49.9%{opacity:0}50%,100%{opacity:1}}@keyframes sukaru-off{0%,49.9%{opacity:1}50%,100%{opacity:0}}
.sukaru-d.hit{animation:sukaru-h .5s .45s both}@keyframes sukaru-h{25%{transform:translateX(-5px) rotate(-4deg)}50%{transform:translateX(5px) rotate(4deg)}75%{transform:translateX(-3px)}}
.sukaru-l{position:absolute;transform:translate(-50%,-50%);z-index:40;pointer-events:none;display:flex;align-items:center;gap:5px;height:24px;width:max-content;max-width:calc(var(--u)*2.4);border-radius:12px;padding:0 8px 0 3px;background:#fff;box-shadow:0 1px 2px #3f547333,0 3px 9px #3f547330;font-size:13px;font-weight:800;color:var(--ink);transition:background .25s,color .25s}.sukaru-l i{flex:none;width:19px;height:19px;border-radius:50%;background:var(--c);display:grid;place-items:center}.sukaru-l i svg{width:74%}.sukaru-l b{min-width:0;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.sukaru-l small{flex:none;font-size:12px;font-weight:700;color:var(--sub)}.sukaru-l small:empty{display:none}
.sukaru-w2{flex:none;display:flex;gap:3px}.sukaru-w2 u{width:11px;height:11px;border-radius:50%;background:#d5dee8;box-shadow:inset 0 1px 1px #3f547340;transition:background .3s}.sukaru-w2 u.on{background:radial-gradient(circle at 35% 30%,#ffedbd,#efb93f 60%);box-shadow:0 1px 1px #3f547366}
.sukaru-l.turn{background:var(--c);color:#fff}.sukaru-l.turn i{background:#ffffff40}.sukaru-l.turn small{color:#fff}
.sukaru-q{position:absolute;z-index:35;left:calc(50% + var(--u)*.74*var(--m));top:calc(50% + var(--u)*.26*var(--m));transform:translate(-50%,-50%);min-width:24px;height:24px;border-radius:12px;background:#2f3640;color:#fff;display:grid;place-items:center;font-size:15px;font-weight:800;transition:left .35s,opacity .2s}.sukaru-q.up{left:calc(50% - var(--u)*.76*var(--m))}.sukaru-q.no{opacity:0}.sukaru-q b{font-weight:800}.sukaru-q b.go{animation:sukaru-n .3s cubic-bezier(.3,1.5,.5,1) both}
.sukaru-s{position:absolute;z-index:45;pointer-events:none;left:calc(var(--u)*var(--X));top:calc(var(--u)*(var(--Y) - var(--k) - var(--h,0)));transform:translate(-50%,-50%);white-space:nowrap;font-size:13px;font-weight:800;color:var(--sub);text-shadow:0 0 5px #fff,0 0 5px #fff,0 0 3px #fff}.sukaru-s.me{left:calc(var(--u)*(var(--X) - 1.4));top:calc(var(--u)*(var(--Y) + .84))}.sukaru-s b{display:block;padding:6px 10px;border-radius:13px;background:#2f3640;color:#fff;font-size:15px;line-height:1.1;font-weight:800;text-shadow:none;animation:sukaru-n .3s cubic-bezier(.3,1.5,.5,1) both}.sukaru-s b.ok{background:#2b93a3}
.sukaru-p.pass .sukaru-x{opacity:.5}.sukaru-p.pass .sukaru-m{opacity:.6}.sukaru-p.out,.sukaru-l.out{opacity:.45}
.sukaru-hand{flex:none;height:128px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;font-size:13px;font-weight:700;color:var(--sub)}.sukaru-hand>span{display:flex;position:relative;top:-3px;align-items:center;height:24px;gap:3px;white-space:nowrap}.sukaru-hand>span em{display:flex;align-items:center;font-style:normal;margin-left:9px;color:var(--ink)}.sukaru-hand>span em img{width:32px;margin:-4px -3px}
.sukaru-hand>div{display:flex;gap:7px;height:calc(var(--w)*.98);--w:96px}.sukaru-hand>div.four{--w:86px}.sukaru-hand button{position:relative;width:var(--w);height:calc(var(--w)*.94);border-radius:50%}.sukaru-hand button img{position:absolute;pointer-events:none;-webkit-user-drag:none;width:130%;left:-15%;top:50%;transform:translateY(-54%)}.sukaru-hand button img.sh{width:280%;max-width:none;left:-90%;transform:translateY(-49%)}
.sukaru-hand button::after{content:"";box-sizing:border-box;position:absolute;left:-3px;right:-3px;top:calc(var(--w)*-.07 - 3px);height:calc(var(--w)*.855 + 6px);border-radius:50%/53% 53% 44% 44%;border:3px solid #ea7751;opacity:0;transition:opacity .18s}.sukaru-hand .can::after{opacity:1}.sukaru-hand .can:active{filter:brightness(.92)}
.sukaru-act{flex:none;height:56px;display:flex;gap:8px;align-items:stretch}.sukaru-act .btn{flex:1;white-space:nowrap;padding:4px;min-height:0;font-weight:800;font-size:16px;border-radius:18px}.sukaru-act .st{flex:none;width:52px;font-size:24px}.sukaru-act .big{flex:2.3;font-size:18px}
.sukaru-pr{flex:1;border-radius:18px;background:#fff;box-shadow:var(--sh);display:flex;align-items:center;justify-content:center;gap:10px;font-size:15px;font-weight:800;padding:0 10px;white-space:nowrap}.sukaru-pr span{display:flex;gap:min(6px,1.2vw);flex:0 1 auto}.sukaru-pr i{flex:0 1 24px;width:24px;aspect-ratio:1;border-radius:50%;box-shadow:inset 0 0 0 2.5px #c3cdd8;transition:background .3s,box-shadow .3s}.sukaru-pr i.on{background:#e68b79;box-shadow:none}
@media(max-height:700px){.sukaru-msg{height:54px}.sukaru-say b{font-size:22px}.sukaru-say.l b{font-size:19px}.sukaru-say span{font-size:13px}.sukaru-hand{height:94px;gap:0}.sukaru-hand>div,.sukaru-hand>div.four{--w:70px}.sukaru-act{height:50px}}`;
SEA.add({id:'sukaru',name:'スーカル',kind:'card',icon:'skull',color:'var(--lilac)',people:'1〜6人',min:3,max:6,total:4,
rules:['全員がサンゴ3枚とドクロ1枚を持ちます。','まず1枚ずつ伏せ、順番に「もう1枚伏せる」か「○枚めくれる」と宣言します。','宣言が出たら競り。数を増やすか、降りるかを選びます。','最後に残った人が挑戦。先に自分の札を全部めくり、足りない分は人の山を上からめくります。','ドクロが出たら失敗で、札を1枚失います。自分のドクロなら失う札を選べ、人のドクロなら運まかせ。0枚で脱落です。','次は挑戦した人から。脱落したら、ドクロの持ち主から始めます。','2回成功するか、最後の1人になれば勝ちです。'],
async start(ctx){
 const {root,el,icon,rnd,pick,sfx,u}=ctx,n=ctx.n;
 // own=持ち札（c=サンゴ, j=ドクロ）, pile=伏せた札（最後が一番右で、そこからめくる）
 // pj=まだドクロを持っていそうな度合い（みんなに見えた事だけから数える）
 const ps=ctx.players().map(p=>({...p,color:PC[p.i],own:['c','c','c','j'],pile:[],win:0,st:'',up:0,pj:1,bluff:.12+u.random()*.25,nerve:.36+u.random()*.2})),my=ps[ctx.me];
 root.append(el(`<style id="css-sukaru">${CSS}</style>`));
 const msgE=el('<div class="sukaru-msg lite"><div class="sukaru-say" aria-live="polite"></div></div>'),sayE=msgE.firstChild,wrap=el('<div class="sukaru-w"><div class="sukaru-all"></div></div>'),allE=wrap.firstChild,tb=el(`<div class="sukaru-t"><img src="${IMG('t','')}" alt=""><div class="sukaru-c"></div></div>`),info=tb.lastChild,handW=el('<div class="sukaru-hand"><span></span><div></div></div>'),[handT,handE]=handW.children,act=el('<div class="sukaru-act"></div>');
 wrap.append(tb);root.append(msgE,wrap,handW,act);
 const still=ctx.auto||matchMedia('(prefers-reduced-motion:reduce)').matches,anim=(e,k,ms)=>still||ctx.ff||!e.animate?null:e.animate(k,{duration:ms,easing:'cubic-bezier(.2,.8,.3,1)',fill:'backwards'});
 const TH=.22,CY=.788,CZ=.616,JX=[0,.045,-.035,.03],JY=[0,.01,-.01,.015]; // 札の厚み、奥行きと高さの見え方、重ねる時の少しのずれ
 // 自分を手前に、時計回りに並べる
 [...ps.slice(ctx.me),...ps.slice(0,ctx.me)].forEach((p,k)=>{'bcj'.split('').forEach(z=>new Image().src=IMG(z,p.i));const a=(270-k*360/n)*Math.PI/180,x=2.02*Math.cos(a),y=(p.me?1.98:2.02)*Math.sin(a);p.sc=p.me?1.3:1.08;
  p.e=el(`<button class="sukaru-p ${p.me?'me':''}" disabled style="--c:${p.color};--m:${p.me?1.33:1};--s:${p.sc};left:calc(var(--u)*${x.toFixed(3)});top:calc(var(--u)*${(-y*CY).toFixed(3)});z-index:${Math.round(20-y*5)}"><img class="sukaru-m" src="${IMG('m',p.i)}" alt=""><img class="sukaru-g" src="${IMG('r','')}" alt=""><span class="sukaru-x"><img class="sh" alt="" src="${IMG('s',1)}"></span><span class="sukaru-q no"></span></button>`);
  p.cs=[];p.x=p.e.querySelector('.sukaru-x');p.shE=p.x.firstChild;p.q=p.e.querySelector('.sukaru-q');const out=p.me||y>-.2?0:Math.sign(x)*.34;p.l=el(`<span class="sukaru-l" style="--c:${p.color};left:clamp(70px - 50vw,var(--u)*${(x+out).toFixed(3)},50vw - 70px);top:calc(var(--u)*${(-y*CY+.63*(p.me?1.33:1)).toFixed(3)})"><i>${icon(p.icon,'#fff')}</i><b>${p.name}</b><span class="sukaru-w2"><u></u><u></u></span><small></small></span>`);p.lf=p.l.lastChild;p.L=x<-.1;p.stE=el(`<span class="sukaru-s ${p.me?'me':''}" style="--X:${x.toFixed(3)};--Y:${(-y*CY).toFixed(3)};--k:${n>4&&y<.5?.06:.62}"></span>`);tb.append(p.e,p.l,p.stE)});
 const size=()=>{const U=Math.min((wrap.clientWidth+24)/6.35,wrap.clientHeight/5.75);tb.style.setProperty('--u',U+'px');tb.style.marginTop=U*.16+'px'};size();if(window.ResizeObserver)new ResizeObserver(size).observe(wrap);
 let said='';const say=(t,s='',bad)=>{if(said==t+s)return;said=t+s;sayE.className='sukaru-say'+(t.length>8?' l':'')+(bad?' bad':'');sayE.innerHTML=`<b>${t}</b><span>${s}</span>`;void sayE.offsetWidth;sayE.classList.add('go')};
 const alive=()=>ps.filter(p=>p.own.length),total=()=>ps.reduce((a,p)=>a+p.pile.length,0);
 const hand=p=>{const h=[...p.own];p.pile.forEach(c=>h.splice(h.indexOf(c),1));return h};
 let turn=null,bid=0,found=0,phase='',from=null,shown=0,who=null;
 // 場の札を状態に合わせる。人の札の表は、めくる時まで画面に入れない
 const cards=p=>{const s=p.sc,m=p.pile.length,d=m-p.up,put=(e,x,y,z,o)=>{e.style.setProperty('--x',(x*s).toFixed(3));e.style.setProperty('--y',(y*s*CY+(.06+z*s)*CZ).toFixed(3));e.style.zIndex=o};
  while(p.cs.length>m){const e=p.cs.pop(),a=anim(e,[{},{opacity:0,transform:'translateY(-14px)'}],240);if(a){a.onfinish=()=>e.remove()}else e.remove()}
  p.pile.forEach((c,i)=>{let e=p.cs[i],nw=!e;
   if(nw){e=p.cs[i]=el(`<span class="sukaru-d"><span><img class="bk" src="${IMG('b',p.i)}" alt=""></span></span>`);p.x.append(e)}
   if(i<d)put(e,JX[i]-(p.up?.34:0),JY[i],i*TH,i+1);
   else{const k=m-1-i;if(d)put(e,.36+k*.3,-.1,k*.05,10+k);else{const t=Math.min(1.06,p.me?2/Math.max(1,p.up-1):1.2/Math.max(1,p.up-1));put(e,(k-(p.up-1)/2)*t,0,0,10+k)}}
   if(nw){if(p.me&&from){const r=e.firstChild.getBoundingClientRect(),k=from.width/(r.width/1.3||1);anim(e,[{transform:`translate(${from.x+from.width/2-r.x-r.width/2}px,${from.y+from.height/2-r.y-r.height/2}px) scale(${k})`,zIndex:60},{transform:'none',zIndex:60}],460);
      if(!still&&!ctx.ff){const f=el(`<img class="fr" src="${IMG(c,p.i)}" alt="">`);e.firstChild.append(f);e.classList.add('dn');ctx.later(()=>{f.remove();e.classList.remove('dn')},480)}from=null}
    else anim(e,[{opacity:0,transform:'translate(0,-34px) scale(1.12)'},{opacity:1,transform:'none'}],340)}
   if(i>=d&&!e.up){e.up=true;e.prepend(el(`<img class="sh" src="${IMG('s',1)}" alt="">`));e.lastChild.append(el(`<img class="fr" src="${IMG(c,p.i)}" alt="${c=='c'?'サンゴ':'ドクロ'}">`));void e.offsetWidth;e.classList.add('up','fl');if(c=='j')e.classList.add('hit')}});
  p.shE.style.opacity=d?1:0;if(d)p.shE.src=IMG('s',d);p.shE.style.setProperty('--x',p.up?-.34*s:0);
  const q=p.q;if(q.n!==d){q.n=d;if(d)q.innerHTML=`<b class="go">${d}</b>`;q.classList.toggle('no',!d)}q.classList.toggle('up',p.up>0||p.L);p.stE.style.setProperty('--h',(Math.max(1,d)*TH*s*CZ+.1).toFixed(3))};
 const count=()=>{const T=total();allE.textContent=`場の札 ${T}枚`;allE.style.opacity=bid?1:0;const k0=phase=='flip'?bid-found:bid;
  if(phase=='flip')info.innerHTML=`<span>あと</span><b class="${shown!=k0?'go':''}">${k0}<small>枚</small></b>`;else info.innerHTML=bid?`<span>${who.name}の宣言</span><b class="${shown!=bid?'go':''}">${bid}<small>枚</small></b>`:`<span>場の札</span><b>${T}<small>枚</small></b>`;shown=k0};
 const draw=()=>{const T=total();
  count();
  if(phase=='flip')act.innerHTML=`<div class="sukaru-pr">めくった数<span>${Array.from({length:bid},(_,i)=>`<i class="${i<found?'on':''}"></i>`).join('')}</span>${found} / ${bid}</div>`;
  ps.forEach(p=>{p.e.disabled=true;p.e.onclick=null;const k=p.e.classList;k.remove('can');k.toggle('turn',p==turn);k.toggle('out',!p.own.length);k.toggle('pass',!!p.pass&&phase!='flip');cards(p);
   p.lf.textContent=p.own.length&&p.own.length<4?`残${p.own.length}`:'';p.l.classList.toggle('turn',p==turn);p.l.classList.toggle('out',!p.own.length);p.l.querySelectorAll('u').forEach((x,i)=>x.classList.toggle('on',i<p.win));const s=p.own.length?p.st:'脱落';if(p.s0!==s)p.stE.innerHTML=p.s0=s;p.e.setAttribute('aria-label',`${p.name}　成功${p.win}回　伏せた札${p.pile.length}枚　手札${p.own.length-p.pile.length}枚`)});
  handE.innerHTML='';hand(my).sort().forEach(c=>handE.append(el(`<button data-c="${c}" disabled aria-label="${c=='c'?'サンゴ':'ドクロ'}"><img class="sh" src="${IMG('s',1)}" alt=""><img src="${IMG(c,my.i)}" alt=""></button>`)));handE.className=hand(my).length>3?'four':'';
  handT.innerHTML=(my.own.length?hand(my).length?'手札（自分だけに見える）':'手札はありません':'脱落しました')+(my.pile.length&&phase!='flip'?`<em>伏せた札${my.pile.map(c=>`<img src="${IMG(c,my.i)}" alt="${c=='c'?'サンゴ':'ドクロ'}">`).join('')}</em>`:'')};
 const lay=(p,c)=>{p.pile.push(c);sfx('play');draw()};
 // 自分の手札から1枚選ばせる
 const tapHand=(res)=>handE.querySelectorAll('button').forEach(b=>{b.disabled=false;b.classList.add('can');b.onclick=()=>{from=b.getBoundingClientRect();res(b.dataset.c)}});
 // --- CPU の頭：自分の札と、枚数・宣言・みんなに見えた札だけを見る ---
 const cpuLay=(p,first)=>{const h=hand(p),lv=ctx.lvOf(p.i),r=u.random();if(!h.includes('j'))return 'c';if(!h.includes('c'))return 'j';
  if(lv==3)return r<(first?(ps.some(q=>q!=p&&q.win)&&!p.win?.4:p.win?.24:.32):.22)?'j':'c';
  return r<(first?lv==1?.22:.27+p.bluff*.4:.3)?'j':'c'};
 // q の次の札がサンゴらしい度合い
 const trust=(p,q,up=q.up)=>{const m=q.pile.length,s=q.own.length,r=m-up;
  if(ctx.lvOf(p.i)<3){let t=1-1/(s+.4)*.95;if(s==1)t=.5;if(q.bid)t+=.1;if(m>2)t-=.06;return Math.max(.3,Math.min(.92,t))}
  if(!r)return 0;
  let j=q.pj*(m>=s?1:1-.68*Math.pow(.72,m-1)); // 札のどこかにドクロがある度合い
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
 const humanBid=(min,max,canLay,canPass)=>new Promise(r=>{let v=min;const end=x=>{act.innerHTML='';handE.querySelectorAll('button').forEach(b=>{b.disabled=true;b.classList.remove('can');b.onclick=null});r(x)};act.innerHTML='';
  if(canPass){const b=el('<button class="btn sub">降りる</button>');b.onclick=()=>{sfx('select');end(0)};act.append(b)}
  const m=el('<button class="btn sub st" aria-label="減らす">−</button>'),go=el('<button class="btn big"></button>'),a=el('<button class="btn sub st" aria-label="増やす">＋</button>');
  const up=()=>{go.textContent=`${v}枚めくれる！`;m.disabled=v<=min;a.disabled=v>=max};m.onclick=()=>{v--;sfx('select');up()};a.onclick=()=>{v++;sfx('select');up()};go.onclick=()=>{sfx('play');end(v)};up();act.append(m,go,a);
  if(canLay)tapHand(c=>end(c))});
 const TR=(t,o)=>ctx.trace&&ctx.trace(t,{ps,bid,found,...o});if(ctx.trace)ctx.debug={trust,chance,cpuBid,cpuLay,cpuTurn,cpuFlip}; // 検査用
 let start=rnd(n),winner=null,round=0;
 const next=p=>{let i=p.i;do i=(i+1)%n;while(!ps[i].own.length);return ps[i]};
 while(!winner){
  round++;bid=0;found=0;phase='lay';turn=null;ps.forEach(p=>{p.pile=[];p.st='';p.up=0;p.bid=0;p.pass=false});from=null;who=null;draw();
  // 1 全員が1枚伏せる
  say('最初の1枚','みんなが伏せる札を選んでいます');
  await Promise.all(alive().map(async p=>{let c=await ctx.decide(p.i,()=>{sfx('turn');say('1枚ふせる','手札から1枚、押してください');return new Promise(r=>tapHand(r))},()=>cpuLay(p,true));
   if(!p.own.includes(c))c=p.own[0];p.pile.push(c);
   if(p.me){sfx('play');draw();if(alive().some(q=>!q.pile.length))say('ふせた！','ほかの人を待っています')}else{cards(p);count()}}));
  ps.forEach(p=>p.st='');
  draw();turn=ps[start];TR('first',{start});say(`${turn.name}から`,'全員が1枚ずつ伏せました');await ctx.wait(1000);
  // 2 もう1枚か、宣言
  let holder=null;
  while(!holder){
   const p=turn,h=hand(p),T=total();draw();let v;
   if(!p.me)say(`${p.name}の番`,'考えています');
   v=await ctx.decide(p.i,()=>{sfx('turn');say('あなたの番',h.length?'手札を押して伏せるか、めくれる枚数を宣言':'手札がないので、めくれる枚数を宣言');return humanBid(1,T,h.length>0,false)},async()=>{await ctx.wait(750);return cpuTurn(p)});act.innerHTML='';
   if(!h.includes(v)&&!(Number.isInteger(v)&&v>=1&&v<=T))v=h[0]||1;
   if(typeof v=='string'){lay(p,v);TR('lay',{p,v});say(`${p.name}の番`,'もう1枚伏せました');turn=next(p);await ctx.wait(650)}
   else{bid=v;who=p;TR('bid',{p,v});p.bid=v;p.st=`<b>${v}枚！</b>`;holder=p;sfx('play');say(`「${v}枚！」`,`${p.name}が宣言しました`);draw();await ctx.wait(950)}
  }
  // 3 競り
  phase='bid';
  while(bid<total()&&alive().filter(p=>!p.pass).length>1){
   do turn=next(turn);while(turn.pass);
   if(turn==holder)break;
   const p=turn,T=total();draw();let v;
   if(!p.me)say(`${p.name}の番`,'考えています');
   v=await ctx.decide(p.i,()=>{sfx('turn');say('あなたの番',`${bid+1}枚以上と言うか、降りるか`);return humanBid(bid+1,T,false,true)},async()=>{await ctx.wait(700);return cpuBid(p,bid+1,T)});act.innerHTML='';
   if(!(Number.isInteger(v)&&v>bid&&v<=T))v=0;
   if(v){bid=v;who=p;TR('bid',{p,v});p.bid=v;holder.st=holder.bid+'枚';holder=p;p.st=`<b>${v}枚！</b>`;sfx('play');say(`「${v}枚！」`,`${p.name}が宣言しました`)}
   else{p.pass=true;TR('pass',{p});p.st='降りた';say(`${p.name}は降りた`,`いまは${holder.name}の${bid}枚`)}
   draw();await ctx.wait(750)}
  // 4 挑戦
  phase='flip';const c=turn=holder;let hit=null;ps.forEach(p=>p.st='');c.st='<b>挑戦</b>';draw();sfx('turn');say(`${c.name}の挑戦`,`${bid}枚めくりきれば成功`);await ctx.wait(1100);
  const flip=async q=>{q.up++;const card=q.pile[q.pile.length-q.up];sfx('select');cards(q);await ctx.wait(480);if(card=='c')found++;else hit=q;TR('flip',{c,q,card});sfx(card=='c'?'play':'bad');draw();say(card=='j'?'ドクロ！':bid>found?`あと${bid-found}枚！`:'めくりきった！',card=='j'?`${q.name}の札でした`:`${q.name}の札はサンゴ`,card=='j');await ctx.wait(card=='c'?620:1500)};
  while(found<bid&&!hit&&c.up<c.pile.length)await flip(c);
  while(found<bid&&!hit){const cs=ps.filter(q=>q!=c&&q.up<q.pile.length);let q;
   if(!c.me)say(`あと${bid-found}枚！`,`${c.name}がめくる人を選んでいます`);
   const v=await ctx.decide(c.i,()=>{say(`あと${bid-found}枚！`,'めくる人の山を押してください');return new Promise(r=>cs.forEach(x=>{x.e.disabled=false;x.e.classList.add('can');x.e.onclick=()=>{sfx('select');r(x.i)}}))},()=>cpuFlip(c,cs));
   q=cs.find(x=>x.i===v)||cs[0];draw();
   await flip(q)}
  // 5 結末
  if(!hit){c.win++;sfx('good');c.st='<b class="ok">成功！</b>';if(c.up>=c.own.length)c.pj=0;say('成功！',c.win>1?`${c.name}は2回成功しました`:`${c.name}は1回目。あと1回で勝ち`);draw();await ctx.wait(1700);if(c.win>=2)winner=c;start=c.i;TR('ok',{c,start,winner})}
  else{let lost;
   if(hit==c&&new Set(c.own).size>1){if(!c.me)say('失敗…',`${c.name}が失う札を選んでいます`);
    lost=await ctx.decide(c.i,()=>ctx.ask('失う札を選んでください',[{t:`サンゴを1枚失う（いま${c.own.filter(x=>x=='c').length}枚）`,v:'c'},{t:'ドクロを失う',v:'j',sub:true}],'<p style="text-align:center;margin:0 0 14px">何を失ったかは、ほかの人には分かりません。</p>'),()=>c.own.length>2||ctx.lvOf(c.i)<3&&u.random()<.4?'c':'j');
    if(!c.own.includes(lost))lost=c.own[0]}
   else if(hit==c)lost=c.own[0];
   else lost=pick(c.own);
   c.pj*=hit==c?[0,0,.4,.75,.85][c.own.length]:1-1/c.own.length;
   TR('lose',{c,lost,hit});c.own.splice(c.own.indexOf(lost),1);c.st='<b>失敗</b>';c.pile=[];c.up=0;
   say('失敗…',c.me?`${lost=='c'?'サンゴ':'ドクロ'}を1枚失いました。残り${c.own.length}枚`:`${c.name}は札を1枚失いました。残り${c.own.length}枚`);draw();await ctx.wait(1600);
   if(!c.own.length){c.outAt=round;say(`${c.name}は脱落`,'札がなくなりました');await ctx.wait(1200)}
   if(alive().length==1)winner=alive()[0];
   // 次に始める人：残っていれば本人。脱落したらドクロの持ち主。自分のドクロで脱落したら本人が選ぶ
   if(c.own.length)start=c.i;else if(hit!=c)start=hit.i;
   else if(!winner){if(!c.me)say('次に始める人',`${c.name}が選んでいます`);const v=await ctx.decide(c.i,()=>ctx.ask('次に始める人は？',alive().map(p=>({t:p.name,v:p.i}))),()=>u.pick(alive()).i);
    start=ps[v]&&ps[v].own.length?v:alive()[0].i;if(!c.me){say(`次は${ps[start].name}`,`${c.name}が選びました`);await ctx.wait(1200)}}
   TR('ng',{c,hit,start,winner})}
 }
 const o=[...ps].sort((a,b)=>(b==winner)-(a==winner)||b.win-a.win||b.own.length-a.own.length||(b.outAt||99)-(a.outAt||99)||a.i-b.i);
 ctx.result({title:winner.me?'あなたの勝ち':winner.name+'の勝ち',rows:o.map((p,i)=>({seat:p.i,rank:i+1,name:p.name,score:p.own.length?`成功${p.win}回・札${p.own.length}枚`:'脱落',me:p.me})),note:winner.win>=2?'2回めくりきりました':'最後のひとりになりました'});
}});
})();
