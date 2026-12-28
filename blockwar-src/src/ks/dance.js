// dance.js — kind 6 dance for throwing knife (pure pose writer for 28-element T array in degrees)
// Deterministic function of elapsed seconds t (0..5s); no per-frame allocations, no randomness.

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

// Part 1 (0.00..1.35s): hands behind head + twisted X-cross & outer kick steps
function part1(p, t) {
  zero(p);
  armsHead(p);
  const dur = 0.3375, idx = Math.floor(t / dur), u = (t % dur) / dur;
  const pattern = [1, -1, -1, 1];
  const dir = pattern[idx % 4];
  const out = sin(clamp(u / 0.5, 0, 1) * Math.PI);
  const cross = sin(clamp((u - 0.45) / 0.55, 0, 1) * Math.PI);

  p[0] = dir * cross * 18;
  p[6] = -dir * cross * 15;
  p[9] = -p[0] - p[6];
  p[5] = 4;

  // Active leg: wide outer kick -> twisted forward X-cross
  const aF = 8 + out * 20 + cross * 32;
  const aO = 8 + out * 38 - cross * 26;
  const aTw = -out * 25 + cross * 32;
  const aK = 12 + out * 32 + cross * 30;
  // Support leg: planted and slightly twisted back to form clean X without clipping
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

// Part 2 (1.35..2.45s): arms forward + wide turnout squat & diagonal outer leg kick
function part2(p, t) {
  zero(p);
  const lt = t - 1.35, dur = 0.275, idx = Math.floor(lt / dur), u = (lt % dur) / dur;
  const isLeft = idx % 2 === 0;
  armsForward(p, sin(u * Math.PI) * 0.6);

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

// Part 3 (2.45..3.65s): hands behind head + wide stance front/back pelvis thrust (front -> 180 back)
function part3(p, t) {
  zero(p);
  armsHead(p);
  const lt = t - 2.45;
  const turn = ez((lt - 0.52) / 0.18);
  p[0] = 180 * turn;
  p[4] = lt < 0.14 ? sin((lt / 0.14) * Math.PI) * 0.12 : 0;

  const raw = sin((lt / 0.26) * Math.PI * 2);
  const thrust = Math.sign(raw) * Math.pow(Math.abs(raw), 0.7); // -1 back .. +1 forward
  const crouch = (1 - thrust) * 0.5;

  // Front/back pelvis pop: body tilts back on forward thrust, crouches on pull-back
  p[1] = thrust * 16 - 4;
  p[5] = thrust * 20 - 4;
  p[8] = -thrust * 18;

  const f = 6 + crouch * 38, k = 10 + crouch * 68;
  p[19] = f; p[20] = 28; p[21] = -26; p[22] = k;
  p[23] = f; p[24] = 28; p[25] = -26; p[26] = k;
}

// Part 4 (3.65..4.35s): arms forward + turning sideways->front with rapid kicking hop steps
function part4(p, t) {
  zero(p);
  const lt = t - 3.65;
  const rot = ez(lt / 0.58);
  p[0] = 180 + 180 * rot;

  const dur = 0.175, idx = Math.floor(lt / dur), u = (lt % dur) / dur;
  const isLeft = idx % 2 === 0;

  armsForward(p, sin(u * Math.PI) * 0.4);
  p[4] = sin(clamp(u / 0.52, 0, 1) * Math.PI) * 0.13;

  const kick = sin(clamp((u - 0.12) / 0.85, 0, 1) * Math.PI);
  p[5] = kick * 8;
  p[6] = (isLeft ? -1 : 1) * kick * 8;

  const kF = 22 + kick * 60, kO = 8 + kick * 12, kK = 24 - kick * 20;
  const lF = -10 + (1 - kick) * 16, lO = 8, lK = 16 + (1 - kick) * 20;

  if (isLeft) {
    p[19] = kF; p[20] = kO; p[22] = kK;
    p[23] = lF; p[24] = lO; p[26] = lK;
  } else {
    p[23] = kF; p[24] = kO; p[26] = kK;
    p[19] = lF; p[20] = lO; p[22] = lK;
  }
}

// Part 5 (4.35..5.00s): one-hand handstand freeze (right hand on floor, left hand reaching left ankle)
function part5(p, t) {
  zero(p);
  const lt = t - 4.35;
  const u = ez(lt / 0.24); // snap into freeze in 0.24s, hold cleanly until 5.0s

  p[0] = 360 - u * 18;
  p[1] = u * 148;
  p[2] = -u * 32;
  p[8] = u * 14;
  p[10] = u * 18;

  // Right arm straight up (supports body on the floor when inverted)
  p[15] = 0; p[16] = lerp(12, 162, u); p[17] = 0; p[18] = 2;
  // Left arm reaching out toward extended left leg
  p[11] = 6; p[12] = lerp(20, 74, u); p[13] = 0; p[14] = 8;

  // Left leg extended straight out/up toward left hand; right leg tucked cleanly
  p[19] = lerp(12, 6, u); p[20] = lerp(14, 96, u); p[22] = lerp(20, 4, u);
  p[23] = lerp(12, 42, u); p[24] = lerp(14, 28, u); p[26] = lerp(20, 112, u);
}

/**
 * Fill 28-element pose array T (degrees) for dance #6 at elapsed time t (seconds).
 */
export function dance(t, T) {
  const ct = clamp(t, 0, 5);
  if (ct < 1.27) { part1(T, ct); return; }
  if (ct < 1.35) { part1(A, ct); part2(B, 1.35); mixTo(T, A, B, ez((ct - 1.27) / 0.08)); return; }

  if (ct < 2.37) { part2(T, ct); return; }
  if (ct < 2.45) { part2(A, ct); part3(B, 2.45); mixTo(T, A, B, ez((ct - 2.37) / 0.08)); return; }

  if (ct < 3.57) { part3(T, ct); return; }
  if (ct < 3.65) { part3(A, ct); part4(B, 3.65); mixTo(T, A, B, ez((ct - 3.57) / 0.08)); return; }

  if (ct < 4.27) { part4(T, ct); return; }
  if (ct < 4.35) { part4(A, ct); part5(B, 4.35); mixTo(T, A, B, ez((ct - 4.27) / 0.08)); return; }

  part5(T, ct);
}
