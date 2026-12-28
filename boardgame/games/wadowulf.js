/* ワドウルフ：1台を回すか、部屋で各自のスマホを使って遊ぶ。ひとりだけ違うお題の人を探す */
(()=>{
const W=`うどん/そば|おにぎり/サンドイッチ|カレー/シチュー|たこ焼き/お好み焼き|プリン/ゼリー|ショートケーキ/チーズケーキ|焼き肉/しゃぶしゃぶ|ポテトチップス/フライドポテト|みかん/りんご|いちご/さくらんぼ|コーヒー/紅茶|牛乳/ヨーグルト|チョコレート/クッキー|から揚げ/とんかつ|目玉焼き/ゆで卵|ハンバーガー/ピザ|アイスクリーム/かき氷|ぎょうざ/しゅうまい|みそ汁/コーンスープ|おせち/お雑煮|ドーナツ/ホットケーキ
かくれんぼ/おにごっこ|トランプ/すごろく|ジェットコースター/観覧車|スキー/スケート|サッカー/バスケットボール|野球/テニス|ボウリング/ビリヤード|カラオケ/ライブ|ブランコ/すべり台|つり/虫とり|花火/キャンプファイヤー|折り紙/ぬり絵|ジグソーパズル/積み木|なわとび/フラフープ|しりとり/なぞなぞ|映画/テレビドラマ
海/プール|水族館/動物園|図書館/本屋|コンビニ/スーパー|温泉/銭湯|遊園地/お祭り|学校/塾|病院/薬局|空港/駅|京都/奈良|山/川|歯医者/眼科|ホテル/旅館|公園/校庭|映画館/美術館
犬/猫|ライオン/トラ|うさぎ/ハムスター|イルカ/クジラ|ペンギン/アザラシ|カブトムシ/クワガタ|キリン/ゾウ|カラス/ハト|カエル/ヘビ|チョウ/トンボ|パンダ/コアラ|タコ/イカ|馬/牛|ひまわり/チューリップ
電車/バス|自転車/バイク|飛行機/船|傘/レインコート|めがね/コンタクトレンズ|歯みがき/洗顔|お風呂/シャワー|布団/ベッド|エアコン/扇風機|こたつ/ストーブ|スマホ/パソコン|手紙/メール|腕時計/目覚まし時計|掃除/洗濯|くつ下/手ぶくろ|えんぴつ/ボールペン|誕生日/クリスマス|お正月/お盆|雨/雪|消しゴム/修正テープ|冷蔵庫/電子レンジ|おばけ/宇宙人|昼寝/二度寝|警察官/消防士`.split(/[|\n]/).map(s=>s.split('/'));
const CSS=`
.wadowulf-m{flex:1;min-height:0;display:flex;flex-direction:column;gap:12px;animation:rise .3s both}
.wadowulf-m h2{margin:4px 0 0;font-size:24px;line-height:1.35;text-align:center;overflow-wrap:anywhere}.wadowulf-m p{margin:0;text-align:center;font-size:15px;color:var(--mist)}
.wadowulf-c{flex:1;min-height:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px}
.wadowulf-c>svg{width:104px}
.wadowulf-n{display:flex;align-items:center;justify-content:center;gap:18px}.wadowulf-n b{font-size:30px;min-width:3em;text-align:center}.wadowulf-n .btn{width:56px;padding:0;font-size:26px}
.wadowulf-g{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.wadowulf-g input{width:100%;height:46px;border:2px solid #8d6fae;border-radius:12px;background:#ffffff14;color:var(--cream);font-family:inherit;font-weight:700;font-size:16px;padding:0 12px;user-select:text;-webkit-user-select:text}
.wadowulf-g input::placeholder{color:var(--lilac);opacity:1}
.wadowulf-g input:focus{outline:0;border-color:var(--gold)}
.wadowulf-g button{min-height:54px;border-radius:14px;background:#ffffff1f;font-weight:700;padding:4px 8px;overflow-wrap:anywhere;line-height:1.25;transition:background .12s}
.wadowulf-g button.on{background:var(--cream);color:var(--ink)}
.wadowulf-w{width:100%;height:150px;border-radius:20px;background:#2a2358d9;display:grid;place-items:center;text-align:center;font-weight:900;font-size:30px;padding:10px;color:var(--lilac)}
.wadowulf-w small{display:block;font-size:15px;font-weight:500}.wadowulf-w.on{background:var(--cream);color:var(--ink)}
.wadowulf-h{width:100%;min-height:92px;touch-action:none;-webkit-touch-callout:none}
.wadowulf-t{font-size:78px;line-height:1;font-weight:900;font-variant-numeric:tabular-nums}.wadowulf-t.low{color:var(--coral)}
.wadowulf-bar{width:100%;height:12px;border-radius:6px;background:#ffffff1f;overflow:hidden}.wadowulf-bar i{display:block;height:100%;background:var(--teal);transform-origin:left;transition:transform .3s linear}

.wadowulf-s{display:grid;grid-template-columns:1fr 1fr;gap:6px;width:100%}.wadowulf-s span{display:flex;align-items:center;gap:6px;min-height:36px;padding:3px 8px;border-radius:10px;background:#ffffff14;font-weight:700;font-size:14px;line-height:1.2;transition:background .2s}.wadowulf-s span.on{background:#6d4f9e}.wadowulf-s i{width:24px;height:24px;flex:none;border-radius:50%;background:var(--c);display:grid;place-items:center}.wadowulf-s i svg{width:76%}.wadowulf-s u{margin-left:auto;text-decoration:none;font-size:12.5px;color:var(--mist);text-align:right}
.wadowulf-m .wadowulf-r{width:100%;height:58px;border-radius:14px;background:#2a2358d9;touch-action:none;-webkit-touch-callout:none;font-weight:700;font-size:16px;flex:none}.wadowulf-m .wadowulf-r.on{background:var(--cream);color:var(--ink);font-size:20px}
.wadowulf-m .wadowulf-a .btn{padding:8px 6px}.wadowulf-i{width:100%;height:58px;border:2px solid #8d6fae;border-radius:14px;background:var(--cream);color:var(--ink);font:700 20px "Zen Maru Gothic",sans-serif;text-align:center;user-select:text;-webkit-user-select:text}.wadowulf-i:focus{outline:0;border-color:var(--gold)}
.wadowulf-a{flex:none}.wadowulf-a .btn{flex:1}`;
let count=4,names=[],used=[]; // もう一度遊ぶときに人数と名前を引きつぐ
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
/* 部屋：各自のスマホに自分のお題だけを出す */
const flat=t=>String(t).normalize('NFKC').toLowerCase().replace(/[\s・。、.,!?「」]/g,'').replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96));
async function room(ctx){
 const {root,el,icon,sfx,u,auto,n}=ctx,ps=ctx.players(),my=ps[ctx.me],all=ps.map(p=>p.i),tm=ctx.opts.t||3;
 if(n<3)return ctx.result({title:'3人から遊べます',rows:ps.map(p=>({seat:p.i,name:p.name,me:p.me,score:'',rank:1})),note:'3人以上そろってから「もう一度」を押してください'}); // 直前に抜けた人がいた時
 root.append(el(`<style id="css-wadowulf">${CSS}</style>`));let scr;
 const show=h=>{if(scr)scr.remove();scr=el(`<div class="wadowulf-m">${h}</div>`);root.append(scr);return scr},$=s=>scr.querySelector(s);
 const list=(on,txt)=>`<div class="wadowulf-s">${ps.map(p=>`<span class="${on(p.i)?'on':''}" style="--c:${p.color}"><i>${icon(p.icon,'#34235f')}</i>${p.name}<u>${txt(p.i)}</u></span>`).join('')}</div>`;
 const who=i=>ps[i].me?'あなた':ps[i].name+'さん';
 // お題は、親が最近遊んでいない物から選ぶ。配役は全員同じ乱数で決める
 if(used.length>=W.length)used=used.slice(-1);
 let k=await ctx.once(()=>u.pick(W.map((_,i)=>i).filter(i=>!used.includes(i))));if(!W[k])k=0;used=used.filter(i=>i!=k).concat(k);
 const [major,minor]=ctx.shuffle(W[k]),wn=ctx.opts.w==2&&n>=6?2:1,wolves=ctx.shuffle(all).slice(0,wn),isW=i=>wolves.includes(i),first=ctx.rnd(n),word=isW(my.i)?minor:major;
 // 押している間だけ見えるボタン
 const hold=(b,see,hide)=>{let on=false;const a=e=>{on=true;see()},z=()=>{if(on){on=false;hide()}};
  b.onpointerdown=e=>{e.preventDefault();try{b.setPointerCapture(e.pointerId)}catch(_){}a()};b.onpointerup=b.onpointercancel=b.onlostpointercapture=b.onblur=z;b.oncontextmenu=e=>e.preventDefault();
  b.onkeydown=e=>{if(e.key==' '||e.key=='Enter'){e.preventDefault();a()}};b.onkeyup=z;ctx.on(document,'visibilitychange',z)};
 const again='<button class="wadowulf-r">自分のお題を見る（押している間）</button>',wire=()=>{const b=$('.wadowulf-r');if(b){const t=b.textContent;hold(b,()=>{b.textContent=word;b.classList.add('on')},()=>{b.textContent=t;b.classList.remove('on')})}};
 // 1 全員が自分のお題を見る
 const seen=new Set,wait1=()=>show(`<h2>ほかの人を待っています</h2><p>全員が見たら、話し合いが始まります</p><div class="wadowulf-c">${list(i=>seen.has(i),i=>seen.has(i)?'見ました':'まだ')}</div>${again}`)&&wire();wait1();
 await Promise.all(all.map(async i=>{await ctx.decide(i,()=>new Promise(r=>{
   show(`<h2>あなたのお題</h2><p>ほかの人に見えないようにしてください</p><div class="wadowulf-c"><div class="wadowulf-w"></div><button class="btn wadowulf-h">押している間だけ見える</button><p>ウルフは${wn}人。自分かどうかは分かりません</p></div><div class="wadowulf-a row"><button class="btn sub" data-next disabled>覚えました</button></div>`);
   const w=$('.wadowulf-w'),nx=$('[data-next]'),hid='<span>？<small>まだ隠れています</small></span>';w.innerHTML=hid;
   hold($('.wadowulf-h'),()=>{w.textContent=word;w.classList.add('on')},()=>{w.innerHTML=hid;w.classList.remove('on');nx.disabled=false;nx.classList.remove('sub')});
   nx.onclick=()=>{sfx('select');r(1)}}),()=>1);
  seen.add(i);if(seen.has(my.i)&&seen.size<n)wait1()}));
 // 2 話し合い。始まりの時刻は1台が決め、延長と終わりは全員に同じ順で届く
 let no=0;
 const talk=async(mins,head,sub)=>{const id=++no,late=ctx.ff,t0=await ctx.once(()=>Date.now()),now=Date.now();let total=mins*60e3,end=(late&&Number.isFinite(t0)?Math.min(now,t0):now)+total,on=true,sent=0;
  show(`<h2>${head}</h2><p>${sub}</p><div class="wadowulf-c"><div class="wadowulf-t" role="timer"></div><div class="wadowulf-bar"><i></i></div><p class="wadowulf-x">お題の言葉は言わず、少しずつ探りましょう</p></div>${again}<div class="wadowulf-a row"></div>`);wire();sfx('turn');
  const t=$('.wadowulf-t'),bar=$('.wadowulf-bar i'),row=$('.wadowulf-a'),b=(txt,c,f)=>{const e=el(`<button class="btn ${c}">${txt}</button>`);e.onclick=()=>{sfx('select');f()};row.append(e)};
  const base=()=>{row.innerHTML='';b('1分のばす','sub',()=>ctx.post({id,more:my.i}));b('話し合いを終える','',()=>{row.innerHTML='';b('まだ話す','sub',base);b('全員で投票へ進む','',()=>{ctx.post({id,end:my.i});base()})})};base();
  // 時間切れは親が知らせる。親が替わった時のために、届くまで1秒おきに確かめる
  const tick=()=>{if(!on)return;const now=Date.now(),l=Math.max(0,end-now),s=Math.ceil(l/1000);t.textContent=`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;t.classList.toggle('low',s<=10);bar.style.transform=`scaleX(${Math.min(1,l/total)})`;
   if((auto||!l)&&ctx.leader&&!ctx.ff&&now-sent>1000){sent=now;if(auto&&u.rnd(2))ctx.post({id,more:my.i});ctx.post({id,end:-1})}ctx.later(tick,250)};tick();
  while(on){const m=await ctx.nextPost();if(!m||m.id!==id)continue;
   if(m.end!=null){on=false;if(ps[m.end])ctx.toast(`${ps[m.end].name}が話し合いを終えました`)}
   else if(ps[m.more]){end=Math.max(end,late?0:Date.now())+60e3;total=Math.max(total,end-Date.now());$('.wadowulf-x').textContent=`${ps[m.more].name}が1分のばしました`}}};
 // 3 投票。自分には入れられない
 const vote=async(cand,head)=>{const v=Array(n).fill(null),wait2=()=>show(`<h2>ほかの人を待っています</h2><p>全員が投票したら、結果が出ます</p><div class="wadowulf-c">${list(i=>v[i]!=null,i=>v[i]!=null?'投票ずみ':'考え中')}</div>`);wait2();
  await Promise.all(all.map(async i=>{const c=cand.filter(j=>j!=i);let x=await ctx.decide(i,()=>new Promise(r=>{sfx('turn');let sel=null;
    show(`<h2>${head}</h2><p>ウルフだと思う人を1人選んでください</p><div class="wadowulf-g">${c.map(j=>`<button data-i="${j}" aria-pressed="false">${ps[j].name}</button>`).join('')}</div><div class="wadowulf-c" style="min-height:0"></div>${again}<div class="wadowulf-a row"><button class="btn" data-ok disabled>この人に投票する</button></div>`);wire();
    scr.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{sel=+b.dataset.i;sfx('select');scr.querySelectorAll('[data-i]').forEach(x=>{x.classList.toggle('on',x==b);x.setAttribute('aria-pressed',x==b)});$('[data-ok]').disabled=false});
    $('[data-ok]').onclick=()=>{sfx('play');r(sel)}}),()=>u.pick(c));
   v[i]=c.includes(x)?x:c[0];if(v[my.i]!=null&&v.includes(null))wait2()}));
  const cnt=all.map(j=>v.filter(x=>x==j).length),mx=Math.max(...cnt);return{v,cnt,top:all.filter(j=>cnt[j]==mx)}};
 const votes=r=>list(i=>r.top.includes(i),i=>`${r.cnt[i]}票<br>→ ${ps[r.v[i]].name}`);
 await talk(tm,'お題について話そう',`${who(first)}から始めましょう`);
 let r=await vote(all,'ウルフはだれ？'),chosen=null,wolfWin=true;
 if(r.top.length>1){show(`<h2>同じ数になりました</h2><p>あと1分話して、もう一度投票します</p><div class="wadowulf-c">${votes(r)}</div>`);sfx('turn');await ctx.wait(4500);
  const c=r.top;await talk(1,'あと1分だけ話そう',`次は ${c.map(i=>ps[i].name).join('・')} から選びます`);r=await vote(c,'決選投票')}
 // 4 正体
 if(r.top.length>1){show(`<div class="wadowulf-c">${icon('fish','var(--teal)')}<h2>また同じ数でした</h2><p>ウルフは逃げきりました</p>${votes(r)}</div>`);sfx('bad');await ctx.wait(4500)}
 else{chosen=r.top[0];const C=ps[chosen],nm=who(chosen);show(`<h2>選ばれたのは<br>${nm}</h2><div class="wadowulf-c">${votes(r)}</div>`);sfx('turn');await ctx.wait(4000);
  if(!isW(chosen)){show(`<div class="wadowulf-c">${icon('fish','var(--teal)')}<h2>${nm}は<br>ウルフではありません</h2><p>ウルフは逃げきりました</p></div>`);sfx('bad');await ctx.wait(3500)}
  else{const j=all.find(i=>!isW(i));show(`<div class="wadowulf-c">${icon('shark','var(--coral)')}<h2>${nm}は<br>ウルフでした</h2><p>逆転のチャンス。${C.me?'':nm+'が、'}<br>みんなのお題を考えています</p></div>`);sfx('good');
   let g=await ctx.decide(chosen,()=>new Promise(ok=>{show(`<div class="wadowulf-c" style="justify-content:flex-start">${icon('shark','var(--coral)')}<h2>あなたは<br>ウルフでした</h2><p>みんなのお題を当てれば逆転勝ち。<br>答えは1回だけです</p><input class="wadowulf-i" maxlength="16" placeholder="みんなのお題" aria-label="みんなのお題" autocomplete="off" enterkeyhint="done"><button class="btn" style="width:100%" data-ok disabled>これで答える</button></div>`);
     const x=$('.wadowulf-i'),b=$('[data-ok]');x.oninput=()=>b.disabled=!x.value.trim();b.onclick=()=>{sfx('play');x.blur();ok(x.value.trim())}}),()=>u.pick([major,minor,major+'かな']));
   g=String(g??'').slice(0,20);const gh=`<div class="wadowulf-w on" style="overflow-wrap:anywhere"><span><small>${nm}の答え</small>${esc(g||'（答えなし）')}</span></div>`;
   if(flat(g)==flat(major))wolfWin=true;
   else if(!flat(g))wolfWin=false;
   else{show(`<h2>逆転なるか</h2><div class="wadowulf-c">${gh}<p>${who(j)}が、合っているか確かめています</p></div>`);
    wolfWin=await ctx.decide(j,()=>new Promise(ok=>{sfx('turn');show(`<h2>合っていますか</h2><div class="wadowulf-c">${gh}<p>みんなのお題は「${major}」。<br>同じ物なら「当たり」を押してください</p></div><div class="wadowulf-a row"><button class="btn sub" data-n>外れ</button><button class="btn" data-y>当たり</button></div>`);$('[data-n]').onclick=()=>ok(false);$('[data-y]').onclick=()=>ok(true)}),()=>flat(g).includes(flat(major)))===true}
   show(`<h2>${wolfWin?'当たり！逆転です':'外れました'}</h2><div class="wadowulf-c">${gh}<p>みんなのお題は「${major}」</p></div>`);sfx(wolfWin?'good':'bad');await ctx.wait(3500)}}
 const rows=all.map(i=>({seat:i,name:ps[i].name+(isW(i)?'（ウルフ）':''),score:isW(i)==wolfWin?'勝ち':'',me:ps[i].me,rank:isW(i)==wolfWin?1:2})).sort((a,b)=>a.rank-b.rank||a.seat-b.seat);
 ctx.result({title:wolfWin?'ウルフの勝ち':'みんなの勝ち',rows,note:`みんなのお題「${major}」<br>ウルフのお題「${minor}」`});
}
SEA.add({id:'wadowulf',name:'ワドウルフ',kind:'card',icon:'fish',color:'var(--coral)',people:'3〜8人',min:3,max:8,noCpu:true,
rules:['1台のスマホを回すか、部屋に集まって各自のスマホで遊びます。','みんなに同じお題が配られますが、ウルフだけ少し違うお題です。','自分がウルフかどうかは、誰にも知らされません。','お題について話し、違うお題の人を探します。','最後に投票し、いちばん多い人を選びます。同じ数なら、あと1分話して決め直します。','部屋では、決め直しも同じ数ならウルフの勝ちです。','ウルフが選ばれても、みんなのお題を当てれば逆転勝ちです。'],
options:[{key:'t',label:'話し合いの時間',choices:[[1,'1分'],[3,'3分'],[5,'5分']],def:3},{key:'w',label:'ウルフの人数',choices:[[1,'1人'],[2,'2人（6人以上）']],def:1}],
async start(ctx){
 if(ctx.net)return room(ctx);
 const {root,el,icon,rnd,pick,shuffle,sfx,auto}=ctx,want=ctx.opts.w||1;let n=auto?(ctx.n>=3?ctx.n:pick(want==2?[6,7,8]:[3,4,5,6,7,8])):want==2?Math.max(6,count):count;
 const nm=i=>(names[i]||'').trim()||`${i+1}人目`,H=i=>esc(nm(i));
 root.append(el(`<style id="css-wadowulf">${CSS}</style>`));let scr;
 const show=h=>{if(scr)scr.remove();scr=el(`<div class="wadowulf-m">${h}</div>`);root.append(scr);return scr};
 const $=s=>scr.querySelector(s);
 // 画面を出し、data-v のボタンが押されるまで待つ。auto では def を返す
 const page=(h,def)=>{show(h);return auto?ctx.wait(0).then(()=>def):new Promise(r=>scr.addEventListener('click',e=>{const b=e.target.closest('[data-v]');if(b&&!b.disabled){sfx('select');r(b.dataset.v)}}))};
 const btn=(v,t,c='')=>`<button class="btn ${c}" data-v="${v}">${t}</button>`;
 // 1 人数と名前
 if(!auto){show(`<h2>何人で遊びますか</h2><div class="wadowulf-n"><button class="btn sub" data-d="-1" aria-label="減らす">−</button><b></b><button class="btn sub" data-d="1" aria-label="増やす">＋</button></div><p></p><div class="wadowulf-g"></div><div class="wadowulf-c" style="min-height:0"></div><div class="wadowulf-a row"><button class="btn" data-go>お題を配る</button></div>`);
  const lo=want==2?6:3,draw=()=>{$('.wadowulf-n b').textContent=n+'人';$('p').textContent=`名前は押すと変えられます。ウルフは${want}人`;scr.querySelectorAll('[data-d]').forEach(b=>b.disabled=b.dataset.d<0?n<=lo:n>=8);
   const g=$('.wadowulf-g');while(g.children.length>n)g.lastChild.remove();while(g.children.length<n){const i=g.children.length,x=el(`<input maxlength="8" placeholder="${i+1}人目" aria-label="${i+1}人目の名前" autocomplete="off">`);x.value=names[i]||'';x.oninput=()=>names[i]=x.value;g.append(x)}};
  scr.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{n+=+b.dataset.d;sfx('select');draw()});draw();
  await new Promise(r=>$('[data-go]').onclick=()=>{sfx('play');r()});count=n}
 // 2 お題とウルフを決める。遊んだお題は、ひと回りするまで出さない
 if(used.length>=W.length)used=used.slice(-1);
 const k=pick(W.map((_,i)=>i).filter(i=>!used.includes(i)));used.push(k);
 const [major,minor]=shuffle(W[k]),wolves=shuffle([...Array(n).keys()]).slice(0,want==2&&n>=6?2:1),isW=i=>wolves.includes(i);
 // 3 順番に見る
 for(let i=0;i<n;i++){
  await page(`<div class="wadowulf-c">${icon('fish','var(--coral)')}<p>${i+1} / ${n}</p><h2>${H(i)}さんに<br>渡してください</h2><p>ほかの人は画面を見ないでね</p></div><div class="wadowulf-a row">${btn(1,'受け取りました')}</div>`);
  if(auto)continue;
  show(`<h2>${H(i)}さんのお題</h2><div class="wadowulf-c"><div class="wadowulf-w"></div><button class="btn wadowulf-h">押している間だけ見える</button><p>覚えたら指を離してください</p></div><div class="wadowulf-a row"><button class="btn sub" data-next disabled>${i<n-1?'隠して次の人へ':'話し合いへ'}</button></div>`);
  const w=$('.wadowulf-w'),h=$('.wadowulf-h'),nx=$('[data-next]'),hid='<span>？<small>まだ隠れています</small></span>';w.innerHTML=hid;
  const see=()=>{w.textContent=isW(i)?minor:major;w.classList.add('on')},hide=()=>{if(!w.classList.contains('on'))return;w.innerHTML=hid;w.classList.remove('on');nx.disabled=false;nx.classList.remove('sub')};
  h.onpointerdown=e=>{e.preventDefault();try{h.setPointerCapture(e.pointerId)}catch(_){}see()};h.onpointerup=h.onpointercancel=h.onlostpointercapture=h.onblur=hide;h.oncontextmenu=e=>e.preventDefault();
  h.onkeydown=e=>{if(e.key==' '||e.key=='Enter'){e.preventDefault();see()}};h.onkeyup=hide;
  ctx.on(document,'visibilitychange',hide);
  await new Promise(r=>nx.onclick=()=>{hide();sfx('select');r()});
 }
 await page(`<div class="wadowulf-c">${icon('wave','var(--teal)')}<h2>全員が見ました</h2><p>スマホをみんなの真ん中に置いてください</p></div><div class="wadowulf-a row">${btn(1,'話し合いを始める')}</div>`);
 // 4 話し合いと投票
 let mins=ctx.opts.t||3,chosen=null;const first=rnd(n);
 while(chosen==null){
  if(!auto){let total=mins*60e3,end=Date.now()+total,done;const fin=new Promise(r=>done=r);
   show(`<h2>お題について話そう</h2><p>${H(first)}さんから始めましょう</p><div class="wadowulf-c"><div class="wadowulf-t" role="timer"></div><div class="wadowulf-bar"><i></i></div><p>お題の言葉は言わず、少しずつ探りましょう</p></div><div class="wadowulf-a row"><button class="btn sub" data-p>1分のばす</button><button class="btn" data-e>話し合いを終える</button></div>`);
   const t=$('.wadowulf-t'),bar=$('.wadowulf-bar i');let on=true;
   const tick=()=>{if(!on)return;const l=Math.max(0,end-Date.now()),s=Math.ceil(l/1000);t.textContent=`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;t.classList.toggle('low',s<=10);bar.style.transform=`scaleX(${Math.min(1,l/total)})`;if(!l){on=false;sfx('good');done()}else ctx.later(tick,250)};tick();
   $('[data-p]').onclick=()=>{end+=60e3;total=Math.max(total,end-Date.now());sfx('select')};$('[data-e]').onclick=()=>{on=false;sfx('select');done()};await fin}
  // 5 みんなで1人を選ぶ
  if(auto){chosen=rnd(n);break}
  show(`<h2>「せーの」で指をさそう</h2><p>いちばん多かった人を押してください</p><div class="wadowulf-g">${[...Array(n).keys()].map(i=>`<button data-i="${i}" aria-pressed="false">${H(i)}</button>`).join('')}</div><div class="wadowulf-c" style="min-height:0"></div><div class="wadowulf-a row"><button class="btn sub" data-r>決まらない<br><small>あと1分話す</small></button><button class="btn" data-ok disabled>この人に決める</button></div>`);
  let sel=null;scr.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{sel=+b.dataset.i;sfx('select');scr.querySelectorAll('[data-i]').forEach(x=>{x.classList.toggle('on',x==b);x.setAttribute('aria-pressed',x==b)});$('[data-ok]').disabled=false});
  chosen=await new Promise(r=>{$('[data-ok]').onclick=()=>r(sel);$('[data-r]').onclick=()=>r(null)});mins=1}
 // 6 正体と逆転
 let wolfWin=!isW(chosen);
 await page(`<div class="wadowulf-c">${icon('anchor','var(--gold)')}<p>選ばれたのは</p><h2>${H(chosen)}さん</h2></div><div class="wadowulf-a row">${btn(1,'正体を見る')}</div>`);
 sfx(isW(chosen)?'good':'bad');
 if(isW(chosen)){
  await page(`<div class="wadowulf-c">${icon('shark','var(--coral)')}<h2>${H(chosen)}さんは<br>ウルフでした</h2><p>逆転のチャンス。みんなのお題は何だったか、<br>声に出して1回だけ答えてください</p></div><div class="wadowulf-a row">${btn(1,'答えたので、お題を見る')}</div>`);
  wolfWin=(await page(`<h2>みんなのお題は</h2><div class="wadowulf-c"><div class="wadowulf-w on">${major}</div><p>${H(chosen)}さんの答えは当たりましたか</p></div><div class="wadowulf-a row">${btn(0,'外れた','sub')}${btn(1,'当たった')}</div>`,String(rnd(2))))=='1';
 }else await page(`<div class="wadowulf-c">${icon('fish','var(--teal)')}<h2>${H(chosen)}さんは<br>ウルフではありません</h2><p>ウルフは逃げきりました</p></div><div class="wadowulf-a row">${btn(1,'結果を見る')}</div>`);
 const rows=[...Array(n).keys()].map(i=>({name:H(i)+(isW(i)?'（ウルフ）':''),score:isW(i)==wolfWin?'勝ち':'',seat:i,me:isW(i),rank:isW(i)==wolfWin?1:2})).sort((a,b)=>a.rank-b.rank);
 ctx.result({title:wolfWin?'ウルフの勝ち':'みんなの勝ち',rows,note:`みんなのお題「${major}」<br>ウルフのお題「${minor}」`});
}});
})();
