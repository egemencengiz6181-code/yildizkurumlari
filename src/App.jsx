import { Link, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import { lazyPage } from './lazyPage'

/* Her sayfa ayrı JS dosyası olarak yüklenir: ana sayfa yalnızca kendi kodunu indirir (hız). */
const loadCourses = () => import('./pages/Courses')
const loadBlog = () => import('./pages/Blog')

const Home = lazyPage(() => import('./pages/Home'))
const About = lazyPage(() => import('./pages/About'))
const School = lazyPage(() => import('./pages/School'))
const Courses = lazyPage(loadCourses, 'Courses')
const CourseDetail = lazyPage(loadCourses, 'CourseDetail')
const Model = lazyPage(() => import('./pages/Model'))
const Contact = lazyPage(() => import('./pages/Contact'))
const BlogList = lazyPage(loadBlog, 'BlogList')
const BlogPost = lazyPage(loadBlog, 'BlogPost')

export const PAGES = [Home, About, School, Courses, CourseDetail, Model, Contact, BlogList, BlogPost]

/** Verilen adresin sayfa kodunu önceden yükler (hydrate öncesi ve prerender'da). */
export function preloadRoute(pathname) {
  const p = pathname.replace(/\/+$/, '') || '/'
  const page =
    p === '/' ? Home
    : p === '/hakkimizda' ? About
    : p === '/okul' ? School
    : p === '/kurslar' ? Courses
    : p.startsWith('/kurslar/') ? CourseDetail
    : p === '/basari-modeli' ? Model
    : p === '/iletisim' ? Contact
    : p === '/blog' ? BlogList
    : p.startsWith('/blog/') ? BlogPost
    : null
  return page ? page.preload() : Promise.resolve()
}

function NotFound() {
  return (
    <section className="notfound">
      <p className="eyebrow">404</p>
      <h1>Bu yıldız henüz <em>parlamadı.</em></h1>
      <Link to="/" className="btn btn--ink">Ana sayfaya dön</Link>
    </section>
  )
}

/** Tarayıcı (main.jsx) ve prerender (entry-server.jsx) aynı rota ağacını kullanır. */
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="hakkimizda" element={<About />} />
        <Route path="okul" element={<School />} />
        <Route path="kurslar" element={<Courses />} />
        <Route path="kurslar/:slug" element={<CourseDetail />} />
        <Route path="basari-modeli" element={<Model />} />
        <Route path="iletisim" element={<Contact />} />
        <Route path="blog" element={<BlogList />} />
        <Route path="blog/:slug" element={<BlogPost />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
