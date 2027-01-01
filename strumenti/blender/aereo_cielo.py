"""Nuvole, onde e rumori per la scena (solo numpy, nessuna immagine esterna).
Uso: python aereo_cielo.py [nubi|onde|rumori] [cartella di uscita]
nubi.webp: atlante 4 nuvole x 3 righe. Riga 1 = luce da destra, sinistra, alto; riga 2 = basso, davanti, dietro; riga 3 = opacità.
"""
import sys, os
import numpy as np
from PIL import Image
QUI = os.path.dirname(os.path.abspath(__file__))
USCITA = sys.argv[2] if len(sys.argv) > 2 else os.path.join(QUI, '../../assets/volo')
RNG = np.random.default_rng(104)
f32 = np.float32


def perlin(forma, periodi, seme):
    """Rumore di gradiente ripetibile in 2 o 3 dimensioni, valori circa -1..1."""
    r = np.random.default_rng(seme); D = len(forma)
    g = r.normal(size=tuple(periodi) + (D,)).astype(f32); g /= np.linalg.norm(g, axis=-1, keepdims=True)
    assi = []
    for n, p in zip(forma, periodi):
        x = np.arange(n, dtype=f32) * p / n; i = np.floor(x).astype(int); f = x - i
        assi.append((i, f, f * f * f * (f * (f * 6 - 15) + 10)))
    tot = np.zeros(forma, f32)
    for c in range(2 ** D):
        ind, peso, pr = [], np.ones((1,) * D, f32), None
        for d in range(D):
            b = c >> d & 1; i, f, s = assi[d]; sh = [1] * D; sh[d] = -1
            ind.append((i + b) % periodi[d]); peso = peso * (s if b else 1 - s).reshape(sh)
        gg = g[np.ix_(*ind)]
        pr = sum(gg[..., d] * (assi[d][1] - (c >> d & 1)).reshape([-1 if k == d else 1 for k in range(D)]) for d in range(D))
        tot += pr * peso
    return tot * 1.5


def fbm(forma, per, ott, seme, k=.5, piega=False):
    s = np.zeros(forma, f32); a = 1.; n = 0
    for o in range(ott):
        v = perlin(forma, [p << o for p in per], seme + o)
        s += a * (1 - 2 * np.abs(v) if piega else v); n += a; a *= k
    return s / n


