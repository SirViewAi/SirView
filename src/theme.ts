import { createTheme } from '@mui/material/styles'

export const theme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: '#bd522b' },
    secondary: { main: '#df6c3d' },
    background: { default: '#f4f2ed', paper: '#faf9f6' },
    text: { primary: '#121211', secondary: '#66625a' },
  },
  shape: { borderRadius: 10 },
  typography: {
    fontFamily: '"Plus Jakarta Sans", ui-sans-serif, system-ui, sans-serif',
  },
})
