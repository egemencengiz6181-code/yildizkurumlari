/**
 * Sayfa bazlı SEO: başlık, açıklama, paylaşım görseli ve JSON-LD yapılandırılmış veri.
 * Hem tarayıcıda (Seo bileşeni) hem build sırasında (prerender) kullanılır.
 */
import { BRAND, COURSES, SCHOOL } from './data/site'
import { SCHOOL_FAQ } from './data/schoolFaq'
import { COURSE_FAQ } from './data/courseFaq'
import { POSTS } from './data/blogMeta'

export const SITE_NAME = 'Yıldız Eğitim Kurumları'
const DEFAULT_IMAGE = '/img/okul/tarabya-bogaz.jpg'

const COURSE_IMAGE = {
  tarabya: '/img/kurs/etut-salonu.jpg',
  sirinevler: '/img/kurs/sirinevler-bina.jpg',
  sefakoy: '/img/kurs/bireysel.jpg',
  halkali: '/img/kurs/sinif.jpg',
  mimaroba: '/img/kurs/lise-sinif.jpg',
}

/** Prerender edilecek tüm rotalar (sitemap de buradan üretilir). */
export const ROUTES = [
  '/',
  '/hakkimizda',
  '/okul',
  '/kurslar',
  ...COURSES.map((c) => `/kurslar/${c.slug}`),
  '/basari-modeli',
  '/blog',
  ...POSTS.map((p) => `/blog/${p.slug}`),
  '/iletisim',
]

/** "LGS & YKS" → "LGS ve YKS" (başlıklarda doğal yazım) */
const focusText = (f) => f.replace(' & ', ' ve ')
const LOGO = '/apple-touch-icon.png'

/** Meta açıklamayı ~158 karakterde kelime sınırından keser. */
const clip = (t, n = 158) => (t.length <= n ? t : t.slice(0, t.lastIndexOf(' ', n - 1)).replace(/[,.;:\s]+$/, '') + '…')

const abs = (origin, path) => (origin ? origin.replace(/\/$/, '') + path : path)

function address(street, locality) {
  return {
    '@type': 'PostalAddress',
    streetAddress: street,
    addressLocality: locality,
    addressRegion: 'İstanbul',
    addressCountry: 'TR',
  }
}

function organization(origin) {
  return {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    '@id': abs(origin, '/#organization'),
    name: SITE_NAME,
    alternateName: 'Yıldız Eğitim',
    slogan: BRAND.motto,
    description: `${BRAND.heritage}. Tarabya Yıldız Schools (TED AD) ve İstanbul’da beş LGS & YKS hazırlık kursu.`,
    url: abs(origin, '/'),
    logo: { '@type': 'ImageObject', url: abs(origin, LOGO), width: 180, height: 180 },
    image: abs(origin, DEFAULT_IMAGE),
    telephone: BRAND.phoneHref,
    address: address('Ferahevler Mahallesi Nuri Paşa Caddesi No:113/1', 'Sarıyer'),
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: BRAND.phoneHref,
      contactType: 'customer service',
      areaServed: 'TR',
      availableLanguage: ['Turkish', 'English'],
    },
    areaServed: ['Sarıyer', 'Bahçelievler', 'Küçükçekmece', 'Büyükçekmece', 'İstanbul'].map((name) => ({ '@type': 'City', name })),
    knowsAbout: ['LGS hazırlık', 'YKS hazırlık', 'TYT', 'AYT', 'Özel okul', 'Çift dilli eğitim', 'Rehberlik'],
    sameAs: [BRAND.instagram, BRAND.youtube],
    subOrganization: [
      { '@id': abs(origin, '/okul#school') },
      ...COURSES.map((c) => ({ '@id': abs(origin, `/kurslar/${c.slug}#course`) })),
    ],
  }
}

function website(origin) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': abs(origin, '/#website'),
    name: SITE_NAME,
    alternateName: ['Yıldız Eğitim', 'Tarabya Yıldız Kurs', 'Tarabya Yıldız Schools'],
    url: abs(origin, '/'),
    inLanguage: 'tr-TR',
    publisher: { '@id': abs(origin, '/#organization') },
  }
}

function breadcrumb(origin, items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [{ name: 'Ana Sayfa', path: '/' }, ...items].map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: abs(origin, it.path),
    })),
  }
}

function schoolLd(origin) {
  return {
    '@context': 'https://schema.org',
    '@type': ['School', 'EducationalOrganization'],
    '@id': abs(origin, '/okul#school'),
    name: SCHOOL.name,
    alternateName: SCHOOL.legal,
    description: SCHOOL.intro,
    url: abs(origin, '/okul'),
    image: abs(origin, '/img/okul/bina.jpg'),
    telephone: SCHOOL.phones.map((p) => p.href),
    address: address('Ferahevler Mahallesi Nuri Paşa Caddesi No:113/1', 'Sarıyer'),
    hasMap: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(SCHOOL.address),
    areaServed: ['Tarabya', 'Sarıyer', 'İstinye', 'Yeniköy', 'Kireçburnu', 'Büyükdere'].map((name) => ({ '@type': 'Place', name })),
    sameAs: [SCHOOL.instagram],
    parentOrganization: { '@id': abs(origin, '/#organization') },
    memberOf: { '@type': 'Organization', name: 'Türk Eğitim Derneği (TED)', url: 'https://www.ted.org.tr' },
  }
}

