// where the field ends for no visible reason: places people can stand whose next step is stopped by a tall invisible wall only (or by the limit of the field)
import { solids, BX, BZ, MAP } from './map.js'; import * as nav from './nav.js'; let last = null, res = [];
export function edges() {
  if (last === MAP) return res; last = MAP; res = []; if (!MAP.levels) return res; const { nx, nz, ny, N } = nav, tall = solids.filter(k => k.inv && k.y1 - k.y0 > 4), seen = solids.filter(k => !k.inv && k.y1 - k.y0 > .3), S = new Map(), C = new Map(), T = new Map();
  const put = (m, l) => { for (const k of l) { const i0 = Math.floor(k.x0 / 4), i1 = Math.floor(k.x1 / 4), j0 = Math.floor(k.z0 / 4), j1 = Math.floor(k.z1 / 4); if ((i1 - i0) * (j1 - j0) > 4000) continue; for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) { const q = i * 1000 + j; let a = m.get(q); if (!a) m.set(q, a = []); a.push(k) } } }, near = (m, x, z) => m.get(Math.floor(x / 4) * 1000 + Math.floor(z / 4)) || []; put(C, seen); put(T, tall);
  for (let n = 0; n < N; n++) for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
    const x = nx[n], z = nz[n], y = ny[n]; if (nav.link(n, x + dx * .5, z + dz * .5, true) >= 0) continue; let at = null; const ax = dx !== 0, d = dx + dz, p = ax ? x : z;
    for (const k of near(T, x + dx * .65, z + dz * .65)) { if (k.y0 > y + 1 || k.y1 < y + 3) continue; const f = ax ? (d > 0 ? k.x0 : k.x1) : d > 0 ? k.z0 : k.z1; if ((f - p) * d < -.01 || (f - p) * d > .95 || (ax ? z < k.z0 - .01 || z > k.z1 + .01 : x < k.x0 - .01 || x > k.x1 + .01)) continue; if (at === null || (f - at) * d < 0) at = f }
    const lim = (ax ? BX : BZ) * d; if (at === null && (lim - p) * d < .95) at = lim; if (at === null) continue;
    let wall = false; for (let s = .3; s <= 1.7 && !wall; s += .35) { const u = x + dx * s, v = z + dz * s; wall = near(C, u, v).some(k => u > k.x0 - .06 && u < k.x1 + .06 && v > k.z0 - .06 && v < k.z1 + .06 && k.y0 < y + .9 && k.y1 > y + .8) } if (wall) continue;
    const key = [ax ? 1 : 0, d, at.toFixed(2), Math.round(y * 4)].join(); let l = S.get(key); if (!l) S.set(key, l = { ax, s: d, at, y, l: [] }); l.l.push(ax ? z : x)
  }
  for (const g of S.values()) { g.l.sort((a, b) => a - b); let a = g.l[0], b = a; const end = () => { if (b - a >= .9) res.push({ ax: g.ax, s: g.s, at: g.at, y: g.y, a: a - .25, b: b + .25 }) }; for (const v of g.l) { if (v - b > .8) { end(); a = v } b = v } end() } return res
}
