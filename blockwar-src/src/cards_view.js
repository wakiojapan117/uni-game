// The rule "the sealed giant" on the screen: the cards on the ground and on people's backs, the row at the top, the marks, and the giant himself, who comes piece by piece while he is called
import * as THREE from 'three'; import { PARTS, SHOW, arc } from './cards.js'; import { model } from './ks/view.js'; import { rayMap } from './map.js';
const NV = '#b68945', LN = '#deb96e', DK = '#243a42', GD = '#805a26', GL = '#f6e1a2', TL = '#38f2dc', IR = '#162024', ez = u => { u = Math.min(1, Math.max(0, u)); return u * u * (3 - 2 * u) }, W = .5, H = .7;
// one piece of the giant on a field of 32 x 32 (ancient stone-bronze pharaoh & cyan spirit-flame seals)
const DRAW = [
  // 0: 頭 (pharaoh nemes headdress with gold/teal stripes, cyan eye-gem crest, glowing cyan eyes, chin beard, chest tablet)
  r => {
    // headdress silhouette (striped gold/teal)
    r(5, 4, 22, 20, LN); r(3, 8, 26, 14, LN); r(7, 2, 18, 4, LN);
    for (let y = 5; y <= 21; y += 4) r(y < 8 ? 6 : 3, y, y < 8 ? 20 : 26, 2, DK);
    // crown crest & cyan eye-gem
    r(12, 0, 8, 6, GL); r(13, 1, 6, 4, DK); r(14, 2, 4, 2, TL);
    // face
    r(10, 7, 12, 13, NV); r(11, 8, 10, 11, LN); r(10, 9, 12, 2, GD);
    r(11, 11, 4, 3, IR); r(17, 11, 4, 3, IR); r(12, 11, 3, 2, TL); r(17, 11, 3, 2, TL);
    r(15, 11, 2, 5, NV); r(13, 17, 6, 1, GD);
    // pharaoh chin beard
    r(14, 19, 4, 6, LN); r(14, 21, 4, 1, DK); r(14, 23, 4, 1, DK);
    // shoulders, chest & cyan tablet core
    r(3, 24, 26, 8, NV); r(3, 24, 26, 2, LN); r(7, 24, 3, 6, DK); r(22, 24, 3, 6, DK);
    r(11, 25, 10, 7, DK); r(12, 26, 8, 5, TL); r(14, 27, 4, 3, '#c8fff8');
  },
  // 1: 右腕 (upper-right -> lower-left outward fist, dark bronze shackle with cyan band & chain)
  r => {
    r(19, 1, 11, 10, NV); r(20, 2, 9, 3, LN); r(19, 9, 11, 2, GD);
    r(15, 9, 10, 8, NV); r(16, 10, 4, 6, LN);
    // wrist shackle + cyan glow band + hanging chain
    r(9, 14, 12, 7, DK); r(9, 17, 12, 2, TL); r(10, 14, 10, 1, IR); r(10, 20, 10, 1, IR);
    r(19, 19, 2, 4, IR); r(20, 23, 2, 4, IR); r(19, 27, 2, 4, IR);
    // clenched fist angled down-left
    r(2, 19, 13, 11, NV); r(3, 20, 11, 3, LN); r(2, 25, 3, 5, LN);
    r(5, 25, 2, 5, GD); r(8, 25, 2, 5, GD); r(11, 25, 2, 5, GD); r(3, 29, 11, 1, GD);
  },
  // 2: 左腕 (exact mirror of 右腕: upper-left -> lower-right outward fist)
  r => {
    r(2, 1, 11, 10, NV); r(3, 2, 9, 3, LN); r(2, 9, 11, 2, GD);
    r(7, 9, 10, 8, NV); r(12, 10, 4, 6, LN);
    // wrist shackle + cyan glow band + hanging chain
    r(11, 14, 12, 7, DK); r(11, 17, 12, 2, TL); r(12, 14, 10, 1, IR); r(12, 20, 10, 1, IR);
    r(11, 19, 2, 4, IR); r(10, 23, 2, 4, IR); r(11, 27, 2, 4, IR);
    // clenched fist angled down-right
    r(17, 19, 13, 11, NV); r(18, 20, 11, 3, LN); r(27, 25, 3, 5, LN);
    r(25, 25, 2, 5, GD); r(22, 25, 2, 5, GD); r(19, 25, 2, 5, GD); r(18, 29, 11, 1, GD);
  },
  // 3: 右足 (foot pointing left, ankle shackle with cyan band & chain)
  r => {
    r(12, 0, 12, 10, NV); r(13, 0, 4, 9, LN); r(11, 9, 13, 5, LN); r(13, 10, 9, 2, GD);
    r(12, 14, 12, 10, NV); r(13, 14, 3, 10, LN);
    // ankle shackle + cyan band + chain
    r(10, 18, 15, 6, DK); r(10, 20, 15, 2, TL); r(25, 20, 2, 4, IR); r(26, 24, 2, 4, IR); r(24, 28, 3, 2, IR);
    // foot pointing left
    r(3, 24, 21, 7, NV); r(4, 24, 19, 2, LN); r(4, 28, 3, 3, GD); r(9, 28, 3, 3, GD); r(14, 28, 3, 3, GD);
  },
  // 4: 左足 (exact mirror of 右足: foot pointing right)
  r => {
    r(8, 0, 12, 10, NV); r(15, 0, 4, 9, LN); r(8, 9, 13, 5, LN); r(10, 10, 9, 2, GD);
    r(8, 14, 12, 10, NV); r(16, 14, 3, 10, LN);
    // ankle shackle + cyan band + chain
    r(7, 18, 15, 6, DK); r(7, 20, 15, 2, TL); r(5, 20, 2, 4, IR); r(4, 24, 2, 4, IR); r(5, 28, 3, 2, IR);
    // foot pointing right
    r(8, 24, 21, 7, NV); r(9, 24, 19, 2, LN); r(25, 28, 3, 3, GD); r(20, 28, 3, 3, GD); r(15, 28, 3, 3, GD);
  }
];
export function face(i) { // 100 x 140
  const c = document.createElement('canvas'); c.width = 100; c.height = 140; const x = c.getContext('2d'), r = (a, b, w, h, f) => { x.fillStyle = f; x.fillRect(a, b, w, h) };
  // carved ancient sandstone-gold & deep teal-bronze frame
  r(0, 0, 100, 140, '#5a3f1a'); r(2, 2, 96, 136, NV); r(4, 4, 92, 132, LN); r(6, 6, 88, 128, DK); r(8, 8, 84, 124, '#1b2c32');
  // corner stone-gold accents
  for (const [cx, cy] of [[4, 4], [88, 4], [4, 128], [88, 128]]) { r(cx, cy, 8, 8, GD); r(cx + 2, cy + 2, 4, 4, GL) }
  // art window with deep teal temple rays
  r(9, 25, 82, 82, GD); r(10, 26, 80, 80, '#102026');
  x.save(); x.beginPath(); x.rect(10, 26, 80, 80); x.clip(); x.translate(50, 66);
  for (let k = 0; k < 12; k++) { x.rotate(Math.PI / 6); x.fillStyle = k % 2 ? '#1a333c' : '#13262e'; x.beginPath(); x.moveTo(0, 0); x.lineTo(-16, -90); x.lineTo(16, -90); x.fill() }
  x.restore();
  x.save(); x.translate(15, 31); x.scale(2.2, 2.2); DRAW[i]((a, b, w, h, f) => { x.fillStyle = f; x.fillRect(a, b, w, h) }); x.restore();
  // title plate
  r(10, 9, 80, 14, '#122026'); r(10, 23, 80, 1, GD);
  x.fillStyle = GL; x.font = '900 13px sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('封印の' + PARTS[i], 50, 16);
  // bottom stone tablet bar & 5 glowing cyan diamond pips
  r(10, 110, 80, 20, '#122026'); r(10, 110, 80, 1, GD);
  for (let k = 0; k < 5; k++) {
    x.save(); x.translate(20 + k * 15, 120); x.rotate(Math.PI / 4);
    x.fillStyle = k <= i ? TL : '#2b4750'; x.fillRect(-4, -4, 8, 8);
    if (k <= i) { x.fillStyle = '#d4fff9'; x.fillRect(-1.5, -1.5, 3, 3) }
    x.restore();
  }
  return c;
}
const back = () => {
  const c = document.createElement('canvas'); c.width = 100; c.height = 140; const x = c.getContext('2d'), r = (a, b, w, h, f) => { x.fillStyle = f; x.fillRect(a, b, w, h) };
  r(0, 0, 100, 140, '#5a3f1a'); r(2, 2, 96, 136, NV); r(4, 4, 92, 132, LN); r(6, 6, 88, 128, DK); r(9, 9, 82, 122, '#13242b');
  // swirling bronze-gold & teal-cyan vortex inside the stone frame
  x.save(); x.beginPath(); x.rect(9, 9, 82, 122); x.clip(); x.translate(50, 70);
  for (let k = 0; k < 6; k++) {
    x.save(); x.rotate(k * Math.PI / 3);
    x.strokeStyle = k % 2 ? NV : '#2d6a74'; x.lineWidth = 5;
    x.beginPath(); for (let t = 0; t < 36; t++) { const a = t * .14, rad = 4 + t * 1.9; x[t ? 'lineTo' : 'moveTo'](Math.cos(a) * rad * .82, Math.sin(a) * rad * 1.2) } x.stroke();
    x.strokeStyle = k % 2 ? LN : TL; x.lineWidth = 1.6;
    x.beginPath(); for (let t = 2; t < 32; t++) { const a = t * .14 + .22, rad = 4 + t * 1.85; x[t === 2 ? 'moveTo' : 'lineTo'](Math.cos(a) * rad * .82, Math.sin(a) * rad * 1.2) } x.stroke();
    x.restore();
  }
  // central glowing cyan diamond gem
  x.rotate(Math.PI / 4);
  x.fillStyle = '#5a3f1a'; x.fillRect(-13, -13, 26, 26);
  x.fillStyle = LN; x.fillRect(-11, -11, 22, 22);
  x.fillStyle = DK; x.fillRect(-9, -9, 18, 18);
  x.fillStyle = TL; x.fillRect(-7, -7, 14, 14);
  x.fillStyle = '#d4fff9'; x.fillRect(-3, -3, 6, 6);
  x.restore();
  return c;
};
let F = null; const faces = () => F ||= (() => { const T = c => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.magFilter = THREE.NearestFilter; t.anisotropy = 8; return new THREE.MeshLambertMaterial({ map: t, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: .5 }) }, side = new THREE.MeshLambertMaterial({ color: 0xc89d54, emissive: 0x4a3614 }), b = T(back()), url = PARTS.map((_, i) => face(i).toDataURL()); return { url, m: PARTS.map((_, i) => [side, side, side, side, T(face(i)), b]), g: new THREE.BoxGeometry(W, H, .03), beam: (() => { const g = new THREE.CylinderGeometry(.16, .34, 5, 12, 1, true); g.translate(0, 2.5, 0); return g })(), bm: new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: {}, vertexShader: 'varying float h, e; void main(){ h = position.y / 5.; vec3 n = normalize(normalMatrix * vec3(position.x, 0., position.z)); e = abs(n.z); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: 'varying float h, e; void main(){ float a = pow(1. - h, 2.) * e * e * .42 * smoothstep(0., .05, h); vec3 col = mix(vec3(.25, .95, .86), vec3(.95, .82, .45), smoothstep(.1, .75, h)); gl_FragColor = vec4(col * a, a); }' }) } })();
const slab = i => { const f = faces(), m = new THREE.Mesh(f.g, f.m[i]); m.castShadow = true; return m };
// the giant, in metres, about 11 high. Pieces in the order of PARTS; the trunk comes with the head
const c = h => parseInt(h.slice(1), 16), N = c(NV), L = c(LN), D = c(DK), G = c(GD), Y = c(GL), I = c(IR), C = c(TL);
const mx = a => a.map(b => [-(b[0] + b[3]), ...b.slice(1)]);
const ARM_B = [
  // shoulder pauldron
  [2.4, 6.65, -1.15, 2, 1.85, 2.3, N], [2.5, 8.15, -1.22, 1.8, .45, 2.44, L], [2.45, 6.5, -1.22, 1.9, .3, 2.44, G],
  // upper arm, elbow, forearm
  [2.65, 4.85, -.85, 1.5, 1.85, 1.7, N], [2.75, 5.1, -.94, 1.3, 1.35, .2, L],
  [2.6, 4.45, -.9, 1.6, .5, 1.8, G], [2.6, 3.4, -.95, 1.65, 1.15, 1.9, N],
  // dark bronze-teal wrist shackle + hanging iron chain
  [2.42, 2.68, -1.12, 2, .82, 2.24, D],
  [4.42, 2.85, -.25, .34, .32, .5, I], [4.5, 2.38, -.18, .26, .52, .36, I], [4.46, 1.88, -.25, .34, .52, .5, I], [4.52, 1.36, -.18, .26, .54, .36, I],
  // clenched blocky fist + thumb
  [2.5, 1.4, -1.05, 1.85, 1.3, 2, N], [2.55, 1.5, -1.14, 1.75, .5, .2, L], [2.22, 1.65, -1.1, .4, .7, .65, L]
], ARM_L = [[2.36, 2.96, -1.18, 2.12, .26, 2.36, C, 2.3]];
const LEG_B = [
  // thigh & knee guard
  [.45, 2.35, -.95, 1.6, 1.85, 1.9, N], [.58, 2.55, -1.04, 1.34, 1.45, .2, L],
  [.35, 1.85, -1.15, 1.8, .65, 2.15, L], [.6, 1.98, -1.24, 1.3, .38, .18, G],
  // shin & ankle shackle + chain
  [.45, .7, -.95, 1.6, 1.25, 1.9, N], [.28, .8, -1.12, 1.94, .68, 2.24, D],
  [2.22, .96, -.22, .34, .3, .44, I], [2.36, .55, -.16, .28, .46, .32, I], [2.44, .15, -.22, .36, .42, .44, I],
  // massive blocky foot & toe grooves
  [.25, 0, -1.75, 2, .78, 2.8, N], [.35, .58, -1.65, 1.8, .22, 2.55, L],
  [.78, 0, -1.8, .14, .48, .12, G], [1.25, 0, -1.8, .14, .48, .12, G], [1.7, 0, -1.8, .14, .48, .12, G]
], LEG_L = [[.22, 1.02, -1.18, 2.06, .24, 2.36, C, 2.3]];
const HEADDRESS_R = [
  [1, 10.2, -.95, .95, .35, 2.05, L], [1, 9.88, -.95, 1.05, .32, 2.05, D], [1, 9.54, -.95, 1.12, .34, 2.05, L],
  [1, 9.2, -.95, 1.05, .34, 2.05, D], [1, 8.86, -.95, .95, .34, 2.05, L], [1, 8.54, -.95, .85, .32, 2.05, D],
  // front chest-draping lappet
  [.85, 8.15, -1.5, .75, .42, .6, L], [.85, 7.82, -1.5, .75, .33, .6, D], [.85, 7.48, -1.5, .75, .34, .6, L], [.85, 7.18, -1.5, .75, .3, .6, D]
];
const GIANT = [
  [[
    // head & face
    [-1, 8.5, -1, 2, 2, 2, N], [-.85, 8.65, -1.08, 1.7, 1.65, .16, L], [-.95, 9.85, -1.16, 1.9, .35, .24, G],
    [-.18, 9.05, -1.18, .36, .85, .18, L], [-.85, 9.42, -1.12, .65, .38, .1, I], [.2, 9.42, -1.12, .65, .38, .1, I], [-.5, 8.8, -1.14, 1, .18, .1, G],
    // pharaoh chin beard (striped gold & teal)
    [-.32, 7.85, -1.2, .64, .72, .4, L], [-.34, 8.28, -1.24, .68, .18, .44, D], [-.34, 7.95, -1.24, .68, .18, .44, D],
    // crown dome, forehead crest & back tail
    [-1.25, 10.45, -1.1, 2.5, .45, 2.25, L], [-1.1, 10.85, -.95, 2.2, .35, 1.95, D], [-.48, 10.35, -1.28, .96, .95, .4, Y],
    [-1.25, 8.2, .95, 2.5, 2.35, .5, D], [-1.15, 9.4, 1.05, 2.3, .35, .45, L], [-1.15, 8.6, 1.05, 2.3, .35, .45, L],
    ...HEADDRESS_R, ...mx(HEADDRESS_R),
    // neck, broad sandstone torso & carved pectorals
    [-.75, 8.15, -.75, 1.5, .55, 1.5, G], [-2.35, 5.55, -1.3, 4.7, 2.7, 2.6, N], [-2.45, 7.85, -1.38, 4.9, .45, 2.76, L],
    [-2.2, 6.2, -1.42, 1.2, 1.45, .25, L], [1, 6.2, -1.42, 1.2, 1.45, .25, L],
    // stone tablet frame on chest
    [-1, 5.85, -1.46, 2, 1.75, .24, D],
    // abdomen, gold belt & pleated deep teal pharaoh kilt
    [-1.75, 4.55, -1.05, 3.5, 1.15, 2.1, G], [-1.5, 4.7, -1.16, 3, .85, .2, N],
    [-1.95, 4.05, -1.2, 3.9, .55, 2.4, L], [-.48, 3.98, -1.34, .96, .7, .3, Y], [-.22, 4.16, -1.4, .44, .34, .1, D],
    [-1.85, 3, -1.12, 3.7, 1.1, 2.24, D], [-.52, 2.75, -1.28, 1.04, 1.32, .26, N], [-.36, 2.88, -1.34, .72, 1.06, .1, L],
    [-1.7, 2.9, -1.2, .35, 1.15, 2.4, G], [1.35, 2.9, -1.2, .35, 1.15, 2.4, G]
  ], [
    // glowing cyan eyes, forehead eye-gem & chest stone-tablet core
    [-.75, 9.48, -1.18, .46, .24, .1, C, 2.8], [.29, 9.48, -1.18, .46, .24, .1, C, 2.8],
    [-.22, 10.6, -1.36, .44, .44, .12, C, 2.6], [-.78, 6.07, -1.54, 1.56, 1.32, .14, C, 2.4]
  ]],
  [ARM_B, ARM_L], [mx(ARM_B), mx(ARM_L)],
  [LEG_B, LEG_L], [mx(LEG_B), mx(LEG_L)]
], ORDER = [3, 4, 1, 2, 0];
const giant = () => { const g = new THREE.Group(); g.userData.p = GIANT.map(([b, l]) => { const p = model(b, l); p.visible = false; g.add(p); return p }); const r = new THREE.Mesh(new THREE.RingGeometry(4.65, 5.3, 48), new THREE.MeshBasicMaterial({ color: 0xe8c468, transparent: true, opacity: .78, side: THREE.DoubleSide, depthWrite: false })), q = new THREE.Mesh(new THREE.RingGeometry(3.3, 3.68, 6), new THREE.MeshBasicMaterial({ color: 0x38f2dc, transparent: true, opacity: .82, side: THREE.DoubleSide, depthWrite: false })); r.rotation.x = q.rotation.x = -Math.PI / 2; g.add(r, q); g.userData.r = [r, q]; g.traverse(o => { o.frustumCulled = false; o.castShadow = false }); return g };
export class CardsView {
  constructor(G) {
    this.G = G; this.o = []; this.fly = []; this.held = new Map(); this.big = null; this.won = 0; const { $, el } = G, s = document.createElement('style');
    s.textContent = `#cdr{position:absolute;left:50%;top:84px;transform:translateX(-50%);display:flex;gap:7px}#cdr[hidden]{display:none}#cdr div{width:36px;text-align:center;font-size:12px;font-weight:800;white-space:nowrap}#cdr span{background:#141a26cc;padding:0 5px}#cdr i{display:block;width:36px;height:50px;background:#1b2130 center/cover;border:2px solid #56627a;box-sizing:border-box;transition:border-color .2s,transform .2s}#cdr .no i{filter:grayscale(1) brightness(.45)}#cdr .us i{border-color:var(--us)}#cdr .th i{border-color:var(--th)}#cdr .me i{border-color:#ffd23c;transform:translateY(-5px) scale(1.1);box-shadow:0 0 12px #ffc84899}#cdr .us{color:var(--us)}#cdr .th{color:var(--th)}#cdr .me{color:#ffd23c}#cdr .in i{animation:cdi .4s cubic-bezier(.2,1.8,.4,1)}@keyframes cdi{from{transform:scale(1.9)}}
@keyframes cdl{to{transform:scale(1.18)}}.mk.cl b{background:#ffd23c;box-shadow:0 0 0 3px #101923,0 0 16px #ffc848;animation:cdl .4s infinite alternate}#cdh{position:absolute;left:50%;bottom:21%;transform:translateX(-50%);background:#141a26cc;border-left:4px solid #ffc848;padding:4px 14px;font-size:14px;font-weight:700;white-space:nowrap}#cdc{position:absolute;left:50%;top:151px;transform:translateX(-50%);text-align:center;white-space:nowrap}#cdc b{display:inline-block;font-size:20px;margin-right:10px;font-weight:900;color:#ffd23c;text-shadow:0 2px 0 #8a4a10,0 3px 10px #000a}#cdc em{display:inline-block;font-style:normal;font-size:34px;font-weight:900;line-height:1;text-shadow:0 0 3px #101923,0 2px 6px #101923;font-variant-numeric:tabular-nums}#cdc div{height:6px;width:300px;background:#141a26cc;margin:2px auto 0}#cdc div i{display:block;height:100%;background:#ffc848;transform-origin:0 50%}#cdc.th em{color:var(--th)}#cdc.us em{color:var(--us)}body.touch #cdr{top:62px;zoom:.7}body.touch #cdc{top:112px;zoom:.7}body:not(.cards) .tb.card{display:none}.tb.card{right:calc(env(safe-area-inset-right) + 138px);bottom:200px;background:rgba(255,200,72,.75);color:#20252d}`; document.head.append(s);
    const row = this.row = el('div'); row.id = 'cdr'; row.hidden = true; row.append(...PARTS.map(n => { const d = el('div'); d.append(el('i'), el('span', '', '？')); return d })); this.hint = el('div'); this.hint.id = 'cdh'; this.hint.hidden = true; this.cd = el('div'); this.cd.id = 'cdc'; this.cd.hidden = true; const bar = el('div'); bar.append(el('i')); this.cd.append(el('b'), el('em'), bar); $('#ksh').append(row, this.hint, this.cd); this.mk = Array.from({ length: 10 }, () => { const e = el('div', 'mk'); e.append(el('b'), el('span')); $('#marks').append(e); return e })
  }
  get on() { const S = this.G.S(); return S.mode === 'card' && !!S.cd && ['pre', 'play', 'post'].includes(S.phase) }
  pos(id) { const { G } = this; return id === G.me.id ? G.P : G.men.get(id) }
  n(id) { return this.G.S().cd?.c.filter(c => c[0] === id).length || 0 }
  drop() { const { G } = this; if (!this.on || !G.P.alive || !this.n(G.me.id)) return; G.net().send({ k: 'card', y: +G.P.yaw.toFixed(3), p: +G.P.pitch.toFixed(3) }) }
  msg(m) {
    const { G } = this, { tone, noise, banner, V } = G, me = m.id === G.me.id, own = G.tm(m.id) === G.mt(), who = G.ro().get(m.id)?.name || '', at = this.pos(m.id), p = me || !at ? null : { x: at.x, y: at.y + 1.2, z: at.z };
    if (m.a === 'get') { this.fly = this.fly.filter(f => f.c !== m.c); if (at) V.burst(at.x, at.y + 1, at.z, 0xffc848, 14, 3); [523, 659, 784, 988, 1319].slice(0, m.n).forEach((f, i) => tone(f, f * 1.01, .1, me || own ? .24 : .16, 'triangle', i * .07, p)); this.row.children[m.c].classList.add('in'); setTimeout(() => this.row.children[m.c].classList.remove('in'), 450); if (me) banner(`${PARTS[m.c]}のカード`, m.n === 4 ? 'あと1枚！' : `${m.n}枚目。${G.O.touch ? '「札」' : G.kn(G.O.keys.card)}で味方に渡せる`, 'us'); else if (m.n >= SHOW) G.toast(`${own ? '味方' : '敵'}の ${who} が ${m.n}枚目を手に入れた`) }
    else if (m.a === 'drop') { this.fly.push({ c: m.c, s: arc(m.o, m.v), e: m.e, t: m.t }); noise(p, .25, .1, 2600, 900, 'bandpass'); tone(420, 260, .1, .14, 'triangle', 0, p) }
    else if (m.a === 'call') { banner(me ? '召喚開始！' : own ? '味方が召喚を始めた！' : '敵が召喚を始めた！', me ? '生き残れば勝ち' : own ? `${who} を守れ` : `${who} を倒せ`, own ? 'us' : 'th'); [147, 175, 220].forEach((f, i) => { tone(f, f * 2, 1.4, .3, 'sawtooth', i * .12); tone(f / 2, f, 1.6, .4, 'triangle', i * .12) }); noise(null, .7, 1.6, 200, 2600, 'bandpass'); G.P.shake = .7; this.step = -1 }
    else if (m.a === 'stop') { banner('召喚が止まった', own ? 'カードを拾い直せ' : 'カードを奪え', own ? 'th' : 'us'); noise(null, .8, .7, 2400, 90); tone(300, 60, .7, .35, 'sawtooth') }
    else if (m.a === 'win') { this.won = G.now(); [262, 330, 392, 523, 659, 784].forEach((f, i) => tone(f, f, 1.1 - i * .1, .22, 'sawtooth', i * .09)); noise(null, 1.3, 1.4, 1600, 50); tone(90, 26, 1.3, 1, 'sine'); G.P.shake = 1; if (at) for (const c of [0xffc848, 0x3fe3d2, 0xffffff]) V.burst(at.x, at.y + 2, at.z, c, 70, 13) }
  }
  tick(dt) {
    const { G } = this, { V, P } = G, S = G.S(), on = this.on, rep = G.rep(), t = G.now() / 1000; document.body.classList.toggle('cards', S.mode === 'card'); this.row.hidden = !on; if (!on) { for (const o of this.o) o && (o.visible = false); for (const h of this.held.values()) h.removeFromParent(); this.held.clear(); this.fly = []; this.hint.hidden = this.cd.hidden = true; this.mk.forEach(e => G.mark(e)); if (this.big && !(S.phase === 'over' && this.won)) this.big.visible = false; else if (this.big && this.big.visible) this.giant(dt, 1.2); if (S.phase === 'lobby') this.won = 0; return }
    const C = S.cd.c, my = G.mt(), mine = this.n(G.me.id), seenAt = this.seenAt ||= {}; const cam = G.cam.position;
    C.forEach(([by, x, y, z, seen], i) => { // on the ground or in the air
      let o = this.o[i]; if (!o) { o = this.o[i] = new THREE.Group(); const s = slab(i), b = new THREE.Mesh(faces().beam, faces().bm); o.add(s, b); o.userData = { s, b }; V.s.add(o) } const f = this.fly.find(f => f.c === i); o.visible = !by || !!f; if (f) { const u = (G.srv() - 60 - f.t) / 1000 * 30, k = Math.max(0, u | 0); if (k >= f.s.length - 1) { this.fly.splice(this.fly.indexOf(f), 1); G.tone(700, 520, .05, .1, 'triangle', 0, { x: f.e[0], y: f.e[1], z: f.e[2] }) } else { const a = f.s[k], q = f.s[k + 1], w = u - k; o.position.set(a[0] + (q[0] - a[0]) * w, a[1] + (q[1] - a[1]) * w, a[2] + (q[2] - a[2]) * w); o.userData.s.position.y = 0; o.userData.s.rotation.set(t * 9, t * 7, 0); o.userData.s.scale.setScalar(Math.min(1, .12 + o.position.distanceTo(cam) * .3)); o.userData.b.visible = false } }
      else if (!by) { o.position.set(x, y, z); const s = o.userData.s; s.scale.setScalar(1); s.position.y = .72 + .07 * Math.sin(t * 2.4 + i); s.rotation.set(0, Math.atan2(cam.x - x, cam.z - z) + .55 * Math.sin(t * 1.5 + i), 0); o.userData.b.visible = true } });
    for (const [id, m] of G.men) { const n = m.alive ? C.map((c, i) => c[0] === id ? i : -1).filter(i => i >= 0) : [], k = n.join(); let h = this.held.get(m); if (h && h.userData.k !== k) { h.removeFromParent(); this.held.delete(m); h = null } if (!k) continue; if (!h) { h = new THREE.Group(); n.forEach((i, j) => { const s = slab(i), a = (j - (n.length - 1) / 2) * .42; s.scale.setScalar(.95); s.position.set(Math.sin(a) * .62, .32 + Math.cos(a) * .34, .42 + j * .035); s.rotation.set(0, Math.PI, a); h.add(s) }); h.userData.k = k; h.position.y = 1.1; m.o.userData.up ? m.o.add(h) : 0; this.held.set(m, h) } if (h.parent !== m.o) m.o.add(h); h.rotation.z = .05 * Math.sin(t * 3); }
    // the row at the top
    C.forEach(([by, , , , seen], i) => { const d = this.row.children[i], c = by ? by === G.me.id ? 'me' : G.tm(by) === my ? 'us' : 'th' : seen ? '' : 'no', s = by ? by === G.me.id ? '自分' : G.tm(by) === my ? '味方' : '敵' : seen ? '床' : '？', k = d.classList.contains('in') ? c + ' in' : c; if (d.className !== k) d.className = k; if (d.lastChild.textContent !== s) d.lastChild.textContent = s; if (!d.firstChild.style.backgroundImage) d.firstChild.style.backgroundImage = `url(${faces().url[i]})` });
    const h = mine && P.alive && !rep && !S.cd.call ? `${mine}枚持っている　／　${G.O.touch ? '「札」' : G.kn(G.O.keys.card)}で前に落とす（味方に渡す）` : ''; this.hint.hidden = !h; if (h && this.hint.textContent !== h) this.hint.textContent = h;
    // marks: cards that are known, and who carries how many. An enemy shows up only for a moment: few cards every ten seconds, many every two
    let j = 0; const v = this.v ||= new THREE.Vector3(), put = (x, y, z, c, a, b, p) => { if (j < this.mk.length) { v.set(x, y, z); this.mk[j].style.opacity = 1; G.mark(this.mk[j++], v, c, a, b, p) } }, T = G.srv(), pings = this.pings ||= new Map(); if (!rep) { C.forEach(([by, x, y, z, seen], i) => { if (by || !seen && Math.hypot(x - cam.x, y - cam.y, z - cam.z) > 9) return; const l = Math.hypot(x - cam.x, z - cam.z); put(x, y + 1.6, z, 'n', '札', `${PARTS[i]} ${Math.round(l)}m`, 0) }); this.shown = []; for (const id of new Set(C.map(c => c[0]).filter(Boolean))) { const n = this.n(id), own = G.tm(id) === my, q = this.pos(id); if (id === G.me.id || !q || q.alive === false) continue; let X = q.x, Y = q.y, Z = q.z, al = 1; if (!own) { const L = n < SHOW ? 10000 : 2000, k = Math.floor(T / L), u = T % L / 1000; let g = pings.get(id); if (!g || g.k !== k || g.L !== L) { if (u > .4) continue; pings.set(id, g = { k, L, x: X, y: Y, z: Z }) } if (u > 1.2) continue; [X, Y, Z] = [g.x, g.y, g.z]; al = u < .5 ? 1 : 1 - (u - .5) / .7 } /* like the sweep of the UAV: where he was at the ping, fading */ this.shown.push([id, n, own, X, Z, al]); const call = S.cd.call && S.cd.call[0] === id; put(X, Y + 2.5, Z, (own ? 'us' : 'th') + (call ? ' cl' : ''), call ? '召' : String(n), call ? own ? '守れ' : '倒せ' : own ? '味方' : '敵', call ? 1 - this.left() / (S.cd.call[2] || 1) : n / 5); if (j) this.mk[j - 1].style.opacity = al } } for (; j < this.mk.length; j++) G.mark(this.mk[j]);
    const q = S.cd.call; this.cd.hidden = !q; if (q) { const own = G.tm(q[0]) === my, l = this.left(), who = q[0] === G.me.id ? '生き残れ！' : `${G.ro().get(q[0])?.name || ''} ${own ? 'を守れ' : 'を倒せ'}`; this.cd.className = own ? 'us' : 'th'; if (this.cd.children[0].textContent !== who) this.cd.children[0].textContent = who; const s = (l / 1000).toFixed(1); this.cd.children[1].textContent = s; this.cd.children[2].firstChild.style.transform = `scaleX(${1 - l / (q[2] || 1)})`; const at = this.pos(q[0]); if (at) { this.big ||= (() => { const g = giant(); V.s.add(g); return g })(); this.big.visible = true; this.at = [at.x, at.y, at.z]; this.giant(dt, 1 - l / (q[2] || 1)) } const c = Math.ceil(l / 1000); if (c !== this.sec) { this.sec = c; if (c > 0) G.tone(c <= 3 ? 880 : 440, c <= 3 ? 880 : 440, .09, .22, 'square') } } else if (this.big) this.big.visible = false
  }
  left() { const { G } = this, q = G.S().cd?.call; return q ? Math.max(0, q[1] - (G.now() - G.sAt())) : 0 }
  giant(dt, u) { // towers behind the one who calls him, as seen from here, high enough to look over the roofs
    const g = this.big, [x, y, z] = this.at || [0, 0, 0], c = this.G.cam.position, K = 1.75, R = 30; let a = Math.atan2(x - c.x, z - c.z); if (Math.hypot(x - c.x, z - c.z) < 1.5) a = this.G.P.yaw + Math.PI; if (u < .03 || this.dir === undefined) this.dir = a; this.dir += Math.atan2(Math.sin(a - this.dir), Math.cos(a - this.dir)) * Math.min(1, dt * 1.6); const X = x + Math.sin(this.dir) * R, Z = z + Math.cos(this.dir) * R; g.scale.setScalar(K); g.position.set(X, y + 2.5 + .35 * Math.sin(this.G.now() / 700), Z); g.rotation.y = Math.atan2(X - c.x, Z - c.z); ORDER.forEach((i, k) => { const p = g.userData.p[i], a = u * 5.4 - k, s = ez(a / .35); p.visible = a > 0; p.position.y = (1 - s) * 9; p.scale.setScalar(.6 + .4 * s); if (a > .35 && (this.step ?? -1) < k) { this.step = k; const G = this.G; G.tone(120 - k * 6, 40, .35, .7, 'sine'); G.noise(null, .5, .25, 900, 80); G.P.shake = Math.max(G.P.shake || 0, .35); G.V.burst(X, y + 12, Z, 0xffc848, 40, 14) } }); const [r, q] = g.userData.r; r.rotation.z += dt * .8; q.rotation.z -= dt * 1.4; r.scale.setScalar(ez(u * 8)); q.scale.setScalar(ez(u * 6)); if (u < .02) this.step = -1
  }
  mini(c, i) { if (!this.on) return; const S = this.G.S(), sq = (x, z, f, n) => { const X = i.X(x), Y = i.Y(z); c.fillStyle = '#0b1119'; c.fillRect(X - 5, Y - 6.5, 10, 13); c.fillStyle = f; c.fillRect(X - 4, Y - 5.5, 8, 11); if (n) { c.fillStyle = '#0b1119'; c.fillText(n, X, Y + 1) } }; for (const [by, x, , z, seen] of S.cd.c) if (!by && seen) sq(x, z, '#ffc848'); for (const [id, n, , x, z, al] of this.shown || []) { c.globalAlpha = al; sq(x, z, ['#4db8ff', '#ff6a45'][this.G.tm(id)], n) } c.globalAlpha = 1 }
  clear() { this.fly = []; this.won = 0; this.step = -1 }
}
