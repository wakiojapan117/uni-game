// Minigun and water gun in one's own hands: the change of weapon, the minigun's looks, sound and spin
import * as THREE from 'three'; import { ST } from './list.js'; import { model } from './view.js'; import { MINI, WGUN } from './arms_sim.js'; import { GUNS } from '../sim.js';
const NV = 0x2a3340, GR = 0x4a5563, LG = 0x7b8894, OR = 0xe8662a, DK = 0x171c23, BR = 0xc99a3a;
const RING = Array.from({ length: 6 }, (_, i) => [Math.cos(i / 6 * 6.2832) * .05, Math.sin(i / 6 * 6.2832) * .05]);
const barrels = () => model([...RING.map(([x, y]) => [x - .016, y - .016, -.98, .032, .032, .66, LG]), ...RING.map(([x, y]) => [x - .02, y - .02, -1, .04, .04, .05, DK]), [-.075, -.075, -.92, .15, .15, .035, NV], [-.075, -.075, -.62, .15, .15, .035, NV], [-.03, -.03, -.9, .06, .06, .6, DK]]);
const frame = () => model([[-.105, -.1, -.34, .21, .2, .34, NV], [-.115, -.06, -.3, .23, .12, .2, GR], [-.085, -.085, 0, .17, .17, .16, GR], [-.06, -.06, .16, .12, .12, .05, DK], [-.112, .03, -.26, .224, .025, .12, OR],
  [-.03, .1, -.3, .06, .1, .035, DK], [-.03, .1, -.06, .06, .1, .035, DK], [-.028, .19, -.33, .056, .045, .32, GR], [-.125, -.17, -.24, .1, .09, .16, DK], [-.05, -.17, .02, .1, .09, .06, NV], [-.055, -.3, .035, .11, .15, .055, DK],
  ...Array.from({ length: 9 }, (_, i) => { const a = i / 8; return [-.16 - .13 * Math.sin(a * 1.9), -.13 - .3 * a * a, -.2 + .03 * a, .05, .03, .11, i % 2 ? BR : 0xe0b650] })], [[-.107, -.02, -.12, .214, .02, .06, OR, 1.6]]);
