/* Riproduttore dei filmati, processore 6 volte più lento. node test/film.mjs cartella [cartella filmati di prova] */
import { banco } from './banco.mjs'; import { mkdirSync, existsSync } from 'node:fs';
const dir = process.argv[2] || '.prove/film2', finti = process.argv[3]; mkdirSync(dir, { recursive: true });
const B = await banco({ gl: false }), c = await B.br.newContext({ viewport: { width: 1280, height: 720 } }), chiesti = []; let male = 0;
await c.route('**/assets/film/*', r => { const n = r.request().url().split('/').pop(); chiesti.push(n); if (!finti) return r.continue(); const f = `${finti}/${n}`; return r.fulfill({ path: existsSync(f) ? f : `${finti}/decollo.mp4`, contentType: 'video/mp4' }); });
const tv = await B.tv({ ctx: c, extra: '&qualita=film' }), cod = await B.codice(tv); await Promise.all([0, 1, 2].map(i => B.tel(cod, i, { dpr: 1 })));
await (await c.newCDPSession(tv)).send('Emulation.setCPUThrottlingRate', { rate: 6 });
const E = (f, a) => tv.evaluate(f, a), att = ms => tv.waitForTimeout(ms);
const leggi = () => E(() => new Promise(r => { const d = [], v = document.querySelector('.film video.su'), q0 = v && v.getVideoPlaybackQuality(), t0 = performance.now(); let p = 0; (function q(t) { if (p) d.push(t - p); p = t; if (performance.now() - t0 < 1500) return requestAnimationFrame(q); const q1 = v && v.getVideoPlaybackQuality(), s = (performance.now() - t0) / 1000; r({ clip: window.__scena && window.__scena.statistiche().ora, schermo: Math.round(d.length / s), video: v ? Math.round((q1.totalVideoFrames - q0.totalVideoFrames) / s) : 0, persi: v ? q1.droppedVideoFrames - q0.droppedVideoFrames : -1, peggiore: Math.round(Math.max(...d)) }); })(0); }));
const passo = async (nome, atteso) => { const x = await leggi(), ok = x.clip === atteso; if (!ok) male++; console.log(ok ? 'ok  ' : 'MALE', nome, JSON.stringify(x)); await tv.screenshot({ path: `${dir}/${nome}.png` }); };
await att(1500); await passo('lobby', 'lobby');
await E(() => { document.querySelector('#via').click(); }); await att(500); await E(() => window.__volo.M.avanti()); await att(1800); await passo('decollo', 'decollo');
await att(5500); await passo('fase0', '0');
for (const t of [1, 3]) { await E(t => { const V = window.__volo; V.S.tratta = t - 1; V.S.fase = 'scalo'; V.M.avanti(); V.S.ft = 99999; }, t); await att(2200); await passo('fase' + t, String(t)); }
await E(() => { const V = window.__volo; V.S.em = { k: ++V.S.k, t: 'ostacolo', ph: 'on', l: 3000, d: 1, fa: 0 }; }); await att(700); await passo('ostacolo', '3');
await E(() => { const V = window.__volo; V.S.em = null; V.S.tratta = 4; V.S.emT = []; V.S.quota = 80; V.S.ft = 84950; }); await att(3200); await passo('atterraggio', 'atterraggio');
await E(() => { const V = window.__volo; V.S.atr.x = 1.2; V.S.ft = 16950; }); await att(2500); await passo('fuori', 'fuoripista');
console.log('scaricati in ordine:', chiesti.join(' ')); console.log('errori', B.errori.length, B.errori.slice(0, 4)); await B.chiudi(); process.exit(male || B.errori.length ? 1 : 0);
