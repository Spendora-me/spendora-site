import { useEffect, useRef } from 'react'

// Cursor follower: a small dot that tracks the pointer exactly and a ring that trails it.
// The ring grows over links/buttons, shows a label over [data-cursor] elements, and
// is disabled on touch devices and for visitors who prefer reduced motion.
// The system cursor is hidden (html.has-cursor); the dot marks the exact click point.
export default function Cursor() {
  const dot = useRef(null), ring = useRef(null), label = useRef(null)
  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || calm) return
    document.documentElement.classList.add('has-cursor')
    let x = innerWidth / 2, y = innerHeight / 2, rx = x, ry = y, raf
    const move = (e) => {
      x = e.clientX; y = e.clientY
      dot.current.style.transform = `translate(${x}px, ${y}px)`
      const t = e.target.closest && e.target.closest('a, button, summary, input, select, textarea, label, [data-cursor]')
      const r = ring.current
      r.classList.toggle('hover', !!t)
      r.classList.toggle('text', !!(t && /INPUT|TEXTAREA/.test(t.tagName) && t.type !== 'range'))
      const lbl = t && t.getAttribute('data-cursor')
      r.classList.toggle('labelled', !!lbl)
      label.current.textContent = lbl || ''
      const txt = !t && e.target.closest('h1, h2, h3, p, li, .val, .v, .amt, .giant, .tape span')
      r.classList.toggle('blend', !!txt)
      const dark = !!(e.target.closest('.cta-box, footer, .tape') && !e.target.closest('form'))
      r.classList.toggle('on-dark', dark); dot.current.classList.toggle('on-dark', dark)
      r.classList.add('on'); dot.current.classList.add('on')
      kick()
    }
    const leave = () => { ring.current.classList.remove('on'); dot.current.classList.remove('on') }
    const down = () => ring.current.classList.add('down')
    const up = () => ring.current.classList.remove('down')
    // The trailing loop only runs while the ring is catching up, so an idle page does no work.
    let running = false
    const loop = () => {
      rx += (x - rx) * 0.16; ry += (y - ry) * 0.16
      ring.current.style.transform = `translate(${rx}px, ${ry}px)`
      if (Math.abs(x - rx) + Math.abs(y - ry) > 0.3) raf = requestAnimationFrame(loop)
      else running = false
    }
    const kick = () => { if (!running) { running = true; raf = requestAnimationFrame(loop) } }
    addEventListener('pointermove', move, { passive: true })
    document.addEventListener('pointerleave', leave)
    addEventListener('pointerdown', down); addEventListener('pointerup', up)
    return () => {
      cancelAnimationFrame(raf); document.documentElement.classList.remove('has-cursor')
      removeEventListener('pointermove', move); document.removeEventListener('pointerleave', leave)
      removeEventListener('pointerdown', down); removeEventListener('pointerup', up)
    }
  }, [])
  return (
    <>
      <div className="cursor-ring" ref={ring} aria-hidden="true"><span ref={label} /></div>
      <div className="cursor-dot" ref={dot} aria-hidden="true" />
    </>
  )
}
