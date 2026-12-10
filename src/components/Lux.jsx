import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Arrow, ArrowUpRight } from './Icons'
import { COURSE_IMG, COURSES, SCHOOL } from '../data/site'
import { BRANCH_CATALOG } from '../data/catalogContent'
import Img from './Img'

const pad = (n) => String(n).padStart(2, '0')

/* Paralaks: [data-parallax] öğeleri kaydırmayla hafifçe kayar. */
export function useParallax(dep) {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const els = [...document.querySelectorAll('[data-parallax]')]
    let raf = 0
    const run = () => {
      raf = 0
      const vh = window.innerHeight
      for (const el of els) {
        const r = el.parentElement.getBoundingClientRect()
        if (r.bottom < -200 || r.top > vh + 200) continue
        const k = parseFloat(el.dataset.parallax) || 0.12
        const off = (r.top + r.height / 2 - vh / 2) * -k
        el.style.transform = `translate3d(0, ${off.toFixed(1)}px, 0) scale(1.12)`
      }
    }
    const on = () => { if (!raf) raf = requestAnimationFrame(run) }
    run()
    window.addEventListener('scroll', on, { passive: true })
    window.addEventListener('resize', on)
    return () => {
      window.removeEventListener('scroll', on)
      window.removeEventListener('resize', on)
      cancelAnimationFrame(raf)
    }
  }, [dep])
}

/* Satır satır maskeli başlık: her satır alttan kayarak gelir. */
export function Lines({ lines, as: Tag = 'span', className = '' }) {
  return (
    <Tag className={`lines ${className}`}>
      {lines.map((l, i) => (
        <span className="lines__row" key={i}>
          <span className="lines__in" style={{ '--i': i }}>{l}</span>
        </span>
      ))}
    </Tag>
  )
}

/* ── Kampüs hayatı: kenardan kenara kareler ─────────────────── */
const LIFE = [
  ['/img/okul/yuzme.jpg', 'Yarı olimpik yüzme havuzu', 'Spor'],
  ['/img/okul/laboratuvar.jpg', 'Fen laboratuvarı', 'Bilim'],
  ['/img/okul/sanat.jpg', 'Sanat atölyesi', 'Sanat'],
  ['/img/okul/satranc.jpg', 'Satranç kulübü', 'Kulüpler'],
  ['/img/kurs/kutuphane.jpg', 'Baykuş Kütüphanesi', 'Kurs'],
  ['/img/okul/bilisim.jpg', 'Bilişim dersi', 'Teknoloji'],
]

