// Nuvole a cartelloni con luce a sei direzioni: l'atlante contiene già il volume illuminato
// da destra, sinistra, alto, basso, davanti e dietro; qui si sceglie secondo il sole.
import * as THREE from 'three'
import { GLSL_CIELO } from './cielo.js'

export const GLSL_SEI = /* glsl */`
uniform sampler2D uNubi;
// uv nella cella (0..1, v in giù), L nel sistema del cartellone. Ritorna luce (x) , luce del cielo (y), opacità (z)
vec3 seiLuci(vec2 uv, float cella, vec3 L){
  vec2 a = vec2((clamp(uv.x, 0.004, 0.996) + cella) * 0.25, clamp(uv.y, 0.004, 0.996) / 3.0);
  vec3 p = texture2D(uNubi, a).rgb, n = texture2D(uNubi, a + vec2(0.0, 0.3333333)).rgb; p *= p; n *= n;
  float al = texture2D(uNubi, a + vec2(0.0, 0.6666667)).r;
  vec3 w = L * L;
  float luce = w.x * (L.x > 0.0 ? p.x : p.y) + w.y * (L.y > 0.0 ? p.z : n.x) + w.z * (L.z > 0.0 ? n.y : n.z);
  return vec3(luce, p.z * 0.55 + (p.x + p.y + n.y) * 0.12 + n.x * 0.08, al);
}`

const NMAX = 150, LX = 12000, ZD = 20000, ZI = 4500
let seme = 1
const caso = () => { seme = (seme * 16807) % 2147483647; return seme / 2147483647 }

