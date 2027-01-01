"""Comandi di cabina in Cycles: PNG trasparenti con ombra, poi cabina_foglio.py li unisce in WebP.
Uso: python cabina.py CARTELLA_USCITA [nome nome ...] [--campioni N] [--scala 1.0] [--salta]
Riferimenti: pannelli Airbus/Boeing veri, annunciatori Korry, interruttori a levetta su lamiera verniciata a polvere."""
import os, sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from cabina_base import *

# ---------- pulsante annunciatore: vetro fumé, barra che si accende dietro il vetro ----------
TINTE = {      # bordo e cuore della luce
    'ambra': ((1, .22, .002), (1, .46, .05)), 'rosso': ((1, .008, .002), (1, .09, .03)),
    'verde': ((.006, .80, .11), (.14, 1, .24)), 'avorio': ((1, .70, .36), (1, .90, .68)),
}
CORSA = (.62, .44, .26, .10, .40)      # alzato, 1/3, 2/3, fondo, ritorno
LUCE = (.05, .05, 1.7, 3.4, 2.3)
def bottone(t, i):
    scena(); piano(2.8, 2.8); em, ca = TINTE[t]; liv = LUCE[i]; z = CORSA[i]
    loft('flangia', rett(3.16, 3.16, .16), [(0, 0), (0, .06), (.015, .085), (.05, .095), (.3, .095)], nero(), chiudi=False)
    loft('cornice', rett(2.90, 2.90, .14), [(0, .05), (0, .33), (.02, .38), (.05, .40), (.09, .40), (.12, .375), (.135, .31), (.14, -.9)], mat('canna', (.12, .124, .13), .85, .34, .08, 90, usura=.7, sporco=.5), chiudi=False)
    loft('pozzo', rett(2.66, 2.66, .1), [(0, -.9), (.4, -.9)], buio())
    # tappo: telaio sottile satinato attorno a due vetri separati da un filo
    loft('tappo', rett(2.48, 2.48, .12), [(0, -.85), (0, z - .05), (.015, z - .012), (.045, z), (.085, z), (.10, z - .035), (.11, z - .07)], mat('telaio', (.03, .031, .034), .5, .36, .06, 120, usura=.55, sporco=.2), chiudi=False)
    loft('letto', rett(2.34, 2.34, .1), [(0, z - .09), (0, z - .08)], buio())
    def vetro(nome, h, y, m): 
        loft(nome, rett(2.25, h, .07), [(0, z - .10), (0, z - .05), (.02, z - .025), (.06, z - .012), (.25, z + .002), (.45, z + .006)], m, (0, y, 0), ang=70)
    vetro('sopra', 1.15, .55, luminoso(f's{t}{i}', em, ca, liv * .12, 1., .05, 0, -.68, morb=.3, alone=.5, largo=.3, riposo=0))
    vetro('sotto', 1.06, -.585, luminoso(f'v{t}{i}', em, ca, liv, .94, .35, morb=.05, alone=.16, largo=.20))
    # a riposo la lente è fumé e la scritta bianco sporco; premuta si accende e la scritta diventa scura
    testo('PREMI', 0, -.61, z + .008, .46, mat('inciso', (.006, .006, .006), 0, .5) if LUCE[i] > 1 else mat('incisob', (.80, .78, .71), 0, .5, emis=(1, .95, .85), forza=.10))
def maestro(t, i):
    # luce d'allarme: tutta la lente si accende, scritta incisa nel vetro
    scena(); piano(2.8, 2.8); em, ca = TINTE[t]; z = CORSA[i]; liv = (.30, .30, 1., 2.0, 1.5)[i]
    loft('flangia', rett(3.16, 3.16, .16), [(0, 0), (0, .06), (.015, .085), (.05, .095), (.3, .095)], nero(), chiudi=False)
    loft('cornice', rett(2.90, 2.90, .14), [(0, .05), (0, .33), (.02, .38), (.05, .40), (.09, .40), (.12, .375), (.135, .31), (.14, -.9)], mat('canna', (.12, .124, .13), .85, .34, .08, 90, usura=.7, sporco=.5), chiudi=False)
    loft('pozzo', rett(2.66, 2.66, .1), [(0, -.9), (.4, -.9)], buio())
    loft('tappo', rett(2.48, 2.48, .12), [(0, -.85), (0, z - .05), (.015, z - .012), (.045, z), (.085, z), (.10, z - .035), (.11, z - .07)], mat('telaio', (.03, .031, .034), .5, .36, .06, 120, usura=.55, sporco=.2), chiudi=False)
    loft('vetro', rett(2.27, 2.27, .08), [(0, z - .10), (0, z - .05), (.02, z - .025), (.06, z - .012), (.3, z + .002), (.7, z + .006)], luminoso(f'mw{t}{i}', em, ca, liv, 1.06, 1.06, fondo=tuple(.16 * v + .004 for v in em), morb=.16, alone=.3, largo=.2), ang=70)
    testo('ALLARME', 0, -.03, z + .008, .40, mat('incisob', (.85, .82, .75), 0, .5, emis=(1, .9, .75), forza=.12 + .55 * (liv > .5)))
def carrello(i):
    # leva del carrello: pomello a ruota che sale nella feritoia
    scena(); piano(); y = (-.62, -.30, .25, .72, .30)[i]
    loft('piastra', rett(2.5, 3.16, .22), [(0, 0), (0, .10), (.02, .14), (.06, .155), (.3, .155)], nero())
    loft('fess', rett(.52, 2.5, .2), [(0, .15), (0, .158)], buio())
    for k in range(6): loft('str', rett(.30, .13, .01, 3), [(0, .156), (0, .159)], mat('gialla', (.62, .34, .01), 0, .42, .1, 90, usura=.5), (-1.0, -1.15 + k * .46, 0), (0, 0, .5))
    loft('stelo', rett(.34, 1.1, .1), smusso(1.0, .08, base=.1), satin(), (0, y - .35, 0))
    loft('ruota', cerchio(.86, 64), [(.10, .9), (.02, 1.0), (0, 1.14), (.02, 1.30), (.10, 1.40), (.22, 1.43), (.34, 1.41)], mat('pneu', (.016, .016, .017), 0, .55, .2, 90, sporco=.4), (0, y, 0), chiudi=False, ang=70)
    for a in range(20): loft('bat', rett(.05, .20, .01, 3), [(0, 1.2), (0, 1.432)], buio(), (.72 * math.cos(a * math.pi / 10), y + .72 * math.sin(a * math.pi / 10), 0), (0, 0, a * math.pi / 10 + math.pi / 2))
    loft('cerchione', cerchio(.54, 48), [(0, 1.1), (0, 1.40), (.03, 1.44), (.08, 1.45), (.14, 1.40), (.26, 1.36), (.3, 1.44), (.34, 1.47)], bianco(), (0, y, 0))
