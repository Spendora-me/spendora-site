import { useEffect, useState } from 'react'
import Logo from './Logo.jsx'
import Icon from './Icon.jsx'

const links = [
  ['#leaks', 'What we find'], ['#calculator', 'ROAS check'], ['#process', 'How it works'],
  ['#pricing', 'Pricing'], ['#faq', 'FAQ'],
]

export default function Header({ base = '' }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <>
    <a href="#main" className="skip-link">Skip to main content</a>
    <header id="top" className={scrolled ? 'scrolled' : ''}>
      <nav className="nav">
        <Logo base={base} />
        <ul id="menu" className={open ? 'open' : ''}>
          {links.map(([href, label]) => (
            <li key={href}><a href={base + href} onClick={() => setOpen(false)}>{label}</a></li>
          ))}
        </ul>
        <a href={base + '#contact'} className="btn btn-dark">Request an audit <span className="arrow"><Icon name="arrow" size={14} stroke={2.2} /></span></a>
        <button className="menu-btn" aria-label="Open menu" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
          <span /><span />
        </button>
      </nav>
    </header>
    </>
  )
}
