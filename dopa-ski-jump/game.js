/* ドパスキージャンプ  1周目の試作
   流れ: 入力 → 群れの計算(step) → 絵(draw) → レンズの仕上げ(post) */
{
const $=i=>document.getElementById(i),T=THREE,PI=Math.PI,TAU=PI*2;
const clamp=(x,a,b)=>x<a?a:x>b?b:x,lerp=(a,b,t)=>a+(b-a)*t,sm=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)};
const damp=(a,b,k,dt)=>lerp(a,b,1-Math.exp(-k*dt));
const REDUCED=matchMedia('(prefers-reduced-motion:reduce)').matches;
const MAX=10000;

/* ---------- 乱数（日付で山が決まる。同じ日は全員おなじ山） ---------- */
const now=new Date(),DAY=now.getFullYear()*10000+(now.getMonth()+1)*100+now.getDate();
const NY=(now.getMonth()===0&&now.getDate()<=15)||(now.getMonth()===11&&now.getDate()===31),NYY=now.getFullYear()+(now.getMonth()===11?1:0);
function rng(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}

/* ---------- 自作の数字 ---------- */
const GL={0:'M22 10H38L50 22V78L38 90H22L10 78V22Z',1:'M14 27L33 10V100',2:'M10 36V22L22 10H38L50 22V38L10 78V90H60',3:'M8 10H50L28 42H38L50 54V78L38 90H22L10 78V68',4:'M40 100V10L10 62V70H62',5:'M56 10H12V46H38L50 58V78L38 90H22L10 78V70',6:'M50 30V22L38 10H22L10 22V78L22 90H38L50 78V58L38 46H10',7:'M4 10H50L24 100',8:'M22 10H38L50 22V36L38 48H22L10 36V22ZM22 48L10 60V78L22 90H38L50 78V60L38 48',9:'M10 70V78L22 90H38L50 78V22L38 10H22L10 22V42L22 54H50',',':'M12 84V98L4 112','x':'M10 38L48 76M48 38L10 76','人':'M33 4V34L4 98M33 40L64 98',H:'M10 0V100M50 0V100M10 50H50',A:'M10 100V26L26 10H34L50 26V100M10 64H50',P:'M10 100V10H38L50 22V42L38 54H10',Y:'M8 0V28L30 52L52 28V0M30 50V100',N:'M10 100V8L50 92V0',E:'M54 10H10V90H54M10 50H46',W:'M6 0L18 90L30 42L42 90L54 0',R:'M10 100V10H38L50 22V42L38 54H10M28 54L52 100'};
const GW={1:50,',':30,'人':70};
function numSVG(str,col){let x=0,o='';for(const c of str){o+=`<path transform="translate(${x} 0)" d="${GL[c]}"/>`;x+=(GW[c]||60)+12}return`<svg viewBox="0 0 ${x-12} 100">${col?`<g stroke="#fff" stroke-opacity=".8" stroke-width="29">${o}</g><g stroke="${col}">${o}</g>`:o}</svg>`}
const fmt=n=>n>=1000?String(n).replace(/\B(?=(\d{3})+$)/g,','):String(n);
/* 題字: 斜めに切って、切り口だけ光を分ける */
{const F='Hiragino Sans,Hiragino Kaku Gothic ProN,Noto Sans JP,sans-serif';
const t=(dx,c,clip)=>`<g fill="${c}" clip-path="url(#${clip})"><g transform="translate(${dx} 0) skewX(-9)" font-weight="900" font-family="${F}" text-anchor="middle"><text x="292" y="96" font-size="106" textLength="500">ドパスキー</text><text x="308" y="212" font-size="124" textLength="500">ジャンプ</text></g></g>`;
document.querySelector('.logo').innerHTML=`<defs><clipPath id="ca"><path d="M-80 -30H760V138L-80 190Z"/></clipPath><clipPath id="cb"><path d="M-80 195L760 143V280H-80Z"/></clipPath></defs>${t(0,'#0a1c33','ca')}${t(17,'#ff8f7a','cb')}${t(13,'#ffd76a','cb')}${t(9,'#62d6b4','cb')}${t(5,'#0a1c33','cb')}`}

/* ---------- コース ---------- */
let gates=[],rocks=[],kicks=[],END=1060,seedN=DAY;
const WK=[[0,8],[90,9],[190,9],[245,5.2],[300,5.2],[335,10],[500,12],[560,12],[590,8.5],[665,8.5],[705,16],[860,18],[920,23],[1200,25]];
function W(s){for(let i=1;i<WK.length;i++)if(s<WK[i][0]){const a=WK[i-1],b=WK[i];return lerp(a[1],b[1],sm(a[0],b[0],s))}return 25}
function makeCourse(){
  const r=rng(seedN),f=()=>r()<.5?-1:1;gates=[];rocks=[];kicks=[];
  const g=(s,x,w,m,a=0,h=5)=>gates.push({s,x0:x,x,w,m,a,p:r()*TAU,h,hit:0});
  g(50,0,8,2,0,6.5);
  let q=f();g(108,q*4.5,6.4,3,0,6);g(108,-q*4.6,6.2,2,0,6);
  kicks.push({s:160,h:2.6,v:9.5,n:1});
  g(208,0,10,2,0,11);
  g(284,0,5.4,3,2.2,5);
  q=f();g(352,q*6.9,6,5,0,6);g(352,-q*3.2,10,2,0,6);
  for(let i=0;i<4;i++)rocks.push({x:(r()*2-1)*9,s:398+i*15,r:1.1+r()*.9});
  kicks.push({s:470,h:3.6,v:13,n:2});
  q=f();g(524,q*5.6,10.6,3,0,16);g(524,-q*6.4,9.4,2,0,16);
  g(622,0,9,2,3.4,10);
  for(let i=0;i<5;i++)rocks.push({x:(r()*2-1)*14,s:690+i*13,r:1.5+r()*1.4});
  q=f();g(778,q*8.5,14,3,0,11);g(778,-q*9,14,2,0,11);
  for(let i=0;i<4;i++)rocks.push({x:(r()*2-1)*15,s:815+i*13,r:1.6+r()*1.6});
  g(892,0,16,5,8,14);
  g(NY?982:972,0,46,2,0,NY?30:17);if(NY)gates[gates.length-1].ny=1;
  for(const k of rocks)k.h=k.r*(.85+((k.x*7.3)%1+1)%1*.5);
}
const GF=17,CLY=-560,CTOP=CLY+46;
function n1(x){return Math.sin(x*1.7)+Math.sin(x*.73+1.3)+Math.sin(x*3.1+.7)*.4}
function ground(x,s){
  let y=-.33*s+1.3*Math.sin(s/31)+2.2*Math.sin(s/83);
  for(const k of kicks){const d=s-k.s;if(d>-18&&d<=0)y+=k.h*Math.pow((d+18)/18,2);else if(d>0&&d<9)y+=k.h*(1-sm(0,9,d))}
  if(s>END-34&&s<=END)y+=5.5*Math.pow((s-END+34)/34,2);
  if(s>END)return-3000;
  const w=W(s),d=Math.abs(x)-w;
  y-=x*x*.0035;
  if(d>-1.4){const e=d+1.4;y-=e*e*.14/(1+e*.05)+e*.05;y+=Math.min(1,e*.12)*(n1(s*.11+(x>0?5:0))*.9+n1(s*.31+x*.2)*.4)}
  return y}

/* ---------- 3Dの土台 ---------- */
let R;
try{R=new T.WebGLRenderer({canvas:$('gl'),antialias:false,powerPreference:'high-performance'})}catch(e){$('err').style.display='flex';throw e}
const GL2=R.capabilities.isWebGL2;R.autoClear=false;
const scene=new T.Scene(),cam=new T.PerspectiveCamera(62,.5,.7,9000);
const SUN=new T.Vector3(.17,.235,-1).normalize();
const U={t:{value:0},sun:{value:SUN},eye:{value:new T.Vector3()},trk:{value:null},exp:{value:1}};
const HZ=new T.Color('#dbe9f6');
const COMMON=`precision highp float;
uniform float t;uniform vec3 sun,eye;
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*vn(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s;}
vec3 spec(float h){return clamp(vec3(abs(h*6.-3.)-1.,2.-abs(h*6.-2.),2.-abs(h*6.-4.)),0.,1.);}
vec3 pal(float u){u=clamp(u,0.,.999)*6.;float f=fract(u);f=f*f*(3.-2.*f);vec3 a=vec3(1.,.36,.33),b=vec3(1.,.62,.24),c=vec3(1.,.87,.30),d=vec3(.36,.84,.48),e=vec3(.26,.78,.95),g=vec3(.30,.50,1.),h=vec3(.68,.42,.98);
 return u<1.?mix(a,b,f):u<2.?mix(b,c,f):u<3.?mix(c,d,f):u<4.?mix(d,e,f):u<5.?mix(e,g,f):mix(g,h,f);}
vec3 haze(vec3 c,float d,vec3 v){float f=1.-exp(-d*.00030);float g=pow(max(dot(v,sun),0.),9.);return mix(c,mix(vec3(.70,.82,.94),vec3(1.10,1.05,.97),g*.75),f);}
`;
const SM=(vs,fs,o={})=>new T.ShaderMaterial(Object.assign({vertexShader:COMMON+vs,fragmentShader:COMMON+fs,uniforms:Object.assign({},U,o.u||{}),extensions:{derivatives:true}},o.m||{}));