def fai_bottoni():
    for i in range(5):
        if vuoi(f'b-allarme-{i}'): maestro('rosso', i); ripresa(f'b-allarme-{i}', 3.9, 3.9, 400)
        if vuoi(f'b-carrello-{i}'): carrello(i); ripresa(f'b-carrello-{i}', 3.9, 3.9, 400)
    for t in TINTE:
        for i in range(5):
            if vuoi(f'b-{t}-{i}'): bottone(t, i); ripresa(f'b-{t}-{i}', 3.9, 3.9, 400)

# ---------- levetta: dado e rondella direttamente sulla lamiera ----------
def levetta(ang):
    scena(); piano()
    loft('rond', cerchio(1.12, 48), [(0, 0), (0, .07), (.02, .09), (.3, .09)], satin())
    for k in range(24): loft('dente', rett(.13, .06, .01, 3), [(0, .08), (0, .115), (.01, .12)], satin(), (1.04 * math.cos(k * math.pi / 12), 1.04 * math.sin(k * math.pi / 12), 0), (0, 0, k * math.pi / 12 + .5))
    loft('dado', lambda d: poligono(.94, 6, d), [(0, .09), (0, .42), (.03, .46), (.10, .485), (.13, .487)], mat('dado', (.58, .58, .57), 1, .26, .06, 70, sporco=.4), rot=(0, 0, .22))
    loft('canna', cerchio(.60, 48), [(0, .45), (0, .72), (.02, .75), (.07, .765), (.13, .74), (.16, .5)], cromo(), chiudi=False)
    for k in range(3): loft('filetto', cerchio(.625, 48), [(.03, .50 + .07 * k), (0, .53 + .07 * k), (.03, .56 + .07 * k)], satin(), chiudi=False)
    loft('foro', cerchio(.46), [(0, .5), (0, .55)], buio())
    pr = [(.24, -.3), (.24, .1), (.205, .35), (.185, .8), (.21, 1.25), (.30, 1.75), (.37, 2.05)]
    pr += [(.37 * math.cos(a), 2.08 + .37 * math.sin(a)) for a in np.linspace(.1, 1.45, 10)]
    loft('leva', lambda r: [(r * math.cos(2 * math.pi * i / 64), r * math.sin(2 * math.pi * i / 64)) for i in range(64)], pr, mat('leva', (.70, .70, .69), 1, .19, .025, 90, sporco=.15), (0, 0, .5), (math.radians(-ang), 0, 0), ang=70)
    loft('gomma', cerchio(.45), [(0, .55), (.02, .64), (.09, .73), (.18, .79), (.29, .82)], mat('gomma', (.014, .014, .015), 0, .6, .1, 80), ang=70)
def fai_levette():
    for i, a in enumerate((-40, -33, -17, 0, 17, 33, 40)):
        if vuoi(f'l-{i}'): levetta(a); ripresa(f'l-{i}', 3.0, 4.4, 300)

# ---------- manopola ----------
def concentrico(nome, col):
    m = mat(nome, col, 1, .30, sporco=.15); n, l, q, x, y = nodi(m); b = n['Principled BSDF']
    r = q('SQRT', q('ADD', q('MULTIPLY', x, x), q('MULTIPLY', y, y))); no = n.new('ShaderNodeTexNoise'); no.noise_dimensions = '1D'; no.inputs['Scale'].default_value = 55; no.inputs['Detail'].default_value = 3; l.new(r, no.inputs['W'])
    bu = n.new('ShaderNodeBump'); bu.inputs['Strength'].default_value = .35; bu.inputs['Distance'].default_value = .012; l.new(no.outputs['Fac'], bu.inputs['Height']); l.new(bu.outputs[0], b.inputs['Normal'])
    b.inputs['Anisotropic'].default_value = .7; return m
def manopola(ang):
    scena(); piano(); rot = (0, 0, math.radians(ang)); pl = mat('morbida', (.019, .0195, .021), 0, .44, .16, 130, usura=.35, col2=(.10, .10, .10), sporco=.35)
    loft('collare', cerchio(1.50, 48), [(0, 0), (0, .07), (.02, .10), (.06, .11), (.3, .11)], satin())
    loft('gonna', cerchio(1.42, 72), [(0, .12), (0, .26), (.03, .31), (.10, .36), (.2, .39)], pl, rot=rot)
    loft('corpo', lambda d: dentato(1.20, 44, .045, d, 528), [(0, .36), (.03, .98), (.05, 1.05), (.10, 1.10), (.16, 1.12)], pl, rot=rot, ang=32)
    loft('disco', cerchio(1.0, 64), [(0, 1.05), (0, 1.13), (.02, 1.145), (.05, 1.15)], concentrico('tornito', (.34, .345, .35)), rot=rot)
    c, s = math.cos(rot[2]), math.sin(rot[2])
    loft('barra', rett(2.52, .50, .16), [(-.02, 1.1), (0, 1.6), (.02, 1.70), (.06, 1.75), (.12, 1.765)], pl, (.10 * c, .10 * s, 0), rot)
    av = mat('tacca', (.92, .90, .82), 0, .45, emis=(1, .95, .8), forza=.12)
    loft('tacca', rett(.92, .10, .02, 4), [(0, 1.75), (0, 1.772)], av, (.84 * c, .84 * s, 0), rot)
    loft('tacca2', rett(.16, .085, .01, 4), [(0, .38), (0, .396)], av, (1.28 * c, 1.28 * s, 0), rot)
def fai_manopole():
    for i in range(13):
        if vuoi(f'm-{i:02}'): manopola(45 - 7.5 * i); ripresa(f'm-{i:02}', 3.5, 3.5, 360)

# ---------- cursore ----------
def binario():
    scena(); W = 15.; piano(W - .6, .9, .45)
    loft('sponda', rett(W - .4, 1.10, .55), [(0, 0), (0, .07), (.02, .095), (.06, .105), (.17, .105), (.20, .085), (.22, -.5)], mat('sponda', (.10, .104, .11), .8, .36, .06, 90, usura=.8, sporco=.5), chiudi=False)
    loft('fondo', rett(W - .7, .7, .33), [(0, -.5), (0, -.49)], buio())
    loft('guida', rett(W - 1.5, .10, .04, 4), [(0, -.3), (0, -.12), (.02, -.1)], satin())
