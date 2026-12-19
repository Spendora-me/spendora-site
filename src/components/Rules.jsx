import Kicker from './Kicker.jsx'
import { rules } from '../content.js'

export default function Rules() {
  return (
    <section id="rules">
      <div className="wrap">
        <div className="section-head reveal">
          <Kicker>How we're different</Kicker>
          <h2>We audit the spend. We don't take a cut of it.</h2>
          <p>Most ad partners are paid more when you spend more. We're paid to find the rupees you shouldn't be spending.</p>
        </div>
        <div className="rules-grid">
          {rules.map((r) => (
            <div className="rule reveal" key={r.title}><s>{r.not}</s><h3>{r.title}</h3><p>{r.text}</p></div>
          ))}
        </div>
      </div>
    </section>
  )
}
