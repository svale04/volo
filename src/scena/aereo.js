// L'aereo: legge il GLB (lettore minimo, il file lo produce strumenti/blender/aereo_modello.py),
// unisce tutto in due materiali e nasconde i pezzi persi nel vertex shader. Se il file manca: sagoma semplice.
import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { GLSL_CIELO } from './cielo.js'
import { daBlob, unita } from './risorse.js'

const TMPC = new THREE.Color()
const MAXP = 24, CARRELLO = 23, SCIVOLI = 22
const TIPI = { 5120: Int8Array, 5121: Uint8Array, 5122: Int16Array, 5123: Uint16Array, 5125: Uint32Array, 5126: Float32Array }
const SCALA = { 5120: 127, 5121: 255, 5122: 32767, 5123: 65535, 5126: 1 }
const COMP = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4 }

function leggiGLB(buf) {
  const d = new DataView(buf); if (d.getUint32(0, true) !== 0x46546C67) throw new Error('GLB non valido')
  const lj = d.getUint32(12, true), j = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 20, lj))), b0 = 28 + lj
  const acc = (i, norma) => {
    const a = j.accessors[i], v = j.bufferViews[a.bufferView], n = COMP[a.type], T = TIPI[a.componentType]
    const passo = v.byteStride || n * T.BYTES_PER_ELEMENT, ini = b0 + (v.byteOffset || 0) + (a.byteOffset || 0)
    const k = passo / T.BYTES_PER_ELEMENT, src = new T(buf, ini, (a.count - 1) * k + n)
    if (!norma) return new T(src)
    const out = new Float32Array(a.count * n), s = a.normalized ? 1 / SCALA[a.componentType] : 1
    for (let q = 0; q < a.count; q++) for (let c = 0; c < n; c++) out[q * n + c] = src[q * k + c] * s
    return out
  }
  const nodi = []
  for (const nd of j.nodes) {
    if (nd.mesh === undefined) continue
    const t = nd.translation || [0, 0, 0], s = nd.scale || [1, 1, 1]
    for (const pr of j.meshes[nd.mesh].primitives) {
      const g = new THREE.BufferGeometry(), pos = acc(pr.attributes.POSITION, true)
      for (let i = 0; i < pos.length; i++) pos[i] = pos[i] * s[i % 3] + t[i % 3]
      g.setAttribute('position', new THREE.BufferAttribute(pos, 3))
      g.setAttribute('normal', new THREE.BufferAttribute(acc(pr.attributes.NORMAL, true), 3))
      g.setAttribute('uv', new THREE.BufferAttribute(acc(pr.attributes.TEXCOORD_0, true), 2))
      const col = pr.attributes.COLOR_0 !== undefined ? acc(pr.attributes.COLOR_0, true) : null, n = pos.length / 3, ao = new Float32Array(n)
      const kc = col ? COMP[j.accessors[pr.attributes.COLOR_0].type] : 0
      for (let i = 0; i < n; i++) ao[i] = col ? col[i * kc] : 1
      g.setAttribute('aOmbra', new THREE.BufferAttribute(ao, 1))
      g.setIndex(new THREE.BufferAttribute(acc(pr.indices), 1))
      nodi.push({ nome: nd.name, geo: g, mat: j.materials[pr.material].name, extra: nd.extras || {} })
    }
  }
  const immagini = (j.images || []).map(im => { const v = j.bufferViews[im.bufferView]; return new Blob([new Uint8Array(buf, b0 + (v.byteOffset || 0), v.byteLength)], { type: im.mimeType }) })
  const nomi = (j.images || []).map(im => im.name)
  return { nodi, immagini, nomi }
}

const GLSL_MOSSA = /* glsl */`
attribute float aPezzo; attribute float aOmbra; attribute vec3 aGiro; uniform float uVia[${MAXP}]; uniform float uFless, uFlessAs, uFlap, uTremo; varying float vOmbra; varying vec3 vLoc;
vec3 mossa(vec3 p){
  p += aGiro * uFlap;
  float q = max(abs(p.x) - 2.0, 0.0) / 15.0; p.y += (uFless + sign(p.x) * uFlessAs) * q * q + uTremo * q * q * q * (1.0 + 0.3 * sign(p.x)) - 0.10 * uTremo * max(p.z - 1.0, 0.0) * q * q;   // le punte tremano e torcono
  return p;
}`

