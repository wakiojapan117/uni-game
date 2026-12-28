// Original map 「石畳の宿場町 (Stonevale)」 (92 x 108 m — Round-3 Precision-Audited Complex Footprints, 4 Enterable 2F Buildings & Cliff-Free Terrain)
// European mountain stone trading town: cobblestone main street, stone masonry walls, red-shuttered bakery, curved-roof barn, hayfield & alleys.
// Terrain & Elevation Profile (0.5 m raster continuous slopes, ZERO unwalled cliffs, ZERO floating walls, ZERO Z-fighting):
//   - y = 0.00 m : NE Farm / Hayfield & East Back Alley
//   - y = 0.40 m : SE Garage Yard, South Courtyard & SW Back Alley
//   - y = 0.60 m : Main Cobblestone Street, Central Monument Plaza, North Barn 1F & South House 1F
//   - y = 0.85 m : Central Bakery Courtyard, Central Shop 1F & West Corner Shop 1F
//   - y = 4.00 m : North Barn 2F Overlook & South House 2F Grounded Balcony Overlook (+3.40 m above 1F)
//   - y = 4.25 m : Central Bakery 2F Red-Shuttered Overlook & West Corner Shop 2F (+3.40 m above 1F)
import { hash } from '../noise.js';

const BX = 46, BZ = 54;
const G_NE = 0.00;
const G_SO = 0.40;
const G_RD = 0.60;
const G_CT = 0.85;
const G_SH = 1.20; // Elevated South House pad on the SW hill
const G_SW = 2.20; // Elevated SW Spawn hill (+1.60 m above Main Street, sloping DOWN into town!)
const F2_RD = G_RD + 3.40; // 4.00 m: North Market 2F
const F2_CT = G_CT + 3.40; // 4.25 m: Central Brick Compact 2F & West Corner Shop 2F
const F2_SH = G_SH + 3.40; // 4.60 m: South House 2F overlooking street & tank
const T = 0.45, P = Math.PI;

const K = {
  stone: 0x9aa0a6, stone2: 0x7b828a, stoneDk: 0x5c636b,
  plaster: 0xd8d0c0, plaster2: 0xc2b8a5,
  wood: 0x7d5738, wood2: 0x5a3d26,
  roof: 0x9e4736, roof2: 0x7c3426, metal: 0x8d97a1, metal2: 0x6b7580,
  redShut: 0xa6342a, teal: 0x2c6b78, teal2: 0x20505a, olive: 0x556444, olive2: 0x3f4b32,
  cobble: 0x757a82, cobble2: 0x656b73, dirt: 0x8c7b65, grass: 0x5d7348,
  hay: 0xc8a951, hay2: 0xa88a38, dk: 0x2a3038, slateVan: 0x465260, warm: 0xffd79a,
  yel: 0xe8b838, glass: 0x6d96b8, blueVan: 0x2b4a78, redCar: 0x9c2f2f,
  rail: 0x4b5866, whiteRail: 0xd8dde2
};

// Exact outer playable polygon derived uniformly (S = 0.215 m/px):
// Flush with Building 1 North Wing (4.2m wide: x=-2.2..2.0), Building 6 (NE Shed), Building 7 (SE Garage) -> ZERO 0.5m dead slits!
const OUTER_POLY = [
  [16.5, -48.0], [20.5, -48.0], [20.5, -34.0], [31.0, -34.0], [31.0, -24.5],
  [33.5, -24.5], [33.5, -14.5], [38.0, -14.5], [38.0, 11.0], [35.5, 11.0],
  [35.5, 17.0], [15.5, 17.0], [15.5, 25.0], [4.0, 25.0], [4.0, 32.0],
  [-5.5, 34.5], [-26.5, 34.5], [-26.5, 48.0], [-33.5, 48.0], [-37.5, 40.0],
  [-37.5, -13.5], [-27.5, -13.5], [-27.5, -23.0], [-24.5, -23.0], [-24.5, -31.5],
  [-20.5, -31.5], [-20.5, -37.0], [-2.2, -37.0], [-2.2, -40.5], [2.0, -40.5],
  [2.0, -37.0], [8.5, -37.0], [8.5, -40.5]
];

function pointInPoly(x, z, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i][0], zi = poly[i][1], xj = poly[j][0], zj = poly[j][1];
    if (((zi > z) !== (zj > z)) && (x < (xj - xi) * (z - zi) / ((zj - zi) || 1e-9) + xi)) inside = !inside;
  }
  return inside;
}

function inPlayable(x, z) {
  return pointInPoly(x, z, OUTER_POLY);
}

// =========================================================================
// CONTINUOUS, CLIFF-FREE & SEAM-FREE OUTDOOR TERRAIN: liftAt(x, z)
// Every building sits on a 100% flat pad matching its exact 1F height -> ZERO floating walls, ZERO x=12 seam!
// =========================================================================
const clamp01 = v => v < 0 ? 0 : v > 1 ? 1 : v;
const quantSlope = (y0, y1, t, n = 6) => y0 + (y1 - y0) * Math.round(clamp01(t) * n) / n;

// Helper for exact west-side height along x <= 12.8 (used identically inside East slope for ZERO seam!)
function westHeightAt(x, z) {
  // 1. SW High Hill & Sloping Road (bottom-left spawn at G_SW = 2.20 m, sloping smoothly DOWN northward into town!)
  if (z >= 35.0) {
    if (x <= -24.5) return G_SW;
    // Smooth east-west transition along south edge from SW Hill (2.20 m) down toward SE (0.40 m)
    return quantSlope(G_SW, G_SO, (x - (-24.5)) / 24.0, 12);
  }
  // SW Sloping Road west of South House (x <= -25.5, z = 14.0 .. 35.0): smooth 21 m downhill ramp 2.20 m -> 0.60 m!
  if (x <= -25.5 && z >= 14.0) {
    return quantSlope(G_RD, G_SW, (z - 14.0) / 21.0, 10);
  }
  // South House elevated flat pad (x = -25.5 .. -2.5, z = 15.0 .. 31.0) at G_SH = 1.20 m
  if (x >= -25.5 && x <= -2.5 && z >= 15.0 && z <= 31.0) return G_SH;
  // Smooth ramp south of South House (z = 31.0 .. 35.0) connecting G_SH (1.20 m) to SW Hill / SE slope
  if (z > 31.0 && z < 35.0) {
    const targetS = x <= -24.5 ? G_SW : quantSlope(G_SW, G_SO, (x - (-24.5)) / 24.0, 12);
    const baseN = x <= -2.5 ? G_SH : quantSlope(G_SH, G_SO, (x - (-2.5)) / 10.0, 6);
    return quantSlope(baseN, targetS, (z - 31.0) / 4.0, 6);
  }
  // Smooth ramp north of South House (x = -25.5 .. -2.5, z = 11.5 .. 15.0): G_RD (0.60 m) -> G_SH (1.20 m)
  if (x >= -25.5 && x <= -2.5 && z >= 11.5 && z < 15.0) {
    return quantSlope(G_RD, G_SH, (z - 11.5) / 3.5, 4);
  }
  // Smooth ramp east of South House (x = -2.5 .. 7.5, z = 15.0 .. 31.0): G_SH (1.20 m) -> G_SO (0.40 m)
  if (x > -2.5 && x <= 7.5 && z >= 15.0 && z <= 31.0) {
    return quantSlope(G_SH, G_SO, (x - (-2.5)) / 10.0, 6);
  }
  if (x > 7.5 && z >= 16.0) return G_SO;
  // Central Brick Courtyard & Complex (including East Bay up to x = 12.8!) flat at G_CT = 0.85 m
  if (x >= -8.5 && x <= 12.8 && z >= -15.5 && z <= 16.0) {
    if (x >= -6.5 && z >= -13.5 && z <= 14.5) return G_CT;
    const tx = clamp01((x - (-8.5)) / 2.0);
    const tz1 = clamp01((z - (-15.5)) / 2.0);
    const tz2 = clamp01((16.0 - z) / 1.5);
    return quantSlope(G_RD, G_CT, Math.min(tx, tz1, tz2), 4);
  }
  // West Corner Shop terrace (y = 0.85 m)
  if (x <= -14.5 && z >= -10.5 && z <= 8.5) {
    if (x <= -16.5 && z >= -8.5 && z <= 6.5) return G_CT;
    const tx = clamp01((-14.5 - x) / 2.0);
    const tz1 = clamp01((z - (-10.5)) / 2.0);
    const tz2 = clamp01((8.5 - z) / 2.0);
    return quantSlope(G_RD, G_CT, Math.min(tx, tz1, tz2), 4);
  }
  return G_RD;
}

