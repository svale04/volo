"""Comandi di cabina in Cycles: PNG trasparenti con ombra, poi cabina_foglio.py li unisce in WebP.
Uso: python cabina.py CARTELLA_USCITA [nome nome ...] [--campioni N] [--scala 1.0]
Luce unica: softbox in alto a sinistra. Camera ortografica a picco. Unità: circa 1 cm."""
import bpy, sys, math, os, random
import numpy as np
from mathutils import Vector

arg = sys.argv[1:]
def opz(n, d):
    if n in arg:
        i = arg.index(n); v = arg[i + 1]; del arg[i:i + 2]; return type(d)(v)
    return d
CAMP, SCALA = opz('--campioni', 160), opz('--scala', 1.0)
SALTA = '--salta' in arg      # non rifà i PNG già pronti
if SALTA: arg.remove('--salta')
OUT, SOLO = arg[0], arg[1:]
os.makedirs(OUT, exist_ok=True)

# ---------- scena ----------
def scena():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s = bpy.context.scene
    s.render.engine = 'CYCLES'
    s.cycles.device = 'CPU'
    s.render.threads_mode = 'FIXED'; s.render.threads = 2
    s.cycles.samples = CAMP
    s.cycles.use_adaptive_sampling = True; s.cycles.adaptive_threshold = 0.02
    s.cycles.use_denoising = True; s.cycles.denoiser = 'OPENIMAGEDENOISE'
    s.cycles.max_bounces = 6; s.cycles.sample_clamp_indirect = 4
    s.cycles.filter_width = 1.1
    s.render.film_transparent = True
    s.render.image_settings.file_format = 'PNG'; s.render.image_settings.color_mode = 'RGBA'
    s.view_settings.view_transform = 'AgX'
    s.view_settings.look = 'AgX - Medium High Contrast'
    s.view_settings.exposure = 0.0
    # ambiente: studio scuro con cielo chiaro in alto a sinistra, così il metallo ha qualcosa da riflettere
    w = bpy.data.worlds.new('w'); s.world = w; w.use_nodes = True
    n, l = w.node_tree.nodes, w.node_tree.links
    tc = n.new('ShaderNodeTexCoord')
    dot = n.new('ShaderNodeVectorMath'); dot.operation = 'DOT_PRODUCT'
    dot.inputs[1].default_value = Vector((-.55, .6, .58)).normalized()
    r = n.new('ShaderNodeValToRGB'); e = r.color_ramp
    e.elements[0].position = 0.0; e.elements[0].color = (.018, .022, .03, 1)
    e.elements[1].position = 1.0; e.elements[1].color = (1.5, 1.45, 1.35, 1)
    for p, c in ((.35, (.07, .08, .10, 1)), (.56, (.30, .32, .36, 1)), (.72, (.16, .17, .2, 1)), (.86, (.75, .75, .74, 1))):
        q = e.elements.new(p); q.color = c
    l.new(tc.outputs['Generated'], dot.inputs[0]); l.new(dot.outputs['Value'], r.inputs[0])
    l.new(r.outputs[0], n['Background'].inputs[0]); n['Background'].inputs[1].default_value = .8
    luce('chiave', (-4.6, 5.6, 9.5), 4.2, 880, (1, .96, .9))
    luce('lama', (-2.6, 3.2, 12), 1.9, 130, (1, .98, .94))      # quasi a picco: dà il riflesso lucido
    luce('riempi', (7, -5, 7), 6, 90, (.75, .85, 1))
    return s

def luce(nome, pos, lato, watt, col):
    d = bpy.data.lights.new(nome, 'AREA'); d.size = lato; d.energy = watt; d.color = col
    o = bpy.data.objects.new(nome, d); o.location = pos
    o.rotation_euler = (-Vector(pos)).to_track_quat('-Z', 'Y').to_euler()
    bpy.context.collection.objects.link(o)

def ripresa(nome, largo, alto, px):
    """largo/alto in unità; px = larghezza in pixel"""
    s = bpy.context.scene
    c = bpy.data.cameras.new('c'); c.type = 'ORTHO'; c.ortho_scale = max(largo, alto)
    o = bpy.data.objects.new('c', c); o.location = (0, 0, 20); bpy.context.collection.objects.link(o)
    s.camera = o
    s.render.resolution_x = round(px * SCALA); s.render.resolution_y = round(px * SCALA * alto / largo)
    s.render.filepath = os.path.join(OUT, nome + '.png')
    bpy.ops.render.render(write_still=True)
    bpy.data.objects.remove(o)
    print('FATTO', nome, flush=True)

def piano():
    bpy.ops.mesh.primitive_plane_add(size=60); o = bpy.context.object; o.is_shadow_catcher = True
    o.data.materials.append(mat('piano', (.16, .2, .24), 0, .6)); return o

