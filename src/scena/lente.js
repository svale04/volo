// La "cinepresa": quello che fa una lente vera e che il computer non fa da solo.
//  1. otturatore: scia di movimento calcolata dalla profondità; l'aereo, che la cinepresa segue, resta nitido
//  2. bagliore: luci oltre il bianco che si allargano nel vetro, a piramide, senza sfarfallio
//  3. alone caldo, riflessi interni, caduta di luce ai bordi, grana che vive nei mezzi toni
// Si usa solo a qualità media e alta. Se il telefono o la TV non reggono i colori estesi, pronta = false e si disegna come prima.
import * as THREE from 'three'

const VS = 'varying vec2 vU; void main(){ vU = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }'
const TEMPO_POSA = 1 / 48          // otturatore a 180 gradi a 24 fotogrammi: la scia del cinema, uguale a 30 e a 60 fps
const mat = (fs, uniforms, altro = {}) => new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: fs, uniforms, depthTest: false, depthWrite: false, toneMapped: false, ...altro })

export class Lente {
  constructor(R, cine = false) {
    this.cine = cine
    this.R = R; const gl = R.getContext()
    this.pronta = !!(gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float'))
    this.scena = new THREE.Scene(); this.cam = new THREE.Camera()
    this.quadro = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); this.quadro.frustumCulled = false; this.scena.add(this.quadro)
    this.vp = new THREE.Matrix4(); this.vpP = new THREE.Matrix4(); this.pos = new THREE.Vector3(); this.dir = new THREE.Vector3(); this.posP = new THREE.Vector3(); this.dirP = new THREE.Vector3(0, 0, -1)
    this.mondo = new THREE.Vector3(); this.mondoP = new THREE.Vector3(); this.nuova = true; this.tempo = 0; this.forza = 1

    this.scia = mat(/* glsl */`
      varying vec2 vU; uniform sampler2D uT, uZ; uniform mat4 uInv, uPrima; uniform vec3 uSposta; uniform float uPosa, uTerraY, uSeme; uniform vec2 uLungo, uPiani;
      float metri(float z){ return uPiani.x * uPiani.y / (uPiani.y - z * (uPiani.y - uPiani.x)); }
      float caso(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
      void main(){
        float z = texture2D(uZ, vU).r; vec4 w = uInv * vec4(vec3(vU, z) * 2.0 - 1.0, 1.0); vec3 p = w.xyz / w.w;
        // scatola attorno all'aereo: lì il mondo che scorre non conta, conta solo il movimento della cinepresa
        bool aereo = abs(p.x) < 18.6 && abs(p.z) < 22.0 && p.y < 9.0 && p.y > max(-9.0, uTerraY + 0.16);
        vec4 q = uPrima * vec4(p + (aereo ? vec3(0.0) : uSposta), 1.0);
        vec2 v = q.w > 0.0 ? (vU - (q.xy / q.w * 0.5 + 0.5)) * uPosa : vec2(0.0);
        float l = length(v * uLungo); v *= min(1.0, 0.055 * uLungo.y / max(l, 1e-4)); vec3 c = texture2D(uT, vU).rgb;
        if (l < 0.7) { gl_FragColor = vec4(c, 1.0); return; }
        float d = metri(z), g = caso(gl_FragCoord.xy + uSeme * 5.588238) - 0.5, tot = 1.0;
        for (int i = 0; i < CAMPIONI; i++) {
          vec2 u = vU + v * ((float(i) + 0.5 + g) / float(CAMPIONI) - 0.5); float dd = metri(texture2D(uZ, u).r);
          float k = (aereo ? step(dd, d * 1.25) : step(d * 0.6, dd)) * step(abs(u.x - 0.5), 0.5) * step(abs(u.y - 0.5), 0.5);   // lo sfondo non si tira dietro i pezzi dell'aereo
          c += min(texture2D(uT, u).rgb, vec3(40.0)) * k; tot += k;
        }
        gl_FragColor = vec4(c / tot, 1.0);
      }`, { uT: { value: null }, uZ: { value: null }, uInv: { value: new THREE.Matrix4() }, uPrima: { value: new THREE.Matrix4() }, uSposta: { value: new THREE.Vector3() }, uPosa: { value: 1 }, uTerraY: { value: -1e4 }, uSeme: { value: 0 }, uLungo: { value: new THREE.Vector2() }, uPiani: { value: new THREE.Vector2() } }, { defines: { CAMPIONI: 9 } })

    // piramide: si scende a 13 letture, si risale a tenda 3x3. Al primo gradino le punte isolate pesano meno: niente lucciole.
    this.giu = mat(/* glsl */`
      varying vec2 vU; uniform sampler2D uT; uniform vec2 uP; uniform float uPrimo, uEsp;
      vec3 t(float x, float y){ vec3 c = min(texture2D(uT, vU + vec2(x, y) * uP).rgb, vec3(60.0)); return c; }
      vec4 m(vec3 a, vec3 b, vec3 c, vec3 d, float k){ vec3 o = (a + b + c + d) * 0.25; float w = k * mix(1.0, 1.0 / (1.0 + max(o.r, max(o.g, o.b)) * uEsp), uPrimo); return vec4(o * w, w); }
      void main(){
        vec3 a=t(-2.,2.),b=t(0.,2.),c=t(2.,2.),d=t(-2.,0.),e=t(0.,0.),f=t(2.,0.),g=t(-2.,-2.),h=t(0.,-2.),i=t(2.,-2.),j=t(-1.,1.),k=t(1.,1.),l=t(-1.,-1.),n=t(1.,-1.);
        vec4 s = m(j,k,l,n,0.5) + m(a,b,d,e,0.125) + m(b,c,e,f,0.125) + m(d,e,g,h,0.125) + m(e,f,h,i,0.125); vec3 o = s.rgb / s.a;
        float y = max(o.r, max(o.g, o.b)) * uEsp; if (uPrimo > 0.5) o *= smoothstep(1.1, 3.2, y);
        gl_FragColor = vec4(max(o, 0.0), 1.0);
      }`, { uT: { value: null }, uP: { value: new THREE.Vector2() }, uPrimo: { value: 0 }, uEsp: { value: 1 } })
    this.su = mat(/* glsl */`
      varying vec2 vU; uniform sampler2D uT; uniform vec2 uP; uniform float uK;
      void main(){ vec3 c = texture2D(uT, vU).rgb * 4.0;
        c += (texture2D(uT, vU + vec2(uP.x, 0.)).rgb + texture2D(uT, vU - vec2(uP.x, 0.)).rgb + texture2D(uT, vU + vec2(0., uP.y)).rgb + texture2D(uT, vU - vec2(0., uP.y)).rgb) * 2.0;
        c += texture2D(uT, vU + uP).rgb + texture2D(uT, vU - uP).rgb + texture2D(uT, vU + uP * vec2(1., -1.)).rgb + texture2D(uT, vU + uP * vec2(-1., 1.)).rgb;
        gl_FragColor = vec4(c / 16.0 * uK, 1.0); }`, { uT: { value: null }, uP: { value: new THREE.Vector2() }, uK: { value: 1 } }, { blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendEquation: THREE.AddEquation, transparent: true })

    this.stampa = mat(/* glsl */`
      varying vec2 vU; uniform sampler2D uT, uB, uL; uniform vec2 uLungo; uniform vec3 uAlza, uGamma, uGuad; uniform float uSat, uAsp, uSeme, uGrana, uBagliore;
      float h(vec2 p){ vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
      void main(){
        vec2 r = vU - 0.5; float r2 = dot(r * vec2(uAsp, 1.0), r * vec2(uAsp, 1.0));
        vec2 a = r * r2 * 1.1 / uLungo.y;                                   // frangia di colore: solo agli angoli, sotto il pixel
        vec3 c = vec3(texture2D(uT, vU + a).r, texture2D(uT, vU).g, texture2D(uT, vU - a).b);
        vec3 b = texture2D(uB, vU).rgb, lar = texture2D(uL, vU).rgb;
        c += b * uBagliore + lar * vec3(1.0, 0.62, 0.38) * uBagliore * 0.35;
        // riflessi interni delle lenti: la luce forte torna, debole, dal lato opposto
        vec2 f = 0.5 - r; vec3 g = texture2D(uL, 0.5 + (f - 0.5) * 0.62).rgb * vec3(0.5, 0.9, 0.75) + texture2D(uL, 0.5 + (f - 0.5) * 1.55).rgb * vec3(0.9, 0.55, 0.35); c += g * 0.006 * smoothstep(0.75, 0.1, length(r));
        c *= 1.0 / pow(1.0 + r2 * 0.17, 2.0);                               // caduta di luce naturale (coseno alla quarta)
        gl_FragColor = vec4(c, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        vec3 t = pow(max(gl_FragColor.rgb * uGuad + uAlza * (1.0 - gl_FragColor.rgb), 0.0), 1.0 / uGamma);   // correzione colore della tratta
        gl_FragColor.rgb = clamp(mix(vec3(dot(t, vec3(0.2126, 0.7152, 0.0722))), t, uSat), 0.0, 1.0);
        float y = dot(gl_FragColor.rgb, vec3(0.299, 0.587, 0.114)), n = h(gl_FragCoord.xy + uSeme * 61.7) + h(gl_FragCoord.xy * 1.37 + uSeme * 17.3) - 1.0;
        gl_FragColor.rgb += n * uGrana * (0.35 + 2.6 * y * (1.0 - y));       // spezza anche le bande nel cielo
      }`, { uT: { value: null }, uB: { value: null }, uL: { value: null }, uLungo: { value: new THREE.Vector2() }, uAlza: { value: new THREE.Vector3() }, uGamma: { value: new THREE.Vector3(1, 1, 1) }, uGuad: { value: new THREE.Vector3(1, 1, 1) }, uSat: { value: 1 }, uAsp: { value: 1.78 }, uSeme: { value: 0 }, uGrana: { value: 0.013 }, uBagliore: { value: 0.055 } }, { toneMapped: true })
  }

