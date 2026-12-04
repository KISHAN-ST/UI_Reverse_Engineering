import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, HashRouter } from 'react-router-dom'
import '@fontsource-variable/inter/wght.css'
import '@fontsource-variable/inter/wght-italic.css'
import '@fontsource-variable/inter-tight/wght.css'
import './styles/global.css'
import App from './App'

// Hosted previews (claude.ai artifacts) can't use path-based URLs, so that build uses hash routing.
// eslint-disable-next-line react-refresh/only-export-components -- entry file, not a component module
const Router = import.meta.env.VITE_ROUTER === 'hash' ? HashRouter : BrowserRouter

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Router>
      <App />
    </Router>
  </StrictMode>,
)
