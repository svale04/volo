// Cielo fisico: diffusione di Rayleigh e Mie con ozono, calcolata una volta per tratta dalla CPU
// in una piccola tabella (direzione -> colore). A ogni fotogramma costa una sola lettura di texture.
import * as THREE from 'three'

const LA = 96, AL = 64                     // azimut x altezza
const RT = 6360e3, RA = 6440e3
const BR = [5.802e-6, 13.558e-6, 33.1e-6], BO = [0.65e-6, 1.881e-6, 0.085e-6]
const TN = 40, TM = 64                     // tabella della trasmittanza

function trasmittanze(torbido) {
  const t = new Float32Array(TN * TM * 3)
  for (let i = 0; i < TN; i++) for (let j = 0; j < TM; j++) {
    const h = 50 + 79000 * Math.pow(i / (TN - 1), 2), mu = -0.18 + 1.18 * j / (TM - 1)
    const r = RT + h, disc = r * r * (mu * mu - 1) + RA * RA
    const L = -r * mu + Math.sqrt(Math.max(0, disc)), n = 40
    const k = (i * TM + j) * 3
    // raggio che tocca la Terra: niente sole
    if (mu < 0 && r * r * (mu * mu - 1) + RT * RT > 0) { t[k] = t[k + 1] = t[k + 2] = 0; continue }
    let dr = 0, dm = 0, doz = 0
    for (let s = 0; s < n; s++) {
      const a = L * (s + 0.5) / n, hh = Math.sqrt(r * r + a * a + 2 * r * a * mu) - RT
      dr += Math.exp(-hh / 8000); dm += Math.exp(-hh / 1200); doz += Math.max(0, 1 - Math.abs(hh - 25000) / 15000)
    }
    const d = L / n
    for (let c = 0; c < 3; c++) t[k + c] = Math.exp(-(dr * BR[c] + dm * 4.44e-6 * torbido + doz * BO[c]) * d)
  }
  return t
}
function leggiT(t, h, mu, c) {
  const x = Math.sqrt(Math.min(1, Math.max(0, (h - 50) / 79000))) * (TN - 1), y = Math.min(1, Math.max(0, (mu + 0.18) / 1.18)) * (TM - 1)
  const i = Math.min(TN - 2, x | 0), j = Math.min(TM - 2, y | 0), fx = x - i, fy = y - j, k = (i * TM + j) * 3 + c
  return (t[k] * (1 - fy) + t[k + 3] * fy) * (1 - fx) + (t[k + TM * 3] * (1 - fy) + t[k + TM * 3 + 3] * fy) * fx
}

