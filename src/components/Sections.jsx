import { useState } from 'react'
import { Link } from 'react-router-dom'
import { StarMark } from './Brand'
import { Counter } from './motion'
import { Arrow, ArrowUpRight } from './Icons'
import { BRAND, COURSE_IMG, COURSE_METHOD, COURSES, SCHOOL, STATS, TED, TESTIMONIALS } from '../data/site'
import { COURSE_JOURNEY } from '../data/courseFaq'
import { COURSE_LIFE, COURSE_WEEK, LEVEL_PROGRAMS, TRIAL_CLUB } from '../data/catalogContent'
import Img from './Img'
import { trackLead } from '../tracking'

const pad = (n) => String(n).padStart(2, '0')

export function SectionHead({ eyebrow, title, lead, light = false, align = 'left' }) {
  return (
    <div className={`shead shead--${align} ${light ? 'shead--light' : ''}`} data-reveal>
      <p className={`eyebrow ${light ? 'eyebrow--light' : ''}`}>{eyebrow}</p>
      <h2 className="shead__title">{title}</h2>
      {lead && <p className="shead__lead">{lead}</p>}
    </div>
  )
}

/** Başlıklı kısa metin blokları (katalog içerikleri için). */
export function Notes({ items, cols = 2, light = false, numbered = true }) {
  return (
    <div className={`notes notes--${cols} ${light ? 'notes--light' : ''}`}>
      {items.map((it, i) => (
        <article key={it.title} className="note" data-reveal style={{ '--d': `${(i % cols) * 90}ms` }}>
          {numbered && <span className="note__n">{pad(i + 1)}</span>}
          <h3 className="note__title">{it.title}</h3>
          <p className="note__text">{it.text}</p>
        </article>
      ))}
    </div>
  )
}