/* 空 */
const sky=new T.Mesh(new T.SphereGeometry(7000,32,20),SM(`varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
`varying vec3 v;void main(){vec3 d=normalize(v);float y=max(d.y,0.);
 vec3 c=mix(vec3(.74,.86,.96),vec3(.13,.35,.68),pow(smoothstep(0.,.62,y),.62));
 vec2 q=d.xz/(d.y+.16);float ci=fbm(vec2(q.x*1.1+q.y*.35,q.y*.34)*1.5+3.);ci=smoothstep(.50,.86,ci)*smoothstep(.02,.2,y);
 c=mix(c,vec3(.97,.985,1.),ci*.62);
 float s=max(dot(d,sun),0.);c+=vec3(1.,.95,.86)*(pow(s,26.)*.30+pow(s,260.)*.6);c+=vec3(1.,.97,.92)*smoothstep(.99955,.99978,s)*22.;
 gl_FragColor=vec4(c,1.);}`,{m:{side:T.BackSide,depthWrite:false}}));sky.frustumCulled=false;scene.add(sky);

/* 遠い山と雲海 */

{const r=rng(77),P=[];for(let i=0;i<512;i++)P.push(r());
 const v=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),f=x-i,g=y-j,a=f*f*(3-2*f),b=g*g*(3-2*g),h=(m,n)=>P[((m*57+n*131)%512+512)%512];return lerp(lerp(h(i,j),h(i+1,j),a),lerp(h(i,j+1),h(i+1,j+1),a),b)};
 const ridge=(x,y)=>{let a=.5,s=0,w=1;for(let o=0;o<7;o++){let n=1-Math.abs(v(x,y)*2-1);n*=n;s+=n*a*w;w=clamp(n*1.9,0,1);const X=x*1.63+y*1.18+7.7;y=-x*1.18+y*1.63+3.1;x=X;a*=.5}return s};
 const g=new T.PlaneGeometry(11000,8200,420,320);g.rotateX(-PI/2);const p=g.attributes.position;
 for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i)-4300,c=Math.abs(x+z*-.05),near=sm(330,1500,Math.hypot(x*1.0,Math.max(0,-z-1500)*.55+(z>-1500?0:0)))*(z>-900?sm(350,1300,Math.abs(x)):1);
  const h=ridge(x/1750+4.2,z/1750+1.7);p.setXYZ(i,x,CLY-420+h*1750*lerp(.25,1,near)*(.72+.5*sm(1500,5200,-z)),z)}
 g.computeVertexNormals();
 const m=new T.Mesh(g,SM(`varying vec3 w,n;void main(){w=position;n=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 `varying vec3 w,n;void main(){vec3 N=normalize(n);float a=fbm(w.xz*.013+w.y*.004),b=fbm(vec2(w.x+w.z,w.y*1.6)*.035+9.),e=fbm(w.xz*.09);N=normalize(N+vec3(a-.5,(e-.5)*.4,b-.5)*.85);
  float sn=smoothstep(.50,.60,N.y+(a-.5)*.35+(b-.5)*.45);vec3 k=mix(vec3(.10,.125,.17),vec3(.27,.28,.31),b);
  float L=max(dot(N,sun),0.);vec3 c=mix(k*(.55+1.1*L),mix(vec3(.30,.45,.72),vec3(.98,.96,.92),smoothstep(.02,.5,L)),sn);
  vec3 V=w-eye;float d=length(V);V/=d;c=haze(c,d*.62,V);
  float f=smoothstep(${(CLY+190).toFixed(1)},${(CLY-10).toFixed(1)},w.y+(fbm(w.xz*.004+t*.01)-.5)*210.);c=mix(c,vec3(.84,.90,.97),f);gl_FragColor=vec4(c,1.);}`));m.frustumCulled=false;scene.add(m);
 const cl=new T.Mesh(new T.PlaneGeometry(16000,16000,1,1).rotateX(-PI/2),SM(`varying vec3 w;void main(){w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,
 `varying vec3 w;float C(vec2 p){p+=60.*vec2(vn(p*.006),vn(p*.006+5.));float a=fbm(p*.0026+t*.004),b=1.-abs(vn(p*.011-t*.01)*2.-1.),c=1.-abs(vn(p*.027)*2.-1.);return a+.20*b+.09*c+.055*fbm(p*.055+t*.02);}void main(){vec2 p=w.xz;float c=C(p),e=C(p+sun.xz*46.);float l=clamp(.5+(c-e)*3.2,0.,1.);
  vec3 o=mix(vec3(.50,.64,.83),vec3(.99,.975,.95),smoothstep(.1,.95,l*.8+c*.25));vec3 V=w-eye;float d=length(V);V/=d;gl_FragColor=vec4(haze(o,d*.45,V),1.);}`));
 cl.position.set(0,CLY+40,-3000);cl.frustumCulled=false;scene.add(cl)}

/* ---------- 滑った跡（真上から見た高さの地図。縦は巻き取り式） ---------- */
const TW=64,TL=256,TRX=1024,TRY=2048;
const trk=new T.WebGLRenderTarget(TRX,TRY,{depthBuffer:false,minFilter:T.LinearFilter,magFilter:T.LinearFilter,wrapT:T.RepeatWrapping,wrapS:T.ClampToEdgeWrapping});
U.trk.value=trk.texture;
const tScene=new T.Scene(),tCam=new T.Camera();
const clr=new T.Mesh(new T.PlaneGeometry(2,1),new T.ShaderMaterial({uniforms:{a:{value:0},h:{value:0}},vertexShader:`uniform float a,h;void main(){gl_Position=vec4(position.x,-1.+2.*(a+(position.y+.5)*h),0.,1.);}`,fragmentShader:`void main(){gl_FragColor=vec4(0.);}`,depthTest:false,depthWrite:false}));clr.frustumCulled=false;

/* ---------- 雪の稜線 ---------- */
const CHL=64,ROW=20,COL=60,chunks=new Map(),cPool=[];
const snowM=SM(`varying vec3 w,n;void main(){w=position;n=normal;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,
`uniform sampler2D trk;varying vec3 w,n;
float H1(vec2 p){return texture2D(trk,vec2(p.x/${TW}.+.5,fract(-p.y/${TL}.))).r;}
float H(vec2 p){return .5*(H1(p+vec2(.026,.055))+H1(p-vec2(.026,.055)));}
void main(){vec3 N=normalize(n);vec3 V=w-eye;float d=length(V);V/=d;
 float nr=exp(-d*.018),fa=fbm(w.xz*.35),fb=vn(w.xz*2.3);
 float rip=fbm(vec2(w.x*.16+fa*.6,w.z*.9));
 N=normalize(N+vec3(fa-.5,0.,rip-.5)*.34*mix(.35,1.,nr)+vec3(fb-.5,0.,vn(w.zx*3.1)-.5)*.16*nr);
 float tr=0.;if(abs(w.x)<31.){float e=.0625*mix(3.,1.,nr)+d*.0009;float a=H(w.xz),b=H(w.xz+vec2(e,0.)),c=H(w.xz+vec2(0.,e));tr=a;N=normalize(N+vec3(a-b,0.,a-c)*-2.1);
  float sh=max(max(H(w.xz+sun.xz*.16),H(w.xz+sun.xz*.34)),0.)-a;tr+=max(-sh,0.)*.8;}
 float st=normalize(n).y,rk=smoothstep(.40,.27,st+(fa-.5)*.30+(fbm(vec2(w.z*.16,w.y*.035))-.42)*.95);
 float L=dot(N,sun),lit=smoothstep(-.10,.62,L);
 vec3 sh_=vec3(.27,.43,.74),su=vec3(.945,.94,.935);
 vec3 c=mix(sh_,su,lit);c*=1.-.17*clamp(tr,0.,1.)*(1.-lit*.35);c+=vec3(.10,.17,.24)*pow(max(1.-abs(dot(N,V)),0.),3.)*.5;
 vec3 Hh=normalize(sun-V);float sp=pow(max(dot(N,Hh),0.),46.);c+=vec3(1.,.96,.9)*sp*.42;
 vec2 gp=w.xz*34.,g=floor(gp);float gl=h21(g),fw=max(fwidth(gp.x),fwidth(gp.y));vec3 gn=normalize(vec3(h21(g+3.)-.5,1.1,h21(g+7.)-.5));float gg=step(.93,gl)*pow(max(dot(gn,Hh),0.),60.)*smoothstep(.42,.08,length(fract(gp)-.5))*smoothstep(1.1,.35,fw);c+=vec3(1.5)*gg*6.;
 vec3 r=mix(vec3(.07,.085,.12),vec3(.25,.26,.29),fbm(vec2(w.z*.22,w.y*.10)+fbm(w.xz*.3)))*(.5+1.1*max(L,0.));c=mix(c,r,rk);
 c=haze(c,d,V);float f=smoothstep(${(CLY+230).toFixed(1)},${(CLY+30).toFixed(1)},w.y);c=mix(c,vec3(.93,.965,1.),f);
 gl_FragColor=vec4(c,1.);}`);
function colX(j,w){const u=j/(COL-1)*2-1,a=Math.abs(u),s=Math.sign(u);return s*(a<.62?a/.62*(w+1):w+1+Math.pow((a-.62)/.38,2.4)*330)}
function fillChunk(m,k){const p=m.geometry.attributes.position,nr=m.geometry.attributes.normal,s0=k*CHL;
 for(let i=0,q=0;i<=ROW;i++){const s1=s0+i*CHL/ROW,cut=s1>END,s=Math.min(s1,END-.01),w=W(s);for(let j=0;j<COL;j++,q++){const x=colX(j,w),y=cut?-1400:ground(x,s),e=.6;
   p.setXYZ(q,x,Math.max(y,-1500),-s);const dx=(ground(x+e,s)-ground(x-e,s))/(2*e),ds=(ground(x,s)-ground(x,s-e))/e;const l=Math.hypot(dx,1,ds);cut?nr.setXYZ(q,0,.1,-1):nr.setXYZ(q,-dx/l,1/l,ds/l)}}
 p.needsUpdate=nr.needsUpdate=true;m.userData.k=k}
function chunkMesh(){const g=new T.BufferGeometry(),n=(ROW+1)*COL,ix=[];g.setAttribute('position',new T.BufferAttribute(new Float32Array(n*3),3));g.setAttribute('normal',new T.BufferAttribute(new Float32Array(n*3),3));
 for(let i=0;i<ROW;i++)for(let j=0;j<COL-1;j++){const a=i*COL+j,b=a+COL;ix.push(a,a+1,b,b,a+1,b+1)}g.setIndex(ix);const m=new T.Mesh(g,snowM);m.frustumCulled=false;scene.add(m);return m}
function updateChunks(s){const a=Math.floor((s-(G.fin?560:190))/CHL),b=Math.floor((s+700)/CHL);for(const[k,m]of chunks)if(k<a||k>b){m.visible=false;cPool.push(m);chunks.delete(k)}
 for(let k=a;k<=b;k++)if(!chunks.has(k)){const m=cPool.pop()||chunkMesh();fillChunk(m,k);m.visible=true;chunks.set(k,m)}}

/* ---------- 岩 ---------- */
const rockG=(()=>{const g=new T.IcosahedronGeometry(1,5),p=g.attributes.position,pl=[],r=rng(5);for(let i=0;i<16;i++){const v=new T.Vector3(r()*2-1,r()*1.5-.5,r()*2-1).normalize();pl.push([v,.60+r()*.26])}
 for(let i=0;i<p.count;i++){const v=new T.Vector3().fromBufferAttribute(p,i).normalize();let d=1;for(const[n,k]of pl){const c=v.dot(n);if(c>.05)d=Math.min(d,k/c)}d*=1+.022*Math.sin(v.x*17+v.y*9)*Math.sin(v.z*15-v.y*13)+.012*Math.sin(v.y*37+v.x*23);v.multiplyScalar(d);p.setXYZ(i,v.x,v.y,v.z)}g.computeVertexNormals();return g})();
const rockM=SM(`varying vec3 w,n,o;void main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;o=position;n=mat3(modelMatrix)*normal;gl_Position=projectionMatrix*viewMatrix*q;}`,
`varying vec3 w,n,o;void main(){vec3 N=normalize(cross(dFdx(w),dFdy(w)));N=normalize(mix(N,normalize(n),.5));float f=fbm(w.xz*1.3+w.y),f2=fbm(vec2(w.x+w.z,w.y*2.6)*2.1);N=normalize(N+vec3(f-.5,(f2-.5)*.7,f2-.5)*.75);float L=max(dot(N,sun),0.);
 vec3 c=mix(vec3(.13,.14,.17),vec3(.40,.39,.40),f2)*(.62+1.2*L);float s=smoothstep(.34,.52,N.y+(f-.5)*.55);c=mix(c,mix(vec3(.42,.58,.85),vec3(1.05,1.03,1.),smoothstep(0.,.5,L)),s);
 vec3 V=normalize(w-eye);c+=vec3(1.,.93,.82)*pow(max(1.-abs(dot(N,V)),0.),4.)*max(dot(V,sun),0.)*.8;gl_FragColor=vec4(haze(c,length(w-eye),V),1.);}`);
const rockMs=[];

/* ---------- 氷のプリズム（門） ---------- */
const gateMs=[];
const numTex={};
function gTex(m){if(numTex[m])return numTex[m];const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.lineWidth=20;x.lineJoin='miter';x.strokeStyle='#fff';x.translate(48,62);x.scale(1.24,1.24);x.stroke(new Path2D(GL.x));x.translate(66,0);x.stroke(new Path2D(GL[m]));const t=new T.CanvasTexture(c);t.anisotropy=4;return numTex[m]=t}
let nyT=null;
function nyTex(){if(nyT)return nyT;const c=document.createElement('canvas');c.width=1024;c.height=668;const x=c.getContext('2d');x.lineJoin='miter';x.miterLimit=3;
 const line=(t,y,h,col,lw)=>{const k=h/100,w=[...t].reduce((a,q)=>a+(q===' '?34:(GW[q]||60)+15),-15)*k;x.save();x.translate(512-w/2,y);x.scale(k,k);const put=(st,ox,oy)=>{x.save();x.translate(ox,oy);x.strokeStyle=st;x.lineWidth=lw;for(const q of t){if(q!==' ')x.stroke(new Path2D(GL[q]));x.translate(q===' '?34:(GW[q]||60)+15,0)}x.restore()};
  for(let a=0;a<12;a++)put('#3a1500',Math.cos(a*PI/6)*8,Math.sin(a*PI/6)*8);put(col,0,0);x.restore()};
 const gr=x.createLinearGradient(0,0,0,100);gr.addColorStop(0,'#fffbe0');gr.addColorStop(.45,'#ffd34d');gr.addColorStop(.55,'#f0a41c');gr.addColorStop(1,'#fff0a8');
 line('HAPPY',30,104,gr,15);line('NEW YEAR '+NYY,156,78,gr,15);line('x2',268,330,'#ffffff',20);
 nyT=new T.CanvasTexture(c);nyT.anisotropy=4;return nyT}
const goldM=SM(`varying vec3 w,n,o;void main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;o=position;n=mat3(modelMatrix)*normal;gl_Position=projectionMatrix*viewMatrix*q;}`,
`varying vec3 w,n,o;void main(){vec3 N=normalize(cross(dFdx(w),dFdy(w))),V=normalize(w-eye);vec3 r=reflect(V,N);float e=.5+.5*sin(r.y*7.+r.x*5.+w.y*.35+t*1.5);vec3 c=mix(vec3(.62,.33,.06),vec3(1.25,.95,.42),e);c=mix(c,pal(fract(w.y*.05+t*.25)),.22);
 vec2 b=vec2(fract(w.y*.42),0.)-.5;float l=smoothstep(.30,.05,abs(b.x));c+=vec3(1.,.86,.5)*l*(.45+.55*sin(floor(w.y*.42)*2.1+t*9.))*1.6;gl_FragColor=vec4(c,1.);}`);
function nyGate(g){const G_=new T.Group(),u={tx:{value:nyTex()},hit:{value:0},nr:{value:1},fd:{value:1}};
 const cur=new T.Mesh(new T.PlaneGeometry(1,1),SM(`varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 `uniform sampler2D tx;uniform float hit,nr,fd;varying vec2 u;void main(){vec4 q=texture2D(tx,u);float a0=q.a;vec3 k=q.rgb/max(a0,.001);float sw=pow(max(0.,sin(u.x*5.-u.y*3.-t*3.2)),18.);k+=vec3(1.,.95,.8)*sw*.9*step(.35,k.r);
  float h=abs(fract(u.x*1.1+u.y*.5+vn(u*6.+t*.3)*.3-t*.12)*2.-1.);vec3 f=mix(pal(h),vec3(1.,.80,.34),.48);vec2 cl=fract(u*vec2(46.,30.)*.9)-.5;float id=h21(floor(u*vec2(46.,30.)*.9));float gl=smoothstep(.30,.0,length(cl))*pow(max(0.,sin(id*40.+t*(3.+id*5.))),10.);
  f+=vec3(1.,.92,.7)*gl*1.5;float ed=min(min(u.x,1.-u.x)*1.53,1.-u.y);float a=.40+.35*smoothstep(.06,0.,ed)+gl*.5+hit*.25;gl_FragColor=vec4(mix(f*(1.+hit*.3),k,a0),max(min(a,1.),a0)*mix(.08,1.,nr)*fd);}`,{u,m:{transparent:true,depthWrite:false,side:T.DoubleSide}}));
 cur.scale.set(g.w,g.h,1);cur.position.y=g.h/2;G_.add(cur);
 for(const q of[-1,1]){const p=new T.Mesh(prismG2,goldM);p.scale.set(1.5,g.h*1.1,1.5);p.position.set(q*(g.w/2+.8),g.h*.53,0);G_.add(p)}
 const b=new T.Mesh(prismG2,goldM);b.scale.set(1.3,g.w+4.5,1.3);b.rotation.z=PI/2;b.position.y=g.h+.6;G_.add(b);
 G_.userData={u,g};scene.add(G_);return G_}
const prismG2=new T.CylinderGeometry(1,1,1,6,1);
const prismG=new T.CylinderGeometry(1,1.25,1,3,1);
const pilM=SM(`varying vec3 w,n,o;void main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;o=position;n=mat3(modelMatrix)*normal;gl_Position=projectionMatrix*viewMatrix*q;}`,
`varying vec3 w,n,o;void main(){vec3 N=normalize(cross(dFdx(w),dFdy(w))),V=normalize(w-eye);float f=pow(max(1.-abs(dot(N,V)),0.),1.6);float h=fract(dot(N,vec3(.7,.2,.5))*.5+o.y*.55+dot(V,N)*.6);
 vec3 c=mix(vec3(.55,.78,.95),vec3(1.05),f);c=mix(c,spec(h)*.75+.42,.42);c+=pow(max(dot(reflect(V,N),sun),0.),22.)*2.4;gl_FragColor=vec4(c,.90);}`,{m:{transparent:true}});
function gateMesh(g){const G=new T.Group(),tall=g.h;
 const u={tx:{value:gTex(g.m)},as:{value:g.w/tall},hit:{value:0},m:{value:g.m},nr:{value:1}};
 const cur=new T.Mesh(new T.PlaneGeometry(1,1),SM(`varying vec2 u;varying vec3 w;void main(){u=uv;vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}`,
 `uniform sampler2D tx;uniform float as,hit,m,nr;varying vec2 u;varying vec3 w;void main(){float e=min(min(u.x,1.-u.x)*as,1.-u.y);
  float h=fract(u.x*.8+u.y*.35+vn(u*vec2(as,1.)*3.+t*.25)*.28+t*.05);float M=(m-2.)/3.;vec3 s=mix(mix(vec3(.80,.92,1.),pal(abs(h*2.-1.)),.25),pal(abs(h*2.-1.)),smoothstep(0.,.4,M));float a=.34+.22*M+.5*smoothstep(.10,.0,e)+hit*.32;
  float z=min(1.,as*.95);vec2 q=(u-vec2(.5,1.-.47*min(1.,as)))*vec2(as,1.)/z/1.02+.5;vec2 k_=step(vec2(0.),q)*step(q,vec2(1.));float in_=k_.x*k_.y;vec2 qc=clamp(q,.02,.98);float n=texture2D(tx,qc).a*in_,n2=texture2D(tx,clamp(qc+vec2(-.022,.022),.02,.98)).a*in_;
  n*=nr;n2*=nr;a*=mix(.55,1.,nr);vec3 c=s*(.80+hit*.45);c=mix(c,vec3(.02,.06,.13),n);c=mix(c,vec3(1.3),0.);c=mix(c,vec3(1.25),max(n2-n,0.)*.9);gl_FragColor=vec4(c,max(a,max(n,n2)));}`,{u,m:{transparent:true,depthWrite:false,side:T.DoubleSide}}));
 cur.scale.set(g.w,tall,1);cur.position.y=tall/2;G.add(cur);
 for(const q of[-1,1]){const r=.20+g.h*.045,p=new T.Mesh(prismG,pilM);p.scale.set(r,tall*1.12,r);p.position.set(q*(g.w/2+r*.4),tall*.5,0);p.rotation.y=q*.5;G.add(p)}
 // 雪に落ちる虹
 const bow=new T.Mesh(new T.PlaneGeometry(1,1).rotateX(-PI/2),SM(`varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 `varying vec2 u;void main(){float a=smoothstep(0.,.14,u.x)*smoothstep(1.,.86,u.x)*pow(1.-u.y,1.2)*smoothstep(0.,.04,u.y);gl_FragColor=vec4(pal(u.x)*a*.30,1.);}`,{m:{transparent:true,depthWrite:false,blending:T.AdditiveBlending,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4}}));
 const L=g.h*1.6;bow.scale.set(g.w*1.05,1,L);bow.position.set(0,.28,L/2);bow.rotation.x=Math.atan(.33);bow.position.y+=L/2*.33;G.add(bow);
 G.userData={u,g};scene.add(G);return G}

/* ---------- スキーヤー（2つの姿勢を混ぜる） ---------- */
function skierGeo(seg,lo=false){
 const P=[],Q=[],N=[],M=[],C=[],IX=[];
 const V=(x,y,z)=>new T.Vector3(x,y,z);
 // 関節: [滑り, 空中]
 const J={hip:[V(0,.62,.16),V(0,.74,.14)],che:[V(0,1.06,-.10),V(0,1.10,-.12)],nek:[V(0,1.22,-.18),V(0,1.25,-.22)],
  hd:[V(0,1.36,-.24),V(0,1.39,-.29)],shL:[V(-.23,1.12,-.12),V(-.24,1.15,-.14)],shR:[V(.23,1.12,-.12),V(.24,1.17,-.14)],
  elL:[V(-.43,.88,-.20),V(-.40,.84,-.16)],elR:[V(.43,.88,-.20),V(.54,1.14,.06)],haL:[V(-.34,.78,-.50),V(-.30,.50,-.10)],haR:[V(.34,.78,-.50),V(.80,1.34,.16)],
  hiL:[V(-.11,.62,.14),V(-.11,.74,.12)],hiR:[V(.11,.62,.14),V(.11,.74,.12)],knL:[V(-.18,.42,-.16),V(-.24,.66,-.30)],knR:[V(.18,.42,-.16),V(.24,.66,-.30)],
  anL:[V(-.17,.10,.04),V(-.15,.28,-.02)],anR:[V(.17,.10,.04),V(.15,.28,-.02)],ptL:[V(-.52,.30,.55),V(-.50,.30,.85)],ptR:[V(.52,.30,.55),V(1.15,1.00,.75)]};
 const ring=(a,b,ra,rb,c,flat=1,cap=true)=>{const st=P.length/3,A=[a[0],a[1]],B=[b[0],b[1]];
  for(let e=0;e<2;e++)for(let i=0;i<seg;i++){const th=i/seg*TAU+PI/4;const out=[];for(let k=0;k<2;k++){const d=B[k].clone().sub(A[k]).normalize(),up=Math.abs(d.y)>.9?V(0,0,-1):V(0,1,0),x=new T.Vector3().crossVectors(d,up).normalize(),y=new T.Vector3().crossVectors(x,d),n=x.multiplyScalar(Math.cos(th)).add(y.multiplyScalar(Math.sin(th)*flat)),r=e?rb:ra;out.push((e?B:A)[k].clone().addScaledVector(n,r),n.clone().normalize())}
   P.push(...out[0].toArray());N.push(...out[1].toArray());Q.push(...out[2].toArray());M.push(...out[3].toArray());C.push(c)}
  for(let i=0;i<seg;i++){const j=(i+1)%seg;IX.push(st+i,st+seg+i,st+j,st+j,st+seg+i,st+seg+j)}
  if(cap)for(let i=1;i<seg-1;i++){IX.push(st+seg,st+seg+i+1,st+seg+i,st,st+i,st+i+1)}};
 const ball=(c,r,col,sx=1,sy=1,sz=1)=>{const g=new T.SphereGeometry(r,seg>6?16:6,seg>6?12:lo?3:5),p=g.attributes.position,n=g.attributes.normal,st=P.length/3;for(let i=0;i<p.count;i++){const q=V(p.getX(i)*sx,p.getY(i)*sy,p.getZ(i)*sz);P.push(...q.clone().add(c[0]).toArray());Q.push(...q.clone().add(c[1]).toArray());N.push(n.getX(i),n.getY(i),n.getZ(i));M.push(n.getX(i),n.getY(i),n.getZ(i));C.push(col)}for(const i of g.index.array)IX.push(st+i)};
 // 色番号 0:上着 1:黒 2:板 3:ゴーグル
 const mid=(a,b,t)=>[a[0].clone().lerp(b[0],t),a[1].clone().lerp(b[1],t)];
 const wa=mid(J.hip,J.che,.28);
 ring(J.hip,wa,.235,.262,0,.84);ring(wa,J.che,.262,.275,0,.80);ring(J.che,J.nek,.275,.13,0,.84);
 ball(J.hd,.158,4,1,1.04,1.1);if(!lo)ball([J.hd[0].clone().add(V(0,.0,-.07)),J.hd[1].clone().add(V(0,0,-.07))],.128,3,1.06,.62,.95);
 for(const q of['L','R']){ring(J['sh'+q],J['el'+q],.135,.120,0);ring(J['el'+q],J['ha'+q],.122,.092,0);ball(J['ha'+q],.078,1);
  ring(J['hi'+q],J['kn'+q],.170,.155,1);ring(J['kn'+q],J['an'+q],.155,.128,1);
  const k=q=='L'?-1:1,a=J['an'+q];ring([a[0].clone().add(V(0,-.05,.10)),a[1].clone().add(V(0,-.05,.10))],[a[0].clone().add(V(0,-.05,-.20)),a[1].clone().add(V(0,-.05,-.20))],.085,.07,1);
  if(!lo)ring(J['ha'+q],J['pt'+q],.013,.010,1,1,false);
  // 板: 反りのある薄い箱
  const L=lo?2:8,w=.062,st=P.length/3;for(let i=0;i<=L;i++){const u=i/L,z=.86-u*1.78,y=.022+(u>.82?Math.pow((u-.82)/.18,2)*.16:0)+(u<.1?Math.pow((.1-u)/.1,2)*.06:0);for(let s=0;s<2;s++)for(const x of[-w,w]){const b=V(a[0].x+x*(u>.93?.5:1),y+s*.022,z);P.push(b.x,b.y,b.z);const an=k*-.40,rx=b.x-a[0].x,rz=b.z;Q.push(a[1].x+rx*Math.cos(an)+rz*Math.sin(an),a[1].y-.14+b.y+rz*-.12,-rx*Math.sin(an)+rz*Math.cos(an));N.push(0,s?1:-1,0);M.push(0,s?1:-1,0);C.push(2)}}
  for(let i=0;i<L;i++){const b=st+i*4,c=b+4;IX.push(b+2,b+3,c+2,c+2,b+3,c+3, b,c,b+1,b+1,c,c+1, b,b+2,c,c,b+2,c+2, b+1,c+1,b+3,b+3,c+1,c+3)}}
 const g=new T.InstancedBufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('pB',new T.Float32BufferAttribute(Q,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('nB',new T.Float32BufferAttribute(M,3));g.setAttribute('col',new T.Float32BufferAttribute(C,1));g.setIndex(IX);return g}
const iA=new T.InstancedBufferAttribute(new Float32Array(MAX*4),4),iB=new T.InstancedBufferAttribute(new Float32Array(MAX*4),4),iC=new T.InstancedBufferAttribute(new Float32Array(MAX*2),2);
for(const a of[iA,iB,iC])a.setUsage(T.DynamicDrawUsage);
const POSE=`attribute vec3 pB,nB;attribute float col;attribute vec4 iA,iB;attribute vec2 iC;
 // iA: x,y,z,空中  iB: 向き,傾き,宙返り,横回り  iC: 色相,生まれてからの秒
 mat3 rx(float a){float c=cos(a),s=sin(a);return mat3(1,0,0,0,c,s,0,-s,c);}mat3 ry(float a){float c=cos(a),s=sin(a);return mat3(c,0,-s,0,1,0,s,0,c);}mat3 rz(float a){float c=cos(a),s=sin(a);return mat3(c,s,0,-s,c,0,0,0,1);}
 mat3 basis(){return ry(iB.x)*rx(-.30*(1.-iA.w*.55))*rz(iB.y);}
 vec3 pose(mat3 b){vec3 p=mix(position,pB,iA.w);vec3 c=vec3(0.,.85,0.);p=rx(iB.z)*rz(iB.w)*(p-c)+c;float g=smoothstep(0.,.22,iC.y);return b*p*mix(.35,1.,g);}`;
const skM=SM(POSE+`uniform float big;varying vec3 w,n;varying float cc;varying vec2 k;void main(){mat3 b=basis();vec3 p=pose(b)*big+iA.xyz;if(iC.y<0.)p=vec3(0.,-9999.,0.);if(big>.5){float z=-(viewMatrix*vec4(iA.xyz,1.)).z;p=mix(iA.xyz,p,smoothstep(3.,6.5,z));}w=p;n=b*rx(iB.z)*rz(iB.w)*mix(normal,nB,iA.w);cc=col;k=iC;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
`varying vec3 w,n;varying float cc;varying vec2 k;void main(){vec3 N=normalize(n),V=w-eye;float d=length(V);V/=d;if(dot(N,V)>0.)N=-N;
 vec3 j=k.x<0.?vec3(.66,.86,.10):pal(k.x)*.92+.06;
 vec3 a=cc<.5?j:cc<1.5?vec3(.045,.05,.065):cc<2.5?mix(vec3(.06),j,.75):cc<3.5?vec3(.12,.10,.16):k.x<0.?vec3(.045,.05,.065):j*1.08+.05;
 float L=max(dot(N,sun),0.);vec3 c=a*(vec3(.42,.52,.68)*(.75+.35*N.y)+vec3(1.25,1.18,1.06)*L)+a*vec3(.95,1.,1.08)*max(-N.y+.25,0.)*.8;
 float f=pow(1.-max(-dot(N,V),0.),2.6),bk=max(dot(V,sun),0.);c+=vec3(1.,.96,.88)*f*(.14+1.5*pow(bk,3.))*(cc>.5&&cc<1.5?.55:.8);
 c+=(cc>2.5&&cc<3.5?1.:.12)*pow(max(dot(reflect(V,N),sun),0.),30.);
 float b=exp(-k.y*3.2);c=mix(c,pal(abs(k.x))*.80+.05,b*.85);
 gl_FragColor=vec4(haze(c,d,V),1.);}`,{u:{big:{value:1}}});
const shM=SM(POSE+`attribute float iAg;void main(){vec3 p=pose(basis())+iA.xyz;float gy=iA.y-iAg;
 float k=(p.y-gy-.33*(p.z-iA.z))/(sun.y-.33*sun.z);vec3 q=p-sun*max(k,0.);q.y+=.05;gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);gl_Position.z-=.0006*gl_Position.w;}`,
`void main(){gl_FragColor=vec4(.38,.54,.80,1.);}`);
const iG=new T.InstancedBufferAttribute(new Float32Array(MAX),1);iG.setUsage(T.DynamicDrawUsage);
const NN=420,geoS=skierGeo(4,true),geoN=skierGeo(6),geoH=skierGeo(12);
for(const[n,a]of[['iA',iA],['iB',iB],['iC',iC],['iAg',iG]])geoS.setAttribute(n,a);
const hA=new T.InstancedBufferAttribute(new Float32Array(4),4),hB=new T.InstancedBufferAttribute(new Float32Array(4),4),hC=new T.InstancedBufferAttribute(new Float32Array(2),2),hG=new T.InstancedBufferAttribute(new Float32Array(1),1);
for(const[n,a]of[['iA',hA],['iB',hB],['iC',hC],['iAg',hG]]){a.setUsage(T.DynamicDrawUsage);geoH.setAttribute(n,a)}geoH.instanceCount=1;
const nA=new T.InstancedBufferAttribute(new Float32Array(NN*4),4),nB=new T.InstancedBufferAttribute(new Float32Array(NN*4),4),nC=new T.InstancedBufferAttribute(new Float32Array(NN*2),2);for(const[n,a]of[['iA',nA],['iB',nB],['iC',nC]]){a.setUsage(T.DynamicDrawUsage);geoN.setAttribute(n,a)}
const mob=new T.Mesh(geoS,skM),mobN=new T.Mesh(geoN,skM),mobS=new T.Mesh(geoS,shM),hero=new T.Mesh(geoH,skM.clone()),heroS=new T.Mesh(geoH,shM);
Object.assign(hero.material.uniforms,U,{big:{value:1}});
for(const m of[mobS,heroS,mob,mobN,hero]){m.frustumCulled=false;scene.add(m)}
mobS.renderOrder=heroS.renderOrder=1;

/* 跡を描く帯 */
const tG=new T.InstancedBufferGeometry();tG.setAttribute('position',new T.Float32BufferAttribute([-1,0,0,1,0,0,1,1,0,-1,1,0],3));tG.setIndex([0,1,2,0,2,3]);tG.setAttribute('iA',iA);const iP=new T.InstancedBufferAttribute(new Float32Array(MAX*3),3);iP.setUsage(T.DynamicDrawUsage);tG.setAttribute('iP',iP);
const tM=new T.ShaderMaterial({uniforms:{off:{value:0}},vertexShader:`attribute vec4 iA;attribute vec3 iP;uniform float off;varying float u;void main(){u=position.x;vec2 a=iP.xy,b=vec2(iA.x,-iA.z);vec2 p=mix(a,b,position.y*1.24-.12)+vec2(position.x*.40,0.);float y=p.y/${TL}.-off;gl_Position=iP.z<.5?vec4(9.):vec4(p.x/${TW/2}.,y*2.-1.,0.,1.);}`,
 fragmentShader:`varying float u;void main(){float a=abs(u),g=smoothstep(.06,.42,a)*(1.-smoothstep(.44,.84,a)),r=smoothstep(.62,.78,a)*smoothstep(1.,.84,a);gl_FragColor=vec4(g*.70,r,0.,1.);}`,transparent:true,depthTest:false,depthWrite:false,blending:T.CustomBlending,blendEquation:T.MaxEquation,blendSrc:T.OneFactor,blendDst:T.OneFactor});
const tMesh=new T.Mesh(tG,tM);tMesh.frustumCulled=false;tScene.add(tMesh);

/* ---------- 粒（雪煙と光のかけら。動きはGPU） ---------- */
const PN=8000,pa=new Float32Array(PN*4),pv=new Float32Array(PN*4),pc=new Float32Array(PN*2);let pi=0,pDirty=[1e9,-1];
const pG=new T.BufferGeometry();pG.setAttribute('position',new T.BufferAttribute(new Float32Array(PN*3),3));const aP=new T.BufferAttribute(pa,4),aV=new T.BufferAttribute(pv,4),aC=new T.BufferAttribute(pc,2);for(const a of[aP,aV,aC])a.setUsage(T.DynamicDrawUsage);pG.setAttribute('a',aP);pG.setAttribute('v',aV);pG.setAttribute('c',aC);
const U2={st:{value:0},pxh:{value:600}};
const pM=SM(`attribute vec4 a,v;attribute vec2 c;uniform float st,pxh;varying float k,hu,se,nf;void main(){float q=st-a.w;k=q/v.w;hu=c.x;se=fract(a.x*7.13+a.z*3.7);vec3 p=a.xyz+v.xyz*(1.-exp(-q*1.5))/1.5+vec3(0.,-(hu<0.?2.6:5.)*q*q*.5,0.);vec4 m=viewMatrix*vec4(p,1.);nf=smoothstep(2.,hu<0.?11.:4.,-m.z);gl_Position=(k<0.||k>1.)?vec4(9.,9.,9.,1.):projectionMatrix*m;gl_PointSize=min(c.y*(hu<0.?(.45+1.5*sqrt(k)):(1.-k))*pxh/max(-m.z,.5),pxh*.5);}`,
`varying float k,hu,se,nf;void main(){vec2 u=gl_PointCoord-.5;float r=length(u);if(hu<0.){float n=vn(u*6.+se*40.);float a=smoothstep(.5,.06,r+(n-.5)*.22)*(1.-k)*(1.-k)*.42*nf;gl_FragColor=vec4(mix(vec3(.80,.89,1.),vec3(1.08,1.06,1.03),clamp(.55-u.y+n*.3,0.,1.)),a);}
 else{float s=max(0.,1.-r*2.);float x=max(smoothstep(.06,0.,abs(u.x))*smoothstep(.5,0.,abs(u.y)),smoothstep(.06,0.,abs(u.y))*smoothstep(.5,0.,abs(u.x)));gl_FragColor=vec4(hu>9.?pal(hu-10.)*1.28+.02:hu>1.5?vec3(1.6,1.10,.34):(pal(hu)*.9+.35)*1.5,(s*s*s+x*.7)*(1.-k*k));}}`,{u:U2,m:{transparent:true,depthWrite:false}});
const pMesh=new T.Points(pG,pM);pMesh.frustumCulled=false;pMesh.renderOrder=5;scene.add(pMesh);
pa.fill(-99);
function puff(x,y,z,vx,vy,vz,life,size,hue=-1){const i=pi;pi=(pi+1)%PN;const q=i*4;pa[q]=x;pa[q+1]=y;pa[q+2]=z;pa[q+3]=G.st;pv[q]=vx;pv[q+1]=vy;pv[q+2]=vz;pv[q+3]=life;pc[i*2]=hue;pc[i*2+1]=size;pDirty[0]=Math.min(pDirty[0],i);pDirty[1]=Math.max(pDirty[1],i)}

function firework(x,y,z,hue,n,sp,size){for(let i=0;i<n;i++){const a=Math.random()*TAU,c=Math.random()*2-1,r=Math.sqrt(1-c*c),v=sp*(i%5?.88+Math.random()*.14:.45);puff(x,y,z,Math.cos(a)*r*v,c*v+2,Math.sin(a)*r*v,1.1+Math.random()*.7,size*(.7+Math.random()*.6),i%5?(hue>1?2:hue+10):2)}}
function newYear(dt){ // 近づくと両側に上がり、くぐると一斉に開く
 if(!NY||G.intro||REDUCED&&!G.nyHit)return;const g=gates[gates.length-1];if(G.fin||G.mode!=='run')return;
 if(G.cs>g.s-92&&!G.nyHit){G.nyC=(G.nyC||0)-dt;if(G.nyC<=0){G.nyC=.13;const q=(G.nyN=(G.nyN||0)+1)%2?1:-1;firework(q*(17+Math.random()*22),ground(0,g.s)+30+Math.random()*24,-(g.s+15+Math.random()*50),Math.random()<.35?2:Math.random(),95,20+Math.random()*11,3.3);ev('fw')}}
 if(!G.nyHit&&G.cs+(G.Rz||0)>=g.s){G.nyHit=1;G.nyT=0;G.nyB=0;ev('ny')}
 if(G.nyHit){G.nyT+=dt;while(G.nyB<12&&G.nyT>G.nyB*.026){const k=G.nyB++,q=k%2?1:-1;firework(q*(17+(k%5)*5),ground(0,g.s)+27+((k*7)%5)*6.5,-(g.s+34+(k%3)*12),k%3?((k*.17)%1):2,120,24+(k%4)*4,3.5);if(k%3===0)ev('fw')}
  if(G.nyT<.9)for(let i=0;i<7;i++)puff((Math.random()*2-1)*23,ground(0,g.s)+27+Math.random()*3,-g.s-1,(Math.random()-.5)*6,-3-Math.random()*6,-G.sp*.75,1.1+Math.random()*.7,.9+Math.random()*.7,Math.random()<.5?2:Math.random())}}

/* ---------- レンズの仕上げ ---------- */
let rtA,rtB=[],rtC=[],VW=0,VH=0;
const qG=new T.PlaneGeometry(2,2),qS=new T.Scene(),qC=new T.Camera(),qM=new T.Mesh(qG);qM.frustumCulled=false;qS.add(qM);
const PV=`varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}`;
const mBr=new T.ShaderMaterial({uniforms:{a:{value:null},px:{value:new T.Vector2()}},vertexShader:PV,fragmentShader:`uniform sampler2D a;uniform vec2 px;varying vec2 u;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(i<2?-1.:1.,mod(float(i),2.)<.5?-1.:1.)*px;vec3 q=min(texture2D(a,u+o).rgb,vec3(14.));float l=max(q.r,max(q.g,q.b));c+=q*smoothstep(1.12,2.2,l);}gl_FragColor=vec4(c*.25,1.);}`,depthTest:false,depthWrite:false});
const mBl=new T.ShaderMaterial({uniforms:{a:{value:null},d:{value:new T.Vector2()}},vertexShader:PV,fragmentShader:`uniform sampler2D a;uniform vec2 d;varying vec2 u;void main(){vec3 c=texture2D(a,u).rgb*.19;c+=(texture2D(a,u+d*1.4).rgb+texture2D(a,u-d*1.4).rgb)*.17;c+=(texture2D(a,u+d*3.3).rgb+texture2D(a,u-d*3.3).rgb)*.13;c+=(texture2D(a,u+d*5.2).rgb+texture2D(a,u-d*5.2).rgb)*.07;c+=(texture2D(a,u+d*7.5).rgb+texture2D(a,u-d*7.5).rgb)*.035;gl_FragColor=vec4(c,1.);}`,depthTest:false,depthWrite:false});
const mFi=new T.ShaderMaterial({uniforms:{a:{value:null},b:{value:null},c:{value:null},s:{value:new T.Vector3()},as:{value:.5},ca:{value:0},rb:{value:0},vg:{value:1},ex:{value:1},wh:{value:0},t:{value:0},fl:{value:1}},vertexShader:PV,fragmentShader:`
uniform sampler2D a,b,c;uniform vec3 s;uniform float as,ca,rb,vg,ex,wh,t,fl;varying vec2 u;
vec3 spec(float h){return clamp(vec3(abs(h*6.-3.)-1.,2.-abs(h*6.-2.),2.-abs(h*6.-4.)),0.,1.);}
float hex(vec2 p,float r){p=abs(p);return max(p.x*.866+p.y*.5,p.y)-r;}
float H(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){vec2 q=u-.5,A=vec2(as,1.);float r2=dot(q*A,q*A);vec2 w=.5+q*(1.-.055*(.33-r2));  // たる型の歪み
 float ed=smoothstep(.10,.42,r2);
 // 縁ほど流れるぼけ＋色ずれ（真ん中はくっきり）
 vec3 o=vec3(0.);float K=ca+.0035*ed,B=rb*ed;
 if(ed*B+K<.0005){o=texture2D(a,w).rgb*6.;}else for(int i=0;i<6;i++){float k=float(i)/5.,m=1.-B*k*.13;vec2 d=(w-.5)*m;o.r+=texture2D(a,.5+d*(1.+K)).r;o.g+=texture2D(a,.5+d).g;o.b+=texture2D(a,.5+d*(1.-K)).b;}o/=6.;
 vec3 b1=texture2D(b,w).rgb,b2=texture2D(c,w).rgb;o+=b1*.20+b2*.26;
 // フレア: 太陽が画面に入った時だけ。人が横切ると陰る
 vec2 S=s.xy;float on=s.z;if(on>.001){vec3 oc=texture2D(c,clamp(S,0.01,.99)).rgb;float v=on*smoothstep(.02,.55,oc.g)*fl;vec2 p=(u-S)*A;float d=length(p);
  o+=vec3(1.,.93,.82)*v*(.055/(d*7.+.16));float an=atan(p.y,p.x);o+=vec3(1.,.95,.88)*v*pow(abs(sin(an*3.+.5)),26.)*.20*exp(-d*4.2);
  o+=vec3(.75,.88,1.)*v*exp(-abs(p.y)*70.)*exp(-abs(p.x)*3.2)*.22;
  vec2 ax=(.5-S)*A;for(int i=0;i<7;i++){float f=float(i),k=i==0?.45:i==1?.72:i==2?1.10:i==3?1.36:i==4?1.62:i==5?1.95:2.25,z=i==0?.022:i==1?.05:i==2?.030:i==3?.085:i==4?.040:i==5?.125:.06;vec2 g=(u-S)*A-ax*k;float h=hex(g,z);float fi=smoothstep(.004,-.006,h),ri=smoothstep(.010,.0,abs(h+.004));vec3 cc=mix(vec3(1.),spec(fract(.08+f*.21)),.62);o+=cc*v*(fi*.055+ri*.055)*(1.-f*.05);}
  float R=length((u-S)*A-ax*2.)/.46;o+=spec(clamp((R-.90)*4.5,0.,.82))*v*.11*smoothstep(.90,.95,R)*smoothstep(1.10,1.03,R);
  o+=vec3(.9,.95,1.)*v*.035;}
 o*=ex*.97;o*=mix(1.,1.-.40*smoothstep(.07,.52,r2),vg);
 o=mix(o,vec3(1.02),wh);
 o=max(o,0.);o=o*(1.+o*.10)/(1.+o*.26)*1.12;o=pow(o,vec3(1.04));o+=(H(u*vec2(811.,977.)+fract(t))-.5)*.018;gl_FragColor=vec4(o,1.);}`,depthTest:false,depthWrite:false});
function resize(){const w=innerWidth,h=innerHeight,ar=w>h?.5625:clamp(w/h,.42,.74),a=$('app');let H=h,Wd=h*ar;if(Wd>w){Wd=w;H=w/ar}a.style.width=Wd+'px';a.style.height=H+'px';
 const pr=window.__pr||Math.min(devicePixelRatio||1,1.75);VW=Math.round(Wd*pr);VH=Math.round(H*pr);R.setPixelRatio(1);R.setSize(VW,VH,false);cam.aspect=Wd/H;
 for(const r of[rtA,...rtB,...rtC])r&&r.dispose();const o={type:T.HalfFloatType,minFilter:T.LinearFilter,magFilter:T.LinearFilter};
 const oA=Object.assign({stencilBuffer:true},o);rtA=GL2?new T.WebGLMultisampleRenderTarget(VW,VH,oA):new T.WebGLRenderTarget(VW,VH,o);if(GL2)rtA.samples=4;const d=(k)=>new T.WebGLRenderTarget(Math.max(2,VW/k|0),Math.max(2,VH/k|0),Object.assign({depthBuffer:false},o));rtB=[d(4),d(4)];rtC=[d(12),d(12)];U2.pxh.value=VH/2/Math.tan(31*PI/180)}
function pass(m,rt){qM.material=m;R.setRenderTarget(rt);R.render(qS,qC)}

/* ---------- 群れ ---------- */
const X=new Float32Array(MAX),S=new Float32Array(MAX),Y=new Float32Array(MAX),VX=new Float32Array(MAX),VY=new Float32Array(MAX),VS=new Float32Array(MAX),ST=new Uint8Array(MAX),AT=new Float32Array(MAX),AL=new Float32Array(MAX),SP=new Float32Array(MAX),RT=new Float32Array(MAX),HU=new Float32Array(MAX),BT=new Float32Array(MAX),GY=new Float32Array(MAX),PX=new Float32Array(MAX*3),YW=new Float32Array(MAX),AW=new Float32Array(MAX);
// ST 0:滑走 1:空中 2:落下
const SLX=new Float32Array(MAX),SLS=new Float32Array(MAX);for(let i=0;i<MAX;i++){const r=Math.sqrt(i),a=i*2.399963;SLX[i]=Math.cos(a)*r;SLS[i]=Math.sin(a)*r}
const path=new Float32Array(4096);
const G={st:0,t:0,n:1,lx:0,tx:0,cs:0,sp:20,mode:'run',peak:1,ts:1,fin:0,ca:0,wh:0,ex:1,bars:0,shake:0,drag:false,clock:0,full:0,lost:0,shown:0,popT:0,auto:0,idle:0,land:0,burst:0,ff:0};
const cs={p:new T.Vector3(0,6,10),q:new T.Vector3(),fov:62,L:0,roll:0};
function spawn(x,s,y,vx,vy,st,src){if(G.n>=MAX)return;const i=G.n++;X[i]=x;S[i]=s;Y[i]=y;VX[i]=vx;VY[i]=vy;VS[i]=VS[src];ST[i]=st;AT[i]=AT[src];AL[i]=AL[src];SP[i]=SP[src]*(Math.random()<.5?-1:1);RT[i]=Math.random();HU[i]=(HU[src]<0?0:HU[src])+.13+Math.random()*.30;HU[i]%=1;BT[i]=0;GY[i]=GY[src];PX[i*3+2]=0;YW[i]=0;AW[i]=AW[src]}
function kill(i){const j=--G.n;if(i!==j){for(const a of[X,S,Y,VX,VY,VS,ST,AT,AL,SP,RT,HU,BT,GY,YW,AW])a[i]=a[j];PX[i*3]=PX[j*3];PX[i*3+1]=PX[j*3+1];PX[i*3+2]=PX[j*3+2]}}
function heir(){ // 先頭が落ちたら、道の上の誰かが引き継ぐ
 for(let k=1;k<G.n;k++)if(ST[k]===0&&Math.abs(X[k])<W(Math.min(S[k],END-1))-.6){for(const a of[X,S,Y,VX,VY,VS,ST,AT,AL,SP,RT,BT,GY,YW,AW]){const t=a[0];a[0]=a[k];a[k]=t}for(let q=0;q<3;q++){const t=PX[q];PX[q]=PX[k*3+q];PX[k*3+q]=t}return true}return false}
function reset(){
 if(G.built!==seedN){G.built=seedN;for(const m of gateMs)scene.remove(m);for(const m of rockMs)scene.remove(m);gateMs.length=rockMs.length=0;for(const g of gates)gateMs.push(g.ny?nyGate(g):gateMesh(g));
 for(const k of rocks){const m=new T.Mesh(rockG,rockM);m.position.set(k.x,ground(k.x,k.s)+k.r*.25,-k.s);m.scale.set(k.r*1.05,k.h,k.r);m.rotation.y=k.s;scene.add(m);rockMs.push(m)}}
 for(const g of gates)g.hit=0;
 Object.assign(G,{t:0,n:1,lx:0,tx:0,cs:4,sp:31,mode:'run',peak:1,ts:1,fin:0,nyHit:0,nyT:0,nyR:0,nyC:0,nyN:0,nyB:0,snap:0,shown:1,ds:0,dl:0,dt:0,ca:0,wh:G.wh,ex:1,bars:0,shake:0,clock:0,full:0,lost:0,land:0,burst:0,ff:0,endN:0,lip:0});
 X[0]=0;S[0]=4;Y[0]=ground(0,4);VX[0]=VY[0]=0;VS[0]=31;ST[0]=0;HU[0]=-1;BT[0]=9;AW[0]=0;PX[2]=0;YW[0]=0;RT[0]=.5;path.fill(0);
 R.setRenderTarget(trk);R.setClearColor(0,0);R.clear();clrTo=-60;
 cs.p.set(0,ground(0,-4)+4.5,8);cs.q.set(0,ground(0,20)+1,-20);cs.L=0;cs.fov=62;
 $('res').classList.remove('on');$('count').style.opacity=1;$('prog').style.opacity=1}
let clrTo=-60;
const GRAV=16;
function flight(i,vy){ // 着地までの時間を先に見積もり、ちょうど回り切る
 let y=Y[i],s=S[i],t=0;const v=VS[i];while(t<9){t+=.06;y+=vy*.06;vy-=(s>=END?GF:GRAV)*.06;s+=v*.06;if(y<Math.max(ground(X[i],s),CTOP))break}return Math.max(t,.5)}
function step(dt){
 G.t+=dt;if(G.mode==='run')G.clock+=dt;
 const w=W(Math.min(G.cs,END-1)),fin=G.fin>0;
 // 速さ: 群れが大きいほど速く。崖の手前でさらに伸ばす
 const top=lerp(34,52,sm(20,760,G.cs))+lerp(0,10,sm(960,END,G.cs));G.sp=damp(G.sp,top,1.2,dt);
 if(!fin)G.cs+=G.sp*dt;else G.cs+=G.sp*dt;
 G.tx=clamp(G.tx,-w-1.5,w+1.5);if(G.cs>END-60)G.tx=damp(G.tx,0,4,dt);
 G.lx=damp(G.lx,G.tx,11,dt);
 const pk=Math.floor(G.cs);for(let k=pk;k>pk-3;k--)path[((k%4096)+4096)%4096]=G.lx;
 const n0=G.n,den=lerp(.95,.50,sm(20,3000,G.n)),area=G.n*den/PI;let Rx=Math.sqrt(area/1.75);Rx=Math.min(Rx,Math.max(1.2,w*.93-.4));const Rz=area/Math.max(Rx,.3),kx=Rx/Math.sqrt(G.n),kz=Rz/Math.sqrt(G.n);G.Rx=Rx;G.Rz=Rz;
 const front=sm(930,END-20,G.cs); // 最後は本人が先頭へ
 for(const g of gates){g.x=g.x0+Math.sin(G.t*1.25+g.p)*g.a;g.hit=Math.max(0,g.hit-dt*2.6)}
 let born=0,bx=0,bs=0,by=0,died=0,landed=0;
 for(let i=0;i<G.n;i++){
  BT[i]+=dt;const ps=S[i];let st=ST[i];if(HU[i]>=0)HU[i]=damp(HU[i],clamp(SLX[i]/Math.sqrt(G.n)*.56+.5,0,1),1.6,dt);
  if(st===2){VY[i]-=GRAV*1.3*dt;Y[i]+=VY[i]*dt;X[i]+=VX[i]*dt;S[i]+=VS[i]*.6*dt;AT[i]+=dt;if(AT[i]>1.9||(i&&Y[i]<cs.p.y-170)){kill(i);i--;died++;if(G.n===0)break}continue}
  const sx=SLX[i]*kx,ss=(i===0?0:SLS[i]*kz)+(i===0?front*(Rz+2.5):0);
  const ds=ps-G.cs,px=ds>=0?G.lx:path[((Math.floor(ps)%4096)+4096)%4096],w2=W(Math.min(ps+14,END-1))-.5,ov=Math.max(0,Math.abs(px)-w2*.86)*2;let fx=px+sx;if(ps<END)fx=clamp(fx,-w2-ov,w2+ov);else fx=px+sx*1.35;
  if(st===0){const a=(fx-X[i])*22-VX[i]*8;VX[i]+=a*dt;const dv=clamp((G.cs+ss-ps)*2.2,-G.sp*.55,G.sp*.5+5);VS[i]=damp(VS[i],G.sp+dv,7,dt)}
  else{VX[i]+=((fx-X[i])*9-VX[i]*3.6)*dt}
  X[i]+=VX[i]*dt;S[i]+=VS[i]*dt;const s=S[i],x=X[i];
  YW[i]=damp(YW[i],clamp(-VX[i]/Math.max(VS[i],6),-1,1),9,dt);
  // 門: くぐった本人がその場で分かれる
  for(const g of gates)if(ps<g.s&&s>=g.s&&Math.abs(x-g.x)<g.w/2){g.hit=Math.min(1,g.hit+.35);for(let k=1;k<g.m;k++){if(G.n>=MAX){if(!G.full)G.full=G.clock;break}spawn(x+(Math.random()-.5)*.8,Math.max(g.s+.01,s-Math.random()*.4),Y[i],VX[i]+(Math.random()-.5)*9,VY[i]+(st?Math.random()*2:0),st,i);born++}bx=x;bs=s;by=Y[i];if(born<5||(born<500&&Math.random()<.012))for(let k=0;k<3;k++)puff(x,Y[i]+1,-s,(Math.random()-.5)*9,2+Math.random()*6,-VS[i]*.8+(Math.random()-.5)*6,.45+Math.random()*.5,Math.min(.95,.5+g.h*.03),Math.random()*.84)}
  if(st===0){
   for(const k of kicks)if(ps<k.s&&s>=k.s){ST[i]=st=1;VY[i]=k.v*(.92+RT[i]*.18);AT[i]=0;AL[i]=flight(i,VY[i]);SP[i]=(RT[i]<.5?-1:1)*k.n*(RT[i]*7%1<.5?1:2);if(i===0||Math.random()<.05)G.air=1}
   if(st===0&&ps<END&&s>=END){ST[i]=st=1;VY[i]=(i===0?20:17.5+RT[i]*3.6);AT[i]=0;AL[i]=flight(i,VY[i]);SP[i]=(RT[i]<.5?-1:1)*(1+Math.floor(RT[i]*13%3));if(i===0&&!G.fin){G.fin=1e-4;G.endN=G.n;G.hy0=Y[0]+.9;G.cr=0;G.cs0=G.cs;G.ft=AL[0];ev('lip')}}
   if(st===0){const wi=W(s);if(s<END&&Math.abs(x)>wi+.5){ST[i]=2;AT[i]=0;VY[i]=1;VX[i]=Math.sign(x)*(4+Math.random()*4);G.lost++;G.dl=(G.dl||0)+1;if(i===0&&G.n>1)heir();continue}
    const g=ground(x,s);Y[i]=g;GY[i]=0;
    for(const k of rocks){const a=x-k.x,b=s-k.s;if(b>-k.r*1.6&&b<k.r&&Math.abs(a)<k.r*1.25){const d=Math.hypot(a,b);if(d<k.r*.66){if(G.n>1){if(Math.random()<.35||G.n<30)for(let q=0;q<4;q++)puff(x,g+.8,-s,(Math.random()-.5)*8,2+Math.random()*5,-VS[i]*.3,.5,.45,Math.random());if(i===0&&heir()){ST[0]=ST[0]}else{kill(i);i--}died++;G.lost++;G.dl=(G.dl||0)+1}break}VX[i]+=Math.sign(a||1)*95*dt}}}
  }
  if(st===1){AT[i]+=dt;VY[i]-=(s>=END?GF:GRAV)*dt;Y[i]+=VY[i]*dt;if(s>END){GY[i]=0;if(Y[i]<CTOP){if(i===0){if(!G.land){G.land=1e-4;ev('land')}}else{if(Math.random()<.25)puff(x,CTOP+2,-s,(Math.random()-.5)*6,5+Math.random()*9,-12,1.1+Math.random(),4+Math.random()*6);kill(i);i--}continue}}const g=ground(x,s);if(s<=END)GY[i]=Math.max(0,Y[i]-g);
   if(Y[i]<=g&&AT[i]>.15){Y[i]=g;ST[i]=0;GY[i]=0;landed++;if(landed<26)for(let k=0;k<(i===0?10:2);k++){const q=Math.random()<.5?-1:1;puff(x+q*.5,g+.1,-s,q*(2+Math.random()*6),1+Math.random()*4,-VS[i]*(.4+Math.random()*.4),.6+Math.random()*.7,.9+Math.random()*(s>END?4:1.1))}
    if(i===0)ev('touch')}}
  AW[i]=damp(AW[i],st===1?1:0,8,dt);
 }
 if(G.n<=0){G.n=0;if(G.mode==='run')finish(true)}
 G.born=(G.born||0)+born;if(born){const k=Math.min(1,.25+Math.log2(born+1)*.14);G.ca=Math.min(.019,G.ca+.009*k);ev('gate',born);G.popT=1}
 if(died)ev('lost',died);if(landed>3&&!G.land)G.shake=Math.min(1,G.shake+landed*.004);
 G.peak=Math.max(G.peak,G.n);
 // 雪煙: 手前の人だけ
 const m=Math.min(G.n,8);for(let q=0;q<m;q++){const i=q===0?0:Math.random()*G.n|0;if(ST[i])continue;const c=Math.abs(VX[i])*.12+.25;if(Math.random()<.35+c)puff(X[i]-Math.sign(VX[i]||1)*.3,Y[i]+.1,-S[i]+.5,-VX[i]*.5+(Math.random()-.5)*2,.8+Math.random()*(1.6+c*2),-VS[i]*.45,.5+Math.random()*.6,.45+Math.random()*(.5+c))}
 if(G.fin){G.fin+=dt;if(!G.land&&G.fin>G.ft*.475){G.land=1e-4;ev('land')}}
 if(G.land){G.land+=dt}
}

/* ---------- 時間の進み方 ---------- */
function timeScale(){
 if(G.nyHit&&!G.fin&&!REDUCED){const k=sm(0,.12,G.nyR||0)*(1-sm(1.25,1.75,G.nyR||0));if(k>0)return 1-.66*k}
 if(!G.fin||G.land)return G.land?1:1;const u=G.fin/Math.max(G.ft,1);
 // 踏み切り直後は伸びやかに、頂点だけ深いスロー、落ちる前に戻す
 return lerp(1,REDUCED?.6:.36,sm(.13,.22,u)*(1-sm(.33,.46,u)))}

/* ---------- カメラ ---------- */
const _v=new T.Vector3(),_u=new T.Vector3(),_w=new T.Vector3();
function camera(dt){
 let ay=0,an=0,ax=0;for(let i=0,q=Math.max(1,G.n>>6);i<G.n;i+=q)if(ST[i]<2){ay+=GY[i];ax+=X[i]-G.lx;an++}cs.ay=damp(cs.ay||0,an?ay/an:0,5,dt);cs.ax=damp(cs.ax||0,an?ax/an:0,4,dt);const n=Math.max(1,G.n),Rz=G.Rz||1,Rx=G.Rx||1,z=Math.pow(Math.max(Rz,Rx*1.2),.92);
 cs.L=damp(cs.L,z,1.6,dt);const L=cs.L,gy=ground(G.lx*.5,Math.min(G.cs,END-2));
 // 走行: 群れの後ろ上。増えるほど引く
 _v.set(G.lx*.62,gy+3.1+L*.66+cs.ay*.80,-(G.cs-L*1.14-7.4));const gb=ground(_v.x,-_v.z)+1.6;if(_v.y<gb)_v.y=gb;
 const ah=16+L*.9;_u.set(G.lx*.72+(cs.ax||0)*.5,lerp(gy-.33*ah*.62+1.4,gy+cs.ay*1.25,clamp(cs.ay/6,0,.85)),-(G.cs+ah));let fov=62+6*sm(20,48,G.sp);
 if(G.fin){const u=clamp(G.fin/Math.max(G.ft,1),0,1),hx=X[0],hy=Y[0]+.9,hz=-S[0];
  // 崖: 本人を真ん中に置いたまま、斜め後ろ下 → 横 → 正面から群れと山を見返す
  // ①群れの外側を回り込む ②踏み切りの真下から、太陽に向かって頭上を飛ぶ群れを見上げる ③浮き上がって、雲海へ落ちる群れを追う
  const rz=G.Rz||1,ly=G.hy0,b=sm(0,.24,u),q0=(1-b)*(1-b),q1=2*b*(1-b),q2=b*b;if(!G.cr){G.cr=1;cs.p0=cs.p.clone()}const P0=cs.p0,z0=-END;
  _v.set(P0.x*q0-(34+rz*.3)*q1-9*q2,P0.y*q0+(ly+7)*q1+(ly-15)*q2,(P0.z-(G.cs-G.cs0)*.55)*q0+(z0+6)*q1+(z0-13)*q2);
  const c=sm(.27,.60,u);_w.set(hx*.5-3,hy+13+rz*.62,hz+20+rz*1.62);_v.lerp(_w,c);
  const lk=sm(0,.18,u);_u.set(hx*.6+2*(1-c),lerp(hy+2,hy-2-rz*.10,c),hz+lerp(rz*.5,-4,lk));fov=lerp(68,lerp(72,60,c),sm(0,.2,u));
  if(G.land)_v.copy(cs.p).y-=dt*30;
 }
 const k=G.fin?1-Math.exp(-dt*lerp(9,40,sm(0,.35,G.fin))):1-Math.exp(-dt*9);
 cs.p.lerp(_v,k);cs.q.lerp(_u,G.fin?1-Math.exp(-dt*lerp(7,40,sm(0,.5,G.fin))):1-Math.exp(-dt*9));cs.fov=damp(cs.fov,fov,5,dt);
 cam.position.copy(cs.p);G.shake=Math.max(0,G.shake-dt*2.4);if(!REDUCED){const q=G.shake*G.shake*.5+sm(30,50,G.sp)*.018*(1+L*.05);cam.position.x+=Math.sin(G.st*53)*q;cam.position.y+=Math.sin(G.st*67+1)*q}
 cam.up.set(0,1,0);cam.lookAt(cs.q);cs.roll=damp(cs.roll,clamp((G.tx-G.lx)*-.012,-.06,.06),5,dt);if(!G.fin)cam.rotateZ(cs.roll);
 cam.fov=cs.fov;cam.updateProjectionMatrix();cam.updateMatrixWorld();U.eye.value.copy(cam.position);sky.position.copy(cam.position)}

/* ---------- 描く ---------- */
function draw(dt){
 const n=G.n,a=iA.array,b=iB.array,c=iC.array,g=iG.array;
 for(let i=0,q=0;i<n;i++,q+=4){const e=AW[i];a[q]=X[i];a[q+1]=Y[i];a[q+2]=-S[i];a[q+3]=e;let f=0,r=0;if(ST[i]===1){const p=clamp(AT[i]/AL[i]/.93,0,1),z=p*.55+.45*p*p*(3-2*p);if(RT[i]<.42)f=TAU*SP[i]*z;else r=TAU*SP[i]*z}else if(ST[i]===2){f=AT[i]*5*(RT[i]-.5)*2;r=AT[i]*4}
  b[q]=YW[i]*.9;b[q+1]=clamp(VX[i]*-.045,-.7,.7)*(1-e);b[q+2]=f;b[q+3]=r;c[i*2]=HU[i];c[i*2+1]=BT[i];g[i]=ST[i]===2?-999:GY[i]}
 for(const[t,k]of[[iA,4],[iB,4],[iC,2],[iG,1]]){t.updateRange.offset=0;t.updateRange.count=Math.max(1,n)*k;t.needsUpdate=true}
 // 近くの人だけ細かい形に
 let nn=0;{const cx=cam.position.x,cy=cam.position.y,cz=cam.position.z,lim=G.fin?34:26,l2=lim*lim;for(let i=1;i<n&&nn<NN;i++){const q=i*4,dx=a[q]-cx,dy=a[q+1]-cy,dz=a[q+2]-cz;if(dx*dx+dy*dy+dz*dz<l2){nA.array.set(a.subarray(q,q+4),nn*4);nB.array.set(b.subarray(q,q+4),nn*4);nC.array[nn*2]=c[i*2];nC.array[nn*2+1]=c[i*2+1];c[i*2+1]=-1;nn++}}nA.needsUpdate=nB.needsUpdate=nC.needsUpdate=true;geoN.instanceCount=nn;mobN.visible=nn>0}
 skM.uniforms.big.value=G.fin?1+.55*sm(0,.2,G.fin/(G.ft||1)):1;
 // 本人は細かい方の形で描き、群れからは外す
 const isH=n>0&&HU[0]<0;if(isH){hA.array.set(a.subarray(0,4));hB.array.set(b.subarray(0,4));hC.array.set(c.subarray(0,2));hG.array[0]=g[0];hA.needsUpdate=hB.needsUpdate=hC.needsUpdate=hG.needsUpdate=true;a[1]=-9999}
 hero.visible=heroS.visible=isH;geoS.instanceCount=n;mob.visible=mobS.visible=n>(isH?1:0);
 if(G.fin)heroS.visible=mobS.visible=false;
 // 跡
 const pr=iP.array;for(let i=0;i<n;i++){pr[i*3]=PX[i*3];pr[i*3+1]=PX[i*3+1];pr[i*3+2]=PX[i*3+2]&&ST[i]===0&&Math.abs(S[i]-PX[i*3+1])<6?1:0;PX[i*3]=X[i];PX[i*3+1]=S[i];PX[i*3+2]=ST[i]===0?1:0}
 iP.updateRange.count=n*3;iP.needsUpdate=true;tG.instanceCount=n;
 const ac=R.autoClear;R.setRenderTarget(trk);
 const to=Math.min(G.cs+(G.Rz||0)+70,G.cs+150);if(to>clrTo){tMesh.visible=false;tScene.add(clr);let x0=clrTo,h=to-clrTo;clr.material.uniforms.a.value=((x0%TL)+TL)%TL/TL;clr.material.uniforms.h.value=h/TL;R.render(tScene,tCam);if(((x0%TL)+TL)%TL/TL+h/TL>1){clr.material.uniforms.a.value-=1;R.render(tScene,tCam)}tScene.remove(clr);tMesh.visible=true;clrTo=to}
 if(G.cs<END+10){const o=Math.floor((G.cs-(G.Rz||0)-20)/TL);for(let k=0;k<2;k++){tM.uniforms.off.value=o+k;R.render(tScene,tCam)}}
 for(let i=0;i<rocks.length;i++)rockMs[i].visible=rocks[i].s>G.cs-(G.Rz||0)-3;let nx=1e9;for(const g of gates)if(g.s>G.cs-2)nx=Math.min(nx,g.s);for(const m of gateMs){const q=m.userData,gg=q.g,v=gg.s>G.cs-130&&gg.s<G.cs+420;m.visible=v;if(v){const y=ground(clamp(gg.x,-W(gg.s),W(gg.s)),gg.s);m.position.set(gg.x,y-.3,-gg.s);q.u.hit.value=gg.hit;if(q.u.fd)q.u.fd.value=sm(14,48,gg.s+cam.position.z);q.u.nr.value=damp(q.u.nr.value,gg.s<=nx+1?1:0,8,dt)}}
 updateChunks(G.cs);
 if(pDirty[1]>=0){for(const t of[aP,aV,aC]){const k=t.itemSize;t.updateRange.offset=pDirty[0]*k;t.updateRange.count=(pDirty[1]-pDirty[0]+1)*k;t.needsUpdate=true}pDirty=[1e9,-1]}
 U.t.value=G.st;U2.st.value=G.st;
 R.setRenderTarget(rtA);R.setClearColor(0xcfe2f5,1);R.clear();R.render(scene,cam);
 mBr.uniforms.a.value=rtA.texture;mBr.uniforms.px.value.set(1/VW,1/VH);pass(mBr,rtB[0]);
 for(let i=0;i<2;i++){mBl.uniforms.a.value=rtB[0].texture;mBl.uniforms.d.value.set(1/rtB[0].width,0);pass(mBl,rtB[1]);mBl.uniforms.a.value=rtB[1].texture;mBl.uniforms.d.value.set(0,1/rtB[0].height);pass(mBl,rtB[0])}
 mBl.uniforms.a.value=rtB[0].texture;mBl.uniforms.d.value.set(1/rtC[0].width,0);pass(mBl,rtC[1]);mBl.uniforms.a.value=rtC[1].texture;mBl.uniforms.d.value.set(0,1/rtC[0].height);pass(mBl,rtC[0]);
 const u=mFi.uniforms;_v.copy(SUN).multiplyScalar(1000).add(cam.position).project(cam);const fr=_w.set(0,0,-1).applyQuaternion(cam.quaternion).dot(SUN)>0,sx=_v.x*.5+.5,sy=_v.y*.5+.5,ins=fr?sm(-.10,.03,Math.min(sx,1-sx))*sm(-.08,.03,Math.min(sy,1-sy)):0;
 u.s.value.set(sx,sy,ins);u.a.value=rtA.texture;u.b.value=rtB[0].texture;u.c.value=rtC[0].texture;u.as.value=cam.aspect;u.t.value=G.st;
 G.ca=damp(G.ca,0,4.5,dt);G.ex=damp(G.ex,1-.10*ins,2,dt);u.ca.value=REDUCED?0:G.ca;u.rb.value=REDUCED?0:G.fin?.9*(1-sm(.1,.3,G.fin/(G.ft||1))*.75):sm(18,50,G.sp)*1.15;u.ex.value=G.ex;u.wh.value=G.wh;
 pass(mFi,null)}

/* ---------- 画面の文字 ---------- */
let lastN=-1,best=0;try{best=+localStorage.getItem('dopa-best')||0}catch(e){}
function hud(dt){
 G.shown=Math.abs(G.n-G.shown)<1.5?G.n:lerp(G.shown,G.n,1-Math.exp(-dt*16));const v=Math.round(G.shown);
 if(v!==lastN){$('count').innerHTML=numSVG(fmt(v)+'人','#0a1c33');lastN=v}
 if(G.dl){G.ds=(G.ds||0)+G.dl;G.dl=0;G.dt=1;$('pop').textContent='−'+fmt(G.ds)}if(G.dt>0){G.dt-=dt*1.5;if(G.dt<=0)G.ds=0}$('pop').style.opacity=clamp((G.dt||0)*2.5,0,1);
 G.popT=Math.max(0,G.popT-dt*4);$('count').style.transform=`scale(${(1+.16*G.popT*G.popT).toFixed(3)})`;
 $('prog').firstChild.style.transform=`scaleX(${clamp(G.cs/END,0,1)})`;
 const tb=G.fin&&!G.land?sm(.0,.22,G.fin/(G.ft||1)):0;G.bars=damp(G.bars,tb,7,dt);$('b1').style.height=$('b2').style.height=(G.bars*9).toFixed(2)+'cqh';
 if(G.fin&&G.mode==='run'){const u=G.fin/G.ft;$('count').style.opacity=u<.14?1-sm(.03,.12,u):sm(.16,.24,u);$('count').classList.toggle('low',u>.14);$('prog').style.opacity=0}else $('count').classList.remove('low');{const g=gates[gates.length-1];$('count').classList.toggle('ny',!!g.ny&&!G.fin&&G.cs>g.s-80&&g.s+cam.position.z>34)}if(G.intro)$('count').style.opacity=0}
const RK=[[10000,'山が満員です'],[6000,'もはや地形'],[3000,'ほぼ雪崩'],[1200,'町がひとつ滑ってる'],[500,'全校集会'],[150,'修学旅行'],[40,'クラス全員'],[10,'仲良しグループ'],[2,'ぼっち回避'],[1,'ひとり旅'],[0,'全員、雲の下へ']];
function finish(dead){
 if(G.mode!=='run')return;G.mode='res';const n=dead?0:G.endN;const rk=RK.find(r=>n>=r[0])[1],nb=n>best;if(nb){best=n;try{localStorage.setItem('dopa-best',n)}catch(e){}}
 $('lead').textContent=dead?'崖に着く前に':'1人で滑り出して';$('big').innerHTML=numSVG(fmt(n)+'人');$('rank').textContent=dead?'':'で崖を飛んだ。';const ob=document.createElement('b');ob.textContent=rk;$('rank').append(ob);
 $('sub').textContent=(nb&&n>1?'自己ベスト更新':'自己ベスト '+fmt(best)+'人')+(G.full?`　満員まで ${G.full.toFixed(1)}秒`:'')+`　${now.getMonth()+1}/${now.getDate()}の山は全員おなじコース`;
 const url=/^https?:/.test(location.href)&&!/claude/.test(location.host)?'\n'+location.origin+location.pathname:'';
 const tx=(dead?`1人で滑り出して、全員雲の下に消えた。`:`1人で滑り出して、${fmt(n)}人で崖を飛んだ。\n「${rk}」`)+`\n#ドパスキージャンプ`+url;
 $('post').href='https://x.com/intent/post?text='+encodeURIComponent(tx);$('copy').dataset.t=tx;$('copy').textContent='結果をコピー';$('count').style.opacity=0;$('res').classList.toggle('dead',!!dead||!G.snap);$('res').classList.add('on');G.cardB=null;if(G.snap&&!dead)setTimeout(()=>{try{card(n,rk).toBlob(b=>G.cardB=b)}catch(e){}},500)}
