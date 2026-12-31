// Skins of the guns: 0 as it was / 1 A worn paint / 2 B precise metal / 3 C wood and black iron / 4 D like a real gun, black / 5 E like a real gun, in the gun's own colours.
// dress() takes a finished gun, sorts its boxes by colour into kinds of material, and gives all of them one shader: chips at the edges, scratches, carbon, grain, rust. D and E also have other boxes (REAL).
// Nothing moves: hands, sights, magazine, bolt and muzzle stay where they were. After a change of looks draw the small pictures again: node gunpics.mjs
import * as THREE from 'three'; import { blocky } from './view.js';
export const GSKINS = [['元のまま', 'いままでの色だけの銃'], ['A 使い込んだ塗装', '塗装が角から欠けて、下の鉄が見える'], ['B 精密な金属', 'きれいな塗装、炭素繊維、色付きアルミ'], ['C 木と黒鉄', '木目と、さびた黒い鉄、真ちゅう'], ['D 実銃・黒', '形も実銃寄り。すり減った黒'], ['E 実銃・元の色', '形も実銃寄り。その銃の色を残す']];
const SG = .0047, PT = 0xcfd6dd, DK = 0x2b3038, TE = 0x1f8f96, OR = 0xe8662a, ST = 0xaab4c0, GRIP = 0x3a4253, PAD = 0x101214, PLAIN = 6;
const teeth = (x, y, z0, z1, w, h, c, s = 4) => Array.from({ length: Math.floor((z1 - z0) / s) + 1 }, (_, i) => [x, y, z0 + i * s, w, h, 2.2, c]), two = l => l.flatMap(b => [b, [61 - b[0] - b[3], ...b.slice(1)]]);
// kind of a box by its colour: 0 paint, 1 dark part, 2 bare steel, 3 colour accent, 4 grip, 5 rubber pad, 6 leave as it is
const KIND = [{ 0x3a5168: 0, 0x20252d: 1, 0x39424f: 1, 0xe8662a: 3 }, { 0x46536a: 0, 0x20242c: 1, 0x20252d: 1, 0x39424f: 1, 0x39d8ff: 3 }, { 0x4a5462: 1 }, { 0x3a4252: 1 }], ALL = { [PT]: 0, [DK]: 1, [TE]: 3, [ST]: 2, 0x6d7886: 2, 0xaebac8: 2, 0x8c98a8: 2, 0x59636f: 2, 0x20252d: 1, [GRIP]: 4, [PAD]: 5 };
// colours of the kinds for every gun: paint, dark, steel, accent, grip, pad
const CO = [[0x4d687e, 0xd8602c], [0x4a586f, 0x2fa9cc], [0xd2cdbf, 0x1c8f8b], [0xd2cdbf, 0x1c8f8b]], CLEAN = [0x587590, 0x73819a, 0xe4e4e0, 0xe4e4e0];
const pal = (g, k) => [, [CO[g][0], 0x34373c, 0x8b929b, CO[g][1], 0x3a3d42, 0x33363b], [CLEAN[g], 0x24262b, 0xaab2bd, CO[g][1], 0x363940, 0x303338], [0x9c6334, 0x33353b, 0x6e727a, 0xb39a55, 0x383b40, 0x313439], [0x55575b, 0x46484c, 0x74787e, CO[g][1], 0x404246, 0x36383b], [CO[g][0], 0x37393d, 0x878d95, CO[g][1], 0x37393d, 0x303235]][k];
// ---- the boxes of D and E
const REAL = [
  () => [[26, 36, 30, 9, 5, 40, 0x20252d], [26, 30, 30, 9, 6, 40, 0x3a5168], [27, 41, 28, 7, 1.1, 68, 0x20252d], ...teeth(26.6, 42, 28, 94, 7.8, 1, 0x20252d), // receiver, long rail
    [27.4, 34.6, 70, 6.2, 5, 26, ST], [25, 38.4, 70, 11, 2.6, 26, 0x3a5168], [25, 33, 70, 11, 2.2, 26, 0x3a5168], ...[70, 76, 82, 88, 93.6].map(z => [25, 35, z, 11, 3.6, 2.4, 0x3a5168]), [24.7, 32.8, 91.6, 11.6, 8.3, 1.3, OR], ...teeth(28, 32, 89, 94, 5, 1, 0x20252d),
    [28.4, 35, 96, 4.2, 4.2, 20, 0x20252d], [27.7, 34.6, 100, 5.6, 6.2, 4, 0x20252d], [29.3, 40.4, 96, 2.4, 1.4, 6, ST], [27.4, 34.2, 114, 6.2, 5.8, 1.6, 0x20252d], [27.4, 34.2, 119, 6.2, 5.8, 1.4, 0x20252d], [27.4, 34.2, 123.4, 6.2, 5.8, 1.6, 0x20252d], [27.4, 38.7, 114, 6.2, 1.3, 11, 0x20252d], [27.4, 34.2, 114, 6.2, 1.3, 11, 0x20252d], [28.8, 35.6, 115, 3.4, 3, 9, ST],
    [28, 33, 12, 5, 5, 19, 0x20252d], ...[17, 20.5, 24, 27.5].map(z => [27.7, 32.7, z, 5.6, 5.6, 1, 0x20252d]), [27, 31.6, 8, 7, 7.4, 9, 0x3a5168], [28, 28, 8, 5, 3.8, 6, 0x3a5168], [28, 25.4, 8, 5, 3, 3.4, 0x3a5168], [27, 24.6, 6, 7, 15.4, 2.6, 0x20252d], [26.4, 24, 3.6, 8.2, 16.6, 2.8, PAD],
    [27, 16, 34, 7, 14.4, 8, GRIP], [26.6, 15, 33.6, 7.8, 1.5, 8.8, 0x20252d], [29.2, 24.4, 42, 2.6, 1, 10, 0x20252d], [29.8, 25.6, 45, 1.4, 4.6, 1.5, ST], [26.4, 27.6, 50.6, 8.2, 2.6, 12.8, 0x3a5168], ...two([[25.3, 32.4, 47, .8, 2.6, 11, OR]]),
    [27, 12, 52, 7, 19, 10, 0x20252d], [26.7, 11.6, 51.7, 7.6, 2.6, 10.6, OR]],
  () => [[25, 35, 34, 11, 6, 34, 0x20242c], [25, 28, 34, 11, 7, 34, 0x46536a], [26, 41, 34, 9, 1.1, 50, 0x20242c], ...teeth(26, 42, 34, 82, 9, 1, 0x20242c),
    [27.4, 31.6, 68, 6.2, 6, 18, ST], [25.6, 36.6, 68, 9.8, 4.4, 18, 0x46536a], [25.6, 30, 68, 9.8, 2.6, 18, 0x46536a], ...[68, 73, 78, 83.4].map(z => [25.6, 32.4, z, 9.8, 4.4, 2.6, 0x46536a]), [25.3, 29.8, 81.2, 10.4, 11.3, 1.2, 0x39d8ff], [28.2, 32.6, 86, 4.6, 4.6, 3, 0x20242c], [28.8, 33.2, 86, 3.4, 3.4, 4.6, ST],
    ...two([[24.3, 36.2, 38, .8, 1.6, 26, 0x39d8ff]]), [27, 8, 46, 7, 21, 9, 0x20242c], [26, 16, 45.8, 9, 2, 9.4, 0x39d8ff], [26.4, 25.6, 44.6, 8.2, 3, 11.8, 0x46536a], [29.2, 23.4, 36, 2.6, 1, 9, 0x20242c], [29.8, 24.4, 41.4, 1.4, 4, 1.4, ST],
    [27, 14, 34, 7, 15, 8, GRIP], [26.6, 13, 33.6, 7.8, 1.5, 8.8, 0x20242c], [28, 34, 14, 2, 3, 22, ST], [32, 34, 14, 2, 3, 22, ST], [27, 33, 27, 7, 5, 4, 0x20242c], [27, 26, 13, 7, 14, 2.6, 0x20242c], [26.4, 25.4, 10.2, 8.2, 15.2, 3, PAD]],
  () => [[26, 36, 26, 9, 5, 48, DK], [26, 30, 26, 9, 6, 48, PT], [27, 41, 26, 7, 1.1, 76, DK], ...teeth(26.6, 42, 26, 100, 7.8, 1, DK), // upper and lower receiver, rail over the whole length
    [28.2, 34.6, 74, 4.6, 5, 28, ST], [26.4, 38.2, 74, 8.2, 2.8, 28, PT], [26.4, 33, 74, 8.2, 2.2, 28, PT], ...[74, 80, 86, 92, 98].map(z => [26.4, 35, z, 8.2, 3.4, 2.4, PT]), [26.1, 32.8, 100.8, 8.8, 8.3, 1.4, TE], // fore-end with windows
    [27.4, 34, 102, 6.2, 6.2, 12, DK], [27.2, 33.8, 107, 6.6, 6.6, 1.6, TE], [27.8, 34.4, 114, 5.4, 5.4, 3.2, ST], [28.4, 35, 117, 4.2, 4.2, 18, DK], // barrel
    ...[134, 139.2, 144.4].map(z => [27.4, 34, z, 6.2, 6.2, 1.6, DK]), [27.4, 38.8, 134, 6.2, 1.4, 12, DK], [27.4, 34, 134, 6.2, 1.4, 12, DK], [28.9, 35.5, 135, 3.2, 3.2, 10, ST], // brake with holes
    [28, 30.6, 90, 5, 2.6, 8, DK], ...two([[25.8, 29.2, 92, 2, 2, 20, DK], [26.2, 29.6, 112, 1.2, 1.2, 11, ST], [25.6, 28.9, 122, 2.4, 2.6, 2.8, DK]]), // folded bipod
    [26.4, 27.4, 48.4, 8.2, 2.8, 15.4, PT], [27, 18, 50, 7, 12, 12, DK], [29.2, 24.4, 41.6, 2.6, 1, 8, DK], [29.8, 25.4, 44.4, 1.4, 4.8, 1.5, ST], [27, 16, 34, 7, 14.4, 8, GRIP], [26.6, 15, 33.6, 7.8, 1.5, 8.8, DK], ...[18, 21, 24, 27].map(y => [27.6, y, 33.2, 5.8, 1.7, 1, GRIP]),
    [26.6, 29.6, 20, 7.8, 8, 6.2, PT], [27.6, 33.2, 6, 5.8, 4.4, 14.4, DK], ...two([[27.2, 35, 9, .5, 1.2, 9, TE]]), [28.2, 27.8, 16, 4.6, 3.4, 5.4, PT], [28.2, 25.8, 11.6, 4.6, 3.2, 5.6, PT], [28.2, 23.8, 7, 4.6, 3.2, 6, PT], [29.7, 26.6, 9.4, 1.6, 6.8, 1.6, ST], [27.2, 22.4, 4.6, 6.6, 16.6, 2.6, DK], [26.5, 21.8, 2, 8, 17.8, 2.8, PAD]], // open stock
  l => [...l, ...teeth(28, 31.2, 55, 62, 5, 1, DK, 3.4), [28.4, 33.6, 65.6, 4.2, 3, 1.2, ST]]];
