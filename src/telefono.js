/* Il telefono: una fetta di cabina. Manda solo lo stato dei propri comandi, decide tutto la TV. */
import { COMANDI, ordineInVista, FORMA } from './comandi.js';
import { EMERGENZA, MODI, PREMI, TRATTA } from './testi.js';
import { reteTelefono, codiceValido } from './rete.js';
import { chiediSensori, sens, sensoriVivi } from './sensori.js';
import { accendi, suona } from './audio.js';
import { creaPannello } from './pannello.js';

const $ = (s, r) => (r || document).querySelector(s), app = $('#app');
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const LS = { get(k, d) { try { return localStorage.getItem('vs104.' + k) || d; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem('vs104.' + k, v); } catch (e) {} } };
/* Android vibra; iPhone non lo permette alle pagine, ma un interruttore di sistema dà un colpetto vero quando scatta */
let colpetto = null;
const vibra = p => {
  try {
    if (navigator.vibrate) { if (!navigator.userActivation || navigator.userActivation.hasBeenActive) navigator.vibrate(p); return; }
    if (!colpetto) { colpetto = document.createElement('label'); colpetto.setAttribute('aria-hidden', 'true'); colpetto.style.cssText = 'position:fixed;left:-99px;top:0;width:1px;height:1px;overflow:hidden'; colpetto.innerHTML = '<input type="checkbox" switch tabindex="-1">'; document.body.append(colpetto); }
    colpetto.click();
  } catch (e) {}
};
const rid = n => { const a = 'abcdefghjkmnpqrstuvwxyz23456789'; let s = ''; for (let i = 0; i < n; i++) s += a[Math.floor(Math.random() * a.length)]; return s; };
const FACCE = ['🤠', '🥸', '🤓', '😎', '🤡', '👽', '🤖', '👻', '🐷', '🐔', '🦁', '🐸', '🐙', '🦄', '👵', '👴', '🧔', '👩‍🦰', '🧑‍🚀', '🥶'];
const codice = (location.hash || '').slice(1).toLowerCase();
/* ?pid= serve solo alle prove con più telefoni sullo stesso computer */
const prova = /[?&]pid=([a-z0-9]{6})/.exec(location.search);
let id = prova ? prova[1] : LS.get('pid', ''); if (!/^[a-z0-9]{6}$/.test(id)) { id = rid(6); LS.set('pid', id); }

const T = { n: LS.get('nome', ''), e: LS.get('faccia', FACCE[Math.floor(Math.random() * FACCE.length)]), s: rid(6), all: null, mio: null, r: 0, v: [], em: [0, 0], ti: 0, vo: null, sp: [0, 0, 0], ju: 0, go: false, ok: false, dentro: false };
let rete = null, pan = null;

/* ---------- messaggi ---------- */
function messaggio() {
  const o = { id, n: T.n, e: T.e, s: T.s, em: T.em, sp: T.sp, ju: T.ju, sc: T.sc || 0 };
  if (T.r) { o.r = T.r; o.v = T.v; } if (T.ti) o.ti = T.ti; if (T.vo) o.vo = T.vo; if (document.hidden) o.z = 1;
  return o;
}
function manda() { if (rete) rete.manda(messaggio()); }

