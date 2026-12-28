// the selected maps of the friends' test page (node build.mjs test)
import stonevale from './stonevale.js';
import observatory2 from './observatory2.js';
import relay from './relay.js'; import { PORTC } from './port.mjs'; import { AIRM15 } from './proto.mjs';
export const MAPS = [stonevale, observatory2, { ...PORTC, name: '港町', sub: '波止場・表通り・坂の上の通り。レンガと鉄骨の港の工場街' }, relay, { ...AIRM15, sub: '建物は全部2階。ガラス越しに駐機場を撃ち下ろせる' }];
