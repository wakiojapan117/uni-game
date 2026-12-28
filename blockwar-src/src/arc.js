// where a throw would go: the real flight() drawn as a band, the first touch, the place where it goes off and how far it reaches. Only on this PC.
import * as THREE from 'three';
import { flight, NADE, SMOKE, rayMap } from './map.js';
// reach in metres: [radius, colour]. frag: kills at full health (3.6) and still hurts (7); flash: full strength; smoke: size of the cloud
const REACH = { frag: [[3.6, 0xff4a2a], [7, 0xffb03a]], flash: [[7, 0xbff4ff]], smoke: [[SMOKE.r, 0xdfe9f2]] }, MAX = 260;
export class Arc {
  constructor(scene) {
    this.g = new THREE.Group(); this.g.visible = false; scene.add(this.g); this.at = 0; this.cost = 1; this.mats = [];
    const mat = (c, a, seen) => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: a, depthWrite: false, depthTest: seen, side: THREE.DoubleSide, fog: false, toneMapped: false }), two = (geo, c, a) => [true, false].map(s => { const m = new THREE.Mesh(geo, mat(c, s ? a : a * .3, s)); m.renderOrder = s ? 21 : 20; m.frustumCulled = false; return m }); // the second one is what shines through walls
    this.pos = new THREE.BufferAttribute(new Float32Array(MAX * 6), 3); this.pos.setUsage(THREE.DynamicDrawUsage); const geo = this.band = new THREE.BufferGeometry(), ix = []; for (let i = 0; i < MAX - 1; i++) ix.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 2, i * 2 + 1, i * 2 + 3); geo.setAttribute('position', this.pos); geo.setIndex(ix); this.line = two(geo, 0xffffff, .85); this.g.add(...this.line);
    this.end = new THREE.Group(); this.g.add(this.end); this.hop = new THREE.Group(); this.hop.add(...two(new THREE.RingGeometry(.13, .2, 4), 0xffffff, .9)); this.hop.rotation.x = -Math.PI / 2; this.g.add(this.hop); this.dot = new THREE.Group(); this.dot.add(...two(new THREE.OctahedronGeometry(.14), 0xffffff, .95)); this.end.add(this.dot);
    this.sets = {}; for (const t in REACH) { const g = this.sets[t] = new THREE.Group(); g.rotation.x = -Math.PI / 2; g.visible = false; for (const [r, c] of REACH[t]) { g.add(...two(new THREE.RingGeometry(r - .09, r, 72), c, .9)); g.add(...two(new THREE.CircleGeometry(r, 72), c, .13)) } this.end.add(g) } this.a = new THREE.Vector3(); this.b = new THREE.Vector3(); this.c = new THREE.Vector3()
  }
  hide() { this.g.visible = false; this.at = 0 }
  show(type, o, d, cook, cam, t) { // redrawn every frame if the PC is quick enough, else less often (at most a tenth of the time goes here)
    if (this.g.visible && t < this.at) return; const t0 = performance.now(), f = flight(type, o.map(v => Math.round(v * 100) / 100), d.map(v => Math.round(v * 1e4) / 1e4), cook), n = Math.min(MAX, f.length), P = this.pos.array, { a, b, c } = this; let hop = null;
    for (let i = 0; i < n; i++) { const p = f[i], q = f[Math.min(n - 1, i + 1)], e = f[Math.max(0, i - 1)]; a.set(q[0] - e[0], q[1] - e[1], q[2] - e[2]); b.set(p[0] - cam.position.x, p[1] - cam.position.y, p[2] - cam.position.z); const l = b.length(), w = l < .9 ? 0 : Math.min(.09, .011 + l * .0022); c.crossVectors(a, b); if (c.lengthSq() < 1e-9) c.set(0, 1, 0); c.normalize().multiplyScalar(w); P[i * 6] = p[0] - c.x; P[i * 6 + 1] = p[1] - c.y; P[i * 6 + 2] = p[2] - c.z; P[i * 6 + 3] = p[0] + c.x; P[i * 6 + 4] = p[1] + c.y; P[i * 6 + 5] = p[2] + c.z;
      if (!hop && i > 1) { const r = f[i - 2]; if ([0, 1, 2].some(k => Math.abs(p[k] - 2 * e[k] + r[k]) * 60 > 1.2)) hop = p } }
    this.band.setDrawRange(0, (n - 1) * 6); this.pos.clearUpdateRanges(); this.pos.addUpdateRange(0, n * 6); this.pos.needsUpdate = true; const z = f[f.length - 1]; this.hop.visible = !!hop; if (hop) this.hop.position.set(hop[0], hop[1] - .05, hop[2]);
    for (const k in this.sets) this.sets[k].visible = k === type; this.end.position.set(z[0], z[1], z[2]); this.sets[type].position.y = .04 - rayMap({ x: z[0], y: z[1], z: z[2] }, { x: 0, y: -1, z: 0 }, 60); this.line[0].material.color.setHex(REACH[type][0][1]); this.line[1].material.color.setHex(REACH[type][0][1]); this.g.visible = true; this.last = { type, end: z, n: f.length };
    this.cost = this.cost * .8 + (performance.now() - t0) * .2; this.at = t + Math.min(80, this.cost * 10 - 16)
  }
}