function liftAt(X, Z) {
  const x = Math.floor(X * 2) / 2 + .25;
  const z = Math.floor(Z * 2) / 2 + .25;

  // East & NE Farm / SE Garage Yard (x >= 15.5): monotonic gentle transition G_NE (0.00 m, z <= -1.0) -> G_SO (0.40 m, z >= 4.5)
  if (x >= 15.5) {
    if (z <= -1.0) return ['ne', G_NE];
    if (z >= 4.5) return ['se', G_SO];
    return ['slope', quantSlope(G_NE, G_SO, (z - (-1.0)) / 5.5, 4)];
  }
  // Seamless 2.7 m horizontal blend from x = 12.8 (exact westHeightAt!) to x = 15.5 (exact eastY!) — ZERO 0.26 m seam!
  if (x > 12.8 && x < 15.5) {
    const wy = westHeightAt(12.75, z);
    const ey = z <= -1.0 ? G_NE : (z >= 4.5 ? G_SO : quantSlope(G_NE, G_SO, (z - (-1.0)) / 5.5, 4));
    return ['slope', quantSlope(wy, ey, (x - 12.8) / 2.7, 6)];
  }
  const y = westHeightAt(x, z);
  if (y === G_SO) return ['so', G_SO];
  if (y === G_CT) return ['ct', G_CT];
  if (y === G_RD) return ['rd', G_RD];
  return ['slope', y];
}
const hAt = (x, z) => liftAt(x, z)[1];

