"""Terreni veri: ritagli Sentinel-2 (10 m/px) e quote Copernicus DEM (30 m) -> texture della scena.
Uso: aereo_satellite.py cartella_ritagli nome...   (nome_colore.png, nome_quota.npy; lato 4096 = 40,96 km)
Crediti: contiene dati Copernicus Sentinel modificati (2024); quote Copernicus DEM GLO-30, (c) DLR e Airbus, fornite dal programma Copernicus.
"""
import os, sys
import numpy as np
from PIL import Image, ImageFilter
Image.MAX_IMAGE_PIXELS = None
QUI = os.path.dirname(os.path.abspath(__file__)); FUORI = os.path.join(QUI, '../../assets/volo'); f32 = np.float32
LATO = 40960.; BASSA, FONDO = -60., 5000.       # campo delle quote codificate


def sfoca(a, r):
    """Sfocatura gaussiana approssimata con tre medie mobili (niente scipy)."""
    a = a.astype(f32); k = max(1, int(r * .9)); n = 2 * k + 1
    for _ in range(3):
        for asse in (0, 1):
            p = np.pad(a, [(k + 1, k) if i == asse else (0, 0) for i in range(a.ndim)], mode='edge'); c = np.cumsum(p, axis=asse, dtype=np.float64)
            a = ((np.take(c, range(n, c.shape[asse]), asse) - np.take(c, range(0, c.shape[asse] - n), asse)) / n).astype(f32)
    return a
