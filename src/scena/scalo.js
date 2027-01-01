// L'aeroporto attorno alla pista: prato falciato, raccordi, piazzale, edifici, aerei fermi, recinzione, alberi.
// Il terreno è disegnato dentro lo shader della terra (GLSL_SCALO); qui stanno i volumi e la mappa delle loro ombre.
// Misure in metri nel sistema della pista: X = di lato, Z = lungo la pista (soglia a 0, fondo a -2600).
import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { GLSL_CIELO } from './cielo.js'

// area coperta dalla mappa delle ombre
const MX = 700, MZ = 1800, CZ = -1100
export const GLSL_SCALO = /* glsl */`
uniform sampler2D uScalo;
// x = sole coperto da alberi ed edifici, y = sottobosco
vec2 ombraScalo(vec2 p){
#ifdef LEGGERO
  return vec2(0.0);      // televisori lenti: niente mappa delle ombre
#else
  vec2 u = vec2(p.x / ${(MX * 2).toFixed(1)}, (p.y - ${CZ.toFixed(1)}) / ${(MZ * 2).toFixed(1)}) + 0.5; if (abs(u.x - 0.5) > 0.498 || abs(u.y - 0.5) > 0.498) return vec2(0.0);
  vec2 e = vec2(1.1 / 1024.0, 1.1 / 2048.0);
  return texture2D(uScalo, u).rg * 0.36 + (texture2D(uScalo, u + e).rg + texture2D(uScalo, u - e).rg + texture2D(uScalo, u + e * vec2(1.0, -1.0)).rg + texture2D(uScalo, u + e * vec2(-1.0, 1.0)).rg) * 0.16;
#endif
}
float cassa(vec2 p, vec2 c, vec2 h){ vec2 d = abs(p - c) - h; return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0); }
float fondi(float a, float b, float k){ float h = max(k - abs(a - b), 0.0) / k; return min(a, b) - h * h * k * 0.25; }
// linea larga w: quando diventa più sottile di un pixel sbiadisce invece di sfarfallare
float riga(float d, float w, float f){ return clamp((w * 0.5 - abs(d)) / max(f, 1e-4) + 0.5, 0.0, 1.0) * min(1.0, w / max(f, 1e-4)); }
float caso2(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
// colore del suolo; n = pendenza dei solchi, duro = asfalto o cemento
vec3 suoloScalo(vec2 p, vec2 f, vec3 foto, float d, out vec2 n, out float duro){
  float l = max(f.x, f.y), e1 = texture2D(uRumori, mat2(0.8, 0.6, -0.6, 0.8) * p / 410.0).g, e2 = texture2D(uRumori, p / 31.0).b;
#ifdef LEGGERO
  float e3 = 0.5, e4 = texture2D(uRumori, p.yx / 5.1).b;
#else
  float e3 = texture2D(uRumori, p.yx / 6.3).b, e4 = texture2D(uRumori, mat2(0.6, -0.8, 0.8, 0.6) * p / 1.9).b;
#endif
  n = vec2(0.0); float grana = (0.62 + 0.76 * e2) * (0.70 + 0.60 * e3) * (0.78 + 0.44 * e4), rec = cassa(p, vec2(100.0, -1325.0), vec2(325.0, 1447.0)); vec3 c;
  if (rec < 0.0) { // dentro la recinzione: erba tosata a strisce, chiara e scura secondo il verso della lama
    float s = clamp(sin(p.x * 0.2618) / max(f.x * 0.2618, 0.12), -1.0, 1.0) * smoothstep(9.0, 3.0, f.x);
    c = mix(vec3(0.056, 0.078, 0.028), vec3(0.082, 0.106, 0.040), 0.5 + 0.17 * s * (0.5 + e1)); c = mix(c, vec3(0.150, 0.145, 0.060), smoothstep(0.56, 0.74, e1 * 0.5 + e2 * 0.5) * 0.55) * grana * 1.45;
    n = vec2(s * 0.035, 0.0);
  } else { // fuori: campi veri per misura, ognuno con coltura, verso dei solchi e carraie
    vec2 r = mat2(0.94, 0.34, -0.34, 0.94) * p, k = vec2(190.0, 130.0); float fila = floor(r.y / k.y); r.x += caso2(vec2(fila, 3.0)) * k.x; vec2 id = vec2(floor(r.x / k.x), fila), q = (fract(r / k) - 0.5) * k; float h = caso2(id), h2 = caso2(id + 17.0), bordo = min(k.x * 0.5 - abs(q.x), k.y * 0.5 - abs(q.y));
    c = h < 0.34 ? vec3(0.046, 0.066, 0.025) : h < 0.60 ? vec3(0.068, 0.090, 0.034) : h < 0.80 ? vec3(0.135, 0.120, 0.064) : vec3(0.088, 0.072, 0.050); c *= 0.80 + 0.45 * h2;
    float v = h2 < 0.5 ? q.x : q.y, fv = l * 1.2, so = sin(v * 2.094) * smoothstep(1.6, 0.4, fv), ca = riga(abs(fract(v / 18.0) - 0.5) * 18.0 - 0.9, 0.5, fv);
    c *= (1.0 + 0.10 * so * (0.3 + 1.4 * e2)) * (0.55 + 0.9 * (e1 * 0.5 + e2 * 0.5)) * mix(grana, 1.0, 0.35) * 1.55; c = mix(c, c * vec3(1.35, 1.22, 0.95), smoothstep(0.52, 0.70, texture2D(uRumori, p / 96.0).g) * 0.7);      // chiazze secche e zone più fitte
    c = mix(c, vec3(0.120, 0.098, 0.066), ca * 0.6); n = (h2 < 0.5 ? vec2(0.94, 0.34) : vec2(-0.34, 0.94)) * so * 0.07;
    float siepe = smoothstep(4.0, 1.5, bordo) * step(0.45, caso2(id + 5.0)); c = mix(c, vec3(0.020, 0.036, 0.012) * (0.5 + e3), siepe); c = mix(c, vec3(0.145, 0.122, 0.086) * (0.7 + 0.5 * e3), riga(bordo - 5.5, 2.6, l) * step(0.5, h));
  }
  // asfalto: raccordi con curve larghe, strada di servizio e perimetrale; cemento: piazzale a lastre
  float t = cassa(p, vec2(110.0, -1300.0), vec2(11.5, 1285.0));
  t = fondi(t, cassa(p, vec2(64.0, -27.0), vec2(46.0, 12.0)), 40.0); t = fondi(t, cassa(p, vec2(112.0, -620.0), vec2(95.0, 12.0)), 40.0); t = fondi(t, cassa(p, vec2(112.0, -1500.0), vec2(95.0, 12.0)), 40.0); t = fondi(t, cassa(p, vec2(64.0, -2573.0), vec2(46.0, 12.0)), 40.0);
  float banca = min(t - 5.0, cassa(p, vec2(0.0, -1300.0), vec2(30.0, 1315.0))), pia = cassa(p, vec2(262.0, -1050.0), vec2(62.0, 670.0)), str = min(abs(rec + 9.0) - 3.0, cassa(p, vec2(-100.0, -1320.0), vec2(3.2, 1440.0)));
  float kb = clamp(0.5 - banca / l, 0.0, 1.0), kt = clamp(0.5 - t / l, 0.0, 1.0), kp = clamp(0.5 - pia / l, 0.0, 1.0), ks = clamp(0.5 - str / l, 0.0, 1.0) * min(1.0, 6.0 / l); vec3 as = vec3(0.098, 0.097, 0.095) * (0.68 + 0.36 * e1 + 0.28 * e2) * (0.85 + 0.3 * e4);
  c = mix(c, as * 1.25, ks); c = mix(c, as * 0.72, kb); c = mix(c, as, kt);
  vec2 la = abs(fract(p / 7.5) - 0.5) * 7.5; float giunti = riga(3.75 - max(la.x, la.y), 0.14, l); vec3 ce = vec3(0.275, 0.268, 0.250) * (0.74 + 0.34 * e2 + 0.18 * caso2(floor(p / 7.5))) * (0.88 + 0.24 * e4) * (1.0 - 0.5 * giunti);
  ce *= 1.0 - 0.35 * smoothstep(0.55, 0.75, e1); c = mix(c, ce, kp);
  // gialla: assi dei raccordi e ingressi agli stalli; bianca ai bordi della strada
  float gi = riga(p.x - 110.0, 0.45, f.x) * step(abs(p.y + 1300.0), 1285.0); for (int i = 0; i < 4; i++) { float z = i == 0 ? -27.0 : i == 1 ? -620.0 : i == 2 ? -1500.0 : -2573.0; gi = max(gi, riga(p.y - z, 0.45, f.y) * step(24.0, p.x) * step(p.x, i == 0 || i == 3 ? 110.0 : 222.0)); }
  float zs = (fract((p.y + 25.0) / 50.0) - 0.5) * 50.0; gi = max(gi, max(riga(zs, 0.35, f.y) * step(222.0, p.x) * step(p.x, 312.0), riga(p.x - 222.0, 0.45, f.x)) * kp);
  float att = max(riga(p.x - 72.0, 0.6, f.x), riga(p.x - 74.0, 0.6, f.x)) * kt * step(p.x, 90.0); gi = max(gi, att);
  c = mix(c, vec3(0.62, 0.40, 0.05) * (0.75 + 0.4 * e4), gi * max(kt, kp) * 0.9); c = mix(c, vec3(0.5), (riga(t + 0.9, 0.25, l)) * 0.5 * kt * (1.0 - kp));
  duro = max(max(kb, kt), max(kp, ks)); n *= 1.0 - duro; return c;
}`

