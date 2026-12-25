// Rooms over WebRTC. One page in each room is the hub (it owns the id made from the room code) and relays
// everyone's state. When the hub goes away, whichever page claims the id first becomes the new hub.
window.claude = (() => {
  const OPT = window.PEER_OPT || {}, PRE = 'unifunjatta-', now = () => Date.now();
  function room(code) {
    const me = Math.random().toString(36).slice(2, 12), others = new Map(), conns = new Map(), hs = new Set();
    let mine = {}, up = null, heard = 0, hub = null, cli = null, dead = false, busy = false, queued = 0;
    const peers = () => [{ peer: me, sameTab: true, kind: 'viewer', presence: mine }, ...[...others].map(([k, v]) => ({ peer: k, sameTab: false, kind: 'viewer', presence: v.p }))];
    const fire = () => { if (!queued) queued = setTimeout(() => { queued = 0; const c = { peers: peers() }; hs.forEach(h => h(c)) }, 0) };
    const put = (c, m) => { try { if (c?.open) c.send(m) } catch { } };
    const cast = (m, not) => { for (const c of conns.values()) if (c !== not) put(c, m) };
    const say = () => { const m = { f: me, p: mine }; if (hub) cast(m); else put(up, m) };
    function got(m, c) {
      if (!m || typeof m !== 'object' || typeof m.f !== 'string' || m.f === me) return;
      if (m.bye) { others.delete(m.f) } else if (m.p && typeof m.p === 'object' && others.size < 40) others.set(m.f, { p: m.p, t: now() });
      if (hub) { if (!m.bye) c.who = m.f; cast(m, c) } fire();
    }
    const fresh = () => new Promise((ok, no) => { const p = new Peer(undefined, OPT); p.on('open', () => ok(p)); p.on('error', e => { no(e) }); });
    function serve() { // claim the room id; false when another page already holds it
      return new Promise(ok => {
        const p = new Peer(PRE + code, OPT); let open = false;
        p.on('open', () => { open = true; hub = p; up = null; ok(true) });
        p.on('error', e => { if (!open) { p.destroy(); ok(false) } else if (e.type === 'unavailable-id') drop() }); // someone else became the hub while we were offline
        p.on('disconnected', () => { if (!dead && open && hub === p) setTimeout(() => { try { if (!p.destroyed) p.reconnect() } catch { } }, 1500) });
        p.on('connection', c => {
          c.on('open', () => { if (conns.size > 24) return c.close(); conns.set(c.peer, c); put(c, { f: me, p: mine }); for (const [k, v] of others) put(c, { f: k, p: v.p }) });
          c.on('data', m => got(m, c));
          const off = () => { if (conns.get(c.peer) === c) conns.delete(c.peer); if (c.who && others.delete(c.who)) { cast({ f: c.who, bye: 1 }); fire() } };
          c.on('close', off); c.on('error', off);
        });
      });
    }
    async function dial() { // connect to the hub; false when nobody is there
      if (!cli || cli.destroyed || cli.disconnected) { cli?.destroy(); cli = await fresh() }
      return new Promise(ok => {
        const c = cli.connect(PRE + code, { reliable: true, serialization: 'json' }); let done = false;
        const end = v => { if (!done) { done = true; clearTimeout(t); cli.off('error', miss); if (v === true) { up = c; heard = now() } else c.close(); ok(v) } };
        const miss = e => end(e.type === 'peer-unavailable' ? 'none' : false), t = setTimeout(() => end(false), 9000);
        cli.on('error', miss);
        c.on('open', () => { end(true); say() }); c.on('data', m => { heard = now(); got(m, c) });
        c.on('close', () => { if (up === c) up = null });
      });
    }
    const drop = () => { hub?.destroy(); hub = null; conns.clear() };
    async function link() {
      if (busy || dead || hub || up) return; busy = true;
      try { const r = await dial(); if (r === 'none' && !dead) await serve(); if (dead) stop() } catch { }
      busy = false;
    }
    const stop = () => { hub?.destroy(); cli?.destroy(); hub = cli = up = null };
    let last = now();
    const beat = setInterval(() => {
      const gap = now() - last; last = now();
      if (gap > 6000) { drop(); up?.close(); up = null; for (const v of others.values()) v.t = now() } // woke from sleep: old links are dead even if they look open
      if (up && now() - heard > 7000) { up.close(); up = null }
      if (!hub && !up) link(); say();
      for (const [k, v] of others) if (now() - v.t > 9000) { others.delete(k); fire() }
    }, 1500);
    const api = {
      presence: async patch => { mine = { ...mine }; for (const k in patch) patch[k] === null ? delete mine[k] : mine[k] = JSON.parse(JSON.stringify(patch[k])); say(); fire() },
      peers, connected: () => !!(hub || up?.open),
      onPeers: h => { hs.add(h); fire(); return () => hs.delete(h) },
      leave: async () => { dead = true; clearInterval(beat); const m = { f: me, bye: 1 }; hub ? cast(m) : put(up, m); setTimeout(stop, 300) }
    };
    return { api, link };
  }
  const lobby = {
    connected: () => true, peers: () => [], presence: async () => { }, onPeers: () => () => { }, onConnection: h => { setTimeout(() => h(true)); return () => { } },
    join: async code => {
      const r = room(code), end = now() + 20000;
      while (!r.api.connected()) { await r.link(); if (r.api.connected()) break; if (now() > end) { await r.api.leave(); throw Error('no connection') } await new Promise(x => setTimeout(x, 700)) }
      return r.api;
    }
  };
  return { use: async n => n === 'room' && window.Peer && window.RTCPeerConnection ? lobby : null };
})();
