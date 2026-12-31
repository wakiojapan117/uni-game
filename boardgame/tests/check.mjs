// 公開前の点検。npm test＝全部／npm test inka＝1つだけ／npm run show＝手で遊ぶ用に開くだけ
// PCに入っている Chrome か Edge を使う。別の物を使う時は CHROME に場所を入れる。外のサーバーにはつながない
import { chromium } from 'playwright-core'; import http from 'http'; import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const here = path.dirname(fileURLToPath(import.meta.url)), top = path.join(here, '..', '..'), PICS = path.join(here, 'pics'), only = process.argv[2]; fs.mkdirSync(PICS, { recursive: true });
let bad = 0; const w = ms => new Promise(r => setTimeout(r, ms)), ok = (n, v, x = '') => { if (!v) bad++; console.log(v ? 'OK ' : 'NG ', n, v ? '' : x); return !!v };
const MIME = { html: 'text/html;charset=utf-8', js: 'text/javascript;charset=utf-8', css: 'text/css;charset=utf-8', json: 'application/json', webp: 'image/webp', png: 'image/png', svg: 'image/svg+xml', mp3: 'audio/mpeg' };
const srv = http.createServer((q, r) => { let f = path.join(top, path.normalize(decodeURIComponent(q.url.split('?')[0]))); if (!f.startsWith(top)) { r.writeHead(403); return r.end() } if (f.endsWith(path.sep)) f += 'index.html'; fs.readFile(f, (e, d) => { r.writeHead(e ? 404 : 200, { 'content-type': MIME[f.split('.').pop()] || 'application/octet-stream', 'cache-control': 'no-store' }); r.end(e ? '' : d) }) });
await new Promise(r => srv.listen(+(process.env.PORT || 0), '127.0.0.1', r)); const BASE = `http://127.0.0.1:${srv.address().port}`, URL_ = BASE + '/boardgame/';
if (only === 'show') console.log('この画面で遊べます（止める時は Ctrl+C）：', URL_);
else {
const args = process.platform === 'linux' ? ['--no-sandbox'] : []; let br;
for (const o of process.env.CHROME ? [{ executablePath: process.env.CHROME }] : [{ channel: 'chrome' }, { channel: 'msedge' }]) try { br = await chromium.launch({ ...o, args }); break } catch (e) { console.log('browser:', JSON.stringify(o), String(e.message).split('\n')[0]) }
if (!br) { console.log('NG  Chrome か Edge が見つかりません。CHROME に場所を入れてください'); process.exit(1) }
const ctx = async o => { const c = await br.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 }); await c.route(u => !u.href.startsWith(BASE), r => r.abort()); await c.addInitScript(o => Object.assign(window, o), o); return c };
const page = async (c, n) => { const p = await c.newPage(); p.on('pageerror', e => ok(n + '：エラーなし', false, e.stack?.slice(0, 400))); p.on('response', r => { if (r.status() >= 400) ok('ファイルがある', false, r.url()) }); await p.goto(URL_); await p.waitForFunction(() => window.SEA && SEA.G.length > 0); return p };
const over = (p, id, ms) => p.waitForFunction(i => SEA.err || SEA.last?.id === i, id, { timeout: ms }).then(() => p.evaluate(() => SEA.err ? String(SEA.err.stack || SEA.err) : '')).catch(() => '時間内に終わりませんでした');

// 1. CPUだけで最後まで進むか（人が話して進めるワドウルフは、開くかだけ）
const c1 = await ctx({ SEA_AUTO: true }), p1 = await page(c1, '自動'), all = (await p1.evaluate(() => SEA.G.map(g => [g.id, g.name, !!g.noCpu]))).filter(g => !only || g[0] === only);
if (!all.length) ok('ゲームの名前', false, only + ' はありません');
for (const [id, name, no] of all) { await p1.evaluate(([i, no]) => { SEA.err = null; const d = SEA.G.find(g => g.id === i); SEA.open(d, no ? { n: d.min, loc: d.min } : {}) }, [id, no]);
  if (no) { await w(1200); const e = await p1.evaluate(() => SEA.err ? String(SEA.err) : ''); ok(name + '：開く', !e, e) } else { const e = await over(p1, id, 90000); ok(name + '：最後まで進む', !e, e) } }

