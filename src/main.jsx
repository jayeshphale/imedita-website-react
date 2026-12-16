import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { preloadRouteForPath } from './routeRegistry.js'

async function mountApp() {
  if (typeof window !== 'undefined') {
    await preloadRouteForPath(window.location.pathname);
  }
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}

mountApp();