const PURI = [[0.78, 1.02, 1.38], [0.56, 1.05, 1.80], [0.33, 1.02, 2.75]]
const ROSATI = [[1.13, 0.985, 0.90], [0.80, 1.02, 1.38], [0.42, 1.02, 2.40]]
export function calcolaCielo(tr) {
  const [el, az] = [tr.sole[0] * Math.PI / 180, tr.sole[1] * Math.PI / 180]
  const sole = new THREE.Vector3(Math.sin(az) * Math.cos(el), Math.sin(el), -Math.cos(az) * Math.cos(el))
  const T = trasmittanze(tr.torbido), BM = 4e-6 * tr.torbido, g = 0.78
  const dati = new Float32Array(LA * AL * 3), h0 = 1500, sy = Math.sin(el), cy = Math.cos(el)
  const notte = tr.notte || 0
  for (let j = 0; j < AL; j++) {
    const e = Math.pow(j / (AL - 1), 2) * Math.PI / 2, dy = Math.sin(Math.max(e, 0.0005)), dh = Math.cos(e)
    const r0 = RT + h0, L = -r0 * dy + Math.sqrt(r0 * r0 * (dy * dy - 1) + RA * RA)
    for (let i = 0; i < LA; i++) {
      const cosSole = dy * sy + dh * cy * Math.cos(i / (LA - 1) * Math.PI)
      const pr = 0.0597 * (1 + cosSole * cosSole), g2 = g * g
      const pm = 0.1194 * (1 - g2) * (1 + cosSole * cosSole) / ((2 + g2) * Math.pow(1 + g2 - 2 * g * cosSole, 1.5))
      const k = (j * LA + i) * 3, n = 26
      let or = 0, om = 0, oz = 0, prec = 0
      for (let s = 0; s < n; s++) {
        const q = (s + 1) / n, a1 = L * q * q, d = a1 - prec, a = prec + d * 0.5; prec = a1
        const r = Math.sqrt(r0 * r0 + a * a + 2 * r0 * a * dy), h = r - RT
        const er = Math.exp(-h / 8000) * d, em = Math.exp(-h / 1200) * d
        or += er; om += em; oz += Math.max(0, 1 - Math.abs(h - 25000) / 15000) * d
        const mu = (r0 * sy + a * cosSole) / r
        for (let c = 0; c < 3; c++) {
          const tv = Math.exp(-(or * BR[c] + om * BM * 1.11 + oz * BO[c])), ts = leggiT(T, h, mu, c)
          // il secondo termine approssima la luce diffusa più volte
          dati[k + c] += tr.forza * tv * (ts * (er * BR[c] * pr + em * BM * pm) + (0.030 * (0.35 * leggiT(T, 3000, Math.max(0.03, sy + 0.02), c) + 0.65 * leggiT(T, 22000, Math.max(0.06, sy + 0.07), c))) * (er * BR[c] + em * BM) * (0.35 + 0.65 * Math.min(1, sy * 3 + 0.25)))
        }
      }
      if (tr.tinte) {
        const [A, B, Z] = tr.tinte, al = Math.min(1, e / 0.55), az = 0.5 + 0.5 * Math.cos(i / (LA - 1) * Math.PI), az2 = az * az
        for (let c = 0; c < 3; c++) { const o = B[c] + (A[c] - B[c]) * az2; dati[k + c] *= o + (Z[c] - o) * Math.sqrt(al) }
      }
      if (tr.pulito || tr.opposto) { // giorno terso: stessa luminanza, tinta da celeste chiaro all'orizzonte ad azzurro pieno in alto
        const L0 = dati[k] * 0.2126 + dati[k + 1] * 0.7152 + dati[k + 2] * 0.0722, a = Math.min(1, e / 0.26), b = Math.min(1, Math.max(0, (e - 0.26) / 0.9)), s = 0.5 - 0.5 * Math.cos(i / (LA - 1) * Math.PI), q = tr.pulito || tr.opposto * Math.min(1, s * 1.6), U = tr.pulito ? PURI : ROSATI      // sole basso: solo dal lato opposto
        for (let c = 0; c < 3; c++) { const t = b > 0 ? U[1][c] + (U[2][c] - U[1][c]) * b : U[0][c] + (U[1][c] - U[0][c]) * a * (2 - a); dati[k + c] += (L0 * (1.16 - 0.16 * a) * t - dati[k + c]) * q }
      }
      if (notte) { // luce arancio delle città sotto le nuvole
        const b = Math.exp(-e * 5) * 0.010 + 0.0035
        dati[k] = dati[k] * 0.55 + b * 0.80; dati[k + 1] = dati[k + 1] * 0.6 + b * 0.84; dati[k + 2] = dati[k + 2] * 0.7 + b * 1.16
      }
    }
  }
  const mezzi = new Uint16Array(LA * AL * 4)
  for (let p = 0; p < LA * AL; p++) {
    for (let c = 0; c < 3; c++) mezzi[p * 4 + c] = THREE.DataUtils.toHalfFloat(dati[p * 3 + c])
    mezzi[p * 4 + 3] = 15360
  }
  const lut = new THREE.DataTexture(mezzi, LA, AL, THREE.RGBAFormat, THREE.HalfFloatType)
  lut.minFilter = lut.magFilter = THREE.LinearFilter; lut.needsUpdate = true
  const coloreSole = new THREE.Color(leggiT(T, 2000, sy, 0), leggiT(T, 2000, sy, 1), leggiT(T, 2000, sy, 2)).multiplyScalar(tr.forza)
  // luce media dall'alto (irradianza / pi greco)
  const amb = new THREE.Color(0, 0, 0); let peso = 0
  for (let j = 0; j < AL - 1; j++) for (let i = 0; i < LA; i++) {
    const e = Math.pow((j + 0.5) / (AL - 1), 2) * Math.PI / 2, w = Math.sin(e) * Math.cos(e) * (j + 0.5), k = (j * LA + i) * 3
    amb.r += dati[k] * w; amb.g += dati[k + 1] * w; amb.b += dati[k + 2] * w; peso += w
  }
  amb.multiplyScalar(1 / peso)
  return { lut, sole, coloreSole, ambiente: amb }
}