const REALSLIDE = [62.4, 64.3, 66.2].map(z => [26.8, 38, z, 7.4, 4, .9, 0x8c98a8]);
export const magPlate = k => k === 4 ? [26.8, 26, 59, .3, 2.6, 1.6, TE] : [26.8, 19, 51, .3, 8, 10, TE]; // the coloured plate on the sniper's magazine
export const gunBoxes = (g, k, l) => !k ? l : g === 3 ? (k > 3 ? REAL[3](l) : l).map(b => b[1] === 13 && b[4] === 20 ? [...b.slice(0, 6), GRIP] : b) : k > 3 ? REAL[g](l).map(b => k === 4 && g < 3 && b[6] === [OR, 0x39d8ff, TE][g] && b[2] > 60 ? [...b.slice(0, 6), DK] : b) : l.map(b => b[2] === 34 && b[3] === 7 && b[4] === 15 ? [...b.slice(0, 6), GRIP] : b[0] === 26 && b[2] < 12 ? [...b.slice(0, 6), PAD] : b);
export const slideBoxes = (k, l) => k > 3 ? [...l, ...REALSLIDE] : l;
// ---- one picture with the prints: words, screws, slots, ribs
const AW = 1024, AH = 1024, SPOT = {}; let atlas, noise;
const PRINT = { screw: [64, 64, (c, w) => { const a = (r, f) => { c.beginPath(); c.arc(w / 2, w / 2, r, 0, 7); c.fillStyle = f; c.fill() }; a(31, 'rgba(0,0,0,.55)'); a(26, '#5a5f66'); a(24, '#33363b'); c.beginPath(); for (let i = 0; i < 6; i++) c.lineTo(32 + 13 * Math.cos(i * 1.0472), 32 + 13 * Math.sin(i * 1.0472)); c.fillStyle = '#07080a'; c.fill(); c.beginPath(); c.arc(32, 32, 25, 3.5, 5.2); c.lineWidth = 3; c.strokeStyle = 'rgba(255,255,255,.35)'; c.stroke() }],
  slot: [192, 64, (c, w, h) => { const r = (x, y, a, b, q, f) => { c.beginPath(); c.roundRect(x, y, a, b, q); c.fillStyle = f; c.fill() }; r(0, 0, w, h, 30, 'rgba(0,0,0,.35)'); r(4, 5, w - 8, h - 8, 27, 'rgba(255,255,255,.22)'); r(4, 3, w - 8, h - 9, 26, '#0c0d10'); r(14, 34, w - 28, 16, 8, '#25282d') }],
  ribs: [256, 128, (c, w, h) => { for (let x = 6; x < w - 8; x += 21) { c.fillStyle = 'rgba(0,0,0,.62)'; c.fillRect(x, 0, 9, h); c.fillStyle = 'rgba(255,255,255,.28)'; c.fillRect(x + 9, 0, 3, h) } }],
  lines: [128, 256, (c, w, h) => { for (let y = 8; y < h - 8; y += 24) { c.fillStyle = 'rgba(0,0,0,.6)'; c.fillRect(0, y, w, 10); c.fillStyle = 'rgba(255,255,255,.18)'; c.fillRect(0, y + 10, w, 4) } }],
  seam: [256, 12, (c, w, h) => { c.fillStyle = 'rgba(0,0,0,.6)'; c.fillRect(0, 0, w, 6); c.fillStyle = 'rgba(255,255,255,.25)'; c.fillRect(0, 7, w, 4) }] };
