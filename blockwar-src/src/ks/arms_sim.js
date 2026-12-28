// Weapons one holds only for a while: the minigun of the heavy suit, the toy water gun. While they are on, the host decides what is in his hands
import { ST, src } from './list.js'; import { rayMap, rayBox } from '../map.js';
export const MINI = 4, WGUN = 5, WV = 21, WG = 13; // water: metres a second, fall
// where a shot of water ends if nobody is in the way
export function arcEnd(o, d) { let { x, y, z } = o, vx = d.x * WV, vy = d.y * WV, vz = d.z * WV; const h = .05; for (let t = 0; t < 2.4; t += h) { const dx = vx * h, dy = (vy - WG * h / 2) * h, dz = vz * h, l = Math.hypot(dx, dy, dz), k = rayMap({ x, y, z }, { x: dx / l, y: dy / l, z: dz / l }, l + .01), u = Math.min(1, k / l); x += dx * u; y += dy * u; z += dz * u; vy -= WG * h; if (k < l) break } return [x, y, z] }
export const forced = (K, p) => p.arm ? MINI : K.has(p, ST.water) ? WGUN : 0;
// is what he holds only lent to him? (the toy gun can also be his own, from the draw)
export const temp = p => p.gun === MINI || p.gun === WGUN && p.lucky !== WGUN;
export const sim = {
  arms: {
    tick(K, dt) {
      for (const p of K.S.list) { const f = forced(K, p); if (f) { if (!temp(p)) p.gun0 = p.gun; if (p.gun !== f) { p.gun = f; p.ammo = 40 } } else if (temp(p)) { p.gun = p.gun0 ?? 0; p.ammo = 10 } }
      if (!K.sq?.length || !(dt > 0)) return; const dmg = K.S.opt.wD || 4;
      K.sq = K.sq.filter(s => { let left = Math.min(dt, .2); while (left > 1e-4) { const h = Math.min(.03, left); left -= h; const dx = s.vx * h, dy = (s.vy - WG * h / 2) * h, dz = s.vz * h, l = Math.hypot(dx, dy, dz) || 1e-6, o = { x: s.x, y: s.y, z: s.z }, d = { x: dx / l, y: dy / l, z: dz / l }, k = rayMap(o, d, l); let q = null, b = Math.min(k, l); for (const f of K.S.list) { if (f.team === s.team || !(f.fl & 1)) continue; const c = f.fl & 2 ? 1.28 : 1.8, i = rayBox(o, d, { x0: f.x - .36, x1: f.x + .36, y0: f.y, y1: f.y + c, z0: f.z - .36, z1: f.z + .36 }, b); if (i >= 0 && i < b) { b = i; q = f } }
        if (q) { if (!(q.prot > K.t)) K.S.damage(q, s.p, dmg, false, WGUN); return false } if (k < l) return false; s.x += dx; s.y += dy; s.z += dz; s.vy -= WG * h } return (s.t -= dt) > 0 })
    },
    squirt(K, p, o, d) { const l = K.sq ||= []; if (l.length > 400) l.shift(); l.push({ p, team: p.team, x: o.x, y: o.y, z: o.z, vx: d.x * WV, vy: d.y * WV, vz: d.z * WV, t: 2.4 }); return arcEnd(o, d) },
    died(K, q) { if (temp(q)) q.gun = q.gun0 ?? 0 }, reset(K) { K.sq = []; for (const p of K.S.list) if (temp(p)) p.gun = p.gun0 ?? 0 }
  }
};
