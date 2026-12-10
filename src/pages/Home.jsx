import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { StarMark } from '../components/Brand'
import { Arrow, ArrowUpRight } from '../components/Icons'
import { MoreLink } from '../components/Layout'
import { Lines } from '../components/Lux'
import { BRAND, COURSE_IMG, COURSES, SCHOOL, TED } from '../data/site'
import { BRANCH_CATALOG } from '../data/catalogContent'
import Img from '../components/Img'
import CompassStory from '../components/CompassStory'

const pad = (n) => String(n).padStart(2, '0')

/* ── 0. Açılış perdesi (sayfa ilk yüklendiğinde bir kez) ───────── */
let introPlayed = false
function Intro() {
  const [show] = useState(() => !introPlayed)
  useEffect(() => { introPlayed = true }, [])
  if (!show) return null
  return (
    <div className="intro" aria-hidden="true">
      <div className="intro__in">
        <StarMark size={64} className="intro__star" />
        <span className="intro__name">Tarabya Yıldız</span>
        <span className="intro__sub">Eğitim Kurumları</span>
        <span className="intro__motto">{BRAND.motto}</span>
      </div>
    </div>
  )
}

/* ── 1. Açılış: tam ekran sinematik geçiş + altta Okul | Kurs ─── */
const SLIDES = [
  ['/img/okul/tarabya-bogaz.jpg', 'Tarabya · Boğaz’ın kıyısında'],
  ['/img/okul/ortaokul-ders.jpg', 'Tarabya Yıldız Schools'],
  ['/img/kurs/konferans.jpg', 'Seminer ve buluşmalar'],
  ['/img/kurs/etut-salonu.jpg', 'Tarabya Yıldız Kurs'],
]

function Hero() {
  const [i, setI] = useState(0)
  // İlk görsel hemen yüklenir; diğerleri sayfa açıldıktan sonra (hız: yalnızca LCP görseli kritik yolda).
  const [more, setMore] = useState(false)
  useEffect(() => {
    const m = setTimeout(() => setMore(true), 2500)
    const t = setInterval(() => setI((x) => (x + 1) % SLIDES.length), 6500)
    return () => { clearTimeout(m); clearInterval(t) }
  }, [])
  return (
    <section className="hero6">
      <div className="hero6__media" aria-hidden="true">
        {SLIDES.map(([src], k) =>
          k === 0 || more ? (
            <Img key={src} src={src} alt="" className={k === i ? 'is-on' : ''} fetchPriority={k === 0 ? 'high' : 'low'} loading={k === 0 ? 'eager' : 'lazy'} />
          ) : null,
        )}
      </div>
      <span className="hero6__shade" />

      <div className="hero6__center">
        <span className="hero6__kicker">Hoş geldiniz</span>
        <h1 className="hero6__title">
          <Lines lines={['Yıldız', 'Eğitim Kurumları']} />
        </h1>
        <span className="hero6__rule" />
        <p className="hero6__sub">{BRAND.heritage} · Tarabya’dan İstanbul’un dört bir yanına</p>
      </div>

      <ol className="hero6__dots" aria-label="Görseller">
        {SLIDES.map(([, cap], k) => (
          <li key={cap}>
            <button className={k === i ? 'is-on' : ''} onClick={() => { setMore(true); setI(k) }} aria-label={cap}>
              <span>{pad(k + 1)}</span>
            </button>
          </li>
        ))}
      </ol>
      <p className="hero6__caption" key={i}>{SLIDES[i][1]}</p>

      <nav className="hero6__doors" aria-label="Kurumlarımız">
        <Link to="/okul" className="door">
          <span className="door__k">Okul · TED AD</span>
          <span className="door__t">Tarabya Yıldız <em>Schools</em></span>
          <span className="door__m">Okul öncesi · İlkokul · Ortaokul</span>
          <span className="door__go"><Arrow /></span>
        </Link>
        <Link to="/kurslar" className="door">
          <span className="door__k">Kurs · LGS & YKS</span>
          <span className="door__t">Tarabya Yıldız <em>Kurs</em></span>
          <span className="door__m">Tarabya · Şirinevler · Sefaköy · Halkalı · Mimaroba</span>
          <span className="door__go"><Arrow /></span>
        </Link>
      </nav>
    </section>
  )
}

