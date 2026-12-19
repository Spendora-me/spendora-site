// GitHub Pages serves folders, so give /sample-audit/ its own copy of the SPA shell.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
const html = readFileSync('dist/index.html', 'utf8')
mkdirSync('dist/sample-audit', { recursive: true })
writeFileSync('dist/sample-audit/index.html', html
  .replace(/<title>[^<]*<\/title>/, '<title>Sample Profit Leak Audit | Spendora</title>')
  .replace(/(<meta property="og:url" content=")[^"]*/, '$1https://spendora.me/sample-audit/')
  .replace(/<link rel="canonical" href="[^"]*"/, '<link rel="canonical" href="https://spendora.me/sample-audit/"')
  .replace(/(<meta property="og:title" content=")[^"]*/, '$1Sample Profit Leak Audit | Spendora'))
