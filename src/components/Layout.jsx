import { Suspense, useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { Logo, LogoDefs, StarMark } from './Brand'
import { useReveal } from './motion'
import { BRAND, COURSES, NAV, SCHOOL } from '../data/site'
import { Arrow, Instagram, Phone } from './Icons'
import Seo from './Seo'
import { Lines, useParallax } from './Lux'
import Img from './Img'
import { POSTS } from '../data/blogMeta'

const MENU_IMG = ['/img/okul/tarabya-bogaz.jpg', '/img/okul/ogretmen.jpg', '/img/okul/lobi.jpg', '/img/kurs/etut-salonu.jpg', '/img/kurs/konferans.jpg', '/img/kurs/kutuphane.jpg', '/img/okul/bahce-giris.jpg']

function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [hover, setHover] = useState(0)
  const [opened, setOpened] = useState(false) // menü görselleri ilk açılışta yüklenir
  const { pathname } = useLocation()
  useEffect(() => {
    if (open) setOpened(true)
  }, [open])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  // Bulunulan sayfanın linkine dokunulduğunda da (rota değişmese bile) menü kapansın.
  const closeOnLink = (e) => {
    if (e.target.closest('a')) setOpen(false)
  }

  return (
    <>
      <header className={`header ${scrolled ? 'header--solid' : ''} ${open ? 'header--open' : ''}`}>
        <div className="header__bar container">
          <button
            className="burger"
            aria-label={open ? 'Menüyü kapat' : 'Menüyü aç'}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <span className="burger__lines"><i /><i /></span>
            <span className="burger__label">{open ? 'Kapat' : 'Menü'}</span>
          </button>
          <Link to="/" className="header__logo" aria-label="Tarabya Yıldız Eğitim Kurumları ana sayfa">
            <Logo />
          </Link>
          <div className="header__right">
            <a href={`tel:${BRAND.phoneHref}`} className="header__tel"><Phone width={13} height={13} /> {BRAND.phone}</a>
            <Link to="/iletisim#on-kayit" className="header__enroll">
              <span>Ön Kayıt</span>
            </Link>
          </div>
        </div>
      </header>

      <div className={`menu ${open ? 'is-open' : ''}`} aria-hidden={!open} onClick={closeOnLink}>
        <div className="menu__media" aria-hidden="true">
          {opened &&
            MENU_IMG.map((src, i) => (
              <Img key={src} src={src} alt="" className={i === hover ? 'is-on' : ''} />
            ))}
        </div>
        <div className="container menu__inner">
          <nav className="menu__nav">
            {NAV.map((n, i) => (
              <NavLink key={n.to} to={n.to} end className="menu__link" style={{ transitionDelay: `${100 + i * 50}ms` }} tabIndex={open ? undefined : -1} onMouseEnter={() => setHover(i)} onFocus={() => setHover(i)}>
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
        <StarMark size={34} className="footer__star" />
        <p className="footer__k">2026–2027 Eğitim-Öğretim Yılı</p>
        <p className="footer__motto">{BRAND.motto}.</p>
        <p className="footer__note">Okul ya da kurs; hangi kapıdan girerseniz girin, karşınızda aynı özen olacak.</p>
        <Link to="/iletisim#on-kayit" className="footer__cta"><span>Ön kayıt oluşturun</span> <Arrow /></Link>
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
          <p className="footer__h footer__h--gap">Blog</p>
          {POSTS.slice(0, 4).map((p) => (
            <Link key={p.slug} to={`/blog/${p.slug}`} className="footer__link footer__post">{p.seoTitle}</Link>
          ))}
          <a href={BRAND.instagram} target="_blank" rel="noreferrer" className="footer__link footer__ig">
            <Instagram /> Instagram
          </a>
        </div>
      </div>

      <div className="container footer__brandrow">
        <Logo stacked />
      </div>

      <div className="container footer__bottom">
        <span>© {new Date().getFullYear()} {BRAND.name}. Tüm hakları saklıdır.</span>
        <span className="footer__ted">
          <Img src="/img/logo/ted.png" alt="" /> Tarabya Yıldız Schools, TED Akreditasyon ve Danışmanlık (TED AD) kapsamındadır.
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

/** Sayfa içeriği her yüklendiğinde (bölünmüş sayfa kodu dahil) animasyon ve kaydırma ayarları. */
function PageEffects() {
  const { pathname, hash } = useLocation()
  useReveal()
  useParallax(pathname)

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

  return null
}

export default function Layout() {
  return (
    <>
      <Seo />
      <LogoDefs />
      <Header />
      <main>
        <Suspense fallback={<div className="page-loading" aria-busy="true" />}>
          <Outlet />
          <PageEffects />
        </Suspense>
      </main>
      <Footer />
      <FloatingCall />
      <MobileBar />
    </>
  )
}

/** İç sayfa başlığı: tam ekran sinematik görsel, ortada büyük harf başlık. */
export function PageHero({ eyebrow, title, lead, image, crumbs = [], article = false, children }) {
  return (
    <section className={article ? 'ph ph--article' : 'ph'}>
      {image && (
        <div className="ph__media" aria-hidden="true">
          <Img src={image} alt="" fetchPriority="high" data-parallax="0.12" />
        </div>
      )}
      <span className="ph__shade" />
      <div className="ph__in">
        <nav className="ph__crumbs" aria-label="Konum">
          <Link to="/">Ana Sayfa</Link>
          {crumbs.map((c) => (
            <span key={c.to} className="ph__crumb">
              <span>·</span> <Link to={c.to}>{c.label}</Link>
            </span>
          ))}
          <span>·</span>
          <span>{eyebrow}</span>
        </nav>
        <h1 className="ph__title"><Lines lines={[title]} /></h1>
        <span className="ph__rule" aria-hidden="true" />
        {lead && <p className="ph__lead">{lead}</p>}
        {children && <div className="ph__extra">{children}</div>}
      </div>
      <span className="ph__scroll" aria-hidden="true"><i /></span>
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
