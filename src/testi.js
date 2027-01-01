/* Tutti i testi del gioco, tranne i comandi */
export const MODI = {
  insieme: { nome: 'Tutti insieme', breve: 'O si atterra o si precipita.', regola: 'Siete una squadra. O atterrate tutti, o cadete tutti.' },
  sabotatore: { nome: "C'è un sabotatore", breve: 'Uno di voi odia i compleanni. Da 4 giocatori.', regola: 'Uno di voi non vuole che si arrivi alla festa: vince se l’aereo cade. A ogni scalo si vota chi buttare giù.' },
  butta: { nome: 'Chi si butta?', breve: 'Il bottino sale finché voli. Ti lanci o resti?', regola: 'Il bottino sale finché voli. Chi si lancia incassa. Chi atterra triplica. Chi cade perde tutto.' },
};
export const STORIA = 'La famiglia vola da Brindisi a Milano per il compleanno di Mineccia: festa a sorpresa, quindi zitti. Il comandante Svale ha assaggiato la parmigiana di zia Anna ed è svenuto. Tocca a voi: tenete su l’aereo e buoni i parenti.';
export const COME = 'L’ordine che leggi riguarda quasi sempre un comando che ha un altro. Urlaglielo.';
export const TRATTA = [
  { nome: 'Il decollo', ora: 'mattino', da: 'Brindisi', fatto: 'Si parte. I parenti vanno fatti sedere.', novita: 'Aria calma. Godetevela.' },
  { nome: 'Il pranzo', ora: 'pomeriggio', da: 'Scalo a Bari', fatto: 'Sale zia Anna con le teglie. Ha aperto la cucina di bordo.', novita: 'Schizzi di sugo sulle targhette: si puliscono col dito.' },
  { nome: 'La festa', ora: 'tramonto', da: 'Scalo a Napoli', fatto: 'Salgono gli invitati e il cantante. Nessuno vuole aspettare Milano.', novita: 'Si balla: due cabine possono scambiarsi i comandi.' },
  { nome: 'Il temporale', ora: 'notte', da: 'Scalo a Roma', fatto: 'Sale il mago della festa. Dice che il temporale non è colpa sua.', novita: 'A ogni fulmine le targhette si spengono.' },
  { nome: 'L’arrivo', ora: 'alba', da: 'Scalo a Bologna', fatto: 'Mineccia sta per tornare a casa. Siete in ritardo.', novita: 'Sugo, scambi e buio. Tutto insieme.' },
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
  motto: 'Voli, compleanni e coincidenze perse',
  atterrati: ['Arrivano alla festa con l’aereo: «Era l’unico parcheggio»', 'Atterrano urlando «Sorpresa!», Mineccia si sveglia', 'Parenti pilotano un aereo: «Più facile che mettersi d’accordo sul menù»', 'Comandante sviene, la famiglia litiga, l’aereo atterra'],
  caduti: ['Compleanno al mare, ma nessuno l’aveva deciso', 'Ammaraggio perfetto: invitati alla festa con la ciambella', 'Il volo 104 finisce in acqua, lo zio finisce il discorso', '«Gliel’avevo detto io»: parlano tutti insieme i parenti in salvo'],
  fuoripista: ['Mancata la pista, centrato il buffet', 'Parcheggiano un aereo in doppia fila sotto casa di Mineccia', 'Atterraggio riuscito, compleanno sbagliato'],
  vuoto: ['Si buttano tutti: l’aereo arriva da solo e mangia la torta', 'Parenti dal cielo sul balcone, Mineccia: «Bastava il citofono»'],
  sab: { si: ['«Non volevo fare il regalo», confessa', '«Il mio compleanno non se lo ricorda mai nessuno», confessa'], no: ['«Non volevo fare il regalo», ammette. Lo farà', 'Ora paga lui il ristorante'] },
  sotto: {
    atterrati: 'Tutti salvi e quasi puntuali. Unica vittima la parmigiana di zia Anna, che in fondo aveva cominciato lei.',
    caduti: 'Tutti salvi sugli scivoli. Unica vittima la parmigiana di zia Anna: affondata. I pesci non ringraziano.',
    fuoripista: 'Illesi parenti e invitati. La parmigiana di zia Anna è stata trovata a quaranta metri, ancora tiepida.',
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