function courseLd(origin, c) {
  const street = c.address.replace(/,\s*[^,]*\/\s*İstanbul$/, '')
  return {
    '@context': 'https://schema.org',
    '@type': ['EducationalOrganization', 'LocalBusiness'],
    '@id': abs(origin, `/kurslar/${c.slug}#course`),
    name: c.name,
    description: c.blurb,
    url: abs(origin, `/kurslar/${c.slug}`),
    image: abs(origin, COURSE_IMAGE[c.slug]),
    telephone: c.phones.map((p) => p.href),
    ...(c.email ? { email: c.email } : {}),
    address: address(street, c.county),
    hasMap: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(c.address),
    areaServed: [c.district, c.county, 'İstanbul'].map((name) => ({ '@type': 'Place', name })),
    priceRange: '₺₺',
    logo: abs(origin, c.logo || LOGO),
    sameAs: [c.instagram],
    parentOrganization: { '@id': abs(origin, '/#organization') },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `${c.focus} hazırlık programları`,
      itemListElement: c.programs.map((p) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Course', name: `${p} — ${c.focus}`, provider: { '@id': abs(origin, `/kurslar/${c.slug}#course`) } },
      })),
    },
  }
}

function blogPostingLd(origin, p) {
  const url = abs(origin, `/blog/${p.slug}`)
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${url}#article`,
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    headline: p.title,
    description: p.description,
    image: [abs(origin, p.image)],
    datePublished: p.date,
    dateModified: p.updated || p.date,
    inLanguage: 'tr-TR',
    articleSection: p.category,
    keywords: p.keywords.join(', '),
    author: { '@type': 'Organization', name: SITE_NAME, url: abs(origin, '/hakkimizda') },
    publisher: { '@id': abs(origin, '/#organization') },
    isPartOf: { '@id': abs(origin, '/blog#blog') },
  }
}

function blogLd(origin) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    '@id': abs(origin, '/blog#blog'),
    name: `${SITE_NAME} Blog`,
    url: abs(origin, '/blog'),
    inLanguage: 'tr-TR',
    publisher: { '@id': abs(origin, '/#organization') },
    blogPost: POSTS.map((p) => ({
      '@type': 'BlogPosting',
      headline: p.title,
      url: abs(origin, `/blog/${p.slug}`),
      datePublished: p.date,
      image: abs(origin, p.image),
    })),
  }
}

function faqLd(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: (Array.isArray(f.a) ? f.a : [f.a]).join(' ') },
    })),
  }
}

