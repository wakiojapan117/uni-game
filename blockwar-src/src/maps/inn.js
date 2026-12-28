// Original map "湯けむり旅館", version 2: a hot-spring inn on a steep slope, collision mirrored at z = 0, every side dressed differently.
// Levels: 0 river bank, boiler cellar, service tunnel | 2.8 garden, inn, street, back lane, source cave | 5.6 guest rooms, gallery, covered bridges, upper bath.
// x: hillside -30..-15 (5.6) | back lane -15..-8 | inn -8..8 | tea rooms and garden 8..17 (cellar below) | river bank 17..30 (0).
import { fbm, hash } from '../noise.js';
const BX = 30, BZ = 41, L1 = 2.8, L2 = 5.6, H = 2.5, H2 = 2.7;
const C = { tim: 0x4b3227, tim2: 0x6e4b34, deck: 0x8e6446, pla: 0xeae2d4, tile: 0x3b4252, tile2: 0x4c5568, snow: 0xeef3fa, st: 0x8a9099, st2: 0x6c737e, st3: 0xa3a8ae, bam: 0xb99d5c, bam2: 0x8f7742, wat: 0x4fb3b8, fall: 0xa8e2e4, lan: 0xff7a34, sho: 0xffdca6, ind: 0x2c4672, leaf: 0x2f6b58, leaf2: 0x24564a, taru: 0xc7a06a, pap: 0xf3ece0, red: 0xb8402c };
Object.assign(C, { rock: 0x6b7078, rock2: 0x595e67, earth: 0x4e4a4c, wood: 0xa06f48, wood2: 0x93643f, tat: 0xc9bb80, tat2: 0xd4c78f, iron: 0x3a3f49, rust: 0x9a4a2c, plank: 0x86603f });

// flat rectangles [x0, z0, x1, z1] minus holes
function cut(rects, holes) {
  let L = rects; for (const [a, b, c, d] of holes) { const n = []; for (const [x0, z0, x1, z1] of L) { if (a >= x1 || c <= x0 || b >= z1 || d <= z0) { n.push([x0, z0, x1, z1]); continue } const u = Math.max(a, x0), w = Math.min(c, x1); if (a > x0) n.push([x0, z0, a, z1]); if (c < x1) n.push([c, z0, x1, z1]); if (b > z0) n.push([u, z0, w, b]); if (d < z1) n.push([u, d, w, z1]) } L = n } return L
}
const YU = ['....#....', '#..###...', '#.#.#.#..', '##..#..#.', '#...#..#.', '#...#.#..', '....##...', '...#.....'];
// --- plan data of one half (z >= 0) ---
const P = {
  low: [[8, 0, 16.5, 11], [13, 11, 15.6, 26], [15.6, 13.4, 17, 15.8], [16.5, 5, 17, 7.4]], // hollow at level 0
  lowOpen: [[9, 0, 13, 1.3], [13, 22, 15.6, 26]], // holes in its ceiling (stairs)
  l1Stairs: [[13.5, 34, 17, 37]],
  cave: [[-19.5, 10, -15, 12.4], [-19.5, 0, -17, 12.4], [-23, 0, -17, 4], [-19.5, 12.4, -17, 16.5]], caveOpen: [[-19.5, 12.4, -17, 16.5]],
  l2Stairs: [[-18.5, 18.5, -15, 21.5], [-18.5, 34, -15, 37]], pool: [-27, 9, -20.5, 15]
};
const SK = .36; // floor layer: thicker than one stair step, so that the last step up meets one box only (people step over one box at a time)

