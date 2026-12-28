// Walk graph for maps with several floors above each other (map field `levels`). Pure data: no rendering, no match rules.
// One node = one height a player can stand on in one 0.5 m cell. Links: steps of less than .46 (both ways) and drops of up to 3.4 m (one way).
import { MAP, solids, spawns, BX, BZ, R, rayMap, hash } from './map.js';
export const STEP = .46, DROP = 3.4, HEAD = 1.9; export let N = 0, nx, nz, ny; let gw = 0, gh = 0, first, reg, ls, lt, lc, D, from, seen, tick = 0, hk, hv, hn = 0;
const cellOf = (x, z) => Math.min(gh - 1, Math.max(0, (z + BZ) * 2 | 0)) * gw + Math.min(gw - 1, Math.max(0, (x + BX) * 2 | 0));
export function buildNav() {
  gw = BX * 4; gh = BZ * 4; const r = R + .08, B = Array.from({ length: gw * gh }, () => []), H = [], C = gw * gh;
  for (const k of solids) { const i0 = Math.max(0, Math.ceil((k.x0 - r + BX) * 2 - .5)), i1 = Math.min(gw - 1, Math.floor((k.x1 + r + BX) * 2 - .5)), j0 = Math.max(0, Math.ceil((k.z0 - r + BZ) * 2 - .5)), j1 = Math.min(gh - 1, Math.floor((k.z1 + r + BZ) * 2 - .5)); for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) B[j * gw + i].push(k) }
  const free = (a, lo, hi) => { for (const k of a) if (k.y0 < hi && k.y1 > lo + .004) return false; return true };
  for (let c = 0; c < C; c++) { const a = B[c], h = []; for (const y of [0, ...a.filter(k => !k.inv).map(k => k.y1)].sort((p, q) => q - p)) if (!h.some(q => q - y < .02) && free(a, y, y + HEAD)) h.push(y); H.push(h.reverse()) }
  // raw nodes and links
  let F = new Int32Array(C + 1); for (let c = 0; c < C; c++) F[c + 1] = F[c] + H[c].length; const n0 = F[C], Y = new Float32Array(n0), cl = new Int32Array(n0); for (let c = 0; c < C; c++) H[c].forEach((h, i) => { Y[F[c] + i] = h; cl[F[c] + i] = c });
  const L = Array.from({ length: n0 }, () => []), flat = (n, c) => { let b = -1; for (let m = F[c]; m < F[c + 1]; m++) if (Math.abs(Y[m] - Y[n]) < STEP && (b < 0 || Math.abs(Y[m] - Y[n]) < Math.abs(Y[b] - Y[n]))) b = m; return b };
  for (let n = 0; n < n0; n++) {
    const c = cl[n], i = c % gw, j = c / gw | 0, S = {}; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const u = i + a, v = j + b; if (u < 0 || v < 0 || u >= gw || v >= gh) continue; const e = v * gw + u, m = flat(n, e); if (m >= 0) { S[a + ',' + b] = m; L[n].push([m, 1 + Math.abs(Y[m] - Y[n]) * .6]); continue } let g = -1; for (let q = F[e]; q < F[e + 1]; q++) if (Y[q] < Y[n]) g = q; if (g >= 0 && Y[n] - Y[g] <= DROP && free(B[e], Y[g], Y[n] + HEAD)) L[n].push([g, 1.5 + (Y[n] - Y[g]) * .7]) }
    for (const a of [-1, 1]) for (const b of [-1, 1]) { const p = S[a + ',0'], q = S['0,' + b]; if (p === undefined || q === undefined) continue; const e = (j + b) * gw + i + a, m = flat(p, e); if (m >= 0 && m === flat(q, e)) L[n].push([m, 1.4 + Math.abs(Y[m] - Y[n]) * .6]) }
  }
  // keep what can be reached from the spawns and leads back to them
  const seeds = []; for (const l of [...spawns, ...(MAP.camps || []).map(c => c.points)]) for (const [x, z, y = 0] of l) { const c = cellOf(x, z); let b = -1; for (let m = F[c]; m < F[c + 1]; m++) if (Math.abs(Y[m] - y) < 1 && (b < 0 || Math.abs(Y[m] - y) < Math.abs(Y[b] - y))) b = m; if (b >= 0) seeds.push(b) }
  const flood = (l, G) => { const s = new Uint8Array(n0), q = [...l]; for (const n of q) s[n] = 1; while (q.length) for (const e of G[q.pop()]) if (!s[e]) { s[e] = 1; q.push(e) } return s }, back = Array.from({ length: n0 }, () => []); L.forEach((l, n) => { for (const [m] of l) back[m].push(n) }); const a = flood(seeds, L.map(l => l.map(e => e[0]))), b = flood(seeds, back), id = new Int32Array(n0).fill(-1); N = 0; for (let n = 0; n < n0; n++) if (a[n] && b[n]) id[n] = N++;
  nx = new Float32Array(N); nz = new Float32Array(N); ny = new Float32Array(N); reg = new Uint8Array(N); first = new Int32Array(C + 1); ls = new Int32Array(N + 1); const T = [], K = [];
  for (let c = 0; c < C; c++) { first[c + 1] = first[c]; for (let m = F[c]; m < F[c + 1]; m++) { const n = id[m]; if (n < 0) continue; first[c + 1]++; nx[n] = -BX + (c % gw + .5) / 2; nz[n] = -BZ + ((c / gw | 0) + .5) / 2; ny[n] = Y[m]; reg[n] = hash(Math.floor(nx[n] / 6), Math.floor(nz[n] / 6), Math.round(Y[m] / 2.4) + 20) * 64 | 0; for (const [e, w] of L[m]) if (id[e] >= 0) { T.push(id[e]); K.push(w) } ls[n + 1] = T.length } }
  lt = Int32Array.from(T); lc = Float32Array.from(K); D = new Float32Array(N); from = new Int32Array(N); seen = new Uint32Array(N); hk = new Float32Array(N * 10 + 10); hv = new Int32Array(N * 10 + 10); tick = 0; posts = null
}
export const cellNodes = (x, z) => { const c = cellOf(x, z), o = []; for (let n = first[c]; n < first[c + 1]; n++) o.push(n); return o };
// node a body at x, z, y stands on (or would fall to); looks in the cells around when this one has none
export function nodeAt(x, z, y = 0) {
  let b = -1, bs = 1e9; const i = Math.min(gw - 1, Math.max(0, (x + BX) * 2 | 0)), j = Math.min(gh - 1, Math.max(0, (z + BZ) * 2 | 0));
  for (let r = 0; r < 14; r++) { if (b >= 0 && r > bs) break; for (let v = Math.max(0, j - r); v <= Math.min(gh - 1, j + r); v++) for (let u = Math.max(0, i - r); u <= Math.min(gw - 1, i + r); u++) { if (Math.max(Math.abs(u - i), Math.abs(v - j)) !== r) continue; const c = v * gw + u; for (let n = first[c]; n < first[c + 1]; n++) { const d = y - ny[n], s = r + (d > -.6 ? d * .8 : 3 - d * 3); if (s < bs) { bs = s; b = n } } } } return b
}
export function link(n, x, z, drop) { const c = cellOf(x, z); if (n >= first[c] && n < first[c + 1]) return n; let b = -1; for (let k = ls[n]; k < ls[n + 1]; k++) { const m = lt[k]; if (m >= first[c] && m < first[c + 1] && (drop || ny[n] - ny[m] < STEP) && (b < 0 || ny[m] > ny[b])) b = m } return b } // node reached by walking from n into the cell of x, z; -1: blocked
// A*; `mood` (64 numbers >= 0) makes parts of the map dearer for this one trip, so that bots do not all take the same way
export function route(s, g, mood) {
  if (s < 0 || g < 0) return []; tick++; const gx = nx[g], gz = nz[g], h = n => { const a = Math.abs(nx[n] - gx) * 2, b = Math.abs(nz[n] - gz) * 2; return a + b - .6 * Math.min(a, b) }; hn = 0; D[s] = 0; seen[s] = tick; from[s] = -1; push(h(s), s);
  while (hn) { const f = hk[0], n = hv[0]; pop(); if (n === g) break; if (f > D[n] + h(n) + .01) continue; for (let k = ls[n]; k < ls[n + 1]; k++) { const m = lt[k], d = D[n] + lc[k] * (mood ? 1 + mood[reg[m]] : 1); if (seen[m] !== tick || d < D[m] - .001) { seen[m] = tick; D[m] = d; from[m] = n; push(d + h(m), m) } } }
  if (seen[g] !== tick) return []; const o = []; for (let n = g; n !== s; n = from[n]) o.push([nx[n], nz[n], ny[n], n]); return o.reverse()
}
function push(k, v) { if (hn >= hk.length) return; let i = hn++; while (i) { const p = i - 1 >> 1; if (hk[p] <= k) break; hk[i] = hk[p]; hv[i] = hv[p]; i = p } hk[i] = k; hv[i] = v }
function pop() { const k = hk[--hn], v = hv[hn]; let i = 0; for (; ;) { let c = 2 * i + 1; if (c >= hn) break; if (c + 1 < hn && hk[c + 1] < hk[c]) c++; if (hk[c] >= k) break; hk[i] = hk[c]; hv[i] = hv[c]; i = c } hk[i] = k; hv[i] = v }
export const eyeSees = (a, b) => { const x = nx[b] - nx[a], y = ny[b] - ny[a] - .4, z = nz[b] - nz[a], l = Math.hypot(x, y, z) || 1; return rayMap({ x: nx[a], y: ny[a] + 1.6, z: nz[a] }, { x: x / l, y: y / l, z: z / l }, l) >= l - .05 };
// places from which a flag or bomb site can be held from another floor: found once per map (or given by the map as posts: [[x, z, y], ...])
let posts = null; export function postsOf(g) {
  if (!posts) { posts = new Map(); const base = Math.min(...MAP.levels), up = []; if (MAP.posts) for (const [x, z, y] of MAP.posts) up.push(nodeAt(x, z, y)); else for (let n = 0; n < N; n++) if (ny[n] > base + 1.5 && hash(n, 3, 7) < .12 && lt.length) up.push(n); posts.all = up }
  const k = g.x + ',' + g.z; let l = posts.get(k); if (!l) { const t = nodeAt(g.x, g.z, g.y); l = posts.all.filter(n => { const d = Math.hypot(nx[n] - g.x, nz[n] - g.z); return d > 4 && d < 24 && Math.abs(ny[n] - ny[t]) > 1.5 && eyeSees(n, t) }); posts.set(k, l) } return l
}
