/* I comandi di bordo, divisi in cinque capitoli: uno per tratta, tutti dentro la stessa storia
   (la famiglia vola alla festa a sorpresa per il compleanno di Mineccia, il comandante è svenuto per la parmigiana di zia Anna).
   t: b bottone, l levetta, c cursore, m manopola, h da tenere premuto.
   k è la targhetta: compare sempre, identica, dentro l'ordine. */
const b = (k, o) => ({ t: 'b', k, o });
const h = (k, o) => ({ t: 'h', k, o });
const l = (k, o, s) => ({ t: 'l', k, o, s });
const m = (k, o, s) => ({ t: 'm', k, o, s });
const c = (k, o) => ({ t: 'c', k, o });

const CAPITOLI = [
  /* 1. Il decollo: sistemare l'aereo e far sedere i parenti */
  [
    b('Portellone', 'Chiudi il Portellone'),
    b('Cinture', 'Allaccia le Cinture'),
    b('Cappelliera', 'Chiudi la Cappelliera'),
    b('Annuncio', "Fai l'Annuncio di benvenuto"),
    b('Hostess', 'Chiama la Hostess'),
    b('Salvagente', 'Mostra il Salvagente'),
    b('Ruote', 'Ritira le Ruote'),
    b('Valigia', 'Spingi la Valigia di zio Mimmo'),
    b('Check-in', 'Timbra il Check-in'),
    l('Tendina', 'Metti la Tendina su {s}', ['Alzata', 'Abbassata']),
    l('Telefonini', 'Metti i Telefonini su {s}', ['Spenti', 'Uso in aereo']),
    l('Aria', "Metti l'Aria su {s}", ['Fredda', 'Tiepida']),
    l('Tavolino', 'Metti il Tavolino su {s}', ['Aperto', 'Chiuso']),
    l('Schienale', 'Metti lo Schienale su {s}', ['Dritto', 'Sdraiato']),
    l('Nonna', 'Metti la Nonna su {s}', ['Corridoio', 'Finestrino']),
    c('Flap', 'Flap a {v}'),
    c('Manetta', 'Manetta a {v}'),
    c('Ossigeno', 'Ossigeno a {v}'),
    c('Saluti', 'Saluti ai parenti a {v}'),
    c('Gentilezza', 'Gentilezza a {v}'),
    m('Rotta', 'Gira la Rotta su {s}', ['Milano', 'Mare', 'Boh']),
    m('Radio', 'Gira la Radio su {s}', ['Notizie', 'Partita', 'Liscio']),
    m('Bagaglio', 'Gira il Bagaglio su {s}', ['Stiva', 'Cabina', 'In braccio']),
    m('Cuscino', 'Gira il Cuscino su {s}', ['Collo', 'Schiena', 'Vicino']),
    h('Cloche', 'Tieni la Cloche'),
    h('Freno', 'Tieni il Freno a mano'),
    h('Passeggino', 'Tieni il Passeggino'),
  ],
  /* 2. Il pranzo: zia Anna ha aperto la cucina di bordo */
  [
    b('Forno', 'Accendi il Forno'),
    b('Parmigiana', 'Allontana la Parmigiana'),
    b('Carrello', 'Manda avanti il Carrello del pranzo'),
    b('Tovaglioli', 'Distribuisci i Tovaglioli'),
    b('Scarpetta', 'Fai la Scarpetta'),
    b('Bis', 'Porta il Bis allo zio'),
    b('Caffè', 'Servi il Caffè'),
    b('Cappa', 'Accendi la Cappa, fa fumo'),
    b('Zia Anna', 'Ringrazia Zia Anna'),
    l('Mozzarella', 'Metti la Mozzarella su {s}', ['Bufala', 'Fiordilatte']),
    l('Acqua', "Metti l'Acqua su {s}", ['Liscia', 'Gassata']),
    l('Tovaglia', 'Metti la Tovaglia su {s}', ['Buona', 'Di plastica']),
    l('Dieta', 'Metti la Dieta su {s}', ['Oggi', 'Lunedì']),
    l('Grembiule', 'Metti il Grembiule su {s}', ['Pulito', 'Macchiato']),
    l('Pane', 'Metti il Pane su {s}', ['Fresco', 'Di ieri']),
    c('Ragù', 'Ragù a {v}'),
    c('Peperoncino', 'Peperoncino a {v}'),
    c('Lasagna', 'Strati di Lasagna a {v}'),
    c('Formaggio', 'Formaggio a {v}'),
    c('Basilico', 'Basilico a {v}'),
    m('Pasta', 'Gira la Pasta su {s}', ['Cruda', 'Al dente', 'Scotta']),
    m('Vino', 'Gira il Vino su {s}', ['Rosso', 'Bianco', 'Della casa']),
    m('Fritto', 'Gira il Fritto su {s}', ['Patate', 'Pesce', 'Zucchine']),
    m('Gelato', 'Gira il Gelato su {s}', ['Cono', 'Coppetta', 'Per terra']),
    h('Coperchio', 'Tieni giù il Coperchio'),
    h('Pentola', 'Tieni ferma la Pentola'),
    h('Vassoio', 'Tieni dritto il Vassoio'),
  ],
  /* 3. La festa: gli invitati non aspettano di arrivare */
  [
    b('Spumante', 'Stappa lo Spumante'),
    b('Torta', 'Taglia la Torta'),
    b('Palloncini', 'Gonfia i Palloncini'),
    b('Candeline', 'Accendi le Candeline'),
    b('Foto', 'Scatta la Foto di gruppo'),
    b('Trenino', 'Fai partire il Trenino'),
    b('Applauso', "Fai partire l'Applauso"),
    b('Regalo', 'Incarta il Regalo'),
    b('Discorso', 'Interrompi il Discorso dello zio'),
    l('Suocera', 'Metti la Suocera su {s}', ['Balla', 'Critica']),
    l('Cravatta', 'Metti la Cravatta su {s}', ['Al collo', 'In testa']),
    l('Tacchi', 'Metti i Tacchi su {s}', ['Ai piedi', 'In mano']),
    l('Karaoke', 'Metti il Karaoke su {s}', ['Acceso', 'Spento']),
    l('Faretti', 'Metti i Faretti su {s}', ['Romantici', 'Discoteca']),
    l('Cappellini', 'Metti i Cappellini su {s}', ['Dritti', 'Storti']),
    c('Musica', 'Musica a {v}'),
    c('Coriandoli', 'Coriandoli a {v}'),
    c('Commozione', 'Commozione a {v}'),
    c('Limoncello', 'Limoncello a {v}'),
    c('Gioia', 'Gioia a {v}'),
    m('Ballo', 'Gira il Ballo su {s}', ['Lento', 'Pizzica', 'Liscio']),
    m('Cantante', 'Gira il Cantante su {s}', ['Intonato', 'Stonato', 'Sparito']),
    m('Bambini', 'Gira i Bambini su {s}', ['Dormono', 'Corrono', 'Urlano']),
    m('Animatore', "Gira l'Animatore su {s}", ['Arriva', 'Piange', 'Dorme']),
    h('Nota', 'Tieni la Nota finale'),
    h('Pignatta', 'Tieni la Pignatta'),
    h('Festone', 'Tieni su il Festone'),
  ],
  /* 4. Il temporale: l'aereo perde colpi, i parenti pregano */
  [
    b('Parafulmine', 'Accendi il Parafulmine'),
    b('Santino', 'Bacia il Santino'),
    b('Tergicristallo', 'Aziona il Tergicristallo'),
    b('Torcia', 'Accendi la Torcia'),
    b('Coperta', 'Stendi la Coperta'),
    b('Salvavita', 'Riattacca il Salvavita'),
    b('Secchio', 'Metti il Secchio, piove dentro'),
    b('Sirena', 'Spegni la Sirena'),
    b('Camomilla', 'Servi la Camomilla'),
    l('Generatore', 'Metti il Generatore su {s}', ['Principale', 'Di riserva']),
    l('Antenna', "Metti l'Antenna su {s}", ['Dritta', 'Storta']),
    l('Oblò', "Metti l'Oblò su {s}", ['Asciutto', 'Tappato']),
    l('Mascherine', 'Metti le Mascherine su {s}', ['Su', 'Giù']),
    l('Radar', 'Metti il Radar su {s}', ['Nuvole', 'Montagne']),
    l('Copilota', 'Metti il Copilota su {s}', ['Sveglio', 'Russa']),
    c('Assetto', 'Assetto a {v}'),
    c('Coraggio', 'Coraggio a {v}'),
    c('Preghiere', 'Preghiere a {v}'),
    c('Riscaldamento', 'Riscaldamento a {v}'),
    c('Fari', 'Fari a {v}'),
    m('Meteo', 'Gira il Meteo su {s}', ['Pioggia', 'Grandine', 'Boh']),
    m('Stabilizzatore', 'Gira lo Stabilizzatore su {s}', ['Morbido', 'Rigido', 'Nervoso']),
    m('Batteria', 'Gira la Batteria su {s}', ['Uno', 'Due', 'Scarica']),
    m('Uscita', "Gira l'Uscita su {s}", ['Destra', 'Sinistra', 'Nessuna']),
    h('Ombrello', "Tieni l'Ombrello sul quadro"),
    h('Fusibile', 'Tieni dentro il Fusibile'),
    h('Nastro', 'Tieni il Nastro adesivo'),
  ],
  /* 5. L'arrivo: svegliare Svale, trovare la pista, non far tardi alla festa */
  [
    b('Sveglia', 'Suona la Sveglia'),
    b('Torre', 'Avvisa la Torre'),
    b('Ruotino', 'Sblocca il Ruotino'),
    b('Pista', 'Illumina la Pista'),
    b('Schiaffetto', 'Dai lo Schiaffetto a Svale'),
    b('Clacson', 'Suona il Clacson'),
    b('Scivolo', 'Prepara lo Scivolo'),
    b('Taxi', 'Prenota il Taxi per la festa'),
    b('Mineccia', 'Distrai Mineccia al telefono'),
    l('Parcheggio', 'Metti il Parcheggio su {s}', ['Strisce', 'Doppia fila']),
    l('Comandante', 'Metti il Comandante su {s}', ['Seduto', 'Sdraiato']),
    l('Paracadute', 'Metti il Paracadute su {s}', ['Piegato', 'Pronto']),
    l('Specchietto', 'Metti lo Specchietto su {s}', ['Aperto', 'Chiuso']),
    l('Passaporto', 'Metti il Passaporto su {s}', ['In tasca', 'Perso']),
    l('Trucco', 'Metti il Trucco su {s}', ['Perfetto', 'Colato']),
    c('Frenata', 'Frenata a {v}'),
    c('Discesa', 'Discesa a {v}'),
    c('Alettoni', 'Alettoni a {v}'),
    c('Pazienza', 'Pazienza a {v}'),
    c('Profumo', 'Profumo a {v}'),
    m('Atterraggio', "Gira l'Atterraggio su {s}", ['Dolce', 'Così così', 'Coraggioso']),
    m('Vento', 'Gira il Vento su {s}', ['Davanti', 'Dietro', 'Di lato']),
    m('Navetta', 'Gira la Navetta su {s}', ['Arriva', 'Piena', 'Partita']),
    m('Tappeto', 'Gira il Tappeto su {s}', ['Rosso', 'Verde', 'Arrotolato']),
    h('Volante', 'Tieni il Volante'),
    h('Fiato', 'Tieni il Fiato'),
    h('Muso', 'Tieni su il Muso'),
  ],
];

export const COMANDI = [];
CAPITOLI.forEach((lista, cap) => lista.forEach(x => COMANDI.push(Object.assign({ id: COMANDI.length, cap }, x))));

/* Quanti valori può avere un comando (0 = contatore di pressioni) */
export const quanti = x => (x.t === 'l' ? 2 : x.t === 'm' ? 3 : x.t === 'c' ? 5 : 0);

export function testoOrdine(id, v) {
  const x = COMANDI[id];
  if (!x) return '';
  return x.o.replace('{v}', v).replace('{s}', x.s ? x.s[v] : '');
}