def maniglia(k):
    scena(); piano(); av = mat('riga', (.92, .90, .82), 0, .42, emis=(1, .95, .85), forza=.1)
    if k == 0:    # cappuccio da mixer, plastica morbida a coste con conca per il dito
        m = mat('morb', (.017, .0175, .019), 0, .42, .15, 130, usura=.3, col2=(.1, .1, .1), sporco=.3)
        loft('m', rett(1.44, 2.66, .14), [(0, .30), (.02, .9), (.05, .99), (.10, 1.02), (.2, 1.02)], m)
        for i in range(-4, 5):
            if i: loft('c', rett(.07, 2.34, .025, 4), [(0, .98), (.008, 1.05 + .026 * abs(i)), (.02, 1.065 + .026 * abs(i))], m, (i * .142 + (.02 if i > 0 else -.02), 0, 0))
        loft('r', rett(.075, 2.38, .015, 4), [(0, 1.0), (0, 1.045)], av)
    elif k == 1:  # alluminio fresato
        loft('m', rett(1.44, 2.66, .12), [(0, .30), (0, .98), (.03, 1.05), (.08, 1.07), (.3, 1.075)], mat('fresa', (.50, .505, .51), 1, .30, .10, 26, spazz=(26, 1, 1), sporco=.35))
        for s in (-1, 1):
            for i in range(5): loft('g', rett(.045, 2.2, .015, 4), [(0, 1.0), (0, 1.0775)], buio(), (s * (.24 + i * .098), 0, 0))
        loft('r', rett(.10, 2.5, .015, 4), [(0, 1.0), (0, 1.082)], mat('arancio', (.85, .13, .006), 0, .4))
    elif k == 3:  # leva dei flap: paletta larga a profilo d'ala
        loft('g', rett(.8, 1.4, .2), smusso(.7, .1, base=.3), satin())
        loft('m', lambda d: [((1.0 - d) * (math.cos(t) * (.78 if math.cos(t) > 0 else .50)), (1.34 - d) * math.copysign(abs(math.sin(t)) ** .55, math.sin(t))) for t in (2 * math.pi * i / 72 for i in range(72))], [(.1, .6), (0, .75), (0, .95), (.05, 1.08), (.16, 1.16), (.34, 1.20), (.5, 1.21)], mat('ala', (.58, .565, .51), 0, .38, .10, 110, usura=.5, col2=(.25, .24, .21), sporco=.5), ang=70)
        loft('r', rett(.07, 1.7, .02, 4), [(0, 1.1), (0, 1.214)], buio())
    else:         # impugnatura da manetta, resina chiara consumata
        loft('g', rett(1.0, 1.0, .2), smusso(.7, .1, base=.3), satin())
        cr = mat('crema', (.50, .475, .40), 0, .38, .10, 110, vernice=.12, usura=.5, col2=(.2, .19, .165), sporco=.5)
        loft('m', rett(1.24, 2.74, .5), [(0, .6), (-.04, .8), (0, 1.0), (.08, 1.18), (.2, 1.32), (.36, 1.40), (.5, 1.42)], cr, ang=70)
        loft('sede', cerchio(.32), [(0, 1.3), (0, 1.43), (.03, 1.445), (.06, 1.40)], satin(), (0, .72, 0), chiudi=False)
        loft('p', cerchio(.24), [(0, 1.3), (0, 1.46), (.03, 1.49), (.1, 1.505)], mat('pr', (.42, .012, .008), 0, .32, vernice=.3), (0, .72, 0))
        loft('r', rett(.07, 1.3, .02, 4), [(0, 1.3), (0, 1.424)], buio(), (0, -.45, 0))
def fai_cursori():
    if vuoi('c-binario'): binario(); ripresa('c-binario', 15.6, 2.6, 1216)
    for k in range(4):
        if vuoi(f'c-maniglia-{k}'): maniglia(k); ripresa(f'c-maniglia-{k}', 2.6, 3.7, 203)

# ---------- fungo da tenere premuto ----------
def fungo(i, nero_=False):
    scena(); piano(3.1, 3.1, 1.55); z = (.66, .42, .16)[i]; R = 1.46
    gi = satin() if nero_ else mat('giallo', (.60, .33, .008), 0, .40, .14, 90, usura=.7, sporco=.6, vernice=.1)
    loft('flangia', cerchio(1.95, 64), [(0, 0), (0, .10), (.02, .14), (.06, .155), (.46, .155), (.50, .12), (.52, -.3)], gi, chiudi=False)
    for a in range(12): loft('tacca', rett(.05, .22, .01, 3), [(0, .15), (0, .1575)], buio(), (1.74 * math.cos(a * math.pi / 6), 1.74 * math.sin(a * math.pi / 6), 0), (0, 0, a * math.pi / 6 + math.pi / 2))
    loft('fondo', cerchio(1.46, 40), [(0, -.3), (0, -.29)], buio())
    loft('soffietto', cerchio(.9, 40), [(0, -.3), (0, .5)], neroplast())
    ro = mat(f'fungo{i}', (.36, .006, .005), 0, .36, .10, 130, vernice=.2, sotto=.22, sporco=.25, usura=.15, col2=(.22, .02, .015), emis=(1, .03, .01), forza=(0, .05, .22)[i])
    if nero_: ro = mat(f'palmo{i}', (.020, .021, .023), 0, .42, .22, 120, usura=.35, col2=(.10, .10, .10), sporco=.4)
    pr = [(.12, z), (.02, z + .05), (0, z + .13), (.015, z + .22)] + [(R - R * .985 * math.cos(a), z + .22 + .44 * math.sin(a) - .10 * max(0, a - 1.0) ** 2) for a in np.linspace(.12, 1.5, 20)]
    loft('testa', cerchio(R, 64), pr, ro, ang=75)
def leva_t(i):
    # maniglia a T in un incasso: si tira, quindi cresce e si sposta (gialla e verde nascono dalla rossa in cabina_foglio.py)
    scena(); piano(); y = (.0, -.25, -.55)[i]; z = (.7, 1.0, 1.3)[i]
    loft('flangia', rett(4.0, 3.6, .3), [(0, 0), (0, .12), (.03, .17), (.08, .19), (.3, .19)], nero())
    for a in (-1, 1):
        for b in (-1, 1): dzus(a * 1.74, b * 1.54, .11, 45 * a * b, .19)
    loft('incasso', rett(3.2, 2.2, .3), [(0, .18), (0, .26), (.03, .30), (.08, .30), (.12, .26), (.13, .195)], satin(), chiudi=False)
    loft('fondo', rett(2.94, 1.94, .2), [(0, .19), (0, .196)], buio())
    loft('stelo', rett(.7, .5, .15), smusso(z, .05, base=.1), cromo(), (0, y * .5, 0))
    ro = mat('tirante', (.42, .008, .006), 0, .36, .12, 110, vernice=.2, sotto=.15, usura=.45, col2=(.24, .02, .015), sporco=.5)
    loft('T', rett(3.0, 1.05, .42), [(.10, z - .1), (0, z + .1), (0, z + .35), (.04, z + .48), (.14, z + .58), (.30, z + .62), (.42, z + .60)], ro, (0, y, 0), ang=70)
    testo('TIENI', 0, y - .02, z + .61, .66, mat('incisob', (.92, .90, .84), 0, .5, emis=(1, .95, .85), forza=.55))
