/* Fotografa ogni schermata: node test/schermate.mjs cartella [LxA TV] [LxA telefono] [qualita] */
import { banco, MANI } from './banco.mjs'; import { mkdirSync } from 'node:fs';
const [dir = '.prove/s', mt = '1280x720', mp = '390x844', qual = 'niente', solo = ''] = process.argv.slice(2); mkdirSync(dir, { recursive: true });
const [w, h] = mt.split('x').map(Number), [pw, ph] = mp.split('x').map(Number);
const B = await banco({ gl: qual !== 'niente' }), tv = await B.tv({ w, h, extra: `&qualita=${qual}` }), cod = await B.codice(tv);
const foto = async (nome, p = tv) => { if (solo && !nome.includes(solo)) return; await p.screenshot({ path: `${dir}/${nome}.png`, timeout: 60000 }); };
await tv.waitForTimeout(qual === 'niente' ? 600 : 6000); await foto('tv-01-vuota');
const pre = await B.tel(cod, 3, { w: pw, h: ph, dpr: 2, entra: false }); await pre.fill('#nome', 'Carmela'); await foto('tel-01-ingresso', pre); await pre.context().close();
const tel = await Promise.all([0, 1, 2, 3, 4].map(i => B.tel(cod, i, { w: pw, h: ph, dpr: 2, nome: i === 1 ? 'Wwwwwwwwwwww' : undefined })));
await tv.waitForTimeout(700); await foto('tv-02-lobby'); await foto('tel-02-lobby', tel[0]);
const E = (f, a) => tv.evaluate(f, a), asp = ms => tv.waitForTimeout(ms);
await E(() => document.querySelector('#imp').click()); await asp(200); await foto('tv-03-impostazioni'); await E(() => document.querySelector('[data-x=ok]').click());
await E(() => { document.querySelector('[data-modo=sabotatore]').click(); document.querySelector('#via').click(); }); await asp(600); await foto('tv-04-intro'); await foto('tel-04-ruolo', tel[0]);
const sab = await E(() => window.__volo.M.tutti().find(p => p.ro).id), ts = tel.find(t => t.pid === sab);
await ts.evaluate(() => document.querySelector('.ruolo').dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }))); await foto('tel-05-sabotatore', ts);
await E(() => window.__volo.M.avanti()); await asp(3200); await foto('tv-05-volo'); await foto('tel-06-volo-spie', tel[1]);
for (const [i, t] of ['turbolenza', 'motore', 'ostacolo', 'ispettore'].entries()) {
  await E(t => { const S = window.__volo.S; S.em = { k: ++S.k, t, ph: 'pre', l: 3000, d: 1, fa: 0 }; }, t); await asp(450); if (i === 0) { await foto('tv-06-preavviso'); await foto('tel-07-preavviso', tel[0]); }
  await asp(2900); await foto(`tv-07-${t}`); await foto(`tel-08-${t}`, tel[0]); await E(() => { window.__volo.S.em = null; }); await asp(300);
}
await E(() => { const S = window.__volo.S, p = window.__volo.S.P[Object.keys(window.__volo.S.P).find(k => window.__volo.S.P[k].n.startsWith('Ww'))] || window.__volo.M.tutti()[0]; p.gag = [++S.k, 'sugo', 9000, 0]; S.quota = 22; S.danno = 0.6; }); await asp(700); await foto('tel-09-sugo', tel[1]); await foto('tv-08-danno');
await E(() => { const S = window.__volo.S, p = window.__volo.M.tutti()[1]; p.gag = [++S.k, 'buio', 4500, 0]; S.quota = 60; }); await asp(600); await foto('tel-10-buio', tel[1]);
await E(() => { window.__volo.S.ft = 84900; window.__volo.S.emT = []; }); await asp(900); await foto('tv-09-scalo'); await foto('tel-11-scalo', tel[0]);
await E(() => window.__volo.M.avanti()); await asp(600); await foto('tv-10-voto'); await foto('tel-12-voto', tel[0]);
await E(() => { const { S, M } = window.__volo, a = M.tutti(); a.forEach(p => { p.vo = [S.voto.k, a[2].id]; }); S.ft = 5000; }); await asp(500); await foto('tv-11-esito'); await foto('tel-13-fuori', tel[2]);
await E(() => window.__volo.M.avanti()); await asp(3500); await foto('tel-14-torre', tel[2]); await foto('tv-12-volo2');
await E(() => { const S = window.__volo.S; S.tratta = 2; }); await E(() => { window.__volo.S.fase = 'scalo'; window.__volo.S.smasch = true; window.__volo.M.avanti(); }); await asp(2800); await foto('tv-13-temporale'); await foto('tel-15-cinque', tel[1]);
await E(id => { const p = window.__volo.S.P[id]; window.__volo.prima = [p.st, p.c]; p.st = 't'; p.c = []; p.o = null; p.r = ++window.__volo.S.k; }, sab); await asp(700); await foto('tel-15b-preso', ts); await E(id => { const p = window.__volo.S.P[id]; [p.st, p.c] = window.__volo.prima; p.r = ++window.__volo.S.k; }, sab);
await E(() => { const S = window.__volo.S; S.tratta = 3; S.fase = 'scalo'; window.__volo.M.avanti(); }); await asp(3000); await foto('tv-14-alba'); await foto('tel-16-sei', tel[1]); await foto('tel-16b-sei', tel[3]);
await E(() => { const S = window.__volo.S; S.ft = 84900; S.emT = []; S.em = null; S.quota = 50; }); await asp(900); await foto('tv-15-atterra-pre'); await foto('tel-17-atterra-pre', tel[0]); await asp(6500); await foto('tv-16-atterra'); await foto('tel-18-atterra', tel[0]);
await E(() => { const S = window.__volo.S; S.atr.x = 0; S.ft = 16800; }); await asp(2500); await foto('tv-17-terra'); await asp(4300); await foto('tv-18-giornale'); await foto('tel-19-fine', tel[0]);
/* chi si butta */
await E(() => { document.querySelector('#cambia').click(); }); await asp(300); await E(() => { document.querySelector('[data-modo=butta]').click(); document.querySelector('#via').click(); }); await asp(300);
await E(() => { const S = window.__volo.S; S.tratta = 1; S.fase = 'scalo'; window.__volo.M.avanti(); window.__volo.M.tutti().forEach(p => { p.bk = 1234; }); S.ft = 13000; window.__volo.M.tick(50); }); await asp(1500); await foto('tel-20-lancio', tel[0]);
await E(() => { const { M } = window.__volo; ['provaa', 'provab'].forEach(k => { const p = M.tutti().find(x => x.id === k); M.riceve(p.id, { s: p.ses, ju: p.ju + 1, sp: [0, 0, 0] }); }); }); await asp(1200); await foto('tel-21-saltato', tel[0]); await tel[0].click('[data-sc="1"]'); await asp(700); await foto('tel-21b-scommesso', tel[0]); console.log('scommessa', await E(() => window.__volo.M.tutti().map(p => p.sc || 0).join(''))); await foto('tel-22-eredita', tel[2]); await asp(2500); await foto('tel-23-otto', tel[2]); await foto('tv-19-salto');
await E(() => { window.__volo.S.quota = 0.01; }); await asp(3000); await foto('tv-20-schianto'); await asp(4200); await foto('tv-21-giornale2');
console.log('errori', B.errori.length, [...new Set(B.errori)].slice(0, 6)); await B.chiudi(); process.exit(0);