/** Verilen yol için SEO bilgisi. `origin` verilirse URL'ler mutlak üretilir. */
export function getSeo(pathname, origin = '') {
  const path = pathname.replace(/\/+$/, '') || '/'
  const org = organization(origin)
  let page

  if (path === '/') {
    page = {
      title: `${SITE_NAME} | Okul, LGS ve YKS Kursu İstanbul`,
      description:
        'Yarım asırlık tecrübe: Sarıyer’de TED AD kapsamındaki Tarabya Yıldız Schools ve Tarabya, Şirinevler, Sefaköy, Halkalı, Mimaroba’da LGS ve YKS kursları.',
      ld: [org, website(origin)],
    }
  } else if (path === '/hakkimizda') {
    page = {
      title: `Biz Kimiz: Öğretmen Kökenli Yönetim | ${SITE_NAME}`,
      description:
        'Yönetimi tamamen öğretmen kökenli eğitimcilerden oluşan Yıldız Eğitim Kurumları: yarım asırlık birikim, Sarıyer’de bir okul ve İstanbul’da beş kurs şubesi.',
      image: '/img/okul/ortaokul-ders.jpg',
      ld: [org, breadcrumb(origin, [{ name: 'Biz Kimiz', path: '/hakkimizda' }])],
    }
  } else if (path === '/okul') {
    page = {
      title: 'Sarıyer Özel Okul (TED AD) | Tarabya Yıldız Schools',
      description:
        'Tarabya’da TED AD kapsamında özel anaokulu, ilkokul ve ortaokul: çift dilli eğitim, en fazla 18 kişilik sınıflar, yarı olimpik havuz ve %100’e varan burs.',
      image: '/img/okul/bina.jpg',
      ld: [schoolLd(origin), breadcrumb(origin, [{ name: 'Okul', path: '/okul' }]), faqLd(SCHOOL_FAQ)],
    }
  } else if (path === '/kurslar') {
    page = {
      title: 'LGS ve YKS Kursu İstanbul: 5 Şube | Tarabya Yıldız Kurs',
      description:
        'Tarabya, Şirinevler, Sefaköy, Halkalı ve Mimaroba’da LGS ve YKS hazırlık kursu: küçük VIP sınıflar, yapay zekâ destekli deneme analizi ve birebir rehberlik.',
      image: '/img/kurs/etut-salonu.jpg',
      ld: [org, breadcrumb(origin, [{ name: 'Kurslar', path: '/kurslar' }]), faqLd(COURSE_FAQ)],
    }
  } else if (path.startsWith('/kurslar/')) {
    const c = COURSES.find((x) => `/kurslar/${x.slug}` === path)
    if (c) {
      page = {
        title: `${c.district} ${focusText(c.focus)} Kursu, ${c.county} | Yıldız Kurs`,
        description: clip(`${c.district} ${focusText(c.focus)} kursu (${c.county}): ${c.grades.replace(/ · /g, ', ')}. ${c.highlights.slice(0, 2).join(', ')}. Tel: ${c.phones[0].label}.`),
        image: COURSE_IMAGE[c.slug],
        ld: [
          courseLd(origin, c),
          breadcrumb(origin, [
            { name: 'Kurslar', path: '/kurslar' },
            { name: c.name, path },
          ]),
        ],
      }
    }
  } else if (path === '/basari-modeli') {
    page = {
      title: 'Başarı Modeli: 8 Adımda LGS ve YKS Hazırlığı | Yıldız Kurs',
      description:
        'Hazır bulunuşluk sınavından üniversite tercihine sekiz adım: Focus, Analiz, Dikkat, 360, Full, Total, University ve Global. Yıldız Kurs Başarı Modeli.',
      image: '/img/model/full.jpg',
      ld: [org, breadcrumb(origin, [{ name: 'Başarı Modeli', path: '/basari-modeli' }])],
    }
  } else if (path === '/blog') {
    page = {
      title: 'Blog: LGS, YKS ve Okul Seçimi Rehberi | Yıldız Eğitim',
      description:
        'LGS ve YKS hazırlık rehberleri, çalışma programları, kurs ve özel okul seçimi: öğretmen kökenli eğitimcilerimizden veliler ve öğrenciler için yazılar.',
      image: '/img/kurs/kutuphane.jpg',
      ld: [blogLd(origin), breadcrumb(origin, [{ name: 'Blog', path: '/blog' }])],
    }
  } else if (path.startsWith('/blog/')) {
    const p = POSTS.find((x) => `/blog/${x.slug}` === path)
    if (p) {
      page = {
        title: p.seoTitle,
        description: p.description,
        image: p.image,
        imageAlt: p.imageAlt,
        type: 'article',
        published: p.date,
        modified: p.updated || p.date,
        section: p.category,
        tags: p.keywords,
        ld: [
          blogPostingLd(origin, p),
          breadcrumb(origin, [
            { name: 'Blog', path: '/blog' },
            { name: p.seoTitle, path },
          ]),
          ...(p.faq?.length ? [faqLd(p.faq)] : []),
        ],
      }
    }
  } else if (path === '/iletisim') {
    page = {
      title: `İletişim ve Ön Kayıt | ${SITE_NAME}`,
      description:
        'Tarabya Yıldız Schools ve Tarabya, Şirinevler, Sefaköy, Halkalı, Mimaroba kurs şubelerinin adres ve telefonları. 2026–2027 ön kayıt formunu doldurun.',
      image: '/img/okul/bahce-giris.jpg',
      ld: [org, breadcrumb(origin, [{ name: 'İletişim', path: '/iletisim' }])],
    }
  }

  if (!page) {
    return {
      title: `Sayfa bulunamadı | ${SITE_NAME}`,
      description: 'Aradığınız sayfa bulunamadı.',
      canonical: null,
      image: abs(origin, DEFAULT_IMAGE),
      robots: 'noindex, follow',
      ld: [],
    }
  }

  return {
    ...page,
    canonical: abs(origin, path),
    image: abs(origin, page.image || DEFAULT_IMAGE),
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
  }
}

/** Head etiketleri: prerender HTML'e yazar, Seo bileşeni tarayıcıda aynısını günceller. */
export function headTags(seo) {
  const meta = [
    ['name', 'description', seo.description],
    ['name', 'robots', seo.robots],
    ['property', 'og:type', seo.type || 'website'],
    ['property', 'og:site_name', SITE_NAME],
    ['property', 'og:locale', 'tr_TR'],
    ['property', 'og:title', seo.title],
    ['property', 'og:description', seo.description],
    ['property', 'og:image', seo.image],
    ['property', 'og:image:alt', seo.imageAlt || seo.title],
    ...(seo.canonical ? [['property', 'og:url', seo.canonical]] : []),
    ...(seo.type === 'article'
      ? [
          ['property', 'article:published_time', seo.published],
          ['property', 'article:modified_time', seo.modified],
          ['property', 'article:section', seo.section],
          ...seo.tags.map((t) => ['property', 'article:tag', t]),
        ]
      : []),
    ['name', 'twitter:card', 'summary_large_image'],
    ['name', 'twitter:title', seo.title],
    ['name', 'twitter:description', seo.description],
    ['name', 'twitter:image', seo.image],
  ]
  return { meta, canonical: seo.canonical, ld: seo.ld }
}
