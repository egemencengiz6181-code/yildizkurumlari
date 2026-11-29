import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { Logo, LogoDefs, StarMark } from './Brand'
import { useReveal } from './motion'
import { BRAND, COURSES, NAV, SCHOOL } from '../data/site'
import { Arrow, Instagram, Phone } from './Icons'
import Seo from './Seo'

function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  return (
    <>
      <header className={`header ${scrolled ? 'header--solid' : ''} ${open ? 'header--open' : ''}`}>
        <div className="header__util">
          <div className="container header__util-in">
            <span>{BRAND.heritage}</span>
            <span className="header__util-r">
              <a href={`tel:${BRAND.phoneHref}`}><Phone width={12} height={12} /> {BRAND.phone}</a>
              <a href={BRAND.instagram} target="_blank" rel="noreferrer"><Instagram width={12} height={12} /> Instagram</a>
              <Link to="/iletisim#on-kayit">2026–2027 Ön Kayıt</Link>
            </span>
          </div>
        </div>
        <div className="header__bar container">
          <nav className="header__nav header__nav--left" aria-label="Ana menü">
            {NAV.slice(1, 4).map((n) => (
              <NavLink key={n.to} to={n.to} className="header__link">
                {n.label}
              </NavLink>
            ))}
          </nav>
          <Link to="/" className="header__logo" aria-label="Yıldız Eğitim Kurumları ana sayfa">
            <Logo />
          </Link>
          <div className="header__right">
            <nav className="header__nav" aria-label="Diğer sayfalar">
              {NAV.slice(4).map((n) => (
                <NavLink key={n.to} to={n.to} className="header__link">
                  {n.label}
                </NavLink>
              ))}
            </nav>
            <Link to="/iletisim#on-kayit" className="btn btn--gold btn--sm header__cta">
              Ön Kayıt
            </Link>
            <button
              className="burger"
              aria-label={open ? 'Menüyü kapat' : 'Menüyü aç'}
              aria-expanded={open}
              onClick={() => setOpen((o) => !o)}
            >
              <span className="burger__label">{open ? 'Kapat' : 'Menü'}</span>
              <span className="burger__lines"><i /><i /></span>
            </button>
          </div>
        </div>
      </header>

      <div className={`menu ${open ? 'is-open' : ''}`} aria-hidden={!open}>
        <StarMark size={720} className="menu__star" />
        <div className="container menu__inner">
          <nav className="menu__nav">
            {NAV.map((n, i) => (
              <NavLink key={n.to} to={n.to} end className="menu__link" style={{ transitionDelay: `${100 + i * 50}ms` }} tabIndex={open ? undefined : -1}>
                <span className="menu__num">0{i + 1}</span>
                <span className="menu__label">{n.label}</span>
              </NavLink>
            ))}
          </nav>
          <div className="menu__side">
            <p className="eyebrow eyebrow--light">Okul</p>
            <Link to="/okul" className="menu__sub" tabIndex={open ? undefined : -1}>{SCHOOL.name}</Link>
            <p className="eyebrow eyebrow--light menu__gap">Kurs Şubeleri</p>
            {COURSES.map((c) => (
              <Link key={c.slug} to={`/kurslar/${c.slug}`} className="menu__sub" tabIndex={open ? undefined : -1}>
                {c.district} <small>{c.county}</small>
              </Link>
            ))}
            <a href={`tel:${BRAND.phoneHref}`} className="menu__phone" tabIndex={open ? undefined : -1}>{BRAND.phone}</a>
          </div>
        </div>
      </div>
    </>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__lead">
        <div className="footer__brand">
          <Logo stacked />
        </div>
        <div className="footer__invite">
          <p className="footer__motto">{BRAND.motto}.</p>
          <Link to="/iletisim#on-kayit" className="btn btn--gold">2026–2027 Ön Kayıt <Arrow /></Link>
        </div>
      </div>

      <div className="container footer__cols">
        <div>
          <p className="footer__h">Okul</p>
          <Link to="/okul" className="footer__name">{SCHOOL.name}</Link>
          <div className="footer__levels">
            {SCHOOL.levels.map((l) => (
              <Link key={l.key} to={`/okul#${l.key}`}>{l.title}</Link>
            ))}
          </div>
          <p className="footer__addr">{SCHOOL.address}</p>
          {SCHOOL.phones.map((p) => (
            <a key={p.href} href={`tel:${p.href}`} className="footer__tel">{p.label}</a>
          ))}
        </div>
        <div className="footer__courses">
          <p className="footer__h">Tarabya Yıldız Kurs</p>
          {COURSES.map((c) => (
            <div key={c.slug} className="footer__course">
              <Link to={`/kurslar/${c.slug}`} className="footer__name">{c.district} <small>{c.county}</small></Link>
              <a href={`tel:${c.phones[0].href}`} className="footer__tel">{c.phones[0].label}</a>
            </div>
          ))}
        </div>
        <div>
          <p className="footer__h">Keşfet</p>
          {NAV.map((n) => (
            <Link key={n.to} to={n.to} className="footer__link">{n.label}</Link>
          ))}
          <a href={BRAND.instagram} target="_blank" rel="noreferrer" className="footer__link footer__ig">
            <Instagram /> Instagram
          </a>
        </div>
      </div>

      <div className="container footer__bottom">
        <span>© {new Date().getFullYear()} {BRAND.name}. Tüm hakları saklıdır.</span>
        <span className="footer__ted">
          <img src="/img/logo/ted.png" alt="" /> Tarabya Yıldız Schools, TED Akreditasyon ve Danışmanlık (TED AD) kapsamındadır.
        </span>
      </div>
    </footer>
  )
}