$('copy').onclick=async e=>{e.stopPropagation();try{await navigator.clipboard.writeText($('copy').dataset.t);$('copy').textContent='コピーした'}catch(x){$('copy').textContent='コピーできません'}};
function again(){audio();reset();$('title').classList.add('off')}
$('again').onclick=again;

/* 決定的瞬間の写真。結果画面の背景と、共有する画像に使う */
const pic=$('pic'),pc2=pic.getContext('2d');
function snap(){pic.width=VW;pic.height=VH;try{pc2.drawImage($('gl'),0,0)}catch(e){}}
function card(n,rk){const W_=1080,H_=1920,c=document.createElement('canvas');c.width=W_;c.height=H_;const x=c.getContext('2d');x.fillStyle='#e9f0f8';x.fillRect(0,0,W_,H_);const k=Math.max(W_/pic.width,H_/pic.height);x.drawImage(pic,(W_-pic.width*k)/2,0,pic.width*k,pic.height*k);
 const g=x.createLinearGradient(0,980,0,1420);g.addColorStop(0,'rgba(240,245,251,0)');g.addColorStop(1,'rgba(240,245,251,1)');x.fillStyle=g;x.fillRect(0,980,W_,H_-980);
 x.fillStyle=x.strokeStyle='#0a1c33';x.font='800 50px "Hiragino Sans","Noto Sans JP",sans-serif';x.fillText('1人で滑り出して',80,1330);
 let w=0;const t=fmt(n)+'人';for(const q of t)w+=(GW[q]||60)+12;const z=Math.min(2.7,920/w);x.save();x.translate(80,1380);x.scale(z,z);x.lineWidth=19;x.lineJoin='miter';for(const q of t){x.stroke(new Path2D(GL[q]));x.translate((GW[q]||60)+12,0)}x.restore();
 x.font='900 62px "Hiragino Sans","Noto Sans JP",sans-serif';x.font='900 50px "Hiragino Sans","Noto Sans JP",sans-serif';x.fillText('で崖を飛んだ。',80,1400+100*z+62);x.font='900 92px "Hiragino Sans","Noto Sans JP",sans-serif';x.fillText(rk,76,1400+100*z+168);x.font='900 44px "Hiragino Sans","Noto Sans JP",sans-serif';x.fillText('ドパスキージャンプ',80,1850);return c}
