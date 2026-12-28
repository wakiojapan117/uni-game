// Original map 「ネオン五番街」 version 2: a street on three decks. y 0 = wet lower alley and the sunken tram stop, 2.8 = main street, 5.6 = roofs, galleries and footbridges.
// The south-west half is written once and turned by 180 degrees; colours, signs and landmarks differ per quarter. Pure data, no three.js.
const BX = 23, BZ = 30, M = 2.8, U = 5.6, SL = .3; // main deck, upper deck, slab thickness
// [x0, z0, x1, z1] of the lower deck in the south half (the tram stop belongs to both halves)
const STOP = [-16, -4, 16, 4], LOW = [[-14, -18, -10, -4], [-14, -22, 2, -18], [-10, -16, -2, -10], [-23, -30, -21, -18], [-21, -21, -14, -18]];
const turnR = ([a, b, c, d]) => [-c, -d, -a, -b], inR = (r, x, z) => x > r[0] && x < r[2] && z > r[1] && z < r[3], OPEN = [STOP, ...LOW, ...LOW.map(turnR)];
// field minus the holes as few big boxes
function land() { const w = BX * 2, l = BZ * 2, F = (i, j) => i < w && j < l && !used[j][i] && !OPEN.some(r => inR(r, -BX + i + .5, -BZ + j + .5)), used = Array.from({ length: l }, () => Array(w).fill(0)), O = [];
  for (let j = 0; j < l; j++) for (let i = 0; i < w; i++) { if (!F(i, j)) continue; let a = i; while (F(a, j)) a++; let b = j + 1; for (; b < l; b++) { let ok = 1; for (let k = i; k < a; k++) if (!F(k, b)) { ok = 0; break } if (!ok) break } for (let q = j; q < b; q++) for (let k = i; k < a; k++) used[q][k] = 1; O.push([-BX + i, -BZ + j, -BX + a, -BZ + b]) } return O }

