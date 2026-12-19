import Kicker from './Kicker.jsx'
import { plans } from '../content.js'

export default function Pricing({ onPick }) {
  return (
    <section className="pricing" id="pricing">
      <div className="wrap">
        <div className="section-head reveal">
          <Kicker>Pricing</Kicker>
          <h2>Start small. Pay for what it finds.</h2>
        </div>
        <div className="price-grid">
          {plans.map((p) => (
            <div className={'price reveal' + (p.featured ? ' featured' : '')} key={p.name}>
              {p.badge && <span className="badge">{p.badge}</span>}
              <h3>{p.label || p.name}</h3>
              <div className="amt">{p.price} <small>{p.unit}</small></div>
              <p className="sub">{p.sub}</p>
              <ul>{p.items.map((i) => <li key={i}>{i}</li>)}</ul>
              <a href="#contact" className={'btn ' + (p.featured ? 'btn-primary' : 'btn-ghost')} onClick={() => onPick(p.name)}>{p.cta}</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
