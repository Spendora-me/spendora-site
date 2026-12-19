import Eyebrow from './Eyebrow.jsx'
import { founders } from '../content.js'

export default function Founders() {
  return (
    <section id="team" style={{ paddingTop: 40 }}>
      <div className="wrap">
        <div className="split-head">
          <div className="reveal">
            <Eyebrow n="06">Who's behind it</Eyebrow>
            <h2>Two founders, both sides of the <span className="serif">ledger</span></h2>
          </div>
          <p className="reveal" style={{ '--d': '.1s' }}>One knows how the ad platforms bid and report. The other knows where margins hide in COGS, inventory and returns.</p>
        </div>
        <div className="founders">
          {founders.map((f, i) => (
            <div className="founder reveal" key={f.title} style={{ '--d': `${i * 0.08}s` }}>
              <div className="avatar">{f.initials}</div>
              <div><h3>{f.title}</h3><p>{f.text}</p></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
