"""Rumore 3D ripetibile per le nuvole volumetriche: 64 fette da 64x64 in un'immagine 512x512. R = forma, G = dettaglio."""
import os, sys
import numpy as np
from PIL import Image
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); _a = sys.argv; sys.argv = _a[:1]
from aereo_cielo import fbm, f32
N = 64; F = (N, N, N); ax = np.arange(N, dtype=f32) / N
def worley(k, seme):
    r = np.random.default_rng(seme); P = (np.stack(np.meshgrid(*[np.arange(k)] * 3, indexing='ij'), -1).reshape(-1, 3) + r.random((k ** 3, 3))) / k; d = np.full(F, 9., f32)
    for p in P:
        q = [np.abs(ax - c) for c in p]; q = [np.minimum(a, 1 - a) ** 2 for a in q]; d = np.minimum(d, q[0][:, None, None] + q[1][None, :, None] + q[2][None, None])
    return 1 - np.clip(np.sqrt(d) * k, 0, 1)
w = [worley(k, k) for k in (3, 6, 12, 22)]
forma = np.clip((fbm(F, (3, 3, 3), 3, 2, .5) * .5 + .5) * .55 + (w[0] * .5 + w[1] * .32 + w[2] * .18) * .62, 0, 1); det = w[1] * .25 + w[2] * .40 + w[3] * .35
n = lambda a: (a - a.min()) / (a.max() - a.min()); o = np.zeros((512, 512, 3), np.uint8)
for z in range(N): y, x = z // 8 * 64, z % 8 * 64; o[y:y + 64, x:x + 64, 0] = n(forma)[:, :, z] * 255; o[y:y + 64, x:x + 64, 1] = n(det)[:, :, z] * 255
p = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../assets/volo/rumore3d.webp'); Image.fromarray(o).save(p, lossless=True, method=6); print(os.path.getsize(p) // 1024, 'KB')
