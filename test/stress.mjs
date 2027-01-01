/* Telefono che si blocca e torna, TV ricaricata, server caduto, ritardi */
import { banco, MANI } from './banco.mjs';
const B = await banco(), ris = []; const di = (n, ok, x) => { ris.push(ok); console.log(ok ? 'OK ' : 'NO ', n, x === undefined ? '' : JSON.stringify(x)); };
let tv = await B.tv({ extra: '&qualita=niente' }); const cod = await B.codice(tv);
const tel = await Promise.all([0, 1, 2, 3].map(i => B.tel(cod, i))); await Promise.all(tel.map(t => t.evaluate(MANI)));
await tv.waitForTimeout(600); await tv.click('#via'); await tv.evaluate(() => window.__volo.M.avanti()); await tv.waitForTimeout(3500);
const stato = () => tv.evaluate(() => { const { S, M } = window.__volo; return { f: S.fase, ft: S.ft, q: S.quota, P: M.tutti().slice().sort((a, b) => (a.id < b.id ? -1 : 1)).map(p => ({ id: p.id, on: p.on, c: p.c, o: p.o && { k: p.o.k, x: p.o.x, v: p.o.v }, s: p.stat })) }; });
/* ritardo tocco -> TV -> telefono: dal dito al "Fatto!" e all'arrivo sulla TV */
await tv.evaluate(() => { const r = window.__volo.M.riceve; window.__arr = []; });
const lat = [];
await Promise.all(tel.map(t => t.evaluate(() => { window.__rit = []; new MutationObserver(() => { if (window.__t0 && document.querySelector('.display').classList.contains('ok')) { window.__rit.push(performance.now() - window.__t0); window.__t0 = 0; } }).observe(document.querySelector('.display'), { attributes: true }); })));
const t0 = Date.now(), fatti = {}; 
while (Date.now() - t0 < 20000) {
  const o = await tv.evaluate(() => { const { M, S } = window.__volo; if (S.em) { S.em = null; } return M.tutti().filter(p => p.o).map(p => { const q = M.tutti().find(z => z.c.some(c => c.x === p.o.x)); return { k: p.o.k, chi: p.id, di: q.id, i: q.c.findIndex(c => c.x === p.o.x), v: p.o.v }; }); });
  for (const x of o) if (!fatti[x.k]) { fatti[x.k] = 1; const a = tel.find(t => t.pid === x.chi), b = tel.find(t => t.pid === x.di); const tipo = await b.evaluate(i => [...document.querySelectorAll(`[data-i="${i}"]`)].map(e => e.dataset.t).find(Boolean), x.i); if (tipo === 'h') { await b.evaluate(([i, v]) => window.__mani.comando(i, 'h', v), [x.i, x.v]); continue; }
    await Promise.all([a.evaluate(() => { window.__t0 = performance.now(); }), b.evaluate(([i, t, v]) => window.__mani.comando(i, t, v), [x.i, tipo, x.v])]); }
  await tv.waitForTimeout(150);
}
for (const t of tel) lat.push(...await t.evaluate(() => window.__rit)); lat.sort((a, b) => a - b);
di('ritardo dito-TV-telefono ms (server locale, 30 ms di pressione inclusi)', lat.length > 5, { n: lat.length, medio: Math.round(lat.reduce((a, b) => a + b, 0) / lat.length), max: Math.round(lat[lat.length - 1]) });
{ const z = await stato(); di('nessun tocco contato due volte', z.P.reduce((a, p) => a + p.s.err, 0) === 0, { giusti: z.P.reduce((a, p) => a + p.s.fatti, 0), sbagliati: z.P.reduce((a, p) => a + p.s.err, 0) }); }
/* 1 telefono bloccato */
let p = await stato(); const c0 = JSON.stringify(p.P[1].c.map(c => c.x));
await tel[1].evaluate(() => { Object.defineProperty(document, 'hidden', { value: true, configurable: true }); document.dispatchEvent(new Event('visibilitychange')); }); await tv.waitForTimeout(400);
p = await stato(); di('bloccato: segnato assente', !p.P[1].on); di('nessun ordine verso di lui', !p.P.some(z => z.o && p.P[1].c.some(c => c.x === z.o.x)) && !p.P[1].o);
await tel[1].evaluate(() => { Object.defineProperty(document, 'hidden', { value: false, configurable: true }); document.dispatchEvent(new Event('visibilitychange')); }); await tv.waitForTimeout(2500);
p = await stato(); di('sbloccato: torna con gli stessi comandi', p.P[1].on && JSON.stringify(p.P[1].c.map(c => c.x)) === c0 && !!p.P[1].o);
/* pagina ricaricata */
await tel[2].reload(); await tv.waitForTimeout(2500); const v = await tel[2].evaluate(() => ({ r: window.__tel.r, v: window.__tel.v, ord: document.querySelector('.display p').textContent, n: document.querySelectorAll('[data-t]').length })); p = await stato();
di('ricaricato: rientra senza rifare il nome', p.P[2].on && v.n === p.P[2].c.length && JSON.stringify(v.v) === JSON.stringify(p.P[2].c.map(c => c.v)), v);
/* telefono chiuso e riaperto */
const u = tel[3].url(), ctx = tel[3].context(); await tel[3].close(); await tv.waitForTimeout(700); p = await stato(); di('chiuso: segnato assente', !p.P[3].on);
const t3 = await ctx.newPage(); t3.pid = tel[3].pid; await t3.goto(u); di('riaperto: si ricorda il nome', await t3.inputValue('#nome') === 'Carmela'); await t3.click('.ingresso .tasto.forte'); await tv.waitForTimeout(1800); p = await stato(); di('riaperto: stesso posto', p.P[3].on && p.P.length === 4);
/* TV ricaricata */
await tv.waitForTimeout(1100); const a = await stato(); await tv.reload(); await tv.waitForTimeout(2200); const b = await stato();
di('TV ricaricata: stessi giocatori e comandi', b.f === 'volo' && b.P.length === 4 && b.P.every(z => z.on) && JSON.stringify(a.P.map(z => z.c.map(c => c.x))) === JSON.stringify(b.P.map(z => z.c.map(c => c.x))), { primaQ: Math.round(a.q), dopoQ: Math.round(b.q), primaT: Math.round(a.ft / 1000), dopoT: Math.round(b.ft / 1000) });
/* rete caduta 4 s */
await Promise.all([tv, tel[0], tel[1]].map(x => x.context().setOffline(true))); for (const c of Object.values(B.ad.clients)) c.close(); await new Promise(r => setTimeout(r, 4000)); await Promise.all([tv, tel[0], tel[1]].map(x => x.context().setOffline(false))); await new Promise(r => setTimeout(r, 6000));
p = await stato(); di('rete caduta 4 s: tutti tornano', p.P.every(z => z.on), p.P.map(z => z.on));
di('errori in console', !B.errori.filter(e => !/ERR_INTERNET|WebSocket/.test(e)).length, B.errori.slice(0, 3));
await B.chiudi(); process.exit(ris.every(Boolean) ? 0 : 1);
