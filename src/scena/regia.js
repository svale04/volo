// Regia automatica: ogni ripresa è una funzione del tempo; i cambi sono stacchi netti, come in televisione.
import * as THREE from 'three'

const V = (v, x, y, z) => v.set(x, y, z)
const dolce = t => { t = Math.min(1, Math.max(0, t)); return t * t * (3 - 2 * t) }
// (t, d, S, pos, mira) => campo visivo. Misure in metri nel sistema dell'aereo: muso a -Z, sinistra a -X.
// "attacco": quanto la camera segue rollio e beccheggio (1 = avvitata alla fusoliera)
export const RIPRESE = {
  inseguimento: { d: 10, attacco: 0.12, f(t, d, S, p, m) { const q = dolce(t / d); V(p, -15 + 9 * q, 8.6 - 1.6 * q, 47 - 4 * q); V(m, 1.2, 0.6, -9); return 39 } },
  coda: { d: 8, attacco: 0.25, f(t, d, S, p, m) { const q = t / d; V(p, 17 - 5 * q, 4.5 + 2 * q, 41); V(m, -1, 0.6, -6); return 40 } },
  ala: { d: 9, attacco: 0.9, f(t, d, S, p, m) { const q = dolce(t / d); V(p, -11.2 + 1.2 * q, 3.3, 15.5 - 2.5 * q); V(m, -3.6, -0.4, -5.5); return 44 } },
  // dall'alto: la città vera scorre sotto l'ala
  picchiata: { d: 10, attacco: 0.15, fx: 0.10, fy: 0.10, f(t, d, S, p, m) { const q = dolce(t / d), a = 2.55 - 0.5 * q; V(p, Math.sin(a) * 36, 30 - 7 * q, -Math.cos(a) * 38); V(m, 0, 0, -1); return 40 } },
  // teleobiettivo da un altro aereo: muso in faccia, sfondo schiacciato e enorme
  frontale: { d: 9, attacco: 0.1, tele: 4.2, f(t, d, S, p, m) { const q = t / d; V(p, -17 + 9 * q, 5.5 - 2.5 * q, -50); V(m, 0, 0.3, 0); return 40 } },
  // aereo piccolo, paesaggio protagonista
  panorama: { d: 12, attacco: 0.05, tele: 1, fx: 0.20, fy: 0.16, f(t, d, S, p, m) { const a = 2.62 + 0.035 * t; V(p, -Math.sin(a) * 64, 15 - 0.4 * t, -Math.cos(a) * 64); V(m, 0, 0, -6); return 38 } },
  seguito: { d: 8, attacco: 0.1, tele: 3.4, f(t, d, S, p, m) { const q = t / d; V(p, -9 + 20 * q, 9.5, 50); V(m, 0, 0.8, -2); return 36 } },
  muso: { d: 9, attacco: 0.8, f(t, d, S, p, m) { const q = dolce(t / d); V(p, -6.6 + 2.8 * q, 1.9 - 0.3 * q, -25.2); V(m, -0.25, 0.55, -13.5); return 30 } },
  finestrini: { d: 9, attacco: 0.9, fx: 0.30, fy: -0.06, f(t, d, S, p, m) { const q = dolce(t / d); V(p, -9.6, 1.1, -7.2 + 2.6 * q); V(m, -1.9, 0.5, -6.6 + 2.6 * q); return 42 } },
  davanti: { d: 9, attacco: 0.15, f(t, d, S, p, m) { const q = dolce(t / d); V(p, -31 + 7 * q, 7.5 - 4 * q, -40 + 3 * q); V(m, 0, 0.3, -1.5); return 37 } },
  fianco: { d: 9, attacco: 0.1, f(t, d, S, p, m) { const q = t / d; V(p, -56, 5.5 - 3 * q, 9 - 12 * q); V(m, 0, 1, 1.5); return 37 } },
  passaggio: { d: 7, attacco: 0, f(t, d, S, p, m) { const q = t / d, z = -95 + 205 * q; V(p, -21, -5.5 + 3 * q, z); V(m, 0, 0.4, Math.max(-6, Math.min(10, z * 0.3))); return 46 - 10 * Math.abs(q * 2 - 1) } },
  sotto: { d: 7, attacco: 0.2, fx: 0.20, fy: -0.06, f(t, d, S, p, m) { const q = dolce(t / d); V(p, -19, -9.5, -21 + 7 * q); V(m, 0, -0.5, 0); return 56 } },
  avaria: { d: 9, attacco: 0.15, f(t, d, S, p, m) { const q = dolce(t / d); V(p, -37 + 4 * q, 3.5 - 2 * q, -20 + 12 * q); V(m, 0.5, -0.2, 2.5); return 42 } },
  // sala d'attesa: aereo in basso a destra, il resto dello schermo è del testo
  vetrina: { d: 1e9, attacco: 0.1, fx: 0.40, fy: -0.50, f(t, d, S, p, m) { const a = -2.32 + Math.sin(t * 0.05) * 0.42; V(p, Math.sin(a) * 84, 9 + Math.sin(t * 0.037) * 5, Math.cos(a) * 84); V(m, 0, 0.8, 1); return 36 } },
  motore: { d: 6, attacco: 0.85, fx: 0.22, fy: -0.02, f(t, d, S, p, m) { const q = dolce(t / d); V(p, -15.5 + 1.5 * q, 0.6, -13.5 + 2 * q); V(m, -4.6, -1.5, -1.5); return 50 } },
  avanti: { d: 9, attacco: 0.3, f(t, d, S, p, m) { V(p, -7, 9.5, 46); V(m, -1, 1.5, -40); return 46 } },
  pista: { d: 14, attacco: 0.06, tele: 2.05, f(t, d, S, p, m) { const q = dolce(S.avvicina); V(p, -2.5 + 2 * q, 12.5 - 3.5 * q, 53 - 7 * q); V(m, 0, -2.5 + 1.0 * q, -70); return 40 } },
  rullaggio: { d: 60, attacco: 0, f(t, d, S, p, m) { const q = dolce(t / 9); V(p, -25 + 2 * q, -2.7 + 2.6 * q, -33 + 60 * q); V(m, 0, -0.1, 2 - 4 * q); return 44 } },
  decolla: { d: 60, attacco: 0, f(t, d, S, p, m) { const q = dolce(t / 7); V(p, -27 + 3 * q, -2.95 + 1.2 * q, -33 + 64 * q); V(m, 0, -0.1, -1); return 44 - 4 * q } },
  mare: { d: 1e9, attacco: 0, f(t, d, S, p, m) { const a = -2.15 + t * 0.035; V(p, Math.sin(a) * 37, 5.2 + Math.sin(t * 0.2), Math.cos(a) * 37 - 2); V(m, 0, 0.6, -1); return 44 } },
}
const GIRO = ['panorama', 'ala', 'frontale', 'picchiata', 'passaggio', 'seguito', 'muso', 'inseguimento', 'finestrini', 'davanti', 'sotto', 'fianco']

