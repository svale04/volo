"""Aereo di linea "Svale Air": geometria parametrica, pezzi staccabili, occlusione ambientale, GLB compresso.
Uso: python aereo_modello.py            (serve bpy; prima lanciare aereo_texture.py, che dipinge le immagini)
Assi: x destra, y su, z indietro (muso a -z), metri. s = distanza dalla punta del muso; z = s - 17.
"""
import bpy, json, struct, math, os, sys
import numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree
from mathutils.geometry import delaunay_2d_cdt
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from aereo_misure import *

parti = []
rad = np.radians


def parte(nome, mat, P, N, UV, F, **extra):
    P, N, UV, F = (np.asarray(P, float), np.asarray(N, float), np.asarray(UV, float), np.asarray(F, int).reshape(-1, 3))
    N = N / np.maximum(np.linalg.norm(N, axis=1, keepdims=True), 1e-9)
    # il verso delle facce segue le normali
    fn = np.cross(P[F[:, 1]] - P[F[:, 0]], P[F[:, 2]] - P[F[:, 0]]); ar = np.linalg.norm(fn, axis=1)
    gira = (fn * (N[F[:, 0]] + N[F[:, 1]] + N[F[:, 2]])).sum(1) < 0; F = F.copy(); F[gira] = F[gira][:, ::-1]; F = F[ar > 1e-9]
    us = np.unique(F); mp = np.zeros(len(P), int); mp[us] = np.arange(len(us))
    parti.append(dict(nome=nome, mat=mat, P=P[us], N=N[us], UV=UV[us], F=mp[F], extra=extra))


def unisci(nome, mat, L, **extra):
    """Più superfici in un nodo solo. L = lista di (P, N, UV, F)."""
    o = 0; A = [[], [], [], []]
    for P, N, UV, F in L:
        A[0].append(P); A[1].append(N); A[2].append(UV); A[3].append(np.asarray(F).reshape(-1, 3) + o); o += len(P)
    parte(nome, mat, *[np.concatenate(a) for a in A], **extra)


def griglia(fun, us, vs, uv, salta=None, giu=False):
    """Superficie da fun(u, v) -> punti; normali per differenze finite (quindi lisce)."""
    U, V = np.meshgrid(us, vs, indexing='ij'); e = 1e-4
    P = fun(U, V); du = fun(U + e, V) - fun(U - e, V); dv = fun(U, V + e) - fun(U, V - e); N = np.cross(du, dv)
    if giu: N = -N
    n, m = len(us), len(vs); F = []
    for i in range(n - 1):
        for j in range(m - 1):
            if salta is not None and salta((us[i] + us[i + 1]) / 2, (vs[j] + vs[j + 1]) / 2): continue
            a = i * m + j; F += [(a, a + 1, a + m), (a + 1, a + m + 1, a + m)]
    return P.reshape(-1, 3), N.reshape(-1, 3), uv(U, V).reshape(-1, 2), np.array(F).reshape(-1, 3)


def verso(S, centro):
    """Normali verso l'esterno rispetto a un centro (per pezzi convessi)."""
    P, N, UV, F = S; s = np.sign((N * (P - np.asarray(centro))).sum(1)); s[s == 0] = 1; return P, N * s[:, None], UV, F


def orienta(S, d):
    """Gira tutte le normali insieme, in modo che in media guardino verso d."""
    P, N, UV, F = S; return P, N * (1 if (N @ np.asarray(d, float)).sum() > 0 else -1), UV, F


def rivoltata(S, dentro=.03):
    P, N, UV, F = S; n = N / np.maximum(np.linalg.norm(N, axis=1, keepdims=True), 1e-9); return P - n * dentro, -n, UV, F[:, ::-1]


def muro(A, B, uv, fuori):
    """Striscia tra due contorni aperti/chiusi; 'fuori' = direzione delle normali per punto."""
    n = len(A); P = np.concatenate([A, B]); F = []
    for i in range(n - 1): F += [(i, i + 1, n + i), (i + 1, n + i + 1, n + i)]
    return P, np.concatenate([fuori, fuori]), np.tile(np.asarray(uv, float), (2 * n, 1)) if np.ndim(uv) == 1 else np.concatenate([uv, uv]), np.array(F)


def tornio(prof, n, asse, uv, a0=0, a1=2 * math.pi, chiudi=False, salta=None):
    """Solido di rotazione attorno a z: prof = [(z, r)]."""
    prof = np.array(prof, float); t = np.r_[0, np.cumsum(np.hypot(*np.diff(prof, axis=0).T))]; an = np.linspace(a0, a1, n + 1)
    tz = np.gradient(prof[:, 0], t); tr = np.gradient(prof[:, 1], t)
    A, K = np.meshgrid(an, np.arange(len(prof))); z, r = prof[K, 0], prof[K, 1]
    P = np.stack([asse[0] + np.sin(A) * r, asse[1] + np.cos(A) * r, asse[2] + z], -1); nr, nz = tz[K], -tr[K]
    N = np.stack([np.sin(A) * nr, np.cos(A) * nr, nz], -1); m = n + 1; F = []
    for i in range(len(prof) - 1):
        for j in range(n):
            if salta is not None and salta((prof[i, 0] + prof[i + 1, 0]) / 2, (an[j] + an[j + 1]) / 2): continue
            a = i * m + j; F += [(a, a + 1, a + m), (a + 1, a + m + 1, a + m)]
    return P.reshape(-1, 3), N.reshape(-1, 3), uv(A, t[K] / t[-1], z).reshape(-1, 2), np.array(F).reshape(-1, 3)


def campione(nome):
    """Coordinate dentro un riquadro di materiale dell'atlante."""
    i = CAMPIONI.index(nome); x0, y0, l = cella(i)
    def f(a, b): a, b = np.broadcast_arrays(np.asarray(a, float), np.asarray(b, float)); return np.stack([(x0 + 8 + a * (l - 16)) / AL, (y0 + 8 + b * (l - 16)) / AL], -1)
    return f


def tubo(pts, r, mat, lati=8, cappi=False):
    pts = np.array(pts, float); T = np.gradient(pts, axis=0); T /= np.linalg.norm(T, axis=1, keepdims=True); P, N, UV = [], [], []; c = campione(mat)
    for i, (p, t) in enumerate(zip(pts, T)):
        a = np.cross(t, [0, 0, 1] if abs(t[2]) < .9 else [1, 0, 0]); a /= np.linalg.norm(a); b = np.cross(t, a); rr = r[i] if np.ndim(r) else r
        for k in range(lati + 1):
            w = 2 * math.pi * k / lati; d = a * math.cos(w) + b * math.sin(w); P.append(p + d * rr); N.append(d); UV.append(c(k / lati, i / max(1, len(pts) - 1)))
    m = lati + 1; F = []
    for i in range(len(pts) - 1):
        for k in range(lati): a = i * m + k; F += [(a, a + 1, a + m), (a + 1, a + m + 1, a + m)]
    return np.array(P), np.array(N), np.array(UV), np.array(F)


