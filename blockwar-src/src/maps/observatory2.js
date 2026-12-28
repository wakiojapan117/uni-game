// Original map 「雪の天文台 Ver.2」 (84 x 84 m — Precision-Audited Snowy Observatory Structure, Airtight Perimeter & Human-Height Terrain)
//   - y = 0.00 m : Semi-underground Bunker (compact 17.0 x 10.5 m, buried roof y=3.25 m) & Aligned East Tunnel + Wing-Walled Portal
//   - y = 0.60 m : Far NE Equipment Yard low basin
//   - y = 1.00 m : NE Equipment Yard & Crank Courtyard
//   - y = 1.20 m : Astronomical Dome (15.2 m dia, 2 NNE/SSW doors), SE Dome Plaza, & Bunker North Firing Apron
//   - y = 2.00 m : Central Plains (+0.80 m chest-high single blue-banded retaining wall to SE Plaza, +1.00 m to NE Yard, +2.00 m to Bunker!)
//   - y = 2.60 m : West Parking raised terrace (+1.60 m FULL HUMAN HEIGHT above NE Yard!)
//   - y = 2.80 m : North Annex (+1.80 m FULL HUMAN HEIGHT overlook to NE Yard, with compact side climb-up crates for flanking!)
//   - y = 3.65 m : NW Research Lodge (+1.05 m via 5-step loading dock from West Parking)
//   - y = 5.40 m : Dome 2F Exterior Catwalk (+4.20 m above Dome, +3.40 m above Central Plains — towering high ground!)
import { hash } from '../noise.js';

const BX = 42, BZ = 42;
const G_NE_LOW = .60;
const G_NE = 1.00;
const G_DOME = 1.20;
const G_MID = 2.00;
const G_WP = 2.60;
const HF_ANX = 2.80;
const HF = 3.65;
const U2 = G_DOME + 4.20; // 5.40 m: Towering Dome 2F Catwalk!
const T = .45, P = Math.PI;

const K = {
  navy: 0x3f5473, navy2: 0x2e4059, wall: 0xe6edf4, wall2: 0xc8d3df,
  conc: 0x8d97a4, conc2: 0x6f7a88, ceil: 0xaab4c0,
  snow: 0xeaf0f8, ice: 0xb6dcf0, ice2: 0x8ec2df,
  wood: 0x9c724a, wood2: 0x765334,
  org: 0xe8662a, org2: 0xb84a1c, teal: 0x1f8f96, teal2: 0x176c74,
  yel: 0xf2bc38, warm: 0xffd592, cyan: 0x64d8f0, glass: 0x23384d,
  rock: 0x667282, rock2: 0x525d6c, dk: 0x2a3340, met: 0x5b6673, met2: 0x7d8996,
  blueBand: 0x2c6eb5
};

// Exact uniform-scaled Dome (44 px * 0.34 = 15.0 m dia -> r=6.9, R=7.6)
const D = { x: 20.4, z: 0.5, r: 6.9, R: 7.6 };

// Exact white-wall outer perimeter polygon:
// - Compact Bunker shifted 3 m north (z = 19.5 .. 30.0, x = -18.0 .. -1.0)
// - Wide horizontal West Parking (x = -29.5 .. -19.0, z = -4.5 .. 5.2)
// - Tight Dome East edge (zero wedge dead-end pocket) & SE Stair hugged to East perimeter wall (x = 25.4)
// - Deep SE Dome Plaza south U-pocket (z = 28.0) & North NE jog
const OUTER_POLY = [
  [-13.0, -37.5], [-5.5, -37.5], [-5.5, -34.0], [9.5, -34.0], [9.5, -31.0], [16.5, -31.0],
  [16.5, -29.5], [30.5, -27.5], [35.0, -9.0], [27.0, -3.5], [27.0, 4.5], [25.6, 8.0],
  [25.6, 23.5], [16.5, 28.0], [12.0, 27.5], [12.0, 25.0], [2.0, 25.0], [2.0, 30.0],
  [-14.5, 30.0], [-14.5, 19.5], [-19.0, 5.2], [-29.5, 5.2], [-29.5, -4.5],
  [-34.5, -4.5], [-34.5, -29.0], [-13.0, -29.0]
];

function pointInPoly(x, z, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i][0], zi = poly[i][1], xj = poly[j][0], zj = poly[j][1];
    if (((zi > z) !== (zj > z)) && (x < (xj - xi) * (z - zi) / ((zj - zi) || 1e-9) + xi)) inside = !inside;
  }
  return inside;
}

function inPit(x, z) {
  if (x >= -14.5 && x <= 2.0 && z >= 19.5 && z <= 30.0) return true;   // Compact Semi-Underground Bunker (16.5 x 10.5 m, east-shifted!)
  if (x >= 2.0 && x <= 9.0 && z >= 19.5 && z <= 25.0) return true;     // Exact 7.0 m Short East Tunnel (flush z=19.5!)
  if (x >= -14.0 && x <= -9.5 && z >= 16.5 && z <= 19.5) return true;  // SW Bunker Stairwell
  if (x >= 9.0 && x <= 12.0 && z >= 19.5 && z <= 25.0) return true;    // Recessed Wing-Walled Portal Steps (exact z match!)
  return false;
}

function inPlayable(x, z) {
  if (inPit(x, z)) return true;
  if (Math.hypot(x - D.x, z - D.z) <= D.R + .25) return true;
  return pointInPoly(x, z, OUTER_POLY);
}

// =========================================================================
// CONTINUOUS, CLIFF-FREE HUMAN-HEIGHT TERRAIN: liftAt(x, z) -> [kind, height]
// ZERO unwalled vertical cliffs anywhere in the playable space!
// =========================================================================
const clamp01 = v => v < 0 ? 0 : v > 1 ? 1 : v;
const quantSlope = (y0, y1, t, n = 6) => y0 + (y1 - y0) * Math.round(clamp01(t) * n) / n;

