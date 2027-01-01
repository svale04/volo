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
/* stessa radice di 6 lettere ovunque nel nome, o una posizione che sembra il nome di un altro comando */
const vicini = (i, j) => Math.abs(COMANDI[i].cap - COMANDI[j].cap) <= 1, radice = (a, b) => { for (let i = 0; i + 6 <= a.length; i++) if (b.includes(a.slice(i, i + 6))) return a.slice(i, i + 6); return ''; };
COMANDI.forEach((c, i) => COMANDI.forEach((d, j) => { if (i === j || !vicini(i, j)) return; const A = c.k.toLowerCase(), B = d.k.toLowerCase(); if (j > i && !gruppi.some(g => g.test(A) && g.test(B)) && radice(A, B)) err.push(`stessa radice: ${A} / ${B}`);
  (c.s || []).forEach(s => { const x = s.toLowerCase(); if (x.length > 4 && (x.slice(0, 5) === B.slice(0, 5))) err.push(`posizione "${s}" di ${c.k} sembra ${d.k}`); }); }));
console.log(COMANDI.length, 'comandi', conta, err.length ? err : 'ok'); process.exit(err.length ? 1 : 0);
