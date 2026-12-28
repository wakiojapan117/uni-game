// Killstreaks, the part on every screen: slots, use, things in the world, and the hooks each streak may fill (see NOTES.md)
import * as THREE from 'three'; import { KS, KI, ST, kindOf } from './list.js'; import { views } from './all_view.js'; import { boxGeo, blocky, LIT } from '../view.js';
export class KsView {
  constructor(G) { this.G = G; this.mod = {}; for (const m of views) Object.assign(this.mod, m); this.all = Object.values(this.mod); this.have = []; this.run = 0; this.obj = new Map(); this.pick = null; G.kv = this; for (const m of this.all) m.init?.(G); this.hud() }
  each(f, ...a) { for (const m of this.all) m[f]?.(this.G, ...a) }
  first(f, ...a) { for (const m of this.all) { const r = m[f]?.(this.G, ...a); if (r) return r } return null }
  get st() { const G = this.G; return G.P.alive ? G.last()?.p.get(G.me.id)?.st || 0 : 0 } // my own states, as the host sees them
  get sv() { return this.G.last()?.p.get(this.G.me.id)?.sv || 0 }
  // ---- slots
  hud() {
    const { $, el, O, kn } = this.G, e = $('#ks'); e.hidden = !this.G.ksOn(); if (e.hidden) { if (this.pick) this.pickEnd(); return void e.replaceChildren() } e.replaceChildren(...O.ks.map((id, i) => { const k = KI[id], n = this.have.filter(h => h === id).length, d = el('div', 'kss' + (n ? ' on' : '')); d.append(el('b', '', k.n), el('small', '', n ? (O.touch ? 'タップで使う' : kn(O.keys['ks' + (i + 1)])) + (n > 1 ? ` ×${n}` : '') : `${Math.min(this.run, k.need)}/${k.need}`), el('i')); d.lastChild.style.transform = `scaleX(${n ? 1 : Math.min(1, this.run / k.need)})`; d.onpointerdown = ev => { ev.preventDefault(); ev.stopPropagation(); this.use(id) }; return d }), ...[...new Set(this.have)].filter(h => !O.ks.includes(h)).map(id => { const d = el('div', 'kss on'); d.append(el('b', '', KI[id].n), el('small', '', O.touch ? 'タップで使う' : kn(O.keys.ks4)), el('i')); d.onpointerdown = ev => { ev.preventDefault(); this.use(id) }; return d }))
  }
  slot(i) { const { O } = this.G, id = i < 3 ? O.ks[i] : [...this.have].reverse().find(h => !O.ks.includes(h)); if (id) this.use(id) }
  use(id) { const { P, S, toast } = this.G; if (this.pick) return this.pickEnd(); if (!P.alive || S().phase !== 'play' || this.busy()) return; if (!this.have.includes(id)) return void toast(`${KI[id].n}：あと${Math.max(1, KI[id].need - this.run)}キル`); if (P.thr || P.use) return; const m = this.mod[id]; if (m?.start) m.start(this.G); else this.send(id) }
  send(id, o) { this.G.net().send({ ...o, k: 'ks', i: id }) } ctrl(id, o) { this.G.net().send({ ...o, k: 'ksx', i: id }) }
  busy() { return !!(this.st & (ST.stun | ST.stop | ST.warp)) || this.all.some(m => m.busy?.(this.G)) }
  // ---- what I may do now: { move, shoot, look, freeze } true = not allowed
  block() { const b = { move: !!this.pick, shoot: !!this.pick, look: false, freeze: false }; if (this.st & (ST.stun | ST.stop | ST.warp)) b.move = b.shoot = b.freeze = true; for (const m of this.all) { const q = m.block?.(this.G); if (q) for (const k in q) b[k] ||= q[k] } return b }
  speed() { let v = 1; for (const m of this.all) v *= m.speed?.(this.G) ?? 1; return v }
  // ---- choose a place on a large map. ok(x, z) with map metres
  open(title, ok) { const { $, info, el } = this.G, i = info(), e = $('#pick'), c = $('#pickc'); this.pick = { ok, i, u: .5, v: .5 }; $('#pick b').textContent = title; $('#pick small').textContent = this.G.O.touch ? '行きたい場所をタップ' : 'マウスで選んでクリック　／　右クリックでやめる'; c.width = i.w * 4; c.height = i.h * 4; e.hidden = false; this.G.pop(e, 'in'); this.pick.u = i.X(this.G.P.x) / i.w; this.pick.v = i.Y(this.G.P.z) / i.h; c.onpointerdown = ev => { const r = c.getBoundingClientRect(); this.pick.u = (ev.clientX - r.left) / r.width; this.pick.v = (ev.clientY - r.top) / r.height; ev.stopPropagation(); this.pickGo() } }
  pickEnd() { this.pick = null; this.G.$('#pick').hidden = true }
  pickGo() { const p = this.pick; if (!p) return; const { i } = p, x = i.x(p.u * i.w), z = i.z(p.v * i.h); if (p.ok(x, z) !== false) this.pickEnd() }
  pickDraw() { const p = this.pick; if (!p) return; const { G } = this, { P, men, tm, mt } = G, c = G.$('#pickc').getContext('2d'), { i } = p; if (!P.alive) return this.pickEnd(); c.setTransform(4, 0, 0, 4, 0, 0); c.clearRect(0, 0, i.w, i.h); c.drawImage(i.map0, i.X(0) - i.w / 2, i.Y(0) - i.h / 2, i.w, i.h); const dot = (x, z, r, f) => { c.fillStyle = '#0b1119'; c.fillRect(i.X(x) - r - .6, i.Y(z) - r - .6, 2 * r + 1.2, 2 * r + 1.2); c.fillStyle = f; c.fillRect(i.X(x) - r, i.Y(z) - r, 2 * r, 2 * r) }; for (const [id, m] of men) if (m.alive && tm(id) === mt()) dot(m.x, m.z, 1.8, mt() ? '#ff6a45' : '#4db8ff'); dot(P.x, P.z, 2.2, '#fff'); this.each('mini', c, i, true); const x = p.u * i.w, y = p.v * i.h; c.strokeStyle = '#ffb040'; c.lineWidth = 1.2; c.strokeRect(x - 4, y - 4, 8, 8); c.fillStyle = '#ffb040'; c.fillRect(x - .6, y - 7, 1.2, 14); c.fillRect(x - 7, y - .6, 14, 1.2) }
  // ---- input. true = eaten
  look(dx, dy) { if (this.pick) { const c = this.G.$('#pickc').getBoundingClientRect(); this.pick.u = Math.min(1, Math.max(0, this.pick.u + dx / c.width)); this.pick.v = Math.min(1, Math.max(0, this.pick.v + dy / c.height)); return true } return !!this.first('look', dx, dy) }
  key(a, down) { if (this.pick) { if (down && a === 'fire') this.pickGo(); else if (down && a === 'aim') this.pickEnd(); return ['fire', 'aim'].includes(a) } return !!this.first('key', a, down) }
  // ---- every frame
  tick(dt, a, b, u, rep) { // a, b, u: the two snapshots now shown and the way between them
    const G = this.G; this.each('tick', dt); this.pickDraw(); const f = rep ? '' : this.all.map(m => m.filter?.(G) || '').join(' ').trim(), c = G.$('#c'); if (c.dataset.f !== f) { c.dataset.f = f; c.style.filter = f }
    const seen = new Set(), L = (p, q) => p + (q - p) * u, w = r => Math.atan2(Math.sin(r), Math.cos(r)); for (const e of b?.e?.values() || []) { const p = a.e?.get(e.id) || e; seen.add(e.id); const m = this.mod[kindOf(e.type)]; let o = this.obj.get(e.id); if (!o) { const g = m?.model?.(G, e) || new THREE.Mesh(new THREE.BoxGeometry(.6, .6, .6), new THREE.MeshBasicMaterial({ color: 0xff00ff })); o = { g, e, age: 0 }; this.obj.set(e.id, o); G.V.s.add(g) } o.age += dt; Object.assign(o, { e, x: L(p.x, e.x), y: L(p.y, e.y), z: L(p.z, e.z), yaw: p.yaw + w(e.yaw - p.yaw) * u, pitch: L(p.pitch, e.pitch) }); o.g.position.set(o.x, o.y, o.z); o.g.rotation.set(o.pitch, o.yaw, 0, 'YXZ'); m?.ent?.(G, e, o, dt) }
    for (const [id, o] of this.obj) if (!seen.has(id)) { this.mod[kindOf(o.e.type)]?.gone?.(G, o); G.V.s.remove(o.g); this.obj.delete(id) }
  }
  man(m, q, id, dt) { this.each('man', m, q, id, dt) }
  cam(cam, dt) { return this.first('cam', cam, dt) }
  hideGun() { return !!this.pick && false || this.all.some(m => m.hideGun?.(this.G)) }
  sound(g, pos, id) { return !!this.first('sound', g, pos, id) } tracer(a, b, id) { return !!this.first('tracer', a, b, id) }
  mini(c, i) { this.each('mini', c, i, false); this.each('mask', c, i) }
  clear() { this.pickEnd(); for (const o of this.obj.values()) { this.mod[kindOf(o.e.type)]?.gone?.(this.G, o); this.G.V.s.remove(o.g) } this.obj.clear(); this.each('clear') }
  msg(m) {
    const G = this.G, { toast, banner, ro, tone } = G;
    if (m.k === 'ksg') { this.have = m.have; this.run = m.run; this.hud(); if (m.fresh) { const k = KI[m.fresh], i = G.O.ks.indexOf(m.fresh); banner(k.n, G.O.touch ? '左下の枠をタップで使う' : `${G.kn(G.O.keys['ks' + (i < 0 ? 4 : i + 1)])} で使う`, 'us');[660, 880, 1320].forEach((f, j) => tone(f, f, .12, .26, 'triangle', j * .09)) } }
    else if (m.k === 'ksn') toast('ここでは使えません')
    else if (m.k === 'ksc') this.clear();
    else if (m.k === 'ksu') { const mine = G.tm(m.id) === G.mt(); if (!this.mod[m.i]?.online && (!this.mod[m.i]?.quiet || mine)) G.feed({ a: m.id, ks: KI[m.i].n }); this.mod[m.i]?.used?.(G, m) }
    else if (m.k === 'ksb') { const { V, noise, P, cam } = G, l = Math.hypot(m.x - cam.position.x, m.z - cam.position.z), p = new THREE.Vector3(m.x, m.y, m.z); V.burst(m.x, m.y + .4, m.z, 0xffa040, 70, 11); V.burst(m.x, m.y + .4, m.z, 0x59636f, 40, 7); V.flash.position.copy(p); V.flash.intensity = 120; noise(p, 1.4, .9, 1700, 60); tone(100, 28, .7, 1, 'sine', 0, p); P.shake = Math.max(P.shake || 0, Math.min(1, Math.max(0, 1 - l / 22))) }
    else if (m.k === 'ksh') { const h = G.$('#hm'); h.className = m.dead ? 'kill' : ''; G.pop(h, 'go'); tone(1100, 800, .05, .25, 'square') }
    this.each('msg', m)
  }
}
// small helpers for models: boxes in metres [x, y, z, w, h, d, colour, glow] with y up and the front towards -z
let mt, gl; export const model = (l, lit = []) => { mt ||= blocky(true, { roughness: .6, userData: { cell: .08 } }); gl ||= new THREE.MeshBasicMaterial({ vertexColors: true }); const g = new THREE.Group(), a = new THREE.Mesh(boxGeo(l), mt); a.castShadow = a.receiveShadow = true; g.add(a); if (lit.length) g.add(new THREE.Mesh(boxGeo(lit), gl)); return g };
