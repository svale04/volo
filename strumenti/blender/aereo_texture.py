"""Livrea "Svale Air", lamiere, rivetti, sporco. Uso: python aereo_texture.py [cartella]
Scrive fus_/ali_ + colore, orm (G ruvidità, B metallo), normale. Solo numpy e PIL; carattere Playfair Display (OFL).
"""
import os, sys, math
import numpy as np
from PIL import Image, ImageDraw, ImageFont
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
_a = sys.argv; sys.argv = sys.argv[:1]
from aereo_cielo import fbm, f32
sys.argv = _a
from aereo_misure import *
QUI = os.path.dirname(os.path.abspath(__file__)); USC = sys.argv[1] if len(sys.argv) > 1 else '/tmp/claude-0/s/198760466124/scratchpad/grafica/tex'
TT = os.path.join(QUI, '../../node_modules/@fontsource/playfair-display/files/playfair-display-latin-900-normal.woff'); TB = os.path.join(QUI, '../../node_modules/@fontsource/b612/files/b612-latin-700-normal.woff')
hexa = lambda h: np.array([int(h[i:i + 2], 16) for i in (0, 2, 4)], f32) / 255
AVORIO, PETROLIO, POMODORO, OCRA = hexa('f3f2ee'), hexa('0e3a47'), hexa('cf3f24'), hexa('d9a441')
def liscio(a, b, x): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
def R(h, w, px, py, o, s, k=.5): # rumore ritagliato da una tela ripetibile
    n = fbm((1024, 1024), (px, py), o, s, k); iy, ix = np.mgrid[0:h, 0:w]; return n[iy % 1024, ix % 1024]


