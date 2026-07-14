import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>{/* error 발생률 줄어들게 해줌 */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
