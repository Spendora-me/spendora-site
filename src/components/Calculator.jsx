import { useEffect, useMemo, useState } from 'react'
import Eyebrow from './Eyebrow.jsx'
import { CURRENCIES, CurrencySwitch, money, useCurrency } from '../currency.jsx'
import { useTween } from '../hooks/useTween.js'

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

function Num({ value, fmt }) {
  const v = useTween(value, 500)
  return <>{fmt(v)}</>
}

export default function Calculator() {
  const { cur } = useCurrency()
  const C = CURRENCIES[cur]
  const m = (n) => money(n, cur)
  const [v, setV] = useState({ spend: C.spend.def, roas: 3, aov: C.aov.def, cogs: 35, rto: 15, ship: C.ship.def })
  // Currency change: reset money inputs to that market's defaults (not an FX conversion).
  useEffect(() => { setV((p) => ({ ...p, spend: C.spend.def, aov: C.aov.def, ship: C.ship.def })) }, [cur])

  const fields = [
    { key: 'spend', label: 'Monthly ad spend', ...C.spend, fmt: m },
    { key: 'roas', label: 'ROAS shown in Ads Manager', min: 0.5, max: 10, step: 0.1, fmt: (x) => x.toFixed(1) + 'x' },
    { key: 'aov', label: 'Average order value', ...C.aov, fmt: m },
    { key: 'cogs', label: 'Product cost (COGS) as % of price', min: 5, max: 80, step: 1, fmt: (x) => x + '%' },
    { key: 'rto', label: 'Orders never delivered (RTO / returns)', min: 0, max: 50, step: 1, fmt: (x) => x + '%', hint: 'Share of orders that come back or are never delivered.' },
    { key: 'ship', label: 'Shipping + payment cost per order', ...C.ship, fmt: (x) => money(x, cur, { maximumFractionDigits: x % 1 ? 1 : 0 }), hint: 'Charged on every order. Returned orders are charged again for the return trip.' },
  ]
  const out = useMemo(() => computePoas(v), [v])

  let verdict, warn = true
  if (out.breakEven === null) {
    verdict = 'With these costs, every order loses money before ads. No ROAS fixes that; pricing and costs come first.'
  } else if (out.profit < 0) {
    verdict = `A ${v.roas.toFixed(1)}x ROAS looks fine, but on these numbers you lose about ${m(-out.profit)} a month after ads. You need roughly ${out.breakEven.toFixed(1)}x just to break even.`
  } else {
    warn = false
    verdict = `On these numbers the ads make about ${m(out.profit)} a month. The audit shows which campaigns earn it and which ones eat into it.`
  }
  const pct = (f) => `${((v[f.key] - f.min) / (f.max - f.min)) * 100}%`
  const base = Math.max(out.rev, 1)
  const rows = [
    ['Revenue the platform reports', out.rev, 1, 'var(--teal)'],
    ['Revenue actually delivered', out.delivered, 1, 'var(--teal)'],
    ['Product cost of delivered orders', out.cogsCost, -1, 'var(--amber)'],
    ['Shipping, payment and return costs', out.shipCost, -1, 'var(--amber)'],
    ['Ad spend', v.spend, -1, 'var(--amber)'],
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
            <div className="calc-top"><span>Your numbers</span><CurrencySwitch /></div>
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
              <div className="metric"><div className="lbl">ROAS you see</div><div className="val"><Num value={v.roas} fmt={(x) => x.toFixed(1) + 'x'} /></div></div>
              <div className={'metric ' + (out.poas >= 1 ? 'good' : 'bad')}><div className="lbl">Profit per {C.symbol}1 of ads</div><div className="val"><Num value={out.poas} fmt={(x) => x.toFixed(2) + 'x'} /></div></div>
            </div>
            <div className="waterfall">
              {rows.map(([label, n, sign, color]) => (
                <div className="wf" key={label}>
                  <span>{label}</span><b>{sign < 0 ? '−' : ''}<Num value={n} fmt={m} /></b>
                  <span className="track"><i style={{ width: `${Math.min(100, (n / base) * 100)}%`, background: color }} /></span>
                </div>
              ))}
              <div className="wf total"><span>Profit left after ads</span><b style={{ color: out.profit < 0 ? 'var(--amber-text)' : 'var(--teal-text)' }}><Num value={out.profit} fmt={m} /></b></div>
              <div className="wf"><span>Break-even ROAS for your numbers</span><b>{out.breakEven ? out.breakEven.toFixed(2) + 'x' : 'Not reachable'}</b></div>
            </div>
            <div className={'verdict' + (warn ? ' warn' : '')}><span className="dot" />{verdict}</div>
            <p className="calc-note">Simplified on purpose: it excludes discounts, sales tax/VAT/GST, packaging, staff and fixed costs, and assumes returned stock is resold. A real audit works campaign by campaign with your actual data.</p>
            <p className="calc-note"><a href="/rto-cod-profit-calculator/">Selling cash on delivery? Compare COD and prepaid profit →</a></p>
          </div>
        </div>
      </div>
    </section>
  )
}
