import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'; // <--- AGREGADO
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* EL COMPONENTE <App /> DEBE SER ENVUELTO POR <BrowserRouter> */}
    <BrowserRouter> 
      <App />
    </BrowserRouter>
  </StrictMode>,
)