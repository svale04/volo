/* Tamburo del cambio comandi: node test/pannello_rullo.mjs CARTELLA  (fotogrammi fermati, tempi, tocchi durante il moto) */
import { avvia } from './pannello.mjs';
import fs from 'fs';
const dir = process.argv[2] || '.prove/rullo'; fs.mkdirSync(dir, { recursive: true });
const a = await avvia(); let male = 0; const ok = (c, t, x) => { if (!c) male++; console.log((c ? 'ok   ' : 'MALE ') + t + (x !== undefined ? '  ' + JSON.stringify(x) : '')); };
for (const [nome, da, n, t] of [['uguali', 't=blmc', 4, 'blmc'], ['cambia', 't=blmc', 6, ''], ['otto', 'n=8', 8, '']]) {
  const pg = await a.apri(390, 844, da);
  for (const ms of nome === 'otto' ? [] : [60, 180, 260, 340, 460, 700]) {       // animazioni fermate a un istante esatto
    await pg.evaluate(([n, t, ms]) => { rulla(n, t || null); document.getAnimations().forEach((x) => { x.pause(); x.currentTime = ms; }); const te = document.querySelector('.pn-telai'), pi = [...document.querySelectorAll('.pn-piano')];
      if (te) { const f = ms < 260 ? 0 : ms < 406 ? 1 : 2; te.style.opacity = f === 1 ? 1 : 0; pi[0].style.visibility = f ? 'hidden' : 'visible'; pi[1].style.visibility = f === 2 ? 'visible' : 'hidden'; } }, [n, t, ms]);
    await pg.screenshot({ path: `${dir}/${nome}-${String(ms).padStart(3, '0')}.png` }); await pg.evaluate(() => p.comandi(lista, true));
  }
  const r = await pg.evaluate(([n, t]) => new Promise((fine) => {
    reg.length = 0; const t0 = performance.now(); rulla(n, t || null); const com = [...document.querySelectorAll('.pn-piano')].pop().querySelectorAll('.pn-com');
    com[0].dispatchEvent(new PointerEvent('pointerdown', { pointerId: 9, bubbles: true, cancelable: true })); com[0].dispatchEvent(new PointerEvent('pointerup', { pointerId: 9, bubbles: true }));
    const ff = []; let u = 0; const f = (x) => { if (u) ff.push(x - u); u = x; if (x - t0 < 1300) requestAnimationFrame(f); else fine({ scorri: reg.filter((x) => x[1] === 'scorri').length, agganci: reg.filter((x) => x[1] === 'aggancio').map((x) => Math.round(x[2] - t0)), valori: reg.filter((x) => x[0] === 'v').length,
      resti: document.querySelectorAll('.pn-vecchia,.pn-scia,.pn-curva,.pn-telai').length + document.querySelectorAll('.pn-piano').length - 1, ms95: Math.round(ff.sort((a, b) => a - b)[Math.floor(ff.length * .95)]) }); }; requestAnimationFrame(f);
  }), [n, t]);
  ok(r.scorri === 1 && r.agganci.length === n && Math.max(...r.agganci) < 1100 && !r.valori && !r.resti, nome, r);
  const v = await pg.evaluate(() => { const b = document.querySelector('.pn-com'); b.dispatchEvent(new PointerEvent('pointerdown', { pointerId: 3, bubbles: true, cancelable: true })); reg.length = 0; rulla(4); b.dispatchEvent(new PointerEvent('pointerup', { pointerId: 3, bubbles: true })); return reg.filter((x) => x[0] === 'v').length; });
  ok(v === 0, nome + ': dito rimasto sul vecchio comando', v); ok(!pg.errori.length, nome + ': console', pg.errori); await pg.close();
}
await a.chiudi(); process.exit(male ? 1 : 0);
