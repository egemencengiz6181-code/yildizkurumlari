/**
 * public/img altındaki JPG/PNG görsellerden WebP kopyaları üretir:
 *   foto.jpg → foto.webp (uzun kenar en fazla 1600px) ve foto-800.webp (mobil, 800px genişlik)
 * Yeni görsel ekledikten sonra çalıştırın:  npm run images
 * Orijinal JPG/PNG dosyaları sosyal medya önizlemeleri (og:image) için yerinde kalır.
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'public', 'img')
const files = fs.readdirSync(root, { recursive: true }).filter((f) => /\.(jpe?g|png)$/i.test(f))

const fresh = (src, out) => fs.existsSync(out) && fs.statSync(out).mtimeMs >= fs.statSync(src).mtimeMs

let made = 0
const manifest = {}
for (const rel of files) {
  const src = path.join(root, rel)
  const base = src.replace(/\.(jpe?g|png)$/i, '')
  const isPng = /\.png$/i.test(src)
  const { width, height } = await sharp(src).metadata()
  const opts = isPng ? { quality: 82, alphaQuality: 90, effort: 6 } : { quality: 72, effort: 6 }

  const full = `${base}.webp`
  if (!fresh(src, full)) {
    await sharp(src).resize({ width: 1600, height: 1600, fit: 'inside', withoutEnlargement: true }).webp(opts).toFile(full)
    made++
  }
  if (!isPng && width > 900) {
    const small = `${base}-800.webp`
    if (!fresh(src, small)) {
      await sharp(src).resize({ width: 800, withoutEnlargement: true }).webp({ quality: 70, effort: 6 }).toFile(small)
      made++
    }
  }
  const key = rel.replace(/\\/g, '/').replace(/\.(jpe?g|png)$/i, '')
  const fullW = Math.round(width * Math.min(1, 1600 / Math.max(width, height)))
  manifest[key] = !isPng && width > 900 ? [fullW, 800] : [fullW]
  void height
}
const out = path.resolve(root, '..', '..', 'src', 'data', 'images.json')
fs.writeFileSync(out, JSON.stringify(Object.fromEntries(Object.entries(manifest).sort())) + '\n')
console.log(`[images] ${files.length} görsel tarandı, ${made} WebP üretildi.`)
