// Pista dell'atterraggio con luci, e l'ostacolo: una mongolfiera enorme sulla rotta. Anche il paracadute di chi si butta.
import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { GLSL_CIELO } from './cielo.js'
import { GLSL_SPECCHIO } from './specchio.js'

const LUN = 2600, LAR = 46
// segnaletica: R = vernice, G = gomma dei carrelli, B = crepe e rappezzi
function segni() {
  const c = document.createElement('canvas'); c.width = 512; c.height = 2048; const x = c.getContext('2d'), W = 512, H = 2048, m = H / LUN, w = W / LAR
  x.fillStyle = '#000'; x.fillRect(0, 0, W, H); x.globalCompositeOperation = 'lighter'
  for (let i = 0; i < 240; i++) { const s = Math.random() < 0.5 ? -1 : 1; x.fillStyle = 'rgba(0,255,0,.10)'; x.fillRect(W / 2 + s * (3.8 + (Math.random() - 0.5) * 2.2) * w, H - (200 + Math.random() * 520) * m, 3 + Math.random() * 7, (30 + Math.random() * 150) * m) }
  for (let i = 0; i < 70; i++) { x.fillStyle = `rgba(0,0,255,${0.15 + Math.random() * 0.4})`; x.fillRect(Math.random() * W, Math.random() * H, 20 + Math.random() * 120, 4 + Math.random() * 30) }
  x.fillStyle = 'rgb(240,0,0)'
  x.fillRect(8, 0, 9, H); x.fillRect(W - 17, 0, 9, H)
  for (let i = 0; i < 12; i++) { const a = (i < 6 ? -1 : 1) * (2.6 + (i % 6) * 3.1); x.fillRect(W / 2 + a * w - 9, H - 46 * m, 18, 36 * m) }
  for (let z = 120; z < LUN - 60; z += 60) x.fillRect(W / 2 - 4.5, H - z * m, 9, 32 * m)
  for (const s of [-1, 1]) { x.fillRect(W / 2 + s * 9 * w - 32, H - 345 * m, 64, 45 * m); for (const [z, n] of [[190, 3], [490, 2], [640, 1]]) for (let i = 0; i < n; i++) x.fillRect(W / 2 + s * (8 + i * 3) * w - 8, H - z * m, 16, 24 * m) }
  const t = new THREE.CanvasTexture(c); t.anisotropy = 8; return t
}
// quinte dell'aeroporto: alberi, aerostazione, torre, hangar. Tutto in una texture sola dipinta qui.
function quinte() {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 512; const x = c.getContext('2d')
  const g = (i, s) => { const r = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return r - Math.floor(r) }
  for (let i = 0; i < 520; i++) { // filare di pini e cipressi (metà alta)
    const px = g(i, 1) * 1024, alto = 60 + g(i, 2) * 110, l = 60 + g(i, 3) * 60, cip = g(i, 4) < 0.25, b = 26 + g(i, 5) * 34
    for (let k = 0; k < 26; k++) { const q = g(i, k + 9), u = g(i, k + 40), yy = 250 - alto * (0.18 + 0.82 * u), rr = cip ? 9 : 12 + 14 * (1 - Math.abs(u - 0.6)), xx = px + (q - 0.5) * (cip ? 16 : l); const k2 = b * (0.55 + 0.75 * u); x.fillStyle = `rgba(${k2 * 0.95 | 0},${k2 * 1.15 | 0},${k2 * 0.62 | 0},.9)`; x.beginPath(); x.arc(((xx % 1024) + 1024) % 1024, yy, rr * (0.4 + 0.6 * q), 0, 7); x.fill() }
  }
  x.fillStyle = '#232a18'; x.fillRect(0, 226, 1024, 30)
  // aerostazione
  x.fillStyle = '#c9c6bd'; x.fillRect(0, 330, 620, 180); x.fillStyle = '#9a978f'; x.fillRect(0, 330, 620, 14); x.fillStyle = '#26333b'; x.fillRect(0, 366, 620, 62); x.fillRect(0, 448, 620, 46)
  for (let i = 0; i < 62; i++) { const k = 50 + g(i, 7) * 70; x.fillStyle = `rgb(${k * 0.75 | 0},${k | 0},${k * 1.15 | 0})`; x.fillRect(i * 10 + 1, 368, 8, 58); if (g(i, 8) > 0.35) x.fillRect(i * 10 + 1, 450, 8, 42) }
  x.fillStyle = 'rgba(60,50,40,.16)'; for (let i = 0; i < 90; i++) x.fillRect(g(i, 3) * 620, 344, 2 + g(i, 4) * 5, 20 + g(i, 5) * 150)
  // hangar e torre
  x.fillStyle = '#8f979b'; x.fillRect(640, 330, 230, 180); for (let i = 0; i < 46; i++) { x.fillStyle = i % 2 ? '#838b8f' : '#979fa3'; x.fillRect(640 + i * 5, 330, 5, 180) } x.fillStyle = '#3b454a'; x.fillRect(668, 390, 174, 120); x.fillStyle = '#4b575d'; for (let i = 0; i < 6; i++) x.fillRect(670 + i * 29, 392, 26, 118)
  x.fillStyle = '#d2cfc6'; x.fillRect(890, 400, 60, 110); x.fillStyle = '#b5b2a9'; x.fillRect(930, 400, 20, 110); x.fillStyle = '#1f2d36'; x.fillRect(880, 340, 100, 46); x.fillStyle = '#56717f'; x.fillRect(884, 346, 92, 22); x.fillStyle = '#c94a2c'; x.fillRect(880, 386, 100, 8)
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.flipY = false; t.anisotropy = 4; t.wrapS = THREE.RepeatWrapping; return t
}
export const GLSL_OMBRA = GLSL_SPECCHIO + /* glsl */`
uniform sampler2D uSagoma; uniform mat4 uSagomaM; uniform float uSagomaK, uSagomaR;
// ombra dell'aereo a terra: x = sole coperto (nitida), y = cielo coperto (larga e morbida)
vec2 ombraAereo(vec3 p){
  if (uSagomaK < 0.01) return vec2(0.0);
  vec2 u = (uSagomaM * vec4(p, 1.0)).xy * 0.5 + 0.5; float f = 0.0, e = uSagomaR / 512.0;                // più alto è l'aereo, più larga la penombra
  if (u.x > 0.0 && u.y > 0.0 && u.x < 1.0 && u.y < 1.0) f = (texture2D(uSagoma, u + vec2(e, 0.3 * e)).r + texture2D(uSagoma, u - vec2(e, 0.3 * e)).r + texture2D(uSagoma, u + vec2(-0.3 * e, e)).r + texture2D(uSagoma, u + vec2(0.3 * e, -e)).r) * 0.17 + (texture2D(uSagoma, u + e * vec2(2.0, 1.2)).r + texture2D(uSagoma, u - e * vec2(2.0, 1.2)).r + texture2D(uSagoma, u + e * vec2(-1.2, 2.0)).r + texture2D(uSagoma, u + e * vec2(1.2, -2.0)).r) * 0.08;
  vec2 q = p.xz / vec2(4.0, 21.0), r = (p.xz - vec2(0.0, 1.5)) / vec2(17.0, 5.5);
  return vec2(f, max(exp(-dot(q, q) * 1.6), 0.65 * exp(-dot(r, r) * 1.6)) * 0.72) * uSagomaK;
}`

