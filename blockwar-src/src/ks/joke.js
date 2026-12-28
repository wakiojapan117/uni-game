import * as THREE from 'three'; import { ST } from './list.js'; import { model } from './view.js'; import { rayMap } from '../map.js'; import { soldier, boxGeo, blocky } from '../view.js'; import { paint } from '../skins.js'; import { dance } from './dance.js'; import { BGM6 } from './dance6_bgm.js';
const U = .06, RAD = Math.PI / 180, V = 38, FALL = 5, STAR = 5, SHOWN = 3000, DK = 0x262c35, OR = 0xe8662a, sin = Math.sin, cos = Math.cos, clamp = (v, a, b) => Math.min(b, Math.max(a, v)), lerp = (a, b, u) => a + (b - a) * u, ez = u => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u) }, back = u => { u = clamp(u, 0, 1) - 1; return 1 + u * u * (2.7 * u + 1.7) };
const NAME = [, 'ブレイクダンスさせられている！', '写真みたいに固められている！', 'マッチョポーズさせられている！', 'ロボットダンスさせられている！', '本日の主役！みんなが見ている！', 'ノリノリで踊らされている！'], SHORT = [, 'ブレイクダンス', '写真', 'マッチョポーズ', 'ロボットダンス', '本日の主役', 'ノリノリダンス'];

// ---------- the dancer's own limbs: the soldier's arms are one piece with the gun, so they are hidden and two free arms and two legs with knees take their place ----------
const GEO = {}, MAT = () => MAT.m ||= blocky(true, { userData: { cell: U } });
function limbs(skin, team) {
  return GEO[skin + ',' + team] ||= (() => {
    const col = (p, x, y) => String(paint(skin, p, 'f', x, y, team)).replace('*', ''), bar = (p, x, w, d, y1, y0, top) => { const l = []; for (let y = y1; y > y0 + .01; y--) { const h = Math.min(1, y - y0), c = col(p, x, top + y - .5), q = l[l.length - 1]; if (q && q[6] === c) { q[1] -= h; q[4] += h } else l.push([-w / 2, y - h, -d / 2, w, h, d, c]) } return l };
    return { aU: boxGeo(bar('arm', 6.5, 3.6, 4, 2, -5.4, 19), U), aL: boxGeo([...bar('arm', 6.5, 3, 3.2, .6, -4.6, 13.5), [-1.7, -7.4, -1.8, 3.4, 2.8, 3.6, DK]], U), lU: boxGeo(bar('leg', 2.4, 4, 4, .6, -5.2, 11), U), lL: boxGeo([...bar('leg', 2.4, 3.8, 3.8, .4, -2.6, 5.5), [-2, -5.5, -3, 4, 3, 6, DK]], U) }
  })()
}
function rig(D) { // built once for each body, then only shown and hidden
  if (D.kj) return D.kj; const root = D.body.parent, { skin = 0, team = 0 } = root.userData.kjLook || {}, g = limbs(skin, team), L = (a, b, len, x, y, to) => { const s = new THREE.Group(), e = new THREE.Group(), u = new THREE.Mesh(a, MAT()), f = new THREE.Mesh(b, MAT()); u.castShadow = f.castShadow = u.receiveShadow = f.receiveShadow = true; e.position.y = -len * U; e.add(f); s.add(u, e); s.position.set(x * U, y * U, 0); s.rotation.order = 'ZXY'; to.add(s); return { s, e, u, f } };
  const r = D.kj = { on: false, kind: 0, t: 0, p: new Float64Array(28), aL: L(g.aU, g.aL, 5.4, -7.4, 19, D.up), aR: L(g.aU, g.aL, 5.4, 7.4, 19, D.up), lL: L(g.lU, g.lL, 5.5, -2.4, 11, D.body), lR: L(g.lU, g.lL, 5.5, 2.4, 11, D.body), frame: null, old: new Map() };
  for (const k of ['aL', 'aR', 'lL', 'lR']) r[k].s.visible = false; return r
}

