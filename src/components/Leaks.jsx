import Kicker from './Kicker.jsx'
import { leaks } from '../content.js'

export default function Leaks() {
  return (
    <section className="leaks" id="leaks">
      <div className="wrap">
        <div className="section-head reveal">
          <Kicker>What we look for</Kicker>
          <h2>Six places ad money quietly disappears</h2>
          <p>Ad platforms see clicks and purchases. They don't see your margins, your returns or your warehouse. That's the gap we work in.</p>
        </div>
        <div className="leak-grid">
          {leaks.map((l, i) => (
            <div className="card reveal" key={l.title}>
              <span className="num">LEAK {String(i + 1).padStart(2, '0')}</span><h3>{l.title}</h3><p>{l.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
