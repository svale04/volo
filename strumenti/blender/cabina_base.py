"""Base comune dei render di cabina: scena, luce, materiali, forme. La usano cabina.py (telefono) e cabina_tv.py (TV).
Argomenti: CARTELLA_USCITA [nome nome ...] [--campioni N] [--scala 1.0] [--salta]
Luce unica: softbox in alto a sinistra. Camera ortografica a picco. Unità: circa 1 cm."""
import bpy, sys, math, os, random
import numpy as np
from mathutils import Vector

arg = sys.argv[1:]
def opz(n, d):
    if n in arg:
        i = arg.index(n); v = arg[i + 1]; del arg[i:i + 2]; return type(d)(v)
    return d
CAMP, SCALA = opz('--campioni', 48), opz('--scala', 1.0)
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
    s.cycles.use_adaptive_sampling = True; s.cycles.adaptive_threshold = 0.025
    s.cycles.use_denoising = True; s.cycles.denoiser = 'OPENIMAGEDENOISE'
    s.cycles.max_bounces = 6; s.cycles.sample_clamp_indirect = 4
    s.cycles.filter_width = 1.1
    s.render.film_transparent = True
    s.render.image_settings.file_format = 'PNG'; s.render.image_settings.color_mode = 'RGBA'
    s.view_settings.view_transform = 'AgX'; s.view_settings.look = 'AgX - Punchy'
    s.view_settings.exposure = 0.3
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
    # i due parabrezza davanti al pilota: si vedono solo nei riflessi, freddi e netti
    for x in (-3.4, 3.1):
        d = bpy.data.lights.new('vetro', 'AREA'); d.shape = 'RECTANGLE'; d.size = 4.6; d.size_y = 2.2; d.energy = 150; d.color = (.72, .86, 1)
        o = bpy.data.objects.new('vetro', d); o.location = (x, 9.5, 8.5); o.rotation_euler = (-Vector(o.location)).to_track_quat('-Z', 'Y').to_euler(); bpy.context.collection.objects.link(o)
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

def piano(w=0, h=0, r=.1):
    if w:      # lamiera con l'apertura per il corpo del comando
        o = loft('piano', lambda d: tondo(w, h, r, d), [(-25, 0), (0, 0)], mat('piano', (.16, .2, .24), 0, .6), chiudi=False); o.is_shadow_catcher = True; return o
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
    # mappa di rugosità: aloni di dita, grana fine e micrograffi in due direzioni
    dita = mate('MULTIPLY', mate('SUBTRACT', rum(1.9, 7), .5), .34)
    gr1, gr2 = rum(5, 2, (1, 46, 1)), rum(5, 2, (38, 1.6, 1))
    graf = mate('MULTIPLY', mate('ADD', mate('SUBTRACT', gr1, .66, True), mate('SUBTRACT', gr2, .68, True)), 1.3)
    l.new(mate('MAXIMUM', mate('ADD', mate('ADD', ruv, mate('MULTIPLY', dita, min(1, ruv * 2.2))), graf), .03), b.inputs['Roughness'])
    norm = None
    if grana or spazz:
        bu = n.new('ShaderNodeBump'); bu.inputs['Strength'].default_value = grana or .15; bu.inputs['Distance'].default_value = .02
        l.new(rum(scala, 3, spazz), bu.inputs['Height']); norm = bu.outputs[0]; l.new(norm, b.inputs['Normal'])
    colore = None
    if sporco:
        # lo sporco sta solo dove si accumula davvero: angoli e fughe
        ao = n.new('ShaderNodeAmbientOcclusion'); ao.samples = 5; ao.inputs['Distance'].default_value = .32
        chiuso = mate('SUBTRACT', 1., ao.outputs['AO'])
        k = mate('MULTIPLY', mate('MULTIPLY', chiuso, mate('ADD', .5, rum(7, 6))), sporco * 1.6, True)
        k = mate('ADD', k, mate('MULTIPLY', mate('SUBTRACT', rum(.9, 2), .4), sporco * .12), True)
        mx = n.new('ShaderNodeMix'); mx.data_type = 'RGBA'
        mx.inputs[6].default_value = (*col, 1); mx.inputs[7].default_value = (col[0] * .22 + .004, col[1] * .2 + .0035, col[2] * .17 + .003, 1)
        l.new(k, mx.inputs[0]); colore = mx.outputs[2]
    if usura:
        # bordi consumati: dove la normale smussata si scosta da quella vera, e il rumore lo permette
        bv = n.new('ShaderNodeBevel'); bv.samples = 6; bv.inputs['Radius'].default_value = .05
        ge = n.new('ShaderNodeNewGeometry'); dp = n.new('ShaderNodeVectorMath'); dp.operation = 'DOT_PRODUCT'
        l.new(bv.outputs[0], dp.inputs[0]); l.new(ge.outputs['Normal'], dp.inputs[1])
        bordo = mate('MULTIPLY', mate('SUBTRACT', 1., dp.outputs['Value']), 9.)
        k = mate('MULTIPLY', mate('SUBTRACT', mate('ADD', bordo, mate('ADD', mate('MULTIPLY', rum(22, 10), 1.1), mate('MULTIPLY', rum(1.6, 2), .9))), 2.0 - usura * .6), 9., True)
        mx = n.new('ShaderNodeMix'); mx.data_type = 'RGBA'; mx.inputs[6].default_value = (*col, 1); mx.inputs[7].default_value = (*col2, 1)
        if colore: l.new(colore, mx.inputs[6])
        l.new(k, mx.inputs[0]); colore = mx.outputs[2]
        if metallo < .5: l.new(k, b.inputs['Metallic'])
    if colore: l.new(colore, b.inputs['Base Color'])
    return m

