// Gun shots, worked out once and kept as sound pictures. Every shot = snap (the first 5 ms) + blast (the "bang") + thump (low) + metal (the moving parts) + tail (the echo of the place).
// Three to choose from for each kind of gun; 0 in the settings = the plain shot from before 2026-12-31.
export const SHOTS = [ // [name, what it is like, numbers]
  [['テスト版の音', '「ちいさなリアル」と同じ、広がる強いバババン', { len: .46, blast: [1.15, 15, 12000, 8500], snap: [.45, 260], thump: [.26, 160, 62, 24], tail: [.10, 9, 2600], drive: 1.35 }],
    ['重い', '腹にくるドドドン。低音が強く、少しこもる', { len: .55, blast: [1.35, 19, 7000, 1500], snap: [.8, 330], thump: [.62, 135, 55, 17], metal: [.12, 1500, .045], tail: [.20, 7, 1200], drive: 1.9 }],
    ['鋭い', '乾いたパパパン。金属の動く音と、短い反響つき', { len: .5, blast: [1.05, 34, 14000, 3600], snap: [1.25, 420], thump: [.30, 230, 90, 34], metal: [.26, 2700, .034], tail: [.15, 10, 3200], echo: [.055, .30, 3], drive: 1.7 }]],
  [['テスト版の音', '「ちいさなリアル」の音を、短く軽くしたもの', { len: .34, blast: [1.1, 23, 14000, 10000], snap: [.45, 330], thump: [.18, 200, 85, 34], tail: [.07, 13, 3200], drive: 1.35 }],
    ['重い', '太くて短いダダダダ', { len: .38, blast: [1.35, 30, 8000, 2000], snap: [.75, 380], thump: [.50, 170, 70, 26], metal: [.14, 1900, .032], tail: [.12, 11, 1500], drive: 1.9 }],
    ['鋭い', '速くて軽いタタタタ。金属音が細かく鳴る', { len: .32, blast: [.95, 46, 15000, 5200], snap: [1.2, 520], thump: [.22, 280, 120, 46], metal: [.34, 3400, .026], tail: [.09, 15, 3800], echo: [.04, .22, 2], drive: 1.6 }]],
  [['テスト版の音', '「ちいさなリアル」の音を、1発用に大きくしたもの', { len: 1.1, blast: [1.3, 8, 12000, 5200], snap: [.8, 230], thump: [.42, 145, 48, 11], tail: [.24, 3.6, 2200], drive: 1.7 }],
    ['重い', 'ドォンと腹に響いて、長く残る', { len: 1.7, blast: [1.5, 9.5, 6500, 900], snap: [1.0, 260], thump: [.78, 115, 40, 8], tail: [.38, 2.4, 950], drive: 2.3 }],
    ['鋭い', 'パァンと裂けて、山びこが返る', { len: 1.9, blast: [1.2, 20, 16000, 2800], snap: [1.6, 340], thump: [.36, 210, 65, 18], tail: [.22, 3, 3000], echo: [.19, .42, 5], drive: 2.0 }]]];
// how far apart the shots of a sample are (ms) and how many
const rnd = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 2147483648 - 1 };
export function drawShot(q, sr, seed = 7) {
  const n = Math.ceil(q.len * sr), o = new Float32Array(n), R = rnd(seed), [ba, bd, f0, f1] = q.blast, [sa, sd] = q.snap, [ta, h0, h1, td] = q.thump, [la, ld, lf] = q.tail; let b1 = 0, b2 = 0, l1 = 0, l2 = 0, hp = 0, ph = 0;
  for (let i = 0; i < n; i++) { const t = i / sr, w = R(), f = f1 + (f0 - f1) * Math.exp(-t * 26), k = 1 - Math.exp(-6.2832 * f / sr); b1 += (w - b1) * k; b2 += (b1 - b2) * k; const s = R(); hp += (s - hp) * .28; const k2 = 1 - Math.exp(-6.2832 * lf / sr); l1 += (R() - l1) * k2; l2 += (l1 - l2) * k2;
    ph += 6.2832 * (h1 + (h0 - h1) * Math.exp(-t * 34)) / sr; const on = Math.min(1, t * 2600); o[i] = b2 * ba * 1.9 * Math.exp(-t * bd) * on + (s - hp) * sa * Math.exp(-t * sd * 1.6) + Math.sin(ph) * ta * Math.exp(-t * td) * Math.min(1, t * 700) + l2 * la * 5 * (1 - Math.exp(-t * 60)) * Math.exp(-t * ld) }
  if (q.metal) { const [a, f, at] = q.metal; for (const [d, m, v] of [[at, 1, 1], [at * 1.75, .74, .8]]) for (let i = d * sr | 0; i < n; i++) { const t = i / sr - d; if (t > .05) break; o[i] += a * v * Math.exp(-t * 130) * (Math.sin(6.2832 * f * m * t) + .6 * Math.sin(6.2832 * f * m * 1.53 * t) + .5 * R()) } }
  if (q.echo) { const [d, a, k] = q.echo, src = o.slice(); let lp = 0; for (let e = 1; e <= k; e++) { const D = Math.round(sr * d * (e + .13 * Math.sin(e * 7))), g = a * .62 ** (e - 1), c = .34 / e ** .5; lp = 0; for (let i = D; i < n; i++) { lp += (src[i - D] - lp) * c; o[i] += lp * g } } }
  let top = 0; for (let i = 0; i < n; i++) { o[i] = Math.tanh(o[i] * q.drive); top = Math.max(top, Math.abs(o[i])) } const fade = Math.min(n, sr * .03 | 0); for (let i = 0; i < n; i++) o[i] *= .98 / top * Math.min(1, (n - i) / fade); return o }
const kept = new Map(); let from;
export function shotBuffer(ac, g, k) { if (from !== ac) { kept.clear(); from = ac } const id = g + ':' + k; let b = kept.get(id); if (!b) { const q = SHOTS[g][k - 1][2]; b = [3, 11, 29].map(s => { const d = drawShot(q, ac.sampleRate, s), a = ac.createBuffer(1, d.length, ac.sampleRate); a.copyToChannel(d, 0); return a }); kept.set(id, b) } return b[Math.random() * 3 | 0] }