def scatola(c, d, mat, smusso=.03, rot=0):
    """Parallelepipedo con spigoli morbidi fatto con bmesh."""
    import bmesh
    from mathutils import Matrix
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1)
    bmesh.ops.scale(bm, vec=d, verts=bm.verts)
    if smusso: bmesh.ops.bevel(bm, geom=bm.edges[:], offset=smusso, segments=2, affect='EDGES', profile=.5)
    bm.transform(Matrix.Translation(c) @ Matrix.Rotation(rot, 4, 'X')); bmesh.ops.triangulate(bm, faces=bm.faces[:]); bm.normal_update(); bm.verts.index_update()
    f = campione(mat); P, N, UV, F = [], [], [], []
    for fa in bm.faces:
        k = len(P); n = fa.normal; ax = max(range(3), key=lambda i: abs(n[i])); q = [i for i in range(3) if i != ax]
        for v in fa.verts: P.append(v.co[:]); N.append((v.normal * .5 + n * .5)[:]); UV.append(f(((v.co[q[0]] - c[q[0]]) / d[q[0]] + .5) % 1.0001, ((v.co[q[1]] - c[q[1]]) / d[q[1]] + .5) % 1.0001))
        F.append((k, k + 1, k + 2))
    bm.free(); return np.array(P), np.array(N), np.array(UV), np.array(F)


# ---------------------------------------------------------------- fusoliera
def arrotonda(Q, r, n=5):
    Q = [np.array(q, float) for q in Q]; o = []
    for i, b in enumerate(Q):
        a, c = Q[i - 1], Q[(i + 1) % len(Q)]; u, v = (a - b), (c - b); lu, lv = np.linalg.norm(u), np.linalg.norm(v); k = min(r, lu * .45, lv * .45); p, q = b + u / lu * k, b + v / lv * k
        for t in np.linspace(0, 1, n): o.append((1 - t) ** 2 * p + 2 * t * (1 - t) * b + t * t * q)
    return np.array(o)


def dentro(poli, X, Y):
    r = np.zeros(X.shape, bool); n = len(poli); j = n - 1
    for i in range(n):
        xi, yi = poli[i]; xj, yj = poli[j]; c = ((yi > Y) != (yj > Y)) & (X < (xj - xi) * (Y - yi) / (yj - yi + 1e-12) + xi); r ^= c; j = i
    return r


def fusoliera():
    regioni = []                                                     # (nome, poligono in (s, teta*2.0))
    K = 2.0
    for lato in (1, -1):
        for i, (s, y) in enumerate(finestrini()):
            a = np.linspace(0, 2 * np.pi, 16, endpoint=False); e = .62
            ss = s + FIN_L / 2 * np.sign(np.cos(a)) * np.abs(np.cos(a)) ** e; yy = y + FIN_H / 2 * np.sign(np.sin(a)) * np.abs(np.sin(a)) ** e
            regioni.append((f'f{lato}_{i}', np.stack([ss, lato * teta(ss, yy) * K], 1)))
        for k, q in enumerate(cabina()):
            regioni.append((f'c{lato}_{k}', arrotonda([(s, lato * t * K) for s, t in q], .07)))
        for nome, s0, s1, y0, y1 in PORTE:
            pass
    q = [(PORTA[0], PORTA[2]), (PORTA[1], PORTA[2]), (PORTA[1], PORTA[3]), (PORTA[0], PORTA[3])]
    L = []
    for i in range(4):                                               # lati della porta suddivisi: seguono la curva
        a, b = q[i], q[(i + 1) % 4]
        for t in np.linspace(0, 1, 7)[:-1]: s, y = a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t; L.append((s, float(teta(s, y)) * K))
    regioni.append(('pz_porta', np.array(L)))
    for nome, s0, s1, a0, a1, o in PANNELLI:
        R = [(s0, rad(a0) * K), (s1, rad(a0) * K), (s1, rad(a1) * K), (s0, rad(a1) * K)]; L = []
        for i in range(4):
            a, b = np.array(R[i]), np.array(R[(i + 1) % 4]); L += [a + (b - a) * t for t in np.linspace(0, 1, 6)[:-1]]
        regioni.append((nome, np.array(L)))
    ss = np.r_[.012, .035, .08, .15, .25, .38, .55, .75, 1., 1.25, 1.5, 1.75, 2., 2.25, 2.5, 2.75, 3., 3.3, 3.6, 4., 4.5, 5., 5.8, np.arange(6.6, 24.5, 1.1), np.arange(24.6, 37.4, .62), 37.57]
    tt = np.linspace(-math.pi, math.pi, 73)
    V = [(s, t * K) for s in ss for t in tt]; n = len(tt); E = [(i * n + j, i * n + j + 1) for i in (0, len(ss) - 1) for j in range(n - 1)] + [(i * n + j, (i + 1) * n + j) for i in range(len(ss) - 1) for j in (0, n - 1)]
    for _, q in regioni:
        b = len(V); V += [tuple(p) for p in q]; E += [(b + i, b + (i + 1) % len(q)) for i in range(len(q))]
    v, _, f, *_ = delaunay_2d_cdt([Vector(p) for p in V], E, [], 0, 1e-5)
    D = np.array([p[:] for p in v]); F = np.array([x[:] for x in f if len(x) == 3]); S, T = D[:, 0], D[:, 1] / K
    c = D[F].mean(1); reg = np.full(len(F), -1)
    for i, (_, q) in enumerate(regioni): reg[dentro(q, c[:, 0], c[:, 1])] = i
    P, N = pelle(S, T), pelle_n(S, T); UV = np.stack([S / LUNG, T / (2 * math.pi) + .5], 1)
    i0 = [i for i in np.where(S < .0125)[0]]; i0 = sorted(i0, key=lambda i: T[i]); k = len(P); pu = pelle(np.array(0.), np.array(0.))
    F0 = [(i0[j], i0[j + 1], k) for j in range(len(i0) - 1)]; parte('fusoliera', 'fus', np.vstack([P, pu - [0, 0, .004]]), np.vstack([N, [0, 0, -1.]]), np.vstack([UV, [.004, .5]]), np.vstack([F[reg < 0], F0]))
    # interno della cabina di pilotaggio, visto dai vetri
    m = (reg < 0) & (c[:, 0] > .75) & (c[:, 0] < 4.5); g = campione('grigio'); interno = [(P - N * .05, -N, g((S * .7) % 1, (T * .6) % 1), F[m])]
    vetri, finst, telai = [], [], []; primer = campione('primer')
    for i, (nome, q) in enumerate(regioni):
        f = F[reg == i]; s, t = q[:, 0], q[:, 1] / K; pc, nc = pelle(s, t), pelle_n(s, t); uq = np.stack([s / LUNG, t / (2 * math.pi) + .5], 1)
        ch = lambda a: np.concatenate([a, a[:1]]); cen = pc.mean(0); tg = cen - pc; tg -= nc * (tg * nc).sum(1, keepdims=True)
        if nome[0] in 'fc' and '_' in nome[:5]:
            inc = .022 if nome[0] == 'f' else .035
            telai.append(muro(ch(pc), ch(pc - nc * inc), ch(uq), ch(tg)))
            if nome[0] == 'f':
                k = int(nome.split('_')[1]); lato = 1 if nome[1] != '-' else -1; s0, y0 = finestrini()[k]
                uu = (S - s0) / FIN_L + .5; uu = uu if lato > 0 else 1 - uu; yy = P[:, 1]; finst.append((P - N * inc, N, np.stack([k + np.clip(uu, .002, .998), .5 - (yy - y0) / FIN_H], 1), f))
            else: vetri.append((P - N * inc, N, np.stack([S * .2, T], 1), f))
        else:
            ordine = {'pz_porta': 7}.get(nome) or [p[5] for p in PANNELLI if p[0] == nome][0]; fuori = (P, N, UV, f); per = pelle(s.mean(), t.mean())
            unisci(nome, 'fus', [fuori, rivoltata(fuori, .03), muro(ch(pc), ch(pc - nc * .03), ch(uq), ch(-tg))], perno=[float(x) for x in per], ordine=ordine)
            dn = .09 if nome != 'pz_porta' else .22
            L = (T - t.min()) / (t.max() - t.min()), (S - s.min()) / (s.max() - s.min())
            col = primer if nome != 'pz_porta' else campione('grigio')
            unisci('sotto_' + nome[3:], 'ali', [(P - N * dn, N, col(L[1], L[0]), f), muro(ch(pc), ch(pc - nc * dn), campione('scuro')(.5, .5), ch(tg))])
    unisci('telai', 'fus', telai); unisci('finestrini', 'finestrini', finst); unisci('vetri', 'vetri', vetri)
    return interno


