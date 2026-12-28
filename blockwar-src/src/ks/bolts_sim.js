// Guns whose shots fly: the blade launcher (records that bounce off three walls) and the ballistic knife. Every PC works out the same way from the same start, the host decides who is hit
import { rayMap, rayBox, solids, glass, glassHit, BX, BZ } from '../map.js';
export const DISC = 6, KNIFE = 7, TOY = 5, LUCK = 9, DV = 30, BV = 42, BOUNCE = 3; // LUCK: "random" in the choice of weapon, not a gun
const BG = 7, H = 1 / 60;
// which way does the surface face that a ray from outside met at p?
function normal(p, d) {
  if (p.y < .003 && d.y < 0) return ['y']; const e = .006, l = []; for (const k of solids) { if (k.inv || k.glass || p.x < k.x0 - e || p.x > k.x1 + e || p.y < k.y0 - e || p.y > k.y1 + e || p.z < k.z0 - e || p.z > k.z1 + e) continue; for (const a of ['x', 'y', 'z']) if (Math.abs(p[a] - k[a + (d[a] > 0 ? 0 : 1)]) < e) l.push([a, Math.abs(d[a])]) }
  return [...new Set(l.sort((a, b) => b[1] - a[1]).map(a => a[0]))]
}
// the whole way: pieces { t, x, y, z, vx, vy, vz } (seconds after the shot), end: when it is over, stuck: it stays in the wall
export function track(g, o, d, V = DV) {
  const s = [], p = { ...o }; let t = 0;
  if (g === DISC) { let v = { ...d }; for (let n = 0; n <= BOUNCE; n++) {
    const k = rayMap(p, v, 150); s.push({ t, ...p, vx: v.x * V, vy: v.y * V, vz: v.z * V }); t += k / V; if (t > 5 || k >= 150) return { s, end: Math.min(t, 5), stuck: false }; const q = { x: p.x + v.x * k, y: p.y + v.y * k, z: p.z + v.z * k }; if (n === BOUNCE) break;
    let w = null; for (const a of normal(q, v)) { const u = { ...v, [a]: -v[a] }, r = { x: q.x - v.x * .02, y: q.y - v.y * .02, z: q.z - v.z * .02 }; if (rayMap(r, u, .3) > .12) { w = [r, u]; break } } if (!w) w = [{ x: q.x - v.x * .02, y: q.y - v.y * .02, z: q.z - v.z * .02 }, { x: -v.x, y: -v.y, z: -v.z }]; Object.assign(p, w[0]); v = w[1] }
    return { s, end: t, stuck: false } }
  let vx = d.x * BV, vy = d.y * BV, vz = d.z * BV; for (let i = 0; i < 150; i++) { vy -= BG * H; const l = Math.hypot(vx, vy, vz), k = rayMap(p, { x: vx / l, y: vy / l, z: vz / l }, l * H + .1); s.push({ t, ...p, vx, vy, vz }); if (k < l * H + .1) return { s, end: t + Math.max(0, k - .1) / l, stuck: true }; p.x += vx * H; p.y += vy * H; p.z += vz * H; t += H } return { s, end: t, stuck: false }
}
// the start as it goes over the line: rounded on every PC before the way is worked out, or a corner could be met on one and missed on another
export const start = (o, d) => { const f = v => +v.toFixed(5), e = { x: f(d.x), y: f(d.y), z: f(d.z) }, l = Math.hypot(e.x, e.y, e.z) || 1; return [{ x: +o.x.toFixed(3), y: +o.y.toFixed(3), z: +o.z.toFixed(3) }, { x: f(e.x / l), y: f(e.y / l), z: f(e.z / l) }] };
export const piece = (f, t) => { let i = f.i || 0; while (i < f.s.length - 1 && f.s[i + 1].t <= t) i++; if (f.s[i].t > t) i = 0; return i };
export const place = (f, t) => { const i = piece(f, t), a = f.s[i], u = Math.max(0, Math.min(t, f.end) - a.t); return { x: a.x + a.vx * u, y: a.y + a.vy * u, z: a.z + a.vz * u, i } };
const r2 = v => Math.round(v * 100) / 100;
// how far along o + d * k is q's body, as the one who shot saw it? -1 = not met
const meets = (S, q, t, o, d, max, w) => { const [x, y, z, c, yw] = S.at(q, t); if (c === 2) { let b = -1; for (const l of [0, .5, .95, 1.35]) { const cx = x + Math.sin(yw) * l, cz = z + Math.cos(yw) * l, k = rayBox(o, d, { x0: cx - .26 - w, x1: cx + .26 + w, y0: y, y1: y + .5 + w, z0: cz - .26 - w, z1: cz + .26 + w }, max); if (k >= 0 && (b < 0 || k < b)) b = k } return b } return rayBox(o, d, { x0: x - .3 - w, x1: x + .3 + w, y0: y, y1: y + (c ? 1.28 : 1.8) + w, z0: z - .3 - w, z1: z + .3 + w }, max) };
export const sim = {
  bolts: {
    shoot(K, p, o, d, m, dmg) { // from Sim.shot, already checked
      const S = K.S, g = p.gun, back = p.bot ? 0 : Math.min(Math.max(0, K.t - (Number.isFinite(m.t) ? m.t : K.t)), S.opt.rewind + 80);
      if (m.sl && g === KNIFE) { let b = null, l = 2.5; for (const q of S.list) { if (q.team === p.team || !(q.fl & 1) || q.prot > K.t) continue; const [x, y, z, c] = S.at(q, K.t - back), dx = x - o.x, dz = z - o.z, n = Math.hypot(dx, dz), h = y + (c === 2 ? .3 : c ? .8 : 1.1); if (n > l || Math.abs(h - o.y) > 1.6 || n > .6 && (dx * d.x + dz * d.z) / n / (Math.hypot(d.x, d.z) || 1) < .6 || !S.clear([o.x, o.y, o.z], [x, h, z])) continue; l = n; b = q } K.say({ k: 'kswl', id: p.id }); if (b) S.damage(b, p, dmg, false, KNIFE); return }
      [o, d] = start(o, d); const V = g === DISC ? S.opt.dV || DV : BV, f = { ...track(g, o, d, V), id: K.boltN = (K.boltN || 0) % 60000 + 1, g, p, team: p.team, back, t0: K.t, u: 0, i: 0, dmg, seen: new Set() }; (K.bolts ||= []).push(f); if (K.bolts.length > 60) K.bolts.shift(); S.rec?.shot(p, 0, false);
      K.say({ k: 'kswf', id: p.id, f: f.id, n: Number.isInteger(m.n) ? m.n : 0, g, V, o: [o.x, o.y, o.z], d: [d.x, d.y, d.z], t: Math.round(K.t) })
    },
    tick(K) {
      const S = K.S; if (K.bolts?.length) K.bolts = K.bolts.filter(f => {
        const now = Math.min(f.end, (K.t - f.t0) / 1000); let g = 0; while (f.u < now - 1e-6 && g++ < 40) {
          f.i = piece(f, f.u + 1e-6); const a = f.s[f.i], to = Math.min(now, f.s[f.i + 1]?.t ?? f.end), v = Math.hypot(a.vx, a.vy, a.vz), o = place(f, f.u), d = { x: a.vx / v, y: a.vy / v, z: a.vz / v }, l = v * (to - f.u); f.u = Math.max(to, f.u + 1e-4); if (l < 1e-5) continue;
          if (glass.length) S.smash(glassHit(o, d, l)); const e = K.ray(f.p, o, d, l); if (e && !f.seen.has(e.e)) { f.seen.add(e.e); K.hit(e.e, f.p, f.dmg * 2) }
          const hits = []; for (const q of S.list) { if (q.team === f.team || !(q.fl & 1) || q.prot > K.t || f.seen.has(q)) continue; const k = meets(S, q, K.t - f.back, o, d, l, f.g === DISC ? .12 : .06); if (k >= 0 && k <= l) hits.push([k, q]) }
          for (const [k, q] of hits.sort((a, b) => a[0] - b[0])) { if (S.phase !== 'play') return false; f.seen.add(q); S.damage(q, f.p, f.dmg, false, f.g); if (f.g === KNIFE) { K.say({ k: 'kswe', f: f.id, x: r2(o.x + d.x * k), y: r2(o.y + d.y * k), z: r2(o.z + d.z * k) }); this.leave(K, f, { x: q.x, y: q.y + .12, z: q.z }, f.p.yaw, -1.2); return false } } // a record goes on through people
        }
        if (now < f.end) return true; if (f.stuck) { const o = place(f, f.end), a = f.s[f.s.length - 1]; this.leave(K, f, o, Math.atan2(-a.vx, -a.vz), Math.asin(a.vy / Math.hypot(a.vx, a.vy, a.vz))) } return false });
      for (const e of K.list('blade')) { const p = e.own; if (K.t - e.born > 350 && S.pl.get(e.by) === p && p.fl & 1 && Math.hypot(p.x - e.x, p.z - e.z) < 1.5 && e.y - p.y > -1.2 && e.y - p.y < 2.6) { K.del(e, 'pick'); K.tell(p, { k: 'kswp' }) } }
    },
    leave(K, f, o, yaw, pitch) { if (K.S.pl.get(f.p.id) !== f.p || Math.abs(o.x) > BX + 2 || Math.abs(o.z) > BZ + 2) return; const l = K.list('blade').filter(e => e.own === f.p); if (l.length > 3) K.del(l[0]); K.add('blade', f.p, { x: o.x, y: Math.max(.05, o.y), z: o.z, yaw, pitch, hard: false, hx: .1, hy: .1, own: f.p, until: K.t + 40000 }) },
    reset(K) { K.bolts = [] }
  }, blade: {} // a blade that lies or sticks somewhere
};
