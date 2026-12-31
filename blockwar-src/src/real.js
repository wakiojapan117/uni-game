// 港町A・C: the photo-like water (A and C) and the sky, light and surfaces (C). Written in another chat on 12-27 against the built page
// (vault: tools/blockwar-review/water/{water,look}.js); the short names below are the ones of that build.
import * as THREE from 'three'; import { lx, R2 } from './light.js'; import { MAP } from './map.js'; import { HZ, SK, out } from './sky.js'; import { mk as V0, VS as $2, streams as Ru, CH as ge, hw as xb, F as ri, LV as Vu, PH as wc, TIER as Lc } from './water.js'; import Fu from './maps/port_sdf.webp'; import { port2 } from './port2.js';
const y5 = THREE.DataTexture, le = THREE.RepeatWrapping, kC = THREE.NoColorSpace, oi = THREE.CanvasTexture, mt = THREE.TextureLoader, kK = THREE.Group, hK = THREE.Mesh, JC = THREE.PlaneGeometry, wC = THREE.RingGeometry, vg = THREE.Vector4, yo = THREE.Vector3, Cg = THREE.BufferGeometry, bK = THREE.Float32BufferAttribute, z0 = THREE.InstancedBufferGeometry, $t = THREE.InstancedBufferAttribute, fg = THREE.ShaderMaterial, qC = THREE.BackSide, zg = THREE.DoubleSide, YC = THREE.MeshLambertMaterial, m5 = THREE.SphereGeometry, TK = THREE.ShaderChunk, Mc = HZ, si = out;
let Zu, ra, dy, sM;
export const shoreTex = () => Zu;
export function real(V, o) { ra = o.geos; dy = o.tex; sM = o.rings; realWater(V, o); if ('CD'.includes(MAP.look.real)) realLook(V, o); if (MAP.look.real === 'D') port2(V, o) }
// ---- realWater: photo-like water for portA / portC (fountain + sea). Everything lives in g.wt, textures are shared & kept.
var rwTex = null;
export function rwMakeTex() {
  if (rwTex) return rwTex;
  let seed = 9, R = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  let done = (d, n) => {
    let x = new y5(d, n, n);
    x.wrapS = x.wrapT = le, x.colorSpace = kC, x.magFilter = rwLin.magFilter, x.minFilter = rwLin.minFilter, x.generateMipmaps = true, x.anisotropy = 4, x.needsUpdate = true;
    return x;
  }, rwLin = new oi(document.createElement("canvas"));
  // 1) waves: R caustic light, G height, BA slope
  let n = 256, h = new Float32Array(n * n), W = [];
  for (let i = 0; i < 46; i++) {
    let k = 2.5 + 22 * Math.pow(R(), 1.7), a = R() * 6.2832, x = Math.round(Math.cos(a) * k), y = Math.round(Math.sin(a) * k), m = Math.hypot(x, y);
    m && W.push([x, y, R() * 6.2832, 1 / Math.pow(m, 1.25), m]);
  }
  let sn = new Float32Array(4096);
  for (let i = 0; i < 4096; i++) sn[i] = Math.sin(i / 4096 * 6.283185);
  let gx = new Float32Array(n * n), gy = new Float32Array(n * n), lx = new Float32Array(n * n), ly = new Float32Array(n * n);
  for (let [x, y, p, a, m] of W) {
    let p0 = p / 6.283185 * 4096;
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      let q = (x * i + y * j) * 16 + p0 | 0, s = sn[q & 4095], c = sn[q + 1024 & 4095] * a, I = j * n + i;
      h[I] += s * a, gx[I] += c * x, gy[I] += c * y, m < 11 && (lx[I] += c * x, ly[I] += c * y);
    }
  }
  let ca2 = new Float32Array(n * n), hs = 0, gs = 0;
  for (let i = 0; i < n * n; i++) hs = Math.max(hs, Math.abs(h[i])), gs += gx[i] * gx[i] + gy[i] * gy[i];
  gs = Math.sqrt(gs / n / n);
  let sp = 2;
  for (let j = 0; j < n * sp; j++) for (let i = 0; i < n * sp; i++) {
    let I = (j / sp | 0) * n + (i / sp | 0), f = (i % sp) / sp, g = (j % sp) / sp, I2 = (j / sp | 0) * n + ((i / sp | 0) + 1) % n, I3 = ((j / sp | 0) + 1) % n * n + (i / sp | 0);
    let X = i / sp - (lx[I] * (1 - f) + lx[I2] * f) * 3.1, Y = j / sp - (ly[I] * (1 - g) + ly[I3] * g) * 3.1, x = Math.floor(X), y = Math.floor(Y), a = X - x, b = Y - y, w = 1 / sp / sp;
    x &= 255, y &= 255;
    let x1 = x + 1 & 255, y1 = y + 1 & 255;
    ca2[y * n + x] += (1 - a) * (1 - b) * w, ca2[y * n + x1] += a * (1 - b) * w, ca2[y1 * n + x] += (1 - a) * b * w, ca2[y1 * n + x1] += a * b * w;
  }
  let d = new Uint8Array(n * n * 4), cl = (v) => v < 0 ? 0 : v > 255 ? 255 : v;
  for (let i = 0; i < n * n; i++) d[i * 4] = cl(ca2[i] * 62), d[i * 4 + 1] = 128 + h[i] / hs * 127, d[i * 4 + 2] = cl(128 + gx[i] / gs * 42), d[i * 4 + 3] = cl(128 + gy[i] / gs * 42);
  // 2) round river stones: rgb = sqrt(albedo), a = height
  let m = 384, C = 13, P = [], pal = [[.36, .31, .20], [.46, .40, .27], [.27, .26, .18], [.40, .38, .30], [.31, .25, .16], [.54, .49, .37], [.22, .23, .18], [.42, .34, .21]];
  for (let i = 0; i < C * C; i++) {
    let c = pal[R() * 8 | 0], b = .8 + R() * .4;
    P.push([.12 + R() * .76, .12 + R() * .76, c[0] * b, c[1] * b, c[2] * b, .8 + R() * .45, R() * 3.14]);
  }
  let e = new Uint8Array(m * m * 4);
  for (let j = 0; j < m; j++) for (let i = 0; i < m; i++) {
    let hx = h[(j * 2 % 256) * n + i * 2 % 256] / hs, x = i / m * C + hx * .16, y = j / m * C + h[(j * 2 + 90) % 256 * n + i * 2 % 256] / hs * .16, a = 9, b = 9, c = null, ix = Math.floor(x), iy = Math.floor(y);
    for (let v = -1; v < 2; v++) for (let u = -1; u < 2; u++) {
      let q = P[((iy + v + C) % C) * C + (ix + u + C) % C], X = ix + u + q[0] - x, Y = iy + v + q[1] - y, co = Math.cos(q[6]), si2 = Math.sin(q[6]), D = Math.hypot(X * co + Y * si2, (Y * co - X * si2) * 1.35) / q[5];
      D < a ? (b = a, a = D, c = q) : D < b && (b = D);
    }
    let k = Math.min(1, Math.max(0, Math.min((b - a) * 3, (.74 - a) * 5))), dome = Math.sqrt(Math.max(0, 1 - a * a * 1.7)), sh = (.16 + .84 * k * k * (3 - 2 * k)) * (.55 + .5 * dome), g = 1 + (h[(j * 5 % 256) * n + i * 5 % 256] / hs) * .22 + (R() - .5) * .12, o = (j * m + i) * 4;
    for (let z = 0; z < 3; z++) e[o + z] = cl(Math.sqrt(Math.max(0, c[2 + z] * sh * g)) * 255);
    e[o + 3] = cl(k * dome * 255);
  }
  return rwTex = { w: done(d, n), s: done(e, m) };
}
export var rwCommon = `uniform sampler2D rwW, rwS;
#ifdef REALC
vec3 realSkyL(vec3 d, float lod, float amt){ d.y = abs(d.y); vec3 c = mix(vec3(.545, .708, .807), vec3(.215, .42, .67), smoothstep(0., .32, d.y)); c = mix(c, vec3(.028, .159, .456), smoothstep(.2, .95, d.y)); vec2 p = d.xz / (d.y + .16); float a = textureLod(rwW, p * .05 + .3, lod).g * .6 + textureLod(rwW, p * vec2(.13, .21), lod).g * .4; return mix(c, vec3(.86, .89, .92), smoothstep(.50, .72 + lod * .03, a) * amt * smoothstep(.02, .2, d.y)); }
#define SKY realSkyRef
vec3 realSkyRef(vec3 d){ return realSkyL(d, 1., .6); }
#define SKYS(d) realSkyL(d, 4., .35)
#else
#define SKY sky
#define SKYS seaSky
vec3 seaSky(vec3 d){ d.y = abs(d.y); vec2 p = d.xz / (d.y + .2); return mix(skyBase(d), vec3(.80, .86, .87), smoothstep(.52, .80, textureLod(rwW, p * vec2(.10, .05), 2.).g) * .45 * smoothstep(.04, .3, d.y)); } // the striped cloud sheet breaks into specks on small waves, so the sea sees a soft version of it
#endif
vec2 ws(vec2 p){ return (texture2D(rwW, p).ba - .502) * 3.; }
float caus(vec2 p, float s){ float a = texture2D(rwW, p + vec2(s * .031, s * .017)).r, b = texture2D(rwW, vec2(-p.y, p.x) * .83 + vec2(.37 - s * .023, s * .029)).r; return min(a, b) * 4.1; }
vec3 stones(vec2 p){ vec3 a = texture2D(rwS, p).rgb; return a * a; }
`;
// one pool. P: inner r, outer r, level, landing r; K: spill count, phase, -; hw: half width of every spill
var rwPool = rwCommon + `uniform vec4 P; uniform vec3 K; uniform float top, hw[7]; varying vec3 p; varying vec2 u;
float exc(vec2 q, float r){ if (K.x < .5) return 9.; float s = 6.2831853 / K.x, x = (atan(q.y, q.x) - K.y) / s + .5, d = (fract(x) - .5) * s; int i = int(mod(floor(x) + K.x, K.x)); float w = 0.; for (int k = 0; k < 7; k++) if (k == i) w = hw[k]; return max(abs(d) - w, 0.) * r; }
void main(){ vec3 e = cameraPosition - p; float dist = length(e); e /= dist; vec3 q = vec3(p.x - FC.x, p.y, p.z - FC.y); float r = length(q.xz), L = lit(q), ex = exc(q.xz, r), w = r - P.w, land = P.w > 0. ? length(vec2(w * (w > 0. ? .8 : 1.15), ex)) : 9.; vec2 dr = q.xz / max(r, .01);
  float big = P.y > 3. ? 1. : 0., ch = exp(-land * 2.6), nz0 = texture2D(rwW, q.xz * .35 + t * .03).g;
  vec2 g = ws(q.xz * .33 + vec2(t * .05, -t * .035)) * .055 + ws(q.xz * .81 - vec2(t * .09, t * .07)) * (.022 + .15 * ch);
#if LT == 0
  g += ws(q.xz * 1.9 + vec2(-t * .17, t * .21)) * (.003 + .10 * ch);
#endif
  float ld = land + (nz0 - .5) * .3; g += dr * sign(w) * cos(ld * 30. - t * 10.) * .15 * exp(-ld * 2.6) * smoothstep(.05, .25, land);
  vec3 N = normalize(vec3(-g.x, 1., -g.y)), rf = reflect(-e, N); rf.y = abs(rf.y); float cs = max(dot(N, e), 0.), fr = .02 + .98 * pow(1. - cs, 5.), hit = cylHit(q, rf, max(P.x, .1), top);
  vec3 R = hit > 0. ? vec3(.17, .145, .105) * (.45 + .8 * L) : SKY(rf);
  float dep = big > .5 ? .27 + .33 * smoothstep(P.y, P.y - .55, r) : .13; vec3 rr = refract(-e, N, .75); float s = dep / max(-rr.y, .3); vec2 fl = q.xz + rr.xz * s; float f = length(fl), wall = 0.; if (f > P.y) { s *= max(P.y - r, 0.) / max(f - r, .001); wall = 1.; } if (f < P.x) { s *= max(r - P.x, 0.) / max(r - f, .001); wall = 1.; } fl = q.xz + rr.xz * s; float y = rr.y * s, Lb = lit(vec3(fl.x, q.y, fl.y));
  vec3 b = wall > .5 ? vec3(.30, .26, .185) * (.75 + .5 * texture2D(rwW, vec2(atan(q.z, q.x) * 1.6, y * 1.4)).g) * (1. + y * .8) : stones(fl * .95) * 1.55; float C = caus(fl * .44 + g * .10, t) ; b *= mix(vec3(.50, .54, .56) + .22 * C, vec3(.56, .57, .52) + vec3(1.7, 1.5, 1.16) * C * C * (1. - .75 * wall), Lb);
  vec3 col = b * exp(-(s + dep * .5) * vec3(.86, .74, .66)) + vec3(.004, .018, .029) * (1. - exp(-s * 2.4)) * mix(.55, 1.2, L);
  float sp = pow(max(dot(rf, sun), 0.), 900.) * 9. + pow(max(dot(rf, sun), 0.), 110.) * .45; col = mix(col, R, fr) + SUN * sp * L * (hit > 0. ? 0. : 1.);
  // foam: churning white where the sheets land, thin lace drifting away from it
  float a1 = texture2D(rwW, q.xz * 1.15 + dr * -t * .22 * sign(w)).g, a2 = n2(q.xz * 26. - dr * sign(w) * t * 5.), a3 = n2(q.xz * 58. + vec2(t * 6., -t * 5.)), nz = a1 * .42 + a2 * .34 + a3 * .24, sz = big > .5 ? 1. : .72;
  float core = smoothstep(.30 * sz, .0, land + (a1 - .5) * .30), bub = smoothstep(.44, .86, nz + core * .22) * core + smoothstep(.60, .80, nz) * smoothstep(.75 * sz, .10, land) * .45; bub += smoothstep(.05, .0, min(r - P.x, P.y - r)) * smoothstep(.5, .75, nz) * .22;
  col = mix(col, vec3(.80, .85, .87) * (.50 + .30 * a2 + .42 * a3) * mix(.62, 1.12, L), clamp(bub, 0., .9)); gl_FragColor = vec4(min(col, vec3(3.)), 1.); }`;
