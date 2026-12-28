import * as THREE from 'three'; import { KS, KI, ST, src } from './list.js'; import { model } from './view.js';
const NAVY = 0x20252d, GREY = 0x59636f, WHITE = 0xe6edf4, ORANGE = 0xe8662a, CYAN = 0x39d8ff, TC = ['#4db8ff', '#ff6a45'], TN = [0x4db8ff, 0xff6a45], T = 2000;
const mine = {}; let blips = new Map(), wrecks = [], ping = 0, cover = 0, noise = null, crackle = 0, prevY = 0, css = false;
const keep = (k, f) => (mine[k] ||= f()).clone(); // clones share geometry and material
// the running one of a kind for a team, from the newest snapshot
const run = (G, id, team) => { for (const e of G.last()?.e?.values() || []) if (e.type === KI[id].t && e.team === team) return e; return null };
const jammed = G => run(G, 'jam', G.mt() ^ 1);
const foes = function* (G) { const s = G.last()?.p, t = G.mt(); if (s) for (const [id, m] of G.men) { const q = s.get(id); if (q && q.fl & 1 && m.alive && G.tm(id) !== t && !(q.st & ST.cloak)) yield [id, q, m] } };
// ---- models, front = -z
const recon = () => { const g = new THREE.Group(), b = new THREE.Group(), p = new THREE.Group();
  b.add(model([[-.35, -.3, -1.7, .7, .6, 3, WHITE], [-.26, -.24, -2.1, .52, .42, .4, NAVY], [-.36, -.12, -1.1, .72, .18, 1.5, ORANGE], [-3.1, .3, -.75, 6.2, .14, .95, WHITE], [-3.12, .29, -.75, .7, .16, .96, ORANGE], [2.42, .29, -.75, .7, .16, .96, ORANGE], [-.7, .285, -.76, 1.4, .17, .97, GREY], [-.95, -.05, .2, .16, .16, 2.6, GREY], [.79, -.05, .2, .16, .16, 2.6, GREY], [-1.1, .02, 2.45, 2.2, .1, .5, WHITE], [-.98, .05, 2.5, .2, .75, .45, ORANGE], [.78, .05, 2.5, .2, .75, .45, ORANGE], [-.24, -.62, -1.25, .48, .34, .48, NAVY]], [[-.12, -.56, -1.29, .24, .2, .06, CYAN, 1.6], [-3.16, .33, -.5, .08, .1, .3, 0xff4030, 2], [3.08, .33, -.5, .08, .1, .3, 0x40ff80, 2]]));
  p.add(model([[-.95, -.07, -.03, 1.9, .14, .06, NAVY], [-.1, -.1, -.08, .2, .2, .2, GREY]])); p.position.set(0, .05, 1.5); b.add(p); g.add(b); return g };
const dark = () => { const g = new THREE.Group(), b = new THREE.Group(), l = [], D = 0x171b22, E = 0x2b323d; for (let i = 0; i < 9; i++) { const z = -2.4 + i * .62, w = .7 + i * .95; l.push([-w / 2, -.12, z, w, .24, .64, i % 3 === 2 ? E : D]) } // a wing of steps
  l.push([-.5, .1, -1.9, 1, .32, 3.6, E], [-.3, .4, -1.3, .6, .1, 1, 0x0c1016], [-2.6, .1, 2.2, .16, .8, .9, D], [2.44, .1, 2.2, .16, .8, .9, D]); b.add(model(l, [[-3.9, -.16, 2.9, 7.8, .06, .1, CYAN, 1.5], [-.7, -.02, 3.2, .4, .16, .06, CYAN, 2], [.3, -.02, 3.2, .4, .16, .06, CYAN, 2], [-.25, -.18, -.4, .5, .06, .5, CYAN, 1.6]])); g.add(b); return g };
