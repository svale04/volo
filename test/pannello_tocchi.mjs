/* Prove del pannello coi tocchi veri (CDP): node test/pannello_tocchi.mjs */
import { avvia } from './pannello.mjs';
import { COMANDI } from '../src/comandi.js';
const a = await avvia(); let male = 0;
const ok = (c, t, x) => { if (!c) male++; console.log((c ? 'ok   ' : 'MALE ') + t + (x !== undefined ? '  ' + JSON.stringify(x) : '')); };
const pg = await a.apri(390, 844, 't=blmcchb&seme=5'); const cdp = await pg.context().newCDPSession(pg);
const dito = (type, ...p) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: p.map(([x, y, id]) => ({ x, y, id: id || 0 })) });
const mezzo = async (s) => { const b = await pg.locator(s).first().boundingBox(); return [b.x + b.width / 2, b.y + b.height / 2]; };
const att = (ms) => pg.waitForTimeout(ms);
const prendi = () => pg.evaluate(() => { const r = reg.splice(0); return { v: r.filter((x) => x[0] === 'v').map((x) => [x[1], x[2]]), t: r.filter((x) => x[0] === 't').map((x) => x[1]), di: r.filter((x) => x[0] === 't').map((x) => x[3]) }; });
const tocca = async (s, ms = 50) => { const p = await mezzo(s); await dito('touchStart', p); await att(ms); await dito('touchEnd'); await att(250); };
const pari = (x, y) => JSON.stringify(x) === JSON.stringify(y);
await pg.evaluate(() => p.valori([7, 0, 0, 2, 0, 0, 0])); await att(200); await prendi();
let r;
await tocca('[data-i="0"]'); r = await prendi(); ok(pari(r.v, [[0, 8]]) && pari(r.t, ['giu', 'su']), 'bottone: contatore da v', r);
await tocca('[data-i="1"]'); await tocca('[data-i="1"]'); r = await prendi(); ok(pari(r.v, [[1, 1], [1, 0]]), 'levetta: due tocchi', r);
await tocca('[data-i="2"][data-pos="2"]'); r = await prendi(); ok(pari(r.v, [[2, 2]]), 'manopola: nome', r);
await tocca('[data-i="2"][data-t="m"]'); r = await prendi(); ok(pari(r.v, [[2, 0]]), 'manopola: tocco = successiva', r);
{ const p = await mezzo('[data-i="2"][data-t="m"]'); await dito('touchStart', p); await dito('touchEnd'); await att(40); await dito('touchStart', p); await dito('touchEnd'); await att(300); r = await prendi(); ok(pari(r.v, [[2, 2]]), 'manopola: doppio tocco rapido manda solo la fine', r); }
{ const [x, y] = await mezzo('[data-i="2"][data-t="m"]'); await pg.evaluate(() => p.valori([null, null, 0])); await dito('touchStart', [x + 40, y - 40]); for (let k = 1; k <= 10; k++) { const t = -Math.PI / 4 + k * Math.PI / 20; await dito('touchMove', [x + 56 * Math.cos(t), y + 56 * Math.sin(t)]); } await dito('touchEnd'); await att(200); r = await prendi(); ok(pari(r.v, [[2, 2]]), 'manopola: trascinata', r); }
await tocca('[data-i="3"][data-det="4"]'); r = await prendi(); ok(pari(r.v, [[3, 4]]), 'cursore: numero', r);
{ const p = await mezzo('[data-i="3"][data-det="4"]'), q = await mezzo('[data-i="3"][data-det="1"]');
  await dito('touchStart', p); for (let k = 1; k <= 8; k++) await dito('touchMove', [p[0] + (q[0] - p[0]) * k / 8, p[1]]);
  await pg.evaluate(() => p.valori([null, null, null, 0])); r = await prendi(); ok(r.v.length === 0, 'cursore: niente valore durante il trascinamento', r);
  ok(await pg.getAttribute('[data-i="3"][data-t="c"]', 'aria-valuenow') === '1', 'valori() non tocca il comando sotto il dito');
  await dito('touchEnd'); await att(200); r = await prendi(); ok(pari(r.v, [[3, 1]]), 'cursore: valore al rilascio', r); }
{ await pg.evaluate(() => p.valori([null, null, null, 0])); await att(250); await prendi(); const p = await mezzo('[data-i="3"][data-det="0"]'), q = await mezzo('[data-i="3"][data-det="4"]');
  await dito('touchStart', p); for (let k = 1; k <= 16; k++) { await dito('touchMove', [p[0] + (q[0] - p[0]) * k / 16, p[1]]); await att(16); } await dito('touchEnd'); await att(250);
  r = await prendi(); ok(r.t.filter((x) => x === 'tacca').length === 4 && r.di.every((x) => x === 'c') && pari(r.v, [[3, 4]]), 'cursore: una tacca per posizione, col tipo', r); }