const caso = i => { const r = Math.sin(i * 91.7 + 4.1) * 43758.5453; return r - Math.floor(r) }

// volumi fusi in una geometria sola: aC = colore, aK = superficie (0 liscia, 1 vetrata, 2 lamiera, 3 luce accesa)
function edifici() {
  const G = []
  const metti = (g, r, v, b, k = 0) => { if (g.index) g = g.toNonIndexed(); g.deleteAttribute('uv'); const n = g.attributes.position.count, c = new Float32Array(n * 4); for (let i = 0; i < n; i++) { c[i * 4] = r; c[i * 4 + 1] = v; c[i * 4 + 2] = b; c[i * 4 + 3] = k } g.setAttribute('aC', new THREE.BufferAttribute(c, 4)); G.push(g); return g }
  const cassa = (x, y, z, w, h, l, r, v, b, k) => { const g = new THREE.BoxGeometry(w, h, l); g.translate(x, y + h / 2, z); return metti(g, r, v, b, k) }
  const cil = (x, y, z, r0, r1, h, r, v, b, k, n = 12) => { const g = new THREE.CylinderGeometry(r1, r0, h, n); g.translate(x, y + h / 2, z); return metti(g, r, v, b, k) }
  // aerostazione: corpo vetrato, tetto sporgente, moli d'imbarco
  cassa(360, 0, -990, 46, 15, 250, 0.16, 0.17, 0.18, 1); cassa(357, 15, -990, 62, 1.6, 262, 0.50, 0.49, 0.46); cassa(372, 16.6, -990, 24, 4, 190, 0.34, 0.34, 0.33); for (let i = 0; i < 6; i++) cassa(364 + (i % 2) * 14, 20.6, -900 - i * 34, 5, 2.4, 8, 0.30, 0.31, 0.32)
  for (let i = 0; i < 4; i++) { const z = -915 - i * 50; cassa(326, 4.2, z + 8, 24, 3, 3.2, 0.42, 0.42, 0.40); cassa(316, 0, z + 8, 1.2, 4.2, 1.2, 0.2, 0.2, 0.2); cassa(300 - (i % 2) * 6, 0, z - 9, 7, 2.4, 2.6, 0.55, 0.50, 0.42); cassa(292, 0, z + 12, 4, 1.8, 2, 0.60, 0.34, 0.04) }
  // capannoni con tetto a botte
  for (const [z, l] of [[-620, 74], [-712, 74], [-1310, 96], [-1425, 96]]) { cassa(372, 0, z, 64, 13, l, 0.34, 0.37, 0.38, 2); const g = new THREE.CylinderGeometry(l / 2, l / 2, 64, 24, 1, false, 0, Math.PI); g.rotateZ(Math.PI / 2); g.scale(1, 0.22, 1); g.rotateX(0); g.translate(372, 13, z); metti(g, 0.40, 0.42, 0.42, 2); cassa(339.6, 0, z, 0.6, 11, l * 0.72, 0.15, 0.18, 0.20, 2) }
  // torre di controllo
  cil(352, 0, -810, 4.6, 3.6, 34, 0.46, 0.45, 0.42); cil(352, 34, -810, 4, 8, 3, 0.40, 0.39, 0.37); cil(352, 37, -810, 7, 8.4, 4.2, 0.03, 0.05, 0.06, 4); cil(352, 41.2, -810, 9, 9, 0.9, 0.50, 0.49, 0.46); cil(352, 42, -810, 0.25, 0.15, 9, 0.5, 0.08, 0.05, 0, 5)
  cassa(366, 0, -810, 22, 8, 26, 0.42, 0.41, 0.38, 1)
  // pali dei proiettori sul piazzale, cabine, cartelli delle uscite, distanze, manica a vento, PAPI
  for (let z = -430; z > -1700; z -= 140) { cil(326, 0, z, 0.35, 0.22, 24, 0.3, 0.3, 0.3, 0, 6); cassa(325, 24, z, 1, 0.9, 5, 0.85, 0.80, 0.65, 3) }
  for (const z of [-55, -590, -650, -1470, -1530, -2545]) { cassa(36, 0.3, z, 0.4, 1.3, 3.4, 0.62, 0.42, 0.04); cassa(36, 0.3, z + 3.2, 0.4, 1.3, 2.4, 0.42, 0.03, 0.02) }
  for (let z = -300; z > -2500; z -= 300) cassa(-36, 0.2, z, 0.4, 1.4, 1.6, 0.03, 0.03, 0.03); for (let i = 0; i < 4; i++) cassa(-39 - i * 9, 0, -310.5, 1.8, 0.8, 1.2, 0.55, 0.20, 0.03)
  cil(-62, 0, -420, 0.16, 0.1, 7, 0.6, 0.6, 0.58, 0, 5); { const g = new THREE.CylinderGeometry(0.35, 0.8, 4.2, 9); g.rotateZ(1.45); g.translate(-59.8, 6.7, -420); metti(g, 0.62, 0.16, 0.03) } cassa(-130, 0, -330, 6, 3.4, 5, 0.50, 0.46, 0.38); cassa(-132, 0, -1180, 9, 4, 7, 0.50, 0.46, 0.38); cil(-150, 0, -1180, 1.2, 0.5, 18, 0.55, 0.12, 0.06, 0, 6)
  // automobili sul piazzale di servizio
  for (let i = 0; i < 26; i++) { const k = caso(i + 300); cassa(402 + (i % 2) * 7, 0, -1085 + (i >> 1) * 3.1 * 5, 4.4, 1.5, 1.9, ...(k < 0.3 ? [0.5, 0.5, 0.5] : k < 0.6 ? [0.06, 0.07, 0.09] : k < 0.8 ? [0.35, 0.05, 0.03] : [0.16, 0.20, 0.24])) }
  // aerei fermi: forme semplici, muso verso l'aerostazione
  const fermo = (x, z, verso, s, cr, cv, cb) => {
    const da = G.length, B = [0.66, 0.65, 0.62]
    { const g = new THREE.CapsuleGeometry(1.95, 25, 5, 14); g.rotateZ(Math.PI / 2); g.translate(2, 3.6, 0); metti(g, ...B) } { const g = new THREE.CylinderGeometry(0.5, 1.9, 8, 12); g.rotateZ(Math.PI / 2); g.translate(-15.5, 4.2, 0); metti(g, cr, cv, cb) }
    for (const l of [-1, 1]) { const ala = (x0, z0, x1, z1, c0, c1, y0, y1, sp, col) => { const P = [x0, y0, z0, x0 - c0, y0, z0, x1 - c1, y1, z1, x1, y1, z1], V = []; for (const t of [[0, 1, 2], [0, 2, 3]]) for (const i of t) V.push(P[i * 3], P[i * 3 + 1] + sp, P[i * 3 + 2]); for (const t of [[0, 2, 1], [0, 3, 2]]) for (const i of t) V.push(P[i * 3], P[i * 3 + 1] - sp, P[i * 3 + 2]); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(V, 3)); g.computeVertexNormals(); metti(g, ...col) }
      ala(4, l * 1.6, -3, l * 16.5, 6.5, 1.8, 2.9, 4.2, 0.22, [0.50, 0.51, 0.52]); ala(-14, l * 0.6, -17.5, l * 6, 3.4, 1.5, 4.8, 5.3, 0.12, [0.55, 0.55, 0.55]); const m = new THREE.CylinderGeometry(1.05, 1.2, 4.2, 12); m.rotateZ(Math.PI / 2); m.translate(3, 1.9, l * 5.6); metti(m, cr, cv, cb); cassa(-1, 0, l * 3, 1, 2.2, 0.6, 0.05, 0.05, 0.05) }
    { const V = [-12, 5.2, 0, -18.6, 5.2, 0, -20.2, 12, 0, -12, 5.2, 0, -20.2, 12, 0, -17.4, 12, 0], g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(V, 3)); g.computeVertexNormals(); metti(g, cr, cv, cb) } cassa(12.5, 0, 0, 0.8, 2, 0.5, 0.05, 0.05, 0.05)
    for (let i = da; i < G.length; i++) { G[i].scale(s, s, s); G[i].rotateY(verso); G[i].translate(x, 0, z) }
  }
  fermo(294, -915, 0, 1, 0.03, 0.14, 0.30); fermo(294, -965, 0, 1, 0.40, 0.05, 0.03); fermo(296, -1065, 0, 0.94, 0.05, 0.22, 0.12); fermo(284, -560, 0.5, 1, 0.45, 0.26, 0.03); fermo(286, -1290, -0.35, 1.05, 0.03, 0.14, 0.30); fermo(288, -1440, 0.1, 1, 0.30, 0.31, 0.32)
  const g = mergeGeometries(G.map(g => { g.morphAttributes = {}; return g })); for (const q of G) q.dispose(); return g
}