function structure(R) { // R(x0,z0,x1,z1,y0,y1,kind): every colliding piece of one half
  const slab = (x0, z0, x1, z1, y, k = 'slab') => R(x0, z0, x1, z1, y - SL, y, k), rail = (x0, z0, x1, z1, y) => R(x0, z0, x1, z1, y, y + 1, 'rail');
  // wall along x (or z) with openings [from, to, low, high]
  const wall = (ax, a, b, at, y0, y1, holes = [], k = 'wall', t = .3) => { const put = (p, q, u, v) => { if (q - p > .01 && v - u > .01) ax === 'x' ? R(p, at, q, at + t, u, v, k) : R(at, p, at + t, q, u, v, k) }; let p = a; for (const [f, g, lo, hi] of [...holes].sort((m, n) => m[0] - n[0])) { put(p, f, y0, y1); put(f, g, y0, lo); put(f, g, hi, y1); p = g } put(p, b, y0, y1) };
  const door = (a, b, y) => [a, b, y, y + 2.3], win = (a, b, y) => [a, b, y + 1, y + 2.1];
  // seven steps of .4; dir = way up
  const stair = (x0, z0, x1, z1, y, dir) => { nose(x0, z0, x1, z1, y, dir); for (let i = 0; i < 7; i++) { const u = (i + 1) * .4, p = i * .5; if (dir === '+x') R(x0 + p, z0, x0 + p + .5, z1, y, y + u, 'step'); if (dir === '-x') R(x1 - p - .5, z0, x1 - p, z1, y, y + u, 'step'); if (dir === '+z') R(x0, z0 + p, x1, z0 + p + .5, y, y + u, 'step'); if (dir === '-z') R(x0, z1 - p - .5, x1, z1 - p, y, y + u, 'step') } };
  const nose = (x0, z0, x1, z1, y, dir) => { for (let i = 0; i < 7; i++) { const t = y + (i + 1) * .4, p = i * .5, k = y ? 'up' : 'down'; if (dir === '+x') R(x0 + p - .02, z0, x0 + p, z1, t - .07, t, k); if (dir === '-x') R(x1 - p, z0, x1 - p + .02, z1, t - .07, t, k); if (dir === '+z') R(x0, z0 + p - .02, x1, z0 + p, t - .07, t, k); if (dir === '-z') R(x0, z1 - p, x1, z1 - p + .02, t - .07, t, k) } };
  // ---- lower deck: ways up and what lies across it ----
  stair(-1.5, -22, 2, -18, 0, '+x'); stair(12.5, -4, 16, -1.5, 0, '+x'); stair(-9, -16, -5.5, -14.3, 0, '+x');
  slab(-14, -13, -10, -10.5, M); slab(-14, -7, -10, -4.5, M); slab(-4.5, -22, -2, -18, M);
  slab(-10, -14.3, -2, -10, M); slab(-10, -16, -9.5, -14.3, M); slab(-5.5, -16, -2, -14.3, M);
  wall('z', -16, -10, -10.3, 0, M - SL, [door(-13, -10.6, 0)], 'low'); // cellar of the capsule shop
  slab(-2, -4, 2, 0, M); R(-1.9, -3, -1.3, -2.4, 0, M - SL, 'post'); R(1.3, -3, 1.9, -2.4, 0, M - SL, 'post');
  R(-9, -.8, -5.4, .8, 0, 2.4, 'shelter');
  stair(-23, -29, -21, -25.5, 0, '-z'); R(-23, -30, -21, -29, 0, M, 'land'); slab(-23, -25, -21, -18, M); slab(-21, -21, -14.2, -18, M); rail(-21, -28.8, -20.8, -25, M); rail(-23, -25, -20.8, -24.8, M); // camp stair and tunnel
  // ---- railings of the main deck (gaps = quick drops) ----
  const mr = (a, b, z) => rail(a, z, b, z + .2, M); mr(-10, -6.4, -4.2); mr(-4.4, -2, -4.2); R(2.2, -4.2, 5.1, -4, M, M + 2.3, 'screen'); mr(5.1, 9, -4.2); R(11, -4.2, 16, -4, M, M + 2.3, 'screen'); wall('z', -4, 0, -2.2, M, U - SL, [win(-3.7, -2.5, M)]); wall('z', -4, 0, 2, M, U - SL); R(-2.2, -4, 2.2, 0, U - SL, U, 'croof'); // covered bridge rail(12.5, -1.5, 16, -1.3, M);
  rail(-14.2, -18, -14, -13, M); rail(-14.2, -10.5, -14, -9, M); rail(-10, -18, -9.8, -18, M);
  mr(-14, -12, -22.2); mr(-10, -4.5, -22.2); mr(-2, 2, -22.2); mr(0, 2, -18); rail(-14.2, -22, -14, -18, M);
  for (const z of [-13.2, -10.5, -4.5]) rail(-14, z, -10, z + .2, M); R(-14, -7.2, -10, -7, M, U - SL, 'screen'); for (const x of [-4.7, -2]) rail(x, -22, x + .2, -18, M);
  // ---- capsule shop: cellar, shop floor, roof ----
  wall('x', -10, 0, -8.3, M, U - SL, [win(-9.5, -7.6, M)]); wall('x', -10, 0, -18, M, U - SL, [door(-4.5, -2, M), win(-9, -6, M)]);
  wall('z', -17.7, -8.3, -10, M, U - SL, [door(-13, -10.6, M)]); wall('z', -17.7, -8.3, -.3, M, U - SL, [door(-14, -11.4, M)]);
  stair(-4.9, -10, -1.4, -8.35, M, '-x'); slab(-10, -18, 0, -10, U); slab(-10, -10, -4.9, -8, U); slab(-.9, -10, 0, -8, U); slab(-4.9, -8.35, -.9, -8, U);
  rail(-10, -8.2, -8, -8, U); slab(-5.5, -8, 0, -6, U); rail(-5.5, -6.2, 0, -6, U); rail(-.2, -8, 0, -6.2, U); rail(-4.9, -10.2, -.7, -10, U); rail(-.9, -10, -.7, -8.2, U); rail(-10, -18, 0, -17.8, U); rail(-10, -17.8, -9.8, -16.5, U); rail(-10, -14, -9.8, -8.2, U); R(-.2, -15, 0, -12.4, U, U + 2.4, 'board'); rail(-.2, -10.4, 0, -8, U);
  R(-7.6, -13.4, -2.4, -13, U, U + 2.4, 'board'); R(-2.4, -17.8, -2.2, -15, U, U + 2.2, 'board');
  // ---- hall: one high room with a gallery round it ----
  wall('x', 6, 16, -14.3, M, 8.4, [door(9, 11.6, M), win(7.4, 14.6, U)]); wall('x', 6, 16, -26, M, 8.4, [door(7, 9.6, M)]);
  wall('z', -25.7, -14.3, 6, M, 8.4, [door(-21, -18.4, M), [-17.5, -15, U, U + 2.3]]); wall('z', -25.7, -14.3, 15.7, M, 8.4, [door(-24.4, -21.8, M), [-20.6, -18.6, U, U + 2.3]]);
  slab(6.3, -25.7, 15.7, -23.4, U); slab(6.3, -17, 15.7, -14.3, U); slab(6.3, -23.4, 8.7, -17, U); slab(13.3, -23.4, 15.7, -17, U); R(6, -26, 16, -14, 8.4, 8.7, 'roof');
  rail(8.7, -23.6, 13.3, -23.4, U); rail(8.5, -23.4, 8.7, -21.4, U); R(8.5, -19.4, 8.7, -17, U, U + 2.2, 'board'); rail(13.3, -23.4, 13.5, -21, U); rail(13.3, -19, 13.5, -17, U); R(8.7, -17, 11, -16.8, U, U + 2.2, 'board'); rail(11, -17, 13.3, -16.8, U);
  for (const x of [8.4, 13.3]) for (const z of [-23.7, -17]) R(x, z, x + .3, z + .3, M, U - SL, 'post');
  stair(16, -18.5, 18, -15, M, '-z'); slab(16, -20.6, 18, -18.5, U); rail(17.8, -20.6, 18, -18.5, U); rail(16, -20.8, 18, -20.6, U); R(17.7, -20.6, 18, -20.3, M, U - SL, 'post');
  // ---- upper deck: footbridges and the west gallery ----
  slab(-8, -8, -5.5, 4, U); R(-8, -8, -7.8, 4, U, U + 2.2, 'board'); R(-5.7, -8, -5.5, -1.4, U, U + 2.2, 'board'); rail(-5.7, -1.4, -5.5, .6, U); R(-5.7, .6, -5.5, 4, U, U + 2.2, 'board'); stair(-8, 4, -5.5, 7.5, M, '-z');
  slab(0, -17.5, 6, -15, U); rail(0, -17.7, 6, -17.5, U); rail(0, -15, 6, -14.8, U);
  slab(-19, -16.5, -10, -14, U); rail(-19, -16.7, -10, -16.5, U); R(-19, -14, -14.6, -13.8, U, U + 2.4, 'board'); rail(-14.6, -14, -10, -13.8, U);
  slab(-23, -17, -19, -7, U); rail(-23, -17, -19, -16.8, U); R(-19.2, -14, -19, -12.8, U, U + 2.4, 'board'); rail(-19.2, -10.6, -19, -7, U); rail(-20.5, -7.2, -19, -7, U); stair(-23, -7, -20.5, -3.5, M, '-z');
  for (const z of [-17, -12]) R(-19.4, z, -19, z + .4, M, U - SL, 'post');
  // ---- camps: three roofed pockets per half ----
  const H = M + 2.9; wall('x', -23, -14, -23.3, M, H, [door(-20, -17.6, M)], 'camp'); wall('z', -30, -23.3, -14.3, M, H, [door(-28.6, -26.2, M)], 'camp'); R(-23, -30, -14, -23, H, H + .3, 'croof'); R(-16.3, -30, -16.1, -26, M, H, 'camp'); R(-20.8, -25.2, -17.6, -25, M, H, 'camp');
  wall('z', -30, -26, 14, M, H, [door(-28.8, -26.4, M)], 'camp'); wall('x', 16, 23, -26.3, M, H, [door(18, 20.2, M)], 'camp'); R(14, -30, 23, -26, H, H + .3, 'croof'); R(16, -28.3, 16.2, -26, M, H, 'camp');
  wall('x', 19, 23, -14, M, H, [], 'camp'); wall('x', 19, 23, -6.3, M, H, [door(21, 22.8, M)], 'camp'); wall('z', -13.7, -6.3, 19, M, H, [door(-13.4, -11.2, M)], 'camp'); R(19, -14, 23, -6, H, H + .3, 'croof'); R(20.9, -13.7, 21.1, -11, M, H, 'camp'); R(21, -8.3, 23, -8.1, M, H, 'camp');
  // ---- screens in front of the camps' streets ----
  R(-18.1, -9, -14, -8.7, M, U - SL, 'screen'); R(16, -14, 16.3, -6.6, M, U, 'screen');
  // ---- solid blocks: kiosk of the back lane, lift tower at the stop ----
  R(-7.6, -30, 3, -25, M, 6.4, 'block'); R(20.5, -22.5, 23, -14, M, 6.4, 'block'); R(-23, -23, -20.5, -17, M, 8.4, 'block'); R(-23, -17, -20.3, -7, M, U - SL, 'shop'); R(1.6, -11.6, 6.6, -9.2, M, 10, 'tower'); R(16, -1.5, 19, 1.5, M, 9.6, 'tower'); R(14, -1.3, 16, 1.5, 0, 9.6, 'tower'); R(14, 1.5, 16, 4, 0, M, 'land');
}
const GLYPH = {
  カ: ['..#....', '#######', '..#...#', '..#...#', '.#....#', '.#....#', '#...##.'], プ: ['#####.#.', '....##.#', '....#.#.', '....#...', '...#....', '..#.....', '.#......'],
  セ: ['..#....', '..#....', '#######', '..#...#', '..#..#.', '..#....', '...####'], ル: ['..#.#..', '..#.#..', '..#.#..', '..#.#..', '..#.#.#', '.#..##.', '#...#..'],
  オ: ['....#..', '#######', '....#..', '...##..', '..#.#..', '##..#..', '...##..'], デ: ['.###.#.#', '........', '#####...', '...#....', '...#....', '..#.....', '##......'],
  ン: ['#.....#', '.#....#', '......#', '.....#.', '....#..', '..##...', '##.....'], ネ: ['...#...', '.#####.', '.....#.', '...##..', '.###.#.', '#..#..#', '...#...'],
  ユ: ['.......', '.#####.', '.....#.', '.....#.', '.....#.', '#######', '.......'], キ: ['...#...', '.#####.', '...#...', '...#...', '#######', '...#...', '...#...'],
  ッ: ['.......', '.......', '#..#..#', '#..#..#', '.....#.', '....#..', '..##...'],
  // abstract signs
  雪: ['#..#..#', '.#.#.#.', '..###..', '#######', '..###..', '.#.#.#.', '#..#..#'], 月: ['..####.', '.###...', '###....', '###....', '###....', '.###...', '..####.'],
  球: ['..###..', '.#####.', '#######', '.......', '#.....#', '.#...#.', '..###..'], 矢: ['#......', '##.....', '.##....', '..##...', '.##....', '##.....', '#......'], 湯: ['.#..#..', '#..#...', '.#..#..', '.......', '#######', '.#####.', '..###..'] };
