/* I ruoli letti sui telefoni devono essere quelli veri, anche dalla seconda partita. node test/ruolo.mjs [partite] */
import { banco } from './banco.mjs';
const B = await banco({ gl: false }), tv = await B.tv({ w: 960, h: 540, extra: '&qualita=niente' }), cod = await B.codice(tv), N = +process.argv[2] || 6; let male = 0;
const tel = await Promise.all([0, 1, 2, 3].map(i => B.tel(cod, i, { dpr: 1 })));
await tv.waitForFunction(() => window.__volo.M.tutti().filter(p => p.on).length === 4);
await tv.evaluate(() => document.querySelector('[data-modo=sabotatore]').click());
for (let g = 0; g < N; g++) {
  await tv.evaluate(() => { const V = window.__volo; V.M.lobby(); V.M.inizia('sabotatore'); }); for (const t of tel) await t.waitForSelector('.segreto', { state: 'attached', timeout: 8000 }).catch(async () => console.log('manca il foglio:', await t.evaluate(() => document.querySelector('.foglio').textContent))); await tv.waitForTimeout(400);
  const vero = await tv.evaluate(() => window.__volo.M.tutti().filter(p => p.ro === 'sab').map(p => p.n)), letto = [];
  for (const t of tel) if (await t.evaluate(() => /Sei il sabotatore/.test((document.querySelector('.segreto') || {}).textContent))) letto.push(await t.evaluate(() => document.querySelector('.chi b').textContent));
  const alt = await Promise.all(tel.map(async t => { await t.setViewportSize({ width: 360, height: 640 }); await t.waitForTimeout(250); return t.evaluate(() => Math.round(document.querySelector('.ruolo').getBoundingClientRect().top)); })), pari = new Set(alt).size === 1; if (!pari) { male++; console.log('MALE tasto ad altezze diverse', alt); }
  const ok = letto.length === 1 && letto[0] === vero[0]; if (!ok) male++; console.log(ok ? 'ok  ' : 'MALE', 'vero', vero, 'letto', letto);
}
console.log('errori', B.errori.length, B.errori.slice(0, 3)); await B.chiudi(); process.exit(male || B.errori.length ? 1 : 0);