// ---------- poses. One pose = 28 numbers in degrees: 0-3 body turn, tilt (- = forward), lean, roll about its own long axis; 4 hop (m), 5-7 chest tilt turn lean; 8-10 head; 11-14 left arm: forward, out, twist, elbow; 15-18 right arm; 19-22 left leg: forward, out, twist, knee; 23-26 right leg; 27 muscles 0..1
const mk = o => { const p = new Float64Array(28); for (const [k, i] of [['b', 0], ['h', 4], ['c', 5], ['n', 8], ['al', 11], ['ar', 15], ['ll', 19], ['lr', 23], ['m', 27]]) if (o[k] !== undefined) [].concat(o[k]).forEach((v, j) => p[i + j] = v); return p };
const T = new Float64Array(28), put = p => T.set(p), mix = (a, b, u) => { for (let i = 0; i < 28; i++) T[i] = lerp(a[i], b[i], u) };
const STAND = mk({ al: [0, 10, 0, 12], ar: [0, 10, 0, 12] });
const SQUAT = mk({ b: [20, -20], n: [25, 0, 0], al: [35, 10, 0, 10], ar: [-20, 45, 0, 20], ll: [95, 25, 0, 120], lr: [95, 25, 0, 120] });
const FREEZE = mk({ b: [-42, 172, 30], n: [10, 0, -12], al: [0, 52, 90, 100], ar: [0, 152, 0, 2], ll: [0, 78, 90, 100], lr: [0, 34, 0, 3] });
function breaker(t) { // down on the hands with sweeping legs, windmill on the shoulders, spin on the head, freeze on one hand
  if (t < .35) return mix(STAND, SQUAT, ez(t / .35)); 
  if (t < 1.35) { const u = t - .35, a = u * 640; put(SQUAT); T[0] = 20 - a; T[1] = 52; T[2] = 0; T[8] = -35; for (const [i, s] of [[11, 1], [15, 1]]) { T[i] = -72; T[i + 1] = 24 * s; T[i + 2] = 0; T[i + 3] = 6 } const k = sin(u * 14); T[19] = 62 + 38 * k; T[23] = 62 - 38 * k; T[20] = T[24] = 26; T[22] = 45 - 45 * k; T[26] = 45 + 45 * k; return }
  if (t < 2.9) { const u = t - 1.35; put(STAND); T[0] = -u * 560; T[1] = 126; T[3] = -u * 560; T[8] = 38; T[11] = T[15] = 30; T[12] = T[16] = 12; T[13] = T[17] = 50; T[14] = T[18] = 125; T[19] = 8; T[23] = -8; T[20] = T[24] = 66; T[22] = T[26] = 4; return }
  if (t < 3.8) { const u = t - 2.9; put(STAND); T[0] = -u * 900; T[1] = 180; T[11] = T[15] = 0; T[12] = T[16] = 100; T[13] = T[17] = 90; T[14] = T[18] = 75; const o = 30 + 50 * ez(u * 2.5); T[20] = T[24] = o; T[22] = T[26] = 55 - 45 * ez(u * 2 - .6); return }
  put(FREEZE); T[2] += 2.5 * sin(t * 21) * Math.exp(-(t - 3.8) * 1.5); T[22] += 4 * sin(t * 9)
}
const PHOTO = mk({ b: [0, -13], n: [14, 28, 8], c: [0, 14, 0], al: [70, 12, 0, 100], ar: [-62, 14, 0, 85], ll: [-38, 0, 0, 62], lr: [74, 0, 0, 78] });
function photo(t) { put(PHOTO); T[2] = 1.1 * sin(t * 61); T[5] = .9 * sin(t * 53); T[10] += 1.6 * sin(t * 71); T[4] = .22 }
const FLEX = [
  mk({ c: [6, 0, 0], n: [0, 0, 0], al: [0, 92, -90, 122], ar: [0, 92, -90, 122], ll: [0, 14, 0, 0], lr: [0, 14, 0, 0] }), // front double biceps
  mk({ b: [78], c: [10, 0, 0], n: [0, -72, 0], al: [6, 8, 8, 100], ar: [6, 8, 8, 100], ll: [2, 2, 0, 4], lr: [32, 2, 0, 66] }), // side chest
  mk({ b: [180], c: [8, 0, 0], n: [4, 0, 0], al: [0, 100, -90, 128], ar: [0, 100, -90, 128], ll: [-22, 14, 0, 30], lr: [0, 12, 0, 0] }), // back
  mk({ b: [0, -14], c: [-22, 0, 0], n: [30, 0, 0], al: [28, 52, 62, 98], ar: [28, 52, 62, 98], ll: [22, 16, 0, 22], lr: [-14, 14, 0, 12] })]; // crab
function flex(t) { const i = Math.floor(t / 1.2), u = t / 1.2 - i, a = i ? FLEX[(i - 1) % 4] : STAND, b = FLEX[i % 4]; mix(a, b, back(u / .3)); if (i % 4 === 3) T[0] = lerp(180, 360, ez(u / .3)); T[27] = clamp((i ? lerp(.45, 1, back((u - .12) / .3)) : back((u - .15) / .4)) + (u > .45 ? .13 * Math.max(0, sin((u - .45) * 22)) : 0), 0, 1.25); T[4] = u < .3 ? .06 * sin(u / .3 * Math.PI) : 0; T[7] = u > .45 ? .9 * sin(t * 60) : 0 }
const RA = [[0, 90, -90, 90], [0, 90, 90, 90], [0, 0, 0, 90], [90, 0, 0, 90], [90, 0, 0, 0]], ROBO = [ // arm shapes at right angles: up, down, forearm ahead, forearm up in front, straight ahead
  mk({ c: [0, 0, 0], n: [0, 45, 0], al: RA[0], ar: RA[1] }), mk({ c: [0, 0, 0], n: [0, -45, 0], al: RA[1], ar: RA[0] }), mk({ c: [0, 40, 0], n: [0, -40, 0], al: RA[2], ar: RA[3], lr: [45, 0, 0, 60] }), mk({ c: [0, -40, 0], n: [0, 40, 0], al: RA[3], ar: RA[2], ll: [45, 0, 0, 60] }),
  mk({ c: [-62, 0, 0], n: [0, 0, 0], al: RA[1], ar: RA[1] }), mk({ c: [-62, 45, 0], n: [30, 0, 0], al: RA[1], ar: RA[1] }), mk({ b: [45], n: [0, -45, 0], al: RA[0], ar: RA[0], ll: [0, 0, 0, 0] }), mk({ b: [-45], n: [0, 45, 0], al: RA[1], ar: RA[4], ll: [45, 0, 0, 60] })];
function robo(t) { const S = .31, i = Math.floor(t / S), u = (t - i * S) / S; mix(i ? ROBO[(i - 1) % 8] : STAND, ROBO[i % 8], clamp(u / .3, 0, 1)); const j = u > .3 && u < .6 ? sin((u - .3) * 62) * 3.5 * (1 - (u - .3) / .3) : 0; T[14] += j; T[18] += j; T[6] += j * .6 }
const HUSH = mk({ b: [0, 0], c: [-26, 0, 0], n: [-28, 0, 0], al: [30, 8, 55, 95], ar: [30, 8, 55, 95], ll: [0, 6, 0, 0], lr: [0, 6, 0, 0] }), TADA = mk({ c: [14, 0, 0], n: [16, 0, 0], al: [0, 148, 0, 4], ar: [0, 148, 0, 4], ll: [0, 22, 0, 0], lr: [0, 22, 0, 0] }), LUN = [mk({ c: [0, 0, 16], n: [0, 0, -10], al: [10, 60, 90, 95], ar: [0, 138, 0, 0], ll: [20, 34, 0, 44], lr: [0, 34, 0, 0] })]; { const a = LUN[0], b = a.slice(); for (const [i, j] of [[11, 15], [19, 23]]) for (let k = 0; k < 4; k++) { b[i + k] = a[j + k]; b[j + k] = a[i + k] } b[7] *= -1; b[10] *= -1; LUN.push(b) }
const KNEEL = mk({ b: [0, 6], c: [16, 0, 0], n: [14, 0, 0], al: [20, 105, 0, 10], ar: [20, 105, 0, 10], ll: [88, 22, 0, 90], lr: [-8, 10, 0, 92] });
function star(t) { // hush during the drum roll, jump, lunges, whirl, kneel; when the broadcast is over: windmill, head spin, freeze
  if (t < .9) return put(HUSH); if (t < 1.25) { mix(HUSH, TADA, back((t - .9) / .16)); T[4] = .5 * Math.max(0, sin((t - .9) / .35 * Math.PI)); return }
  if (t < 2.05) { const i = Math.floor((t - 1.25) / .2), u = (t - 1.25) / .2 - i; mix(i ? LUN[(i - 1) % 2] : TADA, LUN[i % 2], ez(u / .55)); return }
  if (t < 2.55) { const u = t - 2.05; mix(TADA, STAND, 0); T[0] = -u * 1440; T[12] = T[16] = 165; T[23] = 60; T[26] = 110; T[20] = 0; T[24] = 8; return } if (t < 3.1) { mix(TADA, KNEEL, back((t - 2.55) / .2)); return } breaker(Math.min(4.99, t - 3.1 + 1.35 + (t > 4.4 ? .2 : 0)))
}
const FN = [, t => breaker(t % 5), photo, flex, robo, star, t => dance(t, T)], SOFT = [, 20, 40, 26, 60, 24, 28];

