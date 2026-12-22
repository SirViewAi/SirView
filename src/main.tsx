import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import CssBaseline from '@mui/material/CssBaseline'
import { ThemeProvider } from '@mui/material/styles'
import { I18nProvider } from '@/lib/i18n'
import { SmoothScroll } from '@/components/SmoothScroll'
import { theme } from '@/theme'
import '@fontsource-variable/geist'
import '@fontsource-variable/martian-mono/wdth.css'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <I18nProvider>
        <SmoothScroll>
          <App />
        </SmoothScroll>
      </I18nProvider>
    </ThemeProvider>
  </StrictMode>,
)
