/* npm run build: impacchetta src/ in app/ per browser anche vecchi (le TV) */
import { build } from 'esbuild'; import { existsSync, readFileSync, writeFileSync, readdirSync } from 'node:fs'; import { createHash } from 'node:crypto';
/* la versione è l'impronta dei sorgenti: cambia i nomi dei file agli occhi del browser e fa capire a TV e telefoni se sono diversi */
const h = createHash('sha1'); readdirSync('src', { recursive: true }).map(String).sort().filter(f => /\.(js|css)$/.test(f)).forEach(f => h.update(readFileSync('src/' + f))); const VERSIONE = h.digest('hex').slice(0, 8);
const js = { bundle: true, minify: true, format: 'iife', target: 'es2017', legalComments: 'none', logLevel: 'warning', define: { VERSIONE: JSON.stringify(VERSIONE) } };
const css = { bundle: true, minify: true, target: 'chrome60', outdir: 'app', loader: { '.woff2': 'file', '.woff': 'empty' }, assetNames: 'font/[name]', external: ['../assets/*'], logLevel: 'warning' };
const lavori = [build({ ...js, entryPoints: ['src/tv.js', 'src/telefono.js'], outdir: 'app' }), build({ ...css, entryPoints: ['src/tv.css', 'src/telefono.css'].filter(existsSync) })];
if (existsSync('src/scena/index.js')) lavori.push(build({ ...js, entryPoints: ['src/scena/index.js'], globalName: 'VoloScena', outfile: 'app/scena.js' }));
/* la libreria di rete esce con una sintassi troppo nuova per le TV fino al 2021 circa */
lavori.push(build({ entryPoints: ['strumenti/mqtt.min.js'], outfile: 'app/mqtt.min.js', minify: true, target: 'es2017', supported: { bigint: true }, legalComments: 'none', logLevel: 'error', banner: { js: 'window.globalThis=window.globalThis||window;' } }));
await Promise.all(lavori);
for (const f of ['index.html', 'g.html']) writeFileSync(f, readFileSync(f, 'utf8').replace(/("app\/[\w.]+\.(?:js|css))(\?v=\w+)?"/g, `$1?v=${VERSIONE}"`)); console.log('app/ pronta');