/* ── 2. Manifesto: merkezde büyük söz ──────────────────────────── */
function Manifest() {
  const pillars = [
    ['Öğretmen kökenli yönetim', 'Yönetim kurulumuzun tamamı, kariyerine kara tahtanın önünde başlamış eğitimcilerden oluşur. Kararlarımızı sınıfı bilen insanlar verir.'],
    ['Tek odak: öğrenci', 'Kadromuzu, zamanımızı ve yatırımımızı öğrencinin gelişimine ayırırız. Ölçme-değerlendirmeden rehberliğe her süreç, eğitimcilerin uzmanlığıyla tasarlanır.'],
    ['Yarım asırlık birikim', 'Nesiller yetiştiren sınav disiplinimiz ile TED’in 98 yıllık eğitim geleneği bugün tek çatı altında: Yıldız.'],
  ]
  return (
    <section className="mani" id="manifesto">
      <div className="container mani__head">
        <StarMark size={28} className="mani__star" />
        <p className="mani__kicker" data-reveal>{BRAND.heritage}</p>
        <h2 className="mani__quote" data-reveal="lines">
          <Lines lines={['Sınıftan geldik.', <em key="e">Eğitimle büyüyoruz.</em>]} />
        </h2>
        <p className="mani__text" data-reveal>
          Yarım asırdır sınıflarda nesiller yetiştiren, kurduğu sistem ve öğrencisine duyduğu güvenle efsaneleşen
          eğitim anlayışımız; bugün aynı tutku ve yeni nesil araçlarla Yıldız Eğitim Kurumları çatısı altında
          büyümeye devam ediyor. Okulumuzda TED’in akademik güvencesi, kurslarımızda güçlü ölçme-değerlendirme sistemimiz.
          İkisinin ortak paydası tek: öğrencinin kendi yıldızını bulması.
        </p>
        <div data-reveal><MoreLink to="/hakkimizda">Hikâyemizi okuyun</MoreLink></div>
      </div>

      <div className="mani__gallery">
        <figure className="mani__fig mani__fig--a" data-reveal="img">
          <Img data-parallax="0.08" src="/img/okul/ogrenciler-koridor.jpg" alt="Öğrencilerimiz" loading="lazy" />
        </figure>
        <figure className="mani__fig mani__fig--b" data-reveal="img" style={{ '--d': '200ms' }}>
          <Img data-parallax="0.14" src="/img/okul/ogretmen.jpg" alt="Öğretmenimiz sınıfta" loading="lazy" />
        </figure>
      </div>

      <ol className="container mani__pillars">
        {pillars.map(([t, d], i) => (
          <li key={t} data-reveal style={{ '--d': `${i * 120}ms` }}>
            <span>{['I', 'II', 'III'][i]}</span>
            <h3>{t}</h3>
            <p>{d}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

/* ── 4. Okul: kenardan kenara kademe kareleri ──────────────────── */
const LEVEL_IMG = { 'okul-oncesi': '/img/okul/anasinifi.jpg', ilkokul: '/img/okul/ilkokul-sinif.jpg', ortaokul: '/img/okul/ortaokul-ders.jpg' }

function School() {
  return (
    <section className="school">
      <div className="container school__head">
        <p className="mani__kicker" data-reveal>Okul · TED Akreditasyon ve Danışmanlık</p>
        <h2 className="caps-title" data-reveal="lines">
          <Lines lines={['Tarabya Yıldız', 'Schools']} />
        </h2>
        <p className="school__intro" data-reveal>{SCHOOL.intro}</p>
      </div>

      <div className="tiles">
        {SCHOOL.levels.map((l, i) => (
          <Link key={l.key} to={`/okul#${l.key}`} className="tile" data-reveal="img" style={{ '--d': `${i * 140}ms` }}>
            <Img src={LEVEL_IMG[l.key]} alt={l.title} loading="lazy" />
            <span className="tile__shade" />
            <span className="tile__body">
              <span className="tile__kicker" lang="en">{l.en}</span>
              <span className="tile__title">{l.title}</span>
              <span className="tile__points">{l.points.join(' · ')}</span>
              <span className="tile__link">Keşfedin</span>
            </span>
          </Link>
        ))}
      </div>

      <div className="container school__ted" data-reveal>
        <Img src="/img/logo/ted.png" alt="Türk Eğitim Derneği" />
        <p><strong>98 yıllık bir geleneğin güvencesiyle.</strong> {TED.intro}</p>
        <MoreLink to="/okul#ted">TED AD</MoreLink>
      </div>
    </section>
  )
}

/* ── 5. Kurs: tam ekran paralaks bant ──────────────────────────── */
function CourseBand() {
  return (
    <section className="band">
      <Img className="band__img" data-parallax="0.18" src="/img/kurs/lise-sinif.jpg" alt="" loading="lazy" />
      <span className="band__shade" />
      <div className="container band__in">
        <p className="band__kicker" data-reveal>Tarabya Yıldız Kurs · 5 Şube</p>
        <h2 className="caps-title caps-title--light" data-reveal="lines">
          <Lines lines={['İstanbul’un dört bir yanında,', <em key="e">aynı disiplin.</em>]} />
        </h2>
        <div data-reveal><MoreLink to="/kurslar" light>Tüm kurslar</MoreLink></div>
      </div>
    </section>
  )
}

/* ── 6. Şubeler: yatay kayan şerit ─────────────────────────────── */
function Branches() {
  const track = useRef(null)
  const [p, setP] = useState(0)
  const onScroll = () => {
    const t = track.current
    if (!t) return
    const max = t.scrollWidth - t.clientWidth
    setP(max > 0 ? t.scrollLeft / max : 0)
  }
  const go = (dir) => {
    const t = track.current
    const card = t?.querySelector('.slide')
    if (t && card) t.scrollBy({ left: dir * (card.offsetWidth + 32), behavior: 'smooth' })
  }
  return (
    <section className="rail">
      <div className="container rail__head" data-reveal>
        <div>
          <p className="mani__kicker">Şubelerimiz</p>
          <h2 className="rail__title">Size en yakın <em>Yıldız.</em></h2>
        </div>
        <div className="rail__nav">
          <button onClick={() => go(-1)} aria-label="Önceki şube"><Arrow style={{ transform: 'scaleX(-1)' }} /></button>
          <button onClick={() => go(1)} aria-label="Sonraki şube"><Arrow /></button>
        </div>
      </div>
      <div className="rail__track" ref={track} onScroll={onScroll}>
        {COURSES.map((c, i) => (
          <Link key={c.slug} to={`/kurslar/${c.slug}`} className="slide" data-reveal style={{ '--d': `${i * 110}ms` }}>
            <span className="slide__img"><Img src={COURSE_IMG[c.slug]} alt={c.name} loading="lazy" /></span>
            <span className="slide__n">{pad(i + 1)} — {c.county}</span>
            <span className="slide__name">{c.district}</span>
            <span className="slide__meta">{c.focus} · {BRANCH_CATALOG[c.slug].scope}</span>
            <span className="slide__go">Şubeye git <ArrowUpRight /></span>
          </Link>
        ))}
      </div>
      <div className="container">
        <span className="rail__bar"><i style={{ transform: `scaleX(${0.2 + p * 0.8})` }} /></span>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <div className={`home ${introPlayed ? '' : 'home--intro'}`}>
      <Intro />
      <Hero />
      <CompassStory />
      <Manifest />
      <School />
      <CourseBand />
      <Branches />
    </div>
  )
}
