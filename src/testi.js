/* Tutti i testi del gioco, tranne i comandi */
export const MODI = {
  insieme: { nome: 'Tutti insieme', breve: 'O si atterra o si precipita.', regola: 'Siete una squadra. O atterrate tutti, o cadete tutti.' },
  sabotatore: { nome: "C'è un sabotatore", breve: 'Uno di voi vuole cadere. Da 4 giocatori.', regola: 'Uno di voi vince se l’aereo cade. A ogni scalo si vota chi buttare giù.' },
  butta: { nome: 'Chi si butta?', breve: 'Il bottino sale finché voli. Ti lanci o resti?', regola: 'Il bottino sale finché voli. Chi si lancia incassa. Chi atterra triplica. Chi cade perde tutto.' },
};
export const TRATTA = [
  { nome: 'Mattino', da: 'Brindisi', novita: 'Aria calma. Godetevela.' },
  { nome: 'Pomeriggio', da: 'Scalo di Matera', novita: 'Schizzi di sugo sulle targhette: si puliscono col dito.' },
  { nome: 'Tramonto', da: 'Scalo di Ischia', novita: 'Due cabine possono scambiarsi i comandi.' },
  { nome: 'Temporale', da: 'Scalo di Gallipoli', novita: 'A ogni fulmine le targhette si spengono.' },
  { nome: 'Alba', da: 'Scalo di Alberobello', novita: 'Sugo, scambi e buio. Tutto insieme.' },
];
export const EMERGENZA = {
  turbolenza: { nome: 'Turbolenza', tv: 'Fermi tutti!', tel: 'Fermo immobile', dito: 'Tieni il dito fermo qui', ok: 'Bravo, una statua' },
  motore: { nome: 'Motore spento', tv: 'Scuotete i telefoni!', tel: 'Scuoti il telefono', dito: 'Pompa: tocca veloce', ok: 'Motore ripartito' },
  ostacolo: { nome: 'Ostacolo', tv: ['Inclinate tutti a sinistra!', 'Inclinate tutti a destra!'], tel: ['Inclina a sinistra', 'Inclina a destra'], dito: 'Tieni premuta la freccia', ok: 'Schivato' },
  ispettore: { nome: 'Ispettore a bordo', tv: 'Telefoni a faccia in giù!', tel: 'Telefono a faccia in giù', dito: 'Copri lo schermo col pollice', ok: 'Non ha visto niente' },
  passa: { nome: 'Cambio di posto', tv: 'Passate il telefono a destra!', tel: 'Passa il telefono a destra', dito: 'Chi lo riceve tocca qui', ok: 'Ben arrivato' },
};
export const GIORNALE = {
  testata: "L'Eco della Pista",
  motto: 'Quotidiano di voli, appigli e condomini',
  atterrati: ['Atterrano urlando: «Era tutto sotto controllo»', 'Il volo 104 tocca terra, la terra ringrazia', 'Miracolo sulla pista 3: nessuno sapeva cosa stava facendo', 'Salvi per un cornetto: la cronaca dei dieci minuti', 'Comandante sviene, i passeggeri litigano, l’aereo atterra'],
  caduti: ['Ammaraggio perfetto, peccato fosse previsto un aeroporto', 'Tutti salvi, dispersa la parmigiana', 'Il volo 104 arriva in anticipo, ma in mare', '«Gliel’avevo detto io»: parlano tutti insieme i superstiti', 'Aereo a mollo, bagnanti chiedono silenzio'],
  fuoripista: ['Mancata la pista, centrato il campo di carciofi', 'Parcheggiano un aereo in doppia fila', 'Atterraggio riuscito, aeroporto sbagliato', 'L’aereo si ferma nell’orto: «Cercavamo basilico»'],
  vuoto: ['Si buttano tutti: l’aereo atterra da solo, offeso', 'Pilota automatico resta solo e si commuove', 'A bordo nessuno: il carrello delle bibite chiede l’asilo politico'],
  sab: { si: ['Il sabotatore esulta: «Odio i finestrini»', 'Era tutto un piano, e pure fatto male'], no: ['Smascherato il sabotatore: «Volevo scendere prima»', 'Sabotatore sconfitto da gente che urla «Ragù»'] },
  sotto: {
    atterrati: 'Nessun ferito. La parmigiana, sistemata in cappelliera senza cintura, non ce l’ha fatta.',
    caduti: 'Si salvano tutti scivolando sugli scivoli. Non la parmigiana, rimasta al suo posto fino all’ultimo.',
    fuoripista: 'Illesi passeggeri e carciofi. La parmigiana è stata trovata a quaranta metri, ancora tiepida.',
    vuoto: 'Cieli pieni di paracadute, nessun ferito. La parmigiana non aveva il paracadute.',
  },
  svale: ['Il comandante Svale: «Ho solo riposato gli occhi»', 'Svale si sveglia e chiede: «Siamo partiti?»', 'Svale: «Dormivo, ma con autorità»'],
};
export const PREMI = {
  urlatore: { nome: "Urlatore dell'anno", d: n => `${n} ordini urlati e ascoltati` },
  burro: { nome: 'Dito di burro', d: n => (n ? `${n} comandi toccati a caso` : 'sulla fiducia') },
  fata: { nome: 'Mani di fata', d: n => `${n} comandi azzeccati` },
  eroe: { nome: 'Eroe del volo 104', d: n => (n ? `${n} salvataggi all’ultimo secondo` : 'è rimasto seduto, e conta') },
};
export const MANCATO = ['Nessuno ha ascoltato', 'Troppo tardi', 'Ordine ignorato', 'Silenzio in cabina'];
