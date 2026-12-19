import { createContext, useContext } from 'react'

// Site-wide currency. Ranges and defaults are per-market sensible values for the
// calculator; they are NOT exchange-rate conversions of each other.
export const CURRENCIES = {
  INR: {
    code: 'INR', symbol: '₹', label: 'India', locale: 'en-IN',
    spend: { min: 50000, max: 5000000, step: 25000, def: 500000 },
    aov: { min: 200, max: 10000, step: 50, def: 1200 },
    ship: { min: 0, max: 500, step: 5, def: 120 },
    spendBands: ['Under ₹3 lakh', '₹3–10 lakh', '₹10–30 lakh', 'Over ₹30 lakh'],
    // Illustrative dashboard figures (labelled as such on the page)
    demo: { leak: 238000, leaks: [110000, 82000, 46000], spend: 900000 },
  },
  USD: {
    code: 'USD', symbol: '$', label: 'US', locale: 'en-US',
    spend: { min: 1000, max: 150000, step: 500, def: 10000 },
    aov: { min: 10, max: 400, step: 1, def: 60 },
    ship: { min: 0, max: 40, step: 0.5, def: 8 },
    spendBands: ['Under $5k', '$5k–15k', '$15k–50k', 'Over $50k'],
    demo: { leak: 18400, leaks: [8500, 6300, 3600], spend: 70000 },
  },
  GBP: {
    code: 'GBP', symbol: '£', label: 'UK', locale: 'en-GB',
    spend: { min: 1000, max: 120000, step: 500, def: 8000 },
    aov: { min: 10, max: 350, step: 1, def: 50 },
    ship: { min: 0, max: 30, step: 0.5, def: 6 },
    spendBands: ['Under £4k', '£4k–12k', '£12k–40k', 'Over £40k'],
    demo: { leak: 14600, leaks: [6800, 5000, 2800], spend: 56000 },
  },
  EUR: {
    code: 'EUR', symbol: '€', label: 'EU', locale: 'en-IE',
    spend: { min: 1000, max: 140000, step: 500, def: 9000 },
    aov: { min: 10, max: 380, step: 1, def: 55 },
    ship: { min: 0, max: 35, step: 0.5, def: 7 },
    spendBands: ['Under €5k', '€5k–15k', '€15k–45k', 'Over €45k'],
    demo: { leak: 17100, leaks: [7900, 5900, 3300], spend: 65000 },
  },
}
export const CURRENCY_ORDER = ['INR', 'USD', 'GBP', 'EUR']

export const money = (n, cur, opts = {}) => {
  const c = CURRENCIES[cur]
  const s = new Intl.NumberFormat(c.locale, { style: 'currency', currency: c.code, maximumFractionDigits: 0, ...opts }).format(Math.abs(n))
  return (n < 0 ? '-' : '') + s
}
export const compact = (n, cur) => money(n, cur, { notation: 'compact', maximumFractionDigits: 1 })

export const CurrencyContext = createContext({ cur: 'INR', setCur: () => {}, pinned: false })
export const useCurrency = () => useContext(CurrencyContext)

export function CurrencySwitch({ className = '' }) {
  const { cur, setCur } = useCurrency()
  return (
    <div className={'cur-switch ' + className} role="radiogroup" aria-label="Currency">
      {CURRENCY_ORDER.map((k) => (
        <button key={k} type="button" role="radio" aria-checked={cur === k} className={cur === k ? 'on' : ''}
          onClick={() => setCur(k, true)} title={`${CURRENCIES[k].code} · ${CURRENCIES[k].label}`}>
          {CURRENCIES[k].symbol}
        </button>
      ))}
      <span className="cur-pill" style={{ transform: `translateX(${CURRENCY_ORDER.indexOf(cur) * 100}%)` }} />
    </div>
  )
}
