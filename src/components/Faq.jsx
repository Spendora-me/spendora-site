import Kicker from './Kicker.jsx'
import { faqs } from '../content.js'

export default function Faq() {
  return (
    <section id="faq" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="section-head reveal">
          <Kicker>FAQ</Kicker>
          <h2>Questions brands ask us</h2>
        </div>
        <div className="faq">
          {faqs.map((f) => (
            <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>
          ))}
        </div>
      </div>
    </section>
  )
}
