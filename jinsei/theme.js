// 見た目：朝の東京。決まりは DESIGN.md
(()=>{
const hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255),mx=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
// 石＝2色の坂、ガラス・緑・赤はそれぞれ1系統にまとめる
const mapper=o=>{const S=o.stone.map(hx),G=o.glass.map(hx),N=o.green.map(hx),R=o.red.map(hx);return(r,g,b)=>{const y=.3*r+.59*g+.11*b,t=Math.max(0,Math.min(1,(y-.45)/.52));if(r>g*1.45)return mx(R[0],R[1],Math.min(1,r*1.1-.1));if(g>r*1.03&&g>b*1.06)return mx(N[0],N[1],t);if(b>r*1.05)return mx(G[0],G[1],t);if(y<.4)return mx(S[0],hx(o.ink),.6);return mx(S[0],S[1],t)}};
const tile=o=>(t,g)=>{if(t.ex)return['#dda64a','#c08a34','#fffaf2',g];const k=t.k&&!/family|all|duel/.test(t.k);if(k)return[t.k=='pay'?o.top:o.sp,t.k=='pay'?o.ink:o.sp,t.k=='pay'?o.ink:o.spT,g];return[o.top,o.e[t.e],o.e[t.e],g]};
const K=(a)=>[[0,...a],[.4,...a],[.72,...a],[1,...a]];
const T={n:'水色の朝',pal:['#df7468','#4a7f98','#e0ac58','#84709c'],
 map:mapper({stone:['#e7a99b','#fdeee0'],glass:['#5fa3a8','#a9d6d0'],green:['#4f9a90','#8fc7ad'],red:['#d94f52','#f0785f'],ink:'#2c4a5c'}),
 tile:tile({top:'#fffaf2',ink:'#7f9aa0',sp:'#4f8088',spT:'#fffaf2',e:{喜:'#c9994a',怒:'#cf7466',哀:'#5b8ba3',楽:'#5f9a88'}}),
 key:K(['#000','#000','#ffe6c8',2.7,'#dff3f0','#e79a94',1.75,0]),
 look:{glyph:6.5,sea:'#88c4cb',glint:'#ffffff',gdir:.5,air:['#c3dbe6','#f7e6df'],fog:[.86,1.5,.5,.6],fogp:[1.0,1.9,.1,.6],sun:[-26,34,20],pitch:.62,far:1.16,fov:14,skin:'#fff3e6',scarf:'#ffffff',heroP:{x:9.6,z:-3,y:4.6,yaw:.36,pitch:.16,dist:178,sw:.03},heroL:{x:-3,z:-3,y:7.6,yaw:.42,pitch:.15,dist:126,sw:.03}}};
T.confetti=['#e4695f','#8fcfcb','#f0c36f','#fffaf2','#fffaf2','#a9d6d0'];window.THEME=T;T.pal.push('#5c9e57');while(D.PAL.length<5)D.PAL.push(['#5c9e57','若葉']);T.pal.forEach((x,i)=>{D.PAL[i][0]=x});['珊瑚','青','蜜','藤'].forEach((n,i)=>D.PAL[i][1]=n);Object.assign(D.EMO,{喜:'#c9994a',怒:'#cf7466',哀:'#5b8ba3',楽:'#5f9a88'});
})();
