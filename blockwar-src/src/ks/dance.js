// dance.js — kind 6 full-length dance (27.2s synced to BGM6, 28-element T array in degrees)
// Deterministic function of elapsed seconds t (0..27.2s); no per-frame allocations, no randomness.

export const DANCE6_MS = 28000;
const SYNC_OFFSET = 0.45; // matches extracted BGM6 lead-in so beat drop hits right on part1 start

const sin = Math.sin, clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const lerp = (a, b, u) => a + (b - a) * u;
const ez = u => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); };

const A = new Float64Array(28), B = new Float64Array(28);

function zero(p) { p.fill(0); }

function mixTo(out, a, b, u) {
  for (let i = 0; i < 28; i++) out[i] = lerp(a[i], b[i], u);
}

// Arms behind head: elbows wide, hands tucked cleanly behind head without clipping
function armsHead(p) {
  p[11] = -18; p[12] = 118; p[13] = -95; p[14] = 116;
  p[15] = -18; p[16] = 118; p[17] = -95; p[18] = 116;
}

// Both arms thrust straight forward (-z)
function armsForward(p, pump) {
  p[11] = 90 + pump * 6; p[12] = 8; p[13] = 0; p[14] = 4;
  p[15] = 90 + pump * 6; p[16] = 8; p[17] = 0; p[18] = 4;
}

// 0.00..1.38s: standby with hands behind head (hold still until the beat drops!)
function part0(p) {
  zero(p);
  armsHead(p);
  p[19] = 2; p[20] = 4; p[22] = 4;
  p[23] = 2; p[24] = 4; p[26] = 4;
}

// 1.38..5.10s: hands behind head + twisted X-cross & outer kick steps (8 steps, BPM 130)
function part1(p, t) {
  zero(p);
  armsHead(p);
  const lt = t - 1.38, dur = 0.4615, idx = Math.floor(lt / dur), u = (lt % dur) / dur;
  const dir = idx % 2 === 0 ? -1 : 1; // alternate left, right, left, right
  const out = sin(clamp(u / 0.5, 0, 1) * Math.PI);
  const cross = sin(clamp((u - 0.45) / 0.55, 0, 1) * Math.PI);

  p[0] = dir * cross * 18;
  p[6] = -dir * cross * 15;
  p[9] = -p[0] - p[6];
  p[5] = 4;

  const aF = 8 + out * 20 + cross * 32;
  const aO = 8 + out * 38 - cross * 26;
  const aTw = -out * 25 + cross * 32;
  const aK = 12 + out * 32 + cross * 30;
  const sF = 10 - cross * 12;
  const sO = 6 - cross * 14;
  const sTw = -cross * 20;
  const sK = 16 + cross * 22;

  if (dir > 0) {
    p[23] = aF; p[24] = aO; p[25] = aTw; p[26] = aK;
    p[19] = sF; p[20] = sO; p[21] = sTw; p[22] = sK;
  } else {
    p[19] = aF; p[20] = aO; p[21] = aTw; p[22] = aK;
    p[23] = sF; p[24] = sO; p[25] = sTw; p[26] = sK;
  }
}

// 4.95..8.55s: arms forward + wide turnout squat & diagonal outer leg kick (8 steps)
function part2(p, t) {
  zero(p);
  const lt = t - 4.95, dur = 0.45, idx = Math.floor(lt / dur), u = (lt % dur) / dur;
  const isLeft = idx % 2 === 0;
  armsForward(p, sin(u * Math.PI) * 0.5);

  const lift = sin(clamp(u / 0.48, 0, 1) * Math.PI);
  const ext = sin(clamp((u - 0.38) / 0.55, 0, 1) * Math.PI);

  p[5] = -6;
  p[7] = (isLeft ? -1 : 1) * ext * 5;

  const aF = 24 + lift * 28 - ext * 10;
  const aO = 22 + lift * 18 + ext * 30;
  const aTw = -36 - lift * 14;
  const aK = 48 + lift * 36 - ext * 38;
  const sF = 30, sO = 20, sTw = -30, sK = 56;

  if (isLeft) {
    p[19] = aF; p[20] = aO; p[21] = aTw; p[22] = aK;
    p[23] = sF; p[24] = sO; p[25] = sTw; p[26] = sK;
  } else {
    p[23] = aF; p[24] = aO; p[25] = aTw; p[26] = aK;
    p[19] = sF; p[20] = sO; p[21] = sTw; p[22] = sK;
  }
}

