/* カードゲームアリーナとボードゲームアリーナを、上のタブで1つにする（見た目は仮）。
   先に開いた方（上の画面）が、もう片方を iframe（?in=1）で必要な時だけ読み込む。古いリンクもそのまま使える。
   それぞれの画面は TABS.reg(名前,{idle,list,openList,pause,play,quit,code,name,setName,enter,leave,playing,table}) で自分を登録する。
   部屋：片方で部屋に入ると、もう片方も同じ番号の部屋に入る。だれかがタブを替えると、入口にいる人は全員いっしょに替わる */
(()=>{
const inn=/[?&]in=1/.test(location.search)&&parent!==window;let par=null;try{par=inn&&parent.TABS}catch{}
if(par){ // 中に入っている側
 window.TABS=par;const R=document.documentElement,fix=t=>t.replace(/env\((safe-area-inset-(\w+))(?:,[^)]*)?\)/g,'var(--sa-$2,0px)');
 const one=s=>{if(s.textContent.includes('env(safe'))s.textContent=fix(s.textContent)};
 const link=l=>{if(l.rel==='stylesheet'&&l.href.startsWith(location.origin)&&!l._f){l._f=1;fetch(l.href).then(r=>r.text()).then(t=>{if(!t.includes('env(safe'))return;const s=document.createElement('style');s.textContent=fix(t);l.replaceWith(s)}).catch(()=>{})}};
 document.querySelectorAll('style').forEach(one);document.querySelectorAll('link').forEach(link);
 new MutationObserver(m=>m.forEach(x=>x.addedNodes.forEach(n=>n.tagName==='STYLE'?one(n):n.tagName==='LINK'&&link(n)))).observe(R,{childList:true,subtree:true});
 par.safe(R);addEventListener('resize',()=>par.safe(R));if(parent.document.documentElement.classList.contains('app'))R.classList.add('app');
 for(const e of['pointerdown','pointerup','click','keydown','touchend'])addEventListener(e,()=>par.base&&par.base.start(),true);return}
const SELF=/\/arena\//.test(location.pathname)?'card':'board',URLS={card:'../arena/?in=1',board:'../boardgame/?in=1'},NM={card:'カードゲーム',board:'ボードゲーム'},oth=s=>s==='card'?'board':'card';
const ss=(k,v)=>{try{if(v===undefined)return sessionStorage.getItem(k);v===null?sessionStorage.removeItem(k):sessionStorage.setItem(k,v)}catch{return null}};
const CN=['n1','n2','n3','n4','n5','n6','n7','n8','pass','clear','eight','revolution','out','win','good','lose','vic','fall','count','turn','deal'];
const A={};let act=SELF,fr=null,wait=null,ok_=null,bar=null,going=null,tt,st;
const ver=(document.currentScript&&document.currentScript.src.split('?')[1])||'';
const css=document.createElement('style');css.textContent=`
#arn{position:fixed;z-index:101;top:calc(env(safe-area-inset-top) + 8px);left:58px;right:58px;max-width:300px;margin:auto;height:44px;display:grid;grid-template-columns:1fr 1fr;border-radius:22px;background:#34235f26;transition:opacity .25s,visibility 0s;font-weight:700}
#arn.h{opacity:0;visibility:hidden;transition:opacity .15s,visibility 0s .15s}
#arn i{position:absolute;top:3px;bottom:3px;left:3px;width:calc(50% - 3px);border-radius:19px;background:#fff1df;transition:transform .34s cubic-bezier(.3,.8,.2,1)}#arn.b i{transform:translateX(100%)}
#arn button{all:unset;position:relative;cursor:pointer;text-align:center;font-size:14px;line-height:44px;color:#34235f;opacity:.75;transition:opacity .2s;white-space:nowrap;-webkit-tap-highlight-color:transparent}#arn button[aria-selected=true]{opacity:1}#arn button:focus-visible{outline:2px solid #34235f;border-radius:20px}
#arf{position:fixed;inset:0;width:100%;height:100%;border:0;z-index:100;opacity:0;visibility:hidden;transition:opacity .32s,visibility 0s .32s;background:#17143a}#arf.on{opacity:1;visibility:visible;transition:opacity .32s,visibility 0s}
#art{position:fixed;z-index:102;left:50%;top:calc(env(safe-area-inset-top) + 60px);transform:translate(-50%,-16px);opacity:0;pointer-events:none;padding:11px 20px;border-radius:22px;background:#34235f;color:#fff1df;font-weight:700;font-size:15px;white-space:nowrap;transition:transform .3s cubic-bezier(.2,.8,.2,1),opacity .2s}#art.on{transform:translate(-50%,0);opacity:1}
#arp{position:fixed;visibility:hidden;pointer-events:none;width:0;height:0;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)}`;
document.head.append(css);
// 一覧の上に、タブのぶんのすき間を空ける（両方の画面に入れる）
const GAP=`#li{--t:206px!important}body.list #ti h1{transform:translateY(calc(-9vh + 58px)) scale(.27)!important}body.list:not(.dive) #to{top:calc(env(safe-area-inset-top) + 58px)!important}
@media(min-aspect-ratio:1/1){#li{--t:clamp(140px,24vh,200px)!important}body.list #ti h1{transform:translateY(calc(-5vh + 58px)) scale(.27)!important}}
@media(min-aspect-ratio:1/1) and (max-height:560px){#li{--t:76px!important}body.list #ti h1{opacity:0;pointer-events:none}}`;
const mk=(d,h)=>{const t=d.createElement('template');t.innerHTML=h;return t.content.firstElementChild};
function ui(){if(bar)return;bar=mk(document,`<div id="arn" class="h" role="tablist" aria-label="アリーナの切り替え"><i></i><button role="tab" data-s="card">${NM.card}</button><button role="tab" data-s="board">${NM.board}</button></div>`);document.body.append(bar,mk(document,'<div id="art" role="status"></div>'),mk(document,'<div id="arp"></div>'));
 // 触れた時に読み込みを始めて、待ちを短くする
 bar.addEventListener('pointerdown',e=>{const b=e.target.closest('button');if(b&&b.dataset.s!==act)load()});
 bar.onclick=e=>{const b=e.target.closest('button');if(!b||b.dataset.s===act||going)return;const s=b.dataset.s;T.base&&T.base.sfx('select');const B=A.board;if(B&&B.code()&&!A[act].table())B.tell(s);to(s)}}
const mark=s=>{bar.classList.toggle('b',s==='board');for(const b of bar.querySelectorAll('button'))b.setAttribute('aria-selected',b.dataset.s===s)};
const upd=()=>{if(!bar||!A[act])return;if(!going)mark(act);bar.classList.toggle('h',!A[act].list())};
const say=t=>{const e=document.getElementById('art');e.textContent=t;e.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('on'),2400)};
function load(){if(A[oth(SELF)])return Promise.resolve();if(window.SEA_AUTO)return Promise.reject(0);if(wait)return wait;ui();return wait=new Promise((ok,no)=>{ok_=ok;fr=document.createElement('iframe');fr.id='arf';fr.allow='fullscreen; autoplay; clipboard-write; web-share; screen-wake-lock';fr.title=NM[oth(SELF)];fr.src=URLS[oth(SELF)]+(ver?'&'+ver:'');document.body.insertBefore(fr,bar);
 const t=setTimeout(()=>{if(!A[oth(SELF)]){fr.remove();fr=null;wait=null;no(Error('load'))}},25000);ok_=()=>{clearTimeout(t);ok()}})}
