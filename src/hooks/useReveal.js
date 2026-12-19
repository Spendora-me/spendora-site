import { useEffect } from 'react'

// Fades .reveal elements in on scroll, marks .mock as in-view, and drives the card spotlight.
export function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal, .mock')
    const show = (el) => el.classList.add(el.classList.contains('mock') ? 'in-view' : 'in')
    let io
    if ('IntersectionObserver' in window) {
      io = new IntersectionObserver(
        (entries) => entries.forEach((e) => { if (e.isIntersecting) { show(e.target); io.unobserve(e.target) } }),
        { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
      )
      els.forEach((el) => io.observe(el))
    } else els.forEach(show)

    const onMove = (e) => {
      const card = e.target.closest && e.target.closest('.card')
      if (!card) return
      const r = card.getBoundingClientRect()
      card.style.setProperty('--mx', `${e.clientX - r.left}px`)
      card.style.setProperty('--my', `${e.clientY - r.top}px`)
    }
    document.addEventListener('pointermove', onMove, { passive: true })
    return () => { io && io.disconnect(); document.removeEventListener('pointermove', onMove) }
  }, [])
}
