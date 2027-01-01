/* Foto del pannello: node test/pannello.mjs CARTELLA [LARGHxALT] query [query...]   es: 390x844 n=4 t=bblmch */
import { createRequire } from 'module'; import http from 'http'; import fs from 'fs'; import path from 'path'; import { build } from 'esbuild';
const require = createRequire(import.meta.url); const { chromium } = require('playwright');
const base = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
export async function avvia() {
  const o = { bundle: true, target: 'es2017', external: ['../assets/*'], loader: { '.woff2': 'file', '.woff': 'file' }, logLevel: 'error' };
  await build({ ...o, entryPoints: [base + '/test/pannello_prova.js'], outfile: base + '/.prove/prova.js' });
  await build({ ...o, entryPoints: [base + '/src/telefono.css'], outfile: base + '/.prove/telefono.css' });
  const tipi = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.woff2': 'font/woff2' };
  const srv = http.createServer((q, r) => { const f = path.join(base, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (e, d) => { r.writeHead(e ? 404 : 200, { 'content-type': tipi[path.extname(f)] || 'application/octet-stream' }); r.end(e ? '' : d); }); });
  await new Promise((k) => srv.listen(0, k));
  const br = await chromium.launch(); const url = `http://localhost:${srv.address().port}/test/pannello.html?`;
  const apri = async (w, h, q, extra) => {
    const cx = await br.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 2, hasTouch: true, isMobile: true, ...extra }); const pg = await cx.newPage();
    pg.errori = []; pg.on('pageerror', (e) => pg.errori.push(e.message)); pg.on('console', (m) => m.type() === 'error' && pg.errori.push(m.text()));
    await pg.goto(url + q, { waitUntil: 'networkidle' }); await pg.evaluate(() => document.fonts.ready); await pg.waitForTimeout(250); return pg;
  };
  return { apri, chiudi: async () => { await br.close(); srv.close(); } };
}
if (process.argv[1] === new URL(import.meta.url).pathname) {
  const [dir, mis, ...qq] = process.argv.slice(2), [w, h] = mis.split('x').map(Number); fs.mkdirSync(dir, { recursive: true });
  const a = await avvia();
  for (const q of qq) {
    const pg = await a.apri(w, h, q); const g = new URLSearchParams(q).get('gag');
    if (g) { await pg.evaluate((g) => p.gag(g, 60000), g); await pg.waitForTimeout(400); }
    await pg.screenshot({ path: `${dir}/${mis}_${q.replace(/\W/g, '_')}.png` }); if (pg.errori.length) console.log(q, pg.errori); await pg.close();
  }
  await a.chiudi();
}
