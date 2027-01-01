/* Guasti di casa: server caduto, TV che perde solo un server, due schede, messaggio velenoso, TV senza rete.
   node test/guasti.mjs [server|tv|schede|veleno|rete]   senza argomento: tutti insieme */
import { spawn } from 'node:child_process'; import { lab, dormi } from './laboratorio.mjs';
const quale = process.argv[2];
if (!quale) { const e = await Promise.all(['server', 'tv', 'schede', 'veleno', 'rete'].map(x => new Promise(r => spawn(process.execPath, [new URL(import.meta.url).pathname, x], { stdio: 'inherit' }).on('exit', r)))); process.exit(e.some(Boolean) ? 1 : 0); }
const L = await lab(quale === 'server' || quale === 'tv' ? 2 : 1), tv = await L.tv(), cod = await L.codice(tv), tel = await Promise.all([0, 1, 2].map(i => L.tel(cod, i))); let male = 0;
const ok = (c, t, x) => { if (!c) male++; console.log((c ? 'ok   ' : 'MALE ') + quale + ': ' + t, x === undefined ? '' : JSON.stringify(x)); };
const srv = () => Promise.all(tel.map(t => t.evaluate(() => sessionStorage.getItem('vs.srv')))), su = async (q = tv) => (await L.stato(q)).P.filter(p => p[1] === '+').length;
const vola = async q => { await q.click('#via'); await q.evaluate(() => window.__volo.M.avanti()); await dormi(1000); };
const entro = async (f, ms) => { const t = Date.now(); while (Date.now() - t < ms) { if (await f()) return Math.round((Date.now() - t) / 1000) + ' s'; await dormi(300); } return 0; };
ok(await entro(async () => await su() === 3, 15000), 'tre a bordo');
if (quale === 'server' || quale === 'tv') {
  await vola(tv); L.br[0].tv.giu(); if (quale === 'server') L.br[0].tel.giu();
  const t = await entro(async () => (await srv()).every(x => x === '1'), 30000); ok(t, 'i telefoni passano al secondo server', t); await dormi(1500); ok(await su() === 3, 'tutti ancora a bordo', await L.stato(tv));
}
if (quale === 'schede') {
  const due = await L.tv(tv.context()); await dormi(1500); await vola(due); ok(await tv.locator('#qui').count() === 1, 'la scheda vecchia si fa da parte');
  await tel[0].evaluate(() => { window.__f = new Set(); setInterval(() => window.__f.add(window.__tel.all.ph), 30); }); await dormi(4000); const f = await tel[0].evaluate(() => [...window.__f]); ok(f.length === 1 && f[0] === 'volo', 'i telefoni ricevono un solo comando', f);
  const bis = await L.tel(cod, 0, { ctx: tel[0].context() }); await dormi(1500); ok(/altra scheda/.test(await tel[0].evaluate(() => document.querySelector('.foglio').innerText)) && await su(due) === 3, 'anche la vecchia scheda del telefono'); await bis.close();
}
if (quale === 'veleno') {
  const f = await L.B.br.newPage(); await f.goto(L.B.url + 'CREDITS.md'); await f.addScriptTag({ url: L.B.url + 'app/mqtt.min.js' }); await f.evaluate(u => { window.c = window.mqtt.connect(u); }, L.sTel); await dormi(600);
  for (const m of ['{"ts":{"toString":1,"valueOf":1}}', '{"ts":1e15,"n":{"toString":1},"e":"x"}', '{"ts":' + Date.now() + ',"n":"Gigi","e":"x","sp":5,"em":"a","v":{"a":1},"r":"x","vo":7,"sc":"q"}', '[1,2]', '{{{']) await f.evaluate(([t, m]) => window.c.publish(t, m, { retain: true, qos: 1 }), ['volo-svale-104-v1/' + cod + '/p/velena', m]);
  await dormi(14500); ok(await tv.evaluate(() => ['provaa', 'provab', 'provac'].every(k => window.__volo.S.P[k] && window.__volo.S.P[k].on)), 'tre a bordo dopo i messaggi rotti'); await tv.reload(); await dormi(8000); ok(await tv.evaluate(() => ['provaa', 'provab', 'provac'].every(k => window.__volo.S.P[k] && window.__volo.S.P[k].on)), 'anche a TV ricaricata');
}
if (quale === 'rete') {
  await vola(tv); L.br[0].tv.giu(); await dormi(1500); const t = () => tv.evaluate(() => [window.__volo.S.ft, window.__volo.S.quota, window.__volo.S.t]), a = await t(); await dormi(15000); const b = await t();
  ok(JSON.stringify(a) === JSON.stringify(b), 'senza rete il volo sta fermo', [a, b]); ok(/La TV non ha rete/.test(await tv.evaluate(() => document.querySelector('#tv').innerText)), 'la TV lo dice'); await L.br[0].tv.su(); const r = await entro(async () => (await t())[0] > b[0], 10000); ok(r, 'riparte da sola', r); ok(await su() === 3, 'tutti a bordo');
}
ok(!L.B.errori.filter(e => !/WebSocket/.test(e)).length, 'nessun errore nelle pagine', L.B.errori.slice(0, 4)); await L.B.chiudi(); process.exit(male ? 1 : 0);
