// Particelle (fumo, fuoco, scintille, spruzzi, luci) in una sola chiamata di disegno; pioggia e fulmini.
import * as THREE from 'three'
import { GLSL_CIELO } from './cielo.js'
import { GLSL_SEI } from './nuvole.js'

export const FUMO = 0, FUOCO = 1, VAPORE = 2, SCINTILLA = 3, LUCE = 4
const LUCI = 12

export class Particelle {
  constructor(U, tex, max = 260) {
    this.max = max; this.n = 0; this.limite = max
    const f = k => new Float32Array(max * k)
    this.p = f(3); this.v = f(3); this.k = f(6) // k: eta, durata, lato0, lato1, tipo, alfa
    this.seme = f(1); this.prossima = LUCI
    for (let i = 0; i < max; i++) { this.k[i * 6] = 9; this.k[i * 6 + 1] = 1; this.seme[i] = Math.random() }
    const g = new THREE.InstancedBufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3)); g.setIndex([0, 1, 2, 0, 2, 3])
    this.aPos = new THREE.InstancedBufferAttribute(f(4), 4).setUsage(THREE.DynamicDrawUsage)
    this.aDat = new THREE.InstancedBufferAttribute(f(4), 4).setUsage(THREE.DynamicDrawUsage)
    this.aCol = new THREE.InstancedBufferAttribute(f(3), 3).setUsage(THREE.DynamicDrawUsage)
    g.setAttribute('aPos', this.aPos); g.setAttribute('aDat', this.aDat); g.setAttribute('aCol', this.aCol); g.instanceCount = 0
    this.mat = new THREE.ShaderMaterial({
      uniforms: { ...U, uNubi: tex.nubi, uRumori: tex.rumori, uSuolo: this.uSuolo = { value: -1e9 } }, transparent: true, depthWrite: false,
      blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneMinusSrcAlphaFactor,
      vertexShader: /* glsl */`
        attribute vec4 aPos, aDat; attribute vec3 aCol; uniform vec3 uSole; varying vec2 vUv; varying vec3 vL, vC; varying vec4 vD; varying float vVic, vSu; uniform float uSuolo;
        void main(){
          vec3 C = cameraPosition - aPos.xyz; float dist = length(C); C /= max(dist, 0.01);
          vec3 R = normalize(cross(vec3(0.0, 1.0, 0.0), C)), S = cross(C, R); float an = aDat.z * 6.2832 + aDat.x * (aDat.z - 0.5) * 1.6;
          if (aDat.y > 0.5) an = 0.0;
          float c = cos(an), s = sin(an); vec3 R2 = R * c + S * s, S2 = S * c - R * s;
          vec2 al = vec2(1.0);
          if (aDat.y > 0.5 && aDat.y < 1.5) { S2 = vec3(0.0, 0.0, 1.0); R2 = normalize(cross(S2, C)); al = vec2(1.0, 2.9); }   // lingua di fuoco stesa nel vento
          vec3 P = aPos.xyz + (R2 * position.x * al.x + S2 * position.y * al.y) * aPos.w; vSu = (P.y - uSuolo) / (0.3 + aPos.w * 0.55);
          vL = normalize(vec3(dot(uSole, R2), dot(uSole, S2), dot(uSole, C))); vUv = position.xy; vD = aDat; vC = aCol;
          vVic = aDat.y > 2.5 ? 1.0 : smoothstep(0.7, 2.2, dist / aPos.w);
          gl_Position = projectionMatrix * viewMatrix * vec4(P, 1.0);
          if (aDat.y > 3.5) gl_Position.z -= 0.25 * projectionMatrix[2][3] * 0.0 + 0.0004 * gl_Position.w;
          if (aPos.w < 0.001 || vVic < 0.01) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
        }`,
      fragmentShader: GLSL_CIELO + GLSL_SEI + /* glsl */`
        uniform sampler2D uRumori; uniform float uTempo; varying vec2 vUv; varying vec3 vL, vC; varying vec4 vD; varying float vVic, vSu;
        void main(){
          float r = length(vUv), eta = vD.x; vec3 col; float a;
          if (vD.y > 3.5) {                                   // luce con alone
            float g = exp(-r * r * 26.0) * 1.4 + 0.10 * pow(max(0.0, 1.0 - r), 3.0);
            col = vC * g * vD.w; a = 0.0;
          } else if (vD.y > 2.5) {                            // scintilla
            a = smoothstep(1.0, 0.0, r) * (1.0 - eta); col = mix(vec3(9.0, 2.2, 0.3), vec3(14.0, 9.0, 4.0), 1.0 - eta) * a * a * vD.w; a = 0.0;
          } else if (vD.y > 0.5 && vD.y < 1.5) {              // fuoco
            float y = vUv.y * 0.5 + 0.5;                       // 0 = attacco, 1 = punta che si sfrangia
            vec2 q = vec2(vUv.x * 0.085 + vD.z * 7.0, y * 0.16 - uTempo * 1.25 + vD.z * 3.0);
            float n = texture2D(uRumori, q * 0.55).g * 0.55 + texture2D(uRumori, q).b * 0.28 + texture2D(uRumori, q * vec2(2.6, 2.1)).b * 0.17, n2 = texture2D(uRumori, q * 0.35 + 0.4).g - 0.5;
            float x = abs(vUv.x + n2 * 1.5 * y), largo = (0.42 + 0.50 * smoothstep(0.0, 0.25, y)) * (1.0 - 0.70 * y);
            float f = smoothstep(largo, largo * 0.15, x) * smoothstep(0.0, 0.10, y) * smoothstep(1.0, 0.35, y);
            f = smoothstep(0.02, 0.85, f * 1.45 - (1.0 - n) * (0.30 + 0.85 * y)); f *= smoothstep(0.0, 0.15, eta) * (1.0 - eta * eta);
            col = (vec3(1.0, 0.16, 0.015) * f + vec3(1.0, 0.42, 0.06) * f * f * 1.8 + vec3(1.0, 0.85, 0.55) * pow(f, 4.0) * (1.6 - y)) * 3.4 * vD.w; a = f * 0.55;
          } else {
            vec3 k = seiLuci(vec2(vUv.x * 0.5 + 0.5, 0.46 - vUv.y * 0.42), floor(fract(vD.z * 13.7) * 4.0), vL);
            float n = texture2D(uRumori, vUv * 0.13 + vD.z * 5.0).b;
            float tenue = step(0.5, vC.b), n2 = texture2D(uRumori, vUv * 0.31 + vD.z * 3.0 - vec2(0.0, eta * 0.1)).b;      // il vapore chiaro è velo sfilacciato, il fumo scuro è corpo pieno
            a = mix(clamp(k.z * 1.25 - eta * eta * 0.5 - n * eta * 0.5, 0.0, 1.0), smoothstep(0.30, 1.05, (1.0 - r * 0.95) * 0.9 + (n * 0.55 + n2 * 0.45 - 0.5) * 1.5) * (0.45 + 0.55 * k.z), tenue) * smoothstep(0.0, 0.05, eta) * (1.0 - eta) * vD.w * vVic * smoothstep(0.0, 1.0, vSu);      // niente taglio netto contro il suolo
            col = vC * (uColSole * 0.3183 * (0.25 + 0.9 * k.x) + uAmb * (0.35 + 0.8 * k.y) + uLampo * 0.4);
                        col *= a;
          }
          if (a + col.r + col.g + col.b < 0.002) discard;
          // la somma premoltiplicata passa per la curva dei toni con il suo peso
          bool luce = vD.y > 0.5 && vD.y < 1.5 || vD.y > 2.5;      // chi emette si somma, chi copre si pesa
          vec3 base = luce ? col : col / max(a, 1e-4);
          gl_FragColor = vec4(base, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
          gl_FragColor = vec4(luce ? gl_FragColor.rgb : gl_FragColor.rgb * a, a);
        }`,
    })
    this.mesh = new THREE.Mesh(g, this.mat); this.mesh.frustumCulled = false; this.mesh.renderOrder = 12
  }
  // tipo, posizione, velocità, lato iniziale e finale, durata, opacità, colore (albedo)
  nasci(tipo, x, y, z, vx, vy, vz, s0, s1, durata, alfa, r = 1, g = 1, b = 1) {
    const i = this.prossima; this.prossima = i + 1 >= this.limite ? LUCI : i + 1
    const a = i * 3, k = i * 6
    this.p[a] = x; this.p[a + 1] = y; this.p[a + 2] = z; this.v[a] = vx; this.v[a + 1] = vy; this.v[a + 2] = vz
    this.k[k] = 0; this.k[k + 1] = durata; this.k[k + 2] = s0; this.k[k + 3] = s1; this.k[k + 4] = tipo; this.k[k + 5] = alfa
    const c = this.aCol.array; c[a] = r; c[a + 1] = g; c[a + 2] = b
  }
  // le prime caselle sono luci fisse: navigazione, faro rotante, strobo
  luce(i, x, y, z, lato, forza, r, g, b) {
    const a = i * 3, k = i * 6, c = this.aCol.array
    this.p[a] = x; this.p[a + 1] = y; this.p[a + 2] = z; this.v[a] = this.v[a + 1] = this.v[a + 2] = 0
    this.k[k] = 0; this.k[k + 1] = 1; this.k[k + 2] = this.k[k + 3] = forza > 0.01 ? lato : 0; this.k[k + 4] = LUCE; this.k[k + 5] = forza
    c[a] = r; c[a + 1] = g; c[a + 2] = b
  }
  aggiorna(dt, suolo) {
    this.uSuolo.value = suolo; const { p, v, k } = this, P = this.aPos.array, D = this.aDat.array
    for (let i = 0; i < this.max; i++) {
      const a = i * 3, b = i * 6, q = i * 4
      const eta = k[b] / k[b + 1]
      if (i >= this.limite || eta >= 1) { P[q + 3] = 0; continue }
      const tipo = k[b + 4]
      if (i >= LUCI) {
        k[b] += dt
        if (tipo === SCINTILLA) v[a + 1] -= 9.8 * dt
        else if (tipo === VAPORE) v[a + 1] -= 2 * dt
        else v[a + 1] += 1.2 * dt
        p[a] += v[a] * dt; p[a + 1] += v[a + 1] * dt; p[a + 2] += v[a + 2] * dt
        if (p[a + 1] < suolo + 0.3) { p[a + 1] = suolo + 0.3; v[a + 1] = Math.abs(v[a + 1]) * 0.2 }
      }
      P[q] = p[a]; P[q + 1] = p[a + 1]; P[q + 2] = p[a + 2]
      P[q + 3] = k[b + 2] + (k[b + 3] - k[b + 2]) * Math.sqrt(eta)
      D[q] = eta; D[q + 1] = tipo; D[q + 2] = this.seme[i]; D[q + 3] = k[b + 5]
    }
    this.aPos.needsUpdate = this.aDat.needsUpdate = this.aCol.needsUpdate = true
    this.mesh.geometry.instanceCount = this.limite
  }
  svuota() { for (let i = LUCI; i < this.max; i++) this.k[i * 6] = 1e6 }
  distruggi() { this.mesh.geometry.dispose(); this.mat.dispose() }
}

