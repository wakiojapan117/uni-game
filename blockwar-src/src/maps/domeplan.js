// Floor plan of 「氷壁ドーム観測所」 version 5 as data (metres). Ground 0, raised places .7 - 1.4, second floors 3.35.
export const BX = 51, BZ = 50, L2 = 3.35;
export const D = { x: 0, z: 8, r: 13, R: 13.7, cy: 2 }; // the dome: centre, inner and outer radius, height of the centre of the sphere (upright below it)
// border of the field: bands of 4 m, the sides run in big steps
const LEFT = [[-50, -13], [-40, -14.5], [-34, -16.5], [-10, -30], [15, -45], [27, -50], [50, -50]], RIGHT = [[-50, 13], [-40, 15.5], [-34, 18.5], [-16, 30], [18, 46], [27, 50], [50, 50]], SOUTH = [[-51, 47], [-35, 49], [-21, 47], [-10, 39], [10, 38], [20, 47], [35, 49], [51, 47]];
const lerp = (l, v) => { for (let i = 1; i < l.length; i++) if (v <= l[i][0]) return l[i - 1][1] + (l[i][1] - l[i - 1][1]) * (v - l[i - 1][0]) / (l[i][0] - l[i - 1][0]); return l[l.length - 1][1] }, band = (v, o, s) => o + (Math.floor((v - o) / s) + .5) * s;
// pockets cut into the glacier behind the border: [x0, z0, x1, z1]
export const POCKET = { P1: [-35, -32, -17, -18], P2: [-50, -1, -37, 13], E1: [24, -23, 43, -9], E2: [37, 2, 50, 16], S: [-10, 36, 10, 49] };
const inR = (x, z, [a, b, c, d]) => x > a && x < c && z > b && z < d;
export const inField = (x, z) => Math.abs(x) < BX && Math.abs(z) < BZ && (z > -BZ + 1 && z < Math.round(lerp(SOUTH, band(x, -51, 6))) && x > Math.round(lerp(LEFT, band(z, -50, 4))) && x < Math.round(lerp(RIGHT, band(z, -50, 4))) || Object.values(POCKET).some(r => inR(x, z, r)));
export const HOUSE = { A: [-8.5, -37, 8.5, -22.5], B: [-38.5, 25.5, -20.5, 41.5], C: [22, 28.5, 38, 42.5] };
// raised ground: [name, height, rectangle or test]. A slope: [name, [low, high], rectangle, side it climbs to]
export const LIFT = [
  ['north', 1.05, (x, z) => z < -22.5 && x > -14 || z < -33.5 && x < -13.9], ['slope', [0, 1.05], [-17, -33.5, -14, -27], 'e'], ['slope', [0, 1.05], [-2.5, -22.5, 2.5, -19.5], 'n'], ['slope', [0, 1.05], [-14, -22.5, -9.5, -19.5], 'n'], ['slope', [0, 1.05], [17.5, -22.5, 22, -19.5], 'n'],
  ['bank', 1.4, (x, z) => x > 23 && z > -23 && z < -7], ['slope', [0, 1.4], [20.5, -19.5, 23, -14.5], 'e'], ['slope', [0, 1.4], [25, -7, 32, -4], 'n'],
  ['pad', 1.4, [-28, -6.5, -16.5, 5]], ['slope', [0, 1.4], [-26, 5, -19, 8], 'n'], ['slope', [0, 1.4], [-24, -9.5, -18, -6.5], 's'],
  ['dock', 1.05, [-21, 27, -12, 38]], ['slope', [0, 1.05], [-19, 38, -14, 41], 'n'], ['slope', [0, 1.05], [-12, 33.2, -9, 37.2], 'w'], ['base', 0, [-38, 26, -21, 41]], ['slope', [0, 1.05], [-24, 33.5, -21, 37.5], 'e'], ['base', 0, [-21, 27, -20.5, 33.5]], ['base', 0, [-21, 37.5, -20.5, 38]],
  ['mine', .7, (x, z) => x > 20 && x < 39 && z > 26.5], ['slope', [0, .7], [18, 29, 20, 47], 'e'], ['slope', [0, .7], [39, 28, 41, 48], 'w'], ['slope', [0, .7], [25, 24.5, 35, 26.5], 's']];