$('post').onclick=async e=>{ // 画像を渡せる端末では、画像ごと共有する
 if(!G.snap||!navigator.canShare||!G.cardB)return;const f=new File([G.cardB],'dopa.png',{type:'image/png'});if(!navigator.canShare({files:[f]}))return;e.preventDefault();try{await navigator.share({files:[f],text:$('copy').dataset.t})}catch(x){if(x.name!=='AbortError')location.href=$('post').href}};

/* ---------- 音（全部その場で合成） ---------- */
let AC,au={},muted=false;
function audio(){if(AC){AC.resume&&AC.resume();return}const C=window.AudioContext||window.webkitAudioContext;if(!C)return;try{AC=new C()}catch(e){return}
 const m=au.m=AC.createGain();m.gain.value=vol*vol*LOUD;const cp=AC.createDynamicsCompressor();cp.threshold.value=-16;cp.knee.value=14;cp.ratio.value=5;cp.attack.value=.004;cp.release.value=.18;const sh=AC.createWaveShaper(),cv_=new Float32Array(1025);for(let i=0;i<1025;i++)cv_[i]=Math.tanh((i/512-1)*1.25)*.86;sh.curve=cv_;m.connect(cp);cp.connect(sh);sh.connect(AC.destination);au.out=sh;
 const nb=AC.createBuffer(1,AC.sampleRate*3,AC.sampleRate),d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;au.nb=nb;
 const loop=(type,f,q)=>{const s=AC.createBufferSource();s.buffer=nb;s.loop=true;const b=AC.createBiquadFilter();b.type=type;b.frequency.value=f;b.Q.value=q;const g=AC.createGain();g.gain.value=0;s.connect(b);b.connect(g);g.connect(m);s.start(0,Math.random()*2);return{b,g}};
 au.wind=loop('bandpass',700,.6);au.snow=loop('bandpass',2600,.5);au.crowd=loop('bandpass',260,.6);
 // 残響: 山の空気
 const ir=AC.createBuffer(2,AC.sampleRate*2.2,AC.sampleRate);for(let c=0;c<2;c++){const e=ir.getChannelData(c);for(let i=0;i<e.length;i++)e[i]=(Math.random()*2-1)*Math.pow(1-i/e.length,3.2)}const cv=AC.createConvolver();cv.buffer=ir;const cg=AC.createGain();cg.gain.value=.5;cv.connect(cg);cg.connect(m);au.rv=cv}
