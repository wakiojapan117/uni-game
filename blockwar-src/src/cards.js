// The rule "the sealed giant": five cards lie about, whoever dies loses his, one man with all five calls the giant and wins if he lives through it; killed with all five, they are strewn over the whole map again. This is the host's part, called from Sim
import { rayMap, BX, BZ } from './map.js';
export const PARTS = ['頭', '右腕', '左腕', '右足', '左足'], CALL = 10, FIND = 60, SHOW = 3; // seconds of the call; seconds until cards nobody has found are shown; from so many cards on a man is always seen
const r2 = v => Math.round(v * 100) / 100, H = 1 / 30;
// the way of a card that is thrown; every PC works it out alone. v: metres a second
export function arc(o, v) {
  const p = [...o], s = [[...p]]; let [a, b, c] = v; for (let i = 0; i < 90; i++) {
    b -= 14 * H; for (const [ax, w] of [[0, a], [2, c], [1, b]]) { const d = Math.abs(w) * H, n = { x: 0, y: 0, z: 0 }; if (d < 1e-5) continue; n['xyz'[ax]] = Math.sign(w); const k = rayMap({ x: p[0], y: p[1], z: p[2] }, n, d + .16); if (k < d + .16) { p[ax] += Math.sign(w) * Math.max(0, k - .15); if (ax === 1) { if (b < 0) { s.push([...p]); return s } b = 0 } else if (ax) c *= -.3; else a *= -.3 } else p[ax] += Math.sign(w) * d } s.push([...p]) } return s
}
export class Cards {
  constructor(S, map) { this.S = S; this.map = map; this.t0 = S.t; this.call = null; this.c = this.lay().map(([x, y, z], i) => ({ i, by: 0, x, y, z, at: 0, seen: false, no: 0, nt: 0 })) } // map: { path, floor, snap(x, y, z) -> [x, y, z], spot() -> [x, y, z] }: what differs between maps with one floor and with several
  // one card about as far from both sides, then two pairs: one nearer to each side
  lay(not = []) { // not: places to stay away from
    const S = this.S, st = [0, 1].map(t => { const l = S.list.filter(p => p.team === t && p.fl & 1)[0]; return l ? [l.x, l.y, l.z] : this.map.start(t) }), L = []; const len = (a, b) => { const w = this.map.path(a[0], a[2], b[0], b[2], a[1], b[1]); if (!w.length) return -1; let l = 0, q = [a[0], a[2]]; for (const p of w) { l += Math.hypot(p[0] - q[0], p[1] - q[1]); q = p } return l };
    for (let i = 0; i < 90 && L.length < 20; i++) { const p = this.map.spot(); if (!p || Math.abs(p[0]) > BX - 1.5 || Math.abs(p[2]) > BZ - 1.5 || st.some(s => Math.hypot(s[0] - p[0], s[2] - p[2]) < 11) || not.some(s => Math.hypot(s[0] - p[0], s[2] - p[2]) < 12) || L.some(q => Math.hypot(q.p[0] - p[0], q.p[2] - p[2]) < 5)) continue; const a = len(st[0], p), b = len(st[1], p); if (a < 0 || b < 0) continue; L.push({ p, d: a - b }) }
    const out = [], far = q => Math.min(99, ...out.map(o => Math.hypot(o.p[0] - q.p[0], o.p[2] - q.p[2]))), take = q => { out.push(q); L.splice(L.indexOf(q), 1) }; if (!L.length) return Array.from({ length: 5 }, () => this.map.snap(0, 0, 0)); take([...L].sort((a, b) => Math.abs(a.d) - Math.abs(b.d))[0]);
    for (let k = 0; k < 2; k++) { let best = null, bs = -1e9; for (const a of L) for (const b of L) { if (a === b || a.d > b.d) continue; const s = Math.min(18, far(a), far(b), Math.hypot(a.p[0] - b.p[0], a.p[2] - b.p[2])) * 2 - Math.abs(a.d + b.d); if (s > bs) { bs = s; best = [a, b] } } if (best) best.forEach(take) } while (out.length < 5) out.push(L.length ? L.pop() : { p: this.map.snap(...out[0].p), d: 0 }); return out.sort(() => Math.random() - .5).map(o => o.p)
  }
  has(p) { return this.c.filter(c => c.by === p.id) } count(team) { return this.c.filter(c => c.by && this.S.pl.get(c.by)?.team === team).length }
  say(m) { this.S.all({ k: 'cd', ...m }) }
  changed() { const S = this.S; S.score = [this.count(0), this.count(1)]; for (const p of S.list) if (p.bot) p.goal = null; S.state() }
  // out of his hands: v = the push
  fling(c, p, v, wait) { const o = [r2(p.x), r2(p.y + 1.15), r2(p.z)], w = v.map(r2), s = arc(o, w), e = s[s.length - 1], [x, y, z] = this.map.snap(e[0], e[1] - .15, e[2]), S = this.S; Object.assign(c, { by: 0, x: r2(x), y: r2(y), z: r2(z), at: S.t + s.length * H * 1000 * .9, seen: true, no: p.id, nt: S.t + wait }); this.say({ a: 'drop', c: c.i, id: p.id, o, v: w, e: [c.x, c.y, c.z], t: Math.round(S.t) }) }
  push(yaw, pitch, n = 5.6) { const c = Math.cos(pitch); return [-Math.sin(yaw) * c * n, 2.6 + Math.sin(pitch) * n, -Math.cos(yaw) * c * n] }
  key(p, m) { if (!(p.fl & 1) || this.S.phase !== 'play' || this.S.t < (p.cdt || 0)) return; const c = this.has(p).pop(); if (!c) return; p.cdt = this.S.t + 180; this.fling(c, p, this.push(Number.isFinite(m.y) ? m.y : p.yaw, Number.isFinite(m.p) ? Math.max(-1.2, Math.min(1.2, m.p)) : 0), 1300); this.changed() }
  lose(p) { const l = this.has(p); if (!l.length) return; if (this.S.phase !== 'play') { for (const c of l) c.by = 0; return } if (l.length === this.c.length) return this.strew(p); const a0 = Math.random() * 6.283; l.forEach((c, i) => { const a = a0 + i * 6.283 / l.length; this.fling(c, p, [Math.sin(a) * 2.4, 3.2, Math.cos(a) * 2.4], 0) }); this.changed() } // dead, or gone from the room
  // all five at once: up into the sky and down anywhere, unknown to all as at the start
  strew(p) { const S = this.S, o = [r2(p.x), r2(p.y + 1.15), r2(p.z)]; this.lay([o]).forEach(([x, y, z], i) => Object.assign(this.c[i], { by: 0, x: r2(x), y: r2(y), z: r2(z), at: S.t + 1500, seen: false, no: 0, nt: 0 })); this.t0 = S.t; this.call = null; this.say({ a: 'strew', id: p.id, o, t: Math.round(S.t) }); this.changed() }
  tick() {
    const S = this.S, t = S.t; let ch = false; if (t - this.t0 > (S.opt.cF ?? FIND) * 1000) for (const c of this.c) if (!c.seen) { c.seen = ch = true }
    for (const c of this.c) { if (c.by) { if (!S.pl.has(c.by)) { c.by = 0; ch = true } continue } if (t < c.at) continue; let b = null, l = 1.15; for (const p of S.list) { if (!(p.fl & 1) || S.ks.locked(p) || c.no === p.id && t < c.nt || Math.abs(p.y - c.y) > 1.5) continue; const d = Math.hypot(p.x - c.x, p.z - c.z); if (d < l) { l = d; b = p } } if (!b) continue; c.by = b.id; c.seen = ch = true; b.s += 50; b.prot = 0; this.say({ a: 'get', c: c.i, id: b.id, n: this.has(b).length }) }
    if (ch) this.changed(); const who = this.c[0].by && this.c.every(c => c.by === this.c[0].by) ? S.pl.get(this.c[0].by) : null;
    if (this.call && this.call.p !== who) { this.say({ a: 'stop', id: this.call.p.id }); this.call = null; S.state() } if (who && !this.call) { const s = (S.opt.cS ?? CALL) * 1000; this.call = { p: who, end: t + s, s }; S.until = Math.max(S.until, t + s + 200); this.say({ a: 'call', id: who.id, s }); for (const p of S.list) if (p.bot) p.goal = null; S.state() }
    if (this.call && t >= this.call.end) { const p = this.call.p; p.s += 500; this.call = null; this.say({ a: 'win', id: p.id }); return S.end(p.team, `${p.name} が巨人を呼び出した`, 1) }
    for (const p of S.list) if (p.bot && p.fl & 1 && t > (p.cdt || 0) && !S.ks.locked(p)) { const mine = this.has(p); if (mine.length) { const a = this.ace(p.team); if (a && a !== p) { const dx = a.x - p.x, dz = a.z - p.z, l = Math.hypot(dx, dz); if (l < 3.4 && Math.abs(a.y - p.y) < 1 && S.clear([p.x, p.y + 1.2, p.z], [a.x, a.y + 1.2, a.z])) { p.cdt = t + 500; const n = Math.max(.6, l * 1.5); this.fling(mine[mine.length - 1], p, [dx / (l || 1) * n, 2, dz / (l || 1) * n], 2500); this.changed() } } } const g = p.goal; if (g?.q && t > (g.re || 0)) { g.re = t + 1300; const q = S.pl.get(g.q); if (!q || !(q.fl & 1) || Math.hypot(q.x - g.tx, q.z - g.tz) > 4) p.goal = null } }
  }
  ace(team) { let b = null, n = 0; for (const p of this.S.list) { if (p.team !== team || !(p.fl & 1)) continue; const k = this.has(p).length; if (k && k + (p.bot ? 0 : .5) > n) { n = k + (p.bot ? 0 : .5); b = p } } return b } // to whom the others bring theirs
  // where a bot goes: { x, y, z, r: how near, hold, q: whom he follows }
  goal(p) {
    const S = this.S, d = c => Math.hypot(c.x - p.x, c.z - p.z, 2 * (c.y - p.y)), to = (q, r, hold = 500) => ({ x: q.x, y: q.y, z: q.z, r, hold, q: q.id, tx: q.x, tz: q.z }), mine = this.has(p).length, a = this.ace(p.team), foe = this.ace(p.team ^ 1), fn = foe ? this.has(foe).length : 0; if (this.call) return this.call.p === p ? { x: p.x, y: p.y, z: p.z, r: 3, hold: 2500 } : to(this.call.p, this.call.p.team === p.team ? 4 : 2.5);
    if (mine && a && a !== p) return to(a, 1.2, 300); const L = this.c.filter(c => !c.by && (c.seen || d(c) < 14 || Math.random() < .12)).sort((x, y) => d(x) - d(y)); if (fn >= SHOW && Math.random() < .6) return to(foe, 3); const near = L.filter(c => !S.list.some(q => q !== p && q.bot && q.team === p.team && q.fl & 1 && q.goal?.c === c.i)); const c = near[0] || (Math.random() < .3 ? L[0] : null); if (c) return { x: c.x, y: c.y, z: c.z, r: 0, hold: 200, c: c.i };
    if (foe && Math.random() < .6) return to(foe, 4); if (a && a !== p && Math.random() < .5) return to(a, 5, 1500); return null
  }
  state() { return { c: this.c.map(c => [c.by, r2(c.x), r2(c.y), r2(c.z), c.seen ? 1 : 0]), call: this.call ? [this.call.p.id, Math.max(0, Math.round(this.call.end - this.S.t)), this.call.s] : 0 } }
}
