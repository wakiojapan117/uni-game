// Reusable parts for the autumn railway town. No layout here.
//   const P = parts();  in build(kit): P.begin(kit); P.house(x, z, {...}) ...    look.extra: () => P.extra()    floor: P.floor    ground: P.ground
// Every part: P.name(x, z, options). x, z = centre of the part on the ground, options.rot = quarter turns (0-3, 1 turns its south side (+z) to the east (+x)).
// Inside a part "s" is +z, "n" -z, "e" +x, "w" -x before turning. P.at(x, z, rot, f) places any group of parts the same way.
// Holes in walls: [from, to, bottom, top, lit?] in metres from the wall's low end (x or z); bottom 0 = door, lit = glowing lattice window (solid), otherwise open.
import { fbm, hash } from '../noise.js';
export const C = { tim: 0x4e382c, tim2: 0x7a5a42, tim3: 0xa88560, cream: 0xefe0b8, sand: 0xe2cd98, pale: 0xdcd9b8, tile: 0x4d7362, tile2: 0x3d6051, slate: 0x6b5a50, slate2: 0x584a43, lit: 0xffd896, grn: 0x3a7560, blk: 0x25262a, st: 0xa39c90, st2: 0x837c72, met: 0x6d7780, lam: 0xffd08a, rust: 0x9a6a48, hedge: 0x7d8a3e, yel: 0xf0b428, pap: 0xf6eeda };
export const LEAF = { yellow: [0xf6c030, 0xeaa522, 0xf7d45a, 0xe8b838], orange: [0xf08a2a, 0xe87224, 0xf4a83a, 0xeb9430], red: [0xe2502c, 0xcf3a24, 0xee6a34, 0xd94428] };
export const LOOK = { sky: [[0, '#4f7cb8'], [.24, '#7d9fc9'], [.38, '#b9bccb'], [.46, '#eec9a4'], [.5, '#ffd9a0'], [1, '#d9b48c']], sun: { color: 0xffc27e, k: 3.9, dir: [-.70, .50, .30] }, hemi: { sky: 0xddd0cc, ground: 0xe6c096, k: 2.35 }, fog: { color: 0xf0c698, near: 26, far: 210 }, snow: { color: 0xf5a637, count: 220 }, groundColors: [0xa2925a, 0x98884f, 0xaa9a62, 0x8f8a4c], hills: 'none' };
const nc = { nc: 1 };

