// Scena 3D di "Volo Svale 104". Interfaccia descritta in SPEC.md.
import * as THREE from 'three'
import { Lente } from './lente.js'
import { TRATTE } from './tratte.js'
import { calcolaCielo, creaCielo, GLSL_CIELO } from './cielo.js'
import { Magazzino, unita } from './risorse.js'
import { Terra } from './terra.js'
import { Nuvole } from './nuvole.js'
import { Aereo } from './aereo.js'
import { Particelle, Tempesta, FUMO, FUOCO, VAPORE, SCINTILLA } from './effetti.js'
import { Regia } from './regia.js'
import { Pista, Ostacolo } from './pista.js'
import { Specchio } from './specchio.js'
import { Dopo } from './dopo.js'
import { NubiVolume } from './volume.js'
import { Scia } from './scia.js'
import { Governo, LIVELLI } from './governo.js'

// Curva da pellicola: contrasto pieno, tinte che non virano al giallo, ombre fredde e luci calde
THREE.ShaderChunk.tonemapping_pars_fragment = THREE.ShaderChunk.tonemapping_pars_fragment.replace('vec3 CustomToneMapping( vec3 color ) { return color; }', /* glsl */`
vec3 pellicola(vec3 x){ x *= 0.72; return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0); }
vec3 CustomToneMapping(vec3 color){
  vec3 c = max(color * toneMappingExposure, 0.0); float m = max(c.r, max(c.g, max(c.b, 1e-4)));
  vec3 o = mix(pellicola(c), c / m * pellicola(vec3(m)).x, 0.42); float l = dot(o, vec3(0.2126, 0.7152, 0.0722));
  o = mix(vec3(l), o, 1.10); o *= mix(vec3(0.955, 1.005, 1.045), vec3(1.0), smoothstep(0.02, 0.45, l));
  return clamp(o, 0.0, 1.0);
}`)

const lim = (x, a, b) => Math.min(b, Math.max(a, x))
const ciclo = (x) => x - Math.floor(x)
// quota dell'aereo sul terreno, da "sta cadendo" a "tutto bene", e quota delle nuvole
const QUOTE = [[1900, 3200, 2300], [1750, 2500, 2650], [3300, 4100, 3300], [1900, 2900, 2450], [1900, 3100, 2000]]

