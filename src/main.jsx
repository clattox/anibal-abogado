import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import AbogadoLanding from './abogado-landing'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AbogadoLanding />
  </StrictMode>,
)
