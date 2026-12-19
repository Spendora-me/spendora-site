import Eyebrow from './Eyebrow.jsx'
import Icon from './Icon.jsx'
import { plans } from '../content.js'

export default function Pricing({ onPick }) {
  return (
    <section id="pricing" style={{ paddingTop: 40 }}>
      <div className="wrap">
        <div className="section-head center reveal">
          <Eyebrow n="05">Pricing</Eyebrow>
          <h2>Start small. Pay for what it <span className="serif">finds.</span></h2>
        </div>
        <div className="price-grid">
          {plans.map((p, i) => (
            <div data-tilt className={'price reveal' + (p.featured ? ' featured' : '')} key={p.name} style={{ '--d': `${i * 0.08}s` }}>
              {p.badge && <span className="badge">{p.badge}</span>}
              <h3>{p.label || p.name}</h3>
              <div className="amt">{p.price} <small>{p.unit}</small></div>
              <p className="sub">{p.sub}</p>
              <ul>{p.items.map((it) => <li key={it}>{it}</li>)}</ul>
              <a href="#contact" className={'btn ' + (p.featured ? 'btn-dark' : 'btn-light')} onClick={() => onPick(p.name)}>
                {p.cta} <span className="arrow"><Icon name="arrow" size={14} stroke={2.2} /></span>
              </a>
            </div>
          ))}
        </div>
        <p className="price-note reveal">Prices shown in Indian rupees. Selling in the US, UK or Europe? Ask us for a quote in your currency. <a href="/sample-audit/">See what an audit report looks like →</a></p>
      </div>
    </section>
  )
}
