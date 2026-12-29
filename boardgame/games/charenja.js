/* チャーレンジャーズ！：デッキを育てて自動で戦う大会。札と効果は自作 */
(()=>{
const CSS=`
.charenja-top{display:flex;align-items:center;justify-content:space-between;gap:8px;font-weight:700;font-size:14px;flex:none;min-height:34px}
.charenja-lead{text-align:center;font-weight:700;font-size:16px;margin:4px 0 8px;flex:none;line-height:1.35}
.charenja-lead small{display:block;font-weight:500;font-size:13px;color:var(--mist)}
.charenja-list{flex:1;min-height:0;overflow-y:auto;display:grid;gap:7px;align-content:start}
.charenja-list.two{grid-template-columns:1fr 1fr}
.charenja-it{display:flex;align-items:center;gap:10px;text-align:left;background:var(--cream);color:var(--ink);border-radius:14px;padding:7px 10px 7px 7px;min-height:76px;position:relative;box-shadow:inset 0 0 0 0 var(--gold);transition:background .15s,box-shadow .15s,opacity .15s}
.charenja-it img{width:62px;height:62px;border-radius:9px;object-fit:cover;flex:none;display:block}.charenja-it b{font-size:16px;line-height:1.2;display:block}.charenja-list.two q{position:static;display:block;margin-top:1px}.charenja-list.two .charenja-it em{padding-top:0}.charenja-it small{font-size:12.5px;line-height:1.3;display:block;font-weight:500}
.charenja-it>span{flex:1}.charenja-it em{font-style:normal;font-weight:900;font-size:25px;line-height:1;width:1.2em;text-align:center;flex:none}
.charenja-it.on{background:var(--sand);box-shadow:inset 0 0 0 4px var(--coral)}
.charenja-it.on::after{content:"";position:absolute;left:3px;top:3px;width:24px;height:24px;border-radius:50%;background:var(--coral) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M6.5 12.5l3.8 3.8 7.2-8' fill='none' stroke='%2334235f' stroke-width='3.2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")}
.charenja-two .charenja-it,.charenja-list.two .charenja-it{gap:6px;padding:5px 7px;min-height:64px}.charenja-list.two img{width:46px;height:46px}.charenja-list.two b{font-size:13.5px}.charenja-list.two small{font-size:11.5px}.charenja-list.two em{font-size:20px;width:.95em}.charenja-list.two b{letter-spacing:-.03em}
.charenja-it.cut{opacity:.45}.charenja-it.cut img{filter:grayscale(1)}.charenja-it.cut b{text-decoration:line-through}
.charenja-it q{quotes:none;position:absolute;right:8px;top:6px;font-size:11px;font-weight:800;color:var(--c)}.charenja-it em{padding-top:10px}.charenja-it.got{opacity:.8}
.charenja-plan{flex:1;display:grid;gap:12px;align-content:center}.charenja-plan button{display:flex;align-items:center;gap:16px;text-align:left;background:var(--cream);color:var(--ink);border-radius:16px;padding:14px 18px;min-height:96px}.charenja-plan button:active{background:var(--sand)}.charenja-plan em{font-style:normal;font-weight:900;font-size:46px;line-height:1;width:1.1em;text-align:center}.charenja-plan b{display:block;font-size:19px}.charenja-plan small{font-size:14px;font-weight:500}
.charenja-tr{display:flex;gap:3px;flex:1;justify-content:flex-end}.charenja-tr i{font-style:normal;width:19px;height:19px;border-radius:50%;background:var(--gold);color:var(--ink);font-size:12px;font-weight:900;display:grid;place-items:center}
.charenja-wait{flex:1;display:flex;flex-direction:column;justify-content:center}.charenja-chips{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.charenja-chips>div{background:#ffffff14;border-radius:12px;padding:8px 10px;transition:background .25s}.charenja-chips>.ok{background:#ffffff33}
.charenja-foot{flex:none;margin-top:9px}
.charenja-side{flex:none}.charenja-who{display:flex;align-items:center;justify-content:space-between;font-size:13px;font-weight:700;min-height:34px}
.charenja-bench{display:grid;grid-template-columns:repeat(6,1fr);gap:5px}
.charenja-slot{height:50px;border-radius:10px;border:2px dashed #ffffff30;display:flex;align-items:center;justify-content:center;gap:2px;font-weight:900;font-size:14px;position:relative}
.charenja-slot.f{border:0;padding:0;background:var(--mist)}.charenja-slot img{width:100%;height:100%;object-fit:cover;border-radius:10px}.charenja-slot b{position:absolute;left:2px;bottom:2px;min-width:18px;height:18px;border-radius:6px;background:#2a1d4ed9;color:#fff;font-size:13px;line-height:18px;text-align:center}
.charenja-slot u{position:absolute;right:-3px;top:-5px;background:var(--coral);color:var(--ink);border-radius:9px;font-size:12px;line-height:18px;padding:0 5px;text-decoration:none}
.charenja-field{flex:1;min-height:0;display:flex;flex-direction:column;justify-content:center;gap:2px;margin:6px 0}
.charenja-lane{flex:1;min-height:0;max-height:140px;display:flex;align-items:center;gap:10px;background:#ffffff0d;border-radius:14px;padding:6px 10px;transition:background .25s}
.charenja-lane.def{background:#e9b87226}
.charenja-cards{flex:1;display:flex;align-items:center;height:100%;padding-left:2px;overflow:hidden}
.charenja-c{height:min(100%,104px);aspect-ratio:3/4;border-radius:9px;background:var(--cream);color:var(--ink);position:relative;overflow:hidden;font-weight:900;box-shadow:0 0 0 2px #fff5e0,0 2px 6px 1px #1a103599;flex:none;margin-left:var(--ov,4px);line-height:1}
.charenja-c:first-child{margin-left:0}.charenja-c.in{animation:charenja-dn .26s both}.charenja-me .charenja-c.in{animation-name:charenja-up}
.charenja-c img{position:absolute;left:0;top:0;width:100%;height:82%;object-fit:cover}.charenja-c i{position:absolute;z-index:1;left:3px;top:3px;min-width:24px;height:24px;padding:0 4px;border-radius:8px;background:#2a1d4ee6;color:#fff;font-style:normal;font-size:18px;line-height:24px;text-align:center}.charenja-c span{position:absolute;left:0;right:0;bottom:0;height:18%;display:grid;place-items:center;background:var(--cream);font-size:10px;white-space:nowrap;letter-spacing:-.05em;overflow:hidden}
@keyframes charenja-up{from{opacity:0;transform:translateY(28px)}}@keyframes charenja-dn{from{opacity:0;transform:translateY(-28px)}}
.charenja-c.ln span{font-size:8px}
.charenja-num{width:74px;flex:none;text-align:center;font-weight:700;font-size:13px;line-height:1.1}.charenja-num b{display:block;font-size:34px;font-weight:900;line-height:1.05}
.charenja-num svg{width:19px;height:19px;vertical-align:-4px;margin-right:2px}
.charenja-say{flex:none;text-align:center;font-weight:700;font-size:14.5px;line-height:1.35;height:41px;display:grid;place-items:center}
.charenja-say small{font-weight:500;font-size:12.5px;color:var(--mist)}
.charenja-bub{position:absolute;bottom:30%;border-radius:50%;border:3px solid var(--sand);pointer-events:none;animation:charenja-b 1.3s ease-out both}
@keyframes charenja-b{0%{opacity:0;transform:translateY(40px) scale(.5)}30%{opacity:.9}100%{opacity:0;transform:translateY(-260px)}}
.charenja-rk{display:flex;align-items:center;gap:10px;background:#ffffff14;border-radius:12px;padding:4px 12px;min-height:42px;font-weight:700}.charenja-rk.me{background:#ffffff33}
.charenja-rk em{font-style:normal;width:1.2em;font-size:17px}.charenja-rk small{font-size:13px;color:var(--mist)}.charenja-rk u{text-decoration:none;font-size:19px;width:2.4em;text-align:right}
`;
/* 札。段|名前|絵の番号（img/charenja/）|力|枚数|効果。効果の文は自作で、FX から作る */
const FX={
 // めくった時に決まる力（守っている間も続く）
 p1:v=>`めくった時、控えに力1の札があれば ${sg(v)}`,p3:v=>`めくった時、控えの力3の札1枚ごとに ${sg(v)}`,noC:v=>`めくった時、控えに「都市」の札がなければ ${sg(v)}`,
 has:(v,c)=>`めくった時、控えに「${c.set}」の札があれば ${sg(v)}`,per:(v,c)=>`めくった時、控えの「${c.set}」の札1枚ごとに ${sg(v)}`,kinds:v=>`めくった時、控えにある仲間の種類1つごとに ${sg(v)}`,
 empty:v=>`めくった時、控えの空き1枠ごとに ${sg(v)}`,low:v=>`めくった時、山の残りが1枚以下なら ${sg(v)}`,
 // 攻め・守りの間だけの力
 at:v=>`攻めの間 ${sg(v)}`,foeT:v=>`攻めの間、相手の勝ち星1つごとに ${sg(v)}`,df:v=>`守っている間 ${sg(v)}`,dfE:v=>`守っている間、控えの空き1枠ごとに ${sg(v)}`,
 // 控えにある間
 aFam:(v,c)=>`控えにある間、「${c.set}」の札 ${sg(v)}`,aCity:v=>`控えにある間、「都市」の札 ${sg(v)}`,aFamA:(v,c)=>`控えにある間、攻める「${c.set}」の札 ${sg(v)}`,a2:v=>`控えにある間、力2の札 ${sg(v)}`,a1A:v=>`控えにある間、攻める力1の札 ${sg(v)}`,aA:v=>`控えにある間、攻める札 ${sg(v)}`,aD:v=>`控えにある間、守る札 ${sg(v)}`,
 // めくった時の出来事
 look2:()=>'めくると、山の上2枚を見て1枚を上、1枚を底へ',sort3:()=>'めくると、山の上3枚を好きな順に並べる',sink:()=>'めくると、山から1枚えらんで底へ',out:v=>`めくると、控えを${v}枚まで使い終わりへ`,out3:()=>'めくると、控えの力3以下を1枚、使い終わりへ',
 star:()=>'めくると、控えの新入りを2枚まで山の上へ',back2:()=>'めくると、控えの力2の札を1枚、山の上へ',backB:()=>'めくると、控えの強さBの札を1枚、山の上へ',ghost:()=>'めくると、相手の山の一番上を使い終わりへ',siren:()=>'めくると、相手の控えを1枚、使い終わりへできる',
 ufo:()=>'めくると、強さAの札を2枚もらい、山の底へ',vil:()=>'めくると、強さAの札を1枚もらい、山の上へ',holo:()=>'めくると、相手は強さBの札を1枚もらい、山の上へ',sub:()=>'めくると、自分の山の一番下を使い終わりへ',
 fanL:v=>`めくった時、山の残りが1枚以下なら おまけ ${sg(v)}点`,fanT:v=>`めくった時、自分の勝ち星が3つ以下なら おまけ ${sg(v)}点`,
 // 旗を取った時・奪われた時
 fan:v=>`旗を取ると、おまけ ${sg(v)}点`,cow:()=>'旗を取ると、相手の山の一番上を相手の控えへ',
 pod:()=>'旗を奪われると、この札とお別れし、強さBの札を1枚もらう（使い終わりへ）',seer:()=>'旗を奪われると、山から1枚えらんで一番上へ',nextA:v=>`旗を奪われると、次にめくる札は攻めの間 ${sg(v)}`,pilot:()=>'旗を奪われると、山の上2枚を見て1枚を上、1枚を底へ',prince:()=>'旗を奪われると、控えに行かず使い終わりへ',
 // もらう時
 shape:()=>'もらう時、デッキの札1枚と別れると、もう1枚もらえる',geek:()=>'もらう時、デッキの「宇宙」の札2枚と別れると、もう1枚もらえる',clone:v=>`もらう時、おまけ ${sg(v)}点`};
const sg=v=>(v<0?'−':'+')+Math.abs(v);
const SETS={
都市:['#8b7a92',`S|新入り|1|1|3|
S|タレント|2|2|1|
S|犬|3|3|1|
S|チャンピオン|4|4|1|
A|レポーター|6|2|4|look2
A|タレント|2|2|3|
B|マスコット|5|2|4|kinds1
B|犬|3|3|3|
C|遠征バス|7|6|4|fanT2
C|チャンピオン|4|4|2|`],
城:['#5a4391',`A|道化|8|1|4|p13
A|馬小屋小僧|9|2|4|p31
A|隠者|14|2|4|noC2
A|豚|10|3|3|
B|騎士|11|3|4|foeT1
B|鍛冶屋|12|3|4|aCity1
B|ソーサラー|15|4|4|out3
B|馬|16|5|3|
C|吟遊詩人|17|4|4|aA1
C|王子|13|5|4|prince
C|ドラゴン|18|7|2|`],
遊園地:['#a87a2e',`A|ピエロ|19|1|4|fan2
A|曲芸師|26|2|4|sort3
A|売り子|20|2|4|aFam1
A|ポニー|21|3|3|
B|パントマイマー|27|1|4|empty1
B|預言者|22|4|4|seer
B|花火師|28|4|4|fanL2
B|ゴムのアヒルちゃん|23|5|3|
C|手品師|29|5|4|dfE1
C|バンパーカー|24|6|4|sort3
C|テディベア|25|7|2|`],
お化け屋敷:['#3b5b93',`A|執事|30|1|4|out2
A|ガイコツ|32|2|8|df1
A|蜘蛛|33|3|3|
B|幽霊|34|1|4|ghost
B|ティーンエイジャー|35|2|4|per1
B|ネクロマンサー|31|3|4|back2
B|コウモリ|36|5|3|
C|吸血鬼|38|4|4|backB
C|掃除機|37|5|4|out2
C|人狼|39|7|2|`],
映画スタジオ:['#b34f68',`A|メイクさん|44|1|4|a1A2
A|ギャング|45|2|4|at2
A|映画スター|46|2|4|star
A|猫|47|3|3|
B|カウボーイ|48|3|4|cow
B|コミックのキャラ|40|4|4|nextA2
B|監督|41|4|4|aFamA1
B|ライオン|49|5|3|
C|ヒロイン|42|5|4|fan3
C|ティラノサウルス|50|7|2|
C|ヴィラン|43|10|4|vil`],
難破船:['#3f7a7c',`A|人魚|51|1|4|has3
A|船乗り|52|2|4|sink
A|お宝|53|2|4|df2
A|オウム|54|3|3|
B|コック|55|2|4|aD1
B|ライフガード|56|4|4|low2
B|水先案内人|57|4|4|pilot
B|サメ|58|5|3|
C|セイレーン|59|6|4|siren
C|クラーケン|60|7|2|
C|潜水艦|61|9|4|sub`],
宇宙:['#3f7f9b',`A|救出ポッド|62|1|4|pod
A|シェイプシフター|64|2|4|shape
A|人工知能|63|2|3|a21
A|牛|65|3|3|
B|楽隊|66|3|4|aFam1
B|UFO|67|3|4|ufo
B|クローン|68|4|5|clone1
B|エイリアン|69|5|3|
C|ホログラム|70|4|4|holo
C|SFオタク|71|6|4|geek
C|スライム|72|7|2|`]};
/* C[鍵]。初期札は鍵の頭に「初」を付けて山の札と区別し、控えでは同じ名前 n として1枠に重なる */
const C={},FK=Object.keys(FX).sort((a,b)=>b.length-a.length);
for(const s in SETS)SETS[s][1].split('\n').forEach((l,i)=>{const [lv,n,ic,p,q,f]=l.split('|'),st=lv=='S',fx=f&&FK.find(k=>f.startsWith(k)&&/^\d?$/.test(f.slice(k.length)))||'';
 C[st?'初'+n:n]={n,ic:ic.padStart(2,'0'),lv:st?'0':lv,set:s,p:+p,q:st?0:+q,s:st?+q:0,fx,v:+(f.slice(fx.length)||1),col:SETS[s][0],sh:i}});
/* 同じ仲間でも少しずつ違う色にする。同じ名前は同じ色 */
for(const k in C)if(C[k].sh){const c=C[k];if(C['初'+k]){c.sh=C['初'+k].sh}const h=SETS[c.set][0],m=[.86,1.12,1,1.22,.78,1.05][c.sh%6];c.col='#'+[1,3,5].map((j,i)=>Math.max(30,Math.min(190,Math.round(parseInt(h.substr(j,2),16)*m+(c.sh%3-1)*(i-1)*14))).toString(16).padStart(2,'0')).join('')}
const setText=k=>{const c=C[k];c.t=c.fx?FX[c.fx](c.v,c):'効果なし'};for(const k in C)setText(k);
const START=Object.keys(C).flatMap(k=>Array(C[k].s).fill(k));
/* 回ごとの選べる山と枚数。勝ち点は回ごとに4枚（2〜10点） */
const PLAN=[[['A',2]],[['A',2]],[['A',2],['B',1]],[['B',2]],[['B',2],['C',1]],[['B',2],['C',1]],[['C',2]]];
const TRO=[[2,2,2,3],[2,2,3,3],[3,3,4,4],[5,5,6,6],[6,6,6,7],[7,7,7,8],[9,9,10,10]],FANS=40,LEAD=11;
/* U：CPUの考えと飾りの乱数（ctx.u）。進行の乱数は引数 g で渡す（全員の端末で同じになる ctx の rnd・shuffle） */
let U=null;const R=n=>U.rnd(n);
/* ---- 試合 ---- ex=使い終わり / lost=別れた札（試合の後もデッキから消える）/ gain=もらった札（試合の後もデッキに残る）/ src=山から順にもらう札 */
const mk=k=>({k,up:0,fix:0,v:0});
const newMatch=(a,b,first,ta=0,tb=0,bank=FANS,g=U,src=null)=>({s:[a,b].map((d,i)=>({deck:g.shuffle(d).map(mk),bench:[],ex:[],lost:[],gain:[],tr:i?tb:ta,fan:0})),hold:first??g.rnd(2),stack:[],atk:[],sum:0,win:null,flips:0,bank,src,use:{A:0,B:0}});
const FLAT={A:[],B:[]};for(const k in C)if(FLAT[C[k].lv])for(let i=0;i<C[k].q;i++)FLAT[C[k].lv].push(k);
const fromPile=(S,l)=>{if(!S.src)return FLAT[l][R(FLAT[l].length)];const k=S.src[l][S.use[l]];if(k)S.use[l]++;return k};
const cards=A=>A.bench.flatMap(b=>b.c);
/* 控えの札がくれる力 */
function aura(A,k,d){let n=0;const o=C[k];for(const b of A.bench)for(const x of b.c){const f=C[x.k],v=f.v;switch(f.fx){case'aFam':if(o.set==f.set)n+=v;break;case'aCity':if(o.set=='都市')n+=v;break;case'aFamA':if(!d&&o.set==f.set)n+=v;break;case'a2':if(o.p==2)n+=v;break;case'a1A':if(!d&&o.p==1)n+=v;break;case'aA':if(!d)n+=v;break;case'aD':if(d)n+=v}}return n}
const isAura=k=>/^a(Fam|City|2|1A|A|D)/.test(C[k].fx);
const pow=(S,s,c,d)=>{const o=C[c.k],A=S.s[s];return Math.max(0,o.p+c.fix+(d?0:c.up)+aura(A,c.k,d)+(o.fx=='at'&&!d?o.v:o.fx=='foeT'&&!d?o.v*S.s[1-s].tr:o.fx=='df'&&d?o.v:o.fx=='dfE'&&d?o.v*(6-A.bench.length):0))};
const defPow=S=>S.stack.length?pow(S,S.hold,S.stack[S.stack.length-1],true):0;
/* めくった時に決まる力 */
function fixed(A,c){const o=C[c.k],v=o.v,b=cards(A);switch(o.fx){case'p1':return b.some(x=>C[x.k].p==1)?v:0;case'p3':return v*b.filter(x=>C[x.k].p==3).length;case'noC':return b.some(x=>C[x.k].set=='都市')?0:v;case'has':return b.some(x=>C[x.k].set==o.set)?v:0;case'per':return v*b.filter(x=>C[x.k].set==o.set).length;case'kinds':return v*new Set(b.map(x=>C[x.k].set)).size;case'empty':return v*(6-A.bench.length);case'low':return A.deck.length<=1?v:0}return 0}
const clean=c=>{c.up=0;c.fix=0;return c};
const pull=(A,f,best)=>{let m=null,b0=null;for(const b of A.bench)for(const x of b.c)if(f(x,b)&&(!m||best(x,b,m,b0))){m=x;b0=b}if(!m)return null;b0.c.splice(b0.c.indexOf(m),1);if(!b0.c.length)A.bench.splice(A.bench.indexOf(b0),1);return clean(m)};
const worth=(x,b)=>(isAura(x.k)?30:0)+b.c.length*3+C[x.k].p/10,less1=(x,b,m,n)=>worth(x,b)<worth(m,n),strong=(x,b,m)=>C[x.k].p>C[m.k].p;
/* 控えへ置く。入る枠がなければ false */
const seat=(A,c)=>{let b=A.bench.find(x=>C[x.k].n==C[c.k].n);if(!b){if(A.bench.length>=6)return false;A.bench.push(b={k:c.k,c:[]})}b.c.push(clean(c));return true};
const addFan=(S,s,n)=>{n=Math.min(n,S.bank);S.bank-=n;S.s[s].fan+=n;return n};
const val=c=>C[c.k].p+c.up/2,two=A=>{if(A.deck.length<2)return false;const [a,b]=A.deck.splice(0,2),hi=val(b)>val(a)?b:a;A.deck.unshift(hi);A.deck.push(hi==a?b:a);return true};
/* めくった時の出来事。えらぶ所は自動（強い札を上、いらない札を外す） */
function reveal(S,s,c,no){const A=S.s[s],D=S.s[1-s],o=C[c.k],v=o.v;c.fix=fixed(A,c);switch(o.fx){
 case'look2':if(two(A))no.push('強い方を山の上に残した');break;
 case'sort3':if(A.deck.length>1){A.deck.unshift(...A.deck.splice(0,3).sort((a,b)=>val(b)-val(a)));no.push('山の上を強い順にした')}break;
 case'sink':if(A.deck.length>1){let i=0;A.deck.forEach((x,j)=>{if(val(x)<val(A.deck[i]))i=j});const x=A.deck.splice(i,1)[0];A.deck.push(x);no.push(C[x.k].n+'を底へ')}break;
 case'out':case'out3':{const h=o.fx=='out3',n=h?1:v;let i=0;for(;i<n&&A.bench.length>=3;i++){const x=pull(A,x=>!isAura(x.k)&&(!h||C[x.k].p<=3),less1);if(!x)break;A.ex.push(x)}if(i)no.push(`控えを${i}枚、使い終わりへ`);break}
 case'star':{let i=0;for(;i<2;i++){const x=pull(A,x=>C[x.k].n=='新入り',less1);if(!x)break;A.deck.unshift(x)}if(i)no.push(`新入り${i}枚を山の上へ`);break}
 case'back2':case'backB':{const x=pull(A,x=>o.fx=='back2'?C[x.k].p==2:C[x.k].lv=='B',(x,b,m,n)=>isAura(x.k)!=isAura(m.k)?!isAura(x.k):strong(x,b,m));if(x){A.deck.unshift(x);no.push(C[x.k].n+'を山の上へ')}break}
 case'ghost':{const x=D.deck.shift();if(x){D.ex.push(clean(x));no.push(`相手の${C[x.k].n}を使い終わりへ`)}break}
 case'siren':{const x=pull(D,x=>isAura(x.k),strong);if(x){D.ex.push(x);no.push(`相手の控えの${C[x.k].n}を外した`)}break}
 case'ufo':{let i=0;for(;i<2;i++){const k=fromPile(S,'A');if(!k)break;A.gain.push(k);A.deck.push(mk(k))}if(i)no.push(`強さAを${i}枚もらった`);break}
 case'vil':{const k=fromPile(S,'A');if(k){A.gain.push(k);A.deck.unshift(mk(k));no.push(C[k].n+'をもらった')}break}
 case'holo':{const k=fromPile(S,'B');if(k){D.gain.push(k);D.deck.unshift(mk(k));no.push(`相手は${C[k].n}をもらった`)}break}
 case'sub':{const x=A.deck.pop();if(x){A.ex.push(clean(x));no.push(C[x.k].n+'を使い終わりへ')}break}
 case'fanL':if(A.deck.length<=1&&addFan(S,s,v))no.push(`おまけ +${v}点`);break;
 case'fanT':if(A.tr<=3&&addFan(S,s,v))no.push(`おまけ +${v}点`)}}
const tally=S=>{const a=1-S.hold;S.sum=0;for(const c of S.atk){c.v=pow(S,a,c,false);S.sum+=c.v}};
/* 1手進める。返り値は起きたこと */
function step(S){
 if(S.win!=null)return{t:'end'};
 if(!S.stack.length){const s=S.hold,c=S.s[s].deck.shift(),no=[];if(!c){S.win=1-s;return{t:'end',s:1-s,why:'out'}}S.stack=[c];reveal(S,s,c,no);c.up=0;return{t:'open',s,c,no}}
 const h=S.hold,a=1-h,A=S.s[a],D=S.s[h];
 if(S.atk.length&&S.sum>=defPow(S)){
  const old=S.stack,top=old[old.length-1],no=[],tc=C[top.k],n=S.atk[S.atk.length-1],nc=C[n.k];
  S.stack=S.atk;S.atk=[];S.sum=0;S.hold=a;S.stack.forEach(c=>c.up=0);
  /* 奪われた側：旗の札の効果 → 札を控えへ。入る枠がなければその場で負け */
  if(tc.fx=='pod'){D.lost.push(top.k);const k=fromPile(S,'B');if(k){D.gain.push(k);D.ex.push(mk(k))}no.push(`${tc.n}と別れ${k?`、${C[k].n}をもらった`:'た'}`)}
  if(tc.fx=='prince'){D.ex.push(clean(top));no.push(tc.n+'は使い終わりへ')}
  if(tc.fx=='seer'&&D.deck.length>1){let i=0;D.deck.forEach((x,j)=>{if(val(x)>val(D.deck[i]))i=j});const x=D.deck.splice(i,1)[0];D.deck.unshift(x);no.push(C[x.k].n+'を山の上へ')}
  if(tc.fx=='nextA'&&D.deck.length){D.deck[0].up+=tc.v;no.push(`次の札が ${sg(tc.v)}`)}
  if(tc.fx=='pilot'&&two(D))no.push('強い方を山の上に残した');
  for(let i=0;i<old.length;i++){const c=old[i];if(c==top&&(tc.fx=='pod'||tc.fx=='prince'))continue;if(!seat(D,c)){S.win=a;S.over=old.slice(i).filter(c=>c!=top||tc.fx!='pod'&&tc.fx!='prince');return{t:'end',s:a,why:'full',c:n}}}
  /* 奪った側：旗を取った札の効果 */
  if(nc.fx=='fan'&&addFan(S,a,nc.v))no.push(`おまけ +${nc.v}点`);
  if(nc.fx=='cow'&&D.deck.length){const x=D.deck.shift();if(!seat(D,x)){S.win=a;S.over=[x];return{t:'end',s:a,why:'full',c:n}}no.push(`相手の${C[x.k].n}が控えへ`)}
  return{t:'take',s:a,c:n,no}}
 if(!A.deck.length){S.win=h;return{t:'end',s:h,why:'out'}}
 const c=A.deck.shift(),no=[];S.flips++;S.atk.push(c);reveal(S,a,c,no);tally(S);return{t:'flip',s:a,c,no}}
const run=(S,see)=>{while(S.win==null){const e=step(S);if(see)see(S,e)}return S};
const sim=(a,b,f)=>run(newMatch(a,b,f)).win;
/* ---- 共有の山。都市＋残り6つの仲間から5つ＝220枚。取らない札・外した札は捨て場へ、足りなくなったら混ぜて山の下へ ---- */
const pools=(g=U)=>{const sets=['都市',...g.shuffle(Object.keys(SETS).slice(1)).slice(0,5)],P={sets,bank:FANS,pile:{},dis:{A:[],B:[],C:[]},flat:{A:[],B:[],C:[]},box:[]};
 for(const k in C)if(sets.includes(C[k].set))for(let i=0;i<C[k].q;i++)P.flat[C[k].lv].push(k);for(const l in P.flat)P.pile[l]=g.shuffle(P.flat[l]);return P};
const deal=(P,l,n=5,g=U)=>{if(P.pile[l].length<n){P.pile[l].push(...g.shuffle(P.dis[l]));P.dis[l]=[]}return P.pile[l].splice(0,n)};
/* 全員が同時に選べるように、席順で1枚ずつ、先に5枚、次に引き直し用の5枚を配っておく。used しなかった引き直し用は山の上へ戻す */
const dealAll=(P,ls,g=U)=>{const o=ls.map(()=>[]),pre=ls.map(()=>[]);for(const l of ['A','B','C']){const w=ls.flatMap((x,i)=>x==l?[i]:[]);if(w.length)for(const z of [o,pre])deal(P,l,5*w.length,g).forEach((k,i)=>z[w[i%w.length]].push(k))}return{o,pre}};
/* 引き直し。keep=手元に残す1枚（なければ-1）。山が足りない分は、いま捨てた札から */
const redraw=(o,pre,keep)=>{const got=o.filter((_,i)=>i==keep),rest=o.filter((_,i)=>i!=keep),used=Math.min(rest.length,pre.length);return{got,used,cur:[...pre.slice(0,used),...rest.slice(0,rest.length-used)]}};
/* 選んだ結果を札の山と手札に反映する。おかしな値は、どの端末でも同じ安全な手に直す。返り値は使わなかった引き直し用の札 */
const has=(a,b)=>{const x=a.slice();return b.every(k=>{const i=x.indexOf(k);if(i<0)return false;x.splice(i,1);return true})};
function cutTo(P,p,all,d){d=Array.isArray(d)&&d.length&&has(all,d)?d:all;toss(P,less(all,d));p.deck=d.slice()}
/* もう1枚もらえる札（シェイプシフター・SFオタク）の支払い。xs=[{by:札,cut:[別れる札]}]。払えない物は無かったことにする */
const need=k=>C[k].fx=='shape'?1:C[k].fx=='geek'?2:0;
function pay(deck,got,xs){let d=deck.slice(),n=0;const cut=[],left=got.slice();for(const x of Array.isArray(xs)?xs:[]){const i=x?left.indexOf(x.by):-1;if(i<0||!need(x.by)||!Array.isArray(x.cut)||x.cut.length!=need(x.by)||!has(d,x.cut)||C[x.by].fx=='geek'&&x.cut.some(k=>C[k].set!='宇宙'))continue;left.splice(i,1);d=less(d,x.cut);cut.push(...x.cut);n++}return{d,n,cut}}
function take(P,p,cap,o,pre,v){v=v&&typeof v=='object'?v:{};const re=!!v.re&&pre.length>0,z=re?redraw(o,pre,cap==2&&o[v.keep]?v.keep:-1):{got:[],used:0,cur:o};
 let pk=[...new Set(Array.isArray(v.pick)?v.pick:[])].filter(i=>z.cur[i]);const e=pay(p.deck,[...z.got,...pk.map(i=>z.cur[i])],v.xs);pk=pk.slice(0,cap+e.n-z.got.length);if(!pk.length&&!z.got.length)pk=[0];
 const got=[...z.got,...pk.map(i=>z.cur[i])];toss(P,less([...o,...pre.slice(0,z.used)],got));toss(P,e.cut);
 for(const k of got)if(C[k].fx=='clone'){const f=Math.min(C[k].v,P.bank);P.bank-=f;p.fan=(p.fan||0)+f}
 cutTo(P,p,[...e.d,...got],v.deck);return pre.slice(z.used)}
/* 試合の用意。もらう札は、いまの山の上から順に使う */
function arm(P,a,b,first,g){for(const l of ['A','B'])if(P.pile[l].length<40){P.pile[l].push(...g.shuffle(P.dis[l]));P.dis[l]=[]}return newMatch(a.deck,b.deck,first,a.tro.length,b.tro.length,P.bank,g,{A:P.pile.A.slice(0,40),B:P.pile.B.slice(0,40)})}
/* 試合の後。もらった札はデッキに残り、別れた札は捨て場へ */
function done(P,S,a,b){P.bank=S.bank;for(const l of ['A','B'])P.pile[l].splice(0,S.use[l]);[a,b].forEach((p,i)=>{const x=S.s[i];p.fan+=x.fan;p.deck=less([...p.deck,...x.gain],x.lost);toss(P,x.lost)})}
const toss=(P,ks)=>ks.forEach(k=>C[k].lv=='0'?P.box.push(k):P.dis[C[k].lv].push(k));
const less=(a,b)=>{const x=a.slice();b.forEach(k=>x.splice(x.indexOf(k),1));return x}; // a から b を引いた残り
/* ---- CPUの頭：自分の札だけを見て、ありそうな相手と頭の中で試す ---- */
const names=d=>new Set(d.map(k=>C[k].n)).size;
function typical(P,r){let d=U.shuffle(START).slice(0,Math.max(0,5-r));for(let i=0;i<=r;i++){const [l,n]=PLAN[i][R(PLAN[i].length)];for(let j=0;j<n;j++)d.push(P.flat[l][R(P.flat[l].length)])}
 while(names(d)>8)d.splice(d.indexOf(d.reduce((m,k)=>C[k].p<C[m].p?k:m)),1);return d}
/* 勝率＋おまけの点の値打ち（この先の勝ち星の平均点で割る） */
const rate=(d,refs,n,r=3,tr=0)=>{let w=0;const z=[5.5,6,6.7,7.3,8,8.5,9.5][Math.min(r,6)];for(let i=0;i<n;i++){const S=run(newMatch(d,refs[i%refs.length],i&1,tr,r-tr>0?r>>1:0));w+=(S.win==0)+(S.s[0].fan-S.s[1].fan*.3)/z}return w/n};
function prunes(d){const out=[d];let x=d.slice();for(let i=0;i<6&&names(x)>3;i++){const c={};x.forEach(k=>c[k]=(c[k]||0)+1);
 const v=k=>C[k].p+c[k]*1.5+(C[k].lv=='0'?-3:0)+(isAura(k)?2:0)+(C[k].fx?1:0);const m=x.reduce((a,b)=>v(b)<v(a)?b:a);x=x.filter(k=>k!=m);out.push(x)}return out}
const bestCut=(d,refs,n,r,tr)=>{let b=null;prunes(d).forEach(p=>{const v=rate(p,refs,n,r,tr);if(!b||v>b.r)b={deck:p,r:v}});return b};
function think(refs,deck,offer,cap,r,q=1,tr=0){const c=[],add=i=>{const d=[...deck,...i.map(j=>offer[j])],p=prunes(d).find(x=>names(x)<=7)||d;c.push({i,d,r:rate(p,refs,Math.ceil(24*q),r,tr)})};
 const luck=x=>x.i.reduce((a,i)=>a+(need(offer[i])==1?.05:0),0);
 for(let i=0;i<offer.length;i++)if(cap==1)add([i]);else for(let j=i+1;j<offer.length;j++)add([i,j]);
 c.forEach(x=>x.r+=luck(x));c.sort((a,b)=>b.r-a.r);let best=null;c.slice(0,3).forEach(x=>{const b=bestCut(x.d,refs,Math.ceil(36*q),r,tr);if(!best||b.r>best.r)best={i:x.i,...b}});
 const s=offer.map((_,i)=>{const z=c.filter(x=>x.i.includes(i));return z.reduce((a,x)=>a+x.r,0)/z.length});best.one=s.indexOf(Math.max(...s));return best}
/* 強さ：3つよい=よく試す。2ふつう=少しだけ試す。1よわい=数字の大きさと好みで選び、札をあまり外さない */
const Q={2:.5,3:1.5};
function cpuPlan(P,deck,r,lv,tr=0){const n=PLAN[r].length;if(n<2)return 0;if(lv<2)return R(n);const q=Q[lv],refs=Array.from({length:12},()=>typical(P,r));let op=0,m=-1;
 PLAN[r].forEach((o,i)=>{let t=0;const f=P.flat[o[0]];for(let h=0;h<4;h++){let b=0;for(let j=0;j<3;j++){const d=[...deck,...Array.from({length:o[1]},()=>f[R(f.length)])],p=prunes(d).find(x=>names(x)<=7)||d;b=Math.max(b,rate(p,refs,Math.ceil(16*q),r,tr))}t+=b}if(t>m){m=t;op=i}});return op}
/* 自分に配られた5枚を見て決める。引き直し用の札は、引き直すと決めてから見る。返り値 {re,keep,pick,deck} */
function cpuPick(P,deck,r,cap,o,pre,lv,tr=0){
 if(lv==1){const pick=o.map((k,i)=>[C[k].p+U.random()*9,i]).sort((a,b)=>b[0]-a[0]).slice(0,cap).map(x=>x[1]);let d=[...deck,...pick.map(i=>o[i])];while(names(d)>9){const m=d.reduce((m,k)=>C[k].p<C[m].p?k:m);d=d.filter(k=>k!=m)}return{re:0,keep:-1,pick,deck:d}}
 const q=Q[lv],refs=Array.from({length:12},()=>typical(P,r));let b=think(refs,deck,o,cap,r,q,tr),re=0,keep=-1,got=[],cur=o;
 if(b.r<.5&&pre.length){re=1;if(cap==2)keep=b.one;({got,cur}=redraw(o,pre,keep));b=think(refs,[...deck,...got],cur,cap-got.length,r,q,tr)} // 引き直しは1回だけ。2枚もらえる回は1枚を手元に残せる
 const pick=b.i.slice(),xs=[];let d=deck.slice();for(let i=0;i<pick.length;i++){const k=cur[pick[i]],n=need(k);if(!n)continue;const w=d.filter(x=>n==1||C[x].set=='宇宙').sort((x,y)=>C[x].p-C[y].p||(C[x].lv=='0'?-1:1)).slice(0,n),rest=cur.map((_,j)=>j).filter(j=>!pick.includes(j)).sort((x,y)=>C[cur[y]].p-C[cur[x]].p);
  if(w.length==n&&rest.length&&w.every(x=>C[x].p<=2+(n==2))){xs.push({by:k,cut:w});d=less(d,w);pick.push(rest[0])}}
 return xs.length?{re,keep,pick,xs,deck:bestCut([...d,...got,...pick.map(i=>cur[i])],refs,Math.ceil(36*q),r,tr).deck}:{re,keep,pick:b.i,deck:b.deck}}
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
_t:{C,SETS,START,PLAN,TRO,FANS,setText,newMatch,step,run,sim,typical,think,cpuTurn,cpuPlan,cpuPick,dealAll,take,pay,arm,done,cards,seat,pow,mk,use:g=>U=g,pools,deal,toss,less,pairs,pts,lastT,rankOf,starter,defPow,rate,prunes,bestCut},
async start(ctx){
U=ctx.u;const {root,el,plHTML,sfx}=ctx,n=ctx.n,ps=ctx.players().map(p=>({...p,deck:START.slice(),tro:[],fan:0})),me=ps[ctx.me],P=pools(ctx),TR=TRO.map(ctx.shuffle),open=n==2;
const quick=()=>ctx.auto||ctx.ff; // 試験中と、開き直して追いつく間は、見せる所を飛ばす
const probe=(k,d)=>ctx.probe&&ctx.probe(k,d);ctx.debug={P,ps,TR,get bank(){return P.bank}};
root.innerHTML=`<style id="css-charenja">${CSS}</style>`;const box=el('<div style="flex:1;min-height:0;display:flex;flex-direction:column;position:relative"></div>');root.append(box);
const until=f=>new Promise(f),nm=k=>C[k].n,face=k=>`<img src="img/charenja/${C[k].ic}.webp?v=12300230" alt="" draggable="false">`;
const item=(k,cls='',extra='')=>`<button class="charenja-it ${cls}" data-k="${k}">${face(k)}<span><b>${nm(k)}${extra}</b><small>${C[k].t}</small><q style="--c:${SETS[C[k].set][0]}">${C[k].set}</q></span><em>${C[k].p}</em></button>`;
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
async function draft(r,foe,l,cap,o,pre){let re=0,keep=-1,sel=[],got=[],xs=[];const canPay=ks=>{let d=me.deck.slice(),n=0;for(const k of ks){const q=need(k),w=d.filter(x=>q==1||C[x].set=='宇宙').slice(0,q);if(q&&w.length==q){d=less(d,w);n++}}return n},lim=()=>cap+canPay([...got,...sel.map(i=>o[i])])-got.length;
 await until(done=>{const draw=()=>{box.innerHTML=head(r,foe)+`<div class="charenja-lead"></div><div class="charenja-list">${got.map(k=>item(k,'on got')).join('')}${o.map((k,i)=>item(k).replace('data-k',`data-i="${i}" data-k`)).join('')}</div>
 <div class="charenja-foot row"><button class="btn sub" data-re></button><button class="btn" data-ok></button></div>`;
  const bs=[...box.querySelectorAll('[data-i]')],A=box.querySelector('[data-re]'),B=box.querySelector('[data-ok]');
  const upd=()=>{const t=got.length+sel.length;bs.forEach(x=>{x.classList.toggle('on',sel.includes(+x.dataset.i));x.setAttribute('aria-pressed',sel.includes(+x.dataset.i))});
   box.querySelector('.charenja-lead').innerHTML=`${lim()+got.length>cap?`さらに${lim()+got.length-cap}枚もらえます`:cap==1?'もらう札を1枚えらぶ':got.length?'もう1枚えらべます':'もらう札を2枚までえらぶ'}<small>${lim()+got.length>cap?'余分にもらう時は、デッキの札と別れます':`強さ${l}の札。右の数字が力`}</small>`;
   A.disabled=re||t>=cap||!pre.length;A.textContent=re?'引き直しずみ':!pre.length?'山に札がありません':sel.length&&t<cap?'1枚残して引き直す':'引き直す';B.disabled=!t;B.textContent=t?t+'枚もらう':'もらう'};
  A.onclick=()=>{sfx('play');re=1;keep=sel.length?sel[0]:-1;({got,cur:o}=redraw(o,pre,keep));sel=[];draw()};
  B.onclick=async()=>{sfx('play');xs=[];const all=[...got,...sel.map(i=>o[i])];let d=me.deck.slice(),over=all.length-cap;
   for(const k of all){if(over<=0)break;const q=need(k),cut=[];if(!q)continue;for(let c=0;c<q;c++){const ch=[...new Set(d.filter(x=>q==1||C[x].set=='宇宙'))].sort((a,b)=>C[a].p-C[b].p);if(!ch.length)break;const v=await ctx.ask(`${C[k].n}の力で別れる札${q>1?`（${c+1}/${q}）`:''}`,[...ch.map(x=>({t:`${C[x].n}　力${C[x].p}`,v:x})),{t:'えらび直す',v:'',sub:true}]);if(!v)return;cut.push(v);d=less(d,[v])}if(cut.length==q){xs.push({by:k,cut});over--}}
   if(over>0)return;done()};
  bs.forEach(b=>b.onclick=()=>{const i=+b.dataset.i;sfx('select');if(sel.includes(i))sel=sel.filter(x=>x!=i);else{sel.push(i);while(sel.length>lim()){const j=sel.findIndex((x,j)=>j<sel.length-1&&!need(o[x]));sel.splice(j<0?0:j,1)}}while(sel.length>lim())sel.pop();upd()});upd()};draw()});
 return{re,keep,pick:sel,xs,deck:await trim(r,foe,[...pay(me.deck,[...got,...sel.map(i=>o[i])],xs).d,...got,...sel.map(i=>o[i])])}}
/* いらない札を外す。残した札を返す */
async function trim(r,foe,deck){
 const cnt={};deck.forEach(k=>cnt[k]=(cnt[k]||0)+1);const keep={...cnt},ks=Object.keys(cnt).sort((a,b)=>C[a].p-C[b].p);
 await until(done=>{box.innerHTML=head(r,foe)+`<div class="charenja-lead">いらない札を押して外す<small data-s></small></div><div class="charenja-list two">${ks.map(k=>item(k)).join('')}</div><div class="charenja-foot row"><button class="btn" data-ok>この札で戦う</button></div>`;
  const upd=()=>{const kinds=new Set(ks.filter(k=>keep[k]).map(k=>C[k].n)).size,t=ks.reduce((s,k)=>s+keep[k],0);box.querySelector('[data-s]').textContent=`${t}枚・${kinds}種類（控えに入るのは6種類まで）`;box.querySelector('[data-ok]').disabled=!t;
   box.querySelectorAll('.charenja-it').forEach(b=>{const k=b.dataset.k;b.classList.toggle('cut',!keep[k]);b.querySelector('b').innerHTML=nm(k)+(cnt[k]>1?` ${keep[k]}/${cnt[k]}`:'')})};
  box.querySelectorAll('.charenja-it').forEach(b=>b.onclick=()=>{const k=b.dataset.k;sfx('select');keep[k]=keep[k]?keep[k]-1:cnt[k];upd()});
  box.querySelector('[data-ok]').onclick=()=>{sfx('play');done()};upd()});
 return ks.flatMap(k=>Array(keep[k]).fill(k))}
/* 試合の用意と、終わったあとのおまけの点 */
const begin=(x,y)=>arm(P,x,y,starter(x,y,ctx),ctx);
const settle=(x,y,S)=>done(P,S,x,y);
/* 終わった試合を、始めの形 S から自分の端末だけで再生する。y が自分なら下、x が自分なら上下を入れ替えて自分を下に */
async function show(S,x,y,title,tv){
 const who=[x,y],at=x.me?[1,0]:[0,1];let fast=false,skip=false,wake=null;
 const side=(i)=>`<div class="charenja-side">${i?'<div class="charenja-bench"></div>':''}<div class="charenja-who">${plHTML(who[at[i]])}<span data-d></span></div>${i?'':'<div class="charenja-bench"></div>'}</div>`;
 box.innerHTML=`<div class="charenja-top" style="justify-content:center;min-height:24px">${title}</div>${side(0)}<div class="charenja-field"><div class="charenja-lane"><div class="charenja-cards"></div><div class="charenja-num"></div></div><div class="charenja-say"></div><div class="charenja-lane charenja-me"><div class="charenja-cards"></div><div class="charenja-num"></div></div></div>${side(1)}<div class="charenja-foot row"><button class="btn sub" data-f>はやく</button><button class="btn sub" data-k>結果まで</button></div>`;
 const q=s=>[...box.querySelectorAll(s)],say=q('.charenja-say')[0],bn=q('.charenja-bench'),ln=q('.charenja-lane'),dk=q('[data-d]');
 const tell=(a,b='')=>say.innerHTML=`<div>${a}${b?`<br><small>${b}</small>`:''}</div>`;
 const paint=(neu)=>{for(const i of [0,1]){const s=S.s[at[i]],d=S.hold==at[i],cs=d?S.stack.slice(-1):S.atk;dk[i].textContent=`山 ${s.deck.length}枚・控え ${s.bench.length}/6`;
  bn[i].innerHTML=Array.from({length:6},(_,j)=>{const b=s.bench[j];return b?`<button class="charenja-slot f" data-k="${b.k}" aria-label="${C[b.k].n}">${face(b.k)}<b>${C[b.k].p}</b>${b.c.length>1?`<u>×${b.c.length}</u>`:''}</button>`:'<span class="charenja-slot"></span>'}).join('');
  ln[i].classList.toggle('def',d&&S.stack.length>0);const w=ln[i].clientWidth-110,h=Math.min(ln[i].clientHeight-12,104)*.75,ov=cs.length>1?Math.min(4,(w-h)/(cs.length-1)-h):0;
  ln[i].children[0].innerHTML=cs.map(c=>`<div class="charenja-c ${C[c.k].n.length>7?'ln':''} ${c==neu?'in':''}" style="--ov:${ov}px"><i>${d?defPow(S):c.v}</i>${face(c.k)}<span>${C[c.k].n}</span></div>`).join('');
  ln[i].children[1].innerHTML=S.stack.length?(d?`${FLAG}守り<b>${defPow(S)}</b>`:`攻め<b>${S.sum}</b>`):''}};
 box.onclick=e=>{const b=e.target.closest('.charenja-slot.f');if(b)tell(nm(b.dataset.k)+' '+C[b.dataset.k].p,C[b.dataset.k].t)};
 q('[data-f]')[0].onclick=e=>{sfx('select');fast=!fast;e.target.textContent=fast?'ふつうの速さ':'はやく'};
 q('[data-k]')[0].onclick=()=>{sfx('select');skip=true;if(wake)wake()};
 const pause=ms=>skip?null:new Promise(r=>{wake=r;ctx.later(r,fast?ms/3:ms)});
 paint();tell('試合開始',`先に旗を持つのは ${who[S.hold].name}`);await pause(900);let e;
 do{e=step(S);if(ctx.dead)return;if(skip&&S.win==null)continue;
  const pn=who[e.s].name,b=e.c&&C[e.c.k];paint(e.t=='take'?null:e.c);
  if(e.t=='open'){sfx('play');tell(`${pn}が旗を持った：${nm(e.c.k)}`,e.no.join('・')||b.t);await pause(1000)}
  else if(e.t=='flip'){sfx('select');tell(`${pn}の攻め：${nm(e.c.k)} 力${e.c.v}`,e.no.join('・')||b.t);await pause(800)}
  else if(e.t=='take'){sfx('turn');tell(`${pn}が旗を奪った！`,e.no.join('・')||'相手の札は控えへ');await pause(850)}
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
