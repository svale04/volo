"""Dai PNG di cabina.py e cabina_tv.py ai WebP di assets/cabina: strisce di fotogrammi, alone delle luci, riflessi dei vetri.
Uso: python cabina_foglio.py CARTELLA_PNG assets/cabina"""
import sys, os
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
SRC, DST = sys.argv[1:3]; os.makedirs(DST, exist_ok=True); tot = {'telefono': 0, 'tv': 0}

def salva(im, nome, q=84, **k):
    p = f'{DST}/{nome}.webp'; im.save(p, quality=q, method=6, **k); b = os.path.getsize(p); tot['tv' if nome.startswith('tv-') else 'telefono'] += b
    print(f'{nome:18}{im.size[0]:5}x{im.size[1]:<5}{b/1024:7.1f} KB')
def leggi(nome):
    # sviluppo uguale per tutto: un filo di contrasto e di saturazione sopra la curva filmica
    a = np.asarray(Image.open(f'{SRC}/{nome}.png').convert('RGBA')).astype(np.float32) / 255; c = a[..., :3]; c = c + .10 * (c * c * (3 - 2 * c) - c)
    g = (c * (.2126, .7152, .0722)).sum(-1, keepdims=True); return np.concatenate([(g + (c - g) * 1.14).clip(0, 1), a[..., 3:]], -1)
def sfoca(a, r):
    if a.ndim == 2:
        n = max(1, int(r * 3)); g = np.exp(-.5 * (np.arange(-n, n + 1) / r) ** 2); g /= g.sum()
        for _ in range(2): a = np.apply_along_axis(np.convolve, 1, np.pad(a, ((0, 0), (n, n))), g, 'valid').T
        return a.astype(np.float32)
    return np.stack([sfoca(a[..., i], r) for i in range(a.shape[2])], -1)
def apri(nome, sfuma=.09, spento=None, alone=.55):
    a = leggi(nome).copy(); h, w = a.shape[:2]
    # l'ombra non deve finire tagliata: toglie il velo di fondo e sfuma solo i pixel d'ombra vicino al bordo
    y, x = np.mgrid[0:h, 0:w]; d = np.minimum(np.minimum(x, w - 1 - x), np.minimum(y, h - 1 - y)) / (sfuma * min(w, h))
    k = np.clip(d, 0, 1); k = k * k * (3 - 2 * k); al = a[..., 3]
    a[..., 3] = np.where(al < .93, np.clip((al - .05) / .95, 0, 1) * k, al); a[..., :3] *= (a[..., 3:] > 0)
    if spento:
        # alone: la luce in più rispetto al comando spento, sfocata su tre raggi e sommata (anche sulla lamiera attorno)
        b = leggi(spento); luce = np.clip(a[..., :3] * a[..., 3:] - b[..., :3] * b[..., 3:] - .05, 0, 1)
        g = sum(sfoca(luce, w * r) * p for r, p in ((.015, .35), (.05, .45), (.11, .55))) * alone * k[..., None]
        pre = a[..., :3] * a[..., 3:]; pre = 1 - (1 - pre) * (1 - np.clip(g, 0, 1)); na = np.maximum(a[..., 3], 1 - (1 - a[..., 3]) * (1 - np.clip(g.max(-1), 0, 1)))
        a = np.concatenate([pre / np.maximum(na, 1e-4)[..., None], na[..., None]], -1)
    return Image.fromarray((a.clip(0, 1) * 255).round().astype(np.uint8), 'RGBA')
def ambra(im):
    # la curva filmica porta l'ambra forte verso il rosa: qui torna ambra di lampadina
    a = np.asarray(im).astype(np.float32) / 255; k = np.clip((a[..., 0] - a[..., 2] - .15) / .3, 0, 1); a[..., 1] = np.clip(a[..., 1] * (1 + .07 * k), 0, 1); a[..., 2] *= 1 - .48 * k
    return Image.fromarray((a * 255).round().astype(np.uint8), 'RGBA')
def smorza(im):
    # lente d'allarme a riposo: vetro rosso scuro, la scritta resta
    a = np.asarray(im).astype(np.float32) / 255; h, w = a.shape[:2]; y, x = np.mgrid[0:h, 0:w]; d = np.hypot((x / w - .44) / .42, (y / h - .42) / .42)
    k = np.clip((a[..., 0] - a[..., 1:3].max(-1) - .15) / .25, 0, 1); a[..., :3] *= (1 - k * (.34 + .26 * np.clip(d, 0, 1)))[..., None]
    return Image.fromarray((a * 255).round().astype(np.uint8), 'RGBA')
def striscia(ims, out, q=84):
    w, h = ims[0].size; s = Image.new('RGBA', (w * len(ims), h))
    for i, f in enumerate(ims): s.paste(f, (i * w, 0))
    salva(s, out, q, alpha_quality=85)
c = lambda *n: all(os.path.exists(f'{SRC}/{x}.png') for x in n)

