import { useCallback, useState } from 'react'
import { useReveal } from './hooks/useReveal.js'
import { CurrencyContext } from './currency.jsx'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Rules from './components/Rules.jsx'
import Leaks from './components/Leaks.jsx'
import Calculator from './components/Calculator.jsx'
import Process from './components/Process.jsx'
import Pricing from './components/Pricing.jsx'
import Founders from './components/Founders.jsx'
import Faq from './components/Faq.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import WhatsAppButton from './components/WhatsAppButton.jsx'
import Cursor from './components/Cursor.jsx'

// Starting currency from the browser's language/region; visitors can switch any time.
function detectCurrency() {
  const langs = (navigator.languages || [navigator.language || 'en-US']).join(',')
  if (/-IN\b|^hi|,hi/.test(langs)) return 'INR'
  if (/-GB\b/.test(langs)) return 'GBP'
  if (/-(DE|FR|ES|IT|NL|IE|AT|BE|PT|FI|GR)\b|^(de|fr|es|it|nl|pt|fi)\b/.test(langs)) return 'EUR'
  if (/-US\b/.test(langs)) return 'USD'
  return 'USD'
}

export default function App() {
  useReveal()
  const [plan, setPlan] = useState('Profit Leak Audit')
  const [cur, setCurState] = useState(detectCurrency)
  const [pinned, setPinned] = useState(false)
  const setCur = useCallback((k, pin) => { setCurState(k); if (pin) setPinned(true) }, [])
  return (
    <CurrencyContext.Provider value={{ cur, setCur, pinned }}>
      <Cursor />
      <Header />
      <main>
        <Hero />
        <Rules />
        <Leaks />
        <Calculator />
        <Process />
        <Pricing onPick={setPlan} />
        <Founders />
        <Faq />
        <Contact plan={plan} setPlan={setPlan} />
      </main>
      <Footer />
      <WhatsAppButton />
    </CurrencyContext.Provider>
  )
}
