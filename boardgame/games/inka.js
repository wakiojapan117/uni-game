/* イーンカの黄金：沈没船に潜り、欲ばるか浮上するかを決める */
(()=>{
const HZ=[['shark','人食いザメ'],['jelly','毒クラゲ'],['urchin','トゲウニ'],['wave','大渦'],['octo','大ダコ']],
 GOLD=[1,2,3,4,5,5,7,7,9,11,11,13,14,15,17],ROUNDS=5;
const CSS=`
.inka-top{display:flex;gap:6px;align-items:center;flex:none}
.inka-top b{font-size:15px;white-space:nowrap;margin-right:auto}
.inka-hz{width:44px;height:46px;border-radius:10px;background:#ffffff12;display:grid;place-items:center;position:relative;color:#a48fc4;transition:background .25s}
.inka-hz svg{width:24px;display:block}.inka-hz small{font-size:10.5px;line-height:1;font-weight:700;color:var(--mist)}
.inka-hz.on{background:var(--coral)}.inka-hz.on small{color:var(--deep)}
.inka-msg{height:50px;display:grid;place-items:center;text-align:center;font-weight:700;line-height:1.35;flex:none}
.inka-path{flex:1;min-height:76px;overflow-y:auto;display:flex;flex-wrap:wrap;gap:7px;align-content:flex-start;justify-content:center;padding:10px}
.inka-c{width:52px;height:68px;aspect-ratio:auto;align-content:center;line-height:1.1;font-size:20px}
.inka-c svg{width:28px;margin:auto}.inka-c small{font-size:11px;font-weight:700;white-space:nowrap}
.inka-c.hz{background:#8d3f62;color:var(--cream)}.inka-c.hz small{font-size:9.5px}.inka-c.hz.hit{background:var(--coral);color:var(--deep);box-shadow:0 0 0 3px var(--cream)}
.inka-c.re{background:var(--gold);box-shadow:0 0 0 3px var(--sand)}
.inka-re{flex:0 0 100%;order:99;position:sticky;bottom:0;margin-top:auto;background:var(--gold);color:var(--deep);border-radius:10px;padding:5px 8px;text-align:center;font-size:13.5px;font-weight:700;animation:fade .25s both}.inka-c.no{opacity:.45}
.inka-ps{display:grid;gap:6px;margin:8px 0;flex:none}
.inka-p{background:#2a2358d9;border-radius:12px;padding:5px 4px;text-align:center;font-size:12px;font-weight:700;line-height:1.3;position:relative;transition:background .25s}
.inka-p.me{box-shadow:inset 0 0 0 2px var(--sand)}.inka-p.up{background:#6d4f9e}.inka-p.lost{background:#1c183f}
.inka-p .h{display:flex;gap:4px;align-items:center;justify-content:center;white-space:nowrap}
.inka-p i{width:22px;height:22px;border-radius:50%;background:var(--c);display:grid;place-items:center;flex:none;transition:transform .3s}.inka-p.up i{transform:translateY(-3px)}.inka-p i svg{width:76%}
.inka-p .v{display:flex;justify-content:space-around}.inka-p .v span{font-size:10.5px;color:var(--mist)}.inka-p .v b{display:block;font-size:17px;line-height:1.1;color:var(--cream)}.inka-p .v .s b{color:var(--gold)}
.inka-p em{font-style:normal;display:block;height:17px;font-size:11.5px;color:var(--mist)}.inka-p em.go{color:var(--cream)}
@media(min-height:700px){.inka-c{width:62px;height:84px;font-size:24px}.inka-c svg{width:34px}.inka-c.hz small{font-size:11px}}
.inka-act{height:54px;flex:none}`;
SEA.add({id:'inka',name:'イーンカの黄金',kind:'card',icon:'ship',color:'var(--gold)',people:'1〜8人',min:3,max:8,total:5,
rules:['沈んだ船に潜って宝を集めます。全部で5回。','札をめくるたび、全員が同時に「潜る」か「浮上」を選びます。','宝は潜っている人で山分け。余りは道に残ります。','浮上すると手持ちが確定。同じ時に浮上した人で、道の余りも分けます。','秘宝が道に出たら、ひとりだけで浮上した人のもの。2人以上なら道に残ります。','秘宝は持ち帰った順に、3つ目までが5点、4つ目から10点。','同じ危険が2枚出たら、残っていた人は今回の手持ちを全部失います。2枚目の札は次の回から抜きます。'],
async start(ctx){
 const {root,el,icon,shuffle,sfx,u}=ctx,n=ctx.n;
 const ps=ctx.players().map(p=>({...p,bag:0,safe:0,relics:0,in:true,fear:.7+u.random()*1.6})),me=ps[ctx.me];
 root.append(el(`<style id="css-inka">${CSS}</style>`));
 const top=el('<div class="inka-top"></div>'),msgE=el('<div class="inka-msg" aria-live="polite"></div>'),path=el('<div class="inka-path panel"></div>'),box=el(`<div class="inka-ps" style="grid-template-columns:repeat(${n<8?3:4},minmax(0,1fr))"></div>`),act=el('<div class="inka-act row"></div>');
 root.append(top,msgE,path,box,act);
 [...ps.slice(ctx.me),...ps.slice(0,ctx.me)].forEach(p=>{p.e=el(`<div class="inka-p ${p.me?'me':''}" style="--c:${p.color}"><div class="h"><i>${icon(p.icon,'#34235f')}</i>${p.name}</div><em></em><div class="v"><span><b></b>手持ち</span><span class="s"><b></b>確定</span></div></div>`);[p.b,p.s]=p.e.querySelectorAll('.v b');p.t=p.e.querySelector('em');box.append(p.e)});
 const say=t=>msgE.innerHTML=t,gone=[0,0,0,0,0];
 let round=0,deck=[],seen,loot,relics,taken=0;
 // 秘宝の点は持ち帰った順で決まる：3つ目まで5点、4つ目から10点
 const rv1=k=>taken+k<3?5:10,rsum=()=>relics.reduce((a,_,k)=>a+rv1(k),0),bar=el('<div class="inka-re"></div>');
 const showRe=()=>{relics.forEach((c,k)=>c.e.querySelector('span').textContent=rv1(k));if(relics.length){bar.textContent=`ひとりで浮上すると、秘宝 +${rsum()}点`;if(!bar.isConnected)path.append(bar)}else bar.remove()};
 const draw=()=>{top.innerHTML=`<b>${round}回目 / ${ROUNDS}</b>`+HZ.map(([ic,nm],i)=>`<div class="inka-hz ${seen[i]?'on':''}" aria-label="${nm} ${seen[i]?'1枚出た':'まだ'}"><span>${icon(ic,seen[i]?'#17143a':'')}</span><small>${seen[i]?'1枚目':'残り'+(3-gone[i])}</small></div>`).join('');
  ps.forEach(p=>{p.b.textContent=p.bag;p.s.textContent=p.safe;p.e.classList.toggle('up',!p.in&&!p.lost);p.e.classList.toggle('lost',!!p.lost)})};
 const tag=(p,t,go)=>{p.t.textContent=t;p.t.className=go?'go':''};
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
  pool.push({k:'r'});deck=shuffle(pool);seen=[0,0,0,0,0];loot=[];relics=[];path.innerHTML='';
  ps.forEach(p=>{p.in=true;p.bag=0;p.lost=false;tag(p,'潜水中')});draw();T('round');
  say(`${round}回目。みんなで潜ります`);sfx('turn');await ctx.wait(1000);
  let crash=false;
  while(deck.length){
   const c=deck.pop(),inn=ps.filter(p=>p.in);let e;
   if(c.k=='g'){const each=Math.floor(c.v/inn.length);c.left=c.v%inn.length;inn.forEach(p=>p.bag+=each);loot.push(c);
    e=el(`<div class="card in inka-c">${icon('pearl','var(--gold)')}<span>${c.v}</span><small>余り${c.left}</small></div>`);c.e=e;sfx('play');
    say(each?`宝${c.v}。${inn.length>1?`${inn.length}人で${each}ずつ`:`ひとりで${each}`}もらいました`:`宝${c.v}は分けられず、道に残ります`)}
   else if(c.k=='r'){relics.push(c);c.e=e=el(`<div class="card in inka-c re">${icon('anchor')}<span></span><small>秘宝</small></div>`);sfx('good');say('秘宝を発見！ひとりで浮上した人のもの')}
   else{crash=seen[c.i]>0;seen[c.i]++;e=el(`<div class="card in inka-c hz ${crash?'hit':''}">${icon(HZ[c.i][0])}<small>${HZ[c.i][1]}</small></div>`);sfx(crash?'bad':'turn');
    if(crash){relics.forEach(x=>x.e.classList.add('no'));gone[c.i]++;pool.splice(pool.findIndex(x=>x.k=='h'&&x.i==c.i),1);say(`${HZ[c.i][1]}が2枚目！<br>残っていた人は手持ちを失いました`);inn.forEach(p=>{p.bag=0;p.in=false;p.lost=true;tag(p,'失敗')})}
    else say(`${HZ[c.i][1]}。もう1枚出たら失敗です`)}
   path.append(e);showRe();path.scrollTop=path.scrollHeight;draw();T('card',{c,crash});
   if(crash){bar.remove();await ctx.wait(2300);break}
   await pace(900);
   if(!deck.length)break;
   inn.forEach(p=>tag(p,p.me?'選ぶ番':'考え中'));
   const q=msgE.innerHTML,pick=new Map;
   await Promise.all(inn.map(async p=>{pick.set(p,await ctx.decide(p.i,()=>{say(q+'<br>もっと潜りますか？');return choose()},()=>cpu(p)));if(p.me)act.innerHTML='';if(inn.length>pick.size){tag(p,'決めた');if(p.me)say(q+'<br>ほかの人を待っています')}}));
   inn.forEach(p=>tag(p,pick.get(p)?'潜る':'浮上',!pick.get(p)));
   const out=inn.filter(p=>!pick.get(p));
   if(out.length){const sum=loot.reduce((a,c)=>a+c.left,0),each=Math.floor(sum/out.length);let rest=sum-each*out.length;
    loot.forEach(c=>{const k=Math.min(c.left,rest);c.left=k;rest-=k;c.e.querySelector('small').textContent='余り'+k;c.e.classList.toggle('no',!k)});
    let rv=0;if(out.length==1&&relics.length){rv=rsum();out[0].relics+=relics.length;taken+=relics.length;relics.forEach(c=>{c.e.classList.add('no');pool.splice(pool.indexOf(c),1)});relics=[];showRe()}
    const stay=out.length>1&&relics.length;
    out.forEach(p=>{p.safe+=p.bag+each+rv;p.bag=0;p.in=false});T('out',{out});sfx('good');
    say(stay?`${out.length}人が同時に浮上${each?`。余りから${each}ずつ`:''}<br>秘宝は道に残ります`:`${out.length>3?out.length+'人':out.map(p=>p.name).join('と')}が浮上${each||rv?`。余りから${each}${out.length>1?'ずつ':''}${rv?`、秘宝${rv}点`:''}`:'して宝を確定'}`);draw();await pace(1200)}
   else{say('全員、もっと潜ります');await pace(600)}
   if(!ps.some(p=>p.in))break;
  }
  if(!crash)ps.filter(p=>p.in).forEach(p=>{p.safe+=p.bag;p.bag=0;p.in=false});
  relics.forEach(c=>pool.splice(pool.indexOf(c),1)); // 道に残った秘宝は沈んで消える
  T('end',{crash});
  bar.remove();draw();
  if(round<ROUNDS&&ctx.net){say(`${round}回目が終わりました`);await ctx.wait(1800)}
  else if(round<ROUNDS&&!ctx.auto){say(`${round}回目が終わりました`);act.innerHTML='';const b=el('<button class="btn">次の回へ</button>');act.append(b);await new Promise(r=>b.onclick=()=>{sfx('select');r()});act.innerHTML=''}
 }
 await ctx.wait(500);
 const o=[...ps].sort((a,b)=>b.safe-a.safe||b.relics-a.relics),same=(a,b)=>a.safe==b.safe&&a.relics==b.relics;
 const rows=o.map(p=>({seat:p.i,name:p.name,score:p.safe+'点'+(p.relics?`（秘宝${p.relics}）`:''),me:p.me,rank:1+o.findIndex(q=>same(q,p))}));
 const w=o.filter(p=>same(p,o[0]));
 ctx.result({title:w.length>1?'同点で1位':w[0].me?'あなたの勝ち':w[0].name+'の勝ち',rows,note:'同点なら秘宝の多い人が上です'});
}});
})();