// Pezzi GLSL condivisi da tutti i materiali della scena
export const GLSL_CIELO = /* glsl */`
uniform sampler2D uLut; uniform vec3 uSole; uniform vec2 uSoleH; uniform vec3 uColSole; uniform vec3 uAmb; uniform vec3 uNeb; uniform vec3 uLampo;
vec3 cieloDir(vec3 d){
  float el = asin(clamp(d.y, 0.0, 1.0));
  float c = clamp(dot(normalize(d.xz + vec2(1e-5)), uSoleH), -1.0, 1.0);
  vec2 uv = vec2(acos(c) * 0.3183099, sqrt(el * 0.6366198));
  return texture2D(uLut, uv * vec2(${((LA - 1) / LA).toFixed(6)}, ${((AL - 1) / AL).toFixed(6)}) + vec2(${(0.5 / LA).toFixed(6)}, ${(0.5 / AL).toFixed(6)})).rgb;
}
vec3 conAria(vec3 col, vec3 dir, float dist){
  vec3 t = exp(-uNeb * dist);
  return col * t + (cieloDir(vec3(dir.x, max(dir.y, 0.012), dir.z)) + uLampo * 0.16) * (1.0 - t);
}`

export function creaCielo(U, tex) {
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3))
  const mat = new THREE.ShaderMaterial({
    uniforms: { ...U, uCirri: { value: 0.5 }, uRumori: tex.rumori, uStelle: { value: 0 }, uScorri: U.uScorri },
    vertexShader: /* glsl */`varying vec3 vDir;
      void main(){ vec4 v = inverse(projectionMatrix) * vec4(position.xy, 1.0, 1.0);
        vDir = transpose(mat3(viewMatrix)) * (v.xyz / v.w); gl_Position = vec4(position.xy, 1.0, 1.0); }`,
    fragmentShader: GLSL_CIELO + /* glsl */`
      varying vec3 vDir; uniform sampler2D uRumori; uniform float uCirri, uStelle; uniform vec2 uScorri;
      void main(){
        vec3 d = normalize(vDir);
        vec3 col = cieloDir(d);
        float cs = dot(d, uSole);
        float y = max(d.y, 0.0);
        // cirri: un velo altissimo di ghiaccio
        vec2 p = d.xz / (y + 0.10);
        float ci = texture2D(uRumori, p * 0.11 + uScorri * 0.0000012).r * 0.75 + texture2D(uRumori, p.yx * 0.23 + 0.37).r * 0.35;
        ci = smoothstep(0.34, 0.95, ci) * uCirri * smoothstep(0.02, 0.22, y);
        float avanti = 0.10 + 0.55 * pow(max(cs, 0.0), 6.0);
        col = mix(col, col * 0.55 + uColSole * avanti * 0.5 + uAmb * 0.55, ci * 0.62);
        // disco solare e alone
        col += uColSole * (smoothstep(0.99982, 0.99999, cs) * 22.0 + pow(max(cs, 0.0), 1800.0) * 1.3 + pow(max(cs, 0.0), 160.0) * 0.05);
        col += uLampo * (0.16 + (0.14 + 0.60 * ci) * smoothstep(0.0, 0.5, y));
        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        gl_FragColor.rgb += (fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) - 0.5) / 255.0;
      }`,
    depthWrite: false, depthTest: true,
  })
  const m = new THREE.Mesh(g, mat); m.frustumCulled = false; m.renderOrder = 5
  return m
}