export class Pista {
  constructor(U, tex, uOmbra) {
    this.gruppo = new THREE.Group(); this.gruppo.visible = false; this.x = 0; this.z = 0
    const g = new THREE.PlaneGeometry(LAR, LUN, 1, 40); g.rotateX(-Math.PI / 2); g.translate(0, 0, -LUN / 2)
    // raccordi e piazzale
    const q1 = new THREE.PlaneGeometry(190, 26); q1.rotateX(-Math.PI / 2); q1.translate(118, -0.03, -620); const q2 = new THREE.PlaneGeometry(190, 26); q2.rotateX(-Math.PI / 2); q2.translate(118, -0.03, -1500); const q3 = new THREE.PlaneGeometry(90, 1250); q3.rotateX(-Math.PI / 2); q3.translate(250, -0.04, -1060)
    for (const q of [q1, q2, q3]) { const u = q.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, 0.24, 0.997) }
    this.mat = new THREE.ShaderMaterial({
      uniforms: { ...U, ...uOmbra, uMappa: { value: segni() }, uRumori: tex.rumori, uScorri: U.uScorri }, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -8,
      vertexShader: 'varying vec2 vU; varying vec3 vP; void main(){ vU = uv; vec4 p = modelMatrix * vec4(position, 1.0); vP = p.xyz; gl_Position = projectionMatrix * viewMatrix * p; }',
      fragmentShader: GLSL_CIELO + GLSL_OMBRA + /* glsl */`uniform sampler2D uMappa, uRumori; uniform vec2 uScorri; varying vec2 vU; varying vec3 vP;
        void main(){ vec3 V = vP - cameraPosition; float d = length(V); V /= d; vec2 m = vP.xz + uScorri; vec3 s = texture2D(uMappa, vU).rgb;
          float largo = texture2D(uRumori, m / 130.0).b, medio = texture2D(uRumori, m / 17.0).b, gr = mix(texture2D(uRumori, m / 1.9).b, 0.5, smoothstep(25.0, 160.0, d)), scia = texture2D(uRumori, vec2(m.x / 9.0, m.y / 520.0)).b;
          float gomma = s.g * (0.6 + 0.8 * scia), usura = smoothstep(0.30, 0.62, medio * 0.5 + gr * 0.5 + 0.12);
          vec3 a = vec3(0.115, 0.113, 0.110) * (0.62 + 0.45 * largo + 0.35 * medio + 0.7 * (gr - 0.5)); a = mix(a, a * 0.55, s.b * 0.6); a = mix(a, vec3(0.018), clamp(gomma, 0.0, 0.85));
          vec2 gi = abs(fract(m / vec2(7.7, 15.0)) - 0.5); float fug = smoothstep(0.4965, 0.4995, max(gi.x, gi.y)) * smoothstep(220.0, 40.0, d); a *= 1.0 - 0.55 * fug;
          a = mix(a, vec3(0.62, 0.61, 0.57) * (0.75 + 0.3 * medio), s.r * usura * (1.0 - 0.6 * clamp(gomma, 0.0, 1.0)));
          float um = clamp(smoothstep(0.66 - uBagnato * 0.42, 0.92 - uBagnato * 0.62, largo * 0.65 + medio * 0.35) * min(1.0, uBagnato * 2.0), 0.0, 1.0); a *= 1.0 - 0.45 * um;   // velo d'acqua e pozzanghere
          float piazzale = step(0.9965, vU.y) * step(abs(vU.x - 0.24), 0.001); um *= 1.0 - 0.8 * piazzale;
          vec2 om = ombraAereo(vP); float sole = max(uSole.y, 0.0) * (1.0 - om.x);
          vec3 N = normalize(vec3((gr - 0.5) * 0.25, 1.0, (medio - 0.5) * 0.16)), H = normalize(uSole - V); float F = 0.03 + 0.55 * pow(1.0 - max(-V.y, 0.0), 5.0);
          vec3 c = a * (uColSole * sole * 0.3183 + uAmb * (1.0 - om.y) + uLampo * 0.3) + F * (0.25 + 0.30 * (1.0 - medio)) * cieloDir(reflect(V, N)) * (1.0 - om.y * 0.7) * (1.0 - 0.75 * piazzale) + uColSole * (1.0 - om.x) * pow(max(dot(N, H), 0.0), 60.0) * 0.045 * (0.4 + F * 4.0);
          if (um > 0.01) { vec2 st = (vec2(gr, medio) - 0.5) * (1.3 - um) ; vec3 Nb = normalize(vec3(st.x * 0.10, 1.0, st.y * 0.10)); float Fb = 0.02 + 0.98 * pow(1.0 - max(-dot(Nb, V), 0.0), 5.0);
            vec4 r = specchio(vP, st * 0.012, 0.0035); c = mix(c, cieloDir(reflect(V, Nb)) * (1.0 - r.a) + r.rgb, um * Fb * 0.72); }
          gl_FragColor = vec4(conAria(c, V, d), 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    })
    const s = new THREE.Mesh(mergeGeometries([g, q1, q2, q3]), this.mat); s.renderOrder = 4; s.frustumCulled = false; this.gruppo.add(s)
    // luci: bordo, asse, soglia verde, fine rossa, avvicinamento, PAPI
    const p = [], c = [], L = (x, z, r, v, b, k = 1, y = 0.45) => { p.push(x, y, z); c.push(r * k, v * k, b * k) }
    for (let z = 0; z <= LUN; z += 60) for (const l of [-1, 1]) L(l * (LAR / 2 + 1.5), -z, 1, 0.86, 0.6)
    for (let z = 30; z <= LUN; z += 45) L(0, -z, 1, 0.97, 0.9, 0.4, 0.05)
    for (let x = -LAR / 2; x <= LAR / 2; x += 3) { L(x, 2, 0.12, 1, 0.45, 1.1); L(x, -LUN, 1, 0.08, 0.05) }
    for (let z = 40; z <= 900; z += 30) { for (const x of z % 300 === 0 ? [-12, -9, -6, -3, 0, 3, 6, 9, 12] : [-2, 0, 2]) L(x, z, 1, 0.95, 0.85, 1.3, 1) }
    for (let i = 0; i < 4; i++) L(-LAR / 2 - 16 - i * 9, -310, 1, i < 2 ? 0.95 : 0.08, i < 2 ? 0.85 : 0.05, 2.2, 0.8)
    for (let z = -60; z > -1500; z -= 50) L(205, z, 0.15, 0.35, 1, 0.8)
    const gl = new THREE.BufferGeometry(); gl.setAttribute('position', new THREE.BufferAttribute(new Float32Array(p), 3)); gl.setAttribute('color', new THREE.BufferAttribute(new Float32Array(c), 3))
    this.uL = { uForza: { value: 3 }, uAlt: { value: 720 } }
    this.luci = new THREE.Points(gl, new THREE.ShaderMaterial({
      uniforms: { ...this.uL, uTempo: U.uTempo }, transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor,
      vertexShader: /* glsl */`attribute vec3 color; uniform float uAlt, uTempo; varying vec3 vC; void main(){ vec4 v = viewMatrix * modelMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * v;
        float d = -v.z, px = uAlt * projectionMatrix[1][1] * 0.5 / d; gl_PointSize = clamp(px * 0.9, 2.0, uAlt * 0.020); vC = color * clamp(1.0 - d / 7000.0, 0.2, 1.0);
        if (position.z > 30.0) { float q = fract(uTempo * 1.6 + position.z / 900.0); vC *= 0.7 + 2.0 * step(0.94, q); } }`,
      fragmentShader: /* glsl */`uniform float uForza; varying vec3 vC; void main(){ float r = length(gl_PointCoord - 0.5) * 2.0; gl_FragColor = vec4(vC * uForza * (exp(-r * r * 9.0) * 1.3 + 0.06 * max(0.0, 1.0 - r)), 0.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
    })); this.luci.renderOrder = 11; this.luci.frustumCulled = false; this.gruppo.add(this.luci)
    // quinte
    const P = [], T = [], M = [], Q = (x0, z0, x1, z1, y0, y1, u0, v0, u1, v1, l) => { P.push(x0, y0, z0, x1, y0, z1, x1, y1, z1, x0, y0, z0, x1, y1, z1, x0, y1, z0); T.push(u0, v1, u1, v1, u1, v0, u0, v1, u1, v0, u0, v0); for (let i = 0; i < 6; i++) M.push(l) }
    const scat = (x, z, l, p2, h, u0, v0, u1, v1) => { Q(x, z + l / 2, x, z - l / 2, 0, h, u0, v0, u1, v1, 1); Q(x, z + l / 2, x + p2, z + l / 2, 0, h, u0, v0, u0 + (u1 - u0) * 0.25, v1, 0.6); Q(x, z - l / 2, x + p2, z - l / 2, 0, h, u0, v0, u0 + (u1 - u0) * 0.25, v1, 0.6) }
    scat(330, -980, 210, 60, 21, 0.0, 0.645, 0.605, 0.995); scat(330, -1290, 75, 70, 19, 0.625, 0.645, 0.85, 0.995); scat(330, -1385, 75, 70, 19, 0.625, 0.645, 0.85, 0.995); scat(345, -800, 9, 9, 30, 0.87, 0.79, 0.93, 0.995); Q(341, -793, 341, -807, 30, 37, 0.86, 0.664, 0.957, 0.77, 1)
    // boschetti: tante sagome corte a caso in chiazze ovali, così da nessun lato sembrano un muro
    const ca = i => { const r = Math.sin(i * 91.7 + 4.1) * 43758.5453; return r - Math.floor(r) }; let n = 0
    for (let b = 0; b < 26; b++) {
      const lato = b % 2 ? -1 : 1, bx = lato * (lato > 0 ? 620 + ca(b) * 700 : 330 + ca(b) * 900), bz = 700 - b * 170 - ca(b + 50) * 120, rx = 40 + ca(b + 80) * 110, rz = 70 + ca(b + 110) * 190, q = Math.round(26 + rx * rz / 700)
      for (let i = 0; i < q; i++) { n++; const a = ca(n) * 6.283, r = Math.sqrt(ca(n + 0.3)), x = bx + Math.cos(a) * r * rx, z = bz + Math.sin(a) * r * rz, g = ca(n + 0.6) * 3.1416, l = 9 + ca(n + 0.8) * 9, u = ca(n + 0.9) * 4, h = 9 + ca(n + 0.2) * 9; Q(x - Math.cos(g) * l, z - Math.sin(g) * l, x + Math.cos(g) * l, z + Math.sin(g) * l, -1, h, u, 0.02, u + 0.3, 0.5, 0.65 + 0.5 * ca(n + 0.5)) }
    }
    const gq = new THREE.BufferGeometry(); gq.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); gq.setAttribute('uv', new THREE.Float32BufferAttribute(T, 2)); gq.setAttribute('aL', new THREE.Float32BufferAttribute(M, 1))
    this.quinte = new THREE.Mesh(gq, new THREE.ShaderMaterial({
      uniforms: { ...U, uMappa: { value: quinte() } }, side: THREE.DoubleSide, vertexShader: 'attribute float aL; varying vec2 vU; varying vec3 vP; varying float vL; void main(){ vU = uv; vL = aL; vec4 p = modelMatrix * vec4(position, 1.0); vP = p.xyz; gl_Position = projectionMatrix * viewMatrix * p; }',
      fragmentShader: GLSL_CIELO + /* glsl */`uniform sampler2D uMappa; varying vec2 vU; varying vec3 vP; varying float vL; void main(){ vec4 t = texture2D(uMappa, vU); if (t.a < 0.5) discard; vec3 V = vP - cameraPosition; float d = length(V);
        vec3 c = t.rgb * (uColSole * 0.3183 * (0.35 + 0.35 * max(-uSole.x, 0.0) + 0.2 * uSole.y) * vL + uAmb * 0.75); gl_FragColor = vec4(conAria(c, V / d, d * 1.4), 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
    })); this.quinte.frustumCulled = false; this.gruppo.add(this.quinte)
  }
  posa(x, z) { this.x = x; this.z = z }
  aggiorna(dt, scorri, alt, cam, altezza) { if (this.gruppo.visible) { this.gruppo.position.set(this.x - scorri.x, -alt + 0.06, this.z - scorri.y); this.uL.uAlt.value = altezza } }
  distruggi() { this.gruppo.traverse(o => { if (o.geometry) { o.geometry.dispose(); if (o.material.uniforms.uMappa) o.material.uniforms.uMappa.value.dispose(); o.material.dispose() } }) }
}

const mat3 = (U, tex) => new THREE.ShaderMaterial({
  uniforms: { ...U, uRumori: tex.rumori }, vertexColors: true, side: THREE.DoubleSide,
  vertexShader: 'varying vec3 vC, vP, vN, vL; void main(){ vC = color; vL = position; vec4 p = modelMatrix * vec4(position, 1.0); vP = p.xyz; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * p; }',
  fragmentShader: GLSL_CIELO + /* glsl */`uniform sampler2D uRumori; varying vec3 vC, vP, vN, vL; void main(){ vec3 V = vP - cameraPosition; float d = length(V); V /= d; vec3 N = normalize(vN); if (dot(N, V) > 0.0) N = -N;
    float l = dot(N, uSole), tr = max(-l, 0.0) * 0.28; vec2 tq = vec2(atan(vL.z, vL.x) * 1.6, vL.y * 0.11); float tr1 = texture2D(uRumori, tq).b, tr2 = texture2D(uRumori, tq * 5.3).b, rete = smoothstep(0.47, 0.5, abs(fract(vL.y * 0.55) - 0.5)); N = normalize(N + vec3(tr1 - 0.5, tr2 - 0.5, 0.5 - tr1) * 0.28); l = dot(N, uSole);   // tela: pieghe, trama, cuciture
    vec3 c = vC * (0.72 + 0.36 * tr1 + 0.20 * tr2) * (1.0 - 0.25 * rete) * (uColSole * (max(l, 0.0) + tr) * 0.3183 + uAmb * (0.62 + 0.38 * N.y) + uLampo * 0.3);
    gl_FragColor = vec4(conAria(c, V, d * 1.5), 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`,
})
// telo a spicchi gonfi, con cuciture scure
function telo(profilo, spicchi, gonfio, tinta, per = 6) {
  const nu = spicchi * per, nv = profilo.length - 1, P = [], C = [], I = [], c = new THREE.Color()
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
    const a = i / nu * Math.PI * 2, s = (i % per) / per, b = 1 + gonfio * (Math.sin(s * Math.PI) - 0.6); const [r, y] = profilo[j]
    P.push(Math.cos(a) * r * b, y, Math.sin(a) * r * b); tinta(c, Math.min(spicchi - 1, i / per | 0), j / nv); const k = s === 0 ? 0.55 : 1; C.push(c.r * k, c.g * k, c.b * k)
  }
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * (nu + 1) + i; I.push(a, a + nu + 1, a + 1, a + 1, a + nu + 1, a + nu + 2) }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); g.setIndex(I); g.computeVertexNormals(); return g
}
function dipingi(g, r, v, b) { const n = g.attributes.position.count, c = new Float32Array(n * 3); for (let i = 0; i < n; i++) { c[i * 3] = r; c[i * 3 + 1] = v; c[i * 3 + 2] = b } g.setAttribute('color', new THREE.BufferAttribute(c, 3)); g.deleteAttribute('uv'); return g }
function corda(x0, y0, z0, x1, y1, z1, r) { const a = new THREE.Vector3(x0, y0, z0), b = new THREE.Vector3(x1, y1, z1), g = new THREE.CylinderGeometry(r, r, a.distanceTo(b), 4, 1, true); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize())); g.translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); return dipingi(g, 0.05, 0.05, 0.05) }

export class Ostacolo {
  constructor(U, tex) {
    this.gruppo = new THREE.Group(); this.mat = mat3(U, tex); this.t = -1; this.tp = -1; this.v = new THREE.Vector3()
    const pr = []; for (let j = 0; j <= 30; j++) { const q = j / 30, y = -19 + 41 * q; const r = q < 0.42 ? 2.6 + 15.4 * Math.pow(q / 0.42, 0.78) : 18 * Math.sqrt(Math.max(0, 1 - Math.pow((q - 0.42) / 0.58, 2.15))); pr.push([Math.max(r, 0.02), y]) }
    const t = telo(pr, 24, 0.045, (c, s, q) => { if (q > 0.36 && q < 0.50) c.setRGB(0.55, 0.40, 0.10); else if (q > 0.34 && q < 0.52) c.setRGB(0.55, 0.05, 0.03); else c.setRGB(...(s % 3 === 0 ? [0.62, 0.58, 0.47] : [0.42, 0.035, 0.025])) })
    const cesta = dipingi(new THREE.BoxGeometry(3.2, 2, 2.4), 0.20, 0.11, 0.045); cesta.translate(0, -28, 0); const orlo = dipingi(new THREE.BoxGeometry(3.5, 0.25, 2.7), 0.09, 0.04, 0.02); orlo.translate(0, -27, 0)
    const br = dipingi(new THREE.CylinderGeometry(0.3, 0.4, 1, 8), 0.3, 0.3, 0.32); br.translate(0, -24, 0)
    const f = [t, cesta, orlo, br]; for (const a of [-1, 1]) for (const b of [-1, 1]) f.push(corda(a * 1.5, -27, b * 1.1, a * 1.8, -19, b * 1.8, 0.05))
    this.pallone = new THREE.Mesh(mergeGeometries(f.map(g => g.toNonIndexed())), this.mat); this.pallone.visible = false; this.pallone.frustumCulled = false
    const pc = []; for (let j = 0; j <= 10; j++) { const a = j / 10 * 1.45; pc.push([Math.sin(a) * 3.6 + 0.02, Math.cos(a) * 2.6]) }
    const g2 = [telo(pc.reverse(), 14, 0.06, (c, s) => c.setRGB(...(s % 2 ? [0.70, 0.67, 0.58] : [0.03, 0.10, 0.12])))]
    for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283; g2.push(corda(Math.cos(a) * 3.5, 0.3, Math.sin(a) * 3.5, 0, -5.2, 0, 0.018)) }
    const P = (g, x, y, z, r, v, b, rx = 0) => { g.rotateX(rx); g.translate(x, y, z); g2.push(dipingi(g, r, v, b)) }
    P(new THREE.CapsuleGeometry(0.26, 0.6, 4, 10), 0, -5.7, 0, 0.03, 0.12, 0.15); P(new THREE.SphereGeometry(0.17, 10, 8), 0, -4.95, 0, 0.5, 0.3, 0.2)
    for (const s of [-1, 1]) { P(new THREE.CapsuleGeometry(0.10, 0.75, 3, 8), s * 0.16, -6.6, 0.1, 0.02, 0.02, 0.04, 0.3); P(new THREE.CapsuleGeometry(0.07, 0.6, 3, 8), s * 0.36, -5.05, 0, 0.03, 0.12, 0.15) }
    this.para = new THREE.Mesh(mergeGeometries(g2.map(g => g.index ? g.toNonIndexed() : g)), this.mat); this.para.visible = false; this.para.frustumCulled = false
    this.gruppo.add(this.pallone, this.para)
  }
  arriva() { this.t = 0; this.lato = 0; this.pallone.visible = true }
  via() { if (this.t >= 0 && this.t < 6.5) this.t = 6.5 }
  paracadute(p) { this.tp = 0; this.para.visible = true; this.para.position.set(p.x + 5, p.y - 2, p.z + 2); this.v.set(4, -1, 2) }
  aggiorna(dt, S, L) {
    if (this.t >= 0) { // arriva piano, poi sfila di lato a distanza ravvicinata
      this.t += dt; const q = this.t / 9, z = q < 1 ? -900 + 860 * (1 - Math.pow(1 - q, 1.7)) : -40 + (this.t - 9) * 150; this.lato += (-Math.sign(L.roll || 1) * Math.min(1, Math.abs(L.roll) * 3) - this.lato) * Math.min(1, dt)
      const sc = (this.lato || 0.2) * (26 + 22 * Math.min(1, q)); this.pallone.position.set(8 + sc, 2 + Math.sin(this.t * 0.5), z); this.pallone.rotation.set(Math.sin(this.t) * 0.02, this.t * 0.06, Math.sin(this.t * 0.7) * 0.02)
      if (z > 260) { this.t = -1; this.pallone.visible = false }
    }
    if (this.tp >= 0) { this.tp += dt; const a = Math.min(1, this.tp / 1.1), s = 0.06 + 0.94 * a * a * (3 - 2 * a); this.para.scale.set(s, 0.5 + 0.5 * s, s); this.v.z += (16 - this.v.z) * Math.min(1, dt * 0.5); this.v.y += (-3 - this.v.y) * dt; this.para.position.addScaledVector(this.v, dt); this.para.rotation.z = Math.sin(this.tp * 1.6) * 0.16; if (this.tp > 9) { this.tp = -1; this.para.visible = false } }
  }
  distruggi() { this.pallone.geometry.dispose(); this.para.geometry.dispose(); this.mat.dispose() }
}