def liscio(a, b, x): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
def mezza(a): return a.reshape(a.shape[0] // 2, 2, a.shape[1] // 2, 2, *a.shape[2:]).mean((1, 3))
def salva(nome, a, tetto=2500, **op):
    p = os.path.join(FUORI, nome); im = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)); im.save(p, method=5, **op)
    while 'quality' in op and os.path.getsize(p) > tetto * 1024 and op['quality'] > 40: op['quality'] -= 9; im.save(p, method=5, **op)
    print(nome, a.shape[:2], os.path.getsize(p) // 1024, 'KB', flush=True)


def fai(da, nome, notte=False):
    c = np.asarray(Image.open(f'{da}/{nome}_colore.png').convert('RGB')).astype(f32) / 255; q = np.load(f'{da}/{nome}_quota.npy').astype(f32); N = c.shape[0]
    # zone senza passaggio del satellite: si specchia attorno al bordo, colore e quote insieme
    vuoto = c.sum(-1) == 0
    for asse in (1, 0):
        pieni = np.where(vuoto.mean(1 - asse) < .5 if asse == 0 else vuoto[N // 2:].mean(0) < .5)[0]; a, b = pieni[0] + (4 if pieni[0] else 0), pieni[-1]
        i = np.arange(N); i = np.where(i < a, 2 * a - i, i); i = np.where(i > b, 2 * b - i, i); i = np.clip(i, a, b); c, q = np.take(c, i, asse), np.take(q, i, asse); vuoto = np.take(vuoto, i, asse)
    # acqua: quota nulla e colore da acqua (così porti e moli restano terra)
    # nuvolette rimaste e loro ombre: si riempiono con il terreno vicino (sopra i 1700 m il bianco è calcare vero)
    lu = c.mean(-1); nub = (sfoca((lu > .80).astype(f32), 5) > .45) & (q > 3) & (q < 1700); nub = liscio(.05, .30, sfoca(nub.astype(f32), 14)); omb = (sfoca((lu < .045).astype(f32), 4) > .5) & (q > 3) & (sfoca(nub, 60) > .02); nub = np.maximum(nub, liscio(.1, .4, sfoca(omb.astype(f32), 6)))
    if nome in ('gransasso', 'romagna', 'milano') and nub.max() > .5:
        w = (1 - nub)[..., None]; den = sfoca(w, 60) + 1e-3; pieno = sfoca(c * w, 60) / den; grana = c - sfoca(c, 12); c = c * w + (pieno + np.roll(grana, (190, -230), (0, 1)) * np.roll(w, (190, -230), (0, 1))) * (1 - w); c = np.clip(c, 0, 1); print(nome, 'nuvole tolte', float(nub.mean()))
    lum = c.mean(-1); blu = c[..., 2] - c[..., 0]
    acqua = ((q < 1.2) & ((blu > -.01) | (lum < .22)) & (lum < .55)) | ((lum < .16) & (blu > .03) & (np.abs(q - sfoca(q, 6)) < .6)); acqua = sfoca(acqua.astype(f32), 1.2); acqua = liscio(.42, .62, acqua)
    terra = acqua < .1
    # velo d'aria: si toglie il nero più chiaro di ogni canale, poi si riporta a riflettanza plausibile
    lin = c ** 2.2; nero = np.array([np.percentile(lin[..., i][terra][::97], .6) for i in range(3)], f32); lin = np.clip(lin - nero * .5, 0, None)
    med = np.percentile(lin.mean(-1)[terra][::97], 60); lin *= .135 / max(med, 1e-4)
    # bianco neutro: tetti e cemento (il chiaro poco saturo) diventano grigio appena caldo; poi ombre meno chiuse
    m = lin.mean(-1); hi = terra & (m > np.percentile(m[terra][::97], 88)) & (m < np.percentile(m[terra][::97], 98)); bi = lin[hi][::7].mean(0); k = (np.array([1.05, 1., .89], f32) * bi.mean() / bi) ** .38; lin *= k; print(nome, 'bianco', bi / bi.mean(), 'correzione', k)
    g = np.maximum(lin.mean(-1, keepdims=True), 1e-4); lin *= (.135 / g) ** .10
    g = lin.mean(-1, keepdims=True); sa = (lin.max(-1, keepdims=True) - lin.min(-1, keepdims=True)) / np.maximum(g, .02); lin = g + (lin - g) * (.92 - .38 * liscio(1.2, 2.4, sa)); lin *= 1 + np.array([-.07, .05, -.10], f32) * liscio(.15, .05, g);   # vegetazione scura: verde oliva, non viola
    g = lin.mean(-1, keepdims=True); lin = lin * (.27 / np.maximum(g, .27)) ** .8 * (1 + np.array([.05, .0, -.08], f32) * liscio(.2, .5, g))
    # via le ombre del sole estivo di mezza mattina dai versanti
    s = sfoca(q, 1.5); gy, gx = np.gradient(s, LATO / N); n = 1 / np.sqrt(gx * gx + gy * gy + 1); sole = np.array([.42, .78, .46]); om = (-gx * sole[0] + sole[1] - gy * sole[2]) * n
    lin = lin / np.clip(om / sole[1], .55, 1.35)[..., None] ** .7
    # cavità: conche più scure, creste più chiare
    lin *= np.clip(1 + (s - sfoca(s, 9)) * .006, .75, 1.15)[..., None]
    if notte:
        # luci dalle strade e dalle case vere: il costruito è chiaro, poco saturo e molto frastagliato
        sat = c.max(-1) - c.min(-1); gr = np.abs(lum - sfoca(lum, 2)); urb = liscio(.027, .052, sfoca(gr, 7)) * liscio(.22, .09, sfoca(sat, 5)) * (1 - acqua)
        r = np.random.default_rng(4); alta = lum - sfoca(lum, 3); vie = liscio(.01, .07, alta * -1) * urb; palazzi = liscio(.05, .16, alta) * urb
        # arterie: linee chiare e continue anche fuori città
        fine = sfoca(lum, .8); linea = np.zeros_like(lum)
        for dx, dy in ((1, 0), (0, 1), (1, 1), (1, -1)):
            k = 3; linea = np.maximum(linea, np.minimum(fine - np.roll(fine, (dy * k, dx * k), (0, 1)), fine - np.roll(fine, (-dy * k, -dx * k), (0, 1))))
        linea = liscio(.025, .07, linea) * liscio(.16, .06, sat); lungo = liscio(.10, .30, sfoca(linea, 4))
        p = r.random((N, N)).astype(f32); punto = p ** 9
        ar, ca, fr = np.array([1, .50, .15], f32), np.array([1, .74, .42], f32), np.array([.80, .90, 1], f32); t = r.random((N, N))[..., None]
        e = (vie * (.10 + .9 * punto) * .55)[..., None] * ar + (palazzi * punto * 1.3)[..., None] * np.where(t < .7, ca, fr) + (linea * lungo * (.10 + .5 * (p > .62)))[..., None] * ar * .7
        orlo = np.minimum(np.arange(N), np.arange(N)[::-1]); orlo = np.minimum(orlo[:, None], orlo[None]); e *= (orlo > 12)[..., None]      # niente falsi lumi sul bordo del ritaglio
        e += np.stack([sfoca(e[..., i], 5) for i in range(3)], -1) * .9 + np.stack([sfoca(e[..., i], 26) for i in range(3)], -1) * .9
        fuori = np.sqrt(np.clip(e * .85 + lin * .05 * np.array([.8, .95, 1.1], f32), 0, 1)) * 255
    else: fuori = np.clip(lin, 0, 1) ** (1 / 2.2) * 255
    salva(f'sat_{nome}.webp', fuori, quality=72 if notte else 76); salva(f'sat_{nome}_p.webp', mezza(fuori.astype(f32)), quality=70)
    # pendenze a 2048 (R, G) e acqua con il fondale sfumato verso riva (B)
    m = mezza(s); gy, gx = np.gradient(m, LATO / (N // 2)); aq = mezza(acqua); largo = sfoca(acqua, 26); largo = mezza(largo)
    b = np.where(aq > .02, aq * (.5 + .5 * liscio(.55, 1., largo)), 0)
    salva(f'sat_{nome}_n.webp', np.stack([128 + np.clip(gx / 1.6, -1, 1) * 127, 128 + np.clip(gy / 1.6, -1, 1) * 127, b * 255], -1), quality=88)
    h = mezza(m); h = np.where(mezza(aq) > .6, 0, np.maximum(h, .5)); v = np.clip((h - BASSA) / (FONDO - BASSA) * 65535, 0, 65535).astype(np.uint16); v = (v // 16) * 16   # passo di 1,2 m: si comprime bene
    salva(f'sat_{nome}_q.webp', np.stack([v >> 8, v & 255, np.zeros_like(v)], -1), lossless=True)
    if os.environ.get('ANTEPRIMA'): Image.fromarray(fuori.clip(0, 255).astype(np.uint8)).resize((1000, 1000), Image.BOX).save(f"{os.environ['ANTEPRIMA']}/sat_{nome}.png")
    print(nome, 'quota', float(q.min()), float(q.max()), 'acqua', float(acqua.mean()), flush=True)


if __name__ == '__main__':
    for x in sys.argv[2:]: fai(sys.argv[1], x, x == 'romagna')
