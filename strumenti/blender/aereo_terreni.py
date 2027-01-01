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


def erodi(h, giri, pioggia=.012, cap=.9, K=.30, dt=.9):
    """Erosione idraulica a celle (modello a tubi), ripetibile."""
    R = np.roll; w = np.zeros_like(h); s = np.zeros_like(h); fl = [np.zeros_like(h) for _ in range(4)]
    D = ((1, 1), (-1, 1), (1, 0), (-1, 0))
    portata = np.zeros_like(h)
    for g in range(giri):
        w += pioggia * dt; H = h + w
        for i, (v, a) in enumerate(D): fl[i] = np.maximum(0, fl[i] * .92 + dt * .55 * (H - R(H, v, a)))
        tot = sum(fl) * dt + 1e-9; k = np.minimum(1, w / tot)
        fl = [f * k for f in fl]
        dentro = sum(R(fl[i], -D[i][0], D[i][1]) for i in range(4))
        w1 = np.maximum(0, w + dt * (dentro - sum(fl)))
        vx = (R(fl[0], -1, 1) * 0 + fl[1] - fl[0] + R(fl[1], 1, 1) - R(fl[0], -1, 1)) * .5
        vy = (fl[3] - fl[2] + R(fl[3], 1, 0) - R(fl[2], -1, 0)) * .5
        wm = (w + w1) * .5 + 1e-4; vx = vx / wm; vy = vy / wm; w = w1
        vel = np.minimum(np.hypot(vx, vy), 2.5)
        gx = (R(h, -1, 1) - R(h, 1, 1)) * .5; gy = (R(h, -1, 0) - R(h, 1, 0)) * .5
        sl = np.hypot(gx, gy); sl = sl / np.sqrt(1 + sl * sl)
        C = cap * np.maximum(sl, .03) * vel * np.minimum(1, w * 8)
        d = np.where(C > s, K * (C - s), .25 * (C - s)) * dt
        d = np.minimum(d, .06); h = h - d; s = s + d
        # trasporto dei sedimenti
        iy, ix = np.mgrid[0:h.shape[0], 0:h.shape[1]]
        px, py = ix - vx * dt, iy - vy * dt; x0, y0 = np.floor(px).astype(int), np.floor(py).astype(int); fx, fy = px - x0, py - y0; n = h.shape[0]
        s = ((s[y0 % n, x0 % n] * (1 - fx) + s[y0 % n, (x0 + 1) % n] * fx) * (1 - fy) + (s[(y0 + 1) % n, x0 % n] * (1 - fx) + s[(y0 + 1) % n, (x0 + 1) % n] * fx) * fy).astype(f32)
        w *= .97
        # frane: pendenza massima
        if g % 4 == 0:
            for v, a in D:
                df = h - R(h, v, a); m = np.clip(df - 1.1, 0, None) * .22; h = h - m + R(m, -v, a)
        portata = portata * .97 + vel * w
    return h.astype(f32), portata.astype(f32)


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


def rilievo(seme, per, giri=(260, 110, 50), amp=(34, 1.9, 2.0), ott=5, base=None, cresta=.6):
    """Montagne: forma grande, erosione, poi dettagli ed erosione più fine."""
    n = 256
    a = fbm((n, n), per, ott, seme, .5, True); b = fbm((n, n), per, ott, seme + 50, .5)
    h = norm(a) ** 1.3 * cresta + norm(b) * (1 - cresta)
    if base is not None: h = base(h, n)
    h = h * amp[0]
    for i, g in enumerate(giri):
        h, p = erodi(h, g)
        if i < len(giri) - 1:
            n *= 2; h = su(h, n) * 2
            h += fbm((n, n), (per[0] * 8 << i, per[1] * 8 << i), 3, seme + 90 + i) * amp[1] * np.clip(h / h.max() * 2, .1, 1)
    return h, p