const v3 = new THREE.Vector3(), qx = new THREE.Quaternion(), YY = new THREE.Vector3(0, 1, 0), ey = new THREE.Euler(0, 0, 0, 'YXZ'), PV = new THREE.Vector3(0, 11 * U, 0);
const turn = (g, a, b, c, keep) => { ey.set(a * RAD, b * RAD, c * RAD, 'YXZ'); g.quaternion.setFromEuler(ey); if (keep) { v3.copy(PV).applyQuaternion(g.quaternion); g.position.copy(PV).sub(v3) } };
const LOW = [['head', 0, 4.5, 0, 4.2], ['up', -6, 19, 0, 2.4], ['up', 6, 19, 0, 2.4], ['up', 0, 18, 6, 1.2], ['body', 0, 11, 0, 2.2]], ENDS = [['aL', 0, -6.8, 0, .9], ['aR', 0, -6.8, 0, .9], ['lL', 0, -5.5, -3, 0], ['lL', 0, -5.5, 3, 0], ['lR', 0, -5.5, -3, 0], ['lR', 0, -5.5, 3, 0]];
const limb = (l, p, i, s, sg) => { l.s.rotation.set(p[i] * RAD, p[i + 2] * s * RAD, p[i + 1] * s * RAD); l.e.rotation.x = p[i + 3] * sg * RAD };
// puts a soldier (its userData) into the dance `kind` at t seconds; for other players, for oneself and for the broadcast
export function pose(D, kind, t, cam) {
  const r = rig(D), root = D.body.parent; if (!r.on || r.kind !== kind) begin(D, r, kind); const dt = clamp(t - r.t, 0, .2), p = r.p; FN[kind](Math.max(0, t)); const k = t < r.t || r.t < 0 ? 1 : 1 - Math.exp(-dt * SOFT[kind]); r.t = t;
  for (let i = 0; i < 28; i++) { let d = T[i] - p[i]; if (i === 0 || i === 3) d -= Math.round(d / 360) * 360; p[i] += d * (i === 4 ? Math.min(1, k * 2) : k) }
  D.arm.visible = D.armP.visible = D.lL.visible = D.lR.visible = false; turn(D.body, p[1], p[0], p[2]); D.body.quaternion.multiply(qx.setFromAxisAngle(YY, p[3] * RAD)); v3.copy(PV).applyQuaternion(D.body.quaternion); D.body.position.set(-v3.x, 0, -v3.z);
  turn(D.up, p[5], p[6], p[7], true); turn(D.head, p[8], p[9], p[10]); limb(r.aL, p, 11, -1, 1); limb(r.aR, p, 15, 1, 1); limb(r.lL, p, 19, -1, -1); limb(r.lR, p, 23, 1, -1);
  const m = p[27]; D.up.scale.set(1 + .13 * m, 1, 1 + .16 * m); for (const a of [r.aL, r.aR]) { a.u.scale.set(1 + .85 * m, 1, 1 + .95 * m); a.f.scale.set(1 + .45 * m, 1, 1 + .45 * m) } for (const a of [r.lL, r.lR]) a.u.scale.set(1 + .3 * m, 1, 1 + .35 * m);
  root.updateMatrixWorld(true); let y = 1e9; const base = root.matrixWorld.elements[13]; const low = (g, q) => { const e = g.matrixWorld.elements, h = e[1] * q[1] * U + e[5] * q[2] * U + e[9] * q[3] * U + e[13] - base - q[4] * U; if (h < y) y = h }; for (const q of LOW) low(D[q[0]], q); for (const q of ENDS) low(r[q[0]].e, q); D.body.position.y = -y + p[4]; // the lowest part always rests on the floor
  if (r.frame) { r.frame.visible = kind === 2; if (kind === 2) { if (cam) r.frame.rotation.y = Math.atan2(cam.position.x - root.position.x, cam.position.z - root.position.z) - root.rotation.y; r.frame.scale.setScalar(.2 + .8 * back(t / .25)) } }
}
const COLD = new WeakMap(), cold = m => { let c = COLD.get(m); if (!c) { c = new THREE.MeshStandardMaterial({ vertexColors: m.vertexColors, map: m.map || null, roughness: .55 }); c.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\n{float l=dot(diffuseColor.rgb,vec3(.3,.6,.1));l=.2+.62*pow(l/(l+.22),.8);diffuseColor.rgb=l*vec3(.78,.9,1.02);}') }; COLD.set(m, c) } return c };
let frameG = null;
function begin(D, r, kind) {
  if (r.on) warm(r); r.on = true; r.kind = kind; r.t = -1; r.p.set(STAND); for (const k of ['aL', 'aR', 'lL', 'lR']) r[k].s.visible = true;
  if (kind === 2) { D.body.traverse(o => { if (o.isMesh && !Array.isArray(o.material)) { r.old.set(o, o.material); o.material = cold(o.material) } }); if (!r.frame) { frameG ||= boxGeo([[-.95, -.06, -.02, 1.9, .3, .04, 0xf4f7fb], [-.95, 2.14, -.02, 1.9, .1, .04, 0xf4f7fb], [-.95, .24, -.02, .1, 1.9, .04, 0xf4f7fb], [.85, .24, -.02, .1, 1.9, .04, 0xf4f7fb], [.5, .04, .02, .28, .1, .012, OR]]); r.frame = new THREE.Mesh(frameG, frameG.m ||= new THREE.MeshBasicMaterial({ vertexColors: true })); D.body.parent.add(r.frame) } } else if (r.frame) r.frame.visible = false
}
function warm(r) { for (const [o, m] of r.old) o.material = m; r.old.clear() }
export function unpose(D) { // everything back as soldier() made it; people() sets the rest in the same or the next frame
  const r = D.kj; if (!r?.on) return; r.on = false; warm(r); for (const k of ['aL', 'aR', 'lL', 'lR']) r[k].s.visible = false; if (r.frame) r.frame.visible = false; D.lL.visible = D.lR.visible = D.arm.visible = true; D.armP.visible = false; for (const g of [D.body, D.up, D.head]) { g.rotation.set(0, 0, 0); g.scale.setScalar(1) } D.body.position.set(0, 0, 0); D.up.position.set(0, 0, 0)
}

// ---------- music: small loops made of tones, one call for each step. at = where it comes from, null = everywhere
const LEN = [, .136, .15, .15, .155, .125, .23], N = n => 55 * 2 ** (n / 12);
const kick = (G, v, a) => G.tone(150, 42, .13, v, 'sine', 0, a), snare = (G, v, a) => { G.noise(a, v * .8, .12, 5200, 1500, 'bandpass'); G.tone(210, 120, .08, v * .5, 'triangle', 0, a) }, hat = (G, v, a) => G.noise(a, v, .035, 9500, 7000, 'highpass'), brass = (G, n, l, v, a) => { for (const d of [.997, 1.003]) G.tone(N(n) * d, N(n) * d, l, v, 'sawtooth', 0, a) };
const BASS = [0, , 0, 3, , 0, , 7, 0, , 10, , 7, 5, 3, ], ARP = [24, 31, 27, 36, 22, 34, 29, 24], TUNE = [24, , 28, 31, , 28, 33, , 31, , 36, 31, 28, , 26, 28];
function beat(G, k, i, a) {
  const s = i % 16;
  if (k === 1) { if ([0, 6, 10].includes(s)) kick(G, .7, a); if (s === 4 || s === 12) snare(G, .5, a); hat(G, s % 2 ? .1 : .2, a); if (BASS[s] !== undefined) G.tone(N(BASS[s] + 5), N(BASS[s] + 5), .13, .26, 'square', 0, a); if (s === 7 || s === 14 || s === 15) G.noise(a, .5, .11, s & 1 ? 900 : 3400, s & 1 ? 3600 : 700, 'bandpass') }
  if (k === 2) { if (!i) { G.noise(a, .8, .05, 6000, 2500, 'highpass'); G.tone(1900, 900, .05, .3, 'square', 0, a); G.noise(a, .6, .09, 3200, 1200, 'bandpass') } if (i > 1 && i % 2) for (const j of [0, .05, .1]) G.tone(2300, 1900, .02, .1, 'square', j, a); if (i % 8 === 2) for (const n of [48, 55, 59]) G.tone(N(n), N(n) * .985, 1, .07, 'triangle', 0, a) }
  if (k === 3) { const p = i % 8, q = [12, 17, 15, 19][(i >> 3) % 4]; if (!p) { kick(G, .9, a); G.tone(98, 65, .5, .4, 'triangle', 0, a); G.noise(a, .3, .3, 2600, 700) } if (p === 2) { for (const n of [0, 4, 7, 12]) brass(G, q + n, .75, .07, a); G.tone(170, 88, .3, .16, 'sawtooth', 0, a) } if (p === 4 || p === 6 || p === 7) snare(G, .3, a); if (p === 4 || p === 6) kick(G, .4, a) }
  if (k === 4) { const e = i >> 1; if (i % 2 === 0) { G.tone(e % 2 ? 620 : 260, e % 2 ? 270 : 640, .09, .16, 'square', 0, a); G.noise(a, .3, .05, 3000, 1400, 'bandpass'); kick(G, .4, a) } else { G.tone(1250, 1180, .03, .12, 'square', 0, a); hat(G, .12, a) } G.tone(N(ARP[i % 8]), N(ARP[i % 8]), .06, .13, 'square', 0, a); if (i % 8 === 4) snare(G, .35, a) }
  if (k === 5) { if (i < 7) { for (const j of [0, .031, .062, .093]) G.tone(190 + 14 * i, 130, .05, .09 + .025 * i, 'triangle', j, a); G.noise(a, .12 + .05 * i, .12, 2600, 1800, 'bandpass'); return } const j = i - 7; if (!j) { G.noise(a, .7, 1.3, 9000, 3500, 'highpass'); kick(G, .9, a) } if (j < 4) return [24, 28, 31, 36].slice(0, j + 1).forEach(n => brass(G, n, j === 3 ? .5 : .12, .06, a)); if (j % 4 === 0) kick(G, .7, a); if (j % 4 === 2) hat(G, .3, a); if (j % 8 === 4) snare(G, .5, a); if (TUNE[j % 16] !== undefined) brass(G, TUNE[j % 16], .13, .07, a); G.tone(N((j >> 3) % 2 ? 5 : 0) * 2, N(0) * 2, .1, j % 2 ? .22 : .08, 'square', 0, a) }
}
let bgm6 = null, bgm6Key = '';
function stopBgm6() { if (bgm6 && !bgm6.paused) { bgm6.pause(); bgm6.currentTime = 0 } bgm6Key = '' }
function syncBgm6(G) {
  let cur = null; for (const [id, i] of INFO) if (i.kind === 6) { cur = [id, i]; break }
  if (!cur || G.rep()) return stopBgm6();
  const [id, i] = cur, want = Math.max(0, (now(G) + 80 - i.t) / 1000), key = id + ':' + i.t;
  if (!bgm6) { bgm6 = new Audio(BGM6); bgm6.preload = 'auto' }
  const him = id === G.me.id ? G.P : G.men.get(id), d = id === G.me.id || !him ? 0 : Math.hypot(him.x - G.P.x, him.y - G.P.y, him.z - G.P.z);
  bgm6.volume = clamp(1 - d / 24, .08, 1) * .65;
  if (bgm6Key !== key || bgm6.paused) { bgm6Key = key; try { if (Math.abs(bgm6.currentTime - want) > .2) bgm6.currentTime = want } catch {} bgm6.play().catch(() => {}) }
  else if (Math.abs(bgm6.currentTime - want) > .35) { try { bgm6.currentTime = want } catch {} }
}

// ---------- who dances: told by the host; states in the snapshots decide whether he still does
const INFO = new Map(); let show = null, self = null, ghost = null, hold = null, dom = null, stage = null, mark = null, stuck = 0, hint = '';
const dances = q => (q.st & ST.stun) && !(q.st & ST.crate) && q.sv >= 1 && q.sv < FN.length;
const now = G => G.srv() - 80, live = G => show && G.srv() < show.t + SHOWN && !G.rep();
function step(G, i, a) { if (G.rep()) return; const n = Math.floor((now(G) + 80 - i.t) / 1000 / LEN[i.kind]); if (n > (i.n ?? -1)) { if (n - (i.n ?? -1) < 5 || i.n === undefined && n < 5) beat(G, i.kind, n, a); i.n = n } }
const time = (G, id, kind) => { const i = INFO.get(id); if (i?.kind !== kind || G.rep()) return null; if (kind === 6 && bgm6 && !bgm6.paused && bgm6.currentTime > 0 && bgm6Key === id + ':' + i.t) return bgm6.currentTime; return Math.max(0, (now(G) - i.t) / 1000) };
const me = G => G.P.alive && !G.rep() && dances({ st: G.kv.st, sv: G.kv.sv }) ? G.kv.sv : 0;

// ---------- own knife
const BLADE = [[-.018, -.05, -.34, .036, .1, .2, 0xe6edf4], [-.014, -.03, -.44, .028, .06, .1, 0xe6edf4], [-.009, -.014, -.5, .018, .03, .06, 0xffffff], [-.02, -.055, -.3, .04, .02, .14, 0x8c98a8], [-.03, -.075, -.14, .06, .15, .035, 0x20252d], [-.026, -.035, -.105, .052, .07, .19, OR], [-.03, -.04, -.06, .06, .08, .025, 0x20252d], [-.03, -.04, 0, .06, .08, .025, 0x20252d], [-.032, -.045, .085, .064, .09, .05, 0x59636f]];
let trailM = null, trailG = null; const knife = (s = 1, trail = false) => { const g = new THREE.Group(), i = model(BLADE); if (trail) { const t = new THREE.Mesh(trailG ||= boxGeo([[-.006, -.006, .1, .012, .012, 1.6, 0xff9a50]]), trailM ||= new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: .4, depthWrite: false })); g.add(t); g.userData.trail = t } i.scale.setScalar(s); g.add(i); g.userData.i = i; return g };
function hand(G) { // sleeve, glove and knife in front of the gun camera
  if (hold.o) return hold.o; const c = G.mt() ? 0xb5452f : 0x3d5f8c, o = new THREE.Group(), a = model([[-.05, -.055, .02, .1, .11, .42, c], [-.056, -.06, -.01, .112, .12, .05, DK], [-.045, -.05, -.12, .09, .1, .13, DK]]), k = knife(.5); k.position.set(0, .045, -.07); k.rotation.set(.8, .25, .3); a.rotation.set(.32, .12, 0); a.add(k); o.add(a); o.userData = { a, k }; for (const m of [a.children[0], k.userData.i.children[0]]) m.castShadow = false; G.V.gc.add(o); return hold.o = o
}
function away(G, thrown) { if (!hold || hold.at) return; if (thrown) hold.at = performance.now(); else { G.noise(null, .12, .08, 1600, 700); drop() } G.P.draw = 0 }
function drop() { hold?.o?.removeFromParent(); hold = null }
function toss(G) { // the picture flies at once on this screen; the host decides what it meets
  if (!hold || hold.at) return; if (G.kv.st & (ST.stun | ST.stop | ST.warp) || G.S().phase !== 'play') return; const c = G.cam, d = v3.set(0, 0, -1).applyQuaternion(c.quaternion).normalize(), o = c.position; G.kv.send('knife', { o: [o.x, o.y, o.z].map(v => +v.toFixed(3)), d: [d.x, d.y, d.z].map(v => +v.toFixed(5)), t: Math.round(G.srv() - 80) });
  endGhost(G); const g = knife(1.25, true); g.position.copy(o); G.V.s.add(g); ghost = { g, v: d.clone().multiplyScalar(V), age: 0, stop: false }; G.noise(null, .4, .16, 1200, 4200, 'bandpass'); G.tone(520, 1500, .12, .1, 'triangle'); away(G, true)
}
function endGhost(G) { if (ghost) G.V.s.remove(ghost.g); ghost = null }
function fly(G, dt) {
  const h = ghost; if (!h) return; h.age += dt; if (h.age > 2.6) return endGhost(G); if (h.stop) return; h.v.y -= FALL * dt; const l = h.v.length(), s = l * dt, p = h.g.position, d = { x: h.v.x / l, y: h.v.y / l, z: h.v.z / l }, k = rayMap(p, d, s + .12); if (k < s + .12) { h.stop = true; h.g.userData.i.rotation.x = 0; h.g.userData.trail.visible = false } p.addScaledVector(h.v, Math.max(0, h.stop ? k - .1 : s) / l); h.g.rotation.set(Math.asin(d.y), Math.atan2(-d.x, -d.z), 0, 'YXZ'); if (!h.stop) h.g.userData.i.rotation.x -= dt * 26; h.g.visible = h.age > .03
}