# ---------------------------------------------------------------- ali e impennaggi
def profilo(c, sp, su, curva=.018):
    """Semispessore e linea media di un profilo alare (c = 0..1)."""
    c = np.clip(c, 0, 1); t = 5 * sp * (.2969 * np.sqrt(c) - .1260 * c - .3516 * c ** 2 + .2843 * c ** 3 - .1030 * c ** 4); m = curva * 4 * c * (1 - c) + .010 * np.sin(np.clip((c - .6) / .4, 0, 1) * math.pi)
    return m + su * t


CC = np.unique(np.r_[0, .004, .014, .032, .06, .10, .16, .23, .30, .39, .48, .58, .66, .74, .745, .80, .87, .94, 1.])


def ala(lato):
    def f(su):
        def g(x, c):
            ch = corda(x); tw = rad(3.2 - 5.0 * (x - 1.9) / 14.5); q = profilo(c, .145 - .04 * np.clip((x - 1.9) / 6, 0, 1), su) * ch; dz = c * ch
            return np.stack([lato * x, quota_ala(x) + q - (dz - .3 * ch) * np.sin(tw), bordo(x) + dz], -1)
        return g
    def uv(reg):
        def g(x, c): return atl(reg, (x - 1.3) / 15.2, np.clip(c, 0, 1) * corda(x) / 6.75)
        return g
    xs = np.unique(np.r_[1.3, 1.95, FLAP1, FLAP2, ALE, PANN_A[0][:2], PANN_A[1][:2], np.linspace(2.6, 16.4, 20)])
    mob = [(FLAP1, 'flap1'), (FLAP2, 'flap2'), (ALE, 'ale')]
    via_m = lambda x, c: c > .74 and any(a[0] < x < a[1] for a, _ in mob); S = 'sx' if lato < 0 else 'dx'
    pan = [p for p in PANN_A if p[5] == S]
    via_p = lambda x, c: any(p[0] < x < p[1] and p[2] < c < p[3] for p in pan)
    cs = np.unique(np.r_[CC, [c for p in PANN_A for c in p[2:4]]])
    su, gi = f(1), f(-1); fis = [griglia(su, xs, cs, uv('ala_su'), lambda x, c: via_m(x, c) or via_p(x, c)), griglia(gi, xs, cs, uv('ala_giu'), via_m)]; fis = [orienta(fis[0], (0, 1, 0)), orienta(fis[1], (0, -1, 0))]
    scuro = campione('scuro')
    for a, _ in mob:                                                  # longherone scuro dietro le superfici mobili
        x = np.linspace(a[0], a[1], 8); A, B = su(x, np.full(8, .742)), gi(x, np.full(8, .742)); fis.append(muro(A, B, scuro(.4, .4), np.tile([0, 0, 1.], (8, 1))))
        for xx, d in ((a[0], 1), (a[1], -1)):
            c = np.linspace(.742, 1, 7); xv = np.full(7, xx); fis.append(muro(su(xv, c), gi(xv, c), scuro(.4, .4), np.tile([d * lato, 0, 0.], (7, 1))))
    c = cs; xv = np.full(len(c), 16.4); fis.append(muro(su(xv, c), gi(xv, c), campione('primer')(.3, .5), np.tile([lato, 0, 0.], (len(c), 1))))
    for p in pan:                                                     # pannelli dorsali staccabili con centine sotto
        x = xs[(xs >= p[0] - 1e-6) & (xs <= p[1] + 1e-6)]; cc = cs[(cs >= p[2] - 1e-6) & (cs <= p[3] + 1e-6)]
        sopra = orienta(griglia(su, x, cc, uv('ala_su')), (0, 1, 0)); pr = campione('primer')
        sotto = orienta(griglia(lambda X, C: su(X, C) - np.array([0, .09, 0]), x, cc, lambda X, C: pr((X - p[0]) / (p[1] - p[0]), (C - p[2]) / (p[3] - p[2]))), (0, 1, 0)); fis.append(sotto)
        bordoP = [su(x, np.full(len(x), cc[0])), su(np.full(len(cc), x[-1]), cc), su(x[::-1], np.full(len(x), cc[-1])), su(np.full(len(cc), x[0]), cc[::-1])]
        for b, d in zip(bordoP, ([0, 0, 1], [-lato, 0, 0], [0, 0, -1], [lato, 0, 0])): fis.append(muro(b, b - np.array([0, .09, 0]), scuro(.5, .5), np.tile(np.array(d, float), (len(b), 1))))
        unisci(f'pz_{p[4]}', 'ali', [sopra, rivoltata(sopra, .035)], perno=su(np.array((p[0] + p[1]) / 2), np.array((p[2] + p[3]) / 2)).tolist(), ordine=p[6])
    unisci('ala_' + S, 'ali', fis)
    for a, nome in mob:
        x = np.unique(np.r_[a[0] + .02, a[1] - .02, np.linspace(a[0] + .02, a[1] - .02, 7)]); cc = np.r_[.748, .76, .79, .84, .90, .96, 1.]
        k = lambda g, s: (lambda X, C: g(X, C) - np.array([0, 1, 0]) * s * (.02 * corda(X) * np.clip(1 - (C - .748) / .03, 0, 1) ** 2)[..., None])
        L = [orienta(griglia(k(su, 1), x, cc, uv('ala_su')), (0, 1, 0)), orienta(griglia(k(gi, -1), x, cc, uv('ala_giu')), (0, -1, 0))]
        A, B = k(su, 1)(x, np.full(len(x), .748)), k(gi, -1)(x, np.full(len(x), .748)); L.append(muro(A, B, scuro(.2, .2), np.tile([0, 0, -1.], (len(x), 1))))
        for xx, d in ((x[0], -1), (x[-1], 1)): L.append(muro(k(su, 1)(np.full(7, xx), cc), k(gi, -1)(np.full(7, xx), cc), campione('scuro')(.6, .6), np.tile([d * lato, 0, 0.], (7, 1))))
        cer = [((A[0] + B[0]) / 2).tolist(), ((A[-1] + B[-1]) / 2).tolist()]; stacca = {('ale', 'sx'): 6, ('flap2', 'dx'): 10, ('flap1', 'sx'): 13}.get((nome, S))
        ex = dict(cerniera=cer) if nome != 'ale' else {}
        if stacca: unisci(f'pz_{nome}_{S}', 'ali', L, perno=((A.mean(0) + B.mean(0)) / 2).tolist(), ordine=stacca, **ex)
        else: unisci(f'{nome}_{S}', 'ali', L, **ex)
    # carenature dei binari dei flap
    for xx, l in ((3.9, 3.3), (7.9, 2.9), (11.0, 2.4)):
        ch = float(corda(np.array(xx))); z0 = float(bordo(np.array(xx))) + ch * .58; y0 = float(gi(np.array(xx), np.array(.66))[1]) + .04
        def cf(t, a, xx=xx, l=l, z0=z0, y0=y0): w = np.sqrt(np.clip(np.sin(np.clip(t, 1e-4, 1 - 1e-4) ** .8 * math.pi), 0, 1)); return np.stack([lato * xx + np.sin(a) * .17 * w, y0 - .05 - t * .10 - np.cos(a) * .27 * w, z0 + t * l], -1)
        unisci(f'binario_{S}_{int(xx)}', 'ali', [verso(griglia(cf, np.linspace(.001, .999, 11), np.linspace(-math.pi, math.pi, 11), lambda t, a: atl('ala_giu', .30 + .10 * t, .30 + a * .02)), (lato * xx, y0 - .12, z0 + l / 2))])
    # aletta d'estremità raccordata
    def wl(s, c, su):
        R = .95; a0 = rad(6); a1 = rad(76); La = R * (a1 - a0); a = a0 + np.clip(s, 0, La) / R; ex = np.clip(s - La, 0, None)
        x = 16.4 + R * (np.sin(a) - math.sin(a0)) + ex * math.cos(a1); y = quota_ala(np.array(16.4)) + R * (math.cos(a0) - np.cos(a)) + ex * math.sin(a1); q = s / WL; ch = 1.55 * (1 - q) ** 1 + .58 * q; ch = ch * np.where(s > WL - .16, np.sqrt(np.clip(1 - ((s - WL + .16) / .16) ** 2 * .75, .1, 1)), 1)
        t = profilo(c, .100 - .02 * q, su, .012) * ch; z = bordo(np.array(16.4)) + s * .42 + np.clip(s - .5, 0, None) * .30 + c * ch; tw = rad(-1.8) * (1 - q)
        return np.stack([lato * (x - np.sin(a) * t), y + np.cos(a) * t - (c * ch - .3 * ch) * np.sin(tw), z], -1)
    ws = np.r_[np.linspace(0, 1.2, 8), np.linspace(1.5, WL - .16, 5), WL - .09, WL - .03, WL]; wc = CC[[0, 1, 2, 3, 4, 6, 8, 10, 12, 15, 17, 18]]
    L = [orienta(griglia(lambda s, c, q=q: wl(s, c, q), ws, wc, lambda s, c: atl('winglet', s / WL, c)), (-q * lato, .3 * q, 0)) for q in (1, -1)]
    A, B = wl(np.full(len(wc), WL), wc, 1), wl(np.full(len(wc), WL), wc, -1); L.append(muro(A, B, atl('winglet', np.array(.97), np.array(.5)), np.tile([0, 1., 0], (len(wc), 1))))
    unisci(f'pz_winglet_{S}', 'ali', L, perno=[lato * 17, 1.2, float(bordo(np.array(16.4))) + 1.2], ordine=3 if S == 'sx' else 14)


