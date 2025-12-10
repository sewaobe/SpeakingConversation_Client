import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import PracticeSpeakingPage from './views/PracticeSpeakingPage'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <PracticeSpeakingPage />
  </StrictMode>,
)
