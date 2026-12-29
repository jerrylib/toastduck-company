import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { trackLink } from "./analytics";
import App from './App.jsx'

document.addEventListener("click", trackLink, true);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
