// Le cinque tratte: luce, aria, paesaggio. L'aereo vola sempre verso -Z.
// sole: [altezza°, azimut°] (0 = davanti, 90 = destra, -90 = sinistra, 180 = dietro)
// neb: estinzione dell'aria per metro (r,g,b); nubi: quante, dimensione e densità
export const TRATTE = [
  { nome: 'mattino', sole: [27, -118], forza: 20, torbido: 1.0, esposizione: 0.21,
    terra: 'costa', tessera: 15000, rilievo: 1150, livelloMare: 0.2, mare: [0.006, 0.040, 0.062],
    neb: [1.1e-5, 1.9e-5, 3.1e-5], cirri: 0.55, nubi: { n: 1, coperta: 0.42, tinta: 1 }, mareNubi: 0 },
  { nome: 'pomeriggio', sole: [36, -66], forza: 20, torbido: 2.2, esposizione: 0.20,
    terra: 'campi', tessera: 11000, rilievo: 420, livelloMare: -1, mare: [0.02, 0.05, 0.05],
    neb: [2.6e-5, 3.2e-5, 4.2e-5], cirri: 0.3, nubi: { n: 1, coperta: 0.55, tinta: 1 }, mareNubi: 0 },
  { nome: 'tramonto', sole: [3.2, -27], forza: 20, torbido: 1.5, esposizione: 0.62, tinte: [[1.25, 0.86, 0.62], [1.02, 0.86, 1.02], [0.72, 0.92, 1.30]],
    terra: 'alpi', tessera: 19000, rilievo: 3300, livelloMare: -1, mare: [0.01, 0.03, 0.05],
    neb: [1.7e-5, 2.1e-5, 2.7e-5], cirri: 0.9, nubi: { n: 0.55, coperta: 0.4, tinta: 1 }, mareNubi: 1 },
  { nome: 'temporale', sole: [34, -104], forza: 0.55, torbido: 3.0, esposizione: 2.3, notte: 1,
    terra: 'citta', tessera: 13000, rilievo: 180, livelloMare: 0.1, mare: [0.002, 0.005, 0.009],
    neb: [4.2e-5, 4.4e-5, 4.8e-5], cirri: 0.5, nubi: { n: 1, coperta: 0.75, tinta: 0.5 }, mareNubi: 0, pioggia: 1 },
  { nome: 'alba', sole: [6.5, 40], forza: 20, torbido: 1.5, esposizione: 0.52,
    terra: 'costa', tessera: 17000, rilievo: 1000, livelloMare: 0.33, mare: [0.008, 0.034, 0.05],
    neb: [2.4e-5, 2.9e-5, 3.6e-5], cirri: 1.0, nubi: { n: 0.7, coperta: 0.38, tinta: 1 }, mareNubi: 0 },
]
