import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import Tooltip from '@mui/material/Tooltip'
import { Maximize2, Pause, Play } from 'lucide-react'
import type { LightboxMedia } from '@/components/MediaLightbox'

const MediaLightbox = lazy(() =>
  import('@/components/MediaLightbox').then((m) => ({
    default: m.MediaLightbox,
  })),
)
import { useI18n } from '@/lib/i18n'
import { cn } from '@/lib/utils'

/**
 * Gerçek Olnoz PTY oturumundan kaydedilmiş video vitrini.
 * GSAP ScrollTrigger ile hafifçe açılır; oynat/duraklat ve MUI Dialog tam ekran inceleme sunar.
 */
export function ShowcaseWindow({ className }: { className?: string }) {
  const { t } = useI18n()
  const wrapRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const userPausedRef = useRef(false)
  const [lightbox, setLightbox] = useState<LightboxMedia | null>(null)
  const [prefersReduced] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const [playing, setPlaying] = useState(() => !prefersReduced)

  const videoSrc = `${import.meta.env.BASE_URL}media/olnoz-oturum.mp4`
  const posterSrc = `${import.meta.env.BASE_URL}media/olnoz-poster.jpg`
  const expandLabel = t.showcase.expand

  useEffect(() => {
    const video = videoRef.current
    const wrap = wrapRef.current
    if (!video || !wrap) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      video.pause()
      return
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (userPausedRef.current) return
          void video
            .play()
            .then(() => setPlaying(true))
            .catch(() => setPlaying(false))
        } else {
          video.pause()
          setPlaying(false)
        }
      },
      { threshold: 0.25 },
    )
    io.observe(wrap)
    return () => io.disconnect()
  }, [])

  const toggle = () => {
    const video = videoRef.current
    if (!video) return
    if (video.paused) {
      userPausedRef.current = false
      void video
        .play()
        .then(() => setPlaying(true))
        .catch(() => setPlaying(false))
    } else {
      userPausedRef.current = true
      video.pause()
      setPlaying(false)
    }
  }

  return (
    <div ref={wrapRef} className={cn('relative', className)}>
      <div className="group relative overflow-hidden rounded-lg bg-[#0b0b0a]">
        <video
          ref={videoRef}
          className="block aspect-video w-full object-cover"
          src={videoSrc}
          poster={posterSrc}
          autoPlay={!prefersReduced}
          muted
          loop
          playsInline
          preload="metadata"
          disablePictureInPicture
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          aria-label={t.showcase.aria}
        />

        <div
          className={cn(
            'absolute right-3 bottom-3 flex items-center gap-1.5 transition duration-150',
            playing
              ? 'opacity-100 sm:opacity-0 sm:group-focus-within:opacity-100 sm:group-hover:opacity-100'
              : 'opacity-100',
          )}
        >
          <Tooltip title={expandLabel}>
            <button
              type="button"
              onClick={() =>
                setLightbox({
                  kind: 'video',
                  src: videoSrc,
                  poster: posterSrc,
                  title: t.showcase.leftMeta,
                  caption: t.showcase.rightMeta,
                })
              }
              aria-label={expandLabel}
              className="grid size-11 place-items-center rounded-lg border border-white/20 bg-void text-paper sm:size-10 transition duration-150 hover:bg-[#2f3431] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal-bright"
            >
              <Maximize2 className="size-3.5" />
            </button>
          </Tooltip>

          <Tooltip title={playing ? t.showcase.pause : t.showcase.play}>
            <button
              type="button"
              onClick={toggle}
              aria-label={playing ? t.showcase.pause : t.showcase.play}
              className="grid size-11 place-items-center rounded-lg border border-white/20 bg-void text-paper sm:size-10 transition duration-150 hover:bg-[#2f3431] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal-bright"
            >
              {playing ? (
                <Pause className="size-3.5 fill-current" />
              ) : (
                <Play className="size-3.5 translate-x-px fill-current" />
              )}
            </button>
          </Tooltip>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
        />
      </div>

      <p className="mt-4 text-[15px] text-ink/72">{t.showcase.leftMeta}</p>

      {lightbox && (
        <Suspense fallback={null}>
          <MediaLightbox media={lightbox} onClose={() => setLightbox(null)} />
        </Suspense>
      )}
    </div>
  )
}