// chioma tonda: tre palle ammaccate; le istanze la ruotano e la scalano
function chioma() {
  const G = []
  for (const [x, y, z, r, d] of [[0, 0.52, 0, 0.44, 1], [0.34, 0.34, 0.16, 0.34, 1], [-0.30, 0.36, -0.24, 0.35, 1]]) { const g = new THREE.IcosahedronGeometry(r, d), P = g.attributes.position; g.deleteAttribute('uv')
    for (let i = 0; i < P.count; i++) { const a = P.getX(i), b = P.getY(i), c = P.getZ(i), k = 1 + 0.26 * Math.sin(a * 17 + b * 11 + 2) * Math.cos(c * 19 + b * 7); P.setXYZ(i, a * k + x, b * k * 1.08 + y, c * k + z); G.n = 1 }
    const N = g.attributes.normal; for (let i = 0; i < P.count; i++) { const v = new THREE.Vector3(P.getX(i) - x, (P.getY(i) - y) * 0.9 + 0.04, P.getZ(i) - z).normalize(); N.setXYZ(i, v.x, v.y, v.z) } G.push(g) }
  const g = mergeGeometries(G); for (const q of G) q.dispose(); return g
}
function piante() { // boschi fuori dalla recinzione e filari lungo la strada
  const A = [], giu = (x, z, h) => { if (Math.abs(x) < 690 && z < 690 && z > -2880) A.push([x, z, h, caso(A.length + 0.37)]) }
  for (let b = 0; b < 30; b++) { const lato = b % 2 ? -1 : 1, x0 = lato > 0 ? 500 + caso(b) * 150 : -300 - caso(b) * 320, z0 = 600 - b * 112 - caso(b + 50) * 60, rx = 30 + caso(b + 80) * 50, rz = 40 + caso(b + 110) * 90
    for (let i = 0, q = 9 + rx * rz / 300 | 0; i < q; i++) { const n = b * 100 + i, a = caso(n + 0.1) * 6.283, r = Math.sqrt(caso(n + 0.3)); giu(x0 + Math.cos(a) * r * rx, z0 + Math.sin(a) * r * rz, 11 + caso(n + 0.6) * 9) } }
  for (let i = 0; i < 64; i++) { giu(-246 - caso(i) * 5, 80 - i * 44 - caso(i + 9) * 16, 8 + caso(i + 3) * 6); if (i % 2) giu(446 + caso(i) * 6, 100 - i * 44 - caso(i + 5) * 16, 8 + caso(i + 7) * 7) }
  for (let i = 0; i < 46; i++) giu(-420 + i * 19 + caso(i) * 9, -2815 - caso(i + 2) * 55, 11 + caso(i + 4) * 8)
  for (let i = A.length - 1; i > 0; i--) { const j = caso(i + 700) * (i + 1) | 0; [A[i], A[j]] = [A[j], A[i]] }      // in ordine sparso: il livello basso ne disegna meno, ma ovunque
  return new Float32Array([].concat(...A))
}