const word = (t, w, s = 40, sp = 2) => [w, 48, (c, W, h, k) => { c.font = `700 ${s}px "Roboto Mono","DejaVu Sans Mono",Consolas,monospace`; c.letterSpacing = sp + 'px'; c.textBaseline = 'middle'; c.fillStyle = k; c.fillText(t, 4, 26, W - 8) }];
const WORDS = { n0: word('BLOCK WAR  AR-07', 400), n1: word('BLOCK WAR  SM-12', 400), n2: word('BLOCK WAR  SB-03', 400), w0: word('ASSAULT RIFLE', 250, 28), w1: word('SUBMACHINE GUN', 250, 28), w2: word('PRECISION RIFLE', 250, 28), w3: word('SIDE ARM', 170, 28), cal: word('4-20x50', 170, 32), dial: [64, 200, (c, w, h, k) => { c.font = '700 30px "DejaVu Sans Mono",Consolas,monospace'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = k; ['20', '16', '12', '8', '4'].forEach((t, i) => c.fillText(t, 32, 20 + i * 40)); c.textAlign = 'left' }], safe: word('SAFE  FIRE', 200, 28) };
function sheet() { if (atlas) return atlas; const cv = document.createElement('canvas'); cv.width = AW; cv.height = AH; const c = cv.getContext('2d'); let x = 4, y = 4, row = 0; const put = (n, [w, h, f], k) => { if (x + w + 8 > AW) { x = 4; y += row + 8; row = 0 } c.save(); c.translate(x, y); f(c, w, h, k); c.restore(); SPOT[n] = [x / AW, 1 - (y + h) / AH, (x + w) / AW, 1 - y / AH]; x += w + 8; row = Math.max(row, h) };
  for (const n of ['ribs', 'lines']) put(n, PRINT[n]); put('dialk', WORDS.dial, '#23262b'); put('dialw', WORDS.dial, '#c9ced4'); for (const n of ['screw', 'slot', 'seam']) put(n, PRINT[n]); for (const n in WORDS) if (n !== 'dial') { put(n + 'k', WORDS[n], '#2a2d32'); put(n + 'w', WORDS[n], '#d4d8dd') }
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; t.userData = { keep: 1 }; return atlas = new THREE.MeshStandardMaterial({ map: t, transparent: true, depthWrite: false, roughness: .6, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }) }
// red: clouds, green: grain, blue: scratches, alpha: long fibres. Repeats without a seam
function cloud() { if (noise) return noise; const n = 256, d = new Uint8Array(n * n * 4), h = (x, y, s) => { const a = Math.sin(x * 127.1 + y * 311.7 + s * 74.7) * 43758.5453; return a - Math.floor(a) }, v = (x, y, mx, my, s) => { const i = Math.floor(x), j = Math.floor(y), q = t => t * t * (3 - 2 * t), a = q(x - i), b = q(y - j), m = (p, k) => h(p % mx, k % my, s); return (m(i, j) * (1 - a) + m(i + 1, j) * a) * (1 - b) + (m(i, j + 1) * (1 - a) + m(i + 1, j + 1) * a) * b };
  const cv = document.createElement('canvas'); cv.width = cv.height = n; const c = cv.getContext('2d', { willReadFrequently: true }); c.fillStyle = '#000'; c.fillRect(0, 0, n, n); for (let i = 0; i < 120; i++) { const x = h(i, 1, 9) * n, y = h(i, 2, 9) * n, a = (h(i, 3, 9) - .5) * 2.2 + (h(i, 7, 9) < .3 ? 1.57 : 0), l = 6 + h(i, 4, 9) ** 3 * 90; c.strokeStyle = `rgba(255,255,255,${.25 + .75 * h(i, 5, 9)})`; c.lineWidth = .7 + h(i, 6, 9) * .7; for (const ox of [-n, 0, n]) for (const oy of [-n, 0, n]) { c.beginPath(); c.moveTo(x + ox, y + oy); c.lineTo(x + ox + Math.cos(a) * l, y + oy + Math.sin(a) * l); c.stroke() } } const S = c.getImageData(0, 0, n, n).data;
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const o = (y * n + x) * 4, u = x / n, w = y / n; let f = 0; for (let k = 0, a = .5, m = 6; k < 5; k++, a *= .55, m *= 2) f += a * v(u * m, w * m, m, m, k); let r = 0; for (let k = 0, a = .5, m = 24; k < 3; k++, a *= .6, m *= 2) r += a * v(u * (3 << k), w * m, 3 << k, m, 20 + k); d[o] = Math.max(0, Math.min(255, (f / 1.05 - .5) * 420 + 128)); d[o + 1] = 255 * (v(u * 128, w * 128, 128, 128, 40) * .6 + h(x, y, 41) * .4); d[o + 2] = S[o]; d[o + 3] = 255 * r / .98 }
  noise = new THREE.DataTexture(d, n, n); noise.wrapS = noise.wrapT = THREE.RepeatWrapping; noise.magFilter = THREE.LinearFilter; noise.minFilter = THREE.LinearMipmapLinearFilter; noise.generateMipmaps = true; noise.anisotropy = 4; noise.needsUpdate = true; return noise }
