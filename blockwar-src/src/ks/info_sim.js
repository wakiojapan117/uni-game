// uav, jam, radar: one entity per team carries the running time (sv = seconds left), so every screen knows it from the snapshot. flag: sv = returns left
import { KS, KI, ST, src } from './list.js'; import { rayMap, boxes, touching, BX, BZ, MAP } from '../map.js';
const DOWN = { x: 0, y: -1, z: 0 }; let topOf = null, top = 0;
const sky = () => { if (topOf !== MAP) { topOf = MAP; top = 0; for (const k of boxes) if (!k.inv && k.y1 > top && k.x1 > -BX && k.x0 < BX && k.z1 > -BZ && k.z0 < BZ) top = k.y1 } return top }; // highest thing on the map
const team = (K, id, p, o) => { const LIFE = 1000 * ({ uav: K.S.opt.kT, radar: K.S.opt.kR }[id] || 20); const e = K.list(id).find(e => e.team === p.team); if (e) { e.until = Math.min(K.t + 250000, e.until + LIFE); e.hp = e.max } else K.add(id, p, { until: K.t + LIFE, sv: LIFE / 1000, x: 0, z: 0, ...o }) }; // a second one makes the first last longer
const left = (K, e) => e.sv = Math.max(0, Math.min(255, Math.ceil((e.until - K.t) / 1000)));
// circle over the middle of the map; comes down out of the sky and climbs away at the end
const fly = (K, id, r, h, v, s) => { for (const e of K.list(id)) { left(K, e); const a = e.a0 + s * (K.t - e.born) / 1000 * v / r, k = Math.max(0, 1 - (K.t - e.born) / 2200, 1 - (e.until - K.t) / 2000); e.x = Math.cos(a) * r; e.z = Math.sin(a) * r; e.y = h + 45 * k * k; e.yaw = Math.atan2(s * Math.sin(a), -s * Math.cos(a)) } };
const orbit = f => Math.max(10, Math.min(BX, BZ) * f), start = () => Math.random() * 6.283;
const floor = (x, y, z) => y - rayMap({ x, y, z }, DOWN, 60);
const stands = (x, y, z) => Math.abs(x) < BX - .4 && Math.abs(z) < BZ - .4 && !touching(x, y + .004, z, 1.95);
export const sim = {
  uav: {
    use(K, p) { team(K, 'uav', p, { hp: K.S.opt.kU || 600, max: K.S.opt.kU || 600, hx: 2.4, hy: .9, a0: start(), y: 90 }) },
    tick(K) { fly(K, 'uav', orbit(.62), Math.max(26, sky() + 9), 9, 1) }
  },
  jam: { use(K, p) { team(K, 'jam', p, { hard: false, y: 100 }) }, tick(K) { for (const e of K.list('jam')) left(K, e) } },
  radar: {
    use(K, p) { team(K, 'radar', p, { hard: false, a0: start(), y: 110 }) },
    tick(K) { fly(K, 'radar', orbit(.95), Math.max(40, sky() + 22), 15, -1) }
  },
  flag: {
    use(K, p) {
      if (K.S.mode === 'snd') return false; const y0 = floor(p.x, p.y + .3, p.z); if (p.y - y0 > 1.6) return false; // in a jump it still counts from the floor below
      for (const d of [1.3, 1, .75]) {
        const x = p.x - Math.sin(p.yaw) * d, z = p.z - Math.cos(p.yaw) * d, y = floor(x, y0 + .9, z); if (Math.abs(y - y0) > .47 || !stands(x, y, z) || touching(x, y + .004, z, 2.35) || !K.S.clear([p.x, y0 + 1, p.z], [x, y + 1, z])) continue;
        if ([[-.3, -.3], [.3, -.3], [-.3, .3], [.3, .3]].some(([a, b]) => Math.abs(floor(x + a, y + .5, z + b) - y) > .12)) continue;
        for (const e of K.list('flag')) if (e.by === p.id && e.team === p.team) K.del(e, 'moved'); K.add('flag', p, { x, y, z, yaw: p.yaw, hp: 200, max: 200, hx: .35, hy: 1.1, sv: 5, until: K.t + (K.S.opt.kF || 30) * 1000, touch: 0 }); return true
      } return false
    },
    tick(K, dt) { for (const e of K.list('flag')) { e.pitch = Math.max(0, Math.ceil((e.until - K.t) / 1000)) / 100; /* seconds left; a flag does not lean, so its pitch is free to carry them */ const q = K.S.list.find(q => q.team !== e.team && q.fl & 1 && Math.hypot(q.x - e.x, q.z - e.z) < 1 && Math.abs(q.y - e.y) < 1.5); e.touch = q ? e.touch + dt : 0; if (e.touch >= .5) K.hit(e, q, e.hp) } },
    spawnAt(K, p) {
      if (K.S.mode === 'snd' || !p.atFlag) return null; const l = K.list('flag').filter(e => e.team === p.team && e.sv > 0 && e.until > K.t).reverse(); // the newest flag first
      for (const e of l) for (const r of [1.3, 1.9, 2.6, 3.4]) for (let i = 0; i < 12; i++) {
        const a = e.yaw + Math.PI + (i + 1 >> 1) * (i & 1 ? 1 : -1) * Math.PI / 6, sx = -Math.sin(a), sz = -Math.cos(a), x = e.x + sx * r, z = e.z + sz * r, y = floor(x, e.y + .9, z); // behind the flag first
        if (Math.abs(y - e.y) > .47 || !stands(x, y, z) || K.S.list.some(q => q !== p && q.fl & 1 && Math.hypot(q.x - x, q.z - z) < .85 && Math.abs(q.y - y) < 1.9)) continue;
        let ok = true; for (let s = .3; s < r && ok; s += .3) { const u = e.x + sx * s, w = e.z + sz * s, f = floor(u, e.y + .9, w); ok = Math.abs(f - e.y) < .47 && !touching(u, f + .004, w, 1.9) } if (!ok) continue; // one can walk there from the flag
        let yaw = e.yaw; for (const t of [0, .8, -.8, 1.6, -1.6, 2.4, -2.4, 3.14]) if (rayMap({ x, y: y + 1.5, z }, { x: -Math.sin(e.yaw + t), y: 0, z: -Math.cos(e.yaw + t) }, 5) >= 4) { yaw = Math.atan2(Math.sin(e.yaw + t), Math.cos(e.yaw + t)); break }
        if (--e.sv <= 0) K.del(e, 'used'); return { x, y: y + .002, z, yaw, camp: -1 }
      } return null
    }
  }
};
