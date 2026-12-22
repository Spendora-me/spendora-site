import Logo from './Logo.jsx'
import { CONTACT_EMAIL } from '../config.js'

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="foot">
          <div><Logo /><p>Ad-spend audits that measure profit, not just ROAS. For D2C brands on Meta and Google.</p></div>
          <div className="foot-links">
            <div><h4>Explore</h4><a href="#leaks">What we find</a><a href="#calculator">ROAS check</a><a href="/sample-audit/">Sample audit</a><a href="#pricing">Pricing</a><a href="#faq">FAQ</a></div>
            <div><h4>Contact</h4><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a><a href="#contact">Request an audit</a></div>
          </div>
        </div>
        <div className="copy"><span>© {new Date().getFullYear()} Spendora. All rights reserved.</span><nav className="copy-links" aria-label="Policies"><a href="/privacy/">Privacy</a><a href="/cookies/">Cookies</a><a href="/terms/">Terms</a></nav><span>Not affiliated with Meta or Google.</span></div>
      </div>
      <div className="giant" aria-hidden="true">spendora</div>
    </footer>
  )
}
