// Terreno, mare, mare di nubi e pista. Il mondo scorre sotto l'aereo, che resta vicino all'origine.
import * as THREE from 'three'
import { GLSL_CIELO } from './cielo.js'
import { unita } from './risorse.js'
import { GLSL_OMBRA } from './pista.js'

// griglia doppia: fitta vicino, larga lontano (con un orlo che scende per nascondere la giunta)
function griglia(n, dentro, fuori) {
  const pos = [], ind = []
  const strato = (cella, buco, z) => {
    const b = pos.length / 3, m = n / 2
    for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) {
      const x = i - m, y = j - m
      const orlo = z === 0 && (i === 0 || j === 0 || i === n || j === n) ? 1 : 0
      pos.push(x, y, z + orlo * 0.5)
    }
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const x = i - m, y = j - m
      if (buco && x >= -buco && x < buco && y >= -buco && y < buco) continue
      const a = b + j * (n + 1) + i
      ind.push(a, a + n + 1, a + 1, a + 1, a + n + 1, a + n + 2)
    }
  }
  strato(dentro, 0, 0)
  strato(fuori, Math.floor((n / 2) * dentro / fuori) - 1, 1)
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pos), 3))
  g.setIndex(pos.length / 3 > 65535 ? new THREE.BufferAttribute(new Uint32Array(ind), 1) : new THREE.BufferAttribute(new Uint16Array(ind), 1))
  return g
}
const CELLE = { basso: [72, 260, 1300], medio: [128, 150, 750], alto: [176, 110, 600] }

const VERT_GRIGLIA = /* glsl */`
  uniform vec2 uScorri, uCelle; uniform float uTessera, uRilievo, uQuotaT;
  vec2 posGriglia(out float orlo){
    float fuori = step(0.9, position.z); orlo = step(0.25, position.z) * (1.0 - fuori);
    float cella = mix(uCelle.x, uCelle.y, fuori);
    vec2 snap = floor(uScorri / uCelle.y) * uCelle.y;      // le celle restano ferme sul terreno
    return position.xy * cella + snap;
  }`

