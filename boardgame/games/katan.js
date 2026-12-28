/* カータン：海図にすみかを広げる。規則・CPU・画面を1ファイルに */
(()=>{
const SQ=Math.sqrt(3),U=40,NM=['海藻','サンゴ','貝','砂','真珠'],COL=['#5b8f7c','#c4747c','#9d82bd','#d3b189','#86a5c6'],NONE='#3d3370';
const COST={road:[1,1,0,0,0],house:[1,1,1,1,0],city:[0,0,0,2,3],dev:[0,0,1,1,1]},LAB={road:'道',house:'家',city:'街',dev:'カード'};
const DN={k:'サメ退治',v:'1点',r:'道2本',y:'資源2枚',m:'ひとりじめ'},DT={k:'サメを動かし、となりの人から1枚もらう',v:'持っているだけで1点',r:'道を2本、ただで置く',y:'好きな資源を2枚もらう',m:'資源を1種類えらび、全員の手持ちを全部もらう'};
const sum=a=>a.reduce((x,y)=>x+y,0),pip=n=>n?6-Math.abs(7-n):0;
const WEED='<path d="M34 94Q18 74 34 56T32 14M54 94Q70 72 54 52T58 8M74 94Q86 78 76 62T80 32" fill="none" stroke="currentColor" stroke-width="10" stroke-linecap="round"/>',SAND='<path d="M4 82Q28 30 50 56 70 26 96 82Z"/><circle cx="28" cy="28" r="6"/><circle cx="50" cy="16" r="6"/><circle cx="72" cy="22" r="6"/>';
const inner=r=>[WEED,SEA.P.coral,SEA.P.shell,SAND,SEA.P.pearl][r];
const ri=(r,c)=>`<svg viewBox="0 0 100 100" fill="currentColor" style="color:${c||COL[r]}" aria-hidden="true">${inner(r)}</svg>`;
const sic=(p,x,y,s,c)=>`<g transform="translate(${x-s/2} ${y-s/2}) scale(${s/100})" style="color:${c}" fill="currentColor">${p}</g>`;
const HOUSE='M-9 9V-2L0 -11 9 -2V9Z',CITY='M-13 11V-8L-6 -15 1 -8V-4H13V11Z';
const BI={road:'<svg viewBox="-16 -16 32 32"><path d="M-12 8L12 -8" stroke="currentColor" stroke-width="7" stroke-linecap="round"/></svg>',house:`<svg viewBox="-16 -16 32 32" fill="currentColor"><path d="${HOUSE}"/></svg>`,city:`<svg viewBox="-16 -18 32 32" fill="currentColor"><path d="${CITY}"/></svg>`,dev:'<svg viewBox="-16 -16 32 32"><rect x="-8" y="-12" width="16" height="23" rx="3" fill="currentColor"/></svg>',trade:'<svg viewBox="-16 -16 32 32" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M-11 -5H10L4 -11M11 6H-10L-4 12"/></svg>'};
/* 盤の形（19マス・54の角・72の辺） */
const HX=[],V=[],E=[];
for(let r=-2;r<=2;r++)for(let q=-2;q<=2;q++)if(Math.abs(q+r)<=2)HX.push({x:SQ*(q+r/2)*U,y:1.5*r*U,q,r,v:[],e:[]});
HX.forEach((h,i)=>{for(let k=0;k<6;k++){const a=Math.PI/180*(60*k-90),x=h.x+U*Math.cos(a),y=h.y+U*Math.sin(a);let j=V.findIndex(v=>Math.hypot(v.x-x,v.y-y)<2);if(j<0)j=V.push({x,y,h:[],e:[],n:[]})-1;V[j].h.push(i);h.v.push(j)}
for(let k=0;k<6;k++){const a=h.v[k],b=h.v[(k+1)%6];let j=E.findIndex(e=>e.a==a&&e.b==b||e.a==b&&e.b==a);if(j<0){j=E.push({a,b,h:[],x:(V[a].x+V[b].x)/2,y:(V[a].y+V[b].y)/2})-1;V[a].e.push(j);V[b].e.push(j);V[a].n.push(b);V[b].n.push(a)}E[j].h.push(i);h.e.push(j)}});
HX.forEach(h=>h.n=HX.map((o,i)=>i).filter(i=>{const d=Math.hypot(HX[i].x-h.x,HX[i].y-h.y);return d>1&&d<SQ*U+2}));
// 端末ごとの小数のずれで港の順が変わらないよう、丸めてから角度を出す
const ang=e=>Math.atan2(Math.round(e.y)||0,Math.round(e.x)||0);
const COAST=E.map((e,i)=>i).filter(i=>E[i].h.length==1).sort((a,b)=>ang(E[a])-ang(E[b]));
const other=(e,v)=>E[e].a==v?E[e].b:E[e].a;
const CSS=`
.katan-pls{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:5px;flex:none}
.katan-pls>div{background:#2a2358b0;border-radius:12px;padding:5px 4px 4px 6px;line-height:1.2}.katan-pls>div.on{background:#59418a}
.katan-pls .pl{gap:5px;font-size:13px;line-height:1.2}.katan-pls .pl i{width:26px;height:26px}.katan-pls small{font-size:12px;white-space:nowrap}
.katan-pls p{margin:2px 0 0;font-size:11px;word-spacing:-1px;color:var(--mist);white-space:nowrap}.katan-pls p b{color:var(--gold)}
.katan-msg{flex:none;font-size:15px;line-height:1.3;height:40px;margin:3px 0 0;display:grid;place-items:center;white-space:pre-line}
.katan-bd{flex:1;min-height:0;position:relative}.katan-bd>svg{width:100%;height:100%;display:block;touch-action:manipulation}
.katan-new{animation:katan-drop .3s ease-out both}@keyframes katan-drop{from{opacity:0;transform:translateY(-12px)}}
.katan-glow{animation:katan-gl 1.2s ease-in-out infinite}@keyframes katan-gl{50%{opacity:.45}}
.katan-hit{animation:katan-hi 1.3s both}@keyframes katan-hi{0%,60%{opacity:.5}100%{opacity:0}}
.katan-dice{position:absolute;left:0;top:2px;display:flex;gap:4px}.katan-dice i{width:32px;height:32px;border-radius:8px;background:var(--cream);color:var(--ink);font-style:normal;font-size:19px;line-height:1;display:grid;place-items:center;font-weight:900;animation:katan-drop .25s both}
.katan-hand{display:grid;grid-template-columns:repeat(5,1fr);gap:5px;flex:none}
.katan-chip{display:flex;align-items:center;justify-content:center;gap:4px;min-height:44px;border-radius:12px;color:var(--ink);font-weight:700;font-size:11.5px;line-height:1.1;padding:3px 2px;text-align:center;white-space:nowrap}
.katan-chip svg{width:21px;flex:none}.katan-chip b{font-size:19px;display:block}.katan-chip.z{opacity:.5}
.katan-chip.pick{box-shadow:0 0 0 3px var(--cream)}.katan-chip:disabled{opacity:.35}
.katan-act{display:grid;grid-template-columns:repeat(5,1fr);gap:5px;margin:6px 0;flex:none}
.katan-act button{height:62px;border-radius:12px;background:#ffffff24;font-weight:700;font-size:13px;line-height:1.1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px}
.katan-act button>svg{width:22px;height:20px}.katan-act button:active{background:#ffffff40}.katan-act button.on{background:var(--cream);color:var(--ink)}
.katan-act button.no{opacity:.5}.katan-act button:disabled{opacity:.35}
.katan-act em{display:flex;gap:1px;height:13px}.katan-act em svg{width:12px;height:12px}
.katan-end{display:flex;gap:6px;flex:none}.katan-end .btn{min-height:48px;padding:6px 14px}.katan-end .btn:first-child{flex:1}
.katan-tb{width:100%;border-collapse:collapse;font-size:15px}.katan-tb td{padding:6px 2px;border-bottom:1px solid #ffffff22}.katan-tb svg{width:22px;vertical-align:middle}.katan-tb td:first-child:not([colspan]){white-space:nowrap}@media(max-height:680px){.katan-tb{font-size:13.5px}.katan-tb td{padding:2px 1px}.katan-tb svg{width:19px}}.katan-tb td:last-child{text-align:right;white-space:nowrap}
.katan-step{display:flex;align-items:center;gap:8px;margin:5px 0;font-weight:700}.katan-step svg{width:26px}.katan-step span{flex:1}.katan-step button{width:46px;height:44px;border-radius:12px;background:#ffffff24;font-size:20px;font-weight:900}.katan-step button:disabled{opacity:.3}.katan-step b{width:2.6em;text-align:center}
.katan-step small{display:block;font-size:11.5px;font-weight:500;line-height:1.1;color:var(--mist)}.katan-sc{display:flex;justify-content:flex-end;gap:14px;font-size:12.5px;font-weight:700;color:var(--mist)}.katan-sc+.katan-step b,.katan-step:has(small) b{width:4em;font-size:14px}.katan-step b.out{color:#ffb3ab}.katan-step b.in{color:#a8e6c4}.katan-step:has(small){margin:4px 0;line-height:1.2}
.katan-pls>div.me{box-shadow:inset 0 0 0 2px var(--cream)}.katan-pls>div{position:relative}.katan-pls .hm{position:absolute;left:21px;top:21px;width:17px;height:17px;z-index:1}.katan-pls small{letter-spacing:-.3px}
.katan-deal{flex:none;min-height:122px;margin-top:6px;padding:7px 10px;display:flex;flex-direction:column;justify-content:space-between;gap:5px;animation:fade .2s both}.katan-deal[hidden]{display:none}
.katan-deal>div{display:flex;align-items:center;justify-content:center;gap:5px;flex-wrap:wrap;font-weight:700;font-size:14px;line-height:1.2}.katan-deal .st{gap:4px 12px;font-size:13px}.katan-deal .st i{font-style:normal;color:var(--mist);font-weight:500}.katan-deal .st i.y{color:#a8e6c4;font-weight:700}
.katan-pill{display:inline-flex;align-items:center;gap:2px;border-radius:9px;color:var(--ink);padding:3px 6px;font-weight:900;font-size:15px}.katan-pill svg{width:19px}.katan-deal .row{gap:8px;flex-wrap:nowrap}.katan-deal .row .btn{min-height:46px;padding:4px 6px;font-size:15px;line-height:1.15}
.katan-lb{font-size:14px;margin:10px 0 5px;font-weight:700}
.katan-sheet .katan-chip{flex-direction:column;gap:1px;min-height:56px}.katan-sheet .katan-chip b{display:inline;font-size:16px;margin-left:4px}.katan-sheet .btn{width:100%;margin-top:8px}.katan-sheet .seg{margin-top:7px}
`;
const TABLE=`<table class="katan-tb">${['road','house','city','dev'].map(k=>`<tr><td>${LAB[k]}</td><td>${COST[k].map((n,r)=>n?`${ri(r)}${n}`:'').join(' ')}</td><td>${{road:'',house:'1点',city:'2点',dev:'中身はお楽しみ'}[k]}</td></tr>`).join('')}<tr><td colspan="2">いちばん長い道（5本以上）</td><td>＋2点</td></tr><tr><td colspan="2">サメ退治がいちばん多い（3回以上）</td><td>＋2点</td></tr><tr><td colspan="2">銀行との交換</td><td>同じ物4枚で1枚</td></tr><tr><td colspan="2">「3:1」の港に家がある</td><td>何でも3枚で1枚</td></tr><tr><td colspan="2">資源の印の港に家がある</td><td>その資源2枚で1枚</td></tr></table>`;
SEA.add({id:'katan',name:'カータン',kind:'board',icon:'wave',color:'var(--teal)',people:'1〜4人',min:3,max:4,total:4,
rules:['サイコロの合計と同じ数字のマスから、となりに家がある人が資源をもらう（街なら2枚）。','資源で道・家・街・カードを作る。カードは1つの番に1枚、買った次の番から。','家は自分の道の先に、ほかの家から2本以上はなす。道は相手の家の先へのばせない。','家1点、街2点。5本以上でいちばん長い道と、3回以上でいちばん多いサメ退治は2点ずつ。自分の番に目標へ届けば勝ち。','7が出たら8枚以上の人は半分捨て、サメが動いて1枚うばう。サメのマスは資源なし。','自分の番に資源を交換できる。ほかの全員に話を出し、受けた人と替える。銀行とも替えられ、港に家があると安い。'],
options:[{key:'goal',label:'目標の点',choices:[[8,'8点（短い版）'],[10,'10点（ふつう）']],def:10}],
async start(ctx){
const {rnd,pick,shuffle,el,auto,sfx}=ctx,n=ctx.n,goal=ctx.opts.goal||10,ps=ctx.players(),me=ctx.me;
/* ---- 状態 ---- */
let hex;do{const t=shuffle([0,0,0,0,1,1,1,2,2,2,2,3,3,3,3,4,4,4,-1]),m=shuffle([2,3,3,4,4,5,5,6,6,8,8,9,9,10,10,11,11,12]);hex=t.map(r=>({r,n:r<0?0:m.pop()}))}while(hex.some((h,i)=>(h.n==6||h.n==8)&&HX[i].n.some(j=>hex[j].n==6||hex[j].n==8)));
let rob=hex.findIndex(h=>h.r<0);
const port={},ports=[];{let k=rnd(30);const kinds=shuffle([0,1,2,3,4,5,5,5,5]);[3,3,4,3,3,4,3,3,4].forEach((d,i)=>{const e=COAST[k%30];ports.push({e,t:kinds[i]});port[E[e].a]=port[E[e].b]=kinds[i];k+=d})}
const B=V.map(()=>null),R=E.map(()=>-1),H=ps.map(()=>[0,0,0,0,0]),bank=[19,19,19,19,19],dev=ps.map(()=>({k:0,v:0,r:0,y:0,m:0})),fresh=ps.map(()=>({k:0,v:0,r:0,y:0,m:0})),kn=ps.map(()=>0);
const deck=shuffle([...'kkkkkkkkkkkkkkvvvvvrryymm']);let lr=-1,la=-1,len=ps.map(()=>0),turn=0,cur=0,rolled=false,played=false,over=false,dice=null,lastNew='',hit=[];
/* ---- 規則 ---- */
const cnt=(p,c)=>B.filter(b=>b&&b.p==p&&b.c==c).length,roads=p=>R.filter(x=>x==p).length;
const pub=p=>cnt(p,0)+2*cnt(p,1)+(lr==p?2:0)+(la==p?2:0),pts=p=>pub(p)+dev[p].v+fresh[p].v;
const can=(p,c)=>c.every((x,r)=>H[p][r]>=x),pay=(p,c)=>c.forEach((x,r)=>{H[p][r]-=x;bank[r]+=x});
const gain=(p,r,k=1)=>{k=Math.min(k,bank[r]);H[p][r]+=k;bank[r]-=k;return k};
const open=v=>!B[v]&&V[v].n.every(w=>!B[w]);
const mine=(p,v)=>V[v].e.some(e=>R[e]==p);
const spots=p=>V.map((_,v)=>v).filter(v=>open(v)&&mine(p,v));
const homes=p=>V.map((_,v)=>v).filter(v=>B[v]&&B[v].p==p&&!B[v].c);
const link=(p,v)=>B[v]?B[v].p==p:mine(p,v);
const edges=p=>E.map((_,e)=>e).filter(e=>R[e]<0&&(link(p,E[e].a)||link(p,E[e].b)));
const rate=(p,r)=>{let k=4;for(const v in port)if(B[v]&&B[v].p==p)k=Math.min(k,port[v]==r?2:port[v]==5?3:4);return k};
function longest(p){let best=0;const used=new Set;const go=(v,d)=>{if(d>best)best=d;if(d&&B[v]&&B[v].p!=p)return;for(const e of V[v].e)if(R[e]==p&&!used.has(e)){used.add(e);go(other(e,v),d+1);used.delete(e)}};
const s=new Set;E.forEach((e,i)=>{if(R[i]==p){s.add(e.a);s.add(e.b)}});s.forEach(v=>go(v,0));return best}
function titles(){len=ps.map((_,p)=>longest(p));const m=Math.max(...len);if(lr<0||len[lr]<m||m<5){const w=len.map((x,p)=>x==m?p:-1).filter(p=>p>=0);const o=lr;lr=m>=5&&w.length==1?w[0]:-1;if(lr>=0&&lr!=o)return `${ps[lr].name}が「いちばん長い道」`;if(lr<0&&o>=0)return '「いちばん長い道」は持ち主なしになった'}}
function place(p,k,id){if(k=='road'){R[id]=p;lastNew='e'+id}else{B[id]={p,c:k=='city'?1:0};lastNew='v'+id}return titles()}
// 検査用ののぞき窓（画面には出さない）
ctx.debug={n,goal,ps,HX,V,E,hex,port,ports,B,R,H,bank,dev,fresh,kn,deck,longest,titles,pts,get lr(){return lr},set lr(x){lr=x},get la(){return la},get len(){return len},get rob(){return rob},get cur(){return cur},get turn(){return turn},get rolled(){return rolled},get played(){return played},get dice(){return dice},get over(){return over}};
// 相手全員が持つ枚数。銀行の残りと自分の手札から誰でも数えられる
const outside=(p,r)=>19-bank[r]-H[p][r];
/* ---- CPUの頭（自分の手札と、見えている物だけを使う） ---- */
const u=ctx.u,lvl=p=>ctx.lvOf(p),others=p=>ps.map((_,q)=>q).filter(q=>q!=p),withMan=p=>others(p).some(q=>!ctx.isCpu(q));
const have=(p,r)=>V.reduce((s,v,i)=>s+(B[i]&&B[i].p==p?sum(v.h.map(h=>hex[h].r==r?pip(hex[h].n)*(B[i].c+1):0)):0),0);
function vval(p,v){let s=0;const seen=new Set;V[v].h.forEach(h=>{const x=hex[h];if(x.r<0)return;const old=have(p,x.r);s+=pip(x.n)*(old?1:1.35);if(!old&&!seen.has(x.r))s+=1.2;seen.add(x.r)});if(port[v]!=null)s+=port[v]==5?1.2:.6+have(p,port[v])*.15;return s}
// 次の家の候補まで、あと何本の道がいるか。all=候補を全部（道の並びつき）
function reach(p,far=3){const out=[],at={},q=[];V.forEach((_,v)=>{if(link(p,v)&&!(B[v]&&B[v].p!=p)){at[v]=[];q.push(v)}});
while(q.length){const v=q.shift(),path=at[v],d=path.length;if(d&&open(v))out.push({v,path,d});if(d>=far||(B[v]&&B[v].p!=p))continue;for(const e of V[v].e){if(R[e]>=0)continue;const w=other(e,v);if(!at[w]){at[w]=[...path,e];q.push(w)}}}return out}
function aim(p){let b=null;for(const x of reach(p)){const s=vval(p,x.v)/(x.d+1.3);if(!b||s>b.s)b={s,v:x.v,e:x.path[0],d:x.d}}return b}
function goals(p){const g=[];if(homes(p).length&&cnt(p,1)<4)g.push({k:'city',c:COST.city,w:1.05});
if(cnt(p,0)<5){if(spots(p).length)g.push({k:'house',c:COST.house,w:1.2});else if(roads(p)<15&&aim(p)){g.push({k:'road',c:COST.road,w:.7});g.push({k:'later',c:COST.house,w:.5})}}
if(deck.length)g.push({k:'dev',c:COST.dev,w:.5});return g}
const lack=(h,c)=>c.reduce((s,x,r)=>s+Math.max(0,x-h[r]),0);
const worth=(h,g)=>g.reduce((s,x)=>s+x.w*(1-lack(h,x.c)/sum(x.c))**1.6,0)+.02*Math.min(7,sum(h));
const swap=(h,out,o,inn,i)=>{const x=h.slice();x[out]-=o;x[inn]+=i;return x},minus=(h,o,w)=>h.map((x,r)=>x-o[r]+(w?w[r]:0)),one=(r,k)=>[0,1,2,3,4].map(x=>x==r?k:0);
// 銀行の交換で c を払えるなら、その交換の並びを返す
function viaBank(p,c){const h=H[p].slice(),b=bank.slice(),t=[];for(let r=0;r<5;r++)while(h[r]<c[r]){if(!b[r])return null;let s=-1,m=0;for(let x=0;x<5;x++){const k=h[x]-c[x]-rate(p,x);if(x!=r&&k>=0&&k+5-rate(p,x)>m){m=k+5-rate(p,x);s=x}}if(s<0)return null;h[s]-=rate(p,s);b[s]+=rate(p,s);h[r]++;b[r]--;t.push([s,r])}t.left=minus(h,c);return t}
const victims=(p,h)=>[...new Set(HX[h].v.map(v=>B[v]&&B[v].p).filter(q=>q!=null&&q!==false&&q!=p&&sum(H[q])))];
const best=(a,f)=>{let b=null,s=0;for(const x of a){const y=f(x);if(b==null||y>s){b=x;s=y}}return b};
/* つよい：作る物の候補ごとに「値打ち÷そろうまでの時間」を出し、手札の力（pot）で全部を比べる */
const income=p=>[0,1,2,3,4].map(r=>V.reduce((s,v,i)=>s+(B[i]&&B[i].p==p?sum(v.h.map(h=>hex[h].r==r?pip(hex[h].n)*(B[i].c+1)*(h==rob?.5:1):0)):0),0)*n/36);
function eta(h,c,I){for(let t=0;t<=20;t+=.5){let need=0,sur=0;for(let r=0;r<5;r++){const x=h[r]+I.pr[r]*t-c[r];if(x<0)need-=x;else sur+=t?x/I.rt[r]*.85:Math.floor(x/I.rt[r])}if(need<=sur+1e-9)return t}return 24}
const gainOf=(p,v,own)=>{let s=0;const seen=new Set;V[v].h.forEach(h=>{const x=hex[h];if(x.r<0)return;s+=pip(x.n)*(own[x.r]||seen.has(x.r)?1:1.5)*(x.r>2?1.12:1)+(!own[x.r]&&!seen.has(x.r)?1:0);seen.add(x.r)});return s};
const portOf=(v,own)=>port[v]==null?0:port[v]==5?1.5:.5+own[port[v]]*.35;
function plans(p){const L=[],pt=pts(p),rem=(goal-pt)/goal,own=[0,1,2,3,4].map(r=>have(p,r)),W=x=>pt+x>=goal?4:1,I={pr:income(p),rt:[0,1,2,3,4].map(r=>rate(p,r))};
if(cnt(p,1)<4)for(const v of homes(p))L.push({k:'city',id:v,c:COST.city,val:(1+.17*rem*gainOf(p,v,own))*W(1)});
if(cnt(p,0)<5){for(const v of spots(p))L.push({k:'house',id:v,c:COST.house,val:(1+.2*rem*(gainOf(p,v,own)+portOf(v,own)))*W(1)});
 const foe={};others(p).forEach(q=>{spots(q).forEach(v=>foe[v]=0);reach(q,2).forEach(x=>foe[x.v]=Math.min(foe[x.v]??9,x.d))});
 for(const x of reach(p))if(roads(p)+x.d<=15&&!mine(p,x.v))L.push({k:'road',id:x.path[0],d:x.d,c:COST.house.map((y,r)=>y+COST.road[r]*x.d),val:(1+.2*rem*(gainOf(p,x.v,own)+portOf(x.v,own)))*W(1)*(foe[x.v]==null?1:foe[x.v]<x.d?.45:.8)})}
if(lr!=p&&len[p]>=2&&roads(p)<15){const to=Math.max(5,lr>=0?len[lr]+1:5),left=15-roads(p);let found=null;const walk=(d,first,max)=>{if(found&&found.d<=d)return;if(longest(p)>=to){found={d,first};return}if(d>=max)return;const l=edges(p),s=best2(l,e=>{R[e]=p;const x=longest(p);R[e]=-1;return x},4);for(const e of s){R[e]=p;walk(d+1,first??e,max);R[e]=-1}};
 if(to-len[p]<=3)walk(0,null,Math.min(3,left));if(found&&found.d)L.push({k:'road',id:found.first,d:found.d,c:COST.road.map(x=>x*found.d),val:(lr>=0?2.3:2)*(found.d>1?.8:1)*W(2),long:1})}
if(deck.length){const need=la==p?9:Math.max(3,la>=0?kn[la]+1:3)-kn[p]-dev[p].k-fresh[p].k;L.push({k:'dev',c:COST.dev,val:.2*W(1)+.18+.56*(.25+(la==p?.15:need<=0?.1:1.2/(need+.4)))})}
L.I=I;return L}
const best2=(l,f,k)=>l.map(x=>[f(x),x]).sort((a,b)=>b[0]-a[0]).slice(0,k).map(x=>x[1]);
const pot=(h,L)=>{let a=0,b=0;for(const x of L){const s=x.val/(eta(h,x.c,L.I)+1.1);if(s>a){b=a;a=s}else if(s>b)b=s}const t=sum(h);return a+.3*b+.012*Math.min(7,t)-.02*Math.max(0,t-7)};
// p が o を出し w をほしがる話を、q が受けるか
function accept(q,p,o,w){if(w.some((x,r)=>H[q][r]<x)||pub(p)>=goal-1)return false;const h=minus(H[q],w,o),lv=lvl(q);
if(lv==3){const L=plans(q);return pot(h,L)-pot(H[q],L)>(pub(p)>=goal-2?.3:pub(p)>pub(q)?.06:.025)}
const g=goals(q),d=worth(h,g)-worth(H[q],g);return d>(lv==1?-.01+u.random()*.1:pub(p)>=goal-2?.18:.04)}
function robPick(p){const lv=lvl(p),top=Math.max(...others(p).map(pub));let h=-1,bs=-1e9;
hex.forEach((x,i)=>{if(i==rob)return;let s=u.random()*.5,vic=0;HX[i].v.forEach(v=>{const b=B[v];if(!b)return;const w=pip(x.n)*(b.c+1);if(b.p==p)s-=w*3;else{s+=w*(lv==3?(pub(b.p)==top?1.6:.5+pub(b.p)*.05):1+pub(b.p)*.18);if(sum(H[b.p]))vic=1}});s+=vic*2;if(lv==1)s=s<0?s:u.random()*(3+vic*3);if(s>bs){bs=s;h=i}});
const vs=victims(p,h);return{h,q:best(vs,v=>(lv==1?0:pub(v)*3)+sum(H[v])*.5+u.random())}}
function monoPick(p){const L=lvl(p)==3&&plans(p),g=goals(p),f=h=>L?pot(h,L):worth(h,g),now=f(H[p]);return best([0,1,2,3,4].map(r=>{const t=outside(p,r);return{r,t,d:f(swap(H[p],r,0,r,Math.round(t*(L?.9:1))))-now+t*.03}}),x=>x.d)}
function roadPick(p,l){if(lvl(p)==3){const L=plans(p),x=best(L.filter(x=>x.k=='road'&&l.includes(x.id)),x=>x.val/(x.d+.5));if(x)return x.id}
const a=aim(p);if(a&&l.includes(a.e)&&a.d)return a.e;return best(l,e=>{R[e]=p;const s=longest(p);R[e]=-1;return s+u.random()*.5})}
function plenty(p){const L=lvl(p)==3&&plans(p),g=goals(p),f=h=>L?pot(h,L):worth(h,g);let b=null,s=-9;for(let x=0;x<5;x++)for(let y=x;y<5;y++){if(!bank[x]||!bank[y]||x==y&&bank[x]<2)continue;const v=f(minus(H[p],[0,0,0,0,0],one(x,1).map((k,r)=>k+(r==y))));if(v>s){s=v;b=[x,y]}}return b||[0,1,2,3,4].filter(r=>bank[r]).slice(0,2)}
function dropPick(q,k){const L=lvl(q)==3&&plans(q),g=goals(q),f=h=>L?pot(h,L):worth(h,g),h=H[q].slice(),d=[0,0,0,0,0];for(let i=0;i<k;i++){const r=best([0,1,2,3,4].filter(r=>h[r]),r=>f(swap(h,r,1,r,0))+h[r]*.03);h[r]--;d[r]++}return d}
// はじめの家：つよいは、数字・種類・足りない資源・港・次に家を建てられる場所まで見る
function homePick(p,l){const lv=lvl(p);if(lv==2)return best(l,v=>vval(p,v)+u.random()*.6);if(lv==1){const s=best2(l,v=>vval(p,v),Math.max(3,l.length*.35|0));return u.pick(s)}
const own=[0,1,2,3,4].map(r=>have(p,r)),tot=[0,0,0,0,0];hex.forEach(h=>{if(h.r>=0)tot[h.r]+=pip(h.n)});const av=sum(tot)/5;
return best(l,v=>{let s=portOf(v,own)*.6;const seen=new Set;V[v].h.forEach(h=>{const x=hex[h];if(x.r<0)return;const nw=!own[x.r]&&!seen.has(x.r);s+=pip(x.n)*(av/tot[x.r])**.4*[1,1,.95,1.15,1.1][x.r]*(nw?1.25:1)+(nw?1.1:0);seen.add(x.r)});
const next=V[v].n.flatMap(w=>V[w].n.filter(x=>x!=v&&open(x)));return s+Math.max(0,...next.map(x=>gainOf(p,x,own)))*.12+u.random()*.2})}
const strPick=(p,v,es)=>best(es,e=>{const w=other(e,v);return Math.max(0,...V[w].n.filter(x=>x!=v).map(x=>open(x)?vval(p,x):0))+u.random()*[0,5,1,.2][lvl(p)]});
const canUse=(p,k)=>!played&&dev[p][k]>0&&(k!='r'||roads(p)<15&&edges(p).length>0);
// 手がよくなる話を1つさがす。人がいる時は1つの番に1回だけ、前に断られた話はしない
function offerPick(p,f,min){if(talks>=(withMan(p)?1:2)||sum(H[p])<2)return null;const now=f(H[p]);let b=null;for(let o=0;o<5;o++)for(let w=0;w<5;w++)if(o!=w&&outside(p,w))for(const c of [1,2])if(H[p][o]>=c&&!nay[p].includes([o,c,w]+'')){const d=f(swap(H[p],o,c,w,1))-now-(c-1)*.04+u.random()*.03;if(d>min&&(!b||d>b.d))b={d,o,w,c}}
return b&&{a:'offer',o:one(b.o,b.c),w:one(b.w,1)}}
/* CPUの行動を1つ決める */
function brain(p){if(!rolled)return canUse(p,'k')&&HX[rob].v.some(v=>B[v]&&B[v].p==p)&&(lvl(p)>1||u.random()<.5)?{a:'dev',k:'k'}:{a:'roll'};if(acts>40)return{a:'end'};return lvl(p)==3?strong(p):plain(p)}
function plain(p){const lo=lvl(p)==1;
if(!played&&(!lo||u.random()<.35)){if(dev[p].k)return{a:'dev',k:'k'};if(canUse(p,'r')&&roads(p)<14&&(aim(p)||len[p]>=3))return{a:'dev',k:'r'};if(dev[p].y&&goals(p).some(g=>g.w>1&&lack(H[p],g.c)<=2&&lack(H[p],g.c)>0))return{a:'dev',k:'y'};if(dev[p].m){const m=monoPick(p);if(m.t>=5||m.t>=2&&m.d>.3)return{a:'dev',k:'m'}}}
let opt=[];const sp=cnt(p,0)<5?spots(p):[],hm=cnt(p,1)<4?homes(p):[],a=aim(p),ed=roads(p)<15?edges(p):[];
if(hm.length)opt.push(['city',()=>lo?u.pick(hm):best(hm,v=>vval(p,v))]);if(sp.length)opt.push(['house',()=>lo?u.pick(sp):best(sp,v=>vval(p,v))]);
if(!lo&&ed.length&&lr!=p&&len[p]>=3){const m=Math.max(4,lr>=0?len[lr]:0),t=ed.find(e=>{R[e]=p;const x=longest(p);R[e]=-1;return x>m});if(t!=null)opt.unshift(['road',()=>t])}
if((!sp.length||lo)&&a&&ed.length&&cnt(p,0)<5)opt.push(['road',()=>a.e]);
if(deck.length){const g=goals(p).filter(x=>x.w>1),h=minus(H[p],COST.dev);if(lo||sum(H[p])>7||!g.length||g.every(x=>lack(h,x.c)<=lack(H[p],x.c)))opt.push(['dev'])}
if(!sp.length&&!a&&ed.length&&len[p]>=2)opt.push(['road',()=>roadPick(p,ed)]);
if(lo){if(u.random()<.08)return{a:'end'};if(u.random()<.5)opt=u.shuffle(opt)}
for(const [k,f] of opt){const t=viaBank(p,COST[k]);if(!t||t.length>(lo?1:2)||(k=='dev'||k=='road')&&t.length>1||lo&&t.length&&u.random()<.45)continue;return t.length?{a:'bank',g:t[0][0],w:t[0][1]}:k=='dev'?{a:'buy'}:{a:k,id:f()}}
if(lo&&u.random()<.4)return{a:'end'};const g=goals(p);return offerPick(p,h=>worth(h,g),.1)||{a:'end'}}
function strong(p){const L=plans(p),h=H[p],I=L.I;L.forEach(x=>{x.t=eta(h,x.c,I);x.s=x.val/(x.t+1.1)});L.sort((a,b)=>b.s-a.s);const top=L[0],now=pot(h,L);
if(!played){if(dev[p].k)return{a:'dev',k:'k'};if(canUse(p,'r')&&L.slice(0,4).some(x=>x.k=='road'))return{a:'dev',k:'r'};
 if(dev[p].y&&top&&top.t>0&&top.k!='dev'){const y=plenty(p),z=minus(h,[0,0,0,0,0],y.reduce((a,r)=>(a[r]++,a),[0,0,0,0,0]));if(L.some(x=>x.k!='dev'&&x.t>0&&eta(z,x.c,I)==0))return{a:'dev',k:'y'}}
 if(dev[p].m){const m=monoPick(p);if(m.t>=4||m.t>=2&&m.d>.2)return{a:'dev',k:'m'}}}
let pickd=null,bn=0;for(const x of L){const c=x.k=='road'?COST.road:x.c,t=viaBank(p,c);if(!t||t.length>3||x.k=='road'&&x.t>0&&(x!=top||t.length))continue;const h2=t.left;let loss=0;for(const y of L)if(y!=x&&!(y.k==x.k&&y.id==x.id)&&y.k!='dev'){const l=(eta(h2,y.c,I)-y.t)*y.val/(y.t+1.1);if(y.s>x.s||y===top)loss=Math.max(loss,l)}
 const net=(x.k=='road'?x.val/x.d:x.val)-loss*.5+(sum(h)>7?.4:0);if(net>bn){bn=net;pickd={x,t}}}
if(pickd){const {x,t}=pickd;return t.length?{a:'bank',g:t[0][0],w:t[0][1]}:x.k=='dev'?{a:'buy'}:{a:x.k,id:x.id}}
const o=offerPick(p,z=>pot(z,L),.05);if(o)return o;
if(sum(h)>7){let b=null,s=now;for(let g=0;g<5;g++)for(let w=0;w<5;w++)if(g!=w&&bank[w]&&h[g]>=rate(p,g)){const v=pot(swap(h,g,rate(p,g),w,1),L);if(v>s){s=v;b={a:'bank',g,w}}}if(b)return b}
return{a:'end'}}
/* ---- 画面 ---- */
const root=ctx.root;root.innerHTML=`<style id="css-katan">${CSS}</style><div class="katan-pls"></div><div class="msg katan-msg" aria-live="polite"></div><div class="katan-bd"><svg viewBox="-207 -181 414 362"><g data-s></g><g data-p></g></svg><div class="katan-dice"></div></div><div class="katan-hand"></div><div class="katan-act"></div><div class="katan-end"><button class="btn" data-k="main"></button><button class="btn sub" data-k="table">点と費用</button></div><div class="katan-deal panel" hidden></div>`;
const $=s=>root.querySelector(s),svg=$('svg'),view=[...ps.slice(me),...ps.slice(0,me)].map(p=>p.i);let mode=null,res=null,mine_=false,talk=null,cut=[0,0,0,0,0];
const poly=(h,k=.96)=>[0,1,2,3,4,5].map(i=>{const a=Math.PI/180*(60*i-90);return `${(h.x+U*k*Math.cos(a)).toFixed(1)},${(h.y+U*k*Math.sin(a)).toFixed(1)}`}).join(' ');
$('[data-s]').innerHTML=`<polygon points="${[0,1,2,3,4,5].map(i=>{const a=Math.PI/3*i;return `${192*Math.cos(a)},${192*Math.sin(a)}`}).join(' ')}" fill="#4a7fa0" opacity=".28" stroke="#4a7fa0" stroke-width="18" stroke-linejoin="round"/>`+
ports.map(({e,t})=>{const o=HX[E[e].h[0]],d=Math.hypot(E[e].x-o.x,E[e].y-o.y),x=E[e].x+(E[e].x-o.x)/d*17,y=E[e].y+(E[e].y-o.y)/d*17;return `<path d="M${V[E[e].a].x} ${V[E[e].a].y}L${x} ${y}L${V[E[e].b].x} ${V[E[e].b].y}" stroke="#fff1df" stroke-width="3" fill="none" stroke-dasharray="3 4" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="13" fill="${t==5?'#fff1df':COL[t]}" stroke="#fff1df" stroke-width="2"/>`+(t==5?`<text x="${x}" y="${y+4}" text-anchor="middle" font-size="12" font-weight="900" fill="#34235f">3:1</text>`:sic(inner(t),x,y,17,'#241a4a'))}).join('')+
hex.map((h,i)=>{const o=HX[i];return `<polygon points="${poly(o)}" fill="${h.r<0?NONE:COL[h.r]}"/>`+(h.r<0?'':sic(inner(h.r),o.x,o.y-17,23,'#241a4a99')+`<circle cx="${o.x}" cy="${o.y+9}" r="14" fill="#fff1df"/><text x="${o.x}" y="${o.y+13}" text-anchor="middle" font-size="${h.n==6||h.n==8?17:15}" font-weight="900" fill="${h.n==6||h.n==8?'#b03a4e':'#34235f'}">${h.n}</text>`+Array.from({length:pip(h.n)},(_,k)=>`<circle cx="${o.x+(k-(pip(h.n)-1)/2)*4}" cy="${o.y+18}" r="1.4" fill="${h.n==6||h.n==8?'#b03a4e':'#34235f'}"/>`).join(''))}).join('');
const bld=(p,c)=>`${p==me?`<path d="${c?CITY:HOUSE}" fill="none" stroke="#fff1df" stroke-width="7" stroke-linejoin="round"/>`:''}<path d="${c?CITY:HOUSE}" fill="${ps[p].color}" stroke="#1d1642" stroke-width="2.4" stroke-linejoin="round"/>${sic(SEA.P[ps[p].icon],0,c?4:2,c?13:11,'#34235f')}`;
function board(){let s=hit.map(i=>`<polygon class="katan-hit" points="${poly(HX[i])}" fill="#fff1df" pointer-events="none"/>`).join('');hit=[];
R.forEach((p,e)=>{if(p<0)return;const a=V[E[e].a],b=V[E[e].b],f=.17,x1=a.x+(b.x-a.x)*f,y1=a.y+(b.y-a.y)*f,x2=b.x-(b.x-a.x)*f,y2=b.y-(b.y-a.y)*f;s+=`<g class="${lastNew=='e'+e?'katan-new':''}" stroke-linecap="round"><path d="M${x1} ${y1}L${x2} ${y2}" stroke="#1d1642" stroke-width="11"/><path d="M${x1} ${y1}L${x2} ${y2}" stroke="${ps[p].color}" stroke-width="6.5"/></g>`});
const o=HX[rob],ry=o.y-(hex[rob].r<0?0:19);s+=`<g class="${lastNew=='rob'?'katan-new':''}"><circle cx="${o.x}" cy="${ry}" r="16" fill="#1d1642"/>${sic(SEA.P.shark,o.x,ry,25,'#e6b0bd')}</g>`;
B.forEach((b,v)=>{if(b)s+=`<g transform="translate(${V[v].x} ${V[v].y})"><g class="${lastNew=='v'+v?'katan-new':''}">${bld(b.p,b.c)}</g></g>`});
if(mode)s+=mode.list.map(i=>mode.t=='h'?`<polygon class="katan-glow" points="${poly(HX[i],.86)}" fill="none" stroke="#fff1df" stroke-width="3.5"/>`:mode.t=='e'?`<path class="katan-glow" d="M${V[E[i].a].x*.8+V[E[i].b].x*.2} ${V[E[i].a].y*.8+V[E[i].b].y*.2}L${V[E[i].a].x*.2+V[E[i].b].x*.8} ${V[E[i].a].y*.2+V[E[i].b].y*.8}" stroke="#fff1df" stroke-width="8" stroke-linecap="round"/>`:`<circle class="katan-glow" cx="${V[i].x}" cy="${V[i].y}" r="${mode.city?17:10}" fill="${mode.city?'none':'#fff1df'}" stroke="${mode.city?'#fff1df':'#1d1642'}" stroke-width="${mode.city?4:2}"/>`).join('');
$('[data-p]').innerHTML=s;lastNew=''}
const held=p=>sum(Object.values(dev[p]))+sum(Object.values(fresh[p]));
const usable=()=>['k','r','y','m'].some(k=>canUse(me,k));
function able(k){if(k=='trade')return rolled&&sum(H[me])>0;if(k=='dev')return usable()||rolled&&deck.length&&can(me,COST.dev);if(!rolled||!can(me,COST[k]))return false;return k=='road'?roads(me)<15&&edges(me).length:k=='house'?cnt(me,0)<5&&spots(me).length:homes(me).length&&cnt(me,1)<4}
function paint(){if(auto)return;
$('.katan-pls').innerHTML=view.map(i=>`<div class="${i==cur?'on':''} ${i==me?'me':''}">${i==me?BI.house.replace('<svg',`<svg class="hm" style="color:${ps[i].color}"`).replace('<path','<path stroke="#1d1642" stroke-width="6" paint-order="stroke"'):''}${ctx.plHTML(ps[i],i==cur,`${i==me?pts(i):pub(i)}点 ${sum(H[i])}枚`)}<p>${lr==i?`<b>道${len[i]}</b>`:`道${len[i]}`} ${la==i?`<b>退治${kn[i]}</b>`:`退治${kn[i]}`}${held(i)?` 札${held(i)}`:''}</p></div>`).join('');
$('.katan-hand').innerHTML=NM.map((t,r)=>`<div class="katan-chip ${H[me][r]?'':'z'}" style="background:${COL[r]}">${ri(r,'#241a4a')}<span>${t}<b>${H[me][r]}</b></span></div>`).join('');
const free=mine_&&!talk&&!(mode&&mode.force);const dn=held(me);
$('.katan-act').innerHTML=['road','house','city','dev','trade'].map(k=>`<button data-k="${k}" class="${mode&&mode.k==k?'on':able(k)?'':'no'}" ${free&&(rolled||k=='dev')?'':'disabled'}>${mode&&mode.k==k||k=='dev'||k=='trade'?BI[k]:BI[k].replace('<svg',`<svg style="color:${ps[me].color}"`)}${LAB[k]?LAB[k]+(k=='dev'&&dn?` ${dn}`:''):'取引'}<em>${COST[k]?COST[k].map((c,r)=>Array(c).fill(ri(r,mode&&mode.k==k?'#34235f':['#8ed0b4','#ffa9a6','#d5bbf2','#ffdcae','#b9dbff'][r])).join('')).join(''):''}</em></button>`).join('');
const m=$('[data-k=main]');m.disabled=!free;m.textContent=!mine_?cur==me?'あなたの番':`${ps[cur].name}の番`:mode&&mode.force?'場所をえらぶ':rolled?'終わる':'サイコロをふる';
dealBox();$('.katan-dice').innerHTML=dice?dice.map(d=>`<i>${d}</i>`).join(''):'';board()}
const pills=a=>a.map((x,r)=>x?`<span class="katan-pill" style="background:${COL[r]}" aria-label="${NM[r]}${x}枚">${ri(r,'#241a4a')}${x}</span>`:'').join('');
function dealBox(){const t=talk,b=$('.katan-deal');b.hidden=!t;$('.katan-act').style.display=$('.katan-end').style.display=t?'none':'';if(!t)return;const {p,o,w,ans,pick}=t,lackn=w.some((x,r)=>H[me][r]<x),turnMe=mine_&&p!=me&&ans[me]==null;
b.innerHTML=(p==me?`<div>出す ${pills(o)} → もらう ${pills(w)}</div>`:`<div>${ps[p].name}の話：もらう ${pills(o)} わたす ${pills(w)}</div>`)+`<div class="st">${view.filter(q=>q!=p).map(q=>`<span>${ps[q].name} <i class="${ans[q]?'y':''}">${ans[q]==null?'考え中':ans[q]?'受ける':'断る'}</i></span>`).join('')}</div>`+
(turnMe?`<div class="row"><button class="btn sub" data-k="no">断る</button><button class="btn" data-k="yes" ${lackn?'disabled':''}>${lackn?'資源が足りない':'受ける'}</button></div>`:pick&&p==me?`<div class="row">${pick.map(q=>`<button class="btn" data-k="with" data-v="${q}">${ps[q].name}と</button>`).join('')}<button class="btn sub" data-k="with" data-v="-1">やめる</button></div>`:'')}
const say=t=>{if(!auto)$('.katan-msg').textContent=t};
const step=async(t,ms=800)=>{say(t);paint();if(SEA.check)SEA.check(ctx.debug,t);await ctx.wait(ms)};
const act=()=>new Promise(r=>res=r);
const fire=x=>{if(res){const f=res;res=null;f(x)}};
// 人かCPUが決める。途中でCPUに替わっても、押しかけの画面が残らないように片づける
const ask=async(p,ui,cpu)=>{const v=await ctx.decide(p,ui,cpu);if(p==me){mode=null;res=null;mine_=false}return v};
ctx.on(root,'click',e=>{const b=e.target.closest('[data-k]');if(!b||b.disabled)return;if(b.dataset.k=='table'){sfx('select');return ctx.ask('点と費用',[{t:'とじる',v:0}],TABLE+`<div class="katan-lb">銀行の残り</div><div class="katan-hand" style="margin-bottom:12px">${NM.map((t,r)=>`<div class="katan-chip" style="background:${COL[r]}"><span>${t}<b>${bank[r]}</b></span></div>`).join('')}</div>`)}fire({k:b.dataset.k,v:b.dataset.v})});
ctx.on(svg,'click',e=>{if(!mode)return;const m=svg.getScreenCTM();if(!m)return;const x=(e.clientX-m.e)/m.a,y=(e.clientY-m.f)/m.d,P=mode.t=='h'?HX:mode.t=='e'?E:V,i=best(mode.list,i=>-Math.hypot(P[i].x-x,P[i].y-y));if(i!=null&&Math.hypot(P[i].x-x,P[i].y-y)<38)fire({k:'spot',id:i})});
async function spot(t,list,msg){mode={t,list,force:true};mine_=true;say(msg);paint();let a;do a=await act();while(a.k!='spot');mode=null;mine_=false;return a.id}
// 自前の下から出る画面。draw(done) が中身を作り直す
function sheet(html,bind){return new Promise(r=>{const v=el(`<div class="veil" data-q><div class="sheet katan-sheet"></div></div>`),s=v.firstElementChild;const done=x=>{v.remove();if(!ctx.dead)r(x)};const draw=()=>{s.innerHTML=html();bind(s,draw,done)};draw();document.body.append(v)})}
const bill=c=>c.map((x,r)=>x?`${NM[r]}${x}`:'').filter(Boolean).join('・');
const need=k=>{const l=COST[k].map((x,r)=>Math.max(0,x-H[me][r]));return sum(l)?`あと ${bill(l)}`:''};
/* ---- 手番の部品 ---- */
const int=(x,k)=>Number.isInteger(x)&&x>=0&&x<k;
async function moveRob(p){const list=hex.map((_,i)=>i).filter(i=>i!=rob);if(p!=me)say(`${ps[p].name}がサメの行き先を考えている`);
const a=await ask(p,async()=>{const h=await spot('h',list,'サメを動かすマスを押す'),vs=victims(p,h);return{h,q:vs.length<2?vs[0]??null:await ctx.ask('だれから1枚もらう？',vs.map(v=>({t:`${ps[v].name}（${sum(H[v])}枚）`,v})))}},()=>robPick(p));
rob=a&&list.includes(a.h)?a.h:list[0];lastNew='rob';sfx('play');const vs=victims(p,rob),q=vs.length?vs.includes(a&&a.q)?a.q:vs[0]:null;
if(q!=null){const bag=H[q].flatMap((c,r)=>Array(c).fill(r)),r=pick(bag);H[q][r]--;H[p][r]++;await step(`サメが動いた。${ps[p].name}が${ps[q].name}から${p==me||q==me?NM[r]:'資源'}を1枚もらった`,1100)}else await step(`${ps[p].name}がサメを動かした`)}
async function useDev(p,k){dev[p][k]--;played=true;sfx('good');
if(k=='k'){kn[p]++;let t='';if(kn[p]>=3&&(la<0||kn[p]>kn[la])&&la!=p){la=p;t='。退治の数が最多になった'}await step(`${ps[p].name}がサメ退治を使った${t}`);await moveRob(p)}
if(k=='r'){await step(`${ps[p].name}が「道2本」を使った`);for(let i=0;i<2;i++){const l=edges(p);if(!l.length||roads(p)>=15)break;let e=await ask(p,()=>spot('e',l,`道を置く場所を押す（${i+1}本目）`),()=>roadPick(p,l));if(!l.includes(e))e=l[0];const t=place(p,'road',e);sfx('play');await step(t||`${ps[p].name}が道を置いた`,500)}}
if(k=='y'){say(`${ps[p].name}が「資源2枚」を使った`);paint();await ctx.wait(p==me?100:600);const got=[],a=await ask(p,async()=>{const g=[];for(let i=0;i<2&&sum(bank)>i;i++)g.push(await ctx.ask(`もらう資源（${i+1}枚目）`,NM.map((t,r)=>({t:`${t}（銀行に${bank[r]-(g[0]===r)}枚）`,v:r,dis:bank[r]-(g[0]===r)<1}))));return g},()=>plenty(p));
for(let i=0;i<2&&sum(bank);i++){let r=Array.isArray(a)?a[i]:-1;if(!int(r,5)||!bank[r])r=bank.findIndex(Boolean);gain(p,r);got.push(r)}await step(got.length?`${ps[p].name}が${got.map(r=>NM[r]).join('と')}をもらった`:'銀行は空っぽだった')}
if(k=='m'){say(`${ps[p].name}が「ひとりじめ」を使った`);paint();await ctx.wait(p==me?100:600);let r=await ask(p,()=>ctx.ask('ひとりじめする資源',NM.map((t,r)=>({t:`${t}（相手は合計${outside(p,r)}枚）`,v:r}))),()=>monoPick(p).r);if(!int(r,5))r=0;let t=0,lost=0;ps.forEach((_,q)=>{if(q==p)return;const c=H[q][r];if(q==me)lost=c;H[q][r]=0;H[p][r]+=c;t+=c});await step(`${ps[p].name}が${NM[r]}をひとりじめ。${t?`全員から${t}枚もらった`:'だれも持っていなかった'}${lost?`（あなたから${lost}枚）`:''}`,1200)}}
const dropUI=(q,k)=>{const d=[0,0,0,0,0];return sheet(()=>`<h3>${k}枚捨てる</h3><p style="margin:0;text-align:center;font-size:14px">8枚以上持っているので、半分捨てます</p>${NM.map((t,r)=>`<div class="katan-step">${ri(r)}<span>${t} ${H[q][r]-d[r]}枚</span><button data-r="${r}" data-d="-1" ${d[r]?'':'disabled'} aria-label="${t}をもどす">−</button><b>${d[r]}</b><button data-r="${r}" data-d="1" ${d[r]<H[q][r]&&sum(d)<k?'':'disabled'} aria-label="${t}を捨てる">＋</button></div>`).join('')}<button class="btn" data-ok ${sum(d)==k?'':'disabled'}>${sum(d)==k?'これを捨てる':`あと${k-sum(d)}枚`}</button>`,(s,draw,done)=>{s.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{d[b.dataset.r]+=+b.dataset.d;draw()});s.querySelector('[data-ok]').onclick=()=>done(d)})};
async function roll(p){dice=[1+rnd(6),1+rnd(6)];const s=dice[0]+dice[1];rolled=true;sfx('play');
if(s==7){await step(`${ps[p].name}は7。サメが来る`);
// 捨てる人は、全員が同時にえらぶ
const over8=view.map(q=>q).sort((a,b)=>a-b).filter(q=>sum(H[q])>7);if(over8.length){const left=new Set(over8),tell=()=>{if(!left.has(me)&&left.size)say(`${[...left].map(q=>ps[q].name).join('・')}が捨てる札をえらんでいる`)};tell();
const ds=await Promise.all(over8.map(async q=>{const k=sum(H[q])>>1,d=await ask(q,()=>dropUI(q,k),()=>dropPick(q,k));left.delete(q);tell();return d}));
for(let i=0;i<over8.length;i++){const q=over8[i],k=sum(H[q])>>1;let d=ds[i];if(!Array.isArray(d)||d.length!=5||d.some((x,r)=>!int(x,H[q][r]+1))||sum(d)!=k){d=[0,0,0,0,0];for(let j=0;j<k;j++)d[best([0,1,2,3,4],r=>H[q][r]-d[r])]++}pay(q,d);await step(`${ps[q].name}が${q==me?bill(d)+'を':k+'枚'}捨てた`,700)}}
await moveRob(p);return}
const w=ps.map(()=>[0,0,0,0,0]);hit=[];hex.forEach((h,i)=>{if(h.n!=s||i==rob)return;hit.push(i);HX[i].v.forEach(v=>{if(B[v])w[B[v].p][h.r]+=B[v].c+1})});
for(let r=0;r<5;r++){const t=sum(w.map(x=>x[r]));if(t>bank[r]&&w.filter(x=>x[r]).length>1)w.forEach(x=>x[r]=0);w.forEach((x,q)=>{if(x[r])x[r]=gain(q,r,x[r])})}
if(sum(w[me]))sfx('good');await step(`${p==me?'':ps[p].name+'：'}${s}が出た。`+(sum(w.map(sum))?view.map(q=>sum(w[q])?(q==me?`あなたに${bill(w[q])}`:`${ps[q].name}に${sum(w[q])}枚`):'').filter(Boolean).join('、'):'だれも資源なし'),p==me?300:1000)}
async function build(p,k,id){pay(p,COST[k]);const t=place(p,k,id);sfx('play');await step(t||`${ps[p].name}が${LAB[k]}を${k=='city'?'作った':'置いた'}`,p==me?150:750)}
async function buyDev(p){pay(p,COST.dev);const k=deck.pop();fresh[p][k]++;sfx('play');await step(p==me?`「${DN[k]}」を引いた${k=='v'?'。1点ふえた':'。次の番から使える'}`:`${ps[p].name}がカードを買った`,p==me?250:750)}
/* 取引の話：ほかの全員が同時に「受ける／断る」。受けた人が2人以上なら、番の人が相手をえらぶ */
function clock(t){if(talk!==t||ctx.ff||t.done)return;say(t.msg+(t.left>0?`（目安 あと${t.left}秒）`:'（まだ考え中の人がいる）'));if(t.left-->0)ctx.later(()=>clock(t),1000)}
async function parley(p,o,w){const t=talk={p,o,w,ans:{},left:30,pick:null,msg:p==me?'返事を待っています':`${ps[p].name}から取引の話`};talks++;sfx('turn');say(t.msg);paint();
const rs=others(p).map(async q=>{const v=await ask(q,async()=>{mine_=true;paint();let a;do a=await act();while(a.k!='yes'&&a.k!='no');sfx('select');return a.k=='yes'?1:0},async()=>{const v=accept(q,p,o,w);await ctx.wait(500+u.rnd(700));return v?1:0});t.ans[q]=v==1&&w.every((x,r)=>H[q][r]>=x)?1:0;paint()});
if(!auto)clock(t);await Promise.all(rs);t.done=true;const ok=others(p).filter(q=>t.ans[q]);let q=ok[0]??-1;
if(ok.length>1){t.pick=ok;say(p==me?'交換する相手をえらぶ':`${ps[p].name}が交換の相手をえらんでいる`);paint();const v=await ask(p,async()=>{mine_=true;paint();let a;do a=await act();while(a.k!='with');sfx('select');return+a.v},()=>{const m=Math.min(...ok.map(pub));return u.pick(ok.filter(q=>pub(q)==m))});q=ok.includes(v)?v:-1}
else{await ctx.wait(q<0?700:300)}
talk=null;if(q<0){nay[p].push([o.findIndex(Boolean),sum(o),w.findIndex(Boolean)]+'');if(nay[p].length>3)nay[p].shift();if(p==me)sfx('bad');await step(ok.length?`${ps[p].name}は交換をやめた`:p==me?'だれも受けなかった。枚数や、ほしい物を変えてみよう':`${ps[p].name}の話は、だれも受けなかった`,p==me?200:700);return}
o.forEach((x,r)=>{H[p][r]-=x;H[q][r]+=x});w.forEach((x,r)=>{H[q][r]-=x;H[p][r]+=x});sfx('good');await step(`${ps[p].name}が${ps[q].name}と交換。${bill(o)} と ${bill(w)}`,p==me?300:1000)}
const won=p=>pts(p)>=goal;
/* ---- あなたの操作：押した物を1つの行動にして返す ---- */
let deal0=null;
// 1つの資源につき1本の目盛り。左へ押すと出す、右へ押すともらう（だから同じ資源どうしは作れない）
async function tradeUI(){const d=deal0?deal0.map((x,r)=>Math.max(x,-H[me][r])):[0,0,0,0,0];
const o=()=>d.map(x=>Math.max(0,-x)),w=()=>d.map(x=>Math.max(0,x)),bk=()=>{const g=d.map((x,r)=>x<0?r:-1).filter(r=>r>=0),t=d.map((x,r)=>x>0?r:-1).filter(r=>r>=0);return g.length==1&&t.length==1&&d[t[0]]==1?{g:g[0],w:t[0],k:rate(me,g[0])}:null};
const a=await sheet(()=>{const b=bk(),ok=sum(o())&&sum(w()),bok=b&&H[me][b.g]>=b.k&&bank[b.w];return `<h3>取引</h3><div class="katan-sc"><span></span><span>← 出す</span><span>もらう →</span></div>${NM.map((t,r)=>`<div class="katan-step">${ri(r)}<span>${t}<small>手持ち${H[me][r]}</small></span><button data-r="${r}" data-d="-1" ${-d[r]<H[me][r]?'':'disabled'} aria-label="${t}を出す">−</button><b class="${d[r]<0?'out':d[r]>0?'in':''}">${d[r]<0?`出す${-d[r]}`:d[r]>0?`もらう${d[r]}`:'0'}</b><button data-r="${r}" data-d="1" ${d[r]<9?'':'disabled'} aria-label="${t}をもらう">＋</button></div>`).join('')}
<button class="btn" data-a="p" ${ok?'':'disabled'}>${ok?'みんなに聞く':'出す物と、もらう物をえらぶ'}</button><button class="btn sub" data-a="b" ${bok?'':'disabled'}>${b?`銀行と ${NM[b.g]}${b.k}枚 → ${NM[b.w]}1枚`:'銀行：出す1種類・もらう1枚で使える'}</button><button class="btn sub" data-a="x">とじる</button>`},
(s,draw,done)=>{s.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{d[b.dataset.r]+=+b.dataset.d;sfx('select');draw()});s.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>done(b.dataset.a))});
if(a=='x'){deal0=null;return null}if(a=='b'){const b=bk();deal0=null;return{a:'bank',g:b.g,w:b.w}}deal0=d;return{a:'offer',o:o(),w:w()}}
async function cardsUI(){const list=['k','r','y','m'].map(k=>({k,n:dev[me][k],f:fresh[me][k]})).filter(x=>x.n+x.f),v=dev[me].v+fresh[me].v;
const r=await ctx.ask('カード',[...list.map(x=>({t:`${DN[x.k]}を使う（${x.n+x.f}枚）${x.n?'':'：次の番から'}`,v:x.k,dis:!canUse(me,x.k)})),{t:!deck.length?'カードは売り切れ':rolled?`1枚買う（のこり${deck.length}枚）${can(me,COST.dev)?'':'　'+need('dev')}`:'買うのはサイコロのあと',v:'buy',dis:!rolled||!deck.length||!can(me,COST.dev)},{t:'とじる',v:0,sub:true}],
`<ul>${['k','r','y','m','v'].map(k=>`<li>${DN[k]}：${DT[k]}</li>`).join('')}</ul>${v?`<p style="text-align:center;font-weight:700">「1点」を${v}枚持っている</p>`:''}${played?'<p style="text-align:center">カードは1つの番に1枚まで</p>':''}`);
return r=='buy'?{a:'buy'}:r?{a:'dev',k:r}:null}
async function turnUI(){mine_=true;if(!acts){sfx('turn');say('あなたの番。サイコロをふろう')}else if(!rolled)say('サイコロをふろう');else if(fst){fst=false;$('.katan-msg').textContent+='\n作る・取引・終わる からえらぶ'}
for(;;){paint();const a=await act(),k=a.k;
if(k=='spot'){const m=mode;mode=null;return{a:m.k,id:a.id}}
if(k=='main'){if(!rolled)return{a:'roll'};return{a:'end'}}
sfx('select');if(mode&&mode.k==k){mode=null;say('あなたの番');continue}mode=null;
if(k=='trade'){if(!sum(H[me]))say('出せる資源がない');else{const x=await tradeUI();if(x)return x}continue}
if(k=='dev'){const x=await cardsUI();if(x)return x;continue}if(!COST[k])continue;
const full=k=='road'?roads(me)>=15:k=='house'?cnt(me,0)>=5:cnt(me,1)>=4;
if(!can(me,COST[k])){say(`${LAB[k]}には ${need(k)}`);continue}
const l=k=='road'?edges(me):k=='house'?spots(me):homes(me);
if(full||!l.length){say(full?`${LAB[k]}はもう全部使った`:k=='house'?'家を置ける場所がない。先に道をのばそう':'置ける場所がない');continue}
mode={t:k=='road'?'e':'v',k,list:l,city:k=='city'};say(`光っている所を押すと${LAB[k]}になる`)}}
/* 受け取った行動が規則に合うか。合わなければ、ふる／終わる にする */
function legal(p,x){const five=a=>Array.isArray(a)&&a.length==5&&a.every(v=>int(v,20));if(x)switch(x.a){
case'dev':if(['k','r','y','m'].includes(x.k)&&canUse(p,x.k))return x;break;case'roll':if(!rolled)return x;break;case'end':if(rolled)return x;break;
case'buy':if(rolled&&deck.length&&can(p,COST.dev))return x;break;
case'road':if(rolled&&can(p,COST.road)&&roads(p)<15&&edges(p).includes(x.id))return x;break;
case'house':if(rolled&&can(p,COST.house)&&cnt(p,0)<5&&spots(p).includes(x.id))return x;break;
case'city':if(rolled&&can(p,COST.city)&&cnt(p,1)<4&&homes(p).includes(x.id))return x;break;
case'bank':if(rolled&&int(x.g,5)&&int(x.w,5)&&x.g!=x.w&&H[p][x.g]>=rate(p,x.g)&&bank[x.w])return x;break;
case'offer':if(rolled&&five(x.o)&&five(x.w)&&sum(x.o)&&sum(x.w)&&x.o.every((v,r)=>v<=H[p][r]&&!(v&&x.w[r])))return x}return{a:rolled?'end':'roll'}}
/* ---- 進行 ---- */
let acts=0,talks=0,fst=false;const nay=ps.map(()=>[]); // nay=断られた話の覚え
const st=rnd(n),seat=ps.map((_,i)=>(st+i)%n),order=[...seat,...seat.slice().reverse()];cur=st;paint();await ctx.toast(`${ps[st].name}から始める`);
for(let i=0;i<order.length;i++){const p=cur=order[i],fr=V.map((_,v)=>v).filter(open);if(p!=me){say(`${ps[p].name}が${i<n?1:2}つ目の家の場所をえらんでいる`);paint()}
let v=await ask(p,()=>{sfx('turn');return spot('v',fr,`${i<n?'1':'2'}つ目の家を置く。数字の点が多いほど出やすい`)},()=>homePick(p,fr));if(!fr.includes(v))v=fr[0];place(p,'house',v);sfx('play');
if(i>=n)V[v].h.forEach(h=>{if(hex[h].r>=0)gain(p,hex[h].r)});await step(`${ps[p].name}が家を置いた${i>=n?'。まわりの資源をもらった':''}`,p==me?200:500);
const es=V[v].e.filter(e=>R[e]<0);let e=await ask(p,()=>spot('e',es,'家から道を1本のばす'),()=>strPick(p,v,es));if(!es.includes(e))e=es[0];place(p,'road',e);await step(`${ps[p].name}が道を置いた`,p==me?200:400)}
const LIM=n*200;// 終わらない時の安全止め
for(turn=0;turn<LIM&&!over;turn++){const p=cur=(st+turn)%n;rolled=played=fst=false;acts=talks=0;dice=null;deal0=null;if(p!=me)say(`${ps[p].name}の番`);paint();if(p!=me)await ctx.wait(450);
while(!won(p)){const x=legal(p,await ask(p,turnUI,()=>brain(p)));acts++;if(x.a=='end')break;
if(x.a=='roll'){await roll(p);fst=true}else if(x.a=='dev')await useDev(p,x.k);else if(x.a=='buy')await buyDev(p);
else if(x.a=='bank'){const k=rate(p,x.g);H[p][x.g]-=k;bank[x.g]+=k;gain(p,x.w);sfx('play');await step(`${ps[p].name}が銀行で${NM[x.g]}${k}枚を${NM[x.w]}に替えた`,p==me?150:650)}
else if(x.a=='offer')await parley(p,x.o,x.w);else await build(p,x.a,x.id)}
if(won(p)){over=true;break}for(const k in fresh[p]){dev[p][k]+=fresh[p][k];fresh[p][k]=0}if(auto&&turn%8==7)await ctx.wait(0)}
const rk=ps.map((_,p)=>p).sort((a,b)=>(over?(b==cur)-(a==cur):0)||pts(b)-pts(a)||a-b);paint();
if(over)await ctx.toast(cur==me?'目標の点にとどいた':`${ps[cur].name}が${goal}点にとどいた`,1500);
ctx.result({title:over?`${ps[rk[0]].name}の勝ち`:`時間切れ。${ps[rk[0]].name}が一番`,rows:rk.map((p,i)=>({seat:p,name:ps[p].name,score:`${pts(p)}点`,me:p==me,rank:over&&i==0?1:1+rk.filter(q=>pts(q)>pts(p)||over&&q==cur).length})),note:rk.map(p=>`${ps[p].name}：家${cnt(p,0)} 街${cnt(p,1)}${lr==p?' 長い道':''}${la==p?' 退治最多':''}${dev[p].v+fresh[p].v?` 1点札${dev[p].v+fresh[p].v}`:''}`).join('<br>')});
if(auto&&SEA.last)SEA.last.stat={turns:turn+1,over}
}})})();
