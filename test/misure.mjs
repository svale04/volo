/* Ogni schermata del telefono su tutte le misure: niente di tagliato, coperto o troppo piccolo. node test/misure.mjs cartella [gruppo 0|1|2] */
import { banco, MANI } from './banco.mjs'; import { mkdirSync } from 'node:fs';
const [dir = '.prove/mis', gruppo = '0'] = process.argv.slice(2), mt = '640x360', mp = '390x664', qual = 'niente'; mkdirSync(dir, { recursive: true });
const [w, h] = mt.split('x').map(Number), [pw, ph] = mp.split('x').map(Number);
const B = await banco({ gl: qual !== 'niente' }), tv = await B.tv({ w, h, extra: `&qualita=${qual}` }), cod = await B.codice(tv);
/* spazio utile vero, con le barre del browser aperte: [nome, larghezza, altezza, tacca sopra, sotto, lati] */
const MISURE = [[['iPhone SE vecchio', 320, 454], ['iPhone SE', 375, 553], ['iPhone SE senza barre', 375, 667], ['iPhone mini', 375, 629, 0, 0], ['iPhone 12-16', 390, 664], ['iPhone 16 Pro', 402, 714], ['iPhone Pro Max', 440, 796]],
  [['iPhone dalla Home', 393, 852, 59, 34], ['Android piccolo', 320, 508], ['Android economico', 360, 560], ['Galaxy S', 360, 648], ['Galaxy Ultra', 384, 704], ['Pixel', 412, 776], ['Galaxy Flip', 412, 900]],
  [['Fold chiuso', 280, 560], ['Fold nuovo chiuso', 344, 750], ['Fold aperto', 673, 760], ['iPad', 768, 954], ['iPhone SE girato', 667, 331], ['iPhone girato', 750, 342, 0, 21, 47], ['Android girato', 640, 300]]][+gruppo];