export const liftAt = (x, z) => { x = Math.floor(x * 2) / 2 + .25; z = Math.floor(z * 2) / 2 + .25; let r = null; for (const l of LIFT) { const [n, y, f, d] = l; if (!(typeof f === 'function' ? f(x, z) : inR(x, z, f))) continue; if (!d) { r = [n, y]; continue } const [a, b, c, e] = f, L = (d === 'e' || d === 'w' ? c - a : e - b) * 2, u = d === 'e' ? x - a : d === 'w' ? c - x : d === 's' ? z - b : e - z; r = [n, y[0] + (y[1] - y[0]) * Math.floor(u * 2 + 1) / (L + 1)] } return r || ['base', 0] };
export const hAt = (x, z) => liftAt(x, z)[1];
// the slim ice ridges with the cracks (2.2 m) between them. The first one can be walked on: SHELF
export const SHELF = [[11, -22.5, 15, -18.4], [11.8, -18.4, 15, -4.5], [11.8, -4.5, 17.5, 4.3]];
export const RIDGE = [[17.2, -14, 19.7, -6.7, 5.9], [19.7, -6.7, 21.7, 4.5, 6.4], [18.3, 11, 20.3, 17, 6], [18, 17, 20.3, 22.5, 5.5], [22.5, 11, 24.8, 16.5, 5.4], [22.5, 16.5, 24.5, 22.5, 6.1],
  [15, -22.5, 17, -16.4, 6.2], [21.7, 3, 24.2, 11, 5.8], [18, 22.5, 20.3, 26.5, 5.8], [18, 26.5, 22, 28.8, 5.4]]; // these four shut the eastern lane: the cracks are its only ways to the middle;
export const CRACK = [[15, -14, 17.2, -4.5], [15, -6.7, 19.7, -4.5], [17.5, -6.7, 19.7, 4.5], [20.3, 11, 22.5, 22.5]];
// pieces of cover in groups [kind, x0, z0, x1, z1, height]; 1 - 1.1 m: jump over, 1.35 m: crouch behind, 2 m and more: hidden
export const PIECE = [
  ['ice', -5, -43.5, 5, -41, 2.8], ['ice', -45.5, 32, -43, 42, 3.6], ['ice', 43, 31.5, 45.5, 41.5, 3.6], // screens of the corners
  ['ice', -27.5, -28.5, -25, -22, 3.6], ['ice', -43, 3, -40.5, 9.5, 3.6], ['ice', 33, -19.5, 35.5, -13, 2.6], ['ice', 41, 5.5, 43.5, 12, 3.6], ['ice', -4, 39.5, 4, 42, 3.6], // screens of the pockets
  ['heli', -23.6, -3.4, -21, 1.8, 2.5], ['barrels', -27.4, -5.6, -25.4, -4.4, 1.05], ['pallet', -18.8, -5.9, -17.2, -3.4, 1.35], ['ice', -34, 4, -28, 6.8, 3.6], // landing pad
  ['crawler', -26, 11.5, -17.6, 15.1, 3], ['sled', -31.5, 13.8, -28.7, 15.2, 1.05], // crawler camp
  ['crates', -46.5, 25.4, -42.6, 28.8, 3], ['box', -41, 16.2, -33.5, 18.7, 2.6], ['pallet', -38, 20, -35.4, 21.4, 1.35], // depot in front of the warehouse
  ['dish', -17, -14.6, -10, -10.6, 3], ['drum', -9.1, -13.4, -7.5, -11.8, 1.35], ['snow', -15.3, -4.6, -14.1, -1.4, 1.1], // listening post
  ['crates', -26.5, -16.5, -20.5, -13, 3.2], ['ice', -20.6, -20, -17, -17.8, 3.6], // stores
  ['rock', 4.2, -11.4, 8.7, -8, 3.2], ['ice', -3, -13, .6, -10.6, 3],
  ['blocks', 11.5, -34.5, 14.9, -31.7, 2.1], ['blocks', 11.6, -29.6, 14, -28.4, 1.05], ['sled', -13.2, -39, -10.4, -37.6, 1.05], ['blocks', -12.6, -29.5, -11.3, -26.9, 1.35], // ice yard
  ['blocks', 25.6, -21.4, 29.4, -18, 2.1], ['ice', 23, -13.6, 29.6, -11.4, 3], ['blocks', 31, -9.6, 32.4, -7.6, 1.35], // quarry under the crane
  ['rock', 29, -.5, 34, 3, 3.4], ['tank', 28, 8, 35, 11, 3], ['ice', 24.2, 6, 28, 9.4, 4], ['barrels', 35.4, 4.8, 37.6, 6, 1.05], ['pump', 31, 13, 33.6, 14.2, 1.35], // fuel yard
  ['cart', 28.5, 18.8, 33, 20.8, 2], ['ore', 35, 17.8, 38, 19.8, 1.05], ['crates', 38.5, 22.5, 43.5, 25.8, 3], // ore yard
  ['truck', -12, 29.6, -3.8, 32.6, 3.4], ['pallet', -20, 28, -18.4, 30.6, 1.35], ['barrels', -19.8, 36.4, -17.8, 37.6, 1.05], ['pallet', -7, 35.6, -4.4, 36.9, 1.1], // loading dock
  ['crates', 11.3, 21.8, 15.3, 26, 3], ['pallet', 7.6, 23.2, 9, 25.6, 1.35], ['ice', -13.5, 20, -8, 25.4, 5], ['stack', -21, 22.6, -13.5, 25.1, 5.1], ['ore', 11, 35, 14, 36.8, 1.05]];