def impennaggi():
    # piano orizzontale
    for lato in (1, -1):
        def f(su):
            def g(x, c): q = (x - .2) / 6.1; ch = 4.1 - 2.75 * q; r = np.where(x > 6.1, np.sqrt(np.clip(1 - ((x - 6.1) / .2) ** 2 * .8, .05, 1)), 1); return np.stack([lato * x, .82 + x * .105 + profilo(c, .10, su, 0) * ch * r, 15.1 + x * .62 + c * ch], -1)
            return g
        xs = np.r_[.2, .7, 1.2, 1.8, 2.6, 3.6, 4.6, 5.5, 6.1, 6.2, 6.3]; cc = CC[[0, 1, 2, 3, 4, 6, 8, 10, 12, 15, 18]]; uv = lambda x, c: atl('coda_o', x / 6.35, c * (4.1 - 2.75 * (x - .2) / 6.1) / 4.15)
        L = [orienta(griglia(f(1), xs, cc, uv), (0, 1, 0)), orienta(griglia(f(-1), xs, cc, uv), (0, -1, 0)), muro(f(1)(np.full(11, 6.3), cc), f(-1)(np.full(11, 6.3), cc), uv(np.array(6.2), np.array(.4)), np.tile([lato, 0, 0.], (11, 1)))]
        unisci('piano_' + ('dx' if lato > 0 else 'sx'), 'ali', L)
    # deriva: due facce con riquadri diversi, così lo stemma non si specchia
    def d(su):
        def g(h, c): r = np.where(h > DER_H - .22, np.sqrt(np.clip(1 - ((h - DER_H + .22) / .22) ** 2 * .7, .05, 1)), 1); ch = corda_d(h); return np.stack([su * (profilo(c, .105, 1, 0)) * ch * r, DER_Y + h, le_d(h) + c * ch], -1)
        return g
    hs = np.r_[-.6, 0, .35, .8, 1.4, 2.1, 2.8, TIM[0], 3.9, 4.6, TIM[1], DER_H - .22, DER_H - .1, DER_H - .03, DER_H]; cc = np.unique(np.r_[CC[[0, 1, 2, 3, 4, 6, 8, 10, 12]], .70, .78, .88, 1.])
    via = lambda h, c: TIM[0] < h < TIM[1] and c > .70; L, T = [], []
    for su, reg in ((1, 'der_dx'), (-1, 'der_sx')):
        def uv(h, c, reg=reg, su=su): z = (le_d(h) + c * corda_d(h) - 11.6) / 9.4; return atl(reg, z if su < 0 else 1 - z, 1 - (h + .6) / (DER_H + .6))
        L.append(orienta(griglia(d(su), hs, cc, uv, via), (su, 0, 0))); h2 = hs[(hs >= TIM[0]) & (hs <= TIM[1])]; c2 = cc[cc >= .7]
        T.append(orienta(griglia(d(su), h2, c2, uv), (su, 0, 0)))
    cap = lambda h, c: muro(d(1)(h, c), d(-1)(h, c), campione('scuro')(.5, .5), None)
    def chiusura(h, c, n): return muro(d(1)(h, c), d(-1)(h, c), campione('scuro')(.5, .5), np.tile(np.array(n, float), (len(c), 1)))
    cima = muro(d(1)(np.full(len(cc), DER_H), cc), d(-1)(np.full(len(cc), DER_H), cc), atl('der_sx', np.array(.9), np.array(.02)), np.tile([0, 1., 0], (len(cc), 1)))
    L += [cima, chiusura(h2, np.full(len(h2), .70), [0, 0, 1]), chiusura(np.full(len(c2), TIM[0]), c2, [0, 1, 0]), chiusura(np.full(len(c2), TIM[1]), c2, [0, -1, 0])]
    unisci('deriva', 'ali', L)
    T += [chiusura(h2, np.full(len(h2), .70), [0, 0, -1]), chiusura(np.full(len(c2), TIM[0]), c2, [0, -1, 0]), chiusura(np.full(len(c2), TIM[1]), c2, [0, 1, 0])]
    unisci('pz_timone', 'ali', T, perno=[0, DER_Y + sum(TIM) / 2, float(le_d(np.array(4.)) + corda_d(np.array(4.)) * .85)], ordine=8)