# ---------- materiali ----------
def mat(nome, col, metallo=0., ruv=.4, grana=0., scala=30., usura=0., col2=(.62, .62, .6), sotto=0., emis=None, forza=0., vernice=0., spazz=None, sporco=0., lucido=.5):
    m = bpy.data.materials.get(nome)
    if m: return m
    m = bpy.data.materials.new(nome); m.use_nodes = True
    n, l = m.node_tree.nodes, m.node_tree.links
    b = n['Principled BSDF']
    b.inputs['Base Color'].default_value = (*col, 1)
    b.inputs['Metallic'].default_value = metallo; b.inputs['Roughness'].default_value = ruv
    b.inputs['Specular IOR Level'].default_value = lucido
    b.inputs['Coat Weight'].default_value = vernice; b.inputs['Coat Roughness'].default_value = .12
    if sotto:
        b.inputs['Subsurface Weight'].default_value = sotto
        b.inputs['Subsurface Radius'].default_value = (.5, .2, .1); b.inputs['Subsurface Scale'].default_value = .3
    if emis:
        b.inputs['Emission Color'].default_value = (*emis, 1); b.inputs['Emission Strength'].default_value = forza
    tc = n.new('ShaderNodeTexCoord')
    def rum(sc, det=4., stira=None):
        t = n.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value = sc; t.inputs['Detail'].default_value = det
        if stira:
            mp = n.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = stira
            l.new(tc.outputs['Object'], mp.inputs[0]); l.new(mp.outputs[0], t.inputs['Vector'])
        else: l.new(tc.outputs['Object'], t.inputs['Vector'])
        return t.outputs['Fac']
    def mate(op, a, c, clamp=False):
        q = n.new('ShaderNodeMath'); q.operation = op; q.use_clamp = clamp
        for i, v in enumerate((a, c)):
            if isinstance(v, (int, float)): q.inputs[i].default_value = v
            else: l.new(v, q.inputs[i])
        return q.outputs[0]
    norm = None
    if grana or spazz:
        bu = n.new('ShaderNodeBump'); bu.inputs['Strength'].default_value = grana or .15; bu.inputs['Distance'].default_value = .02
        l.new(rum(scala, 3, spazz), bu.inputs['Height']); norm = bu.outputs[0]; l.new(norm, b.inputs['Normal'])
    colore = None
    if sporco:
        mx = n.new('ShaderNodeMix'); mx.data_type = 'RGBA'
        mx.inputs[6].default_value = (*col, 1); mx.inputs[7].default_value = (col[0] * .35, col[1] * .33, col[2] * .3, 1)
        l.new(mate('MULTIPLY', mate('MULTIPLY', mate('SUBTRACT', rum(2.2, 8), .45), 4, True), sporco), mx.inputs[0])
        colore = mx.outputs[2]
        l.new(mate('ADD', mate('MULTIPLY', rum(5, 6), .3), ruv - .12), b.inputs['Roughness'])
    if usura:
        # bordi consumati: dove la normale smussata si scosta da quella vera, e il rumore lo permette
        bv = n.new('ShaderNodeBevel'); bv.samples = 6; bv.inputs['Radius'].default_value = .09
        ge = n.new('ShaderNodeNewGeometry'); dp = n.new('ShaderNodeVectorMath'); dp.operation = 'DOT_PRODUCT'
        l.new(bv.outputs[0], dp.inputs[0]); l.new(ge.outputs['Normal'], dp.inputs[1])
        bordo = mate('MULTIPLY', mate('SUBTRACT', 1., dp.outputs['Value']), 9.)
        k = mate('MULTIPLY', mate('SUBTRACT', mate('ADD', bordo, mate('MULTIPLY', rum(9, 9), 1.5)), 1.55 - usura * .5), 7., True)
        mx = n.new('ShaderNodeMix'); mx.data_type = 'RGBA'; mx.inputs[6].default_value = (*col, 1); mx.inputs[7].default_value = (*col2, 1)
        if colore: l.new(colore, mx.inputs[6])
        l.new(k, mx.inputs[0]); colore = mx.outputs[2]
        if metallo < .5: l.new(k, b.inputs['Metallic'])
    if colore: l.new(colore, b.inputs['Base Color'])
    return m

nero = lambda: mat('nero', (.022, .024, .027), .1, .42, .25, 60, usura=.55, sporco=.3)
neroplast = lambda: mat('neroplast', (.018, .019, .021), 0, .38, .3, 90, sporco=.2)
buio = lambda: mat('buio', (.004, .004, .005), 0, .6)
cromo = lambda: mat('cromo', (.78, .78, .77), 1, .2, .05, 14, sporco=.25)
satin = lambda: mat('satin', (.55, .56, .57), 1, .36, .12, 40, spazz=(1, 14, 1), sporco=.35)
bianco = lambda: mat('bianco', (.85, .84, .78), 0, .5)

# ---------- forme ----------
def tondo(w, h, r, d, seg=14):
    w, h = max(w - 2 * d, .02), max(h - 2 * d, .02); r = min(max(r - d, .01), w / 2, h / 2)
    p = []
    for cx, cy, a0 in ((1, 1, 0), (-1, 1, 90), (-1, -1, 180), (1, -1, 270)):
        for i in range(seg + 1):
            a = math.radians(a0 + 90 * i / seg)
            p.append((cx * (w / 2 - r) + r * math.cos(a), cy * (h / 2 - r) + r * math.sin(a)))
    return p
