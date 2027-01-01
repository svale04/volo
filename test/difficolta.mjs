import { partita } from './bot.mjs';
const N = +process.argv[2] || 120; const arg = process.argv[3];
for (const modo of arg ? [arg] : ['insieme', 'sabotatore', 'butta']) for (const n of [1, 3, 4, 5, 6, 8, 10]) {
  if (modo === 'sabotatore' && n < 4) continue;
  const perT = [0,0,0,0,0], okT = [0,0,0,0,0]; let ok = 0, scad = 0, fatti = 0, emg = 0, dur = 0; const dove = {};
  for (let s = 1; s <= N; s++) { const { S, ev, esito } = partita({ n, modo, seed: s, guarda: (e, d, M) => { if (e === 'ok') okT[M.S.tratta]++; if (e === 'scaduto') perT[M.S.tratta]++; } }); if (esito === 'atterrati') ok++; else { const k = esito + (S.tratta + 1); dove[k] = (dove[k] || 0) + 1; } scad += ev.scaduto || 0; fatti += ev.ok || 0; dur += S.t; }
  console.log(modo.padEnd(10), 'n=' + n, 'atterra', Math.round(ok / N * 100) + '%', 'ordini ok', Math.round(fatti / (fatti + scad) * 100) + '%', 'min', (dur / N / 60000).toFixed(1), JSON.stringify(dove), okT.map((o, i) => Math.round(o / (o + perT[i]) * 100)).join('/'));
}
