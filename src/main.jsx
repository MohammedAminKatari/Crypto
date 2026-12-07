import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './styles/global.css'
import App from './App.jsx'
import { AuthProvider } from './context/AuthContext.jsx'
import { DemoWalletProvider } from './context/DemoWalletContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <DemoWalletProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </DemoWalletProvider>
    </AuthProvider>
  </StrictMode>,
)
