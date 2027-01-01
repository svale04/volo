/* Gira le riprese per le TV deboli disegnando la scena vera alla qualità massima, un fotogramma alla volta.
   node strumenti/filmati.mjs cartella cosa [larghezza disegnata, poi portata a 1920] [qualita] [accorcia]
   cosa: 0..4 (ogni inquadratura un file), 0-ala (una sola), lobby, decollo, atterraggio, atterrato, fuoripista, schianto.
   I file sono a frammenti e senza fotogrammi B: la TV li accoda in un unico flusso senza stacchi (src/scenafilm.js). */
import { banco } from '../test/banco.mjs'; import { spawn } from 'node:child_process'; import { mkdirSync, existsSync, renameSync } from 'node:fs';
const [dir, cosa, lar = 1600, qual = 'alto', corto = 1] = process.argv.slice(2), W = +lar, H = Math.round(W * 9 / 16), FPS = 30; mkdirSync(dir, { recursive: true });
const INQ = [['davanti', 'ala', 'inseguimento'], ['panorama', 'fianco', 'coda'], ['davanti', 'panorama', 'motore'], ['davanti', 'ala', 'inseguimento'], ['davanti', 'fianco', 'panorama']];
const volo = /^[0-4](-|$)/.test(cosa), tr = volo ? +cosa[0] : cosa === 'lobby' || cosa === 'decollo' ? 0 : 4;
/* nella sala d'attesa la ripresa è una sola: gli ultimi 1,5 secondi sfumano nei primi, così il giro non si vede */
const riprese = volo ? INQ[tr].map(r => [tr + '-' + r, 6, r]).filter(r => cosa.length === 1 || r[0] === cosa) : [[cosa, { lobby: 15.5, decollo: 7, atterraggio: 17, atterrato: 9, fuoripista: 9, schianto: 9 }[cosa], null]];
const B = await banco({ gl: true }), c = await B.br.newContext({ viewport: { width: W, height: H } }), p = await c.newPage(); p.on('pageerror', e => console.log('errore', e.message));
await p.route('**/vuota.html', r => r.fulfill({ contentType: 'text/html', body: `<body style="margin:0"><canvas id="c" style="width:${W}px;height:${H}px;display:block"></canvas><script src="app/scena.js"></script>` }));
await p.goto(B.url + 'vuota.html');
await p.evaluate(async ([tr, qual, cosa]) => { const s = window.s = await window.VoloScena.creaScena({ canvas: document.querySelector('#c'), qualita: qual, base: 'assets/volo/', debug: { fermo: true, foto: true, cine: true, tratta: tr } }), D = s.debug, avanti = n => { for (let i = 0; i < n; i++) D.passo(1 / 30); };
  s.facce([]); const st = { quota: 0.72, danno: 0, motore: false, emergenza: null, rollio: 0, allinea: 0, avvicina: 0 };
  s.stato(Object.assign(st, { fase: cosa === 'lobby' ? 'lobby' : 'volo' })); D.L.passaT = 1e9; D.L.lampT = 1e9; avanti(90);      /* i fulmini li mette il gioco, al momento giusto: nella ripresa tornerebbero a orologio */
  if (cosa === 'decollo') s.evento('decollo');
  if (cosa === 'atterraggio') s.stato(Object.assign(st, { fase: 'atterraggio' }));
  if (cosa === 'atterrato' || cosa === 'fuoripista' || cosa === 'schianto') { s.stato(Object.assign(st, { fase: 'fine', avvicina: 1, allinea: cosa === 'fuoripista' ? 0.7 : 0 })); if (cosa === 'schianto') D.inizia('schianto'); else { D.L.allinea = st.allinea; s.evento(cosa); } }
  window.inquadra = r => { D.regia.fissa = null; D.regia.taglia(r, true); D.regia.fissa = r; avanti(8); };
  /* sala d'attesa: nell'ultimo pezzo aereo e camera tornano dolcemente dov'erano all'inizio, così nella sfumatura del giro l'aereo non si sdoppia */
  const posa = []; let fq = 0;
  const foto = (g, c) => [g.position.clone(), g.quaternion.clone(), c.position.clone(), c.quaternion.clone(), c.projectionMatrix.clone()];
  const metti = (g, c, o, k) => { g.position.lerp(o[0], k); g.quaternion.slerp(o[1], k); c.position.lerp(o[2], k); c.quaternion.slerp(o[3], k); c.projectionMatrix.elements.forEach((x, n, e) => { e[n] = x + (o[4].elements[n] - x) * k; }); c.projectionMatrixInverse.copy(c.projectionMatrix).invert(); g.updateMatrixWorld(true); c.updateMatrixWorld(true); };
  const raccorda = N => { const i = fq++, g = D.aereo.gruppo, c = D.cam, F = 45, vera = foto(g, c); if (i <= F) posa.push(vera);
    const da = N - F, q = Math.max(0, Math.min(1, (i - da + 120) / 120)); if (q > 0) metti(g, c, posa[Math.max(0, Math.min(F, i - da))], q * q * (3 - 2 * q)); return () => metti(g, c, vera, 1); };
  window.quadro = (a, N) => { if (cosa === 'atterraggio') s.stato(Object.assign(st, { avvicina: a })); D.passo(1 / 30); const torna = cosa === 'lobby' ? raccorda(N) : null; D.disegna(1 / 30); if (torna) torna(); return document.querySelector('#c').toDataURL('image/jpeg', 0.96); };
}, [tr, qual, cosa]);
for (const [nome, sec, r] of riprese) {
  const f = `${dir}/${nome}.mp4`, N = Math.round(sec * FPS * corto); if (existsSync(f)) { console.log(nome, 'già girato: per rifarlo cancellare il file'); continue; }
  const giro = cosa === 'lobby' ? ['-filter_complex', `[0:v]split[a][b];[a]trim=start_frame=45,setpts=PTS-STARTPTS[x];[b]trim=end_frame=45,setpts=PTS-STARTPTS[y];[x][y]xfade=transition=fade:duration=1.5:offset=${((N - 90) / FPS).toFixed(3)},scale=1920:1080:flags=lanczos`] : ['-vf', 'scale=1920:1080:flags=lanczos'];
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-c:v', 'mjpeg', '-r', FPS, '-i', '-', ...giro, '-c:v', 'libx264', '-profile:v', 'main', '-level', '4.0', '-pix_fmt', 'yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv', '-preset', 'medium', '-crf', '21', '-maxrate', '7000k', '-bufsize', '9000k', '-bf', '0', '-g', '30', '-sc_threshold', '0', '-movflags', 'frag_keyframe+empty_moov+default_base_moof', '-video_track_timescale', '30000', f.replace('.mp4', '.parte.mp4')], { stdio: ['pipe', 'inherit', 'inherit'] });
  const t0 = Date.now(); if (r) await p.evaluate(r => window.inquadra(r), r);
  for (let i = 0; i < N; i++) { const u = await p.evaluate(([a, N]) => window.quadro(a, N), [(i + 1) / N, N]); if (!ff.stdin.write(Buffer.from(u.slice(23), 'base64'))) await new Promise(r => ff.stdin.once('drain', r)); }
  ff.stdin.end(); await new Promise((ok, no) => ff.on('close', x => x ? no(new Error('ffmpeg ' + x)) : ok())); renameSync(f.replace('.mp4', '.parte.mp4'), f);
  console.log(nome, N, 'fotogrammi,', ((Date.now() - t0) / N).toFixed(0), 'ms l’uno');
}
await B.chiudi(); process.exit(0);