# ---------------------------------------------------------------- motori
def motori():
    for lato, S in ((-1, 'sx'), (1, 'dx')):
        A = (lato * MOT_X, MOT_Y, MOT_Z); g = lambda a, t, z: atl('gondola', (a / (2 * math.pi)) % 1.0001, np.clip((z + .02) / 4.25, 0, 1))
        est = [(.0, .945), (.012, .985), (.05, 1.022), (.14, 1.062), (.30, 1.098), (.55, 1.128), (.95, 1.148), (1.4, 1.15), (1.9, 1.138), (2.5, 1.105), (3.1, 1.05), (3.6, .985), (3.95, .93), (4.2, .885)]
        fuori = (lambda a: math.pi * 1.08 < a < math.pi * 1.92) if lato < 0 else (lambda a: math.pi * .08 < a < math.pi * .92)
        cof = lambda z, a: .9 < z < 3.3 and fuori(a)
        L = [tornio(est, 48, A, g, salta=cof)]
        labbro = [(.0, .945), (.008, .915), (.05, .885), (.14, .862), (.3, .85), (.6, .862), (.95, .875)]; al = campione('alluminio')
        gr = campione('grigio_f'); pi = labbro[:5]; L.append(verso(tornio(pi, 48, A, lambda a, t, z: al(a / 6.2833, .2 + t * .6)), A)); dd = tornio(labbro[4:], 48, A, lambda a, t, z: gr((a * 2 / 6.2833) % 1.0001, t)); L = L + [(dd[0], -np.abs(1) * np.sign(1) * verso((dd[0], dd[1], dd[2], dd[3]), (A[0], A[1], A[2] + .6))[1], dd[2], dd[3])]
        pi2 = L[1]; s = np.where((pi2[0][:, 2] - A[2])[:, None] > .03, -1, 1); rr = pi2[0] - np.array(A); rr[:, 2] = 0; rr /= np.linalg.norm(rr, axis=1, keepdims=True); t = np.clip((pi2[0][:, 2] - A[2]) / .05, 0, 1)[:, None]; L[1] = (pi2[0], -rr * t + np.array([0, 0, -1.]) * (1 - t * .8), pi2[2], pi2[3])
        sc = campione('scuro'); ca = campione('caldo'); disco = [(1.28, .02), (1.28, .88)]
        L.append((lambda q: (q[0], np.tile([0, 0, -1.], (len(q[0]), 1)), q[2], q[3]))(tornio(disco, 32, A, lambda a, t, z: campione('statore')(.5 + np.sin(a) * t * .5, .5 + np.cos(a) * t * .5))))
        # scarico: condotto interno, corpo caldo, ugello, ogiva
        int_ = tornio([(4.2, .885), (4.17, .86), (3.7, .90), (3.2, .93)], 40, A, lambda a, t, z: sc(a / 6.2833, t)); rr = int_[0] - np.array(A); rr[:, 2] = 0; L.append((int_[0], -rr, int_[2], int_[3]))
        L.append(tornio([(3.2, .74), (3.7, .73), (4.3, .68), (4.9, .575), (5.3, .47), (5.45, .43)], 36, A, lambda a, t, z: ca((a * 2 / 6.2833) % 1.0001, t)))
        q = tornio([(5.45, .43), (5.43, .405), (4.9, .42)], 30, A, lambda a, t, z: sc(a / 6.2833, t)); rr = q[0] - np.array(A); rr[:, 2] = 0; L.append((q[0], -rr, q[2], q[3]))
        L.append(tornio([(4.9, .30), (5.4, .27), (5.8, .17), (6.1, .06), (6.16, .005)], 24, A, lambda a, t, z: ca((a / 6.2833) % 1.0001, t * .5)))
        q = tornio([(3.2, .74), (3.21, .93)], 36, A, lambda a, t, z: sc(a / 6.2833, t)); L.append((q[0], np.tile([0, 0, 1.], (len(q[0]), 1)), q[2], q[3]))
        # sotto il cofano: nocciolo con tubi e centraline
        ti = campione('titanio'); L.append(tornio([(.9, .90), (1.3, .90), (1.32, .80), (2.0, .78), (2.6, .82), (3.3, .84)], 30, A, lambda a, t, z: ti((a * 3 / 6.2833) % 1.0001, t)))
        verd = campione('primer')
        for zz in (.92, 3.28): L.append((lambda q: (q[0], np.tile([0, 0, 1. if zz < 2 else -1.], (len(q[0]), 1)), q[2], q[3]))(tornio([(zz, .8), (zz, 1.12)], 36, A, lambda a, t, z: verd(a / 6.2833, t))))
        r = np.random.default_rng(5)
        for k in range(15):
            a0 = (1.15 + .7 * r.random()) * math.pi if lato < 0 else (.15 + .7 * r.random()) * math.pi; z0 = 1.35 + r.random() * .5; z1 = z0 + .6 + r.random() * 1.0; rr = .86 + r.random() * .07; da = (r.random() - .5) * 1.1
            pts = [(A[0] + math.sin(a0 + da * t) * rr, A[1] + math.cos(a0 + da * t) * rr, A[2] + z0 + (min(z1, 3.2) - z0) * min(1, t * 1.6)) for t in np.linspace(0, 1, 7)]; L.append(tubo(pts, .018 + r.random() * .028, ('alluminio', 'caldo', 'gomma', 'titanio')[k % 4], 6))
        for k in range(4): a0 = (1.25 + .17 * k) * math.pi if lato < 0 else (.25 + .17 * k) * math.pi; L.append(scatola((A[0] + math.sin(a0) * .90, A[1] + math.cos(a0) * .90, A[2] + 1.75 + .3 * (k % 2)), (.20, .22, .34), 'scuro' if k % 2 else 'alluminio', .02))
        unisci('motore_' + S, 'ali', L)
        C = tornio(est, 48, A, g, salta=lambda z, a: not cof(z, a)); an = (1.5 if lato < 0 else .5) * math.pi
        unisci('pz_cofano_' + S, 'ali', [C, rivoltata(C, .04)], perno=[A[0] + math.sin(an) * 1.1, A[1], A[2] + 2.1], ordine=1 if S == 'sx' else 9)
        # ventola: 22 pale svergolate più ogiva con la spirale
        L = []
        for k in range(22):
            a0 = 2 * math.pi * k / 22
            def pala(rg, c, a0=a0): q = (rg - .26) / .60; sv = rad(28 + 34 * q); w = .20 + .13 * np.sin(q * 2.2); a = a0 + (c - .5) * w * np.sin(sv) / rg * 1.25 + q * q * .10; z = .98 + (c - .5) * w * np.cos(sv) * 1.15 + .05 * np.sin(c * math.pi); return np.stack([A[0] + np.sin(a) * rg, A[1] + np.cos(a) * rg, A[2] + z], -1)
            q = griglia(pala, np.linspace(.26, .862, 6), np.linspace(0, 1, 4), lambda rg, c: ti(c, (rg - .26) / .61)); n = np.where(q[1][:, 2:3] > 0, -q[1], q[1]); q = (q[0], n, q[2], q[3]); L += [q, rivoltata(q, .008)]
        sp = campione('spirale'); L.append(tornio([(.52, .004), (.55, .07), (.64, .16), (.78, .235), (.95, .285), (1.1, .30)], 24, A, lambda a, t, z: sp(.5 + np.sin(a) * t * .5, .5 + np.cos(a) * t * .5)))
        unisci('ventola_' + S, 'ali', L, perno=list(A))
        # pilone
        xe = MOT_X; zl = float(bordo(np.array(xe))); yl = float(quota_ala(np.array(xe)))
        def pil(t, v, l): # t lungo z, v dal basso in alto
            z = MOT_Z + .75 + t * 6.0; w = .21 * np.sqrt(np.clip(t / .16, 0, 1)) * np.clip((1 - t) / .55, 0, 1) ** .7; cr = np.interp(z - MOT_Z, [q[0] for q in est] + [5.0, 7.], [q[1] for q in est] + [.62, .4]); y0 = MOT_Y + cr - .07
            y1 = np.minimum(y0 + .12 + np.clip(t / .42, 0, 1) ** .8 * 1.2, yl - .05 + .10 * np.clip((zl - z), -.5, .5)); return np.stack([lato * xe + l * w, y0 + (y1 - y0) * v, z], -1)
        tt = np.r_[0, .01, .03, .07, .12, .2, .3, .42, .55, .7, .85, 1.]; L = [griglia(lambda t, v, l=l: pil(t, v, l), tt, np.linspace(0, 1, 4), lambda t, v: atl('ala_giu', .2 + t * .2, .55 + v * .05), None, l < 0) for l in (1, -1)]
        L = [verso(q, (lato * xe, MOT_Y + 1.5, MOT_Z + 3)) for q in L]; a, b = pil(tt, np.ones(12), 1), pil(tt, np.ones(12), -1); L.append(muro(a, b, atl('ala_giu', np.array(.3), np.array(.6)), np.tile([0, 1., 0], (12, 1)))); unisci('pilone_' + S, 'ali', L)


