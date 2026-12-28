// climbing through a window: press jump while walking at an opening with a sill. The shared walls decide, so every map gets it.
import { touching } from './map.js';
export const LOW = 1.2; // height of a body folded over the sill (the openings are 1.3 m high)
const solid = (x, y, z, h) => touching(x, y, z, h);
// p: feet; (a, b): unit direction of walking. Returns the way over the sill or null: { x, z, y: start, top, ex, ez: where he comes off, d: metres }
export function sill(p, a, b, floor = p.y) {
  if (Math.abs(a) > Math.abs(b)) { a = Math.sign(a); b = 0 } else { b = Math.sign(b); a = 0 } // walls stand square to the axes; go straight through
  let hit = 0; for (let d = .05; d <= .75; d += .05) if (solid(p.x + a * d, floor + .47, p.z + b * d, .3)) { hit = d; break } if (!hit) return null;
  const at = d => [p.x + a * d, p.z + b * d], [x, z] = at(hit + .05); let top = floor + .47, k; for (let i = 0; i < 12 && (k = solid(x, top, z, .05)); i++) top = k.y1 + .003; const h = top - floor; if (k || h < .5 || h > 1.5) return null;
  if (solid(x, top, z, LOW) || !solid(x, top, z, 2.3)) return null; // no room, or nothing above it: not a window
  if (solid(p.x, p.y + .003, p.z, 1.3) || p.y > top + .3 || solid(p.x, top, p.z, LOW)) return null; // room to rise on this side
  for (let d = hit; d <= hit + 1.5; d += .05) { const [u, w] = at(d); if (solid(u, top, w, LOW)) return null; if (d > hit + .3 && !solid(u, top - .45, w, .44)) return { x: p.x, z: p.z, y: p.y, top, ex: u, ez: w, d } }
  return null }
