/* Poche schermate vere della TV: node test/vere.mjs cartella LxA qualita tratta */
import { banco } from './banco.mjs'; import { mkdirSync } from 'node:fs';
const [dir, mt, qual, tr] = process.argv.slice(2), [w, h] = mt.split('x').map(Number); mkdirSync(dir, { recursive: true });
const B = await banco({ gl: true }), tv = await B.tv({ w, h, extra: `&qualita=${qual}` }), cod = await B.codice(tv);
await Promise.all([0, 1, 2, 3].map(i => B.tel(cod, i, { w: 390, h: 844, dpr: 1 })));
await tv.evaluate(() => document.querySelector('#via').click()); await tv.waitForTimeout(500);
await tv.evaluate(t => { const V = window.__volo; if (t) { V.S.tratta = t - 1; V.S.fase = 'scalo'; } V.M.avanti(); }, +tr);
await tv.waitForTimeout(16000);
await tv.screenshot({ path: `${dir}/tv-${qual}-${tr}.png`, timeout: 60000 });
console.log(tr, 'errori', [...new Set(B.errori)].slice(0, 5)); await B.chiudi(); process.exit(0);
