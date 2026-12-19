import Icon from './Icon.jsx'
import Dashboard from './Dashboard.jsx'
import { tickerItems } from '../content.js'

// Splits text into hoverable words.
const W = ({ t }) => t.split(' ').map((w, i, a) => <span key={i}><span className="w">{w}</span>{i < a.length - 1 ? ' ' : ''}</span>)

export default function Hero() {
  return (
    <>
    <section className="hero">
      <div className="hero-bg"><div className="glow g1" /><div className="glow g2" /><div className="grid" /></div>
      <div className="wrap">
        <div className="hero-inner">
          <a href="#pricing" className="pill reveal"><b>Open</b>Profit Leak Audit: free for our first 3 brands</a>
          <h1 className="reveal" style={{ '--d': '.08s' }}>
            <span className="line"><W t="Your ROAS looks healthy." /></span>{" "}
            <span className="line"><W t="Your" /> <span className="w serif">margins</span> <W t="might not agree." /></span>
          </h1>
          <p className="lead reveal" style={{ '--d': '.16s' }}>Spendora doesn't run your ads. We read the Meta and Google data you already have, line it up against your product margins, RTO and stock, and show you exactly where spend is leaking and what to fix first.</p>
          <div className="hero-ctas reveal" style={{ '--d': '.24s' }}>
            <a href="#contact" className="btn btn-dark">Request a Profit Leak Audit <span className="arrow"><Icon name="arrow" size={14} stroke={2.2} /></span></a>
            <a href="#calculator" className="btn btn-light" data-cursor="Try it">Check your real ROAS</a>
          </div>
          <div className="hero-trust reveal" style={{ '--d': '.32s' }}>
            <span><Icon name="lock" size={16} />Read-only access</span>
            <span><Icon name="check" size={16} stroke={2.4} />Your team keeps running the ads</span>
            <span><Icon name="coins" size={16} />Leaks sized in your currency</span>
          </div>
        </div>

        <div className="mock-wrap reveal" style={{ '--d': '.3s' }}>
          <Dashboard />
          <p className="mock-note">Sample dashboard with illustrative numbers, not client data. Hover the chart, switch channels or currency.</p>
        </div>
      </div>
    </section>
    <section className="ticker-sec" aria-hidden="true">
      <div className="tape tape-a">
        <div className="tape-track">
          {[...tickerItems, ...tickerItems].map((t, i) => <span key={i} className={i % 2 ? 'outline' : ''}>{t}</span>)}
        </div>
      </div>
      <div className="tape tape-b">
        <div className="tape-track rev">
          {[...tickerItems.slice().reverse(), ...tickerItems.slice().reverse()].map((t, i) => <span key={i} className={i % 2 ? '' : 'outline'}>{t}</span>)}
        </div>
      </div>
    </section>
    </>
  )
}