export const inHouse = (x, z) => { for (const k in HOUSE) if (inR(x, z, HOUSE[k])) return k; return Math.hypot(x - D.x, z - D.z) < D.r + .3 ? 'D' : '' };
const poly = (...p) => (x, z) => { let k = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if ((p[i][1] > z) !== (p[j][1] > z) && x < (p[j][0] - p[i][0]) * (z - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) k = !k; return k };
export const PLAZA = poly([-14, -34], [-9.5, -21], [-9.5, -6], [-14, 4.5], [-14, 18], [-20, 24.5], [-46, 24.5], [-46, 15], [-29, -15]), ROAD = [[-10, 27], [1, 25.6], [9, 27.5], [17, 33], [20, 35]];
export const TRACK = [[-17, 18], [-29, 17.2], [-34, 12], [-31.5, -2], [-29, -10], [-19, -17.5], [-15.5, -25]]; // where the crawler has driven
export const along = (p, x, z) => { let m = 99; for (let i = 1; i < p.length; i++) { const [a, b] = p[i - 1], [c, d] = p[i], u = Math.min(1, Math.max(0, ((x - a) * (c - a) + (z - b) * (d - b)) / ((c - a) ** 2 + (d - b) ** 2))); m = Math.min(m, Math.hypot(a + (c - a) * u - x, b + (d - b) * u - z)) } return m };
export const areaAt = (x, z, y = 0) => { if (!inField(x, z)) return ''; const h = inHouse(x, z); if (h) return { A: '氷室', B: '倉庫', C: '採掘小屋', D: 'ドーム' }[h] + (y > 2 ? ' 2階' : ''); if (y > 2) return x > 8.5 && x < 18 && z < 5 ? '氷の棚' : x > 2 && x < 23 ? '鉱石の橋' : 'バルコニー'; if (CRACK.some(r => inR(x, z, r))) return '裂け目'; const l = liftAt(x, z)[0]; if (l === 'pad') return '発着台'; if (l === 'dock') return '荷さばき場'; if (l === 'bank') return '採氷場'; if (l === 'north') return '北の台地'; if (Object.values(POCKET).some(r => inR(x, z, r))) return '陣地'; if (PLAZA(x, z)) return '広場'; if (z > 21 && x > -21 && x < 20) return '道'; if (x > 17 && z > -24 && z < 26.5) return '燃料置き場側'; return '通り' };
// respawn places
const camp = (n, xs, zs, ex) => { const p = xs.flatMap(x => zs.map(z => [x, z, hAt(x, z), +Math.atan2(x - ex[0], z - ex[1]).toFixed(3)])); return { n, x: p.reduce((s, q) => s + q[0], 0) / p.length, z: p.reduce((s, q) => s + q[1], 0) / p.length, y: p[0][2], points: p } };
export const CAMP = [camp('A', [-3.6, -1.2, 1.2, 3.6], [-47.6, -45.6], [0, -42]), camp('B', [-48.8, -47], [33.5, 36, 38.5, 41], [-44, 37]), camp('C', [47, 48.8], [33, 35.5, 38, 40.5], [44, 36.5]),
  camp('広場北', [-33.5, -31.5, -29.5], [-27.5, -25.2, -23], [-26, -25]), camp('広場西', [-48.5, -46.7, -44.9], [4, 6.2, 8.5], [-42, 6]), camp('採氷場', [37.5, 39.5, 41.5], [-18.5, -16.2, -14], [34, -16]), camp('東', [45, 46.8, 48.5], [6.5, 8.8, 11], [42, 9]), camp('道', [-3.3, -1.1, 1.1, 3.3], [44.5, 46.8], [0, 41])];