def salva(a, nome, q):
    im = Image.fromarray((np.clip(a, 0, 1) * 255 + .5).astype(np.uint8)); p = os.path.join(USCITA, nome)
    im.save(p, quality=q, method=6); print(nome, im.size, os.path.getsize(p) // 1024, 'KB')


def sfere(tipo, r):
    """Cavolfiore: bolle grandi, e sulle bolle altre bolle più piccole."""
    L = []
    if tipo == 0: base = [(r.uniform(-.60, .60), r.uniform(-.3, .3), r.uniform(.12, .25)) for _ in range(26)]
    elif tipo == 1: base = [(r.normal() * .27, r.uniform(-.25, .25), r.uniform(.12, .26)) for _ in range(30)]
    elif tipo == 2: base = [(r.uniform(-.72, .72), r.uniform(-.2, .2), r.uniform(.06, .15)) for _ in range(34)]
    else: base = [(r.uniform(-.5, .5), r.uniform(-.4, .4), r.uniform(.10, .24)) for _ in range(18)]
    alto = {0: .52, 1: .92, 2: .18, 3: .6}[tipo]
    for x, z, R in base:
        quota = max(0, 1 - (abs(x) / .8) ** 1.6) * alto
        L.append((x, r.uniform(0.0, max(.02, quota)) + R * .35, z, R * (1 if tipo != 1 else r.uniform(.7, 1))))
    for giro, (quanti, k0, k1) in enumerate([(7, .38, .62), (5, .32, .5)]):
        nuove = []
        for (x, y, z, R) in L[-(len(base) * (1 if giro == 0 else 7)):]:
            for _ in range(quanti):
                v = r.normal(size=3); v[1] = abs(v[1]) * .9 - .15; v /= np.linalg.norm(v)
                nuove.append((x + v[0] * R * .86, y + v[1] * R * .86, z + v[2] * R * .86, R * r.uniform(k0, k1)))
        L += nuove
    return L


def nuvola(tipo, nx=448, ny=448, nz=288):
    r = np.random.default_rng(40 + tipo)
    X = np.linspace(-1, 1, nx, dtype=f32); Y = np.linspace(-.42, 1.58, ny, dtype=f32); Z = np.linspace(-.64, .64, nz, dtype=f32)
    if tipo == 3: Y = np.linspace(-.55, 1.45, ny, dtype=f32)
    d = np.full((ny, nx, nz), 9., f32)                              # distanza (negativa = dentro)
    for (x, y, z, R) in sfere(tipo, r):
        m = R + .16
        ix, iy, iz = [slice(*np.searchsorted(A, [c - m, c + m])) for A, c in ((X, x), (Y, y), (Z, z))]
        if ix.start == ix.stop or iy.start == iy.stop or iz.start == iz.stop: continue
        q = np.sqrt((X[ix][None, :, None] - x) ** 2 + (Y[iy][:, None, None] - y) ** 2 + (Z[iz][None, None, :] - z) ** 2) - R
        d[iy, ix, iz] = np.minimum(d[iy, ix, iz], q)
    F = (ny, nx, nz)
    n1 = fbm(F, (5, 5, 3), 2, 70 + tipo, .5); n2 = fbm(F, (44, 44, 28), 2, 90 + tipo, .6); n3 = fbm(F, (14, 14, 9), 3, 110 + tipo, .58, True)
    sf = 1. if tipo != 3 else 1.9
    d -= (n1 * .11 + (n3 - .35) * .075 + n2 * .034) * sf
    # orlo sfrangiato: in certe zone la nuvola si scioglie, in altre è soda
    bordo = np.clip(.055 + .11 * (n1 + .15), .03, .16) if tipo != 3 else .22
    dens = np.clip(-d / bordo, 0, 1); dens = dens * dens * (3 - 2 * dens)
    yy = Y[:, None, None]
    fondo = np.clip((yy + .03 + .12 * n1 + .04 * n2) / .17, 0, 1)                # base piatta e sfumata
    if tipo == 3: fondo = 1
    dens *= fondo * (.75 + .25 * n2)
    # margine: niente bordi tagliati
    for A, ax in ((X, 1),):
        dens *= np.clip((1 - np.abs(A)) / .08, 0, 1).reshape(1, -1, 1)
    dens = np.clip(dens, 0, 1); dens[:6] = 0; dens[-6:] = 0
    k = {0: 21, 1: 21, 2: 17, 3: 6}[tipo]; passo = 2 / nx
    def luce(asse, verso):
        a = np.flip(dens, asse) if verso else dens
        tau = (np.cumsum(a, asse) - a * .5) * k * passo
        T = .50 * np.exp(-tau) + .30 * np.exp(-tau * .30) + .20 * np.exp(-tau * .085)
        return np.flip(T, asse) if verso else T
    # vista da +z verso -z: "davanti" = luce che arriva da chi guarda
    tv = np.flip(np.cumsum(np.flip(dens, 2), 2), 2) * k * passo
    w = np.exp(-tv) * (1 - np.exp(-dens * k * passo)); sw = w.sum(2) + 1e-6
    can = []
    for asse, verso in ((1, 1), (1, 0), (0, 1), (0, 0), (2, 1), (2, 0)):   # +x -x +y -y +z -z
        can.append(np.flipud((luce(asse, verso) * w).sum(2) / sw))
    a = np.flipud(1 - np.exp(-dens.sum(2) * k * passo))
    return np.stack(can, -1), a


def nubi():
    N = 512; out = np.zeros((N * 3, N * 4, 3), f32)
    for t in range(4):
        c, a = nuvola(t)
        # fuori dalla nuvola si allarga il colore del bordo, per non avere aloni
        m = (a > .03).astype(f32); cc = c * m[..., None]
        for _ in range(5):
            s = np.array(Image.fromarray(m).resize((28, 28), Image.BOX).resize(a.shape[::-1], Image.BICUBIC)); s = np.clip(s, 1e-4, None)
            b = np.stack([np.array(Image.fromarray(cc[..., i]).resize((28, 28), Image.BOX).resize(a.shape[::-1], Image.BICUBIC)) for i in range(6)], -1)
            break
        med = (c * m[..., None]).sum((0, 1)) / m.sum()
        peso = np.clip(s * 3, 0, 1)[..., None]
        fuori = np.clip(b / s[..., None], 0, 1) * peso + med * (1 - peso)
        mm = np.clip(a / .08, 0, 1)[..., None]
        c = np.sqrt(np.clip(c * mm + fuori * (1 - mm), 0, 1))
        ri = lambda x: np.array(Image.fromarray(x.astype(f32)).resize((N, N), Image.LANCZOS))
        for i in range(3):
            out[:N, t * N:(t + 1) * N, i] = ri(c[..., i]); out[N:2 * N, t * N:(t + 1) * N, i] = ri(c[..., 3 + i])
        out[2 * N:, t * N:(t + 1) * N] = ri(a)[..., None]
        print('nuvola', t, 'copertura', round(float(a.mean()), 2), flush=True)
    salva(out, 'nubi.webp', 84)


def onde():
    """Mare: spettro di Phillips trasformato con FFT, quindi ripetibile. RG = pendenza, B = altezza."""
    N = 512; k = np.fft.fftfreq(N, 1 / N).astype(f32); kx, ky = np.meshgrid(k, k); K = np.hypot(kx, ky); K[0, 0] = 1
    w = np.array([.8, .6]); al = (kx * w[0] + ky * w[1]) / K
    P = np.exp(-(5 / K) ** 2) / K ** 3.3 * (.25 + .75 * al ** 2) * np.exp(-(K / 170) ** 2); P[0, 0] = 0
    H = np.fft.fft2(RNG.normal(size=(N, N))) * np.sqrt(P); h = np.real(np.fft.ifft2(H))
    sx = np.real(np.fft.ifft2(H * 1j * kx)); sy = np.real(np.fft.ifft2(H * 1j * ky)); s = np.std(sx) * 3.2
    h = h / (np.std(h) * 6) + .5
    salva(np.stack([sx / s * .5 + .5, sy / s * .5 + .5, h], -1), 'onde.webp', 88)


def rumori():
    """R = cirri, G = copertura nuvolosa (ombre a terra), B = dettaglio fine."""
    N = 1024; F = (N, N); iy, ix = np.mgrid[0:N, 0:N]
    wx, wy = fbm(F, (3, 3), 4, 1), fbm(F, (3, 3), 4, 9)
    base = fbm(F, (14, 4), 6, 20, .62)
    R = base[(iy + wx * 110).astype(int) % N, (ix + wy * 190).astype(int) % N]
    mac = fbm(F, (3, 3), 3, 33); R = np.clip(.42 + R * .8 + mac * .55, 0, 1)
    G = np.clip(.5 + fbm(F, (5, 5), 6, 50, .52) * .9, 0, 1)
    B = np.clip(.5 + fbm(F, (24, 24), 5, 60, .72) * .8, 0, 1)
    salva(np.stack([R, G, B], -1), 'rumori.webp', 82)


if __name__ == '__main__':
    os.makedirs(USCITA, exist_ok=True)
    cosa = sys.argv[1] if len(sys.argv) > 1 else 'tutto'
    for n, f in (('onde', onde), ('rumori', rumori), ('nubi', nubi)):
        if cosa in (n, 'tutto'): f()
