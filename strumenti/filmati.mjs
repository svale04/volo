/* Gira i filmati della TV lenta disegnando la scena vera alla qualità massima, un fotogramma alla volta.
   node strumenti/filmati.mjs cartella lobby|decollo|0..4|atterraggio|atterrato|fuoripista|schianto secondi [larghezza] [qualita] */
import { banco } from '../test/banco.mjs'; import { spawn } from 'node:child_process'; import { mkdirSync, existsSync, renameSync } from 'node:fs';
const [dir, cosa, sec, lar = 1280, qual = 'alto'] = process.argv.slice(2), W = +lar, H = Math.round(W * 9 / 16), FPS = 30; mkdirSync(dir, { recursive: true });
if (existsSync(`${dir}/${cosa}.mp4`) || existsSync(`${dir}/${cosa}.parte.mp4`)) { console.log(cosa, 'già girato: per rifarlo cancellare il file'); process.exit(0); }
const B = await banco({ gl: true }), c = await B.br.newContext({ viewport: { width: W, height: H } }), p = await c.newPage(); p.on('pageerror', e => console.log('errore', e.message));
await p.route('**/vuota.html', r => r.fulfill({ contentType: 'text/html', body: `<body style="margin:0"><canvas id="c" style="width:${W}px;height:${H}px;display:block"></canvas><script src="app/scena.js"></script>` }));
await p.goto(B.url + 'vuota.html');
const tr = +cosa >= 0 ? +cosa : cosa === 'lobby' || cosa === 'decollo' ? 0 : 4;
await p.evaluate(async ([tr, qual, cosa]) => { const s = window.s = await window.VoloScena.creaScena({ canvas: document.querySelector('#c'), qualita: qual, base: 'assets/volo/', debug: { fermo: true, foto: true, tratta: tr } }), D = s.debug, avanti = n => { for (let i = 0; i < n; i++) D.passo(1 / 30); };
  s.facce([]); const st = { quota: 0.72, danno: 0, motore: false, emergenza: null, rollio: 0, allinea: 0, avvicina: 0 };
  s.stato(Object.assign(st, { fase: cosa === 'lobby' ? 'lobby' : 'volo' })); avanti(90);
  if (cosa === 'decollo') s.evento('decollo');
  if (cosa === 'atterraggio') s.stato(Object.assign(st, { fase: 'atterraggio' }));
  if (cosa === 'atterrato' || cosa === 'fuoripista' || cosa === 'schianto') { s.stato(Object.assign(st, { fase: 'fine', avvicina: 1, allinea: cosa === 'fuoripista' ? 0.7 : 0 })); if (cosa === 'schianto') D.inizia('schianto'); else { D.L.allinea = st.allinea; s.evento(cosa); } }
  window.quadro = a => { if (cosa === 'atterraggio') s.stato(Object.assign(st, { avvicina: a })); D.passo(1 / 30); D.disegna(1 / 30); return document.querySelector('#c').toDataURL('image/jpeg', 0.95); };
}, [tr, qual, cosa]);
const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-c:v', 'mjpeg', '-r', FPS, '-i', '-', '-c:v', 'libx264', '-profile:v', 'main', '-level', '3.1', '-pix_fmt', 'yuv420p', '-preset', 'slow', '-crf', '24', '-maxrate', '3500k', '-bufsize', '7000k', '-g', '60', '-movflags', '+faststart', `${dir}/${cosa}.parte.mp4`], { stdio: ['pipe', 'inherit', 'inherit'] });
const t0 = Date.now(), N = Math.round(sec * FPS);
for (let i = 0; i < N; i++) { const u = await p.evaluate(a => window.quadro(a), (i + 1) / N); if (!ff.stdin.write(Buffer.from(u.slice(23), 'base64'))) await new Promise(r => ff.stdin.once('drain', r)); }
ff.stdin.end(); await new Promise((ok, no) => ff.on('close', c => c ? no(new Error('ffmpeg ' + c)) : ok())); renameSync(`${dir}/${cosa}.parte.mp4`, `${dir}/${cosa}.mp4`); console.log(cosa, N, 'fotogrammi,', ((Date.now() - t0) / N).toFixed(0), 'ms l’uno'); await B.chiudi(); process.exit(0);
