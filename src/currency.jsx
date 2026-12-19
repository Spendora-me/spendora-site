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
  AED: {
    code: 'AED', symbol: 'AED', label: 'UAE / Gulf', locale: 'en-AE',
    spend: { min: 4000, max: 500000, step: 1000, def: 36000 },
    aov: { min: 40, max: 1500, step: 5, def: 220 },
    ship: { min: 0, max: 120, step: 1, def: 30 },
    spendBands: ['Under AED 20k', 'AED 20k–55k', 'AED 55k–185k', 'Over AED 185k'],
    demo: { leak: 67500, leaks: [31200, 23100, 13200], spend: 257000 },
  },
  AUD: {
    code: 'AUD', symbol: 'A$', label: 'Australia', locale: 'en-US',
    spend: { min: 1500, max: 220000, step: 500, def: 15000 },
    aov: { min: 15, max: 600, step: 1, def: 90 },
    ship: { min: 0, max: 60, step: 0.5, def: 12 },
    spendBands: ['Under A$7.5k', 'A$7.5k–22k', 'A$22k–75k', 'Over A$75k'],
    demo: { leak: 27600, leaks: [12800, 9400, 5400], spend: 105000 },
  },
  CAD: {
    code: 'CAD', symbol: 'C$', label: 'Canada', locale: 'en-US',
    spend: { min: 1500, max: 200000, step: 500, def: 14000 },
    aov: { min: 15, max: 550, step: 1, def: 80 },
    ship: { min: 0, max: 55, step: 0.5, def: 11 },
    spendBands: ['Under C$7k', 'C$7k–20k', 'C$20k–70k', 'Over C$70k'],
    demo: { leak: 25200, leaks: [11700, 8600, 4900], spend: 96000 },
  },
  SGD: {
    code: 'SGD', symbol: 'S$', label: 'Singapore', locale: 'en-SG',
    spend: { min: 1500, max: 200000, step: 500, def: 13500 },
    aov: { min: 15, max: 550, step: 1, def: 80 },
    ship: { min: 0, max: 55, step: 0.5, def: 10 },
    spendBands: ['Under S$7k', 'S$7k–20k', 'S$20k–65k', 'Over S$65k'],
    demo: { leak: 24800, leaks: [11500, 8500, 4800], spend: 94500 },
  },
}
// The compact switch shows these four; the contact form offers every currency.
export const CURRENCY_ORDER = ['INR', 'USD', 'GBP', 'EUR']
export const ALL_CURRENCIES = ['INR', 'USD', 'GBP', 'EUR', 'AED', 'AUD', 'CAD', 'SGD']

export const money = (n, cur, opts = {}) => {
  const c = CURRENCIES[cur]
  const s = new Intl.NumberFormat(c.locale, { style: 'currency', currency: c.code, maximumFractionDigits: 0, ...opts }).format(Math.abs(n))
  return (n < 0 ? '-' : '') + s
}
export const compact = (n, cur) => money(n, cur, { notation: 'compact', minimumFractionDigits: 0, maximumFractionDigits: 1 })

export const CurrencyContext = createContext({ cur: 'INR', setCur: () => {}, pinned: false })
export const useCurrency = () => useContext(CurrencyContext)

export function CurrencySwitch({ className = '' }) {
  const { cur, setCur } = useCurrency()
  // Core four, plus the current currency if it was picked elsewhere (e.g. AED in the form).
  const list = CURRENCY_ORDER.includes(cur) ? CURRENCY_ORDER : [...CURRENCY_ORDER, cur]
  return (
    <div className={'cur-switch ' + className} role="radiogroup" aria-label="Currency" style={{ gridTemplateColumns: list.map((k) => (CURRENCIES[k].symbol.length > 1 ? '46px' : '34px')).join(' ') }}>
      {list.map((k) => (
        <button key={k} type="button" role="radio" aria-checked={cur === k} className={cur === k ? 'on' : ''}
          onClick={() => setCur(k, true)} title={`${CURRENCIES[k].code} · ${CURRENCIES[k].label}`}>
          {CURRENCIES[k].symbol}
        </button>
      ))}
    </div>
  )
}