export class Nuvole {
  constructor(U, tex) {
    const g = new THREE.InstancedBufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -0.42, 0, 1, -0.42, 0, 1, 1.58, 0, -1, 1.58, 0]), 3))
    g.setIndex([0, 1, 2, 0, 2, 3])
    this.aPos = new THREE.InstancedBufferAttribute(new Float32Array(NMAX * 4), 4).setUsage(THREE.DynamicDrawUsage)
    this.aDat = new THREE.InstancedBufferAttribute(new Float32Array(NMAX * 4), 4).setUsage(THREE.DynamicDrawUsage)
    g.setAttribute('aPos', this.aPos); g.setAttribute('aDat', this.aDat); g.instanceCount = 0
    this.u = { uTinta: { value: 1 } }
    this.mat = new THREE.ShaderMaterial({
      uniforms: { ...U, ...this.u, uNubi: tex.nubi, uRumori: tex.rumori }, transparent: true, depthWrite: false,
      vertexShader: /* glsl */`
        attribute vec4 aPos, aDat; uniform vec3 uSole; varying vec2 vUv; varying vec3 vL, vP; varying vec4 vDat;
        void main(){
          vec3 C = cameraPosition - aPos.xyz; float dist = length(C); C /= max(dist, 1.0);
          C.y *= 0.55; C = normalize(C);
          vec3 R = normalize(cross(vec3(0.0, 1.0, 0.0), C)), S = cross(C, R);
          vP = aPos.xyz + R * position.x * aPos.w + S * position.y * aPos.w * aDat.w;
          vL = vec3(dot(uSole, R) * aDat.y, dot(uSole, S), dot(uSole, C)); vL = normalize(vL);
          vUv = vec2(position.x * 0.5 * aDat.y + 0.5, (1.58 - position.y) * 0.5); vDat = vec4(aDat.x, aDat.z, aPos.w, aPos.x * 0.001);
          vDat.y *= smoothstep(2.3, 4.0, dist / aPos.w);
          gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0);
          if (vDat.y < 0.004) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
        }`,
      fragmentShader: GLSL_CIELO + GLSL_SEI + /* glsl */`
        uniform sampler2D uRumori; uniform float uTinta; varying vec2 vUv; varying vec3 vL, vP; varying vec4 vDat;
        void main(){
          vec3 k = seiLuci(vUv, vDat.x, vL);
          float bordo = texture2D(uRumori, vUv * 2.3 + vDat.w).b;
          float a = smoothstep(0.0, 1.0, k.z + (bordo - 0.5) * 0.9 * k.z * (1.0 - k.z) * 2.0) * vDat.y;
          if (a < 0.004) discard;
          vec3 V = vP - cameraPosition; float dist = length(V); V /= dist;
          float cs = max(dot(V, uSole), 0.0);
          float grana = texture2D(uRumori, vUv * vec2(1.1, 0.7) + vDat.w * 0.37 + k.x * 0.06).b;
          float luce = pow(k.x, 1.35) * (0.66 + 0.62 * grana) * (0.95 + 1.7 * pow(cs, 7.0) * (1.0 - k.z * 0.5) + 3.2 * pow(cs, 5.0) * smoothstep(0.85, 0.25, k.z));
          vec3 col = uColSole * 0.262 * luce * uTinta + uAmb * (0.16 + 0.95 * k.y) * (0.8 + 0.4 * grana) * mix(0.6, 1.0, uTinta) + uLampo * (0.15 + k.y * 1.4);
          gl_FragColor = vec4(conAria(col, V, dist), a);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    })
    this.mesh = new THREE.Mesh(g, this.mat); this.mesh.frustumCulled = false; this.mesh.renderOrder = 8
    this.n = 0; this.dati = []; for (let i = 0; i < NMAX; i++) this.dati.push({ x: 0, y: 0, z: 0, s: 0, c: 0, f: 1, a: 1, h: 1, d: 0 })
    this.ord = new Uint16Array(NMAX)
    this.base = 1300; this.attraversa = 0
  }
  // quanti gruppi e quanti cartelloni per gruppo dipende dal livello
  semina(tr, livello) {
    seme = 77 + tr.rotta * 13
    const gruppi = Math.round((livello === 'basso' ? 17 : livello === 'medio' ? 32 : 26) * tr.nubi.n), per = livello === 'basso' ? 1 : 4
    this.n = 0; this.u.uTinta.value = tr.nubi.tinta
    for (let g = 0; g < gruppi; g++) {
      if (livello === 'alto') break                            // in alto le nuvole grandi sono volumetriche
      const R = (700 + caso() * 1300) * (tr.nubi.misura || 1), tipo = caso() < 0.45 ? 0 : caso() < 0.5 ? 1 : 2
      let x = (caso() * 2 - 1) * LX; const z = ZI - caso() * (ZD + ZI), y = (caso() - 0.5) * 260
      if (Math.abs(x) < R + 500) x = Math.sign(x || 1) * (R + 500 + caso() * 900)
      for (let k = 0; k < per && this.n < NMAX; k++) {
        const d = this.dati[this.n++], q = k === 0 ? 1 : 0.38 + caso() * 0.34
        d.x = x + (k ? (caso() * 2 - 1) * R * 1.1 : 0); d.z = z + (k ? (caso() * 2 - 1) * R * 0.9 : 0); d.y = y + (k ? caso() * 60 : 0)
        d.s = R * q; d.c = k ? (caso() * 3) | 0 : tipo; d.f = caso() < 0.5 ? -1 : 1; d.a = 1; d.h = 0.8 + caso() * 0.45
      }
    }
    // brandelli vicini: danno la velocità
    const b = !tr.notte ? 0 : livello === 'basso' ? 4 : 12
    for (let k = 0; k < b && this.n < NMAX; k++) {
      const d = this.dati[this.n++]; d.x = (caso() < 0.5 ? -1 : 1) * (90 + caso() * 420); d.y = (caso() - 0.5) * 240; d.z = 400 - caso() * 2600
      d.s = 50 + caso() * 110; d.c = 3; d.f = caso() < 0.5 ? -1 : 1; d.a = 0.34 + caso() * 0.25; d.h = 0.6; d.vicino = 1
    }
    for (let i = 0; i < this.n; i++) { this.ord[i] = i; if (this.dati[i].s > 200) this.dati[i].vicino = 0 }
    this.mesh.geometry.instanceCount = this.n
  }
  aggiorna(passo, lato, quota, cam) {
    const D = this.dati, O = this.ord, P = this.aPos.array, Q = this.aDat.array
    for (let i = 0; i < this.n; i++) {
      const d = D[i]; d.z += passo; d.x -= lato
      if (d.vicino) { if (d.z > 400) { d.z -= 3000; d.y = (caso() - 0.5) * 240 } } else if (d.z > ZI) d.z -= ZD + ZI
      const y = d.vicino ? d.y : d.y + this.base - quota
      const ex = d.x - cam.x, ey = y - cam.y, ez = d.z - cam.z; d.d = ex * ex + ey * ey + ez * ez; d.yy = y
    }
    for (let i = 1; i < this.n; i++) { const v = O[i], k = D[v].d; let j = i - 1; while (j >= 0 && D[O[j]].d < k) { O[j + 1] = O[j]; j-- } O[j + 1] = v }
    for (let i = 0; i < this.n; i++) {
      const d = D[O[i]], k = i * 4, lim = d.vicino ? Math.min(1, (2600 + d.z) / 700, (400 - d.z) / 150) : Math.min(1, (ZD + d.z) / 3500, (ZI - d.z) / 900)
      P[k] = d.x; P[k + 1] = d.yy; P[k + 2] = d.z; P[k + 3] = d.s
      Q[k] = d.c; Q[k + 1] = d.f; Q[k + 2] = d.a * Math.max(0, lim); Q[k + 3] = d.h
    }
    this.aPos.needsUpdate = true; this.aDat.needsUpdate = true
  }
  distruggi() { this.mesh.geometry.dispose(); this.mat.dispose() }
}
