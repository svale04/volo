// Livello alto: nuvole volumetriche in raymarching a un terzo di risoluzione, con jitter a rumore
// e accumulo nel tempo riproiettato. Idee studiate in letteratura (Beer-powder, fase a due lobi, scattering a ottave).
import * as THREE from 'three'
import { GLSL_CIELO } from './cielo.js'

const VS = 'varying vec2 vU; void main(){ vU = position.xy; gl_Position = vec4(position.xy, 0.0, 1.0); }'
export class NubiVolume {
  constructor(U, R) {
    this.R = R; this.U = U; this.attivo = false; this.pronto = false; this.rt = null; this.k = 0; this.w = 640; this.h = 360; this.fot = 0
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3))
    this.u = { uRumore: { value: null }, uInv: { value: new THREE.Matrix4() }, uCam: { value: new THREE.Vector3() }, uScorriN: { value: new THREE.Vector3() }, uBase: { value: 1000 }, uSpes: { value: 1300 }, uCoperta: { value: 0.5 }, uFot: { value: 0 }, uStoria: { value: null }, uPrima: { value: new THREE.Matrix4() }, uPeso: { value: 0 }, uTinta: { value: 1 }, uTerraY: { value: -1500 } }
    this.mat = new THREE.ShaderMaterial({
      uniforms: { ...U, ...this.u }, depthTest: false, depthWrite: false, vertexShader: VS,
      fragmentShader: GLSL_CIELO + /* glsl */`
        precision highp sampler3D;
        uniform sampler3D uRumore; uniform sampler2D uStoria; uniform mat4 uInv, uPrima; uniform vec3 uCam, uScorriN; uniform float uBase, uSpes, uCoperta, uFot, uPeso, uTinta, uTerraY; varying vec2 vU;
        float copre(vec2 m){ float a = texture(uRumore, vec3(m / 21000.0, 0.13)).r, b = texture(uRumore, vec3(m.yx / 8300.0, 0.61)).r; return smoothstep(0.62 - uCoperta * 0.50, 1.00 - uCoperta * 0.42, a * 0.6 + b * 0.5); }
        float rim(float v, float a){ return clamp((v - a) / max(1.0 - a, 0.001), 0.0, 1.0); }
        // forma: la copertura decide anche quanto sale la torre; il rumore scava dai bordi, mai dal cuore
        float densita(vec3 p, float fine){
          float h = (p.y - uBase) / uSpes; if (h < 0.0 || h > 1.0) return 0.0; vec3 q = p + uScorriN; q.x += h * 260.0;
          float c = copre(q.xz); if (c < 0.01) return 0.0;
          float alto = 0.16 + 0.84 * c, y = h / alto; if (y > 1.0) return 0.0;
          float prof = smoothstep(0.0, 0.10, h) * (1.0 - y * y * y) * (0.55 + 0.45 * c);
          float f = texture(uRumore, q / 2900.0).r * 0.62 + texture(uRumore, q.zxy / 1130.0).r * 0.38, cp = clamp(c * 1.7, 0.0, 1.0) * prof;
          float d = rim(f, 1.0 - cp * 0.92) ; if (d <= 0.0) return 0.0;
          if (fine > 0.01) { float w = texture(uRumore, q / 610.0).g * 0.62 + texture(uRumore, q.yzx / 233.0).g * 0.38; d = rim(d, (1.0 - w) * 0.55 * fine * (1.0 - d)); }
          return min(d * 2.6, 1.0);
        }
        float hg(float c, float g){ float a = 1.0 + g * g - 2.0 * g * c; return (1.0 - g * g) / (a * sqrt(a)) * 0.0796; }
        void main(){
          vec4 v = uInv * vec4(vU, 1.0, 1.0); vec3 D = normalize(v.xyz / v.w - uCam);
          float yA = (uBase - uCam.y) / D.y, yB = (uBase + uSpes - uCam.y) / D.y; float t0 = max(min(yA, yB), 0.0), t1 = min(max(yA, yB), 26000.0);
          bool dentro = uCam.y > uBase && uCam.y < uBase + uSpes; if (dentro) t0 = 0.0;
          if (D.y < 0.0) t1 = min(t1, (uTerraY - uCam.y) / D.y);
          t0 = max(t0, 90.0); vec3 L = vec3(0.0); float T = 1.0, dist = 0.0, pesoD = 0.0;
          if (t1 > t0) {
            float jit = fract(52.9829189 * fract(dot(gl_FragCoord.xy + 5.588238 * mod(uFot, 64.0), vec2(0.06711056, 0.00583715))));
            float cs = dot(D, uSole), fase = mix(hg(cs, 0.72), hg(cs, -0.22), 0.55) * 1.0, faseM = mix(hg(cs, 0.35), 0.0796, 0.5);
            float passo = clamp((t1 - t0) / 90.0, 26.0, 110.0), t = t0 + passo * jit;
            vec3 cA = uAmb * 1.05 + uLampo * 1.1, cB = uAmb * 0.42 + uLampo * 0.5;
            for (int i = 0; i < 110; i++) {
              if (t > t1 || T < 0.02) break; vec3 p = uCam + D * t; float d = densita(p, smoothstep(15000.0, 5000.0, t));
              if (d > 0.004) {
                float od = 0.0, s = 65.0; vec3 q = p; for (int j = 0; j < 4; j++) { q += uSole * s; od += densita(q, j < 1 ? 1.0 : 0.0) * s; s *= 1.9; }
                float e = od * 0.030, beer = exp(-e), polv = 1.0 - exp(-d * 9.0 - 0.35);
                float sole = (beer * fase * 1.25 + exp(-e * 0.28) * faseM * 1.05 + exp(-e * 0.09) * 0.0796 * 0.26) * mix(polv, 1.0, 0.35) * 2.35;
                float h = clamp((p.y - uBase) / uSpes, 0.0, 1.0); vec3 S = uColSole * sole * uTinta + mix(cB, cA, sqrt(h)) * mix(0.95, 0.42, d);
                float k = exp(-d * 0.030 * passo); S = conAria(S, D, t); L += T * (1.0 - k) * S; dist += T * (1.0 - k) * t; pesoD += T * (1.0 - k); T *= k; t += passo;
              } else t += passo * 2.1;
              passo = max(passo, t * 0.0125);
            }
          }
          float a = (1.0 - T) * smoothstep(23000.0, 11000.0, pesoD > 0.0 ? dist / pesoD : 0.0); L *= a / max(1.0 - T, 1e-3);
          vec4 ora = vec4(L, a); float dd = pesoD > 0.01 ? dist / pesoD : 9000.0;
          vec4 pr = uPrima * vec4(uCam + D * dd, 1.0); vec2 su = pr.xy / pr.w * 0.5 + 0.5; float k = uPeso * step(0.0, pr.w) * step(0.0, su.x) * step(su.x, 1.0) * step(0.0, su.y) * step(su.y, 1.0);
          gl_FragColor = mix(ora, texture2D(uStoria, su), k);
        }`,
    })
    this.scena = new THREE.Scene(); const m = new THREE.Mesh(g, this.mat); m.frustumCulled = false; this.scena.add(m); this.camera = new THREE.Camera()
    this.uq = { uT: { value: null }, uPx: { value: new THREE.Vector2(1 / 640, 1 / 360) }, uZ: { value: 0.99 } }
    this.quadro = new THREE.Mesh(g, new THREE.ShaderMaterial({
      uniforms: this.uq, transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
      vertexShader: 'uniform float uZ; varying vec2 vU; void main(){ vU = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, uZ, 1.0); }',
      fragmentShader: /* glsl */`uniform sampler2D uT; uniform vec2 uPx; varying vec2 vU; void main(){
        vec4 c = texture2D(uT, vU) * 0.4 + 0.15 * (texture2D(uT, vU + uPx * vec2(0.9, 0.4)) + texture2D(uT, vU + uPx * vec2(-0.4, 0.9)) + texture2D(uT, vU - uPx * vec2(0.9, 0.4)) + texture2D(uT, vU + uPx * vec2(0.4, -0.9)));
        if (c.a < 0.003) discard; gl_FragColor = vec4(c.rgb / c.a, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        gl_FragColor = vec4(gl_FragColor.rgb * c.a, c.a); }`,
    })); this.quadro.frustumCulled = false; this.quadro.renderOrder = 7; this.quadro.visible = false
    this.vp = new THREE.Matrix4(); this.scorriP = new THREE.Vector3(); this.pos = new THREE.Vector3()
  }
  async prepara(mag) {
    if (this.pronto) return
    const b = await mag.scarica('rumore3d.webp'), i = await createImageBitmap(b, { premultiplyAlpha: 'none', colorSpaceConversion: 'none' }), c = document.createElement('canvas'); c.width = c.height = 512
    const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(i, 0, 0); const d = x.getImageData(0, 0, 512, 512).data, o = new Uint8Array(64 * 64 * 64 * 2)
    for (let z = 0; z < 64; z++) for (let y = 0; y < 64; y++) for (let k = 0; k < 64; k++) { const s = (((z >> 3) * 64 + y) * 512 + (z & 7) * 64 + k) * 4, q = (z * 4096 + y * 64 + k) * 2; o[q] = d[s]; o[q + 1] = d[s + 1] }
    const t = new THREE.Data3DTexture(o, 64, 64, 64); t.format = THREE.RGFormat; t.type = THREE.UnsignedByteType; t.minFilter = t.magFilter = THREE.LinearFilter; t.wrapS = t.wrapT = t.wrapR = THREE.RepeatWrapping; t.unpackAlignment = 1; t.needsUpdate = true
    this.u.uRumore.value = t; this.pronto = true; this.attiva(this.attivo); this.misura(this.W || 1280, this.H || 720)
    if (this.attivo) this.R.compile(this.scena, this.camera)
  }
  attiva(si) { this.attivo = si; this.quadro.visible = si && this.pronto; if (!si && this.rt) { this.rt.forEach(r => r.dispose()); this.rt = null } else if (si && this.pronto) this.misura(this.W || 1280, this.H || 720) }
  misura(W, H) {
    this.W = W; this.H = H; if (!this.attivo || !this.pronto) return
    const w = Math.max(32, Math.round(W / 2.6)), h = Math.max(18, Math.round(H / 2.6))
    if (this.rt) this.rt.forEach(r => r.setSize(w, h)); else this.rt = [0, 1].map(() => new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter }))
    this.uq.uPx.value.set(1 / w, 1 / h); this.fresco = true
  }
  imposta(T) { this.u.uCoperta.value = T.nubi.coperta; this.u.uTinta.value = T.nubi.tinta; this.fresco = true }
  taglio() { this.fresco = true }
  aggiorna(dt, cam, alt, scorri, base) {
    if (!this.quadro.visible) return
    const u = this.u; u.uBase.value = base - 150 - alt; u.uTerraY.value = -alt; u.uScorriN.value.set(scorri.x, alt, scorri.y)
  }
  disegna(cam) {
    if (!this.quadro.visible || !this.rt) return
    const u = this.u, R = this.R, a = this.rt[this.k], b = this.rt[1 - this.k]; this.k = 1 - this.k
    u.uInv.value.multiplyMatrices(cam.matrixWorld, cam.projectionMatrixInverse); u.uCam.value.copy(cam.position)
    // la vista precedente nel sistema di adesso: il mondo è scorso sotto di noi
    this.pos.copy(u.uScorriN.value).sub(this.scorriP); u.uPrima.value.copy(this.vp).multiply(TR.makeTranslation(this.pos.x, this.pos.y, this.pos.z)); this.scorriP.copy(u.uScorriN.value)
    u.uPeso.value = this.fresco ? 0 : 0.86; u.uStoria.value = a.texture; u.uFot.value = this.fot++; this.fresco = false
    const pr = R.getRenderTarget(); R.setRenderTarget(b); R.render(this.scena, this.camera); R.setRenderTarget(pr); this.uq.uT.value = b.texture
    this.vp.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse)
    const e = cam.projectionMatrix.elements; this.uq.uZ.value = (-260 * e[10] + e[14]) / 260
  }
  distruggi() { if (this.rt) this.rt.forEach(r => r.dispose()); if (this.u.uRumore.value) this.u.uRumore.value.dispose(); this.mat.dispose(); this.quadro.material.dispose(); this.quadro.geometry.dispose() }
}
const TR = new THREE.Matrix4()
