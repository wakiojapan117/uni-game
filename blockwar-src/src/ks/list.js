// Killstreaks: names and prices. The order is the number that goes over the line (entity type, kill source), so only add at the end
export const KS = [
  ['uav', '偵察ドローン', 3, '一定時間、敵の位置が味方全員のミニマップに出る'], ['jam', 'レーダー妨害', 4, '20秒間、敵チームのミニマップを砂嵐にする'], ['radar', '高性能レーダー', 8, '一定時間、敵の位置と向きが味方全員に分かる'], ['flag', '前線復活旗', 5, '置いた旗から味方が復活できる'],
  ['rc', '自爆ラジコン', 4, '小さい車を運転して、敵の足元で爆発させる'], ['missile', '誘導ミサイル', 6, '上から見ながら、ミサイルを敵へ導く'], ['heli', '攻撃ヘリ', 9, '30秒間、空から屋外の敵を撃つ'],
  ['armor', '重装アーマー', 8, '30秒間、とても固い重装兵になり、ミニガンを持つ'], ['crate', '荷物に変身', 4, '10秒間、荷物そっくりに化ける'], ['cloak', '光学迷彩', 5, '少しの間、体が透けて縁だけゆらぐ'], ['warp', '瞬間移動', 5, '地図で選んだ場所へ扉を通って移動する'],
  ['ink', '墨の壁', 3, '通り抜けた敵の視界が暗く白黒になる'], ['stop', '時間停止', 15, '敵全員の時間を止める'], ['water', '強制水鉄砲', 10, '敵全員が弱い水鉄砲に持ち替えさせられる'], ['knife', '投げナイフ', 3, '当たった敵が踊り出す'], ['mag', '読みかけの雑誌', 4, '床に置く罠。近づいた敵がしゃがみ込んで見入ってしまう']
].map(([id, n, need, d], t) => ({ id, n, need, d, t })), KI = Object.fromEntries(KS.map(k => [k.id, k])), src = id => -10 - KI[id].t, ofSrc = g => g <= -10 ? KS[-10 - g] : null;
// things in the world that belong to no streak
export const XT = { blade: { id: 'blade', n: '刃', t: 100 } }, kindOf = t => KS[t]?.id || Object.keys(XT).find(k => XT[k].t === t);
// what a player is under, sent with every position. "sv" is one free number beside it (which dance, which crate)
export const ST = { cloak: 1, crate: 2, stun: 4, armor: 8, warp: 16, ink: 32, water: 64, stop: 128 };
export const DEFKS = ['uav', 'knife', 'warp'];