var rwFallV = "varying vec3 p; varying vec3 n; varying vec2 u; attribute float ew; varying float W; void main(){ p = position; n = normal; u = uv; W = ew; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }";
// falling sheet: x = metres across, s = moment the water left the lip (so every feature falls with real gravity)
var rwFall = rwCommon + `uniform float T, RR, HW; varying float W; varying vec3 p; varying vec3 n; varying vec2 u;
void main(){ vec3 e = cameraPosition - p; float dist = length(e); e /= dist; vec3 q = vec3(p.x - FC.x, p.y, p.z - FC.y), N = normalize(n); float L = lit(q + N * .03), f = clamp(u.y / T, 0., 1.), s = u.y - t, x = u.x * 6.2831853 * RR, fall = step(0., u.y), fine = clamp(1.25 - dist * .055, .25, 1.);
  x += ((n2(vec2(x * 6., s * 5.)) - .5) * .045 + (n2(vec2(x * 23., s * 11.)) - .5) * .009) * smoothstep(0., .5, f); float E = .006, sy = s * mix(.35, 1., fall);
  float a = n2(vec2(x * 38., sy * 9.)), a_ = n2(vec2((x + E) * 38., sy * 9.)), b = n2(vec2(x * 92., sy * 26.)), b_ = n2(vec2((x + E * .5) * 92., sy * 26.)), c = n2(vec2(x * 11., sy * 2.2 + 7.)), h = a * .45 + b * .27 + c * .28;
  float d1 = (a_ - a) * 4.2, d2 = (b_ - b) * 3.4 * fine, dn = d1 + d2; vec3 tg = normalize(vec3(-q.z, 0., q.x));
  float rip = n2(vec2(x * 16., s * 34.)) - .5; N = normalize(N - tg * dn * mix(.12, 1., fall) + vec3(0., 1., 0.) * rip * .55 * fall); if (dot(N, e) < 0.) N = reflect(N, e);
  vec3 rf = reflect(-e, N); float cs = max(dot(N, e), 0.), fr = .02 + .98 * pow(1. - cs, 4.), sp = pow(max(dot(rf, sun), 0.), 90.) * 2.2;
  // sheet -> ropes -> drops
  float tear = smoothstep(.10, 1.02, f), side = W * HW, th = mix(-.05, .57, tear), keep = smoothstep(th - .03, th + .07, h); keep = mix(1., keep, fall);
  float ew_ = side - (n2(vec2(s * 21., floor(x * 3.))) * .035 + .02 * n2(vec2(s * 60., 3.))) * smoothstep(0., .5, f); keep *= smoothstep(-.002, .006, ew_);
  float rope = smoothstep(.052, .010, side) * smoothstep(0., .008, side) * fall, line = smoothstep(.50, .86, abs(dn)) , glow = smoothstep(.60, .86, h + .1 * b);
  vec2 bc = vec2(x * 47. + n2(vec2(x * 9., s * 20.)) * 1.4, s * 64.); vec2 bi = floor(bc); bc.y += h2(vec2(bi.x, 5.)) * 7.; bi = floor(bc); vec2 bf = fract(bc) - .5; float br = h2(bi + 3.), bd = length(bf * vec2(1., 1.15) - (h22(bi) - .5) * .4) / (.45 + .65 * h2(bi + 11.)), drop = smoothstep(.30, .16, bd) * step(mix(1.02, .74, smoothstep(.12, .95, f)) - rope * .40, br) * fall * fine, hi = smoothstep(.15, .05, length(bf - (h22(bi) - .5) * .4 + vec2(.06, .08)));
  vec3 S = rf.y > -.02 ? SKY(rf) : mix(vec3(.30, .26, .19), vec3(.10, .09, .07), smoothstep(0., -.6, rf.y)) * mix(.6, 1.1, L), white = vec3(.86, .92, .95) * mix(.55, 1.12, L);
  // body: nearly colourless. dark refraction lines + light lines + fresnel sky
  float dark = (.03 + .26 * line * smoothstep(0., -.1, dn)) * keep, lite = (.15 * line * smoothstep(0., .1, dn) + .045 * glow + .02 * f) * keep * mix(.18, 1., fall), A = dark, k; vec3 col = vec3(.020, .026, .024) * dark;
  k = clamp(fr * .85, 0., .8) * keep; col = col * (1. - k) + S * k; A = A * (1. - k) + k; k = clamp(lite, 0., .55); col = col * (1. - k) + mix(white, S, .25) * k; A = A * (1. - k) + k;
  k = clamp(rope * (.22 + .5 * smoothstep(.35, .75, n2(vec2(s * 48., W * 3.)))), 0., .75) * keep; col = col * (1. - k) + white * k; A = A * (1. - k) + k;
  k = drop * .50; col = col * (1. - k) + mix(vec3(.30, .34, .35) * mix(.5, 1., L), white * 1.15, .35 + .65 * hi) * k; A = A * (1. - k) + k;
  k = smoothstep(.80, 1.04, f + (b - .5) * .30) * .38 * smoothstep(.35, .7, b * .6 + a * .5); col = col * (1. - k) + white * k; A = A * (1. - k) + k;
  col += SUN * sp * mix(.12, 1., L) * keep * .55 + SUN * hi * drop * L * .6; float st = smoothstep(-.6, -.42, u.y); gl_FragColor = vec4(min(col, vec3(2.4)), clamp(A, 0., 1.)) * st; }`;
