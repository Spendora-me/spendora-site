import { useEffect, useState } from 'react'
import { tickerItems } from '../content.js'

// Editorial "we look for ..." line: one phrase at a time rolls up in place.
export default function LeakRoller() {
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setInterval(() => setI((n) => (n + 1) % tickerItems.length), 2600)
    return () => clearInterval(t)
  }, [paused])
  const n = tickerItems.length
  return (
    <section className="roller-sec" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="wrap roller">
        <span className="roller-label">We look for</span>
        <div className="roller-window" aria-live="polite">
          <div className="roller-stack" style={{ transform: `translateY(calc(var(--rh) * ${-i}))` }}>
            {tickerItems.map((t, k) => (
              <span key={t} className={'roller-item' + (k === i ? ' on' : '')} aria-hidden={k !== i}>{t}</span>
            ))}
          </div>
        </div>
        <div className="roller-meta">
          <span className="roller-count"><b>{String(i + 1).padStart(2, '0')}</b> / {String(n).padStart(2, '0')}</span>
          <span className="roller-bar"><i key={i + (paused ? 'p' : '')} className={paused ? 'paused' : ''} /></span>
        </div>
      </div>
    </section>
  )
}
