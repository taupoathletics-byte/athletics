// Build step (runs after `vite build`): write every public page as real HTML
// so search engines and link previews see the club's content, titles and
// structured data without running JavaScript. Also writes sitemap.xml and
// robots.txt. The browser still loads the normal app on top.
//
//   node scripts/prerender.mjs        (npm run build does this)
//
// Pages come from src/seo.ts. Output: dist/index.html (home), dist/<page>.html
// (served at /<page> thanks to "cleanUrls" in vercel.json), and dist/404.html.
import { build } from 'vite'
import { mkdirSync, readFileSync, writeFileSync, rmSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const ssrOut = join(root, 'tmp', 'ssr')

await build({
  root,
  logLevel: 'warn',
  publicDir: false,
  build: { ssr: 'src/entry-server.tsx', outDir: ssrOut, emptyOutDir: true },
})
const { render, pages, notFoundSeo, headTags, SITE_URL } = await import(pathToFileURL(join(ssrOut, 'entry-server.js')).href)

// React warns that layout effects don't run on the server; that's expected here.
const realError = console.error
console.error = (msg, ...rest) => {
  if (!/useLayoutEffect does nothing on the server|fetchPriority/.test(String(msg))) realError(msg, ...rest)
}

const template = readFileSync(join(dist, 'index.html'), 'utf8')
if (!template.includes('<!--app-head-->') || !template.includes('<!--app-html-->')) {
  throw new Error('index.html is missing the <!--app-head--> / <!--app-html--> placeholders')
}
const page = (seo, url) => template.replace('<!--app-head-->', headTags(seo)).replace('<!--app-html-->', render(url))
const writePage = (file, html) => {
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, html)
}

let written = 0
for (const p of pages) {
  writePage(join(dist, p.path === '/' ? 'index.html' : `${p.path.slice(1)}.html`), page(p, p.path))
  written++
}
writePage(join(dist, '404.html'), page(notFoundSeo, '/this-page-does-not-exist'))

const today = new Date().toISOString().slice(0, 10)
const listed = pages.filter((p) => !p.noindex)
writePage(join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${listed.map((p) => `  <url><loc>${SITE_URL}${p.path}</loc><lastmod>${today}</lastmod><priority>${(p.priority ?? 0.5).toFixed(1)}</priority></url>`).join('\n')}
</urlset>
`)
writePage(join(dist, 'robots.txt'), `# Taupō Athletics Club — ${SITE_URL}
User-agent: *
Allow: /
Disallow: /getsetgo/
Disallow: /api/
Disallow: /admin/

Sitemap: ${SITE_URL}/sitemap.xml
`)

console.error = realError
rmSync(join(root, 'tmp', 'ssr'), { recursive: true, force: true })
console.log(`prerendered ${written} pages + 404, sitemap.xml (${listed.length} URLs), robots.txt`)
