import Dialog from '@mui/material/Dialog'
import IconButton from '@mui/material/IconButton'
import Tooltip from '@mui/material/Tooltip'
import { X } from 'lucide-react'
import { useI18n } from '@/lib/i18n'

export interface LightboxMedia {
  kind: 'video' | 'image'
  src: string
  poster?: string
  title: string
  caption?: string
}

export function MediaLightbox({
  media,
  onClose,
}: {
  media: LightboxMedia | null
  onClose: () => void
}) {
  const { lang } = useI18n()
  const closeLabel = lang === 'tr' ? 'Önizlemeyi kapat' : 'Close preview'

  return (
    <Dialog
      open={Boolean(media)}
      onClose={onClose}
      maxWidth="lg"
      fullWidth
      aria-labelledby="media-lightbox-title"
      slotProps={{
        backdrop: {
          sx: {
            backgroundColor: 'rgba(10, 10, 9, 0.84)',
            backdropFilter: 'blur(12px)',
          },
        },
        paper: {
          sx: {
            bgcolor: '#0d0d0c',
            color: '#f4f2ed',
            borderRadius: '16px',
            border: '1px solid rgba(255, 255, 255, 0.14)',
            boxShadow: '0 40px 100px -24px rgba(0, 0, 0, 0.85)',
            overflow: 'hidden',
            backgroundImage: 'none',
          },
        },
      }}
    >
      {media && (
        <div>
          <div className="flex items-center justify-between gap-4 border-b border-white/[0.1] px-5 py-3.5">
            <div className="min-w-0">
              <h3
                id="media-lightbox-title"
                className="truncate text-[15px] font-semibold tracking-[-0.015em] text-cream"
              >
                {media.title}
              </h3>
              {media.caption && (
                <p className="mt-0.5 truncate font-mono text-[12px] text-cream/65">
                  {media.caption}
                </p>
              )}
            </div>
            <Tooltip title={closeLabel}>
              <IconButton
                onClick={onClose}
                aria-label={closeLabel}
                size="small"
                sx={{
                  color: 'rgba(244, 242, 237, 0.8)',
                  border: '1px solid rgba(255, 255, 255, 0.14)',
                  borderRadius: '8px',
                  '&:hover': {
                    bgcolor: 'rgba(255, 255, 255, 0.08)',
                    color: '#f4f2ed',
                  },
                }}
              >
                <X className="size-4" />
              </IconButton>
            </Tooltip>
          </div>

          <div className="bg-[#080807]">
            {media.kind === 'video' ? (
              <video
                src={media.src}
                poster={media.poster}
                controls
                autoPlay
                loop
                playsInline
                className="block aspect-video max-h-[76vh] w-full object-contain"
              />
            ) : (
              <img
                src={media.src}
                alt={media.title}
                referrerPolicy="no-referrer"
                className="block max-h-[76vh] w-full object-contain"
              />
            )}
          </div>
        </div>
      )}
    </Dialog>
  )
}
