"""Terreni ripetibili visti dall'alto (solo numpy). Uso: python aereo_terreni.py [costa|campi|alpi|citta] [cartella]
Per ogni terreno: terra_X.webp (colore, per la città luci notturne) e terra_X_n.webp (RG = pendenza, B = quota).
"""
import sys, os
import numpy as np
from PIL import Image
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
sys.argv = sys.argv + [] if len(sys.argv) > 2 else (sys.argv + ['tutto'])[:2]
import aereo_cielo as ac
from aereo_cielo import fbm, perlin, salva, f32
N = 2048


def su(a, n):  # ingrandisce restando ripetibile
    k = a.shape[0]; p = 4; b = np.pad(a, p, mode='wrap'); s = n // k
    im = Image.fromarray(b.astype(f32)).resize((b.shape[1] * s, b.shape[0] * s), Image.BICUBIC)
    return np.array(im)[p * s:p * s + n, p * s:p * s + n]


def sfoca(a, s):
    k = np.fft.fftfreq(a.shape[0]); g = np.exp(-2 * (np.pi * s) ** 2 * (k[:, None] ** 2 + np.fft.rfftfreq(a.shape[1])[None] ** 2))
    return np.fft.irfft2(np.fft.rfft2(a) * g, a.shape).astype(f32)


def solchi(h, celle, ott=5, forza=.055, ramo=1.6, pend=1.0, seme=1, k=.5):
    """Canaloni allineati alla pendenza: in ogni cella onde perpendicolari al versante, sommate su più ottave.
    Ritorna quota e profondità del solco (-1..1). Tutto ripetibile."""
    n = h.shape[0]; r = np.random.default_rng(seme); iy, ix = np.mgrid[0:n, 0:n].astype(f32) / n
    gx = (np.roll(h, -1, 1) - np.roll(h, 1, 1)) * n * .5; gy = (np.roll(h, -1, 0) - np.roll(h, 1, 0)) * n * .5
    gx, gy = sfoca(gx, n / celle * .22), sfoca(gy, n / celle * .22)
    dx0, dy0 = gy * pend, -gx * pend                                  # direzione lungo il versante ruotata di 90 gradi
    H = np.zeros_like(h); Dx = np.zeros_like(h); Dy = np.zeros_like(h); a = 1.; c = celle
    for o in range(ott):
        x, y = ix * c, iy * c; fx, fy = np.floor(x), np.floor(y); J = r.uniform(.0, 1., (c, c, 2)).astype(f32)
        ux = dx0 + Dy * ramo; uy = dy0 - Dx * ramo
        m = np.hypot(ux, uy) + 1e-6; lim = np.minimum(m, 1.15) / m; ux = ux * lim; uy = uy * lim
        va = np.zeros_like(h); vx = va.copy(); vy = va.copy(); w = va.copy()
        for i in range(-2, 3):
            for j in range(-2, 3):
                cx, cy = (fx + i).astype(int), (fy + j).astype(int); q = J[cy % c, cx % c]
                px = x - cx - q[..., 0]; py = y - cy - q[..., 1]; g = np.exp(-2.2 * (px * px + py * py)); f = 2 * np.pi * (px * ux + py * uy)
                s = -np.sin(f) * g; va += np.cos(f) * g; vx += s * ux; vy += s * uy; w += g
        H += a * va / w; Dx += a * vx / w * (1.6 ** o); Dy += a * vy / w * (1.6 ** o); a *= k; c *= 2
    H /= (1 - k ** ott) / (1 - k); return h + H * forza, H


def norm(a): a = a - a.min(); return a / a.max()
def liscio(a, b, x): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
def misto(a, b, t): return a * (1 - t[..., None]) + np.asarray(b, f32) * t[..., None]
def rgb(h): h = h.lstrip('#'); return (np.array([int(h[i:i + 2], 16) for i in (0, 2, 4)], f32) / 255)


def pendenza(h, metri, tessera):
    d = tessera / h.shape[0]; z = h * metri
    return (np.roll(z, -1, 1) - np.roll(z, 1, 1)) / (2 * d), (np.roll(z, -1, 0) - np.roll(z, 1, 0)) / (2 * d)


