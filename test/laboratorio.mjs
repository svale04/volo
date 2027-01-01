/* Banco con più server MQTT locali, che si possono spegnere separatamente per la TV e per i telefoni */
import { banco, MANI } from '/home/user/volo/test/banco.mjs';
import http from 'node:http'; import { createRequire } from 'node:module';
const req = createRequire(import.meta.url), { WebSocketServer, createWebSocketStream } = req('ws'), Aedes = req('aedes');
export { MANI };
export const dormi = ms => new Promise(r => setTimeout(r, ms));
async function porta(ad) {
  let port = 0; const P = { muta: false, conn: new Set() };
  P.su = async () => { const h = http.createServer(), w = new WebSocketServer({ server: h, handleProtocols: p => [...p][0] }); P.h = h;
    w.on('connection', (s, q) => { const buco = { muta: false }; P.conn.add(s); s.on('close', () => P.conn.delete(s)); s.__b = buco; const d = createWebSocketStream(s); d.on('error', () => {});
      const em = s.emit.bind(s); s.emit = (n, ...a) => (n === 'message' && (P.muta || buco.muta)) ? false : em(n, ...a); const se = s.send.bind(s); s.send = (x, o, cb) => { if (P.muta || buco.muta) { const f = typeof o === 'function' ? o : cb; f && f(); return; } return se(x, o, cb); };
      ad.handle(d, q); });
    await new Promise(r => h.listen(port, '127.0.0.1', r)); port = h.address().port; };
  P.giu = () => { P.h.close(); P.conn.forEach(s => s.terminate()); P.h.closeAllConnections(); };
  await P.su(); P.url = `ws://127.0.0.1:${port}`; return P;
}
export async function lab(n = 2) {
  const B = await banco(), br = [];
  for (let i = 0; i < n; i++) { const ad = (Aedes.Server || Aedes)({ concurrency: 200 }); br.push({ ad, tv: await porta(ad), tel: await porta(ad) }); }
  const sTv = br.map(b => b.tv.url).join(','), sTel = br.map(b => b.tel.url).join(',');
  const ascolta = (p, n) => { p.on('pageerror', e => B.errori.push(n + ': ' + e.message)); };
  const tv = async (ctx, pre) => { const c = ctx || await B.br.newContext({ viewport: { width: 1280, height: 720 } }); if (pre) await c.addInitScript(pre); const p = await c.newPage(); ascolta(p, 'TV'); await p.goto(`${B.url}?srv=${encodeURIComponent(sTv)}&qualita=niente`); return p; };
  const tel = async (cod, i, { ctx, pre, nome } = {}) => { const c = ctx || await B.br.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true }); if (pre) await c.addInitScript(pre); const p = await c.newPage(); p.pid = 'prova' + 'abcdefghijklm'[i]; ascolta(p, 'tel' + i); await p.goto(`${B.url}g.html?srv=${encodeURIComponent(sTel)}&pid=${p.pid}#${cod}`); await p.fill('#nome', nome || 'Tel' + i); await p.click('.ingresso .tasto.forte'); return p; };
  const stato = t => t.evaluate(() => { const { S, M } = window.__volo; return { f: S.fase, q: Math.round(S.quota), P: M.tutti().map(p => p.id.slice(-1) + (p.on ? '+' : '-') + p.st + (p.stat ? 'e' + p.stat.err : '')) }; });
  const vede = t => t.evaluate(() => { const f = document.querySelector('.foglio'); return (f && !f.hidden ? 'FOGLIO ' + f.innerText.replace(/\s+/g, ' ').slice(0, 130) : 'PANNELLO ' + document.querySelector('.display').innerText.replace(/\s+/g, ' ')) + ' | testa: ' + document.querySelector('.dove').textContent + ' | srv ' + sessionStorage.getItem('vs.srv'); });
  return { B, br, sTv, sTel, tv, tel, stato, vede, codice: B.codice, fine: async () => { console.log('errori pagina:', [...new Set(B.errori)].slice(0, 8)); await B.chiudi(); process.exit(0); } };
}
