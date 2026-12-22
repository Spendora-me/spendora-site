import { StrictMode } from 'react'
import App from './App.jsx'
import SampleAudit from './SampleAudit.jsx'
import LegalPage, { LEGAL_PAGES } from './LegalPage.jsx'
import RtoCalculatorPage from './RtoCalculatorPage.jsx'

export default function Root({ path }) {
  let page = <App />
  if (LEGAL_PAGES[path]) page = <LegalPage path={path} />
  else if (path === '/sample-audit') page = <SampleAudit />
  else if (path === '/rto-cod-profit-calculator') page = <RtoCalculatorPage />
  return <StrictMode>{page}</StrictMode>
}
