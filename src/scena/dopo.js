// Dopo la lente: raggi di sole fra le nuvole, tremolio d'aria calda dietro ai motori, gocce sull'obiettivo.
// Legge colore e profondità già disegnati da Lente, non ridisegna la scena.
import * as THREE from 'three'

const VS = 'varying vec2 vU; void main(){ vU = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }'
export class Dopo {
  constructor(R) {
    this.R = R; this.rt = null; this.copia = null; this.w = this.h = 0
    const g = this.geo = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3))
    this.scena = new THREE.Scene(); this.cam = new THREE.Camera(); this.quadro = new THREE.Mesh(g); this.quadro.frustumCulled = false; this.scena.add(this.quadro)
    const base = { depthTest: false, depthWrite: false, vertexShader: VS, toneMapped: false }
    this.marcia = new THREE.ShaderMaterial({ ...base, defines: { PASSI: 14 }, uniforms: { uT: { value: null }, uZ: { value: null }, uS: { value: new THREE.Vector2() }, uEsp: { value: 1 }, uSeme: { value: 0 } },
      fragmentShader: /* glsl */`varying vec2 vU; uniform sampler2D uT, uZ; uniform vec2 uS; uniform float uEsp, uSeme;
        void main(){ vec2 d = (uS - vU) * 0.9 / float(PASSI); float j = fract(52.9829189 * fract(dot(gl_FragCoord.xy + uSeme * 5.588, vec2(0.06711056, 0.00583715)))), s = 0.0, p = 1.0; vec2 u = vU + d * j;
          for (int i = 0; i < PASSI; i++) { vec2 q = clamp(u, 0.001, 0.999); float c = step(0.99995, texture2D(uZ, q).r); vec3 t = texture2D(uT, q).rgb * uEsp; s += p * c * smoothstep(0.75, 2.6, dot(t, vec3(0.3, 0.55, 0.15))); p *= 0.94; u += d; }
          gl_FragColor = vec4(vec3(s / float(PASSI) * 1.5), 1.0); }` })
    this.somma = new THREE.ShaderMaterial({ ...base, transparent: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcColorFactor, uniforms: { uT: { value: null }, uP: { value: new THREE.Vector2() }, uC: { value: new THREE.Color() } },
      fragmentShader: /* glsl */`varying vec2 vU; uniform sampler2D uT; uniform vec2 uP; uniform vec3 uC; void main(){ float a = texture2D(uT, vU).r * 0.4 + 0.15 * (texture2D(uT, vU + uP).r + texture2D(uT, vU - uP).r + texture2D(uT, vU + uP * vec2(1.0, -1.0)).r + texture2D(uT, vU + uP * vec2(-1.0, 1.0)).r); gl_FragColor = vec4(uC * a, 1.0); }` })
    this.vetro = new THREE.ShaderMaterial({ ...base, uniforms: { uT: { value: null }, uZ: { value: null }, uM: { value: [new THREE.Vector4(), new THREE.Vector4()] }, uMz: { value: new THREE.Vector4() }, uCalore: { value: 0 }, uGocce: { value: 0 }, uTempo: { value: 0 }, uAsp: { value: 1.78 }, uPiani: { value: new THREE.Vector2() } },
      fragmentShader: /* glsl */`varying vec2 vU; uniform sampler2D uT, uZ; uniform vec4 uM[2], uMz; uniform float uCalore, uGocce, uTempo, uAsp; uniform vec2 uPiani;
        float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        vec3 goccia(vec2 u, float n, float soglia){ // xy = spostamento, z = copertura
          vec2 g = u * n, c = floor(g); float per = 5.0 + 7.0 * h(c + 3.0), t = uTempo / per + h(c + 9.0), k = floor(t), e = fract(t); float s = h(c + k * 17.0); if (s > soglia) return vec3(0.0);
          float r = (0.05 + 0.08 * h(c + k + 1.0)) * smoothstep(0.0, 0.04, e) * smoothstep(1.0, 0.75, e); vec2 q = (fract(g) - vec2(0.5) - (vec2(h(c + k + 5.0), h(c + k + 7.0)) - 0.5) * 0.3) / max(r, 0.001); q.y *= 0.85; float d = length(q);
          return vec3(-q * (0.05 + 0.07 * d * d), smoothstep(1.0, 0.70, d)); }          // lente: il mondo dentro la goccia è capovolto
        void main(){ vec2 sp = vec2(0.0); float a = 0.0, luce = 1.0;
          if (uCalore > 0.01) { float z = texture2D(uZ, vU).r; z = uPiani.x * uPiani.y / (uPiani.y - z * (uPiani.y - uPiani.x));
            for (int i = 0; i < 2; i++) { vec2 A = uM[i].xy, B = uM[i].zw, k = vec2(uAsp, 1.0), ab = (B - A) * k, p = (vU - A) * k; float q = clamp(dot(p, ab) / max(dot(ab, ab), 1e-6), 0.0, 1.0), r = uMz[i] * (0.55 + 1.3 * q), m = smoothstep(r, r * 0.2, length(p - ab * q)) * (1.0 - q * q) * smoothstep(uMz[i + 2] + 14.0, uMz[i + 2] + 30.0, z) * uCalore;
              float n = vU.x * uAsp / uMz[i], w = vU.y / uMz[i]; sp += m * uMz[i] * 0.045 * vec2(sin(w * 5.1 + n * 2.3 - uTempo * 31.0) + 0.6 * sin(w * 11.7 - uTempo * 47.0), sin(n * 4.3 - uTempo * 37.0) + 0.6 * sin(n * 9.1 + w * 6.0 - uTempo * 53.0)); a = max(a, smoothstep(0.0, 0.05, m)); } }
          if (uGocce > 0.01) { vec2 u = vU * vec2(uAsp, 1.0); vec3 g = goccia(u, 11.0, 0.035 * uGocce), g2 = goccia(u + 0.37, 23.0, 0.045 * uGocce); if (g2.z > g.z) g = g2; sp = mix(sp, g.xy, g.z); 
            luce = mix(1.0, 1.22 + 2.2 * max(g.y, 0.0), g.z); a = max(a, g.z); }
          if (a < 0.004) discard; gl_FragColor = vec4(texture2D(uT, clamp(vU + sp, 0.002, 0.998)).rgb * luce, 1.0); }` })
    this.v = new THREE.Vector3()
  }
  misura(W, H, livello) {
    this.w = W; this.h = H; this.marcia.defines.PASSI = livello === 'alto' ? 26 : 14; this.marcia.needsUpdate = true
    const w = Math.max(32, W >> 2), h = Math.max(18, H >> 2); if (this.rt) this.rt.setSize(w, h); else this.rt = new THREE.WebGLRenderTarget(w, h, { depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter })
    this.somma.uniforms.uP.value.set(1.2 / w, 1.2 / h); if (this.copia) this.copia.dispose(); this.copia = new THREE.FramebufferTexture(W, H); this.copia.format = THREE.RGBFormat; this.copia.internalFormat = 'RGB8';      // la tela è opaca: senza alfa la copia è valida ovunque
    this.copia.minFilter = this.copia.magFilter = THREE.LinearFilter
  }
  passa(m, dove) { this.quadro.material = m; this.R.setRenderTarget(dove); this.R.render(this.scena, this.cam) }
  // motori: [ugelloSx, ugelloDx] nel mondo; dietro: verso del getto
  disegna(A, cam, U, { raggi, tinta, calore, motori, getto, gocce }) {
    if (!this.rt || !A || !A.depthTexture) return
    const R = this.R, ac = R.autoClear; R.autoClear = false
    if (raggi > 0.01) {
      const v = this.v.copy(U.uSole.value).multiplyScalar(1e4).add(cam.position).project(cam), x = v.x * 0.5 + 0.5, y = v.y * 0.5 + 0.5, fuori = Math.max(0, Math.abs(x - 0.5) - 0.5, Math.abs(y - 0.5) - 0.5), k = raggi * Math.max(0, 1 - fuori * 2.2)
      if (v.z < 1 && k > 0.01) { const m = this.marcia.uniforms; m.uT.value = A.texture; m.uZ.value = A.depthTexture; m.uS.value.set(x, y); m.uEsp.value = R.toneMappingExposure; m.uSeme.value = Math.floor(U.uTempo.value * 60) % 64; this.passa(this.marcia, this.rt); this.somma.uniforms.uT.value = this.rt.texture; this.somma.uniforms.uC.value.copy(tinta).multiplyScalar(k); this.passa(this.somma, null) }
    }
    if (calore > 0.01 || gocce > 0.01) {
      const u = this.vetro.uniforms; u.uCalore.value = calore; u.uGocce.value = gocce; u.uTempo.value = U.uTempo.value % 1000; u.uAsp.value = this.w / this.h; u.uPiani.value.set(cam.near, cam.far); u.uZ.value = A.depthTexture; u.uT.value = this.copia
      if (calore > 0.01) for (let i = 0; i < 2; i++) { const v = this.v.copy(motori[i]), z = -v.applyMatrix4(cam.matrixWorldInverse).z; v.copy(motori[i]).project(cam); u.uM.value[i].x = v.x * 0.5 + 0.5; u.uM.value[i].y = v.y * 0.5 + 0.5; v.copy(motori[i]).addScaledVector(getto, 13).project(cam); u.uM.value[i].z = v.x * 0.5 + 0.5; u.uM.value[i].w = v.y * 0.5 + 0.5
        u.uMz.value.setComponent(i, z > 2 ? 1.1 * cam.projectionMatrix.elements[5] * 0.5 / z : 1e-5); u.uMz.value.setComponent(i + 2, z) }
      R.setRenderTarget(null); R.copyFramebufferToTexture(this.copia); this.passa(this.vetro, null)
    }
    R.autoClear = ac
  }
  distruggi() { if (this.rt) this.rt.dispose(); if (this.copia) this.copia.dispose(); this.geo.dispose(); for (const m of [this.marcia, this.somma, this.vetro]) m.dispose(); this.rt = this.copia = null }
}
