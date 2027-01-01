// Le cinque tratte: luce, aria, paesaggio. L'aereo vola sempre verso -Z.
// sole: [altezza°, azimut°] (0 = davanti, 90 = destra, -90 = sinistra, 180 = dietro)
// tinta: correzione colore finale (alza, gamma, guadagna, satura); bagnato: quanto riflette l'asfalto
// neb: estinzione dell'aria per metro (r,g,b); nubi: quante, dimensione e densità
export const TRATTE = [
  { nome: 'mattino', bagnato: 0.22, tinta: { alza: [0, 0.002, 0.006], gamma: [1, 1, 1.01], guadagna: [1.02, 1.01, 1], satura: 1.06 }, sole: [27, -118], forza: 20, torbido: 0.9, esposizione: 0.33,
    terra: 'costa', tessera: 15000, rilievo: 760, livelloMare: 0.2, mare: [0.006, 0.040, 0.062],
    neb: [1.7e-5, 2.5e-5, 3.6e-5], cirri: 0.55, nubi: { n: 1, coperta: 0.42, tinta: 1 }, mareNubi: 0 },
  { nome: 'pomeriggio', bagnato: 0.1, tinta: { alza: [0.004, 0.002, 0], gamma: [1.01, 1, 0.98], guadagna: [1.03, 1, 0.96], satura: 1.04 }, sole: [36, -66], forza: 20, torbido: 1.9, esposizione: 0.31,
    terra: 'campi', tessera: 11000, rilievo: 420, livelloMare: -1, mare: [0.02, 0.05, 0.05],
    neb: [2.6e-5, 3.2e-5, 4.2e-5], cirri: 0.3, nubi: { n: 1, coperta: 0.55, tinta: 1 }, mareNubi: 0 },
  { nome: 'tramonto', bagnato: 0.2, tinta: { alza: [0.002, 0, 0.012], gamma: [1, 0.99, 1.02], guadagna: [1.04, 0.99, 0.95], satura: 1.05 }, sole: [4.2, -16], forza: 20, torbido: 1.1, esposizione: 0.58, tinte: [[1.18, 0.84, 0.66], [0.88, 0.88, 1.10], [0.52, 0.84, 1.38]],
    terra: 'alpi', tessera: 19000, rilievo: 3300, livelloMare: -1, mare: [0.01, 0.03, 0.05],
    neb: [1.7e-5, 2.1e-5, 2.7e-5], cirri: 0.9, nubi: { n: 0.55, coperta: 0.4, tinta: 1 }, mareNubi: 2450, condensa: 1 },
  { nome: 'temporale', bagnato: 1, tinta: { alza: [0, 0.003, 0.008], gamma: [0.97, 1, 1.04], guadagna: [0.97, 1, 1.04], satura: 0.92 }, sole: [34, -104], forza: 0.55, torbido: 3.0, esposizione: 2.3, notte: 1,
    terra: 'citta', tessera: 13000, rilievo: 180, livelloMare: 0.1, mare: [0.002, 0.005, 0.009],
    neb: [4.2e-5, 4.4e-5, 4.8e-5], cirri: 0.5, nubi: { n: 1, coperta: 0.75, tinta: 0.5 }, mareNubi: 0, pioggia: 1 },
  { nome: 'alba', bagnato: 0.36, tinta: { alza: [0.006, 0.002, 0.010], gamma: [1.02, 1, 1.01], guadagna: [1.03, 1, 0.99], satura: 1.02 }, sole: [8, 34], forza: 20, torbido: 1.3, esposizione: 0.56, tinte: [[1.22, 0.84, 0.74], [1.04, 0.90, 1.06], [0.78, 0.96, 1.24]],
    terra: 'campi', tessera: 13000, rilievo: 260, livelloMare: -1, mare: [0.01, 0.03, 0.05], cime: 1,
    neb: [2.9e-5, 3.3e-5, 3.9e-5], cirri: 1.0, nubi: { n: 0.35, coperta: 0.30, tinta: 1 }, mareNubi: 190, densaNubi: 0.62 },
]
