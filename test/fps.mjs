/* Fotogrammi al secondo ai tre livelli e coi filmati, processore 6 volte più lento. node test/fps.mjs [freno] */
import { banco } from './banco.mjs';
const freno = +process.argv[2] || 6;
for (const q of ['film', 'basso', 'medio', 'alto']) {
  const B = await banco({ gl: true }), tv = await B.tv({ w: 1280, h: 720, extra: '&qualita=' + q });
  try {
    await tv.waitForFunction(() => window.__scena, null, { timeout: 25000 }); await tv.waitForTimeout(3000);
    await (await tv.context().newCDPSession(tv)).send('Emulation.setCPUThrottlingRate', { rate: freno });
    console.log(q, JSON.stringify(await tv.evaluate(() => new Promise(r => { const t0 = performance.now(); let n = 0, p = t0, max = 0; (function f(t) { n++; max = Math.max(max, t - p); p = t; if (t - t0 > 6000) r({ fps: +(n * 1000 / (t - t0)).toFixed(1), peggiore: Math.round(max), ...window.__scena.statistiche() }); else requestAnimationFrame(f); })(t0); }))).slice(0, 260));
  } catch (e) { console.log(q, 'non misurato', e.message.slice(0, 90)); }
  await B.chiudi();
}
process.exit(0);