# ---------------------------------------------------------------- carenature, antenne, carrello, cabina, scivoli
def dettagli(interno):
    def pancia(u, a):
        e = np.sin(np.clip(u, .0005, .9995) * math.pi) ** .55; W, H = 1.15 + 1.02 * e, .55 + .92 * e; p = 2 / 2.7; c, s = np.sin(a), np.cos(a)
        return np.stack([W * np.sign(c) * np.abs(c) ** p, -1.02 - H * np.sign(s) * np.abs(s) ** p, 9.9 - 17 + u * 12.2], -1)
    L = [verso(griglia(pancia, np.linspace(.0, 1, 26), np.linspace(-math.pi * .62, math.pi * .62, 37), lambda u, a: atl('pancia', u, a / (math.pi * 1.24) + .5)), (0, -1, -1))]; unisci('pancia', 'ali', L)
    bi = campione('bianco'); sc = campione('scuro')
    def lama(s, lato_y, alt, ch, nome=None, ordine=0):
        y = float(pelle(np.array(s), np.array(0. if lato_y > 0 else math.pi))[1]); P = []
        q = lambda h, c, l: np.stack([l * profilo(c, .12, 1, 0) * ch * (1 - .45 * h), y - .03 * lato_y + lato_y * h * alt, s - 17 + h * alt * .55 + c * ch * (1 - .45 * h)], -1)
        L = [verso(griglia(lambda h, c, l=l: q(h, c, l), np.linspace(0, 1, 3), np.array([0, .03, .12, .35, .7, 1]), lambda h, c: bi(c, h)), (0, y + alt / 2 * lato_y, s - 17 + .25)) for l in (1, -1)]
        if nome: unisci(nome, 'ali', L, perno=[0, y + alt / 2, s - 17], ordine=ordine)
        return L
    lama(8.4, 1, .46, .46, 'pz_antenna', 2); L = lama(14.2, 1, .30, .40) + lama(7.6, -1, .34, .40) + lama(25.5, -1, .30, .38)
    L.append(verso(griglia(lambda t, a: np.stack([np.sin(a) * .42 * np.sin(t) ** .7, 1.98 + np.cos(a) * .36 * np.sin(t) ** .7, 21.6 - 17 - np.cos(t) * 1.25], -1), np.linspace(.02, math.pi - .02, 14), np.linspace(-1.7, 1.7, 13), lambda t, a: bi(t / 3.15, a / 3.5 + .5)), (0, 1.5, 4.6)))
    for s in (1, -1): # sonde di Pitot e tergicristalli
        for ss, t in ((2.3, 98), (2.45, 106)): p = pelle(np.array(ss), np.array(s * rad(t))); n = pelle_n(np.array([ss]), np.array([s * rad(t)]))[0]; L.append(tubo([p, p + n * .10, p + n * .13 + [0, 0, -.05], p + n * .135 + [0, 0, -.22]], [.03, .018, .016, .006], 'alluminio', 6))
        w = [pelle(np.array(a), np.array(s * rad(b))) + pelle_n(np.array([a]), np.array([s * rad(b)]))[0] * .025 for a, b in ((1.66, 7), (1.80, 13), (1.97, 20), (2.14, 26))]; L.append(tubo(w, .011, 'gomma', 5))
    unisci('dettagli', 'ali', L)
    # carrello: nodo a parte, visibile solo a terra
    def ruota(x, y, z, r, l):
        q = [(-l / 2, r * .52), (-l / 2, r * .80), (-l * .44, r * .93), (-l * .28, r * .99), (0, r), (l * .28, r * .99), (l * .44, r * .93), (l / 2, r * .80), (l / 2, r * .52)]; T = tornio(q, 24, (0, 0, 0), lambda a, t, z: campione('pneumatico')((a * 4 / 6.2833) % 1.0001, t)); M = np.array([[0, 0, 1], [0, 1, 0], [-1, 0, 0]], float)
        out = [(T[0] @ M.T + [x, y, z], T[1] @ M.T, T[2], T[3])]
        for s in (1, -1): d = tornio([(s * l * .42, .0), (s * l * .34, r * .2), (s * l * .46, r * .53)], 18, (0, 0, 0), lambda a, t, z: campione('alluminio')(.5 + np.sin(a) * t * .5, .5 + np.cos(a) * t * .5)); out.append((d[0] @ M.T + [x, y, z], np.tile([float(s), 0, 0], (len(d[0]), 1)), d[2], d[3]))
        return out
    L = ruota(-.27, -3.55, 5.1 - 17, .40, .24) + ruota(.27, -3.55, 5.1 - 17, .40, .24) + [tubo([(0, -1.7, -12.0), (0, -2.9, -11.95)], .085, 'bianco', 10), tubo([(0, -2.8, -11.95), (0, -3.55, -11.9)], .055, 'alluminio', 10), tubo([(-.3, -3.55, -11.9), (.3, -3.55, -11.9)], .05, 'scuro', 8), tubo([(0, -2.7, -11.95), (0, -1.75, -10.9)], .045, 'bianco', 8)]
    for s in (1, -1):
        L += [scatola((s * .42, -2.28, -11.7), (.03, .62, 1.7), 'bianco', .01)]
        for d in (-.47, .47): L += ruota(s * 3.8 + d, -3.40, .9, .58, .42)
        L += [tubo([(s * 3.9, -1.2, .75), (s * 3.8, -2.7, .88)], .14, 'bianco', 12), tubo([(s * 3.8, -2.6, .88), (s * 3.8, -3.4, .9)], .09, 'alluminio', 10), tubo([(s * 3.35, -3.4, .9), (s * 4.25, -3.4, .9)], .08, 'scuro', 8), tubo([(s * 3.8, -2.35, .85), (s * 2.2, -1.5, .85)], .06, 'bianco', 8), scatola((s * 4.12, -2.0, .85), (.05, 1.35, 1.05), 'bianco', .015)]
    unisci('carrello', 'ali', L)
    # posto di pilotaggio
    L = [scatola((0, .52, -14.72), (1.75, .16, .62), 'nero', .05), scatola((0, .14, -14.52), (1.8, .62, .10), 'strumenti', .01, rad(-14)), scatola((0, -.45, -13.6), (.42, .62, 1.4), 'strumenti', .03), scatola((0, -.75, -13.4), (2.6, .06, 2.6), 'grigio', 0), (lambda a: (np.vstack([pelle(np.full(33, 4.45), a) * [.97, .97, 1], [[0, 0, -12.55]]]), np.tile([0, 0, -1.], (34, 1)), np.vstack([campione('grigio')(.5 + .5 * np.sin(a), .5 + .5 * np.cos(a)), campione('grigio')(.5, .5)]), np.array([(i, i + 1, 33) for i in range(32)])))(np.linspace(-math.pi, math.pi, 33))]
    for s in (1, -1): L += [scatola((s * .53, -.32, -13.55), (.50, .16, .52), 'sedile', .05), scatola((s * .53, .20, -13.26), (.48, .95, .14), 'sedile', .05, rad(8)), scatola((s * .53, .80, -13.20), (.28, .24, .11), 'sedile', .04, rad(8))]
    unisci('abitacolo', 'ali', interno + L)
    # scivoli gonfiati per l'ammaraggio
    for i, (s, l) in enumerate(((5.3, -1), (5.3, 1), (30.3, -1), (30.3, 1))):
        y = -.62 if i < 2 else -.50; x0 = 1.75 if i < 2 else 1.35; z = s - 17; L = []
        for d in (-.85, .85): L.append(tubo([(l * (x0 + q * 5.6), y - .05 - .24 * min(1, q * 3) + .06 * q + .10 * math.sin(q * 3.1), z + d + .10 * math.sin(q * 3)) for q in np.linspace(0, 1, 12)], [.06 + .22 * min(1, math.sin(min(.5, q * 2.5 + .1) * math.pi)) * (1 if q < .97 else .55) for q in np.linspace(0, 1, 12)], 'giallo', 10))
        for q in (.32, .62, .98): L.append(tubo([(l * (x0 + q * 5.6), y - .22 + .06 * q, z + d) for d in np.linspace(-.9, .9, 5)], .17, 'giallo', 8))
        g = campione('grigio_f'); L.append((lambda Q: (Q[0], np.tile([0, 1., 0], (len(Q[0]), 1)), Q[2], Q[3]))(griglia(lambda u, v: np.stack([l * (x0 + u * 5.6), y - .16 - .12 * np.minimum(1, u * 3) + 0 * v, z + v * .85], -1), np.linspace(0, 1, 8), np.linspace(-1, 1, 3), lambda u, v: g(u, v * .5 + .5)))); unisci(f'scivolo_{i}', 'ali', L)


