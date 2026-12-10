import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import App, { PAGES } from './App'

export { ROUTES, getSeo, headTags } from './seo'
export { POSTS } from './data/blogMeta'

/** Tüm sayfa modüllerini yükler; ardından render() eşzamanlı ve eksiksiz HTML üretir. */
export const preloadAll = () => Promise.all(PAGES.map((p) => p.preload()))

/** Build sırasında her rotanın HTML'ini üretir (scripts/prerender.mjs). */
export function render(url) {
  return renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
  )
}
