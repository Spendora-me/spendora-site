import { useMemo, useState } from 'react'
import Kicker from './Kicker.jsx'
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

  return (
    <section id="calculator">
      <div className="wrap">
        <div className="section-head reveal">
          <Kicker>Two-minute check</Kicker>
          <h2>What's your ROAS really worth?</h2>
          <p>Move the sliders to match your business. This uses only the numbers you enter. It's simple arithmetic, not a prediction.</p>
        </div>
        <div className="calc">
          <div className="calc-inputs reveal">
            {fields.map((f) => (
              <div className="field" key={f.key}>
                <label htmlFor={f.key}>{f.label} <output>{f.fmt(v[f.key])}</output></label>
                <input type="range" id={f.key} min={f.min} max={f.max} step={f.step} value={v[f.key]}
                  onChange={(e) => setV({ ...v, [f.key]: +e.target.value })} />
                {f.hint && <small>{f.hint}</small>}
              </div>
            ))}
          </div>
          <div className="calc-out reveal" aria-live="polite">
            <div className="out-big">
              <div className="metric"><div className="lbl">ROAS you see</div><div className="val">{v.roas.toFixed(1)}x</div></div>
              <div className={'metric ' + (out.poas >= 1 ? 'good' : 'bad')}><div className="lbl">Profit per ₹1 of ads</div><div className="val">{out.poas.toFixed(2)}x</div></div>
            </div>
            <div className="out-rows">
              <div><span>Revenue the platform reports</span><b>{inr(out.rev)}</b></div>
              <div><span>Revenue actually delivered</span><b>{inr(out.delivered)}</b></div>
              <div><span>Product cost of delivered orders</span><b>−{inr(out.cogsCost)}</b></div>
              <div><span>Shipping, payment and RTO costs</span><b>−{inr(out.shipCost)}</b></div>
              <div><span>Ad spend</span><b>−{inr(v.spend)}</b></div>
              <div><span><strong>Profit left after ads</strong></span><b>{inr(out.profit)}</b></div>
              <div><span>Break-even ROAS for your numbers</span><b>{out.breakEven ? out.breakEven.toFixed(2) + 'x' : 'Not reachable'}</b></div>
            </div>
            <div className={'verdict' + (warn ? ' warn' : '')}>{verdict}</div>
            <p className="calc-note">Simplified on purpose: it excludes discounts, GST, packaging, staff and fixed costs, and assumes RTO stock is resold. A real audit works campaign by campaign with your actual data.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
