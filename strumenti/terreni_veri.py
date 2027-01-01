import rasterio,numpy as np,re,subprocess,sys,math,concurrent.futures as F
from rasterio.warp import transform,reproject,Resampling
from rasterio.transform import from_origin
from rasterio.vrt import WarpedVRT
from PIL import Image
B='https://sentinel-cogs.s3.us-west-2.amazonaws.com/'; N=4096
E=dict(GDAL_DISABLE_READDIR_ON_OPEN='EMPTY_DIR',GDAL_HTTP_TIMEOUT=40,GDAL_HTTP_MAX_RETRY=3)
L={'bari':(16.80,41.08,['33/T/XF'],32633),'foggia':(15.95,41.66,['33/T/WG'],32633),'napoli':(14.42,40.76,['33/T/VF','33/T/VE'],32633),'gransasso':(13.45,42.47,['33/T/UH','33/T/UG'],32633),'romagna':(12.55,44.05,['33/T/UJ','33/T/TJ'],32633),'milano':(8.70,45.72,['32/T/MR','32/T/MS'],32632)}
def lista(t,m):
  x=subprocess.run(['curl','-s','-m','20',f'{B}?list-type=2&prefix=sentinel-s2-l2a-cogs/{t}/2024/{m}/&delimiter=/'],capture_output=True,text=True).stdout
  return re.findall(r'<CommonPrefixes><Prefix>([^<]*)',x)
def leggi(p,T,crs,n):
  try:
    with rasterio.Env(**E),rasterio.open('/vsicurl/'+B+p+'TCI.tif') as d,WarpedVRT(d,crs=crs,transform=T*T.scale(N/n),width=n,height=n,resampling=Resampling.bilinear) as v: return v.read()
  except Exception as e: return None
def striscia(p,T,crs,j):
  with rasterio.Env(**E),rasterio.open('/vsicurl/'+B+p+'TCI.tif') as d,WarpedVRT(d,crs=crs,transform=T*T.translation(0,j),width=N,height=512,resampling=Resampling.bilinear) as v: return v.read()
def fai(nome):
  lon,lat,tt,epsg=L[nome]; crs=f'EPSG:{epsg}'; x,y=transform('EPSG:4326',crs,[lon],[lat]); T=from_origin(round(x[0]/10)*10-N*5,round(y[0]/10)*10+N*5,10,10)
  out=np.zeros((3,N,N),np.uint8); scelte=[]; data=None
  def voto(p):
    a=leggi(p,T,crs,256)
    if a is None: return None
    ok=a.sum(0)>0; c=ok.sum()/65536
    if c<.02: return None
    w=((a.min(0)>165)&ok).sum()/ok.sum(); mare=np.percentile(a.sum(0)[ok],5)/765; return (w*3+mare*1.5-c*.4,p,c,w,mare)
  with F.ThreadPoolExecutor(8) as ex:
    for t in tt:
      P=[p for m in (6,8,9) for p in lista(t,m)]; V=sorted(v for v in ex.map(voto,P) if v)
      if data: V=sorted(V,key=lambda v:(v[1].split('_')[-4]!=data,v[0])) 
      if not V: print(nome,t,'niente'); continue
      data=data or V[0][1].split('_')[-4]; scelte+=[V[0]]+[V[1]]
  print(nome,'scelte',len(scelte),flush=True)
  for v in scelte:
    if (out.sum(0)==0).mean()<1e-4: break
    with F.ThreadPoolExecutor(8) as ex: f=[(j,ex.submit(striscia,v[1],T,crs,j)) for j in range(0,N,512)]
    a=np.concatenate([x.result() for _,x in f],1)
    k=out.sum(0)==0; out[:,k]=a[:,k]
  Image.fromarray(np.moveaxis(out,0,-1)).save(f'pronti/{nome}_colore.png',compress_level=1)
  q=np.zeros((N,N),np.float32)
  for la in (math.floor(lat-.25),math.floor(lat+.25)):
    for lo in (math.floor(lon-.3),math.floor(lon+.3)):
      s=f'Copernicus_DSM_COG_10_N{la:02d}_00_E{lo:03d}_00_DEM'
      try:
        with rasterio.Env(**E),rasterio.open(f'/vsicurl/https://copernicus-dem-30m.s3.amazonaws.com/{s}/{s}.tif') as d:
          t=np.full((N,N),-9999,np.float32); reproject(rasterio.band(d,1),t,dst_transform=T,dst_crs=crs,dst_nodata=-9999,resampling=Resampling.cubic); q=np.where(t>-9000,t,q)
      except Exception as e: print(s,'manca')
  np.save(f'pronti/{nome}_quota.npy',q); Image.fromarray(np.moveaxis(out,0,-1)).resize((800,800),3).save(f'pronti/mini_{nome}.jpg',quality=88)
  print(nome,[ (v[1][-28:],round(v[3],3)) for v in scelte],'vuoti',round(float((out.sum(0)==0).mean()),4),'quota',q.min(),q.max(),flush=True)
fai(sys.argv[1])
