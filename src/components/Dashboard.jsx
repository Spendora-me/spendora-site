import { useEffect, useRef, useState } from 'react'
import { CURRENCIES, CURRENCY_ORDER, CurrencyContext, CurrencySwitch, compact, useCurrency } from '../currency.jsx'
import { useTween } from '../hooks/useTween.js'

// Everything in here is illustrative sample data and is labelled as such on the page.
const TABS = {
  all: { label: 'All channels', share: 1, roas: [2.6, 2.8, 2.7, 3.0, 3.1, 2.9, 3.2, 3.3, 3.1, 3.4, 3.3, 3.5], poas: [1.3, 1.2, 1.25, 1.1, 1.0, 1.05, 0.95, 0.9, 1.0, 0.85, 0.9, 0.8], leakShare: [1, 1, 1] },
  meta: { label: 'Meta', share: 0.64, roas: [2.4, 2.6, 2.9, 3.1, 3.0, 3.3, 3.4, 3.2, 3.6, 3.7, 3.5, 3.8], poas: [1.1, 1.0, 1.05, 0.9, 0.85, 0.9, 0.8, 0.75, 0.8, 0.7, 0.72, 0.66], leakShare: [0.7, 0.85, 0.6] },
  google: { label: 'Google', share: 0.36, roas: [3.2, 3.1, 3.3, 3.0, 3.2, 3.4, 3.1, 3.3, 3.2, 3.5, 3.4, 3.3], poas: [1.5, 1.45, 1.5, 1.4, 1.35, 1.4, 1.3, 1.32, 1.28, 1.25, 1.3, 1.22], leakShare: [0.3, 0.15, 0.4] },
}
const LEAKS = ['Spend on low-margin SKUs', 'High-return regions (COD)', 'Ads on out-of-stock items']
const CAMPAIGNS = [
  { name: 'Prospecting · Broad', ch: 'meta', share: 0.34, roas: 3.9, poas: 0.7, status: 'Fix', why: 'Wins cheap first orders, but COD returns wipe out the margin.' },
  { name: 'Retargeting · 7-day', ch: 'meta', share: 0.3, roas: 4.6, poas: 1.6, status: 'Scale', why: 'Still profitable after COGS, shipping and returns. Room for more budget.' },
  { name: 'Search · Brand terms', ch: 'google', share: 0.14, roas: 9.8, poas: 0.4, status: 'Cut', why: 'Mostly buyers who were coming anyway. It takes credit, not new profit.' },
  { name: 'Shopping · Catalogue', ch: 'google', share: 0.22, roas: 2.9, poas: 1.3, status: 'Scale', why: 'High-margin SKUs carry it. Scale while stock holds.' },
]
const SORTS = { spend: (a, b) => b.share - a.share, gap: (a, b) => (b.roas - b.poas) - (a.roas - a.poas) }
const SCALE = 10 // dumbbell axis, 0–10x
const pct = (x) => Math.min(x, SCALE) / SCALE * 100
const W = 600, H = 200, MAX = 4.2
const pt = (v, i, n) => [(i / (n - 1)) * W, H - (v / MAX) * (H - 12)]
const toPath = (arr) => arr.map((v, i) => (i ? 'L' : 'M') + pt(v, i, arr.length).join(',')).join(' ')

function Counter({ value, fmt }) {
  const v = useTween(value, 900)
  return <>{fmt(v)}</>
}

function Spark({ data, color }) {
  const max = Math.max(...data), min = Math.min(...data)
  const d = data.map((v, i) => `${i ? 'L' : 'M'}${(i / (data.length - 1)) * 80},${22 - ((v - min) / (max - min || 1)) * 18}`).join(' ')
  return <svg className="spark" viewBox="0 0 80 24" aria-hidden="true"><path d={d} fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" /></svg>
}

