/* Scena per le TV deboli: gli stessi aerei e paesaggi del 3D, già girati alla qualità massima (strumenti/filmati.mjs).
   Non è un video che gira in tondo: è un unico flusso continuo in cui il gioco accoda una ripresa dopo l'altra, come fa la
   regia del 3D. Così non c'è mai un nero, un'attesa o uno stacco a vuoto, e alla TV basta un solo decodificatore.
   Si scarica una ripresa per volta: quella che serve adesso, poi la prossima. */
const INQ = [['davanti', 'ala', 'inseguimento'], ['panorama', 'fianco', 'coda'], ['davanti', 'panorama', 'motore'], ['davanti', 'ala', 'inseguimento'], ['davanti', 'fianco', 'panorama']];
const COLPO = ['ala', 'coda', 'motore', 'ala', 'fianco'];                       /* inquadratura quando si stacca un pezzo */
const TINTA = ['#dfe6ea', '#dfe6ea', '#e3cdb4', '#39424e', '#ecd0ae'];        /* colore delle nuvole di passaggio, fase per fase */
const TIPO = 'video/mp4; codecs="avc1.4d4028"', SCORTA = 7;                  /* secondi sempre pronti davanti */
export async function creaScena({ canvas, prima = 'lobby', base = 'assets/film/', onLivello, valido = () => true }) {
  const MS = window.MediaSource || window.ManagedMediaSource; if (!MS || !MS.isTypeSupported(TIPO)) throw new Error('questa TV non accoda i filmati');
  const box = document.createElement('div'); box.id = canvas.id; box.className = 'film'; box.innerHTML = '<div class="mosso"><video muted playsinline disableremoteplayback></video></div><i class="nuvola"></i><i class="lampo"></i><i class="fumo"></i>';
  const mosso = box.firstChild, v = mosso.firstChild, [nuvola, lampo, fumo] = box.querySelectorAll('i'), cassa = new Map(), ms = new MS();
  let sb = null, vivo = true, tr = 0, st = { fase: prima === 'lobby' ? 'lobby' : 'volo' }, finale = '', via = prima !== 'lobby', dove = '', fila = [], piano = [], giro = 0, lavoro = false, fermata = false, mossoS = '', ultimo = 0, guasti = 0;
  v.muted = v.defaultMuted = true;
  /* Scarica una ripresa; se la rete si pianta ci rinuncia, così si può riprovare. "pronte" ha quelle già arrivate. */
  const pronte = new Map();
  function prendi(n) {
    if (!cassa.has(n)) {
      const c = window.AbortController ? new AbortController() : null, t = setTimeout(() => c && c.abort(), 150000);
      cassa.set(n, fetch(base + n + '.mp4', c ? { signal: c.signal } : {}).then(r => { if (!r.ok) throw new Error(n + ': ' + r.status); return r.arrayBuffer(); }).then(d => { clearTimeout(t); if (cassa.has(n)) pronte.set(n, d); return d; }).catch(e => { clearTimeout(t); cassa.delete(n); throw e; }));
    }
    return cassa.get(n);
  }
  /* in memoria restano solo le riprese della fase in corso e quelle che seguono */
  let usata = '', inArrivo = '';                                             /* ultima ripresa accodata; ripresa che si sta aspettando per tagliare */
  const servono = () => { const a = tr + 1, cade = ['volo', 'atterraggio'].indexOf(dove) >= 0 && st.quota < 0.35 ? ['schianto'] : [];
    return [...cade, ...(dove === 'lobby' ? ['lobby', 'decollo', '0-davanti'] : dove === 'decollo' ? ['decollo', ...INQ[0].map(x => '0-' + x)] : dove === 'volo' ? [...INQ[tr].map(x => tr + '-' + x), ...(a < 5 && !st.ultima ? [a + '-' + INQ[a][0]] : ['atterraggio', 'schianto'])] : dove === 'atterraggio' ? ['atterraggio', 'atterrato', 'fuoripista', 'schianto'] : [dove])]; };
  let scarica = Promise.resolve();
  function rifornisci() { const l = servono(); for (const k of [...cassa.keys()]) if (l.indexOf(k) < 0 && k !== usata) { cassa.delete(k); pronte.delete(k); } l.forEach(n => { scarica = scarica.then(() => vivo && servono().indexOf(n) >= 0 ? prendi(n) : 0).catch(() => {}); }); }
  const pronto = () => new Promise((ok, no) => { if (!sb.updating) return ok(); sb.addEventListener('updateend', ok, { once: true }); sb.addEventListener('error', () => no(new Error('flusso')), { once: true }); });
  const fine = () => (sb.buffered.length ? sb.buffered.end(sb.buffered.length - 1) : 0);
  /* quale ripresa viene dopo; nei momenti unici (decollo, atterraggio, finale) la sequenza è fissa */
  function prossima() {
    if (fila.length) return fila.shift();
    if (dove === 'lobby') return 'lobby';
    if (dove === 'decollo' || dove === 'volo') { const l = INQ[tr]; return tr + '-' + l[giro++ % l.length]; }
    return null;
  }
  const PEZZO = 1e6;                                                         /* a bocconi: le TV con poca memoria non reggono un blocco da 14 MB */
  async function accoda(n, da) {
    const dati = pronte.get(n); if (!dati) return 0; await pronto(); if (!vivo) return 0;
    const t = da === undefined ? fine() : da; if (sb.timestampOffset !== t) sb.timestampOffset = t;
    for (let i = 0; i < dati.byteLength; i += PEZZO) {
      const b = dati.slice(i, i + PEZZO);
      try { sb.appendBuffer(b); } catch (e) { if (e.name !== 'QuotaExceededError' || !(v.currentTime > 1)) throw e; sb.remove(0, v.currentTime - 0.5); await pronto(); sb.appendBuffer(b); }
      await pronto(); if (!vivo) return 0;
    }
    const f = fine(); piano.push({ n, da: t, a: f }); usata = n; return f - t;
  }
  let asciutto = 0;                                                          /* da quando manca la scorta */
  async function bada() {                                                   /* tiene sempre qualche secondo di scorta */
    if (lavoro || !vivo || fermata) return; if (ms.readyState !== 'open') { if (ms.readyState === 'ended') guasto(); return; } lavoro = true;
    try {
      const ora = v.currentTime, resta = () => fine() - v.currentTime; while (piano.length > 1 && piano[0].a < ora) piano.shift();
      const gira = n => /^(\d-|lobby)/.test(n);
      if (inArrivo) { if (resta() < 1.5 && gira(usata)) await accoda(usata); }                 /* la ripresa nuova non è ancora arrivata: si continua con quella di adesso */
      else if (resta() < SCORTA) {
        const n = prossima();
        if (n && pronte.has(n)) await accoda(n);
        else if (n) { fila.unshift(n); prendi(n).catch(() => {}); if (resta() < 1.5) { const r = [...pronte.keys()].filter(k => gira(k) && (k === usata || (dove === 'volo' && k[0] === String(tr)))); if (r.length) await accoda(r.find(k => k !== usata) || r[0]); } }
      }
      await pronto(); if (sb.buffered.length && ora - sb.buffered.start(0) > 20) { sb.remove(0, ora - 8); await pronto(); }
      if (v.paused && vivo && !fermata && fine() > ora + 0.1) { const p = v.play(); if (p && p.catch) p.catch(() => {}); }
      const finita = !inArrivo && !fila.length && !/^(lobby|decollo|volo)$/.test(dove) && usata === dove;      /* un momento unico finito: l'ultima immagine resta, è giusto così */
      if (resta() > 0.3 || finita) asciutto = 0; else if (!asciutto) asciutto = Date.now(); else if (Date.now() - asciutto > 12000) guasto();
    } catch (e) { if (++guasti > 6) guasto(); } finally { lavoro = false; }
  }
  function guasto() { if (!vivo || guasto.detto) return; guasto.detto = true; if (onLivello) onLivello('guasto'); }
  v.addEventListener('error', guasto);
  /* Taglio: la nuova ripresa si scrive sopra quelle già in coda. Ogni ripresa si può interrompere solo a secondi interi dal suo
     inizio (lì c'è un fotogramma completo): tagliando in quel punto il video non si ferma mai. */
  let turno = 0;
  const attesa = ms => new Promise(r => setTimeout(r, Math.max(0, ms)));
  async function taglia(n, velo) {
    const mio = ++turno, qui = scegli.ora, togli = () => { if (velo && mio === turno) nuvola.className = 'nuvola'; }; if (!velo) nuvola.className = 'nuvola';
    const grosso = n !== '' && qui === scegli.ora && !/^\d-/.test(n) || velo; inArrivo = grosso ? n : '';
    for (let i = 0; i < (grosso ? 8 : 1) && !pronte.has(n) && mio === turno && vivo; i++) { if (i) await attesa(1000); await prendi(n).catch(() => {}); }
    while (lavoro && vivo) await attesa(20); if (mio !== turno || !vivo) return; inArrivo = ''; if (!pronte.has(n)) { if (grosso) fila.unshift(n); return; } lavoro = true; let t = 0;
    try {
      await pronto(); const ora = v.currentTime, p = piano.find(p => p.da <= ora && p.a > ora), largo = velo ? 1 : 0.35;
      t = p ? Math.min(p.a, p.da + Math.ceil(ora - p.da + largo)) : Math.max(fine(), ora); piano = piano.filter(x => x.da < t); if (piano.length) piano[piano.length - 1].a = Math.min(piano[piano.length - 1].a, t);
      const lungo = await accoda(n, t), q = piano[piano.length - 1]; if (lungo > 0) { const d = durata(n); if (d && q.a > t + d + 0.05) { sb.remove(t + d, Infinity); await pronto(); q.a = t + d; } }
    } catch (e) { guasti++; } finally { lavoro = false; }
    if (velo && mio === turno) { await attesa((t - v.currentTime - 0.5) * 1000); if (mio !== turno) return; nuvola.style.background = TINTA[tr]; nuvola.className = 'nuvola su'; for (let i = 0; i < 60 && v.currentTime < t + 0.1 && mio === turno && vivo; i++) await attesa(50); togli(); }
    bada();
  }
  const durata = n => ({ lobby: 14, decollo: 7, atterraggio: 17 }[n] || (/^\d-/.test(n) ? 6 : 9));
  function scegli() {
    const q = finale || (st.fase === 'lobby' || st.fase === 'intro' ? 'lobby' : st.fase === 'atterraggio' ? 'atterraggio' : st.fase === 'fine' ? dove : tr === 0 && !via ? 'decollo' : 'volo'), chiave = q === 'volo' ? q + tr : q;
    if (chiave === scegli.ora) return; const inizio = scegli.ora === undefined; scegli.ora = chiave; dove = q; fila = []; giro = 1; const n = q === 'volo' ? tr + '-' + INQ[tr][0] : q; if (q === 'decollo') giro = 0;
    inArrivo = ''; rifornisci(); if (inizio) { fila = [n]; bada(); } else taglia(n, q !== 'atterrato' && q !== 'fuoripista');
  }
  function colpo(nome) { const d = Date.now(); if (d - ultimo < 250) return; ultimo = d; mosso.style.animation = 'none'; void mosso.offsetWidth; mosso.style.animation = nome; }

  await prendi(prima === 'lobby' ? 'lobby' : /^\d$/.test(prima) ? prima + '-' + INQ[+prima][0] : prima).catch(() => { throw new Error('filmati non trovati'); });
  const url = URL.createObjectURL(ms); if (window.ManagedMediaSource && MS === window.ManagedMediaSource) v.disableRemotePlayback = true; v.src = url;
  await new Promise((ok, no) => { ms.addEventListener('sourceopen', ok, { once: true }); setTimeout(() => no(new Error('flusso non aperto')), 6000); });
  sb = ms.addSourceBuffer(TIPO); sb.mode = 'segments'; if (/^\d$/.test(prima)) tr = +prima; if (prima === 'atterraggio') st.fase = 'atterraggio';
  if (!valido()) { vivo = false; URL.revokeObjectURL(url); throw new Error('superata'); }
  (document.getElementById(canvas.id) || canvas).replaceWith(box); scegli(); await bada(); const batte = setInterval(bada, 400); if (onLivello) onLivello('filmato');
  return {
    tratta(i) { if (i) via = true; if (i !== tr || finale) { tr = i; finale = ''; } scegli(); }, facce() {},
    stato(s) {
      const f = st.fase, c = st.quota < 0.35, u = st.ultima; Object.assign(st, s); if ((st.quota < 0.35) !== c || st.ultima !== u) rifornisci(); if (s.fase !== f) { if (s.fase !== 'fine') finale = ''; if (s.fase === 'lobby' || s.fase === 'intro') via = false; scegli(); }
      /* l'immagine scivola di lato; non si ruota, perché ruotare un video costa molto dove manca la scheda grafica */
      const x = st.fase === 'atterraggio' ? (st.allinea || 0) * -4.2 : st.emergenza === 'ostacolo' ? (st.rollio || 0) * -4.2 : dove === 'lobby' ? 2.2 : 0, t = `scale(1.09) translate3d(${x.toFixed(1)}%,0,0)`;
      if (t !== mossoS) { mossoS = t; v.style.transform = t; }
      const trema = st.emergenza === 'turbolenza'; if (box.classList.contains('trema') !== trema) box.classList.toggle('trema', trema);
      const o = Math.round(Math.max(0, (st.danno || 0) - 0.15) * 8) / 10; if (fumo.style.opacity !== String(o)) { fumo.style.opacity = o; fumo.style.display = o ? 'block' : 'none'; }
    },
    evento(n) {
      if (n === 'pezzo' || n === 'schianto' || n === 'fuoripista') colpo('botta .7s ease-out'); if (n === 'errore') colpo('botta .35s ease-out');
      if (n === 'pezzo' && dove === 'volo') { const q = tr + '-' + COLPO[tr], ora = piano.find(p => p.da <= v.currentTime && p.a > v.currentTime); if (ora && ora.n !== q) taglia(q, false); }      /* come nel 3D: si stacca su dove si è rotto */
      if (n === 'fulmine') { lampo.style.animation = 'none'; void lampo.offsetWidth; lampo.style.animation = 'lampo .6s ease-out'; }
      if (n === 'decollo') { via = false; scegli(); setTimeout(() => { via = true; if (dove === 'decollo') { dove = 'volo'; scegli.ora = 'volo0'; rifornisci(); } }, 3000); }       /* dopo il decollo le riprese di volo si accodano da sole */
      if (n === 'atterrato' || n === 'schianto' || n === 'fuoripista') { finale = n; scegli(); }
    },
    qualita() {}, ridimensiona() {}, attiva(si) { fermata = !si; if (si) bada(); else v.pause(); },
    piano: () => ({ ora: v.currentTime, usata, inArrivo, fila, piano, b: Array.from({ length: sb.buffered.length }, (_, i) => [sb.buffered.start(i), sb.buffered.end(i)]), rs: v.readyState, guasti, lavoro }),
    statistiche: () => { const p = piano.find(p => p.da <= v.currentTime + 0.01 && p.a > v.currentTime); return { fps: 30, livello: 'filmato', scala: 1, ora: p ? p.n : '', scorta: +(fine() - v.currentTime).toFixed(1) }; },
    distruggi() { vivo = false; clearInterval(batte); v.pause(); v.removeAttribute('src'); v.load(); URL.revokeObjectURL(url); cassa.clear(); pronte.clear(); },
  };
}
