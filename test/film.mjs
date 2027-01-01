/* Flusso delle riprese, processore 6 volte più lento: mai fermo, mai nero, ripresa giusta al momento giusto.
   node test/film.mjs cartella [cartella di riprese finte] */
import { banco } from './banco.mjs'; import { mkdirSync } from 'node:fs';
const dir = process.argv[2] || '.prove/film2', finti = process.argv[3]; mkdirSync(dir, { recursive: true });
const B = await banco({ gl: false }), c = await B.br.newContext({ viewport: { width: 1280, height: 720 } }), chiesti = []; let male = 0;
await c.route('**/assets/film/*', r => { const n = r.request().url().split('/').pop(); chiesti.push(n.replace('.mp4', '')); return finti ? r.fulfill({ path: `${finti}/${n}`, contentType: 'video/mp4' }) : r.continue(); });
const tv = await B.tv({ ctx: c, extra: '&qualita=film' }), cod = await B.codice(tv); await Promise.all([0, 1, 2].map(i => B.tel(cod, i, { dpr: 1 })));
await (await c.newCDPSession(tv)).send('Emulation.setCPUThrottlingRate', { rate: 6 });
const E = (f, a) => tv.evaluate(f, a), att = ms => tv.waitForTimeout(ms);
await tv.waitForSelector('.film video', { state: 'attached', timeout: 15000 });
await E(() => { const v = document.querySelector('.film video'), R = window.__reg = { fermo: 0, max: 0, dove: '', salti: [], viste: [] }; let p = v.currentTime, t0 = performance.now(), debito = 0; setInterval(() => { const t = performance.now(), ora = window.__scena && window.__scena.statistiche().ora; debito = Math.max(0, debito + (t - t0) - (v.currentTime - p) * 1000); if (debito > R.max) { R.max = Math.round(debito); R.dove = ora; } if (v.currentTime > p) debito = Math.min(debito, 40); t0 = t; if (ora && R.viste[R.viste.length - 1] !== ora) R.viste.push(ora); p = v.currentTime; }, 30); });
const passo = async (nome, atteso) => { const x = await E(() => { const v = document.querySelector('.film video'), q = v.getVideoPlaybackQuality(), s = window.__scena.statistiche(), m = window.__reg.max; window.__reg.max = 0; const r = { clip: s.ora, scorta: s.scorta, fermoMax: m, persi: q.droppedVideoFrames - (window.__p || 0), su: q.totalVideoFrames - (window.__q || 0) }; window.__p = q.droppedVideoFrames; window.__q = q.totalVideoFrames; return r; }), ok = atteso.test(x.clip) && x.fermoMax < 400; if (!ok) male++; console.log(ok ? 'ok  ' : 'MALE', nome.padEnd(12), JSON.stringify(x)); await tv.screenshot({ path: `${dir}/${nome}.png` }); await att(250); await E(() => { window.__reg.max = 0; }); };
const vai = t => E(t => { const V = window.__volo; V.S.tratta = t - 1; V.S.fase = 'scalo'; V.M.avanti(); V.S.ft = 99999; }, t);
await att(finti ? 12500 : 17500); await passo('lobby', /^lobby$/);
await E(() => document.querySelector('#via').click()); await att(300); await E(() => window.__volo.M.avanti()); await att(2200); await passo('decollo', /^decollo$/);
await att(6500); await passo('fase0', /^0-/);
await vai(1); await att(2300); await passo("fase1", /^1-panorama/); await att(6500); await passo('fase1bis', /^1-fianco/);
await vai(3); await att(2600); await passo("fase3", /^3-davanti/);
await E(() => window.__scena.evento("pezzo")); await att(1700); await passo('pezzo', /^3-ala/);
await E(() => { const V = window.__volo; V.S.em = { k: ++V.S.k, t: 'ostacolo', ph: 'on', l: 3000, d: 1, fa: 0 }; }); await att(1500); await passo('ostacolo', /^3-/);
await E(() => { window.__volo.S.em = null; }); await vai(4); await att(5000); await passo("fase4", /^4-/);
await E(() => { const V = window.__volo; V.S.em = null; V.S.tratta = 4; V.S.emT = []; V.S.quota = 80; V.S.ft = 84950; }); await att(3600); await passo("atterraggio", /^atterraggio/);
await E(() => { const V = window.__volo; V.S.atr.x = 1.2; V.S.ft = 16950; }); await att(1800); await passo('fuori', /^fuoripista/);
console.log('viste:', (await E(() => window.__reg.viste)).join(' > ')); console.log('scaricate:', chiesti.join(' ')); console.log('errori', B.errori.length, B.errori.slice(0, 4)); await B.chiudi(); process.exit(male || B.errori.length ? 1 : 0);
