import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { gsap } from '@/lib/gsap'
import { cn } from '@/lib/utils'

/**
 * Gerçek Olnoz PTY oturumundan kaydedilmiş video vitrini.
 * GSAP ScrollTrigger ile hafifçe açılır; tıklanınca duraklar/oynar.
 */
export function ShowcaseWindow({ className }: { className?: string }) {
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
      { threshold: 0.25 },
    )
    io.observe(wrap)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    const wrap = wrapRef.current
    if (!wrap) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        wrap,
        { y: 36, scale: 0.968, rotateX: 5 },
        {
          y: 0,
          scale: 1,
          rotateX: 0,
          ease: 'none',
          transformPerspective: 1400,
          transformOrigin: '50% 25%',
          scrollTrigger: {
            trigger: wrap,
            start: 'top bottom',
            end: 'top 58%',
            scrub: 0.5,
          },
        },
      )
    }, wrap)

    return () => ctx.revert()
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
      <div className="group relative overflow-hidden rounded-2xl border border-ink/15 bg-[#0b0b0a] shadow-[0_48px_90px_-48px_rgba(18,18,17,0.55)]">
        <video
          ref={videoRef}
          className="block aspect-video w-full object-cover"
          src={`${import.meta.env.BASE_URL}media/olnoz-oturum.mp4`}
          poster={`${import.meta.env.BASE_URL}media/olnoz-poster.jpg`}
          autoPlay={!prefersReduced}
          muted
          loop
          playsInline
          preload="metadata"
          disablePictureInPicture
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          aria-label="Olnoz gerçek oturum kaydı: giriş ekranı, canlı NVIDIA sohbet, /talk sesli mod, /desktop ile uygulama açma, onay kapısı ve kapatma"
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
          className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
        />
      </div>

      <div className="mt-3.5 flex flex-wrap items-center justify-between gap-x-6 gap-y-1 px-1 font-mono text-[12px] font-medium tabular-nums text-ink/75 [text-shadow:0_0_12px_#f4f2ed,0_0_5px_#f4f2ed]">
        <span>Gerçek Olnoz · sohbet → /talk → /desktop</span>
        <span>26.5 sn · 1920×1080 · İngilizce</span>
      </div>
    </div>
  )
}
