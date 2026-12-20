import { createTheme } from '@mui/material/styles'

export const theme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: '#18181b' },
    secondary: { main: '#7c3aed' },
    background: { default: '#ffffff', paper: '#ffffff' },
  },
  shape: { borderRadius: 10 },
  typography: {
    fontFamily: '"Geist Variable", ui-sans-serif, system-ui, sans-serif',
  },
})
