/* Pausa, serie, quota bassa, tasto mancato: node test/pausa.mjs [cartella] */
import { banco } from './banco.mjs'; import { mkdirSync } from 'node:fs';
const dir = process.argv[2] || '.prove/pausa'; mkdirSync(dir, { recursive: true }); let male = 0;
const ok = (c, t, x) => { if (!c) male++; console.log((c ? 'ok   ' : 'MALE ') + t, x === undefined ? '' : JSON.stringify(x)); };
const B = await banco({ gl: false }), tv = await B.tv({ w: 1280, h: 720, extra: '&qualita=niente&vel=1' }), cod = await B.codice(tv);
const tel = await Promise.all([0, 1, 2].map(i => B.tel(cod, i, { w: 390, h: 844, dpr: 1 }))), att = ms => tv.waitForTimeout(ms), E = (f, a) => tv.evaluate(f, a);
const foto = (n, p = tv) => p.screenshot({ path: `${dir}/${n}.png` });
await att(500); await E(() => document.querySelector('#via').click()); await att(300); await E(() => window.__volo.M.avanti()); await att(4500);
const ord = () => E(() => { const S = window.__volo.S; return { ft: S.ft, l: Object.values(S.P).map(p => p.o && Math.round(p.o.l)), q: S.quota }; });
await tv.keyboard.press('Escape'); await att(700); const a = await ord(); await foto('tv-pausa'); ok(await E(() => document.activeElement.dataset.x === 'ok'), 'il telecomando è già su Riprendi'); await foto('tel-pausa', tel[0]); await att(3000); const b = await ord();
ok(JSON.stringify(a) === JSON.stringify(b), 'in pausa il tempo è fermo', [a.ft, b.ft]);
ok(await tel[0].evaluate(() => /Pausa/.test(document.querySelector('.foglio').textContent) && !document.querySelector('.foglio').hidden), 'il telefono dice Pausa');
await tv.keyboard.press('Escape'); await att(900); const c = await ord(); ok(c.ft > b.ft, 'riparte', c.ft);
ok(await tel[0].evaluate(() => document.querySelector('.foglio').hidden), 'il foglio sparisce', await tel[0].evaluate(() => document.querySelector('.foglio').innerText));
await tv.keyboard.press('Escape'); await att(400); await tv.reload(); await att(2500); const d = await ord(); await att(1200); const e = await ord(); ok(e.ft > d.ft, 'TV ricaricata in pausa: non resta bloccata', [d.ft, e.ft]);
await E(() => { const S = window.__volo.S; Object.values(S.P).forEach((p, i) => { if (p.o) p.o.l = i ? 15000 : 100; }); }); await att(1400); await foto('tv-mancato');
await E(() => { const S = window.__volo.S; S.quota = 21; }); await att(500); await foto('tv-bassa');
console.log('errori', B.errori.length, [...new Set(B.errori)].slice(0, 4)); await B.chiudi(); process.exit(male || B.errori.length ? 1 : 0);