def poligono(rag, lati, d, den=8):
    p = []
    for i in range(lati):
        a, b = (math.radians(360 * (i + q) / lati) for q in (0, 1)); R = rag - d
        for j in range(den):
            t = j / den; p.append((R * (math.cos(a) * (1 - t) + math.cos(b) * t), R * (math.sin(a) * (1 - t) + math.sin(b) * t)))
    return p
def dentato(rag, denti, prof, d, n=240):
    R = rag - d
    return [((R - prof * (.5 + .5 * math.cos(denti * a)) ** 3) * math.cos(a), (R - prof * (.5 + .5 * math.cos(denti * a)) ** 3) * math.sin(a)) for a in (2 * math.pi * i / n for i in range(n))]

def loft(nome, anello, profilo, m, pos=(0, 0, 0), rot=(0, 0, 0), chiudi=True, ang=38):
    """anello(rientro) -> punti; profilo = [(rientro, z)...] dal basso in su"""
    v, f = [], []
    for d, z in profilo: v += [(x, y, z) for x, y in anello(d)]
    n = len(v) // len(profilo)
    for k in range(len(profilo) - 1):
        for i in range(n):
            j = (i + 1) % n; a = k * n; f.append((a + i, a + j, a + n + j, a + n + i))
    if chiudi: f.append(tuple(range(len(v) - n, len(v))))
    me = bpy.data.meshes.new(nome); me.from_pydata(v, [], f); me.materials.append(m)
    me.shade_smooth(); me.set_sharp_from_angle(angle=math.radians(ang))
    o = bpy.data.objects.new(nome, me); o.location = pos; o.rotation_euler = rot; bpy.context.collection.objects.link(o)
    return o
def smusso(h, r, passi=6, base=0, fuori=0):
    """profilo di un pezzo con bordo arrotondato"""
    return [(fuori, base)] + [(fuori + r * (1 - math.cos(math.pi / 2 * i / passi)), h - r + r * math.sin(math.pi / 2 * i / passi)) for i in range(passi + 1)]
def cerchio(r, seg=24): return lambda d: [(max(r - d, .004) * math.cos(t), max(r - d, .004) * math.sin(t)) for t in (math.pi * i / (2 * seg) for i in range(4 * seg))]
def rett(w, h, r, seg=14): return lambda d: tondo(w, h, r, d, seg)

def vite(x, y, r=.2, ang=0., z=0.):
    loft('rondella', cerchio(r * 1.25), [(0, z), (0, z + .02), (.02, z + .035)], satin(), (x, y, 0))
    p = [(0, z + .03), (0, z + .07), (r * .12, z + .1), (r * .4, z + .125), (r * .8, z + .135)]
    loft('vite', cerchio(r), p, cromo(), (x, y, 0))
    for a in (ang, ang + 90):
        loft('taglio', rett(r * 1.3, r * .24, r * .05), [(0, z + .128), (0, z + .139)], buio(), (x, y, 0), (0, 0, math.radians(a)))

# ---------- bottone ----------
TINTE = {
    'ambra': ((.72, .25, .008), (1, .42, .02)), 'rosso': ((.5, .014, .008), (1, .07, .015)),
    'verde': ((.02, .20, .06), (.06, 1, .2)), 'avorio': ((.66, .6, .46), (1, .74, .34)),
}
def bottone(t, giu, acceso):
    scena(); piano(); col, em = TINTE[t]
    R = rett(3.0, 3.0, .32)
    loft('flangia', R, [(0, 0), (0, .07), (.03, .10), (.30, .10)], nero(), chiudi=False)
    loft('ghiera', R, [(.16, .05), (.16, .46), (.19, .52), (.24, .55), (.31, .55), (.36, .52), (.39, .45), (.39, -.3)], satin(), chiudi=False)
    loft('pozzo', R, [(.38, -.2), (1.2, -.2)], buio())
    z = .10 if giu == 1 else .34 if giu else .62
    C0 = rett(2.08, 2.08, .26)
    C = lambda d: C0(d) if d >= 0 else [((1 + d) * (x * (1 + d) - u * d), (1 + d) * (y * (1 + d) - v * d)) for (x, y), (u, v) in zip(C0(.09), [(.99 * math.cos(t), .99 * math.sin(t)) for t in (math.radians(90 * (q + (i + .5) / 15)) for q in range(4) for i in range(15))])]   # conca: dal quadrato al cerchio
    m = mat('tappo' + str(acceso), col, 0, .3, .12, 50, sotto=.25, vernice=.35, sporco=.35, emis=em, forza=.16 if acceso else 0)
    conca = [(-k / 14, z + .5 - .17 * (1 - (1 - k / 14) ** 2.2)) for k in range(1, 14)]
    loft('tappo', C, [(0, z - .6), (0, z + .40), (.012, z + .45), (.04, z + .485), (.09, z + .5)] + conca, m, ang=60)
    # barra luminosa
    zz = z + .42
    loft('cornice', rett(1.42, .46, .08, 8), [(0, zz - .1), (0, zz + .05), (.03, zz + .075), (.07, zz + .075), (.09, zz + .04)], neroplast(), (0, .45, 0))
    lente = mat('lente' + str(acceso), tuple(c * (.5 if acceso else .10) + .01 for c in em), 0, .18, vernice=.6, emis=em, forza=1.7 if acceso else 0)
    loft('lente', rett(1.20, .25, .05, 8), [(0, zz), (0, zz + .05), (.03, zz + .065)], lente, (0, .45, 0))
