import { stair, way, rect, poly, L1 } from './lab_lib.mjs';
// second round: both rooms high, only the middle low. z- half is written, z+ mirrors it. x-: back way (ground), x+: bent high lane
const FL = { n: 's', s: 'n', e: 'e', w: 'w' }, WAT = 0x3aa7c9, STONE = 0xb9b2a4, WOOD = 0x8b6f56, WALL = 0xdfe5ec, HUT = 0xb86b4b;
export function basin(o) { const open = [], block = [], plate = [], ledge = [], R = (n, a, b, c, d, y = 0) => { open.push([n, rect(a, b, c, d), y]); open.push([n, rect(a, -d, c, -b), y]) }, S = (a, b, c, d, dir, y0, y1) => { open.push(['s', ...stair(a, b, c, d, dir, y0, y1)]); open.push(['s', ...stair(a, -d, c, -b, FL[dir], y0, y1)]) }, B = (a, b, c, d, h, k) => { block.push([a, b, c, d, h, k]); block.push([a, -d, c, -b, h, k]) }, two = p => [...p, ...p.slice(0, -1).reverse().map(([x, z, y]) => [x, -z, y])], k = { open, block, plate, R, S, B, two }, sx = o.shift || 0;
  R('start', -33, -66, 33, -44); // no screens here
  open.push(['back', ...way(5.4, two(o.back || [[-30, -45, 0], [-30, -30, 0], [-23, -13, 0], [-23, 0, 0]]))]);
  // the room: high. One slope in from the start, one or two flights down to the middle, nothing else
  R('room', -12 + sx, -41, 12 + sx, -22.5, L1); S(-9.5 + sx, -50, -4 + sx, -41, 's', 0, L1);
  const X = o.exits || [[-5.6, -2.6], [2.6, 5.6]]; open.push(['mid', o.plaza || rect(-18, -21.5, 18, 21.5), 0]); for (const [a, b] of X) { R('exit', a, -23, b, -21, L1); S(a, -21, b, -15, 'n', 0, L1); B(a - 2, -27.6, b + 2, -27.1, 2.8, WALL) } // a wall behind every way out: nobody sees through the room
  B(-1 + sx, -37, 1.4 + sx, -28, 2.4, WALL); B(6.4 + sx, -33, 10 + sx, -31.8, 1.1, WOOD);
  // the monument, more than twice as large as before, higher than a man on the upper floor
  o.mon ? o.mon(k) : (() => { const f = (r, h, c) => block.push([-r, -r * .45, r, r * .45, h, c], [-r * .45, -r, r * .45, -r * .45, h, c], [-r * .45, r * .45, r * .45, r, h, c]); block.push([-5.7, -5.7, 5.7, 5.7, 1.0, WAT]); f(8, 1.05, STONE); f(5.6, 4.9, STONE) })();
  for (const x of [-14.4, 12]) B(x, -11.6, x + 2.4, -10.2, 1.1, WOOD);
  // the high lane on the right
  S(21, -44, 33, -34, 's', 0, L1); open.push(['top', rect(21, -34.2, 33, -26), L1], ['top', rect(21, 26, 33, 34.2), L1]); (o.lane || bent)(k);
  // one way from the high lane to the middle: down the stairs of the look-out, with a window on each side of them
  if (!o.noHut) { open.push(['hut', rect(17.8, -6, 28.2, 6), L1], ['s', ...stair(12.6, -1.6, 18.2, 1.6, 'e', 0, L1)]); block.push([17.8, -6, 18.2, -5, 3, WALL], [17.8, 5, 18.2, 6, 3, WALL], [17.8, -5, 18.2, -4.1, 3, WALL], [17.8, 4.1, 18.2, 5, 3, WALL], [17.8, -4.1, 18.2, -2.2, 1.05, WALL], [17.8, 2.2, 18.2, 4.1, 1.05, WALL], [17.8, -2.2, 18.2, -1.6, 3, WALL], [17.8, 1.6, 18.2, 2.2, 3, WALL]) }
  B(-27.4, -21.6, -22, -21, 3, HUT); B(-33, -33.6, -29.1, -33, 3, HUT); // the back way: two walls to walk round instead of many bends
  open.push(['gate', rect(-21, -2, -17.6, 2), 0]); o.more?.(k); // one way between the back way and the middle, open in both directions
  return { name: o.name, BX: 42, BZ: 68, high: 8, levels: [0, L1], open, plate, tunnel: [], block, flags: [{ n: 'A', x: 8.6 + sx, z: -37 }, { n: 'B', x: -11.4, z: 0 }, { n: 'C', x: 8.6 + sx, z: 37 }], sites: [{ n: 'A', x: 8.6 + sx, z: 37 }, { n: 'C', x: o.sx ?? 35, z: o.sz ?? 14 }], camps: [[-14, -57], [14, -57], [-14, 57], [14, 57]], pairs: [[0, 3], [1, 2]], labels: [[-24, -62, '自分の出発'], [-24, 62, '敵の出発'], [0 + sx, -25.6, '手前の部屋（高い）'], [0 + sx, 25.6, '奥の部屋（高い）'], [-29, 20, '裏道'], ...(o.labels || [])] } }
