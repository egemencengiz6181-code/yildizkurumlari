import { Link, Navigate, useParams } from 'react-router-dom'
import { Logo, StarMark } from '../components/Brand'
import { PageHero } from '../components/Layout'
import { Arrow, ArrowUpRight, Check, Instagram, Mail, Phone, Pin } from '../components/Icons'
import { Accordion, Faq, ProgramTabs, Stories } from '../components/Detail'
import { COACHING, COURSE_CONTENT, GUIDANCE } from '../data/courseContent'
import { COURSE_FAQ } from '../data/courseFaq'
import { BRANCH_CATALOG, BRANCH_NOTE, COURSE_WEEK, EDU_APPROACH, KURS_ABOUT, PARENT_FAQ } from '../data/catalogContent'
import {
  CourseLife,
  CourseWeek,
  EnrollSection,
  Journey,
  LevelPrograms,
  Method,
  Notes,
  SectionHead,
  Testimonials,
  TrialClub,
} from '../components/Sections'
import { COURSE_IMG, COURSES } from '../data/site'
import { Finder } from '../components/Lux'
import Img from '../components/Img'

export { COURSE_IMG }

export function Courses() {
  return (
    <>
      <PageHero
        eyebrow="Tarabya Yıldız Kurs"
        title={<>Disiplin, <em>nesilden nesile.</em></>}
        lead="Tarabya, Şirinevler, Sefaköy, Halkalı ve Mimaroba’da; LGS ve YKS’ye hazırlıkta nesiller yetiştiren sınav disiplini; Yıldız Eğitim Kurumları güvencesiyle."
        image="/img/kurs/etut-salonu.jpg"
      >
        <Logo stacked kind="kurs" className="phero__brand" />
      </PageHero>

      <Finder />

      {/* Katalog: Hakkımızda */}
      <section className="section">
        <div className="container split-intro">
          <SectionHead
            eyebrow="Tarabya Yıldız Kurs · Hakkımızda"
            title={<>Öğretmenlikten gelen <em>birikim.</em></>}
            lead="Yarım asırlık eğitim birikimimizi İstanbul’daki beş kurs şubemizde sürdürüyoruz."
          />
          <Notes items={KURS_ABOUT} cols={2} />
        </div>
      </section>

      {/* Şubeler */}
      <section className="section section--paper" id="subeler">
        <div className="container">
          <div className="split-head">
            <SectionHead
              eyebrow="İstanbul’da Beş Şube"
              title={<>Size en yakın <em>Yıldız.</em></>}
              lead="Öğrencinizin sınıf düzeyine göre program sunan şubeyi aşağıdan seçebilirsiniz."
            />
          </div>
          <div className="ccards">
            {COURSES.map((c, i) => (
              <Link to={`/kurslar/${c.slug}`} className="ccard" key={c.slug} data-reveal style={{ '--d': `${(i % 3) * 100}ms` }}>
                <div className="ccard__media">
                  <Img src={COURSE_IMG[c.slug]} alt={c.name} loading="lazy" />
                  <span className="ccard__focus">{c.focus}</span>
                </div>
                <div className="ccard__body">
                  <span className="ccard__county">{String(i + 1).padStart(2, '0')} · {c.county}</span>
                  <h3>{c.district}</h3>
                  <p>{c.blurb}</p>
                  <span className="ccard__grades">{BRANCH_CATALOG[c.slug]?.scope || c.grades}</span>
                  <span className="ccard__go">Şubeyi inceleyin <Arrow /></span>
                </div>
              </Link>
            ))}
          </div>
          <p className="branch-note" data-reveal><StarMark size={12} /> {BRANCH_NOTE}</p>
        </div>
      </section>

      {/* Katalog: Yeni nesil eğitim anlayışımız */}
      <section className="section section--ink">
        <div className="container split-intro">
          <SectionHead
            light
            eyebrow="Yeni Nesil Eğitim Anlayışımız"
            title={<>“Bunu nereden <em>anladın?”</em></>}
            lead="Doğru cevabın ötesine geçer, öğrencinin nasıl düşündüğünü duyarız."
          />
          <Notes items={EDU_APPROACH} cols={2} light />
        </div>
      </section>

      {/* Katalog: Kademeler */}
      <section className="section" id="programlar">
        <div className="container">
          <SectionHead
            eyebrow="Programlar"
            title={<>İlkokuldan mezuna, <em>her kademeye.</em></>}
            lead="Kademenizi seçin; o yaşta neye öncelik verdiğimizi ve sınıfta nasıl çalıştığımızı görün."
          />
          <LevelPrograms />
        </div>
      </section>

      {/* Katalog: Kurs yaşamı */}
      <section className="section section--paper" id="kurs-yasami">
        <div className="container">
          <SectionHead
            eyebrow="Kurs Yaşamı · Kursta Bir Hafta"
            title={<>Ders, etüt, <em>soru çözümü.</em></>}
            lead={COURSE_WEEK.lead}
          />
          <CourseWeek />
        </div>
      </section>

      <section className="section section--ink">
        <div className="container">
          <TrialClub />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead
            eyebrow="Kurs Yaşamı"
            title={<>Dersin <em>dışında da.</em></>}
            lead="Kütüphaneden rehberlik görüşmesine, deneme analizinden aileyle iletişime; öğrencinin haftasını tamamlayan çalışmalar."
          />
          <CourseLife />
        </div>
      </section>

      <section className="section section--ink">
        <div className="container">
          <SectionHead light eyebrow="Yıldız Metodu" title={<>Sağlam temel, <em>kanıtlanmış başarı.</em></>} />
          <Method />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Kayıttan sınava" title={<>Dört adımda <em>yol haritası.</em></>} lead="Kapımızdan girdiğiniz ilk günden sınav gününe kadar süreç şeffaf ve planlı ilerler." />
          <Journey />
        </div>
      </section>

      <Testimonials />

      <section className="section section--paper">
        <div className="container faqwrap">
          <div>
            <SectionHead eyebrow="Velilerin Sık Sorduğu Sorular" title={<>Merak <em>edilenler.</em></>} lead="Şube ve program seçiminden kayıt sürecine, deneme analizinden veli takibine kadar kurslarımızla ilgili temel başlıklar." />
          </div>
          <div data-reveal>
            <Faq items={[...PARENT_FAQ, ...COURSE_FAQ]} />
          </div>
        </div>
      </section>

      <EnrollSection defaultUnit={COURSES[0].name} />
    </>
  )
}

