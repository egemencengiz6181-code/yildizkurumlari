/**
 * Google Tag Manager dönüşüm olayı (generate_lead).
 * Ham telefon, e-posta, ad soyad ve mesaj dataLayer'a yazılmaz; yalnızca SHA-256 özetleri gönderilir.
 */

const primes = []
for (let n = 2; primes.length < 64; n++) if (primes.every((p) => n % p)) primes.push(n)
const frac = (x) => ((x - Math.floor(x)) * 2 ** 32) | 0
const H0 = primes.slice(0, 8).map((p) => frac(Math.sqrt(p)))
const K = primes.map((p) => frac(Math.cbrt(p)))
const rotr = (x, n) => (x >>> n) | (x << (32 - n))

/**
 * SHA-256 (hex, küçük harf). crypto.subtle asenkron olduğu için kullanılmadı:
 * olay, WhatsApp açılmadan önce ve tıklamayla aynı anda gönderilmeli (açılır pencere engeli).
 */
export function sha256(text) {
  const bytes = new TextEncoder().encode(text)
  const data = new Uint8Array(((bytes.length + 8) >> 6) * 64 + 64)
  data.set(bytes)
  data[bytes.length] = 0x80
  const view = new DataView(data.buffer)
  view.setUint32(data.length - 4, bytes.length * 8)

  const h = [...H0]
  const w = new Int32Array(64)
  for (let off = 0; off < data.length; off += 64) {
    for (let i = 0; i < 64; i++) {
      if (i < 16) {
        w[i] = view.getInt32(off + i * 4)
      } else {
        const a = w[i - 15]
        const b = w[i - 2]
        w[i] = w[i - 16] + (rotr(a, 7) ^ rotr(a, 18) ^ (a >>> 3)) + w[i - 7] + (rotr(b, 17) ^ rotr(b, 19) ^ (b >>> 10))
      }
    }
    let [a, b, c, d, e, f, g, k] = h
    for (let i = 0; i < 64; i++) {
      const t1 = (k + (rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25)) + ((e & f) ^ (~e & g)) + K[i] + w[i]) | 0
      const t2 = ((rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22)) + ((a & b) ^ (a & c) ^ (b & c))) | 0
      ;[k, g, f, e, d, c, b, a] = [g, f, e, (d + t1) | 0, c, b, a, (t1 + t2) | 0]
    }
    ;[a, b, c, d, e, f, g, k].forEach((v, i) => { h[i] = (h[i] + v) | 0 })
  }
  return h.map((v) => (v >>> 0).toString(16).padStart(8, '0')).join('')
}

/** "0532 123 45 67" → "905321234567". Geçerli bir numaraya benzemiyorsa boş döner. */
export function phoneDigits(raw) {
  const s = String(raw || '').trim()
  let d = s.replace(/\D/g, '')
  if (d.startsWith('00')) d = d.slice(2)
  else if (!s.startsWith('+')) {
    if (d.length === 11 && d.startsWith('0')) d = `90${d.slice(1)}`
    else if (d.length === 10 && !d.startsWith('0')) d = `90${d}`
  }
  if (d.startsWith('900')) d = `90${d.slice(3)}` // +90 (0532) … yazımı
  const valid = d.startsWith('90') ? d.length === 12 : /^[1-9]\d{7,14}$/.test(d)
  return valid ? d : ''
}

/** Form başarıyla gönderildiğinde, yönlendirmeden ÖNCE çağrılır. */
export function trackLead({ kurum, phone, email }) {
  const user = {}
  const digits = phoneDigits(phone)
  if (digits) {
    user.phone_sha256_e164 = sha256(`+${digits}`) // Google + TikTok
    user.phone_sha256_digits = sha256(digits) // Meta
  }
  const mail = String(email || '').replace(/\s/g, '').toLowerCase()
  if (mail) {
    const [local, domain] = mail.split('@')
    const isGmail = domain === 'gmail.com' || domain === 'googlemail.com'
    user.email_sha256 = sha256(mail) // Meta + TikTok
    user.email_sha256_google = sha256(isGmail ? `${local.replace(/\./g, '')}@${domain}` : mail) // Google
  }

  window.dataLayer = window.dataLayer || []
  window.dataLayer.push({ lead_user_data: null }) // önceki kullanıcı verisini temizler
  window.dataLayer.push({ event: 'generate_lead', kurum, lead_user_data: user })
}