def fai_bottoni():
    for t in TINTE:
        for i, (g, a) in enumerate(((0, 0), (.5, 1), (1, 1), (0, 1))):
            nome = f'b-{t}-{i}'
            if vuoi(nome): bottone(t, g, a); ripresa(nome, 3.9, 3.9, 288)

# ---------- levetta ----------
def levetta(ang):
    scena(); piano()
    P = rett(2.3, 3.9, .35)
    loft('piastra', P, smusso(.16, .07), nero())
    [vite(x, y, .11, 31 * x + 50 * y, .15) for x in (-.88, .88) for y in (-1.68, 1.68)]
    loft('rond', cerchio(.9), smusso(.25, .05, base=.1), satin())
    loft('dado', lambda d: poligono(.84, 6, d), [(0, .2), (0, .50), (.05, .56), (.14, .58)], cromo())
    loft('colletto', cerchio(.56), [(0, .5), (0, .68), (.03, .72), (.10, .74), (.15, .70), (.17, .5)], cromo(), chiudi=False)
    loft('foro', cerchio(.42), [(0, .5), (0, .6)], buio())
    # leva a mazza: tornita lungo z, poi inclinata; segno: angolo positivo = su
    pr = [(.25, -.3), (.25, .1), (.22, .35), (.20, .8), (.23, 1.25), (.32, 1.75), (.38, 2.05)]
    pr += [(.38 * math.cos(a), 2.08 + .38 * math.sin(a)) for a in np.linspace(.1, 1.45, 8)]
    loft('leva', lambda r: [(r * math.cos(2 * math.pi * i / 48), r * math.sin(2 * math.pi * i / 48)) for i in range(48)], pr, mat('leva', (.9, .9, .88), 1, .24, .03, 12, sporco=.15), (0, 0, .5), (math.radians(-ang), 0, 0), ang=70)
    loft('sfera', cerchio(.34), [(0, .5), (.02, .62), (.08, .72), (.17, .79), (.28, .82)], mat('gomma', (.02, .02, .02), 0, .7), ang=70)
def fai_levette():
    for i, a in enumerate((-40, -20, 0, 20, 40)):
        if vuoi(f'l-{i}'): levetta(a); ripresa(f'l-{i}', 3.3, 4.4, 276)

# ---------- manopola ----------
def manopola(ang):
    scena(); piano()
    loft('base', cerchio(1.62, 40), [(0, 0), (0, .10), (.03, .15), (.08, .17), (.3, .17)], nero())
    loft('anello', cerchio(1.40, 40), [(0, .1), (0, .24), (.03, .27), (.09, .27), (.12, .22)], satin(), chiudi=False)
    rot = (0, 0, math.radians(ang)); pl = mat('bachelite', (.022, .022, .024), 0, .30, .1, 60, vernice=.25, usura=.25, col2=(.16, .16, .16), sporco=.25)
    loft('corpo', lambda d: dentato(1.24, 22, .10, d), [(0, .2), (.03, .72), (.06, .80), (.12, .85), (.20, .87), (.3, .86), (1.1, .84)], pl, rot=rot, ang=50)
    loft('disco', cerchio(.96, 40), [(0, .8), (0, .9), (.03, .92), (.2, .92)], satin(), rot=rot)
    B = loft('barra', rett(2.66, .62, .27), smusso(1.55, .13, base=.7), pl, (.06, 0, 0), rot)
    B.location = (.06 * math.cos(rot[2]), .06 * math.sin(rot[2]), 0)
    c, s = math.cos(rot[2]), math.sin(rot[2])
    loft('tacca', rett(1.16, .15, .05, 6), [(0, 1.5), (0, 1.556), (.01, 1.562)], mat('tacca', (.95, .93, .85), 0, .45, emis=(1, .95, .8), forza=.15), (.72 * c, .72 * s, 0), rot)
def fai_manopole():
    for i in range(7):
        if vuoi(f'm-{i}'): manopola(45 - 15 * i); ripresa(f'm-{i}', 3.7, 3.7, 300)

# ---------- cursore ----------
def binario():
    scena(); piano(); W = 15.
    P = rett(W, 1.9, .45)
    loft('piastra', P, smusso(.14, .06), nero())
    loft('sponda', rett(W - 1.0, .86, .43), [(0, .1), (0, .24), (.03, .28), (.10, .28), (.15, .24), (.17, .1)], satin(), chiudi=False)
    loft('fondo', rett(W - 1.3, .58, .29), [(0, .13), (0, .15)], buio())
    for s in (-1, 1): vite(s * (W / 2 - .26), 0, .12, 30 * s, .13)
