// What happened in a match, for tuning maps and guns later. Written on the host's PC only, no names. Lengths in 0.1 m, times in 0.1 s from the start of the round
import { MAP } from './map.js';
const d = v => Math.round(v * 10), P3 = p => [d(p.x), d(p.y), d(p.z)], A3 = a => a.map(d);
export class Rec {
  constructor(sim, ver = '') { this.s = sim; this.ver = ver }
  no(p) { let i = this.id.get(p); if (i === undefined) { i = this.m.pl.length; this.id.set(p, i); this.m.pl.push([p.team, p.bot ? 1 : 0]); this.m.sh.push({}) } return i }
  get t() { return Math.max(0, Math.round((this.s.t - this.t0) / 100)) }
  start() { this.cut(); const s = this.s; this.id = new Map(); this.m = { v: 1, ver: this.ver, map: MAP.id, mode: s.mode, at: new Date().toISOString().slice(0, 16), skill: s.opt.skill, pl: [], sh: [], rd: [] }; for (const p of s.list) this.no(p) }
  round() { if (!this.m) return; const s = this.s; this.t0 = s.t; this.nx = 0; this.r = { att: s.mode === 'snd' ? s.att : -1, camp: s.camp, ev: [], tr: [] }; this.m.rd.push(this.r) }
  go() { this.t0 = this.s.t; this.nx = 0 }
  // k: time, who, whom, gun (-2 grenade), head, killer x y z, victim x y z, how far the killer was off the victim's line of sight (deg, 180 = from behind), time since the victim came back, state of victim, state of killer (2 crouched, 4 aiming, 8 running (2 + 8 lying down), 16 planting or defusing, 32 on the ground, 128 reloading, 256 flashed)
  kill(q, p, head, src) { if (!this.r) return; const own = !p || p === q, a = own ? 0 : Math.abs(Math.atan2(Math.sin(Math.atan2(-(p.x - q.x), -(p.z - q.z)) - q.yaw), Math.cos(Math.atan2(-(p.x - q.x), -(p.z - q.z)) - q.yaw))) * 57.3, st = o => (o.fl & 190) | (o.blind > this.s.t ? 256 : 0); this.r.ev.push(['k', this.t, own ? -1 : this.no(p), this.no(q), src ?? (p ? p.gun : -1), head ? 1 : 0, ...(own ? [0, 0, 0] : P3(p)), ...P3(q), Math.round(a), Math.round((this.s.t - q.born) / 100), st(q), own ? 0 : st(p)]) }
  plant(p, site) { this.r?.ev.push(['p', this.t, this.no(p), site, ...P3(p)]) }
  defuse(p) { this.r?.ev.push(['d', this.t, this.no(p), ...P3(p)]) }
  flag(n, team) { this.r?.ev.push(['f', this.t, n, team]) }
  nade(p, type, at) { this.r?.ev.push(['n', this.t, this.no(p), { frag: 0, flash: 1, smoke: 2 }[type], ...P3(p), ...A3(at)]) }
  shot(p, hits, heads) { if (!this.m) return; const o = this.m.sh[this.no(p)], g = o[p.gun] ||= [0, 0, 0]; g[0]++; if (hits) g[1]++; if (heads) g[2]++ }
  win(team, why) { if (this.r) { this.r.win = team; this.r.why = why; this.r.t = this.t; this.r = null } }
  tick() { if (!this.r || this.t < this.nx) return; this.nx = this.t + 20; for (const p of this.s.list) if (p.fl & 1) this.r.tr.push([this.t, this.no(p), ...P3(p)]) } // where everybody is, every 2 s
  end(team, why) { if (!this.m) return; this.win(team, why); const m = this.m; this.m = this.r = null; m.win = team; m.score = [...this.s.score]; this.done?.(m) }
  cut() { const m = this.m; if (!m) return; this.m = this.r = null; m.cut = 1; m.score = [...this.s.score]; if (m.rd.reduce((n, r) => n + r.ev.length, 0) > 5) this.done?.(m) } // left before the end
}
// ---------- kept in this browser: the last 80 matches
const open = () => new Promise((ok, no) => { const r = indexedDB.open('blockwar-log', 1); r.onupgradeneeded = () => r.result.createObjectStore('m', { autoIncrement: true }); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error) }), run = async (mode, f) => { const b = await open(); try { return await new Promise((ok, no) => { const t = b.transaction('m', mode), q = f(t.objectStore('m')); t.oncomplete = () => ok(q?.result); t.onerror = t.onabort = () => no(t.error) }) } finally { b.close() } };
export const keep = async m => { await run('readwrite', s => s.add(JSON.stringify(m))); const k = await run('readonly', s => s.getAllKeys()); if (k.length > 80) await run('readwrite', s => { for (const i of k.slice(0, k.length - 80)) s.delete(i) }) };
export const count = () => run('readonly', s => s.count()).catch(() => 0);
export async function file() { const l = await run('readonly', s => s.getAll()), j = `[${l.join(',')}]`; let b = new Blob([j]), ext = 'json'; if (window.CompressionStream) { b = await new Response(b.stream().pipeThrough(new CompressionStream('gzip'))).blob(); ext = 'json.gz' } const t = new Date(Date.now() - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 16).replace(/[-:]/g, '').replace('T', '_'); return new File([b], `BLOCKWAR_log_${t}.${ext}`, { type: ext === 'json' ? 'application/json' : 'application/gzip' }) }
