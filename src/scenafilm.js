/* Scena per le TV deboli: gli stessi aerei e paesaggi del 3D, già girati alla qualità massima (strumenti/filmati.mjs).
   Il video lo decodifica il chip della TV: resta fluido anche dove il 3D dal vivo va a scatti.
   Si scarica un filmato per volta: quello che serve adesso, poi quello dopo mentre il primo scorre. */
const DOPO = { lobby: ['decollo', '0'], decollo: ['0'], 0: ['1'], 1: ['2'], 2: ['3'], 3: ['4'], 4: ['atterraggio', 'atterrato', 'fuoripista', 'schianto'], atterraggio: ['atterrato', 'fuoripista', 'schianto'] };
const UNA = { decollo: 1, atterraggio: 1, atterrato: 1, fuoripista: 1, schianto: 1 };
export async function creaScena({ canvas, prima = 'lobby', base = 'assets/film/', onLivello }) {
  const box = document.createElement('div'); box.id = canvas.id; box.className = 'film'; box.innerHTML = '<div class="mosso"><video muted playsinline></video><video muted playsinline></video></div><i class="lampo"></i><i class="fumo"></i>';
  const mosso = box.firstChild, V = [...mosso.children], lampo = box.querySelector('.lampo'), fumo = box.querySelector('.fumo'), cassa = {}; let io = 0, ora = '', vivo = true, tr = 0, st = { fase: 'lobby' }, finale = '', via = false, coda = Promise.resolve(), mossoS = '', ultimo = 0, buchi = 0;
  V.forEach(v => { v.muted = true; v.defaultMuted = true; });
  const prendi = n => cassa[n] || (cassa[n] = fetch(base + n + '.mp4').then(r => { if (!r.ok) throw new Error('filmato ' + n + ': ' + r.status); return r.blob(); }).then(b => URL.createObjectURL(b)).catch(e => { delete cassa[n]; throw e; }));
  /* in fila, mai insieme: la rete e la memoria della TV restano libere */
  function prepara(l) { l.forEach(n => { coda = coda.then(() => vivo && prendi(n)).catch(() => {}); }); }
  function butta(tieni) { for (const k in cassa) if (tieni.indexOf(k) < 0) { const p = cassa[k]; delete cassa[k]; p.then(u => setTimeout(() => URL.revokeObjectURL(u), 3000)).catch(() => {}); } }
  async function mostra(n) {
    if (ora === n) return; ora = n;
    try {
      const u = await prendi(n); if (!vivo || ora !== n) return;
      const v = V[1 - io], altro = V[io]; v.loop = !UNA[n]; v.src = u; v.currentTime = 0;
      await new Promise((ok, no) => { const t = setTimeout(ok, 4000); v.onloadeddata = () => { clearTimeout(t); ok(); }; v.onerror = () => { clearTimeout(t); no(new Error('video ' + n)); }; });
      if (!vivo || ora !== n) return; const p = v.play(); if (p && p.catch) p.catch(() => {});
      v.className = 'su'; altro.className = ''; io = 1 - io; setTimeout(() => { if (V[io] !== altro) altro.pause(); }, 900);
      v.onended = () => { if (n === 'decollo') { via = true; scegli(); } };
      const poi = DOPO[n] || []; butta([n].concat(poi)); prepara(poi);
    } catch (e) { if (ora === n) { ora = ''; if (++buchi > 3) throw e; setTimeout(() => vivo && scegli(), 2500); } }
  }
  function scegli() { mostra(finale || (st.fase === 'lobby' || st.fase === 'intro' ? 'lobby' : st.fase === 'atterraggio' ? 'atterraggio' : st.fase === 'fine' ? ora || '4' : tr === 0 && !via ? 'decollo' : String(tr))); }
  function colpo(nome) { const d = Date.now(); if (d - ultimo < 250) return; ultimo = d; mosso.style.animation = 'none'; void mosso.offsetWidth; mosso.style.animation = nome; }
  await prendi(prima).catch(() => { throw new Error('filmati non trovati'); });
  canvas.replaceWith(box); if (onLivello) onLivello('filmato');
  return {
    tratta(i) { tr = i; finale = ''; if (i) via = true; scegli(); }, facce() {},
    stato(s) {
      const f = st.fase; Object.assign(st, s); if (s.fase !== f) { if (s.fase !== 'fine') finale = ''; if (s.fase === 'lobby' || s.fase === 'intro') via = false; scegli(); }
      /* lo schermo intero si inclina e si sposta: lo fa la scheda video, non costa nulla */
      const gira = st.emergenza === 'ostacolo' ? (st.rollio || 0) * 2.4 : st.fase === 'atterraggio' ? (st.rollio || 0) * -1.6 : 0, x = st.fase === 'atterraggio' ? (st.allinea || 0) * -4.5 : 0, t = `scale(1.09) translate3d(${x.toFixed(1)}%,0,0) rotate(${gira.toFixed(1)}deg)`;
      if (t !== mossoS) { mossoS = t; V.forEach(v => { v.style.transform = t; }); }
      const trema = st.emergenza === 'turbolenza'; if (box.classList.contains('trema') !== trema) box.classList.toggle('trema', trema);
      const o = Math.round(Math.max(0, (st.danno || 0) - 0.15) * 8) / 10; if (fumo.style.opacity !== String(o)) fumo.style.opacity = o;
    },
    evento(n) {
      if (n === 'pezzo' || n === 'schianto' || n === 'fuoripista') colpo('botta .7s ease-out'); if (n === 'errore') colpo('botta .35s ease-out');
      if (n === 'fulmine') { lampo.style.animation = 'none'; void lampo.offsetWidth; lampo.style.animation = 'lampo .6s ease-out'; }
      if (n === 'decollo') { via = false; scegli(); } if (n === 'atterrato' || n === 'schianto' || n === 'fuoripista') { finale = n; scegli(); }
    },
    qualita() {}, ridimensiona() {}, attiva(v) { if (v) { const p = V[io].play(); if (p && p.catch) p.catch(() => {}); } else V[io].pause(); },
    statistiche: () => ({ fps: 30, livello: 'filmato', scala: 1, ora }), distruggi() { vivo = false; V.forEach(v => { v.pause(); v.removeAttribute('src'); }); butta([]); },
  };
}
