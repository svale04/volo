/* I comandi di bordo: cose vere di un aereo di linea, dette in italiano semplice, divise per fase di volo.
   t: b bottone, l levetta, c cursore, m manopola, h da tenere premuto.
   k è la targhetta: compare sempre, identica, dentro l'ordine. */
const b = (k, o) => ({ t: 'b', k, o });
const h = (k, o) => ({ t: 'h', k, o });
const l = (k, o, s) => ({ t: 'l', k, o, s });
const m = (k, o, s) => ({ t: 'm', k, o, s });
const c = (k, o) => ({ t: 'c', k, o });

const CAPITOLI = [
  /* 1. Decollo */
  [
    b('Motore 1', 'Avvia il Motore 1'),
    b('Motore 2', 'Avvia il Motore 2'),
    b('Cinture', 'Accendi il segnale Cinture'),
    b('Portellone', 'Chiudi il Portellone'),
    b('Carrello', 'Ritira il Carrello'),
    b('Torre', 'Chiama la Torre'),
    b('Cronometro', 'Avvia il Cronometro'),
    b('Hostess', 'Chiama la Hostess'),
    b('Collaudo', 'Fai il Collaudo'),
    l('Batteria', 'Metti la Batteria su {s}', ['Accesa', 'Spenta']),
    l('Fari', 'Metti i Fari su {s}', ['Accesi', 'Spenti']),
    l('Freno a mano', 'Metti il Freno a mano su {s}', ['Inserito', 'Rilasciato']),
    l('Carburante', 'Metti il Carburante su {s}', ['Aperto', 'Chiuso']),
    l('Quadro', 'Metti il Quadro su {s}', ['Acceso', 'Spento']),
    l('Serratura', 'Metti la Serratura su {s}', ['Aperta', 'Chiusa']),
    c('Flap', 'Porta i Flap a {v}'),
    c('Manetta', 'Porta la Manetta a {v}'),
    c('Timone', 'Porta il Timone a {v}'),
    c('Climatizzatore', 'Porta il Climatizzatore a {v}'),
    c('Luminosità', 'Porta la Luminosità a {v}'),
    m('Serbatoio', 'Gira il Serbatoio su {s}', ['Sinistro', 'Centrale', 'Destro']),
    m('Pista', 'Gira la Pista su {s}', ['Nord', 'Sud', 'Est']),
    m('Sedile', 'Gira il Sedile su {s}', ['Basso', 'Medio', 'Alto']),
    m('Chiave', 'Gira la Chiave su {s}', ['Spenta', 'Pronta', 'Accesa']),
    h('Cloche', 'Tieni premuta la Cloche'),
    h('Pedali', 'Tieni premuti i Pedali'),
    h('Starter', 'Tieni premuto lo Starter'),
  ],
  /* 2. Salita */
  [
    b('Autopilota', "Inserisci l'Autopilota"),
    b('Turbo', 'Attiva il Turbo'),
    b('Prua', 'Conferma la Prua'),
    b('Allarme', "Spegni l'Allarme"),
    b('Bussola', 'Allinea la Bussola'),
    b('Rotta', 'Conferma la Rotta'),
    b('Lubrificante', 'Versa il Lubrificante'),
    b('Annuncio', "Fai l'Annuncio"),
    b('Passeggeri', 'Avvisa i Passeggeri'),
    l('Generatore', 'Metti il Generatore su {s}', ['Acceso', 'Spento']),
    l('Aria cabina', "Metti l'Aria cabina su {s}", ['Calda', 'Fredda']),
    l('Scarico', 'Metti lo Scarico su {s}', ['Aperto', 'Chiuso']),
    l('Altimetro', "Metti l'Altimetro su {s}", ['Metri', 'Piedi']),
    l('Wi-Fi', 'Metti il Wi-Fi su {s}', ['Acceso', 'Spento']),
    l('Valvola', 'Metti la Valvola su {s}', ['Aperta', 'Chiusa']),
    c('Quota', 'Porta la Quota a {v}'),
    c('Salita', 'Porta la Salita a {v}'),
    c('Velocità', 'Porta la Velocità a {v}'),
    c('Potenza', 'Porta la Potenza a {v}'),
    c('Pressione', 'Porta la Pressione a {v}'),
    m('Monitor', 'Gira il Monitor su {s}', ['Mappa', 'Motori', 'Porte']),
    m('Radio', 'Gira la Radio su {s}', ['Canale 1', 'Canale 2', 'Canale 3']),
    m('Proiettore', 'Gira il Proiettore su {s}', ['Sinistra', 'Destra', 'Avanti']),
    m('Navigatore', 'Gira il Navigatore su {s}', ['Mare', 'Monti', 'Città']),
    h('Microfono', 'Tieni premuto il Microfono'),
    h('Campanello', 'Tieni premuto il Campanello'),
    h('Leva gialla', 'Tieni premuta la Leva gialla'),
  ],
  /* 3. Crociera */
  [
    b('Cucina', 'Stacca la Cucina'),
    b('Scatola nera', 'Accendi la Scatola nera'),
    b('Filtro', 'Pulisci il Filtro'),
    b('Ventilatore', 'Riavvia il Ventilatore'),
    b('Computer', 'Riavvia il Computer'),
    b('Cornetta', 'Alza la Cornetta'),
    b('Posizione', 'Invia la Posizione'),
    b('Diario', 'Aggiorna il Diario'),
    b('Cappelliere', 'Apri le Cappelliere'),
    l('Luci cabina', 'Metti le Luci cabina su {s}', ['Giorno', 'Notte']),
    l('Vietato fumare', 'Metti Vietato fumare su {s}', ['Acceso', 'Spento']),
    l('Rubinetto', 'Metti il Rubinetto su {s}', ['Aperto', 'Chiuso']),
    l('Oblò', 'Metti gli Oblò su {s}', ['Chiari', 'Scuri']),
    l('Stabilizzatore', 'Metti lo Stabilizzatore su {s}', ['Automatico', 'Manuale']),
    l('Ricircolo', 'Metti il Ricircolo su {s}', ['Acceso', 'Spento']),
    c('Ossigeno', 'Porta l’Ossigeno a {v}'),
    c('Umidità', 'Porta l’Umidità a {v}'),
    c('Consumo', 'Porta il Consumo a {v}'),
    c('Assetto', 'Porta l’Assetto a {v}'),
    c('Riscaldamento', 'Porta il Riscaldamento a {v}'),
    m('Orologio', "Gira l'Orologio su {s}", ['Partenza', 'Arrivo', 'Locale']),
    m('Satellite', 'Gira il Satellite su {s}', ['Europa', 'Africa', 'Atlantico']),
    m('Frequenza', 'Gira la Frequenza su {s}', ['Alta', 'Media', 'Bassa']),
    m('Stiva', 'Gira la Stiva su {s}', ['Davanti', 'Centro', 'Dietro']),
    h('Maniglia', 'Tieni premuta la Maniglia'),
    h('Clacson', 'Tieni premuto il Clacson'),
    h('Volante', 'Tieni premuto il Volante'),
  ],
  /* 4. Temporale */
  [
    b('Estintore', "Usa l'Estintore"),
    b('Fusibile', 'Cambia il Fusibile'),
    b('Mayday', 'Lancia il Mayday'),
    b('Maschere', 'Sgancia le Maschere'),
    b('Tergicristallo', 'Aziona il Tergicristallo'),
    b('Sirena', 'Spegni la Sirena'),
    b('Salvagenti', 'Prepara i Salvagenti'),
    b('Torcia', 'Accendi la Torcia'),
    b('Uscite', 'Illumina le Uscite'),
    l('Antighiaccio', "Metti l'Antighiaccio su {s}", ['Acceso', 'Spento']),
    l('Parafulmine', 'Metti il Parafulmine su {s}', ['Collegato', 'Staccato']),
    l('Vetro caldo', 'Metti il Vetro caldo su {s}', ['Acceso', 'Spento']),
    l('Riserva', 'Metti la Riserva su {s}', ['Aperta', 'Chiusa']),
    l('Semaforo', 'Metti il Semaforo su {s}', ['Giallo', 'Rosso']),
    l('Corrente', 'Metti la Corrente su {s}', ['Principale', 'Emergenza']),
    c('Virata', 'Porta la Virata a {v}'),
    c('Scanner', 'Porta lo Scanner a {v}'),
    c('Spinta', 'Porta la Spinta a {v}'),
    c('Contrasto', 'Porta il Contrasto a {v}'),
    c('Sbrinatore', 'Porta lo Sbrinatore a {v}'),
    m('Idraulica', "Gira l'Idraulica su {s}", ['Verde', 'Blu', 'Gialla']),
    m('Deviazione', 'Gira la Deviazione su {s}', ['Pisa', 'Genova', 'Torino']),
    m('Meteo', 'Gira il Meteo su {s}', ['Pioggia', 'Grandine', 'Fulmini']),
    m('Antifumo', "Gira l'Antifumo su {s}", ['Cabina', 'Bagno', 'Motore']),
    h('Leva rossa', 'Tieni premuta la Leva rossa'),
    h('Manovella', 'Tieni premuta la Manovella'),
    h('Fumogeno', 'Tieni premuto il Fumogeno'),
  ],
  /* 5. Atterraggio */
  [
    b('Scivoli', 'Disarma gli Scivoli'),
    b('Ruotino', 'Sblocca il Ruotino'),
    b('Equipaggio', "Avvisa l'Equipaggio"),
    b('Checklist', 'Finisci la Checklist'),
    b('Scaletta', 'Chiama la Scaletta'),
    b('Antenna', "Orienta l'Antenna"),
    b('Bagagli', 'Conta i Bagagli'),
    b('Raffreddamento', 'Avvia il Raffreddamento'),
    b('Parcheggio', 'Chiedi il Parcheggio'),
    l('Segnalatore', 'Metti il Segnalatore su {s}', ['Acceso', 'Spento']),
    l('Inversore', "Metti l'Inversore su {s}", ['Pronto', 'Chiuso']),
    l('Antiscivolo', "Metti l'Antiscivolo su {s}", ['Acceso', 'Spento']),
    l('Sterzo', 'Metti lo Sterzo su {s}', ['Libero', 'Bloccato']),
    l('Voce guida', 'Metti la Voce guida su {s}', ['Accesa', 'Spenta']),
    l('Lampeggiante', 'Metti il Lampeggiante su {s}', ['Acceso', 'Spento']),
    c('Sospensioni', 'Porta le Sospensioni a {v}'),
    c('Discesa', 'Porta la Discesa a {v}'),
    c('Alettoni', 'Porta gli Alettoni a {v}'),
    c('Spoiler', 'Porta lo Spoiler a {v}'),
    c('Planata', 'Porta la Planata a {v}'),
    m('Vento', 'Gira il Vento su {s}', ['Davanti', 'Dietro', 'Di lato']),
    m('Visiera', 'Gira la Visiera su {s}', ['Alta', 'Media', 'Bassa']),
    m('Cancello', 'Gira il Cancello su {s}', ['A 12', 'B 24', 'C 3']),
    m('Avvicinamento', "Gira l'Avvicinamento su {s}", ['A vista', 'Strumenti', 'Automatico']),
    h('Freni', 'Tieni premuti i Freni'),
    h('Muso', 'Tieni premuto il Muso'),
    h('Leva verde', 'Tieni premuta la Leva verde'),
  ],
];

