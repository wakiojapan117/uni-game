/* 人生環状線 音の部品（WebAudioのみ・音声ファイルなし）
   Snd.init() / vol({bgm,se}) / play(name,opt) / bgm(name|null) / pause() / resume()
   旋律・コード進行はすべてこのゲーム用の書き下ろし。 */
(function () {
'use strict';
var AC = window.AudioContext || window.webkitAudioContext;
var OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
var clamp = function (x, a, b) { return x < a ? a : x > b ? b : x; };
var hz = function (m) { return 440 * Math.pow(2, (m - 69) / 12); };
var EPS = 0.0001;

/* ================= 音源エンジン（本番と検査で同じものを使う） ================= */
function Engine(ctx, raw) { /* raw=録音用：音量と安全弁の手前をそのまま出す */
  var E = { ctx: ctx }, sr = ctx.sampleRate;
  function G(v) { var g = ctx.createGain(); g.gain.value = v; return g; }
  function comp(th, ra, at, re) {
    var c = ctx.createDynamicsCompressor();
    c.threshold.value = th; c.knee.value = 12; c.ratio.value = ra; c.attack.value = at; c.release.value = re; return c;
  }
  /* --- 白色ノイズ --- */
  var nb = ctx.createBuffer(1, sr * 2, sr), nd = nb.getChannelData(0), i;
  for (i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;
  /* --- 自作の残響：1.5秒、高い音ほど早く消える --- */
  var L = Math.floor(sr * 1.5), ir = ctx.createBuffer(2, L, sr);
  for (var ch = 0; ch < 2; ch++) {
    var d = ir.getChannelData(ch), lp = 0;
    for (i = 0; i < L; i++) {
      var t = i / sr, k = 0.55 * Math.exp(-t * 2.2) + 0.05;
      lp += k * ((Math.random() * 2 - 1) - lp);
      d[i] = lp * Math.exp(-t * 4.2) * Math.min(1, t / 0.012) * (1 - i / L);
    }
  }
  /* --- 配線 --- */
  var master = G(1), lim = comp(-7, 12, 0.002, 0.12), pre = G(1), clip = ctx.createWaveShaper();
  /* 最後の安全弁：0.6までは素通し、上はなだらかに0.86で頭打ち（約-1.3dB） */
  var N = 4097, cv = new Float32Array(N);
  for (i = 0; i < N; i++) {
    var x = (i / (N - 1)) * 2 - 1, a = Math.abs(x);
    cv[i] = (x < 0 ? -1 : 1) * (a < 0.6 ? a : 0.6 + 0.26 * Math.tanh((a - 0.6) / 0.26));
  }
  clip.curve = cv;
  if (raw) master.connect(ctx.destination); else master.connect(lim); lim.connect(pre); pre.connect(clip); clip.connect(ctx.destination);
  pre.gain.value = 0.8;
  var conv = ctx.createConvolver(); conv.buffer = ir;
  var rev = G(0.9); conv.connect(rev); rev.connect(master);
  function strip(th, ra) {
    var s = { d: G(1), w: G(1), c: comp(th, ra, 0.012, 0.2), duck: G(1), vd: G(1), vw: G(1) }, hp = ctx.createBiquadFilter();
    hp.type = 'highpass'; hp.frequency.value = 38; hp.Q.value = 0.6; /* 聞こえない低い揺れを切り、音割れの余裕を作る */
    s.d.connect(hp); hp.connect(s.c); s.c.connect(s.duck); s.duck.connect(s.vd); s.vd.connect(master);
    s.w.connect(s.vw); s.vw.connect(conv); return s;
  }
  E.B = strip(-20, 2.5); E.S = strip(-12, 3);
  E.setVol = function (b, s, now) {
    var set = function (p, v) { now ? (p.value = v) : p.setTargetAtTime(v, ctx.currentTime, 0.04); };
    var gb = Math.pow(b, 1.6) * 0.62, gs = Math.pow(s, 1.6);
    set(E.B.vd.gain, gb); set(E.B.vw.gain, gb); set(E.S.vd.gain, gs); set(E.S.vw.gain, gs);
  };
  E.duck = function (t, to, len) {
    var g = E.B.duck.gain; g.cancelScheduledValues(t);
    g.setTargetAtTime(to, t, 0.05); g.setTargetAtTime(1, t + len, 0.35);
  };
  E.bus = function (s) { var o = { d: G(1), w: G(1) }; o.d.connect(s.d); o.w.connect(s.w); return o; };

  /* --- 出口：音量つまみ→定位→乾いた音/残響 --- */
  function out(o, wet, pan, src) {
    var g = G(0), last = g, w = null;
    if (pan && ctx.createStereoPanner) { var p = ctx.createStereoPanner(); p.pan.value = pan; g.connect(p); last = p; }
    last.connect(o.d);
    if (wet) { w = G(wet); last.connect(w); w.connect(o.w); }
    if (src) src.onended = function () { try { last.disconnect(); g.disconnect(); w && w.disconnect(); } catch (e) {} };
    return g;
  }
  /* 立ち上がりa → 保持h → 減衰r */
  function env(p, t, a, h, r, v) {
    p.setValueAtTime(EPS, t); p.linearRampToValueAtTime(v, t + a);
    if (h > 0) p.setValueAtTime(v, t + a + h);
    p.exponentialRampToValueAtTime(EPS, t + a + h + r);
    return t + a + h + r + 0.02;
  }
  function osc(type, f, t, e) { var o = ctx.createOscillator(); o.type = type; o.frequency.setValueAtTime(f, t); o.start(t); o.stop(e); return o; }
  function filt(type, f, q) { var b = ctx.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = q == null ? 0.7 : q; return b; }

  /* 汎用：単純な音 */
  E.T = function (o, t, f, len, v, p) {
    p = p || {}; var a = p.a || 0.004, h = p.h || 0, e = t + a + h + len + 0.02;
    var s = osc(p.type || 'sine', f, t, e), g = out(o, p.wet || 0, p.pan, s);
    if (p.f2) s.frequency.exponentialRampToValueAtTime(p.f2, t + (p.gt || len));
    if (p.vib) { var l = osc('sine', p.vr || 5.5, t, e), lg = G(p.vib * f); l.connect(lg); lg.connect(s.frequency); }
    env(g.gain, t, a, h, len, v);
    if (p.lp) { var b = filt('lowpass', p.lp, p.q); s.connect(b); b.connect(g); } else s.connect(g);
  };
  /* 汎用：ノイズ */
  E.N = function (o, t, len, v, p) {
    p = p || {}; var a = p.a || 0.002, h = p.h || 0, e = t + a + h + len + 0.02, s = ctx.createBufferSource();
    s.buffer = nb; s.loop = true; s.start(t, Math.random() * 1.8); s.stop(e);
    var b = filt(p.type || 'bandpass', p.f || 2000, p.q), g = out(o, p.wet || 0, p.pan, s);
    if (p.f2) { b.frequency.setValueAtTime(p.f, t); b.frequency.exponentialRampToValueAtTime(p.f2, t + (p.gt || len)); }
    env(g.gain, t, a, h, len, v); s.connect(b); b.connect(g);
  };

  /* --- 楽器（t秒, 音高m, 長さd秒, 強さv 0..1） --- */
  var I = E.I = {};
  /* エレピ：FM。強く弾くと明るい */
  function ep(o, t, m, d, v, bright, wet, pan) {
    var f = hz(m), r = 0.22, dec = clamp(2.6 - (m - 50) * 0.03, 0.9, 2.6), e = t + d + r + 0.4;
    var c = osc('sine', f, t, e), md = osc('sine', f * 1.002, t, e), mg = G(0), g = out(o, wet, pan, c);
    var ix = f * (0.5 + 1.5 * v) * bright;
    mg.gain.setValueAtTime(ix, t); mg.gain.setTargetAtTime(ix * 0.22, t, 0.22);
    md.connect(mg); mg.connect(c.frequency); c.connect(g);
    if (bright > 0.9) { /* 金属の「コン」 */
      var te = t + 0.16, tn = osc('sine', f * 7.01, t, te), tg = G(0); env(tg.gain, t, 0.002, 0, 0.12, 0.12 * v); tn.connect(tg); tg.connect(g);
    }
    var pk = v * 0.2; g.gain.setValueAtTime(EPS, t); g.gain.linearRampToValueAtTime(pk, t + 0.006);
    g.gain.setTargetAtTime(EPS, t + 0.006, dec * 0.42);
    g.gain.setTargetAtTime(0, t + d, r * 0.3);
  }
  I.ep = function (o, t, m, d, v) { ep(o, t, m, d, v, 1, 0.22, 0); };
  I.epc = function (o, t, m, d, v) { ep(o, t, m, d, v, 0.6, 0.16, (m % 5 - 2) * 0.09); };
  /* ビブラフォン */
  I.vib = function (o, t, m, d, v) {
    var f = hz(m), e = t + d + 1.2, c = osc('sine', f, t, e), g = out(o, 0.4, 0.14, c), tr = G(1);
    var l = osc('sine', 4.6, t, e), lg = G(0.16); l.connect(lg); lg.connect(tr.gain);
    c.connect(tr); tr.connect(g);
    var h = osc('sine', f * 4, t, t + 0.36), hg = G(0); env(hg.gain, t, 0.002, 0, 0.3, 0.2 * v); h.connect(hg); hg.connect(g);
    g.gain.setValueAtTime(EPS, t); g.gain.linearRampToValueAtTime(v * 0.23, t + 0.004);
    g.gain.setTargetAtTime(EPS, t + 0.004, 0.75); g.gain.setTargetAtTime(0, t + d, 0.14);
  };
  /* マリンバ */
  I.mar = function (o, t, m, d, v) {
    var f = hz(m), r = clamp(0.75 - (m - 60) * 0.012, 0.3, 0.8);
    E.T(o, t, f, r, v * 0.3, { a: 0.003, wet: 0.24, pan: -0.16 });
    E.T(o, t, f * 3.93, 0.09, v * 0.075, { a: 0.002, pan: -0.16 });
    E.N(o, t, 0.018, v * 0.07, { f: 1500, q: 1 });
  };
  /* 木管風：三角波を丸めて息を足す */
  I.flu = function (o, t, m, d, v) {
    var f = hz(m), e = t + d + 0.45, c = osc('triangle', f, t, e), b = filt('lowpass', Math.min(f * 2.6, 3400), 0.4), g = out(o, 0.42, 0.06, c);
    var l = osc('sine', 5.1, t, e), lg = G(0); lg.gain.setValueAtTime(0, t); lg.gain.linearRampToValueAtTime(f * 0.006, t + Math.min(0.45, d)); l.connect(lg); lg.connect(c.frequency);
    c.frequency.setValueAtTime(f * 0.985, t); c.frequency.linearRampToValueAtTime(f, t + 0.05);
    c.connect(b); b.connect(g);
    g.gain.setValueAtTime(EPS, t); g.gain.linearRampToValueAtTime(v * 0.2, t + 0.05);
    g.gain.setTargetAtTime(v * 0.15, t + 0.05, 0.25); g.gain.setTargetAtTime(0, t + Math.max(d, 0.07), 0.05);
    E.N(o, t, 0.09, v * 0.022, { f: Math.min(f * 2, 4000), q: 1.2, a: 0.02, wet: 0.3 });
  };
  /* ウッドベース風：倍音で小さいスピーカーでも聞こえるようにする */
  I.bas = function (o, t, m, d, v) {
    var f = hz(m), e = t + d + 0.35, a = osc('triangle', f, t, e), h = osc('sine', f * 2.003, t, e), hg = G(0.5), b = filt('lowpass', 900, 0.6), g = out(o, 0.04, 0, a);
    b.frequency.setValueAtTime(1300, t); b.frequency.setTargetAtTime(560, t, 0.13);
    a.frequency.setValueAtTime(f * 1.018, t); a.frequency.exponentialRampToValueAtTime(f, t + 0.035);
    a.connect(b); h.connect(hg); hg.gain.setTargetAtTime(0.26, t, 0.3); hg.connect(b); b.connect(g);
    g.gain.setValueAtTime(EPS, t); g.gain.linearRampToValueAtTime(v * 0.42, t + 0.009);
    g.gain.setTargetAtTime(v * 0.12, t + 0.009, 0.34); g.gain.setTargetAtTime(0, t + d, 0.035);
    E.N(o, t, 0.02, v * 0.06, { f: 850, q: 1 });
  };
  /* やわらかい弦のパッド */
  I.pad = function (o, t, m, d, v) {
    var f = hz(m), e = t + d + 1.8, a = osc('sawtooth', f * 0.9975, t, e), c = osc('sawtooth', f * 1.0028, t, e), b = filt('lowpass', 780, 0.3), g = out(o, 0.5, (m % 3 - 1) * 0.3, a);
    a.connect(b); c.connect(b); b.connect(g); var A = Math.min(0.5, d * 0.4);
    g.gain.setValueAtTime(EPS, t); g.gain.linearRampToValueAtTime(v * 0.055, t + A);
    g.gain.setTargetAtTime(0, t + d, 0.2);
  };
  /* 金管風（ファンファーレ用） */
  I.bra = function (o, t, m, d, v) {
    var f = hz(m), e = t + d + 0.25, a = osc('sawtooth', f * 0.998, t, e), c = osc('sawtooth', f * 1.003, t, e), b = filt('lowpass', 500, 0.5), g = out(o, 0.3, (m % 3 - 1) * 0.15, a);
    var top = Math.min(900 + f * 3.2 * v, 4200);
    b.frequency.setValueAtTime(f * 1.1, t); b.frequency.linearRampToValueAtTime(top, t + 0.05); b.frequency.setTargetAtTime(top * 0.6, t + 0.05, 0.25);
    a.connect(b); c.connect(b); b.connect(g);
    g.gain.setValueAtTime(EPS, t); g.gain.linearRampToValueAtTime(v * 0.13, t + 0.025);
    g.gain.setTargetAtTime(v * 0.095, t + 0.03, 0.12); g.gain.setTargetAtTime(0, t + Math.max(d, 0.05), 0.06);
  };
  /* 小さな鈴 */
  I.bel = function (o, t, m, d, v) {
    var f = hz(m); E.T(o, t, f, d, v * 0.17, { a: 0.002, wet: 0.4, pan: 0.1 });
    E.T(o, t, f * 2.76, d * 0.35, v * 0.045, { a: 0.002, wet: 0.3 });
  };
  /* 打楽器 */
  I.kck = function (o, t, m, d, v) { E.T(o, t, 125, 0.2, v * 0.36, { f2: 52, gt: 0.07 }); E.N(o, t, 0.012, v * 0.06, { f: 1200 }); };
  I.rim = function (o, t, m, d, v) { E.T(o, t, 1180, 0.04, v * 0.15, { a: 0.001, wet: 0.2, pan: 0.22 }); E.N(o, t, 0.028, v * 0.2, { f: 1700, q: 2.5, a: 0.002, wet: 0.2, pan: 0.22 }); };
  I.bru = function (o, t, m, d, v) { E.N(o, t, 0.1, v * 0.13, { type: 'lowpass', f: 1500, a: 0.03, wet: 0.06, pan: -0.2 }); };
  I.brt = function (o, t, m, d, v) { E.N(o, t, 0.1, v * 0.2, { type: 'lowpass', f: 1900, a: 0.006, wet: 0.12, pan: -0.1 }); };
  I.shk = function (o, t, m, d, v) { E.T(o, t, 1480, 0.03, v * 0.018, { a: 0.003, pan: 0.3 }); }; /* 高い雑音はジリジリ聞こえるので、小さな木の音にする */
  I.tim = function (o, t, m, d, v) { var f = hz(m); E.T(o, t, f * 1.06, 0.5, v * 0.32, { f2: f, gt: 0.05, wet: 0.2 }); E.T(o, t, f * 3, 0.24, v * 0.17, { wet: 0.2 }); E.N(o, t, 0.06, v * 0.3, { f: 520, q: 0.8 }); };
  I.cym = function (o, t, m, d, v) { E.N(o, t, d, v * 0.05, { type: 'bandpass', f: 4200, q: 0.8, a: 0.004, wet: 0.3 }); };
  return E;
}

/* ================= 譜面 ================= */
var PC = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
/* 'C5:2' を並べる。先頭の数字は小節の中の位置（8分音符 0〜7） */
function mel(s) {
  return s.split(' ').filter(Boolean).map(function (w) {
    var q = /^(\d)([A-G])([b#]?)(\d):(\d+)$/.exec(w); if (!q) throw Error('mel ' + w);
    return [+q[1], 12 * (+q[4] + 1) + PC[q[2]] + (q[3] === 'b' ? -1 : q[3] === '#' ? 1 : 0), +q[5]];
  });
}
/* 和音：[低音, 低音の相方, 上の4音] 上の音は隣の和音へなめらかにつながる位置で書く */
var CH = {
  FM: [41, 36, [57, 60, 64, 67]], Am: [45, 40, [55, 60, 64, 69]], BbM: [46, 41, [57, 60, 62, 65]], C9s: [36, 43, [58, 62, 65, 67]],
  C7b: [36, 43, [58, 61, 64, 67]], C13: [36, 43, [58, 62, 64, 69]], Dm: [38, 45, [53, 57, 60, 64]], DbM: [37, 44, [53, 56, 60, 63]],
  Gm: [43, 38, [53, 58, 62, 65]], Bo: [47, 41, [56, 59, 62, 65]], F_C: [36, 41, [57, 60, 64, 67]], D9s: [38, 45, [55, 57, 60, 64]],
  D7b: [38, 45, [54, 57, 60, 63]], F6: [41, 36, [55, 57, 60, 62]],
  DbN: [37, 44, [56, 60, 63, 65]], Eb9s: [39, 46, [56, 58, 61, 65]], Cm: [36, 43, [58, 63, 65, 67]], Fm: [41, 36, [56, 60, 63, 67]],
  Bbm: [46, 41, [53, 56, 61, 63]], Eb9: [39, 46, [55, 58, 61, 65]], AbM: [44, 39, [55, 58, 60, 63]], Bbm6: [46, 41, [55, 58, 61, 65]],
  EbM: [39, 46, [55, 58, 62, 65]], A7s: [45, 40, [55, 62, 64]], A7b: [45, 40, [55, 58, 61, 64]], Dm_A: [45, 38, [53, 57, 60, 64]],
  Em5: [40, 46, [55, 58, 62, 64]], C9: [36, 43, [58, 62, 64]], Dm6: [38, 45, [53, 57, 62]], AmD: [45, 40, [55, 60, 64]], Dm7: [38, 45, [57, 60, 62, 65]]
};
/* 主題「環状線」：C–D–Aと出かけて、またCへ帰ってくる輪の形 */
var DAY = {
  A: [['FM', '0C5:2 2D5:1 3A4:3 6G4:1 7C5:3'], ['Am', '2E5:2 4D5:1 5C5:3'], ['BbM', '0D5:2 2E5:1 3F5:3 6E5:1 7D5:3'], ['C9s', '2C5:2 4G4:4'],
      ['Dm', '0A4:2 2C5:1 3E5:3 6D5:1 7C5:3'], ['DbM', '2Ab4:2 4Eb5:1 5C5:3'], ['Gm', '0Bb4:2 2D5:1 3F5:2 5D5:1 6A4:2'], ['C9s|C7b', '0G4:3 3Bb4:1 4Db5:2 6C5:1']],
  A2: [['FM', '0C5:2 2D5:1 3A4:3 6G4:1 7C5:3'], ['Am', '2E5:2 4D5:1 5C5:3'], ['BbM', '0D5:2 2E5:1 3F5:2 5G5:1 6A5:2'], ['Bo', '0Ab5:3 3F5:2 5D5:3'],
      ['F_C', '0E5:2 2C5:1 3A4:3 6C5:1 7D5:2'], ['D9s|D7b', '1E5:2 3D5:1 4C5:2 6A4:2'], ['Gm|C13', '0Bb4:1 1D5:2 3F5:1 4E5:2 6D5:1 7C5:5'], ['F6', '6C5:2']],
  B: [['DbN', '0F5:3 3Eb5:1 4C5:2 6Eb5:2'], ['Eb9s', '0Bb4:3 3Db5:1 4Eb5:2 6F5:2'], ['Cm', '0G5:3 3F5:1 4Eb5:2 6Bb4:2'], ['Fm', '0C5:4 5Bb4:1 6C5:1 7Eb5:1'],
      ['Bbm', '0F5:3 3Eb5:1 4Db5:2 6F5:2'], ['Eb9', '0G5:2 2F5:1 3Eb5:3 6C5:2'], ['AbM', '0Eb5:3 3C5:1 4Bb4:4'], ['C9s|C7b', '0C5:2 2D5:1 3F5:1 4E5:2 6G5:1']],
  C: [['FM', '0C5:2 2D5:1 3A4:2 5C5:1 6D5:1 7E5:3'], ['Am', '2G5:2 4E5:1 5D5:1 6C5:2'], ['BbM', '0D5:2 2F5:1 3A5:3 6G5:1 7F5:3'], ['Bbm6', '2Db5:2 4F5:1 5Db5:1 6C5:2'],
      ['Am|D7b', '0C5:2 2E5:2 4Eb5:2 6C5:2'], ['Gm', '0D5:3 3Bb4:1 4A4:2 6Bb4:1 7D5:1'], ['C9s|C7b', '0F5:2 2D5:1 3C5:1 4Db5:1 5E5:1 6G5:2'], ['F6|C9s', '0F5:4']]
};
var NIGHT = {
  A: [['Dm', '0C5:2 2D5:1 3A4:3 6G4:1 7C5:3'], ['BbM', '2E5:2 4D5:1 5C5:3'], ['Gm', '0D5:2 2E5:1 3F5:3 6E5:1 7D5:3'], ['Am', '2C5:2 4G4:4'],
      ['FM', '0A4:2 2C5:1 3E5:3 6D5:1 7C5:3'], ['EbM', '2G4:2 4D5:1 5Bb4:3'], ['Gm', '0Bb4:2 2D5:1 3F5:2 5D5:1 6A4:2'], ['A7s|A7b', '0G4:4 4C#5:2 6A4:1']],
  A2: [['Dm', '0C5:2 2D5:1 3A4:3 6G4:1 7C5:3'], ['BbM', '2E5:2 4D5:1 5C5:3'], ['Gm', '0D5:2 2E5:1 3F5:2 5G5:1 6A5:2'], ['Bo', '0Ab5:3 3F5:2 5D5:3'],
      ['Dm_A', '0E5:2 2C5:1 3A4:3 6C5:1 7D5:2'], ['Em5|A7b', '1E5:2 3D5:1 4C#5:2 6A4:2'], ['Gm|C9', '0Bb4:1 1D5:2 3F5:1 4E5:2 6D5:1 7C5:5'], ['F6', '6C5:2']],
  B: DAY.B.slice(0, 7).concat([['A7s|A7b', '0D5:2 2E5:1 3G5:1 4E5:2 6C#5:2']]),
  C: [['Dm', '0C5:2 2D5:1 3A4:2 5C5:1 6D5:1 7E5:3'], ['BbM', '2G5:2 4E5:1 5D5:1 6C5:2'], ['Gm', '0D5:2 2F5:1 3A5:3 6G5:1 7F5:3'], ['Bbm6', '2Db5:2 4F5:1 5Db5:1 6C5:2'],
      ['Am|D7b', '0C5:2 2E5:2 4Eb5:2 6C5:2'], ['Gm', '0D5:3 3Bb4:1 4A4:2 6Bb4:1 7D5:1'], ['A7s|A7b', '0E5:2 2D5:1 4C#5:1 5E5:1 6G5:2'], ['Dm6', '0F5:4']]
};
var FIN = [['Dm7', '0C5:2 2D5:1 3A4:5'], ['Dm7', ''], ['BbM', '0C5:2 2D5:1 3F5:5'], ['BbM', ''], ['Gm', '0D5:2 2F5:1 3G5:5'], ['AmD', ''], ['BbM', '0A5:4 4G5:4'], ['C9s', '0F5:4 4G5:4'],
  ['DbM', '0C5:2 2Eb5:1 3F5:5'], ['DbM', ''], ['Eb9s', '0Db5:2 2F5:1 3Ab5:5'], ['Eb9s', ''], ['Gm', '0Bb4:2 2D5:1 3G5:5'], ['Bbm6', '0F5:4 4Db5:4'], ['C9s', '0D5:2 2F5:2 4G5:4'], ['C7b', '0G5:4 4E5:4']];

/* 伴奏の型：[位置, 長さ, 強さ] */
var COMP = {
  bossa: [[[0, 2, .6], [3, 2, .5], [6, 1.6, .55]], [[1, 2, .45], [4, 2, .55], [7, .9, .4]]],
  lazy: [[[0, 3, .55], [3, 3.5, .42]], [[0, 3, .5], [5, 2.5, .42]]],
  long: [[[0, 7.5, .5]], [[0, 7.5, .46]]],
  roll: [[[0, 7.8, .5]], [[0, 7.8, .46]]]
};
/* 太鼓の型：16文字＝16分音符。1〜9は強さ */
var DR = {
  soft: { bru: '5030605050306040', rim: '0000000000000000', kck: '4000000000000000' },
  main: { bru: '5030705050307040', rim: '6000006000006000|0000600060000000', kck: '6000003060000030', shk: '5253525352535253' },
  open: { brt: '0000500000005000', shk: '6040604060406040', kck: '5000000050000000' },
  full: { bru: '5030705050307040', brt: '0000400000004003', rim: '6000006000006000|0000600060000000', kck: '7000003070000030', shk: '6354635463546354' },
  late: { bru: '5000604050006030', rim: '0000000000004000', kck: '5000000040000000' },
  puls: { shk: '6030603060306030', kck: '6000000060000000' },
  push: { shk: '6354635463546354', kck: '6000600060006000', brt: '0000000000000304' }
};
/* 旋律の切れ目に入る短い合いの手（和音の音だけで作る） */
var FILL = [[4, 1], [5, 2], [6, 3], [7, 2]];

function arrange(sc) {
  var ev = [], bar = 0;
  var add = function (i, p, d, m, v, part) { ev.push({ i: i, p: p, d: d, m: m, v: v, part: part }); };
  sc.form.forEach(function (S) {
    S.bars.forEach(function (B, k) {
      var o = bar * 8, cs = B[0].split('|').map(function (n) { if (!CH[n]) throw Error('chord ' + n); return CH[n]; }), half = cs.length > 1;
      var at = function (p) { return cs[half && p >= 4 ? 1 : 0]; }, lim = function (p, d) { return half && p < 4 ? Math.min(d, 4 - p) : Math.min(d, 8 - p); };
      if (!S.nomel) mel(B[1]).forEach(function (n) {
        var acc = n[0] % 4 === 0 ? 0.05 : n[2] >= 3 ? 0.04 : 0;
        S.lead.forEach(function (L) { add(L[0], o + n[0], n[2] * 0.94, n[1] + (L[2] || 0), L[1] + acc, 'mel'); });
      });
      if (S.comp) {
        var P = COMP[S.comp][k % 2];
        if (half && (S.comp === 'long' || S.comp === 'roll')) P = [[0, 3.9, .5], [4, 3.8, .48]];
        P.forEach(function (h) {
          at(h[0])[2].forEach(function (m, j) { add(S.ci || 'epc', o + h[0] + (S.comp === 'roll' ? j * 0.22 : j * 0.02), lim(h[0], h[1]) - (S.comp === 'roll' ? j * 0.22 : 0), m, h[2] * (S.cv || 1), 'comp'); });
        });
      }
      if (S.pad) (half ? [0, 4] : [0]).forEach(function (p) { at(p)[2].forEach(function (m) { add('pad', o + p, half ? 3.9 : 7.8, m, S.pad, 'pad'); }); });
      if (S.ost) { /* 3-3-2のマリンバ */
        [0, 1, 2, 3, 2, 1, 2, 3].forEach(function (x, p) { var c = at(p)[2]; add('mar', o + p, 0.9, c[x % c.length] + 12, S.ost * ([0, 3, 6].indexOf(p) >= 0 ? 1 : 0.62), 'ost'); });
      }
      if (S.bass) {
        var R = at(0), Q = at(4), v = S.bv || 0.7;
        if (S.bass === 'bossa') {
          add('bas', o, 2.6, R[0], v, 'bass'); add('bas', o + 3, 0.85, half ? R[0] : R[1], v * 0.7, 'bass');
          add('bas', o + 4, 2.6, half ? Q[0] : R[1], v * 0.92, 'bass'); add('bas', o + 7, 0.85, half ? Q[1] : R[0], v * 0.66, 'bass');
        } else if (S.bass === 'two') {
          add('bas', o, half ? 3.7 : 5.6, R[0], v, 'bass'); if (half) add('bas', o + 4, 3.6, Q[0], v * 0.9, 'bass'); else add('bas', o + 6, 1.7, R[1], v * 0.7, 'bass');
        } else for (var q = 0; q < 8; q++) add('bas', o + q, 0.7, at(q)[0], v * (q % 4 ? 0.62 : 1), 'bass');
      }
      if (S.dr) { var D = DR[S.dr]; Object.keys(D).forEach(function (n) {
        var pt = D[n].split('|'), s = pt[k % pt.length]; for (var x = 0; x < 16; x++) if (+s[x]) add(n, o + x / 2, 0.3, 0, +s[x] / 9 * (S.dv || 1), 'dr');
      }); }
      if (S.fill && S.fill.indexOf(k) >= 0) FILL.forEach(function (f) { var c = at(f[0])[2]; add(S.fi || 'mar', o + f[0], 0.9, c[f[1] % c.length] + 12, 0.34, 'fill'); });
      if (S.crash && k === 0) add('cym', o, 0.9, 0, 0.35, 'dr');
      bar++;
    });
  });
  ev.sort(function (a, b) { return a.p - b.p; });
  return { bpm: sc.bpm, sw: sc.sw || 0, gain: sc.gain || 1, len: bar * 8, bars: bar, ev: ev };
}
var SCORE = {}, SRC = {
  day: function () { return { bpm: 98, sw: 0.08, form: [
    { bars: DAY.A, lead: [['ep', .72]], comp: 'bossa', bass: 'bossa', dr: 'soft', fill: [3], fi: 'vib' },
    { bars: DAY.A2, lead: [['mar', .8], ['ep', .3]], comp: 'bossa', bass: 'bossa', dr: 'main', fill: [7], fi: 'vib' },
    { bars: DAY.B, lead: [['flu', .66]], comp: 'lazy', bass: 'two', pad: .6, dr: 'open' },
    { bars: DAY.C, lead: [['vib', .68], ['ep', .3]], comp: 'bossa', bass: 'bossa', pad: .35, dr: 'full', fill: [7], crash: 1 },
    { bars: DAY.A, lead: [['vib', .72]], comp: 'lazy', bass: 'two', dr: 'late', fill: [3] },
    { bars: DAY.A2, lead: [['flu', .6]], comp: 'bossa', bass: 'bossa', dr: 'main', fill: [7] },
    { bars: DAY.B, lead: [['ep', .7]], comp: 'long', bass: 'two', pad: .7, dr: 'soft', fill: [6], fi: 'vib' },
    { bars: DAY.C, lead: [['mar', .7], ['flu', .42]], comp: 'bossa', bass: 'bossa', pad: .35, dr: 'full', fill: [7], fi: 'vib', crash: 1 }
  ] }; },
  night: function () { return { bpm: 84, sw: 0.14, gain: 1.05, form: [
    { bars: NIGHT.A, lead: [['ep', .66]], comp: 'long', bass: 'two', dr: 'late', dv: .8 },
    { bars: NIGHT.A2, lead: [['vib', .66]], comp: 'lazy', bass: 'two', pad: .45, dr: 'late', fill: [7], fi: 'ep' },
    { bars: NIGHT.B, lead: [['flu', .58]], comp: 'lazy', bass: 'two', pad: .6, dr: 'soft', dv: .8 },
    { bars: NIGHT.C, lead: [['ep', .64], ['flu', .28]], comp: 'lazy', bass: 'bossa', bv: .62, pad: .5, dr: 'late', fill: [7], fi: 'vib' }
  ] }; },
  final: function () { return { bpm: 108, gain: 0.95, form: [
    { bars: FIN.slice(0, 8), lead: [['flu', .5]], ost: .5, bass: 'puls', bv: .55, pad: .5, dr: 'puls' },
    { bars: FIN.slice(8), lead: [['flu', .5], ['vib', .45]], ost: .55, bass: 'puls', bv: .62, pad: .75, dr: 'push' }
  ] }; },
  title: function () { return { bpm: 76, sw: 0.06, gain: 1.15, form: [
    { bars: DAY.A, lead: [['vib', .62]], comp: 'roll', bass: 'two', bv: .45, pad: .35 },
    { bars: DAY.A2, lead: [['ep', .62]], comp: 'roll', bass: 'two', bv: .5, pad: .5, dr: 'soft', dv: .6, fill: [7], fi: 'vib' }
  ] }; }
};
function score(n) { return SCORE[n] || (SCORE[n] = arrange(SRC[n]())); }
function secOf(sc, p) { /* 8分の位置→秒（わずかに跳ねる） */
  var b = Math.floor(p / 2), q = p - b * 2, s = sc.sw; q = q < 1 ? q * (1 + s) : 1 + s + (q - 1) * (1 - s);
  return (b * 2 + q) * 30 / sc.bpm;
}
/* 楽器ごとの音量比（小さいスピーカーでも旋律が前に出るように測って決めた） */
var MIX = { mel: 1.15, comp: 0.8, bass: 0.8, pad: 1, ost: 1.5, fill: 1, dr: 1 };
function sched(E, o, sc, e, t) {
  var human = e.part === 'dr' ? 0.004 : 0.007;
  E.I[e.i](o, Math.max(t + (Math.random() - 0.5) * human, E.ctx.currentTime), e.m, e.d * 30 / sc.bpm, e.v * sc.gain * (MIX[e.part] || 1) * (0.93 + Math.random() * 0.12));
}

/* ================= 効果音（ヘ長調でBGMとなじませる） ================= */
function seq(E, o, t, ins, step, notes, v) { notes.forEach(function (m, i) { if (m) E.I[ins](o, t + i * step, m, step * 0.95, v); }); }
var SE = {
  tap: function (E, o, t) { E.T(o, t, 620, 0.055, 0.3, { f2: 470, a: 0.002 }); E.N(o, t, 0.014, 0.14, { f: 2400, a: 0.001 }); },
  tick: function (E, o, t, p) { var k = p.pitch || 1; E.N(o, t, 0.022, 0.5, { f: 2300 * k, q: 3, a: 0.001 }); E.T(o, t, 980 * k, 0.03, 0.22, { f2: 760 * k, a: 0.001 }); },
  stop: function (E, o, t) { E.N(o, t, 0.03, 0.4, { f: 1500, q: 2, a: 0.001 }); E.T(o, t, 210, 0.16, 0.42, { f2: 120 }); [72, 77].forEach(function (m, i) { E.I.vib(o, t + 0.05 + i * 0.075, m, 0.35, 0.95); }); },
  hop: function (E, o, t, p) { var s = [0, 2, 4, 7, 9], i = clamp(p.i | 0, 0, 14), m = 65 + s[i % 5] + 12 * Math.floor(i / 5), f = hz(m);
    E.T(o, t, f * 0.75, 0.11, 0.3, { f2: f, gt: 0.045, wet: 0.1 }); E.T(o, t + 0.01, f * 3.93, 0.04, 0.05); E.N(o, t, 0.014, 0.12, { f: 1300 }); },
  coin: function (E, o, t, p) { var n = p.big ? [77, 81, 84, 89, 93, 96] : [84, 89]; n.forEach(function (m, i) { E.I.bel(o, t + i * (p.big ? 0.07 : 0.085), m, p.big ? 0.55 : 0.42, p.big ? 0.95 : 1.25); });
    E.N(o, t, 0.03, 0.09, { type: 'highpass', f: 6000 }); if (p.big) { [65, 69, 72].forEach(function (m) { E.I.ep(o, t + 0.02, m, 0.7, 0.45); }); for (var i = 0; i < 6; i++) E.N(o, t + 0.1 + i * 0.075, 0.03, 0.06, { f: 7000 + i * 300, q: 4, pan: i % 2 ? .3 : -.3 }); } },
  /* 給料日：レジの引き出し「チャ」→ 硬貨の鈴「リーン」。金属らしく、倍音の比をわざとずらす */
  pay: function (E, o, t) { E.N(o, t, 0.022, 0.5, { type: 'highpass', f: 5200, a: 0.001 }); E.N(o, t + 0.055, 0.028, 0.42, { f: 3300, q: 1.6, a: 0.001 }); E.T(o, t + 0.055, 2350, 0.05, 0.16, { a: 0.001 });
    [[0.115, 1], [0.205, 0.72]].forEach(function (c, k) { [[2637, 0.3, 0.85], [2637 * 1.505, 0.2, 0.65], [2637 * 2.03, 0.13, 0.5], [2637 * 2.74, 0.07, 0.32]].forEach(function (p) { E.T(o, t + c[0], p[0] * (k ? 1.122 : 1), p[2], p[1] * c[1], { a: 0.001, wet: 0.22, pan: k ? 0.2 : -0.15 }); }); });
    [84, 91].forEach(function (m, i) { E.I.bel(o, t + 0.3 + i * 0.07, m, 0.5, 0.45); }); },
  lose: function (E, o, t) { [76, 72, 69, 65].forEach(function (m, i) { E.I.mar(o, t + i * 0.085, m, 0.1, 1); }); E.T(o, t + 0.36, 260, 0.3, 0.34, { f2: 105, type: 'triangle', lp: 900, vib: 0.05, vr: 13 }); },
  heartUp: function (E, o, t) { [69, 72, 77, 81].forEach(function (m, i) { E.I.vib(o, t + i * 0.07, m, 0.3, 0.8); }); E.I.bel(o, t + 0.29, 89, 0.45, 0.6); },
  heartDown: function (E, o, t) { E.I.flu(o, t, 72, 0.16, 1.25); E.I.flu(o, t + 0.17, 68, 0.16, 1.15); E.T(o, t + 0.34, hz(65), 0.36, 0.2, { type: 'triangle', lp: 1300, f2: hz(60), a: 0.03, wet: 0.3, vib: 0.012 }); },
  card: function (E, o, t) { E.N(o, t, 0.1, 0.42, { f: 1400, f2: 5200, q: 0.8, a: 0.05, wet: 0.1 }); E.N(o, t + 0.13, 0.02, 0.26, { f: 2600, q: 1 }); E.I.mar(o, t + 0.13, 81, 0.1, 0.55); },
  use: function (E, o, t) { E.N(o, t, 0.22, 0.2, { f: 900, f2: 6500, q: 1.2, a: 0.06, wet: 0.3 }); [72, 74, 79, 84, 86].forEach(function (m, i) { E.I.vib(o, t + 0.05 + i * 0.05, m, 0.3, 0.68); }); },
  stamp: function (E, o, t) { E.T(o, t, 230, 0.13, 0.42, { f2: 95, gt: 0.06, a: 0.002 }); E.T(o, t, 640, 0.085, 0.3, { f2: 380 }); E.N(o, t, 0.04, 0.6, { f: 900, q: 0.7, a: 0.001, wet: 0.12 }); E.I.bel(o, t + 0.13, 89, 0.4, 0.5); },
  album: function (E, o, t) { E.duck(t, 0.35, 2.2); [[53, 60, 65, 69], [55, 62, 67, 70], [57, 64, 69, 72], [58, 65, 69, 74, 77]].forEach(function (c, i) { var u = t + i * 0.17; c.forEach(function (m) { E.I.ep(o, u, m, i < 3 ? 0.16 : 1.5, 0.62); }); E.I.bel(o, u, c[c.length - 1] + 12, i < 3 ? 0.4 : 1.3, 0.85); });
    [81, 84, 86, 89, 93].forEach(function (m, i) { E.I.vib(o, t + 0.66 + i * 0.07, m, 0.9, 0.55); }); E.I.cym(o, t + 0.51, 0, 1.1, 0.8); },
  news: function (E, o, t) { E.duck(t, 0.4, 1.9); [74, 81, 79, 84].forEach(function (m, i) { var u = t + [0, 0.27, 0.54, 0.9][i], l = i === 3 ? 1.1 : 0.7; E.T(o, u, hz(m), l, 0.24, { a: 0.006, wet: 0.45 }); E.T(o, u, hz(m) * 2, l * 0.6, 0.06, { wet: 0.3 }); E.T(o, u, hz(m - 12), l, 0.09, { wet: 0.3 }); }); },
  train: function (E, o, t) { E.duck(t, 0.6, 1.8); E.N(o, t, 0.75, 0.2, { type: 'lowpass', f: 480, a: 0.35, h: 0.9 }); E.N(o, t, 0.7, 0.09, { f: 1500, q: 0.6, a: 0.4, h: 0.9 });
    [0.12, 0.68, 1.24].forEach(function (b, k) { [0, 0.13].forEach(function (x, j) { var u = t + b + x, pn = -0.35 + k * 0.35; E.T(o, u, (j ? 150 : 190), 0.12, 0.36, { f2: j ? 72 : 88, gt: 0.06, a: 0.002, pan: pn }); E.N(o, u, 0.07, 1.0, { f: j ? 620 : 820, q: 1.2, a: 0.001, pan: pn, wet: 0.12 }); E.N(o, u, 0.02, 0.09, { f: 3100, q: 4, pan: pn }); }); }); },
  sleep: function (E, o, t) { E.duck(t, 0.5, 1.6); [79, 76, 73, 70].forEach(function (m, i) { E.T(o, t + i * 0.24, hz(m), 0.12, 0.24, { type: 'triangle', lp: 1900, f2: hz(m - 2), a: 0.02, h: 0.1, wet: 0.25, vib: 0.012 }); }); E.T(o, t + 0.98, hz(66), 0.55, 0.26, { type: 'triangle', lp: 1500, f2: hz(47), a: 0.03, wet: 0.3, vib: 0.03, vr: 6 }); E.T(o, t + 1.6, 420, 0.07, 0.24, { f2: 900, a: 0.01 }); },
  exam: function (E, o, t) { E.duck(t, 0.35, 2.0); [[0, 1], [0.42, 0.75], [0.84, 0.85], [1.12, 0.7], [1.33, 0.8], [1.54, 1.05]].forEach(function (h, i) { E.I.tim(o, t + h[0], i === 5 ? 45 : 50, 0.4, h[1] * 1.15); }); E.I.pad(o, t, 62, 1.5, 1.1); E.I.pad(o, t, 63 + 6, 1.5, 0.9); E.I.pad(o, t, 77, 1.5, 0.7); },
  ok: function (E, o, t) { E.duck(t, 0.35, 1.4); [[0, .1, [65, 69, 72]], [.13, .1, [65, 69, 72]], [.26, .1, [67, 70, 74]], [.42, .75, [69, 72, 77, 81]]].forEach(function (h) { h[2].forEach(function (m) { E.I.bra(o, t + h[0], m, h[1], 0.85); }); }); E.I.tim(o, t + 0.42, 41, 0.4, 0.8); E.I.cym(o, t + 0.42, 0, 0.8, 0.9); E.I.bel(o, t + 0.44, 93, 0.8, 0.7); },
  ng: function (E, o, t) { E.duck(t, 0.4, 1.6); var tb = function (u, m, m2, h, v, wob) { E.T(o, u, hz(m), 0.16, v, { type: 'sawtooth', lp: 620, q: 3, f2: hz(m2), gt: h + 0.16, a: 0.035, h: h, vib: wob, vr: 6.5, wet: 0.2 }); E.T(o, u, hz(m) * 2, 0.12, v * 0.22, { f2: hz(m2) * 2, gt: h + 0.12, a: 0.04, h: h, vib: wob, vr: 6.5 }); };
    tb(t, 57, 56.6, 0.14, 0.36, 0); tb(t + 0.34, 54, 53.7, 0.14, 0.36, 0); tb(t + 0.7, 56, 47, 0.62, 0.38, 0.022); E.T(o, t + 1.5, 150, 0.1, 0.4, { f2: 70 }); },
  love: function (E, o, t) { E.duck(t, 0.3, 2.9); [[0, [58, 62, 65, 69]], [.55, [57, 60, 64, 69]], [1.1, [58, 62, 65, 67]], [1.65, [57, 60, 65, 69]]].forEach(function (c, k) { c[1].forEach(function (m, j) { E.I.ep(o, t + c[0] + j * 0.03, m, k === 3 ? 1.3 : 0.52, 0.55); }); });
    [[0, 77, .3], [.28, 81, .25], [.55, 84, .5], [1.1, 82, .25], [1.38, 79, .25], [1.65, 81, 1.2]].forEach(function (n) { E.I.vib(o, t + n[0], n[1], n[2], 0.85); E.I.bel(o, t + n[0], n[1] + 12, 0.7, 0.45); }); [96, 93, 96, 101].forEach(function (m, i) { E.I.bel(o, t + 1.95 + i * 0.13, m, 0.7, 0.5); }); },
  born: function (E, o, t) { E.duck(t, 0.35, 2.0); [84, 81, 84, 86, 89].forEach(function (m, i) { E.I.bel(o, t + [0, .2, .4, .6, .85][i], m, i === 4 ? 1.0 : 0.5, 1.05); }); [[0, [65, 69, 72]], [.4, [65, 70, 74]], [.85, [65, 69, 72, 77]]].forEach(function (c) { c[1].forEach(function (m) { E.I.vib(o, t + c[0], m, c[0] > .8 ? 0.9 : 0.36, 0.42); }); }); E.T(o, t + 1.25, 760, 0.12, 0.13, { f2: 1240, a: 0.02, wet: 0.2 }); E.T(o, t + 1.42, 860, 0.13, 0.13, { f2: 1420, a: 0.02, wet: 0.2 }); },
  goal: function (E, o, t) { E.duck(t, 0.3, 2.3); seq(E, o, t, 'mar', 0.075, [60, 65, 69, 72, 77, 81], 0.8); [[.48, .2, [65, 69, 72, 77]], [.72, .2, [65, 70, 74, 79]], [.96, 1.1, [65, 69, 72, 81]]].forEach(function (h) { h[2].forEach(function (m) { E.I.bra(o, t + h[0], m, h[1], 0.8); }); }); E.I.tim(o, t + .48, 48, .3, .7); E.I.tim(o, t + .96, 41, .5, .95); E.I.cym(o, t + .96, 0, 1.2, 1); [89, 93, 96].forEach(function (m, i) { E.I.bel(o, t + 1.1 + i * 0.1, m, 0.8, 0.6); }); },
  drum: function (E, o, t, p) { var S = clamp(p.sec || 2, 0.4, 8), n = Math.floor(S / 0.055); E.duck(t, 0.35, S + 0.4);
    for (var i = 0; i < n; i++) { var k = i / n, v = 0.3 + 0.7 * k * k; E.N(o, t + i * 0.055, 0.065, 0.8 * v * (i % 2 ? 0.85 : 1), { f: 1500, q: 0.45, a: 0.002, wet: 0.12, pan: i % 2 ? .12 : -.12 }); if (i % 2 === 0) E.T(o, t + i * 0.055, 185, 0.07, 0.2 * v, { f2: 150 }); }
    E.N(o, t + S, 0.16, 0.5, { f: 1300, q: 0.4, a: 0.001, wet: 0.3 }); E.I.tim(o, t + S, 41, 0.4, 1); E.I.cym(o, t + S, 0, 0.8, 1); },
  reveal: function (E, o, t) { E.N(o, t, 0.05, 0.2, { f: 900, q: 0.8 }); [65, 72, 77, 81].forEach(function (m) { E.I.ep(o, t, m, 0.6, 0.72); }); E.I.bel(o, t + 0.03, 89, 0.7, 0.8); },
  win: function (E, o, t) { E.duck(t, 0.15, 4.0); /* 主題の輪（C-D-A）を大きく開いた形 */
    [[0, 72, .22], [.26, 74, .12], [.39, 81, .5], [.96, 79, .12], [1.09, 77, .12], [1.22, 79, .4], [1.7, 81, .14], [1.87, 82, .14], [2.04, 84, 1.45]].forEach(function (n) { E.I.bra(o, t + n[0], n[1], n[2], 1.25); });
    [[0, .3, [60, 65, 69]], [.39, .5, [62, 65, 69]], [.96, .34, [62, 65, 70]], [1.22, .42, [60, 65, 67]], [1.7, .3, [61, 65, 70]], [2.04, 1.4, [60, 65, 69, 77]]].forEach(function (c) { c[2].forEach(function (m) { E.I.bra(o, t + c[0], m, c[1], 0.6); }); });
    [[0, 41], [.39, 38], [.96, 43], [1.22, 36], [1.7, 46], [2.04, 41]].forEach(function (b) { E.I.tim(o, t + b[0], b[1], .4, .6); E.I.bas(o, t + b[0], b[1], b[0] > 2 ? 1.2 : .28, 0.55); });
    E.I.cym(o, t + .39, 0, .7, .7); E.I.cym(o, t + 2.04, 0, 1.6, 1.2); [89, 93, 96, 101, 96, 101].forEach(function (m, i) { E.I.bel(o, t + 2.2 + i * 0.13, m, 0.7, 0.6); }); },
  turn: function (E, o, t) { [72, 79].forEach(function (m, i) { E.I.vib(o, t + i * 0.13, m, i ? 0.5 : 0.2, 0.95); E.I.mar(o, t + i * 0.13, m, 0.2, 0.45); }); }
};
/* 音量のそろえ（測定して決めた倍率） */
var TRIM = { pay: 1.15, tap: 1.25, tick: 1.5, hop: 1.3, coin: 1.6, card: 1.45, turn: 0.85, heartUp: 0.8, heartDown: 1.1, use: 0.8, ng: 0.78, stop: 0.9, reveal: 0.95, news: 0.95, stamp: 0.95 };

/* ================= 本番の動作 ================= */
var E = null, ctx = null, vB = 0.6, vS = 0.9, want = null, cur = null, timer = 0, paused = false, live = [], lastAt = {};
function wake() { if (ctx && !paused && ctx.state !== 'running') { var p = ctx.resume(); p && p.catch && p.catch(function () {}); } }
/* 音の装置を作る（作り直しにも使う） */
function make() {
  try { ctx = new AC({ latencyHint: 'balanced' }); } catch (e) { ctx = new AC(); }
  E = Engine(ctx); E.setVol(vB, vS, true); lastAt = {}; live = []; cur = null; clock();
  var s = ctx.createBufferSource(); s.buffer = ctx.createBuffer(1, 1, ctx.sampleRate); s.connect(ctx.destination); s.start(0);
}
function rebuild() { var old = ctx; make(); lastT = -1; still = 0; try { old && old.close && old.close().catch(function () {}); } catch (e) {} wake(); if (want) startBgm(want); }
/* 画面にさわったとき：止まったままなら起こし、起きなければ作り直す */
function touch() {
  if (document.hidden) return; paused = false;
  if (still >= 2) { rebuild(); return; }
  wake(); if (cur && !cur.src && !timer) clock();
}
/* 2秒ごとの見張り：表示中なのに音の時計が進んでいなければ起こす。だめなら画面に知らせる（still>=2） */
var lastT = -1, still = 0;
function watch() {
  if (!ctx || document.hidden) { lastT = -1; still = 0; return; }
  paused = false; var ok = ctx.state === 'running' && ctx.currentTime !== lastT; lastT = ctx.currentTime;
  if (ok) still = 0; else { still++; wake(); }
  live = live.filter(function (x) { if (x.end > ctx.currentTime) return true; drop(x.o); return false; });
  if (Snd.onstate) Snd.onstate(still < 2);
}
function drop(o) { try { o.d.disconnect(); o.w.disconnect(); } catch (e) {} } /* 鳴り終わった音の線を外す（ためると重くなり、長く遊ぶと音が消える） */
function fire(EE, dst, name, t, opt) {
  var o = EE.bus(dst), g = TRIM[name] || 1; o.d.gain.value = g; o.w.gain.value = g; SE[name](EE, o, t, opt || {}); return o;
}
function kill(o, t, r) { [o.d, o.w].forEach(function (g) { g.gain.cancelScheduledValues(t); g.gain.setTargetAtTime(0, t, r); }); setTimeout(function () { o.d.disconnect(); o.w.disconnect(); }, r * 7000 + 200); }
/* 録音ずみのBGM（bgm-名前.js）。計算が軽く、3Dが重いときも音が途切れない。読めないときだけ、その場で合成する */
var REC = {}, base = (document.currentScript && document.currentScript.src || '').replace(/[^\/]*$/, '');
function record(name, done) {
  var R = REC[name]; if (R) { R.buf ? done(R) : R.bad ? done(null) : R.q.push(done); return; }
  R = REC[name] = { q: [done] }; var end = function (b) { R.buf = b; R.bad = !b; R.q.splice(0).forEach(function (f) { f(b ? R : null); }); };
  var s = document.createElement('script'); s.src = base + 'bgm-' + name + '.js'; s.onerror = function () { end(null); };
  s.onload = function () { try { var d = window.BGMDATA[name], x = atob(d.d), u = new Uint8Array(x.length); for (var i = 0; i < x.length; i++) u[i] = x.charCodeAt(i); d.d = ''; R.s = d.s; R.L = d.L;
    ctx.decodeAudioData(u.buffer, function (b) { end(b); }, function () { end(null); }); } catch (e) { end(null); } };
  document.head.appendChild(s);
}
function startBgm(name) {
  if (cur && cur.name !== name) { if (cur.src) { var old = cur; kill(cur.o, ctx.currentTime, 0.28); setTimeout(function () { try { old.src.stop(); } catch (e) {} }, 2200); } else if (cur.o) kill(cur.o, ctx.currentTime, 0.28); cur = null; clock(); }
  if (!name) return;
  record(name, function (R) {
    if (want !== name || cur && cur.name === name) return; if (!R) return synth(name);
    var t = ctx.currentTime, g = ctx.createGain(), z = ctx.createGain(), s = ctx.createBufferSource(); s.buffer = R.buf; s.loop = true; s.loopStart = R.s; s.loopEnd = R.s + R.L; s.connect(g); g.connect(E.B.duck);
    g.gain.setValueAtTime(EPS, t); g.gain.linearRampToValueAtTime(1, t + 0.9); s.start(t + 0.05, R.s); cur = { name: name, src: s, o: { d: g, w: z } };
  });
}
function synth(name) {
  var t = ctx.currentTime;
  if (cur) { kill(cur.o, t, 0.28); cur = null; }
  if (name) {
    var o = E.bus(E.B), t0 = t + 0.12; [o.d, o.w].forEach(function (g) { g.gain.setValueAtTime(EPS, t); g.gain.linearRampToValueAtTime(1, t + 0.9); });
    cur = { name: name, o: o, sc: score(name), t0: t0, i: 0 }; pump();
  }
  clock();
}
/* 0.1秒ごとに、0.4秒先までを予約する */
function pump() {
  if (!cur || cur.src || paused) return; var c = cur, now = ctx.currentTime, sc = c.sc;
  for (var guard = 0; guard < 600; guard++) {
    if (c.i >= sc.ev.length) { c.i = 0; c.t0 += secOf(sc, sc.len); }
    var e = sc.ev[c.i], t = c.t0 + secOf(sc, e.p);
    if (t > now + 0.4) break;
    if (t > now - 0.03 && vB > 0) sched(E, c.o, sc, e, t); /* 遅れすぎた音は捨て、固めて鳴らさない */
    c.i++;
  }
}
function clock() { clearInterval(timer); timer = 0; if (cur && !cur.src && !paused) timer = setInterval(pump, 100); }

var Snd = window.Snd = {
  names: Object.keys(SE), bgms: Object.keys(SRC),
  init: function () {
    if (!AC) return false;
    if (!ctx) {
      make();
      /* iPhoneは電話や他アプリの後に止まったままになるので、次のタップで起こす */
      ['touchend', 'pointerdown', 'keydown'].forEach(function (n) { document.addEventListener(n, touch, { passive: true, capture: true }); });
      wake(); if (want) startBgm(want); setInterval(watch, 2000);
    } else wake();
    return true;
  },
  vol: function (v) {
    if (v) { if (v.bgm != null) vB = clamp(+v.bgm || 0, 0, 1); if (v.se != null) vS = clamp(+v.se || 0, 0, 1); if (E) E.setVol(vB, vS); }
    return { bgm: vB, se: vS };
  },
  play: function (name, opt) {
    if (!E || paused || !SE[name] || vS <= 0) return null; wake();
    if (ctx.state !== 'running') { if (ctx.currentTime > 0) return null; } /* 止まっている間の音をためない（最初の1回だけ許す） */
    var t = ctx.currentTime, gap = name === 'tick' ? 0.03 : 0.045; if (t - (lastAt[name] == null ? -9 : lastAt[name]) < gap) return null; lastAt[name] = t;
    live = live.filter(function (x) { if (x.end > t) return true; drop(x.o); return false; });
    while (live.length >= 7) kill(live.shift().o, t, 0.03);
    var o = fire(E, E.S, name, t + 0.005, opt), h = { o: o, end: t + (name === 'drum' ? ((opt && opt.sec) || 2) + 1 : name === 'win' ? 4.2 : name === 'tick' || name === 'tap' || name === 'hop' ? 0.2 : 2.2) };
    live.push(h); return { stop: function () { h.end = 0; kill(o, ctx.currentTime, 0.05); } };
  },
  bgm: function (name) { name = SRC[name] ? name : null; if (name === want && (!E || (cur ? cur.name : null) === name)) return; want = name; if (E) startBgm(name); },
  redo: function () { if (!ctx) return Snd.init(); paused = false; rebuild(); return true; },
  pause: function () { paused = true; clock(); if (ctx && ctx.state === 'running') ctx.suspend().catch(function () {}); },
  resume: function () { paused = false; wake(); clock(); },
  /* 検査用：同じエンジンでオフライン描画／譜面データ */
  _test: {
    score: score, secOf: secOf,
    tape: function (name) { /* 前の周の余韻3秒＋1周＋おまけ0.5秒 */
      var sr = 44100, sc = score(name), L = secOf(sc, sc.len), c = new OAC(2, Math.ceil((L + 3.5) * sr), sr), e = Engine(c, true); e.setVol(1, 1, true); e.B.vd.gain.value = 1; e.B.vw.gain.value = 1;
      var o = e.bus(e.B), Q = []; for (var r = -1; r < 2; r++) sc.ev.forEach(function (x) { var t = 3 + r * L + secOf(sc, x.p); if (t >= 0 && t < L + 3.4) Q.push([t, x]); });
      Q.sort(function (p, q) { return p[0] - q[0]; }); var qi = 0, put = function (to) { while (qi < Q.length && Q[qi][0] < to) { sched(e, o, sc, Q[qi][1], Q[qi][0]); qi++; } }; put(2.5);
      for (var k = 2; k < L + 3; k += 2) (function (k) { c.suspend(k).then(function () { put(k + 2.5); c.resume(); }); })(k); /* 少しずつ予約して速く書き出す */
      return c.startRendering().then(function (b) { return { b: b, L: L }; });
    },
    render: function (kind, name, sec, opt, vol) {
      var sr = 44100, c = new OAC(2, Math.ceil(sec * sr), sr), e = Engine(c); vol = vol || {}; e.setVol(vol.bgm == null ? 0.6 : vol.bgm, vol.se == null ? 0.9 : vol.se, true);
      if (kind !== 'se') { var sc = score(kind === 'mix' ? 'day' : name), o = e.bus(e.B), base = 0.05, L = secOf(sc, sc.len), from = (opt && opt.from) || 0; for (var r = 0; r < 4; r++) sc.ev.forEach(function (x) { var t = base + r * L + secOf(sc, x.p) - from; if (t >= 0 && t < sec && (!opt || !opt.part || opt.part === x.part)) sched(e, o, sc, x, t); }); }
      if (kind === 'se') fire(e, e.S, name, 0.5, opt);
      if (kind === 'mix') name.forEach(function (n) { fire(e, e.S, n[0], n[1], n[2]); });
      return c.startRendering();
    }
  }
};
})();