// 8.55..12.15s: hands behind head + wide stance front/back pelvis thrust (front 4x -> 180 back 4x)
function part3(p, t) {
  zero(p);
  armsHead(p);
  const lt = t - 8.55;
  const turn = ez((lt - 1.70) / 0.32);
  p[0] = 180 * turn;
  p[4] = lt < 0.20 ? sin((lt / 0.20) * Math.PI) * 0.14 : 0;

  const raw = sin((Math.max(0, lt - 0.15) / 0.4615) * Math.PI * 2);
  const thrust = Math.sign(raw) * Math.pow(Math.abs(raw), 0.7);
  const crouch = (1 - thrust) * 0.5;

  p[1] = thrust * 16 - 4;
  p[5] = thrust * 22 - 4;
  p[8] = -thrust * 18;

  const f = 6 + crouch * 38, k = 10 + crouch * 68;
  p[19] = f; p[20] = 28; p[21] = -26; p[22] = k;
  p[23] = f; p[24] = 28; p[25] = -26; p[26] = k;
}

// 12.15..15.10s: arms forward + turning sideways->front with rapid kicking hop steps
function part4(p, t) {
  zero(p);
  const lt = t - 12.15;
  const r1 = ez(lt / 0.35) * 0.5;
  const r2 = ez((lt - 0.95) / 0.70) * 0.5;
  p[0] = 180 + 180 * (r1 + r2);

  const dur = 0.33, idx = Math.floor(lt / dur), u = (lt % dur) / dur;
  const isLeft = idx % 2 === 0;

  armsForward(p, sin(u * Math.PI) * 0.4);
  p[4] = sin(clamp(u / 0.50, 0, 1) * Math.PI) * 0.14;

  const kick = sin(clamp((u - 0.12) / 0.85, 0, 1) * Math.PI);
  p[5] = kick * 8;
  p[6] = (isLeft ? -1 : 1) * kick * 8;

  const kF = 22 + kick * 60, kO = 8 + kick * 12, kK = 20 - kick * 16;
  const lF = -10 + (1 - kick) * 16, lO = 8, lK = 16 + (1 - kick) * 20;

  if (isLeft) {
    p[19] = kF; p[20] = kO; p[22] = kK;
    p[23] = lF; p[24] = lO; p[26] = lK;
  } else {
    p[23] = kF; p[24] = kO; p[26] = kK;
    p[19] = lF; p[20] = lO; p[22] = lK;
  }
}

// 15.10..16.15s: jumping scissors high kick -> crouch landing
function part5(p, t) {
  zero(p);
  const lt = t - 15.10;
  p[0] = 360;
  if (lt < 0.72) {
    const u = lt / 0.72;
    p[4] = sin(u * Math.PI) * 0.32;
    const k1 = sin(clamp(u / 0.55, 0, 1) * Math.PI);
    const k2 = sin(clamp((u - 0.35) / 0.65, 0, 1) * Math.PI);
    p[11] = 16; p[12] = 115 - k2 * 25; p[14] = 12;
    p[15] = 16; p[16] = 115 - k1 * 25; p[18] = 12;
    p[5] = Math.max(k1, k2) * 20;
    p[7] = (k2 - k1) * 14;
    p[23] = 12 + k1 * 88; p[24] = 10; p[26] = 18 - k1 * 12;
    p[19] = 12 + k2 * 98; p[20] = 12 + k2 * 10; p[22] = 14 - k2 * 10;
  } else {
    const c = sin(((lt - 0.72) / 0.33) * Math.PI);
    p[11] = 12; p[12] = 65; p[14] = 24;
    p[15] = 12; p[16] = 65; p[18] = 24;
    p[5] = -c * 20;
    p[19] = 18 + c * 52; p[20] = 22; p[22] = 30 + c * 74;
    p[23] = 18 + c * 52; p[24] = 22; p[26] = 30 + c * 74;
  }
}

