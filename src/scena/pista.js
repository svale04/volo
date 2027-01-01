// Pista dell'atterraggio con luci, e l'ostacolo: una mongolfiera enorme sulla rotta. Anche il paracadute di chi si butta.
import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { GLSL_CIELO } from './cielo.js'

const LUN = 2600, LAR = 46
function asfalto() {
  const c = document.createElement('canvas'); c.width = 256; c.height = 2048; const x = c.getContext('2d'), W = 256, H = 2048, m = H / LUN, w = W / LAR
  x.fillStyle = '#3b3c3e'; x.fillRect(0, 0, W, H)
  for (let i = 0; i < 2600; i++) { const g = 40 + Math.random() * 40 | 0; x.fillStyle = `rgba(${g},${g},${g + 2},.16)`; x.fillRect(Math.random() * W, Math.random() * H, 2 + Math.random() * 26, 1 + Math.random() * 30) }
  // gomma lasciata dai carrelli
  for (let i = 0; i < 150; i++) { const s = Math.random() < 0.5 ? -1 : 1; x.fillStyle = 'rgba(14,14,15,.13)'; x.fillRect(W / 2 + s * (3.8 + Math.random() - 0.5) * w, H - (260 + Math.random() * 420) * m, 2 + Math.random() * 4, (40 + Math.random() * 130) * m) }
  x.fillStyle = 'rgba(232,230,222,.92)'
  x.fillRect(3, 0, 4, H); x.fillRect(W - 7, 0, 4, H)
  for (let i = 0; i < 12; i++) { const a = (i < 6 ? -1 : 1) * (2.6 + (i % 6) * 3.1); x.fillRect(W / 2 + a * w - 4.5, H - 46 * m, 9, 36 * m) }
  for (let z = 120; z < LUN - 60; z += 60) x.fillRect(W / 2 - 2.5, H - z * m, 5, 32 * m)
  for (const s of [-1, 1]) { x.fillRect(W / 2 + s * 9 * w - 16, H - 345 * m, 32, 45 * m); for (const [z, n] of [[190, 3], [490, 2], [640, 1]]) for (let i = 0; i < n; i++) x.fillRect(W / 2 + s * (8 + i * 3) * w - 4, H - z * m, 8, 24 * m) }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t
}

