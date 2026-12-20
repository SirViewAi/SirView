import { useEffect, useRef, useState } from 'react'
import Tooltip from '@mui/material/Tooltip'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { AsciiSpiral, type VoicePhase } from '@/components/AsciiSpiral'
import { gsap, SplitText } from '@/lib/gsap'
import { useI18n } from '@/lib/i18n'
import { cn } from '@/lib/utils'

/**
 * Olnoz sesli modun iki gözlü yüzü: sol göz uzun, sağ göz kısa.
 * Dinlerken doğal göz kırpar; duraklatıldığında/beklemede sakinleşir.
 */
function OlnozEyes({ phase }: { phase: VoicePhase }) {
  const active = phase === 'listening'
  const paused = phase === 'paused'

  return (
    <span
      aria-hidden="true"
      className="flex h-[18px] items-end justify-center gap-[4px]"
    >
      <span
        className={cn(
          'w-[6px] rounded-full bg-white transition-all duration-200',
          active
            ? 'olnoz-eye h-[17px]'
            : paused
              ? 'h-[8px] opacity-85'
              : 'h-[6px] opacity-55',
        )}
      />
      <span
        className={cn(
          'w-[6px] rounded-full bg-white transition-all duration-200',
          active
            ? 'olnoz-eye h-[10px]'
            : paused
              ? 'h-[8px] opacity-85'
              : 'h-[6px] opacity-55',
        )}
      />
    </span>
  )
}

export function VoiceSection() {
  const { lang, t } = useI18n()
  const reduce = useReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const [phase, setPhase] = useState<VoicePhase>('listening')

  useEffect(() => {
    const section = sectionRef.current
    const heading = headingRef.current
    if (!section || !heading || reduce) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let split: SplitText | null = null
    const ctx = gsap.context(() => {
      split = SplitText.create(heading, { type: 'words', mask: 'words' })
      gsap.from(split.words, {
        yPercent: 100,
        opacity: 0,
        duration: 0.72,
        ease: 'power3.out',
        stagger: 0.04,
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: section, start: 'top 80%', once: true },
      })
    }, section)

    return () => {
      ctx.revert()
      split?.revert()
    }
  }, [lang, reduce])

  const toggleMain = () => {
    setPhase((prev) => (prev === 'listening' ? 'paused' : 'listening'))
  }

  const handleStopOrStart = () => {
    setPhase((prev) => (prev === 'stopped' ? 'listening' : 'stopped'))
  }

  const promptText = t.voice.prompts[phase]

  const listening = phase === 'listening'

  return (
    <section
      id="ses"
      ref={sectionRef}
      className="relative isolate scroll-mt-16 overflow-hidden bg-void text-cream"
    >
      {/* Sol hizalı, mimari oranlı bölüm başlığı */}
      <div className="relative z-10 mx-auto max-w-[1280px] px-4 pt-14 pb-9 sm:px-6 sm:pt-20 sm:pb-12">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-[12px] font-medium text-rust-bright">
              {t.voice.eyebrow}
            </p>
            <h2
              key={lang}
              ref={headingRef}
              className="mt-2.5 text-[clamp(1.9rem,4.4vw,3.45rem)] leading-[1.06] font-semibold tracking-[-0.032em] text-balance text-cream sm:mt-3"
            >
              {t.voice.headline}
            </h2>
          </div>
          <p className="max-w-md text-[15px] leading-relaxed text-cream/82 md:pb-1">
            <code className="font-mono text-[13.5px] font-medium text-cream">
              {t.voice.subPrefix}
            </code>{' '}
            {t.voice.subBody}
          </p>
        </div>
      </div>

      {/* Sarmal sahnesi: ince çizgilerle çerçevelenmiş odak alanı */}
      <div className="relative border-y border-white/[0.1]">
        {/* Sarmal tuvali + gerçek Olnoz ses kontrolü */}
        <div className="relative h-[360px] w-full sm:h-[460px] lg:h-[500px]">
          <AsciiSpiral
            phase={phase}
            amplitude={100}
            className="absolute inset-0 h-full w-full"
          />

          {/* Kenar sönümleri */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(72%_86%_at_50%_50%,transparent_36%,rgba(10,10,9,0.88)_100%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-void to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-void to-transparent"
          />

          {/* Gerçek Olnoz sesli kontrol çubuğu */}
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 px-4">
            <div className="flex w-full max-w-[380px] items-center justify-center gap-2.5 sm:w-auto sm:max-w-none sm:gap-3">
              <Tooltip
                title={
                  phase === 'listening'
                    ? t.voice.togglePause
                    : phase === 'paused'
                      ? t.voice.toggleResume
                      : t.voice.toggleStart
                }
              >
                <button
                  type="button"
                  onClick={toggleMain}
                  aria-label={
                    phase === 'listening'
                      ? t.voice.togglePause
                      : phase === 'paused'
                        ? t.voice.toggleResume
                        : t.voice.toggleStart
                  }
                  aria-pressed={listening}
                  className="voice-surface grid size-[52px] shrink-0 place-items-center rounded-full text-white transition duration-150 hover:bg-[#1a1c20]/95 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rust-bright sm:size-[58px]"
                >
                  <OlnozEyes phase={phase} />
                </button>
              </Tooltip>

              <div className="voice-surface flex h-[52px] min-w-0 flex-1 items-center justify-between gap-3 rounded-full pr-2 pl-4 sm:h-[58px] sm:flex-none sm:min-w-[400px] sm:pr-2.5 sm:pl-6">
                <div className="flex min-w-0 items-center gap-3">
                  <span
                    aria-hidden="true"
                    className={cn(
                      'flex h-[22px] shrink-0 items-center gap-[2.5px]',
                      !listening && 'eq-idle',
                    )}
                  >
                    {[7, 14, 21, 14, 7].map((bar, i) => (
                      <span
                        key={i}
                        className="eq-bar w-[2px] rounded-full bg-white/95"
                        style={{ height: bar }}
                      />
                    ))}
                  </span>

                  <span className="flex min-w-0 items-center truncate text-[14.5px] font-medium tracking-[-0.01em] whitespace-nowrap text-[#d0d3da] sm:text-[15.5px]">
                    <span
                      aria-hidden="true"
                      className={cn(
                        'mr-[3px] inline-block h-[18px] w-[1.5px] shrink-0 rounded-full bg-white transition-opacity',
                        listening ? 'voice-caret opacity-100' : 'opacity-0',
                      )}
                    />
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.span
                        key={phase}
                        initial={reduce ? false : { opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={reduce ? undefined : { opacity: 0, y: -4 }}
                        transition={{ duration: 0.18 }}
                        className="truncate"
                      >
                        {promptText}
                      </motion.span>
                    </AnimatePresence>
                  </span>
                </div>

                <Tooltip
                  title={phase === 'stopped' ? t.voice.startBtn : t.voice.stopBtn}
                >
                  <button
                    type="button"
                    onClick={handleStopOrStart}
                    aria-label={
                      phase === 'stopped' ? t.voice.startBtn : t.voice.stopBtn
                    }
                    className="grid size-[38px] shrink-0 place-items-center rounded-full bg-[#24262b] text-white ring-1 ring-white/[0.18] transition duration-150 hover:bg-[#30333a] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rust-bright sm:size-[42px]"
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        'block size-[11px] rounded-[2px] bg-white transition-transform duration-150',
                        phase === 'stopped' && 'scale-90 opacity-65',
                      )}
                    />
                  </button>
                </Tooltip>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
