"""Oggetti di cabina per la TV (stessa luce del telefono): strumento della quota, carta d'imbarco, piastre, binario della rotta.
Uso: python cabina_tv.py CARTELLA_USCITA [nomi] [--campioni N] [--scala 1.0]; poi cabina_foglio.py"""
import os, sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from cabina_base import *
from PIL import Image, ImageDraw, ImageFont, ImageFilter

def immagine(nome, im, ruv=.5, grana=.1, scala=120, lucido=.5):
    p = os.path.join(OUT, f'_{nome}.png'); im.save(p); m = mat('im' + nome, (1, 1, 1), 0, ruv, grana, scala, lucido=lucido)
    n, l = m.node_tree.nodes, m.node_tree.links; t = n.new('ShaderNodeTexImage'); t.image = bpy.data.images.load(p); t.interpolation = 'Cubic'
    uv = n.new('ShaderNodeUVMap'); uv.uv_map = 'uv'; l.new(uv.outputs[0], t.inputs[0]); l.new(t.outputs[0], n['Principled BSDF'].inputs['Base Color']); return m, t
def lastra_uv(nome, w, h, z, m, nx=2, ny=2, buco=None):
    """griglia con UV; z(x, y) è l'altezza, buco(x, y) toglie le facce"""
    X, Y = np.meshgrid(np.linspace(-w / 2, w / 2, nx), np.linspace(-h / 2, h / 2, ny)); Z = z(X, Y) if callable(z) else np.full_like(X, z)
    i = np.arange(nx * ny).reshape(ny, nx); q = np.ones((ny - 1, nx - 1), bool)
    if buco: q = ~buco((X[:-1, :-1] + X[1:, 1:]) / 2, (Y[:-1, :-1] + Y[1:, 1:]) / 2)
    f = np.stack([i[:-1, :-1][q], i[:-1, 1:][q], i[1:, 1:][q], i[1:, :-1][q]], -1)
    me = bpy.data.meshes.new(nome); me.from_pydata(np.stack([X, Y, Z], -1).reshape(-1, 3).tolist(), [], f.tolist()); uv = me.uv_layers.new(name='uv')
    vi = f.ravel(); u = np.stack([X.ravel()[vi] / w + .5, Y.ravel()[vi] / h + .5], -1); uv.data.foreach_set('uv', u.astype(np.float32).ravel())
    me.materials.append(m); me.shade_smooth(); o = bpy.data.objects.new(nome, me); bpy.context.collection.objects.link(o); return o

# ---------- strumento della quota: 0-11 su 270 gradi, da -135 (ore 7.30) a +135 (ore 4.30) ----------
GRADI = lambda v: -135 + 270 * v / 11
def quadrante():
    N = 2000; im = Image.new('RGB', (N, N), (9, 10, 11)); d = ImageDraw.Draw(im); c = N / 2
    P = lambda a, r: (c + r * c * math.sin(math.radians(a)), c - r * c * math.cos(math.radians(a)))
    av = (226, 221, 204)
    for a, b, col in ((0, 2.5, (176, 22, 14)), (2.5, 5, (214, 138, 14)), (5, 11, (38, 122, 60))):
        d.arc([c * .065, c * .065, N - c * .065, N - c * .065], GRADI(a) - 90, GRADI(b) - 90, col, 42)
    for k in range(0, 111):
        v = k / 10
        if k % 10 == 0: r0, w = .745, 15
        elif k % 5 == 0: r0, w = .79, 9
        elif k % 2 == 0 : r0, w = .835, 5
        else: continue
        d.line([P(GRADI(v), .885), P(GRADI(v), r0)], av, w)
    f = ImageFont.truetype(font('b612-700'), 190); f2 = ImageFont.truetype(font('b612-700'), 92); f3 = ImageFont.truetype(font('b612-400'), 64)
    for v in range(12): d.text(P(GRADI(v), .605), str(v), av, f, anchor='mm')
    d.text((c, c * 1.40), 'QUOTA', av, f2, anchor='mm'); d.text((c, c * 1.50), 'x 1000 m', (168, 165, 152), f3, anchor='mm'); d.text((c, c * 1.80), 'SVALE 104', (120, 118, 110), f3, anchor='mm')
    return im.filter(ImageFilter.GaussianBlur(.8))
