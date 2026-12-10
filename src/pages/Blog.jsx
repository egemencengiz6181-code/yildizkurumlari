import { Fragment } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { PageHero } from '../components/Layout'
import { Faq } from '../components/Detail'
import { Arrow } from '../components/Icons'
import Img from '../components/Img'
import { POSTS } from '../data/blogMeta'
import { formatDate, headingId } from '../data/blogUtils'
import { POST_BODIES } from '../data/blogPosts'
import { COURSES } from '../data/site'

/** "[metin](/yol)" ve "**kalın**" sözdizimini React öğelerine çevirir. */
function inline(text) {
  const out = []
  const re = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*/g
  let last = 0
  let m
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index))
    if (m[1]) {
      const href = m[2]
      out.push(
        href.startsWith('/') ? (
          <Link key={m.index} to={href}>{m[1]}</Link>
        ) : (
          <a key={m.index} href={href} target="_blank" rel="noopener noreferrer">{m[1]}</a>
        ),
      )
    } else {
      out.push(<strong key={m.index}>{m[3]}</strong>)
    }
    last = re.lastIndex
  }
  if (last < text.length) out.push(text.slice(last))
  return out
}

function Block({ b }) {
  if (b.h2) return <h2 id={headingId(b.h2)}>{b.h2}</h2>
  if (b.h3) return <h3>{b.h3}</h3>
  if (b.p) return <p>{inline(b.p)}</p>
  if (b.ul) return <ul>{b.ul.map((li, i) => <li key={i}>{inline(li)}</li>)}</ul>
  if (b.ol) return <ol>{b.ol.map((li, i) => <li key={i}>{inline(li)}</li>)}</ol>
  if (b.tip) return <aside className="prose__tip"><span aria-hidden="true">★</span><p>{inline(b.tip)}</p></aside>
  if (b.table)
    return (
      <div className="prose__table">
        <table>
          <thead>
            <tr>{b.table.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr>
          </thead>
          <tbody>
            {b.table.rows.map((r, i) => (
              <tr key={i}>{r.map((c, j) => (j === 0 ? <th key={j} scope="row">{inline(c)}</th> : <td key={j}>{inline(c)}</td>))}</tr>
            ))}
          </tbody>
        </table>
      </div>
    )
  return null
}

function PostCard({ p, i = 0, as: H = 'h2' }) {
  return (
    <article className="bcard" data-reveal style={{ '--d': `${(i % 3) * 90}ms` }}>
      <Link to={`/blog/${p.slug}`} className="bcard__img" tabIndex={-1} aria-hidden="true">
        <Img src={p.image} alt="" loading="lazy" sizes="(min-width: 960px) 33vw, 100vw" />
      </Link>
      <div className="bcard__body">
        <p className="bcard__meta">
          <span>{p.category}</span> · <time dateTime={p.date}>{formatDate(p.date)}</time> · {p.readMin} dk
        </p>
        <H className="bcard__title"><Link to={`/blog/${p.slug}`}>{p.title}</Link></H>
        <p className="bcard__excerpt">{p.excerpt}</p>
        <Link to={`/blog/${p.slug}`} className="bcard__more" aria-label={`${p.title} yazısını okuyun`}>
          Yazıyı oku <Arrow />
        </Link>
      </div>
    </article>
  )
}

export function BlogList() {
  return (
    <>
      <PageHero
        eyebrow="Blog"
        title={<>Eğitim <em>rehberi</em></>}
        lead="LGS, YKS ve okul seçimi üzerine öğretmen kökenli eğitimcilerimizden uygulanabilir rehberler."
        image="/img/kurs/kutuphane.jpg"
      />
      <section className="section section--paper">
        <div className="container">
          <div className="blog-grid">
            {POSTS.map((p, i) => <PostCard key={p.slug} p={p} i={i} />)}
          </div>
        </div>
      </section>
    </>
  )
}

export function BlogPost() {
  const { slug } = useParams()
  const post = POSTS.find((p) => p.slug === slug)
  const body = post && POST_BODIES[slug]
  if (!post || !body) return <Navigate to="/blog" replace />

  const toc = body.filter((b) => b.h2).map((b) => b.h2)
  const related = POSTS.filter((p) => p.slug !== slug).slice(0, 3)

  return (
    <>
      <PageHero eyebrow={post.category} title={post.title} image={post.image} crumbs={[{ to: '/blog', label: 'Blog' }]} article />

      <article className="section section--paper article">
        <div className="container article__grid">
          <aside className="article__side">
            <p className="article__meta">
              <span>Yıldız Eğitim Kurumları</span>
              <span>
                Yayın: <time dateTime={post.date}>{formatDate(post.date)}</time>
              </span>
              {post.updated && post.updated !== post.date && (
                <span>
                  Güncelleme: <time dateTime={post.updated}>{formatDate(post.updated)}</time>
                </span>
              )}
              <span>{post.readMin} dakikalık okuma</span>
            </p>
            {toc.length > 2 && (
              <nav className="toc" aria-label="İçindekiler">
                <p className="toc__title">İçindekiler</p>
                <ol>
                  {toc.map((h) => (
                    <li key={h}><a href={`#${headingId(h)}`}>{h}</a></li>
                  ))}
                </ol>
              </nav>
            )}
          </aside>

          <div className="prose">
            <p className="prose__lead">{post.description}</p>
            <figure className="prose__figure">
              <Img src={post.image} alt={post.imageAlt} loading="lazy" sizes="(min-width: 960px) 760px, 100vw" />
            </figure>
            {body.map((b, i) => (
              <Fragment key={i}>
                <Block b={b} />
              </Fragment>
            ))}

            {post.faq?.length > 0 && (
              <section className="prose__faq" aria-labelledby="sss">
                <h2 id="sss">Sıkça sorulan sorular</h2>
                <Faq items={post.faq} />
              </section>
            )}

            <div className="prose__cta">
              <p className="eyebrow">Ücretsiz bilgi ve seviye görüşmesi</p>
              <p className="prose__cta-title">Size en yakın Yıldız kurumunu birlikte seçelim.</p>
              <div className="prose__cta-links">
                <Link to="/iletisim#on-kayit" className="btn btn--ink">Ön kayıt formu</Link>
                <Link to="/kurslar" className="prose__cta-alt">Tüm şubeler <Arrow /></Link>
              </div>
              <p className="prose__branches">
                {COURSES.map((c, i) => (
                  <Fragment key={c.slug}>
                    {i > 0 && ' · '}
                    <Link to={`/kurslar/${c.slug}`}>{c.district} {c.focus} kursu</Link>
                  </Fragment>
                ))}
                {' · '}
                <Link to="/okul">Tarabya Yıldız Schools</Link>
              </p>
            </div>
          </div>
        </div>
      </article>

      <section className="section">
        <div className="container">
          <p className="eyebrow">Diğer yazılar</p>
          <div className="blog-grid">
            {related.map((p, i) => <PostCard key={p.slug} p={p} i={i} as="h3" />)}
          </div>
        </div>
      </section>
    </>
  )
}
