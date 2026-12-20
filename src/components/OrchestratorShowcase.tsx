import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { cn } from '@/lib/utils'

/**
 * Gerçek Olnoz `flow` oturumundan kaydedilmiş orkestratör videosu:
 * fareyle ikinci bir ajan grubu eklenir, kablolanır, modele bağlanır ve
 * iki paralel grup aynı tuvalde gösterilir.
 */
export function OrchestratorShowcase({ className }: { className?: string }) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const userPausedRef = useRef(false)
  const [prefersReduced] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const [playing, setPlaying] = useState(() => !prefersReduced)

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
      { threshold: 0.35 },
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
    <div ref={wrapRef} className={cn('group relative overflow-hidden bg-[#0b0b0a]', className)}>
      <video
        ref={videoRef}
        className="block aspect-video w-full object-cover"
        src={`${import.meta.env.BASE_URL}media/olnoz-orkestrator.mp4`}
        poster={`${import.meta.env.BASE_URL}media/olnoz-orkestrator-poster.jpg`}
        autoPlay={!prefersReduced}
        muted
        loop
        playsInline
        preload="metadata"
        disablePictureInPicture
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        aria-label="Olnoz Flow çoklu ajan grubu kaydı: üç paralel ajan grubu fareyle kurulur, kablolanır ve NVIDIA modeline bağlanır"
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? 'Kaydı duraklat' : 'Kaydı oynat'}
        className={cn(
          'absolute right-3 bottom-3 grid size-9 place-items-center rounded-lg border border-white/15 bg-black/65 text-cream backdrop-blur-md transition duration-150 hover:bg-black/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rust-bright',
          playing
            ? 'opacity-100 sm:opacity-0 sm:group-focus-within:opacity-100 sm:group-hover:opacity-100'
            : 'opacity-100',
        )}
      >
        {playing ? (
          <Pause className="size-3.5 fill-current" />
        ) : (
          <Play className="size-3.5 translate-x-px fill-current" />
        )}
      </button>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
      />
    </div>
  )
}
