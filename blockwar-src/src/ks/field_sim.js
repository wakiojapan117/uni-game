import { ST } from './list.js'; import { rayMap, BX, BZ } from '../map.js';
export const INK = { n: 24, w: .25, h: 2.8, life: 15, ms: 5000 }, STOP = 4000, WATER = 10000;
const ray = (x, y, z, a, b, c, m) => rayMap({ x, y, z }, { x: a, y: b, z: c }, m);
// The curtain follows the room: for each of its columns where it stands and how high it gets, null = a wall is there. Host and screens work it out from the same four numbers
export function cut(e) {
  const l = Array(INK.n).fill(null), sx = Math.cos(e.yaw), sz = -Math.sin(e.yaw), { x, z } = e, up = (px, y, pz) => Math.min(INK.h, ray(px, y + .05, pz, 0, 1, 0, INK.h) + .05), H0 = up(x, e.y, z);
  for (const s of [-1, 1]) { let px = x, pz = z, top = e.y + H0, step = INK.w / 2; for (let i = 0; i < INK.n / 2; i++) {
    if ([.4, 1.2, 2.1, 2.6].every(h => e.y + h >= top || ray(px, e.y + h, pz, sx * s, 0, sz * s, step) < step - .01)) break; px += sx * s * step; pz += sz * s * step; step = INK.w; if (Math.abs(px) > BX || Math.abs(pz) > BZ) break;
    let o, d = 0; for (const t of [top - .12, e.y + 2, e.y + 1.5, e.y + 1]) if (t < top && d < .3) d = ray(px, o = t, pz, 0, -1, 0, 6); if (d < .3) break; const y0 = Math.max(e.y - 1.5, o - d), y1 = y0 + Math.min(up(px, Math.max(y0, o - .1), pz) + Math.max(y0, o - .1) - y0, INK.h + Math.min(0, e.y - y0)); if (y1 - y0 < .4) break;
    l[INK.n / 2 + (s < 0 ? -1 - i : i)] = [y0 - e.y, y1 - y0]; top = Math.max(y1, e.y + 1.6) } }
  return l
}
// does the way from a to b go through the curtain? returns the column, -1 = no
const through = (e, ax, ay, az, bx, by, bz, body = 0) => {
  const fx = -Math.sin(e.yaw), fz = -Math.cos(e.yaw), p = (ax - e.x) * fx + (az - e.z) * fz, q = (bx - e.x) * fx + (bz - e.z) * fz; if (p === q || (p > 0) === (q > 0)) return -1;
  const k = p / (p - q), u = (ax + (bx - ax) * k - e.x) * -fz + (az + (bz - az) * k - e.z) * fx, y = ay + (by - ay) * k - e.y; for (const w of body ? [0, -.2, .2] : [0]) { const i = Math.floor((u + w) / INK.w + INK.n / 2), c = e.col[i]; if (c && y + body > c[0] && y < c[0] + c[1]) return i } return -1
};
const endStop = K => { const s = K.stop; if (!s) return; K.stop = null; for (const q of K.S.list) K.set(q, ST.stop, 0); if (K.ents.has(s.e.id)) K.del(s.e) };
export const sim = {
  ink: {
    use(K, p) {
      const fx = -Math.sin(p.yaw), fz = -Math.cos(p.yaw), free = Math.min(...[.5, 1.3].map(h => ray(p.x, p.y + h, p.z, fx, 0, fz, 3))), d = Math.min(2.5, free - .3); if (d < .8) return false;
      const x = p.x + fx * d, z = p.z + fz * d, y = p.y + 1.2 - ray(x, p.y + 1.2, z, 0, -1, 0, 9); if (p.y - y > 2.2 || Math.abs(x) > BX || Math.abs(z) > BZ) return false;
      const r = v => Math.round(v * 100) / 100, e = { x: r(x), y: r(y + .002), z: r(z), yaw: Math.round(Math.atan2(Math.sin(p.yaw), Math.cos(p.yaw)) * 1e4) / 1e4 }, col = cut(e); if (col.filter(c => c).length < 4) return false;
      const old = K.list('ink').filter(q => q.by === p.id); if (old.length > 1) K.del(old[0]); K.add('ink', p, { ...e, col, hx: 3, hy: 1.4, hard: false, until: K.t + INK.life * 1000, sv: INK.life * 10 })
    },
    tick(K) {
      const l = K.list('ink'); for (const e of l) e.sv = Math.min(INK.life * 10, Math.max(0, Math.ceil((e.until - K.t) / 100)));
      for (const q of K.S.list) { const o = q.inkAt; q.inkAt = q.fl & 1 ? [q.x, q.y, q.z, q.sp] : null; if (!l.length || !o || !q.inkAt || o[3] !== q.sp || Math.hypot(q.x - o[0], q.z - o[2]) > 3) continue;
        for (const e of l) { if (K.t - e.born < 250) continue; const i = through(e, o[0], o[1], o[2], q.x, q.y, q.z, 1.7); if (i < 0) continue; const foe = q.team !== e.team && !(q.prot > K.t); if (foe) { K.set(q, ST.ink, INK.ms); if (q.bot) { q.blind = Math.max(q.blind || 0, K.t + INK.ms - 500); q.foe = 0 } } K.say({ k: 'ksi', id: q.id, e: e.id, i, x: +q.x.toFixed(2), y: +q.y.toFixed(2), z: +q.z.toFixed(2), f: foe ? 1 : 0 }) } }
    },
    unseen(K, q, p) { for (const e of K.ents.values()) if (e.k === 'ink' && e.team !== p.team && through(e, p.x, p.y + 1.6, p.z, q.x, q.y + 1.35, q.z) >= 0) return true; return false }
  },
  stop: { // everybody but the user stands still. What already flies (grenades, missiles) goes on
    use(K, p) { if (K.stop) return false; const c = ray(p.x, p.y + 1, p.z, 0, 1, 0, 4) + 1; K.stop = { p, until: K.t + STOP, e: K.add('stop', p, { hard: false, hx: .1, hy: .1, y: p.y + Math.min(2.9, Math.max(2.1, c - .6)), sv: 200 }) } },
    tick(K) { const s = K.stop; if (!s) return; if (K.t >= s.until || !(s.p.fl & 1) || K.S.pl.get(s.p.id) !== s.p) return endStop(K); const { p, e } = s, left = s.until - K.t; for (const q of K.S.list) if (q !== p && q.fl & 1) K.set(q, ST.stop, left); const c = ray(p.x, p.y + 1, p.z, 0, 1, 0, 4) + 1; Object.assign(e, { x: p.x, z: p.z, yaw: p.yaw, y: p.y + Math.min(2.9, Math.max(2.1, c - .6)), sv: Math.min(200, Math.round(left / STOP * 200)) }) },
    dmg(K, q, p, n) { if (K.stop && q !== K.stop.p && q.team === K.stop.p.team) return 0 },
    reset(K) { K.stop = null }
  },
  water: { // K.wet[team]: until when the guns of this team are water guns
    use(K, p) { (K.wet ||= [0, 0])[p.team ^ 1] = K.t + WATER },
    tick(K) { if (K.wet) for (const q of K.S.list) { const l = K.wet[q.team] - K.t; if (l > 0 && q.fl & 1) K.set(q, ST.water, l) } },
    reset(K) { K.wet = null }
  }
};
