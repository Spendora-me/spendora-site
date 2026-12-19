import { useEffect, useState } from 'react'
import Logo from './Logo.jsx'
import Icon from './Icon.jsx'

const links = [
  ['#leaks', 'What we find'], ['#calculator', 'ROAS check'], ['#process', 'How it works'],
  ['#pricing', 'Pricing'], ['#faq', 'FAQ'],
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <header id="top" className={scrolled ? 'scrolled' : ''}>
      <nav className="nav">
        <Logo />
        <ul id="menu" className={open ? 'open' : ''}>
          {links.map(([href, label]) => (
            <li key={href}><a href={href} onClick={() => setOpen(false)}>{label}</a></li>
          ))}
        </ul>
        <a href="#contact" className="btn btn-dark">Request an audit <span className="arrow"><Icon name="arrow" size={14} stroke={2.2} /></span></a>
        <button className="menu-btn" aria-label="Open menu" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
          <span /><span />
        </button>
      </nav>
    </header>
  )
}