// 氷が鳴る音: 人数が増えるほど高く、和音が厚く
let lastG=0;const SC=[0,2,4,7,9];
function ice(k,v){const t=AC.currentTime,o=Math.floor(k/5),f=196*Math.pow(2,o+SC[k%5]/12);for(const[r,a,l]of[[1,1,.9],[2.76,.32,.45],[5.4,.14,.22]]){const s=AC.createOscillator(),g=AC.createGain();s.frequency.value=f*r;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.11*a*v,t+.006);g.gain.exponentialRampToValueAtTime(.0002,t+l);s.connect(g);g.connect(au.m);g.connect(au.rv);s.start(t);s.stop(t+l+.05)}}
function boom(f0,f1,l,v){const t=AC.currentTime,s=AC.createOscillator(),g=AC.createGain();s.frequency.setValueAtTime(f0,t);s.frequency.exponentialRampToValueAtTime(f1,t+l*.7);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+l);s.connect(g);g.connect(au.m);s.start(t);s.stop(t+l);const o=AC.createOscillator(),q=AC.createGain();o.type='triangle';o.frequency.setValueAtTime(f0*2.6,t);o.frequency.exponentialRampToValueAtTime(f1*2.6,t+l*.5);q.gain.setValueAtTime(v*.45,t);q.gain.exponentialRampToValueAtTime(.001,t+l*.55);o.connect(q);q.connect(au.m);o.start(t);o.stop(t+l)}
function rush(f,l,v){const t=AC.currentTime,s=AC.createBufferSource(),b=AC.createBiquadFilter(),g=AC.createGain();s.buffer=au.nb;b.type='lowpass';b.frequency.setValueAtTime(f,t);b.frequency.exponentialRampToValueAtTime(180,t+l);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+l);s.connect(b);b.connect(g);g.connect(au.m);g.connect(au.rv);s.start(t);s.stop(t+l)}
const LOG=[];function ev(k,n){if(window.__manual)LOG.push([window.__vt||0,k,n||0,G.n]);
 if(G.intro)return;
 if(k==='gate'&&navigator.vibrate&&G.drag)try{navigator.vibrate(8)}catch(e){}
 if(k==='land'){G.shake=1.6;G.burst=1}
 if(!AC||AC.state!=='running')return;const t=AC.currentTime;
 if(k==='gate'&&t-lastG>.055){lastG=t;const b=Math.min(14,Math.floor(Math.log2(G.n+1)*1.05));ice(b,clamp(.45+Math.log2(n+1)*.09,.4,1))}
 if(k==='touch'){boom(90,40,.35,.5);rush(3000,.5,.3)}
 if(k==='lip')boom(70,32,1.2,.55);
 if(k==='land'){boom(80,24,2.2,.95);rush(5200,3.2,.8)}
 if(k==='fw'){boom(150,52,.34,.20);rush(5200,.75,.16)}
 if(k==='ny'){boom(95,34,1.5,.6);rush(6500,2.2,.5);[0,2,4,5,7,9,10,12,14].forEach((q,i)=>setTimeout(()=>{if(AC&&AC.state==='running')ice(q,.95)},i*62))}
 if(k==='lost'&&n>2)rush(900,.4,.12)}
