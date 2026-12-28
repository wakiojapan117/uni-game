# BLOCK WAR killstreaks: how to add one
Browser FPS (three.js, PeerJS). The host's tab runs `Sim` (../sim.js): it decides everything. Every tab (host's too) only draws (../main.js, ../view.js). Never let a guest decide a hit.
READ FIRST: list.js, sim.js, view.js of this folder (short), then grep what you need in ../sim.js, ../main.js, ../map.js, ../view.js.

Your files: `<group>_sim.js` (`export const sim = { id: {...} }`) and `<group>.js` (`export const view = { id: {...} }`).

## sim object (K = Streaks instance, K.S = Sim, K.t = ms, S.t same clock). All optional but use
- use(K, p, m): player p uses it. m = what the client sent (untrusted: check Number.isFinite, ranges). return false = refused, the streak is kept.
- ctrl(K, p, m): control messages from kv.ctrl(id, {...}).
- tick(K, dt), reset(K) (new round: forget everything), born(K, p), died(K, q, p, src).
- dmg(K, q, p, n, src): return changed damage to q. power(K, p, n): changed power of p's bullets. unseen(K, q, p): true = bot p cannot see q. spawnAt(K, p): {x,y,z,yaw} or null.
- entities: K.add(id, p, {...}) / K.del(e). hit(K,e,p,n), dead(K,e,p), end(K,e) when `until` passes. Enemy bullets hit entities unless hard:false.
- states: K.set(p, ST.xxx, ms, sv). ST.stun/stop/warp lock walking+shooting (host enforced). K.has(p, bit).
- K.foes(team), K.tell(p, msg), K.say(msg) (message names must start with 'ks', arrive in view.msg(G, m)), K.hurt(q, by, n, id), K.boom(at, by, id, {r, full, dmg}), K.tp(p, x, y, z, yaw).
- Kills made with K.hurt/K.boom do not count for the next streak (src).
## view object (G = api; G.kv = KsView, G.P me, G.men Map(id -> {o: three group, x,y,z,yaw,alive,team}), G.V.s scene, G.cam camera, G.srv() server ms, G.S() match state, G.mt() my team, G.tm(id) team, G.last() newest snapshot, G.noise/tone sounds, G.O settings, G.rep() kill camera running or null)
- start(G): the key was pressed; call G.kv.send(id, {...}) now or later (without start it is sent at once). used(G, m): everybody is told that m.id used it.
- model(G, e) -> three object, ent(G, e, o, dt) every frame (o.g object, o.x/y/z/yaw smoothed, o.age s), gone(G, o).
- tick(G, dt), msg(G, m), clear(G) (new round / left: remove everything), man(G, m, q, id, dt): each other player each frame (q.st bits, q.sv). m.o.userData has body, up, head, arm, armP, lL, lR groups. Undo what you changed when the state ends (also when he is dead).
- block(G) -> {move, shoot, look, freeze}; speed(G) factor; cam(G, cam, dt): place the camera, return field of view (horizontal deg) or true, falsy = normal; hideGun(G); look(G, dx, dy) / key(G, action, down): true = eaten; busy(G): other streaks cannot start.
- filter(G): CSS filter string for the 3D canvas (cheap). mini(G, c, i, big): draw on the minimap (i.X(x), i.Y(z) map metres -> pixels, i.w, i.h) after it was drawn; big = on the choosing map.
- sound(G, gun, pos, id) / tracer(G, a, b, id): true = I did the shot sound / tracer myself. quiet: true = the enemy is not told by a message.
- G.kv.st / G.kv.sv: my own states. G.kv.open(title, (x, z) => {...}) lets the player choose a place on a large map.
- model helpers: `model(boxes, litBoxes)` in view.js: [x, y, z, w, h, d, colour, glow], metres, corner coordinates, front = -z.
- HUD: put your own elements in #ksh (absolute, no pointer events). Add CSS by a <style> element from init(G).

## Rules
- Style: original designs made of boxes, colours of the game (navy 0x20252d, grey 0x59636f, white 0xe6edf4, orange 0xe8662a, teal 0x1f8f96, cyan 0x39d8ff). No snow theme. Every action has a sound and a small movement (start, running, end). Readable at a glance. This is a first version: working and clear beats perfect.
- UI words in short plain Japanese. Code comments sparse, in English.
- Performance: no per-frame allocation of geometry or materials, share geometries, no real lights, no full-screen render passes. Must work with 12 players.
- Kill camera (G.rep()) shows old snapshots: entities and states come from them automatically; hide your own HUD during it.
- Several maps with floors above each other (relay, portC, wide airport...). Use rayMap / touching / solids / S.clear and nav helpers, never assume y = 0. BX, BZ are half sizes of the map.
- Snow map etc. have a roof test: rayMap({x,y,z},{x:0,y:1,z:0}, 60) >= 60 means open sky.
- Edit ONLY your two files. If the shared files need a change, make it as small as possible in your copy and report the exact old and new text.

## Test
From the folder with package.json: `npm install` once, `cd src && node build.mjs test` (-> ../out/test.html), then `cd ../tests` and `node base.mjs relay`, `node dance.mjs <number> relay` (or portC). Two real pages (host, guest) in the installed Chrome or Edge; pictures land in tests/pics. Write your own test with tests/kit.mjs.
`__g.dev('ks:<id>')` gives a streak (guests need devA: 1 on the host). Digit4-6 use the chosen three, in the order of list.js, Digit7 the others. `__g.net.sim` on the host is the Sim. The match starts with 3.5 s of countdown; new players are protected for 3 s (q.prot).

## The throwing knife (joke_sim.js, joke.js)
sv / kind: 1 breakdance, 2 photo, 3 muscles, 4 robot, 5 star of the day (broadcast). Next free: 6. A pose is 28 numbers in degrees in the array T (list above FN in joke.js); pose() smooths, places the lowest part on the floor and undoes everything.
Host-only draw: dance() in joke_sim.js. `K.mod.knife.force = n` always gives n (tests). Weapons held for a while: arms_sim.js, arms.js.

## Guns with flying shots (bolts_sim.js, bolts.js, bolts_model.js)
GUNS 6 = blade launcher, 7 = ballistic knife (sim.js). track() gives the whole way of a shot from its start; every PC works it out alone, the host only says who is hit (kswf start, kswe end, kswl slash, kswp blade picked up, kswr news of the draw). Choice 9 (LUCK) = random: Sim.draw() at every spawn, chances opt.rH / opt.rL. Guns 5 and 6 can be held only if p.lucky says so. A stuck blade is an entity of type 100 (XT in list.js). Test: tests/guns.mjs.

## The magazine (mag_sim.js, mag.js, mag_pose.js, mag_art.js)
A trap: ST.stun with sv 20 (READ). The host picks the first enemy within opt.gR metres who can see it, walks him up to it and lets him go after opt.gT seconds. The pose is number 20 in FN of joke.js, so it never comes up in the draw of the dances (NDANCE). Test: tests/mag.mjs.