  tinta(t) { if (!t) return; const u = this.stampa.uniforms; u.uAlza.value.fromArray(t.alza); u.uGamma.value.fromArray(t.gamma); u.uGuad.value.fromArray(t.guadagna); u.uSat.value = t.satura }

  misura(w, h, livello) {
    if (!this.pronta) return
    const alto = livello === 'alto', chiave = w + 'x' + h + livello; if (chiave === this.chiave) return
    this.chiave = chiave; this.libera(); this.w = w; this.h = h; this.nuova = true
    const o = { type: THREE.HalfFloatType, depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: false }
    const z = new THREE.DepthTexture(w, h, THREE.UnsignedIntType); z.minFilter = z.magFilter = THREE.NearestFilter
    this.A = new THREE.WebGLRenderTarget(w, h, { ...o, depthBuffer: true, depthTexture: z, samples: 4 })
    this.B = new THREE.WebGLRenderTarget(w, h, o)
    this.P = []; let a = w, b = h; for (let i = 0; i < (alto ? 6 : 5); i++) { a = Math.max(2, a >> 1); b = Math.max(2, b >> 1); this.P.push(new THREE.WebGLRenderTarget(a, b, o)) }
    const c = this.cine ? 40 : alto ? 13 : 8;      // con pochi campioni una carrellata veloce sfalsa le righe e pettina i bordi
    if (this.scia.defines.CAMPIONI !== c) { this.scia.defines.CAMPIONI = c; this.scia.needsUpdate = true }
  }

