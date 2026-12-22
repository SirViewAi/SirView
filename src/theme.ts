import { createTheme } from '@mui/material/styles'

export const theme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: '#c23d00' },
    secondary: { main: '#ff6a2b' },
    background: { default: '#f1f2ee', paper: '#fafbf8' },
    text: { primary: '#101210', secondary: '#555a53' },
  },
  shape: { borderRadius: 4 },
  typography: {
    fontFamily: '"Geist Variable", ui-sans-serif, system-ui, sans-serif',
  },
})