function mix(){if(!AC)return;const t=AC.currentTime,s=(p,v,k=.08)=>p.setTargetAtTime(v,t,k),air=G.fin&&!G.land,pre=sm(END-26,END-4,G.cs)*(G.fin?0:1); // 飛ぶ直前、いったん音が引く
 const u=air?G.fin/(G.ft||1):0,sl=air?sm(.08,.2,u)*(1-sm(.5,.72,u)):0;
 s(au.wind.g.gain,G.mode==='res'&&!G.land?.05:air?.34+.2*sl:(.06+.10*sm(18,50,G.sp))*(1-pre*.85));s(au.wind.b.frequency,air?lerp(1500,520,sl):560+G.sp*14);
 const sk=ST[0]===0&&G.mode==='run'?1:0;s(au.snow.g.gain,sk*(.05+Math.min(.10,Math.abs(VX[0])*.011)+.02*Math.log10(G.n+1))*(1-pre*.9));s(au.crowd.g.gain,sk*Math.min(.55,.13*Math.log10(G.n+1))*(1-pre))}
let vol=.8,volT=0;try{const v=localStorage.getItem('dopa-vol');if(v!==null)vol=clamp(+v,0,1)}catch(e){}
const LOUD=5.2;function setVol(v,save){vol=v;muted=v<=0;$('mute').classList.toggle('m',muted);if(au.m)au.m.gain.value=v*v*LOUD;$('vol').value=Math.round(v*100);if(save)try{localStorage.setItem('dopa-vol',v)}catch(e){}}
const volShow=on=>{clearTimeout(volT);$('volw').classList.toggle('on',on);if(on)volT=setTimeout(()=>volShow(false),3500)};
$('mute').onclick=e=>{e.stopPropagation();audio();volShow(!$('volw').classList.contains('on'))};
$('vol').oninput=()=>{audio();setVol($('vol').value/100,true);volShow(true)};setVol(vol);

