import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import{BrowserRoute as Router} ffrrom 'react-router-dom'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <Route>
    <App />
  </Route>,
)
