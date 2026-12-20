import { createTheme } from '@mui/material/styles'

export const theme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: '#c65a32' },
    secondary: { main: '#e2703f' },
    background: { default: '#f3f1ec', paper: '#fbfaf7' },
    text: { primary: '#141413', secondary: '#6c6860' },
  },
  shape: { borderRadius: 12 },
  typography: {
    fontFamily: '"Geist Variable", ui-sans-serif, system-ui, sans-serif',
  },
})
