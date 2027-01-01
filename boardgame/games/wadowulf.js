/* ワドウルフ：1台を回すか、部屋で各自のスマホを使って遊ぶ。ひとりだけ違うお題の人を探す */
(()=>{
const W=`うどん/そば|おにぎり/サンドイッチ|カレー/シチュー|たこ焼き/お好み焼き|プリン/ゼリー|ショートケーキ/チーズケーキ|焼き肉/しゃぶしゃぶ|ポテトチップス/フライドポテト|みかん/りんご|いちご/さくらんぼ|コーヒー/紅茶|牛乳/ヨーグルト|チョコレート/クッキー|から揚げ/とんかつ|目玉焼き/ゆで卵|ハンバーガー/ピザ|アイスクリーム/かき氷|ぎょうざ/しゅうまい|みそ汁/コーンスープ|おせち/お雑煮|ドーナツ/ホットケーキ
かくれんぼ/おにごっこ|トランプ/すごろく|ジェットコースター/観覧車|スキー/スケート|サッカー/バスケットボール|野球/テニス|ボウリング/ビリヤード|カラオケ/ライブ|ブランコ/すべり台|つり/虫とり|花火/キャンプファイヤー|折り紙/ぬり絵|ジグソーパズル/積み木|なわとび/フラフープ|しりとり/なぞなぞ|映画/テレビドラマ
海/プール|水族館/動物園|図書館/本屋|コンビニ/スーパー|温泉/銭湯|遊園地/お祭り|学校/塾|病院/薬局|空港/駅|京都/奈良|山/川|歯医者/眼科|ホテル/旅館|公園/校庭|映画館/美術館
犬/猫|ライオン/トラ|うさぎ/ハムスター|イルカ/クジラ|ペンギン/アザラシ|カブトムシ/クワガタ|キリン/ゾウ|カラス/ハト|カエル/ヘビ|チョウ/トンボ|パンダ/コアラ|タコ/イカ|馬/牛|ひまわり/チューリップ
電車/バス|自転車/バイク|飛行機/船|傘/レインコート|めがね/コンタクトレンズ|歯みがき/洗顔|お風呂/シャワー|布団/ベッド|エアコン/扇風機|こたつ/ストーブ|スマホ/パソコン|手紙/メール|腕時計/目覚まし時計|掃除/洗濯|くつ下/手ぶくろ|えんぴつ/ボールペン|誕生日/クリスマス|お正月/お盆|雨/雪|消しゴム/修正テープ|冷蔵庫/電子レンジ|おばけ/宇宙人|昼寝/二度寝|警察官/消防士`.split(/[|\n]/).map(s=>s.split('/'));
/* 絵は Blender で描いた img/wadowulf。--u は丸テーブルの1単位（テーブルの直径が7）。テーブルは38度ななめ上から見た形で、奥行きは .788 倍 */
const IMG=n=>`img/wadowulf/${n}.webp?v=01012000`,TW=7.3,TH=6.6;
const CSS=`
.wadowulf-m{flex:1;min-height:0;display:flex;flex-direction:column;gap:10px;color:var(--ink);animation:fade .25s both}.wadowulf-m.same{animation:none}
.wadowulf-m h2{margin:2px 0 0;font-size:24px;line-height:1.3;font-weight:800;text-align:center;overflow-wrap:anywhere}.wadowulf-m p{margin:0;text-align:center;font-size:14px;line-height:1.45;font-weight:700;color:var(--sub);text-wrap:balance}
.wadowulf-c{flex:1;min-height:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px}
.wadowulf-m img{pointer-events:none;-webkit-user-drag:none;max-width:none}
/* 丸テーブル */
.wadowulf-tw{flex:1;min-height:0;container-type:size;display:grid;place-items:center;margin:0 -6px}.wadowulf-tb{position:relative;width:min(100cqw,100cqh*${TW/TH});aspect-ratio:${TW}/${TH};container-type:inline-size}
.wadowulf-tb>*{--u:${100/TW}cqw}.wadowulf-tb>.t{position:absolute;width:calc(var(--u)*7.3);left:0;top:calc(50% - var(--u)*3.45);filter:drop-shadow(-4px 9px 10px #3f547338)}
.wadowulf-p{position:absolute;width:0;height:0;transition:left .35s cubic-bezier(.3,.8,.3,1),top .35s cubic-bezier(.3,.8,.3,1)}.wadowulf-p img{position:absolute}.wadowulf-p .s{z-index:1;width:calc(var(--u)*3);left:calc(var(--u)*-1.5);top:calc(var(--u)*-1.5);opacity:.6;transition:opacity .2s}
.wadowulf-p{--u2:calc(var(--u)*var(--q,1))}.wadowulf-p .o{z-index:var(--z,5);position:absolute;width:calc(var(--u2)*1.9);height:calc(var(--u2)*1.9);left:calc(var(--u2)*-.95);top:calc(var(--u2)*-1.35);transition:transform .25s cubic-bezier(.3,1.5,.5,1);display:block}.wadowulf-p .o img{width:100%;left:0;top:0}
.wadowulf-p .r{z-index:2;position:absolute;width:calc(var(--u2)*1.5);height:calc(var(--u2)*1.18);left:calc(var(--u2)*-.75);top:calc(var(--u2)*-.6);border-radius:50%;border:3px solid #ea7751;background:#ea775126;opacity:0;transition:opacity .2s}
.wadowulf-p.on .r{opacity:1}.wadowulf-p.on .o{transform:translateY(calc(var(--u)*-.2))}.wadowulf-p.on .s{opacity:.35}.wadowulf-p.dim .o,.wadowulf-p.dim .wadowulf-l{opacity:.42}
.wadowulf-p button{position:absolute;width:calc(var(--u)*1.75);height:calc(var(--u)*2.1);left:calc(var(--u)*-.875);top:calc(var(--u)*-1.3);border-radius:calc(var(--u)*.6);z-index:70}.wadowulf-p button:active~.o{filter:brightness(.9)}
.wadowulf-l{position:absolute;top:calc(var(--u)*.3);left:0;transform:translateX(-50%);z-index:60;display:flex;gap:4px;align-items:center;justify-content:center;height:clamp(20px,5.8cqw,30px);width:max-content;max-width:calc(var(--u)*var(--l,2));padding:0 8px;border-radius:15px;background:#fff;box-shadow:0 1px 2px #3f547333,0 3px 9px #3f547330;font-size:clamp(12px,3.2cqw,17px);font-weight:800;color:var(--ink);transition:background .25s,color .25s;pointer-events:none}.wadowulf-l b{min-width:0;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.wadowulf-l small{flex:none;font-size:.9em;font-weight:800;color:#2b7f8d}.wadowulf-p.on .wadowulf-l{background:#ea7751;color:#fff}.wadowulf-p.on small{color:#fff}
.wadowulf-p .k{position:absolute;width:calc(var(--u)*1.25);left:calc(var(--u)*.05);top:calc(var(--u)*-.62);z-index:calc(var(--z,5) + 1)}.wadowulf-p .k.go{animation:wadowulf-k .35s ease-in both}@keyframes wadowulf-k{to{transform:translateY(calc(var(--u)*-.5)) scale(.6);opacity:0}}
.wadowulf-v{position:absolute;width:0;height:0;left:calc(var(--u)*.62);top:calc(var(--u)*(.02 - var(--k)*.115));z-index:calc(var(--z,5) + 1);animation:wadowulf-v .42s cubic-bezier(.5,0,.8,.7) both}.wadowulf-v img{width:calc(var(--u)*.82);left:calc(var(--u)*-.41);top:calc(var(--u)*-.41)}@keyframes wadowulf-v{0%{transform:translateY(calc(var(--u)*-1.3)) scale(1.25);opacity:0}65%{transform:none;opacity:1}80%{transform:translateY(calc(var(--u)*-.1))}100%{transform:none}}
.wadowulf-p.hop .o{animation:wadowulf-h .5s both}@keyframes wadowulf-h{0%{transform:scale(1.06,.92)}40%{transform:translateY(calc(var(--u)*-.5)) scale(1)}72%{transform:none}84%{transform:scale(1.07,.92)}100%{transform:none}}
.wadowulf-p.new .o{animation:wadowulf-d .42s both}.wadowulf-p.new .s,.wadowulf-p.new .wadowulf-l{animation:fade .25s .2s both}@keyframes wadowulf-d{0%{transform:translateY(calc(var(--u)*-1.3)) scale(1.1);opacity:0}60%{transform:none;opacity:1}78%{transform:scale(1.08,.9)}100%{transform:none}}
.wadowulf-m:has(.wadowulf-g) .wadowulf-tb .wadowulf-l{display:none}
/* 砂時計（21コマ） */
.wadowulf-hg{position:absolute;left:calc(50% - var(--u)*.78);top:calc(50% - var(--u)*1.4);width:calc(var(--u)*1.56);aspect-ratio:1.6/2.3;background:url(${IMG('h')}) 0 0/2100% 100%;z-index:31;filter:drop-shadow(-5px 5px 5px #3f547340);pointer-events:none}.wadowulf-hg.in{animation:wadowulf-f .7s cubic-bezier(.4,0,.3,1) both}@keyframes wadowulf-f{from{transform:rotate(-180deg)}}
.wadowulf-t{text-align:center;font-size:54px;line-height:1;font-weight:800;font-variant-numeric:tabular-nums;transition:color .3s}.wadowulf-t.low{color:#d9533a}.wadowulf-t.add{animation:wadowulf-a .35s both}@keyframes wadowulf-a{40%{transform:scale(1.12)}}
/* 正体の台 */
.wadowulf-st{--u:min(29vw,15vh,150px);flex:none;position:relative;width:calc(var(--u)*3.1);height:calc(var(--u)*2.45)}.wadowulf-st>img{position:absolute;width:100%;left:0;top:calc(var(--u)*-.2);filter:drop-shadow(-4px 8px 9px #3f547338)}.wadowulf-st .wadowulf-p{left:50%;top:calc(var(--u)*1.37)}.wadowulf-st .wadowulf-p .o{width:calc(var(--u)*2.1);height:calc(var(--u)*2.1);left:calc(var(--u)*-1.05);top:calc(var(--u)*-1.5)}
.wadowulf-st .k{width:calc(var(--u)*1.1);left:calc(var(--u)*.32);top:calc(var(--u)*-.2)}
.wadowulf-p .w{opacity:0}.wadowulf-p.sp .o{animation:wadowulf-s 1.5s cubic-bezier(.3,0,.2,1) both}.wadowulf-p.sp.wf .w{animation:wadowulf-on 1.5s both}.wadowulf-p.sp.wf .n{animation:wadowulf-off 1.5s both}.wadowulf-p.wf:not(.sp) .w{opacity:1}.wadowulf-p.wf:not(.sp) .n{opacity:0}
@keyframes wadowulf-s{0%{transform:none}50%{transform:translateY(calc(var(--u)*-.35)) rotateY(810deg)}85%{transform:rotateY(1080deg)}92%{transform:rotateY(1080deg) scale(1.07,.93)}100%{transform:rotateY(1080deg)}}@keyframes wadowulf-on{0%,49.9%{opacity:0}50%,100%{opacity:1}}@keyframes wadowulf-off{0%,49.9%{opacity:1}50%,100%{opacity:0}}
.wadowulf-after{animation:rise .35s 1.25s both}
/* お題の札 */
.wadowulf-w{position:relative;width:min(100%,46vh,400px);aspect-ratio:3.5/2.42;container-type:inline-size;filter:drop-shadow(-4px 9px 9px #3f54733d);flex:none}.wadowulf-w img{position:absolute;width:100%;left:0;top:50%;transform:translateY(-50%)}
.wadowulf-w span{position:absolute;inset:14% 9% 16%;display:grid;place-content:center;text-align:center;font-weight:800;color:#2f3640;line-height:1.2;overflow-wrap:anywhere;word-break:keep-all}.wadowulf-w small{display:block;font-size:4.6cqw;font-weight:700;color:var(--sub);margin-bottom:2px}
.wadowulf-w .f{opacity:0}.wadowulf-w.on .f{opacity:1}.wadowulf-w.on .b{opacity:0}.wadowulf-w.flip{animation:wadowulf-w .26s ease-out both}.wadowulf-w.flip .f{animation:wadowulf-on .26s both}.wadowulf-w.flip .b{animation:wadowulf-off .26s both}@keyframes wadowulf-w{50%{transform:translateY(-10px) scale(1.03,.06)}}
.wadowulf-w.in{animation:wadowulf-i .4s cubic-bezier(.2,.8,.3,1) both}@keyframes wadowulf-i{from{transform:translateY(-60px) rotate(-7deg) scale(1.08);opacity:0}}
.wadowulf-m .wadowulf-h{width:100%;min-height:78px;touch-action:none;-webkit-touch-callout:none;font-size:18px;font-weight:800;border-radius:20px;flex:none}
.wadowulf-m .wadowulf-r{width:100%;height:54px;border-radius:16px;background:#fff;box-shadow:var(--sh);touch-action:none;-webkit-touch-callout:none;font-weight:800;font-size:15px;flex:none;display:flex;align-items:center;justify-content:center;gap:4px;color:var(--ink)}.wadowulf-r img{width:46px;margin:-8px 0}.wadowulf-m .wadowulf-r.on{background:#fbe3da;font-size:20px}
/* 人数と名前・答え */
.wadowulf-n{display:flex;align-items:center;justify-content:center;gap:16px;flex:none}.wadowulf-n b{font-size:28px;min-width:3em;text-align:center;font-weight:800}.wadowulf-n .btn{width:54px;min-height:46px;padding:0;font-size:26px}
.wadowulf-g{display:grid;grid-template-columns:1fr 1fr;gap:8px;flex:none}.wadowulf-g label{position:relative;display:block}.wadowulf-g label img{position:absolute;width:38px;left:4px;top:1px}.wadowulf-g input,.wadowulf-i{width:100%;height:42px;border:2px solid transparent;border-radius:14px;background:#fff;box-shadow:var(--sh);color:var(--ink);font-family:inherit;font-weight:700;font-size:16px;padding:0 10px 0 44px;user-select:text;-webkit-user-select:text}.wadowulf-g input::placeholder,.wadowulf-i::placeholder{color:#6d7b92;opacity:1}.wadowulf-g input:focus,.wadowulf-i:focus{outline:0;border-color:#ea7751}
.wadowulf-i{height:58px;padding:0 10px;font-size:20px;text-align:center;flex:none}
.wadowulf-a{flex:none;min-height:50px}.wadowulf-a .btn{flex:1;padding:8px 6px;font-weight:800}
@media(max-height:700px){.wadowulf-m{gap:7px}.wadowulf-m h2{font-size:21px}.wadowulf-m p{font-size:13px}.wadowulf-t{font-size:44px}.wadowulf-m .wadowulf-r{height:48px}.wadowulf-g{gap:6px}.wadowulf-g input{height:36px}.wadowulf-g label img{width:34px;top:0}}
@media(min-width:700px){.wadowulf-g{grid-template-columns:repeat(4,1fr)}}`;
/* 駒ひとつ。i=席、k=札、x=右横に出す物 */
const pc=(i,c='',h='')=>`<div class="r"></div><img class="s" src="${IMG('ps')}" alt="">${h}<span class="o"><img class="n" src="${IMG('p'+i)}" alt=""><img class="w" src="${IMG('pw')}" alt=""></span>${c}`;
// 席の場所。me が手前（下）に来る
const spot=(i,n,me)=>{const a=Math.PI/2+(i-me)/n*2*Math.PI,x=Math.cos(a)*2.45,y=Math.sin(a)*2.05;return`left:${50+x/TW*100}%;top:${50+(y+.12)/TH*100}%;--z:${30+Math.round(y*10)};--q:${n>6?.8:n>4?.9:1};--l:${n>5?1.9:2.5}`};
// 丸テーブル。f(i) が {cls,tag,x,btn} を返す
const table=(n,me,name,f=()=>({}),mid='')=>`<div class="wadowulf-tw"><div class="wadowulf-tb"><img class="t" src="${IMG('t')}" alt="">${mid}${[...Array(n).keys()].map(i=>{const o=f(i)||{};return`<div class="wadowulf-p ${o.cls||''}" style="${spot(i,n,me)}">${pc(i,`<span class="wadowulf-l"><b>${name(i)}</b>${o.tag?`<small>${o.tag}</small>`:''}</span>${o.x||''}`,o.btn?`<button data-i="${i}" aria-label="${name(i)}" aria-pressed="false"></button>`:'')}</div>`}).join('')}</div></div>`;
const KD=`<img class="k" src="${IMG('cm')}" alt="">`,HG=c=>`<div class="wadowulf-hg ${c||''}"></div>`,sand=(e,k)=>{if(e)e.style.backgroundPosition=Math.round(Math.max(0,Math.min(1,k))*20)*5+'% 0'};
const stand=(i,c='',x='')=>`<div class="wadowulf-st"><img src="${IMG('st')}" alt=""><div class="wadowulf-p ${c}">${pc(i,x)}</div></div>`;
// 入れた人のコマが、選んだ人の横に順に積まれる
const chips=v=>{const h=[],o=[];v.forEach((t,i)=>{const k=h[t]=(h[t]||0)+1;o.push([t,`<span class="wadowulf-v" style="--k:${k-1};animation-delay:${.25+i*.22}s"><img src="${IMG('v'+i)}" alt=""></span>`])});return j=>o.filter(x=>x[0]==j).map(x=>x[1]).join('')};
// お題の札。言葉の長さに合わせて字を小さくする
const fit=(t,l=1)=>Math.min(14,74*l/Math.max(1,t.length)).toFixed(1)+'cqw',face=(t,sm='',l=1)=>`${sm?`<small>${sm}</small>`:''}<i style="font-style:normal;font-size:${fit(t,l)}">${t}</i>`;
const cardH=(c='',h='')=>`<div class="wadowulf-w ${c}"><img class="b" src="${IMG('c1')}" alt=""><img class="f" src="${IMG('c0')}" alt=""><span>${h}</span></div>`;
const flip=(w,t)=>{w.classList.remove('in','flip');void w.offsetWidth;w.classList.add('on','flip');const s=w.querySelector('span');s.innerHTML=face(t);s.animate?.([{opacity:0},{opacity:0,offset:.5},{opacity:1}],{duration:260})},unflip=w=>{w.classList.remove('on','flip','in');w.querySelector('span').innerHTML=''};
const load=()=>['t','st','ps','pw','c0','c1','cm','h',...[...Array(8).keys()].flatMap(i=>['p'+i,'v'+i])].forEach(n=>{new Image().src=IMG(n)});
// 1分のばした時：数字がはずみ、砂時計をひっくり返す
const again_=(t,h)=>{for(const [e,c] of [[t,'add'],[h,'in']]){e.classList.remove(c);void e.offsetWidth;e.classList.add(c)}};
let count=4,names=[],used=[]; // もう一度遊ぶときに人数と名前を引きつぐ
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
/* 部屋：各自のスマホに自分のお題だけを出す */
const flat=t=>String(t).normalize('NFKC').toLowerCase().replace(/[\s・。、.,!?「」]/g,'').replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96));
async function room(ctx){
 const {root,el,icon,sfx,u,auto,n}=ctx,ps=ctx.players(),my=ps[ctx.me],all=ps.map(p=>p.i),tm=ctx.opts.t||3;
 if(n<3)return ctx.result({title:'3人から遊べます',rows:ps.map(p=>({seat:p.i,name:p.name,me:p.me,score:'',rank:1})),note:'3人以上そろってから「もう一度」を押してください'}); // 直前に抜けた人がいた時
 root.append(el(`<style id="css-wadowulf">${CSS}</style>`));load();let scr,last;
 const show=(h,key)=>{if(scr)scr.remove();scr=el(`<div class="wadowulf-m lite ${key&&key==last?'same':''}">${h}</div>`);last=key;root.append(scr);return scr},$=s=>scr.querySelector(s);
 const name=i=>ps[i].name,tb=(f,mid)=>table(n,my.i,name,f,mid);
 const who=i=>ps[i].me?'あなた':ps[i].name+'さん';
 // お題は、親が最近遊んでいない物から選ぶ。配役は全員同じ乱数で決める
 if(used.length>=W.length)used=used.slice(-1);
 let k=await ctx.once(()=>u.pick(W.map((_,i)=>i).filter(i=>!used.includes(i))));if(!W[k])k=0;used=used.filter(i=>i!=k).concat(k);
 const [major,minor]=ctx.shuffle(W[k]),wn=ctx.opts.w==2&&n>=6?2:1,wolves=ctx.shuffle(all).slice(0,wn),isW=i=>wolves.includes(i),first=ctx.rnd(n),word=isW(my.i)?minor:major;
 // 押している間だけ見えるボタン
 const hold=(b,see,hide)=>{let on=false;const a=e=>{on=true;see()},z=()=>{if(on){on=false;hide()}};
  b.onpointerdown=e=>{e.preventDefault();try{b.setPointerCapture(e.pointerId)}catch(_){}a()};b.onpointerup=b.onpointercancel=b.onlostpointercapture=b.onblur=z;b.oncontextmenu=e=>e.preventDefault();
  b.onkeydown=e=>{if(e.key==' '||e.key=='Enter'){e.preventDefault();a()}};b.onkeyup=z;ctx.on(document,'visibilitychange',z)};
 const again=`<button class="wadowulf-r"><img src="${IMG('cm')}" alt=""><span>自分のお題を見る（押している間）</span></button>`,wire=()=>{const b=$('.wadowulf-r');if(b){const e=b.lastChild,t=e.textContent;hold(b,()=>{e.textContent=word;b.classList.add('on')},()=>{e.textContent=t;b.classList.remove('on')})}};
 // 1 全員が自分のお題を見る
 const seen=new Set,wait1=j=>show(`<h2>ほかの人を待っています</h2><p>全員が見たら、話し合いが始まります</p>${tb(i=>({cls:i===j?'hop':'',tag:seen.has(i)?'見た':'',x:!seen.has(i)?KD:i===j?KD.replace('"k"','"k go"'):''}))}${again}`,'w1')&&wire();wait1();
 await Promise.all(all.map(async i=>{await ctx.decide(i,()=>new Promise(r=>{
   show(`<h2>あなたのお題</h2><p>ほかの人に見えないようにしてください</p><div class="wadowulf-c">${cardH('in')}<p>ウルフは${wn}人。自分かどうかは分かりません</p></div><button class="btn wadowulf-h">押している間だけ見える</button><div class="wadowulf-a row"><button class="btn sub" data-next disabled>覚えました</button></div>`);
   const w=$('.wadowulf-w'),h=$('.wadowulf-h'),nx=$('[data-next]');
   hold(h,()=>{h.classList.add('on');flip(w,word)},()=>{h.classList.remove('on');unflip(w);nx.disabled=false;nx.classList.remove('sub')});
   nx.onclick=()=>{sfx('select');r(1)}}),()=>1);
  seen.add(i);if(seen.has(my.i)&&seen.size<n)wait1(i)}));
 // 2 話し合い。始まりの時刻は1台が決め、延長と終わりは全員に同じ順で届く
 let no=0;
 const talk=async(mins,head,sub,hot)=>{const id=++no,late=ctx.ff,t0=await ctx.once(()=>Date.now()),now=Date.now();let total=mins*60e3,end=(late&&Number.isFinite(t0)?Math.min(now,t0):now)+total,on=true,sent=0;
  show(`<h2>${head}</h2><div class="wadowulf-t" role="timer"></div><p class="wadowulf-x">${sub}<br>お題の言葉は言わず、少しずつ探りましょう</p>${tb(i=>({cls:hot.includes(i)?'hop on':''}),HG('in'))}${again}<div class="wadowulf-a row"></div>`);wire();sfx('turn');
  const t=$('.wadowulf-t'),bar=$('.wadowulf-hg'),row=$('.wadowulf-a'),b=(txt,c,f)=>{const e=el(`<button class="btn ${c}">${txt}</button>`);e.onclick=()=>{sfx('select');f()};row.append(e)};
  const base=()=>{row.innerHTML='';b('1分のばす','sub',()=>ctx.post({id,more:my.i}));b('話し合いを終える','',()=>{row.innerHTML='';b('まだ話す','sub',base);b('全員で投票へ進む','',()=>{ctx.post({id,end:my.i});base()})})};base();
  // 時間切れは親が知らせる。親が替わった時のために、届くまで1秒おきに確かめる
  const tick=()=>{if(!on)return;const now=Date.now(),l=Math.max(0,end-now),s=Math.ceil(l/1000);t.textContent=`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;t.classList.toggle('low',s<=10);sand(bar,1-l/total);
   if((auto||!l)&&ctx.leader&&!ctx.ff&&now-sent>1000){sent=now;if(auto&&u.rnd(2))ctx.post({id,more:my.i});ctx.post({id,end:-1})}ctx.later(tick,250)};tick();
  while(on){const m=await ctx.nextPost();if(!m||m.id!==id)continue;
   if(m.end!=null){on=false;if(ps[m.end])ctx.toast(`${ps[m.end].name}が話し合いを終えました`)}
   else if(ps[m.more]){end=Math.max(end,late?0:Date.now())+60e3;total=Math.max(total,end-Date.now());$('.wadowulf-x').textContent=`${ps[m.more].name}が1分のばしました`;again_(t,bar)}}};
 // 3 投票。自分には入れられない
 const vote=async(cand,head)=>{const v=Array(n).fill(null),wait2=j=>show(`<h2>ほかの人を待っています</h2><p>全員が投票したら、結果が出ます</p>${tb(i=>({cls:i===j?'hop':'',tag:v[i]!=null?'決めた':''}))}`,'w2');wait2();
  await Promise.all(all.map(async i=>{const c=cand.filter(j=>j!=i);let x=await ctx.decide(i,()=>new Promise(r=>{sfx('turn');let sel=null;
    show(`<h2>${head}</h2><p>ウルフだと思う人の駒を押してください</p>${tb(j=>c.includes(j)?{btn:1}:{cls:'dim'})}${again}<div class="wadowulf-a row"><button class="btn" data-ok disabled>この人に投票する</button></div>`);wire();
    scr.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{sel=+b.dataset.i;sfx('select');scr.querySelectorAll('[data-i]').forEach(x=>{x.parentNode.classList.toggle('on',x==b);x.setAttribute('aria-pressed',x==b)});scr.querySelector('.wadowulf-v')?.remove();b.parentNode.insertAdjacentHTML('beforeend',chips(all.map(x=>x==my.i?sel:-1))(sel).replace(/animation-delay:[^"]*/,''));$('[data-ok]').disabled=false});
    $('[data-ok]').onclick=()=>{sfx('play');r(sel)}}),()=>u.pick(c));
   v[i]=c.includes(x)?x:c[0];if(v[my.i]!=null&&v.includes(null))wait2(i)}));
  const cnt=all.map(j=>v.filter(x=>x==j).length),mx=Math.max(...cnt);return{v,cnt,top:all.filter(j=>cnt[j]==mx)}};
 const votes=(r,hl=true)=>{const c=chips(r.v);return tb(i=>({cls:hl&&r.top.includes(i)?'on':'',tag:r.cnt[i]?r.cnt[i]+'票':'',x:c(i)}))};
 await talk(tm,'お題について話そう',`${who(first)}から始めましょう`,[first]);
 let r=await vote(all,'ウルフはだれ？'),chosen=null,wolfWin=true;
 if(r.top.length>1){show(`<h2>同じ数になりました</h2><p>あと1分話して、もう一度投票します</p>${votes(r)}`);sfx('turn');await ctx.wait(4500);
  const c=r.top;await talk(1,'あと1分だけ話そう',`次は ${c.map(i=>ps[i].name).join('・')} から選びます`,c);r=await vote(c,'決選投票')}
 // 4 正体
 if(r.top.length>1){show(`<h2>また同じ数でした</h2><p>ウルフは逃げきりました</p>${votes(r)}`);sfx('bad');await ctx.wait(4500)}
 else{chosen=r.top[0];const C=ps[chosen],nm=who(chosen);show(`<h2>選ばれたのは<br>${nm}</h2>${votes(r)}`);sfx('turn');await ctx.wait(4000);
  if(!isW(chosen)){show(`<div class="wadowulf-c">${stand(chosen,'sp')}<h2 class="wadowulf-after">${nm}は<br>ウルフではありません</h2><p class="wadowulf-after">ウルフは逃げきりました</p></div>`);ctx.later(()=>sfx('bad'),1200);await ctx.wait(4200)}
  else{const j=all.find(i=>!isW(i));show(`<div class="wadowulf-c">${stand(chosen,'sp wf')}<h2 class="wadowulf-after">${nm}は<br>ウルフでした</h2><p class="wadowulf-after">逆転のチャンス。${C.me?'':nm+'が、'}<br>みんなのお題を考えています</p></div>`);ctx.later(()=>sfx('good'),1200);if(C.me)await ctx.wait(2600);
   let g=await ctx.decide(chosen,()=>new Promise(ok=>{show(`<div class="wadowulf-c" style="justify-content:flex-start">${stand(chosen,'wf')}<h2>あなたは<br>ウルフでした</h2><p>みんなのお題を当てれば逆転勝ち。<br>答えは1回だけです</p><input class="wadowulf-i" maxlength="16" placeholder="みんなのお題" aria-label="みんなのお題" autocomplete="off" enterkeyhint="done"><button class="btn" style="width:100%" data-ok disabled>これで答える</button></div>`);
     const x=$('.wadowulf-i'),b=$('[data-ok]');x.oninput=()=>b.disabled=!x.value.trim();b.onclick=()=>{sfx('play');x.blur();ok(x.value.trim())}}),()=>u.pick([major,minor,major+'かな']));
   g=String(g??'').slice(0,20);const gh=cardH('on',`<small>${nm}の答え</small><i style="font-style:normal;font-size:${fit(g||'（答えなし）',g.length>8?2:1)}">${esc(g||'（答えなし）')}</i>`);
   if(flat(g)==flat(major))wolfWin=true;
   else if(!flat(g))wolfWin=false;
   else{show(`<h2>逆転なるか</h2><div class="wadowulf-c">${gh}<p>${who(j)}が、合っているか確かめています</p></div>`);
    wolfWin=await ctx.decide(j,()=>new Promise(ok=>{sfx('turn');show(`<h2>合っていますか</h2><div class="wadowulf-c">${gh}<p>みんなのお題は「${major}」。<br>同じ物なら「当たり」を押してください</p></div><div class="wadowulf-a row"><button class="btn sub" data-n>外れ</button><button class="btn" data-y>当たり</button></div>`);$('[data-n]').onclick=()=>ok(false);$('[data-y]').onclick=()=>ok(true)}),()=>flat(g).includes(flat(major)))===true}
   show(`<h2>${wolfWin?'当たり！逆転です':'外れました'}</h2><div class="wadowulf-c">${gh}<p>みんなのお題は「${major}」</p></div>`);sfx(wolfWin?'good':'bad');await ctx.wait(3500)}}
 // 5 最後に、テーブルの上でウルフの正体を見せる
 show(`<h2>ウルフは ${wolves.map(who).join('・')}</h2><p>${wolfWin?'ウルフの勝ち':'みんなの勝ち'}</p>${tb(i=>isW(i)?{cls:'sp wf'}:{})}`);sfx('turn');await ctx.wait(3200);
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
 root.append(el(`<style id="css-wadowulf">${CSS}</style>`));load();let scr,last;
 const show=h=>{if(scr)scr.remove();scr=el(`<div class="wadowulf-m lite">${h}</div>`);root.append(scr);return scr},tb=(f,mid)=>table(n,0,H,f,mid);
 const $=s=>scr.querySelector(s);
 // 画面を出し、data-v のボタンが押されるまで待つ。auto では def を返す
 const page=(h,def)=>{show(h);return auto?ctx.wait(0).then(()=>def):new Promise(r=>scr.addEventListener('click',e=>{const b=e.target.closest('[data-v]');if(b&&!b.disabled){sfx('select');r(b.dataset.v)}}))};
 const btn=(v,t,c='')=>`<button class="btn ${c}" data-v="${v}">${t}</button>`;
 // 1 人数と名前
 if(!auto){show(`<h2>何人で遊びますか</h2><div class="wadowulf-n"><button class="btn sub" data-d="-1" aria-label="減らす">−</button><b></b><button class="btn sub" data-d="1" aria-label="増やす">＋</button></div><p></p>${table(n,0,H)}<div class="wadowulf-g"></div><div class="wadowulf-a row"><button class="btn" data-go>お題を配る</button></div>`);
  const lo=want==2?6:3,draw=()=>{$('.wadowulf-n b').textContent=n+'人';$('p').textContent=`名前は押すと変えられます。ウルフは${want}人`;scr.querySelectorAll('[data-d]').forEach(b=>b.disabled=b.dataset.d<0?n<=lo:n>=8);
   const g=$('.wadowulf-g'),T=$('.wadowulf-tb'),P=()=>[...T.querySelectorAll('.wadowulf-p')];while(g.children.length>n)g.lastChild.remove();while(g.children.length<n){const i=g.children.length,l=el(`<label><img src="${IMG('p'+i)}" alt=""><input maxlength="8" placeholder="${i+1}人目" aria-label="${i+1}人目の名前" autocomplete="off"></label>`),x=l.lastChild;x.value=names[i]||'';x.oninput=()=>{names[i]=x.value;const b=P()[i]?.querySelector('b');if(b)b.textContent=nm(i)};g.append(l)}
   let q=P();while(q.length>n)q.pop().remove();while(q.length<n){const i=q.length,e=el(`<div class="wadowulf-p new">${pc(i,`<span class="wadowulf-l"><b>${H(i)}</b></span>`)}</div>`);T.append(e);q.push(e)}q.forEach((e,i)=>e.style.cssText=spot(i,n,0))};
  scr.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{n+=+b.dataset.d;sfx('select');draw()});draw();
  await new Promise(r=>$('[data-go]').onclick=()=>{sfx('play');r()});count=n}
 // 2 お題とウルフを決める。遊んだお題は、ひと回りするまで出さない
 if(used.length>=W.length)used=used.slice(-1);
 const k=pick(W.map((_,i)=>i).filter(i=>!used.includes(i)));used.push(k);
 const [major,minor]=shuffle(W[k]),wolves=shuffle([...Array(n).keys()]).slice(0,want==2&&n>=6?2:1),isW=i=>wolves.includes(i);
 // 3 順番に見る
 for(let i=0;i<n;i++){
  await page(`<div class="wadowulf-c">${stand(i,'new',KD)}<p>${i+1} / ${n}</p><h2>${H(i)}さんに<br>渡してください</h2><p>ほかの人は画面を見ないでね</p></div><div class="wadowulf-a row">${btn(1,'受け取りました')}</div>`);
  if(auto)continue;
  show(`<h2>${H(i)}さんのお題</h2><div class="wadowulf-c">${cardH('in')}<p>覚えたら指を離してください</p></div><button class="btn wadowulf-h">押している間だけ見える</button><div class="wadowulf-a row"><button class="btn sub" data-next disabled>${i<n-1?'隠して次の人へ':'話し合いへ'}</button></div>`);
  const w=$('.wadowulf-w'),h=$('.wadowulf-h'),nx=$('[data-next]');
  const see=()=>{if(w.classList.contains('on'))return;h.classList.add('on');flip(w,isW(i)?minor:major)},hide=()=>{if(!w.classList.contains('on'))return;h.classList.remove('on');unflip(w);nx.disabled=false;nx.classList.remove('sub')};
  h.onpointerdown=e=>{e.preventDefault();try{h.setPointerCapture(e.pointerId)}catch(_){}see()};h.onpointerup=h.onpointercancel=h.onlostpointercapture=h.onblur=hide;h.oncontextmenu=e=>e.preventDefault();
  h.onkeydown=e=>{if(e.key==' '||e.key=='Enter'){e.preventDefault();see()}};h.onkeyup=hide;
  ctx.on(document,'visibilitychange',hide);
  await new Promise(r=>nx.onclick=()=>{hide();sfx('select');r()});
 }
 await page(`<h2>全員が見ました</h2><p>スマホをみんなの真ん中に置いてください</p>${tb(()=>({x:KD}),HG())}<div class="wadowulf-a row">${btn(1,'話し合いを始める')}</div>`);
 // 4 話し合いと投票
 let mins=ctx.opts.t||3,chosen=null;const first=rnd(n);
 while(chosen==null){
  if(!auto){let total=mins*60e3,end=Date.now()+total,done;const fin=new Promise(r=>done=r);
   show(`<h2>お題について話そう</h2><div class="wadowulf-t" role="timer"></div><p>${H(first)}さんから始めましょう<br>お題の言葉は言わず、少しずつ探りましょう</p>${tb(i=>({cls:i==first?'hop on':''}),HG('in'))}<div class="wadowulf-a row"><button class="btn sub" data-p>1分のばす</button><button class="btn" data-e>話し合いを終える</button></div>`);
   const t=$('.wadowulf-t'),bar=$('.wadowulf-hg');let on=true;
   const tick=()=>{if(!on)return;const l=Math.max(0,end-Date.now()),s=Math.ceil(l/1000);t.textContent=`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;t.classList.toggle('low',s<=10);sand(bar,1-l/total);if(!l){on=false;sfx('good');done()}else ctx.later(tick,250)};tick();
   $('[data-p]').onclick=()=>{end+=60e3;total=Math.max(total,end-Date.now());again_(t,bar);sfx('select')};$('[data-e]').onclick=()=>{on=false;sfx('select');done()};await fin}
  // 5 みんなで1人を選ぶ
  if(auto){chosen=rnd(n);break}
  show(`<h2>「せーの」で指をさそう</h2><p>いちばん多かった人の駒を押してください</p>${tb(()=>({btn:1}))}<div class="wadowulf-a row"><button class="btn sub" data-r>決まらない<br><small>あと1分話す</small></button><button class="btn" data-ok disabled>この人に決める</button></div>`);
  let sel=null;scr.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{sel=+b.dataset.i;sfx('select');scr.querySelectorAll('[data-i]').forEach(x=>{x.parentNode.classList.toggle('on',x==b);x.setAttribute('aria-pressed',x==b)});$('[data-ok]').disabled=false});
  chosen=await new Promise(r=>{$('[data-ok]').onclick=()=>r(sel);$('[data-r]').onclick=()=>r(null)});mins=1}
 // 6 正体と逆転
 let wolfWin=!isW(chosen);
 await page(`<div class="wadowulf-c">${stand(chosen,'hop')}<p>選ばれたのは</p><h2>${H(chosen)}さん</h2></div><div class="wadowulf-a row">${btn(1,'正体を見る')}</div>`);
 ctx.later(()=>sfx(isW(chosen)?'good':'bad'),1200);
 if(isW(chosen)){
  await page(`<div class="wadowulf-c">${stand(chosen,'sp wf')}<h2 class="wadowulf-after">${H(chosen)}さんは<br>ウルフでした</h2><p class="wadowulf-after">逆転のチャンス。みんなのお題は何だったか、<br>声に出して1回だけ答えてください</p></div><div class="wadowulf-a row">${btn(1,'答えたので、お題を見る')}</div>`);
  wolfWin=(await page(`<h2>みんなのお題は</h2><div class="wadowulf-c">${cardH('on flip',face(major))}<p>${H(chosen)}さんの答えは当たりましたか</p></div><div class="wadowulf-a row">${btn(0,'外れた','sub')}${btn(1,'当たった')}</div>`,String(rnd(2))))=='1';
 }else await page(`<div class="wadowulf-c">${stand(chosen,'sp')}<h2 class="wadowulf-after">${H(chosen)}さんは<br>ウルフではありません</h2><p class="wadowulf-after">ウルフは逃げきりました</p></div><div class="wadowulf-a row">${btn(1,'結果を見る')}</div>`);
 // 5 最後に、テーブルの上でウルフの正体を見せる
 show(`<h2>ウルフは ${wolves.map(i=>H(i)+'さん').join('・')}</h2><p>${wolfWin?'ウルフの勝ち':'みんなの勝ち'}</p>${tb(i=>isW(i)?{cls:'sp wf'}:{})}`);sfx('turn');await ctx.wait(3200);
 const rows=[...Array(n).keys()].map(i=>({name:H(i)+(isW(i)?'（ウルフ）':''),score:isW(i)==wolfWin?'勝ち':'',seat:i,me:isW(i),rank:isW(i)==wolfWin?1:2})).sort((a,b)=>a.rank-b.rank);
 ctx.result({title:wolfWin?'ウルフの勝ち':'みんなの勝ち',rows,note:`みんなのお題「${major}」<br>ウルフのお題「${minor}」`});
}});
})();
