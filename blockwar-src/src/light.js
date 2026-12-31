// The light of the "small real" test: haze that glows towards the sun, a pale edge on people against the light, bounced light and rough surfaces.
// All of it hangs on five numbers (LXU), so the settings can turn each part down to nothing = the picture as it was before 2026-12-31.
import * as THREE from 'three'; import DET from './maps/wall_detail.webp';
// for 港2 (port2.js, real.js): on = weed, puddles, swaying flags; t = seconds
export const R2 = { on: { value: 0 }, t: { value: 0 } };
export const LXU = { uGi: { value: 1 }, uRo: { value: 1 }, uRim: { value: 1 }, uHz: { value: 1 }, uSd: { value: new THREE.Vector3(0, 1, 0) }, uSc: { value: new THREE.Color() }, uDt: { value: new THREE.TextureLoader().load(DET) } }; { const t = LXU.uDt.value; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.NoColorSpace; t.anisotropy = 4 }
// only these maps have it so far (the owner chose them on 12-31); every other map stays as it was
const ON = ['relay', 'portC', 'port2'], WANT = { uGi: 1, uRo: 1, uRim: 1, uHz: 1 }; let on = 0; const put = () => { for (const k in WANT) LXU[k].value = on * WANT[k] };
export const lxSet = o => { Object.assign(WANT, o); put() };
export const lx = s => Object.assign(s.uniforms, LXU);
const K = THREE.ShaderChunk;
K.fog_pars_vertex = '#ifdef USE_FOG\nvarying float vFogDepth; varying vec3 vFogV;\n#endif\n'; K.fog_vertex = '#ifdef USE_FOG\nvFogDepth = -mvPosition.z; vFogV = (vec4(mvPosition.xyz, 0.) * viewMatrix).xyz;\n#endif\n';
K.fog_pars_fragment = K.fog_pars_fragment.replace('varying float vFogDepth;', 'varying float vFogDepth; varying vec3 vFogV;\n#ifndef LXF\n#define LXF\nuniform float uHz; uniform vec3 uSd, uSc;\n#endif\n');
K.fog_fragment = K.fog_fragment.replace('gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );', `{ float l = length(vFogV), s = max(dot(vFogV / max(l, .001), uSd) * .5 + .5, 0.), g = pow(s, 7.), a = 1. - exp(-max(l - 5., 0.) * (.0013 + .0045 * g) * uHz); vec3 h = mix(fogColor, fogColor * .55 + uSc * .66, .8 * g * min(uHz, 1.)); gl_FragColor.rgb = mix(mix(gl_FragColor.rgb, h, a), mix(fogColor, h, min(uHz, 1.)), fogFactor); }`);
// materials without their own code get the numbers too
THREE.Material.prototype.onBeforeCompile = function (s) { lx(s) };
export const LX = `
#ifndef LXF
#define LXF
uniform float uHz; uniform vec3 uSd, uSc;
#endif
uniform float uGi, uRo, uRim;
uniform sampler2D uDt; float lh(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float gUp=0.;
// dents and stains of a cast wall (one picture: red, green = slope, blue = tone), grains of snow that flash. The blocks keep their shape
vec3 lxRough(vec3 n,vec3 p,vec3 g,float z,inout vec3 c,inout float ro){
 vec3 a=abs(g),U=a.x>.5?vec3(0,0,1):vec3(1,0,0),V=a.y>.5?vec3(0,0,1):vec3(0,1,0); vec2 q=vec2(dot(p,U),dot(p,V)); float lum=dot(c,vec3(.3,.59,.11)),snow=smoothstep(.62,.80,lum)*step(.5,g.y);
 vec3 f=texture2D(uDt,q*.36+vec2(dot(g,p)*.37)).rgb,h=texture2D(uDt,q.yx*.071+.3).rgb; float t=(f.b-.5)*(1.-.8*snow)*1.1+(h.b-.5)*mix(1.25,.18,snow);
 c*=1.+uRo*t; vec2 s=((f.rg-.5)*mix(1.5,.75,snow)+(h.rg-.5)*.5)*uRo; vec3 e=-(U*s.x+V*s.y); gUp=dot(e,vec3(.15,1.,.35)); ro=mix(ro,clamp(.80+t*.5,.45,1.),uRo*(1.-snow));
 if(snow>.3){ vec3 k=floor(p*70.),v=normalize(cameraPosition-p),w=normalize(vec3(lh(k+11.),lh(k+23.),lh(k+37.))-.5); c+=snow*uRo*step(.93,lh(k+3.))*smoothstep(.93,.99,abs(dot(normalize(v+uSd),w)))*4.*(1.-smoothstep(3.,12.,abs(z))); }
 return normalize(n+mat3(viewMatrix)*e);}
vec3 lxRim(vec3 n,vec3 v,vec3 c){ vec3 s=(viewMatrix*vec4(uSd,0.)).xyz; float b=pow(max(dot(-v,s),0.),2.),f=pow(1.-max(dot(n,v),0.),2.5); return uSc*(c*.6+.12)*b*f*uRim*1.6; }
`;
// sun disc and its glow for maps that have none; drawn at the far end so walls hide it
let sun; export function lxSun(V, k, id) { on = ON.includes(id) ? 1 : 0; put(); if (sun) sun.visible = !!on;
  const su = { color: 0xffe0b4, k: 3.3, dir: [-.74, .52, -.36], ...k.sun }, f = new THREE.Color(k.fog?.color ?? 0xa9c0e0), l = f.r * .3 + f.g * .59 + f.b * .11, day = Math.min(1, l / .35); LXU.uSd.value.set(...su.dir).normalize(); LXU.uSc.value.set(su.color).multiplyScalar(su.k / 3.3 * .95 * day);
  if (k.mesh || !on) return; if (!sun) { sun = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ uniforms: LXU, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, vertexShader: 'varying vec2 q; uniform vec3 uSd; void main(){ q = position.xy; vec4 c = projectionMatrix * vec4((viewMatrix * vec4(uSd, 0.)).xyz + vec3(position.xy * .62, 0.), 1.); c.z = c.w * .99999; gl_Position = c; }', fragmentShader: 'varying vec2 q; uniform vec3 uSc; uniform float uHz; void main(){ float r = length(q) * .62; float a = exp(-r * 9.) * .55 + exp(-r * 42.) * 1.1 + smoothstep(.030, .024, r) * 2.6; a *= smoothstep(.62, .4, r) * min(uHz, 1.); gl_FragColor = vec4(uSc * a, 1.); }' })); sun.geometry.userData.keep = sun.material.userData.keep = true; sun.frustumCulled = false; sun.renderOrder = 4 }
  V.wg.add(sun) }
