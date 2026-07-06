import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Details from './aa/aa.jsx/aa.jsx'
import Info from './aa/aa.jsx/bb.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App /> */}
    <Details/>
    <Info />
  </StrictMode>,
)
