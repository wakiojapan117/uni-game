// Authoritative match logic. Knows nothing about rendering or about how messages travel, so it can move to a separate server later.
import { solids, spawns, flags as FL, sites, rayMap, rayBox, BX, BZ, R, flight, NADE, SMOKE } from './map.js';
export const GUNS = [
  { n: 'ツララ-7', kind: 'アサルトライフル', dmg: 27, far: 21, r0: 22, r1: 45, head: 1.5, gap: 92, mag: 30, res: 90, reload: 2100, auto: 1, hip: [.030, .056, .085, .0075, .11], ads: .0016, kick: .0085, zoom: 1.35, mv: 1 },
  { n: 'コガラシ', kind: 'サブマシンガン', dmg: 23, far: 14, r0: 11, r1: 26, head: 1.35, gap: 68, mag: 32, res: 120, reload: 1750, auto: 1, hip: [.026, .041, .066, .0048, .12], ads: .006, kick: .0068, zoom: 1.2, mv: 1.08 },
  { n: 'シモバシラ', kind: 'スナイパー', dmg: 100, far: 100, r0: 40, r1: 80, head: 1.5, leg: .9, gap: 340, mag: 10, res: 40, reload: 2500, auto: 0, hip: [.095, .14, .16, .03, .12], ads: .0002, kick: .028, zoom: 2.6, mv: .95 },
  { n: 'シズク', kind: 'ハンドガン', dmg: 34, far: 20, r0: 12, r1: 30, head: 1.5, gap: 135, mag: 14, res: 42, reload: 1450, auto: 0, hip: [.022, .038, .068, .012, .12], ads: .003, kick: .012, zoom: 1.15, mv: 1.1 }]; // last one is everybody's side arm
