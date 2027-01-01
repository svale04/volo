/* Suoni sintetizzati, nessun file. TV: motori, vento, allarmi. Telefono: scatti dei comandi. */
let ac = null, master = null, bianco = null, letto = null;
export function accendi(vol) {
  try {
    if (!ac) {
      const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
      ac = new C({ latencyHint: 'interactive' }); master = ac.createGain(); master.gain.value = vol === undefined ? 0.8 : vol;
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
/* Sintesi modale: un urto eccita alcune risonanze che si spengono in fretta.
   Ogni pezzo = [urto (s), luce del rumore (Hz), rumore 0-1, [frequenza, durata (s), forza], ...] */
const PEZZI = {
  b: { giu: [0.0022, 3200, 0.55, [165, 0.045, 1], [410, 0.03, 0.6], [1180, 0.016, 0.45], [2650, 0.01, 0.3]], su: [0.0016, 4600, 0.5, [240, 0.028, 0.6], [1480, 0.014, 0.5], [3300, 0.008, 0.35]] },
  l: { giu: [0.001, 3000, 0.25, [520, 0.012, 0.3]], su: [0.001, 3000, 0.2, [520, 0.01, 0.2]], scatto: [0.0012, 6200, 0.7, [310, 0.03, 0.9], [1750, 0.035, 0.8], [3120, 0.045, 0.7], [5240, 0.03, 0.5], [7400, 0.018, 0.3]] },
  m: { giu: [0.001, 2600, 0.2, [300, 0.012, 0.3]], su: [0.001, 2600, 0.15, [300, 0.01, 0.2]], scatto: [0.0014, 4200, 0.55, [205, 0.038, 1], [890, 0.024, 0.7], [2280, 0.018, 0.5], [4100, 0.012, 0.3]] },
  c: { giu: [0.002, 1800, 0.3, [260, 0.02, 0.35]], su: [0.002, 2200, 0.25, [320, 0.016, 0.3]], scatto: [0.0015, 3600, 0.5, [240, 0.03, 0.9], [1320, 0.018, 0.5], [3600, 0.01, 0.3]], tacca: [0.001, 3900, 0.4, [380, 0.014, 0.5], [1900, 0.01, 0.4]] },
  h: { giu: [0.004, 1500, 0.5, [88, 0.09, 1.2], [215, 0.05, 0.7], [640, 0.028, 0.35], [1900, 0.012, 0.2]], su: [0.003, 2400, 0.45, [130, 0.055, 0.8], [930, 0.05, 0.35], [2100, 0.04, 0.2]] },
};
const fatti = {};
function colpo(z, forza) {
  const k = z[3][0] + '.' + z[1], n = Math.floor(Math.random() * 4); let b = (fatti[k] || (fatti[k] = []))[n];
  if (!b) {          /* quattro varianti per pezzo: due pressioni non suonano mai identiche */
    const sr = ac.sampleRate, L = Math.floor(sr * 0.16); b = ac.createBuffer(1, L, sr); const d = b.getChannelData(0), al = 1 - Math.exp(-6.2832 * z[1] / sr); let lp = 0, max = 0.001;
    const modi = z.slice(3).map(m => [m[0] * (0.97 + Math.random() * 0.06), m[1] * (0.85 + Math.random() * 0.3), m[2] * (0.8 + Math.random() * 0.4), Math.random() * 0.4]);
    for (let i = 0; i < L; i++) { const t = i / sr; lp += al * ((Math.random() * 2 - 1) - lp); let x = lp * z[2] * Math.exp(-t / (z[0] * 2.2)) * 3; for (const m of modi) x += Math.sin(6.2832 * m[0] * t + m[3]) * m[2] * Math.exp(-t / m[1]) * (1 - Math.exp(-t / 0.0004)); d[i] = x; if (Math.abs(x) > max) max = Math.abs(x); }
    for (let i = 0; i < L; i++) d[i] = d[i] / max * 0.9 * Math.min(1, (L - i) / 400); fatti[k][n] = b;
  }
  const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = b; s.playbackRate.value = 0.97 + Math.random() * 0.06; g.gain.value = forza * (0.8 + Math.random() * 0.2); s.connect(g); g.connect(master); s.start();
}
const S = {
  /* comandi: ogni pezzo ha i suoi modi di vibrare, come un oggetto vero (vedi "colpo") */
  giu(t) { colpo(PEZZI[t || 'b'].giu, 1); },
  su(t) { colpo(PEZZI[t || 'b'].su, 0.7); },
  scatto(t) { colpo(PEZZI[t || 'l'].scatto || PEZZI.l.scatto, 1); },
  tacca(t) { colpo(PEZZI[t || 'c'].tacca || PEZZI.c.tacca, 0.75); },
  scorri() { for (let i = 0; i < 13; i++) { const q = 0.022 * i + 0.0016 * i * i; soffio('bandpass', 1900 + Math.random() * 500, 1300, 7, 0.022, 0.3, q); } soffio('lowpass', 420, 190, 1.2, 0.5, 0.35); },   // ingranaggi del rullo
  aggancio() { colpo(PEZZI.l.scatto, 0.8); tono(120, 62, 0.07, 0.35, 'triangle'); },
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
export function suona(nome, x) { if (pronto() && S[nome]) { try { S[nome](x); } catch (e) {} } }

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
