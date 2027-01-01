"""Cresta vera delle Alpi per l'arrivo a Malpensa: Copernicus DEM a 250 m, 160 x 110 km attorno al ritaglio "milano" (EPSG:32632).
Uso: aereo_alpi.py file_uscita.webp   (serve rasterio). Quote: rosso byte alto, verde byte basso, da -60 a 5000 m come le altre."""
import sys, math
import numpy as np, rasterio
from rasterio.warp import transform, reproject, Resampling
from rasterio.transform import from_origin
from PIL import Image
x, y = transform('EPSG:4326', 'EPSG:32632', [8.70], [45.72]); X0, Y0 = round(x[0] / 10) * 10 - 90000, round(y[0] / 10) * 10 + 85000
W, H, P = 640, 440, 250; T = from_origin(X0, Y0, P, P); q = np.zeros((H, W), np.float32)
with rasterio.Env(GDAL_DISABLE_READDIR_ON_OPEN='EMPTY_DIR', GDAL_HTTP_TIMEOUT=40, GDAL_HTTP_MAX_RETRY=3):
    for la in (45, 46):
        for lo in (7, 8, 9):
            s = f'Copernicus_DSM_COG_10_N{la:02d}_00_E{lo:03d}_00_DEM'
            with rasterio.open(f'/vsicurl/https://copernicus-dem-30m.s3.amazonaws.com/{s}/{s}.tif') as d:
                # metà media e metà massimo: le creste restano affilate; sui giunti tra i fogli vale il più alto, mai la somma
                f = np.zeros((H, W), np.float32)
                for m in (Resampling.average, Resampling.max):
                    t = np.full((H, W), -9999, np.float32); reproject(rasterio.band(d, 1), t, dst_transform=T, dst_crs='EPSG:32632', dst_nodata=-9999, resampling=m, num_threads=2); f += np.where(t > -9000, t, 0) * .5
                q = np.maximum(q, f)
            print(s, flush=True)
v = np.clip((q + 60) / 5060 * 65535, 0, 65535).astype(np.uint16) // 64 * 64      # passo di 5 m
Image.fromarray(np.stack([v >> 8, v & 255, v * 0], -1).astype(np.uint8)).save(sys.argv[1], lossless=True, method=6); print('quota', q.min(), q.max())