// Wing spread & side step (used at 16.15..17.75s and 19.35..21.25s)
function partWing(p, lt, duration) {
  zero(p);
  p[0] = 360;
  const half = duration * 0.5, isRight = lt >= half, u = (lt % half) / half;
  const open = sin(clamp(u / 0.65, 0, 1) * Math.PI);
  const fold = sin(clamp((u - 0.55) / 0.45, 0, 1) * Math.PI);

  p[7] = (isRight ? -1 : 1) * open * 6;
  // Arms spread horizontally <-> fold elbows near shoulders
  p[11] = 4; p[12] = lerp(52, 92, open) + fold * 14; p[13] = -fold * 80; p[14] = 8 + fold * 105;
  p[15] = 4; p[16] = lerp(52, 92, open) + fold * 14; p[17] = -fold * 80; p[18] = 8 + fold * 105;

  const big = 4 + open * 28, small = 4 + open * 8;
  p[19] = 10 + open * 12; p[20] = isRight ? small : big; p[22] = 16 + open * 20;
  p[23] = 10 + open * 12; p[24] = isRight ? big : small; p[26] = 16 + open * 20;
}

// Wide stance torso isolation slide (used at 17.75..19.35s and 21.25..22.65s)
function partSlide(p, lt, duration) {
  zero(p);
  p[0] = 360;
  const u = clamp(lt / duration, 0, 1);
  p[4] = u < 0.12 ? sin((u / 0.12) * Math.PI) * 0.10 : 0;
  const s = sin(clamp((u - 0.10) / 0.85, 0, 1) * Math.PI * 2.5);

  p[7] = -s * 14;
  p[10] = s * 10;
  p[11] = 4; p[12] = 12 - s * 4; p[14] = 8;
  p[15] = 4; p[16] = 12 + s * 4; p[18] = 8;

  const w = u > 0.88 ? 1 - ez((u - 0.88) / 0.12) : 1;
  p[19] = 14 * w; p[20] = 26 * w + 4; p[21] = -18 * w; p[22] = 28 * w;
  p[23] = 14 * w; p[24] = 26 * w + 4; p[25] = -18 * w; p[26] = 28 * w;
}

// 22.65..24.55s: arm swing turn -> back-facing forward bend preparation
function part10(p, t) {
  zero(p);
  const lt = t - 22.65;
  if (lt < 0.68) {
    const u = lt / 0.68, sw = sin(u * Math.PI);
    p[0] = 360 + u * 26;
    p[15] = 18 + sw * 135; p[16] = 22; p[18] = 16;
    p[11] = 12; p[12] = 28; p[14] = 14;
    p[19] = 14; p[20] = 18; p[22] = 28;
    p[23] = 16; p[24] = 18; p[26] = 30;
  } else {
    const u = (lt - 0.68) / 1.22, turn = ez(u / 0.55), bend = ez((u - 0.35) / 0.65);
    p[0] = 386 + turn * 154; // -> 540 (facing away)
    p[5] = -bend * 52;
    p[15] = bend * 85; p[16] = 22; p[18] = 8;
    p[11] = -bend * 18; p[12] = 48; p[14] = 18;
    p[19] = 18 + bend * 20; p[20] = 14; p[22] = 32 + bend * 28;
    p[23] = 12 + bend * 26; p[24] = 14; p[26] = 24 + bend * 32;
  }
}

