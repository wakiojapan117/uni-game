// 人生環状線：ルール本体。画面から切り離してあり、質問(yield)に答えると進む
(function(root){
const D=typeof require!=='undefined'?require('./data.js'):root.D;
const K={quit19:260,mul19:{consul:1.58},mul14:{consul:1.68,koukoku:1.58},seg14:{C1:1.85},over12:15,solo15:400,start:120,seat:30,over:14,overRank:2,taxi:150,bet:40,pension:40,goal:[500,300,150],album:400,heartEnd:60,cardEnd:0,partner:600,kid:400,pet:220,retire:260,ride:50,ride5:30,k6:{over:19,solo:1.4,home:45,full:60,stay:[230, 45],haishin:[90, 300, 600],ryoshi:58,seg:{B1:.65,C1:1.6,C2:1.9,E1:.65,E2:1.3}},divorce:400,wake:1,worst:3,worstCap:1800,hurry:6,fit:.3,hv:65,cv:60,fam:{no:150,k:50,kp:250,kd:20,pd:20}};
// 駅：[道, 何番目, 線路の位置]。ST0は駅が4つだったころ（途中の保存用）
// 線路の位置（3つ目）は盤の担当の ST.md に合わせる
const ST5=[['A',8,9],['B2',3,33],['B1',5,48],['B1',16,69],['C1',6,48],['C2',9,354],['D',2,288],['D',13,255],['D',24,253],['E1',9,237],['E1',20,295],['E2',8,310],['F',2,339]];
const ST=[['A',8],['D',2],['D',24],['F',2]],EM=['喜','怒','哀','楽'];
// 盤面3：お金はすべて100万単位。給料は「役職＋仕事＋道＋元気＋止まった」の足し算、ルーレットは1〜5と6〜10の2つだけ
const K3={quit19:500,start:300,seat:0,taxi:300,bet:0,album:800,heartEnd:100,partner:1100,kid:800,pet:400,retire:500,ride5:100,divorce:800,hv:130,cv:120,goal:[1000,600,300],solo15:1000,sign:{se:600,hotel:600,koukoku:500,yakusho:600,ekiin:700,jinji:400,consul:700,fudosan:300,keiri:500,eigyo:300,shokuhin:300},fam:{no:300,k:300,kp:900,kd:0,pd:0},base:[100,200,300,400,500,600],job:{eigyo:[0,300],se:0,keiri:100,koukoku:200,yakusho:100,consul:200,ekiin:100,fudosan:100,jinji:100,hotel:100,shokuhin:100},seg:{A:100,B1:0,B2:100,C1:500,C2:300,D:100,E1:0,E2:500,F:100},alt:{ramen:[500,1000],haishin:[300,600,1300],shacho:[400,400],ryoshi:[500,900]},over:[100,200],up:4000};
// 新しい盤面2（番号5）で盤面3と変える数字だけ
const K5={sign:{...K3.sign,se:900},seg:{...K3.seg,B2:300},alt:{...K3.alt,ryoshi:[600,900],ramen:[500,1100]}};
// 盤面4（芸能界）で盤面3と変える数字だけ
const K4={sign:{...K3.sign,se:800,fudosan:400}};
class Game{
constructor(o){if(o.bd&&D.setBoard)D.setBoard(o.bd);this.o=o;this.b3=o.bd>=3;this.K={...K,...(this.b3?K3:{}),...(o.bd==4?K4:o.bd==5?K5:{}),...(o.K||{})};this.sd=(o.seed||1)>>>0;this.round=0;this.P=o.players.map((x,i)=>({i,name:x.name,cpu:x.cpu,style:x.style||'smart',m:this.K.start+i*this.K.seat,run:0,h:4,rank:0,job:null,house:null,partner:0,kids:0,pet:0,solo:0,s:{喜:0,怒:0,哀:0,楽:0},album:0,cards:[],worst:null,seg:'A',pos:-1,love:0,home:0,goal:0,sleep:0,log:[],n:{over:0,safe:0,used:0,lost:0,exam:0,turns:0,choice:0},x:{}}));this.from=o.from||0;this.from3=o.from3||0;this.from4=o.from4||0;this.from5=o.from5||0;this.from6=o.from6||0;this.from7=o.from7||0;this.from8=o.from8||0;this.from9=o.from9||0;this.from10=o.from10||0;this.from11=o.from11||0;this.from12=o.from12||0;this.from13=o.from13||0;this.from14=o.from14||0;this.from15=o.from15||0;this.from16=o.from16||0;this.from17=o.from17||0;this.from18=o.from18||0;this.from19=o.from19||0;this.from20=o.from20||0;this.goaled=0;this.flag={};this.news=[];this.hist=[]}
// 2026-12-30に足したルール（離婚・離職・火事・社内便なし）。途中の保存は from の周から効く
get r2(){return this.round>=this.from}
get r3(){return this.round>=this.from3}
get r4(){return this.round>=this.from4}
get r6(){return this.round>=this.from6}
get r7(){return this.round>=this.from7}
get r8(){return this.round>=this.from8}
get r9(){return this.round>=this.from9}
get r10(){return this.round>=this.from10}
get r11(){return this.round>=this.from11}
// 定時は＋0円・元気＋1、残業はお金・元気−1だけ（例外なし）
get r12(){return this.round>=this.from12}
get r13(){return this.round>=this.from13}
get r14(){return this.round>=this.from14}
// 「ひとりをきわめる」は、元気なしで現金だけ
// 電車に乗ると、飛ばした道の給料日ももらえる（試験は受けない）
// すれ違いは3以下（前は2以下）。カード「ごきげんな休日」が出る
get r18(){return this.round>=this.from18}
get r19(){return this.round>=this.from19}
get r20(){return this.round>=this.from20}
isEx(t){return t.ex&&(t.ex<2||this.r19)}
get r17(){return this.round>=this.from17}
get r16(){return this.round>=this.from16}
rideWay(p,k){const[S,I]=ST5[k],f=(s,i,acc)=>{const T=D.SEG[s].tiles;for(let n=i+1;n<T.length;n++){if(s==S&&n==I)return acc;if(T[n].k=='pay')acc=[...acc,[s,n]]}for(const x of s==p.seg&&p.go?[p.go]:D.SEG[s].next){const r=f(x,-1,acc);if(r)return r}return null};return(f(p.seg,p.pos,[])||[]).filter(([s,n])=>!(p.paid||{})[s+n])}
*ridePay(p,k){for(const[s,n]of this.rideWay(p,k)){const a=p.seg,b=p.pos;p.seg=s;p.pos=n;yield*this.payday(p,1);p.seg=a;p.pos=b}}
get r15(){return this.round>=this.from15}
loves(){const L=this.loves0();/* 結婚しやすく：必要な目を2つ下げる */return this.r20?L.map(o=>o.sp?{...o,d:o.d.replace(/^\d+以上/,`${o.sp[0][0]-1}以上`),sp:[[o.sp[0][0]-2,...o.sp[0].slice(1)],...o.sp.slice(1)]}:o):L}
loves0(){const L=this.r5?D.LOVE2:D.LOVE,B=this.b3;if(B)return D.LOVE3;return this.r15?L.map(o=>o.id=='solo'?{...o,d:`確実に、すぐ+${this.K.solo15}万`,eff:{m:this.K.solo15,solo:1}}:o):L}
// 1着が出たあとの、残りの人への加算（2026-12-30に廃止）
get rush(){return this.goaled&&!this.r13?this.K.hurry:0}
// 独身の人には、家族のマスは何も起きない（止まりもしない）
lone(p,t){return this.r10&&t.k=='family'&&!p.partner}
// 2回目のマス：一度止まったマス（通っただけの昇進試験も）は、戻ってきても何も起きない。駅・分かれ道・給料日・終点は別あつかい
seen(p,t,k){if(!this.r8||!t||/^(station|j1|j2|j3|pay|goal)$/.test(t.k||''))return false;return!!((p.once||{})[k]||t.k=='love'&&p.love||t.k=='house'&&p.home||t.k=='family'&&p.famed&&k=='D7')}
mark(p){(p.once=p.once||{})[p.seg+p.pos]=1}
halt(p,t){return this.stops(t)&&!this.lone(p,t)&&!this.seen(p,t,p.seg+p.pos)}
get r5(){return this.round>=this.from5}
now(t){return t&&t.old&&!(t.k=='station'?this.r5:this.r2)?t.old:t}
// これから行ける駅（分かれ道の先は、道ごとに1つ）
nexts(p){const f=(s,i)=>{const k=ST5.findIndex(x=>x[0]==s&&x[1]>i);if(k>=0)return[k];return D.SEG[s].next.flatMap(n=>f(n,-1))};const own=ST5.findIndex(x=>x[0]==p.seg&&x[1]>p.pos);if(own>=0)return[own];return(p.go?[p.go]:D.SEG[p.seg].next).flatMap(n=>f(n,-1))}
prevSt(p){let s=p.seg,i=p.pos;for(let g=0;g<9;g++){const L=ST5.map((x,k)=>[x,k]).filter(([x])=>x[0]==s&&x[1]<i);if(L.length)return L[L.length-1][1];s=(p.fr||{})[s]||{B1:'A',B2:'A',C1:'B2',C2:'B2',D:'B1',E1:'D',E2:'D',F:'E1'}[s];i=99;if(!s)return 0}return 0}
stT(k){return D.SEG[ST5[k][0]].tiles[ST5[k][1]].t}
// 駅まで乗る。通った道も覚える（寝過ごしで戻るときに使う）
*ride5(p,k,why){if(this.r16&&why=='ride')yield*this.ridePay(p,k);const[s,i]=ST5[k],f=[p.seg,p.pos],back=ST5[k]&&this.prog(p)>this.prog({...p,seg:s,pos:i,goal:0});if(!back){const way=(a,b)=>a==b?[a]:D.SEG[a].next.map(n=>way(n,b)).filter(x=>x)[0]&&[a,...D.SEG[a].next.map(n=>way(n,b)).filter(x=>x)[0]],w=p.go&&way(p.go,s)?[p.seg,...way(p.go,s)]:way(p.seg,s)||[];p.fr=p.fr||{};w.forEach((x,j)=>{if(j){p.fr[x]=w[j-1];if(D.SEG[w[j-1]].next.length>1&&!p.go)this.say(p,`${D.SEG[x].n}へ`)}})}
 [p.seg,p.pos]=[s,i];p.go=null;yield{q:'train',p:p.i,f,to:k,why,at:1};yield*this.catchUp(p)}
*whichSt(p){const L=this.nexts(p);if(L.length<2)return L[0];return L[yield*this.ask(p,{q:'pick',kind:'dest',t:'どの駅まで乗る？',d:'道が分かれます。行き先を選んでください。',opts:L.map(k=>({l:this.stT(k),d:D.SEG[ST5[k][0]].n,v:50}))})]}
stops(t){return t.stop||t.stop3&&this.r3}
rnd(){let t=this.sd+=0x6D2B79F5;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}
d10(){return 1+Math.floor(this.rnd()*10)}
shuf(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(this.rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
job(p){return D.JOB[p.job]||{mul:1}}
hmax(p){return p.job=='consul'?3:5}
tile(p){return p.pos<0?null:D.SEG[p.seg].tiles[p.pos]}
// 進み具合（0〜1）。別の道でも比べられる
prog(p){if(p.goal)return 1;const a={A:[0,.16],B1:[.16,.42],B2:[.16,.22],C1:[.22,.42],C2:[.22,.42],D:[.42,.67],E1:[.67,.9],E2:[.67,.9],F:[.9,1]}[p.seg];return a[0]+(a[1]-a[0])*(p.pos+1)/D.SEG[p.seg].tiles.length}
worth(p){const H=p.house&&D.HOUSE.find(h=>h.id==p.house);return p.m+(H?H.val:0)+p.partner*this.K.partner+p.kids*this.K.kid+p.pet*this.K.pet+p.album*this.K.album+(this.job(p).alt?0:p.rank*this.K.retire)}
ev(p,e){if(!e)return 0;let v=(e.m||0)+(e.c||0)*this.K.cv+(e.partner?this.K.partner:0);const h=e.h||0;v+=h<0?h*(p.h+h<=0?120:this.K.hv):Math.min(h,this.hmax(p)-p.h)*this.K.hv;return v}
evo(p,o){if(o.sp){let v=0,a=0;for(const[u,,e]of o.sp){v+=(u-a)*this.ev(p,e);a=u}return v/10+this.ev(p,o)}return this.ev(p,o.eff||o)}
year(p){const s=D.SEG[p.seg],y=s.years.match(/\d+/g).map(Number);return p.pos<0?y[0]:Math.round(y[0]+(y[1]-y[0])*p.pos/(s.tiles.length-1))}
say(p,t,k){p.log.push({y:Math.max(this.year(p),p.log.length?p.log[p.log.length-1].y:1),t,k})}
// ---- 質問。CPUなら自分で答える
*ask(p,q){q.p=p.i;if(!p.cpu){p.n.choice++;return yield q}const a=this.think(p,q);yield{q:'auto',p:p.i,of:q,a};return a}
think(p,q){const s=p.style,rn=n=>Math.floor(this.rnd()*n);
 if(s=='random'){if(q.q=='act'){const u=q.cards.filter(c=>c!='shanai');if(u.length&&this.rnd()<.35)return this.cardPlan(p,u[rn(u.length)]);return{mode:q.over&&this.rnd()<.5?'over':'safe'}}if(q.q=='pick')return rn(q.opts.length);return this.rnd()<.5}
 if(q.q=='act'){let best=null;for(const c of q.cards){const v=this.cardVal(p,c);if(v>45&&(!best||v>best[1]))best=[c,v]}if(best&&this.rnd()<.85)return this.cardPlan(p,best[0]);
  if(!q.over)return{mode:'safe'};const c=p.run&&!this.r12?2:1,lim={safe:5,greedy:2,smart:3}[s];if(s=='smart'){const pay=this.near(p,'pay');if(this.r2&&p.partner&&p.fail==2)return{mode:'safe'};return{mode:p.h-c>=2&&!(pay&&p.h-c<4&&p.h>=3&&!this.flag.busy)&&(c==1||this.flag.busy)?'over':'safe'}}return{mode:p.h>=lim?'over':'safe'}}
 if(q.q=='pick'){if(q.kind=='route'){if(s=='safe')return q.opts.findIndex(o=>['C2','B2','E1'].includes(o.id));if(s=='greedy')return q.opts.findIndex(o=>['B1','C1','E2'].includes(o.id));return this.rnd()<.5?0:1}
  if(q.kind=='last')return this.lastPick(p,q);
  let b=0,bv=-1e9;q.opts.forEach((o,i)=>{let v=o.v!=null?o.v:this.evo(p,o);if(s=='safe'&&o.sp)v-=25;if(s=='greedy'&&o.sp)v+=40;v+=this.rnd()*12;if(v>bv){bv=v;b=i}});return b}
 if(q.q=='yes')return q.v>0;return 0}
lastPick(p){const r=this.P.filter(x=>x!=p).map(x=>this.worth(x)),lead=this.worth(p)-Math.max(...r);const z=this.b3?2:1;return lead>500*z?0:lead>-900*z?(p.style=='safe'?0:1):2}
cardVal(p,c){const oth=this.P.filter(x=>x!=p),live=oth.filter(x=>!x.goal);switch(c){
 case'yukyu':return p.h<=1?200:p.h==2?90:0;case'kyujitsu':return p.partner?[0,60,220][p.fail||0]:p.h<=1?180:p.h==2?80:0;case'taxi':return 40+this.taxi(p)[1];case'teiki':return p.seg=='A'||p.seg=='F'?0:this.rnd()<.12?60:0;case'marunage':return live.length?(p.h<this.hmax(p)?95:50):0;case'gochi':return 130;case'sanbai':return p.h>=2&&!this.flag.noover?120:0;case'meishi':return 75;case'stamp':return 110;case'douki':return 60+40+(p.h<4?55:0);case'shanai':return 0;case'bonus':return 120}return 0}
taxi(p){let b=[1,-1e9];for(let n=1;n<=6;n++){let s=p.seg,i=p.pos,v=0;for(let k=0;k<n;k++){i++;const T=D.SEG[s].tiles;if(i>=T.length){v=-20;break}const t=T[i];if(t.k=='pay'&&k<n-1)v+=80;if(this.stops(t)||k==n-1){v+=t.k=='pay'?130:this.tv(p,t);break}}if(v>b[1])b=[n,v]}return b}
tv(p,t){t=this.now(t);if(t.x=='fire'&&p.house)return this.b3?-1400:-700;let v=t.ch?Math.max(...t.ch.map(o=>this.evo(p,o))):this.evo(p,t);if(t.e&&!p.s[t.e])v+=70;return v}
cardPlan(p,c){const o=this.P.filter(x=>x!=p&&(!x.goal||c=='meishi'));if(['marunage','meishi','shanai'].includes(c)){if(!o.length)return{mode:'safe'};o.sort((a,b)=>this.worth(b)-this.worth(a));return{card:c,to:(c=='meishi'?o[o.length-1]:o[0]).i}}if(c=='taxi')return{card:c,num:this.taxi(p)[0]};return{card:c}}
// ---- 増減
*gain(p,e,why,src){e=e||{};let m=e.m||0,h=e.h||0;const loss=src=='tile'||src=='news'||src=='duel';
 if(m<0&&loss&&p.job=='keiri')m=this.b3?Math.min(0,m+100):Math.round(m*.7);if(h<0&&src=='tile'&&p.job=='hotel')h=0;
 if(m<=(this.b3?-200:-80)&&(loss||this.r17&&/^(divorce|sleep)$/.test(src))&&p.cards.includes('shimatsu')){const y=yield*this.ask(p,{q:'yes',card:'shimatsu',t:'始末書を出しますか？',d:`${why}の${-m}万の損を帳消しに${this.r5?'します':'して、さらに+100万'}。`,v:-m+(this.r5?0:100)-(this.r2?0:(src=='tile'||src=='duel')&&!(p.worst&&p.worst.v>=-m)?(-m-(p.worst?p.worst.v:0))*3:0)});if(y){this.drop(p,'shimatsu');m=this.r5?0:100;yield{q:'card',p:p.i,c:'shimatsu'}}}
 if(m<0&&loss){p.n.lost-=m;if((src=='tile'||src=='duel'&&why!='後輩へのごちそう')&&(!p.worst||-m>p.worst.v))p.worst={v:-m,t:why}}
 const h0=p.h;p.m+=m;p.h=Math.max(0,Math.min(this.hmax(p),p.h+h));if(Math.abs(m)>=(this.o.big||(this.b3?400:200))&&(src=='tile'||src=='duel'||src=='bonus')&&!/祝い|慰留|試験|きわめる/.test(why))this.say(p,`「${why}」で${m>0?'+':''}${m}万`,m>0?'p':'m');if(e.partner)p.partner=1;if(e.solo)p.solo=1;
 if(m||h)yield{q:'fx',p:p.i,m,h:p.h-h0,src};
 for(let i=0;i<(e.c||0);i++)yield*this.draw(p)}
*hp(p,d){const a=p.h;p.h=Math.max(0,Math.min(this.hmax(p),p.h+d));if(p.h!=a)yield{q:'fx',p:p.i,m:0,h:p.h-a,src:'hp'}}
*draw(p,job){const A=Object.keys(D.CARD).filter(c=>(!this.r2||!D.CARD[c].gone)&&(this.r18||c!='kyujitsu')),W={shanai:.6,teiki:.7,taxi:this.r9?.6:1.1,marunage:1.2};let c;let g=0;do{c=A[Math.floor(this.rnd()*A.length)]}while((this.rnd()>(W[c]||1)/1.2||p.cards.includes(c)||job&&this.r9&&c=='taxi')&&g++<30);if(p.cards.length>=4){const m=this.b3?100:70;p.m+=m;yield{q:'fx',p:p.i,m,h:0,src:'full'};return}p.cards.push(c);yield{q:'draw',p:p.i,c}}
drop(p,c){const i=p.cards.indexOf(c);if(i>=0)p.cards.splice(i,1)}
*stamp(p,e){if(!e)return;p.s[e]++;yield{q:'stamp',p:p.i,e,n:p.s[e]};if(EM.every(k=>p.s[k]>p.album)){p.album++;yield{q:'album',p:p.i,n:p.album};yield*this.draw(p)}}
*spin(p,why,opt={}){let v=this.d10();yield{q:'spin',p:p.i,v,why,...opt};if(p.cards.includes('yarinaoshi')){const y=yield*this.ask(p,{q:'yes',card:'yarinaoshi',t:`「${v}」が出ました。回し直しますか？`,d:why,v:opt.need!=null?(v<opt.need?1:-1):opt.good?5-v:opt.move?this.moveRe(p,v):-1});if(y){this.drop(p,'yarinaoshi');yield{q:'card',p:p.i,c:'yarinaoshi'};v=this.d10();yield{q:'spin',p:p.i,v,why,...opt}}}return v}
near(p,k){const T=D.SEG[p.seg].tiles;for(let i=1;i<=6;i++){const t=T[p.pos+i];if(!t)break;if(t.k==k)return i}return 0}
moveRe(p,v){let i=p.pos;const T=D.SEG[p.seg].tiles;for(let k=0;k<v;k++){i++;if(i>=T.length)return-1;if(this.stops(T[i]))return-1}return this.tv(p,T[i])<-90?1:-1}
*spinAll(why,ids){const v=ids.map(()=>this.d10());for(let g=0;g<9;g++){const a=Math.max(...v),b=Math.min(...v);if(v.filter(x=>x==a).length==1&&v.filter(x=>x==b).length==1)break;const k=v.map((x,i)=>i).filter(i=>v.filter(z=>z==v[i]).length>1);v[k[0]]=this.d10()}yield{q:'spinall',ids,v,why};return v}
static odds(pr,b3){return[pr,1-pr].map(x=>b3?Math.max(100,Math.round(.6/x)*100):Math.round(30/x/10)*10)}
// 1〜5なら少ないほう、6〜10なら多いほう
lh(v,a){return a[v<=5?0:1]}
// ほかの人の成否予想を使うか：o.bet＝[[何周目から, 1か0],…]。なければ使う（前の保存のため）
get betOn(){const L=this.o.bet;if(!L)return 1;let v=1;for(const[n,x]of L)if(this.round>=n)v=x;return v}
*bets(p,why,win){if(!this.betOn)return null;const o=this.P.filter(x=>x!=p);if(!o.length)return null;const pr=Array.from({length:10},(_,i)=>win(i+1)?1:0).reduce((a,b)=>a+b)/10,b={};if(pr<=0||pr>=1)return null;Object.defineProperty(b,'pr',{value:pr});for(const x of o)if(x.cpu)b[x.i]=this.rnd()<.25?(this.rnd()<.5?1:0):pr>.5||pr==.5&&this.rnd()<.5?1:0;const h=o.filter(x=>!x.cpu).map(x=>x.i);if(h.length){const a=(yield{q:'bet',p:p.i,ids:h,cpu:{...b},why,pr,od:Game.odds(pr,this.b3)})||{};for(const i of h)if(a[i]===0||a[i]===1)b[i]=a[i]}return b}
*payBets(b,w){if(!b)return;const pay=Game.odds(b.pr,this.b3)[w?0:1],hit=Object.keys(b).filter(i=>b[i]==(w?1:0)).map(Number);for(const i of hit){this.P[i].m+=pay;this.P[i].n.bet=(this.P[i].n.bet||0)+1}yield{q:'betend',b,hit,w,m:pay}}
*table(p,sp,why){const big=Math.max(...sp.map(x=>Math.abs(x[2].m||0)))>=(this.b3?300:150),win=v=>{const e=sp.find(x=>v<=x[0])[2];return(e.m||0)>=0&&(e.h||0)>=0},b=big&&sp.length==2?yield*this.bets(p,why,win):null;const v=yield*this.spin(p,why,{good:1,table:sp});const r=sp.find(x=>v<=x[0]);yield{q:'result',p:p.i,t:r[1],e:r[2],v,why};yield*this.payBets(b,win(v));yield*this.gain(p,r[2],why,'tile')}
// ---- 給料
// ---- 2026-12-30の強さ調整（r6）。数値はここだけ見ればよい
mulOf(k){const j=D.JOB[k]||{mul:1};return this.r19&&this.K.mul19&&this.K.mul19[k]||this.r14&&this.K.mul14[k]||this.r6&&j.mul6||j.mul||1}
segPay(s){return this.r14&&this.K.seg14[s]||this.r6&&this.K.k6.seg[s]||1}
altPay(j,v){const h=this.r6?this.K.k6.haishin:[30,290,700];return j=='shacho'?190:j=='ramen'?v*60:j=='ryoshi'?v*(this.r6?this.K.k6.ryoshi:50):h[v<=3?0:v<=7?1:2]}
// 画面の「次の給料」用：いまの道で通ったときの最小と最大（元気の割増し・道の倍率・子どもの費用こみ）
jadd(p){const a=this.K.job[p.job]||0;return Array.isArray(a)?a:[a,a]}
pay3(p,v){const j=this.job(p),fit=this.fit(p),A=this.K.alt[p.job];return(j.alt?(A.length==3?A[v<=3?0:v<=7?1:2]:this.lh(v,A)):this.K.base[p.rank]+this.lh(v,this.jadd(p)))+this.K.seg[p.seg]+(fit?100:0)}
fit(p){return p.h>=4||p.job=='consul'&&p.h>=3}
kidPay(p){return this.b3?0:p.kids*10+(p.kx||0)}
payRange(p){const j=D.JOB[p.job];if(!j)return null;if(this.b3)return{lo:this.pay3(p,1),hi:this.pay3(p,10),up:this.fit(p),k:1};const up=p.h>=4||p.job=='consul'&&p.h>=3,f=this.segPay(p.seg)*(up?1+this.K.fit:1),kd=p.kids*10+(p.kx||0),b=j.alt?[this.altPay(p.job,1),this.altPay(p.job,10)]:p.job=='eigyo'?[1,10].map(v=>D.BASE[p.rank]*this.mulOf(p.job)+v*12):[1,1].map(()=>D.BASE[p.rank]*this.mulOf(p.job));return{lo:Math.round(b[0]*f/5)*5-kd,hi:Math.round(b[1]*f/5)*5-kd,up,k:this.segPay(p.seg)}}
// 盤面2の「給料日と昇進試験」：先に試験（1回だけ）、そのあと給料
*payex(p,t,k){if(this.isEx(t)){const o=p.once=p.once||{},x=p.seg+p.pos+'試';if(!o[x]){o[x]=1;yield*this.exam(p,t)}}yield*this.payday(p,k)}
*payday(p,k){const pk=p.seg+p.pos,got=(p.paid=p.paid||{})[pk];p.paid[pk]=1;if(got&&this.r5){yield{q:'pay',p:p.i,m:0,k,again:1};return}if(p.out){p.out=0;yield{q:'pay',p:p.i,m:0,k,out:1};return}if(this.b3){yield*this.payday3(p,k);return}const j=this.job(p);let a;const kd=p.kids*10+(p.kx||0);
 if(j.alt){if(p.job=='shacho')a=190;else{const v=yield*this.spin(p,`${j.n}の売上`,{good:1});a=this.altPay(p.job,v)}if(p.job=='ryoshi')yield*this.hp(p,1)}
 else{a=D.BASE[p.rank]*this.mulOf(p.job);if(p.job=='eigyo'){const v=yield*this.spin(p,'今月の歩合',{good:1});a+=v*12}}
 const fit=p.h>=4&&!(p.job=='consul'&&0)||p.job=='consul'&&p.h>=3;if(fit)a*=1+this.K.fit;a*=this.segPay(p.seg);a=Math.round(a*k/5)*5-kd;let r=0;if(p.m<0){r=Math.round(p.m*.1);a+=r}p.m+=a;p.n.pay=(p.n.pay||0)+a;yield{q:'pay',p:p.i,m:a,k,fit,kd,r:-r,name:j.alt?j.n:D.RANK[p.rank]};if(p.job=='shokuhin')yield*this.hp(p,1);if(p.job=='henshu')yield*this.draw(p,1)}
// 盤面3の給料：足し算だけ。止まると+100万、借金があると-100万
*payday3(p,k){const j=this.job(p),A=j.alt?this.K.alt[p.job]:this.jadd(p);let v=1;if(A[0]!=A[A.length-1])v=yield*this.spin(p,j.alt?`${j.n}の売上。${A.length==3?`1〜3で${A[0]}万、4〜7で${A[1]}万、8〜10で${A[2]}万`:`1〜5で${A[0]}万、6〜10で${A[1]}万`}`:`今月の自由診療。1〜5で+${A[0]}万、6〜10で+${A[1]}万`,{good:1});
 const a=this.pay3(p,v)+(k>1?100:0)-(p.m<0?100:0);p.m+=a;p.n.pay=(p.n.pay||0)+a;yield{q:'pay',p:p.i,m:a,k,fit:this.fit(p),kd:0,r:0,name:j.alt?j.n:D.RANK[p.rank]};if(p.job=='shokuhin'||p.job=='ryoshi')yield*this.hp(p,1)}
// ---- 移動
*walk(p,n){while(n>0){const T=D.SEG[p.seg].tiles;if(p.pos+1>=T.length){const nx=p.go||D.SEG[p.seg].next[0];(p.fr=p.fr||{})[nx]=p.seg;p.seg=nx;p.pos=-1;p.go=null;continue}p.pos++;n--;const t=T[p.pos];yield{q:'step',p:p.i,left:n,last:n==0||!!this.halt(p,t)};if(this.halt(p,t))return;if(t.k=='pay'&&n>0)yield*this.payex(p,t,1);if(t.k=='exam'&&n>0&&!this.seen(p,t,p.seg+p.pos)){this.mark(p);yield*this.exam(p,t)}}}
nextSt(p){const o=['A','B2','B1','C1','C2','D','E2','E1','F'],r=s=>({A:0,B1:1,B2:1,C1:1,C2:1,D:2,E1:3,E2:3,F:4})[s];return ST.findIndex(([s,i])=>r(s)>r(p.seg)||(s==p.seg&&i>p.pos))}
*ride(p,to,why){const f=[p.seg,p.pos];[p.seg,p.pos]=ST[to];p.go=null;yield{q:'train',p:p.i,f,to,why};yield*this.catchUp(p)}
*catchUp(p){const aft=(s,i)=>['E1','E2','F'].includes(p.seg)||p.seg=='D'&&p.pos>i;if(aft('D',3)&&!p.love)yield*this.love(p,1);if(this.r5&&['E1','E2','F'].includes(p.seg)&&!p.j3)yield*this.change(p,D.SEG.D.tiles[29],1);if(this.r3&&aft('D',7)&&!p.famed&&!this.lone(p,D.SEG.D.tiles[7]))yield*this.family(p,D.SEG.D.tiles[7],1);if(aft('D',11)&&!p.home)yield*this.house(p,1)}
*sleepy(p){if(p.h>0||p.goal)return;yield*this.hp(p,this.K.wake);if(p.sleep>=2||p.seg=='F'){yield{q:'nap',p:p.i};yield*this.gain(p,{m:-this.K.taxi},'深夜のタクシー代','sleep');yield*this.stamp(p,'哀');return}p.sleep++;this.say(p,'電車で寝過ごす');yield{q:'sleep',p:p.i};yield*this.gain(p,{m:-this.K.taxi},'終電の寝過ごし','sleep');if(this.r5){const L=this.nexts(p),n=L[Math.floor(this.rnd()*L.length)],b=this.prevSt(p),v=yield*this.spin(p,`寝過ごし。奇数なら${this.stT(b)}に戻り、偶数なら${this.stT(n)}へ進む`,{});yield*this.stamp(p,'哀');yield*this.ride5(p,v%2?b:n,'sleep');return}const nx0=this.nextSt(p),v=yield*this.spin(p,nx0<=0?'寝過ごし。着くのは、渋谷駅':'寝過ごし。奇数なら前の駅、偶数なら次の駅',{}),nx=this.nextSt(p);let to=v%2?nx-1:nx;if(to<0)to=0;if(to>3)to=3;yield*this.stamp(p,'哀');yield*this.ride(p,to,'sleep')}
// ---- 特別マス
*exam(p,t){const j=this.job(p);if(j.alt)t={...t,t:D.EXAMALT.t,d:D.EXAMALT.by[p.job]||D.EXAMALT.d};yield*this.tshow(p,t);if(j.alt||p.rank>=5){const v=yield*this.spin(p,this.b3?j.alt?`${j.n}の評判。1〜5で200万、6〜10で400万`:`${D.RANK[5]}の特別手当。1〜5で300万、6〜10で600万`:j.alt?`${j.n}の評判。ルーレット×25万`:'役員会の特別手当。ルーレット×40万',{good:1});yield*this.gain(p,{m:this.b3?this.lh(v,j.alt?[200,400]:[300,600]):v*(j.alt?25:40)},t.t,'bonus');yield*this.stamp(p,'喜');return}
 const need=[2,3,5,6,8][p.rank];let b=p.job=='jinji'?2:0;if(p.cards.includes('nemawashi')&&(yield*this.ask(p,{q:'yes',card:'nemawashi',t:'根回しを使いますか？',d:`合格ラインは${need}以上。目に+3されます。`,v:need-b>3?1:-1}))){this.drop(p,'nemawashi');b+=3;yield{q:'card',p:p.i,c:'nemawashi'}}
 const bt=1?yield*this.bets(p,`${D.RANK[p.rank+1]}への昇進試験（${Math.max(1,need-b)}以上で合格）`,x=>x+b>=need):null;
 const v=yield*this.spin(p,`${D.RANK[p.rank+1]}への試験。${need}以上で合格${b?`（目に+${b}）`:''}`,{good:1,need:need-b});
 yield*this.payBets(bt,v+b>=need);
 if(v+b>=need){p.rank++;p.n.exam++;this.say(p,`${D.RANK[p.rank]}に昇進`);yield{q:'result',p:p.i,ok:1,t:`合格！ ${D.RANK[p.rank]}に昇進。${t.ex?'このあとの給料':'次の給料日'}から上がります。`,v};yield*this.gain(p,{m:(this.b3?100:40)*p.rank},t.t,'bonus');yield*this.stamp(p,'喜')}
 else{yield{q:'result',p:p.i,ok:0,t:'不合格。同僚がなぐさめ会を開いてくれた。元気+1とカード1枚。',v};yield*this.gain(p,{h:1,c:1},t.t,'bonus');yield*this.stamp(p,'哀')}}
*love(p,late){p.love=1;const t=D.SEG.D.tiles[3];const a=yield*this.ask(p,{q:'pick',kind:'love',t:t.t,d:(late?'電車で通りすぎたので、ここで選びます。':'')+t.d+(this.r2?'結婚したあとは、残業のたびにルーレット。'+(this.r18?3:2)+'以下が3回たまると離婚（調停代'+this.K.divorce+'万）。':''),tile:t,opts:this.loves().map(o=>({...o,...(this.r6?{d:o.d+(o.id=='solo'?this.r12?'':`。独身のあいだは、残業代が${this.K.k6.solo}倍`:this.r12?'':`。結婚後は、定時で帰るたびに+${this.K.k6.home}万`)}:{}),v:o.id=='solo'?this.r15?this.b3?this.K.partner*.7-15:this.K.solo15:250+Math.min(3,this.hmax(p)-p.h)*65:o.id=='app'?this.K.partner*.7-15:this.K.partner*.5+80}))}),o=this.loves()[a];
 if(o.sp){const b=p.m;yield*this.table(p,o.sp,o.l);if(p.partner){this.say(p,'結婚した');yield{q:'party',p:p.i};const g=this.P.filter(x=>x!=p);const gf=this.b3?100:30;for(const x of g){x.m-=gf;yield{q:'fx',p:x.i,m:-gf,h:0,src:'gift'}}yield*this.gain(p,{m:gf*g.length},'ご祝儀','bonus');yield*this.stamp(p,'喜')}else yield*this.stamp(p,'哀')}
 else{yield{q:'result',p:p.i,t:o.r,e:o.eff};this.say(p,'ひとりをきわめた');yield*this.gain(p,o.eff,o.l,'bonus');yield*this.stamp(p,'楽')}}
*house(p,late){p.home=1;const t=D.SEG.D.tiles[11],k=p.job=='fudosan'?.7:1;const a=yield*this.ask(p,{q:'pick',kind:'house',t:t.t,d:(late?'電車で通りすぎたので、ここで選びます。':'')+t.d,tile:t,opts:D.HOUSE.map(h=>({id:h.id,l:h.l,d:h.d,cost:this.b3?Math.max(0,h.cost-(k<1?200:0)):Math.round(h.cost*k),v:h.val-(this.b3?h.cost-(k<1?200:0):h.cost*k)-(p.m-h.cost*k<-100?250:0)+(h.id=='chintai'?150:0)+this.rnd()*110+(p.style=='safe'&&h.id=='umi'?-120:0)}))}),H=D.HOUSE[a];
 if(H.id=='chintai'){yield*this.gain(p,this.b3?{h:2,c:1,m:100}:{h:2,c:1},H.l,'bonus');yield*this.stamp(p,'楽');return}p.house=H.id;const HC=this.b3?Math.max(0,H.cost-(k<1?200:0)):Math.round(H.cost*k);p.houseCost=HC;this.say(p,`${H.l}を買った`);yield{q:'buy',p:p.i,id:H.id,m:HC};p.m-=HC;yield{q:'fx',p:p.i,m:-HC,h:0,src:'house'};yield*this.stamp(p,'喜')}
*family0(p,t){const a=yield*this.ask(p,{q:'pick',kind:'family',t:t.t,d:t.d,tile:t,opts:[{l:'子どもを迎える',d:`-60万。給料日ごとに-10万。終点で+${this.K.kid}万`,v:this.K.kid-90},{l:'犬か猫を迎える',d:`元気+1。終点で+${this.K.pet}万`,v:p.pet?0:this.K.pet+(p.h<4?55:0)},{l:'観葉植物を育てる',d:'元気+2、+40万',v:40+Math.min(2,this.hmax(p)-p.h)*55}]});
 if(a==0){p.kids++;this.say(p,'子どもを迎えた');yield*this.gain(p,{m:-60},t.t,'bonus');yield{q:'born',p:p.i,k:'kid'};yield*this.home(p,'初めての子育て。分担できた？ ')}else if(a==1){p.pet++;this.say(p,'犬か猫を迎えた');yield*this.gain(p,{h:1},t.t,'bonus');yield{q:'born',p:p.i,k:'pet'}}else yield*this.gain(p,{h:2,m:40},t.t,'bonus');yield*this.stamp(p,'喜')}
*family(p,t,late){if(!this.r3){yield*this.family0(p,t);return}if(t==D.SEG.D.tiles[7])p.famed=1;const K=this.K,h=Math.min(2,this.hmax(p)-p.h),N=this.r4,F=N?K.fam:{no:40,k:60,kp:180,kd:10,pd:0};const a=yield*this.ask(p,{q:'pick',kind:'family',t:t.t,d:(late?'電車で通りすぎたので、ここで選びます。':'')+t.d,tile:t,opts:[{l:'子どもなし',d:'自分の時間を大事にする。元気+2、すぐに+'+F.no+'万',v:F.no+h*55},{l:'子どもあり',d:`男の子か女の子かはルーレット。いま-${F.k}万${F.kd?`、給料日ごとに-${F.kd}万`:''}。終点で+${K.kid}万`,v:K.kid-F.k-F.kd*6},{l:'子ども＋犬か猫',d:`いま-${F.kp}万${F.kd?`、給料日ごとに-${F.kd+F.pd}万`:''}。終点で+${K.kid+K.pet}万。犬か猫かは、次の画面で選ぶ`,v:K.kid+K.pet-F.kp-(F.kd+F.pd)*6-(p.m<F.kp?200:0)}]});
 if(a==0){this.say(p,'自分の時間を選んだ');yield*this.gain(p,{h:2,m:F.no},t.t,'bonus');yield*this.stamp(p,'喜');return}
 yield*this.gain(p,{m:-(a==1?F.k:F.kp)},t.t,'bonus');p.kx=(p.kx||0)+F.kd-10+(a==2?F.pd:0);p.px=(p.px||0)+(a==2?F.pd:0);const v=this.d10(),b=v<=5;yield{q:'spin',p:p.i,v,why:'男の子か、女の子か。1〜5は男の子、6〜10は女の子'};p.kids++;p[b?'boys':'girls']=(p[b?'boys':'girls']||0)+1;this.say(p,`${b?'男の子':'女の子'}が生まれた`);yield{q:'result',p:p.i,ok:1,v,t:`元気な${b?'男の子':'女の子'}が、家族になった。`};yield{q:'born',p:p.i,k:'kid'};
 if(a==2){const c=yield*this.ask(p,{q:'pick',kind:'pet',t:'犬か、猫か',d:'家族会議は、10分で終わった。',opts:[{l:'犬を迎える',d:'いますぐ元気+2（1回だけ）',v:h*55+10},{l:'猫を迎える',d:'いますぐカードを1枚もらう（1回だけ）',v:60}]});p.pet++;p[c?'cats':'dogs']=(p[c?'cats':'dogs']||0)+1;this.say(p,`${c?'猫':'犬'}を迎えた`);yield{q:'born',p:p.i,k:'pet'};yield*this.gain(p,c?{c:1}:{h:2},t.t,'bonus')}
 yield*this.stamp(p,'喜');yield*this.home(p,'初めての子育て。分担できた？ ')}
// 結婚後：残業と子どもの行事のたびに回す。2以下がたまって3回で離婚
*home(p,why){if(!this.r2||!p.partner||p.goal)return;const f=p.fail||0,X=this.r18?3:this.r5?2:3,w=`${why}${X}以下なら「すれ違い」（いま${f}回、3回で離婚）`;let v=this.d10();yield{q:'spin',p:p.i,v,why:w};if(v<=X&&p.cards.includes('yarinaoshi')){if(yield*this.ask(p,{q:'yes',card:'yarinaoshi',t:`「${v}」が出ました。回し直しますか？`,d:w,v:f>0?1:-1})){this.drop(p,'yarinaoshi');yield{q:'card',p:p.i,c:'yarinaoshi'};v=this.d10();yield{q:'spin',p:p.i,v,why:w}}}
 if(v>X){yield{q:'home',p:p.i,ok:1,n:f};return}p.fail=f+1;if(p.fail<3){yield{q:'home',p:p.i,ok:0,n:p.fail};return}p.fail=0;p.partner=0;p.div=1;this.say(p,'離婚した','m');yield{q:'divorce',p:p.i,m:this.r5?this.K.divorce:0};if(this.r5)yield*this.gain(p,{m:-this.K.divorce},'離婚の調停代','divorce');if(this.r5&&p.kids+p.pet>0)yield*this.custody(p);yield*this.hp(p,-1);yield*this.stamp(p,'哀')}
// 離婚のとき、子どもとペットの親権をまとめて1回で決める
*custody(p){const w=[p.kids&&`子ども${p.kids}人`,p.pet&&'ペット'].filter(Boolean).join('と'),v=yield*this.spin(p,`${w}の親権。6以上なら、いっしょに暮らせる`,{good:1,need:6}),ok=v>=6;yield{q:'result',p:p.i,ok:ok?1:0,v,t:ok?`${w}は、いっしょに暮らすことになった。`:`${w}は、相手の家で暮らすことになった。${p.kids?`${this.b3?`教育費は、${p.kids*300}万をいま払う。`:`教育費は、これからも給料日ごとに${p.kids*10+(p.kx||0)-(p.px||0)}万払う。`}`:''}`};if(!ok){const K0=p.kids;this.say(p,`${w}の親権を失った`,'m');p.kx=p.kids?p.kids*10+(p.kx||0)-(p.px||0):0;p.edu=this.b3?p.kids:p.kx;p.px=0;p.kids=0;p.pet=0;p.boys=p.girls=p.dogs=p.cats=0;yield{q:'fam',p:p.i};if(this.b3){const n=p.edu?K0:0;p.kx=p.edu=0;if(n)yield*this.gain(p,{m:-n*300},'子どもの教育費','edu')}}}
*quit(p,t){const al=this.shuf(Object.keys(D.JOB).filter(k=>!D.JOB[k].alt&&!(this.r10&&D.JOB[k].off)&&!this.P.some(x=>x.job==k))).slice(0,2),dn=Math.max(0,p.rank-1),old=this.job(p).n;this.say(p,`${old}を離職`,'m');
 const a=yield*this.ask(p,{q:'pick',kind:'job',t:t.t,d:t.d,tile:t,opts:[...al.map(k=>({id:k,l:`${D.JOB[k].n}に再就職`,d:`${D.JOB[k].d}。役職は${p.rank?'1つ下がって':''}${D.RANK[dn]}`,v:D.JOB[k].mul*300-(p.rank?this.K.retire+150:0)})),{l:'しばらく休む',d:`元気が満タンになる。次の給料日は、給料なし。そのあと同じ仕事・${D.RANK[p.rank]}で復帰`,v:D.JOB[p.job].mul*300-D.BASE[p.rank]*1.2+(this.hmax(p)-p.h)*65}]});
 if(a<al.length){p.job0=p.job0||p.job;p.job=al[a];p.rank=dn;p.h=Math.min(p.h,this.hmax(p));this.say(p,`${D.JOB[p.job].n}${this.b3?'として再出発':'に再就職'}`);yield{q:'job',p:p.i,id:p.job}}else{p.out=1;yield*this.gain(p,{h:5},t.t,'bonus')}yield*this.stamp(p,t.e)}
*fire(p,t){yield*this.tshow(p,t);const H=D.HOUSE.find(h=>h.id==p.house);p.house=null;p.burnt=H.l;this.say(p,`${H.l}が火事でなくなった`,'m');yield{q:'fire',p:p.i,l:H.l};const o=this.P.filter(x=>x!=p);const gf=this.b3?100:30;for(const x of o){x.m-=gf;yield{q:'fx',p:x.i,m:-gf,h:0,src:'gift'}}yield*this.gain(p,{m:gf*o.length},'火事のお見舞い','bonus');yield*this.stamp(p,t.e)}
*route(p,t,opts){const a=yield*this.ask(p,{q:'pick',kind:'route',t:t.t,d:t.d,tile:t,opts:opts.map(s=>({id:s,l:D.SEG[s].n,d:D.SEG[s].desc+(this.b3?`。給料日は${D.SEG[s].tiles.filter(x=>x.k=='pay').length}回、この道の給料は+${this.K.seg[s]}万`:this.segPay(s)!=1?`。給料日は${D.SEG[s].tiles.filter(x=>x.k=='pay').length}回、1回の額は${this.segPay(s)}倍`:'')}))});p.go=opts[a];this.say(p,`${D.SEG[p.go].n}へ`)}
// 定時で帰ったときのお金：結婚していれば家計が助かり、元気が満タンなら副業がはかどる
safePay(p){return this.r12?0:this.r6?(p.partner?this.K.k6.home:0)+(p.h>=this.hmax(p)?this.K.k6.full:0):0}
stayPay(p){if(this.b3)return 800+p.rank*100;const[a,b]=this.r6?this.K.k6.stay:[200,40];return a+p.rank*b}
*change(p,t,late){p.j3=1;const al=this.shuf(['ramen','haishin','shacho','ryoshi']).slice(0,2);const f=x=>({ramen:330,haishin:335,shacho:190+2000*.4/4.5,ryoshi:275+45})[x]*(this.b3?9:4.5),now=(this.b3?.5:1)*0+(this.b3?this.K.base[p.rank]+this.jadd(p)[0]+100:D.BASE[p.rank]*(this.job(p).mul||1))*4.6+p.rank*this.K.retire+(200+p.rank*40)+260+this.rnd()*500;
 const a=yield*this.ask(p,{q:'pick',kind:'job',t:t.t,d:(late?'電車で通りすぎたので、ここで選びます。':'')+(this.b3?'いまの職場に残るか、新しい場所で働くか。':'会社に残るか、海辺の町で新しい仕事を始めるか。'),tile:t,opts:[{l:`${this.job(p).n}を続ける`,d:`慰留金${this.stayPay(p)}万。役職と退職金（${p.rank*this.K.retire}万）も残る`,v:now},...al.map(k=>({id:k,l:D.JOB[k].n,d:D.JOB[k].d+(this.r19&&p.rank?`。いま退職金${p.rank*this.K.quit19}万をもらえる`:''),v:f(k)+(this.r19?p.rank*this.K.quit19:0)+this.rnd()*300+(p.style=='greedy'?150:0)-(p.style=='safe'?150:0)}))]});
 if(a==0)yield*this.gain(p,{m:this.stayPay(p)},'慰留金','bonus');else{const k=al[a-1];p.job0=p.job0||p.job;p.job=k;p.h=Math.min(p.h,this.hmax(p));this.say(p,`${D.JOB[k].n}${this.b3?'になった':'に転職'}`);yield{q:'job',p:p.i,id:k};yield*this.gain(p,this.r19&&p.rank?{h:2,m:p.rank*this.K.quit19}:{h:2},'転職','bonus')}yield*this.stamp(p,a?'楽':'喜')}
*last(p,t){const B=this.b3,half=B?Math.max(400,Math.min(2400,Math.round(Math.max(0,p.m)/2/100)*100)):Math.max(200,Math.min(1200,Math.round(Math.max(0,p.m)/2/10)*10)),X=B?[300,400,1200,4000]:[150,200,600,2000];
 const a=yield*this.ask(p,{q:'pick',kind:'last',t:t.t,d:t.d,tile:t,opts:[{l:'まっすぐ帰る',d:`+${X[0]}万、元気+1`},{l:'大か小か',d:`${half}万をかける。当たれば同じ額が増える（5以下か、6以上か）`},{l:'一点に夢をかける',d:`${X[1]}万をかけて数字を1つ選ぶ。隣の数字でも+${X[2]}万、ぴったりなら+${X[3]}万`}]});
 if(a==0){yield*this.gain(p,{m:X[0],h:1},t.t,'bonus');yield*this.stamp(p,'楽');return}
 if(a==1){const b=yield*this.ask(p,{q:'pick',kind:'bet',t:'大か小か',d:`${half}万の勝負`,opts:[{l:'小（1〜5）',v:1},{l:'大（6〜10）',v:1}]});const bt=yield*this.bets(p,`${half}万の大勝負`,x=>(x>5)==(b==1));const v=this.d10();yield{q:'spin',p:p.i,v,why:`${half}万の大勝負。${b?'6以上':'5以下'}で勝ち`,big:1};const w=(v>5)==(b==1);yield*this.payBets(bt,w);yield{q:'result',p:p.i,ok:w?1:0,v,t:w?'海に向かって、ガッツポーズ。カモメも鳴いた。':'波の音だけが、やさしかった。'};yield*this.gain(p,{m:w?half:-half},t.t,'bet');this.say(p,w?'最後の勝負に勝った':'最後の勝負に敗れた');yield*this.stamp(p,w?'喜':'哀');return}
 const c=(yield*this.ask(p,{q:'pick',kind:'num',t:'数字を1つ選ぶ',d:`${X[1]}万の夢。10と1も、隣どうし`,opts:Array.from({length:10},(_,i)=>({l:String(i+1),v:1}))}))+1,v=this.d10();yield{q:'spin',p:p.i,v,why:`ねらいは「${c}」`,big:1,aim:c};const df=Math.min(Math.abs(v-c),10-Math.abs(v-c));yield{q:'result',p:p.i,ok:df<2?1:0,v,t:df==0?'ぴったり！ 40年分の運が、いま来た。':df==1?'おしい！ でも、夢の半分は当たった。':'夢は、夢のままが美しい。'};yield*this.gain(p,{m:df==0?X[3]:df==1?X[2]:-X[1]},t.t,'bet');yield*this.stamp(p,df<2?'喜':'哀')}
*tshow(p,t){yield{q:'tile',p:p.i,t}}
*all(p,t){yield*this.tshow(p,t);const ids=this.P.map(x=>x.i),v=yield*this.spinAll(t.t,ids);if(t.a=='low'){const L=this.P[v.indexOf(Math.min(...v))];yield{q:'result',p:L.i,ok:0,t:`${L.name}が${t.v}万を払います。`};yield*this.gain(L,{m:-t.v},t.t,'tile');if(t.hh)for(const x of this.P)if(x!=L&&!x.goal)yield*this.hp(x,1)}else{const W=this.P[v.indexOf(Math.max(...v))];yield{q:'result',p:W.i,ok:1,t:`${W.name}が${t.v}万をもらいます。`};yield*this.gain(W,{m:t.v},t.t,'bonus')}yield*this.stamp(p,t.e)}
*duel(p,t){const o=this.P.filter(x=>x!=p);yield*this.tshow(p,t);const a=yield*this.ask(p,{q:'pick',kind:'who',t:'誰と勝負する？',d:'',opts:o.map(x=>({l:x.name,d:`持ち金 ${x.m.toLocaleString()}万`,who:x.i,v:this.worth(x)/1000}))}),r=o[a];const v=yield*this.spinAll(t.t,[p.i,r.i]),W=v[0]>v[1]?p:r,L=W==p?r:p;yield{q:'result',p:W.i,ok:1,t:`${W.name}の勝ち。${L.name}から${t.v}万をもらいます。`};const b=L.m;yield*this.gain(L,{m:-t.v},t.t,'duel');yield*this.gain(W,{m:Math.max(0,b-L.m)},t.t,'bonus');yield*this.stamp(p,W==p?t.e:'哀')}
*land(p){const t0=this.tile(p);let t=t0;if(!t)return;t=this.now(t);const kid=t.kid&&p.kids;if(t.alt&&(t.alt.need=='corp'?this.job(p).alt:!p[t.alt.need]))t={...t,...t.alt};
 const mate=this.P.filter(x=>x!=p&&!x.goal&&x.seg==p.seg&&x.pos==p.pos&&x.pos>=0);
 const sn=this.seen(p,t0,p.seg+p.pos);this.mark(p);
 if(sn||this.lone(p,t))yield{q:'seen',p:p.i,t:t0,lone:sn?0:1};else if(t.x=='quit')yield*this.quit(p,t);else if(t.x=='fire')yield*this.fire(p,t);else switch(t.k){case'pay':if(!this.isEx(t)||(p.once||{})[p.seg+p.pos+'試'])yield*this.tshow(p,t);yield*this.payex(p,t,1.5);break;
 case'j1':case'j2':yield*this.route(p,t,D.SEG[p.seg].next);break;
 case'j3':if(!(this.r8&&p.j3))yield*this.change(p,t);yield*this.route(p,t,['E1','E2']);break;
 case'exam':yield*this.exam(p,t);break;case'love':if(!p.love)yield*this.love(p);break;case'house':if(!p.home)yield*this.house(p);break;case'family':yield*this.family(p,t);break;case'last':yield*this.last(p,t);break;
 case'all':yield*this.all(p,t);break;case'duel':yield*this.duel(p,t);break;
 case'station':{if(this.r5){const L=this.nexts(p),free=p.job=='ekiin',c=this.K.ride5;if(!L.length){yield*this.tshow(p,t);yield*this.gain(p,{h:1},t.t,'bonus');yield*this.stamp(p,t.e);break}const a=yield*this.ask(p,{q:'pick',kind:'station',t:t.t,d:t.d,tile:t,opts:[{l:'ホームでひとやすみ',d:'元気+1と「楽」スタンプ',v:80},...L.map(k=>({l:`${this.stT(k)}まで乗る`,d:`${free?'無料':`-${c}万`}。「楽」スタンプとカード1枚。${this.r16?(n=>n?`途中の給料日${n}回ぶんももらえる`:'途中に給料日はない')(this.rideWay(p,k).length):'途中の給料日は通らない'}${L.length>1?`（${D.SEG[ST5[k][0]].n}）`:''}`,v:(free?70:20)+(this.r16?this.rideWay(p,k).length*45:0)}))]});yield*this.stamp(p,t.e);if(a==0)yield*this.gain(p,{h:1},t.t,'bonus');else{if(!free)yield*this.gain(p,{m:-c},t.t,'bonus');yield*this.draw(p);yield*this.ride5(p,L[a-1],'ride')}break}const nx=this.nextSt(p),free=p.job=='ekiin';if(nx<0){yield*this.tshow(p,t);yield*this.gain(p,{h:1},t.t,'bonus');yield*this.stamp(p,t.e);break}const nt=D.SEG[ST[nx][0]].tiles[ST[nx][1]];const a=yield*this.ask(p,{q:'pick',kind:'station',t:t.t,d:t.d,tile:t,opts:[{l:'ホームでひとやすみ',d:'元気+1と「楽」スタンプ',v:80},{l:`${nt.t}まで乗る`,d:`${free?'無料':`-${this.K.ride}万`}。「楽」スタンプとカード1枚。途中の給料日は通らない${p.seg=='D'?'。転職と、20〜33年目もまるごと飛ばす':''}`,v:free?70:20}]});yield*this.stamp(p,t.e);if(a==0)yield*this.gain(p,{h:1},t.t,'bonus');else{if(!free)yield*this.gain(p,{m:-this.K.ride},t.t,'bonus');yield*this.draw(p);yield*this.ride(p,nx,'ride')}break}
 case'goal':{const b=this.K.goal[this.goaled]||0;p.goal=++this.goaled;p.goalRound=this.round;this.say(p,`${p.goal}着で終点に到着`);yield{q:'goal',p:p.i,n:p.goal,m:b};yield*this.gain(p,{m:b},'到着祝い','bonus');break}
 default:{if(t.ch){const a=yield*this.ask(p,{q:'pick',kind:'tile',t:t.t,d:t.d,tile:t,opts:t.ch}),o=t.ch[a];if(o.sp)yield*this.table(p,o.sp,t.t);else{yield{q:'result',p:p.i,t:o.r,e:o};yield*this.gain(p,o,t.t,'tile')}}else{yield*this.tshow(p,t);yield*this.gain(p,t,t.t,'tile');if(t.sp)yield*this.table(p,t.sp,t.t)}yield*this.stamp(p,t.e);if(kid)yield*this.home(p,'反抗期の夜。話を聞けた？ ');if(t.f&&!p.goal){yield*this.walk(p,t.f);const T=this.tile(p);/* マスの効果で進んだ先は、何も起きない。必ず止まるマスと給料日（通ったあつかい）だけは別 */if(this.r11&&T&&!this.halt(p,T)){if(T.k=='pay')yield*this.payex(p,T,1);else yield{q:'seen',p:p.i,t:T,moved:1};return}yield*this.land(p);return}}}
 if(mate.length&&!p.goal&&!(this.r7&&this.stops(D.SEG[p.seg].tiles[p.pos]||{}))&&mate.some(x=>x.seg==p.seg&&x.pos==p.pos)){const x=mate[0];yield{q:'meet',p:p.i,o:x.i};yield*this.hp(x,1);yield*this.hp(p,1)}}
// ---- カードを使う
*use(p,a){const c=a.card;if(!p.cards.includes(c))return 0;this.drop(p,c);p.n.used++;const o=a.to!=null?this.P[a.to]:null;yield{q:'card',p:p.i,c,to:a.to};switch(c){
 case'yukyu':yield*this.gain(p,{h:5},'','card');break;case'kyujitsu':if(p.partner){const a=p.fail||0,b=Math.max(0,a-2);p.fail=b;yield{q:'result',p:p.i,ok:1,t:`ふたりでゆっくり話せた。すれ違いが${a}から${b}に減った。`}}else yield*this.gain(p,{h:2},'','card');break;case'gochi':{const r=this.P.filter(x=>x!=p).sort((x,y)=>y.m-x.m)[0];const b=r.m;yield*this.gain(r,{m:this.b3?-300:-160},'後輩へのごちそう','duel');yield*this.gain(p,{m:Math.max(0,b-r.m)},'','card');break}
 case'marunage':yield*this.gain(o,{h:-2},'','card');yield*this.gain(p,{h:2},'','card');yield*this.stamp(o,'怒');yield*this.sleepy(o);break;
 case'meishi':{const m=this.b3?200:90;yield*this.gain(p,{m},'','card');yield*this.gain(o,{m},'','card')};yield*this.stamp(p,'喜');yield*this.stamp(o,'喜');break;
 case'stamp':{const e=EM.slice().sort((x,y)=>p.s[x]-p.s[y])[0];yield*this.stamp(p,e);break}
 case'douki':for(const x of this.P)if(!x.goal)yield*this.gain(x,{h:1},'','card');yield*this.gain(p,{m:this.b3?200:90},'','card');yield*this.stamp(p,'楽');break;
 case'bonus':{const v=yield*this.spin(p,this.b3?'臨時ボーナス。1〜5で200万、6〜10で400万':'臨時ボーナス。ルーレット×30万',{good:1});yield*this.gain(p,{m:this.b3?this.lh(v,[200,400]):v*30},'','card');break}
 case'shanai':{const t=[p.seg,p.pos,p.go];[p.seg,p.pos,p.go]=[o.seg,o.pos,o.go];[o.seg,o.pos,o.go]=t;yield{q:'swap',p:p.i,o:o.i};yield*this.catchUp(p);yield*this.catchUp(o);if([p,o].some(x=>{const t=this.tile(x);return t&&t.k&&/^j/.test(t.k)&&!x.go}))for(const x of[p,o]){const t=this.tile(x);if(t&&/^j/.test(t.k||'')&&!x.go)yield*this.route(x,t,D.SEG[x.seg].next)}break}
 case'sanbai':p.x.tri=1;break;case'taxi':p.x.taxi=a.num;p.lt=p.n.turns;break;case'teiki':p.x.teiki=1;break}return 1}
usable(p){return p.cards.filter(c=>{const d=D.CARD[c];if(d.t!='pre')return false;const o=this.P.filter(x=>x!=p&&!x.goal);if((c=='marunage'||c=='shanai')&&!o.length)return false;if(c=='shanai'&&p.pos<0)return false;if(c=='taxi'&&this.r9&&p.lt&&p.n.turns-p.lt<3)return false;if(c=='teiki'&&(this.r5?!this.nexts(p).length:this.nextSt(p)<0))return false;if(c=='yukyu'&&p.h>=this.hmax(p))return false;if(c=='kyujitsu'&&(p.partner?!p.fail:p.h>=this.hmax(p)))return false;if(c=='sanbai'&&this.flag.noover)return false;return true})}
*turn(p){p.n.turns++;p.x={};const wed=p.partner;yield{q:'turn',p:p.i};
 if(p.goal){const v=this.d10();yield{q:'spin',p:p.i,v,why:this.b3?'海辺でのんびり。1〜5で200万、6〜10で400万':`海辺でのんびり。ルーレット×${this.K.pension}万`,small:1};yield*this.gain(p,{m:this.b3?this.lh(v,[200,400]):v*this.K.pension},'海辺の年金','pension');return}
 let used=0,mode=null;while(!mode){const a=yield*this.ask(p,{q:'act',cards:used?[]:this.usable(p),over:!this.flag.noover,tri:!!p.x.tri,cost:p.run&&!this.r12?2:1,flat:this.r12,busy:!!this.flag.busy,rate:this.rate(p),two:this.b3?this.over3(p):null,home:this.safePay(p)});if(a.card){used=1;yield*this.use(p,a);if(p.x.taxi||p.x.teiki)p.run=0;if(p.x.taxi){yield*this.walk(p,p.x.taxi);yield*this.land(p);yield*this.sleepy(p);return}if(p.x.teiki){if(this.r5)yield*this.ride5(p,yield*this.whichSt(p),'ride');else yield*this.ride(p,this.nextSt(p),'ride');yield*this.stamp(p,'楽');yield*this.sleepy(p);return}if(p.x.tri)mode='over'}else mode=a.mode=='over'&&!this.flag.noover?'over':'safe'}
 const v=yield*this.spin(p,mode=='over'?`${this.job(p).alt?'夜まで働いて進む':'残業して進む'}。${this.b3?`1〜5で${this.over3(p)[0]}万、6〜10で${this.over3(p)[1]}万`:`目×${this.rate(p)}万`}`:this.job(p).alt?'早じまいして進む':'定時で帰って進む',{move:1,mode});
 if(mode=='over'){p.n.over++;yield*this.gain(p,{m:this.b3?this.lh(v,this.over3(p)):v*this.rate(p),h:this.r12?-1:(p.run?-2:-1)-(v<=2?1:0)},'','over');p.run++}else{p.n.safe++;p.run=0;let h=p.job=='koukoku'?0:p.job=='yakusho'?2:1;if(this.flag.noover)h++;yield*this.gain(p,this.r6?{h,m:this.safePay(p)}:{h},'','safe')}
 const go=v+this.rush;yield*this.walk(p,go);yield*this.land(p);if(mode=='over'&&wed)yield*this.home(p,'残業で帰りが遅くなった。');yield*this.sleepy(p)}
// 盤面3の残業代：[1〜5, 6〜10]
over3(p){let a=this.K.over[0],b=this.K.over[1];const u=(p.seg=='C1'?100:0)+(p.job=='se'?100:0)+(p.rank>=3?100:0),x=(this.flag.busy?2:1)*(p.x.tri?3:1);return[(a+u)*x,(b+u)*x]}
rate(p){let r=(this.r12?this.K.over12:this.r6?this.K.k6.over:this.K.over)+this.K.overRank*p.rank;if(this.r6&&!this.r12&&p.love&&!p.partner)r*=this.K.k6.solo;if(p.job=='se')r*=1.5;if(p.seg=='C1')r*=1.5;if(this.flag.busy)r*=2;if(p.x.tri)r*=3;return Math.round(r)}
*doNews(){if(!this.news.length)this.news=this.shuf(D.NEWS.filter(n=>this.r2?!n.old:!n.r2));const n=this.news.pop();yield{q:'news',n};const L=this.P,B=this.b3,Z=this.o.bd==4,g=(p,e)=>this.gain(p,e,n.t,'news');switch(n.id){
 case'delay':for(const p of L)if(!p.goal)yield*g(p,{h:-1,m:p.job=='ekiin'?B?200:100:0});break;case'snow2':for(const p of L)if(!p.goal)yield*g(p,p.job=='ekiin'?{h:-1,m:B?200:100}:{h:1});break;case'snow':for(const p of L)if(!p.goal)yield*g(p,{h:-1,m:p.job=='ekiin'?B?200:100:0});break;case'raise':for(const p of L)yield*g(p,{m:B?p.rank<2?300:100:p.rank<2?130:70});break;case'cut':for(const p of L)if(p.rank>=2&&!this.job(p).alt)yield*g(p,{m:(B?-100:-40)*p.rank});break;case'price':for(const p of L)yield*g(p,{m:p.job=='shokuhin'?B?200:80:B?-100:-50});break;case'friday':for(const p of L)if(!p.goal)yield*g(p,{h:2});break;
 case'bingo':{const v=yield*this.spinAll(n.t,L.map(x=>x.i)),W=L[v.indexOf(Math.max(...v))];yield*g(W,{m:Z?1000:B?500:240});break}case'kanji':{const v=yield*this.spinAll(n.t,L.map(x=>x.i)),W=L[v.indexOf(Math.min(...v))];yield*g(W,{m:Z?-600:B?-300:-130});for(const p of L)if(p!=W&&!p.goal)yield*g(p,{h:1});break}
 case'ai':for(const p of L){if(p.rank<=2){if(!p.goal)yield*g(p,{h:1})}else yield*g(p,{m:B?-200:-80})}break;case'stock':{const v=this.d10();yield{q:'spin',p:-1,v,why:'今日の株価。5以下で下がり、6以上で上がる'};for(const p of L)if(p.m>0)yield*g(p,{m:Z?v>5?800:-600:B?v>5?400:-300:Math.round(p.m*(v>5?.12:-.08))});break}
 case'sankan':for(const p of L){if(p.goal)continue;if(p.partner)yield*this.home(p,p.kids?'授業参観に間に合う？ ':'めいっ子の授業参観。夫婦で間に合う？ ');else yield*g(p,{m:B?100:40})}break;case'noover':this.flag.noover=1;break;case'busy':this.flag.busy=1;break;case'oshi':{const p=L.slice().sort((a,b)=>a.m-b.m)[0];yield*g(p,{m:Z?800:B?400:180,c:1});break}case'fuji':for(const p of L)yield*this.stamp(p,'楽');break;case'lost':for(const p of L)if(!p.goal)yield*this.draw(p);break;case'claim':for(const p of L){yield*g(p,{m:B?200:80});yield*this.stamp(p,'怒')}break}
 for(const p of L)yield*this.sleepy(p)}
*play(){const pool=this.shuf(Object.keys(D.JOB).filter(k=>!D.JOB[k].alt&&!(this.r10&&D.JOB[k].off)));
 for(const p of this.P){const o=pool.splice(0,3);const a=yield*this.ask(p,{q:'pick',kind:'job',first:1,t:this.b3?'採用の連絡が3つ届きました':'内定が3つ届きました',d:this.b3?'最初の職場を選んでください。':'最初の会社を選んでください。',opts:o.map(k=>({id:k,l:D.JOB[k].n,k:D.JOB[k].k,d:D.JOB[k].d+(this.b3&&this.K.sign[k]?`。最初に祝い金${this.K.sign[k]}万`:''),v:this.rnd()*50}))});p.job=o[a];pool.push(...this.shuf(o.filter((_,i)=>i!=a)));p.h=Math.min(p.h,this.hmax(p));yield{q:'job',p:p.i,id:p.job};if(this.b3&&this.K.sign[p.job])yield*this.gain(p,{m:this.K.sign[p.job]},'入職の祝い金','bonus');if(p.job=='ekiin'){p.cards.push('teiki');yield{q:'draw',p:p.i,c:'teiki'}}if(p.job=='henshu'){yield*this.draw(p,1);yield*this.draw(p,1)}}
 while(this.P.some(p=>!p.goal)&&this.round<80){this.round++;this.flag={};yield{q:'round',n:this.round};if(this.from5&&this.round==this.from5)for(const p of this.P)if(['E1','E2','F'].includes(p.seg))p.j3=1;if(this.from3&&this.round==this.from3)for(const p of this.P)if(['E1','E2','F'].includes(p.seg)||p.seg=='D'&&p.pos>=7)p.famed=1;if(this.from&&this.round==this.from){this.news=[];for(const p of this.P)if(p.cards.includes('shanai')){this.drop(p,'shanai');yield*this.draw(p)}}if(this.round%2==0)yield*this.doNews();for(const p of this.P){if(this.P.every(x=>x.goal))break;yield*this.turn(p)}this.hist.push(this.P.map(p=>[Math.round(this.worth(p)),+this.prog(p).toFixed(3),p.m,p.h]))}
 const S=this.settle();yield{q:'end',S};return S}
// ---- 精算：全員を同じ順番で開けていく
settle(){const K=this.K,C=[];const add=(id,t,d,f)=>C.push({id,t,d,v:this.P.map(f)});
 add('cash','残ったお金','ICカードの残高',p=>({v:p.m}));
 add('job','40年分の退職金',`役職×${K.retire}万。上場は7以上`,p=>{const j=this.job(p);if(p.job=='shacho'){const r=this.d10();return{r,rt:'7以上で上場',v:r>=7?this.b3?K.up:2000:0,n:r>=7?`目は${r}。上場！`:`目は${r}。上場は夢のまま`}}return j.alt?{v:0,n:`${j.n}に定年はない`}:{v:p.rank*K.retire,n:D.RANK[p.rank]}});
 add('house','家の値段','ルーレットでその日の相場が決まる',p=>{const H=D.HOUSE.find(h=>h.id==p.house);if(!H)return{v:0,n:p.burnt?`${p.burnt}は火事でなくなった`:'ずっと賃貸'};let r=this.d10();if(p.job=='fudosan'||p.job0=='fudosan')r=Math.min(10,r+2);if(this.b3)return{r,rt:H.l,v:this.lh(r,H.two),n:`${H.l}・目は${r}`};return{r,rt:H.l,v:Math.round(H.val*(H.lo+(H.hi-H.lo)*(r-1)/9)/10)*10,n:`${H.l}・目は${r}`}});
 add('family','家族','結婚・子ども・犬や猫',p=>({v:p.partner*K.partner+p.kids*K.kid+p.pet*K.pet,n:[p.partner&&'結婚',p.kids&&`子ども${p.kids}`,p.pet&&`犬か猫${p.pet}`].filter(Boolean).join('・')||(p.div?'離婚して一人':'気ままな一人')}));
 add('album','喜怒哀楽のアルバム',`4色そろうごとに${K.album}万`,p=>({v:p.album*K.album,n:`${p.album}冊`}));
 add('rest','残った元気',`元気1つにつき${K.heartEnd}万`,p=>({v:p.h*K.heartEnd+p.cards.length*K.cardEnd,n:`元気${p.h}`}));
 const T=this.P.map((p,i)=>C.reduce((a,c)=>a+c.v[i].v,0)),before=T,rk=T.map(v=>1+T.filter(x=>x>v).length);
 return{C,T,before,rk,title:this.titles(T,rk)}}
titles(T,rk){const L=this.P,out=Array(L.length).fill(null),top=(f,min)=>{const b=L.filter(p=>!out[p.i]).map(p=>[f(p),p]).sort((a,b)=>b[0]-a[0]);return b.length&&b[0][0]>=min&&(b.length<2||b[0][0]>b[1][0])?b[0][1]:null},set=(f,min,t,d)=>{const p=top(f,min);if(p)out[p.i]=[t,d]};
 set(p=>p.sleep,2,'環状線の住人','電車で2回寝過ごした。車掌さんと顔なじみ。');set(p=>this.job(p).alt?1+p.i*.01:0,1,'海辺の開拓者','会社を飛び出し、自分の名前で働いた。');set(p=>p.rank,4,'最上階の人','名刺の肩書きが、名前より長い。');set(p=>p.div?1+p.i*.01:0,1,'人生の再出発','ひとりの食卓も、だんだん上手になった。');set(p=>p.n.over-p.n.safe,5,'終電の主','会社の電気は、この人が消していた。');set(p=>p.n.safe-p.n.over,5,'17時の彗星','帰るところを見た人は、誰もいない。');set(p=>p.kids+p.pet,2,'にぎやかな食卓','家に帰ると、いつも誰かが走ってくる。');set(p=>p.album,4,'人生の味わい王','喜怒哀楽のスタンプを、誰よりも集めた。');set(p=>p.n.used,4,'根回しの達人','カードの切り方で、会社が動いた。');set(p=>-p.m,1,'借金もまた思い出','マイナスから見える景色もある。');set(p=>p.solo,1,'ひとり時間の名人','予定表は、全部自分のもの。');set(p=>p.goal==1?1:0,1,'海に一番乗り','夕日を、いちばん長く見た人。');
 for(const p of L)if(!out[p.i])out[p.i]=rk[p.i]==1?['環状線の星','ふつうに見えて、いちばん強かった。']:['おだやかな通勤者','大きな事件もなく、毎日ちゃんと帰ってきた。'];return out}
}
Game.EM=EM;Game.ST=ST5;Game.ST0=ST;root.Game=Game;if(typeof module!=='undefined')module.exports=Game;
})(typeof window!=='undefined'?window:globalThis);