function Chart({ tab, data }) {
  const [hover, setHover] = useState(null)
  const ref = useRef(null)
  const n = data.roas.length
  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect()
    const i = Math.round(((e.clientX - r.left) / r.width) * (n - 1))
    setHover(Math.max(0, Math.min(n - 1, i)))
  }
  const hx = hover !== null ? (hover / (n - 1)) * 100 : 0
  return (
    <div className="chart-area" ref={ref} onPointerMove={onMove} onPointerLeave={() => setHover(null)}>
      <svg viewBox={`0 0 ${W} ${H + 5}`} preserveAspectRatio="none" key={tab}>
        <defs>
          <linearGradient id="gt" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#1C1C1E" stopOpacity=".2" /><stop offset="1" stopColor="#1C1C1E" stopOpacity="0" /></linearGradient>
          <linearGradient id="ga" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#8E1B3A" stopOpacity=".16" /><stop offset="1" stopColor="#8E1B3A" stopOpacity="0" /></linearGradient>
        </defs>
        {[0, 1, 2, 3].map((g) => <line key={g} x1="0" x2={W} y1={12 + g * 47} y2={12 + g * 47} stroke="rgba(20,20,22,.06)" />)}
        <line x1="0" x2={W} y1={pt(1, 0, 2)[1]} y2={pt(1, 0, 2)[1]} stroke="#7A1430" strokeDasharray="4 5" strokeOpacity=".45" vectorEffect="non-scaling-stroke" />
        <path className="area" d={toPath(data.roas) + ` L${W},${H + 5} L0,${H + 5} Z`} fill="url(#gt)" />
        <path className="area" d={toPath(data.poas) + ` L${W},${H + 5} L0,${H + 5} Z`} fill="url(#ga)" />
        <path className="draw" pathLength="1" d={toPath(data.roas)} fill="none" stroke="#1C1C1E" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
        <path className="draw d2" pathLength="1" d={toPath(data.poas)} fill="none" stroke="#8E1B3A" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
      </svg>
      <span className="be-label">Break-even (1.0x)</span>
      {hover !== null && (
        <>
          <span className="xhair" style={{ left: `${hx}%` }} />
          <span className="hdot t" style={{ left: `${hx}%`, top: `${(pt(data.roas[hover], hover, n)[1] / (H + 5)) * 100}%` }} />
          <span className="hdot a" style={{ left: `${hx}%`, top: `${(pt(data.poas[hover], hover, n)[1] / (H + 5)) * 100}%` }} />
          <div className="tip" style={{ left: `${Math.min(78, Math.max(2, hx - 11))}%` }}>
            <b>Week {hover + 1}</b>
            <span><i style={{ background: 'var(--teal)' }} />Reported {data.roas[hover].toFixed(1)}x</span>
            <span><i style={{ background: 'var(--amber)' }} />Real {data.poas[hover].toFixed(2)}x</span>
          </div>
        </>
      )}
    </div>
  )
}

