"""Dai PNG di cabina.py ai WebP di assets/cabina: strisce di fotogrammi, sfumatura dell'ombra ai bordi, lamiera.
Uso: python cabina_foglio.py CARTELLA_PNG assets/cabina"""
import sys, os
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
SRC, DST = sys.argv[1:3]; os.makedirs(DST, exist_ok=True); tot = 0

def salva(im, nome, q=80, **k):
    global tot
    p = f'{DST}/{nome}.webp'; im.save(p, quality=q, method=6, **k); tot += os.path.getsize(p); print(f'{nome:14}{im.size[0]:5}x{im.size[1]:<5}{os.path.getsize(p)/1024:7.1f} KB')
def apri(nome, sfuma=.09):
    a = np.asarray(Image.open(f'{SRC}/{nome}.png').convert('RGBA')).astype(np.float32); h, w = a.shape[:2]
    # l'ombra non deve finire tagliata: toglie il velo di fondo e sfuma solo i pixel d'ombra vicino al bordo
    y, x = np.mgrid[0:h, 0:w]; d = np.minimum(np.minimum(x, w - 1 - x), np.minimum(y, h - 1 - y)) / (sfuma * min(w, h))
    k = np.clip(d, 0, 1); k = k * k * (3 - 2 * k); al = a[..., 3] / 255
    ombra = al < .93; al2 = np.where(ombra, np.clip((al - .05) / .95, 0, 1) * k, al); a[..., 3] = al2 * 255
    a[al2 == 0] = 0
    return Image.fromarray(a.round().astype(np.uint8), 'RGBA')
def striscia(nomi, out, q=80):
    im = [apri(n) for n in nomi]; w, h = im[0].size; s = Image.new('RGBA', (w * len(im), h))
    for i, f in enumerate(im): s.paste(f, (i * w, 0))
    salva(s, out, q, alpha_quality=85)

c = lambda n: os.path.exists(f'{SRC}/{n}.png')
for t in ('ambra', 'rosso', 'verde', 'avorio'):
    if c(f'b-{t}-3'): striscia([f'b-{t}-{i}' for i in range(4)], f'b-{t}', 86)
for n, k in (('l', 5), ('m', 7), ('h', 2), ('spia', 3), ('vite', 3), ('sugo', 4)):
    if c(f'{n}-{k-1}'): striscia([f'{n}-{i}' for i in range(k)], n, 86)
if c('c-maniglia-2'): striscia([f'c-maniglia-{i}' for i in range(3)], 'maniglia', 88)
for n in ('c-binario', 'c-tacca', 'display', 'targhetta', 'finestra-0', 'finestra-1', 'lastra-0', 'lastra-1', 'cloche', 'orizzonte'):
    if c(n): salva(apri(n, .03), n, 88, alpha_quality=90)

for n in ('modulo-0', 'modulo-1', 'fondo', 'allarme'):
    if c(n): salva(Image.open(f'{SRC}/{n}.png').convert('RGB'), n, 80)

# ---------- riflesso del parabrezza sul vetro degli schermi ----------
L, A = 600, 400; m = Image.new('L', (L, A), 0); d = ImageDraw.Draw(m)
for q, v in (([(-40, -30), (210, -30), (96, 190), (-90, 205)], 255), ([(232, -30), (395, -30), (300, 165), (122, 186)], 200), ([(412, -30), (470, -30), (385, 140), (322, 158)], 110)): d.polygon(q, fill=v)
m = np.asarray(m.filter(ImageFilter.GaussianBlur(5))).astype(np.float32) / 255; y, x = np.mgrid[0:A, 0:L]
al = m * (.155 - .11 * np.clip(y / 200, 0, 1)) + .05 * np.exp(-((x - 30) ** 2 + (y - 10) ** 2) / 60000)
im = np.zeros((A, L, 4), np.uint8); im[..., :3] = (206, 224, 236); im[..., 3] = (al * 255 + np.random.default_rng(4).random((A, L))).clip(0, 255)
salva(Image.fromarray(im, 'RGBA'), 'riflesso', 80, alpha_quality=90)

# ---------- lamiera verniciata, ripetibile (rumore in Fourier: è periodico per costruzione) ----------
N = 512; g = np.random.default_rng(104)
def rum(lo, hi, stira=(1, 1)):
    fy, fx = np.meshgrid(np.fft.fftfreq(N) * N, np.fft.fftfreq(N) * N, indexing='ij'); f = np.hypot(fx * stira[0], fy * stira[1])
    s = np.fft.fft2(g.standard_normal((N, N))) * ((f > lo) * np.exp(-(f / hi) ** 2)); r = np.fft.ifft2(s).real; return (r - r.mean()) / r.std()
graffi = Image.new('L', (N * 3, N * 3), 0); d = ImageDraw.Draw(graffi)
for _ in range(26):
    x, y, a, l = g.uniform(0, N), g.uniform(0, N), g.normal(.3, .5), g.exponential(38) + 8; v = int(g.uniform(40, 170))
    for ox in range(3):
        for oy in range(3): d.line([(x + ox * N, y + oy * N), (x + ox * N + l * np.cos(a), y + oy * N + l * np.sin(a))], fill=v, width=1)
graffi = np.asarray(graffi.filter(ImageFilter.GaussianBlur(.6)).crop((N, N, 2 * N, 2 * N))).astype(np.float32) / 255
alt = rum(18, 75) * .9 + rum(1, 90, (.06, 1)) * .45 - graffi * 5          # buccia d'arancia + spazzolatura
luce = (np.roll(alt, 1, 0) - np.roll(alt, -1, 0)) * -.5 + (np.roll(alt, 1, 1) - np.roll(alt, -1, 1)) * -.5   # luce in alto a sinistra
macchie = rum(0, 4) * .5 + rum(3, 16) * .5
base = np.array([88, 106, 117], np.float32)
img = base * (1 + .030 * luce + .030 * macchie)[..., None] + graffi[..., None] * np.array([58, 56, 52])
img -= np.clip(rum(2, 9) - 1.5, 0, 2)[..., None] * 9
salva(Image.fromarray(img.clip(0, 255).astype(np.uint8)), 'lamiera', 86)

# ---------- usura dei bordi: vernice scheggiata e sporco negli angoli (nove fette) ----------
M = 400; y, x = np.mgrid[0:M, 0:M]; N = M
dist = np.minimum(np.minimum(x, M - 1 - x), np.minimum(y, M - 1 - y)).astype(np.float32)
ang = np.hypot(np.minimum(x, M - 1 - x), np.minimum(y, M - 1 - y))
n1, n2 = rum(6, 60), rum(2, 12)
n3 = rum(1, 5)
sch = np.clip((n1 * .8 + n2 * 1. + n3 * 1.1 + 2.1 * np.exp(-ang / 30) - dist * .24 - 2.3) * 1.5, 0, 1) * (dist >= 1)
spo = np.clip(np.exp(-dist / 15) * (.34 + .13 * n2) + .22 * np.exp(-ang / 40), 0, .55)
out = np.zeros((M, M, 4), np.float32); al = sch + spo * (1 - sch)
met = np.array([146, 150, 150]) * (1 + .10 * n1[..., None]); out[..., :3] = (met * sch[..., None] + np.array([16, 20, 24]) * (spo * (1 - sch))[..., None]) / np.maximum(al, 1e-4)[..., None]
out[..., 3] = al * 255
salva(Image.fromarray(out.clip(0, 255).astype(np.uint8), 'RGBA'), 'usura', 70, alpha_quality=70)
print(f'TOTALE {tot/1024:.0f} KB')
