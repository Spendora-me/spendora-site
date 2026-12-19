import Eyebrow from './Eyebrow.jsx'
import { steps } from '../content.js'

export default function Process() {
  return (
    <section id="process" style={{ paddingTop: 40 }}>
      <div className="wrap">
        <div className="section-head reveal">
          <Eyebrow n="04">How it works</Eyebrow>
          <h2>From raw exports to a <span className="serif">ranked</span> fix list</h2>
        </div>
        <div className="steps">
          {steps.map((s, i) => (
            <div className="step reveal" key={s.title} style={{ '--d': `${i * 0.08}s` }}>
              <div className="dotnum">{String(i + 1).padStart(2, '0')}</div>
              <span className="when">{s.when}</span><h3>{s.title}</h3><p>{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
