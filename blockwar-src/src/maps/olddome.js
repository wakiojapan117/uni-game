// Floor plan of 「氷壁ドーム観測所」 version 2 as data (metres). Three levels: 0 = pit, road, quarry floor / 2.8 = main level / 5.6 = gallery, terraces, bridges.
// Every 0.5 m cell has at most one open floor (sky or roof above), any number of tunnels below it and plates (bridges, galleries) above it.
export const BX = 46, BZ = 40, S = .5, NX = BX * 4, NZ = BZ * 4, L1 = 2.8, L2 = 5.6, Q = .35;
export const D = { x: 0, z: -15, y: L1, r: 11.3, R: 12 }; // the dome: centre, inner and outer radius
const poly = (...p) => (x, z) => { let k = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if ((p[i][1] > z) !== (p[j][1] > z) && x < (p[j][0] - p[i][0]) * (z - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) k = !k; return k }, rect = (x0, z0, x1, z1) => (x, z) => x > x0 && x < x1 && z > z0 && z < z1, step = v => Math.round(v / Q) * Q;
export const rad = (x, z) => Math.hypot(x - D.x, z - D.z);
// a way: width and points [x, z, y]; the height runs evenly between the points in steps of .35
export const along = (p, x, z) => { let best = [99, 0]; for (let i = 1; i < p.length; i++) { const [a, b, y0 = 0] = p[i - 1], [c, d, y1 = 0] = p[i], u = Math.min(1, Math.max(0, ((x - a) * (c - a) + (z - b) * (d - b)) / ((c - a) ** 2 + (d - b) ** 2))), m = Math.hypot(a + (c - a) * u - x, b + (d - b) * u - z); if (m < best[0] - 1e-9) best = [m, y0 + (y1 - y0) * u] } return best };
const way = (w, p) => [(x, z) => along(p, x, z)[0] < w / 2, (x, z) => step(along(p, x, z)[1])];
// stairs: rectangle, side to which they climb, from, to
const stair = (x0, z0, x1, z1, dir, a, b) => [rect(x0, z0, x1, z1), (x, z) => { const u = dir === 'e' ? (x - x0) / (x1 - x0) : dir === 'w' ? (x1 - x) / (x1 - x0) : dir === 's' ? (z - z0) / (z1 - z0) : (z1 - z) / (z1 - z0), n = Math.round((b - a) / Q); return a + Q * Math.min(n, Math.floor(u * n) + 1) }];
export const CRACK = [[8.6, -7.2, 2.8], [14.2, -4.8, 2.8], [13.2, 2, 2.8], [18.4, 3.2, 0], [24.4, 4.4, 0], [28.4, 10.4, 0], [30, 14, 0], [30, 17.6, 0]];
export const ROAD = [[-18.4, 23.8, 0], [-10, 23.8, 0], [-4, 17, 0], [5, 17, 0], [11, 22.2, 0], [20, 22.4, 0]];
export const RIM = [[-18.4, 31.3, 2.8], [-13, 31.3, 2.8], [-8.6, 28.6, 2.8], [-3, 21.9, 2.8], [4, 21.9, 2.8], [9.8, 27.2, 2.8], [14, 31, 2.8], [20, 31, 2.8]];
export const ICEWAY = [[11, -15.6, 5.6], [17.6, -13, 5.6], [20.6, -4, 5.6], [20.4, 8.8, 5.6], [21.6, 14.6, 5.6]];
export const RIDGE = [[4.2, 13.2, 2.8], [5, 10.4, 2.8], [10.4, 8.6, 5.6], [20.4, 9.4, 5.6]];
export const STAIRS = []; const st = (n, ...a) => { STAIRS.push([n, ...a]); return [n, ...stair(...a)] };
// open floors, later ones win: [name, inside(x, z), height]
export const OPEN = [
  ['plazaMid', poly([-9.8, -10.8], [-4.2, -2.4], [-1.4, 6], [-8.4, 13], [-18.2, 16.2], [-36.4, 16.2], [-36.4, 4.6], [-29.4, -5.2], [-18.2, -12.2]), L1],
  ['plazaHigh', poly([-36.6, 16.2], [-36.6, 4.6], [-29.4, -5.6], [-18.2, -12.6], [-11.6, -12.6], [-13.6, -8.6], [-26.5, -1.6], [-32, 6], [-32, 16.2]), L2],
  ['plazaLow', poly([-2.9, .6], [-1.4, 6], [-8.4, 13.2], [-16, 14.6], [-16.4, 9], [-9, 1.2]), 0],
  st('stairPlaza', -32, 7, -28, 10, 'w', L1, L2), st('stairPlaza', -17.6, -8.6, -14.6, -4.6, 'n', L1, L2), st('stairPlaza', -16.4, 9.4, -12.4, 12.4, 'w', 0, L1), st('stairPlaza', -6.6, -1, -4, 3, 'n', 0, L1),
  ['cut', ...way(3, [[-4.4, 8.6, 0], [0, 11, 0], [.4, 17, 0]])], ['road', ...way(6.5, ROAD)],
  ['rim', ...way(3, RIM)], ['rim', rect(-3, 20.4, 3, 23.8), L1], ['rim', rect(-4.6, 18.2, -3, 21), L1], st('stairRoad', -3, 18.2, 1, 20.3, 'w', 0, L1),
  // B: hall
  ['hallDeck', rect(-39, 16.2, -18, 33), L1], ['hallLow', rect(-33, 20, -18, 29.5), 0], st('stairHall', -23.5, 20, -19.5, 22, 'w', 0, L1), ['hallDeck', rect(-25, 20, -23.5, 22), L1], st('stairHall', -31, 27.5, -27, 29.5, 'w', 0, L1), ['hallDeck', rect(-33, 27.5, -31, 29.5), L1], st('stairHall', -38.8, 22.2, -36.8, 26.2, 'n', L1, L2), ['hallHigh', rect(-39, 16.2, -36.8, 22.2), L2],
  // C: quarry
  ['quarryMid', poly([19.6, 14.4], [33.6, 13], [39.2, 13], [39.2, 31.2], [31, 35], [19.6, 34.5]), L1], ['quarryLow', rect(19.6, 17.4, 31, 28.4), 0], ['quarryHigh', poly([19.6, 12.6], [39.2, 12], [39.2, 17.4], [19.6, 17.4]), L2],
  st('stairQuarry', 31, 21.6, 35, 24, 'e', 0, L1), st('stairQuarry', 21.6, 28.4, 24, 32.4, 's', 0, L1), st('stairQuarry', 37, 17.4, 39.2, 21.4, 'n', L1, L2), ['quarryHigh', rect(19.5, 17.4, 20.5, 19.5), L2], st('stairQuarry', 20.5, 17.5, 28.5, 19.5, 'w', 0, L2),
  // crack, ice way over it, ridge
  ['crack', (x, z) => (z < 12.4 || z > 17.5) && along(CRACK, x, z)[0] < .9, (x, z) => step(along(CRACK, x, z)[1])], // under the top step of the quarry it is a tunnel
  // A: dome. Main ring with a pit
  ['domeRing', (x, z) => rad(x, z) < D.r, L1], ['pit', (x, z) => rad(x, z) < 5.6, 0], st('stairPit', -1.2, -24.6, 1.2, -20.2, 'n', 0, L1), st('stairPit', -9.8, -16.2, -5.2, -13.8, 'w', 0, L1), st('stairPit', 2.5, -12, 6.5, -10, 'e', 0, L1), st('stairDome', 5.9, -17, 7.7, -13, 'n', L1, L2), st('stairDome', -2, -9.2, 2, -7.4, 'e', L1, L2),
  ['lobby', rect(-3, -35.6, 3, -25.6), L1],
  // camps, two at every corner
  ['camp0', rect(-14, -35.4, -6, -30), L1], ['campway', rect(-6, -35.4, -2.8, -33), L1], ['campway', ...way(2.6, [[-13, -31, 2.8], [-17.4, -27.6, 2.8], [-18.4, -21, 5.6], [-19, -11, 5.6]])],
  ['camp1', rect(6, -35.4, 14, -30), L1], ['campway', rect(2.8, -35.4, 6, -33), L1], ['campway', ...way(2.6, [[13, -31, 2.8], [17.4, -27.6, 2.8], [18.2, -21, 5.6], [17.6, -13, 5.6]])],
  ['camp2', rect(-45.4, -7, -39.6, 1), L1], ['campway', ...way(2.6, [[-40, -4.4, 2.8], [-31.6, -2.6, 5.6]])], ['campway', ...way(2.6, [[-43.4, 0, 2.8], [-43.4, 11.4, 2.8], [-42, 12.6, 2.8], [-35.6, 12.6, 5.6]])],
  ['camp3', rect(-17.4, 34, -9, 39), L1], ['campway', ...way(2.4, [[-10.4, 34.6, 2.8], [-10.4, 29.6, 2.8]])], ['campway', ...way(2.4, [[-9.6, 37, 2.8], [-5.4, 35.4, 2.8], [-4.4, 27, 2.8], [-2.4, 22.4, 2.8]])],
  ['camp4', rect(30, -7, 37, 0), L1], ['campway', ...way(2.6, [[30.4, -2.4, 2.8], [28.6, -.6, 2.8], [24.6, 4.2, 0]])], ['campway', ...way(2.6, [[34, -.6, 2.8], [34, 4, 2.8], [34, 11, 5.6], [34, 13, 5.6]])],
  ['camp5', rect(9, 34, 17.4, 39), L1], ['campway', ...way(2.4, [[10.4, 34.6, 2.8], [10.4, 28.4, 2.8]])], ['campway', ...way(2.4, [[17, 36.4, 2.8], [23, 36.4, 2.8], [25.6, 32.4, 2.8]])]];
// covered ways: [name, inside, floor, ceiling]
export const TUNNEL = [['crack', (x, z) => z > 12 && z < 17.6 && along(CRACK, x, z)[0] < .95, 0, 2.4], ['tunnel', way(2.6, [[0, -10, 0], [0, 3.4, 0], [-3.4, 5, 0]])[0], 0, 2.4]];
// thin floors in the air: [name, inside, height, thickness]. Over ice they become solid ground
const sector = (a, b) => (x, z) => { let g = Math.atan2(z - D.z, x - D.x) * 180 / Math.PI; if (g < a) g += 360; return g >= a && g <= b };
export const PLATE = [
  ['iceway', way(3, ICEWAY)[0], L2, .5], ['ridge', way(2.8, RIDGE)[0], way(2.8, RIDGE)[1], .5], ['ridge', way(2.4, [[4.4, 11.8, 0], [3.4, 5, 0], [-.8, -1.8, 0], [-4.8, -4.2, 0]])[0], L1, .3], ['roadBridge', rect(3, 13.2, 5.4, 21), L1, .35],
  ['gallery', (x, z) => { const r = rad(x, z); return r > 7.7 && r < 10.7 && !(x > -2.9 && x < 2 && z > -9.4 && z < -6.8) && !(x > 5 && x < 8.3 && z > -17 && z < -12) }, L2, .3], ['gallery', rect(5.9, -18.6, 8.4, -17), L2, .3], ['gallery', rect(2, -9.2, 4, -7), L2, .3], ['gallery', rect(-12.2, -20.2, -9.6, -17.4), L2, .3], ['gallery', rect(9.6, -17, 12.4, -14.2), L2, .3],
  ['platform', rect(-28.6, 22, -22.4, 27.6), L1, .3], ['catwalk', rect(-26.6, 19.8, -24.4, 22.2), L1, .3], ['catwalk', rect(-33.2, 23.4, -28.4, 25.4), L1, .3], ['catwalk', rect(-24.8, 27.4, -22.8, 29.7), L1, .3],
  ['gantry', rect(-37, 16.4, -18.2, 18.8), L2, .3], ['gantry', rect(-31.4, 18.6, -29, 33), L2, .3]];
export const LEDGE = [['campway', ...way(2.6, [[-10.6, -18.8, 5.6], [-18.6, -17.6, 5.6]])]]; // solid ground at 5.6 outside the dome
// tall ice screens standing on the edge of an upper floor: from, to
export const FIN = [[[-32.2, 5.4], [-28.4, .1], L2], [[-28.4, .1], [-25.6, -2.1]], [[-22.8, -3.6], [-19.6, -5.2]], [[-15.6, 7.4], [-12.4, 4], L1], [[16.2, -10.8], [18, -7.6]], [[-8.6, 26.2], [-5.2, 22.2], L1], [[5.6, 21.3], [9.6, 25], L1]];
export const FLAGS = [{ n: 'A', x: 3.6, z: -15, y: 0 }, { n: 'B', x: -23.6, z: 26, y: L1 }, { n: 'C', x: 25.4, z: 23, y: 0 }];

let G = null;
// share of a cell inside a shape in ninths: the middle of every cell first, the finer look only along the edge
function cover(f) { const c = new Uint8Array(NX * NZ), o = new Uint8Array(NX * NZ); let i0 = NX, i1 = -1, j0 = NZ, j1 = -1; for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) if (f(-BX + (i + .5) * S, -BZ + (j + .5) * S)) { c[j * NX + i] = 1; if (i < i0) i0 = i; if (i > i1) i1 = i; if (j < j0) j0 = j; if (j > j1) j1 = j }
  for (let j = Math.max(1, j0 - 1); j <= Math.min(NZ - 2, j1 + 1); j++) for (let i = Math.max(1, i0 - 1); i <= Math.min(NX - 2, i1 + 1); i++) { const k = j * NX + i, n = c[k] + c[k - 1] + c[k + 1] + c[k - NX] + c[k + NX] + c[k - NX - 1] + c[k - NX + 1] + c[k + NX - 1] + c[k + NX + 1]; if (!n) continue; if (n === 9) { o[k] = 9; continue } for (let q = 0; q < 9; q++) if (f(-BX + i * S + (q % 3 + .5) * S / 3, -BZ + j * S + ((q / 3 | 0) + .5) * S / 3)) o[k]++ } return o }
