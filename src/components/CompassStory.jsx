import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { StarMark } from './Brand'
import { Arrow } from './Icons'
import { COMPASS } from './Sections'

/**
 * Ana sayfa kurgusu: "Pusula saatten önce icat edildi…" cümlesi → logodaki yıldız pusulaya dönüşür →
 * sekiz yön tek tek kadrana gelir → "Her yönüyle geleceğe hazır bir nesil".
 * Bölüm uzun bir kaydırma alanıdır; içerideki sahne yapışkandır (sticky) ve ilerleme kaydırmayla sürülür.
 */
const DESC = [
  'Alanında uzman, sürekli gelişen öğretmenlerimiz; her öğrenciyi tanıyan ve ona yol gösteren bir kadro.',
  'Dili bir ders olarak değil, iletişimin doğal parçası olarak öğreten, dünyaya açılan bir dil eğitimi.',
  'Müzikten görsel sanatlara, yüzmeden takım sporlarına; her çocuğun kendi yeteneğini keşfettiği alanlar.',
  'Bilişim, kodlama ve dijital araçlarla merak eden, üreten ve sorgulayan öğrenciler.',
  'Rehberlik servisimizle her öğrencinin duygusal ve sosyal gelişimini yakından izliyor, destekliyoruz.',
  'Evrensel standartlarda bir eğitimle, dünyanın her yerinde yolunu bulabilen bireyler yetiştiriyoruz.',
  'Dürüstlük, saygı ve sorumluluk: başarının ancak sağlam değerlerle anlam kazandığına inanıyoruz.',
  'Tarabya’daki kampüsümüzde güvenli, ilham veren ve çağın gereklerine uygun öğrenme alanları.',
]

// Cümle, kelime kelime aydınlanır; altın vurgulu kelimeler `g` ile işaretli.
const QUOTE = [
  [['Pusula', 'g'], ['saatten'], ['önce'], ['icat'], ['edildi.']],
  [['Çünkü'], ['yön,', 'g'], ['oraya'], ['varmanın'], ['ne'], ['kadar'], ['süreceğinden'], ['daha'], ['önemlidir.', 'g']],
]
const WORDS = QUOTE.flat().length

// Kaydırma ilerlemesindeki duraklar (0–1)
const Q_END = 0.2 // cümle tamamen okunur
const C_START = 0.24 // pusula sahnesi
const D_START = 0.3 // ilk yön
const D_STEP = 0.075 // her yön için pay
const E_START = D_START + D_STEP * 8 // final

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const pad = (n) => String(n).padStart(2, '0')

export default function CompassStory() {
  const ref = useRef(null)
  const [phase, setPhase] = useState('quote')
  const [active, setActive] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    let raf = 0
    const update = () => {
      raf = 0
      const r = el.getBoundingClientRect()
      const range = r.height - window.innerHeight
      const p = range > 0 ? clamp(-r.top / range) : 0
      el.style.setProperty('--q', (clamp(p / Q_END) * (WORDS + 1)).toFixed(3))
      el.style.setProperty('--p', p.toFixed(4))
      setPhase(p < C_START ? 'quote' : p < E_START ? 'compass' : 'end')
      setActive(clamp(Math.floor((p - D_START) / D_STEP), 0, 7))
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  // Kadrandaki bir yöne dokununca o yönün kaydırma noktasına gider.
  const goTo = (i) => {
    const el = ref.current
    if (!el) return
    const range = el.offsetHeight - window.innerHeight
    const top = el.getBoundingClientRect().top + window.scrollY
    window.scrollTo({ top: top + range * (D_START + D_STEP * i + D_STEP * 0.45) })
  }

  let w = 0
  const end = phase === 'end'
  return (
    <section className={`yon yon--${phase}`} ref={ref} aria-labelledby="yon-title">
      <div className="yon__stage">
        <span className="yon__glow" aria-hidden="true" />

        {/* 1. Cümle */}
        <div className="yon__quote" aria-hidden={phase !== 'quote'}>
          <p className="yon__kicker">Hiç unutmadığımız bir cümle</p>
          <blockquote className="yon__q">
            {QUOTE.map((line, li) => (
              <span className="yon__qline" key={li}>
                {line.map(([t, g]) => (
                  <span key={t} className={`yon__w ${g ? 'yon__w--g' : ''}`} style={{ '--i': w++ }}>{t} </span>
                ))}
              </span>
            ))}
          </blockquote>
          <span className="yon__hint">Kaydırın</span>
        </div>

        {/* 2. Pusula */}
        <div className="yon__grid container">
          <div className="yon__copy">
            <p className="yon__eyebrow">Pusulamız</p>
            <h2 className="yon__title" id="yon-title">
              Logomuzdaki yıldız, sadece bir şekil değil; <em>eğitimdeki pusulamız.</em>
            </h2>

            <div className="yon__dirs" aria-live="polite">
              {COMPASS.map((t, i) => (
                <div key={t} className={`yon__dir ${!end && active === i ? 'is-on' : ''}`} aria-hidden={end || active !== i}>
                  <span className="yon__dn">{pad(i + 1)} <i>/ 08</i></span>
                  <h3 className="yon__dt">{t}</h3>
                  <p className="yon__dd">{DESC[i]}</p>
                </div>
              ))}
              <div className={`yon__dir yon__dir--end ${end ? 'is-on' : ''}`} aria-hidden={!end}>
                <span className="yon__dn">Tarabya Yıldız Koleji</span>
                <h3 className="yon__dt">Her yönüyle geleceğe hazır bir nesil yetiştiriyoruz.</h3>
                <Link to="/okul#pusula" className="more more--light" tabIndex={end ? 0 : -1}>
                  <span>Pusulamızı keşfedin</span> <Arrow />
                </Link>
              </div>
            </div>
          </div>

          <div className="yon__dial">
            <span className="yon__lubber" aria-hidden="true" />
            <div className="yon__rose" style={{ transform: `rotate(${end ? 0 : -active * 45}deg)` }}>
              <span className="yon__ring" aria-hidden="true" />
              <span className="yon__ring yon__ring--in" aria-hidden="true" />
              {COMPASS.map((t, i) => (
                <button
                  key={t}
                  type="button"
                  className={`yon__tick ${end || active === i ? 'is-on' : ''} ${i < active || end ? 'is-past' : ''}`}
                  style={{ '--a': `${i * 45}deg` }}
                  onClick={() => goTo(i)}
                  aria-label={`${i + 1}. yön: ${t}`}
                  tabIndex={phase === 'quote' ? -1 : 0}
                >
                  <span style={{ transform: `rotate(${end ? 0 : active * 45}deg)` }}>{i + 1}</span>
                </button>
              ))}
              <StarMark size={300} className="yon__star" />
            </div>
          </div>
        </div>
      </div>

      {/* Ekran okuyucular ve arama motorları için düz içerik */}
      <ol className="sr-only">
        {COMPASS.map((t, i) => <li key={t}>{t}: {DESC[i]}</li>)}
      </ol>
    </section>
  )
}