// instanced sprites. sp: angle, lip radius, half-width(m), upper? ; sd: randoms
var rwSprH = `attribute vec4 sd, sp; varying vec2 u; varying vec3 p; varying float al, sdw; void tier(out float y0, out float y1, out float R1, out float T){ y0 = sp.w > .5 ? 3.026 : 1.826; y1 = sp.w > .5 ? 1.838 : .63; T = sqrt((y0 - y1) / 4.9); R1 = sp.y + .02 + .5 * T; }
void put(vec3 q, vec3 v, float s, float st){ p = q + vec3(FC.x, 0., FC.y); vec4 m = viewMatrix * vec4(p, 1.); vec2 d = (viewMatrix * vec4(v, 0.)).xy; d = length(d) > .01 ? normalize(d) : vec2(0., 1.); vec2 k = position.xy * s; m.xy += d * k.y * st + vec2(d.y, -d.x) * k.x; u = uv * 2. - 1.; gl_Position = projectionMatrix * m; }
`;
var rwDripV = rwSprH + "void main(){ float y0, y1, R1, T; tier(y0, y1, R1, T); float c = t / T + sd.z, cy = floor(c), f = fract(c), tt = mix(.12, 1.02, f) * T, e = h1(cy * 1.3 + sd.x * 71.), o = e * 2. - 1.; o = sd.w < .55 ? sign(o) * (.86 + .20 * h1(cy + sd.y * 40.)) : o; float a = sp.x + o * sp.z / sp.y + (sd.y - .5) * .03 * f; vec3 d = vec3(cos(a), 0., sin(a)); float vr = .5 + (h1(cy + sd.y * 9.) - .5) * .22; vec3 q = d * (sp.y + .03 + vr * tt); q.y = y0 - 4.9 * tt * tt; al = smoothstep(0., .1, f) * step(y1, q.y); sdw = sd.w; put(q, d * vr + vec3(0., -9.8 * tt, 0.), (.0035 + .0075 * sd.y * sd.y) * (.7 + .5 * f), 1.3 + tt * 5.); }";
var rwSplV = rwSprH + "void main(){ float y0, y1, R1, T; tier(y0, y1, R1, T); float up = .45 + 1.5 * sd.y * sd.y, life = up / 4.9, c = t / life + sd.z * 9., cy = floor(c), f = fract(c), tt = f * life, o = h1(cy * 1.7 + sd.x * 37.) * 2. - 1., b = (h1(cy + sd.w * 77.) - .42) * 1.1; float a = sp.x + (o * sp.z * 1.02 + (h1(cy + 5. + sd.x) - .5) * .7 * tt) / sp.y; vec3 d = vec3(cos(a), 0., sin(a)), q = d * (R1 + (sd.w - .5) * .16 + b * tt); q.y = y1 + up * tt - 4.9 * tt * tt; al = smoothstep(1., .85, f); sdw = sd.w; put(q, d * b + vec3(0., up - 9.8 * tt, 0.),   .0035 + .0085 * sd.w * sd.w, 1.15 + .9 * abs(up - 9.8 * tt)); }";
var rwDropF = rwCommon + "varying vec2 u; varying vec3 p; varying float al, sdw; void main(){ float r = dot(u, u); if (r > 1. || al < .01) discard; vec3 q = vec3(p.x - FC.x, p.y, p.z - FC.y); float L = lit(q), hi = smoothstep(.45, .05, length(u - vec2(-.25, .4))), lo = smoothstep(.2, -.8, u.y); vec3 c = mix(vec3(.16, .18, .18), vec3(.80, .88, .92), clamp(lo * .55 + hi + .25, 0., 1.)) * mix(.6, 1.1, L) + SUN * hi * L * .9; float a = al * (.34 + .5 * max(hi, lo)) * smoothstep(1., .7, r); gl_FragColor = vec4(c * a, a); }";
var rwPuffV = rwSprH + "void main(){ float y0, y1, R1, T; tier(y0, y1, R1, T); float sp_ = .9 + sd.y * .7, c = t * sp_ + sd.z, cy = floor(c), f = fract(c), o = h1(cy * 1.7 + sd.x * 37.) * 2. - 1., a = sp.x + o * sp.z / sp.y; vec3 d = vec3(cos(a), 0., sin(a)), q = d * (R1 + (sd.w - .45) * .24 + (sd.w - .4) * f * .22); float s = (.055 + .06 * sd.y) * (.7 + .8 * f) * (sp.w > .5 ? .8 : 1.); q.y = y1 + s * .30 + .035 * sin(f * PI); al = sin(f * PI) * smoothstep(0., .1, f); sdw = sd.x * 9. + cy; put(q, vec3(0.), s, .8); }";
var rwPuffF = rwCommon + "varying vec2 u; varying vec3 p; varying float al, sdw; void main(){ float r = length(u); vec3 q = vec3(p.x - FC.x, p.y, p.z - FC.y); float L = lit(q), n = n2(u * 3.2 + sdw * 7.) * .45 + n2(u * 8. + sdw * 3. + t * 2.) * .33 + n2(u * 17. - t * 3.) * .22, a = smoothstep(.30, .62, n + .42 - r * .62) * smoothstep(1., .75, r) * al * .5; gl_FragColor = vec4(vec3(.82, .87, .89) * (.74 + .5 * n) * mix(.62, 1.1, L) * a, a); }";
var rwMistV = rwSprH + "void main(){ float y0, y1, R1, T; tier(y0, y1, R1, T); float c = t * (.30 + .2 * sd.y) + sd.z, f = fract(c), a = sp.x + (h1(floor(c) + sd.x * 9.) * 2. - 1.) * sp.z / sp.y; vec3 q = vec3(cos(a), 0., sin(a)) * (R1 + .05 + f * .2); q.y = y1 + .08 + f * .26; al = sin(f * PI); sdw = 0.; put(q, vec3(0.), .16 + f * .22, .8); }";
var rwMistF = rwCommon + "varying vec2 u; varying vec3 p; varying float al, sdw; void main(){ float a = smoothstep(1., 0., length(u)) * al * .11 * (.4 + n2(u * 3. + p.xz * 7. - t)); gl_FragColor = vec4(vec3(.86, .90, .92) * a, a); }";
// wet stones: the real faces of the fountain, drawn once more a hair in front as a thin dark, glossy film
var rwWet = rwCommon + `uniform float hw[7], hu[5]; varying vec3 p; varying vec3 n; varying vec2 u;
void main(){ vec3 e = normalize(cameraPosition - p), N = normalize(n), q = vec3(p.x - FC.x, p.y, p.z - FC.y); float r = length(q.xz), L = lit(q + N * .04) * step(0., dot(N, sun)), a = atan(q.z, q.x), flat_ = smoothstep(.6, .9, N.y), nz = texture2D(rwW, p.xz * .21 + p.y * .13).g * .55 + texture2D(rwW, p.xz * .83 + p.y * .4).g * .45, W;
  float rim = smoothstep(3.7, 3.95, r), near = smoothstep(4.95, 4.02, r); W = rim * flat_ * smoothstep(.52, .60, nz * .62 + near * .36) * (.45 + .55 * near);
  float sp = n2(q.xz * 19.) * .6 + n2(q.xz * 41.) * .4; W = max(W, rim * flat_ * smoothstep(.71, .77, sp + .16 * near - .04) * .8); W = max(W, (1. - rim) * flat_ * smoothstep(.40, .60, nz) * .7);
  float up = step(r, 1.62) * step(1.8, p.y), wl = up > .5 ? 1.838 : .63; W = max(W, (1. - rim) * (1. - flat_) * max(smoothstep(.34, .04, p.y - wl + (nz - .5) * .3), smoothstep(.50, .66, n2(vec2(a * 14., p.y * .8)) * .6 + nz * .4) * .55)); W *= smoothstep(5.2, 4.7, r);
  if (W < .01) discard; vec2 g = ws(p.xz * .9 + p.y); N = normalize(N + vec3(g.x, 0., g.y) * .05); vec3 rf = reflect(-e, N); float fr = .03 + .8 * pow(1. - max(dot(N, e), 0.), 5.), A = W * .52; vec3 c = vec3(.020, .017, .012) * A; float k = fr * W * .8; c = c * (1. - k) + (rf.y > 0. ? SKY(rf) : vec3(.12)) * k; A = A * (1. - k) + k; c += SUN * pow(max(dot(rf, sun), 0.), 70.) * .55 * L * W; gl_FragColor = vec4(c, A); }`;