// ---- the shader. fe: place on the face and its size, in gun voxels; mi: kind
const HEAD = `varying vec4 vFe;varying float vMi;uniform sampler2D nT;float gRo,gSp;vec2 gB;`, BODY = `
{ vec3 P=vC/${SG.toFixed(4)},a=abs(vNn); vec2 q=a.z>.8?P.xy+3.:a.x>a.y?P.zy:P.zx+vec2(0.,17.); float mi=floor(vMi+.5); gRo=.8;gSp=0.;gB=vec2(0.);
 if(mi<5.5){ float e=max(0.,min(min(vFe.x,vFe.z-vFe.x),min(vFe.y,vFe.w-vFe.y))),fw=max(fwidth(q.x),fwidth(q.y)),near=1.-smoothstep(.12,.5,fw);
  vec4 A=texture2D(nT,q/46.),B=texture2D(nT,q.yx/17.+.31),C=texture2D(nT,q/6.3+.17); vec3 c=diffuseColor.rgb; float n=A.r*.62+B.r*.38;
#if SK==3
  if(mi<.5){ float g=texture2D(nT,vec2(q.x/70.,q.y/21.+A.r*.05)).a,h=texture2D(nT,vec2(q.x/30.,q.y/7.)).a; float ring=.5+.5*sin((q.y*1.1+g*7.+A.r*3.)*2.1); c*=mix(.52,1.28,g*.55+h*.25+ring*.2); c=mix(c,c*vec3(.62,.5,.42),smoothstep(.62,.8,h)*.7); c*=1.-.5*smoothstep(.55,.0,e); gRo=.62-.12*g; gSp=.05; gB=vec2(0.,h); }
  else
#endif
  { float met=mi>1.5&&mi<2.5?1.:0.,ac=mi>2.5&&mi<3.5?1.:0.; gRo=.74;gSp=.04;
#if SK==2
   c*=.97+.06*C.g; gRo=mix(.46,.34,ac+met); gSp=.10+.30*ac+.35*met;
   if(mi>.5&&mi<1.5||mi>3.5){ vec2 w=q/1.05; vec2 i=floor(w),f=fract(w)-.5; float s=mod(i.x+i.y,4.)<2.?1.:0.; float t=s>.5?f.x:f.y; float k=mix(.72+.75*(1.-4.*t*t)*(s>.5?1.:.55),1.,1.-near); c*=k; gRo=.33; gSp=.16*k; }
   c=mix(c,c*1.55+.05,(1.-smoothstep(.10,.26,e))*.55); c*=1.-.22*smoothstep(.55,.3,e)*smoothstep(.2,.32,e);
#else
   // stains, then paint that has come off: mostly along the edges, a bright line where the steel begins
   c*=mix(.80,1.14,A.r); c*=1.-.16*smoothstep(.55,.8,texture2D(nT,vec2(q.x/19.,q.y/60.)).r); c*=.94+.12*C.g;
   #if SK==1
   float thr=.57,big=.77;
   #elif SK==3
   float thr=.72,big=.95;
   #else
   float thr=.64,big=.90;
   #endif
   float soft=met>.5||mi>3.5?.3:0.,r=n*.62+C.r*.13+.36*exp(-e*2.6)*(.45+.55*smoothstep(1.,6.,min(vFe.z,vFe.w)))-thr-soft-.16*step(.8,a.z),rim=smoothstep(-.035,.0,r)*(1.-smoothstep(.0,.05,r)),off=smoothstep(.0,.03,max(r,n*.8+C.r*.2-big)); vec3 iron=mi<.5?vec3(.115,.118,.125)*(.7+.7*C.r):vec3(.33,.34,.36)*(.6+.7*C.r);
   #if SK==3
   iron=vec3(.10,.102,.11);
   #endif
   c=mix(c,iron,off); c+=rim*(1.-off)*.10; gRo=mix(gRo,.42,off); gSp=mix(gSp,.30,off);
   float sc=max(smoothstep(.35,.8,B.b),smoothstep(.4,.9,texture2D(nT,q/29.+.6).b))*near*smoothstep(.2,.5,A.r); c=mix(c,mi<.5||ac>.5?c*.62:c*2.3+.03,sc*.7);
   float dirt=exp(-e*1.1)*(1.-off); c*=1.-.26*dirt*smoothstep(.35,.6,n);
   if(met>.5){ c*=.8+.4*texture2D(nT,vec2(q.x/60.,q.y/5.)).a; gRo=.42; gSp=.34; }
   if(mi>.5&&mi<1.5){ gRo=.52; gSp=.13; }
   #if SK==3
   float ru=smoothstep(.62,.80,B.r*.55+A.g*.08+A.r*.45); if(mi>.5&&mi<1.5||met>.5){ c=mix(c,mix(vec3(.20,.065,.018),vec3(.36,.15,.05),C.r),ru*.9); gRo=mix(gRo,.95,ru); gSp*=1.-ru; } if(ac>.5){ c=mix(c,vec3(.16,.42,.34),smoothstep(.42,.62,B.r)*.75); gRo=.5; gSp=.28*(1.-smoothstep(.42,.62,B.r)); }
   #endif
#endif
   if(mi>3.5&&mi<4.5){ vec2 w=fract(q/.95)-.5; float d=abs(w.x)+abs(w.y); c*=mix(1.,.55+1.*smoothstep(.62,.2,d),near*smoothstep(.5,.9,e)); gRo=.86; gSp=.03; } // knurled grip
   if(mi>4.5){ float w=abs(fract(P.y/1.6)-.5)*2.; c*=mix(1.,.45+.9*smoothstep(.25,.6,w),near); gRo=.92; gSp=.02; } // ribbed rubber
  }
  c*=1.-.30*exp(-e*4.5); diffuseColor.rgb=c; }
}`;
const MATS = {}; function gunMat(k) { if (MATS[k]) return MATS[k]; const m = blocky(true, { roughness: .7, userData: { cell: 50 } }), o = m.onBeforeCompile; m.userData.keep = 1; m.defines = { ...m.defines, SK: k }; m.customProgramCacheKey = () => 'gunskin' + k; const N = { value: cloud() };
  m.onBeforeCompile = s => { o(s); s.uniforms.nT = N; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 fe;attribute float mi;varying vec4 vFe;varying float vMi;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvFe=fe;vMi=mi;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n' + HEAD).replace('#include <roughnessmap_fragment>', BODY + '\n#include <roughnessmap_fragment>\nif(vMi<5.5)roughnessFactor=gRo;')
      .replace('#include <aomap_fragment>', '#include <aomap_fragment>\nif(vMi<5.5){ vec3 R=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix); float f=pow(1.-saturate(dot(normal,normalize(vViewPosition))),4.); reflectedLight.indirectSpecular+=irradiance*.318*mix(.12,1.5,smoothstep(-.25,.75,R.y))*(gSp+f*.10*(1.-gRo))*mix(vec3(1.),diffuseColor.rgb*2.2,.35)*vAo; }') }; return MATS[k] = m }