export class Tempesta {
  constructor(U) {
    const n = 420, a = new Float32Array(n * 2 * 4)
    for (let i = 0; i < n; i++) { const x = Math.random(), y = Math.random(), z = Math.random(); for (let k = 0; k < 2; k++) a.set([x, y, z, k], (i * 2 + k) * 4) }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 6), 3)); g.setAttribute('aP', new THREE.BufferAttribute(a, 4))
    this.uP = { uVel: { value: new THREE.Vector3(0, -9, 60) }, uForza: { value: 0 } }
    this.pioggia = new THREE.LineSegments(g, new THREE.ShaderMaterial({
      uniforms: { uTempo: U.uTempo, uAmb: U.uAmb, uLampo: U.uLampo, uColSole: U.uColSole, ...this.uP }, transparent: true, depthWrite: false,
      vertexShader: /* glsl */`attribute vec4 aP; uniform float uTempo; uniform vec3 uVel; varying float vA;
        void main(){ vec3 B = vec3(46.0, 30.0, 70.0); vec3 p = mod(aP.xyz * B + uVel * uTempo - cameraPosition, B) - B * 0.5 + cameraPosition;
          p += normalize(uVel) * aP.w * 2.3; vA = (1.0 - aP.w) * smoothstep(1.5, 6.0, distance(p, cameraPosition)); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0); }`,
      fragmentShader: /* glsl */`uniform vec3 uAmb, uLampo, uColSole; uniform float uForza; varying float vA;
        void main(){ gl_FragColor = vec4(uAmb * 1.5 + uColSole * 0.25 + uLampo * 0.6, vA * 0.34 * uForza);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    }))
    this.pioggia.material.defines = {}; this.pioggia.frustumCulled = false; this.pioggia.renderOrder = 13; this.pioggia.visible = false
    // saetta: un nastro spezzato che si rigenera a ogni colpo
    this.NS = 26; this.NR = 4
    const m = this.NS * 2 * (1 + this.NR), ind = []
    for (let r = 0; r <= this.NR; r++) for (let i = 0; i < this.NS - 1; i++) { const b = (r * this.NS + i) * 2; ind.push(b, b + 1, b + 2, b + 2, b + 1, b + 3) }
    const gs = new THREE.BufferGeometry(); gs.setAttribute('position', new THREE.BufferAttribute(new Float32Array(m * 3), 3).setUsage(THREE.DynamicDrawUsage)); gs.setIndex(ind)
    const la = new Float32Array(m * 2); for (let i = 0; i < m; i++) { la[i * 2] = i % 2 ? 1 : -1; la[i * 2 + 1] = i < this.NS * 2 ? 1 : 0.45 * (1 - ((i >> 1) % this.NS) / this.NS) } gs.setAttribute('aL', new THREE.BufferAttribute(la, 2))
    this.uS = { uA: { value: 0 } }
    this.saetta = new THREE.Mesh(gs, new THREE.ShaderMaterial({
      uniforms: this.uS, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
      vertexShader: 'attribute vec2 aL; varying vec2 vL; void main(){ vL = aL; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }',
      // filo bianco al centro, alone azzurro attorno
      fragmentShader: /* glsl */`uniform float uA; varying vec2 vL; void main(){ float d = abs(vL.x); gl_FragColor = vec4((vec3(1.0) * smoothstep(0.20, 0.06, d) * 1.5 + vec3(0.42, 0.58, 1.0) * pow(1.0 - d, 3.0) * 0.42) * uA * vL.y, 1.0); }`,
    }))
    this.saetta.frustumCulled = false; this.saetta.renderOrder = 7; this.saetta.visible = false
    this.forza = 0; this.t = 0; this.attesa = 5
  }
  colpo(cam, quota, mira) {
    // davanti alla camera, lontano, di lato rispetto all'aereo
    const P = this.saetta.geometry.attributes.position.array, an = Math.atan2(mira.x - cam.x, mira.z - cam.z) + (Math.random() < 0.5 ? -1 : 1) * (0.16 + Math.random() * 0.34)
    const D = 4200 + Math.random() * 3000, X = cam.x + Math.sin(an) * D, Z = cam.z + Math.cos(an) * D, px = Math.cos(an), pz = -Math.sin(an)
    let s = 0
    const ramo = (r, x, y, w, giu, lar) => {
      for (let i = 0; i < this.NS; i++) {
        const q = i / (this.NS - 1), l = lar * (1 - q * (r ? 0.65 : 0.4)), k = (r * this.NS + i) * 6
        const gy = giu / this.NS * (0.6 + Math.random() * 0.8), gx = (Math.random() - 0.5 + w) * giu / this.NS * 1.5; x += gx; y -= gy
        // larghezza di traverso al tratto: nessun pezzo si assottiglia fino a sparire
        const g = Math.hypot(gx, gy) || 1, lx = l * gy / g, ly = l * gx / g
        P[k] = X + px * (x - lx); P[k + 1] = y - ly; P[k + 2] = Z + pz * (x - lx); P[k + 3] = X + px * (x + lx); P[k + 4] = y + ly; P[k + 5] = Z + pz * (x + lx)
        if (!r && i === 5 + s * 4 && s < this.NR) { const a = x, b = y; s++; ramiX[s] = a; ramiY[s] = b }
      }
    }
    ramo(0, 0, 1500, 0, 1500 + Math.min(quota, 1600), 34)
    for (let r = 1; r <= this.NR; r++) ramo(r, ramiX[r], ramiY[r], (r % 2 ? 1 : -1) * 0.45, 900, 20)
    this.saetta.geometry.attributes.position.needsUpdate = true
    this.t = 0; this.attiva = true
  }
  aggiorna(dt, lampo) {
    if (!this.attiva) return
    this.t += dt; const t = this.t
    const f = t < 0.06 ? t / 0.06 : Math.max(0, 1 - (t - 0.06) * 1.9)      // un solo lampo: i lampi doppi disturbano chi è fotosensibile
    lampo.setRGB(f * 0.55, f * 0.66, f * 0.95, THREE.LinearSRGBColorSpace)
    this.saetta.visible = t < 0.42; this.uS.uA.value = Math.min(1, f * 1.3)
    if (t > 0.6) { this.attiva = false; lampo.setRGB(0, 0, 0) }
  }
  distruggi() { for (const m of [this.pioggia, this.saetta]) { m.geometry.dispose(); m.material.dispose() } }
}
const ramiX = [0, 0, 0, 0, 0, 0], ramiY = [0, 0, 0, 0, 0, 0]
