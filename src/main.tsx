import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { fijarAltura } from './lib/altura'
import App from './App.tsx'

fijarAltura()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