export function CourseDetail() {
  const { slug } = useParams()
  const c = COURSES.find((x) => x.slug === slug)
  if (!c) return <Navigate to="/kurslar" replace />
  const k = COURSE_CONTENT[slug]
  const others = COURSES.filter((x) => x.slug !== slug)
  const cat = BRANCH_CATALOG[slug]

  return (
    <>
      <PageHero eyebrow={`Yıldız Eğitim Kurumları · ${c.side}`} title={<>{c.brand || 'Yıldız Kurs'} <em>{c.district}</em></>} lead={c.blurb} image={COURSE_IMG[c.slug]}>
        {c.logoLight && <Img src={c.logoLight} alt={`${c.name} logosu`} className="phero__brand phero__brand--img" width="576" height="808" />}
        <div className="phero__chips">
          <a href="#programlar" className="chip chip--light chip--link">{c.focus} programları <Arrow /></a>
          <a href="#programlar" className="chip chip--light chip--link">{c.grades}</a>
        </div>
      </PageHero>

      {/* Hakkında + iletişim kartı */}
      <section className="section section--paper">
        <div className="container course">
          <div className="course__main">
            <p className="eyebrow" data-reveal>{k.about.heading}</p>
            <h2 className="course__title" data-reveal>{k.about.tagline}</h2>
            <div className="course__text" data-reveal>
              {k.about.text.map((t, i) => <p key={i}>{t}</p>)}
              {k.why && <p>{k.why}</p>}
            </div>
            <div className="vm" data-reveal>
              <div><span className="eyebrow">Vizyon</span><p>{k.about.vision}</p></div>
              <div><span className="eyebrow">Misyon</span><p>{k.about.mission}</p></div>
            </div>
            <div className="course__hl">
              {c.highlights.map((h, i) => (
                <div key={h} className="hl" data-reveal style={{ '--d': `${i * 80}ms` }}>
                  <StarMark size={18} />
                  <span>{h}</span>
                </div>
              ))}
            </div>
          </div>

          <aside className="course__card" data-reveal>
            {c.logo
              ? <Img src={c.logo} alt={`${c.name} logosu`} className="course__logo course__logo--img" width="576" height="808" loading="lazy" />
              : <Logo stacked kind="kurs" className="course__logo" />}
            <h3>{c.name}</h3>
            <ul className="contact-list">
              <li><Pin /> {c.address}</li>
              {c.phones.map((p) => (
                <li key={p.href}><Phone /> <a href={`tel:${p.href}`}>{p.label}</a></li>
              ))}
              {c.email && <li><Mail /> <a href={`mailto:${c.email}`}>E-posta gönderin</a></li>}
              <li><Instagram /> <a href={c.instagram} target="_blank" rel="noreferrer">Instagram’da takip edin</a></li>
            </ul>
            <a href={`tel:${c.phones[0].href}`} className="btn btn--gold btn--block">Hemen Arayın <Arrow /></a>
          </aside>
        </div>
      </section>

      {/* Katalog: şubenin öne çıkanları */}
      {cat && (
        <section className="section section--ink">
          <div className="container split-intro">
            <SectionHead
              light
              eyebrow={`${c.district} Şubesi · ${cat.scope}`}
              title={<>Şubede <em>öne çıkanlar.</em></>}
            />
            <Notes items={cat.blocks} cols={2} light />
          </div>
        </section>
      )}

      {/* Programlar */}
      <section className="section" id="programlar">
        <div className="container">
          <SectionHead
            eyebrow={`${k.programs.length} Program`}
            title={<>Hedefinize göre <em>program.</em></>}
            lead="Sınıfınızı seçin; ders saatleri, kapsam ve program içeriğinin tamamını görün."
          />
          <ProgramTabs key={slug} programs={k.programs} />
          {k.lgsPrograms && (
            <div className="course__lgs">
              <SectionHead eyebrow="LGS Birimi · 4–8. Sınıf" title={<>Şirinevler <em>LGS programları.</em></>} lead="Mahmutbey Cad. No:5A’daki LGS birimimizde ortaokul öğrencilerine özel programlar." />
              <ProgramTabs key={`${slug}-lgs`} programs={k.lgsPrograms} />
            </div>
          )}
        </div>
      </section>

      {/* Mimaroba: LGS & YKS odak blokları */}
      {k.focusBlocks && (
        <section className="section section--paper">
          <div className="container focus">
            {k.focusBlocks.map((b) => (
              <div key={b.title} className="focus__item" data-reveal>
                <StarMark size={28} />
                <h3>{b.title}</h3>
                <p>{b.text}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Sıfır hata */}
      {k.zeroError && (
        <section className="zero">
          <div className="container zero__grid">
            <div data-reveal>
              <p className="eyebrow eyebrow--light">Kişiye Özel Kitap</p>
              <h2 className="zero__title">Sıfır <em>hata.</em></h2>
            </div>
            <p className="zero__text" data-reveal>{k.zeroError}</p>
          </div>
        </section>
      )}

      {/* Rehberlik */}
      <section className="section section--paper">
        <div className="container guidance">
          <div className="guidance__side">
            <SectionHead eyebrow="Rehberlik & Psikolojik Danışmanlık" title={<>Her öğrenciye <em>ayrı yol haritası.</em></>} lead={GUIDANCE.intro} />
            <div className="coach" data-reveal>
              <h4>Eğitim Koçu Hizmetleri</h4>
              <ul>
                {COACHING.map((x) => <li key={x}><Check /> {x}</li>)}
              </ul>
            </div>
          </div>
          <div data-reveal>
            <Accordion
              items={GUIDANCE.items.map((g, i) => ({
                num: `0${i + 1}`,
                title: g.title,
                content: (
                  <>
                    <p className="acc__lead">{g.text}</p>
                    {g.tags.length > 0 && (
                      <div className="acc__tags">{g.tags.map((t) => <span key={t} className="chip">{t}</span>)}</div>
                    )}
                    {g.body.map((b, j) => <p key={j}>{b}</p>)}
                    {g.list.length > 0 && (
                      <ul className="acc__list">{g.list.map((t) => <li key={t}><Check /> {t}</li>)}</ul>
                    )}
                  </>
                ),
              }))}
            />
          </div>
        </div>
      </section>

      {/* Başarılar */}
      {k.refs && (
        <section className="section" id="basarilar">
          <div className="container">
            <SectionHead eyebrow="Başarı Hikâyeleri" title={<>Öğrencilerimizin gerçek <em>başarıları.</em></>} />
            <Stories refs={k.refs} />
          </div>
        </section>
      )}

      {k.testimonials.length > 0 && <Testimonials key={slug} items={k.testimonials} title="Öğrenci & veli görüşleri" />}

      <section className="section section--ink">
        <div className="container">
          <SectionHead light eyebrow="Yıldız Metodu" title={<>Sağlam temel, <em>kanıtlanmış başarı.</em></>} />
          <Method />
        </div>
      </section>

      <section className="mapband">
        <iframe title={`${c.name} harita`} src={c.map} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      </section>

      <section className="section section--paper">
        <div className="container">
          <SectionHead eyebrow="Diğer Şubelerimiz" title={<>Aynı disiplin, <em>farklı semtler.</em></>} />
          <div className="others">
            {others.map((o) => (
              <Link key={o.slug} to={`/kurslar/${o.slug}`} className="other" data-reveal>
                <Img src={COURSE_IMG[o.slug]} alt="" loading="lazy" className="other__img" />
                <span className="other__name">{o.district}</span>
                <span className="other__meta">{o.focus} · {o.county}</span>
                <ArrowUpRight />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <EnrollSection defaultUnit={c.name} />
    </>
  )
}