const ALBERO = /* glsl */`attribute vec4 aT; vec3 albero(vec3 p){ float a = aT.w * 6.2832, c = cos(a), s = sin(a); p.xz = mat2(c, s, -s, c) * p.xz; return p * aT.z * vec3(1.10 + 0.5 * fract(aT.w * 9.1), 0.80 + 0.35 * fract(aT.w * 5.7), 1.2) + vec3(aT.x, -0.8, aT.y); }`
export class Scalo {
  constructor(U, tex, uOmbra) {
    this.uOmbra = uOmbra; this.gruppo = new THREE.Group(); this.sole = new THREE.Vector3(); const arie = '#include <tonemapping_fragment>\n#include <colorspace_fragment>'
    this.edifici = new THREE.Mesh(edifici(), new THREE.ShaderMaterial({
      uniforms: { ...U, uRumori: tex.rumori }, side: THREE.DoubleSide,
      vertexShader: 'attribute vec4 aC; varying vec4 vC; varying vec3 vP, vN, vQ; void main(){ vC = aC; vQ = position; vN = normal; vec4 p = modelMatrix * vec4(position, 1.0); vP = p.xyz; gl_Position = projectionMatrix * viewMatrix * p; }',
      fragmentShader: GLSL_CIELO + /* glsl */`uniform sampler2D uRumori; varying vec4 vC; varying vec3 vP, vN, vQ; void main(){ vec3 amb = mix(vec3(dot(uAmb, vec3(0.333))) * vec3(1.06, 1.0, 0.92), uAmb, 0.35), V = vP - cameraPosition; float d = length(V); V /= d; vec3 N = normalize(vN); if (dot(N, V) > 0.0) N = -N;
        vec2 q = abs(N.x) > 0.5 ? vQ.zy : vQ.xy, f = fwidth(q); float s = texture2D(uRumori, q / 9.0).b, lato = step(abs(N.y), 0.5), ve = 0.0; vec3 a = vC.rgb * (0.80 + 0.4 * s);
        if (vC.a > 0.5 && vC.a < 1.5) { vec2 m = abs(fract(q / vec2(3.0, 3.6)) - 0.5) * 2.0; float t = smoothstep(0.90, 0.84, m.x) * smoothstep(0.80, 0.72, m.y); ve = lato * mix(t, 0.62, smoothstep(0.5, 2.0, max(f.x, f.y))) * step(1.0, vQ.y); a = mix(vec3(0.44, 0.43, 0.40), vec3(0.02, 0.028, 0.032), ve); }
        else if (vC.a > 1.5 && vC.a < 2.5) a *= 1.0 - 0.22 * smoothstep(0.2, 0.5, abs(fract((abs(N.x) > 0.5 || N.y > 0.3 ? vQ.z : vQ.x) / 1.1) - 0.5)) * smoothstep(0.9, 0.3, max(f.x, f.y));
        else if (vC.a > 3.5) ve = 1.0;
        float ao = mix(1.0, 0.55 + 0.45 * smoothstep(0.0, 6.0, vQ.y), lato); vec3 c = a * (uColSole * max(dot(N, uSole), 0.0) * 0.3183 + amb * (0.60 + 0.40 * N.y) * ao + uLampo * 0.3);
        if (ve > 0.0) { vec3 R = reflect(V, N); R.y = abs(R.y); c += ve * cieloDir(R) * (0.10 + 0.9 * pow(1.0 - abs(dot(N, V)), 5.0)) * 0.8; }
        if (vC.a > 2.5 && vC.a < 3.5) c += vec3(1.0, 0.86, 0.6) * uAmb.g * 5.0;
        gl_FragColor = vec4(conAria(c, V, d), 1.0);
        ${arie} }`,
    })); this.edifici.frustumCulled = false
    const gc = chioma(), ga = new THREE.InstancedBufferGeometry(), T = piante(); ga.setAttribute('position', gc.attributes.position); ga.setAttribute('normal', gc.attributes.normal); ga.setAttribute('aT', new THREE.InstancedBufferAttribute(T, 4)); this.quanti = ga.instanceCount = T.length / 4
    this.alberi = new THREE.Mesh(ga, new THREE.ShaderMaterial({
      uniforms: { ...U, uRumori: tex.rumori }, side: THREE.DoubleSide,
      vertexShader: ALBERO + 'varying vec3 vP, vN; varying vec4 vT; void main(){ vec3 q = albero(position); vN = albero(position + normal * 0.1) - q; vT = vec4(q, aT.w); vT.y = position.y; vec4 p = modelMatrix * vec4(q, 1.0); vP = p.xyz; gl_Position = projectionMatrix * viewMatrix * p; }',
      fragmentShader: GLSL_CIELO + /* glsl */`uniform sampler2D uRumori; varying vec3 vP, vN; varying vec4 vT; void main(){ vec3 V = vP - cameraPosition; float d = length(V); V /= d; vec3 N = normalize(vN); float n = texture2D(uRumori, (vT.xz + vT.y * vec2(7.0, 11.0)) / 9.0).b, n2 = texture2D(uRumori, (vT.zx + vT.y * vec2(13.0, 9.0)) / 2.6).b, b = abs(dot(N, V));
        if (b < 0.95 * n2 * n2 + 0.05) discard;                      // orlo di foglie, non di palla
        N = normalize(N + vec3(n - 0.5, n2 - 0.5, 0.5 - n) * 1.1); vec3 a = mix(vec3(0.020, 0.040, 0.010), vec3(0.052, 0.076, 0.020), fract(vT.w * 7.3)) * (0.45 + 1.1 * n2); float ao = smoothstep(0.05, 0.85, vT.y) * 0.8 + 0.2;
        vec3 c = a * (uColSole * (max(dot(N, uSole), 0.0) + 0.55 * pow(max(dot(V, uSole), 0.0), 4.0) * (1.0 - b)) * 0.3183 * ao + uAmb * (0.55 + 0.45 * N.y) * ao + uLampo * 0.3);
        gl_FragColor = vec4(conAria(c, V, d), 1.0);
        ${arie} }`,
    })); this.alberi.frustumCulled = false; gc.dispose()
    // rete di recinzione: velo grigio con i pali, mai più sottile di un pixel
    const R = [[-225, 122], [425, 122], [425, -2772], [-225, -2772], [-225, 122]], P = [], Q = []; for (let i = 0; i < 4; i++) { const [a, b] = R[i], [c, e] = R[i + 1], l = Math.hypot(c - a, e - b); P.push(a, 0, b, c, 0, e, c, 2.6, e, a, 0, b, c, 2.6, e, a, 2.6, b); Q.push(0, 0, l, 0, l, 1, 0, 0, l, 1, 0, 1) }
    const gr = new THREE.BufferGeometry(); gr.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); gr.setAttribute('uv', new THREE.Float32BufferAttribute(Q, 2))
    this.rete = new THREE.Mesh(gr, new THREE.ShaderMaterial({ uniforms: { ...U }, side: THREE.DoubleSide, transparent: true, depthWrite: false, vertexShader: 'varying vec2 vU; varying vec3 vP; void main(){ vU = uv; vec4 p = modelMatrix * vec4(position, 1.0); vP = p.xyz; gl_Position = projectionMatrix * viewMatrix * p; }',
      fragmentShader: GLSL_CIELO + /* glsl */`varying vec2 vU; varying vec3 vP; void main(){ vec3 V = vP - cameraPosition; float d = length(V), f = max(fwidth(vU.x), 1e-4), x = abs(fract(vU.x / 3.0) - 0.5) * 3.0, palo = clamp((0.06 - x) / f + 0.5, 0.0, 1.0) * min(1.0, 0.12 / f); vec3 c = vec3(0.16) * (uColSole * 0.10 + uAmb);
        gl_FragColor = vec4(conAria(c, V / d, d), (0.20 + 0.7 * palo) * smoothstep(1500.0, 300.0, d));
        ${arie} }` })); this.rete.frustumCulled = false; this.rete.renderOrder = 5
    this.gruppo.add(this.edifici, this.alberi, this.rete)
    // gli stessi volumi, schiacciati a terra lungo il sole, disegnano la mappa delle ombre
    const ombra = (testa, corpo) => new THREE.ShaderMaterial({ uniforms: { uSole: { value: this.sole }, uAmpio: { value: 0 } }, side: THREE.DoubleSide, depthTest: false, depthWrite: false, toneMapped: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor,
      vertexShader: `${testa} uniform vec3 uSole; uniform float uAmpio; void main(){ vec3 p = ${corpo}; if (uAmpio < 0.5) p.xz -= uSole.xz / max(uSole.y, 0.11) * max(p.y, 0.0); gl_Position = vec4(p.x / ${MX.toFixed(1)}, (p.z - ${CZ.toFixed(1)}) / ${MZ.toFixed(1)}, 0.0, 1.0); }`, fragmentShader: 'uniform float uAmpio; void main(){ gl_FragColor = vec4(1.0 - uAmpio, uAmpio * 0.6, 0.0, 1.0); }' })
    this.mO = [ombra('', 'position'), ombra(ALBERO, 'albero(position)')]; this.rt = null
  }
  livello(nome) { this.leggero = nome === 'basso'; this.alberi.geometry.instanceCount = Math.round(this.quanti * (this.leggero ? 0.4 : 1)); this.alberi.geometry.setDrawRange(0, this.leggero ? 240 : Infinity); this.rete.visible = !this.leggero }
  // si ridisegna solo quando si entra in aeroporto: sole e volumi sono fermi
  ombre(R, sole) {
    if (this.leggero) return
    this.sole.copy(sole); if (!this.rt) this.rt = new THREE.WebGLRenderTarget(1024, 2048, { depthBuffer: false, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: true, anisotropy: 4 })
    const s = new THREE.Scene(), c = new THREE.Camera(), A = [new THREE.Mesh(this.edifici.geometry, this.mO[0]), new THREE.Mesh(this.alberi.geometry, this.mO[1])]; for (const m of A) { m.frustumCulled = false; s.add(m) }
    const pr = R.getRenderTarget(), ac = R.autoClear, al = R.getClearAlpha(), co = R.getClearColor(new THREE.Color()); R.setRenderTarget(this.rt); R.setClearColor(0, 1); R.autoClear = false; R.clear(); for (const m of this.mO) m.uniforms.uAmpio.value = 0; R.render(s, c); A[0].visible = false; for (const m of this.mO) m.uniforms.uAmpio.value = 1; R.render(s, c)
    R.setRenderTarget(pr); R.setClearColor(co, al); R.autoClear = ac; const v = this.uOmbra.uScalo; if (v.value !== this.rt.texture) { v.value.dispose(); v.value = this.rt.texture }
  }
  distruggi() { if (this.rt) this.rt.dispose(); else this.uOmbra.uScalo.value.dispose(); for (const m of [...this.mO, ...[this.edifici, this.alberi, this.rete].flatMap(o => [o.geometry, o.material])]) m.dispose() }
}
