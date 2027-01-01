import { creaPannello } from '../src/pannello.js';
import { COMANDI } from '../src/comandi.js';
const q = new URLSearchParams(location.search), reg = window.reg = [];
let seme = +(q.get('seme') || 1); const caso = () => (seme = (seme * 16807) % 2147483647) / 2147483647;
const resto = COMANDI.slice(); const prendi = (t) => {
  const c = resto.filter((x) => !t || x.t === t);
  if (q.get('lunghi')) c.sort((a, b) => (b.s ? Math.max(...b.s.map((x) => x.length)) * 2 : 0) + b.k.length - (a.s ? Math.max(...a.s.map((x) => x.length)) * 2 : 0) - a.k.length);
  const x = c[q.get('lunghi') ? 0 : Math.floor(caso() * c.length)]; resto.splice(resto.indexOf(x), 1); return x;
};
const tipi = q.get('t') ? q.get('t').split('') : Array.from({ length: +(q.get('n') || 4) });
for (let i = 0; i < 20; i++) caso();
window.lista = tipi.map((t) => { const c = prendi(t); return { t: c.t, k: c.k, s: c.s, v: c.t === 'c' ? Math.floor(caso() * 5) : c.t === 'm' ? Math.floor(caso() * 3) : c.t === 'l' ? +(caso() > .5) : 0 }; });
if (q.get('k')) window.lista = q.get('k').split(',').map((k) => { const c = COMANDI.find((x) => x.k === k); if (!c) throw new Error('manca ' + k); return { t: c.t, k: c.k, s: c.s, v: 0 }; });
window.p = creaPannello(document.getElementById('pn'), { onValore: (i, v) => reg.push(['v', i, v, performance.now()]), onTocco: (t, tipo) => reg.push(['t', t, performance.now(), tipo]) });
window.p.comandi(window.lista, true);
// ?rulla=N  dopo mezzo secondo arrivano altri N comandi, col tamburo
const crea = (n, t) => Array.from({ length: n }, (_, i) => { const c = prendi(t && t[i]); return { t: c.t, k: c.k, s: c.s, v: 0 }; });
window.rulla = (n, t) => { if (resto.length < 30) resto.push(...COMANDI); window.lista = crea(n, t); window.p.comandi(window.lista); };
if (q.get('rulla')) setTimeout(() => window.rulla(+q.get('rulla')), 500);