# ---------------------------------------------------------------- occlusione ambientale per vertice
def occlusione(raggi=56, lung=5.0):
    V, F, o = [], [], 0
    for p in parti:
        if p['nome'] in ('carrello', 'vetri') or p['nome'].startswith('scivolo'): continue
        V.append(p['P']); F.append(p['F'] + o); o += len(p['P'])
    T = BVHTree.FromPolygons(np.concatenate(V).tolist(), np.concatenate(F).tolist()); i = np.arange(raggi) + .5
    r = np.sqrt(i / raggi); a = math.pi * (1 + 5 ** .5) * i; D = np.stack([r * np.cos(a), r * np.sin(a), np.sqrt(1 - r * r)], 1)
    for p in parti:
        n = p['N']; h = np.where(np.abs(n[:, 1:2]) < .9, [[0, 1., 0]], [[1., 0, 0]]); t = np.cross(h, n); t /= np.linalg.norm(t, axis=1, keepdims=True); b = np.cross(n, t); ao = np.ones(len(n))
        if p['nome'] not in ('vetri', 'finestrini'):
            for k in range(len(n)):
                q = Vector(p['P'][k] + n[k] * .012); d = D @ np.stack([t[k], b[k], n[k]]); s = 0.
                for v in d:
                    x = T.ray_cast(q, Vector(v), lung)[3]
                    s += 1 if x is None else min(1, (x / lung) ** .5) * .8
                ao[k] = s / raggi
        p['ao'] = ao


