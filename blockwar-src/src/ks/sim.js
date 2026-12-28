// Killstreaks, the part that decides: runs only on the host's PC inside Sim. Each file in this folder adds its own "sim" object (see NOTES.md)
import { KS, KI, XT, ST, src } from './list.js'; import { rayBox, rayMap, glass, glassNear } from '../map.js'; import { sims } from './all_sim.js';
const LOCK = ST.stun | ST.stop | ST.warp;
export class Streaks {
  constructor(S) { this.S = S; this.ents = new Map(); this.n = 0; this.mod = {}; for (const m of sims) for (const id in m) this.mod[id] = m[id]; this.all = Object.values(this.mod) }
  get t() { return this.S.t }
  each(f, ...a) { for (const m of this.all) m[f]?.(this, ...a) }
  // ---- players' states: set for ms, or cleared with 0
  set(p, bit, ms, sv) { p.sx ||= {}; if (ms > 0) p.sx[bit] = this.t + ms; else delete p.sx[bit]; if (sv !== undefined) p.sv = sv; this.bits(p) }
  has(p, bit) { return (p.sx?.[bit] || 0) > this.t }
  bits(p) { let b = 0; for (const k in p.sx || {}) if (p.sx[k] > this.t) b |= +k; return p.st = b }
  locked(p) { return !!(this.bits(p) & LOCK) } // cannot walk or shoot
  // ---- things in the world: { id, type (KS number), by: owner's id, team, x, y, z, yaw, pitch, hp, max, hx, hy: half width and height of the hit box, y is its foot; until, sv, hard: false = bullets go through }
  add(id, p, o) { const e = { id: this.n = this.n % 60000 + 1, k: id, type: (KI[id] || XT[id]).t, by: p.id, team: p.team, x: p.x, y: p.y, z: p.z, yaw: p.yaw, pitch: 0, hp: 100, max: 100, hx: .4, hy: .8, until: Infinity, sv: 0, born: this.t, ...o }; this.ents.set(e.id, e); return e }
  del(e, why = 'end') { if (!this.ents.delete(e.id)) return; this.S.all({ k: 'kse', id: e.id, type: e.type, by: e.by, x: +e.x.toFixed(2), y: +e.y.toFixed(2), z: +e.z.toFixed(2), why }) }
  list(id) { return [...this.ents.values()].filter(e => e.k === id) }
  // ---- helpers for the streaks
  foes(team) { return this.S.list.filter(q => q.team !== team && q.fl & 1) }
  tell(p, m) { this.S.send(p.id, m) } say(m) { this.S.all(m) }
  hurt(q, by, n, id) { if (q.fl & 1 && this.S.phase === 'play' && !(q.prot > this.t)) this.S.damage(q, by, Math.round(n), false, src(id)) }
  boom(at, by, id, { r = 6, full = 2.2, dmg = 130, team = by?.team } = {}) { // an explosion: walls protect, own side is safe
    const c = [at.x, at.y + .3, at.z]; if (glass.length) this.S.smash(glassNear(...c, r * .7)); this.say({ k: 'ksb', x: c[0], y: c[1], z: c[2], r, type: KI[id].t });
    for (const q of this.S.list) { if (!(q.fl & 1) || q.team === team) continue; const h = 1.6, l = Math.hypot(q.x - c[0], q.y + .9 - c[1], q.z - c[2]); if (l > r || ![.2, .9, h].some(y => this.S.clear(c, [q.x, q.y + y, q.z]))) continue; this.hurt(q, by, l < full ? dmg : dmg * (1 - (l - full) / (r - full + .4)), id) }
    for (const e of [...this.ents.values()]) if (e.team !== team && e.hard !== false && Math.hypot(e.x - c[0], e.y - c[1], e.z - c[2]) < r) this.hit(e, by, dmg) }
  hit(e, p, n) { if (e.team === p?.team || !this.ents.has(e.id)) return; e.hp -= n; if (p && !p.bot) this.tell(p, { k: 'ksh', x: e.x, y: e.y + e.hy, z: e.z, dead: e.hp <= 0 ? 1 : 0 }); this.mod[e.k].hit?.(this, e, p, n); if (e.hp <= 0) { this.mod[e.k].dead?.(this, e, p); this.del(e, 'shot') } }
  tp(p, x, y, z, yaw = p.yaw) { Object.assign(p, { x, y, z, yaw, sp: p.sp + 1 & 255, H: [], q: undefined, node: -1, path: [], goal: null, vy: 0 }); this.tell(p, { k: 'tp', x, y, z, yaw, sp: p.sp }) }
  // ---- called from Sim
  reset() { this.ents.clear(); for (const p of this.S.list) { p.sx = {}; p.st = 0; p.sv = 0; p.maxHp = 100; p.fix = false } this.each('reset'); this.S.all({ k: 'ksc' }) }
  start() { for (const p of this.S.list) { p.run = 0; p.got = []; p.have = p.full && this.S.opt.ks ? [...(p.eqs || [])] : []; this.send(p) } }
  born(p) { p.atFlag = false; p.run = 0; p.got = []; p.sx = {}; p.st = 0; p.sv = 0; p.maxHp = 100; p.fix = false; p.have ||= []; if (p.full && this.S.opt.ks) p.have = [...new Set([...(p.eqs || []), ...p.have])]; this.each('born', p); this.send(p) }
  died(q, p, s) { p !== q && p && !(s <= -10) && this.point(p); q.run = 0; q.atFlag = false; this.each('died', q, p, s); q.sx = {}; q.st = 0; this.send(q) }
  point(p) { if (!this.S.opt.ks) return; p.run = (p.run || 0) + 1; for (const id of p.eqs || []) if (KI[id].need === p.run && !p.got?.includes(id)) { (p.got ||= []).push(id); this.give(p, id) } this.send(p) } // kills made by a streak do not count for the next one
  off() { this.reset(); for (const p of this.S.list) { p.hp = Math.min(p.hp, 100); p.run = 0; p.got = []; p.have = []; this.send(p) } } // switched off by the host, maybe in the middle of a match
  room(on) { this.S.opt.kf = on ? 1 : 0; for (const p of this.S.list) if (!p.bot) this.full(p, on) } // the host's switch: for everybody in the room
  full(p, on) { p.full = on; if (!on) p.kjStar = false; if (!this.S.opt.ks) return; p.have = on ? [...(p.eqs || [])] : []; this.send(p) } // for trying things out: always ready, never used up
  give(p, id) { if (p.bot || !KI[id] || !this.S.opt.ks) return; p.have ||= []; if (p.full) { p.have = [...new Set([...(p.eqs || []), id])]; return this.send(p, (p.eqs || []).includes(id) ? undefined : id) } if (p.have.length > 5) p.have.shift(); p.have.push(id); this.send(p, id) }
  send(p, fresh) { if (!p.bot) this.tell(p, { k: 'ksg', run: p.run || 0, have: p.have || [], fresh }) }
  msg(p, m) {
    if (m.k === 'ksl') { if (Array.isArray(m.l)) p.eqs = [...new Set(m.l.filter(i => Object.hasOwn(KI, i)))].slice(0, 3); if (this.S.opt.kf && !p.bot) p.full = true; if (p.full) this.full(p, true) }
    else if (!this.S.opt.ks) return; else if (m.k === 'ks') { const i = (p.have || []).indexOf(m.i); if (i < 0 || !(p.fl & 1) || this.S.phase !== 'play' || this.locked(p)) return; if (this.mod[m.i]?.use(this, p, m) === false) { this.tell(p, { k: 'ksn', i: m.i }); return } if (!p.full) p.have.splice(i, 1); p.prot = 0; this.send(p); this.say({ k: 'ksu', i: m.i, id: p.id, t: Math.round(this.t) }) }
    else if (m.k === 'ksr') { if (!(p.fl & 1)) p.atFlag = m.v === 1 } // come back at the flag this time
    else if (m.k === 'ksx' && Object.hasOwn(this.mod, m.i)) this.mod[m.i].ctrl?.(this, p, m) // m comes from another PC: every number in it has to be checked
  }
  tick(dt) { for (const e of [...this.ents.values()]) if (e.until <= this.t) { this.mod[e.k].end?.(this, e); this.del(e) } for (const p of this.S.list) this.bits(p); this.each('tick', dt) }
  dmg(q, p, n, s) { for (const m of this.all) if (m.dmg) n = m.dmg(this, q, p, n, s) ?? n; return n }
  power(p, n) { for (const m of this.all) if (m.power) n = m.power(this, p, n) ?? n; return n } // what p's bullets do
  unseen(q, p) { return this.all.some(m => m.unseen?.(this, q, p)) } // may the bot p not see q?
  spawnAt(p) { for (const m of this.all) { const s = m.spawnAt?.(this, p); if (s) return s } return null }
  ray(p, o, d, max) { let b = null; for (const e of this.ents.values()) { if (e.team === p.team || e.hard === false) continue; const k = rayBox(o, d, { x0: e.x - e.hx, x1: e.x + e.hx, y0: e.y, y1: e.y + 2 * e.hy, z0: e.z - e.hx, z1: e.z + e.hx }, max); if (k >= 0 && k < max) { max = k; b = e } } return b && { e: b, k: max } }
  // 17 bytes each, behind the players in every snapshot
  get size() { return 1 + Math.min(255, this.ents.size) * 17 }
  pack(v, o) { const l = [...this.ents.values()].slice(0, 255), a = r => Math.atan2(Math.sin(r), Math.cos(r)) * 1e4; v.setUint8(o++, l.length); for (const e of l) { v.setUint16(o, e.id); v.setUint8(o + 2, e.type); v.setUint8(o + 3, e.by); v.setUint8(o + 4, e.team); v.setInt16(o + 5, e.x * 100); v.setInt16(o + 7, e.y * 100); v.setInt16(o + 9, e.z * 100); v.setInt16(o + 11, a(e.yaw)); v.setInt16(o + 13, a(e.pitch)); v.setUint8(o + 15, Math.max(0, Math.min(100, Math.ceil(e.hp / e.max * 100)))); v.setUint8(o + 16, e.sv); o += 17 } }
}
export const unpack = (v, o, m) => { const n = v.getUint8(o++); for (let i = 0; i < n; i++, o += 17) m.set(v.getUint16(o), { id: v.getUint16(o), type: v.getUint8(o + 2), by: v.getUint8(o + 3), team: v.getUint8(o + 4), x: v.getInt16(o + 5) / 100, y: v.getInt16(o + 7) / 100, z: v.getInt16(o + 9) / 100, yaw: v.getInt16(o + 11) / 1e4, pitch: v.getInt16(o + 13) / 1e4, hp: v.getUint8(o + 15), sv: v.getUint8(o + 16) }); return m };
