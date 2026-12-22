import { useCallback, useState } from 'react'
import { useReveal } from './hooks/useReveal.js'
import useCtaHot from './hooks/useCtaHot.js'
import { CurrencyContext, money } from './currency.jsx'
import Cursor from './components/Cursor.jsx'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import RtoCalculator, { computeRto, defaultsFor } from './RtoCalculator.jsx'

const ex = defaultsFor('INR')
const r = computeRto(ex)
const inr = (x) => money(x, 'INR')
const margin = ex.aov * (1 - ex.cogs / 100)

const QUESTIONS = [
  ['What does RTO mean in ecommerce?', 'RTO stands for return to origin. The courier could not deliver the parcel, or the customer refused it, so it goes back to the seller. The sale is lost, but the shipping and the ad that won the order are already paid for.'],
  ['How do I calculate the RTO rate?', 'Divide the orders returned to origin by the orders shipped in the same period, then multiply by 100. Calculate COD and prepaid orders separately, because one blended rate can hide a problem in COD.'],
  ['Why is my ROAS good when COD orders lose money?', 'Ad platforms usually count a purchase when the order is placed. If that order is later refused at the door, the reported revenue stays unless you send corrected data back. So ROAS can look healthy on sales you never collected.'],
  ['Should I stop offering COD?', 'Not on the basis of an average. Work out profit per COD order by product and region first. COD may pay in some places and lose money in others, and removing it everywhere can also cost you good orders.'],
]

export default function RtoCalculatorPage() {
  useReveal()
  useCtaHot()
  const [cur, setCurState] = useState('INR')
  const setCur = useCallback((k) => setCurState(k), [])
  return (
    <CurrencyContext.Provider value={{ cur, setCur, pinned: true }}>
      <Cursor />
      <Header base="/" />
      <main id="main" tabIndex={-1} className="tool">
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb"><a href="/">Spendora</a> <span aria-hidden="true">/</span> <span aria-current="page">RTO and COD profit calculator</span></nav>
          <h1>RTO and COD <span className="serif">profit</span> calculator</h1>
          <p className="tool-lead">See what you really earn on cash-on-delivery and prepaid orders once returns, shipping, product cost and ads are paid. Move the sliders to match your store. Nothing you enter leaves your browser.</p>
          <RtoCalculator />

          <div className="prose">
            <h2>How RTO turns a sale into a loss</h2>
            <p>When a COD parcel is refused, you collect nothing. You have still paid for the ad, the delivery attempt and often the trip back. Each delivered order then has to earn enough to cover the ones that came back.</p>

            <h2>A worked example</h2>
            <p>These are the example values the calculator starts with. They are not industry averages.</p>
            <div className="ex-table">
              <table>
                <thead><tr><th scope="col">Per order placed</th><th scope="col">COD</th><th scope="col">Prepaid</th></tr></thead>
                <tbody>
                  <tr><th scope="row">Order value</th><td>{inr(ex.aov)}</td><td>{inr(ex.aov)}</td></tr>
                  <tr><th scope="row">Margin after {ex.cogs}% product cost</th><td>{inr(margin)}</td><td>{inr(margin)}</td></tr>
                  <tr><th scope="row">RTO rate</th><td>{ex.codRto}%</td><td>{ex.preRto}%</td></tr>
                  <tr><th scope="row">Shipping out, and back if returned</th><td>{inr(ex.ship)} + {inr(ex.ret)}</td><td>{inr(ex.ship)} + {inr(ex.ret)}</td></tr>
                  <tr><th scope="row">Collection cost</th><td>{inr(ex.fee)} if delivered</td><td>{inr(ex.aov * ex.gateway / 100)}</td></tr>
                  <tr><th scope="row">Ad cost</th><td>{inr(ex.ad)}</td><td>{inr(ex.ad)}</td></tr>
                  <tr className="sum"><th scope="row">Profit per order</th><td>{inr(r.cod)}</td><td>{inr(r.prepaid)}</td></tr>
                </tbody>
              </table>
            </div>
            <p>Both orders look identical in Ads Manager. In this example the prepaid order earns about {(r.prepaid / r.cod).toFixed(1)} times as much, and the COD order stops making money once RTO passes about {(r.breakEven * 100).toFixed(0)}%.</p>

            <h2>The formula</h2>
            <p className="formula"><b>Profit per COD order</b> = (1 − RTO rate) × (margin − COD fee) − shipping − (RTO rate × return shipping) − ad cost</p>
            <p className="formula"><b>Break-even RTO rate</b> = (margin − COD fee − shipping − ad cost) ÷ (margin − COD fee + return shipping)</p>
            <p>Margin here means the order value minus product cost. For prepaid orders, replace the COD fee with the payment gateway fee, which this calculator charges on every order.</p>

            <h2>What to do with the result</h2>
            <ul>
              <li><b>Split it by product and region.</b> An average can hide a few pin codes or products that cause most of the loss.</li>
              <li><b>Compare RTO by campaign.</b> Match ad orders to delivery status. A campaign with a high ROAS and a high RTO rate may be the first one to fix.</li>
              <li><b>Test a prepaid incentive.</b> The gap between the two profit figures is the most you could give away to move an order from COD to prepaid.</li>
              <li><b>Confirm risky COD orders before you ship.</b> A refused parcel is cheaper to stop before dispatch.</li>
            </ul>

            <h2>Common questions</h2>
            {QUESTIONS.map(([q, a]) => <div key={q}><h3>{q}</h3><p>{a}</p></div>)}

            <div className="tool-cta">
              <h2>Want this for your real orders?</h2>
              <p>Spendora matches your Meta and Google campaigns to delivery status, margins and stock, then ranks what to fix. We don't run your ads.</p>
              <div><a href="/#contact" className="btn btn-dark">Request an audit</a><a href="/sample-audit/" className="btn btn-light">See a sample audit</a></div>
            </div>
          </div>
        </div>
      </main>
      <Footer base="/" />
    </CurrencyContext.Provider>
  )
}