const hands = c => model([[-.05, -.16, .02, .13, .06, .1, 0x3a4350], [-.06, -.36, .06, .15, .22, .12, 0x3a4350], [-.05, -.44, .16, .17, .17, .55, c], [-.075, -.4, .11, .2, .2, .1, OR], [-.155, -.075, -.27, .05, .11, .13, 0x3a4350], [-.165, -.06, -.26, .03, .03, .11, 0x596573], [-.2, -.16, -.17, .13, .13, .12, 0x3a4350], [-.225, -.2, -.08, .17, .16, .08, OR], [-.22, -.25, 0, .16, .17, .6, c]]);
let vm = null, A = null, F = null, saved = null, spin = 0, kick = 0, out = 1, whirr = 0, ang = 0; const held = new WeakMap();
const big = () => { A ||= barrels(); F ||= frame(); const g = new THREE.Group(), b = A.clone(); g.add(F.clone(), b); g.userData.b = b; return g };
const want = G => !G.P.alive ? 0 : G.kv.st & ST.armor ? MINI : G.kv.st & ST.water ? WGUN : 0;
const put = (G, a, s) => { const { P } = G; P.amm = a; P.slot = s; P.reload = P.bolt = 0; Object.assign(P, a[s]); P.draw = P.kick = P.ads = 0; P.fed = false; P.next = P.outT = G.now() + GUNS[P.gun].out; out = 1; G.hud(); G.$('#eq').style.visibility = P.gun === MINI ? 'hidden' : '' };
const shot = (G, pos, v) => { const r = .93 + Math.random() * .14; G.noise(pos, .62 * v, .07, 3000 * r, 380); G.tone(170 * r, 62, .06, .6 * v, 'square', 0, pos); G.noise(pos, .2 * v, .03, 7000, 3000, 'highpass') };
export const view = {
  arms: {
    // take the weapon of the moment, and afterwards the old ones with the rounds that were in them
    tick(G, dt) {
      const { P, K } = G, f = want(G); if (!P.alive) saved = null; if (f && P.gun !== f) { if (!P.amm?.forced) saved = { a: (Object.assign(P.amm[P.slot], { mag: P.mag, res: P.res, open: P.open }), P.amm), s: P.slot }; if (P.cook || P.wait) P.cook = P.wait = P.thr = 0; const o = { gun: f, mag: GUNS[f].mag, res: GUNS[f].res, open: false }, a = [o, o]; a.forced = true; put(G, a, 0) } else if (!f && P.alive && P.amm?.forced) { if (saved) put(G, saved.a, saved.s); saved = null; G.net()?.send({ k: 'gun', g: P.gun }) }
      const own = P.alive && P.gun === MINI && !G.rep(); if (own) K.aim = K.sprint = false; const on = own && K.fire && G.S().phase === 'play' && !G.kv.block().shoot && G.now() > P.next - 60; spin = Math.max(0, Math.min(1, spin + (on ? dt / .55 : -dt / .9))); P.spin = own ? spin : 0;
      if (own && spin > .02) { whirr -= dt; if (whirr < 0) { whirr = .05; const q = 90 + spin * 330; G.tone(q, q * 1.02, .07, .07 + .05 * spin, 'sawtooth'); G.noise(null, .05 * spin, .06, 2400, 1500, 'bandpass') } }
      const R = G.rep() ? G.RP : P, show = R.gun === MINI && (G.rep() || P.alive) && !(G.rep() ? G.kv.first('repHide') : G.kv.all.some(m => m !== view.arms && m.hideGun?.(G))), t = G.rep() ? G.tm(G.rep().id) : G.mt(); if (vm && (!show || vm.userData.t !== t)) { G.V.gc.remove(vm); if (vm.userData.t !== t) vm = null } if (!show) return;
      if (!vm) { vm = big(); vm.add(hands(t ? 0xb5452f : 0x3d5f8c)); vm.traverse(o => { o.frustumCulled = false }); vm.scale.setScalar(.8); vm.userData.t = t } if (vm.parent !== G.V.gc) G.V.gc.add(vm);
      kick *= Math.exp(-dt * 20); out = Math.max(0, out - dt * 1.7); const o = out * out * (3 - 2 * out), mv = Math.min(1, Math.hypot(R.v.x, R.v.z) / 3) * (R.gr ? 1 : .2), j = spin * .0025; ang += dt * (G.rep() ? kick > .05 ? 30 : 6 : spin * spin * 34); vm.userData.b.rotation.z = ang;
      vm.position.set(.215 + Math.sin(R.bob) * .014 * mv + R.sway[0] + (Math.random() - .5) * j, -.225 - Math.abs(Math.cos(R.bob)) * .017 * mv + R.sway[1] - o * .5 + (Math.random() - .5) * j, -.5 + kick * .03); vm.rotation.set(.055 - o * .8 + kick * .012, .1, R.sway[0] * 2 - .05, 'YXZ')
    },
    key(G, a) { const { P } = G; if (!P.alive || !P.amm?.forced) return false; return ['swap', 'g1', 'g2', 'g3'].includes(a) || P.gun === MINI && ['aim', 'nade', 'tac', 'reload', 'sprint'].includes(a) },
    hideGun: G => G.P.gun === MINI && !G.rep(), repHide2: G => G.RP.gun === MINI,
    sound(G, g, pos, id) { if (g !== MINI) return false; shot(G, pos, pos ? 1.1 : .8); if (id === G.me.id || G.rep()?.id === id) kick = Math.min(1.6, kick + 1); return true },
    man(G, m, q, id, dt) { const on = q.gun === MINI && m.alive; let h = held.get(m); if (!on) { if (h) { h.removeFromParent(); held.delete(m) } return } const D = m.o.userData, p = D.arm.visible ? D.arm : D.armP; if (!h) { h = big(); h.scale.setScalar(1.35); h.position.set(.1, -.3, -.3); held.set(m, h) } if (h.parent !== p) p.add(h); const hot = G.now() - (m.shot || -1e9) < 250; h.userData.v = (h.userData.v || 0) + ((hot ? 32 : 0) - (h.userData.v || 0)) * Math.min(1, dt * 5); h.userData.b.rotation.z += h.userData.v * dt },
    clear(G) { saved = null; spin = 0; if (vm) G.V.gc.remove(vm) }
  }
};
