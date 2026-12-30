/* 海の試作 共通の土台：入口・枠・部品・音。各ゲームは SEA.add({...}) で登録する */
window.SEA=(()=>{
const G=[],app=()=>document.getElementById('app');
const P={ // 影絵の生き物（100×100）
fish:'<path d="M8 50C24 24 56 24 74 46L94 30Q88 50 94 70L74 54C56 76 24 76 8 50Z"/>',
whale:'<path d="M4 50C10 26 44 24 64 40 74 48 80 46 84 34 78 28 76 22 78 18 86 20 90 26 91 28 94 24 98 22 100 22 100 32 96 38 90 40 88 58 72 68 56 68 52 80 46 86 40 86 38 80 38 74 40 69 20 68 6 62 4 50Z"/>',
shark:'<path d="M2 56C18 42 34 38 44 38L54 16Q60 28 62 40C72 43 80 46 84 46L98 28Q94 48 97 66L84 54C74 60 66 62 58 63L48 80Q46 72 46 64C30 65 14 63 2 56Z"/>',
jelly:'<path d="M14 48C14 22 32 10 50 10S86 22 86 48Q80 54 74 48 68 54 62 48 56 54 50 48 44 54 38 48 32 54 26 48 20 54 14 48Z"/><path d="M28 54q-6 16 2 34M43 54q6 18-1 38M57 54q-6 18 2 38M72 54q6 16-2 34" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>',
coral:'<path d="M50 94V52M50 70L28 48V24M28 48L14 38M50 58L70 40V16M70 40L88 30M50 52V22" fill="none" stroke="currentColor" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>',
crab:'<path d="M22 58C22 42 36 36 50 36S78 42 78 58 64 78 50 78 22 74 22 58Z"/><path d="M26 48L14 36M74 48L86 36M24 64L8 68M76 64L92 68M28 72L16 86M72 72L84 86" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round"/><path d="M4 30Q4 14 20 14L16 24 26 26Q22 40 12 38 4 36 4 30ZM96 30Q96 14 80 14L84 24 74 26Q78 40 88 38 96 36 96 30Z"/>',
turtle:'<path d="M22 52C22 34 36 26 50 26S80 36 80 52 66 74 50 74 22 70 22 52Z"/><path d="M78 46Q92 36 97 48 96 58 80 56ZM34 32Q22 10 10 14 14 32 28 40ZM34 68Q22 90 10 86 14 68 28 62ZM64 30Q72 14 82 16 80 28 72 36ZM64 72Q72 86 82 84 80 72 72 66Z"/>',
octo:'<path d="M26 42C26 20 38 10 50 10S74 20 74 42C74 54 80 58 88 62 94 66 90 76 80 72 84 84 74 90 68 78 66 94 54 94 52 80H48C46 94 34 94 32 78 26 90 16 84 20 72 10 76 6 66 12 62 20 58 26 54 26 42Z"/>',
star:'<path d="M50 8Q56 34 62 37 90 36 92 40 72 56 71 62 80 88 76 91 54 76 50 76 46 76 24 91 20 88 29 62 28 56 8 40 10 36 38 37 44 34 50 8Z" stroke="currentColor" stroke-width="5" stroke-linejoin="round"/>',
ray:'<path d="M50 14C60 24 82 32 98 54 80 50 66 58 56 70Q54 84 66 96 48 90 46 70C36 58 20 50 2 54 18 32 40 24 50 14Z"/>',
shell:'<path d="M50 86L38 84 34 76C14 66 8 48 12 34 20 18 36 12 50 12S80 18 88 34C92 48 86 66 66 76L62 84Z"/><path d="M50 74V24M42 74L28 30M58 74L72 30" stroke="#0003" stroke-width="4" stroke-linecap="round"/>',
urchin:'<circle cx="50" cy="50" r="24"/><path d="M50 4V96M4 50H96M17 17L83 83M83 17L17 83M32 8L68 92M68 8L32 92M8 32L92 68M8 68L92 32" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>',
horse:'<path d="M58 8C74 8 80 20 78 30L92 36 90 42 72 42C80 56 76 72 62 78 56 82 58 90 66 86 72 84 76 90 70 94 56 100 44 90 48 78 52 68 58 60 50 50 40 40 38 28 44 18 48 10 52 8 58 8Z"/>',
ship:'<path d="M8 62H92L80 84H22ZM46 58V12L20 56ZM52 20V56H80Z"/>',
wave:'<path d="M4 62Q18 40 32 58T60 58 96 46V84H4Z"/>',
pearl:'<circle cx="50" cy="50" r="30"/><circle cx="40" cy="40" r="8" fill="#fff8"/>',
skull:'<path fill-rule="evenodd" d="M50 10C76 10 90 26 90 46 90 60 82 68 72 71V84Q72 90 66 90H34Q28 90 28 84V71C18 68 10 60 10 46 10 26 24 10 50 10ZM33 38A11 12 0 1 0 33 62 11 12 0 1 0 33 38ZM67 38A11 12 0 1 0 67 62 11 12 0 1 0 67 38ZM50 60L44 71H56ZM40 78V90H43V78ZM48.500 78V90H51.500V78ZM57 78V90H60V78Z"/>',
anchor:'<path d="M50 30V86M30 42H70M14 60Q18 86 50 88 82 86 86 60" fill="none" stroke="currentColor" stroke-width="10" stroke-linecap="round"/><circle cx="50" cy="19" r="10" fill="none" stroke="currentColor" stroke-width="8"/>'};
const icon=(n,c)=>`<svg viewBox="0 0 100 100" fill="currentColor" style="color:${c||'currentColor'}" aria-hidden="true">${P[n]||P.fish}</svg>`;
/* 音：冷たく短い和音。低い音は使わない */
let ac,mute=false;
const N={select:[[880],.12,.05],play:[[587,880],.3,.06],good:[[659,880,1175],.5,.05],bad:[[392,466],.4,.05],win:[[587,740,880,1175],1.1,.05],turn:[[740],.18,.03],bell:[[1175,1175,1568],.8,.075]};
function sfx(k){if(mute||window.SEA_AUTO)return;if(!cur)return HOME.sfx(k);const vo=HOME.vol;if(!vo)return;try{ac=ac||new (window.AudioContext||webkitAudioContext)();if(ac.state=='suspended')ac.resume();const [f,d,v]=N[k]||N.select;
f.forEach((h,i)=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+i*(k=='win'?.12:k=='bell'?.17:.03);o.type='sine';o.frequency.value=h;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v*vo,t+.015);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d+.05)})}catch(e){}}
const el=(h)=>{const t=document.createElement('template');t.innerHTML=h.trim();return t.content.firstElementChild};
const rnd=n=>Math.floor(Math.random()*n),pick=a=>a[rnd(a.length)],shuffle=a=>{a=a.slice();for(let i=a.length;i>1;){const j=rnd(i--);[a[i],a[j]]=[a[j],a[i]]}return a};
/* CPU の名前と印 */
const CPU=[{name:'あなた',icon:'whale',color:'var(--p0)'},{name:'カニ',icon:'crab',color:'var(--p2)'},{name:'タコ',icon:'octo',color:'var(--p1)'},{name:'カメ',icon:'turtle',color:'var(--p3)'},{name:'エイ',icon:'ray',color:'var(--p4)'},{name:'ヒトデ',icon:'star',color:'var(--p5)'},{name:'クラゲ',icon:'jelly',color:'#b9c9e8'},{name:'サメ',icon:'shark',color:'#d9a7b5'}];
const plHTML=(p,on,extra)=>`<span class="pl${on?' on':''}" style="--c:${p.color}"><i>${icon(p.icon,'#34235f')}</i><span>${p.name}${extra!=null?`<br><small>${extra}</small>`:''}</span></span>`;
let cur=null;
const N$=()=>window.NET,online=()=>!!(N$()&&NET.code),esc=t=>String(t).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const seeded=a=>()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/2**32};
const kit=r=>{const rnd=n=>Math.floor(r()*n);return{random:r,rnd,pick:a=>a[rnd(a.length)],shuffle:a=>{a=a.slice();for(let i=a.length;i>1;){const j=rnd(i--);[a[i],a[j]]=[a[j],a[i]]}return a}}};
const LV=[[1,'よわい'],[2,'ふつう'],[3,'つよい']];
function close(){if(cur){cur.dead=true;cur.timers.forEach(clearTimeout);cur.offs.forEach(f=>f());cur=null}document.querySelectorAll('.veil,.toast').forEach(e=>e.remove())}
/* 1台で遊ぶ時も、部屋で遊ぶ時も、同じ形の game を開く。
   game={gid,id,opts:{n,cpu,lv,...},seed,seats:[{uid,name} または null(CPU)],bot:{},log:[]} */