function liftAt(X, Z) {
  const x = Math.floor(X * 2) / 2 + .25;
  const z = Math.floor(Z * 2) / 2 + .25;
  if (inPit(x, z)) return ['pit', 0];
  // Astronomical Dome sits cleanly on G_DOME (1.20 m)
  if (Math.hypot(x - D.x, z - D.z) <= D.R + .35) return ['dome', G_DOME];
  // NW Research Lodge, North Annex & L-shaped East Dark Warehouse Wing footprint (projects east to x = -4.5!)
  if (x >= -34.5 && x <= -5.5 && z >= -37.5 && z <= -4.5) return ['lodge', G_WP];
  if (x >= -22.3 && x <= -4.5 && z >= -24.0 && z <= -1.0) return ['lodge', G_WP];

  // West Parking raised concrete terrace (2.60 m) sloping smoothly on East (x=-11.5..-8.0) and South (z=5.2..8.7) to Central Plains (2.00 m)
  if (z >= -4.5 && z <= 8.7 && x <= -8.0) {
    if (x <= -11.5 && z <= 5.2) return ['wp', G_WP];
    const tx = clamp01((x - (-11.5)) / 3.5);
    const tz = clamp01((z - 5.2) / 3.5);
    return ['slope', quantSlope(G_WP, G_MID, Math.max(tx, tz), 4)];
  }
  // SW Bunker Alley: slope starts at z = 13.8 (EXACT flush with dividing wall x = -9.5, ZERO unwalled cliff!)
  if (x >= -19.5 && x <= -9.5 && z >= 13.8 && z <= 16.5) {
    return ['slope', quantSlope(G_MID, G_DOME, (z - 13.8) / 2.7, 4)];
  }
  // Shallow firing-window apron in front of Bunker North Wall (2.00 m -> 1.20 m across z = 14.0 .. 18.0)
  // Smooth lateral slope on East edge (x = 2.0 .. 5.5) so ZERO vertical cliff exists!
  if (x > -9.5 && x <= 5.5 && z >= 14.0 && z <= 19.5) {
    const tz = clamp01((z - 14.0) / 4.0);
    const tx = x <= 2.0 ? 1 : clamp01((5.5 - x) / 3.5);
    const t = Math.min(tz, tx);
    if (t >= 1) return ['se', G_DOME];
    return ['slope', quantSlope(G_MID, G_DOME, t, 6)];
  }
  // SE Dome Plaza (1.20 m) east of the Blue-Banded Retaining Wall (x >= 10.5, z >= 8.0)
  // Smooth slope from Central Plains (2.00 m) -> SE/Dome (1.20 m) ends cleanly at x = 10.5 (ZERO corner cliff at z = 8.0!)
  if (x >= 10.5 && z >= 8.0) return ['se', G_DOME];
  if (x >= 6.5 && z >= -1.5 && z < 8.0) {
    if (x >= 10.5) return ['se', G_DOME];
    return ['slope', quantSlope(G_MID, G_DOME, (x - 6.5) / 4.0, 6)];
  }
  // Crank Alley (strictly WEST of Teal container x < 2.85): smooth 11 m slope from Central Plains (2.00 m) -> NE Yard (1.00 m) across z = -1.0 .. -12.0!
  if (z <= -1.0 && x >= -4.5 && x < 2.85) {
    if (z > -12.0) return ['slope', quantSlope(G_MID, G_NE, (-1.0 - z) / 11.0, 8)];
    return ['ne', G_NE];
  }
  // Crank Courtyard & NE Equipment Yard (x >= 2.85, z <= -5.5): completely flat G_NE (1.00 m), dipping smoothly to Far NE basin (0.60 m) for x > 23.5!
  if (z <= -5.5 && x >= 2.85) {
    if (x >= 27.5) return ['ne_low', G_NE_LOW];
    if (x > 23.5) return ['slope', quantSlope(G_NE, G_NE_LOW, (x - 23.5) / 4.0, 4)];
    return ['ne', G_NE];
  }
  // Smooth transition strictly under/north of barrier (z = -5.5 .. -1.5, x >= 2.85) — ZERO unwalled groove at Teal container south edge!
  if (z <= -1.5 && z > -5.5 && x >= 2.85) {
    return ['slope', quantSlope(G_DOME, G_NE, (-1.5 - z) / 4.0, 2)];
  }
  return ['mid', G_MID];
}
const hAt = (x, z) => liftAt(x, z)[1];

