import { renderToString } from 'react-dom/server'
import Root from './Root.jsx'

export * from './pages.js'
export const render = (path) => renderToString(<Root path={path} />)
