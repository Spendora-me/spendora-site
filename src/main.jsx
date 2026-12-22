import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/inter'
import '@fontsource-variable/inter-tight'
import '@fontsource/instrument-serif/400.css'
import '@fontsource/instrument-serif/400-italic.css'
import App from './App.jsx'
import SampleAudit from './SampleAudit.jsx'
import LegalPage, { LEGAL_PAGES } from './LegalPage.jsx'
import './styles.css'
import { loadAnalytics } from './analytics.js'

loadAnalytics()

const path = location.pathname.replace(/\/$/, '')
const page = LEGAL_PAGES[path] ? <LegalPage path={path} /> : path === '/sample-audit' ? <SampleAudit /> : <App />

createRoot(document.getElementById('root')).render(<StrictMode>{page}</StrictMode>)
