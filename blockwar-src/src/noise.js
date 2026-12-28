// value noise shared by the maps and the scenery
const h2 = (x, z, s = 0) => { let h = Math.imul(x, 374761393) + Math.imul(z, 668265263) + Math.imul(s, 1274126177) | 0; h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) & 0xffff) / 65535 };
export const hash = h2;
export function vn(x, z, s = 0) { const a = Math.floor(x), c = Math.floor(z); let u = x - a, v = z - c; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v); return (h2(a, c, s) * (1 - u) + h2(a + 1, c, s) * u) * (1 - v) + (h2(a, c + 1, s) * (1 - u) + h2(a + 1, c + 1, s) * u) * v }
export const fbm = (x, z, s = 0) => vn(x, z, s) * .55 + vn(x * 2.1, z * 2.1, s + 1) * .3 + vn(x * 4.3, z * 4.3, s + 2) * .15;
