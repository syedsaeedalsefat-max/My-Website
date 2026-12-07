import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './globals.css'
import App from './App'
import { ThemeProvider } from './context/ThemeContext'
import { enforceUrlInputGuard } from './utils/security'
import { syncDeviceAttributes } from './utils/useDevice'

enforceUrlInputGuard()
syncDeviceAttributes()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <ThemeProvider>
        <App />
      </ThemeProvider>
    </BrowserRouter>
  </StrictMode>,
)
