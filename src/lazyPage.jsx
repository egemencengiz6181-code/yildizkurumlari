/**
 * Sunucuda önceden çizilebilen (prerender) tembel sayfa.
 * React.lazy'den farkı: modül önceden yüklendiyse (preload) eşzamanlı çizilir; böylece
 * build sırasında renderToString tam HTML üretir ve tarayıcıda hydrate uyumsuzluğu olmaz.
 */
export function lazyPage(load, name = 'default') {
  let Comp = null
  let promise = null
  const preload = () =>
    (promise ??= load().then((m) => {
      Comp = m[name]
    }))

  function Page(props) {
    if (!Comp) throw preload() // Suspense: kod gelince yeniden çizilir
    return <Comp {...props} />
  }
  Page.preload = preload
  return Page
}