const slide=(s,x,out)=>{if(T.still())return;const d=A[s].doc;for(const e of d.querySelectorAll('#li nav,#ti'))e.animate(out?[{translate:'0 0',opacity:1},{translate:-x+'px 0',opacity:0}]:[{translate:x+'px 0',opacity:0},{translate:'0 0',opacity:1}],{duration:out?200:380,delay:out?0:60,easing:'cubic-bezier(.2,.8,.2,1)',fill:'backwards'})};
function swap(s,o={}){const p=act,x=s==='board'?70:-70;act=s;ss('arn.tab',s);A[p].pause();if(A[p].name())A[s].setName(A[p].name());if(!o.start)A[s].openList();A[s].play();if(!o.now){slide(p,x,1);slide(s,x)}if(o.now)fr.style.transition='none';fr.classList.toggle('on',s!==SELF);if(o.now){fr.offsetWidth;fr.style.transition=''}
 const F=s===SELF?window:fr.contentWindow;try{F.focus()}catch{}upd()}
// 切り替える。force=部屋でゲームが始まった時（1人で遊んでいる途中でも移る）
function to(s,o={}){if(s===act)return true;if(!A[act])return false;if(!A[act].idle()){if(!o.force)return false;A[act].quit()}
 if(A[s]){swap(s,o);return true}
 going=s;ui();mark(s);load().then(()=>{going=null;if(act!==s&&A[act].idle())swap(s,o);upd();sync()},()=>{going=null;upd();say('読み込めませんでした。もう一度押してください')});return true}