for t in ('ambra', 'rosso', 'verde', 'avorio', 'allarme', 'carrello'):
    n = [f'b-{t}-{i}' for i in range(5)]
    if c(*n):
        im = [apri(f, spento=n[0] if i > 1 else None) for i, f in enumerate(n)]
        if t == 'ambra': im = [ambra(x) for x in im]
        if t == 'allarme': im[:2] = [smorza(x) for x in im[:2]]
        striscia(im, f'b-{t}')
for o, k, f in (('l', 7, 'l-{}'), ('m', 13, 'm-{:02}'), ('h', 3, 'h-{}'), ('h-palmo', 3, 'h-palmo-{}'), ('h-protetto', 3, 'h-protetto-{}'), ('vite', 3, 'vite-{}'), ('sugo', 4, 'sugo-{}'), ('pompa', 3, 'pompa-{}'), ('maniglia', 4, 'c-maniglia-{}')):
    n = [f.format(i) for i in range(k)]
    if c(*n): striscia([apri(x) for x in n], o, 86)
if c('h-leva-0', 'h-leva-2'):      # una maniglia sola, tre vernici
    im = [np.asarray(apri(f'h-leva-{i}')).astype(np.float32) / 255 for i in range(3)]
    for n, t in (('rossa', None), ('gialla', (1, .62, .04)), ('verde', (.12, .62, .26)), ('grigia', (.30, .32, .34))):
        o = []
        for a in im:
            a = a.copy(); mi = a[..., 1:3].max(-1); k = np.clip((a[..., 0] - mi - .08) / .12, 0, 1)[..., None]
            if t: lu = np.clip((a[..., 0] - mi) * 1.45, 0, 1)[..., None]; a[..., :3] = a[..., :3] * (1 - k) + np.clip(np.array(t) * lu + mi[..., None], 0, 1) * k
            if n == 'gialla':      # sul giallo la scritta bianca si perde: nera, come sulle maniglie vere
                h, w = mi.shape; y, x = np.mgrid[0:h, 0:w]; t_ = np.clip((mi - .38) / .22, 0, 1) * (abs(x / w - .5) < .2) * (abs(y / h - .52) < .16); a[..., :3] *= (1 - .93 * t_)[..., None]
            o.append(Image.fromarray((a * 255).round().astype(np.uint8), 'RGBA'))
        striscia(o, 'h-' + n)
if c('spia-0', 'spia-2'): striscia([ambra(x) for x in (apri('spia-0'), apri('spia-1', spento='spia-0'), apri('spia-2', spento='spia-0'))], 'spia', 88)
if c('freccia-dx-1', 'freccia-sx-1'): striscia([ambra(x) for x in (apri('freccia-dx-0'), apri('freccia-dx-1', spento='freccia-dx-0'), apri('freccia-sx-0'), apri('freccia-sx-1', spento='freccia-sx-0'))], 'freccia', 80)
for n in ('c-binario', 'display', 'finestra-0', 'lente-rossa', 'cloche', 'tv-quota', 'tv-piastra-su', 'tv-rotta-aereo'):
    if c(n): salva(ambra(apri(n, .03)) if n == 'tv-piastra-su' else apri(n, .03), n, 86, alpha_quality=88)
if c('finestra-0', 'finestra-1'):
    salva(ambra(apri('finestra-1', .03, 'finestra-0', .35)), 'finestra-1', 88, alpha_quality=90)
    # le altre tinte vere degli annunciatori nascono dalla stessa foto: si rimappa solo la luce della lente
    o = np.asarray(apri('finestra-1', .03, 'finestra-0', .35)).astype(np.float32) / 255; lum = o[..., :3].max(-1); sat = (lum - o[..., :3].min(-1)) / np.maximum(lum, .02)
    den = np.zeros_like(lum); den[19:106, 20:315] = 1; k = (np.maximum(np.clip((sat - .18) / .25, 0, 1), den) * np.clip((lum - .10) / .10, 0, 1))[..., None]; cal = np.clip((o[..., 1] / np.maximum(o[..., 0], .02) - .45) / .35, 0, 1)[..., None]
    for n, bo, cu in (('bianca', (.80, .80, .74), (1, 1, .96)), ('verde', (.10, .72, .30), (.62, 1, .68))):
        t = (np.array(bo) * (1 - cal) + np.array(cu) * cal) * lum[..., None]; u = o.copy(); u[..., :3] = o[..., :3] * (1 - k) + t * k
        salva(Image.fromarray((u * 255).clip(0, 255).astype(np.uint8), 'RGBA'), 'finestra-' + n, 88, alpha_quality=90)
if c('ottone'):
    a = np.asarray(apri('ottone', .03)).astype(np.float32) / 255; a[..., :3] = a[..., :3] ** .72; salva(Image.fromarray((a * 255).round().astype(np.uint8), 'RGBA'), 'ottone', 86, alpha_quality=88)