const WhatsApp = (p) => (
  <svg viewBox="0 0 24 24" width={18} height={18} fill="currentColor" aria-hidden="true" {...p}>
    <path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.4-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.1 4.9 4.3.7.3 1.2.5 1.7.6.7.2 1.3.2 1.8.1.6-.1 1.7-.7 1.9-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.6-.3M12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4c-1-1.6-1.5-3.4-1.5-5.2C2.2 6.6 6.6 2.2 12 2.2c2.6 0 5.1 1 6.9 2.9 1.8 1.8 2.9 4.3 2.9 6.9 0 5.4-4.4 9.8-9.8 9.8M20.4 3.6C18.2 1.3 15.2 0 12 0 5.5 0 .1 5.3.1 11.9c0 2.1.5 4.1 1.6 5.9L0 24l6.3-1.7c1.7.9 3.7 1.4 5.7 1.4 6.5 0 11.9-5.3 11.9-11.9 0-3.2-1.2-6.2-3.5-8.2" />
  </svg>
)

function FloatingCall() {
  return (
    <a className="fab" href={`https://wa.me/${BRAND.whatsapp}`} target="_blank" rel="noreferrer" aria-label="WhatsApp ile yazın">
      <WhatsApp width={20} height={20} />
    </a>
  )
}

/** Mobilde ekranın altında sabit: Ara · WhatsApp · Ön Kayıt. Kurs sayfasında o kursun numarası aranır. */
function MobileBar() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const course = COURSES.find((c) => pathname === `/kurslar/${c.slug}`)
  const phone = course ? course.phones[0].href : BRAND.phoneHref

  const enroll = (e) => {
    e.preventDefault()
    const el = document.getElementById('on-kayit')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
    else navigate('/iletisim#on-kayit')
  }

  return (
    <nav className="mbar" aria-label="Hızlı iletişim">
      <a href={`tel:${phone}`} className="mbar__item">
        <Phone width={16} height={16} /> Ara
      </a>
      <a href={`https://wa.me/${BRAND.whatsapp}`} target="_blank" rel="noreferrer" className="mbar__item">
        <WhatsApp width={16} height={16} /> WhatsApp
      </a>
      <a href="/iletisim#on-kayit" onClick={enroll} className="mbar__item mbar__item--gold">
        Ön Kayıt <Arrow width={15} height={15} />
      </a>
    </nav>
  )
}

export default function Layout() {
  const { pathname, hash } = useLocation()
  useReveal()

  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash)
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 60)
        return
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])

  return (
    <>
      <Seo />
      <LogoDefs />
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
      <FloatingCall />
      <MobileBar />
    </>
  )
}

/** İç sayfa başlığı: solda lacivert metin paneli, sağda fotoğraf. */
export function PageHero({ eyebrow, title, lead, image, children }) {
  return (
    <section className="phero">
      <div className="phero__panel">
        <div className="phero__inner">
          <nav className="phero__crumbs" aria-label="Konum">
            <Link to="/">Ana Sayfa</Link>
            <span>/</span>
            <span>{eyebrow}</span>
          </nav>
          <h1 className="phero__title">{title}</h1>
          <span className="phero__rule" aria-hidden="true" />
          {lead && <p className="phero__lead">{lead}</p>}
          {children}
        </div>
        <StarMark size={420} className="phero__star" />
      </div>
      {image && (
        <div className="phero__media">
          <img className="phero__bg" src={image} alt="" fetchPriority="high" />
        </div>
      )}
    </section>
  )
}

export function MoreLink({ to, children, light = false }) {
  return (
    <Link to={to} className={`more ${light ? 'more--light' : ''}`}>
      <span>{children}</span> <Arrow />
    </Link>
  )
}
