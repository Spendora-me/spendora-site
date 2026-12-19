import Icon from './Icon.jsx'
import { tickerItems, heroReport } from '../content.js'

// Illustrative chart: platform-reported ROAS vs profit-adjusted POAS over 12 weeks.
const reported = [2.6, 2.8, 2.7, 3.0, 3.1, 2.9, 3.2, 3.3, 3.1, 3.4, 3.3, 3.5]
const real = [1.3, 1.2, 1.25, 1.1, 1.0, 1.05, 0.95, 0.9, 1.0, 0.85, 0.9, 0.8]
const toPath = (arr) => arr.map((v, i) => `${i ? 'L' : 'M'}${(i / (arr.length - 1)) * 600},${200 - (v / 4) * 190}`).join(' ')

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-bg"><div className="glow g1" /><div className="glow g2" /><div className="grid" /></div>
      <div className="wrap">
        <div className="hero-inner">
          <a href="#pricing" className="pill reveal"><b>Open</b>Profit Leak Audit: free for our first 3 brands</a>
          <h1 className="reveal" style={{ '--d': '.08s' }}>
            <span className="line">Your ROAS looks healthy.</span>{" "}
            <span className="line">Your <span className="serif">margins</span> might not agree.</span>
          </h1>
          <p className="lead reveal" style={{ '--d': '.16s' }}>Spendora doesn't run your ads. We read the Meta and Google data you already have, line it up against your product margins, RTO and stock, and show you exactly where spend is leaking and what to fix first.</p>
          <div className="hero-ctas reveal" style={{ '--d': '.24s' }}>
            <a href="#contact" className="btn btn-dark">Request a Profit Leak Audit <span className="arrow"><Icon name="arrow" size={14} stroke={2.2} /></span></a>
            <a href="#calculator" className="btn btn-light">Check your real ROAS</a>
          </div>
          <div className="hero-trust reveal" style={{ '--d': '.32s' }}>
            <span><Icon name="lock" size={16} />Read-only access</span>
            <span><Icon name="check" size={16} stroke={2.4} />Your team keeps running the ads</span>
            <span><Icon name="rupee" size={16} />Leaks sized in rupees</span>
          </div>
        </div>

        <div className="mock-wrap">
          <div className="mock" aria-label="Sample Spendora dashboard with illustrative numbers">
            <div className="mock-bar"><i /><i /><i /><span className="url">app.spendora.me / profit-leak-report</span><span className="tag">Sample · illustrative</span></div>
            <div className="mock-body">
              <div className="kpis">
                <div className="tile kpi"><div className="lbl">Reported ROAS</div><div className="v">3.5x</div><div className="d up">Looks great</div></div>
                <div className="tile kpi"><div className="lbl">Real POAS</div><div className="v">0.8x</div><div className="d down">Losing money</div></div>
                <div className="tile kpi"><div className="lbl">Leak / month</div><div className="v">₹2.4L</div><div className="d down">3 sources</div></div>
              </div>
              <div className="tile chart">
                <div className="tile-head"><span>ROAS vs profit, last 12 weeks</span>
                  <span className="legend"><span><i style={{ background: 'var(--teal)' }} />Reported</span><span><i style={{ background: 'var(--amber)' }} />Real</span></span>
                </div>
                <svg viewBox="0 0 600 205" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="gt" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#0E9F8E" stopOpacity=".18" /><stop offset="1" stopColor="#0E9F8E" stopOpacity="0" /></linearGradient>
                  </defs>
                  {[0, 1, 2, 3].map((g) => <line key={g} x1="0" x2="600" y1={10 + g * 47.5} y2={10 + g * 47.5} stroke="rgba(22,35,58,.07)" />)}
                  <line x1="0" x2="600" y1={200 - (1 / 4) * 190} y2={200 - (1 / 4) * 190} stroke="#B45309" strokeDasharray="4 5" strokeOpacity=".5" />
                  <path d={toPath(reported) + ' L600,205 L0,205 Z'} fill="url(#gt)" />
                  <path className="draw" d={toPath(reported)} fill="none" stroke="#0E9F8E" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
                  <path className="draw" d={toPath(real)} fill="none" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
                </svg>
              </div>
              <div className="tile">
                <div className="tile-head"><span>Top leaks</span><span style={{ color: 'var(--slate)', fontWeight: 500 }}>₹ / month</span></div>
                <div className="leak-list">
                  {heroReport.map((r) => (
                    <div className="leak-item" key={r.title}>
                      <b>{r.title}</b><span className="amt">{r.amt}</span>
                      <span className="meter"><i style={{ width: r.w }} /></span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <p className="mock-note">Sample dashboard. Numbers are illustrative, not client data.</p>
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
