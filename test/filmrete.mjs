/* I filmati con la rete che va e viene: l'immagine non deve mai fermarsi a lungo. node test/filmrete.mjs [cartella finte] */
import { banco } from './banco.mjs'; import { readFile } from 'node:fs/promises';
const [finte = 'assets/film'] = process.argv.slice(2), B = await banco(), c = await B.br.newContext({ viewport: { width: 960, height: 540 } });
let giu = false, lento = 0; const chieste = [];
await c.route('**/assets/film/*.mp4', async r => { const n = r.request().url().split('/').pop(); chieste.push(n + (giu ? '✗' : '')); if (giu) return r.abort(); if (lento) await new Promise(k => setTimeout(k, lento)); r.fulfill({ contentType: 'video/mp4', body: await readFile(`${finte}/${n}`) }).catch(() => {}); });
const tv = await B.tv({ w: 960, h: 540, extra: '&qualita=film', ctx: c }), cod = await B.codice(tv); await Promise.all([0, 1, 2].map(i => B.tel(cod, i)));
await tv.waitForFunction(() => document.querySelector('#cielo video') && document.querySelector('#cielo video').currentTime > 1, null, { timeout: 30000 });
const stato = () => tv.evaluate(() => { const v = document.querySelector('#cielo video'); return { t: v ? +v.currentTime.toFixed(2) : -1, ...(window.__scena ? window.__scena.statistiche() : {}) }; });
let male = 0; const prova = async (nome, sec) => { let fermo = 0, max = 0, p = await stato(), viste = new Set(); for (let i = 0; i < sec * 4; i++) { await tv.waitForTimeout(250); const s = await stato(); viste.add(s.ora || s.livello); if (s.t === p.t) { fermo += 250; max = Math.max(max, fermo); } else fermo = 0; p = s; } const ok = max <= 1000 && p.livello === 'filmato'; if (!ok) male++; console.log(ok ? 'ok  ' : 'MALE', nome, 'fermo max', max, 'ms', [...viste].join(' > '), 'scorta', p.scorta); };
const E = (f, a) => tv.evaluate(f, a);
await E(() => document.querySelector('#via').click()); await E(() => window.__volo.M.avanti()); await prova('normale', 4);
giu = true; await E(() => { const S = window.__volo.S; S.tratta = 2; S.fase = 'scalo'; window.__volo.M.avanti(); }); await prova('rete giù, cambio fase', 14); giu = false; await prova('rete tornata', 6);
await E(() => window.__volo.M.ferma(true)); await tv.waitForTimeout(600); const a = await stato(); await tv.waitForTimeout(1200); const b = await stato(); if (a.t !== b.t) male++; console.log(a.t === b.t ? 'ok  ' : 'MALE', 'pausa ferma il filmato'); await E(() => window.__volo.M.ferma(false)); await prova('ripresa', 3);
lento = 5000; await E(() => { const S = window.__volo.S; S.tratta = 4; S.fase = 'volo'; S.ft = 84900; S.emT = []; S.em = null; S.quota = 60; }); await prova('atterraggio con rete lenta', 12);
console.log('errori pagina', B.errori.filter(e => !/ERR_FAILED/.test(e)).slice(0, 4), male ? 'MALE ' + male : 'tutto bene'); await B.chiudi(); process.exit(male ? 1 : 0);