nero = lambda: mat('nero', (.014, .0145, .016), .0, .36, .12, 110, usura=.5, col2=(.5, .5, .49), sporco=.4)      # alluminio anodizzato nero
neroplast = lambda: mat('neroplast', (.013, .0135, .015), 0, .46, .22, 130, sporco=.35)                          # plastica morbida
buio = lambda: mat('buio', (.002, .002, .0025), 0, .8, lucido=.1)
cromo = lambda: mat('cromo', (.74, .74, .73), 1, .16, .03, 60, sporco=.3)
satin = lambda: mat('satin', (.50, .505, .51), 1, .33, .07, 60, sporco=.35)
bianco = lambda: mat('bianco', (.80, .79, .73), 0, .5)

def nodi(m):
    # piccola algebra per scrivere gli shader come formule
    n, l = m.node_tree.nodes, m.node_tree.links
    def q(op, a, c=0., d=0., clamp=False):
        k = n.new('ShaderNodeMath'); k.operation = op; k.use_clamp = clamp
        for i, v in enumerate((a, c, d)):
            if isinstance(v, (int, float)): k.inputs[i].default_value = v
            else: l.new(v, k.inputs[i])
        return k.outputs[0]
    sx = n.new('ShaderNodeSeparateXYZ'); tc = n.new('ShaderNodeTexCoord'); l.new(tc.outputs['Object'], sx.inputs[0])
    return n, l, q, sx.outputs[0], sx.outputs[1]

def luminoso(nome, em, caldo, liv, ax, ay, cx=0., cy=0., fondo=(.010, .010, .011), morb=.05, alone=.12, largo=.28, ruv=.16, riposo=.0, grana=.03):
    '''Vetro fumé con una luce dietro: cuore caldo, caduta verso i bordi, alone che filtra nel vetro attorno.'''
    m = mat(nome, fondo, 0, ruv, grana, 90, vernice=.35, sotto=.3 if liv > .5 else 0); n, l, q, x, y = nodi(m); b = n['Principled BSDF']
    u = q('ABSOLUTE', q('SUBTRACT', x, cx)); v = q('ABSOLUTE', q('SUBTRACT', y, cy))
    e = q('MAXIMUM', q('SUBTRACT', u, ax), q('SUBTRACT', v, ay))
    cuore = q('SUBTRACT', .5, q('DIVIDE', e, morb), clamp=True)
    r2 = q('ADD', q('POWER', q('DIVIDE', u, ax), 2.), q('MULTIPLY', q('POWER', q('DIVIDE', v, ay), 2.), .8))
    gola = q('DIVIDE', 1., q('ADD', 1., q('MULTIPLY', r2, 1.15)))
    al = q('MULTIPLY', q('EXPONENT', q('DIVIDE', q('MULTIPLY', q('MAXIMUM', e, 0.), -1.), largo)), alone)
    tot = q('MULTIPLY', q('ADD', q('MULTIPLY', cuore, gola), al), liv + riposo)
    mx = n.new('ShaderNodeMix'); mx.data_type = 'RGBA'; mx.inputs[6].default_value = (*em, 1); mx.inputs[7].default_value = (*caldo, 1)
    l.new(q('MULTIPLY', cuore, q('POWER', gola, 2.6)), mx.inputs[0])
    l.new(mx.outputs[2], b.inputs['Emission Color']); l.new(tot, b.inputs['Emission Strength'])
    return m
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

