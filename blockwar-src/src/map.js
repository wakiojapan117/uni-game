// World data and the physics everybody shares. Units: metres. The maps themselves are in maps/*.js.
import { MAPS } from './maps/index.js'; import { hash, vn, fbm } from './noise.js'; export { hash, vn, fbm, MAPS };
export let BX = 25, BZ = 37, MAP = null, ground = null;
export const boxes = [];
const C = { wht: 0xcfd6dd, dk: 0x262c35, met: 0x59636f, org: 0xe8662a, org2: 0xb84a1c, teal: 0x1f8f96, teal2: 0x176c74, snow: 0xeef3fa, wood: 0x9a6b42, wood2: 0x6f4a2c, win: 0xffc46b, conc: 0x7b8591, red: 0xff4030 };
export function b(x0, y0, z0, w, h, l, c, o = {}) { boxes.push({ x0, y0, z0, x1: x0 + w, y1: y0 + h, z1: z0 + l, c, e: o.e || 0, nc: !!o.nc, inv: !!o.inv, ...(o.hid && { hid: true }), ...(o.glass && { glass: true }), ...(o.flat && { flat: true }), top: o.top, seg: o.seg, nb: o.nb }); }
function sym(f) { const s = boxes.length; f(); for (const k of boxes.slice(s)) boxes.push({ ...k, x0: -k.x1, x1: -k.x0, z0: -k.z1, z1: -k.z0 }); }
const nc = { nc: 1 };
function container(x, y, z, w, l, c1, c2) {
  const H = 2.6; b(x, y, z, w, H - .1, l, c1); b(x - .06, y + H - .1, z - .06, w + .12, .1, l + .12, C.snow);
  const p = .05;
  for (let k = .25; k < l - .3; k += .5) { b(x - p, y + .15, z + k, p, H - .4, .25, c2, nc); b(x + w, y + .15, z + k, p, H - .4, .25, c2, nc) }
  for (let k = .25; k < w - .3; k += .5) { b(x + k, y + .15, z - p, .25, H - .4, p, c2, nc); b(x + k, y + .15, z + l, .25, H - .4, p, c2, nc) }
}
function crate(x, y, z, s) {
  b(x, y, z, s, s, s, C.wood); const t = .13, p = .03, q = s - t;
  for (const i of [0, 1]) for (const j of [0, 1]) {
    b(x - p + i * (q + p * 2), y + j * q, z - p, t, t, s + 2 * p, C.wood2, nc); b(x - p + i * (q + p * 2), y, z - p + j * (q + p * 2), t, s, t, C.wood2, nc); b(x - p, y + j * q, z - p + i * (q + p * 2), s + 2 * p, t, t, C.wood2, nc)
  }
}
function block(x, z, w, l, h) { b(x, 0, z, w, h - .08, l, C.conc); b(x - .03, h - .08, z - .03, w + .06, .08, l + .06, C.snow) }

// --- the chosen map. setMap() swaps the shared arrays in place, so importers never have to fetch them again ---
export const solids = [], flags = [], sites = [], spawns = [[], []], lamps = [], steam = [], onMap = []; // onMap: things to recompute after a change
const built = new Map(), put = (a, l) => { a.length = 0; for (const k of l) a.push(k) };
const kit = { b, sym, container, crate, block, C, hash, fbm, lamp: (x, y, z, power = 1) => lamps.push([x, y, z, power]), steam: (x, y, z, r = 1) => steam.push([x, y, z, r]) };
export function setMap(id) {
  const m = typeof id === 'string' ? MAPS.find(m => m.id === id) : id; if (!m || m === MAP) return false; id = m.id; MAP = m; BX = m.BX; BZ = m.BZ; ground = m.ground; let q = built.get(id);
  if (!q) { boxes.length = lamps.length = steam.length = 0; m.build(kit); steam.push(...m.look?.steam || []); built.set(id, q = [[...boxes], [...lamps], [...steam]]) }
  put(boxes, q[0]); put(lamps, q[1]); put(steam, q[2]); put(solids, boxes.filter(k => !k.nc)); put(flags, m.flags); put(sites, m.sites); put(spawns, m.spawns || m.start.map(i => m.camps[i].points)); for (const f of onMap) f(); return true
}
setMap(MAPS.some(m => m.id === 'port') ? 'port' : MAPS[0].id);
export function hill(x, z) { const d = Math.max(Math.abs(x) - BX - 1, Math.abs(z) - BZ - 1); if (d < 0) return 0; const m = Math.min(1.7, d / 32); return 1 + d * .05 + m * (7 + 34 * Math.pow(fbm(x * .035 + 9, z * .035 + 5, 9), 1.6)) * (d > 8 ? 1 : d / 8) }

