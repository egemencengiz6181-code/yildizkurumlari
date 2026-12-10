import { StarMark } from '../components/Brand'
import { PageHero } from '../components/Layout'
import { Check } from '../components/Icons'
import { EnrollSection, SectionHead } from '../components/Sections'
import { MEGA_DAY, MODEL_STEPS } from '../data/modelContent'
import { MODEL_PHASES, MODEL_PRACTICE, TEACHERS } from '../data/catalogContent'
import Img from '../components/Img'

const pad = (n) => String(n).padStart(2, '0')

export default function Model() {
  return (
    <>
      <PageHero
        eyebrow="Yıldız Kurs Başarı Modeli"
        title={<>Sekiz adım, <em>tek hedef.</em></>}
        lead="Hazır bulunuşluk sınavından üniversite tercihine kadar; her öğrencinin yıl boyunca geçtiği, birbirini tamamlayan sekiz adımlık başarı modeli."
        image="/img/kurs/etut-salonu.jpg"
      >
        <div className="phero__chips">
          {MODEL_STEPS.map((s) => (
            <a key={s.slug} href={`#${s.slug}`} className="chip chip--light chip--link mchip">
              {s.name}
            </a>
          ))}
        </div>
      </PageHero>

      {/* Yolculuk şeridi */}
      <section className="section section--paper mjourney">
        <div className="container">
          <SectionHead
            eyebrow="Öğrencinin Yolculuğu"
            title={<>Başlangıçtan <em>tercihe kadar.</em></>}
            lead="Model, eğitim yılının akışını izler: önce seviyeyi ölçer, sonra yeteneği ve dikkati çalışır, yıl boyu ölçer, sonunda öğrenciyi doğru hedefe yönlendirir."
          />
          <ol className="mtrack">
            {MODEL_STEPS.map((s, i) => (
              <li key={s.slug} data-reveal style={{ '--d': `${i * 70}ms` }}>
                <a href={`#${s.slug}`}>
                  <span className="mtrack__badge"><StarMark size={18} /></span>
                  <span className="mtrack__num">{pad(i + 1)}</span>
                  <span className="mtrack__name">{s.name}</span>
                  <span className="mtrack__when">{s.when}</span>
                </a>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Adımlar: katalogdaki dört aşama altında */}
      <section className="section msteps">
        <div className="container">
          {MODEL_PHASES.map((ph, pi) => (
            <div key={ph.title} className="mphase">
              <header className="mphase__head" data-reveal>
                <span className="mphase__n">Aşama {pad(pi + 1)}</span>
                <h2 className="mphase__title">{ph.title}</h2>
                <p className="mphase__lead">{ph.lead}</p>
              </header>
              {ph.steps.map((slug) => {
                const i = MODEL_STEPS.findIndex((x) => x.slug === slug)
                const s = MODEL_STEPS[i]
                return (
                  <article key={s.slug} id={s.slug} className={`mstep ${i % 2 ? 'mstep--alt' : ''}`}>
                    <figure className="mstep__media" data-reveal>
                      <Img src={s.image} alt={`${s.name}: ${s.poster}`} loading="lazy" width="1200" height="1200" />
                    </figure>
                    <div className="mstep__body" data-reveal style={{ '--d': '120ms' }}>
                      <div className="mstep__tag">
                        <span className="mstep__badge"><StarMark size={16} /></span>
                        <span className="mstep__name">{s.name}</span>
                        <span className="mstep__num">{pad(i + 1)} / {pad(MODEL_STEPS.length)}</span>
                      </div>
                      <p className="mstep__when">{s.when}</p>
                      <h3 className="mstep__title">
                        {s.title[0]} <em>{s.title[1]}</em>
                      </h3>
                      <blockquote className="mstep__quote">{s.poster}</blockquote>
                      <p className="mstep__text">{s.text}</p>
                      <ul className="mstep__points">
                        {s.points.map((p) => <li key={p}><Check /> {p}</li>)}
                      </ul>
                      {MODEL_PRACTICE[s.slug] && (
                        <div className="mstep__practice">
                          {MODEL_PRACTICE[s.slug].map((p) => (
                            <div key={p.title}>
                              <span>{p.title}</span>
                              <p>{p.text}</p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </article>
                )
              })}
            </div>
          ))}
        </div>
      </section>

      {/* Katalog: Öğretmenlerimiz */}
      <section className="section section--paper">
        <div className="container split-intro">
          <SectionHead eyebrow="Öğretmenlerimiz" title={<>Çözümü dinleyen <em>öğretmen.</em></>} lead={TEACHERS.lead} />
          <div className="notes notes--1">
            <article className="note" data-reveal>
              <span className="note__n">01</span>
              <h3 className="note__title">{TEACHERS.feedback.title}</h3>
              <p className="note__text">{TEACHERS.feedback.text}</p>
            </article>
          </div>
        </div>
      </section>

      {/* Mega Günü */}
      <section className="section section--ink mega" id="mega-gunu">
                <div className="container mega__grid">
          <div data-reveal>
            <p className="eyebrow eyebrow--light">Öğretmenlerimiz İçin</p>
            <h2 className="mega__title">Yıldız / <em>Mega Günü.</em></h2>
            <p className="mega__when"><StarMark size={18} /> {MEGA_DAY.when}</p>
            <blockquote className="mega__quote">{MEGA_DAY.poster}</blockquote>
            <p className="mega__text">{MEGA_DAY.text}</p>
            <p className="mega__text mega__text--cat">{TEACHERS.mega.text}</p>
          </div>
          <figure className="mega__media" data-reveal style={{ '--d': '120ms' }}>
            <Img src={MEGA_DAY.image} alt={`${MEGA_DAY.name}: ${MEGA_DAY.poster}`} loading="lazy" width="1200" height="1200" />
          </figure>
        </div>
      </section>

      <EnrollSection />
    </>
  )
}
