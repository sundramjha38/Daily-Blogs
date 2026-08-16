import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { AppcontextProvider } from './context/Appcontext'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
 <BrowserRouter>
    <AppcontextProvider>
      <App />
    </AppcontextProvider>
 </BrowserRouter>
);
