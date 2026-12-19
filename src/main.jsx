import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import SampleAudit from './SampleAudit.jsx'
import './styles.css'
import { loadAnalytics } from './analytics.js'

loadAnalytics()

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {location.pathname.replace(/\/$/, '') === '/sample-audit' ? <SampleAudit /> : <App />}
  </StrictMode>,
)