var rwSea = rwCommon + `uniform sampler2D dm; varying vec3 p; vec2 w(vec2 q, vec2 d, float f, float s, float a){ return d * a * cos(dot(q, d) * f + t * s); }
void main(){ vec3 e = cameraPosition - p; float d = length(e); e /= d; vec2 q = p.xz; vec4 S = texture2D(dm, vec2((q.x + 64.) / 128., 1. - (q.y + 20.) / 80.)); float in_ = step(abs(q.x), 63.) * step(abs(q.y - 20.), 39.), sh = mix(12., S.r * 12., in_), bo = mix(3., S.g * 3., in_), near = smoothstep(60., 8., d), mid = smoothstep(220., 30., d);
  float gust = texture2D(rwW, q * .0042 + t * .0016).g; vec2 n = w(q, vec2(.8, .6), .42, .85, .030) + w(q, vec2(-.6, .8), .8, 1.15, .026) + w(q, vec2(.3, -.95), 1.6, 1.7, .022);
  n += ws(q * .031 + vec2(t * .010, t * .006)) * .045 + ws(q.yx * vec2(-.107, .107) + vec2(t * .021, -t * .015)) * .075 * (.5 + gust);
#if LT == 0
  n += ws(q * .23 - vec2(t * .040, t * .052)) * .105 * mid * (.4 + 1.2 * gust) + ws(q.yx * vec2(.61, -.61) + vec2(t * .11, t * .08)) * .060 * smoothstep(110., 15., d);
#endif
  vec3 N = normalize(vec3(-n.x, 1., -n.y)), rf = reflect(-e, N); rf.y = abs(rf.y) + .07 + .08 * (1. - near); rf = normalize(rf); float cs = max(dot(N, e), 0.) * .8 + .2 * e.y + .035, fr = .02 + .98 * pow(max(1. - cs, 0.), 5.) / (1. + smoothstep(8., 160., d) * .9), cr = dot(n, vec2(.8, .6));
  vec3 deep = mix(vec3(.004, .034, .060), vec3(.009, .060, .084), smoothstep(-.10, .16, cr)) * (.8 + .5 * gust); deep += vec3(.006, .045, .048) * smoothstep(.06, .24, cr) * near;
  float sw = smoothstep(4.2, .2, sh) * .9; vec3 c = deep; if (sw > .01 && d < 70.) { vec3 rr = refract(-e, N, .75); float dep = .9 + 3.2 * smoothstep(0., 4.5, sh), s = dep / max(-rr.y, .3); vec2 fl = q + rr.xz * s; float C = caus(fl * .17, t * .8); vec3 b = mix(vec3(.17, .155, .105), stones(fl * .43), .32) * mix(vec3(1.), vec3(.50, .60, .42), smoothstep(.45, .62, texture2D(rwW, fl * .035).g)) * (.55 + .8 * C * C * near); c = mix(deep, b * exp(-s * vec3(.95, .42, .40)) + deep * 1.15 * (1. - exp(-s * .55)), sw); }
  c = mix(c, SKYS(rf), min(fr, .62)); float sd_ = max(dot(rf, sun), 0.), ex = mix(260., 1100., near); c += SUN * (pow(sd_, ex) * 9. + pow(sd_, 90.) * .22 * (.5 + gust)); vec2 gc = q * 3.; float tw = step(.965, h2(floor(gc) + floor(t * 5. + h2(floor(gc)) * 7.))) * smoothstep(.34, .1, length(fract(gc) - .5)); c += SUN * tw * smoothstep(.90, .99, sd_) * mid * .9;
  float k = min(sh, bo * 1.2), wob = .13 * sin(t * 1.25 + q.x * .6 + q.y * .45), f1 = texture2D(rwW, q * .30 + vec2(t * .02, -t * .014)).g, f2 = n2(q * 9. + t * .8) * .55 + n2(q * 23. - t) * .45, fo = smoothstep(.24, -.08, k + wob * .8 - .18 * f1) * smoothstep(.22, .95, f2 + .1) * .75 + smoothstep(1.5, .2, k + wob) * smoothstep(.055, .0, abs(f1 - .5 - .03 * sin(t * .6))) * smoothstep(.35, .6, f2) * .5 * smoothstep(22., 8., d);
  c = mix(c, vec3(.78, .85, .87) * (.75 + .35 * f2), clamp(fo * smoothstep(90., 25., d), 0., .9));
#ifdef REALC
  c = mix(c, realSkyRef(vec3(e.x, 0., e.z)) * .92, smoothstep(140., 460., d) * .75);
#else
  c = mix(c, ${Mc}, smoothstep(110., 440., d) * .9);
#endif
  gl_FragColor = vec4(min(c, vec3(4.)), 1.); }`;

