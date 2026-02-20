import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import PrimerComponente from './PrimerComponente.jsx'
import SegundoComponente from './SegundoComponente.jsx'
import TercerComponente from './TercerComponente.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <PrimerComponente />
    <SegundoComponente />
    <TercerComponente />
  </StrictMode>,
)
