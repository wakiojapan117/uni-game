// 公開の直前にGitHubが動かす。遊ぶ人の端末に古い絵や部品が残らないよう、?v= の番号を新しくする
// 引数：mainと比べて変わったファイル。手元で動かす必要はない
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const B = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), v = '?v=' + new Date(Date.now() + 9 * 36e5).toISOString().replace(/\D/g, '').slice(4, 12);
const put = (f, re) => { const s = fs.readFileSync(f, 'utf8'), t = s.replace(re, m => m.replace(/\?v=\d+/, v)); if (t !== s) { fs.writeFileSync(f, t); console.log(path.basename(f), v) } };
const dirs = new Set(process.argv.slice(2).map(f => f.match(/^boardgame\/img\/([^/]+)\//)?.[1]).filter(Boolean));
for (const d of dirs) for (const f of fs.readdirSync(path.join(B, 'games'))) if (f !== 'katan_win.js') put(path.join(B, 'games', f), new RegExp(`img/${d}/[^'"\`]*?\\?v=\\d+`, 'g'));
put(path.join(B, 'games', 'katan.js'), /katan_win\.js\?v=\d+/g); put(path.join(B, 'index.html'), /\?v=\d+/g);