/* ---------- ingresso ---------- */
function ingresso() {
  app.innerHTML = `<form class="ingresso"><h1>Volo Svale 104</h1><p>${codiceValido(codice) ? 'Il comandante è svenuto. Servi tu.' : 'Per salire a bordo inquadra il QR che vedi sulla TV.'}</p>
    <label for="nome">Come ti chiami?</label><input id="nome" maxlength="12" autocomplete="off" autocapitalize="words" spellcheck="false" placeholder="Nome" value="${esc(T.n)}">
    <p class="lab">Che faccia hai?</p><div class="facce">${FACCE.map(f => `<button type="button" data-f="${f}" aria-label="Faccia ${f}" class="${f === T.e ? 'su' : ''}">${f}</button>`).join('')}</div>
    <button class="tasto forte" ${codiceValido(codice) ? '' : 'disabled'}>Entra</button><small>Se il telefono chiede il permesso per il movimento, accetta: serve nelle emergenze.</small></form>`;
  $('.facce').onclick = e => { const b = e.target.closest('[data-f]'); if (!b) return; T.e = b.dataset.f; app.querySelectorAll('.facce button').forEach(x => x.classList.toggle('su', x === b)); };
  $('form').onsubmit = e => { e.preventDefault(); T.n = $('#nome').value.trim().slice(0, 12) || 'Passeggero'; LS.set('nome', T.n); LS.set('faccia', T.e); chiediSensori(); accendi(1); sveglio(); if (document.activeElement) document.activeElement.blur(); try { sessionStorage.setItem('vs.dentro', codice); } catch (x) {} entra(); };
}
function entra() {
  if (canale) canale.postMessage(1);
  T.dentro = true; T.entrato = Date.now(); cabina(); mostra();
  rete = reteTelefono(codice, id, { onTutti(o) { if (o.w && o.w !== VERSIONE && o.ph === 'lobby') aggiorna(o.w); T.all = o; T.sent = Date.now(); if (o.ph === 'chiuso') { T.mio = null; } suTutti(); mostra(); }, onMio(o) { T.sent = Date.now(); suMio(o); mostra(); }, onStato(ok) { T.ok = ok; if (!ok) T.giu = T.giu || Date.now(); else T.giu = 0; mostra(); } });
  manda(); setInterval(() => { if (rete) { rete.battito(); mostra(); } }, 5000);
}
/* TV e telefono devono avere gli stessi comandi: se il gioco è stato aggiornato, la pagina si ricarica una volta sola */
function aggiorna(w) { try { if (sessionStorage.getItem('vs.vers') === w) return; sessionStorage.setItem('vs.vers', w); location.reload(); } catch (e) {} }
/* stesso telefono, due schede: vale l'ultima in cui si è entrati */
const canale = window.BroadcastChannel && codiceValido(codice) ? new BroadcastChannel('vs104-' + codice + id) : null;
if (canale) canale.onmessage = () => { if (!rete) return; rete.molla(); rete = null; T.dentro = false; foglio('doppia', '<h2>Sei in un’altra scheda</h2><p>Il gioco è aperto due volte su questo telefono. Chiudi questa pagina e continua nell’altra.</p>'); };
let lock = null;
function sveglio() { try { if (navigator.wakeLock) navigator.wakeLock.request('screen').then(l => { lock = l; }).catch(() => {}); } catch (e) {} }
let nascosto = 0;
document.addEventListener('visibilitychange', () => { if (!rete) return; if (document.hidden) { nascosto = Date.now(); manda(); } else { sveglio(); accendi(1); if (Date.now() - nascosto > 3000) rete.sveglia(); manda(); } });
addEventListener('online', () => rete && rete.sveglia());
addEventListener('pagehide', () => { if (rete) rete.manda(Object.assign(messaggio(), { z: 1 })); });

/* ---------- cabina ---------- */
function cabina() {
  app.innerHTML = `<main class="cabina"><header class="testa"><span class="chi"></span><span class="bott"></span><span class="dove"></span></header>
    <div class="display" aria-live="polite"><small class="voce"></small><p></p><div class="barra"><i></i></div></div>
    <div class="pannello"></div><div class="spie" hidden>${[0, 1, 2].map(i => `<button data-spia="${i}" aria-label="Spia ${i + 1}"><i></i><b>${i + 1}</b></button>`).join('')}</div>
    <button class="lancio tasto" hidden><i></i><span></span></button></main><div class="foglio" hidden></div><div class="avviso" hidden></div>`;
  pan = creaPannello($('.pannello'), {
    onValore(i, v) { T.v = T.v.slice(); T.v[i] = v; manda(); },
    onTocco(t, tipo) { suona(t, tipo); vibra(t === 'giu' ? (tipo === 'h' ? 22 : tipo === 'b' ? 14 : 5) : t === 'scatto' ? 20 : t === 'scorri' ? [8, 30, 8, 30, 8] : t === 'aggancio' ? 16 : t === 'tacca' ? 7 : t === 'tenuto' ? [30, 40, 30] : 5); },
  });
  $('.spie').addEventListener('pointerdown', e => { const b = e.target.closest('[data-spia]'); if (!b || $('.spie').classList.contains('scariche')) return; suona('giu'); vibra(12); const i = +b.dataset.spia; T.sp = T.sp.slice(); T.sp[i]++; manda(); $('.spie').classList.add('scariche'); clearTimeout(T.spT); T.spT = setTimeout(() => $('.spie').classList.remove('scariche'), 13500); });
  tieni($('.lancio'), 1100, () => { T.ju++; vibra([60, 40, 200]); suona('salto'); manda(); });
}
/* tasto da tenere premuto, con riempimento */
function tieni(b, ms, fatto) {
  let t = 0; const i = $('i', b);
  const giu = e => { if (t) return; e.preventDefault(); suona('giu'); i.style.transition = `transform ${ms}ms linear`; i.style.transform = 'scaleX(1)'; t = setTimeout(() => { t = 0; su(); fatto(); }, ms); };
  const su = () => { clearTimeout(t); t = 0; i.style.transition = 'transform .15s'; i.style.transform = 'scaleX(0)'; };
  b.addEventListener('pointerdown', giu); ['pointerup', 'pointercancel', 'pointerleave'].forEach(x => b.addEventListener(x, su));
}