const flagPole = t => { const g = new THREE.Group(), up = new THREE.Group(), fl = new THREE.Group(), c = TN[t], d = t ? 0xb5452f : 0x2f7fc0; g.add(model([[-.3, 0, -.3, .6, .1, .6, NAVY], [-.22, .1, -.22, .44, .16, .44, GREY], [-.34, 0, -.34, .14, .06, .14, ORANGE], [.2, 0, -.34, .14, .06, .14, ORANGE], [-.34, 0, .2, .14, .06, .14, ORANGE], [.2, 0, .2, .14, .06, .14, ORANGE]], [[-.12, .14, -.235, .24, .07, .02, c, 1.6], [-.12, .14, .215, .24, .07, .02, c, 1.6]]));
  up.add(model([[-.035, 0, -.035, .07, 2.05, .07, WHITE], [-.06, .1, -.06, .12, .12, .12, ORANGE]], [[-.06, 2.05, -.06, .12, .12, .12, c, 1.6]])); up.position.y = .24;
  const col = model([[0, 0, -.035, .19, .84, .07, c], [0, .34, -.04, .19, .16, .08, WHITE]]), col2 = model([[0, 0, -.035, .19, .84, .07, d], [0, .34, -.04, .19, .16, .08, WHITE]]); for (let i = 0; i < 7; i++) { const m = (i & 1 ? col2 : col).clone(); m.position.set(.035 + i * .17, 0, 0); fl.add(m) } fl.position.y = 1.16; up.add(fl); g.add(up);
  const r = new THREE.Mesh(new THREE.RingGeometry(.93, 1, 28), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: .8, depthWrite: false, side: 2 })), r2 = new THREE.Mesh(r.geometry, r.material); r.rotation.x = r2.rotation.x = -Math.PI / 2; r.position.y = .03; r2.position.y = .035; g.add(r, r2); return g };
// ---- minimap parts
let bar = null, barS = ''; const strips = G => { // what runs for my team, in seconds, under the minimap
  if (!bar) { bar = G.el('div', 'ksi'); G.$('#mm').after(bar) } const l = [['uav', '偵察ドローン', 'c'], ['radar', '高性能レーダー', 'c'], ['jam', '敵のミニマップを妨害', 'o']].flatMap(([id, n, k]) => { const e = live(G) && run(G, id, G.mt()); return e ? [[n, e.sv, k]] : [] }), s = l.join(); if (s === barS) return; barS = s;
  bar.replaceChildren(...l.map(([n, v, k]) => { const d = G.el('div', k + (v <= 3 ? ' low' : '')); d.append(G.el('span', '', n), G.el('b', '', v + '秒')); return d })) };