const OQ = new THREE.Color(OR), lin = h => new THREE.Color(h), V3 = () => new THREE.Vector3();
function convert(m, g, k, glass) { const G = m.geometry, p = G.attributes.position, c = G.attributes.color, n = p.count, fe = new Float32Array(n * 4), mi = new Float32Array(n), a = V3(), b = V3(), L = pal(g, k).map(lin), q = new THREE.Color(), key = {}; for (const t of [ALL, KIND[g]]) for (const h in t) key[lin(+h).toArray().map(v => v.toFixed(3)).join()] = t[h];
  for (let i = 0; i < n; i += 4) { const d = (u, v) => a.fromBufferAttribute(p, i + u).distanceTo(b.fromBufferAttribute(p, i + v)) / SG, w = (d(0, 1) + d(3, 2)) / 2, h = (d(1, 2) + d(0, 3)) / 2, k0 = key[[c.getX(i), c.getY(i), c.getZ(i)].map(v => v.toFixed(3)).join()] ?? (glass && k > 2 && Math.abs(c.getX(i) - OQ.r) < .01 ? 1 : PLAIN), kind = glass && k === 3 && !k0 ? 1 : g === 3 && k === 3 ? { 0: 1, 4: 0 }[k0] ?? k0 : k0; /* the hand gun of wood and iron: iron slide, wooden grip */ [[0, 0], [w, 0], [w, h], [0, h]].forEach(([x, y], j) => { fe.set([x, y, w, h], (i + j) * 4); mi[i + j] = kind; if (kind < 6) { q.copy(L[kind]); c.setXYZ(i + j, q.r, q.g, q.b) } }) }
  G.setAttribute('fe', new THREE.BufferAttribute(fe, 4)); G.setAttribute('mi', new THREE.BufferAttribute(mi, 1)); m.material = gunMat(k) }