class Tela:
    def __init__(t, w, h): t.w, t.h = w, h; t.c = np.zeros((h, w, 3), f32); t.r = np.full((h, w), .33, f32); t.m = np.zeros((h, w), f32); t.a = np.zeros((h, w), f32)
    def tinta(t, col, k): k = np.broadcast_to(k, (t.h, t.w))[..., None]; t.c = t.c * (1 - k) + col * k
    def mat(t, r, m, k): t.r = t.r * (1 - k) + r * k; t.m = t.m * (1 - k) + m * k
    def solco(t, k, prof=1., scuro=.45): t.a -= k * prof; t.c *= (1 - k * scuro)[..., None]
    def disegno(t, fn, sov=1): im = Image.new('L', (t.w * sov, t.h * sov), 0); fn(ImageDraw.Draw(im), sov); return np.array(im.resize((t.w, t.h), Image.LANCZOS) if sov > 1 else im, f32) / 255
    def salva(t, nome, forza, qc, qn):
        os.makedirs(USC, exist_ok=True); p = lambda k: os.path.join(USC, f'{nome}_{k}.webp'); im = lambda a: Image.fromarray((np.clip(a, 0, 1) * 255 + .5).astype(np.uint8))
        im(t.c).save(p('colore'), quality=qc, method=6); o = im(np.stack([np.ones_like(t.r), t.r, t.m], -1)); o.resize((t.w // 2, t.h // 2), Image.BOX).save(p('orm'), quality=78, method=6)
        gx = (np.roll(t.a, -1, 1) - np.roll(t.a, 1, 1)) * forza; gy = (np.roll(t.a, -1, 0) - np.roll(t.a, 1, 0)) * forza; n = np.stack([-gx, -gy, np.ones_like(gx)], -1); n /= np.linalg.norm(n, axis=-1, keepdims=True)
        im(n * .5 + .5).save(p('normale'), quality=qn, method=6); print(nome, [os.path.getsize(p(k)) // 1024 for k in ('colore', 'orm', 'normale')], 'KB')


def scritta(testo, font, alt, spazio=0):
    f = ImageFont.truetype(font, 400); w = sum(f.getlength(c) + spazio * 400 for c in testo); im = Image.new('L', (int(w) + 40, 560), 0); d = ImageDraw.Draw(im); x = 20
    for c in testo: d.text((x, 40), c, 255, font=f); x += f.getlength(c) + spazio * 400
    b = im.getbbox(); im = im.crop(b); return im


def fusoliera():
    W, H = FUS; t = Tela(W, H); S, T = np.meshgrid((np.arange(W) + .5) / W * LUNG, ((np.arange(H) + .5) / H - .5) * 2 * math.pi); g = np.degrees(np.abs(T)); pm = W / LUNG; pt = H / 360; z0 = W / 4096
    P = pelle(S[::4, ::8], T[::4, ::8]); y = np.array(Image.fromarray(P[..., 1].astype(f32)).resize((W, H), Image.BILINEAR)); raggio = np.maximum(-np.cos(T), 0)
    aa = lambda d, px=1.: np.clip(.5 - d / px, 0, 1); n1 = R(H, W, 9, 7, 5, 1, .55); nl = R(H, W, 60, 3, 5, 9, .6); nf = R(H, W, 90, 90, 3, 15, .6)
    t.c[:] = AVORIO          # aa: d in pixel, negativo = dentro
    # onda petrolio dal ventre alla coda, con filetti
    q = np.clip((S - 14.5) / (32.0 - 14.5), 0, 1); yo = -1.16 - .10 * np.sin(np.clip(S / 14.5, 0, 1) * math.pi) + 3.9 * q ** 2.1; gr = np.hypot(np.gradient(y, axis=0), np.gradient(y, axis=1)) + 2e-4
    fascia = lambda a, b: aa((np.abs(y - yo - (a + b) / 2) - (b - a) / 2) / gr); t.tinta(PETROLIO, aa((y - yo) / gr)); t.tinta(POMODORO, fascia(.045, .15)); t.tinta(OCRA, fascia(.20, .235))
    def metti(im, s0, ang, alt, col, k=1., lati=(1, -1)):
        """Scritta alta 'alt' metri, centrata all'angolo dato; a destra si gira perché si legga."""
        larg = im.width / im.height * alt; r = 2.02
        for l in lati:
            b = im.resize((max(1, int(larg * pm)), max(1, int(alt / r * 180 / math.pi * pt))), Image.LANCZOS)
            if l < 0: b = b.transpose(Image.ROTATE_180)
            a = np.array(b, f32) / 255 * k; yc = int((ang * l / 360 + .5) * H); x0 = int(s0 * pm); y0 = yc - a.shape[0] // 2; z = t.c[y0:y0 + a.shape[0], x0:x0 + a.shape[1]]; z[:] = z * (1 - a[..., None]) + col * a[..., None]
    metti(scritta('SVALE AIR', TT, 1, .06), 7.3, 48, .84, PETROLIO); metti(scritta('Volo 104 · si vola finché si vola', TB, 1, .01), 7.3, 97, .17, PETROLIO * 1.0); metti(scritta('I-SVAL', TB, 1, .04), 27.2, 100, .42, AVORIO); metti(scritta('PARMIGIANA A BORDO', TB, 1, .02), 4.72, 30, .09, POMODORO)
    # muso: radome con giunto e strisce antifulmine
    giunto = lambda s0, px=1.: aa(np.abs(S - s0) * pm - px * .5); t.solco(giunto(1.22, 1.6), 1.2, .6)
    # lamiere: ordinate e correnti
    lin = np.zeros((H, W), f32); riv = np.zeros((H, W), f32); xi = np.arange(W)[None]; yi = np.arange(H)[:, None]
    for s0 in np.r_[3.9, 6.3, np.arange(8.6, 36, 2.15)]:
        lin = np.maximum(lin, aa(np.abs(S - s0) * pm - .5) * .9)
        for o in (-4, 4, 7): riv = np.maximum(riv, ((np.abs(xi - int(s0 * pm) - o) < 1) & (yi % 5 < 1)).astype(f32))
    for a in (20, 58, 91, 118, 148):
        m = (S > 3.9) & (S < 35.5); lin = np.maximum(lin, aa(np.abs(g - a) * pt - .5) * .75 * m)
        for l in (1, -1):
            yy = int((a * l / 360 + .5) * H)
            for o in (-3, 3): riv = np.maximum(riv, ((np.abs(yi - yy - o) < 1) & (xi % 5 < 1) & m).astype(f32))
    t.solco(lin, 1., .30); t.a += riv * .55; t.c *= (1 - riv * .10)[..., None]
    for o in range(-3, 30): # file di rivetti leggere a metà lamiera
        s0 = 6.3 + o * 1.075; x = int(s0 * pm); k = ((np.abs(xi - x) < 1) & (yi % 6 < 1)).astype(f32); t.a += k * .28; t.c *= (1 - k * .05)[..., None]
    # cornici dei finestrini
    for (s, yy) in finestrini():
        for l in (1, -1):
            c = float(teta(s, yy)) * l; x0, x1 = int((s - .5) * pm), int((s + .5) * pm); yc = (c / 2 / math.pi + .5) * H; y0, y1 = int(yc - 62), int(yc + 62); sl = np.s_[y0:y1, x0:x1]
            dx = np.abs(S[sl] - s) / (FIN_L / 2); dy = np.abs(y[sl] - yy) / (FIN_H / 2); r = (dx ** 3.2 + dy ** 3.2) ** (1 / 3.2); k = aa((r - 1.20) * 21); t.c[sl] = t.c[sl] * (1 - k[..., None]) + hexa('9a9c9c') * k[..., None]; t.r[sl] = t.r[sl] * (1 - k) + .30 * k; t.m[sl] = np.maximum(t.m[sl], k * .85); t.a[sl] += np.clip(1.28 - r, 0, .1) * 9 * (r > 1)
    # parabrezza: mascherina scura
    for q in cabina():
        for l in (1, -1):
            L = [(s * pm, (l * a / 2 / math.pi + .5) * H) for s, a in q]
            k = t.disegno(lambda d, z: d.line([(a * z, b * z) for a, b in L + L[:2]], fill=255, width=int(13 * z), joint='curve')); t.tinta(hexa('1c1f22'), k * .96); t.mat(.45, .1, k); t.a += k * .8
    # porte: contorno, cerniere, maniglia, oblò
    for (_, s0, s1, a, b), lati in ((('', *PORTA), (1,)), (('', *PORTA), (-1,)), (PORTE[0], (1, -1)), (('', 15.95, 16.45, .02, 1.02), (1, -1)), (('', 17.55, 18.05, .02, 1.02), (1, -1))):
        for l in lati:
            dx = np.abs(S - (s0 + s1) / 2) - (s1 - s0) / 2; dy = np.abs(y - (a + b) / 2) - (b - a) / 2; dd = np.hypot(np.maximum(dx + .12, 0), np.maximum(dy + .12, 0)) - .12; lato = (T * l > 0) & (np.abs(T) < 2.6); k = aa(np.abs(dd) * pm - 1.1, 1.) * lato; t.solco(k, 1.6, .8)
            k2 = aa(np.abs(dd - .07) * pm - 2.2) * lato
            if b - a > 1.2: t.tinta(hexa('8b8f90'), k2 * .55); h = aa(np.maximum(np.abs(S - s1 + .22) - .10, np.abs(y - a - .78) - .035) * pm) * lato; t.tinta(hexa('3a3d40'), h); t.mat(.3, .9, h); t.a -= h
    for s0, s1, a, b in ((11.2, 12.6, 128, 150), (23.5, 24.9, 128, 150)): # stive
        k = aa(np.abs(np.maximum(np.abs(S - (s0 + s1) / 2) - (s1 - s0) / 2, (np.abs(np.degrees(-T) - (a + b) / 2) - (b - a) / 2) * .035)) * pm - 1.); t.solco(k, 1.5, .7)
    for _, s0, s1, a0, a1, _ in PANNELLI:
        k = aa(np.abs(np.maximum(np.abs(S - (s0 + s1) / 2) - (s1 - s0) / 2, (np.abs(np.degrees(T) - (a0 + a1) / 2) - (a1 - a0) / 2) * .035)) * pm - .8); t.solco(k, 1.4, .55)
    r = np.random.default_rng(4)
    for _ in range(46): # portelli di servizio e prese
        s0, a0 = r.uniform(2, 35), r.uniform(122, 172) * r.choice([-1, 1]); w, h = r.uniform(.10, .42), r.uniform(3, 8); e = np.maximum(np.abs(S - s0) - w, (np.abs(np.degrees(T) - a0) - h) * .035); k = aa(np.abs(e) * pm - .6); t.solco(k, 1., .5)
    # sporco: colature all'indietro, ventre, dietro le prese
    ven = liscio(95, 165, g); st = np.clip(nl * .9 + .25, 0, 1); sp = np.clip(ven * (.20 + .55 * st) * (.6 + .6 * n1) + .02 * np.clip(n1 + .2, 0, 1), 0, .6)
    for _ in range(90):
        s0, a0 = r.uniform(4, 34), r.uniform(60, 178) * r.choice([-1, 1]); l, h = r.uniform(.8, 3.6), r.uniform(.5, 2.0); dz = S - s0; k = (dz > 0) * np.exp(-dz / l * 2) * np.exp(-((np.degrees(T) - a0) / h) ** 2) * r.uniform(.12, .42); sp = np.maximum(sp, k)
    lavori = np.maximum(lin * .25, 0); sp = np.clip(sp + lavori * liscio(60, 120, g) * .3, 0, .7); apu = liscio(36.3, 37.3, S); t.tinta(hexa('4b4338'), sp * .42); t.tinta(hexa('5d5f60'), apu * .85); t.mat(.4, .9, apu)
    t.c *= (1 + n1 * .035 + nf * .012)[..., None]; t.r = np.clip(t.r + sp * .45 + n1 * .05 + nf * .03, .12, .95); t.a += n1 * .9          # leggera ondulazione della lamiera
    t.salva('fus', .55, 82, 80)


def ali():
    t = Tela(AL, AL); nn = R(AL, AL, 8, 8, 5, 31, .55); nf = R(AL, AL, 80, 80, 3, 41, .6); sx = R(AL, AL, 4, 70, 5, 51, .6)   # sx: venature lungo la corda (verticale)
    Y, X = np.mgrid[0:AL, 0:AL].astype(f32); t.c[:] = .5; aa = lambda d, px=1.: np.clip(.5 - d / px, 0, 1); rnd = np.random.default_rng(9)
    def zona(nome): x, y, w, h = ATL[nome]; s = np.s_[y:y + h, x:x + w]; return s, (X[s] - x - 2) / (w - 4), (Y[s] - y - 2) / (h - 4), w, h
    def met(s, col, k, r=None, m=None):
        z = t.c[s]; z[:] = z * (1 - k[..., None]) + np.asarray(col, f32) * k[..., None]
        if r is not None: t.r[s] = t.r[s] * (1 - k) + r * k; t.m[s] = t.m[s] * (1 - k) + (m or 0) * k
    def sol(s, k, p=1., sc=.4): t.a[s] -= k * p; z = t.c[s]; z *= (1 - k * sc)[..., None]
    for nome in ('ala_su', 'ala_giu'):
        s, u, v, w, h = zona(nome); x = 1.3 + u * 15.2; ch = corda(x); c = v * 6.75 / ch; su = nome == 'ala_su'; met(s, hexa('c9cccd') if su else hexa('b4b8ba'), np.ones_like(u), .38, .0); pu, pv = w / 15.2, h / 6.75
        cas = (c > .14) & (c < .62); met(s, hexa('a9adb0'), cas * .55 * (1 if su else .4), .34, .15)                                          # cassone centrale
        L = np.zeros_like(u); rv = np.zeros_like(u); yy = (v * h).astype(int); xx = (u * w).astype(int)
        for cc in (.14, .62, .742): L = np.maximum(L, aa(np.abs(c - cc) * ch * pv - .5)); [rv.__setitem__(slice(None), np.maximum(rv, (np.abs((c - cc) * ch * pv - o) < .5) * (xx % 5 < 1))) for o in (-4, 4)]
        for cc in (.27, .39, .50): L = np.maximum(L, aa(np.abs(c - cc) * ch * pv - .4) * .55 * (c < .62))
        for xr in np.arange(2.2, 16.3, .95): L = np.maximum(L, aa(np.abs(x - xr) * pu - .4) * (.45 if (int(xr * 10) % 2) else .8) * (c < .74)); rv = np.maximum(rv, (np.abs(np.abs(x - xr) * pu - 3) < .5) * (yy % 5 < 1) * (c < .74))
        for a in (FLAP1, FLAP2, ALE):
            for e in a: L = np.maximum(L, aa(np.abs(x - e) * pu - 1.2) * (c > .735))
        if su:
            for a, b, n in ((2.5, 5.6, 2), (6.4, 11.4, 5)):                                                                                 # diruttori
                for i in range(n + 1): L = np.maximum(L, aa(np.abs(x - a - (b - a) * i / n) * pu - .9) * (c > .625) * (c < .742))
            cam = aa(np.abs(np.maximum(np.maximum(1.9 - x, x - 5.2), np.maximum(.16 - c, c - .60) * 3)) * pu - 1.2); met(s, hexa('3b3d3e'), cam * (((u * w + v * h) % 26) < 17) * .9)
        sol(s, L, 1.2, .42); t.a[s] += rv * .5; z = t.c[s]; z *= (1 - rv * .10)[..., None]
        for p in PANN_A if su else []: sol(s, aa(np.abs(np.maximum(np.abs(x - (p[0] + p[1]) / 2) - (p[1] - p[0]) / 2, (np.abs(c - (p[2] + p[3]) / 2) - (p[3] - p[2]) / 2) * 4)) * pu - .9), 1.4, .6)
        if not su:
            for xr in np.arange(2.7, 15.5, .62): k = aa(np.abs(np.hypot((x - xr) / .20, (c - .36) * ch / .30) - 1) * .2 * pu - .5); sol(s, k, 1., .45)      # portelli dei serbatoi
        else:
            for _ in range(16): a, b = rnd.uniform(2.4, 15), rnd.uniform(.2, .58); k = aa(np.abs(np.hypot(x - a, (c - b) * ch) - .09) * pu - .5); sol(s, k, .8, .5)
        le = aa((c - .052) * ch * pv); met(s, hexa('c9cbcc'), le, .20, 1.); sol(s, aa(np.abs(c - .054) * ch * pv - .4), 1, .5)                # bordo d'attacco di metallo nudo
        # sporco lungo la corda, scie dietro cerniere e binari, fuliggine dietro i motori
        sp = np.clip(.10 + sx[s] * .45 + nn[s] * .25, 0, 1) * (.25 + .75 * np.clip(c, 0, 1)); met(s, hexa('4f493f'), np.clip(sp, 0, 1) * (.42 if su else .55)); ful = np.exp(-((np.abs(x - MOT_X) / .55) ** 2)) * liscio(.25, .8, c); met(s, hexa('2c2a28'), ful * (.25 if su else .55) * (.7 + .5 * sx[s]))
        for _ in range(70): a, b, l, g = rnd.uniform(2, 16), rnd.choice([.14, .62, .742]), rnd.uniform(.4, 1.8), rnd.uniform(.015, .06); dz = (c - b) * ch; met(s, hexa('3a342c'), (dz > 0) * np.exp(-dz / l * 2) * np.exp(-((x - a) / g) ** 2) * rnd.uniform(.15, .5))
    im = scritta('NON CALPESTARE', TB, 1); s, u, v, w, h = zona('ala_su'); b = np.array(im.resize((190, 15)), f32) / 255; t.c[330:345, 420:610] *= (1 - b * .75)[..., None]
    for nome in ('der_sx', 'der_dx'):                                                                                                     # deriva con stemma
        s, u, v, w, h = zona(nome); m = 1 if nome == 'der_sx' else -1; z = (u if m > 0 else 1 - u) * 9.4 + 11.6; hh = (1 - v) * (DER_H + .6) - .6; c = (z - le_d(hh)) / corda_d(hh); px = w / 9.4; met(s, PETROLIO, np.ones_like(u), .30, 0.)
        dd = (z - 17.9) * .82 - (hh - 2.0) * .57                                                                                         # bande oblique
        for a, b, col in ((-4.0, -2.55, POMODORO), (-2.40, -2.12, OCRA), (-1.98, -1.86, AVORIO)): met(s, col, aa((np.abs(dd - (a + b) / 2) - (b - a) / 2) * px))
        r = np.hypot(z - 18.05, hh - 3.15); met(s, AVORIO, aa((r - 1.12) * px)); met(s, POMODORO, aa((np.abs(r - 1.0) - .035) * px))
        e = scritta('S', TT, 1); al = 1.42; k = np.array(e.resize((int(e.width / e.height * al * px), int(al * h / (DER_H + .6)))), f32) / 255; cx = (18.05 - 11.6) / 9.4; cx = cx if m > 0 else 1 - cx; x0, y0 = int(cx * w - k.shape[1] / 2), int((1 - (3.15 + .6) / (DER_H + .6)) * h - k.shape[0] / 2); q = (slice(s[0].start + y0, s[0].start + y0 + k.shape[0]), slice(s[1].start + x0, s[1].start + x0 + k.shape[1])); met(q, PETROLIO, k)
        L = aa(np.abs(c - .70) * corda_d(hh) * px - .9); L = np.maximum(L, aa(np.abs(c - .14) * corda_d(hh) * px - .4) * .7)
        for e in TIM: L = np.maximum(L, aa(np.abs(hh - e) * px - .9) * (c > .7))
        for e in np.arange(.6, 6, .85): L = np.maximum(L, aa(np.abs(hh - e) * px - .4) * .5)
        sol(s, L, 1.2, .5); met(s, hexa('c9cbcc'), aa((c - .05) * corda_d(hh) * px), .2, 1.)
    s, u, v, w, h = zona('gondola'); z = v * 4.25; pz = h / 4.25; met(s, PETROLIO, np.ones_like(u), .28, 0.); met(s, hexa('d4d6d7'), aa((z - .17) * pz), .13, 1.)                  # gondola, labbro lucido
    met(s, POMODORO, aa((np.abs(z - .62) - .09) * pz)); met(s, OCRA, aa((np.abs(z - .78) - .025) * pz)); met(s, hexa('77797a'), aa((3.72 - z) * pz), .34, .9); L = np.zeros_like(u)
    for e in (.18, .9, 3.3, 3.72): L = np.maximum(L, aa(np.abs(z - e) * pz - .6))
    for e in (.04, .46, .54, .96): L = np.maximum(L, aa(np.abs(u - e) * w - .7) * (z > .9) * (z < 3.3))
    sol(s, L, 1.3, .55); t.a[s] += (np.abs(np.abs(z - 2.1) - 1.13) * pz < .6) * (((u * w).astype(int) % 5) < 1) * .5
    sp = np.clip(liscio(1.2, 4, z) * (.35 + .6 * R(h, w, 50, 3, 4, 77, .6)) , 0, 1) * (.5 + .5 * np.cos((u - .5) * 6.28)); met(s, hexa('2e2a26'), sp * .6)
    for l in (0, .5):                                                                                                                     # numeri sul cofano
        e = scritta('104', TT, 1); k = np.array(e.resize((96, 52)).transpose(Image.ROTATE_180 if l else Image.ROTATE_270 if False else 0) if l else e.resize((96, 52)), f32) / 255
    s, u, v, w, h = zona('coda_o'); x = u * 6.3; c = v * 4.15 / (4.1 - 2.75 * np.clip((x - .2) / 6.1, 0, 1)); px = w / 6.35; met(s, hexa('b4b7b9'), np.ones_like(u), .36, 0.); L = np.maximum(aa(np.abs(c - .68) * 3 * px - 1.), aa(np.abs(c - .16) * 3 * px - .4) * .7)
    for e in np.arange(.9, 6.2, .8): L = np.maximum(L, aa(np.abs(x - e) * px - .4) * .5)
    sol(s, L, 1.2, .5); met(s, hexa('c9cbcc'), aa((c - .055) * 3 * px), .2, 1.); met(s, hexa('4f493f'), np.clip(.1 + sx[s] * .6, 0, 1) * np.clip(c, 0, 1) * .45)
    s, u, v, w, h = zona('pancia'); met(s, hexa('b4b6b5'), np.ones_like(u), .42, 0.); L = np.zeros_like(u)
    met(s, PETROLIO, liscio(.10, .0, np.minimum(v, 1 - v)) * 0)
    for e in np.linspace(.08, .92, 8): L = np.maximum(L, aa(np.abs(u - e) * w - .5))
    for e in (.2, .38, .62, .8): L = np.maximum(L, aa(np.abs(v - e) * h - .5))
    sol(s, L, 1., .45); met(s, hexa('463f35'), np.clip(.25 + R(h, w, 3, 40, 4, 88, .6) * .8, 0, 1) * (.3 + .6 * u) * .7)
    s, u, v, w, h = zona('winglet'); met(s, PETROLIO, np.ones_like(u), .28, 0.); q = u * WL - (1 - v) * .35
    for a, b, col in ((.95, 1.22, POMODORO), (1.28, 1.36, OCRA)): met(s, col, aa((np.abs(q - (a + b) / 2) - (b - a) / 2) * w / WL))
    met(s, hexa('b9bcbd'), aa((u - .10) * w)); met(s, hexa('c9cbcc'), aa((v - .05) * h), .2, 1.); sol(s, aa(np.abs(v - .7) * h - .5) * .6, .8, .3)
    # campionario dei materiali
    def camp(nome): x, y, l = cella(CAMPIONI.index(nome)); s = np.s_[y:y + l, x:x + l]; return s, (X[s] - x - 8) / (l - 16), (Y[s] - y - 8) / (l - 16), l
    base = dict(scuro=('1a1b1d', .7, .3), gomma=('1b1b1c', .85, 0), alluminio=('d6d8d9', .16, 1), caldo=('7a6652', .42, 1), primer=('7f8f4e', .6, 0), pneumatico=('1f1f20', .9, 0), nero=('101113', .75, 0), bianco=('e4e2da', .35, 0), titanio=('9da0a3', .30, 1), spirale=('232527', .35, .2), giallo=('e39a1d', .6, 0), strumenti=('1b1d20', .6, 0), sedile=('2b3c4c', .9, 0), grigio=('6d7274', .8, 0), grigio_f=('8f9496', .55, .2), statore=('26282b', .5, .7))
    for n, (c, r, m) in base.items(): s, u, v, l = camp(n); met(s, hexa(c), np.ones_like(u), r, m)
    s, u, v, l = camp('caldo'); met(s, hexa('3f4a66'), liscio(.2, .6, v) * .5); met(s, hexa('2a211b'), np.clip(.3 + nf[s], 0, 1) * .5); sol(s, aa(np.abs((u * 6) % 1 - .5) * l / 6 - .4), .8, .4)
    s, u, v, l = camp('primer'); k = np.maximum(aa(np.abs((u * 4) % 1 - .5) * l / 4 - 3.), aa(np.abs((v * 3) % 1 - .5) * l / 3 - 2.4)); met(s, hexa('a3b168'), k); t.a[s] += k * 2.2; met(s, hexa('2b2f20'), liscio(3, 9, np.abs((u * 4) % 1 - .5) * l / 4) * (1 - k) * .75); met(s, hexa('1a1a18'), aa((np.hypot((u * 4) % 1 - .0, (v * 3) % 1 - .0) - .22) * 20))
    s, u, v, l = camp('pneumatico'); sol(s, ((np.abs(v - .5) < .28) * (np.abs(((v - .5) * 9) % 1 - .5) < .14)).astype(f32), 2, .5)
    s, u, v, l = camp('spirale'); a = np.arctan2(v - .5, u - .5); r = np.hypot(u - .5, v - .5) * 2; k = aa((np.abs(((a / 6.2832 + r * .75) % 1) - .5) - .09) * 26) * (r > .12) * (r < .95); met(s, hexa('f1efe8'), k)
    s, u, v, l = camp('statore'); a = np.arctan2(v - .5, u - .5); r = np.hypot(u - .5, v - .5) * 2; met(s, hexa('5b5f63'), (((a / 6.2832 * 32) % 1) < .35) * (r > .35) * .8)
    s, u, v, l = camp('strumenti')
    for i in range(4):
        for j, col in enumerate(('2f6f8f', '3f7f4f', '8a5a2a')): k = aa((np.maximum(np.abs(u - .14 - .24 * i) - .09, np.abs(v - .2 - .3 * j) - .10)) * l); met(s, hexa('0a1216'), k, .2, 0); met(s, hexa(col), k * (((v * l).astype(int) % 7) < 2) * .9)
    s, u, v, l = camp('titanio'); met(s, hexa('5e6164'), liscio(.5, 1, v) * .25); met(s, hexa('c8cacc'), aa((u - .06) * l)); s, u, v, l = camp('giallo'); sol(s, aa(np.abs((v * 2) % 1 - .5) * l / 2 - .8), 1, .35)
    s, u, v, l = camp('sedile'); sol(s, aa(np.abs((u * 3) % 1 - .5) * l / 3 - .6), 1.5, .4); s, u, v, l = camp('grigio_f'); sol(s, ((((u * 22) % 1) < .3) & (((v * 22) % 1) < .3)).astype(f32), 1, .5)
    y0 = 1584; t.c[y0:, 1250:] *= (1 + nf[y0:, 1250:] * .12)[..., None]; t.c *= (1 + nn * .04 + nf * .02)[..., None]; t.r = np.clip(t.r + nn * .05 + nf * .05, .08, .97); t.a[:1584] += nn[:1584] * .7
    t.salva('ali', .55, 82, 80)


if __name__ == '__main__': fusoliera(); ali()
