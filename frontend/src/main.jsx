import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { Toaster } from 'sonner'

import './style.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <BrowserRouter>
            <div className="barlow">
                <App />
                <Toaster richColors position="bottom-right" theme="dark" />
            </div>
        </BrowserRouter>
    </StrictMode>,
)