export function parts() {
  let kit, FL = 1, UP = 0, T = [], X, trees, rooms, roads; const M = [[1, 0, 0, 1], [0, 1, -1, 0], [-1, 0, 0, -1], [0, -1, 1, 0]];
  const pt = (x, z) => { for (let i = T.length; i--;) { const [cx, cz, r] = T[i], m = M[r]; [x, z] = [cx + m[0] * x + m[1] * z, cz + m[2] * x + m[3] * z] } return [x, z * FL] };
  const flip = f => { FL = -1; f(); FL = 1 }; // everything inside f is mirrored at z = 0 (no lettering in there)
  const rect = (x, z, w, l) => { const [a, c] = pt(x, z), [e, f] = pt(x + w, z + l); return [Math.min(a, e), Math.min(c, f), Math.abs(a - e), Math.abs(c - f)] };
  const at = (x, z, rot, f) => { T.push([x, z, ((rot || 0) % 4 + 4) % 4]); f(); T.pop() };
  const b = (x, y, z, w, h, l, c, o) => { const [a, e, u, v] = rect(x, z, w, l); kit.b(a, y + UP, e, u, h, v, c, o?.nc || o?.inv || o?.e ? o : { seg: 1, ...o }) };
  const lift = (y, f) => { UP += y; f(); UP -= y }; // everything inside f stands y metres higher
  const x = (px, y, pz, w, h, l, c, g) => { const [a, e, u, v] = rect(px, pz, w, l); X.push([a, y + UP, e, u, h, v, c, g]) }; // scenery box
  const lamp = (px, y, pz, p) => { const [a, e] = pt(px, pz); kit.lamp(a, y + UP, e, p) }, cap = (px, y, pz, w, l) => b(px, y, pz, w, 30 - y, l, 0, { inv: 1 }); // nobody stands on roofs
  const room = (px, pz, w, l, kind) => rooms.push([...rect(px, pz, w, l), kind]);

  // wall along x (ax 0) or z (ax 1), centred on "o", from a0 to a1
  function wall(ax, o, a0, a1, y, H, col, holes = [], t0 = .3) {
    const p = (a, c, lo, hi, k, t = t0, q) => { if (c - a > .01 && hi - lo > .01) ax ? b(o - t / 2, y + lo, a, t, hi - lo, c - a, k, q) : b(a, y + lo, o - t / 2, c - a, hi - lo, t, k, q) }, E = t0 + .12; holes = holes.map(h => [h[0] + a0, h[1] + a0, h[2], h[3], h[4]]); let q = a0;
    for (const [a, c, lo, hi, lit] of holes) {
      p(q, a, 0, H, col); p(a, c, 0, lo, col); p(a, c, hi, H, col); q = c;
      if (lit) { p(a, c, lo, hi, C.lit, .1, { e: 1 }); for (let i = 1, n = Math.round((c - a) / .3); i < n; i++) { const m = a + (c - a) * i / n; p(m - .05, m + .05, lo, hi, C.tim2, .22, nc) } p(a, c, (lo + hi) / 2 - .04, (lo + hi) / 2 + .04, C.tim2, .24, nc) }
      p(a - .13, a + .015, lo, hi + .13, C.tim, E, nc); p(c - .015, c + .13, lo, hi + .13, C.tim, E, nc); p(a, c, hi - .015, hi + .13, C.tim, E, nc); if (lo) p(a - .18, c + .18, lo - .1, lo + .015, C.tim, E + .1, nc)
    }
    p(q, a1, 0, H, col); if (!y) { let v = a0; for (const [a, c] of [...holes.filter(h => !h[2]).map(h => [h[0] - .13, h[1] + .13]), [a1, a1]]) { p(v, a, 0, .4, C.st2, t0 + .06, nc); v = c } } p(a0, a1, H - .2, H, C.tim, E, nc)
  }
  // gable roof over w x l, ridge along z, plaster ends, rolled tiles on the eaves (scenery)
  function gable(w, l, y, A, B, col, run = .58, rise = .32) {
    b(-w / 2, y, -l / 2, w, .16, l, 0xb08c64); cap(-w / 2, y + .16, -l / 2, w, l); const n = Math.floor(w / 2 / run);
    for (let i = 0; i < n; i++) { const d = i * run, q = y + .16 + i * rise; b(-w / 2 + d, q, -l / 2, w - 2 * d, rise, l, i % 2 ? B : A, nc); if (w - 2 * d > 2.4) b(-w / 2 + d + 1.05, q, -l / 2 - .03, w - 2 * d - 2.1, rise, l + .06, col, nc) }
    b(-.3, y + .06 + n * rise, -l / 2 - .12, .6, .32, l + .24, B, nc); for (let z = -l / 2 + .1; z < l / 2 - .2; z += .5) for (const s of [-1, 1]) x(s * (w / 2 + .04) - .06, y + .1, z, .12, .22, .26, A)
  }
  function hip(w, l, y, n, run, rise, A, B) { b(-w / 2, y, -l / 2, w, .16, l, 0xb08c64); cap(-w / 2, y + .16, -l / 2, w, l); for (let i = 0; i < n; i++) { const d = i * run; b(-w / 2 + d, y + .16 + i * rise, -l / 2 + d, w - 2 * d, rise, l - 2 * d, i % 2 ? B : A, nc) } }
  const hang = (px, y, pz, p = 3, s = .5) => { b(px - s / 2, y, pz - s / 2, s, .32, s, C.lam, { e: 1.5, nc: 1 }); lamp(px, y - .15, pz, p) };

  // timber house you can enter. w along x, l along z. lower / upper: { n, s, e, w: [holes] }. stairs: 7 steps along the west wall up to the south-west corner (needs l >= 7);
  // without stairs the upper floor is closed (give it lit windows only). eaves: sides with a small roof between the floors. look: wall colour and roof [A, B]
  function house(cx, cz, { w = 9, l = 9, rot = 0, lower = {}, upper = {}, stairs = true, F = 3, H2 = 2.9, eaves = ['e', 's'], col = C.cream, roof = [C.tile, C.tile2] } = {}) {
    at(cx, cz, rot, () => {
      const X0 = -w / 2, X1 = w / 2, Z0 = -l / 2, Z1 = l / 2, i = .15, [A, B] = roof;
      for (const [y, H, q] of [[0, F, lower], [F, H2, upper]]) { wall(0, Z0, X0 - i, X1 + i, y, H, col, q.n); wall(0, Z1, X0 - i, X1 + i, y, H, col, q.s); wall(1, X0, Z0 + i, Z1 - i, y, H, col, q.w); wall(1, X1, Z0 + i, Z1 - i, y, H, col, q.e) }
      for (const [a, c] of [[X0, Z0], [X1, Z0], [X0, Z1], [X1, Z1]]) b(a - .2, 0, c - .2, .4, F + H2 - .1, .4, C.tim, nc); room(X0, Z0, w, l, 'wood');
      if (stairs) { const a = X0 + i, c = Z1 - i - 1.95, r = F / 7; b(a + 1.5, F - .2, Z0 + i, X1 - i - a - 1.5, .2, l - .3, C.tim3); b(a, F - .2, Z0 + i, 1.5, .2, c - 3.5 - Z0 - i, C.tim3); for (let k = 0; k < 6; k++) b(a, 0, c - 3 + k * .5, 1.5, r * (k + 1), .5, k % 2 ? C.tim2 : C.tim3); b(a, 0, c, 1.5, F, 1.95, C.tim3); b(a + 1.5, F, c - 3.5, .1, .95, 3.5, C.tim2); b(a, F, c - 3.6, 1.6, .95, .1, C.tim2) }
      else b(X0 + i, F - .2, Z0 + i, w - .3, .2, l - .3, C.tim3);
      const S = { e: [X1, Z0 - .2, 1, l + .4], w: [X0, Z0 - .2, -1, l + .4], s: [X0 - .2, Z1, 1, w + .4], n: [X0 - .2, Z0, -1, w + .4] };
      for (const k of eaves) { const [p, q, g, L] = S[k], z = k === 's' || k === 'n'; for (const [o, y, c] of [[.95, F - .28, A], [.5, F - .14, B]]) z ? b(p, y, g > 0 ? q : q - o, L, .14, o, c, nc) : b(g > 0 ? p : p - o, y, q, o, .14, L, c, nc); for (let m = .1; m < L - .2; m += .5) z ? x(p + m, F - .3, q + g * .97 - .06, .24, .2, .12, A) : x(p + g * .97 - .06, F - .3, q + m, .12, .2, .24, A) }
      gable(w + 1.6, l + 1.6, F + H2, A, B, col);
      for (const u of l > 7 ? [-l / 4, l / 4] : [0]) { hang(.4, 2.3, u, 3.2); if (stairs) hang(.6, F + 2.3, u, 3) }
    })
  }
  // station hall front to back, front = south side (+z). doors: hole lists as for walls (front, back, e, w)
  function station(cx, cz, { w = 13, l = 9, H = 4.2, rot = 0, front = [], back = [], e = [], west = [], name = true, porch = true } = {}) {
    at(cx, cz, rot, () => {
      const X0 = -w / 2, X1 = w / 2, Z0 = -l / 2, Z1 = l / 2, i = .15; wall(0, Z1, X0 - i, X1 + i, 0, H, C.cream, front); wall(0, Z0, X0 - i, X1 + i, 0, H, C.cream, back); wall(1, X0, Z0 + i, Z1 - i, 0, H, C.cream, west); wall(1, X1, Z0 + i, Z1 - i, 0, H, C.cream, e); room(X0, Z0, w, l, 'stone');
      for (const a of [X0, X1]) for (const c of [Z0, Z1]) b(a - .2, 0, c - .2, .4, H, .4, C.tim, nc); for (const c of [Z0 - .2, Z1 + .15]) b(X0 - i, 2.95, c, w + .3, .14, .05, C.tim, nc);
      hip(w + 1.5, l + 1.5, H, Math.floor((l + 1.5) / 2 / .62), .62, .3, C.tile, C.tile2); for (let m = X0 - .6; m < X1 + .5; m += .5) for (const c of [Z0 - .8, Z1 + .68]) x(m, H + .1, c, .24, .2, .12, C.tile);
      if (porch) { b(X0 + .1, 3, Z1 + .15, w - .2, .14, 1.9, C.tile, nc); b(X0 + .1, 3.14, Z1 + .15, w - .2, .14, 1.4, C.tile2, nc); b(X0 + .1, 2.82, Z1 + 1.8, w - .2, .18, .16, C.tim, nc); for (const m of [X0 + .2, X1 - .4]) b(m, 0, Z1 + 1.78, .2, 2.85, .2, C.tim) }
      const n = Math.max(2, Math.round(w / 4)); for (let k = 0; k < n; k++) { const m = X0 + w * (k + .5) / n; b(m - .3, 3.2, -.3, .6, .34, .6, C.lam, { e: 1.6, nc: 1 }); b(m - .04, 3.54, -.04, .08, H - 3.54, .08, C.tim, nc); lamp(m, 3, 0, 4.4) }
      if (name) sign(-1.65, 3.3, Z1 + 2.08)
    })
  }
  // "もみじ" name board facing +z, low corner
  const G = [['..#.....', '.####...', '..#.....', '.####...', '..#...#.', '..#...#.', '...###..'], ['.###....', '...#....', '...#..#.', '..#...#.', '.######.', '#.#...#.', '.#...#..'], ['.#...#.#', '.#....#.', '.#......', '.#......', '.#....#.', '.#...#..', '..###...']];
  const sign = (a, y, z) => { x(a, y, z, 3.3, .86, .08, C.pap); x(a, y, z + .01, 3.3, .1, .1, C.grn); G.forEach((g, n) => g.forEach((r, j) => [...r].forEach((c, i) => { if (c === '#') x(a + .22 + n * 1.02 + i * .1, y + .72 - j * .092, z + .02, .1, .092, .1, 0x33443c) }))) };
  // solid clock tower, base 3.4 x 3.4, clocks on all four sides
  function tower(cx, cz, { h = 11.4, rot = 0 } = {}) {
    at(cx, cz, rot, () => {
      const r = 1.7; b(-r, 0, -r, 2 * r, h, 2 * r, C.cream); b(-r - .06, 0, -r - .06, 2 * r + .12, .9, 2 * r + .12, C.st2, nc); for (const y of [h * .36, h * .665, h - .3]) b(-r - .15, y, -r - .15, 2 * r + .3, .3, 2 * r + .3, C.tim, nc); for (const a of [-r - .08, r - .22]) for (const c of [-r - .08, r - .22]) b(a, .9, c, .3, h - 1, .3, C.tim, nc);
      hip(4.8, 4.8, h, 6, .4, .42, C.tile, C.tile2); b(-.08, h + 2.6, -.08, .16, 1.1, .16, C.blk, nc); const Y = h - 2.05;
      for (let q = 0; q < 4; q++) at(0, 0, q, () => {
        for (const [R, c, d] of [[1.25, C.tim, .1], [1.05, C.pap, .14]]) [[1, .38], [.92, .62], [.75, .8], [.5, .94]].forEach(([a, e], k) => b(-R * a, Y - R * e, r, 2 * R * a, 2 * R * e, d + k * .005, c, nc)); for (const [u, y] of [[0, .85], [0, -.85], [.85, 0], [-.85, 0]]) b(u - .06, Y + y - .08, r, .12, .16, .18, C.tim, nc);
        b(-.05, Y - .05, r, .1, .8, .2, C.blk, nc); b(-.05, Y - .05, r, .6, .1, .2, C.blk, nc); b(-.45, h * .45, r, .9, 1.5, .06, C.lit, { e: 1, nc: 1 }); for (const u of [-.2, .1]) b(u, h * .45, r, .1, 1.5, .1, C.tim2, nc)
      }); b(-.75, 0, r, 1.5, 2.3, .08, C.tim2, nc)
    })
  }
  // old rail car along x, 2.9 wide, floor .84 (one step), walk-through doors on both sides: offsets of the door centres from the middle
  function car(cx, cz, { len = 11.6, rot = 0, doors = [-3.2, 2.4], step = true } = {}) {
    at(cx, cz, rot, () => {
      const L0 = -len / 2, L1 = len / 2, V = .84, W = 1.45, t = .14, D = doors.map(d => [d - .9, d + .9]).sort((a, c) => a[0] - c[0]);
      b(L0, .42, -W, len, V - .42, 2 * W, C.blk); b(L0 + .1, V - .04, -W + .06, len - .2, .05, 2 * W - .12, 0xa8825c, nc); for (const a of [L0 + 1, L0 + 2.3, L1 - 3.1, L1 - 1.8]) for (const z of [-.95, .8]) b(a, .1, z, .8, .74, .15, 0x33343a, nc); for (const z of [-1.2, 1]) b(L0 + .6, 0, z, len - 1.2, .42, .2, 0x3a3b40);
      for (const o of [0, 2]) at(0, 0, o, () => {
        const E = o ? D.map(([a, c]) => [-c, -a]).reverse() : D, up = []; let q = L0, n = 0; for (const [a, c] of E) { up.push([q, a]); q = c } up.push([q, L1]);
        for (const [a, c] of up) { b(a, V, W - t, c - a, .95, t, C.grn); b(a, V + .72, W - .02, c - a, .1, .06, 0xe0a040, nc); const k = Math.max(1, Math.round((c - a) / 1.2)), w = (c - a) / k; for (let j = 0; j < k; j++) { const u = a + j * w; b(u, V + .95, W - t, .16, .95, t, C.cream); b(u + w - .16, V + .95, W - t, .16, .95, t, C.cream); if (n++ % 2 === 0) b(u + .16, V + .95, W - t + .04, w - .32, .95, .06, C.lit, { e: 1 }) } if (c - a > 2.6) b((a + c) / 2 - 1, V, W - t - .5, 2, .45, .5, 0x47705f) }
        b(L0, V + 1.9, W - t, len, .5, t, C.cream); b(L0 + .02, .3, W - .08, len - .04, .5, .1, 0x2e5a4a, nc); b(L0 - .02, V + 1.86, W - .02, len + .04, .08, .05, 0xe0a040, nc);
        for (const [a, c] of E) { if (step) { b(a, 0, W, c - a, .42, .5, C.st2); b(a, .4, W, c - a, .03, .5, C.yel, nc) } b(a - .05, V, W - t - .03, .08, 1.9, t + .06, C.tim, nc); b(c - .03, V, W - t - .03, .08, 1.9, t + .06, C.tim, nc) }
        b(L1 - t, V, -W + t, t, .95, 2 * W - 2 * t, C.grn); b(L1 - t, V + 1.9, -W + t, t, .5, 2 * W - 2 * t, C.cream); for (const z of [-W + t, -.5, .36, W - t - .16]) b(L1 - t, V + .95, z, t, .95, .16, C.cream); b(L1 - .02, V + 1.98, -.5, .05, .32, 1, C.pap, nc); b(L1 - .02, V + .72, -W, .06, .1, 2 * W, 0xe0a040, nc); for (const z of [-1.1, .8]) b(L1, V + .3, z, .06, .3, .3, C.lam, { e: 1.9, nc: 1 }); b(L1, .4, -1.2, .3, .3, 2.4, C.blk)
      });
      b(L0 - .12, V + 2.4, -W - .12, len + .24, .14, 2 * W + .24, 0xc2a883); b(L0 + .1, V + 2.54, -W + .2, len - .2, .16, 2 * W - .4, C.slate, nc); cap(L0 - .12, V + 2.4, -W - .12, len + .24, 2 * W + .24); for (let a = L0 + 1.8; a < L1 - 1; a += 3.4) { b(a - .6, V + 2.7, -.5, 1.2, .22, 1, C.met, nc); b(a - .3, V + 2.3, -.12, .6, .1, .24, C.lam, { e: 1.6, nc: 1 }); lamp(a, V + 2.1, 0, 2.4) }
    })
  }
  // closed rail car along x: one solid block from the ground to the roof, 3 wide; everything else lies on its skin
  function closedCar(x0, x1, { H = 3.9, open = [1, 1], blind = 0x3f5a50 } = {}) {
    const len = x1 - x0, W = 1.5; at((x0 + x1) / 2, 0, 0, () => {
      const a0 = -len / 2; b(a0, 0, -W, len, .5, 2 * W, C.blk); b(a0, .5, -W, len, H - .66, 2 * W, C.grn); b(a0, H - .16, -W, len, .16, 2 * W, 0xc2a883); b(a0 + .1, H, -W + .25, len - .2, .16, 2 * W - .5, C.slate, nc); b(a0 + .2, H + .16, -W + .7, len - .4, .1, 2 * W - 1.4, C.slate2, nc); cap(a0, H, -W, len, 2 * W);
      for (let a = a0 + 1.6; a < -a0 - 1; a += 2.6) b(a - .5, H + .2, -.4, 1, .22, .8, C.met, nc);
      for (const o of [0, 2]) at(0, 0, o, () => {
        const z = W, D = len > 9 ? [-len / 2 + 1.6, len / 2 - 1.6] : [-len / 2 + 1.5]; b(a0, 1.55, z, len, H - 1.71, .04, C.cream, nc); b(a0, 1.47, z, len, .1, .07, 0xe0a040, nc); b(a0, H - .42, z, len, .07, .07, 0xe0a040, nc); b(a0, .5, z, len, .16, .06, 0x2e5a4a, nc);
        const F = o ? D.map(d => -d) : D; for (const d of F) { b(d - .55, .55, z, 1.1, 2.55, .07, 0x2e5a4a, nc); for (const u of [-.42, .06]) b(d + u, 1.7, z + .02, .36, 1.05, .07, C.lit, { e: .9, nc: 1 }); b(d - .03, .6, z + .03, .06, 2.45, .07, C.blk, nc); b(d - .5, .3, z, 1, .12, .16, C.met, nc) }
        let q = a0; for (const [a, c] of [...F.sort((a, c) => a - c).map(d => [d - .7, d + .7]), [-a0, -a0]]) { const L = a - q; if (L > 1) { const n = Math.round(L / 1.25), w = L / n; for (let i = 0; i < n; i++) { b(q + i * w + .16, 1.8, z, w - .32, 1.05, .06, C.tim, nc); b(q + i * w + .24, 1.88, z + .02, w - .48, .89, .06, (i + n) % 3 === 1 ? blind : C.lit, (i + n) % 3 === 1 ? nc : { e: .9, nc: 1 }); b(q + i * w + .24, 2.42, z + .04, w - .48, .06, .06, C.tim, nc) } } q = c }
        for (const e of [-len / 2 + 1.7, len / 2 - 1.7]) { b(e - 1.15, .12, z, 2.3, .34, .05, 0x3a3b40, nc); for (const u of [-.75, .75]) { b(e + u - .36, .06, z + .01, .72, .5, .07, 0x4a4b52, nc); b(e + u - .26, 0, z + .02, .52, .62, .07, 0x4a4b52, nc); b(e + u - .1, .22, z + .04, .2, .2, .08, C.met, nc) } }
        if (open[o ? 0 : 1]) { const e = -a0; b(e, 1.55, -W, .04, H - 1.71, 2 * W, C.cream, nc); b(e, 1.47, -W, .07, .1, 2 * W, 0xe0a040, nc); for (const u of [-1.2, .42]) { b(e, 1.75, u, .07, 1.05, .8, C.tim, nc); b(e + .02, 1.83, u + .08, .07, .89, .64, C.lit, { e: .9, nc: 1 }) } b(e, .55, -.34, .07, 2.5, .68, 0x2e5a4a, nc); b(e + .02, 1.75, -.22, .07, .95, .44, C.blk, nc); b(e, 3.15, -.5, .08, .3, 1, C.pap, nc); for (const u of [-1.2, .9]) b(e, .85, u, .08, .3, .3, C.lam, { e: 1.7, nc: 1 }); b(e, .5, -.12, .34, .2, .24, 0x4a4b52, nc); b(e + .26, .42, -.2, .16, .36, .4, 0x3a3b40, nc); for (const u of [-.8, .68]) { b(e, .45, u, .2, .16, .12, C.met, nc); b(e + .18, .4, u - .1, .06, .28, .32, C.met, nc) } }
      })
    })
  }
  // track along x: rails (boxes), sleepers (scenery); ballast colour comes from P.floor
  const track = (cx, cz, { len = 40, rot = 0, stop = false } = {}) => at(cx, cz, rot, () => { for (const z of [-.62, .54]) b(-len / 2, .02, z, len, .1, .08, C.rust, nc); for (let a = -len / 2; a < len / 2; a += .72) x(a, 0, -1.15, .26, .05, 2.3, 0x6e5342); room(-len / 2, -1.7, len, 3.4, 'ballast'); if (stop) { const e = len / 2; for (const z of [-1, .7]) b(e, 0, z, .5, 1, .3, C.tim2); b(e - .15, .6, -1.25, .3, .4, 2.5, C.yel); for (const z of [-1, -.2, .6]) b(e - .17, .61, z, .34, .38, .4, C.blk, nc) } });
  const road = (cx, cz, { w = 8, l = 20, rot = 0, kind = 'road' } = {}) => at(cx, cz, rot, () => roads.push([...rect(-w / 2, -l / 2, w, l), kind])); // 'road' asphalt or 'walk' pavement or 'deck' planks: colour only
  // maple: trunk solid, inner leaves cast the shadow, outer leaves are scenery. y = height of the lowest leaves, r = size
  const blobs = ([px, pz, y, r], n = 5) => Array.from({ length: n }, (_, i) => { const q = k => hash(px * 7 + i * 13 | 0, pz * 5 + i | 0, 20 + k), a = i * 2.4 + q(1) * 1.2, d = i ? r * (.45 + q(2) * .3) : 0; return [px + Math.cos(a) * d, y + r * (i ? .62 + q(3) * .55 : 1.05), pz + Math.sin(a) * d, r * (i ? .58 + q(4) * .16 : .84)] });
  function crown(B, v, P, seed, face) { const S = new Map(); for (const [bx, y, z, r] of B) { const n = Math.ceil(r / v) + 1, a = Math.round(bx / v), c = Math.round(y / v), e = Math.round(z / v); for (let i = -n; i <= n; i++) for (let j = -n; j <= n; j++) for (let k = -n; k <= n; k++) { const p = a + i, q = c + j, u = e + k, d = Math.hypot(p * v - bx, (q * v - y) * 1.12, u * v - z) + (hash(p * 3 + q, u * 3 - q, seed) - .5) * v * 1.1; if (d < r) S.set(p + ',' + q + ',' + u, [p, q, u]) } }
    for (const [p, y, z] of S.values()) { let open = 0; for (const [a, c, e] of [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]]) if (!S.has((p + a) + ',' + (y + c) + ',' + (z + e)) && (!face || c > 0 || c === 0 && a * face[0] + e * face[1] > 0)) open++; if (!open) continue; const q = hash(p * 5 + y * 3, z * 7 + y, seed + 1); if (q < .07) continue; const w = v * (.86 + q * .3); X.push([p * v - w / 2, y * v - w / 2 + UP, z * v - w / 2, w, w, w, P[(q * 97 | 0) % P.length]]) } }
  function tree(cx, cz, { y = 4, r = 2.6, leaf = 'yellow', v = .32 } = {}) {
    const [px, pz] = pt(cx, cz), t = [px, pz, y, r], P = LEAF[leaf], K = T, KF = FL; T = []; FL = 1; trees.push([px, pz, leaf]);
    b(px - .24, 0, pz - .24, .48, y + r * .7, .48, 0x5b4336); cap(px - .24, y, pz - .24, .48, .48); b(px - .36, 0, pz - .36, .72, .3, .72, 0x5b4336, nc); b(px, y - .5, pz - .1, r * .6, .22, .22, 0x5b4336, nc); b(px - r * .55, y - .2, pz - .1, r * .6, .2, .2, 0x5b4336, nc);
    for (const [a, e, c, q] of blobs(t)) { const m = q * .72, n = q * .42; b(a - m, e - n, c - n, 2 * m, 2 * n, 2 * n, P[1], nc); b(a - n, e - n, c - m, 2 * n, 2 * n, 2 * m, P[1], nc); b(a - n, e - m, c - n, 2 * n, 2 * m, 2 * n, P[1], nc) } crown(blobs(t), v, P, 40 + trees.length); T = K; FL = KF
  }
  const farTree = (px, pz, { y = 3.2, r = 3.5, leaf = 'yellow', v = .8 } = {}) => { const l = Math.hypot(px, pz) || 1; X.push([px - .3, UP, pz - .3, .6, y + r, .6, 0x5b4336]); crown(blobs([px, pz, y, r], 4), v, LEAF[leaf], (px * 3 + pz * 7 | 0) + 300, [-px / l, -pz / l]) }; // scenery, only the side facing the field
  // street lamp; the lantern hangs to its +x side
  const lampPost = (cx, cz, { rot = 0, reach = .9 } = {}) => at(cx, cz, rot, () => { b(-.09, 0, -.09, .18, 3.5, .18, C.blk); b(-.16, 0, -.16, .32, .3, .32, C.blk, nc); b(0, 3.4, -.06, reach + .2, .12, .12, C.blk, nc); b(reach - .26, 3.28, -.26, .52, .1, .52, C.blk, nc); b(reach - .2, 2.7, -.2, .4, .58, .4, C.lam, { e: 1.9, nc: 1 }); b(reach - .23, 2.64, -.23, .46, .06, .46, C.blk, nc); lamp(reach, 2.55, 0, 1) });
  // a line of power poles: list of [x, z]; wires hang between neighbours that share x or z. solid: poles block players
  const poles = (list, { h = 9, solid = true, ax = 'z' } = {}) => { for (const [px, pz] of list) { b(px - .13, 0, pz - .13, .26, h, .26, 0x8a7058, solid ? {} : nc); for (const y of [h - 1.1, h - .5]) ax === 'z' ? b(px - 1.1, y, pz - .07, 2.2, .14, .14, C.tim, nc) : b(px - .07, y, pz - 1.1, .14, .14, 2.2, C.tim, nc); b(px - .28, h - 2.4, pz - .3, .55, .8, .6, 0xa8a89c, nc) }
    for (let i = 1; i < list.length; i++) { const [a, c] = list[i - 1], [e, f] = list[i], L = ax === 'z' ? f - c : e - a, n = Math.max(5, Math.round(Math.abs(L) / 1.2)), sag = Math.abs(L) * .045, g = u => h - .36 - sag * 4 * u * (1 - u); for (const o of [-.95, 0, .95]) for (let k = 0; k < n; k++) { const p = g(k / n), q = g((k + 1) / n), m = L * k / n, d = L / n; ax === 'z' ? x(a + o - .02, Math.min(p, q), c + m, .04, .04 + Math.abs(p - q), d, 0x3a302c) : x(a + m, Math.min(p, q), c + o - .02, d, .04 + Math.abs(p - q), .04, 0x3a302c) } } };
  // plaster town wall along x with a tiled top
  const townWall = (cx, cz, { len = 8, h = 3, rot = 0, col = C.cream, t = .4 } = {}) => at(cx, cz, rot, () => { const f = -len / 2; b(f, 0, -t / 2, len, h - .25, t, col); b(f - .02, 0, -t / 2 - .05, len + .04, .5, t + .1, C.st2, nc); b(f - .08, h - .25, -.45, len + .16, .12, .9, C.slate, nc); b(f - .04, h - .13, -.28, len + .08, .13, .56, C.slate2, nc); for (let k = 0, n = Math.max(1, Math.round(len / 3)); k <= n; k++) b(f - .03 + (len - .1) * k / n, .5, -t / 2 - .04, .16, h - .75, t + .08, C.tim, nc); cap(f, h - .25, -.4, len, .8) });
  // cover blocks: kind 'stone' | 'sleepers' | 'concrete' | 'crate'
  const cover = (cx, cz, { w = 2.4, l = .9, h = 1.15, kind = 'stone', rot = 0 } = {}) => at(cx, cz, rot, () => { const a = -w / 2, c = -l / 2; if (kind === 'sleepers') { for (let i = 0; i < 3; i++) b(a + (i % 2) * .06, i * h / 3, c + (i % 2) * .05, w - (i % 2) * .12, h / 3 - (i < 2 ? .02 : 0), l - (i % 2) * .1, i % 2 ? 0x8c6c50 : 0x9c7c5e) }
    else if (kind === 'crate') { b(a, 0, c, w, h, l, 0xb98a58); const t = .12; for (const i of [0, 1]) for (const j of [0, 1]) { b(a - .03 + i * (w - t + .06), 0, c - .03 + j * (l - t + .06), t, h, t, C.tim2, nc); b(a - .03, j * (h - t), c - .03 + i * (l - t + .06), w + .06, t, t, C.tim2, nc) } }
    else { const k = kind === 'concrete'; b(a, 0, c, w, h - .12, l, k ? 0x8a9096 : C.st); b(a - .04, h - .12, c - .04, w + .08, .12, l + .08, k ? C.yel : C.st2) } });
  // level-crossing signal facing +z
  const signal = (cx, cz, { rot = 0, solid = true } = {}) => at(cx, cz, rot, () => { for (let k = 0; k < 6; k++) b(-.085, k * .5, -.085, .17, .5, .17, k % 2 ? C.blk : C.yel, nc); if (solid) b(-.085, 0, -.085, .17, 3, .17, 0, { inv: 1 }); b(-.46, 2.2, -.06, .92, .34, .14, C.blk, nc); for (const u of [-.4, .18]) b(u, 2.26, .08, .22, .22, .05, 0xffa050, { e: 1.2, nc: 1 }); for (let k = -3; k <= 3; k++) for (const g of [-1, 1]) b(k * .15 - .085, 2.95 + g * k * .12, .02 + g * .03, .17, .15, .06, k % 2 ? C.blk : C.yel, nc) });
  // --- scenery outside the field ---
  function farHouse(cx, cz, { w = 8, l = 9, h = 5.8, rot = 0, col = C.cream, roof = [C.tile, C.tile2] } = {}) { at(cx, cz, rot, () => { const a = -w / 2, c = -l / 2; x(a, 0, c, w, h, l, col); x(a - .05, 0, c - .05, w + .1, .6, l + .1, C.st2); for (const y of [2.8, h - .25]) x(a - .08, y, c - .08, w + .16, .2, l + .16, C.tim); for (let i = 0; i < 9; i++) { const d = i * .6 - .8; if (w - 2 * d > .4) x(a + d, h + i * .34, c - .8, w - 2 * d, .34, l + 1.6, roof[i % 2]) }
    for (const y of [1, 3.8]) if (y + 1.4 < h) { for (let k = 1.2; k < l - 1.6; k += 2.6) { x(a - .06, y, c + k, w + .12, 1.2, 1.4, C.lit, .9); for (let m = 0; m < 3; m++) x(a - .1, y, c + k + .3 + m * .36, w + .2, 1.2, .1, C.tim2) } for (let k = 1.2; k < w - 1.6; k += 2.6) { x(a + k, y, c - .06, 1.4, 1.2, l + .12, C.lit, .9); for (let m = 0; m < 3; m++) x(a + k + .3 + m * .36, y, c - .1, .1, 1.2, l + .2, C.tim2) } } }) }
  // wooded hills around a field of half size BX, BZ. gap(x, z) true = leave free (a road or a line that runs on)
  const hills = (BX, BZ, gap = () => false) => { const W = [0xe0a838, 0xd48a30, 0xc87a34, 0xb8943c, 0x9c923f, 0xd07a34, 0xe2b84c]; for (const [S, N, lo, hi] of [[2, 34, 0, 1], [5, 22, 1, 2]]) for (let i = -N; i < N; i++) for (let j = -N; j < N; j++) { const u = i * S, z = j * S, out = Math.max(Math.abs(u + S / 2), Math.abs(z + S / 2)) > 66 ? 1 : 0; if (S > 2 ? !out : out) continue; const d = Math.hypot(Math.max(0, Math.abs(u + S / 2) - BX - 12), Math.max(0, Math.abs(z + S / 2) - BZ - 13)); if (d < 1 || gap(u + S / 2, z + S / 2)) continue; const m = Math.min(1, d / 45), q = hash(i, j, 33), h = 2 + m * (6 + 30 * fbm(u * .03 + 5, z * .03 + 9, 14)) + 3.2 * fbm(u * .22, z * .22, 15) * (1 + m) + q * 1.3; X.push([u, UP, z, S, h, S, d < 12 ? [0xb5a94a, 0xc9ab45, 0xa39a45][q * 3 | 0] : W[(fbm(u * .09, z * .09, 21) * 9 + q * 2.5 | 0) % 7]]) } };
  const inR = (l, u, z) => { for (let i = l.length; i--;) { const [a, c, w, h] = l[i]; if (u > a && u < a + w && z > c && z < c + h) return l[i][4] } return null };
  const ground = (u, z) => inR(rooms, u, z) || inR(roads, u, z) ? 0 : Math.floor(fbm(u * .16 + 31, z * .16 + 12, 5) * 5) * .05 - .05;
  // fallen leaves, call last: thick below trees, thin elsewhere, none indoors
  function leaves(BX, BZ, { n = 17000, deep = .72 } = {}) { for (let i = 0; i < n; i++) { const u = (hash(i, 1, 71) - .5) * 2 * BX, z = (hash(i, 2, 71) - .5) * 2 * BZ, k = inR(rooms, u, z); if (k && k !== 'ballast' || kit.busy?.(u, z)) continue; let d = 99, P = 'yellow'; for (const t of trees) { const q = Math.hypot(t[0] - u, t[1] - z); if (q < d) { d = q; P = t[2] } } const p = (d < 4.5 ? deep : 0) + Math.max(0, fbm(u * .3 + 8, z * .3, 9) - .35) * 2.6; if (hash(i, 3, 71) > p) continue; const s = .09 + hash(i, 4, 71) * .08, Q = LEAF[hash(i, 5, 71) < .55 ? P : hash(i, 6, 71) < .6 ? 'yellow' : 'orange']; X.push([u, ground(Math.floor(u * 2) / 2 + .25, Math.floor(z * 2) / 2 + .25), z, s, .03 + hash(i, 8, 71) * .04, s * (.7 + hash(i, 7, 71) * .5), Q[i % 4]]) } }
  const floor = (u, z) => { u += .25; z += .25; const q = hash(Math.floor(u * 2), Math.floor(z * 2), 8), k = inR(rooms, u, z), r = inR(roads, u, z); if (k === 'wood') return Math.floor(z * 2) % 2 ? 0xb98c62 : 0xae8159; if (k === 'stone') return (Math.floor(u) + Math.floor(z)) % 2 ? 0xc9bd9e : 0xb3a888; if (r === 'deck') return Math.floor(u * 2) % 2 ? 0x9a7a5c : 0x8c6e53; if (k === 'ballast') return q > .6 ? 0xa39786 : q > .3 ? 0x958979 : 0x887c6e; if (r === 'walk') return q > .5 ? 0xb0a896 : 0xa39b8a;
    if (r) return fbm(u * .45, z * .45, 12) > .68 ? (q > .5 ? 0x9d9468 : 0x958f6a) : q > .7 ? 0xa3988a : q > .35 ? 0x9a8f82 : 0x91877b; return 0 };
  return { flip, lift, pt, up: () => UP, begin(k) { kit = k; FL = 1; UP = 0; T = []; X = []; trees = []; rooms = []; roads = [] }, extra: () => X, at, box: b, scenery: x, lamp, cap, room, wall, gable, hip, house, station, tower, sign, car, closedCar, track, road, tree, farTree, lampPost, poles, townWall, cover, signal, farHouse, hills, leaves, ground, floor }
}
