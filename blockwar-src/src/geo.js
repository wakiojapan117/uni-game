import { boxes, ground, BX, BZ, hash, MAP } from './map.js';
const lin = v => Math.pow(v / 255, 2.2), rgb = c => [lin(c >> 16 & 255), lin(c >> 8 & 255), lin(c & 255)];
export function buildWorld() { // same vertex order when baking and when playing
  const Q = [], P = [], N = [], K = [], I = [], E = { P: [], N: [], K: [], I: [] };
  function quad(o, u, v, n, c, nu, nv, e) {
    const T = e ? E : { P, N, K, I }, k = rgb(c), f = e || 1, s = T.P.length / 3; if (!e) Q.push(s, nu, nv);
    for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { for (let a = 0; a < 3; a++) { T.P.push(o[a] + u[a] * i / nu + v[a] * j / nv); T.N.push(n[a]); T.K.push(k[a] * f) } }
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = s + j * (nu + 1) + i, d = a + nu + 1; T.I.push(a, a + 1, d + 1, a, d + 1, d) }
  }
  for (const k of boxes) {
    if (k.inv || k.hid) continue; const w = k.x1 - k.x0, h = k.y1 - k.y0, l = k.z1 - k.z0, n = q => k.nc || k.e || k.flat ? 1 : Math.max(1, Math.ceil(q / (k.seg || .75)));
    const { x0, y0, z0, x1, y1, z1, c, e } = k, a = n(w), b = n(h), d = n(l);
    quad([x1, y0, z1], [0, 0, -l], [0, h, 0], [1, 0, 0], c, d, b, e); quad([x0, y0, z0], [0, 0, l], [0, h, 0], [-1, 0, 0], c, d, b, e);
    if (k.top) for (let u = x0; u < x1 - .01; u += .5) for (let v = z0; v < z1 - .01; v += .5) { const p = Math.min(.5, x1 - u), q = Math.min(.5, z1 - v); quad([u, y1, v + q], [p, 0, 0], [0, 0, -q], [0, 1, 0], k.top(u + p / 2, v + q / 2) || c, 1, 1, 0) } else quad([x0, y1, z1], [w, 0, 0], [0, 0, -l], [0, 1, 0], c, a, d, e); if (y0 > .01 && !k.nb) quad([x0, y0, z0], [w, 0, 0], [0, 0, l], [0, -1, 0], c, a, d, e);
    quad([x0, y0, z1], [w, 0, 0], [0, h, 0], [0, 0, 1], c, a, b, e); quad([x1, y0, z0], [-w, 0, 0], [0, h, 0], [0, 0, -1], c, a, b, e);
  }
  const s = MAP.tile || .5, GC = MAP.look?.groundColors || [0xeef3fa], G = GC[0], tone = (x, z) => MAP.floor?.(x, z) || (GC.length > 1 ? GC[hash(x * 2, z * 2, 6) * GC.length | 0] : G);
  for (let x = -BX; x < BX; x += s) for (let z = -BZ; z < BZ; z += s) {
    if (MAP.under?.(x + s / 2, z + s / 2)) continue;
    const g = (a, c) => ground(a + s / 2, c + s / 2), y = g(x, z), c = tone(x, z); quad([x, y, z + s], [s, 0, 0], [0, 0, -s], [0, 1, 0], c, 1, 1, 0);
    let q; if ((q = g(x + s, z)) < y) quad([x + s, q, z + s], [0, 0, -s], [0, y - q, 0], [1, 0, 0], G, 1, 1, 0); if ((q = g(x - s, z)) < y) quad([x, q, z], [0, 0, s], [0, y - q, 0], [-1, 0, 0], G, 1, 1, 0);
    if ((q = g(x, z + s)) < y) quad([x, q, z + s], [s, 0, 0], [0, y - q, 0], [0, 0, 1], G, 1, 1, 0); if ((q = g(x, z - s)) < y) quad([x + s, q, z], [-s, 0, 0], [0, y - q, 0], [0, 0, -1], G, 1, 1, 0);
  }
  return { P, N, K, I, E, Q }; // Q: first corner, columns, rows of every face (bakelight.mjs)
}