function realWater(g, o) {
  let X = rwMakeTex(), isC = "CD".includes(MAP.look.real);
  if (g.wt) g.wg.remove(g.wt), g.wt.traverse((y) => {
    y.geometry?.dispose(), y.material?.dispose();
  });
  o.sea.visible = false;
  for (let y of o.mats) y.visible = false;
  Zu ||= Object.assign(new mt().load(Fu), { colorSpace: kC });
  let G = g.wt = new kK(), mats = [], heavy = [], U = { rwW: { value: X.w }, rwS: { value: X.s } }, mk = (v, f, u = {}, tr = 0) => {
    let m = V0(v, f, { u: { ...U, ...u }, tr, raw: v === rwFallV ? 1 : 0, d: { LT: g.lt ? 1 : 0, ...isC ? { REALC: 1 } : {} } });
    return mats.push(m), m;
  }, add = (y, m, r) => {
    let h = new hK(y, m);
    return h.renderOrder = r, G.add(h), h;
  };
  let sea = add(new JC(900, 900).rotateX(-Math.PI / 2), mk($2, rwSea, { dm: { value: Zu } }), 0);
  sea.position.y = -0.35, sea.frustumCulled = false; if (MAP.look.real === 'D') sea.visible = false; // 港2 brings its own
  let F = [null, Ru(1), Ru(2)], hw = (k) => Array.from({ length: 7 }, (_, i) => i < ge[k].n ? xb(ge[k].n, i) : 0), H = [null, hw(1), hw(2)];
  [[2.22, 3.74], [1.3, 2.02], [0.42, 1.12]].forEach(([a, b], i) => {
    let k = i < 2 ? i + 1 : 0, y = new wC(a, b, 72, 1).rotateX(-Math.PI / 2).translate(ri[0], Vu[i], ri[1]);
    add(y, mk($2, rwPool, { P: { value: new vg(a, b, Vu[i], k ? F[k].userData.land : -1) }, K: { value: k ? new yo(ge[k].n, wc(ge[k].n), 0) : new yo() }, hw: { value: H[k] || H[1] }, top: { value: k ? Lc[k][1] : 4.6 } }), 0);
  });
  for (let k of [2, 1]) add(F[k], mk(rwFallV, rwFall, { T: { value: F[k].userData.T }, RR: { value: ge[k].R }, HW: { value: 0.25 / ge[k].n * 6.2832 * ge[k].R } }, 1), 4);
  // wet film on the existing stones (positions copied, nothing moved)
  let P = [], N = [], I = [];
  for (let { o: q } of ra) {
    let a = q.attributes.position.array, b = q.attributes.normal.array;
    for (let i = 0; i < a.length; i += 12) {
      let x = (a[i] + a[i + 6]) / 2 - ri[0], y = (a[i + 1] + a[i + 7]) / 2, z = (a[i + 2] + a[i + 8]) / 2 - ri[1], r = Math.hypot(x, z);
      if (r > 5.3 || y < 0.3 || y > 3.3 || r < 1 && y > 3.05 || b[i + 1] < -0.3) continue;
      let v = P.length / 3;
      for (let j = 0; j < 12; j += 3) P.push(a[i + j] + b[i] * 0.003, a[i + j + 1] + b[i + 1] * 0.003, a[i + j + 2] + b[i + 2] * 0.003), N.push(b[i], b[i + 1], b[i + 2]);
      I.push(v, v + 1, v + 2, v, v + 2, v + 3);
    }
  }
  if (I.length) {
    let y = new Cg();
    y.setAttribute("position", new bK(P, 3)), y.setAttribute("normal", new bK(N, 3)), y.setAttribute("uv", new bK(new Float32Array(P.length / 3 * 2), 2)), y.setIndex(I);
    let m = mk($2, rwWet, {}, 1);
    m.polygonOffset = true, m.polygonOffsetFactor = -1, m.polygonOffsetUnits = -2, heavy.push(add(y, m, 2));
  }
  // drops, splashes, foam puffs, mist
  let seed = 23, R = () => (seed = seed * 16807 % 2147483647) / 2147483647, sprites = [], spr = (n, v, f, r) => {
    let b = new JC(1, 1), y = new z0(), sd = new Float32Array(n * 4), sp = new Float32Array(n * 4);
    y.index = b.index;
    for (let k of ["position", "normal", "uv"]) y.setAttribute(k, b.attributes[k]);
    for (let i = 0; i < n; i++) {
      let k = i % 3 ? 1 : 2, c = ge[k].n, j = R() * c | 0;
      sd.set([R(), R(), R(), R()], i * 4), sp.set([wc(c) + j / c * Math.PI * 2, ge[k].R, H[k][j] * ge[k].R, k - 1], i * 4);
    }
    y.setAttribute("sd", new $t(sd, 4)), y.setAttribute("sp", new $t(sp, 4)), y.instanceCount = n;
    let h = add(y, mk(v, f, {}, 1), r);
    h.frustumCulled = false, sprites.push([y, n]);
  };
  spr(230, rwPuffV, rwPuffF, 5), spr(900, rwDripV, rwDropF, 6), spr(1100, rwSplV, rwDropF, 7), spr(40, rwMistV, rwMistF, 8);
  g.wg.add(G);
  // light mode can be toggled while playing
  let lt = null, old = g.tick, set = (v) => {
    lt = v;
    for (let m of mats) m.defines.LT !== +v && (m.defines.LT = +v, m.needsUpdate = true);
    for (let h of heavy) h.visible = !v;
    for (let [y, n] of sprites) y.instanceCount = v ? n * 0.35 | 0 : n;
  };
  set(!!g.lt), g.tick = (i) => {
    lt !== !!g.lt && set(!!g.lt), old && old(i);
  };
}