export async function creaScena({ canvas, qualita = 'auto', base = 'assets/volo/', onLivello = () => {}, debug = null }) {
  const gl = canvas.getContext('webgl2', { antialias: true, alpha: false, depth: true, stencil: false, powerPreference: 'high-performance', preserveDrawingBuffer: !!(debug && debug.foto) })
  if (!gl) throw new Error('WebGL 2 non disponibile')
  const R = new THREE.WebGLRenderer({ canvas, context: gl, antialias: true })
  R.outputColorSpace = THREE.SRGBColorSpace; R.toneMapping = debug && debug.toni ? THREE[debug.toni] : THREE.CustomToneMapping; R.shadowMap.type = THREE.PCFShadowMap; R.info.autoReset = false
  R.setClearColor(0x8899aa)
  if (!(debug && debug.controlli)) R.debug.checkShaderErrors = false
  const scena = new THREE.Scene(), cam = new THREE.PerspectiveCamera(40, 16 / 9, 0.5, 140000)
  const mag = new Magazzino(base)

  const U = {
    uLut: { value: unita(120, 150, 190) }, uSole: { value: new THREE.Vector3(0, 1, 0) }, uSoleH: { value: new THREE.Vector2(0, -1) }, uColSole: { value: new THREE.Color(1, 1, 1) },
    uAmb: { value: new THREE.Color(1, 1, 1) }, uNeb: { value: new THREE.Vector3() }, uLampo: { value: new THREE.Color(0, 0, 0) }, uTempo: { value: 0 }, uScorri: { value: new THREE.Vector2() },
  }
  const tex = { rumori: { value: unita(128, 110, 128) }, onde: { value: unita(128, 128, 128) }, nubi: { value: unita(0, 0, 0) } }

  // sagoma dell'aereo vista dal sole: proiettata a terra dà l'ombra, a tutti i livelli
  const sagoma = new THREE.WebGLRenderTarget(512, 512, { depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter }), uOmbra = { uSagoma: { value: sagoma.texture }, uSagomaM: { value: new THREE.Matrix4() }, uSagomaK: { value: 0 }, uSagomaR: { value: 1 }, uSpec: { value: null }, uSpecM: { value: new THREE.Matrix4() }, uSpecK: { value: 0 }, uBagnato: { value: 0 }, uScalo: { value: unita(0, 0, 0) } }
  const specchio = new Specchio(uOmbra)
  const camOmbra = new THREE.OrthographicCamera(-25, 25, 25, -25, 1, 400)
  const cielo = creaCielo(U, tex); scena.add(cielo)
  const terra = new Terra(U, tex, 'basso', uOmbra); scena.add(terra.gruppo)
  const nuvole = new Nuvole(U, tex); scena.add(nuvole.mesh)
  const aereo = new Aereo(U, tex); aereo.radice = scena; scena.add(aereo.gruppo)
  const parti = new Particelle(U, tex); scena.add(parti.mesh)
  const tempesta = new Tempesta(U); scena.add(tempesta.pioggia, tempesta.saetta)
  const pista = new Pista(U, tex, uOmbra); scena.add(pista.gruppo)
  const ostacolo = new Ostacolo(U, tex); scena.add(ostacolo.gruppo)
  const scia = new Scia(U, tex); aereo.gruppo.add(scia.mesh); const volume = new NubiVolume(U, R, debug && debug.cine); scena.add(volume.quadro)
  const regia = new Regia(cam), lente = new Lente(R, !!(debug && debug.cine)), dopo = new Dopo(R)

  const luce = new THREE.DirectionalLight(0xffffff, 1); scena.add(luce, luce.target)
  luce.shadow.mapSize.set(1024, 1024); const oc = luce.shadow.camera; oc.left = oc.bottom = -24; oc.right = oc.top = 24; oc.near = 10; oc.far = 130; luce.shadow.bias = -0.0006; luce.shadow.normalBias = 0.05
  const riempi = new THREE.HemisphereLight(0xffffff, 0x404040, 0); scena.add(riempi)

  // velo bianco: l'aereo dentro una nuvola. Copre anche i cambi di tratta.
  const uVelo = { uA: { value: 0 }, uC: { value: new THREE.Color(1, 1, 1) }, uTv: { value: 0 }, uRumori: tex.rumori, uColSole: U.uColSole, uAmb: U.uAmb }
  const velo = new THREE.Mesh(cielo.geometry, new THREE.ShaderMaterial({
    uniforms: uVelo, transparent: true, depthTest: false, depthWrite: false, vertexShader: 'varying vec2 vU; void main(){ vU = position.xy; gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: /* glsl */`uniform float uA, uTv; uniform vec3 uC, uColSole, uAmb; uniform sampler2D uRumori; varying vec2 vU; void main(){
      // vapore che ci corre incontro: tre strati che si allargano dal punto di fuga
      float n = 0.0, m = 0.0; for (int i = 0; i < 3; i++) { float f = fract(uTv * 0.75 + float(i) / 3.0), p = 1.0 - abs(f * 2.0 - 1.0); vec2 q = (vU * vec2(1.78, 1.0) - vec2(0.15, 0.1)) * mix(0.17, 0.035, f) + float(i) * 0.37; n += p * texture2D(uRumori, q).g; m += p * texture2D(uRumori, q + vec2(0.012, 0.02)).g; }
      n /= 1.5; m /= 1.5; vec3 c = uC * (0.98 + 0.14 * vU.y + 0.42 * (n - 0.45)) + uColSole * 0.05 * clamp((n - m) * 3.0, -0.4, 0.8);
      c = mix(vec3(dot(c, vec3(0.333))), c, 0.45) * 1.5;      // dentro la nuvola è chiaro e quasi senza colore
      gl_FragColor = vec4(max(c, uAmb * 0.3), smoothstep(0.0, 1.0, uA * 2.1 - 1.1 * (1.0 - smoothstep(0.30, 0.66, n)) * (1.0 - uA)));
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`,
  })); velo.frustumCulled = false; velo.renderOrder = 100; velo.visible = false; scena.add(velo)

  // ambiente per i riflessi dell'aereo: cielo, mare di foschia, terra
  const pm = new THREE.PMREMGenerator(R); let envRT = null
  const ambScena = new THREE.Scene(), ambMat = new THREE.ShaderMaterial({
    side: THREE.BackSide, uniforms: { ...U, uTerraCol: { value: new THREE.Color() }, uTerraC: terra.u.uTerraC, uQui: terra.u.uPartenza, uRumori: tex.rumori, uCop: { value: 0.5 }, uNt: { value: 0 } },
    vertexShader: 'varying vec3 vD; void main(){ vD = position; gl_Position = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.0); }',
    fragmentShader: GLSL_CIELO + /* glsl */`uniform vec3 uTerraCol; uniform vec2 uQui; uniform sampler2D uTerraC, uRumori; uniform float uCop, uNt; varying vec3 vD; void main(){ vec3 d = normalize(vD);
      // nella luce d'ambiente ci sono anche le nuvole e il terreno vero della tratta: i riflessi sulla lamiera diventano credibili
      vec3 c = cieloDir(d); float cs = max(dot(d, uSole), 0.0); c += uColSole * (pow(cs, 60.0) * 0.02 + pow(cs, 900.0) * 1.5);
      if (d.y > 0.0) { vec2 q = d.xz / (d.y + 0.22) * 0.16; float n = texture2D(uRumori, q).g * 0.65 + texture2D(uRumori, q * 3.1).b * 0.35, k = smoothstep(0.70 - uCop * 0.35, 0.84 - uCop * 0.25, n) * smoothstep(0.0, 0.10, d.y) * (1.0 - 0.5 * d.y); c = mix(c, uColSole * (0.10 + 0.16 * smoothstep(0.5, 0.8, n) + 0.25 * pow(cs, 6.0)) + uAmb * 0.8, k * 0.85); }
      vec3 ter = uTerraCol; if (uNt < 0.5 && d.y < -0.02) { vec3 t = textureLod(uTerraC, uQui + d.xz / -d.y * 0.075, 3.5).rgb; ter = t * (uColSole * max(uSole.y, 0.05) * 0.3183 + uAmb); }
      c = mix(c, mix(cieloDir(vec3(d.x, 0.02, d.z)), ter, smoothstep(0.0, 0.5, -d.y)), smoothstep(0.03, -0.03, d.y)); gl_FragColor = vec4(c, 1.0); }`,
  })
  const ambPalla = new THREE.Mesh(new THREE.SphereGeometry(10, 24, 16), ambMat); ambScena.add(ambPalla)

  // ---- stato ----
  const S = { fase: 'lobby', quota: 0.7, danno: 0, motore: true, emergenza: null, allinea: 0, avvicina: 0, rollio: 0, rpm: 1, scossa: 0, sequenza: null, suolo: null, t: 0, seqT: 0 }
  const L = { q: 0.7, danno: 0, roll: 0, rollV: 0, pitch: 0, alt: 1500, allinea: 0, avv: 0, salita: 0, spinta: 0, emT: 0, emPrima: null, vel: 190, pz: 0, fumoR: 0, fuocoR: 0, lampT: 4, veloT: -1, veloDur: 1, veloFa: null, passaT: 14, distPista: 0, ruote: false }
  let tr = -1, trChiesta = 0, cielora = null, vivo = true, attivo = true, perso = false, raf = 0, prima = 0, livello = 'basso', scala = 1, larghezza = 0, altezza = 0, pronto = false, mare = false
  const euler = new THREE.Euler(0, 0, 0, 'YXZ'), tmp = new THREE.Vector3(), tmp2 = new THREE.Vector3(), terraMedia = new THREE.Color(), corrente = {}

  const colori = { bari: [0.13, 0.12, 0.08], foggia: [0.16, 0.13, 0.08], gransasso: [0.10, 0.10, 0.07], romagna: [0.02, 0.018, 0.015], milano: [0.08, 0.10, 0.06] }
  const nomiTerra = { c: '', }

  function applicaTratta(i) {
    const T = TRATTE[i]; tr = i; Object.assign(corrente, T)
    const c = calcolaCielo(T); if (cielora) cielora.lut.dispose(); cielora = c
    U.uLut.value = c.lut; U.uSole.value.copy(c.sole); U.uSoleH.value.set(c.sole.x, c.sole.z).normalize(); if (T.notte) { c.coloreSole.r *= 0.56; c.coloreSole.g *= 0.74; c.coloreSole.b *= 1.12 } U.uColSole.value.copy(c.coloreSole);      // di notte la chiave è la luna
    U.uAmb.value.copy(c.ambiente); U.uNeb.value.fromArray(T.neb)
    R.toneMappingExposure = T.esposizione; lente.tinta(T.tinta)
    luce.color.copy(c.coloreSole); luce.intensity = 1
    const k = colori[T.terra]; terraMedia.setRGB(k[0], k[1], k[2], THREE.LinearSRGBColorSpace)
    const lum = Math.max(c.sole.y, 0.05)
    ambMat.uniforms.uTerraCol.value.setRGB(k[0] * (c.coloreSole.r * lum / Math.PI + c.ambiente.r), k[1] * (c.coloreSole.g * lum / Math.PI + c.ambiente.g), k[2] * (c.coloreSole.b * lum / Math.PI + c.ambiente.b), THREE.LinearSRGBColorSpace)
    // schiarita discreta: l'aereo deve sempre staccare dal fondo
    riempi.color.copy(c.ambiente); if (T.sole[0] < 12) { riempi.color.r *= 0.74; riempi.color.g *= 0.95; riempi.color.b *= 1.14 } riempi.groundColor.copy(ambMat.uniforms.uTerraCol.value); riempi.intensity = Math.PI * (T.notte ? 0.24 : 0.45)
    cielo.material.uniforms.uCirri.value = T.cirri
    uVelo.uC.value.copy(c.ambiente).multiplyScalar(0.9).lerp(tmpC.copy(c.coloreSole).multiplyScalar(0.10), 0.5)
    terra.imposta(T); terra.cima.visible = !!(T.cime && terra.alpiPronte); nuvole.semina(T, livello); volume.imposta(T); L.nebbia = T.nebbia || 0; tempesta.pioggia.visible = !!T.pioggia
    aereo.u.uNotteA.value = T.notte ? 0.16 : 0; if (aereo.capitano) aereo.capitano.material.color.setScalar(T.notte ? 0.14 : 0.8); aereo.uF.uAcceso.value = (T.notte ? 1.9 : 0.20) / T.esposizione; aereo.uF.uCabina.value.setRGB(1, 0.72, 0.40).multiplyScalar(T.notte ? 2.4 : 1)
    if (nomiTerra.c !== nomeTerra(i)) caricaTerra(i)
    ambMat.uniforms.uCop.value = T.mareNubi > 1000 ? 0.15 : T.nubi.coperta; ambMat.uniforms.uNt.value = T.notte ? 1 : 0; uOmbra.uBagnato.value = T.bagnato || 0; rifaiAmbiente()
  }
  const nomeTerra = i => TRATTE[i].terra + (ridotte() ? '_p' : '')
  // le mappe si leggono e si decodificano prima del cambio; la tratta dopo arriva in anticipo nella cache
  let pacco = null
  let alpi = null      // arrivano insieme alla mappa di Milano, così non spuntano a volo iniziato
  const leggiAlpi = () => alpi || (alpi = mag.quota('alpi_q.webp', -60, 5000).then(t => { if (!vivo) return t.dispose(); terra.maglia(ridotte() ? 160 : 320); const v = terra.uC.uAlpi.value; terra.uC.uAlpi.value = t; v.dispose(); terra.alpiPronte = true; terra.cima.visible = !!corrente.cime }).catch(e => { alpi = null; console.warn('scena: mancano le Alpi,', e.message) }))
  function leggiTerra(i) {
    const T = TRATTE[i], nome = nomeTerra(i); if (pacco && pacco.nome === nome) return pacco.p
    const c = { value: null }, n = { value: null }, q = { value: null }, op = { ripeti: 'specchio' }
    const p = Promise.all([mag.in(c, `sat_${nome}.webp`, { ...op, srgb: !T.notte, aniso: ridotte() ? 4 : 12 }), mag.in(n, `sat_${T.terra}_n.webp`, { ...op, ridotta: ridotte(), aniso: 4 }), mag.quota(`sat_${T.terra}_q.webp`, -60, 5000).then(t => { q.value = t }).catch(e => console.warn('scena: manca la quota,', e.message)), T.cime && leggiAlpi()]).then(() => { const d = { c, n, q }; if (pacco && pacco.nome === nome) pacco.dati = d; return d })
    pacco = { nome, p, dati: null }; return p
  }
  const neutro = i => { const k = colori[TRATTE[i].terra].map(v => Math.round(255 * Math.pow(v, 0.4545))); return { c: { value: unita(k[0], k[1], k[2], 255, !TRATTE[i].notte) }, n: { value: unita(128, 128, 0) }, q: { value: unita(0, 0, 0) } } }
  // ciò che manca diventa terreno neutro: la mappa precedente non resta mai
  function metti(d, i) {
    const r = neutro(i), intera = d && d.c.value && d.q.value
    for (const [k, c] of [['uTerraC', 'c'], ['uTerraN', 'n'], ['uTerraQ', 'q']]) { const v = intera && d[c].value || r[c].value; if (v !== r[c].value) r[c].value.dispose(); const v0 = terra.u[k].value; if (v0 !== v) { terra.u[k].value = v; if (v0) v0.dispose() } }
    nomiTerra.vista = intera ? TRATTE[i].terra : 'neutra'; return intera
  }
  async function caricaTerra(i) {
    const nome = nomeTerra(i), vecchia = nomiTerra.terra; nomiTerra.c = nome; nomiTerra.terra = TRATTE[i].terra; const attesa = leggiTerra(i)
    // mai la luce di una tratta sulla mappa di un'altra: se è pronta si cambia subito, altrimenti terreno neutro finché arriva
    if (pacco.dati) metti(pacco.dati, i); else if (vecchia && vecchia !== nomiTerra.terra) metti(null, i)
    const d = await attesa
    if (!vivo) { for (const v of [d.c, d.n, d.q]) if (v.value) v.value.dispose(); return }
    if (tr !== i || nomiTerra.c !== nome) return
    if (!metti(d, i)) { pacco = null; setTimeout(() => { if (vivo && tr === i) caricaTerra(i) }, 12000) }      // rete ballerina: si riprova
    terra.u.uFitto.value = ridotte() ? 0 : 1; rifaiAmbiente()
    const j = (i + 1) % 5; for (const f of [`sat_${nomeTerra(j)}.webp`, `sat_${TRATTE[j].terra}_n.webp`, `sat_${TRATTE[j].terra}_q.webp`, ...(TRATTE[j].cime ? ['alpi_q.webp'] : [])]) mag.scarica(f).catch(() => {})
  }
  function rifaiAmbiente() { const vecchio = envRT; envRT = pm.fromScene(ambScena, 0, 0.1, 50); scena.environment = envRT.texture; if (vecchio) vecchio.dispose() }
  const tmpC = new THREE.Color()
  const ridotte = () => livello === 'basso'

  // attraversa una nuvola; a metà, quando non si vede niente, esegue "fa"
  function nuvolaDavanti(durata, fa, piena = 1) { if (L.veloFa) { const g = L.veloFa; L.veloFa = null; g() } L.veloT = 0; L.veloDur = durata * 1.7; L.veloFa = fa || null; L.veloMax = piena }

  // ---- livelli ----
  function configura(nome) {
    livello = nome; const Q = LIVELLI[nome]
    if (aereo.materiali.fus) aereo.lucido(nome !== 'basso')
    const lato = debug && debug.cine ? 4096 : nome === 'alto' ? 2048 : 1024; if (luce.shadow.mapSize.x !== lato) { luce.shadow.mapSize.set(lato, lato); if (luce.shadow.map) { luce.shadow.map.dispose(); luce.shadow.map = null } } luce.shadow.radius = nome === 'alto' ? 2.6 : 1.8
    luce.castShadow = Q.ombre; R.shadowMap.enabled = Q.ombre
    terra.livello(nome); pista.scalo.livello(nome); parti.limite = Q.particelle; volume.attiva(nome === 'alto')
    if (tr >= 0) nuvole.semina(TRATTE[tr], nome)
    regia.larga = 1; ridimensiona()
  }
  async function arricchisci(nome) { // texture piene quando si sale
    if (nome === 'basso' || nomiTerra.pieno) return
    nomiTerra.pieno = true; livello = nome; await caricaTerra(tr)
    if (aereo.vesti) await aereo.vesti(false).catch(() => {})
  }
  // compila prima di mostrare; senza l'estensione si compila subito, senza avvisi
  const parallelo = gl.getExtension('KHR_parallel_shader_compile')
  const compila = () => parallelo ? R.compileAsync(scena, cam) : Promise.resolve(R.compile(scena, cam))
  const governo = new Governo({ scegli: qualita, async cambia(nome) { if (nome !== 'basso') { await arricchisci(nome); if (nome === 'alto') await volume.prepara(mag) } if (!vivo) return; configura(nome); try { await compila() } catch (e) { /* si compila al volo */ } onLivello(nome) }, scala(s) { scala = s; ridimensiona() }, inVolo: () => S.fase === 'volo' || S.fase === 'atterraggio', troppo() { onLivello('lento') } })

  function ridimensiona() {
    const w = canvas.clientWidth || canvas.width || 1280, h = canvas.clientHeight || canvas.height || 720, Q = debug && debug.cine ? { righe: 1440 } : LIVELLI[livello]
    const dpr = Math.min(window.devicePixelRatio || 1, 2), k = Math.min(dpr, Q.righe / h, Q.righe * 16 / 9 / w * 1.1) * scala
    const W = Math.max(64, Math.round(w * k)), H = Math.max(36, Math.round(h * k))
    if (W === larghezza && H === altezza) return
    larghezza = W; altezza = H; R.setPixelRatio(1); R.setSize(W, H, false)
    cam.aspect = w / h; regia.larga = Math.max(1, 1.45 / cam.aspect); regia.cambia = true; volume.misura(W, H); if (livello !== 'basso') { lente.misura(W, H, livello); dopo.misura(W, H, livello) } specchio.misura(W, H, livello === 'alto' ? 0.5 : livello === 'medio' ? 0.3 : 0)
  }

  // ---- eventi ----
  const ORDINE_RIPRESE_PEZZO = ['ala', 'motore', 'coda', 'inseguimento']
  function evento(nome) {
    if (perso || !vivo) return
    if (nome === 'ok') { L.spinta = Math.min(1.4, L.spinta + 1); regia.ok() }
    else if (nome === 'errore') { regia.scossa(0.55); L.spinta = Math.max(-1, L.spinta - 0.7); L.rollV += (Math.random() - 0.5) * 0.5 }
    else if (nome === 'pezzo') {
      const p = aereo.stacca(); regia.scossa(1.1); L.rollV += (Math.random() < 0.5 ? -1 : 1) * 0.55
      if (p) { const q = p.mesh.position; for (let i = 0; i < 12; i++) parti.nasci(SCINTILLA, q.x, q.y, q.z, (Math.random() - 0.5) * 9, 2 + Math.random() * 7, 18 + Math.random() * 30, 0.10, 0.03, 0.5 + Math.random() * 0.6, 1)
        for (let i = 0; i < 5; i++) parti.nasci(FUMO, q.x, q.y, q.z, (Math.random() - 0.5) * 3, Math.random() * 2, 25 + Math.random() * 20, 0.5, 3.5, 0.9, 0.5, 0.35, 0.33, 0.31)
        if (!S.sequenza && !S.emergenza) regia.taglia(p.perno.z > 8 ? 'coda' : p.perno.x < -1 ? (p.perno.z < -6 ? 'davanti' : 'ala') : 'inseguimento', true) }
    } else if (nome === 'fulmine') { if (tr === 3 || corrente.pioggia) tempesta.colpo(cam.position, L.alt, regia.m); else tempesta.colpo(cam.position, L.alt, regia.m); regia.scossa(0.3) }
    else if (nome === 'salto') { ostacolo.paracadute(aereo.gruppo.position); if (!S.sequenza) regia.taglia('coda', true) }
    else if (nome === 'decollo') {
      L.veloT = -1; uVelo.uA.value = 0; velo.visible = false; L.veloFa = null; if (tr !== trChiesta) applicaTratta(trChiesta); inizia('decollo')      // stacco netto sulla pista
    } else if (nome === 'atterrato') { L.fuori = 0; inizia('atterrato') }
    else if (nome === 'fuoripista') { L.fuori = S.allinea < 0 ? -1 : 1; inizia('atterrato') }      // finisce sull'erba accanto alla pista
    else if (nome === 'schianto') { nuvolaDavanti(1.1, () => inizia('schianto')) }
  }
  function inizia(seq) {
    S.sequenza = seq; S.seqT = 0; mare = seq === 'schianto'; parti.svuota()
    aereo.carrello(seq === 'decollo' || seq === 'atterraggio' || seq === 'atterrato'); aereo.scivoli(seq === 'schianto'); terra.u.uSoloMare.value = mare ? 1 : 0
    L.rollV = 0
    if (seq === 'decollo' || seq === 'atterraggio') { pista.posa(U.uScorri.value.x, U.uScorri.value.y - 2600); pista.gruppo.visible = true; terra.u.uPista.value.set(pista.x, pista.z - 1100, 1, 0)
      const a = corrente.scalo; if (a) { terra.ancora(pista.x, pista.z - 1100, a, a[2], a[3]); rifaiAmbiente() } pista.scalo.ombre(R, U.uSole.value) }      // l'aeroporto vero, sotto la nostra pista
    if (seq === 'decollo') { L.distPista = -250; L.vel = 42; regia.taglia('decolla', true) }
    if (seq === 'atterraggio') { L.allinea = S.allinea; L.avv = 0; regia.taglia('pista', true) }
    if (seq === 'atterrato') {
      if (!pista.gruppo.visible) { pista.posa(U.uScorri.value.x, U.uScorri.value.y - 2600); pista.gruppo.visible = true; terra.u.uPista.value.set(pista.x, pista.z - 1100, 1, 0); pista.scalo.ombre(R, U.uSole.value) }
      L.distPista = -300; L.vel = 74; L.sbuffo = 0; regia.taglia('rullaggio', true); regia.scossa(0.9)
    }
    if (seq === 'schianto') { L.vel = 0; pista.gruppo.visible = false; terra.u.uPista.value.z = 0; regia.taglia('mare', true); regia.scossa(1); L.sbuffo = 0; terra.nubi.visible = false }
    if (!seq && corrente.scalo) { terra.ancora(U.uScorri.value.x, U.uScorri.value.y, corrente.parte, corrente.rotta, corrente.base); rifaiAmbiente() }
    if (!seq) { terra.nubi.visible = !!corrente.mareNubi; pista.gruppo.visible = false; terra.u.uPista.value.z = 0; regia.taglia('davanti', true) }
  }

  function tratta(i) {
    i = lim(i | 0, 0, 4); if (i === trChiesta && tr === i) { return }
    trChiesta = i
    if (!pronto) { applicaTratta(i); return }
    // prima le mappe, poi la nuvola: il velo resta breve anche con la rete lenta
    Promise.race([leggiTerra(i), new Promise(r => setTimeout(r, 15000))]).then(() => { if (vivo && trChiesta === i && tr !== i) nuvolaDavanti(1.0, () => { if (tr !== trChiesta) applicaTratta(trChiesta); if (S.sequenza) inizia(null) }) })
  }
  // in sala d'attesa si costeggia Bari al contrario, lentamente: la camera guarda la città invece del mare aperto
  function ancoraSala(si) { if (tr === 0 && !S.sequenza) terra.ancora(U.uScorri.value.x, U.uScorri.value.y, si ? [0.76, 0.235] : corrente.parte, si ? 112 : corrente.rotta, corrente.base) }
  function stato(s) {
    for (const k in s) if (k in S && s[k] !== undefined) S[k] = s[k]
    const vetrina = S.fase === 'lobby' || S.fase === 'intro'
    S.motore = vetrina || !s.motore                              // nell'interfaccia motore:true = motore in avaria; qui S.motore = gira
    if (vetrina) S.danno = 0
    // tra una tratta e l'altra si resta in volo: pilota automatico e campo largo
    const calma = S.fase === 'scalo'; if (calma !== !!L.calma) { L.calma = calma; regia.fissa = calma ? 'panorama' : debug && debug.cam || null; if (!S.sequenza) { if (calma) regia.taglia('panorama', true); else regia.prossima() } }
    if (vetrina !== L.vetrina) { L.vetrina = vetrina; ancoraSala(vetrina); if (!S.sequenza) regia.taglia(vetrina ? 'vetrina' : 'davanti', true) }
    if (S.fase === 'atterraggio' && S.sequenza !== 'atterraggio' && S.sequenza !== 'atterrato' && S.sequenza !== 'schianto' && !L.inArrivo) {
      L.inArrivo = true; if (pronto && !(debug && debug.fermo)) nuvolaDavanti(1.0, () => inizia('atterraggio')); else inizia('atterraggio')
    }
    if (S.fase !== 'atterraggio' && S.fase !== 'fine') L.inArrivo = false
    if ((S.fase === 'volo' || S.fase === 'lobby' || S.fase === 'scalo') && (S.sequenza === 'atterrato' || S.sequenza === 'schianto' || S.sequenza === 'atterraggio')) { aereo.ripara(); nuvolaDavanti(1.0, () => inizia(null)) }
    if (vetrina && aereo.quantiPersi()) aereo.ripara()
  }

  // ---- un passo della simulazione visiva ----
  function passo(dt) {
    S.t += dt; S.seqT += dt; U.uTempo.value = S.t
    const ins = (v, m, k) => v + (m - v) * (1 - Math.exp(-dt * k))
    L.q = ins(L.q, S.quota, 0.8); L.danno = ins(L.danno, S.danno, 1.2); L.spinta *= Math.exp(-dt * 0.9)
    const Q = QUOTE[tr], seq = S.sequenza, scorri = U.uScorri.value, em = S.emergenza
    if (em !== L.emPrima) { L.emPrima = em; L.emT = 0; entraEmergenza(em) } L.emT += dt
    let passoZ, lato = 0, rollM = S.rollio * 0.5, pitchM = 0, suolo = null
    const turb = em === 'turbolenza' ? 1 : 0
    S.scossa = ins(S.scossa, turb * 0.9 + L.danno * L.danno * 0.20 + (S.motore ? 0 : 0.10) + (tr === 3 && !seq ? 0.05 : 0), 3)

    if (seq === 'decollo') {
      L.vel = Math.min(92, L.vel + dt * 15); const volo = Math.max(0, S.seqT - 2.3); L.distPista -= L.vel * dt
      L.alt = 4.02 + volo * volo * 6.5; pitchM = volo > 0 || S.seqT > 1.9 ? 0.20 : 0; suolo = -L.alt
      if (S.seqT > 4.0) aereo.carrello(false)
      if (S.seqT > 6.4 && L.veloT < 0) nuvolaDavanti(1.0, () => inizia(null))
      passoZ = L.vel * dt
    } else if (seq === 'atterraggio') {
      L.avv = ins(L.avv, S.avvicina, 6); L.allinea = ins(L.allinea, S.allinea, 3.5); const a = L.avv, d = 1700 * (1 - a) - 300 * a, pr = L.distPista; L.distPista = d; passoZ = Math.max(0, pr - d)
      const q = 1 - a; L.alt = 4.02 + 112 * Math.pow(q, 1.12); pitchM = -0.035 + 0.11 * lim((a - 0.82) / 0.18, 0, 1); suolo = -L.alt
      S.scossa = Math.max(S.scossa, 0.12); rollM += Math.sin(S.t * 1.3) * 0.05 * q
    } else if (seq === 'atterrato') {
      L.vel = Math.max(0, L.vel - dt * (L.vel > 12 ? 8.5 : 3)); L.distPista -= L.vel * dt; passoZ = L.vel * dt; L.alt = 4.02; suolo = -4.02; rollM = 0; pitchM = 0.055 * lim(1 - (S.seqT - 0.8) / 1.5, 0, 1)
      S.scossa = Math.max(S.scossa, L.vel * 0.006); L.allinea = ins(L.allinea, L.fuori ? L.fuori * 1.15 : 0, L.fuori ? 1.1 : 0.6)
      if (L.fuori) { S.scossa = Math.max(S.scossa, L.vel * 0.016); rollM = Math.sin(S.t * 5.1) * 0.012 * lim(L.vel / 30, 0, 1) + L.fuori * 0.02 }
    } else if (seq === 'schianto') {
      passoZ = 0; L.alt = 0.95; suolo = -0.95; rollM = Math.sin(S.t * 0.8) * 0.022 + 0.03; pitchM = -0.02 + Math.sin(S.t * 0.63) * 0.014; S.scossa = 0
    } else {
      L.vel = ins(L.vel, L.vetrina ? 45 : 190, 1); passoZ = L.vel * dt; const mira = Q[0] + (Q[1] - Q[0]) * lim(L.q, 0, 1), primaA = L.alt; L.alt = L.altPrima === undefined ? mira : ins(L.alt, mira, 1.0); L.altPrima = 1
      L.salita = ins(L.salita, lim((L.alt - primaA) / Math.max(dt, 1e-3) / 90, -1, 1), 1.5)
      pitchM = 0.035 + L.salita * 0.10 + L.spinta * 0.035 - L.danno * 0.03
      rollM += Math.sin(S.t * 0.37) * 0.035 + Math.sin(S.t * 0.9) * 0.05 * L.danno + (S.motore ? 0 : -0.10); lato = Math.sin(L.roll) * 26 * dt
      if (em === 'ostacolo') lato += Math.sin(L.roll) * 20 * dt
    }
    if (turb) { L.rollV += (Math.random() - 0.5) * 14 * dt; rollM += Math.sin(S.t * 3.1) * 0.09 }
    // rollio con inerzia
    L.rollV += ((rollM - L.roll) * 5.2 - L.rollV * 3.0) * dt; L.roll += L.rollV * dt; L.pitch = ins(L.pitch, pitchM, 1.6)
    scorri.x += lato; scorri.y -= passoZ
    if (seq && seq !== 'schianto') { scorri.y = pista.z + L.distPista; scorri.x = pista.x + (seq === 'atterraggio' || seq === 'atterrato' ? L.allinea * 46 : 0) }
    const g = aereo.gruppo, sb = seq ? 0 : 1, tv = S.scossa
    g.position.set(Math.sin(S.t * 0.43) * 0.5 * sb + Math.sin(S.t * 23) * 0.03 * tv, (Math.sin(S.t * 0.61) * 0.55 + L.spinta * 1.1 - L.danno * 0.5) * sb + Math.sin(S.t * 27) * 0.06 * tv + (turb ? Math.sin(S.t * 4.3) * 0.9 + Math.sin(S.t * 7.1) * 0.4 : 0), 0)
    if (seq === 'schianto') g.position.y = Math.sin(S.t * 0.9) * 0.16
    euler.set(L.pitch + Math.sin(S.t * 21) * 0.0016 * tv, 0, -L.roll + Math.sin(S.t * 25.0) * 0.0035 * tv); g.quaternion.setFromEuler(euler)
    if (seq === 'atterraggio' || seq === 'atterrato') { euler.set(L.pitch, L.fuori && seq === 'atterrato' ? 0 : -(S.allinea - L.allinea) * 0.25, -L.roll, 'YXZ'); g.quaternion.setFromEuler(euler) }
    g.updateMatrixWorld()
    S.suolo = suolo; S.rpm = seq === 'schianto' ? 0 : 1
    // ali vive: portanza, raffiche, danno
    const aTerra = seq === 'schianto' || seq === 'atterrato' || (seq === 'decollo' && S.seqT < 3)
    aereo.u.uFless.value = (aTerra ? -0.15 : 0.75) + Math.sin(S.t * 2.1) * (0.05 + 0.28 * L.danno + turb * 0.35) + Math.sin(S.t * 17) * 0.05 * tv + L.spinta * 0.15
    aereo.u.uFlessAs.value = Math.sin(S.t * 2.9) * (0.05 * L.danno + turb * 0.22) - L.rollV * 0.25
    aereo.u.uTremo.value = aTerra ? 0 : Math.sin(S.t * 22) * (0.006 + 0.05 * tv + (turb ? 0.055 : 0) + L.danno * 0.03) * (0.6 + 0.4 * Math.sin(S.t * 1.7))
    aereo.u.uFlap.value = ins(aereo.u.uFlap.value, seq === 'atterraggio' || seq === 'atterrato' ? 0.52 : seq === 'decollo' ? 0.2 : 0, 2)
    aereo.u.uFuliggine.value = lim(L.danno * 1.1 - 0.15 + (S.motore ? 0 : 0.5), 0, 1)
    aereo.aggiorna(dt, S); fumo(dt); scie(dt); luci()
    const quotaNubi = L.alt - (corrente.mareNubi || 0)
    terra.aggiorna(L.alt, quotaNubi); pista.aggiorna(dt, scorri, L.alt, cam, altezza); ostacolo.aggiorna(dt, S, L, parti)
    regia.aggiorna(dt, S, g); esponi(dt); if (regia.stacco) { regia.stacco = false; volume.taglio() } cam.updateMatrixWorld()
    nuvole.base = Q[2]; nuvole.mesh.visible = seq !== 'schianto' || true
    nuvole.aggiorna(passoZ, lato, L.alt, cam.position); parti.aggiorna(dt, suolo === null ? -1e9 : suolo)
    volume.aggiorna(dt, cam, L.alt, scorri, Q[2])
    // lampi spontanei nel temporale
    if (tr === 3 && !seq) { L.lampT -= dt; if (L.lampT < 0) { L.lampT = 3.5 + Math.random() * 6; tempesta.colpo(cam.position, L.alt, regia.m) } }
    tempesta.aggiorna(dt, U.uLampo.value); if (tempesta.pioggia.visible) { tempesta.uP.uForza.value = 1; tempesta.uP.uVel.value.set(0, -14, seq ? 20 : 85) }
    // luce del sole sull'aereo e lampi
    luce.position.copy(U.uSole.value).multiplyScalar(70); const la = U.uLampo.value
    luce.color.copy(U.uColSole.value); luce.color.r += la.r * 1.2; luce.color.g += la.g * 1.2; luce.color.b += la.b * 1.2
    // velo di nuvola
    if (L.veloT >= 0) {
      const dv = L.vero || dt; L.vero = 0; L.veloT += Math.min(dv, 0.28); uVelo.uTv.value += dv; const q     // tempo vero: su una TV lenta il velo non si allunga
      = L.veloT / L.veloDur, sm = x => { x = lim(x, 0, 1); return x * x * (3 - 2 * x) }, a = sm(q / 0.40) * sm((1 - q) / 0.48)      // entra, copre, si sfilaccia
      uVelo.uA.value = a * L.veloMax; if (q > 0.44 && L.veloFa) { const f = L.veloFa; L.veloFa = null; f() }
      if (q >= 1) { L.veloT = -1; uVelo.uA.value = 0 }
      velo.visible = uVelo.uA.value > 0.003
    } else if (!seq && !em && S.fase !== 'lobby') { // ogni tanto si buca una nuvola vera
      L.passaT -= dt; if (L.passaT < 0) { L.passaT = 16 + Math.random() * 16; const sopra = L.alt - Q[2]; if (sopra > -500 && sopra < 900) nuvolaDavanti(1.3, null, 0.72) }
    }
  }
  function entraEmergenza(em) {
    if (!em) { if (!S.sequenza) { ostacolo.via(); regia.prossima() } return }
    if (S.sequenza) return
    if (em === 'turbolenza') regia.taglia('inseguimento', true); else if (em === 'motore') regia.taglia('avaria', true); else if (em === 'ostacolo') { ostacolo.arriva(); regia.taglia('avanti', true) }
    else if (em === 'ispettore') regia.taglia('fianco', true); else regia.taglia('passaggio', true)
  }
  const P = (v) => tmp.copy(v).applyMatrix4(aereo.gruppo.matrixWorld)
  function fumo(dt) {
    const seq = S.sequenza, basso = livello === 'basso', vz = seq === 'schianto' ? 1.5 : seq === 'atterrato' ? Math.max(4, L.vel) : 74
    const forza = lim((L.danno - 0.18) * 1.5, 0, 1) + (S.motore ? 0 : 0.5), ritmo = basso ? 22 : 62
    if (forza > 0.02) {
      L.fumoR += dt * ritmo * (seq === 'schianto' ? 0.25 : 0.45 + 0.55 * lim(forza, 0, 1))
      while (L.fumoR > 1) { L.fumoR--; const q = P(aereo.motoreSx), s = lim(0.45 + forza, 0, 1.3), nero = 0.20 - 0.165 * lim(forza, 0, 1)
        const alto = seq === 'schianto' ? 2.6 : 0.4; parti.nasci(FUMO, q.x + (Math.random() - 0.5) * 0.5, q.y + (Math.random() - 0.5) * 0.5, q.z + Math.random() * vz / ritmo, (Math.random() - 0.5) * 2.2, alto + (Math.random() - 0.5) * 1.6, vz * (0.9 + Math.random() * 0.2), 0.7 * s, (basso ? 8 : 7) * s, (basso ? 2.0 : 2.4), lim(0.30 + forza * 0.45, 0, 0.8), nero, nero * 0.96, nero * 0.92) }
    }
    const fiamma = seq === 'schianto' ? 0 : lim((L.danno - 0.55) * 2.2, 0, 1) + (S.motore ? 0 : 0.85)
    if (fiamma > 0.05) {
      L.fuocoR += dt * (basso ? 16 : 30)
      while (L.fuocoR > 1) { L.fuocoR--; const q = P(aereo.motoreSx), s = lim(0.55 + fiamma * 0.6, 0, 1.2) * (0.75 + Math.random() * 0.5)
        parti.nasci(FUOCO, q.x + (Math.random() - 0.5) * 0.9, q.y + (Math.random() - 0.5) * 1.0, q.z - 2.6 + Math.random() * 3.2, (Math.random() - 0.5) * 1.5, Math.random() * 1.2, 7 + Math.random() * 9, 0.75 * s, 1.15 * s, 0.22 + Math.random() * 0.2, 0.34 / corrente.esposizione)
        if (Math.random() < 0.22) parti.nasci(SCINTILLA, q.x, q.y, q.z, (Math.random() - 0.5) * 6, Math.random() * 4, 30 + Math.random() * 20, 0.06, 0.02, 0.5 + Math.random() * 0.5, 0.35 / corrente.esposizione) }
    }
    // fumo delle ruote al contatto, spruzzi dell'ammaraggio
    if (seq === 'atterrato' && S.seqT < 1.3) { L.sbuffo += dt * (basso ? 24 : 50); while (L.sbuffo > 1) { L.sbuffo--; const l = Math.random() < 0.5 ? -3.8 : 3.8; parti.nasci(FUMO, l + (Math.random() - 0.5), -3.7, 1.5, (Math.random() - 0.5) * 3, 1 + Math.random() * 2, L.vel * 0.72, 0.6, 5.5, 1.6, 0.55, 0.75, 0.75, 0.77) } }
if (seq === 'schianto') {
      if (S.seqT < 0.8) { L.sbuffo += dt * (basso ? 14 : 30); while (L.sbuffo > 1) { L.sbuffo--; const l = Math.random() < 0.5 ? -1 : 1; parti.nasci(VAPORE, l * (2 + Math.random() * 3), -0.6, -14 + Math.random() * 22, l * (3 + Math.random() * 6), 4 + Math.random() * 6, (Math.random() - 0.5) * 5, 0.5, 2.4 + Math.random() * 2, 1.1 + Math.random() * 0.5, 0.42, 0.9, 0.93, 0.95) } }
      // motori caldi nell'acqua: due fili di vapore che si spengono piano
      L.vapR = (L.vapR || 0) + dt * (basso ? 4 : 7) * Math.exp(-S.seqT / 25); while (L.vapR > 1) { L.vapR--; const q = P(Math.random() < 0.5 ? aereo.motoreSx : aereo.motoreDx); parti.nasci(FUMO, q.x + (Math.random() - 0.5) * 1.2, -0.5, q.z - 1 + Math.random() * 2, 0.5 + (Math.random() - 0.5) * 0.8, 1.0 + Math.random() * 0.9, 1.1 + Math.random() * 0.8, 0.6 + Math.random() * 0.5, 2.6 + Math.random() * 2.4, 3.2 + Math.random() * 1.6, 0.20 + Math.random() * 0.12, 0.86, 0.88, 0.90) }
    }
  }
  const ESTR = [new THREE.Vector3(-17.1, 0.9, 5.2), new THREE.Vector3(17.1, 0.9, 5.2), new THREE.Vector3(0, 2.18, -3.5), new THREE.Vector3(0, -2.5, -1), new THREE.Vector3(0, 1.4, 20.6), new THREE.Vector3(-2.3, -1.25, -5.2), new THREE.Vector3(2.3, -1.25, -5.2)]
  // fari d'atterraggio: due coni di luce nell'aria umida
  const coni = [-2.3, 2.3].map(x => { const g = new THREE.CylinderGeometry(0.25, 6.5, 46, 28, 1, true); g.translate(0, -23, 0); g.rotateX(Math.PI / 2 * -1 + Math.PI - 0.06); const m = new THREE.Mesh(g, null); m.position.set(x, -1.25, -5.3); m.frustumCulled = false; m.renderOrder = 11; m.visible = false; aereo.gruppo.add(m); return m })
  coni[0].material = coni[1].material = new THREE.ShaderMaterial({ uniforms: { uF: { value: 1 }, uTempo: U.uTempo, uRumori: tex.rumori }, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor,
    vertexShader: 'varying vec3 vN, vV, vL; void main(){ vec4 p = modelViewMatrix * vec4(position, 1.0); vV = p.xyz; vN = normalMatrix * normal; vL = position; gl_Position = projectionMatrix * p; }',
    fragmentShader: `uniform float uF, uTempo; uniform sampler2D uRumori; varying vec3 vN, vV, vL; void main(){ float q = length(vL) / 46.0, b = pow(abs(dot(normalize(vN), normalize(vV))), 2.2), n = texture2D(uRumori, vec2(vL.x * 0.05 + vL.y * 0.04, vL.z * 0.02 + uTempo * 0.9)).b;
      gl_FragColor = vec4(vec3(1.0, 0.95, 0.84) * uF * b * (0.35 + 1.1 * n) * (1.0 - q) * (1.0 - q) / (1.0 + q * 9.0), 0.0);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }` })
  function luci() {
    const fari = !!(livello !== 'basso' && (corrente.notte || (S.sequenza && corrente.mareNubi)) && S.sequenza !== 'schianto'); coni[0].visible = coni[1].visible = fari; coni[0].material.uniforms.uF.value = (corrente.notte ? 0.55 : 0.5) / corrente.esposizione
    const e = corrente.notte ? 0.42 : 0.9 / corrente.esposizione * 0.35, fl = aereo.u.uFless.value, t = S.t, st = ciclo(t * 0.9) < 0.05 || (ciclo(t * 0.9) > 0.12 && ciclo(t * 0.9) < 0.16) ? 1 : 0, be = ciclo(t * 0.8 + 0.4) < 0.09 ? 1 : 0
    const k = corrente.notte ? 1 : 0.55
    for (let i = 0; i < 7; i++) {
      tmp2.copy(ESTR[i]); if (i < 2) { tmp2.y += fl; if (!aereo.vero) tmp2.set(Math.sign(tmp2.x) * 16.8, 0.3, 3.5) } const q = P(tmp2)
      if (i === 0) parti.luce(0, q.x, q.y, q.z, 1.1 * k, 2.2 * e + st * 9 * e, 1, 0.10 + st * 0.8, 0.07 + st * 0.8); else if (i === 1) parti.luce(1, q.x, q.y, q.z, 1.1 * k, 2.2 * e + st * 9 * e, 0.1 + st * 0.9, 1, 0.35 + st * 0.6)
      else if (i < 4) parti.luce(i, q.x, q.y, q.z, 1.1 * k, be * 4 * e, 1, 0.09, 0.04); else if (i === 4) parti.luce(4, q.x, q.y, q.z, 1.1 * k, 1.8 * e, 1, 1, 1)
      else parti.luce(i, q.x, q.y, q.z, 1.0 * k, S.sequenza === 'atterraggio' || S.sequenza === 'decollo' || S.sequenza === 'atterrato' || corrente.notte ? 5 * e : 0, 1, 0.95, 0.85)
    }
  }
  // l'occhio si abitua: quando il sole entra nell'inquadratura l'esposizione scende piano
  const dirC = new THREE.Vector3()
  function esponi(dt) {
    cam.getWorldDirection(dirC); const s = corrente.notte ? 0 : lim((dirC.dot(U.uSole.value) - 0.86) / 0.12, 0, 1)
    L.occhio = regia.stacco ? s * 0.5 : (L.occhio || 0) + (s - (L.occhio || 0)) * (1 - Math.exp(-dt * 0.9)); R.toneMappingExposure = corrente.esposizione * (1.06 - 0.24 * L.occhio)
  }
  // scie: vapore alle estremità in virata, condensa in alta quota, brandelli di nebbia vicini all'obiettivo
  function scie(dt) {
    if (S.sequenza && S.sequenza !== 'decollo' && S.sequenza !== 'atterraggio') return
    const basso = livello === 'basso', vz = 74, carico = lim(Math.abs(L.rollV) * 2.4 + Math.abs(L.roll) * 1.6 + L.spinta * 0.5 - 0.12, 0, 1) * (corrente.notte ? 0.5 : 1)
    if (!basso && carico > 0.05) { L.scieR = (L.scieR || 0) + dt * 46
      while (L.scieR > 1) { L.scieR--; for (let i = 0; i < 2; i++) { tmp2.copy(ESTR[i]); tmp2.y += aereo.u.uFless.value; tmp2.z += 1; const q = P(tmp2); parti.nasci(VAPORE, q.x, q.y, q.z + Math.random() * 1.6, 0, -0.5, vz, 0.10, 0.55, 0.55, 0.30 * carico, 1, 1, 1) } } }
    scia.mesh.visible = !!(!basso && corrente.condensa && S.motore && !S.sequenza)
    L.brandT = (L.brandT === undefined ? 3 : L.brandT) - dt
    if (L.brandT < 0 && !S.sequenza && corrente.notte) { L.brandT = 2.2 + Math.random() * 5; cam.getWorldDirection(dirC); const n = basso ? 1 : 3
      for (let i = 0; i < n; i++) parti.nasci(VAPORE, cam.position.x + dirC.x * 16 + (Math.random() - 0.5) * 16, cam.position.y + dirC.y * 16 - 3 + (Math.random() - 0.5) * 7, cam.position.z + dirC.z * 16 - 50 - i * 9, 0, 0, 88, 5, 7, 1.25, 0.13, 1, 1, 1) }
  }
  const opz = { raggi: 0, calore: 0, tinta: new THREE.Color(), motori: [new THREE.Vector3(), new THREE.Vector3()], getto: new THREE.Vector3() }
  function disegna(dt = 0.033) {
    R.info.reset()
    const k = S.sequenza ? lim(1.6 - L.alt / 60, 0, 1) : 0; uOmbra.uSagomaK.value = k; uOmbra.uSagomaR.value = 0.9 + Math.max(0, L.alt - 4) * 0.16
    if (k > 0.01 && aereo.vero) {
      camOmbra.position.copy(U.uSole.value).multiplyScalar(120); camOmbra.up.set(0, 1, 0.01); camOmbra.lookAt(0, 0, 0); camOmbra.updateMatrixWorld(); uOmbra.uSagomaM.value.multiplyMatrices(camOmbra.projectionMatrix, camOmbra.matrixWorldInverse)
      aereo.sagoma(R, sagoma, camOmbra)
    }
    // riflesso vero su pista bagnata e mare, solo quando l'aereo è vicino alla superficie
    cam.updateMatrixWorld(); const ks = S.sequenza ? lim(1.5 - L.alt / 50, 0, 1) : 0
    if (ks > 0.01 && specchio.rt) { luce.layers.enable(1); riempi.layers.enable(1); specchio.includi(aereo.gruppo); if (mare) parti.mesh.layers.disable(1); else specchio.includi(parti.mesh); specchio.includi(pista.luci) }
    specchio.disegna(R, scena, cam, -L.alt, ks)
    volume.disegna(cam); if (lente.pronta && livello !== 'basso' && !(debug && debug.senzaLente)) {
      lente.disegna(scena, cam, U.uScorri.value.x, L.alt, U.uScorri.value.y, dt)
      const gira = S.motore && S.rpm > 0, o = opz; o.raggi = corrente.notte ? 0 : 0.85 * (1 - uVelo.uA.value); o.calore = gira && !corrente.notte ? (S.sequenza ? 1 : 0.7) : 0; 
      o.motori[0].copy(aereo.motoreSx).applyMatrix4(aereo.gruppo.matrixWorld); o.motori[1].copy(aereo.motoreDx).applyMatrix4(aereo.gruppo.matrixWorld); o.getto.set(0, 0, 1).transformDirection(aereo.gruppo.matrixWorld)
      const m = Math.max(U.uColSole.value.r, 1e-3); o.tinta.copy(U.uColSole.value).multiplyScalar(0.62 / m)
      dopo.disegna(lente.A, cam, U, o)
    } else R.render(scena, cam)
  }

  let salta = false
  function giro(ora) {
    raf = vivo && attivo && !perso ? requestAnimationFrame(giro) : 0
    if (!raf || !pronto) return
    if (governo.meta && (salta = !salta)) return
    const ms = prima ? ora - prima : 16; prima = ora
    governo.misura(ms); L.vero = ms / 1000; passo(lim(ms / 1000, 0.001, 0.07)); disegna(lim(ms / 1000, 0.001, 0.07))
  }
  const suPerso = e => { e.preventDefault(); perso = true; cancelAnimationFrame(raf); raf = 0; onLivello('perso') }
  canvas.addEventListener('webglcontextlost', suPerso)
  const suVista = () => { prima = 0; governo.riparti() }
  document.addEventListener('visibilitychange', suVista)

  // ---- avvio: prima il cielo con la sagoma, poi le texture ----
  configura(qualita === 'auto' ? 'basso' : qualita)
  const iniziale = debug && debug.tratta !== undefined ? debug.tratta : 0; trChiesta = iniziale; applicaTratta(iniziale)
  aereo.facce(['🤠', '😎', '🤓', '🥸', '😱', '🤡'].map(e => ({ e, stato: 'a' })))
  const ri = ridotte()
  const risorse = [caricaTerra(iniziale), mag.in(tex.rumori, 'rumori.webp', { ridotta: false, aniso: ri ? 2 : 8 }), mag.in(tex.onde, 'onde.webp', { aniso: 2 }), mag.in(tex.nubi, 'nubi.webp', { ridotta: ri, ripeti: false }),
    aereo.carica(mag, ri).catch(e => console.warn('scena: modello non caricato,', e.message)), aereo.svale(base + '../svale.webp').catch(() => {})]
  if (qualita === 'alto') risorse.push(volume.prepara(mag))
  await Promise.race([Promise.all(risorse), new Promise(r => setTimeout(r, 9000))])
  if (vivo && tr !== iniziale) await Promise.race([caricaTerra(tr), new Promise(r => setTimeout(r, 12000))])      // rientro a metà partita: si aspetta la mappa giusta
  if (!vivo) return null
  if (R.getContext().isContextLost()) throw new Error('contesto WebGL perso')
  if (qualita !== 'auto' && qualita !== 'basso') nomiTerra.pieno = true
  ridimensiona()
  try { await Promise.race([compila(), new Promise(r => setTimeout(r, 6000))]) } catch (e) { /* si compila al volo */ }
  pronto = true; L.vetrina = true; ancoraSala(true); regia.taglia('vetrina', true); passo(0.016); disegna(); onLivello(livello)
  if (!(debug && debug.fermo)) raf = requestAnimationFrame(giro)

  const api = {
    tratta, stato, evento, ridimensiona,
    facce: l => aereo.facce(l || []),
    qualita(n) { governo.scegli(n) },
    attiva(si) { if (attivo === !!si) return; attivo = !!si; prima = 0; governo.riparti(); if (attivo && !raf && vivo && !perso) raf = requestAnimationFrame(giro) },
    statistiche: () => ({ tratta: tr, mappa: nomiTerra.vista || '', fps: Math.round(governo.fps * 10) / 10, livello, scala: Math.round(scala * (governo.meta ? 1 : 1) * 100) / 100, meta: governo.meta, pixel: larghezza + 'x' + altezza, chiamate: R.info.render.calls, triangoli: R.info.render.triangles, texture: R.info.memory.textures }),
    distruggi() {
      if (!vivo) return; vivo = false; cancelAnimationFrame(raf); canvas.removeEventListener('webglcontextlost', suPerso); document.removeEventListener('visibilitychange', suVista); mag.vivo = false
      for (const o of [terra, nuvole, aereo, parti, tempesta, pista, ostacolo, volume, scia]) o.distruggi()
      cielo.geometry.dispose(); cielo.material.dispose(); sagoma.dispose(); specchio.distruggi(); velo.material.dispose(); ambPalla.geometry.dispose(); ambMat.dispose(); luce.dispose(); if (envRT) envRT.dispose(); pm.dispose(); if (cielora) cielora.lut.dispose()
      lente.elimina(); dopo.distruggi(); for (const c of coni) c.geometry.dispose(); coni[0].material.dispose(); for (const k in tex) tex[k].value.dispose(); R.dispose()
    },
  }
  if (debug) api.debug = { S, L, regia, aereo, passo, disegna, R, scena, cam, inizia, applicaTratta, governo, U, terra, nuvole, volume, configura }
  return api
}