const rnd = (a, b, c = 0) => { let h = Math.imul(a, 374761393) + Math.imul(b, 668265263) + Math.imul(c, 1274126177) | 0; h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) & 0xffff) / 65535 };
// glyph as merged rows; dir says which way the sign looks. put(x,y,z,w,h,l)
function glyph(ch, x, y, z, v, dir, put, d = .07) {
  const G = GLYPH[ch], n = G[0].length; G.forEach((row, j) => { for (let i = 0; i < n;) { if (row[i] !== '#') { i++; continue } let k = i; while (row[k] === '#') k++; const u = i * v, w = (k - i) * v, Y = y + (G.length - 1 - j) * v;
    if (dir === '+z') put(x + u, Y, z, w, v, d); else if (dir === '-z') put(x - u - w, Y, z - d, w, v, d); else if (dir === '+x') put(x, Y, z - u - w, d, v, w); else put(x - d, Y, z + u, d, v, w); i = k } }); return n * v }


// ---- colours: s = half (0 south, 1 north); the west shop and the east hall of each half have their own colours, so every quarter looks different ----
const N = { dk: 0x2a3040, dk2: 0x3a4256, met: 0x707b90, pale: 0xdfe5ee, snow: 0xeef3fa, warm: 0xffe2b0 };
const SHOP = [{ wall: 0xb4e0d2, trim: 0x2c6460, pan: 0x78b8a8, a: 0x2fe6e0, b: 0x8dffc0, word: 'カプセル', caps: [0x2fe6e0, 0x8dffc0, 0xf4f8ff, 0xffd257] }, { wall: 0xecc4c8, trim: 0x6a3a5c, pan: 0xb98aa6, a: 0xff3fae, b: 0xffb83a, word: 'オデン', caps: [0xff5fb8, 0xffb83a, 0xfff1d8, 0xc88bff] }];
const HALL = [{ wall: 0xe8d2a6, trim: 0x7a4f2c, pan: 0xc99a5e, a: 0xffb83a, b: 0xff6a4a, word: '湯', caps: [0xffb83a, 0xff6a4a, 0xfff1d8, 0xffd257] }, { wall: 0xc3b8ea, trim: 0x473a7a, pan: 0x8f80c8, a: 0x9d7bff, b: 0x7fd8ff, word: '月', caps: [0x9d7bff, 0x7fd8ff, 0xf4f0ff, 0xff8fd0] }];
const UP = 0x6dffb4, DOWN = 0xffa23a, LID = { croof: 1, block: 1, tower: 1, roof: 1, board: 1, screen: 1 }; // green light = up to the roofs, orange = down to the alley; nobody gets on top of LID
const colour = (k, s, x, y) => { const P = x < 5.9 ? SHOP[s] : HALL[s]; return ({ land: 0x74768a, slab: y > 4 ? 0x8d95ac : 0x7f8398, rail: 0x4a546c, wall: P.wall, low: 0x5c6884, step: 0x9aa4b5, post: N.dk2, shelter: P.pan, board: N.dk, screen: N.dk2, roof: P.trim, camp: s ? 0xb9a9c4 : 0xa4bccb, croof: N.dk2, block: P.pan, shop: P.pan, tower: 0xcfd6e2 })[k] };
function build(h) {
  const nc = { nc: 1 }; for (const [a, b, c, d] of land()) h.b(a, 0, b, c - a, M, d - b, 0x74768a);
  for (const s of [0, 1]) {
    const B = (x, y, z, w, H, l, c, o) => s ? h.b(-x - w, y, -z - l, w, H, l, c, o) : h.b(x, y, z, w, H, l, c, o), D = (x, y, z, w, H, l, c, e) => B(x, y, z, w, H, l, c, e ? { nc: 1, e } : nc), lamp = (x, y, z, k) => h.lamp(s ? -x : x, y, s ? -z : z, k);
    const light = (x, y, z, w = 1.6, l = .3, k = 1.2) => { D(x - w / 2, y - .06, z - l / 2, w, .06, l, 0xfff4e0, 1.7); lamp(x, y - .3, z, k) };
    structure((x0, z0, x1, z1, y0, y1, k) => { const w = x1 - x0, l = z1 - z0, H = y1 - y0; if (w < .01 || l < .01) return; const P = x0 < 5.9 ? SHOP[s] : HALL[s];
      if (k === 'up' || k === 'down') { D(x0, y0, z0, w, H, l, k === 'up' ? UP : DOWN, 1.7); return }
      if (LID[k]) B(x0, y1, z0, w, 30 - y1, l, 0, { inv: 1 }); B(x0, y0, z0, w, H, l, colour(k, s, x0, y1));
      if (k === 'rail') w > l ? D(x0, y1, z0 + l / 2 - .04, w, .05, .08, y1 > 5 ? P.b : P.a, 1.5) : D(x0 + w / 2 - .04, y1, z0, .08, .05, l, y1 > 5 ? P.b : P.a, 1.5);
      if ((k === 'wall' || k === 'camp') && y0 === M) D(x0 - .03, M, z0 - .03, w + .06, .24, l + .06, k === 'camp' ? N.dk2 : P.trim);
      if (k === 'wall' && y1 > 5.2 && y0 < 5.2 && x0 !== -2.2 && x0 !== 2) D(x0 - .05, 4.98 + (y1 > 6 ? .3 : 0), z0 - .05, w + .1, .1, l + .1, P.a, 2);
      if (k === 'croof' || k === 'roof' || k === 'block' || k === 'tower') { D(x0 - .1, y1, z0 - .1, w + .2, .14, l + .2, N.snow); D(x0 - .06, y1 - .14, z0 - .06, w + .12, .08, l + .12, P.b, 1.9) }
      if (k === 'board' || k === 'screen') D(x0 - .04, y1 - .1, z0 - .04, w + .08, .08, l + .08, P.a, 2.2);
      if (k === 'post') D(x0 - .03, y0 + 1.5, z0 - .03, w + .06, .08, l + .06, P.b, 1.8);
      if (k === 'shop') for (let i = 0; i < 5; i++) { D(x1, M + .4, z0 + .3 + i * 1.95, .05, 1.8, 1.5, i % 2 ? N.dk2 : P.trim); D(x1 + .02, M + 1, z0 + .55 + i * 1.95, .05, .95, 1, i % 2 ? N.warm : P.caps[i % 4], .8) }
      if (k === 'block' && y0 === M && w > 2 && y1 > 6) for (const f of [0, 1]) { if (z0 < -29 && !f) continue; const n = Math.floor(w / 1.6), q = w / n; for (let i = 0; i < n; i++) { D(x0 + i * q + .15, M + .5, f ? z1 : z0 - .05, q - .3, 1.7, .05, i % 3 ? N.warm : P.trim, i % 3 ? .8 : 0); D(x0 + i * q + .1, M + 2.5, f ? z1 : z0 - .4, q - .2, .1, .4, i % 2 ? P.trim : P.wall) } }
    });
    decor(s, { B, D, lamp, light, sign: (ch, x, y, z, v, dir, c, e = 2.6, d) => glyph(ch, x, y, z, v, dir, (...a) => D(...a, c, e), d) });
  }
  for (const s of [-1, 1]) { h.b(-BX - 1, 0, s > 0 ? BZ : -BZ - 1, 2 * BX + 2, 30, 1, 0, { inv: 1 }); h.b(s > 0 ? BX : -BX - 1, 0, -BZ, 1, 30, 2 * BZ, 0, { inv: 1 }) }
}
function decor(s, { B, D, lamp, light, sign }) { // everything here is without collision and flat on, in or above a mass
  const P = SHOP[s], Q = HALL[s], word = (t, x, y, z, v, dir, c, e) => { for (const k of t) x += (dir === '-z' ? -1 : 1) * (sign(k, x, y, z, v, dir, c, e) + v) }, wide = (t, v) => [...t].reduce((a, k) => a + GLYPH[k][0].length * v + v, 0);
  // door frames: x or z wall, opening a..b, at = wall face low side, t = thickness
  const frame = (ax, a, b, at, y, c, t = .3) => { const o = .06; if (ax === 'x') { D(a - .12, y, at - o, .14, 2.28, t + 2 * o, c, 1.8); D(b - .02, y, at - o, .14, 2.3, t + 2 * o, c, 1.8); D(a - .12, y + 2.28, at - o, b - a + .28, .13, t + 2 * o, c, 1.8) } else { D(at - o, y, a - .12, t + 2 * o, 2.28, .14, c, 1.8); D(at - o, y, b - .02, t + 2 * o, 2.3, .14, c, 1.8); D(at - o, y + 2.28, a - .12, t + 2 * o, .13, b - a + .28, c, 1.8) } };
  frame('x', -4.5, -2, -18, M, P.a); frame('z', -13, -10.6, -10, M, P.a); frame('z', -14, -11.4, -.3, M, P.a); frame('z', -13, -10.6, -10.3, 0, DOWN);
  frame('x', 9, 11.6, -14.3, M, Q.a); frame('x', 7, 9.6, -26, M, Q.a); frame('z', -21, -18.4, 6, M, Q.a); frame('z', -24.4, -21.8, 15.7, M, Q.a); frame('z', -17.5, -15, 6, U, UP); frame('z', -20.6, -18.6, 15.7, U, UP);
  for (const [ax, a, b, at] of [['x', -20, -17.6, -23.3], ['z', -28.6, -26.2, -14.3], ['z', -28.8, -26.4, 14], ['x', 18, 20.2, -26.3], ['x', 21, 22.8, -6.3], ['z', -13.4, -11.2, 19]]) frame(ax, a, b, at, M, 0xdfe8ff);
  // signs that name the quarters
  { const v = 4.8 / wide(P.word, 1), w = 4.8; word(P.word, -5 - w / 2, U + .6, -13, v, '+z', P.a, 1.7); word(P.word, -5 + w / 2, U + .6, -13.4, v, '-z', P.a, 1.7) }
  D(7, 8.7, -16, 8, 3.6, .3, N.dk); sign(Q.word, 9.7, 9.1, -15.7, .4, '+z', Q.a, 3); sign(Q.word, 12.4, 9.1, -16, .4, '-z', Q.a, 3); D(6.9, 12.3, -16.06, 8.2, .1, .42, Q.b, 2.4); D(8, 6.05, -13.98, 6.2, .1, .3, Q.b, 2); for (let i = 0; i < 7; i++) { D(6.6 + i * 1.4, 5.3, -14.02 + .06, .5, .55, .4, i % 2 ? Q.a : Q.b, 1.5) }
  { const x = 1.6, z = -11.6; for (let j = 0; j < 9; j++) for (let i = 0; i < 5; i++) { const c = P.caps[(i + j * 3) % 4]; D(x + .3 + i * .9, M + .5 + j * .74, -9.2, .7, .54, .05, c, 1.05); D(x + .3 + i * .9, M + .5 + j * .74, z - .05, .7, .54, .05, c, 1.05); if (i < 3) D(6.6, M + .5 + j * .74, z + .15 + i * .75, .05, .54, .6, c, 1.05); if (i < 3) D(x - .05, M + .5 + j * .74, z + .15 + i * .75, .05, .54, .6, c, 1.05) } } // capsule tower
  // lift tower over the tunnel mouth, a tram looking out of the dark
  for (const f of [0, 1]) { const z = f ? 1.5 : -1.55; for (let j = 0; j < 4; j++) D(16.4, M + .8 + j * 1.5, z, 2.2, .9, .05, N.warm, .8); D(15.9, M, z, .12, 6.8, .05, Q.a, 2.2); D(18.9, M, z, .12, 6.8, .05, Q.a, 2.2) } for (let j = 0; j < 4; j++) D(19, M + .8 + j * 1.5, -1.1, .05, .9, 2.2, N.warm, .8); sign('矢', 13.95, 7.2, -.6, .2, '-x', UP, 2.4);
  D(13.93, .1, -1.1, .07, 2.45, 2.4, 0x10141f); D(13.88, .35, -.95, .06, 1.9, 2.1, 0xe6ebf2); D(13.84, 1.2, -.8, .05, .85, 1.8, 0x1b2436); for (const z of [-.8, .45]) D(13.82, .5, z, .06, .24, .4, 0xfff4e0, 3); D(13.83, .85, -.95, .05, .12, 2.1, Q.a, 2.4); D(13.9, 2.6, -1.3, .1, .12, 2.8, Q.a, 2.2);
  for (const z of [-.62, .5]) D(0, .004, z, 14, .014, .12, N.met); for (let i = 0; i < 14; i++) D(.4 + i, .002, -.85, .22, .01, 1.7, 0x3a4256);
  const D0 = D;
  // the stop: shelter, lit wall panels, lanterns under the decks
  D(-9.1, 2.4, -.95, 3.8, .12, 1.9, N.snow); for (const f of [0, 1]) { D(-8.8, .5, f ? .8 : -.85, 1.5, 1.4, .05, N.warm, .9); D(-7.1, .5, f ? .8 : -.85, 1.5, 1.4, .05, P.a, .7); D(-9, 2.2, f ? .8 : -.85, 3.6, .1, .05, P.b, 2.2) }
  const panelN = (a, b, z0, out = 1, y = 0, e = .85) => { const D = (x, Y, z, w, H, l, c, g) => D0(x, Y, out > 0 ? z0 : z0 - l, w, H, l, c, g), z = 0; const n = Math.max(1, Math.round((b - a) / 1.7)), q = (b - a) / n; for (let i = 0; i < n; i++) { const k = (i * 7 + (a | 0) + 40) % 5; if (k === 0) { D(a + i * q + .15, y + .15, z, q - .3, 1.9, .04, N.dk2); D(a + i * q + .3, y + 1.2, z, q - .6, .6, .06, N.warm, e) } else { D(a + i * q + .12, y + .45, z, q - .24, 1.45, .04, k === 1 ? P.trim : k === 2 ? N.dk2 : 0x4b5570); if (k > 1) D(a + i * q + .25, y + .65, z, q - .5, .85, .06, k === 3 ? N.warm : P.caps[i % 4], e * (k === 3 ? 1 : .8)) } } D(a, y + 2.12, z, b - a, .08, .08, i2(a) ? P.a : Q.a, 2) }, i2 = a => (a | 0) & 1;
  const panelE = (a, b, x, y = 0, e = .85) => { const n = Math.max(1, Math.round((b - a) / 1.7)), q = (b - a) / n; for (let i = 0; i < n; i++) { const k = (i * 7 + (a | 0) + 40) % 5; D(x, y + .4, a + i * q + .12, .04, 1.5, q - .24, k % 2 ? P.trim : 0x4b5570); if (k !== 1) D(x - .01, y + .62, a + i * q + .27, .06, .9, q - .54, k === 3 ? N.warm : P.caps[(i + k) % 4], e * .85) } D(x - .02, y + 2.12, a, .08, .08, b - a, P.a, 2) };
  panelN(-10, -2.2, -4); panelN(2.2, 12.4, -4); panelN(-14, -4.7, -22); panelN(-10, -1.7, -18, -1); panelN(-21, -14.2, -21); panelN(-9.8, -2.2, -10, -1); panelE(-18, -13.3, -14); panelE(-10.4, -4.1, -14); panelE(-9.8, -4.2, -10.04); panelE(-18, -16.2, -10.04); panelE(-15.8, -10.2, -2.04); panelE(-25.4, -18.2, -23);
  for (const [x, z] of [[-12, -11.7], [-12, -5.7], [-3.2, -20], [-22, -23], [-22, -20], [-17.5, -19.5], [-7.5, -12.2], [-4, -12.2], [0, -2], [-12, -15.5], [-12, -20], [-7.5, -20]]) { const open = (x === -12 && (z === -15.5 || z === -20)) || x === -7.5 && z === -20; if (open) { lamp(x, 2.4, z, 1.1); D(x - 2, 2.72, z - .02, 4, .04, .04, N.dk); for (let i = 0; i < 4; i++) D(x - 1.65 + i, 2.32, z - .14, .28, .36, .28, i % 2 ? DOWN : P.a, 2) } else light(x, M - SL, z, 1.2, .25, 1.3) }
  for (const [x, z, w, l] of [[-13.2, -16.5, 1.6, 2.2], [-12, -8.4, 1.4, 1.8], [-8.6, -20.6, 2.6, 1.2], [-7, 2.2, 3, 1], [4, -3, 2.4, 1.1], [-12.6, -21, 1.2, 1]]) { D(x, .002, z, w, .008, l, 0x3f6a8c, .55); D(x + .2, .003, z + .25, w * .6, .01, .1, P.a, .8) } // wet floor
  // rooms
  for (const [x, z] of [[-7.4, -12], [-3, -12.4], [-7.4, -16.8], [-2.4, -16.4]]) light(x, U - SL, z); for (const [x, z] of [[7.5, -20.2], [14.5, -20.2], [11, -24.6], [11, -15.6]]) { light(x, U - SL, z); light(x, 8.4, z) } light(11, 8.4, -20.2, 3, .5, 1.8);
  for (const [x, z] of [[-18.6, -28.2], [-15.2, -25], [-21.9, -24.3], [20.4, -28.2], [15, -28.6], [21, -7.2], [20, -11.5], [22, -11.5]]) light(x, M + 2.9, z, 1.4, .3, 1.3); light(0, U - SL, -2, .3, 1.6, 1.2); for (const z of [-14.8, -9.6]) light(-21.4 + 1.6, U - SL, z, .5, .3, .8);
  for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++) D(-9.68, M + .7 + j * .62, -17.3 + i * .66, .06, .44, .5, P.caps[(i * 2 + j) % 4], .95); // capsule wall in the shop
  D(6.32, M + .05, -25.68, .6, 1, 3.6, Q.trim); D(12.9, M + 1.2, -25.68, 2.6, 1.1, .05, N.dk); sign(Q.word, 13.7, M + 1.35, -25.62, .12, '+z', Q.b, 1.8, .03); for (let i = 0; i < 5; i++) D(6.32, M + 1.5, -17.8 + i * .7, .05, .8, .45, i % 2 ? Q.pan : Q.trim);
  // kiosk, screens, camps
  sign('球', -4, 5.35, -25, .15, '+z', P.b, 2.2); sign('湯', -1, 5.35, -25, .15, '+z', P.a, 2.2); for (const [z0, z1] of [[-14, -10.3], [-10.3, -6.6]]) for (const f of [0, 1]) { D(f ? 16.3 : 15.95, M + .4, z0 + .25, .05, 1.7, z1 - z0 - .5, Q.pan); D(f ? 16.31 : 15.94, M + 1, z0 + .6, .05, .7, z1 - z0 - 1.2, Q.a, .8) } for (const f of [0, 1]) { D(-17.6, M + .4, f ? -8.7 : -9.05, 3.2, 1.7, .05, P.pan); sign('雪', f ? -16.7 : -15, M + .55, f ? -8.7 : -9.05, .19, f ? '+z' : '-z', P.a, 2.2) }
  sign('矢', -16.6, M + .9, -25.95, .14, '-z', 0xdfe8ff, 1.6, .03);
  // painted ways on the street: white = the ring road, dashes point the way; arrows to stairs in the colour of the stair
  const way = (p, c, f, y = M) => { for (let i = 1; i < p.length; i++) { const [a, b] = p[i - 1], [d, e] = p[i], L = Math.hypot(d - a, e - b), n = Math.max(1, Math.round(L / .9)), al = Math.abs(d - a) > Math.abs(e - b); D(Math.min(a, d) - (al ? 0 : 1), y + .002, Math.min(b, e) - (al ? 1 : 0), Math.abs(d - a) + (al ? 0 : 2), .008, Math.abs(e - b) + (al ? 2 : 0), f); for (let j = 0; j < n; j++) { const u = (j + .5) / n, x = a + (d - a) * u, z = b + (e - b) * u; D(x - (al ? .25 : .07), y + .012, z - (al ? .07 : .25), al ? .5 : .14, .012, al ? .14 : .5, c, 1.35) } } };
  const wh = [0xf2f6ff, 0x9698b4]; way([[-18.8, -22.8], [-18.8, -10]], ...wh); way([[-19, -10], [-19, 3.6]], ...wh); way([[-14, -23.4], [5, -23.4]], ...wh); way([[4, -22.4], [4, -12]], ...wh); way([[6.6, -12.4], [15.4, -12.4]], ...wh); way([[-9.6, -5.6], [13.4, -5.6]], ...wh); way([[17.6, -13.6], [17.6, -3]], ...wh); way([[0, -4.6], [0, 0]], ...wh);
  way([[-17.8, -19.6], [-14, -19.6]], DOWN, 0x5b5f74, 0); way([[-12, -21], [-12, -4]], DOWN, 0x5b5f74, 0); way([[-12, -2.6], [12, -2.6]], DOWN, 0x5b5f74, 0); way([[-12.6, -20], [-2, -20]], DOWN, 0x5b5f74, 0);
  // ---- outside: house fronts, gaps with a railing where the city shows ----
  const edge = (side, u, n, H, k) => { const G = side ? P : Q, o = (a, y, out, len, hh, d, c, e) => side === 1 ? D(a, M + y, -BZ + out - d, len, hh, d, c, e) : side === 0 ? D(BX - out, M + y, a, d, hh, len, c, e) : D(-BX + out - d, M + y, a, d, hh, len, c, e), sg = (ch, a, y, v, c) => side === 1 ? sign(ch, a, M + y, -BZ, v, '+z', c, 2.2) : side === 0 ? sign(ch, BX, M + y, a, v, '-x', c, 2.2) : sign(ch, -BX, M + y, a, v, '+x', c, 2.2);
    if (!H) { o(u, -.6, 0, n, 1.55, .3, N.dk2); o(u, .95, .03, n, .1, .36, N.snow); o(u, .7, .03, n, .06, .03, G.a, 1.6); for (let i = 0; i <= n / 1.5; i++) o(u + i * (n - .1) / Math.floor(n / 1.5), 1.05, -.1, .1, .75, .1, N.met); o(u, 1.75, -.08, n, .1, .14, N.met); return }
    const c = [G.trim, G.pan, G.wall][k % 3]; o(u, -M, 0, n, H + M, 3.4, c); o(u - .1, H, .12, n + .2, .22, 3.6, G.trim); o(u, H + .22, .06, n, .1, 3.5, N.snow); o(u + .15, 2.75, .5, n - .3, .12, .5, G.trim); o(u + .15, 2.68, .5, n - .3, .07, .07, k % 2 ? G.a : G.b, 2.2);
    const m = Math.max(1, Math.floor((n - .4) / 1.5)), q = (n - .4) / m; for (let i = 0; i < m; i++) { const a = u + .2 + i * q; if ((i + k) % 3 === 0) { o(a + .1, .1, .04, q - .2, 2.3, .04, N.dk2); o(a + .25, 1.4, .06, q - .5, .8, .03, N.warm, .8) } else { o(a + .1, .9, .04, q - .2, 1.5, .04, N.warm, .75); o(a + q / 2 - .04, .9, .07, .08, 1.5, .04, N.dk) } for (let y = 3.6; y < H - 1; y += 1.6) if ((i + k + (y * 2 | 0)) % 3) o(a + .3, y, .04, q - .6, .8, .04, N.warm, .75) } if (n > 4) sg(['球', '湯', '月', '雪'][k % 4], u + n / 2 - .5, H + .4, .18, k % 2 ? G.a : G.b) };
  for (const a of [[1, -14, 6.2, 5.6, 2], [1, 3.2, 5, 0], [1, 8.4, 5.4, 7.2, 1], [0, -26, 3.4, 5.4, 0], [0, -6, 4.4, 0], [0, -1.4, 5, 6.4, 3], [2, -7, 3.4, 7.4, 1], [2, -3.4, 3.6, 0], [2, .4, 5.4, 5.6, 2], [1, -23, 8.8, 3.6, 4], [1, 14, 9, 3.6, 5], [0, -30, 3.8, 3.6, 4], [0, -14, 7.8, 3.6, 5], [2, -30, 6.8, 3.6, 6], [2, -23, 15.8, 6.2, 7], [0, -22.4, 8.2, 4, 3]]) edge(...a);
}