def protetto(i):
    # pulsante protetto: sportellino rosso a righe ribaltato in alto, tasto verde quadro nell'incasso
    scena(); piano(); z = (.42, .28, .14)[i]
    loft('base', rett(3.5, 4.0, .18), [(0, 0), (0, .12), (.03, .17), (.08, .19), (.3, .19)], nero())
    for a in (-1, 1): dzus(a * 1.5, -1.76, .10, 40 * a, .19)
    ro = mat('guardia', (.40, .010, .006), 0, .38, .12, 110, usura=.7, col2=(.22, .02, .01), sporco=.6, vernice=.15)
    for a in (-1, 1): loft('spalla', rett(.20, 2.9, .06), smusso(.62, .05, base=.18), ro, (a * 1.28, -.25, 0))
    loft('perno', rett(2.9, .26, .12), smusso(.78, .10, base=.18), satin(), (0, 1.28, 0))
    loft('coperchio', rett(2.72, .62, .10), smusso(1.25, .09, base=.7), ro, (0, 1.64, 0))
    for k in range(6): loft('riga', rett(.16, .60, .01, 3), [(0, 1.25), (0, 1.256)], mat('gialla', (.62, .34, .01), 0, .42, .1, 90, usura=.5), (-1.0 + k * .4, 1.64, 0), (0, 0, -.45))
    loft('pozzo', rett(2.24, 2.5, .12), [(0, .19), (0, .30), (.03, .34), (.07, .34), (.10, .28), (.11, .195)], satin(), (0, -.32, 0), chiudi=False)
    em = (.006, .80, .11)
    loft('tasto', rett(1.86, 2.1, .16), [(0, .19), (0, z + .30), (.03, z + .38), (.09, z + .42), (.3, z + .43), (.6, z + .425)], luminoso(f'pro{i}', em, (.14, 1, .24), (.04, .9, 2.4)[i], .8, .8, fondo=(.010, .075, .026), morb=.3, alone=.35, largo=.3, ruv=.25), (0, -.32, 0), ang=70)
    testo('TIENI', 0, -.34, z + .44, .56, mat('incisob', (.90, .88, .82), 0, .5, emis=(1, .95, .85), forza=.3) if i < 2 else mat('inciso', (.006, .006, .006), 0, .5))
def fai_funghi():
    for i in range(3):
        if vuoi(f'h-palmo-{i}'): fungo(i, True); ripresa(f'h-palmo-{i}', 4.8, 4.8, 460)
        if vuoi(f'h-protetto-{i}'): protetto(i); ripresa(f'h-protetto-{i}', 4.8, 4.8, 460)
    for i in range(3):
        if vuoi(f'h-leva-{i}'): leva_t(i); ripresa(f'h-leva-{i}', 4.8, 4.8, 460)
    for i in range(3):
        if vuoi(f'h-{i}'): fungo(i); ripresa(f'h-{i}', 4.8, 4.8, 560)

# ---------- spie a gemma, fissaggi, cornici ----------
def spia(acc, giu):
    scena(); piano()
    loft('dado', cerchio(1.16, 48), [(0, 0), (0, .10), (.02, .14), (.07, .155), (.3, .155)], nero())
    loft('ghiera', cerchio(.98, 56), [(0, .1), (0, .38), (.03, .44), (.09, .465), (.15, .44), (.18, .34), (.19, 0)], cromo(), chiudi=False)
    z = .04 if giu else .22; em, ca = (1, .16, .002), (1, .42, .05)
    m = luminoso('gemma', em, ca, 3.4 if acc else .06, .42, .42, fondo=(.13, .030, .004), morb=.9, alone=.45, largo=.55, ruv=.06, grana=0)
    g = lambda r, f=0.: [(r * math.cos(2 * math.pi * (i + f) / 12), r * math.sin(2 * math.pi * (i + f) / 12)) for i in range(12)]
    # gemma sfaccettata: corone di 12 punti sfalsate
    v, fc = [], []; cor = [(.78, 0, 0), (.78, 0, z + .12), (.60, .5, z + .33), (.36, 0, z + .45)]
    for r, f, h in cor: v += [(x, y, h) for x, y in g(r, f)]
    for i in range(12):
        j = (i + 1) % 12; fc.append((i, j, 12 + j, 12 + i))
        fc += [(12 + i, 12 + j, 24 + i), (12 + j, 24 + j, 24 + i)]
        fc += [(24 + i, 24 + j, 36 + j), (24 + i, 36 + j, 36 + i)]
    fc.append(tuple(range(36, 48))); me = bpy.data.meshes.new('gemma'); me.from_pydata(v, [], fc); me.materials.append(m); bpy.context.collection.objects.link(bpy.data.objects.new('gemma', me))
def cornice_display():
    scena(); piano(); w, h = 12., 8.
    loft('telaio', rett(w, h, .45), [(0, 0), (0, .42), (.03, .52), (.09, .56), (.62, .56), (.66, .54), (.70, .46), (.92, .10)], mat('telaio', (.030, .032, .036), .1, .44, .2, 110, usura=.55, sporco=.5), chiudi=False)
    loft('vetro', rett(w - 1.7, h - 1.7, .2), [(0, .1), (0, .12)], mat('vetro', (.0025, .0035, .0035), 0, 1, lucido=0))
    for x in (-1, 1):
        for y in (-1, 1): vite(x * (w / 2 - .36), y * (h / 2 - .36), .13, 37 * x + 20 * y, .54)
def finestra(acc):
    scena(); piano()
    loft('c', rett(6, 2, .12), [(0, 0), (0, .10), (.02, .14), (.05, .155), (.10, .155), (.13, .135), (.15, -.1)], nero(), chiudi=False)
    em, ca = (1, .24, .002), (1, .48, .06)
    m = luminoso('v', em, ca, 3.0, 2.66, .66, fondo=(.20, .07, .006), morb=.32, alone=.3, largo=.4, ruv=.22) if acc else mat('v', (.012, .0125, .0135), 0, .2, .03, 90, vernice=.3)
    loft('v', rett(5.68, 1.68, .06), [(0, .02), (0, .06), (.02, .075)], m)