export const SIDE = 3;
const vec = a => Array.isArray(a) && a.length === 3 && a.every(Number.isFinite);
export const MODES = { tdm: { n: 'チーム戦', s: 'TDM', goal: 50, time: 480, d: '先に50キルしたチームの勝ち' }, dom: { n: '拠点制圧', s: 'DOM', goal: 100, time: 600, d: 'A・B・Cの旗を守って100点を目指す' }, snd: { n: '爆弾設置', s: 'S&D', goal: 4, time: 105, d: '復活なし。爆弾を仕掛けるか、止めるか。4ラウンド先取' } };
export const F = { alive: 1, crouch: 2, ads: 4, sprint: 8, use: 16, ground: 32, prot: 64, reload: 128 };
const NAMES = ['フキノトウ', 'ユキウサギ', 'カマクラ', 'ツムジ', 'オコジョ', 'アラレ', 'ミゾレ', 'シバレ', 'ナダレ', 'カンジキ', 'ホダギ', 'ライチョウ'];
const rnd = (a, b) => a + Math.random() * (b - a), pick = a => a[Math.random() * a.length | 0], ang = a => Math.atan2(Math.sin(a), Math.cos(a));
// walk grid for bots (0.5 m)
const gw = BX * 4, gh = BZ * 4, grid = new Uint8Array(gw * gh);
for (let j = 0; j < gh; j++) for (let i = 0; i < gw; i++) { const x = -BX + (i + .5) / 2, z = -BZ + (j + .5) / 2, r = R + .08; for (const k of solids) if (k.y0 < 1.75 && k.y1 > .3 && x + r > k.x0 && x - r < k.x1 && z + r > k.z0 && z - r < k.z1) { grid[j * gw + i] = 1; break } }
const cell = (x, z) => { let i = Math.min(gw - 1, Math.max(0, (x + BX) * 2 | 0)), j = Math.min(gh - 1, Math.max(0, (z + BZ) * 2 | 0)); if (!grid[j * gw + i]) return j * gw + i; for (let r = 1; r < 12; r++) for (let b = -r; b <= r; b++) for (let a = -r; a <= r; a++) { const u = i + a, v = j + b; if (u >= 0 && v >= 0 && u < gw && v < gh && !grid[v * gw + u]) return v * gw + u } return 0 };
export function path(x, z, tx, tz) {
  if (z > 0) return path(-x, -z, -tx, -tz).map(c => [-c[0], -c[1]]); // the map is the same turned 180 degrees, so ties between equal routes must also break the same way for both ends
  const s = cell(x, z), g = cell(tx, tz), gx = g % gw, gz = g / gw | 0, D = new Float32Array(gw * gh).fill(1e9), from = new Int32Array(gw * gh).fill(-1), Q = [[]]; D[s] = 0;
  const h = c => { const a = Math.abs(c % gw - gx), b = Math.abs((c / gw | 0) - gz); return a + b - .6 * Math.min(a, b) }; const put = (c, f) => { const k = f | 0; (Q[k] ||= []).push(c) }; Q[0] = []; put(s, h(s));
  for (let k = 0; k < Q.length; k++) { const q = Q[k]; if (!q) continue; while (q.length) { const c = q.pop(); if (c === g) { const o = []; for (let e = g; e !== s && e >= 0; e = from[e]) o.push([-BX + (e % gw + .5) / 2, -BZ + ((e / gw | 0) + .5) / 2]); return o.reverse() } if (D[c] + h(c) > k + 1.01) continue; const i = c % gw, j = c / gw | 0; for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) { if (!a && !b) continue; const u = i + a, v = j + b; if (u < 0 || v < 0 || u >= gw || v >= gh) continue; const e = v * gw + u; if (grid[e] || a && b && (grid[j * gw + u] || grid[v * gw + i])) continue; const nd = D[c] + (a && b ? 1.4 : 1); if (nd < D[e] - .001) { D[e] = nd; from[e] = c; put(e, Math.max(k, nd + h(e))) } } } }
  return [];
}
export class Sim {
  constructor(send, bin) { this.send = send; this.bin = bin; this.pl = new Map(); this.next = 1; this.mode = 'tdm'; this.phase = 'lobby'; this.score = [0, 0]; this.opt = { bots: 6, skill: 1, rewind: 140 }; this.t = 0; this.last = 0; this.modeAt = 0; this.nades = []; this.smokes = [] }
  all(m) { for (const p of this.pl.values()) if (!p.bot) this.send(p.id, m) }
  get list() { return [...this.pl.values()] }
  add(name, bot = false) {
    if (this.list.filter(p => !p.bot).length >= 12 && !bot) return null; if (!bot && this.pl.size >= 12) { const k = this.list.find(p => p.bot); if (k) this.drop(k.id) }
    let id = 1; while (this.pl.has(id)) id++; const c = [0, 1].map(t => this.list.filter(p => p.team === t).length);
    const p = { id, name: String(name || 'プレイヤー').slice(0, 12), bot, team: c[0] <= c[1] ? 0 : 1, k: 0, d: 0, s: 0, rtt: 0, x: 0, y: 0, z: 0, yaw: 0, pitch: 0, fl: 0, hp: 0, gun: bot ? pick([0, 0, 1, 1, 2]) : 0, sp: 0, H: [], respawn: 0, hurt: 0, shotAt: 0, prot: 0 };
    this.pl.set(id, p); if (this.phase === 'play' || this.phase === 'pre') { p.respawn = this.mode !== 'snd' ? this.t + 800 : this.phase === 'pre' ? this.t + 1 : Infinity } this.roster(); return p;
  }
  drop(id) { const p = this.pl.get(id); if (!p) return; if (this.bomb?.by === id) this.dropBomb(p); this.pl.delete(id); this.roster() }
  fill() { if (this.phase !== 'lobby') return; for (const p of this.list) if (p.bot) this.pl.delete(p.id); const hum = this.pl.size, want = Math.min(12 - hum, this.opt.bots), nm = NAMES.slice().sort(() => Math.random() - .5); for (let i = 0; i < want; i++) this.add(nm[i], true); this.roster() }
  roster() { this.all({ k: 'roster', mode: this.mode, phase: this.phase, opt: this.opt, l: this.list.map(p => [p.id, p.name, p.team, p.bot ? 1 : 0, p.k, p.d, Math.round(p.rtt), p.s]) }) }
  start(mode) { this.mode = mode; for (const p of this.list) { p.k = p.d = p.s = 0 } this.score = [0, 0]; this.round = 0; this.att = 0; this.flags = FL.map(f => ({ ...f, own: -1, v: 0, by: -1, hot: false })); this.bomb = null; this.lastPt = 0; this.newRound() }
  newRound() { this.round++; this.lk = null; this.nades = []; this.smokes = []; this.all({ k: 'clear' }); this.phase = 'pre'; this.until = this.t + (this.mode === 'snd' ? 4000 : 3500); this.bomb = null; if (this.mode === 'snd') { this.att = (this.round - 1) / 3 | 0 & 1; this.att %= 2; this.target = pick([0, 1]); this.guard = pick([0, 1]) } this.used = [[], []]; this.roster(); for (const p of this.list) this.spawn(p, true); if (this.mode === 'snd') { const a = this.list.filter(p => p.team === this.att), c = a.filter(p => !p.bot); const h = pick(c.length ? c : a); this.bomb = { by: h ? h.id : 0, x: 0, z: -30, site: -1, prog: 0, def: 0 } } this.state() }
  end(team, why) { const last = this.lk && this.t - this.lk.t < 5000 ? this.lk : null; this.phase = 'over'; this.until = this.t + (last ? 14500 : 9000); this.win = team; this.all({ k: 'end', win: team, why, score: this.score, last }); this.roster(); this.state() }
  side(team) { return this.mode === 'snd' ? (team === this.att ? 0 : 1) : team }
  spawn(p, fresh) {
    const S = spawns[this.side(p.team)], foe = this.list.filter(q => q.team !== p.team && q.fl & 1), use = fresh ? this.used[this.side(p.team)] : []; let best = null, bs = -1e9;
    for (const s of S) { if (use.includes(s)) continue; let v = Math.random() * 6; for (const q of foe) v -= 60 / (4 + Math.hypot(q.x - s[0], q.z - s[1])); for (const q of this.list) if (q !== p && q.fl & 1 && Math.hypot(q.x - s[0], q.z - s[1]) < 1.2) v -= 50; if (v > bs) { bs = v; best = s } }
    best ||= S[0]; use.push(best); Object.assign(p, { x: best[0], y: 0, z: best[1], yaw: this.side(p.team) ? 0 : Math.PI, pitch: 0, hp: 100, fl: 1 | F.ground, sp: p.sp + 1 & 255, H: [], respawn: 0, prot: this.t + (fresh ? 0 : 1500), hurt: 0, ammo: GUNS[p.gun].mag, path: [], goal: null, think: 0, foe: 0, see: 0, burst: 0, eq: { frag: 1, tac: 1 }, blind: 0 });
    this.send(p.id, { k: 'spawn', x: p.x, z: p.z, yaw: p.yaw, sp: p.sp })
  }
  msg(id, m) {
    const p = this.pl.get(id); if (!p || !m) return; // m comes straight from another PC: check every field before it touches the match
    if (m.k === 'ping') { p.rtt = Math.min(9999, Math.max(0, +m.r || 0)); this.send(id, { k: 'pong', c: m.c, t: this.t }) }
    else if (m.k === 'gun') { if (Number.isInteger(m.g) && GUNS[m.g]) p.gun = m.g }
    else if (m.k === 'team' && this.phase === 'lobby') { p.team ^= 1; this.roster() }
    else if (m.k === 'nade') this.toss(p, m)
    else if (m.k === 'skip') { if (!(p.fl & 1) && isFinite(p.respawn) && p.died) p.respawn = Math.min(p.respawn, Math.max(this.t, p.died + 2000)) } else if (m.k === 'shot') this.shot(p, m)
    else if (m.k === 'chat') this.all({ k: 'chat', id, s: typeof m.s === 'string' ? m.s.slice(0, 80) : '' })
  }
  input(id, b) { const p = this.pl.get(id); if (!p || !(p.fl & 1) || !(b?.byteLength >= 16)) return; const v = new DataView(b); if (v.getUint8(1) !== p.sp) return; const q = v.getUint16(4); if (p.q !== undefined && (q - p.q & 0xffff) > 0x8000) return; p.q = q; const x = v.getInt16(6) / 100, y = v.getInt16(8) / 100, z = v.getInt16(10) / 100; if (Math.abs(x) > BX || Math.abs(z) > BZ) return; if (this.phase === 'pre') { p.yaw = v.getInt16(12) / 1e4; p.pitch = v.getInt16(14) / 1e4; return } p.x = x; p.y = y; p.z = z; p.yaw = v.getInt16(12) / 1e4; p.pitch = v.getInt16(14) / 1e4; p.fl = 1 | v.getUint8(2) & 190; p.gun = Math.min(SIDE, v.getUint8(3)) }
  at(p, t) { const H = p.H; for (let i = H.length - 1; i > 0; i--) if (H[i - 1][0] <= t) { const a = H[i - 1], b = H[i], u = Math.min(1, Math.max(0, (t - a[0]) / (b[0] - a[0] || 1))); return [a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u, a[3] + (b[3] - a[3]) * u, b[4]] } return [p.x, p.y, p.z, p.fl & 2] }
  shot(p, m) {
    if (!p.bot && Number.isInteger(m.g) && GUNS[m.g]) p.gun = m.g; const g = GUNS[p.gun]; if (this.phase !== 'play' || !(p.fl & 1) ) return; p.load = Math.min(3, (p.load ?? 3) + (this.t - p.shotAt) / g.gap); p.shotAt = this.t; if (p.load < .6) return; p.load--; p.prot = 0; p.loud = this.t;
    const o = { x: +m.o[0], y: +m.o[1], z: +m.o[2] }, L = Math.hypot(...m.d) || 1, d = { x: m.d[0] / L, y: m.d[1] / L, z: m.d[2] / L }; if (!(Math.hypot(o.x - p.x, o.z - p.z) < 3 && Math.abs(o.y - p.y - 1.4) < 3) || ![o.y, d.x, d.y, d.z].every(Number.isFinite)) return;
    // rewind the others to what this shooter was seeing, never further than the limit
    const back = p.bot ? 0 : Math.min(Math.max(0, this.t - m.t), this.opt.rewind + 80); let max = rayMap(o, d, 160), hit = null, head = false, leg = false;
    for (const q of this.pl.values()) { if (q.team === p.team || !(q.fl & 1)) continue; const [x, y, z, c] = this.at(q, this.t - back), h = c ? 1.28 : 1.8, r = .3; let k = rayBox(o, d, { x0: x - .21, x1: x + .21, y0: y + h - .42, y1: y + h, z0: z - .21, z1: z + .21 }, max), hd = k >= 0; const b = rayBox(o, d, { x0: x - r, x1: x + r, y0: y, y1: y + h - .42, z0: z - r, z1: z + r }, max); if (b >= 0 && (k < 0 || b < k)) { k = b; hd = false } if (k >= 0 && k < max) { max = k; hit = q; head = hd; leg = !hd && o.y + d.y * k < y + (c ? .42 : .63) } }
    const e = [o.x + d.x * max, o.y + d.y * max, o.z + d.z * max].map(v => Math.round(v * 100) / 100);
    for (const q of this.pl.values()) if (!q.bot && q !== p) this.send(q.id, { k: 'fire', id: p.id, e, b: hit ? 1 : 0, t: Math.round(this.t) });
    if (hit && hit.prot < this.t) { const u = Math.min(1, Math.max(0, (max - g.r0) / (g.r1 - g.r0))); this.damage(hit, p, Math.round((g.dmg + (g.far - g.dmg) * u) * (head ? g.head : leg ? g.leg || 1 : 1)), head) }
  }
  toss(p, m) {
    if (this.phase !== 'play' || !(p.fl & 1) || !Object.hasOwn(NADE, m.type) || !vec(m.o) || !vec(m.d)) return; const s = m.type === 'frag' ? 'frag' : 'tac', L = Math.hypot(...m.d); if (!(p.eq[s] > 0) || L < .01 || Math.hypot(m.o[0] - p.x, m.o[2] - p.z) > 3 || Math.abs(m.o[1] - p.y) > 3) return; p.eq[s]--; p.prot = 0;
    const o = m.o.map(v => Math.round(v * 100) / 100), d = m.d.map(v => Math.round(v / L * 1e4) / 1e4), f = flight(m.type, o, d), at = f[f.length - 1], t = Math.round(this.t); this.nades.push({ by: p.id, team: p.team, gone: p, type: m.type, at, t: t + NADE[m.type].fuse * 1000 }); this.all({ k: 'nade', id: p.id, type: m.type, o, d, t })
  }
  clear(a, b) { const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2], l = Math.hypot(dx, dy, dz) || 1; return rayMap({ x: a[0], y: a[1], z: a[2] }, { x: dx / l, y: dy / l, z: dz / l }, l) >= l - .05 }
  blast(n) {
    const c = [n.at[0], n.at[1] + .25, n.at[2]], by = this.pl.get(n.by) === n.gone ? n.gone : null; if (n.type === 'smoke') { this.smokes.push({ x: c[0], y: c[1], z: c[2], end: n.t + SMOKE.life * 1000 }); return }
    for (const q of this.list) { if (!(q.fl & 1) || q.team === n.team && q.id !== n.by || q.prot > this.t) continue; const h = q.fl & 2 ? 1.12 : 1.62, eye = [q.x, q.y + h, q.z], l = Math.hypot(q.x - c[0], q.y + h * .55 - c[1], q.z - c[2]);
      if (n.type === 'frag') { if (l > 7 || ![.2, h * .55, h].some(y => this.clear(c, [q.x, q.y + y, q.z]))) continue; const g = Math.round(l < 2.4 ? 130 : 130 * (1 - (l - 2.4) / 5.2)); if (g > 0) this.damage(q, by || q, g, false, -2) }
      else { const e = Math.hypot(c[0] - eye[0], c[1] - eye[1], c[2] - eye[2]); if (e > 22 || !this.clear(c, eye) || this.foggy(c, eye)) continue; const cs = (-Math.sin(q.yaw) * Math.cos(q.pitch) * (c[0] - eye[0]) + Math.sin(q.pitch) * (c[1] - eye[1]) - Math.cos(q.yaw) * Math.cos(q.pitch) * (c[2] - eye[2])) / (e || 1), k = (cs > .5 ? 1 : cs > -.1 ? .6 : .22) * (e < 7 ? 1 : 1 - (e - 7) / 19), ms = Math.round(4200 * k); if (ms < 250) continue; q.blind = this.t + ms * .75; q.foe = 0; if (!q.bot) this.send(q.id, { k: 'blind', ms, k1: +k.toFixed(2) }); if (by && by !== q) this.send(by.id, { k: 'flashed' }) } }
  }
  foggy(a, b) { for (const s of this.smokes) { const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2], u = Math.min(1, Math.max(0, ((s.x - a[0]) * dx + (s.y + 1 - a[1]) * dy + (s.z - a[2]) * dz) / (dx * dx + dy * dy + dz * dz || 1))); if (Math.hypot(a[0] + dx * u - s.x, a[1] + dy * u - s.y - 1, a[2] + dz * u - s.z) < SMOKE.r - .7) return true } return false }
  damage(q, p, n, head, src) { q.hp -= n; q.hurt = this.t; if (p) { if (p !== q) this.send(p.id, { k: 'hit', head, kill: q.hp <= 0, e: [q.x, q.y, q.z] }); this.send(q.id, { k: 'dmg', from: [p.x, p.z], hp: Math.max(0, q.hp) }); if (q.bot && !q.foe) { q.foe = p.id; q.see = this.t + 150; } } if (q.hp <= 0) this.kill(q, p, head, src) }
  kill(q, p, head, src) {
    q.hp = 0; q.fl = 0; q.d++; if (p && p !== q) { p.k++; p.s += 100 } if (this.bomb?.by === q.id) this.dropBomb(q);
    this.all({ k: 'kill', a: p ? p.id : 0, b: q.id, g: src ?? (p ? p.gun : -1), h: head ? 1 : 0, t: Math.round(this.t) }); q.died = this.t; if (p && p !== q) this.lk = { a: p.id, b: q.id, t: Math.round(this.t), g: src ?? p.gun }; q.respawn = this.mode === 'snd' ? Infinity : this.t + (q.bot ? 3500 : 5200); if (this.mode === 'tdm' && p && this.phase === 'play') { this.score[p.team]++; if (this.score[p.team] >= MODES.tdm.goal) this.end(p.team, '50キル達成') } this.roster(); this.state()
  }
  dropBomb(p) { let { x, z } = p; const c = cell(x, z), cx = -BX + (c % gw + .5) / 2, cz = -BZ + ((c / gw | 0) + .5) / 2; if (Math.hypot(cx - x, cz - z) > .4) { x = cx; z = cz } Object.assign(this.bomb, { by: 0, x, z, prog: 0 }) } // from the top of a container it falls to the nearest floor, never inside the box
  roundWin(t, why) { if (this.phase !== 'play') return; this.score[t]++; if (this.score[t] >= MODES.snd.goal) return this.end(t, why); this.phase = 'post'; this.until = this.t + 4500; this.all({ k: 'round', win: t, why, score: this.score }); this.state() }
  state() { const m = { k: 'm', mode: this.mode, phase: this.phase, left: Math.max(0, this.until - this.t), score: this.score, round: this.round, att: this.att, win: this.win }; if (this.mode === 'dom') m.f = this.flags?.map(f => [f.own, +f.v.toFixed(2), f.hot ? 1 : 0]); if (this.bomb) { const c = this.bomb; m.b = { by: c.by, x: c.x, z: c.z, site: c.site, prog: +c.prog.toFixed(2), def: +c.def.toFixed(2), left: c.site >= 0 ? Math.max(0, c.boom - this.t) : 0 } } this.all(m) }
  tick(t) {
    const dt = Math.min(.1, (t - this.last) / 1000); this.last = t; this.t = t; if (this.phase === 'lobby') return;
    if (t > this.until) { if (this.phase === 'pre') { this.phase = 'play'; this.until = t + MODES[this.mode].time * 1000; this.all({ k: 'go' }); this.state() } else if (this.phase === 'post') this.newRound(); else if (this.phase === 'over') { this.phase = 'lobby'; for (const p of this.list) p.fl = 0; this.state(); this.roster(); return } else if (this.phase === 'play') { if (this.mode === 'snd') { if (!(this.bomb.site >= 0)) this.roundWin(this.att ^ 1, '時間切れ') } else { const [a, b] = this.score; this.end(a === b ? -1 : a > b ? 0 : 1, '時間切れ') } } }
    const play = this.phase === 'play'; this.smokes = this.smokes.filter(s => s.end > t); if (this.nades.length) { const due = this.nades.filter(n => n.t <= t); this.nades = this.nades.filter(n => n.t > t); if (play) for (const n of due) this.blast(n) }
    for (const p of this.pl.values()) {
      if (p.fl & 1) { if (t - p.hurt > 4500 && p.hp < 100) p.hp = Math.min(100, p.hp + 45 * dt); if (p.bot && (play || this.phase === 'post')) this.bot(p, dt); p.H.push([t, p.x, p.y, p.z, p.fl & 2]); while (p.H.length > 2 && p.H[0][0] < t - 700) p.H.shift() }
      else if (p.respawn && t > p.respawn && (play || this.phase === 'pre')) this.spawn(p)
    }
    if (play && this.mode === 'dom') this.dom(dt); if (play && this.mode === 'snd') this.snd(dt);
    if (t - this.modeAt > 250) { this.modeAt = t; this.state() } if (t - (this.rosAt || 0) > 2000) { this.rosAt = t; this.roster() }
  }
  dom(dt) {
    for (const f of this.flags) { const n = [0, 0]; for (const p of this.pl.values()) if (p.fl & 1 && p.y < 3 && Math.hypot(p.x - f.x, p.z - f.z) < 3.6) n[p.team]++; f.hot = n[0] > 0 && n[1] > 0; if (!f.hot && (n[0] || n[1])) { const t = n[0] ? 0 : 1, dir = t ? 1 : -1, r = [0, 1, 1.6, 2.1][Math.min(3, n[t])] / 4.5 * dt, o = f.v; f.v = Math.max(-1, Math.min(1, f.v + dir * r)); if (f.own >= 0 && f.own !== t && o * f.v <= 0 && o !== 0) { f.own = -1; this.all({ k: 'flag', n: f.n, t: -1 }) } if (Math.abs(f.v) >= 1 && f.own !== t) { f.own = t; for (const p of this.pl.values()) if (p.team === t && p.fl & 1 && Math.hypot(p.x - f.x, p.z - f.z) < 3.6) p.s += 150; this.all({ k: 'flag', n: f.n, t }) } } else if (!f.hot && !n[0] && !n[1]) { const to = f.own < 0 ? 0 : f.own ? 1 : -1; f.v += Math.sign(to - f.v) * Math.min(Math.abs(to - f.v), dt / 6) } }
    if (this.t - this.lastPt > 2500) { this.lastPt = this.t; for (const f of this.flags) if (f.own >= 0) this.score[f.own]++; const [a, b] = this.score; if (a >= 100 || b >= 100) this.end(a === b ? -1 : a > b ? 0 : 1, '100点達成') }
  }
  snd(dt) {
    const c = this.bomb, A = this.list.filter(p => p.team === this.att && p.fl & 1), D = this.list.filter(p => p.team !== this.att && p.fl & 1);
    if (c.site < 0) {
      if (!c.by) { const p = A.find(p => Math.hypot(p.x - c.x, p.z - c.z) < 1.3 && p.y < 2); if (p) { c.by = p.id; this.all({ k: 'pick', id: p.id }) } } const p = this.pl.get(c.by); let on = false;
      if (p && p.fl & 1) { const s = sites.findIndex(s => Math.hypot(p.x - s.x, p.z - s.z) < 3.2); if (s >= 0 && p.fl & F.use && p.y < 1) { on = true; c.prog += dt / 3.2; if (c.prog >= 1) { Object.assign(c, { site: s, x: p.x, z: p.z, by: 0, boom: this.t + 40000, def: 0 }); this.until = this.t + 40000; p.s += 200; this.all({ k: 'plant', n: sites[s].n }) } } } if (!on && c.site < 0) c.prog = 0;
      if (!A.length && c.site < 0) return this.roundWin(this.att ^ 1, '攻撃側を全滅'); if (!D.length) return this.roundWin(this.att, '防衛側を全滅')
    } else {
      const p = D.find(p => p.fl & F.use && Math.hypot(p.x - c.x, p.z - c.z) < 1.9 && p.y < 1.5); c.def = p ? c.def + dt / 5.5 : 0; if (c.def >= 1) { p.s += 200; return this.roundWin(this.att ^ 1, '爆弾を解除') } if (!D.length) return this.roundWin(this.att, '防衛側を全滅');
      if (this.t >= c.boom) { this.all({ k: 'boom', x: c.x, z: c.z }); for (const q of this.list) if (q.fl & 1 && Math.hypot(q.x - c.x, q.z - c.z) < 9) this.kill(q, null, false); this.roundWin(this.att, '爆弾が爆発') }
    }
  }
  goal(p) {
    const near = (x, z, r) => ({ x: x + rnd(-r, r), z: z + rnd(-r, r) });
    if (this.mode === 'dom') { const w = this.flags.filter(f => f.own !== p.team).sort((a, b) => Math.hypot(a.x - p.x, a.z - p.z) - Math.hypot(b.x - p.x, b.z - p.z)); const f = w.length ? (Math.random() < .7 ? w[0] : pick(w)) : pick(this.flags); return { ...near(f.x, f.z, 1.8), hold: 5200 } }
    if (this.mode === 'snd') {
      const c = this.bomb; if (p.team === this.att) { if (c.site >= 0) return { ...near(c.x, c.z, 6), hold: 3000 }; if (c.by === p.id) { const s = sites[this.target]; return { ...near(s.x, s.z, 1), hold: 6000, use: 1 } } if (!c.by) return { x: c.x, z: c.z, hold: 300 }; const s = sites[this.target]; return { ...near(s.x, s.z, 5), hold: 2500 } }
      if (c.site >= 0) { const m = this.list.filter(q => q.bot && q.team === p.team && q.fl & 1).sort((a, b) => Math.hypot(a.x - c.x, a.z - c.z) - Math.hypot(b.x - c.x, b.z - c.z))[0]; return m === p ? { x: c.x + .7, z: c.z, hold: 7000, use: 1 } : { ...near(c.x, c.z, 5), hold: 2500 } } const s = sites[this.guard]; return { ...near(s.x, s.z, 6), hold: 6000 }
    }
    const foe = this.list.filter(q => q.team !== p.team && q.fl & 1); if (foe.length && Math.random() < .65) { const q = pick(foe); return { ...near(q.x, q.z, 7), hold: 600 } } return { x: rnd(-22, 22), z: rnd(-24, 24), hold: 1200 }
  }
  bot(p, dt) {
    const t = this.t, S = [{ rt: 620, er: .075, turn: 4 }, { rt: 400, er: .042, turn: 7 }, { rt: 230, er: .02, turn: 11 }][this.opt.skill], g = GUNS[p.gun], eye = { x: p.x, y: p.y + 1.6, z: p.z };
    const sees = q => { if (!q || !(q.fl & 1) || q.team === p.team || q.prot > t || p.blind > t) return false; const h = q.fl & 2 ? 1 : 1.35, dx = q.x - eye.x, dy = q.y + h - eye.y, dz = q.z - eye.z, l = Math.hypot(dx, dy, dz); return l < 55 && rayMap(eye, { x: dx / l, y: dy / l, z: dz / l }, l) >= l - .05 && !(this.smokes.length && this.foggy([eye.x, eye.y, eye.z], [q.x, q.y + h, q.z])) };
    if (t > p.think) { p.think = t + 130; let f = this.pl.get(p.foe); if (!sees(f)) { f = null; let bd = 1e9; for (const q of this.pl.values()) { if (q.team === p.team || !(q.fl & 1)) continue; const l = Math.hypot(q.x - p.x, q.z - p.z), a = Math.abs(ang(Math.atan2(-(q.x - p.x), -(q.z - p.z)) - p.yaw)); if (l < bd && (a < 1.05 || l < 5 || t - (q.loud || 0) < 700 && l < 26) && sees(q)) { bd = l; f = q } } if (f) { p.see = t + S.rt * rnd(.7, 1.3); const l = Math.hypot(f.x - p.x, f.z - p.z); if (this.opt.skill && p.eq?.frag && l > 9 && l < 19 && Math.random() < .16) { const a = Math.atan2(-(f.x - p.x), -(f.z - p.z)) + rnd(-.06, .06), e = .5 * Math.asin(Math.min(1, 15 * l / 330)) - .05; this.toss(p, { type: 'frag', o: [eye.x, eye.y, eye.z], d: [-Math.sin(a) * Math.cos(e), Math.sin(e), -Math.cos(a) * Math.cos(e)] }); p.see += 500 } } if (p.foe && !f) p.lost = t } p.foe = f ? f.id : 0; if (f && !p.str) p.str = pick([-1, 1]); if (Math.random() < .12) p.str = -p.str }
    const f = this.pl.get(p.foe), c = this.bomb; let vx = 0, vz = 0, sp = 4.6, use = false;
    if (!p.goal || t > p.goal.until || (this.mode === 'snd' && p.siteWas !== c.site + ':' + c.by)) { p.siteWas = c ? c.site + ':' + c.by : ''; p.goal = this.goal(p); p.goal.until = t + 22000; p.path = path(p.x, p.z, p.goal.x, p.goal.z); p.goal.at = 0 }
    let n = p.path[0]; while (n && Math.hypot(n[0] - p.x, n[1] - p.z) < .3) { p.path.shift(); n = p.path[0] } const busy = p.goal.use && !n;
    if (n && !(f && t < p.see + 200 && Math.random() < .5)) { const l = Math.hypot(n[0] - p.x, n[1] - p.z); vx = (n[0] - p.x) / l; vz = (n[1] - p.z) / l } else if (!n && !p.goal.at) { p.goal.at = t; p.goal.until = t + p.goal.hold }
    let ty = p.yaw, tp = 0;
    if (f) { const dx = f.x - eye.x, dz = f.z - eye.z, l = Math.hypot(dx, dz); ty = Math.atan2(-dx, -dz); tp = Math.atan2(f.y + (f.fl & 2 ? .85 : 1.2) - eye.y, l); if (!busy) { const near = l < 16; if (near || this.mode === 'tdm') { vx = Math.cos(ty) * p.str; vz = -Math.sin(ty) * p.str } sp = 2.7 } } else if (vx || vz) { const k = p.path[Math.min(3, p.path.length - 1)]; ty = Math.atan2(-(k[0] - p.x), -(k[1] - p.z)); sp = 5.4 } else ty = p.yaw + Math.sin(t / 900 + p.id) * .5 * dt * 3;
    if (busy && !(f && t > p.see)) use = true;
    p.yaw = ang(p.yaw + Math.max(-S.turn * dt, Math.min(S.turn * dt, ang(ty - p.yaw)))); p.pitch += (tp - p.pitch) * Math.min(1, dt * 10);
    if (use) vx = vz = 0; if (vx || vz) { const ok = (x, z) => x > -BX && x < BX && z > -BZ && z < BZ && !grid[((z + BZ) * 2 | 0) * gw + ((x + BX) * 2 | 0)], nx = p.x + vx * sp * dt, nz = p.z + vz * sp * dt; if (ok(nx, p.z) || !ok(p.x, p.z)) p.x = nx; if (ok(p.x, nz) || !ok(p.x, p.z)) p.z = nz; if (f && !ok(p.x + vx * .4, p.z + vz * .4)) p.str = -p.str } p.y = 0;
    p.fl = 1 | F.ground | (f ? F.ads : 0) | (use ? F.use | F.crouch : 0) | (!f && (vx || vz) ? F.sprint : 0) | (t < (p.rel || 0) ? F.reload : 0);
    if (f && this.phase === 'play' && t > p.see && Math.abs(ang(ty - p.yaw)) < .16) { if (p.ammo <= 0) { p.see = p.rel = t + g.reload; p.ammo = g.mag } else if (t > (p.nextShot || 0)) { p.nextShot = t + g.gap * (g.auto ? 1.12 : 1.5); p.ammo--; p.burst++; if (p.burst > (g.auto ? 6 : 1)) { p.burst = 0; p.nextShot += rnd(180, 480) } const l = Math.hypot(f.x - p.x, f.z - p.z), r = () => (Math.random() + Math.random() + Math.random() - 1.5) * S.er * (1 + (f.fl & 8 ? .5 : 0)), a = ty + r(), b = Math.atan2(f.y + (f.fl & 2 ? .8 : 1.15) - eye.y, l) + r(); this.shot(p, { o: [eye.x, eye.y, eye.z], d: [-Math.sin(a) * Math.cos(b), Math.sin(b), -Math.cos(a) * Math.cos(b)], t }) } }
  }
  snap() { if (this.phase === 'lobby') return; const n = this.pl.size, b = new ArrayBuffer(10 + n * 14), v = new DataView(b); v.setUint8(0, 1); v.setFloat64(1, this.t); v.setUint8(9, n); let o = 10; for (const p of this.pl.values()) { v.setUint8(o, p.id); v.setUint8(o + 1, p.fl | (p.prot > this.t ? 64 : 0)); v.setUint8(o + 2, Math.max(0, Math.ceil(p.hp))); v.setUint8(o + 3, p.gun); v.setInt16(o + 4, p.x * 100); v.setInt16(o + 6, p.y * 100); v.setInt16(o + 8, p.z * 100); v.setInt16(o + 10, ang(p.yaw) * 1e4); v.setInt16(o + 12, p.pitch * 1e4); o += 14 } for (const p of this.pl.values()) if (!p.bot) this.bin(p.id, b) }
}
