// Terreno, mare, mare di nubi e pista. Il mondo scorre sotto l'aereo, che resta vicino all'origine.
import * as THREE from 'three'
import { GLSL_CIELO } from './cielo.js'
import { unita } from './risorse.js'
import { GLSL_OMBRA } from './pista.js'
import { GLSL_SCALO } from './scalo.js'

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
  uniform vec2 uScorri, uCelle; uniform float uRilievo, uQuotaT;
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
      uTerraC: { value: unita(70, 78, 50, 255, true) }, uTerraN: { value: unita(128, 128, 0) }, uTerraQ: { value: unita(0, 0, 0) },
      uOrig: { value: new THREE.Vector2() }, uVerso: { value: new THREE.Vector2(1, 0) }, uPartenza: { value: new THREE.Vector2(0.5, 0.5) }, uBase: { value: 0 }, uChiuso: { value: new THREE.Vector4() }, uMare: { value: new THREE.Color() },
      uNotte: { value: 0 }, uPista: { value: new THREE.Vector4(0, 0, 0, 0) }, uSoloMare: { value: 0 }, uLuccica: { value: 0 },
      uCelle: { value: new THREE.Vector2() }, uOmbre: { value: 0.5 }, uQuotaT: { value: 1500 }, uFitto: { value: 1 },
    }
    // carta vera: 40,96 km senza ripetizioni, girata secondo la rotta; oltre il bordo si specchia, già nella foschia
    const CARTA = /* glsl */`
      uniform vec2 uOrig, uVerso, uPartenza; uniform vec4 uChiuso; uniform float uBase;
      vec2 carta(vec2 m){ vec2 d = m - uOrig; vec2 u = uPartenza + vec2(uVerso.x * d.x - uVerso.y * d.y, uVerso.y * d.x + uVerso.x * d.y) / 40960.0; u.y += min(uChiuso.w, 0.0) * max(u.x - 1.0, 0.0); u.y = mix(u.y, max(u.y, 0.001), uChiuso.x); u.x = mix(u.x, min(u.x, 0.999), uChiuso.y * smoothstep(uChiuso.w - 0.01, uChiuso.w + 0.10, u.y)); return u; }      // dove il bordo è mare aperto, il mare continua
      vec2 pendenza(vec2 g, vec2 uv){ g *= 1.0 - 2.0 * mod(floor(uv), 2.0); return vec2(uVerso.x * g.x + uVerso.y * g.y, uVerso.x * g.y - uVerso.y * g.x); }`
    this.mat = new THREE.ShaderMaterial({
      uniforms: { ...U, ...this.u, ...uOmbra, uRumori: tex.rumori, uOnde: tex.onde },
      vertexShader: /* glsl */`${VERT_GRIGLIA}${CARTA}
        uniform highp sampler2D uTerraQ; uniform float uSoloMare; uniform vec4 uPista; varying vec3 vP; varying vec2 vM; varying float vPista;
        void main(){
          float orlo; vec2 m = posGriglia(orlo); vM = m; float h = textureLod(uTerraQ, carta(m), 0.0).r * 1000.0 - uBase;
          // attorno alla pista il terreno si spiana a quota zero esatta
          vec2 dp = (m - uPista.xy) / vec2(2600.0, 4600.0); vPista = uPista.z * smoothstep(1.0, 0.55, length(dp));
          float y = mix(max(h, 0.0), 0.0, max(vPista, uSoloMare));
          vec2 r = m - uScorri; vP = vec3(r.x, y - uQuotaT - orlo * 260.0 - dot(r, r) * 7.8e-8, r.y);
          gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0);
        }`,
      fragmentShader: GLSL_CIELO + GLSL_OMBRA + CARTA + 'uniform sampler2D uRumori;' + GLSL_SCALO + /* glsl */`
        uniform sampler2D uTerraC, uTerraN, uOnde; uniform float uLuccica, uNotte, uTempo, uOmbre, uSoloMare, uQuotaT, uFitto; uniform vec3 uMare; uniform vec4 uPista;
        varying vec3 vP; varying vec2 vM; varying float vPista;
        float ru(vec2 m, float l){ return texture2D(uRumori, mat2(0.8, 0.6, -0.6, 0.8) * m / l).b - 0.5; }
        void main(){
          vec3 V = vP - cameraPosition; float dist = length(V); V /= dist; vec2 uv = carta(vM), fq = max(fwidth(vM), vec2(1e-3)); if (uChiuso.z > 0.5 && uSoloMare < 0.5 && (uv.y < 0.003 || uv.y < 0.45 && abs(uv.x - 0.5) > 0.497)) discard;      // a nord le Alpi vere, a sud la pianura continua
          vec3 nh = texture2D(uTerraN, uv).rgb, alb = texture2D(uTerraC, uv).rgb; vec2 pe = pendenza((nh.rg - 0.50196) * 3.2, uv);
          float acqua = mix(smoothstep(0.10, 0.45, nh.b), 1.0, uSoloMare) * (1.0 - step(0.02, vPista)), prof = mix(smoothstep(0.5, 1.0, nh.b), 1.0, uSoloMare);
          float largo = texture2D(uRumori, vM / 37000.0).g, ombra = 1.0 - uOmbre * smoothstep(0.50, 0.66, texture2D(uRumori, vM / 21000.0 + vec2(uTempo * 0.0004, 0.0)).g);
          vec3 col = vec3(0.0);
          if (uNotte > 0.5) {
            vec3 l = alb * alb * 1.25; float tr = 0.85 + 0.3 * sin(uTempo * 5.0 + largo * 400.0 + vM.x * 0.13);
            // sotto i 10 metri la singola lampada: il chiarore si rompe in punti
            float vic = smoothstep(9000.0, 1500.0, dist) * uFitto, p = smoothstep(0.16, 0.36, ru(vM, 260.0) + 0.5 * ru(vM, 97.0)); l *= mix(1.0, 0.45 + 3.2 * p, vic);
            col = l * l * 2.6 * tr + l * 0.50 + vec3(0.0016, 0.0022, 0.0032); col += (uColSole * 0.02 + uLampo * 0.25) * 0.10 * (0.6 + 0.4 * largo);
            if (vPista > 0.0) { float e2 = texture2D(uRumori, vM / 23.0).b, e3 = texture2D(uRumori, vM / 2.7).b; col = mix(col, vec3(0.085, 0.10, 0.055) * (0.4 + 0.7 * e2 + 0.5 * e3) * (uColSole * max(uSole.y, 0.0) * 0.3183 + uAmb + uLampo * 0.35), vPista * 0.95); }
          } else if (acqua < 0.999) {
            // la foto arriva a 10 m: nitidezza dai mipmap, poi il dettaglio sotto i 10 m si inventa secondo il tipo di suolo
            // tetti e argille restano caldi ma mai rosa
            alb.r = min(alb.r, mix(alb.r, alb.g * 1.16, 0.75)); alb.b = min(alb.b, mix(alb.b, alb.g * 0.84, 0.6));
            if (uFitto > 0.5) { vec3 m2 = texture2D(uTerraC, uv, 2.2).rgb; m2.r = min(m2.r, mix(m2.r, m2.g * 1.16, 0.75)); m2.b = min(m2.b, mix(m2.b, m2.g * 0.84, 0.6)); alb = max(alb + (alb - m2) * 0.55, alb * 0.35); }
            float L = dot(alb, vec3(0.3, 0.55, 0.15)), sat = (max(alb.r, max(alb.g, alb.b)) - min(alb.r, min(alb.g, alb.b))) / max(L, 0.01), bosco = smoothstep(0.085, 0.035, L);
            float v1 = smoothstep(14000.0, 2500.0, dist), v2 = smoothstep(6500.0, 1200.0, dist) * uFitto, a = ru(vM, 610.0), b = ru(vM, 173.0), c = v2 > 0.0 ? ru(vM, 61.0) : 0.0;
            alb *= 1.0 + a * 0.30 * v1 + b * (0.34 + 0.9 * bosco) * v1 * 0.8 + c * (0.35 + 1.1 * bosco) * v2;
            float pend = smoothstep(0.12, 0.55, length(pe)), v3 = smoothstep(4200.0, 900.0, dist) * uFitto, g1 = v3 > 0.0 ? ru(vM.yx, 27.0) : 0.0, sp = smoothstep(0.05, 0.25, abs(ru(vM + pe * 300.0, 340.0)) ) ; alb *= 1.0 + g1 * (0.55 + 0.5 * pend) * v3 - 0.22 * pend * (1.0 - sp) * v1; c += g1 * 0.8 * v3;
            vec3 N = normalize(vec3(-pe.x - (b + c) * (0.16 + 0.55 * bosco + 0.45 * pend) * v1, 1.0, -pe.y - (a + b + g1 * v3) * (0.16 + 0.55 * bosco + 0.45 * pend) * v1));
            float duro = 0.0, oSc = 0.0, scalo = smoothstep(0.02, 0.30, vPista) * smoothstep(1.0, 0.72, length((vM - uPista.xy) / vec2(1500.0, 2900.0)));
            if (scalo > 0.0) { // l'aeroporto è disegnato a grandezza vera, non ingrandito dalla foto
              vec2 nS, q = vec2(vM.x - uPista.x, vM.y - uPista.y - 1100.0), oS = ombraScalo(q); vec3 su = suoloScalo(q, fq, alb, dist, nS, duro); su = mix(su, vec3(0.022, 0.032, 0.012), min(oS.y * 1.4, 0.85) * (1.0 - duro)); oSc = oS.x * 0.88 * scalo;
              float an = pow(max(dot(V, uSole), 0.0), 3.0) * (1.0 - duro); su *= 1.0 + 1.3 * an; alb = mix(alb, su, scalo); N = normalize(mix(N, vec3(-nS.x, 1.0, -nS.y), scalo)); pe *= 1.0 - scalo; duro *= scalo; }
            // il sole basso è già filtrato dall'aria: il rilievo prende ombre piene sui versanti opposti
            float nl = max(dot(N, uSole), 0.0), proprio = smoothstep(-0.02, 0.10, dot(normalize(vec3(-pe.x, 1.0, -pe.y)), uSole)); vec2 om = ombraAereo(vP);
            col = alb * (uColSole * nl * proprio * ombra * (1.0 - om.x) * (1.0 - oSc) * 0.3183 + mix(uAmb, dot(uAmb, vec3(0.3, 0.5, 0.2)) * vec3(1.0, 1.0, 1.06), 0.55) * (0.62 + 0.45 * N.y) * (1.0 - om.y) * (1.0 - 0.25 * oSc) + uLampo * 0.3);
            if (duro > 0.0) { vec3 Ra = reflect(V, vec3(0.0, 1.0, 0.0)); col += duro * (0.02 + 0.30 * pow(1.0 - max(-V.y, 0.0), 5.0)) * cieloDir(Ra) * 0.55 * (1.0 - om.y * 0.7); }
          }
          if (acqua > 0.0) {
            float lon = clamp(dist / 9000.0, 0.0, 1.0);
            vec2 o1 = texture2D(uOnde, vM / 260.0 + uTempo * vec2(0.010, 0.007)).rg - 0.5, o2 = texture2D(uOnde, vM.yx / 1150.0 - uTempo * vec2(0.003, 0.004)).rg - 0.5;
            vec3 o3 = texture2D(uOnde, vM / 61.0 + uTempo * vec2(-0.02, 0.03)).rgb - 0.5;
            float vento = texture2D(uRumori, vM / 9000.0 + uTempo * 0.0003).g;      // raffiche: chiazze lisce e increspate
            vec2 s = (o1 * mix(0.26, 0.0, smoothstep(0.0, 0.8, lon)) + o2 * mix(0.16, 0.015, smoothstep(5000.0, 22000.0, dist)) + o3.rg * 0.20 * smoothstep(1400.0, 100.0, dist)) * (0.55 + 0.9 * vento);
            // da lontano le onde non si distinguono una a una: resta una trama di creste, raffiche e strisce di vento
            float tr1 = ru(vM, 330.0) * smoothstep(16000.0, 3000.0, dist), tr2 = ru(vM.yx, 118.0) * smoothstep(7000.0, 1200.0, dist), st = texture2D(uRumori, vec2(dot(vM, vec2(0.82, 0.57)) / 900.0, dot(vM, vec2(-0.57, 0.82)) / 9500.0)).b - 0.5; s += vec2(tr1 + tr2, tr2 - tr1) * 0.16;
            float trama = 1.0 + (0.55 * tr1 + 0.5 * tr2 + 0.45 * st * smoothstep(30000.0, 6000.0, dist)) * (0.5 + vento);
            vec3 N = normalize(vec3(s.x, 1.0, s.y)); float nv = max(-dot(N, V), 0.02), F = 0.02 + 0.98 * pow(1.0 - nv, 5.0); F *= mix(1.0, 0.72, lon);
            vec3 Rf = reflect(V, N); Rf.y = abs(Rf.y) + 0.03;
            vec3 fondo = mix(alb * vec3(0.55, 1.05, 1.05) + uMare * 0.6, uMare * 3.1416, smoothstep(0.0, 0.85, prof)) * (0.85 + 0.3 * largo);
            vec3 m = fondo * (uColSole * max(uSole.y, 0.0) * ombra * (1.0 - 0.6 * ombraAereo(vP).x) * 0.3183 + uAmb) * (1.0 - 0.5 * ombraAereo(vP).y) * trama;
            vec3 H = normalize(uSole - V); float rug = mix(0.012, 0.085, lon) * (0.6 + 0.8 * vento), nh2 = max(dot(N, H), 0.0), D = rug / (3.1416 * pow(nh2 * nh2 * (rug - 1.0) + 1.0, 2.0));
            #ifdef LEGGERO
            float luSc = 0.7;
            #else
            float luSc = uLuccica > 0.0 ? 0.35 + 1.3 * pow(texture2D(uOnde, vM / 190.0 + uTempo * 0.02).b, 2.0) : 0.0;
            #endif
            vec4 sp = specchio(vP, s * 0.10, 0.004); m = mix(m, cieloDir(normalize(Rf)) * 0.92 * (1.0 - sp.a) + sp.rgb, max(F, sp.a * 0.10)) + uColSole * ombra * (min(D, 30.0) * 0.085 * (0.25 + F) + uLuccica * luSc * exp((nh2 * nh2 - 1.0) / (nh2 * nh2) / 0.045) * 0.16);
            float riva = smoothstep(0.30, 0.0, prof) * smoothstep(0.50, 0.75, acqua) * smoothstep(0.42, 0.68, o3.b + 0.5 + 0.12 * sin(uTempo * 0.7 + largo * 90.0)) * smoothstep(3200.0, 500.0, dist);
            m += (uColSole * 0.10 + uAmb) * 0.55 * (riva * 0.4 + smoothstep(0.34, 0.05, prof) * smoothstep(0.5, 0.8, acqua) * 0.10 + smoothstep(0.30, 0.42, o3.b + o1.x * 0.3) * 0.25 * smoothstep(2500.0, 300.0, dist)) + uLampo * 0.02;
            col = mix(col, m, acqua * (uNotte > 0.5 ? 0.75 : 1.0));
          }
          gl_FragColor = vec4(conAria(col, V, dist), 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    })
    this.terra = new THREE.Mesh(new THREE.BufferGeometry(), this.mat); this.terra.frustumCulled = false; this.terra.renderOrder = 3
    // mare di nubi: la stessa griglia, mossa da un rumore gonfio
    this.uN = { uRilievo: { value: 420 }, uQuotaT: { value: 1500 }, uCelle: this.u.uCelle, uForza: { value: 1 } }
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
        // cime a cavolfiore: il rumore ripiegato fa cupole tonde e solchi stretti, a tre scale
        float cupole(vec2 m){ return 1.0 - abs(texture2D(uRumori, m).g * 2.0 - 1.0); }
        float alt(vec2 m){ float g = texture2D(uRumori, m / 23000.0).g * 0.58 + texture2D(uRumori, m / 9000.0 + 0.3).g * 0.30; return g + 0.12 * 0.5 + (cupole(m / 4300.0) - 0.62) * 0.11 + (cupole(m / 1500.0 + 0.2) - 0.62) * 0.028 + (cupole(m / 560.0 + 0.7) - 0.62) * 0.008; }
        void main(){
          vec3 V = vP - cameraPosition; float dist = length(V); V /= dist;
          float e = 90.0 + dist * 0.012, h = alt(vM), hx = alt(vM + vec2(e, 0.0)), hz = alt(vM + vec2(0.0, e));
          vec3 N = normalize(vec3((h - hx) * uRilievo * 3.4 / e, 1.0, (h - hz) * uRilievo * 3.4 / e));
          float ho = alt(vM + uSole.xz * (420.0 + dist * 0.01));          // ombra portata dalle creste
          float om = smoothstep(0.10, -0.05, ho - h - uSole.y * 0.10);
          float nl = clamp(dot(N, uSole) * 0.70 + 0.30, 0.0, 1.0), basso = smoothstep(0.35, 0.08, uSole.y);      // sole basso: creste accese, conche blu-viola
          float cs = max(dot(V, uSole), 0.0), ao = smoothstep(0.30, 0.62, h);
          vec3 col = uColSole * 0.285 * nl * mix(0.45, 1.0, om) * (0.55 + 0.45 * ao) * (1.0 + 1.1 * pow(cs, 5.0)) * (1.0 + 0.5 * basso) + uAmb * mix(vec3(1.0), vec3(0.82, 0.94, 1.02), basso) * (0.50 + 0.55 * ao) + uLampo * 0.4 * ao;
          float a = smoothstep(0.37, 0.50, h) * uForza * (1.0 - 0.25 * exp(-dist * 0.0004));
          a *= smoothstep(60.0, 500.0, dist);
          gl_FragColor = vec4(conAria(col, V, dist), a);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    })
    this.nubi = new THREE.Mesh(this.terra.geometry, this.matNubi); this.nubi.frustumCulled = false; this.nubi.renderOrder = 6; this.nubi.visible = false
    // Alpi vere oltre il ritaglio: quote Copernicus a 250 m su 160 x 110 km; il colore nasce da quota, pendenza e rumore
    this.uC = { uAlpi: { value: unita(0, 0, 0) } }
    this.cima = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.ShaderMaterial({
      uniforms: { ...U, ...this.u, ...this.uC, uRumori: tex.rumori },
      vertexShader: /* glsl */`uniform highp sampler2D uAlpi; uniform vec2 uScorri; uniform float uQuotaT; ${CARTA} varying vec3 vP; varying vec2 vG; varying float vH;
        void main(){ vG = position.xy; vec2 q = vec2(vG.x * 160000.0 - 90000.0, vG.y * 110000.0 - 85000.0), d = (q / 40960.0 + 0.5 - uPartenza) * 40960.0;
          vec2 m = uOrig + vec2(uVerso.x * d.x + uVerso.y * d.y, uVerso.x * d.y - uVerso.y * d.x), r = m - uScorri; vH = textureLod(uAlpi, vG, 0.0).r * 1000.0;
          // sotto il ritaglio vero la maglia grossa si nasconde
          vec2 b = abs(q) / 20480.0; float dentro = max(1.0 - smoothstep(0.93, 1.0, max(b.x, b.y)), smoothstep(-2600.0, -1900.0, q.y));
          vP = vec3(r.x, vH - uBase - uQuotaT - dot(r, r) * 7.8e-8 - dentro * 900.0, r.y); gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }`,
      fragmentShader: GLSL_CIELO + /* glsl */`uniform sampler2D uAlpi, uRumori; uniform vec2 uVerso; varying vec3 vP; varying vec2 vG; varying float vH;
        float q(vec2 o){ return texture2D(uAlpi, vG + o / vec2(640.0, 440.0)).r * 1000.0; }
        void main(){
          vec2 g = vec2(q(vec2(1.0, 0.0)) - q(vec2(-1.0, 0.0)), q(vec2(0.0, 1.0)) - q(vec2(0.0, -1.0))) / 500.0; float r1 = texture2D(uRumori, vG * vec2(61.0, 42.0)).b - 0.5, r2 = texture2D(uRumori, vG.yx * vec2(97.0, 141.0)).b - 0.5;
          g += vec2(r1 + r2 * 0.6, r2 - r1 * 0.6) * (0.25 + 0.5 * smoothstep(0.3, 1.0, length(g))); vec3 N = normalize(vec3(-(uVerso.x * g.x + uVerso.y * g.y), 1.0, -(uVerso.x * g.y - uVerso.y * g.x)));
          float p = length(g), h = vH + (r1 + r2) * 420.0;
          vec3 c = mix(vec3(0.030, 0.050, 0.022), vec3(0.105, 0.110, 0.050), smoothstep(1500.0, 2050.0, h)); c = mix(c, vec3(0.170, 0.155, 0.135) * (0.8 + 0.8 * (r1 + 0.5)), max(smoothstep(2250.0, 2700.0, h), smoothstep(0.75, 1.15, p)));
          c = mix(c, vec3(0.70, 0.73, 0.78), smoothstep(2950.0, 3350.0, h) * smoothstep(1.25, 0.70, p));      // estate: solo ghiacciai e nevai alti
          vec3 V = vP - cameraPosition; float dist = length(V); V /= dist;
          vec3 col = c * (uColSole * max(dot(N, uSole), 0.0) * 0.3183 + uAmb * (0.6 + 0.4 * N.y));
          gl_FragColor = vec4(conAria(col, V, dist * 0.62), 1.0);      // mattina tersa: le cime restano leggibili
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    })); this.cima.frustumCulled = false; this.cima.renderOrder = 4; this.cima.visible = false
    this.gruppo.add(this.terra, this.nubi, this.cima)
    this.livello(livello)
  }
  livello(nome) {
    const lg = nome === 'basso'; if (!!this.mat.defines.LEGGERO !== lg) { if (lg) this.mat.defines.LEGGERO = 1; else delete this.mat.defines.LEGGERO; this.mat.needsUpdate = true }
    const [n, a, b] = CELLE[nome]
    this.terra.geometry.dispose()
    this.terra.geometry = this.nubi.geometry = griglia(n, a, b)
    this.u.uCelle.value.set(a, b)
  }
  imposta(tr) {
    const u = this.u
    const a = tr.rotta * Math.PI / 180; u.uVerso.value.set(Math.cos(a), Math.sin(a)); u.uPartenza.value.set(tr.parte[0], tr.parte[1]); u.uBase.value = tr.base; u.uChiuso.value.fromArray(tr.chiuso || [0, 0, 0, 0]); u.uOrig.value.copy(this.U.uScorri.value)
    u.uMare.value.setRGB(tr.mare[0], tr.mare[1], tr.mare[2], THREE.LinearSRGBColorSpace); u.uNotte.value = tr.notte ? 1 : 0; u.uLuccica.value = tr.luccica || 0
    u.uOmbre.value = tr.notte ? 0 : tr.nubi.coperta * 1.15
    this.nubi.visible = !!tr.mareNubi; this.uN.uForza.value = tr.densaNubi || 1; this.uN.uRilievo.value = tr.densaNubi ? 70 : 420
  }
  maglia(n) { // maglia regolare delle Alpi, n celle per lato lungo
    const m = Math.round(n * 0.6875), p = new Float32Array((n + 1) * (m + 1) * 3), d = new Uint32Array(n * m * 6); let a = 0
    for (let j = 0; j <= m; j++) for (let i = 0; i <= n; i++) { p[a++] = i / n; p[a++] = j / m; p[a++] = 0 } a = 0
    for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { const k = j * (n + 1) + i; d[a++] = k; d[a++] = k + n + 1; d[a++] = k + 1; d[a++] = k + 1; d[a++] = k + n + 1; d[a++] = k + n + 2 }
    this.cima.geometry.dispose(); const g = this.cima.geometry = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setIndex(new THREE.BufferAttribute(d, 1))
  }
  // ancora la carta al mondo: il punto "qui" della mappa va nel punto (x, z), con la prua data
  ancora(x, z, qui, rotta, base = 0) { this.u.uBase.value = base; const a = rotta * Math.PI / 180; this.u.uVerso.value.set(Math.cos(a), Math.sin(a)); this.u.uPartenza.value.set(qui[0], qui[1]); this.u.uOrig.value.set(x, z) }
  // quota = altezza dell'aereo sul mare o sul fondovalle
  aggiorna(quota, quotaNubi) { this.u.uQuotaT.value = quota; this.uN.uQuotaT.value = quotaNubi }
  distruggi() {
    this.terra.geometry.dispose(); this.cima.geometry.dispose(); this.cima.material.dispose(); this.uC.uAlpi.value.dispose(); this.mat.dispose(); this.matNubi.dispose()
    for (const k of ['uTerraC', 'uTerraN', 'uTerraQ']) this.u[k].value.dispose()
  }
}