export class Aereo {
  constructor(U, tex) {
    this.U = U
    this.gruppo = new THREE.Group()
    this.u = { uVia: { value: new Float32Array(MAXP) }, uFless: { value: 0 }, uFlessAs: { value: 0 }, uTremo: { value: 0 }, uFlap: { value: 0 }, uFuliggine: { value: 0 }, uNotteA: { value: 0 } }
    this.u.uVia.value[CARRELLO] = 1; this.u.uVia.value[SCIVOLI] = 1
    this.pezzi = []; this.volanti = []; this.ventole = []; this.dischi = []; this.giri = [1, 1]; this.angolo = [0, 0]
    this.motoreSx = new THREE.Vector3(-5.65, -2.2, 1.2); this.motoreDx = new THREE.Vector3(5.65, -2.2, 1.2)
    this.emoji = { value: unita(20, 20, 24) }
    this.uF = { uEmoji: this.emoji, uAcceso: { value: 0.5 }, uCabina: { value: new THREE.Color(1, 0.8, 0.55) } }
    this.materiali = {}
    const std = (nome) => {
      const m = nome === 'fus' ? new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 1, metalness: 1, clearcoat: 0, clearcoatRoughness: 0.07 }) : new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1, metalness: 1 })
      m.map = unita(225, 224, 218, 255, true); m.roughnessMap = m.metalnessMap = unita(255, 110, 0); m.normalMap = null
      m.onBeforeCompile = s => {
        Object.assign(s.uniforms, this.u, { uLampo: U.uLampo })
        s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + GLSL_MOSSA)
          .replace('#include <begin_vertex>', 'vec3 transformed = mossa(position); vOmbra = aOmbra; vLoc = position;')
          .replace('#include <project_vertex>', '#include <project_vertex>\nif (uVia[int(aPezzo + 0.5)] > 0.5) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);')
        s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vOmbra; varying vec3 vLoc; uniform float uFuliggine, uNotteA; uniform vec3 uLampo;')
          .replace('#include <map_fragment>', `#include <map_fragment>
            vec2 fq = (vLoc.xy - vec2(-5.65, -1.3)) * vec2(0.55, 0.45); float ful = uFuliggine * exp(-dot(fq, fq)) * smoothstep(-5.5, 1.0, vLoc.z);
            diffuseColor.rgb *= mix(vec3(1.0), vec3(0.07, 0.06, 0.055), clamp(ful, 0.0, 0.9));`)
          .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
            // lamiera vera: i pannelli non sono mai perfettamente piani
            normal = normalize(normal + 0.011 * vec3(sin(vLoc.z * 5.9 + sin(vLoc.y * 3.1) * 1.7), sin(vLoc.y * 6.7 + vLoc.z * 1.3), sin(vLoc.z * 3.7 - vLoc.y * 4.3)));`)
          .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
            roughnessFactor = clamp(roughnessFactor + 0.045 * sin(vLoc.z * 1.9 + vLoc.y * 2.7) * sin(vLoc.z * 0.7 - vLoc.y * 4.1), 0.05, 1.0);`)
          .replace('#include <lights_physical_fragment>', `#include <lights_physical_fragment>
            #ifdef USE_CLEARCOAT
              material.clearcoat *= (1.0 - metalnessFactor) * (1.0 - smoothstep(0.30, 0.62, roughnessFactor)) * smoothstep(0.35, 0.8, vOmbra);   // niente lucido su metallo nudo, sporco e fuliggine
            #endif`)
          .replace('#include <aomap_fragment>', `reflectedLight.indirectDiffuse *= vOmbra; reflectedLight.indirectSpecular *= vOmbra * vOmbra; reflectedLight.directDiffuse *= 0.35 + 0.65 * vOmbra; reflectedLight.directSpecular *= mix(0.8, 1.0, metalnessFactor);
            { vec3 sl = reflectedLight.directSpecular; reflectedLight.directSpecular = sl / (1.0 + 0.45 * max(sl.r, max(sl.g, sl.b))); }   // spalla: il riflesso del sole brilla ma non cancella la lamiera
            reflectedLight.indirectDiffuse += diffuseColor.rgb * uLampo * 0.5 * vOmbra;
            reflectedLight.indirectDiffuse += diffuseColor.rgb * uNotteA * vec3(1.0, 0.93, 0.80) * (smoothstep(2.0, 7.0, vLoc.y) * smoothstep(10.0, 17.0, vLoc.z) * 0.55 + 0.16 * smoothstep(3.0, 0.0, abs(vLoc.z + 1.0) - 4.0) * smoothstep(3.5, 1.9, abs(vLoc.x)));`)
      }
      m.customProgramCacheKey = () => 'aereo' + nome
      this.materiali[nome] = m; return m
    }
    std('fus'); std('ali')
    this.ombraMat = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking })
    this.ombraMat.onBeforeCompile = s => {
      Object.assign(s.uniforms, this.u)
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + GLSL_MOSSA).replace('#include <begin_vertex>', 'vec3 transformed = mossa(position);')
        .replace('#include <project_vertex>', '#include <project_vertex>\nif (uVia[int(aPezzo + 0.5)] > 0.5) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);')
    }
    const vetro = (finestrini) => new THREE.ShaderMaterial({
      uniforms: { ...U, ...this.u, ...this.uF }, transparent: !finestrini, depthWrite: finestrini,
      vertexShader: GLSL_MOSSA + /* glsl */`varying vec2 vUv; varying vec3 vP, vN, vV;
        void main(){ vec4 w = modelMatrix * vec4(mossa(position), 1.0); vP = w.xyz; vN = normalize(mat3(modelMatrix) * normal); vUv = uv; vLoc = position; vOmbra = aOmbra;
          vV = transpose(mat3(modelMatrix)) * (cameraPosition - w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }`,
      fragmentShader: GLSL_CIELO + (finestrini ? /* glsl */`
        uniform sampler2D uEmoji; uniform float uAcceso; uniform vec3 uCabina; varying vec2 vUv; varying vec3 vP, vN, vV, vLoc; varying float vOmbra;
        void main(){
          float ix = floor(vUv.x); vec2 q = vec2(fract(vUv.x), vUv.y); vec3 N = normalize(vN), V = normalize(vP - cameraPosition);
          // la faccia sta mezzo palmo dietro il vetro: si sposta con il punto di vista
          vec3 v = normalize(vV); vec2 par = vec2(v.z, -v.y) / max(abs(v.x), 0.25) * (vLoc.x < 0.0 ? vec2(1.0) : vec2(-1.0, 1.0)) * 0.22;
          vec2 e = (q - 0.5) * vec2(0.94, 1.18) + 0.5 - par * 0.55;
          float posto = ix - 6.0; vec3 dentro = uCabina * uAcceso * (0.07 + 0.20 * smoothstep(1.0, 0.1, q.y + par.y));
          float tenda = fract(sin(ix * 12.9898 + step(0.0, vLoc.x) * 4.1) * 43758.5453);
          if (posto >= 0.0 && posto < 10.0) {
            vec2 c = (vec2(mod(posto, 5.0), floor(posto / 5.0)) + clamp(e, 0.02, 0.98)) * vec2(0.2, 0.5);
            vec4 f = texture2D(uEmoji, c); vec3 fc = pow(f.rgb / max(f.a, 0.001), vec3(2.2));
            float m = step(0.02, e.x) * step(e.x, 0.98) * step(0.02, e.y) * step(e.y, 0.98);
            dentro = mix(dentro, fc * (uAcceso * 2.2 + uAmb * 0.25), f.a * m);
          } else if (q.y < tenda * 1.5 - 0.75) dentro = vec3(0.55, 0.53, 0.48) * (uAmb * 0.8 + uColSole * 0.12 + uAcceso * 0.05);
          float bordo = smoothstep(0.0, 0.10, q.x) * smoothstep(1.0, 0.90, q.x) * smoothstep(0.0, 0.08, q.y) * smoothstep(1.0, 0.92, q.y); dentro *= 0.35 + 0.65 * bordo;
          float F = 0.045 + 0.95 * pow(1.0 - max(-dot(N, V), 0.0), 5.0); vec3 R = reflect(V, N);
          vec3 rif = R.y > 0.0 ? cieloDir(R) : mix(cieloDir(vec3(R.x, 0.02, R.z)), uAmb * 0.25, smoothstep(0.0, -0.3, R.y));
          float sp = pow(max(dot(R, uSole), 0.0), 500.0);
          gl_FragColor = vec4(mix(dentro, rif, min(F, posto >= 0.0 && posto < 10.0 ? 0.22 : 0.8)) + uColSole * sp * 2.0 * bordo * (posto >= 0.0 && posto < 10.0 ? 0.0 : 1.0), 1.0);` : /* glsl */`
        varying vec2 vUv; varying vec3 vP, vN, vV, vLoc; varying float vOmbra;
        void main(){ vec3 N = normalize(vN), V = normalize(vP - cameraPosition); float F = 0.05 + 0.95 * pow(1.0 - max(-dot(N, V), 0.0), 5.0); vec3 R = reflect(V, N);
          vec3 rif = R.y > 0.0 ? cieloDir(R) : uAmb * 0.25; float sp = pow(max(dot(R, uSole), 0.0), 700.0);
          float a = clamp(F + sp, 0.05, 1.0); gl_FragColor = vec4((rif * F + uColSole * sp * 3.0) / a, a);`) + `
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    })
    this.matFin = vetro(true); this.matVetri = vetro(false)
    this.semplice()
  }

  // sagoma di riserva, usata finché il modello non è pronto o se manca
  semplice() {
    const parti = [], metti = (g, x, y, z, rx = 0, ry = 0, rz = 0) => {
      g = g.index ? g : g; g.rotateX(rx); g.rotateY(ry); g.rotateZ(rz); g.translate(x, y, z); parti.push(g); return g
    }
    const ala = (x0, c0, x1, c1, fr, y0, y1, sp) => {
      const g = new THREE.BoxGeometry(1, 1, 1, 6, 1, 4), p = g.attributes.position
      for (let i = 0; i < p.count; i++) { const t = p.getX(i) + 0.5, c = c0 + (c1 - c0) * t, v = p.getZ(i) + 0.5; p.setXYZ(i, x0 + (x1 - x0) * t, y0 + (y1 - y0) * t + p.getY(i) * sp * c * Math.sin(Math.PI * Math.min(1, v * 0.9 + 0.1)), fr * t + v * c) }
      g.computeVertexNormals(); return g
    }
    const f = new THREE.CapsuleGeometry(2, 27, 8, 24); metti(f, 0, 0, 0.5, Math.PI / 2)
    const c = new THREE.ConeGeometry(1.9, 9, 20); metti(c, 0, 0.7, 17.5, Math.PI / 2)
    for (const s of [1, -1]) {
      parti.push(ala(1.5 * s, 6.6, 16.8 * s, 1.5, 7.9, -1.2, 0.3, 0.12)); parti[parti.length - 1].translate(0, 0, -5)
      parti.push(ala(0.5 * s, 3.8, 6.2 * s, 1.3, 3.6, 0.9, 1.5, 0.1)); parti[parti.length - 1].translate(0, 0, 14.6)
      metti(new THREE.CylinderGeometry(1.1, 0.8, 4.4, 20), 5.65 * s, -2.2, -4.2, -Math.PI / 2)
    }
    const d = ala(0, 5.6, 6, 2, 4.6, 0, 0, 0.1); metti(d, 0, 1.7, 12.5, 0, 0, Math.PI / 2)
    const g = mergeGeometries(parti.map(a => { const b = a.toNonIndexed(); b.deleteAttribute('uv'); b.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(b.attributes.position.count * 2), 2)); return b }))
    this.completa(g, 0); this.corpo = new THREE.Mesh(g, this.materiali.ali); this.gruppo.add(this.corpo)
    this.pezzi = []
  }
  completa(g, id, extra) {
    const n = g.attributes.position.count
    if (!g.attributes.aOmbra) g.setAttribute('aOmbra', new THREE.BufferAttribute(new Float32Array(n).fill(1), 1))
    g.setAttribute('aPezzo', new THREE.BufferAttribute(new Float32Array(n).fill(id), 1))
    const gi = new Float32Array(n * 3)
    if (extra && extra.cerniera) { // spostamento per un radiante attorno alla cerniera
      const [a, b] = extra.cerniera, A = new THREE.Vector3().fromArray(a), ax = new THREE.Vector3().fromArray(b).sub(A).normalize(), v = new THREE.Vector3(), p = g.attributes.position
      if (ax.x < 0) ax.negate()
      for (let i = 0; i < n; i++) { v.fromBufferAttribute(p, i).sub(A); v.crossVectors(ax, v).toArray(gi, i * 3) }
    }
    g.setAttribute('aGiro', new THREE.BufferAttribute(gi, 3))
  }

  async carica(mag, ridotta) {
    const blob = await mag.scarica('aereo.glb'), d = leggiGLB(await blob.arrayBuffer())
    this.immagini = d
    const perMat = { fus: [], ali: [] }; let id = 1
    const pezzi = []
    for (const n of d.nodi) {
      if (n.nome === 'finestrini' || n.nome === 'vetri') {
        this.completa(n.geo, 0); const m = new THREE.Mesh(n.geo, n.nome === 'vetri' ? this.matVetri : this.matFin); m.castShadow = true      // senza, il sole passava dai fori dei finestrini fino sull'ala
       
        m.renderOrder = n.nome === 'vetri' ? 9 : 0; this.gruppo.add(m); continue
      }
      if (n.nome.startsWith('ventola')) {
        this.completa(n.geo, 0); const e = n.extra.perno, m = new THREE.Mesh(n.geo, this.materiali.ali)
        n.geo.translate(-e[0], -e[1], -e[2]); m.position.fromArray(e); this.ventole.push(m); this.gruppo.add(m); this.disco(n.geo, e); continue
      }
      let k = 0
      if (n.nome === 'carrello') k = CARRELLO
      else if (n.nome.startsWith('scivolo')) k = SCIVOLI
      else if (n.nome.startsWith('pz_')) {
        k = id++; this.completa(n.geo, 0)
        const perno = new THREE.Vector3().fromArray(n.extra.perno), g = n.geo.clone(); g.translate(-perno.x, -perno.y, -perno.z)
        g.computeBoundingSphere()
        const m = new THREE.Mesh(g, this.materiali[n.mat]); m.visible = false; m.frustumCulled = false
        pezzi.push({ nome: n.nome.slice(3), id: k, perno, mesh: m, raggio: g.boundingSphere.radius, t: -1, v: new THREE.Vector3(), w: new THREE.Vector3(), ordine: n.extra.ordine || 99 })
      }
      this.completa(n.geo, k, n.extra); perMat[n.mat].push(n.geo)
    }
    const im = async (nome, srgb, mat, chiavi) => {
      const i = d.nomi.indexOf(nome); if (i < 0) return
      const t = await daBlob(d.immagini[i], { srgb, ridotta, ripeti: false, aniso: ridotta ? 4 : 8 })
      for (const k of chiavi) mat[k] = t
      mat.needsUpdate = true
    }
    this.vesti = async (rid) => {
      const { fus, ali } = this.materiali
      await im('fus_colore', true, fus, ['map']); await im('fus_orm', false, fus, ['roughnessMap', 'metalnessMap']); await im('ali_colore', true, ali, ['map']); await im('ali_orm', false, ali, ['roughnessMap', 'metalnessMap'])
      if (!rid) { await im('fus_normale', false, fus, ['normalMap']); await im('ali_normale', false, ali, ['normalMap']) }
    }
    await this.vesti(ridotta)
    this.gruppo.remove(this.corpo); this.corpo.geometry.dispose()
    this.corpo = new THREE.Group()
    for (const k of ['fus', 'ali']) {
      const g = mergeGeometries(perMat[k].map(a => a)), m = new THREE.Mesh(g, this.materiali[k])
      m.castShadow = m.receiveShadow = true; m.customDepthMaterial = this.ombraMat; this.corpo.add(m); perMat[k].forEach(a => a.dispose())
    }
    this.gruppo.add(this.corpo)
    pezzi.sort((a, b) => a.ordine - b.ordine); this.pezzi = pezzi
    this.vero = true
  }
  async svale(url) {
    const b = await fetch(url).then(r => { if (!r.ok) throw new Error('svale'); return r.blob() }), t = await daBlob(b, { srgb: true, ripeti: false })
    const g = new THREE.PlaneGeometry(0.80, 0.80 * 734 / 564); for (let i = 0, u = g.attributes.uv; i < u.count; i++) u.setY(i, 1 - u.getY(i))
    const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map: t, transparent: true, alphaTest: 0.35, side: THREE.DoubleSide, toneMapped: false, depthWrite: true }))
    // accasciato di lato sul sedile di sinistra, rivolto al parabrezza
    m.position.set(-0.50, 0.66, -14.02); m.rotation.set(0.10, Math.PI + 0.42, -0.34, 'YXZ'); m.renderOrder = 1
    m.material.color.setScalar(this.u.uNotteA.value > 0 ? 0.14 : 0.8); this.capitano = m; this.gruppo.add(m)      // in penombra: di notte non deve brillare
  }

  facce(lista) {
    const c = document.createElement('canvas'); c.width = 800; c.height = 320; const x = c.getContext('2d')
    x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '118px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif'
    for (let i = 0; i < Math.min(10, lista.length); i++) {
      const f = lista[i], cx = (i % 5) * 160 + 80, cy = (i / 5 | 0) * 160 + 80
      if (f.stato === 'a') { x.fillText(f.e, cx, cy + 10) } else {
        // posto vuoto: tendina abbassata
        x.fillStyle = f.stato === 't' ? '#8d8a80' : '#6d7f86'; x.fillRect(cx - 78, cy - 78, 156, f.stato === 't' ? 156 : 70)
        x.fillStyle = 'rgba(0,0,0,.35)'; x.fillRect(cx - 78, cy + (f.stato === 't' ? 66 : -16), 156, 6)
      }
    }
    const t = new THREE.CanvasTexture(c); t.flipY = false; t.premultiplyAlpha = true; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter
    this.emoji.value.dispose(); this.emoji.value = t
  }

  // stacca il prossimo pezzo; con "subito" sparisce senza volo (ripristino)
  stacca(subito) {
    const p = this.pezzi.find(q => q.t === -1); if (!p) return null
    this.u.uVia.value[p.id] = 1; p.t = subito ? -2 : 0
    if (subito) return p
    if (p.mesh.parent == null) this.radice.add(p.mesh)
    p.mesh.visible = true
    this.gruppo.updateMatrixWorld(); p.mesh.position.copy(p.perno).applyMatrix4(this.gruppo.matrixWorld); p.mesh.quaternion.copy(this.gruppo.quaternion)
    const lato = Math.sign(p.perno.x || Math.random() - 0.5)
    p.v.set(lato * (1.5 + Math.random() * 3), 3.5 + Math.random() * 3, 3); p.w.set(3 + Math.random() * 4, (Math.random() - 0.5) * 5, (Math.random() - 0.5) * 7)
    return p
  }
  quantiPersi() { let n = 0; for (const p of this.pezzi) if (p.t !== -1) n++; return n }
  ripara() { for (const p of this.pezzi) { p.t = -1; p.mesh.visible = false; this.u.uVia.value[p.id] = 0 } }

  // a regime le pale non si distinguono: davanti alla ventola c'è un disco sfocato in rotazione
  disco(geo, e) {
    geo.computeBoundingBox(); const b = geo.boundingBox, r = Math.min(b.max.x, b.max.y) * 0.985, u = { uGiri: { value: 0 }, uAmb: this.U.uAmb, uTempo: this.U.uTempo }
    const g = new THREE.RingGeometry(r * 0.30, r, 48, 1); g.rotateY(Math.PI)
    const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, vertexShader: 'varying vec2 vQ; void main(){ vQ = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: /* glsl */`uniform float uGiri, uTempo; uniform vec3 uAmb; varying vec2 vQ; void main(){
        // pale di titanio a regime: sfocate dal giro restano due ventagli di luce fermi e un'ombra delle singole pale
        float a = atan(vQ.y, vQ.x), q = length(vQ) / ${r.toFixed(3)}; float s = pow(abs(cos(a - 1.15 + q * 0.35)), 7.0) + 0.45 * pow(abs(cos(a + 0.55 + q * 0.5)), 14.0), pale = 0.5 + 0.5 * sin(a * 24.0 + q * q * 9.0 + uTempo * 5.0);
        vec3 c = uAmb * (0.045 + 0.30 * s * mix(0.5, 1.0, q)) * (0.86 + 0.14 * pale) * mix(0.45, 1.0, smoothstep(0.30, 0.55, q)) * mix(1.0, 0.55, smoothstep(0.93, 1.0, q)); gl_FragColor = vec4(c, smoothstep(0.12, 0.8, uGiri) * 0.97);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }` }))
    m.u = u; m.position.set(e[0], e[1], e[2] + b.min.z - 0.03); m.renderOrder = 6; this.dischi.push(m); this.gruppo.add(m)
  }
  lucido(si) { const m = this.materiali.fus; m.clearcoat = si ? 1 : 0; m.needsUpdate = true }
  aggiorna(dt, S) {
    for (let i = 0; i < 2; i++) {
      const mira = i === 0 && !S.motore ? 0.06 : S.rpm
      this.giri[i] += (mira - this.giri[i]) * Math.min(1, dt * 0.9); this.angolo[i] += this.giri[i] * dt * 23
      if (this.ventole[i]) this.ventole[i].rotation.z = this.angolo[i]
      if (this.dischi[i]) { this.dischi[i].u.uGiri.value = this.giri[i]; this.dischi[i].visible = this.giri[i] > 0.12 }
    }
    for (const p of this.pezzi) {
      if (p.t < 0) continue
      p.t += dt; const m = p.mesh
      // l'aria lo strappa via: accelera all'indietro, poi cade
      p.v.z += (62 - p.v.z) * Math.min(1, dt * 1.1); p.v.y -= 9.8 * dt
      m.position.addScaledVector(p.v, dt)
      const f = Math.min(1, p.t * 2); m.rotateX(p.w.x * dt * f); m.rotateY(p.w.y * dt * f); m.rotateZ(p.w.z * dt * f)
      if (p.t > 6) { p.t = -2; m.visible = false }
    }
  }
  // solo la sagoma nera, per l'ombra a terra
  sagoma(R, rt, cam) {
    if (!this.nero) { this.nero = new THREE.ShaderMaterial({ uniforms: this.u, side: THREE.DoubleSide, depthTest: false, depthWrite: false, vertexShader: GLSL_MOSSA + 'void main(){ gl_Position = projectionMatrix * modelViewMatrix * vec4(mossa(position), 1.0); if (uVia[int(aPezzo + 0.5)] > 0.5) gl_Position = vec4(2.0, 2.0, 2.0, 1.0); }', fragmentShader: 'void main(){ gl_FragColor = vec4(1.0); }' }); this.scenaN = new THREE.Scene(); this.scenaN.matrixWorldAutoUpdate = false; this.nere = [] }
    if (!this.nere.length) for (const m of this.corpo.children) { const n = new THREE.Mesh(m.geometry, this.nero); n.frustumCulled = false; n.matrixAutoUpdate = false; n.matrixWorldAutoUpdate = false; this.nere.push(n); this.scenaN.add(n) }
    for (const n of this.nere) n.matrixWorld.copy(this.gruppo.matrixWorld)
    R.getClearColor(TMPC); const pr = R.getRenderTarget(), so = R.shadowMap.enabled; R.shadowMap.enabled = false; R.setRenderTarget(rt); R.setClearColor(0x000000, 1); R.clear(); R.render(this.scenaN, cam); R.setRenderTarget(pr); R.setClearColor(TMPC, 1); R.shadowMap.enabled = so
  }
  carrello(giu) { this.u.uVia.value[CARRELLO] = giu ? 0 : 1 }
  scivoli(si) { this.u.uVia.value[SCIVOLI] = si ? 0 : 1 }
  distruggi() {
    this.gruppo.traverse(o => { if (o.geometry) o.geometry.dispose() }); for (const p of this.pezzi) p.mesh.geometry.dispose()
    for (const m of [...Object.values(this.materiali), this.matFin, this.matVetri, this.ombraMat]) { for (const k of ['map', 'normalMap', 'roughnessMap']) if (m[k]) m[k].dispose(); m.dispose() }
    if (this.capitano) { this.capitano.material.map.dispose(); this.capitano.material.dispose() }
    this.emoji.value.dispose()
  }
}