def scrivi(nome, col, h, metri, tessera, qc=72):
    salva(col, f'terra_{nome}.webp', qc)
    hh = np.array(h.reshape(N // 2, 2, N // 2, 2).mean((1, 3)))
    gx, gy = pendenza(hh, metri, tessera)
    salva(np.stack([gx / 3 + .5, gy / 3 + .5, hh], -1), f'terra_{nome}_n.webp', 88)


def alpi():
    iy, ix = np.mgrid[0:N, 0:N]; wx, wy = fbm((N, N), (3, 3), 3, 61) * 150, fbm((N, N), (3, 3), 3, 71) * 150
    a = fbm((N, N), (3, 3), 3, 7, .42, True); a = a[(iy + wy).astype(int) % N, (ix + wx).astype(int) % N]
    h = norm(sfoca(norm(a), 5)) ** 1.5 * .8 + norm(fbm((N, N), (2, 2), 2, 57)) * .2
    amp = .25 + .75 * liscio(.05, .45, h); e, p = solchi(h, 16, 6, 1., 1.5, .42, 11, .52); h = norm(h + p * .085 * amp)
    h = norm(h + fbm((N, N), (70, 70), 4, 300, .6) * .010 * amp); p = np.clip(-p, 0, 1)
    gx, gy = pendenza(h, 3300, 19000); sl = np.hypot(gx, gy)
    n1 = fbm((N, N), (18, 18), 5, 400, .6); n2 = fbm((N, N), (90, 90), 4, 420, .7)
    c = np.zeros((N, N, 3), f32) + rgb('6e6a63')
    c *= (1 + n2 * .35 + n1 * .12)[..., None]
    c = misto(c, rgb('8d8271'), liscio(.0, .5, n1) * .5)
    prato = liscio(.50, .36, h + n1 * .06) * liscio(1.0, .55, sl); c = misto(c, rgb('5b6637') * .85, prato)
    bosco = liscio(.36, .27, h + n1 * .05 + n2 * .02) * liscio(1.5, .9, sl); c = misto(c, rgb('26351f'), bosco * .95); c *= (1 - .35 * bosco * np.clip(n2 * 1.5 + .2, 0, 1))[..., None]
    fondo = liscio(.13, .07, h) * liscio(.25, .1, sl); c = misto(c, rgb('7b8450'), fondo * .8)
    neve = liscio(.47, .60, h + n1 * .05 - sl * .05) * liscio(1.55, .95, sl + n2 * .25); c = misto(c, [.90, .92, .95], neve)
    c = misto(c, rgb('a29c90'), np.clip(p - .55, 0, 1) * liscio(.3, .15, h) * .7)
    ao = np.clip(1 + (h - sfoca(h, 14)) * 9, .45, 1.15); c *= ao[..., None]
    scrivi('alpi', c, h, 3300, 19000)


def costa():
    """Adriatico: tavoliere con uliveti e terra rossa, colline basse nell'interno, scogliere chiare, paesi bianchi."""
    iy, ix = np.mgrid[0:N, 0:N] / N
    m = fbm((N, N), (2, 2), 7, 811, .56); riva = .5 + .30 * np.cos(2 * np.pi * (ix + .07 * np.sin(2 * np.pi * iy))) + m * .62
    a = norm(fbm((N, N), (4, 4), 3, 23, .45, True)); q = np.quantile(riva, .47); t = np.clip((riva - q) / (riva.max() - q), 0, 1)
    coll = liscio(.28, .85, t + m * .25); h = .03 * liscio(0, .012, t) + .10 * t + coll * (a ** 1.2 * .55 + .25)
    _, p = solchi(h, 20, 5, 1., 1.5, .55, 5, .52); h = h + p * .045 * coll
    h = np.where(riva > q, .2 + .8 * h / h.max(), .2 * np.clip((riva - riva.min()) / (q - riva.min()), 0, 1))
    n1 = fbm((N, N), (16, 16), 5, 500, .6); n2 = fbm((N, N), (110, 110), 4, 520, .72); n4 = fbm((N, N), (300, 300), 2, 530, .6)
    gx, gy = pendenza(h, 760, 15000); sl = np.hypot(gx, gy); e = h - .2; r = np.random.default_rng(3)
    # campi: grano, terra rossa, uliveti a filari
    c, strada, bordo = particelle(N, 15, 88, (20, 50)); tipo = np.kron(r.random((1,)), np.ones((1, 1))); lum = c.mean(-1); rossa = liscio(.30, .22, lum) ; c = misto(c, rgb('a9704a') * .95, rossa * .75); c = misto(c, rgb('cdbb86'), liscio(.34, .46, lum) * .5)
    ul = (np.sin(ix * N * 2 * np.pi / 5) * np.sin(iy * N * 2 * np.pi / 5) > .05) * liscio(-.10, .08, n1 + (.30 - lum) * .8); c = misto(c, rgb('66704a'), ul * .80)
    muretto = liscio(1.5, .5, bordo) * (n2 > -.2); c = misto(c, rgb('cfc4a8'), muretto * .45)
    mac = liscio(.0, .22, n1 * .6 + n2 * .6 + coll * .55 - .28 + sl * .6); c = misto(c, rgb('4f5a35'), mac * .85); c *= (1 + n2 * .22 + n4 * .18)[..., None]
    c = misto(c, rgb('b9ac90'), liscio(.42, .8, sl + n2 * .2) * .8)
    via = liscio(3., 1.4, strada); c = misto(c, rgb('cfc6b3'), via * .85)
    _, b2, _, _ = voronoi(N, 4, 156); stat = liscio(4.2, 2.2, b2 * 2048); c = misto(c, rgb('8f8c86'), stat * .9); c = misto(c, rgb('d6d0c0'), liscio(.9, .2, np.abs(b2 * 2048 - 4.6)) * .5)
    spiaggia = liscio(.030, .004, e + n2 * .006) * (n1 > -.05); c = misto(c, rgb('e2d3ae'), spiaggia); scogli = liscio(.020, .0, e) * (n1 <= -.05); c = misto(c, rgb('d3c8b0'), scogli * .9)
    # paesi bianchi
    dens = liscio(.24, .50, fbm((N, N), (6, 6), 2, 900) + liscio(.09, .01, e) * .30 + liscio(14, 0, b2 * 2048) * .10) * liscio(.003, .010, e) * liscio(.5, .2, sl); fattorie = (fbm((N, N), (70, 70), 1, 970) > .58) * .10
    casa = r.random((N, N)) < np.clip(dens * .62 + fattorie, 0, 1); tinta = np.kron(r.random((N // 2, N // 2)), np.ones((2, 2))) * .7 + r.random((N, N)) * .3; grana = (.78 + .36 * r.random((N, N)))[..., None]
    muri = np.where((tinta < .60)[..., None], rgb('e6e1d5'), np.where((tinta < .78)[..., None], rgb('c9b9a0'), np.where((tinta < .88)[..., None], rgb('a5806a'), rgb('8b857a')))) * grana; c = misto(c, rgb('a39c8a'), dens * .6); c = np.where(casa[..., None], muri, c)
    c *= np.clip(1 + (h - sfoca(h, 10)) * 9, .6, 1.12)[..., None]
    fond = liscio(.2, .06, h); mare = e < 0; c = np.where(mare[..., None], misto(np.broadcast_to(rgb('d8caa2'), c.shape) * 1., rgb('3d4a30'), liscio(.0, .25, n1 + n2 * .5) * .75) * (1 - fond * .85)[..., None], c)
    scrivi('costa', c, h, 760, 15000, 78)


def voronoi(n, k, seme):
    """Celle ripetibili: indice della più vicina, distanza dal bordo, scarti locali."""
    r = np.random.default_rng(seme); P = (np.stack(np.meshgrid(np.arange(k), np.arange(k)), -1) + r.uniform(.12, .88, (k, k, 2))) / k
    iy, ix = np.mgrid[0:n, 0:n].astype(f32) / n
    wx = fbm((n, n), (6, 6), 4, seme + 5) * .016; wy = fbm((n, n), (6, 6), 4, seme + 6) * .016; x, y = ix + wx, iy + wy
    cx, cy = np.floor(x * k).astype(int), np.floor(y * k).astype(int)
    d1 = np.full((n, n), 9., f32); d2 = d1.copy(); idc = np.zeros((n, n), int); lx = np.zeros((n, n), f32); ly = lx.copy()
    for a in range(-2, 3):
        for b in range(-2, 3):
            i, j = cx + a, cy + b; p = P[j % k, i % k]
            dx = x - (p[..., 0] + np.floor_divide(i, k)); dy = y - (p[..., 1] + np.floor_divide(j, k)); d = np.hypot(dx, dy)
            m = d < d1; d2 = np.where(m, d1, np.minimum(d2, d)); idc = np.where(m, (j % k) * k + i % k, idc); lx = np.where(m, dx, lx); ly = np.where(m, dy, ly); d1 = np.where(m, d, d1)
    return idc, d2 - d1, lx, ly


def h2(a, b, c=0):
    v = np.sin(a * 127.1 + b * 311.7 + c * 74.7) * 43758.5453; return (v - np.floor(v)).astype(f32)


TINTE = np.array([rgb(x) for x in ('c2a862 b89a52 a98f5a 8a9148 6f8240 55702f 7d9a45 94753f 7a5d3c 8f6f4a cdb877 5f7a3a a3a65a 4d6430 b7a46c 86683f'.split())], f32) * .82


def particelle(n, k, seme, larg):
    """Campi: dentro ogni zona strisce orientate, tagliate in particelle di colore diverso."""
    idc, b, lx, ly = voronoi(n, k, seme); r = np.random.default_rng(seme)
    an = r.uniform(0, np.pi, k * k)[idc]; w = r.uniform(*larg, k * k)[idc] / 2048; l = w * r.uniform(1.6, 4.2, k * k)[idc]
    u = lx * np.cos(an) + ly * np.sin(an); v = -lx * np.sin(an) + ly * np.cos(an)
    iu = np.floor(u / w); fu = u / w - iu; lv = l * (.7 + .8 * h2(iu, idc * 1., 3)); off = h2(iu, idc * 1.); iv = np.floor(v / lv + off); fv = v / lv + off - iv
    t = h2(iu * 1.7 + idc, iv * 2.3, 9); c = TINTE[(t * len(TINTE)).astype(int) % len(TINTE)]
    c = c * (.82 + .36 * h2(iu, iv + idc, 21))[..., None]
    solco = np.sin(u / w * 2 * np.pi * 11) * .045 + np.sin(v / lv * 2 * np.pi * 3 + t * 9) * .02; c = c * (1 + solco)[..., None]
    bordo = np.minimum(np.minimum(fu, 1 - fu) * w, np.minimum(fv, 1 - fv) * lv) * 2048
    return c.astype(f32), b * 2048, bordo


def campi():
    a = fbm((N, N), (3, 3), 6, 31, .5); a = norm(a) ** 1.5
    n1 = fbm((N, N), (14, 14), 5, 600, .6); n2 = fbm((N, N), (120, 120), 4, 620, .75)
    fiume = np.abs(fbm((N, N), (2, 2), 4, 77, .5)); h = norm(a * .8 + np.minimum(fiume, .25) * 1.1)
    gx, gy = pendenza(h, 420, 11000); sl = np.hypot(gx, gy)
    c, strada, bordo = particelle(N, 13, 5, (26, 64))
    siepe = liscio(1.6, .5, bordo) * (n2 > -.12) * (n1 > -.25); c = misto(c, rgb('2c3a1e'), siepe * .85)
    bosco = liscio(.06, .12, n1 * .8 + sl * .9 - .18 + n2 * .10); c = misto(c, rgb('25331b'), bosco * .96); c *= (1 + n2 * (.10 + .4 * bosco))[..., None]
    via = liscio(3.2, 1.6, strada); c = misto(c, rgb('a79f90'), via * .9 * (1 - bosco * .5))
    alberi = liscio(9, 4, strada) * (1 - via) * (n2 > .08); c = misto(c, rgb('2f3d20'), alberi * .7)
    riva = liscio(.030, .016, fiume + n2 * .003); c = misto(c, rgb('2f4022'), riva); acqua = liscio(.0115, .0085, fiume); c = misto(c, rgb('3d5257'), acqua)
    r = np.random.default_rng(8); paese = liscio(.30, .55, fbm((N, N), (6, 6), 3, 640, .5) + liscio(30, 0, strada) * .16) * (1 - riva)
    fattoria = (fbm((N, N), (60, 60), 1, 660) > .62) * .3
    casa = np.kron(r.random((N // 2, N // 2)), np.ones((2, 2))) < (paese * .55 + fattoria) * (1 - bosco); t = np.kron(r.random((N // 2, N // 2)), np.ones((2, 2)))
    c = np.where((casa & (acqua < .1))[..., None], np.where((t < .6)[..., None], rgb('8f6550'), rgb('bfb6a3')), c)
    c *= np.clip(1 + (h - sfoca(h, 20)) * 5, .7, 1.1)[..., None]
    scrivi('campi', c, h, 420, 11000)


def citta():
    a = norm(fbm((N, N), (3, 3), 5, 131, .5)); fiume = np.abs(fbm((N, N), (2, 2), 4, 177, .5)); h = np.where(fiume < .03, .05, .1 + .9 * liscio(.03, .5, fiume) * a)
    dens = liscio(-.38, .30, fbm((N, N), (3, 3), 4, 700, .55)) * liscio(.030, .05, fiume) * liscio(.8, .45, a)
    r = np.random.default_rng(6); lum = np.zeros((N, N, 3), f32); arancio, caldo, freddo, rosso = [np.array(x, f32) for x in ([1, .50, .13], [1, .74, .40], [.78, .90, 1], [1, .12, .07])]
    # strade: isolati orientati dentro i quartieri
    idc, b, lx, ly = voronoi(N, 9, 55); an = r.uniform(0, 1.57, 81)[idc]; w = r.uniform(20, 34, 81)[idc]
    u = (lx * np.cos(an) + ly * np.sin(an)) * 2048; v = (-lx * np.sin(an) + ly * np.cos(an)) * 2048
    gu = np.abs((u / w) % 1 - .5) * w; gv = np.abs((v / (w * 1.6)) % 1 - .5) * w * 1.6
    for g, lungo in ((gu, v), (gv, u)):
        lamp = (np.abs((lungo / 5) % 1 - .5) < .22); forte = liscio(1.5, .4, g)
        lum += ((forte * (.10 + .75 * lamp)) * dens ** 1.3 * (h2(np.floor(u / w), np.floor(v / w / 1.6), 4) * .8 + .4))[..., None] * arancio * .55
    punti0 = np.kron(r.random((N // 2, N // 2)), np.ones((2, 2))); arteria = liscio(2.0, .6, b * 2048); lum += (arteria * (.10 + .75 * dens + .5 * (punti0 > .8)) * liscio(.02, .035, fiume))[..., None] * arancio * .9
    _, b2, _, _ = voronoi(N, 3, 56); auto = liscio(4.5, 1.5, b2 * 2048); punti = np.kron(r.random((N // 2, N // 2)), np.ones((2, 2)))
    lum += (auto * (.18 + (punti > .72) * .9))[..., None] * np.where((((b2 * 2048) < 2.2))[..., None], caldo, arancio * .8)
    # finestre e lampioni sparsi
    q = np.kron(r.random((N // 2, N // 2)), np.ones((2, 2))); t = np.kron(r.random((N // 2, N // 2)), np.ones((2, 2)))
    vicino_strada = liscio(9, 1, np.minimum(gu, gv)) * .8 + .2; f = (r.random((N, N)) < dens ** 1.6 * .22 * vicino_strada) | (q < .0004); lum += f[..., None] * np.where((t < .62)[..., None], caldo, np.where((t < .72)[..., None], freddo, arancio)) * (.10 + 1.6 * r.random((N, N, 1)) ** 7)
    alone = np.stack([sfoca(lum[..., i], 9) for i in range(3)], -1); al2 = np.stack([sfoca(lum[..., i], 34) for i in range(3)], -1)
    terra = np.array([.010, .013, .016], f32) * (1 + a)[..., None]
    c = terra + lum * .85 + alone * .55 + al2 * .55
    c = np.sqrt(np.clip(c, 0, 1))  # radice: più precisione nei bui (lo shader rieleva al quadrato)
    scrivi('citta', c, h, 180, 13000, 74)


if __name__ == '__main__':
    cosa = sys.argv[1]
    for n, f in (('costa', costa), ('campi', campi), ('alpi', alpi), ('citta', citta)):
        if cosa in (n, 'tutto'): print(n, flush=True); f()
