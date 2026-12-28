// thrown things: models, flight, explosion, flash star and smoke cloud. Everything is a function of the server time T.
import * as THREE from 'three';
import { flight, NADE, SMOKE, hash } from './map.js'; import { blocky, boxGeo, LIT } from './view.js';
const DK = 0x2b3038, SL = 0x46536a, OR = 0xe8662a, SN = 0xe6edf5, TL = 0x1f8f96, ST = 0x8c98a8, cl = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v, ss = (a, b, v) => { v = cl((v - a) / (b - a)); return v * v * (3 - 2 * v) };
const P3 = p => Array.isArray(p) ? p : [p.x, p.y, p.z];

// --- models: 1 unit = 1 cm, centred so that they stand on the ground when flight() has come to rest (r = .09) ---
const BOX = {
  // heavy stepped cube, orange corner studs, ember slit on four sides
  frag: [[[-5, -9, -5, 10, 13, 10, DK], [-6.4, -7, -4, 12.8, 9, 8, SL], [-4, -7, -6.4, 8, 9, 12.8, SL], ...[-1, 1].flatMap(a => [-1, 1].flatMap(b => [-8, .4].map(y => [a * 5.2 - 1.6, y, b * 5.2 - 1.6, 3.2, 3.2, 3.2, OR]))), [-2.6, 4, -2.6, 5.2, 2.2, 5.2, ST], [-1.6, 6.2, -1.6, 3.2, 2.8, 3.2, DK], [1.2, 6.8, -1.2, 5.4, 1.4, 2.4, OR], [5.6, -1, -1.2, 1.6, 8.6, 2.4, OR]],
    [[-6.6, -3.4, -2.2, 13.2, 1.8, 4.4, 0xff7a2a, 2.2], [-2.2, -3.4, -6.6, 4.4, 1.8, 13.2, 0xff7a2a, 2.2]]],
  // little lantern: two wide plates, four posts, bright core
  flash: [[[-5, -9, -5, 10, 2.2, 10, SN], [-4, -6.8, -4, 8, 1.2, 8, DK], [-4, 3, -4, 8, 1.2, 8, DK], [-5, 4.2, -5, 10, 2, 10, SN], ...[-1, 1].flatMap(a => [-1, 1].map(b => [a * 3.4 - .8, -5.6, b * 3.4 - .8, 1.6, 8.6, 1.6, SN])), [-1.8, 6.2, -1.8, 3.6, 1.4, 3.6, DK], [-3.4, 7.6, -1, 6.8, 1.4, 2, TL]],
    [[-2.1, -5.6, -2.1, 4.2, 8.6, 4.2, 0xa8f2ff, 1.7]]],
  // tall can with a collar, pale belt and an off-centre chimney
  smoke: [[[-3.6, -9, -4.6, 7.2, 13, 9.2, TL], [-4.6, -9, -3.6, 9.2, 13, 7.2, TL], [-4.9, -5.4, -3.9, 9.8, 4.6, 7.8, SN], [-3.9, -5.4, -4.9, 7.8, 4.6, 9.8, SN], [-5.2, 2.6, -4, 10.4, 1.8, 8, DK], [-4, 2.6, -5.2, 8, 1.8, 10.4, DK], [-3, 4.4, -3, 6, 1.6, 6, ST], [-2.6, 6, -2.6, 3.2, 3, 3.2, DK], [1.2, 6, -.9, 1.8, 1.8, 1.8, OR], [-1.4, -4.4, -5.1, 2.8, 2.6, 10.2, ST]],
    [[-2.1, 8.6, -2.1, 2.2, .6, 2.2, 0xd8f4ff, 1.3]]]
};
const GEO = {}; let solid, lit;
const mats = () => { if (solid) return; solid = blocky(true, { roughness: .6, userData: { cell: .02 } }); solid.customProgramCacheKey = () => 'nade'; lit = new THREE.MeshBasicMaterial({ vertexColors: true }) };
export function nadeModel(type) { mats(); const g = GEO[type] ||= BOX[type].map(l => boxGeo(l, .01)), o = new THREE.Group(), a = new THREE.Mesh(g[0], solid); a.castShadow = true; o.add(a, new THREE.Mesh(g[1], lit)); return o }

