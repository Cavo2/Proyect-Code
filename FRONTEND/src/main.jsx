import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './css/main.css'
import './utils/prototypes.js'
import App from './app/App.jsx'


createRoot( document.getElementById( 'root' ) ).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