/* ---------- 入力（なぞった分だけ動く） ---------- */
let px=0,pid=-1;const app=$('app');
app.addEventListener('pointerdown',e=>{if(e.target.closest('button,a,input,#volw'))return;volShow(false);if(G.intro){audio();endIntro();return}audio();if(G.drag)return;G.drag=true;pid=e.pointerId;px=e.clientX;$('title').classList.add('off')});
addEventListener('pointermove',e=>{if(!G.drag||e.pointerId!==pid)return;const w=W(Math.min(G.cs,END));G.tx+=(e.clientX-px)/app.clientWidth*(w*2.3+3);px=e.clientX});
for(const k of['pointerup','pointercancel'])addEventListener(k,e=>{if(e.pointerId===pid)G.drag=false;if(AC&&AC.state!=='running')AC.resume()});addEventListener('touchend',()=>{if(AC&&AC.state!=='running')AC.resume()},{passive:true});
const keys={};addEventListener('keydown',e=>{keys[e.key]=1;if(/Arrow|^[ad]$/.test(e.key)){audio();$('title').classList.add('off')}if((e.key==='Enter'||e.key===' ')&&G.mode==='res'&&document.activeElement===document.body)again()});addEventListener('keyup',e=>keys[e.key]=0);
document.addEventListener('touchmove',e=>{if(!e.target.closest('#volw'))e.preventDefault()},{passive:false});
document.addEventListener('visibilitychange',()=>{if(AC)document.hidden?AC.suspend():AC.resume()});