const guai = new Map();
function esamina() {
  const out = [], W = innerWidth, H = innerHeight, dire = (che, e, t) => out.push(`${che}: ${(t || e.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 30)} <${e.tagName.toLowerCase()}.${String(e.className.baseVal ?? e.className).split(' ').join('.')}>`);
  const vista = e => { for (let x = e; x && x.nodeType === 1; x = x.parentElement) { const s = getComputedStyle(x); if (s.display === 'none' || s.visibility === 'hidden' || +s.opacity < 0.1) return false; } return true; };
  const scorre = (e, asse) => { for (let x = e; x && x !== document.documentElement; x = x.parentElement) { const s = getComputedStyle(x); if (/auto|scroll/.test(asse === 'y' ? s.overflowY : s.overflowX) && (asse === 'y' ? x.scrollHeight > x.clientHeight : x.scrollWidth > x.clientWidth)) return true; } return false; };
  if (document.documentElement.scrollWidth > W + 1) out.push('la pagina scorre di lato');
  const giro = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n;
  while ((n = giro.nextNode())) {
    const e = n.parentElement; if (e && /ellipsis/.test(getComputedStyle(e).textOverflow)) continue; if (!n.textContent.trim() || !e || /SCRIPT|STYLE|TITLE/.test(e.tagName) || !vista(e)) continue;
    const r = document.createRange(); r.selectNodeContents(n); const q = r.getBoundingClientRect(); if (q.width < 2) continue;
    const cx = (q.left + q.right) / 2, cy = (q.top + q.bottom) / 2;
    if (q.left < -1 || q.right > W + 1) { dire('esce di lato', e, n.textContent); continue; }
    if ((q.top < -1 || q.bottom > H + 1)) { if (!scorre(e, 'y')) dire('esce sopra o sotto', e, n.textContent); continue; }
    for (let x = e; x && x !== document.body; x = x.parentElement) { const s = getComputedStyle(x); if (s.overflowX === 'visible' && s.overflowY === 'visible') continue; const b = x.getBoundingClientRect(); if (q.left < b.left - 1.5 || q.right > b.right + 1.5 || ((q.top < b.top - 3 || q.bottom > b.bottom + 3) && !scorre(e, 'y'))) { dire('tagliata', e, n.textContent); break; } }
    const sopra = document.elementFromPoint(cx, cy); if (sopra && sopra !== e && !e.contains(sopra) && !sopra.contains(e) && getComputedStyle(e).pointerEvents !== 'none' && !sopra.closest('.foglio')) dire('coperta da ' + sopra.className, e, n.textContent);
    if (parseFloat(getComputedStyle(e).fontSize) < 10 && !/^(premi|tieni)$/i.test(n.textContent.trim())) dire('scritta minuscola ' + getComputedStyle(e).fontSize, e, n.textContent);
  }
  document.querySelectorAll('button:not(.pn-com),input,[role=button],[data-x]').forEach(e => { if (!vista(e)) return; const b = e.getBoundingClientRect(); if (b.width < 2) return; const c = document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2); if (c && !e.contains(c) && !c.contains(e)) return;
    if (Math.min(b.width, b.height) < (e.className.includes?.('pn-nome') ? 22 : 34)) dire(`tasto piccolo ${Math.round(b.width)}x${Math.round(b.height)}`, e, e.getAttribute('aria-label')); if ((b.bottom > H + 1 || b.top < -1) && !scorre(e, 'y')) dire('tasto fuori', e, e.getAttribute('aria-label')); if (b.right > W + 2 || b.left < -2) dire('tasto fuori di lato', e, e.getAttribute('aria-label')); });
  return [...new Set(out)];
}
let prove = 0;
const foto = async (nome, p = tv) => {
  if (p === tv) return; await p.waitForTimeout(450); await tv.evaluate(() => { const M = window.__volo.M; if (!M.__t) { M.__t = M.tick; M.tick = () => {}; } });
  const cdp = await p.context().newCDPSession(p);
  for (const [chi, l, a, su = 0, giu = 0, lato = 0] of MISURE) {
    await p.setViewportSize({ width: l, height: a }); await cdp.send('Emulation.setSafeAreaInsetsOverride', { insets: { top: su, bottom: giu, left: lato, right: lato } }).catch(() => {}); await p.waitForTimeout(130);
    const g = await p.evaluate(esamina); prove++; const file = `${dir}/${nome}_${l}x${a}.png`; await p.screenshot({ path: file, timeout: 60000 });
    for (const x of g) { const k = `${nome} | ${x}`; guai.set(k, [...(guai.get(k) || []), `${l}x${a}`]); }
  }
  await p.setViewportSize({ width: 390, height: 664 }); await cdp.send('Emulation.setSafeAreaInsetsOverride', { insets: {} }).catch(() => {}); await cdp.detach();
  await tv.evaluate(() => { const M = window.__volo.M; if (M.__t) { M.tick = M.__t; M.__t = null; } });
};
await tv.waitForTimeout(qual === 'niente' ? 600 : 6000); await foto('tv-01-vuota');
const pre = await B.tel(cod, 3, { w: pw, h: ph, dpr: 1, entra: false }); await pre.fill('#nome', 'Carmela'); await foto('tel-01-ingresso', pre); await pre.context().close();
const tel = await Promise.all([0, 1, 2, 3, 4].map(i => B.tel(cod, i, { w: pw, h: ph, dpr: 1, nome: i === 1 ? 'Wwwwwwwwwwww' : undefined })));
await tv.waitForTimeout(700); await foto('tv-02-lobby'); await foto('tel-02-lobby', tel[0]);
const E = (f, a) => tv.evaluate(f, a), asp = ms => tv.waitForTimeout(ms);
await E(() => document.querySelector('#imp').click()); await asp(200); await foto('tv-03-impostazioni'); await E(() => document.querySelector('[data-x=ok]').click());
await E(() => { document.querySelector('[data-modo=sabotatore]').click(); document.querySelector('#via').click(); }); await asp(600); await foto('tv-04-intro'); await foto('tel-04-ruolo', tel[0]);
const sab = await E(() => window.__volo.M.tutti().find(p => p.ro).id), ts = tel.find(t => t.pid === sab);
await ts.evaluate(() => { document.querySelector('.doppio').classList.add('aperto'); if (getComputedStyle(document.querySelector('.segreto')).visibility !== 'visible') throw new Error('ruolo non visibile'); }); await foto('tel-05-sabotatore', ts);
await E(() => window.__volo.M.avanti()); await asp(3200); await foto('tv-05-volo'); await foto('tel-06-volo-spie', tel[1]);
for (const [i, t] of ['turbolenza', 'motore', 'ostacolo', 'ispettore'].entries()) {
  await E(t => { const S = window.__volo.S; S.em = { k: ++S.k, t, ph: 'pre', l: 3000, d: 1, fa: 0 }; }, t); await asp(450); if (i === 0) { await foto('tv-06-preavviso'); await foto('tel-07-preavviso', tel[0]); }
  await asp(2900); await foto(`tv-07-${t}`); await foto(`tel-08-${t}`, tel[0]); await E(() => { window.__volo.S.em = null; }); await asp(300);
}
await E(() => { const S = window.__volo.S, p = window.__volo.S.P[Object.keys(window.__volo.S.P).find(k => window.__volo.S.P[k].n.startsWith('Ww'))] || window.__volo.M.tutti()[0]; p.gag = [++S.k, 'sugo', 9000, 0]; S.quota = 22; S.danno = 0.6; }); await asp(700); await foto('tel-09-sugo', tel[0]); await foto('tv-08-danno');
await E(() => { const S = window.__volo.S, p = window.__volo.M.tutti()[1]; p.gag = [++S.k, 'buio', 4500, 0]; S.quota = 60; }); await asp(600); await foto('tel-10-buio', tel[1]);
await E(() => { window.__volo.S.ft = 84900; window.__volo.S.emT = []; }); await asp(900); await foto('tv-09-scalo'); await foto('tel-11-scalo', tel[0]);
await E(() => window.__volo.M.avanti()); await asp(600); await foto('tv-10-voto'); await foto('tel-12-voto', tel[0]);
await E(() => { const { S, M } = window.__volo, a = M.tutti(); a.forEach(p => { p.vo = [S.voto.k, a[2].id]; }); S.ft = 5000; }); await asp(500); await foto('tv-11-esito'); await foto('tel-13-fuori', tel[2]);
await E(() => window.__volo.M.avanti()); await asp(3500); await foto('tel-14-torre', tel[2]); await foto('tv-12-volo2');
await E(() => { const S = window.__volo.S; S.tratta = 2; }); await E(() => { window.__volo.S.fase = 'scalo'; window.__volo.S.smasch = true; window.__volo.M.avanti(); }); await asp(2800); await foto('tv-13-temporale'); await foto('tel-15-cinque', tel[1]);
await E(() => { const S = window.__volo.S; S.tratta = 3; S.fase = 'scalo'; window.__volo.M.avanti(); }); await asp(3000); await foto('tv-14-alba'); await foto('tel-16-sei', tel[1]); await foto('tel-16b-sei', tel[3]);
await E(() => { const S = window.__volo.S; S.ft = 84900; S.emT = []; S.em = null; S.quota = 50; }); await asp(900); await foto('tv-15-atterra-pre'); await foto('tel-17-atterra-pre', tel[0]); await asp(6500); await foto('tv-16-atterra'); await foto('tel-18-atterra', tel[0]);
await E(() => { const S = window.__volo.S; S.atr.x = 0; S.ft = 16800; }); await asp(2500); await foto('tv-17-terra'); await asp(4300); await foto('tv-18-giornale'); await foto('tel-19-fine', tel[0]);
/* chi si butta */
await E(() => { document.querySelector('#cambia').click(); }); await asp(300); await E(() => { document.querySelector('[data-modo=butta]').click(); document.querySelector('#via').click(); }); await asp(300);
await E(() => { const S = window.__volo.S; S.tratta = 1; S.fase = 'scalo'; window.__volo.M.avanti(); window.__volo.M.tutti().forEach(p => { p.bk = 1234; }); S.ft = 13000; window.__volo.M.tick(50); }); await asp(1500); await foto('tel-20-lancio', tel[0]);
await E(() => { const { M } = window.__volo; [0, 1].forEach(i => { const p = M.tutti()[i]; M.riceve(p.id, { s: p.ses, ju: p.ju + 1, sp: [0, 0, 0] }); }); }); await asp(1200); await foto('tel-21-saltato', tel[0]); await foto('tel-22-eredita', tel[2]); await asp(2500); await foto('tel-23-otto', tel[2]); await foto('tv-19-salto');
await E(() => { window.__volo.S.quota = 0.01; }); await asp(3000); await foto('tv-20-schianto'); await asp(4200); await foto('tv-21-giornale2');
console.log('prove', prove, 'guai', guai.size); guai.forEach((v, k) => console.log(k, '|', v.join(' '))); console.log('errori', B.errori.length, [...new Set(B.errori)].slice(0, 6)); await B.chiudi(); process.exit(0);
