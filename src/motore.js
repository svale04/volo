/* Le regole del gioco. Nessun DOM e nessun orologio: il tempo passa solo con tick(dt).
   Tutto lo stato sta in S ed è JSON puro, così la TV lo salva e riparte dopo un ricaricamento. */
import { COMANDI, quanti, testoOrdine } from './comandi.js';

export const TRATTE = [
  { nome: 'Mattino', tempo: 16000, comandi: 4, gag: [] },
  { nome: 'Pomeriggio', tempo: 13000, comandi: 4, gag: ['sugo'] },
  { nome: 'Tramonto', tempo: 12000, comandi: 5, gag: ['scambio'] },
  { nome: 'Temporale', tempo: 10000, comandi: 5, gag: ['buio'] },
  { nome: 'Alba', tempo: 8000, comandi: 6, gag: ['sugo', 'scambio', 'buio'] },
];
export const DUR = { intro: 20000, volo: 85000, scalo: 12000, voto: 26000, esito: 6500, pre: 3000, pista: 5000, atterraggio: 12000 };
export const EMERGENZE = { turbolenza: 5000, motore: 7000, ostacolo: 6000, ispettore: 7000 };
export const GRAZIA = 800;       /* ritardo di rete concesso prima di dichiarare scaduto un ordine */
export const MAX_GIOCATORI = 10;
const MAX_COMANDI = 8, CARICO_MAX = 3, RICARICA_SPIE = 13000;
/* pesi della quota: vengono divisi per il numero di ordini in corso */
export const PESI = { ok: 5, scaduto: 30, errore: 4, calo: [0.05, 0.12, 0.2, 0.28, 0.34] };
const DIFF = { facile: 1.25, normale: 1, difficile: 0.85 };

const lim = (x, a, b) => (x < a ? a : x > b ? b : x);

export function statoIniziale(seed) {
  return { v: 1, g: 0, seed: (seed >>> 0) || 1, t: 0, fase: 'lobby', ft: 0, modo: 'insieme', diff: 'normale', allen: false, tratta: 0,
    quota: 70, pezzi: 0, danno: 0, k: 1, P: {}, em: null, emQ: [], emT: [], gag: null, gagT: 0, spT: 0, voto: null, smasch: false, atr: null, fin: null, recenti: [], pausa: false };
}