// --- shared collision and rays ---
export const R = .32;
// is somebody at p inside the area of a flag or a bomb site? A plain one is a circle of radius d; "zone" gives another shape: part of a ring round (x, z), angles in degrees, 90 = towards +z
export const inZone = (p, o, d) => { const q = o.zone; if (!q) return Math.hypot(p.x - o.x, p.z - o.z) < d; const r = Math.hypot(p.x - q.x, p.z - q.z); if (r < (q.r0 || 0) || r > q.r1) return false; if (q.a0 === undefined) return true; const a = Math.atan2(p.z - q.z, p.x - q.x) * 57.29578; return a >= q.a0 && a <= q.a1 };
// Round things (MAP.round = { x, z, r, l: [{ r0, r1, y0, y1, a?, w? }] }): for a body whose middle is within r of (x, z) the square teeth of the shared boxes do not count, true circles do.
// Bullets and the bots' walk graph still use the boxes. a, w: middle and half width of an arc in radians
let rnd = null; onMap.push(() => { rnd = MAP.round || null; if (!rnd) return; rnd.l.sort((a, b) => b.y1 - a.y1); for (const k of solids) k.rz = !rnd.keep?.(k) && Math.hypot(Math.max(k.x0 - rnd.x, 0, rnd.x - k.x1), Math.max(k.z0 - rnd.z, 0, rnd.z - k.z1)) < rnd.r + R });
const inR = (x, z) => rnd && Math.hypot(x - rnd.x, z - rnd.z) < rnd.r;
// how far (x, z) is from round thing k, and the way out of it
function gap(k, x, z) { let dx = x - rnd.x, dz = z - rnd.z; const l = Math.hypot(dx, dz) || 1e-6, a = Math.atan2(dz, dx); if (k.a !== undefined) { let q = a - k.a; q = Math.atan2(Math.sin(q), Math.cos(q)); if (Math.abs(q) > k.w) { const e = k.a + Math.sign(q) * k.w, c = Math.cos(e), s = Math.sin(e), m = Math.min(k.r1, Math.max(k.r0, dx * c + dz * s)), u = dx - c * m, w = dz - s * m, d = Math.hypot(u, w) || 1e-6; return [d, u / d, w / d] } } dx /= l; dz /= l; const o = l - k.r1, i = k.r0 - l; return k.r0 > 0 && i > o ? [i, -dx, -dz] : [o, dx, dz] }
const touchR = (x, y, z, h) => { for (const k of rnd.l) if (y + h > k.y0 && y + .002 < k.y1 && gap(k, x, z)[0] < R) return k; return null };
function touchB(x, y, z, h) { const q = inR(x, z); for (const k of solids) if (x + R > k.x0 && x - R < k.x1 && z + R > k.z0 && z - R < k.z1 && y + h > k.y0 && y + .002 < k.y1 && !(q && k.rz)) return k; return null }
export function touching(x, y, z, h) { return touchB(x, y, z, h) || (inR(x, z) ? touchR(x, y, z, h) : null) }
export function move(p, v, dt, h) { // p feet position, v velocity; returns grounded
  const n = Math.max(1, Math.ceil(Math.hypot(v.x, v.y, v.z) * dt / .2)); dt /= n; let gr = false;
  for (let i = 0; i < n; i++) {
    const X0 = p.x, Z0 = p.z; for (const a of ['x', 'z']) {
      if (!v[a]) continue; const o = p[a]; p[a] += v[a] * dt; let k = touchB(p.x, p.y, p.z, h);
      if (k) { let top = k.y1, q; /* a step may be made of several thin layers: go on to the highest one within reach */ while (top - p.y < .46 && (q = touching(p.x, top + .003, p.z, h)) && q.y1 > top) top = q.y1; const up = top - p.y; if (up > 0 && up < .46 && v.y <= .01 && !touching(p.x, top + .003, p.z, h)) p.y = top + .003; else { p[a] = o; /* a corner that a small step to one side would pass (slanted walls are made of .25 m teeth): slide round it instead of stopping dead */ const c = a === 'x' ? 'z' : 'x', w = p[c], f = v[a] * dt, g = v[c] * dt, at = (i, j) => { p[a] = i; p[c] = j; return !touching(p.x, p.y, p.z, h) }; if (v.y < .01) { const back = Math.abs(g) < Math.abs(f); /* against the own way only when it is the smaller part, or two corners would throw you to and fro */ let q = null; for (const e of [.05, .1, .18, .27]) { for (const s of g < 0 ? [-e, e] : [e, -e]) if ((s * g >= 0 || back) && at(o, w + s) && at(o + f, w + s)) { q = e < .11 ? [o + f, w + s] : [o, w + Math.sign(s) * Math.min(e, Math.abs(f))]; break } if (q) break } if (!q || !at(...q)) { p[a] = o; p[c] = w } } } }
    }
    if (inR(p.x, p.z)) { // round things: step up or be pushed straight out, which makes one slide along them
      let k, c = 0; for (; c < 6 && (k = touchR(p.x, p.y, p.z, h)); c++) { const up = k.y1 - p.y; if (up < .46 && v.y <= .01 && !touching(p.x, k.y1 + .003, p.z, h)) { p.y = k.y1 + .003; continue } const [d, a, b] = gap(k, p.x, p.z), e = R - d + .001; p.x += a * e; p.z += b * e } if (c === 6 || touchB(p.x, p.y, p.z, h)) { p.x = X0; p.z = Z0 }
    }
    const o = p.y; p.y += v.y * dt; const k = touching(p.x, p.y, p.z, h);
    if (p.y <= 0) { p.y = 0; v.y = 0; gr = true } else if (k) { if (v.y <= 0) { p.y = Math.min(o, k.y1 + .001); if (touching(p.x, p.y, p.z, h)) p.y = o; gr = true } else p.y = o; v.y = 0 }
  }
  return gr;
}
export function rayBox(o, d, k, max) { let t0 = 0, t1 = max; for (const a of ['x', 'y', 'z']) { const i = 1 / (d[a] || 1e-9); let p = (k[a + 0] - o[a]) * i, q = (k[a + 1] - o[a]) * i; if (p > q) { const s = p; p = q; q = s } if (p > t0) t0 = p; if (q < t1) t1 = q; if (t0 > t1) return -1 } return t0 }
// rays: the solids are sorted into 4 m columns, so a ray only meets the boxes on its way; same result as testing all of them
let col = null, cw = 0, ch = 0, cn = -1, mark = 0; const big = []; onMap.push(() => { col = null });
function columns() { cw = Math.ceil((BX + 2) / 2); ch = Math.ceil((BZ + 2) / 2); cn = solids.length; col = Array.from({ length: cw * ch }, () => []); big.length = 0; for (const k of solids) { if (k.inv || k.glass) continue; k.mk = 0; const i0 = Math.floor((k.x0 + BX + 2) / 4), i1 = Math.floor((k.x1 + BX + 2) / 4), j0 = Math.floor((k.z0 + BZ + 2) / 4), j1 = Math.floor((k.z1 + BZ + 2) / 4); if (i0 < 0 || j0 < 0 || i1 >= cw || j1 >= ch) { big.push(k); continue } for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) col[j * cw + i].push(k) } }
export function rayMap(o, d, max = 200) {
  let t = max; if (d.y < 0) { const q = -o.y / d.y; if (q < t) t = q } if (solids.length < 80) { for (const k of solids) { if (k.inv || k.glass) continue; const q = rayBox(o, d, k, t); if (q >= 0 && q < t) t = q } return t }
  if (!col || cn !== solids.length) columns(); mark++; for (const k of big) { const q = rayBox(o, d, k, t); if (q >= 0 && q < t) t = q }
  let i = Math.floor((o.x + BX + 2) / 4), j = Math.floor((o.z + BZ + 2) / 4); const si = d.x < 0 ? -1 : 1, sj = d.z < 0 ? -1 : 1, di = Math.abs(4 / (d.x || 1e-9)), dj = Math.abs(4 / (d.z || 1e-9)); let ti = ((i + (si > 0)) * 4 - BX - 2 - o.x) / (d.x || 1e-9), tj = ((j + (sj > 0)) * 4 - BZ - 2 - o.z) / (d.z || 1e-9), at = 0;
  for (let n = 0; n < 200 && at <= t; n++) { if (i >= 0 && j >= 0 && i < cw && j < ch) for (const k of col[j * cw + i]) { if (k.mk === mark) continue; k.mk = mark; const q = rayBox(o, d, k, t); if (q >= 0 && q < t) t = q } else if (si > 0 && i >= cw || si < 0 && i < 0 || sj > 0 && j >= ch || sj < 0 && j < 0) break; if (ti < tj) { at = ti; ti += di; i += si } else { at = tj; tj += dj; j += sj } }
  return t
}