export class Pista {
  constructor(U, tex) {
    this.gruppo = new THREE.Group(); this.gruppo.visible = false; this.x = 0; this.z = 0
    const g = new THREE.PlaneGeometry(LAR, LUN); g.rotateX(-Math.PI / 2); g.translate(0, 0, -LUN / 2)
    this.mat = new THREE.ShaderMaterial({
      uniforms: { ...U, uMappa: { value: asfalto() }, uRumori: tex.rumori }, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -8,
      vertexShader: 'varying vec2 vU; varying vec3 vP; void main(){ vU = uv; vec4 p = modelMatrix * vec4(position, 1.0); vP = p.xyz; gl_Position = projectionMatrix * viewMatrix * p; }',
      fragmentShader: GLSL_CIELO + /* glsl */`uniform sampler2D uMappa, uRumori; varying vec2 vU; varying vec3 vP;
        void main(){ vec3 V = vP - cameraPosition; float d = length(V); V /= d; vec3 a = texture2D(uMappa, vU).rgb * (0.75 + 0.5 * texture2D(uRumori, vU * vec2(0.4, 22.0)).b);
          float F = 0.03 + 0.5 * pow(1.0 - max(-V.y, 0.0), 6.0);
          vec3 c = a * (uColSole * max(uSole.y, 0.0) * 0.3183 + uAmb + uLampo * 0.3) + F * 0.5 * cieloDir(reflect(V, vec3(0.0, 1.0, 0.0)));
          gl_FragColor = vec4(conAria(c, V, d), 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    })
    const s = new THREE.Mesh(g, this.mat); s.renderOrder = 4; this.gruppo.add(s)
    // luci: bordo, asse, soglia verde, fine rossa, avvicinamento, PAPI
    const p = [], c = [], L = (x, z, r, v, b, k = 1, y = 0.5) => { p.push(x, y, z); c.push(r * k, v * k, b * k) }
    for (let z = 0; z <= LUN; z += 60) for (const l of [-1, 1]) L(l * (LAR / 2 + 1.5), -z, 1, 0.86, 0.6)
    for (let z = 30; z <= LUN; z += 45) L(0, -z, 1, 0.97, 0.9, 0.55, 0.2)
    for (let x = -LAR / 2; x <= LAR / 2; x += 3) { L(x, 2, 0.12, 1, 0.45, 1.1); L(x, -LUN, 1, 0.08, 0.05) }
    for (let z = 40; z <= 900; z += 30) { for (const x of z % 300 === 0 ? [-12, -9, -6, -3, 0, 3, 6, 9, 12] : [-2, 0, 2]) L(x, z, 1, 0.95, 0.85, 1.3, 1) }
    for (let i = 0; i < 4; i++) L(-LAR / 2 - 16 - i * 9, -310, 1, i < 2 ? 0.95 : 0.08, i < 2 ? 0.85 : 0.05, 2.2, 0.8)
    const gl = new THREE.BufferGeometry(); gl.setAttribute('position', new THREE.BufferAttribute(new Float32Array(p), 3)); gl.setAttribute('color', new THREE.BufferAttribute(new Float32Array(c), 3))
    this.uL = { uForza: { value: 3 }, uAlt: { value: 720 } }
    this.luci = new THREE.Points(gl, new THREE.ShaderMaterial({
      uniforms: { ...this.uL, uTempo: U.uTempo }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: /* glsl */`attribute vec3 color; uniform float uAlt, uTempo; varying vec3 vC; void main(){ vec4 v = viewMatrix * modelMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * v; gl_Position.z -= 0.0006 * gl_Position.w;
        float d = -v.z; gl_PointSize = clamp(uAlt * 3.4 / d, 2.0, uAlt * 0.045) ; vC = color * clamp(1.0 - d / 9000.0, 0.15, 1.0);
        if (position.z > 30.0) { float q = fract(uTempo * 1.6 + position.z / 900.0); vC *= 0.7 + 2.0 * step(0.94, q); } }`,
      fragmentShader: /* glsl */`uniform float uForza; varying vec3 vC; void main(){ float r = length(gl_PointCoord - 0.5) * 2.0; gl_FragColor = vec4(vC * uForza * (exp(-r * r * 14.0) * 1.5 + 0.10 * max(0.0, 1.0 - r)), 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
    })); this.luci.renderOrder = 11; this.luci.frustumCulled = false; this.gruppo.add(this.luci)
  }
  posa(x, z) { this.x = x; this.z = z }
  aggiorna(dt, scorri, alt) { if (this.gruppo.visible) this.gruppo.position.set(this.x - scorri.x, -alt + 0.35, this.z - scorri.y) }
  distruggi() { this.gruppo.traverse(o => { if (o.geometry) { o.geometry.dispose(); if (o.material.uniforms.uMappa) o.material.uniforms.uMappa.value.dispose(); o.material.dispose() } }) }
}

const mat3 = (U) => new THREE.ShaderMaterial({
  uniforms: { ...U }, vertexColors: true, side: THREE.DoubleSide,
  vertexShader: 'varying vec3 vC, vP, vN; void main(){ vC = color; vec4 p = modelMatrix * vec4(position, 1.0); vP = p.xyz; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * p; }',
  fragmentShader: GLSL_CIELO + /* glsl */`varying vec3 vC, vP, vN; void main(){ vec3 V = vP - cameraPosition; float d = length(V); V /= d; vec3 N = normalize(vN); if (dot(N, V) > 0.0) N = -N;
    float l = dot(N, uSole), tr = max(-l, 0.0) * 0.28; vec3 c = vC * (uColSole * (max(l, 0.0) + tr) * 0.3183 + uAmb * (0.62 + 0.38 * N.y) + uLampo * 0.3);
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
  constructor(U) {
    this.gruppo = new THREE.Group(); this.mat = mat3(U); this.t = -1; this.tp = -1; this.v = new THREE.Vector3()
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
  paracadute(p) { this.tp = 0; this.para.visible = true; this.para.position.set(p.x - 4, p.y - 2, p.z + 2); this.v.set(-3, -3, 6) }
  aggiorna(dt, S, L) {
    if (this.t >= 0) { // arriva piano, poi sfila di lato a distanza ravvicinata
      this.t += dt; const q = this.t / 9, z = q < 1 ? -900 + 860 * (1 - Math.pow(1 - q, 1.7)) : -40 + (this.t - 9) * 150; this.lato += (-Math.sign(L.roll || 1) * Math.min(1, Math.abs(L.roll) * 3) - this.lato) * Math.min(1, dt)
      const sc = (this.lato || 0.2) * (26 + 22 * Math.min(1, q)); this.pallone.position.set(8 + sc, 2 + Math.sin(this.t * 0.5), z); this.pallone.rotation.set(Math.sin(this.t) * 0.02, this.t * 0.06, Math.sin(this.t * 0.7) * 0.02)
      if (z > 260) { this.t = -1; this.pallone.visible = false }
    }
    if (this.tp >= 0) { this.tp += dt; const a = Math.min(1, this.tp / 1.1), s = 0.06 + 0.94 * a * a * (3 - 2 * a); this.para.scale.set(s, 0.5 + 0.5 * s, s); this.v.z += (34 - this.v.z) * Math.min(1, dt * 0.6); this.v.y += (-6 - this.v.y) * dt; this.para.position.addScaledVector(this.v, dt); this.para.rotation.z = Math.sin(this.tp * 1.6) * 0.16; if (this.tp > 9) { this.tp = -1; this.para.visible = false } }
  }
  distruggi() { this.pallone.geometry.dispose(); this.para.geometry.dispose(); this.mat.dispose() }
}