// prints: [name, x of the surface (or [normal angle, distance] on the scope), y, z in the middle, length along the gun, height, ink]; the same on both sides unless side is given
const prints = (g, k) => { const L = k > 3, ink = k === 4 || g < 2 && (k === 1 || k === 5) ? 'w' : 'k', sk = k > 2 && k < 5 ? 'w' : 'k', S = (x, y, z, s = 2.2) => ['screw', x, y, z, s, s], H = (x, y, z, l, h) => ['slot', x, y, z, l, h], T = (n, x, y, z, l, h, i = ink) => [n + i, x, y, z, l, h], up = L ? 'w' : ink;
  return [
    { inn: [T('n0', 26, 38.9, 43, 18, 2.2, up), T('w0', 26, L ? 31.4 : 32, 36, 9.5, 1.8), S(26, 33.6, 33), S(26, 33.6, 67), T('safe', 26, 34.8, 39.4, 7, 1.7), ...(L ? [S(25, 39.8, 73, 1.5), S(25, 39.8, 90, 1.5), S(27, 35.4, 12.5, 1.8)] : [H(25, 37.3, 82, 4, 2), S(27, 33, 26), H(27, 34, 15, 7, 2.6)])], mag: [['lines', 27, 21, 57, 7, 12]] },
    { inn: [T('n1', 25, 39.5, 45, 15.5, 1.9, up), T('w1', 25, 30, 42, 9.5, 1.8), S(25, 32, 36.6), S(25, 32, 65), ...(L ? [S(25.6, 38.8, 70, 1.5), S(25.6, 38.8, 80, 1.5)] : [H(26, 34.6, 75.4, 3.2, 2), H(26, 34.6, 83, 3.2, 2)])], mag: [['lines', 27, 12, 50.5, 6, 6], ['lines', 27, 22.5, 50.5, 6, 6]] },
    { inn: [T('n2', 26, 38.6, L ? 58 : 60, 20, 2.3, up), T('w2', 26, 31.4, L ? 48 : 60, 10, 1.7), S(26, 33.4, 29.6), S(26, 32.4, 70.4), S(26, 38.4, 36, 1.7), ...(L ? [S(26.4, 39.6, 78, 1.3), S(26.4, 39.6, 90, 1.3), S(26.6, 33.6, 23, 2)] : [H(27, 36.6, 78.6, 4.6, 2), H(27, 36.6, 85, 4.6, 2), H(27, 36.6, 91.4, 4.6, 2), S(27, 34.6, 25), S(27, 29, 22), H(27, 29, 13, 8, 2.6), ['seam', 26, 36.6, 34, 14, .7], S(26, 34, 40, 1.4), S(26, 34, 44, 1.4)])], mag: k === 4 ? [['lines', 27, 22, 56, 9, 6]] : [],
      scope: [['ribs', [210, 8.05], 0, 34.8, 6.4, 8.6], ['ribs', [330, 8.05], 0, 34.8, 6.4, 8.6], ['ribs', [150, 8.05], 0, 34.8, 6.4, 8.6], ['ribs', [30, 8.05], 0, 34.8, 6.4, 8.6], ['ribs', [90, 8.05], 0, 34.8, 6.4, 8.6], ['dial' + sk, [150, 8.05], 0, 30.2, 2.4, 7.6], ['dial' + sk, [30, 8.05], 0, 30.2, 2.4, 7.6], ['cal' + sk, [150, 7], -1.6, 64, 7, 2], ['cal' + sk, [30, 7], -1.6, 64, 7, 2], S([150, 7], 2.2, 60, 1.4), S([30, 7], 2.2, 60, 1.4)] },
    { inn: [S(27.6, 28.6, 38, 1.5), S(27.6, 14.6, 40, 1.5)], mag: [], bolt: [['w3' + (k > 2 && k < 5 ? 'w' : 'k'), 27, L ? 42 : 38.2, 55, 6, 1.3]] }][g] };
