/* npm run build: impacchetta src/ in app/ per browser anche vecchi (le TV) */
import { build } from 'esbuild'; import { existsSync } from 'node:fs';
const js = { bundle: true, minify: true, format: 'iife', target: 'es2017', legalComments: 'none', logLevel: 'warning' };
const css = { bundle: true, minify: true, target: 'chrome60', outdir: 'app', loader: { '.woff2': 'file', '.woff': 'empty' }, assetNames: 'font/[name]', external: ['../assets/*'], logLevel: 'warning' };
const lavori = [build({ ...js, entryPoints: ['src/tv.js', 'src/telefono.js'], outdir: 'app' }), build({ ...css, entryPoints: ['src/tv.css', 'src/telefono.css'].filter(existsSync) })];
if (existsSync('src/scena/index.js')) lavori.push(build({ ...js, entryPoints: ['src/scena/index.js'], globalName: 'VoloScena', outfile: 'app/scena.js' }));
await Promise.all(lavori); console.log('app/ pronta');