function build(kit) {
  const nc = { nc: 1 }; let flip = false;
  const add = (t, a) => { if (flip) { a = [...a]; a[2] = t === 'b' ? -a[2] - a[5] : -a[2] } t === 'b' ? kit.b(...a) : kit[t](...a) }, b = (...a) => add('b', a), lamp = (...a) => add('lamp', a), steam = (...a) => add('steam', a);
  const sym = f => { flip = false; f(1); flip = true; f(-1); flip = false }; // f(side): side 1 = north (+z), -1 = south
  const cap = (x, y, z, w, l) => b(x, y, z, w, 30 - y, l, 0, { inv: 1 }); // nobody stands on roofs and wall tops
  const run = (ax, at, from, L, y) => (o, dy, w, h, c, k) => ax ? b(at - w / 2, y + dy, from - o, w, h, L + 2 * o, c, k) : b(from - o, y + dy, at - w / 2, L + 2 * o, h, w, c, k);

  // --- building parts ---
  function wall(ax, at, from, to, y, H, holes = [], T = .35) {
    const p = (a, c, lo, hi, col, t = T, o) => { if (c - a > .01 && hi - lo > .01) ax ? b(at - t / 2, y + lo, a, t, hi - lo, c - a, col, o) : b(a, y + lo, at - t / 2, c - a, hi - lo, t, col, o) }, F = T + .1, i = .015; let q = from;
    for (const [a, c, lo, hi, kind] of holes) {
      p(q, a, 0, H, C.pla); p(a, c, 0, lo, C.pla); p(a, c, hi, H, C.pla); q = c;
      if (kind === 1) p(a, c, lo, hi, C.sho, .1, { e: 1.05 }); if (kind) p(a, c, lo, hi, 0, T, { inv: 1 });
      if (kind) { const n = Math.round((c - a) / (kind === 1 ? .45 : 1.7)), t = kind === 1 ? .025 : .05; for (let j = 1; j < n; j++) { const m = a + (c - a) * j / n; p(m - t, m + t, lo, hi, C.tim2, .16, nc) } if (kind === 1) p(a, c, (lo + hi) / 2 - .025, (lo + hi) / 2 + .025, C.tim2, .16, nc) }
      p(a - .14, a + i, lo, hi + .14, C.tim, F, nc); p(c - i, c + .14, lo, hi + .14, C.tim, F, nc); p(a, c, hi - i, hi + .14, C.tim, F, nc); if (lo) p(a - .14, c + .14, lo - .1, lo + i, C.tim, F, nc)
    }
    p(q, to, 0, H, C.pla); let s = from; for (const [a, c] of [...holes.filter(h => !h[2]).map(h => [h[0] - .14, h[1] + .14]), [to, to]]) { p(s, a, 0, .42, C.tim2, T + .06, nc); s = c } p(from, to, H - .22, H, C.tim, F, nc)
  }
  const lantern = (x, y, z, s = .36, power = 1) => { b(x - s / 2, y, z - s / 2, s, s * 1.25, s, C.lan, { e: 1.7, nc: 1 }); for (const q of [-.06, s * 1.25]) b(x - s * .32, y + q, z - s * .32, s * .64, .06, s * .64, C.tim, nc); lamp(x, y, z, power) };
  const paper = (x, y, z, power, top) => { b(x - .3, y, z - .3, .6, .4, .6, C.sho, { e: 1.6, nc: 1 }); b(x - .03, y + .4, z - .03, .06, Math.max(.05, top - y - .4), .06, C.tim, nc); lamp(x, y - .15, z, power) }; // lamp hanging from a ceiling at "top"
  function roof(x0, x1, z0, z1, y, n, step, sides = [1, 1, 1, 1]) { // stepped tiles with snow; sides: does the west, east, low-z, high-z side slope
    b(x0, y, z0, x1 - x0, .2, z1 - z0, C.tim2); const [w, e, s, t] = sides, q = (d, dy, h, c) => { const a = x0 + d * w, k = x1 - d * e, f = z0 + d * s, g = z1 - d * t; if (k - a > .2 && g - f > .2) b(a, y + .2 + dy, f, k - a, h, g - f, c, nc) };
    for (let i = 0; i < n; i++) { q(i * step, i * .34, .16, i % 2 ? C.tile2 : C.tile); q(i * step + .12, i * .34 + .16, .18, C.snow) } q(n * step, n * .34, .16, C.tile); q(n * step + .12, n * .34 + .14, .16, C.snow); cap(x0, y + .2, z0, x1 - x0, z1 - z0)
  }
  const yard = (ax, at, from, to, y = L1, H = 2.9) => { // plaster wall with a tiled, snowy top
    const L = to - from, q = run(ax, at, from, L, y); q(0, 0, .4, H - .3, C.pla); q(.03, 0, .5, .5, C.st2, nc); q(.1, H - .3, .8, .12, C.tile, nc); q(.05, H - .18, .6, .14, C.tile2, nc); q(.02, H - .04, .45, .14, C.snow, nc);
    for (let k = 0, n = Math.max(1, Math.round(L / 3)); k <= n; k++) { const m = from + (L - .16) * k / n; ax ? b(at - .23, y + .5, m, .46, H - .8, .16, C.tim, nc) : b(m, y + .5, at - .23, .16, H - .8, .46, C.tim, nc) } ax ? cap(at - .35, y + H, from, .7, L) : cap(from, y + H, at - .35, L, .7)
  };
  const fence = (ax, at, from, to, y, H) => { // bamboo
    const L = to - from, q = run(ax, at, from, L, y); q(0, 0, .2, H, C.bam); for (let k = .1; k < L - .05; k += .3) ax ? b(at - .15, y, from + k, .3, H + .08, .1, C.bam2, nc) : b(from + k, y, at - .15, .1, H + .08, .3, C.bam2, nc); for (const u of [.25, .78]) q(0, H * u, .36, .1, C.tim2, nc); q(0, H + .02, .28, .09, C.snow, nc); ax ? cap(at - .2, y + H, from, .4, L) : cap(from, y + H, at - .2, L, .4)
  };
  const rail = (ax, at, from, to, y) => { // open balustrade: stops feet, not bullets
    const L = to - from; if (L < .2) return; const q = run(ax, at, from, L, y); q(0, 0, .12, .92, 0, { inv: 1 }); q(0, .84, .14, .08, C.tim, nc); q(0, .42, .07, .06, C.tim2, nc); const n = Math.max(1, Math.round(L / 1.1)); for (let k = 0; k <= n; k++) { const m = from + (L - .1) * k / n; ax ? b(at - .06, y, m, .12, .95, .1, C.tim, nc) : b(m, y, at - .06, .1, .95, .12, C.tim, nc) }
  };
  const rails = (ax, at, from, to, y, gaps = []) => { let s = from; for (const [a, c] of gaps) { rail(ax, at, s, a, y); s = c } rail(ax, at, s, to, y) };
  const stairs = (x0, z0, x1, z1, y, dir, base, c = C.st, c2 = C.st3) => { // 7 treads of .5 m, 2.8 m up; dir: way up '+x' '-x' '+z' '-z'
    for (let i = 0; i < 7; i++) { const h = y + .35 * (i + 1) - base, k = i * .5, col = i % 2 ? c : c2; dir === '+x' ? b(x0 + k, base, z0, .5, h, z1 - z0, col) : dir === '-x' ? b(x1 - k - .5, base, z0, .5, h, z1 - z0, col) : dir === '+z' ? b(x0, base, z0 + k, x1 - x0, h, .5, col) : b(x0, base, z1 - k - .5, x1 - x0, h, .5, col) }
  };
  const slab = (rects, holes, top, t, c, o) => { for (const [x0, z0, x1, z1] of cut(rects, holes)) if (x1 - x0 > .01 && z1 - z0 > .01) b(x0, top - t, z0, x1 - x0, t, z1 - z0, c, o) };
  const planks = (x0, z0, x1, z1, y, ax = 0) => { const n = Math.round((ax ? x1 - x0 : z1 - z0) / .5); for (let k = 1; k < n; k++) ax ? b(x0 + k * .5 - .015, y, z0, .03, .008, z1 - z0, C.tim2, nc) : b(x0, y, z0 + k * .5 - .015, x1 - x0, .008, .03, C.tim2, nc) };
  const paving = (x0, z0, x1, z1, y, sd = 0) => { for (let x = x0; x < x1 - .1; x++) for (let z = z0; z < z1 - .1; z++) { const q = hash(x * 3 | 0, z * 3 | 0, 8 + sd), w = Math.min(1, x1 - x), l = Math.min(1, z1 - z); if (q > .06) b(x + .04, y, z + .04, w - .08, .014 + q * .012, l - .08, q > .72 ? 0xb4b7ba : q > .35 ? 0x9da1a6 : 0x898e95, nc) } };
  const mats = (x0, z0, x1, z1, y) => { const nx = Math.round((x1 - x0) / 1.8), nz = Math.round((z1 - z0) / .9), w = (x1 - x0) / nx, l = (z1 - z0) / nz; for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) b(x0 + i * w + .03, y, z0 + j * l + .03, w - .06, .012, l - .06, (i + (j >> 1)) % 2 ? C.tat : C.tat2, nc) };
  const beams = (x0, x1, z0, z1, y, n = 4) => { for (let k = 0; k < n; k++) b(x0, y - .16, z0 + (z1 - z0 - .18) * (k + .5) / n, x1 - x0, .16, .18, C.tim2, nc) };
  const posts = (L, y, h, s = .22) => { for (const [x, z] of L) b(x - s / 2, y, z - s / 2, s, h, s, C.tim) };
  const boulder = (x, z, w, l, h, s = 1) => { // rock that fills its rectangle; the broken outline is drawn round a plain core
    b(x + .12, 0, z + .12, w - .24, h, l - .24, C.st2); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const q = n => hash(i + s * 7, j, n), t = h * (.45 + q(1) * .62) + (i % 3 && j % 3 ? h * .22 : 0); b(x + w * i / 4, 0, z + l * j / 4, w / 4, t, l / 4, [C.st, C.st2, 0x7b828c, C.st3][q(2) * 4 | 0], nc); if (q(3) > .3) b(x + w * i / 4 + .06, t, z + l * j / 4 + .06, w / 4 - .12, .12, l / 4 - .12, C.snow, nc) } cap(x, 0, z, w, l)
  };
  const pine = (x, z, y = 0, s = 1) => { b(x - .22, y, z - .22, .44, 2.7 * s, .44, C.tim2, nc); [[1.5, .1, .15, 2.5], [1.75, -.3, .3, 3], [1.2, .35, -.25, 3.55], [1.35, -.1, -.2, 4.1], [.8, .1, .1, 4.65]].forEach(([r, u, v, h], i) => { r *= s; b(x + u - r, y + h * s, z + v - r * .85, 2 * r, .42, 1.7 * r, i % 2 ? C.leaf2 : C.leaf, nc); b(x + u - r * .8, y + h * s + .42, z + v - r * .7, 1.6 * r, .13, 1.4 * r, C.snow, nc) }) };
  const bamboo = (x, z, y, k) => { b(x, y, z, .12, 4.2 + (k * 7 % 5) * .35, .12, k % 2 ? 0x7d9f55 : 0x94ad62, nc); b(x - .4, y + 3.4 + (k % 4) * .3, z - .4, .9, .22, .9, 0x5f8a4a, nc); b(x - .34, y + 3.62 + (k % 4) * .3, z - .34, .78, .08, .78, C.snow, nc) };
  const pineAt = pine;
  const closed = (x0, z0, x1, z1, y, n, step, s) => roof(x0, x1, z0, z1, y, n, step, s);
  const jag = (ax, at, from, to, y, H, out, sd) => { for (let k = 0, a = from; a < to - .05; k++) { const q = n => hash(k, n, 31 + sd), l = Math.min(to - a, 1.2 + q(4) * .9), h = H * (.8 + q(1) * .5), d = 1.2 + q(3) * 1.2, c = [C.st, C.st2, 0x7b828c, C.rock][q(2) * 4 | 0], p = q(5) * .25; ax ? b(out < 0 ? at - d - p : at + p, y, a, d, h, l, c, nc) : b(a, y, out < 0 ? at - d - p : at + p, l, h, d, c, nc); ax ? b((out < 0 ? at - d - p : at + p) + .1, y + h, a + .1, d - .2, .16, l - .2, C.snow, nc) : b(a + .1, y + h, (out < 0 ? at - d - p : at + p) + .1, l - .2, .16, d - .2, C.snow, nc); a += l } };
  const shoji = (ax, at, from, to, lo, hi) => { const L = to - from, q = run(ax, at, from, L, 0); q(.1, lo - .1, .14, hi - lo + .2, C.tim, nc); q(0, lo, .2, hi - lo, C.sho, { e: 1.05, nc: 1 }); for (let k = 1, n = Math.round(L / .5); k < n; k++) { const m = from + L * k / n - .025; ax ? b(at - .12, lo, m, .24, hi - lo, .05, C.tim2, nc) : b(m, lo, at - .12, .05, hi - lo, .24, C.tim2, nc) } q(0, (lo + hi) / 2 - .025, .24, .05, C.tim2, nc) };
  const noren = (x, y, z0, z1, side, yu) => { const n = 4, w = (z1 - z0) / n; for (let i = 0; i < n; i++) b(x - .03, y, z0 + i * w + .02, .06, .95, w - .04, C.ind, nc); b(x - .06, y + .95, z0 - .1, .12, .1, z1 - z0 + .2, C.tim, nc); if (yu) YU.forEach((r, j) => [...r].forEach((c, i) => { if (c === '#') b(side > 0 ? x + .03 : x - .06, y + .8 - j * .09, (z0 + z1) / 2 + (side > 0 ? .4 - (i + 1) * .09 : -.4 + i * .09), .03, .09, .09, C.pap, nc) })) };

  const front = (x0, x1, z, y, h) => { // house front that closes the field at |z| = BZ
    b(x0, y, z, x1 - x0, h, .6, C.pla); b(x0, y, z - .06, x1 - x0, .5, .1, C.st2, nc); b(x0, y + h - .22, z - .06, x1 - x0, .22, .1, C.tim, nc); for (let k = 0, n = Math.max(1, Math.round((x1 - x0) / 2.4)); k <= n; k++) b(x0 + (x1 - x0 - .16) * k / n, y + .5, z - .05, .16, h - .7, .1, C.tim, nc)
  };

  // ================= ground of the slope =================
  for (const s of [-1, 1]) { b(-BX - 1, 0, s < 0 ? -BZ - 1 : BZ, 2 * BX + 2, 30, 1, 0, { inv: 1 }); b(s < 0 ? -BX - 1 : BX, 0, -BZ, 1, 30, 2 * BZ, 0, { inv: 1 }) }
  sym(sd => {
    const N = sd > 0;
    // level 1: stone mass with cellar and tunnel cut out, then the floors on it
    slab([[-15, 0, 17, BZ]], [...P.low, ...P.l1Stairs], L1 - SK, L1 - SK, C.rock);
    slab(P.low, P.lowOpen, L1 - SK, .02, C.earth, nc);
    const wood = [[-8, 0, -5, 9.5], [-5, 7, 5, 9.5], [5, 0, 8, 9.5], [-8, 9.5, 8, 18], [8, 0, 13, 9], [-8, 23, 4, 31], [9, 21.5, 17, 29], [-7, 34, 7, BZ], [13, 0, 17, 9.4]], gaps = [...P.lowOpen, ...P.l1Stairs];
    slab([[-15, 0, 17, BZ]], [...gaps, ...wood], L1, SK, C.snow); slab(wood, gaps, L1, SK, C.wood);
    // level 2: the hillside with the source cave
    slab([[-BX, 0, -15, BZ]], [...P.cave, ...P.l2Stairs, P.pool], L2 - SK, L2 - SK, C.rock); slab([...P.cave, ...P.l2Stairs], [], L1, L1, C.st3); slab(P.cave, P.caveOpen, L2 - SK, .02, C.rock2, nc); slab([P.pool], [], L2 - .3, L2 - .3, C.st);
    const w2 = [[-24.5, 0, -15, 4], [-BX, 0, -24.5, 6], [-27, 20, -20.5, 27], [-BX, 33, -20.5, BZ]];
    slab([[-BX, 0, -15, BZ]], [...P.caveOpen, ...P.l2Stairs, P.pool, ...w2], L2, SK, C.snow); slab(w2, [], L2, SK, C.wood2);

    // stairs: [from level, way up]
    stairs(17, 17.5, 20.5, 20.5, 0, '-x', 0); stairs(13.5, 34, 17, 37, 0, '-x', 0); stairs(13, 22.5, 15.6, 26, 0, '+z', 0, C.plank, C.wood); // river -> garden, river -> yard, tunnel -> storehouse
    stairs(-18.5, 18.5, -15, 21.5, L1, '-x', L1); stairs(-18.5, 34, -15, 37, L1, '-x', L1); stairs(-19.5, 13, -17, 16.5, L1, '+z', L1, C.rock, C.st2); // lane -> hillside twice, cave -> upper bath
    stairs(-7.8, 12.5, -5.6, 16, L1, '+z', L1, C.plank, C.wood); stairs(-5, 3.5, -3, 7, L1, '+z', L1, C.plank, C.wood); stairs(-5.5, 28.6, -2, 30.8, L1, '-x', L1, C.plank, C.wood); // hall, court, annex

    // ================= inn, main floor =================
    wall(1, -8, 0, 18, L1, H, [[1.2, 4.4, .9, 2.1, 1], [5.9, 8.3, 0, 2.2], [10.1, 12.4, 0, 2.2], [13.4, 17, .9, 2.1, 1]]);
    wall(1, 8, 1.2, 18, L1, H, [[3.6, 6, 0, 2.2], [10.4, 13.4, .9, 2.1, 1], [14.4, 16.8, 0, 2.2]]);
    wall(0, 9.5, -7.8, 7.8, L1, H, [[-6.9, -4.5, 0, 2.2], [-2.6, 2.6, .9, 2.1, 1], [4, 6.4, 0, 2.2]]);
    wall(0, 18, -8, 8, L1, H, [[-6.6, -3.4, .9, 2.1, 1], [-1.6, 1.6, 0, 2.3], [1.9, 3.7, .9, 2.1, 2], [4.4, 6.8, .9, 2.1, 1]]);
    posts([[-5.15, 2.6], [5.15, 2.6], [5.15, 7.15], [-1.7, 7.15], [1.7, 7.15]], L1, H); posts([[-1.5, 11.5], [3.4, 13.8]], L1, H);
    // tea rooms on the river side; the service stair from the cellar runs between them
    wall(0, 1.45, 8, 13, L1, H); wall(1, 13, 0, 9, L1, H, [[4, 6.6, 0, 2.2], [7.2, 8.4, .9, 2.1, 2]]); wall(0, 9, 8, 13, L1, H, [[9.6, 12, 0, 2.2]]);
    // ================= upper floor =================
    const up = [[-8, 0, 8, 18], [-1.5, 18, 1.5, 23], [3, 18, 8, 19.5], [-8, 23, 4, 31], [4, 26, 9, 28.4], [9, 21.5, 17, 29], [12, 19.7, 14.2, 21.5], [-15, 7, -8, 9.4], [-15, 24.2, -8, 26.6]];
    slab(up, [[-5, 0, 5, 7], [-7.8, 11.5, -1.5, 16], [-5.5, 28.6, -1.5, 30.8]], L2, .3, C.wood2); slab([[8, 0, 13, 9]], [], L2, .3, C.snow);
    wall(1, -8, 0, 18, L2, H2, [[1, 3, .95, 2.2, 1], [3.8, 5.6, .95, 2.2, 2], [7.1, 9.3, 0, 2.3], [11.6, 15.4, .9, 2.2, 1]]);
    wall(1, 8, 0, 18, L2, H2, [[3.6, 6, 0, 2.3], [11, 16, .9, 2.2, 1]]);
    wall(0, 9.5, -7.8, 7.8, L2, H2, [[-3.9, -1.5, 0, 2.3], [4.9, 7.3, 0, 2.3]]);
    wall(0, 18, -8, 8, L2, H2, [[-6.8, -3.8, .95, 2.2, 2], [-1.2, 1.2, 0, 2.3], [4.2, 6.6, 0, 2.3]]);
    wall(1, 1.2, 9.7, 17.8, L2, H2, [[13.9, 16.3, 0, 2.3]]);
    rails(1, -5, 0, 7, L2, [[-1, 0]]); rails(1, 5, 0, 7, L2, [[0, 1.2]]); rails(0, 7, -3, 5, L2, [[1.2, 3.2]]); posts([[-5.1, 2.6], [5.1, 2.6], [5.1, 7.1], [-2.9, 7.1]], L2, H2, .2);
    rails(1, -1.5, 11.5, 16, L2, [[12.6, 14.4]]); rails(0, 11.5, -7.8, -1.5, L2); rail(0, 16, -5.6, -1.5, L2); rail(1, -5.6, 13, 16, L2);
    rails(1, 13, 0, 9, L2, [[6.4, 8.4]]); fence(0, 9, 8.2, 13, L2, 2.4);
    rails(0, 19.5, 3, 8, L2, [[4.4, 6.2]]); rail(1, 3, 18, 19.5, L2); rail(1, 8, 18, 19.5, L2);
    const bridge = (x0, z0, x1, z1, ax) => { const W = .16; for (const e of [0, 1]) { const q = ax ? run(1, e ? x1 - W / 2 : x0 + W / 2, z0, z1 - z0, L2) : run(0, e ? z1 - W / 2 : z0 + W / 2, x0, x1 - x0, L2); q(0, 0, W, .95, C.tim2); q(0, .95, W, 1.35, 0, { inv: 1 }); q(0, .93, .24, .08, C.tim, nc); q(0, 2.3, .3, .2, C.tim, nc) } const n = 4; for (let k = 0; k <= n; k++) for (const e of [0, 1]) ax ? b(e ? x1 - .2 : x0, L2, z0 + (z1 - z0 - .2) * k / n, .2, 2.4, .2, C.tim, nc) : b(x0 + (x1 - x0 - .2) * k / n, L2, e ? z1 - .2 : z0, .2, 2.4, .2, C.tim, nc); roof(x0 - (ax ? .6 : 0), x1 + (ax ? .6 : 0), z0 - (ax ? 0 : .6), z1 + (ax ? 0 : .6), L2 + 2.5, 2, .55, ax ? [1, 1, 0, 0] : [0, 0, 1, 1]) };
    bridge(-1.5, 18.2, 1.5, 22.8, 1); bridge(-15, 7, -8.2, 9.4, 0); bridge(-15, 24.2, -8.2, 26.6, 0); for (const z of [7, 9.28, 24.2, 26.48]) { b(-15, L2 + .95, z, 3.2, 1.35, .12, C.sho, { e: .9 }); for (let k = 0; k < 7; k++) b(-15 + k * .5, L2 + .95, z - .02, .05, 1.35, .16, C.tim2, nc) }
    // annex: laundry / bath house below, one big room above
    wall(0, 23, -8, 4, L1, H, [[-6.7, -4.3, 0, 2.2], [-2.6, .4, .9, 2.1, 1]]); wall(0, 31, -8, 4, L1, H, [[-6, -3, .9, 2.1, 1], [.8, 3.2, 0, 2.2]]); wall(1, 4, 23.2, 30.8, L1, H, [[24.2, 26.4, .9, 2.1, 2], [27.4, 29.8, 0, 2.2]]); wall(1, -8, 23.2, 30.8, L1, H, [[23.8, 26.2, 0, 2.2]]); wall(1, -1.6, 23.2, 28.4, L1, H, [[25.4, 27.8, 0, 2.2]], .25);
    wall(0, 23, -8, 4, L2, H2, [[-6.6, -3.6, .95, 2.2, 2], [-1.2, 1.2, 0, 2.3]]); wall(0, 31, -8, 4, L2, H2, [[-5, -1.4, .9, 2.2, 1]]); wall(1, 4, 23.2, 30.8, L2, H2, [[26, 28.4, 0, 2.3]]); wall(1, -8, 23.2, 30.8, L2, H2, [[24.2, 26.6, 0, 2.3]]); wall(0, 27.4, -5, 1.4, L2, H2, [], .2);
    bridge(4.2, 26, 8.8, 28.4, 0); b(4.2, L2 + .95, 28.28, 4.6, 1.35, .12, C.sho, { e: .9 }); for (let k = 0; k < 10; k++) b(4.2 + k * .5, L2 + .95, 28.26, .05, 1.35, .16, C.tim2, nc); stairs(12, 16.2, 14.2, 19.7, L1, '+z', L1, C.plank, C.wood); rails(1, 14.2, 19.7, 21.4, L2, [[19.9, 21.3]]); rail(1, 12, 19.7, 21.4, L2); posts([[12.15, 21.2], [14.05, 21.2]], L1, H);
    wall(1, 9, 21.5, 29, L2, H2, [[23, 25, .9, 2.2, 1], [26, 28.4, 0, 2.3]]); wall(0, 29, 9.2, 17, L2, H2, [[11, 14, .9, 2.2, 1]]); wall(0, 21.5, 9.2, 17, L2, H2, [[9.6, 11.4, .9, 2.2, 1], [12.1, 14.1, 0, 2.3], [14.8, 16.4, .95, 2.2, 1]]); b(16.6, L2, 21.7, .4, H2, 7.1, C.pla);
    rail(0, 28.6, -5.5, -1.5, L2); rail(1, -1.5, 28.6, 30.8, L2);
    // storehouse over the tunnel stair
    wall(1, 9, 21.5, 29, L1, H, [[25.8, 28.2, 0, 2.2]]); wall(0, 29, 9, 17, L1, H, [[13.4, 15.8, 0, 2.2]]); wall(0, 21.5, 9, 17, L1, H, [[9.6, 12, 0, 2.2], [13.6, 15.4, 1, 2.1, 1]]); b(16.6, L1, 21.7, .4, H, 7.1, C.pla); rail(1, 13, 22, 26, L1); rail(0, 21.9, 13, 15.6, L1); b(15.6, L1, 21.7, 1, 1, 4.3, C.wood2);
    // ================= lane, street, garden, yards =================
    yard(0, 22.3, -15, -11, L1); yard(0, 31.6, -12, -8, L1); yard(1, 8.2, 18.2, 20.4, L1);
    fence(0, 9.4, 15, 17, L1, 2.4); boulder1(11, 10.9, 3.2, 3.4, 2.9, 2);
    rails(1, 17, 0, 9.3, L1, [[1.4, 3.2]]); rails(1, 17, 9.6, 21.3, L1, [[10.4, 12.2], [17.5, 20.5]]); fence(1, 16.9, 29.2, 34, L1, 2.4); fence(1, 16.9, 37, BZ, L1, 2.4); rail(0, 34, 13.5, 17, L1); rail(0, 37, 13.5, 17, L1);
    // start camp: guest house
    wall(1, -7, 34, BZ, L1, H, [[37.4, 39.8, 0, 2.2]]); wall(1, 7, 34, BZ, L1, H, [[37.4, 39.8, 0, 2.2]]); wall(0, 34, -7, 7, L1, H, [[-4.6, -2.2, 0, 2.2], [1, 5, .9, 2.1, 1]]);
    fence(1, 9.4, 31.5, BZ, L1, 2.6); fence(1, -9.4, 36.2, BZ, L1, 2.6);
    // ================= hillside =================
    wall(0, 4, -24.5, -16, L2, H2, [[-23.6, -21.8, .9, 2.2, 1], [-20.8, -18.4, 0, 2.3]]); wall(1, -16, 1.4, 4, L2, H2); wall(1, -25, 1.2, 6, L2, H2); wall(0, 6, -BX, -25, L2, H2, [[-29.3, -26.9, 0, 2.3]]); rails(1, -15, 0, 7, L2, [[0, 1.4]]); fence(0, 1.55, -16, -15, L2, 2.4);
    fence(0, 8, -BX, -26.2, L2, 2.4); fence(1, -15.1, 9.6, 12.8, L2, 2.3); rails(1, -15, 12.8, 18.5, L2, [[13.6, 15.4]]); fence(1, -15.1, 21.6, 24.2, L2, 2.4); fence(1, -15.1, 28.7, 34, L2, 2.4); fence(1, -15.1, 37, BZ, L2, 2.4); fence(0, 28.9, -18.9, -15.2, L2, 2.4); rail(0, 18.5, -18.5, -15, L2); rail(0, 21.5, -18.5, -15, L2); rail(0, 34, -18.5, -15, L2); rail(0, 37, -18.5, -15, L2); rail(1, -19.5, 12.5, 16.5, L2); rail(1, -17, 12.5, 16.5, L2); rail(0, 12.3, -19.5, -17, L2);
    fence(0, 17.8, -27, -15.1, L2, 2.5); fence(1, -18, 6.6, 9.8, L2, 2.4);
    wall(1, -20.5, 20, 27, L2, H2, [[22.4, 24.8, 0, 2.3]]); wall(0, 27, -27, -20.5, L2, H2, [[-26.2, -23.8, 0, 2.3]]); wall(0, 20, -27, -20.5, L2, H2, [[-25, -22.4, 0, 2.3]]); wall(1, -27, 20, 27, L2, H2, [[22, 25, .9, 2.2, 1]]);
    wall(0, 33, -BX, -20.5, L2, H2, [[-29.2, -26.8, 0, 2.3], [-25, -22, .9, 2.2, 1]]); wall(1, -20.5, 33, BZ, L2, H2, [[37.6, 40, 0, 2.3]]); fence(1, -18.7, 37.2, BZ, L2, 2.5); fence(0, 31, -BX, -26, L2, 2.4);
    for (const [x, z0, z1, y, h] of [[-BX - .2, 0, 6.2, L2, H2], [-BX - .2, 33, BZ, L2, H2], [BX - .1, 0, 6.2, 0, 2.6], [BX - .1, 33, BZ, 0, 2.6]]) wall(1, x + .05, z0, z1, y, h, [[z0 + 1.6, z0 + 4.4, .9, 2.1, 1]], .3);
    // ================= river bank =================
    wall(0, 6, 24.5, BX, 0, 2.6, [[26.8, 29.2, 0, 2.2]]); wall(1, 24.5, 1.2, 6, 0, 2.6, [[2.4, 4.6, .9, 2.1, 1]]); fence(0, 8, 26.2, BX, 0, 2.5);
    boulder0(19.8, 20.9, 6.2, 5.2, 3.3, 3); fence(0, 9, 19.6, 22.6, 0, 2.5);  fence(0, 31, 25, BX, 0, 2.5);
    wall(0, 33, 21, BX, 0, 2.6, [[26.6, 29, 0, 2.2], [22.4, 25.4, .9, 2.1, 1]]); wall(1, 21, 33, BZ, 0, 2.6, [[37.6, 40, 0, 2.2]]); fence(1, 19, 37.3, BZ, 0, 3.2);
    const rim = (x0, z0, x1, z1, y, h) => { for (const [a, c, d, e] of [[x0, z0, x1, z0 + .5], [x0, z1 - .5, x1, z1], [x0, z0 + .5, x0 + .5, z1 - .5], [x1 - .5, z0 + .5, x1, z1 - .5]]) b(a, y, c, d - a, h, e - c, C.st3) };
    rim(21, 10, 28, 16, 0, .3); b(21.5, .02, 10.5, 6, .16, 5, C.wat, nc); b(-27, L2 - .3, 9, 6.5, .2, 6, C.wat, nc);
    // cellar: boiler and wood store
    b(10.6, 0, 3.6, 2.4, 2.5, 3.2, N ? C.iron : C.rust); b(8, 0, 1.3, .3, 2.6, 9.7, C.rock2, nc); 
  });
  // ================= pieces on the middle line =================
  yard(0, 0, -12.3, -8.2, L1, 3.9); wall(1, 8, -1.2, 1.2, L1, H, [[-1.1, 1.1, 0, 2.2]]); fence(0, 0, 15.1, 16.95, L1, 2.6); 
  wall(1, -16, -1.4, 1.4, L2, H2, [[-1.4, 1.4, 0, 2.3]]); wall(1, -25, -1.2, 1.2, L2, H2, [[-1.2, 1.2, 0, 2.3]]); wall(1, 24.5, -1.2, 1.2, 0, 2.6, [[-1.2, 1.2, 0, 2.2]]); b(20, 0, -2.4, 1.6, 5, 4.8, C.plank); wall(1, 26.1, -1.5, 1.5, 0, 2.6, [], .2); wall(1, -26.5, -1.5, 1.5, L2, H2, [], .2); wall(0, 0, -21.6, -17.4, L2, H2, [], .2); fence(0, 0, 17, 20, 0, 5); closed(19.3, -3, 22.3, 3, 5, 2, .6); posts([[20.2, -2.7], [21.4, -2.7], [20.2, 2.7], [21.4, 2.7]], 0, 5, .16);
  for (let i = 0; i < 7; i++) b(12.5 - i * .5 - .5, 0, -1.3, .5, .35 * (i + 1), 2.6, i % 2 ? C.st : C.st3); // cellar -> court
  function boulder1(x, z, w, l, h, s) { boulderAt(x, L1, z, w, l, h, s) } function boulder0(x, z, w, l, h, s) { boulderAt(x, 0, z, w, l, h, s) }
  function boulderAt(x, y, z, w, l, h, s) { b(x + .12, y, z + .12, w - .24, h, l - .24, C.st2); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const q = n => hash(i + s * 7, j, n), t = h * (.45 + q(1) * .62) + (i % 3 && j % 3 ? h * .22 : 0); b(x + w * i / 4, y, z + l * j / 4, w / 4, t, l / 4, [C.st, C.st2, 0x7b828c, C.st3][q(2) * 4 | 0], nc); if (q(3) > .3) b(x + w * i / 4 + .06, y + t, z + l * j / 4 + .06, w / 4 - .12, .12, l / 4 - .12, C.snow, nc) } cap(x, y + h, z, w, l) }
  // ================= roofs (nobody gets on top) =================
  sym(sd => {
    const N = sd > 0, D = L2 + H2;
    closed(-9, 0, -4.4, 7, D, 3, .7, [1, 1, 0, 0]); closed(4.4, 0, 9, 7, D, 3, .7, [1, 1, 0, 0]); closed(-9, 6.4, 9, 19, D, 6, .95); // inn, round the open court
    closed(-9, 22.2, 5, 32, D, 5, .9); // annex
    closed(8.4, 21, 17.6, 29.6, D, 4, .8); // storehouse: tall and white
    for (const y of [0, L1]) for (let k = 0; k < 6; k++) { b(16.98, y + .1, 21.7 + k * 1.25, .06, 1.1, .9, k % 2 ? C.tile2 : C.tile, nc) } b(16.98, L1 + 2.6, 24.6, .06, 1.2, 1.2, C.sho, { e: .9, nc: 1 }); b(16.96, L1 + 2.5, 24.5, .06, 1.4, 1.4, C.tim, nc);
    closed(-7.9, 33.3, 7.9, BZ, L1 + H, 4, .9, [1, 1, 1, 0]); // guest house
    closed(-25.4, 0, -15.2, 4.8, D, 3, .8, [0, 1, 0, 1]); closed(-BX, 0, -24.4, 6.8, D, 3, .8, [0, 1, 0, 1]); // changing house, shrine
    closed(-27.7, 19.3, -19.8, 27.7, D, 4, .8); closed(-BX, 32.3, -19.8, BZ, D, 4, .9, [0, 1, 1, 0]); // rest house, mountain hut
    closed(23.9, 0, BX, 6.7, 2.6, 3, .7, [1, 0, 0, 1]); closed(20.3, 32.3, BX, BZ, 2.6, 4, .8, [1, 0, 1, 0]); // boat house, river hut
    b(8, 5.44, 0, 5.5, .14, 9.5, C.tim, nc);
    // edges of the field
    front(-15, 17, BZ, L1, 3.2); front(-BX, -15, BZ, L2, 3); front(17, BX, BZ, 0, 3.2); closed(-15.6, BZ - .5, -8, BZ + 3, L1 + 3.2, 3, .7, [1, 1, 1, 1]); closed(8.4, BZ - .5, 17.6, BZ + 3, L1 + 3.2, 3, .7, [1, 1, 1, 1]); closed(-19.6, BZ - .5, -15.2, BZ + 3, L2 + 3, 3, .7); closed(17.4, BZ - .5, 20.4, BZ + 3, 3.2, 2, .6);
    jag(1, -BX, 6.8, 32.4, L2, 3.4, -1, sd); jag(1, -BX, 0, 6.8, L2, 5.6, -1, 9 + sd); b(-BX - .3, L2, 6.6, .3, 2.6, 25.8, C.rock);
    for (let k = 0; k < 13; k++) { const z = 6.8 + k * 2; b(BX - .02, 0, z, .3, .75, 1.94, k % 2 ? C.st2 : C.st, nc); b(BX - .04, .75, z + .05, .36, .1, 1.84, C.snow, nc) }
    // paths: stone slabs show the main ways
    paving(-15, 18.2, 8, 21, L1); paving(8.4, 20.4, 9, 21.4, L1, 2); paving(8.4, 16.2, 17, 20.2, L1, 1); paving(5, 23, 8, 34, L1, 3); paving(-14.6, .2, -12.4, 5, L1, 4); paving(-13.6, 5, -10.6, 18, L1, 4); paving(-11, 21, -8.4, 31, L1, 5); paving(-7, 31.6, 5, 33.8, L1, 6); paving(-15, 34, -9.8, 36, L1, 7); paving(9, 30, 13.4, 36, L1, 8); paving(-4.6, .2, 4.6, 6.6, L1, 9);
    paving(-20.4, 17, -18.6, 34, L2, 10); paving(-18.6, 27, -15.4, 29, L2, 10); paving(-20.4, 4.4, -16, 9, L2, 11); paving(-30, 8.4, -28, 31, L2, 12); paving(-20, 9.2, -16.2, 12.2, L2, 13);
    paving(17.4, 20.8, 19.4, 37, 0, 14); paving(26.6, 16.6, 29.6, 30.6, 0, 15); paving(17.4, 0, 19.8, 17, 0, 16); paving(20, 26.4, 26, 30, 0, 17); paving(20, 4, 24, 8, 0, 18);
    // indoor floors
    mats(8.3, 1.8, 12.8, 8.8, L1 + .001); mats(1.5, 10, 7.7, 17.6, L2 + .001); mats(-26.7, 20.3, -20.8, 26.7, L2 + .001); mats(-6.7, 34.3, 6.7, 40.8, L1 + .001); planks(-7.8, 9.7, 7.8, 17.8, L1 + .001); planks(-7.8, .1, -5, 9.3, L1 + .001, 1); planks(5, .1, 7.8, 9.3, L1 + .001, 1); planks(-5, 7, 5, 9.3, L1 + .001); planks(-7.8, 23.2, 3.8, 28.5, L1 + .001); planks(-7.8, 23.2, 3.8, 28.5, L2 + .001); planks(9.2, 25.7, 16.6, 28.8, L1 + .001); planks(9.2, 21.7, 16.6, 28.8, L2 + .001); planks(-24.4, .2, -16.2, 3.8, L2 + .001); planks(21, 33.2, 29.9, 40.9, .001); planks(24.6, .1, 29.9, 5.8, .001);
    planks(13.1, .2, 16.9, 9.2, L1 + .001, 1); planks(-1.4, 18.2, 1.4, 23, L2 + .001); planks(-15, 7.2, -8.2, 9.2, L2 + .001, 1); planks(-15, 24.4, -8.2, 26.4, L2 + .001, 1);
    // light
    for (const [x, z] of [[-3, 14.5], [3.5, 11.6], [4, 15.6]]) paper(x, L1 + 2, z, 2.6, L1 + H); for (const [x, z] of [[-6.4, 1.2], [6.4, 1.2], [-6.4, 7.8], [6.4, 8], [0, 8.2], [10.6, 4], [10.8, 7.4], [-4.8, 25.6], [1.4, 26.6], [-5.4, 29.6], [11, 26.8], [-4, 38], [4, 38]]) paper(x, L1 + 2.05, z, 2.4, L1 + H);
    for (const [x, z] of [[-6.4, 1], [6.4, 1], [-6.4, 8.2], [0, 8.2], [5.8, 8.4], [4.6, 14], [-.2, 14], [-5, 17], [-5, 25.6], [1.4, 25.4], [1, 29.4], [-20, 2], [-27.4, 3], [-23.8, 23.6], [-27.6, 37], [-23, 37], [11, 25.2], [14.8, 24.4]]) paper(x, L2 + 2.2, z, 2.4, L2 + H2);
    for (const [x, z] of [[27.2, 3], [23.4, 37], [27.8, 37]]) paper(x, 2.05, z, 2.4, 2.6);
    for (const [x, z] of [[9.4, 5.2], [14.8, 3.6], [14.8, 9.6], [14.3, 14.6], [14.3, 20]]) { b(x - .1, 2.2, z - .1, .2, .24, .2, C.lan, { e: 1.8, nc: 1 }); lamp(x, 1.9, z, 5) }
    for (const [x, z] of [[-18.25, 2], [-18.25, 7], [-17.4, 11.2], [-21.4, 2.6]]) { b(x - .1, L1 + 2.2, z - .1, .2, .24, .2, C.lan, { e: 1.8, nc: 1 }); lamp(x, L1 + 1.7, z, 6) }
    for (const [x, y, z] of [[-2, L1 + 1.9, 18.5], [2, L1 + 1.9, 18.5], [-7.2, L1 + 1.9, 22.7], [-3.8, L1 + 1.9, 22.7], [4.5, L1 + 1.9, 27], [-8.5, L1 + 1.9, 5.5], [-8.5, L1 + 1.9, 12.8], [8.6, L1 + 1.9, 13.9], [8.6, L1 + 1.9, 25.4], [9.2, L1 + 1.9, 21.1], [13.4, L1 + 1.9, 6.9], [9.3, L1 + 1.9, 9.4], [-5, L1 + 1.9, 33.5], [-7.4, L1 + 1.9, 37], [7.4, L1 + 1.9, 37], [-15.6, L1 + 1.9, 9.6], [-15.6, L1 + 1.9, 12.8], [-21.1, L2 + 1.9, 4.5], [-18.1, L2 + 1.9, 4.5], [-26.6, L2 + 1.9, 6.5], [-20, L2 + 1.9, 22], [-26.5, L2 + 1.9, 32.5], [-20, L2 + 1.9, 37.2], [-4.7, L2 + 1.9, 9], [3.8, L2 + 1.9, 18.5], [8.5, L2 + 1.9, 3.3], [26.4, 1.9, 6.5], [17.4, 1.9, 4.6], [17.4, 1.9, 7.8], [17.4, 1.9, 13], [17.4, 1.9, 16.2], [26.2, 1.9, 32.5], [20.6, 1.9, 37.2]]) lantern(x, y, z, .3, 1.1);
    // cloth over the main doors; red in the south, blue in the north
    const cloth = N ? C.ind : C.red; for (let k = 0; k < 4; k++) { b(-1.55 + k * .78, L1 + 1.85, 18.2, .74, .5, .05, cloth, nc); b(-6.65 + k * .58, L1 + 1.75, 22.72, .54, .5, .05, cloth, nc); b(-20.75 + k * .58, L2 + 1.85, 4.2, .54, .5, .05, cloth, nc) } for (let k = 0; k < 4; k++) b(-8.24, L1 + 1.75, 10.15 + k * .55, .05, .5, .52, cloth, nc);
    // rooms: pieces on the walls and the few counters that belong to them
    if (N) { b(-1, L1, 10, 3.4, 1, .9, C.tim2); b(-1.05, L1 + 1, 9.95, 3.5, .06, 1, 0xd8b684, nc); for (const [x, c] of [[2.85, 0xe9d9b0], [6.65, 0xd9c48e]]) { b(x, L1 + 1, 9.68, .8, 1.1, .05, c, nc); b(x + .1, L1 + 1.25, 9.7, .6, .22, .05, C.leaf, nc) } } else { b(-1, L1, 10, 3.4, 1, .9, C.tim2); b(-1.05, L1 + 1, 9.95, 3.5, .06, 1, C.taru, nc); for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) b(2.82 + i * .33, L1 + 1.1 + j * .36, 9.7, .25, .26, .05, (i + j) % 3 ? C.taru : C.red, nc) }
    beams(-1.4, 7.8, 9.7, 17.8, L1 + H, 4); beams(-7.8, 3.8, 23.2, 28.4, L1 + H, 3); beams(-7.8, 7.8, 9.8, 17.8, L2 + H2, 4); beams(-7.8, 3.8, 23.2, 30.8, L2 + H2, 4);
    // cellar: glowing boiler, pipes; wood store at the other end
    b(11, .5, 6.78, .8, .8, .06, 0xff6a20, { e: 2, nc: 1 }); b(11.9, .5, 6.78, .8, .8, .06, 0xff6a20, { e: 2, nc: 1 }); b(10.52, .5, 4.4, .06, .8, .9, 0xff6a20, { e: 2, nc: 1 }); lamp(11.8, 1.1, 7.6, 1.6); lamp(10, 1.1, 4.8, 1.4); for (const h of [.35, 1.5, 2.2]) b(10.54, h, 3.54, 2.52, .1, 3.32, C.tim, nc); for (const z of [2.2, 8.4]) b(8.3, 2.1, z, 8.2, .16, .16, N ? 0x9a7a4a : C.rust, nc); for (let i = 0; i < 6; i++) for (let j = 0; j < 5; j++) b(8.3, .06 + j * .34, 7.6 + i * .5, .3 + hash(i, j, 3) * .1, .3, .44, j % 2 ? C.taru : 0xa87b50, nc);
    // open-air baths: broken rock round the pools
    for (let k = 0; k < 15; k++) { const q = n => hash(k, n, 77 + sd); const up = k < 7, x = up ? -27 + k * .95 : 21 + (k - 7) * .9, y = up ? L2 : .3, z = up ? 15 : 15.6; b(x, y, z, .8, .12 + q(1) * .2, .5, [C.st, C.st3, 0x7b828c][q(2) * 3 | 0], nc) }
    for (const [x, y, z, r] of [[-25.6, L2, 10.6, 1.3], [-23.6, L2, 12.6, 1.5], [-21.8, L2, 14, 1.2], [23, .3, 11.4, 1.2], [25, .3, 13.4, 1.5], [26.8, .3, 15, 1.1], [0, L1 + .8, 0, 1.1], [-20.4, L1 + .3, 2.4, 1]]) steam(x, y, z, r);
    // garden behind rails and on masses only
    pineAt(12.6, 12.6, L1 + 2.7, .7); pineAt(23.6, 23, 3.1, .8); if (N) for (let k = 0; k < 16; k++) bamboo(-29.9 + (k % 3) * .16, 9.4 + k * .62, L2, k); else for (let k = 0; k < 6; k++) pineAt(-31.6, 9.5 + k * 4, L2 + 3.2, .8 + (k % 3) * .15);
    b(8.24, 1 + L2, 10.6, .05, 1.2, .8, C.pap, nc);
  });
  // chimney of the boiler: the landmark that shows the river side from everywhere
  b(10.8, L2, -1.1, 2.7, 6.4, 2.2, 0x8a4a36); for (let k = 0; k < 6; k++) b(10.74, L2 + .5 + k * 1.05, -1.16, 2.82, .1, 2.32, k > 3 ? C.pap : 0x6e3a2a, nc); b(10.6, L2 + 6.4, -1.3, 3.1, .35, 2.6, C.tile, nc); cap(10.8, L2 + 6.4, -1.1, 2.7, 2.2); steam(11.9, L2 + 7, 0, 3); steam(11.9, L2 + 8.4, .2, 3.6);
  YU.forEach((r, j) => [...r].forEach((c, i) => { if (c === '#') { b(13.51, L2 + 5.1 - j * .2, .9 - (i + 1) * .2, .05, .2, .2, C.pap, nc); b(10.74, L2 + 5.1 - j * .2, -.9 + i * .2, .05, .2, .2, C.pap, nc) } }));
  // spring basin in the court
  b(-1.3, L1, -1.3, 2.6, .34, 2.6, C.st2); b(-1.05, L1 + .34, -1.05, 2.1, .02, 2.1, C.wat, nc); b(-.35, L1 + .34, -.35, .7, .7, .7, C.st3, nc); lamp(0, L1 + 1.4, 0, 1);
  // bright cave spring
  sym(() => { b(-19.48, L1, .1, .5, .02, 11.8, C.wat, { e: .7, nc: 1 }); b(-19, L1, .1, .12, .1, 11.8, C.st, nc); for (let k = 0; k < 9; k++) { const q = n => hash(k, n, 91); b(-19.5 + q(1) * 2.1, L1 + 2.5 - .16 - q(2) * .3, .6 + k * 1.3, .3 + q(3) * .3, .5, .3 + q(4) * .3, k % 2 ? C.rock : C.st, nc) } for (const z of [4.6, 9]) { b(-17.1, L1 + 1.3, z, .1, .5, .36, C.sho, { e: 1.5, nc: 1 }); lamp(-17.4, L1 + 1.5, z, 5) } steam(-19.2, L1 + .1, 7, .6) });
  b(-22.8, L1, -1, 1, .03, 2, C.wat, { e: .8, nc: 1 }); lamp(-22, L1 + .8, 0, 3); for (let i = 0; i < 5; i++) b(-22.98, L1 + .1 + i * .4, -1.4 + i * .5, .1, .3, .9, i % 2 ? C.st : C.st3, nc);
  for (const s of [-1, 1]) { b(21.55, .5, s * 1.25 - 1, .3, .5, 2, C.wood, nc) } b(21.58, 1.5, -2.45, .06, .2, 4.9, C.red, nc); b(21.58, 2.1, -2.45, .06, .2, 4.9, C.pap, nc);

}
export default {
  id: 'inn', name: '湯けむり旅館', sub: '灯りのともる宿と露天風呂', BX, BZ, build, steps: true, cut: 2, view: [36, 46, 22], levels: [0, L1, L2], main: 1, levelNames: ['川べり・地下', '庭と本館1階', '山の上・2階'], planCut: 11.8,
  rooms: rooms(), under: (x, z) => x < -15 || x < 13 && x > -15 && Math.abs(z) > 11 || x < 7.9 && Math.abs(z) < 11 || x < 17 && Math.abs(z) > 25.6,
  flags: [{ n: 'A', x: -23.5, z: -12, y: L2 }, { n: 'B', x: 0, z: 0, y: L1 }, { n: 'C', x: 24, z: 13, y: 0 }], sites: [{ n: 'A', x: -22, z: 9.2, y: L2 - .3 }, { n: 'B', x: 14.8, z: 6.5, y: 0 }],
  ...camps(),
  ground: () => 0,
  floor: (x, z) => { x += .25; z = Math.abs(z + .25); if (x < 17) return z < 11 ? hash(x * 2 | 0, z * 2 | 0, 4) > .5 ? 0x8f8279 : 0x83776f : 0x8a837c; if (x > 24.5 && z < 6 || x > 21 && z > 33) return 0x93643f; return hash(Math.floor(x * 1.3), Math.floor(z * 1.3), 12) > .8 ? 0xd9dfe6 : 0 },
  look: { sky: [[0, '#33508f'], [.22, '#5f76b4'], [.36, '#a994bd'], [.45, '#f0b496'], [.5, '#ffcf9c'], [1, '#e9c6ae']], sun: { color: 0xffb87c, k: 3.3, dir: [.80, .40, -.45] }, hemi: { sky: 0x9fb2ee, ground: 0xd3b4a8, k: 1.9 }, fog: { color: 0xd8b4ac, near: 60, far: 300 },
    hillFn: (x, z) => { const ax = Math.abs(x), az = Math.abs(z); if (x > 31) return x < 54 ? -14 : 1 + (x - 54) * .35 + 9 * fbm(x * .05, z * .05, 3); const base = x < -15 ? L2 : x < 17 ? L1 : 0, d = Math.max(-x - 31, az - 45, 0); return base + (x < -31 ? 3.2 + (-x - 31) * .62 : 0) + Math.max(0, az - 47) * .22 + d * .1 + Math.min(1, d / 24) * 12 * fbm(x * .04 + 3, z * .04 + 8, 9) },
    extra: ({ hash }) => { const L = [[30.3, -1.2, -126, 26, .9, 252, 0x3f8f9c]]; for (let k = 0; k < 90; k++) { const q = n => hash(k, n, 41); L.push([31 + q(1) * 22, -.32, -110 + q(2) * 220, .5 + q(3) * 2.6, .06, .12, 0xd8eef0]); if (k < 40) L.push([31.5 + q(4) * 20, -.8, -100 + q(5) * 200, 1 + q(6) * 1.6, 1 + q(7), 1 + q(8) * 1.4, [0x7b828c, 0x6c737e][k & 1]]) } for (let k = 0; k < 9; k++) { const z = -72 + k * 17 + hash(k, 1, 5) * 6, x = 56 + hash(k, 2, 5) * 5; L.push([x, -1, z, 7, 5, 8, 0xeae2d4], [x - .7, 4, z - .7, 8.4, .5, 9.4, 0x3b4252], [x + .3, 4.5, z + .3, 6.4, .9, 7.4, 0xeef3fa]); for (let j = 0; j < 3; j++) L.push([x - .06, 1.6, z + 1 + j * 2.3, .06, 1.3, 1.4, 0xffc77a, 1.3]) } return L } }
};
function camps() { // three pairs in the corners and at the ends, two in the middle of the edges
  const grid = (xs, zs, y, yaw) => xs.flatMap(x => zs.map(z => [x, z, y, yaw])), list = [], N = Math.PI, pts = (s, xs, zs, y) => grid(xs, zs.map(z => s * z), y, s < 0 ? N : 0);
  for (const s of [-1, 1]) { const q = s < 0 ? '南' : '北'; list.push({ n: q + 'の離れ', x: 0, z: s * 38, y: L1, points: pts(s, [-5, -2.5, 0, 2.5, 5], [37, 39.6], L1) }, { n: q + 'の山小屋', x: -25, z: s * 37, y: L2, points: pts(s, [-28.5, -26.4, -24.3, -22.2], [36.5, 39.4], L2) }, { n: q + 'の川小屋', x: 25.5, z: s * 37, y: 0, points: pts(s, [22.7, 24.6, 26.6, 28.6], [36.5, 39.4], 0) }) }
  list.push({ n: '湯の祠', x: -27.6, z: 0, y: L2, points: [-28.9, -27.6].flatMap(x => [-3.6, -1.2, 1.2, 3.6].map(z => [x, z, L2, z < 0 ? 0 : N])) }, { n: '舟小屋', x: 27.4, z: 0, y: 0, points: [27.3, 28.8].flatMap(x => [-3.6, -1.2, 1.2, 3.6].map(z => [x, z, 0, z < 0 ? 0 : N])) });
  const st = i => { const p = list[i].points.map(q => [q[0], q[1], q[2], q[3]]); return p }; return { camps: list, start: [0, 3], spawns: [st(0), st(3)] }
}