await pg.evaluate(() => p.luce(1, -1)); await att(900); { const l1 = await pg.evaluate(() => document.querySelector('.pn-luce').style.transform); await pg.evaluate(() => p.luce(-1, 1)); await att(900); const l2 = await pg.evaluate(() => document.querySelector('.pn-luce').style.transform); ok(l1 && l2 && l1 !== l2, 'luce(x, y) sposta il riflesso', [l1, l2]); }
await tocca('[data-i="5"]', 600); r = await prendi(); ok(r.v.length === 0, 'tenuto: rilascio anticipato', r);
await tocca('[data-i="5"]', 1120); r = await prendi(); ok(pari(r.v, [[5, 1]]) && r.t.includes('tenuto'), 'tenuto: 1 s', r);
{ const h = await mezzo('[data-i="5"]'), b = await mezzo('[data-i="6"]'); await dito('touchStart', [...h, 0]); await att(200); await dito('touchStart', [...h, 0], [...b, 1]); await att(60); await dito('touchMove', [...h, 0]); await att(900); await dito('touchEnd'); await att(200); r = await prendi(); ok(pari(r.v, [[6, 1], [5, 2]]), 'due dita insieme', r); }
await pg.evaluate(() => p.blocca(true)); await tocca('[data-i="0"]'); r = await prendi(); ok(!r.v.length && !r.t.length, 'blocca', r); await pg.evaluate(() => p.blocca(false));
await pg.evaluate(() => p.valori([0, 1, 1, 3, 3, 0, 0])); await att(200); r = await prendi(); ok(!r.v.length, 'valori() è silenzioso');
{ await pg.evaluate(() => p.etichette(lista.map((x, i) => lista[(i + 1) % lista.length].k))); await att(500); const t = await pg.$$eval('.pn-targa', (e) => e.map((x) => x.textContent)); const l = await pg.evaluate(() => lista.map((x) => x.k.toUpperCase())); ok(t.every((x, i) => x === l[(i + 1) % l.length]), 'etichette scambiate'); await pg.evaluate(() => p.etichette(null)); await att(500); ok(pari(await pg.$$eval('.pn-targa', (e) => e.map((x) => x.textContent)), l), 'etichette tornate'); }
{ await pg.evaluate(() => p.gag('sugo', 30000)); await att(300); const t = await pg.locator('.pn-targa').first().boundingBox();
  const pieno = () => pg.evaluate(([x, y, w, h]) => { const c = document.querySelector('.pn-sugo'), b = c.getBoundingClientRect(), d = c.width / b.width; const z = c.getContext('2d').getImageData((x - b.left) * d, (y - b.top) * d, w * d, h * d).data; let n = 0; for (let k = 3; k < z.length; k += 4) n += z[k] > 128; return +(n / (z.length / 4)).toFixed(2); }, [t.x, t.y, t.width, t.height]);
  const prima = await pieno(); for (let g = 0; g < 2; g++) { await dito('touchStart', [t.x, t.y + 8 + g * 14]); for (let k = 0; k <= 12; k++) await dito('touchMove', [t.x + t.width * k / 12, t.y + 8 + g * 14]); await dito('touchEnd'); }
  const dopo = await pieno(); r = await prendi(); ok(prima > .7 && dopo < .1 && !r.v.length, 'sugo: coperto poi strofinato', [prima, dopo, r.v]); await pg.evaluate(() => p.gag(null)); }
{ // dal tocco al fotogramma cambiato, con processore rallentato 6 volte
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 6 });
  await pg.evaluate(() => { window.lat = []; const b = document.querySelector('[data-i="0"]'); addEventListener('pointerdown', (e) => { const t = performance.now(), prima = b.querySelector('img').style.transform; requestAnimationFrame(() => {}); window.qq = [t - e.timeStamp, prima]; }, true); b.addEventListener('pointerdown', () => { lat.push([+(performance.now() - window.qq[0]).toFixed(0) && b.querySelector('img').style.transform !== window.qq[1], +window.qq[0].toFixed(1)]); }); });
  for (let k = 0; k < 6; k++) await tocca('[data-i="0"]'); r = await pg.evaluate(() => lat); ok(r.every((x) => x[0]), 'fotogramma cambiato dentro lo stesso evento', r.map((x) => x[1]));
  await prendi(); const p = await mezzo('[data-i="3"][data-det="0"]'), q = await mezzo('[data-i="3"][data-det="4"]');
  await pg.evaluate(() => { window.ff = []; let u = 0; const f = (t) => { if (u) ff.push(t - u); u = t; if (ff.length < 120) requestAnimationFrame(f); }; requestAnimationFrame(f); });
  await dito('touchStart', p); for (let k = 0; k < 110; k++) { const s = (1 - Math.cos(k / 9)) / 2; await dito('touchMove', [p[0] + (q[0] - p[0]) * s, p[1]]); await att(8); } await dito('touchEnd'); await att(600);
  r = await pg.evaluate(() => ff.slice().sort((a, b) => a - b)); ok(r[Math.floor(r.length * .95)] < 25, 'trascinamento con CPU x6: ms per fotogramma mediana / 95%', [+r[r.length >> 1].toFixed(1), +r[Math.floor(r.length * .95)].toFixed(1)]);
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 }); }
ok(!pg.errori.length, 'nessun errore in console', pg.errori); await pg.close();
/* misure su tutte le combinazioni: niente testo tagliato, niente aree piccole, tutto dentro */
const peggio = { targa: 99, nome: 99, tocco: 999, fuori: 0, tagliati: 0, prove: 0 };
for (const [w, h] of [[390, 844], [360, 640], [844, 390]]) for (const extra of ['', '&lunghi=1']) for (const n of [1, 2, 3, 4, 5, 6, 7, 8]) {
  const pg = await a.apri(w, h, 'n=' + n + '&seme=' + (n * 7 + w) + extra);
  for (let g = 0; g < 4; g++) {
    if (g) await pg.evaluate((g) => { const t = 'blcmh'; window.lista = lista.map((x, i) => lista[(i + g) % lista.length]); p.comandi(lista, true); }, g);
    const m = await pg.evaluate(() => { const R = document.getElementById('pn').getBoundingClientRect(), o = { targa: 99, nome: 99, tocco: 999, fuori: 0, tagliati: 0 };
      document.querySelectorAll('.pn-targa').forEach((t) => { const s = t.firstChild, k = parseFloat((s.style.transform.match(/scaleX\((.*)\)/) || [0, 1])[1]); o.targa = Math.min(o.targa, parseFloat(getComputedStyle(t).fontSize) * k); if (s.getBoundingClientRect().width > t.getBoundingClientRect().width + 5) o.tagliati++; });
      document.querySelectorAll('.pn-nome').forEach((t) => { const s = t.firstChild; o.nome = Math.min(o.nome, parseFloat(getComputedStyle(t).fontSize)); if (s.scrollWidth > s.clientWidth + 1) o.tagliati++; });
      document.querySelectorAll('.pn-com,.pn-nome').forEach((t) => { const b = t.getBoundingClientRect(); if (t.classList.contains('pn-com')) o.tocco = Math.min(o.tocco, b.width, b.height); if (b.left < R.left - 14 || b.right > R.right + 14 || b.top < R.top || b.bottom > R.bottom + 12) o.fuori++; }); return o; });
    for (const k of ['targa', 'nome', 'tocco']) { if (m[k] < peggio[k]) { peggio[k] = m[k]; peggio[k + 'Dove'] = `${w}x${h} n=${n}${extra}`; } } peggio.fuori += m.fuori; peggio.tagliati += m.tagliati; peggio.prove++;
  }
  if (pg.errori.length) { male++; console.log(pg.errori); } await pg.close();
}
ok(peggio.targa >= 14.9 && peggio.nome >= 13 && peggio.tocco >= 48 && !peggio.fuori && !peggio.tagliati, 'misure peggiori', peggio);
await a.chiudi(); console.log(male ? male + ' prove fallite' : 'tutto bene'); process.exit(male ? 1 : 0);