/* ---------- messaggio privato: comandi, ordine, complicazioni ---------- */
let ordK = '', gagK = 0, chiaro = 0;
function suMio(o) {
  const prima = T.mio; T.mio = o; if (o.st !== 's') T.sc = 0;
  if (o.tc && (!prima || !prima.tc || prima.tc[0] !== o.tc[0])) { if (prima) tocco(o.tc[1]); }
  if (o.sk && prima && prima.sk !== o.sk) vibra([30, 40, 30]);          /* solo il sabotatore: colpo riuscito */
  if (o.r !== T.r) {
    T.r = o.r; T.v = o.c.map(c => c[1]); pan.comandi(o.c.map(c => { const x = COMANDI[c[0]]; return { t: x.t, k: x.k, s: x.s, v: c[1] }; })); pan.etichette(null);
    if (prima && o.c.length) { vibra(30); } manda();
    $('.spie').classList.add('scariche'); clearTimeout(T.spT); T.spT = setTimeout(() => $('.spie').classList.remove('scariche'), 7500);        /* a inizio fase le spie si caricano, per tutti */
  }
  if (o.gag && o.gag[0] !== gagK) {
    gagK = o.gag[0]; const [, tipo, ms, par] = o.gag;
    if (tipo === 'sugo' || tipo === 'buio') { pan.gag(tipo, ms); vibra(tipo === 'buio' ? [80, 40, 80] : 60); if (tipo === 'sugo') suona('splash'); else suona('tuono'); }
    if (tipo === 'etichette') { pan.etichette(par); clearTimeout(chiaro); chiaro = setTimeout(() => pan.etichette(null), ms); }
    if (tipo === 'scambio') avviso(`Comandi scambiati con ${esc(par)}`, ms);
    if (tipo === 'eredita') avviso(`${esc(par)} si lancia: i suoi comandi ora sono tuoi`, ms);
  } else if (!o.gag && prima && prima.gag) { pan.gag(null); pan.etichette(null); clearTimeout(chiaro); }
  ordine();
}
/* chi preme sa subito se ha fatto bene */
let toccoT = 0;
function tocco(bene) {
  const c = $('.cabina'); c.classList.remove('giusto', 'sbagliato'); void c.offsetWidth; c.classList.add(bene ? 'giusto' : 'sbagliato'); clearTimeout(toccoT); toccoT = setTimeout(() => c.classList.remove('giusto', 'sbagliato'), 900);
  if (bene) { suona('fatto'); vibra(35); } else { suona('errore'); vibra([70, 40, 70]); }
}
let avvT = 0;
function avviso(t, ms) { const a = $('.avviso'); a.innerHTML = t; a.hidden = false; vibra([40, 30, 40]); clearTimeout(avvT); avvT = setTimeout(() => { a.hidden = true; }, ms); }