function open(def,opts={},game){
if(!game){const t=opts.n||total(def,1),o={lv:2,...opts,n:t};game={gid:'solo',id:def.id,opts:o,seed:Math.random()*2**32>>>0,seats:Array.from({length:t},(_,i)=>i<(o.loc||1)?{uid:'me',name:o.loc>1?i+1+'P':'あなた'}:null),bot:{},log:[]}}
close();SEA.last=null;HOME.hide();document.getElementById('sea').className='dive';
const net=game.gid!='solo',uid=net?NET.uid:'me',me=game.seats.findIndex(x=>x&&x.uid==uid);
const a=app();a.innerHTML=`<div class="bar"><button data-b aria-label="一覧へ戻る">‹</button><b>${def.name}</b><button data-h aria-label="遊び方">?</button></div><div class="stage"></div>`;
const got=new Map,cnt={},pend=[],used=new Set,start=game.log.length;let ff=start>0,pn=0,gn=0,read=0;
const isBot=s=>!game.seats[s]||!!game.bot[s],hot=!net&&game.opts.loc>1,mine=s=>!isBot(s)&&game.seats[s].uid==uid,// hot：1台をみんなで囲む
 lead=()=>!net||NET.leader;
const submit=(k,v)=>{v=v===undefined?null:v;if(net)NET.send({t:'sub',gid:game.gid,k,v});else if(!got.has(k)){game.log.push([k,JSON.parse(JSON.stringify(v))]);sync()}};
function sync(){if(net)game=NET.game&&NET.game.gid==game.gid?NET.game:game;for(;read<game.log.length;read++){const [k,v]=game.log[read];got.set(k,v);if(k[0]=='p'){const q=out.findIndex(m=>m.i==v.i);if(q>=0)out.splice(q,1)}}
 for(const d of pend.slice())if(got.has(d.k)){pend.splice(pend.indexOf(d),1);if(d.ui$&&!d.sent)document.querySelectorAll('.veil[data-q]').forEach(e=>e.remove());used.add(d.k);d.res(got.get(d.k))}}
function kick(){if(c.dead)return;for(const d of pend.slice()){
 if(d.s==-1)continue;if(d.s==null||isBot(d.s)){if(lead()&&!d.cpu$){d.cpu$=true;Promise.resolve().then(d.cpu).then(v=>{if(!c.dead&&lead())submit(d.k,v);else d.cpu$=false}).catch(oops)}}
 else if(mine(d.s)&&d.sent)submit(d.k,d.v); // 切れている間に決めた物は、つながったら送り直す
 else if(mine(d.s)&&!d.ui$){d.ui$=true;Promise.resolve().then(c.auto?d.cpu:d.ui).then(v=>{if(!c.dead){d.sent=true;d.v=v;submit(d.k,v)}}).catch(oops)}}}
const ask1=(k,s,ui,cpu)=>{if(got.has(k)){used.add(k);if(used.size>=start)ff=false;return Promise.resolve(got.get(k))}ff=false;return new Promise(res=>{pend.push({k,s,ui,cpu,res});kick()})};
const out=[],seenP=new Set,flush=()=>{for(const m of out)if(net)NET.send({t:'post',gid:game.gid,v:m});else if(!seenP.has(m.i)){seenP.add(m.i);game.log.push(['p'+game.log.reduce((a,e)=>a+(e[0][0]=='p'),0),JSON.parse(JSON.stringify(m))])}if(!net){out.length=0;sync()}};
const oops=e=>{if(!c.dead){console.error(e);SEA.err=e}};
const c=cur={def,root:a.querySelector('.stage'),dead:false,timers:[],offs:[],opts:game.opts,auto:!!window.SEA_AUTO,icon,el,sfx:k=>{if(!ff)sfx(k)},plHTML,
...kit(seeded(game.seed)),                 // rnd pick shuffle random：全員の端末で同じ結果になる。進行だけに使う
u:kit(Math.random),                        // CPUの考えや飾り用。端末ごとに違ってよい
n:game.seats.length,me:Math.max(0,me),watching:me<0,net,lv:game.opts.lv||2,lvOf:i=>(game.opts.lvs&&game.opts.lvs[i])||game.opts.lv||2,humans:game.seats.filter(Boolean).length,
local:hot,mine,get leader(){return lead()},get ff(){return ff},isCpu:isBot,
players:()=>game.seats.map((x,i)=>({...CPU[i],i,me:i==me&&!hot,cpu:!x,name:i==me&&!hot?'あなた':x?esc(x.name):CPU[i].name})),
// s番の席が決める。ui=その人の端末でだけ動く操作、cpu=CPUの頭（親の端末でだけ動く）。返る値は全員同じ
decide(s,ui,cpu){return ask1(s+':'+(cnt[s]=(cnt[s]||0)+1),s,ui,cpu)},
// だれか1台だけが計算し、全員が同じ値を受け取る（時間で結果が変わる計算など）
once(f){return ask1('g'+gn++,null,null,f)},
// 早い者勝ちの出来事。post した物が、全員に同じ順番で nextPost から出てくる
post(v){if(ff)return;const m={i:Math.random().toString(36).slice(2,10),v};out.push(m);flush()},
nextPost(){return new Promise(res=>{const k='p'+pn++,ok=x=>res(x.v);if(got.has(k)){used.add(k);if(used.size>=start)ff=false;ok(got.get(k))}else{ff=false;pend.push({k,s:-1,res:ok})}})},
later(f,ms){const t=setTimeout(()=>{if(!c.dead)f()},c.auto||ff?0:ms);c.timers.push(t);return t},
wait(ms){return new Promise(r=>c.later(r,ms))},
on(t,ev,f,o){t.addEventListener(ev,f,o);c.offs.push(()=>t.removeEventListener(ev,f,o))},
toast(m,ms=1100){document.querySelectorAll('.toast').forEach(e=>e.remove());if(c.auto||ff)return Promise.resolve();const t=el(`<div class="toast">${m}</div>`);document.body.append(t);return c.wait(ms).then(()=>t.remove())},
ask(title,choices,html=''){return new Promise(r=>{const v=el(`<div class="veil" data-q><div class="sheet"><h3>${title}</h3>${html}<div style="display:grid;gap:8px"></div></div></div>`),b=v.querySelector('.sheet>div:last-child');
choices.forEach(x=>{const e=el(`<button class="btn ${x.sub?'sub':''}">${x.t}</button>`);e.disabled=!!x.dis;e.onclick=()=>{sfx('select');v.remove();if(!c.dead)r(x.v)};b.append(e)});document.body.append(v)})},
result({title,rows=[],note=''}){if(c.dead)return;SEA.last={id:def.id,title,rows,log:game.log.length};if(c.auto)return;sfx(rows[0]&&rows[0].me?'win':'good');
const v=el(`<div class="veil"><div class="sheet"><h3>${title}</h3>${rows.map((r,i)=>`<div class="rank ${r.me?'me':''}"><em>${r.rank||i+1}</em>${r.name}<u>${r.score??''}</u></div>`).join('')}<p style="text-align:center;font-size:14px">${note}</p><div class="row"><button class="btn sub" data-x>一覧へ</button><button class="btn" data-a>もう一度</button></div></div></div>`);
v.querySelector('[data-x]').onclick=()=>net?NET.send({t:'home'}):home();v.querySelector('[data-a]').onclick=()=>net?go(def,game.opts):open(def,game.opts);document.body.append(v)},
sync(){sync();kick();banner()},game:()=>game};
// 相手が切れている時・自分が切れている時の知らせ
let bh='';
function banner(){if(!net||c.auto||c.dead)return;let h='';
 if(!NET.live)h='<span>つなぎ直しています…</span>';
 else{const s=game.seats.findIndex((x,i)=>x&&!game.bot[i]&&!NET.roster.some(p=>p.uid==x.uid&&p.on));if(s>=0)h=`<span>${esc(game.seats[s].name)}さん待ち</span><button data-s="${s}">CPUにする</button>`}
 if(h==bh)return;bh=h;a.querySelector('.netbar')?.remove();if(!h)return;const e=el(`<div class="netbar">${h}</div>`);const b=e.querySelector('button');if(b)b.onclick=()=>NET.send({t:'bot',s:+b.dataset.s,on:true});a.append(e)}
a.querySelector('[data-b]').onclick=()=>{if(!net)return home();const v=el('<div class="veil"><div class="sheet"><h3>ゲームをやめますか</h3><p style="text-align:center">全員の画面が一覧に戻ります。部屋はそのままです。</p><div class="row"><button class="btn sub" data-x>つづける</button><button class="btn" data-a>やめる</button></div></div></div>');v.querySelector('[data-x]').onclick=()=>v.remove();v.querySelector('[data-a]').onclick=()=>{v.remove();NET.send({t:'home'})};document.body.append(v)};
a.querySelector('[data-h]').onclick=()=>help(def);c.sync();if(net){const t=setInterval(()=>{if(NET.live){sync();kick();if(out.length)flush()}},1500);c.offs.push(()=>clearInterval(t))}
Promise.resolve().then(()=>def.start(c)).catch(oops)}
function help(d){const v=el(`<div class="veil"><div class="sheet"><h3>${d.name}</h3><ul>${d.rules.map(r=>`<li>${r}</li>`).join('')}</ul><button class="btn" style="width:100%">とじる</button></div></div>`);v.querySelector('.btn').before(HOME.vols());v.querySelector('.btn').onclick=()=>v.remove();v.onclick=e=>{if(e.target==v)v.remove()};document.body.append(v)}
/* 人数：def.min〜def.max（合計）、def.ok(合計) で使えない人数をはじく、def.total は1台で遊ぶ時のふつうの合計 */
const heads=()=>online()?NET.roster.filter(p=>p.on).length:1;
const cpus=(d,h)=>d.noCpu?[0]:Array.from({length:(d.max||4)-h+1},(_,c)=>c).filter(c=>h+c>=(d.min||2)&&(!d.ok||d.ok(h+c)));
const total=(d,h)=>{if(d.noCpu)return h;const l=cpus(d,h),w=Math.max(h,d.total||4)-h;return h+(l.reduce((a,c)=>Math.abs(c-w)<Math.abs(a-w)?c:a,l[0]))};
const why=d=>{const h=heads();return !online()?'':h>(d.max||4)?`${d.max||4}人まで`:d.noCpu&&h<d.min?`${d.min}人から`:!cpus(d,h).length?'この人数では遊べません':''};
const mem=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage['bg_'+k]||'null');localStorage['bg_'+k]=JSON.stringify(v)}catch(e){return null}};
function go(d,opts){if(TABS.busy('card')){document.querySelectorAll('.toast').forEach(e=>e.remove());const t=el('<div class="toast">ほかの人がカードゲームで遊んでいます</div>');document.body.append(t);setTimeout(()=>t.remove(),1800);return}const p=NET.roster.filter(p=>p.on),h=p.length,l=cpus(d,h);if(!l.length||d.noCpu&&h<d.min){NET.send({t:'home'});return}const cpu=l.includes(opts.cpu)?opts.cpu:total(d,h)-h;NET.send({t:'start',id:d.id,opts:{...opts,cpu,n:h+cpu},seats:[...p.map(p=>({uid:p.uid,name:p.name})),...Array(cpu).fill(null)]})}
/* 遊ぶ前の画面：設定と遊び方 */
function pre(d){document.querySelectorAll('.veil').forEach(e=>e.remove());sfx('select');const net=online(),was=mem('o_'+d.id)||{},ll=!net&&d.local?Array.from({length:d.max},(_,i)=>i+1).filter(x=>cpus(d,x).length):[],o={loc:ll.includes(was.loc)?was.loc:1};let h=0,cl=[];
const list=()=>{h=net?heads():o.loc;cl=cpus(d,h);return[...(ll.length>1?[{key:'loc',label:'この画面で遊ぶ人数',choices:ll.map(c=>[c,c+'人'])}]:[]),...(d.noCpu||cl.length<2?[]:[{key:'cpu',label:net?`CPUの人数（ともだち${h}人と一緒に）`:'CPUの人数',choices:cl.map(c=>[c,c?c+'人':'なし']),def:total(d,h)-h}]),...(d.noCpu||cl.length==1&&!cl[0]?[]:[{key:'lv',label:'CPUの強さ',choices:LV,def:2}]),...(d.options||[]).filter(x=>!x.when||x.when==(net?'online':'offline'))]};let os=list();
const fix=w=>os.forEach(x=>{const v=w[x.key];o[x.key]=x.choices.some(z=>z[0]===v)?v:x.def??x.choices[0][0]});fix({...was,loc:o.loc});
const rows=()=>os.map(x=>`<div class="opt" data-o="${x.key}"><span>${x.label}</span><div class="seg" data-k="${x.key}">${x.choices.map(([val,t],i)=>`<button data-i="${i}" class="${val===o[x.key]?'on':''}">${t}</button>`).join('')}</div></div>`).join('');
const v=el(`<div class="veil"><div class="sheet"><div style="width:84px;margin:0 auto 4px">${HOME.mark(d.id)}</div><h3>${d.name}</h3><div data-os>${rows()}</div><ul>${d.rules.map(r=>`<li>${r}</li>`).join('')}</ul><div class="row"><button class="btn sub" data-x>もどる</button><button class="btn" data-a>はじめる</button></div></div></div>`);
const lvs=()=>{const e=v.querySelector('[data-o=lv]');if(e)e.style.display=o.cpu===0||o.vs=='two'?'none':''};lvs();
v.querySelector('[data-os]').onclick=e=>{const b=e.target.closest('.seg button');if(!b)return;const s=b.closest('.seg');s.querySelectorAll('button').forEach(z=>z.classList.toggle('on',z==b));const x=os.find(z=>z.key==s.dataset.k);o[x.key]=x.choices[b.dataset.i][0];sfx('select');
 if(x.key=='loc'){const c=o.cpu;delete o.cpu;os=list();fix({...o,cpu:c});v.querySelectorAll('.opt:not([data-o=loc])').forEach(z=>z.remove());const t=el(`<div>${rows()}</div>`);t.firstElementChild.remove();v.querySelector('[data-os]').append(...t.children)}lvs()};
v.querySelector('[data-x]').onclick=()=>v.remove();v.querySelector('[data-a]').onclick=()=>{sfx('play');v.remove();mem('o_'+d.id,o);if(online())go(d,o);else open(d,{...o,n:d.noCpu?1:h+(o.cpu??cl[0]??0)})};document.body.append(v)}
/* ---- 部屋 ---- */
const PUB='https://wakiojapan117.github.io/uni-game/boardgame/',canNet=()=>!!(N$()&&(window.SEA_FAKE||window.Peer&&window.RTCPeerConnection&&!/claude/.test(location.hostname)));
const sheet=h=>{const v=el(`<div class="veil"><div class="sheet">${h}</div></div>`);document.body.append(v);return v};
// 入口の丸いボタン。つながっている時は人数を出し、押すと部屋の窓が開く
function roomPanel(){const o=online(),n=o?heads():0;return `<div class="room"><button class="rb${o?' on':''}" data-r="${o?'info':'open'}">${HOME.FR}<span>${!o?'ともだちと遊ぶ':!NET.live?'つなぎ直しています…':n>1?n+'人でつながっています':'ともだちを待っています'}</span></button></div>`}
function roomInfo(){document.querySelectorAll('.veil').forEach(e=>e.remove());const v=sheet('<div data-ri></div>');v.onclick=e=>{if(e.target==v)return v.remove();const r=e.target.closest('[data-r]');if(r)act(r)};roomFill()}
function roomFill(){const e=document.querySelector('[data-ri]');if(!e)return;if(!online())return e.closest('.veil').remove();const r=NET.roster,n=heads();
e.innerHTML=`<h3>${n>1?n+'人でつながっています':'この番号をともだちに'}</h3><div class="code" role="img" aria-label="番号 ${NET.code}">${[...NET.code].map(c=>`<i>${c}</i>`).join('')}</div>${n>1?'':'<p style="text-align:center">ともだちが「部屋に入る」でこの番号を入れると、つながります</p>'}<div class="who">${r.map((p,i)=>`<span class="${p.on?'':'off'}${p.uid==NET.uid?' me':''}"><i>${icon(CPU[i%8].icon,'#34235f')}</i>${esc(p.name)}</span>`).join('')}</div><div style="display:grid;gap:8px"><button class="btn" data-r="close">ゲームを選ぶ</button><button class="btn sub" data-r="link">リンクを送る</button><button class="btn sub" data-r="leave">部屋を出る</button></div>`}
function act(r){const k=r.dataset.r;if(k=='open')roomOpen();else if(k=='info'){sfx('select');roomInfo()}else if(k=='close'){sfx('select');r.closest('.veil').remove()}else if(k=='leave'){NET.leave();TABS.left('board');home()}
else{const u=location.origin+location.pathname+'#room-'+NET.code;(navigator.share&&/iPhone|iPad|Android/.test(navigator.userAgent)?navigator.share({url:u,title:'ボードゲームアリーナ'}):navigator.clipboard.writeText(u).then(()=>{r.textContent='コピーしました'})).catch(()=>{})}}
function roomOpen(code=''){sfx('select');
if(!canNet()){const v=sheet(`<h3>ともだちと遊ぶ</h3><p>ともだちとの対戦は、公開版のページで遊べます。</p><p><a href="${PUB}" target="_blank" rel="noopener">公開版をひらく</a></p><button class="btn sub" style="width:100%" data-x>とじる</button>`);v.querySelector('[data-x]').onclick=()=>v.remove();return}
const v=sheet(`<h3>ともだちと遊ぶ</h3><label class="fld">あなたの名前（6文字まで）<input id="bg-name" maxlength="6" autocomplete="off" value="${esc(mem('name')||'')}" placeholder="なまえ"></label><button class="btn" style="width:100%" data-m>部屋を作る</button><p class="or">または</p><label class="fld">部屋の番号（4けた）<input id="bg-code" inputmode="numeric" pattern="[0-9]*" maxlength="4" autocomplete="off" value="${code}" placeholder="0000"></label><button class="btn" style="width:100%" data-j>部屋に入る</button><p class="err" aria-live="polite"></p><div class="row"><button class="btn sub" data-x>とじる</button></div>`);
const q=x=>v.querySelector(x),err=q('.err'),name=()=>{const n=q('#bg-name').value.trim().slice(0,6)||'ともだち';mem('name',n);return n},busy=t=>{err.textContent=t;v.querySelectorAll('.btn[data-m],.btn[data-j]').forEach(b=>b.disabled=!!t)};
q('[data-x]').onclick=()=>{if(!NET.live)NET.leave();v.remove()};
q('[data-m]').onclick=async()=>{busy('部屋を作っています…');const c=await NET.create(name());if(!v.isConnected)return;busy('');if(c){v.remove();home();roomInfo()}else err.textContent='部屋を作れませんでした。電波を確かめて、もう一度押してください'};
q('[data-j]').onclick=async()=>{const k=q('#bg-code').value.replace(/[０-９]/g,x=>String.fromCharCode(x.charCodeAt(0)-65248)).trim();if(!/^\d{4}$/.test(k)){err.textContent='4けたの数字を入れてください';return}busy('さがしています…');const r=await NET.join(k,name());if(!v.isConnected)return;busy('');if(r===true){v.remove();if(!NET.game)home()}else err.textContent=r=='none'?'その番号の部屋が見つかりません':'つながりませんでした。Wi-Fiに替えると直ることがあります'}}
function onNet(ev,x){const g=NET.game;if(ev=='tab')return TABS.tab(x,NET.uid);if(ev=='net'||ev=='roster')TABS.sync('board');
if(ev=='full'){home();if(!TABS.on('board'))return;sheet('<h3>部屋がいっぱいです</h3><p>8人まで入れます。</p>').onclick=e=>e.currentTarget.remove();return}
if(ev=='game'||ev=='replay'){if(g){const d=G.find(d=>d.id==g.id);if(d&&g.seats.some(x=>x&&x.uid==NET.uid)){TABS.to('board',{force:1,now:1});open(d,g.opts,g)}else home()}else if(cur&&!cur.net)return;else home();return}
if(cur&&cur.net)cur.sync();else if(!cur&&(ev=='roster'||ev=='net')){const p=document.querySelector('.room');if(p){p.outerHTML=roomPanel();tiles();roomFill()}}}
const busyG=()=>online()&&NET.game?G.find(g=>g.id==NET.game.id):null;
function tiles(){const b=busyG();document.querySelectorAll('.tile').forEach(t=>{const d=G.find(g=>g.id==t.dataset.g),w=b?'遊んでいます':why(d);t.disabled=!!w;t.querySelector('small').textContent=b&&b!=d?d.people:w||d.people});const n=document.querySelector('.now');if(n)n.textContent=b?`いま「${b.name}」で遊んでいます。次のゲームから入れます。`:''}
function home(){close();document.getElementById('sea').className='';
HOME.show(app(),G,roomPanel,id=>pre(G.find(g=>g.id==id)),act,online);tiles()}
const bg=()=>HOME.boot(document.getElementById('sea'));
return{add:d=>G.push(d),go,cpus,G,icon,P,CPU,el,sfx,open,home,get cur(){return cur},get ac(){return ac},last:null,err:null,boot(){bg();home();TABS.reg('board',{doc:document,idle:()=>!cur,list:()=>!cur&&document.body.classList.contains('list')&&!document.querySelector('.veil'),openList:HOME.openList,pause:HOME.pause,play:()=>HOME.play(!!cur),quit:home,code:()=>online()&&NET.live?NET.code:'',name:()=>mem('name')||'',setName(n){if(!mem('name'))mem('name',n)},enter(c,n){if(!canNet())return;if(n&&!mem('name'))mem('name',n);NET.enter(c,mem('name')||'ともだち')},leave(){if(online())NET.leave();if(!cur)home()},playing:()=>!!(online()&&NET.game),table:()=>false,tell:t=>NET.send({t:'tab',to:t,by:NET.uid,nm:mem('name')||''})});if(N$()){NET.on(onNet);const m=location.hash.match(/^#room-(\d{4})$/);if(m)history.replaceState(null,'',location.pathname+location.search);if(canNet()&&TABS.mine('board'))NET.resume().then(r=>{if(!r&&m&&!online())roomOpen(m[1]);else if(r)onNet('roster')})}}}})();
