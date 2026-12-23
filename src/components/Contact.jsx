import { useState } from 'react'
import Eyebrow from './Eyebrow.jsx'
import Icon from './Icon.jsx'
import { CONTACT_EMAIL, CONTACT_PHONE, CONTACT_PHONE_HREF, FORMSPREE_ID } from '../config.js'
import { CURRENCY_ORDER, CURRENCIES, useCurrency } from '../currency.jsx'

const planOptions = ['Profit Leak Audit', '60-day pilot', 'Retainer', 'Not sure yet']

// With FORMSPREE_ID set, the form posts to Formspree; otherwise it opens a prefilled email.
export default function Contact({ plan, setPlan }) {
  const { cur, setCur } = useCurrency()
  const spendOptions = CURRENCIES[cur].spendBands
  const [f, setF] = useState({ name: '', brand: '', email: '', phone: '', spend: 1, message: '' })
  const [msg, setMsg] = useState({ text: '', error: false })
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })

  const [sending, setSending] = useState(false)
  const submit = async (e) => {
    e.preventDefault()
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)
    if (!f.name.trim() || !f.brand.trim() || !emailOk) {
      setMsg({ text: 'Please add your name, brand and a valid email.', error: true })
      return
    }
    const body = `Name: ${f.name}\nBrand: ${f.brand}\nEmail: ${f.email}\nPhone: ${f.phone}\nCurrency: ${cur} (${CURRENCIES[cur].label})\nMonthly ad spend: ${spendOptions[f.spend]}\nInterested in: ${plan}\n\n${f.message}`
    const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Audit request: ' + f.brand)}&body=${encodeURIComponent(body)}`
    if (!FORMSPREE_ID) {
      window.location.href = mailto
      setMsg({ text: 'Your email app should open with the details filled in. Just press send.', error: false })
      return
    }
    setSending(true); setMsg({ text: '', error: false })
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ name: f.name, brand: f.brand, email: f.email, phone: f.phone, currency: cur, monthly_ad_spend: spendOptions[f.spend], plan, message: f.message, _subject: 'Audit request: ' + f.brand, _replyto: f.email }),
      })
      if (!res.ok) throw new Error(String(res.status))
      setF({ name: '', brand: '', email: '', phone: '', spend: 1, message: '' })
      setMsg({ text: "Thanks, we've got it. We'll be in touch soon.", error: false })
    } catch {
      setMsg({ text: `That didn't go through. Please email us at ${CONTACT_EMAIL}.`, error: true })
    } finally { setSending(false) }
  }

  return (
    <section id="contact" style={{ paddingTop: 40 }}>
      <div className="wrap">
       <div className="cta-box reveal">
        <div className="cta-grid">
        <div>
          <Eyebrow n="08">Get started</Eyebrow>
          <h2>Find out where your ad spend is <span className="serif">leaking.</span></h2>
          <p>Tell us a little about your brand. Our first three audits are free.</p>
          <ul>
            <li>Read-only access, nothing changes in your accounts</li>
            <li>Findings sized in your currency, not just percentages</li>
            <li>Founder-led from the first call to the report</li>
          </ul>
          <p style={{ marginTop: 28 }}>Prefer email? <a href={`mailto:${CONTACT_EMAIL}`} className="mail-link">{CONTACT_EMAIL}</a></p>
          <p style={{ marginTop: 10 }}>Prefer to call? <a href={CONTACT_PHONE_HREF} className="mail-link" style={{ whiteSpace: 'nowrap' }}>{CONTACT_PHONE}</a></p>
        </div>
        <form noValidate onSubmit={submit}>
          <div><label htmlFor="f-name">Your name</label><input id="f-name" name="name" value={f.name} onChange={set('name')} autoComplete="name" required /></div>
          <div><label htmlFor="f-brand">Brand</label><input id="f-brand" name="brand" value={f.brand} onChange={set('brand')} autoComplete="organization" required /></div>
          <div><label htmlFor="f-email">Work email</label><input id="f-email" name="email" type="email" value={f.email} onChange={set('email')} autoComplete="email" required /></div>
          <div><label htmlFor="f-phone">Phone / WhatsApp</label><input id="f-phone" name="phone" type="tel" value={f.phone} onChange={set('phone')} autoComplete="tel" /></div>
          <fieldset className="full cur-picker">
            <legend>Currency</legend>
            <div className="cur-chips" role="radiogroup" aria-label="Currency">
              {CURRENCY_ORDER.map((k) => (
                <button type="button" key={k} role="radio" aria-checked={cur === k} className={'cur-chip' + (cur === k ? ' on' : '')} onClick={() => setCur(k, true)} title={CURRENCIES[k].label}>
                  <span className="sym">{CURRENCIES[k].symbol}</span>{k}
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset className="full spend-picker">
            <legend>Monthly ad spend <span>in {cur}</span></legend>
            <div className="bands" role="radiogroup" aria-label="Monthly ad spend" key={cur}>
              {spendOptions.map((o, i) => (
                <button type="button" key={o} role="radio" aria-checked={f.spend === i} className={'band' + (f.spend === i ? ' on' : '')} style={{ '--i': i }} onClick={() => setF({ ...f, spend: i })}>{o}</button>
              ))}
            </div>
          </fieldset>
          <div className="full"><label htmlFor="f-plan">Interested in</label>
            <select id="f-plan" name="plan" value={plan} onChange={(e) => setPlan(e.target.value)}>{planOptions.map((o) => <option key={o}>{o}</option>)}</select></div>
          <div className="full"><label htmlFor="f-msg">What's bothering you about your ads? (optional)</label><textarea id="f-msg" name="message" value={f.message} onChange={set('message')} /></div>
          <div className="full"><button type="submit" className="btn btn-dark" disabled={sending}>{sending ? 'Sending…' : 'Send request'} <span className="arrow"><Icon name="arrow" size={14} stroke={2.2} /></span></button></div>
          <p className="form-note full">We use these details to reply to your enquiry. See our <a href="/privacy/">privacy policy</a>.</p>
          <p className="form-msg full" role="status" style={msg.error ? { color: 'var(--amber-text)' } : undefined}>{msg.text}</p>
        </form>
        </div>
       </div>
      </div>
    </section>
  )
}
