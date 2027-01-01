// Governo della qualità: parte dal basso, misura, sale solo se avanza tempo, scende da solo.
export const LIVELLI = {
  basso: { righe: 540, ombre: false, particelle: 90 },
  medio: { righe: 720, ombre: true, particelle: 190 },
  alto: { righe: 1080, ombre: true, particelle: 260 },
}
const ORDINE = ['basso', 'medio', 'alto'], SCALE = [1, 0.85, 0.72, 0.6]

export class Governo {
  constructor({ scegli, cambia, scala }) {
    this.cambia = cambia; this.suScala = scala; this.fps = 60; this.auto = scegli === 'auto'
    this.i = this.auto ? 0 : Math.max(0, ORDINE.indexOf(scegli)); this.s = 0; this.tetto = 2; this.meta = false
    this.n = 0; this.t = 0; this.lenti = 0; this.attesa = 800; this.occupato = false; this.buone = 0
  }
  scegli(nome) {
    this.auto = nome === 'auto'; this.tetto = 2; this.meta = false; this.s = 0; this.suScala(1)
    this.vai(this.auto ? 0 : Math.max(0, ORDINE.indexOf(nome)))
  }
  async vai(i) {
    this.occupato = true; this.i = i
    try { await this.cambia(ORDINE[i]) } finally { this.occupato = false; this.riparti() }
  }
  riparti() { this.n = this.t = this.lenti = 0; this.attesa = 800 }
  // ms = intervallo vero tra due fotogrammi disegnati
  misura(ms) {
    if (ms > 1000) { this.riparti(); return }          // scheda in secondo piano o pausa
    this.fps += (1000 / Math.max(ms, 4) - this.fps) * 0.06
    if (this.attesa > 0) { this.attesa -= ms; return }
    this.n++; this.t += ms; if (ms > 40) this.lenti++
    if (this.t < 3000 || this.occupato) return
    const media = this.n * 1000 / this.t, scatti = this.lenti / this.n
    this.n = this.t = this.lenti = 0
    if (media < 27.5 || (scatti > 0.25 && !this.meta)) {
      this.buone = 0
      if (this.auto && this.i > 0) { this.tetto = this.i - 1; this.s = 0; this.meta = false; this.suScala(1); this.vai(this.i - 1) }   // troppo: si torna giù e non si riprova
      else if (this.s < SCALE.length - 1) { this.s++; this.meta = false; this.suScala(SCALE[this.s]); this.attesa = 400 }
      return
    }
    // tra 30 e 50 il ritmo balla: meglio 30 regolari che 42 a singhiozzo
    if (!this.meta && media < 50 && media > 33) { this.meta = true; this.attesa = 400; return }
    if (this.auto && !this.meta && media > 54 && scatti < 0.03) {
      if (++this.buone >= (this.i === 0 ? 1 : 2)) {
        this.buone = 0
        if (this.s > 0) { this.s--; this.suScala(SCALE[this.s]); this.attesa = 400 } else if (this.i < this.tetto) this.vai(this.i + 1)
      }
    }
  }
}
