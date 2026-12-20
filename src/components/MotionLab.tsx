import { useState } from 'react'
import Button from '@mui/material/Button'
import Chip from '@mui/material/Chip'
import Paper from '@mui/material/Paper'
import Slider from '@mui/material/Slider'
import Typography from '@mui/material/Typography'
import { RotateCcw } from 'lucide-react'
import { motion, useAnimationControls } from 'motion/react'
import { Badge } from '@/components/ui/badge'

export function MotionLab() {
  const controls = useAnimationControls()
  const [duration, setDuration] = useState(0.8)
  const [runs, setRuns] = useState(0)

  const replay = () => {
    setRuns((count) => count + 1)
    void controls.start({
      x: [0, 200, 0],
      rotate: [0, 180, 360],
      borderRadius: ['28%', '50%', '18%'],
      transition: { duration, ease: 'easeInOut' },
    })
  }

  return (
    <section
      id="lab"
      className="mx-auto max-w-6xl scroll-mt-20 px-4 py-24 sm:px-6"
    >
      <Badge variant="outline" className="mb-3">
        Motion + Material UI
      </Badge>
      <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
        Motion laboratuvarı
      </h2>
      <p className="mt-3 max-w-2xl text-muted-foreground">
        Süreyi MUI Slider ile değiştir, MUI Button ile animasyonu yeniden
        oynat. Kare kontrolü motion’ın <code>useAnimationControls</code>{' '}
        hook’unda.
      </p>

      <Paper elevation={0} className="mt-8 border border-border p-6">
        <div className="grid gap-8 md:grid-cols-[1fr_260px] md:items-center">
          <div className="grid h-56 place-items-center overflow-hidden rounded-xl border border-dashed border-border bg-muted/40">
            <motion.div
              animate={controls}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.92 }}
              className="size-16 rounded-3xl bg-gradient-to-br from-violet-600 to-fuchsia-500 shadow-xl shadow-violet-500/30"
            />
          </div>

          <div className="flex flex-col gap-4">
            <div>
              <Typography variant="overline" color="text.secondary">
                Süre
              </Typography>
              <Typography variant="h5" className="tabular-nums">
                {duration.toFixed(1)} sn
              </Typography>
            </div>

            <Slider
              value={duration}
              min={0.2}
              max={2}
              step={0.1}
              color="secondary"
              aria-label="Animasyon süresi"
              onChange={(_, value) => setDuration(value as number)}
            />

            <Button
              variant="contained"
              disableElevation
              startIcon={<RotateCcw size={16} />}
              onClick={replay}
              sx={{
                textTransform: 'none',
                borderRadius: '10px',
                backgroundColor: '#18181b',
                '&:hover': { backgroundColor: '#27272a' },
              }}
            >
              Yeniden oynat
            </Button>

            <Chip
              label={`${runs} çalıştırma`}
              size="small"
              variant="outlined"
              className="self-start"
            />
          </div>
        </div>
      </Paper>
    </section>
  )
}