// ---- far city: towers with lit bands, flying traffic, the track going on. [x,y,z,w,h,l,color,glow] ----
function extra() {
  const O = [], add = (...a) => O.push(a), cols = [0x2fe6e0, 0xff3fae, 0xffb83a, 0x9d7bff, 0x8dffc0, 0xfff0d0], body = [0x232b45, 0x2a2f4e, 0x1f2940, 0x33304f];
  add(-160, -31, -160, 320, 1, 320, 0x141a2e);
  add(-BX - 4.5, -3, -BZ - 4.5, 2 * BX + 9, 2.9, 2 * BZ + 9, 0x3a4256); add(-16, -30, -22, 32, 27, 44, 0x1b2238);
  let n = 0; for (let ring = 0; ring < 3; ring++) { const cnt = [16, 22, 26][ring]; for (let i = 0; i < cnt; i++) {
    const a = (i + rnd(i, ring, 1) * .55) / cnt * Math.PI * 2, r = [48, 72, 102][ring] + rnd(i, ring, 2) * 14, x = Math.cos(a) * r, z = Math.sin(a) * r * 1.08, w = 5 + rnd(i, ring, 3) * 6 + ring * 2, l = 5 + rnd(i, ring, 4) * 6 + ring * 2, H = [8, 17, 30][ring] + rnd(i, ring, 5) * [14, 24, 34][ring]; if (Math.abs(z) < l / 2 + 4) continue; n++;
    const X = x - w / 2, Z = z - l / 2, c = body[(i + ring) % 4], g = cols[(i * 5 + ring) % 6], m = cols[(i * 3 + ring + 2) % 6]; add(X, -30, Z, w, H + 30, l, c); add(X + w * .15, H, Z + l * .15, w * .7, 2 + rnd(i, 6) * 4, l * .7, c); add(X - .1, H, Z - .1, w + .2, .35, l + .2, 0xcdd8ea);
    const fx = Math.abs(x) > Math.abs(z), k = ring === 2 ? 4 : 6; // lit bands on the side that looks at the plaza
    for (let j = 0; j < k; j++) { const y = -4 + (H + 1) * (j + .5 + rnd(i, j, 8) * .4) / k, q = .3 + rnd(i, j, 9) * .6, e = .7 + rnd(i, j, 10) * .7, warm = rnd(i, j, 11) > .3 ? 0xffd9a0 : 0xaee6ff; if (fx) add(x > 0 ? X - .1 : X + w, y, Z + l * (1 - q) * rnd(i, j, 12), .1, .55, l * q, warm, e); else add(X + w * (1 - q) * rnd(i, j, 12), y, z > 0 ? Z - .1 : Z + l, w * q, .55, .1, warm, e) }
    if (i % 2 === 0) { if (fx) add(x > 0 ? X - .14 : X + w, 0, z - .2, .14, H * .8, .4, g, 2); else add(x - .2, 0, z > 0 ? Z - .14 : Z + l, .4, H * .8, .14, g, 2) } if (i % 3 === 0) add(X - .15, H - 1.2, Z - .15, w + .3, .25, l + .3, m, 2); if (i % 4 === 1) { add(x - .15, H + 3, z - .15, .3, 7, .3, c); add(x - .3, H + 10, z - .3, .6, .6, .6, 0xff3040, 4) } } }
  // giant glowing signs between the towers
  const big = (ch, x, y, z, v, dir, c, e) => glyph(ch, x, y, z, v, dir, (...a) => add(...a, c, e), .3);
  [...'ネオン'].forEach((k, i) => big(k, -20 + i * 7.6, 17, -48, .9, '+z', 0xff3fae, 2.2)); [...'ユキ'].forEach((k, i) => big(k, 16 - i * 7.6, 17, 48, .9, '-z', 0x2fe6e0, 2.2));
  big('月', 46, 12, 10, 1.2, '-x', 0xffb83a, 2.2); big('雪', -46, 12, -8, 1.2, '+x', 0x9d7bff, 2.2); big('球', -34, 10, 30, .7, '+x', 0x8dffc0, 2); big('湯', 34, 10, -26, .7, '-x', 0xff3fae, 2);
  // the track goes on into the city on both sides, with a far tram
  for (const q of [-1, 1]) { const x = q > 0 ? BX + 4.5 : -BX - 124; add(x, -.9, -2.3, 119.5, .8, 4.6, 0x3a4256); add(x, -.1, -2.3, 119.5, .12, .15, q > 0 ? 0x2fe6e0 : 0xff3fae, 2); add(x, -.1, 2.15, 119.5, .12, .15, q > 0 ? 0x2fe6e0 : 0xff3fae, 2); for (let i = 0; i < 5; i++) add(q * (26 + i * 20) - .8, -30, -1, 1.6, 29.2, 2, 0x2a3040); add(q * 58 - 7, .2, -1.4, 14, 2.8, 2.8, 0xcfd6e2); add(q * 58 - 6.6, 1.3, -1.45, 13.2, .8, 2.9, 0xffe6b8, 1.2) }
  // flying traffic in lanes
  for (let i = 0; i < 90; i++) { const lane = i % 6, u = (rnd(i, 1, 40) - .5) * 180, y = [9, 14, 21, 6, 12, 26][lane], off = [33, -33, 50, -50, 52, -52][lane] + rnd(i, 2, 40) * 1.5, c = i % 2 ? 0xff5a4a : 0xfff4e0; lane < 4 ? add(u, y, off, 1.1, .16, .3, c, 2.6) : add(off, y, u, .3, .16, 1.1, c, 2.6) }
  return O;
}

