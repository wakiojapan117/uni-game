// Two real browser pages (host and guest) of ../out/test.html, joined through a small server on this computer. Nothing goes to the internet.
// Uses the Chrome or Edge that is already installed. Another one: set CHROME=C:\path\to\chrome.exe
import { chromium } from 'playwright-core'; import { PeerServer } from 'peer'; import fs from 'fs'; import path from 'path'; import { fileURLToPath, pathToFileURL } from 'url';
const here = path.dirname(fileURLToPath(import.meta.url)), page = path.join(here, '..', 'out', 'test.html'); export const PICS = path.join(here, 'pics'); fs.mkdirSync(PICS, { recursive: true });
if (!fs.existsSync(page)) { console.log('NG  out/test.html がありません。先に src で node build.mjs test'); process.exit(1) }
export const PAGE = pathToFileURL(page).href, w = ms => new Promise(r => setTimeout(r, ms)); let bad = 0; export const ok = (n, v) => { if (!v) bad++; console.log(v ? 'OK ' : 'NG ', n); return !!v };
const PORT = +(process.env.PORT || 9441); PeerServer({ port: PORT, path: '/', host: '127.0.0.1' });
const args = ['--disable-features=WebRtcHideLocalIpsWithMdns', '--ignore-gpu-blocklist', ...(process.platform === 'linux' ? ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] : [])], headless = !process.env.SHOW; let br;
for (const o of process.env.CHROME ? [{ executablePath: process.env.CHROME }] : [{ channel: 'chrome' }, { channel: 'msedge' }]) try { br = await chromium.launch({ ...o, args, headless }); break } catch (e) { console.log('browser:', JSON.stringify(o), String(e.message).split('\n')[0]) }
if (!br) { console.log('NG  Chrome か Edge が見つかりません。CHROME に場所を入れてください'); process.exit(1) }
// o: settings of the game (map, mode, ks...). Drawing is stopped; pictures are drawn one by one (shot)
export async function open(name, o = {}) {
  const c = await br.newContext({ viewport: { width: 960, height: 540 } }), p = await c.newPage(); p.on('pageerror', e => { bad++; console.log('NG ', name, 'ERR', e.stack?.slice(0, 500)) });
  await p.addInitScript(([n, o, port]) => { window.PEER_OPT = { host: '127.0.0.1', port, path: '/', secure: false, config: { iceServers: [] } }; if (!localStorage.bwlab) localStorage.bwlab = localStorage.yukikaku = JSON.stringify({ name: n, bots: 0, mode: 'tdm', kv: 6, ...o }) }, [name, o, PORT]);
  await p.goto(PAGE); await p.evaluate(() => { __g.V._d = __g.V.draw; __g.V.draw = () => { }; const n = performance.now.bind(performance); let d = 0, f = 0; performance.now = () => f || n() - d; window.fz = on => { if (on) f = f || n() - d; else if (f) { d = n() - f; f = 0 } } }); return p
}
// host makes a room, guest joins, the match runs
export async function match(H, G) {
  await H.evaluate(() => document.querySelector('#make').click()); let c = null; for (let i = 0; i < 60 && !c; i++) { await w(300); c = await H.evaluate(() => __g.code) } if (!ok('部屋を作れた', c)) return done();
  await G.fill('#jc', c); await G.press('#jc', 'Enter'); let n = 0; for (let i = 0; i < 80 && n < 2; i++) { await w(300); n = await H.evaluate(() => __g.net.sim.pl.size) } if (!ok('参加者が入れた', n === 2)) return done();
  await w(800); await H.evaluate(() => document.querySelector('#start').click()); await w(7500)
}
// a picture with the letters on it; the clocks of both pages stand still meanwhile
export async function shot(all, p, file) {
  await Promise.all(all.map(q => q.evaluate(() => fz(1)))); await w(120);
  await p.evaluate(() => new Promise(r => { __g.V.draw = () => { __g.V.draw = () => { }; __g.V._d.call(__g.V); const s = document.querySelector('#c'), c = document.createElement('canvas'); c.width = innerWidth; c.height = innerHeight; __g.V._d.call(__g.V); c.getContext('2d').drawImage(s, 0, 0, c.width, c.height); const i = window.im = new Image(); i.style.cssText = 'position:fixed;inset:0;width:100%;height:100%'; i.onload = () => { s.after(i); r() }; i.src = c.toDataURL('image/jpeg', .92) } }));
  await p.screenshot({ path: path.join(PICS, file), type: 'jpeg', quality: 88, timeout: 60000 }); await p.evaluate(() => im.remove()); await Promise.all(all.map(q => q.evaluate(() => fz(0))))
}
export async function done() { console.log(bad ? bad + ' PROBLEMS' : 'ALL OK'); await br.close(); process.exit(bad ? 1 : 0) }