function build(h) {
  const { b, C, lamp } = h;
  const nc = { nc: 1 }, inv = { inv: 1 }, seg = { seg: 2.4 };
  const cap = (x, y, z, w, l) => b(x, y, z, w, 34 - y, l, 0, inv);
  const nb = (x, y, z, w, hh, l, c, e = 0) => b(x, y, z, w, hh, l, c, e ? { nc: 1, e } : nc);
  const light = (x, y, z, w = 1.8, l = .35, p = 0) => {
    nb(x - w / 2, y, z - l / 2, w, .12, l, K.warm, 2.4);
    nb(x - w / 2 - .05, y + .12, z - l / 2 - .05, w + .1, .07, l + .1, K.dk);
    if (p) lamp(x, y - .5, z, p);
  };

  const rects = (nx, nz, key, out) => {
    const dn = new Uint8Array(nx * nz);
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
      const v = dn[j * nx + i] ? null : key(i, j);
      if (v === null || v === undefined) continue;
      const ok = (a, c) => !dn[c * nx + a] && key(a, c) === v;
      let w = 1, l = 1;
      while (i + w < nx && ok(i + w, j)) w++;
      o: while (j + l < nz) { for (let a = 0; a < w; a++) if (!ok(i + a, j + l)) break o; l++; }
      for (let c = 0; c < l; c++) for (let a = 0; a < w; a++) dn[(j + c) * nx + i + a] = 1;
      out(i, j, w, l, v);
    }
  };

  const wall = (ax, at, from, to, y, H, col, holes = [], trim = K.wood) => {
    const put = (a, e, lo, hi, c, o = seg, d0 = at, d = T) => {
      if (e - a <= .01 || hi - lo <= .01) return;
      ax ? b(d0, y + lo, a, d, hi - lo, e - a, c, o) : b(a, y + lo, d0, e - a, hi - lo, d, c, o);
    };
    let q = from;
    for (const [a, e, lo, hi] of holes) {
      put(q, a, 0, H, col);
      put(q, a, 0, .42, K.stone2, nc, at - .04, T + .08);
      put(a, e, 0, lo, col);
      if (lo >= .42) put(a, e, 0, .42, K.stone2, nc, at - .04, T + .08);
      put(a, e, hi, H, col);
      const isDoor = hi - lo > 2.1, fc = isDoor ? trim : K.wood2;
      put(a - .16, a + .02, lo, hi + .16, fc, nc, at - .06, T + .12);
      put(e - .02, e + .16, lo, hi + .16, fc, nc, at - .06, T + .12);
      put(a, e, hi - .02, hi + .16, fc, nc, at - .06, T + .12);
      if (!isDoor) put(a - .18, e + .18, lo - .1, lo + .04, K.stone, nc, at - .1, T + .2);
      q = e;
    }
    put(q, to, 0, H, col);
    put(q, to, 0, .42, K.stone2, nc, at - .04, T + .08);
    put(from, to, H - .22, H, trim, nc, at - .06, T + .12);
  };

  const stoneWall = (x, z, w, l, H = 1.6, col = K.stone, capCol = K.stone2, y = null, ironTop = false) => {
    const gy = y === null ? hAt(x + w / 2, z + l / 2) : y;
    b(x, 0, z, w, gy + H, l, col, seg);
    nb(x - .05, gy + H - .14, z - .05, w + .1, .16, l + .1, capCol);
    if (ironTop) {
      const isEW = w >= l;
      if (isEW) {
        nb(x, gy + H + .55, z + l / 2 - .04, w, .08, .08, K.dk);
        for (let px = x + .2; px <= x + w - .2; px += .9) nb(px, gy + H, z + l / 2 - .04, .08, .6, .08, K.dk);
      } else {
        nb(x + w / 2 - .04, gy + H + .55, z, .08, .08, l, K.dk);
        for (let pz = z + .2; pz <= z + l - .2; pz += .9) nb(x + w / 2 - .04, gy + H, pz, .08, .6, .08, K.dk);
      }
    }
    cap(x, gy + H, z, w, l);
  };

  // Fixed Pitched/Curved Roof — ZERO red-stripe color bug & ZERO coplanar Z-fighting with base slab or adjacent eaves!
  const pitchedRoof = (x, z, w, l, y, col = K.roof, trim = K.wood2, axis = 'z', tiers = 4, eave = .14) => {
    const alt = col === K.metal ? K.metal2 : col === K.metal2 ? K.stoneDk : col === K.teal ? K.teal2 : K.roof2;
    b(x, y, z, w, .32, l, K.stone2, seg);
    if (eave > 0) nb(x - eave, y + .08, z - eave, w + 2 * eave, .20, l + 2 * eave, trim);
    for (let i = 0; i < tiers; i++) {
      const frac = i / tiers, inset = frac * (axis === 'z' ? w : l) * .38;
      const rw = axis === 'z' ? Math.max(1.2, w - 2 * inset) : w + eave;
      const rl = axis === 'z' ? l + eave : Math.max(1.2, l - 2 * inset);
      const rx = axis === 'z' ? x + inset : x - eave / 2;
      const rz = axis === 'z' ? z - eave / 2 : z + inset;
      nb(rx, y + .33 + i * .42, rz, rw, .42, rl, i % 2 ? col : alt); // Starts at y+.33 (zero slab Z-fighting!)
    }
    cap(x, y + .32, z, w, l);
  };

  const stair = (x, z, w, dir, y0, y1, n = 11, d = .60) => {
    const ax = dir[0] === 'x', sgn = dir[1] === '+' ? 1 : -1, stepH = (y1 - y0) / n;
    for (let i = 0; i < n; i++) {
      const top = y0 + stepH * (i + 1);
      const u = sgn > 0 ? i * d : (n - 1 - i) * d;
      if (ax) {
        b(x + u, y0, z, d, top - y0, w, i % 2 ? K.wood : K.wood2);
        nb(sgn > 0 ? x + u : x + u + d - .06, top - .05, z, .06, .055, w, K.yel);
        for (const rz of [z, z + w - .1]) {
          b(x + u, top, rz, d, .92, .1, K.wood2);
          nb(x + u, top + .88, rz, d, .09, .12, K.wood);
        }
      } else {
        b(x, y0, z + u, w, top - y0, d, i % 2 ? K.wood : K.wood2);
        nb(x, top - .05, sgn > 0 ? z + u : z + u + d - .06, w, .055, .06, K.yel);
        for (const rx of [x, x + w - .1]) {
          b(rx, top, z + u, .1, .92, d, K.wood2);
          nb(rx, top + .88, z + u, .12, .09, d, K.wood);
        }
      }
    }
  };

  const guardRail = (x, y, z, w, l) => {
    b(x, y, z, w, 1.05, l, K.wood2, seg);
    nb(x - .02, y + 1.0, z - .02, w + .04, .1, l + .04, K.wood);
  };

  const crate = (x, z, w, l, H, col = K.wood, trim = K.wood2, y = null) => {
    const gy = y === null ? hAt(x + w / 2, z + l / 2) : y;
    b(x, 0, z, w, gy + H, l, col, seg);
    nb(x - .04, gy + H - .14, z - .04, w + .08, .14, l + .08, trim);
    if (H >= 1.8) cap(x, gy + H, z, w, l);
  };

  const hayStack = (x, z, w, l, tiers = 2) => {
    const gy = hAt(x + w / 2, z + l / 2);
    b(x, 0, z, w, gy + .18, l, K.wood2, seg);
    b(x + .06, gy + .18, z + .06, w - .12, .95, l - .12, K.hay, seg);
    if (tiers >= 2) {
      b(x + .25, gy + 1.13, z + .25, w - .5, .92, l - .5, K.hay2, seg);
      cap(x, gy + 2.05, z, w, l);
    }
  };

  // Realistic-scale Vehicle (Compact H=1.38 m, Van H=2.05 m, crisp sky-tinted glass on ALL sides!)
  const car = (x, z, ax = 0, col = K.redCar, isVan = false) => {
    const W = ax ? 2.1 : (isVan ? 5.0 : 3.9), L = ax ? (isVan ? 5.0 : 3.9) : 2.1;
    const y = hAt(x + W / 2, z + L / 2);
    b(x, 0, z, W, y + .42, L, K.dk);
    if (!isVan) {
      b(x + .04, y + .42, z + .04, W - .08, .48, L - .08, col);
      if (!ax) {
        b(x + .85, y + .90, z + .14, 1.9, .48, L - .28, col);
        nb(x + .81, y + .96, z + .22, 1.98, .36, L - .44, K.glass);
        nb(x + 1.0, y + .96, z + .10, 1.6, .36, L - .20, K.glass);
      } else {
        b(x + .14, y + .90, z + .85, W - .28, .48, 1.9, col);
        nb(x + .22, y + .96, z + .81, W - .44, .36, 1.98, K.glass);
        nb(x + .10, y + .96, z + 1.0, W - .20, .36, 1.6, K.glass);
      }
      cap(x, y + 1.38, z, W, L);
    } else {
      b(x + .04, y + .42, z + .04, W - .08, 1.63, L - .08, col);
      nb(x + .01, y + 1.25, z + .25, W - .02, .52, L - .50, K.glass);
      nb(x + .25, y + 1.25, z + .01, W - .50, .52, L - .02, K.glass);
      cap(x, y + 2.05, z, W, L);
    }
  };

  // Stepped Diagonal Armored Tank with CONTINUOUS SOLID overlapping barrel (0.28 m spacing with 0.42 m cubes -> ZERO floating gaps!)
  const diagTank = (cx, cz) => {
    const y = hAt(cx, cz);
    for (let i = -1; i <= 1; i++) {
      const tx = cx + i * 1.4 - 1.5, tz = cz + i * 1.2 - 1.4;
      b(tx, 0, tz, 3.0, y + 1.1, 2.8, K.olive2);
      b(tx + .15, y + 1.1, tz + .15, 2.7, .72, 2.5, K.olive);
      cap(tx, y + 1.82, tz, 3.0, 2.8);
    }
    b(cx - 1.2, y + 1.82, cz - 1.2, 2.4, .78, 2.4, K.olive2);
    for (let s = 1; s <= 7; s++) nb(cx + s * .28, y + 2.15, cz + s * .28, .42, .26, .42, K.dk);
  };

  // Stepped Diagonal Large Blue Delivery Truck (SW Courtyard, shifted 2 m east to exact minimap position!)
  const diagTruck = (cx, cz) => {
    const y = hAt(cx, cz);
    for (let i = -1; i <= 1; i++) {
      const tx = cx + i * 2.1 - 1.3, tz = cz - i * .9 - 1.3;
      b(tx, 0, tz, 2.6, y + .55, 2.6, K.dk);
      b(tx + .06, y + .55, tz + .06, 2.48, 1.75, 2.48, i === 1 ? K.teal : K.blueVan);
      if (i === 1) nb(tx + .02, y + 1.35, tz + .2, 2.56, .58, 2.2, K.glass);
      cap(tx, y + 2.30, tz, 2.6, 2.6);
    }
  };

  const lampPost = (x, z) => {
    const y = hAt(x, z);
    b(x - .12, 0, z - .12, .24, y + 4.4, .24, K.dk);
    nb(x - .28, y + 4.35, z - .28, .56, .18, .56, K.dk);
    nb(x - .2, y + 4.2, z - .2, .4, .16, .4, K.warm, 2.0);
    lamp(x, y + 3.9, z, 4.5);
  };

  // =========================================================================
  // 0. SCULPTED TERRAIN (0.5 m raster, ZERO Z-fighting) + 8-NEIGHBOR AIRTIGHT PERIMETER
  // =========================================================================
  const LX = 4 * BX, LZ = 4 * BZ;
  const PLAY2 = new Uint8Array(LX * LZ);
  for (let j = 0; j < LZ; j++) for (let i = 0; i < LX; i++) {
    if (inPlayable(-BX + (i + .5) / 2, -BZ + (j + .5) / 2)) PLAY2[j * LX + i] = 1;
  }
  const isPlay2 = (i, j) => i >= 0 && j >= 0 && i < LX && j < LZ && PLAY2[j * LX + i];

  rects(LX, LZ, (i, j) => {
    if (!isPlay2(i, j)) return null;
    const x = -BX + (i + .5) / 2, z = -BZ + (j + .5) / 2;
    const [k, y] = liftAt(x, z);
    return y > .01 ? k + y.toFixed(3) : null;
  }, (i, j, w, l) => {
    const x = -BX + i / 2, z = -BZ + j / 2, y = hAt(x + .25, z + .25);
    b(x, 0, z, w / 2, y, l / 2, K.stone2, { flat: 1, top: (px, pz) => floor(px, pz) });
  });

  rects(LX, LZ, (i, j) => isPlay2(i, j) ? null : 1, (i, j, w, l) => {
    const x = -BX + i / 2, z = -BZ + j / 2;
    b(x, 0, z, w / 2, .5, l / 2, K.grass, { flat: 1 });
    cap(x, .5, z, w / 2, l / 2);
  });

  const edgeKind = (i, j) => {
    if (isPlay2(i, j)) return null;
    let touch = false;
    for (let dj = -1; dj <= 1 && !touch; dj++) for (let di = -1; di <= 1 && !touch; di++) {
      if ((di || dj) && isPlay2(i + di, j + dj)) touch = true;
    }
    if (!touch) return null;
    const x = -BX + (i + .5) / 2, z = -BZ + (j + .5) / 2;
    return (x >= 18.0 && z <= 11.0) ? 'farm' : 'town';
  };
  rects(LX, LZ, edgeKind, (i, j, w, l, kind) => {
    const x = -BX + i / 2, z = -BZ + j / 2, W = w / 2, L = l / 2;
    if (kind === 'farm') {
      b(x, 0, z, W, .65, L, K.stone2, seg);
      nb(x - .02, 1.15, z - .02, W + .04, .09, L + .04, K.whiteRail);
      nb(x - .02, 1.65, z - .02, W + .04, .1, L + .04, K.whiteRail);
      const nxP = Math.max(1, Math.round(W / 2.2)), nzP = Math.max(1, Math.round(L / 2.2));
      if (W >= L) for (let k = 0; k <= nxP; k++) nb(x + .06 + Math.max(0, W - .26) * (nxP ? k / nxP : 0), .65, z + L / 2 - .07, .14, 1.1, .14, K.whiteRail);
      else for (let k = 0; k <= nzP; k++) nb(x + W / 2 - .07, .65, z + .06 + Math.max(0, L - .26) * (nzP ? k / nzP : 0), .14, 1.1, .14, K.whiteRail);
      cap(x, .65, z, W, L);
    } else {
      b(x, 0, z, W, 2.6, L, K.stone2, seg);
      nb(x - .02, 2.6, z - .02, W + .04, .16, L + .04, K.stone);
      nb(x - .02, 3.15, z - .02, W + .04, .09, L + .04, K.dk);
      nb(x - .02, 3.65, z - .02, W + .04, .1, L + .04, K.dk);
      const nxP = Math.max(1, Math.round(W / 2.4)), nzP = Math.max(1, Math.round(L / 2.4));
      if (W >= L) for (let k = 0; k <= nxP; k++) nb(x + .06 + Math.max(0, W - .28) * (nxP ? k / nxP : 0), 2.6, z + L / 2 - .08, .16, 1.15, .16, K.dk);
      else for (let k = 0; k <= nzP; k++) nb(x + W / 2 - .08, 2.6, z + .06 + Math.max(0, L - .28) * (nzP ? k / nzP : 0), .16, 1.15, .16, K.dk);
      cap(x, 2.6, z, W, L);
    }
  });

  // Distant freight train cars along North horizon (outside playable area)
  for (let tx = -28; tx <= 34; tx += 11.5) {
    nb(tx, .5, -51.5, 10.2, 3.6, 3.2, tx % 2 ? K.rail : K.stoneDk);
    nb(tx - .1, 4.1, -51.6, 10.4, .25, 3.4, K.metal2);
  }

  cap(-BX - 1, 0, -BZ - 1, 2 * BX + 2, 1);
  cap(-BX - 1, 0, BZ, 2 * BX + 2, 1);
  cap(-BX - 1, 0, -BZ, 1, 2 * BZ);
  cap(BX, 0, -BZ, 1, 2 * BZ);

  // =========================================================================
  // BUILDING 1 (NORTH-CENTER): 2F WHITE/GRAY MARKET (RED-SHUTTERED 2F WINDOWS!)
  // Strictly video-verified doors (ONLY 3!): West Annex door (1:18), East Yard door (1:22), North/Rear door (1:24/1:34).
  // South street-facing 1F wall is 100% CLOSED/SOLID (ZERO street doors, verified 1:02/1:18/1:34)!
  // =========================================================================
  {
    const x0 = -7.0, x1 = 8.6, z0 = -37.0, z1 = -24.0, y1 = G_RD, y2 = F2_RD, H1 = 3.4, H2 = 3.4;
    // 1F walls: ONLY North/Rear door (x=2.8..5.8), East Yard door (z=-31.0..-27.5), and West Annex connector (z=-27.2..-24.6)!
    wall(0, z0, x0, x1, y1, H1, K.plaster, [[2.8, 5.8, 0, 2.7]], K.wood);
    wall(0, z1 - T, x0, x1, y1, H1, K.plaster, [], K.wood); // South street wall: 100% SOLID (closed storefront panels only!)
    // Decorative closed storefront glass panels on south 1F wall (no passable door!)
    for (const wx of [-3.5, 1.5, 5.0]) nb(wx, y1 + .9, z1 + .02, 2.4, 1.6, .08, K.glass);
    wall(1, x0, z0, z1, y1, H1, K.plaster, [[-27.2, -24.6, 0, 2.7]], K.wood);
    wall(1, x1 - T, z0, z1, y1, H1, K.plaster, [[-31.0, -27.5, 0, 2.7]], K.wood);

    // Compact 4.2 m North Projection Wing: SOLID / UNENTERABLE (no invented interior door!)
    b(-2.2, 0, -40.5, 4.2, y1 + H1, 3.5, K.stone, seg);
    pitchedRoof(-2.2, -40.5, 4.2, 3.5, y1 + H1, K.metal2, K.wood2, 'x', 2, 0);

    // 2F Floor Slab + FULL-LENGTH GUARDRAIL (z = -37.0 .. -27.6)
    b(x0 + 2.6, y2 - .26, z0, (x1 - x0) - 2.6, .26, z1 - z0, K.wood2, seg);
    b(x0, y2 - .26, -27.6, 2.6, .26, z1 - (-27.6), K.wood2, seg);
    guardRail(x0 + 2.6, y2, -37.0, .22, 9.4);
    stair(x0 + .5, -34.2, 2.1, 'z+', y1, y2, 11, .60);

    // 2F walls: 2 wide arched red-shuttered windows on South (1:02/1:18/1:28) + 1 broken square open window on East (1:34)!
    wall(0, z0, x0, x1, y2, H2, K.plaster2, [], K.wood);
    wall(0, z1 - T, x0, x1, y2, H2, K.plaster2, [[-4.0, -.8, .95, 2.4], [1.8, 5.0, .95, 2.4]], K.wood);
    for (const sx of [-4.7, -.75, 1.1, 5.05]) nb(sx, y2 + .95, z1 - .02, .7, 1.48, .12, K.redShut);
    wall(1, x0, z0, z1, y2, H2, K.plaster2, [], K.wood); // Closed west 2F wall (1:18 closed multi-pane only)
    wall(1, x1 - T, z0, z1, y2, H2, K.plaster2, [[-31.5, -28.0, .95, 2.35]], K.wood);
    pitchedRoof(x0, z0, x1 - x0, z1 - z0, y2 + H2, K.metal, K.wood2, 'z', 4);

    // West 1F Annex (x = -13.0 .. -7.0, z = -30.5 .. -24.0): ONLY 1 West-facing doorway (1:18, facing NW lot!), South wall SOLID!
    wall(0, -30.5, -13.0, -7.0, y1, H1, K.stone, [], K.wood);
    wall(0, -24.45, -13.0, -7.0, y1, H1, K.stone, [], K.wood); // South wall SOLID!
    wall(1, -13.0, -30.5, -24.0, y1, H1, K.stone, [[-28.8, -25.8, 0, 2.65]], K.wood); // Real West Annex doorway (1:18)!
    pitchedRoof(-13.0, -30.5, 6.0, 6.5, y1 + H1, K.roof, K.wood2, 'z', 3, 0);
    light(-10.0, y1 + H1 - .2, -27.2, 1.6, .3, 5.0);

    // Angled NW Courtyard precast concrete wall (1:18)
    stoneWall(-15.5, -24.5, 2.5, .55, 1.8, K.stone, K.stone2, G_RD);
    stoneWall(-18.0, -25.3, 2.6, .55, 1.8, K.stone, K.stone2, G_RD);
    stoneWall(-20.2, -26.1, 2.4, .55, 1.8, K.stone, K.stone2, G_RD);
    crate(-19.0, -35.2, 2.2, 1.6, 1.2, K.wood, K.wood2, G_RD);

    for (const lx of [-2.0, 4.5]) { light(lx, y1 + H1 - .2, -30.0, 1.8, .35, 6.0); light(lx, y2 + H2 - .2, -29.5, 2.6, .4, 9.0); }
    light(1.5, y2 + H2 - .2, -25.5, 2.6, .4, 8.5);
    crate(1.5, -34.5, 2.4, 1.4, 1.2, K.wood, K.wood2, y1);
    crate(-1.0, -33.5, 2.2, 1.4, 1.1, K.hay, K.hay2, y2);
  }

  // =========================================================================
  // BUILDING 2 (CENTRAL): HUGE EXTERIOR COMPOUND — ONLY COMPACT NW 2F CORNER IS ENTERABLE!
  // ~75% of the huge central-right footprint (East mass, Center-East wing, South-West wing) is SOLID / UNENTERABLE!
  // Players enter ONLY the compact NW 2-story corner (x=-3.4..3.2, z=-13.5..-1.5) via West Courtyard,
  // climb the indoor stairs to the compact 2F room, and overlook Mid Street/Tank (West window) & Courtyard (South window).
  // =========================================================================
  {
    const x0 = -3.4, xIn = 3.2, x1 = 11.0, z0 = -13.5, zIn = -1.5, zM = 1.5, zS = 10.5, z1 = 14.5;
    const y1 = G_CT, y2 = F2_CT, H1 = 3.4, H2 = 3.4;

    // 1. COMPACT ENTERABLE NW 2F CORNER (x = -3.4 .. 3.2, z = -13.5 .. -1.5 — 6.6 m x 12.0 m)
    // 1F: North & East walls SOLID; West Courtyard door (-9.8..-6.6) & South Courtyard door (-2.2..0.4)!
    wall(0, z0, x0, xIn, y1, H1, K.roof2, [], K.wood);
    wall(1, x0, z0, zIn, y1, H1, K.roof2, [[-9.8, -6.6, 0, 2.7]], K.wood);
    wall(0, zIn - T, x0, xIn, y1, H1, K.roof2, [[-2.2, .4, 0, 2.7]], K.wood);
    wall(1, xIn - T, z0, zIn, y1, H1, K.roof2, [], K.wood);

    // 2F Floor Slab + Compact Indoor Staircase (along east interior wall x=0.6..2.7, z=-11.6..-5.0 rising z-) + FULL GUARDRAIL
    b(x0, y2 - .26, z0, 4.0, .26, zIn - z0, K.wood2, seg);
    b(x0 + 4.0, y2 - .26, z0, xIn - (x0 + 4.0), .26, 1.9, K.wood2, seg);
    b(x0 + 4.0, y2 - .26, -5.0, xIn - (x0 + 4.0), .26, zIn - (-5.0), K.wood2, seg);
    guardRail(x0 + 3.85, y2, -11.6, .22, 6.8);
    stair(.6, -11.6, 2.1, 'z-', y1, y2, 11, .60);

    // 2F Walls: 1 wide West overlook window (facing Mid Street, Red Car, Tank & West Shop 2F) + 1 South overlook window (facing Courtyard & South House 2F)
    wall(0, z0, x0, xIn, y2, H2, K.roof2, [], K.wood);
    wall(1, x0, z0, zIn, y2, H2, K.roof2, [[-10.5, -6.8, .95, 2.45]], K.wood);
    wall(0, zIn - T, x0, xIn, y2, H2, K.roof2, [[-2.2, .8, .95, 2.4]], K.wood);
    wall(1, xIn - T, z0, zIn, y2, H2, K.roof2, [], K.wood);

    // 2. HUGE UNENTERABLE SOLID BUILDING MASSES (~75% of the central-right footprint!)
    // East 2-story solid brick block (x = 3.2 .. 11.0, z = -13.5 .. 1.5) + East bay (10.55..12.8)
    b(xIn, 0, z0, x1 - xIn, y2 + H2, zM - z0, K.roof2, seg);
    b(x0, 0, zIn, xIn - x0, y2 + H2, zM - zIn, K.roof2, seg);
    b(10.55, 0, -6.0, 2.25, y1 + H1, 7.5, K.roof2, seg);
    // Decorative closed dark windows on solid exterior walls
    for (const wz of [-10.0, -4.0]) nb(x1 + .02, y2 + 1.1, wz, .08, 1.3, 1.8, K.dk);
    for (const wx of [4.8, 8.0]) nb(wx, y2 + 1.1, z0 - .06, 1.8, 1.3, .08, K.dk);
    // Recessed Center-East Wing (x = 2.5 .. 9.5, z = 1.5 .. 10.5): 100% SOLID / UNENTERABLE
    b(2.5, 0, zM, 7.0, y1 + H1, zS - zM, K.roof2, seg);
    nb(2.44, y1 + 1.0, 5.0, .08, 1.4, 2.2, K.dk);
    // South-West Wing (x = -3.4 .. 9.5, z = 10.5 .. 14.5): 100% SOLID / UNENTERABLE
    b(x0, 0, zS, 12.9, y1 + H1, z1 - zS, K.roof2, seg);
    nb(1.5, y1 + 1.0, z1 + .02, 2.4, 1.4, .08, K.dk);

    pitchedRoof(x0, z0, x1 - x0, zM - z0, y2 + H2, K.stoneDk, K.wood2, 'z', 4);
    pitchedRoof(10.55, -6.0, 2.25, 7.5, y1 + H1, K.stoneDk, K.wood2, 'z', 2, 0);
    pitchedRoof(2.5, zM, 7.0, zS - zM, y1 + H1, K.stoneDk, K.wood2, 'z', 3, 0);
    pitchedRoof(x0, zS, 12.9, z1 - zS, y1 + H1, K.stoneDk, K.wood2, 'x', 2, 0);

    // Courtyard Enclosure Wall: SOLID north wall, NW OPEN STONE ARCHWAY WITH GROUNDED PILLARS (z=-10.2..-7.0),
    // SOLID wrought-iron-topped west wall, & SW OPEN STONE-PILLARED GATEWAY (z=9.7)!
    stoneWall(-7.2, -14.8, 16.0, .55, 1.6, K.stone, K.stone2, G_CT, true);
    stoneWall(-7.2, -14.8, .55, 4.4, 1.6, K.stone, K.stone2, G_CT, true);
    // Grounded stone archway pillars supporting the lintel (ZERO floating masonry!)
    b(-7.25, 0, -10.6, .65, G_CT + 3.15, .6, K.stone2, seg);
    b(-7.25, 0, -7.0, .65, G_CT + 3.15, .6, K.stone2, seg);
    nb(-7.25, G_CT + 2.6, -10.6, .65, .55, 4.2, K.stone2);
    stoneWall(-7.2, -6.4, .55, 16.1, 1.6, K.stone, K.stone2, G_CT, true);
    stoneWall(-7.2, 9.7, 1.4, .55, 1.6, K.stone, K.stone2, G_CT, true);
    // Small unenterable stone outhouse shed inside courtyard
    crate(-6.6, -2.0, 2.6, 4.6, 2.2, K.stone, K.stone2, G_CT);
    nb(-4.02, G_CT, -.5, .08, 1.85, 1.2, K.wood2);
    stoneWall(-3.4, 14.5, .9, .5, 1.8, K.stone, K.stone2, G_RD);

    light(-.5, y1 + H1 - .2, -7.5, 1.8, .35, 6.0);
    light(-.5, y2 + H2 - .2, -7.5, 2.4, .4, 9.0);
    crate(-.8, -5.0, 1.8, 1.0, 1.05, K.wood, K.wood2, y1);
  }

  // =========================================================================
  // BUILDING 3 (WEST): 2F CORNER SHOP ("ГОСТИНИЦА" / BLUE 2F, frames 0:19, 0:23, 0:27, 0:39, 0:43)
  // Strictly video-verified: ONLY 2 EXTERIOR DOORS (East street door & West yard door) + internal connector!
  // North wall & South wall are 100% SOLID (ZERO invented doors!)
  // =========================================================================
  {
    const x0 = -24.0, x1 = -16.2, z0 = -8.5, z1 = 6.5, y1 = G_CT, y2 = F2_CT, H1 = 3.4, H2 = 3.4;
    wall(0, z0, x0, x1, y1, H1, K.stone, [], K.wood); // North wall 100% SOLID (0:19/0:27)!
    wall(0, z1 - T, x0, x1, y1, H1, K.stone, [], K.wood); // South wall 100% SOLID!
    wall(1, x0, z0, z1, y1, H1, K.stone, [[.6, 3.8, 0, 2.7]], K.wood); // Internal connector to West Wing
    wall(1, x1 - T, z0, z1, y1, H1, K.stone, [[-5.5, -2.5, 0, 2.7]], K.wood); // Real East street door (0:19/0:27/0:39)!
    nb(x1 + .02, y1 + 1.0, 1.0, .08, 1.3, 2.6, K.glass); // Closed storefront window

    b(x0 + 2.6, y2 - .26, z0, (x1 - x0) - 2.6, .26, z1 - z0, K.wood2, seg);
    b(x0, y2 - .26, z0, 2.6, .26, 1.5, K.wood2, seg);
    b(x0, y2 - .26, -.4, 2.6, .26, 6.9, K.wood2, seg);
    guardRail(x0 + 2.6, y2, -7.0, .22, 6.8);
    guardRail(x0, y2, -.4, 2.8, .22);
    stair(-23.4, -7.0, 2.0, 'z-', y1, y2, 11, .60);

    // 2F walls: East window (duels Central 2F & Mid Street), North window (overlooks Tank & Statue), West window (West Yard); South SOLID!
    wall(0, z0, x0, x1, y2, H2, K.plaster, [[-21.5, -18.2, .95, 2.4]], K.wood);
    wall(0, z1 - T, x0, x1, y2, H2, K.plaster, [], K.wood);
    wall(1, x0, z0, z1, y2, H2, K.plaster, [[1.0, 4.2, .95, 2.4]], K.wood);
    wall(1, x1 - T, z0, z1, y2, H2, K.plaster, [[-6.5, -3.2, .95, 2.4]], K.wood);
    pitchedRoof(x0, z0, x1 - x0, z1 - z0, y2 + H2, K.roof, K.wood2, 'z', 3);

    // West 1F Wing: ONLY West yard doorway (0:43), North & South walls 100% SOLID!
    wall(0, -2.0, -31.0, -24.0, y1, H1, K.stone, [], K.wood);
    wall(0, 4.35, -31.0, -24.0, y1, H1, K.stone, [], K.wood);
    wall(1, -31.0, -2.0, 4.8, y1, H1, K.stone, [[.4, 3.4, 0, 2.7]], K.wood); // Real West yard doorway (0:43)!
    pitchedRoof(-31.0, -2.0, 7.0, 6.8, y1 + H1, K.roof2, K.wood2, 'x', 2, 0);

    stoneWall(-30.5, -8.2, 2.5, .55, 1.8, K.stone, K.stone2, G_CT);
    stoneWall(-25.8, -8.2, 1.8, .55, 1.8, K.stone, K.stone2, G_CT);
    stoneWall(-30.5, -8.2, .55, 2.4, 1.8, K.stone, K.stone2, G_CT);
    stoneWall(-30.5, -3.8, .55, 1.8, 1.8, K.stone, K.stone2, G_CT);
    stoneWall(-35.2, 4.6, 4.2, .55, 2.2, K.stone, K.stone2, G_CT);

    light(-19.5, y1 + H1 - .2, -1.0, 1.8, .35, 6.0);
    light(-19.5, y2 + H2 - .2, -1.0, 2.4, .4, 8.5);
    crate(-19.2, 1.2, 2.4, 1.0, 1.05, K.wood, K.wood2, y1);
  }

  // =========================================================================
  // BUILDING 4 (SOUTH-CENTER): MAIN 2F HOUSE ONLY ENTERABLE (SW & EAST WINGS SOLID, 0:51/0:58!)
  // Strictly video-verified: NO fake 10.5m balcony! NO 5 invented doors on SW & East wings!
  // Only 1 North door + 1 South backyard door on the enterable 2F center block + 2F overlook window!
  // =========================================================================
  {
    const y1 = G_SH, y2 = F2_SH, H1 = 3.4, H2 = 3.4;
    // Enterable Center 2F Block (x = -23.5 .. -10.5, z = 16.5 .. 23.5): ONLY North door & South backyard door!
    wall(0, 16.5, -23.5, -10.5, y1, H1, K.plaster, [[-19.5, -16.5, 0, 2.7]], K.wood);
    wall(1, -23.5, 16.5, 23.5, y1, H1, K.plaster, [], K.wood);
    wall(1, -10.95, 16.5, 23.5, y1, H1, K.plaster, [], K.wood);
    wall(0, 23.05, -23.5, -10.5, y1, H1, K.plaster, [[-15.2, -12.2, 0, 2.7]], K.wood);

    // SW Wing (x = -25.5 .. -16.0, z = 23.5 .. 31.0): 100% SOLID / UNENTERABLE
    b(-25.5, 0, 23.5, 9.5, y1 + H1, 7.5, K.plaster2, seg);
    for (const wx of [-23.0, -19.0]) nb(wx, y1 + 1.0, 31.02, 1.8, 1.3, .08, K.glass);

    // East Wing (x = -10.5 .. -2.5, z = 15.0 .. 27.0): 100% SOLID / UNENTERABLE
    b(-10.5, 0, 15.0, 8.0, y1 + H1, 12.0, K.plaster2, seg);
    nb(-7.2, y1, 14.94, 1.8, 2.4, .08, K.whiteRail);
    for (const wx of [-9.5, -4.8]) nb(wx, y1 + 1.0, 14.94, 1.4, 1.3, .08, K.glass);

    // 2F Floor Slab + FULL-LENGTH GUARDRAIL
    b(-23.5, y2 - .26, 16.5, 13.0, .26, 4.3, K.wood2, seg);
    b(-15.6, y2 - .26, 20.8, 5.1, .26, 2.7, K.wood2, seg);
    guardRail(-23.5, y2, 20.6, 7.9, .22);
    stair(-22.2, 20.8, 2.1, 'x+', y1, y2, 11, .60);

    // 2F Walls: Wide North overlook window (Main Street/Tank/North Market 2F) + West window (SW hill road) + South window
    wall(0, 16.5, -23.5, -10.5, y2, H2, K.plaster2, [[-19.5, -14.8, .95, 2.45]], K.wood);
    wall(0, 23.05, -23.5, -10.5, y2, H2, K.plaster2, [[-19.0, -15.5, .95, 2.4]], K.wood);
    wall(1, -23.5, 16.5, 23.5, y2, H2, K.plaster2, [[18.0, 21.0, .95, 2.4]], K.wood);
    wall(1, -10.95, 16.5, 23.5, y2, H2, K.plaster2, [], K.wood);

    pitchedRoof(-23.5, 16.5, 13.0, 7.0, y2 + H2, K.roof, K.wood2, 'x', 3);
    pitchedRoof(-25.5, 23.5, 9.5, 7.5, y1 + H1, K.roof2, K.wood2, 'z', 3, 0);
    pitchedRoof(-10.5, 15.0, 8.0, 12.0, y1 + H1, K.metal2, K.wood2, 'z', 3, 0);

    light(-17.0, y1 + H1 - .2, 19.5, 1.8, .35, 6.0);
    light(-17.0, y2 + H2 - .2, 19.5, 2.4, .4, 8.5);
  }

  // =========================================================================
  // BUILDING 5 (EAST): WEST TAN GARAGE (1 WIDE WEST BAY + SOUTH EXIT, 1:06) + SOLID EAST WOOD WING (0:35)!
  // =========================================================================
  {
    const fy = G_NE, H1 = 3.8;
    // West Tan Garage (x = 20.6 .. 27.6, z = -21.5 .. -2.5): ONLY 1 wide West bay (1:06) + 1 South exit! North & East SOLID!
    wall(0, -21.5, 21.5, 27.6, fy, H1, K.plaster2, [], K.wood2);
    wall(1, 21.5, -21.5, -17.5, fy, H1, K.plaster2, [], K.wood2);
    wall(0, -17.5, 20.6, 21.95, fy, H1, K.plaster2, [], K.wood2);
    wall(1, 20.6, -17.5, -2.5, fy, H1, K.plaster2, [[-15.0, -10.5, 0, 2.8]], K.wood2); // Real wide West bay (1:06)!
    wall(1, 27.15, -21.5, -2.5, fy, H1, K.plaster2, [], K.wood2);
    wall(0, -2.95, 20.6, 27.6, fy, H1, K.plaster2, [[22.5, 25.8, 0, 2.7]], K.wood2);
    // East Wood-Plank Wing (x = 27.6 .. 34.0, z = -12.0 .. -2.5): 100% SOLID / UNENTERABLE (0:35)!
    b(27.6, 0, -12.0, 6.4, fy + H1, 9.5, K.wood, seg);
    pitchedRoof(20.6, -21.5, 7.0, 19.0, fy + H1, K.metal2, K.wood2, 'z', 3, 0);
    pitchedRoof(27.6, -12.0, 6.4, 9.5, fy + H1, K.metal2, K.wood2, 'x', 2, 0);
    light(24.0, fy + H1 - .2, -12.5, 2.0, .35, 5.5);
    hayStack(24.0, -8.5, 2.0, 2.2, 2);
  }

  // =========================================================================
  // BUILDING 6 (NE HAY SHED — 100% SOLID / PACKED HAY, 0:55/1:18!)
  // BUILDING 7 (SE GAS STATION STORE — ONLY 2 REAL DOORS: NORTH & WEST, 0:16/0:31!)
  // =========================================================================
  {
    // NE Hay Shed: SOLID / UNENTERABLE (packed with hay bales on wooden deck, 0:55 & 1:18!)
    const fy = G_NE, H1 = 3.4;
    b(20.5, 0, -34.0, 10.5, fy + H1, 8.5, K.wood, seg);
    nb(22.0, fy, -25.48, 6.5, 1.8, .35, K.hay); // Stacked hay visible in front bay (0:55)
    pitchedRoof(20.5, -34.0, 10.5, 8.5, fy + H1, K.roof2, K.wood2, 'x', 3, 0);

    stoneWall(25.8, -25.5, .55, 1.2, 2.4, K.stone, K.stone2, G_NE);
    stoneWall(25.8, -22.5, .55, 1.0, 2.4, K.stone, K.stone2, G_NE);

    // SE Gas Station Store: ONLY 2 REAL DOORS (North Forecourt & West Street, 0:16/0:31); East & South 100% SOLID!
    const sy = G_SO;
    wall(0, 6.5, 15.5, 25.5, sy, H1, K.plaster, [[18.5, 22.0, 0, 2.8]], K.teal);
    wall(1, 15.5, 6.5, 17.0, sy, H1, K.plaster, [[9.5, 12.5, 0, 2.7]], K.teal);
    wall(0, 16.55, 15.5, 21.5, sy, H1, K.plaster, [], K.teal);
    wall(1, 21.05, 12.5, 17.0, sy, H1, K.plaster, [], K.teal);
    wall(0, 12.5, 21.5, 25.5, sy, H1, K.plaster, [], K.teal);
    wall(1, 25.05, 6.5, 12.5, sy, H1, K.plaster, [], K.teal); // East wall 100% SOLID (0:31)!
    b(15.0, 0, 4.8, 2.5, sy + H1, 1.7, K.plaster2, seg);
    pitchedRoof(15.0, 4.8, 2.5, 1.7, sy + H1, K.teal, K.dk, 'x', 1, 0);
    pitchedRoof(15.5, 6.5, 10.0, 6.0, sy + H1, K.teal, K.dk, 'z', 2, 0);
    pitchedRoof(15.5, 12.5, 6.0, 4.5, sy + H1, K.teal, K.dk, 'z', 2, 0);
    light(20.0, sy + H1 - .2, 10.0, 2.0, .35, 5.5);
    crate(18.5, 13.5, 2.0, 1.4, 1.1, K.wood, K.wood2, sy);
  }

  // =========================================================================
  // STREET LANDMARKS, VEHICLES, HAY BALES & SIGHTLINE BREAKERS (exact minimap!)
  // =========================================================================
  {
    // Central Circular Stone Monument / Statue (NON-COPLANAR base slabs -> ZERO Z-fighting!)
    const my = hAt(-11.6, -18.2);
    b(-13.4, 0, -19.6, 3.6, my + .45, 2.8, K.stone, seg);
    b(-13.0, 0, -20.0, 2.8, my + .42, 3.6, K.stone, seg);
    b(-12.6, my + .45, -19.2, 2.0, 1.15, 2.0, K.stone2, seg);
    b(-12.1, my + 1.6, -18.7, 1.0, 2.8, 1.0, 0x8b6e4e, seg);
    nb(-11.95, my + 4.4, -18.55, .7, .85, .7, 0x9b7e5c);
    cap(-13.4, my + 1.6, -20.0, 3.6, 3.6);

    // Stepped Diagonal Armored Tank (continuous solid barrel!)
    diagTank(-18.2, -18.5);

    // Parked Car South of North Barn
    car(-2.0, -22.4, 0, K.slateVan, false);

    // Main Street Parked Vehicles (realistic 1.38m red hatchback + high-contrast slate van!)
    car(-10.4, -3.2, 1, K.redCar, false);
    car(-10.6, 6.8, 1, K.slateVan, true);

    // Large Stepped Diagonal SW Blue Delivery Truck (shifted 2 m east to exact minimap position!)
    diagTruck(-25.8, 10.6);

    // SW Back Alley Trailer along West side (grounded cleanly on the SW slope!)
    car(-33.4, 18.0, 1, K.slateVan, true);
    crate(-34.8, 15.0, 2.4, 1.6, 1.4, K.wood, K.wood2);

    // Compact Car West of East Warehouse (100% clear of Building 5 south door z=-8.5..-5.0!)
    car(18.0, -13.5, 1, K.metal2, false);

    // NE Hayfield Stacked Palletized Hay Bales
    hayStack(16.0, -29.5, 2.4, 4.6, 2);
    hayStack(14.5, -22.5, 4.2, 2.2, 2);

    // SE Yard central fuel kiosk (clear of Camp 3 spawn!)
    crate(30.2, 10.6, 1.4, 2.0, 1.8, K.teal, K.dk, G_SO);
    crate(-34.5, -10.5, 2.8, 1.8, 1.3, K.wood, K.wood2);
  }

  // Lamp posts moved off Statue centerline (-15.5, -12.0) and off Camp 0 spawn (15.2, -42.0)!
  for (const [lx, lz] of [[-15.5, -12.0], [-14.0, 4.0], [-14.0, 13.5], [15.5, -24.5], [16.0, 2.5], [29.5, 4.0], [-30.0, 28.0], [15.2, -42.0]]) {
    lampPost(lx, lz);
  }
}

