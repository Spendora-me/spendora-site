import Eyebrow from './Eyebrow.jsx'
import { faqs, CONTACT_HINT } from '../content.js'

export default function Faq() {
  return (
    <section id="faq" style={{ paddingTop: 40 }}>
      <div className="wrap faq-grid">
        <div className="section-head reveal">
          <Eyebrow n="07">FAQ</Eyebrow>
          <h2>Questions brands <span className="serif">ask</span> us</h2>
          <p>{CONTACT_HINT}</p>
        </div>
        <div className="faq reveal" style={{ '--d': '.1s' }}>
          {faqs.map((f, i) => (
            <details key={f.q} open={i === 0}><summary>{f.q}</summary><p>{f.a}</p></details>
          ))}
        </div>
      </div>
    </section>
  )
}
