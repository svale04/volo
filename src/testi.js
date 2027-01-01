/* Tutti i testi del gioco, tranne i comandi */
export const MODI = {
  insieme: { nome: 'Tutti insieme', breve: 'O si atterra o si precipita.', regola: 'Siete una squadra. O atterrate tutti, o cadete tutti.' },
  sabotatore: { nome: "C'è un sabotatore", breve: 'Uno di voi vuole cadere. Da 4 giocatori.', regola: 'Uno di voi vince se l’aereo cade. A ogni scalo si vota chi buttare giù.' },
  butta: { nome: 'Chi si butta?', breve: 'Il bottino sale finché voli. Ti lanci o resti?', regola: 'Il bottino sale finché voli. Chi si lancia incassa. Chi atterra triplica. Chi cade perde tutto.' },
};
export const STORIA = 'Volo 104, Brindisi-Milano. Il comandante Svale ha mangiato la parmigiana di zia Anna ed è svenuto. Il copilota non esiste. Mineccia aspetta a Milano per il compleanno: fate atterrare questo aereo.';
export const COME = 'L’ordine che leggi riguarda quasi sempre un comando che ha un altro. Urlaglielo.';
export const TRATTA = [
  { nome: 'Decollo', ora: 'mattino', da: 'Brindisi', fatto: 'Autorizzati al decollo.', novita: 'Aria calma. Godetevela.' },
  { nome: 'Salita', ora: 'pomeriggio', da: 'Scalo tecnico a Bari', fatto: 'Rifornimento fatto. Perde olio, ma poco.', novita: 'Schizzi d’olio sulle targhette: si puliscono col dito.' },
  { nome: 'Crociera', ora: 'tramonto', da: 'Scalo tecnico a Napoli', fatto: 'I meccanici hanno rimontato i pannelli. A memoria.', novita: 'Due cabine possono scambiarsi i comandi.' },
  { nome: 'Temporale', ora: 'notte', da: 'Scalo tecnico a Roma', fatto: 'Meteo in peggioramento su tutta la rotta.', novita: 'A ogni fulmine le targhette si spengono.' },
  { nome: 'Atterraggio', ora: 'alba', da: 'Scalo tecnico a Bologna', fatto: 'Ultima tratta. Milano in vista.', novita: 'Olio, scambi e buio. Tutto insieme.' },
];
export const EMERGENZA = {
  turbolenza: { nome: 'Turbolenza', tv: 'Fermi tutti!', tel: 'Fermo immobile', dito: 'Tieni il dito fermo qui', ok: 'Immobili come statue' },
  motore: { nome: 'Motore spento', tv: 'Scuotete i telefoni!', tel: 'Scuoti il telefono', dito: 'Pompa: tocca veloce', ok: 'Motore ripartito' },
  ostacolo: { nome: 'Ostacolo', tv: ['Inclinate tutti a sinistra!', 'Inclinate tutti a destra!'], tel: ['Inclina a sinistra', 'Inclina a destra'], dito: 'Tieni premuta la freccia', ok: 'Schivato' },
  ispettore: { nome: 'Ispettore a bordo', tv: 'Telefoni a faccia in giù!', tel: 'Telefono a faccia in giù', dito: 'Copri lo schermo col pollice', ok: 'Non ha visto niente' },
  passa: { nome: 'Cambio di posto', tv: 'Passate il telefono a destra!', tel: 'Passa il telefono a destra', dito: 'Chi lo riceve tocca qui', ok: 'Ben arrivato' },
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
  urlatore: { nome: "Urlatore dell'anno", d: n => `${n} ordini urlati e ascoltati` },
  burro: { nome: 'Dito di burro', d: n => (n ? `${n} comandi toccati a caso` : 'sulla fiducia') },
  fata: { nome: 'Mani di fata', d: n => `${n} comandi azzeccati` },
  eroe: { nome: 'Eroe del volo 104', d: n => (n ? `${n} salvataggi all’ultimo secondo` : 'è rimasto seduto, e conta') },
};
export const MANCATO = ['Nessuno ha ascoltato', 'Troppo tardi', 'Ordine ignorato', 'Silenzio in cabina'];
