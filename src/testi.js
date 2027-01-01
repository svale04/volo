/* Tutti i testi del gioco, tranne i comandi */
export const MODI = {
  insieme: { nome: 'Tutti insieme', breve: 'O si atterra o si precipita.', regola: 'Siete una squadra. O atterrate tutti, o cadete tutti.' },
  sabotatore: { nome: "C'è un sabotatore", breve: 'Uno di voi vuole cadere. Da 4 giocatori.', regola: 'Uno di voi vince se l’aereo cade. Tra una fase e l’altra si vota chi buttare giù.' },
  butta: { nome: 'Chi si butta?', breve: 'Il bottino sale finché voli. Ti lanci o resti?', regola: 'Il bottino sale finché voli. Chi si lancia incassa. Chi atterra triplica. Chi cade perde tutto.' },
};
export const STORIA = 'Volo 104, Bari-Milano. Il comandante Svale ha mangiato la parmigiana di zia Anna ed è svenuto. Il copilota non esiste. Mineccia aspetta a Milano per il compleanno: fate atterrare questo aereo.';
export const COME = 'L’ordine che leggi riguarda quasi sempre un comando che ha un altro. Urlaglielo.';
export const TRATTA = [
  { nome: 'Decollo', da: 'Bari', fatto: 'Autorizzati al decollo.', novita: 'Aria calma. Godetevela.' },
  { nome: 'Salita', da: 'Sopra il Gargano', fatto: 'Sta uscendo olio dal pannello. Poco, per ora.', novita: 'Schizzi d’olio sulle targhette: si puliscono col dito.' },
  { nome: 'Crociera', da: 'Sopra il Gran Sasso', fatto: 'Quota di crociera. Qualcuno ha toccato i cavi.', novita: 'Due cabine possono scambiarsi i comandi.' },
  { nome: 'Temporale', da: 'Sopra la Romagna', fatto: 'Milano non dà la pista. Si aspetta in volo, di notte, dentro un temporale.', novita: 'A ogni fulmine le targhette si spengono.' },
  { nome: 'Atterraggio', da: 'Milano in vista', fatto: 'È l’alba. La pista è libera, il carburante quasi finito.', novita: 'Olio, scambi e buio. Tutto insieme.' },
];
export const EMERGENZA = {
  turbolenza: { nome: 'Turbolenza', tv: 'Fermi tutti!', tel: 'Fermo immobile', dito: 'Tieni il dito fermo qui', ok: 'Immobili come statue' },
  motore: { nome: 'Motore spento', tv: 'Scuotete i telefoni!', tel: 'Scuoti il telefono', dito: 'Pompa: tocca veloce', ok: 'Motore ripartito' },
  ostacolo: { nome: 'Ostacolo', tv: ['Inclinate tutti a sinistra!', 'Inclinate tutti a destra!'], tel: ['Inclina a sinistra', 'Inclina a destra'], dito: 'Tieni premuta la freccia', ok: 'Schivato' },
  ispettore: { nome: 'Ispettore a bordo', tv: 'Telefoni a faccia in giù!', tel: 'Telefono a faccia in giù', dito: 'Copri lo schermo col pollice', ok: 'Non ha visto niente' },
};
export const GIORNALE = {
  testata: "L'Eco della Pista",
  motto: 'Voli, ritardi e coincidenze perse',
  atterrati: ['Passeggeri atterrano da soli: «Il manuale era in inglese»', 'Comandante sviene, i passeggeri litigano, l’aereo atterra', 'Volo 104 arriva in orario: la compagnia apre un’inchiesta', 'Atterraggio perfetto, nessuno sa spiegare come'],
  caduti: ['Volo 104 ammara: bagagli consegnati a riva', 'Ammaraggio riuscito, il parcheggio meno', 'Premono tutti i tasti tranne quello giusto', '«Gliel’avevo detto io»: parlano tutti insieme i passeggeri in salvo'],
  fuoripista: ['Mancata la pista, centrato il parcheggio', 'Atterrano nel campo accanto: «Era libero»', 'Atterraggio riuscito, aeroporto sbagliato'],
  vuoto: ['Si buttano tutti: l’aereo atterra da solo, meglio', 'Volo 104 arriva vuoto e in anticipo'],
  sab: { si: ['«Ho solo premuto un tasto», confessa', '«Volevo il rimborso», confessa'], no: ['«Volevo il rimborso», ammette. Avrà un buono sconto', 'Viaggerà in stiva'] },
  sotto: {
    atterrati: 'Tutti salvi. Mineccia ha spento le candeline in aeroporto. Unica vittima la parmigiana di zia Anna.',
    caduti: 'Tutti salvi sugli scivoli. Unica vittima la parmigiana di zia Anna, affondata con la cappelliera.',
    fuoripista: 'Passeggeri illesi. La parmigiana di zia Anna è stata trovata a quaranta metri, ancora tiepida.',
    vuoto: 'Cielo pieno di paracadute, nessun ferito. Per la parmigiana di zia Anna il paracadute non c’era.',
  },
  svale: ['Il comandante Svale: «La parmigiana era buona»', 'Svale si sveglia e chiede: «Siamo partiti?»', 'Svale: «Ho solo riposato gli occhi»'],
};
export const PREMI = {
  urlatore: { nome: "Urlatore dell'anno", d: n => n === 1 ? '1 ordine urlato e ascoltato' : `${n} ordini urlati e ascoltati` },
  burro: { nome: 'Dito di burro', d: n => (!n ? 'sulla fiducia' : n === 1 ? '1 comando toccato a caso' : `${n} comandi toccati a caso`) },
  fata: { nome: 'Mani di fata', d: n => n === 1 ? '1 comando azzeccato' : `${n} comandi azzeccati` },
  eroe: { nome: 'Eroe del volo 104', d: n => (!n ? 'non si è mosso dal posto, e conta' : n === 1 ? '1 salvataggio all’ultimo secondo' : `${n} salvataggi all’ultimo secondo`) },
};
export const MANCATO = ['Nessuno ha ascoltato', 'Troppo tardi', 'Ordine ignorato', 'Silenzio in cabina'];
