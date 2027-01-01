/* Suoni sintetizzati, nessun file. TV: motori, vento, allarmi. Telefono: scatti dei comandi. */
let ac = null, master = null, bianco = null, letto = null;
export function accendi(vol) {
  try {
    if (!ac) {
      const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
      ac = new C(); master = ac.createGain(); master.gain.value = vol === undefined ? 0.8 : vol;
      const comp = ac.createDynamicsCompressor(); master.connect(comp); comp.connect(ac.destination);
      bianco = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate); const d = bianco.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    if (ac.state !== 'running') ac.resume().catch(() => {});
  } catch (e) { ac = null; }
}
export const volume = v => { if (master) master.gain.setTargetAtTime(v, ac.currentTime, 0.05); };
const pronto = () => ac && ac.state === 'running';

function tono(f, f2, dur, vol, tipo, quando) {
  const t = ac.currentTime + (quando || 0), o = ac.createOscillator(), g = ac.createGain();
  o.type = tipo || 'sine'; o.frequency.setValueAtTime(f, t); if (f2 !== f) o.frequency.exponentialRampToValueAtTime(Math.max(20, f2), t + dur);
  g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(master); o.start(t); o.stop(t + dur + 0.02);
}
function soffio(tipo, f, f2, q, dur, vol, quando) {
  const t = ac.currentTime + (quando || 0), s = ac.createBufferSource(), fl = ac.createBiquadFilter(), g = ac.createGain();
  s.buffer = bianco; s.loop = true; fl.type = tipo; fl.Q.value = q; fl.frequency.setValueAtTime(f, t); fl.frequency.exponentialRampToValueAtTime(f2, t + dur);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  s.connect(fl); fl.connect(g); g.connect(master); s.start(t, Math.random()); s.stop(t + dur + 0.02);
}
const S = {
  /* comandi: un colpo secco di plastica o metallo più un corpo basso */
  giu() { soffio('bandpass', 2600, 1400, 1.2, 0.03, 0.5); tono(190, 90, 0.05, 0.35, 'triangle'); },
  su() { soffio('bandpass', 3800, 2600, 1.5, 0.02, 0.25); },
  scatto() { soffio('bandpass', 4200, 2000, 2, 0.025, 0.7); tono(320, 120, 0.04, 0.3, 'square'); },
  tenuto() { tono(620, 620, 0.09, 0.2); tono(930, 930, 0.16, 0.2, 'sine', 0.09); },
  ordine() { tono(880, 880, 0.07, 0.12, 'triangle'); },
  fatto() { tono(660, 660, 0.09, 0.2, 'triangle'); tono(990, 990, 0.2, 0.2, 'triangle', 0.08); },
  scaduto() { tono(210, 130, 0.35, 0.25, 'sawtooth'); },
  /* TV */
  ok() { tono(740, 740, 0.12, 0.1, 'triangle'); tono(1110, 1110, 0.25, 0.08, 'triangle', 0.07); },
  errore() { tono(160, 120, 0.16, 0.14, 'square'); },
  pezzo() { soffio('lowpass', 1800, 120, 0.8, 0.7, 0.9); tono(90, 34, 0.55, 0.8, 'triangle'); for (let i = 0; i < 4; i++) soffio('bandpass', 2400 + Math.random() * 2500, 1500, 9, 0.12, 0.35, 0.08 + i * 0.09 + Math.random() * 0.05); },
  cabina() { tono(587, 587, 0.9, 0.16); tono(440, 440, 1.3, 0.16, 'sine', 0.32); },
  allarme() { for (let i = 0; i < 6; i++) tono(i % 2 ? 620 : 830, i % 2 ? 620 : 830, 0.2, 0.17, 'square', i * 0.24); },
  tuono() { soffio('lowpass', 900, 60, 0.5, 2.6, 1.3); soffio('lowpass', 240, 40, 0.7, 3.2, 1.2, 0.15); },
  sollievo() { [523, 659, 784].forEach((f, i) => tono(f, f, 0.5, 0.12, 'triangle', i * 0.1)); },
  pernacchia() { const t = ac.currentTime, o = ac.createOscillator(), l = ac.createOscillator(), lg = ac.createGain(), g = ac.createGain(), f = ac.createBiquadFilter(); o.type = 'sawtooth'; o.frequency.setValueAtTime(120, t); o.frequency.linearRampToValueAtTime(75, t + 0.8); l.type = 'square'; l.frequency.value = 27; lg.gain.value = 0.35; f.type = 'lowpass'; f.frequency.value = 900; g.gain.setValueAtTime(0.35, t); g.gain.linearRampToValueAtTime(0.0001, t + 0.85); l.connect(lg); lg.connect(g.gain); o.connect(f); f.connect(g); g.connect(master); o.start(t); l.start(t); o.stop(t + 0.9); l.stop(t + 0.9); },
  salto() { soffio('bandpass', 500, 2400, 0.8, 0.9, 0.7); },
  gomme() { soffio('bandpass', 3200, 1500, 3, 0.6, 0.6); soffio('lowpass', 500, 90, 0.6, 2.5, 0.9, 0.1); },
  splash() { soffio('lowpass', 3000, 200, 0.5, 2.4, 1.2); soffio('highpass', 1500, 4000, 0.5, 1.8, 0.35, 0.1); tono(70, 28, 0.9, 0.9); },
  timbro() { tono(110, 50, 0.16, 0.8, 'triangle'); soffio('lowpass', 1200, 200, 0.7, 0.12, 0.7); },
};
export function suona(nome) { if (pronto() && S[nome]) { try { S[nome](); } catch (e) {} } }

