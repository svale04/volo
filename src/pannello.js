/* Pannello di cabina sul telefono: comandi fotorealistici (strisce di fotogrammi da Blender),
   un solo schermo senza scorrere, più dita insieme. Interfaccia in SPEC.md. */

const BASE = 'assets/cabina/';
const TINTE = ['ambra', 'avorio', 'rosso', 'verde'];
// fotogrammi per striscia, larghezza/altezza del fotogramma, quota del fotogramma occupata dall'oggetto
const FOGLI = {
  b: { n: 5, r: 1, pieno: .81 }, l: { n: 7, r: .682, pieno: .90 },
  m: { n: 13, r: 1, pieno: .87 }, h: { n: 3, r: 1, pieno: .93 },
};
// comandi che hanno una forma loro: foglio del pulsante o della leva, tinta della luce, maniglia del cursore
const FORMA = { Allarme: 'b-allarme', Carrello: 'b-carrello', 'Leva rossa': 'h-rossa', 'Leva gialla': 'h-gialla', 'Leva verde': 'h-verde',
  Cloche: 'h-palmo', Pedali: 'h-palmo', Microfono: 'h-palmo', Campanello: 'h-palmo', Starter: 'h-protetto', Clacson: 'h-palmo', Bengala: 'h-protetto',
  Maniglia: 'h-grigia', Volante: 'h-grigia', Argano: 'h-grigia', Muso: 'h-grigia' };
const TINTA = { Collaudo: 'rosso', Estintore: 'rosso', Mayday: 'rosso', Sirena: 'rosso', Maschere: 'ambra', Fusibile: 'ambra', Cinture: 'avorio', Torcia: 'avorio', 'Motore 1': 'verde', 'Motore 2': 'verde', Autopilota: 'verde', Bagagli: 'verde' };
const LEVA = { Manetta: 2, Potenza: 2, Flap: 3, Alettoni: 3, Spinta: 1, Sospensioni: 1 };
// una regola sola: bianco = spento o chiuso, verde = acceso o aperto, ambra = una posizione fra tante
const legenda = (t) => (/^(acces|avvia|apert|pront|automatic|collegat|inserit|liber)/i.test(t) ? 'verde' : /^(spent|chius|rilasciat|staccat)/i.test(t) ? 'bianca' : 'ambra');
const IMMAGINI = ['b-allarme', 'b-carrello', 'h-rossa', 'h-gialla', 'h-verde', 'finestra-bianca', 'finestra-verde', 'scia', 'h-palmo', 'h-protetto', 'h-grigia', 'b-ambra', 'b-avorio', 'b-rosso', 'b-verde', 'l', 'm', 'h', 'spia', 'vite', 'maniglia', 'sugo', 'c-binario',
  'finestra-0', 'finestra-1', 'modulo-0', 'modulo-1', 'display', 'riflesso', 'fondo', 'allarme', 'allarme-luce', 'lente-rossa', 'freccia', 'pompa', 'cosciale', 'ottone', 'cloche'];
const TENUTA = 1000;            // ms per i comandi da tenere premuti
const RITARDO_GIRO = 170;       // ms: la manopola toccata più volte manda solo la posizione finale
const DET = [0, 1, 2, 3, 4];

const calmo = typeof matchMedia === 'function' ? matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
const limita = (x, a, b) => Math.max(a, Math.min(b, x));

/* ---------- immagini: tutte decodificate prima del primo tocco ---------- */
let dispensa = null;
export function precarica() {
  if (!dispensa) {
    const im = {};
    const attese = IMMAGINI.map((n) => {
      const i = new Image(); im[n] = i; i.src = BASE + n + '.webp';
      return (i.decode ? i.decode() : Promise.resolve()).catch(() => {});
    });
    dispensa = { im, pronte: Promise.all(attese) };
  }
  return dispensa.pronte;
}

/* ---------- piccoli aiuti ---------- */
function el(tag, classe, padre, attr) {
  const e = document.createElement(tag);
  if (classe) e.className = classe;
  if (attr) for (const k in attr) e.setAttribute(k, attr[k]);
  if (padre) padre.appendChild(e);
  return e;
}
const px = (e, o) => { for (const k in o) e.style[k] = typeof o[k] === 'number' ? Math.round(o[k] * 2) / 2 + 'px' : o[k]; };

let tela = null;
function larghezza(testo, corpo) {
  if (!tela) tela = document.createElement('canvas').getContext('2d');
  tela.font = '700 ' + corpo + 'px B612, Verdana, sans-serif';
  return tela.measureText(testo).width;
}

/* ---------- disposizione ----------
   Prova tutte le divisioni in righe; tiene quella in cui il comando più sacrificato sta meglio. */
