import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom/server'
import App from './App'

export { pages, notFoundSeo, headTags, SITE_URL } from './seo'

/**
 * Build-time render of one page (scripts/prerender.mjs), so search engines
 * and link previews get real content, not an empty shell. The browser then
 * renders the live app over it.
 */
export function render(url: string): string {
  return renderToString(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>,
  )
}
