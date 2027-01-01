# VOLO SVALE 104 — specifica

Contratto tra i pezzi. Se cambia un'interfaccia, si cambia prima qui.

## File e proprietari

| Cosa | File | Chi |
|---|---|---|
| Pagina TV / telefono | `index.html`, `g.html` (QR: `g.html#CODICE`) | Gioco |
| Regole, stato, ordini (niente DOM, niente orologio: gira anche in Node) | `src/motore.js` | Gioco |
| Comandi e testi | `src/comandi.js`, `src/testi.js` | Gioco |
| Rete MQTT | `src/rete.js` | Gioco |
| Interfaccia TV, suoni | `src/tv.js`, `src/tv.css`, `src/audio.js` | Gioco |
| Logica del telefono | `src/telefono.js` | Gioco |
| Pannello e stile del telefono | `src/pannello.js`, `src/telefono.css`, `assets/cabina/` | Cabina |
| Scena 3D | `src/scena/*.js` (ingresso `src/scena/index.js`), `assets/volo/` | Grafica |
| Filmati della stessa scena per le TV deboli | `src/scenafilm.js`, girati da `strumenti/filmati.mjs` in `assets/film/` | Gioco |
| Scena semplice se non vanno né il 3D né i filmati | `src/scena2d.js` | Gioco |
| Script Blender | `strumenti/blender/aereo*.py` (Grafica), `strumenti/blender/cabina*.py` (Cabina) | |

`npm run build` (esbuild, es2017: le TV hanno browser vecchi) scrive in `app/`: `tv.js`, `telefono.js`,
`scena.js` (caricata dopo, solo sulla TV), CSS e font. `app/` e `assets/` si committano: GitHub Pages serve file statici.
CSS della TV: niente `inset`, niente `gap` nei flex, niente `aspect-ratio`.

## Messaggi

Base: `volo-svale-104-v1/<codice 16 caratteri>/`. Tutto retained, QoS 1, JSON sotto 8000 caratteri.
La TV si collega a tutti i server, il telefono al primo che risponde.

**`h/all`** (TV → tutti), solo quando il testo cambia:
`{ts, v:1, g:partita, ph:fase, md:modo, lg:tratta 0-4, al:quota 0-100 (a passi di 5), em:{k,t,ph:'pre'|'on',d} | null, pl:[[pid,nome,emoji,stato]], fx:[k,tipo], vt:…, fin:…}`

**`h/<pid>`** (TV → un telefono), privato:
`{ts, g, r:giro, c:[[idComando,valore]], o:{k,x:idComando,v:valore,d:durata ms,l:ms rimasti,n:revisione} | null, ro:ruolo, st:stato, bk:bottino, gag:[k,tipo,ms,parametri], es:[k ultimo ordine, 1 riuscito / 0 scaduto]}`

**`p/<pid>`** (telefono → TV): solo lo stato dei propri comandi.
`{ts, id, n, e, s:sessione, r:giro, v:[valore per comando], em:[k,progresso 0-10], ti:inclinazione -20..20, vo:[k,pid], sp:[contatori delle 3 spie], ju:contatore lancio, go:pronto, z:1 se lo schermo è spento}`

- Valori: bottone e tenuto = contatore delle pressioni; levetta 0/1; manopola 0-2; cursore 0-4 (si manda al rilascio).
- `r` cambia quando cambiano i comandi: la TV scarta i valori di giri vecchi.
- Il tempo dell'ordine parte all'arrivo di una nuova coppia `(k, n)`, da `l`. La TV lo fa scadere 0,8 s dopo.
- Per sapere se lo stato è cambiato si confronta **il testo inviato prima**, mai gli oggetti.
- Battito ogni 5 s; senza notizie per 13 s, o con `z`, il giocatore è "assente": niente ordini per lui né sui suoi comandi. Quando torna riprende dov'era.

## Stato del gioco (motore)

`fase`: `lobby → intro → volo → (scalo → [voto] → volo)×4 → atterraggio → fine`. Orologio interno `t` in ms, avanzato da `tick(dt)`;
tutto lo stato è JSON, salvato in `localStorage` ogni secondo: se la TV si ricarica, riparte da lì.

