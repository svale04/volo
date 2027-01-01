/* Partite intere con pagine vere: node test/partita.mjs modo n vel [bravura 0-1] */
import { banco, MANI } from './banco.mjs';
const [modo = 'insieme', n = 4, vel = 5, brav = 1] = process.argv.slice(2).map((x, i) => (i ? +x : x));
const B = await banco(), tv = await B.tv({ extra: `&qualita=niente&vel=${vel}` }), cod = await B.codice(tv), tel = [];
for (let i = 0; i < n; i += 5) tel.push(...await Promise.all(Array.from({ length: Math.min(5, n - i) }, (_, j) => B.tel(cod, i + j))));
await Promise.all(tel.map(t => t.evaluate(MANI)));
await tv.waitForFunction(n => window.__volo.M.tutti().filter(p => p.on).length === n, n, { timeout: 15000 });
await tv.click(`[data-modo=${modo}]`); await tv.click('#via');
await tv.evaluate(() => { window.__err = {}; const el = document.querySelector('#tv'); });
const visto = {}, fasi = {}; let ok = 0, t0 = Date.now(), fine = null, maxMsg = 0;
B.ad.on('publish', p => { if (p.payload) maxMsg = Math.max(maxMsg, p.payload.length); });
while (Date.now() - t0 < 300000) {
  const s = await tv.evaluate(() => { const { S, M } = window.__volo; return { f: S.fase, tr: S.tratta, q: Math.round(S.quota), fin: S.fin, em: S.em && !S.em.fa ? [S.em.k, S.em.t, S.em.ph] : null, vk: S.voto && S.voto.k, ax: S.atr ? S.atr.x + S.atr.v * 0.5 : 0, k: S.k,
    ord: M.tutti().filter(p => p.o).map(p => { const q = M.tutti().find(z => z.c.some(c => c.x === p.o.x)); return q && { k: p.o.k, di: q.id, i: q.c.findIndex(c => c.x === p.o.x), v: p.o.v, x: p.o.x }; }).filter(Boolean), pl: M.tutti().map(p => [p.id, p.st, p.ro]) }; });
  fasi[s.f] = 1; if (s.f === 'fine') { fine = s.fin; break; }
  const di = id => tel.find(t => t.pid === id), lav = [];
  if (s.em && s.em[2] === 'on') tel.forEach(t => lav.push(t.evaluate(() => { const d = document.querySelector('.dito'); if (!d) return; if (['motore', 'passa'].includes(d.dataset.t)) window.__mani.premi(d, 20); else if (window.__em !== d) { window.__em = d; window.__mani.premi(d, 6000); } })));
  else if (s.f === 'volo') for (const o of s.ord) if (!visto[o.k]) { visto[o.k] = 1; if (Math.random() < brav) { ok++; lav.push(di(o.di).evaluate(([i, v, k]) => { const el = document.querySelector(`[data-i="${i}"]`); const r = [...document.querySelectorAll(`[data-i="${i}"]`)].map(x => x.dataset.t).find(Boolean); setTimeout(() => window.__mani.comando(i, r, v), 120); return !!el; }, [o.i, o.v, o.k])); } }
  if (s.f === 'voto') s.pl.forEach(([id, st], j) => { if (st === 'a' && visto['v' + s.vk + id] === undefined) { visto['v' + s.vk + id] = 1; lav.push(di(id).evaluate(j => { const b = [...document.querySelectorAll('[data-voto]')]; if (b.length) b[j % b.length].click(); }, j < 3 ? 0 : j)); } });
  if (s.f === 'volo' && modo === 'sabotatore') { const sab = s.pl.find(p => p[2] === 'sab' && p[1] === 'a'); if (sab && Math.random() < 0.06) lav.push(di(sab[0]).evaluate(() => { const b = document.querySelectorAll('[data-spia]'); window.__mani.premi(b[Math.floor(Math.random() * 3)]); })); }
  if (modo === 'butta' && s.f === 'volo' && s.tr >= 2 && !visto.salto) { visto.salto = 1; lav.push(tel[0].evaluate(() => window.__mani.premi(document.querySelector('.lancio'), 1300))); }
  if (s.f === 'atterraggio') tel.forEach(t => lav.push(t.evaluate(u => { const l = document.querySelector('.leva'); if (l) { l.value = u; l.dispatchEvent(new Event('input')); } }, Math.max(-100, Math.min(100, -s.ax * 130)))));
  await Promise.all(lav.map(p => p.catch(e => B.errori.push('prova: ' + e.message.slice(0, 200))))); await new Promise(r => setTimeout(r, 90));
}
await new Promise(r => setTimeout(r, 5600));
const ev = await tv.evaluate(() => { const S = window.__volo.S; return { scad: S.P && Object.values(S.P).reduce((a, p) => a + p.stat.scad, 0), ok: Object.values(S.P).reduce((a, p) => a + p.stat.fatti, 0), err: Object.values(S.P).reduce((a, p) => a + p.stat.err, 0), st: Object.values(S.P).map(p => p.st).join(''), foglio: !!document.querySelector('.foglio .premio') }; });
console.log(modo, n, 'vel', vel, fine ? fine.esito : 'NON FINITA', Math.round((Date.now() - t0) / 1000) + 's', JSON.stringify(ev), 'fasi', Object.keys(fasi).join(','), 'msg max', maxMsg, 'errori', B.errori.length, B.errori.slice(0, 4));
await B.chiudi(); process.exit(fine && !B.errori.length ? 0 : 1);
