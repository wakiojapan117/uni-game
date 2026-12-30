/* カータン：海図にすみかを広げる。規則・CPU・画面を1ファイルに */
(()=>{
const SQ=Math.sqrt(3),U=40,NM=['海藻','サンゴ','魚','貝','岩'],AN=[0,1,3,2,4,5],COL=['#d8efdc','#fbdde1','#d9ebf8','#fbefc9','#e6eaf0'],INKS=['#2f7f55','#b83f58','#2c6fa8','#8a6410','#5a6680'],PC=['#ea7751','#2b93a3','#8877bc','#4a515c','#8ccf7a','#8a5a44'];// 5人目の緑だけ明るいので、上にのせる字は濃い色にする
const onC=c=>c==PC[4]?'#1f3d1a':'#fff';
// 資源の番号＝画面の並び順。0木 1土 2羊(魚) 3麦(貝) 4鉄。AN は絵のファイル番号（絵は貝が2、魚が3）
const COST={road:[1,1,0,0,0],house:[1,1,1,1,0],city:[0,0,0,2,3],dev:[0,0,1,1,1]},LAB={road:'道',house:'家',city:'街',dev:'カード'};
const DN={k:'サメ退治',v:'1点',r:'道2本',y:'資源2枚',m:'ひとりじめ'},DT={k:'サメを動かし、となりの人から1枚もらう',v:'持っているだけで1点',r:'道を2本、ただで置く',y:'好きな資源を2枚もらう',m:'資源を1種類えらび、全員の手持ちを全部もらう'};
const sum=a=>a.reduce((x,y)=>x+y,0),pip=n=>n?6-Math.abs(7-n):0;
// 絵はBlenderで描いた部品（img/katan/）。カメラの傾き40度・平行投影なので、マスごとに並べてもつながって見える
const IMG=n=>`img/katan/${n}.webp?v=12301332`,US=36.6,CS=.76604,SN=.64279,TOPY=20;
const RI=r=>IMG('m'+AN[r]);
const pxAt=(cx,cy)=>(x,y,z=.24)=>[cx+x/40*US,cy+y/40*CS*US-z*SN*US-TOPY];
const SP={"h4":[22.38,30.66,14.03,14.79],"c4":[30.8,33.44,19.16,17.52],"r40":[13.67,25.0,7.96,12.46],"r41":[26.33,18.33,14.15,9.13],"r42":[25.67,18.33,14.0,9.13],"h5":[22.38,30.98,14.28,14.79],"c5":[31.09,34.03,19.69,17.52],"r50":[17.67,25.67,8.92,12.75],"r51":[27.33,19.0,14.11,9.08],"r52":[27.67,19.0,14.29,9.08],"d0":[15.75,13.25,8.06,6.51],"y0":[12,19.25,6.24,9.51],"y1":[21.5,14.5,11.15,7.26],"y2":[21.5,14.5,11.06,7.26],"w00":[32.25,32.5,1.24,16.27],"w01":[35.75,37.25,17.65,29.02],"w02":[35.75,37.25,19.31,29.02],"w03":[32.0,32.75,31.72,16.52],"w04":[35.5,37.5,19.13,8.52],"w05":[35.75,37.25,17.54,8.27],"w10":[36.25,42.75,5.49,21.48],"w11":[44.5,41.75,22.15,29.23],"w12":[44.25,41.5,25.06,28.98],"w13":[34.5,43.0,31.72,21.73],"w14":[45.0,41.75,25.13,12.73],"w15":[44.75,41.5,22.04,12.73],"w20":[31.5,32.5,1.24,16.44],"w21":[35.5,36.75,17.4,28.44],"w22":[35.75,37.0,19.31,28.69],"w23":[31.5,32.75,31.22,16.44],"w24":[35.5,37.0,19.13,8.44],"w25":[35.5,37.0,17.54,8.44],"s0":[63.67,58.0,33.25,29.13],"s1":[63.67,58.33,33.11,29.13],"s2":[63.67,58.33,33.29,29.13],"s3":[64.0,58.33,33.48,29.13],"s4":[63.67,58.33,33.33,29.13],"s5":[63.33,58.33,33.19,29.46],"q0":[42.67,34.67,21.71,17.13],"q1":[41.67,33.67,21.59,16.75],"q2":[41.33,33.67,21.11,16.75],"q3":[42.0,33.67,21.29,16.75],"q4":[42.67,33.67,21.81,16.75],"q5":[34.33,29.0,18.0,14.75],"h0":[22.38,30.66,14.03,14.79],"c0":[30.8,33.44,19.16,17.52],"r00":[13.67,25.0,7.96,12.46],"r01":[26.67,18.33,14.15,9.13],"r02":[25.67,18.33,14.0,9.13],"h1":[22.38,30.66,14.28,14.79],"c1":[30.8,33.44,19.4,17.52],"r10":[16.33,25.33,8.59,12.75],"r11":[27.33,18.67,14.11,9.08],"r12":[27.33,19.0,14.29,9.08],"h2":[22.08,30.66,13.94,14.75],"c2":[30.8,33.44,19.36,17.49],"r20":[15.0,25.33,8.52,12.75],"r21":[26.67,18.67,14.37,9.08],"r22":[26.33,18.67,14.25,9.37],"h3":[22.08,30.66,13.9,14.7],"c3":[31.09,34.32,19.32,17.74],"r30":[18.0,25.67,9.15,12.7],"r31":[28.0,19.0,14.33,9.37],"r32":[28.33,19.0,14.85,9.37],"shark":[34.33,35.0,17.04,17.7],"p0":[32.33,26.0,16.59,12.99],"p1":[30.67,26.0,16.11,12.99],"p2":[30.67,26.0,15.96,12.66],"p3":[31.33,25.67,16.48,12.66],"p4":[31.67,26.0,16.33,12.66],"p5":[29.0,25.0,15.52,12.66]};
const ri=r=>`<img class="katan-ri" src="${RI(r)}" alt="">`;
const BI={trade:'<svg viewBox="-16 -16 32 32" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M-11 -5H10L4 -11M11 6H-10L-4 12"/></svg>'};
const bi=(k,c)=>k=='trade'?BI.trade:`<img src="${IMG({road:'r'+c+'1',house:'h'+c,city:'c'+c,dev:'card'}[k])}" alt="">`;
/* 盤の形。2〜4人は19マス・54の角・72の辺、5〜6人は拡張版の30マス（3-4-5-6-5-4-3）・80の角・109の辺 */
const shape=HX=>{const V=[],E=[];
HX.forEach((h,i)=>{for(let k=0;k<6;k++){const a=Math.PI/180*(60*k-90),x=h.x+U*Math.cos(a),y=h.y+U*Math.sin(a);let j=V.findIndex(v=>Math.hypot(v.x-x,v.y-y)<2);if(j<0)j=V.push({x,y,h:[],e:[],n:[]})-1;V[j].h.push(i);h.v.push(j)}
for(let k=0;k<6;k++){const a=h.v[k],b=h.v[(k+1)%6];let j=E.findIndex(e=>e.a==a&&e.b==b||e.a==b&&e.b==a);if(j<0){j=E.push({a,b,h:[],x:(V[a].x+V[b].x)/2,y:(V[a].y+V[b].y)/2})-1;V[a].e.push(j);V[b].e.push(j);V[a].n.push(b);V[b].n.push(a)}E[j].h.push(i);h.e.push(j)}});
HX.forEach(h=>h.n=HX.map((o,i)=>i).filter(i=>{const d=Math.hypot(HX[i].x-h.x,HX[i].y-h.y);return d>1&&d<SQ*U+2}));
// 端末ごとの小数のずれで港の順が変わらないよう、丸めてから角度を出す
const ang=e=>Math.atan2(Math.round(e.y)||0,Math.round(e.x)||0);
return{HX,V,E,COAST:E.map((e,i)=>i).filter(i=>E[i].h.length==1).sort((a,b)=>ang(E[a])-ang(E[b])),other:(e,v)=>E[e].a==v?E[e].b:E[e].a}};
const hs19=[];for(let r=-2;r<=2;r++)for(let q=-2;q<=2;q++)if(Math.abs(q+r)<=2)hs19.push({x:SQ*(q+r/2)*U,y:1.5*r*U,q,r,v:[],e:[]});
const SMALL=shape(hs19),BIG=shape([3,4,5,6,5,4,3].flatMap((w,r)=>[...Array(w).keys()].map(h=>({x:SQ*(h-(w-1)/2)*U,y:1.5*(r-3)*U,v:[],e:[]}))));
/* 拡張版（5〜6人用）の決まり。説明書の図のとおり
 港：[マスの番号, 辺]。辺は0右上 1右 2右下 3左下 4左 5左上。数字札：文字A〜Zcの順に、角のマスから左回りのうずまきで置く */
const PORT6=[[0,5],[1,0],[6,0],[17,1],[22,2],[29,1],[28,2],[27,3],[23,4],[12,3],[7,4]],CHIP6=[2,5,4,6,3,9,8,11,11,10,6,3,8,4,8,10,11,12,10,5,4,9,5,9,12,3,2,6],CORNER6=[0,2,12,17,27,29];
function spiral(c){const {HX}=BIG,left=new Set(HX.keys()),out=[];while(left.size){const ring=[...left].filter(i=>HX[i].n.filter(j=>left.has(j)).length<6).sort((a,b)=>Math.atan2(HX[b].y,HX[b].x)-Math.atan2(HX[a].y,HX[a].x));
let k=ring.indexOf(c);const r=ring.map((_,i)=>ring[(k+i)%ring.length]);r.forEach(i=>left.delete(i));out.push(...r);c=[...left].find(i=>HX[i].n.includes(r[0])&&HX[i].n.includes(r.at(-1)))}return out}
const CSS=`
.katan-pls{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:6px;flex:none}
.katan-pls>div{position:relative;background:#fff;box-shadow:var(--sh);border-radius:14px;padding:5px 2px 4px 5px;line-height:1.2;display:grid;grid-template-columns:auto 1fr;gap:0 4px;align-items:center;white-space:nowrap;transition:background .25s,color .25s}
.katan-pls i{width:25px;height:25px;border-radius:50%;background:var(--c);display:grid;place-items:center;flex:none}.katan-pls i svg{width:19px;display:block}
.katan-pls b{display:block;font-size:12px;font-weight:700}.katan-pls b+b{font-size:15px;font-weight:800}.katan-pls small{font-size:12px;font-weight:700;color:var(--sub);margin-left:2px;letter-spacing:-.6px}
.katan-pls p{grid-column:1/3;text-align:center;margin:1px 0 0;font-size:12px;font-weight:700;color:var(--sub);letter-spacing:-.4px}.katan-pls p u{text-decoration:none;color:#b4492a}
.katan-pls>div.on{background:var(--c);color:var(--on)}.katan-pls>div.on i{background:#ffffff40}.katan-pls>div.on small,.katan-pls>div.on p{color:var(--on)}.katan-pls>div.on p u{color:var(--on);text-decoration:underline}
.katan-pls em{position:absolute;right:-3px;top:-11px;font-style:normal;font-size:12px;font-weight:800;line-height:1;background:#6f7fa3;color:#fff;border-radius:9px;padding:3px 6px}
.katan-pls.six{grid-auto-flow:row;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px 6px}.katan-pls.six>div{padding:3px 5px;grid-template-columns:24px 1fr;gap:0 5px;line-height:1.2;min-height:40px;box-sizing:border-box}.katan-pls.six i{grid-row:1/3;width:24px;height:24px}.katan-pls.six>div:has(em) i{align-self:start;width:21px;height:21px;justify-self:center}.katan-pls.six span{display:flex;align-items:baseline;gap:3px;min-width:0}.katan-pls.six b{overflow:hidden;text-overflow:ellipsis}.katan-pls.six b+b{margin-left:auto;font-size:14px;flex:none;overflow:visible}.katan-pls.six b small{display:none}.katan-pls.six p{grid-column:2;text-align:left;margin:0;letter-spacing:-.6px}.katan-pls.six em{left:3px;right:auto;top:auto;bottom:2px;padding:1px 3px;border-radius:7px}.katan-pls.six>div.two{box-shadow:0 0 0 2.5px #2f3640 inset,var(--sh)}
.katan-b.six{width:454em;height:382em;touch-action:none}.katan-b.six>.katan-sea{width:544em;height:544em}.katan-b.six>.katan-sea i{-webkit-mask-image:url(${IMG('seam6')});mask-image:url(${IMG('seam6')})}
.katan-b.six [data-n]{font-size:var(--nf)}@media(max-height:680px){.katan-pls.six~.katan-msg{height:36px}.katan-pls.six~.katan-hand .katan-chip{height:52px}.katan-pls.six~.katan-hand .katan-ri{height:25px}.katan-pls.six~.katan-act button{height:56px}.katan-pls.six~.katan-act{margin:5px 0}}
.katan-deal .row:has(:nth-child(5)){display:grid;grid-template-columns:repeat(3,minmax(0,1fr))}
@media(min-aspect-ratio:6/5){#app:has(.katan-bd){max-width:1320px}.stage:has(>.katan-bd){display:grid;grid-template-columns:minmax(0,1fr) clamp(272px,36vw,400px);grid-template-rows:1fr auto auto auto auto auto 1fr;column-gap:12px}.stage>.katan-bd{grid-column:1;grid-row:1/-1}.stage>.katan-pls{grid-column:2;grid-row:2}.stage>.katan-msg{grid-column:2;grid-row:3;font-size:15px}.stage>.katan-hand{grid-column:2;grid-row:4}.stage>.katan-act{grid-column:2;grid-row:5}.stage>.katan-end{grid-column:2;grid-row:6}.stage>.katan-deal{grid-column:2;grid-row:5/7}.stage .katan-dice{top:36px}}
@media(min-aspect-ratio:6/5) and (max-height:599px){#app:has(.katan-bd) .bar{position:relative;z-index:4;pointer-events:none}#app:has(.katan-bd) .bar b{visibility:hidden}#app:has(.katan-bd) .bar button{pointer-events:auto}.stage:has(>.katan-bd){margin-top:-52px;padding:6px 10px 6px 4px;column-gap:6px}.stage>.katan-pls,.stage>.katan-pls.six{grid-auto-flow:row;grid-template-columns:repeat(2,minmax(0,1fr));margin-right:48px;gap:4px}.stage>.katan-pls.six>div{min-height:36px;padding:1px 5px}.stage>.katan-msg.katan-msg{height:36px;margin:2px 0;font-size:13.5px}.stage>.katan-hand.katan-hand{padding:5px;border-radius:15px}.stage>.katan-hand .katan-chip.katan-chip{height:50px}.stage>.katan-hand .katan-chip .katan-ri.katan-ri{width:36px;height:25px}.stage>.katan-act.katan-act{margin:5px 0;gap:4px}.stage>.katan-act button.katan-act button,.stage>.katan-act button{height:54px!important;font-size:12px}.stage>.katan-act button>img,.stage>.katan-act button>svg{height:20px}.stage>.katan-act em .katan-ri{width:9.5px}.katan-end .btn.btn{min-height:44px}.stage>.katan-deal{min-height:0;margin:5px 0 0;padding:6px 8px;border-radius:16px}.stage>.katan-deal .row .btn{min-height:44px}.stage>.katan-deal .st{font-size:12px;gap:2px 8px}.stage>.katan-deal:has([data-k=with]) .st{display:none}.stage .katan-dice{top:48px}}
@media(min-aspect-ratio:6/5) and (max-height:480px){.sheet.katan-sheet{width:min(94vw,660px);max-width:none;display:grid;grid-template-columns:minmax(0,1fr) 220px;grid-auto-flow:dense;gap:0 18px;padding:8px 16px}.katan-sheet>*{grid-column:1}.katan-sheet>.btn.btn{grid-column:2;grid-row:span 2;align-self:center;margin:0}.katan-sheet .katan-step.katan-step{margin:2px 0}.katan-sheet h3{font-size:18px;margin:0}}
.katan-lp{position:fixed;z-index:25;width:150px;height:150px;border-radius:50%;overflow:hidden;pointer-events:none;border:3px solid #fff;box-shadow:0 6px 22px #0005;background:#8fd0ea}.katan-lp .katan-b{position:absolute;left:0;top:0;transform-origin:0 0}
.katan-msg{flex:none;font-size:min(15.5px,3.75vw);font-weight:800;line-height:1.32;height:42px;margin:6px 0 0;display:grid;place-items:center;white-space:pre-line;text-wrap:balance;word-break:keep-all;overflow-wrap:anywhere}
.katan-pls,.katan-msg,.katan-hand{position:relative;z-index:1}.katan-bd{z-index:0;flex:1;min-height:0;position:relative;display:grid;place-items:center}
.katan-b{position:relative;width:390em;height:298em;touch-action:manipulation;flex:none}.katan-b>*,.katan-pc>*{position:absolute}.katan-b>svg,.katan-t,.katan-pc{inset:0;width:100%;height:100%;pointer-events:none}.katan-b img{display:block;pointer-events:none;-webkit-user-select:none;user-select:none}
.katan-w{opacity:.3}
.katan-t>*{position:absolute;width:66em;height:58em}.katan-b>.katan-sea{left:-45em;top:-80em;width:480em;height:460em;pointer-events:none;-webkit-mask:linear-gradient(transparent 5%,#000 17%,#000 83%,transparent 95%),linear-gradient(90deg,transparent,#000 9%,#000 91%,transparent);-webkit-mask-composite:source-in;mask:linear-gradient(transparent 5%,#000 17%,#000 83%,transparent 95%),linear-gradient(90deg,transparent,#000 9%,#000 91%,transparent);mask-composite:intersect;overflow:hidden}.katan-sea img{width:100%;height:100%}
.katan-sea i{position:absolute;inset:0;overflow:hidden;-webkit-mask:url(${IMG('seam')}) 0 0/100% 100%;mask:url(${IMG('seam')}) 0 0/100% 100%}.katan-sea i::before{content:'';position:absolute;inset:-60em -80em;background:url(${IMG('net')}) 0 0/64em 49em;opacity:.26;animation:katan-n3 46s linear infinite}.katan-sea i+i::before{opacity:.17;animation:katan-n4 61s linear infinite}@keyframes katan-n3{to{transform:translate(64em,49em)}}@keyframes katan-n4{from{transform:translate(20em,0)}to{transform:translate(-44em,49em)}}

.katan-c>span{position:absolute;width:0;height:0;animation:katan-sw var(--d) ease-in-out infinite;animation-delay:var(--g);will-change:transform}.katan-c>span img{position:absolute;transform:translate(-50%,-50%);width:var(--s)}
@keyframes katan-sw{0%{transform:translate(calc(var(--x)*-1),.5em)}46%{transform:translate(var(--x),-.7em)}50%{transform:translate(var(--x),-.7em) scaleX(-1)}96%{transform:translate(calc(var(--x)*-1),.5em) scaleX(-1)}100%{transform:translate(calc(var(--x)*-1),.5em)}}
.katan-b svg{overflow:visible}.katan-b text{font-weight:800;text-anchor:middle}
.katan-pc>*{transform-origin:50% 80%}.katan-sh{transition:left .55s cubic-bezier(.3,.7,.3,1),top .55s cubic-bezier(.3,.7,.3,1)}
.katan-new{animation:katan-drop .42s cubic-bezier(.3,.9,.4,1) both}@keyframes katan-drop{0%{opacity:0;transform:translateY(-34em)}60%{opacity:1;transform:translateY(0) scale(1.06,.9)}100%{transform:none}}
.katan-nr{animation:katan-nr .3s ease-out both}@keyframes katan-nr{from{opacity:0;transform:scale(.3)}}
.katan-glow{animation:katan-gl 1.2s ease-in-out infinite}@keyframes katan-gl{50%{opacity:.68}}
.katan-hit{animation:katan-hi 1.4s both}@keyframes katan-hi{0%{opacity:0}18%,55%{opacity:.75}100%{opacity:0}}
.katan-fly{position:fixed;z-index:30;pointer-events:none}
.katan-dice{position:absolute;left:0;top:0;z-index:3;pointer-events:none}.katan-dice canvas{position:absolute;left:-14em;top:-80em;width:420em;height:210em}
.katan-dice b{position:absolute;font-size:20em;left:4.5em;top:.35em;min-width:1.7em;padding:0 .3em;box-sizing:border-box;text-align:center;line-height:1.5;border-radius:.6em;background:#2f3640;color:#fff;font-weight:800;transform-origin:0 50%}
.katan-dice.go b{animation:katan-pop .25s 1.5s ease-out both}
@media(max-height:680px){.katan-dice b{left:.15em;top:2.5em}}
@keyframes katan-pop{from{opacity:0;transform:scale(.5)}}.katan-ri{width:22px;height:22px;object-fit:contain;flex:none;vertical-align:middle}
.katan-hand{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px;flex:none;background:#fff;box-shadow:var(--sh);border-radius:18px;padding:6px}
.katan-chip{display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:1px;height:70px;border-radius:12px;font-weight:700;font-size:12.5px;line-height:19px;padding:3px 0;white-space:nowrap;color:var(--k)}
.katan-chip .katan-ri{width:46px;height:38px;transition:opacity .2s}.katan-chip b{font-size:18px;font-weight:800;margin-left:3px}.katan-chip.z .katan-ri{opacity:.35}
.katan-act{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px;margin:8px 0;flex:none}
.katan-act button{height:70px;border-radius:14px;background:#fff;box-shadow:var(--sh);font-weight:800;font-size:13px;line-height:1.1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;color:#2f3640;transition:background .12s}
.katan-act button>img,.katan-act button>svg{height:27px;width:40px;object-fit:contain}.katan-act button:active{background:#dbe4ec}.katan-act button.on{background:#2f3640;color:#fff}
.katan-act button.no>*,.katan-act button.no{color:#8a95a6}.katan-act button.no>img{opacity:.4}.katan-act button:disabled{background:#ffffff8c}.katan-act button:disabled>:not(em){opacity:.55}.katan-act button.no:disabled>img{opacity:.22}
.katan-act em{display:flex;height:15px;justify-content:center}.katan-act em .katan-ri{width:12.5px;height:14px}.katan-act button.on em{background:#fff;border-radius:7px}
.katan-end{display:flex;gap:8px;flex:none}.katan-end .btn{min-height:50px;padding:4px 10px;font-size:15px;line-height:1.15}.katan-end .btn:first-child{flex:1;font-size:17px}.katan-end .btn.sub{padding:4px 7px}
.katan-tb{width:100%;border-collapse:collapse;font-size:15px}.katan-tb td{padding:6px 2px;border-bottom:1px solid #2f364018}.katan-tb td:first-child:not([colspan]){white-space:nowrap}.katan-tb td:last-child{text-align:right;white-space:nowrap}@media(max-height:680px){.katan-tb{font-size:13.5px}.katan-tb td{padding:2px 1px}.katan-tb .katan-ri{width:19px;height:19px}.katan-chip{height:62px}.katan-chip .katan-ri{height:31px}.katan-act button{height:62px}.katan-act button>img,.katan-act button>svg{height:22px}.katan-act{margin:6px 0}.katan-end .btn{min-height:46px}.katan-msg{margin-top:3px}}
.katan-step{display:flex;align-items:center;gap:8px;margin:5px 0;font-weight:700}.katan-step .katan-ri{width:32px;height:30px}.katan-step span{flex:1}.katan-step button{width:46px;height:44px;border-radius:12px;background:#fff;box-shadow:var(--sh);font-size:20px;font-weight:900}.katan-step button:active{background:#dbe4ec}.katan-step button:disabled{opacity:.3}.katan-step b{width:2.6em;text-align:center}
.katan-step small{display:block;font-size:12px;font-weight:500;line-height:1.1;color:var(--sub)}.katan-sc{display:flex;justify-content:flex-end;gap:14px;font-size:12.5px;font-weight:700;color:var(--sub)}.katan-sc+.katan-step b,.katan-step:has(small) b{width:4em;font-size:14px}.katan-step b.out{color:#b83f3f}.katan-step b.in{color:#23764b}.katan-step:has(small){margin:4px 0;line-height:1.2}
.katan-wv{background:none!important;place-items:end center!important;padding:10px!important;overflow:hidden!important;animation:none!important}.katan-wv .sheet{width:min(100%,460px);padding:12px 14px 13px;border-radius:24px;background:#f1f5f9;box-shadow:0 -6px 30px #0003;animation:katan-up .5s cubic-bezier(.2,.9,.3,1) both!important;max-height:calc(100dvh - 20px)}@keyframes katan-up{from{transform:translateY(110%)}}
.katan-wv h3,.katan-wv p{display:none}.katan-wv .rank{height:33px;margin:0 0 4px;padding:0 13px;white-space:nowrap;gap:8px;background:#fff}.katan-wv .rank.me{background:#fbe0d6}.katan-wv .rank em{font-size:18px;width:.95em}.katan-wv .rank i{width:22px;height:22px;border-radius:50%;flex:none;display:grid;place-items:center}.katan-wv .rank i svg{width:17px;display:block}.katan-wv .rank small{font-size:12px;font-weight:700;color:var(--sub);overflow:hidden;text-overflow:ellipsis}.katan-wv .sheet>.row:last-child{position:static;margin:9px 0 0;padding:0;background:none}.katan-wv .btn{min-height:46px;padding:6px 10px}
@media(min-aspect-ratio:108/100){.katan-wv{place-items:center end!important}.katan-wv .sheet{width:calc(min(380px,40vw) - 14px)}@keyframes katan-up{from{transform:translateX(110%)}}}
.katan-deal{flex:none;min-height:136px;margin:8px 0 0;padding:8px 10px;display:flex;flex-direction:column;justify-content:space-between;gap:5px;animation:fade .2s both;background:#fff;box-shadow:var(--sh)}.katan-deal[hidden]{display:none}
.katan-deal>div{display:flex;align-items:center;justify-content:center;gap:5px;flex-wrap:wrap;font-weight:700;font-size:14px;line-height:1.2}.katan-deal .st{gap:4px 12px;font-size:13px}.katan-deal .st i{font-style:normal;color:var(--sub);font-weight:500}.katan-deal .st i.y{color:#23764b;font-weight:700}
.katan-pill{display:inline-flex;align-items:center;gap:2px;border-radius:9px;padding:3px 6px;font-weight:900;font-size:15px}.katan-deal .row{gap:8px;flex-wrap:nowrap}.katan-deal .row .btn{min-height:46px;padding:4px 6px;font-size:15px;line-height:1.15}.katan-deal .row .btn.sub{background:#e9eef4}
.katan-lb{font-size:14px;margin:10px 0 5px;font-weight:700}.katan-sheet .btn{width:100%;margin-top:8px;font-size:15.5px;padding:8px 6px}
@media(max-width:380px){.katan-pls i{width:21px;height:21px}.katan-pls i svg{width:16px}.katan-pls>div{gap:0 3px;padding-left:4px}.katan-pls b+b{font-size:14px}.katan-pls small{margin-left:1px}}
@media(prefers-reduced-motion:reduce){.katan-new,.katan-nr,.katan-dice.go b,.katan-glow,.katan-sea i::before{animation:none}.katan-sh{transition:none}}
`;
const WINV='1230124818';// 勝利演出（games/katan_win.js）の版
const TABLE=`<table class="katan-tb">${['road','house','city','dev'].map(k=>`<tr><td>${LAB[k]}</td><td>${COST[k].map((n,r)=>n?`<span style="white-space:nowrap">${ri(r)}${n}</span>`:'').join(' ')}</td><td>${{road:'',house:'1点',city:'2点',dev:'中身はお楽しみ'}[k]}</td></tr>`).join('')}<tr><td colspan="2">いちばん長い道（5本以上）</td><td>＋2点</td></tr><tr><td colspan="2">サメ退治がいちばん多い（3回以上）</td><td>＋2点</td></tr><tr><td colspan="2">銀行との交換</td><td>同じ物4枚で1枚</td></tr><tr><td colspan="2">「3:1」の港に家がある</td><td>同じ物3枚で1枚</td></tr><tr><td colspan="2">絵つき「2:1」の港に家</td><td>絵の資源2枚で1枚</td></tr></table>`;
SEA.add({id:'katan',name:'カータン',kind:'board',icon:'wave',color:'var(--teal)',people:'1〜6人',min:3,max:6,total:4,
rules:['サイコロの合計と同じ数字のマスから、となりに家がある人が資源をもらう（街なら2枚）。砂地は何も出ない。','資源で道・家・街・カードを作る。カードは1つの番に1枚、買った次の番から。','家は自分の道の先に、ほかの家から2本以上はなす。道は相手の家の先へのばせない。','家1点、街2点。5本以上でいちばん長い道と、3回以上でいちばん多いサメ退治は2点ずつ。自分の番に目標へ届けば勝ち。','7が出たら8枚以上の人は半分捨て、サメが動いて1枚うばう。サメのマスは資源なし。','自分の番に資源を交換できる。ほかの全員に話を出し、受けた人と替える。銀行とも、同じ物4枚を好きな1枚に替えられる。「3:1」の港に家があれば同じ物3枚、絵つきの「2:1」なら絵の資源2枚で替えられる。','5〜6人の時は、30マスの大きい島。番の人が終わると、左へ3人目の人も「行動だけの番」をする（サイコロと、ほかの人との取引はなし）。設定で旧版の「番の間に全員が建てる」にも変えられる。'],
options:[{key:'goal',label:'目標の点',choices:[[8,'8点（短い版）'],[10,'10点（ふつう）']],def:10},{key:'ext',label:'5〜6人の時の番',choices:[[1,'2人ずつ進む（最新版）'],[2,'番の間に全員が建てる（旧版）']],def:1}],
async start(ctx){
const {rnd,pick,shuffle,el,auto,sfx,icon}=ctx,n=ctx.n,goal=ctx.opts.goal||10,ps=ctx.players().map(p=>({...p,color:PC[p.i%6]})),me=ctx.me;
const big=n>4,old=big&&ctx.opts.ext==2,{HX,V,E,COAST,other}=big?BIG:SMALL,W=big?454:390,BH=big?382:298,CX=W/2,CY=big?212:170,PX=pxAt(CX,CY),STOCK=big?24:19;
/* ---- 状態 ---- */
const near68=h=>h.some((x,i)=>(x.n==6||x.n==8)&&HX[i].n.some(j=>h[j].n==6||h[j].n==8));
let hex;if(big){const way=CORNER6.map(spiral);do{const t=shuffle([...'000000111112222223333334444455']).map(x=>x==5?-1:+x),o=way[rnd(6)];let k=0;hex=t.map(r=>({r,n:0}));o.forEach(i=>{if(hex[i].r>=0)hex[i].n=CHIP6[k++]})}while(near68(hex))}
else do{const t=shuffle([0,0,0,0,1,1,1,2,2,2,2,3,3,3,3,4,4,4,-1]),m=shuffle([2,3,3,4,4,5,5,6,6,8,8,9,9,10,10,11,11,12]);hex=t.map(r=>({r,n:r<0?0:m.pop()}))}while(near68(hex));
let rob=hex.findIndex(h=>h.r<0);if(big&&rnd(2))rob=hex.findLastIndex(h=>h.r<0);// 砂地が2つある時は、どちらか
const port={},ports=[];// 港の場所は本家の盤と同じ：9つのうち3つは角のマスの外側の辺（2マスのつなぎ目に触れない）、6つはつなぎ目に触れる辺。向きと種類は毎回変わる
if(big){const f=rnd(2),kinds=shuffle([0,1,2,2,3,4,5,5,5,5,5]);PORT6.forEach(([h,k],i)=>{const e=HX[f?29-h:h].e[f?(k+3)%6:k];ports.push({e,t:kinds[i]});port[E[e].a]=port[E[e].b]=kinds[i]})}
else{const tip=COAST.map((e,i)=>i).filter(i=>[E[COAST[i]].a,E[COAST[i]].b].every(v=>V[v].h.length==1));let k=tip[rnd(tip.length)];const kinds=shuffle([0,1,2,3,4,5,5,5,5]);[3,4,3,3,4,3,3,4,3].forEach((d,i)=>{const e=COAST[k%30];ports.push({e,t:kinds[i]});port[E[e].a]=port[E[e].b]=kinds[i];k+=d})}
const B=V.map(()=>null),R=E.map(()=>-1),H=ps.map(()=>[0,0,0,0,0]),bank=[0,0,0,0,0].fill(STOCK),dev=ps.map(()=>({k:0,v:0,r:0,y:0,m:0})),fresh=ps.map(()=>({k:0,v:0,r:0,y:0,m:0})),kn=ps.map(()=>0);
const deck=shuffle([...'kkkkkkkkkkkkkkvvvvvrryymm'+(big?'kkkkkkrym':'')]);let phase=0,lr=-1,la=-1,len=ps.map(()=>0),turn=0,cur=0,rolled=false,played=false,over=false,dice=null,lastNew='',hit=[];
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
ctx.debug={win:p=>winShow(p),n,goal,ps,HX,V,E,hex,port,ports,B,R,H,bank,dev,fresh,kn,deck,longest,titles,pts,get lr(){return lr},set lr(x){lr=x},get la(){return la},get len(){return len},get rob(){return rob},get cur(){return cur},get phase(){return phase},skips:[],get turn(){return turn},get rolled(){return rolled},get played(){return played},get dice(){return dice},get over(){return over}};
// 相手全員が持つ枚数。銀行の残りと自分の手札から誰でも数えられる
const outside=(p,r)=>STOCK-bank[r]-H[p][r];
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
function viaBank(p,c){const h=H[p].slice(),b=bank.slice(),t=[];for(let r=0;r<5;r++)while(h[r]<c[r]){if(!b[r])return null;let s=-1,m=0;for(let x=0;x<5;x++){const k=h[x]-c[x]-rate(p,x);if(x!=r&&k>=0&&k+5-rate(p,x)>m){m=k+5-rate(p,x);s=x}}if(s<0)return null;h[s]-=rate(p,s);b[s]+=rate(p,s);h[r]++;b[r]--;t.push([s,r])}if(phase>1&&t.length)return null;t.left=minus(h,c);return t}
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
const canUse=(p,k)=>phase<2&&!played&&dev[p][k]>0&&(k!='r'||roads(p)<15&&edges(p).length>0);
// 手がよくなる話を1つさがす。人がいる時は1つの番に1回だけ、前に断られた話はしない
function offerPick(p,f,min){if(phase||talks>=(withMan(p)?1:2)||sum(H[p])<2)return null;const now=f(H[p]);let b=null;for(let o=0;o<5;o++)for(let w=0;w<5;w++)if(o!=w&&outside(p,w))for(const c of [1,2])if(H[p][o]>=c&&!nay[p].includes([o,c,w]+'')){const d=f(swap(H[p],o,c,w,1))-now-(c-1)*.04+u.random()*.03;if(d>min&&(!b||d>b.d))b={d,o,w,c}}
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
if(phase<2&&sum(h)>7){let b=null,s=now;for(let g=0;g<5;g++)for(let w=0;w<5;w++)if(g!=w&&bank[w]&&h[g]>=rate(p,g)){const v=pot(swap(h,g,rate(p,g),w,1),L);if(v>s){s=v;b={a:'bank',g,w}}}if(b)return b}
return{a:'end'}}
/* ---- 画面 ---- */
const root=ctx.root;
const pt=(h,k=.95)=>[0,1,2,3,4,5].map(i=>{const a=Math.PI/180*(60*i-90);return PX(h.x+U*k*Math.cos(a),h.y+U*k*Math.sin(a)).map(v=>v.toFixed(1)).join()}).join(' ');
const at=(n,x,y,c='')=>{const [w,h,ax,ay]=SP[n];return `<img class="${c}" src="${IMG(n)}" alt="" style="left:${(x-ax).toFixed(2)}em;top:${(y-ay).toFixed(2)}em;width:${w}em;height:${h}em">`};
const flat=hex.map((h,i)=>({h,i})).map(({h,i})=>at(h.r<0?'s5':'s'+AN[h.r],...PX(HX[i].x,HX[i].y,.1))).join('');
const nums=hex.map((h,i)=>{const [x,y]=PX(HX[i].x,HX[i].y+9.6,.29);if(h.r<0)return '';return `<text data-n="${i}" x="${x.toFixed(1)}" y="${(y+(big?5.8:5.3)).toFixed(1)}" font-size="${big?16:14.5}" fill="${h.n==6||h.n==8?'#c8682c':'#2f3640'}">${h.n}</text>`}).join('');
const portAt=[];let pimg='',rimg='',plab='';ports.forEach(({e,t})=>{const o=HX[E[e].h[0]],A=PX(V[E[e].a].x,V[E[e].a].y,.1),B=PX(V[E[e].b].x,V[E[e].b].y,.1),C=PX(o.x,o.y,.1),mx=(A[0]+B[0])/2,my=(A[1]+B[1])/2,w=Math.hypot(A[0]-B[0],A[1]-B[1]);let nx=(A[1]-B[1])/w,ny=(B[0]-A[0])/w;if(nx*(mx-C[0])+ny*(my-C[1])<0){nx=-nx;ny=-ny}const X=Math.max(12,Math.min(W-12,mx+nx*31)),Y=my+ny*31;portAt.push([X,Y,t]);rimg+=at(`w1${(Math.round(Math.atan2(-ny,nx)*3/Math.PI)+6)%6}`,mx,my);
pimg+=at('q'+AN[t],X,Y);plab+=`<text x="${X.toFixed(1)}" y="${(Y+(t==5?2:6.4)).toFixed(1)}" font-size="${(t==5?13:12)+(big?2:0)}" fill="${t==5?'#2f3640':'#fff'}">${t==5?'3:1':'2:1'}</text>`});
root.innerHTML=`<style id="css-katan">${CSS}</style><div class="katan-pls lite${big?' six':''}"></div><div class="msg katan-msg" aria-live="polite"></div><div class="katan-bd"><div class="katan-b${big?' six':''}"><div class="katan-sea"><img src="${IMG(big?'sea6':'sea')}" alt=""><i></i><i></i></div><div class="katan-t">${flat}</div><div class="katan-pc">${rimg}${pimg}</div><svg class="katan-w" viewBox="0 0 ${W} ${BH}"><path d="${HX.map(h=>`M${pt(h,.965).split(' ').join('L')}Z`).join('')}" fill="#fafcfd"/></svg><svg viewBox="0 0 ${W} ${BH}">${plab}<g data-h></g>${nums}</svg><div class="katan-pc" data-pc></div><svg viewBox="0 0 ${W} ${BH}"><g data-p></g></svg></div><div class="katan-dice"></div></div><div class="katan-hand"></div><div class="katan-act"></div><div class="katan-end"><button class="btn" data-k="main"></button><button class="btn sub" data-k="table">点と<br>費用</button></div><div class="katan-deal panel" hidden></div>`;
const $=s=>root.querySelector(s),svg=$('.katan-b'),view=[...ps.slice(me),...ps.slice(0,me)].map(p=>p.i);let diced='',mode=null,res=null,mine_=false,talk=null,cut=[0,0,0,0,0];
// 盤の大きさは、空いた場所に合わせる（1em＝絵の1目盛り）
let zoom=1;const size=()=>{const b=$('.katan-bd');if(!b.clientWidth)return;zoom=Math.min(b.clientWidth/(W+2),b.clientHeight/BH);svg.style.fontSize=zoom+'px';if(big)svg.style.setProperty('--nf',Math.max(16,Math.min(18.5,12.4/zoom))+'px')};size();if(window.ResizeObserver){const o=new ResizeObserver(size);o.observe($('.katan-bd'))}
const moving=()=>!auto&&!ctx.ff&&!matchMedia('(prefers-reduced-motion:reduce)').matches;
// 変わった所だけ書きかえる（全部書き直すと、絵が一瞬消えて白くちらつく）
const put=(e,h)=>{if(e&&e._h!==h){e._h=h;e.innerHTML=h}};
const pcs=new Map,PCB=$('[data-pc]');let flies=[];
// うすく：土台を透かさず、上に白い膜を1枚かける（濃さはCSSの .3）
// 道の向き：0たて 1右上がり 2右下がり
const turnOf=(a,b)=>Math.abs(a.x-b.x)<1?0:(b.y-a.y)/(b.x-a.x)<0?1:2;
// 置ける場所の印（グレーの台に白い天面）。数が少ない時は、少し大きく
const mark=(n,x,y)=>{const k=mode.list.length>12?1:1.2,[w,h,ax,ay]=SP[n].map(v=>v*k);return `<image class="katan-glow" href="${IMG(n)}" x="${(x-ax).toFixed(2)}" y="${(y-ay).toFixed(2)}" width="${w.toFixed(2)}" height="${h.toFixed(2)}"/>`};
// z は重なりの順。画面の下（手前）にある物ほど上に描く。道は真ん中の位置で比べるので、家より手前へ伸びる道は家の前に来る
function piece(k,n,x,y,z,c){let e=pcs.get(k);if(e&&e.n!=n){e.e.remove();e=null}if(!e){PCB.insertAdjacentHTML('beforeend',at(n,x,y,c));e={n,e:PCB.lastElementChild};e.e.style.zIndex=z;pcs.set(k,e)}return e.e}
function board(){
if(hit.length)$('[data-h]').innerHTML=hit.map(i=>`<polygon class="katan-hit" points="${pt(HX[i],.9)}" fill="#ffe9a8" fill-opacity=".35" stroke="#f2b93b" stroke-width="4" stroke-linejoin="round"/>`).join('');hit=[];
R.forEach((p,e)=>{if(p<0)return;const a=V[E[e].a],b=V[E[e].b],k=turnOf(a,b),[x,y]=PX(E[e].x,E[e].y);piece('e'+e,`r${ps[p].i%6}${k}`,x,y,20+Math.round(y),lastNew=='e'+e?'katan-nr':'')});
{const o=HX[rob],[x,y]=PX(o.x+1,o.y-(hex[rob].r<0?6:4),.2),e=piece('rob','shark',x,y,12,'katan-sh'),q=SP.shark;e.style.zIndex=20+Math.round(y);e.style.left=(x-q[2]).toFixed(2)+'em';e.style.top=(y-q[3]).toFixed(2)+'em';svg.querySelectorAll('[data-n]').forEach(t=>t.setAttribute('opacity',+t.dataset.n==rob?.35:1))}
B.forEach((b,v)=>{if(!b)return;const [x,y]=PX(V[v].x,V[v].y);piece('v'+v,(b.c?'c':'h')+ps[b.p].i%6,x,y,20+Math.round(y),lastNew=='v'+v?'katan-new':'')});
put($('[data-p]'),mode?mode.list.map(i=>{if(mode.t=='h')return `<polygon class="katan-glow" points="${pt(HX[i],.84)}" fill="#ffffff55" stroke="#ea7751" stroke-width="3" stroke-linejoin="round"/>`;
if(mode.t=='e'){const a=V[E[i].a],b=V[E[i].b];return mark('y'+turnOf(a,b),...PX(E[i].x,E[i].y))}
const [x,y]=PX(V[i].x,V[i].y);return mode.city?`<circle class="katan-glow" cx="${x.toFixed(1)}" cy="${(y-6).toFixed(1)}" r="17" fill="none" stroke="#ea7751" stroke-width="3.5"/>`:mark('d0',x,y)}).join(''):'');
if(flies.length&&moving()){const l=flies,z=svg.getBoundingClientRect();flies=[];l.forEach(({i,r,p},k)=>{const [x,y]=PX(HX[i].x,HX[i].y),t=(p==me?$('.katan-hand').children[r]:$('.katan-pls').children[view.indexOf(p)]).getBoundingClientRect(),e=el(`<img class="katan-fly" src="${RI(r)}" alt="" style="width:34px;left:${z.left+x*zoom-17}px;top:${z.top+y*zoom-17}px">`);document.body.append(e);const dx=t.left+t.width/2-(z.left+x*zoom),dy=t.top+t.height*.4-(z.top+y*zoom);
const a=e.animate([{transform:'scale(.3)',opacity:0},{transform:'translateY(-14px) scale(1.15)',opacity:1,offset:.3},{transform:'translateY(-14px) scale(1.1)',opacity:1,offset:.45},{transform:`translate(${dx}px,${dy}px) scale(${p==me?1:.5})`,opacity:p==me?1:.3}],{duration:1000,delay:550+k*90,easing:'cubic-bezier(.4,0,.3,1)',fill:'both'});a.onfinish=a.oncancel=()=>e.remove()})}flies=[];
lastNew=''}
const held=p=>sum(Object.values(dev[p]))+sum(Object.values(fresh[p]));
const usable=()=>['k','r','y','m'].some(k=>canUse(me,k));
function able(k){if(k=='trade')return phase<2&&rolled&&sum(H[me])>0;if(k=='dev')return usable()||rolled&&deck.length&&can(me,COST.dev);if(!rolled||!can(me,COST[k]))return false;return k=='road'?roads(me)<15&&edges(me).length:k=='house'?cnt(me,0)<5&&spots(me).length:homes(me).length&&cnt(me,1)<4}
function paint(){if(auto)return;
put($('.katan-pls'),view.map(i=>`<div class="${i==cur?'on':big&&phase&&i==lead?'two':''}" style="--c:${ps[i].color};--on:${onC(ps[i].color)}"><i>${icon(ps[i].icon,onC(ps[i].color))}</i><span><b>${ps[i].name}</b><b>${i==me?pts(i):pub(i)}点<small>${sum(H[i])}枚</small></b></span><p>${big?sum(H[i])+'枚 ':''}${lr==i?`<u>道${len[i]}</u>`:`道${len[i]}`} ${la==i?`<u>退治${kn[i]}</u>`:`退治${kn[i]}`}</p>${held(i)?`<em>札${held(i)}</em>`:''}</div>`).join(''));
put($('.katan-hand'),NM.map((t,r)=>`<div class="katan-chip" style="background:${COL[r]};--k:${INKS[r]}">${ri(r)}<span>${t}<b></b></span></div>`).join(''));
NM.forEach((_,r)=>{const c=$('.katan-hand').children[r],b=c.querySelector('b'),v=''+H[me][r];c.classList.toggle('z',!H[me][r]);if(b.textContent!=v)b.textContent=v});
const free=mine_&&!talk&&!(mode&&mode.force);const dn=held(me);
put($('.katan-act'),['road','house','city','dev','trade'].map(k=>`<button data-k="${k}">${bi(k,ps[me].i%6)}<span></span><em>${COST[k]?COST[k].map((c,r)=>Array(c).fill(ri(r)).join('')).join(''):''}</em></button>`).join(''));
[...$('.katan-act').children].forEach(b=>{const k=b.dataset.k,t=(LAB[k]||'取引')+(k=='dev'&&dn?` ${dn}`:''),l=b.children[1];b.className=mode&&mode.k==k?'on':able(k)?'':'no';b.disabled=!(free&&(rolled||k=='dev'));if(l.textContent!=t)l.textContent=t});
const m=$('[data-k=main]');m.disabled=!free;m.textContent=!mine_?cur==me?'あなたの番':`${ps[cur].name}の${phase>1?'建設':phase?'行動':'番'}`:mode&&mode.force?'場所をえらぶ':rolled?'終わる':'サイコロをふる';
dealBox();const dk=dice?dice.join()+turn:'';if(dk!=diced){diced=dk;const D=$('.katan-dice');D.style.fontSize=Math.min(1.05,zoom*1.05)+'px';D.className='katan-dice'+(dice&&moving()?' go':'');D.innerHTML=dice?`<canvas role="img" aria-label="${dice[0]}と${dice[1]}"></canvas><b>${dice[0]+dice[1]}</b>`:'';if(dice&&!auto)throwDice(D.firstChild,dice,moving())}board()}
const pills=a=>a.map((x,r)=>x?`<span class="katan-pill" style="background:${COL[r]};color:${INKS[r]}" aria-label="${NM[r]}${x}枚">${ri(r)}${x}</span>`:'').join('');
function dealBox(){const t=talk,b=$('.katan-deal');b.hidden=!t;$('.katan-act').style.display=$('.katan-end').style.display=t?'none':'';if(!t)return;const {p,o,w,ans,pick}=t,lackn=w.some((x,r)=>H[me][r]<x),turnMe=mine_&&p!=me&&ans[me]==null;
b.innerHTML=(p==me?`<div>出す ${pills(o)} → もらう ${pills(w)}</div>`:`<div>${ps[p].name}の話：もらう ${pills(o)} わたす ${pills(w)}</div>`)+`<div class="st">${view.filter(q=>q!=p).map(q=>`<span>${ps[q].name} <i class="${ans[q]?'y':''}">${ans[q]==null?'考え中':ans[q]?'受ける':'断る'}</i></span>`).join('')}</div>`+
(turnMe?`<div class="row"><button class="btn sub" data-k="no">断る</button><button class="btn" data-k="yes" ${lackn?'disabled':''}>${lackn?'資源が足りない':'受ける'}</button></div>`:pick&&p==me?`<div class="row">${pick.map(q=>`<button class="btn" data-k="with" data-v="${q}">${ps[q].name}と</button>`).join('')}<button class="btn sub" data-k="with" data-v="-1">やめる</button></div>`:'')}
/* ---- サイコロ：角を面取りした立体を、毎コマ計算して描く（絵のコマ送りではないので、画面の速さどおりなめらか） ---- */
const DIE=(()=>{const h=.5,r=.17,K=2,g=[];for(let i=0;i<=K;i++)g.push([Math.tan(-Math.PI/4*(1-i/K)),-(h-r)]);for(let i=K;i>=0;i--)g.push([-g[i][0],h-r]);
// 6つの面の向き（面の外・横・縦）。向かい合う面の合計は7
const F=[[1,[0,0,1],[1,0,0],[0,1,0]],[6,[0,0,-1],[1,0,0],[0,-1,0]],[2,[0,-1,0],[1,0,0],[0,0,1]],[5,[0,1,0],[-1,0,0],[0,0,1]],[3,[1,0,0],[0,1,0],[0,0,1]],[4,[-1,0,0],[0,-1,0],[0,0,1]]];
const mix=(f,a,b,c)=>[0,1,2].map(k=>f[1][k]*a+f[2][k]*b+f[3][k]*c),Q=[],V=[],N=g.length;
F.forEach(f=>{const p=g.map(v=>g.map(u=>{const l=Math.hypot(u[0],v[0],1);return mix(f,h-r+r/l,u[1]+r*u[0]/l,v[1]+r*v[0]/l)}));p.flat().forEach(v=>V.push(v));
for(let j=0;j<N-1;j++)for(let i=0;i<N-1;i++){const q=[p[j][i],p[j][i+1],p[j+1][i+1],p[j+1][i]],m=[0,1,2].map(k=>(g[i][0]+g[i+1][0])/2*f[2][k]+(g[j][0]+g[j+1][0])/2*f[3][k]+f[1][k]),l=Math.hypot(...m);Q.push({q,n:m.map(x=>x/l),f:i==K&&j==K?f:null})}});
const c=.235,P={1:[[0,0]],2:[[-c,c],[c,-c]],3:[[-c,c],[0,0],[c,-c]],4:[[-c,c],[c,c],[-c,-c],[c,-c]],5:[[-c,c],[c,c],[0,0],[-c,-c],[c,-c]],6:[[-c,c],[-c,0],[-c,-c],[c,c],[c,0],[c,-c]]};
const dots=F.map(f=>P[f[0]].map(([x,y])=>[...Array(16).keys()].map(i=>{const a=i*Math.PI/8,z=f[0]==1?.135:.082;return mix(f,.501,x+z*Math.cos(a),y+z*Math.sin(a))})));
return {Q,V,F,dots}})();
const mul=(A,B)=>A.map(r=>[0,1,2].map(j=>r[0]*B[0][j]+r[1]*B[1][j]+r[2]*B[2][j])),app=(M,v)=>M.map(r=>r[0]*v[0]+r[1]*v[1]+r[2]*v[2]);
const rot=([x,y,z],a)=>{const c=Math.cos(a),s=Math.sin(a),t=1-c;return [[t*x*x+c,t*x*y-s*z,t*x*z+s*y],[t*x*y+s*z,t*y*y+c,t*y*z-s*x],[t*x*z-s*y,t*y*z+s*x,t*z*z+c]]};
const UP={1:[[1,0,0],0],6:[[1,0,0],2],2:[[1,0,0],-1],5:[[1,0,0],1],3:[[0,1,0],-1],4:[[0,1,0],1]};
function throwDice(cv,val,go){const g=cv.getContext('2d'),E=27,L=[.36,.36,.861],dpr=Math.min(3,window.devicePixelRatio||1),em=parseFloat(getComputedStyle(cv).fontSize);cv.width=Math.round(420*em*dpr);cv.height=Math.round(210*em*dpr);const S=cv.width/420,hp=Math.PI/2;
// 1個ぶんの動き。q＝あと何回ころがるか（1＝90度）。最後は角を越えて、ぱたんと倒れる
const D=val.map((v,i)=>{const T=[.95,1.06][i],q0=[5.5,6.5][i],r=Math.random();return {v,wait:i*.07,T,q0,c:(q0-.5-1.6*T)/T/T,yaw:(i?.16:-.3)+(r-.5)*.3,spin:(i?-1:1)*(1.5+r*.6),dir:Math.PI-(i?.13:.2),x:36+i*41,y:[94,103][i]}}),FALL=.176,TIP=.13,ARC=[[0,.3,0],[.3,.58,.95],[.58,.78,.32]];
const pose=(d,t)=>{t=Math.max(0,t-d.wait);let q=0,h=0;if(go){if(t<d.T){const s=d.T-t;q=.5+1.6*s+d.c*s*s}else if(t<d.T+FALL){const s=t-d.T;q=Math.max(0,.5-1.6*s-7*s*s)}else if(t<d.T+FALL+TIP)q=.055*Math.sin((t-d.T-FALL)/TIP*Math.PI);
for(const [a,b,k] of ARC)if(t>=a*d.T&&t<b*d.T){const u=(t/d.T-a)/(b-a);h=k?k*4*u*(1-u):2*(1-u*u)}}
const e=q/d.q0,ax=[-Math.sin(d.dir),Math.cos(d.dir),0],w=UP[d.v],far=q*(1+.075*q*q*q/d.q0);
let M=mul(rot([0,0,1],d.yaw),rot(w[0],w[1]*hp));M=mul(rot(ax,-q*hp),M);M=mul(rot([0,0,1],d.spin*e*e*1.6),M);M=mul(M,rot([.6,0,.8],e*e*2.4));
const V=DIE.V.map(p=>app(M,p));let lo=9;for(const p of V)if(p[2]<lo)lo=p[2];return {M,V,z:h-lo,h,x:d.x-Math.cos(d.dir)*far*E,y:d.y+Math.sin(d.dir)*far*E}};
const hull=p=>{p.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const f=l=>{const o=[];for(const c of l){while(o.length>1&&(o.at(-1)[0]-o.at(-2)[0])*(c[1]-o.at(-2)[1])-(o.at(-1)[1]-o.at(-2)[1])*(c[0]-o.at(-2)[0])<=0)o.pop();o.push(c)}o.pop();return o};return [...f(p),...f([...p].reverse())]};
const path=p=>{g.beginPath();p.forEach((c,i)=>i?g.lineTo(c[0],c[1]):g.moveTo(c[0],c[1]));g.closePath()};
const draw=t=>{g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,cv.width,cv.height);g.setTransform(S,0,0,S,0,0);const A=D.map(d=>pose(d,t)),at=(o,p)=>[o.x+p[0]*E,o.y-(p[1]*CS+(p[2]+o.z)*SN)*E];g.lineJoin='round';
for(const o of A){const p=hull(o.V.map(v=>{const z=v[2]+o.z;return [o.x+(v[0]-L[0]/L[2]*z)*E,o.y-(v[1]-L[1]/L[2]*z)*CS*E]})),k=1/(1+o.h*.7);path(p);g.globalAlpha=1;g.fillStyle=g.strokeStyle=`rgba(52,84,128,${.052*k})`;for(let w=1;w<7;w++){g.lineWidth=w*(1+o.h*.8);g.fill();g.stroke()}}
for(const o of A.slice().sort((a,b)=>a.y-b.y)){const {M}=o;for(const {q,n,f} of DIE.Q){const m=app(M,n);if(-m[1]*SN+m[2]*CS<=.0)continue;const l=Math.pow(Math.max(0,(m[0]*L[0]+m[1]*L[1]+m[2]*L[2])*.5+.5),.85),c=[[150,255],[168,254],[204,251]].map(([a,b])=>Math.round(a+(b-a)*Math.min(1,l*1.06)));path(q.map(v=>at(o,app(M,v))));g.fillStyle=g.strokeStyle=`rgb(${c})`;g.lineWidth=.5;g.fill();g.stroke();
if(f)for(const d of DIE.dots[DIE.F.indexOf(f)]){path(d.map(v=>at(o,app(M,v))));g.fillStyle=f[0]==1?'#e25c52':'#39424f';g.fill()}}}};
if(!go)return draw(9);const t0=performance.now(),run=n=>{if(!cv.isConnected)return;const t=Math.max(0,(n-t0)/1000);draw(t);if(t<1.6)requestAnimationFrame(run)};draw(0);requestAnimationFrame(run);cv._draw=draw}
const say=t=>{if(!auto)$('.katan-msg').textContent=t};
const step=async(t,ms=800)=>{say(t);paint();if(SEA.check)SEA.check(ctx.debug,t);await ctx.wait(ms)};
const act=()=>new Promise(r=>res=r);
const fire=x=>{if(res){const f=res;res=null;f(x)}};
// 人かCPUが決める。途中でCPUに替わっても、押しかけの画面が残らないように片づける
const ask=async(p,ui,cpu)=>{const v=await ctx.decide(p,ui,cpu);if(p==me){mode=null;res=null;mine_=false}return v};
ctx.on(root,'click',e=>{const b=e.target.closest('[data-k]');if(!b||b.disabled)return;if(b.dataset.k=='table'){sfx('select');return ctx.ask('点と費用',[{t:'とじる',v:0}],TABLE+`<div class="katan-lb">銀行の残り</div><div class="katan-hand" style="margin-bottom:12px">${NM.map((t,r)=>`<div class="katan-chip" style="background:${COL[r]};--k:${INKS[r]}" aria-label="${t}">${ri(r)}<span><b>${bank[r]}</b></span></div>`).join('')}</div>`)}fire({k:b.dataset.k,v:b.dataset.v})});
let tap=0;if(big){let id=null,lp=null,tm=0,pos=null,cand=null;const P=()=>mode.t=='e'?E:V;
const near=()=>{const m=svg.getBoundingClientRect(),x=(pos[0]-m.left)/zoom,y=(pos[1]-m.top)/zoom,D=i=>{const q=PX(P()[i].x,P()[i].y);return Math.hypot(q[0]-x,(q[1]-y)*1.2)},i=best(mode.list,i=>-D(i));return i!=null&&D(i)<34?i:null};
const off=()=>{clearTimeout(tm);if(lp)lp.remove();lp=null;id=null;cand=null};
const show=()=>{if(!mode||id==null)return off();if(!lp){lp=el('<div class="katan-lp" aria-hidden="true"></div>');const c=svg.cloneNode(true);c.style.fontSize=zoom*2+'px';c.querySelectorAll('.katan-sea i').forEach(x=>x.remove());c.querySelectorAll('.katan-new,.katan-nr,.katan-glow').forEach(x=>x.classList.remove('katan-new','katan-nr','katan-glow'));lp.append(c);document.body.append(lp)}
const i=near(),m=svg.getBoundingClientRect(),c=lp.firstChild,g=c.querySelector('[data-p]'),q=i==null?[(pos[0]-m.left)/zoom,(pos[1]-m.top)/zoom]:PX(P()[i].x,P()[i].y);
c.style.transform=`translate(${72-q[0]*zoom*2}px,${72-q[1]*zoom*2}px)`;if(i!=cand){cand=i;[...g.children].forEach((x,k)=>x.setAttribute('opacity',mode.list[k]==i?1:.45));let r=g.querySelector('[data-c]');if(r)r.remove();if(i!=null)g.insertAdjacentHTML('beforeend',`<circle data-c cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r="13" fill="none" stroke="${ps[me].color}" stroke-width="3.5"/>`)}
let X=pos[0]-75,Yt=pos[1]-200;if(Yt<4){Yt=Math.max(4,pos[1]-100);X=pos[0]>200?pos[0]-195:pos[0]+45}lp.style.left=Math.max(4,Math.min(innerWidth-154,X))+'px';lp.style.top=Yt+'px'};
ctx.on(svg,'pointerdown',e=>{if(!mode||mode.t=='h'||id!=null)return;id=e.pointerId;pos=[e.clientX,e.clientY];try{svg.setPointerCapture(id)}catch(x){}tm=setTimeout(show,160)});
ctx.on(svg,'pointermove',e=>{if(e.pointerId!=id)return;const far=Math.hypot(e.clientX-pos[0],e.clientY-pos[1])>4;if(lp||far){pos=[e.clientX,e.clientY];show()}});
ctx.on(svg,'pointerup',e=>{if(e.pointerId!=id)return;tap=performance.now();pos=[e.clientX,e.clientY];const i=mode?near():null;off();if(i!=null)fire({k:'spot',id:i})});ctx.on(svg,'pointercancel',off);ctx.offs.push(off)}
ctx.on(svg,'click',e=>{if(performance.now()-tap<500)return;const m=svg.getBoundingClientRect(),x=(e.clientX-m.left)/zoom,y=(e.clientY-m.top)/zoom;
// 何も選んでいない時に港や砂地を押すと、意味を教える
if(!mode){if(!mine_||talk)return;const c=portAt.find(c=>Math.abs(c[0]-x)<26&&Math.abs(c[1]-y)<17),q=hex.map((h,i)=>h.r<0?PX(HX[i].x,HX[i].y):0).find(q=>q&&Math.hypot(q[0]-x,q[1]-y)<24);if(c)say(c[2]==5?'「3:1」の港：となりに家があると、\n同じ物3枚を好きな1枚に替えられる':`${NM[c[2]]}の港：となりに家があると、\n${NM[c[2]]}2枚を好きな1枚に替えられる`);else if(q)say(big?'砂地：資源は出ない。\nサメは、はじめどちらかの砂地にいる':'砂地：資源は出ない。\nサメは、はじめここにいる');return}
const P=mode.t=='h'?HX:mode.t=='e'?E:V,D=i=>{const q=PX(P[i].x,P[i].y);return Math.hypot(q[0]-x,(q[1]-y)*1.2)},i=best(mode.list,i=>-D(i));if(i!=null&&D(i)<34)fire({k:'spot',id:i})});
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
async function roll(p){dice=[1+rnd(6),1+rnd(6)];const s=dice[0]+dice[1];rolled=true;sfx('play');say(`${ps[p].name}がサイコロをふった`);paint();await ctx.wait(2100);// 転がる→止まって一拍→光る→配る

if(s==7){await step(`${ps[p].name}は7。サメが来る`,1400);
// 捨てる人は、全員が同時にえらぶ
const over8=view.map(q=>q).sort((a,b)=>a-b).filter(q=>sum(H[q])>7);if(over8.length){const left=new Set(over8),tell=()=>{if(!left.has(me)&&left.size)say(`${[...left].map(q=>ps[q].name).join('・')}が捨てる札をえらんでいる`)};tell();
const ds=await Promise.all(over8.map(async q=>{const k=sum(H[q])>>1,d=await ask(q,()=>dropUI(q,k),()=>dropPick(q,k));left.delete(q);tell();return d}));
for(let i=0;i<over8.length;i++){const q=over8[i],k=sum(H[q])>>1;let d=ds[i];if(!Array.isArray(d)||d.length!=5||d.some((x,r)=>!int(x,H[q][r]+1))||sum(d)!=k){d=[0,0,0,0,0];for(let j=0;j<k;j++)d[best([0,1,2,3,4],r=>H[q][r]-d[r])]++}pay(q,d);await step(`${ps[q].name}が${q==me?bill(d)+'を':k+'枚'}捨てた`,700)}}
await moveRob(p);return}
const w=ps.map(()=>[0,0,0,0,0]);hit=[];hex.forEach((h,i)=>{if(h.n!=s||i==rob)return;hit.push(i);HX[i].v.forEach(v=>{if(B[v])w[B[v].p][h.r]+=B[v].c+1,flies.push(...Array(B[v].c+1).fill({i,r:h.r,p:B[v].p}))})});
for(let r=0;r<5;r++){const t=sum(w.map(x=>x[r]));if(t>bank[r]&&w.filter(x=>x[r]).length>1)w.forEach(x=>x[r]=0);w.forEach((x,q)=>{if(x[r])x[r]=gain(q,r,x[r])})}flies=flies.filter(f=>w[f.p][f.r]);
if(sum(w[me]))sfx('good');await step(`${p==me?'':ps[p].name+'：'}${s}が出た。`+(sum(w.map(sum))?view.map(q=>sum(w[q])?(q==me?`あなたに${bill(w[q])}`:`${ps[q].name}に${sum(w[q])}枚`):'').filter(Boolean).join('、'):'だれも資源なし'),p==me?1100:1900)}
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
const a=await sheet(()=>{const b=bk(),ok=sum(o())&&sum(w()),bok=b&&H[me][b.g]>=b.k&&bank[b.w];return `<h3>${phase?'銀行と交換':'取引'}</h3><div class="katan-sc"><span></span><span>← 出す</span><span>もらう →</span></div>${NM.map((t,r)=>`<div class="katan-step">${ri(r)}<span>${t}<small>手持ち${H[me][r]}</small></span><button data-r="${r}" data-d="-1" ${-d[r]<H[me][r]?'':'disabled'} aria-label="${t}を出す">−</button><b class="${d[r]<0?'out':d[r]>0?'in':''}">${d[r]<0?`出す${-d[r]}`:d[r]>0?`もらう${d[r]}`:'0'}</b><button data-r="${r}" data-d="1" ${d[r]<9?'':'disabled'} aria-label="${t}をもらう">＋</button></div>`).join('')}
${phase?'':`<button class="btn" data-a="p" ${ok?'':'disabled'}>${ok?'みんなに聞く':'出す物と、もらう物をえらぶ'}</button>`}<button class="btn${phase?'':' sub'}" data-a="b" ${bok?'':'disabled'}>${b?`銀行と ${NM[b.g]}${b.k}枚 → ${NM[b.w]}1枚`:'銀行：出す1種類・もらう1枚で使える'}</button><button class="btn sub" data-a="x">とじる</button>`},
(s,draw,done)=>{s.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{d[b.dataset.r]+=+b.dataset.d;sfx('select');draw()});s.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>done(b.dataset.a))});
if(a=='x'){deal0=null;return null}if(a=='b'){const b=bk();deal0=null;return{a:'bank',g:b.g,w:b.w}}deal0=d;return{a:'offer',o:o(),w:w()}}
async function cardsUI(){const list=['k','r','y','m'].map(k=>({k,n:dev[me][k],f:fresh[me][k]})).filter(x=>x.n+x.f),v=dev[me].v+fresh[me].v;
const r=await ctx.ask('カード',[...list.map(x=>({t:`${DN[x.k]}を使う（${x.n+x.f}枚）${x.n?'':'：次の番から'}`,v:x.k,dis:!canUse(me,x.k)})),{t:!deck.length?'カードは売り切れ':rolled?`1枚買う（のこり${deck.length}枚）${can(me,COST.dev)?'':'　'+need('dev')}`:'買うのはサイコロのあと',v:'buy',dis:!rolled||!deck.length||!can(me,COST.dev)},{t:'とじる',v:0,sub:true}],
`<ul>${['k','r','y','m','v'].map(k=>`<li>${DN[k]}：${DT[k]}</li>`).join('')}</ul>${v?`<p style="text-align:center;font-weight:700">「1点」を${v}枚持っている</p>`:''}${played?'<p style="text-align:center">カードは1つの番に1枚まで</p>':''}`);
return r=='buy'?{a:'buy'}:r?{a:'dev',k:r}:null}
async function turnUI(){mine_=true;if(phase&&!acts){sfx('turn');say(phase>1?'番の間に、道・家・街・カードを作れる':'あなたの行動だけの番。\n作る・銀行と交換・終わる')}else if(!acts){sfx('turn');say('あなたの番。サイコロをふろう')}else if(!rolled)say('サイコロをふろう');else if(fst){fst=false;const m=$('.katan-msg');if(m.textContent.length<27)m.textContent+='\n作る・取引・終わる からえらぶ'}
for(;;){paint();const a=await act(),k=a.k;
if(k=='spot'){const m=mode;mode=null;return{a:m.k,id:a.id}}
if(k=='main'){if(!rolled)return{a:'roll'};return{a:'end'}}
sfx('select');if(mode&&mode.k==k){mode=null;say(phase?'作る物をえらぶ。なければ「終わる」':'あなたの番');continue}mode=null;
if(k=='trade'){if(phase>1)say('番の間は作るだけ。交換は自分の番に');else if(!sum(H[me]))say('出せる資源がない');else{const x=await tradeUI();if(x)return x}continue}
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
case'bank':if(phase<2&&rolled&&int(x.g,5)&&int(x.w,5)&&x.g!=x.w&&H[p][x.g]>=rate(p,x.g)&&bank[x.w])return x;break;
case'offer':if(!phase&&rolled&&five(x.o)&&five(x.w)&&sum(x.o)&&sum(x.w)&&x.o.every((v,r)=>v<=H[p][r]&&!(v&&x.w[r])))return x}return{a:rolled?'end':'roll'}}
/* ---- 勝った時の演出。見せるだけで、進行の値には使わない。読めない・動かない時は、いつもの結果の窓だけになる ---- */
let lib=null;const winLib=()=>{if(lib||auto)return lib;lib=new Promise((ok,no)=>{if(window.KATAN_WIN)return ok(window.KATAN_WIN);const s=document.createElement('script');s.src='games/katan_win.js?v='+WINV;s.onload=()=>window.KATAN_WIN?ok(window.KATAN_WIN):no();s.onerror=()=>{s.remove();no()};document.head.append(s)});lib.catch(()=>{lib=null});return lib};
const winData=p=>{const P=v=>({x:v.x/U,z:v.y/U}),vs=V.map(P),hs=HX.map((h,i)=>({...P(h),r:hex[i].r,n:hex[i].n}));return{img:IMG,colors:PC,hex:hs,V:vs,ports:ports.map(({e,t})=>({a:vs[E[e].a],b:vs[E[e].b],h:hs[E[e].h[0]],t})),houses:B.map((b,v)=>b&&{...vs[v],p:b.p,c:b.c}).filter(Boolean),roads:R.map((q,e)=>q<0?null:{a:vs[E[e].a],b:vs[E[e].b],p:q}).filter(Boolean),rob:hs[rob],rows:n,
 win:{p,icon:ps[p].icon,mark:SEA.P[ps[p].icon],color:ps[p].color,name:ps[p].name,me:p==me,pts:pts(p)+'点'},board(){const r=$('.katan-b').getBoundingClientRect(),e=r.width/W;return{x:r.left+CX*e,y:r.top+(CY-22.4)*e,u:US*e}}}};
const winShow=async p=>{let w=null;try{const L=await Promise.race([winLib(),new Promise((_,no)=>setTimeout(no,4000))]);if(ctx.dead)return null;w=L.prep(winData(p));ctx.offs.push(()=>w.close());const ok=await Promise.race([w.ready,new Promise(r=>setTimeout(r,5000,false))]);if(!ok||ctx.dead){w.close();return null}return w}catch(e){console.warn("勝利演出なし",e);w?.close();return null}};
/* ---- 進行 ---- */
let acts=0,talks=0,fst=false,lead=-1;const nay=ps.map(()=>[]); // nay=断られた話の覚え
const st=rnd(n),seat=ps.map((_,i)=>(st+i)%n),order=[...seat,...seat.slice().reverse()];cur=st;paint();await ctx.toast(`${ps[st].name}から始める`);
for(let i=0;i<order.length;i++){const p=cur=order[i],fr=V.map((_,v)=>v).filter(open);if(p!=me){say(`${ps[p].name}が${i<n?1:2}つ目の家の場所をえらんでいる`);paint()}
let v=await ask(p,()=>{sfx('turn');return spot('v',fr,`${i<n?'1':'2'}つ目の家を置く。オレンジの6と8がよく出る`)},()=>homePick(p,fr));if(!fr.includes(v))v=fr[0];place(p,'house',v);sfx('play');
if(i>=n)V[v].h.forEach(h=>{if(hex[h].r>=0)gain(p,hex[h].r)});await step(`${ps[p].name}が家を置いた${i>=n?'。まわりの資源をもらった':''}`,p==me?200:500);
const es=V[v].e.filter(e=>R[e]<0);let e=await ask(p,()=>spot('e',es,'家から道を1本のばす'),()=>strPick(p,v,es));if(!es.includes(e))e=es[0];place(p,'road',e);await step(`${ps[p].name}が道を置いた`,p==me?200:400)}
let late=false;
// できる事が「終わる」しかない人の番は、待たせずに飛ばす（5〜6人の追加の番だけ）
const idle=p=>!(roads(p)<15&&can(p,COST.road)&&edges(p).length||cnt(p,0)<5&&can(p,COST.house)&&spots(p).length||cnt(p,1)<4&&can(p,COST.city)&&homes(p).length||deck.length&&can(p,COST.dev)||phase<2&&(['k','r','y','m'].some(k=>canUse(p,k))||H[p].some((x,r)=>x>=rate(p,r)&&bank.some((b,w)=>b&&w!=r))));
const ripen=p=>{for(const k in fresh[p]){dev[p][k]+=fresh[p][k];fresh[p][k]=0}};
const play=async p=>{while(phase>1||!won(p)){if(!ctx.ff&&ps.some((_,q)=>pub(q)>=goal-2))winLib();late=ctx.ff;const x=legal(p,await ask(p,turnUI,()=>brain(p)));acts++;if(x.a=='end')break;
if(x.a=='roll'){await roll(p);fst=true}else if(x.a=='dev')await useDev(p,x.k);else if(x.a=='buy')await buyDev(p);
else if(x.a=='bank'){const k=rate(p,x.g);H[p][x.g]-=k;bank[x.g]+=k;gain(p,x.w);sfx('play');await step(`${ps[p].name}が銀行で${NM[x.g]}${k}枚を${NM[x.w]}に替えた`,p==me?150:650)}
else if(x.a=='offer')await parley(p,x.o,x.w);else await build(p,x.a,x.id)}};
const LIM=n*200;// 終わらない時の安全止め
for(turn=0;turn<LIM&&!over;turn++){const p=cur=(st+turn)%n;phase=0;lead=p;rolled=played=fst=false;acts=talks=0;dice=null;deal0=null;if(p!=me)say(`${ps[p].name}の番`);paint();if(p!=me)await ctx.wait(450);
await play(p);
if(won(p)){over=true;break}ripen(p);
if(big){rolled=true;for(const q of old?ps.slice(1).map((_,i)=>(p+1+i)%n):[(p+3)%n]){phase=old?2:1;cur=q;played=fst=false;acts=talks=0;deal0=null;if(!(phase<2&&won(q))){if(idle(q)){ctx.debug.skips.push([turn,q]);continue}if(q!=me)say(`${ps[q].name}の${old?'建設':'行動だけの番'}`);paint();await ctx.wait(q==me?0:350);await play(q)}
if(phase<2&&won(q)){over=true;break}ripen(q)}if(over)break}
if(auto&&turn%8==7)await ctx.wait(0)}
const rk=ps.map((_,p)=>p).sort((a,b)=>(over?(b==cur)-(a==cur):0)||pts(b)-pts(a)||a-b);paint();
{const end_={title:over?`${ps[rk[0]].name}の勝ち`:`時間切れ。${ps[rk[0]].name}が一番`,rows:rk.map((p,i)=>({seat:p,name:ps[p].name,score:`${pts(p)}点`,me:p==me,rank:over&&i==0?1:1+rk.filter(q=>pts(q)>pts(p)||over&&q==cur).length}))},memo=rk.map(p=>`家${cnt(p,0)} 街${cnt(p,1)}${lr==p?' 長い道':''}${la==p?' 退治最多':''}${dev[p].v+fresh[p].v?` 1点札${dev[p].v+fresh[p].v}`:''}`);
const show=over&&!auto&&!late&&!ctx.ff?winShow(cur):null;
if(over)await ctx.toast(cur==me?'目標の点にとどいた':`${ps[cur].name}が${goal}点にとどいた`,show?1200:1500);
const w=show&&await show;let cut=false;
// 部屋では、全員の準備がそろってから同時に始める（待つのは長くて4秒）。見せる合図だけで、勝敗には使わない
if(ctx.net&&over&&!auto&&!late&&!ctx.ff&&!ctx.dead){const need=new Set(ps.map((_,i)=>i).filter(i=>!ctx.isCpu(i)));ctx.post({wr:me});await Promise.race([(async()=>{while(need.size&&!ctx.dead){const m=await ctx.nextPost();if(m&&m.wr!=null)need.delete(m.wr)}})(),new Promise(r=>setTimeout(r,4000))])}
if(w&&!ctx.dead){document.querySelectorAll('.toast').forEach(e=>e.remove());cut=await new Promise(r=>w.play(r,{ac:SEA.ac,vol:window.HOME?HOME.vol:0,still:matchMedia('(prefers-reduced-motion:reduce)').matches}))}
ctx.result({...end_,note:rk.map((p,i)=>`${ps[p].name}：${memo[i]}`).join('<br>')});
if(w&&!cut&&!ctx.dead){const v=[...document.querySelectorAll('.veil')].pop();if(v){v.classList.add('katan-wv');v.querySelectorAll('.rank').forEach((r,i)=>{const p=rk[i],u=r.querySelector('u');u.before(el(`<small>${memo[i]}</small>`));r.querySelector('em').after(el(`<i style="background:${ps[p].color}">${icon(ps[p].icon,onC(ps[p].color))}</i>`))})}}}
if(auto&&SEA.last)SEA.last.stat={turns:turn+1,over}
}})})();