// --- panes of glass: people and grenades stop at them, eyes and bullets go through, the first bullet breaks them ---
export const glass = []; onMap.push(() => { glass.length = 0; for (const k of solids) if (k.glass) { k.full ??= [k.y0, k.y1]; [k.y0, k.y1] = k.full; k.gone = false; glass.push(k) } });
export const glassHit = (o, d, max) => glass.flatMap((k, i) => !k.gone && rayBox(o, d, k, max) >= 0 ? [i] : []);
export const glassNear = (x, y, z, r) => glass.flatMap((k, i) => !k.gone && Math.hypot(Math.max(k.x0 - x, 0, x - k.x1), Math.max(k.y0 - y, 0, y - k.y1), Math.max(k.z0 - z, 0, z - k.z1)) < r ? [i] : []);
export const setGlass = (i, gone) => { const k = glass[i]; if (!k || k.gone === gone) return null; k.gone = gone; [k.y0, k.y1] = gone ? [-99, -98] : k.full; return k };

// --- thrown things: every PC replays the same flight from the same start, so only the throw itself is sent ---
export const NADE = { frag: { n: 'グレネード', fuse: 4, v: 20 }, flash: { n: 'フラッシュ', fuse: 1.35, v: 22.5 }, smoke: { n: 'スモーク', fuse: 1.6, v: 20 } }, SMOKE = { r: 4, life: 9 };
// The ball meets everything that is drawn, and glass; not the boxes that only stop people (inv), so it also leaves over the edge of the map and lies down outside at height 0.
// Tested in pieces of .17 m, so no thin panel is skipped. Touching an edge or a corner turns it away from that edge instead of straight back.
let hard = null; onMap.push(() => { hard = null });
export function flight(type, o, d, cook = 0) {
  const N = NADE[type], h = 1 / 60, r = .09, B = 1e-6, p = [o[0], o[1], o[2]], v = [d[0] * N.v, d[1] * N.v + 2.2, d[2] * N.v], out = [[p[0], p[1], p[2]]], g = [0, 0, 0]; let near = [];
  const hit = () => { for (const k of near) { g[0] = p[0] < k.x0 ? p[0] - k.x0 : p[0] > k.x1 ? p[0] - k.x1 : 0; g[1] = p[1] < k.y0 ? p[1] - k.y0 : p[1] > k.y1 ? p[1] - k.y1 : 0; g[2] = p[2] < k.z0 ? p[2] - k.z0 : p[2] > k.z1 ? p[2] - k.z1 : 0; if (g[0] * g[0] + g[1] * g[1] + g[2] * g[2] < r * r - B) return k } return null };
  const back = a => { v[a] *= -.38; if (Math.abs(v[a]) < .5) v[a] = 0 };
  for (let i = 0, n = Math.max(1, (N.fuse - cook / 1000) * 60); i < n; i++) {
    if (i % 12 === 0) { const m = Math.max(Math.abs(v[0]), Math.abs(v[1]) + 3, Math.abs(v[2])) * .2 + .6; near = (hard ||= solids.filter(k => !k.inv)).filter(k => k.x0 < p[0] + m && k.x1 > p[0] - m && k.y0 < p[1] + m && k.y1 > p[1] - m && k.z0 < p[2] + m && k.z1 > p[2] - m) }
    v[1] -= 15 * h; let b = false;
    for (const a of [0, 2, 1]) { const D = v[a] * h, m = Math.ceil(Math.abs(D) / .17); for (let j = 0; j < m; j++) {
      const q = p[a]; p[a] += D / m; if (a === 1 && p[1] < r && q >= r) { p[1] = r; back(1); b = true; break } const k = hit(); if (!k) continue; b = true;
      const e = Math.abs(g[0]) > Math.abs(g[1]) ? Math.abs(g[0]) > Math.abs(g[2]) ? 0 : 2 : Math.abs(g[1]) > Math.abs(g[2]) ? 1 : 2; // the side of the box that is really facing the ball
      if (e !== a && g[e]) { const w = p[e], s = Math.sign(g[e]); p[e] = k['xyz'[e] + (s > 0 ? 1 : 0)] + s * r; if (!hit()) { if (v[e] * s < 0) back(e); continue } p[e] = w }
      p[a] = q; back(a); break
    } }
    if (b) { v[0] *= .8; v[2] *= .8 } out.push([p[0], p[1], p[2]])
  } return out }
