import { Link } from 'react-router-dom'
import { Logo, StarMark } from '../components/Brand'
import { PageHero } from '../components/Layout'
import { ArrowUpRight } from '../components/Icons'
import { EnrollSection, Manifesto, Notes, SectionHead, Stats } from '../components/Sections'
import { EDU_APPROACH } from '../data/catalogContent'
import { COURSES, SCHOOL } from '../data/site'
import Img from '../components/Img'

const PRINCIPLES = [
  ['Öğrenci önce gelir', 'Her karar, önce sınıftaki öğrenciye ne kazandıracağı sorusuyla başlar.'],
  ['Öğretmen değerlidir', 'İyi eğitim iyi öğretmenle olur. Kadromuzu seçerken, yetiştirirken ve korurken bunu unutmayız.'],
  ['Ölçülen gelişir', 'Formatif değerlendirme, deneme analizi ve bireysel takip; her kararımızı veriye dayandırırız.'],
  ['Aile ortaktır', 'Veli, sürecin paydaşıdır. Şeffaf bilgi akışı, düzenli görüşme ve ebeveyn atölyeleri.'],
  ['Değerler bilgiyle yürür', 'Paylaşımcılık, dürüstlük, sorumluluk ve hoşgörü; akademik başarının ayrılmaz parçası.'],
  ['Gelenek, gelecekle', 'Yarım asırlık birikimi yapay zekâ destekli analiz ve çağdaş pedagojiyle buluştururuz.'],
]

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="Biz Kimiz"
        title={<>Sınıfı bilen <em>eğitimciler.</em></>}
        lead="Yıldız Eğitim Kurumları; öğretmen kökenli eğitimcilerin kurduğu, yarım asırlık birikimini bir okul ve beş kurs şubesinde sürdüren çatı markadır."
        image="/img/okul/ortaokul-ders.jpg"
      />

      <section className="section section--paper">
        <div className="container about-intro">
          <figure className="about-intro__fig" data-reveal="img">
            <Img src="/img/okul/ogretmen.jpg" alt="Öğretmenimiz sınıfta" loading="lazy" />
          </figure>
          <div className="about-intro__text">
            <p className="about-intro__lead" data-reveal>
              Yarım asırdır tek bir alanda uzmanlaşıyoruz: öğrencinin akademik ve kişisel gelişimi.
            </p>
            <p data-reveal>
              Yönetim kurulumuzun tamamı, meslek hayatına öğretmen olarak başlamış eğitimcilerden oluşur. Bir sınıfın nasıl
              yönetildiğini, bir öğrencinin nasıl motive olduğunu, bir velinin neye ihtiyaç duyduğunu sahada
              edindiğimiz deneyimle biliriz. Kurumsal kararlarımızı bu deneyim yönlendirir.
            </p>
            <p data-reveal>
              Yarım asırlık birikimimizi bugün iki güçlü yapıda sürdürüyoruz: TED Akreditasyon ve Danışmanlık (TED AD)
              kapsamında faaliyet gösteren <strong>Tarabya Yıldız Schools</strong> ve İstanbul’un beş noktasında öğrencileri LGS ile YKS’ye hazırlayan
              <strong> Yıldız Kurs</strong>.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--ink">
        <div className="container split-intro">
          <SectionHead
            light
            eyebrow="Yeni Nesil Eğitim Anlayışımız"
            title={<>Öğrencinin düşüncesini <em>duymak.</em></>}
            lead="Doğru cevabın ötesine geçer; öğrencinin nasıl düşündüğünü, hatanın nerede başladığını ve teknolojinin derse nasıl yön verdiğini birlikte görürüz."
          />
          <Notes items={EDU_APPROACH} cols={2} light />
        </div>
      </section>

      <Manifesto />
      <Stats dark />

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="İlkelerimiz" title={<>Altı cümlelik <em>söz.</em></>} />
          <div className="principles">
            {PRINCIPLES.map(([t, d], i) => (
              <div className="principle" key={t} data-reveal style={{ '--d': `${(i % 3) * 100}ms` }}>
                <StarMark size={20} />
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container">
          <SectionHead eyebrow="Marka Mimarisi" title={<>Bir çatı, <em>altı kapı.</em></>} lead="Her kurum kendi kimliğiyle; hepsi aynı ilkeyle." />
          <div className="architecture" data-reveal>
            <div className="architecture__root">
              <Logo />
            </div>
            <div className="architecture__branches">
              <Link to="/okul" className="architecture__node architecture__node--school">
                <Img src="/img/logo/tarabya-schools-navy.png" alt="" />
                <span>{SCHOOL.name}</span>
                <small>Okul · TED AD</small>
                <ArrowUpRight />
              </Link>
              {COURSES.map((c) => (
                <Link to={`/kurslar/${c.slug}`} key={c.slug} className="architecture__node">
                  <StarMark size={44} kind="kurs" className="architecture__mark" />
                  <span>{c.name}</span>
                  <small>{c.focus}</small>
                  <ArrowUpRight />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <EnrollSection />
    </>
  )
}
