// Writes each page as full HTML (so crawlers that don't run JavaScript can read it),
// plus sitemap.xml and robots.txt.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { PAGES, jsonLd, pageUrl, render } from '../dist-ssr/entry-server.js'

const shell = readFileSync('dist/index.html', 'utf8')
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const swap = (html, re, value) => {
  if (!html.match(re)) throw new Error(`postbuild: nothing matches ${re}`)
  return html.replace(re, (_, before) => before + value)
}

for (const [path, { title, description }] of Object.entries(PAGES)) {
  let html = swap(shell, /(<title>)[^<]*/, esc(title))
  html = swap(html, /(<link rel="canonical" href=")[^"]*/, pageUrl(path))
  html = swap(html, /(<meta property="og:url" content=")[^"]*/, pageUrl(path))
  if (path !== '/') html = swap(html, /(<meta (?:property="og|name="twitter):title" content=")[^"]*/g, esc(title))
  html = swap(html, /(<meta (?:name="description"|property="og:description"|name="twitter:description") content=")[^"]*/g, esc(description))
  const ld = JSON.stringify(jsonLd(path)).replace(/</g, '\\u003c')
  html = html.replace('</head>', () => `  <script type="application/ld+json">${ld}</script>\n</head>`)
  if (!html.includes('<div id="root"></div>')) throw new Error('postbuild: #root not found')
  html = html.replace('<div id="root"></div>', () => `<div id="root">${render(path)}</div>`)
  const dir = path === '/' ? 'dist' : `dist${path}`
  mkdirSync(dir, { recursive: true })
  writeFileSync(`${dir}/index.html`, html)
}

writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${Object.keys(PAGES).map((p) => `  <url><loc>${pageUrl(p)}</loc></url>`).join('\n')}
</urlset>
`)
writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${pageUrl('/')}sitemap.xml\n`)
rmSync('dist-ssr', { recursive: true })
