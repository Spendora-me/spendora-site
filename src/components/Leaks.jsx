import Eyebrow from './Eyebrow.jsx'
import Icon from './Icon.jsx'
import { leaks } from '../content.js'

const icons = ['margin', 'rto', 'stock', 'attribution', 'overlap', 'repeat']
const layout = ['wide feature', 'wide', '', '', '', 'wide-last']

function MarginViz() {
  return (
    <svg className="viz" viewBox="0 0 260 170" fill="none" aria-hidden="true">
      {[[20, 120, 'Hero SKU', 30], [80, 95, 'Bundle', 55], [140, 70, 'Refill', 80], [200, 40, 'Gift box', 115]].map(([x, h, l, m]) => (
        <g key={l}>
          <rect x={x} y={150 - h} width="40" height={h} rx="8" fill="#1C1C1E" fillOpacity=".16" />
          <rect x={x} y={150 - m * 0.6} width="40" height={m * 0.6} rx="8" fill="#8E1B3A" fillOpacity=".85" />
        </g>
      ))}
      <line x1="10" x2="250" y1="150.5" y2="150.5" stroke="rgba(20,20,22,.15)" />
    </svg>
  )
}

function RtoViz() {
  return (
    <svg className="viz" viewBox="0 0 260 170" fill="none" aria-hidden="true">
      {Array.from({ length: 48 }).map((_, i) => {
        const x = 20 + (i % 12) * 19, y = 40 + Math.floor(i / 12) * 26
        const bad = [3, 7, 14, 15, 22, 27, 30, 38, 41, 44].includes(i)
        return <circle key={i} style={{ "--i": i }} cx={x} cy={y} r="6" fill={bad ? '#8E1B3A' : '#1C1C1E'} fillOpacity={bad ? .9 : .22} />
      })}
    </svg>
  )
}

function RepeatViz() {
  // Same buyer, credited twice: organic return visit vs retargeting ad.
  return (
    <svg className="viz" viewBox="0 0 420 120" fill="none" aria-hidden="true">
      <rect x="0" y="20" width="120" height="80" rx="14" fill="#fff" stroke="rgba(20,20,22,.1)" />
      <text x="60" y="55" textAnchor="middle" fontSize="12" fill="#6E6870" fontFamily="Inter Variable">Returning buyer</text>
      <text x="60" y="76" textAnchor="middle" fontSize="15" fontWeight="700" fill="#0E0E10" fontFamily="Inter Tight Variable">1,800 order</text>
      <path d="M124 60 C 180 60, 200 30, 250 30" stroke="#1C1C1E" strokeWidth="2" strokeDasharray="4 5" />
      <path d="M124 60 C 180 60, 200 90, 250 90" stroke="#8E1B3A" strokeWidth="2" strokeDasharray="4 5" />
      <rect x="254" y="12" width="166" height="38" rx="10" fill="#EFEDEB" />
      <text x="337" y="36" textAnchor="middle" fontSize="11.5" fill="#1C1C1E" fontFamily="Inter Variable" fontWeight="600">Would have bought anyway</text>
      <rect x="254" y="70" width="166" height="38" rx="10" fill="#F6E6EA" />
      <text x="337" y="94" textAnchor="middle" fontSize="11.5" fill="#7A1430" fontFamily="Inter Variable" fontWeight="600">Ad claims the sale</text>
    </svg>
  )
}

export default function Leaks() {
  return (
    <section id="leaks" style={{ paddingTop: 40 }}>
      <div className="wrap">
        <div className="split-head">
          <div className="reveal">
            <Eyebrow n="02">What we look for</Eyebrow>
            <h2>Six places ad money <span className="serif">quietly</span> disappears</h2>
          </div>
          <p className="reveal" style={{ '--d': '.1s' }}>Ad platforms see clicks and purchases. They don't see your margins, your returns or your warehouse. That's the gap we work in.</p>
        </div>
        <div className="bento">
          {leaks.map((l, i) => {
            const cls = layout[i]
            const wide = cls === 'wide' || cls === 'wide feature'
            return (
              <div className={`card reveal ${wide ? 'wide' : ''} ${cls === 'wide feature' ? 'feature' : ''} ${cls === 'wide-last' ? 'full feature-teal' : ''}`} key={l.title} style={{ '--d': `${(i % 3) * 0.07}s` }}>
                <span className="num">{String(i + 1).padStart(2, '0')}</span>
                <div className="icon"><Icon name={icons[i]} size={22} /></div>
                <h3>{l.title}</h3><p>{l.text}</p>
                {i === 0 && <MarginViz />}
                {i === 1 && <RtoViz />}
                {i === 5 && <RepeatViz />}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