function build(h) {
  const { b, C, lamp } = h;
  const nc = { nc: 1 }, inv = { inv: 1 }, seg = { seg: 2.4 };
  const cap = (x, y, z, w, l) => b(x, y, z, w, 34 - y, l, 0, inv);
  const nb = (x, y, z, w, hh, l, c, e = 0) => b(x, y, z, w, hh, l, c, e ? { nc: 1, e } : nc);
  const light = (x, y, z, w = 2.0, l = .35, p = 0) => {
    nb(x - w / 2, y, z - l / 2, w, .12, l, K.warm, 2);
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

  const wall = (ax, at, from, to, y, H, col, holes = [], trim = K.navy) => {
    const put = (a, e, lo, hi, c, o = seg, d0 = at, d = T) => {
      if (e - a <= .01 || hi - lo <= .01) return;
      ax ? b(d0, y + lo, a, d, hi - lo, e - a, c, o) : b(a, y + lo, d0, e - a, hi - lo, d, c, o);
    };
    let q = from;
    for (const [a, e, lo, hi] of holes) {
      put(q, a, 0, H, col);
      put(q, a, 0, .4, K.conc2, nc, at - .04, T + .08);
      put(a, e, 0, lo, col);
      if (lo >= .4) put(a, e, 0, .4, K.conc2, nc, at - .04, T + .08);
      put(a, e, hi, H, col);
      const isDoor = hi - lo > 2, fc = isDoor ? trim : K.dk;
      put(a - .16, a + .02, lo, hi + .16, fc, nc, at - .06, T + .12);
      put(e - .02, e + .16, lo, hi + .16, fc, nc, at - .06, T + .12);
      put(a, e, hi - .02, hi + .16, fc, nc, at - .06, T + .12);
      if (!isDoor) {
        put(a - .18, e + .18, lo - .1, lo + .02, K.wall, nc, at - .1, T + .2);
        put(a - .18, e + .18, lo + .02, lo + .07, K.snow, nc, at - .1, T + .2);
      }
      q = e;
    }
    put(q, to, 0, H, col);
    put(q, to, 0, .4, K.conc2, nc, at - .04, T + .08);
    put(from, to, H - .24, H, trim, nc, at - .06, T + .12);
  };

  // Terrain-grounded solid divider / retaining wall (sunk to y=0, single clean top stripe!)
  const divider = (x, z, w, l, H = 3.2, col = K.conc, stripe = K.navy, y = null, stripeH = .24) => {
    const gy = y === null ? hAt(x + w / 2, z + l / 2) : y;
    b(x, 0, z, w, gy + H, l, col, seg);
    nb(x - .04, gy, z - .04, w + .08, .35, l + .08, K.conc2);
    nb(x - .04, gy + H - stripeH - .06, z - .04, w + .08, stripeH, l + .08, stripe);
    nb(x - .05, gy + H, z - .05, w + .1, .16, l + .1, K.snow);
    cap(x, gy + H, z, w, l);
  };

  const roof = (x, z, w, l, y, trim = K.navy, eave = .24) => {
    b(x, y, z, w, .32, l, K.ceil, seg);
    nb(x - eave, y + .12, z - eave, w + 2 * eave, .22, l + 2 * eave, trim);
    nb(x - eave + .04, y + .34, z - eave + .04, w + 2 * eave - .08, .22, l + 2 * eave - .08, K.snow);
    cap(x, y + .32, z, w, l);
  };

  const steps = (x, z, w, l, dir, y0, y1, c = K.conc, n = 4) => {
    const ax = dir[0] === 'x', d = (ax ? w : l) / n, dy = y1 - y0;
    for (let i = 0; i < n; i++) {
      const t = y0 + dy * (i + 1) / n;
      const u = dir[1] === '+' ? i * d : (n - 1 - i) * d;
      ax ? b(x + u, 0, z, d, t, l, c, seg) : b(x, 0, z + u, w, t, d, c, seg);
      const e = dir[1] === '+' ? 0 : d - .07;
      ax ? nb(x + u + e - .01, t - .07, z, .08, .08, l, K.yel) : nb(x, t - .07, z + u + e - .01, w, .08, .08, K.yel);
    }
  };

  // Compact, ZERO-FLOATING-RAIL stair up to Dome 2F Catwalk (10 steps x 0.42 m = 4.20 m, 0.6 m tread, full posts + continuous vertical rail connectors!)
  const catStairZ = (x, z, w, dir, y0 = G_DOME, n = 10, d = .6) => {
    const stepH = (U2 - y0) / n;
    for (let i = 0; i < n; i++) {
      const top = y0 + stepH * (i + 1);
      const zz = dir > 0 ? z + i * d : z + (n - 1 - i) * d;
      b(x, 0, zz, w, top, d, i % 2 ? K.conc : K.met);
      nb(x, top - .05, dir > 0 ? zz - .01 : zz + d - .06, w, .055, .07, K.yel);
      for (const rx of [x, x + w - .09]) {
        nb(rx, top, zz + .04, .09, .95, .09, K.navy);
        nb(rx, top, zz + d - .13, .09, .95, .09, K.navy);
        nb(rx, top + .86, zz, .09, .1, d, K.org);
        nb(rx, top + .42, zz, .09, .08, d, K.met2);
        // Continuous vertical handrail riser connecting adjacent steps cleanly (no floating dashed look!)
        if (i < n - 1) nb(rx, top + .86, dir > 0 ? zz + d - .09 : zz, .09, stepH + .1, .09, K.org);
      }
    }
  };

  // Terrain-grounded container (always sits on solid foundation plinth down to y=0!)
  const box = (x, z, w, l, c1, c2, H = 2.7, y = null, noSnow = false) => {
    const gy = y === null ? hAt(x + w / 2, z + l / 2) : y;
    const minY = Math.min(hAt(x + .2, z + .2), hAt(x + w - .2, z + .2), hAt(x + .2, z + l - .2), hAt(x + w - .2, z + l - .2), gy);
    if (gy > minY + .02) b(x, 0, z, w, gy, l, K.conc2, seg);
    b(x, gy, z, w, noSnow ? H : H - .1, l, c1, seg);
    if (!noSnow) b(x - .05, gy + H - .1, z - .05, w + .1, .1, l + .1, K.snow);
    for (let k = .35; k < l - .35; k += .6) {
      nb(x - .05, gy + .15, z + k, .05, H - .4, .28, c2);
      nb(x + w, gy + .15, z + k, .05, H - .4, .28, c2);
    }
    for (let k = .35; k < w - .35; k += .6) {
      nb(x + k, gy + .15, z - .05, .28, H - .4, .05, c2);
      nb(x + k, gy + .15, z + l, .28, H - .4, .05, c2);
    }
    if (!noSnow) cap(x - .05, gy + H, z - .05, w + .1, l + .1);
  };

  const polarTank = (x, z, w = 7.2, l = 3.4) => {
    const y = hAt(x + w / 2, z + l / 2);
    b(x, 0, z, w, y + 1.15, l, K.dk);
    b(x + .3, y + 1.15, z + .2, w - .6, .95, l - .4, K.org);
    b(x + 1.8, y + 2.1, z + .6, 3.2, .95, l - 1.2, K.navy);
    nb(x + 5.0, y + 2.42, z + l / 2 - .22, 2.8, .3, .42, K.met);
    nb(x + 1.7, y + 3.05, z + .55, 3.4, .16, l - 1.1, K.snow);
    nb(x + .35, y + 2.1, z + .25, 1.4, .16, l - .5, K.snow);
    for (let i = 0; i < 7; i++) for (const v of [-.06, l - .48]) nb(x + .25 + i * (w - .6) / 7, y + .2, z + v, .66, .66, .54, K.met);
    nb(x + w - .02, y + .25, z + .05, .5, .9, l - .1, K.yel);
    for (const v of [.4, l - .8]) nb(x + w - .06, y + 1.45, z + v, .08, .28, .4, K.warm, 2);
    cap(x, y + 2.1, z, w, l);
  };

  const rover = (x, z, ax = 0, col = K.teal) => {
    const W = ax ? 2.3 : 4.2, L = ax ? 4.2 : 2.3;
    const y = hAt(x + W / 2, z + L / 2);
    b(x, 0, z, W, y + .78, L, K.dk);
    b(x + .08, y + .78, z + .08, W - .16, .66, L - .16, col);
    if (!ax) {
      b(x + .8, y + 1.44, z + .16, 1.9, .64, L - .32, col);
      nb(x + 1.0, y + 1.54, z + .12, 1.5, .45, L - .24, K.glass);
      nb(x + .75, y + 2.08, z + .12, 2.0, .14, L - .24, K.snow);
      nb(x + W - .04, y + .98, z + .22, .06, .22, .38, K.warm, 1.8);
      nb(x + W - .04, y + .98, z + L - .6, .06, .22, .38, K.warm, 1.8);
    } else {
      b(x + .16, y + 1.44, z + .8, W - .32, .64, 1.9, col);
      nb(x + .12, y + 1.54, z + 1.0, W - .24, .45, 1.5, K.glass);
      nb(x + .12, y + 2.08, z + .75, W - .24, .14, 2.0, K.snow);
      nb(x + .22, y + .98, z + L - .04, .38, .22, .06, K.warm, 1.8);
      nb(x + W - .6, y + .98, z + L - .04, .38, .22, .06, K.warm, 1.8);
    }
    cap(x, y + 1.44, z, W, L);
  };

  const cargo = (x, z, w, l, H, c, y = null) => {
    const gy = y === null ? hAt(x + w / 2, z + l / 2) : y;
    b(x, gy, z, w, H, l, c, seg);
    nb(x - .05, gy, z - .05, w + .1, .14, l + .1, K.wood2);
    nb(x - .04, gy + H - .14, z - .04, w + .08, .14, l + .08, K.dk);
    nb(x + .06, gy + H, z + .06, w - .12, .1, l - .12, K.snow);
  };

  const postLamp = (x, z) => {
    const y = hAt(x, z);
    b(x - .12, y, z - .12, .24, 4.0, .24, K.navy);
    nb(x - .28, y + 4.0, z - .28, .56, .2, .56, K.dk);
    nb(x - .2, y + 3.86, z - .2, .4, .16, .4, K.warm, 2.2);
    lamp(x, y + 3.6, z, 4.2);
  };

  // =========================================================================
  // 0. SCULPTED HUMAN-HEIGHT OUTDOOR TERRAIN (0.5 m raster)
  // AND 100% AIRTIGHT, ZERO-FLOATING-RAIL PERIMETER WALLS & FENCE POSTS!
  // =========================================================================
  const LX = 4 * BX, LZ = 4 * BZ;
  const PLAY2 = new Uint8Array(LX * LZ);
  for (let j = 0; j < LZ; j++) for (let i = 0; i < LX; i++) {
    if (inPlayable(-BX + (i + .5) / 2, -BZ + (j + .5) / 2)) PLAY2[j * LX + i] = 1;
  }
  const isPlay2 = (i, j) => i >= 0 && j >= 0 && i < LX && j < LZ && PLAY2[j * LX + i];

  // Playable sculpted terrain mesh
  rects(LX, LZ, (i, j) => {
    if (!isPlay2(i, j)) return null;
    const x = -BX + (i + .5) / 2, z = -BZ + (j + .5) / 2;
    const [k, y] = liftAt(x, z);
    return y > .01 ? k + y.toFixed(3) : null;
  }, (i, j, w, l) => {
    const x = -BX + i / 2, z = -BZ + j / 2, y = hAt(x + .25, z + .25);
    b(x, 0, z, w / 2, y, l / 2, K.conc2, { flat: 1, top: (px, pz) => floor(px, pz) });
  });

  // Outer snowfield outside playable area (sealed with cap!)
  rects(LX, LZ, (i, j) => isPlay2(i, j) ? null : 1, (i, j, w, l) => {
    const x = -BX + i / 2, z = -BZ + j / 2;
    b(x, 0, z, w / 2, G_DOME + .4, l / 2, K.snow, { flat: 1 });
    cap(x, G_DOME + .4, z, w / 2, l / 2);
  });

  // Exact building & East Tunnel footprints (ZERO 0.5 m south perimeter notch!)
  const isBuildingEdge = (x, z) => {
    if (x >= -34.5 && x <= -5.5 && z >= -37.5 && z <= -4.5) return true; // NW Research Lodge & Annex
    if (x >= -14.5 && x <= 2.0 && z >= 19.5 && z <= 30.0) return true;   // Semi-Underground Bunker
    if (x >= 2.0 && x <= 9.0 && z >= 19.5 && z <= 25.0) return true;     // Exact East Connecting Tunnel
    return false;
  };

  // Quantized local curb height per perimeter cell so West Parking curb rises cleanly above West Parking (4.4 m) while SE/NE stays 3.4 m!
  const edgeTier = (i, j) => {
    if (isPlay2(i, j)) return null;
    const x = -BX + (i + .5) / 2, z = -BZ + (j + .5) / 2;
    if (isBuildingEdge(x, z)) return null;
    let maxY = -1;
    for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) {
      if ((di || dj) && isPlay2(i + di, j + dj)) {
        const py = hAt(-BX + (i + di + .5) / 2, -BZ + (j + dj + .5) / 2);
        if (py > maxY) maxY = py;
      }
    }
    if (maxY < 0) return null;
    return maxY >= 2.2 ? 4.4 : 3.4;
  };

  rects(LX, LZ, edgeTier, (i, j, w, l, curbH) => {
    const x = -BX + i / 2, z = -BZ + j / 2, W = w / 2, L = l / 2;
    // Solid continuous concrete perimeter wall + snow cap
    b(x, 0, z, W, curbH, L, K.conc2, seg);
    nb(x - .02, curbH, z - .02, W + .04, .16, L + .04, K.snow);
    // Steel security fence rails (curbH .. curbH + 2.6 m) WITH GROUNDED POSTS ON EVERY SINGLE SEGMENT (ZERO FLOATING RAILS!)
    nb(x + .08, curbH + .85, z + .08, Math.max(.12, W - .16), .09, Math.max(.12, L - .16), K.met2);
    nb(x + .08, curbH + 1.70, z + .08, Math.max(.12, W - .16), .09, Math.max(.12, L - .16), K.met2);
    nb(x + .06, curbH + 2.50, z + .06, Math.max(.14, W - .12), .12, Math.max(.14, L - .12), K.navy);
    // Grounded vertical posts at BOTH ends and every 2.5 m along every single perimeter block!
    const nxP = Math.max(1, Math.round(W / 2.5));
    const nzP = Math.max(1, Math.round(L / 2.5));
    if (W >= L) {
      for (let k = 0; k <= nxP; k++) {
        const px = x + .08 + (Math.max(0, W - .34)) * (nxP ? k / nxP : 0);
        nb(px, curbH, z + L / 2 - .09, .18, 2.6, .18, K.navy);
      }
    } else {
      for (let k = 0; k <= nzP; k++) {
        const pz = z + .08 + (Math.max(0, L - .34)) * (nzP ? k / nzP : 0);
        nb(x + W / 2 - .09, curbH, pz, .18, 2.6, .18, K.navy);
      }
    }
    cap(x, curbH, z, W, L);
  });

  cap(-BX - 1, 0, -BZ - 1, 2 * BX + 2, 1);
  cap(-BX - 1, 0, BZ, 2 * BX + 2, 1);
  cap(-BX - 1, 0, -BZ, 1, 2 * BZ);
  cap(BX, 0, -BZ, 1, 2 * BZ);

  // =========================================================================
  // ZONE 1 (NW): ELEVATED RESEARCH LODGE (HF=3.65 m) + NORTH ANNEX (HF_ANX=2.80 m -> +1.80 m drop!)
  // =========================================================================
  {
    const x0 = -34.5, x1 = -13.0, z0 = -29.0, z1 = -4.5, H = 4.1;
    b(x0, 0, z0, x1 - x0, HF, z1 - z0, 0xb5a692, seg);
    b(-13.0, 0, -37.5, 7.5, HF_ANX, 13.5, 0xa89d90, seg);

    // South Loading Dock + 5 wide concrete steps down to West Parking (2.60 m) — matches dock spec!
    b(-29.5, 0, z1, 7.2, HF, 1.8, K.wood, seg);
    nb(-29.5, HF - .08, z1 + 1.72, 7.2, .08, .08, K.yel);
    steps(-29.0, z1 + 1.8, 6.2, 2.2, 'z-', G_WP, HF, K.conc, 5);

    // Slimmer, cleaner dock overhang matching dock spec
    nb(-29.5, HF + 3.05, z1, 7.2, .18, 2.0, K.conc2);
    nb(-29.4, HF + 3.23, z1, 7.0, .16, 1.9, K.snow);
    for (const px of [-29.2, -22.6]) b(px, HF, z1 + 1.3, .22, 3.05, .22, K.navy);
    light(-25.9, HF + 2.9, z1 + 1.0, 2.2, .3, 4.5);

    // Main Research Lodge perimeter walls (east door height 2.55 m -> zero poke-through into Annex roof!)
    wall(1, x0, z0, z1, HF, H, K.navy, [], K.wood);
    wall(0, z0, x0, x1, HF, H, K.navy, [], K.wood);
    wall(1, x1 - T, z0, z1, HF, H, K.navy, [[-28.2, -24.2, 0, 2.55]], K.wood);
    wall(0, z1 - T, x0, x1, HF, H, K.navy, [[-29.0, -22.8, 0, 2.9]], K.wood);

    // 2 internal concrete steps from Research Lodge (3.65 m) down into North Annex (2.80 m)
    steps(-13.0, -28.2, 1.8, 4.0, 'x-', HF_ANX, HF, K.conc, 2);

    // L-SHAPED East Dark Warehouse Block (projects east to x = -4.5, east of North Annex -5.5, narrowing Crank Alley to exact 6.7 m!)
    b(-13.0, 0, -24.0, 8.5, HF + H, 23.0, K.navy2, seg);
    roof(-13.0, -24.0, 8.5, 23.0, HF + H, K.navy, 0);
    b(-22.3, 0, -4.5, 9.3, HF + H, 3.5, K.navy2, seg);
    roof(-22.3, -4.5, 9.3, 3.5, HF + H, K.navy, 0);
    b(-5.5, 0, -27.6, 1.4, HF_ANX + 3.8, 3.6, K.navy2, seg);
    roof(-5.5, -27.6, 1.4, 3.6, HF_ANX + 3.8, K.navy, 0);

    // Research Lodge interior walls (thick 1.2 m north server/corridor partition + central north partition + 4 columns)
    b(-31.8, HF, -25.2, 15.8, H, 1.2, K.wall2, seg);
    wall(0, -20.0, -27.0, -20.0, HF, H, K.wall2, [], K.navy);
    for (const px of [-28.2, -20.0]) for (const pz of [-20.0, -12.8]) {
      b(px, HF, pz, 1.2, H, 1.2, K.conc, seg);
      nb(px - .04, HF, pz - .04, 1.28, .35, 1.28, K.navy);
      nb(px - .04, HF + 2.4, pz - .04, 1.28, .22, 1.28, K.org);
    }
    cargo(-25.4, -16.8, 3.6, 1.6, 1.2, K.wood, HF);
    b(-17.8, HF, -19.5, 2.2, 2.4, 1.4, K.dk, seg);
    nb(-17.6, HF + 1.2, -18.06, 1.8, .7, .06, K.cyan, 1.2);
    cargo(-17.2, -14.0, 2.0, 2.8, 1.25, K.teal, HF);
    cargo(-31.6, -17.0, 1.6, 3.4, 1.2, K.navy, HF);
    cargo(-31.6, -10.5, 1.6, 2.4, 1.2, K.wood, HF);
    cargo(-16.2, -7.8, 2.4, 1.5, 1.2, K.org2, HF);

    // Main Lodge Roof + 8 skylights + 2 radar dishes
    roof(x0, z0, x1 - x0, z1 - z0, HF + H, K.wood2, 0);
    for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) {
      nb(x0 + 2.4 + i * 4.8, HF + H + .58, z0 + 3.6 + j * 9.8, 2.8, .28, 2.6, K.dk);
      nb(x0 + 2.6 + i * 4.8, HF + H + .84, z0 + 3.8 + j * 9.8, 2.4, .06, 2.2, K.cyan, .9);
    }
    for (const dz of [-12.5, -7.0]) {
      nb(-9.8, HF + H + .6, dz, .6, 1.4, .6, K.met);
      nb(-10.8, HF + H + 2.0, dz - .8, 2.6, .4, 2.4, K.wall);
      nb(-10.6, HF + H + 2.4, dz - .6, 2.2, .2, 2.0, K.snow);
    }

    // North Annex walls (HF_ANX = 2.80 m): ONLY ONE East Door ([-33.2, -30.2]) -> +1.80 m loading dock overlook!
    // Includes a compact north-hugging side climb-up service stair (z=-33.8..-32.4, 5 steps x 0.36 m) so NE->NW flanking works smoothly while keeping the sheer drop!
    wall(1, -13.0, -37.5, -28.6, HF_ANX, 3.8, K.navy, [], K.wood);
    wall(0, -37.5, -13.0, -5.5, HF_ANX, 3.8, K.navy, [], K.wood);
    wall(1, -5.95, -37.5, -24.0, HF_ANX, 3.8, K.navy, [[-33.2, -30.2, 0, 2.8]], K.org);
    b(-5.5, 0, -33.4, .9, HF_ANX, 3.4, K.conc2, seg);
    nb(-4.68, HF_ANX - .1, -33.4, .1, .12, 3.4, K.yel);
    // Compact side service stair aligned flush with loading dock (z = -33.4 .. -32.0 -> ZERO 0.4 m wall overlap!)
    steps(-4.6, -33.4, 2.5, 1.4, 'x-', G_NE, HF_ANX, K.conc, 5);
    roof(-13.0, -37.5, 7.5, 13.5, HF_ANX + 3.8, K.wood2, 0);
    cargo(-11.2, -35.5, 2.2, 1.5, 1.15, K.wood, HF_ANX);

    for (const lx of [-30.0, -23.5, -17.0]) for (const lz of [-26.5, -19.0, -9.2]) light(lx, HF + H - .2, lz, 2.0, .35, 5.5);
    light(-9.2, HF_ANX + 3.6, -33.0, 2.0, .35, 5.5);
    light(-9.2, HF_ANX + 3.6, -26.5, 2.0, .35, 5.5);
  }

  // =========================================================================
  // ZONE 2 (N-CENTER & NE): NE EQUIPMENT YARD & CRANK ALLEY (1.00 m -> 0.60 m basin!)
  // =========================================================================
  {
    const sy = G_NE;
    // Raised satellite dish pad along east wall of dark warehouse wing (shifted flush to x = -4.5!)
    const pyPad = hAt(-3.6, -10.0) + .7;
    b(-4.5, 0, -13.5, 1.8, pyPad, 7.2, K.conc2, seg);
    nb(-4.5, pyPad, -13.5, 1.8, .1, 7.2, K.snow);
    for (const dz of [-12.2, -9.8, -7.4]) {
      nb(-3.9, pyPad, dz, .36, .75, .36, K.met);
      nb(-4.2, pyPad + .75, dz - .45, 1.0, .9, 1.1, K.wall);
      nb(-4.0, pyPad + 1.65, dz - .3, .6, .14, .8, K.snow);
    }
    b(-2.8, pyPad, -13.5, .15, 1.8, 7.2, 0, inv);
    for (let fz = -13.3; fz <= -6.5; fz += 1.7) nb(-2.8, pyPad, fz, .12, 1.8, .12, K.navy);
    nb(-2.8, pyPad + .9, -13.5, .08, .08, 7.2, K.met2);
    nb(-2.8, pyPad + 1.75, -13.5, .1, .1, 7.2, K.navy);

    // Thickened North Alley divider block (1.5 m thick matching minimap!)
    divider(-1.2, -30.8, 7.8, 1.5, 2.8, K.conc, K.org, G_NE);
    rover(-1.8, -26.0, 1, K.teal);
    // Yellow forklift + 2nd Humvee/rover resting cleanly on flat NE floor (z <= -13.5, zero slope burying!)
    b(-3.4, G_NE, -19.2, 1.5, 1.0, 2.2, K.yel);
    b(-3.3, G_NE + 1.0, -18.8, 1.3, 1.1, 1.4, K.dk);
    nb(-3.25, G_NE + 2.1, -18.8, 1.2, .12, 1.4, K.snow);
    cap(-3.4, G_NE + 1.0, -19.2, 1.5, 2.2);
    rover(-1.4, -16.8, 1, K.dk);

    // EXACT Crank Alley L-Wall (split cleanly at z=-12.0 to follow terrain height + SW horizontal wall stub!)
    divider(2.2, -17.2, .65, 5.2, 3.2, K.conc, K.navy, G_NE);
    divider(2.2, -12.0, .65, 7.0, 2.9, K.conc, K.navy, G_MID - .2);
    divider(2.85, -17.2, 8.8, .65, 3.2, K.conc, K.navy, G_NE);
    // Crank Alley SW horizontal wall stub (matching minimap white line!)
    divider(-.6, -5.65, 2.85, .65, 2.6, K.conc, K.navy, G_MID - .2);

    // Guard shack inside Crank Courtyard (100% flat G_NE = 1.00 m — ZERO cliff or burying!)
    b(6.2, 0, -13.8, 3.6, sy + 3.0, 4.4, K.navy, seg);
    nb(6.1, sy + 3.0, -13.9, 3.8, .2, 4.6, K.snow);
    nb(9.8, sy + 1.4, -12.4, .08, .75, 1.5, K.warm, 1.3);
    cap(6.2, sy + 3.0, -13.8, 3.6, 4.4);
    // Small generator prop east of Guard Shack (minimap black square!)
    cargo(12.2, -10.4, 2.0, 2.0, 1.4, K.met, G_NE);

    // NE Yard containers: 2-wide north container block (matching minimap & aerial!) + 1-story east containers
    box(8.8, -25.8, 6.8, 2.5, K.org, K.org2, 2.7);
    box(8.8, -23.1, 6.8, 2.5, K.teal, K.teal2, 2.7);
    box(17.8, -24.8, 2.8, 6.2, K.teal, K.teal2, 2.7);
    const hy = hAt(27.0, -22.8);
    b(24.8, 0, -24.8, 4.2, hy + 3.2, 4.2, K.navy, seg);
    nb(24.7, hy + 3.2, -24.9, 4.4, .22, 4.4, K.snow);
    nb(24.72, hy + 1.5, -20.58, 2.0, .85, .08, K.warm, 1.3);
    cap(24.8, hy + 3.2, -24.8, 4.2, 4.2);

    box(20.0, -16.8, 6.0, 2.8, K.org, K.org2, 2.7);
  }

  // =========================================================================
  // ZONE 4 (EAST & SE): TRUE-PROPORTION 2-DOOR DOME (15.2 m dia, y=1.20 m) + TOWERING 2F CATWALK (5.40 m!)
  // =========================================================================
  {
    // 1-story sealed Crank Alley <-> Central Plains/Dome Barrier (top ~4.7 m -> BELOW Catwalk 5.40 m so Catwalk overlooks Crank Alley!)
    box(2.85, -5.8, 4.75, 4.6, K.teal, K.teal2, 2.7, G_MID);
    divider(7.6, -4.2, 1.4, 3.0, 2.7, K.conc, K.navy, G_MID);
    // Dome-west orange container sitting cleanly on G_MID (top = 4.70 m -> clearly ABOVE Central Plains eye height 3.60 m, zero head-glitch!)
    box(9.0, -3.0, 3.9, 4.5, K.org, K.org2, 2.7, G_MID);
    for (const pz of [-2.2, .8]) nb(10.4, G_MID + 2.7, pz, .36, (U2 - .26) - (G_MID + 2.7), .36, K.navy);

    // Smooth 1-step ramp from NE Yard (1.00 m) up to Dome North entrance (1.20 m)
    steps(20.5, -8.2, 4.8, 1.2, 'z+', G_NE, G_DOME, K.conc, 1);

    const V = .5, M = 17, RAD = 180 / Math.PI;
    const DOORS = [[288, 320], [85, 117]]; // EXACT minimap 2-door angles (NNE & SSW)
    const inDoor = a => DOORS.some(([p, q]) => a > p && a < q);

    const ring = (y0, y1, r0, r1, checkDoor) => {
      rects(2 * M, 2 * M, (i, k) => {
        const x = (i - M + .5) * V, z = (k - M + .5) * V, d = Math.hypot(x, z);
        if (d < r0 || d > r1) return null;
        const a = (Math.atan2(z, x) * RAD + 360) % 360;
        if (checkDoor && inDoor(a)) return null;
        return 1;
      }, (i, k, w, l) => {
        b(D.x + (i - M) * V, y0, D.z + (k - M) * V, w * V, y1 - y0, l * V, K.wall, { flat: 1 });
      });
    };
    ring(G_DOME, G_DOME + 2.9, D.r, D.R, true);
    ring(G_DOME + 2.9, G_DOME + 4.4, D.r, D.R, false);

    for (const [p, q] of DOORS) {
      for (const deg of [p - 1, q + 1]) {
        const a = deg / RAD, px = D.x + Math.cos(a) * (D.R - .3), pz = D.z + Math.sin(a) * (D.R - .3);
        nb(px - .4, G_DOME, pz - .4, .8, 3.05, .8, K.navy);
      }
      for (let deg = p - 1; deg <= q + 1; deg += 2) {
        const a = deg / RAD, px = D.x + Math.cos(a) * (D.R - .3), pz = D.z + Math.sin(a) * (D.R - .3);
        nb(px - .44, G_DOME + 2.85, pz - .44, .88, .3, .88, K.navy);
        nb(px - .42, G_DOME + 3.15, pz - .42, .84, .12, .84, K.org);
      }
    }

    rects(2 * M, 2 * M, (i, k) => {
      const x = (i - M + .5) * V, z = (k - M + .5) * V;
      return Math.hypot(x, z) <= D.R + .2 ? 1 : null;
    }, (i, k, w, l) => cap(D.x + (i - M) * V, G_DOME + 4.4, D.z + (k - M) * V, w * V, l * V));

    // Geodesic Observatory Dome shell (sits cleanly above towering 5.40 m Catwalk!)
    const RH = 7.7;
    for (let j = 0; j < 16; j++) {
      const y = G_DOME + 4.3 + j * .46;
      const rr = Math.sqrt(Math.max(0, RH * RH - (j * .46 + .1) * (j * .46 + .1)));
      if (rr < .6) continue;
      const stepsN = Math.max(24, Math.round(rr * 6.8));
      for (let s = 0; s < stepsN; s++) {
        const a = s * 2 * P / stepsN, deg = a * RAD;
        if (j >= 3 && j <= 13 && deg > 218 && deg < 242) continue;
        const px = D.x + Math.cos(a) * rr, pz = D.z + Math.sin(a) * rr;
        const vRib = Math.abs(((deg + 22.5) % 45) - 22.5) < 3.6;
        const hRib = (j === 5 || j === 10);
        const col = (vRib || hRib) ? K.navy : (j > 11 ? K.snow : K.wall);
        nb(px - .52, y, pz - .52, 1.04, .54, 1.04, col);
      }
    }
    nb(D.x - 1.1, G_DOME + 11.6, D.z - 1.1, 2.2, .48, 2.2, K.snow);
    nb(D.x - .18, G_DOME + 12.08, D.z - .18, .36, 1.1, .36, K.met);
    nb(D.x - .26, G_DOME + 13.18, D.z - .26, .52, .42, .52, C.red, 3.5);

    // Central Observatory Telescope Pillar
    b(D.x - 1.5, G_DOME, D.z - 1.5, 3.0, 3.4, 3.0, K.conc, seg);
    cap(D.x - 1.5, G_DOME + 3.4, D.z - 1.5, 3.0, 3.4);
    nb(D.x - 1.65, G_DOME, D.z - 1.65, 3.3, .35, 3.3, K.dk);
    nb(D.x - 1.65, G_DOME + 2.95, D.z - 1.65, 3.3, .26, 3.3, K.org);
    for (const dx of [-1.56, 1.52]) nb(D.x + dx, G_DOME + 1.2, D.z - .8, .08, .95, 1.6, K.cyan, 1.4);
    for (const dz of [-1.56, 1.52]) nb(D.x - .8, G_DOME + 1.2, D.z + dz, 1.6, .95, .08, K.cyan, 1.4);
    for (let i = 0; i < 7; i++) {
      nb(D.x - .7 - i * .48, G_DOME + 3.4 + i * .64, D.z - .7 - i * .4, 1.4, .75, 1.4, i === 6 ? K.navy : i % 2 ? K.wall : K.wall2);
    }
    for (const [lx, lz] of [[-3.8, -3.8], [3.8, -3.8], [-3.8, 3.8], [3.8, 3.8]]) light(D.x + lx, G_DOME + 4.1, D.z + lz, 1.6, .35, 6);

    // TOWERING 2F Catwalk (r = 7.55 .. 10.1 m -> ZERO 0.20 m gap to Dome R=7.6!, y = U2 = 5.40 m, A0 = 66 .. A1 = 250 deg!)
    const CM = 22, A0 = 66, A1 = 250;
    const inCat = (x, z) => {
      const r = Math.hypot(x, z);
      if (r < 7.55 || r > 10.1) return false;
      const a = (Math.atan2(z, x) * RAD + 360) % 360;
      return a >= A0 && a <= A1;
    };
    rects(2 * CM, 2 * CM, (i, k) => {
      const x = (i - CM + .5) * V, z = (k - CM + .5) * V;
      return inCat(x, z) ? 1 : null;
    }, (i, k, w, l) => {
      b(D.x + (i - CM) * V, U2 - .26, D.z + (k - CM) * V, w * V, .26, l * V, K.met, { flat: 1 });
    });
    rects(2 * CM, 2 * CM, (i, k) => {
      const x = (i - CM + .5) * V, z = (k - CM + .5) * V, r = Math.hypot(x, z);
      const a = (Math.atan2(z, x) * RAD + 360) % 360;
      return r >= 9.8 && r <= 10.15 && a >= A0 && a <= A1 ? 1 : null;
    }, (i, k, w, l) => {
      b(D.x + (i - CM) * V, U2, D.z + (k - CM) * V, w * V, .35, l * V, 0, inv);
    });
    for (let deg = A0; deg <= A1; deg += 2) {
      const a = deg / RAD, px = D.x + Math.cos(a) * 9.95, pz = D.z + Math.sin(a) * 9.95;
      nb(px - .22, U2 + .84, pz - .22, .44, .12, .44, K.org);
      nb(px - .22, U2 + .42, pz - .22, .44, .08, .44, K.met2);
      nb(px - .22, U2, pz - .22, .44, .14, .44, K.navy);
      if ((deg - A0) % 10 === 0 || deg === A1) nb(px - .09, U2, pz - .09, .18, .92, .18, K.navy);
    }
    for (let rr = 8.0; rr <= 9.9; rr += .45) {
      const a = A1 / RAD, px = D.x + Math.cos(a) * rr, pz = D.z + Math.sin(a) * rr;
      nb(px - .2, U2 + .84, pz - .2, .4, .12, .4, K.org);
      nb(px - .2, U2 + .42, pz - .2, .4, .08, .4, K.met2);
      nb(px - .2, U2, pz - .2, .4, .14, .4, K.navy);
    }
    for (const deg of [112, 140, 175, 210]) {
      const a = deg / RAD, px = D.x + Math.cos(a) * 9.6, pz = D.z + Math.sin(a) * 9.6;
      const py = hAt(px, pz);
      b(px - .16, py, pz - .16, .32, U2 - py - .26, .32, K.navy);
    }

    // SE Perimeter-Hugged Catwalk Stair + guarded landing railings (10 steps x 0.42 m = 4.20 m, ZERO dead-end behind!)
    b(23.2, U2 - .26, 7.6, 2.2, .26, 2.2, K.met);
    for (const rx of [25.28]) {
      nb(rx, U2, 7.6, .12, .95, .12, K.navy);
      nb(rx, U2, 9.68, .12, .95, .12, K.navy);
      nb(rx, U2 + .86, 7.6, .12, .1, 2.2, K.org);
      nb(rx, U2 + .42, 7.6, .12, .08, 2.2, K.met2);
    }
    nb(23.2, U2 + .86, 7.6, 2.2, .1, .12, K.org);
    catStairZ(23.2, 9.8, 2.2, -1, G_DOME, 10, .6);

    // CHEST-HIGH SINGLE-BLUE-BAND Z-RETAINING WALL (portal spec + minimap north vertical leg with 4 m wide open lane!)
    divider(6.8, 4.2, .7, 3.8, 1.15, K.conc, K.blueBand, G_MID, .48);
    divider(6.8, 8.0, 4.4, .7, 1.15, K.conc, K.blueBand, G_MID, .48);
    divider(10.5, 8.0, .7, 11.7, 1.15, K.conc, K.blueBand, G_MID, .48);
  }

  // =========================================================================
  // ZONE 3 (CENTER & SW): PLAINS (2.00 m) + WEST PARKING (2.60 m) + COMPACT SEMI-UNDERGROUND BUNKER (0.00 m)
  // =========================================================================
  {
    polarTank(-8.5, 2.8, 7.2, 3.4);
    rover(-23.2, .6, 0, K.teal);   // Raised West Parking (2.60 m)
    rover(-16.2, -1.0, 1, K.org);  // Raised West Parking (2.60 m)
    rover(2.2, 8.8, 0, K.org);     // Central Plains (2.00 m — visible right over the single blue band from Catwalk!)
    rover(3.4, 13.6, 0, K.teal);   // Central Plains (2.00 m)
    cargo(-2.2, -1.0, 2.2, 1.5, 1.2, K.wood);

    // Compact SW Bunker Alley east dividing wall (exact 5.8 m minimap length, aligned with east-shifted Bunker x=-9.5!)
    divider(-9.5, 13.8, .65, 5.9, 2.6, K.conc, K.navy);
    steps(-14.0, 16.5, 4.5, 3.0, 'z-', 0, G_DOME, K.conc2, 4); // 4 steps x 0.30 m = 1.20 m!

    // COMPACT SEMI-UNDERGROUND BUNKER (16.5 x 10.5 m: x=-14.5..2.0, z=19.5..30.0, LOW BURIED ROOF H=3.25 m!)
    const x0 = -14.5, x1 = 2.0, z0 = 19.5, z1 = 30.0, H = 3.25;
    wall(0, z0, x0, x1, 0, H, K.conc, [[-14.0, -9.5, 0, 2.75], [-7.5, -4.5, 2.05, 2.9], [-2.2, .8, 2.05, 2.9]], K.navy);
    wall(0, z1 - T, x0, x1, 0, H, K.conc, [], K.navy);
    wall(1, x0, z0, z1, 0, H, K.conc, [], K.navy);
    wall(1, x1 - T, z0, z1, 0, H, K.conc, [[20.5, 24.0, 0, 2.75]], K.org);
    roof(x0, z0, x1 - x0, z1 - z0, H, K.conc2, 0);
    for (const vx of [-9.5, -2.5]) {
      nb(vx, H + .58, 24.0, 1.8, .55, 1.8, K.met);
      nb(vx - .1, H + 1.13, 23.9, 2.0, .14, 2.0, K.snow);
    }

    // Interior Bunker Firing Bench
    b(-8.0, 0, 20.0, 9.2, .85, 1.7, K.conc2, seg);
    steps(-8.0, 21.7, 9.2, 1.2, 'z-', 0, .85, K.conc, 2);

    // EXACT minimap Bunker interior partition walls: 3 western bays + central horizontal partition!
    wall(0, 23.2, -14.0, -9.5, 0, H, K.conc2, [], K.navy);
    wall(0, 26.8, -14.0, -9.5, 0, H, K.conc2, [], K.navy);
    wall(0, 25.4, -7.8, -.5, 0, H, K.conc2, [], K.navy);
    for (const cx of [-12.6, -6.8, -1.2]) {
      cargo(cx, 28.0, 2.4, 1.1, 1.2, K.navy, 0);
      nb(cx + .3, .8, 27.95, 1.8, .38, .06, K.cyan, 1.2);
    }
    for (const lx of [-11.0, -5.5, -.2]) light(lx, H - .18, 24.5, 2.0, .35, 6);

    // EXACT 7.0 m SHORT East Connecting Tunnel (x = 2.0 .. 9.0, z = 19.5 .. 25.0 — flush with Bunker, ZERO ceiling gap!)
    wall(0, 19.5, 2.0, 9.0, 0, H, K.conc, [], K.navy);
    wall(0, 24.55, 2.0, 9.0, 0, H, K.conc, [], K.navy);
    roof(2.0, 19.5, 7.2, 5.5, H, K.conc2, 0);
    light(5.5, H - .18, 22.2, 2.0, .35, 5.5);

    // RECESSED SEMI-UNDERGROUND BUNKER PORTAL + STEPPED CONCRETE WING-WALLS (with cap() on North Wing Wall -> ZERO jump-over!)
    b(8.5, 0, 19.5, .6, H + .35, .8, K.conc2, seg);
    b(8.5, 0, 24.2, .6, H + .35, .8, K.conc2, seg);
    nb(8.45, H - .08, 19.4, .75, .48, 5.7, K.navy);
    nb(8.4, H + .4, 19.3, .85, .18, 5.9, K.snow);
    nb(9.2, H + .02, 20.1, .08, .18, 4.3, K.yel);
    light(7.7, H - .22, 22.2, .3, 2.0, 4.5);

    for (const wz of [19.5, 24.55]) {
      b(9.0, 0, wz, 1.0, 2.5, .45, K.conc, seg);
      b(10.0, 0, wz, 1.0, 1.9, .45, K.conc, seg);
      b(11.0, 0, wz, 1.0, 1.45, .45, K.conc, seg);
    }
    cap(9.0, 2.5, 19.5, 1.5, .45); // Prevents jumping over North Wing Wall from Central Plains!
    steps(9.0, 19.95, 3.0, 4.6, 'x+', 0, G_DOME, K.conc2, 4);
  }

  for (const [lx, lz] of [[-25.0, 3.8], [-3.2, -28.0], [17.5, -27.0], [28.0, -10.5], [7.5, 14.5], [20.5, 22.5], [-15.2, 13.5]]) {
    postLamp(lx, lz);
  }
}

