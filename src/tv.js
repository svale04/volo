/* La TV: tiene il gioco, disegna le schermate, parla coi telefoni. */
import { creaMotore, statoIniziale, TRATTE, DUR, MAX_GIOCATORI, EMERGENZE, testoOrdine } from './motore.js';
import { COMANDI } from './comandi.js';
import { MODI, TRATTA, STORIA, EMERGENZA, GIORNALE, PREMI, MANCATO } from './testi.js';
import { reteTV, codiceNuovo, codiceValido } from './rete.js';
import { accendi, suona, motori, volume } from './audio.js';
import { creaScena as scena2d } from './scena2d.js';
import { creaScena as sceneFilm } from './scenafilm.js';

const $ = (s, r) => (r || document).querySelector(s), tv = $('#tv');
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const LS = { get(k, d) { try { const v = localStorage.getItem('vs104.' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem('vs104.' + k, JSON.stringify(v)); } catch (e) {} } };
const opz = Object.assign({ marg: 3, qual: 'auto', diff: 'normale', vol: 0.8, modo: 'insieme', fps: false }, LS.get('opz', {}));
const salvaOpz = () => LS.set('opz', opz);
const q = new URLSearchParams(location.search);
if (q.get('qualita')) opz.qual = q.get('qualita');

/* ---------- misure ---------- */
function misura() {
  const W = innerWidth, H = innerHeight, m = opz.marg / 100, s = document.documentElement.style;
  s.setProperty('--mx', W * m + 'px'); s.setProperty('--my', H * m + 'px');
  s.fontSize = Math.min(W * (1 - 2 * m) / 160, H * (1 - 2 * m) / 90) + 'px';
  if (scena) scena.ridimensiona();
}

/* ---------- stato e salvataggio ---------- */
let salvato = LS.get('stato', null), codice = LS.get('codice', '');
if (!codiceValido(codice)) { codice = codiceNuovo(); LS.set('codice', codice); salvato = null; }
const vecchio = salvato && salvato.v === VERSIONE && Date.now() - salvato.quando < 3 * 3600e3;
const S = vecchio ? salvato.S : statoIniziale(Math.random() * 4294967296);
const ripreso = vecchio && S.fase !== 'lobby' && S.fase !== 'fine';
const M = creaMotore(S, suEvento);
S.diff = opz.diff; M.ferma(false); if (vecchio) S.k += 1000;     /* mai due volte la stessa chiave dopo un ricaricamento */
let sporco = true;
function salva() { LS.set('stato', { v: VERSIONE, quando: Date.now(), S }); }

/* ---------- telefoni ---------- */
const sentito = {}; Object.keys(S.P).forEach(id => { sentito[id] = Date.now(); });
const pulito = s => String(s === undefined ? '' : s).replace(/[\u0000-\u001f\u200b\u200c\u200e\u200f\u202a-\u202e]/g, '').trim();
function faccia(e) { e = pulito(e); return e && e.length <= 14 && !/[<>&"'\w]/.test(e) ? e : '😎'; }
function suTelefono(id, o, ripetuto, conservato) {
  if (fuori) return;
  sentito[id] = Date.now();
  if (o === undefined && !S.P[id] && ripetuto && !ripetuto.z) o = ripetuto;      /* era rimasto a terra con l'aereo pieno: ora forse c'è posto */
  if (o === undefined) { if (S.P[id] && !S.P[id].on && !dorme[id]) M.presenza(id, true); return; }
  if (o === null) { if (S.fase === 'lobby') M.togli(id); else M.presenza(id, false); sporco = true; return; }
  if (o.z) { dorme[id] = 1; M.presenza(id, false); return; }
  if (conservato && Date.now() - o.ts > 6 * 3600e3) return;                 /* resto di una serata vecchia */
  delete dorme[id];
  const p = M.aggiungi(id, Array.from(pulito(o.n)).slice(0, 12).join('') || 'Passeggero', faccia(o.e)); if (!p) return;
  M.presenza(id, true); M.riceve(id, o); sporco = true; pubblica();
}
const dorme = {};
let nServer = 0, fuori = false;
const rete = window.mqtt ? reteTV(codice, { onTelefono: suTelefono, onStato(n) { if (n && !nServer) { const t = Date.now(); Object.keys(sentito).forEach(id => { sentito[id] = t; }); } nServer = n; sporco = true; } }) : null;
function pubblica() { if (!rete) return; M.tutti().forEach(p => rete.uno(p.id, M.perUno(p))); rete.tutti(Object.assign(M.perTutti(), { w: VERSIONE })); }
const isolata = () => !!rete && !nServer;      /* la TV ha perso la rete: il volo si ferma, non è colpa dei telefoni */
/* due schede sulla stessa TV comanderebbero in due: vince l'ultima aperta */
if (window.BroadcastChannel) {
  const canale = new BroadcastChannel('vs104-tv-' + codice); canale.postMessage(1);
  canale.onmessage = () => { if (fuori) return; fuori = true; clearInterval(battito); if (rete) rete.molla(); if (scena) scena.distruggi(); scena = null; inCarico++; motori({ acceso: false }); cambiaVista('doppia'); tv.innerHTML = '<section class="pieno-schermo cartello"><h2>Il gioco è aperto in un’altra scheda</h2><p class="sotto">Continua lì, oppure riprendi da questa.</p><div class="azioni"><button class="btn forte" id="qui">Riprendi qui</button></div></section>'; $('#qui').focus(); };
}

/* ---------- scena ---------- */
let scena = null, livello = '', inCarico = 0, ripiego = '', riprovato = 0, fermaSu = false;      /* ripiego: solo per adesso, non si salva */
async function montaScena() {
  /* una TV che non regge il 3D se lo ricorda per la serata; scegliere la grafica a mano la fa riprovare */
  const qual = ripiego || opz.qual === 'auto' && Date.now() - (opz.lenta || 0) < 6 * 3600e3 ? (ripiego || 'film') : opz.qual;
  const giro = ++inCarico;
  const filmato = async () => {       /* la scena di prima resta finché il filmato non è pronto */
    const s = await sceneFilm({ canvas: $('#cielo'), valido: () => giro === inCarico, onLivello: l => { if (giro !== inCarico) return; if (l === 'guasto') { if (Date.now() - riprovato > 300000) { riprovato = Date.now(); ripiego = 'film'; } else ripiego = 'niente'; montaScena(); return; } livello = l; }, prima: S.fase === 'lobby' || S.fase === 'intro' ? 'lobby' : S.fase === 'volo' || S.fase === 'scalo' ? String(S.tratta) : 'atterraggio' });
    if (giro !== inCarico) { s.distruggi(); return; } if (scena) scena.distruggi(); scena = s; s.tratta(S.fase === 'lobby' ? 0 : S.tratta); facceSu = ''; aggiornaScena(); window.__scena = s;
  };
  if (qual === 'film') { try { return await filmato(); } catch (e) { console.warn('Niente filmati:', e && e.message); if (giro !== inCarico) return; } }
  if (scena) { scena.distruggi(); scena = null; }
  const vecchioC = $('#cielo'), canvas = document.createElement('canvas'); canvas.id = 'cielo'; vecchioC.replaceWith(canvas);
  const pronta = s => { if (giro !== inCarico) { s.distruggi(); return; } scena = s; s.tratta(S.fase === 'lobby' ? 0 : S.tratta); facceSu = ''; aggiornaScena(); window.__scena = s; };
  const onLivello = l => { if (giro !== inCarico) return; if (l === 'lento') { opz.lenta = Date.now(); salvaOpz(); montaScena(); return; } if (l === 'perso') { ripiego = 'film'; montaScena(); return; } livello = l; };
  if (qual !== 'niente' && qual !== 'film') {
    try {
      if (!window.VoloScena) await new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'app/scena.js?v=' + VERSIONE; s.onload = ok; s.onerror = no; document.head.append(s); });
      const s = await window.VoloScena.creaScena({ canvas, qualita: qual, base: 'assets/volo/', onLivello });
      return pronta(s);
    } catch (e) { console.warn('Niente 3D, uso i filmati:', e && e.message); if (giro !== inCarico) return; try { return await filmato(); } catch (x) { console.warn('Niente filmati:', x && x.message); if (giro !== inCarico) return; } }
  }
  const c2 = document.createElement('canvas'); c2.id = 'cielo'; $('#cielo').replaceWith(c2);
  pronta(await scena2d({ canvas: c2, onLivello }));
}
let facceSu = '';
function aggiornaScena() {
  if (!scena) return; if (fermaSu !== !!S.ferma) { fermaSu = !!S.ferma; scena.attiva(!fermaSu); }
  const f = M.tutti().map(p => ({ e: p.e, stato: p.attesa ? 's' : p.st })), j = JSON.stringify(f); if (j !== facceSu) { facceSu = j; scena.facce(f); }
  const a = S.atr, em = S.em && !S.em.fa ? S.em : null;
  scena.stato({ fase: S.fase, ultima: S.tratta >= (S.allen ? 1 : 4), quota: S.fase === 'lobby' || S.fase === 'intro' ? 0.75 : S.quota / 100, danno: S.danno, motore: S.danno > 0.45 || !!(em && em.t === 'motore'), emergenza: em && em.ph === 'on' ? em.t : null,
    allinea: a ? a.x : 0, avvicina: S.fase === 'atterraggio' ? Math.max(0, Math.min(1, S.ft / (DUR.pista + DUR.atterraggio))) : S.fase === 'fine' ? 1 : 0, rollio: a ? a.u : em && em.t === 'ostacolo' ? em.d : 0 });
}
const ev = n => { if (scena) scena.evento(n); };

/* ---------- eventi del gioco ---------- */
let msgT = 0, erroreT = 0;
function radio(html, tipo, ms) { const r = $('.radio'); if (!r) return; r.innerHTML = `<p class="${tipo || ''}">${html}</p>`; clearTimeout(msgT); msgT = setTimeout(() => { const p = $('.radio p'); if (p) p.className += ' via'; }, ms || 2600); }
const di = p => `${p.e} ${esc(p.n)}`;
function suEvento(nome, d) {
  sporco = true;
  if (nome === 'fase') {
    if (scena) scena.tratta(S.fase === 'lobby' ? 0 : S.tratta);
    if (d === 'volo') { if (!S.tratta) ev('decollo'); suona('cabina'); }
    if (d === 'scalo' || d === 'voto') suona('cabina');
    if (d === 'atterraggio') suona('allarme');
    setTimeout(salva, 0); return;
  }
  if (nome === 'ok') { suona('ok'); ev('ok'); if (d.o.l < 2000) radio(`<b>Per un pelo!</b> ${di(d.chi)}: ${esc(testoOrdine(d.o.x, d.o.v))}`, 'bene', 1800); }
  if (nome === 'errore') { suona('errore'); ev('errore'); if (Date.now() - erroreT > 5000) { erroreT = Date.now(); radio(`${di(d.p)} ha toccato <b>${esc(COMANDI[d.x].k)}</b> senza motivo`, 'male', 1800); } }
  if (nome === 'scaduto') { suona('pezzo'); ev('pezzo'); radio(`<b>${MANCATO[S.k % MANCATO.length]}:</b> ${esc(testoOrdine(d.o.x, d.o.v))}${d.di ? `<small>${d.di === d.p ? `${di(d.p)} ce l’aveva sotto il naso` : `Lo leggeva ${di(d.p)}, il tasto era di ${di(d.di)}`}</small>` : ''}`, 'male', 3400); }
  if (nome === 'serie') { suona('sollievo'); ev('ok'); radio(`<b>${d} di fila!</b> L’aereo riprende quota`, 'bene', 2600); }
  if (nome === 'bassa') { suona('allarme'); radio(`<b>Quota bassa!</b> ${S.modo === 'butta' ? 'Troppo bassi per lanciarsi' : 'Ancora qualche errore e si precipita'}`, 'male', 3600); }
  if (nome === 'emergenza') suona('allarme');
  if (nome === 'falso') { suona('pernacchia'); radio('<b>Falso allarme.</b> Qualcuno si diverte.', 'male', 3000); }
  if (nome === 'emFine') { if (d.f >= 0.95) { suona('sollievo'); ev('ok'); radio(`<b>Emergenza superata.</b> ${esc(EMERGENZA[d.em.t].ok)}.`, 'bene'); } else { suona('pezzo'); ev('pezzo'); radio(`Non collaborano: <b>${d.male.slice(0, 4).map(di).join(', ')}${d.male.length > 4 ? ' e altri' : ''}</b>`, 'male', 3600); } }
  if (nome === 'gag') { if (d.tipo === 'buio') { ev('fulmine'); suona('tuono'); radio('<b>Blackout in cabina!</b>', 'male'); } if (d.tipo === 'sugo') { suona('splash'); radio(`<b>Olio sul pannello</b> di ${d.chi.map(di).join(' e ')}`, 'male'); } if (d.tipo === 'scambio') { suona('cabina'); radio(`${di(d.chi[0])} e ${di(d.chi[1])} <b>si scambiano i comandi</b>`, '', 3200); } }
  if (nome === 'salto') { suona('salto'); ev('salto'); radio(`${di(d)} si butta con <b>${Math.round(d.bk).toLocaleString('it-IT')} €</b>`, '', 3400); }
  if (nome === 'pernacchia') { suona('pernacchia'); radio(`Pernacchia di ${di(d)} dal paracadute`, '', 1500); }
  if (nome === 'esito') suona(d.p ? 'salto' : 'errore');
  if (nome === 'fine') { const mare = d.esito === 'caduti'; ev(mare ? 'schianto' : d.esito === 'fuoripista' ? 'fuoripista' : 'atterrato'); suona(mare ? 'splash' : 'gomme'); fineT = Date.now(); setTimeout(() => { suona('timbro'); sporco = true; }, 5200); }
}
let fineT = 0;

/* ---------- schermate ---------- */
const metti = (el, h) => { if (el.__h !== h) { el.__h = h; el.innerHTML = h; return true; } return false; };
let vista = '';
function cambiaVista(v) { if (vista === v) return false; vista = v; tv.innerHTML = ''; tv.__h = ''; return true; }
const link = () => location.href.split('#')[0].split('?')[0].replace(/index\.html$/, '') + 'g.html' + (q.get('srv') ? '?srv=' + encodeURIComponent(q.get('srv')) : '') + '#' + codice;
function qr() {
  try {
    const t = document.createElement('div'), m = new window.QRCode(t, { text: link(), width: 64, height: 64, correctLevel: window.QRCode.CorrectLevel.M })._oQRCode, n = m.getModuleCount(); let d = '';
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (m.isDark(r, c)) d += `M${c + 3} ${r + 3}h1v1h-1z`;
    return `<svg viewBox="0 0 ${n + 6} ${n + 6}" shape-rendering="crispEdges"><path fill="#fff" d="M0 0h${n + 6}v${n + 6}H0z"/><path fill="#10181e" d="${d}"/></svg>`;
  } catch (e) { return esc(link()); }
}
/* tabellone a palette: ogni casella scatta di lettera in lettera fino a quella giusta */
const LETTERE = ' ABCDEFGHILMNOPQRSTUVZ0123456789', gira = new Set(); let scatti = 0;
function palette(n) { return '<i class="p"> </i>'.repeat(n); }
function componi(el, testo, subito) {
  if (!el || el.__t === testo) return; el.__t = testo; const l = Array.from(testo.toUpperCase());
  Array.from(el.children).forEach((c, k) => { const a = l[k] || ' '; if (subito || c.textContent === a) { c.textContent = a; c.className = 'p'; gira.delete(c); return; } c.__a = a; c.__n = 3 + k + Math.floor(Math.random() * 4); gira.add(c); });
  if (!scatti && gira.size) scatti = setInterval(() => {
    let uno = 0; gira.forEach(c => { if (!c.isConnected) { gira.delete(c); return; } uno++; if (--c.__n <= 0) { c.textContent = c.__a; c.className = 'p'; gira.delete(c); } else { c.textContent = LETTERE[Math.floor(Math.random() * LETTERE.length)]; c.className = 'p g' + (c.__n % 2); } });
    if (uno) suona('tacca'); if (!gira.size) { clearInterval(scatti); scatti = 0; }
  }, 65);
}
const POSTI = Array.from({ length: MAX_GIOCATORI }, (_, i) => (i % 5 + 1) + (i < 5 ? 'A' : 'B'));
function lobby() {
  const chi = M.tutti(), n = chi.filter(p => p.on).length;
  if (cambiaVista('lobby')) {
    tv.innerHTML = `<section id="lobby"><div class="velo"></div><div class="sx"><h1><span>Volo Svale</span> <b>104</b></h1>
      <p class="trama">${STORIA}</p>
      <div class="tabellone"><div class="capo"><small>Volo</small><div class="riga volo">${palette(5)}</div><small>Per</small><div class="riga meta">${palette(6)}</div><small>Stato</small><div class="riga quando">${palette(9)}</div></div>
      <div class="lista">${POSTI.map(x => `<div class="sedile"><small>${x}</small><em></em><div class="riga">${palette(12)}</div></div>`).join('')}</div></div>
      <div class="modi">${Object.keys(MODI).map(k => `<button class="modo" data-modo="${k}"><b>${MODI[k].nome}</b></button>`).join('')}</div><p class="regola"></p>
      <div class="azioni"><button class="btn forte" id="via">Decollo</button><button class="btn" id="imp">Impostazioni</button><p class="nota" id="nota"></p></div></div>
      <div class="carta"><div class="qr">${qr()}</div><b>Inquadra per salire a bordo</b><span>Da 3 a 10 persone. Niente app, niente account.</span></div><div class="rete"></div></section>`;
    componi($('.volo'), 'SV104'); componi($('.meta'), 'MILANO');
    setTimeout(() => { const v = $('#via'); if (v && document.activeElement === document.body) v.focus(); }, 50);
  }
  document.querySelectorAll('.modo').forEach(b => { b.classList.toggle('su', b.dataset.modo === opz.modo); b.classList.toggle('poca', b.dataset.modo === 'sabotatore' && n < 4 && n > 0); });
  metti($('.regola'), MODI[opz.modo].breve);
  componi($('.quando'), !n ? 'IN ATTESA' : n < 3 ? 'IMBARCO' : 'PRONTI');
  document.querySelectorAll('.sedile').forEach((d, k) => { const p = chi[k]; metti($('em', d), p ? p.e : ''); componi($('.riga', d), p ? p.n : ''); d.classList.toggle('preso', !!p); d.classList.toggle('via', !!p && !p.on); });
  const via = $('#via'), eraSpento = via.disabled; via.disabled = !n; if (n && eraSpento && (document.activeElement === document.body || !document.activeElement)) via.focus(); via.textContent = n && n < 3 ? 'Allenamento' : 'Decollo';
  $('#nota').textContent = !n ? 'Il primo che sale accende i motori.' : n < 3 ? 'In 1 o 2 parte un volo di prova.' : opz.modo === 'sabotatore' && n < 4 ? 'Il sabotatore serve da 4 in su: per ora si gioca tutti insieme.' : '';
  const r = $('.rete'); r.className = 'rete' + (nServer ? ' ok' : ''); r.hidden = !!nServer; metti(r, `<i></i>${!rete ? 'Rete non disponibile' : 'Cerco il collegamento…'}`);
}
const tempo = ms => Math.max(0, Math.ceil(ms / 1000));
function intro() {
  if (cambiaVista('intro' + S.g)) {
    const m = MODI[S.modo];
    tv.innerHTML = `<section class="pieno-schermo cartello"><h2>${S.allen ? 'Volo di prova' : m.nome}</h2><p class="sotto">${S.allen ? 'Due tratte corte per imparare. Qui non si cade.' : m.regola}</p>
      <div class="passi"><div><b>Leggi e urla</b><span>In alto sul telefono c’è un ordine, tipo «Chiama la Torre». Quasi sempre il tasto ce l’ha un altro: urlalo a tutti.</span></div>
      <div><b>Ascolta e tocca</b><span>Ogni tasto ha il nome scritto sopra. Se urlano uno dei tuoi, usalo. Se tocchi a caso si perde quota.</span></div>
      <div><b>Emergenza: si ferma tutto</b><span>Quando la TV diventa rossa, fai subito quello che dice.</span></div></div>
      ${S.modo === 'sabotatore' ? '<p class="novita"><small>Guarda il tuo telefono, da solo</small>Lì c’è scritto chi sei. Le 3 spie si accendono a tutti, ma funzionano solo al sabotatore.</p>' : ''}
      <p class="conta"></p></section>`;
  }
  $('.conta').textContent = `Si parte tra ${tempo(M.durIntro() - S.ft)}. OK per partire subito, Indietro per la pausa.`;
}
function hud() {
  if (cambiaVista('hud')) tv.innerHTML = `<section id="hud"><div class="velo"></div><div class="quota"><div class="ombra"><i></i></div><i class="ago"></i><i class="vetro"></i><div class="num"></div></div>
      <div class="radio"></div><div class="assenti"></div><div class="corridoio" hidden><b></b><div class="pista"><div class="buona"></div><div class="noi"></div></div></div><div class="rotta"><b></b><span></span><div class="linea"><i></i><u></u></div></div><div class="sopra"></div></section>`;
  const k = S.quota / 100, Q = $('.quota'); Q.className = 'quota ' + (k > 0.5 ? '' : k > 0.25 ? 'media' : 'bassa');
  const nT = S.allen ? 2 : 5, atterra = S.fase === 'atterraggio';
  /* in decollo e in atterraggio il numero parte da terra o ci torna, come l'aereo */
  const dolce = (a, b) => { const x = Math.max(0, Math.min(1, (S.ft - a) / (b - a))); return x * x * (3 - 2 * x); };
  const terra = atterra ? 1 - 0.94 * dolce(300, 2300) - 0.06 * Math.min(1, S.ft / (DUR.pista + DUR.atterraggio - 1000)) : S.tratta ? 1 : 0.05 * dolce(4000, 7000) + 0.95 * dolce(7000, 15000), m = terra < 0.1 ? Math.round(S.quota * 11 * terra) * 10 : Math.round(S.quota * 1.1 * terra) * 100; const giro = `rotate(${(-135 + 270 * Math.min(1, k * terra)).toFixed(1)}deg)`; $('.ago').style.transform = $('.ombra i').style.transform = giro; metti($('.num'), `${m.toLocaleString('it-IT')}<small>m</small>`);
  const fatta = atterra ? 1 : (S.tratta + Math.min(1, S.ft / M.durTratta())) / nT; $('.linea i').style.transform = `scaleX(${fatta.toFixed(4)})`; $('.linea u').style.transform = `translateX(${(fatta * 100).toFixed(2)}%)`;
  metti($('.rotta b'), atterra ? 'Atterraggio' : S.allen ? `Prova ${S.tratta + 1} di 2` : `${S.tratta + 1} di 5. ${TRATTA[S.tratta].nome}`);
  const su = M.aBordo().length; metti($('.rotta span'), S.pausa ? '' : S.modo === 'insieme' ? '' : `A bordo: ${su}`);
  metti($('.assenti'), M.tutti().filter(p => !p.on && p.st !== 's').map(p => `<div>${di(p)} non risponde</div>`).join(''));
  metti($('.assenti'), isolata() ? '<div class="grande">La TV non ha rete: volo fermo, mi ricollego da sola.</div>' : S.pausa ? '<div class="grande">Tutto fermo: nessun telefono a bordo. Sbloccatene uno.</div>' : $('.assenti').__h || '');
  /* atterraggio */
  const C = $('.corridoio'); C.hidden = !atterra;
  if (atterra) {
    const a = S.atr, w = $('.pista').clientWidth / 2, pre = S.ft < DUR.pista;
    metti($('.corridoio b'), pre ? `Tutti col telefono dritto come un volante: ${tempo(DUR.pista - S.ft)}` : Math.abs(a.x) < M.margine() * 0.7 ? 'Così, tenetelo così' : a.x > 0 ? 'Inclinate a sinistra!' : 'Inclinate a destra!');
    $('.buona').style.transform = `scaleX(${M.margine().toFixed(3)})`; $('.noi').style.transform = `translateX(${(Math.max(-0.97, Math.min(0.97, a.x)) * w).toFixed(1)}px)`; $('.noi').classList.toggle('oltre', Math.abs(a.x) > 0.97);
  }
  /* emergenza */
  const em = S.em, sopra = $('.sopra'); $('#hud').classList.toggle('allarme', !!em);
  if (!em) metti(sopra, '');
  else {
    const E = EMERGENZA[em.t], testo = Array.isArray(E.tv) ? E.tv[em.d > 0 ? 1 : 0] : E.tv, on = em.ph === 'on';
    metti(sopra, `<div class="pieno-schermo emergenza ${on ? 'via' : ''}"><h2>${E.nome}</h2>${em.t === 'ostacolo' ? `<svg class="freccia" viewBox="0 0 26 13"><path fill="#ffb52e" d="${em.d > 0 ? 'M0 4h15V0l11 6.5L15 13V9H0z' : 'M26 4H11V0L0 6.5 11 13V9h15z'}"/></svg>` : ''}<p>${testo}</p>${on ? '<div class="tempo"><i></i></div>' : '<div class="conto"></div>'}</div>`);
    if (on) $('.tempo i').style.transform = `scaleX(${Math.max(0, em.l / EMERGENZE[em.t]).toFixed(3)})`; else $('.conto').textContent = Math.min(3, tempo(em.l));
  }
}
function scalo() {
  const pros = TRATTA[S.tratta + 1];
  if (cambiaVista('scalo' + S.g + S.tratta)) {
    const st = M.tutti().slice().sort((a, z) => z.stat.fatti - a.stat.fatti)[0];
    tv.innerHTML = `<section class="pieno-schermo cartello"><h2>${S.allen ? 'Bene. Ora più veloce' : pros.da}</h2><p class="sotto">${S.allen ? '' : pros.fatto + '<br>'}${st && st.stat.fatti ? `Il più svelto finora: ${di(st)}, ${st.stat.fatti === 1 ? '1 comando azzeccato' : st.stat.fatti + ' comandi azzeccati'}.` : 'Finora nessuno ha azzeccato un comando.'}</p>
      <p class="novita"><small>Prossima fase: ${pros.nome}</small>${S.allen ? 'Comandi nuovi, meno tempo.' : pros.novita}</p>${S.modo === 'butta' && !S.allen ? '<p class="novita">Da ora ci si può lanciare. Chi si lancia lascia i suoi comandi agli altri.</p>' : ''}<p class="conta"></p></section>`;
  }
  $('.conta').textContent = `Pilota automatico inserito. Comandi nuovi tra ${tempo(DUR.scalo - S.ft)}. OK per ripartire subito.`;
}
function voto() {
  const fatto = S.fase === 'esito', fuori = fatto && S.P[S.voto.fuori];
  if (cambiaVista('voto' + S.voto.k + S.fase)) tv.innerHTML = `<section class="pieno-schermo cartello"><h2></h2><p class="sotto"></p><div class="urne"></div><p class="conta"></p></section>`;
  if (!fatto) {
    metti($('h2', tv), 'Chi buttiamo giù?'); metti($('.sotto'), 'Discutete ad alta voce, poi votate dal telefono. Servono almeno 2 voti.');
    metti($('.urne'), M.aBordo().map(p => `<div class="urna"><em>${p.e}</em>${esc(p.n)}<small>${p.vo && p.vo[0] === S.voto.k ? 'ha votato' : p.on ? 'ci pensa' : 'assente'}</small></div>`).join(''));
    $('.conta').textContent = `Tempo: ${tempo(DUR.voto - S.ft)}`;
  } else {
    metti($('h2', tv), fuori ? `${di(fuori)} ${S.voto.era ? 'era il sabotatore!' : 'non c’entrava niente'}` : 'Nessuno scende');
    metti($('.sotto'), fuori ? (S.voto.era ? 'Le spie non funzionano più. Ma bisogna ancora atterrare.' : 'Il sabotatore è ancora a bordo.') + ` ${esc(fuori.n)} ora fa la torre di controllo: legge ordini, non ha comandi.` : 'Voti pari o troppo pochi. Il sospetto resta a bordo.');
    metti($('.urne'), Object.keys(S.voto.conta).filter(k => S.P[k]).map(k => `<div class="urna ${k === S.voto.fuori ? 'fuori' : ''}"><em>${S.P[k].e}</em>${esc(S.P[k].n)}<small>${S.voto.conta[k] === 1 ? '1 voto' : S.voto.conta[k] + ' voti'}</small></div>`).join(''));
    $('.conta').textContent = '';
  }
}
function fine() {
  const F = S.fin;
  if (Date.now() - fineT < 5000) { if (cambiaVista('coda' + S.g)) tv.innerHTML = ''; return; }
  if (!cambiaVista('fine' + S.g)) return;
  const G = GIORNALE, pick = a => a[F.tit % a.length], P = id => S.P[id], nomi = l => l.map(P).filter(Boolean).map(p => esc(p.n)).join(', ');
  let esito = '';
  if (S.modo === 'sabotatore' && P(F.sab)) esito = `<div class="esito">Il sabotatore era <b>${esc(P(F.sab).n)}</b>. ${pick(G.sab[F.esito === 'atterrati' ? 'no' : 'si'])}.</div>`;
  if (F.cl) esito = `<div class="esito">Bottino: ${F.cl.map(x => P(x[0]) ? `<b>${esc(P(x[0]).n)}</b> ${Math.round(x[1]).toLocaleString('it-IT')}&nbsp;€` : '').filter(Boolean).join(', ')}.</div>`;
  const V = F.vince, sabV = S.modo === 'sabotatore' && P(F.sab), vince = sabV && V.indexOf(F.sab) >= 0 ? `Vince il sabotatore: ${di(P(F.sab))}` : sabV ? 'Vincono i passeggeri' : F.cl ? (V.length ? `${V.length > 1 ? 'Vincono' : 'Vince'} ${nomi(V)}` : 'Nessuno porta a casa un euro') : V.length ? 'Vincete tutti' : 'Ha vinto l’aereo';
  tv.innerHTML = `<section class="pieno-schermo giornale"><div class="vince">${vince}</div><div class="foglio"><div class="testata"><span>Edizione straordinaria</span><h1>${G.testata}</h1><span>${G.motto}</span></div>
    <h2 class="titolo">${pick(G[F.esito])}</h2><p class="sommario">${G.sotto[F.esito]}</p>
    <div class="corpo"><figure><div><img src="assets/svale.webp" alt=""></div><figcaption>${pick(G.svale)}</figcaption></figure><div class="premi">
    ${F.premi.map(([k, id, n]) => P(id) ? `<div class="premio"><small>${PREMI[k].nome}</small><b>${P(id).e} ${esc(P(id).n)}</b><span>${PREMI[k].d(n)}</span></div>` : '').join('')}${esito}</div></div></div>
    <div class="azioni"><button class="btn forte" id="ancora">Altro volo</button>${S.fin.esito !== 'atterrati' && S.diff !== 'facile' ? '<button class="btn" id="facile">Riprova in Facile</button>' : ''}<button class="btn" id="cambia">Cambia modalità</button>${S.sera && S.sera.voli > 1 ? `<p class="sera">Stasera: ${S.sera.giu === 1 ? '1 atterraggio' : S.sera.giu + ' atterraggi'} su ${S.sera.voli} voli. Serie migliore: ${S.sera.serie} ordini.</p>` : ''}</div></section>`;
  /* titoli lunghi: si rimpicciolisce finché il foglio sta nello schermo */
  const f = $('.foglio'), t = $('.titolo'); for (let s = 8.4; s > 4 && f.scrollHeight > innerHeight * 0.76; s -= 0.3) t.style.fontSize = s + 'rem';
  setTimeout(() => { const b = $('#ancora'); if (b) b.focus(); }, 600);
}
function disegna() {
  const f = S.fase;
  if (f === 'lobby') lobby(); else if (f === 'intro') intro(); else if (f === 'volo' || f === 'atterraggio') hud(); else if (f === 'scalo') scalo(); else if (f === 'voto' || f === 'esito') voto(); else fine();
  if (opz.fps) { let x = $('.fps'); if (!x) { x = document.createElement('div'); x.className = 'fps'; tv.append(x); } const s = scena ? scena.statistiche() : {}; x.textContent = `${Math.round(s.fps || 0)} fps, ${s.livello || livello}, ${Math.round((s.scala || 1) * 100)}%`; } else { const x = $('.fps'); if (x) x.remove(); }
}

/* ---------- impostazioni ---------- */
function cassetto() {
  const gia = $('.cassetto'); if (gia) gia.remove(); M.ferma(true); pubblica(); const d = document.createElement('div'); d.className = 'cassetto';
  const scelta = (nome, v, voci) => `<div class="voce"><span>${nome}</span>${voci.map(([k, t]) => `<button class="btn ${String(opz[v]) === String(k) ? 'su' : ''}" data-o="${v}" data-v="${k}">${t}</button>`).join('')}</div>`;
  const inVolo = S.fase !== 'lobby', inPausa = !!S.ferma;
  d.innerHTML = `<div class="scheda"><h2>${inPausa ? 'Pausa' : 'Impostazioni'}</h2>
    ${scelta('Grafica', 'qual', [['auto', 'Automatica'], ['alto', 'Alta'], ['medio', 'Media'], ['basso', 'Bassa'], ['film', 'Filmati']])}
    ${scelta('Difficoltà', 'diff', [['facile', 'Facile'], ['normale', 'Normale'], ['difficile', 'Difficile']])}
    ${scelta('Volume', 'vol', [[0, 'Muto'], [0.4, 'Basso'], [0.8, 'Normale'], [1.2, 'Forte']])}
    <div class="voce"><span>Bordi tagliati dalla TV</span><button class="btn" data-m="-1">Meno</button><output>${opz.marg}%</output><button class="btn" data-m="1">Più</button></div>
    ${scelta('Mostra i fotogrammi', 'fps', [[true, 'Sì'], [false, 'No']])}
    <div class="voce"><span></span><button class="btn forte" data-x="ok">${inPausa ? 'Riprendi' : 'Chiudi'}</button>${inVolo ? '<button class="btn" data-x="stop">Interrompi il volo</button>' : '<button class="btn" data-x="qr">Nuovo QR</button>'}</div></div><div class="cornice"></div>`;
  d.onclick = e => {
    const b = e.target.closest('button'); if (!b) { if (e.target === d) chiudiCassetto(); return; }
    if (b.dataset.o) { const k = b.dataset.o, v = b.dataset.v; opz[k] = k === 'vol' ? +v : k === 'fps' ? v === 'true' : v; salvaOpz(); if (k === 'diff') S.diff = v; if (k === 'vol') { volume(+v); suona('ok'); } if (k === 'qual') { opz.lenta = 0; ripiego = ''; salvaOpz(); if (scena && v !== 'film' && livello !== 'senza 3D' && livello !== 'filmato') scena.qualita(v); else montaScena(); } rifuoco(k, v); }
    if (b.dataset.m) { opz.marg = Math.max(0, Math.min(10, opz.marg + +b.dataset.m * 0.5)); salvaOpz(); misura(); $('output', d).textContent = opz.marg + '%'; }
    if (b.dataset.x === 'ok') chiudiCassetto();
    if (b.dataset.x === 'stop') { M.lobby(); chiudiCassetto(); }
    if (b.dataset.x === 'qr') { if (rete) rete.chiudi(); LS.set('codice', codiceNuovo()); LS.set('stato', null); setTimeout(() => location.reload(), 600); }
  };
  const rifuoco = (k, v) => { cassetto(); const b = document.querySelector(`[data-o="${k}"][data-v="${v}"]`); if (b) b.focus(); };
  document.body.append(d); $(inPausa ? '[data-x=ok]' : '.btn.su', d).focus();
}
function chiudiCassetto() { const c = $('.cassetto'); if (c) { c.remove(); M.ferma(false); pubblica(); const b = $('#via') || $('#ancora'); if (b) b.focus(); } }

/* ---------- comandi della TV: mouse, frecce, invio ---------- */
document.addEventListener('click', e => {
  accendi(opz.vol); const b = e.target.closest('button'); if (fuori) { if (b) location.reload(); return; } if (!b) { if (!$('.cassetto') && (S.fase === 'intro' || S.fase === 'scalo' || S.fase === 'esito')) { if (S.ft > 1200) { M.avanti(); pubblica(); } } else if (!$('.cassetto') && S.fase !== 'lobby' && S.fase !== 'fine') cassetto(); return; }
  if (b.dataset.modo) { opz.modo = b.dataset.modo; salvaOpz(); sporco = true; }
  if (b.id === 'via') { chiediSveglia(); M.inizia(opz.modo); pubblica(); }
  if (b.id === 'imp') cassetto();
  if (b.id === 'ancora') { M.lobby(); M.inizia(opz.modo); pubblica(); }
  if (b.id === 'facile') { opz.diff = S.diff = 'facile'; M.lobby(); M.inizia(opz.modo); pubblica(); }
  if (b.id === 'cambia') { M.lobby(); pubblica(); }
});
addEventListener('keydown', e => {
  const k = e.key || '', casss = $('.cassetto'); if (fuori) return;
  if (k === 'Escape' || k === 'GoBack' || k === 'Backspace') { if (casss) chiudiCassetto(); else cassetto(); e.preventDefault(); return; }
  if (k.toLowerCase() === 'g' && !casss) { opz.qual = opz.qual === 'film' ? 'auto' : 'film'; opz.lenta = 0; ripiego = ''; salvaOpz(); montaScena(); return; }
  if (k === 'Enter' || k === ' ') { accendi(opz.vol); if (!casss && !(document.activeElement && document.activeElement.tagName === 'BUTTON') && (S.fase === 'intro' || S.fase === 'scalo' || S.fase === 'esito')) { M.avanti(); pubblica(); } return; }
  const verso = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[k], dir = verso; if (!dir) return; e.preventDefault();
  const tutti = Array.from((casss || tv).querySelectorAll('button')).filter(b => !b.disabled && b.offsetParent), a = document.activeElement;
  if (tutti.indexOf(a) < 0) { if (tutti[0]) tutti[0].focus(); return; }
  const c = r => [(r.left + r.right) / 2, (r.top + r.bottom) / 2], p = c(a.getBoundingClientRect()); let meglio = null, min = 1e9;
  tutti.forEach(b => { if (b === a) return; const z = c(b.getBoundingClientRect()), av = (z[0] - p[0]) * dir[0] + (z[1] - p[1]) * dir[1], la = Math.abs((z[0] - p[0]) * dir[1]) + Math.abs((z[1] - p[1]) * dir[0]); if (av > 4 && av + la * 2.2 < min) { min = av + la * 2.2; meglio = b; } });
  if (meglio) meglio.focus();
});
let lock = null;
function chiediSveglia() { try { if (navigator.wakeLock) navigator.wakeLock.request('screen').then(l => { lock = l; }).catch(() => {}); } catch (e) {} }
document.addEventListener('visibilitychange', () => { if (!document.hidden) { chiediSveglia(); if (rete) rete.sveglia(); } });
addEventListener('online', () => rete && rete.sveglia());

/* ---------- orologio ---------- */
let prima = performance.now(), nSalva = 0, battito = 0;
const vel = /^localhost|^127/.test(location.hostname) ? +q.get('vel') || 1 : 1;     /* solo prove: tempo accelerato */
function giro() {
  const ora = performance.now(), dt = ora - prima; prima = ora;
  const adesso = Date.now();
  M.tutti().forEach(p => { if (p.on && !isolata() && adesso - (sentito[p.id] || 0) > 13000) { M.presenza(p.id, false); sporco = true; } });
  if (S.fase === 'lobby') M.tutti().forEach(p => { if (!p.on && adesso - (sentito[p.id] || 0) > 60000) { M.togli(p.id); if (rete) rete.dimentica(p.id); } });
  if (!isolata() || S.fase === 'lobby') M.tick(dt * vel); pubblica(); aggiornaScena(); disegna();
  const em = S.em && !S.em.fa ? S.em : null;
  motori({ acceso: S.fase !== 'fine', quota: S.quota / 100, danno: S.danno, spento: em && em.t === 'motore' });
  if (S.fase !== 'lobby' && ++nSalva % 10 === 0) salva();
}
misura(); addEventListener('resize', misura);
giro(); battito = setInterval(giro, 100);
montaScena().then(misura);
chiediSveglia();
if (ripreso) setTimeout(() => radio('<b>La TV si è ricaricata.</b> Il volo riprende da dov’era.', 'bene', 4000), 300);
window.__volo = { S, M, opz, TRATTE };