/* ---------- 1コマ ---------- */
function frame(dt){
 const k=(keys.ArrowRight||keys.d?1:0)-(keys.ArrowLeft||keys.a?1:0);if(k)G.tx+=k*(W(Math.min(G.cs,END))*1.7+4)*dt;
 if(window.__bot)window.__bot(G,gates,rocks,W,X,S);
 if(G.intro&&G.fin>G.ft*.30){G.wh=Math.min(1,G.wh+dt*5);if(G.wh>=1)endIntro()}
 if(G.nyHit)G.nyR=(G.nyR||0)+dt;const ts=timeScale(),q=dt*ts;G.ts=ts;const m=Math.max(1,Math.ceil(q/.0168));for(let i=0;i<m;i++){G.st+=q/m;if(G.n>0)step(q/m);newYear(q/m)}
 if(G.land){G.wh=sm(.0,.42,G.land);if(G.land>.55&&G.mode==='run')finish(false)}
 else if(!(G.intro&&G.fin>G.ft*.30))G.wh=damp(G.wh,G.mode==='res'?.72:0,5,dt);
 if(!G.intro&&G.cs>75&&G.mode==='run')$('title').classList.add('off');
 camera(dt);G.rest=G.mode==='res'?(G.rest||0)+dt:0;if(!window.__nodraw&&(G.rest<1.2||!G.snap)){draw(dt);if(G.fin&&!G.intro&&!G.snap&&G.fin>G.ft*.265){G.snap=1;snap()}}hud(dt);mix()}
function startIntro(){const N=4200;G.intro=1;G.n=N;const area=N*.5/PI,Rx=21,Rz=area/Rx;G.cs=END-Rz-3;G.sp=56;G.lx=G.tx=0;G.Rx=Rx;G.Rz=Rz;path.fill(0);
 for(let i=0;i<N;i++){const k=1/Math.sqrt(N);X[i]=SLX[i]*k*Rx;S[i]=G.cs+(i?SLS[i]*k*Rz:Rz+2.5);Y[i]=ground(X[i],Math.min(S[i],END-.1));VX[i]=VY[i]=0;VS[i]=56;ST[i]=0;AT[i]=0;AW[i]=0;YW[i]=0;GY[i]=0;RT[i]=Math.random();HU[i]=i?clamp(SLX[i]*k*.56+.5,0,1):-1;BT[i]=9;PX[i*3+2]=0}
 clrTo=G.cs-110;cs.L=30;cs.p.set(0,ground(0,G.cs-44)+24,-(G.cs-44));cs.q.set(0,ground(0,END-1),-END);for(const k of['prog','title'])$(k).style.visibility='hidden'}
function endIntro(){if(!G.intro)return;G.intro=0;G.wh=1;reset();$('title').classList.remove('off');for(const k of['prog','title'])$(k).style.visibility=''}
let last=0;function loop(t){requestAnimationFrame(loop);const dt=Math.min(.05,(t-last)/1000||.016);last=t;if(!document.hidden)frame(dt)}
addEventListener('resize',resize);resize();makeCourse();reset();if(!REDUCED&&!window.__nointro)startIntro();
window.DOPA={R,trk,cam_:cam,au:()=>[AC,au],get log(){return LOG},G,frame,reset,gates,rocks,X,S,Y,ST,cam,makeCourse,set seed(v){seedN=v;makeCourse();reset()}};
if(!window.__manual)requestAnimationFrame(loop);
}
