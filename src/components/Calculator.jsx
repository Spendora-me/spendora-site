import { useMemo, useState } from 'react'
import Eyebrow from './Eyebrow.jsx'
import { inr } from '../format.js'

const fields = [
  { key: 'spend', label: 'Monthly ad spend', min: 50000, max: 5000000, step: 25000, fmt: inr },
  { key: 'roas', label: 'ROAS shown in Ads Manager', min: 0.5, max: 10, step: 0.1, fmt: (v) => v.toFixed(1) + 'x' },
  { key: 'aov', label: 'Average order value', min: 200, max: 10000, step: 50, fmt: inr },
  { key: 'cogs', label: 'Product cost (COGS) as % of price', min: 5, max: 80, step: 1, fmt: (v) => v + '%' },
  { key: 'rto', label: 'Orders returned to origin (RTO)', min: 0, max: 50, step: 1, fmt: (v) => v + '%', hint: 'Share of orders that are never delivered.' },
  { key: 'ship', label: 'Shipping + payment cost per order', min: 0, max: 500, step: 5, fmt: inr, hint: 'Charged on every order. RTO orders are charged again for the return trip.' },
]

// Pure arithmetic on the visitor's own inputs. No benchmarks or predictions.
export function computePoas({ spend, roas, aov, cogs, rto, ship }) {
  const c = cogs / 100, r = rto / 100
  const rev = spend * roas
  const orders = rev / aov
  const delivered = rev * (1 - r)
  const cogsCost = delivered * c
  const shipCost = orders * ship * (1 + r)
  const contribution = delivered - cogsCost - shipCost
  const perRupee = (1 - r) * (1 - c) - (ship / aov) * (1 + r)
  return {
    rev, delivered, cogsCost, shipCost,
    profit: contribution - spend,
    poas: contribution / spend,
    breakEven: perRupee > 0 ? 1 / perRupee : null,
  }
}

export default function Calculator() {
  const [v, setV] = useState({ spend: 500000, roas: 3, aov: 1200, cogs: 35, rto: 15, ship: 120 })
  const out = useMemo(() => computePoas(v), [v])

  let verdict, warn = true
  if (out.breakEven === null) {
    verdict = 'With these costs, every order loses money before ads. No ROAS fixes that; pricing and costs come first.'
  } else if (out.profit < 0) {
    verdict = `A ${v.roas.toFixed(1)}x ROAS looks fine, but on these numbers you lose about ${inr(-out.profit)} a month after ads. You need roughly ${out.breakEven.toFixed(1)}x just to break even.`
  } else {
    warn = false
    verdict = `On these numbers the ads make about ${inr(out.profit)} a month. The audit shows which campaigns earn it and which ones eat into it.`
  }

  const pct = (f) => `${((v[f.key] - f.min) / (f.max - f.min)) * 100}%`
  const base = Math.max(out.rev, 1)
  const rows = [
    ['Revenue the platform reports', inr(out.rev), out.rev, 'var(--teal)'],
    ['Revenue actually delivered', inr(out.delivered), out.delivered, 'var(--teal)'],
    ['Product cost of delivered orders', '−' + inr(out.cogsCost), out.cogsCost, 'var(--amber)'],
    ['Shipping, payment and RTO costs', '−' + inr(out.shipCost), out.shipCost, 'var(--amber)'],
    ['Ad spend', '−' + inr(v.spend), v.spend, 'var(--amber)'],
  ]

  return (
    <section id="calculator">
      <div className="wrap">
        <div className="section-head center reveal">
          <Eyebrow n="03">Two-minute check</Eyebrow>
          <h2>What's your ROAS <span className="serif">really</span> worth?</h2>
          <p>Move the sliders to match your business. This uses only the numbers you enter. It's simple arithmetic, not a prediction.</p>
        </div>
        <div className="calc-shell reveal">
          <div className="calc-inputs">
            {fields.map((f) => (
              <div className="field" key={f.key}>
                <label htmlFor={f.key}>{f.label} <output>{f.fmt(v[f.key])}</output></label>
                <input type="range" id={f.key} min={f.min} max={f.max} step={f.step} value={v[f.key]} style={{ '--p': pct(f) }}
                  onChange={(e) => setV({ ...v, [f.key]: +e.target.value })} />
                {f.hint && <small>{f.hint}</small>}
              </div>
            ))}
          </div>
          <div className="calc-out" aria-live="polite">
            <div className="compare">
              <div className="metric"><div className="lbl">ROAS you see</div><div className="val">{v.roas.toFixed(1)}x</div></div>
              <div className={'metric ' + (out.poas >= 1 ? 'good' : 'bad')}><div className="lbl">Profit per ₹1 of ads</div><div className="val">{out.poas.toFixed(2)}x</div></div>
            </div>
            <div className="waterfall">
              {rows.map(([label, val, n, color]) => (
                <div className="wf" key={label}>
                  <span>{label}</span><b>{val}</b>
                  <span className="track"><i style={{ width: `${Math.min(100, (n / base) * 100)}%`, background: color }} /></span>
                </div>
              ))}
              <div className="wf total"><span>Profit left after ads</span><b style={{ color: out.profit < 0 ? 'var(--amber-text)' : 'var(--teal-text)' }}>{inr(out.profit)}</b></div>
              <div className="wf"><span>Break-even ROAS for your numbers</span><b>{out.breakEven ? out.breakEven.toFixed(2) + 'x' : 'Not reachable'}</b></div>
            </div>
            <div className={'verdict' + (warn ? ' warn' : '')}><span className="dot" />{verdict}</div>
            <p className="calc-note">Simplified on purpose: it excludes discounts, GST, packaging, staff and fixed costs, and assumes RTO stock is resold. A real audit works campaign by campaign with your actual data.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
