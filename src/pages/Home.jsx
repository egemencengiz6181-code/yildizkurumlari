import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Logo, StarMark } from '../components/Brand'
import { Arrow, ArrowUpRight, Phone } from '../components/Icons'
import { MoreLink } from '../components/Layout'
import { Compass, EnrollSection, SectionHead, Testimonials } from '../components/Sections'
import { BRAND, COURSE_IMG, COURSE_METHOD, COURSES, SCHOOL, STATS, TED } from '../data/site'
import { BRANCH_CATALOG } from '../data/catalogContent'
import { MODEL_STEPS } from '../data/modelContent'

const pad = (n) => String(n).padStart(2, '0')

/* ── 1. Açılış: Okul | Kurs ikiye bölünmüş ekran ───────────────── */
function SplitHero() {
  const [side, setSide] = useState(null)
  return (
    <section className={`gate ${side ? `gate--${side}` : ''}`} onMouseLeave={() => setSide(null)}>
      <Link to="/okul" className="gate__panel gate__panel--school" onMouseEnter={() => setSide('school')} onFocus={() => setSide('school')}>
        <img src="/img/okul/lobi.jpg" alt="Tarabya Yıldız Schools lobisi" fetchPriority="high" />
        <span className="gate__shade" />
        <span className="gate__body">
          <span className="gate__kicker">Okul · TED AD</span>
          <span className="gate__title">Tarabya Yıldız<br />{" "}<em>Schools</em></span>
          <span className="gate__text">Okul öncesi, ilkokul ve ortaokul. TED Akreditasyon ve Danışmanlık kapsamında, Boğaz’ın kıyısında çift dilli eğitim.</span>
          <span className="gate__levels">
            {SCHOOL.levels.map((l) => <span key={l.key}>{l.title}</span>)}
          </span>
          <span className="gate__cta">Okulu keşfedin <Arrow /></span>
        </span>
      </Link>

      <Link to="/kurslar" className="gate__panel gate__panel--course" onMouseEnter={() => setSide('course')} onFocus={() => setSide('course')}>
        <img src="/img/kurs/etut-salonu.jpg" alt="Tarabya Yıldız Kurs etüt salonu" />
        <span className="gate__shade" />
        <span className="gate__body">
          <span className="gate__kicker">Kurs · LGS & YKS</span>
          <span className="gate__title">Tarabya Yıldız<br />{" "}<em>Kurs</em></span>
          <span className="gate__text">Tarabya, Şirinevler, Sefaköy, Halkalı ve Mimaroba. Nesiller yetiştiren sınav disiplini, yapay zekâ destekli analizle.</span>
          <span className="gate__levels">
            {COURSES.map((c) => <span key={c.slug}>{c.district}</span>)}
          </span>
          <span className="gate__cta">Kursları keşfedin <Arrow /></span>
        </span>
      </Link>

    </section>
  )
}

/* ── 2. Program bulucu ─────────────────────────────────────────── */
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