// Clear terrain readability & snow contrast (eliminates white-on-white washout!)
const floor = (x, z) => {
  const X = x + .5, Z = z + .5, q = hash(Math.floor(x), Math.floor(z), 7), chk = (Math.floor(x) + Math.floor(z)) & 1;
  const [kind] = liftAt(X, Z);
  if (kind === 'slope') return hash(Math.floor(X * 2), Math.floor(Z * 2), 6) < .5 ? 0xc0ae8d : 0xb3a07d;
  if (Math.hypot(X - D.x, Z - D.z) < D.r) return chk ? 0xd2dce6 : 0xe0e8f0;
  if (X > -34.5 && X < -13.0 && Z > -29.0 && Z < -4.5) return chk ? 0xc4b096 : 0xb8a388;
  if (X > -13.0 && X < -5.5 && Z > -37.5 && Z < -24.0) return chk ? 0xb5aba0 : 0xa99f94;
  if (X > -14.5 && X < 2.0 && Z > 19.5 && Z < 30.0) return chk ? 0x9aa3ad : 0xa4adb7;
  if (X > 2.0 && X < 9.0 && Z > 19.5 && Z < 25.0) return chk ? 0x949ea8 : 0x9fa8b2;
  if (kind === 'wp') return q > .6 ? 0x92a0b2 : 0x8493a6;
  if (kind === 'ne_low') return q > .7 ? 0xc4d4e6 : 0xd0deee;
  if (kind === 'se') return q > .7 ? 0xcbd8e6 : 0xd6e1ee;
  if (X > -6.5 && X < 12.0 && Z > -28.5 && Z < -6.5) return chk ? 0x94a2b2 : 0xa0adbd;
  return q > .82 ? 0xd4dfee : 0xe0e9f4;
};

