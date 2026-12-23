import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../src/index.css'
import CaseStudiesApp from '../src/case-studies/CaseStudiesApp.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CaseStudiesApp />
  </StrictMode>,
)
