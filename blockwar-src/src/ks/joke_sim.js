import { ST } from './list.js'; import { rayMap, rayBox, touching, glass, glassHit, BX, BZ } from '../map.js';
export const RARE = .03; // chance of the live broadcast (kind 5)
// kinds, sent as sv beside ST.stun: 1 breakdance, 2 photo, 3 bodybuilder, 4 robot, 5 star of the day (broadcast, always dance 6), 6 the new one
const V = 38, FALL = 5, MS = 5000, SHOW = 3000, STICK = 5000, PAD = .07, LIE = [[0, .21, .16, .6], [.48, .3, 0, .44], [.92, .26, 0, .38], [1.35, .22, 0, .32]];
const r2 = v => Math.round(v * 100) / 100, vec = a => Array.isArray(a) && a.length === 3 && a.every(Number.isFinite), on = K => (K.kjShow || 0) > K.t;
// does the way o + d * max meet q's body, as this thrower saw it? the boxes of Sim.shot, a little wider
function meets(S, q, t, o, d, max) {
  const [x, y, z, c, yw] = S.at(q, t), B = (cx, cz, w, lo, hi) => rayBox(o, d, { x0: cx - w - PAD, x1: cx + w + PAD, y0: y + lo - PAD, y1: y + hi + PAD, z0: cz - w - PAD, z1: cz + w + PAD }, max);
  if (c === 2) { let b = -1; for (const [l, w, lo, hi] of LIE) { const k = B(x + Math.sin(yw) * l, z + Math.cos(yw) * l, w, lo, hi); if (k >= 0 && (b < 0 || k < b)) b = k } return b }
  const h = c ? 1.28 : 1.8, a = B(x, z, .21, h - .42, h), b = B(x, z, .3, 0, h - .42); return a < 0 ? b : b < 0 ? a : Math.min(a, b)
}
// the direction with the most room for the camera; q's own front is preferred
function view(q) {
  let best = 0, dist = 0, bs = -1; const o = { x: q.x, y: q.y + 1.1, z: q.z }; for (let i = 0; i < 24; i++) { const a = q.yaw + Math.PI + i * Math.PI / 12; let l = 6.5; for (const e of [-.16, 0, .16]) for (const u of [0, .09]) { const n = Math.hypot(1, u); l = Math.min(l, rayMap(o, { x: Math.sin(a + e) / n, y: u / n, z: Math.cos(a + e) / n }, 6.5)) } const s = l + .8 * Math.cos(i * Math.PI / 12); if (s > bs) { bs = s; best = a; dist = l } }
  return [best, Math.max(.9, Math.min(5.6, dist - .4))]
}
function lock(K, p, ms) { const left = (p.sx?.[ST.stun] || 0) - K.t; if (left < ms) K.set(p, ST.stun, ms) }
function dance(K, q, by) {
  const S = K.S; let y = q.y, k; while (y > .06 && !(k = touching(q.x, y - .06, q.z, 1))) y -= .06; y = k ? Math.min(q.y, Math.max(y - .06, k.y1)) : y <= .06 ? 0 : y; if (q.y - y > .1) { if (q.bot) { q.y = y; q.vy = 0 } else K.tp(q, q.x, y, q.z) } // nobody dances in the air
  const f = sim.knife.force || (by?.kjStar ? 5 : 0); if (by && !by.full) by.kjStar = false; const kind = f || (Math.random() < RARE ? 5 : [1, 2, 3, 4, 6][Math.floor(Math.random() * 5)]), ms = kind === 5 ? 27000 : kind === 6 ? 28000 : MS; q.fl &= ~(2 | 4 | 8 | 16 | 128); K.set(q, ST.cloak, 0); K.set(q, ST.crate, 0); K.set(q, ST.stun, ms, kind); q.kj = { kind, end: K.t + ms };
  const m = { k: 'ksj', id: q.id, by: by.id, i: kind, t: Math.round(K.t), ms, x: r2(q.x), y: r2(q.y), z: r2(q.z) }; if (kind === 5) { K.kjShow = K.t + SHOW; const [a, l] = view(q); Object.assign(m, { a: r2(a), l: r2(l), sh: SHOW }); for (const p of S.list) if (p.fl & 1) lock(K, p, SHOW) } K.say(m)
}
export const sim = {
  knife: {
    force: 0, // tests: 1..5 = always this one
    use(K, p, m) {
      if (!vec(m.o) || !vec(m.d)) return false; const L = Math.hypot(...m.d); if (L < .01 || Math.hypot(m.o[0] - p.x, m.o[2] - p.z) > 3 || Math.abs(m.o[1] - p.y - 1.4) > 3 || Math.abs(m.o[0]) > BX || Math.abs(m.o[2]) > BZ) return false;
      const d = m.d.map(v => v / L), back = Math.min(Math.max(0, K.t - (Number.isFinite(m.t) ? m.t : K.t)), K.S.opt.rewind + 80);
      K.add('knife', p, { x: m.o[0], y: m.o[1], z: m.o[2], v: d.map(v => v * V), yaw: Math.atan2(-d[0], -d[2]), pitch: Math.asin(d[1]), hard: false, hx: .1, hy: .1, back, own: p, once: !!p.kjBack, until: K.t + 4000 }); p.kjBack = false; return true
    },
    tick(K, dt) {
      const S = K.S; for (const q of S.list) if (q.kj && q.kj.end <= K.t) { if (q.sv === q.kj.kind) q.sv = 0; q.kj = null }
      for (const e of K.list('knife')) {
        if (on(K)) { e.until += dt * 1000; continue } // the world waits during the broadcast
        if (e.sv) { const p = e.own; if (e.sv & 2 && S.pl.get(e.by) === p && p.fl & 1 && Math.hypot(p.x - e.x, p.z - e.z) < 1.5 && e.y - p.y > -1.5 && e.y - p.y < 3) { p.kjBack = true; K.del(e, 'pick'); K.give(p, 'knife') } continue }
        e.v[1] -= FALL * dt; const l = Math.hypot(...e.v), s = l * dt, d = { x: e.v[0] / l, y: e.v[1] / l, z: e.v[2] / l }, o = { x: e.x, y: e.y, z: e.z }; let k = Math.min(rayMap(o, d, s + .12)), hit = null; const wall = k < s + .12; if (!wall) k = s;
        for (const q of S.list) { if (q.team === e.team || !(q.fl & 1) || q.prot > K.t) continue; const h = meets(S, q, K.t - e.back, o, d, k); if (h >= 0 && h <= k) { k = h; hit = q } }
        if (glass.length) S.smash(glassHit(o, d, k)); e.pitch = Math.asin(d.y);
        if (hit) { Object.assign(e, { x: o.x + d.x * k, y: o.y + d.y * k, z: o.z + d.z * k }); K.del(e, 'hit'); K.tell(e.own, { k: 'ksh', x: r2(e.x), y: r2(e.y), z: r2(e.z), dead: 1 }); dance(K, hit, e.own); continue }
        if (wall) k = Math.max(0, k - .1); Object.assign(e, { x: o.x + d.x * k, y: Math.max(.03, o.y + d.y * k), z: o.z + d.z * k }); if (wall) { e.sv = e.once ? 1 : 3; e.until = K.t + STICK } else if (Math.abs(e.x) > BX + 5 || Math.abs(e.z) > BZ + 5) K.del(e)
      }
    },
    born(K, p) { p.kj = null; if (on(K)) K.set(p, ST.stun, K.kjShow - K.t) }, died(K, q) { q.kj = null; q.sv = 0; q.kjBack = false }, reset(K) { K.kjShow = 0; for (const p of K.S.list) { p.kj = null; p.kjBack = false; if (!p.full) p.kjStar = false } },
    dmg(K, q, p, n) { return on(K) ? 0 : n }
  }
};