// 2. イーンカの秘宝：5枚とも読めて、大きさが同じで、大小どちらの表示も写真に残す
if (!only || only === 'inka') { const p = await page(await ctx({}), '秘宝'), v = await p.evaluate(async () => {
    const one = n => new Promise(r => { const i = new Image(); i.onload = () => r([i.naturalWidth, i.naturalHeight]); i.onerror = () => r(null); i.src = `img/inka/${n}.webp?t=${Date.now()}` }), s = []; for (let i = 0; i < 5; i++) s.push(await one('cr' + i));
    const row = (px, gap) => `<div style="display:flex;gap:${gap}px;margin:14px">${[0, 1, 2, 3, 4].map(i => `<img src="img/inka/cr${i}.webp" style="width:${px}px">`).join('')}</div>`; const d = document.createElement('div'); d.id = 'chk'; d.style.cssText = 'position:fixed;inset:0;z-index:9999;background:#eaf0f6'; d.innerHTML = row(306, 0) + row(62, 8) + row(37, 8); document.body.append(d); await Promise.all([...d.querySelectorAll('img')].map(i => i.decode().catch(() => 0))); return s });
  ok('秘宝の絵5枚が408×408', v.every(x => x && x[0] === 408 && x[1] === 408), JSON.stringify(v)); await p.setViewportSize({ width: 1570, height: 500 }); await p.screenshot({ path: path.join(PICS, '秘宝_大きい札と小さい札.png') });
  // 実際の対戦で秘宝が出た瞬間
  await p.setViewportSize({ width: 390, height: 844 }); await p.evaluate(() => { document.getElementById('chk').remove(); SEA.open(SEA.G.find(g => g.id === 'inka'), { n: 5, rel: 5 }) }); let seen = false;
  for (let i = 0; i < 900 && !seen; i++) { await w(100); seen = await p.evaluate(() => { const g = [...document.querySelectorAll('.inka-act .btn')].find(b => /潜る|次の回/.test(b.textContent)); const s = /秘宝「/.test(document.querySelector('.inka-msg')?.textContent || ''); if (!s && g) g.click(); return s }) }
  ok('対戦中に秘宝が出る', seen); await w(500); await p.screenshot({ path: path.join(PICS, '秘宝_対戦画面.png') }); await p.context().close() }

// 3. 部屋：2画面でつないで最後まで進め、結果が同じか
for (const [id, name, no] of all.filter(g => ['inka', only].includes(g[0]))) { if (no) continue; const c = await ctx({ SEA_AUTO: true, SEA_FAKE: true }), A = await page(c, '部屋主'), B = await page(c, '参加者'), code = await A.evaluate(() => NET.create('ぬし'));
  if (!ok('部屋を作れた', code)) break; await B.evaluate(k => NET.enter(k, 'とも'), code); const two = await A.waitForFunction(() => NET.roster.filter(p => p.on).length === 2, null, { timeout: 15000 }).then(() => true, () => false); if (!ok('参加者が入れた', two)) break;
  await A.evaluate(i => SEA.go(SEA.G.find(g => g.id === i), { lv: 2 }), id); const [a, b] = await Promise.all([over(A, id, 120000), over(B, id, 120000)]); ok(name + '：2画面とも最後まで進む', !a && !b, a || b);
  const res = p => p.evaluate(() => JSON.stringify((SEA.last?.rows || []).map(r => [r.seat, r.score, r.rank]).sort())), [x, y] = [await res(A), await res(B)]; ok(name + '：2画面の結果が同じ', x === y && x !== '[]', x + ' / ' + y); await c.close() }
console.log(bad ? bad + ' 件の問題' : 'ALL OK'); await br.close(); process.exit(bad ? 1 : 0)
}
