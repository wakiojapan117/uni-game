// find boats, buntings, quay edges in the port mesh
import fs from 'fs'; import { unzlibSync } from '/home/claude/uni-game/blockwar-src/node_modules/three/examples/jsm/libs/fflate.module.js';
const raw=unzlibSync(fs.readFileSync('/home/claude/uni-game/blockwar-src/src/maps/port.bin')),H=new Uint32Array(raw.buffer.slice(raw.byteOffset,raw.byteOffset+16));let p=16;console.log(H);
const plane=(n,c,sz,sg)=>{const o=new(sz===2?sg?Int16Array:Uint16Array:sg?Int8Array:Uint8Array)(n*c),b=new Uint8Array(o.buffer);b.set(raw.subarray(p,p+=n*c*sz));return o};
export const F=[];for(const kind of [0,1,2]){const n=H[kind],P=plane(n,12,2,1),N=plane(n,3,1,1),K=plane(n,3,1,0),M=plane(n,1,1,0);if(kind===0)plane(n,8,2,0);else if(kind===1)plane(n,12,1,0);
for(let i=0;i<n;i++){const v=[];for(let k=0;k<4;k++)v.push([0,1,2].map(a=>P[(k*3+a)*n+i]/200));F.push({kind,i,m:M[i]&127,few:M[i]<128,v,n:[0,1,2].map(a=>N[a*n+i]/127),c:[0,1,2].map(a=>K[a*n+i])})}}
const cnt={};for(const f of F){const k=f.kind+':'+f.m;cnt[k]=(cnt[k]||0)+1}console.log(JSON.stringify(cnt));
fs.writeFileSync('/tmp/faces.json',JSON.stringify(F));