def quota():
    scena(); piano()
    loft('flangia', cerchio(3.36, 64), [(0, 0), (0, .22), (.03, .30), (.10, .34), (.5, .34)], nero(), chiudi=False)
    loft('ghiera', cerchio(3.16, 72), [(0, .3), (0, .62), (.04, .72), (.12, .77), (.20, .76), (.32, .60), (.40, .32), (.43, .05)], mat('ghiera', (.03, .031, .034), .6, .3, .06, 90, usura=.95, col2=(.55, .55, .53), sporco=.5), chiudi=False)
    m, _ = immagine('quadrante', quadrante(), .55, .12, 110, .3)
    lastra_uv('disco', 5.56, 5.56, .05, m, 181, 181, lambda a, b: np.hypot(a, b) > 2.77)
    for a in (-16, 16): vite(.0 + 2.52 * math.sin(math.radians(180 + a)), -2.52 * math.cos(math.radians(a)), .075, 30 + a, .04)
def lancetta():
    scena(); a = mat('lancia', (.88, .86, .78), 0, .42, .05, 90, emis=(1, .95, .8), forza=.06); ne = neroplast()
    def pol(p, z, h, m):
        loft('l', lambda d: [(x * (1 - d), y) for x, y in p], [(0, z), (0, z + h), (.12, z + h + .02)], m, ang=30)
    pol([(.17, 0), (.15, 1.45), (.0, 2.34), (-.15, 1.45), (-.17, 0)], .45, .03, a)
    pol([(.14, 0), (-.14, 0), (-.20, -.78), (.20, -.78)], .45, .03, ne)
    loft('mozzo', cerchio(.42, 40), [(0, .44), (0, .58), (.03, .62), (.08, .64), (.4, .66)], ne)
    loft('perno', cerchio(.15, 24), [(0, .6), (0, .71), (.03, .74), (.1, .75)], cromo())

