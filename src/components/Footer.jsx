import Logo from './Logo.jsx'
import { CONTACT_EMAIL, CONTACT_PHONE, CONTACT_PHONE_HREF } from '../config.js'
import { SOCIALS } from '../pages.js'

const GLYPHS = {
  X: <path fill="currentColor" d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />,
  LinkedIn: <path fill="currentColor" d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56z" />,
  Instagram: <g fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.2" cy="6.8" r=".6" fill="currentColor" /></g>,
}

export default function Footer({ base = '' }) {
  return (
    <footer>
      <div className="wrap">
        <div className="foot">
          <div><Logo base={base} /><p>Ad-spend audits that measure profit, not just ROAS. For D2C brands on Meta and Google.</p>
            <div className="socials">
              {Object.entries(SOCIALS).map(([name, url]) => (
                <a key={name} href={url} target="_blank" rel="noopener noreferrer" aria-label={`Spendora on ${name}`} title={name}><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">{GLYPHS[name]}</svg></a>
              ))}
            </div>
          </div>
          <div className="foot-links">
            <div><h3>Explore</h3><a href={base + '#leaks'}>What we find</a><a href={base + '#calculator'}>ROAS check</a><a href="/rto-cod-profit-calculator/">RTO calculator</a><a href="/sample-audit/">Sample audit</a><a href={base + '#pricing'}>Pricing</a><a href={base + '#faq'}>FAQ</a></div>
            <div><h3>Contact</h3><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a><a href={CONTACT_PHONE_HREF}>{CONTACT_PHONE}</a><a href={base + '#contact'}>Request an audit</a></div>
          </div>
        </div>
        <div className="copy"><span>© {new Date().getFullYear()} Spendora. All rights reserved.</span><nav className="copy-links" aria-label="Policies"><a href="/privacy/">Privacy</a><a href="/cookies/">Cookies</a><a href="/terms/">Terms</a></nav><span>Not affiliated with Meta or Google.</span></div>
      </div>
      <div className="giant" aria-hidden="true">spendora</div>
    </footer>
  )
}
