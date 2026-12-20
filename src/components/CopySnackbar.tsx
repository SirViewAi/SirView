import Alert from '@mui/material/Alert'
import Snackbar from '@mui/material/Snackbar'

/** Kopyalama geri bildirimi: MUI Snackbar + Alert, koyu cam çip görünümü. */
export function CopySnackbar({
  open,
  onClose,
  message = 'Kurulum komutu kopyalandı',
}: {
  open: boolean
  onClose: () => void
  message?: string
}) {
  return (
    <Snackbar
      open={open}
      autoHideDuration={2400}
      onClose={onClose}
      anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
    >
      <Alert
        severity="success"
        variant="filled"
        icon={false}
        sx={{
          bgcolor: '#1b1a18',
          color: '#f3efe6',
          borderRadius: '999px',
          px: 2.25,
          py: 0.25,
          fontSize: 13,
          fontWeight: 500,
          letterSpacing: '-0.01em',
          boxShadow:
            '0 18px 40px -16px rgba(0,0,0,0.55), inset 0 0 0 1px rgba(255,255,255,0.08)',
          '& .MuiAlert-message': { py: 0.75 },
        }}
      >
        {message}
      </Alert>
    </Snackbar>
  )
}