function snow() { noise = []; for (let k = 0; k < 4; k++) { const c = document.createElement('canvas'); c.width = 95; c.height = 107; const x = c.getContext('2d', { willReadFrequently: true }), d = x.createImageData(95, 107); for (let i = 0; i < d.data.length; i += 4) { const v = Math.random() ** 1.6 * 200 + 22; d.data[i] = v * .86; d.data[i + 1] = v * .95; d.data[i + 2] = v; d.data[i + 3] = 255 } x.putImageData(d, 0, 0); noise.push(c) } }
let at = 0; const mark = G => { const d = G.$('#rsp'); d.querySelector('.seg').style.setProperty('--i', at); [...d.querySelectorAll('button')].forEach((b, i) => b.setAttribute('aria-pressed', i === at)) }, choose = (G, i) => { if (i === at) return; at = i; mark(G); G.net().send({ k: 'ksr', v: i }); G.tone(i ? 880 : 660, i ? 880 : 660, .07, .15, 'triangle') };
const live = G => ['play', 'post', 'pre'].includes(G.S().phase);
const end = (G, m, own, foe) => { const e = G.kv.obj.get(m.id)?.e; if (!e) return null; const us = e.team === G.mt(); const s = us ? own : foe; if (s) G.toast(s); return us };
export const view = {
  uav: {
    model: () => keep('uav', recon),
    ent(G, e, o, dt) { const b = o.g.children[0]; b.rotation.z = -.22 + Math.sin(o.age * 1.3) * .05; b.children[1].rotation.z += dt * 38; b.children[0].children[1].visible = o.age % 1 < .75; },
    online: true, used(G, m) { const us = G.tm(m.id) === G.mt(); G.banner(us ? '味方のUAVがオンライン' : '敵のUAVがオンライン', '', us ? 'us' : 'th') },
    msg(G, m) { if (m.k !== 'kse' || m.type !== KI.uav.t) return; const p = new THREE.Vector3(m.x, m.y, m.z);
      if (m.why === 'shot') { end(G, m, '味方の偵察ドローンが撃墜された', '敵の偵察ドローンを撃墜'); const o = G.kv.obj.get(m.id), g = keep('uav', recon); g.position.copy(o ? o.g.position : p); g.rotation.set(0, o ? o.yaw : 0, 0); G.V.s.add(g); wrecks.push({ g, t: 0, vy: 1, sm: 0 }); G.V.burst(p.x, p.y, p.z, 0xffa040, 60, 9); G.V.burst(p.x, p.y, p.z, GREY, 40, 6); G.noise(p, 2.4, .9, 1500, 60); G.tone(700, 90, 1.6, .5, 'sawtooth', .1, p) } },
    tick(G, dt) { for (const w of [...wrecks]) { w.t += dt; w.vy -= 14 * dt; const g = w.g, a = g.rotation.y; g.position.x -= Math.sin(a) * 9 * dt; g.position.z -= Math.cos(a) * 9 * dt; g.position.y += w.vy * dt; g.rotation.x = Math.max(-1.1, g.rotation.x - dt * .6); g.children[0].rotation.z += dt * 5; if ((w.sm -= dt) < 0) { w.sm = .07; G.V.burst(g.position.x, g.position.y, g.position.z, w.t % .14 < .07 ? 0xffa040 : 0x3a4048, 4, 1.5) } if (g.position.y < .5 || w.t > 4) { G.V.burst(g.position.x, Math.max(.5, g.position.y), g.position.z, 0xffa040, 40, 7); G.noise(g.position, 1, .6, 900, 60); G.V.s.remove(g); wrecks.splice(wrecks.indexOf(w), 1) } } },
    mini(G, c, i) { // the line runs over the map once in 2 s; whoever it passes is shown where he was then
      if (G.rep()) return; const on = (run(G, 'uav', G.mt()) || G.S().uv) && !run(G, 'radar', G.mt()) && !jammed(G), now = G.srv(); if (!on) { blips.clear(); prevY = 0; return } const u = now % T / T, y = u * (i.h + 24) - 12;
      for (const [id, q] of foes(G)) { const h = i.Y(q.z), b = blips.get(id), late = b && now - b.t > T * 1.2; if (late || (y >= prevY ? h > prevY && h <= y : h > prevY || h <= y)) blips.set(id, { x: q.x, z: q.z, t: now }) } prevY = y;
      c.save(); for (let k = 0; k < 9; k++) { c.fillStyle = `rgba(57,216,255,${.2 - k * .021})`; c.fillRect(0, y - 3 * (k + 1), i.w, 3) } c.fillStyle = '#bff3ff'; c.fillRect(0, y, i.w, 1.3);
      const col = TC[G.mt() ^ 1]; for (const [id, b] of blips) { const a = (now - b.t) / T, q = G.last().p.get(id); if (a > 1.3 || a < -.1 || !q || !(q.fl & 1)) { blips.delete(id); continue } const x = i.X(b.x), h = i.Y(b.z), r = a * 26; if (a < .3) { c.globalAlpha = 1 - a / .3; c.strokeStyle = col; c.lineWidth = 1.2; c.strokeRect(x - 3 - r, h - 3 - r, 6 + 2 * r, 6 + 2 * r) } c.globalAlpha = Math.max(.14, 1 - a * .85); c.fillStyle = '#0b1119'; c.fillRect(x - 4, h - 4, 8, 8); c.fillStyle = col; c.fillRect(x - 3, h - 3, 6, 6) } c.restore();
       },
    clear(G) { blips.clear(); for (const w of wrecks) G.V.s.remove(w.g); wrecks = [] }
  },
  jam: {
    model: () => new THREE.Group(), // only carries the time
    used(G, m) { if (G.tm(m.id) === G.mt()) { G.tone(240, 1400, .35, .2, 'square'); G.noise(null, .2, .4, 3000, 600, 'bandpass') } else { G.noise(null, .5, .7, 5000, 900, 'bandpass'); G.tone(900, 120, .5, .14, 'sawtooth') } },
    msg(G, m) { if (m.k === 'kse' && m.type === KI.jam.t) { const us = end(G, m, 'レーダー妨害 終了', 'ミニマップ 復旧'); if (us === false) [600, 900].forEach((f, i) => G.tone(f, f, .1, .16, 'sine', i * .09)) } },
    tick(G, dt) { const on = !!jammed(G) && live(G); cover = Math.max(0, Math.min(1, cover + (on ? dt : -dt) / .45)); if (on && !G.rep() && (crackle -= dt) < 0) { crackle = .7 + Math.random() * 1.2; G.noise(null, .06, .18, 5200, 2600, 'bandpass') } },
    mask(G, c, i) { // over everything else on the small map. It closes and opens in bands
      if (!cover) return; noise || snow(); const t = performance.now(), n = 20, h = i.h / n; c.save(); c.imageSmoothingEnabled = false; const f = noise[Math.floor(t / 55) % 4], roll = Math.floor(t / 14) % 107;
      for (let k = 0; k < n; k++) { if ((k * 7 % n + .5) / n > cover) continue; const sy = (k * 5.35 + Math.floor(t / 55) * 37) % 101, jerk = Math.floor(t / 90 + k) % 9 === 0 ? 10 : 0; c.fillStyle = '#39424d'; c.fillRect(0, k * h, i.w, h + .3); c.drawImage(f, 0, sy, 95, 5.35, 0, k * h, i.w, h + .3); if (jerk) { c.fillStyle = 'rgba(230,240,250,.38)'; c.fillRect(0, k * h, i.w, h * .45) } }
      if (cover === 1) { c.fillStyle = 'rgba(190,215,235,.16)'; c.fillRect(0, roll * 2, i.w, 26); const y = i.h / 2, b = Math.floor(t / 400) % 2; c.fillStyle = '#0b1119'; c.fillRect(i.w / 2 - 47, y - 17, 94, 34); c.fillStyle = b ? '#ff6a45' : '#b5452f'; c.fillRect(i.w / 2 - 47, y - 17, 4, 34); c.fillRect(i.w / 2 + 43, y - 17, 4, 34); c.font = '800 19px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#fff'; c.fillText('妨害中', i.w / 2, y + 1) } c.restore() },
    clear() { cover = 0; bar?.replaceChildren(); barS = '' }
  },
  radar: {
    model: () => keep('radar', dark),
    ent(G, e, o, dt) { const b = o.g.children[0]; b.rotation.z = .2 + Math.sin(o.age) * .04; },
    online: true, used(G, m) { const us = G.tm(m.id) === G.mt(); G.banner(us ? '味方の高性能レーダーがオンライン' : '敵の高性能レーダーがオンライン', '', us ? 'us' : 'th') },
    mini(G, c, i, big) {
      if (!big) strips(G); if (G.rep() || !run(G, 'radar', G.mt()) || jammed(G)) return; c.save(); c.fillStyle = TC[G.mt() ^ 1]; c.strokeStyle = '#0b1119'; c.lineWidth = 2.4; c.lineJoin = 'miter';
      for (const [, , m] of foes(G)) { c.save(); c.translate(i.X(m.x), i.Y(m.z)); c.rotate(-m.yaw + (i.fl > 0 ? Math.PI : 0)); c.beginPath(); c.moveTo(0, -7); c.lineTo(4.8, 5); c.lineTo(0, 2.4); c.lineTo(-4.8, 5); c.closePath(); c.stroke(); c.fill(); c.restore() } c.restore() }
  },
  flag: {
    init() { if (css) return; css = true; const s = document.createElement('style'); s.textContent = '.ksf{position:absolute;left:0;top:0;display:none;text-align:center;font-weight:800;font-size:13px;line-height:1.2;color:#fff;text-shadow:0 1px 3px #000}.ksf b{display:block;width:max-content;margin:auto;padding:3px 9px;background:var(--us);color:#101923;font-size:14px;text-shadow:none}.ksf span{display:block;width:max-content;margin:auto;padding:0 6px;background:rgba(16,25,35,.8);color:#fff}.ksf.back b{animation:ksf .35s}@keyframes ksf{40%{transform:scale(1.35)}}'; s.textContent += '.ksi{width:190px;font-size:12px;font-weight:700}.ksi div{display:flex;justify-content:space-between;margin-top:3px;padding:2px 8px;background:rgba(16,25,35,.86);border-left:4px solid #39d8ff;text-shadow:none;}.ksi .o{border-color:#ffb040}.ksi b{font-variant-numeric:tabular-nums}.ksi .low b{color:#ffb040}'; document.head.append(s) },
    model: (G, e) => { const g = keep('flag' + (e.team & 1), () => flagPole(e.team & 1)); g.children[3].material = g.children[3].material.clone(); return g },
    ent(G, e, o, dt) {
      o.g.rotation.x = 0; // e.pitch are its seconds
      const [, up, ring, wave] = o.g.children, t = o.age, k = Math.min(1, t / .55), b = 1 - (1 - k) ** 3 * Math.cos(k * 9); up.scale.y = Math.max(.02, b); if (!o.on) { o.on = 1; o.n = e.sv; G.noise(o.g.position, .8, .25, 900, 120); G.tone(180, 620, .4, .4, 'triangle', .05, o.g.position) }
      const l = up.children[1].children; for (let i = 0; i < l.length; i++) { const a = t * 5 - i * .75, s = .03 + i * .022; l[i].position.z = Math.sin(a) * s; l[i].position.y = Math.sin(a + 1) * s * .4 - i * .006; l[i].rotation.y = -Math.cos(a) * .16 } up.rotation.y = Math.atan2(G.cam.position.x - o.x, G.cam.position.z - o.z) - o.yaw; // broad side towards whoever looks
      
      const p = t * .5 % 1; wave.scale.setScalar(.25 + p * .75); wave.material.opacity = .7 * (1 - p);
      if (e.sv < o.n && !G.rep()) { G.V.burst(o.x, o.y + .6, o.z, TN[e.team & 1], 34, 5); G.tone(523, 1046, .3, .4, 'triangle', 0, o.g.position); if (o.el) G.pop(o.el, 'back') } o.n = e.sv;
      if (e.hp < (o.hp ?? 100)) { G.V.burst(o.x, o.y + 1.2, o.z, GREY, 6, 3); G.noise(o.g.position, .5, .08, 3000, 700) } o.hp = e.hp;
      if (e.team !== G.mt()) return; if (!o.el) { o.el = G.el('div', 'ksf'); o.el.append(G.el('b'), G.el('span')); G.$('#ksh').append(o.el) }
      const v = o.v ||= new THREE.Vector3(), c = G.cam; v.set(o.x, o.y + 2.75, o.z); const m = Math.round(v.distanceTo(c.position)); v.project(c); const on = v.z < 1 && Math.abs(v.x) < 1 && Math.abs(v.y) < 1; o.el.style.display = on ? 'block' : 'none'; if (!on) return; o.el.style.transform = `translate(${((v.x + 1) * innerWidth / 2).toFixed(1)}px,${((1 - v.y) * innerHeight / 2).toFixed(1)}px) translate(-50%,-50%)`; const s = `復活 あと${e.sv}回・${Math.round(e.pitch * 100)}秒`, d = m + 'm'; if (o.s !== s) o.el.children[0].textContent = o.s = s; if (o.d !== d) o.el.children[1].textContent = o.d = d },
    tick(G) { // while I am down: where shall I come back? The usual place unless I say otherwise, every time anew
      const e = !G.P.alive && G.S().phase === 'play' && G.S().mode !== 'snd' && [...G.last()?.e?.values() || []].filter(e => e.type === KI.flag.t && e.team === G.mt() && e.sv > 0).pop(), d = G.$('#rsp'); if (G.P.alive) at = 0;
      if (!e) { if (!d.hidden) d.hidden = true; if (at) { at = 0; if (!G.P.alive) G.toast('旗がなくなったので、いつもの場所から復活します') } return }
      if (d.hidden) { d.hidden = false; G.pop(d, 'in'); const { keys: k, touch: t } = G.O; [...d.querySelectorAll('button')].forEach((b, i) => { b.children[0].textContent = t ? '' : G.kn(k['g' + (i + 1)]); b.onpointerdown = ev => { ev.preventDefault(); ev.stopPropagation(); choose(G, i) } }); mark(G) }
      const s = `あと${e.sv}回・${Math.round(e.pitch * 100)}秒`, q = d.querySelector('small'); if (q.textContent !== s) q.textContent = s
    },
    key(G, a, down) { if (G.$('#rsp').hidden || !['g1', 'g2'].includes(a)) return false; if (down) choose(G, a === 'g2' ? 1 : 0); return true },
    clear(G) { at = 0; G.$('#rsp').hidden = true },
    gone(G, o) { o.el?.remove(); o.g.children[3].material.dispose() },
    msg(G, m) { if (m.k !== 'kse' || m.type !== KI.flag.t) return; const p = new THREE.Vector3(m.x, m.y + 1, m.z), e = G.kv.obj.get(m.id)?.e; if (m.why === 'shot') { end(G, m, '味方の復活旗が壊された', '敵の復活旗を壊した'); G.V.burst(p.x, p.y, p.z, TN[(e?.team ?? 0) & 1], 40, 7); G.V.burst(p.x, p.y - .6, p.z, GREY, 40, 5); G.noise(p, 1.4, .5, 2600, 120); G.tone(400, 80, .5, .5, 'square', 0, p) } else { end(G, m, m.why === 'moved' ? '' : m.why === 'used' ? '復活旗を使い切った' : '復活旗 終了'); G.tone(620, 200, .4, .35, 'triangle', 0, p) } },
    mini(G, c, i) { if (G.rep()) return; const t = G.mt(); for (const e of G.last()?.e?.values() || []) { if (e.type !== KI.flag.t || e.team !== t) continue; const x = i.X(e.x), y = i.Y(e.z); c.fillStyle = '#0b1119'; c.fillRect(x - 6, y - 11, 14.5, 15); c.fillStyle = '#fff'; c.fillRect(x - 4, y - 9, 1.6, 11); c.fillStyle = TC[t]; c.fillRect(x - 2.4, y - 9, 9, 7.5); c.fillStyle = '#0b1119'; c.font = '800 7px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(e.sv, x + 2.1, y - 5) } }
  }
};