def tacca():
    scena(); piano()
    loft('tacca', rett(.13, .5, .05, 6), [(0, 0), (0, .04), (.02, .055)], mat('avorio', (.85, .82, .7), 0, .4))
def maniglia(k):
    scena(); piano()
    if k == 0:    # cappuccio nero a coste con riga bianca
        loft('m', rett(1.5, 2.7, .22), [(0, .32), (0, .5), (.10, 1.0), (.13, 1.06), (.2, 1.08)], neroplast())
        for i in range(-4, 5):
            if i: loft('c', rett(.075, 2.3, .03, 4), [(0, 1.0), (.005, 1.13 + .02 * abs(i)), (.02, 1.15 + .02 * abs(i))], neroplast(), (i * .145 + (.03 if i > 0 else -.03), 0, 0))
        loft('r', rett(.11, 2.34, .03, 4), [(0, 1.0), (0, 1.1), (.01, 1.105)], mat('riga', (.95, .93, .86), 0, .4, emis=(1, .95, .85), forza=.12))
    elif k == 1:  # alluminio zigrinato con riga arancio
        loft('m', rett(1.5, 2.7, .3), smusso(1.05, .12, base=.3), satin())
        for s in (-1, 1):
            for i in range(4): loft('g', rett(.07, 2.1, .03, 4), [(0, 1.0), (0, 1.062)], buio(), (s * (.28 + i * .125), 0, 0))
        loft('r', rett(.17, 2.5, .04, 4), [(0, 1.0), (0, 1.07), (.01, 1.075)], mat('arancio', (.9, .2, .01), 0, .4, emis=(1, .25, .02), forza=.15))
    else:         # leva di spinta: impugnatura a cilindro color crema, col pulsante
        loft('g', rett(1.0, 1.0, .2), smusso(.7, .1, base=.3), satin())
        cr = mat('crema', (.62, .58, .48), 0, .34, .08, 50, vernice=.3, usura=.2, col2=(.25, .24, .2), sporco=.4)
        loft('m', rett(1.24, 2.8, .5), [(0, .6), (-.04, .8), (0, 1.0), (.08, 1.18), (.2, 1.32), (.36, 1.40), (.5, 1.42)], cr, ang=70)
        loft('p', cerchio(.27), [(0, 1.3), (0, 1.47), (.03, 1.5), (.1, 1.52)], mat('pr', (.55, .02, .01), 0, .3, vernice=.4), (0, .72, 0))
        loft('r', rett(.10, 1.3, .03, 4), [(0, 1.3), (0, 1.425)], buio(), (0, -.45, 0))
def fai_cursori():
    if vuoi('c-binario'): binario(); ripresa('c-binario', 15.6, 2.6, 936)
    if vuoi('c-tacca'): tacca(); ripresa('c-tacca', .5, .9, 30)
    for k in range(3):
        if vuoi(f'c-maniglia-{k}'): maniglia(k); ripresa(f'c-maniglia-{k}', 2.6, 3.7, 156)

# ---------- fungo da tenere premuto ----------
def fungo(giu, acceso):
    scena(); piano()
    gi = mat('giallo', (.72, .42, .012), 0, .36, .12, 40, usura=.5, sporco=.6, vernice=.2)
    loft('flangia', cerchio(1.95, 48), [(0, 0), (0, .12), (.03, .17), (.09, .19), (.3, .19)], gi)
    loft('gola', cerchio(1.44, 48), [(0, .15), (0, .28), (.04, .33), (.12, .33), (.17, .28), (.17, .12)], cromo(), chiudi=False)
    loft('fondo', cerchio(1.3, 40), [(0, .13), (0, .14)], buio())
    loft('soffietto', cerchio(.8, 40), [(0, 0), (0, .7)], neroplast())
    z = .18 if giu else .62
    ro = mat('fungo' + str(acceso), (.50, .010, .008), 0, .26, .05, 30, vernice=.5, sotto=.15, sporco=.3, emis=(1, .06, .02), forza=.35 if acceso else 0)
    R = 1.5
    pr = [(.1, z), (.02, z + .05), (0, z + .14), (.02, z + .24)] + [(R - R * .985 * math.cos(a), z + .24 + .52 * math.sin(a)) for a in np.linspace(.12, 1.5, 18)]
    loft('testa', cerchio(R, 48), pr, ro, ang=75)
def fai_funghi():
    for i, (g, a) in enumerate(((0, 0), (1, 1))):
        if vuoi(f'h-{i}'): fungo(g, a); ripresa(f'h-{i}', 4.8, 4.8, 384)

# ---------- spie, viti, cornici ----------
def spia(acc, giu):
    scena(); piano()
    loft('dado', cerchio(1.2, 40), [(0, 0), (0, .12), (.03, .17), (.10, .19), (.3, .19)], nero())
    loft('ghiera', cerchio(1.0, 40), [(0, .1), (0, .36), (.04, .42), (.10, .44), (.17, .42), (.2, .34), (.2, 0)], cromo(), chiudi=False)
    z = .0 if giu else .24
    em = (1, .17, .003)
    m = mat('lente', (.7, .12, .004) if acc else (.16, .035, .008), 0, .16, vernice=.8, sotto=.2, emis=em, forza=.95 if acc else 0)
    R = .78
    loft('lente', cerchio(R, 40), [(0, 0), (0, z + .2)] + [(R - R * .98 * math.cos(a), z + .2 + .3 * math.sin(a)) for a in np.linspace(.1, 1.5, 12)], m, ang=70)
