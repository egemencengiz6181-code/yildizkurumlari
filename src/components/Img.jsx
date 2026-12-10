import IMAGES from '../data/images.json'

const RE = /^\/img\/(.+)\.(jpe?g|png)$/i

/**
 * Görsel: /img altındaki JPG/PNG yerine WebP sürümünü (scripts/optimize-images.mjs) ve
 * mobil için 800px kopyasını srcset ile sunar. Bilinmeyen görsellerde düz <img> çizer.
 */
export default function Img({ src, sizes = '100vw', decoding = 'async', ...rest }) {
  const m = typeof src === 'string' ? src.match(RE) : null
  const widths = m && IMAGES[m[1]]
  if (!widths) return <img src={src} decoding={decoding} {...rest} />
  const base = `/img/${m[1]}`
  const [full, small] = widths
  return (
    <img
      src={`${base}.webp`}
      srcSet={small ? `${base}-800.webp ${small}w, ${base}.webp ${full}w` : undefined}
      sizes={small ? sizes : undefined}
      decoding={decoding}
      {...rest}
    />
  )
}
