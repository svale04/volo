// Le cinque tratte: luce, aria, paesaggio. L'aereo vola sempre verso -Z.
// sole: [altezza°, azimut°] (0 = davanti, 90 = destra, -90 = sinistra, 180 = dietro)
// tinta: correzione colore finale (alza, gamma, guadagna, satura); bagnato: quanto riflette l'asfalto
// neb: estinzione dell'aria per metro (r,g,b); nubi: quante, dimensione e densità
export const TRATTE = [
  { nome: 'mattino', bagnato: 0.22, tinta: { alza: [0, 0.002, 0.002], gamma: [1, 1, 1.01], guadagna: [1.02, 1.01, 1], satura: 1.06 }, sole: [27, -118], forza: 20, torbido: 0.9, esposizione: 0.30, pulito: 0.88, tinte: [[0.90, 0.97, 1.16], [0.86, 0.96, 1.20], [0.96, 1.0, 1.06]],
    terra: 'bari', parte: [0.86, 0.50], rotta: 290, scalo: [0.385, 0.352, 72, 50], base: 0, mare: [0.003, 0.017, 0.027],
    neb: [1.25e-5, 1.6e-5, 2.1e-5], cirri: 0.55, nubi: { n: 0.8, coperta: 0.44, tinta: 1, spes: 1700, vuoto: 2600 }, chiuso: [1, 0, 0, 0], mareNubi: 0 },
  { nome: 'pomeriggio', bagnato: 0.1, tinta: { alza: [0.004, 0.002, 0], gamma: [1.01, 1, 0.98], guadagna: [1.03, 1, 0.96], satura: 1.04 }, sole: [21, -27], forza: 20, torbido: 1.5, esposizione: 0.31, pulito: 0.8, tinte: [[0.95, 0.98, 1.14], [0.87, 0.96, 1.20], [0.96, 1.0, 1.07]],
    terra: 'foggia', luccica: 3.2, parte: [0.90, 0.33], rotta: 255, base: 0, mare: [0.004, 0.022, 0.032],
    neb: [1.6e-5, 2.1e-5, 3.0e-5], cirri: 0.3, nubi: { n: 0.8, coperta: 0.46, tinta: 1, spes: 1800, vuoto: 2400 }, chiuso: [0, 1, 0, 0.2], mareNubi: 0 },
  { nome: 'tramonto', bagnato: 0.2, tinta: { alza: [0.002, 0.001, 0.003], gamma: [1, 1, 1], guadagna: [1.03, 1, 0.95], satura: 1.05 }, sole: [9, 38], forza: 20, torbido: 1.1, esposizione: 0.58, opposto: 0.8, tinte: [[1.18, 0.84, 0.66], [1.02, 0.92, 0.90], [0.52, 0.86, 1.24]],
    terra: 'gransasso', parte: [0.94, 0.74], rotta: 305, base: 600, mare: [0.005, 0.022, 0.040],
    neb: [1.1e-5, 1.5e-5, 2.1e-5], cirri: 0.9, nubi: { n: 0.9, coperta: 0.44, tinta: 1, misura: 0.7, vuoto: 1800, spes: 1700 }, mareNubi: 0, condensa: 1 },
  { nome: 'temporale', bagnato: 1, tinta: { alza: [0, 0.003, 0.008], gamma: [0.97, 1, 1.04], guadagna: [0.97, 1, 1.04], satura: 0.92 }, sole: [34, -104], forza: 0.55, torbido: 3.0, esposizione: 2.3, notte: 1,
    terra: 'romagna', parte: [0.76, 0.60], rotta: 314, base: 0, mare: [0.002, 0.005, 0.009],
    neb: [2.4e-5, 2.6e-5, 3.0e-5], cirri: 0.5, nubi: { n: 1, coperta: 0.62, tinta: 1.5, spes: 2600, vuoto: 1500 }, mareNubi: 0, pioggia: 1, chiuso: [1, 0, 0, -1.869] },
  { nome: 'alba', bagnato: 0, tinta: { alza: [0.004, 0.003, 0.005], gamma: [1.02, 1, 1.01], guadagna: [1.03, 1, 0.99], satura: 1.02 }, sole: [8, 34], forza: 20, torbido: 1.3, esposizione: 0.56, opposto: 0.8, tinte: [[1.22, 0.84, 0.74], [1.02, 0.95, 0.98], [0.74, 0.97, 1.20]],
    terra: 'milano', parte: [0.57, 0.93], rotta: 346, scalo: [0.545, 0.735, 348, 225], chiuso: [0, 0, 1, 0], base: 200, mare: [0.006, 0.022, 0.034], cime: 1,
    neb: [1.5e-5, 1.9e-5, 2.5e-5], cirri: 1.0, nubi: { n: 0.35, coperta: 0.40, tinta: 1, vuoto: 3000, spes: 1400 }, mareNubi: 0 },
]
