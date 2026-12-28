// The magazine on the floor: the first enemy who comes near and can see it squats down in front of it and is lost to the world for a while
import { ST } from './list.js'; import { touching } from '../map.js'; import { READ, SEE, GO } from './mag_pose.js';
const r2 = v => Math.round(v * 100) / 100, floor = (x, y, z, max = 6) => { let k; const y0 = y; while (y > .06 && y0 - y < max && !(k = touching(x, y - .06, z, .2))) y -= .06; return k ? Math.max(y - .06, k.y1) : y <= .06 ? 0 : null }, free = (x, y, z) => !touching(x, y + .05, z, 1.3);
const go = (K, q, x, y, z, yaw) => { if (q.bot) Object.assign(q, { x, y, z, yaw, vy: 0, node: -1, path: [], goal: null }); else K.tp(q, x, y, z, yaw) };
// a place in front of the magazine that he can walk to in a straight line; otherwise he stays where he is
function spot(q, e) { const l = Math.hypot(q.x - e.x, q.z - e.z) || 1, dx = (q.x - e.x) / l, dz = (q.z - e.z) / l, want = Math.min(l, .8), x = e.x + dx * want, z = e.z + dz * want; for (let i = 1; i <= 12; i++) { const u = i / 12, a = q.x + (x - q.x) * u, b = q.z + (z - q.z) * u, y = floor(a, q.y + .3, b, 1); if (y === null || Math.abs(y - q.y) > .4 || !free(a, y, b)) return [q.x, q.y, q.z] } return [x, floor(x, q.y + .3, z, 1), z] }
const freed = (K, q) => { q.mg = null; if (q.sv === READ) q.sv = 0 };
export const sim = {
  mag: {
    use(K, p) { // on the floor in front of the feet
      const S = K.S; let at = null; for (const l of [.9, .5, 0]) { const x = p.x - Math.sin(p.yaw) * l, z = p.z - Math.cos(p.yaw) * l, y = floor(x, p.y + .3, z); if (y !== null && Math.abs(y - p.y) < (l ? .5 : 6) && (!l || free(x, y, z))) { at = [x, y, z]; break } } if (!at) return false;
      const mine = K.list('mag').filter(e => e.by === p.id); if (mine.length > 1) K.del(mine[0]); K.add('mag', p, { x: at[0], y: at[1] + .01, z: at[2], yaw: p.yaw, hp: 40, max: 40, hx: .42, hy: .07, own: p, until: K.t + (S.opt.gL || 60) * 1000 }); return true
    },
    tick(K) {
      const S = K.S; for (const e of K.list('mag')) {
        if (e.q) { const q = e.q; if (S.pl.get(q.id) !== q || !(q.fl & 1) || q.mg?.e !== e) { K.del(e, 'done'); continue } continue } if (K.t - e.born < 900 || S.phase !== 'play') continue;
        let b = null, d = S.opt.gR || 5; for (const q of S.list) { if (q.team === e.team || !(q.fl & 1) || q.prot > K.t || K.locked(q) || q.mg) continue; const l = Math.hypot(q.x - e.x, q.z - e.z); if (l > d || Math.abs(q.y - e.y) > 1.5) continue; const h = q.fl & 2 ? 1 : 1.55; if (!S.clear([e.x, e.y + .25, e.z], [q.x, q.y + h, q.z]) || !S.clear([e.x, e.y + .25, e.z], [q.x, q.y + .7, q.z])) continue; d = l; b = q }
        if (!b) continue; const ms = GO * 1000 + (S.opt.gT || 4) * 1000, [x, y, z] = spot(b, e), far = Math.hypot(b.x - e.x, b.z - e.z) > .05, yaw = far ? Math.atan2(-(e.x - b.x), -(e.z - b.z)) : b.yaw; b.fl = b.fl & ~(4 | 8 | 16 | 128) | 2; K.set(b, ST.cloak, 0); K.set(b, ST.crate, 0); K.set(b, ST.stun, ms, READ); b.mg = { e, t: K.t, end: K.t + ms, a: [b.x, b.y, b.z], b: [x, y, z], yaw, there: false }; b.yaw = yaw; b.pitch = 0; e.q = b; e.sv = 1; e.yaw = yaw; e.until = K.t + ms + 1200;
        K.say({ k: 'ksgz', id: b.id, by: e.by, e: e.id, t: Math.round(K.t), ms, x: r2(e.x), y: r2(e.y), z: r2(e.z), a: b.mg.a.map(r2), b: b.mg.b.map(r2), yaw: +yaw.toFixed(3) })
      }
      for (const q of S.list) { const m = q.mg; if (!m) continue; if (K.t >= m.end || !(q.fl & 1) || q.sv !== READ || !K.has(q, ST.stun)) { if (q.fl & 1 && !m.there) go(K, q, ...m.b, m.yaw); freed(K, q); continue } const u = Math.min(1, Math.max(0, ((K.t - m.t) / 1000 - SEE) / (GO - SEE))); if (!m.there) { q.x = m.a[0] + (m.b[0] - m.a[0]) * u; q.y = m.a[1] + (m.b[1] - m.a[1]) * u; q.z = m.a[2] + (m.b[2] - m.a[2]) * u; if (u >= 1) { m.there = true; go(K, q, ...m.b, m.yaw) } } }
    },
    dead(K, e) { if (e.q) { const q = e.q; if (q.mg?.e === e) { if (!q.mg.there) go(K, q, q.x, q.y, q.z, q.mg.yaw); K.set(q, ST.stun, 0); freed(K, q) } } }, // shot to pieces: the spell is over
    died(K, q) { freed(K, q) }, born(K, p) { p.mg = null }, reset(K) { for (const p of K.S.list) p.mg = null }
  }
};
