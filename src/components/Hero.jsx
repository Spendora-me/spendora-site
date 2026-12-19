import { useEffect, useState } from 'react'
import Kicker from './Kicker.jsx'
import { heroReport, tickerItems } from '../content.js'

export default function Hero() {
  const [grow, setGrow] = useState(false)
  useEffect(() => { const t = setTimeout(() => setGrow(true), 300); return () => clearTimeout(t) }, [])
  return (
    <section className="hero">
      <div className="wrap hero-grid">
        <div className="reveal">
          <Kicker>Ad-spend audits for Indian D2C brands</Kicker>
          <h1>Your ROAS looks healthy. Your <em>margins</em> might not agree.</h1>
          <p className="lead">Spendora doesn't run your ads. We read the Meta and Google data you already have, line it up against your product margins, RTO and stock, and show you exactly where spend is leaking and what to fix first.</p>
          <div className="hero-ctas">
            <a href="#contact" className="btn btn-primary">Request a Profit Leak Audit &rarr;</a>
            <a href="#calculator" className="btn btn-ghost">Check your real ROAS</a>
          </div>
          <p className="hero-note">Read-only access. Your agency or in-house team keeps running the account.</p>
        </div>
        <div className="report reveal" aria-label="Example of a Spendora leak report layout">
          <div className="report-top"><b>Profit Leak Report</b><span className="tag">Sample layout</span></div>
          {heroReport.map((r) => (
            <div className="leak-row" key={r.title}>
              <div className="leak-icon a">&#9679;</div>
              <div className="txt"><b>{r.title}</b>{r.text}<div className="bar"><i style={{ width: grow ? r.w : 0 }} /></div></div>
            </div>
          ))}
          <div className="leak-row">
            <div className="leak-icon t">&#10003;</div>
            <div className="txt"><b>Fix plan, ranked by rupee impact</b>What to pause, cap, exclude or scale, in order</div>
          </div>
          <p className="report-foot">Illustration of the report format only. Bars are not client data.</p>
        </div>
      </div>
      <div className="ticker" aria-hidden="true">
        <div className="ticker-track">
          {[...tickerItems, ...tickerItems].map((s, i) => <span key={i}>{s}</span>)}
        </div>
      </div>
    </section>
  )
}
