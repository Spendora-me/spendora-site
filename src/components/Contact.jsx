import { useState } from 'react'
import Eyebrow from './Eyebrow.jsx'
import Icon from './Icon.jsx'
import { CONTACT_EMAIL } from '../config.js'
import { CURRENCIES, useCurrency } from '../currency.jsx'

const planOptions = ['Profit Leak Audit', '60-day pilot', 'Retainer', 'Not sure yet']

// No backend yet: submitting opens a prefilled email to CONTACT_EMAIL.
export default function Contact({ plan, setPlan }) {
  const { cur } = useCurrency()
  const spendOptions = CURRENCIES[cur].spendBands
  const [f, setF] = useState({ name: '', brand: '', email: '', phone: '', spend: 1, message: '' })
  const [msg, setMsg] = useState({ text: '', error: false })
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)
    if (!f.name.trim() || !f.brand.trim() || !emailOk) {
      setMsg({ text: 'Please add your name, brand and a valid email.', error: true })
      return
    }
    const body = `Name: ${f.name}\nBrand: ${f.brand}\nEmail: ${f.email}\nPhone: ${f.phone}\nMonthly ad spend: ${spendOptions[f.spend]}\nInterested in: ${plan}\n\n${f.message}`
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Audit request: ' + f.brand)}&body=${encodeURIComponent(body)}`
    setMsg({ text: 'Your email app should open with the details filled in. Just press send.', error: false })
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
        </div>
        <form noValidate onSubmit={submit}>
          <div><label htmlFor="f-name">Your name</label><input id="f-name" value={f.name} onChange={set('name')} autoComplete="name" required /></div>
          <div><label htmlFor="f-brand">Brand</label><input id="f-brand" value={f.brand} onChange={set('brand')} autoComplete="organization" required /></div>
          <div><label htmlFor="f-email">Work email</label><input id="f-email" type="email" value={f.email} onChange={set('email')} autoComplete="email" required /></div>
          <div><label htmlFor="f-phone">Phone / WhatsApp</label><input id="f-phone" type="tel" value={f.phone} onChange={set('phone')} autoComplete="tel" /></div>
          <div><label htmlFor="f-spend">Monthly ad spend</label>
            <select id="f-spend" value={f.spend} onChange={(e) => setF({ ...f, spend: +e.target.value })}>{spendOptions.map((o, i) => <option key={o} value={i}>{o}</option>)}</select></div>
          <div><label htmlFor="f-plan">Interested in</label>
            <select id="f-plan" value={plan} onChange={(e) => setPlan(e.target.value)}>{planOptions.map((o) => <option key={o}>{o}</option>)}</select></div>
          <div className="full"><label htmlFor="f-msg">What's bothering you about your ads? (optional)</label><textarea id="f-msg" value={f.message} onChange={set('message')} /></div>
          <div className="full"><button type="submit" className="btn btn-dark">Send request <span className="arrow"><Icon name="arrow" size={14} stroke={2.2} /></span></button></div>
          <p className="form-msg full" role="status" style={msg.error ? { color: 'var(--amber-text)' } : undefined}>{msg.text}</p>
        </form>
        </div>
       </div>
      </div>
    </section>
  )
}
