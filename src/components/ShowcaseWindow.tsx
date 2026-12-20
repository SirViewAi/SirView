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
  const [playing, setPlaying] = useState(
    () =>
      typeof window === 'undefined' ||
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      video.pause()
    }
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
      void video
        .play()
        .then(() => setPlaying(true))
        .catch(() => {})
    } else {
      video.pause()
      setPlaying(false)
    }
  }

  return (
    <div ref={wrapRef} className={cn('relative', className)}>
      <div className="relative overflow-hidden rounded-[22px] border border-white/[0.07] bg-[#0b0b0a] p-1.5 shadow-[0_60px_110px_-44px_rgba(28,24,20,0.62),0_22px_44px_-24px_rgba(28,24,20,0.38)] sm:rounded-[26px] sm:p-2">
        <div className="group relative overflow-hidden rounded-[16px] bg-[#0b0b0a] sm:rounded-[19px]">
          <video
            ref={videoRef}
            className="block aspect-video w-full object-cover"
            src="/media/olnoz-oturum.mp4"
            poster="/media/olnoz-poster.jpg"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            disablePictureInPicture
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            aria-label="Olnoz terminal oturumunun gerçek kaydı: yazılı soru, akan yanıt ve akış orkestratörü"
          />
          <button
            type="button"
            onClick={toggle}
            aria-label={playing ? 'Kaydı duraklat' : 'Kaydı oynat'}
            className={cn(
              'absolute right-3 bottom-3 grid size-9 place-items-center rounded-full border border-white/10 bg-black/55 text-cream backdrop-blur-md transition hover:bg-black/75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rust-bright',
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
            className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0_1px_0_rgba(255,255,255,0.09)]"
          />
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 px-1 font-mono text-[10px] tracking-[0.15em] text-ink/45 uppercase sm:mt-5">
        <span className="flex items-center gap-2.5">
          <span className="relative flex size-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-rust opacity-60" />
            <span className="relative inline-flex size-1.5 rounded-full bg-rust" />
          </span>
          Gerçek olnoz oturumu · 150×42 PTY
        </span>
        <span>17 sn · 1280×720 · sessiz kayıt</span>
      </div>
    </div>
  )
}