export default function Dashboard() {
  const { cur, setCur, pinned } = useCurrency()
  const [tab, setTab] = useState('all')
  const [sort, setSort] = useState('spend')
  const shown = cur
  const ref = useRef(null)

  const C = CURRENCIES[shown], T = TABS[tab]
  const leaks = C.demo.leaks.map((x, i) => x * T.leakShare[i])
  const leakTotal = leaks.reduce((a, b) => a + b, 0)
  const spend = C.demo.spend * T.share
  const roas = T.roas[T.roas.length - 1], poas = T.poas[T.poas.length - 1]
  const maxLeak = Math.max(...C.demo.leaks)
  const rows = CAMPAIGNS.filter((c) => tab === 'all' || c.ch === tab).sort(SORTS[sort])
  const fmt = (n) => compact(n, shown)

  return (
    <CurrencyContext.Provider value={{ cur: shown, setCur, pinned }}>
      <div className="mock" ref={ref} aria-label="Sample Spendora dashboard with illustrative numbers">
        <div className="mock-bar">
          <i /><i /><i />
          <span className="url"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4"><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>app.spendora.me/report</span>
          <span className="live"><span className="pulse" />Sample data</span>
        </div>
        <div className="mock-body">
          <div className="mock-toolbar">
            <div className="tabs" role="tablist">
              {Object.entries(TABS).map(([k, t]) => (
                <button key={k} role="tab" aria-selected={tab === k} className={tab === k ? 'on' : ''} onClick={() => setTab(k)}>{t.label}</button>
              ))}
            </div>
            <div className="toolbar-right"><span className="range">Last 12 weeks</span><CurrencySwitch /></div>
          </div>
          <div className="kpis">
            <div className="tile kpi"><div className="lbl">Ad spend / mo</div><div className="v" key={shown}><Counter value={spend} fmt={fmt} /></div><Spark data={T.roas.map((x, i) => x + i * 0.1)} color="#6E6870" /></div>
            <div className="tile kpi"><div className="lbl">Reported ROAS</div><div className="v"><Counter value={roas} fmt={(x) => x.toFixed(1) + 'x'} /></div><div className="d up">▲ Looks great</div></div>
            <div className="tile kpi bad"><div className="lbl">Real POAS</div><div className="v"><Counter value={poas} fmt={(x) => x.toFixed(2) + 'x'} /></div><div className="d down">▼ Below break-even</div></div>
            <div className="tile kpi leak"><div className="lbl">Leaking / mo</div><div className="v" key={shown + 'l'}><Counter value={leakTotal} fmt={fmt} /></div><div className="d down">3 sources found</div></div>
          </div>
          <div className="tile chart">
            <div className="tile-head"><span>Reported ROAS vs real profit</span>
              <span className="legend"><span><i style={{ background: 'var(--teal)' }} />Reported</span><span><i style={{ background: 'var(--amber)' }} />Real (POAS)</span></span>
            </div>
            <Chart tab={tab} data={T} />
          </div>
          <div className="tile">
            <div className="tile-head"><span>Top leaks</span><span className="muted">per month</span></div>
            <div className="leak-list">
              {LEAKS.map((title, i) => (
                <div className="leak-item" key={title}>
                  <b>{title}</b><span className="amt"><Counter value={leaks[i]} fmt={fmt} /></span>
                  <span className="meter"><i style={{ width: `${(leaks[i] / maxLeak) * 100}%` }} /></span>
                </div>
              ))}
            </div>
          </div>
          <div className="tile table-tile">
            <div className="tile-head"><span>Campaigns</span>
              <div className="sort-seg" role="group" aria-label="Sort campaigns">
                <button className={sort === 'spend' ? 'on' : ''} onClick={() => setSort('spend')}>By spend</button>
                <button className={sort === 'gap' ? 'on' : ''} onClick={() => setSort('gap')}>By profit gap</button>
              </div>
            </div>
            <div className="ctable" role="table">
              <div className="crow head" role="row"><span>Campaign</span><span>Spend</span><span className="gap-h">Reported ROAS <i className="dot r" /> vs real POAS <i className="dot p" /></span><span>Action</span></div>
              {rows.map((c, i) => (
                <div className={'crow ' + c.status.toLowerCase()} role="row" key={c.name + tab + sort} style={{ '--i': i }}>
                  <span className="cname"><i className={'ch ' + c.ch}>{c.ch === 'meta' ? 'M' : 'G'}</i>
                    <span className="cn"><b>{c.name}</b><span className="share"><span style={{ width: c.share * 100 / 0.34 * 0.9 + '%' }} /></span></span>
                  </span>
                  <span className="cspend"><Counter value={C.demo.spend * c.share} fmt={fmt} /><small>{Math.round(c.share * 100)}% of spend</small></span>
                  <span className="bell-cell">
                    <span className="db" style={{ '--p': pct(c.poas) + '%', '--r': pct(c.roas) + '%' }}>
                      <span className="be" title="Break-even (1x)" />
                      <span className="seg" />
                      <span className="pt p"><em>{c.poas.toFixed(1)}x</em></span>
                      <span className="pt r"><em>{c.roas.toFixed(1)}x</em></span>
                    </span>
                  </span>
                  <span><em className={'st ' + c.status.toLowerCase()}>{c.status === 'Scale' ? '↑ ' : c.status === 'Cut' ? '✕ ' : '⟳ '}{c.status}</em></span>
                  <span className="why">{c.why}</span>
                </div>
              ))}
            </div>
            <div className="tfoot"><span>Profit gap = what ROAS claims minus what you actually keep.</span><span className="muted">Break-even line at 1x POAS</span></div>
          </div>
        </div>
        <div className="float-chip c1"><span className="bell">!</span><div><b>New leak found</b><small>Brand search is taking credit for returning buyers</small></div></div>
        <div className="float-chip c2"><span className="ok">✓</span><div><b>Fix ranked #1</b><small>Pause 3 out-of-stock SKUs</small></div></div>
      </div>
    </CurrencyContext.Provider>
  )
}