const chic = k => { k.B(30.8, -9.6, 35.4, -9.1, 3, HUT); k.block.push([34.4, -.3, 39.2, .3, 3, HUT]) };
const bent = k => { k.open.push(['top', ...way(8, k.two([[27, -30, L1], [27, -26, L1], [35, -14, L1], [35, 0, L1]]))], ['door', rect(27.8, -1.8, 31.4, 1.8), L1]); chic(k) };
const lab = [[23, 3.6, '見下ろす小屋'], [34, 20, 'くの字の道'], [0, 0, '大きな噴水']];
export const T1 = basin({ name: '直線6　高い部屋と大噴水', labels: lab });
export const T2 = basin({ name: '直線7　すき間のある噴水', labels: [[23, 3.6, '見下ろす小屋'], [34, 20, 'くの字の道'], [0, 9.8, 'すき間から一部だけ見える']], exits: [[-2, 2]], mon: ({ block }) => { block.push([-5.7, -5.7, 5.7, 5.7, .7, WAT], [-8, -3.6, -5.7, 3.6, 1.05, STONE], [5.7, -3.6, 8, 3.6, 1.05, STONE], [-3.6, -8, 3.6, -5.7, 1.05, STONE], [-3.6, 5.7, 3.6, 8, 1.05, STONE], [-5.6, -4.4, -1.1, -.7, 4.9, STONE], [1.1, .7, 5.6, 4.4, 4.9, STONE], [.2, -5.6, 5.6, -2, 4.9, STONE], [-5.6, 2, -.2, 5.6, 4.9, STONE]) } });
export const T3 = basin({ name: '直線8　右は壁で折れる', labels: [[23, 3.6, '見下ろす小屋'], [30, 20, '壁で折れる道'], [0, 0, '大きな噴水']], sx: 30, sz: 14, lane: k => { k.open.push(['top', rect(24, -30, 36, 30), L1]); k.B(24, -24.4, 31.6, -23.8, 3, HUT); k.B(28.6, -15.6, 36, -15, 3, HUT); k.B(24, -7, 31.4, -6.4, 3, HUT); k.block.push([32.6, -.3, 36, .3, 3, HUT]) } });
export const T4 = basin({ name: '直線9　真ん中をずらす', labels: [[23, 3.6, '見下ろす小屋'], [34, 20, 'くの字の道'], [0, 0, '大きな噴水'], [12.6, -17.4, 'たまり場'], [12.6, 17.4, 'たまり場']], shift: -6, exits: [[-14, -11], [-4.6, -1.6]], plaza: poly([-18, -21.5], [6, -21.5], [6, -26], [18, -26], [18, 26], [6, 26], [6, 21.5], [-18, 21.5]), more: k => { k.B(7, -21, 11.4, -19.6, 2.4, HUT) } });
export const T5 = basin({ name: '直線10　上の道をつなぐ', labels: [[23, 3.6, '見下ろす小屋'], [34, 20, 'くの字の道'], [0, 0, '大きな噴水'], [16.6, -29.6, '渡り廊下'], [16.6, 29.6, '渡り廊下']], exits: [[-5.6, -2.6]], back: [[-30, -45, 0], [-30, -32, 0], [-26.4, -24, 1.4], [-23, -13, 0], [-23, 0, 0]], more: k => { k.R('bridge', 11.5, -33.4, 21.5, -30.4, L1); k.B(15.4, -33.4, 15.9, -31.6, 3, WALL) } });