  passa(m, dove) { this.quadro.material = m; this.R.setRenderTarget(dove); this.R.render(this.scena, this.cam) }

  // x, alt, z: dove siamo sul mondo (uScorri.x, quota, uScorri.y); dt: secondi dall'ultimo fotogramma
  disegna(scena, cam, x, alt, z, dt) {
    const R = this.R, ac = R.autoClear
    cam.updateMatrixWorld(); this.vp.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse); this.mondo.set(x, alt, z); this.pos.setFromMatrixPosition(cam.matrixWorld); cam.getWorldDirection(this.dir)
    R.setRenderTarget(this.A); R.clear(); R.render(scena, cam)
    // stacco di montaggio: nessuna scia tra un'inquadratura e l'altra
    const taglio = this.nuova || dt <= 0 || this.pos.distanceTo(this.posP) > 6 + 60 * dt || this.dir.dot(this.dirP) < 0.985 || this.mondo.distanceTo(this.mondoP) > 400 * dt + 2
    const s = this.scia.uniforms; let fonte = this.A
    R.autoClear = false
    if (!taglio && this.forza > 0) {
      s.uT.value = this.A.texture; s.uZ.value = this.A.depthTexture; s.uInv.value.copy(this.vp).invert(); s.uPrima.value.copy(this.vpP); s.uSposta.value.subVectors(this.mondo, this.mondoP)
      s.uPosa.value = this.forza * TEMPO_POSA / dt; s.uTerraY.value = alt < 12 ? -alt : -1e4; s.uSeme.value = this.tempo % 64; s.uLungo.value.set(this.w, this.h); s.uPiani.value.set(cam.near, cam.far)
      this.passa(this.scia, this.B); fonte = this.B
    }
    this.vpP.copy(this.vp); this.posP.copy(this.pos); this.dirP.copy(this.dir); this.mondoP.copy(this.mondo); this.nuova = false; this.tempo++
    const g = this.giu.uniforms, u = this.su.uniforms, P = this.P, n = P.length; g.uEsp.value = R.toneMappingExposure
    for (let i = 0; i < n; i++) { const f = i ? P[i - 1] : fonte; g.uT.value = f.texture; g.uP.value.set(1 / f.width, 1 / f.height); g.uPrimo.value = i ? 0 : 1; this.passa(this.giu, P[i]) }
    for (let i = n - 1; i > 0; i--) { u.uT.value = P[i].texture; u.uP.value.set(1 / P[i].width, 1 / P[i].height); u.uK.value = 0.9; this.passa(this.su, P[i - 1]) }
    const t = this.stampa.uniforms; t.uT.value = fonte.texture; t.uB.value = P[0].texture; t.uL.value = P[3].texture; t.uLungo.value.set(this.w, this.h); t.uAsp.value = this.w / this.h; t.uSeme.value = this.tempo % 97
    this.passa(this.stampa, null); R.autoClear = ac
  }

  libera() { for (const r of [this.A, this.B, ...(this.P || [])]) if (r) { if (r.depthTexture) r.depthTexture.dispose(); r.dispose() } this.A = this.B = null; this.P = [] }
  elimina() { this.libera(); for (const m of [this.scia, this.giu, this.su, this.stampa]) m.dispose(); this.quadro.geometry.dispose() }
}