// ---------- the broadcast: dark ball round the stage (only what lies behind it gets dark), cones of light, pieces of paper
function build(G) {
  const g = new THREE.Group(), dark = new THREE.Mesh(new THREE.SphereGeometry(3.1, 24, 14), new THREE.MeshBasicMaterial({ color: 0x05070d, transparent: true, opacity: .82, side: THREE.BackSide, depthWrite: false, fog: false })); dark.renderOrder = 5; g.add(dark);
  const cg = new THREE.CylinderGeometry(.12, 1.05, 7, 20, 6, true); cg.translate(0, -3.5, 0); const n = cg.attributes.position, c = new Float32Array(n.count * 3); for (let i = 0; i < n.count; i++) { const v = .12 + .88 * (1 + n.getY(i) / 7) ** 1.6; c[3 * i] = c[3 * i + 1] = c[3 * i + 2] = v } cg.setAttribute('color', new THREE.BufferAttribute(c, 3)); const dg = new THREE.CircleGeometry(1.1, 28); dg.rotateX(-Math.PI / 2);
  const cones = [0xffb347, 0x39d8ff, 0xff5a8a, 0xffffff].map((h, i) => { const q = o => new THREE.MeshBasicMaterial({ color: h, transparent: true, opacity: o, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false, toneMapped: false }), m = new THREE.Mesh(cg, q(i === 3 ? .12 : .24)), d = new THREE.Mesh(dg, q(i === 3 ? .35 : .3)); m.material.vertexColors = true; m.renderOrder = 6; d.renderOrder = 6; g.add(m, d); return { m, d } });
  const paper = new THREE.InstancedMesh(new THREE.BoxGeometry(.07, .1, .008), new THREE.MeshBasicMaterial({ fog: false }), 110), F = [0xffb347, 0x39d8ff, 0xffffff, OR, 0x1f8f96, 0xffd04a], cc = new THREE.Color(); paper.frustumCulled = false; const bits = Array.from({ length: 110 }, (_, i) => { paper.setColorAt(i, cc.set(F[i % 6])); return [Math.random() * 6.283, .3 + Math.random() * 2.5, Math.random() * 2.6, 1.2 + Math.random() * .9, Math.random() * 6, 3 + Math.random() * 6] }); g.add(paper); g.visible = false; G.V.s.add(g); stage = { g, dark, cones, paper, bits, o: new THREE.Object3D() }
}
const DOWN = new THREE.Vector3(0, -1, 0), a3 = new THREE.Vector3();
function victim(G) { if (show.id === G.me.id) return G.P.alive ? G.P : show; const m = G.men.get(show.id); return m?.alive ? m : show }
function air(G) { // every frame of the broadcast, after everybody has been placed
  const u = (G.srv() - show.t) / 1000, p = victim(G), c = G.cam, a = show.a + .1 * sin(u * 1.3), far = show.l, near = Math.max(Math.min(far, 2.5), far * .62), want = u < .9 ? lerp(far * .92, far * .8, u / .9) : lerp(far, near, ez((u - .9) / 1.9)), o = v3.set(p.x, p.y + 1.1, p.z), up = .16, n = Math.hypot(1, up), room = d => Math.min(want, rayMap(o, { x: sin(a + d) / n, y: up / n, z: cos(a + d) / n }, 8) - .25); let d = show.da || 0; if (room(d) < 1.9) { let best = room(d); for (const e of [0, .35, -.35, .7, -.7, 1.1, -1.1, 1.6, -1.6, 2.2, -2.2, 3.1]) { const r = room(e); if (r > best + .3) { best = r; d = e } if (best > 2.2) break } show.da = d } const k = Math.max(.6, room(d)) / n, dx = sin(a + d), dz = cos(a + d); c.position.set(o.x + dx * k, o.y + up * k, o.z + dz * k); c.rotation.order = 'YXZ'; c.lookAt(p.x, p.y + .86, p.z); c.rotation.z += .02 * sin(u * 2.1); const f = u < .9 ? 66 : lerp(78, 68, ez((u - .9) / .3)), vf = 2 * Math.atan(Math.tan(f * RAD / 2) / Math.max(1.2, c.aspect)) / RAD; if (Math.abs(c.fov - vf) > .01) { c.fov = vf; c.updateProjectionMatrix() } c.updateMatrixWorld();
  if (!stage) build(G); const S = stage; S.g.visible = true; S.g.position.set(p.x, p.y, p.z); S.dark.position.y = .9;
  S.cones.forEach(({ m, d }, i) => { const w = i === 3 ? 0 : 1, q = i * 2.1 + u * (i & 1 ? 2.3 : -1.9), on = i === 3 || u > .9 ? 1 : .35, tx = w * .55 * sin(q), tz = w * .55 * cos(q * 1.2); m.position.set(w * 3 * sin(i * 2.1 + show.a + .5), 6.6, w * 3 * cos(i * 2.1 + show.a + .5)); a3.set(tx - m.position.x, -m.position.y, tz - m.position.z).normalize(); m.quaternion.setFromUnitVectors(DOWN, a3); d.position.set(tx, .035 + i * .004, tz); m.material.opacity = (i === 3 ? .12 : .24) * on; d.material.opacity = .32 * on });
  S.paper.visible = u > .9; if (S.paper.visible) { const t = u - .9; S.bits.forEach((b, i) => { S.o.position.set(b[1] * cos(b[0]) + .1 * sin(t * b[5]), Math.max(.03, 2.4 + b[2] + 1.6 * t * Math.exp(-t * 2) - b[3] * t), b[1] * sin(b[0]) + .1 * cos(t * b[5])); S.o.rotation.set(b[4] + t * b[5], b[0], t * b[5] * .6); S.o.updateMatrix(); S.paper.setMatrixAt(i, S.o.matrix) }); S.paper.instanceMatrix.needsUpdate = true }
}
function offAir(G) { show = null; if (stage) stage.g.visible = false; document.body.classList.remove('kjs'); dom.air.classList.remove('on') }

