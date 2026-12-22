// Every public page: used by the pre-render step for titles, descriptions, canonicals and the sitemap.
export const SITE = 'https://spendora.me'
export const SOCIALS = {
  X: 'https://x.com/spendorahq',
  LinkedIn: 'https://www.linkedin.com/company/spendorahq/',
  Instagram: 'https://www.instagram.com/spendorahq/',
}
export const TAGLINE = 'Find where your ad spend leaks'
export const PAGES = {
  '/': {
    title: 'Spendora | Find where your ad spend leaks on Meta & Google',
    description: "Find where your ad spend leaks. Spendora audits D2C brands' Meta and Google ads against margins, returns and stock. We don't run your ads.",
  },
  '/rto-cod-profit-calculator': {
    name: 'RTO and COD profit calculator',
    title: 'RTO and COD Profit Calculator (Free) | Spendora',
    description: 'See what you really earn on COD and prepaid orders after RTO, shipping, product cost and ads. Free calculator with your break-even RTO rate.',
  },
  '/sample-audit': {
    name: 'Sample audit',
    title: 'Sample Profit Leak Audit | Spendora',
    description: 'See what a Spendora audit report looks like, using a fictional brand and illustrative numbers.',
  },
  '/privacy': { name: 'Privacy policy', title: 'Privacy policy | Spendora', description: 'What personal data Spendora collects, why, and the choices you have.' },
  '/cookies': { name: 'Cookie policy', title: 'Cookie policy | Spendora', description: 'How spendora.me handles cookies and site statistics.' },
  '/terms': { name: 'Terms and conditions', title: 'Terms and conditions | Spendora', description: 'The terms for using spendora.me.' },
}
export const pageUrl = (path) => SITE + (path === '/' ? '/' : path + '/')

// Facts only: anything added here must also be true and visible on the site.
export function jsonLd(path) {
  const org = { '@type': 'Organization', '@id': SITE + '/#org', name: 'Spendora', slogan: TAGLINE, url: SITE + '/', logo: SITE + '/logo.png', email: 'growth@spendora.me', sameAs: Object.values(SOCIALS), description: PAGES['/'].description }
  const graph = path === '/'
    ? [org, { '@type': 'WebSite', '@id': SITE + '/#site', name: 'Spendora', url: SITE + '/', publisher: { '@id': SITE + '/#org' } }]
    : [{ '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Spendora', item: SITE + '/' },
        { '@type': 'ListItem', position: 2, name: PAGES[path].name, item: pageUrl(path) },
      ] }]
  return { '@context': 'https://schema.org', '@graph': graph }
}
