import { COMANDI, testoOrdine, quanti } from '../src/comandi.js';
const err = []; const ks = COMANDI.map(c => c.k.toLowerCase());
const conta = {};
for (const c of COMANDI) {
  conta[c.t] = (conta[c.t] || 0) + 1;
  if (c.k.length > 14) err.push('lunga ' + c.k);
  const n = quanti(c) || 1;
  for (let v = 0; v < n; v++) {
    const o = testoOrdine(c.id, v);
    if (!o.toLowerCase().includes(c.k.toLowerCase())) err.push('manca chiave: ' + o);
    if (/[{}]|undefined/.test(o)) err.push('segnaposto: ' + o);
    if (o.length > 44) err.push('ordine lungo ' + o.length + ': ' + o);
    for (const d of COMANDI) if (d !== c && new RegExp('(^|[^\\p{L}])' + d.k + '($|[^\\p{L}])', 'iu').test(o)) err.push(`ambiguo: "${o}" cita ${d.k}`);
  }
  if (c.s && c.s.length !== n) err.push('posizioni ' + c.k);
  if (c.s) for (const s of c.s) if (s.length > 16) err.push('posizione lunga ' + s);
}
ks.forEach((k, i) => ks.forEach((q, j) => { if (i !== j && q.includes(k)) err.push(`contenuta: ${k} in ${q}`); }));
/* urlati in una stanza: due nomi non devono distare meno di 3 lettere, né cominciare con le stesse 5 (tranne quelli distinti da un numero o un colore) */
const dist = (a, b) => { let r = [...Array(b.length + 1).keys()]; for (let i = 1; i <= a.length; i++) { const n = [i]; for (let j = 1; j <= b.length; j++) n[j] = Math.min(r[j] + 1, n[j - 1] + 1, r[j - 1] + (a[i - 1] !== b[j - 1])); r = n; } return r[b.length]; };
const gruppi = [/^motore \d/, /^leva /];
ks.forEach((k, i) => ks.forEach((q, j) => { if (j <= i || gruppi.some(g => g.test(k) && g.test(q)) || Math.abs(COMANDI[i].cap - COMANDI[j].cap) > 2) return; if (dist(k, q) < 3 || (k.slice(0, 5) === q.slice(0, 5) && k.length > 4)) err.push(`si confondono: ${k} / ${q}`); }));
console.log(COMANDI.length, 'comandi', conta, err.length ? err : 'ok'); process.exit(err.length ? 1 : 0);