export const COMANDI = [];
CAPITOLI.forEach((lista, cap) => lista.forEach(x => COMANDI.push(Object.assign({ id: COMANDI.length, cap }, x))));

/* Quanti valori può avere un comando (0 = contatore di pressioni) */
export const quanti = x => (x.t === 'l' ? 2 : x.t === 'm' ? 3 : x.t === 'c' ? 5 : 0);

export function testoOrdine(id, v) {
  const x = COMANDI[id];
  if (!x) return '';
  return x.o.replace('{v}', v).replace('{s}', x.s ? x.s[v] : '').replace("'", '’');
}

/* Che cosa cercare: lo legge chi urla, così chi ha il comando sa anche che forma ha */
export const FORMA = { b: 'è un bottone', l: 'è una levetta', c: 'è un cursore', m: 'è una manopola', h: 'va tenuto premuto' };
/* L'ordine con il nome della targhetta e il valore scritti come sul pannello, per riconoscerli a colpo d'occhio */
export function ordineInVista(id, v) {
  const x = COMANDI[id], sicuro = t => t.replace(/[&<>]/g, c => '&#' + c.charCodeAt(0) + ';'); if (!x) return '';
  const o = x.o.replace("'", '’'), i = o.toLowerCase().indexOf(x.k.toLowerCase()), val = x.s ? x.s[v] : String(v);
  return sicuro(o.slice(0, i)) + '<b>' + sicuro(x.k) + '</b>' + sicuro(o.slice(i + x.k.length)).replace(/ (su|a) \{[sv]\}/, (m, su) => ` <span>${su} <b>${sicuro(val)}</b></span>`);
}
