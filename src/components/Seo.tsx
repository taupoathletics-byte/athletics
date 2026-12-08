import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { canonical, seoFor } from '@/seo'

function setMeta(attr: 'name' | 'property', key: string, value: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', value)
}

/**
 * Keeps the page title, description, robots and canonical link right as
 * people move between pages. The first load already has them in the HTML
 * (scripts/prerender.mjs); this covers navigation inside the app.
 */
export function Seo() {
  const { pathname } = useLocation()
  useEffect(() => {
    const page = seoFor(pathname)
    document.title = page.title
    setMeta('name', 'description', page.description)
    setMeta('name', 'robots', page.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large')
    setMeta('property', 'og:title', page.title)
    setMeta('property', 'og:description', page.description)
    let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (page.path) {
      if (!link) {
        link = document.createElement('link')
        link.rel = 'canonical'
        document.head.appendChild(link)
      }
      link.href = canonical(page.path)
      setMeta('property', 'og:url', canonical(page.path))
    } else if (link) {
      link.remove()
    }
  }, [pathname])
  return null
}