function Finder() {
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
                <span className="fcard__img"><img src="/img/okul/logo-duvar.jpg" alt="" loading="lazy" /></span>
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
                <span className="fcard__img"><img src={COURSE_IMG[c.slug]} alt="" loading="lazy" /></span>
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

/* ── 3. Karşılama: kurucu sözü + manifesto ─────────────────────── */
function Welcome() {
  const pillars = [
    ['Öğretmen kökenli yönetim', 'Yönetim kurulumuzun tamamı, kariyerine kara tahtanın önünde başlamış eğitimcilerden oluşur. Kararlarımızı sınıfı bilen insanlar verir.'],
    ['Tek odak: öğrenci', 'Kadromuzu, zamanımızı ve yatırımımızı öğrencinin gelişimine ayırırız. Ölçme-değerlendirmeden rehberliğe her süreç, eğitimcilerin uzmanlığıyla tasarlanır.'],
    ['Yarım asırlık birikim', 'Nesiller yetiştiren sınav disiplinimiz ile TED’in 98 yıllık eğitim geleneği bugün tek çatı altında: Yıldız.'],
  ]
  return (
    <section className="welcome">
      <div className="container welcome__grid">
        <div className="welcome__media" data-reveal>
          <img className="welcome__img1" src="/img/okul/ogrenciler-koridor.jpg" alt="Öğrencilerimiz" loading="lazy" />
          <img className="welcome__img2" src="/img/okul/ogretmen.jpg" alt="Öğretmenimiz sınıfta" loading="lazy" />
          <span className="welcome__badge"><b>50</b>yıllık<br />birikim</span>
        </div>
        <div className="welcome__body">
          <p className="eyebrow" data-reveal>Hoş Geldiniz</p>
          <h2 className="welcome__quote" data-reveal>
            Sınıftan <em>geldik.</em> Eğitimle <em>büyüyoruz.</em>
          </h2>
          <p className="welcome__text" data-reveal>
            Yarım asırdır sınıflarda nesiller yetiştiren, kurduğu sistem ve öğrencisine duyduğu güvenle efsaneleşen
            eğitim anlayışımız; bugün aynı tutku ve yeni nesil araçlarla Yıldız Eğitim Kurumları çatısı altında
            büyümeye devam ediyor. Okulumuzda TED’in akademik güvencesi, kurslarımızda güçlü ölçme-değerlendirme sistemimiz.
            İkisinin ortak paydası tek: öğrencinin kendi yıldızını bulması.
          </p>
          <ol className="welcome__pillars">
            {pillars.map(([t, d], i) => (
              <li key={t} data-reveal style={{ '--d': `${i * 100}ms` }}>
                <span>{['I', 'II', 'III'][i]}</span>
                <div>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </div>
              </li>
            ))}
          </ol>
          <div data-reveal>
            <MoreLink to="/hakkimizda">Hikâyemizi okuyun</MoreLink>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ── 4. Rakamlar ───────────────────────────────────────────────── */
function Numbers() {
  return (
    <section className="numbers">
      <StarMark size={760} className="numbers__star" />
      <div className="container numbers__grid">
        {STATS.map((s, i) => (
          <Link key={s.label} to={s.to} className="numbers__item" data-reveal style={{ '--d': `${i * 90}ms` }}>
            <b>{s.value}</b>
            <span>{s.label}</span>
            <small>{s.note}</small>
          </Link>
        ))}
      </div>
    </section>
  )
}

/* ── 5. Okul vitrini ───────────────────────────────────────────── */
const LEVEL_IMG = { 'okul-oncesi': '/img/okul/anasinifi.jpg', ilkokul: '/img/okul/ilkokul-sinif.jpg', ortaokul: '/img/okul/ortaokul-ders.jpg' }

function SchoolShowcase() {
  return (
    <section className="showcase">
      <div className="container">
        <div className="showcase__head">
          <div data-reveal>
            <p className="eyebrow">Okul · TED Akreditasyon ve Danışmanlık</p>
            <h2 className="shead__title">Tarabya Yıldız <em>Schools</em></h2>
          </div>
          <div className="showcase__intro" data-reveal>
            <img src="/img/logo/tarabya-schools-navy.png" alt="Tarabya Yıldız Schools" className="showcase__logo" />
            <p>{SCHOOL.intro}</p>
          </div>
        </div>

        <div className="showcase__levels">
          {SCHOOL.levels.map((l, i) => (
            <Link key={l.key} to={`/okul#${l.key}`} className="lcard" data-reveal style={{ '--d': `${i * 110}ms` }}>
              <span className="lcard__img"><img src={LEVEL_IMG[l.key]} alt={l.title} loading="lazy" /></span>
              <span className="lcard__n">{pad(i + 1)}</span>
              <span className="lcard__en" lang="en">{l.en}</span>
              <span className="lcard__name">{l.title}</span>
              <span className="lcard__points">
                {l.points.map((p) => <span key={p}>{p}</span>)}
              </span>
              <span className="lcard__go">Kademeyi incele <Arrow /></span>
            </Link>
          ))}
        </div>

        <div className="showcase__ted" data-reveal>
          <img src="/img/logo/ted.png" alt="Türk Eğitim Derneği" />
          <p>
            <strong>98 yıllık bir geleneğin güvencesiyle.</strong> {TED.intro}
          </p>
          <Link to="/okul#ted" className="more"><span>TED AD</span> <Arrow /></Link>
        </div>
      </div>
    </section>
  )
}

/* ── 6. Kurs vitrini: şubeler + başarı modeli ──────────────────── */
function CourseShowcase() {
  const [active, setActive] = useState(0)
  const c = COURSES[active]
  return (
    <section className="branches">
      <div className="container">
        <div className="branches__head" data-reveal>
          <div>
            <p className="eyebrow eyebrow--light">Tarabya Yıldız Kurs · 5 Şube</p>
            <h2 className="shead__title">İstanbul’un dört bir yanında, <em>aynı disiplin.</em></h2>
          </div>
          <MoreLink to="/kurslar" light>Tüm kurslar</MoreLink>
        </div>

        <div className="branches__stage" data-reveal>
          <ul className="branches__list">
            {COURSES.map((x, i) => (
              <li key={x.slug}>
                <button
                  className={`branches__tab ${i === active ? 'is-on' : ''}`}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                >
                  <span className="branches__n">{pad(i + 1)}</span>
                  <span className="branches__name">{x.district}</span>
                  <span className="branches__county">{x.county}</span>
                </button>
              </li>
            ))}
          </ul>
          <Link to={`/kurslar/${c.slug}`} className="branches__card" key={c.slug}>
            <span className="branches__img"><img src={COURSE_IMG[c.slug]} alt={c.name} loading="lazy" /></span>
            <span className="branches__info">
              <span className="branches__focus">{c.focus} · {c.grades}</span>
              <span className="branches__title">{c.name}</span>
              <span className="branches__blurb">{c.blurb}</span>
              <span className="branches__hl">
                {c.highlights.map((h) => <span key={h}><StarMark size={10} /> {h}</span>)}
              </span>
              <span className="branches__foot">
                <span><Phone width={13} height={13} /> {c.phones[0].label}</span>
                <span className="branches__go">Şubeye git <Arrow /></span>
              </span>
            </span>
          </Link>
        </div>

        <div className="ribbon" data-reveal>
          <div className="ribbon__head">
            <p className="eyebrow eyebrow--light">Yıldız Başarı Modeli</p>
            <p className="ribbon__lead">Öğrenciyi tanımaktan üniversite tercihine sekiz adım.</p>
            <MoreLink to="/basari-modeli" light>Modeli inceleyin</MoreLink>
          </div>
          <ol className="ribbon__steps">
            {MODEL_STEPS.map((s, i) => (
              <li key={s.slug}>
                <Link to={`/basari-modeli#${s.slug}`}>
                  <span>{pad(i + 1)}</span>
                  <b>{s.name.replace('Yıldız ', '')}</b>
                  <small>{s.when}</small>
                </Link>
              </li>
            ))}
          </ol>
        </div>

        <div className="pledges">
          {COURSE_METHOD.map((m, i) => (
            <div key={m.title} className="pledge" data-reveal style={{ '--d': `${(i % 3) * 90}ms` }}>
              <h3>{m.title}</h3>
              <p>{m.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── 7. Kampüs hayatı mozaiği ─────────────────────────────────── */
const LIFE = [
  ['/img/okul/yuzme.jpg', 'Yarı olimpik yüzme havuzu', 'Spor'],
  ['/img/okul/laboratuvar.jpg', 'Fen laboratuvarı', 'Bilim'],
  ['/img/okul/sanat.jpg', 'Sanat atölyesi', 'Sanat'],
  ['/img/okul/satranc.jpg', 'Satranç kulübü', 'Kulüpler'],
  ['/img/kurs/kutuphane.jpg', 'Baykuş Kütüphanesi', 'Kurs'],
  ['/img/okul/bilisim.jpg', 'Bilişim dersi', 'Teknoloji'],
]

function CampusLife() {
  return (
    <section className="campus">
      <div className="container">
        <SectionHead align="center" eyebrow="Kampüslerimizden" title={<>Sınıfın <em>ötesinde.</em></>} lead="Spordan sanata, laboratuvardan kütüphaneye; öğrencilerimizin gününü dolduran alanlar." />
        <div className="campus__grid">
          {LIFE.map(([src, alt, tag], i) => (
            <figure key={src} className={`campus__item campus__item--${i + 1}`} data-reveal style={{ '--d': `${(i % 3) * 90}ms` }}>
              <img src={src} alt={alt} loading="lazy" />
              <figcaption><small>{tag}</small>{alt}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── 8. Ziyaret şeridi ─────────────────────────────────────────── */
function Visit() {
  return (
    <section className="visitband">
      <div className="container visitband__grid">
        <div className="visitband__logo" data-reveal>
          <Logo stacked />
        </div>
        <div className="visitband__cols">
          <div data-reveal>
            <p className="eyebrow">Okulu ziyaret edin</p>
            <p className="visitband__addr">{SCHOOL.address}</p>
            <a href={`tel:${SCHOOL.phones[0].href}`} className="visitband__tel">{SCHOOL.phones[0].label}</a>
          </div>
          <div data-reveal style={{ '--d': '100ms' }}>
            <p className="eyebrow">Size en yakın kurs</p>
            <ul className="visitband__list">
              {COURSES.map((c) => (
                <li key={c.slug}>
                  <Link to={`/kurslar/${c.slug}`}>{c.district}</Link>
                  <a href={`tel:${c.phones[0].href}`}>{c.phones[0].label}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <SplitHero />
      <Finder />
      <Welcome />
      <Numbers />
      <SchoolShowcase />
      <CourseShowcase />
      <CampusLife />
      <Compass />
      <Testimonials />
      <Visit />
      <EnrollSection />
    </>
  )
}
