// 港町の空：層になった帯の雲（絵 F）。平らな雲の層を1枚の絵（帯4本）から貼る。海と噴水への映り込みも同じ関数で描く
import * as THREE from 'three'; import SKY from './maps/sky_f.webp';
export const uW = { value: 0 }, DRIFT = .0055; // how far the layer has moved from the sea to the town, in cloud heights; per second
const blank = new THREE.DataTexture(new Uint8Array(4), 1, 1); blank.needsUpdate = true; export const SK = { skT: { value: blank }, skW: uW }; let tex;
// colours are given as they should look on screen and taken back through the tone mapping (three's Neutral, exposure 1.28)
export const out = h => { const c = new THREE.Color(h), v = [c.r, c.g, c.b], p = Math.max(...v), K = .76; if (p > K) { const x = .0576 / (1 - p), q = x - .24 + K; for (let i = 0; i < 3; i++) v[i] *= q / p } return `vec3(${v.map(a => ((a + .04) / 1.28).toFixed(4))})` };
export const HZ = out('#cfe7e8'), skyGLSL = `
#ifndef VERT
uniform sampler2D skT; uniform float skW; float skh(float n){ return fract(sin(n * 91.345 + 4.1) * 47453.5453); }
vec3 skyBase(vec3 d){ float y = clamp(d.y, 0., 1.); vec3 c = mix(${HZ}, ${out('#a5d8e0')}, smoothstep(0., .20, y)); c = mix(c, ${out('#6db8cd')}, smoothstep(.12, .48, y)); c = mix(c, ${out('#50a1c2')}, smoothstep(.45, .95, y)); return c; }
vec4 skyBand(vec3 d, float lod){ const float S = .56; vec2 p = mat2(.875, -.485, .485, .875) * d.xz / (max(d.y, .0) + .045); p.y += .035 * sin(p.x * 1.1) + .02 * sin(p.x * 2.7 + 1.); float v = (p.y + skW) / S, i = floor(v), f = v - i, a = skh(i), b = skh(i + 57.), yc = (i + .5) * S - skW, side = yc < 0. ? -1. : 1.; // the lit edge is always the one nearer to the zenith; a band thins out while it crosses overhead and comes back turned round
  float w = mix(.86, 1.0, b), q = (f - .5) / w * side + .5; vec2 u = vec2(p.x / (S * mix(6.0, 7.6, b)) + a * 7., q), dx = dFdx(vec2(p.x / (S * 6.8), v)), dy = dFdy(vec2(p.x / (S * 6.8), v)); float k = floor(mod(i * 1.0 + floor(a * 2.) * 2., 4.)), in_ = step(.004, q) * step(q, .996); vec2 t = vec2(u.x, 1. - (k + clamp(q, .012, .988)) / 4.);
  vec4 m = lod > 0. ? textureLod(skT, t, lod) : textureGrad(skT, t, dx * vec2(1., .25), dy * vec2(1., .25)); m.a *= in_ * smoothstep(.09, .23, d.y) * smoothstep(.12, .42, abs(yc)); return m; }
vec3 skyMix(vec3 c, vec4 m, float y){ float l = m.r; vec3 k = mix(${out('#a9c4d2')}, ${out('#ccdde2')}, smoothstep(.20, .50, l)); k = mix(k, ${out('#efefe9')}, smoothstep(.60, .97, l)); return mix(c, mix(${out('#d9ebec')}, k, smoothstep(.02, .34, y)), m.a); }
vec3 sky(vec3 d){ d.y = abs(d.y); return skyMix(skyBase(d), skyBand(d, 2.), d.y); }
#endif
`;
const SUN = new THREE.Vector3(-.50, .69, .52).normalize();
export function skyMesh(V) { if (!tex) { tex = new THREE.TextureLoader().load(SKY, () => { SK.skT.value = tex }); tex.wrapS = THREE.RepeatWrapping; tex.colorSpace = THREE.NoColorSpace; tex.anisotropy = 8 }
  const m = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 12), new THREE.ShaderMaterial({ uniforms: { sun: { value: SUN }, ...SK }, vertexShader: 'varying vec3 d; void main(){ d = position; vec4 q = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.); q.z = q.w * .999999; gl_Position = q; }',
    fragmentShader: `uniform vec3 sun; varying vec3 d; ${skyGLSL} void main(){ vec3 e = normalize(d); float s = max(dot(e, sun), 0.); vec4 m = skyBand(e, 0.); vec3 c = skyBase(e); c = mix(c, ${out('#c9e6e6')}, pow(s, 5.) * .55) + vec3(1., .93, .78) * pow(s, 60.) * .16; c = mix(c, vec3(3.2, 3., 2.6), smoothstep(.9992, .9995, s)); c = skyMix(c, m, max(e.y, 0.)); c += vec3(1., .92, .75) * pow(s, 24.) * .12; gl_FragColor = vec4(c, 1.); }`, side: THREE.BackSide, depthWrite: false }));
  m.frustumCulled = false; m.renderOrder = 3; V.wg.add(m) } // drawn after the town: only the pixels where the sky shows cost anything