if c('tv-carta'):      # la carta è il bianco della scena: esposta un po' di più, il blu resta pieno
    a = np.asarray(apri('tv-carta', .03)).astype(np.float32) / 255; a[..., :3] = 1 - (1 - a[..., :3]) ** (1 + .75 * a[..., :3].min(-1, keepdims=True)); salva(Image.fromarray((a * 255).clip(0, 255).astype(np.uint8), 'RGBA'), 'tv-carta', 88, alpha_quality=90)
if c('tv-piastra-no'): salva(apri('tv-piastra-no', .03), 'tv-piastra', 86, alpha_quality=88)
if c('tv-rotta-binario'): salva(apri('tv-rotta-binario', .05), 'tv-rotta', 86, alpha_quality=88)
for n in ('modulo-0', 'modulo-1', 'fondo', 'allarme', 'cosciale'):
    if c(n):
        a = leggi(n)[..., :3]
        if n == 'cosciale': a = 1 - (1 - a) ** (1 + .75 * a.min(-1, keepdims=True))      # carta esposta come tv-carta
        salva(Image.fromarray((a * 255).round().astype(np.uint8)), n, 84)
if c('allarme-luce'):      # solo la luce rossa che bagna la lamiera: si somma e pulsa in opacità
    a = leggi('allarme-luce')[..., :3].max(-1); im = np.zeros((*a.shape, 4), np.float32); im[..., 0] = 1; im[..., 1] = .07 + .25 * a ** 3; im[..., 2] = .03 + .15 * a ** 3; im[..., 3] = np.clip(a * 1.1, 0, .92)
    salva(Image.fromarray((im * 255).clip(0, 255).astype(np.uint8), 'RGBA'), 'allarme-luce', 76, alpha_quality=75)
if c('tv-lancetta'):
    im = Image.open(f'{SRC}/tv-lancetta.png').convert('RGBA'); salva(im, 'tv-lancetta', 90, alpha_quality=95)
    a = np.asarray(im.split()[3]).astype(np.float32); o = np.zeros((*a.shape, 4), np.uint8); o[..., 3] = (sfoca(a, 7) * .62).clip(0, 255); salva(Image.fromarray(o, 'RGBA'), 'tv-lancetta-ombra', 80, alpha_quality=90)

# ---------- mosso verticale del tamburo: una piastra col suo comando, trascinata in verticale ----------
if c('modulo-0', 'b-ambra-0'):
    w, h = 360, 420; im = Image.fromarray((leggi('modulo-0') * 255).round().astype(np.uint8), 'RGBA').resize((w, h)); f = apri('b-ambra-0').resize((230, 230)); im.alpha_composite(f, (w // 2 - 115, 130))
    d = ImageDraw.Draw(im); d.rectangle((110, 24, 250, 44), fill=(225, 220, 205, 255)); a = np.asarray(im.convert('RGB')).astype(np.float32); n = 150
    k = np.hanning(n); k /= k.sum(); a = np.apply_along_axis(lambda v: np.convolve(np.pad(v, n, mode='reflect'), k, 'same')[n:-n], 0, a)
    salva(Image.fromarray(a.clip(0, 255).astype(np.uint8)), 'scia', 72)

# ---------- riflesso dei parabrezza sui vetri ----------
def riflesso(L, A, rag=None):
    s = 2; m = Image.new('L', (L, A), 0); d = ImageDraw.Draw(m); q = lambda p: [(x * L / 600, y * A / 400) for x, y in p]
    for p, v in (([(-40, -30), (210, -30), (96, 190), (-90, 205)], 255), ([(232, -30), (395, -30), (300, 165), (122, 186)], 200), ([(412, -30), (470, -30), (385, 140), (322, 158)], 110)): d.polygon(q(p), fill=v)
    m = sfoca(np.asarray(m).astype(np.float32) / 255, 5); y, x = np.mgrid[0:A, 0:L]; al = m * (.155 - .11 * np.clip(y / (A / 2), 0, 1)) + .05 * np.exp(-((x - 30) ** 2 + (y - 10) ** 2) / 60000)
    g = np.random.default_rng(4); al += .012 * sfoca(g.random((A, L)), 1.2) * (m > .05)
    if rag: al = al * 1.5 * np.clip((rag - np.hypot(x - L / 2, y - A / 2)) / 3, 0, 1)
    im = np.zeros((A, L, 4), np.uint8); im[..., :3] = (206, 224, 236); im[..., 3] = (al * 255 + g.random((A, L))).clip(0, 255); return Image.fromarray(im, 'RGBA')
salva(riflesso(600, 400), 'riflesso', 80, alpha_quality=80)
if c('tv-quota'): salva(riflesso(700, 700, 272), 'tv-vetro', 80, alpha_quality=85)
print({k: f'{v/1024:.0f} KB' for k, v in tot.items()})
