var Board=(()=>{var bo=Object.defineProperty;var Hu=Object.getOwnPropertyDescriptor;var Vu=Object.getOwnPropertyNames;var Wu=Object.prototype.hasOwnProperty;var Xu=(i,t)=>{for(var e in t)bo(i,e,{get:t[e],enumerable:!0})},Ju=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Vu(t))!Wu.call(i,s)&&s!==e&&bo(i,s,{get:()=>t[s],enumerable:!(n=Hu(t,s))||n.enumerable});return i};var Yu=i=>Ju(bo({},"__esModule",{value:!0}),i);var W0={};Xu(W0,{create:()=>V0});var zc=0,el=1,kc=2;var Ii=1,Gc=2,ls=3,fi=0,We=1,Ye=2,Pi=0,cs=1,nl=2,il=3,sl=4,Hc=5;var Li=100,Vc=101,Wc=102,Xc=103,Jc=104,Yc=200,qc=201,Zc=202,Kc=203,rl=204,al=205,Qc=206,jc=207,$c=208,th=209,eh=210,nh=211,ih=212,sh=213,rh=214,kr=0,Gr=1,Hr=2,ji=3,Vr=4,Wr=5,Xr=6,Jr=7,Ys=0,ah=1,oh=2,Fn=0,ol=1,ll=2,cl=3,hl=4,ul=5,dl=6,fl=7;var pl=300,Kn=301,pi=302,qs=303,Zs=304,Yr=1e3,Cn=1001,qr=1002,ge=1003,va=1004;var ml=1005;var Le=1006,lh=1007;var Qn=1008;var qe=1009,gl=1010,xl=1011,hs=1012,ya=1013,Sn=1014,nn=1015,bn=1016,_a=1017,Ma=1018,Di=1020,vl=35902,yl=35899,_l=1021,Ml=1022,An=1023,In=1026,On=1027,us=1028,Sa=1029,mi=1030,ba=1031;var Aa=1033,Ks=33776,Qs=33777,js=33778,$s=33779,wa=35840,Ta=35841,Ea=35842,Ca=35843,Ra=36196,Ia=37492,Pa=37496,La=37488,Da=37489,tr=37490,Na=37491,Ua=37808,Fa=37809,Oa=37810,Ba=37811,za=37812,ka=37813,Ga=37814,Ha=37815,Va=37816,Wa=37817,Xa=37818,Ja=37819,Ya=37820,qa=37821,Za=36492,Ka=36494,Qa=36495,ja=36283,$a=36284,er=36285,to=36286;var As=2300,Zr=2301,Or=2302,qo=2303,Zo=2400,Ko=2401,Qo=2402;var ch=3200;var nr=0,hh=1,jn="",Me="srgb",ws="srgb-linear",Ts="linear",ee="srgb";var Br=7680;var uh=519,dh=512,fh=513,ph=514,Sl=515,mh=516,gh=517,bl=518,Al=519,xh=35044;var wl="300 es",ln=2e3,$i=2001;function qu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Zu={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Zu.Float16Array=Float16Array);function Ku(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ts(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function vh(){let i=ts("canvas");return i.style.display="block",i}var hc={},es=null;function Tl(...i){let t="THREE."+i.shift();es?es("log",t,...i):console.log(t,...i)}function yh(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ut(...i){i=yh(i);let t="THREE."+i.shift();if(es)es("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Dt(...i){i=yh(i);let t="THREE."+i.shift();if(es)es("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Rn(...i){let t=i.join(" ");t in hc||(hc[t]=!0,Ut(...i))}function _h(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Mh={[kr]:kr,[Hr]:Xr,[Vr]:Vr,[ji]:Wr,[Gr]:Gr,[Xr]:Hr,[Jr]:Jr,[Wr]:ji},Pn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ue=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ao=Math.PI/180,Kr=180/Math.PI;function ir(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ue[i&255]+Ue[i>>8&255]+Ue[i>>16&255]+Ue[i>>24&255]+"-"+Ue[t&255]+Ue[t>>8&255]+"-"+Ue[t>>16&15|64]+Ue[t>>24&255]+"-"+Ue[e&63|128]+Ue[e>>8&255]+"-"+Ue[e>>16&255]+Ue[e>>24&255]+Ue[n&255]+Ue[n>>8&255]+Ue[n>>16&255]+Ue[n>>24&255]).toLowerCase()}function qt(i,t,e){return Math.max(t,Math.min(e,i))}function Qu(i,t){return(i%t+t)%t}function wo(i,t,e){return(1-e)*i+e*t}function eo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function El(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ju(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=El(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function $u(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=El(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Rt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Oe=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],d=n[s+2],u=n[s+3],h=r[a+0],f=r[a+1],x=r[a+2],M=r[a+3];if(u!==M||l!==h||c!==f||d!==x){let m=l*h+c*f+d*x+u*M;m<0&&(h=-h,f=-f,x=-x,M=-M,m=-m);let p=1-o;if(m<.9995){let v=Math.acos(m),T=Math.sin(v);p=Math.sin(p*v)/T,o=Math.sin(o*v)/T,l=l*p+h*o,c=c*p+f*o,d=d*p+x*o,u=u*p+M*o}else{l=l*p+h*o,c=c*p+f*o,d=d*p+x*o,u=u*p+M*o;let v=1/Math.sqrt(l*l+c*c+d*d+u*u);l*=v,c*=v,d*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=d,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],d=n[s+3],u=r[a],h=r[a+1],f=r[a+2],x=r[a+3];return t[e]=o*x+d*u+l*f-c*h,t[e+1]=l*x+d*h+c*u-o*f,t[e+2]=c*x+d*f+o*h-l*u,t[e+3]=d*x-o*u-l*h-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),d=o(s/2),u=o(r/2),h=l(n/2),f=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=h*d*u+c*f*x,this._y=c*f*u-h*d*x,this._z=c*d*x+h*f*u,this._w=c*d*u-h*f*x;break;case"YXZ":this._x=h*d*u+c*f*x,this._y=c*f*u-h*d*x,this._z=c*d*x-h*f*u,this._w=c*d*u+h*f*x;break;case"ZXY":this._x=h*d*u-c*f*x,this._y=c*f*u+h*d*x,this._z=c*d*x+h*f*u,this._w=c*d*u-h*f*x;break;case"ZYX":this._x=h*d*u-c*f*x,this._y=c*f*u+h*d*x,this._z=c*d*x-h*f*u,this._w=c*d*u+h*f*x;break;case"YZX":this._x=h*d*u+c*f*x,this._y=c*f*u+h*d*x,this._z=c*d*x-h*f*u,this._w=c*d*u-h*f*x;break;case"XZY":this._x=h*d*u-c*f*x,this._y=c*f*u-h*d*x,this._z=c*d*x+h*f*u,this._w=c*d*u+h*f*x;break;default:Ut("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],d=e[6],u=e[10],h=n+o+u;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(d-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(d-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+d)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(qt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,d=e._w;return this._x=n*d+a*o+s*c-r*l,this._y=s*d+a*l+r*o-n*c,this._z=r*d+a*c+n*l-s*o,this._w=a*d-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),d=Math.sin(c);l=Math.sin(l*c)/d,e=Math.sin(e*c)/d,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(uc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(uc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),d=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*d,this.y=n+l*d+o*c-r*u,this.z=s+l*u+r*d-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this.z=qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this.z=qt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return To.copy(this).projectOnVector(t),this.sub(To)}reflect(t){return this.sub(To.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},To=new F,uc=new Oe,Ot=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let d=this.elements;return d[0]=t,d[1]=s,d[2]=o,d[3]=e,d[4]=r,d[5]=l,d[6]=n,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],d=n[4],u=n[7],h=n[2],f=n[5],x=n[8],M=s[0],m=s[3],p=s[6],v=s[1],T=s[4],_=s[7],w=s[2],y=s[5],g=s[8];return r[0]=a*M+o*v+l*w,r[3]=a*m+o*T+l*y,r[6]=a*p+o*_+l*g,r[1]=c*M+d*v+u*w,r[4]=c*m+d*T+u*y,r[7]=c*p+d*_+u*g,r[2]=h*M+f*v+x*w,r[5]=h*m+f*T+x*y,r[8]=h*p+f*_+x*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],d=t[8];return e*a*d-e*o*c-n*r*d+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],d=t[8],u=d*a-o*c,h=o*l-d*r,f=c*r-a*l,x=e*u+n*h+s*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/x;return t[0]=u*M,t[1]=(s*c-d*n)*M,t[2]=(o*n-s*a)*M,t[3]=h*M,t[4]=(d*e-s*l)*M,t[5]=(s*r-o*e)*M,t[6]=f*M,t[7]=(n*l-c*e)*M,t[8]=(a*e-n*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Rn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Eo.makeScale(t,e)),this}rotate(t){return Rn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Eo.makeRotation(-t)),this}translate(t,e){return Rn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Eo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Eo=new Ot,dc=new Ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fc=new Ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function td(){let i={enabled:!0,workingColorSpace:ws,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ee&&(s.r=Yn(s.r),s.g=Yn(s.g),s.b=Yn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ee&&(s.r=Qi(s.r),s.g=Qi(s.g),s.b=Qi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===jn?Ts:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ws]:{primaries:t,whitePoint:n,transfer:Ts,toXYZ:dc,fromXYZ:fc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Me},outputColorSpaceConfig:{drawingBufferColorSpace:Me}},[Me]:{primaries:t,whitePoint:n,transfer:ee,toXYZ:dc,fromXYZ:fc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Me}}}),i}var Kt=td();function Yn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Qi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Fi,Qr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Fi===void 0&&(Fi=ts("canvas")),Fi.width=t.width,Fi.height=t.height;let s=Fi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Fi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ts("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Yn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Yn(e[n]/255)*255):e[n]=Yn(e[n]);return{data:e,width:t.width,height:t.height}}else return Ut("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ed=0,ns=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ed++}),this.uuid=ir(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Co(s[a].image)):r.push(Co(s[a]))}else r=Co(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Co(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Qr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ut("Texture: Unable to serialize Texture."),{})}var nd=0,Ro=new F,Ie=class i extends Pn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Cn,s=Cn,r=Le,a=Qn,o=An,l=qe,c=i.DEFAULT_ANISOTROPY,d=jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nd++}),this.uuid=ir(),this.name="",this.source=new ns(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Rt(0,0),this.repeat=new Rt(1,1),this.center=new Rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ot,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ro).x}get height(){return this.source.getSize(Ro).y}get depth(){return this.source.getSize(Ro).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ut(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ut(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==pl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Yr:t.x=t.x-Math.floor(t.x);break;case Cn:t.x=t.x<0?0:1;break;case qr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Yr:t.y=t.y-Math.floor(t.y);break;case Cn:t.y=t.y<0?0:1;break;case qr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ie.DEFAULT_IMAGE=null;Ie.DEFAULT_MAPPING=pl;Ie.DEFAULT_ANISOTROPY=1;var ne=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=qt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],d=l[4],u=l[8],h=l[1],f=l[5],x=l[9],M=l[2],m=l[6],p=l[10];if(Math.abs(d-h)<.01&&Math.abs(u-M)<.01&&Math.abs(x-m)<.01){if(Math.abs(d+h)<.1&&Math.abs(u+M)<.1&&Math.abs(x+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,_=(f+1)/2,w=(p+1)/2,y=(d+h)/4,g=(u+M)/4,b=(x+m)/4;return T>_&&T>w?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=y/n,r=g/n):_>w?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=y/s,r=b/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=g/r,s=b/r),this.set(n,s,r,e),this}let v=Math.sqrt((m-x)*(m-x)+(u-M)*(u-M)+(h-d)*(h-d));return Math.abs(v)<.001&&(v=1),this.x=(m-x)/v,this.y=(u-M)/v,this.z=(h-d)/v,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this.z=qt(this.z,t.z,e.z),this.w=qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this.z=qt(this.z,t,e),this.w=qt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},jr=class extends Pn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Le,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ne(0,0,t,e),this.scissorTest=!1,this.viewport=new ne(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ie({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Le,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ns(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},$e=class extends jr{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Es=class extends Ie{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ge,this.minFilter=ge,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var $r=class extends Ie{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ge,this.minFilter=ge,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Wt=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,d,u,h,f,x,M,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,d,u,h,f,x,M,m)}set(t,e,n,s,r,a,o,l,c,d,u,h,f,x,M,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=d,p[10]=u,p[14]=h,p[3]=f,p[7]=x,p[11]=M,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Oi.setFromMatrixColumn(t,0).length(),r=1/Oi.setFromMatrixColumn(t,1).length(),a=1/Oi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),d=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let h=a*d,f=a*u,x=o*d,M=o*u;e[0]=l*d,e[4]=-l*u,e[8]=c,e[1]=f+x*c,e[5]=h-M*c,e[9]=-o*l,e[2]=M-h*c,e[6]=x+f*c,e[10]=a*l}else if(t.order==="YXZ"){let h=l*d,f=l*u,x=c*d,M=c*u;e[0]=h+M*o,e[4]=x*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*d,e[9]=-o,e[2]=f*o-x,e[6]=M+h*o,e[10]=a*l}else if(t.order==="ZXY"){let h=l*d,f=l*u,x=c*d,M=c*u;e[0]=h-M*o,e[4]=-a*u,e[8]=x+f*o,e[1]=f+x*o,e[5]=a*d,e[9]=M-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let h=a*d,f=a*u,x=o*d,M=o*u;e[0]=l*d,e[4]=x*c-f,e[8]=h*c+M,e[1]=l*u,e[5]=M*c+h,e[9]=f*c-x,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let h=a*l,f=a*c,x=o*l,M=o*c;e[0]=l*d,e[4]=M-h*u,e[8]=x*u+f,e[1]=u,e[5]=a*d,e[9]=-o*d,e[2]=-c*d,e[6]=f*u+x,e[10]=h-M*u}else if(t.order==="XZY"){let h=a*l,f=a*c,x=o*l,M=o*c;e[0]=l*d,e[4]=-u,e[8]=c*d,e[1]=h*u+M,e[5]=a*d,e[9]=f*u-x,e[2]=x*u-f,e[6]=o*d,e[10]=M*u+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(id,t,sd)}lookAt(t,e,n){let s=this.elements;return Ke.subVectors(t,e),Ke.lengthSq()===0&&(Ke.z=1),Ke.normalize(),ii.crossVectors(n,Ke),ii.lengthSq()===0&&(Math.abs(n.z)===1?Ke.x+=1e-4:Ke.z+=1e-4,Ke.normalize(),ii.crossVectors(n,Ke)),ii.normalize(),ur.crossVectors(Ke,ii),s[0]=ii.x,s[4]=ur.x,s[8]=Ke.x,s[1]=ii.y,s[5]=ur.y,s[9]=Ke.y,s[2]=ii.z,s[6]=ur.z,s[10]=Ke.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],d=n[1],u=n[5],h=n[9],f=n[13],x=n[2],M=n[6],m=n[10],p=n[14],v=n[3],T=n[7],_=n[11],w=n[15],y=s[0],g=s[4],b=s[8],R=s[12],E=s[1],I=s[5],D=s[9],L=s[13],O=s[2],G=s[6],Y=s[10],H=s[14],Q=s[3],W=s[7],j=s[11],gt=s[15];return r[0]=a*y+o*E+l*O+c*Q,r[4]=a*g+o*I+l*G+c*W,r[8]=a*b+o*D+l*Y+c*j,r[12]=a*R+o*L+l*H+c*gt,r[1]=d*y+u*E+h*O+f*Q,r[5]=d*g+u*I+h*G+f*W,r[9]=d*b+u*D+h*Y+f*j,r[13]=d*R+u*L+h*H+f*gt,r[2]=x*y+M*E+m*O+p*Q,r[6]=x*g+M*I+m*G+p*W,r[10]=x*b+M*D+m*Y+p*j,r[14]=x*R+M*L+m*H+p*gt,r[3]=v*y+T*E+_*O+w*Q,r[7]=v*g+T*I+_*G+w*W,r[11]=v*b+T*D+_*Y+w*j,r[15]=v*R+T*L+_*H+w*gt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],d=t[2],u=t[6],h=t[10],f=t[14],x=t[3],M=t[7],m=t[11],p=t[15],v=l*f-c*h,T=o*f-c*u,_=o*h-l*u,w=a*f-c*d,y=a*h-l*d,g=a*u-o*d;return e*(M*v-m*T+p*_)-n*(x*v-m*w+p*y)+s*(x*T-M*w+p*g)-r*(x*_-M*y+m*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],d=t[10];return e*(a*d-o*c)-n*(r*d-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],d=t[8],u=t[9],h=t[10],f=t[11],x=t[12],M=t[13],m=t[14],p=t[15],v=e*o-n*a,T=e*l-s*a,_=e*c-r*a,w=n*l-s*o,y=n*c-r*o,g=s*c-r*l,b=d*M-u*x,R=d*m-h*x,E=d*p-f*x,I=u*m-h*M,D=u*p-f*M,L=h*p-f*m,O=v*L-T*D+_*I+w*E-y*R+g*b;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/O;return t[0]=(o*L-l*D+c*I)*G,t[1]=(s*D-n*L-r*I)*G,t[2]=(M*g-m*y+p*w)*G,t[3]=(h*y-u*g-f*w)*G,t[4]=(l*E-a*L-c*R)*G,t[5]=(e*L-s*E+r*R)*G,t[6]=(m*_-x*g-p*T)*G,t[7]=(d*g-h*_+f*T)*G,t[8]=(a*D-o*E+c*b)*G,t[9]=(n*E-e*D-r*b)*G,t[10]=(x*y-M*_+p*v)*G,t[11]=(u*_-d*y-f*v)*G,t[12]=(o*R-a*I-l*b)*G,t[13]=(e*I-n*R+s*b)*G,t[14]=(M*T-x*w-m*v)*G,t[15]=(d*w-u*T+h*v)*G,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,d=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,d*o+n,d*l-s*a,0,c*l-s*o,d*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,d=a+a,u=o+o,h=r*c,f=r*d,x=r*u,M=a*d,m=a*u,p=o*u,v=l*c,T=l*d,_=l*u,w=n.x,y=n.y,g=n.z;return s[0]=(1-(M+p))*w,s[1]=(f+_)*w,s[2]=(x-T)*w,s[3]=0,s[4]=(f-_)*y,s[5]=(1-(h+p))*y,s[6]=(m+v)*y,s[7]=0,s[8]=(x+T)*g,s[9]=(m-v)*g,s[10]=(1-(h+M))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Oi.set(s[0],s[1],s[2]).length(),o=Oi.set(s[4],s[5],s[6]).length(),l=Oi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),mn.copy(this);let c=1/a,d=1/o,u=1/l;return mn.elements[0]*=c,mn.elements[1]*=c,mn.elements[2]*=c,mn.elements[4]*=d,mn.elements[5]*=d,mn.elements[6]*=d,mn.elements[8]*=u,mn.elements[9]*=u,mn.elements[10]*=u,e.setFromRotationMatrix(mn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=ln,l=!1){let c=this.elements,d=2*r/(e-t),u=2*r/(n-s),h=(e+t)/(e-t),f=(n+s)/(n-s),x,M;if(l)x=r/(a-r),M=a*r/(a-r);else if(o===ln)x=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===$i)x=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=ln,l=!1){let c=this.elements,d=2/(e-t),u=2/(n-s),h=-(e+t)/(e-t),f=-(n+s)/(n-s),x,M;if(l)x=1/(a-r),M=a/(a-r);else if(o===ln)x=-2/(a-r),M=-(a+r)/(a-r);else if(o===$i)x=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=x,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Oi=new F,mn=new Wt,id=new F(0,0,0),sd=new F(1,1,1),ii=new F,ur=new F,Ke=new F,pc=new Wt,mc=new Oe,He=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],d=s[9],u=s[2],h=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-qt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-qt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,f),this._y=0);break;default:Ut("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return pc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(pc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return mc.setFromEuler(this),this.setFromQuaternion(mc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};He.DEFAULT_ORDER="XYZ";var Cs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},rd=0,gc=new F,Bi=new Oe,Hn=new Wt,dr=new F,vs=new F,ad=new F,od=new Oe,xc=new F(1,0,0),vc=new F(0,1,0),yc=new F(0,0,1),_c={type:"added"},ld={type:"removed"},zi={type:"childadded",child:null},Io={type:"childremoved",child:null},Po=!0,Lo=!0,Te=class i extends Pn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rd++}),this.uuid=ir(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new F,e=new He,n=new Oe,s=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Wt},normalMatrix:{value:new Ot}}),this.matrix=new Wt,this.matrixWorld=new Wt,this.matrixAutoUpdate=Po,this.matrixWorldAutoUpdate=Lo,this.matrixWorldNeedsUpdate=!1,this.layers=new Cs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Bi.setFromAxisAngle(t,e),this.quaternion.multiply(Bi),this}rotateOnWorldAxis(t,e){return Bi.setFromAxisAngle(t,e),this.quaternion.premultiply(Bi),this}rotateX(t){return this.rotateOnAxis(xc,t)}rotateY(t){return this.rotateOnAxis(vc,t)}rotateZ(t){return this.rotateOnAxis(yc,t)}translateOnAxis(t,e){return gc.copy(t).applyQuaternion(this.quaternion),this.position.add(gc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(xc,t)}translateY(t){return this.translateOnAxis(vc,t)}translateZ(t){return this.translateOnAxis(yc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Hn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?dr.copy(t):dr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),vs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hn.lookAt(vs,dr,this.up):Hn.lookAt(dr,vs,this.up),this.quaternion.setFromRotationMatrix(Hn),s&&(Hn.extractRotation(s.matrixWorld),Bi.setFromRotationMatrix(Hn),this.quaternion.premultiply(Bi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Dt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(_c),zi.child=t,this.dispatchEvent(zi),zi.child=null):Dt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ld),Io.child=t,this.dispatchEvent(Io),Io.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Hn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Hn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Hn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(_c),zi.child=t,this.dispatchEvent(zi),zi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vs,t,ad),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vs,od,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),d=a(t.images),u=a(t.shapes),h=a(t.skeletons),f=a(t.animations),x=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),u.length>0&&(n.shapes=u),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let l=[];for(let c in o){let d=o[c];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Rn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Po}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Rn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Po=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Rn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Lo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Rn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Lo=t}};Te.DEFAULT_UP=new F(0,1,0);var je=class extends Te{constructor(){super(),this.isGroup=!0,this.type="Group"}},cd={type:"move"},is=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new je,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new je,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new je,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let M of t.hand.values()){let m=e.getJointPose(M,n),p=this._getHandJoint(c,M);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let d=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],h=d.position.distanceTo(u.position),f=.02,x=.005;c.inputState.pinching&&h>f+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=f-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(cd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new je;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Sh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gn={h:0,s:0,l:0},Mi={h:0,s:0,l:0};function Do(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ft=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Me){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Kt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Kt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Kt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Kt.workingColorSpace){if(t=Qu(t,1),e=qt(e,0,1),n=qt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Do(a,r,t+1/3),this.g=Do(a,r,t),this.b=Do(a,r,t-1/3)}return Kt.colorSpaceToWorking(this,s),this}setStyle(t,e=Me){function n(r){r!==void 0&&parseFloat(r)<1&&Ut("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ut("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ut("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Me){let n=Sh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ut("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Yn(t.r),this.g=Yn(t.g),this.b=Yn(t.b),this}copyLinearToSRGB(t){return this.r=Qi(t.r),this.g=Qi(t.g),this.b=Qi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Me){return Kt.workingToColorSpace(Fe.copy(this),t),Math.round(qt(Fe.r*255,0,255))*65536+Math.round(qt(Fe.g*255,0,255))*256+Math.round(qt(Fe.b*255,0,255))}getHexString(t=Me){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Kt.workingColorSpace){Kt.workingToColorSpace(Fe.copy(this),e);let n=Fe.r,s=Fe.g,r=Fe.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,d=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=d<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=d,t}getRGB(t,e=Kt.workingColorSpace){return Kt.workingToColorSpace(Fe.copy(this),e),t.r=Fe.r,t.g=Fe.g,t.b=Fe.b,t}getStyle(t=Me){Kt.workingToColorSpace(Fe.copy(this),t);let e=Fe.r,n=Fe.g,s=Fe.b;return t!==Me?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(gn),this.setHSL(gn.h+t,gn.s+e,gn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(gn),t.getHSL(Mi),gn.s===0&&(gn.h=Mi.h),Mi.s===0&&(Mi.h=gn.h);let n=wo(gn.h,Mi.h,e),s=wo(gn.s,Mi.s,e),r=wo(gn.l,Mi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Fe=new Ft;Ft.NAMES=Sh;var Rs=class extends Te{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new He,this.environmentIntensity=1,this.environmentRotation=new He,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},xn=new F,Vn=new F,No=new F,Wn=new F,ki=new F,Gi=new F,Mc=new F,Uo=new F,Fo=new F,Oo=new F,Bo=new ne,zo=new ne,ko=new ne,Is=class i{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),xn.subVectors(t,e),s.cross(xn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){xn.subVectors(s,e),Vn.subVectors(n,e),No.subVectors(t,e);let a=xn.dot(xn),o=xn.dot(Vn),l=xn.dot(No),c=Vn.dot(Vn),d=Vn.dot(No),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let h=1/u,f=(c*l-o*d)*h,x=(a*d-o*l)*h;return r.set(1-f-x,x,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Wn)===null?!1:Wn.x>=0&&Wn.y>=0&&Wn.x+Wn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Wn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Wn.x),l.addScaledVector(a,Wn.y),l.addScaledVector(o,Wn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Bo.setScalar(0),zo.setScalar(0),ko.setScalar(0),Bo.fromBufferAttribute(t,e),zo.fromBufferAttribute(t,n),ko.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Bo,r.x),a.addScaledVector(zo,r.y),a.addScaledVector(ko,r.z),a}static isFrontFacing(t,e,n,s){return xn.subVectors(n,e),Vn.subVectors(t,e),xn.cross(Vn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return xn.subVectors(this.c,this.b),Vn.subVectors(this.a,this.b),xn.cross(Vn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;ki.subVectors(s,n),Gi.subVectors(r,n),Uo.subVectors(t,n);let l=ki.dot(Uo),c=Gi.dot(Uo);if(l<=0&&c<=0)return e.copy(n);Fo.subVectors(t,s);let d=ki.dot(Fo),u=Gi.dot(Fo);if(d>=0&&u<=d)return e.copy(s);let h=l*u-d*c;if(h<=0&&l>=0&&d<=0&&l-d>0)return a=l/(l-d),e.copy(n).addScaledVector(ki,a);Oo.subVectors(t,r);let f=ki.dot(Oo),x=Gi.dot(Oo);if(x>=0&&f<=x)return e.copy(r);let M=f*c-l*x;if(M<=0&&c>=0&&x<=0)return o=c/(c-x),e.copy(n).addScaledVector(Gi,o);let m=d*x-f*u;if(m<=0&&u-d>=0&&f-x>=0)return Mc.subVectors(r,s),o=(u-d)/(u-d+(f-x)),e.copy(s).addScaledVector(Mc,o);let p=1/(m+M+h);return a=M*p,o=h*p,e.copy(n).addScaledVector(ki,a).addScaledVector(Gi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ln=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(vn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(vn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=vn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,vn):vn.fromBufferAttribute(r,a),vn.applyMatrix4(t.matrixWorld),this.expandByPoint(vn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),fr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),fr.copy(n.boundingBox)),fr.applyMatrix4(t.matrixWorld),this.union(fr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,vn),vn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ys),pr.subVectors(this.max,ys),Hi.subVectors(t.a,ys),Vi.subVectors(t.b,ys),Wi.subVectors(t.c,ys),!Go(hd,Hi,Vi,Wi,pr)))return!1;si.subVectors(Vi,Hi),ri.subVectors(Wi,Vi),Si.subVectors(Hi,Wi);let e=[0,-si.z,si.y,0,-ri.z,ri.y,0,-Si.z,Si.y,si.z,0,-si.x,ri.z,0,-ri.x,Si.z,0,-Si.x,-si.y,si.x,0,-ri.y,ri.x,0,-Si.y,Si.x,0];return Go(e,Hi,Vi,Wi,pr)?(mr.crossVectors(si,ri),e=[mr.x,mr.y,mr.z],Go(e,Hi,Vi,Wi,pr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,vn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(vn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Xn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Xn=[new F,new F,new F,new F,new F,new F,new F,new F],vn=new F,fr=new Ln,Hi=new F,Vi=new F,Wi=new F,si=new F,ri=new F,Si=new F,ys=new F,pr=new F,mr=new F,bi=new F,hd=[1,0,0,0,1,0,0,0,1];function Go(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){bi.fromArray(i,r);let o=s.x*Math.abs(bi.x)+s.y*Math.abs(bi.y)+s.z*Math.abs(bi.z),l=t.dot(bi),c=e.dot(bi),d=n.dot(bi);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}var _e=new F,gr=new Rt,ud=0,ve=class extends Pn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ud++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=xh,this.updateRanges=[],this.gpuType=nn,this.version=0,this._normalizationScale=t!==void 0?El(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)gr.fromBufferAttribute(this,e),gr.applyMatrix3(t),this.setXY(e,gr.x,gr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix3(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix4(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyNormalMatrix(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.transformDirection(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ju(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):$u(t,this.array)}};var Ps=class extends ve{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ls=class extends ve{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Tt=class extends ve{constructor(t,e,n){super(new Float32Array(t),e,n)}},dd=new Ln,_s=new F,Ho=new F,oi=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):dd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;_s.subVectors(t,this.center);let e=_s.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(_s,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ho.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(_s.copy(t.center).add(Ho)),this.expandByPoint(_s.copy(t.center).sub(Ho))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},fd=0,on=new Wt,Vo=new Te,Xi=new F,Qe=new Ln,Ms=new Ln,Tn=new F,xr=new F,vr=new F,re=class i extends Pn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fd++}),this.uuid=ir(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(qu(t)?Ls:Ps)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ot().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return on.makeRotationFromQuaternion(t),this.applyMatrix4(on),this}rotateX(t){return on.makeRotationX(t),this.applyMatrix4(on),this}rotateY(t){return on.makeRotationY(t),this.applyMatrix4(on),this}rotateZ(t){return on.makeRotationZ(t),this.applyMatrix4(on),this}translate(t,e,n){return on.makeTranslation(t,e,n),this.applyMatrix4(on),this}scale(t,e,n){return on.makeScale(t,e,n),this.applyMatrix4(on),this}lookAt(t){return Vo.lookAt(t),Vo.updateMatrix(),this.applyMatrix4(Vo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xi).negate(),this.translate(Xi.x,Xi.y,Xi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Tt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ut("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ln);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Dt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Qe.setFromBufferAttribute(r),this.morphTargetsRelative?(xr.addVectors(this.boundingBox.min,Qe.min),vr.addVectors(this.boundingBox.max,Qe.max),this.boundingBox.expandByPoint(xr),this.boundingBox.expandByPoint(vr)):(this.boundingBox.expandByPoint(Qe.min),this.boundingBox.expandByPoint(Qe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Dt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new oi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Dt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if(Qe.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ms.setFromBufferAttribute(o),this.morphTargetsRelative?(xr.addVectors(Qe.min,Ms.min),vr.addVectors(Qe.max,Ms.max),Qe.expandByPoint(xr),Qe.expandByPoint(vr)):(Qe.expandByPoint(Ms.min),Qe.expandByPoint(Ms.max))}Qe.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Tn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Tn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)Tn.fromBufferAttribute(o,c),l&&(Xi.fromBufferAttribute(t,c),Tn.add(Xi)),s=Math.max(s,n.distanceToSquared(Tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Dt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Dt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new ve(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new F,l[R]=new F;let d=new F,u=new F,h=new F,f=new Rt,x=new Rt,M=new Rt,m=new F,p=new F;function v(R,E,I){c[R]=c[E]=c[I]=1,d.fromBufferAttribute(n,R),u.fromBufferAttribute(n,E),h.fromBufferAttribute(n,I),f.fromBufferAttribute(r,R),x.fromBufferAttribute(r,E),M.fromBufferAttribute(r,I),u.sub(d),h.sub(d),x.sub(f),M.sub(f);let D=1/(x.x*M.y-M.x*x.y);isFinite(D)&&(m.copy(u).multiplyScalar(M.y).addScaledVector(h,-x.y).multiplyScalar(D),p.copy(h).multiplyScalar(x.x).addScaledVector(u,-M.x).multiplyScalar(D),o[R].add(m),o[E].add(m),o[I].add(m),l[R].add(p),l[E].add(p),l[I].add(p))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let R=0,E=T.length;R<E;++R){let I=T[R],D=I.start,L=I.count;for(let O=D,G=Math.min(t.count,D+L);O<G;O+=3)v(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let _=new F,w=new F,y=new F,g=new F;function b(R){y.fromBufferAttribute(s,R),g.copy(y);let E=o[R];_.copy(E),_.sub(y.multiplyScalar(y.dot(E))).normalize(),_.lengthSq()===0&&(Math.abs(g.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(g,_).normalize()),w.crossVectors(g,E);let D=w.dot(l[R])<0?-1:1;a.setXYZW(R,_.x,_.y,_.z,D)}for(let R=0,E=n.count;R<E;++R)c[R]&&b(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new ve(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,d=new F,u=new F;if(t)for(let h=0,f=t.count;h<f;h+=3){let x=t.getX(h+0),M=t.getX(h+1),m=t.getX(h+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,M),a.fromBufferAttribute(e,m),d.subVectors(a,r),u.subVectors(s,r),d.cross(u),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,m),o.add(d),l.add(d),c.add(d),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,f=e.count;h<f;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),d.subVectors(a,r),u.subVectors(s,r),d.cross(u),n.setXYZ(h+0,d.x,d.y,d.z),n.setXYZ(h+1,d.x,d.y,d.z),n.setXYZ(h+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Tn.fromBufferAttribute(t,e),Tn.normalize(),t.setXYZ(e,Tn.x,Tn.y,Tn.z)}toNonIndexed(){function t(o,l){let c=o.array,d=o.itemSize,u=o.normalized,h=new c.constructor(l.length*d),f=0,x=0;for(let M=0,m=l.length;M<m;M++){o.isInterleavedBufferAttribute?f=l[M]*o.data.stride+o.offset:f=l[M]*d;for(let p=0;p<d;p++)h[x++]=c[f++]}return new ve(h,d,u)}if(this.index===null)return Ut("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let d=0,u=c.length;d<u;d++){let h=c[d],f=t(h,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],d=[];for(let u=0,h=c.length;u<h;u++){let f=c[u];d.push(f.toJSON(t.data))}d.length>0&&(s[l]=d,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let d=s[c];this.setAttribute(c,d.clone(e))}let r=t.morphAttributes;for(let c in r){let d=[],u=r[c];for(let h=0,f=u.length;h<f;h++)d.push(u[h].clone(e));this.morphAttributes[c]=d}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,d=a.length;c<d;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Wo=new F,pd=new F,md=new Ot,yn=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Wo.subVectors(n,e).cross(pd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Wo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||md.getNormalMatrix(t),s=this.coplanarPoint(Wo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},gd=0,qn=class extends Pn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gd++}),this.uuid=ir(),this.name="",this.type="Material",this.blending=cs,this.side=fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rl,this.blendDst=al,this.blendEquation=Li,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=ji,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=uh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Br,this.stencilZFail=Br,this.stencilZPass=Br,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ut(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ut(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ft().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new yn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Rt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Rt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Jn=new F,Xo=new F,yr=new F,_r=new F,ta=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Jn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Jn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Jn.copy(this.origin).addScaledVector(this.direction,e),Jn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Xo.copy(t).add(e).multiplyScalar(.5),yr.copy(e).sub(t).normalize(),_r.copy(this.origin).sub(Xo);let r=t.distanceTo(e)*.5,a=-this.direction.dot(yr),o=_r.dot(this.direction),l=-_r.dot(yr),c=_r.lengthSq(),d=Math.abs(1-a*a),u,h,f,x;if(d>0)if(u=a*l-o,h=a*o-l,x=r*d,u>=0)if(h>=-x)if(h<=x){let M=1/d;u*=M,h*=M,f=u*(u+a*h+2*o)+h*(a*u+h+2*l)+c}else h=r,u=Math.max(0,-(a*h+o)),f=-u*u+h*(h+2*l)+c;else h=-r,u=Math.max(0,-(a*h+o)),f=-u*u+h*(h+2*l)+c;else h<=-x?(u=Math.max(0,-(-a*r+o)),h=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+h*(h+2*l)+c):h<=x?(u=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(u=Math.max(0,-(a*r+o)),h=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+h*(h+2*l)+c);else h=a>0?-r:r,u=Math.max(0,-(a*h+o)),f=-u*u+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Xo).addScaledVector(yr,h),f}intersectSphere(t,e){if(t.radius<0)return null;Jn.subVectors(t.center,this.origin);let n=Jn.dot(this.direction),s=Jn.dot(Jn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),d>=0?(r=(t.min.y-h.y)*d,a=(t.max.y-h.y)*d):(r=(t.max.y-h.y)*d,a=(t.min.y-h.y)*d),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-h.z)*u,l=(t.max.z-h.z)*u):(o=(t.max.z-h.z)*u,l=(t.min.z-h.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Jn)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,d=o.z,u=t.x-a.x,h=t.y-a.y,f=t.z-a.z,x=e.x-a.x,M=e.y-a.y,m=e.z-a.z,p=n.x-a.x,v=n.y-a.y,T=n.z-a.z,_=Math.abs(l),w=Math.abs(c),y=Math.abs(d),g,b,R,E,I,D,L,O,G,Y,H,Q;if(_>=w&&_>=y?(R=l,D=u,G=x,Q=p,l>=0?(g=c,b=d,E=h,I=f,L=M,O=m,Y=v,H=T):(g=d,b=c,E=f,I=h,L=m,O=M,Y=T,H=v)):w>=y?(R=c,D=h,G=M,Q=v,c>=0?(g=d,b=l,E=f,I=u,L=m,O=x,Y=T,H=p):(g=l,b=d,E=u,I=f,L=x,O=m,Y=p,H=T)):(R=d,D=f,G=m,Q=T,d>=0?(g=l,b=c,E=u,I=h,L=x,O=M,Y=p,H=v):(g=c,b=l,E=h,I=u,L=M,O=x,Y=v,H=p)),R===0)return null;let W=g/R,j=b/R,gt=1/R,vt=E-W*D,Gt=I-j*D,Z=L-W*G,ut=O-j*G,yt=Y-W*Q,dt=H-j*Q,nt=yt*ut-dt*Z,It=vt*dt-Gt*yt,ue=Z*Gt-ut*vt;if(s){if(nt<0||It<0||ue<0)return null}else if((nt<0||It<0||ue<0)&&(nt>0||It>0||ue>0))return null;let Et=nt+It+ue;if(Et===0)return null;let Yt=gt*(nt*D+It*G+ue*Q);return(Et>0?Yt<0:Yt>0)?null:this.at(Yt/Et,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},tn=class extends qn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new He,this.combine=Ys,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Sc=new Wt,Ai=new ta,Mr=new oi,bc=new F,Sr=new F,br=new F,Ar=new F,Ac=new F,wc=new F,Tc=new F,wr=new Rt,Tr=new Rt,Er=new Rt,Jo=new ne,Cr=new ne,Ec=new F,Rr=new F,Jt=class extends Te{constructor(t=new re,e=new tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Cr.setScalar(0);for(let c=0,d=a.length;c<d;c++){let u=l[c];u!==0&&(Jo.fromBufferAttribute(a[c],e),o?Cr.addScaledVector(Jo,u):Cr.addScaledVector(Jo.sub(n),u))}n.add(Cr)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Mr.copy(n.boundingSphere),Mr.applyMatrix4(r),Ai.copy(t.ray).recast(t.near),!(Mr.containsPoint(Ai.origin)===!1&&(Ai.intersectSphere(Mr,bc)===null||Ai.origin.distanceToSquared(bc)>(t.far-t.near)**2))&&(Sc.copy(r).invert(),Ai.copy(t.ray).applyMatrix4(Sc),!(n.boundingBox!==null&&Ai.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ai)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,u=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,M=h.length;x<M;x++){let m=h[x],p=a[m.materialIndex],v=Math.max(m.start,f.start),T=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let _=v,w=T;_<w;_+=3){let y=o.getX(_),g=o.getX(_+1),b=o.getX(_+2);s=Ir(this,p,t,n,c,d,u,y,g,b),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,f.start),M=Math.min(o.count,f.start+f.count);for(let m=x,p=M;m<p;m+=3){let v=o.getX(m),T=o.getX(m+1),_=o.getX(m+2);s=Ir(this,a,t,n,c,d,u,v,T,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,M=h.length;x<M;x++){let m=h[x],p=a[m.materialIndex],v=Math.max(m.start,f.start),T=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=v,w=T;_<w;_+=3){let y=_,g=_+1,b=_+2;s=Ir(this,p,t,n,c,d,u,y,g,b),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,f.start),M=Math.min(l.count,f.start+f.count);for(let m=x,p=M;m<p;m+=3){let v=m,T=m+1,_=m+2;s=Ir(this,a,t,n,c,d,u,v,T,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function xd(i,t,e,n,s,r,a,o){let l;if(t.side===We?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===fi,o),l===null)return null;Rr.copy(o),Rr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Rr);return c<e.near||c>e.far?null:{distance:c,point:Rr.clone(),object:i}}function Ir(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Sr),i.getVertexAttribute("position",l,br),i.getVertexAttribute("position",c,Ar);let d=xd(i,t,e,n,Sr,br,Ar,Ec);if(d){let u=new F;Is.getBarycoord(Ec,Sr,br,Ar,u),s&&(i.getVertexAttribute("uv",o,wr),i.getVertexAttribute("uv",l,Tr),i.getVertexAttribute("uv",c,Er),d.uv=new Rt().addScaledVector(wr,u.x).addScaledVector(Tr,u.y).addScaledVector(Er,u.z)),r&&(i.getVertexAttribute("uv1",o,wr),i.getVertexAttribute("uv1",l,Tr),i.getVertexAttribute("uv1",c,Er),d.uv1=new Rt().addScaledVector(wr,u.x).addScaledVector(Tr,u.y).addScaledVector(Er,u.z)),a&&(i.getVertexAttribute("normal",o,Ac),i.getVertexAttribute("normal",l,wc),i.getVertexAttribute("normal",c,Tc),d.normal=new F().addScaledVector(Ac,u.x).addScaledVector(wc,u.y).addScaledVector(Tc,u.z),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new F,materialIndex:0};Is.getNormal(Sr,br,Ar,h.normal),d.face=h,d.barycoord=u}return d}var Ti=class extends Ie{constructor(t=null,e=1,n=1,s,r,a,o,l,c=ge,d=ge,u,h){super(null,a,o,l,c,d,s,r,u,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ds=class extends ve{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ji=new Wt,Cc=new Wt,Pr=[],Rc=new Ln,vd=new Wt,Ss=new Jt,bs=new oi,_n=class extends Jt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ds(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,vd)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ln),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ji),Rc.copy(t.boundingBox).applyMatrix4(Ji),this.boundingBox.union(Rc)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new oi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ji),bs.copy(t.boundingSphere).applyMatrix4(Ji),this.boundingSphere.union(bs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ss.geometry=this.geometry,Ss.material=this.material,Ss.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bs.copy(this.boundingSphere),bs.applyMatrix4(n),t.ray.intersectsSphere(bs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ji),Cc.multiplyMatrices(n,Ji),Ss.matrixWorld=Cc,Ss.raycast(t,Pr);for(let a=0,o=Pr.length;a<o;a++){let l=Pr[a];l.instanceId=r,l.object=this,e.push(l)}Pr.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ds(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ti(new Float32Array(s*this.count),s,this.count,us,nn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},wi=new oi,yd=new Rt(.5,.5),Lr=new F,li=class{constructor(t=new yn,e=new yn,n=new yn,s=new yn,r=new yn,a=new yn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ln,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],d=r[4],u=r[5],h=r[6],f=r[7],x=r[8],M=r[9],m=r[10],p=r[11],v=r[12],T=r[13],_=r[14],w=r[15];if(s[0].setComponents(c-a,f-d,p-x,w-v).normalize(),s[1].setComponents(c+a,f+d,p+x,w+v).normalize(),s[2].setComponents(c+o,f+u,p+M,w+T).normalize(),s[3].setComponents(c-o,f-u,p-M,w-T).normalize(),n)s[4].setComponents(l,h,m,_).normalize(),s[5].setComponents(c-l,f-h,p-m,w-_).normalize();else if(s[4].setComponents(c-l,f-h,p-m,w-_).normalize(),e===ln)s[5].setComponents(c+l,f+h,p+m,w+_).normalize();else if(e===$i)s[5].setComponents(l,h,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),wi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),wi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(wi)}intersectsSprite(t){wi.center.set(0,0,0);let e=yd.distanceTo(t.center);return wi.radius=.7071067811865476+e,wi.applyMatrix4(t.matrixWorld),this.intersectsSphere(wi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Lr.x=s.normal.x>0?t.max.x:t.min.x,Lr.y=s.normal.y>0?t.max.y:t.min.y,Lr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Lr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ic=new Wt,ea=class i{constructor(){this.coordinateSystem=ln,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Ic.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new li),n[s].setFromProjectionMatrix(Ic,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new li),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Ns=class extends Ie{constructor(t=[],e=Kn,n,s,r,a,o,l,c,d){super(t,e,n,s,r,a,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ei=class extends Ie{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Zn=class extends Ie{constructor(t,e,n=Sn,s,r,a,o=ge,l=ge,c,d=In,u=1){if(d!==In&&d!==On)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:u};super(h,s,r,a,o,l,d,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ns(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Us=class extends Zn{constructor(t,e=Sn,n=Kn,s,r,a=ge,o=ge,l,c=In){let d={width:t,height:t,depth:1},u=[d,d,d,d,d,d];super(t,t,e,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Fs=class extends Ie{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},cn=class i extends re{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],d=[],u=[],h=0,f=0;x("z","y","x",-1,-1,n,e,t,a,r,0),x("z","y","x",1,-1,n,e,-t,a,r,1),x("x","z","y",1,1,t,n,e,s,a,2),x("x","z","y",1,-1,t,n,-e,s,a,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Tt(c,3)),this.setAttribute("normal",new Tt(d,3)),this.setAttribute("uv",new Tt(u,2));function x(M,m,p,v,T,_,w,y,g,b,R){let E=_/g,I=w/b,D=_/2,L=w/2,O=y/2,G=g+1,Y=b+1,H=0,Q=0,W=new F;for(let j=0;j<Y;j++){let gt=j*I-L;for(let vt=0;vt<G;vt++){let Gt=vt*E-D;W[M]=Gt*v,W[m]=gt*T,W[p]=O,c.push(W.x,W.y,W.z),W[M]=0,W[m]=0,W[p]=y>0?1:-1,d.push(W.x,W.y,W.z),u.push(vt/g),u.push(1-j/b),H+=1}}for(let j=0;j<b;j++)for(let gt=0;gt<g;gt++){let vt=h+gt+G*j,Gt=h+gt+G*(j+1),Z=h+(gt+1)+G*(j+1),ut=h+(gt+1)+G*j;l.push(vt,Gt,ut),l.push(Gt,Z,ut),Q+=6}o.addGroup(f,Q,R),f+=Q,h+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Os=class i extends re{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],d=e/2,u=Math.PI/2*t,h=e,f=2*u+h,x=n*2+r,M=s+1,m=new F,p=new F;for(let v=0;v<=x;v++){let T=0,_=0,w=0,y=0;if(v<=n){let R=v/n,E=R*Math.PI/2;_=-d-t*Math.cos(E),w=t*Math.sin(E),y=-t*Math.cos(E),T=R*u}else if(v<=n+r){let R=(v-n)/r;_=-d+R*e,w=t,y=0,T=u+R*h}else{let R=(v-n-r)/n,E=R*Math.PI/2;_=d+t*Math.sin(E),w=t*Math.cos(E),y=t*Math.sin(E),T=u+h+R*u}let g=Math.max(0,Math.min(1,T/f)),b=0;v===0?b=-.5/s:v===x&&(b=.5/s);for(let R=0;R<=s;R++){let E=R/s,I=E*Math.PI*2,D=Math.sin(I),L=Math.cos(I);p.x=-w*L,p.y=_,p.z=w*D,o.push(p.x,p.y,p.z),m.set(-w*L,y,w*D),m.normalize(),l.push(m.x,m.y,m.z),c.push(E+b,g)}if(v>0){let R=(v-1)*M;for(let E=0;E<s;E++){let I=R+E,D=R+E+1,L=v*M+E,O=v*M+E+1;a.push(I,D,L),a.push(D,O,L)}}}this.setIndex(a),this.setAttribute("position",new Tt(o,3)),this.setAttribute("normal",new Tt(l,3)),this.setAttribute("uv",new Tt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Ci=class i extends re{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new F,d=new Rt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,h=3;u<=e;u++,h+=3){let f=n+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),d.x=(a[h]/t+1)/2,d.y=(a[h+1]/t+1)/2,l.push(d.x,d.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Tt(a,3)),this.setAttribute("normal",new Tt(o,3)),this.setAttribute("uv",new Tt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Dn=class i extends re{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let d=[],u=[],h=[],f=[],x=0,M=[],m=n/2,p=0;v(),a===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(d),this.setAttribute("position",new Tt(u,3)),this.setAttribute("normal",new Tt(h,3)),this.setAttribute("uv",new Tt(f,2));function v(){let _=new F,w=new F,y=0,g=(e-t)/n;for(let b=0;b<=r;b++){let R=[],E=b/r,I=E*(e-t)+t;for(let D=0;D<=s;D++){let L=D/s,O=L*l+o,G=Math.sin(O),Y=Math.cos(O);w.x=I*G,w.y=-E*n+m,w.z=I*Y,u.push(w.x,w.y,w.z),_.set(G,g,Y).normalize(),h.push(_.x,_.y,_.z),f.push(L,1-E),R.push(x++)}M.push(R)}for(let b=0;b<s;b++)for(let R=0;R<r;R++){let E=M[R][b],I=M[R+1][b],D=M[R+1][b+1],L=M[R][b+1];(t>0||R!==0)&&(d.push(E,I,L),y+=3),(e>0||R!==r-1)&&(d.push(I,D,L),y+=3)}c.addGroup(p,y,0),p+=y}function T(_){let w=x,y=new Rt,g=new F,b=0,R=_===!0?t:e,E=_===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,m*E,0),h.push(0,E,0),f.push(.5,.5),x++;let I=x;for(let D=0;D<=s;D++){let O=D/s*l+o,G=Math.cos(O),Y=Math.sin(O);g.x=R*Y,g.y=m*E,g.z=R*G,u.push(g.x,g.y,g.z),h.push(0,E,0),y.x=G*.5+.5,y.y=Y*.5*E+.5,f.push(y.x,y.y),x++}for(let D=0;D<s;D++){let L=w+D,O=I+D;_===!0?d.push(O,O+1,L):d.push(O+1,O,L),b+=3}c.addGroup(p,b,_===!0?1:2),p+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ri=class i extends Dn{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},na=class i extends re{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),d(),this.setAttribute("position",new Tt(r,3)),this.setAttribute("normal",new Tt(r.slice(),3)),this.setAttribute("uv",new Tt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let T=new F,_=new F,w=new F;for(let y=0;y<e.length;y+=3)f(e[y+0],T),f(e[y+1],_),f(e[y+2],w),l(T,_,w,v)}function l(v,T,_,w){let y=w+1,g=[];for(let b=0;b<=y;b++){g[b]=[];let R=v.clone().lerp(_,b/y),E=T.clone().lerp(_,b/y),I=y-b;for(let D=0;D<=I;D++)D===0&&b===y?g[b][D]=R:g[b][D]=R.clone().lerp(E,D/I)}for(let b=0;b<y;b++)for(let R=0;R<2*(y-b)-1;R++){let E=Math.floor(R/2);R%2===0?(h(g[b][E+1]),h(g[b+1][E]),h(g[b][E])):(h(g[b][E+1]),h(g[b+1][E+1]),h(g[b+1][E]))}}function c(v){let T=new F;for(let _=0;_<r.length;_+=3)T.x=r[_+0],T.y=r[_+1],T.z=r[_+2],T.normalize().multiplyScalar(v),r[_+0]=T.x,r[_+1]=T.y,r[_+2]=T.z}function d(){let v=new F;for(let T=0;T<r.length;T+=3){v.x=r[T+0],v.y=r[T+1],v.z=r[T+2];let _=m(v)/2/Math.PI+.5,w=p(v)/Math.PI+.5;a.push(_,1-w)}x(),u()}function u(){for(let v=0;v<a.length;v+=6){let T=a[v+0],_=a[v+2],w=a[v+4],y=Math.max(T,_,w),g=Math.min(T,_,w);y>.9&&g<.1&&(T<.2&&(a[v+0]+=1),_<.2&&(a[v+2]+=1),w<.2&&(a[v+4]+=1))}}function h(v){r.push(v.x,v.y,v.z)}function f(v,T){let _=v*3;T.x=t[_+0],T.y=t[_+1],T.z=t[_+2]}function x(){let v=new F,T=new F,_=new F,w=new F,y=new Rt,g=new Rt,b=new Rt;for(let R=0,E=0;R<r.length;R+=9,E+=6){v.set(r[R+0],r[R+1],r[R+2]),T.set(r[R+3],r[R+4],r[R+5]),_.set(r[R+6],r[R+7],r[R+8]),y.set(a[E+0],a[E+1]),g.set(a[E+2],a[E+3]),b.set(a[E+4],a[E+5]),w.copy(v).add(T).add(_).divideScalar(3);let I=m(w);M(y,E+0,v,I),M(g,E+2,T,I),M(b,E+4,_,I)}}function M(v,T,_,w){w<0&&v.x===1&&(a[T]=v.x-1),_.x===0&&_.z===0&&(a[T]=w/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Bs=class i extends na{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},ss=class i extends re{constructor(t=[new Rt(0,-.5),new Rt(.5,0),new Rt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=qt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],d=1/e,u=new F,h=new Rt,f=new F,x=new F,M=new F,m=0,p=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,f.x=p*1,f.y=-m,f.z=p*0,M.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:M.normalize(),l.push(M.x,M.y,M.z);break;default:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,f.x=p*1,f.y=-m,f.z=p*0,x.copy(f),f.x+=M.x,f.y+=M.y,f.z+=M.z,f.normalize(),l.push(f.x,f.y,f.z),M.copy(x)}for(let v=0;v<=e;v++){let T=n+v*d*s,_=Math.sin(T),w=Math.cos(T);for(let y=0;y<=t.length-1;y++){u.x=t[y].x*_,u.y=t[y].y,u.z=t[y].x*w,a.push(u.x,u.y,u.z),h.x=v/e,h.y=y/(t.length-1),o.push(h.x,h.y);let g=l[3*y+0]*_,b=l[3*y+1],R=l[3*y+0]*w;c.push(g,b,R)}}for(let v=0;v<e;v++)for(let T=0;T<t.length-1;T++){let _=T+v*t.length,w=_,y=_+t.length,g=_+t.length+1,b=_+1;r.push(w,y,b),r.push(g,b,y)}this.setIndex(r),this.setAttribute("position",new Tt(a,3)),this.setAttribute("uv",new Tt(o,2)),this.setAttribute("normal",new Tt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Mn=class i extends re{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,d=l+1,u=t/o,h=e/l,f=[],x=[],M=[],m=[];for(let p=0;p<d;p++){let v=p*h-a;for(let T=0;T<c;T++){let _=T*u-r;x.push(_,-v,0),M.push(0,0,1),m.push(T/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<o;v++){let T=v+c*p,_=v+c*(p+1),w=v+1+c*(p+1),y=v+1+c*p;f.push(T,_,y),f.push(_,w,y)}this.setIndex(f),this.setAttribute("position",new Tt(x,3)),this.setAttribute("normal",new Tt(M,3)),this.setAttribute("uv",new Tt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},rs=class i extends re{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],d=[],u=t,h=(e-t)/s,f=new F,x=new Rt;for(let M=0;M<=s;M++){for(let m=0;m<=n;m++){let p=r+m/n*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),x.x=(f.x/e+1)/2,x.y=(f.y/e+1)/2,d.push(x.x,x.y)}u+=h}for(let M=0;M<s;M++){let m=M*(n+1);for(let p=0;p<n;p++){let v=p+m,T=v,_=v+n+1,w=v+n+2,y=v+1;o.push(T,_,y),o.push(_,w,y)}}this.setIndex(o),this.setAttribute("position",new Tt(l,3)),this.setAttribute("normal",new Tt(c,3)),this.setAttribute("uv",new Tt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Nn=class i extends re{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,d=[],u=new F,h=new F,f=[],x=[],M=[],m=[];for(let p=0;p<=n;p++){let v=[],T=p/n,_=a+T*o,w=t*Math.cos(_),y=Math.sqrt(t*t-w*w),g=0;p===0&&a===0?g=.5/e:p===n&&l===Math.PI&&(g=-.5/e);for(let b=0;b<=e;b++){let R=b/e,E=s+R*r;u.x=-y*Math.cos(E),u.y=w,u.z=y*Math.sin(E),x.push(u.x,u.y,u.z),h.copy(u).normalize(),M.push(h.x,h.y,h.z),m.push(R+g,1-T),v.push(c++)}d.push(v)}for(let p=0;p<n;p++)for(let v=0;v<e;v++){let T=d[p][v+1],_=d[p][v],w=d[p+1][v],y=d[p+1][v+1];(p!==0||a>0)&&f.push(T,_,y),(p!==n-1||l<Math.PI)&&f.push(_,w,y)}this.setIndex(f),this.setAttribute("position",new Tt(x,3)),this.setAttribute("normal",new Tt(M,3)),this.setAttribute("uv",new Tt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ci=class i extends re{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],d=[],u=[],h=new F,f=new F,x=new F;for(let M=0;M<=n;M++){let m=a+M/n*o;for(let p=0;p<=s;p++){let v=p/s*r;f.x=(t+e*Math.cos(m))*Math.cos(v),f.y=(t+e*Math.cos(m))*Math.sin(v),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),x.subVectors(f,h).normalize(),d.push(x.x,x.y,x.z),u.push(p/s),u.push(M/n)}}for(let M=1;M<=n;M++)for(let m=1;m<=s;m++){let p=(s+1)*M+m-1,v=(s+1)*(M-1)+m-1,T=(s+1)*(M-1)+m,_=(s+1)*M+m;l.push(p,v,_),l.push(v,T,_)}this.setIndex(l),this.setAttribute("position",new Tt(c,3)),this.setAttribute("normal",new Tt(d,3)),this.setAttribute("uv",new Tt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Ni(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Pc(s))s.isRenderTargetTexture?(Ut("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Pc(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Be(i){let t={};for(let e=0;e<i.length;e++){let n=Ni(i[e]);for(let s in n)t[s]=n[s]}return t}function Pc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function _d(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Cl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Kt.workingColorSpace}var bh={clone:Ni,merge:Be},Md=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ve=class extends qn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Md,this.fragmentShader=Sd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ni(t.uniforms),this.uniformsGroups=_d(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ft().setHex(s.value);break;case"v2":this.uniforms[n].value=new Rt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ne().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ot().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Wt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ia=class extends Ve{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var zs=class extends qn{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ft(16777215),this.specular=new Ft(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nr,this.normalScale=new Rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new He,this.combine=Ys,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Un=class extends qn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nr,this.normalScale=new Rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new He,this.combine=Ys,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},sa=class extends qn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ch,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ra=class extends qn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Yi(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Dr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var hi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},aa=class extends hi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zo,endingEnd:Zo}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ko:r=t,o=2*e-n;break;case Qo:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ko:a=t,l=2*n-e;break;case Qo:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,d=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,d=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,f=this._weightNext,x=(n-e)/(s-e),M=x*x,m=M*x,p=-h*m+2*h*M-h*x,v=(1+h)*m+(-1.5-2*h)*M+(-.5+h)*x+1,T=(-1-f)*m+(1.5+f)*M+.5*x,_=f*m-f*M;for(let w=0;w!==o;++w)r[w]=p*a[d+w]+v*a[c+w]+T*a[l+w]+_*a[u+w];return r}},oa=class extends hi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,d=(n-e)/(s-e),u=1-d;for(let h=0;h!==o;++h)r[h]=a[c+h]*u+a[l+h]*d;return r}},la=class extends hi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ca=class extends hi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,d=this.inTangents,u=this.outTangents;if(!d||!u){let x=(n-e)/(s-e),M=1-x;for(let m=0;m!==o;++m)r[m]=a[c+m]*M+a[l+m]*x;return r}let h=o*2,f=t-1;for(let x=0;x!==o;++x){let M=a[c+x],m=a[l+x],p=f*h+x*2,v=u[p],T=u[p+1],_=t*h+x*2,w=d[_],y=d[_+1],g=Ad(n,e,v,w,s);r[x]=Ah(g,M,T,y,m)}return r}};function Ah(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function bd(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Ad(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Ah(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=bd(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var en=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Yi(e,this.TimeBufferType),this.values=Yi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Yi(t.times,Array),values:Yi(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Dr(t.settings)&&(n.settings={inTangents:Yi(t.settings.inTangents,Array),outTangents:Yi(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new la(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new oa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new aa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ca(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case As:e=this.InterpolantFactoryMethodDiscrete;break;case Zr:e=this.InterpolantFactoryMethodLinear;break;case Or:e=this.InterpolantFactoryMethodSmooth;break;case qo:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ut("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return As;case this.InterpolantFactoryMethodLinear:return Zr;case this.InterpolantFactoryMethodSmooth:return Or;case this.InterpolantFactoryMethodBezier:return qo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Dr(this.settings)&&(Lc(this.settings.inTangents,t),Lc(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Dr(this.settings)&&(Dc(this.settings.inTangents,t),Dc(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Dt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Dt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Dt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Dt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Ku(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Dt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Or,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],d=t[o+1];if(c!==d&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,h=u-n,f=u+n;for(let x=0;x!==n;++x){let M=e[u+x];if(M!==e[h+x]||M!==e[f+x]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,h=a*n;for(let f=0;f!==n;++f)e[h+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Dr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Lc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Dc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}en.prototype.ValueTypeName="";en.prototype.TimeBufferType=Float32Array;en.prototype.ValueBufferType=Float32Array;en.prototype.DefaultInterpolation=Zr;var ui=class extends en{constructor(t,e,n){super(t,e,n)}};ui.prototype.ValueTypeName="bool";ui.prototype.ValueBufferType=Array;ui.prototype.DefaultInterpolation=As;ui.prototype.InterpolantFactoryMethodLinear=void 0;ui.prototype.InterpolantFactoryMethodSmooth=void 0;var ha=class extends en{constructor(t,e,n,s){super(t,e,n,s)}};ha.prototype.ValueTypeName="color";var ua=class extends en{constructor(t,e,n,s){super(t,e,n,s)}};ua.prototype.ValueTypeName="number";var da=class extends hi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let d=c+o;c!==d;c+=4)Oe.slerpFlat(r,0,a,c-o,a,c,l);return r}},ks=class extends en{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new da(this.times,this.values,this.getValueSize(),t)}};ks.prototype.ValueTypeName="quaternion";ks.prototype.InterpolantFactoryMethodSmooth=void 0;var di=class extends en{constructor(t,e,n){super(t,e,n)}};di.prototype.ValueTypeName="string";di.prototype.ValueBufferType=Array;di.prototype.DefaultInterpolation=As;di.prototype.InterpolantFactoryMethodLinear=void 0;di.prototype.InterpolantFactoryMethodSmooth=void 0;var fa=class extends en{constructor(t,e,n,s){super(t,e,n,s)}};fa.prototype.ValueTypeName="vector";var zr={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Nc(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Nc(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Nc(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var pa=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(d){o++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,u){return c.push(d,u),this},this.removeHandler=function(d){let u=c.indexOf(d);return u!==-1&&c.splice(u,2),this},this.getHandler=function(d){for(let u=0,h=c.length;u<h;u+=2){let f=c[u],x=c[u+1];if(f.global&&(f.lastIndex=0),f.test(d))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},wh=new pa,as=class{constructor(t){this.manager=t!==void 0?t:wh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};as.DEFAULT_MATERIAL_NAME="__DEFAULT";var qi=new WeakMap,ma=class extends as{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=zr.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=qi.get(a);u===void 0&&(u=[],qi.set(a,u)),u.push({onLoad:e,onError:s})}return a}let o=ts("img");function l(){d(),e&&e(this);let u=qi.get(this)||[];for(let h=0;h<u.length;h++){let f=u[h];f.onLoad&&f.onLoad(this)}qi.delete(this),r.manager.itemEnd(t)}function c(u){d(),s&&s(u),zr.remove(`image:${t}`);let h=qi.get(this)||[];for(let f=0;f<h.length;f++){let x=h[f];x.onError&&x.onError(u)}qi.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function d(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),zr.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var Gs=class extends as{constructor(t){super(t)}load(t,e,n,s){let r=new Ie,a=new ma(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Hs=class extends Te{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Vs=class extends Hs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Yo=new Wt,Uc=new F,Fc=new F,ga=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Rt(512,512),this.mapType=qe,this.map=null,this.mapPass=null,this.matrix=new Wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new li,this._frameExtents=new Rt(1,1),this._viewportCount=1,this._viewports=[new ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Uc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Uc),Fc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Fc),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Yo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Yo,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===$i||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Yo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Nr=new F,Ur=new Oe,En=new F,Ws=class extends Te{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Wt,this.projectionMatrix=new Wt,this.projectionMatrixInverse=new Wt,this.coordinateSystem=ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Nr,Ur,En),En.x===1&&En.y===1&&En.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Nr,Ur,En.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Nr,Ur,En),En.x===1&&En.y===1&&En.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Nr,Ur,En.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ai=new F,Oc=new Rt,Bc=new Rt,Ge=class extends Ws{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Kr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ao*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Kr*2*Math.atan(Math.tan(Ao*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ai.x,ai.y).multiplyScalar(-t/ai.z),ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ai.x,ai.y).multiplyScalar(-t/ai.z)}getViewSize(t,e){return this.getViewBounds(t,Oc,Bc),e.subVectors(Bc,Oc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ao*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Xs=class extends Ws{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},jo=class extends ga{constructor(){super(new Xs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Js=class extends Hs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.target=new Te,this.shadow=new jo}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Zi=-90,Ki=1,os=class extends Te{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ge(Zi,Ki,t,e);s.layers=this.layers,this.add(s);let r=new Ge(Zi,Ki,t,e);r.layers=this.layers,this.add(r);let a=new Ge(Zi,Ki,t,e);a.layers=this.layers,this.add(a);let o=new Ge(Zi,Ki,t,e);o.layers=this.layers,this.add(o);let l=new Ge(Zi,Ki,t,e);l.layers=this.layers,this.add(l);let c=new Ge(Zi,Ki,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===ln)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===$i)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,d]=this.children,u=t.getRenderTarget(),h=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=M,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,d),t.setRenderTarget(u,h,f),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},xa=class extends Ge{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Rl="\\[\\]\\.:\\/",wd=new RegExp("["+Rl+"]","g"),Il="[^"+Rl+"]",Td="[^"+Rl.replace("\\.","")+"]",Ed=/((?:WC+[\/:])*)/.source.replace("WC",Il),Cd=/(WCOD+)?/.source.replace("WCOD",Td),Rd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Il),Id=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Il),Pd=new RegExp("^"+Ed+Cd+Rd+Id+"$"),Ld=["material","materials","bones","map"],Fr=["__proto__","constructor","prototype"],$o=class{constructor(t,e,n){let s=n||he.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},he=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(wd,"")}static parseTrackName(t){let e=Pd.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ld.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ut("PropertyBinding: No target node found for track: "+this.path+".");return}if(Fr.includes(n)||Fr.includes(e.objectIndex)||Fr.includes(s)||Fr.includes(r)){Dt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Dt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Dt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===c){c=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Dt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Dt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Dt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Dt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Dt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};he.Composite=$o;he.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};he.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};he.prototype.GetterByBindingType=[he.prototype._getValue_direct,he.prototype._getValue_array,he.prototype._getValue_arrayElement,he.prototype._getValue_toArray];he.prototype.SetterByBindingTypeAndVersioning=[[he.prototype._setValue_direct,he.prototype._setValue_direct_setNeedsUpdate,he.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[he.prototype._setValue_array,he.prototype._setValue_array_setNeedsUpdate,he.prototype._setValue_array_setMatrixWorldNeedsUpdate],[he.prototype._setValue_arrayElement,he.prototype._setValue_arrayElement_setNeedsUpdate,he.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[he.prototype._setValue_fromArray,he.prototype._setValue_fromArray_setNeedsUpdate,he.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var J0=new Float32Array(1);var tl=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Pl(i,t,e,n){let s=Dd(n);switch(e){case _l:return i*t;case us:return i*t/s.components*s.byteLength;case Sa:return i*t/s.components*s.byteLength;case mi:return i*t*2/s.components*s.byteLength;case ba:return i*t*2/s.components*s.byteLength;case Ml:return i*t*3/s.components*s.byteLength;case An:return i*t*4/s.components*s.byteLength;case Aa:return i*t*4/s.components*s.byteLength;case Ks:case Qs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case js:case $s:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ta:case Ca:return Math.max(i,16)*Math.max(t,8)/4;case wa:case Ea:return Math.max(i,8)*Math.max(t,8)/2;case Ra:case Ia:case La:case Da:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Pa:case tr:case Na:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ua:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Fa:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Oa:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ba:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case za:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ka:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ga:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ha:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Va:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Wa:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Xa:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ja:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ya:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case qa:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Za:case Ka:case Qa:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ja:case $a:return Math.ceil(i/4)*Math.ceil(t/4)*8;case er:case to:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Dd(i){switch(i){case qe:case gl:return{byteLength:1,components:1};case hs:case xl:case bn:return{byteLength:2,components:1};case _a:case Ma:return{byteLength:2,components:4};case Sn:case ya:case nn:return{byteLength:4,components:1};case vl:case yl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ut("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Yh(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Ud(i){let t=new WeakMap;function e(l,c){let d=l.array,u=l.usage,h=d.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,d,u),l.onUploadCallback();let x;if(d instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)x=i.HALF_FLOAT;else if(d instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)x=i.SHORT;else if(d instanceof Uint32Array)x=i.UNSIGNED_INT;else if(d instanceof Int32Array)x=i.INT;else if(d instanceof Int8Array)x=i.BYTE;else if(d instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:f,type:x,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,d){let u=c.array,h=c.updateRanges;if(i.bindBuffer(d,l),h.length===0)i.bufferSubData(d,0,u);else{h.sort(s);let f=0;for(let x=1;x<h.length;x++){let M=h[f],m=h[x];m.start<=M.start+M.count+1?M.count=Math.max(M.count,m.start+m.count-M.start):(++f,h[f]=m)}h.length=f+1;for(let x=0,M=h.length;x<M;x++){let m=h[x];i.bufferSubData(d,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let d=t.get(l);if(d===void 0)t.set(l,e(l,c));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,l,c),d.version=l.version}}return{get:r,remove:a,update:o}}var Fd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Od=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Bd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hd=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Vd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wd=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Xd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Yd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qd=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Zd=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Kd=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Qd=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,jd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$d=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ef=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,nf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,sf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,rf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,af=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,of=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,lf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,uf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,df="gl_FragColor = linearToOutputTexel( gl_FragColor );",ff=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,mf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,gf=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,xf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,yf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_f=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bf=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Af=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Tf=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ef=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Cf=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Rf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,If=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Pf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lf=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Df=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Nf=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Uf=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Ff=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Of=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bf=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,zf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,kf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Jf=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Kf=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Qf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jf=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,$f=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,ep=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,np=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ip=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,rp=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,ap=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,op=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,lp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,up=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,dp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,pp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,yp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,_p=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Mp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Sp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bp=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Ap=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wp=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Tp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ep=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Rp=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ip=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Pp=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Lp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Dp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Np=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Up=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Fp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Op=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zp=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Vp=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Wp=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Xp=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Jp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Yp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qp=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Zp=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Kp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Qp=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,jp=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,$p=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,tm=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,em=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,nm=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,im=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,sm=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,rm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,am=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,om=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,lm=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,cm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,hm=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,um=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,dm=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,fm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,pm=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,mm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Vt={alphahash_fragment:Fd,alphahash_pars_fragment:Od,alphamap_fragment:Bd,alphamap_pars_fragment:zd,alphatest_fragment:kd,alphatest_pars_fragment:Gd,aomap_fragment:Hd,aomap_pars_fragment:Vd,batching_pars_vertex:Wd,batching_vertex:Xd,begin_vertex:Jd,beginnormal_vertex:Yd,bsdfs:qd,iridescence_fragment:Zd,bumpmap_pars_fragment:Kd,clipping_planes_fragment:Qd,clipping_planes_pars_fragment:jd,clipping_planes_pars_vertex:$d,clipping_planes_vertex:tf,color_fragment:ef,color_pars_fragment:nf,color_pars_vertex:sf,color_vertex:rf,common:af,defaultnormal_vertex:of,displacementmap_pars_vertex:lf,displacementmap_vertex:cf,emissivemap_fragment:hf,emissivemap_pars_fragment:uf,colorspace_fragment:df,colorspace_pars_fragment:ff,envmap_fragment:pf,envmap_common_pars_fragment:mf,envmap_pars_fragment:gf,envmap_pars_vertex:xf,envmap_physical_pars_fragment:Cf,envmap_vertex:vf,fog_vertex:yf,fog_pars_vertex:_f,fog_fragment:Mf,fog_pars_fragment:Sf,gradientmap_pars_fragment:bf,lightmap_pars_fragment:Af,lights_lambert_fragment:wf,lights_lambert_pars_fragment:Tf,lights_pars_begin:Ef,lights_toon_fragment:Rf,lights_toon_pars_fragment:If,lights_phong_fragment:Pf,lights_phong_pars_fragment:Lf,lights_physical_fragment:Df,lights_physical_pars_fragment:Nf,lights_fragment_begin:Uf,lights_fragment_maps:Ff,lights_fragment_end:Of,lightprobes_pars_fragment:Bf,logdepthbuf_fragment:zf,logdepthbuf_pars_fragment:kf,logdepthbuf_pars_vertex:Gf,logdepthbuf_vertex:Hf,map_fragment:Vf,map_pars_fragment:Wf,map_particle_fragment:Xf,map_particle_pars_fragment:Jf,metalnessmap_fragment:Yf,metalnessmap_pars_fragment:qf,morphinstance_vertex:Zf,morphcolor_vertex:Kf,morphnormal_vertex:Qf,morphtarget_pars_vertex:jf,morphtarget_vertex:$f,normal_fragment_begin:tp,normal_fragment_maps:ep,normal_pars_fragment:np,normal_pars_vertex:ip,normal_vertex:sp,normalmap_pars_fragment:rp,clearcoat_normal_fragment_begin:ap,clearcoat_normal_fragment_maps:op,clearcoat_pars_fragment:lp,iridescence_pars_fragment:cp,opaque_fragment:hp,packing:up,premultiplied_alpha_fragment:dp,project_vertex:fp,dithering_fragment:pp,dithering_pars_fragment:mp,roughnessmap_fragment:gp,roughnessmap_pars_fragment:xp,shadowmap_pars_fragment:vp,shadowmap_pars_vertex:yp,shadowmap_vertex:_p,shadowmask_pars_fragment:Mp,skinbase_vertex:Sp,skinning_pars_vertex:bp,skinning_vertex:Ap,skinnormal_vertex:wp,specularmap_fragment:Tp,specularmap_pars_fragment:Ep,tonemapping_fragment:Cp,tonemapping_pars_fragment:Rp,transmission_fragment:Ip,transmission_pars_fragment:Pp,uv_pars_fragment:Lp,uv_pars_vertex:Dp,uv_vertex:Np,worldpos_vertex:Up,background_vert:Fp,background_frag:Op,backgroundCube_vert:Bp,backgroundCube_frag:zp,cube_vert:kp,cube_frag:Gp,depth_vert:Hp,depth_frag:Vp,distance_vert:Wp,distance_frag:Xp,equirect_vert:Jp,equirect_frag:Yp,linedashed_vert:qp,linedashed_frag:Zp,meshbasic_vert:Kp,meshbasic_frag:Qp,meshlambert_vert:jp,meshlambert_frag:$p,meshmatcap_vert:tm,meshmatcap_frag:em,meshnormal_vert:nm,meshnormal_frag:im,meshphong_vert:sm,meshphong_frag:rm,meshphysical_vert:am,meshphysical_frag:om,meshtoon_vert:lm,meshtoon_frag:cm,points_vert:hm,points_frag:um,shadow_vert:dm,shadow_frag:fm,sprite_vert:pm,sprite_frag:mm},ar=class extends $e{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ns(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new cn(5,5,5),r=new Ve({name:"CubemapFromEquirect",uniforms:Ni(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:We,blending:Pi});r.uniforms.tEquirect.value=e;let a=new Jt(s,r),o=e.minFilter;return e.minFilter===Qn&&(e.minFilter=Le),new os(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},so=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new os(1,10,null),this._boxMesh=new Jt(new cn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Kn||t.mapping===pi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Eh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Th(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Eh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Th(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ro(i,t,e){return new ar(i,{minFilter:Qn,generateMipmaps:t,type:bn,colorSpace:ws,depthBuffer:e})}function fs(i,t,e){return new Ve({name:i,uniforms:t,vertexShader:Vt.cube_vert,fragmentShader:e,side:We,blending:Pi,depthTest:!1,depthWrite:!1})}function Th(i){return fs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Eh(i){return fs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var gm=256,Ch=256,xm=512,Nl=class{constructor(t){this._cubeMapGenerator=new so(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(eo(6/r),16),gm),o=Math.min(2*a,Ch),l=2/o,c=2/a,d=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ro(a,!1,!1),n.texture.minFilter=Le);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=vm());let h=this._blurMaterial.uniforms;return h.envMap.value=u.texture,h.falloff.value=-.5/(d*d),h.level.value=Math.log2(u.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*d/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Kn||t.mapping===pi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(eo(s),Ch),xm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ro(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function vm(){return fs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var mt={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ot}},envmap:{envMap:{value:null},envMapRotation:{value:new Ot},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ot},normalScale:{value:new Rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0},uvTransform:{value:new Ot}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new Rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}}},zn={basic:{uniforms:Be([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.fog]),vertexShader:Vt.meshbasic_vert,fragmentShader:Vt.meshbasic_frag},lambert:{uniforms:Be([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Ft(0)},envMapIntensity:{value:1}}]),vertexShader:Vt.meshlambert_vert,fragmentShader:Vt.meshlambert_frag},phong:{uniforms:Be([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphong_vert,fragmentShader:Vt.meshphong_frag},standard:{uniforms:Be([mt.common,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.roughnessmap,mt.metalnessmap,mt.fog,mt.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag},toon:{uniforms:Be([mt.common,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.gradientmap,mt.fog,mt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Vt.meshtoon_vert,fragmentShader:Vt.meshtoon_frag},matcap:{uniforms:Be([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,{matcap:{value:null}}]),vertexShader:Vt.meshmatcap_vert,fragmentShader:Vt.meshmatcap_frag},points:{uniforms:Be([mt.points,mt.fog]),vertexShader:Vt.points_vert,fragmentShader:Vt.points_frag},dashed:{uniforms:Be([mt.common,mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Vt.linedashed_vert,fragmentShader:Vt.linedashed_frag},depth:{uniforms:Be([mt.common,mt.displacementmap]),vertexShader:Vt.depth_vert,fragmentShader:Vt.depth_frag},normal:{uniforms:Be([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,{opacity:{value:1}}]),vertexShader:Vt.meshnormal_vert,fragmentShader:Vt.meshnormal_frag},sprite:{uniforms:Be([mt.sprite,mt.fog]),vertexShader:Vt.sprite_vert,fragmentShader:Vt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Vt.background_vert,fragmentShader:Vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ot}},vertexShader:Vt.backgroundCube_vert,fragmentShader:Vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Vt.cube_vert,fragmentShader:Vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Vt.equirect_vert,fragmentShader:Vt.equirect_frag},distance:{uniforms:Be([mt.common,mt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Vt.distance_vert,fragmentShader:Vt.distance_frag},shadow:{uniforms:Be([mt.lights,mt.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:Vt.shadow_vert,fragmentShader:Vt.shadow_frag}};zn.physical={uniforms:Be([zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ot},clearcoatNormalScale:{value:new Rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ot},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ot},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ot},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ot},transmissionSamplerSize:{value:new Rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ot},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ot},anisotropyVector:{value:new Rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ot}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag};var no={r:0,b:0,g:0},ym=new Wt,qh=new Ot;qh.set(-1,0,0,0,1,0,0,0,1);function _m(i,t,e,n,s,r){let a=new Ft(0),o=s===!0?0:1,l,c,d=null,u=0,h=null,f=new WeakMap,x=null;function M(w){let y=w.isScene===!0?w.background:null;if(y&&y.isTexture){let g=y.mapping;(g===Kn||g===pi||g===qs||g===Zs)&&w.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=m(w):y=t.get(y)}return y}function m(w){let y=w.background,g=f.get(w);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},f.set(w,g));let b=w.backgroundBlurriness;if(g.texture!==y||g.version!==y.pmremVersion||g.blurriness!==b){let R=y.image;if(!(R&&(y.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;x===null&&(x=new Nl(i)),g.renderTarget=x.fromTexture(y,b,g.renderTarget),g.texture!==y&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),y.addEventListener("dispose",g.onTextureDispose),g.texture=y),g.version=y.pmremVersion,g.blurriness=b}return g.renderTarget.texture}function p(w){let y=!1,g=M(w);g===null?T(a,o):g&&g.isColor&&(T(g,1),y=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(w,y){let g=M(y);g&&g.isCubeTexture?(c===void 0&&(c=new Jt(new cn(1,1,1),new Ve({name:"BackgroundCubeMaterial",uniforms:Ni(zn.backgroundCube.uniforms),vertexShader:zn.backgroundCube.vertexShader,fragmentShader:zn.backgroundCube.fragmentShader,side:We,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,R,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ym.makeRotationFromEuler(y.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(qh),c.material.toneMapped=Kt.getTransfer(g.colorSpace)!==ee,(d!==g||u!==g.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,d=g,u=g.version,h=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new Jt(new Mn(2,2),new Ve({name:"BackgroundMaterial",uniforms:Ni(zn.background.uniforms),vertexShader:zn.background.vertexShader,fragmentShader:zn.background.fragmentShader,side:fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=Kt.getTransfer(g.colorSpace)!==ee,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(d!==g||u!==g.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,d=g,u=g.version,h=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function T(w,y){w.getRGB(no,Cl(i)),e.buffers.color.setClear(no.r,no.g,no.b,y,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(w,y=1){a.set(w),o=y,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,T(a,o)},render:p,addToRenderList:v,dispose:_}}function Mm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(I,D,L,O,G){let Y=!1,H=u(I,O,L,D);r!==H&&(r=H,c(r.object)),Y=f(I,O,L,G),Y&&x(I,O,L,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,_(I,D,L,O),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function d(I){return i.deleteVertexArray(I)}function u(I,D,L,O){let G=O.wireframe===!0,Y=n[D.id];Y===void 0&&(Y={},n[D.id]=Y);let H=I.isInstancedMesh===!0?I.id:0,Q=Y[H];Q===void 0&&(Q={},Y[H]=Q);let W=Q[L.id];W===void 0&&(W={},Q[L.id]=W);let j=W[G];return j===void 0&&(j=h(l()),W[G]=j),j}function h(I){let D=[],L=[],O=[];for(let G=0;G<e;G++)D[G]=0,L[G]=0,O[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:L,attributeDivisors:O,object:I,attributes:{},index:null}}function f(I,D,L,O){let G=r.attributes,Y=D.attributes,H=0,Q=L.getAttributes();for(let W in Q)if(Q[W].location>=0){let gt=G[W],vt=Y[W];if(vt===void 0&&(W==="instanceMatrix"&&I.instanceMatrix&&(vt=I.instanceMatrix),W==="instanceColor"&&I.instanceColor&&(vt=I.instanceColor)),gt===void 0||gt.attribute!==vt||vt&&gt.data!==vt.data)return!0;H++}return r.attributesNum!==H||r.index!==O}function x(I,D,L,O){let G={},Y=D.attributes,H=0,Q=L.getAttributes();for(let W in Q)if(Q[W].location>=0){let gt=Y[W];gt===void 0&&(W==="instanceMatrix"&&I.instanceMatrix&&(gt=I.instanceMatrix),W==="instanceColor"&&I.instanceColor&&(gt=I.instanceColor));let vt={};vt.attribute=gt,gt&&gt.data&&(vt.data=gt.data),G[W]=vt,H++}r.attributes=G,r.attributesNum=H,r.index=O}function M(){let I=r.newAttributes;for(let D=0,L=I.length;D<L;D++)I[D]=0}function m(I){p(I,0)}function p(I,D){let L=r.newAttributes,O=r.enabledAttributes,G=r.attributeDivisors;L[I]=1,O[I]===0&&(i.enableVertexAttribArray(I),O[I]=1),G[I]!==D&&(i.vertexAttribDivisor(I,D),G[I]=D)}function v(){let I=r.newAttributes,D=r.enabledAttributes;for(let L=0,O=D.length;L<O;L++)D[L]!==I[L]&&(i.disableVertexAttribArray(L),D[L]=0)}function T(I,D,L,O,G,Y,H){H===!0?i.vertexAttribIPointer(I,D,L,G,Y):i.vertexAttribPointer(I,D,L,O,G,Y)}function _(I,D,L,O){M();let G=O.attributes,Y=L.getAttributes(),H=D.defaultAttributeValues;for(let Q in Y){let W=Y[Q];if(W.location>=0){let j=G[Q];if(j===void 0&&(Q==="instanceMatrix"&&I.instanceMatrix&&(j=I.instanceMatrix),Q==="instanceColor"&&I.instanceColor&&(j=I.instanceColor)),j!==void 0){let gt=j.normalized,vt=j.itemSize,Gt=t.get(j);if(Gt===void 0)continue;let Z=Gt.buffer,ut=Gt.type,yt=Gt.bytesPerElement,dt=ut===i.INT||ut===i.UNSIGNED_INT||j.gpuType===ya;if(j.isInterleavedBufferAttribute){let nt=j.data,It=nt.isInterleavedBuffer===!0?nt.stride:nt.itemSize,ue=j.offset;if(nt.isInstancedInterleavedBuffer||nt.isInstancedBufferAttribute){for(let Et=0;Et<W.locationSize;Et++)p(W.location+Et,nt.meshPerAttribute);I.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let Et=0;Et<W.locationSize;Et++)m(W.location+Et);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let Et=0;Et<W.locationSize;Et++)T(W.location+Et,vt/W.locationSize,ut,gt,It*yt,(ue+vt/W.locationSize*Et)*yt,dt)}else{if(j.isInstancedBufferAttribute){for(let nt=0;nt<W.locationSize;nt++)p(W.location+nt,j.meshPerAttribute);I.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let nt=0;nt<W.locationSize;nt++)m(W.location+nt);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let nt=0;nt<W.locationSize;nt++)T(W.location+nt,vt/W.locationSize,ut,gt,vt*yt,vt/W.locationSize*nt*yt,dt)}}else if(H!==void 0){let gt=H[Q];if(gt!==void 0)switch(gt.length){case 2:i.vertexAttrib2fv(W.location,gt);break;case 3:i.vertexAttrib3fv(W.location,gt);break;case 4:i.vertexAttrib4fv(W.location,gt);break;default:i.vertexAttrib1fv(W.location,gt)}}}}v()}function w(){R();for(let I in n){let D=n[I];for(let L in D){let O=D[L];for(let G in O){let Y=O[G];for(let H in Y)d(Y[H].object),delete Y[H];delete O[G]}}delete n[I]}}function y(I){if(n[I.id]===void 0)return;let D=n[I.id];for(let L in D){let O=D[L];for(let G in O){let Y=O[G];for(let H in Y)d(Y[H].object),delete Y[H];delete O[G]}}delete n[I.id]}function g(I){for(let D in n){let L=n[D];for(let O in L){let G=L[O];if(G[I.id]===void 0)continue;let Y=G[I.id];for(let H in Y)d(Y[H].object),delete Y[H];delete G[I.id]}}}function b(I){for(let D in n){let L=n[D],O=I.isInstancedMesh===!0?I.id:0,G=L[O];if(G!==void 0){for(let Y in G){let H=G[Y];for(let Q in H)d(H[Q].object),delete H[Q];delete G[Y]}delete L[O],Object.keys(L).length===0&&delete n[D]}}}function R(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:E,dispose:w,releaseStatesOfGeometry:y,releaseStatesOfObject:b,releaseStatesOfProgram:g,initAttributes:M,enableAttribute:m,disableUnusedAttributes:v}}function Sm(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,d){d!==0&&(i.drawArraysInstanced(n,l,c,d),e.update(c,n,d))}function o(l,c,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,d);let h=0;for(let f=0;f<d;f++)h+=c[f];e.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function bm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==An&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let b=g===bn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==qe&&g!==nn&&!b&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",d=l(c);d!==c&&(Ut("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Ut("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Ut("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:x,maxTextureSize:M,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:T,maxFragmentUniforms:_,maxSamples:w,samples:y}}function Am(i){let t=this,e=null,n=0,s=!1,r=!1,a=new yn,o=new Ot,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let f=u.length!==0||h||n!==0||s;return s=h,n=u.length,f},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,h){e=d(u,h,0)},this.setState=function(u,h,f){let x=u.clippingPlanes,M=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||x===null||x.length===0||r&&!m)r?d(null):c();else{let v=r?0:n,T=v*4,_=p.clippingState||null;l.value=_,_=d(x,h,T,f);for(let w=0;w!==T;++w)_[w]=e[w];p.clippingState=_,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(u,h,f,x){let M=u!==null?u.length:0,m=null;if(M!==0){if(m=l.value,x!==!0||m===null){let p=f+M*4,v=h.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let T=0,_=f;T!==M;++T,_+=4)a.copy(u[T]).applyMatrix4(v,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,m}}var Rh=256,wm=3,Tm=20,Zh=256,Kh=16,Em=3,Cm=new F,Rm=new Ft,ao=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new so(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Cm}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),d=this._getSourceTarget(!0);e>0&&(d.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,x=l.autoClearStencil,M=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(t.background=l.getClearColor(Rm));let m=new os(n,s,d);return m.position.copy(o),m.update(l,t),l.autoClear=u,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=x,t.background=M,e>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Rh,eo(t))}_fromTexture(t,e){t.mapping===Kn||t.mapping===pi?this._setSize(t.image.length===0?Rh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=ro(t,!1,!1),n=Math.log2(t)-wm;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ro(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Im(),this._integrationMaterial=Pm());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Kh);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Em)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Zh*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Lm());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Im(){return fs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Zh}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Pm(){return fs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Kh}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Lm(){return fs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Tm}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Dm(i){let t=new WeakMap,e=new WeakMap,n=null;function s(h,f=!1){return h==null?null:f?a(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===qs||f===Zs)if(t.has(h)){let x=t.get(h).texture;return o(x,h.mapping)}else{let x=h.image;if(x&&x.height>0){let M=new ar(x.height);return M.fromEquirectangularTexture(i,h),t.set(h,M),h.addEventListener("dispose",c),o(M.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,x=f===qs||f===Zs,M=f===Kn||f===pi;if(x||M){let m=e.get(h),p=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return n===null&&(n=new ao(i)),m=x?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),m.texture;if(m!==void 0)return m.texture;{let v=h.image;return x&&v&&v.height>0||M&&v&&l(v)?(n===null&&(n=new ao(i)),m=x?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),h.addEventListener("dispose",d),m.texture):null}}}return h}function o(h,f){return f===qs?h.mapping=Kn:f===Zs&&(h.mapping=pi),h}function l(h){let f=0,x=6;for(let M=0;M<x;M++)h[M]!==void 0&&f++;return f===x}function c(h){let f=h.target;f.removeEventListener("dispose",c);let x=t.get(f);x!==void 0&&(t.delete(f),x.dispose())}function d(h){let f=h.target;f.removeEventListener("dispose",d);let x=e.get(f);x!==void 0&&(e.delete(f),x.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Nm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Rn("WebGLRenderer: "+n+" extension not supported."),s}}}function Um(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){l(x.target)}function l(x){x.index!==null&&t.remove(x.index);for(let m in x.attributes)t.remove(x.attributes[m]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let M=r.get(x);M&&(t.remove(M),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function c(x,M){return s[M.id]!==void 0||(M.addEventListener("dispose",o),s[M.id]=new WeakRef(M),a.register(M,M.id,M),e.memory.geometries++),M}function d(x){let M=x.attributes;for(let m in M)t.update(M[m],i.ARRAY_BUFFER)}function u(x){let M=x.index,m=x.attributes.position,p=0;if(m===void 0)return;let v=M!==null?M.count:m.count-1,T=m.count>=65535?Ls:Ps,_=new T(Math.ceil(v/3)*6,1),w=_.array;if(M!==null){let g=M.array;p=M.version;for(let b=0,R=0;b<v;b+=3){let E=g[b+0],I=g[b+1],D=g[b+2];w[R++]=E,w[R++]=I,w[R++]=I,w[R++]=D,w[R++]=D,w[R++]=E}}else{p=m.version;for(let g=0,b=0;g<v;g+=3){let R=g+0,E=g+1,I=g+2;w[b++]=R,w[b++]=E,w[b++]=E,w[b++]=I,w[b++]=I,w[b++]=R}}_.version=p;let y=r.get(x);y&&t.remove(y),r.set(x,_)}function h(x){let M=r.get(x);if(M){let m=x.index;m!==null&&M.version<m.version&&u(x)}else u(x);return r.get(x)}function f(){for(let x in s){let M=s[x].deref();M!==void 0&&l(M)}}return{get:c,update:d,getWireframeAttribute:h,dispose:f}}function Fm(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,h){i.drawElements(n,h,r,u*a),e.update(h,n,1)}function c(u,h,f){f!==0&&(i.drawElementsInstanced(n,h,r,u*a,f),e.update(h,n,f))}function d(u,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,u,0,f);let M=0;for(let m=0;m<f;m++)M+=h[m];e.update(M,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function Om(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Dt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Bm(i,t,e){let n=new WeakMap,s=new ne;function r(a,o,l){let c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=d!==void 0?d.length:0,h=n.get(o);if(h===void 0||h.count!==u){let R=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",R)};h!==void 0&&h.texture.dispose();let f=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],T=0;f===!0&&(T=1),x===!0&&(T=2),M===!0&&(T=3);let _=o.attributes.position.count*T,w=1;_>t.maxTextureSize&&(w=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let y=new Float32Array(_*w*4*u),g=new Es(y,_,w,u);g.type=nn,g.needsUpdate=!0;let b=T*4;for(let E=0;E<u;E++){let I=m[E],D=p[E],L=v[E],O=_*w*4*E;for(let G=0;G<I.count;G++){let Y=G*b;f===!0&&(s.fromBufferAttribute(I,G),y[O+Y+0]=s.x,y[O+Y+1]=s.y,y[O+Y+2]=s.z,y[O+Y+3]=0),x===!0&&(s.fromBufferAttribute(D,G),y[O+Y+4]=s.x,y[O+Y+5]=s.y,y[O+Y+6]=s.z,y[O+Y+7]=0),M===!0&&(s.fromBufferAttribute(L,G),y[O+Y+8]=s.x,y[O+Y+9]=s.y,y[O+Y+10]=s.z,y[O+Y+11]=L.itemSize===4?s.w:1)}}h={count:u,texture:g,size:new Rt(_,w)},n.set(o,h),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let M=0;M<c.length;M++)f+=c[M];let x=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function zm(i,t,e,n,s){let r=new WeakMap;function a(c){let d=s.render.frame,u=c.geometry,h=t.get(c,u);if(r.get(h)!==d&&(t.update(h),r.set(h,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==d&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,d))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==d&&(f.update(),r.set(f,d))}return h}function o(){r=new WeakMap}function l(c){let d=c.target;d.removeEventListener("dispose",l),n.releaseStatesOfObject(d),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:a,dispose:o}}var km={[ol]:"LINEAR_TONE_MAPPING",[ll]:"REINHARD_TONE_MAPPING",[cl]:"CINEON_TONE_MAPPING",[hl]:"ACES_FILMIC_TONE_MAPPING",[dl]:"AGX_TONE_MAPPING",[fl]:"NEUTRAL_TONE_MAPPING",[ul]:"CUSTOM_TONE_MAPPING"};function Gm(i,t,e,n,s,r){let a=new $e(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,d=new re;d.setAttribute("position",new Tt([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new Tt([0,2,0,0,2,0],2));let u=new ia({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new Jt(d,u),f=new Xs(-1,1,1,-1,0,1),x=null,M=null,m=!1,p,v=null,T=[],_=!1,w=performance.now();this.setSize=function(y,g){a.setSize(y,g),o!==null&&o.setSize(y,g),l!==null&&l.setSize(y,g);for(let b=0;b<T.length;b++){let R=T[b];R.setSize&&R.setSize(y,g)}},this.setEffects=function(y){T=y,_=T.length>0&&T[0].isRenderPass===!0;let g=a.width,b=a.height;T.length>0&&o===null&&(o=new $e(g,b,{type:bn,depthBuffer:!1,stencilBuffer:!1}),l=new $e(g,b,{type:bn,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&T.some(E=>E.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&c===null&&(c=new Zn(g,b),r===!0&&(c.format=On,c.type=Di)),a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let E=0;E<T.length;E++){let I=T[E];I.setSize&&I.setSize(g,b),R&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(y,g){if(m||y.toneMapping===Fn&&T.length===0)return!1;if(v=g,g!==null){let b=g.width,R=g.height;(a.width!==b||a.height!==R)&&this.setSize(b,R)}return _===!1&&y.setRenderTarget(a),p=y.toneMapping,y.toneMapping=Fn,!0},this.hasRenderPass=function(){return _},this.end=function(y){y.toneMapping=p,m=!0;let g=performance.now(),b=(g-w)/1e3;w=g;let R=a,E=o;for(let I=0;I<T.length;I++){let D=T[I];D.enabled!==!1&&(D.render(y,E,R,b),D.needsSwap!==!1&&(R=E,E=E===o?l:o))}if(x!==y.outputColorSpace||M!==y.toneMapping){x=y.outputColorSpace,M=y.toneMapping,u.defines={},Kt.getTransfer(x)===ee&&(u.defines.SRGB_TRANSFER="");let I=km[M];I&&(u.defines[I]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=R.texture,y.setRenderTarget(v),y.render(h,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),d.dispose(),u.dispose()}}var Qh=new Ie,jh=new Zn(1,1),$h=new Us(1),tu=new Es,eu=new $r,nu=new Ns,Ih=[],Ph=[],Lh=new Float32Array(16),Dh=new Float32Array(9),Nh=new Float32Array(4);function ps(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ih[s];if(r===void 0&&(r=new Float32Array(s),Ih[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ee(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ce(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function lo(i,t){let e=Ph[t];e===void 0&&(e=new Int32Array(t),Ph[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Hm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Vm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;i.uniform2fv(this.addr,t),Ce(e,t)}}function Wm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ee(e,t))return;i.uniform3fv(this.addr,t),Ce(e,t)}}function Xm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;i.uniform4fv(this.addr,t),Ce(e,t)}}function Jm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ce(e,t)}else{if(Ee(e,n))return;Nh.set(n),i.uniformMatrix2fv(this.addr,!1,Nh),Ce(e,n)}}function Ym(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ce(e,t)}else{if(Ee(e,n))return;Dh.set(n),i.uniformMatrix3fv(this.addr,!1,Dh),Ce(e,n)}}function qm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ce(e,t)}else{if(Ee(e,n))return;Lh.set(n),i.uniformMatrix4fv(this.addr,!1,Lh),Ce(e,n)}}function Zm(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Km(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;i.uniform2iv(this.addr,t),Ce(e,t)}}function Qm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ee(e,t))return;i.uniform3iv(this.addr,t),Ce(e,t)}}function jm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;i.uniform4iv(this.addr,t),Ce(e,t)}}function $m(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function tg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;i.uniform2uiv(this.addr,t),Ce(e,t)}}function eg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ee(e,t))return;i.uniform3uiv(this.addr,t),Ce(e,t)}}function ng(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;i.uniform4uiv(this.addr,t),Ce(e,t)}}function co(i){return i.version===0&&(i.compareFunction=Al,i.needsUpdate=!0),i}function ig(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=co(jh):r=Qh,e.setTexture2D(t||r,s)}function sg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||eu,s)}function rg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=co($h):r=nu,e.setTextureCube(t||r,s)}function ag(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||tu,s)}function og(i){switch(i){case 5126:return Hm;case 35664:return Vm;case 35665:return Wm;case 35666:return Xm;case 35674:return Jm;case 35675:return Ym;case 35676:return qm;case 5124:case 35670:return Zm;case 35667:case 35671:return Km;case 35668:case 35672:return Qm;case 35669:case 35673:return jm;case 5125:return $m;case 36294:return tg;case 36295:return eg;case 36296:return ng;case 35678:case 36198:case 36298:case 36306:case 35682:return ig;case 35679:case 36299:case 36307:return sg;case 35680:case 36300:case 36308:case 36293:return rg;case 36289:case 36303:case 36311:case 36292:return ag}}function lg(i,t){i.uniform1fv(this.addr,t)}function cg(i,t){let e=ps(t,this.size,2);i.uniform2fv(this.addr,e)}function hg(i,t){let e=ps(t,this.size,3);i.uniform3fv(this.addr,e)}function ug(i,t){let e=ps(t,this.size,4);i.uniform4fv(this.addr,e)}function dg(i,t){let e=ps(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function fg(i,t){let e=ps(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function pg(i,t){let e=ps(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function mg(i,t){i.uniform1iv(this.addr,t)}function gg(i,t){i.uniform2iv(this.addr,t)}function xg(i,t){i.uniform3iv(this.addr,t)}function vg(i,t){i.uniform4iv(this.addr,t)}function yg(i,t){i.uniform1uiv(this.addr,t)}function _g(i,t){i.uniform2uiv(this.addr,t)}function Mg(i,t){i.uniform3uiv(this.addr,t)}function Sg(i,t){i.uniform4uiv(this.addr,t)}function bg(i,t,e){let n=this.cache,s=t.length,r=lo(e,s);Ee(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=co(jh):a=Qh;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Ag(i,t,e){let n=this.cache,s=t.length,r=lo(e,s);Ee(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||eu,r[a])}function wg(i,t,e){let n=this.cache,s=t.length,r=lo(e,s);Ee(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=co($h):a=nu;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Tg(i,t,e){let n=this.cache,s=t.length,r=lo(e,s);Ee(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||tu,r[a])}function Eg(i){switch(i){case 5126:return lg;case 35664:return cg;case 35665:return hg;case 35666:return ug;case 35674:return dg;case 35675:return fg;case 35676:return pg;case 5124:case 35670:return mg;case 35667:case 35671:return gg;case 35668:case 35672:return xg;case 35669:case 35673:return vg;case 5125:return yg;case 36294:return _g;case 36295:return Mg;case 36296:return Sg;case 35678:case 36198:case 36298:case 36306:case 35682:return bg;case 35679:case 36299:case 36307:return Ag;case 35680:case 36300:case 36308:case 36293:return wg;case 36289:case 36303:case 36311:case 36292:return Tg}}var Ul=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=og(e.type)}},Fl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Eg(e.type)}},Ol=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Ll=/(\w+)(\])?(\[|\.)?/g;function Uh(i,t){i.seq.push(t),i.map[t.id]=t}function Cg(i,t,e){let n=i.name,s=n.length;for(Ll.lastIndex=0;;){let r=Ll.exec(n),a=Ll.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Uh(e,c===void 0?new Ul(o,i,t):new Fl(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Ol(o),Uh(e,u)),e=u}}}var ds=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Cg(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Fh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Rg=37297,Ig=0;function Pg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Oh=new Ot;function Lg(i){Kt._getMatrix(Oh,Kt.workingColorSpace,i);let t=`mat3( ${Oh.elements.map(e=>e.toFixed(4))} )`;switch(Kt.getTransfer(i)){case Ts:return[t,"LinearTransferOETF"];case ee:return[t,"sRGBTransferOETF"];default:return Ut("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Bh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Pg(i.getShaderSource(t),o)}else return r}function Dg(i,t){let e=Lg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ng={[ol]:"Linear",[ll]:"Reinhard",[cl]:"Cineon",[hl]:"ACESFilmic",[dl]:"AgX",[fl]:"Neutral",[ul]:"Custom"};function Ug(i,t){let e=Ng[t];return e===void 0?(Ut("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var io=new F;function Fg(){Kt.getLuminanceCoefficients(io);let i=io.x.toFixed(4),t=io.y.toFixed(4),e=io.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Og(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(rr).join(`
`)}function Bg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function zg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function rr(i){return i!==""}function zh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function kh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var kg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bl(i){return i.replace(kg,Gg)}function Gg(i,t){let e=Vt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Bl(e)}var Hg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gh(i){return i.replace(Hg,Vg)}function Vg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Hh(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Wg={[Ii]:"SHADOWMAP_TYPE_PCF",[ls]:"SHADOWMAP_TYPE_VSM"};function Xg(i){return Wg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Jg={[pi]:"ENVMAP_MODE_REFRACTION"};function Yg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Jg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var qg={[Ys]:"ENVMAP_BLENDING_MULTIPLY",[ah]:"ENVMAP_BLENDING_MIX",[oh]:"ENVMAP_BLENDING_ADD"};function Zg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":qg[i.combine]||"ENVMAP_BLENDING_NONE"}function Kg(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Xg(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=Yg(e),u=Zg(e),h=Og(e),f=Bg(r),x=s.createProgram(),M,m,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(rr).join(`
`),M.length>0&&(M+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(rr).join(`
`),m.length>0&&(m+=`
`)):(M=[Hh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(rr).join(`
`),m=[Hh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Fn?"#define TONE_MAPPING":"",e.toneMapping!==Fn?Vt.tonemapping_pars_fragment:"",e.toneMapping!==Fn?Ug("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Vt.colorspace_pars_fragment,Dg("linearToOutputTexel",e.outputColorSpace),Fg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(rr).join(`
`)),a=Bl(a),a=zh(a,e),a=kh(a,e),o=Bl(o),o=zh(o,e),o=kh(o,e),a=Gh(a),o=Gh(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,M=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,m=["#define varying in",e.glslVersion===wl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===wl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=p+M+a,T=p+m+o,_=Fh(s,s.VERTEX_SHADER,v),w=Fh(s,s.FRAGMENT_SHADER,T);s.attachShader(x,_),s.attachShader(x,w),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function y(E){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(x)||"",D=s.getShaderInfoLog(_)||"",L=s.getShaderInfoLog(w)||"",O=I.trim(),G=D.trim(),Y=L.trim(),H=!0,Q=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,_,w);else{let W=Bh(s,_,"vertex"),j=Bh(s,w,"fragment");Dt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+O+`
`+W+`
`+j)}else O!==""?Ut("WebGLProgram: Program Info Log:",O):(G===""||Y==="")&&(Q=!1);Q&&(E.diagnostics={runnable:H,programLog:O,vertexShader:{log:G,prefix:M},fragmentShader:{log:Y,prefix:m}})}s.deleteShader(_),s.deleteShader(w),g=new ds(s,x),b=zg(s,x)}let g;this.getUniforms=function(){return g===void 0&&y(this),g};let b;this.getAttributes=function(){return b===void 0&&y(this),b};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(x,Rg)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ig++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=_,this.fragmentShader=w,this}var Qg=0,zl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new kl(t),e.set(t,n)),n}},kl=class{constructor(t){this.id=Qg++,this.code=t,this.usedTimes=0}};function jg(i){return i===mi||i===tr||i===er}function $g(i,t,e,n,s,r){let a=new Cs,o=new zl,l=new Set,c=[],d=new Map,u=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){return l.add(g),g===0?"uv":`uv${g}`}function x(g,b,R,E,I,D){let L=E.fog,O=I.geometry,G=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?E.environment:null,Y=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,H=t.get(g.envMap||G,Y),Q=h[g.type],W=n.precision;g.precision!==null&&(W=n.getMaxPrecision(g.precision),W!==g.precision&&Ut("WebGLProgram.getParameters:",g.precision,"not supported, using",W,"instead."));let j=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,gt=j!==void 0?j.length:0,vt=0;O.morphAttributes.position!==void 0&&(vt=1),O.morphAttributes.normal!==void 0&&(vt=2),O.morphAttributes.color!==void 0&&(vt=3);let Gt,Z,ut,yt;if(Q){let pt=zn[Q];Gt=pt.vertexShader,Z=pt.fragmentShader}else{Gt=g.vertexShader,Z=g.fragmentShader;let pt=o.getVertexShaderStage(g),Ht=o.getFragmentShaderStage(g);o.update(g,pt,Ht),ut=pt.id,yt=Ht.id}let dt=i.getRenderTarget(),nt=i.state.buffers.depth.getReversed(),It=I.isInstancedMesh===!0,ue=I.isBatchedMesh===!0,Et=!!g.map,Yt=!!g.matcap,$t=!!H,zt=$t&&H.isPMREMTexture===!0,de=!!g.aoMap,se=!!g.lightMap,be=!!g.bumpMap&&g.wireframe===!1,fe=!!g.normalMap,dn=!!g.displacementMap,Pe=!!g.emissiveMap,Ze=!!g.metalnessMap,sn=!!g.roughnessMap,rn=g.anisotropy>0,U=g.clearcoat>0,an=g.diffuseRoughness>0,pe=g.dispersion>0,me=g.retroreflectivity>0,at=g.iridescence>0,Ae=g.sheen>0,Pt=g.transmission>0,Bt=rn&&!!g.anisotropyMap,C=U&&!!g.clearcoatMap,S=U&&!!g.clearcoatNormalMap,B=U&&!!g.clearcoatRoughnessMap,$=an&&!!g.diffuseRoughnessMap,K=at&&!!g.iridescenceMap,st=at&&!!g.iridescenceThicknessMap,ot=Ae&&!!g.sheenColorMap,J=Ae&&!!g.sheenRoughnessMap,q=!!g.specularMap,rt=!!g.specularColorMap,_t=!!g.specularIntensityMap,P=Pt&&!!g.transmissionMap,X=Pt&&!!g.thicknessMap,tt=!!g.gradientMap,it=!!g.alphaMap,ht=g.alphaTest>0,ft=!!g.alphaHash,Lt=!!g.extensions,et=Fn;g.toneMapped&&(dt===null||dt.isXRRenderTarget===!0)&&(et=i.toneMapping);let kt=zt?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,At={shaderID:Q,shaderType:g.type,shaderName:g.name,vertexShader:Gt,fragmentShader:Z,defines:g.defines,customVertexShaderID:ut,customFragmentShaderID:yt,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:W,batching:ue,batchingColor:ue&&I._colorsTexture!==null,instancing:It,instancingColor:It&&I.instanceColor!==null,instancingMorph:It&&I.morphTexture!==null,outputColorSpace:dt===null?i.outputColorSpace:dt.isXRRenderTarget===!0?dt.texture.colorSpace:Kt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Et,matcap:Yt,envMap:$t,envMapMode:$t&&H.mapping,envMapPMREM:zt,envMapMaxLod:zt?kt.length-1:null,envMapSize:zt?kt[0].width:null,aoMap:de,lightMap:se,bumpMap:be,normalMap:fe,displacementMap:dn,emissiveMap:Pe,normalMapObjectSpace:fe&&g.normalMapType===hh,normalMapTangentSpace:fe&&g.normalMapType===nr,packedNormalMap:fe&&g.normalMapType===nr&&jg(g.normalMap.format),metalnessMap:Ze,roughnessMap:sn,anisotropy:rn,anisotropyMap:Bt,clearcoat:U,clearcoatMap:C,clearcoatNormalMap:S,clearcoatRoughnessMap:B,diffuseRoughness:an,diffuseRoughnessMap:$,dispersion:pe,retroreflection:me,iridescence:at,iridescenceMap:K,iridescenceThicknessMap:st,sheen:Ae,sheenColorMap:ot,sheenRoughnessMap:J,specularMap:q,specularColorMap:rt,specularIntensityMap:_t,transmission:Pt,transmissionMap:P,thicknessMap:X,gradientMap:tt,opaque:g.transparent===!1&&g.blending===cs&&g.alphaToCoverage===!1,alphaMap:it,alphaTest:ht,alphaHash:ft,combine:g.combine,mapUv:Et&&f(g.map.channel),aoMapUv:de&&f(g.aoMap.channel),lightMapUv:se&&f(g.lightMap.channel),bumpMapUv:be&&f(g.bumpMap.channel),normalMapUv:fe&&f(g.normalMap.channel),displacementMapUv:dn&&f(g.displacementMap.channel),emissiveMapUv:Pe&&f(g.emissiveMap.channel),metalnessMapUv:Ze&&f(g.metalnessMap.channel),roughnessMapUv:sn&&f(g.roughnessMap.channel),anisotropyMapUv:Bt&&f(g.anisotropyMap.channel),clearcoatMapUv:C&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:S&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:$&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:K&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:st&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:ot&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:J&&f(g.sheenRoughnessMap.channel),specularMapUv:q&&f(g.specularMap.channel),specularColorMapUv:rt&&f(g.specularColorMap.channel),specularIntensityMapUv:_t&&f(g.specularIntensityMap.channel),transmissionMapUv:P&&f(g.transmissionMap.channel),thicknessMapUv:X&&f(g.thicknessMap.channel),alphaMapUv:it&&f(g.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(fe||rn),vertexNormals:!!O.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!O.attributes.uv&&(Et||it),fog:!!L,useFog:g.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||O.attributes.normal===void 0&&fe===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:nt,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:vt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(pt=>pt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:et,decodeVideoTexture:Et&&g.map.isVideoTexture===!0&&Kt.getTransfer(g.map.colorSpace)===ee,decodeVideoTextureEmissive:Pe&&g.emissiveMap.isVideoTexture===!0&&Kt.getTransfer(g.emissiveMap.colorSpace)===ee,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Ye,flipSided:g.side===We,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Lt&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Lt&&g.extensions.multiDraw===!0||ue)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return At.vertexUv1s=l.has(1),At.vertexUv2s=l.has(2),At.vertexUv3s=l.has(3),l.clear(),At}function M(g){let b=[];if(g.shaderID?b.push(g.shaderID):(b.push(g.customVertexShaderID),b.push(g.customFragmentShaderID)),g.defines!==void 0)for(let R in g.defines)b.push(R),b.push(g.defines[R]);return g.isRawShaderMaterial===!1&&(m(b,g),p(b,g)),b.push(g.customProgramCacheKey),b.join()}function m(g,b){g.push(b.precision),g.push(b.outputColorSpace),g.push(b.envMapMode),g.push(b.envMapPMREM),g.push(b.envMapMaxLod),g.push(b.envMapSize),g.push(b.mapUv),g.push(b.alphaMapUv),g.push(b.lightMapUv),g.push(b.aoMapUv),g.push(b.bumpMapUv),g.push(b.normalMapUv),g.push(b.displacementMapUv),g.push(b.emissiveMapUv),g.push(b.metalnessMapUv),g.push(b.roughnessMapUv),g.push(b.anisotropyMapUv),g.push(b.clearcoatMapUv),g.push(b.clearcoatNormalMapUv),g.push(b.clearcoatRoughnessMapUv),g.push(b.diffuseRoughnessMapUv),g.push(b.iridescenceMapUv),g.push(b.iridescenceThicknessMapUv),g.push(b.sheenColorMapUv),g.push(b.sheenRoughnessMapUv),g.push(b.specularMapUv),g.push(b.specularColorMapUv),g.push(b.specularIntensityMapUv),g.push(b.transmissionMapUv),g.push(b.thicknessMapUv),g.push(b.combine),g.push(b.fogExp2),g.push(b.sizeAttenuation),g.push(b.morphTargetsCount),g.push(b.numSunLights),g.push(b.numDirLights),g.push(b.numPointLights),g.push(b.numSpotLights),g.push(b.numSpotLightMaps),g.push(b.numHemiLights),g.push(b.numRectAreaLights),g.push(b.numSunLightShadows),g.push(b.numDirLightShadows),g.push(b.numPointLightShadows),g.push(b.numSpotLightShadows),g.push(b.numSpotLightShadowsWithMaps),g.push(b.numLightProbeGrids),g.push(b.shadowMapType),g.push(b.toneMapping),g.push(b.numClippingPlanes),g.push(b.numClipIntersection),g.push(b.depthPacking)}function p(g,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function v(g){let b=h[g.type],R;if(b){let E=zn[b];R=bh.clone(E.uniforms)}else R=g.uniforms;return R}function T(g,b){let R=d.get(b);return R!==void 0?++R.usedTimes:(R=new Kg(i,b,g,s),c.push(R),d.set(b,R)),R}function _(g){if(--g.usedTimes===0){let b=c.indexOf(g);c[b]=c[c.length-1],c.pop(),d.delete(g.cacheKey),g.destroy()}}function w(g){o.remove(g)}function y(){o.dispose()}return{getParameters:x,getProgramCacheKey:M,getUniforms:v,acquireProgram:T,releaseProgram:_,releaseShaderCache:w,programs:c,dispose:y}}function t0(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function e0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Vh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Wh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,x,M,m,p){let v=i[t];return v===void 0?(v={id:h.id,object:h,geometry:f,material:x,materialVariant:a(h),groupOrder:M,renderOrder:h.renderOrder,z:m,group:p},i[t]=v):(v.id=h.id,v.object=h,v.geometry=f,v.material=x,v.materialVariant=a(h),v.groupOrder=M,v.renderOrder=h.renderOrder,v.z=m,v.group=p),t++,v}function l(h,f,x,M,m,p,v){v.reversedDepth===!0&&(m=-m);let T=o(h,f,x,M,m,p);x.transmission>0?n.push(T):x.transparent===!0?s.push(T):e.push(T)}function c(h,f,x,M,m,p){let v=o(h,f,x,M,m,p);x.transmission>0?n.unshift(v):x.transparent===!0?s.unshift(v):e.unshift(v)}function d(h,f){e.length>1&&e.sort(h||e0),n.length>1&&n.sort(f||Vh),s.length>1&&s.sort(f||Vh)}function u(){for(let h=t,f=i.length;h<f;h++){let x=i[h];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:d}}function n0(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Wh,i.set(n,[a])):s>=r.length?(a=new Wh,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function i0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new Ft};break;case"SpotLight":e={position:new F,direction:new F,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function s0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var r0=0;function a0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function o0(i){let t=new i0,e=s0(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new F,r=new Wt,a=new Wt;function o(c){let d=0,u=0,h=0,f=0,x=0,M=0,m=0,p=0,v=0,T=0,_=0,w=0,y=0,g=0,b=0,R=0;c.sort(a0);for(let I=0,D=c.length;I<D;I++){let L=c[I],O=L.color,G=L.intensity,Y=L.distance,H=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===mi?H=L.shadow.map.texture:H=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)d+=O.r*G,u+=O.g*G,h+=O.b*G;else if(L.isSunLight){let Q=t.get(L);if(Q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let W=L.shadow,j=e.get(L);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[x]=j,n.sunShadowMap[x]=H;let gt=W.getViewportCount();for(let vt=0;vt<gt;vt++)n.sunShadowMatrix[M+vt]=W.getMatrix(vt),n.sunShadowCascade[M+vt]=W._cascadeData[vt];M+=gt,x++}n.sun[f]=Q,f++}else if(L.isDirectionalLight){let Q=t.get(L);if(Q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let W=L.shadow,j=e.get(L);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,n.directionalShadow[m]=j,n.directionalShadowMap[m]=H,n.directionalShadowMatrix[m]=L.shadow.matrix,w++}n.directional[m]=Q,m++}else if(L.isSpotLight){let Q=t.get(L);Q.position.setFromMatrixPosition(L.matrixWorld),Q.color.copy(O).multiplyScalar(G),Q.distance=Y,Q.coneCos=Math.cos(L.angle),Q.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Q.decay=L.decay,n.spot[v]=Q;let W=L.shadow;if(L.map&&(n.spotLightMap[b]=L.map,b++,W.updateMatrices(L),L.castShadow&&R++),n.spotLightMatrix[v]=W.matrix,L.castShadow){let j=e.get(L);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,n.spotShadow[v]=j,n.spotShadowMap[v]=H,g++}v++}else if(L.isRectAreaLight){let Q=t.get(L);Q.color.copy(O).multiplyScalar(G),Q.halfWidth.set(L.width*.5,0,0),Q.halfHeight.set(0,L.height*.5,0),n.rectArea[T]=Q,T++}else if(L.isPointLight){let Q=t.get(L);if(Q.color.copy(L.color).multiplyScalar(L.intensity),Q.distance=L.distance,Q.decay=L.decay,L.castShadow){let W=L.shadow,j=e.get(L);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,j.shadowCameraNear=W.camera.near,j.shadowCameraFar=W.camera.far,n.pointShadow[p]=j,n.pointShadowMap[p]=H,n.pointShadowMatrix[p]=L.shadow.matrix,y++}n.point[p]=Q,p++}else if(L.isHemisphereLight){let Q=t.get(L);Q.skyColor.copy(L.color).multiplyScalar(G),Q.groundColor.copy(L.groundColor).multiplyScalar(G),n.hemi[_]=Q,_++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=mt.LTC_FLOAT_1,n.rectAreaLTC2=mt.LTC_FLOAT_2):(n.rectAreaLTC1=mt.LTC_HALF_1,n.rectAreaLTC2=mt.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=u,n.ambient[2]=h;let E=n.hash;(E.sunLength!==f||E.directionalLength!==m||E.pointLength!==p||E.spotLength!==v||E.rectAreaLength!==T||E.hemiLength!==_||E.numSunShadows!==x||E.numDirectionalShadows!==w||E.numPointShadows!==y||E.numSpotShadows!==g||E.numSpotMaps!==b)&&(n.sun.length=f,n.directional.length=m,n.spot.length=v,n.rectArea.length=T,n.point.length=p,n.hemi.length=_,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+b-R,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=R,E.sunLength=f,E.directionalLength=m,E.pointLength=p,E.spotLength=v,E.rectAreaLength=T,E.hemiLength=_,E.numSunShadows=x,E.numDirectionalShadows=w,E.numPointShadows=y,E.numSpotShadows=g,E.numSpotMaps=b,n.version=r0++)}function l(c,d){let u=0,h=0,f=0,x=0,M=0,m=0,p=d.matrixWorldInverse;for(let v=0,T=c.length;v<T;v++){let _=c[v];if(_.isSunLight){let w=n.sun[u];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(p),u++}else if(_.isDirectionalLight){let w=n.directional[h];w.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),h++}else if(_.isSpotLight){let w=n.spot[x];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),x++}else if(_.isRectAreaLight){let w=n.rectArea[M];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(p),a.identity(),r.copy(_.matrixWorld),r.premultiply(p),a.extractRotation(r),w.halfWidth.set(_.width*.5,0,0),w.halfHeight.set(0,_.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),M++}else if(_.isPointLight){let w=n.point[f];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(p),f++}else if(_.isHemisphereLight){let w=n.hemi[m];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:n}}function Xh(i){let t=new o0(i),e=[],n=[],s=[];function r(u){d.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),s.sort((u,h)=>u.priority-h.priority||u.id-h.id)}function c(u){t.setupView(e,u)}let d={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function l0(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Xh(i),t.set(s,[o])):r>=a.length?(o=new Xh(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var c0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,h0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,u0=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],d0=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Jh=new Wt,sr=new F,Dl=new F;function f0(i,t,e){let n=new li,s=new Rt,r=new Rt,a=new ne,o=new sa,l=new ra,c={},d=e.maxTextureSize,u={[fi]:We,[We]:fi,[Ye]:Ye},h=new Ve({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Rt},radius:{value:4}},vertexShader:c0,fragmentShader:h0}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let x=new re;x.setAttribute("position",new ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new Jt(x,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ii;let p=this.type;this.render=function(y,g,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||y.length===0)return;this.type===Gc&&(Ut("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ii);let R=i.getRenderTarget(),E=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Pi),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let L=p!==this.type;L&&g.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(G=>G.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,G=y.length;O<G;O++){let Y=y[O],H=Y.shadow;if(H===void 0){Ut("WebGLShadowMap:",Y,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let Q=H.getFrameExtents();s.multiply(Q),r.copy(H.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/Q.x),s.x=r.x*Q.x,H.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/Q.y),s.y=r.y*Q.y,H.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=W,H.map===null||L===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===ls){if(Y.isPointLight){Ut("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new $e(s.x,s.y,{format:mi,type:bn,minFilter:Le,magFilter:Le,generateMipmaps:!1}),H.map.texture.name=Y.name+".shadowMap",H.map.depthTexture=new Zn(s.x,s.y,nn),H.map.depthTexture.name=Y.name+".shadowMapDepth",H.map.depthTexture.format=In,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=ge,H.map.depthTexture.magFilter=ge}else Y.isPointLight?(H.map=new ar(s.x),H.map.depthTexture=new Us(s.x,Sn)):(H.map=new $e(s.x,s.y),H.map.depthTexture=new Zn(s.x,s.y,Sn)),H.map.depthTexture.name=Y.name+".shadowMap",H.map.depthTexture.format=In,this.type===Ii?(H.map.depthTexture.compareFunction=W?bl:Sl,H.map.depthTexture.minFilter=Le,H.map.depthTexture.magFilter=Le):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=ge,H.map.depthTexture.magFilter=ge);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let j=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();Y.isPointLight!==!0&&H.updateMatrices(Y,b);let gt=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:b.layers;for(let vt=0;vt<j;vt++){let Gt=H.getCamera(vt);if(Y.isPointLight){let Z=H.camera,ut=H.matrix,yt=Y.distance||Z.far;yt!==Z.far&&(Z.far=yt,Z.updateProjectionMatrix()),sr.setFromMatrixPosition(Y.matrixWorld),Z.position.copy(sr),Dl.copy(Z.position),Dl.add(u0[vt]),Z.up.copy(d0[vt]),Z.lookAt(Dl),Z.updateMatrixWorld(),ut.makeTranslation(-sr.x,-sr.y,-sr.z),Jh.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Jh,Z.coordinateSystem,Z.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,vt),i.clear();else{vt===0&&(i.setRenderTarget(H.map),i.clear());let Z=H.getViewport(vt);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),D.viewport(a)}n=H.getFrustum(vt),_(g,b,Gt,Y,gt,this.type)}H.isPointLightShadow!==!0&&this.type===ls&&v(H,b),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(R,E,I)};function v(y,g){let b=t.update(M);h.defines.VSM_SAMPLES!==y.blurSamples&&(h.defines.VSM_SAMPLES=y.blurSamples,f.defines.VSM_SAMPLES=y.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),y.mapPass===null?y.mapPass=new $e(s.x,s.y,{format:mi,type:bn}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),h.uniforms.shadow_pass.value=y.map.depthTexture,h.uniforms.resolution.value.set(y.map.width,y.map.height),h.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(g,null,b,h,M,null),f.uniforms.shadow_pass.value=y.mapPass.texture,f.uniforms.resolution.value.set(y.map.width,y.map.height),f.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(g,null,b,f,M,null)}function T(y,g,b,R){let E=null,I=b.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(I!==void 0)E=I;else if(E=b.isPointLight===!0?l:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let D=E.uuid,L=g.uuid,O=c[D];O===void 0&&(O={},c[D]=O);let G=O[L];G===void 0&&(G=E.clone(),O[L]=G,g.addEventListener("dispose",w)),E=G}if(E.visible=g.visible,E.wireframe=g.wireframe,R===ls?E.side=g.shadowSide!==null?g.shadowSide:g.side:E.side=g.shadowSide!==null?g.shadowSide:u[g.side],E.alphaMap=g.alphaMap,E.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,E.map=g.map,E.clipShadows=g.clipShadows,E.clippingPlanes=g.clippingPlanes,E.clipIntersection=g.clipIntersection,E.displacementMap=g.displacementMap,E.displacementScale=g.displacementScale,E.displacementBias=g.displacementBias,E.wireframeLinewidth=g.wireframeLinewidth,E.linewidth=g.linewidth,b.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let D=i.properties.get(E);D.light=b}return E}function _(y,g,b,R,E,I){if(y.visible===!1)return;if(y.layers.test(E)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&I===ls)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,y.matrixWorld);let O=t.update(y),G=y.material;if(Array.isArray(G)){let Y=O.groups;for(let H=0,Q=Y.length;H<Q;H++){let W=Y[H],j=G[W.materialIndex];if(j&&j.visible){let gt=T(y,j,R,I);y.onBeforeShadow(i,y,g,b,O,gt,W),i.renderBufferDirect(b,null,O,gt,y,W),y.onAfterShadow(i,y,g,b,O,gt,W)}}}else if(G.visible){let Y=T(y,G,R,I);y.onBeforeShadow(i,y,g,b,O,Y,null),i.renderBufferDirect(b,null,O,Y,y,null),y.onAfterShadow(i,y,g,b,O,Y,null)}}let L=y.children;for(let O=0,G=L.length;O<G;O++)_(L[O],g,b,R,E,I)}function w(y){y.target.removeEventListener("dispose",w);for(let b in c){let R=c[b],E=y.target.uuid;E in R&&(R[E].dispose(),delete R[E])}}}function p0(i,t){function e(){let P=!1,X=new ne,tt=null,it=new ne(0,0,0,0);return{setMask:function(ht){tt!==ht&&!P&&(i.colorMask(ht,ht,ht,ht),tt=ht)},setLocked:function(ht){P=ht},setClear:function(ht,ft,Lt,et,kt){kt===!0&&(ht*=et,ft*=et,Lt*=et),X.set(ht,ft,Lt,et),it.equals(X)===!1&&(i.clearColor(ht,ft,Lt,et),it.copy(X))},reset:function(){P=!1,tt=null,it.set(-1,0,0,0)}}}function n(){let P=!1,X=!1,tt=null,it=null,ht=null;return{setReversed:function(ft){if(X!==ft){let Lt=t.get("EXT_clip_control");ft?Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.ZERO_TO_ONE_EXT):Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.NEGATIVE_ONE_TO_ONE_EXT),X=ft;let et=ht;ht=null,this.setClear(et)}},getReversed:function(){return X},setTest:function(ft){ft?nt(i.DEPTH_TEST):It(i.DEPTH_TEST)},setMask:function(ft){tt!==ft&&!P&&(i.depthMask(ft),tt=ft)},setFunc:function(ft){if(X&&(ft=Mh[ft]),it!==ft){switch(ft){case kr:i.depthFunc(i.NEVER);break;case Gr:i.depthFunc(i.ALWAYS);break;case Hr:i.depthFunc(i.LESS);break;case ji:i.depthFunc(i.LEQUAL);break;case Vr:i.depthFunc(i.EQUAL);break;case Wr:i.depthFunc(i.GEQUAL);break;case Xr:i.depthFunc(i.GREATER);break;case Jr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}it=ft}},setLocked:function(ft){P=ft},setClear:function(ft){ht!==ft&&(ht=ft,X&&(ft=1-ft),i.clearDepth(ft))},reset:function(){P=!1,tt=null,it=null,ht=null,X=!1}}}function s(){let P=!1,X=null,tt=null,it=null,ht=null,ft=null,Lt=null,et=null,kt=null;return{setTest:function(At){P||(At?nt(i.STENCIL_TEST):It(i.STENCIL_TEST))},setMask:function(At){X!==At&&!P&&(i.stencilMask(At),X=At)},setFunc:function(At,pt,Ht){(tt!==At||it!==pt||ht!==Ht)&&(i.stencilFunc(At,pt,Ht),tt=At,it=pt,ht=Ht)},setOp:function(At,pt,Ht){(ft!==At||Lt!==pt||et!==Ht)&&(i.stencilOp(At,pt,Ht),ft=At,Lt=pt,et=Ht)},setLocked:function(At){P=At},setClear:function(At){kt!==At&&(i.clearStencil(At),kt=At)},reset:function(){P=!1,X=null,tt=null,it=null,ht=null,ft=null,Lt=null,et=null,kt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,d={},u={},h={},f=new WeakMap,x=[],M=null,m=!1,p=null,v=null,T=null,_=null,w=null,y=null,g=null,b=new Ft(0,0,0),R=0,E=!1,I=null,D=null,L=null,O=null,G=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,Q=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(W)[1]),H=Q>=1):W.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),H=Q>=2);let j=null,gt={},vt=i.getParameter(i.SCISSOR_BOX),Gt=i.getParameter(i.VIEWPORT),Z=new ne().fromArray(vt),ut=new ne().fromArray(Gt);function yt(P,X,tt,it){let ht=new Uint8Array(4),ft=i.createTexture();i.bindTexture(P,ft),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Lt=0;Lt<tt;Lt++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(X,0,i.RGBA,1,1,it,0,i.RGBA,i.UNSIGNED_BYTE,ht):i.texImage2D(X+Lt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ht);return ft}let dt={};dt[i.TEXTURE_2D]=yt(i.TEXTURE_2D,i.TEXTURE_2D,1),dt[i.TEXTURE_CUBE_MAP]=yt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),dt[i.TEXTURE_2D_ARRAY]=yt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),dt[i.TEXTURE_3D]=yt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),nt(i.DEPTH_TEST),a.setFunc(ji),fe(!1),dn(el),nt(i.CULL_FACE),se(Pi);function nt(P){d[P]!==!0&&(i.enable(P),d[P]=!0)}function It(P){d[P]!==!1&&(i.disable(P),d[P]=!1)}function ue(P,X){return P===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===X&&h[i.READ_FRAMEBUFFER]===X?!1:(i.bindFramebuffer(i.FRAMEBUFFER,X),h[i.DRAW_FRAMEBUFFER]=X,h[i.READ_FRAMEBUFFER]=X,!0):h[P]===X?!1:(i.bindFramebuffer(P,X),h[P]=X,!0)}function Et(P){return P===i.FRAMEBUFFER&&(P=i.DRAW_FRAMEBUFFER),h[P]||null}function Yt(P,X){let tt=x,it=!1;if(P){tt=f.get(X),tt===void 0&&(tt=[],f.set(X,tt));let ht=P.textures;if(tt.length!==ht.length||tt[0]!==i.COLOR_ATTACHMENT0){for(let ft=0,Lt=ht.length;ft<Lt;ft++)tt[ft]=i.COLOR_ATTACHMENT0+ft;tt.length=ht.length,it=!0}}else tt[0]!==i.BACK&&(tt[0]=i.BACK,it=!0);it&&i.drawBuffers(tt)}function $t(P){return M!==P?(i.useProgram(P),M=P,!0):!1}let zt={[Li]:i.FUNC_ADD,[Vc]:i.FUNC_SUBTRACT,[Wc]:i.FUNC_REVERSE_SUBTRACT};zt[Xc]=i.MIN,zt[Jc]=i.MAX;let de={[Yc]:i.ZERO,[qc]:i.ONE,[Zc]:i.SRC_COLOR,[rl]:i.SRC_ALPHA,[eh]:i.SRC_ALPHA_SATURATE,[$c]:i.DST_COLOR,[Qc]:i.DST_ALPHA,[Kc]:i.ONE_MINUS_SRC_COLOR,[al]:i.ONE_MINUS_SRC_ALPHA,[th]:i.ONE_MINUS_DST_COLOR,[jc]:i.ONE_MINUS_DST_ALPHA,[nh]:i.CONSTANT_COLOR,[ih]:i.ONE_MINUS_CONSTANT_COLOR,[sh]:i.CONSTANT_ALPHA,[rh]:i.ONE_MINUS_CONSTANT_ALPHA};function se(P,X,tt,it,ht,ft,Lt,et,kt,At){if(P===Pi){m===!0&&(It(i.BLEND),m=!1);return}if(m===!1&&(nt(i.BLEND),m=!0),P!==Hc){if(P!==p||At!==E){if((v!==Li||w!==Li)&&(i.blendEquation(i.FUNC_ADD),v=Li,w=Li),At)switch(P){case cs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case nl:i.blendFunc(i.ONE,i.ONE);break;case il:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case sl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Dt("WebGLState: Invalid blending: ",P);break}else switch(P){case cs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case nl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case il:Dt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case sl:Dt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Dt("WebGLState: Invalid blending: ",P);break}T=null,_=null,y=null,g=null,b.set(0,0,0),R=0,p=P,E=At}return}ht=ht||X,ft=ft||tt,Lt=Lt||it,(X!==v||ht!==w)&&(i.blendEquationSeparate(zt[X],zt[ht]),v=X,w=ht),(tt!==T||it!==_||ft!==y||Lt!==g)&&(i.blendFuncSeparate(de[tt],de[it],de[ft],de[Lt]),T=tt,_=it,y=ft,g=Lt),(et.equals(b)===!1||kt!==R)&&(i.blendColor(et.r,et.g,et.b,kt),b.copy(et),R=kt),p=P,E=!1}function be(P,X){P.side===Ye?It(i.CULL_FACE):nt(i.CULL_FACE);let tt=P.side===We;X&&(tt=!tt),fe(tt),P.blending===cs&&P.transparent===!1?se(Pi):se(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let it=P.stencilWrite;o.setTest(it),it&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Ze(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?nt(i.SAMPLE_ALPHA_TO_COVERAGE):It(i.SAMPLE_ALPHA_TO_COVERAGE)}function fe(P){I!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),I=P)}function dn(P){P!==zc?(nt(i.CULL_FACE),P!==D&&(P===el?i.cullFace(i.BACK):P===kc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):It(i.CULL_FACE),D=P}function Pe(P){P!==L&&(H&&i.lineWidth(P),L=P)}function Ze(P,X,tt){P?(nt(i.POLYGON_OFFSET_FILL),(O!==X||G!==tt)&&(O=X,G=tt,a.getReversed()&&(X=-X,tt=-tt),i.polygonOffset(X,tt))):It(i.POLYGON_OFFSET_FILL)}function sn(P){P?nt(i.SCISSOR_TEST):It(i.SCISSOR_TEST)}function rn(P){P===void 0&&(P=i.TEXTURE0+Y-1),j!==P&&(i.activeTexture(P),j=P)}function U(P,X,tt){tt===void 0&&(j===null?tt=i.TEXTURE0+Y-1:tt=j);let it=gt[tt];it===void 0&&(it={type:void 0,texture:void 0},gt[tt]=it),(it.type!==P||it.texture!==X)&&(j!==tt&&(i.activeTexture(tt),j=tt),i.bindTexture(P,X||dt[P]),it.type=P,it.texture=X)}function an(){let P=gt[j];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function pe(){try{i.compressedTexImage2D(...arguments)}catch(P){Dt("WebGLState:",P)}}function me(){try{i.compressedTexImage3D(...arguments)}catch(P){Dt("WebGLState:",P)}}function at(){try{i.texSubImage2D(...arguments)}catch(P){Dt("WebGLState:",P)}}function Ae(){try{i.texSubImage3D(...arguments)}catch(P){Dt("WebGLState:",P)}}function Pt(){try{i.compressedTexSubImage2D(...arguments)}catch(P){Dt("WebGLState:",P)}}function Bt(){try{i.compressedTexSubImage3D(...arguments)}catch(P){Dt("WebGLState:",P)}}function C(){try{i.texStorage2D(...arguments)}catch(P){Dt("WebGLState:",P)}}function S(){try{i.texStorage3D(...arguments)}catch(P){Dt("WebGLState:",P)}}function B(){try{i.texImage2D(...arguments)}catch(P){Dt("WebGLState:",P)}}function $(){try{i.texImage3D(...arguments)}catch(P){Dt("WebGLState:",P)}}function K(P){return u[P]!==void 0?u[P]:i.getParameter(P)}function st(P,X){u[P]!==X&&(i.pixelStorei(P,X),u[P]=X)}function ot(P){Z.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),Z.copy(P))}function J(P){ut.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),ut.copy(P))}function q(P,X){let tt=c.get(X);tt===void 0&&(tt=new WeakMap,c.set(X,tt));let it=tt.get(P);it===void 0&&(it=i.getUniformBlockIndex(X,P.name),i.uniformBlockBinding(X,it,it),tt.set(P,it))}function rt(P,X,tt){let ht=c.get(X).get(P);l[ht]!==tt&&(i.bindBufferBase(i.UNIFORM_BUFFER,ht,tt),l[ht]=tt)}function _t(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},u={},j=null,gt={},h={},l={},f=new WeakMap,x=[],M=null,m=!1,p=null,v=null,T=null,_=null,w=null,y=null,g=null,b=new Ft(0,0,0),R=0,E=!1,I=null,D=null,L=null,O=null,G=null,Z.set(0,0,i.canvas.width,i.canvas.height),ut.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:nt,disable:It,bindFramebuffer:ue,getBoundFramebuffer:Et,drawBuffers:Yt,useProgram:$t,setBlending:se,setMaterial:be,setFlipSided:fe,setCullFace:dn,setLineWidth:Pe,setPolygonOffset:Ze,setScissorTest:sn,activeTexture:rn,bindTexture:U,unbindTexture:an,compressedTexImage2D:pe,compressedTexImage3D:me,texImage2D:B,texImage3D:$,pixelStorei:st,getParameter:K,updateUBOMapping:q,uniformBlockBinding:rt,texStorage2D:C,texStorage3D:S,texSubImage2D:at,texSubImage3D:Ae,compressedTexSubImage2D:Pt,compressedTexSubImage3D:Bt,scissor:ot,viewport:J,reset:_t}}function m0(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Rt,d=new WeakMap,u=new Set,h,f=new WeakMap,x=new Set,M=new FinalizationRegistry(C=>x.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(C,S){return m?new OffscreenCanvas(C,S):ts("canvas")}function v(C,S,B){let $=1,K=Bt(C);if((K.width>B||K.height>B)&&($=B/Math.max(K.width,K.height)),$<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let st=Math.floor($*K.width),ot=Math.floor($*K.height);h===void 0&&(h=p(st,ot));let J=S?p(st,ot):h;return J.width=st,J.height=ot,J.getContext("2d").drawImage(C,0,0,st,ot),Ut("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+st+"x"+ot+")."),J}else return"data"in C&&Ut("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),C;return C}function T(C){return C.type===nn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function _(C){i.generateMipmap(C)}function w(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(C,S,B,$,K,st=!1){if(C!==null){if(i[C]!==void 0)return i[C];Ut("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ot;$&&(ot=t.get("EXT_texture_norm16"),ot||Ut("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=S;if(S===i.RED&&(B===i.FLOAT&&(J=i.R32F),B===i.HALF_FLOAT&&(J=i.R16F),B===i.UNSIGNED_BYTE&&(J=i.R8),B===i.UNSIGNED_SHORT&&ot&&(J=ot.R16_EXT),B===i.SHORT&&ot&&(J=ot.R16_SNORM_EXT)),S===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(J=i.R8UI),B===i.UNSIGNED_SHORT&&(J=i.R16UI),B===i.UNSIGNED_INT&&(J=i.R32UI),B===i.BYTE&&(J=i.R8I),B===i.SHORT&&(J=i.R16I),B===i.INT&&(J=i.R32I)),S===i.RG&&(B===i.FLOAT&&(J=i.RG32F),B===i.HALF_FLOAT&&(J=i.RG16F),B===i.UNSIGNED_BYTE&&(J=i.RG8),B===i.UNSIGNED_SHORT&&ot&&(J=ot.RG16_EXT),B===i.SHORT&&ot&&(J=ot.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(J=i.RG8UI),B===i.UNSIGNED_SHORT&&(J=i.RG16UI),B===i.UNSIGNED_INT&&(J=i.RG32UI),B===i.BYTE&&(J=i.RG8I),B===i.SHORT&&(J=i.RG16I),B===i.INT&&(J=i.RG32I)),S===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(J=i.RGB8UI),B===i.UNSIGNED_SHORT&&(J=i.RGB16UI),B===i.UNSIGNED_INT&&(J=i.RGB32UI),B===i.BYTE&&(J=i.RGB8I),B===i.SHORT&&(J=i.RGB16I),B===i.INT&&(J=i.RGB32I)),S===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),B===i.UNSIGNED_INT&&(J=i.RGBA32UI),B===i.BYTE&&(J=i.RGBA8I),B===i.SHORT&&(J=i.RGBA16I),B===i.INT&&(J=i.RGBA32I)),S===i.RGB&&(B===i.UNSIGNED_SHORT&&ot&&(J=ot.RGB16_EXT),B===i.SHORT&&ot&&(J=ot.RGB16_SNORM_EXT),B===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),S===i.RGBA){let q=st?Ts:Kt.getTransfer(K);B===i.FLOAT&&(J=i.RGBA32F),B===i.HALF_FLOAT&&(J=i.RGBA16F),B===i.UNSIGNED_BYTE&&(J=q===ee?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT&&ot&&(J=ot.RGBA16_EXT),B===i.SHORT&&ot&&(J=ot.RGBA16_SNORM_EXT),B===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function g(C,S){let B;return C?S===null||S===Sn||S===Di?B=i.DEPTH24_STENCIL8:S===nn?B=i.DEPTH32F_STENCIL8:S===hs&&(B=i.DEPTH24_STENCIL8,Ut("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Sn||S===Di?B=i.DEPTH_COMPONENT24:S===nn?B=i.DEPTH_COMPONENT32F:S===hs&&(B=i.DEPTH_COMPONENT16),B}function b(C,S){return T(C)===!0||C.isFramebufferTexture&&C.minFilter!==ge&&C.minFilter!==Le?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function R(C){let S=new WeakRef(C);n.get(C).__ref=S,x.add(S),M.register(C,S,S)}function E(C){let S=n.get(C).__ref;S!==void 0&&(x.delete(S),M.unregister(S))}function I(C){L(C.target)}function D(C){O(C.target)}function L(C){C.removeEventListener("dispose",I),E(C),Y(C),C.isVideoTexture&&d.delete(C),C.isHTMLTexture&&u.delete(C)}function O(C){C.removeEventListener("dispose",D),E(C),Q(C)}function G(){for(let C of x){let S=C.deref();S!==void 0&&(S.isRenderTarget===!0?O(S):L(S))}x.clear(),u.clear()}function Y(C){let S=n.get(C);if(S.__webglInit===void 0)return;let B=C.source,$=f.get(B);if($){let K=$[S.__cacheKey];K.usedTimes--,K.usedTimes===0&&H(C),Object.keys($).length===0&&f.delete(B)}n.remove(C)}function H(C){let S=n.get(C);i.deleteTexture(S.__webglTexture);let B=C.source,$=f.get(B);delete $[S.__cacheKey],a.memory.textures--}function Q(C){let S=n.get(C);S.__depthDisposeCallback&&S.__depthDisposeCallback();let B=C.depthTexture;if(B&&B.renderTarget===C&&L(B),C.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(S.__webglFramebuffer[K]))for(let st=0;st<S.__webglFramebuffer[K].length;st++)i.deleteFramebuffer(S.__webglFramebuffer[K][st]);else i.deleteFramebuffer(S.__webglFramebuffer[K]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[K])}else{if(Array.isArray(S.__webglFramebuffer))for(let K=0;K<S.__webglFramebuffer.length;K++)i.deleteFramebuffer(S.__webglFramebuffer[K]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let K=0;K<S.__webglColorRenderbuffer.length;K++)S.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[K]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let $=C.textures;for(let K=0,st=$.length;K<st;K++){let ot=n.get($[K]);ot.__webglTexture&&(i.deleteTexture(ot.__webglTexture),a.memory.textures--),n.remove($[K])}n.remove(C)}let W=0;function j(){W=0}function gt(){return W}function vt(C){W=C}function Gt(){let C=W;return C>=s.maxTextures&&Ut("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,C}function Z(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.mipmapsAutoUpdate),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function ut(C,S){let B=n.get(C);if(C.isVideoTexture&&Ae(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&B.__version!==C.version){let $=C.image;if($===null)Ut("WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)Ut("WebGLRenderer: Texture marked for update but image is incomplete");else{se(B,C,S);return}}else C.isExternalTexture&&(B.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+S)}function yt(C,S){let B=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&B.__version!==C.version){se(B,C,S);return}else C.isExternalTexture&&(B.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+S)}function dt(C,S){let B=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&B.__version!==C.version){se(B,C,S);return}e.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+S)}function nt(C,S){let B=n.get(C);if(C.version>0&&B.__version!==C.version){be(B,C,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+S)}let It={[Yr]:i.REPEAT,[Cn]:i.CLAMP_TO_EDGE,[qr]:i.MIRRORED_REPEAT},ue={[ge]:i.NEAREST,[va]:i.NEAREST_MIPMAP_NEAREST,[ml]:i.NEAREST_MIPMAP_LINEAR,[Le]:i.LINEAR,[lh]:i.LINEAR_MIPMAP_NEAREST,[Qn]:i.LINEAR_MIPMAP_LINEAR},Et={[dh]:i.NEVER,[Al]:i.ALWAYS,[fh]:i.LESS,[Sl]:i.LEQUAL,[ph]:i.EQUAL,[bl]:i.GEQUAL,[mh]:i.GREATER,[gh]:i.NOTEQUAL};function Yt(C,S){let B=S.magFilter,$=S.minFilter;if(S.type===nn&&S.format!==In&&S.format!==On&&t.has("OES_texture_float_linear")===!1&&((B!==ge||$!==ge&&$!==va)&&Rn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),B=ge,$=$!==ge&&$!==Le&&S.mipmaps.length>0?va:ge),i.texParameteri(C,i.TEXTURE_WRAP_S,It[S.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,It[S.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,It[S.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,ue[B]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,ue[$]),S.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Et[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===ge||S.minFilter!==ml&&S.minFilter!==Qn||S.type===nn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function $t(C,S){let B=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",I),R(S));let $=S.source,K=f.get($);K===void 0&&(K={},f.set($,K));let st=Z(S);if(st!==C.__cacheKey){K[st]===void 0&&(K[st]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),K[st].usedTimes++;let ot=K[C.__cacheKey];ot!==void 0&&(K[C.__cacheKey].usedTimes--,ot.usedTimes===0&&H(S)),C.__cacheKey=st,C.__webglTexture=K[st].texture}return B}function zt(C,S,B){return Math.floor(Math.floor(C/B)/S)}function de(C,S,B,$){let st=C.updateRanges;if(st.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,B,$,S.data);else{st.sort((_t,P)=>_t.start-P.start);let ot=0;for(let _t=1;_t<st.length;_t++){let P=st[ot],X=st[_t],tt=P.start+P.count,it=zt(X.start,S.width,4),ht=zt(P.start,S.width,4);X.start<=tt+1&&it===ht&&zt(X.start+X.count-1,S.width,4)===it?P.count=Math.max(P.count,X.start+X.count-P.start):(++ot,st[ot]=X)}st.length=ot+1;let J=e.getParameter(i.UNPACK_ROW_LENGTH),q=e.getParameter(i.UNPACK_SKIP_PIXELS),rt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let _t=0,P=st.length;_t<P;_t++){let X=st[_t],tt=Math.floor(X.start/4),it=Math.ceil(X.count/4),ht=tt%S.width,ft=Math.floor(tt/S.width),Lt=it,et=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ht),e.pixelStorei(i.UNPACK_SKIP_ROWS,ft),e.texSubImage2D(i.TEXTURE_2D,0,ht,ft,Lt,et,B,$,S.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,J),e.pixelStorei(i.UNPACK_SKIP_PIXELS,q),e.pixelStorei(i.UNPACK_SKIP_ROWS,rt)}}function se(C,S,B){let $=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&($=i.TEXTURE_3D);let K=$t(C,S),st=S.source;e.bindTexture($,C.__webglTexture,i.TEXTURE0+B);let ot=n.get(st);if(st.version!==ot.__version||K===!0){if(e.activeTexture(i.TEXTURE0+B),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let et=Kt.getPrimaries(Kt.workingColorSpace),kt=S.colorSpace===jn?null:Kt.getPrimaries(S.colorSpace),At=S.colorSpace===jn||et===kt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,At)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let q=v(S.image,!1,s.maxTextureSize);q=Pt(S,q);let rt=r.convert(S.format,S.colorSpace),_t=r.convert(S.type),P=y(S.internalFormat,rt,_t,S.normalized,S.colorSpace,S.isVideoTexture);Yt($,S);let X,tt=S.mipmaps,it=S.isVideoTexture!==!0,ht=ot.__version===void 0||K===!0,ft=st.dataReady,Lt=b(S,q);if(S.isDepthTexture)P=g(S.format===On,S.type),ht&&(it?e.texStorage2D(i.TEXTURE_2D,1,P,q.width,q.height):e.texImage2D(i.TEXTURE_2D,0,P,q.width,q.height,0,rt,_t,null));else if(S.isDataTexture)if(tt.length>0){it&&ht&&e.texStorage2D(i.TEXTURE_2D,Lt,P,tt[0].width,tt[0].height);for(let et=0,kt=tt.length;et<kt;et++)X=tt[et],it?ft&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,X.width,X.height,rt,_t,X.data):e.texImage2D(i.TEXTURE_2D,et,P,X.width,X.height,0,rt,_t,X.data);S.generateMipmaps=!1}else it?(ht&&e.texStorage2D(i.TEXTURE_2D,Lt,P,q.width,q.height),ft&&de(S,q,rt,_t)):e.texImage2D(i.TEXTURE_2D,0,P,q.width,q.height,0,rt,_t,q.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){it&&ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Lt,P,tt[0].width,tt[0].height,q.depth);for(let et=0,kt=tt.length;et<kt;et++)if(X=tt[et],S.format!==An)if(rt!==null)if(it){if(ft)if(S.layerUpdates.size>0){let At=Pl(X.width,X.height,S.format,S.type);for(let pt of S.layerUpdates){let Ht=X.data.subarray(pt*At/X.data.BYTES_PER_ELEMENT,(pt+1)*At/X.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,pt,X.width,X.height,1,rt,Ht)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,X.width,X.height,q.depth,rt,X.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,et,P,X.width,X.height,q.depth,0,X.data,0,0);else Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else it?ft&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,X.width,X.height,q.depth,rt,_t,X.data):e.texImage3D(i.TEXTURE_2D_ARRAY,et,P,X.width,X.height,q.depth,0,rt,_t,X.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{it&&ht&&e.texStorage2D(i.TEXTURE_2D,Lt,P,tt[0].width,tt[0].height);for(let et=0,kt=tt.length;et<kt;et++)X=tt[et],S.format!==An?rt!==null?it?ft&&e.compressedTexSubImage2D(i.TEXTURE_2D,et,0,0,X.width,X.height,rt,X.data):e.compressedTexImage2D(i.TEXTURE_2D,et,P,X.width,X.height,0,X.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):it?ft&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,X.width,X.height,rt,_t,X.data):e.texImage2D(i.TEXTURE_2D,et,P,X.width,X.height,0,rt,_t,X.data)}else if(S.isDataArrayTexture)if(it){if(ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Lt,P,q.width,q.height,q.depth),ft)if(S.layerUpdates.size>0){let et=Pl(q.width,q.height,S.format,S.type);for(let kt of S.layerUpdates){let At=q.data.subarray(kt*et/q.data.BYTES_PER_ELEMENT,(kt+1)*et/q.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,kt,q.width,q.height,1,rt,_t,At)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,q.width,q.height,q.depth,rt,_t,q.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,P,q.width,q.height,q.depth,0,rt,_t,q.data);else if(S.isData3DTexture)it?(ht&&e.texStorage3D(i.TEXTURE_3D,Lt,P,q.width,q.height,q.depth),ft&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,q.width,q.height,q.depth,rt,_t,q.data)):e.texImage3D(i.TEXTURE_3D,0,P,q.width,q.height,q.depth,0,rt,_t,q.data);else if(S.isFramebufferTexture){if(ht)if(it)e.texStorage2D(i.TEXTURE_2D,Lt,P,q.width,q.height);else{let et=q.width,kt=q.height;for(let At=0;At<Lt;At++)e.texImage2D(i.TEXTURE_2D,At,P,et,kt,0,rt,_t,null),et>>=1,kt>>=1}}else if(S.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let et=i.canvas;if(et.getAttribute("content")!=="drawable"&&et.setAttribute("content","drawable"),q.hasAttribute("drawable")||q.setAttribute("drawable",""),q.parentNode!==et){et.appendChild(q),u.add(S),et.onpaint=Ht=>{let ye=Ht.changedElements;for(let fn of u)ye.includes(fn.image)&&(fn.needsUpdate=!0)},et.requestPaint();return}let kt;try{kt=et.getElementImageDefaultSize(q)}catch(Ht){if(Ht.name!=="InvalidStateError")throw Ht;et.requestPaint();return}let At=Math.ceil(kt.width),pt=Math.ceil(kt.height);if(At===0||pt===0)return;(ht||C.__width!==At||C.__height!==pt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,At,pt,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=At,C.__height=pt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,q,{width:At,height:pt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(tt.length>0){if(it&&ht){let et=Bt(tt[0]);e.texStorage2D(i.TEXTURE_2D,Lt,P,et.width,et.height)}for(let et=0,kt=tt.length;et<kt;et++)X=tt[et],it?ft&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,rt,_t,X):e.texImage2D(i.TEXTURE_2D,et,P,rt,_t,X);S.generateMipmaps=!1}else if(it){if(ht){let et=Bt(q);e.texStorage2D(i.TEXTURE_2D,Lt,P,et.width,et.height)}ft&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,rt,_t,q)}else e.texImage2D(i.TEXTURE_2D,0,P,rt,_t,q);T(S)&&S.mipmapsAutoUpdate===!0&&_($),ot.__version=st.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function be(C,S,B){if(S.image.length!==6)return;let $=$t(C,S),K=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+B);let st=n.get(K);if(K.version!==st.__version||$===!0){e.activeTexture(i.TEXTURE0+B);let ot=Kt.getPrimaries(Kt.workingColorSpace),J=S.colorSpace===jn?null:Kt.getPrimaries(S.colorSpace),q=S.colorSpace===jn||ot===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,q);let rt=S.isCompressedTexture||S.image[0].isCompressedTexture,_t=S.image[0]&&S.image[0].isDataTexture,P=[];for(let pt=0;pt<6;pt++)!rt&&!_t?P[pt]=v(S.image[pt],!0,s.maxCubemapSize):P[pt]=_t?S.image[pt].image:S.image[pt],P[pt]=Pt(S,P[pt]);let X=P[0],tt=r.convert(S.format,S.colorSpace),it=r.convert(S.type),ht=y(S.internalFormat,tt,it,S.normalized,S.colorSpace),ft=S.isVideoTexture!==!0,Lt=st.__version===void 0||$===!0,et=K.dataReady,kt=b(S,X);Yt(i.TEXTURE_CUBE_MAP,S);let At;if(S.isDepthTexture){if(ht=g(S.format===On,S.type),Lt)if(ft)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ht,X.width,X.height);else for(let pt=0;pt<6;pt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,ht,X.width,X.height,0,tt,it,null)}else if(rt){ft&&Lt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,kt,ht,X.width,X.height);for(let pt=0;pt<6;pt++){At=P[pt].mipmaps;for(let Ht=0;Ht<At.length;Ht++){let ye=At[Ht];S.format!==An?tt!==null?ft?et&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ht,0,0,ye.width,ye.height,tt,ye.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ht,ht,ye.width,ye.height,0,ye.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ft?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ht,0,0,ye.width,ye.height,tt,it,ye.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ht,ht,ye.width,ye.height,0,tt,it,ye.data)}}}else{if(At=S.mipmaps,ft&&Lt){At.length>0&&kt++;let pt=Bt(P[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,kt,ht,pt.width,pt.height)}for(let pt=0;pt<6;pt++)if(_t){ft?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,P[pt].width,P[pt].height,tt,it,P[pt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,ht,P[pt].width,P[pt].height,0,tt,it,P[pt].data);for(let Ht=0;Ht<At.length;Ht++){let fn=At[Ht].image[pt].image;ft?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ht+1,0,0,fn.width,fn.height,tt,it,fn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ht+1,ht,fn.width,fn.height,0,tt,it,fn.data)}}else{ft?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,tt,it,P[pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,ht,tt,it,P[pt]);for(let Ht=0;Ht<At.length;Ht++){let ye=At[Ht];ft?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ht+1,0,0,tt,it,ye.image[pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ht+1,ht,tt,it,ye.image[pt])}}}T(S)&&S.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),st.__version=K.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function fe(C,S,B,$,K,st){let ot=r.convert(B.format,B.colorSpace),J=r.convert(B.type),q=y(B.internalFormat,ot,J,B.normalized,B.colorSpace),rt=n.get(S),_t=n.get(B);if(_t.__renderTarget=S,!rt.__hasExternalTextures){let P=Math.max(1,S.width>>st),X=Math.max(1,S.height>>st);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?e.texImage3D(K,st,q,P,X,S.depth,0,ot,J,null):e.texImage2D(K,st,q,P,X,0,ot,J,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),at(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,K,_t.__webglTexture,0,me(S)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,K,_t.__webglTexture,st),e.bindFramebuffer(i.FRAMEBUFFER,null)}function dn(C,S,B){if(i.bindRenderbuffer(i.RENDERBUFFER,C),S.depthBuffer){let $=S.depthTexture,K=$&&$.isDepthTexture?$.type:null,st=g(S.stencilBuffer,K),ot=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;at(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me(S),st,S.width,S.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,me(S),st,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,st,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,C)}else{let $=S.textures;for(let K=0;K<$.length;K++){let st=$[K],ot=r.convert(st.format,st.colorSpace),J=r.convert(st.type),q=y(st.internalFormat,ot,J,st.normalized,st.colorSpace);at(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me(S),q,S.width,S.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,me(S),q,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,q,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Pe(C,S,B){let $=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=n.get(S.depthTexture);K.__renderTarget=S;let st=$?S.depthTexture.image[0]:S.depthTexture.image;(!K.__webglTexture||st.width!==S.width||st.height!==S.height)&&(st.width=S.width,st.height=S.height,S.depthTexture.needsUpdate=!0),$?nt(S.depthTexture,0):ut(S.depthTexture,0);let ot=K.__webglTexture,J=me(S),q=$?i.TEXTURE_CUBE_MAP_POSITIVE_X+B:i.TEXTURE_2D,rt=S.depthTexture.format===On?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===In)at(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,q,ot,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,rt,q,ot,0);else if(S.depthTexture.format===On)at(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,q,ot,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,rt,q,ot,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ze(C){let S=n.get(C),B=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){let $=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),$){let K=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,$.removeEventListener("dispose",K)};$.addEventListener("dispose",K),S.__depthDisposeCallback=K}S.__boundDepthTexture=$}if(C.depthTexture&&!S.__autoAllocateDepthBuffer)if(B)for(let $=0;$<6;$++)Pe(S.__webglFramebuffer[$],C,$);else C.texture.mipmaps.length>0?Pe(S.__webglFramebuffer[0],C,0):Pe(S.__webglFramebuffer,C,0);else if(B){S.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[$]),S.__webglDepthbuffer[$]===void 0)S.__webglDepthbuffer[$]=i.createRenderbuffer(),dn(S.__webglDepthbuffer[$],C,!1);else{let K=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=S.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,st),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,st)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),dn(S.__webglDepthbuffer,C,!1);else{let K=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,st),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,st)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function sn(C,S,B){let $=n.get(C);S!==void 0&&fe($.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&Ze(C)}function rn(C){let S=C.texture,B=n.get(C),$=n.get(S);C.addEventListener("dispose",D),R(C);let K=C.textures,st=C.isWebGLCubeRenderTarget===!0,ot=K.length>1;if(ot||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=S.version,a.memory.textures++),st){B.__webglFramebuffer=[];for(let J=0;J<6;J++)if(S.mipmaps.length>0){B.__webglFramebuffer[J]=[];for(let q=0;q<S.mipmaps.length;q++)B.__webglFramebuffer[J][q]=i.createFramebuffer()}else B.__webglFramebuffer[J]=i.createFramebuffer()}else{if(S.mipmaps.length>0){B.__webglFramebuffer=[];for(let J=0;J<S.mipmaps.length;J++)B.__webglFramebuffer[J]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(ot)for(let J=0,q=K.length;J<q;J++){let rt=n.get(K[J]);rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&at(C)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let J=0;J<K.length;J++){let q=K[J];B.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[J]);let rt=r.convert(q.format,q.colorSpace),_t=r.convert(q.type),P=y(q.internalFormat,rt,_t,q.normalized,q.colorSpace,C.isXRRenderTarget===!0),X=me(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,X,P,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,B.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),dn(B.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(st){e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),Yt(i.TEXTURE_CUBE_MAP,S);for(let J=0;J<6;J++)if(S.mipmaps.length>0)for(let q=0;q<S.mipmaps.length;q++)fe(B.__webglFramebuffer[J][q],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,q);else fe(B.__webglFramebuffer[J],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);T(S)?_(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(ot){for(let J=0,q=K.length;J<q;J++){let rt=K[J],_t=n.get(rt),P=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(P=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(P,_t.__webglTexture),Yt(P,rt),fe(B.__webglFramebuffer,C,rt,i.COLOR_ATTACHMENT0+J,P,0),T(rt)&&_(P)}e.unbindTexture()}else{let J=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(J=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(J,$.__webglTexture),Yt(J,S),S.mipmaps.length>0)for(let q=0;q<S.mipmaps.length;q++)fe(B.__webglFramebuffer[q],C,S,i.COLOR_ATTACHMENT0,J,q);else fe(B.__webglFramebuffer,C,S,i.COLOR_ATTACHMENT0,J,0);T(S)?_(J):S.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&Ze(C)}function U(C){let S=C.textures;for(let B=0,$=S.length;B<$;B++){let K=S[B];if(T(K)&&K.mipmapsAutoUpdate===!0){let st=w(C),ot=n.get(K).__webglTexture;e.bindTexture(st,ot),_(st),e.unbindTexture()}}}let an=[];function pe(C){if(C.samples>0){if(at(C)===!1){let S=C.textures,B=C.width,$=C.height,K=i.COLOR_BUFFER_BIT,st=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=n.get(C),J=S.length>1;if(J)for(let rt=0;rt<S.length;rt++)e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ot.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ot.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ot.__webglFramebuffer);for(let rt=0;rt<S.length;rt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ot.__webglColorRenderbuffer[rt]);let _t=n.get(S[rt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,_t,0)}i.blitFramebuffer(0,0,B,$,0,0,B,$,K,i.NEAREST),l===!0&&(an.length=0,an.push(i.COLOR_ATTACHMENT0+rt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&an.push(st),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,an))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let rt=0;rt<S.length;rt++){e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,ot.__webglColorRenderbuffer[rt]);let _t=n.get(S[rt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.TEXTURE_2D,_t,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ot.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let S=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function me(C){return Math.min(s.maxSamples,C.samples)}function at(C){let S=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ae(C){let S=a.render.frame;d.get(C)!==S&&(d.set(C,S),C.update())}function Pt(C,S){let B=C.colorSpace,$=C.format,K=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||B!==ws&&B!==jn&&(Kt.getTransfer(B)===ee?($!==An||K!==qe)&&Ut("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Dt("WebGLTextures: Unsupported texture color space:",B)),S}function Bt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Gt,this.resetTextureUnits=j,this.getTextureUnits=gt,this.setTextureUnits=vt,this.setTexture2D=ut,this.setTexture2DArray=yt,this.setTexture3D=dt,this.setTextureCube=nt,this.rebindTextures=sn,this.setupRenderTarget=rn,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=pe,this.setupDepthRenderbuffer=Ze,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=at,this.dispose=G}function g0(i,t){function e(n,s=jn){let r,a=Kt.getTransfer(s);if(n===qe)return i.UNSIGNED_BYTE;if(n===_a)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ma)return i.UNSIGNED_SHORT_5_5_5_1;if(n===vl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===yl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===gl)return i.BYTE;if(n===xl)return i.SHORT;if(n===hs)return i.UNSIGNED_SHORT;if(n===ya)return i.INT;if(n===Sn)return i.UNSIGNED_INT;if(n===nn)return i.FLOAT;if(n===bn)return i.HALF_FLOAT;if(n===_l)return i.ALPHA;if(n===Ml)return i.RGB;if(n===An)return i.RGBA;if(n===In)return i.DEPTH_COMPONENT;if(n===On)return i.DEPTH_STENCIL;if(n===us)return i.RED;if(n===Sa)return i.RED_INTEGER;if(n===mi)return i.RG;if(n===ba)return i.RG_INTEGER;if(n===Aa)return i.RGBA_INTEGER;if(n===Ks||n===Qs||n===js||n===$s)if(a===ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ks)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Qs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===js)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===$s)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ks)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Qs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===js)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===$s)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===wa||n===Ta||n===Ea||n===Ca)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===wa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ta)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ea)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ca)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ra||n===Ia||n===Pa||n===La||n===Da||n===tr||n===Na)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ra||n===Ia)return a===ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Pa)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===La)return r.COMPRESSED_R11_EAC;if(n===Da)return r.COMPRESSED_SIGNED_R11_EAC;if(n===tr)return r.COMPRESSED_RG11_EAC;if(n===Na)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ua||n===Fa||n===Oa||n===Ba||n===za||n===ka||n===Ga||n===Ha||n===Va||n===Wa||n===Xa||n===Ja||n===Ya||n===qa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ua)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Fa)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Oa)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ba)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===za)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ka)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ga)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ha)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Va)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Wa)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Xa)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ja)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ya)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===qa)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Za||n===Ka||n===Qa)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Za)return a===ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ka)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Qa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ja||n===$a||n===er||n===to)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ja)return r.COMPRESSED_RED_RGTC1_EXT;if(n===$a)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===er)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===to)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Di?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var x0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,v0=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Gl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Fs(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ve({vertexShader:x0,fragmentShader:v0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Jt(new Mn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Hl=class extends Pn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,d=null,u=null,h=null,f=null,x=null,M=typeof XRWebGLBinding<"u",m=new Gl,p={},v=e.getContextAttributes(),T=null,_=null,w=[],y=[],g=new Rt,b=null,R=null,E=new Ge;E.viewport=new ne;let I=new Ge;I.viewport=new ne;let D=[E,I],L=new xa,O=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ut=w[Z];return ut===void 0&&(ut=new is,w[Z]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function(Z){let ut=w[Z];return ut===void 0&&(ut=new is,w[Z]=ut),ut.getGripSpace()},this.getHand=function(Z){let ut=w[Z];return ut===void 0&&(ut=new is,w[Z]=ut),ut.getHandSpace()};function Y(Z){let ut=y.indexOf(Z.inputSource);if(ut===-1)return;let yt=w[ut];yt!==void 0&&(yt.update(Z.inputSource,Z.frame,c||a),yt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function H(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",Q);for(let Z=0;Z<w.length;Z++){let ut=y[Z];ut!==null&&(y[Z]=null,w[Z].disconnect(ut))}O=null,G=null,m.reset();for(let Z in p)delete p[Z];if(t.setRenderTarget(T),f=null,h=null,u=null,s=null,_=null,Gt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(g.width,g.height,!1),R!==null){let Z=R.camera;Z.fov=R.fov,Z.zoom=R.zoom,Z.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&Ut("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&Ut("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return u===null&&M&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",H),s.addEventListener("inputsourceschange",Q),v.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(g),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let yt=null,dt=null,nt=null;v.depth&&(nt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,yt=v.stencil?On:In,dt=v.stencil?Di:Sn);let It={colorFormat:e.RGBA8,depthFormat:nt,scaleFactor:r};u=this.getBinding(),h=u.createProjectionLayer(It),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),_=new $e(h.textureWidth,h.textureHeight,{format:An,type:qe,depthTexture:new Zn(h.textureWidth,h.textureHeight,dt,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let yt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,yt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new $e(f.framebufferWidth,f.framebufferHeight,{format:An,type:qe,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Gt.setContext(s),Gt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Q(Z){for(let ut=0;ut<Z.removed.length;ut++){let yt=Z.removed[ut],dt=y.indexOf(yt);dt>=0&&(y[dt]=null,w[dt].disconnect(yt))}for(let ut=0;ut<Z.added.length;ut++){let yt=Z.added[ut],dt=y.indexOf(yt);if(dt===-1){for(let It=0;It<w.length;It++)if(It>=y.length){y.push(yt),dt=It;break}else if(y[It]===null){y[It]=yt,dt=It;break}if(dt===-1)break}let nt=w[dt];nt&&nt.connect(yt)}}function W(Z,ut){ut===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ut.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let ut=Z.near,yt=Z.far;m.texture!==null&&(m.depthNear>0&&(ut=m.depthNear),m.depthFar>0&&(yt=m.depthFar)),L.near=I.near=E.near=ut,L.far=I.far=E.far=yt,(O!==L.near||G!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),O=L.near,G=L.far),L.layers.mask=Z.layers.mask|6,E.layers.mask=L.layers.mask&-5,I.layers.mask=L.layers.mask&-3;let dt=Z.parent,nt=L.cameras;W(L,dt);for(let It=0;It<nt.length;It++)W(nt[It],dt);L.projectionMatrix.copy(E.projectionMatrix),L.projectionMatrixInverse.copy(E.projectionMatrixInverse),R===null&&Z.isPerspectiveCamera&&(R={camera:Z,fov:Z.fov,zoom:Z.zoom}),j(Z,L,dt)};function j(Z,ut,yt){yt===null?Z.matrix.copy(ut.matrixWorld):(Z.matrix.copy(yt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ut.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ut.projectionMatrix),Z.projectionMatrixInverse.copy(ut.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Kr*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(Z){l=Z,h!==null&&(h.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(Z){return p[Z]};let gt=null;function vt(Z,ut){if(d=ut.getViewerPose(c||a),x=ut,d!==null){let yt=d.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let dt=!1;yt.length!==L.cameras.length&&(L.cameras.length=0,dt=!0);for(let Et=0;Et<yt.length;Et++){let Yt=yt[Et],$t=null;if(f!==null)$t=f.getViewport(Yt);else{let de=u.getViewSubImage(h,Yt);$t=de.viewport,Et===0&&(t.setRenderTargetTextures(_,de.colorTexture,de.depthStencilTexture),t.setRenderTarget(_))}let zt=D[Et];zt===void 0&&(zt=new Ge,zt.layers.enable(Et),zt.viewport=new ne,D[Et]=zt),zt.matrix.fromArray(Yt.transform.matrix),zt.matrix.decompose(zt.position,zt.quaternion,zt.scale),zt.projectionMatrix.fromArray(Yt.projectionMatrix),zt.projectionMatrixInverse.copy(zt.projectionMatrix).invert(),zt.viewport.set($t.x,$t.y,$t.width,$t.height),Et===0&&(L.matrix.copy(zt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),dt===!0&&L.cameras.push(zt)}let nt=s.enabledFeatures;if(nt&&nt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){u=n.getBinding();let Et=u.getDepthInformation(yt[0]);Et&&Et.isValid&&Et.texture&&m.init(Et,s.renderState)}if(nt&&nt.includes("camera-access")&&M){t.state.unbindTexture(),u=n.getBinding();for(let Et=0;Et<yt.length;Et++){let Yt=yt[Et].camera;if(Yt){let $t=p[Yt];$t||($t=new Fs,p[Yt]=$t);let zt=u.getCameraImage(Yt);$t.sourceTexture=zt}}}}for(let yt=0;yt<w.length;yt++){let dt=y[yt],nt=w[yt];dt!==null&&nt!==void 0&&nt.update(dt,ut,c||a)}gt&&gt(Z,ut),ut.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ut}),x=null}let Gt=new Yh;Gt.setAnimationLoop(vt),this.setAnimationLoop=function(Z){gt=Z},this.dispose=function(){}}},y0=new Wt,iu=new Ot;iu.set(-1,0,0,0,1,0,0,0,1);function _0(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Cl(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,T,_){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),d(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),h(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),x(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),M(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,v,T):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===We&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===We&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=t.get(p),T=v.envMap,_=v.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(y0.makeRotationFromEuler(_)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(iu),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,T){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=T*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function d(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,v){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===We&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,p){p.matcap&&(m.matcap.value=p.matcap)}function M(m,p){let v=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function M0(i,t,e,n){let s={},r={};function a(v,T){let _=T.program;n.uniformBlockBinding(v,_,s[v.id])}function o(v,T){let _=s[v.id];_===void 0&&(x(v),_=l(v),s[v.id]=_,v.addEventListener("dispose",m));let w=T.program;n.updateUBOMapping(v,w);let y=t.render.frame;r[v.id]!==y&&(c(v),r[v.id]=y)}function l(v){let T=i.createBuffer(),_=v.__size,w=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,_,w),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(v){let T=s[v.id],_=v.uniforms,w=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let y=0,g=_.length;y<g;y++){let b=_[y];if(Array.isArray(b))for(let R=0,E=b.length;R<E;R++)d(b[R],y,R,w);else d(b,y,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(v,T,_,w){if(h(v,T,_,w)===!0){let y=v.__offset,g=v.value;if(Array.isArray(g)){let b=0;for(let R=0;R<g.length;R++){let E=g[R],I=M(E,!0);u(E,v.__data,b),b+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(g,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,v.__data)}}function u(v,T,_){typeof v=="number"||typeof v=="boolean"?T[_]=v:v.isMatrix3?(T[_]=v.elements[0],T[_+1]=v.elements[1],T[_+2]=v.elements[2],T[_+3]=0,T[_+4]=v.elements[3],T[_+5]=v.elements[4],T[_+6]=v.elements[5],T[_+7]=0,T[_+8]=v.elements[6],T[_+9]=v.elements[7],T[_+10]=v.elements[8],T[_+11]=0):ArrayBuffer.isView(v)?T.set(v.subarray(0,T.length-_),_):v.toArray(T,_)}function h(v,T,_,w){let y=v.value,g=T+"_"+_;if(Array.isArray(y)){w[g]===void 0&&(w[g]=[]);let b=w[g],R=!1;for(let E=0;E<y.length;E++)f(y[E],b,E)===!0&&(R=!0);return R}return f(y,w,g)}function f(v,T,_){if(T[_]===void 0)return typeof v=="number"||typeof v=="boolean"?T[_]=v:ArrayBuffer.isView(v)?T[_]=v.slice():T[_]=v.clone(),!0;{let w=T[_];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return T[_]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(w.equals(v)===!1)return w.copy(v),!0}}return!1}function x(v){let T=v.uniforms,_=0,w=16;for(let g=0,b=T.length;g<b;g++){let R=Array.isArray(T[g])?T[g]:[T[g]];for(let E=0,I=R.length;E<I;E++){let D=R[E],L=Array.isArray(D.value)?D.value:[D.value],O=Array.isArray(T[g])||Array.isArray(D.value),G=_;for(let H=0,Q=L.length;H<Q;H++){let W=L[H],j=M(W,O),gt=_%w,vt=gt%j.boundary,Gt=gt+vt;_+=vt,Gt!==0&&w-Gt<j.storage&&(_+=w-Gt),H===0&&(G=_),_+=j.storage}let Y=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new Y((_-G)/Float32Array.BYTES_PER_ELEMENT),D.__offset=G}}let y=_%w;return y>0&&(_+=w-y),v.__size=_,v.__cache={},this}function M(v,T){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=16,_.storage=48):v.isMatrix4?(_.boundary=16,_.storage=64):v.isTexture?Ut("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(_.boundary=16,_.storage=v.byteLength):Ut("WebGLRenderer: Unsupported uniform value type.",v),T===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(v){let T=v.target;T.removeEventListener("dispose",m),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:p}}var S0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Bn=null;function b0(){return Bn===null&&(Bn=new Ti(S0,16,16,mi,bn),Bn.name="DFG_LUT",Bn.minFilter=Le,Bn.magFilter=Le,Bn.wrapS=Cn,Bn.wrapT=Cn,Bn.generateMipmaps=!1,Bn.needsUpdate=!0),Bn}var oo=class{constructor(t={}){let{canvas:e=vh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1,outputBufferType:f=qe}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let M=f,m=new Set([Aa,ba,Sa]),p=new Set([qe,Sn,hs,Di,_a,Ma]),v=new Uint32Array(4),T=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,y=null,g=[],b=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,I=!1,D=null,L=null,O=null,G=null;this._outputColorSpace=Me;let Y=0,H=0,Q=null,W=-1,j=null,gt=new ne,vt=new ne,Gt=null,Z=new Ft(0),ut=0,yt=e.width,dt=e.height,nt=1,It=null,ue=null,Et=new ne(0,0,yt,dt),Yt=new ne(0,0,yt,dt),$t=!1,zt=new li,de=new ea,se=!1,be=!1,fe=new Wt,dn=new F,Pe=new ne,Ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},sn=!1;function rn(){return Q===null?nt:1}let U=n;function an(A,N){return e.getContext(A,N)}let pe,me,at,Ae,Pt,Bt,C,S,B,$,K,st,ot,J,q,rt,_t,P,X,tt,it,ht,ft;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",kt,!1),e.addEventListener("webglcontextrestored",At,!1),e.addEventListener("webglcontextcreationerror",pt,!1),U===null){let N="webgl2";if(U=an(N,A),U===null)throw an(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Lt()}catch(A){throw e.removeEventListener("webglcontextlost",kt,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),Dt("WebGLRenderer: "+A.message),A}function Lt(){pe=new Nm(U),pe.init(),it=new g0(U,pe),me=new bm(U,pe,t,it),at=new p0(U,pe),me.reversedDepthBuffer&&h&&at.buffers.depth.setReversed(!0),L=U.createFramebuffer(),O=U.createFramebuffer(),G=U.createFramebuffer(),Ae=new Om(U),Pt=new t0,Bt=new m0(U,pe,at,Pt,me,it,Ae),C=new Dm(E),S=new Ud(U),ht=new Mm(U,S),B=new Um(U,S,Ae,ht),$=new zm(U,B,S,ht,Ae),P=new Bm(U,me,Bt),q=new Am(Pt),K=new $g(E,C,pe,me,ht,q),st=new _0(E,Pt),ot=new n0,J=new l0(pe),_t=new _m(E,C,at,$,x,l),rt=new f0(E,$,me),ft=new M0(U,Ae,me,at),X=new Sm(U,pe,Ae),tt=new Fm(U,pe,Ae),Ae.programs=K.programs,E.capabilities=me,E.extensions=pe,E.properties=Pt,E.renderLists=ot,E.shadowMap=rt,E.state=at,E.info=Ae}M!==qe&&(R=new Gm(M,e.width,e.height,o,s,r));let et=new Hl(E,U);this.xr=et,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let A=pe.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=pe.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return nt},this.setPixelRatio=function(A){A===void 0||A===nt||(nt=A,this.setSize(yt,dt,!1))},this.getSize=function(A){return A.set(yt,dt)},this.setSize=function(A,N,V=!0){if(et.isPresenting){Ut("WebGLRenderer: Can't change size while VR device is presenting.");return}yt=A,dt=N,e.width=Math.floor(A*nt),e.height=Math.floor(N*nt),V===!0&&(e.style.width=A+"px",e.style.height=N+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,A,N)},this.getDrawingBufferSize=function(A){return A.set(yt*nt,dt*nt).floor()},this.setDrawingBufferSize=function(A,N,V){yt=A,dt=N,nt=V,e.width=Math.floor(A*V),e.height=Math.floor(N*V),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,A,N)},this.setEffects=function(A){if(M===qe){Dt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let N=0;N<A.length;N++)if(A[N].isOutputPass===!0){Ut("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(gt)},this.getViewport=function(A){return A.copy(Et)},this.setViewport=function(A,N,V,z){A.isVector4?Et.set(A.x,A.y,A.z,A.w):Et.set(A,N,V,z),at.viewport(gt.copy(Et).multiplyScalar(rn()).round())},this.getScissor=function(A){return A.copy(Yt)},this.setScissor=function(A,N,V,z){A.isVector4?Yt.set(A.x,A.y,A.z,A.w):Yt.set(A,N,V,z),at.scissor(vt.copy(Yt).multiplyScalar(rn()).round())},this.getScissorTest=function(){return $t},this.setScissorTest=function(A){at.setScissorTest($t=A)},this.setOpaqueSort=function(A){It=A},this.setTransparentSort=function(A){ue=A},this.getClearColor=function(A){return A.copy(_t.getClearColor())},this.setClearColor=function(){_t.setClearColor(...arguments)},this.getClearAlpha=function(){return _t.getClearAlpha()},this.setClearAlpha=function(){_t.setClearAlpha(...arguments)},this.clear=function(A=!0,N=!0,V=!0){let z=0;if(A){let k=!1;if(Q!==null){let lt=Q.texture.format;k=m.has(lt)}if(k){let lt=Q.texture.type,Mt=p.has(lt),ct=_t.getClearColor(),xt=_t.getClearAlpha(),Ct=ct.r,Nt=ct.g,Zt=ct.b;Mt?(v[0]=Ct,v[1]=Nt,v[2]=Zt,v[3]=xt,U.clearBufferuiv(U.COLOR,0,v)):(T[0]=Ct,T[1]=Nt,T[2]=Zt,T[3]=xt,U.clearBufferiv(U.COLOR,0,T))}else z|=U.COLOR_BUFFER_BIT}N&&(z|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(z|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&U.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),D=A},this.dispose=function(){e.removeEventListener("webglcontextlost",kt,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),R!==null&&R.dispose(),_t.dispose(),ot.dispose(),J.dispose(),Bt.dispose(),Pt.dispose(),C.dispose(),$.dispose(),B.dispose(),ht.dispose(),ft.dispose(),K.dispose(),et.dispose(),et.removeEventListener("sessionstart",tc),et.removeEventListener("sessionend",ec),vi.stop()};function kt(A){A.preventDefault(),Tl("WebGLRenderer: Context Lost."),I=!0}function At(){Tl("WebGLRenderer: Context Restored."),I=!1;let A=Ae.autoReset,N=rt.enabled,V=rt.autoUpdate,z=rt.needsUpdate,k=rt.type;Lt(),Ae.autoReset=A,rt.enabled=N,rt.autoUpdate=V,rt.needsUpdate=z,rt.type=k}function pt(A){Dt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Ht(A){let N=A.target;N.removeEventListener("dispose",Ht),ye(N)}function ye(A){fn(A),Pt.remove(A)}function fn(A){let N=Pt.get(A).programs;N!==void 0&&(N.forEach(function(V){K.releaseProgram(V)}),(A.isShaderMaterial||A.isNodeMaterial)&&K.releaseShaderCache(A))}this.renderBufferDirect=function(A,N,V,z,k,lt){N===null&&(N=Ze);let Mt=k.isMesh&&k.matrixWorld.determinantAffine()<0,ct=zu(A,N,V,z,k);at.setMaterial(z,Mt);let xt=V.index,Ct=1;if(z.wireframe===!0){if(xt=B.getWireframeAttribute(V),xt===void 0)return;Ct=2}let Nt=V.drawRange,Zt=V.attributes.position,bt=Nt.start*Ct,Xt=(Nt.start+Nt.count)*Ct;lt!==null&&(bt=Math.max(bt,lt.start*Ct),Xt=Math.min(Xt,(lt.start+lt.count)*Ct)),xt!==null?(bt=Math.max(bt,0),Xt=Math.min(Xt,xt.count)):Zt!=null&&(bt=Math.max(bt,0),Xt=Math.min(Xt,Zt.count));let xe=Xt-bt;if(xe<0||xe===1/0)return;ht.setup(k,z,ct,V,xt);let le,oe=X;if(xt!==null&&(le=S.get(xt),oe=tt,oe.setIndex(le)),k.isMesh)z.wireframe===!0?(at.setLineWidth(z.wireframeLinewidth*rn()),oe.setMode(U.LINES)):oe.setMode(U.TRIANGLES);else if(k.isLine){let De=z.linewidth;De===void 0&&(De=1),at.setLineWidth(De*rn()),k.isLineSegments?oe.setMode(U.LINES):k.isLineLoop?oe.setMode(U.LINE_LOOP):oe.setMode(U.LINE_STRIP)}else k.isPoints?oe.setMode(U.POINTS):k.isSprite&&oe.setMode(U.TRIANGLES);if(k.isBatchedMesh)if(pe.get("WEBGL_multi_draw"))oe.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let De=k._multiDrawStarts,St=k._multiDrawCounts,ke=k._multiDrawCount,te=xt?S.get(xt).bytesPerElement:1,yi=Pt.get(z).currentProgram.getUniforms();for(let Ne=0;Ne<ke;Ne++)yi.setValue(U,"_gl_DrawID",Ne),oe.render(De[Ne]/te,St[Ne])}else if(k.isInstancedMesh)oe.renderInstances(bt,xe,k.count);else if(V.isInstancedBufferGeometry){let De=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,St=Math.min(V.instanceCount,De);oe.renderInstances(bt,xe,St)}else oe.render(bt,xe)};function $l(A,N,V,z){D!==null&&A.isNodeMaterial&&D.setObject(z,A),se===!0&&q.setState(A,V,!1),A.transparent===!0&&A.side===Ye&&A.forceSinglePass===!1?(A.side=We,A.needsUpdate=!0,xs(A,N,z),A.side=fi,A.needsUpdate=!0,xs(A,N,z),A.side=Ye):xs(A,N,z)}this.compile=function(A,N,V=null){V===null&&(V=A),D!==null&&D.renderStart(A,N,V),y=J.get(V),y.init(N),b.push(y),V.traverseVisible(function(k){k.isLight&&k.layers.test(N.layers)&&(y.pushLight(k),k.castShadow&&y.pushShadow(k))}),A!==V&&A.traverseVisible(function(k){k.isLight&&k.layers.test(N.layers)&&(y.pushLight(k),k.castShadow&&y.pushShadow(k))}),y.setupLights(),D!==null&&D.updateLights(y.state.lightsArray),be=this.localClippingEnabled,se=q.init(this.clippingPlanes,be),se===!0&&q.setGlobalState(this.clippingPlanes,N),D!==null&&rt.render(y.state.shadowsArray,V,N);let z=new Set;return A.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let lt=k.material;if(lt)if(Array.isArray(lt))for(let Mt=0;Mt<lt.length;Mt++){let ct=lt[Mt];$l(ct,V,N,k),z.add(ct)}else $l(lt,V,N,k),z.add(lt)}),y=b.pop(),D!==null&&D.renderEnd(),z},this.compileAsync=function(A,N,V=null){let z=this.compile(A,N,V);return new Promise(k=>{function lt(){if(z.forEach(function(Mt){let xt=Pt.get(Mt).currentProgram;(xt===void 0||xt.isReady())&&z.delete(Mt)}),z.size===0){k(A);return}setTimeout(lt,10)}pe.get("KHR_parallel_shader_compile")!==null?lt():setTimeout(lt,10)})};let Mo=null;function Ou(A){Mo&&Mo(A)}function tc(){vi.stop()}function ec(){vi.start()}let vi=new Yh;vi.setAnimationLoop(Ou),typeof self<"u"&&vi.setContext(self),this.setAnimationLoop=function(A){Mo=A,et.setAnimationLoop(A),A===null?vi.stop():vi.start()},et.addEventListener("sessionstart",tc),et.addEventListener("sessionend",ec),this.render=function(A,N){if(N!==void 0&&N.isCamera!==!0){Dt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;D!==null&&D.renderStart(A,N);let V=et.enabled===!0&&et.isPresenting===!0,z=R!==null&&(Q===null||V)&&R.begin(E,Q);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(et.cameraAutoUpdate===!0&&et.updateCamera(N),N=et.getCamera()),A.isScene===!0&&A.onBeforeRender(E,A,N,Q),y=J.get(A,b.length),y.init(N),y.state.textureUnits=Bt.getTextureUnits(),b.push(y),fe.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?de.setFromArrayCamera(N):zt.setFromProjectionMatrix(fe,ln,N.reversedDepth),be=this.localClippingEnabled,se=q.init(this.clippingPlanes,be),w=ot.get(A,g.length),w.init(),g.push(w),this.info.render.frame++,et.enabled===!0&&et.isPresenting===!0){let Mt=E.xr.getDepthSensingMesh();Mt!==null&&So(Mt,N,-1/0,E.sortObjects)}So(A,N,0,E.sortObjects),w.finish(),D!==null&&D.updateLights(y.state.lightsArray),E.sortObjects===!0&&w.sort(It,ue),sn=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,sn&&_t.addToRenderList(w,A),this.info.autoReset===!0&&this.info.reset(),se===!0&&q.beginShadows();let k=y.state.shadowsArray;if(rt.render(k,A,N),se===!0&&q.endShadows(),(z&&R.hasRenderPass())===!1){let Mt=w.opaque,ct=w.transmissive;if(y.setupLights(),N.isArrayCamera){let xt=N.cameras;if(ct.length>0)for(let Ct=0,Nt=xt.length;Ct<Nt;Ct++){let Zt=xt[Ct];ic(Mt,ct,A,Zt)}sn&&_t.render(A);for(let Ct=0,Nt=xt.length;Ct<Nt;Ct++){let Zt=xt[Ct];nc(w,A,Zt,Zt.viewport)}}else ct.length>0&&ic(Mt,ct,A,N),sn&&_t.render(A),nc(w,A,N)}Q!==null&&H===0&&(Bt.updateMultisampleRenderTarget(Q),Bt.updateRenderTargetMipmap(Q)),z&&R.end(E),A.isScene===!0&&A.onAfterRender(E,A,N),ht.resetDefaultState(),W=-1,j=null,b.pop(),b.length>0?(y=b[b.length-1],Bt.setTextureUnits(y.state.textureUnits),se===!0&&q.setGlobalState(E.clippingPlanes,y.state.camera)):y=null,g.pop(),g.length>0?w=g[g.length-1]:w=null,D!==null&&D.renderEnd()};function So(A,N,V,z){if(A.visible===!1)return;if(A.layers.test(N.layers)){if(A.isGroup)V=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(N);else if(A.isLight)y.pushLight(A),A.castShadow&&y.pushShadow(A);else if(A.isSprite){let Mt=N.isArrayCamera?de:zt;if(!A.frustumCulled||A.intersectsFrustum(Mt)){z&&Pe.setFromMatrixPosition(A.matrixWorld).applyMatrix4(fe);let ct=$.update(A),xt=A.material;xt.visible&&w.push(A,ct,xt,V,Pe.z,null,N)}}else if(A.isMesh||A.isLine||A.isPoints){let Mt=N.isArrayCamera?de:zt;if(!A.frustumCulled||A.intersectsFrustum(Mt)){let ct=$.update(A),xt=A.material;if(z&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Pe.copy(A.boundingSphere.center)):(ct.boundingSphere===null&&ct.computeBoundingSphere(),Pe.copy(ct.boundingSphere.center)),Pe.applyMatrix4(A.matrixWorld).applyMatrix4(fe)),Array.isArray(xt)){let Ct=ct.groups;for(let Nt=0,Zt=Ct.length;Nt<Zt;Nt++){let bt=Ct[Nt],Xt=xt[bt.materialIndex];Xt&&Xt.visible&&w.push(A,ct,Xt,V,Pe.z,bt,N)}}else xt.visible&&w.push(A,ct,xt,V,Pe.z,null,N)}}}let lt=A.children;for(let Mt=0,ct=lt.length;Mt<ct;Mt++)So(lt[Mt],N,V,z)}function nc(A,N,V,z){let{opaque:k,transmissive:lt,transparent:Mt}=A;y.setupLightsView(V),se===!0&&q.setGlobalState(E.clippingPlanes,V),z&&at.viewport(gt.copy(z)),k.length>0&&cr(k,N,V),lt.length>0&&cr(lt,N,V),Mt.length>0&&cr(Mt,N,V),at.buffers.depth.setTest(!0),at.buffers.depth.setMask(!0),at.buffers.color.setMask(!0),at.setPolygonOffset(!1)}function ic(A,N,V,z){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[z.id]===void 0){let bt=pe.has("EXT_color_buffer_half_float")||pe.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[z.id]=new $e(1,1,{generateMipmaps:!0,type:bt?bn:qe,minFilter:Qn,samples:Math.max(4,me.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Kt.workingColorSpace})}let lt=y.state.transmissionRenderTarget[z.id],Mt=z.viewport||gt;lt.setSize(Mt.z*E.transmissionResolutionScale,Mt.w*E.transmissionResolutionScale);let ct=E.getRenderTarget(),xt=E.getActiveCubeFace(),Ct=E.getActiveMipmapLevel();E.setRenderTarget(lt),E.getClearColor(Z),ut=E.getClearAlpha(),ut<1&&E.setClearColor(16777215,.5),E.clear(),sn&&_t.render(V);let Nt=E.toneMapping;E.toneMapping=Fn;let Zt=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),y.setupLightsView(z),se===!0&&q.setGlobalState(E.clippingPlanes,z),cr(A,V,z),Bt.updateMultisampleRenderTarget(lt),Bt.updateRenderTargetMipmap(lt),pe.has("WEBGL_multisampled_render_to_texture")===!1){let bt=!1;for(let Xt=0,xe=N.length;Xt<xe;Xt++){let le=N[Xt],{object:oe,geometry:De,material:St,group:ke}=le;if(St.side===Ye&&oe.layers.test(z.layers)){let te=St.side;St.side=We,St.needsUpdate=!0,sc(oe,V,z,De,St,ke),St.side=te,St.needsUpdate=!0,bt=!0}}bt===!0&&(Bt.updateMultisampleRenderTarget(lt),Bt.updateRenderTargetMipmap(lt))}E.setRenderTarget(ct,xt,Ct),E.setClearColor(Z,ut),Zt!==void 0&&(z.viewport=Zt),E.toneMapping=Nt}function cr(A,N,V){let z=N.isScene===!0?N.overrideMaterial:null;for(let k=0,lt=A.length;k<lt;k++){let Mt=A[k],{object:ct,geometry:xt,group:Ct}=Mt,Nt=Mt.material;Nt.allowOverride===!0&&z!==null&&(Nt=z),ct.layers.test(V.layers)&&sc(ct,N,V,xt,Nt,Ct)}}function sc(A,N,V,z,k,lt){D!==null&&k.isNodeMaterial&&D.setObject(A,k),A.onBeforeRender(E,N,V,z,k,lt),A.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),k.onBeforeRender(E,N,V,z,A,lt),k.transparent===!0&&k.side===Ye&&k.forceSinglePass===!1?(k.side=We,k.needsUpdate=!0,E.renderBufferDirect(V,N,z,k,A,lt),k.side=fi,k.needsUpdate=!0,E.renderBufferDirect(V,N,z,k,A,lt),k.side=Ye):E.renderBufferDirect(V,N,z,k,A,lt),A.onAfterRender(E,N,V,z,k,lt)}function rc(A){let N=0;for(let V of A)V.texture!==null&&N++;return N}function xs(A,N,V){N.isScene!==!0&&(N=Ze);let z=Pt.get(A),k=y.state.lights,lt=y.state.shadowsArray,Mt=k.state.version,ct=K.getParameters(A,k.state,lt,N,V,y.state.lightProbeGridArray),xt=K.getProgramCacheKey(ct),Ct=z.programs;z.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?N.environment:null,z.fog=N.fog;let Nt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;z.envMap=C.get(A.envMap||z.environment,Nt),z.envMapRotation=z.environment!==null&&A.envMap===null?N.environmentRotation:A.envMapRotation,Ct===void 0&&(A.addEventListener("dispose",Ht),Ct=new Map,z.programs=Ct,z.programVariants=new Map);let Zt=Ct.get(xt);if(Zt!==void 0){if(z.currentProgram===Zt&&z.lightsStateVersion===Mt)return oc(A,ct),Zt}else ct.uniforms=K.getUniforms(A),D!==null&&A.isNodeMaterial&&D.build(A,V,ct),A.onBeforeCompile(ct,E),Zt=K.acquireProgram(ct,xt),Ct.set(xt,Zt),z.uniforms=ct.uniforms;let bt=z.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(bt.clippingPlanes=q.uniform),oc(A,ct),z.needsLights=Gu(A),z.lightsStateVersion=Mt,z.needsLights&&(bt.ambientLightColor.value=k.state.ambient,bt.sunLights.value=k.state.sun,bt.sunLightShadows.value=k.state.sunShadow,bt.directionalLights.value=k.state.directional,bt.directionalLightShadows.value=k.state.directionalShadow,bt.spotLights.value=k.state.spot,bt.spotLightShadows.value=k.state.spotShadow,bt.rectAreaLights.value=k.state.rectArea,bt.ltc_1.value=k.state.rectAreaLTC1,bt.ltc_2.value=k.state.rectAreaLTC2,bt.pointLights.value=k.state.point,bt.pointLightShadows.value=k.state.pointShadow,bt.hemisphereLights.value=k.state.hemi,bt.sunShadowMatrix.value=k.state.sunShadowMatrix,bt.sunShadowCascade.value=k.state.sunShadowCascade,bt.directionalShadowMatrix.value=k.state.directionalShadowMatrix,bt.spotLightMatrix.value=k.state.spotLightMatrix,bt.spotLightMap.value=k.state.spotLightMap,bt.pointShadowMatrix.value=k.state.pointShadowMatrix),z.numLightProbeGrids=rc(y.state.lightProbeGridArray),z.currentProgram=Zt,z.uniformsList=null,Zt}function Bu(A,N,V,z,k){let lt=Pt.get(A),Mt=lt.currentProgram.id+","+z+","+k,ct=lt.programVariants.get(Mt);return ct===void 0?(ct=xs(A,N,V),lt.programVariants.set(Mt,ct)):(lt.currentProgram=ct,lt.uniformsList=null,lt.outputColorSpace=z,lt.toneMapping=k),ct}function ac(A){if(A.uniformsList===null){let N=A.currentProgram.getUniforms();A.uniformsList=ds.seqWithValue(N.seq,A.uniforms)}return A.uniformsList}function oc(A,N){let V=Pt.get(A);V.outputColorSpace=N.outputColorSpace,V.batching=N.batching,V.batchingColor=N.batchingColor,V.instancing=N.instancing,V.instancingColor=N.instancingColor,V.instancingMorph=N.instancingMorph,V.skinning=N.skinning,V.morphTargets=N.morphTargets,V.morphNormals=N.morphNormals,V.morphColors=N.morphColors,V.morphTargetsCount=N.morphTargetsCount,V.numClippingPlanes=N.numClippingPlanes,V.numIntersection=N.numClipIntersection,V.vertexAlphas=N.vertexAlphas,V.vertexTangents=N.vertexTangents,V.toneMapping=N.toneMapping}function zu(A,N,V,z,k){N.isScene!==!0&&(N=Ze),Bt.resetTextureUnits();let lt=N.fog,Mt=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?N.environment:null,ct=Q===null?E.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Kt.workingColorSpace,xt=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Ct=C.get(z.envMap||Mt,xt),Nt=z.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Zt=!!V.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),bt=!!V.morphAttributes.position,Xt=!!V.morphAttributes.normal,xe=!!V.morphAttributes.color,le=Fn;z.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(le=E.toneMapping);let oe=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,De=oe!==void 0?oe.length:0,St=Pt.get(z),ke=y.state.lights;if(se===!0&&(be===!0||A!==j)){let ce=A===j&&z.id===W;q.setState(z,A,ce)}let te=!1,yi=!1;z.version===St.__version?St.needsLights&&St.lightsStateVersion!==ke.state.version||k.isBatchedMesh&&St.batching===!1||!k.isBatchedMesh&&St.batching===!0||k.isBatchedMesh&&St.batchingColor===!0&&k._colorsTexture===null||k.isBatchedMesh&&St.batchingColor===!1&&k._colorsTexture!==null||k.isInstancedMesh&&St.instancing===!1||!k.isInstancedMesh&&St.instancing===!0||k.isSkinnedMesh&&St.skinning===!1||!k.isSkinnedMesh&&St.skinning===!0||k.isInstancedMesh&&St.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&St.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&St.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&St.instancingMorph===!1&&k.morphTexture!==null||St.envMap!==Ct||z.fog===!0&&St.fog!==lt||St.numClippingPlanes!==void 0&&(St.numClippingPlanes!==q.numPlanes||St.numIntersection!==q.numIntersection)||St.vertexAlphas!==Nt||St.vertexTangents!==Zt||St.morphTargets!==bt||St.morphNormals!==Xt||St.morphColors!==xe||St.morphTargetsCount!==De||St.numLightProbeGrids!==rc(y.state.lightProbeGridArray)?te=!0:(St.outputColorSpace!==ct||St.toneMapping!==le)&&(yi=!0):(te=!0,St.__version=z.version);let Ne=St.currentProgram;(te===!0||yi===!0)&&(Ne=yi===!0?Bu(z,N,k,ct,le):xs(z,N,k),D&&z.isNodeMaterial&&D.onUpdateProgram(z,Ne,St));let hr=!1,ni=!1,_i=!1,jt=Ne.getUniforms(),Re=St.uniforms;if(at.useProgram(Ne.program)&&(hr=!0,ni=!0,_i=!0),z.id!==W&&(W=z.id,ni=!0),hr||j!==A){at.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),jt.setValue(U,"projectionMatrix",A.projectionMatrix),jt.setValue(U,"viewMatrix",A.matrixWorldInverse);let we=jt.map.cameraPosition;we!==void 0&&we.setValue(U,dn.setFromMatrixPosition(A.matrixWorld)),me.logarithmicDepthBuffer&&jt.setValue(U,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&jt.setValue(U,"isOrthographic",A.isOrthographicCamera===!0),j!==A&&(j=A,ni=!0,_i=!0)}if(St.needsLights&&(ke.state.sunShadowMap.length>0&&jt.setValue(U,"sunShadowMap",ke.state.sunShadowMap,Bt),ke.state.directionalShadowMap.length>0&&jt.setValue(U,"directionalShadowMap",ke.state.directionalShadowMap,Bt),ke.state.spotShadowMap.length>0&&jt.setValue(U,"spotShadowMap",ke.state.spotShadowMap,Bt),ke.state.pointShadowMap.length>0&&jt.setValue(U,"pointShadowMap",ke.state.pointShadowMap,Bt)),k.isSkinnedMesh){jt.setOptional(U,k,"bindMatrix"),jt.setOptional(U,k,"bindMatrixInverse");let ce=k.skeleton;ce&&(ce.boneTexture===null&&ce.computeBoneTexture(),jt.setValue(U,"boneTexture",ce.boneTexture,Bt))}k.isBatchedMesh&&(jt.setOptional(U,k,"batchingTexture"),jt.setValue(U,"batchingTexture",k._matricesTexture,Bt),jt.setOptional(U,k,"batchingIdTexture"),jt.setValue(U,"batchingIdTexture",k._indirectTexture,Bt),jt.setOptional(U,k,"batchingColorTexture"),k._colorsTexture!==null&&jt.setValue(U,"batchingColorTexture",k._colorsTexture,Bt));let pn=V.morphAttributes;if((pn.position!==void 0||pn.normal!==void 0||pn.color!==void 0)&&P.update(k,V,Ne),(ni||St.receiveShadow!==k.receiveShadow)&&(St.receiveShadow=k.receiveShadow,jt.setValue(U,"receiveShadow",k.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&N.environment!==null&&(Re.envMapIntensity.value=N.environmentIntensity),Re.dfgLUT!==void 0&&(Re.dfgLUT.value=b0()),ni){if(jt.setValue(U,"toneMappingExposure",E.toneMappingExposure),St.needsLights&&ku(Re,_i),lt&&z.fog===!0&&st.refreshFogUniforms(Re,lt),st.refreshMaterialUniforms(Re,z,nt,dt,y.state.transmissionRenderTarget[A.id]),St.needsLights&&St.numLightProbeGrids>0){let ce=_,we=0;for(let wn of y.state.lightProbeGridArray)wn.texture!==null&&(ce.textures[we]=wn.texture,ce.min[we]=wn.boundingBox.min,ce.max[we]=wn.boundingBox.max,ce.resolution[we]=wn.resolution,ce.intensity[we]=wn.intensity,we++);for(let wn in ce)ce[wn].length=we;Re.probesSH.value=ce.textures,Re.probesMin.value=ce.min,Re.probesMax.value=ce.max,Re.probesResolution.value=ce.resolution,Re.probesIntensity.value=ce.intensity}ds.upload(U,ac(St),Re,Bt)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(ds.upload(U,ac(St),Re,Bt),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&jt.setValue(U,"center",k.center),jt.setValue(U,"modelViewMatrix",k.modelViewMatrix),jt.setValue(U,"normalMatrix",k.normalMatrix),jt.setValue(U,"modelMatrix",k.matrixWorld),z.uniformsGroups!==void 0){let ce=z.uniformsGroups;for(let we=0,wn=ce.length;we<wn;we++){let cc=ce[we];ft.update(cc,Ne),ft.bind(cc,Ne)}}return Ne}function ku(A,N){A.ambientLightColor.needsUpdate=N,A.sunLights.needsUpdate=N,A.sunLightShadows.needsUpdate=N,A.directionalLights.needsUpdate=N,A.directionalLightShadows.needsUpdate=N,A.pointLights.needsUpdate=N,A.pointLightShadows.needsUpdate=N,A.spotLights.needsUpdate=N,A.spotLightShadows.needsUpdate=N,A.rectAreaLights.needsUpdate=N,A.hemisphereLights.needsUpdate=N}function Gu(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(A,N,V){let z=Pt.get(A);z.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Pt.get(A.texture).__webglTexture=N,Pt.get(A.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:V,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,N){let V=Pt.get(A);V.__webglFramebuffer=N,V.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(A,N=0,V=0){Q=A,Y=N,H=V;let z=null,k=!1,lt=!1;if(A){let ct=Pt.get(A);if(ct.__useDefaultFramebuffer!==void 0){at.bindFramebuffer(U.FRAMEBUFFER,ct.__webglFramebuffer),gt.copy(A.viewport),vt.copy(A.scissor),Gt=A.scissorTest,at.viewport(gt),at.scissor(vt),at.setScissorTest(Gt),W=-1;return}else if(ct.__webglFramebuffer===void 0)Bt.setupRenderTarget(A);else if(ct.__hasExternalTextures)Bt.rebindTextures(A,Pt.get(A.texture).__webglTexture,Pt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Nt=A.depthTexture;if(ct.__boundDepthTexture!==Nt){if(Nt!==null&&Pt.has(Nt)&&(A.width!==Nt.image.width||A.height!==Nt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Bt.setupDepthRenderbuffer(A)}}let xt=A.texture;(xt.isData3DTexture||xt.isDataArrayTexture||xt.isCompressedArrayTexture)&&(lt=!0);let Ct=Pt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ct[N])?z=Ct[N][V]:z=Ct[N],k=!0):A.samples>0&&Bt.useMultisampledRTT(A)===!1?z=Pt.get(A).__webglMultisampledFramebuffer:Array.isArray(Ct)?z=Ct[V]:z=Ct,gt.copy(A.viewport),vt.copy(A.scissor),Gt=A.scissorTest}else gt.copy(Et).multiplyScalar(nt).round(),vt.copy(Yt).multiplyScalar(nt).round(),Gt=$t;if(V!==0&&(z=L),at.bindFramebuffer(U.FRAMEBUFFER,z)&&at.drawBuffers(A,z),at.viewport(gt),at.scissor(vt),at.setScissorTest(Gt),k){let ct=Pt.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+N,ct.__webglTexture,V)}else if(lt){let ct=N;for(let xt=0;xt<A.textures.length;xt++){let Ct=Pt.get(A.textures[xt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+xt,Ct.__webglTexture,V,ct)}}else if(A!==null&&V!==0){let ct=Pt.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ct.__webglTexture,V)}W=-1};function lc(A){let N=Pt.get(A);return(N.__readFormat!==A.format||N.__readType!==A.type)&&(N.__readFormat=A.format,N.__readType=A.type,N.__formatReadable=me.textureFormatReadable(A.format),N.__typeReadable=me.textureTypeReadable(A.type)),N}this.readRenderTargetPixels=function(A,N,V,z,k,lt,Mt,ct=0){if(!(A&&A.isWebGLRenderTarget)){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xt=Pt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Mt!==void 0&&(xt=xt[Mt]),Array.isArray(xt)&&(xt=xt[0]),xt){let Ct=at.getBoundFramebuffer(U.READ_FRAMEBUFFER);at.bindFramebuffer(U.READ_FRAMEBUFFER,xt);try{let Nt=A.textures[ct],Zt=Nt.format,bt=Nt.type;A.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ct);let Xt=lc(Nt);if(Xt.__formatReadable===!1){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Xt.__typeReadable===!1){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=A.width-z&&V>=0&&V<=A.height-k&&U.readPixels(N,V,z,k,it.convert(Zt),it.convert(bt),lt)}finally{at.bindFramebuffer(U.READ_FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=async function(A,N,V,z,k,lt,Mt,ct=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xt=Pt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Mt!==void 0&&(xt=xt[Mt]),Array.isArray(xt)&&(xt=xt[0]),xt)if(N>=0&&N<=A.width-z&&V>=0&&V<=A.height-k){let Ct=at.getBoundFramebuffer(U.READ_FRAMEBUFFER);at.bindFramebuffer(U.READ_FRAMEBUFFER,xt);let Nt=A.textures[ct],Zt=Nt.format,bt=Nt.type;A.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ct);let Xt=lc(Nt);if(Xt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Xt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let xe=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,xe),U.bufferData(U.PIXEL_PACK_BUFFER,lt.byteLength,U.STREAM_READ),U.readPixels(N,V,z,k,it.convert(Zt),it.convert(bt),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),at.bindFramebuffer(U.READ_FRAMEBUFFER,Ct);let le=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await _h(U,le,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,xe),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,lt),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(xe),U.deleteSync(le),lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,N=null,V=0){let z=Math.pow(2,-V),k=Math.floor(A.image.width*z),lt=Math.floor(A.image.height*z),Mt=N!==null?N.x:0,ct=N!==null?N.y:0;Bt.setTexture2D(A,0),at.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,V,0,0,Mt,ct,k,lt),at.unbindTexture()},this.copyTextureToTexture=function(A,N,V=null,z=null,k=0,lt=0){let Mt,ct,xt,Ct,Nt,Zt,bt,Xt,xe,le=A.isCompressedTexture?A.mipmaps[lt]:A.image;if(V!==null)Mt=V.max.x-V.min.x,ct=V.max.y-V.min.y,xt=V.isBox3?V.max.z-V.min.z:1,Ct=V.min.x,Nt=V.min.y,Zt=V.isBox3?V.min.z:0;else{let jt=Math.pow(2,-k);Mt=Math.floor(A.width*jt),ct=Math.floor(A.height*jt),A.isDataArrayTexture?xt=le.depth:A.isData3DTexture?xt=Math.floor(le.depth*jt):xt=1,Ct=0,Nt=0,Zt=0}z!==null?(bt=z.x,Xt=z.y,xe=z.z):(bt=0,Xt=0,xe=0);let oe=it.convert(N.format),De=it.convert(N.type),St;N.isData3DTexture?(Bt.setTexture3D(N,0),St=U.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Bt.setTexture2DArray(N,0),St=U.TEXTURE_2D_ARRAY):(Bt.setTexture2D(N,0),St=U.TEXTURE_2D),at.activeTexture(U.TEXTURE0),at.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,N.flipY),at.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),at.pixelStorei(U.UNPACK_ALIGNMENT,N.unpackAlignment);let ke=at.getParameter(U.UNPACK_ROW_LENGTH),te=at.getParameter(U.UNPACK_IMAGE_HEIGHT),yi=at.getParameter(U.UNPACK_SKIP_PIXELS),Ne=at.getParameter(U.UNPACK_SKIP_ROWS),hr=at.getParameter(U.UNPACK_SKIP_IMAGES);at.pixelStorei(U.UNPACK_ROW_LENGTH,le.width),at.pixelStorei(U.UNPACK_IMAGE_HEIGHT,le.height),at.pixelStorei(U.UNPACK_SKIP_PIXELS,Ct),at.pixelStorei(U.UNPACK_SKIP_ROWS,Nt),at.pixelStorei(U.UNPACK_SKIP_IMAGES,Zt);let ni=A.isDataArrayTexture||A.isData3DTexture,_i=N.isDataArrayTexture||N.isData3DTexture;if(A.isDepthTexture){let jt=Pt.get(A),Re=Pt.get(N),pn=Pt.get(jt.__renderTarget),ce=Pt.get(Re.__renderTarget);at.bindFramebuffer(U.READ_FRAMEBUFFER,pn.__webglFramebuffer),at.bindFramebuffer(U.DRAW_FRAMEBUFFER,ce.__webglFramebuffer);for(let we=0;we<xt;we++)ni&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Pt.get(A).__webglTexture,k,Zt+we),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Pt.get(N).__webglTexture,lt,xe+we)),U.blitFramebuffer(Ct,Nt,Ct+Mt,Nt+ct,bt,Xt,bt+Mt,Xt+ct,U.DEPTH_BUFFER_BIT,U.NEAREST);at.bindFramebuffer(U.READ_FRAMEBUFFER,null),at.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(k!==0||A.isRenderTargetTexture||Pt.has(A)){let jt=Pt.get(A),Re=Pt.get(N);at.bindFramebuffer(U.READ_FRAMEBUFFER,O),at.bindFramebuffer(U.DRAW_FRAMEBUFFER,G);for(let pn=0;pn<xt;pn++)ni?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,jt.__webglTexture,k,Zt+pn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,jt.__webglTexture,k),_i?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Re.__webglTexture,lt,xe+pn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Re.__webglTexture,lt),k!==0?U.blitFramebuffer(Ct,Nt,Ct+Mt,Nt+ct,bt,Xt,bt+Mt,Xt+ct,U.COLOR_BUFFER_BIT,U.NEAREST):_i?U.copyTexSubImage3D(St,lt,bt,Xt,xe+pn,Ct,Nt,Mt,ct):U.copyTexSubImage2D(St,lt,bt,Xt,Ct,Nt,Mt,ct);at.bindFramebuffer(U.READ_FRAMEBUFFER,null),at.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else _i?A.isDataTexture||A.isData3DTexture?U.texSubImage3D(St,lt,bt,Xt,xe,Mt,ct,xt,oe,De,le.data):N.isCompressedArrayTexture?U.compressedTexSubImage3D(St,lt,bt,Xt,xe,le.width,le.height,xt,oe,le.data):U.texSubImage3D(St,lt,bt,Xt,xe,Mt,ct,xt,oe,De,le):A.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,lt,bt,Xt,Mt,ct,oe,De,le.data):A.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,lt,bt,Xt,le.width,le.height,oe,le.data):U.texSubImage2D(U.TEXTURE_2D,lt,bt,Xt,Mt,ct,oe,De,le);at.pixelStorei(U.UNPACK_ROW_LENGTH,ke),at.pixelStorei(U.UNPACK_IMAGE_HEIGHT,te),at.pixelStorei(U.UNPACK_SKIP_PIXELS,yi),at.pixelStorei(U.UNPACK_SKIP_ROWS,Ne),at.pixelStorei(U.UNPACK_SKIP_IMAGES,hr),lt===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&U.generateMipmap(St),at.unbindTexture()},this.initRenderTarget=function(A){Pt.get(A).__webglFramebuffer===void 0&&Bt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Bt.setTextureCube(A,0):A.isData3DTexture?Bt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Bt.setTexture2DArray(A,0):Bt.setTexture2D(A,0),at.unbindTexture()},this.resetState=function(){Y=0,H=0,Q=null,at.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Kt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Kt._getUnpackColorSpace()}};var vo=Math.PI,Vl=i=>new Ft(i),kn=(i,t,e)=>"#"+Vl(i).lerp(Vl(t),e).getHexString(),gs=(i,t)=>{i.index&&(i=i.toNonIndexed());let e=Vl(t),n=[];for(let s=0;s<i.attributes.position.count;s++)n.push(e.r,e.g,e.b,.3);return i.setAttribute("color",new Tt(n,4)),i.deleteAttribute("uv"),i},ie=(i,t,e=22)=>gs(new ss(i.map(n=>new Rt(n[0],n[1])),e),t),wt=(i,t,e,n,s,r=1,a=1,o=1)=>{let l=new Nn(n,16,12);return l.scale(r,a,o),l.translate(i,t,e),gs(l,s)},Je=(i,t,e,n,s)=>{let r=new F(...i),a=new F(...t),o=a.clone().sub(r),l=o.length(),c=s==null?new Os(e,l,5,12):new Dn(s,e,l,14);return c.applyQuaternion(new Oe().setFromUnitVectors(new F(0,1,0),o.normalize())),c.translate((r.x+a.x)/2,(r.y+a.y)/2,(r.z+a.z)/2),gs(c,n)},$n=(i,t,e,n,s,r,a,o=0,l=0,c=0)=>{let d=new cn(n,s,r);return d.applyMatrix4(new Wt().makeRotationFromEuler(new He(o,l,c))),d.translate(i,t,e),gs(d,a)},gi=(i,t,e,n,s,r,a=0,o=0,l=12)=>{let c=new Ri(n,s,l);return c.applyMatrix4(new Wt().makeRotationFromEuler(new He(a,0,o))),c.translate(i,t,e),gs(c,r)},hn=(i,t,e,n=1.75,s=-.42,r=0,a=0)=>{let o=new Nn(t,20,12,0,vo*2,0,n);return o.applyMatrix4(new Wt().makeRotationX(s)),o.translate(r,i,a),gs(o,e)},ru=i=>{let t=[],e=[],n=[];for(let r of i)t.push(...r.attributes.position.array),e.push(...r.attributes.color.array),n.push(...r.attributes.normal.array);let s=new re;return s.setAttribute("position",new Tt(t,3)),s.setAttribute("color",new Tt(e,4)),s.setAttribute("normal",new Tt(n,3)),s},Gn="#ffe3cf",Se="#4a4450",Xe="#fffaf2",ti="#2c4a5c",ms="#35404c",xo=(i,t,e=.07,n=.022)=>[wt(-e,i,t,n,ms,1,1.3,.6),wt(e,i,t,n,ms,1,1.3,.6)],uo=i=>{let t=[];for(let e=0;e<=12;e++){let n=e/12*vo;t.push([Math.sin(n)*.2,1.36-Math.cos(n)*.2])}return[ie([[0,0],[.34,0],[.35,.03],[.27,.45],[.17,.92],[.13,1.1],[.06,1.17],[0,1.18]],i),ie(t,"#fff3e6"),ie([[.135,1.03],[.17,1.05],[.17,1.11],[.12,1.14]],"#fff")]},su=i=>{let t="#fff6ea",e=[wt(0,.3,-.02,.2,t,.8,.8,1.35),wt(0,.5,.26,.15,t),wt(0,.47,.4,.07,"#e8cdb8"),wt(-.1,.62,.23,.055,i,.7,1.3,.7),wt(.1,.62,.23,.055,i,.7,1.3,.7),wt(0,.44,-.28,.05,t,.8,1.7,.8)];for(let n of[-.09,.09])for(let s of[-.17,.15])e.push(wt(n,.1,s,.06,t,.8,1.7,.8));return e},A0={man:uo,woman:uo,boy:uo,girl:uo,dog:su,cat:su},au=i=>{let{b:t,c:e,ear:n,tail:s,m:r,h:a=.34,l:o=.27,r:l=.17,hr:c=.17}=i,d=[Je([0,a,-o+.06],[0,a,o-.1],l,t),wt(0,a+.25,o+.03,c,t,1,.95,.95)];for(let u of[-.095,.095])for(let h of[-o+.05,o-.1])d.push(Je([u,.06,h],[u,a-.05,h],.05,t));return r&&d.push(...r),d.push(...n,...s,ie([[c*.62,0],[c*.78,.03],[c*.62,.06]],e).applyMatrix4(new Wt().makeRotationX(.55).setPosition(0,a+.06,o-.05)),...[-.06,.06].map(u=>wt(u,a+.29,o+.03+c*.86,.02,ms))),d},w0=i=>au({b:"#f3d3a4",c:i,ear:[wt(-.15,.61,.27,.075,"#b98456",.55,1.35,.8),wt(.15,.61,.27,.075,"#b98456",.55,1.35,.8)],tail:[Je([0,.42,-.26],[0,.52,-.36],.045,"#f3d3a4")],m:[wt(0,.54,.45,.085,Xe,1,.8,.9),wt(0,.575,.525,.028,ms)]}),T0=i=>au({b:"#8b93a0",c:i,h:.3,r:.135,hr:.165,ear:[gi(-.095,.72,.28,.062,.15,"#8b93a0",0,.18,4),gi(.095,.72,.28,.062,.15,"#8b93a0",0,-.18,4)],tail:[Je([0,.34,-.24],[0,.5,-.4],.032,"#8b93a0"),Je([0,.5,-.4],[0,.76,-.36],.032,"#8b93a0")],m:[wt(0,.5,.44,.05,Xe,1.3,.8,.8),wt(0,.52,.482,.016,"#e79a94")]}),E0={man:i=>[ie([[0,0],[.25,0],[.26,.03],[.24,.5],[.27,.86],[.25,.98],[.12,1.08],[0,1.1]],i),wt(0,1.29,0,.2,Gn),hn(1.3,.215,Se,1.45,-.5),gi(0,.9,.255,.05,.2,Xe,vo,0,4)],woman:i=>[ie([[0,0],[.4,0],[.41,.03],[.3,.32],[.17,.68],[.18,.86],[.13,1.03],[0,1.1]],i),wt(0,1.29,0,.2,Gn),hn(1.3,.218,Se,1.95,-.62),wt(0,1.52,-.09,.095,Se),ie([[.168,.64],[.19,.67],[.168,.7]],Xe)],boy:i=>[ie([[0,0],[.25,0],[.26,.03],[.24,.5],[.27,.86],[.25,.98],[.12,1.08],[0,1.1]],kn(i,"#fff",.25)),wt(0,1.29,0,.22,Gn),hn(1.31,.235,ti,1.36,-.42),$n(0,1.4,.27,.26,.03,.18,ti,-.12)],girl:i=>[ie([[0,0],[.4,0],[.41,.03],[.3,.32],[.17,.68],[.18,.86],[.13,1.03],[0,1.1]],kn(i,"#fff",.25)),wt(0,1.29,0,.22,Gn),hn(1.31,.236,Se,1.75,-.6),wt(-.27,1.27,-.04,.095,Se,.8,1.35,.8),wt(.27,1.27,-.04,.095,Se,.8,1.35,.8)],dog:i=>[ie([[0,0],[.24,0],[.25,.03],[.2,.3],[.12,.46],[0,.48]],"#f3d3a4"),wt(0,.6,.03,.18,"#f3d3a4"),wt(-.17,.58,.02,.08,"#b98456",.5,1.5,.8),wt(.17,.58,.02,.08,"#b98456",.5,1.5,.8),wt(0,.56,.18,.075,Xe),wt(0,.59,.245,.025,ms),ie([[.12,.42],[.155,.45],[.12,.48]],i)],cat:i=>[ie([[0,0],[.2,0],[.21,.03],[.17,.32],[.11,.48],[0,.5]],"#8b93a0"),wt(0,.62,.02,.17,"#8b93a0"),gi(-.1,.79,.02,.07,.17,"#8b93a0",0,.2,4),gi(.1,.79,.02,.07,.17,"#8b93a0",0,-.2,4),Je([.17,.06,-.1],[.3,.32,-.12],.035,"#8b93a0"),ie([[.11,.44],[.145,.47],[.11,.5]],i)]},fo=(i,t)=>[ie([[0,0],[.23,0],[.25,.03],[.25,.4],[.22,.62],[.14,.7],[0,.72]],i),ie([[.232,0],[.256,.03],[.256,t.sk||.16]],t.bot),wt(0,.98,0,.32,Gn,1,.94,1),...xo(.97,.31,.105,.03),wt(-.19,.88,.235,.04,"#f2a99b",1,.7,.5),wt(.19,.88,.235,.04,"#f2a99b",1,.7,.5),...t.h],C0={man:i=>fo(i,{bot:ti,sk:.26,h:[hn(1,.338,Se,1.42,-.42),$n(0,.5,.235,.07,.24,.03,Xe),$n(0,.47,.25,.045,.2,.02,ti)]}),woman:i=>fo(i,{bot:kn(i,"#fff",.55),sk:.3,h:[hn(1,.34,Se,1.9,-.68),Je([-.27,.98,-.08],[-.27,.72,-.06],.1,Se),Je([.27,.98,-.08],[.27,.72,-.06],.1,Se),ie([[.236,.42],[.262,.45],[.236,.48]],Xe)]}),boy:i=>fo(kn(i,"#fff",.25),{bot:ti,sk:.26,h:[hn(1.02,.345,"#f0c36f",1.36,-.42),$n(0,1.15,.37,.38,.035,.2,"#f0c36f",-.12)]}),girl:i=>fo(kn(i,"#fff",.25),{bot:kn(i,"#fff",.7),sk:.3,h:[hn(1,.34,Se,1.6,-.5),wt(-.36,1.12,-.05,.12,Se),wt(.36,1.12,-.05,.12,Se),wt(-.29,1.16,.02,.05,i),wt(.29,1.16,.02,.05,i)]}),dog:i=>[wt(0,.24,-.04,.24,"#f3d3a4",.95,.95,1.25),wt(0,.55,.16,.23,"#f3d3a4",1.05,.95,.95),wt(-.22,.56,.14,.09,"#b98456",.5,1.45,.85),wt(.22,.56,.14,.09,"#b98456",.5,1.45,.85),wt(0,.49,.36,.085,Xe,1.1,.8,.7),wt(0,.53,.425,.03,ms),...xo(.6,.37,.085,.026),wt(0,.42,-.33,.07,"#f3d3a4"),ie([[.15,0],[.2,.03],[.15,.06]],i).applyMatrix4(new Wt().makeRotationX(.3).setPosition(0,.35,.08))],cat:i=>[wt(0,.22,-.04,.21,"#8b93a0",.92,1,1.25),wt(0,.53,.14,.22,"#8b93a0",1.1,.92,.92),gi(-.13,.75,.13,.085,.17,"#8b93a0",0,.22,4),gi(.13,.75,.13,.085,.17,"#8b93a0",0,-.22,4),wt(0,.48,.335,.05,Xe,1.5,.8,.6),wt(0,.505,.37,.018,"#e79a94"),...xo(.56,.34,.09,.028),Je([0,.2,-.28],[.12,.5,-.38],.045,"#8b93a0"),ie([[.14,0],[.185,.03],[.14,.06]],i).applyMatrix4(new Wt().makeRotationX(.3).setPosition(0,.34,.07))]},po=(i,t,e=.3)=>[-.085,.085].flatMap(n=>[Je([n,.07,0],[n,e,0],.065,i),wt(n,.05,.03,.075,t,1,.65,1.35)]),mo=(i,t=.74,e=.235)=>[-1,1].flatMap(n=>[Je([n*(e-.03),t,0],[n*(e+.06),t-.26,.04],.052,i),wt(n*(e+.065),t-.32,.05,.05,Gn)]),go=(i,t)=>[wt(0,i,0,t,Gn,1,.98,.97),...xo(i-.005,t*.96,t*.34,.026)],R0={man:i=>[...po(ti,"#3a3438"),ie([[0,.28],[.185,.28],[.2,.34],[.215,.68],[.2,.8],[.1,.86],[0,.87]],i),...mo(i),gi(0,.76,.185,.075,.2,Xe,vo,0,4),$n(0,.67,.215,.04,.2,.02,ti),...go(1.08,.24),hn(1.1,.255,Se,1.42,-.45),$n(.33,.3,.05,.08,.18,.26,"#7a5a46")],woman:i=>[...po(Gn,"#d95c52",.34),ie([[0,.3],[.3,.3],[.305,.33],[.17,.58],[.19,.74],[.17,.81],[.1,.86],[0,.87]],i),...mo(i,.75,.215),ie([[.168,.555],[.185,.58],[.168,.605]],Xe),...go(1.08,.24),hn(1.1,.258,Se,1.9,-.66),Je([-.19,1.04,-.1],[-.2,.8,-.08],.085,Se),Je([.19,1.04,-.1],[.2,.8,-.08],.085,Se),wt(.33,.36,.05,.09,Xe,.6,1,1)],boy:i=>[...po(Gn,"#3a3438",.28),ie([[0,.22],[.18,.22],[.19,.36],[0,.37]],ti),ie([[0,.34],[.19,.34],[.2,.62],[.17,.74],[.09,.79],[0,.8]],kn(i,"#fff",.25)),...mo(kn(i,"#fff",.25),.68,.22),$n(0,.57,-.24,.32,.34,.16,ti),...go(1.02,.25),hn(1.05,.27,"#f0c36f",1.36,-.42),$n(0,1.155,.29,.3,.03,.18,"#f0c36f",-.12)],girl:i=>[...po(Gn,Xe,.3),ie([[0,.26],[.28,.26],[.285,.29],[.17,.52],[.18,.66],[.16,.74],[.09,.79],[0,.8]],kn(i,"#fff",.25)),...mo(kn(i,"#fff",.25),.69,.205),$n(0,.57,-.23,.32,.34,.16,"#c96457"),...go(1.02,.25),hn(1.03,.268,Se,1.6,-.52),Je([-.29,1.1,-.06],[-.36,.86,-.04],.075,Se),Je([.29,1.1,-.06],[.36,.86,-.04],.075,Se),wt(-.26,1.13,-.04,.05,Xe),wt(.26,1.13,-.04,.05,Xe)],dog:w0,cat:T0},ou={NOW:A0,A:E0,B:C0,C:R0};var lu="\u559C\u6012\u54C0\u697D\u7D66\u99C5\u5206\u8A66\u604B\u5BB6\u65CF\u7686\u6226\u5922\u7D42",cu="data:image/webp;base64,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";var hu=Math.PI,I0={\u559C:"#d3a24f",\u6012:"#d67c6d",\u54C0:"#6594ad",\u697D:"#68a792",\u7D66:"#f6ecd6",\u99C5:"#e4695f"},P0="#3f7a80",Wl=.115,uu=i=>i.k=="station"?1.14:i.stop||i.stop3?1.1:1,du=i=>Wl*uu(i);function fu(i,t,e,n,s,r,a){let o=[],l=[],c=[],d=[],u=[],h=[],f={},M=[[.5,-.12],[.525,-.03],[.505,.045],[.4,.092],[0,Wl]];for(let b in i)f[b]=t.tiles[b].map((R,E)=>{let I=s(R),D=i[b].tiles[E],L=e(D)[3],O=D.k=="station",G=uu(D),Y=new Ft(I0[L]||P0),H=O?n(I):0,Q=dt=>O?Math.pow(Math.pow(Math.abs(Math.cos(dt)),4.6)+Math.pow(Math.abs(Math.sin(dt)),4.6),-1/4.6)*.95:1,W=M.map(([dt,nt],It)=>Array.from({length:28},(ue,Et)=>{let Yt=(Et+.5)/28*2*hu,$t=dt*Q(Yt)*G,zt=$t*Math.cos(Yt),de=$t*Math.sin(Yt),se=Math.cos(H),be=Math.sin(H);return[I.x+zt*se+de*be,I.y+nt*G,I.z-zt*be+de*se]})),j=[[1,.1],[1,.25],[.8,.65],[.22,1],[0,1]],gt=(dt,nt)=>{let It=(nt+.5)/28*2*hu,ue=W[1][(nt+28-1)%28],Et=W[1][(nt+1)%28],Yt=Et[2]-ue[2],$t=-(Et[0]-ue[0]),zt=Math.hypot(Yt,$t)||1;Yt/=zt,$t/=zt;let[de,se]=j[dt],be=Math.hypot(de,se);return[Yt*de/be,se/be,$t*de/be]},vt=(dt,nt)=>{nt%=28,o.push(...W[dt][nt]),l.push(...gt(dt,nt));let It=dt==0?.72:dt==1?.86:1;c.push(Y.r*It,Y.g*It,Y.b*It,0)};for(let dt=0;dt<M.length-1;dt++)for(let nt=0;nt<28;nt++)vt(dt,nt),vt(dt+1,nt),vt(dt,nt+1),dt<M.length-2&&(vt(dt,nt+1),vt(dt+1,nt),vt(dt+1,nt+1));let Gt=Math.max(0,lu.indexOf(L)),Z=.425*G*(O?1.06:1),ut=Gt%4/4,yt=1-Math.floor(Gt/4)/4;for(let[dt,nt]of[[-1,-1],[-1,1],[1,1],[-1,-1],[1,1],[1,-1]])h.push(I.x,I.y+(Wl+.012)*G,I.z),d.push(dt*Z,nt*Z+.035*G),u.push(ut+(dt+1)/8,yt-(nt+1)/8);return I});let m=new re,p=(b,R)=>new Tt(b,R);m.setAttribute("position",p(o,3)),m.setAttribute("normal",p(l,3)),m.setAttribute("color",p(c,4));let v=new Jt(m,r);v.receiveShadow=!0;let T=new Image,_=new Ie(T);T.onload=()=>{_.needsUpdate=!0},T.src=cu,_.colorSpace=Me,_.anisotropy=16,_.premultiplyAlpha=!0,_.minFilter=Qn;let w=new re;w.setAttribute("position",p(h,3)),w.setAttribute("q",p(d,2)),w.setAttribute("uv",p(u,2));let y=new Ve({uniforms:{uYaw:a.uYaw,uN:a.uNight,uR:{value:10},uK:{value:1},uA:{value:_},...a.FOGU},vertexShader:"uniform float uYaw;attribute vec2 q;varying vec2 vU;varying vec3 vWP;void main(){vU=uv;vWP=position;float c=cos(uYaw),s=sin(uYaw);vec3 p=position+vec3(q.x*c+q.y*s,0.,-q.x*s+q.y*c);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,fragmentShader:a.FOGF+`varying vec2 vU;uniform sampler2D uA;uniform float uN,uR,uK;void main(){vec4 c=texture2D(uA,vU,-.5);if(c.a<.01)discard;vec3 k=c.rgb/c.a;float q=distance(vWP.xz,uFc.xz);gl_FragColor=vec4(mist(k*(1.-.18*uN)),c.a*uK*(1.-smoothstep(uR*.7,uR,q)));
#include <colorspace_fragment>
}`}),g=new Jt(w,y);return g.frustumCulled=!1,g.renderOrder=3,{m:v,qm:g,gm:y,pos:f}}var L0=Math.PI,xi=i=>new Ft(i),D0=(i,t,e)=>"#"+xi(i).lerp(xi(t),e).getHexString();function Xl(i,t){let e=i.o,n=i.nv,s=i.tri*3,r=new Float32Array(n*3),a=new Uint32Array(s),o=new Float32Array(n*3);for(let m=0;m<3;m++){let p=0;for(let v=0;v<n;v++)p=p+t[e+v]+t[e+n+v]*256&65535,r[v*3+m]=i.mn[m]+p*i.sc[m];e+=n*2}{let m=0;for(let p=0;p<s;p++){let v=t[e+p]+t[e+s+p]*256;a[p]=v?m-v:m++}e+=s*2}let l=t.subarray(e,e+=n),c=t.subarray(e,e+=i.tri),d=t.subarray(e,e+=i.tri),u=new Uint8Array(n),h=new Uint8Array(n);for(let m=0;m<i.tri;m++){let p=a[m*3]*3,v=a[m*3+1]*3,T=a[m*3+2]*3,_=r[v]-r[p],w=r[v+1]-r[p+1],y=r[v+2]-r[p+2],g=r[T]-r[p],b=r[T+1]-r[p+1],R=r[T+2]-r[p+2],E=w*R-y*b,I=y*g-_*R,D=_*b-w*g;for(let L of[p,v,T])o[L]+=E,o[L+1]+=I,o[L+2]+=D,u[L/3]=c[m],d[m]&&(h[L/3]=255)}let f=new Int8Array(n*4);for(let m=0;m<n;m++){let p=o[m*3],v=o[m*3+1],T=o[m*3+2],_=Math.hypot(p,v,T)||1;f[m*4]=p/_*127,f[m*4+1]=v/_*127,f[m*4+2]=T/_*127}let x=new re,M=new Uint16Array(n*4);return x.setAttribute("position",new ve(r,3)),x.setAttribute("normal",new ve(f,4,!0)),x.setAttribute("color",new ve(M,4,!0)),x.setAttribute("gf",new ve(h,1,!0)),x.setIndex(new ve(a,1)),x.userData.ci=c,x.userData.I=a,x.userData.paint=(m,p,v)=>{let T=m.map(w=>w?xi(w):null);for(let w=0;w<n;w++){let y=T[u[w]];if(!y)continue;let g=h[w]?1:v&&v[u[w]]?.8+.2*l[w]/31:.3+.7*l[w]/31;M[w*4]=y.r*g*65535,M[w*4+1]=y.g*g**1.22*65535,M[w*4+2]=y.b*g**1.18*65535,M[w*4+3]=p&&p[u[w]]&&f[w*4+1]>115?65535:0}x.attributes.color.needsUpdate=!0;let _=m.map((w,y)=>w?-1:y).filter(w=>w>=0);if(_.length){let w=[];for(let y=0;y<i.tri;y++)_.includes(c[y])||w.push(a[y*3],a[y*3+1],a[y*3+2]);x.setIndex(new ve(new Uint32Array(w),1))}else x.setIndex(new ve(a,1))},x}function pu(i,t){let e={wood:"#c39b76",solid:"#d2ae8e",pad:"#fbe9db",base:["#b08a6b","#cda985"],sea:["#8ccac7","#95d0cc","#a0d6d0","#b2ddd3"],terrain:["#e8cfb0","#e2c6a4"],tokyo:[[9,"#f3d2bf"]],step:["#dcb999","#e6c8a8"],green:null},n={...e,...t},s=n.tokyo[0][1],r=o=>{let[l,c]=o.split(".");if(l=="mix")return n.mix?n.mix[c]:D0(s,n.green||n.terrain[0],c=="0"?.66:.33);if(l=="tokyo"){let u=[1.1,1.7,2,2.5,9][c];return(n.tokyo.find(h=>u<=h[0])||n.tokyo[n.tokyo.length-1])[1]}let d=n[l];return c==null?d:d[c%d.length]},a=o=>o.map(l=>i.keys[l]?r(i.keys[l]):(n.pal||{})[l]||l);return{soft:i.mesh.land.pal.map(o=>i.keys[o]=="solid"),land:a(i.mesh.land.pal),ext:a(i.mesh.ext.pal),top:i.mesh.ext.pal.map(o=>/^(terrain|mix)/.test(i.keys[o]||""))}}function mu(i,t,{lam:e}){let n=i.gmap,s=n.gw*n.gh,r=new Uint8Array(s),a=0;for(let h=0;h<s;h++)a=(h%n.gw?a:0)+t[n.o+h]&255,r[h]=a*255/31;let o=new Ti(r,n.gw,n.gh,us);o.minFilter=o.magFilter=Le,o.unpackAlignment=1,o.needsUpdate=!0;let l={uGM:{value:o},uGB:{value:new ne(n.x,n.z,n.gw*n.s,n.gh*n.s)},uCut:{value:new ne(0,0,0,0)}},c={value:0},d={uGT:{value:null},uGR:{value:new ne(0,0,1,1)},uGk:{value:0}},u=h=>{let f=e(),x=f.onBeforeCompile;return f.onBeforeCompile=M=>{x(M),Object.assign(M.uniforms,l,{uGr:c},d),M.vertexShader=`attribute float gf;varying float vF;varying vec3 vN2;
`+M.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vF=gf;vN2=normal;`),M.fragmentShader=`uniform sampler2D uGM;uniform vec4 uGB,uCut;uniform float uGr,uGk;uniform sampler2D uGT;uniform vec4 uGR;varying float vF;varying vec3 vN2;float h2(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
`+M.fragmentShader.replace("diffuseColor.rgb*=vColor.rgb;",`diffuseColor.rgb*=vColor.rgb;
${h?"if(uGk>0.&&vColor.a>.5&&vF>.5){vec3 g=texture2D(uGT,(vWP.xz-uGR.xy)/uGR.zw).rgb;diffuseColor.rgb=mix(diffuseColor.rgb,g,uGk);}":""}
if(vF>.5){vec2 q=(vWP.xz-uGB.xy)/uGB.zw;if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.){float a=.2+.8*texture2D(uGM,q).r;diffuseColor.rgb*=vec3(a,pow(a,1.22),pow(a,1.18));}}
`+(h?"{float w=n2(vec2(vWP.x*.22+vWP.y*3.,vWP.z*2.6+n2(vWP.xz*.25)*3.)),v=n2(vec2(vWP.x*.7,vWP.z*11.+w*4.));diffuseColor.rgb*=1.-uGr*step(.09,vWP.y)*((1.-smoothstep(.28,.46,abs(w-.5)*2.))*.5+v*.5);}":"if(uCut.w>0.){vec3 d=uCut.xyz-cameraPosition;float L=length(d);d/=L;vec3 e=vWP-cameraPosition;float t=dot(e,d);if(t<L-.9&&vWP.y>uCut.y+.35){float r=length(e-d*t);float k=1.-smoothstep(uCut.w*.75,uCut.w*1.25,r);vec2 c=mod(gl_FragCoord.xy,4.);float b=mod(c.x+2.*mod(floor(c.x/2.)+c.y,2.)+c.y*1.7,4.)/4.;if(k*.92>b)discard;}}"))},f.customProgramCacheKey=()=>"g"+(h?1:0),f};return{land:u(0),ext:u(1),set(h,f,x){c.value=h.grain??.13,d.uGk.value=0;let M=h.ground;if(!M)return;let[m,p,v,T]=(M.rect||[-66,-68,142,110]).map(_=>_*f.K);d.uGR.value.set(m,p,v,T),new Gs().load(M.src,_=>{_.colorSpace=Me,_.flipY=!1,_.anisotropy=8,d.uGT.value=_,d.uGk.value=M.k??1,x&&x()})},cut(h,f){h&&f?l.uCut.value.set(h.x,h.y+.55,h.z,f):l.uCut.value.w=0}}}function gu({FOGU:i,FOGF:t,uT:e}){return new Ve({transparent:!0,depthWrite:!1,uniforms:{...i,uT:e},vertexShader:"varying vec3 vWP;void main(){vec4 w=modelMatrix*vec4(position,1.);vWP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:t+`uniform float uT;float hs(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}
void main(){float w=ns(vWP.xz*vec2(.7,4.)+vec2(uT*.18,uT*.45)),b=ns(vWP.xz*.16+uT*.03);float g=smoothstep(.62,.72,w)*(.1+.3*b);float d=distance(vWP,cameraPosition);gl_FragColor=vec4(mist(vec3(1.)),g*(1.-smoothstep(uFn,uFf,d)));
#include <colorspace_fragment>
}`})}var Ui=(i,t)=>{i=i.index?i.toNonIndexed():i;let e=xi(t),n=[];for(let s=0;s<i.attributes.position.count;s++)n.push(e.r,e.g,e.b,0);return i.setAttribute("color",new Tt(n,4)),i},xu=i=>{let t=[],e=[],n=[];for(let r of i){for(let a of r.attributes.position.array)t.push(a);for(let a of r.attributes.normal.array)e.push(a);for(let a of r.attributes.color.array)n.push(a)}let s=new re;return s.setAttribute("position",new Tt(t,3)),s.setAttribute("normal",new Tt(e,3)),s.setAttribute("color",new Tt(n,4)),s},N0=(i,t,e,n,s=4)=>{let r=new F(...i),a=new F(...t),o=a.clone().sub(r),l=o.length(),c=new Dn(e,e,l,s,1,!0);return c.applyQuaternion(new Oe().setFromUnitVectors(new F(0,1,0),o.normalize())),c.translate((r.x+a.x)/2,(r.y+a.y)/2,(r.z+a.z)/2),Ui(c,n)};function vu(i){let t=[];for(let n of[-.17,.17]){let s=new ci(i,.048,5,40);s.translate(0,0,n),t.push(Ui(s,"#fffaf2"));let r=new ci(i*.82,.028,4,32);r.translate(0,0,n),t.push(Ui(r,"#8fc3bf"));for(let a=0;a<12;a++){let o=a*L0/6;t.push(N0([0,0,n*.6],[Math.cos(o)*i,Math.sin(o)*i,n],.021,"#fdeee0",4))}}let e=new Nn(.17,9,6);return e.scale(1,1.1,1),{wheel:xu(t),gond:Ui(e,"#ffffff")}}function yu(i,t,e){let n=[0,1,2].map(a=>i.filter(o=>o[4]==a)),s=[],r=e.treeColors||[["#7fa98a","#94b893","#6b9a83"],["#7fa98a","#94b893","#6b9a83"],["#f3bfb8","#eeb0ab","#f3bfb8"]];return n.forEach((a,o)=>{if(!a.length)return;let l=o==1?new Ri(.62,1.7,7,1,!0):new Bs(.68,0);l.translate(0,o==1?1.1:.95,0);let c=new Dn(.1,.1,.5,4,1,!0);c.translate(0,.2,0);for(let[d,u]of[[Ui(l,"#ffffff"),0],[Ui(c,"#a87b58"),1]]){let h=new _n(d,t,a.length),f=new Wt;a.forEach(([x,M,m,p],v)=>{f.makeRotationY(v*2.4).scale(new F(p,p,p)).setPosition(x,M,m),h.setMatrixAt(v,f),u||h.setColorAt(v,xi(r[o][v%3]))}),h.castShadow=h.receiveShadow=!0,h.frustumCulled=!1,s.push(h)}}),s}function _u(i,t){let e=[];for(let[s,r,a,o]of i)for(let[l,c,d,u]of[[0,0,1,.5],[-1.15,-.1,.72,.45],[1.2,-.08,.78,.45],[2.1,-.2,.5,.42],[-2,-.2,.46,.42]]){let h=new Nn(o*d,10,7);h.scale(1.25,u*1.1,.8),h.translate(s+l*o,r+c*o,a),e.push(Ui(h,t.cloud||"#fffaf2"))}return e.length?[new Jt(xu(e),new Un({vertexColors:!0,emissive:"#6f7a80",transparent:!0,opacity:.94}))]:[]}function Mu(i,t){let e=new je,n=document.createElement("canvas");n.width=512,n.height=150;let s=n.getContext("2d");s.fillStyle="#4f8088",s.fillRect(0,0,512,150),s.fillStyle="#fffaf2",s.font="500 96px JO,Jost,sans-serif",s.textAlign="center",s.textBaseline="middle";try{s.letterSpacing="10px"}catch{}s.fillText("START",262,82);let r=new Ei(n);r.colorSpace=Me,r.anisotropy=4;let a=new Un({color:"#b98a6c"}),o=new Jt(new cn(2.5,.74,.1),[a,a,a,a,new Un({map:r}),a]);o.position.y=1.5;for(let l of[-.95,.95]){let c=new Jt(new Dn(.05,.05,1.5,8),a);c.position.set(l,.75,-.06),c.castShadow=!0,e.add(c)}return o.castShadow=!0,e.add(o),e.position.set(i[0]+.4,i[2],-i[1]-1.25),e.rotation.y=.12,e}var U0=["#fff8ee","#fbeee0","#f1e9e0","#e9efe8","#fbe6d8","#d6dba6","#c3d09a","#e6d7a0","#e4b7a6"],F0=i=>{let t=[],e=[],n=(a,o,l,c,d)=>{let u=xi(d);t.push(...a,...o,...l,...a,...l,...c);for(let h=0;h<6;h++)e.push(u.r,u.g,u.b,0)},s=(a,o,l,c,d)=>{let u=a/2;for(let[h,f]of[[[-u,u],[u,u]],[[u,u],[u,-u]],[[u,-u],[-u,-u]],[[-u,-u],[-u,u]]])n([h[0],o,h[1]],[f[0],o,f[1]],[f[0],l,f[1]],[h[0],l,h[1]],c);d&&n([-u,l,u],[u,l,u],[u,l,-u],[-u,l,-u],d)};if((i<2||i>4)&&s(1,0,1,"#ffffff","#fdf8f0"),i==1&&(s(1.03,.36,.52,"#a9c4bf"),s(1.03,.68,.84,"#a9c4bf")),i>1&&i<5){s(.9,0,1,"#fdf1e4");let a={2:"#8fb5ae",3:"#e0a593",4:"#b9b2ab"}[i],o=xi("#fdf1e4"),l=.54,c=.95,d=1.85;n([-l,c,l],[l,c,l],[l,d,0],[-l,d,0],a),n([l,c,-l],[-l,c,-l],[-l,d,0],[l,d,0],a);for(let u of[1,-1])for(let h of[[.45*u,1,.45*u],[.45*u,1,-.45*u],[.45*u,d-.08,0]])t.push(...h),e.push(o.r,o.g,o.b,0)}let r=new re;return r.setAttribute("position",new Tt(t,3)),r.setAttribute("color",new Tt(e,4)),r.computeVertexNormals(),r};function Su(i,t,e,n){let s=[],r=new Te;for(let a=0;a<7;a++){let o=i.filter(c=>c[0]==a);if(!o.length)continue;let l=new _n(F0(a),t,o.length);o.forEach((c,d)=>{r.position.set(c[1]*e,(c[2]-.02)*e,c[3]*e),r.rotation.y=c[7],r.scale.set(c[4]*e,c[6]*e,c[5]*e),r.updateMatrix(),l.setMatrixAt(d,r.matrix),l.setColorAt(d,xi(a>1&&a<5?"#ffffff":(n.townColors||U0)[c[8]]))}),l.castShadow=l.receiveShadow=!0,l.frustumCulled=!1,s.push(l)}return s}var ei=(i,t,e)=>new F(i,t,e),Jl=i=>ei(i[0],i[2],-i[1]),ae=Math.PI,un=(i,t,e)=>Math.max(t,Math.min(e,i)),bu=(i,t,e)=>i+(t-i)*e,Au=i=>i*i*(3-2*i),O0=i=>i<.5?2*i*i:1-(-2*i+2)**2/2,ze=i=>new Ft(i),Kl={value:0},or={value:0},wu={value:0},Pu={value:0},Lu={value:1e4},Du={value:new F(0,1,0)},Nu={value:ze("#fff")},Uu={value:ze("#fff")},Ql={value:new F},S_={value:new F(1,1,1)},yo={uFn:Pu,uFf:Lu,uFh:Du,uFA:Nu,uFB:Uu,uFc:Ql},_o=`varying vec3 vWP;uniform float uFn,uFf;uniform vec3 uFh,uFA,uFB,uFc;vec3 mist(vec3 c){float d=distance(vWP,cameraPosition),a=smoothstep(uFn,uFf,d);a=a*a*.35+a*.65;float h=uFh.x*exp(-max(0.,vWP.y-uFh.z)*uFh.y)*smoothstep(uFn*.75,uFn+(uFf-uFn)*.5,d);a=clamp(1.-(1.-a)*(1.-h),0.,1.);float v=clamp((vWP.y-cameraPosition.y)/d*1.6+.5,0.,1.);return mix(c,mix(uFB,uFA,v),a);}
`,Yl=i=>(i=Math.max(0,Math.min(1,i)))<=.04045?i/12.92:((i+.055)/1.055)**2.4,Qt={},lr=null,B0=i=>{if(Qt=i||{},Qt.map){lr=Qt.map;return}let t=Qt.grade;if(!t){lr=null;return}let e=(t.tint||"#ffffff").slice(1),n=[0,2,4].map(s=>parseInt(e.slice(s,s+2),16)/255);lr=(s,r,a)=>{let o=.299*s+.587*r+.114*a,l=Math.max(s,r,a),c=Math.min(s,r,a),d=l?(l-c)/l:0,u=t.sat*(1-(t.cut||0)*d);return[s,r,a].map((h,f)=>(h=o+(h-o)*u,h=h+(n[f]-h)*t.mix,h+(1-h)*(t.lift||0)))}};async function z0(i){let t=Uint8Array.from(atob(i),e=>e.charCodeAt(0));return new Uint8Array(await new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}function k0(i,t){let e=i.o,n=new Float32Array(i.nv*3);for(let _=0;_<3;_++){let w=0;for(let y=0;y<i.nv;y++,e+=2)w=w+t[e]+t[e+1]*256&65535,n[y*3+_]=i.mn[_]+w*i.sc[_]}let s=t.subarray(e,e+=i.nf),r=i.ni,a=new Uint32Array(r);{let _=0;for(let w=0;w<r;w++){let y=t[e+w]+t[e+r+w]*256+(i.w>2?t[e+2*r+w]*65536:0)-32768;_+=y,a[w]=_}e+=r*i.w}let o=t.subarray(e,e+=i.nf),l=t.subarray(e,e+=i.nf),c=t.subarray(e,e+=i.nf),d=t.subarray(e,e+=r),u=t.subarray(e,e+=i.nf),h=i.tri*3,f=new Float32Array(h*3),x=new Uint8Array(h*4),M=0,m=0,p=Array.from({length:256},(_,w)=>{let y=w/255;return y<=.04045?y/12.92:((y+.055)/1.055)**2.4}),v=new Uint16Array(h*4);for(let _=0;_<i.nf;_++){let w=s[_],y,g,b;if(lr&&i.id!="cloud"){let R=lr(o[_]/255,l[_]/255,c[_]/255);y=Yl(R[0]),g=Yl(R[1]),b=Yl(R[2])}else y=p[o[_]],g=p[l[_]],b=p[c[_]];for(let R=1;R<w-1;R++)for(let E of[0,R,R+1]){let I=a[m+E]*3;f[M*3]=n[I],f[M*3+1]=n[I+2],f[M*3+2]=-n[I+1];let D=d[m+E]/255*65535;v[M*4]=y*D,v[M*4+1]=g*D,v[M*4+2]=b*D,v[M*4+3]=u[_]*257,M++}m+=w}if(i.zf){let _=0;for(let w=0;w<i.zf.length;w+=3){_+=i.zf[w];for(let y=0;y<i.zf[w+1];y++){let g=(_+y)*9,b=[0,1,2].map(D=>f[g+3+D]-f[g+D]),R=[0,1,2].map(D=>f[g+6+D]-f[g+D]),E=[b[1]*R[2]-b[2]*R[1],b[2]*R[0]-b[0]*R[2],b[0]*R[1]-b[1]*R[0]],I=Math.hypot(...E)||1;for(let D=0;D<9;D++)f[g+D]+=E[D%3]/I*i.zf[w+2]*.008}_+=i.zf[w+1]-1}}let T=new re;return T.setAttribute("position",new ve(f,3)),T.setAttribute("color",new ve(v,4,!0)),T.computeVertexNormals(),T}function Tu(i={},t){let e=new(t?zs:Un)({vertexColors:!0,side:Ye,flatShading:!!t,...i});return e.onBeforeCompile=n=>{n.uniforms.uNight=Kl,Object.assign(n.uniforms,yo),n.vertexShader=`varying vec3 vWP;
`+n.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
{vec4 w=vec4(transformed,1.);
#ifdef USE_INSTANCING
w=instanceMatrix*w;
#endif
vWP=(modelMatrix*w).xyz;}`),n.uniforms.uT=or,n.fragmentShader=`uniform float uNight;
`+_o+n.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=mist(outgoingLight);
#include <opaque_fragment>`).replace("#include <color_fragment>","diffuseColor.rgb*=vColor.rgb;").replace("#include <emissivemap_fragment>",t?"":"totalEmissiveRadiance+=vColor.a*uNight*(vColor.r>vColor.b*2.2?vColor.rgb*vec3(1.6,1.3,1.1):vec3(1.0,.70,.36)*1.05);"),t&&(n.vertexShader=`uniform float uT;
`+n.vertexShader.replace("#include <begin_vertex>","vec3 transformed=position;if(position.y>"+t.toFixed(2)+")transformed.y+=.07*sin(uT*1.3+position.x*.9+position.z*.6)+.05*sin(uT*1.9-position.x*.5+position.z*1.3);"))},e.customProgramCacheKey=()=>"k"+(t?1:0),e}function G0(i){let t=[],e=[];for(let[s,r,a,o,l,c,d,u=0,h=0]of i){let f=new cn(o,l,c).toNonIndexed();u&&f.rotateZ(u),h&&f.rotateX(h),f.translate(s,r,a);let x=f.attributes.position.array,M=ze(d),m=f.attributes.normal.array;for(let p=0;p<x.length;p++)t.push(x[p]);for(let p=0;p<x.length/3;p++){let v=.86+.14*Math.max(0,m[p*3+1]);e.push(M.r*v,M.g*v,M.b*v,0)}}let n=new re;return n.setAttribute("position",new Tt(t,3)),n.setAttribute("color",new Tt(e,4)),n.computeVertexNormals(),n}var ql=(i,t,e)=>"#"+ze(i).lerp(ze(t),e).getHexString();var Eu={ryoshi:()=>[ie([[.62,1.1],[.3,1.21],[.14,1.37],[0,1.39]],"#f1dcb4"),ie([[.3,1.2],[.315,1.22],[.29,1.25]],"#c98f5a")],ramen:()=>[ie([[.335,1.08],[.356,1.12],[.335,1.17]],"#ffffff"),wt(.1,1.12,-.35,.06,"#ffffff"),wt(-.1,1.12,-.35,.06,"#ffffff")],shacho:()=>[ie([[0,1.2],[.47,1.2],[.47,1.235],[.27,1.25],[.255,1.5],[0,1.51]],"#2c4a5c"),ie([[.268,1.25],[.28,1.27],[.268,1.31]],"#e4695f")],haishin:()=>[wt(-.34,.98,0,.12,"#2c4a5c",.55),wt(.34,.98,0,.12,"#2c4a5c",.55),new ci(.36,.032,8,24,ae)].map((i,t)=>{if(t<2)return i;i=i.toNonIndexed(),i.translate(0,1,0);let e=ze("#2c4a5c"),n=[];for(let s=0;s<i.attributes.position.count;s++)n.push(e.r,e.g,e.b,.3);return i.setAttribute("color",new Tt(n,4)),i})},Fu=(i,t,e)=>ru([...ou.B[i](t),...Eu[e]?Eu[e]():[]]);function Cu(i,t,e){if(Qt.look)return Fu(e=="f"?"woman":"man",i,t);let n=ql(i,"#141c28",.82),s=ql(i,"#ffffff",.1),r=[[-.12,.21,.05,.17,.42,.19,i],[.12,.21,-.05,.17,.42,.19,ql(i,"#000000",.1)],[0,.65,0,.5,.5,.3,i],[-.33,.65,.03,.14,.46,.2,i],[.33,.65,-.03,.14,.46,.2,i],[0,1.13,0,.4,.4,.38,s]],a=[0,.7,.16,.09,.36,.05,n],o=[.36,.27,.05,.1,.27,.36,n];return t==="ramen"?r.push([0,1.24,0,.43,.09,.41,"#faf7f0"],[.1,1.24,.23,.12,.12,.06,"#faf7f0"],[0,.6,.17,.4,.34,.04,"#faf7f0"],[.36,.5,.22,.34,.22,.34,"#9fadb6"],[.36,.62,.22,.3,.04,.3,"#faf7f0"]):t==="ryoshi"?r.push([0,1.33,0,.78,.06,.76,"#e6e1d6"],[0,1.42,0,.42,.16,.4,"#e6e1d6"],[0,1.37,0,.44,.05,.42,"#2b343b"],[.4,1,.1,.04,1.5,.04,"#b3b1aa"],[.4,1.75,.42,.03,.03,.66,"#b3b1aa"],[.4,1.5,.74,.02,.5,.02,"#cfd6da"],[.4,1.24,.74,.06,.16,.1,"#9fadb6"]):t==="haishin"?r.push([0,1.3,0,.5,.07,.12,"#2b343b"],[-.24,1.14,0,.1,.22,.22,"#faf7f0"],[.24,1.14,0,.1,.22,.22,"#faf7f0"],[.36,.86,.28,.24,.2,.3,"#2b343b"],[.36,.86,.46,.14,.14,.08,"#b9c4ca"],[.42,1,.24,.06,.06,.06,"#c8553d"]):t==="shacho"?r.push(a,o,[0,1.17,.2,.42,.12,.05,"#2b343b"],[0,1.36,-.02,.44,.09,.42,"#2b343b"],[0,.93,.17,.2,.05,.05,"#faf7f0"]):r.push(a,o),G0(r)}var Zl=[[0,"#dfe7ea","#f6f4ee","#fff1dc",2.7,"#e9eef2","#cfc7b8",2.05,0],[.4,"#dbe5ea","#f6f4ee","#fff5e6",2.8,"#eaf0f4","#d2cabb",2.1,0],[.72,"#ecc9ae","#f8ead6","#ffc48f",2.8,"#eadad6","#bda999",1.7,.45],[1,"#46506b","#c9a5a4","#b9a9d2",1.3,"#969dc8","#615b6e",1.3,1]],Ru=[.92,1.12],Iu={joy:["\u559C","#b1822f"],angry:["\u6012","#b4553f"],sad:["\u54C0","#4a7196"],fun:["\u697D","#55805f"]},H0=[["yakata",12.4,-18.4,10],["suijo",11.5,-27.6,-9],["yacht",-7,-29,20],["yakata",-15,-26.6,-6],["yacht",21,-28.5,35],["yacht",32.5,-27.5,160]],jl=class{constructor(t,e){Object.assign(this,{cv:t,D:e.BOARD,SEG:e.SEG,EMO:e.EMO,free:!0,P:new Map,marks:new Map,tw:new Set,mode:"over",inset:{top:0,bottom:0,left:0,right:0},onTile:null,ph:0,hold:0,tm:0})}async init(){B0(window.THEME);let t=this.D,e=await z0(t.bin),n=this.G={};for(let v in t.mesh)t.mesh[v].v2||(n[v]=k0(t.mesh[v],e));n.land=Xl(t.mesh.land,e),n.ext=Xl(t.mesh.ext,e),this.buf=e;let s=this.r=new oo({canvas:this.cv,antialias:!0,alpha:!0,preserveDrawingBuffer:!!window.__cap,powerPreference:"high-performance"});s.setClearColor(0,0),s.shadowMap.enabled=!0,s.shadowMap.type=Ii,s.shadowMap.autoUpdate=!1;let r=this.S=new Rs,a=this.M=Tu();this.cam=new Ge(Qt.look?Qt.look.fov||26:32,1,1,400);let o=this.sun=new Js("#fff",3);o.position.set(-26,42,24),o.castShadow=!0,o.shadow.mapSize.set(2048,2048),Object.assign(o.shadow.camera,{left:-41,right:41,top:33,bottom:-33,near:5,far:120}),o.shadow.bias=-6e-4,o.shadow.normalBias=.14,r.add(o,o.target),this.hemi=new Vs("#fff","#aaa",1.6),r.add(this.hemi);let l=this.GM=mu(t,e,{lam:Tu,FOGU:yo,FOGF:_o}),c=this.land=new Jt(n.land,l.land),d=this.ext=new Jt(n.ext,l.ext);for(let v of[c,d])v.castShadow=v.receiveShadow=!0,r.add(v);{let v=this.hsea=new Jt(new Mn(116,90).rotateX(-ae/2),gu({FOGU:yo,FOGF:_o,uT:or}));v.position.set(4.2,t.wz+.012,-11),r.add(v),this.wa=new Te,this.floor=new Te}r.add(Mu(t.start,this.D.pts.A[3])),this.deco=[],this.setSkin(window.SKIN||{});let u=this.L=t.loop.map(Jl),h=u.length;this.tr=3,this.cars=[];let f=new _n(n.head,a,6),x=new _n(n.mid,a,6);f.frustumCulled=x.frustumCulled=!1,r.add(f,x);let M=0,m=0;for(let v=0;v<3;v++)for(let T=0;T<4;T++)this.cars.push({t:v,off:(1.5-T)*6.2,m:T%3?x:f,i:T%3?m++:M++,flip:T==3});{let[v,T,_,w,y]=t.wheel,g=vu(w),b=this.wg=new je;b.position.set(v,T,_),b.rotation.y=y,this.wheel=new Jt(g.wheel,a),this.wheel.castShadow=!0,this.gond=new _n(g.gond,a,12),["#f5bdb9","#8fc3bf","#dfb066","#fffaf2"].forEach((R,E)=>{for(let I=E;I<12;I+=4)this.gond.setColorAt(I,ze(R))}),this.gond.frustumCulled=!1,b.add(this.wheel,this.gond),r.add(b),this.wr=w}{let v=new Mn(420,70).rotateX(-ae/2),T=ze((window.SKIN&&SKIN.sea||["#8ccac7"])[0]),_=[];for(let w=0;w<4;w++)_.push(T.r,T.g,T.b,0);v.setAttribute("color",new Tt(_,4)),this.hs2=new Jt(v,a),this.hs2.position.set(4,t.wz-.004,34.7+35),r.add(this.hs2),this.hg2=new Jt(new Mn(420,70).rotateX(-ae/2),this.hsea.material),this.hg2.position.set(4,t.wz+.012,69),r.add(this.hg2)}this.boats=(t.boats||H0).map(([v,T,_,w],y)=>{let g=new Jt(n[v],a);return g.position.set(T,t.wz-.1,-_),g.rotation.y=w*ae/180,g.userData.i=y,r.add(g),g}),this.clouds=[].map(([v,T,_,w])=>{let y=new Jt(n.cloud,new Un({color:"#fff",emissive:"#8a94a0"}));return y.position.set(v,T,_),y.scale.setScalar(w),r.add(y),y}),Qt.look&&Qt.look.sun&&(o.position.set(...Qt.look.sun),o.position.x+=4.5,o.target.position.set(4.5,0,0),o.target.updateMatrixWorld()),this.tiles(),this.fx=[],this.cur={x:0,y:0,z:0,yaw:0,pitch:.9,dist:80},this.to={...this.cur},Qt.look&&(Nu.value=ze(Qt.look.air[0]),Uu.value=ze(Qt.look.air[1])),this.time(0),this.quality("high"),this.overview(),this.cur={...this.to},this.input(),this.resize(),s.shadowMap.needsUpdate=!0,this.last=performance.now();let p=v=>{if(this.raf=requestAnimationFrame(p),document.hidden||this.paused){this.last=v;return}let T=Math.min(.25,(v-this.last)/1e3);this.last=v,this.step(T),s.render(r,this.cam)};return this.raf=requestAnimationFrame(p),this}style(t){let e=this.EMO,n=t.k;if(Qt.tile)return Qt.tile(t,n=="pay"?"\u7D66":n=="station"?"\u99C5":/^j/.test(n||"")?"\u5206":{exam:"\u8A66",love:"\u604B",house:"\u5BB6",last:"\u5922",goal:"\u7D42",family:"\u65CF",all:"\u7686",duel:"\u6226"}[n]||t.e);let s={\u559C:"#b1822f",\u6012:"#b4553f",\u54C0:"#4a7196",\u697D:"#55805f"},r={station:"\u99C5",exam:"\u8A66",love:"\u604B",house:"\u5BB6",last:"\u5922",goal:"\u7D42"}[n]||(/^j/.test(n||"")?"\u5206":0);return r?["#4d5a64","#ece6d9","#fffdf7",r]:n=="pay"?["#fdfaf3","#b9ad92","#5e5a4e","\u7D66"]:["#fdfaf3","#ddd5c4",s[t.e],n=="family"?"\u65CF":n=="all"?"\u7686":n=="duel"?"\u6226":t.e]}tiles(){let t=fu(this.SEG,this.D,e=>this.style(e),e=>this.yawAt(e),Jl,this.M,{uYaw:wu,uNight:Kl,FOGU:yo,FOGF:_o});this.pos=t.pos,this.gm=t.gm,this.S.add(t.m,t.qm)}tower(){return this.proj(ei(11.3,14.5,-14.1))}horizon(){let t=this.cam.position,e=ei(this.cur.x-t.x,0,this.cur.z-t.z).normalize();return this.proj(ei(t.x+e.x*this.cur.dist*1.22,this.D.wz,t.z+e.z*this.cur.dist*1.22)).y}startPos(){return Jl(this.D.start)}at(t,e){return e<0?this.startPos():this.pos[t][Math.min(e,this.pos[t].length-1)]}head(t,e){let n=this.at(t,e),s=e+1<this.pos[t].length?this.at(t,e+1):null,r=s||n,a=s?n:this.at(t,e-1);return Math.atan2(r.x-a.x,r.z-a.z)}addPiece(t,e){let n=new je,s=new Jt(Cu(e),this.M);n.add(s);let r=new Jt(new Ci(.42,16).rotateX(-ae/2),new tn({color:Qt.look?"#7a5a5a":"#1a2233",transparent:!0,opacity:.28,depthWrite:!1})),a=new Jt(new rs(Qt.look?.56:.5,Qt.look?.61:.6,40).rotateX(-ae/2),new tn({color:e,transparent:!0,opacity:.9,depthWrite:!1}));r.renderOrder=1,a.renderOrder=1,this.S.add(n,r,a);let o={id:t,c:e,g:n,body:s,sh:r,ring:a,seg:"A",i:-1,pos:this.startPos(),y0:0,rot:0,rt:0,sq:0,fam:[],trail:[],busy:0,job:null};return this.P.set(t,o),this.place(t,"A",-1),o}slot(t){let e=[...this.P.values()].filter(a=>a.seg==t.seg&&a.i==t.i&&!a.away),n=e.length,s=e.indexOf(t),r=this.at(t.seg,t.i).clone();if(r.y+=t.i<0?.04:du(this.SEG[t.seg].tiles[t.i])-(n>2?.02:.005),n>1){let a=s/n*2*ae+(n==2?0:ae/4),o=t.i<0?.75:n==2?.34:.44;r.x+=Math.cos(a)*o,r.z+=Math.sin(a)*o*(n==2?.4:1)}return r}settle(t,e,n){for(let s of this.P.values())if(s.seg==t&&s.i==e&&s!=n&&!s.busy){let r=s.pos.clone(),a=this.slot(s);this.tween(220,o=>s.pos.lerpVectors(r,a,Au(o)))}}tween(t,e){return new Promise(n=>{let s={e:0,ms:Math.max(1,t),f:e,r:n};this.tw.add(s)})}place(t,e,n){let s=this.P.get(t),r=s.seg,a=s.i;s.seg=e,s.i=n,s.pos.copy(this.slot(s)),s.rot=s.rt=this.head(e,n),this.retrail(s),this.settle(e,n,s),(r!=e||a!=n)&&this.settle(r,a,s)}retrail(t){t.trail=[];let e=t.seg;for(let n=6;n>0;n--){let s=t.i-n;if(s>=-1&&(e=="A"||s>=0)){let r=this.at(e,s).clone();r.y+=.04,t.trail.push(r)}}if(!t.trail.length){let n=t.rt;for(let s=5;s>0;s--)t.trail.push(t.pos.clone().add(ei(-Math.sin(n)*s*.5,0,-Math.cos(n)*s*.5)))}t.trail.push(t.pos.clone())}async hop(t,e,n,s=260){let r=this.P.get(t),a=r.pos.clone(),o=r.seg,l=r.i;r.busy++,r.seg=e,r.i=n;let c=this.slot(r);r.rt=Math.atan2(c.x-a.x,c.z-a.z),this.settle(o,l,r);let d=.55+Math.max(0,c.y-a.y)*.4;await this.tween(s*.8,u=>{r.pos.lerpVectors(a,c,u),r.y0=4*d*u*(1-u),r.sq=u<.2?-(.2-u):.18*Math.sin(u*ae)}),r.y0=0,await this.tween(s*.2,u=>{r.sq=-.26*Math.sin(u*ae)}),r.sq=0,r.busy--,this.settle(e,n,r)}async ride(t,e,n,s=2600,r){let a=this.P.get(t),o=this.L.length,l=this.D.st,c=(I,D)=>(this.D.stn.find(L=>L[1]==I&&L[2]==D)||[])[3],d=c(a.seg,a.i)??(r&&r.from!=null?r.from:e<0?this.nearL(a.pos):l[e]),u=(r&&r.at&&c(r.at[0],r.at[1]))??(r?r.lp:l[n]),h=o/3,f=r?r.at:[["A",8],["D",2],["D",24],["F",2]][n],x=a.seg,M=a.i;a.busy++,a.away=1,this.settle(x,M,a),this.hold++;let m=0,p=1e9;for(let I=0;I<3;I++){let D=((d-this.ph-I*h)%o+o)%o;D<p&&(p=D,m=I)}let v=this.ph,T=a.pos.clone();a.glow=1,await this.tween(s*.22,I=>{this.ph=v+p*Au(I),a.y0=.25*Math.abs(Math.sin(I*9))});let _=()=>{let I=this.lp(this.ph+m*h);return I.y+=1.16,I};await this.tween(s*.1,I=>{let D=_();a.pos.lerpVectors(T,D,I),a.y0=6*I*(1-I),a.rt=Math.atan2(D.x-T.x,D.z-T.z)});let w=this.ph,y=((u-d)%o+o)%o;y>o*.56&&(y-=o),Math.abs(y)<4&&(y+=o*(y<0?-1:1)),a.onTrain=1,await this.tween(s*.52,I=>{this.ph=w+y*O0(I),a.pos.copy(_());let D=this.lp(this.ph+m*h+(y<0?-1:1));a.rt=a.rot=Math.atan2(D.x-a.pos.x,D.z-a.pos.z),a.y0=0}),a.onTrain=0,a.away=0,a.seg=f[0],a.i=f[1];let g=a.pos.clone(),b=this.slot(a);a.rt=Math.atan2(b.x-g.x,b.z-g.z);let R=Math.hypot(b.x-g.x,b.z-g.z),E=Math.max(1,R/5);await this.tween(s*.16*Math.min(2.6,E**.75),I=>{a.pos.lerpVectors(g,b,I),a.y0=6*Math.min(2.2,E**.7)*I*(1-I)}),a.y0=0,a.glow=0,this.ph=(this.ph%o+o)%o,this.hold--,this.retrail(a),await this.tween(140,I=>{a.sq=-.3*Math.sin(I*ae)}),a.sq=0,a.busy--,a.rt=this.head(a.seg,a.i),this.settle(a.seg,a.i,a)}nearL(t){let e=0,n=1e9;return this.L.forEach((s,r)=>{let a=(s.x-t.x)**2+(s.z-t.z)**2;a<n&&(n=a,e=r)}),e}lp(t){let e=this.L.length;t=(t%e+e)%e;let n=Math.floor(t);return this.L[n].clone().lerp(this.L[(n+1)%e],t-n)}setFamily(t,{partner:e=0,kids:n=0,pet:s=0,boys:r=0,girls:a=0,dogs:o=0,cats:l=0}={}){let c=this.P.get(t),d=[];e&&d.push(c.sex=="f"?"man":"woman");for(let u=0;u<Math.min(4,n);u++)d.push(u<r?"boy":u<r+a||u%2?"girl":"boy");for(let u=0;u<Math.min(3,s);u++)d.push(u<o?"dog":u<o+l?"cat":"dog");c.fam.forEach((u,h)=>{u.t!=d[h]&&(this.S.remove(u.m,u.sh),u.m.geometry.dispose())}),c.famW={partner:e,kids:n,pet:s,boys:r,girls:a,dogs:o,cats:l},c.fam=d.map((u,h)=>{let f=c.fam[h];if(f&&f.t==u)return f;let x=new Jt(Fu(u,c.c),this.M),M=/man/.test(u)?.94:/boy|girl/.test(u)?.66:.74,m=new Jt(c.sh.geometry,c.sh.material);m.scale.setScalar(M*.75),this.S.add(x,m);let p={t:u,m:x,sh:m,s:M,k:0};return this.tween(500,v=>{p.k=v<.7?v/.7*1.15:1.15-(v-.7)/.3*.15}),p})}setSex(t,e){let n=this.P.get(t);!n||n.sex==e||(n.sex=e,this.setJob(t,n.job),n.famW&&this.setFamily(t,n.famW))}setJob(t,e){let n=this.P.get(t);n.job=e,n.body.geometry.dispose(),n.body.geometry=Cu(n.c,e,n.sex)}setSkin(t){this.skin=t;let e=pu(this.D,t);this.G.land.userData.paint(e.land,0,e.soft),this.G.ext.userData.paint(e.ext,e.top),this.GM.set(t,this.D,()=>{}),this.deco.forEach(n=>{this.S.remove(n),n.geometry.dispose()}),this.deco=[...t.trees?yu(t.trees=="AUTO"?this.D.trees:t.trees,this.M,t):[],...t.clouds?_u(t.clouds.map(n=>n.map(s=>s*this.D.K)),t):[],...t.town?Su(t.town,this.M,this.D.K,t):[]],this.deco.forEach(n=>this.S.add(n)),this.r&&(this.r.shadowMap.needsUpdate=!0)}setTurn(t){for(let e of"\u559C\u6012\u54C0\u697D")this.face(e);for(let e of this.P.values())e.turn=e.id===t}face(t){let e=this._fc||(this._fc={}),n={\u559C:"t_ki",\u6012:"t_do",\u54C0:"t_ai",\u697D:"t_raku"}[t];if(!n)return null;if(e[n]===void 0){e[n]=null;let s=new Image;s.onload=()=>{try{let r=document.createElement("canvas");r.width=r.height=256;let a=r.getContext("2d");a.drawImage(s,0,0,256,256),a.getImageData(0,0,1,1);let o=new Ei(r);o.colorSpace=Me,o.anisotropy=4,e[n]=o}catch{}},s.src="img/"+n+".webp"}return e[n]}async react(t,e){let n=this.P.get(t),s=Iu[e][0],r=this.EMO[s]||Iu[e][1],a=new je,o=new Jt(new Ci(.62,40),new tn({color:r,depthTest:!1,transparent:!0})),l=new Jt(new Ci(Qt.look?.66:.7,40),new tn({color:"#fff",depthTest:!1,transparent:!0})),c=new Jt(this.G["g_"+s],new tn({color:"#fff",side:Ye,depthTest:!1,transparent:!0}));c.scale.setScalar(Qt.look?1.05:1.35),l.renderOrder=20,o.renderOrder=21,c.renderOrder=22;let d=this.face(s);if(d){let u=new Jt(this._fg||(this._fg=new Mn(1.5,1.5)),new tn({map:d,transparent:!0,depthTest:!1,toneMapped:!1}));u.renderOrder=23,a.add(u)}else a.add(l,o,c);this.S.add(a),await this.tween(1100,u=>{let h=u<.15?u/.15*1.2:u<.25?1.2-(u-.15)*2:u>.88?(1-u)/.12:1;a.scale.setScalar(Math.max(.001,h)),a.position.copy(n.pos),a.position.y+=2.15+n.y0*0+u*.5,a.quaternion.copy(this.cam.quaternion);let f=Math.sin(u*ae*6);u<.8?(e=="joy"&&(n.y0=Math.abs(f)*.4),e=="fun"&&(n.tilt=f*.22),e=="angry"&&(n.shake=f*.09),e=="sad"&&(n.nod=Math.sin(Math.min(1,u*2)*ae/2)*.38)):(n.y0*=.8,n.tilt=n.shake=0,n.nod=(n.nod||0)*.8)}),n.y0=0,n.tilt=n.shake=n.nod=0,this.S.remove(a),a.children.forEach(u=>{u.material.dispose(),u!=c&&u.geometry.dispose()})}party(t){let e=this.P.get(t),n=90,s=new _n(new Mn(.17,.1),new tn({side:Ye}),n),r=Qt.confetti||["#b0587a","#4a7196","#cc9a3c","#5c866a","#faf7f0","#faf7f0"],a=Array.from({length:n},(u,h)=>{s.setColorAt(h,ze(r[h%6]));let f=Math.random()*6.28,x=1+Math.random()*2.2;return{x:Math.cos(f)*x,z:Math.sin(f)*x,y:5+Math.random()*3.5,r:Math.random()*6,w:4+Math.random()*8}});s.frustumCulled=!1,this.S.add(s);let o=e.pos.clone();o.y+=1.2;let l=new Wt,c=new Oe,d=new He;return this.tween(2400,u=>{let h=u*2.4,f=(1-Math.exp(-1.6*h))/1.6;a.forEach((x,M)=>{let m=x.y*f-1.9*h*Math.min(h,1.2);d.set(x.r+h*x.w,x.r,h*x.w*.6),l.compose(ei(o.x+x.x*f,Math.max(e.pos.y+.05,o.y+m),o.z+x.z*f),c.setFromEuler(d),ei(1,1,1).multiplyScalar(u>.85?(1-u)/.15+.001:1)),s.setMatrixAt(M,l)}),s.instanceMatrix.needsUpdate=!0}).then(()=>{this.S.remove(s),s.dispose(),s.geometry.dispose()})}mark(t,e,n=!0,s="#ffffff"){let r=t+e,a=this.marks.get(r);if(!n){a&&(this.S.remove(a),this.marks.delete(r));return}a||(a=new Jt(new rs(.6,.78,8,1,ae/8).rotateX(-ae/2),new tn({color:s,transparent:!0,opacity:.9,depthWrite:!1})),a.position.copy(this.at(t,e)),a.position.y+=.15,this.S.add(a),this.marks.set(r,a))}clearMarks(){for(let t of this.marks.values())this.S.remove(t);this.marks.clear()}view(){let t=this.cv.clientWidth||1,e=this.cv.clientHeight||1,n=this.inset;return{w:t,h:e,fw:Math.max(60,t-n.left-n.right),fh:Math.max(60,e-n.top-n.bottom)}}fit(t,e){let{h:n,fw:s,fh:r}=this.view(),a=Math.tan(this.cam.fov*ae/360);return Math.max(e/2/a*(n/r),t/2/a*(n/s))}yawAt(t){return un(-(t.x-4)/30*.3,-.3,.3)}hero(){this.mode="hero",this.follow=null,this.aimHero(),this.cur={...this.to}}aimHero(){let{fw:t,fh:e}=this.view(),n=window.HERO||(e>t?{x:9.6,z:-3,y:4.3,yaw:.36,pitch:.16,dist:178,sw:.03}:Qt.look&&{...Qt.look.heroL,y:8.3,dist:131})||(e>t?{x:-4.5,z:-2,y:3.6,yaw:.26,pitch:.24,dist:62,sw:.05}:{x:-9.5,z:-4,y:5.4,yaw:.44,pitch:.19,dist:49,sw:.04}),{sw:s,...r}=n;Object.assign(this.to,r),this.to.yaw+=(s||.05)*Math.sin(or.value*.16)}overview(){let{fw:t,fh:e}=this.view(),n=t<e;this.mode="over",this.follow=null,Object.assign(this.to,{x:n?4.4:4.3,y:1,z:n?-2:-3,yaw:0,pitch:n?.95:.76,dist:0}),this.to.dist=this.fit(n?67:74,48)}focus(t,{zoom:e=1,yaw:n}={}){this.mode="follow",this.follow=this.P.get(t),this.zoom=e,this.fyaw=n,this.aim()}look(t,e,{zoom:n=1}={}){let s=this.at(t,e);this.mode="look",this.follow=null,Object.assign(this.to,{x:s.x,y:s.y+.4,z:s.z,yaw:this.yawAt(s),pitch:.8,dist:this.fit(9.5,9)/n})}aim(){let t=this.follow;if(!t)return;let e=t.pos,n=t.onTrain?1.5:1;Object.assign(this.to,{x:e.x,y:e.y+.6,z:e.z,yaw:this.fyaw??this.yawAt(e),pitch:Qt.look?Qt.look.pitch:un(.74+(e.z<-8?.08:0),.6,1),dist:this.fit(10.5,10)*n/this.zoom*(Qt.look&&Qt.look.far||1)}),this.wide()}wide(){let t=(this.group||[]).map(v=>this.P.get(v)).filter(v=>v&&v.pos);if(t.length<2||this.noWide)return;let e=this.to,n=Math.cos(e.yaw),s=Math.sin(e.yaw),r=Math.sin(e.pitch),a=Math.cos(e.pitch),o=1e9,l=-1e9,c=1e9,d=-1e9,u=0;for(let v of t){let T=v.pos.x*n-v.pos.z*s,_=-v.pos.x*s-v.pos.z*n,w=_*r+v.pos.y*a;o=Math.min(o,T),l=Math.max(l,T),c=Math.min(c,w),d=Math.max(d,w+1.6*a),u+=v.pos.y/t.length}let h=this.fit((l-o)*1.12+5,(d-c)*1.18+4.5),f=un((h/e.dist-.72)/.3,0,1);if(!f)return;let x=(o+l)/2,M=((c+d)/2-u*a)/r-(l-o>0?(d-c)*.06:0),m=x*n-M*s,p=-x*s-M*n;e.x+=(m-e.x)*f,e.z+=(p-e.z)*f,e.y+=(u+.6-e.y)*f,e.dist=Math.max(e.dist,Math.min(h,this.fit(74,48)))}input(){let t=this.cv,e=new Map,n=0,s=0,r=0,a=0;t.style.touchAction="none";let o=()=>!this.free||this.mode=="hero"?!1:(this.mode!="user"&&(this.to={...this.cur},this.mode="user",this.follow=null),!0),l=(d,u,h)=>t.addEventListener(d,u,h);l("pointerdown",d=>{e.set(d.pointerId,[d.clientX,d.clientY]);try{t.setPointerCapture(d.pointerId)}catch{}if(e.size==1&&(n=0),e.size==2){let[u,h]=[...e.values()];s=Math.hypot(u[0]-h[0],u[1]-h[1]),r=this.to.dist,n=99}}),l("pointermove",d=>{let u=e.get(d.pointerId);if(!u)return;let h=d.clientX-u[0],f=d.clientY-u[1],x=[...e.values()].map(M=>M.slice());if(u[0]=d.clientX,u[1]=d.clientY,n+=Math.abs(h)+Math.abs(f),!(n<8||!o()))if(e.size==1&&!(d.buttons&2))this.to.yaw-=h*.006,this.to.pitch=un(this.to.pitch+f*.005,.22,1.45);else{let[M,m]=[...e.values()],p=this.to.dist*.0011*(e.size==2?.5:1),v=Math.cos(this.to.yaw),T=Math.sin(this.to.yaw);if(this.to.x-=(h*v+f*T)*p,this.to.z-=(-h*T+f*v)*p,this.to.x=un(this.to.x,-32,40),this.to.z=un(this.to.z,-24,25),m){let _=Math.hypot(M[0]-m[0],M[1]-m[1]);this.to.dist=un(r*s/Math.max(20,_),7,150)}}});let c=d=>{if(e.delete(d.pointerId)&&n<8&&d.type=="pointerup"&&this.onTile){let u=t.getBoundingClientRect(),h=this.pick(d.clientX-u.left,d.clientY-u.top);h&&this.onTile(h[0],h[1])}e.size==1&&(n=99)};l("pointerup",c),l("pointercancel",c),l("contextmenu",d=>d.preventDefault()),l("wheel",d=>{o()&&(d.preventDefault(),this.to.dist=un(this.to.dist*Math.exp(d.deltaY*.0012),7,150))},{passive:!1})}proj(t){let{w:e,h:n}=this.view(),s=t.clone().project(this.cam);return{x:(s.x+1)/2*e,y:(1-s.y)/2*n,z:s.z}}pick(t,e){let n=null,s=1e9,r=this.proj(ei(this.cur.x,this.cur.y,this.cur.z)),a=un(420/this.cur.dist,14,46);for(let o in this.pos)this.pos[o].forEach((l,c)=>{let d=this.proj(l);if(d.z>1)return;let u=Math.hypot(d.x-t,d.y-e)+d.z*3;u<s&&u<a+3&&(s=u,n=[o,c])});return n}screen(t){let e=this.P.get(t),n=e.pos.clone();return n.y+=1.5+e.y0,this.proj(n)}setInset(t){Object.assign(this.inset,t),this.resize()}resize(){let t=this.cv.clientWidth,e=this.cv.clientHeight;if(!t||!e)return;this.r.setPixelRatio(Math.min(this.maxPR,window.devicePixelRatio||1)),this.r.setSize(t,e,!1);let n=this.cam,s=this.inset;n.aspect=t/e,n.setViewOffset(t,e,(s.right-s.left)/2,(s.bottom-s.top)/2,t,e),n.updateProjectionMatrix(),this.mode=="over"&&this.overview()}quality(t){this.q=t,this.maxPR=t=="low"?1.25:2;let e=t=="low"?1024:2048;this.sun.shadow.mapSize.x!=e&&(this.sun.shadow.mapSize.set(e,e),this.sun.shadow.map&&(this.sun.shadow.map.dispose(),this.sun.shadow.map=null)),this.r.shadowMap.needsUpdate=!0,this.resize()}time(t){t=un(t,0,1),this.tm=t;let e=0;for(;e<Zl.length-2&&t>Zl[e+1][0];)e++;let n=Qt.key||Zl,s=n[e],r=n[e+1],a=(t-s[0])/(r[0]-s[0]),o=c=>ze(s[c]).lerp(ze(r[c]),a),l=c=>bu(s[c],r[c],a);this.cv.style.background=Qt.look?"none":`linear-gradient(${o(1).getStyle()},${o(2).getStyle()})`,this.sun.color.copy(o(3)).lerp(ze("#ffffff"),Qt.look?0:.8*(1-l(8))),this.sun.intensity=l(4)*Ru[0],this.hemi.color.copy(o(5)),this.hemi.groundColor.copy(o(6)),this.hemi.intensity=l(7)*Ru[1],Qt.look||(this.hemi.color.lerp(ze("#ffffff"),.4),this.hemi.groundColor.lerp(ze("#dfe0e2"),.8*(1-l(8)))),Kl.value=l(8);for(let c of this.clouds)c.material.emissive.copy(o(2)).multiplyScalar(.45)}fadeTime(t,e=1500){let n=this.tm;return this.tween(e,s=>this.time(bu(n,t,s)))}step(t){or.value+=t;let e=or.value;for(let h of[...this.tw]){h.e+=t*1e3;let f=Math.min(1,h.e/h.ms);h.f(f),f>=1&&(this.tw.delete(h),h.r())}this.hold||(this.ph+=t*2.6);let n=this.L.length,s=new Wt,r=ei(0,1,0);for(let h of this.cars){let f=this.ph+h.t*n/3+h.off,x=this.lp(f-2.4),M=this.lp(f+2.4),m=x.clone().add(M).multiplyScalar(.5),p=M.sub(x).normalize();h.flip&&p.negate();let v=p.clone().cross(r).normalize(),T=v.clone().cross(p);s.makeBasis(p,T,v).setPosition(m),h.m.setMatrixAt(h.i,s),h.m.instanceMatrix.needsUpdate=!0}let a=e*.16;this.wheel.rotation.z=a;for(let h=0;h<12;h++){let f=h*ae/6+a;s.makeTranslation(this.wr*Math.cos(f),this.wr*Math.sin(f)-.17,0),this.gond.setMatrixAt(h,s)}this.gond.instanceMatrix.needsUpdate=!0;for(let h of this.boats){let f=h.userData.i;h.rotation.x=.05*Math.sin(e*1.1+f*2),h.rotation.z=.035*Math.sin(e*.8+f),h.position.y=this.D.wz-.1+.05*Math.sin(e*1.3+f*1.7)}this.clouds.forEach((h,f)=>{h.position.x+=t*(.18+f*.05),h.position.x>34&&(h.position.x=-34)});for(let h of this.P.values()){let f=Qt.look&&!h.busy&&!h.onTrain,x=this.cur.yaw+.18,M=(((f?x:h.rt)-h.rot+ae)%(2*ae)+2*ae)%(2*ae)-ae;h.rot+=M*Math.min(1,t*14);let m=h.g;m.position.copy(h.pos),m.position.y+=h.y0,m.position.x+=h.shake||0,m.rotation.set(h.nod||0,h.rot,h.tilt||0,"YXZ");let p=1+.012*Math.sin(e*2.4+h.pos.x),v=h.sq,T=1.06*(h.glow?1+.05*Math.sin(e*14):1);m.scale.set(T*(1-v*.5),T*(1+v)*p,T*(1-v*.5)),h.sh.position.copy(h.pos),h.sh.position.y+=.045,h.sh.scale.setScalar(un(1-h.y0*.25,.4,1)),h.sh.visible=h.ring.visible=!h.onTrain,h.ring.position.copy(h.pos),h.ring.position.y+=.05,h.ring.scale.setScalar(h.turn?1+.12*Math.sin(e*4):.86),h.ring.material.opacity=h.turn?.95:.35;let _=h.trail,w=_[_.length-1];if((!w||w.distanceToSquared(h.pos)>.01)&&(_.push(h.pos.clone()),_.length>140&&_.shift()),h.fam.length){let y=_.length-1,g=0,b=h.pos,R=.66;for(let E=0;E<h.fam.length;E++){let I=h.fam[E];for(;y>=0;){let G=b.distanceTo(_[y]);if(g+G>=R)break;g+=G,b=_[y],y--}let D=y>=0?b.clone().lerp(_[y],(R-g)/Math.max(.001,b.distanceTo(_[y]))):b.clone(),L=y>=0?_[y]:b,O=Math.atan2(b.x-L.x||Math.sin(h.rot),b.z-L.z||Math.cos(h.rot));I.m.position.copy(D),I.m.position.y+=.04+(h.busy?Math.abs(Math.sin(e*11+E))*.22:0);{let G=f?x:O,Y=((G-(I.r??G)+ae)%(2*ae)+2*ae)%(2*ae)-ae;I.r=(I.r??G)+Y*Math.min(1,t*10),I.m.rotation.y=I.r}I.m.scale.setScalar(I.s*Math.max(.01,I.k)),I.sh.position.copy(D),I.sh.position.y+=.05,R+=/man/.test(I.t)?.56:.46}for(let E of h.fam)E.m.visible=E.sh.visible=!h.onTrain}}for(let h of this.marks.values()){let f=1+.08*Math.sin(e*4);h.scale.set(f,1,f),h.material.opacity=.7+.3*Math.sin(e*4)}this.hsea.visible=this.mode=="hero"||!!Qt.look,this.wa.visible=!this.hsea.visible,this.floor.visible=!this.hsea.visible,this.mode=="follow"?this.aim():this.mode=="hero"&&this.aimHero(),this.hs2.visible=this.hg2.visible=this.mode=="hero";let o=this.cur.dist>165&&this.cv.clientWidth<600&&this.mode!="hero";o!=!!this._far&&(this._far=o,this._css||(this._css=document.createElement("style"),this._css.textContent=".sgfar #sg small{display:none}.sgfar #sg b{font-size:11.5px}.sgfar #sg>div{padding:3px 6px;min-width:0}",document.head.append(this._css)),document.body.classList.toggle("sgfar",o),document.querySelectorAll("#sg>div").forEach(h=>{h._w=h._h=0}));let l=this.cur,c=this.to,d=1-Math.exp(-t*(this.mode=="user"?16:this.mode=="follow"?5:3.6));for(let h in l)l[h]+=(c[h]-l[h])*d;let u=Math.cos(l.pitch)*l.dist;if(this.cam.position.set(l.x+Math.sin(l.yaw)*u,l.y+Math.sin(l.pitch)*l.dist,l.z+Math.cos(l.yaw)*u),this.cam.near=Math.max(.5,l.dist*.12),this.cam.far=l.dist+(Qt.look||this.mode=="hero"?170:75),this.cam.updateProjectionMatrix(),this.cam.lookAt(l.x,l.y,l.z),wu.value=l.yaw,this.onFrame&&(this.cam.updateMatrixWorld(),this.onFrame()),Qt.look){let h=Qt.look,f=this.mode=="hero",x=f?h.fog:h.fogp||h.fog;Pu.value=l.dist*x[0],Lu.value=l.dist*x[1],Du.value.set(x[2],x[3],this.D.wz),Ql.value.set(l.x,l.y,l.z),this.gm.uniforms.uR.value=Math.max(15,l.dist*.32),this.gm.uniforms.uK.value=un(1.25-(l.dist-150)/260,.45,1),f&&(Ql.value.x=999);let M=this.mode=="follow"&&this.follow?this.follow.pos:this.mode=="look"?this.to:null;this.GM.cut(M,this.mode=="look"?0:.75)}}info(){return this.r.info.render}};async function V0(i,t){return new jl(i,t).init()}return Yu(W0);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
