// Riflesso planare vero: aereo, luci e fiamme ridisegnati da una camera specchiata sotto la pista o sotto il mare.
// Il cielo non si ridisegna: dove il riflesso è vuoto lo calcola chi legge (cieloDir).
import * as THREE from 'three'

export const GLSL_SPECCHIO = /* glsl */`
uniform sampler2D uSpec; uniform mat4 uSpecM; uniform float uSpecK, uBagnato;
vec4 specchio(vec3 p, vec2 storto, float sfoca){
  if (uSpecK < 0.01) return vec4(0.0);
  vec4 q = uSpecM * vec4(p, 1.0); vec2 u = q.xy / q.w + storto; vec4 c = texture2D(uSpec, u) * 0.28;
  c += (texture2D(uSpec, u + vec2(0.25, 1.0) * sfoca) + texture2D(uSpec, u - vec2(0.25, 1.0) * sfoca)) * 0.20 + (texture2D(uSpec, u + vec2(-0.4, 2.2) * sfoca) + texture2D(uSpec, u - vec2(-0.4, 2.2) * sfoca)) * 0.16;
  return c * uSpecK;
}`
const STRATO = 1
export class Specchio {
  constructor(u) {
    this.u = u; this.cam = new THREE.PerspectiveCamera(); this.cam.layers.set(STRATO); this.cam.matrixAutoUpdate = false; this.rt = null
    this.piano = new THREE.Plane(); this.cl = new THREE.Vector4(); this.q = new THREE.Vector4(); this.v = new THREE.Vector3(); this.m = new THREE.Vector3(); this.su = new THREE.Vector3(); this.N = new THREE.Vector3(0, 1, 0)
    this.meta = new THREE.Matrix4().set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1)
  }
  misura(W, H, frazione) {
    const w = Math.max(32, Math.round(W * frazione)), h = Math.max(18, Math.round(H * frazione))
    if (!frazione) { this.distruggi(); return }
    if (this.rt) this.rt.setSize(w, h); else { this.rt = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter }); this.u.uSpec.value = this.rt.texture }
  }
  includi(o) { o.traverse(this.segna) }
  segna(o) { o.layers.enable(STRATO) }
  // y = quota del piano riflettente
  disegna(R, scena, cam, y, k) {
    this.u.uSpecK.value = this.rt ? k : 0
    if (!this.rt || k < 0.01) return
    const c = this.cam, e = cam.matrixWorld.elements
    c.position.set(cam.position.x, 2 * y - cam.position.y, cam.position.z)
    this.m.set(c.position.x - e[8], c.position.y + e[9], c.position.z - e[10]); this.su.set(e[4], -e[5], e[6]); c.up.copy(this.su); c.lookAt(this.m); c.updateMatrix(); c.matrixWorld.copy(c.matrix); c.matrixWorldInverse.copy(c.matrixWorld).invert()
    c.projectionMatrix.copy(cam.projectionMatrix)
    this.u.uSpecM.value.copy(this.meta).multiply(c.projectionMatrix).multiply(c.matrixWorldInverse)
    // piano vicino obliquo: quello che sta sott'acqua non si riflette
    this.piano.setFromNormalAndCoplanarPoint(this.N, this.v.set(0, y - 0.02, 0)).applyMatrix4(c.matrixWorldInverse); const p = this.piano, cl = this.cl.set(p.normal.x, p.normal.y, p.normal.z, p.constant), P = c.projectionMatrix.elements, q = this.q
    q.set((Math.sign(cl.x) + P[8]) / P[0], (Math.sign(cl.y) + P[9]) / P[5], -1, (1 + P[10]) / P[14]); cl.multiplyScalar(2 / cl.dot(q)); P[2] = cl.x; P[6] = cl.y; P[10] = cl.z + 1; P[14] = cl.w; c.projectionMatrixInverse.copy(c.projectionMatrix).invert()
    const pr = R.getRenderTarget(), so = R.shadowMap.autoUpdate, a = R.getClearAlpha(); R.shadowMap.autoUpdate = false; this.u.uSpecK.value = 0
    R.setRenderTarget(this.rt); R.setClearAlpha(0); R.clear(); R.render(scena, c); R.setRenderTarget(pr); R.setClearAlpha(a); R.shadowMap.autoUpdate = so; this.u.uSpecK.value = k
  }
  distruggi() { if (this.rt) { this.rt.dispose(); this.rt = null } this.u.uSpecK.value = 0 }
}