const grid = (x, z, y, yaw, dx = 1.6, dz = 1.6) => [-.5, .5].flatMap(i => [-1.5, -.5, .5, 1.5].map(j => [x + i * dx, z + j * dz, y, yaw]));
const gridH = (x, z, y, yaw, dx = 1.6, dz = 1.6) => [-1.5, -.5, .5, 1.5].flatMap(i => [-.5, .5].map(j => [x + i * dx, z + j * dz, y, yaw]));
const camp = (n, x, z, y, yaw, dx = 1.6, dz = 1.6, horiz = false) => ({ n, x, z, y, points: (horiz ? gridH : grid)(x, z, y, yaw, dx, dz) });

export default {
  id: 'observatory2',
  name: '雪の天文台 Ver.2',
  sub: '厳密比率・完全密閉境界・人一人分の屋外地形高低差を再現した雪山観測基地',
  BX, BZ, build, view: [30, 48, 30], tile: 1,
  levels: [0, G_NE, G_DOME, G_MID, G_WP, HF, U2], main: 3, levelNames: ['半地下バンカー', '北東低地', 'ドーム・南東', '中央平原', '西駐車場高台', '研究棟', '2階デッキ'],
  camps: [
    camp('北西・研究棟内', -23.5, -8.5, HF, -P / 2, 1.6, 1.6, true),
    camp('北西・西駐車場', -26.4, 1.8, G_WP, -P / 2, 1.4, 1.1, false),
    camp('南東・ドーム南広場', 18.5, 20.5, G_DOME, 0, 1.5, 1.5, true),
    camp('北東・資材広場奥', 30.0, -17.0, G_NE_LOW, P / 2, 1.5, 1.6)
  ],
  start: [0, 3],
  sndStart: [0, 2],
  starts: [[0, 3], [1, 2]],
  flags: [
    { n: 'A', x: 22.8, z: -12.5, y: G_NE },
    { n: 'B', x: 0.5, z: 3.5, y: G_MID },
    { n: 'C', x: -17.5, z: 2.8, y: G_WP }
  ],
  sites: [
    { n: 'A', x: 17.5, z: -9.5, y: G_NE },
    { n: 'B', x: -6.5, z: 27.0, y: 0 }
  ],
  ground: () => 0,
  floor,
  under: (x, z) => !inPlayable(x, z) || !inPit(x, z),
  look: {
    trees: false,
    sky: ['#16264d', '#336799', '#a8d8ea', '#dceaf4'],
    sun: { color: 0xfff3e0, k: 2.8, dir: [-.45, .72, .52] },
    hemi: { sky: 0xb6cff5, ground: 0xc8d4ea, k: 1.9 },
    fog: { color: 0xb8d4e6, near: 85, far: 360 },
    snow: { color: 0xffffff, count: 420 },
    groundColors: [0x6e85a3, 0x7e95b2, 0x8ea4c0],
    hills: 'snow'
  }
};