export function creaMotore(S, emetti = () => {}) {
  /* ---- utilità ---- */
  const caso = () => { S.seed = (S.seed + 0x6D2B79F5) >>> 0; let t = S.seed; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const intero = n => Math.floor(caso() * n);
  const mischia = a => { for (let i = a.length - 1; i > 0; i--) { const j = intero(i + 1); const x = a[i]; a[i] = a[j]; a[j] = x; } return a; };
  const chiave = () => ++S.k;
  const tutti = () => Object.keys(S.P).map(id => S.P[id]);
  const piloti = () => tutti().filter(p => p.st === 'a' && p.on && p.c.length);
  const aBordo = () => tutti().filter(p => p.st === 'a' && !p.attesa);
  /* chi è stato scoperto a sabotare non legge più ordini: tacendo farebbe cadere l'aereo lo stesso */
  const scoperto = p => p.st === 't' && p.ro === 'sab';
  const lettori = () => tutti().filter(p => p.on && ((p.st === 'a' && p.c.length) || (p.st === 't' && !scoperto(p))));
  /* all'inizio l'aereo è basso: un tetto di quota fa sentire gli errori anche nelle prime fasi */
  const tetto = () => (S.allen ? 100 : [80, 84, 90, 100, 100][S.tratta]);
  const quota = d => { S.quota = lim(S.quota + d, S.allen ? 12 : 0, Math.max(tetto(), Math.min(S.quota, 100))); };
  const durTratta = () => (S.allen ? 50000 : DUR.volo);
  const ultima = () => (S.allen ? 1 : 4);
  /* i primi 25 secondi servono a capire: ordini più lunghi e nessuna punizione per i tocchi a caso */
  const scuola = () => !S.allen && S.tratta === 0 && S.ft < 25000;
  const durIntro = () => (S.visti && S.visti[S.modo] > 1 && S.modo !== 'sabotatore' ? 10000 : DUR.intro);
  const tempoOrdine = () => (scuola() ? 1.35 : 1) * (S.allen ? [18000, 15000][S.tratta] || 15000 : TRATTE[S.tratta].tempo) * (DIFF[S.diff] || 1) * (S.modo === 'butta' && aBordo().length === 1 ? 0.7 : 1);      /* da soli non c'è nessuno da ascoltare: meno tempo */

  function fase(f) { S.fase = f; S.ft = 0; emetti('fase', f); }
  const nuoveStat = () => ({ letti: 0, fatti: 0, err: 0, scad: 0, salva: 0, emg: 0, ms: 0 });

  /* ---- giocatori ---- */
  function aggiungi(id, n, e) {
    let p = S.P[id];
    if (p) { p.n = n; p.e = e; return p; }
    if (Object.keys(S.P).length >= MAX_GIOCATORI) return null;
    p = S.P[id] = { id, n, e, st: 'a', on: true, attesa: S.fase !== 'lobby', go: false, ro: '', r: 0, c: [], o: null, pross: 0, bk: 0, ju: 0, sp: [0, 0, 0], em: [0, 0], ti: 0, vo: null, gag: null, rev: 0, stat: nuoveStat() };
    emetti('entra', p);
    return p;
  }
  function togli(id) { const p = S.P[id]; if (!p) return; annullaVerso(p); delete S.P[id]; emetti('esce', p); }
  function presenza(id, on) {
    const p = S.P[id]; if (!p || p.on === on) return;
    p.on = on;
    if (!on) { p.o = null; annullaVerso(p); } else { p.pross = S.t + 1200; p.rev++; }
    emetti('presenza', p);
  }

  /* ---- ordini ---- */
  const occupati = () => { const m = {}; tutti().forEach(p => { if (p.o) m[p.o.x] = p; }); return m; };
  function dove(x) { for (const p of tutti()) { const i = p.c.findIndex(c => c.x === x); if (i >= 0) return [p, i]; } return null; }
  function annullaVerso(p) { const miei = {}; p.c.forEach(c => { miei[c.x] = 1; }); tutti().forEach(q => { if (q.o && miei[q.o.x]) { q.o = null; q.pross = S.t + 400; } }); }

  function assegna(p) {
    const occ = occupati(), pil = piloti();
    const cand = pil.map(q => ({ q, carico: q.c.filter(c => occ[c.x]).length, lib: q.c.filter(c => !occ[c.x]) }))
      .filter(x => x.lib.length && x.carico < CARICO_MAX);
    let altri = cand.filter(x => x.q !== p);
    const mio = cand.filter(x => x.q === p);
    if (!altri.length && !mio.length) return false;
    let scelto;
    if (mio.length && (!altri.length || caso() < 0.1)) scelto = mio[0];
    else {
      if (!altri.length) return false;
      if (caso() < 0.7) { const min = Math.min(...altri.map(x => x.carico)); altri = altri.filter(x => x.carico === min); }
      scelto = altri[intero(altri.length)];
    }
    let lib = scelto.lib.filter(c => S.recenti.indexOf(c.x) < 0);
    if (!lib.length) lib = scelto.lib;
    const c = lib[intero(lib.length)], n = quanti(COMANDI[c.x]);
    let v = 0;
    if (n) { v = intero(n - 1); if (v >= c.v) v++; }
    const d = Math.round(tempoOrdine());
    p.o = { k: chiave(), x: c.x, v, d, l: d, n: 0 };
    S.recenti.push(c.x); if (S.recenti.length > 6) S.recenti.shift();
    emetti('ordine', { p, o: p.o, di: scelto.q });
    return true;
  }
  /* in pochi a bordo, con un traditore o dopo i lanci, ogni errore pesa meno: altrimenti non si atterra mai */
  const dolce = () => { const n = piloti().length; return S.modo === 'insieme' ? (n <= 3 ? 0.8 : n === 4 ? 0.92 : 1) : n <= 2 ? 0.66 : n === 3 ? 0.74 : n === 4 ? 0.88 : 1.02; };
  /* lanciarsi presto deve valere qualcosa: il bottino cresce poco da una fase all'altra */
  const bottino = () => 24 + 4 * S.tratta;
  const peso = () => Math.max(1, lettori().length);

  function riuscito(p, chi) {
    const o = p.o; p.o = null; p.es = [o.k, 1]; p.pross = S.t + 550; p.zi = 0;
    quota(PESI.ok / peso()); S.serie = (S.serie || 0) + 1;
    if (S.sera && S.serie > S.sera.serie) S.sera.serie = S.serie;
    if (S.serie % 10 === 0) { quota(4); emetti('serie', S.serie); }
    p.stat.letti++; chi.stat.fatti++; chi.stat.ms += o.d - o.l; if (o.l < 2000) chi.stat.salva++;
    if (S.modo === 'butta') { const premio = 4 * bottino(); p.bk += premio; if (chi !== p) chi.bk += premio; }
    if (chi !== p) chi.tc = [chiave(), 1];
    emetti('ok', { p, chi, o });
  }
  function scaduto(p) {
    const o = p.o, w = dove(o.x); p.o = null; p.es = [o.k, 0]; p.pross = S.t + 900; S.serie = 0;
    /* una sola persona che non urla non deve far cadere tutti: i suoi ordini persi di fila pesano sempre meno */
    const pz = [1, 0.75, 0.5][Math.min(2, p.zi || 0)]; p.zi = (p.zi || 0) + 1;
    quota(-PESI.scaduto * dolce() * pz / peso()); p.stat.scad++; S.pezzi++;
    S.danno = lim(S.danno + 0.5 / (peso() * 3.2), 0, 1);
    emetti('scaduto', { p, o, di: w && w[0] });
  }
  function tocco(p, i, val) {
    const c = p.c[i], x = COMANDI[c.x], n = quanti(x);
    if (!Number.isInteger(val) || val < 0) return;
    if (n ? val >= n : val <= c.v) return;
    c.v = val;
    if (S.fase !== 'volo') return;
    const q = tutti().find(z => z.o && z.o.x === c.x);
    if (q) { if (!n || q.o.v === val) { c.ok = S.t; riuscito(q, p); } return; }     /* comando giusto, valore di passaggio: non costa */
    if (S.em && !S.em.fa) return;
    if (S.t - (c.ok === undefined ? -1e9 : c.ok) < 900) return;       /* doppio tocco dopo averlo azzeccato: non si punisce */
    p.tc = [chiave(), 0];
    if (!scuola()) { quota(-PESI.errore / peso() * 0.5); p.stat.err++; S.serie = 0; }
    emetti('errore', { p, x: c.x });
  }

  /* ---- mazzi di comandi ---- */
  function distribuisci() {
    /* prima i comandi del capitolo in corso; con tanti giocatori si aggiungono quelli dei capitoli vicini */
    const ids = mischia(COMANDI.map(c => c.id)).sort((a, z) => Math.abs(COMANDI[a].cap - S.tratta) - Math.abs(COMANDI[z].cap - S.tratta)),
      chi = tutti().filter(p => p.st === 'a'), per = S.allen ? 5 : TRATTE[S.tratta].comandi;
    const tipi = { b: 0, l: 0, c: 0, m: 0, h: 0 };
    chi.forEach(p => {
      p.attesa = false; p.c = []; p.r = chiave(); p.o = null;
      const mio = Object.assign({}, tipi);
      for (let i = 0; i < ids.length && p.c.length < per; i++) {
        const x = COMANDI[ids[i]];
        if (mio[x.t] >= 2) continue;              /* pannelli vari: mai più di due comandi dello stesso tipo */
        mio[x.t]++; ids.splice(i, 1); i--;
        const n = quanti(x);
        p.c.push({ x: x.id, v: n ? intero(n) : 0 });
      }
    });
    tutti().forEach(p => { if (p.st !== 'a') { p.c = []; p.r = chiave(); p.o = null; } p.gag = null; });
  }

  /* ---- avvio e tratte ---- */
  function inizia(modo) {
    const chi = tutti().filter(p => p.on);
    tutti().forEach(p => { if (!p.on) delete S.P[p.id]; });
    if (!chi.length) return false;
    S.allen = chi.length < 3;
    S.modo = S.allen ? 'insieme' : modo === 'sabotatore' && chi.length < 4 ? 'insieme' : modo;
    Object.assign(S, { g: S.g + 1, tratta: 0, quota: 70, pezzi: 0, danno: 0, em: null, gag: null, voto: null, smasch: false, atr: null, fin: null, recenti: [], spT: 0, spF: -1, emQ: [], tocchi: 0, serie: 0, bassa: false, ferma: false });
    S.visti = S.visti || {}; S.visti[S.modo] = (S.visti[S.modo] || 0) + (S.allen ? 0 : 1); S.sera = S.sera || { voli: 0, giu: 0, serie: 0 };
    chi.forEach(p => Object.assign(p, { st: 'a', ro: '', attesa: false, bk: 0, o: null, gag: null, vo: null, tc: null, sk: 0, zi: 0, sc: 0, stat: nuoveStat() }));
    if (S.modo === 'sabotatore') chi[intero(chi.length)].ro = 'sab';
    distribuisci(); fase('intro');
    return true;
  }
  function tipoEmergenza() {
    const tipi = ['turbolenza', 'motore', 'ostacolo', 'ispettore'];
    S.emQ = S.emQ.filter(x => tipi.indexOf(x) >= 0);
    if (!S.emQ.length) S.emQ = mischia(tipi);
    return S.emQ.shift();
  }
  function decolla() {
    const d = durTratta();
    S.emT = S.tratta === 0 ? [d * (0.5 + caso() * 0.12)] : [d * (0.26 + caso() * 0.1), d * (0.66 + caso() * 0.1)];
    S.gagT = 9000 + caso() * 5000; S.em = null; S.spT = S.t + 6000;
    tutti().forEach((p, i) => { p.pross = S.t + 1200 + i * 350; });
    fase('volo');
  }
  function prossimaTratta() { S.tratta++; S.voto = null; distribuisci(); decolla(); }
  function fineTratta() {
    tutti().forEach(p => { p.o = null; p.gag = null; });
    S.em = null; quota(S.tratta === 3 && S.quota < 50 ? 16 : 6);      /* chi arriva basso all'ultima fase ha ancora una possibilità */
    if (S.tratta >= ultima()) { S.atr = { x: 0, v: 0, u: 0, f: caso() * 6.28, s: caso() < 0.5 ? -1 : 1 }; tutti().forEach(p => { p.ti = 0; }); fase('atterraggio'); } else fase('scalo');
  }

  /* ---- voto ---- */
  const siVota = () => S.modo === 'sabotatore' && !S.smasch && aBordo().length > 2;
  function chiudiVoto() {
    const c = {}; let max = 0, chi = null, pari = false;
    aBordo().filter(p => p.on || (p.vo && p.vo[0] === S.voto.k)).forEach(p => { const v = p.vo && p.vo[0] === S.voto.k ? p.vo[1] : '-'; c[v] = (c[v] || 0) + 1; });
    for (const id in c) { if (c[id] > max) { max = c[id]; chi = id; pari = false; } else if (c[id] === max) pari = true; }
    const p = !pari && max >= 2 && chi !== '-' ? S.P[chi] : null;
    S.voto.conta = c; S.voto.fuori = p ? p.id : ''; S.voto.era = !!(p && p.ro === 'sab');
    if (p) { p.st = 't'; p.c = []; p.r = chiave(); p.o = null; if (S.voto.era) S.smasch = true; }
    fase('esito'); emetti('esito', { p, era: S.voto.era });
  }

  /* ---- emergenze ---- */
  function avviaEm(tipo, falsa) {
    S.em = { k: chiave(), t: tipo, ph: 'pre', l: DUR.pre, d: caso() < 0.5 ? -1 : 1, fa: falsa ? 1 : 0 };
    emetti('emergenza', S.em);
  }
  function chiudiEm() {
    const em = S.em; S.em = null;
    if (em.fa) { tutti().forEach(p => { if (p.o) p.o.n++; }); quota(-6); emetti('falso', em); return; }
    const chi = lettori(); let somma = 0; const male = [];
    chi.forEach(p => { const pr = p.em[0] === em.k ? lim(p.em[1], 0, 10) / 10 : 0; somma += pr; if (pr < 0.95) { male.push(p); p.stat.emg++; } });
    const f = chi.length ? somma / chi.length : 1;
    quota(f >= 0.95 ? 5 : 2 - 13 * (1 - f));
    if (f < 0.5) { S.pezzi++; S.danno = lim(S.danno + 0.08, 0, 1); }
    tutti().forEach(p => { if (p.o) { p.o.l = Math.max(p.o.l, Math.min(p.o.d, 4500)); p.o.n++; } else p.pross = Math.max(p.pross, S.t + 500); });
    emetti('emFine', { em, f, male });
  }

  /* ---- complicazioni ---- */
  function daiGag(p, tipo, ms, par) { p.gag = [chiave(), tipo, ms, par || 0]; }
  function complica() {
    const g = S.allen ? [] : TRATTE[S.tratta].gag; if (!g.length) return;
    const tipo = g[intero(g.length)], pil = mischia(piloti()); if (!pil.length) return;
    if (tipo === 'buio') { pil.forEach(p => daiGag(p, 'buio', 4500)); emetti('gag', { tipo, chi: pil }); } else if (tipo === 'sugo') {
      const chi = pil.slice(0, pil.length > 5 ? 2 : 1); chi.forEach(p => daiGag(p, 'sugo', 12000)); emetti('gag', { tipo, chi });
    } else if (pil.length > 1) {
      const [a, z] = pil, c = a.c; a.c = z.c; z.c = c; a.r = chiave(); z.r = chiave();
      daiGag(a, 'scambio', 2500, z.n); daiGag(z, 'scambio', 2500, a.n); emetti('gag', { tipo, chi: [a, z] });
    }
  }

  /* ---- sabotatore e paracadute ---- */
  function spia(p, i) {
    if (S.modo !== 'sabotatore' || p.ro !== 'sab' || p.st !== 'a' || S.fase !== 'volo' || S.em || S.t < S.spT) return;
    const altri = mischia(piloti().filter(q => q !== p)); if (!altri.length) return;
    if (i === 1 && !altri.some(z => z.o)) i = 0;                          /* nessun ordine da accorciare: il colpo non va sprecato */
    if (i === 2) { if (S.spF === S.tratta) return; S.spF = S.tratta; }      /* una finta emergenza per tratta, non di più */
    S.spT = S.t + RICARICA_SPIE; p.sk = chiave();
    if (i === 0 && altri.length) { const q = altri[0], ks = q.c.map(c => COMANDI[c.x].k); ks.push(ks.shift()); daiGag(q, 'etichette', 9000, ks); emetti('sabota', { tipo: 'etichette', q }); }
    if (i === 1) { const q = altri.filter(z => z.o)[0]; if (q) { q.o.l = Math.max(1500, q.o.l * 0.45); q.o.n++; emetti('sabota', { tipo: 'tempo', q }); } }
    if (i === 2) { avviaEm(['turbolenza', 'motore', 'ostacolo', 'ispettore'][intero(4)], true); }
  }
  const puoSaltare = p => S.modo === 'butta' && p.st === 'a' && !p.attesa && S.fase === 'volo' && S.tratta > 0 && !S.em && S.quota >= 25;      /* sotto quota 25 è troppo tardi per lanciarsi */
  function salta(p) {
    if (!puoSaltare(p)) return false;
    p.st = 's'; p.o = null; const c = p.c; p.c = []; p.r = chiave(); p.gag = null;
    const pil = mischia(piloti()); let toccati = {};
    for (const x of c) { const q = pil.filter(z => z.c.length < MAX_COMANDI).sort((a, z) => a.c.length - z.c.length)[0]; if (q) { q.c.push(x); toccati[q.id] = q; } else tutti().forEach(z => { if (z.o && z.o.x === x.x) { z.o = null; z.pross = S.t + 400; } }); }
    for (const id in toccati) { toccati[id].r = chiave(); daiGag(toccati[id], 'eredita', 2500, p.n); }
    emetti('salto', p);
    if (!aBordo().length) finisci('vuoto');
    return true;
  }

  /* ---- fine ---- */
  function finisci(esito) {
    if (S.fase === 'fine') return;
    tutti().forEach(p => { p.o = null; p.gag = null; }); S.em = null;
    const ok = esito === 'atterrati', chi = tutti().filter(p => !p.attesa);
    if (!ok) { S.quota = 0; S.danno = Math.max(S.danno, 0.85); }
    if (!S.allen && S.sera) { S.sera.voli++; if (ok) S.sera.giu++; }
    let vince = [];
    if (S.modo === 'sabotatore') vince = chi.filter(p => (p.ro === 'sab') !== ok);
    else if (S.modo === 'butta') {
      chi.forEach(p => { p.fin = p.st === 's' ? Math.round(p.bk * (p.sc && (p.sc === 1) === ok ? 1.5 : 1)) : ok ? p.bk * 3 : 0; });
      const m = Math.max(0, ...chi.map(p => p.fin)); vince = m > 0 ? chi.filter(p => p.fin === m) : [];
    } else vince = ok ? chi : [];
    /* quattro premi, possibilmente a quattro persone diverse */
    const voci = [['urlatore', p => p.stat.letti + 0.01], ['burro', p => p.stat.err * 2 + p.stat.emg], ['fata', p => p.stat.fatti * 2 - p.stat.err * 1.5], ['eroe', p => p.stat.salva * 3 + p.stat.fatti * 0.5]];
    const presi = {}, premi = [], valore = { urlatore: p => p.stat.letti, burro: p => p.stat.err, fata: p => p.stat.fatti, eroe: p => p.stat.salva };
    voci.forEach(([nome, f]) => {
      const ord = chi.slice().sort((a, z) => f(z) - f(a)); if (!ord.length || (nome === 'fata' && !ord.some(p => valore.fata(p))) || (nome === 'urlatore' && !ord.some(p => valore.urlatore(p)))) return;
      const p = ord.find(q => !presi[q.id]) || ord[0]; presi[p.id] = 1;
      const s = p.stat; premi.push([nome, p.id, nome === 'urlatore' ? s.letti : nome === 'burro' ? s.err : nome === 'fata' ? s.fatti : s.salva]);
    });
    const sab = tutti().find(p => p.ro === 'sab');
    S.fin = { esito, premi, vince: vince.map(p => p.id), sab: sab ? sab.id : '', tit: intero(1000), cl: S.modo === 'butta' ? chi.slice().sort((a, z) => z.fin - a.fin).map(p => [p.id, p.fin]) : null };
    fase('fine'); emetti('fine', S.fin);
  }

  /* ---- il tempo ---- */
  function passo(dt) {
    S.t += dt;
    if (S.fase === 'lobby' || S.fase === 'fine') { S.ft += dt; return; }
    S.pausa = !tutti().some(p => p.on && p.st !== 's');
    if (S.pausa) {
      S.pausaT = (S.pausaT || 0) + dt;
      if (S.pausaT > 90000 && tutti().some(p => p.on)) finisci('caduti');       /* chi si è lanciato non resta ad aspettare per sempre */
      return;
    }
    S.pausaT = 0; S.ft += dt;
    if (S.fase === 'intro') { if (S.ft >= durIntro()) decolla(); return; }
    if (S.fase === 'scalo') { if (S.ft >= DUR.scalo) { if (siVota()) { S.voto = { k: chiave() }; fase('voto'); } else prossimaTratta(); } return; }
    if (S.fase === 'voto') {
      const chi = aBordo().filter(p => p.on);
      if (S.ft >= DUR.voto || (S.ft > 3000 && chi.length && chi.every(p => p.vo && p.vo[0] === S.voto.k))) chiudiVoto();
      return;
    }
    if (S.fase === 'esito') { if (S.ft >= DUR.esito) prossimaTratta(); return; }
    if (S.fase === 'atterraggio') return atterra(dt);

    /* volo */
    if (S.em) {
      S.em.l -= dt;
      if (S.em.l <= 0) {
        if (S.em.ph === 'pre' && !S.em.fa) { S.em.ph = 'on'; S.em.l = EMERGENZE[S.em.t]; emetti('emVia', S.em); } else chiudiEm();
      } else if (S.em.ph === 'on' && S.em.t !== 'turbolenza') {
        const chi = lettori(), k = S.em.k;
        if (chi.length && chi.every(p => p.em[0] === k && p.em[1] >= 10)) chiudiEm();
      }
      /* nella finta si ferma anche la tratta: fa perdere il ritmo e un po' di quota, non la partita */
      if (S.em) { if (S.em.fa) S.ft -= dt; return; }
    }
    if (S.modo === 'butta') aBordo().forEach(p => { p.bk += dt / 1000 * bottino(); });
    quota(-PESI.calo[S.tratta] * dt / 1000 * (S.allen ? 0.4 : 1));
    for (const p of lettori()) {
      if (p.o) { p.o.l -= dt; if (p.o.l <= -GRAZIA) scaduto(p); } else if (S.t >= p.pross && S.ft < durTratta() - 4000) { if (!assegna(p)) p.pross = S.t + 600; }
    }
    if (S.quota <= 0) { finisci('caduti'); return; }
    if (S.quota < 22 && !S.bassa) { S.bassa = true; emetti('bassa', S.quota); } else if (S.quota > 35) S.bassa = false;
    if (S.ft >= S.gagT) { S.gagT = S.ft + 15000 + caso() * 6000; if (S.ft < durTratta() - 8000) complica(); }
    if (!S.em && S.emT.length && S.ft >= S.emT[0]) { S.emT.shift(); avviaEm(tipoEmergenza()); }
    if (S.ft >= durTratta() && !S.em) fineTratta();
  }
  function atterra(dt) {
    const a = S.atr, s = dt / 1000;
    const chi = tutti().filter(p => p.on && p.st !== 's' && !p.attesa && !scoperto(p));
    a.u = chi.length ? chi.reduce((t, p) => t + lim(p.ti, -20, 20) / 20, 0) / chi.length : 0;
    if (S.ft < DUR.pista) return;
    const t = (S.ft - DUR.pista) / 1000;
    a.vento = a.s * (Math.sin(t * 0.9 + a.f) * 0.5 + Math.sin(t * 2.1 + a.f * 2) * 0.28 + 0.16);
    a.v += ((a.vento * 0.5 + a.u * 0.85) - a.v) * Math.min(1, s * 2.6);
    a.x = lim(a.x + a.v * s, -1.3, 1.3);
    a.m = margine();
    if (S.ft >= DUR.pista + DUR.atterraggio) finisci(S.allen || Math.abs(a.x) <= a.m ? 'atterrati' : 'fuoripista');
  }
  const margine = () => 0.25 + 0.3 * S.quota / 100;

  /* ---- messaggi dai telefoni (non fidati: si controlla tutto) ---- */
  function riceve(id, msg) {
    const p = S.P[id]; if (!p || !msg || typeof msg !== 'object') return;
    if (typeof msg.s === 'string' && msg.s !== p.ses) { const prima = p.ses; p.ses = msg.s.slice(0, 12); if (prima) { p.rev++; if (p.o) p.o.n++; } p.ju = +msg.ju || 0; p.sp = Array.isArray(msg.sp) ? msg.sp.slice(0, 3).map(x => +x || 0) : [0, 0, 0]; }
    p.go = !!msg.go;
    if (Array.isArray(msg.em)) { const k = +msg.em[0], v = +msg.em[1]; if (k === k && v === v) p.em = [k, v]; }
    if (p.st === 's' && S.fase !== 'fine' && !p.sc && (+msg.sc === 1 || +msg.sc === 2)) p.sc = +msg.sc;
    p.ti = lim(Math.round(+msg.ti) || 0, -20, 20);
    if (Array.isArray(msg.vo) && S.voto && S.fase === 'voto' && +msg.vo[0] === S.voto.k && p.st === 'a' && !p.attesa && (msg.vo[1] === '-' || (S.P[msg.vo[1]] && S.P[msg.vo[1]].st === 'a'))) p.vo = [S.voto.k, String(msg.vo[1])];
    if (!S.ferma && +msg.r === p.r && Array.isArray(msg.v)) { const r = p.r; for (let i = 0; i < p.c.length && p.r === r; i++) if (msg.v[i] !== undefined && msg.v[i] !== p.c[i].v) tocco(p, i, msg.v[i]); }
    if (Array.isArray(msg.sp)) for (let i = 0; i < 3; i++) { const n = +msg.sp[i] || 0; if (n > (p.sp[i] || 0)) { p.sp[i] = n; spia(p, i); } }
    if ((+msg.ju || 0) > p.ju) { p.ju = +msg.ju; if (p.st === 's' || scoperto(p)) emetti('pernacchia', p); else salta(p); }
  }

  /* ---- messaggi verso i telefoni ---- */
  function perTutti() {
    const m = { v: 1, g: S.g, ph: S.fase, md: S.modo, lg: S.tratta, al: Math.round(S.quota / 10) * 10, pl: tutti().map(p => [p.id, p.n, p.e, p.attesa ? 'w' : p.st, p.on ? 1 : 0, p.go ? 1 : 0]) };
    if (S.allen) m.tr = 1;
    if (S.ferma) m.pz = 1;
    if (S.em) { m.em = { k: S.em.k, t: S.em.t, ph: S.em.ph, d: S.em.d, ms: S.em.ph === 'on' ? EMERGENZE[S.em.t] : DUR.pre }; if (S.em.fa) m.em.fa = 1; }
    if (S.voto) { m.vt = { k: S.voto.k }; if (S.fase === 'esito') { m.vt.f = S.voto.fuori; m.vt.era = S.voto.era ? 1 : 0; } }
    if (S.fase === 'atterraggio') m.at = S.ft < DUR.pista ? 0 : 1;
    if (S.fin) m.fin = { e: S.fin.esito, p: S.fin.premi, w: S.fin.vince, s: S.fin.sab, c: S.fin.cl ? S.fin.cl.map(x => [x[0], Math.round(x[1])]) : 0 };
    return m;
  }
  function perUno(p) {
    const m = { g: S.g, r: p.r, n: p.rev, c: p.c.map(c => [c.x, c.v]), ro: p.ro, st: p.attesa ? 'w' : p.st, o: null };
    if (p.o) { const o = p.o; m.o = { k: o.k, x: o.x, v: o.v, d: o.d, l: o.ls === undefined || o.ns !== o.n ? (o.ns = o.n, o.ls = Math.round(Math.max(0, o.l))) : o.ls, n: o.n }; }
    if (S.modo === 'butta') m.bk = Math.round(p.bk / 50) * 50, m.ju = puoSaltare(p) ? 1 : 0;
    if (p.es) m.es = p.es;
    if (p.tc) m.tc = p.tc;
    if (p.sk) m.sk = p.sk;
    if (p.sc) m.sc = p.sc;
    if (p.gag) m.gag = p.gag;
    return m;
  }

  return {
    S, aggiungi, togli, presenza, riceve, inizia, perTutti, perUno, piloti, aBordo, lettori, tutti, margine, durTratta, durIntro, puoSaltare,
    /* pausa: il tempo si ferma; alla ripresa ogni telefono riceve di nuovo quanto manca al suo ordine */
    ferma(si) { si = !!si && S.fase !== 'lobby' && S.fase !== 'fine'; if (!!S.ferma === si) return; S.ferma = si; if (!si) tutti().forEach(p => { if (p.o) { p.o.n++; p.rev++; } }); },
    avanti() { if (S.fase === 'intro') decolla(); else if (S.fase === 'scalo') S.ft = DUR.scalo; else if (S.fase === 'esito') S.ft = DUR.esito; else if (S.fase === 'voto') chiudiVoto(); },
    lobby() { tutti().forEach(p => { if (!p.on) delete S.P[p.id]; else Object.assign(p, { st: 'a', ro: '', attesa: false, c: [], o: null, gag: null, r: chiave(), go: false }); }); Object.assign(S, { em: null, fin: null, voto: null, atr: null, quota: 70, danno: 0, pezzi: 0, tratta: 0, allen: false, ferma: false }); fase('lobby'); },
    tick(dt) { if (S.ferma) return; dt = Math.min(dt, 1000); while (dt > 0) { const d = Math.min(dt, 50); passo(d); dt -= d; } },
  };
}
export { testoOrdine };