def loft(nome, anello, profilo, m, pos=(0, 0, 0), rot=(0, 0, 0), chiudi=True, ang=38, liscio=True):
    """anello(rientro) -> punti; profilo = [(rientro, z)...] dal basso in su"""
    v, f = [], []
    for d, z in profilo: v += [(x, y, z) for x, y in anello(d)]
    n = len(v) // len(profilo)
    for k in range(len(profilo) - 1):
        for i in range(n):
            j = (i + 1) % n; a = k * n; f.append((a + i, a + j, a + n + j, a + n + i))
    if chiudi: f.append(tuple(range(len(v) - n, len(v))))
    me = bpy.data.meshes.new(nome); me.from_pydata(v, [], f); me.materials.append(m)
    if liscio: me.shade_smooth(); me.set_sharp_from_angle(angle=math.radians(ang))
    o = bpy.data.objects.new(nome, me); o.location = pos; o.rotation_euler = rot; bpy.context.collection.objects.link(o)
    return o
def smusso(h, r, passi=6, base=0, fuori=0):
    """profilo di un pezzo con bordo arrotondato"""
    return [(fuori, base)] + [(fuori + r * (1 - math.cos(math.pi / 2 * i / passi)), h - r + r * math.sin(math.pi / 2 * i / passi)) for i in range(passi + 1)]
def cerchio(r, seg=24): return lambda d: [(max(r - d, .004) * math.cos(t), max(r - d, .004) * math.sin(t)) for t in (math.pi * i / (2 * seg) for i in range(4 * seg))]
def rett(w, h, r, seg=14): return lambda d: tondo(w, h, r, d, seg)

def dzus(x, y, r=.2, ang=0., z=0.):
    # fissaggio a quarto di giro: sede svasata, testa piatta, un solo taglio largo
    loft('sede', cerchio(r * 1.42, 16), [(0, z + .002), (0, z + .012), (r * .10, z + .02), (r * .34, z - .03), (r * .40, z - .06)], satin(), (x, y, 0), chiudi=False)
    loft('ombra', cerchio(r * 1.1, 16), [(0, z - .05), (0, z - .045)], buio(), (x, y, 0))
    loft('testa', cerchio(r, 16), [(0, z - .05), (0, z + .02), (r * .07, z + .035), (r * .22, z + .04)], cromo(), (x, y, 0))
    a = math.radians(ang); loft('taglio', rett(r * 1.66, r * .30, r * .10), [(0, z + .035), (0, z + .0425)], buio(), (x, y, 0), (0, 0, a))

def testo(t, x, y, z, alto, m, carattere='b612-700', ang=0.):
    cu = bpy.data.curves.new('x', 'FONT'); cu.body = t; cu.size = alto; cu.align_x = 'CENTER'; cu.align_y = 'CENTER'; cu.materials.append(m)
    cu.font = bpy.data.fonts.load(font(carattere), check_existing=True)
    o = bpy.data.objects.new('x', cu); o.location = (x, y, z); o.rotation_euler[2] = ang; bpy.context.collection.objects.link(o); return o
def font(nome):
    # B612 (OFL) da node_modules, riscritto in TTF per Blender e Pillow
    p = os.path.join(OUT, nome + '.ttf')
    if not os.path.exists(p):
        from fontTools.ttLib import TTFont
        fam, peso = nome.rsplit('-', 1); f = TTFont(os.path.join(os.path.dirname(os.path.abspath(__file__)), f'../../node_modules/@fontsource/{fam}/files/{fam}-latin-{peso}-normal.woff2')); f.flavor = None; f.save(p)
    return p
def vuoi(n): return (not SOLO or any(n.startswith(s) for s in SOLO)) and not (SALTA and os.path.exists(f'{OUT}/{n}.png'))

def vite(x, y, r=.2, ang=0., z=0.):
    loft('rondella', cerchio(r * 1.25), [(0, z), (0, z + .02), (.02, z + .035)], satin(), (x, y, 0))
    p = [(0, z + .03), (0, z + .07), (r * .12, z + .1), (r * .4, z + .125), (r * .8, z + .135)]
    loft('vite', cerchio(r), p, cromo(), (x, y, 0))
    for a in (ang, ang + 90):
        loft('taglio', rett(r * 1.3, r * .24, r * .05), [(0, z + .128), (0, z + .139)], buio(), (x, y, 0), (0, 0, math.radians(a)))

