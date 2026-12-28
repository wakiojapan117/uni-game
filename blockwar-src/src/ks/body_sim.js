import { KS, KI, ST, src } from './list.js'; import { MAP, rayMap, solids, touching, BX, BZ } from '../map.js'; import * as nav from '../nav.js';
export const ARMOR = 30000, HP = 1000, CRATE = 10000, CLOAK = 6000, BACK = 250; // ms; BACK: from crate to man before he can shoot
// warp, ms after the key: the door is up, he is inside, he steps out at the other end, he stands, he is free. The exit is up 1 s before he comes out
export const WP = { up: 500, in: 1000, show: 400, out: 1400, stand: 1900, end: 3400 };
const cut = v => +v.toFixed(2), fwd = y => [-Math.sin(y), -Math.cos(y)];
let navOf = null; const ready = () => { if (!MAP.levels && navOf !== MAP) { nav.buildNav(); navOf = MAP } }; // maps with one floor have no graph of their own
// nearest place within 3 m where a man can stand; of floors above each other the lowest. The same on the host and for the marker on the map
export function spot(x, z) {
  if (!Number.isFinite(x) || !Number.isFinite(z) || Math.abs(x) > BX || Math.abs(z) > BZ) return null; ready(); let b = null, bd = 3;
  for (let i = -6; i <= 6; i++) for (let j = -6; j <= 6; j++) { const u = x + i / 2, v = z + j / 2; if (Math.abs(u) >= BX || Math.abs(v) >= BZ) continue; let n = -1; for (const c of nav.cellNodes(u, v)) if ((n < 0 || nav.ny[c] < nav.ny[n]) && !touching(nav.nx[c], nav.ny[c] + .02, nav.nz[c], 1.8)) n = c; if (n < 0) continue; const d = Math.hypot(nav.nx[n] - x, nav.nz[n] - z); if (d < bd) { bd = d; b = { x: nav.nx[n], y: nav.ny[n], z: nav.nz[n] } } } return b
}
const floor = (x, y, z) => y + 1 - rayMap({ x, y: y + 1, z }, { x: 0, y: -1, z: 0 }, 6), room = (x, y, z) => !touching(x, y + .3, z, 1.5) && Math.abs(floor(x, y, z) - y) < .45;
const TURN = [0, .4, -.4, .8, -.8, 1.2, -1.2, 1.6, -1.6, 2.1, -2.1, 2.6, -2.6, Math.PI];
function entry(p, y) { for (const k of TURN) { const yaw = p.yaw + k, [a, b] = fwd(yaw); if ([.4, .75, 1.1].every(l => room(p.x + a * l, y, p.z + b * l))) return { x: p.x + a * 1.1, y: Math.max(y, floor(p.x + a * 1.1, y, p.z + b * 1.1)), z: p.z + b * 1.1, yaw } } return null }
function exit(s) { let o = null, bs = -1; for (let i = 0; i < 16; i++) { const yaw = i * Math.PI / 8, [a, b] = fwd(yaw), x = s.x - a * .8, z = s.z - b * .8, v = Math.min(...[.5, 1, 1.5].map(h => rayMap({ x: s.x, y: s.y + h, z: s.z }, { x: a, y: 0, z: b }, 14))) + (room(x, s.y, z) ? 30 : 0); if (v > bs) { bs = v; o = { x, y: s.y, z, yaw } } } return o }
const open = (K, p, now) => { const c = p.bx; if (!c || c.off) return; K.set(p, ST.crate, 0); c.off = K.t + (now ? 0 : BACK); p.eq = c.eq }; // crate -> man
const drop = (K, p) => { for (const e of K.list('warp')) if (e.by === p.id) K.del(e, 'cut'); p.wp = null };
export const sim = {
  armor: {
    use(K, p) { if (p.arm) return false; p.arm = true; p.fix = true; p.maxHp = p.hp = K.S.opt.aH || HP; K.set(p, ST.armor, ARMOR) },
    tick(K) { for (const p of K.S.list) if (p.arm && !K.has(p, ST.armor)) { p.arm = p.fix = false; p.maxHp = 100; if (p.fl & 1) p.hp = Math.max(1, Math.min(100, p.hp)) } },
    dmg(K, q, p, n) { if (q.arm && n > 0) K.say({ k: 'ksy', id: q.id, c: 0, f: p?.id || 0 }) },
    born(K, p) { p.arm = false }, died(K, p) { p.arm = p.fix = false; p.maxHp = 100 }, reset(K) { for (const p of K.S.list) p.arm = false }
  },
  crate: {
    use(K, p) { if (p.bx || p.wp) return false; K.set(p, ST.cloak, 0); K.set(p, ST.crate, CRATE, Math.random() * 3 | 0); p.bx = { eq: p.eq, x: p.x, z: p.z, mv: K.t, off: 0 }; p.eq = { frag: 0, tac: 0 }; p.load = -1e6 },
    ctrl(K, p, m) { if (m.end) open(K, p) },
    // no shot leaves while p.load is far below zero (Sim.shot), whatever the other PC sends
    tick(K) { for (const p of K.S.list) { const c = p.bx; if (!c) continue; if (!c.off && !K.has(p, ST.crate)) open(K, p); if (c.off && K.t >= c.off) { p.bx = null; p.load = 3; continue } p.load = -1e6; if (Math.hypot(p.x - c.x, p.z - c.z) > .04) { c.x = p.x; c.z = p.z; c.mv = K.t } } },
    dmg(K, q, p, n) { if (n > 0) open(K, q) },
    unseen: (K, q, p) => !!q.bx && !q.bx.off && K.t - q.bx.mv > 400 && Math.hypot(q.x - p.x, q.y - p.y, q.z - p.z) > 3,
    born(K, p) { if (p.bx) { p.bx = null; p.load = 3 } }, died(K, p) { if (p.bx) { p.bx = null; p.load = 3 } }, reset(K) { for (const p of K.S.list) if (p.bx) { if (!p.bx.off) p.eq = p.bx.eq; p.bx = null; p.load = 3 } }
  },
  cloak: {
    use(K, p) { if (K.has(p, ST.cloak) || p.bx) return false; K.set(p, ST.cloak, CLOAK) },
    dmg(K, q, p, n) { if (n > 0 && K.has(q, ST.cloak)) K.say({ k: 'ksy', id: q.id, c: 1 }) },
    unseen: (K, q, p) => K.has(q, ST.cloak) && Math.hypot(q.x - p.x, q.y - p.y, q.z - p.z) > 5
  },
  warp: {
    use(K, p, m) {
      if (p.wp || p.bx) return false; const s = spot(m.x, m.z); if (!s) return false; const y = floor(p.x, p.y, p.z); if (p.y - y > 3) return false; const a = entry(p, y); if (!a) return false; const b = exit(s); K.set(p, ST.warp, WP.end);
      p.wp = { t: K.t, s: { x: p.x, y: p.y, z: p.z, yaw: p.yaw }, a, b, to: s, n: 0 }; p.fl = 33; K.add('warp', p, { ...a, sv: 0, hard: false, until: K.t + 1750 }); const P = o => [o.x, o.y, o.z, o.yaw || 0].map(cut); K.say({ k: 'ksw', id: p.id, t: Math.round(K.t), s: P(p.wp.s), a: P(a), b: P(b), to: P(s) })
    },
    tick(K) {
      for (const p of K.S.list) { const w = p.wp; if (!w) continue; if (!(p.fl & 1)) { drop(K, p); continue } const T = K.t - w.t, go = (a, b, u) => { u = Math.min(1, Math.max(0, u)); p.x = a.x + (b.x - a.x) * u; p.y = a.y + (b.y - a.y) * u; p.z = a.z + (b.z - a.z) * u };
        if (T >= WP.show && !w.n) { w.n = 1; K.add('warp', p, { ...w.b, sv: 1, hard: false, until: K.t + 2350 }) }
        if (T < WP.in) { p.yaw = w.a.yaw; if (T < WP.up) p.y += (w.a.y - p.y) * .3; else go({ ...w.s, y: w.a.y }, w.a, (T - WP.up) / (WP.in - WP.up)) }
        else { if (w.n < 2) { w.n = 2; K.tp(p, w.to.x, w.to.y, w.to.z, w.b.yaw) } go(w.b, w.to, (T - WP.out) / (WP.stand - WP.out)) }
        if (T >= WP.end) { Object.assign(p, w.to); p.wp = null } }
      for (const e of K.list('warp')) if (!K.S.pl.has(e.by)) K.del(e, 'cut')
    },
    dmg: (K, q, p, n) => { const w = q.wp, T = w && K.t - w.t; if (w && T > WP.in && T < WP.out) return 0 }, // between the doors he is nowhere
    unseen: (K, q) => { const w = q.wp, T = w && K.t - w.t; return !!w && T > WP.in && T < WP.out },
    born(K, p) { p.wp = null }, died(K, p) { if (p.wp) drop(K, p) }, reset(K) { for (const p of K.S.list) p.wp = null }
  }
};