# ---------------------------------------------------------------- GLB quantizzato
def scrivi(dove, img):
    bb = bytearray(); viste, acc, nodi, mesh, mats, imgs, texs = [], [], [], [], [], [], []
    def vista(b, stride=None, tg=None):
        while len(bb) % 4: bb.append(0)
        v = dict(buffer=0, byteOffset=len(bb), byteLength=len(b)); bb.extend(b)
        if stride: v['byteStride'] = stride
        if tg: v['target'] = tg
        viste.append(v); return len(viste) - 1
    def ac(a, comp, tipo, norm=False, **k): acc.append(dict(bufferView=a, componentType=comp, count=k.pop('n'), type=tipo, **({'normalized': True} if norm else {}), **k)); return len(acc) - 1
    for f in img:
        imgs.append(dict(name=os.path.splitext(os.path.basename(f))[0], mimeType='image/webp', bufferView=vista(open(f, 'rb').read()))); texs.append(dict(extensions=dict(EXT_texture_webp=dict(source=len(imgs) - 1))))
    idx = {m['name']: i for i, m in enumerate(imgs)}
    for m in ('fus', 'ali', 'finestrini', 'vetri'):
        d = dict(name=m, pbrMetallicRoughness=dict(metallicFactor=1, roughnessFactor=1))
        if m in ('fus', 'ali'): d['pbrMetallicRoughness'].update(baseColorTexture=dict(index=idx[m + '_colore']), metallicRoughnessTexture=dict(index=idx[m + '_orm'])); d['normalTexture'] = dict(index=idx[m + '_normale'])
        mats.append(d)
    nt = 0
    for p in parti:
        P, N, UV, F = p['P'], p['N'], p['UV'], p['F']; c = (P.max(0) + P.min(0)) / 2; h = np.maximum((P.max(0) - P.min(0)) / 2, 1e-4); q = np.round((P - c) / h * 32767).astype('<i2'); nt += len(F)
        a = vista(np.concatenate([q, np.zeros((len(q), 1), '<i2')], 1).tobytes(), 8, 34962); n = np.round(N * 127).astype('i1'); b = vista(np.concatenate([n, np.zeros((len(n), 1), 'i1')], 1).tobytes(), 4, 34962)
        if p['nome'] == 'finestrini': u = ac(vista(UV.astype('<f4').tobytes(), 8, 34962), 5126, 'VEC2', n=len(q))
        else: u = ac(vista(np.round(np.clip(UV, 0, 1) * 65535).astype('<u2').tobytes(), 4, 34962), 5123, 'VEC2', True, n=len(q))
        k = np.round(np.clip(p['ao'], 0, 1) * 255).astype('u1')[:, None]; col = vista(np.concatenate([k, k, k, np.full_like(k, 255)], 1).tobytes(), 4, 34962)
        at = dict(POSITION=ac(a, 5122, 'VEC3', True, n=len(q), min=[float(x) for x in np.maximum(q.min(0) / 32767, -1)], max=[float(x) for x in np.minimum(q.max(0) / 32767, 1)]), NORMAL=ac(b, 5120, 'VEC3', True, n=len(q)), TEXCOORD_0=u, COLOR_0=ac(col, 5121, 'VEC4', True, n=len(q)))
        t, d = (5123, '<u2') if len(q) < 65536 else (5125, '<u4'); ind = ac(vista(F.astype(d).tobytes(), None, 34963), t, 'SCALAR', n=F.size)
        mesh.append(dict(primitives=[dict(attributes=at, indices=ind, material=('fus', 'ali', 'finestrini', 'vetri').index(p['mat']))])); nd = dict(name=p['nome'], mesh=len(mesh) - 1, translation=c.tolist(), scale=h.tolist())
        if p['extra']: nd['extras'] = p['extra']
        nodi.append(nd)
    while len(bb) % 4: bb.append(0)
    J = dict(asset=dict(version='2.0', generator='aereo_modello.py'), scene=0, scenes=[dict(nodes=list(range(len(nodi))))], nodes=nodi, meshes=mesh, materials=mats, textures=texs, images=imgs, accessors=acc, bufferViews=viste, buffers=[dict(byteLength=len(bb))], extensionsUsed=['KHR_mesh_quantization', 'EXT_texture_webp'], extensionsRequired=['KHR_mesh_quantization', 'EXT_texture_webp'])
    j = json.dumps(J, separators=(',', ':')).encode(); j += b' ' * (-len(j) % 4)
    with open(dove, 'wb') as f: f.write(struct.pack('<III', 0x46546C67, 2, 28 + len(j) + len(bb)) + struct.pack('<II', len(j), 0x4E4F534A) + j + struct.pack('<II', len(bb), 0x004E4942) + bb)
    print('pezzi', sum(p['nome'].startswith('pz_') for p in parti), 'triangoli', nt, 'vertici', sum(len(p['P']) for p in parti), 'geometria', sum(len(p['P']) * 20 + len(p['F']) * 6 for p in parti) // 1024, 'KB, totale', os.path.getsize(dove) // 1024, 'KB')


if __name__ == '__main__':
    interno = fusoliera(); ala(-1); ala(1); impennaggi(); motori(); dettagli(interno)
    occlusione(16 if 'veloce' in sys.argv else 56)
    qui = os.path.dirname(os.path.abspath(__file__)); tx = os.environ.get('TEX', '/tmp/claude-0/s/198760466124/scratchpad/grafica/tex')
    scrivi(os.path.join(qui, '../../assets/volo/aereo.glb'), [os.path.join(tx, f'{m}_{k}.webp') for m in ('fus', 'ali') for k in ('colore', 'orm', 'normale')])
