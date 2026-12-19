import { useEffect, useRef, useState } from 'react'

// Smoothly animates a number toward `target` (easeOutCubic).
export function useTween(target, ms = 700) {
  const [val, setVal] = useState(target)
  const from = useRef(target)
  useEffect(() => {
    const start = performance.now(), a = from.current, b = target
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { from.current = b; setVal(b); return }
    let raf
    const tick = (t) => {
      const p = Math.min(1, (t - start) / ms), e = 1 - Math.pow(1 - p, 3)
      const v = a + (b - a) * e
      from.current = v; setVal(v)
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [target, ms])
  return val
}