export function cells() { // per cell: open {n, y} or null, tun [[n, y0, y1]], plate [[n, y, t]]
  if (G) return G; G = Array.from({ length: NX * NZ }, () => ({ open: null, tun: [], plate: [] })); const each = (f, min, out) => { const o = cover(f); for (let k = 0; k < o.length; k++) if (o[k] >= min) out(G[k], -BX + (k % NX + .5) * S, -BZ + ((k / NX | 0) + .5) * S) }, val = (y, x, z) => typeof y === 'function' ? y(x, z) : y;
  for (const [n, f, y] of OPEN) each(f, n === 'crack' ? 2 : 4, (c, x, z) => { if (n === 'campway' && c.open && !/camp/.test(c.open.n)) return; c.open = { n, y: val(y, x, z) } });
  for (const [n, f, y] of LEDGE) each(f, 4, (c, x, z) => { c.open ||= { n, y: val(y, x, z) } });
  for (const [n, f, y, t] of PLATE) each(f, 4, (c, x, z) => { const v = val(y, x, z); if (!c.open) { if (n !== 'gallery') c.open = { n, y: v } } else if (v - t - c.open.y >= 1.9 && !c.plate.some(p => Math.abs(p[1] - v) < 1.9)) c.plate.push([n, v, t]) });
  for (const [n, f, a, b] of TUNNEL) each(f, 4, c => { if (!c.open || c.open.y >= b + .3) c.tun.push([n, a, b]) });
  return G
}
export const cellAt = (x, z) => { const i = Math.floor((x + BX) / S), j = Math.floor((z + BZ) / S); return i < 0 || j < 0 || i >= NX || j >= NZ ? null : cells()[j * NX + i] };
// all floors of a cell [[y, name]...], lowest first
export const floors = c => { const o = c.tun.map(t => [t[1], t[0]]); if (c.open) o.push([c.open.y, c.open.n]); for (const p of c.plate) o.push([p[1], p[0]]); return o.sort((a, b) => a[0] - b[0]) };
export const areaAt = (x, z, y = 99) => { const c = cellAt(x, z); if (!c) return ''; let r = ''; for (const [h, n] of floors(c)) if (h <= y + .5) r = n; return r };
