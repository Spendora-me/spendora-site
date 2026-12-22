import { useEffect } from 'react'

// Any action that brings a visitor closer to us (audit / contact / WhatsApp / send)
// sets html.cta-hot while hovered or focused; the logo's water level reacts to it.
const SEL = 'a[href$="#contact"], a[href^="mailto:"], .wa, #contact button[type="submit"], [data-cta]'

export default function useCtaHot() {
  useEffect(() => {
    const root = document.documentElement
    const on = (e) => { if (e.target.closest?.(SEL)) root.classList.add('cta-hot') }
    const off = (e) => {
      const from = e.target.closest?.(SEL)
      if (from && !from.contains(e.relatedTarget)) root.classList.remove('cta-hot')
    }
    document.addEventListener('pointerover', on)
    document.addEventListener('pointerout', off)
    document.addEventListener('focusin', on)
    document.addEventListener('focusout', off)
    return () => {
      document.removeEventListener('pointerover', on); document.removeEventListener('pointerout', off)
      document.removeEventListener('focusin', on); document.removeEventListener('focusout', off)
      root.classList.remove('cta-hot')
    }
  }, [])
}
