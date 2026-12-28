// Car, missile, helicopter: what the host decides
import { KS, KI, ST, src } from './list.js'; import { rayMap, solids, touching, BX, BZ } from '../map.js';
const UP = { x: 0, y: 1, z: 0 }, num = (...a) => a.every(Number.isFinite), ang = a => Math.atan2(Math.sin(a), Math.cos(a)), own = (K, e) => K.S.pl.get(e.by) || null;
export const openSky = (x, y, z) => rayMap({ x, y, z }, UP, 60) >= 60;
const mine = (K, id, p) => { for (const e of K.ents.values()) if (e.k === id && e.by === p.id) return e; return null };
const at = e => [+e.x.toFixed(2), +e.y.toFixed(2), +e.z.toFixed(2)];

// ---- car
const CAR = { v: 9.5, life: 25000, h: .45 };
const puff = (K, e) => K.say({ k: 'ksd_puff', at: at(e) }); // a bang that hurts nobody
const rc = {
  use(K, p) {
    if (mine(K, 'rc', p)) return false; let s = null; const y = p.y + .02;
    for (const d of [1.5, 1.1, .8]) { for (const a of [0, .6, -.6, 1.2, -1.2, 2.2, -2.2, Math.PI]) { const x = p.x - Math.sin(p.yaw + a) * d, z = p.z - Math.cos(p.yaw + a) * d; if (Math.abs(x) < BX && Math.abs(z) < BZ && !touching(x, y, z, CAR.h) && K.S.clear([p.x, y + .4, p.z], [x, y + .4, z])) { s = [x, z]; break } } if (s) break }
    s ||= [p.x, p.z]; const e = K.add('rc', p, { x: s[0], y, z: s[1], yaw: p.yaw, hp: 60, max: 60, hx: .42, hy: .34, until: K.t + CAR.life, bud: 1.5, up: 1, at: K.t, px: p.x, pz: p.z });
    K.tell(p, { k: 'ksd_rc', id: e.id, x: e.x, y: e.y, z: e.z, yaw: e.yaw, ms: CAR.life })
  },
  ctrl(K, p, m) {
    const e = mine(K, 'rc', p); if (!e || !(p.fl & 1) || K.S.phase !== 'play') return;
    if (num(m.x, m.y, m.z, m.yaw)) {
      const dt = Math.max(0, K.t - e.at) / 1000, c = K.S, l = Math.hypot(m.x - e.x, m.z - e.z), dy = m.y - e.y, Y = Math.max(m.y, e.y) + .22; e.at = K.t; e.bud = Math.min(3.5, e.bud + (CAR.v + 1.5) * dt); e.up = Math.min(1.5, e.up + 7 * dt);
      // enough budget for the way, nothing solid at the new place, and a free line up, across and down again
      if (l <= e.bud && dy <= e.up && Math.abs(m.x) < BX && Math.abs(m.z) < BZ && m.y > -.01 && !touching(m.x, m.y + .03, m.z, .3) && c.clear([e.x, e.y + .2, e.z], [e.x, Y, e.z]) && c.clear([e.x, Y, e.z], [m.x, Y, m.z]) && c.clear([m.x, Y, m.z], [m.x, m.y + .2, m.z])) { e.bud -= l; if (dy > 0) e.up -= dy; e.x = m.x; e.y = m.y; e.z = m.z; e.yaw = ang(m.yaw) }
      else if (K.t - (e.fix || 0) > 200) { e.fix = K.t; K.tell(p, { k: 'ksd_fix', id: e.id, x: e.x, y: e.y, z: e.z }) }
    }
    if (m.go) { K.boom(e, p, 'rc', { r: 5, full: 2.6 }); K.del(e, 'boom') }
  },
  end(K, e) { K.boom(e, own(K, e), 'rc', { r: 5, full: 2.6, team: e.team }) },
  dead(K, e) { K.boom(e, own(K, e), 'rc', { r: 2.6, full: .8, dmg: 60, team: e.team }) },
  died(K, q) { const e = mine(K, 'rc', q); if (e) { puff(K, e); K.del(e, 'off') } },
  tick(K) { for (const e of K.list('rc')) { const p = own(K, e); if (!p || Math.hypot(p.x - e.px, p.z - e.pz) > 2) { puff(K, e); K.del(e, 'off') } } }, // left the match, or walks while he should drive
  power(K, p, n) { return mine(K, 'rc', p) || mine(K, 'missile', p)?.ok ? 0 : n }
};

