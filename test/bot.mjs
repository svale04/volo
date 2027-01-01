/* Giocatori simulati "medi": leggono, urlano, qualcuno capisce male, chi ha il comando lo cerca e lo tocca. */
import { creaMotore, statoIniziale, EMERGENZE, DUR } from '../src/motore.js';
import { COMANDI, quanti } from '../src/comandi.js';
export function rng(s) { return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
export function partita({ n, modo = 'insieme', seed = 1, abil = 1, diff = 'normale', guarda }) {
  const R = rng(seed * 7919 + n), S = statoIniziale(seed * 104729 + n), ev = {};
  let M; const coda = {}, visti = {}, emVisti = {};
  const norm = () => Math.sqrt(-2 * Math.log(1 - R())) * Math.cos(6.28 * R());
  abil *= Math.exp(0.1 * norm());            /* ci sono gruppi più svegli e altri meno */
  const log = (med, sig) => med * Math.exp(sig * norm()) / abil;
  M = creaMotore(S, (nome, d) => { ev[nome] = (ev[nome] || 0) + 1; guarda && guarda(nome, d, M); });
  S.diff = diff;
  for (let i = 0; i < n; i++) M.aggiungi('P' + i, 'Bot' + i, 'x');
  M.inizia(modo);
  const occ = {}, msg = {}; const ids = Object.keys(S.P);
  ids.forEach(id => { occ[id] = 0; msg[id] = { s: 'a', sp: [0, 0, 0], ju: 0, ti: 0, em: [0, 0] }; });
  const eventi = []; let passi = 0;
  const poi = (ms, f) => eventi.push([S.t + ms, f]);
  while (S.fase !== 'fine' && passi++ < 20000) {
    M.tick(50);
    for (let i = eventi.length - 1; i >= 0; i--) if (eventi[i][0] <= S.t) { const f = eventi.splice(i, 1)[0][1]; f(); }
    for (const id of ids) {
      const p = S.P[id]; if (!p) continue;
      if (p.o && visti[id] !== p.o.k) {
        visti[id] = p.o.k; const k = p.o.k;
        const urla = giro => { if (!p.o || p.o.k !== k) return;
          poi(Math.max(0, occ[p.id] - S.t) * 0.5 + log(2100, 0.35) + (S.em ? 2500 : 0), () => { if (!p.o || p.o.k !== k) return;
            const q = M.tutti().find(z => z.c.some(c => c.x === p.o.x)); if (!q) return;
            const sordo = q === p ? 0.02 : 0.16 + 0.012 * M.lettori().length;
            if (R() < sordo) { poi(3000 / abil, () => urla(giro + 1)); return; }
            /* chi ha il comando fa una cosa alla volta */
            const fine = Math.max(S.t, occ[q.id]) + log(1500 + 260 * q.c.length, 0.45) + (COMANDI[p.o.x].t === 'h' ? 1100 : 0);
            occ[q.id] = fine;
            const agisci = () => { if (S.em && !S.em.fa) { poi(400, agisci); return; }
              if (!p.o || p.o.k !== k) return; const i = q.c.findIndex(c => c.x === p.o.x); if (i < 0) return;
              if (q.gag && q.gag[1] !== 'eredita' && q.gag[1] !== 'scambio' && q.gag[0] !== occ['g' + q.id]) { occ['g' + q.id] = q.gag[0]; poi(1500 + 2000 * R(), agisci); return; }
              if (R() < 0.05) { const j = Math.floor(R() * q.c.length); tocca(q, j, j === i ? null : undefined); poi(1200, agisci); return; }
              tocca(q, i, p.o.v); };
            poi(fine - S.t, agisci);
          }); };
        urla(0);
      }
      if (S.em && !S.em.fa && S.em.ph === 'on' && emVisti[id] !== S.em.k) {
        emVisti[id] = S.em.k; const k = S.em.k, r = R(), bene = r < 0.86 ? 10 : Math.floor(R() * 9);
        poi(Math.min(EMERGENZE[S.em.t] - 300, 2200 + 2500 * R()), () => { msg[id].em = [k, bene]; M.riceve(id, msg[id]); });
      }
      if (S.fase === 'atterraggio' && passi % 5 === 0) {
        const a = S.atr, err = a.x + a.v * 0.5; let u = -err * 1.3 * abil + norm() * 0.3; if (p.ro === 'sab') u = err; 
        poi(450, () => { msg[id].ti = Math.round(20 * Math.max(-1, Math.min(1, u))); M.riceve(id, msg[id]); });
      }
      if (S.fase === 'voto' && S.voto && (!p.vo || p.vo[0] !== S.voto.k) && S.ft > 2000) {
        const altri = M.aBordo().filter(q => q !== p), sab = altri.find(q => q.ro === 'sab');
        const v = R() < 0.2 ? '-' : sab && R() < 0.3 ? sab.id : altri[Math.floor(R() * altri.length)].id;
        M.riceve(id, Object.assign({}, msg[id], { vo: [S.voto.k, v] }));
      }
      if (p.ro === 'sab' && S.fase === 'volo' && S.t > S.spT + 3000 && R() < 0.01) { msg[id].sp[Math.floor(R() * 3)]++; M.riceve(id, msg[id]); }
      if (modo === 'butta' && M.puoSaltare(p) && R() < 0.0006 * Math.max(0, 55 - S.quota) / 10) { msg[id].ju++; M.riceve(id, msg[id]); }
    }
  }
  function tocca(q, i, v) { const c = q.c[i], x = COMANDI[c.x], k = quanti(x); if (v === null) return;
    const vals = q.c.map(z => z.v); vals[i] = k ? (v === undefined ? (c.v + 1) % k : v) : c.v + 1; M.riceve(q.id, Object.assign({}, msg[q.id], { r: q.r, v: vals })); }
  return { S, ev, esito: S.fin && S.fin.esito };
}