export function CampusLife() {
  return (
    <section className="life2">
      <div className="container school__head">
        <p className="mani__kicker" data-reveal>Kampüslerimizden</p>
        <h2 className="caps-title" data-reveal="lines">
          <Lines lines={['Sınıfın', <em key="e">ötesinde.</em>]} />
        </h2>
        <p className="school__intro" data-reveal>Spordan sanata, laboratuvardan kütüphaneye; öğrencilerimizin gününü dolduran alanlar.</p>
      </div>
      <div className="life2__grid">
        {LIFE.map(([src, alt, tag], i) => (
          <figure key={src} className="life2__item" data-reveal="img" style={{ '--d': `${(i % 3) * 120}ms` }}>
            <Img src={src} alt={alt} loading="lazy" />
            <figcaption><small>{tag}</small>{alt}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}

/* ── 9. Program bulucu ─────────────────────────────────────────── */
const GRADES = [
  { key: 'oo', label: 'Okul Öncesi', n: -1 },
  { key: 'g1', label: '1', n: 1 },
  { key: 'g2', label: '2', n: 2 },
  { key: 'g3', label: '3', n: 3 },
  { key: 'g4', label: '4', n: 4 },
  { key: 'g5', label: '5', n: 5 },
  { key: 'g6', label: '6', n: 6 },
  { key: 'g7', label: '7', n: 7 },
  { key: 'g8', label: '8 · LGS', n: 8 },
  { key: 'g9', label: '9', n: 9 },
  { key: 'g10', label: '10', n: 10 },
  { key: 'g11', label: '11', n: 11 },
  { key: 'g12', label: '12 · YKS', n: 12 },
  { key: 'mz', label: 'Mezun', n: 13 },
  { key: 'al', label: 'Açık Lise', n: 14 },
]

// Katalogdaki şube kapsamları (s.34) ve okul kademeleri.
const COVERAGE = {
  tarabya: (n) => (n >= 5 && n <= 13),
  sirinevler: (n) => (n >= 4 && n <= 14),
  sefakoy: (n) => (n >= 1 && n <= 13),
  halkali: (n) => (n >= 5 && n <= 8),
  mimaroba: (n) => (n >= 6 && n <= 14),
}
const SCHOOL_LEVEL = (n) => (n === -1 ? 'okul-oncesi' : n >= 1 && n <= 4 ? 'ilkokul' : n >= 5 && n <= 8 ? 'ortaokul' : null)

export function Finder() {
  const [g, setG] = useState(GRADES[8])
  const level = SCHOOL_LEVEL(g.n)
  const schoolLevel = SCHOOL.levels.find((l) => l.key === level)
  const branches = COURSES.filter((c) => COVERAGE[c.slug](g.n))
  const count = branches.length + (schoolLevel ? 1 : 0)

  return (
    <section className="finder" id="program-bulucu">
      <div className="container">
        <div className="finder__head" data-reveal>
          <div>
            <p className="eyebrow">Program Bulucu</p>
            <h2 className="shead__title">Öğrenciniz kaçıncı sınıfta?</h2>
          </div>
          <p className="finder__lead">Sınıfı seçin; okulumuzda ve beş kurs şubemizde size uygun seçenekleri görün.</p>
        </div>

        <div className="finder__grades" role="radiogroup" aria-label="Sınıf seçin" data-reveal>
          {GRADES.map((x) => (
            <button
              key={x.key}
              role="radio"
              aria-checked={g.key === x.key}
              className={`finder__grade ${g.key === x.key ? 'is-on' : ''} ${x.n < 1 || x.n > 12 ? 'finder__grade--wide' : ''}`}
              onClick={() => setG(x)}
            >
              {x.label}
            </button>
          ))}
        </div>

        <div className="finder__result" key={g.key}>
          <p className="finder__count"><b>{pad(count)}</b> seçenek · {g.n >= 1 && g.n <= 12 ? `${g.n}. Sınıf` : g.label}</p>
          <div className="finder__cards">
            {schoolLevel && (
              <Link to={`/okul#${schoolLevel.key}`} className="fcard fcard--school">
                <span className="fcard__img"><Img src="/img/okul/logo-duvar.jpg" alt="" loading="lazy" /></span>
                <span className="fcard__body">
                  <span className="fcard__tag">Okul · {schoolLevel.title}</span>
                  <span className="fcard__name">{SCHOOL.name}</span>
                  <span className="fcard__meta">TED AD kapsamında · Sarıyer</span>
                  <span className="fcard__go">İncele <ArrowUpRight /></span>
                </span>
              </Link>
            )}
            {branches.map((c) => (
              <Link key={c.slug} to={`/kurslar/${c.slug}`} className="fcard">
                <span className="fcard__img"><Img src={COURSE_IMG[c.slug]} alt="" loading="lazy" /></span>
                <span className="fcard__body">
                  <span className="fcard__tag">Kurs · {c.focus}</span>
                  <span className="fcard__name">{c.district}</span>
                  <span className="fcard__meta">{BRANCH_CATALOG[c.slug].scope} · {c.county}</span>
                  <span className="fcard__go">Şubeye git <ArrowUpRight /></span>
                </span>
              </Link>
            ))}
          </div>
          <Link to="/kurslar#programlar" className="more finder__more"><span>Kademelere göre programları inceleyin</span> <Arrow /></Link>
        </div>
      </div>
    </section>
  )
}


