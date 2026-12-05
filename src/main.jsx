import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Landing from './componentes/Landing.jsx'

// / → la landing de descarga de @Film para Mac. El editor web viejo (FilmCraft) se quitó
// el 2026-12-05: /app lleva a la landing.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Landing />
  </StrictMode>,
)