/* ── Manifesto ──────────────────────────────────────── */
export function Manifesto() {
  const pillars = [
    {
      n: 'I',
      title: 'Öğretmen kökenli yönetim',
      text: 'Yönetim kurulumuzun tamamı, kariyerine kara tahtanın önünde başlamış eğitimcilerden oluşur. Kararlarımızı sınıfı bilen insanlar verir.',
    },
    {
      n: 'II',
      title: 'Tek odak: öğrenci',
      text: 'Kadromuzu, zamanımızı ve yatırımımızı öğrencinin gelişimine ayırırız. Ölçme-değerlendirmeden rehberliğe her süreç, eğitimcilerin uzmanlığıyla tasarlanır.',
    },
    {
      n: 'III',
      title: 'Yarım asırlık birikim',
      text: 'Nesiller yetiştiren sınav disiplinimiz ile TED’in 98 yıllık eğitim geleneği bugün tek çatı altında: Yıldız.',
    },
  ]
  return (
    <section className="manifesto">
      <div className="container">
        <div className="manifesto__top">
          <p className="eyebrow" data-reveal>Manifesto</p>
          <h2 className="manifesto__quote" data-reveal>
            Sınıftan <em>geldik.</em>
            <br />
            Eğitimle <em>büyüyoruz.</em>
          </h2>
        </div>
        <div className="manifesto__grid">
          {pillars.map((p, i) => (
            <article key={p.n} className="pillar" data-reveal style={{ '--d': `${i * 120}ms` }}>
              <span className="pillar__n">{p.n}</span>
              <h3 className="pillar__title">{p.title}</h3>
              <p className="pillar__text">{p.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── Rakamlar ─────────────────────────────────────────── */
export function Stats({ dark = false }) {
  return (
    <section className={`stats ${dark ? 'stats--dark' : ''}`}>
      <div className="container stats__grid">
        {STATS.map((s, i) => (
          <Link key={s.label} to={s.to} className="stat" data-reveal style={{ '--d': `${i * 100}ms` }}>
            <span className="stat__value">
              <Counter to={s.value} suffix={s.suffix} />
            </span>
            <span className="stat__label">{s.label}</span>
            <span className="stat__note">{s.note} <ArrowUpRight width={14} height={14} /></span>
          </Link>
        ))}
      </div>
    </section>
  )
}

/* ── İki dünya: Okul & Kurslar ───────────────────────── */
export function TwoWorlds() {
  return (
    <section className="worlds">
      <div className="container">
        <SectionHead
          align="center"
          eyebrow="Tek Çatı, İki Dünya"
          title={<>Bir okul. Beş kurs.<br /><em>Tek bir eğitim anlayışı.</em></>}
        />
        <div className="worlds__grid">
          <Link to="/okul" className="world" data-reveal>
            <div className="world__media">
              <Img src="/img/okul/lobi.jpg" alt="Tarabya Yıldız Schools giriş lobisi" loading="lazy" />
            </div>
            <div className="world__body">
              <span className="world__tag">Okul · TED AD</span>
              <h3 className="world__title">Tarabya Yıldız Schools</h3>
              <p className="world__text">Okul öncesi, ilkokul ve ortaokul. TED Akreditasyon ve Danışmanlık (TED AD) kapsamında, Boğaz’ın kıyısında çift dilli eğitim.</p>
              <span className="world__cta">Okulu keşfedin <Arrow /></span>
            </div>
          </Link>
          <Link to="/kurslar" className="world" data-reveal style={{ '--d': '140ms' }}>
            <div className="world__media">
              <Img src="/img/kurs/etut-salonu.jpg" alt="Yıldız kursu etüt salonu" loading="lazy" />
            </div>
            <div className="world__body">
              <span className="world__tag">Kurslar · LGS & YKS</span>
              <h3 className="world__title">Tarabya Yıldız Kurs</h3>
              <p className="world__text">Tarabya, Şirinevler, Sefaköy, Halkalı ve Mimaroba. Nesiller yetiştiren sınav disiplini, şimdi yapay zekâ destekli analizle daha da güçlü.</p>
              <span className="world__cta">Kursları keşfedin <Arrow /></span>
            </div>
          </Link>
        </div>
      </div>
    </section>
  )
}

/* ── Pusula: logodaki yıldızın sekiz kolu ───────────── */
export const COMPASS = [
  'Akademik Kadro',
  'Yabancı Dil Yeterliliği',
  'Sanat ve Spor',
  'Teknoloji ile Öğrenme',
  'Kişisel Gelişim ve Psikolojik Destek',
  'Uluslararası Eğitim Vizyonu',
  'Etik ve Evrensel Değerler',
  'Güvenli ve İnovatif Kampüs',
]

export function Compass({ link = true }) {
  const [active, setActive] = useState(0)
  // Afişteki yerleşim: tekler sağda, çiftler solda.
  const left = [1, 3, 5, 7]
  const right = [0, 2, 4, 6]
  const item = (i) => (
    <li key={i}>
      <button
        type="button"
        className={`compass__item ${active === i ? 'is-on' : ''}`}
        onMouseEnter={() => setActive(i)}
        onFocus={() => setActive(i)}
        onClick={() => setActive(i)}
      >
        <span className="compass__n">{i + 1}</span>
        <span className="compass__label">{COMPASS[i]}</span>
      </button>
    </li>
  )
  return (
    <section className="compass" id="pusula">
      <div className="container">
        <div className="compass__head" data-reveal>
          <p className="eyebrow eyebrow--light">Pusulamız</p>
          <h2 className="compass__title">
            Logomuzdaki yıldız, sadece bir şekil değil, <em>eğitimdeki pusulamız.</em>
          </h2>
        </div>

        <div className="compass__stage" data-reveal>
          <ol className="compass__col compass__col--left">{left.map(item)}</ol>
          <div className="compass__dial" aria-hidden="true">
            <span className="compass__ring" />
            <span className="compass__ring compass__ring--2" />
            <div className="compass__star" style={{ transform: `rotate(${active * 45}deg)` }}>
              <StarMark size={360} />
            </div>
            <span className="compass__current">{pad(active + 1)}</span>
          </div>
          <ol className="compass__col compass__col--right">{right.map(item)}</ol>
        </div>

        <div className="compass__foot" data-reveal>
          <p className="compass__text">
            Logomuzdaki sekiz kollu yıldızın her kolu, eğitim anlayışımızın bir yönünü gösterir. Akademik
            başarıdan değerlere, kampüsten dünyaya açılan vizyona kadar her yönüyle geleceğe hazır bir nesil yetiştiriyoruz.
          </p>
          <p className="compass__sign">
            Tarabya Yıldız Koleji
            <strong>Her yönüyle geleceğe hazır bir nesil yetiştiriyoruz.</strong>
          </p>
          {link && (
            <Link to="/okul" className="more more--light">
              <span>Tarabya Yıldız Schools’u keşfedin</span> <Arrow />
            </Link>
          )}
        </div>
      </div>
    </section>
  )
}

/* ── TED AD ───────────────────────────────────────────── */
export function TedBlock({ full = false }) {
  return (
    <section className="ted" id="ted">
      <div className="container">
        <div className="ted__head">
          <div data-reveal>
            <p className="eyebrow">TED Akreditasyon ve Danışmanlık</p>
            <h2 className="ted__title">
              98 yıllık bir geleneğin <em>güvencesiyle.</em>
            </h2>
          </div>
          <div className="ted__intro" data-reveal style={{ '--d': '120ms' }}>
            <Img src="/img/logo/ted.png" alt="Türk Eğitim Derneği" className="ted__logo" />
            <p>{TED.intro}</p>
          </div>
        </div>

        <ol className="ted__steps">
          {TED.steps.map((s, i) => (
            <li key={s.title} className="ted__step" data-reveal style={{ '--d': `${i * 110}ms` }}>
              <span className="ted__stepn">{pad(i + 1)}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>

        {full && (
          <div className="ted__grid">
            {TED.items.map((t, i) => (
              <div key={t.title} className="ted__item" data-reveal style={{ '--d': `${(i % 3) * 100}ms` }}>
                <h4>{t.title}</h4>
                <p>{t.text}</p>
              </div>
            ))}
          </div>
        )}

        <div className="ted__partners" data-reveal>
          <span>TED ailesi</span>
          <a href="https://www.ted.org.tr" target="_blank" rel="noreferrer" aria-label="Türk Eğitim Derneği">
            <Img src="/img/logo/ted.png" alt="Türk Eğitim Derneği" />
          </a>
          <a href="https://tedmem.org" target="_blank" rel="noreferrer" aria-label="TEDMEM">
            <Img src="/img/logo/tedmem.png" alt="TEDMEM" className="ted__wide" />
          </a>
        </div>
      </div>
    </section>
  )
}

/* ── Kurs listesi (editoryal tablo) ──────────────────── */
export function CourseIndex() {
  return (
    <ul className="cindex">
      {COURSES.map((c, i) => (
        <li key={c.slug} data-reveal style={{ '--d': `${i * 80}ms` }}>
          <Link to={`/kurslar/${c.slug}`} className="crow">
            <span className="crow__n">{pad(i + 1)}</span>
            <span className="crow__name">
              {c.district}
              <small>{c.county}</small>
            </span>
            <span className="crow__focus">{c.focus}</span>
            <span className="crow__grades">{c.grades}</span>
            <span className="crow__go"><Arrow /></span>
            <span className="crow__peek" aria-hidden="true">
              <Img src={COURSE_IMG[c.slug]} alt="" loading="lazy" />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  )
}

/* ── Yıldız metodu ────────────────────────────────────── */
export function Method() {
  return (
    <div className="method">
      {COURSE_METHOD.map((m, i) => (
        <div key={m.title} className="method__item" data-reveal style={{ '--d': `${(i % 3) * 100}ms` }}>
          <span className="method__n">{pad(i + 1)}</span>
          <h3>{m.title}</h3>
          <p>{m.text}</p>
        </div>
      ))}
    </div>
  )
}

/* ── Kayıt yolculuğu ──────────────────────────────────── */
export function Journey() {
  return (
    <ol className="journey">
      {COURSE_JOURNEY.map((j, i) => (
        <li key={j.title} className="journey__step" data-reveal style={{ '--d': `${i * 100}ms` }}>
          <span className="journey__n">{pad(i + 1)}</span>
          <h3>{j.title}</h3>
          <p>{j.text}</p>
        </li>
      ))}
    </ol>
  )
}

/* ── Kademelere göre programlar (katalog) ─────────────── */
export function LevelPrograms() {
  const [active, setActive] = useState(0)
  const l = LEVEL_PROGRAMS[active]
  return (
    <div className="levels">
      <div className="levels__nav" role="tablist" aria-label="Kademeler">
        {LEVEL_PROGRAMS.map((x, i) => (
          <button
            key={x.key}
            role="tab"
            aria-selected={i === active}
            className={`levels__tab ${i === active ? 'is-on' : ''}`}
            onClick={() => setActive(i)}
          >
            <span className="levels__grade">{x.grades}</span>
            <span className="levels__name">{x.title}</span>
          </button>
        ))}
      </div>

      <div className="levels__panel" key={l.key}>
        <div className="levels__intro">
          <figure className="levels__media">
            <Img src={l.image} alt={l.title} loading="lazy" />
          </figure>
          <div className="levels__lead">
            <p className="eyebrow">{l.sub}</p>
            <h3 className="levels__title">{l.title}</h3>
            <p>{l.lead}</p>
          </div>
        </div>

        <div className={`levels__items levels__items--${Math.min(l.items.length, 4)}`}>
          {l.items.map((it, i) => (
            <div key={it.title} className="levels__item">
              <span className="note__n">{pad(i + 1)}</span>
              <h4>{it.title}</h4>
              <p>{it.text}</p>
            </div>
          ))}
        </div>

        {l.tips && (
          <div className="levels__tips">
            {l.tips.map(([t, d]) => (
              <div key={t} className="tip">
                <span className="tip__label">{t}</span>
                <p>{d}</p>
              </div>
            ))}
          </div>
        )}

        {l.story && (
          <div className="atelier">
            <div className="atelier__head">
              <p className="eyebrow">Atölye</p>
              <h4 className="atelier__title">{l.story.title}</h4>
              <p>{l.story.lead}</p>
            </div>
            <div className="atelier__grid">
              <blockquote className="atelier__story">
                <span className="atelier__label">Örnek öykü</span>
                {l.story.text}
              </blockquote>
              <div className="atelier__trace">
                <span className="atelier__label">{l.story.traceTitle}</span>
                <p>{l.story.trace}</p>
              </div>
            </div>
            <div className="atelier__prompts">
              {l.story.prompts.map(([t, q]) => (
                <div key={t} className="prompt">
                  <span>{t}</span>
                  <p>{q}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {l.homework && (
          <div className="atelier atelier--split">
            <div className="atelier__head">
              <p className="eyebrow">Hafta içi beş gün</p>
              <h4 className="atelier__title">{l.homework.title}</h4>
              <p>{l.homework.lead}</p>
            </div>
            <Notes items={l.homework.items} cols={3} />
          </div>
        )}

        {l.math && (
          <div className="mathcard">
            <div className="mathcard__body">
              <p className="eyebrow">Atölye</p>
              <h4 className="atelier__title">{l.math.title}</h4>
              <p className="mathcard__lead">{l.math.lead}</p>
              {l.math.items.map((it) => (
                <div key={it.title} className="mathcard__step">
                  <h5>{it.title}</h5>
                  <p>{it.text}</p>
                </div>
              ))}
            </div>
            <div className="mathcard__visual" aria-hidden="true">
              {[0, 1, 2].map((k) => (
                <span key={k} className="plate"><i /><i /></span>
              ))}
              <strong>{l.math.formula}</strong>
              <small>{l.math.caption}</small>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

/* ── Kurs yaşamı (katalog) ───────────────────────────── */
export function CourseWeek() {
  return (
    <div className="week">
      <div className="week__steps">
        {COURSE_WEEK.steps.map((s, i) => (
          <figure key={s.title} className="week__step" data-reveal style={{ '--d': `${i * 110}ms` }}>
            <div className="week__media">
              <Img src={s.image} alt={s.title} loading="lazy" />
              <span className="week__tag">{pad(i + 1)} · {s.title}</span>
            </div>
            <figcaption>{s.text}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  )
}

export function TrialClub() {
  return (
    <div className="club">
      <div className="club__head" data-reveal>
        <p className="eyebrow eyebrow--light">{TRIAL_CLUB.title}</p>
        <h3 className="club__title">{TRIAL_CLUB.lead}</h3>
      </div>
      <ol className="club__steps">
        {TRIAL_CLUB.steps.map((s, i) => (
          <li key={s.title} className="club__step" data-reveal style={{ '--d': `${i * 110}ms` }}>
            <span className="club__n">{pad(i + 1)}</span>
            <h4>{s.title}</h4>
            <p>{s.text}</p>
          </li>
        ))}
      </ol>
    </div>
  )
}

export function CourseLife() {
  return (
    <div className="life">
      {COURSE_LIFE.map((b, i) => (
        <article key={b.key} className={`life__row ${i % 2 ? 'life__row--alt' : ''}`} id={b.key}>
          <figure className="life__media" data-reveal>
            <Img src={b.image} alt={b.title} loading="lazy" />
          </figure>
          <div className="life__body" data-reveal style={{ '--d': '100ms' }}>
            <span className="life__n">{pad(i + 1)} / {pad(COURSE_LIFE.length)}</span>
            <h3 className="life__title">{b.title}</h3>
            <p className="life__lead">{b.lead}</p>
            <div className="life__items">
              {b.items.map((it) => (
                <div key={it.title} className="life__item">
                  <h4>{it.title}</h4>
                  <p>{it.text}</p>
                </div>
              ))}
            </div>
          </div>
        </article>
      ))}
    </div>
  )
}

/* ── Yorumlar ────────────────────────────────────────── */
export function Testimonials({ items = TESTIMONIALS, title = 'Onların başarısı, bizim motivasyonumuz' }) {
  const [i, setI] = useState(0)
  const t = items[i]
  return (
    <section className="voices">
      <div className="container voices__inner">
        <p className="eyebrow" data-reveal>{title}</p>
        <StarMark size={28} className="voices__star" />
        <blockquote key={i} className="voices__quote">
          {t.quote}
        </blockquote>
        <div className="voices__meta">
          <div className="voices__who">
            <strong>{t.name}</strong>
            <span>{t.role || t.result}</span>
          </div>
          {items.length > 1 && (
            <div className="voices__nav">
              <button onClick={() => setI((i - 1 + items.length) % items.length)} aria-label="Önceki yorum">
                <Arrow style={{ transform: 'scaleX(-1)' }} />
              </button>
              <span>{pad(i + 1)} / {pad(items.length)}</span>
              <button onClick={() => setI((i + 1) % items.length)} aria-label="Sonraki yorum">
                <Arrow />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

/* ── Galeri (editoryal mozaik) ───────────────────────── */
const GALLERY = [
  ['/img/okul/bahce-giris.jpg', 'Tarabya Yıldız Schools bahçe girişi'],
  ['/img/okul/satranc.jpg', 'Satranç kulübü'],
  ['/img/okul/logo-duvar.jpg', 'Okul lobisi'],
  ['/img/okul/bilisim.jpg', 'Bilişim dersi'],
  ['/img/kurs/etut-salonu.jpg', 'Kurs etüt salonu'],
  ['/img/okul/laboratuvar.jpg', 'Fen laboratuvarı'],
  ['/img/okul/ilkokul-sinif.jpg', 'İlkokul sınıfı'],
  ['/img/kurs/sinif.jpg', 'Kurs sınıfı'],
  ['/img/okul/ogrenciler.jpg', 'Öğrencilerimiz'],
]

export function Gallery() {
  return (
    <section className="gallery" aria-label="Kampüslerimizden kareler">
      <div className="container">
        <div className="gallery__head" data-reveal>
          <p className="eyebrow">Kampüslerimizden</p>
          <h2 className="shead__title">Kareler.</h2>
        </div>
        <div className="gallery__grid">
          {GALLERY.map(([src, alt], k) => (
            <figure key={src} className={`gallery__item gallery__item--${k + 1}`} data-reveal style={{ '--d': `${(k % 3) * 80}ms` }}>
              <Img src={src} alt={alt} loading="lazy" />
              <figcaption>{alt}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── Ön kayıt formu ──────────────────────────────────── */
export function EnrollForm({ defaultUnit = '' }) {
  const [sent, setSent] = useState(false)
  const units = [SCHOOL.name, ...COURSES.map((c) => c.name)]

  const submit = (e) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const msg = [
      'Merhaba, ön kayıt / bilgi almak istiyorum.',
      `Ad Soyad: ${f.get('name')}`,
      `Telefon: ${f.get('phone')}`,
      `Kurum: ${f.get('unit')}`,
      `Kademe / Sınıf: ${f.get('grade')}`,
      f.get('note') ? `Not: ${f.get('note')}` : '',
    ]
      .filter(Boolean)
      .join('\n')
    trackLead({ kurum: f.get('unit'), phone: f.get('phone'), email: f.get('email') })
    window.open(`https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener')
    setSent(true)
  }

  return (
    <form className="enroll" onSubmit={submit}>
      {sent ? (
        <div className="enroll__done">
          <StarMark size={48} />
          <h3>Talebiniz alındı.</h3>
          <p>Eğitim danışmanlarımız en kısa sürede sizinle iletişime geçecek.</p>
          <button type="button" className="btn btn--line" onClick={() => setSent(false)}>Yeni talep</button>
        </div>
      ) : (
        <>
          <ol className="enroll__steps" aria-label="Kayıt süreci">
            <li className="is-on"><b>01</b> Ön kayıt</li>
            <li><b>02</b> Görüşme</li>
            <li><b>03</b> Kesin kayıt</li>
          </ol>
          <div className="enroll__row">
            <label className="field">
              <span>Ad Soyad</span>
              <input name="name" required autoComplete="name" placeholder="Veli veya öğrenci adı" />
            </label>
            <label className="field">
              <span>Telefon</span>
              <input name="phone" required type="tel" autoComplete="tel" placeholder="05xx xxx xx xx" />
            </label>
          </div>
          <div className="enroll__row">
            <label className="field">
              <span>Kurum</span>
              <select name="unit" defaultValue={defaultUnit || units[0]}>
                {units.map((u) => <option key={u}>{u}</option>)}
              </select>
            </label>
            <label className="field">
              <span>Kademe / Sınıf</span>
              <select name="grade" defaultValue="8. Sınıf (LGS)">
                {['Okul Öncesi', 'İlkokul (1–4)', '5. Sınıf', '6. Sınıf', '7. Sınıf', '8. Sınıf (LGS)', '9. Sınıf', '10. Sınıf', '11. Sınıf', '12. Sınıf (YKS)', 'Mezun', 'Açık Lise'].map((g) => (
                  <option key={g}>{g}</option>
                ))}
              </select>
            </label>
          </div>
          <label className="field">
            <span>Mesajınız (isteğe bağlı)</span>
            <textarea name="note" rows="3" placeholder="Merak ettiklerinizi yazın" />
          </label>
          <div className="enroll__foot">
            <p className="enroll__kvkk">Bu form bir ön kayıt talebidir; kesin kayıt, eğitim danışmanımızla yapacağınız görüşmenin ardından tamamlanır. Gönder’e tıkladığınızda talebiniz WhatsApp üzerinden iletilir.</p>
            <button className="btn btn--ink" type="submit">
              Ön Kayıt Talebi Gönder <Arrow />
            </button>
          </div>
        </>
      )}
    </form>
  )
}

export function EnrollSection({ defaultUnit }) {
  return (
    <section className="cta" id="on-kayit">
      <div className="cta__media" aria-hidden="true">
        <Img src="/img/okul/tarabya-bogaz.jpg" alt="" loading="lazy" />
      </div>
      <div className="container cta__grid">
        <div className="cta__text" data-reveal>
          <p className="eyebrow eyebrow--light">2026 – 2027 Ön Kayıt</p>
          <h2 className="cta__title">
            Başlamaya <em>hazır mısınız?</em>
          </h2>
          <p className="cta__lead">
            Okul ya da kurs; hangi kapıdan girerseniz girin, karşınızda aynı özen olacak. Formu doldurun, eğitim danışmanlarımız sizi arasın.
          </p>
          <div className="cta__lines">
            <a href={`tel:${BRAND.phoneHref}`}><small>Tarabya Yıldız Schools</small>{BRAND.phone}</a>
            <a href={`tel:${COURSES[0].phones[0].href}`}><small>Tarabya Yıldız Kurs</small>{COURSES[0].phones[0].label}</a>
          </div>
        </div>
        <div data-reveal style={{ '--d': '120ms' }}>
          <EnrollForm defaultUnit={defaultUnit} />
        </div>
      </div>
    </section>
  )
}

