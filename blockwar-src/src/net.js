import { Peer } from 'peerjs';
import { Sim } from './sim.js';
const PRE = 'bwlab-proto1-', OPT = () => window.PEER_OPT || {};
// position packets must never wait for a lost one
const mk = RTCPeerConnection.prototype.createDataChannel; RTCPeerConnection.prototype.createDataChannel = function (l, o) { return mk.call(this, l, String(l).startsWith('fast') ? { ordered: false, maxRetransmits: 0 } : o) };
export class Host { // runs the match on this PC; the local player goes through the same door as everyone else
  constructor(name, on, rev, born) {
    this.rev = rev; this.born = born; this.on = on; this.links = new Map(); this.delay = 0;
    this.sim = new Sim((id, m) => { if (id === this.me) return this.late(() => on.msg(m)); const c = this.links.get(id); if (c?.ev?.open) c.ev.send(JSON.stringify(m)) }, (id, b) => { if (id === this.me) return this.late(() => on.bin(b)); const c = this.links.get(id); if (c?.fast?.open && c.fast.dataChannel?.bufferedAmount < 20000) c.fast.send(b) });
    // the worker keeps ticking when this tab is in the background; previews that block workers fall back to a page timer
    let n = 0, beat = 0; const step = () => { if (this.dead) return; beat = performance.now(); this.sim.tick(beat); if (++n % 2) this.sim.snap() }, page = () => { this.iv ||= setInterval(step, 1000 / 60) };
    try { this.w = new Worker(URL.createObjectURL(new Blob(['setInterval(()=>postMessage(0),1000/60)']))); this.w.onmessage = () => this.iv || step(); this.w.onerror = page } catch { page() } setTimeout(() => { if (!beat && !this.dead) page() }, 1200);
    this.me = -1; const p = this.sim.add(name); this.me = p.id; this.id = p.id; setTimeout(() => { if (this.dead) return; on.msg({ k: 'hello', id: p.id }); this.sim.roster() });
  }
  late(f) { this.delay > 0 ? setTimeout(() => this.dead || f(), this.delay / 2) : this.dead || f() }
  send(m) { this.late(() => this.sim.msg(this.me, m)) } input(b) { this.late(() => this.sim.input(this.me, b)) }
  open(code) {
    return new Promise((ok, no) => {
      const p = this.peer = new Peer(PRE + code, OPT()); let up = false; p.on('open', () => { up = true; ok() }); p.on('error', e => { if (!up) { p.destroy(); no(e) } }); p.on('disconnected', () => { if (!this.dead) setTimeout(() => { try { p.destroyed || p.reconnect() } catch { } }, 1500) });
      const wait = new Map(), { rev, born } = this;
      p.on('connection', c => c.on('open', () => {
        const w = wait.get(c.peer) || {}; wait.set(c.peer, w); w[c.label === 'fast' ? 'fast' : 'ev'] = c;
        c.on('data', d => { try { if (!w.id) { if (c !== w.ev) return; const m = JSON.parse(d); if (m?.k !== 'join') return; if (rev && m.rev !== rev) { /* another version has other maps and rules: he would walk through walls */ c.send(JSON.stringify(m.rev ? { k: 'old', t: born } : { k: 'full' })); const n = String(m.name || 'プレイヤー').slice(0, 12); this.on.msg({ k: 'note', s: m.born > born ? `この画面が古い版なので ${n} が入れません。再読み込みして部屋を作り直してください` : `${n} の画面が古い版なので入れませんでした。再読み込みしてもらってください` }); return } const q = this.sim.add(m.name); if (!q) { c.send(JSON.stringify({ k: 'full' })); return } w.id = q.id; this.links.set(q.id, w); c.send(JSON.stringify({ k: 'hello', id: q.id, rev })); this.sim.roster(); this.sim.state?.(); this.on.msg({ k: 'note', s: q.name + ' が参加' }); return } if (typeof d === 'string') this.sim.msg(w.id, JSON.parse(d)); else this.sim.input(w.id, d.buffer ? d.buffer.slice(d.byteOffset, d.byteOffset + d.byteLength) : d) } catch (e) { console.warn(e) } });
        const off = () => { if (w.id && this.links.has(w.id)) { const n = this.sim.pl.get(w.id)?.name; this.links.delete(w.id); this.sim.drop(w.id); this.dead || this.on.msg({ k: 'note', s: n + ' が退出' }) } wait.delete(c.peer) }; if (c.label !== 'fast') { c.on('close', off); c.on('error', off); c.peerConnection?.addEventListener('connectionstatechange', () => { if (c.peerConnection.connectionState === 'failed') off() }) }
      }));
    });
  }
  close() { this.dead = true; this.w?.terminate(); clearInterval(this.iv); this.peer?.destroy() }
}
export class Guest {
  constructor(on) { this.on = on }
  join(code, name, rev, born) {
    return new Promise((ok, no) => {
      const p = this.peer = new Peer(undefined, OPT()), t = setTimeout(() => { no({ type: 'timeout' }); this.close() }, 15000); p.on('error', e => { clearTimeout(t); no(e) });
      p.on('open', () => {
        const ev = this.ev = p.connect(PRE + code, { label: 'ev', reliable: true, serialization: 'raw' }), fast = this.fast = p.connect(PRE + code, { label: 'fast', reliable: false, serialization: 'raw' });
        fast.on('data', d => this.on.bin(d.buffer ? d.buffer.slice(d.byteOffset, d.byteOffset + d.byteLength) : d)); ev.on('open', () => { const go = () => fast.open ? ev.send(JSON.stringify({ k: 'join', name, rev, born })) : setTimeout(go, 60); go() });
        ev.on('data', d => { const m = JSON.parse(d); if (m.k === 'old' || m.k === 'hello' && rev && m.rev !== rev) { clearTimeout(t); this.dead = true; no({ type: 'old', t: m.t || 0 }); return } if (this.dead) return; if (m.k === 'hello') { clearTimeout(t); this.id = m.id; ok() } if (m.k === 'full') { clearTimeout(t); no({ type: 'full' }) } this.on.msg(m) }); ev.on('close', () => { if (!this.dead) this.on.msg({ k: 'lost' }) });
        ev.peerConnection?.addEventListener('connectionstatechange', () => { if (ev.peerConnection.connectionState === 'failed' && !this.dead) this.on.msg({ k: 'lost' }) })
      });
    });
  }
  send(m) { if (this.ev?.open) this.ev.send(JSON.stringify(m)) } input(b) { if (this.fast?.open) this.fast.send(b) } close() { this.dead = true; this.peer?.destroy() }
}
