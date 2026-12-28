/* クーリプティッド：海図とヒントから、幻の生き物のいる1マスを当てる */
(()=>{
const W=12,HH=9,N=108,S=20,SQ=Math.sqrt(3);
const TN=['サンゴ礁','砂地','岩場','海藻の森','深い海'],ZN=['クラゲ','サメ'],LN=['沈没船','いかり'],CN=['赤い','黄色い','青い','緑の'];
// 縦長に回して置く：c が下方向、r が横方向
const XY=[],C3=[];for(let c=0;c<W;c++)for(let r=0;r<HH;r++){XY.push({x:SQ*S*(r+(c&1)/2),y:1.5*S*c});const z=r-(c-(c&1))/2;C3.push([c,-c-z,z])}
const D=C3.map(a=>C3.map(b=>Math.max(Math.abs(a[0]-b[0]),Math.abs(a[1]-b[1]),Math.abs(a[2]-b[2])))),NB=D.map(d=>d.map((x,j)=>x==1?j:-1).filter(j=>j>=0));
// 盤の絵はBlenderで描いた部品（img/kuripu/）を並べる。カメラの傾き34度のぶん、縦を縮めて置く
const KY=Math.cos(34*Math.PI/180);
// 盤の色（お試し中）。t=地形 c=目印 p=プレイヤー。絵は img/kuripu(番号)/ に同じ名前で入っている。自分の画面だけの設定
const IRO=[{n:'今の色',t:['#f6c3b3','#f3e2bd','#c6d0db','#9fd3c8','#8babc9'],c:['#d8685c','#ebc062','#5c93cc','#6dae7c'],p:['#ea7751','#2b93a3','#8877bc','#3e444d','#c4648a']},{n:'霧の海',t:['#dcc9cd', '#f2ede1', '#c6d1dc', '#9bc0c4', '#7391ad'],c:['#c26a60', '#d9b36a', '#4f7fae', '#6e9f86'],p:['#d9805f', '#2f7f8e', '#9490c0', '#3a4654', '#b9788f']},{n:'砂浜',t:['#d9ae9b', '#f1e9da', '#cfc8bd', '#aebda6', '#8c9fae'],c:['#b9594a', '#d3a650', '#56809f', '#7a9468'],p:['#c96f4e', '#5e8c8a', '#8f7f9c', '#4a4744', '#d8b98a']},{n:'夕なぎ',t:['#ddb4bb', '#f2e7e1', '#cbc6d6', '#a9b5d3', '#7f86b0'],c:['#c9606a', '#ddb26c', '#4c74b0', '#6fa08e'],p:['#d97f6c', '#5a93a8', '#7a62a0', '#3f3f5c', '#c0709a']}];
let iro=0,TC,CC,PC;const setIro=k=>{iro=IRO[k]?k:0;({t:TC,c:CC,p:PC}=IRO[iro]);try{localStorage.setItem('kuripu_iro',iro)}catch{}},IMG=n=>`img/kuripu${iro||''}/${n}.webp`;
{let k=0;try{k=+localStorage.getItem('kuripu_iro')||0}catch{}setIro(k)}
/* 108マスの集合を 32bit×4 で持つ */
const bs=()=>new Int32Array(4),put=(m,i)=>m[i>>5]|=1<<(i&31),has=(m,i)=>m[i>>5]>>>(i&31)&1;
const pc=v=>{v-=v>>>1&0x55555555;v=(v&0x33333333)+(v>>>2&0x33333333);return Math.imul(v+(v>>>4)&0xf0f0f0f,0x1010101)>>>24};
const size=m=>pc(m[0])+pc(m[1])+pc(m[2])+pc(m[3]),and=(a,b)=>Int32Array.of(a[0]&b[0],a[1]&b[1],a[2]&b[2],a[3]&b[3]);
const FULL=bs();for(let i=0;i<N;i++)put(FULL,i);
const near=(src,d)=>{const m=bs();for(let i=0;i<N;i++)if(src.some(j=>D[i][j]<=d))put(m,i);return m};
// 目印は「ふつう」で3色×2種、「むずかしい」で4色×2種
function makeMap({rnd,pick,shuffle},hard){const K=hard?4:3;
const all=shuffle([...Array(N).keys()]),t=Array(N).fill(-1),fr=all.slice(0,15).map((s,k)=>{t[s]=k%5;return[s]});let left=N-15;
while(left){const k=rnd(15),o=fr[k].flatMap(s=>NB[s].filter(j=>t[j]<0));if(!o.length)continue;const j=pick(o);t[j]=k%5;fr[k].push(j);left--}
const zone=(z,ban)=>{for(;;){const s=rnd(N);if(ban.includes(s))continue;const a=[s];while(a.length<z){const o=a.flatMap(x=>NB[x].filter(j=>!a.includes(j)&&!ban.includes(j)));if(!o.length)break;a.push(pick(o))}if(a.length==z)return a}};
const a1=zone(4,[]),a2=zone(4,a1),A=[...a1,...a2],b1=zone(4,A),B=[...b1,...zone(3,[...A,...b1])],L=shuffle([...Array(N).keys()]).slice(0,2*K); // L[色+K*形]
return{t,A,B,L,K,zs:[a1[0],a2[0]],zb:[b1[0],B[4]]}}
// 海図からヒントの集合を作る。どの端末でも、海図だけから同じ物ができる
function clues({t,A,B,L,K},hard){
const ter=k=>t.map((x,i)=>x==k?i:-1).filter(i=>i>=0),cl=[],add=(yes,no,m)=>cl.push({yes,no,m});
for(let x=0;x<5;x++)for(let y=x+1;y<5;y++)add(`${TN[x]}か${TN[y]}にいる`,`${TN[x]}にも${TN[y]}にもいない`,near([...ter(x),...ter(y)],0));
// 「○マス以内」は、その物のあるマス自身も入る。文だけで分かるように「砂地か、その1マス以内」と書く
const w=(s,src,d)=>add(`${s}か、その${d}マス以内`,`${s}でも、その${d}マス以内でもない`,near(src,d));
for(let k=0;k<5;k++)w(TN[k],ter(k),1);w('クラゲ・サメどちらかの縄張り',[...A,...B],1);w('クラゲの縄張り',A,2);w('サメの縄張り',B,2);w('沈没船のマス',L.slice(0,K),2);w('いかりのマス',L.slice(K),2);for(let k=0;k<K;k++)w(`${CN[k]}目印のマス`,[L[k],L[k+K]],3);
const cs=cl.map(c=>({s:c.yes,m:c.m}));if(hard)cl.forEach(c=>cs.push({s:c.no,m:Int32Array.from(c.m,(x,i)=>FULL[i]&~x)}));cs.forEach((c,i)=>{c.id=i;c.z=size(c.m)});return cs}
// 配る時の小さな形と、受け取った端末での組み立て
const pack=g=>({t:g.t.join(''),A:g.A,B:g.B,L:g.L,K:g.K,zs:g.zs,zb:g.zb,own:g.own.map(c=>c.id),sol:g.sol});
const unpack=(d,hard)=>{const g={...d,t:[...d.t].map(Number)};g.cs=clues(g,hard);g.own=d.own.map(i=>g.cs[i]);return g};
/* 配る直前の自己検査。上の集合や距離表は使わず、画面に出す文を読み直し、となりを1歩ずつたどって数える。
   合うマスが正解の1つだけで、どのヒントを抜いても1つに決まらない時だけ true */
function proof(g,texts,sol){
const src=s=>{const o=[];TN.forEach((x,k)=>s.includes(x)&&g.t.forEach((v,i)=>v==k&&o.push(i)));if(s.includes('縄張り'))ZN.forEach((x,k)=>s.includes(x)&&o.push(...(k?g.B:g.A)));LN.forEach((x,k)=>s.includes(x)&&o.push(...g.L.filter((_,j)=>(j/g.K|0)==k)));CN.forEach((x,k)=>s.includes(x+'目印')&&o.push(...g.L.filter((_,j)=>j%g.K==k)));return o};
const sets=texts.map(s=>{const m=s.match(/その(\d)マス以内/),no=/ない$/.test(s),on=Array(N).fill(false);let q=src(s);if(!q.length)return null;q.forEach(i=>on[i]=true);
for(let d=m?+m[1]:0;d>0;d--){const nx=[];for(const i of q)for(let j=0;j<N;j++)if(!on[j]&&Math.hypot(XY[i].x-XY[j].x,XY[i].y-XY[j].y)<SQ*S*1.1){on[j]=true;nx.push(j)}q=nx}return on.map(v=>v!=no)});
if(sets.some(x=>!x)||new Set(texts).size!=texts.length)return false;const left=skip=>XY.map((_,i)=>i).filter(i=>sets.every((x,k)=>k==skip||x[i]));const a=left(-1);return a.length==1&&a[0]==sol&&texts.every((_,k)=>left(k).length>1)}
// 残るのが1マスだけで、どのヒントも欠かせず、片寄りのない組をさがす
function makeGame(u,n,hard){for(;;){const mp=makeMap(u,hard),cs=clues(mp,hard),L=u.shuffle(cs.filter(c=>c.z>=N*.2&&c.z<=N*.75)),out=[],now=[];
const rec=(k,m)=>{if(out.length>=60)return;if(now.length==n){if(size(m)!=1)return;const r=now.map((_,i)=>size(now.reduce((a,c,j)=>j==i?a:and(a,c.m),FULL)));const lo=Math.min(...r);if(lo>=3&&Math.max(...r)<=4*lo)out.push(now.slice());return}
for(let i=k;i<=L.length-(n-now.length);i++){const q=and(m,L[i].m);if(!(q[0]|q[1]|q[2]|q[3]))continue;now.push(L[i]);rec(i+1,q);now.pop();if(out.length>=60)return}};rec(0,FULL);
if(!out.length)continue;const own=u.shuffle(u.pick(out)),m=own.reduce((a,c)=>and(a,c.m),FULL);let sol=0;while(!has(m,sol))sol++;
if(!proof(mp,own.map(c=>c.s),sol))continue; // 合わなければ配らず、海図から作り直す
return{...mp,cs,own,sol}}}
const raw=g=>({cells:XY.map((c,i)=>[c.x,c.y,TN[g.t[i]]]),zone:{クラゲ:g.A,サメ:g.B},marks:g.L.map((i,k)=>[i,LN[k/g.K|0],CN[k%g.K]]),hints:g.own.map(c=>c.s),sol:g.sol});
/* CPUの強さ：see=置かれた印にすぐ気づく割合、late=自分の番のたびに見落としへ気づく割合、
   slip=絞りこみを使わず選ぶ割合、hold=答えが1つになっても、すぐには動かない割合 */
const LV={1:{see:.16,late:.055,slip:.5,hold:.5},2:{see:.32,late:.1,slip:.22,hold:.25},3:{see:1,late:1,slip:0,hold:0}};
const CSS=`
body:has(.kuripu-bd){background:#e4ebf0;color:#2f3640;--ink:#2f3640;--cream:#fff;--plum:#f1f5f9;--mist:#51607a;--sand:#b4492a;--sub:#51607a;--sh:0 1px 2px #3f547329,0 6px 16px #3f547321;font-family:"LINE Seed JP","Zen Maru Gothic","Hiragino Sans",sans-serif}
body:has(.kuripu-bd) #sea{background:linear-gradient(#e3eaf3,#e7edf2)}body:has(.kuripu-bd) #sea>*,body:has(.kuripu-bd) #sea::after{display:none}
body:has(.kuripu-bd) .bar b{font-size:15px;color:var(--sub)}body:has(.kuripu-bd) .bar button{background:#fff;box-shadow:var(--sh)}body:has(.kuripu-bd) .bar button:active{background:#dbe4ec}
body:has(.kuripu-bd) .btn{background:#2f3640;color:#fff;border-radius:16px}body:has(.kuripu-bd) .btn:active{background:#4a5566}body:has(.kuripu-bd) .btn.sub{background:#fff;color:#2f3640;box-shadow:var(--sh)}body:has(.kuripu-bd) .btn.sub:active{background:#dbe4ec}
body:has(.kuripu-bd) .veil{background:#3f547366}body:has(.kuripu-bd) .rank{background:#fff}body:has(.kuripu-bd) .rank.me{background:#fbe3da}body:has(.kuripu-bd) .seg button{background:#fff}body:has(.kuripu-bd) .seg button.on{background:#2f3640;color:#fff}
body:has(.kuripu-bd) .pl i svg{color:#fff!important}body:has(.kuripu-bd) .pl.on i{box-shadow:0 0 0 2px #fff,0 0 0 4px #ea7751}
.kuripu-iro{position:absolute;right:62px;top:-48px;width:44px;height:44px;border-radius:50%;background:#fff;box-shadow:var(--sh);display:grid;grid-template-columns:12px 12px;gap:2px;place-content:center;transition:background .12s}.kuripu-iro:active{background:#dbe4ec}.kuripu-iro i{width:12px;height:12px;border-radius:4px}body:has(.kuripu-bd) .kuripu-tst{background:#2f3640;color:#fff;font-size:17px;top:auto;bottom:210px}
.kuripu-msg{flex:none;height:48px;margin:0 0 6px;display:grid;place-content:center;text-align:center;font-weight:800;font-size:17px;line-height:1.35;text-wrap:balance}.kuripu-msg b{font-size:23px;line-height:1.2;font-weight:800}.kuripu-msg span{font-size:14px;color:var(--sub);font-weight:700}
.kuripu-hint span,.kuripu-end span,.kuripu-list button{text-wrap:balance}.kuripu-top{flex:none;display:flex;gap:8px;align-items:stretch}.kuripu-top button{flex:none;width:64px;border-radius:18px;background:#fff;box-shadow:var(--sh);font-weight:700;font-size:12.5px;line-height:1.3;transition:background .12s}.kuripu-top button:active{background:#dbe4ec}
.kuripu-hint{flex:1;min-height:58px;display:flex;align-items:center;gap:10px;background:#fff;border-radius:18px;padding:6px 14px 6px 8px;box-shadow:var(--sh);font-weight:800;font-size:15.5px;line-height:1.35;word-break:keep-all;overflow-wrap:anywhere}.kuripu-hint small{display:block;font-size:12px;font-weight:700;color:var(--sub);line-height:1.4}.kuripu-hint i{flex:none;width:44px;height:44px;border-radius:50%;background:#e9eff5 center 46%/var(--z,150px) no-repeat}
.kuripu-t{display:flex;gap:12px;align-items:center;padding:9px 0;border-top:1px solid #2f364022}.kuripu-t>strong{flex:0 0 54px;text-align:center;line-height:1.2;font-size:15px}.kuripu-t>div{flex:1}.kuripu-t p{margin:3px 0;display:flex;align-items:center;gap:8px;font-weight:700;font-size:15px;line-height:1.3}.kuripu-t span{flex:0 0 86px;display:flex;gap:3px;align-items:center}.kuripu-t b{width:15px;height:15px;border-radius:5px}.kuripu-t em{font-style:normal}.kuripu-t i{width:34px;height:34px;background:center/120px no-repeat}.kuripu-tn{font-size:13.5px;line-height:1.5;margin:8px 0 12px;color:var(--mist)}
.kuripu-bd{flex:1;min-height:0;margin:2px -12px}.kuripu-bd svg{width:100%;height:100%;display:block}
.kuripu-new{animation:kuripu-in .34s cubic-bezier(.2,.8,.3,1) both}@keyframes kuripu-in{from{opacity:0;transform:translateY(-16px)}}
.kuripu-pick{animation:kuripu-pk .2s ease-out both}@keyframes kuripu-pk{from{opacity:0;transform:translateY(-7px)}}
.kuripu-info{flex:none;height:42px;margin:0 0 6px;font-size:13.5px;line-height:1.45;display:flex;flex-direction:column;justify-content:center;text-align:center;overflow:hidden}
.kuripu-info span{display:inline-flex;align-items:center;gap:3px;margin:0 5px;white-space:nowrap}.kuripu-info svg{width:17px;height:17px;vertical-align:middle}.kuripu-info i{display:inline-block;width:13px;height:13px;border-radius:4px;vertical-align:-2px;margin-right:2px}.kuripu-info .o,.kuripu-info .x{background:var(--c)}.kuripu-info .o{border-radius:50%}
.kuripu-pls{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:8px;flex:none;margin-bottom:8px}
.kuripu-pls button{height:58px;border-radius:18px;background:#fff;box-shadow:var(--sh);padding:4px 6px;display:flex;align-items:center;justify-content:center;transition:background .12s,box-shadow .16s}.kuripu-pls button:active{background:#dbe4ec}
.kuripu-pls .on{background:#fbe3da}.kuripu-pls .go{box-shadow:inset 0 0 0 2.5px #2f3640,var(--sh)}
.kuripu-pls .pl{gap:7px;font-size:14.5px;line-height:1.2;text-align:left;white-space:nowrap;font-weight:800}.kuripu-pls .pl i{width:36px;height:36px}.kuripu-pls small{font-size:12px;font-weight:700;color:var(--sub);white-space:nowrap}.kuripu-pls .go small{color:#2f3640}.kuripu-pls.four .pl{gap:4px;font-size:12.5px}.kuripu-pls.four .pl i{width:26px;height:26px}.kuripu-pls.four small{font-size:11.5px}
.kuripu-act{display:grid;grid-template-columns:minmax(0,1fr) 56px 56px 56px;gap:8px;flex:none}.kuripu-act .btn{min-height:56px;padding:4px 2px;font-size:12.5px;line-height:1.25}.kuripu-act .btn small{font-size:12px;font-weight:700}.kuripu-act [data-k=main]{font-size:19px;font-weight:800;line-height:1.2}.kuripu-act [data-k=main]:disabled{opacity:1;background:#c3cdd8;color:#51607a}.kuripu-act .btn.lit{box-shadow:inset 0 0 0 2.5px #2f3640,var(--sh)}.kuripu-act .w{grid-column:span 1}
.kuripu-end{flex:none}.kuripu-end div{display:flex;align-items:center;gap:8px;font-size:14px;line-height:1.3;margin:4px 0}.kuripu-end .pl{flex:0 0 88px}.kuripu-end .pl i{width:26px;height:26px}.kuripu-end .btn{width:100%;margin-top:6px;min-height:50px}
.kuripu-list{display:grid;grid-template-columns:1fr 1fr;gap:6px;max-height:46vh;overflow:auto;margin:10px 0}.kuripu-list button{min-height:46px;border-radius:12px;background:#fff;font-size:13px;line-height:1.25;padding:4px 6px;font-weight:700}
.kuripu-list .x{opacity:.55;text-decoration:line-through;font-weight:500}
@media(max-height:699px){.kuripu-t{padding:5px 0}.kuripu-t i{height:27px}.kuripu-tn{margin:5px 0 8px;font-size:13px;line-height:1.4}.kuripu-msg{height:40px;margin-bottom:4px;font-size:15.5px}.kuripu-msg b{font-size:19px}.kuripu-hint{min-height:50px}.kuripu-info{height:38px;margin-bottom:4px;font-size:13px}.kuripu-pls button{height:48px}.kuripu-pls{margin-bottom:6px}.kuripu-act .btn{min-height:48px}.kuripu-pls .pl i{width:30px;height:30px}}
`;
SEA.add({id:'kuripu',name:'クーリプティッド',kind:'board',icon:'ray',color:'var(--lilac)',people:'1〜5人',min:3,max:5,total:4,
rules:['海図のどこか1マスに、幻の生き物がいる。1人1つずつ別のヒントを持ち、全員のヒントに合うのはその1マスだけ。「○マス以内」は、その物のあるマスも入る。','自分のヒントは自分にしか見えない。丸は「いるかも」、四角は「ここにはいない」。印はうそなしで置く。はじめに全員が、順に四角を2つずつ置く。','質問する：マスを押し、下の相手を押す。相手は丸か四角で答える。四角なら、自分も「いない」マスに四角を1つ置く。自分に合わないマスを聞いてもよい。','Guessする：「答えはここだ」と思うマスを当てにいく。自分のヒントに合うマスに丸を置き（もう丸があれば、別の合うマスに置く）、ほかの人が順に答える。全員が丸なら勝ち。四角が出たら外れで、自分も四角を1つ置く。','四角のあるマスは、もう質問もGuessもできない。「メモ」で相手のヒントを絞りこめる。','「むずかしい」は、緑の目印と「〜でもない」のヒントが増える。'],
options:[{key:'hard',label:'ヒント',choices:[[0,'ふつう'],[1,'むずかしい']],def:0}],
make:(u,n,hard)=>{return raw(unpack(JSON.parse(JSON.stringify(pack(makeGame(u,n,hard)))),hard))}, // 検算用。本番と同じく、小さな形で配って組み立て直した物の、地図の生の値と画面の文だけを返す
async start(ctx){
const {rnd,el,auto,sfx,u}=ctx,n=ctx.n,me=ctx.me,hard=!!ctx.opts.hard,few=n==3?.6:1,ps=ctx.players().map(p=>({...p,color:PC[p.i%5]})),view=[...ps.slice(me),...ps.slice(0,me)].map(p=>p.i);
// 海図は1台だけが作って配る。全員が同じ物を受け取り、ヒントの集合は各端末で計算し直す
const g=unpack(await ctx.once(()=>pack(makeGame(u,n,hard))),hard),{own,cs,sol}=g;
const marks=[],at=XY.map(()=>[]),cube=XY.map(()=>false);let cur=0,turns=0,was=-1,sel=-1,hot=-1,res=null,phase='bot',dim=true,autoMemo=true,fresh=null,ended=false;
const log=[];ctx.debug={raw:raw(g),first:-1,log,ids:own.map(c=>c.id)}; // 検査用の記録。画面には出さない
const note=XY.map(()=>0),strike=ps.map(()=>new Set);
const truth=(p,i)=>!!has(own[p].m,i),said=(p,i)=>at[i].some(m=>m.p==p);
function mark(p,i){const m={p,i,yes:truth(p,i),k:marks.length};marks.push(m);at[i].push(m);log.push(['mark',p,i,m.yes]);if(!m.yes)cube[i]=true;fresh=m;sfx(m.yes?'good':'play');return m.yes}
/* ---- CPUの頭：自分のヒントと、気づいた印だけから考える ---- */
const fits=(c,ms)=>ms.every(m=>!!has(c.m,m.i)==m.yes);
// 気づいた印の覚え。親の端末のCPUの頭の中だけにある（進行の状態ではない。親が替わったら作り直す）
const mind=ps.map(()=>({at:0,see:new Set}));
function look(p){const lv=LV[ctx.lvOf(p)],m=mind[p];marks.forEach(x=>{if(!m.see.has(x.k)&&(x.k>=m.at?u.random()<lv.see*(lv.see<1?few:1):u.random()<lv.late*(lv.late<1?few:1)))m.see.add(x.k)});m.at=marks.length;return m.see}
// 気づいた印に合うヒントの組を数える。w=マスごとの重み。full の時は J[相手][ヒント][マス] も作る
function think(p,seen,full){const L=[];for(let q=0;q<n;q++)if(q!=p){const ms=marks.filter(m=>m.p==q&&seen.has(m.k));L.push({q,l:u.shuffle(cs.filter(c=>c.id!=own[p].id&&fits(c,ms)))})}
L.sort((a,b)=>a.l.length-b.l.length);const w=new Float64Array(N),M=L.map(x=>x.l.map(c=>c.m)),z=M.length,J=full&&M.map(l=>new Float64Array(l.length*N)),ix=[0,0,0,0];let left=full?3e6:6e6;
const rec=(k,a,b,c,d)=>{if(k==z){const t=pc(a)+pc(b)+pc(c)+pc(d);if(t==1){const s=a?31-Math.clz32(a):b?63-Math.clz32(b):c?95-Math.clz32(c):127-Math.clz32(d);w[s]++;if(J)for(let j=0;j<z;j++)J[j][ix[j]*N+s]++}return}
const l=M[k];for(let i=0;i<l.length;i++){if(--left<0)return;const m=l[i],e=a&m[0],f=b&m[1],g=c&m[2],h=d&m[3];if(e|f|g|h){ix[k]=i;rec(k+1,e,f,g,h)}}};
const o=own[p].m;rec(0,o[0],o[1],o[2],o[3]);
return{w,cut:left<0,L,J,left:Object.fromEntries(L.map(x=>[x.q,x.l.length]))}}
const all=f=>[...Array(N).keys()].filter(f);
function cpuCube(p){const l=u.shuffle(all(i=>!truth(p,i)&&!cube[i])),lv=ctx.lvOf(p);if(!l.length)return -1;if(lv==1)return l[0];
const ms=marks.filter(m=>m.p==p),rest=cs.filter(c=>fits(c,ms));let b=l[0],bv=-1;l.slice(0,lv==3?N:5).forEach(i=>{const v=rest.filter(c=>!has(c.m,i)).length;if(v>bv){bv=v;b=i}});return b}
// さがすマスにもう自分の丸がある時に置く、別の丸。手がかりの少ないマスをえらぶ
function cpuDisc(p,l){l=u.shuffle(l);const lv=ctx.lvOf(p);if(lv==1)return l[0];const ms=marks.filter(m=>m.p==p),r=cs.filter(c=>fits(c,ms));let b=l[0],bv=-1;l.slice(0,lv==3?N:8).forEach(i=>{const v=r.filter(c=>has(c.m,i)).length;if(v>bv){bv=v;b=i}});return b}
function plan(p){const lvn=ctx.lvOf(p),lv=LV[lvn],seen=look(p),T=think(p,seen,lvn==3),{w,cut,left}=T,cand=all(i=>w[i]&&!cube[i]),qs=i=>ps.map((_,q)=>q).filter(q=>q!=p&&!said(q,i));
if(lvn==3&&cand.length)return deep(p,T,cand,qs);
if(turns>=n&&cand.length==1&&!cut&&u.random()>=lv.hold)return{k:'search',i:cand[0]};
const ok=(u.random()<lv.slip?all(i=>!cube[i]&&truth(p,i)):cand).filter(i=>qs(i).length);
if(!ok.length){if(cand.length)return{k:'search',i:u.pick(cand)};const o=all(i=>!cube[i]&&qs(i).length);if(!o.length)return{k:'search',i:u.pick(all(i=>!cube[i]&&truth(p,i)))};const i=u.pick(o);return{k:'ask',i,q:u.pick(qs(i))}}
let t=0;ok.forEach(i=>t+=w[i]+.01);let x=u.random()*t,i=ok[0];for(const j of ok){x-=w[j]+.01;if(x<=0){i=j;break}}
const Q=qs(i).sort((a,b)=>left[b]-left[a]);return{k:'ask',i,q:u.random()<.7?Q[0]:u.pick(Q)}}
/* つよい：正解らしさの高いマスは自分でさがし、そうでなければ、答えを聞いた後に候補がいちばん絞れる質問をえらぶ */
const ent=a=>{let t=0,s=0;for(const x of a)t+=x;if(!t)return 0;for(const x of a)if(x)s-=x/t*Math.log2(x/t);return s};
const GO=.34; // これより当たりそうなら、さがす
function deep(p,{w,L,J},cand,qs){let t=0;for(const x of w)t+=x;const top=cand.reduce((a,b)=>w[b]>w[a]?b:a);
// 1周目は、全員に1回は番が回るように、さがさず質問だけにする（ほかの強さも同じ）
if(turns>=n&&w[top]/t>=GO||!cand.some(i=>qs(i).length))return{k:'search',i:top};
const H0=ent(w);let b=null;L.forEach(({q,l},j)=>{const S=J[j];for(let i=0;i<N;i++){if(cube[i]||said(q,i))continue;const y=new Float64Array(N);let ty=0;l.forEach((c,h)=>{if(has(c.m,i))for(const s of cand)y[s]+=S[h*N+s]});for(const s of cand)ty+=y[s];const pr=ty/t;if(!pr||pr==1&&!w[i])continue;
const no=w.map((x,s)=>x-y[s]),v=H0-pr*ent(y)-(1-pr)*ent(no)-(1-pr)*.12+u.random()*.01;if(!b||v>b.v)b={v,k:'ask',i,q}}});
return b?{k:'ask',i:b.i,q:b.q}:{k:'search',i:top}}
/* ---- 画面 ---- */
const root=ctx.root,TX=8.5*SQ*S/2,TY=16.5*S/2*KY+4.7,bw=358,bh=348,bx=TX-bw/2,by=TY-bh/2+3;
// ヒントの絵。文に出てくる最初の物を1つ見せる
const hintPic=t=>{const k=[['クラゲ','jelly'],['サメ','shark'],['沈没船','s1'],['いかり','a1'],...TN.map((x,i)=>[x,'t'+i]),...CN.map((x,i)=>[x+'目印','c'+i])].map(([w,n])=>[t.indexOf(w),n]).filter(x=>x[0]>=0).sort((a,b)=>a[0]-b[0])[0];return k&&k[1][0]=='c'?`background:${CC[k[1][1]]};transform:scale(.62)`:k?`background-image:url(${IMG(k[1])});--z:${k[1][0]=='t'?112:158}px`:''};
root.innerHTML=`<style id="css-kuripu">${CSS}</style><button class="kuripu-iro" data-k="iro" aria-label="盤の色を変える"></button><div class="kuripu-msg"></div><div class="kuripu-top"><div class="kuripu-hint"><i></i><span><small>あなたのヒント</small>${own[me].s.replace('、','、<wbr>')}</span></div><button data-k="list">条件<br>一覧</button></div><div class="kuripu-bd"><svg viewBox="${bx} ${by} ${bw} ${bh}"><g data-s></g><g data-d transform="scale(1 ${KY})"></g><g data-l></g><g data-r transform="scale(1 ${KY})"></g><g data-p></g></svg></div><div class="kuripu-pls"></div><div class="kuripu-info"></div><div class="kuripu-act"></div>`;
const $=s=>root.querySelector(s),svg=$('svg');if(n==5)$('.kuripu-pls').classList.add('four');
const cor=(i,k,s=S)=>{const a=Math.PI/180*(60*k-90);return[XY[i].x+s*Math.cos(a),XY[i].y+s*Math.sin(a)]},pts=(i,s)=>[0,1,2,3,4,5].map(k=>cor(i,k,s).map(v=>v.toFixed(1)).join()).join(' ');
const pic=(name,x,y,s,c,o='')=>`<g transform="translate(${x-s/2} ${y-s/2}) scale(${s/100})" style="color:${c}" fill="currentColor" ${o}>${SEA.P[name]}</g>`;
// 集まりのふち。となりが外側の辺だけをつなぐ
const rim=(inn,s)=>{let d='';for(let i=0;i<N;i++)if(inn(i))for(let k=0;k<6;k++){const a=Math.PI/180*(60*k-60),x=XY[i].x+SQ*S*Math.cos(a),y=XY[i].y+SQ*S*Math.sin(a),j=NB[i].find(j=>Math.hypot(XY[j].x-x,XY[j].y-y)<2);if(j!=null&&inn(j))continue;const [p,q]=[cor(i,k,s),cor(i,k+1,s)];
d+=`M${p.map(v=>v.toFixed(1))}L${q.map(v=>v.toFixed(1))}`;
for(const [kk,pt] of [[k-1,p],[k+1,q]]){const b=Math.PI/180*(60*kk-60),X=XY[i].x+SQ*S*Math.cos(b),Y=XY[i].y+SQ*S*Math.sin(b),m=NB[i].find(j=>Math.hypot(XY[j].x-X,XY[j].y-Y)<2);if(m!=null&&inn(m)){const c=kk<k?cor(i,k):cor(i,k+1),v=[XY[m].x-XY[i].x,XY[m].y-XY[i].y],l=Math.hypot(...v),h=(S-s)*SQ/2;d+=`M${pt.map(v=>v.toFixed(1))}L${(pt[0]+v[0]/l*h).toFixed(1)},${(pt[1]+v[1]/l*h).toFixed(1)}`}}}return d};
const im=(k,x,y,z=1,o='')=>`<image href="${IMG(k)}" x="${(x-40*z).toFixed(1)}" y="${(y-40*z).toFixed(1)}" width="${80*z}" height="${80*z}" ${o}/>`,Y=i=>XY[i].y*KY,busy=i=>g.L.includes(i)||g.zs.includes(i)||g.zb.includes(i);
function base(){
$('.kuripu-iro').innerHTML=TC.slice(0,5).filter((_,i)=>i!=1).map(c=>`<i style="background:${c}"></i>`).join('');$('.kuripu-hint i').style.cssText=hintPic(own[me].s);
$('[data-s]').innerHTML=`<image href="${IMG('tray')}" x="${TX-191.2}" y="${TY-183.6}" width="382.4" height="367.2"/>`+XY.map((c,i)=>im((busy(i)?'u':'t')+g.t[i],c.x,Y(i))).join('');
$('[data-l]').innerHTML=lines()+g.zs.map(i=>beast('jelly',i)).join('')+g.zb.map(i=>beast('shark',i)).join('')+g.L.map((i,k)=>im((k<g.K?'s':'a')+k%g.K,XY[i].x,Y(i),1,`data-mark="${k}"`)).join('')}
const za=rim(i=>g.A.includes(i),17.2),zb=rim(i=>g.B.includes(i),17.2);
// クラゲとサメは、目印のあるマスでは左上へ小さく寄せる
const beast=(k,i)=>{const L=g.L.includes(i);return im(k,XY[i].x-(L?9:0),Y(i)-(L?8:0),L?.66:1)};
const lines=()=>`<g transform="scale(1 ${KY})" fill="none" stroke-linecap="round"><path transform="translate(-1 1.6)" d="${za}" stroke="#3f5473" stroke-opacity=".34" stroke-width="3.4"/><path d="${za}" stroke="#fff" stroke-width="3"/><path d="${zb}" stroke="#33475f" stroke-width="3.1" stroke-dasharray="3.6 4.4"/></g>`;
base();
const token=(m,x,y,z)=>`<g class="${m==fresh?'kuripu-new':''}">${im((m.yes?'o':'x')+m.p%5,x,y,z)}</g>`;
const POS=[[],[[0,1]],[[-7.5,1],[7.5,1]],[[-7.5,5],[7.5,5],[0,-5]],[[-7.5,5],[7.5,5],[-7.5,-5],[7.5,-5]],[[-8,6],[8,6],[-8,-6],[8,-6],[0,0]]],COR=[[8,6.5],[-8,6.5],[8,-6],[-8,-6],[0,0]];
function board(){let s='';
if(dim&&!ended)for(let i=0;i<N;i++)if(!truth(me,i))s+=`<polygon points="${pts(i,S)}" fill="#eef3f8" opacity=".46"/>`;
$('[data-d]').innerHTML=s;s='';let q='';
if(ended)s+=im('win',XY[sol].x,Y(sol));
else{if(sel>=0){for(const d of [3,2,1])q+=`<path d="${rim(i=>D[sel][i]<=d,S)}" stroke="#2f3640" stroke-width="1.7" stroke-dasharray="1.6 3" stroke-linecap="round" opacity="${.85-d*.14}" fill="none"/>`;s+=im('ring',XY[sel].x,Y(sel),1,sel==was?'':'class="kuripu-pick"')}if(hot>=0)s+=im('hot',XY[hot].x,Y(hot))}was=sel;
at.forEach((a,i)=>[...a.keys()].map(k=>{const b=busy(i),[x,y]=b?COR[k%5]:POS[Math.min(5,a.length)][k%5];return[y,token(a[k],XY[i].x+x,Y(i)+y,a.length==1&&!b?1:a.length>2||b?.64:.74)]}).sort((a,b)=>a[0]-b[0]).forEach(t=>s+=t[1]));
note.forEach((v,i)=>{if(v)s+=`<text x="${XY[i].x+10}" y="${Y(i)-3}" text-anchor="middle" font-size="14" font-weight="800" fill="#2f3640" stroke="#fff" stroke-width="3.5" paint-order="stroke">${['','?','×','◎'][v]}</text>`});
$('[data-r]').innerHTML=q;$('[data-p]').innerHTML=s;fresh=null}
const rest=q=>{const ms=marks.filter(m=>m.p==q);return cs.filter(c=>c.id!=own[me].id&&!strike[q].has(c.id)&&(!autoMemo||fits(c,ms)))};
const canAsk=q=>q!=me&&phase=='turn'&&sel>=0&&!cube[sel]&&!said(q,sel);
function info(){const i=sel>=0?sel:hot;if(i<0)return `<div>${TN.map((t,k)=>`<span><i style="background:${TC[k]}"></i>${t}</span>`).join('')}</div><div><span>白い線＝クラゲ</span><span>紺の点線＝サメ</span></div>`;
const k=g.L.indexOf(i),z=g.A.includes(i)?0:g.B.includes(i)?1:-1;return `<div><b>${TN[g.t[i]]}${z<0?'':`・${ZN[z]}の縄張り`}${k<0?'':`・${CN[k%g.K]}${LN[k/g.K|0]}`}</b>${sel>=0?'　点線は1・2・3マス先':''}</div><div>${at[i].length?at[i].map(m=>`<span><i class="${m.yes?'o':'x'}" style="--c:${ps[m.p].color}"></i>${ps[m.p].name}${m.yes?'○':'×'}</span>`).join(''):'まだ印はない'}</div>`}
function paint(){if(auto)return;board();if(ended)return;
$('.kuripu-pls').innerHTML=view.slice(1).map(q=>[ps[q],q]).map(([p,q])=>canAsk(q)?`<button class="go" data-q="${q}">${ctx.plHTML(p,false,'に聞く')}</button>`:`<button class="${q==cur?'on':''}" data-m="${q}">${ctx.plHTML(p,q==cur,q!=me?`候補${rest(q).length}`:phase=='turn'||phase=='cube'||phase=='disc'?'番です':'　')}</button>`).join('');
$('.kuripu-info').innerHTML=info();
const c=phase=='cube'||phase=='disc',ok=sel>=0&&(c?spots.includes(sel):!cube[sel]&&phase=='turn'&&truth(me,sel));
const no=phase=='turn'&&sel>=0&&!ok,main=c?phase=='cube'?'四角を置く':'丸を置く':`Guessする<br><small>${no?cube[sel]?'四角があるので不可':'自分のヒントに合わない':'このマスが答え！'}</small>`;
$('.kuripu-act').innerHTML=`<button class="btn" data-k="main" ${ok?'':'disabled'}>${main}</button>${c?'<button class="btn sub" data-k="any">おま<br>かせ</button>':`<button class="btn sub" data-k="note" ${sel<0?'disabled':''}>印<br>?×◎</button>`}<button class="btn sub ${dim?'lit':''}" data-k="dim" aria-pressed="${dim}">うすく<br><small>${dim?'オン':'オフ'}</small></button><button class="btn sub" data-k="memo">メモ</button>`}
const say=t=>{if(!auto)$('.kuripu-msg').innerHTML=t.startsWith('あなたの番。')?`<b>あなたの番</b><span>${t.slice(6)}</span>`:t},step=async(t,ms=850)=>{say(t);paint();await ctx.wait(ms)};
const act=()=>new Promise(r=>res=r),fire=x=>{if(res){const f=res;res=null;f(x)}};
// ヒントの種類を距離ごとにまとめた早見表。いつでも開ける
function terms(){const I=n=>`<i style="background-image:url(${IMG({ship:'s1',anchor:'a1'}[n]||n)})"></i>`,dot=k=>`<b style="background:${CC[k]}"></b>`,row=(d,l)=>`<div class="kuripu-t"><strong>${d}</strong><div>${l.map(x=>`<p>${x}</p>`).join('')}</div></div>`;
const v=el(`<div class="veil" data-m><div class="sheet"><h3>条件一覧</h3>${row('その<br>マス',[`<span>${TC.map(c=>`<b style="background:${c}"></b>`).join('')}</span>地形2つのどちらか`])}${row('1マス<br>以内',[`<span>${TC.map(c=>`<b style="background:${c}"></b>`).join('')}</span>地形1つ`,`<span>${I('jelly')}${I('shark')}</span>どちらかの縄張り`])}${row('2マス<br>以内',[`<span>${I('jelly')}</span>クラゲの縄張り`,`<span>${I('shark')}</span>サメの縄張り`,`<span>${I('ship')}</span>沈没船`,`<span>${I('anchor')}</span>いかり`])}${row('3マス<br>以内',[`<span>${CC.slice(0,g.K).map((_,k)=>dot(k)).join('')}</span><em>同じ色の目印<br>（${CN.slice(0,g.K).map(c=>c[0]).join('・')}）</em>`])}<p class="kuripu-tn">その物があるマス自身も「以内」に入ります。${hard?'<br><strong>むずかしい：</strong>どれも「〜ではない」形もあります。':''}<br>同じヒントを持つ人はいません。</p><button class="btn" style="width:100%">とじる</button></div></div>`);
v.onclick=e=>{if(e.target==v||e.target.closest('.btn'))v.remove()};document.body.append(v)}
function memo(q=view[1]){const v=el('<div class="veil" data-m><div class="sheet"></div></div>'),s=v.firstElementChild;const draw=()=>{const y=rest(q),ids=new Set(y.map(c=>c.id)),l=[...y,...cs.filter(c=>c.id!=own[me].id&&!ids.has(c.id))];
s.innerHTML=`<h3>相手のヒントの候補</h3><div class="seg">${view.slice(1).map(i=>`<button data-q="${i}" class="${q==i?'on':''}">${ps[i].name}</button>`).join('')}</div><p style="margin:8px 0 0;font-size:14px;text-align:center">${ps[q].name}の候補は${y.length}個。押すと自分で消せる</p><div class="kuripu-list">${l.map(c=>`<button data-c="${c.id}" class="${ids.has(c.id)?'':'x'}">${c.s}</button>`).join('')}</div><div class="row"><button class="btn sub" style="font-size:15px;padding:4px;white-space:nowrap" data-a>自動で消す：${autoMemo?'オン':'オフ'}</button><button class="btn" data-x>とじる</button></div>`;
s.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{q=+b.dataset.q;sfx('select');draw()});s.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{const c=+b.dataset.c,top=s.querySelector('.kuripu-list').scrollTop;strike[q].has(c)?strike[q].delete(c):strike[q].add(c);draw();s.querySelector('.kuripu-list').scrollTop=top});
s.querySelector('[data-a]').onclick=()=>{autoMemo=!autoMemo;draw()};s.querySelector('[data-x]').onclick=()=>{v.remove();paint()}};draw();document.body.append(v)}
ctx.on(root,'click',e=>{const b=e.target.closest('button');if(!b||b.disabled||ended)return;const d=b.dataset;if(d.q)return fire({k:'ask',q:+d.q});if(d.m){if(+d.m!=me){sfx('select');memo(+d.m)}return}
if(d.k=='iro'){setIro((iro+1)%IRO.length);ps.forEach(p=>p.color=PC[p.i%5]);sfx('select');base();paint();const t=el(`<div class="toast kuripu-tst">${iro?iro+'　':''}${IRO[iro].n}</div>`);document.querySelectorAll('.kuripu-tst').forEach(e=>e.remove());document.body.append(t);setTimeout(()=>t.remove(),900)}else if(d.k=='dim'){dim=!dim;sfx('select');paint()}else if(d.k=='list'){sfx('select');terms()}else if(d.k=='memo'){sfx('select');memo()}else if(d.k=='note'){note[sel]=(note[sel]+1)%4;sfx('select');paint()}else if(d.k)fire({k:d.k})});
ctx.on(svg,'click',e=>{if(ended)return;const m=svg.getScreenCTM();if(!m)return;const x=(e.clientX-m.e)/m.a,y=(e.clientY-m.f)/m.d/KY;let b=-1,bd=24;XY.forEach((c,i)=>{const h=Math.hypot(c.x-x,c.y-y);if(h<bd){bd=h;b=i}});if(b<0)return;sel=b==sel?-1:b;sfx('select');
if(phase=='cube'&&sel>=0)say(cube[sel]?'四角のあるマスには置けない':truth(me,sel)?'自分のヒントに合うので、ここには置けない':'「四角を置く」で決まり');if(phase=='disc'&&sel>=0)say(cube[sel]?'四角のあるマスには置けない':!truth(me,sel)?'自分のヒントに合わないので、丸は置けない':said(me,sel)?'もう自分の丸がある。別のマスをえらぶ':'「丸を置く」で決まり');if(phase=='turn')say(sel<0?'あなたの番。まずマスを押そう':cube[sel]?'四角のあるマスは、もうえらべない':'あなたの番。聞く相手をえらぶか、答えだと思うならGuess');paint()});
/* ---- 進行 ---- */
let spots=[];
const ask=async(p,ui,cpu)=>{const v=await ctx.decide(p,ui,cpu);if(p==me){phase='bot';spots=[];res=null;sel=-1}return v};
async function choose(ph,msg,l){phase=ph;spots=l;sel=hot=-1;sfx('turn');say(msg);paint();for(;;){const a=await act();let i=-1;if(a.k=='any')i=u.pick(l);else if(a.k=='main'&&l.includes(sel))i=sel;if(i>=0)return i}}
async function giveCube(p,msg){const l=all(i=>!truth(p,i)&&!cube[i]);if(!l.length)return;if(p!=me){say(`${ps[p].name}が四角を置く場所をえらんでいる`);paint()}
let i=await ask(p,()=>choose('cube',msg||'自分のヒントで「いない」マスに、四角を1つ置く',l),()=>cpuCube(p));if(!l.includes(i))i=l[0];
log.push(['cube',p]);mark(p,i);await step(`${ps[p].name}が四角を置いた`,p==me?350:650)}
async function giveDisc(p,at0){const l=all(i=>i!=at0&&truth(p,i)&&!cube[i]&&!said(p,i));if(!l.length)return;
let i=await ask(p,()=>choose('disc','そこにはもう自分の丸がある。別の合うマスに丸を1つ置く',l),()=>cpuDisc(p,l));if(!l.includes(i))i=l[0];
log.push(['disc',p]);mark(p,i);await step(`${ps[p].name}が別のマスにも丸を置いた`,p==me?350:650);hot=at0}
async function turnUI(){phase='turn';sfx('turn');say(sel<0?'あなたの番。まずマスを押そう':'あなたの番。聞く相手をえらぶか、答えだと思うならGuess');paint();for(;;){const a=await act();if(sel<0||cube[sel])continue;if(a.k=='ask'&&canAsk(a.q))return{k:'ask',i:sel,q:a.q};if(a.k=='main'&&truth(me,sel))return{k:'search',i:sel}}}
// 受け取った手が規則に合うか。合わなければ、できる手の最初の1つにする
function legal(p,a){const ok=i=>Number.isInteger(i)&&i>=0&&i<N&&!cube[i];if(a&&ok(a.i)&&(a.k=='search'&&truth(p,a.i)||a.k=='ask'&&ps[a.q]&&a.q!=p&&!said(a.q,a.i)))return a;return{k:'search',i:all(i=>!cube[i]&&truth(p,i))[0]}}
const first=rnd(n);ctx.debug.first=first;paint();
for(let k=0;k<2;k++)for(let j=0;j<n;j++){cur=(first+j)%n;await giveCube(cur,`${k+1}つ目の四角：ヒントに合わないマスをえらぶ`)}
let win=-1;
// どの手番でも印が1つは増え、正解のマスには四角が置かれないので、必ずだれかの発見で終わる
for(;;turns++){const p=cur=(first+turns)%n;fresh=null;hot=-1;if(p!=me){say(`${ps[p].name}の番`);paint()}
const a=legal(p,await ask(p,turnUI,async()=>{await ctx.wait(350);return plan(p)}));hot=a.i;log.push([a.k,p,a.i,a.q]);
if(a.k=='ask'){if(p!=me)await step(`${ps[p].name}が${ps[a.q].name}に質問。「ここにいそう？」`,900);const y=mark(a.q,a.i);await step(`${ps[a.q].name}は${y?'丸。いるかもしれない':'四角。ここにはいない'}`,1000);hot=-1;if(!y)await giveCube(p)}
else{const had=said(p,a.i);if(!had)mark(p,a.i);await step(`${ps[p].name}がGuess！「答えはここだ」`,1000);if(had)await giveDisc(p,a.i);let ok=true;for(let j=1;j<n;j++){const q=(p+j)%n;if(said(q,a.i))continue;ok=mark(q,a.i);await step(`${ps[q].name}は${ok?'丸':'四角。ここにはいなかった'}`,ok?750:1100);if(!ok)break}
if(ok){win=p;log.push(['win',p,a.i]);break}sfx('bad');hot=-1;await giveCube(p)}}
ended=true;sel=hot=-1;document.querySelectorAll('.veil[data-m]').forEach(e=>e.remove());paint();
if(!auto){say(`${ps[win].name}が見つけた。答えは金色のマス`);sfx(win==me?'win':'good');
// 答え合わせは自分の画面だけの待ち。進行には関わらない
['.kuripu-top','.kuripu-info','.kuripu-act'].forEach(s=>$(s).remove());const e=el(`<div class="kuripu-end">${view.map(q=>`<div>${ctx.plHTML(ps[q])}<span>${own[q].s}</span></div>`).join('')}<button class="btn">結果へ</button></div>`);$('.kuripu-pls').replaceWith(e);await new Promise(r=>e.querySelector('.btn').onclick=r)}
const rows=[ps[win],...ps.filter(p=>p.i!=win)].map((p,i)=>({seat:p.i,name:p.name,score:i?'':'発見',me:p.me,rank:i?2:1}));
ctx.result({title:win==me?'あなたが見つけた':`${ps[win].name}が見つけた`,rows,note:`${turns+1}手目で決着<br>`+ps.map((p,q)=>`${p.name}：${own[q].s}`).join('<br>')});
if(auto&&SEA.last)SEA.last.stat={turns:turns+1,win,ok:own.every(c=>has(c.m,sol))}
}})})();