// 今いる側の部屋に、もう片方も入れておく
function sync(){clearTimeout(st);st=setTimeout(()=>{const c=A[act]&&A[act].code(),o=oth(act);if(!c||A[act].table())return;if(!A[o])return load().then(sync,()=>{});if(A[o].code()!==c)A[o].enter(c,A[act].name())},900)}
const T=window.TABS={get act(){return act},base:null,doc:document,SELF,
 on:s=>act===s,
 still:()=>{try{return localStorage.getItem('arena.still')==='1'}catch{return false}},
 // 音は上の画面の1つだけを両方で使う（曲が途切れず、二重にも鳴らない）。隠れている側の音は出さない
 snd(s,make){const own=!T.base,b=T.base||(T.base=make());if(!own&&b.need&&s==='card')b.need(CN);return Object.create(b,{sfx:{value:n=>{if(act===s)b.sfx(n)}},scene:{value:k=>{if(act===s)b.scene(k)}},night:{value:v=>{if(act===s)b.night(v)}}})},
 safe(R){const c=getComputedStyle(document.getElementById('arp')||document.body.appendChild(mk(document,'<div id="arp"></div>')));for(const k of['Top','Right','Bottom','Left'])R.style.setProperty('--sa-'+k.toLowerCase(),c['padding'+k])},
 reg(s,a){A[s]=a;const d=a.doc,g=d.createElement('style');g.textContent=s===SELF?GAP:GAP.replace(/env\(safe-area-inset-top\)/g,'var(--sa-top,0px)');d.head.append(g);
  const o=new d.defaultView.MutationObserver(()=>setTimeout(upd,0));o.observe(d.body,{attributes:true,attributeFilter:['class'],childList:true});d.querySelectorAll('dialog').forEach(e=>o.observe(e,{attributes:true,attributeFilter:['open']}));
  if(s===SELF){ui();const l=/^#room-|[?&]room=/.test(T.link||'');if(l)ss('arn.tab',null);const w=ss('arn.tab');if(w&&w!==SELF)load().then(()=>{if(act===SELF&&A[SELF].idle())swap(w,{now:1,start:1});upd();sync()},()=>{})}
  else{a.pause();ok_&&ok_();sync()}upd()},
 // 読み込んだ直後、前にいた席へ自分で戻ってよいか（開き直した時だけ）
 mine:s=>s===SELF||ss('arn.tab')===s,
 to,sync:s=>{if(s===act)sync()},left(s){if(s===act){clearTimeout(st);const o=A[oth(s)];if(o)o.leave()}},
 busy:s=>!!(A[s]&&A[s].playing()),
 tab(m,me){if(m.by===me||m.to===act||!A[act]||!A[act].idle())return;to(m.to);say((m.nm||'ともだち')+'さんが'+NM[m.to]+'に切り替えました')}};
T.link=location.search+location.hash;
})();