def ottone():
    scena(); piano(); m = mat('ottone', (.62, .40, .13), 1, .30, .10, 24, spazz=(1, 30, 1), usura=.3, col2=(.75, .55, .25), sporco=.8)
    loft('t', rett(6, 2.6, .14), [(0, 0), (0, .09), (.02, .12), (.05, .13), (.14, .13), (.155, .115), (.17, .115), (.185, .13), (.4, .13)], m)
    for x in (-1, 1): vite(x * 2.66, 0, .11, 40 * x, .125)
def fai_resto():
    for i, (a, g) in enumerate(((0, 0), (1, 0), (1, 1))):
        if vuoi(f'spia-{i}'): spia(a, g); ripresa(f'spia-{i}', 3., 3., 230)
    for i, a in enumerate((45, 38, 52)):
        if vuoi(f'vite-{i}'): scena(); piano(); dzus(0, 0, .5, a); ripresa(f'vite-{i}', 2., 2., 84)
    if vuoi('display'): cornice_display(); ripresa('display', 12.6, 8.6, 819)
    for i in (0, 1):
        if vuoi(f'finestra-{i}'): finestra(i); ripresa(f'finestra-{i}', 6.4, 2.4, 333)
    if vuoi('ottone'): ottone(); ripresa('ottone', 6.3, 2.9, 480)

# ---------- lamiere ----------
VERNICE = (.088, .122, .142)      # grigio-azzurro da cabina, verniciato a polvere
def uniforme(k=3.2):
    # lastre che si ripetono: luce quasi parallela, la caduta la mette il CSS su tutto il pannello
    for n, e in (('chiave', k), ('lama', k), ('riempi', 2.)):
        o = bpy.data.objects[n]; o.location *= e; o.data.size *= e * .8; o.data.energy *= e * e
vernice = lambda n='vernice', c=VERNICE: mat(n, c, 0, .46, .20, 105, usura=1.15, col2=(.56, .57, .57), sporco=.75)
def modulo(w, h):
    scena(); uniforme()
    bpy.ops.mesh.primitive_plane_add(size=60, location=(0, 0, -.3)); bpy.context.object.data.materials.append(buio())
    loft('piastra', rett(w - .055, h - .055, .10), [(0, -.3), (0, -.03), (.012, -.008), (.035, .0), (.2, .0)], vernice())
def luci_rosse():
    for o in [o for o in bpy.data.objects if o.type == 'LIGHT']: bpy.data.objects.remove(o)
    bpy.context.scene.world.node_tree.nodes['Background'].inputs[1].default_value = 0
    d = bpy.data.lights.new('r', 'AREA'); d.shape = 'RECTANGLE'; d.size = 9; d.size_y = 3.2; d.energy = 260; d.color = (1, .02, .008); o = bpy.data.objects.new('r', d); o.location = (0, 7.0, 1.5); bpy.context.collection.objects.link(o)
    d = bpy.data.lights.new('r2', 'AREA'); d.size = 12; d.energy = 300; d.color = (1, .02, .008); o = bpy.data.objects.new('r2', d); o.location = (0, 4, 14); bpy.context.collection.objects.link(o)
def strisce(m, alto):
    # bande di pericolo verniciate sopra e sotto, consumate come il resto
    n, l = m.node_tree.nodes, m.node_tree.links; b = n['Principled BSDF']; prima = b.inputs['Base Color'].links[0].from_socket
    ge = n.new('ShaderNodeNewGeometry'); sx = n.new('ShaderNodeSeparateXYZ'); l.new(ge.outputs['Position'], sx.inputs[0])
    def q(op, a, c):
        k = n.new('ShaderNodeMath'); k.operation = op
        for i, v in enumerate((a, c)):
            if isinstance(v, (int, float)): k.inputs[i].default_value = v
            else: l.new(v, k.inputs[i])
        return k.outputs[0]
    onda = q('GREATER_THAN', q('FRACT', q('MULTIPLY', q('ADD', q('ADD', sx.outputs[0], sx.outputs[1]), 100), .42), 0), .5)
    dove = q('GREATER_THAN', q('ABSOLUTE', sx.outputs[1], 0), alto)
    gn = n.new('ShaderNodeMix'); gn.data_type = 'RGBA'; gn.inputs[6].default_value = (.012, .012, .013, 1); gn.inputs[7].default_value = (.66, .36, .012, 1); l.new(onda, gn.inputs[0])
    spo = n.new('ShaderNodeMix'); spo.data_type = 'RGBA'; spo.blend_type = 'MULTIPLY'; spo.inputs[0].default_value = .8; l.new(gn.outputs[2], spo.inputs[6])
    ru = n.new('ShaderNodeTexNoise'); ru.inputs['Scale'].default_value = 1.7; ru.inputs['Detail'].default_value = 9; ra = n.new('ShaderNodeValToRGB')
    ra.color_ramp.elements[0].position = .36; ra.color_ramp.elements[0].color = (.3, .28, .25, 1); ra.color_ramp.elements[1].position = .6
    l.new(ge.outputs['Position'], ru.inputs['Vector']); l.new(ru.outputs['Fac'], ra.inputs[0]); l.new(ra.outputs[0], spo.inputs[7])
    mx = n.new('ShaderNodeMix'); mx.data_type = 'RGBA'; l.new(dove, mx.inputs[0]); l.new(prima, mx.inputs[6]); l.new(spo.outputs[2], mx.inputs[7]); l.new(mx.outputs[2], b.inputs['Base Color'])
def parete(rossa, luce=False):
    # lamiera della cabina a tutto schermo: pannelli rivettati, giunti, nervature
    scena(); uniforme(2.2); W, H = 13., 28.14
    bpy.ops.mesh.primitive_plane_add(size=60, location=(0, 0, -.3)); bpy.context.object.data.materials.append(buio())
    v = vernice('parete', (.040, .044, .050) if rossa else VERNICE)
    if rossa: strisce(v, H / 2 - 1.05)
    tagli = [-H / 2, -H / 2 + 1.05, H / 2 - 1.05, H / 2] if rossa else [-H / 2, H / 2]
    if luce: luci_rosse()
    for a, b in zip(tagli, tagli[1:]):
        o = loft('p', rett(W - .06, b - a - .05, .12), [(0, -.3), (0, .06), (.015, .085), (.045, .10), (.2, .10)], v, (0, (a + b) / 2, 0))
        if b - a < 2: continue
        for y in (a + .42, b - .42):
            for x in np.arange(-W / 2 + .5, W / 2 - .3, (W - 1) / 10): riv(x, y)
        for x in (-W / 2 + .42, W / 2 - .42):
            k = int((b - a - .84) / 1.22)
            for y in np.linspace(a + .42, b - .42, k + 1)[1:-1]: riv(x, y)