// ---- missile
const MS = { v: 20, fast: 44, high: 70, flat: -.55, turn: 3.4, rim: 1, out: 12 };
// the flattest a missile may point here: never flatter than MS.flat, and always so steep that it comes down inside the map (plus a small rim)
export const steep = (x, y, z, yaw) => { const dx = -Math.sin(yaw), dz = -Math.cos(yaw), l = Math.min(dx > 0 ? (BX + MS.rim - x) / dx : dx < 0 ? (-BX - MS.rim - x) / dx : 1e9, dz > 0 ? (BZ + MS.rim - z) / dz : dz < 0 ? (-BZ - MS.rim - z) / dz : 1e9); return Math.min(MS.flat, -Math.atan2(Math.max(1, y), Math.max(.5, l))) };
export const press = (e, dt) => { const m = Math.max(-1.55, steep(e.x, e.y, e.z, e.yaw)); if (e.pitch > m) e.pitch = Math.max(m, e.pitch - MS.turn * dt) }; // the nose is pushed down, not snapped
const missile = {
  use(K, p) {
    if (mine(K, 'missile', p)) return false; const x = p.x * .8, z = p.z * .8, yaw = Math.hypot(x, z) < 6 ? p.yaw : Math.atan2(x, z);
    const e = K.add('missile', p, { x, z, y: p.y + MS.high, yaw, pitch: -1.2, hard: false, hx: .3, hy: .3, ok: true, until: K.t + 12000, px: p.x, pz: p.z });
    K.tell(p, { k: 'ksd_ms', id: e.id, x, y: e.y, z, yaw, pitch: e.pitch })
  },
  ctrl(K, p, m) { const e = mine(K, 'missile', p); if (!e?.ok || !(p.fl & 1) || !num(m.yaw, m.pitch)) return; e.yaw = ang(m.yaw); e.pitch = Math.max(-1.55, Math.min(MS.flat, m.pitch)); e.fast = !!m.b },
  died(K, q) { const e = mine(K, 'missile', q); if (e) e.ok = false },
  end(K, e) { missile.hitAt(K, e) },
  hitAt(K, e) { K.boom({ x: e.x, y: e.y - .1, z: e.z }, own(K, e), 'missile', { r: 7, full: 3, dmg: 140, team: e.team }) },
  tick(K, dt) {
    for (const e of K.list('missile')) {
      const p = own(K, e); if (!p || Math.hypot(p.x - e.px, p.z - e.pz) > 2) e.ok = false; e.v = (e.v || MS.v) + ((e.fast ? MS.fast : MS.v) - (e.v || MS.v)) * Math.min(1, dt * 7);
      press(e, dt); if (Math.abs(e.x) > BX + MS.out || Math.abs(e.z) > BZ + MS.out) { missile.hitAt(K, e); if (p) K.tell(p, { k: 'ksd_out' }); K.del(e, 'boom'); continue } // too far outside: it blows itself up
      const c = Math.cos(e.pitch), d = { x: -Math.sin(e.yaw) * c, y: Math.sin(e.pitch), z: -Math.cos(e.yaw) * c }, s = e.v * dt, k = rayMap(e, d, s + .4), g = k < s + .4 ? Math.max(0, k - .35) : s; e.x += d.x * g; e.y += d.y * g; e.z += d.z * g;
      if (k < s + .4) { missile.hitAt(K, e); K.del(e, 'boom') }
    }
  }
};

