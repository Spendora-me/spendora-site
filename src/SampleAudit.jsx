import Mark from './components/Mark.jsx'

// Sample Profit Leak Audit for a FICTIONAL brand. Every number here is illustrative.
const L = (n) => '₹' + (n >= 1e5 ? (n / 1e5).toFixed(n % 1e5 ? 2 : 0).replace(/\.?0+$/, '') + 'L' : (n / 1e3).toFixed(0) + 'K')
const KPI = [
  ['Monthly ad spend', '₹12L', 'Meta 68% · Google 32%'],
  ['Reported ROAS', '3.4x', 'What the ad platforms show'],
  ['Real POAS', '0.92x', 'After COGS, shipping, RTO, fees'],
  ['Leaking per month', '₹2.9L', '24% of spend, 6 sources'],
]
const LEAKS = [
  { t: 'Budget on low-margin SKUs', v: 95000, conf: 'High', fix: 'Shift prospecting budget to the 14 SKUs with 55%+ contribution margin. Exclude 9 bundles that lose money after discounts.' },
  { t: 'COD orders from high-RTO pin codes', v: 70000, conf: 'High', fix: 'Exclude the 3 pin-code clusters with 38%+ RTO from prospecting. Offer a prepaid nudge at checkout.' },
  { t: 'Brand search taking credit', v: 45000, conf: 'Medium', fix: 'Cut brand-term bids by 40% and run a 2-week geo holdout to measure true lift.' },
  { t: 'Ads on out-of-stock items', v: 35000, conf: 'High', fix: 'Add a feed rule that pauses products under 20 units. Sync inventory daily.' },
  { t: 'Retargeting frequency too high', v: 25000, conf: 'Medium', fix: 'Cap 7-day retargeting at 4 impressions per person per week.' },
  { t: 'Prospecting audience overlap', v: 20000, conf: 'Low', fix: 'Merge 5 overlapping interest stacks into 2 broad ad sets.' },
]
const CAMPS = [
  ['Prospecting · Broad', 'Meta', '₹4.1L', '3.9x', '0.7x', 'Fix'],
  ['Retargeting · 7-day', 'Meta', '₹2.6L', '4.6x', '1.6x', 'Scale'],
  ['Shopping · Catalogue', 'Google', '₹2.2L', '2.9x', '1.3x', 'Scale'],
  ['Advantage+ · Bundles', 'Meta', '₹1.5L', '2.6x', '0.6x', 'Fix'],
  ['Search · Brand terms', 'Google', '₹1.6L', '9.8x', '0.4x', 'Cut'],
]
const PLAN = [
  ['Week 1', 'Exclude high-RTO pin codes. Pause out-of-stock ads. Turn on the feed rule.'],
  ['Week 2', 'Move prospecting budget to high-margin SKUs. Cap retargeting frequency.'],
  ['Weeks 3–4', 'Brand-search holdout test. Merge overlapping audiences. Re-measure POAS.'],
]
const total = LEAKS.reduce((a, b) => a + b.v, 0)

export default function SampleAudit() {
  return (
    <div className="sa">
      <div className="sa-bar no-print">
        <a href="/" className="sa-back">← Back to spendora.me</a>
        <div className="sa-actions">
          <button className="btn btn-light" onClick={() => window.print()}>Save as PDF</button>
          <a href="/#contact" className="btn btn-dark">Get your own audit</a>
        </div>
      </div>

      <article className="sa-doc">
        <div className="sa-stamp">Sample · fictional brand · illustrative numbers</div>
        <div className="sa-head">
          <div className="sa-brand"><Mark size={30} /><span>spendora</span></div>
          <div className="sa-meta"><b>Profit Leak Audit</b><span>Client: “Northwind Naturals” (fictional D2C skincare brand)</span><span>Period reviewed: last 90 days · Meta + Google</span></div>
        </div>

        <h1>Your ads report <span className="serif">3.4x</span>. You keep <span className="serif">0.92x</span>.</h1>
        <p className="sa-lead">Once product cost, shipping, payment fees and returns are counted, every ₹1 of ad spend brings back ₹0.92 of profit. Six fixable leaks explain most of the gap. Together they cost about <b>{L(total)} a month</b>.</p>

        <div className="sa-kpis">
          {KPI.map(([l, v, s], i) => (
            <div key={l} className={'sa-kpi' + (i === 2 || i === 3 ? ' bad' : '')}><small>{l}</small><b>{v}</b><span>{s}</span></div>
          ))}
        </div>

        <div className="sa-sec">
          <h2><em>01</em>Leaks, ranked by monthly cost</h2>
          <div className="sa-leaks">
            {LEAKS.map((x, i) => (
              <div className="sa-leak" key={x.t}>
                <span className="n">{i + 1}</span>
                <div className="body">
                  <div className="top"><b>{x.t}</b><span className="amt">{L(x.v)}/mo</span></div>
                  <div className="bar"><span style={{ width: (x.v / LEAKS[0].v) * 100 + '%' }} /></div>
                  <p><span className="lbl">Fix:</span> {x.fix}</p>
                </div>
                <span className={'conf ' + x.conf.toLowerCase()}>{x.conf} confidence</span>
              </div>
            ))}
          </div>
        </div>

        <div className="sa-sec">
          <h2><em>02</em>Campaign verdicts</h2>
          <div className="sa-table">
            <div className="r h"><span>Campaign</span><span>Channel</span><span>Spend/mo</span><span>ROAS</span><span>POAS</span><span>Verdict</span></div>
            {CAMPS.map((c) => (
              <div className="r" key={c[0]}>{c.slice(0, 4).map((x, i) => <span key={i}>{x}</span>)}<span className={parseFloat(c[4]) >= 1 ? 'pos' : 'neg'}>{c[4]}</span><span><em className={'st ' + c[5].toLowerCase()}>{c[5]}</em></span></div>
            ))}
          </div>
        </div>

        <div className="sa-sec">
          <h2><em>03</em>30-day action plan</h2>
          <ol className="sa-plan">{PLAN.map(([w, t]) => <li key={w}><b>{w}</b><span>{t}</span></li>)}</ol>
        </div>

        <div className="sa-sec sa-method">
          <h2><em>04</em>What we used</h2>
          <p>Read-only exports from Meta Ads Manager and Google Ads, the order export from the store (with COD/prepaid and RTO status), the SKU cost sheet and the inventory file. No changes were made to any ad account.</p>
        </div>

        <div className="sa-foot">
          <span>This is a sample report for a fictional brand. It shows the format of a Spendora audit, not results from a real client.</span>
          <a href="/#contact" className="btn btn-dark no-print">Request your audit</a>
        </div>
      </article>
    </div>
  )
}