def alpi():
    h, p = rilievo(7, (3, 3), (300, 120, 45), (44, 2.6), cresta=.72)
    h = norm(su(h, N)); p = su(p, N); p = norm(np.log1p(np.clip(p, 0, None) * 6))
    h = norm(h + fbm((N, N), (64, 64), 4, 300, .55) * .010 * liscio(.1, .5, h)) ** 1.15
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
    def base(h, n):
        iy, ix = np.mgrid[0:n, 0:n] / n
        m = fbm((n, n), (2, 2), 5, 811, .55)
        riva = .5 + .30 * np.cos(2 * np.pi * (ix + .07 * np.sin(2 * np.pi * iy * 1))) + m * .55
        t = liscio(.34, .95, riva); return h * t * .85 + t * .22 - liscio(.42, .1, riva) * .20 + .2
    h, p = rilievo(23, (4, 4), (240, 90, 35), (30, 1.5), base=base, cresta=.55)
    h = su(h, N); p = su(p, N)
    q = np.quantile(h, .44); mn = h.min(); h = np.where(h < q, .2 * (h - mn) / (q - mn), .2 + .8 * norm(np.maximum(h, q)))
    n1 = fbm((N, N), (16, 16), 5, 500, .6); n2 = fbm((N, N), (110, 110), 4, 520, .72)
    h = np.where(h > .2, h + np.clip(h - .2, 0, .1) * n2 * .08, h)
    gx, gy = pendenza(h, 1150, 15000); sl = np.hypot(gx, gy); e = h - .2
    c = np.zeros((N, N, 3), f32) + rgb('5c6238'); c = misto(c, rgb('8c8257'), liscio(-.1, .35, n1))
    bosco = liscio(-.12, .15, n1 * .7 + n2 * .7 + sl * .45 - .12); c = misto(c, rgb('2b3a20'), bosco * .92)
    c *= (1 + n2 * .30)[..., None]
    roccia = liscio(.62, 1.05, sl + n2 * .2); c = misto(c, rgb('a39a86'), roccia * .85)
    # campi coltivati nei fondivalle
    piatto = liscio(.20, .08, sl) * liscio(.0, .012, e) * liscio(.24, .10, e)
    cc, _, bordo = particelle(N, 9, 88, (26, 60)); c = misto(c, [0, 0, 0], piatto * .85) + cc * (piatto * .85)[..., None]
    spiaggia = liscio(.022, .006, e + n2 * .004) * liscio(.35, .18, sl); c = misto(c, rgb('cdbb92'), spiaggia)
    scogli = liscio(.03, .0, e) * liscio(.22, .4, sl); c = misto(c, rgb('b3a890') * .9, scogli * .8)
    # paesi: puntini chiari di tetti e muri vicino alla riva
    r = np.random.default_rng(3); dens = liscio(.25, .6, fbm((N, N), (7, 7), 2, 900) + liscio(.07, .01, e) * .55) * liscio(.005, .012, e) * liscio(.5, .25, sl) * liscio(.17, .08, e)
    casa = np.kron(r.random((N // 2, N // 2)), np.ones((2, 2))) < dens * .55
    tinta = np.kron(r.random((N // 2, N // 2)), np.ones((2, 2)))
    muri = np.where((tinta < .45)[..., None], rgb('b06a48'), np.where((tinta < .8)[..., None], rgb('d9cbb0'), rgb('efe9dc'))); c = np.where(casa[..., None], muri, c)
    ao = np.clip(1 + (h - sfoca(h, 10)) * 7, .5, 1.12); c *= ao[..., None]
    fond = liscio(.2, .06, h); mare = e < 0; c = np.where(mare[..., None], rgb('c9b98f') * (1 - fond * .9)[..., None] * (1 + n1 * .5)[..., None] * .8, c)
    scrivi('costa', c, h, 1150, 15000)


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
    c = np.where((casa & (acqua < .1))[..., None], np.where((t < .6)[..., None], rgb('a8603f'), rgb('d8cdb8')), c)
    c *= np.clip(1 + (h - sfoca(h, 20)) * 5, .7, 1.1)[..., None]
    scrivi('campi', c, h, 420, 11000)


def citta():
    a = norm(fbm((N, N), (3, 3), 5, 131, .5)); fiume = np.abs(fbm((N, N), (2, 2), 4, 177, .5)); h = np.where(fiume < .03, .05, .1 + .9 * liscio(.03, .5, fiume) * a)
    dens = liscio(-.20, .42, fbm((N, N), (3, 3), 4, 700, .55)) * liscio(.030, .05, fiume) * liscio(.8, .45, a)
    r = np.random.default_rng(6); lum = np.zeros((N, N, 3), f32); arancio, caldo, freddo, rosso = [np.array(x, f32) for x in ([1, .50, .13], [1, .74, .40], [.78, .90, 1], [1, .12, .07])]
    # strade: isolati orientati dentro i quartieri
    idc, b, lx, ly = voronoi(N, 9, 55); an = r.uniform(0, 1.57, 81)[idc]; w = r.uniform(20, 34, 81)[idc]
    u = (lx * np.cos(an) + ly * np.sin(an)) * 2048; v = (-lx * np.sin(an) + ly * np.cos(an)) * 2048
    gu = np.abs((u / w) % 1 - .5) * w; gv = np.abs((v / (w * 1.6)) % 1 - .5) * w * 1.6
    for g, lungo in ((gu, v), (gv, u)):
        lamp = (np.abs((lungo / 5) % 1 - .5) < .22); forte = liscio(1.5, .4, g)
        lum += ((forte * (.10 + .75 * lamp)) * dens ** 1.3 * (h2(np.floor(u / w), np.floor(v / w / 1.6), 4) * .8 + .4))[..., None] * arancio * .55
    arteria = liscio(2.6, .8, b * 2048); lum += (arteria * (.35 + .65 * dens) * liscio(.02, .035, fiume))[..., None] * caldo * .95
    _, b2, _, _ = voronoi(N, 3, 56); auto = liscio(4.5, 1.5, b2 * 2048); punti = np.kron(r.random((N // 2, N // 2)), np.ones((2, 2)))
    lum += (auto * (.35 + (punti > .6) * .8))[..., None] * np.where((((b2 * 2048) < 1.6))[..., None], freddo, rosso * .9 + .05)
    # finestre e lampioni sparsi
    q = np.kron(r.random((N // 2, N // 2)), np.ones((2, 2))); t = np.kron(r.random((N // 2, N // 2)), np.ones((2, 2)))
    f = (q < dens ** 1.5 * .30) | (q < .0006); lum += f[..., None] * np.where((t < .55)[..., None], caldo, np.where((t < .9)[..., None], freddo, arancio)) * (.25 + .75 * r.random((N, N, 1)) ** 2)
    alone = np.stack([sfoca(lum[..., i], 9) for i in range(3)], -1); al2 = np.stack([sfoca(lum[..., i], 34) for i in range(3)], -1)
    terra = np.array([.010, .013, .016], f32) * (1 + a)[..., None]
    c = terra + lum * .85 + alone * .28 + al2 * .30
    c = np.sqrt(np.clip(c, 0, 1))  # radice: più precisione nei bui (lo shader rieleva al quadrato)
    scrivi('citta', c, h, 180, 13000, 74)


if __name__ == '__main__':
    cosa = sys.argv[1]
    for n, f in (('costa', costa), ('campi', campi), ('alpi', alpi), ('citta', citta)):
        if cosa in (n, 'tutto'): print(n, flush=True); f()
