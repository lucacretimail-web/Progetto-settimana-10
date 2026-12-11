// Import: i CSS in quest'ordine perché index.css deve poter sovrascrivere Bootstrap; il font in versione opsz, che ha la dimensione ottica e il peso (200-800) e serve alla temperatura
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap-icons/font/bootstrap-icons.min.css'
import '@fontsource-variable/bricolage-grotesque/standard.css'
import './index.css'
import App from './App.jsx'

// Avvio
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