const LARGO = { c: 4, m: 3, l: 2, h: 1, b: 0 };      // chi si prende volentieri una riga intera
const TARGA = 30, BORDO = 7;
function bonta(t, w, h) {
  const a = h - TARGA - BORDO * 2 - 2, b = w - BORDO * 2;
  if (a < 30) return -1;
  if (t === 'b') return Math.min(a, b, 150) / 108;
  if (t === 'h') return Math.min(a, b, 160) / 118;
  if (t === 'l') return Math.min(a * .6, b - 92, 105) / 60;
  if (t === 'm') return Math.min(a, b - 94, 140) / 92;
  return Math.min((b - 26) / 4 / 40, a / 78, 1.5);
}
function disponi(tipi, W, H) {
  const n = tipi.length, col = limita(W > H * 1.25 ? Math.floor(W / (H < 345 ? 132 : 168)) : 2, 2, 4);
  const ordine = tipi.map((t, i) => i).sort((a, b) => LARGO[tipi[b]] - LARGO[tipi[a]] || a - b);
  let meglio = null;
  const prova = (righe) => {
    // i comandi larghi vanno nelle righe con meno posti
    const idx = righe.map((_, i) => i).sort((a, b) => righe[a] - righe[b] || b - a);
    const conten = righe.map(() => []); let p = 0;
    idx.forEach((r) => { for (let k = 0; k < righe[r]; k++) conten[r].push(ordine[p++]); });
    const pesi = conten.map((r) => r.every((i) => tipi[i] === 'c') ? .8 : r.every((i) => tipi[i] === 'b' || tipi[i] === 'h') ? 1 : 1.04);
    const tot = pesi.reduce((a, b) => a + b, 0);
    let min = 9, somma = 0;
    conten.forEach((r, k) => r.forEach((i) => {
      const q = Math.min(1.35, bonta(tipi[i], W / r.length, H * pesi[k] / tot));
      min = Math.min(min, q); somma += q;
    }));
    const voto = min + .3 * somma / n;
    if (!meglio || voto > meglio.voto + 1e-6) meglio = { voto, conten, alt: pesi.map((x) => H * x / tot) };
  };
  const giro = (righe, resto) => {
    if (!resto) { prova(righe); return; }
    for (let k = Math.min(col, resto); k > 0; k--) giro(righe.concat(k), resto - k);
  };
  giro([], n);
  const posti = []; let y = 0;
  meglio.conten.forEach((r, k) => {
    // nella riga si torna all'ordine originale: il pannello cambia davvero a ogni giro
    r.sort((a, b) => a - b).forEach((i, q) => { posti[i] = { x: W / r.length * q, y, w: W / r.length, h: meglio.alt[k] }; });
    y += meglio.alt[k];
  });
  return posti;
}