# ---------- carta d'imbarco: 9 x 12, matrice sopra e tagliando sotto la perforazione ----------
STRAPPO = -2.35
def carta():
    scena(); piano(); N = 1800; A = 2400; g = np.random.default_rng(3); k = N / 8.5
    y, x = np.mgrid[0:A, 0:N].astype(np.float32)
    f = np.stack([np.full_like(x, c) for c in (238, 231, 212)], -1)
    def sf(s): r = Image.fromarray((g.random((A // s, N // s)) * 255).astype(np.uint8)).resize((N, A), Image.BICUBIC); return np.asarray(r).astype(np.float32) / 255 - .5
    f += (sf(2) * 7 + sf(9) * 5 + sf(300) * 9)[..., None]
    gu = np.sin(y / 5.2 + 5 * np.sin(x / 150) + 2.5 * np.sin(x / 61 + y / 330)); rete = np.clip(gu * 3 - 1.4, 0, 1)
    f -= rete[..., None] * np.array([17, 9, 3])      # fondino di sicurezza celeste
    im = Image.fromarray(f.clip(0, 255).astype(np.uint8)); d = ImageDraw.Draw(im); blu = (22, 50, 84)
    d.rectangle([0, 0, N, 250], fill=blu); fo = ImageFont.truetype(font('b612-700'), 112); d.text((90, 128), 'SVALE AIR', (240, 233, 214), fo, anchor='lm')
    d.text((N - 90, 128), "CARTA D'IMBARCO", (240, 233, 214), ImageFont.truetype(font('b612-700'), 74), anchor='rm')
    d.rectangle([0, 262, N, 272], fill=(178, 40, 24))
    m, _ = immagine('carta', im, .62, .22, 60, .25)
    buchi = np.arange(-4.25, 4.3, .17)
    def buco(a, b):
        r = .35; fuori = ((np.abs(a) > 4.25 - r) & (np.abs(b) > 5.66 - r) & (np.hypot(np.abs(a) - 4.25 + r, np.abs(b) - 5.66 + r) > r))
        tacche = np.hypot(np.abs(a) - 4.25, b - STRAPPO) < .22
        pf = (np.abs(b - STRAPPO) < .026) & (np.abs(((a + 4.25) % .17) - .085) < .05)
        return fuori | tacche | pf
    lastra_uv('carta', 8.5, 11.32, lambda a, b: .05 + .0125 * (np.maximum(a - .8, 0)) ** 2.4 + .006 * np.maximum(-b - 1.5, 0) ** 2.2 + .010 * np.maximum(-a - 2.6, 0) ** 2 - .03 * np.exp(-((b - STRAPPO) / .12) ** 2), m, 850, 1132, buco)

# ---------- piastre a nove fette ----------
def piastra(acc):
    scena(); piano(); w, h = 6.0, 4.0
    if acc:
        loft('piastra', rett(w, h, .2), [(0, 0), (0, .16), (.02, .21), (.06, .23), (.30, .23), (.33, .20), (.36, .08)], nero(), chiudi=False)
        loft('v', rett(w - .7, h - .7, .1), [(0, .05), (0, .11), (.03, .12)], luminoso('su', (1, .36, .012), (1, .66, .16), 1.15, 2.5, 1.5, fondo=(.25, .09, .01), morb=.5, alone=.5, largo=.5))
    else:
        loft('piastra', rett(w, h, .2), [(0, 0), (0, .16), (.02, .21), (.06, .23), (.3, .235)], nero())
        for x in (-1, 1):
            for y in (-1, 1): dzus(x * (w / 2 - .36), y * (h / 2 - .36), .12, 45 * x * y + 9 * x, .235)
def rotta():
    scena(); piano(); W = 12.
    loft('telaio', rett(W, .96, .2), [(0, 0), (0, .18), (.02, .23), (.06, .25), (.14, .25), (.17, .22), (.19, .04)], nero(), chiudi=False)
    loft('fondo', rett(W - .36, .62, .06), [(0, .02), (0, .03)], mat('solco', (.006, .0065, .007), 0, .5))
    for i in range(1, 5): loft('t', rett(.07, .66, .01, 3), [(0, 0), (0, .17), (.01, .18)], satin(), ((W - .36) * (i / 5 - .5), 0, 0))
def aereo():
    scena(); piano(); m = mat('argento', (.72, .72, .70), 1, .24, .04, 50, sporco=.3); z = .32
    def ala(p, a, b, mm=m):
        for s in (1, -1): loft('ala', lambda d: [(x + (.0 if d == 0 else d * .2), s * max(y, 0)) for x, y in (p if s > 0 else p[::-1])], [(0, a), (0, b), (.15, b + .03)], mm, ang=30)
    ala([(.55, .1), (-.55, 1.85), (-.95, 1.9), (-.45, .1)], z, z + .06); ala([(-1.25, .05), (-1.65, .68), (-1.9, .7), (-1.75, .05)], z, z + .05)
    pr = [(0, 1.0)]; n = 20
    v = lambda d: [(d, 0)]
    o = loft('fus', lambda r: [(r * math.cos(2 * math.pi * i / 32), r * math.sin(2 * math.pi * i / 32)) for i in range(32)], [(.02, -2.0), (.09, -1.75), (.2, -1.1), (.26, -.5), (.27, .6), (.25, 1.1), (.19, 1.45), (.10, 1.66), (.02, 1.74)], m, (0, 0, z + .16), (0, math.pi / 2, 0), ang=70)
    loft('der', rett(.75, .05, .02, 4), [(0, z), (0, z + .75), (.02, z + .78)], m, (-1.62, 0, 0))
    for s in (1, -1): loft('mot', cerchio(.12, 14), [(0, 0), (-.02, .1), (-.02, .4), (.03, .55)], satin(), (-.15, s * .78, z), (0, math.pi / 2, 0))

if vuoi('tv-quota'): quota(); ripresa('tv-quota', 7., 7., 700)
if vuoi('tv-lancetta'): lancetta(); ripresa('tv-lancetta', 7., 7., 700)
if vuoi('tv-carta'): carta(); ripresa('tv-carta', 9., 12., 900)
if vuoi('tv-piastra-su'): piastra(1); ripresa('tv-piastra-su', 6.4, 4.4, 480)
if vuoi('tv-piastra-no'): piastra(0); ripresa('tv-piastra-no', 6.4, 4.4, 480)
if vuoi('tv-rotta-binario'): rotta(); ripresa('tv-rotta-binario', 12.4, 1.36, 1240)
if vuoi('tv-rotta-aereo'): aereo(); ripresa('tv-rotta-aereo', 4.6, 4.6, 230)
