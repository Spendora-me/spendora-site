import { useState } from 'react'
import { useReveal } from './hooks/useReveal.js'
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

export default function App() {
  useReveal()
  // Pricing buttons preselect the plan in the contact form.
  const [plan, setPlan] = useState('Profit Leak Audit')
  return (
    <>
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
    </>
  )
}
