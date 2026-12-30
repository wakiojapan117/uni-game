/* ニムート：小さい数から順に列へ。6枚目を置いた人が、その列を引き取る。絵・動き・音は元のニムート（公開版の一番上のページ）から */
(()=>{
const pts=c=>c===55?7:c%11===0?5:c%10===0?3:c%5===0?2:1,sum=a=>a.reduce((x,c)=>x+pts(c),0);
const GD={"0":[66,"M33 0C77 0 77 100 33 100C-11 100 -11 0 33 0ZM33 19C46 35 46 65 33 81C20 65 20 35 33 19Z"],"1":[46,"M0 37C13 29 22 15 25 0H46V100H16V38C11 40 5 40 0 37Z"],"2":[67,"M0 37C0 11 15 0 34 0C56 0 67 13 67 31C67 49 51 62 39 75H67L60 100H0V79C19 62 37 47 37 33C37 27 34 24 29 24C19 24 9 28 0 37Z"],"3":[67,"M0 31C3 8 17 0 34 0C54 0 64 10 64 25C64 36 58 43 50 47C61 51 67 60 67 71C67 90 53 100 32 100C15 100 3 91 0 72C9 77 18 78 26 77C34 76 37 73 37 68C37 62 31 59 18 59V40C30 40 35 37 35 31C35 26 31 24 26 24C17 24 8 26 0 31Z"],"4":[74,"M29 0H62V57H74L68 80H62V100H33V80H0V61C14 44 25 23 29 0ZM34 29C31 41 26 50 20 57H34Z"],"5":[67,"M8 0H66L58 25H31L30 36C52 33 67 46 67 66C67 88 52 100 31 100C15 100 3 91 0 73C9 78 18 79 26 77C34 75 38 71 38 65C38 56 27 53 4 60Z"],"6":[67,"M62 0C59 14 51 23 43 33C58 35 67 48 67 65C67 87 53 100 33 100C13 100 0 86 0 64C0 33 24 7 62 0ZM33 49C43 59 43 75 33 85C23 75 23 59 33 49Z"],"7":[67,"M0 0H67V15C52 37 43 66 39 100H8C12 71 22 47 36 26H18C10 26 5 28 0 32Z"],"8":[67,"M33 0C54 0 63 10 63 25C63 36 57 43 50 47C60 52 67 60 67 72C67 90 54 100 33 100C12 100 0 90 0 72C0 60 7 52 17 47C9 43 3 36 3 25C3 10 12 0 33 0ZM33 13C41 21 41 31 33 39C25 31 25 21 33 13ZM33 56C43 65 43 78 33 87C23 78 23 65 33 56Z"]};
const TI={"1":["#fbfaf6","#f1efe9","#ebe8e1","#e3e0d8","#dedad1","#d8d4ca","#f4f2ec","#f0ede6","#8f8d88","#f4f2ec","#5b5a58","#b9b5ab"],"2":["#e3f0f7","#cfe3f0","#bfd8ea","#b0cce2","#a3c1da","#97b6d1","#dbe9f3","#d3e4f0","#ffffff","#2f4a63","#2f4a63","#6f94b4"],"3":["#fff3bf","#ffe99d","#fbdc84","#f5cf72","#ecc163","#e2b457","#fff0bd","#ffecb0","#ffffff","#5d4718","#5d4718","#c8963a"],"5":["#ffc3b8","#ffaaa2","#fb938f","#f28083","#e56f78","#d8626f","#ffb5ac","#ffaaa3","#fffaf0","#6e2236","#6e2236","#c04a5c"],"7":["#8f86d8","#756bc6","#5f55b0","#50479c","#433b86","#393274","#29235a","#241f50","#ffe9a3","#1c1842","#f6f2ff","#ffd98a"]};
/* フクロウの絵：全部、数から描く（元のニムートと同じ） */
const mix=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('');
const poly=(P,f,m)=>`<polygon points="${P.map(([x,y])=>(50+(m?-x:x)).toFixed(1)+','+y.toFixed(1)).join(' ')}" fill="${f}" stroke="${f}" stroke-width=".35"/>`;
const hex=(cx,cy,r)=>[0,1,2,3,4,5].map(i=>[cx+r*Math.cos(Math.PI*(i/3+1/6)),cy+r*Math.sin(Math.PI*(i/3+1/6))]);
const cut=(P,s,c)=>{const o=[],f=p=>s*p[0]+p[1]-c;P.forEach((B,i)=>{const A=P.at(i-1),x=f(A),y=f(B);if((x>=0)!==(y>=0)){const k=x/(x-y);o.push([A[0]+(B[0]-A[0])*k,A[1]+(B[1]-A[1])*k])}if(y>=0)o.push(B)});return o};
const EX=25,EY=47,ER=15.5;
// c: 8 plane colours, eye, pupil, number, beak
const planes=c=>[[[0,-1],[51,-1],[0,42]],[[51,-1],[51,72],[0,42]],[[0,42],[51,72],[0,96]],[[51,72],[51,139],[0,139],[0,96]]].map((P,i)=>poly(P,c[2*i+1],0)+poly(P,c[2*i],1)).join('');
const beak=c=>{const B=[[0,46],[9.5,58],[0,80]];return poly(B,c[11],0)+poly(B,mix(c[11],'#ffffff',.18),1)};
const lids={sleep:[.6,0,7],half:[.36,0,7.4],open:[.12,0,6.6],glare:[.3,.42,5.6],fury:[.3,.6,4.5]};
const eyes=(c,mood)=>{const[L,s,r]=lids[mood],k=EY-ER+2*ER*L+s*EX;return[0,1].map(m=>[[hex(EX,EY,ER),c[8]],[hex(EX,EY,r),c[9]]].map(([H,f])=>{const q=cut(H,s,k);return q.length>2?poly(q,f,m):''}).join('')).join('')};
// brow: its inner end is cut parallel to the beak, one unit away, so the two never overlap
const brow=(c,mood)=>{const[L,s]=lids[mood];if(!s)return'';const k=EY-ER+2*ER*L+s*EX,y=x=>k-s*x,t=mood==='fury'?1.28:1,at=d=>Math.max(.9,(k-d-s*0-46+1.9)/(1.263+s));
  const a=at(1.2),b=at(7*t),P=[[a,y(a)-1.2],[39,y(39)-2.2],[48.5,y(48.5)-6.5*t],[33,y(33)-9.2*t],[b,y(b)-7*t]];return poly(P,c[9],0)+poly(P,c[9],1)};
const MOOD={1:'sleep',2:'half',3:'open',5:'glare',7:'fury'};
const plume=(x,y,f,g)=>`<g transform="translate(${50+x} ${y}) rotate(${x*.9})"><path fill="${f}" d="M0-8C6-3.5 5.4 3.6 0 7.6C-5.4 3.6-6-3.5 0-8Z"/><path stroke="${g}" stroke-width="1.1" d="M0-1V8"/></g>`;
const marks=(n,f,g)=>{const rows=n<4?[n]:n===5?[3,2]:[4,3];return rows.map((k,j)=>[...Array(k)].map((_,i)=>plume((i-(k-1)/2)*11.6,(rows.length>1?14.5:17)+j*13.6,f,g)).join('')).join('')};
const face0=(c,mood)=>planes(c)+beak(c)+`<g class="nm-ey">${eyes(c,mood)}</g><g class="nm-br">${brow(c,mood)}</g>`;
const defs=[1,2,3,5,7].map(p=>{const c=TI[p];return`<symbol id="nm-f${p}" viewBox="0 0 100 138">${planes(c)}${beak(c)}</symbol><symbol id="nm-e${p}" viewBox="0 0 100 138">${eyes(c,MOOD[p])}</symbol><symbol id="nm-b${p}" viewBox="0 0 100 138">${brow(c,MOOD[p])+marks(p,p===7?'#ffe9a3':c[10],c[0])}</symbol>`}).join('')+Object.entries(GD).map(([k,[w,d]])=>`<path id="nm-d${k}" d="${d}" fill-rule="evenodd"${k==='6'?'':''}/>`).join('')+`<path id="nm-d9" transform="rotate(180 ${GD[6][0]/2} 50)" d="${GD[6][1]}" fill-rule="evenodd"/>`;
const gw=k=>GD[k==='9'?'6':k][0];
const digits=(t,extra)=>{let x=0;const o=[...String(t)].map(k=>{const s=`<use href="#nm-d${k}" x="0" transform="translate(${x} 0)"${extra||''}/>`;x+=gw(k)+7;return s}).join('');return[o,x-7]};
const num=t=>{const[o,w]=digits(t);return`<svg class="nm-n" viewBox="-1 -1 ${w+2} 102" fill="currentColor" aria-hidden="true">${o}</svg>`};
const cardArt=c=>{const p=pts(c),T=TI[p],[o,w]=digits(c),s=Math.min(.46,89/w),g=`translate(${50-w*s/2} ${106-50*s}) scale(${s})`,u=i=>`<use href="#nm-${i}${p}" width="100" height="138" class="${i==='e'?'nm-ey':i==='b'?'nm-br':''}"/>`;
  return`<svg viewBox="0 4 100 130" aria-hidden="true">${u('f')}${u('e')}${u('b')}<g transform="${g}" fill="${T[6]}" stroke="${T[6]}" stroke-width="16" stroke-linejoin="round">${o}</g><g transform="${g}" fill="${T[10]}">${o}</g></svg>`};
/* players' own owls: light, mid, dark, eye, pupil, beak */
const OWL=[['#8f86d8','#5f55b0','#393274','#ffe9a3','#1c1842','#ffd98a'],['#fff3bf','#f5cf72','#d9a94c','#ffffff','#5d4718','#b97f2c'],['#ffc3b8','#f28083','#cf5a68','#fffaf0','#6e2236','#b4405a'],['#e3f0f7','#a9c8de','#7fa3c2','#ffffff','#2f4a63','#5f86a8'],['#cfe8d8','#86bfa0','#4f8f74','#fbfff2','#1f4236','#f0c987'],
['#f3d6ef','#cf9fd0','#9a6aa6','#fff7e0','#48264f','#fbd38d'],['#fbfaf6','#d9d5cc','#aaa69c','#ffffff','#4a4946','#8d887c'],['#ffd9b0','#e89a5c','#b5683a','#fff6e2','#57290f','#7a3d1b'],['#bfeae6','#5fb3b3','#2f7a82','#fffbe8','#123c42','#ffc98f'],['#8a93a6','#545d73','#30374a','#ffd6c4','#171b27','#f2a58f']]
.map(([l,m,d,e,p,b])=>[l,mix(l,m,.3),mix(l,m,.75),m,mix(m,d,.35),mix(m,d,.7),mix(m,l,.25),mix(m,l,.1),e,p,p,b]);
const owl=(i,mood='open',vb='7 19 86 64')=>`<svg class="nm-ow" viewBox="${vb}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${face0(OWL[i%10],mood)}</svg>`;
const face=(c,tag='div',x='',cl='')=>`<${tag} class="nm-card ${cl}" data-k="${c}" ${x} aria-label="${c}、失点${pts(c)}">${cardArt(c)}</${tag}>`;
/* 音：元のニムートの合成音 */
const makeSound=(A,vol)=>{
  let bus;
  const out=A.createGain(),cmp=A.createDynamicsCompressor(),dry=A.createGain(),rv=A.createConvolver(),wet=A.createGain();
  cmp.threshold.value=-14;cmp.ratio.value=5;cmp.attack.value=.003;cmp.release.value=.16;wet.gain.value=.2;
  const sr=A.sampleRate,ir=A.createBuffer(2,sr*.9|0,sr);for(let c=0;c<2;c++){const d=ir.getChannelData(c);let l=0;for(let i=0;i<d.length;i++){l+=(Math.random()*2-1-l)*.35;d[i]=l*Math.exp(-i/sr*7)}}rv.buffer=ir;
  dry.connect(cmp);dry.connect(rv);rv.connect(wet);wet.connect(cmp);cmp.connect(out);out.connect(A.destination);bus=dry;
  const nb=A.createBuffer(1,sr,sr),nd=nb.getChannelData(0);for(let i=0;i<sr;i++)nd[i]=Math.random()*2-1;
  const env=(t,a,g,d)=>{const e=A.createGain();e.gain.setValueAtTime(.0001,t);e.gain.exponentialRampToValueAtTime(g,t+a);e.gain.exponentialRampToValueAtTime(.0001,t+a+d);e.connect(bus);return e};
  const osc=(f,t,d,g,o={})=>{const n=A.createOscillator();n.type=o.w||'sine';n.frequency.setValueAtTime(f,t);if(o.to)n.frequency.exponentialRampToValueAtTime(o.to,t+(o.sl||d));n.connect(env(t,o.a||.003,g,d));n.start(t);n.stop(t+d+.1);return n};
  const air=(f,t,d,g,o={})=>{const n=A.createBufferSource(),b=A.createBiquadFilter();n.buffer=nb;b.type=o.ty||'bandpass';b.Q.value=o.q||1;b.frequency.setValueAtTime(f,t);if(o.to)b.frequency.exponentialRampToValueAtTime(o.to,t+d);n.connect(b);b.connect(env(t,o.a||.002,g,d));n.start(t,Math.random()*.4,d+.15)};
  const wood=(f,t,g)=>{osc(f*1.5,t,.11,g,{to:f,sl:.025});osc(f*2.7,t,.035,g*.35);air(f*5,t,.02,g*.7,{q:.8})};
  const paper=(t,g,f=3600)=>air(f,t,.05,g,{to:f*.55,q:.7,a:.008});
  const kal=(f,t,g)=>{osc(f,t,.55,g);osc(f*2.01,t,.2,g*.22);osc(f*5.4,t,.04,g*.16)};
  const hoo=(f,t,d,g,to)=>{const a=.05;for(const[m,k]of[[1,1],[2,.16],[3,.06]]){const o=osc(f*m*.9,t,d,g*k,{a});o.frequency.cancelScheduledValues(t);o.frequency.setValueAtTime(f*m*.88,t);o.frequency.linearRampToValueAtTime(f*m,t+a*1.3);o.frequency.linearRampToValueAtTime((to||f*.94)*m,t+d)}air(f*2,t,d*.8,g*.35,{a,q:2})};
  const P=[0,2,4,7,9],N=(i,b=293.66)=>b*2**((P[i%5]+12*(i/5|0))/12);
  const S={
    tap:t=>wood(520,t,.2),pick:t=>{paper(t,.3);wood(760,t+.012,.16)},drop:t=>{paper(t,.2,2400);wood(480,t+.012,.14)},
    play:t=>{air(500,t,.17,.35,{to:2600,a:.07,q:.9});wood(260,t+.13,.4)},undo:t=>{air(2400,t,.15,.28,{to:500,a:.03,q:.9})},
    done:t=>osc(N(8),t,.12,.07),deal:(t,n=10,k=1)=>{for(let i=0;i<n;i++){const u=t+i*.045/k+Math.random()*.006,g=.5+.12*(i%2);air(2900+Math.random()*700,u,.036,g,{to:4600,a:.013,q:1.5})}},
    turn:t=>{kal(N(5),t,.16);kal(N(7),t+.09,.16)},flip:(t,i)=>{paper(t,.26);kal(N(i),t+.03,.17)},
    // the row fills up: same wooden knock, higher each time; the fifth card leaves an uneasy note hanging
    put:(t,n,p=1)=>{wood(170+n*26,t,.5);if(n>1)kal(N(n+1),t+.01,.13);if(n===5){kal(N(6)*1.06,t+.05,.1);kal(N(6)*1.5,t+.05,.07)}if(p>=5)hoo(p===7?233:311,t+.06,.26,.16)},
    six:t=>{osc(150,t,.42,.8,{to:42,sl:.2});wood(140,t,.55);air(900,t,.14,.4,{ty:'lowpass'});hoo(440,t+.12,.2,.3,415);hoo(392,t+.38,.5,.34,262)},
    low:t=>{kal(N(4),t,.18);kal(N(2),t+.12,.18);kal(N(0),t+.24,.18)},
    take:(t,p,k=1)=>{for(let i=0;i<7;i++)air(700+i*130,t+i*.062/k,.05,.62-.03*i,{ty:'bandpass',q:.8,a:.018,to:420});for(let i=0,n=Math.min(p,24);i<n;i++)osc(880-i*13,t+.56/k+i*.035/k,.045,.1,{w:'triangle'})},
    round:t=>{[0,2,4].forEach((n,i)=>kal(N(n+3),t+i*.11,.2))},
    // te-ro-re-re -> three rising brass chords -> long D with a harp run and bells on top (big chord lands at 1.2 s)
    win:t=>{const bell=(f,u,g,d=1.1)=>{osc(f,u,d,g);osc(f*2,u,d*.6,g*.4);osc(f*3.01,u,d*.3,g*.18);osc(f*5.4,u,.05,g*.2)},
      brass=(fs,u,d,g)=>fs.forEach((f,i)=>[-1,1].forEach(k=>{const n=A.createOscillator(),l=A.createBiquadFilter();n.type='sawtooth';n.frequency.value=f*(1+k*.0035);l.type='lowpass';l.Q.value=.8;l.frequency.setValueAtTime(500,u);l.frequency.linearRampToValueAtTime(2600,u+.07);l.frequency.exponentialRampToValueAtTime(900,u+d);n.connect(l);l.connect(env(u,.025,g,d));n.start(u);n.stop(u+d+.2)})),
      drum=(u,g)=>{osc(130,u,.4,g,{to:62,sl:.16});air(300,u,.09,g*.5,{ty:'lowpass'})};
      [440,587.33,739.99,880].forEach((f,i)=>bell(f,t+i*.085,.2,.5));
      brass([233.08,293.66,349.23,466.16],t+.36,.36,.075);drum(t+.36,.32);bell(932.33,t+.36,.1,.5);
      brass([261.63,329.63,392,523.25],t+.78,.34,.08);drum(t+.78,.34);bell(1046.5,t+.78,.11,.5);
      brass([146.83,293.66,369.99,440,587.33],t+1.2,1.9,.085);drum(t+1.2,.5);drum(t+1.42,.2);drum(t+1.53,.26);
      [587.33,659.26,739.99,880,987.77,1174.66,1318.5,1479.98,1760,2349.32].forEach((f,i)=>bell(f,t+1.2+i*.052,.105-.004*i,1.2));
      for(let i=0;i<9;i++)osc([2349.32,2959.96,3520,4698.6][i%4],t+1.8+i*.11,.4,.026-.002*i);hoo(587.33,t+1.95,.14,.14);hoo(739.99,t+2.13,.42,.18,720)},
    join:t=>{kal(N(4),t,.14);kal(N(6),t+.08,.14)},hoot:(t,f=370)=>{hoo(f,t,.16,.26);hoo(f*.9,t+.24,.36,.28)},tick:(t,v)=>wood(300+v*7,t,.28)};
  const lv=v=>(v/100)**2*1.2,set=v=>out.gain.setTargetAtTime(lv(v),A.currentTime,.012);out.gain.value=lv(vol);return{S,set}};
let snd=null;const vol=()=>60*(HOME.vol||0);
const play=(k,dl=0,...a)=>{if(!vol()||document.hidden)return;try{if(!snd){const A=new(window.AudioContext||window.webkitAudioContext)({latencyHint:'interactive'});snd=makeSound(A,vol());snd.A=A}snd.set(vol());const go=()=>snd.S[k](snd.A.currentTime+.005+dl/1000,...a);if(snd.A.state==='running')go();else{const t=Date.now();snd.A.resume().then(()=>{if(Date.now()-t<250)go()}).catch(()=>{})}}catch{}};
/* 羽根 */
function feathers(x,y,n,cols,o={}){const host=o.host||document.body;for(let i=0;i<n;i++){const e=document.createElement('i'),c=cols[i%cols.length],z=(o.z||15)*(.7+Math.random()*.6),d=o.rain?Math.random()*1500:0,a=Math.random()*6.28,k=(o.r||60)*(.4+Math.random()*.8),dx=o.rain?0:Math.cos(a)*k,dy=o.rain?0:Math.sin(a)*k*.7-24,fall=o.rain?innerHeight*(.75+Math.random()*.4):90+Math.random()*90,w=(Math.random()<.5?-1:1)*(14+Math.random()*22),q=Math.random()*360;
  e.className='nm-fe';e.style.cssText=`left:${o.rain?Math.random()*innerWidth:x}px;top:${o.rain?-30:y}px;width:${z}px;height:${z*1.3}px`;e.innerHTML=`<svg viewBox="-7 -9 14 18"><path fill="${c}" d="M0-8C6-3.5 5.4 3.6 0 7.6C-5.4 3.6-6-3.5 0-8Z"/><path stroke="#1c184255" stroke-width="1" d="M0-1V8"/></svg>`;host.append(e);
  const T=(f,u,v,g)=>({transform:`translate(-50%,-50%) translate(${dx+u*w}px,${dy*v+fall*f}px) rotate(${q+g*w*2}deg)`});
  e.animate([{transform:`translate(-50%,-50%) rotate(${q}deg) scale(.4)`,opacity:o.rain?1:0,easing:'cubic-bezier(.1,.8,.4,1)'},{...T(0,0,1,.5),opacity:1,offset:o.rain?.02:.22,easing:'ease-in-out'},{...T(.35,1,1,2),opacity:1,offset:.5,easing:'ease-in-out'},{...T(.7,-.6,1,-1),opacity:1,offset:.78,easing:'ease-in-out'},{...T(1,.8,1,2),opacity:0}],{duration:(o.rain?3200:1500)*(.8+Math.random()*.4),delay:d,fill:'both'}).onfinish=()=>e.remove()}}
const BIRD=['スズメ','ツバメ','カラス','ハト','モズ','タカ','トキ','メジロ'];
const rowOf=(c,rows)=>{let b=-1,m=0;for(let i=0;i<4;i++){const r=rows[i],t=r[r.length-1];if(t<c&&t>m){m=t;b=i}}return b};
/* ---- CPU ---- 見えている札（場・自分の手札・もう出た札）だけで考える */
const guess=(h,rows,n,noise)=>{let b=h[0],bv=1e9;const seen=new Set([...h,...rows.flat()]),un=104-seen.size,V=rows.map(sum),low=Math.min(...V)+1;
 for(const c of h){const r=rowOf(c,rows);let v;if(r<0)v=low;else{const R=rows[r],t=R[R.length-1];let g=0;for(let k=t+1;k<c;k++)if(!seen.has(k))g++;const e=(n-1)*g/un*1.6,free=5-R.length;v=(V[r]+free)*(free<=0?.92:1/(1+Math.exp((free-e-.4)*2.2)))}
  v+=noise();if(v<bv){bv=v;b=c}}return b};
const minRow=rows=>{const v=rows.map(sum);return v.indexOf(Math.min(...v))};
// つよい：見えていない札をでたらめに配った場を何度も作り、最後まで打って失点の少ない札を選ぶ
async function deep(h,rows,out,n,u){if(h.length<2)return h[0];
 const pool=[];for(let c=1;c<=104;c++)if(!out.has(c)&&!h.includes(c))pool.push(c);
 const m=h.length,S=h.map(()=>0),end=performance.now()+(window.SEA_AUTO?14:60),V=[];for(let c=0;c<105;c++)V[c]=c?pts(c):0;let k=0,slice=performance.now();
 while(k<8||k<260&&performance.now()<end){
  for(let i=0;i<(n-1)*m;i++){const j=i+u.rnd(pool.length-i),t=pool[i];pool[i]=pool[j];pool[j]=t}
  const opp=[];for(let q=0;q<n-1;q++)opp.push(pool.slice(q*m,q*m+m));
  const first=opp.map(o=>guess(o,rows,n,()=>u.random()*2)),ord=u.shuffle(h);
  for(let x=0;x<m;x++){const R=rows.map(r=>[r[r.length-1],r.length,sum(r)]),mine=ord.filter(c=>c!==h[x]),left=opp.map((o,q)=>o.filter(c=>c!==first[q]));let loss=0;
   for(let t=0;t<m;t++){const P=t?left.map(o=>[o[t-1],1]):first.map(c=>[c,1]);P.push([t?mine[t-1]:h[x],0]);P.sort((a,b)=>a[0]-b[0]);
    for(const [c,o] of P){let b=-1,mx=0;for(let i=0;i<4;i++)if(R[i][0]<c&&R[i][0]>mx){mx=R[i][0];b=i}
     if(b<0){b=0;for(let i=1;i<4;i++)if(R[i][2]<R[b][2])b=i;if(!o)loss+=R[b][2];R[b]=[c,1,V[c]]}
     else if(R[b][1]===5){if(!o)loss+=R[b][2];R[b]=[c,1,V[c]]}else{R[b][0]=c;R[b][1]++;R[b][2]+=V[c]}}}
   S[x]+=loss}
  k++;if(performance.now()-slice>12){await new Promise(r=>setTimeout(r));slice=performance.now()}}
 let b=0;for(let x=1;x<m;x++)if(S[x]<S[b])b=x;return h[b]}
const CSS=`
body:has(.nimuto){background:#f3f2f8;color:#29235a;--ink:#29235a;--mist:#6b6691;--sub:#6b6691;--plum:#fbfbfd}body:has(.nimuto) #sea{background:#f3f2f8}
body:has(.nimuto) .netbar{color:#fff}body:has(.nimuto) .btn{background:#29235a}body:has(.nimuto) .btn.sub{background:#29235a14;color:#29235a;box-shadow:none}body:has(.nimuto) .seg button.on{background:#29235a}body:has(.nimuto) .rank.me{background:#dcd9f0}
#app:has(.nimuto){max-width:none;padding-bottom:0}.stage:has(>.nimuto){padding:0}
.nimuto{--navy:#29235a;--deck:#3f367f;--deck2:#332c6c;--butter:#ffe9a3;--tint:#dcd9f0;--tint2:#c3bde6;--sb:env(safe-area-inset-bottom,0px);--cw:min(calc((100vw - 76px)/6),calc((100dvh - env(safe-area-inset-top,0px) - var(--sb) - var(--fx,310px))/7.85),86px);--tw:var(--cw);flex:1;min-height:0;display:flex;flex-direction:column;gap:6px;color:var(--navy);font-weight:500}
.nm-side{display:contents}
.nm-tt,.nm-chips,.nm-board,.nm-msg{width:100%;max-width:640px;margin-inline:auto;padding-inline:12px}
.nm-n{display:block;height:1em}.nm-ow{display:block;width:100%;height:100%}.nm-av{display:block;border-radius:28%;overflow:hidden;flex:none;width:40px;height:40px}
.nm-card{position:relative;display:block;width:var(--cw);height:calc(var(--cw)*1.3);border-radius:calc(var(--cw)*.09);overflow:hidden;flex:none;box-shadow:0 1px 2px #1c184233,0 3px 8px #1c18421f}.nm-card svg{display:block;width:100%;height:100%;pointer-events:none}
.nm-ey,.nm-br{transform-origin:50px 47px}.wake .nm-ey{animation:nm-open .55s .28s cubic-bezier(.2,1.1,.3,1) both}.wake .nm-br{animation:nm-lift .5s .4s cubic-bezier(.2,1.3,.3,1) both}
@keyframes nm-open{from{transform:scaleY(.04)}}@keyframes nm-lift{from{transform:translateY(9px);opacity:0}}
.nm-chips{order:1;display:grid;grid-template-columns:repeat(var(--n,4),minmax(0,1fr));gap:5px;animation:nm-rise .35s cubic-bezier(.2,.9,.3,1)}@keyframes nm-rise{from{transform:translateY(22px);opacity:0}}
.nm-chip{display:grid;grid-template-columns:auto 1fr;gap:2px 7px;align-items:center;background:#fff;border-radius:12px;padding:4px 6px 5px;height:51px;transition:background .2s}.nm-chip .nm-av{width:27px;height:27px}.nm-chip small{grid-column:1/-1;font-size:13px;line-height:1.1;font-weight:700;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}.nm-chip .nm-n{height:17px}.nm-chip.me{background:var(--tint)}.nm-chip.act{background:var(--deck);color:#fff}
.nm-board{order:2;display:grid;gap:5px;justify-content:center}
.nm-lane{display:grid;grid-template-columns:repeat(6,var(--cw)) 26px;gap:4px;padding:2px;border-radius:10px;align-items:center;transition:background .2s}
.nm-slot{width:var(--cw);height:calc(var(--cw)*1.3);border-radius:calc(var(--cw)*.09);background:#29235a0f}.nm-slot.six{background:#29235a24}.nm-lane.full .six{animation:nm-wn 1.1s ease-in-out infinite alternate}@keyframes nm-wn{to{background:#29235a4d}}
.nm-sum{display:grid;place-items:center}.nm-sum .nm-n{height:16px;max-width:24px}
.nm-lane.pick{cursor:pointer;background:var(--tint);animation:nm-pl .8s ease-in-out infinite alternate}@keyframes nm-pl{to{background:var(--tint2)}}.nm-lane.hit{background:var(--deck);color:#fff}.nm-lane.hit .nm-slot{background:#ffffff1a}
.nm-msg{order:3;margin-block:0;min-height:26px;text-align:center;font-weight:700;line-height:1.3;display:grid;place-items:center}
.nm-deck{order:4;margin-top:auto;padding:36px 12px calc(12px + var(--sb));background:linear-gradient(100deg,var(--deck) 50%,var(--deck2) 50%);clip-path:polygon(0 0,50% 26px,100% 0,100% 100%,0 100%);color:#fff;animation:nm-dk .5s cubic-bezier(.2,.9,.3,1)}@keyframes nm-dk{from{transform:translateY(60%)}}.nm-deck>*{max-width:560px;margin-inline:auto}.nm-deck .nm-card{--cw:var(--tw)}
.nm-tray{display:grid;grid-template-columns:repeat(5,var(--tw));gap:7px 9px;justify-content:center;min-height:calc(var(--tw)*2.6 + 7px);align-content:start}
.nm-tray button{transition:transform .16s,box-shadow .16s,opacity .16s}.nm-tray .sel{transform:translateY(-7px);box-shadow:0 0 0 3px var(--butter),0 10px 14px #0005}.nm-tray.wait button:not(.sel){opacity:.42}
.nm-tray.show{display:flex;flex-wrap:wrap;gap:4px 9px;max-width:calc(var(--tw)*5 + 40px);min-height:calc(var(--tw)*2.6 + 71px);align-content:center}.nm-tray.show .nm-card{--cw:calc(var(--tw)*.9)}
.nm-pc{display:grid;justify-items:center;width:var(--tw);font-size:13px;font-weight:700}.nm-pc span{max-width:calc(var(--tw) + 8px);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;line-height:1.4}.nm-pc.next span{color:var(--butter)}.nm-pc .gone{background:#ffffff14;box-shadow:none}
.nm-act{margin-top:12px;display:grid;min-height:52px}.nm-act:empty{display:none}.nm-deck .btn{min-height:52px;background:var(--butter)!important;color:#1c1842!important;border-radius:15px}
.nm-fe{position:fixed;z-index:60;pointer-events:none}.nm-fe svg{display:block;width:100%;height:100%}.nm-plus{position:fixed;z-index:45;pointer-events:none;background:#29235a;color:#fff;border-radius:10px;padding:6px 9px}.nm-plus .nm-n{height:18px}.nm-ghost{position:fixed;margin:0;z-index:44;pointer-events:none}
.sheet .nm-face{height:min(21vh,170px);border-radius:20px;overflow:hidden;margin-bottom:12px}.rank .nm-av{width:34px;height:34px}@media(max-height:680px){.sheet .nm-face{height:76px}.rank .nm-av{width:28px;height:28px}.sheet:has(.nm-face) .rank{padding:3px 12px;margin:3px 0}.sheet:has(.nm-face){padding:12px 16px 14px}}.rank small{font-size:13px;color:#6b6691;margin-left:.5em}
@media(orientation:landscape) and (min-width:640px){
.nimuto{--side:clamp(250px,34vw,460px);--cw:min(calc((100vw - var(--side) - 70px)/6.75),calc((100dvh - 84px)/5.42));--tw:max(26px,min(calc((var(--side) - 66px)/5),calc((100dvh - 236px - var(--cr)*57px)/2.65)));flex-direction:row;gap:0}
.nm-board{flex:1;max-width:none;align-content:center;padding-bottom:12px}.nm-lane{grid-template-columns:repeat(6,var(--cw)) calc(var(--cw)*.36);gap:calc(var(--cw)*.05)}.nm-sum .nm-n{height:calc(var(--cw)*.24);max-width:calc(var(--cw)*.34)}
.nm-side{order:3;display:flex;flex-direction:column;gap:8px;width:var(--side);overflow:auto;scrollbar-width:none}.nm-chips{grid-template-columns:1fr 1fr;padding-left:0}.nm-msg{padding-left:0;min-height:40px}.nm-deck{margin-top:0;flex:1 0 auto;display:flex;flex-direction:column;justify-content:center}.nm-deck>*{width:100%}}
@media(orientation:landscape) and (max-height:500px){.nm-chips{grid-template-columns:repeat(4,minmax(0,1fr))}.nimuto{--tw:max(28px,min(calc((var(--side) - 66px)/5),calc((100dvh - 236px - var(--cr)*28px)/2.65)))}.nm-side{gap:3px}.nm-msg{min-height:24px}.nm-act{margin-top:6px;min-height:44px}.nm-deck{padding-top:26px}.nm-deck .btn{min-height:44px}}
@media(orientation:landscape) and (min-height:600px){.nimuto{--tw:min(calc((var(--side) - 66px)/5),calc((100dvh - 236px - var(--cr)*67px)/2.65))}.nm-chip{height:62px;grid-template-columns:auto 1fr auto;padding:6px 14px 6px 8px;gap:0 10px}.nm-chip .nm-av{width:46px;height:46px}.nm-chip small{grid-area:1/2;font-size:16px}.nm-chip .nm-n{grid-area:1/3;height:22px}.nm-chip .nm-av{grid-area:1/1}.nm-msg{font-size:19px}}
@media(orientation:portrait) and (min-width:700px){.nimuto{--cw:min(calc((100vw - 90px)/6.6),calc((100dvh - var(--fx,310px) - 30px)/7.85),120px)}.nm-tt,.nm-chips,.nm-board,.nm-msg{max-width:none}.nm-chips{padding-inline:24px}.nm-deck>*{max-width:700px}.nm-tray.show{max-width:calc(var(--tw)*5 + 40px)}.nm-msg{font-size:20px}}`;
const NMD=`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${defs}</defs></svg>`;
const ease='cubic-bezier(.25,.9,.3,1)';
SEA.add({id:'nimuto',name:'ニムート',kind:'card',icon:'fish',color:'var(--violet)',people:'1〜8人',min:2,max:8,total:4,
rules:['手札は10枚。全員が1枚えらび、同時に出します。','小さい数から順に列へ。列の右端より大きく、いちばん近い数の列に入ります。','列の6枚目を置いた人は、先にあった5枚を引き取ります。置いた札が新しい先頭です。','どの右端よりも小さい数を出した人は、好きな列を1つ引き取ります。','おでこの羽の数が失点。失点の少ない人の勝ちです。','羽の数：55は7枚、11の倍数は5枚、10の倍数は3枚、5の倍数は2枚、ほかは1枚。'],
options:[{key:'end',label:'終わり',choices:[[66,'だれかが66点まで'],[1,'1ラウンドだけ']],def:66}],
async start(ctx){
 const {root,el,u}=ctx,n=ctx.n,me=ctx.me,sfx=(...a)=>{if(!ctx.ff&&!ctx.auto&&!ctx.dead)play(...a)},calm=()=>ctx.auto||ctx.ff||document.hidden;
 const ps=ctx.players().map(p=>({...p,name:p.cpu?BIRD[p.i]:p.name,sc:0,rp:0})),disp=[...ps.slice(me),...ps.slice(0,me)];
 const W=el('<div class="nimuto lite"></div>');W.innerHTML=`<style>${CSS}</style>${NMD}<div class="nm-board"></div><div class="nm-side"><div class="nm-chips"></div><p class="nm-msg" role="status"></p><div class="nm-deck"><div class="nm-tray"></div><div class="nm-act"></div></div></div>`;root.append(W);
 const [B,C,M,T,A]=['board','chips','msg','tray','act'].map(k=>W.querySelector('.nm-'+k)),bar=document.querySelector('.bar b');
 W.style.setProperty('--n',n>5?Math.ceil(n/2):Math.max(n,3));W.style.setProperty('--cr',Math.ceil(n/2));W.style.setProperty('--fx',(n>5?366:310)+'px');
 const end=ctx.opts.end===1?1:66;
 let hands=[],rows=[],ph='pick',plays=[],at=0,last=null,pend=-1,done=new Set,r=0,t=0,sel=0,sent=0,put=null,pickRow=null,out=new Set;
 const sty=p=>pend>=0&&last?.id===p.i||last?.ty==='take'&&last.id===p.i?'fury':ph==='pick'&&done.has(p.i)?'sleep':'open';
 const chips=()=>{const hot=last?last.id:ph==='row'?plays[at][1]:-1;C.innerHTML=disp.map(p=>`<div class="nm-chip ${p.i===me?'me':''} ${p.i===hot?'act':''}" data-p="${p.i}" aria-label="${p.name}、失点${p.sc}${ph==='pick'?done.has(p.i)?'、出した':'、考え中':''}"><small>${p.name}</small><span class="nm-av">${owl(p.i,sty(p))}</span>${num(p.sc)}</div>`).join('')};
 const say=()=>{const l=last,N=i=>ps[i].name;M.textContent=ph==='pick'?sent?`ほかの人を待っています（${done.size} / ${n}人）`:'1枚えらんでください':ph==='row'?pickRow?'引き取る列をタップ':`${N(plays[at][1])}が引き取る列をえらんでいます`:!l?'いっせいにオープン':l.ty==='put'?`${N(l.id)}の${l.c}は${l.row+1}列目`:l.ty==='six'?`6枚目！ ${N(l.id)}がアウト`:l.ty==='low'?`${N(l.id)}は${l.row+1}列目を引き取り`:`${N(l.id)}が${l.p}点を引き取り`};
 const btn=()=>{A.innerHTML=ph==='pick'&&!sent&&hands[me]?.length?`<button class="btn" ${sel?'':'disabled'}>${sel?sel+'を出す':'出す'}</button>`:ph==='pick'?'<i></i>':''};
 function draw(){if(ctx.dead||ctx.ff)return;const old=new Map([...W.querySelectorAll('[data-k]')].map(e=>[e.dataset.k,e.getBoundingClientRect()]));
  bar.textContent=`ニムート　${r}ラウンド ${Math.min(t+1,10)}/10枚目`;chips();
  B.innerHTML=rows.map((R,i)=>`<div class="nm-lane ${R.length===5?'full':''} ${pickRow?'pick':''} ${pend===i?'hit':''}" ${pickRow?`role="button" tabindex="0" data-row="${i}" aria-label="${i+1}列目を引き取る、失点${sum(R)}"`:''}>${[0,1,2,3,4,5].map(j=>R[j]?face(R[j]):`<div class="nm-slot ${j===5?'six':''}"></div>`).join('')}<div class="nm-sum">${num(sum(R.slice(0,5)))}</div></div>`).join('');say();
  if(ph==='pick'){T.className='nm-tray'+(sent?' wait':'');T.innerHTML=(hands[me]||[]).map(c=>face(c,'button',`data-c="${c}" aria-pressed="${c===(sent||sel)}"`,c===(sent||sel)?'sel':'')).join('')}
  else{T.className='nm-tray show'+(at===0&&!last&&ph==='show'?' wake':'');T.innerHTML=plays.map(([c,id],i)=>`<div class="nm-pc ${i===at?'next':''}">${i<at?'<div class="nm-card gone"></div>':face(c)}<span>${ps[id].name}</span></div>`).join('')}
  btn();motion(old);noise()}
 function noise(){const l=last;if(ph==='pick')t?sfx('turn',60):sfx('deal',0,14,1);else if(ph==='row'){if(pickRow)sfx('turn')}else if(!l)plays.forEach((_,i)=>sfx('flip',60+i*85,i));else if(l.ty==='put')sfx('put',400,rows[l.row].length,pts(l.c));else if(l.ty==='six')sfx('six',400);else if(l.ty==='low')sfx('low');else sfx('take',40,l.p,1)}
 function motion(old){if(calm())return;const l=last,fly=l&&(l.ty==='put'||l.ty==='six')?l.c:0;let nth=0;
  for(const e of W.querySelectorAll('[data-k]')){const o=old.get(e.dataset.k),q=e.getBoundingClientRect();if(!q.width)continue;
   if(o?.width){const x=o.left+o.width/2-q.left-q.width/2,y=o.top+o.height/2-q.top-q.height/2,k=o.width/q.width;if(Math.abs(x)+Math.abs(y)<=3)continue;e.style.zIndex=5;const fin=()=>e.style.zIndex='';
    if(+e.dataset.k===fly){const c=fly,six=l.ty==='six';e.animate([{transform:`translate(${x}px,${y}px) scale(${k})`,easing:'cubic-bezier(.3,.6,.5,1)'},{transform:`translate(${x*.28}px,${y*.3-34}px) scale(1.24) rotate(${x>0?5:-5}deg)`,offset:.6,easing:'cubic-bezier(.6,0,.9,.5)'},{transform:'scale(1.06,.93)',offset:.86},{transform:'none'}],{duration:470}).onfinish=()=>{fin();if(ctx.dead||last?.c!==c)return;const K=TI[pts(c)],X=q.left+q.width/2,Y=q.top+q.height/2;if(six){B.animate([0,-5,4,-2,1,0].map(y=>({transform:`translateY(${y}px)`})),{duration:300,easing:'ease-out'});feathers(X,Y,12,[K[1],K[3],'#fff'],{r:70})}else if(pts(c)>=5)feathers(X,Y,pts(c),[K[1],K[10]],{r:46,z:12})}}
    else e.animate([{transform:`translate(${x}px,${y}px) scale(${k})`},{transform:'none'}],{duration:480,easing:ease}).onfinish=fin}
   else{const i=nth++;if(ph==='show')e.animate([{transform:'perspective(500px) translateY(14px) rotateY(-92deg)',opacity:0},{opacity:1,offset:.01,transform:'perspective(500px) translateY(14px) rotateY(-92deg)'},{transform:'perspective(500px) translateY(-6px) rotateY(12deg)',offset:.7},{transform:'none'}],{duration:380,delay:i*85,easing:'ease-out',fill:'backwards'});
    else e.animate([{transform:`translate(${(innerWidth/2-q.left-q.width/2)*.6}px,120px) rotate(${(i%5-2)*7}deg)`,opacity:0},{opacity:1,offset:.4},{transform:'none',opacity:1}],{duration:420,delay:i*45,easing:'cubic-bezier(.2,1.15,.4,1)',fill:'backwards'})}}
  if(l?.ty!=='take')return;const to=C.querySelector(`[data-p="${l.id}"]`),z=to.getBoundingClientRect(),av=to.querySelector('.nm-av').getBoundingClientRect(),cx=av.left+av.width/2+14,cy=z.top+z.height/2;
  l.cs.forEach((c,i)=>{const o=old.get(String(c));if(!o?.width)return;const g=el(face(c));g.removeAttribute('data-k');g.classList.add('nm-ghost');g.style.cssText=`--cw:${o.width}px;left:${o.left}px;top:${o.top}px`;document.body.append(g);const x=cx-o.left-o.width/2,y=cy-o.top-o.height/2;
   g.animate([{transform:'none',opacity:1,easing:'ease-out'},{transform:`translate(${x*.12}px,${y*.05-16}px) rotate(${i%2?9:-9}deg) scale(1.08)`,opacity:1,offset:.3,easing:'cubic-bezier(.5,0,.8,.6)'},{transform:`translate(${x}px,${y}px) rotate(${i%2?-20:20}deg) scale(.22)`,opacity:.7}],{duration:600,delay:i*60,fill:'both'}).onfinish=()=>{g.remove();if(ctx.dead)return;const K=TI[pts(c)];feathers(cx,cy,Math.min(pts(c),4),[K[1],K[3]],{r:34,z:11})}});
  // 失点は、札が届いてから羽の数だけ増える
  let sv=to.querySelector('.nm-n');const fin=ps[l.id].sc,k=Math.min(l.p,24),set=v=>{const q=el(num(v));sv.replaceWith(q);sv=q};set(fin-l.p);for(let i=1;i<=k;i++)ctx.later(()=>sv.isConnected&&set(fin-l.p+Math.round(l.p*i/k)),560+i*35);
  const f=el(`<div class="nm-plus">${num(l.p)}</div>`);document.body.append(f);f.style.left=Math.min(innerWidth-50,Math.max(6,cx-f.offsetWidth/2))+'px';f.style.top=z.bottom+4+'px';f.animate([{transform:'translateY(-10px) scale(.4)',opacity:0},{transform:'scale(1.12)',opacity:1,offset:.18},{transform:'none',opacity:1,offset:.75},{transform:'translateY(-8px)',opacity:0}],{duration:1150,delay:480,fill:'both'}).onfinish=()=>f.remove()}
 /* 操作 */
 T.onclick=e=>{const b=e.target.closest('[data-c]');if(!b||ph!=='pick'||sent)return;const c=+b.dataset.c;sel=sel===c?0:c;sfx(sel?'pick':'drop');T.querySelectorAll('[data-c]').forEach(x=>{const y=+x.dataset.c===sel;x.classList.toggle('sel',y);x.setAttribute('aria-pressed',y)});btn()};
 A.onclick=e=>{if(!e.target.closest('.btn')||!sel||!put||sent)return;sfx('play');sent=sel;const f=put;put=null;T.classList.add('wait');btn();say();const x=T.querySelector('.sel');if(x&&!calm())x.animate([{transform:'translateY(-7px)'},{transform:'translateY(-26px) rotate(-3deg) scale(1.08)',offset:.4},{transform:'translateY(-7px)'}],{duration:320,easing:ease});f(sent)};
 B.onclick=e=>{const b=e.target.closest('[data-row]');if(!b||!pickRow)return;const f=pickRow;pickRow=null;sfx('tap');f(+b.dataset.row)};
 B.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.target.click()}};
 /* CPU */
 const cpu=i=>{const h=hands[i],l=ctx.lvOf(i);if(l===1)return u.random()<.6?u.pick(h):guess(h,rows,n,()=>u.random()*6);if(l===2)return guess(h,rows,n,()=>u.random()*.8);return deep(h,rows,out,n,u)},cpuRow=i=>ctx.lvOf(i)===1&&u.random()<.3?u.rnd(4):minRow(rows);
 const board=(over)=>{const o=ps.slice().sort((a,b)=>a.sc-b.sc),mx=o.at(-1).sc,mn=o[0].sc;return o.map(p=>({seat:p.i,me:p.i===me,rank:o.filter(q=>q.sc<p.sc).length+1,score:p.sc,name:`<span class="nm-av">${owl(p.i,p.sc===mn?'open':p.sc===mx?'fury':'half')}</span>${p.name}${r>1&&!over?`<small>+${p.rp}</small>`:''}`}))};
 while(true){
  const dk=ctx.shuffle(Array.from({length:104},(_,i)=>i+1));r++;ps.forEach(p=>{p.rp=0;hands[p.i]=dk.splice(0,10).sort((a,b)=>a-b)});rows=dk.splice(0,4).sort((a,b)=>a-b).map(c=>[c]);out=new Set(rows.flat());
  for(t=0;t<10;t++){
   ph='pick';plays=[];at=0;last=null;pend=-1;done=new Set;sel=0;sent=0;put=null;draw();
   const got=await Promise.all(ps.map(p=>ctx.decide(p.i,()=>new Promise(f=>{put=f;if(ph!=='pick')return;if(!T.children.length)draw();else btn()}),async()=>{const v=cpu(p.i);if(!ctx.auto)await ctx.wait(350+u.rnd(1100));return v}).then(v=>{v=hands[p.i].includes(v)?v:hands[p.i][0];if(!done.has(p.i)){done.add(p.i);if(p.i===me){sent=v;put=null}if(!ctx.ff&&!ctx.dead){chips();say();if(p.i===me){btn();T.classList.add('wait')}else if(done.size<n)sfx('done')}}return v})));
   if(ctx.dead)return;
   plays=got.map((c,i)=>[c,i]).sort((a,b)=>a[0]-b[0]);for(const [c,i] of plays){hands[i]=hands[i].filter(x=>x!==c);out.add(c)}
   ph='show';draw();await ctx.wait(1250+90*n);
   const take=async(id,row,cs,c)=>{const v=sum(cs);ps[id].sc+=v;ps[id].rp+=v;rows[row]=[c];pend=-1;last={ty:'take',id,c,row,p:v,cs};draw();await ctx.wait(1300)};
   for(at=0;at<plays.length;){const [c,id]=plays[at];let q=rowOf(c,rows);
    if(q<0){ph='row';last=null;draw();
     q=await ctx.decide(id,()=>new Promise(f=>{pickRow=f;draw()}),async()=>{const v=cpuRow(id);await ctx.wait(1200);return v});if(ctx.dead)return;pickRow=null;if(![0,1,2,3].includes(q))q=minRow(rows);
     ph='show';pend=q;last={ty:'low',id,row:q};draw();await ctx.wait(900);const cs=rows[q];at++;await take(id,q,cs,c);continue}
    rows[q]=[...rows[q],c];at++;
    if(rows[q].length===6){pend=q;last={ty:'six',id,c,row:q};draw();await ctx.wait(1500);await take(id,q,rows[q].slice(0,5),c)}
    else{last={ty:'put',id,c,row:q};draw();await ctx.wait(850)}}
   if(ctx.dead)return}
  if(end===1||ps.some(p=>p.sc>=66))break;
  if(!ctx.auto&&!ctx.ff){sfx('round',150);const v=el(`<div class="veil"><div class="sheet"><h3>${r}ラウンド終了</h3>${board().map(x=>`<div class="rank ${x.me?'me':''}"><em>${x.rank}</em>${x.name}<u>${x.score}</u></div>`).join('')}${ctx.net?'<p style="text-align:center;font-size:14px;margin:12px 0 0">まもなく次のラウンド</p>':'<button class="btn" style="width:100%;margin-top:12px">次のラウンドへ</button>'}</div></div>`);document.body.append(v);
   if(ctx.net)await ctx.wait(6000);else await new Promise(f=>v.querySelector('.btn').onclick=()=>{sfx('tap');f()});v.remove();if(ctx.dead)return}}
 const o=board(1),win=o.filter(x=>x.rank===1);bar.textContent='ニムート';sfx('win',60);
 ctx.result({title:win.map(x=>ps[x.seat].name).join('と')+'の勝ち',rows:o,note:`${r}ラウンドで決着。失点の少ない順です。`});
 if(ctx.auto)return;const sh=[...document.querySelectorAll('.veil .sheet')].at(-1);if(!sh)return;const f=el(`<div class="nm-face wake">${owl(o[0].seat,'open','0 18 100 50')}</div>`);sh.prepend(f);
 ctx.later(()=>{if(!f.isConnected||calm())return;const F=OWL[o[0].seat],K=[F[1],F[3],F[5],'#ffe9a3'],b=f.getBoundingClientRect();for(const x of[b.left+6,b.right-6])feathers(x,b.bottom-10,15,K,{r:170,z:17});feathers(0,0,30,K,{rain:1,z:17})},1230)
}})})();