const CSS = `body.kjs #hud>*:not(#ksh){visibility:hidden!important}body.kjs #toast{visibility:hidden}
body.kjd #ch{visibility:hidden}#kjt{position:absolute;left:50%;top:14%;transform:translateX(-50%);text-align:center;white-space:nowrap;opacity:0;transition:opacity .15s}#kjt.on{opacity:1}#kjt b{display:block;font-size:30px;font-weight:900;color:#fff;text-shadow:0 0 0 #000,0 3px 0 #e8662a,0 5px 14px rgba(10,16,24,.7);animation:kjb .55s infinite alternate cubic-bezier(.4,0,.6,1)}#kjt span{display:inline-block;margin-top:6px;padding:1px 14px;background:#20252d;border-left:5px solid #e8662a;font-size:18px;font-weight:800;font-variant-numeric:tabular-nums}@keyframes kjb{from{transform:translateY(3px) rotate(-1deg)}to{transform:translateY(-5px) rotate(1deg)}}
#kjh{position:absolute;left:50%;top:62%;transform:translateX(-50%);padding:4px 14px;background:rgba(16,22,32,.78);border-left:4px solid #e8662a;font-size:14px;font-weight:700;white-space:nowrap}#kjh:empty{display:none}
#kja{position:absolute;inset:0;opacity:0;overflow:hidden}#kja.on{opacity:1}#kja::before{content:'';position:absolute;inset:0;background:radial-gradient(ellipse 42% 62% at 50% 52%,transparent 40%,rgba(5,7,13,.8) 100%)}#kja::after{content:'';position:absolute;inset:0;background:#fff;opacity:0}#kja.on::after{animation:kjf .35s}@keyframes kjf{from{opacity:.95}to{opacity:0}}
#kja em{position:absolute;left:4%;top:6%;font-style:normal;font-weight:900;font-size:clamp(14px,2vw,24px);background:#e8662a;color:#fff;padding:2px 12px;text-shadow:none;animation:kjl .6s infinite alternate}@keyframes kjl{to{opacity:.55}}
#kja h3{position:absolute;left:0;right:0;top:5%;margin:0;text-align:center;font-size:clamp(34px,8.6vw,124px);line-height:1.05;font-weight:900;letter-spacing:.04em;color:#ffd04a;text-shadow:0 .035em 0 #e8662a,0 .07em 0 #20252d,0 .1em .16em rgba(0,0,0,.6)}#kja h3 i{font-style:normal;display:inline-block;opacity:0}#kja.on h3 i{animation:kjc .34s calc(.9s + var(--i)*.07s) cubic-bezier(.2,1.8,.4,1) both}@keyframes kjc{from{opacity:0;transform:translateY(-.6em) scale(2.2) rotate(-12deg)}to{opacity:1;transform:none}}
#kja p{position:absolute;left:0;right:0;bottom:4%;margin:0;text-align:center}#kja p span{display:inline-block;max-width:88%;padding:.12em .9em;background:#20252d;border:solid #ffd04a;border-width:0 .16em;color:#fff;font-size:clamp(20px,4.2vw,58px);font-weight:900;text-shadow:none}#kja.on p span{animation:kjp .4s 1.25s cubic-bezier(.2,1.5,.4,1) both}@keyframes kjp{from{opacity:0;transform:translateY(120%)}to{opacity:1;transform:none}}`;