def riv(x, y):
    loft('riv', cerchio(.13, 7), [(-.03, .08), (0, .11), (.02, .15), (.06, .18), (.10, .19)], vernice(), (x, y, 0), ang=70)

# ---------- volantino ----------
def tubo(punti, rag, m, z=0.):
    cu = bpy.data.curves.new('tubo', 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = 1; cu.bevel_resolution = 10; cu.resolution_u = 24
    sp = cu.splines.new('BEZIER'); sp.bezier_points.add(len(punti) - 1)
    for q, (x, y), ra in zip(sp.bezier_points, punti, rag): q.co = (x, y, z); q.radius = ra; q.handle_left_type = q.handle_right_type = 'AUTO'
    cu.use_fill_caps = True; cu.materials.append(m); o = bpy.data.objects.new('tubo', cu); bpy.context.collection.objects.link(o)
def cloche():
    scena(); ne = mat('resina', (.020, .021, .023), 0, .42, .16, 120, usura=.4, col2=(.11, .11, .11), sporco=.5)
    for s in (-1, 1):
        tubo([(s * .5, -.75), (s * 1.7, -1.1), (s * 2.75, -.55), (s * 3.05, .7), (s * 2.75, 2.05)], (.34, .36, .40, .43, .36), ne, .7)
        loft('t', cerchio(.37), [(0, .5), (.02, .9), (.1, 1.06), (.25, 1.12)], ne, (s * 2.74, 2.1, 0), ang=70)
        for k in range(5): loft('dita', rett(.62, .05, .02, 4), [(0, 1.0), (0, 1.145)], buio(), (s * (3.02 - .02 * k), -.05 + .24 * k, 0), (0, 0, s * .05 * (k - 2)))
        loft('pul', cerchio(.17), [(0, 1), (0, 1.25), (.03, 1.28), (.08, 1.3)], mat('pr' + str(s), (.55, .02, .01) if s < 0 else (.7, .6, .1), 0, .3, vernice=.4), (s * 2.78, 1.72, 0))
    loft('mozzo', rett(2.5, 1.9, .42), smusso(1.25, .22), ne, (0, -.62, 0))
    loft('targa', rett(1.75, .95, .1), [(0, 1.2), (0, 1.29), (.03, 1.31)], satin(), (0, -.62, 0))
    for x in (-1, 1): vite(x * 1.02, .05, .09, 30 * x, 1.24); vite(x * 1.02, -1.3, .09, 50 * x, 1.24)
    testo('104', 0, -.74, 1.312, .58, buio()); testo('SVALE AIR', 0, -.34, 1.312, .20, buio())
def orizzonte():
    # orizzonte artificiale: l'aereo picchia e pende
    scena(); ne = nero(); rot = math.radians(-17); piano()
    loft('flangia', rett(5.4, 5.4, 1.3), smusso(.3, .12), ne)
    for i, (x, y) in enumerate(((-1, -1), (-1, 1), (1, -1), (1, 1))): vite(x * 2.18, y * 2.18, .22, 25 * i + 10, .29)
    loft('ghiera', cerchio(2.45, 48), [(0, .2), (0, .7), (.06, .82), (.2, .86), (.34, .8), (.42, .6), (.5, .3)], satin(), chiudi=False)
    def mezzo(su, col, n):
        t = [math.pi * i / 64 for i in range(65)]; h = -.0 if su else 0
        R = 2.02; lim = .55
        a0 = math.asin(lim / R); ang = [a0 + (math.pi - 2 * a0) * i / 64 for i in range(65)] if su else [math.pi - a0 + (math.pi + 2 * a0) * i / 64 for i in range(65)]
        loft(n, lambda d: [((R - d) * math.cos(a), (R - d) * math.sin(a)) for a in ang], [(0, .2), (0, .32)], mat(n, col, 0, .4, sporco=.25), rot=(0, 0, rot))
    mezzo(True, (.035, .17, .42), 'cielo'); mezzo(False, (.16, .07, .022), 'terra'); b = bianco()
    def segno(w, h, x, y, z=.33, m=None, a=rot): 
        loft('s', rett(w, h, .02, 3), [(0, z - .02), (0, z + .02)], m or b, (x * math.cos(a) - y * math.sin(a), x * math.sin(a) + y * math.cos(a), 0), (0, 0, a))
    segno(3.86, .06, 0, .55)
    for k, w in ((-1.9, 1.0), (-1.3, .5), (-.65, 1.0), (.0, .5), (1.05, .5), (1.5, .8)): segno(w, .045, 0, k + .0)
    gia = mat('sagoma', (.85, .42, .01), 0, .4, emis=(1, .5, .02), forza=.3)
    for s in (-1, 1): segno(.85, .13, s * 1.15, 0, .55, gia, 0); segno(.13, .3, s * .78, -.1, .55, gia, 0)
    segno(.17, .17, 0, 0, .55, gia, 0)
    for k in range(-4, 5):
        a = math.radians(k * 15); segno(.07 if k else .12, .2 if k % 2 else .28, 0, 1.84, .34, None, a)
    g = mat('cristallo', (1, 1, 1), 0, .03); g.node_tree.nodes['Principled BSDF'].inputs['Transmission Weight'].default_value = 1; g.node_tree.nodes['Principled BSDF'].inputs['IOR'].default_value = 1.12

# ---------- emergenze: lente MASTER WARNING, freccia, pompa ----------
def lente_rossa():
    scena(); piano(); w, h = 7., 3.8
    loft('c', rett(w, h, .22), [(0, 0), (0, .26), (.03, .33), (.09, .36), (.24, .36), (.29, .32), (.32, .22), (.34, -.2)], nero(), chiudi=False)
    m = luminoso('ml', (.85, .005, .001), (1, .035, .010), 1.15, w / 2 - .5, h / 2 - .5, fondo=(.13, .004, .002), morb=.4, alone=.4, largo=.5, ruv=.2)
    loft('v', rett(w - .70, h - .70, .12), [(0, 0), (0, .16), (.03, .19), (.1, .2)], m)
def freccia(verso, acc):
    scena(); piano(5.3, 5.3); z = .12 if acc else .50; em, ca = (1, .22, .002), (1, .46, .05)
    loft('flangia', rett(6.2, 6.2, .35), [(0, 0), (0, .12), (.03, .17), (.10, .19), (.4, .19)], nero(), chiudi=False)
    loft('cornice', rett(5.6, 5.6, .3), [(0, .1), (0, .44), (.03, .52), (.10, .55), (.2, .55), (.26, .5), (.29, -.6)], mat('canna', (.12, .124, .13), .85, .34, .08, 90, usura=.7, sporco=.5), chiudi=False)
    loft('pozzo', rett(5.1, 5.1, .2), [(0, -.6), (.5, -.6)], buio())
    loft('tappo', rett(4.86, 4.86, .24), [(0, -.5), (0, z - .06), (.02, z - .015), (.07, z), (.15, z), (.18, z - .05)], mat('telaio', (.03, .031, .034), .5, .36, .06, 120, usura=.55, sporco=.2), chiudi=False)
    loft('vetro', rett(4.52, 4.52, .12), [(0, z - .12), (0, z - .05), (.04, z - .02), (.4, z - .0), (.9, z + .005)], mat('fume', (.010, .0105, .0115), 0, .17, .03, 90, vernice=.35), ang=70)
    P = [(-1.5, .48), (.25, .48), (.25, 1.35), (1.72, 0), (.25, -1.35), (.25, -.48), (-1.5, -.48)]
    me = bpy.data.meshes.new('f'); me.from_pydata([(x * verso, y, z + .012) for x, y in P], [], [tuple(range(7)) if verso < 0 else tuple(range(6, -1, -1))]); me.materials.append(luminoso('fr', em, ca, 3.2 if acc else .9, 2.2, 1.7, morb=.3, alone=.1))
    bpy.context.collection.objects.link(bpy.data.objects.new('f', me))
def pompa(t):
    # leva della pompa a mano: impugnatura a T rossa e gialla che scende in una feritoia
    scena(); piano(); y = 1.7 - 3.3 * t
    loft('piastra', rett(6.2, 6.2, .35), [(0, 0), (0, .12), (.03, .17), (.10, .19), (.4, .19)], nero())
    loft('sponda', rett(1.5, 5.2, .7), [(0, .15), (0, .30), (.03, .36), (.10, .38), (.18, .36), (.23, .28), (.25, .195)], satin(), chiudi=False)
    loft('fess', rett(1.1, 4.8, .5), [(0, .19), (0, .196)], buio())
    for x in (-1, 1):
        for k in (-1, 1): dzus(x * 2.62, k * 2.62, .2, 45 * x * k, .19)
    o = loft('asta', cerchio(.30), [(0, -.2), (0, 2.2)], cromo(), (0, y, 0))
    g = loft('imp', lambda r: [(r * math.cos(2 * math.pi * i / 48), r * math.sin(2 * math.pi * i / 48)) for i in range(48)], [(.10, -2.3), (.38, -2.24), (.50, -2.1), (.54, -1.8), (.47, -1.2), (.45, 0), (.47, 1.2), (.54, 1.8), (.50, 2.1), (.38, 2.24), (.10, 2.3)], mat('rossa', (.38, .007, .005), 0, .38, .12, 110, usura=.5, col2=(.2, .02, .015), sporco=.5, vernice=.15), (0, y, 2.2), (0, math.pi / 2, 0), ang=70)
    for x in (-1.42, 1.42): loft('fascia', lambda r: [(r * math.cos(2 * math.pi * i / 48), r * math.sin(2 * math.pi * i / 48)) for i in range(48)], [(.44, -.12), (.512, -.11), (.512, .11), (.44, .12)], mat('gialla', (.62, .34, .01), 0, .42, .1, 90, usura=.5), (x, y, 2.2), (0, math.pi / 2, 0), chiudi=False)

# ---------- cosciale del pilota: fogli di bordo pinzati, per le schermate di testo ----------
def cosciale():
    scena(); uniforme(2.2); W, H = 13., 28.14
    loft('sfondo', rett(W + 2, H + 2, .1), [(0, -.3), (0, 0)], vernice())
    loft('tavola', rett(W - .7, H - .9, .6), [(0, 0), (0, .28), (.03, .36), (.10, .40), (.3, .40)], mat('tavola', (.016, .017, .019), 0, .5, .25, 100, usura=.5, sporco=.5))
    ca = mat('carta', (.76, .715, .60), 0, .66, .16, 95, lucido=.25, sporco=.35)
    for k, (dx, dy, r) in enumerate(((.10, -.12, -.008), (-.05, .05, .005), (0, 0, 0))):
        bpy.ops.mesh.primitive_grid_add(x_subdivisions=60, y_subdivisions=120, size=1, location=(dx, -.55 + dy, 0), rotation=(0, 0, r)); o = bpy.context.object; w, h = W - 2.0, H - 3.6
        for v in o.data.vertices:
            v.co.x *= w; v.co.y *= h
            v.co.z = .43 + .035 * k + (.010 + .006 * k) * max(0, v.co.x - 3.2) ** 2 * (max(0, -v.co.y - 6) / 7) ** 1.5 + .012 * k * max(0, -v.co.y - 11.3) ** 2
        o.data.shade_smooth(); o.data.materials.append(ca)
    # molla: lamiera piegata, due rivetti, rullo di presa
    loft('molla', rett(6.4, 1.75, .3), [(0, .55), (0, .78), (.03, .86), (.10, .90), (.4, .93)], mat('inox', (.56, .565, .57), 1, .27, .08, 24, spazz=(1, 24, 1), usura=.2, sporco=.5), (0, H / 2 - 1.62, 0))
    loft('rullo', rett(6.9, .44, .2), [(0, .5), (-.01, .7), (.05, .86), (.14, .94), (.2, .95)], neroplast(), (0, H / 2 - 2.62, 0), ang=70)
    for x in (-1, 1): loft('rv', cerchio(.24), [(0, .9), (0, .97), (.04, 1.03), (.12, 1.06)], cromo(), (x * 2.55, H / 2 - 1.55, 0))
    testo('SVALE AIR', 0, H / 2 - 1.55, .935, .52, mat('incm', (.05, .05, .05), .5, .6))

def fai_grandi():
    if vuoi('modulo-0'): modulo(6.5, 6.); ripresa('modulo-0', 6.5, 6., 620)
    if vuoi('modulo-1'): modulo(13., 5.2); ripresa('modulo-1', 13., 5.2, 1170)
    if vuoi('lente-rossa'): lente_rossa(); ripresa('lente-rossa', 7.5, 4.3, 560)
    for n, v in (('dx', 1), ('sx', -1)):
        for i in (0, 1):
            if vuoi(f'freccia-{n}-{i}'): freccia(v, i); ripresa(f'freccia-{n}-{i}', 7., 7., 560)
    for i in range(3):
        if vuoi(f'pompa-{i}'): pompa(i / 2); ripresa(f'pompa-{i}', 7., 7., 560)
    if vuoi('cloche'): cloche(); ripresa('cloche', 7.4, 5., 760)
    if vuoi('allarme-luce'): parete(True, True); ripresa('allarme-luce', 13., 28.14, 420)
    if vuoi('allarme'): parete(True); ripresa('allarme', 13., 28.14, 620)
    if vuoi('cosciale'): cosciale(); ripresa('cosciale', 13., 28.14, 660)
    if vuoi('fondo'): parete(False); ripresa('fondo', 13., 28.14, 620)
    if vuoi('orizzonte'): orizzonte(); ripresa('orizzonte', 6.4, 6.4, 420)

# ---------- sugo ----------
def sugo(seme):
    """olio idraulico scuro: campo di altezza con macchia, colature e schizzi (il nome del file resta sugo)"""
    scena(); piano(); g = np.random.default_rng(seme * 7 + 3); N = 560; W, H = 8., 4.4
    X, Y = np.meshgrid(np.linspace(-W / 2, W / 2, N), np.linspace(-H / 2, H / 2, int(N * H / W)))
    def onde(freq, k=18):
        a = np.zeros_like(X)
        for _ in range(k):
            t = g.uniform(0, 2 * np.pi); f = freq * g.uniform(.6, 1.5); a += np.cos(X * f * np.cos(t) + Y * f * np.sin(t) + g.uniform(0, 6.28))
        return a / np.sqrt(k)
    xd, yd = X + .10 * onde(2.2) + .035 * onde(7), Y + .10 * onde(2.2) + .035 * onde(7)
    campo = np.zeros_like(X)
    def goccia(x, y, r, sx=1., sy=1., p=1.):
        nonlocal campo; campo += p * np.exp(-(((xd - x) / (r * sx)) ** 2 + ((yd - y) / (r * sy)) ** 2) * 1.2)
    def striscio(x, y, lungo, largo, giro):      # passata di straccio: piatta, sfrangiata lungo il verso
        nonlocal campo; u = (X - x) * np.cos(giro) + (Y - y) * np.sin(giro); w = -(X - x) * np.sin(giro) + (Y - y) * np.cos(giro) + .05 * onde(1.6)
        fr = sum(np.sin(w * k + g.uniform(0, 6.28)) for k in (17, 29, 47)) / 3; pu = np.clip(1 - np.abs(u) / (lungo * (1 + .22 * fr)), 0, 1)
        campo += np.exp(-(w / largo) ** 2 * 1.3) * pu ** .45 * (.74 + .34 * fr)
    for _ in range(4): striscio(g.uniform(-1.2, 1.2), g.uniform(.05, 1.05), g.uniform(1.7, 2.9), g.uniform(.26, .46), g.normal(0, .16))
    for _ in range(7): goccia(g.uniform(-2.6, 2.6), .55 + g.normal(0, .42), g.uniform(.22, .55), g.uniform(.8, 1.7), g.uniform(.6, 1.1))
    for _ in range(10):      # colature sottili, di lunghezza diversa
        x = g.uniform(-2.9, 2.9); lungo = .35 + 2.1 * g.uniform(0, 1) ** 1.8; rr = g.uniform(.06, .13)
        pa = max(12, int(lungo / .035))
        for q in np.linspace(0, 1, pa): goccia(x + .04 * np.sin(q * 5 + x), .35 - lungo * q, rr * (1 - .45 * q), p=min(1, .9 * lungo / pa / (rr * (1 - .45 * q))))
        goccia(x + .04 * np.sin(5 + x), .35 - lungo, rr * 1.15, .9, 1.25)
    for _ in range(30):
        t = g.uniform(0, 6.28); d = g.uniform(.95, 1.55); goccia(2.4 * d * np.cos(t), .35 + 1.15 * d * np.sin(t), .025 + .11 * g.uniform(0, 1) ** 3)
    bordo = np.minimum(np.minimum(W / 2 - np.abs(X), H / 2 - np.abs(Y)) / .25, 1).clip(0); campo *= bordo
    f = campo - .42
    alt = np.where(f > 0, .060 * (1 - np.exp(-np.maximum(f, 0) * 3)) + .030 * np.tanh(np.maximum(f, 0)), 0)
    z = alt * 1.25 + .007 * onde(4, 20) * np.clip(f / .5, 0, 1)
    ny, nx = X.shape; ok = f > 0
    v = np.stack([X, Y, np.maximum(z, 0) + .002], -1).reshape(-1, 3)
    id_ = np.arange(nx * ny).reshape(ny, nx)
    q = ok[:-1, :-1] & ok[1:, :-1] & ok[:-1, 1:] & ok[1:, 1:]
    fc = np.stack([id_[:-1, :-1][q], id_[:-1, 1:][q], id_[1:, 1:][q], id_[1:, :-1][q]], -1)
    me = bpy.data.meshes.new('sugo'); me.from_pydata(v.tolist(), [], fc.tolist()); me.shade_smooth()
    # colore per vertice: nero lucido dove è spesso, ambra bruna dove il velo è sottile
    a = me.color_attributes.new('c', 'FLOAT_COLOR', 'POINT'); s = np.clip(1 - f / .30, 0, 1)[..., None] ** 1.3
    c = np.array([.006, .0045, .003]) * (1 - s) + np.array([.10, .042, .008]) * s
    a.data.foreach_set('color', np.concatenate([c, 1 - .62 * s ** 1.6], -1).astype(np.float32).ravel())
    m = mat('olio', (.01, .006, .003), 0, .07, 0, 26, vernice=.6, lucido=.7); n, l = m.node_tree.nodes, m.node_tree.links
    at = n.new('ShaderNodeVertexColor'); at.layer_name = 'c'; l.new(at.outputs[0], n['Principled BSDF'].inputs['Base Color']); l.new(at.outputs[1], n['Principled BSDF'].inputs['Alpha'])
    me.materials.append(m); o = bpy.data.objects.new('sugo', me); bpy.context.collection.objects.link(o)
def fai_sugo():
    for i in range(4):
        if vuoi(f'sugo-{i}'): sugo(i); ripresa(f'sugo-{i}', 8., 4.4, 480)

if __name__ == '__main__':
    for f in (fai_bottoni, fai_levette, fai_manopole, fai_cursori, fai_funghi, fai_resto, fai_grandi, fai_sugo): f()