function rooms() { const w = 'rgba(196,140,92,.42)', g = 'rgba(86,196,204,.7)', q = (l, c, L) => l.flatMap(([a, z0, d, z1]) => [[a, z0, d, z1, c, L], [a, -z1, d, -z0, c, L]]);
  return [...q([[8, 0, 16.5, 11], [13, 11, 15.6, 25.5], [24.5, 0, 30, 6], [21, 33, 30, 41]], w, 0), ...q([[21, 10, 28, 16]], g, 0), ...q([[-8, 9.5, 8, 18], [-8, 0, -5, 9.5], [5, 0, 8, 9.5], [8, 1.4, 13, 9], [-8, 23, 4, 31], [9, 21.5, 17, 29], [-7, 34, 7, 41], [-23, 0, -17, 4], [-19.5, 4, -17, 12.4]], w, 1), ...q([[-8, 0, -5, 18], [5, 0, 8, 18], [-5, 7, 5, 18], [-8, 23, 4, 31], [9, 21.5, 17, 29], [4, 26, 9, 28.4], [-1.5, 18, 1.5, 23], [-15, 7, -8, 9.4], [-15, 24.2, -8, 26.6], [-25, 0, -16, 4], [-30, 0, -25, 6], [-27, 20, -20.5, 27], [-30, 33, -20.5, 41]], w, 2), ...q([[-27, 9, -20.5, 15]], g, 2)] }
