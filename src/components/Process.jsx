import Kicker from './Kicker.jsx'
import { steps } from '../content.js'

export default function Process() {
  return (
    <section id="process" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="section-head reveal">
          <Kicker>How it works</Kicker>
          <h2>From raw exports to a ranked fix list</h2>
        </div>
        <div className="steps">
          {steps.map((s) => (
            <div className="step reveal" key={s.title}><span className="when">{s.when}</span><h3>{s.title}</h3><p>{s.text}</p></div>
          ))}
        </div>
      </div>
    </section>
  )
}