function stamp(list) { sheet(); const P = [], N = [], K = [], U = [], I = []; for (const [n, x, y, z, l, h] of list) { for (const s of Array.isArray(x) ? [0] : [-1, 1]) { let c, nn, u, v; if (s) { c = [s < 0 ? x - .07 : 61 - x + .07, y, -z]; nn = [s, 0, 0]; u = [0, 0, -s]; v = [0, 1, 0] } else { const a = x[0] * Math.PI / 180, C = Math.cos(a), W = Math.sin(a), q = C < -.01 ? 1 : -1; nn = [C, W, 0]; u = [0, 0, q]; v = C < 0 ? [W, -C, 0] : [-W, C, 0]; if (Math.abs(C) < .01) v = [1, 0, 0]; c = [30.5 + C * (x[1] + .06) + v[0] * y, 51.5 + W * (x[1] + .06) + v[1] * y, -z]; if (new THREE.Vector3(...u).cross(new THREE.Vector3(...v)).dot(new THREE.Vector3(...nn)) < 0) u = u.map(t => -t) }
    const [u0, v0, u1, v1] = SPOT[n], i = P.length / 3; for (const [a, b] of [[0, 0], [1, 0], [1, 1], [0, 1]]) { P.push(...[0, 1, 2].map(t => (c[t] + u[t] * l * (a - .5) + v[t] * h * (b - .5)) * SG)); N.push(...nn); U.push(a ? u1 : u0, b ? v1 : v0) } I.push(i, i + 1, i + 2, i, i + 2, i + 3) } }
  const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); G.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); G.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); G.setIndex(I); const m = new THREE.Mesh(G, atlas); m.renderOrder = 1; return m }
// groups: { inn, mag, bolt, scope: [three shapes] }; mat: the material the plain gun was built with; skip: groups that are not gun
export function dress(o, g, k, mat, D, skip = []) { if (!k) return; const no = new Set(skip); (function go(q, glass) { if (no.has(q)) return; glass ||= g === 2 && D.scope?.includes(q); if (q.isMesh && q.material === mat) convert(q, g, k, glass); for (const c of q.children) go(c, glass) })(o);
  const L = prints(g, k); for (const n of ['inn', 'mag', 'bolt']) if (L[n]?.length) D[n].add(stamp(L[n])); if (L.scope && D.scope) D.scope[2].add(stamp(L.scope)) }
