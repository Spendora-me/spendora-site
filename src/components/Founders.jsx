import Kicker from './Kicker.jsx'
import { founders } from '../content.js'

export default function Founders() {
  return (
    <section id="team">
      <div className="wrap">
        <div className="section-head reveal">
          <Kicker>Who's behind it</Kicker>
          <h2>Built by two founders who sit on both sides of the ledger</h2>
        </div>
        <div className="founders">
          {founders.map((f) => (
            <div className="founder reveal" key={f.title}>
              <div className="avatar">{f.initials}</div>
              <div><h3>{f.title}</h3><p>{f.text}</p></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
