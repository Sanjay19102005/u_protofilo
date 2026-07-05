import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './index.css'
import { setupLazyLoading } from './lib/performanceOptimization'

// Initialize performance optimizations
setupLazyLoading()

// Monitor Web Vitals in development
if (import.meta.env.DEV) {
  import('./lib/performanceOptimization').then(({ monitorWebVitals }) => {
    monitorWebVitals()
  })
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
