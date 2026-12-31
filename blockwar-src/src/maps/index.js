import stonevale from './stonevale.js';
import observatory2 from './observatory2.js';
import relay from './relay.js'; import inn from './inn.js'; import neon from './neon.js'; import rail from './rail.js'; import dome from './dome.js';
import { grey, three } from './grey.mjs'; import { p1, p2, p3 } from './lab_domes.mjs';
const K2 = [['L', -12, 3.4], ['L', 12, 3.4], ['R', -12, 3.4], ['R', 12, 3.4]], KR = K2.slice(2), COV = [[-7, -14, -3, -11], [-2.4, -12, -.6, -9.6, 1.1], [3, 11, 7, 14], [.6, 9.6, 2.4, 12, 1.1], [-9, 2, -6, 6, 1.1], [6, -6, 9, -2, 1.1], [-2, -4.4, 2, -3, 2.4], [-2, 3, 2, 4.4, 2.4], [22, -10, 24.6, -7], [24, 7, 26.6, 10], [22, -1, 25, .6, 1.1]];
import { S1, S2, S3, S4, S5 } from './five.mjs';
import { T1, T2, T3, T4, T5 } from './ten.mjs';
import { K11, K14, K15 } from './sky.mjs';
import { R1 } from './rooms.mjs';
import { PORT, PORTA, PORTC, PORT2 } from './port.mjs';
import { DIGM, DIG3M, DIG2M, AIRM, AIRM15, AIRM3 } from './proto.mjs';
export const MAPS = [
  stonevale,
  observatory2,
  AIRM3, AIRM15, AIRM, DIG3M, DIG2M, DIGM,
  PORT2, PORT, PORTA, PORTC,
  relay, inn, neon, rail, dome, // the five maps of the first app
  R1,
  K15, K11, K14,
  grey(T1, 'st6', '直線6　高い部屋と大噴水', '基本形。手前と奥は高く、真ん中だけ低い'), grey(T2, 'st7', '直線7　すき間のある噴水', '噴水のすき間から一部だけ見える。部屋の出口は1つ'), grey(T3, 'st8', '直線8　右は壁で折れる', '右の道は曲げずに、互い違いの壁で折れて進む'), grey(T4, 'st9', '直線9　真ん中をずらす', '部屋を左へずらし、右にたまり場。真ん中も曲がる'), grey(T5, 'st10', '直線10　上の道をつなぐ', '部屋と右の道を渡り廊下で結ぶ。部屋の出口は1つ'),
  grey(S1, 'st1', '直線1　噴水の基本形', '手前と奥に部屋、真ん中は噴水。右は外へ少し出っ張る'), grey(S2, 'st2', '直線2　右をくの字に', '右の道を外へ曲げ、内側に真ん中を見下ろす小屋'), grey(S3, 'st3', '直線3　大きな車で切る', '噴水の周りに大きな車を置き、奥までの射線を切る'), grey(S4, 'st4', '直線4　真ん中をずらす', '部屋を左、広場を右にずらし、真ん中の道自体を曲げる'), grey(S5, 'st5', '直線5　部屋を2階建てに', '手前と奥の部屋に2階。右は真ん中だけ低い庭になる'),
  grey(three({ left: 9, mid: 12, right: 9, links: K2 }), 'lab0', '道0　素の3本道', '同じ幅の3本。物も高低差もなし。すべての出発点'),
  grey(three({ left: 7, mid: 22, right: 9, links: K2 }), 'lab1', '道1　真ん中を広く', '道0から、真ん中の幅だけ12→22mに'),
  grey(three({ back: 5, mid: 22, right: 9, links: KR }), 'lab2', '道2　左を裏道に', '道1から、左だけ曲がった道にして真ん中と完全に区切る'),
  grey(three({ back: 5, mid: 22, right: 9, links: KR, block: COV }), 'lab3', '道3　物を置く', '道2に、遮蔽のまとまりだけを足す'),
  grey(three({ back: 5, mid: 22, right: 9, links: KR, up: 1, block: COV }), 'lab4', '道4　右を2階に', '道3から、右の道だけ2階の高さにして真ん中を見下ろす'),
  grey({ ...p1, balls: [[0, 5, -15, 12.6, 0x2fa39a]] }, 'dome1', 'ドーム案1', '初期ドームを開く（灰色の下書き）'), grey({ ...p2, balls: [[0, 5, -3, 13, 0x2fa39a]] }, 'dome2', 'ドーム案2', 'ドームが真ん中（灰色の下書き）'), grey({ ...p3, balls: [[-13, 5, -20, 12.4, 0x2fa39a]] }, 'dome3', 'ドーム案3', '右に大きなすり鉢（灰色の下書き）')];
