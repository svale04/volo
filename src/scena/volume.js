// Livello alto: nuvole volumetriche in raymarching a un terzo di risoluzione, con jitter a rumore
// e accumulo nel tempo riproiettato. Idee studiate in letteratura (Beer-powder, fase a due lobi, scattering a ottave).
import * as THREE from 'three'
import { GLSL_CIELO } from './cielo.js'

const VS = 'varying vec2 vU; void main(){ vU = position.xy; gl_Position = vec4(position.xy, 0.0, 1.0); }'
export class NubiVolume {
  constructor(U, R, cine) {
    this.cine = !!cine      // riprese girate fuori dal tempo reale: piena risoluzione e passi fitti
    this.R = R; this.U = U; this.attivo = false; this.pronto = false; this.rt = null; this.k = 0; this.w = 640; this.h = 360; this.fot = 0
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3))
    this.u = { uVuoto: { value: 0 }, uRumore: { value: null }, uInv: { value: new THREE.Matrix4() }, uCam: { value: new THREE.Vector3() }, uScorriN: { value: new THREE.Vector3() }, uBase: { value: 1000 }, uSpes: { value: 1300 }, uCoperta: { value: 0.5 }, uFot: { value: 0 }, uStoria: { value: null }, uPrima: { value: new THREE.Matrix4() }, uPeso: { value: 0 }, uTinta: { value: 1 }, uTerraY: { value: -1500 } }
    this.mat = new THREE.ShaderMaterial({
      uniforms: { ...U, ...this.u }, defines: cine ? { PASSI: 190, LUCI: 5, FITTO: 0.78, GRANA: 1 } : { PASSI: 150, LUCI: 4, FITTO: 1.0 }, depthTest: false, depthWrite: false, vertexShader: VS,
      fragmentShader: GLSL_CIELO + /* glsl */`
        precision highp sampler3D;
        uniform sampler3D uRumore; uniform sampler2D uStoria; uniform mat4 uInv, uPrima; uniform vec3 uCam, uScorriN; uniform float uVuoto, uBase, uSpes, uCoperta, uFot, uPeso, uTinta, uTerraY; varying vec2 vU;
        float liscia(vec3 p);
        float copre(vec2 m){ float a = liscia(vec3(m / 21000.0, 0.13)), b = liscia(vec3(m.yx / 8300.0, 0.61)); float c = smoothstep(0.62 - uCoperta * 0.50, 1.00 - uCoperta * 0.42, a * 0.6 + b * 0.5); return max(c - 0.28, 0.0) * 1.39; }      // via i batuffoli isolati
        // lettura con passo addolcito: la grana da 64 celle non lascia righe né griglie
        float liscia(vec3 p){ p = p * 64.0 - 0.5; vec3 i = floor(p), f = p - i; f = f * f * (3.0 - 2.0 * f); return texture(uRumore, (i + f + 0.5) / 64.0).r; }
        float rim(float v, float a){ return clamp((v - a) / max(1.0 - a, 0.001), 0.0, 1.0); }
        // forma: la copertura decide anche quanto sale la torre; il rumore scava dai bordi, mai dal cuore
        const mat3 INCLINA = mat3(0.8639, 0.4996, -0.0645, -0.3021, 0.6162, 0.7273, 0.4031, -0.6088, 0.6833);
        float fin2 = 1.0, fin3 = 1.0;      // il dettaglio più piccolo di un pixel si spegne: da lontano farebbe righe e brulichio
        float densita(vec3 p, float fine){
          float h = (p.y - uBase) / uSpes; if (h < 0.0 || h > 1.0) return 0.0; vec3 q = p + uScorriN; vec3 qg = INCLINA * q; h -= 0.10 * texture(uRumore, qg / 1700.0).g; if (h < 0.0) return 0.0; q.x += h * 260.0;
          float c = copre(q.xz) * smoothstep(uVuoto, uVuoto * 2.4 + 1.0, length(p.xz - uCam.xz)); if (c < 0.01) return 0.0;
          float alto = 0.16 + 0.84 * c, y = h / alto; if (y > 1.0) return 0.0;
          float prof = smoothstep(0.0, 0.10, h) * (1.0 - y * y * y) * (0.55 + 0.45 * c);
          /* reticolo del rumore inclinato: allineato all'orizzonte si vedeva a strati */ q = INCLINA * q; vec3 q2 = q; float f = liscia(q2 / 2900.0) * 0.62 + liscia(q2.zxy / 1130.0 + 0.37) * 0.38, cp = clamp(c * 1.7, 0.0, 1.0) * prof;
          float d = rim(f, 1.0 - cp * 0.92) ; if (d <= 0.0) return 0.0;
          if (fine > 0.01) { float w = texture(uRumore, q / 690.0).g * 0.52 + mix(0.5, texture(uRumore, q.yzx / 271.0).g, fin2) * 0.30 + (fin3 > 0.01 ? mix(0.5, texture(uRumore, q.zxy / 103.0).g, fin3) : 0.5) * 0.18; w = mix(w, 1.0 - w, smoothstep(0.10, 0.02, h) * 0.6); d = rim(d, (1.0 - w) * 0.92 * fine * (1.0 - d * 0.75)); }      // cavolfiore in alto, sfilacci alla base
          return min(d * 2.6, 1.0);
        }
        float hg(float c, float g){ float a = 1.0 + g * g - 2.0 * g * c; return (1.0 - g * g) / (a * sqrt(a)) * 0.0796; }
        // storia riletta con una cubica: la lettura lineare, ripetuta a ogni fotogramma, sfocava solo nel verso del moto e pettinava le nuvole
        vec4 storia(vec2 u){
          #ifdef GRANA
          vec2 m = vec2(textureSize(uStoria, 0)), x = u * m, c = floor(x - 0.5) + 0.5, f = x - c;
          vec2 w0 = f * (-0.5 + f * (1.0 - 0.5 * f)), w1 = 1.0 + f * f * (-2.5 + 1.5 * f), w2 = f * (0.5 + f * (2.0 - 1.5 * f)), w3 = f * f * (-0.5 + 0.5 * f), w12 = w1 + w2;
          vec2 a = (c - 1.0) / m, b = (c + w2 / w12) / m, d = (c + 2.0) / m;
          vec4 r = texture2D(uStoria, vec2(b.x, a.y)) * w12.x * w0.y + texture2D(uStoria, vec2(a.x, b.y)) * w0.x * w12.y + texture2D(uStoria, b) * w12.x * w12.y + texture2D(uStoria, vec2(d.x, b.y)) * w3.x * w12.y + texture2D(uStoria, vec2(b.x, d.y)) * w12.x * w3.y;
          r /= w12.x * w0.y + w0.x * w12.y + w12.x * w12.y + w3.x * w12.y + w12.x * w3.y; return vec4(max(r.rgb, 0.0), clamp(r.a, 0.0, 1.0));
          #else
          return texture2D(uStoria, u);
          #endif
        }
        void main(){
          vec4 v = uInv * vec4(vU, 1.0, 1.0); vec3 D = normalize(v.xyz / v.w - uCam);
          float yA = (uBase - uCam.y) / D.y, yB = (uBase + uSpes - uCam.y) / D.y; float t0 = max(min(yA, yB), 0.0), t1 = min(max(yA, yB), 26000.0);
          bool dentro = uCam.y > uBase && uCam.y < uBase + uSpes; if (dentro) t0 = 0.0;
          if (D.y < 0.0) t1 = min(t1, (uTerraY - uCam.y) / D.y);
          t0 = max(t0, 90.0); vec3 L = vec3(0.0); float T = 1.0, dist = 0.0, pesoD = 0.0;
          if (t1 > t0) {
            #ifdef GRANA
            vec2 gc = gl_FragCoord.xy + vec2(147.13, 291.7) * mod(uFot, 61.0); vec3 gq = fract(gc.xyx * 0.1031);      // diversa a ogni fotogramma: se resta ferma, la storia che scorre la stira in righe
            gq += dot(gq, gq.yzx + 33.33); float jit = fract((gq.x + gq.y) * gq.z + 0.61803399 * mod(uFot, 64.0));
            #else
            float jit = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))) + 0.61803399 * mod(uFot, 64.0));
            #endif
            float cs = dot(D, uSole), fase = mix(hg(cs, 0.72), hg(cs, -0.22), 0.55) * 1.0, faseM = mix(hg(cs, 0.35), 0.0796, 0.5);
            float passo = max(clamp((t1 - t0) / 150.0, 20.0, 80.0), t0 * 0.0095) * FITTO, t = t0 + passo * 2.1 * jit;      // lo scarto copre anche il passo lungo del vuoto: coprendone metà restavano strati paralleli
            vec3 cA = uAmb * 1.05 + uLampo * 1.1, cB = uAmb * 0.42 + uLampo * 0.5;
            // controluce il sole attraversa le nuvole piccole: senza, il cuore restava scuro come il cielo e sembravano ciambelle
            for (int i = 0; i < PASSI; i++) {
              if (t > t1 || T < 0.02) break; vec3 p = uCam + D * t; fin2 = smoothstep(16000.0, 5000.0, t); fin3 = smoothstep(5500.0, 1500.0, t); float d = densita(p, smoothstep(26000.0, 9000.0, t));
              if (d > 0.004) {
                float od = 0.0, s = 45.0 + 40.0 * fract(jit * 7.13); vec3 q = p; for (int j = 0; j < LUCI; j++) { q += uSole * s; od += densita(q, j < LUCI / 3 + 1 ? 1.0 : 0.0) * s; s *= LUCI > 4 ? 1.55 : 1.9; }
                float e = od * 0.030, beer = exp(-e), polv = 1.0 - exp(-d * 9.0 - 0.35);
                float sole = (beer * fase * 1.25 + exp(-e * 0.28) * faseM * 1.05 + exp(-e * 0.09) * (0.0207 + 0.17 * smoothstep(0.55, 1.0, cs))) * mix(polv, 1.0, 0.35) * 1.35;
                float h = clamp((p.y - uBase) / uSpes, 0.0, 1.0); vec3 S = uColSole * sole * uTinta + mix(cB, cA, sqrt(h)) * mix(0.95, 0.42, d);
                float k = exp(-d * 0.030 * passo); S = conAria(S, D, t); L += T * (1.0 - k) * S; dist += T * (1.0 - k) * t; pesoD += T * (1.0 - k); T *= k; t += passo;
              } else t += passo * 2.1;
              passo = max(passo, t * 0.0095 * FITTO);
            }
          }
          float a = min((1.0 - T) / 0.975, 1.0) * smoothstep(23000.0, 11000.0, pesoD > 0.0 ? dist / pesoD : 0.0); L *= a / max(1.0 - T, 1e-3);
          vec4 ora = vec4(L, a); float dd = pesoD > 0.01 ? dist / pesoD : 9000.0;
          vec4 pr = uPrima * vec4(uCam + D * dd, 1.0); vec2 su = pr.xy / pr.w * 0.5 + 0.5; float k = uPeso * step(0.0, pr.w) * step(0.0, su.x) * step(su.x, 1.0) * step(0.0, su.y) * step(su.y, 1.0);
          gl_FragColor = mix(ora, storia(su), k);
        }`,
    })
    this.scena = new THREE.Scene(); const m = new THREE.Mesh(g, this.mat); m.frustumCulled = false; this.scena.add(m); this.camera = new THREE.Camera()
    this.uq = { uT: { value: null }, uPx: { value: new THREE.Vector2(1 / 640, 1 / 360) }, uZ: { value: 0.99 } }
    this.quadro = new THREE.Mesh(g, new THREE.ShaderMaterial({
      uniforms: this.uq, transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
      vertexShader: 'uniform float uZ; varying vec2 vU; void main(){ vU = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, uZ, 1.0); }',
      fragmentShader: /* glsl */`uniform sampler2D uT; uniform vec2 uPx; varying vec2 vU; void main(){
        vec4 c = texture2D(uT, vU) * 0.20; for (int i = 0; i < 4; i++) { float a = float(i) * 1.5708 + 0.42; vec2 o = vec2(cos(a), sin(a)); c += 0.13 * texture2D(uT, vU + uPx * o) + 0.07 * texture2D(uT, vU + uPx * 2.1 * vec2(o.x - o.y, o.x + o.y) * 0.7071); }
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
    const w = Math.max(32, Math.round(W / (this.cine ? 1.75 : 2.1))), h = Math.max(18, Math.round(H / (this.cine ? 1.75 : 2.1)))
    if (this.rt) this.rt.forEach(r => r.setSize(w, h)); else this.rt = [0, 1].map(() => new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter }))
    this.uq.uPx.value.set(1 / w, 1 / h); this.fresco = true
  }
  imposta(T) { this.u.uCoperta.value = T.nubi.coperta; this.u.uTinta.value = T.nubi.tinta; this.u.uSpes.value = T.nubi.spes || 1300; this.u.uVuoto.value = T.nubi.vuoto || 0; this.fresco = true }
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
    this.visti = this.fresco ? 0 : Math.min(this.visti + 1, this.cine ? 15 : 14); u.uPeso.value = this.visti / (this.visti + 1); u.uStoria.value = a.texture; u.uFot.value = this.fot++; this.fresco = false
    const pr = R.getRenderTarget(); R.setRenderTarget(b); R.render(this.scena, this.camera); R.setRenderTarget(pr); this.uq.uT.value = b.texture
    this.vp.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse)
    const e = cam.projectionMatrix.elements; this.uq.uZ.value = (-260 * e[10] + e[14]) / 260
  }
  distruggi() { if (this.rt) this.rt.forEach(r => r.dispose()); if (this.u.uRumore.value) this.u.uRumore.value.dispose(); this.mat.dispose(); this.quadro.material.dispose(); this.quadro.geometry.dispose() }
}
const TR = new THREE.Matrix4()