def cornice_display():
    scena(); piano()
    w, h = 12., 8.
    loft('telaio', rett(w, h, .7), [(0, 0), (0, .5), (.05, .62), (.14, .68), (.62, .68), (.70, .64), (.78, .5), (.95, .12)], mat('telaio', (.05, .056, .063), .2, .45, .3, 50, usura=.5, sporco=.4), chiudi=False)
    loft('vetro', rett(w - 1.7, h - 1.7, .2), [(0, .1), (0, .12)], mat('vetro', (.003, .0045, .0045), 0, 1, lucido=0))
    a = 0
    for x in (-1, 1):
        for y in (-1, 1): a += 37; vite(x * (w / 2 - .42), y * (h / 2 - .42), .17, a, .66)
def targhetta():
    scena(); piano()
    loft('t', rett(6, 2, .16), [(0, 0), (0, .07), (.02, .10), (.07, .125), (.3, .125)], mat('targa', (.007, .0075, .009), 0, .5, .25, 70, sporco=.5, usura=.25, col2=(.3, .3, .28)))
def finestra(acc):
    scena(); piano()
    loft('c', rett(6, 2, .2), [(0, 0), (0, .12), (.03, .17), (.08, .19), (.15, .19), (.20, .15), (.22, .08)], nero(), chiudi=False)
    m = mat('v', (.8, .26, .006) if acc else (.016, .016, .017), 0, .3, vernice=.3, emis=(1, .31, .004), forza=.75 if acc else 0)
    loft('v', rett(5.58, 1.58, .08), [(0, .05), (0, .1), (.03, .11)], m)
def fai_resto():
    for i, (a, g) in enumerate(((0, 0), (1, 0), (1, 1))):
        if vuoi(f'spia-{i}'): spia(a, g); ripresa(f'spia-{i}', 3., 3., 192)
    for i, a in enumerate((12, 41, 68)):
        if vuoi(f'vite-{i}'): scena(); piano(); vite(0, 0, .5, a); ripresa(f'vite-{i}', 1.8, 1.8, 48)
    if vuoi('display'): cornice_display(); ripresa('display', 12.6, 8.6, 630)
    if vuoi('targhetta'): targhetta(); ripresa('targhetta', 6.4, 2.4, 256)
    for i in (0, 1):
        if vuoi(f'finestra-{i}'): finestra(i); ripresa(f'finestra-{i}', 6.4, 2.4, 256)

