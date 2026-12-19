import Eyebrow from './Eyebrow.jsx'
import { rules } from '../content.js'

export default function Rules() {
  return (
    <section id="rules">
      <div className="wrap">
        <div className="split-head">
          <div className="reveal">
            <Eyebrow n="01">How we're different</Eyebrow>
            <h2>We audit the spend. We don't take a <span className="serif">cut</span> of it.</h2>
          </div>
          <p className="reveal" style={{ '--d': '.1s' }}>Most ad partners are paid more when you spend more. We're paid to find the rupees you shouldn't be spending.</p>
        </div>
        <div className="diff-grid">
          {rules.map((r, i) => (
            <div className="diff reveal" key={r.title} style={{ '--d': `${i * 0.07}s` }}>
              <span className="no"><span className="x">✕</span><s>{r.not}</s></span>
              <h3>{r.title}</h3><p>{r.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
