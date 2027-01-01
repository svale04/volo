// Scie di condensazione: due nastri continui rivolti alla camera, con bordi sfilacciati che scorrono all'indietro.
import * as THREE from 'three'
import { GLSL_CIELO } from './cielo.js'

const N = 48, LUNGA = 1400
export class Scia {
  constructor(U, tex) {
    const pos = new Float32Array((N + 1) * 4 * 3), ind = []
    for (let m = 0; m < 2; m++) for (let i = 0; i <= N; i++) for (let l = 0; l < 2; l++) { const k = (m * (N + 1) + i) * 2 + l; pos[k * 3] = m ? 1 : -1; pos[k * 3 + 1] = l ? 1 : -1; pos[k * 3 + 2] = Math.pow(i / N, 2.2) }
    for (let m = 0; m < 2; m++) for (let i = 0; i < N; i++) { const a = (m * (N + 1) + i) * 2; ind.push(a, a + 1, a + 2, a + 2, a + 1, a + 3) }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setIndex(ind)
    this.u = { uForza: { value: 1 } }
    this.mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({
      uniforms: { ...U, ...this.u, uRumori: tex.rumori }, transparent: true, depthWrite: false, side: THREE.DoubleSide,
      vertexShader: /* glsl */`uniform float uTempo; varying vec3 vP; varying vec2 vS; varying float vLato;
        void main(){ float z = position.z * ${LUNGA}.0; vec3 p = (modelMatrix * vec4(position.x * 4.9, -1.6, 9.0, 1.0)).xyz; p.z += z; p.y += sin(z * 0.011 - uTempo * 0.8) * z * 0.0022;
          float w = 0.55 + 7.5 * (1.0 - exp(-z / 260.0)); vec3 v = normalize(p - cameraPosition), s = normalize(cross(vec3(0.0, 0.0, 1.0), v));
          vS = vec2(z, position.y); vLato = position.x; vP = p + s * position.y * w; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }`,
      fragmentShader: GLSL_CIELO + /* glsl */`uniform float uTempo, uForza; uniform sampler2D uRumori; varying vec3 vP; varying vec2 vS; varying float vLato;
        void main(){ float z = vS.x - uTempo * 90.0, r = texture2D(uRumori, vec2(z / 62.0, vS.y * 0.30 + vLato * 0.3)).b, r2 = texture2D(uRumori, vec2(z / 17.0, vS.y * 0.62 - vLato * 0.2)).b;
          float bordo = smoothstep(1.0, 0.55, abs(vS.y)), e = abs(vS.y) * 1.25 + ((r - 0.5) * 0.9 + (r2 - 0.5) * 0.6) * (0.35 + abs(vS.y)), a = exp(-e * e * 3.2) * bordo * (0.62 + 0.76 * r2) * smoothstep(0.0, 26.0, vS.x) * smoothstep(${LUNGA}.0, 500.0, vS.x) * mix(0.50, 0.20, smoothstep(30.0, 420.0, vS.x)) * uForza;
          vec3 D = vP - cameraPosition; float d = length(D); D /= d; a *= smoothstep(3.0, 14.0, d); if (a < 0.004) discard;
          float cs = max(dot(D, uSole), 0.0); vec3 c = uColSole * (0.16 + 0.9 * pow(cs, 8.0)) * (0.72 + 0.28 * (1.0 - abs(vS.y))) + uAmb * 0.85;
          gl_FragColor = vec4(conAria(c, D, d), a);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    })); this.mesh.frustumCulled = false; this.mesh.renderOrder = 8; this.mesh.visible = false
  }
  distruggi() { this.mesh.geometry.dispose(); this.mesh.material.dispose() }
}
