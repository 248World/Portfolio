import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { LanguageProvider } from './i18n'
import { ThemeProvider } from './theme'
import '@fortawesome/fontawesome-free/css/all.min.css'
import './styles.css'
createRoot(document.getElementById('root')).render(
  <LanguageProvider><ThemeProvider><App /></ThemeProvider></LanguageProvider>
)
