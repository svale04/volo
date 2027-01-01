/* Banco di prova: sito statico + server MQTT locale + Chromium con TV e telefoni veri (le pagine, non finte) */
import http from 'node:http'; import { readFile } from 'node:fs/promises'; import { createRequire } from 'node:module'; import { extname, join } from 'node:path'; import net from 'node:net';
const req = createRequire(import.meta.url), { WebSocketServer, createWebSocketStream } = req('ws');
const pw = (() => { try { return req('playwright'); } catch (e) { return createRequire('/')('playwright'); } })();
const RAD = new URL('..', import.meta.url).pathname, MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png', '.glb': 'model/gltf-binary', '.woff2': 'font/woff2', '.wasm': 'application/wasm' };
export async function banco({ gl = false, chromium = true } = {}) {
  const sito = http.createServer(async (q, r) => { try { const p = decodeURIComponent(q.url.split('?')[0]); const b = await readFile(join(RAD, p === '/' ? 'index.html' : p.replace(/\.\./g, ''))); r.writeHead(200, { 'content-type': MIME[extname(p)] || 'text/html' }); r.end(b); } catch (e) { r.writeHead(404); r.end(); } });
  const Aedes = req('aedes'), ad = (Aedes.Server || Aedes)({ concurrency: 200 }), ws = http.createServer(), wss = new WebSocketServer({ server: ws, handleProtocols: p => [...p][0] });
  wss.on('connection', (s, q) => { const d = createWebSocketStream(s); d.on('error', () => {}); ad.handle(d, q); });
  await new Promise(r => sito.listen(0, '127.0.0.1', r)); await new Promise(r => ws.listen(0, '127.0.0.1', r));
  const url = `http://127.0.0.1:${sito.address().port}/`, srv = `ws://127.0.0.1:${ws.address().port}`;
  const br = chromium ? await pw.chromium.launch({ args: gl ? ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] : ['--disable-gpu'] }) : null;
  const errori = [], pagine = [];
  const ascolta = (p, nome) => { p.on('console', m => { if (m.type() === 'error' || /THREE|GL ERROR/.test(m.text())) errori.push(`${nome}: ${m.text()}`); }); p.on('response', r => { if (r.status() >= 400) errori.push(`${nome}: ${r.status()} ${r.url()}`); }); p.on('pageerror', e => errori.push(`${nome}: ${e.message}\n${(e.stack || '').slice(0, 300)}`)); };
  const tv = async ({ w = 1280, h = 720, extra = '', dpr = 1, ctx } = {}) => { const c = ctx || await br.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: dpr }); const p = await c.newPage(); ascolta(p, 'TV'); await p.goto(`${url}?srv=${encodeURIComponent(srv)}${extra}`); pagine.push(p); return p; };
  const codice = p => p.evaluate(() => JSON.parse(localStorage.getItem('vs104.codice')));
  const tel = async (cod, i, { w = 390, h = 844, dpr = 1, nome, entra = true, faccia = i } = {}) => { const c = await br.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: dpr, hasTouch: true, isMobile: true }); const p = await c.newPage(); p.pid = 'prova' + 'abcdefghij'[i]; ascolta(p, 'tel' + i); await p.goto(`${url}g.html?srv=${encodeURIComponent(srv)}&pid=${p.pid}#${cod}`);
    if (entra) { await p.fill('#nome', nome || ['Gino', 'Pina', 'Mimmo', 'Carmela', 'Totò', 'Assunta', 'Rocco', 'Filomena', 'Nicola', 'Immacolata'][i]); await p.click(`.facce button:nth-child(${faccia + 1})`); await p.click('.ingresso .tasto.forte'); } pagine.push(p); return p; };
  return { url, srv, br, tv, tel, codice, errori, ad, chiudi: async () => { if (br) await br.close(); ad.close(); wss.close(); ws.close(); ws.closeAllConnections && ws.closeAllConnections(); sito.close(); } };
}
/* azioni fatte dentro la pagina del telefono, con veri eventi pointer */
export const MANI = `window.__mani = { premi(el, ms, x, y) { if (!el) return false; const r = el.getBoundingClientRect(), o = { bubbles: true, cancelable: true, pointerId: 50 + Math.floor(Math.random() * 1e6), pointerType: 'touch', isPrimary: true, clientX: x || r.left + r.width / 2, clientY: y || r.top + r.height / 2, button: 0, buttons: 1 };
  el.dispatchEvent(new PointerEvent('pointerdown', o)); setTimeout(() => { const su = Object.assign({}, o, { buttons: 0 }); (el.isConnected ? el : document.body).dispatchEvent(new PointerEvent('pointerup', su)); if (el.isConnected) el.dispatchEvent(new MouseEvent('click', su)); }, ms || 30); return true; },
  comando(i, t, v) { const q = s => document.querySelector(s); if (t === 'm') return this.premi(q('[data-i="' + i + '"][data-pos="' + v + '"]')); if (t === 'c') return this.premi(q('[data-i="' + i + '"][data-det="' + v + '"]')); return this.premi(q('[data-i="' + i + '"][data-t="' + t + '"]'), t === 'h' ? 1250 : 30); } };`;