// ---- helicopter
const HL = { come: 3600, stay: 30000, go: 4200, v: 8.5, dmg: 22, gap: 90, n: 9, pause: 650, range: 65 };
const spot = (e, a) => [Math.cos(a) * e.rx, Math.sin(a) * e.rz], ez = u => u * u * (3 - 2 * u);
const seen = (K, e, q) => { // is q a target now?
  if (!(q.fl & 1) || q.team === e.team || q.prot > K.t || K.has(q, ST.cloak)) return false; const o = q.H[0]; q.hv = o && K.t > o[0] ? Math.hypot(q.x - o[1], q.z - o[3]) / (K.t - o[0]) * 1000 : 0; if (K.has(q, ST.crate) && q.hv < .4) return false;
  const h = q.fl & 2 ? .7 : 1.2, m = [e.x - Math.sin(e.yaw) * 1.6, e.y + .1, e.z - Math.cos(e.yaw) * 1.6], c = [q.x, q.y + h, q.z]; return Math.hypot(m[0] - c[0], m[1] - c[1], m[2] - c[2]) < HL.range && [[0, 0], [.6, 0], [-.6, 0], [0, .6], [0, -.6]].every(([a, b]) => openSky(q.x + a, q.y + 1.85, q.z + b)) && K.S.clear(m, c) && !(K.S.smokes.length && K.S.foggy(m, c))
};
const heli = {
  use(K, p) {
    const rx = Math.max(9, BX * .55), rz = Math.max(9, BZ * .55); let top = 0; for (let i = 0; i < 72; i++) { const a = i / 72 * Math.PI * 2; for (const k of [.88, 1, 1.12]) top = Math.max(top, 119 - rayMap({ x: Math.cos(a) * rx * k, y: 119, z: Math.sin(a) * rz * k }, { x: 0, y: -1, z: 0 }, 119)) }
    const a = Math.atan2(p.z / rz, p.x / rx) + Math.PI * (K.list('heli').length % 2), [x, z] = [Math.cos(a), Math.sin(a)], q = { rx, rz, h: Math.max(21, top + 5) }, fx = x * (rx + 60), fz = z * (rz + 60);
    K.add('heli', p, { ...q, a, fx, fz, x: fx, z: fz, y: q.h + 40, yaw: Math.atan2(x, z), hp: K.S.opt.hH || 2500, max: K.S.opt.hH || 2500, hx: 1.7, hy: 1.3, until: K.t + HL.come + HL.stay + HL.go, vx: 0, vz: 0, tg: 0, see: 0, shots: 0, nx: 0, pick: 0 })
  },
  tick(K, dt) {
    if (!(dt > 0)) return; // two ticks in the same millisecond happen
    for (const e of K.list('heli')) {
      const age = K.t - e.born, busy = e.tg && age > HL.come; let q = e.tg && K.S.pl.get(e.tg); const k = busy ? .45 : 1; e.w = (e.w ?? 1) + (k - (e.w ?? 1)) * Math.min(1, dt * 1.6); const c = Math.cos(e.a), s = Math.sin(e.a); e.a += HL.v * e.w * dt / Math.hypot(s * e.rx, c * e.rz);
      let [x, z] = spot(e, e.a), y = e.h + Math.sin(K.t / 1300) * .5; if (age < HL.come) { const u = ez(age / HL.come); x = e.fx + (x - e.fx) * u; z = e.fz + (z - e.fz) * u; y = e.h + 40 * (1 - u) ** 1.5 } const out = age - HL.come - HL.stay; if (out > 0) { const u = (out / HL.go) ** 2; if (!e.lx) { const l = Math.hypot(x, z) || 1; e.lx = x + x / l * 75; e.lz = z + z / l * 75 } x += (e.lx - x) * u; z += (e.lz - z) * u; y += 45 * u }
      const vx = (x - e.x) / dt, vz = (z - e.z) / dt, sm = Math.min(1, dt * 5); e.vx += (vx - e.vx) * sm; e.vz += (vz - e.vz) * sm; e.x = x; e.y = y; e.z = z; const v = Math.hypot(e.vx, e.vz);
      let to = Math.atan2(-e.vx, -e.vz); if (q && out < 0) { const t = Math.atan2(-(q.x - e.x), -(q.z - e.z)); to += Math.max(-1.3, Math.min(1.3, ang(t - to))) } e.yaw = ang(e.yaw + Math.max(-1.7 * dt, Math.min(1.7 * dt, ang(to - e.yaw)))); e.pitch += (-Math.min(.34, .05 + v * .014) - e.pitch) * Math.min(1, dt * 2.5);
      if (age < HL.come - 600 || out > 0) { e.tg = e.sv = 0; continue }
      if (K.t > e.pick) { // keep the target while it can be seen, otherwise the nearest one
        e.pick = K.t + 180; if (q && seen(K, e, q)) e.last = K.t; else if (!q || !(q.fl & 1) || K.t - e.last > 700) { let b = null, bd = 1e9; for (const f of K.foes(e.team)) { const d = Math.hypot(f.x - e.x, f.z - e.z) + Math.random() * 14; if (d < bd && seen(K, e, f)) { bd = d; b = f } } e.tg = b?.id || 0; q = b; e.last = K.t; if (b) { e.shots = 0; e.nx = K.t + 550 + Math.random() * 300 } } e.sv = e.tg & 255
      }
      if (q && K.t >= e.nx && Math.abs(ang(Math.atan2(-(q.x - e.x), -(q.z - e.z)) - e.yaw)) < 1.5) { if (!seen(K, e, q)) { e.nx = K.t + 150; e.shots = 0; continue } /* under a roof or behind a wall: not one more shot */ e.nx = Math.max(e.nx + HL.gap, K.t); if (++e.shots >= HL.n) { e.shots = 0; e.nx = K.t + HL.pause + Math.random() * 300 } heli.fire(K, e, q) }
    }
  },
  fire(K, e, q) {
    const o = [e.x - Math.sin(e.yaw) * 1.6, e.y + .1, e.z - Math.cos(e.yaw) * 1.6], h = q.fl & 2 ? .7 : 1.2, l = Math.hypot(q.x - o[0], q.z - o[2]), run = Math.min(1, (q.hv || 0) / 5), hit = Math.random() < (.44 - .16 * run) * (l > 35 ? .8 : 1) && seen(K, e, q), g = hit ? .12 : .5 + Math.random() * 1.6, a = Math.random() * 6.28;
    const t = [q.x + Math.cos(a) * g, q.y + (hit ? h : .1), q.z + Math.sin(a) * g], d = t.map((v, i) => v - o[i]), L = Math.hypot(...d), r = hit ? L : rayMap({ x: o[0], y: o[1], z: o[2] }, { x: d[0] / L, y: d[1] / L, z: d[2] / L }, L + 6);
    K.say({ k: 'ksd_f', i: e.id, e: d.map((v, i) => +(o[i] + v / L * r).toFixed(2)), h: hit ? 1 : 0 }); if (hit) K.hurt(q, own(K, e), K.S.opt.hD || HL.dmg, 'heli')
  }
};
export const sim = { rc, missile, heli };
