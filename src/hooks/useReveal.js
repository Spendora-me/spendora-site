import { useEffect } from 'react'

// Scroll reveal, card spotlight, magnetic buttons and 3D tilt on [data-tilt].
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

    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const onMove = (e) => {
      if (!e.target.closest) return
      const card = e.target.closest('.card, .diff, .founder, .price, .tile')
      if (card) {
        const r = card.getBoundingClientRect()
        card.style.setProperty('--mx', `${e.clientX - r.left}px`)
        card.style.setProperty('--my', `${e.clientY - r.top}px`)
      }
      if (calm || !fine) return
      const tilt = e.target.closest('[data-tilt]')
      if (tilt) {
        const r = tilt.getBoundingClientRect()
        const px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5
        tilt.style.setProperty('--rx', `${(-py * 6).toFixed(2)}deg`)
        tilt.style.setProperty('--ry', `${(px * 6).toFixed(2)}deg`)
      }
      const mag = e.target.closest('.btn, .wa')
      if (mag) {
        const r = mag.getBoundingClientRect()
        mag.style.setProperty('--tx', `${((e.clientX - r.left - r.width / 2) * 0.18).toFixed(1)}px`)
        mag.style.setProperty('--ty', `${((e.clientY - r.top - r.height / 2) * 0.28).toFixed(1)}px`)
      }
    }
    const onOut = (e) => {
      if (!e.target.closest) return
      const t = e.target.closest('[data-tilt]')
      if (t && !t.contains(e.relatedTarget)) { t.style.setProperty('--rx', '0deg'); t.style.setProperty('--ry', '0deg') }
      const m = e.target.closest('.btn, .wa')
      if (m && !m.contains(e.relatedTarget)) { m.style.setProperty('--tx', '0px'); m.style.setProperty('--ty', '0px') }
    }
    document.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerout', onOut, { passive: true })
    return () => { io && io.disconnect(); document.removeEventListener('pointermove', onMove); document.removeEventListener('pointerout', onOut) }
  }, [])
}