// ==== 港町Cの空・光・質感 (realLook) ====
var rkC = null, rkN = 0;
function rkNoise(x, y, px, py, s) { // periodic value noise
  let i = Math.floor(x), j = Math.floor(y), f = x - i, h = y - j;
  f = f * f * (3 - 2 * f), h = h * h * (3 - 2 * h);
  let H = (a, b) => { a = (a % px + px) % px, b = (b % py + py) % py; let n = Math.imul(a + 374761393 ^ s * 668265263, 1274126177) ^ Math.imul(b + 1103515245, 2246822519); n = Math.imul(n ^ n >>> 13, 3266489917); return ((n ^ n >>> 16) >>> 0) / 4294967296; };
  let a = H(i, j), b = H(i + 1, j), c = H(i, j + 1), d = H(i + 1, j + 1);
  return a + (b - a) * f + (c - a) * h + (a - b - c + d) * f * h;
}
function rkFbm(u, v, px, py, n, s, g = .5) { let a = 1, t = 0, w = 0; for (let k = 0; k < n; k++) t += a * rkNoise(u * px, v * py, px, py, s + k), w += a, a *= g, px *= 2, py *= 2; return t / w; }
function rkTex(d, w, h, f, mip) { let t = new y5(d, w, h, f, 1009); t.wrapS = le, t.wrapT = mip ? le : 1001, t.magFilter = 1006, t.minFilter = mip ? 1008 : 1006, t.generateMipmaps = !!mip, t.unpackAlignment = 1, t.anisotropy = mip ? 4 : 1, t.colorSpace = kC, t.needsUpdate = true; return t; }
function rkBake() { // three small textures, 1.2MB on the GPU in all, made once
  let c1 = (x) => Math.max(0, Math.min(255, Math.round(x * 255))), S = 256, H = new Float32Array(S * S), D = new Uint8Array(S * S * 4);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { let u = x / S, v = y / S, p = rkFbm(u, v, 22, 22, 2, 40); H[y * S + x] = .45 * rkFbm(u, v, 14, 14, 4, 3, .72) + .4 * rkNoise(u * 96, v * 96, 96, 96, 9) - .55 * Math.max(0, p - .66) * 3; }
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { let i = y * S + x, h = (a, b) => H[(b + S) % S * S + (a + S) % S]; D[i * 4] = c1(.5 + (h(x - 1, y) - h(x + 1, y)) * 1.5), D[i * 4 + 1] = c1(.5 + (h(x, y - 1) - h(x, y + 1)) * 1.5), D[i * 4 + 2] = c1((H[i] - .42) * 1.5 + .5), D[i * 4 + 3] = c1((rkFbm(x / S, y / S, 4, 4, 6, 21, .58) - .5) * 1.7 + .5); }
  let C = 512, I = new Uint8Array(C * C);
  for (let y = 0; y < C; y++) for (let x = 0; x < C; x++) { let u = x / C, v = y / C, w = rkFbm(u, v, 3, 3, 3, 61) - .5, w2 = rkFbm(u, v, 5, 4, 3, 71) - .5, m = rkFbm(u + w * .12, v + w2 * .1, 2, 4, 4, 81), f = rkFbm(u + w2 * .10, v + w * .34, 4, 16, 5, 91, .64); I[y * C + x] = c1(Math.pow(Math.max(0, m - .40) * 2.6, 1.3) * (.25 + 1.5 * Math.max(0, f - .28))); }
  let W = 1024, h = 256, P = new Uint8Array(W * h * 2), F = new Float32Array(W * h).fill(-1), R = (n) => { let s = Math.sin(n * 127.1) * 43758.5453; return s - Math.floor(s); };
  for (let k = 0; k < 17; k++) { // cumulus: small and low ones near the horizon, a few larger ones higher up
    let low = k < 9, cx = (k + .8 * R(k + 1)) / 17 * 1024 * (low ? 1.9 : 2.1) % 1024, cy = low ? 16 + 34 * R(k + 30) : 62 + 78 * R(k + 40), a = low ? 24 + 36 * R(k + 50) : 34 + 40 * R(k + 60), b = a * (low ? .50 : .74);
    for (let y = Math.max(1, cy - b * .6 | 0); y < Math.min(h, cy + b * 1.5); y++) for (let x = Math.floor(cx - a * 1.3); x < cx + a * 1.3; x++) { let dx = (x - cx) / a, dy = (y - cy) / b; dy = dy < 0 ? dy * 2.2 : dy * .72; let X = (x + W) % W, e = 1 - dx * dx - dy * dy; if (e < -.6) continue; let q = e * .62 + (rkFbm(X / W, y / h, 34, 5, 5, 7, .62) - .5) * 2.3 - .14, i = y * W + X; F[i] = Math.max(F[i], q); }
  }
  for (let y = 0; y < h; y++) for (let x = 0; x < W; x++) { let i = y * W + x, d = F[i], up = F[Math.min(h - 1, y + 14) * W + (x + 6) % W]; P[i * 2] = c1(d * 1.3 + .5), P[i * 2 + 1] = c1(.62 + (d - Math.max(up, -.3)) * .8); }
  return { d: rkTex(D, S, S, 1023, 1), c: rkTex(I, C, C, 1028, 1), p: rkTex(P, W, h, 1030, 0) };
}
export function rkSkyGl() { return `
vec3 rkSky(vec3 d){ float y = max(d.y, 0.); vec3 c = mix(${si("#c3dbe9")}, ${si("#98c1e3")}, smoothstep(0., .16, y)); c = mix(c, ${si("#5b98d1")}, smoothstep(.08, .46, y)); return mix(c, ${si("#2f6fb4")}, smoothstep(.38, .95, y)); }`; }
function rkMakeSky(lm) {
  let m = new fg({ uniforms: { sun: { value: new yo(-.66, .44, .46).normalize() }, t: lm.t, cir: { value: rkC.t.c }, cum: { value: rkC.t.p }, det: { value: rkC.t.d } }, side: qC, depthWrite: false,
    vertexShader: "varying vec3 d; void main(){ d = position; vec4 q = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.); q.z = q.w * .999999; gl_Position = q; }",
    fragmentShader: `uniform vec3 sun; uniform float t; uniform sampler2D cir, cum, det; varying vec3 d; ${rkSkyGl()}
void main(){ vec3 e = normalize(d); float y = max(e.y, 0.), s = max(dot(e, sun), 0.); vec3 c = rkSky(e); vec3 W = ${si("#f4f7f9")};
  c = mix(c, ${si("#e3ecf0")}, pow(s, 6.) * .42 + pow(s, 40.) * .3);
  vec2 p = mat2(.80, -.60, .60, .80) * e.xz / (y + .34); float k = texture2D(cir, p * vec2(.24, .27) + vec2(t * .00022, .1)).r, k2 = texture2D(cir, p.yx * vec2(.46, .40) + vec2(.37 + t * .0003, .6)).r;
  c = mix(c, W, min(.86, (k * .95 + k2 * .30) * smoothstep(.02, .26, y)));
  vec2 q = vec2(atan(e.z, e.x) / 3.14159265 + t * .00006, asin(clamp(e.y, -1., 1.)) / .46); if (q.y > 0. && q.y < 1.) { vec2 m = texture2D(cum, q).rg; float n = texture2D(det, q * vec2(9., 2.6)).a - .5, a = smoothstep(.42, 1.0, m.r + n * .40); a *= a * (3. - 2. * a) * .6 + .4; vec3 b = mix(${si("#9fb3c4")}, ${si("#fbfbf8")}, smoothstep(.35, .95, m.g + n * .35)); b = mix(b, c, .45 * smoothstep(.16, .0, y)); c = mix(c, b, a * .95 * smoothstep(.0, .05, y)); }
  c = mix(c, vec3(3.2, 3.05, 2.8), smoothstep(.99935, .9997, s)) + vec3(1., .95, .85) * pow(s, 300.) * .35; gl_FragColor = vec4(c, 1.); }` });
  m.userData.keep = 1; let o = new hK(new m5(1, 32, 16), m); o.geometry.userData.keep = 1; return o;
}
// per kind: chroma kept, value contrast, grain, bump x, detail normal, specular, roughness
var rkP = { 0: [.9, .9, .16, 1.5, .22, .8, .40], 1: [.62, 1.15, .52, 1.7, .55, 1.0, .46], 2: [.6, 1.1, .62, 1.7, .75, .5, .72], 3: [.72, 1.0, .6, 1.7, .7, .35, .82], 4: [.72, 1.05, .22, 1.3, .22, 1., .38], 5: [.7, 1.25, .5, 1.5, .35, .5, .6], 6: [.62, 1., .4, 1.6, .5, .3, .85], 7: [.80, 1.1, .5, 1.5, .6, .4, .74], 8: [.6, 1.15, .55, 1.6, .6, .8, .55], 12: [.7, 1.2, .4, 1.5, .35, .5, .6], 13: [.8, 1.1, .3, 1.5, .3, .6, .5], 14: [.6, 1.15, .6, 1.6, .7, .7, .6], 15: [.62, 1., .4, 1.6, .5, .3, .85] };
function rkKind(m) { if (m.isMeshBasicMaterial) return 9; if (!m.map) return m.userData.w ? 11 : 10; let k = dy.findIndex((d) => d && d.t === m.map); return k === 5 && m.customProgramCacheKey().slice(-1) !== "b" ? 12 : k; }
function rkMat(src, o, lm) {
  let g = rkKind(src); if (g === 9 || g === 11) return src; // lamps stay; the water sheet belongs to the water side
  let gl = g === 10, wood = g === 5 || g === 12, flatw = g === 6 || g === 15, P = rkP[g] || rkP[0], F = (x) => x.toFixed(3), e = { vertexColors: true, side: zg, shadowSide: zg };
  src.map && (e.map = src.map, e.color = src.color.clone(), o < 2 && (e.bumpMap = src.map, e.bumpScale = src.userData.bm ? dy[g].bump * P[3] : 1));
  let m = new YC(e); m.userData = { keep: 1, w: false, bm: m.bumpMap || null };
  m.customProgramCacheKey = () => "rk" + o + "_" + g;
  m.onBeforeCompile = (r) => { lx(r);
    r.uniforms.lmT = lm.lm, r.uniforms.lmK = lm.k, r.uniforms.rkD = { value: rkC.t.d };
    r.uniforms.r2 = R2.on, r.uniforms.r2t = R2.t, r.uniforms.rkM = { value: Zu }; gl && (r.uniforms.rkT = { value: rkC.t.c });
    let a = o === 0 ? "attribute vec2 luv; varying vec2 vL;" : o === 1 ? "attribute vec3 lv; varying vec3 vL;" : "";
    r.vertexShader = r.vertexShader.replace("#include <common>", "#include <common>\nuniform float r2, r2t;" + (o < 2 ? "attribute float sw;" : "") + a + "varying vec3 vWN; varying vec3 vWP;").replace("#include <begin_vertex>", "#include <begin_vertex>\n" + (o < 2 ? o ? "vL = lv;" : "vL = luv;" : "") + "vWN = normal; vWP = position;" + (o < 2 ? "if (r2 > .5 && sw > .5) { if (sw < 100.5) { float k = sw * .01, g = .6 + .4 * sin(r2t * .5 + position.x * .12); transformed += normal * k * g * (.13 * sin(r2t * 3.1 + position.x * 2.1 + position.z * 1.7) + .07) + vec3(0., .035 * k * sin(r2t * 4.3 + position.x * 3.), 0.); } else { float b = sw - 101.; vec2 c = b < .5 ? vec2(33.3, 31.2) : vec2(-5.3, 27.1); transformed.y += .035 * sin(r2t * .95 + b * 2.) + (position.x - c.x) * .0055 * sin(r2t * .7 + b) + (position.z - c.y) * .013 * sin(r2t * 1.05 + b * 3.); } }" : ""));
    let f = r.fragmentShader, R = (k, v) => { f = f.replace("#include <" + k + ">", () => v); };
    R("common", `#include <common>
uniform sampler2D lmT, rkD, rkM; uniform float lmK, r2, r2t; float gPud = 0.; ${gl ? "uniform sampler2D rkT;" : ""} varying vec3 vWN; varying vec3 vWP; vec2 CUV; float gRo, gSp, gH, gWet; vec4 gD; vec3 gU, gV;${a.replace(/attribute[^;]*;/, "")}${rkSkyGl()}
float rkL(vec3 c){ return dot(c, vec3(.30, .59, .11)); }`);
    R("map_fragment", `CUV = ${gl ? "vec2(0.)" : "vMapUv"}; ${g === 1 ? sM : ""}
vec3 an = abs(vWN); vec2 dq; if (an.y > .6) { dq = vWP.xz; gU = vec3(1, 0, 0); gV = vec3(0, 0, 1); } else if (an.x > an.z) { dq = vWP.zy; gU = vec3(0, 0, 1); gV = vec3(0, 1, 0); } else { dq = vWP.xy; gU = vec3(1, 0, 0); gV = vec3(0, 1, 0); }
gD = texture2D(rkD, dq * 1.3); float b1 = texture2D(rkD, dq * .16).a, b2 = texture2D(rkD, dq * .047 + .37).a; gH = .5; gWet = 0.; gRo = ${F(gl ? .06 : P[6])}; gSp = ${F(gl ? 1 : P[5])};
${gl ? "" : `{ vec3 M = texture2D(map, CUV).rgb * diffuseColor.rgb; float l = rkL(M); M = mix(vec3(l), M, ${F(P[0])}); M *= pow(max(l, .02), ${F(P[1] - 1)}); gH = clamp(l * .5, 0., 1.);
  float gr = ${wood ? "texture2D(rkD, CUV * vec2(1.1, 7.)).b * .7 + gD.b * .3" : o < 2 ? "gD.b * .62 + texture2D(rkD, dq.yx * .41 + .2).b * .38" : "texture2D(rkD, dq * .3).b"}; M *= 1. + ${F(P[2] * 1.5)} * (gr - .5); diffuseColor.rgb = M; ${g === 1 ? "diffuseColor.rgb *= 1. - .34 * kerb;" : ""} }`}`);
    let st = "float up = step(.6, an.y), sk = texture2D(rkD, vec2((dq.x + dq.y * .02) * .55, dq.y * .035)).a, run = (1. - up) * smoothstep(.52, .80, sk) * smoothstep(.3, .7, b1); ";
    let tint = gl ? "" : g === 13 ? "diffuseColor.rgb *= mix(vec3(.62, .60, .55), vec3(1.0, .92, .72), b1); " : g === 0 ? st + "diffuseColor.rgb *= mix(vec3(.82, .82, .84), vec3(1.05), smoothstep(.25, .7, b1)); diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(.60, .50, .42), run * .55); gRo += .25 * (1. - b1);"
      : g === 4 ? st + "diffuseColor.rgb *= mix(vec3(.78, .78, .80), vec3(1.08), b1); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.17, .085, .045) * (.6 + gD.b), run * .6); gRo = mix(gRo, .85, run);"
      : flatw ? st + "diffuseColor.rgb *= mix(vec3(.80, .79, .78), vec3(1.07, 1.06, 1.04), smoothstep(.2, .75, b1 * .6 + b2 * .4)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(rkL(diffuseColor.rgb)) * vec3(.74, .70, .64), run * .5 + .22 * smoothstep(.55, .85, b2));"
      : wood ? st + "{ float l = rkL(diffuseColor.rgb); diffuseColor.rgb = mix(diffuseColor.rgb, l * vec3(1.16, 1.04, .90), .16 + .34 * smoothstep(.35, .75, b1)); diffuseColor.rgb *= mix(.78, 1.12, smoothstep(.25, .75, b2)) * (1. - .30 * run); }"
      : g === 7 ? "diffuseColor.rgb *= mix(vec3(.72, .84, .84), vec3(1.10, 1.26, 1.16), smoothstep(.22, .75, b1 * .55 + b2 * .45)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(rkL(diffuseColor.rgb)) * vec3(1.02, 1., .84), .42 * smoothstep(.56, .82, gD.a * .45 + b1 * .55)); "
      : g === 3 ? st + "diffuseColor.rgb *= mix(vec3(.72, .82, .76), vec3(1.10, 1.24, 1.04), smoothstep(.22, .75, b1 * .5 + b2 * .5)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(rkL(diffuseColor.rgb) * 1.25 + .012), .30 * smoothstep(.55, .85, b1)); diffuseColor.rgb *= 1. - .3 * run;"
      : st + "diffuseColor.rgb *= mix(vec3(.76, .76, .76), vec3(1.14, 1.11, 1.05), smoothstep(.22, .75, b1 * .5 + b2 * .5)); diffuseColor.rgb *= mix(vec3(1.), vec3(.60, .60, .56), run * .7); { float w = length(vWP.xz - vec2(6.7616, 9.5479)); gWet = smoothstep(.42, .62, b1 * .6 + gD.a * .2 + .32 * smoothstep(5.4, 4.0, w) - .12) * smoothstep(6.2, 4.6, w) * step(vWP.y, 1.9); diffuseColor.rgb *= 1. - .38 * gWet; gRo = mix(gRo, .22, gWet); }";
    const sea2 = gl || g === 13 || o === 2 ? "" : `if (r2 > .5) { vec2 wq = vWP.xz + vWN.xz * .5; float sd = texture2D(rkM, vec2((wq.x + 64.) / 128., 1. - (wq.y + 20.) / 80.)).r * step(abs(wq.x), 63.) * step(abs(wq.y - 20.), 39.), wet = (1. - step(.6, an.y)) * smoothstep(.012, .03, sd) * step(vWP.y, 1.35), hh = vWP.y + .35, nn = (b1 - .5) * .5 + (gD.a - .5) * .35 + .05 * sin(r2t * 1.2 + vWP.x * .6), sl = wet * smoothstep(.42, .14, hh + nn * .5), al = wet * smoothstep(1.05, .28, hh + nn * 1.2);
 diffuseColor.rgb = mix(diffuseColor.rgb, rkL(diffuseColor.rgb) * vec3(.62, .78, .26) + vec3(.004, .007, .001), al * .82); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.012, .017, .008) * (.6 + gD.b), sl * .88); gRo = mix(gRo, .24, sl); gWet = max(gWet, sl);
 ${g === 1 || g === 2 || g === 8 ? `float pu = step(.95, an.y) * step(vWP.y, 1.2) * step(.6, vWP.y) * smoothstep(.605, .665, texture2D(rkD, vWP.xz * .061 + .13).a * .72 + b1 * .22 + .10 * (.5 - gH) + .03), dk = smoothstep(.50, .64, texture2D(rkD, vWP.xz * .061 + .13).a * .72 + b1 * .22 + .03) * step(.95, an.y) * step(vWP.y, 1.2) * step(.6, vWP.y); diffuseColor.rgb *= 1. - .42 * dk; gRo = mix(gRo, .3, dk); gPud = pu; gWet = max(gWet, pu);` : ""} }` + (g === 0 ? "" : ""); R("color_fragment", "#include <color_fragment>\n" + tint + sea2);
    g === 1 && R("bumpmap_pars_fragment", TK.bumpmap_pars_fragment.replaceAll("vBumpMapUv", "CUV"));
    R("normal_fragment_maps", `#include <normal_fragment_maps>
${gl ? "normal = normalize(normal + mat3(viewMatrix) * (gU * (b1 - .5) + gV * (b2 - .5)) * .05);" : `#ifdef USE_BUMPMAP
normal = normalize(normal + mat3(viewMatrix) * (gU * (gD.r - .5) + gV * (gD.g - .5)) * ${F(P[4] * 2)} * (1. - .7 * gWet)); if (gPud > 0.) normal = normalize(mix(normal, normalize((viewMatrix * vec4(gU.x * 0. + (gD.r - .5) * .012 + .006 * sin(r2t * 2. + vWP.x * 5.), 1., (gD.g - .5) * .012, 0.)).xyz), gPud));
#endif`}`);
    R("lights_lambert_pars_fragment", TK.lights_lambert_pars_fragment.replace("reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );", `irradiance *= vec3(1.50, 1.50, 1.54); reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
#if defined(USE_BUMPMAP) || defined(RKG)
{ vec3 H = normalize(directLight.direction + geometryViewDir); float n = saturate(dot(geometryNormal, H)), a2 = gRo * gRo * gRo * gRo + 1e-4, q = n * n * (a2 - 1.) + 1.; reflectedLight.directDiffuse += irradiance * min(a2 / (q * q) * .0032 * gSp * (.35 + 1.3 * gH) / max(gRo, .2), 1.2) * 1.; }
#endif`));
    R("lights_fragment_begin", `#include <lights_fragment_begin>
${o === 0 ? "vec3 bl = texture2D(lmT, vL).rgb;" : o === 1 ? "vec3 bl = vL;" : "vec3 bl = vec3(.60, .62, .64) + vec3(.07) * vWN.y;"} float oL = rkL(bl), out_ = smoothstep(.34, .62, oL) * smoothstep(-.12, .14, bl.b - bl.r); bl = mix(vec3(oL), bl, .72);
irradiance = bl * bl * 2. * lmK * mix(vec3(1.20, 1.20, 1.22), vec3(.84, .88, .96), out_);
#if defined(USE_BUMPMAP) || defined(RKG)
{ vec3 rf = reflect(-geometryViewDir, normal); rf = (vec4(rf, 0.) * viewMatrix).xyz; float nv = saturate(dot(normal, geometryViewDir)), fr = pow(1. - nv, 5.), oc = smoothstep(.12, .62, oL), s = 1. - gRo; vec3 ev = mix(vec3(.16, .15, .14), rkSky(rf), smoothstep(-.12, .10, rf.y));
${gl ? "vec2 cp = rf.xz / (max(rf.y, 0.) + .2) * .3; ev = mix(ev, vec3(.80, .82, .84), .75 * texture2D(rkT, cp).r * smoothstep(.0, .2, rf.y)); totalEmissiveRadiance += ev * (.26 + .74 * fr) * (.35 + .65 * oc) + vec3(.03, .045, .055) * (.4 + .6 * abs(vWN.y));" : "totalEmissiveRadiance += ev * (.035 + .6 * fr) * s * s * gSp * oc * (.4 + 1.2 * gH) * (1. + 1.2 * gWet) * (1. - gPud) + ev * gPud * (.03 + .92 * fr) * oc;"} }
#endif`);
    R("opaque_fragment", `#include <opaque_fragment>
{ vec3 c = gl_FragColor.rgb; float l = rkL(c); c = mix(vec3(l), c, ${g === 7 ? ".74" : g === 3 ? ".70" : g === 13 ? ".66" : flatw || o === 2 ? ".68" : ".80"}); c *= .90 * pow(max(l, .004) / .30, .05); c *= vec3(1.02, .995, 1.01); gl_FragColor.rgb = c; }`);
    r.fragmentShader = (gl ? "#define RKG\n" : "") + f;
  };
  return m;
}
function realLook(g, o) {
  if (!rkC) { rkC = { t: rkBake() }; rkC.sky = rkMakeSky(o.lm); rkC.ms = o.geos.map((q, s) => q.ms.map((m) => rkMat(m, s, o.lm))); }
  for (let c of [...g.wg.children]) {
    let q = o.geos.findIndex((k) => k.o === c.geometry);
    if (q >= 0) c.material = rkC.ms[q].slice();
    else if (c.material?.uniforms?.skT && c.material.side === qC && c.geometry.type === "SphereGeometry") g.wg.remove(c), c.geometry.dispose(), c.material.dispose();
  }
  let k = rkC.sky; k.frustumCulled = false, k.renderOrder = 3, g.wg.add(k);
  g.sun.color.set("#fff2e2"), g.sun.intensity = 3.7, g.hemi.color.set("#a9c8ea"), g.hemi.groundColor.set("#cfc4b0");
  g.s.fog.color.set("#bcd5e6"), g.s.fog.near = 60, g.s.fog.far = 430;
}