let esitoT = 0;
const MEGAFONO = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l8 5V4L7 9H3z"/><path d="M18 8a5.5 5.5 0 0 1 0 8M20.5 5a9.5 9.5 0 0 1 0 14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
function ordine() {
  const D = $('.display'), p = $('p', D), bar = $('.barra > i', D), o = T.mio && T.mio.o, fermo = !!(T.all && (T.all.pz || (T.all.em && !T.all.em.fa))), k = o ? o.k + '.' + o.n + (fermo ? 'f' : '') : '-' + (T.mio ? T.mio.st : '');
  if (k === ordK) return;
  const ePrima = ordK.split('.')[0]; ordK = k; clearTimeout(T.urg); const voce = t => { $('.voce', D).innerHTML = t; };
  if (!o) {
    /* com'è finita lo dice la TV: un ordine può anche essere annullato */
    const es = T.mio && T.mio.es;
    if (ePrima && ePrima[0] !== '-' && es && String(es[0]) === ePrima) { const bene = !!es[1]; D.className = 'display ' + (bene ? 'ok' : 'scaduto'); suona(bene ? 'fatto' : 'scaduto'); vibra(bene ? 40 : [120, 60, 120]); voce('Il tuo ordine'); p.textContent = bene ? 'Fatto!' : 'Troppo tardi'; adatta(p); }
    else if (T.mio) { D.className = 'display vuoto'; voce(T.mio.st === 'a' ? 'Nominano un tuo tasto? Usalo' : ''); p.textContent = T.mio.st === 'w' ? 'Entri alla prossima fase' : 'Ascolta gli altri'; adatta(p); }
    T.scade = 0; bar.style.transition = 'none'; bar.style.transform = 'scaleX(0)'; return;
  }
  clearTimeout(esitoT); const nuovo = ePrima !== String(o.k); if (nuovo) T.ini = 0;
  voce(`${MEGAFONO}Urlalo a tutti: ${FORMA[COMANDI[o.x].t]}`); p.innerHTML = ordineInVista(o.x, o.v); adatta(p); D.className = 'display'; void bar.offsetWidth;
  if (nuovo) { suona('ordine'); D.classList.add('nuovo'); }
  const resta = o.l; T.scade = Date.now() + resta;
  bar.style.transition = 'none'; bar.style.transform = `scaleX(${Math.min(1, resta / o.d)})`;
  if (fermo) return;
  void bar.offsetWidth; bar.style.transition = `transform ${resta}ms linear`; bar.style.transform = 'scaleX(0)';
  T.urg = setTimeout(() => { D.classList.add('urgente'); vibra([25, 60, 25]); }, Math.max(0, resta - 3000));
}
function adatta(p) { const box = p.parentNode; if (!box.__o && window.ResizeObserver) { box.__o = new ResizeObserver(() => { const q = $('p', box); if (q) adatta(q); }); box.__o.observe(box); } let s = 44; if (box.clientHeight > 260) s = 64; p.style.fontSize = s + 'px'; const vo = $('.voce', box), hh = () => p.scrollHeight > box.clientHeight - 16 - (vo ? vo.offsetHeight + 4 : 0) || p.scrollWidth > p.clientWidth + 1; while (s > 15 && hh()) { s -= 2; p.style.fontSize = s + 'px'; } }

/* ---------- messaggio comune ---------- */
let emK = '', em = null;
function suTutti() {
  const e = T.all.em, k = e ? e.k + e.ph : '';
  if (k !== emK) { emK = k; if (e) { if (!em || em.k !== e.k) { em = { k: e.k, t: e.t, d: e.d, fa: e.fa, prog: 0, fermo: 0, pol: false, tap: 0, scosse0: 0, acc: 0, fatto: false }; suona('allarme'); vibra([200, 100, 200, 100, 200]); } em.ph = e.ph; em.ini = Date.now(); em.ms = e.ms; if (e.ph === 'on') { em.scosse0 = sens.scosse; sens.moto = 0; if (e.t === 'turbolenza') em.prog = 10; vibra(300); inviaEm(); } } else em = null; ordine(); }
}
function inviaEm() { const v = Math.max(0, Math.min(10, Math.floor(em.prog + 1e-6))); if (T.em[0] !== em.k || T.em[1] !== v) { T.em = [em.k, v]; manda(); } }
/* la luce sui vetri e sul metallo segue l'inclinazione del telefono, come su un oggetto vero */
let lx = 0, ly = 0;
(function luce() {
  if (T.dentro && pan && pan.luce && !document.hidden && sensoriVivi()) { const x = Math.max(-1, Math.min(1, sens.gamma / 30)), y = Math.max(-1, Math.min(1, (sens.beta - 45) / 35)); if (Math.abs(x - lx) + Math.abs(y - ly) > 0.01) { lx += (x - lx) * 0.2; ly += (y - ly) * 0.2; pan.luce(lx, ly); } }
  setTimeout(() => requestAnimationFrame(luce), 20);
})();
/* dieci volte al secondo si guardano i sensori */
setInterval(() => {
  if (!T.dentro) return;
  if (em && em.ph === 'on' && !em.fa && !(T.all && T.all.pz)) {
    const s = sensoriVivi() && !em.dito, E = em; E.ditoGiu = !!E.pol;
    if (E.t === 'turbolenza') { const eta = Date.now() - E.ini; if (eta > 900) { if (s) { if (sens.moto > 1.1) E.prog -= Math.min(1.4, sens.moto * 0.28); } else if (!E.pol) E.prog -= 0.45; E.prog = Math.max(0, E.prog); } }
    if (!E.fatto) {
      if (E.t === 'motore') E.prog = Math.max((sens.scosse - E.scosse0) / 30, E.tap * 0.7);
      if (E.t === 'ostacolo' && ((s && sens.gamma * E.d > 17) || E.pol)) E.prog += 0.6;
      if (E.t === 'ispettore' && ((s && sens.giu) || E.pol)) E.prog += 0.42;
      if (E.t !== 'turbolenza' && E.prog >= 10) { E.fatto = true; E.prog = 10; suona('tenuto'); vibra([60, 50, 60, 50, 120]); }
    }
    inviaEm(); mostra();
  }
  if (T.all && T.all.ph === 'atterraggio' && T.mio && T.mio.st !== 's') {
    const t = T.barra !== undefined && T.barra !== null ? T.barra : sensoriVivi() ? Math.max(-1, Math.min(1, sens.gamma / 32)) : 0, v = Math.round(t * 20);
    if (v !== T.ti && Date.now() - (T.tiT || 0) > 180) { T.ti = v; T.tiT = Date.now(); manda(); }
    const c = $('.cloche'); if (c) c.style.transform = `rotate(${(t * 50).toFixed(1)}deg)`;
  } else if (T.ti) { T.ti = 0; T.barra = null; manda(); }
}, 100);

