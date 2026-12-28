/* チャーレンジャーズ！：デッキを育てて自動で戦う大会。札と効果は自作 */
(()=>{
const CSS=`
.charenja-top{display:flex;align-items:center;justify-content:space-between;gap:8px;font-weight:700;font-size:14px;flex:none;min-height:34px}
.charenja-lead{text-align:center;font-weight:700;font-size:16px;margin:4px 0 8px;flex:none;line-height:1.35}
.charenja-lead small{display:block;font-weight:500;font-size:13px;color:var(--mist)}
.charenja-list{flex:1;min-height:0;overflow-y:auto;display:grid;gap:7px;align-content:start}
.charenja-list.two{grid-template-columns:1fr 1fr}
.charenja-it{display:flex;align-items:center;gap:10px;text-align:left;background:var(--cream);color:var(--ink);border-radius:13px;padding:6px 10px;min-height:62px;position:relative;box-shadow:inset 0 0 0 0 var(--gold);transition:background .15s,box-shadow .15s,opacity .15s}
.charenja-it svg{width:40px;flex:none}.charenja-it b{font-size:16px;line-height:1.2;display:block}.charenja-it small{font-size:12.5px;line-height:1.3;display:block;font-weight:500}
.charenja-it>span{flex:1}.charenja-it em{font-style:normal;font-weight:900;font-size:25px;line-height:1;width:1.2em;text-align:center;flex:none}
.charenja-it.on{background:var(--sand);box-shadow:inset 0 0 0 4px var(--coral)}
.charenja-it.on::after{content:"";position:absolute;left:9px;top:8px;width:13px;height:7px;border:solid var(--ink);border-width:0 0 3px 3px;transform:rotate(-45deg)}
.charenja-two .charenja-it,.charenja-list.two .charenja-it{gap:6px;padding:5px 7px;min-height:64px}.charenja-list.two svg{width:28px}.charenja-list.two b{font-size:13.5px}.charenja-list.two small{font-size:11.5px}.charenja-list.two em{font-size:20px}
.charenja-it.cut{opacity:.45}.charenja-it.cut b{text-decoration:line-through}
.charenja-it q{quotes:none;position:absolute;right:8px;top:4px;font-size:11px;font-weight:700;opacity:.75}.charenja-it em{padding-top:10px}.charenja-it.got{opacity:.8}
.charenja-plan{flex:1;display:grid;gap:12px;align-content:center}.charenja-plan button{display:flex;align-items:center;gap:16px;text-align:left;background:var(--cream);color:var(--ink);border-radius:16px;padding:14px 18px;min-height:96px}.charenja-plan button:active{background:var(--sand)}.charenja-plan em{font-style:normal;font-weight:900;font-size:46px;line-height:1;width:1.1em;text-align:center}.charenja-plan b{display:block;font-size:19px}.charenja-plan small{font-size:14px;font-weight:500}
.charenja-tr{display:flex;gap:3px;flex:1;justify-content:flex-end}.charenja-tr i{font-style:normal;width:19px;height:19px;border-radius:50%;background:var(--gold);color:var(--ink);font-size:12px;font-weight:900;display:grid;place-items:center}
.charenja-wait{flex:1;display:flex;flex-direction:column;justify-content:center}.charenja-chips{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.charenja-chips>div{background:#ffffff14;border-radius:12px;padding:8px 10px;transition:background .25s}.charenja-chips>.ok{background:#ffffff33}
.charenja-foot{flex:none;margin-top:9px}
.charenja-side{flex:none}.charenja-who{display:flex;align-items:center;justify-content:space-between;font-size:13px;font-weight:700;min-height:34px}
.charenja-bench{display:grid;grid-template-columns:repeat(6,1fr);gap:5px}
.charenja-slot{height:50px;border-radius:10px;border:2px dashed #ffffff30;display:flex;align-items:center;justify-content:center;gap:2px;font-weight:900;font-size:14px;position:relative}
.charenja-slot.f{border:0;background:var(--mist);color:var(--ink)}.charenja-slot svg{width:27px;flex:none}
.charenja-slot u{position:absolute;right:-3px;top:-5px;background:var(--coral);color:var(--ink);border-radius:9px;font-size:12px;line-height:18px;padding:0 5px;text-decoration:none}
.charenja-field{flex:1;min-height:0;display:flex;flex-direction:column;justify-content:center;gap:2px;margin:6px 0}
.charenja-lane{flex:1;min-height:0;max-height:140px;display:flex;align-items:center;gap:10px;background:#ffffff0d;border-radius:14px;padding:6px 10px;transition:background .25s}
.charenja-lane.def{background:#e9b87226}
.charenja-cards{flex:1;display:flex;align-items:center;height:100%;padding-left:2px;overflow:hidden}
.charenja-c{height:min(100%,104px);aspect-ratio:3/4;border-radius:9px;background:var(--cream);color:var(--ink);display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:3px 2px 4px;font-weight:900;box-shadow:0 0 0 2px #34235f55;flex:none;margin-left:var(--ov,4px);line-height:1}
.charenja-c:first-child{margin-left:0}.charenja-c.in{animation:charenja-dn .26s both}.charenja-me .charenja-c.in{animation-name:charenja-up}
.charenja-c i{font-style:normal;font-size:19px}.charenja-c svg{flex:1;min-height:0;width:62%}.charenja-c span{font-size:10.5px;white-space:nowrap;letter-spacing:-.04em}
@keyframes charenja-up{from{opacity:0;transform:translateY(28px)}}@keyframes charenja-dn{from{opacity:0;transform:translateY(-28px)}}
.charenja-num{width:74px;flex:none;text-align:center;font-weight:700;font-size:13px;line-height:1.1}.charenja-num b{display:block;font-size:34px;font-weight:900;line-height:1.05}
.charenja-num svg{width:19px;height:19px;vertical-align:-4px;margin-right:2px}
.charenja-say{flex:none;text-align:center;font-weight:700;font-size:14.5px;line-height:1.35;height:41px;display:grid;place-items:center}
.charenja-say small{font-weight:500;font-size:12.5px;color:var(--mist)}
.charenja-bub{position:absolute;bottom:30%;border-radius:50%;border:3px solid var(--sand);pointer-events:none;animation:charenja-b 1.3s ease-out both}
@keyframes charenja-b{0%{opacity:0;transform:translateY(40px) scale(.5)}30%{opacity:.9}100%{opacity:0;transform:translateY(-260px)}}
.charenja-rk{display:flex;align-items:center;gap:10px;background:#ffffff14;border-radius:12px;padding:4px 12px;min-height:42px;font-weight:700}.charenja-rk.me{background:#ffffff33}
.charenja-rk em{font-style:normal;width:1.2em;font-size:17px}.charenja-rk small{font-size:13px;color:var(--mist)}.charenja-rk u{text-decoration:none;font-size:19px;width:2.4em;text-align:right}
`;
/* 札。仲間|名前|アイコン|力|枚数|効果。仲間1つ=40枚、「港」だけ20枚。効果の文は FX から作る（文と中身がずれない） */
const FX={df:v=>`守っている間 ${sg(v)}`,at:v=>`攻めでめくると ${sg(v)}`,nth:v=>`攻めの2枚目からは ${sg(v)}`,first:v=>`攻めの1枚目なら ${sg(v)}`,
same:v=>`控えの同じ札1枚ごとに ${sg(v)}`,fam:(v,c)=>`控えの「${c.set}」1枠ごとに ${sg(v)}`,foeB:v=>`相手の控え1枠ごとに ${sg(v)}`,foeT:v=>`相手の勝ち星1つごとに ${sg(v)}`,myT:v=>`自分の勝ち星1つごとに ${sg(v)}`,
low:v=>`山が残り3枚以下なら ${sg(v)}`,big:v=>`攻めで相手の守りが5以上なら ${sg(v)}`,full:v=>`自分の控えが3枠以上なら ${sg(v)}`,few:v=>`自分の控えが1枠以下なら ${sg(v)}`,sango:v=>`控えにサンゴがいれば ${sg(v)}`,
aA:v=>`控えにある間、自分の札すべて ${sg(v)}`,aD:v=>`控えにある間、守る札 ${sg(v)}`,aT:v=>`控えにある間、攻める札 ${sg(v)}`,
ex:v=>`旗を取ると、控えを${v}枚外す`,ret:()=>`1度だけ、旗を取ると控え1枚を山の底へ`,fan:v=>`旗を取ると、おまけ ${sg(v)}点`,mill:v=>`旗を取ると、相手の山の上${v}枚を外す`,next:v=>`旗を取ると、次にめくる札 ${sg(v)}`,best:()=>`旗を取ると、山の上3枚で1番強い札が次に出る`,
back:()=>`1度だけ、旗を奪われると山の底へ戻る`,rally:v=>`旗を奪われると、山の札すべて ${sg(v)}`,gone:()=>`旗を奪われると、控えに行かず外れる`,thorn:v=>`この札から旗を取った札は ${sg(-v)}`,fanL:v=>`旗を奪われると、おまけ ${sg(v)}点`};
const sg=v=>(v<0?'−':'+')+Math.abs(v);
const SETS={
港:['#8b7a92',`A|ヤドカリ|shell|2|4|df2
A|ボラ|fish|3|4|
B|ウミガメ|turtle|4|4|df2
B|コブダイ|fish|5|4|
C|サメ|shark|8|4|df-1`],
砂浜:['#a87a2e',`A|シオマネキ|crab|2|4|fan1
A|スナガニ|crab|3|5|
A|チンアナゴ|horse|2|4|fam1
A|ハマグリ|shell|2|3|gone
B|ヒラメ|ray|3|4|back
B|カニ|crab|4|4|big3
B|クルマエビ|horse|4|3|first2
B|ウミウシ|jelly|3|3|fan2
C|カブトガニ|crab|6|4|df3
C|マンタ|ray|7|3|fan2
C|タカアシガニ|crab|7|3|fam2`],
珊瑚:['#b34f68',`A|サンゴ|coral|2|5|aD1
A|ヒトデ|star|2|4|back
A|スズメダイ|fish|2|4|sango2
A|ルリスズメ|fish|3|3|
B|クマノミ|fish|4|4|sango4
B|チョウハン|fish|5|4|fam1
B|タツノコ|horse|3|3|rally1
B|ブダイ|fish|4|3|ex1
C|ナポレオン|fish|7|4|ex1
C|シンジュ貝|pearl|4|3|aA1
C|ウミヘビ|wave|7|3|nth5`],
沖:['#3f7f9b',`A|イワシ|fish|2|6|same2
A|トビウオ|fish|2|4|at1
A|アジ|fish|3|3|
A|クラゲ|jelly|2|3|ex1
B|カツオ|fish|5|4|at1
B|サバ|fish|4|5|same2
B|エイ|ray|4|3|ret
B|シイラ|fish|4|2|low3
C|マグロ|fish|8|4|
C|クジラ|whale|7|3|ex2
C|シャチ|whale|5|3|foeT1`],
磯:['#5a4391',`A|フジツボ|urchin|1|5|aT1
A|ハリセンボン|urchin|2|4|thorn2
A|カサゴ|fish|2|4|few2
A|イソギンチャク|coral|1|3|df5
B|ガンガゼ|urchin|4|4|thorn2
B|ウツボ|wave|4|4|nth3
B|イセエビ|horse|3|3|foeB1
B|アワビ|shell|4|3|aD1
C|オオダコ|octo|7|4|nth3
C|イシダイ|fish|7|3|df2
C|ミズダコ|octo|7|3|ex2`],
深海:['#3b5b93',`A|グソクムシ|crab|2|4|low3
A|ハダカイワシ|fish|2|5|next2
A|ホタルイカ|octo|3|4|
A|オキアミ|horse|1|3|rally1
B|アンコウ|fish|3|4|foeB1
B|デメニギス|fish|5|4|best
B|ミズウオ|wave|4|3|mill1
B|コウモリダコ|octo|4|3|gone
C|オオイカ|octo|5|4|foeB1
C|リュウグウ|wave|6|3|full3
C|シーラカンス|fish|7|3|low3`],
氷海:['#3f7a7c',`A|クリオネ|jelly|2|4|ex2
A|シシャモ|fish|3|5|
A|タラ|fish|2|4|fanL1
A|ホッケ|fish|2|3|myT1
B|アザラシ|whale|4|4|df2
B|イッカク|whale|4|4|foeT1
B|ズワイガニ|crab|4|3|fam1
B|オヒョウ|ray|3|3|rally1
C|セミクジラ|whale|6|4|mill1
C|トド|whale|7|3|big3
C|オンデンザメ|shark|10|3|df-3`]};
const C={シラス:{ic:'fish',col:'#7d86a8',p:1},ワカメ:{ic:'wave',col:'#5b8a68',p:1},アサリ:{ic:'shell',col:'#8b7a92',p:2},コエビ:{ic:'horse',col:'#b0686a',p:2},コダイ:{ic:'fish',col:'#b85a62',p:3}};
for(const k in C)Object.assign(C[k],{n:k,lv:'0',set:'',q:0,fx:'',v:0});
for(const s in SETS)SETS[s][1].split('\n').forEach((l,i)=>{const [lv,n,ic,p,q,f]=l.split('|'),m=f.match(/^([a-zA-Z]+)(-?\d*)$/)||[];
 C[n]={n,ic,lv,set:s,p:+p,q:+q,fx:m[1]||'',v:+(m[2]||1),col:SETS[s][0],sh:i}});
/* 同じ仲間でも少しずつ違う色にする */
for(const k in C)if(C[k].sh){const h=C[k].col,m=[.86,1.12,1,1.22,.78,1.05][C[k].sh%6];C[k].col='#'+[1,3,5].map((j,i)=>Math.max(30,Math.min(190,Math.round(parseInt(h.substr(j,2),16)*m+(C[k].sh%3-1)*(i-1)*14))).toString(16).padStart(2,'0')).join('')}
const setText=k=>{const c=C[k];c.t=c.fx?FX[c.fx](c.v,c):'効果なし'};for(const k in C)setText(k);
const START=['シラス','ワカメ','アサリ','アサリ','コエビ','コダイ'];
/* 回ごとの選べる山と枚数。勝ち点は回ごとに4枚（2〜10点） */
const PLAN=[[['A',2]],[['A',2]],[['A',2],['B',1]],[['B',2]],[['B',2],['C',1]],[['B',2],['C',1]],[['B',2],['C',1]]];
const TRO=[[2,2,2,3],[2,2,3,3],[3,3,4,4],[5,5,6,6],[6,6,6,7],[7,7,7,8],[9,9,10,10]],FANS=40,LEAD=11;
/* U：CPUの考えと飾りの乱数（ctx.u）。進行の乱数は引数 g で渡す（全員の端末で同じになる ctx の rnd・shuffle） */
let U=null;const R=n=>U.rnd(n);
/* ---- 試合 ---- ex=この試合から外れた札 / tr=勝ち星の数 / fan=この試合で得たおまけ */
const mk=k=>({k,up:0,used:false,v:0});
const newMatch=(a,b,first,ta=0,tb=0,bank=FANS,g=U)=>({s:[a,b].map((d,i)=>({deck:g.shuffle(d).map(mk),bench:[],ex:[],tr:i?tb:ta,fan:0})),hold:first??g.rnd(2),stack:[],atk:[],sum:0,win:null,flips:0,bank});
const aura=(b,d)=>{let n=0;for(const x of b){const f=C[x.k].fx;if(f=='aA'||f==(d?'aD':'aT'))n+=C[x.k].v*x.c.length}return n};
function bonus(S,s,c,d){const o=C[c.k],v=o.v,A=S.s[s],B=S.s[1-s];switch(o.fx){
 case'df':return d?v:0;case'at':return d?0:v;case'nth':return!d&&S.atk.length?v:0;case'first':return!d&&!S.atk.length?v:0;
 case'same':{const b=A.bench.find(x=>x.k==c.k);return b?v*b.c.length:0}
 case'fam':return v*A.bench.filter(x=>C[x.k].set==o.set).length;case'foeB':return v*B.bench.length;case'foeT':return v*B.tr;case'myT':return v*A.tr;
 case'low':return A.deck.length<=3?v:0;case'big':return!d&&S.stack.length&&defPow(S)>=5?v:0;case'full':return A.bench.length>=3?v:0;case'few':return A.bench.length<=1?v:0;
 case'sango':return A.bench.some(x=>x.k=='サンゴ')?v:0}return 0}
const pow=(S,s,c,d)=>Math.max(0,C[c.k].p+c.up+bonus(S,s,c,d)+aura(S.s[s].bench,d));
const defPow=S=>S.stack.length?pow(S,S.hold,S.stack[S.stack.length-1],true):0;
const isAura=k=>C[k].fx[0]=='a'&&C[k].fx!='at';
function unbench(S,s,low){ // 控えから1枚抜く。low=外す（いらない札）、でなければ山へ戻す（強い札）
 const b=S.s[s].bench;if(!b.length)return null;
 const val=x=>x.c.length*3+(isAura(x.k)||C[x.k].fx=='same'?20:0)+C[x.k].p/10;
 let m=b[0];b.forEach(x=>{if(low?val(x)<val(m):C[x.k].p>C[m.k].p)m=x});const c=m.c.pop();if(!m.c.length)b.splice(b.indexOf(m),1);return c}
const addFan=(S,s,n)=>{n=Math.min(n,S.bank);S.bank-=n;S.s[s].fan+=n;return n};
/* 1手進める。返り値は起きたこと */
function step(S){
 if(S.win!=null)return{t:'end'};
 if(!S.stack.length){const s=S.hold,c=S.s[s].deck.shift();if(!c){S.win=1-s;return{t:'end',s:1-s,why:'out'}}S.stack=[c];c.v=C[c.k].p;return{t:'open',s,c}}
 const a=1-S.hold,A=S.s[a],D=S.s[S.hold];
 if(S.atk.length&&S.sum>=defPow(S)){
  const old=S.stack,top=old[old.length-1],h=S.hold,no=[],tc=C[top.k],n=S.atk[S.atk.length-1],nc=C[n.k];
  /* 奪われた側：旗の札の効果 → 札を控えへ。入る枠がなければその場で負け */
  if(tc.fx=='rally'){D.deck.forEach(x=>x.up+=tc.v);no.push(`山の札が ${sg(tc.v)}`)}
  if(tc.fx=='fanL'&&addFan(S,h,tc.v))no.push(`おまけ +${tc.v}点`);
  for(let i=0;i<old.length;i++){const c=old[i];c.up=0;
   if(c==top&&tc.fx=='back'&&!c.used){c.used=true;D.deck.push(c);no.push(tc.n+'は山の底へ');continue}
   if(c==top&&tc.fx=='gone'){D.ex.push(c);no.push(tc.n+'は外れた');continue}
   let b=D.bench.find(x=>x.k==c.k);
   if(!b){if(D.bench.length>=6){S.win=a;S.over=old.slice(i);S.stack=S.atk;S.atk=[];S.sum=0;S.hold=a;return{t:'end',s:a,why:'full',c:n}}D.bench.push(b={k:c.k,c:[]})}
   b.c.push(c)}
  S.stack=S.atk;S.atk=[];S.sum=0;S.hold=a;
  /* 奪った側：旗を取った札の効果 */
  const v=nc.v;
  if(nc.fx=='ex'){let i=0;for(;i<v;i++){const c=unbench(S,a,true);if(!c)break;c.up=0;A.ex.push(c)}if(i)no.push(`控えを${i}枚外した`)}
  if(nc.fx=='ret'&&!n.used&&A.bench.length){n.used=true;const c=unbench(S,a,false);A.deck.push(c);no.push(C[c.k].n+'が山の底へ')}
  if(nc.fx=='fan'&&addFan(S,a,v))no.push(`おまけ +${v}点`);
  if(nc.fx=='mill'&&D.deck.length){const c=D.deck.splice(0,v);D.ex.push(...c);no.push(`相手の山の${C[c[0].k].n}を外した`)}
  if(nc.fx=='next'&&A.deck.length){A.deck[0].up+=v;no.push(`次の札が ${sg(v)}`)}
  if(nc.fx=='best'&&A.deck.length>1){let m=0;for(let i=1;i<3&&i<A.deck.length;i++)if(C[A.deck[i].k].p+A.deck[i].up>C[A.deck[m].k].p+A.deck[m].up)m=i;A.deck.unshift(A.deck.splice(m,1)[0]);no.push('強い札を上にした')}
  if(tc.fx=='thorn'){n.up-=tc.v;no.push(`とげで ${sg(-tc.v)}`)}
  return{t:'take',s:a,c:n,no}}
 if(!A.deck.length){S.win=S.hold;return{t:'end',s:S.hold,why:'out'}}
 const c=A.deck.shift();S.flips++;c.v=pow(S,a,c,false);S.atk.push(c);S.sum+=c.v;return{t:'flip',s:a,c}}
const run=(S,see)=>{while(S.win==null){const e=step(S);if(see)see(S,e)}return S};
const sim=(a,b,f)=>run(newMatch(a,b,f)).win;
/* ---- 共有の山。港＋残り6つの仲間から5つ＝220枚。取らない札・外した札は捨て場へ、足りなくなったら混ぜて山の下へ ---- */
const pools=(g=U)=>{const sets=['港',...g.shuffle(Object.keys(SETS).slice(1)).slice(0,5)],P={sets,pile:{},dis:{A:[],B:[],C:[]},flat:{A:[],B:[],C:[]},box:[]};
 for(const k in C)if(sets.includes(C[k].set))for(let i=0;i<C[k].q;i++)P.flat[C[k].lv].push(k);for(const l in P.flat)P.pile[l]=g.shuffle(P.flat[l]);return P};
const deal=(P,l,n=5,g=U)=>{if(P.pile[l].length<n){P.pile[l].push(...g.shuffle(P.dis[l]));P.dis[l]=[]}return P.pile[l].splice(0,n)};
/* 全員が同時に選べるように、席順で1枚ずつ、先に5枚、次に引き直し用の5枚を配っておく。used しなかった引き直し用は山の上へ戻す */
const dealAll=(P,ls,g=U)=>{const o=ls.map(()=>[]),pre=ls.map(()=>[]);for(const l of ['A','B','C']){const w=ls.flatMap((x,i)=>x==l?[i]:[]);if(w.length)for(const z of [o,pre])deal(P,l,5*w.length,g).forEach((k,i)=>z[w[i%w.length]].push(k))}return{o,pre}};
/* 引き直し。keep=手元に残す1枚（なければ-1）。山が足りない分は、いま捨てた札から */
const redraw=(o,pre,keep)=>{const got=o.filter((_,i)=>i==keep),rest=o.filter((_,i)=>i!=keep),used=Math.min(rest.length,pre.length);return{got,used,cur:[...pre.slice(0,used),...rest.slice(0,rest.length-used)]}};
/* 選んだ結果を札の山と手札に反映する。おかしな値は、どの端末でも同じ安全な手に直す。返り値は使わなかった引き直し用の札 */
const has=(a,b)=>{const x=a.slice();return b.every(k=>{const i=x.indexOf(k);if(i<0)return false;x.splice(i,1);return true})};
function cutTo(P,p,all,d){d=Array.isArray(d)&&d.length&&has(all,d)?d:all;toss(P,less(all,d));p.deck=d.slice()}
function take(P,p,cap,o,pre,v){v=v&&typeof v=='object'?v:{};const re=!!v.re&&pre.length>0,z=re?redraw(o,pre,cap==2&&o[v.keep]?v.keep:-1):{got:[],used:0,cur:o};
 let pk=[...new Set(Array.isArray(v.pick)?v.pick:[])].filter(i=>z.cur[i]).slice(0,cap-z.got.length);if(!pk.length&&!z.got.length)pk=[0];
 const got=[...z.got,...pk.map(i=>z.cur[i])];toss(P,less([...o,...pre.slice(0,z.used)],got));cutTo(P,p,[...p.deck,...got],v.deck);return pre.slice(z.used)}
const toss=(P,ks)=>ks.forEach(k=>C[k].lv=='0'?P.box.push(k):P.dis[C[k].lv].push(k));
const less=(a,b)=>{const x=a.slice();b.forEach(k=>x.splice(x.indexOf(k),1));return x}; // a から b を引いた残り
/* ---- CPUの頭：自分の札だけを見て、ありそうな相手と頭の中で試す ---- */
const names=d=>new Set(d).size;
function typical(P,r){let d=U.shuffle(START).slice(0,Math.max(0,5-r));for(let i=0;i<=r;i++){const [l,n]=PLAN[i][R(PLAN[i].length)];for(let j=0;j<n;j++)d.push(P.flat[l][R(P.flat[l].length)])}
 while(names(d)>8)d.splice(d.indexOf(d.reduce((m,k)=>C[k].p<C[m].p?k:m)),1);return d}
/* 勝率＋おまけの点の値打ち（この先の勝ち星の平均点で割る） */
const rate=(d,refs,n,r=3,tr=0)=>{let w=0;const z=[5.5,6,6.7,7.3,8,8.5,9.5][Math.min(r,6)];for(let i=0;i<n;i++){const S=run(newMatch(d,refs[i%refs.length],i&1,tr,r-tr>0?r>>1:0));w+=(S.win==0)+(S.s[0].fan-S.s[1].fan*.3)/z}return w/n};
function prunes(d){const out=[d];let x=d.slice();for(let i=0;i<6&&names(x)>3;i++){const c={};x.forEach(k=>c[k]=(c[k]||0)+1);
 const v=k=>C[k].p+c[k]*1.5+(C[k].lv=='0'?-3:0)+(isAura(k)?2:0)+(C[k].fx?1:0);const m=x.reduce((a,b)=>v(b)<v(a)?b:a);x=x.filter(k=>k!=m);out.push(x)}return out}
const bestCut=(d,refs,n,r,tr)=>{let b=null;prunes(d).forEach(p=>{const v=rate(p,refs,n,r,tr);if(!b||v>b.r)b={deck:p,r:v}});return b};
function think(refs,deck,offer,cap,r,q=1,tr=0){const c=[],add=i=>{const d=[...deck,...i.map(j=>offer[j])],p=prunes(d).find(x=>names(x)<=7)||d;c.push({i,d,r:rate(p,refs,Math.ceil(24*q),r,tr)})};
 for(let i=0;i<offer.length;i++)if(cap==1)add([i]);else for(let j=i+1;j<offer.length;j++)add([i,j]);
 c.sort((a,b)=>b.r-a.r);let best=null;c.slice(0,3).forEach(x=>{const b=bestCut(x.d,refs,Math.ceil(36*q),r,tr);if(!best||b.r>best.r)best={i:x.i,...b}});
 const s=offer.map((_,i)=>{const z=c.filter(x=>x.i.includes(i));return z.reduce((a,x)=>a+x.r,0)/z.length});best.one=s.indexOf(Math.max(...s));return best}
/* 強さ：3つよい=よく試す。2ふつう=少しだけ試す。1よわい=数字の大きさと好みで選び、札をあまり外さない */
const Q={2:.3,3:1.3};
function cpuPlan(P,deck,r,lv,tr=0){const n=PLAN[r].length;if(n<2)return 0;if(lv<3)return R(n);const q=Q[lv],refs=Array.from({length:12},()=>typical(P,r));let op=0,m=-1;
 PLAN[r].forEach((o,i)=>{let t=0;const f=P.flat[o[0]];for(let h=0;h<4;h++){let b=0;for(let j=0;j<3;j++){const d=[...deck,...Array.from({length:o[1]},()=>f[R(f.length)])],p=prunes(d).find(x=>names(x)<=7)||d;b=Math.max(b,rate(p,refs,Math.ceil(16*q),r,tr))}t+=b}if(t>m){m=t;op=i}});return op}
/* 自分に配られた5枚を見て決める。引き直し用の札は、引き直すと決めてから見る。返り値 {re,keep,pick,deck} */
function cpuPick(P,deck,r,cap,o,pre,lv,tr=0){
 if(lv==1){const pick=o.map((k,i)=>[C[k].p+U.random()*5,i]).sort((a,b)=>b[0]-a[0]).slice(0,cap).map(x=>x[1]);let d=[...deck,...pick.map(i=>o[i])];while(names(d)>8){const m=d.reduce((m,k)=>C[k].p<C[m].p?k:m);d=d.filter(k=>k!=m)}return{re:0,keep:-1,pick,deck:d}}
 const q=Q[lv],refs=Array.from({length:12},()=>typical(P,r));let b=think(refs,deck,o,cap,r,q,tr),re=0,keep=-1,got=[],cur=o;
 if(b.r<.5&&pre.length){re=1;if(cap==2)keep=b.one;({got,cur}=redraw(o,pre,keep));b=think(refs,[...deck,...got],cur,cap-got.length,r,q,tr)} // 引き直しは1回だけ。2枚もらえる回は1枚を手元に残せる
 return{re,keep,pick:b.i,deck:b.deck}}
const cpuCut=(P,d,lv,tr)=>lv==1?d:bestCut(d,Array.from({length:12},()=>typical(P,6)),Math.ceil(40*Q[lv]),6,tr).deck;
/* ひとり分を続けて行う（札の強さの点検用） */
function cpuTurn(P,deck,r,lv,tr=0,log){const [l,cap]=PLAN[r][cpuPlan(P,deck,r,lv,tr)],{o,pre}=dealAll(P,[l]),v=cpuPick(P,deck,r,cap,o[0],pre[0],lv,tr),z=v.re?redraw(o[0],pre[0],v.keep):{got:[],used:0,cur:o[0]},p={deck};if(log)log([...o[0],...pre[0].slice(0,z.used)],[...z.got,...v.pick.map(i=>z.cur[i])],l);P.pile[l].unshift(...take(P,p,cap,o[0],pre[0],v));return p.deck}
function pairs(n,r){const a=[...Array(n).keys()],k=r%(n-1),z=a.slice(1),y=[0,...z.slice(k),...z.slice(0,k)],o=[];for(let i=0;i<n/2;i++)o.push([y[i],y[n-1-i]]);return o}
/* 点＝勝ち星の裏の点＋おまけ。同点は勝ち星の数、次に一番あとの回の勝ち星 */
const pts=p=>p.tro.reduce((s,t)=>s+t.v,0)+p.fan,lastT=p=>p.tro.length?p.tro[p.tro.length-1].r:-1;
const rankOf=ps=>ps.slice().sort((a,b)=>pts(b)-pts(a)||b.tro.length-a.tro.length||lastT(b)-lastT(a)||a.i-b.i);
/* 先に旗を持つのは、一番あとの回の勝ち星を持つ方。同じなら半々 */
const starter=(x,y,g=U)=>lastT(x)==lastT(y)?g.rnd(2):lastT(x)>lastT(y)?0:1;

const FLAG='<svg viewBox="0 0 20 20"><path d="M4 1V19" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><path d="M5 2L18 6.5 5 11Z" fill="var(--gold)"/></svg>';
SEA.add({id:'charenja',name:'チャーレンジャーズ！',kind:'card',icon:'shark',color:'var(--teal)',people:'1〜8人',min:2,max:8,total:4,ok:n=>n%2==0,
rules:['全7回戦。毎回、全員が同時に5枚の中から1〜2枚もらい、いらない札を外してから1対1で戦います。引き直しは1回だけ。','試合は自動。力の合計が守り札と同じか上になるまでめくり、旗を奪います。守りの力は一番上の1枚だけ。','旗を奪われた側の札は控えへ。控えは6枠で、同じ名前は1枠に重なります。入る枠がないと負け。','山が尽きて旗を奪えないときも負け。勝つと勝ち星を1つもらえます。','勝ち星の点は2〜10点で、後の回ほど大きい。4人以上では相手の点は最後まで見えません。','最後は点の上位2人が決勝で戦い、勝った方が優勝。2人のときは決勝なしで、11点差がついたら終わり。'],
_t:{C,SETS,START,PLAN,TRO,FANS,setText,newMatch,step,run,sim,typical,think,cpuTurn,cpuPlan,cpuPick,dealAll,take,use:g=>U=g,pools,deal,toss,less,pairs,pts,lastT,rankOf,starter,defPow,rate,prunes,bestCut},
async start(ctx){
U=ctx.u;const {root,icon,el,plHTML,sfx}=ctx,n=ctx.n,ps=ctx.players().map(p=>({...p,deck:START.slice(),tro:[],fan:0})),me=ps[ctx.me],P=pools(ctx),TR=TRO.map(ctx.shuffle),open=n==2;let bank=FANS;
const quick=()=>ctx.auto||ctx.ff; // 試験中と、開き直して追いつく間は、見せる所を飛ばす
const probe=(k,d)=>ctx.probe&&ctx.probe(k,d);ctx.debug={P,ps,TR,get bank(){return bank}};
root.innerHTML=`<style id="css-charenja">${CSS}</style>`;const box=el('<div style="flex:1;min-height:0;display:flex;flex-direction:column;position:relative"></div>');root.append(box);
const until=f=>new Promise(f),face=k=>icon(C[k].ic,C[k].col);
const item=(k,cls='',extra='')=>`<button class="charenja-it ${cls}" data-k="${k}">${face(k)}<span><b>${C[k].n}${extra}</b>${C[k].set?`<q>${C[k].set}</q>`:''}<small>${C[k].t}</small></span><em>${C[k].p}</em></button>`;
const head=(r,foe)=>`<div class="charenja-top"><span>${r<7?`第${r+1}回戦／全7回`:'決勝のまえに'}</span><span style="display:flex;align-items:center;gap:6px">つぎの相手 ${plHTML(foe)}</span></div>`;
const LVT={A:'弱めの札（力3まで）',B:'中くらいの札（力5まで）',C:'強い札（力10まで）'};
/* 全員が自分の端末で同時に決める。決め終わった人には、まだの人の名前を見せる。view=自分の画面だけの前の用事（終わってから選ぶ） */
async function all(who,ui,cpu,view){const left=new Set(who);let mine=!who.includes(me),over=false;
 const wait=()=>{if(over||quick()||!mine)return;const h=[...left].filter(p=>!ctx.isCpu(p.i));box.innerHTML=`<div class="charenja-wait"><div class="charenja-lead">${h.length?'ほかの人を待っています':'CPUが考えています'}<small>${h.length?'まだの人：'+h.map(p=>p.name).join('、'):''}</small></div><div class="charenja-chips">${who.map(p=>`<div class="${left.has(p)?'':'ok'}">${plHTML(p,false,left.has(p)?'えらび中':'決めた')}</div>`).join('')}</div></div>`};
 if(mine)Promise.resolve(view).then(wait);
 const vs=await Promise.all(who.map(async(p,k)=>{const v=await ctx.decide(p.i,async()=>{await view;if(over||!left.has(p))return null;const v=await ui(p);mine=true;left.delete(p);wait();return v},async()=>{await ctx.wait(20+k*30);return cpu(p)});left.delete(p);if(p==me)mine=true;if(left.size){await null;if(view)Promise.resolve(view).then(wait);else wait()}return v}));over=true;return vs}
/* どちらの山からもらうか */
const planUI=(r,foe)=>until(done=>{box.innerHTML=head(r,foe)+`<div class="charenja-lead">どちらの山からもらう？<small>先に決めてから5枚めくります</small></div><div class="charenja-plan">${PLAN[r].map(([a,c],i)=>`<button data-p="${i}"><em>${a}</em><span><b>${c}枚もらう</b><small>${LVT[a]}</small></span></button>`).join('')}</div>`;
  box.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{sfx('select');done(+b.dataset.p)})});
/* 札を取る。返り値 {re,keep,pick,deck} */
async function draft(r,foe,l,cap,o,pre){let re=0,keep=-1,sel=[],got=[];
 await until(done=>{const draw=()=>{box.innerHTML=head(r,foe)+`<div class="charenja-lead"></div><div class="charenja-list">${got.map(k=>item(k,'on got')).join('')}${o.map((k,i)=>item(k).replace('data-k',`data-i="${i}" data-k`)).join('')}</div>
 <div class="charenja-foot row"><button class="btn sub" data-re></button><button class="btn" data-ok></button></div>`;
  const bs=[...box.querySelectorAll('[data-i]')],A=box.querySelector('[data-re]'),B=box.querySelector('[data-ok]');
  const upd=()=>{const t=got.length+sel.length;bs.forEach(x=>{x.classList.toggle('on',sel.includes(+x.dataset.i));x.setAttribute('aria-pressed',sel.includes(+x.dataset.i))});
   box.querySelector('.charenja-lead').innerHTML=`${cap==1?'もらう札を1枚えらぶ':got.length?'もう1枚えらべます':'もらう札を2枚までえらぶ'}<small>強さ${l}の札。右の数字が力です</small>`;
   A.disabled=re||t>=cap||!pre.length;A.textContent=re?'引き直しずみ':!pre.length?'山に札がありません':sel.length&&t<cap?'1枚残して引き直す':'引き直す';B.disabled=!t;B.textContent=t?t+'枚もらう':'もらう'};
  A.onclick=()=>{sfx('play');re=1;keep=sel.length?sel[0]:-1;({got,cur:o}=redraw(o,pre,keep));sel=[];draw()};
  B.onclick=()=>{sfx('play');done()};
  bs.forEach(b=>b.onclick=()=>{const i=+b.dataset.i;sfx('select');if(sel.includes(i))sel=sel.filter(x=>x!=i);else{sel.push(i);if(sel.length>cap-got.length)sel.shift()}upd()});upd()};draw()});
 return{re,keep,pick:sel,deck:await trim(r,foe,[...me.deck,...got,...sel.map(i=>o[i])])}}
/* いらない札を外す。残した札を返す */
async function trim(r,foe,deck){
 const cnt={};deck.forEach(k=>cnt[k]=(cnt[k]||0)+1);const keep={...cnt},ks=Object.keys(cnt).sort((a,b)=>C[a].p-C[b].p);
 await until(done=>{box.innerHTML=head(r,foe)+`<div class="charenja-lead">いらない札を押して外す<small data-s></small></div><div class="charenja-list two">${ks.map(k=>item(k)).join('')}</div><div class="charenja-foot row"><button class="btn" data-ok>この札で戦う</button></div>`;
  const upd=()=>{const kinds=ks.filter(k=>keep[k]).length,t=ks.reduce((s,k)=>s+keep[k],0);box.querySelector('[data-s]').textContent=`${t}枚・${kinds}種類（控えに入るのは6種類まで）`;box.querySelector('[data-ok]').disabled=!t;
   box.querySelectorAll('.charenja-it').forEach(b=>{const k=b.dataset.k;b.classList.toggle('cut',!keep[k]);b.querySelector('b').textContent=C[k].n+(cnt[k]>1?` ${keep[k]}/${cnt[k]}枚`:'')})};
  box.querySelectorAll('.charenja-it').forEach(b=>b.onclick=()=>{const k=b.dataset.k;sfx('select');keep[k]=keep[k]?keep[k]-1:cnt[k];upd()});
  box.querySelector('[data-ok]').onclick=()=>{sfx('play');done()};upd()});
 return ks.flatMap(k=>Array(keep[k]).fill(k))}
/* 試合の用意と、終わったあとのおまけの点 */
const begin=(x,y)=>newMatch(x.deck,y.deck,starter(x,y,ctx),x.tro.length,y.tro.length,bank,ctx);
const settle=(x,y,S)=>{bank=S.bank;x.fan+=S.s[0].fan;y.fan+=S.s[1].fan};
/* 終わった試合を、始めの形 S から自分の端末だけで再生する。y が自分なら下、x が自分なら上下を入れ替えて自分を下に */
async function show(S,x,y,title,tv){
 const who=[x,y],at=x.me?[1,0]:[0,1];let fast=false,skip=false,wake=null;
 const side=(i)=>`<div class="charenja-side">${i?'<div class="charenja-bench"></div>':''}<div class="charenja-who">${plHTML(who[at[i]])}<span data-d></span></div>${i?'':'<div class="charenja-bench"></div>'}</div>`;
 box.innerHTML=`<div class="charenja-top" style="justify-content:center;min-height:24px">${title}</div>${side(0)}<div class="charenja-field"><div class="charenja-lane"><div class="charenja-cards"></div><div class="charenja-num"></div></div><div class="charenja-say"></div><div class="charenja-lane charenja-me"><div class="charenja-cards"></div><div class="charenja-num"></div></div></div>${side(1)}<div class="charenja-foot row"><button class="btn sub" data-f>はやく</button><button class="btn sub" data-k>結果まで</button></div>`;
 const q=s=>[...box.querySelectorAll(s)],say=q('.charenja-say')[0],bn=q('.charenja-bench'),ln=q('.charenja-lane'),dk=q('[data-d]');
 const tell=(a,b='')=>say.innerHTML=`<div>${a}${b?`<br><small>${b}</small>`:''}</div>`;
 const paint=(neu)=>{for(const i of [0,1]){const s=S.s[at[i]],d=S.hold==at[i],cs=d?S.stack.slice(-1):S.atk;dk[i].textContent=`山 ${s.deck.length}枚・控え ${s.bench.length}/6`;
  bn[i].innerHTML=Array.from({length:6},(_,j)=>{const b=s.bench[j];return b?`<button class="charenja-slot f" data-k="${b.k}" aria-label="${C[b.k].n}">${face(b.k)}${C[b.k].p}${b.c.length>1?`<u>×${b.c.length}</u>`:''}</button>`:'<span class="charenja-slot"></span>'}).join('');
  ln[i].classList.toggle('def',d&&S.stack.length>0);const w=ln[i].clientWidth-110,h=Math.min(ln[i].clientHeight-12,104)*.75,ov=cs.length>1?Math.min(4,(w-h)/(cs.length-1)-h):0;
  ln[i].children[0].innerHTML=cs.map(c=>`<div class="charenja-c ${c==neu?'in':''}" style="--ov:${ov}px"><i>${d?defPow(S):c.v}</i>${face(c.k)}<span>${C[c.k].n}</span></div>`).join('');
  ln[i].children[1].innerHTML=S.stack.length?(d?`${FLAG}守り<b>${defPow(S)}</b>`:`攻め<b>${S.sum}</b>`):''}};
 box.onclick=e=>{const b=e.target.closest('.charenja-slot.f');if(b)tell(C[b.dataset.k].n+' '+C[b.dataset.k].p,C[b.dataset.k].t)};
 q('[data-f]')[0].onclick=e=>{sfx('select');fast=!fast;e.target.textContent=fast?'ふつうの速さ':'はやく'};
 q('[data-k]')[0].onclick=()=>{sfx('select');skip=true;if(wake)wake()};
 const pause=ms=>skip?null:new Promise(r=>{wake=r;ctx.later(r,fast?ms/3:ms)});
 paint();tell('試合開始',`先に旗を持つのは ${who[S.hold].name}`);await pause(900);let e;
 do{e=step(S);if(ctx.dead)return;if(skip&&S.win==null)continue;
  const nm=who[e.s].name,b=e.c&&C[e.c.k];paint(e.t=='take'?null:e.c);
  if(e.t=='open'){sfx('play');tell(`${nm}が旗を持った`,`${b.n}：${b.t}`);await pause(1000)}
  else if(e.t=='flip'){sfx('select');tell(`${nm}の攻め：${b.n} 力${e.c.v}`,b.t);await pause(800)}
  else if(e.t=='take'){sfx('turn');tell(`${nm}が旗を奪った！`,e.no.join('・')||'相手の札は控えへ');await pause(850)}
 }while(S.win==null);
 const w=who[S.win],l=who[1-S.win],mine=x.me||y.me;sfx(w.me?'win':mine?'bad':'good');
 tell(`${w.name}の勝ち！${tv?`　${w.me||open?`勝ち星 +${tv}点`:'勝ち星 +1'}`:''}`,e.why=='full'?`${l.name}の控えが6枠をこえた`:`${l.name}の山が尽きた`);
 if(w.me||!mine)for(let i=0;i<14;i++){const z=10+R(26),b=el(`<i class="charenja-bub" style="left:${R(92)}%;width:${z}px;height:${z}px;animation-delay:${R(500)}ms"></i>`);box.append(b);ctx.later(()=>b.remove(),2000)}
 const f=q('.charenja-foot')[0];f.innerHTML='<button class="btn">つぎへ</button>';await until(r=>f.firstChild.onclick=()=>{sfx('select');r()});box.onclick=null}
/* 途中の成績。4人以上では相手の点を見せない（勝ち星の回と、おまけの点だけ） */
const board=(title,btns,res,note='')=>until(done=>{const show=p=>open||p.me,rk=open?rankOf(ps):ps.slice().sort((a,b)=>b.tro.length-a.tro.length||lastT(b)-lastT(a)||a.i-b.i);
 box.innerHTML=`<div class="charenja-lead" style="font-size:20px">${title}<small>${note||(open?'11点差がつくと終わり':'丸は勝った回。相手の点は最後まで見えません')}</small></div><div class="charenja-list">${rk.map(p=>`<div class="charenja-rk ${p.me?'me':''}">${plHTML(p)}<span class="charenja-tr">${p.tro.map(t=>`<i>${t.r+1}</i>`).join('')}</span><small>${p.fan?`おまけ${p.fan}`:''}</small><u>${show(p)?pts(p)+'点':'？点'}</u></div>`).join('')}</div><div class="charenja-foot row">${btns.map((b,i)=>`<button class="btn ${i?'sub':''}">${b}</button>`).join('')}</div>`;
 box.querySelectorAll('.btn').forEach((b,i)=>b.onclick=()=>{sfx('select');done(i)})});
const play=(S,x,y)=>{probe('begin',{S,x,y});return run(S,ctx.probe?(S,e)=>probe('step',{S,e}):null)};
for(let r=0;r<7;r++){const pr=pairs(n,r),mp=pr.find(p=>p.includes(ctx.me)),foe=ps[mp[0]==ctx.me?mp[1]:mp[0]];probe('round',{r,pr});
 const plan=(PLAN[r].length>1?await all(ps,()=>planUI(r,foe),p=>cpuPlan(P,p.deck,r,ctx.lvOf(p.i),p.tro.length)):ps.map(()=>0)).map(v=>PLAN[r][v===1&&PLAN[r][1]?1:0]);if(ctx.dead)return;
 const {o,pre}=dealAll(P,plan.map(x=>x[0]),ctx);
 const vs=await all(ps,p=>draft(r,foe,...plan[p.i],o[p.i],pre[p.i]),p=>cpuPick(P,p.deck,r,plan[p.i][1],o[p.i],pre[p.i],ctx.lvOf(p.i),p.tro.length));if(ctx.dead)return;
 const back={A:[],B:[],C:[]};ps.forEach(p=>back[plan[p.i][0]].push(...take(P,p,plan[p.i][1],o[p.i],pre[p.i],vs[p.i])));for(const l in back)P.pile[l].unshift(...back[l]);
 ps.forEach(p=>probe('deck',{p,r}));
 // 全部の試合を先に決めてから、自分の試合だけを再生する
 let mine;const lo=TRO[r][0],hi=TRO[r][3];for(const [a,b] of pr){const x=ps[a],y=ps[b],v=TR[r].pop(),S=begin(x,y);
  if(x.me||y.me)mine=[JSON.parse(JSON.stringify(S)),x,y,`第${r+1}回戦　勝ち星は${lo}〜${hi}点`,v];
  play(S,x,y);settle(x,y,S);const w=S.win?y:x;w.tro.push({r,v});probe('won',{S,x,y,w,r,v})}
 const gap=open&&Math.abs(pts(ps[0])-pts(ps[1]))>=LEAD;
 if(!quick()){await show(...mine);if(ctx.dead)return;if(r<6)await board(`第${r+1}回戦を終えて`,[gap?'結果へ':`第${r+2}回戦へ`],null,gap?'11点差がつきました':'')}
 if(gap)break}
const rk=rankOf(ps);let out=rk;probe('rank',{rk});
/* 決勝（2人のときはなし）。新しい札はもらわず、外すことだけできる。見るかどうかは各自の画面だけで決め、ほかの人を待たせない */
if(!open){const [x,y]=rk,inF=x.me||y.me,foe=x.me?y:x;
 const view=quick()?null:board('7回戦が終わりました',inF?['決勝へ進む']:['決勝を見る','結果だけ見る'],null,`決勝は ${x.name} と ${y.name}`);
 const ds=await all([x,y],()=>trim(7,foe,me.deck),p=>cpuCut(P,p.deck,ctx.lvOf(p.i),p.tro.length),view);if(ctx.dead)return;
 [x,y].forEach((p,i)=>cutTo(P,p,p.deck,ds[i]));
 probe('final',{x,y});const S=begin(x,y),S0=JSON.parse(JSON.stringify(S));play(S,x,y);
 const no=await view;if(!quick()&&!no)await show(S0,x,y,'決勝　上位2人の対決',0);
 if(ctx.dead)return;const w=S.win?y:x;out=[w,w==x?y:x,...rk.slice(2)]}
const key=p=>[pts(p),p.tro.length,lastT(p)].join(),rank=(p,i)=>!open&&i<2?i+1:1+out.findIndex((q,j)=>(open||j>1)&&key(q)==key(p));
ctx.result({title:out[0].me?'優勝おめでとう！':`優勝は${out[0].name}`,rows:out.map((p,i)=>({seat:p.i,rank:rank(p,i),name:p.name,score:pts(p)+'点',me:p.me})),note:open?'勝ち星の点とおまけの合計です。':'1位と2位は決勝の結果。点は勝ち星とおまけの合計です。'})
}})})();
