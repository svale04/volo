"""Misure condivise tra modello e texture dell'aereo."""
import math
import numpy as np

LUNG = 37.57
FUS = (4096, 1344)                                   # texture fusoliera: u = s / LUNG, v = teta / 2pi + .5 (sinistra in basso)
AL = 2048                                            # atlante ali e resto
ATL = dict(ala_su=(0, 0, 2048, 700), ala_giu=(0, 704, 2048, 440), der_sx=(0, 1148, 560, 430), der_dx=(564, 1148, 560, 430), gondola=(1128, 1148, 920, 430), coda_o=(0, 1582, 620, 300), pancia=(624, 1582, 620, 300), winglet=(0, 1886, 620, 158))
CAMPIONI = ['scuro', 'gomma', 'alluminio', 'caldo', 'primer', 'pneumatico', 'nero', 'bianco', 'titanio', 'spirale', 'giallo', 'strumenti', 'sedile', 'grigio', 'grigio_f', 'statore']
def cella(i): return 1250 + (i % 5) * 159, 1584 + (i // 5) * 116, 114 if i // 5 == 3 else 114
def atl(reg, a, b):
    x, y, w, h = ATL[reg]; a, b = np.broadcast_arrays(np.asarray(a, float), np.asarray(b, float)); return np.stack([(x + 2 + np.clip(a, 0, 1) * (w - 4)) / AL, (y + 2 + np.clip(b, 0, 1) * (h - 4)) / AL], -1)


def pchip(x, y):
    """Interpolazione cubica monotona."""
    x, y = np.array(x, float), np.array(y, float); h = np.diff(x); d = np.diff(y) / h; m = np.zeros_like(y); m[0], m[-1] = d[0], d[-1]
    for i in range(1, len(x) - 1):
        if d[i - 1] * d[i] > 0: w1, w2 = 2 * h[i] + h[i - 1], h[i] + 2 * h[i - 1]; m[i] = (w1 + w2) / (w1 / d[i - 1] + w2 / d[i])
    def f(q):
        q = np.clip(np.asarray(q, float), x[0], x[-1]); i = np.clip(np.searchsorted(x, q, side='right') - 1, 0, len(h) - 1); t = (q - x[i]) / h[i]
        return (1 + 2 * t) * (1 - t) ** 2 * y[i] + t * (1 - t) ** 2 * h[i] * m[i] + t * t * (3 - 2 * t) * y[i + 1] + t * t * (t - 1) * h[i] * m[i + 1]
    return f


_r = np.sqrt
_s = [0, .05, .15, .35, .65, 1.0, 1.5, 2.1, 2.7, 3.3, 4.0, 5.0, 6.6, 24.0, 26.5, 29.5, 32.5, 35.2, 36.9, 37.57]
_alto = [-.52, -.325, -.20, -.045, .135, .305, .58, .99, 1.36, 1.63, 1.83, 1.99, 2.07, 2.07, 2.07, 2.05, 1.95, 1.70, 1.45, 1.33]
_basso = [-.52, -.72, -.855, -1.025, -1.20, -1.345, -1.50, -1.65, -1.78, -1.875, -1.95, -2.03, -2.07, -2.07, -1.98, -1.50, -.66, .17, .72, .94]
_largo = [0, .205, .36, .56, .775, .96, 1.165, 1.36, 1.525, 1.655, 1.77, 1.89, 1.975, 1.975, 1.965, 1.76, 1.27, .70, .32, .17]
falto, fbasso, flargo = pchip(_r(_s), _alto), pchip(_r(_s), _basso), pchip(_r(_s), _largo)


def pelle(s, t):
    """Punto della fusoliera: s dalla punta, t angolo dall'alto (positivo = sinistra)."""
    s = np.asarray(s, float); q = np.sqrt(np.clip(s, 0, LUNG)); a, b, l = falto(q), fbasso(q), flargo(q)
    return np.stack(np.broadcast_arrays(-l * np.sin(t), (a + b) / 2 + (a - b) / 2 * np.cos(t), s - 17), -1)
def pelle_n(s, t):
    e = 2e-3; s = np.clip(np.asarray(s, float), .008, LUNG - .003); t = np.asarray(t, float)
    n = np.cross(pelle(s, t + e) - pelle(s, t - e), pelle(s + e, t) - pelle(np.maximum(s - e, 0), t)); n /= np.maximum(np.linalg.norm(n, axis=-1, keepdims=True), 1e-12)
    c = pelle(s, t); c = c - np.stack([0 * s, (falto(np.sqrt(s)) + fbasso(np.sqrt(s))) / 2, c[..., 2]], -1); return n * np.where((n * c).sum(-1, keepdims=True) < 0, -1, 1)
def teta(s, y): q = np.sqrt(np.asarray(s, float)); a, b = falto(q), fbasso(q); return np.arccos(np.clip((y - (a + b) / 2) / ((a - b) / 2), -1, 1))


FIN_L, FIN_H, FIN_Y, FIN_P = .40, .53, .50, .80
def finestrini(): return [(6.9 + i * FIN_P, FIN_Y) for i in range(29)]
def cabina():
    t = lambda s, y: (s, float(teta(s, y)))
    return [[(1.60, math.radians(2.6)), (2.52, math.radians(2.2)), t(2.74, 1.18), t(2.10, .60)],
            [t(2.19, .585), t(2.83, 1.17), t(3.28, 1.19), t(3.20, .54)],
            [t(3.30, .54), t(3.38, 1.18), t(3.80, 1.02), t(3.86, .60)]]
PORTA = (4.90, 5.72, -.66, 1.20)                     # anteriore sinistra, si stacca
PORTE = [('post', 30.55, 31.30, -.35, 1.25)]
PANNELLI = [('pz_pannello_a', 7.9, 9.7, 97, 122, 4), ('pz_pannello_b', 24.2, 26.0, 33, 55, 5), ('pz_pannello_c', 13.0, 14.8, -52, -28, 11), ('pz_pannello_d', 27.6, 29.0, -12, 14, 12)]
# ala
def corda(x): return np.interp(x, [1.3, 1.95, 6.1, 16.4], [6.95, 6.6, 3.95, 1.55])
def bordo(x): return 12.0 - 17 + (np.asarray(x, float) - 1.95) * .525
def quota_ala(x): return -1.22 + (np.asarray(x, float) - 1.95) * .094
FLAP1, FLAP2, ALE = (2.35, 5.75), (6.25, 11.7), (12.2, 15.5)
PANN_A = [(7.2, 9.0, .30, .58, 'pannello_ala_a', 'sx', 15), (3.0, 4.4, .30, .58, 'pannello_ala_b', 'dx', 16)]
WL = 2.9
DER_Y, DER_H, TIM = 1.75, 6.3, (3.3, 5.5)
def corda_d(h): h = np.asarray(h, float); return 5.9 - 3.85 * np.clip(h, -.6, None) / 6.3 + 1.9 * np.clip(1 - (h + .3) / 1.2, 0, 1) ** 2
def le_d(h): h = np.asarray(h, float); return 13.3 + h * .80 - 1.9 * np.clip(1 - (h + .3) / 1.2, 0, 1) ** 2
MOT_X, MOT_Y, MOT_Z = 5.7, -2.28, -6.6