// 24.55..27.20s: one-hand handstand freeze (right hand straight down on floor, left leg extended)
function part11(p, t) {
  zero(p);
  const lt = t - 24.55;
  const u = ez(lt / 0.75); // 24.55..25.30s into freeze, then hold cleanly until end

  // Keep yaw at 540 deg: inverting X by 170 deg flips the face to look straight toward front (-z)
  p[0] = 540;
  p[1] = u * 170;
  p[2] = u * 26;
  p[8] = u * 12;
  p[10] = -u * 12;

  // Right arm straight overhead -> supports body vertically on the floor when inverted
  p[15] = 0; p[16] = lerp(22, 158, u); p[17] = 0; p[18] = 2;
  // Left arm reaching out toward extended left leg
  p[11] = 0; p[12] = lerp(48, 82, u); p[13] = 0; p[14] = 10;

  // Left leg extended straight out; right leg bent neatly
  p[19] = lerp(38, 4, u); p[20] = lerp(14, 92, u); p[22] = lerp(60, 4, u);
  p[23] = lerp(38, 36, u); p[24] = lerp(14, 32, u); p[26] = lerp(56, 108, u);
}

/**
 * Fill 28-element pose array T (degrees) for dance #6 at elapsed time t (0..27.8s).
 */
export function dance(t, T) {
  const ct = clamp(t - SYNC_OFFSET, 0, 27.5);

  if (ct < 1.35) { part0(T); return; }
  if (ct < 1.38) { part0(A); part1(B, 1.38); mixTo(T, A, B, ez((ct - 1.35) / 0.03)); return; }

  if (ct < 4.95) { part1(T, ct); return; }
  if (ct < 5.05) { part1(A, ct); part2(B, 5.05); mixTo(T, A, B, ez((ct - 4.95) / 0.10)); return; }

  if (ct < 8.45) { part2(T, ct); return; }
  if (ct < 8.55) { part2(A, ct); part3(B, 8.55); mixTo(T, A, B, ez((ct - 8.45) / 0.10)); return; }

  if (ct < 12.05) { part3(T, ct); return; }
  if (ct < 12.15) { part3(A, ct); part4(B, 12.15); mixTo(T, A, B, ez((ct - 12.05) / 0.10)); return; }

  if (ct < 15.02) { part4(T, ct); return; }
  if (ct < 15.10) { part4(A, ct); part5(B, 15.10); mixTo(T, A, B, ez((ct - 15.02) / 0.08)); return; }

  if (ct < 16.07) { part5(T, ct); return; }
  if (ct < 16.15) { part5(A, ct); partWing(B, 0, 1.60); mixTo(T, A, B, ez((ct - 16.07) / 0.08)); return; }

  if (ct < 17.67) { partWing(T, ct - 16.15, 1.60); return; }
  if (ct < 17.75) { partWing(A, 1.52, 1.60); partSlide(B, 0, 1.60); mixTo(T, A, B, ez((ct - 17.67) / 0.08)); return; }

  if (ct < 19.27) { partSlide(T, ct - 17.75, 1.60); return; }
  if (ct < 19.35) { partSlide(A, 1.52, 1.60); partWing(B, 0, 1.90); mixTo(T, A, B, ez((ct - 19.27) / 0.08)); return; }

  if (ct < 21.17) { partWing(T, ct - 19.35, 1.90); return; }
  if (ct < 21.25) { partWing(A, 1.82, 1.90); partSlide(B, 0, 1.40); mixTo(T, A, B, ez((ct - 21.17) / 0.08)); return; }

  if (ct < 22.57) { partSlide(T, ct - 21.25, 1.40); return; }
  if (ct < 22.65) { partSlide(A, 1.32, 1.40); part10(B, 22.65); mixTo(T, A, B, ez((ct - 22.57) / 0.08)); return; }

  if (ct < 24.47) { part10(T, ct); return; }
  if (ct < 24.55) { part10(A, ct); part11(B, 24.55); mixTo(T, A, B, ez((ct - 24.47) / 0.08)); return; }

  part11(T, ct);
}