# ---------- volantino e tasto gigante ----------
def tubo(punti, rag, m, z=0.):
    cu = bpy.data.curves.new('tubo', 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = 1; cu.bevel_resolution = 10; cu.resolution_u = 24
    sp = cu.splines.new('BEZIER'); sp.bezier_points.add(len(punti) - 1)
    for q, (x, y), ra in zip(sp.bezier_points, punti, rag): q.co = (x, y, z); q.radius = ra; q.handle_left_type = q.handle_right_type = 'AUTO'
    cu.use_fill_caps = True; cu.materials.append(m); o = bpy.data.objects.new('tubo', cu); bpy.context.collection.objects.link(o)
def cloche():
    scena(); ne = mat('resina', (.03, .032, .036), 0, .36, .12, 60, vernice=.15, usura=.3, col2=(.2, .2, .2), sporco=.4)
    for s in (-1, 1):
        tubo([(s * .5, -.75), (s * 1.7, -1.1), (s * 2.75, -.55), (s * 3.05, .7), (s * 2.75, 2.05)], (.34, .36, .40, .43, .36), ne, .7)
        loft('t', cerchio(.37), [(0, .5), (.02, .9), (.1, 1.06), (.25, 1.12)], ne, (s * 2.74, 2.1, 0), ang=70)
        for k in range(5): loft('dita', rett(.62, .05, .02, 4), [(0, 1.0), (0, 1.145)], buio(), (s * (3.02 - .02 * k), -.05 + .24 * k, 0), (0, 0, s * .05 * (k - 2)))
        loft('pul', cerchio(.17), [(0, 1), (0, 1.25), (.03, 1.28), (.08, 1.3)], mat('pr' + str(s), (.55, .02, .01) if s < 0 else (.7, .6, .1), 0, .3, vernice=.4), (s * 2.78, 1.72, 0))
    loft('mozzo', rett(2.5, 1.9, .42), smusso(1.25, .22), ne, (0, -.62, 0))
    loft('targa', rett(1.75, .95, .1), [(0, 1.2), (0, 1.29), (.03, 1.31)], satin(), (0, -.62, 0))
    for x in (-1, 1): vite(x * 1.02, .05, .09, 30 * x, 1.24); vite(x * 1.02, -1.3, .09, 50 * x, 1.24)
    for t, y, g in (('104', -.72, .62), ('SVALE AIR', -.32, .22)):
        cu = bpy.data.curves.new('x', 'FONT'); cu.body = t; cu.size = g; cu.align_x = 'CENTER'; cu.align_y = 'CENTER'; cu.extrude = .01; cu.materials.append(buio())
        o = bpy.data.objects.new('x', cu); o.location = (0, y - .08, 1.315); bpy.context.collection.objects.link(o)
def lastra(giu):
    scena(); piano(); R = rett(6, 4.4, .5)
    loft('ghiera', R, [(0, 0), (0, .5), (.05, .6), (.14, .64), (.24, .6), (.30, .45), (.30, -.2)], nero(), chiudi=False)
    loft('pozzo', R, [(.28, -.2), (.9, -.2)], buio()); z = .5 if giu else .95
    loft('tasto', rett(5.28, 3.68, .34), [(0, 0), (0, z - .2), (.03, z - .08), (.10, z - .01), (.20, z), (.45, z - .03), (.8, z - .05)], mat('tasto', (.55, .016, .008), 0, .3, .1, 45, vernice=.4, sotto=.15, sporco=.25, emis=(1, .06, .01), forza=.22 if giu else 0), ang=70)
VERNICE = (.105, .15, .178)
def lontana():
    # per le lastre grandi la stessa luce, più lontana: stessa direzione, caduta più dolce
    for n, k in (('chiave', 2.4), ('lama', 2.4), ('riempi', 2.)):
        o = bpy.data.objects[n]; o.location *= k; o.data.size *= k * .8; o.data.energy *= k * k
def modulo(w, h):
    scena(); lontana()
    bpy.ops.mesh.primitive_plane_add(size=60, location=(0, 0, -.35)); bpy.context.object.data.materials.append(buio())
    v = mat('vernice', VERNICE, 0, .44, .5, 16, usura=.62, col2=(.46, .47, .47), sporco=.42, vernice=.12)
    loft('piastra', rett(w - .13, h - .13, .26), [(0, -.35), (0, .0), (.02, .06), (.07, .11), (.14, .13), (.22, .135)], v)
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
def parete(rossa):
    # lamiera della cabina a tutto schermo: pannelli rivettati, giunti, nervature
    scena(); lontana(); W, H = 13., 28.14
    bpy.ops.mesh.primitive_plane_add(size=60, location=(0, 0, -.3)); bpy.context.object.data.materials.append(buio())
    v = mat('parete', (.36, .012, .008) if rossa else VERNICE, 0, .42, .5, 14, usura=.45, col2=(.42, .43, .43), sporco=.5, vernice=.2)
    if rossa: strisce(v, H / 2 - 1.05)
    tagli = [-H / 2, -H / 2 + 1.05, H / 2 - 1.05, H / 2] if rossa else [-H / 2, H / 2]
    for a, b in zip(tagli, tagli[1:]):
        o = loft('p', rett(W - .1, b - a - .09, .16), [(0, -.3), (0, .0), (.03, .06), (.09, .09), (.2, .1)], v, (0, (a + b) / 2, 0))
        if b - a < 2: continue
        for y in (a + .42, b - .42):
            for x in np.arange(-W / 2 + .5, W / 2 - .3, (W - 1) / 10): riv(x, y)
        for x in (-W / 2 + .42, W / 2 - .42):
            k = int((b - a - .84) / 1.22)
            for y in np.linspace(a + .42, b - .42, k + 1)[1:-1]: riv(x, y)
def riv(x, y):
    loft('riv', cerchio(.13, 7), [(-.03, .08), (0, .11), (.02, .15), (.06, .18), (.10, .19)], mat('rivetto', (.2, .24, .27), .7, .4), (x, y, 0), ang=70)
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
def fai_grandi():
    if vuoi('orizzonte'): orizzonte(); ripresa('orizzonte', 6.4, 6.4, 300)
    if vuoi('modulo-0'): modulo(6.5, 6.); ripresa('modulo-0', 6.5, 6., 400)
    if vuoi('modulo-1'): modulo(13., 5.2); ripresa('modulo-1', 13., 5.2, 780)
    if vuoi('fondo'): parete(False); ripresa('fondo', 13., 28.14, 480)
    if vuoi('allarme'): parete(True); ripresa('allarme', 13., 28.14, 480)
    if vuoi('cloche'): cloche(); ripresa('cloche', 7.4, 5., 470)
    for i in (0, 1):
        if vuoi(f'lastra-{i}'): lastra(i); ripresa(f'lastra-{i}', 6.8, 5.2, 300)

# ---------- sugo ----------
def sugo(seme):
    """campo di altezza: macchia + schizzi + pezzetti di carne e pomodoro"""
    scena(); piano(); g = np.random.default_rng(seme * 7 + 3); N = 560; W, H = 8., 4.4
    X, Y = np.meshgrid(np.linspace(-W / 2, W / 2, N), np.linspace(-H / 2, H / 2, int(N * H / W)))
    def onde(freq, k=18):
        a = np.zeros_like(X)
        for _ in range(k):
            t = g.uniform(0, 2 * np.pi); f = freq * g.uniform(.6, 1.5); a += np.cos(X * f * np.cos(t) + Y * f * np.sin(t) + g.uniform(0, 6.28))
        return a / np.sqrt(k)
    xd, yd = X + .10 * onde(2.2) + .035 * onde(7), Y + .10 * onde(2.2) + .035 * onde(7)
    campo = np.zeros_like(X)
    def goccia(x, y, r, sx=1., sy=1.): 
        nonlocal campo; campo += np.exp(-(((xd - x) / (r * sx)) ** 2 + ((yd - y) / (r * sy)) ** 2) * 1.2)
    for x in np.linspace(-2.45, 2.45, 10): goccia(x + g.normal(0, .2), g.normal(0, .3) * (1.3 - abs(x) / 3), g.uniform(.6, .92), 1.25, .95)
    for _ in range(10):     # dita radiali
        t = g.uniform(0, 6.28); d = g.uniform(1., 1.45); rr = g.uniform(.13, .26)
        for q in np.linspace(.6, 1, 5): goccia(2.25 * d * np.cos(t) * q, 1.15 * d * np.sin(t) * q, rr * (1.25 - .5 * q))
    for _ in range(16): 
        t = g.uniform(0, 6.28); d = g.uniform(1.15, 1.6); goccia(2.3 * d * np.cos(t), 1.25 * d * np.sin(t), g.uniform(.05, .15))
    bordo = np.minimum(np.minimum(W / 2 - np.abs(X), H / 2 - np.abs(Y)) / .25, 1).clip(0); campo *= bordo
    f = campo - .42
    alt = np.where(f > 0, .17 * (1 - np.exp(-np.maximum(f, 0) * 5)) + .05 * np.tanh(np.maximum(f, 0)), 0)
    pezzi = np.zeros_like(X); mu = (f > .12) * 1.
    for _ in range(330):
        x, y, r = g.normal(0, 1.7), g.normal(0, .8), g.choice([.05, .07, .09, .13, .17], p=[.2, .3, .25, .17, .08]); e = g.uniform(.7, 1.4); t = g.uniform(0, 3.14)
        u, v = (xd - x) * np.cos(t) + (yd - y) * np.sin(t), -(xd - x) * np.sin(t) + (yd - y) * np.cos(t)
        pezzi = np.maximum(pezzi, r * .95 * np.sqrt(np.maximum(0, 1 - (u / (r * e)) ** 2 - (v / r) ** 2)))
    pezzi *= np.clip(f / .5, 0, 1)
    z = alt + np.maximum(0, pezzi) * 1. + (.012 * onde(16, 30) + .007 * onde(34, 30)) * np.clip(f / .25, 0, 1)
    ny, nx = X.shape; ok = f > 0
    v = np.stack([X, Y, np.maximum(z, 0) + .002], -1).reshape(-1, 3)
    id_ = np.arange(nx * ny).reshape(ny, nx)
    q = ok[:-1, :-1] & ok[1:, :-1] & ok[:-1, 1:] & ok[1:, 1:]
    fc = np.stack([id_[:-1, :-1][q], id_[:-1, 1:][q], id_[1:, 1:][q], id_[1:, :-1][q]], -1)
    me = bpy.data.meshes.new('sugo'); me.from_pydata(v.tolist(), [], fc.tolist()); me.shade_smooth()
    # colore per vertice: salsa rossa, carne bruna, bordo sottile aranciato d'olio
    a = me.color_attributes.new('c', 'FLOAT_COLOR', 'POINT')
    sal, car, oli = np.array([.29, .016, .005]), np.array([.15, .035, .014]), np.array([.62, .10, .008])
    k = np.clip(pezzi * 14, 0, 1)[..., None] * (.4 + .6 * (onde(3) > -.2))[..., None]; s = np.clip(1 - f / .22, 0, 1)[..., None]
    c = (sal * (1 + .25 * onde(5)[..., None])).clip(0) * (1 - k) + car * k; c = c * (1 - s * .75) + oli * s * .75
    a.data.foreach_set('color', np.concatenate([c, np.ones((*c.shape[:2], 1))], -1).astype(np.float32).ravel())
    m = mat('sugo', (1, 0, 0), 0, .2, .12, 26, sotto=.35, vernice=.5); n, l = m.node_tree.nodes, m.node_tree.links
    at = n.new('ShaderNodeVertexColor'); at.layer_name = 'c'; l.new(at.outputs[0], n['Principled BSDF'].inputs['Base Color'])
    me.materials.append(m); o = bpy.data.objects.new('sugo', me); bpy.context.collection.objects.link(o)
def fai_sugo():
    for i in range(4):
        if vuoi(f'sugo-{i}'): sugo(i); ripresa(f'sugo-{i}', 8., 4.4, 480)

def vuoi(n): return (not SOLO or any(n.startswith(s) for s in SOLO)) and not (SALTA and os.path.exists(f'{OUT}/{n}.png'))
for f in (fai_bottoni, fai_levette, fai_manopole, fai_cursori, fai_funghi, fai_resto, fai_grandi, fai_sugo): f()
