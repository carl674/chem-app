/**
 * PROPRIETARY SOFTWARE — Carl Gutsmann © 2026
 * Weitergabe an Dritte strengstens untersagt.
 * Redistribution to third parties strictly prohibited.
 */
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { LanguageProvider } from './i18n/LanguageContext'
import { AnalyzerSettingsProvider } from './settings/AnalyzerSettings'
import { ToastProvider } from './components/Toast/Toast'
import App from './App.tsx'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <LanguageProvider>
        <AnalyzerSettingsProvider>
          <ToastProvider>
            <App />
          </ToastProvider>
        </AnalyzerSettingsProvider>
      </LanguageProvider>
    </BrowserRouter>
  </StrictMode>,
)
