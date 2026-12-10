import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App, { PAGES, preloadRoute } from './App'
import './styles/global.css'

const root = document.getElementById('root')
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)

// Build'de prerender edilen sayfalar hydrate edilir: önce yalnızca bu sayfanın kodu yüklenir.
// Geliştirme ortamında boş kök sıfırdan çizilir.
preloadRoute(window.location.pathname).then(() => {
  if (root.firstElementChild) hydrateRoot(root, app)
  else createRoot(root).render(app)

  // Sayfa açıldıktan sonra boşta kalan zamanda diğer sayfaların kodu indirilir: geçişler anında olur.
  const idle = window.requestIdleCallback || ((cb) => setTimeout(cb, 2000))
  window.addEventListener('load', () => idle(() => PAGES.forEach((p) => p.preload())), { once: true })
})
