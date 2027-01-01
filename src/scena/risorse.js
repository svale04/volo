// Caricamento delle texture fuori dal filo principale, con versione ridotta per le TV lente.
import * as THREE from 'three'

export function unita(r, g, b, a = 255, srgb = false) {
  const t = new THREE.DataTexture(new Uint8Array([r, g, b, a]), 1, 1)
  if (srgb) t.colorSpace = THREE.SRGBColorSpace
  t.needsUpdate = true
  return t
}

// Da blob a texture; "ridotta" dimezza il lato. Non capovolge mai: v=0 è in alto.
export async function daBlob(blob, { ridotta = false, srgb = false, ripeti = true, aniso = 1, mip = true } = {}) {
  let img
  const op = { premultiplyAlpha: 'none', colorSpaceConversion: 'none' }
  try { img = await createImageBitmap(blob, op) } catch (e) {
    img = await new Promise((ok, no) => {
      const i = new Image(), u = URL.createObjectURL(blob)
      i.onload = () => { URL.revokeObjectURL(u); ok(i) }
      i.onerror = () => { URL.revokeObjectURL(u); no(new Error('immagine non valida')) }
      i.src = u
    })
  }
  if (ridotta && Math.max(img.width, img.height) > 1024) {
    const w = Math.round(img.width / 2), h = Math.round(img.height / 2)
    let piccola = null
    try {
      piccola = await createImageBitmap(img, { ...op, resizeWidth: w, resizeHeight: h, resizeQuality: 'medium' })
      if (piccola.width !== w) piccola = null
    } catch (e) { piccola = null }
    if (!piccola) {
      piccola = document.createElement('canvas'); piccola.width = w; piccola.height = h
      piccola.getContext('2d').drawImage(img, 0, 0, w, h)
    }
    if (img.close) img.close()
    img = piccola
  }
  const t = new THREE.Texture(img)
  t.flipY = false; t.premultiplyAlpha = false
  t.wrapS = t.wrapT = ripeti === 'specchio' ? THREE.MirroredRepeatWrapping : ripeti ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping
  t.minFilter = mip ? THREE.LinearMipmapLinearFilter : THREE.LinearFilter; t.generateMipmaps = mip
  t.anisotropy = aniso
  if (srgb) t.colorSpace = THREE.SRGBColorSpace
  t.needsUpdate = true
  // l'immagine serve ancora se il contesto si perde? No: in quel caso la scena si ferma del tutto
  t.onUpdate = () => { if (img.close) { img.close() } t.onUpdate = null }
  return t
}

export class Magazzino {
  constructor(base) { this.base = base; this.blob = new Map(); this.vivo = true }
  async scarica(nome) {
    if (!this.blob.has(nome)) {
      const p = fetch(this.base + nome).then(r => { if (!r.ok) throw new Error(nome + ' ' + r.status); return r.blob() })
      p.catch(() => this.blob.delete(nome))
      this.blob.set(nome, p)
    }
    return this.blob.get(nome)
  }
  // quote in due byte (alto, basso) -> chilometri in virgola mobile, filtrabili anche nel vertex shader
  async quota(nome, bassa, fondo) {
    const t = await daBlob(await this.scarica(nome), { ripeti: 'specchio', mip: false }), img = t.image, w = img.width, h = img.height, c = document.createElement('canvas'); c.width = w; c.height = h
    const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 0, 0); if (img.close) img.close(); const d = x.getImageData(0, 0, w, h).data, o = new Uint16Array(w * h)
    for (let i = 0; i < o.length; i++) o[i] = THREE.DataUtils.toHalfFloat((bassa + (fondo - bassa) * (d[i * 4] * 256 + d[i * 4 + 1]) / 65535) / 1000)
    const q = new THREE.DataTexture(o, w, h, THREE.RedFormat, THREE.HalfFloatType); q.minFilter = q.magFilter = THREE.LinearFilter; q.wrapS = q.wrapT = THREE.MirroredRepeatWrapping; q.needsUpdate = true; return q
  }
  // mette la texture dentro il contenitore {value}; se fallisce resta il segnaposto
  async in(cont, nome, op) {
    try {
      const t = await daBlob(await this.scarica(nome), op)
      if (!this.vivo) { t.dispose(); return false }
      const vecchia = cont.value; cont.value = t
      if (vecchia && vecchia.dispose) vecchia.dispose()
      return true
    } catch (e) { console.warn('scena: manca', nome, e.message); return false }
  }
}