- 5 tratte da 85 s. Tempo per ordine 16, 14, 12, 10, 8 s. Comandi per telefono 4, 4, 5, 5, 6 (massimo 8 in "Chi si butta?").
- Quota 0-100. Ordine giusto: su. Scaduto: giù e si stacca un pezzo. Tocco a caso: giù di poco. Gli effetti sono divisi per il numero di ordini in corso.
- Ordine: bersaglio altrui 9 volte su 10; mai due sullo stesso comando; mai già soddisfatto; massimo 3 ordini addosso a un solo pilota.
- Emergenze: 3 s di preavviso + 6 s. Fermano i tempi degli ordini.
- Complicazioni: 1 nessuna; 2 schizzi d'olio (`sugo` nel codice) sulle targhette (si pulisce col dito); 3 due cabine si scambiano; 4 blackout delle targhette coi fulmini; 5 tutte, a caso.
- Atterraggio 12 s: la media delle inclinazioni contrasta il vento; il corridoio è più largo se si arriva alti.

Stati di un giocatore: `a` a bordo, `t` torre di controllo (votato fuori), `s` saltato col paracadute.

## Comandi

Cinque capitoli di 27 comandi, uno per tratta (decollo, salita, crociera, temporale, atterraggio), con strumenti veri di un aereo di linea, in italiano semplice. `cap` è il capitolo.

Tipi: `b` bottone, `l` levetta (2 stati con nome), `c` cursore 0-4, `m` manopola (3 posizioni con nome), `h` da tenere premuto (1 s).
In `src/comandi.js`: `{id, t, k:'Parmigiano', o:'Spegni il parmigiano'}`; per `l` e `m` c'è `s:['…','…']` e `o` contiene `{s}`; per `c` contiene `{v}`.
`k` è la targhetta (massimo 14 caratteri) e compare sempre, identica, nell'ordine. Nessuna `k` è contenuta in un'altra.

## Interfaccia della scena (`src/scena/index.js` e `src/scena2d.js`)

```js
export async function creaScena({canvas, qualita:'auto'|'alto'|'medio'|'basso', base:'assets/volo/', onLivello(nome)})
// lancia un errore se WebGL 2 non parte; ritorna:
{
  tratta(i),          // 0 mattino, 1 pomeriggio, 2 tramonto, 3 temporale notturno, 4 alba
  facce([{e:'🤠', stato:'a'|'t'|'s'}]),   // emoji nei finestrini
  stato({fase, quota:0..1, danno:0..1, motore:bool, emergenza:null|'turbolenza'|'motore'|'ostacolo'|'ispettore', allinea:-1..1, avvicina:0..1, rollio:-1..1}),
  evento(nome),       // 'ok' 'errore' 'pezzo' 'fulmine' 'decollo' 'salto' 'atterrato' 'schianto'
  qualita(nome), ridimensiona(), attiva(bool), statistiche(),   // {fps, livello, scala}
  distruggi()
}
```
`avvicina` va da 0 a 1 durante l'atterraggio; `allinea` è lo scarto dalla pista. `schianto`: ammaraggio comico, scivoli gonfiati, nessuno si fa male.

## Interfaccia del pannello (`src/pannello.js`)

```js
export function creaPannello(root, {onValore(i, valore), onTocco(tipo)})
// ritorna:
{
  comandi([{t, k, s, v}]),     // da 1 a 8; ridisegna
  valori([v…]),                // riallinea senza ridisegnare
  etichette(null | [k…]),      // targhette sbagliate (sabotaggio)
  gag(null | 'sugo' | 'buio', ms),
  blocca(bool), distruggi()
}
```
Per `b` e `h` il pannello tiene il contatore partendo da `v` e manda il nuovo totale. `onTocco`: 'giu' 'su' 'scatto' 'tenuto' (per suono e vibrazione).

### Pannello: aggiunte
- `comandi(lista, subito)`: i comandi nuovi entrano a rullo; con `subito` senza movimento. I tocchi valgono solo a piastra agganciata.
- `onTocco(nome, tipo)`: anche `tacca`, `scorri` (parte il rullo), `aggancio` (una piastra si blocca).
- `luce(x, y)` da -1 a 1 sposta i riflessi; `precarica()` scarica le immagini.
