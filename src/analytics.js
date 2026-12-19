import { CF_ANALYTICS_TOKEN } from './config.js'

// Loads Cloudflare Web Analytics only when a token is configured.
export function loadAnalytics() {
  if (!CF_ANALYTICS_TOKEN || typeof document === 'undefined') return
  if (document.querySelector('script[data-cf-beacon]')) return
  const s = document.createElement('script')
  s.defer = true
  s.src = 'https://static.cloudflareinsights.com/beacon.min.js'
  s.setAttribute('data-cf-beacon', JSON.stringify({ token: CF_ANALYTICS_TOKEN }))
  document.head.appendChild(s)
}
