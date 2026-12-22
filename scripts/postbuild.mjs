// GitHub Pages serves folders, so give each sub-page its own copy of the SPA shell.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'

const PAGES = {
  'sample-audit': ['Sample Profit Leak Audit', 'See what a Spendora audit report looks like, using a fictional brand and illustrative numbers.'],
  privacy: ['Privacy policy', 'What personal data Spendora collects, why, and the choices you have.'],
  cookies: ['Cookie policy', 'How spendora.me handles cookies and site statistics.'],
  terms: ['Terms and conditions', 'The terms for using spendora.me.'],
}

const html = readFileSync('dist/index.html', 'utf8')
for (const [slug, [name, description]] of Object.entries(PAGES)) {
  const title = `${name} | Spendora`
  const url = `https://spendora.me/${slug}/`
  mkdirSync(`dist/${slug}`, { recursive: true })
  writeFileSync(`dist/${slug}/index.html`, html
    .replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`)
    .replace(/(<link rel="canonical" href=")[^"]*/, `$1${url}`)
    .replace(/(<meta property="og:url" content=")[^"]*/, `$1${url}`)
    .replace(/(<meta (?:property="og|name="twitter):title" content=")[^"]*/g, `$1${title}`)
    .replace(/(<meta (?:name="description"|property="og:description"|name="twitter:description") content=")[^"]*/g, `$1${description}`))
}