// Natural terrain & indoor flooring — ZERO zebra-striped beige slopes, ALL building interiors properly floored!
const floor = (x, z) => {
  const X = x + .5, Z = z + .5, q = hash(Math.floor(x), Math.floor(z), 7), chk = (Math.floor(x) + Math.floor(z)) & 1;
  const [kind] = liftAt(X, Z);
  // Indoor floors (all 7 buildings + all wings!)
  if (X > -7.0 && X < 8.6 && Z > -37.0 && Z < -24.0) return chk ? 0xa89276 : 0x9b8468;
  if (X > -2.2 && X < 2.0 && Z > -40.5 && Z <= -37.0) return chk ? 0x9e8a70 : 0x917d63;
  if (X > -13.0 && X <= -7.0 && Z > -30.5 && Z < -24.0) return chk ? 0x9e8a70 : 0x917d63;
  if (X > -3.4 && X < 12.8 && Z > -13.5 && Z < 1.5) return chk ? 0xb49f82 : 0xa79275;
  if (X > 2.5 && X < 9.5 && Z >= 1.5 && Z < 10.5) return chk ? 0xb09b7e : 0xa38e71;
  if (X > -3.4 && X < 9.5 && Z >= 10.5 && Z < 14.5) return chk ? 0xb09b7e : 0xa38e71;
  if (X > -24.0 && X < -16.2 && Z > -8.5 && Z < 6.5) return chk ? 0xafa088 : 0xa2937b;
  if (X > -31.0 && X <= -24.0 && Z > -2.0 && Z < 4.8) return chk ? 0xa89982 : 0x9b8c75;
  if (X > -23.5 && X < -10.5 && Z > 16.5 && Z < 23.5) return chk ? 0xb0987c : 0xa28b6f;
  if (X > -25.5 && X < -16.0 && Z >= 23.5 && Z < 31.0) return chk ? 0xb0987c : 0xa28b6f;
  if (X > -10.5 && X < -2.5 && Z > 15.0 && Z < 27.0) return chk ? 0xb0987c : 0xa28b6f;
  if (X > 20.6 && X < 27.6 && Z > -21.5 && Z < -2.5) return chk ? 0x9a8870 : 0x8d7b63;
  if (X >= 27.6 && X < 34.0 && Z > -12.0 && Z < -2.5) return chk ? 0x9a8870 : 0x8d7b63;
  if (X > 20.5 && X < 31.0 && Z > -34.0 && Z < -25.5) return chk ? 0x9a8870 : 0x8d7b63;
  if (X > 15.5 && X < 25.5 && Z > 6.5 && Z < 12.5) return chk ? 0x8e959c : 0x838a91;
  if (X > 15.5 && X < 21.5 && Z >= 12.5 && Z < 17.0) return chk ? 0x8e959c : 0x838a91;
  // Natural outdoor surfaces (slopes seamlessly blend with surrounding grass/cobble!)
  if (kind === 'ne' || (X >= 13.5 && Z <= -1.0)) return q > .52 ? 0x6b7c4f : 0x7c7159;
  if (kind === 'ct') return chk ? 0x9ba0a6 : 0x90959c;
  if (kind === 'so' || kind === 'se') return q > .65 ? 0x808489 : 0x74787e;
  return q > .6 ? 0x727880 : 0x676d75;
};