export const view = {
  knife: {
    test: { pose, unpose, soldier, get show() { return show }, get self() { return self }, get ghost() { return ghost }, get hold() { return hold }, INFO }, // for tests only
    init(G) {
      const s = document.createElement('style'); s.textContent = CSS; document.head.append(s); if (!bgm6) { bgm6 = new Audio(BGM6); bgm6.preload = 'auto' } const { el } = G, k = G.$('#ksh'), t = el('div'), h = el('div'), a = el('div'), h3 = el('h3'), p = el('p'), n = el('span'), tb = el('b'), ts = el('span'); t.id = 'kjt'; h.id = 'kjh'; a.id = 'kja'; [...'本日の主役'].forEach((c, i) => { const e = el('i', '', c); e.style.setProperty('--i', i); h3.append(e) }); p.append(n); a.append(el('em', '', '生中継'), h3, p); t.append(tb, ts); k.append(a, t, h); dom = { t, tb, ts, h, air: a, n }
    },
    start(G) { if (hold) return hold.at ? 0 : away(G); G.K.aim = G.K.fire = false; G.P.reload = 0; hold = { t: performance.now(), o: null, at: 0 }; G.noise(null, .22, .1, 2500, 6500, 'bandpass'); G.tone(1700, 2600, .16, .09, 'triangle') },
    key(G, a, down) {
      if (!hold || hold.at || !down || !G.P.alive) return false; if (a === 'fire') { toss(G); return true } if (a === 'aim') { away(G); return true } if (['reload', 'nade', 'tac', 'swap', 'g1', 'g2', 'g3', 'use'].includes(a) || /^ks\d$/.test(a) && (a === 'ks4' ? G.O.ks.includes('knife') : G.O.ks[a[2] - 1] !== 'knife')) away(G); return false
    },
    block(G) { if (live(G)) return { move: true, shoot: true, look: true, freeze: true }; if (me(G)) return { look: true }; return hold ? { shoot: true } : null },
    busy(G) { return !!live(G) }, hideGun(G) { return !!(hold || live(G) || me(G)) },
    cam(G, c) { // my own dance: from the front, slowly round me
      const k = me(G); if (!k || live(G)) { if (self) self.cam = null; return } const P = G.P, t = time(G, G.me.id, k) ?? 0, C = self && (self.cam ||= {}), o = { x: P.x, y: P.y + 1, z: P.z }, ray = (a, l) => { const n = Math.hypot(1, .2); return rayMap(o, { x: sin(a) / n, y: .2 / n, z: cos(a) / n }, l) };
      if (!C) return; if (C.a === undefined) { let s = -1; for (let i = 0; i < 16; i++) { const a = P.yaw + Math.PI + i * Math.PI / 8, l = Math.min(ray(a - .5, 4), ray(a, 4), ray(a + .5, 4)) + .9 * cos(i * Math.PI / 8); if (l > s) { s = l; C.a = a } } C.d = 1 } const a = C.a - .55 + .24 * t, d = Math.max(.5, Math.min(3.7, ray(a, 4) - .25)); C.d = d < C.d ? d : lerp(C.d, d, .09); const n = Math.hypot(1, .2); c.position.set(o.x + sin(a) * C.d / n, o.y + .2 * C.d / n, o.z + cos(a) * C.d / n); c.rotation.order = 'YXZ'; c.lookAt(P.x, P.y + 1.05, P.z); return 80
    },
    model(G, e) { const g = knife(1.25, true); if (e.by === G.me.id) { mark ||= boxGeo([[-.07, -.07, -.07, .14, .14, .14, OR, 1.6]]); const m = new THREE.Mesh(mark, mark.m ||= new THREE.MeshBasicMaterial({ vertexColors: true })); m.visible = false; g.add(m); g.userData.m = m } return g },
    ent(G, e, o, dt) {
      const D = o.g.userData, mine = e.by === G.me.id && !G.rep(); if (e.sv) { if (!o.stuck) { o.stuck = o.age || .001; if (o.age < 4) { G.noise(o.g.position, .5, .06, 3800, 900, 'bandpass'); G.tone(300, 110, .09, .4, 'triangle', 0, o.g.position); G.V.burst(o.x, o.y, o.z, 0xb8c2cc, 6, 2) } } if (mine) endGhost(G); const w = o.age - o.stuck; D.trail.visible = false; D.i.rotation.set(.3 * sin(w * 55) * Math.exp(-w * 7), 0, 0); if (D.m) { D.m.visible = mine && !!(e.sv & 2); D.m.position.y = .42 + .06 * sin(o.age * 6); D.m.rotation.set(.78, o.age * 3, .6); if (D.m.visible) stuck = 2 } o.g.visible = w < 4 || w % .3 < .2 } else { D.i.rotation.x -= dt * 26; o.g.visible = !(mine && ghost) }
    },
    gone(G, o) { if (o.e.by === G.me.id) endGhost(G) },
    man(G, m, q, id, dt) {
      const D = m.o.userData, k = q.fl & 1 && dances(q) ? q.sv : 0; if (!k) { if (D.kj?.on) unpose(D); m.kj = 0; return } D.kjLook ||= { skin: m.sk, team: m.team }; m.kj = (m.kj || 0) + dt; if (show && show.id === id && live(G)) m.o.rotation.y = show.a + (show.da || 0) + Math.PI; pose(D, k, time(G, id, k) ?? m.kj, G.cam)
    },
    tick(G, dt) {
      const P = G.P, L = live(G), k = me(G); fly(G, dt); for (const [id, i] of INFO) { const mm = G.men.get(id), him = id === G.me.id ? P : mm; if (G.srv() > i.t + i.ms || !him?.alive && G.srv() > i.t + 400) { INFO.delete(id); continue } if (i.kind !== 6) step(G, i, show?.id === id && L || id === G.me.id ? null : him && { x: him.x, y: him.y + 1, z: him.z }) } syncBgm6(G);
      if (k || L && P.alive) { const key = G.mt() + ',' + G.skOf(G.me.id); if (self?.key !== key) { if (self) G.V.s.remove(self.o); self = { key, o: soldier(G.mt(), G.skOf(G.me.id)), cam: null }; self.o.userData.kjLook = { skin: G.skOf(G.me.id), team: G.mt() }; G.V.s.add(self.o) } const o = self.o; o.visible = true; o.position.set(P.x, P.y, P.z); o.rotation.y = show && show.id === G.me.id && L ? show.a + (show.da || 0) + Math.PI : P.yaw; if (k) pose(o.userData, k, time(G, G.me.id, k) ?? 0, G.cam); else unpose(o.userData) } else if (self?.o.visible) { self.o.visible = false; self.cam = null; unpose(self.o.userData) }
      if (L) { if (!dom.air.classList.contains('on')) { dom.n.textContent = G.ro().get(show.id)?.name || ''; dom.air.classList.add('on'); document.body.classList.add('kjs') } air(G) } else if (show) offAir(G);
      const i = INFO.get(G.me.id), on = !!(k && !L); if (dom.t.classList.contains('on') !== on) { dom.t.classList.toggle('on', on); document.body.classList.toggle('kjd', on) } if (on) { if (dom.k !== k) { dom.k = k; dom.tb.textContent = NAME[k] } const s = i ? 'あと ' + Math.max(0, (i.t + i.ms - G.srv()) / 1000).toFixed(1) + ' 秒' : ''; if (dom.s !== s) dom.ts.textContent = dom.s = s }
      if (hold) { if (!P.alive || G.S().phase !== 'play' || k || L || G.rep() || !hold.at && (!G.kv.have.includes('knife') || G.kv.all.some(m => m !== this && m.busy?.(G)))) drop(); else { if (G.K.fire && !hold.at) { G.K.fire = false; toss(G) } else if (G.K.aim && !hold.at) { G.K.aim = false; away(G) } if (hold) { const o = hand(G), D = o.userData, n = performance.now(), u = clamp((n - hold.t) / 260, 0, 1), w = hold.at ? (n - hold.at) / 340 : 0, mv = Math.min(1, Math.hypot(P.v.x, P.v.z) / 5), b = back(u), f = w < .35 ? ez(w / .35) : 1 - ez((w - .35) / .65); D.k.visible = !hold.at || w < .16; o.position.set(.17 - .1 * f + sin(P.bob) * .006 * mv, -.17 - .3 * (1 - b) - Math.abs(cos(P.bob)) * .008 * mv + .03 * f - .3 * ez((w - .5) * 2) + .004 * sin(n / 420), -.42 - .16 * f); o.rotation.set(.12 + .9 * (1 - b) - .75 * f, .1 + .25 * f, -.05); if (w >= 1) { drop(); P.draw = 0 } } } }
      const h = hold && !hold.at ? G.O.touch ? '「撃つ」で投げる　／　「覗く」でしまう' : `${G.kn(G.O.keys.fire)}で投げる　／　${G.kn(G.O.keys.aim)}でしまう` : stuck > 0 && !L && !k && P.alive ? '外れた！　刺さったナイフに近づくと拾える' : ''; stuck--; if (h !== hint) dom.h.textContent = hint = h
    },
    msg(G, m) {
      if (m.k !== 'ksj') return; INFO.set(m.id, { kind: m.i, t: m.t, ms: m.ms }); const n = G.ro().get(m.id)?.name || '', p = m.id === G.me.id ? null : { x: m.x, y: m.y + 1, z: m.z }; G.V.burst(m.x, m.y + 1.2, m.z, OR, 16, 4); G.V.burst(m.x, m.y + 1.2, m.z, 0x39d8ff, 12, 4); for (const [i, f] of [523, 784, 1047].entries()) G.tone(f, f * 1.02, .1, .22, 'square', i * .055, p);
      if (m.i === STAR) { show = { id: m.id, t: m.t, a: m.a, l: m.l, x: m.x, y: m.y, z: m.z }; drop() } else if (m.by === G.me.id) G.banner(SHORT[m.i], `${n} に命中`, 'us')
    },
    clear(G) { INFO.clear(); stopBgm6(); drop(); endGhost(G); if (show) offAir(G); if (self) { self.o.visible = false; unpose(self.o.userData) } dom.t.classList.remove('on'); document.body.classList.remove('kjd'); for (const m of G.men.values()) unpose(m.o.userData) }
  }
};
