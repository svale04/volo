/* TV lentissima: niente scheda grafica e processore 6 volte più lento. Il gioco deve scendere da solo fino a muoversi bene.
   node test/lenta.mjs [cartella] [freno] */
import { banco } from './banco.mjs'; import { mkdirSync } from 'node:fs';
const dir = process.argv[2] || '.prove/lenta', freno = +process.argv[3] || 6; mkdirSync(dir, { recursive: true });
const B = await banco({ gl: true }), t0 = Date.now(), tv = await B.tv({ w: 1280, h: 720, extra: '&qualita=auto' });
await (await tv.context().newCDPSession(tv)).send('Emulation.setCPUThrottlingRate', { rate: freno });
const leggi = () => tv.evaluate(() => new Promise(r => { const d = []; let p = 0; const fine = performance.now() + 2500; (function q(t) { if (p) d.push(t - p); p = t; if (performance.now() < fine) requestAnimationFrame(q); else { d.sort((a, z) => a - z); r({ fps: +(1000 * d.length / d.reduce((a, z) => a + z, 0)).toFixed(1), peggiore: Math.round(d[d.length - 1]), liv: (s => s ? s.livello + ' ' + (s.ora || s.scala || '') : document.querySelector('#cielo video') ? 'carica' : window.__volo.opz.lenta ? 'senza 3D' : 'carica')(window.__scena && window.__scena.statistiche()) }); } })(0); }));
let quando = 0; for (let i = 0; i < 24; i++) { const x = await leggi(); console.log(((Date.now() - t0) / 1000).toFixed(0) + ' s', JSON.stringify(x)); if (/^filmato/.test(x.liv) && ++quando > 2) break; if (Date.now() - t0 > 75000) break; }
await tv.screenshot({ path: dir + '/lenta.png' }); await tv.reload(); await tv.waitForTimeout(3000); console.log('dopo ricarica', JSON.stringify(await leggi()));
console.log('errori', B.errori.length, B.errori.slice(0, 3)); await B.chiudi(); process.exit(quando ? 0 : 1);
