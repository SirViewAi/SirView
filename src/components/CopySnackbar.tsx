import Alert from '@mui/material/Alert'
import Snackbar from '@mui/material/Snackbar'

/** Kopyalama geri bildirimi: MUI Snackbar + Alert, turuncu şerit. */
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
          bgcolor: '#ff5a14',
          color: '#101210',
          borderRadius: '4px',
          px: 2.25,
          py: 0.25,
          fontSize: 15,
          fontWeight: 600,
          letterSpacing: '-0.01em',
          boxShadow: 'none',
          '& .MuiAlert-message': { py: 0.75 },
        }}
      >
        {message}
      </Alert>
    </Snackbar>
  )
}
