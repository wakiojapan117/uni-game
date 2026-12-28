// node base.mjs [map] : do killstreaks work at all with a host and a guest? Run this BEFORE changing anything, and again at the end
import { open, match, shot, w, ok, done } from './kit.mjs'; const map = process.argv[2] || 'relay', ks = ['uav', 'knife', 'warp'];
const H = await open('ホスト', { map, devA: 1, ks }), G = await open('ゲスト', { map, ks }); await match(H, G); const have = p => p.evaluate(() => __g.kv.have.join());
for (const [n, p] of [['部屋主', H], ['参加者', G]]) { await p.evaluate(() => __g.dev('ks:uav')); await w(500); ok(n + '：もらえる', await have(p) === 'uav'); await p.evaluate(() => { __g.press('Digit4', true); __g.press('Digit4', false) }); await w(600); ok(n + '：使える', await have(p) === '') }
ok('両方の画面にUAVが2機', (await Promise.all([H, G].map(p => p.evaluate(() => __g.kv.obj.size)))).every(k => k === 2));
await H.evaluate(() => { const S = __g.net.sim, [a, b] = [...S.pl.values()]; a.run = 0; a.got = []; for (let i = 0; i < 3; i++) { b.fl = 1; b.hp = 100; S.kill(b, a, false) } }); await w(500); ok('3キルでたまる', (await have(H)).includes('knife')); await shot([H, G], H, `base_${map}.jpg`); await done();