const grid = (x, z, y, yaw, dx = 1.6, dz = 1.6) => [-.5, .5].flatMap(i => [-1.5, -.5, .5, 1.5].map(j => [x + i * dx, z + j * dz, y, yaw]));
const gridH = (x, z, y, yaw, dx = 1.6, dz = 1.6) => [-1.5, -.5, .5, 1.5].flatMap(i => [-.5, .5].map(j => [x + i * dx, z + j * dz, y, yaw]));
const camp = (n, x, z, y, yaw, dx = 1.6, dz = 1.6, horiz = false) => ({ n, x, z, y, points: (horiz ? gridH : grid)(x, z, y, yaw, dx, dz) });

export default {
  id: 'stonevale',
  name: '石畳の宿場町',
  sub: '4棟の2階建て切妻建築と石畳の中央通り・牧草地が交差する欧州山間の交易集落',
  BX, BZ, build, view: [36, 56, 36], tile: 1,
  levels: [G_NE, G_SO, G_RD, G_CT, G_SH, G_SW, F2_RD, F2_CT, F2_SH], main: 2, levelNames: ['北東農地', '南東路地', '中央通り', '中庭', '南高台', '南西坂上', '2階(北)', '2階(中央/西)', '2階(南)'],
  camps: [
    camp('北東・牧草地', 18.0, -42.5, G_NE, P, 1.3, 1.5, false),
    camp('北西・倉庫裏庭', -13.8, -33.0, G_RD, P / 2, 1.4, 1.4, true),
    camp('南西・坂上路地', -30.5, 42.0, G_SW, 0, 1.4, 1.6, false),
    camp('南東・整備所横', 31.5, 14.8, G_SO, -P / 2, 1.3, 1.2, true)
  ],
  start: [0, 2],
  sndStart: [0, 2],
  starts: [[0, 2], [1, 3]],
  flags: [
    { n: 'A', x: 17.5, z: -34.0, y: G_NE },
    { n: 'B', x: -11.5, z: -6.0, y: G_RD },
    { n: 'C', x: -18.5, z: 32.5, y: hAt(-18.5, 32.5) }
  ],
  sites: [
    { n: 'A', x: 18.5, z: 5.5, y: G_SO },
    { n: 'B', x: -13.5, z: -11.0, y: G_RD }
  ],
  ground: () => 0,
  floor,
  under: (x, z) => !inPlayable(x, z),
  look: {
    trees: true,
    sky: ['#2b548a', '#5b8ec4', '#b4d6ee', '#e4eef5'],
    sun: { color: 0xfff1d6, k: 2.7, dir: [-.45, .75, .48] },
    hemi: { sky: 0xbcd4f2, ground: 0x8b8678, k: 1.85 },
    fog: { color: 0xc2d6e4, near: 95, far: 380 },
    groundColors: [0x586b44, 0x677952, 0x768560],
    hills: 'green'
  }
};
