/* Conta ordini generati: nessuno impossibile, doppio o già soddisfatto */
import { partita } from './bot.mjs'; import { COMANDI, quanti, testoOrdine } from '../src/comandi.js';
let tot = 0, suo = 0; const err = []; const usati = new Set();
for (let s = 1; tot < 6000; s++) for (const [modo, n] of [['insieme', 3], ['insieme', 10], ['sabotatore', 4], ['sabotatore', 8], ['butta', 3], ['butta', 7]])
  partita({ n, modo, seed: s, guarda(ev, d, M) {
    if (ev !== 'ordine') return; tot++; const { p, o } = d; usati.add(o.x);
    const con = M.tutti().filter(q => q.c.some(c => c.x === o.x));
    if (con.length !== 1) err.push('comando presente ' + con.length + ' volte'); const q = con[0]; if (!q) return;
    if (!q.on || q.st !== 'a') err.push('pilota non disponibile');
    if (M.tutti().filter(z => z.o && z.o.x === o.x).length !== 1) err.push('ordine doppio');
    const c = q.c.find(c => c.x === o.x), k = quanti(COMANDI[o.x]);
    if (k && (o.v === c.v || o.v < 0 || o.v >= k)) err.push('già soddisfatto o fuori scala');
    if (!testoOrdine(o.x, o.v).toLowerCase().includes(COMANDI[o.x].k.toLowerCase())) err.push('senza parola chiave');
    if (M.piloti().length > 1 && q === p) suo++; if (q.c.length > 8) err.push('troppi comandi');
    const ids = M.tutti().flatMap(z => z.c.map(c => c.x)); if (new Set(ids).size !== ids.length) err.push('comandi doppi sui telefoni');
  } });
console.log(tot, 'ordini; su un comando proprio', (suo / tot * 100).toFixed(1) + '%; comandi diversi usati', usati.size + '/' + COMANDI.length, err.length ? [...new Set(err)] : 'nessun errore');
process.exit(err.length ? 1 : 0);