/* ---------- cosa si vede ---------- */
/* i due testi occupano sempre lo stesso posto: l'altezza del foglio non deve tradire il sabotatore */
const RUOLI = ['<b>Sei un passeggero perbene</b><p>Vinci se si atterra. Le spie sotto il pannello si accendono anche a te, ma non fanno niente.</p>', '<b>Sei il sabotatore</b><p>Vinci se l’aereo cade. Le 3 spie sotto il pannello funzionano solo a te: la 1 confonde le targhette di un altro, la 2 ruba tempo, la 3 lancia una finta emergenza, una volta per fase.</p>'];
const P = pid => (T.all.pl || []).find(p => p[0] === pid);
const di = p => `${esc(p[2])} ${esc(p[1])}`;
let foglioK = '';
function foglio(k, html, classe, dopo) { const f = $('.foglio'); if (k === foglioK) return false; foglioK = k; f.hidden = !k; f.className = 'foglio ' + (classe || ''); f.innerHTML = html || ''; if (dopo) dopo(f); return true; }
function mostra() {
  if (!T.dentro) return;
  const A = T.all, m = T.mio, giu = T.giu && Date.now() - T.giu > 2500;
  $('.chi').innerHTML = `${T.e} <b>${esc(T.n)}</b>`; $('.testa').classList.toggle('persa', !!giu);
  $('.dove').textContent = giu ? 'Mi ricollego…' : A && A.ph !== 'lobby' && A.ph !== 'chiuso' ? (A.ph === 'atterraggio' ? 'Atterraggio' : TRATTA[A.lg].nome) : '';
  const butta = A && A.md === 'butta' && m && m.bk !== undefined; $('.bott').textContent = butta && A.ph !== 'lobby' ? m.bk.toLocaleString('it-IT') + ' €' : '';
  if (A && A.ph !== 'chiuso' && !P(id) && A.pl.length >= 10) { foglio('pieno', '<h2>Aereo pieno</h2><p>A bordo ci sono già 10 persone.</p>'); return sotto(false); }
  if (!A && !giu && Date.now() - T.entrato > 9000) { foglio('perso', '<h2>Non trovo il volo</h2><p>Inquadra di nuovo il QR sulla TV.</p>'); return sotto(false); }
  if (A && A.ph !== 'chiuso' && !giu && Date.now() - T.sent > 16000) { foglio('tvmuta', '<h2>La TV non risponde</h2><p>Controlla che sia accesa e sulla pagina del gioco. Io continuo a provare.</p>'); pan.blocca(true); return sotto(false); }
  if (!A || !m) { foglio('attesa' + !!giu, `<h2>${giu ? 'Non trovo la TV' : 'Salgo a bordo…'}</h2><p>${giu ? 'Controlla che il telefono sia in rete. Io continuo a provare.' : 'Un attimo solo.'}</p>`); return sotto(false); }
  if (A.ph === 'chiuso') return foglio('chiuso', '<h2>La TV ha cambiato QR</h2><p>Inquadra quello nuovo per risalire.</p>');
  const mia = P(id); if (!mia) { foglio('pieno' + A.pl.length, A.pl.length >= 10 ? '<h2>Aereo pieno</h2><p>A bordo ci sono già 10 persone.</p>' : '<h2>Salgo a bordo…</h2><p>Un attimo solo.</p>'); return sotto(false); }
  const ph = A.ph, torre = m.st === 't', gara = ph === 'volo';
  pan.blocca(!gara || !!giu || !!(em && !em.fa)); if (!!giu !== !!T.avGiu) { T.avGiu = !!giu; const a = $('.avviso'); clearTimeout(avvT); a.textContent = 'Mi ricollego alla TV…'; a.hidden = !giu; } sotto(gara && m.st === 'a');
  $('.cabina').classList.toggle('torre', torre);

  if (A.pz) { pan.blocca(true); sotto(false); return foglio('pausa', '<h2>Pausa</h2><p>Il volo è fermo. Si riparte dalla TV.</p>'); }
  if (em && gara && m.st !== 's' && m.st !== 'w') return emergenza();
  if (ph === 'lobby') return foglio('lobby' + A.md + sens.negato, `<div class="imbarco"><small>Passeggero</small><h2>${T.e} ${esc(T.n)}</h2><div class="dati"><span><small>Volo</small><b>SV104</b></span><span><small>Posto</small><b>${(i => i % 5 + 1 + (i < 5 ? 'A' : 'B'))(A.pl.findIndex(p => p[0] === id))}</b></span><span><small>Imbarco</small><b>ORA</b></span></div><div class="barre"></div></div><p>Guarda la TV. Si parte quando siete tutti.</p><p class="piccolo">${sens.negato ? 'Movimento non concesso: nelle emergenze userai il dito.' : 'Togli il blocco rotazione e alza il volume.'}</p>`);
  if (ph === 'intro') {
    if (A.md === 'sabotatore' && m.g !== A.g) return foglio('ruoloattesa' + A.g, '<h2>Il tuo ruolo</h2><p>Un attimo solo.</p>');      /* il ruolo della partita prima non deve mai comparire */
    if (A.md === 'sabotatore') return ruolo('ruolo' + A.g + m.ro, m);
    return foglio('intro' + A.g, `<h2>${A.tr ? 'Volo di prova' : MODI[A.md].nome}</h2><p>In alto leggi un ordine per gli altri: urlalo.</p><p>Se senti il nome di un tuo tasto, usalo.</p>`);
  }
  if (ph === 'scalo' && A.md === 'sabotatore' && m.st === 'a') return ruolo('ruolos' + A.lg + m.ro, m, 'Comandi nuovi tra poco. Se serve, rileggi il ruolo.');
  if (ph === 'scalo') return foglio('scalo' + A.lg, `<h2>Pilota automatico</h2><p>Comandi nuovi tra poco. Riprendi fiato.</p>${butta ? `<p>Bottino: <b>${m.bk.toLocaleString('it-IT')} €</b></p>` : ''}`);
  if (ph === 'voto') {
    if (m.st !== 'a') return foglio('votot', '<h2>Votano quelli a bordo</h2><p>Tu puoi solo commentare dalla torre.</p>');
    return foglio('voto' + A.vt.k + (T.vo && T.vo[0] === A.vt.k ? T.vo[1] : ''), `<h2>Chi buttiamo giù?</h2><div class="urne">${A.pl.filter(p => p[3] === 'a' && p[0] !== id).map(p => `<button data-voto="${p[0]}" class="tasto ${T.vo && T.vo[0] === A.vt.k && T.vo[1] === p[0] ? 'forte' : ''}">${di(p)}</button>`).join('')}<button data-voto="-" class="tasto ${T.vo && T.vo[0] === A.vt.k && T.vo[1] === '-' ? 'forte' : ''}">Nessuno</button></div>`, '', f => { $('.urne', f).onclick = e => { const b = e.target.closest('[data-voto]'); if (!b) return; suona('scatto'); vibra(18); T.vo = [A.vt.k, b.dataset.voto]; manda(); mostra(); }; });
  }
  if (ph === 'esito') { const f = A.vt.f; return foglio('esito' + A.vt.k, f === id && A.vt.era ? '<h2>Ti hanno scoperto</h2><p>Il tuo sabotaggio finisce qui.</p>' : f === id ? '<h2>Ti hanno buttato giù</h2><p>Ora sei la torre di controllo: leggi ordini da urlare, ma non hai comandi.</p>' : f ? `<h2>${di(P(f) || ['', '', 'qualcuno'])} ${A.vt.era ? 'era il sabotatore' : 'era innocente'}</h2><p>${A.vt.era ? 'Ora pensate ad atterrare.' : 'Il sabotatore è ancora a bordo.'}</p>` : '<h2>Nessuno scende</h2><p>Voti pari o troppo pochi.</p>'); }
  const preso = m.st === 't' && m.ro === 'sab';
  if (ph === 'atterraggio') {
    if (preso) return foglio('preso', PRESO, '', pernacchia);
    if (m.st === 's') return foglio('salto' + (m.sc || 0), salto(m), '', pernacchia);
    if (m.st === 'w') return foglio('guarda', '<h2>Guarda l’atterraggio</h2><p>Il prossimo volo è anche tuo.</p>');
    const dito = !sensoriVivi() || T.ditoB, titolo = A.at ? 'Guarda la TV e inclina' : 'Telefono dritto davanti a te', h = foglioK === 'atterra' + dito && $('.foglio h2');
    if (h && h.textContent !== titolo) h.textContent = titolo;       /* si cambia solo la scritta: la leva sotto il dito non va toccata */
    return foglio('atterra' + dito, `<h2>${titolo}</h2><p>La media di tutti tiene l’aereo sulla pista.</p><div class="cloche"></div>${dito ? '<input class="leva" type="range" min="-100" max="100" value="0" aria-label="Inclinazione"><p class="piccolo">Trascina a destra o a sinistra</p>' : '<button class="tasto usa">Uso il dito</button>'}`, 'scuro', f => { const l = $('.leva', f); if (l) { l.oninput = () => { T.barra = l.value / 100; }; l.onchange = () => { l.value = 0; T.barra = 0; }; } else T.barra = null; const u = $('.usa', f); if (u) u.onclick = () => { T.ditoB = true; mostra(); }; });
  }
  if (ph === 'fine') return fine(A, m);
  if (m.st === 's') return foglio('salto' + (m.sc || 0), salto(m), '', pernacchia);
  if (preso) return foglio('preso', PRESO, '', pernacchia);
  if (m.st === 'w') return foglio('dopo', '<h2>Il volo è già partito</h2><p>Entri alla prossima fase.</p>');
  foglio('', '');
}
const salto = m => `<h2>Sei col paracadute</h2><p>In tasca hai <b>${m.bk.toLocaleString('it-IT')} €</b>. Se gli altri atterrano, loro triplicano.</p>${m.sc ? `<p>Hai scommesso: <b>${m.sc === 1 ? 'atterrano' : 'precipitano'}</b>. Se indovini, metà bottino in più.</p>` : '<p>Scommetti come va a finire: se indovini, metà bottino in più.</p><div class="urne"><button class="tasto" data-sc="1">Atterrano</button><button class="tasto" data-sc="2">Precipitano</button></div>'}<button class="tasto forte pern">Fai una pernacchia</button>`;
const ruolo = (k, m, sotto) => foglio(k, `<div class="doppio"><div class="palese"><h2>Il tuo ruolo</h2><p>${sotto || 'Gira lo schermo verso di te. Nessuno deve vedere.'}</p></div><div class="segreto">${RUOLI[+(m.ro === 'sab')]}</div><div class="peso" aria-hidden="true">${RUOLI[+(m.ro !== 'sab')]}</div></div><button class="tasto forte ruolo">Tieni premuto per leggere</button>`, '', f => { const b = $('.ruolo', f), s = $('.doppio', f); b.addEventListener('pointerdown', () => { s.classList.add('aperto'); }); ['pointerup', 'pointercancel', 'pointerleave'].forEach(x => b.addEventListener(x, () => { s.classList.remove('aperto'); })); });
const PRESO = '<h2>Ti hanno scoperto</h2><p>Niente più ordini e niente più spie. Vinci ancora se l’aereo cade, ma puoi solo sperarci.</p><button class="tasto forte pern">Fai una pernacchia</button>';
const pernacchia = f => { f.querySelectorAll('[data-sc]').forEach(x => { x.onclick = () => { suona('scatto'); vibra(18); T.sc = +x.dataset.sc; manda(); f.querySelectorAll('[data-sc]').forEach(z => { z.classList.toggle('forte', z === x); z.disabled = true; }); }; }); const b = $('.pern', f); if (b) b.onclick = () => { T.ju++; suona('pernacchia'); manda(); b.disabled = true; setTimeout(() => { b.disabled = false; }, 4000); }; };
function sotto(vola) {
  const A = T.all, m = T.mio; $('.spie').hidden = !(vola && A.md === 'sabotatore');
  const l = $('.lancio'); l.hidden = !(vola && A.md === 'butta' && m.ju); if (!l.hidden) $('span', l).textContent = `Tieni e ti lanci: ${(m.bk || 0).toLocaleString('it-IT')} €`;
}
function emergenza() {
  const E = EMERGENZA[em.t], tel = Array.isArray(E.tel) ? E.tel[em.d > 0 ? 1 : 0] : E.tel, on = em.ph === 'on', s = sensoriVivi() && !em.dito, cosa = s ? tel : E.dito, quando = Math.max(0, Math.ceil((em.ms - (Date.now() - em.ini)) / 1000));
  foglio('em' + em.k + em.ph + s + em.fatto, `<h3>${E.nome}</h3><h2>${em.fatto ? E.ok : cosa}</h2>${on ? `<div class="prog"><i></i></div>${em.fatto ? '<p>Aspetta gli altri.</p>' : s ? '<button class="tasto usa">Uso il dito</button>' : `<button class="tasto forte dito" data-t="${em.t}" data-d="${em.d}" aria-label="${E.dito}"></button>`}` : `<div class="conto">${quando}</div>`}`, 'emergenza ' + (on ? 'via' : 'pre'), f => {
    const u = $('.usa', f), d = $('.dito', f); if (u) u.onclick = () => { em.dito = true; mostra(); };
    if (d) { d.addEventListener('pointerdown', e => { e.preventDefault(); try { d.setPointerCapture(e.pointerId); } catch (x) {} if (!em) return; em.pol = true; em.tap++; suona('giu'); vibra(10); d.classList.add('giu'); }); ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(x => d.addEventListener(x, () => { if (em) em.pol = false; d.classList.remove('giu'); })); }
  });
  if (on) { const i = $('.foglio .prog i'); if (i) i.style.transform = `scaleX(${Math.max(0, Math.min(1, em.prog / 10))})`; } else { const c = $('.foglio .conto'); if (c) c.textContent = Math.min(3, quando); }
}
setInterval(() => { if (T.dentro && em && em.ph === 'pre') mostra(); }, 200);
function fine(A, m) {
  const F = A.fin; if (!F) return; const vinto = F.w.indexOf(id) >= 0, premi = F.p.filter(x => x[1] === id), sab = F.s && P(F.s), cl = F.c && F.c.find(x => x[0] === id);
  foglio('fine' + A.g, `<h2>${vinto ? 'Hai vinto' : F.e === 'atterrati' ? 'Atterrati' : 'Salvi per miracolo'}</h2>${sab ? `<p>Il sabotatore era <b>${di(sab)}</b>.</p>` : ''}${cl ? `<p>Ti porti a casa <b>${cl[1].toLocaleString('it-IT')} €</b>.</p>` : ''}${premi.map(x => `<div class="medaglia"><small>Premio</small><b>${PREMI[x[0]].nome}</b><span>${PREMI[x[0]].d(x[2])}</span></div>`).join('')}<p class="piccolo">Il giornale è sulla TV.</p>`, vinto ? 'vinto' : '');
  if (T.finG !== A.g) { T.finG = A.g; vibra(vinto ? [80, 60, 80, 60, 250] : 200); suona(vinto ? 'sollievo' : 'scaduto'); }
}

document.addEventListener('contextmenu', e => e.preventDefault());
document.addEventListener('gesturestart', e => e.preventDefault());
document.addEventListener('pointerdown', () => accendi(1));
addEventListener('resize', () => { const p = $('.display p'); if (p) adatta(p); });
ingresso();
/* pagina ricaricata a metà partita: si rientra subito (i sensori si riaccendono al primo tocco se serve) */
let gia = ''; try { gia = sessionStorage.getItem('vs.dentro') || ''; } catch (e) {}
if (gia && gia === codice && T.n) { entra(); const c = () => { document.removeEventListener('click', c, true); chiediSensori(); }; document.addEventListener('click', c, true); if (!(window.DeviceMotionEvent && DeviceMotionEvent.requestPermission)) chiediSensori(); }
window.__tel = T;