/* ================================================================== */
export function creaPannello(root, opzioni) {
  const op = opzioni || {};
  const onValore = op.onValore || (() => {}), suTocco = op.onTocco || (() => {});
  let di = null;      // comando sotto il dito: dice a chi ascolta di che tipo è
  const onTocco = (nome) => suTocco(nome, di ? di.t : undefined);
  precarica();

  root.classList.add('pannello');
  root.textContent = '';
  let piano = el('div', 'pn-piano', root);
  const ombra = el('div', 'pn-buio', root, { 'aria-hidden': 'true' });
  const sugo = el('canvas', 'pn-sugo', root, { 'aria-hidden': 'true' });
  const luce = el('div', 'pn-luce', root, { 'aria-hidden': 'true' });
  let celle = [], W = 0, H = 0, bloccato = false, finito = false, sbagliate = null, macchie = null;
  const attese = { sugo: 0, buio: 0 };

  /* ----- striscia di fotogrammi ----- */
  function sprite(padre, foglio, n) {
    const d = el('span', 'pn-sp', padre), i = el('img', 'pn-nastro', d, { alt: '', draggable: 'false' });
    i.src = BASE + foglio + '.webp'; i.style.width = n * 100 + '%';
    let ora = 0, giro = 0;
    const mostra = (k) => { ora = k; i.style.transform = 'translate3d(' + (-k * 100 / n) + '%,0,0)'; };
    return {
      el: d, mostra, get ora() { return ora; },
      ferma() { cancelAnimationFrame(giro); },
      /* scorre i fotogrammi indicati; il primo è già nello stesso istante del tocco */
      corri(lista, ms) {
        cancelAnimationFrame(giro);
        if (calmo.matches || lista.length < 2) { mostra(lista[lista.length - 1]); return; }
        mostra(lista[0]);
        // ms può essere una lista: lo scatto parte lento, vola sul centro e si ferma di colpo
        const quando = []; lista.reduce((a, _, q) => { a += Array.isArray(ms) ? ms[Math.min(q, ms.length - 1)] : ms; quando.push(a); return a; }, 0);
        const t0 = performance.now(); let k = 0;
        const passo = (t) => {
          let q = k; while (q < lista.length - 1 && t - t0 >= quando[q]) q++;
          if (q > k) { k = q; mostra(lista[k]); }
          if (k < lista.length - 1) giro = requestAnimationFrame(passo);
        };
        giro = requestAnimationFrame(passo);
      },
    };
  }
  const tratto = (a, b) => { const r = []; for (let k = a; k !== b; k += Math.sign(b - a)) r.push(k); r.push(b); return r; };
  function molla(e, passi, ms) { if (!calmo.matches && e.animate) e.animate(passi, { duration: ms, easing: 'ease-out' }); }

  // un click che segue un tocco è lo stesso tocco: non conta due volte
  const appena = (c) => c.quando != null && performance.now() - c.quando < 700;

  /* ----- puntatori: ogni comando segue il suo dito ----- */
  function ascolta(e, c, m) {
    e.addEventListener('pointerdown', (ev) => {
      if (bloccato || c.arriva || c.dito != null || (ev.pointerType === 'mouse' && ev.button)) return;
      ev.preventDefault(); ev.stopPropagation();
      c.dito = ev.pointerId; di = c; c.corpo.classList.add('premuto');
      c.molla = () => { c.dito = null; c.molla = null; c.corpo.classList.remove('premuto'); di = c; if (m.annulla) m.annulla(); };
      try { e.setPointerCapture(ev.pointerId); } catch (x) { /* eventi finti dei test */ }
      m.giu(ev);
    });
    e.addEventListener('pointermove', (ev) => { if (ev.pointerId === c.dito && m.muovi) { di = c; m.muovi(ev); } });
    const fine = (ev) => {
      if (ev.pointerId !== c.dito) return;
      c.dito = null; c.molla = null; di = c; c.corpo.classList.remove('premuto'); c.quando = performance.now();
      if (ev.type === 'pointerup') m.su(ev); else if (m.annulla) m.annulla();
    };
    e.addEventListener('pointerup', fine);
    e.addEventListener('pointercancel', fine);
    e.addEventListener('lostpointercapture', fine);
    // tastiera e lettori di schermo: click senza dito
    e.addEventListener('click', (ev) => { if (!ev.detail && !bloccato && !c.arriva && m.tasto && !appena(c)) { di = c; m.tasto(ev); } });
  }
  const manda = (i, v) => { if (!finito) onValore(i, v); };

  /* ----- i cinque tipi ----- */
  const TIPI = {
    b(c, corpo) {
      const foglio = FORMA[c.k] || 'b-' + (TINTA[c.k] || TINTE[c.tinta]);
      const bt = c.com = el('button', 'pn-com pn-b', corpo, { type: 'button', 'data-i': c.i, 'data-t': 'b' });
      const s = c.sp = sprite(bt, foglio, FOGLI.b.n); let spento = 0; c.lucido = el('i', '', el('span', 'pn-vetro', bt));
      const premi = () => { clearTimeout(spento); s.corri([1, 2, 3], [20, 22]); molla(s.el, [{ transform: 'none' }, { transform: 'scale(.982)', offset: .55 }, { transform: 'scale(.988)' }], 90); onTocco('giu'); c.v++; manda(c.i, c.v); };
      const lascia = (suono) => {
        s.corri([2, 1, 4], [18, 20]); molla(s.el, [{ transform: 'scale(.986)' }, { transform: 'scale(1.012)', offset: .5 }, { transform: 'none' }], 150); if (suono) { di = c; onTocco('su'); }
        spento = setTimeout(() => s.mostra(0), 460);
      };
      ascolta(bt, c, { giu: premi, su: () => lascia(true), annulla: () => lascia(false), tasto: () => { premi(); setTimeout(() => lascia(true), 120); } });
      c.metti = (v) => { c.v = v; };
      c.pulisci = () => clearTimeout(spento);
    },

    h(c, corpo) {
      const bt = c.com = el('button', 'pn-com pn-h', corpo, { type: 'button', 'data-i': c.i, 'data-t': 'h' });
      const s = c.sp = sprite(bt, FORMA[c.k] || 'h', FOGLI.h.n); if (FORMA[c.k] && FORMA[c.k] !== 'h-palmo') bt.classList.add('pn-tirante');
      const ns = 'http://www.w3.org/2000/svg', svg = document.createElementNS(ns, 'svg');
      svg.setAttribute('viewBox', '0 0 100 100'); svg.setAttribute('class', 'pn-giro'); bt.appendChild(svg);
      const archi = ['pn-giro-letto', 'pn-giro-pieno'].map((k) => {
        const a = document.createElementNS(ns, 'circle');
        a.setAttribute('cx', 50); a.setAttribute('cy', 50); a.setAttribute('r', 44.3); a.setAttribute('class', k); svg.appendChild(a); return a;
      });
      el('span', 'pn-tieni', bt, { 'aria-hidden': 'true' }).textContent = 'TIENI';
      const pieno = archi[1], LUNGO = 2 * Math.PI * 44.3; let timer = 0, fatto = false;
      pieno.style.strokeDasharray = LUNGO; pieno.style.strokeDashoffset = LUNGO;
      const anello = (q, ms) => { pieno.style.transition = ms ? 'stroke-dashoffset ' + ms + 'ms linear' : 'none'; pieno.style.strokeDashoffset = LUNGO * (1 - q); };
      const giu = () => {
        fatto = false; s.corri([1, 2], 26); onTocco('giu'); bt.classList.remove('fatto');
        anello(0, 0); pieno.getBoundingClientRect(); anello(1, TENUTA);
        clearTimeout(timer);
        timer = setTimeout(() => { fatto = true; c.v++; bt.classList.add('fatto'); di = c; onTocco('tenuto'); manda(c.i, c.v); }, TENUTA);
      };
      const su = (suono) => {
        clearTimeout(timer); s.corri([1, 0], 26);
        molla(s.el, [{ transform: 'scale(.985)' }, { transform: 'scale(1.02)', offset: .5 }, { transform: 'none' }], 170);
        if (suono) di = c;
        if (suono) onTocco('su');
        if (fatto) timer = setTimeout(() => { bt.classList.remove('fatto'); anello(0, 0); }, 380); else anello(0, 160);
      };
      ascolta(bt, c, { giu, su: () => su(true), annulla: () => su(false), tasto: () => { giu(); setTimeout(() => su(true), TENUTA + 80); } });
      c.metti = (v) => { c.v = v; };
      c.pulisci = () => clearTimeout(timer);
    },

    l(c, corpo) {
      // primo stato in alto, come la scritta
      const bt = c.com = el('button', 'pn-com pn-l', corpo, { type: 'button', role: 'switch', 'data-i': c.i, 'data-t': 'l' });
      const s = c.sp = sprite(bt, 'l', FOGLI.l.n); let y0 = 0, mosso = false;
      const posa = (v) => (v ? 0 : 6), SCATTO = [26, 13, 11, 12, 22];
      const segna = () => { c.nomi.forEach((n, k) => n.classList.toggle('attiva', k === c.v)); bt.setAttribute('aria-checked', c.v ? 'true' : 'false'); nomina(c); };
      const vai = (v) => {
        if (v === c.v) { s.mostra(posa(v)); return; }
        c.v = v; s.corri(tratto(s.ora, posa(v)).slice(1), SCATTO); segna();
        molla(s.el, [{ transform: 'none' }, { transform: 'translateY(' + (v ? 2 : -2) + 'px)', offset: .6 }, { transform: 'none' }], 130);
        onTocco('scatto'); manda(c.i, v);
      };
      ascolta(bt, c, {
        giu(ev) { y0 = ev.clientY; mosso = false; s.mostra(c.v ? 1 : 5); },
        muovi(ev) { const d = ev.clientY - y0; if (Math.abs(d) > 14) { mosso = true; y0 = ev.clientY; vai(d > 0 ? 1 : 0); } },
        su() { if (!mosso) vai(c.v ? 0 : 1); else s.mostra(posa(c.v)); },
        annulla() { s.mostra(posa(c.v)); },
        tasto() { vai(c.v ? 0 : 1); },
      });
      c.nomi = scritte(c, corpo, (k) => vai(k));
      c.metti = (v) => { v = v ? 1 : 0; if (v === c.v && s.ora === posa(v)) return; c.v = v; s.corri(tratto(s.ora, posa(v)), SCATTO); segna(); };
      s.mostra(posa(c.v)); segna();
    },

    m(c, corpo) {
      const bt = c.com = el('button', 'pn-com pn-m', corpo, { type: 'button', 'data-i': c.i, 'data-t': 'm' });
      const s = c.sp = sprite(bt, 'm', FOGLI.m.n); let invio = 0, mandato = c.v, a0 = 0, f0 = 0, mosso = false;
      const segna = (k) => { c.nomi.forEach((n, q) => { n.classList.toggle('attiva', q === k); n.setAttribute('aria-pressed', q === k ? 'true' : 'false'); }); nomina(c); };
      const spedisci = () => { clearTimeout(invio); invio = 0; if (mandato !== c.v) { mandato = c.v; manda(c.i, c.v); } };
      const vai = (v, piano) => {
        const verso = Math.sign(v * 6 - s.ora) || 1;
        if (v !== c.v) { onTocco('scatto'); molla(s.el, [{ transform: 'none' }, { transform: 'rotate(' + 3 * verso + 'deg)', offset: .7 }, { transform: 'none' }], 150); }
        c.v = v; s.corri(tratto(s.ora, v * 6).slice(s.ora === v * 6 ? 0 : 1), [20, 13, 9, 9, 13, 20]); segna(v);
        clearTimeout(invio); if (piano) invio = setTimeout(spedisci, RITARDO_GIRO); else spedisci();
      };
      const angolo = (ev) => { const r = bt.getBoundingClientRect(); return Math.atan2(ev.clientY - r.top - r.height / 2, ev.clientX - r.left - r.width / 2) * 180 / Math.PI; };
      let acc = 0, x0 = 0, y0 = 0, visto = 0;
      ascolta(bt, c, {
        giu(ev) { a0 = angolo(ev); f0 = c.v * 6; acc = 0; mosso = false; x0 = ev.clientX; y0 = ev.clientY; visto = c.v; molla(s.el, [{ transform: 'scale(.985)' }, { transform: 'none' }], 110); },
        muovi(ev) {
          let d = angolo(ev) - a0; a0 += d; if (d > 180) d -= 360; if (d < -180) d += 360;
          if (!mosso && Math.hypot(ev.clientX - x0, ev.clientY - y0) < 9) return;
          mosso = true; acc += d;
          // lo scatto trattiene: il dito corre, la manopola resta indietro e poi salta alla tacca dopo
          const f = limita(f0 + acc / 7.5, 0, 12), k = Math.round(f / 6), resto = (f - k * 6) / 3;
          s.ferma(); s.mostra(Math.round(k * 6 + Math.sign(resto) * 3 * Math.pow(Math.abs(resto), 1.9)));
          if (k !== visto) { visto = k; onTocco('tacca'); segna(k); molla(s.el, [{ transform: 'rotate(' + 2 * Math.sign(d) + 'deg)' }, { transform: 'none' }], 90); }
        },
        su() { if (!mosso) { vai((c.v + 1) % 3, true); return; } c.v = visto; s.corri(tratto(s.ora, visto * 6), 14); spedisci(); },
        annulla() { s.corri(tratto(s.ora, c.v * 6), 18); segna(c.v); },
        tasto() { vai((c.v + 1) % 3, true); },
      });
      c.nomi = scritte(c, corpo, (k) => vai(k));
      c.metti = (v) => { if (invio) return; v = limita(v | 0, 0, 2); mandato = v; if (v === c.v && s.ora === v * 6) return; c.v = v; s.corri(tratto(s.ora, v * 6), 18); segna(v); };
      c.pulisci = () => clearTimeout(invio);
      s.mostra(c.v * 6); segna(c.v);
    },

    c(c, corpo) {
      const g = c.com = el('div', 'pn-com pn-c', corpo, { role: 'slider', tabindex: '0', 'data-i': c.i, 'data-t': 'c', 'aria-valuemin': 0, 'aria-valuemax': 4 });
      c.binario = el('span', 'pn-binario', g);
      c.numeri = DET.map((k) => { const t = el('span', 'pn-det', g, { 'data-i': c.i, 'data-det': k }); el('i', 'pn-tacca', t); el('span', '', el('b', '', t)).textContent = k; return t; });
      c.maniglia = el('span', 'pn-maniglia', g);
      const s = c.sp = sprite(c.maniglia, 'maniglia', 4); s.mostra(LEVA[c.k] === undefined ? c.i % 2 : LEVA[c.k]);
      let base = 0, visto = c.v, scarto = 0;
      const sposta = (q, ms, storta) => {
        c.maniglia.style.transition = ms && !calmo.matches ? 'transform ' + ms + 'ms cubic-bezier(.3,1.5,.55,1)' : 'none';
        c.maniglia.style.transform = 'translate3d(' + (q * c.passo) + 'px,0,0) rotate(' + (storta || 0).toFixed(2) + 'deg)';
      };
      const segna = (k) => { c.numeri.forEach((n, q) => n.classList.toggle('attiva', q === k)); g.setAttribute('aria-valuenow', k); };
      const dove = (ev) => (ev.clientX - base) / c.passo;
      const guarda = (k) => { if (k !== visto) { visto = k; onTocco('tacca'); segna(k); } };
      const vai = (v) => { guarda(v); sposta(v, 120); if (v !== c.v) { c.v = v; manda(c.i, v); } };
      ascolta(g, c, {
        giu(ev) {
          base = g.getBoundingClientRect().left + c.inizio; visto = c.v;
          const q = dove(ev); scarto = Math.abs(q - c.v) < .5 ? c.v - q : 0;   // presa sulla maniglia: non salta
          g.classList.add('preso'); const k = limita(Math.round(q + scarto), 0, 4);
          onTocco('giu'); if (k !== c.v) { guarda(k); sposta(k, 90); }
        },
        muovi(ev) {
          const q = limita(dove(ev) + scarto, 0, 4), k = Math.round(q), f = q - k;
          // la tacca trattiene: la maniglia si inclina, si carica e poi salta
          sposta(k + Math.sign(f) * Math.pow(Math.abs(f) * 2, 2.6) / 2, 0, f * 7); guarda(k);
        },
        su() { g.classList.remove('preso'); vai(visto); onTocco('su'); },
        annulla() { g.classList.remove('preso'); guarda(c.v); sposta(c.v, 120); },
      });
      g.addEventListener('keydown', (ev) => {
        const d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[ev.key];
        if (d && !bloccato) { ev.preventDefault(); visto = c.v; vai(limita(c.v + d, 0, 4)); }
      });
      c.metti = (v) => { v = limita(v | 0, 0, 4); c.v = visto = v; segna(v); sposta(v, 120); };
      c.ferma = () => sposta(c.v, 0);
      segna(c.v);
    },
  };

  /* nomi delle posizioni: finestrelle che si accendono, e si possono toccare */
  function scritte(c, corpo, vai) {
    const box = el('div', 'pn-nomi', corpo); c.box = box;
    return (c.s || []).map((testo, k) => {
      const n = el('button', 'pn-nome', box, { type: 'button' });
      if (c.t === 'm') { n.setAttribute('data-i', c.i); n.setAttribute('data-pos', k); } else n.setAttribute('data-stato', k);
      el('span', 'lg-' + legenda(testo), n).textContent = testo.toUpperCase(); n.setAttribute('aria-label', c.k + ': ' + testo);
      n.addEventListener('pointerdown', (ev) => { if (bloccato || c.arriva || c.dito != null) return; ev.preventDefault(); ev.stopPropagation(); c.quando = performance.now(); di = c; vai(k); });
      n.addEventListener('click', (ev) => { if (!ev.detail && !bloccato && !c.arriva && !appena(c)) { di = c; vai(k); } });
      return n;
    });
  }
  function nomina(c) { if (c.com) c.com.setAttribute('aria-label', c.scritta + (c.s ? ': ' + c.s[c.v] : '')); }

  /* ----- targhette ----- */
  function scrivi(c, testo, scossa) {
    if (c.scritta === testo && !scossa) return;
    c.scritta = testo; clearInterval(c.glitch);
    const t = c.targa.firstChild, su = testo.toUpperCase();
    nomina(c);
    if (!scossa || calmo.matches) { t.textContent = su; return; }
    // passaggio disturbato ma breve: poche lettere impazzite, poi la scritta nuova resta ferma
    const segni = 'AEIORSTNL#%/=-'; let k = 0;
    c.targa.classList.remove('disturbo'); c.targa.getBoundingClientRect(); c.targa.classList.add('disturbo');
    c.glitch = setInterval(() => {
      k++;
      if (k > 6) { clearInterval(c.glitch); t.textContent = su; c.targa.classList.remove('disturbo'); return; }
      t.textContent = su.replace(/\S/g, (x, q) => (q < su.length * k / 7 ? x : segni[(Math.random() * segni.length) | 0]));
    }, 48);
  }
  function corpoTarghe() {
    // un solo corpo per tutto il pannello: sembra inciso dalla stessa macchina
    let corpo = root.classList.contains('mini') ? 16 : 19;
    celle.forEach((c) => { const posto = c.lt - 20; [c.k, c.scritta].forEach((k) => { while (corpo > 14 && larghezza(k.toUpperCase(), corpo) * 1.03 > posto) corpo -= .5; }); });
    celle.forEach((c) => {
      // se il nome riempie la targa spariscono filetti e spaziatura prima di stringere le lettere
      const q = larghezza(c.scritta.toUpperCase(), corpo), piena = q * 1.05 > c.lt - 44;
      c.targa.style.fontSize = corpo + 'px'; c.targa.classList.toggle('piena', piena);
      c.targa.firstChild.style.transform = piena && q > c.lt + 4 ? 'scaleX(' + ((c.lt + 4) / q).toFixed(3) + ')' : '';
    });
  }

  /* ----- misure ----- */
  function infittisci() {
    if (root.parentElement) root.parentElement.classList.toggle('fitta', innerHeight > innerWidth && innerHeight < (celle.length > 6 ? 760 : celle.length > 5 ? 690 : celle.length > 4 ? 560 : 0));
  }
  window.addEventListener('resize', infittisci);
  function impagina() {
    W = root.clientWidth; H = root.clientHeight;
    if (!W || !H || !celle.length) return;
    const posti = disponi(celle.map((c) => c.t), W, H), basso = posti.some((p) => p.h < 126), mini = posti.some((p) => p.h < 96), BO = mini ? 2 : basso ? 4 : BORDO, TA = mini ? 21 : basso ? 27 : TARGA;
    root.classList.toggle('basso', basso); root.classList.toggle('mini', mini);
    celle.forEach((c, i) => {
      const p = posti[i], b = BO, w = p.w - b * 2, sopra = b + TA + 2, h = p.h - sopra - b;
      px(c.el, { left: p.x, top: p.y, width: p.w, height: p.h });
      c.piastra.classList.toggle('largo', p.w > p.h * 1.6); c.posto = p;
      c.lt = Math.min(w - 30, 216); px(c.targa, { width: c.lt, marginLeft: -c.lt / 2 });
      px(c.corpo, { left: b, top: sopra, width: w, height: h });
      c.centro = { x: p.x + p.w / 2, y: p.y + b + TA / 2, w: p.w };
      const f = FOGLI[c.t];
      if (c.t === 'c') {
        const hn = h > 104 ? 32 : h > 62 ? 26 : 20, u = Math.max(4.5, Math.min((h - hn) / 3.3, 30, (w - 10) / 9)), hb = 2.6 * u, hm = 3.7 * u, tot = Math.min(h, hm * .94 + hn), y0 = (h - tot) / 2;
        px(c.com, { left: 0, top: 0, width: w, height: h });
        const yb = y0 + (hm * .94 - hb) / 2 - 1;
        px(c.binario, { top: yb, height: hb }); c.binario.style.borderWidth = '0 ' + Math.round(1.2 * u) + 'px';
        c.inizio = 1.55 * u; c.passo = (w - c.inizio * 2) / 4;
        px(c.maniglia, { left: c.inizio - 1.3 * u, top: y0 - hm * .03, width: 2.6 * u, height: hm });
        c.numeri.forEach((n, k) => {
          px(n, { left: c.inizio + (k - .5) * c.passo, width: c.passo, top: 0, height: h });
          px(n.firstChild, { top: yb + hb / 2 + .68 * u, height: .42 * u });
          px(n.lastChild, { top: y0 + tot - hn, height: hn, lineHeight: hn - 2 + 'px', fontSize: hn > 26 ? 22 : hn > 20 ? 18 : 15 });
        });
        c.ferma();
        return;
      }
      let lato, sx;       // altezza visibile dell'oggetto, centro orizzontale
      if (c.s) {
        // le finestrelle stanno a destra; quanto basta alla scritta più lunga
        const corpo = Math.min(w > 230 ? 17 : 13.5, Math.max(h / c.s.length < 20 ? 9 : 10.5, (h / c.s.length - 2) * .62)), testo = Math.max.apply(null, c.s.map((t) => larghezza(t.toUpperCase(), corpo)));
        let ln = Math.min(testo + 18, w > 230 ? w * .5 : w * .58); const aria = w > 230 ? 16 : 5;
        const quanti = c.s.length, max = c.t === 'l' ? 185 : 150;
        lato = Math.min(h, max, (w - ln - aria - 8) / (c.t === 'l' ? .56 : 1));
        const lo = lato * (c.t === 'l' ? .56 : 1), tot = lo + aria + ln, x0 = Math.max(0, (w - tot) / 2);
        sx = x0 + lo / 2;
        const hc = Math.min(h, Math.max(lato, quanti * 44)), passo = hc / quanti, hf = Math.min(passo - 2, w > 230 ? 46 : 40);
        px(c.box, { left: w - x0 - ln, top: (h - hc) / 2, width: ln, height: hc });
        // se l'ultima finestrella arriva sopra la vite in basso a destra, lì la vite non c'è
        c.viti[3].style.visibility = b + x0 < 27 && b + (h - hc) / 2 + (passo - hf) / 2 < 27 ? 'hidden' : '';
        c.nomi.forEach((n, k) => {
          px(n, { top: passo * k, height: passo, fontSize: corpo });
          px(n.firstChild, { height: hf, lineHeight: hf + 'px', marginTop: -hf / 2 });
          const q = larghezza(c.s[k].toUpperCase(), corpo); n.firstChild.style.letterSpacing = q > ln - 12 ? ((ln - 12 - q) / c.s[k].length).toFixed(2) + 'px' : '';
        });
      } else { lato = Math.min(h, w, c.t === 'h' ? 172 : 148); sx = w / 2; }
      const hs = lato / f.pieno, ws = hs * f.r;
      px(c.com, { left: sx - ws / 2, top: h / 2 - hs / 2, width: ws, height: hs });
    });
    corpoTarghe();
    if (macchie) spargi();
  }

  /* ----- sugo: macchie vere sulle targhette, si tolgono strofinando ----- */
  let pennello = null; const strofina = {};
  function spargi() {
    const d = Math.min(2, window.devicePixelRatio || 1);
    sugo.width = Math.round(W * d); sugo.height = Math.round(H * d);
    pennello = sugo.getContext('2d'); pennello.scale(d, d);
    const im = dispensa.im.sugo; if (!im.naturalWidth) return;
    const lw = im.naturalWidth / 4, lh = im.naturalHeight;
    celle.forEach((c, i) => {
      if (!c.centro) return;          // pannello ancora nascosto: le macchie arrivano con le misure
      const m = macchie[i % macchie.length], larg = Math.min(330, Math.max(c.lt * 1.62, 210)), alt = larg * lh / lw * 1.12, giu = alt * .1;
      pennello.save(); pennello.translate(c.centro.x + m.x, c.centro.y + giu + m.y); pennello.rotate(m.a); pennello.scale(m.v, 1);      // l'olio cola sempre in giù: si specchia, non si capovolge
      pennello.drawImage(im, m.k * lw, 0, lw, lh, -larg / 2, -alt / 2, larg, alt); pennello.restore();
    });
  }
  function passata(ev) {
    if (!macchie || !pennello) return;
    const r = root.getBoundingClientRect(), x = ev.clientX - r.left, y = ev.clientY - r.top, p = strofina[ev.pointerId];
    if (ev.type === 'pointerdown') strofina[ev.pointerId] = { x, y };
    if (!p && ev.type !== 'pointerdown') return;
    const q = p || { x: x - .1, y };
    pennello.save(); pennello.globalCompositeOperation = 'destination-out'; pennello.lineCap = 'round';
    // tre passate concentriche: bordo sbavato, centro pulito
    [[46, .22], [34, .45], [22, .9]].forEach((z) => { pennello.globalAlpha = z[1]; pennello.lineWidth = z[0]; pennello.beginPath(); pennello.moveTo(q.x, q.y); pennello.lineTo(x, y); pennello.stroke(); });
    pennello.restore();
    if (strofina[ev.pointerId]) { strofina[ev.pointerId].x = x; strofina[ev.pointerId].y = y; }
  }
  const mollaDito = (ev) => { delete strofina[ev.pointerId]; };

  function gag(tipo, ms) {
    if (!tipo) { togli('sugo'); togli('buio'); return; }
    clearTimeout(attese[tipo]);
    if (tipo === 'sugo') {
      const caso = (a) => (Math.random() * 2 - 1) * a;
      macchie = celle.map((c, i) => ({ k: i % 4, x: caso(7), y: caso(3), a: caso(.07), v: Math.random() < .5 ? -1 : 1 }));
      if (!macchie.length) macchie = null;
      precarica().then(() => { if (macchie && !finito) { spargi(); sugo.classList.add('vivo'); } });
    } else if (tipo === 'buio') { root.classList.remove('riaccende'); root.classList.add('buio'); } else return;
    attese[tipo] = setTimeout(() => togli(tipo), ms || 8000);
  }
  function togli(tipo) {
    clearTimeout(attese[tipo]);
    if (tipo === 'sugo') {
      if (!macchie) return;
      macchie = null; sugo.classList.remove('vivo');
    } else if (root.classList.contains('buio')) {
      root.classList.remove('buio'); root.classList.add('riaccende');
      attese.buio = setTimeout(() => root.classList.remove('riaccende'), 700);
    }
  }

  /* ----- interfaccia ----- */
  function comandi(lista, subito) {
    // un dito rimasto su un comando vecchio si stacca pulito, senza mandare valori
    finisci(); celle.forEach((c) => { if (c.molla) c.molla(); });
    const prima = celle, vecchio = piano;
    celle.forEach((c) => { clearInterval(c.glitch); if (c.sp) c.sp.ferma(); if (c.pulisci) c.pulisci(); });
    sbagliate = null; if (macchie) togli('sugo');
    piano = el('div', 'pn-piano'); root.insertBefore(piano, vecchio.nextSibling); let nb = 0;
    const spost = lista.reduce((a, c) => a + c.k.length, 0);
    celle = lista.slice(0, 8).map((d, i) => {
      const c = { i, t: d.t, k: d.k, s: d.t === 'l' || d.t === 'm' ? d.s : null, v: d.v | 0, dito: null, passo: 1, inizio: 0, lt: 120 };
      if (d.t === 'b') c.tinta = (spost + nb++) % TINTE.length;
      c.el = el('div', 'pn-cella', piano, { 'data-tipo': d.t });
      c.rullo = el('div', 'pn-rullo', c.el); c.piastra = el('div', 'pn-piastra', c.rullo); c.viti = [];
      for (let q = 0; q < 4; q++) { const s = c.viti[q] = el('i', 'pn-vite pn-vite' + q, c.el); if (q > 1 && c.t === 'c') s.style.visibility = 'hidden'; s.style.backgroundPosition = ((i * 3 + q * 5) % 3) * 50 + '% 0'; }
      c.targa = el('div', 'pn-targa', c.piastra); el('span', '', c.targa);
      c.corpo = el('div', 'pn-corpo', c.piastra);
      TIPI[d.t](c, c.corpo); scrivi(c, d.k); return c;
    });
    // tanti comandi su uno schermo basso: l'ordine diventa una fascia e la testata lascia il posto
    infittisci();
    impagina();
    if (subito || !celle.length || !W || !H || !piano.animate) { vecchio.remove(); return; }
    cambio = { vecchio, prima, tempi: [], moti: [] }; celle.forEach((c) => { c.arriva = true; }); piano.style.visibility = 'hidden';
    parti();
  }

  /* ----- cambio dei comandi: ogni modulo è una piastra su un tamburo verticale dentro il suo vano ----- */
  let cambio = null;
  const dopo = (ms, f) => { const q = cambio; q.tempi.push(setTimeout(() => { if (cambio === q && !finito) f(); }, ms)); };
  const muovi = (e, passi, o) => { const a = e.animate(passi, Object.assign({ fill: 'both' }, o)); cambio.moti.push(a); return a; };
  const coperto = () => { const r = root.getBoundingClientRect(), e = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return !!e && !root.contains(e); };
  function finisci() {
    if (!cambio) return; const q = cambio; cambio = null;
    q.tempi.forEach(clearTimeout); q.moti.forEach((a) => a.cancel()); q.vecchio.remove();
    piano.style.visibility = ''; root.querySelectorAll('.pn-telai,.pn-vecchia,.pn-scia,.pn-curva').forEach((e) => e.remove());
    celle.forEach((c) => { c.arriva = false; });
  }
  function parti() {
    // dietro un foglio a tutto schermo non si vedrebbe: il tamburo aspetta che il pannello torni in vista
    if (coperto()) { dopo(90, parti); return; }
    const { vecchio, prima } = cambio, n = celle.length;
    if (calmo.matches) {
      piano.style.visibility = ''; muovi(piano, [{ opacity: 0 }, { opacity: 1 }], { duration: 120 }); dopo(125, finisci); return;
    }
    suTocco('scorri');
    const entrano = (da, passo, ms) => {
      celle.forEach((c, i) => {
        // parte piano, vola, arriva in battuta, rimbalza di due punti e si ferma
        tamburo(c, da + i * passo, ms, [
          { transform: 'translateY(112%)', easing: 'cubic-bezier(.55,.02,.55,.98)' }, { transform: 'translateY(-2.4%)', offset: .74, easing: 'ease-out' },
          { transform: 'translateY(.9%)', offset: .88, easing: 'ease-in-out' }, { transform: 'translateY(0)' }]);
        dopo(da + i * passo + ms * .74, () => { c.arriva = false; suTocco('aggancio'); });
      });
      dopo(da + (n - 1) * passo + ms + 20, finisci);
    };
    const uguale = prima.length === n && prima.every((c, i) => { const a = c.posto, b = celle[i].posto; return a && Math.abs(a.x - b.x) + Math.abs(a.y - b.y) + Math.abs(a.w - b.w) + Math.abs(a.h - b.h) < 3; });
    if (uguale) {
      // stessi vani: vecchia e nuova stanno sullo stesso nastro, separate da un bordo di metallo
      prima.forEach((c, i) => { c.piastra.classList.add('pn-vecchia'); celle[i].rullo.appendChild(c.piastra); });
      vecchio.remove(); piano.style.visibility = ''; entrano(0, Math.min(70, 560 / Math.max(1, n - 1)), 420); return;
    }
    const scala = Math.min(22, 110 / Math.max(1, prima.length - 1)), via = prima.length ? 190 + scala * (prima.length - 1) : 0, guide = prima.length ? 150 : 0;
    prima.forEach((c, i) => tamburo(c, i * scala, 190, [{ transform: 'translateY(0)', easing: 'cubic-bezier(.5,0,.85,.6)' }, { transform: 'translateY(-112%)' }]));
    if (prima.length) {
      // poi scorrono le guide: ogni vano va dal posto vecchio a quello nuovo
      const telai = el('div', 'pn-telai'); root.insertBefore(telai, ombra); telai.style.opacity = 0;
      const fila = (l) => l.slice().sort((a, b) => a.posto.y - b.posto.y || a.posto.x - b.posto.x), vp = fila(prima);
      fila(celle).forEach((c, i) => {
        const b = c.posto, a = (vp[i] || vp[vp.length - 1]).posto, t = el('i', '', telai); px(t, { left: b.x, top: b.y, width: b.w, height: b.h });
        muovi(t, [{ transform: 'translate(' + (a.x - b.x) + 'px,' + (a.y - b.y) + 'px) scale(' + a.w / b.w + ',' + a.h / b.h + ')' }, { transform: 'translate(0,0) scale(1,1)' }], { duration: guide, delay: via, easing: 'cubic-bezier(.45,0,.2,1.12)' });
      });
      dopo(via, () => { telai.style.opacity = 1; vecchio.style.visibility = 'hidden'; });
      dopo(via + guide, () => { telai.remove(); piano.style.visibility = ''; });
    } else piano.style.visibility = '';
    entrano(via + guide, Math.min(via ? 45 : 70, (via ? 240 : 560) / Math.max(1, n - 1)), via ? 380 : 420);
  }
  function tamburo(c, ritardo, ms, passi) {
    const o = { duration: ms, delay: ritardo }, scia = el('i', 'pn-scia'), curva = el('i', 'pn-curva');
    c.el.insertBefore(scia, c.viti[0]); c.el.insertBefore(curva, c.viti[0]);
    muovi(c.rullo, passi, o);
    // mosso verticale solo alla velocità massima, e il buio della curvatura sopra e sotto
    muovi(scia, [{ opacity: 0, transform: 'translateY(18%)' }, { opacity: 0, offset: .16 }, { opacity: .82, offset: .34 }, { opacity: .7, offset: .46 }, { opacity: 0, transform: 'translateY(-18%)', offset: .62 }, { opacity: 0, transform: 'translateY(-18%)' }], o);
    muovi(curva, [{ opacity: 0 }, { opacity: 1, offset: .12 }, { opacity: 1, offset: .62 }, { opacity: 0 }], o);
  }
  function valori(v) { celle.forEach((c, i) => { if (v && v[i] != null && c.dito == null) c.metti(v[i]); }); }
  function etichette(k) {
    const testo = k ? k.join('|') : null; if (testo === sbagliate) return;
    sbagliate = testo;
    celle.forEach((c, i) => { const n = (k && k[i]) || c.k; if (n !== c.scritta) scrivi(c, n, true); });
    corpoTarghe();
  }
  function blocca(si) {
    si = !!si; if (si === bloccato) return; bloccato = si;
    root.classList.toggle('bloccato', si); root.setAttribute('aria-disabled', si ? 'true' : 'false');
    if (si) celle.forEach((c) => { if (c.molla) c.molla(); });
  }

  /* niente zoom, menù, selezione o scorrimento sul pannello */
  const ferma = (ev) => { if (ev.cancelable) ev.preventDefault(); };
  const FERMI = ['contextmenu', 'selectstart', 'dragstart', 'gesturestart', 'dblclick', 'touchstart', 'touchmove'];
  FERMI.forEach((n) => root.addEventListener(n, ferma, { passive: false }));
  ['pointerdown', 'pointermove'].forEach((n) => root.addEventListener(n, passata, true));
  ['pointerup', 'pointercancel'].forEach((n) => root.addEventListener(n, mollaDito, true));

  /* luce(x, y) da -1 a 1: inclinando il telefono i riflessi scorrono su vetri, lenti e lamiera (solo transform) */
  let lx = 0, ly = 0, tx = 0, ty = 0, giroLuce = 0;
  const scorri = () => {
    lx += (tx - lx) * .22; ly += (ty - ly) * .22;
    luce.style.transform = 'translate3d(' + (lx * 150).toFixed(1) + 'px,' + (ly * 90).toFixed(1) + 'px,0)';
    const v = 'translate3d(' + (lx * 16).toFixed(1) + '%,' + (ly * 14).toFixed(1) + '%,0)';
    celle.forEach((c) => { if (c.lucido) c.lucido.style.transform = v; });
    giroLuce = Math.abs(tx - lx) + Math.abs(ty - ly) > .004 ? requestAnimationFrame(scorri) : 0;
  };
  function muoviLuce(x, y) {
    if (calmo.matches) return;
    tx = limita(+x || 0, -1, 1); ty = limita(+y || 0, -1, 1);
    if (!giroLuce && Math.abs(tx - lx) + Math.abs(ty - ly) > .01) giroLuce = requestAnimationFrame(scorri);
  }

  let oss = null;
  const rifai = () => { if (root.clientWidth !== W || root.clientHeight !== H) impagina(); };
  if (typeof ResizeObserver === 'function') { oss = new ResizeObserver(rifai); oss.observe(root); } else window.addEventListener('resize', rifai);
  if (document.fonts && document.fonts.ready) { document.fonts.load('700 16px B612').then(() => { if (!finito) impagina(); }, () => {}); }

  return {
    comandi, valori, etichette, gag, blocca, luce: muoviLuce,
    distruggi() {
      finisci(); finito = true; clearTimeout(attese.sugo); clearTimeout(attese.buio);
      celle.forEach((c) => { clearInterval(c.glitch); if (c.sp) c.sp.ferma(); if (c.pulisci) c.pulisci(); });
      cancelAnimationFrame(giroLuce);
      window.removeEventListener('resize', infittisci); if (oss) oss.disconnect(); else window.removeEventListener('resize', rifai);
      FERMI.forEach((n) => root.removeEventListener(n, ferma));
      ['pointerdown', 'pointermove'].forEach((n) => root.removeEventListener(n, passata, true));
      ['pointerup', 'pointercancel'].forEach((n) => root.removeEventListener(n, mollaDito, true));
      root.textContent = ''; root.classList.remove('pannello', 'bloccato', 'buio', 'riaccende'); celle = [];
    },
  };
}
