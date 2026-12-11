import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { ROUTES, SITE_URL, canonicalUrl, type Page } from './src/data/routes'

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

/**
 * After the build, write one HTML file per public page (e.g. dist/mentoring.html,
 * served at /mentoring) with that page's title, description and canonical URL,
 * so search engines see the right details without running JavaScript.
 * Also writes sitemap.xml.
 */
function seoPages(): Plugin {
  let outDir = 'dist'
  return {
    name: 'km-seo-pages',
    apply: 'build',
    configResolved(c) { outDir = resolve(c.root, c.build.outDir) },
    closeBundle() {
      const base = readFileSync(resolve(outDir, 'index.html'), 'utf8')
      const pages = (Object.keys(ROUTES) as Page[]).filter(p => ROUTES[p].sitemap)

      for (const page of pages) {
        const r = ROUTES[page]
        const url = canonicalUrl(page)
        const html = base
          .replace(/<title>[^<]*<\/title>/, `<title>${esc(r.title)}</title>`)
          .replace(/(<meta name="description" content=")[^"]*/, `$1${esc(r.description)}`)
          .replace(/(<link rel="canonical" href=")[^"]*/, `$1${url}`)
          .replace(/(<meta property="og:url" content=")[^"]*/, `$1${url}`)
          .replace(/(<meta property="og:title" content=")[^"]*/, `$1${esc(r.title)}`)
          .replace(/(<meta property="og:description" content=")[^"]*/, `$1${esc(r.description)}`)
          .replace(/(<meta name="twitter:title" content=")[^"]*/, `$1${esc(r.title)}`)
          .replace(/(<meta name="twitter:description" content=")[^"]*/, `$1${esc(r.description)}`)
        const file = r.path === '/' ? 'index.html' : `${r.path.slice(1)}.html`
        writeFileSync(resolve(outDir, file), html)
      }

      const today = new Date().toISOString().slice(0, 10)
      const urls = pages.map(p => `  <url>
    <loc>${SITE_URL}${ROUTES[p].path}</loc>
    <lastmod>${today}</lastmod>
    <priority>${(ROUTES[p].priority ?? 0.5).toFixed(1)}</priority>
  </url>`).join('\n')
      writeFileSync(resolve(outDir, 'sitemap.xml'),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`)
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), seoPages()],
})