const PI = Math.PI, grid = (xs, zs, yaw) => xs.flatMap(x => zs.map(z => [x, z, M, yaw]));
const HALF = [{ n: '南西', x: -18.5, z: -27.5, points: [...grid([-20, -18.6, -17.2], [-29.3, -28], PI), [-20, -26.6, M, PI], [-18.6, -26.6, M, PI]] }, { n: '南東', x: 19, z: -28.5, points: grid([16.9, 20.9, 22.2], [-28, -26.9], PI) }, { n: '東', x: 22, z: -11, points: grid([21.6, 22.4], [-13.2, -12, -10.8, -9.6], PI) }];
const camps = [...HALF, ...HALF.map((c, i) => ({ n: ['北東', '北西', '西'][i], x: -c.x, z: -c.z, points: c.points.map(([x, z, y, a]) => [-x, -z, y, a - PI]) }))].map(c => ({ ...c, y: M }));
export default {
  id: 'neon', name: 'ネオン五番街', sub: '雪の夜、三層の街。路地、大通り、屋根の橋', BX, BZ, build, levels: [0, M, U], main: 1, levelNames: ['下の路地（0 m）', '大通り（2.8 m）', '屋根と橋（5.6 m）'], planCut: -7,
  camps, start: [0, 3], spawns: [camps[0].points, camps[3].points],
  flags: [{ n: 'A', x: -5, z: -15.6, y: U }, { n: 'B', x: 0, z: 0, y: 0 }, { n: 'C', x: 5, z: 15.6, y: U }],
  sites: [{ n: 'A', x: 5, z: 15.6, y: U }, { n: 'B', x: 17.6, z: 16, y: M }],
  ground: () => 0, view: [30, 38, 20], floor: (x, z) => 0,
  look: { sky: ['#0b1030', '#1c2358', '#4a3a78', '#2a2a55'], sun: { color: 0xdfe8ff, k: 2.0, dir: [-.5, .8, -.33] }, hemi: { sky: 0xc6d2ff, ground: 0xb49cc0, k: 2.6 }, fog: { color: 0x34346a, near: 40, far: 190 }, snow: { color: 0xeaf2ff, count: 420 }, groundColors: [0x5a6078, 0x5c627c, 0x565c74], hills: 'none', extra }
};
export { land, structure, STOP, LOW, M as MAIN, U as UPPER };
