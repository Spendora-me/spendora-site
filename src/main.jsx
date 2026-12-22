import { hydrateRoot, createRoot } from 'react-dom/client'
import '@fontsource-variable/inter'
import '@fontsource-variable/inter-tight'
import '@fontsource/instrument-serif/400.css'
import '@fontsource/instrument-serif/400-italic.css'
import Root from './Root.jsx'
import './styles.css'
import { loadAnalytics } from './analytics.js'

loadAnalytics()

const el = document.getElementById('root')
const app = <Root path={location.pathname.replace(/\/(index\.html)?$/, '') || '/'} />
// Built pages arrive pre-rendered; the dev server sends an empty shell.
if (el.firstElementChild) hydrateRoot(el, app)
else createRoot(el).render(app)