/* Letto sonoro dell'aereo: due motori e vento, comandati dallo stato */
export function motori(st) {
  if (!pronto()) return;
  if (!letto) {
    const nodo = (tipo, freq, q) => { const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = bianco; s.loop = true; f.type = tipo; f.frequency.value = freq; f.Q.value = q; g.gain.value = 0; s.connect(f); f.connect(g); g.connect(master); s.start(0, Math.random()); return { f, g }; };
    const osc = () => { const o = ac.createOscillator(), g = ac.createGain(); o.type = 'sawtooth'; const f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 420; g.gain.value = 0; o.connect(f); f.connect(g); g.connect(master); o.start(); return { o, g }; };
    letto = { rombo: nodo('lowpass', 180, 0.6), vento: nodo('bandpass', 700, 0.7), fischio: nodo('bandpass', 2600, 14), a: osc(), b: osc() };
  }
  const t = ac.currentTime, k = 0.25, v = st.acceso ? 1 : 0, d = st.danno, giu = 1 - st.quota, sp = st.spento ? 0.15 : 1;
  const metti = (p, x) => p.setTargetAtTime(x, t, k);
  metti(letto.rombo.g.gain, v * (0.3 + 0.12 * d) * (0.35 + 0.65 * sp)); metti(letto.rombo.f.frequency, 150 + 90 * st.quota * sp);
  metti(letto.vento.g.gain, v * (0.05 + 0.16 * giu + 0.12 * d)); metti(letto.vento.f.frequency, 500 + 900 * giu);
  metti(letto.fischio.g.gain, v * 0.12 * sp); metti(letto.fischio.f.frequency, 2700 * (0.6 + 0.4 * sp) - 900 * d);
  const tremo = d > 0.3 ? Math.sin(t * 23) * 9 * d : 0;
  metti(letto.a.g.gain, v * 0.05 * sp); metti(letto.b.g.gain, v * (0.05 + 0.03 * d)); metti(letto.a.o.frequency, 92 * (0.5 + 0.5 * sp) - 12 * d); metti(letto.b.o.frequency, 94.5 * (0.5 + 0.5 * sp) - 30 * d + tremo);
}