export class Terra {
  constructor(U, tex, livello, uOmbra) {
    this.U = U; this.gruppo = new THREE.Group()
    this.u = {
      uTerraC: { value: unita(70, 78, 50, 255, true) }, uTerraN: { value: unita(128, 128, 60) },
      uTessera: { value: 15000 }, uRilievo: { value: 1000 }, uMareQ: { value: 0.2 }, uMare: { value: new THREE.Color() },
      uNotte: { value: 0 }, uPista: { value: new THREE.Vector4(0, 0, 0, 0) }, uSoloMare: { value: 0 },
      uCelle: { value: new THREE.Vector2() }, uOmbre: { value: 0.5 }, uQuotaT: { value: 1500 },
    }
    this.mat = new THREE.ShaderMaterial({
      uniforms: { ...U, ...this.u, ...uOmbra, uRumori: tex.rumori, uOnde: tex.onde },
      vertexShader: /* glsl */`${VERT_GRIGLIA}
        uniform sampler2D uTerraN; uniform float uMareQ, uSoloMare; uniform vec4 uPista; varying vec3 vP; varying vec2 vM; varying float vPista;
        void main(){
          float orlo; vec2 m = posGriglia(orlo); vM = m;
          float h = textureLod(uTerraN, m / uTessera, 1.0).b;
          // attorno alla pista il terreno si spiana
          vec2 dp = (m - uPista.xy) / vec2(4200.0, 6500.0); vPista = uPista.z * smoothstep(1.0, 0.55, length(dp));
                    h = mix(h, 0.0, uSoloMare);
          float y = mix(max(h - max(uMareQ, 0.0), 0.0), 0.0, vPista) * uRilievo;      // l'aeroporto è a quota zero esatta
          vec2 r = m - uScorri;
          vP = vec3(r.x, y - uQuotaT - orlo * 260.0 - dot(r, r) * 7.8e-8, r.y);
          gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0);
        }`,
      fragmentShader: GLSL_CIELO + GLSL_OMBRA + /* glsl */`
        uniform sampler2D uTerraC, uTerraN, uRumori, uOnde; uniform vec2 uScorri; uniform float uTessera, uMareQ, uNotte, uTempo, uOmbre, uSoloMare, uQuotaT; uniform vec3 uMare; uniform vec4 uPista;
        varying vec3 vP; varying vec2 vM; varying float vPista;
        void main(){
          vec3 V = vP - cameraPosition; float dist = length(V); V /= dist;
          vec2 uv = vM / uTessera;
          vec4 nh = texture2D(uTerraN, uv); vec3 alb = texture2D(uTerraC, uv).rgb;
          float h = mix(nh.b, 0.0, uSoloMare); h = mix(h, 1.0, step(0.02, vPista));
          float acqua = smoothstep(0.004, -0.004, h - uMareQ);
          float fine = texture2D(uRumori, vM / 900.0).b, largo = texture2D(uRumori, vM / 37000.0).g;
          float ombra = 1.0 - uOmbre * smoothstep(0.50, 0.66, texture2D(uRumori, vM / 21000.0 + vec2(uTempo * 0.0004, 0.0)).g);
          vec3 col;
          if (uNotte > 0.5) {
            vec3 l = alb * alb * 1.25; l = mix(l, l * 0.04, acqua);
            float tr = 0.8 + 0.4 * sin(uTempo * 5.0 + fine * 60.0);
            col = l * l * 1.9 * tr + l * 0.34 + vec3(0.0012, 0.0016, 0.0022) * (0.5 + fine);
            col += (uColSole * 0.02 + uLampo * 0.25) * (0.15 + 0.5 * nh.b) * (0.5 + fine) * 0.4;
            if (vPista > 0.0) { float e2 = texture2D(uRumori, vM / 23.0).b, e3 = texture2D(uRumori, vM / 2.7).b; col = mix(col, vec3(0.085, 0.10, 0.055) * (0.4 + 0.7 * e2 + 0.5 * e3) * (uColSole * max(uSole.y, 0.0) * 0.3183 + uAmb + uLampo * 0.35), vPista * 0.95); }
          } else {
            vec3 N = normalize(vec3(-(nh.r - 0.5) * 3.0 - (fine - 0.5) * 0.22, 1.0, -(nh.g - 0.5) * 3.0 - (fine - 0.5) * 0.22));
            vec3 erba = vec3(0.0);
            if (vPista > 0.0) { // prato dell'aeroporto: chiazze secche, falciature, fili
              float e1 = texture2D(uRumori, mat2(0.8, 0.6, -0.6, 0.8) * vM / 1730.0).g * 0.6 + texture2D(uRumori, mat2(0.6, -0.8, 0.8, 0.6) * vM / 317.0).b * 0.4, e2 = texture2D(uRumori, vM / 23.0).b, e3 = mix(texture2D(uRumori, vM / 2.7).b, 0.5, smoothstep(20.0, 180.0, dist)), fal = 0.5 + 0.5 * sin(vM.x * 0.35 + e1 * 3.0) * smoothstep(260.0, 60.0, dist);
              erba = mix(vec3(0.085, 0.118, 0.040), vec3(0.235, 0.205, 0.105), smoothstep(0.35, 0.72, e1 * 0.55 + e2 * 0.45)) * (0.55 + 0.9 * e3) * (0.86 + 0.14 * smoothstep(0.4, 0.6, fal)) * (0.75 + 0.5 * e2);
              erba = mix(erba, alb, smoothstep(0.0, 1.0, length((vM - uPista.xy) / vec2(1400.0, 3600.0)) - 0.35) * 0.9); }
            alb = mix(alb, erba, smoothstep(0.0, 0.25, vPista)); N = normalize(mix(N, vec3(0.0, 1.0, 0.0), vPista * 0.9));
            float ripido = smoothstep(0.35, 0.9, length(nh.rg - 0.5) * 3.0);      // pareti: strati di roccia, non strisce
            if (ripido > 0.01) { float st = texture2D(uRumori, vec2((vM.x + vM.y) / 700.0, (vP.y + uQuotaT) / 260.0)).b, s2 = texture2D(uRumori, vec2((vM.x - vM.y) / 2300.0, (vP.y + uQuotaT) / 900.0)).b; fine = mix(fine, st * 0.6 + s2 * 0.4, ripido * 0.85); N = normalize(N + vec3(st - 0.5, 0.0, s2 - 0.5) * ripido * 0.9); }
            float vicino = smoothstep(5000.0, 600.0, dist); if (vicino > 0.0) fine += (texture2D(uRumori, vM / 170.0).b - 0.5) * vicino * 0.8 + (texture2D(uRumori, vM / 47.0).b - 0.5) * smoothstep(1500.0, 200.0, dist) * 0.7;
            alb *= (0.62 + 0.76 * fine) * (0.82 + 0.36 * largo);
            float nl = max(dot(N, uSole), 0.0);
            vec2 om = ombraAereo(vP); col = alb * (uColSole * nl * ombra * (1.0 - om.x) * 0.3183 + uAmb * (0.55 + 0.45 * N.y) * (1.0 - om.y) + uLampo * 0.3);
          }
          if (acqua > 0.0) {
            float lon = clamp(dist / 9000.0, 0.0, 1.0);
            vec2 o1 = texture2D(uOnde, vM / 260.0 + uTempo * vec2(0.010, 0.007)).rg - 0.5, o2 = texture2D(uOnde, vM.yx / 1150.0 - uTempo * vec2(0.003, 0.004)).rg - 0.5;
            vec3 o3 = texture2D(uOnde, vM / 61.0 + uTempo * vec2(-0.02, 0.03)).rgb - 0.5;
            vec2 s = o1 * mix(0.26, 0.05, lon) + o2 * 0.16 + o3.rg * 0.20 * smoothstep(1400.0, 100.0, dist);
            vec3 N = normalize(vec3(s.x, 1.0, s.y)); float nv = max(-dot(N, V), 0.02);
            float F = 0.02 + 0.98 * pow(1.0 - nv, 5.0); F *= mix(1.0, 0.62, lon);
            vec3 R = reflect(V, N); R.y = abs(R.y) + 0.03;
            float prof = clamp((uMareQ - h) * 7.0, 0.0, 1.0); prof = mix(prof, 1.0, uSoloMare);
            vec3 fondo = mix(alb * vec3(0.35, 0.78, 0.72), uMare * 3.1416, smoothstep(0.0, 0.42, prof));
            vec3 m = fondo * (uColSole * max(uSole.y, 0.0) * ombra * (1.0 - 0.6 * ombraAereo(vP).x) * 0.3183 + uAmb) * (1.0 - 0.5 * ombraAereo(vP).y);
            vec3 H = normalize(uSole - V); float rug = mix(0.012, 0.05, lon); float nh2 = max(dot(N, H), 0.0);
            float D = rug / (3.1416 * pow(nh2 * nh2 * (rug - 1.0) + 1.0, 2.0));
            vec4 sp = specchio(vP, s * 0.10, 0.004); m = mix(m, cieloDir(normalize(R)) * 0.92 * (1.0 - sp.a) + sp.rgb, max(F, sp.a * 0.10)) + uColSole * ombra * min(D, 24.0) * 0.045 * (0.25 + F);
            float riva = smoothstep(0.10, 0.0, prof) * smoothstep(0.35, 0.65, o3.b + 0.5 + 0.1 * sin(uTempo + fine * 9.0));
            m += (uColSole * 0.10 + uAmb) * 0.55 * (riva + smoothstep(0.30, 0.42, o3.b + o1.x * 0.3) * 0.25 * smoothstep(2500.0, 300.0, dist));
            m += uLampo * 0.02;
            col = mix(col, m, acqua * (uNotte > 0.5 ? 0.55 : 1.0));
          }
          col = conAria(col, V, dist);
          gl_FragColor = vec4(col, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    })
    this.terra = new THREE.Mesh(new THREE.BufferGeometry(), this.mat); this.terra.frustumCulled = false; this.terra.renderOrder = 3
    // mare di nubi: la stessa griglia, mossa da un rumore gonfio
    this.uN = { uTessera: { value: 9000 }, uRilievo: { value: 420 }, uQuotaT: { value: 1500 }, uCelle: this.u.uCelle, uForza: { value: 1 } }
    this.matNubi = new THREE.ShaderMaterial({
      uniforms: { ...U, ...this.uN, uRumori: tex.rumori }, transparent: true, depthWrite: false,
      vertexShader: /* glsl */`${VERT_GRIGLIA}
        uniform sampler2D uRumori; varying vec3 vP; varying vec2 vM;
        float alt(vec2 m){ float a = textureLod(uRumori, m / 23000.0, 2.0).g, b = textureLod(uRumori, m / 9000.0 + 0.3, 2.0).g; return a * 0.65 + b * 0.35; }
        void main(){ float orlo; vec2 m = posGriglia(orlo); vM = m; vec2 r = m - uScorri;
          vP = vec3(r.x, (alt(m) - 0.5) * uRilievo * 2.2 - uQuotaT - orlo * 200.0 - dot(r, r) * 7.8e-8, r.y);
          gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }`,
      fragmentShader: GLSL_CIELO + /* glsl */`
        uniform sampler2D uRumori; uniform float uRilievo, uForza, uTempo; varying vec3 vP; varying vec2 vM;
        float alt(vec2 m){ return texture2D(uRumori, m / 23000.0).g * 0.58 + texture2D(uRumori, m / 9000.0 + 0.3).g * 0.30 + texture2D(uRumori, m / 2900.0).g * 0.12; }
        void main(){
          vec3 V = vP - cameraPosition; float dist = length(V); V /= dist;
          float e = 130.0 + dist * 0.012, h = alt(vM), hx = alt(vM + vec2(e, 0.0)), hz = alt(vM + vec2(0.0, e));
          vec3 N = normalize(vec3((h - hx) * uRilievo * 3.4 / e, 1.0, (h - hz) * uRilievo * 3.4 / e));
          float ho = alt(vM + uSole.xz * (420.0 + dist * 0.01));          // ombra portata dalle creste
          float om = smoothstep(0.10, -0.05, ho - h - uSole.y * 0.10);
          float nl = clamp(dot(N, uSole) * 0.86 + 0.14, 0.0, 1.0), basso = smoothstep(0.35, 0.08, uSole.y);      // sole basso: creste accese, conche blu-viola
          float cs = max(dot(V, uSole), 0.0), ao = smoothstep(0.30, 0.62, h);
          vec3 col = uColSole * 0.285 * nl * mix(0.30, 1.0, om) * (0.55 + 0.45 * ao) * (1.0 + 1.1 * pow(cs, 5.0)) * (1.0 + 0.5 * basso) + uAmb * mix(vec3(1.0), vec3(0.82, 0.94, 1.02), basso) * (0.50 + 0.55 * ao) + uLampo * 0.4 * ao;
          float a = smoothstep(0.37, 0.50, h) * uForza * (1.0 - 0.25 * exp(-dist * 0.0004));
          a *= smoothstep(60.0, 500.0, dist);
          gl_FragColor = vec4(conAria(col, V, dist), a);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    })
    this.nubi = new THREE.Mesh(this.terra.geometry, this.matNubi); this.nubi.frustumCulled = false; this.nubi.renderOrder = 6; this.nubi.visible = false
    // catena di montagne all'orizzonte (le Alpi viste dalla pianura): un nastro con il profilo preso dalla mappa delle quote
    const gc = new THREE.PlaneGeometry(1, 1, 420, 1); this.uC = { uAlpi: { value: unita(128, 128, 90) }, uQuotaT: this.u.uQuotaT }
    this.cima = new THREE.Mesh(gc, new THREE.ShaderMaterial({
      uniforms: { ...U, ...this.uC, uRumori: tex.rumori }, side: THREE.DoubleSide,
      vertexShader: /* glsl */`uniform sampler2D uRumori; uniform float uQuotaT; varying vec3 vP; varying vec2 vU; varying float vH;
        void main(){ float a = position.x * 2.5; vU = vec2(position.x * 3.0, uv.y); float r = textureLod(uRumori, vec2(position.x * 2.3, 0.21), 2.0).g * 0.55 + abs(textureLod(uRumori, vec2(position.x * 5.1, 0.63), 3.0).g - 0.5) * 1.1 + textureLod(uRumori, vec2(position.x * 3.7, 0.33), 1.0).b * 0.25;
          vH = (700.0 + 4300.0 * r) * smoothstep(0.5, 0.36, abs(position.x)); float R = 52000.0; vP = vec3(sin(a) * R, -uQuotaT - 300.0 + uv.y * vH, -cos(a) * R); gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }`,
      fragmentShader: GLSL_CIELO + /* glsl */`uniform sampler2D uRumori; varying vec3 vP; varying vec2 vU; varying float vH;
        void main(){ vec3 V = normalize(vP - cameraPosition); float alt = vU.y * vH; vec2 q = vec2(vU.x * 5.0 + alt / 21000.0, alt / 9000.0); vec2 q2 = q * 0.55 + 0.3; float a = texture2D(uRumori, q * 0.45).g * 0.55 + texture2D(uRumori, q2).b * 0.45, b = texture2D(uRumori, q * 0.45 + vec2(0.012, 0.020)).g * 0.55 + texture2D(uRumori, q2 + vec2(0.005, 0.009)).b * 0.45;
          float luce = clamp(0.45 + (a - b) * 5.0, 0.0, 1.0), neve = smoothstep(1500.0, 2300.0, alt + (a - 0.5) * 1800.0);
          vec3 c = mix(vec3(0.07, 0.075, 0.08), vec3(0.78, 0.80, 0.84), neve) * (uColSole * 0.26 * luce + uAmb * 0.9);
          gl_FragColor = vec4(conAria(c, V, 34000.0 * (1.25 - 0.55 * smoothstep(0.0, 2600.0, alt))), 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    })); this.cima.frustumCulled = false; this.cima.renderOrder = 4; this.cima.visible = false
    this.gruppo.add(this.terra, this.nubi, this.cima)
    this.livello(livello)
  }
  livello(nome) {
    const [n, a, b] = CELLE[nome]
    this.terra.geometry.dispose()
    this.terra.geometry = this.nubi.geometry = griglia(n, a, b)
    this.u.uCelle.value.set(a, b)
  }
  imposta(tr) {
    const u = this.u
    u.uTessera.value = tr.tessera; u.uRilievo.value = tr.rilievo; u.uMareQ.value = tr.livelloMare
    u.uMare.value.setRGB(tr.mare[0], tr.mare[1], tr.mare[2], THREE.LinearSRGBColorSpace); u.uNotte.value = tr.notte ? 1 : 0
    u.uOmbre.value = tr.notte ? 0 : tr.nubi.coperta * 1.15
    this.nubi.visible = !!tr.mareNubi; this.uN.uForza.value = tr.densaNubi || 1; this.uN.uRilievo.value = tr.densaNubi ? 70 : 420
  }
  // quota = altezza dell'aereo sul mare o sul fondovalle
  aggiorna(quota, quotaNubi) { this.u.uQuotaT.value = quota; this.uN.uQuotaT.value = quotaNubi }
  distruggi() {
    this.terra.geometry.dispose(); this.cima.geometry.dispose(); this.cima.material.dispose(); this.mat.dispose(); this.matNubi.dispose()
    this.u.uTerraC.value.dispose(); this.u.uTerraN.value.dispose()
  }
}
