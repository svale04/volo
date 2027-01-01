/* Scena per le TV deboli: gli stessi aerei e paesaggi del 3D, già girati alla qualità massima (strumenti/filmati.mjs).
   Non è un video che gira in tondo: è un unico flusso continuo in cui il gioco accoda una ripresa dopo l'altra, come fa la
   regia del 3D. Così non c'è mai un nero, un'attesa o uno stacco a vuoto, e alla TV basta un solo decodificatore.
   Si scarica una ripresa per volta: quella che serve adesso, poi la prossima. */
const INQ = [['davanti', 'ala', 'inseguimento'], ['panorama', 'fianco', 'coda'], ['davanti', 'panorama', 'motore'], ['davanti', 'ala', 'frontale'], ['davanti', 'fianco', 'panorama']];
const COLPO = ['ala', 'coda', 'ala', 'ala', 'fianco'];                       /* inquadratura quando si stacca un pezzo */
const TINTA = ['#dfe6ea', '#dfe6ea', '#e3cdb4', '#39424e', '#ecd0ae'];        /* colore delle nuvole di passaggio, fase per fase */
const TIPO = 'video/mp4; codecs="avc1.4d4028"', SCORTA = 7;                  /* secondi sempre pronti davanti */
export async function creaScena({ canvas, prima = 'lobby', base = 'assets/film/', onLivello }) {
  const MS = window.MediaSource || window.ManagedMediaSource; if (!MS || !MS.isTypeSupported(TIPO)) throw new Error('questa TV non accoda i filmati');
  const box = document.createElement('div'); box.id = canvas.id; box.className = 'film'; box.innerHTML = '<div class="mosso"><video muted playsinline disableremoteplayback></video></div><i class="nuvola"></i><i class="lampo"></i><i class="fumo"></i>';
  const mosso = box.firstChild, v = mosso.firstChild, [nuvola, lampo, fumo] = box.querySelectorAll('i'), cassa = new Map(), ms = new MS();
  let sb = null, vivo = true, tr = 0, st = { fase: prima === 'lobby' ? 'lobby' : 'volo' }, finale = '', via = prima !== 'lobby', dove = '', fila = [], piano = [], giro = 0, lavoro = false, fermata = false, mossoS = '', ultimo = 0, guasti = 0;
  v.muted = v.defaultMuted = true;
  function prendi(n) {
    if (!cassa.has(n)) { cassa.set(n, fetch(base + n + '.mp4').then(r => { if (!r.ok) throw new Error(n + ': ' + r.status); return r.arrayBuffer(); }).catch(e => { cassa.delete(n); throw e; })); }
    return cassa.get(n);
  }
  /* in memoria restano solo le riprese della fase in corso e quelle che seguono */
  const servono = () => { const a = tr + 1; return dove === 'lobby' ? ['lobby', 'decollo', '0-davanti'] : dove === 'decollo' ? ['decollo', ...INQ[0].map(x => '0-' + x)] : dove === 'volo' ? [...INQ[tr].map(x => tr + '-' + x), ...(a < 5 ? [a + '-' + INQ[a][0]] : ['atterraggio', 'schianto'])] : dove === 'atterraggio' ? ['atterraggio', 'atterrato', 'fuoripista', 'schianto'] : [dove]; };
  let scarica = Promise.resolve();
  function rifornisci() { const l = servono(); for (const k of [...cassa.keys()]) if (l.indexOf(k) < 0) cassa.delete(k); l.forEach(n => { scarica = scarica.then(() => vivo && servono().indexOf(n) >= 0 ? prendi(n) : 0).catch(() => {}); }); }
  const pronto = () => new Promise((ok, no) => { if (!sb.updating) return ok(); sb.addEventListener('updateend', ok, { once: true }); sb.addEventListener('error', () => no(new Error('flusso')), { once: true }); });
  const fine = () => (sb.buffered.length ? sb.buffered.end(sb.buffered.length - 1) : 0);
  /* quale ripresa viene dopo; nei momenti unici (decollo, atterraggio, finale) la sequenza è fissa */
  function prossima() {
    if (fila.length) return fila.shift();
    if (dove === 'lobby') return 'lobby';
    if (dove === 'decollo' || dove === 'volo') { const l = INQ[tr]; return tr + '-' + l[giro++ % l.length]; }
    return null;
  }
  async function accoda(n, da) {
    const dati = await prendi(n); await pronto(); if (!vivo) return 0;
    const t = da === undefined ? fine() : da; if (sb.timestampOffset !== t) sb.timestampOffset = t;
    sb.appendBuffer(dati); await pronto(); const f = fine(); piano.push({ n, da: t, a: f }); return f - t;
  }
  async function bada() {                                                   /* tiene sempre qualche secondo di scorta */
    if (lavoro || !vivo || ms.readyState !== 'open') return; lavoro = true;
    try {
      const ora = v.currentTime; while (piano.length > 1 && piano[0].a < ora) piano.shift();
      if (fermata) return; if (fine() - ora < SCORTA) { const n = prossima(); if (n) await accoda(n); }
      await pronto(); if (sb.buffered.length && ora - sb.buffered.start(0) > 20) { sb.remove(0, ora - 8); await pronto(); }
      if (v.paused && vivo && fine() > ora + 0.1) { const p = v.play(); if (p && p.catch) p.catch(() => {}); }
      guasti = 0;
    } catch (e) { if (++guasti > 6 && onLivello) { guasti = 0; onLivello('guasto'); } } finally { lavoro = false; }
  }
  /* Taglio: la nuova ripresa si scrive sopra quelle già in coda. Ogni ripresa si può interrompere solo a secondi interi dal suo
     inizio (lì c'è un fotogramma completo): tagliando in quel punto il video non si ferma mai. */
  let turno = 0;
  const attesa = ms => new Promise(r => setTimeout(r, Math.max(0, ms)));
  async function taglia(n, velo) {
    const mio = ++turno, togli = () => { if (velo && mio === turno) nuvola.className = 'nuvola'; }; await prendi(n).catch(() => {});
    while (lavoro && vivo) await attesa(20); if (mio !== turno || !vivo) return; lavoro = true; let t = 0;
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
    rifornisci(); if (inizio) { fila = [n]; bada(); } else taglia(n, q !== 'atterrato' && q !== 'fuoripista');
  }
  function colpo(nome) { const d = Date.now(); if (d - ultimo < 250) return; ultimo = d; mosso.style.animation = 'none'; void mosso.offsetWidth; mosso.style.animation = nome; }

  await prendi(prima === 'lobby' ? 'lobby' : /^\d$/.test(prima) ? prima + '-' + INQ[+prima][0] : prima).catch(() => { throw new Error('filmati non trovati'); });
  const url = URL.createObjectURL(ms); if (window.ManagedMediaSource && MS === window.ManagedMediaSource) v.disableRemotePlayback = true; v.src = url;
  await new Promise((ok, no) => { ms.addEventListener('sourceopen', ok, { once: true }); setTimeout(() => no(new Error('flusso non aperto')), 6000); });
  sb = ms.addSourceBuffer(TIPO); sb.mode = 'segments'; if (/^\d$/.test(prima)) tr = +prima; if (prima === 'atterraggio') st.fase = 'atterraggio';
  canvas.replaceWith(box); scegli(); await bada(); const batte = setInterval(bada, 400); if (onLivello) onLivello('filmato');
  return {
    tratta(i) { if (i) via = true; if (i !== tr || finale) { tr = i; finale = ''; } scegli(); }, facce() {},
    stato(s) {
      const f = st.fase; Object.assign(st, s); if (s.fase !== f) { if (s.fase !== 'fine') finale = ''; if (s.fase === 'lobby' || s.fase === 'intro') via = false; scegli(); }
      /* l'immagine scivola di lato; non si ruota, perché ruotare un video costa molto dove manca la scheda grafica */
      const x = st.fase === 'atterraggio' ? (st.allinea || 0) * -4.2 : st.emergenza === 'ostacolo' ? (st.rollio || 0) * -4.2 : 0, t = `scale(1.09) translate3d(${x.toFixed(1)}%,0,0)`;
      if (t !== mossoS) { mossoS = t; v.style.transform = t; }
      const trema = st.emergenza === 'turbolenza'; if (box.classList.contains('trema') !== trema) box.classList.toggle('trema', trema);
      const o = Math.round(Math.max(0, (st.danno || 0) - 0.15) * 8) / 10; if (fumo.style.opacity !== String(o)) { fumo.style.opacity = o; fumo.style.display = o ? 'block' : 'none'; }
    },
    evento(n) {
      if (n === 'pezzo' || n === 'schianto' || n === 'fuoripista') colpo('botta .7s ease-out'); if (n === 'errore') colpo('botta .35s ease-out');
      if (n === 'pezzo' && dove === 'volo') { const q = tr + '-' + COLPO[tr], ora = piano.find(p => p.da <= v.currentTime && p.a > v.currentTime); if (ora && ora.n !== q) taglia(q, false); }      /* come nel 3D: si stacca su dove si è rotto */
      if (n === 'fulmine') { lampo.style.animation = 'none'; void lampo.offsetWidth; lampo.style.animation = 'lampo .6s ease-out'; }
      if (n === 'decollo') { via = false; scegli(); setTimeout(() => { via = true; if (dove === 'decollo') { dove = 'volo'; scegli.ora = 'volo0'; giro = 0; rifornisci(); } }, 3000); }       /* dopo il decollo le riprese di volo si accodano da sole */
      if (n === 'atterrato' || n === 'schianto' || n === 'fuoripista') { finale = n; scegli(); }
    },
    qualita() {}, ridimensiona() {}, attiva(si) { fermata = !si; if (si) bada(); else v.pause(); },
    statistiche: () => { const p = piano.find(p => p.da <= v.currentTime + 0.01 && p.a > v.currentTime); return { fps: 30, livello: 'filmato', scala: 1, ora: p ? p.n : '', scorta: +(fine() - v.currentTime).toFixed(1) }; },
    distruggi() { vivo = false; clearInterval(batte); v.pause(); v.removeAttribute('src'); v.load(); URL.revokeObjectURL(url); cassa.clear(); },
  };
}