export class Regia {
  constructor(camera) {
    this.cam = camera; this.t = 0; this.i = 0; this.nome = 'davanti'; this.p = new THREE.Vector3(); this.m = new THREE.Vector3(); this.q = new THREE.Quaternion(); this.qi = new THREE.Quaternion()
    this.sc = 0; this.spinta = 0; this.fissa = null; this.dopo = null; this.rumore = 0; this.su = new THREE.Vector3(); this.rit = new THREE.Vector3(); this.quad = 0
    this.fx = 0.07; this.fy = 0.045; this.fov = 40; this.larga = 1
  }
  taglia(nome, subito) {
    if (this.fissa) nome = this.fissa
    if (this.nome === nome && !subito) return
    this.nome = nome; this.t = 0; this.cambia = true; this.stacco = true
  }
  scossa(k) { this.sc = Math.min(1.6, Math.max(this.sc, k)) }
  ok() { this.spinta = 1 }
  prossima() { this.i = (this.i + 1) % GIRO.length; this.taglia(GIRO[this.i], true) }
  aggiorna(dt, S, gruppo) {
    const r = RIPRESE[this.nome]; this.t += dt; this.rumore += dt
    if (this.t > r.d && !this.fissa && !S.sequenza && !S.emergenza) this.prossima()
    const rr = RIPRESE[this.nome], f = rr.f(Math.min(this.t, rr.d), rr.d, S, this.p, this.m)
    // teleobiettivo: più lontano e più stretto, l'aereo resta grande e lo sfondo si avvicina
    const tele = rr.attacco > 0.5 ? 1.15 : rr.tele || 1.5; this.p.sub(this.m).multiplyScalar(tele * 0.93).add(this.m); const ft = 2 * Math.atan(Math.tan(f * 0.00872665) / tele) * 57.29578
    this.qi.identity().slerp(gruppo.quaternion, rr.attacco)
    const resta = 0.55 + 0.45 * rr.attacco
    this.p.applyQuaternion(this.qi).addScaledVector(gruppo.position, resta); this.m.applyQuaternion(this.qi).addScaledVector(gruppo.position, resta)
    // schermo stretto: ci si allontana per tenere l'aereo intero
    if (this.larga > 1) this.p.sub(this.m).multiplyScalar(this.larga).add(this.m)
    this.sc *= Math.exp(-dt * 2.2); this.spinta *= Math.exp(-dt * 1.5)
    const n = this.rumore, k = (this.sc + S.scossa) * (0.15 + 0.011 * this.p.distanceTo(this.m))
    // operatore su elicottero: l'inquadratura insegue in ritardo e non sta mai del tutto ferma (0,3-2 Hz)
    const dm = this.p.distanceTo(this.m), a = dm * 0.0032 * (S.sequenza ? 1.35 : 1)
    if (this.cambia) this.rit.copy(gruppo.position); else this.rit.lerp(gruppo.position, 1 - Math.exp(-dt * 2.4))
    this.m.addScaledVector(gruppo.position, -0.6).addScaledVector(this.rit, 0.6)
    this.m.x += a * (Math.sin(n * 2.13) * 0.9 + Math.sin(n * 4.71 + 1.3) * 0.45 + Math.sin(n * 9.7 + 0.4) * 0.16)
    this.m.y += a * (Math.sin(n * 1.87 + 2.1) * 0.8 + Math.sin(n * 5.33) * 0.4 + Math.sin(n * 11.3 + 2.0) * 0.14)
    // respiro dell'operatore più scosse
    this.p.x += Math.sin(n * 0.7) * 0.10 + (Math.sin(n * 31) + Math.sin(n * 47.3)) * 0.13 * k
    this.p.y += Math.sin(n * 0.53 + 1) * 0.08 + (Math.sin(n * 37.1 + 2) + Math.sin(n * 53)) * 0.16 * k
    this.m.x += Math.sin(n * 29 + 4) * 0.10 * k; this.m.y += Math.sin(n * 41 + 1) * 0.13 * k
    if (S.suolo !== null && this.p.y < S.suolo + 1.3) this.p.y = S.suolo + 1.3
    const c = this.cam
    c.position.copy(this.p); this.su.set(Math.sin(n * 0.31) * 0.006 + Math.sin(n * 33) * 0.010 * k, 1, 0).applyQuaternion(this.qi.slerp(gruppo.quaternion, 0)); c.up.copy(this.su); c.lookAt(this.m)
    const fov = ft * (1 - this.spinta * 0.05) * (S.emergenza === 'turbolenza' ? 1.04 : 1)
    if (Math.abs(fov - c.fov) > 0.001 || this.cambia) { c.fov = fov; this.cambia = false; c.updateProjectionMatrix()
      // l'aereo si sposta a destra e in alto: a sinistra e in basso ci sono i pannelli del gioco
      c.projectionMatrix.elements[8] -= rr.fx === undefined ? this.fx : rr.fx; c.projectionMatrix.elements[9] -= rr.fy === undefined ? this.fy : rr.fy; c.projectionMatrixInverse.copy(c.projectionMatrix).invert() }
  }
}
