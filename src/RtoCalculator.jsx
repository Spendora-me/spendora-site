import { useState } from 'react'
import { CURRENCIES, CurrencySwitch, money, useCurrency } from './currency.jsx'

// Example starting values, not benchmarks or exchange-rate conversions.
const MONEY = {
  INR: { ship: 80, ret: 80, fee: 40, ad: 300, adMax: 2000, adStep: 10 },
  USD: { ship: 6, ret: 6, fee: 2, ad: 16, adMax: 100, adStep: 1 },
  GBP: { ship: 5, ret: 5, fee: 2, ad: 13, adMax: 80, adStep: 1 },
  EUR: { ship: 5, ret: 5, fee: 2, ad: 14, adMax: 90, adStep: 1 },
}

// Profit per order placed. Returned stock is assumed resaleable.
export function computeRto({ orders, aov, cogs, ship, ret, fee, gateway, ad, codShare, codRto, preRto }) {
  const margin = aov * (1 - cogs / 100)
  const rc = codRto / 100, rp = preRto / 100
  const cod = (1 - rc) * (margin - fee) - ship - rc * ret - ad
  const prepaid = (1 - rp) * margin - ship - rp * ret - (gateway / 100) * aov - ad
  const codOrders = orders * (codShare / 100)
  const recover = margin - fee + ret // gained when one COD return becomes a delivery
  return {
    cod, prepaid,
    monthly: codOrders * cod + (orders - codOrders) * prepaid,
    wasted: ship + ret + ad,
    returned: codOrders * rc,
    // COD return rate at which profit per COD order is zero
    breakEven: recover > 0 ? (margin - fee - ship - ad) / recover : -1,
    gain5: codOrders * (Math.min(5, codRto) / 100) * recover,
  }
}

export const defaultsFor = (cur) => ({
  orders: 1000, aov: CURRENCIES[cur].aov.def, cogs: 35, gateway: 2, codShare: 60, codRto: 25, preRto: 5,
  ship: MONEY[cur].ship, ret: MONEY[cur].ret, fee: MONEY[cur].fee, ad: MONEY[cur].ad,
})

export default function RtoCalculator() {
  const { cur } = useCurrency()
  return <Form key={cur} cur={cur} />
}

function Form({ cur }) {
  const C = CURRENCIES[cur], M = MONEY[cur]
  const [v, setV] = useState(() => defaultsFor(cur))
  const m = (x) => money(x, cur, { maximumFractionDigits: cur === 'INR' ? 0 : 2 })
  const big = (x) => money(x, cur)
  const pc = (x) => x + '%'
  const fields = [
    ['orders', 'Orders per month', { min: 50, max: 20000, step: 50 }, (x) => x.toLocaleString(C.locale)],
    ['aov', 'Average order value', C.aov, m],
    ['cogs', 'Product cost as % of price', { min: 5, max: 80, step: 1 }, pc],
    ['ad', 'Ad cost per order placed', { min: 0, max: M.adMax, step: M.adStep }, m],
    ['codShare', 'Share of orders that are COD', { min: 0, max: 100, step: 1 }, pc],
    ['codRto', 'RTO rate on COD orders', { min: 0, max: 80, step: 1 }, pc],
    ['preRto', 'RTO rate on prepaid orders', { min: 0, max: 50, step: 1 }, pc],
    ['ship', 'Shipping to the customer', C.ship, m],
    ['ret', 'Return shipping per RTO', C.ship, m],
    ['fee', 'COD fee per delivered order', C.ship, m],
    ['gateway', 'Payment gateway fee on prepaid', { min: 0, max: 5, step: 0.1 }, (x) => x.toFixed(1) + '%'],
  ]
  const o = computeRto(v)
  const be = o.breakEven < 0 ? 'Not reachable' : o.breakEven >= 1 ? 'Above 100%' : (o.breakEven * 100).toFixed(0) + '%'
  const verdict = o.breakEven < 0
    ? 'On these numbers a COD order loses money even if every parcel is delivered. Look at price, product cost and ad cost before RTO.'
    : o.cod < 0
      ? `COD orders lose money at a ${v.codRto}% RTO rate. You need to bring it below about ${be} to break even on them.`
      : `COD orders stay profitable until RTO reaches about ${be}. You entered ${v.codRto}%.`

  return (
    <>
    <div className="calc-shell">
      <div className="calc-inputs">
        <div className="calc-top"><span>Your numbers</span><CurrencySwitch /></div>
        {fields.map(([key, label, r, fmt]) => (
          <div className="field" key={key}>
            <label htmlFor={'r-' + key}>{label} <output>{fmt(v[key])}</output></label>
            <input type="range" id={'r-' + key} min={r.min} max={r.max} step={r.step} value={v[key]} aria-valuetext={fmt(v[key])}
              style={{ '--p': `${((v[key] - r.min) / (r.max - r.min)) * 100}%` }}
              onChange={(e) => setV({ ...v, [key]: +e.target.value })} />
          </div>
        ))}
        <button type="button" className="calc-reset" onClick={() => setV(defaultsFor(cur))}>Reset to example values</button>
      </div>
      <div className="calc-out" aria-live="polite">
       <div className="calc-stick">
        <div className="compare">
          <div className={'metric ' + (o.cod >= 0 ? 'good' : 'bad')}><div className="lbl">Profit per COD order</div><div className="val">{m(o.cod)}</div></div>
          <div className={'metric ' + (o.prepaid >= 0 ? 'good' : 'bad')}><div className="lbl">Profit per prepaid order</div><div className="val">{m(o.prepaid)}</div></div>
        </div>
        <div className="waterfall">
          <div className="wf"><span>Break-even RTO rate for COD</span><b>{be}</b></div>
          <div className="wf"><span>COD orders returned each month</span><b>{Math.round(o.returned).toLocaleString(C.locale)}</b></div>
          <div className="wf"><span>Cash spent on each returned COD order</span><b>{m(o.wasted)}</b></div>
          <div className="wf"><span>Cash spent on COD returns each month</span><b>{big(o.returned * o.wasted)}</b></div>
          <div className="wf"><span>Gain if COD RTO falls by {Math.min(5, v.codRto)} points</span><b>{big(o.gain5)} / month</b></div>
          <div className="wf total"><span>Monthly profit after ads</span><b style={{ color: o.monthly < 0 ? 'var(--amber-text)' : 'var(--teal-text)' }}>{big(o.monthly)}</b></div>
        </div>
        <div className={'verdict' + (o.cod < 0 ? ' warn' : '')}><span className="dot" />{verdict}</div>
       </div>
      </div>
    </div>
    <p className="calc-note">The starting values are examples, not industry averages. The result leaves out tax, discounts, packaging, staff and fixed costs, and assumes returned stock can be resold at full price.</p>
    </>
  )
}
