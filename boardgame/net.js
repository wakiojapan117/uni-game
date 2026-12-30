/* 部屋の通信。4けたの番号でつなぐ。1台が親(hub)になり、決まったことの記録(log)を順番どおり全員へ配る。
   どの端末も同じ記録を持つので、切れて戻った人は記録を早送りして続きに入れる。親が消えたら別の端末が親を引き継ぐ */
window.NET=(()=>{
const PRE='bgarena-',now=()=>Date.now(),clone=x=>x===undefined?null:JSON.parse(JSON.stringify(x));
/* ---- つなぎ方：本番は PeerJS、試験は同じブラウザの中だけの BroadcastChannel ---- */
const real={
 serve:(code,onConn,onLost)=>new Promise(ok=>{const p=new Peer(PRE+code,window.PEER_OPT||{});let open=false;
  p.on('open',()=>{open=true;ok({close:()=>p.destroy()})});
  p.on('error',e=>{if(!open){p.destroy();ok(null)}else if(e.type==='unavailable-id')onLost()});
  p.on('disconnected',()=>{if(open)setTimeout(()=>{try{if(!p.destroyed)p.reconnect()}catch{}},1500)});
  p.on('connection',c=>c.on('open',()=>onConn(wrap(c))))}),
 cli:null,
 async dial(code){if(!this.cli||this.cli.destroyed||this.cli.disconnected){this.cli?.destroy();this.cli=await new Promise((ok,no)=>{const p=new Peer(undefined,window.PEER_OPT||{});p.on('open',()=>ok(p));p.on('error',no);setTimeout(()=>no(Error('timeout')),12000)})}
  const cli=this.cli;return new Promise(ok=>{const c=cli.connect(PRE+code,{reliable:true,serialization:'json'});let done=false;
   const end=v=>{if(done)return;done=true;clearTimeout(t);cli.off('error',miss);ok(v)},miss=e=>end(e.type==='peer-unavailable'?'none':null),t=setTimeout(()=>{end(null);c.close()},9000);
   cli.on('error',miss);c.on('open',()=>end(wrap(c)))})},
 stop(){this.cli?.destroy();this.cli=null}};
function wrap(c){const w={send:m=>{try{if(c.open)c.send(m)}catch{}},close:()=>c.close(),onmsg:null,onclose:null};let shut=false;const off=()=>{if(!shut){shut=true;w.onclose?.()}};c.on('data',m=>w.onmsg?.(m));c.on('close',off);c.on('error',off);return w}
const fake={
 serve:(code,onConn)=>new Promise(ok=>{const b=new BroadcastChannel(PRE+code),me=Math.random().toString(36).slice(2),cs=new Map;let taken=false;
  b.onmessage=({data:d})=>{if(d.k=='who'&&!taken&&api.ready)b.postMessage({k:'here',by:me});if(d.k=='here'&&d.by!=me&&!api.ready)taken=true;
   if(d.k=='dial'){const w={send:m=>b.postMessage({k:'m',to:d.from,m:clone(m)}),close:()=>{b.postMessage({k:'x',to:d.from});cs.delete(d.from)}};cs.set(d.from,w);b.postMessage({k:'ok',to:d.from});onConn(w)}
   else if(d.to=='hub'){const w=cs.get(d.from);if(w)d.k=='m'?w.onmsg?.(d.m):(cs.delete(d.from),w.onclose?.())}};
  const api={ready:false,close:()=>{cs.forEach(w=>w.close());b.close()}};b.postMessage({k:'who'});setTimeout(()=>{if(taken){b.close();ok(null)}else{api.ready=true;ok(api)}},60+Math.random()*120)}),
 dial:code=>new Promise(ok=>{const b=new BroadcastChannel(PRE+code),me=Math.random().toString(36).slice(2);let w=null;
  b.onmessage=({data:d})=>{if(d.to!=me)return;if(d.k=='ok'&&!w){w={send:m=>b.postMessage({k:'m',to:'hub',from:me,m:clone(m)}),close:()=>{b.postMessage({k:'x',to:'hub',from:me});b.close()}};ok(w)}else if(d.k=='m')w?.onmsg?.(d.m);else if(d.k=='x'){b.close();w?.onclose?.()}};
  b.postMessage({k:'dial',from:me});setTimeout(()=>{if(!w){b.close();ok('none')}},600)}),
 stop(){}};
const T=()=>window.SEA_FAKE?fake:real;
let S=null,cb=()=>{},timer=0;                // S={code,uid,name,hub,up,conns,roster,game,...}
const fire=(ev,x)=>cb(ev,x);
/* S.game={gid,id,opts,seed,seats:[{uid,name}|null(CPU)],bot:{seat:true},log:[[key,val]]} */
const pub=()=>({t:'state',roster:S.roster,game:S.game,leader:S.uid});
const cast=m=>S.conns.forEach((x,c)=>c.send(m));
function add(k,v){const g=S.game;if(g.log.some(e=>e[0]===k))return;g.log.push([k,v]);cast({t:'log',gid:g.gid,i:g.log.length-1,k,v});fire('log')}
function cmd(m){ // 親だけが実行する
 const g=S.game;
 if(m.t=='start'||m.t=='home')S.blank=false;
 if(m.t=='sub'){if(g&&g.gid==m.gid)add(m.k,m.v)}
 else if(m.t=='post'){if(g&&g.gid==m.gid&&!g.log.some(e=>e[0][0]=='p'&&e[1].i==m.v.i))add('p'+g.log.reduce((a,e)=>a+(e[0][0]=='p'),0),m.v)}
 else if(m.t=='start'){S.game={gid:Math.random().toString(36).slice(2,10),id:m.id,opts:m.opts,seed:Math.random()*2**32>>>0,seats:m.seats,bot:{},log:[]};cast(pub());fire('game')}
 else if(m.t=='home'){S.game=null;cast(pub());fire('game')}
 else if(m.t=='bot'){if(g){m.on?g.bot[m.s]=true:delete g.bot[m.s];cast(pub());fire('bot')}}
 else if(m.t=='tab'){cast({t:'tab',to:m.to,by:m.by,nm:m.nm});fire('tab',m)} // カードとボードの切り替えを全員へ
 else if(m.t=='name'){const p=S.roster.find(p=>p.uid==m.uid);if(p)p.name=m.name;roster()}}
const roster=()=>{cast({t:'roster',roster:S.roster});fire('roster')};
function back(uid){const g=S.game;if(!g)return;const s=g.seats.findIndex(x=>x&&x.uid==uid);if(s>=0&&g.bot[s])delete g.bot[s]}
function onConn(c){const me=S;me.conns.set(c,{uid:null,t:now()});
 c.onclose=()=>{const x=me.conns.get(c);me.conns.delete(c);if(S===me&&x?.uid){const p=S.roster.find(p=>p.uid==x.uid);if(p&&![...S.conns.values()].some(y=>y.uid==x.uid)){p.on=false;p.off=now();roster()}}};
 c.onmsg=m=>{if(S!==me||!m||typeof m!='object')return;const x=S.conns.get(c);if(!x)return;x.t=now();
  if(m.t=='hi'){if(typeof m.uid!='string')return;let p=S.roster.find(p=>p.uid==m.uid);if(!p){if(S.roster.filter(p=>p.on).length>=8){c.send({t:'full'});return}p={uid:m.uid};S.roster.push(p)}
   x.uid=m.uid;p.name=String(m.name||'').slice(0,6)||p.name||'ともだち';p.on=true;delete p.off;
   back(m.uid);
   if(m.gid&&(!S.game&&S.blank||S.game&&S.game.gid==m.gid&&m.len>S.game.log.length)){c.send({t:'need'});roster();return} // 開き直した親は、記録を持つ人からもらう
   c.send(pub());cast(pub());fire('roster');fire('bot')}
  else if(m.t=='have'){if(m.game&&(!S.game&&S.blank||S.game&&S.game.gid==m.game.gid&&m.game.log.length>S.game.log.length)){const had=S.game;S.game=m.game;S.blank=false;S.roster.forEach(p=>p.on&&back(p.uid));cast(pub());fire(had?'replay':'game')}else c.send(pub())}
  else if(m.t=='ping')c.send({t:'pong'});
  else if(m.t=='bye'){S.roster=S.roster.filter(p=>p.uid!=x.uid);x.uid=null;roster()}
  else cmd({...m,...(m.t=='name'?{uid:x.uid}:{})})}}
function onUp(m){S.heard=now();if(!m)return;
 if(m.t=='state'){const old=S.game;S.roster=m.roster;S.game=m.game;S.lead=m.leader;S.blank=false;const same=old&&m.game&&old.gid==m.game.gid;
  if(same&&old.log.every((e,i)=>m.game.log[i]&&m.game.log[i][0]===e[0]&&JSON.stringify(m.game.log[i][1])===JSON.stringify(e[1]))){fire('log');fire('bot')}
  else if(old||m.game)fire(same?'replay':'game');fire('roster')}
 else if(m.t=='log'){const g=S.game;if(!g||g.gid!=m.gid)return;if(m.i==g.log.length){g.log.push([m.k,m.v]);fire('log')}else if(m.i>g.log.length)hello()}
 else if(m.t=='tab')fire('tab',m)
 else if(m.t=='roster'){S.roster=m.roster;fire('roster')}
 else if(m.t=='need')S.up.send({t:'have',game:S.game});
 else if(m.t=='full'){leave();fire('full')}}
const hello=()=>S.up?.send({t:'hi',uid:S.uid,name:S.name,gid:S.game?.gid,len:S.game?.log.length||0});
async function link(create){const me=S;if(!me||me.busy||me.hub||me.up)return;me.busy=true;
 try{const c=create?'none':await T().dial(me.code);if(S!==me){if(c&&c!='none')c.close();return}
  if(c&&c!='none'){me.up=c;me.heard=now();c.onmsg=m=>{if(S===me&&me.up===c)onUp(m)};c.onclose=()=>{if(me.up===c){me.up=null;fire('net')}};hello();fire('net')}
  else if(c=='none'&&(create||me.joined)){const h=await T().serve(me.code,onConn,()=>{me.hub?.close();me.hub=null;me.conns.clear();fire('net')});if(S!==me){h?.close();return}
   if(h){me.hub=h;me.lead=me.uid;me.graceTo=now()+(create?0:2500);setTimeout(()=>{if(S===me)fire('bot')},create?0:2600);if(!me.roster.some(p=>p.uid==me.uid))me.roster.push({uid:me.uid,name:me.name,on:true});me.roster.forEach(p=>{if(p.uid!=me.uid&&p.on){p.on=false;p.off=now()}});fire('net');fire('roster')}}
  return c}catch(e){}finally{me.busy=false}}
function tick(){if(!S)return;const t=now(),gap=t-S.last;S.last=t;
 if(gap>7000){S.hub?.close();S.hub=null;S.conns.clear();S.up?.close();S.up=null;fire('net')} // 眠っていた端末は、つながって見えても切れている
 if(S.up){S.up.send({t:'ping'});if(t-S.heard>7000){const u=S.up;S.up=null;u.close();fire('net')}}
 if(S.hub){S.conns.forEach((x,c)=>{if(t-x.t>9000)c.close(),c.onclose?.()});const n=S.roster.length;if(!S.game)S.roster=S.roster.filter(p=>p.on||t-p.off<60000);if(S.roster.length!=n)roster()}
 if(!S.hub&&!S.up)link()}
function begin(code,name){leave();S={code,name,uid:uid(),conns:new Map,roster:[],game:null,last:now(),heard:0,joined:false,blank:true};timer=setInterval(tick,window.SEA_FAKE?400:1500);return S}
const uid=()=>{let u;try{u=sessionStorage.bg_uid}catch{}if(!u){u=Math.random().toString(36).slice(2,12);try{sessionStorage.bg_uid=u}catch{}}return u};
const keep=on=>{try{on?sessionStorage.bg_room=JSON.stringify([S.code,S.name]):sessionStorage.removeItem('bg_room')}catch{}};
function leave(){if(!S)return;const s=S;clearInterval(timer);if(s.up)s.up.send({t:'bye'});S=null;keep(false);setTimeout(()=>{s.up?.close();s.hub?.close();if(!S)T().stop()},250)}
return{on:f=>cb=f,get s(){return S},get code(){return S?.code},get uid(){return S?.uid},get live(){return !!(S&&(S.hub||S.up))},
 // 親。引き継いだ直後の2.5秒は、長い記録が届くのを待つ
 get leader(){return !S||!!S.hub&&now()>=(S.graceTo||0)},get game(){return S?.game||null},get roster(){return S?.roster||[]},
 async create(name){for(let i=0;i<6;i++){const code=String(1000+Math.floor(Math.random()*9000));begin(code,name);const s=S;await link(true);if(S!==s)return null;if(S.hub){S.joined=true;keep(true);return code}}leave();return null},
 async join(code,name){begin(code,name);const s=S,end=now()+20000;let none=0;while(S===s&&now()<end){const r=await link();if(S!==s)return false;if(S.up){S.joined=true;keep(true);return true}if(r=='none'&&++none>=2)break;await new Promise(r=>setTimeout(r,500))}const miss=none>=2;if(S===s)leave();return miss?'none':false},
 // 番号の部屋に入る。だれもいなければ自分が親になる
 async enter(code,name){begin(code,name);S.joined=true;keep(true);const s=S,end=now()+20000;while(S===s&&now()<end){await link();if(S!==s)return false;if(S.up||S.hub)return true;await new Promise(r=>setTimeout(r,300+Math.random()*500))}return S===s},
 // 画面を開き直した時に、前の部屋へ戻る
 async resume(){let r;try{r=JSON.parse(sessionStorage.bg_room)}catch{}if(!r)return false;begin(r[0],r[1]);S.joined=true;keep(true);const s=S,end=now()+15000;while(S===s&&now()<end){await link();if(S!==s)return false;if(S.up||S.hub)return true;await new Promise(r=>setTimeout(r,600))}return S===s},
 leave,send(m){if(!S)return;S.hub?cmd({...m,uid:S.uid}):S.up?.send(m)}};
})();