// --- one cheap cube shader: the sun and sky of the map worked out per face, so clouds need no real lights or shadows.
// cloud: cubes away from the sun, near the middle and low down get darker; blast: colours above 1.2 glow and stay unshaded
const cubeMat = cloud => {
  const m = new THREE.MeshBasicMaterial(); m.customProgramCacheKey = () => 'cube' + cloud; m.onBeforeCompile = s => {
    Object.assign(s.uniforms, LIT); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform vec3 uL,uSun,uLo,uHi;varying vec3 vS;varying vec3 vQ;varying vec3 vF;').replace('#include <begin_vertex>', `#include <begin_vertex>
vec3 wn=normalize(mat3(instanceMatrix)*normal),wp=(instanceMatrix*vec4(position,1.)).xyz,L=uL;float su=max(dot(wn,L),0.),oc=1.;
${cloud ? `float d=length(wp);vec3 rn=wp/max(d,.01);su=max(0.,dot(normalize(wn+rn*1.3),L))*1.12;wn.y=mix(wn.y,rn.y,.4);oc=mix(.4,1.04,smoothstep(2.9,4.3,d))*mix(.6,1.,smoothstep(-1.2,2.6,wp.y));` : ''}
vS=(uSun*su*.98+mix(uLo,uHi,wn.y*.5+.5)*.8)*oc;${cloud ? '' : 'vS=mix(vS,vec3(.78+.22*wn.y+.14*abs(wn.x)),smoothstep(.9,1.3,max(instanceColor.r,instanceColor.b)));'}
vQ=(position+.5)*5.;vF=abs(normal);`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vS;varying vec3 vQ;varying vec3 vF;').replace('#include <color_fragment>', `#include <color_fragment>
{vec3 f=fract(vQ),e=min(f,1.-f)+vF*9.;float w=max(max(fwidth(vQ.x),fwidth(vQ.y)),fwidth(vQ.z)),k=1.-smoothstep(.25,.8,w);vec3 c=floor(vQ-(vF*.01));float n=fract(sin(dot(c,vec3(12.99,78.23,37.72)))*437.5);diffuseColor.rgb*=vS*(1.+(n-.5)*.07*k)*(1.-${cloud ? '.03' : '.06'}*k*(1.-smoothstep(0.,.05+w,min(e.x,min(e.y,e.z)))));}`)
  }; return m
};
let cube, cloudM, blastM; const share = () => { mats(); cube ||= new THREE.BoxGeometry(1, 1, 1); cloudM ||= cubeMat(1); blastM ||= cubeMat(0) };
const inst = (mat, n) => { const m = new THREE.InstancedMesh(cube, mat, n); m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); m.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(n * 3), 3); m.castShadow = m.receiveShadow = false; return m };

// --- smoke: three shells of cubes (fixed layout from the event, so everyone sees the same cloud) ---
const GROW = .7, FADE = 1.2, MAXC = 220, SHELL = [[3.4, 150, 1.0, .05], [2.3, 56, 1.04, -.08], [1.0, 12, 1.04, .1]], GA = Math.PI * (3 - Math.sqrt(5));
function layout(seed, floor) { // floor = ground height seen from the cloud centre; a little denser low down, where people stand
  const C = []; SHELL.forEach(([r, n, s, w], j) => { const lo = Math.max(-r, floor + .38), pw = lo > -r ? 1.32 : 1; for (let i = 0; i < n; i++) {
    const h = k => hash(seed + i, j * 31 + k, 11), y = lo + (r - lo) * ((i + .5) / n) ** pw, q = Math.sqrt(Math.max(0, r * r - y * y)), a = i * GA + seed, l = j ? 1 : 1 + .085 * Math.sin(a * 3 + y * 1.3) * Math.cos(y * 1.9 + a) + (h(3) - .5) * .07; // soft lumps on the outer shell
    C.push({ x: Math.cos(a) * q * l, z: Math.sin(a) * q * l, iq: 1 / Math.max(q, .3), y: Math.max(lo, y * l), w, s: cl(s + (h(1) - .5) * .24 + (lo > -r && y < lo + .45 ? .1 : 0), .74, 1.12), f: h(2) * 6.28, g: h(3) * 6.28, d: h(6), c: .8 + h(7) * .2, b: h(8) }) } }); return C
}
function cloud(m, C, tau, floor) {
  const A = m.instanceMatrix.array, k = cl(1 - (SMOKE.life - tau) / FADE), pull = 1 - .2 * k * k; let o = 0, w = 0, cw = 1, sw = 0;
  for (const c of C) {
    if (c.w !== w) { w = c.w; cw = Math.cos(w * tau); sw = Math.sin(w * tau) } // each shell drifts round its own way
    const s = c.s * (1 + .05 * Math.sin(tau * 1.1 + c.f)) * (k ? 1 - ss(c.d * .45, .55 + c.d * .45, k) : 1), q = (1 + .1 * Math.sin(tau * .8 + c.g) * c.iq) * pull;
    A[o] = A[o + 5] = A[o + 10] = s;
    A[o + 12] = (c.x * cw - c.z * sw) * q; A[o + 13] = Math.max(floor + s / 2, c.y * pull + .09 * Math.sin(tau * .7 + c.f)); A[o + 14] = (c.x * sw + c.z * cw) * q; A[o + 15] = 1; o += 16
  }
  m.count = C.length; m.instanceMatrix.needsUpdate = true
}
const swell = tau => { const u = 1 - cl(tau / GROW); return 1 - .92 * u * u * u };

// --- explosion and flash star: fixed tables, turned by the event's seed ---
const BL = .7, FL = .25, FIRE = [], SHARD = [], SNOW = [], STAR = [];
for (let i = 0; i < 46; i++) { const y = -.15 + 1.15 * (i + .5) / 46, q = Math.sqrt(Math.max(0, 1 - y * y)), a = i * GA, r = .45 + 1.65 * Math.sqrt(hash(i, 1, 21)); FIRE.push([Math.cos(a) * q * r, y * r, Math.sin(a) * q * r, .42 + .5 * hash(i, 2, 21) * (1.25 - r * .3), hash(i, 3, 21), r / 2.1]) }
for (let i = 0; i < 26; i++) { const y = .05 + .85 * hash(i, 1, 22), q = Math.sqrt(1 - y * y), a = i * GA + 1, r = 2.2 + .9 * hash(i, 2, 22); SHARD.push([Math.cos(a) * q * r, y * r, Math.sin(a) * q * r, .1 + .13 * hash(i, 3, 22), i % 3]) }
for (let i = 0; i < 52; i++) { const a = i * GA, v = 2.6 + 4.6 * hash(i, 1, 23); SNOW.push([Math.cos(a) * v, 2.4 + 5 * hash(i, 2, 23), Math.sin(a) * v, .15 + .27 * hash(i, 3, 23), hash(i, 4, 23)]) }
STAR.push([0, 0, 0, .42, 0]); for (let x = -1; x < 2; x++) for (let y = -1; y < 2; y++) for (let z = -1; z < 2; z++) { const n = Math.abs(x) + Math.abs(y) + Math.abs(z); if (n === 1) for (let k = 1; k < 5; k++) STAR.push([x * k * .24, y * k * .24, z * k * .24, .27 - k * .05, k / 4]); if (n === 3) for (let k = 1; k < 3; k++) STAR.push([x * k * .17, y * k * .17, z * k * .17, .17 - k * .04, k / 2]) }
const PER = FIRE.length + SHARD.length + SNOW.length, CAP = PER * 6, RAMP = [[0, 3, 2.3, 1.1], [.14, 2.3, 1.35, .3], [.3, 1.75, .6, .06], [.46, 1.3, .27, .03], [.6, .7, .12, .03], [.72, .16, .15, .17], [1, .11, .13, .18]];

export class Nades {
  constructor(V, on = {}) {
    this.V = V; this.on = on; this.ev = []; this.T = -Infinity; this.top = -Infinity; this.pool = { frag: [], flash: [], smoke: [] }; share(); this.root = new THREE.Group(); this.root.name = 'nades'; this.lamp = null; this.n = 0; this.hidden = true;
    this.bl = inst(blastM, CAP); this.bl.frustumCulled = false; this.bl.count = 0; this.bl.visible = false; this.root.add(this.bl); this.warm()
  }
  warm() { // build the shaders now, not at the first throw
    const { r, s, c, cp } = this.V; if (!r?.compile || !cp) return; const g = new THREE.Group(), m = inst(cloudM, 1), b = inst(blastM, 1); g.add(m, b, nadeModel('frag')); const old = r.getRenderTarget(); r.setRenderTarget(cp.renderTarget1); r.compile(g, c, s); r.setRenderTarget(old); m.dispose(); b.dispose()
  }
  add(ev) { // ev.id may be the thrower, so an event is known by id + type + time
    if (!NADE[ev.type] || this.ev.some(e => e.id === ev.id && e.t === ev.t && e.type === ev.type)) return; const p = flight(ev.type, ev.o, ev.d, ev.c), at = p[p.length - 1], cum = [0], hop = [];
    for (let i = 1; i < p.length; i++) { cum.push(cum[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1], p[i][2] - p[i - 1][2])); if (i > 1) for (let a = 0; a < 3; a++) { const u = (p[i - 1][a] - p[i - 2][a]) * 60, v = (p[i][a] - p[i - 1][a]) * 60; if (Math.abs(u) > 1.6 && Math.abs(v - u) > 1.4) { if (!(hop.length && i - hop[hop.length - 1] < 4)) hop.push(i); break } } }
    const seed = Math.abs(Math.round(ev.t + ev.o[0] * 100 + ev.o[2] * 1000)) % 9973; this.ev.push({ id: ev.id, type: ev.type, t: ev.t, te: ev.t + NADE[ev.type].fuse * 1000 - (ev.c || 0), p, at, cum, hop, seed, yaw: Math.atan2(ev.d[0], ev.d[2]), arm: 0, hi: -1, m: null, sm: null, C: null })
  }
  at(e, T, out) { const p = e.p, u = cl((T - e.t) * .06, 0, p.length - 1), i = Math.min(p.length - 2, u | 0), f = u - i, a = p[i], b = p[i + 1]; out.set(a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f); e.roll = e.cum[i] + (e.cum[i + 1] - e.cum[i]) * f; return out }
  update(T, cam, dt, quiet = false) { // quiet: draw, but no callbacks, light or bounce puffs
    this.T = T; this.hidden = false; if (T > this.top) this.top = T; this.n = 0; let lamp = null;
    if (this.ev.some(e => e.t < this.top - 20000)) this.ev = this.ev.filter(e => e.t >= this.top - 20000 || this.free(e));
    for (const e of this.ev) {
      const live = T >= e.t && T < e.te, tau = (T - e.te) / 1000;
      if (live) { const m = e.m ||= this.take(e.type); this.at(e, T, m.position); m.rotation.set((e.roll - e.cum[e.cum.length - 1]) * 1.1, e.yaw, 0, 'YXZ') } else if (e.m) this.give(e);
      // bounces: only those passed since the last frame
      if (e.hi < 0) { e.hi = 0; while (e.hi < e.hop.length && e.t + e.hop[e.hi] / .06 <= T) e.hi++ } else while (e.hi < e.hop.length) { const tb = e.t + e.hop[e.hi] / .06; if (tb > T) break; const q = e.p[e.hop[e.hi++]]; if (T - tb < 250 && !quiet) { this.V.burst?.(q[0], Math.max(.05, q[1] - .08), q[2], SN, 4, 1.5); this.on.bounce?.(e.type, { x: q[0], y: q[1], z: q[2] }) } }
      // going off: arm 0 = not seen before the moment, 1 = seen in the air, 2 = fired, 3 = passed without effects
      if (tau < 0) { if (e.arm === 0) e.arm = 1 } else if (e.arm < 2) { e.arm = e.arm === 1 && T - e.te < 250 && !quiet ? 2 : 3; if (e.arm === 2) this.on.bang?.(e.type, { x: e.at[0], y: e.at[1], z: e.at[2] }) }
      if (e.type === 'smoke') { if (tau >= 0 && tau < SMOKE.life) this.smoke(e, tau); else if (e.sm) this.drop(e) }
      else if (tau >= 0 && tau < (e.type === 'frag' ? BL : FL)) { e.type === 'frag' ? this.boom(e, tau) : this.star(e, tau); if (e.arm === 2 && !quiet && tau < .2 && (!lamp || tau < lamp.tau)) lamp = { e, tau } }
    }
    const b = this.bl; b.count = this.n; b.visible = this.n > 0; if (this.n) for (const a of [b.instanceMatrix, b.instanceColor]) { a.clearUpdateRanges(); a.addUpdateRange(0, this.n * a.itemSize); a.needsUpdate = true }
    this.light(lamp); if (this.ev.length) { this.root.visible = true; if (!this.root.parent) this.V.s.add(this.root) } else this.root.removeFromParent()
  }
  smoke(e, tau) {
    const g = swell(tau), floor = -(Math.max(0, e.at[1]) + 1); let m = e.sm;
    if (!m) { e.C ||= layout(e.seed, floor); m = e.sm = inst(cloudM, MAXC); m.boundingSphere = new THREE.Sphere(new THREE.Vector3(), SMOKE.r + .6); e.C.forEach((c, i) => m.instanceColor.array.set([.86 * c.c, .93 * c.c, .97 * c.c * (1 + c.b * .05)], i * 3)); this.root.add(m) }
    cloud(m, e.C, tau, floor); m.position.set(e.at[0], e.at[1] + g, e.at[2]); m.scale.setScalar(g)
  }
  put(e, x, y, z, s, spin, r, g, b) { if (this.n >= CAP || s < .01) return; const A = this.bl.instanceMatrix.array, K = this.bl.instanceColor.array, o = this.n * 16, k = this.n++ * 3, c = Math.cos(spin) * s, d = Math.sin(spin) * s, ca = Math.cos(e.seed), sa = Math.sin(e.seed); A.fill(0, o, o + 16); A[o] = c; A[o + 2] = -d; A[o + 5] = s; A[o + 8] = d; A[o + 10] = c; A[o + 12] = e.at[0] + x * ca - z * sa; A[o + 13] = Math.max(s / 2, e.at[1] + y); A[o + 14] = e.at[2] + x * sa + z * ca; A[o + 15] = 1; K[k] = r; K[k + 1] = g; K[k + 2] = b }
  boom(e, tau) {
    const go = 1 - Math.exp(-13 * tau);
    for (const f of FIRE) { const h = cl(tau / BL * 1.05 + f[5] * .1 + f[4] * .3 - .14), s = f[3] * ss(-.03, .07, tau) * (1 - ss(.3 + f[4] * .15, .62 + f[4] * .08, tau)); let i = 1; while (i < RAMP.length - 1 && RAMP[i][0] < h) i++; const a = RAMP[i - 1], b = RAMP[i], u = cl((h - a[0]) / (b[0] - a[0])); this.put(e, f[0] * go, f[1] * go + .25 + tau * .9, f[2] * go, s, f[4] * 6 + tau * 2, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u, a[3] + (b[3] - a[3]) * u) }
    const g2 = 1 - Math.exp(-8 * tau); for (const f of SHARD) { const s = f[3] * (1 - ss(.35, .68, tau)), hot = f[4] ? 1 - tau : 0; this.put(e, f[0] * g2, f[1] * g2 + .2 - 3 * tau * tau, f[2] * g2, s, f[0] * 9 + tau * 14, f[4] ? 1.9 * hot : .1, f[4] ? .62 * hot : .12, f[4] ? .06 * hot : .16) }
    for (const f of SNOW) { const s = f[3] * ss(-.02, .06, tau) * (1 - ss(.46, .7, tau)), d = (1 - Math.exp(-2.4 * tau)) / 2.4, w = .84 + f[4] * .12; this.put(e, f[0] * d, f[1] * tau - 7.5 * tau * tau, f[2] * d, s, f[4] * 6 + tau * 5, w * .95, w * .98, w) }
  }
  star(e, tau) { const u = tau / FL, r = .7 + .9 * (1 - (1 - u) ** 3), k = 1 - ss(.3, 1, u), w = 2.6 * k + 1.2; for (const f of STAR) this.put(e, f[0] * r, f[1] * r + .1, f[2] * r, f[3] * (1 - ss(.35 + (1 - f[4]) * .3, 1, u)) * 1.4, 0, w * (1 - f[4] * .4), w, w * 1.05) }
  light(l) { // borrow the muzzle light of the View: a light of our own would cost every pixel all the time
    const F = this.V.flash; if (!F) return; if (l) { this.lamp ||= { c: F.color.getHex(), d: F.distance }; const f = l.e.type === 'frag', k = 1 - l.tau / .2; F.color.setHex(f ? 0xff9a48 : 0xdff6ff); F.distance = f ? 13 : 11; F.position.set(l.e.at[0], l.e.at[1] + .9, l.e.at[2]); F.intensity = (f ? 55 : 45) * k * k } else if (this.lamp) { F.color.setHex(this.lamp.c); F.distance = this.lamp.d; F.intensity = 0; this.lamp = null }
  }
  take(type) { const m = this.pool[type].pop() || nadeModel(type); this.root.add(m); return m }
  give(e) { this.root.remove(e.m); this.pool[e.type].push(e.m); e.m = null }
  drop(e) { this.root.remove(e.sm); e.sm.dispose(); e.sm = null }
  free(e) { if (e.m) this.give(e); if (e.sm) this.drop(e); return false }
  fog(pos) { if (this.hidden) return 0; const [x, y, z] = P3(pos); let v = 0; for (const e of this.ev) { const tau = (this.T - e.te) / 1000; if (e.type !== 'smoke' || tau < 0 || tau >= SMOKE.life) continue; const g = swell(tau), d = Math.hypot(x - e.at[0], y - e.at[1] - g, z - e.at[2]); v = Math.max(v, cl(SMOKE.r * g - d) * (1 - ss(.35, 1, 1 - (SMOKE.life - tau) / FADE))) } return v }
  danger(pos) { if (this.hidden) return null; const [x, y, z] = P3(pos), q = new THREE.Vector3(); let b = null; for (const e of this.ev) { if (e.type !== 'frag' || this.T < e.t || this.T >= e.te) continue; this.at(e, this.T, q); const dist = Math.hypot(q.x - x, q.y - y, q.z - z); if (dist <= 8 && (!b || dist < b.dist)) b = { pos: q.clone(), dist } } return b }
  rewind() { for (const e of this.ev) { e.arm = 0; e.hi = -1 } this.hidden = true; this.root.visible = false; this.light(null) }
  clear() { for (const e of this.ev) this.free(e); this.ev = []; this.T = this.top = -Infinity; this.n = 0; this.bl.count = 0; this.bl.visible = false; this.light(null); this.root.removeFromParent() }
}
