import { useEffect, useRef, useState } from 'react'
import Slider from '@mui/material/Slider'
import Tooltip from '@mui/material/Tooltip'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { AsciiSpiral, type VoicePhase } from '@/components/AsciiSpiral'
import {
  AMP_MAX,
  AMP_MIN,
  AMP_PRESETS,
  VOICE_SHORTCUTS,
  clampAmplitude,
  type VoiceShortcutConfig,
} from '@/lib/catalog'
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
  const isTr = lang === 'tr'
  const reduce = useReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const [phase, setPhase] = useState<VoicePhase>('listening')
  const [amplitude, setAmplitude] = useState(100)
  const [activeShortcut, setActiveShortcut] = useState<
    VoiceShortcutConfig['id'] | null
  >(null)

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
    setActiveShortcut(null)
    setPhase((prev) => (prev === 'listening' ? 'paused' : 'listening'))
  }

  const handleStopOrStart = () => {
    setActiveShortcut(null)
    setPhase((prev) => (prev === 'stopped' ? 'listening' : 'stopped'))
  }

  const handleSelectShortcut = (shortcut: VoiceShortcutConfig) => {
    if (activeShortcut === shortcut.id) {
      setActiveShortcut(null)
      setAmplitude(100)
      return
    }
    setActiveShortcut(shortcut.id)
    setAmplitude(clampAmplitude(shortcut.amplitude))
    if (shortcut.id === 'chat') {
      setPhase('paused')
    } else {
      setPhase('listening')
    }
  }

  const selectedShortcutObj = activeShortcut
    ? VOICE_SHORTCUTS.find((s) => s.id === activeShortcut) ?? null
    : null

  const promptText = selectedShortcutObj
    ? isTr
      ? selectedShortcutObj.promptTr
      : selectedShortcutObj.promptEn
    : t.voice.prompts[phase]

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
        {/* İnce sahne üst şeridi */}
        <div className="border-b border-white/[0.08]">
          <div className="mx-auto flex h-11 max-w-[1280px] items-center justify-between gap-4 px-4 font-mono text-[12px] font-medium text-cream/75 sm:px-6">
            <span className="flex items-center gap-2.5">
              <span className="text-cream">olnoz talk</span>
              <span aria-hidden="true" className="hidden text-white/30 sm:inline">
                /
              </span>
              <span className="hidden text-cream/70 sm:inline">
                {t.voice.sceneRight}
              </span>
            </span>
            <span className="tabular-nums text-cream/90">
              {t.voice.statusLabel}:{' '}
              {selectedShortcutObj
                ? `${t.voice.states[phase]} · ${selectedShortcutObj.keyLabel}`
                : t.voice.states[phase]}
            </span>
          </div>
        </div>

        {/* Sarmal tuvali + gerçek Olnoz ses kontrolü */}
        <div className="relative h-[360px] w-full sm:h-[460px] lg:h-[500px]">
          <AsciiSpiral
            phase={phase}
            amplitude={amplitude}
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
                        key={`${phase}-${activeShortcut ?? 'default'}`}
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

            {/* Aktif kısayol açıklaması */}
            <div className="min-h-7">
              <AnimatePresence mode="wait">
                {selectedShortcutObj && (
                  <motion.p
                    key={selectedShortcutObj.id}
                    initial={reduce ? false : { opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduce ? undefined : { opacity: 0, y: -4 }}
                    transition={{ duration: 0.16 }}
                    className="rounded-md border border-white/[0.1] bg-void/85 px-3 py-1 font-mono text-[12px] text-cream/90 backdrop-blur-md"
                  >
                    {isTr
                      ? selectedShortcutObj.detailTr
                      : selectedShortcutObj.detailEn}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Alt konsol şeridi: tıklanabilir klavye kısayolları + önayarlar + MUI Slider */}
        <div className="border-t border-white/[0.08] bg-[#0d0d0c]">
          <div className="mx-auto flex max-w-[1280px] flex-col gap-4 px-4 py-4 sm:px-6 xl:flex-row xl:items-center xl:justify-between">
            <div
              role="group"
              aria-label={isTr ? 'Sesli kabuk kısayol önizlemeleri' : 'Voice shell shortcut previews'}
              className="flex flex-wrap items-center gap-1.5 font-mono text-[12px] font-medium"
            >
              {VOICE_SHORTCUTS.map((shortcut, idx) => {
                const isSelected = activeShortcut === shortcut.id
                const label = t.voice.shortcuts[idx]
                return (
                  <button
                    key={shortcut.id}
                    type="button"
                    onClick={() => handleSelectShortcut(shortcut)}
                    aria-pressed={isSelected}
                    className={cn(
                      'relative inline-flex items-center gap-1.5 rounded-md px-2 py-1.5 whitespace-nowrap transition-colors',
                      isSelected
                        ? 'text-cream'
                        : 'text-cream/72 hover:bg-white/[0.05] hover:text-cream',
                    )}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="voice-shortcut-active"
                        className="absolute inset-0 rounded-md bg-white/[0.1] ring-1 ring-rust-bright/50"
                        transition={{
                          type: 'spring',
                          stiffness: 420,
                          damping: 34,
                        }}
                      />
                    )}
                    <kbd className="relative z-10 rounded border border-white/18 bg-white/[0.06] px-1.5 py-0.5 text-[11px] font-medium text-cream/95">
                      {shortcut.keyLabel}
                    </kbd>
                    <span className="relative z-10">{label}</span>
                  </button>
                )
              })}
            </div>

            {/* Donanım tipi hassas genlik fader'ı + önayarlar */}
            <div className="flex flex-wrap items-center gap-3.5 border-t border-white/[0.08] pt-3 xl:border-t-0 xl:pt-0">
              <div className="flex items-center gap-1 rounded-md border border-white/[0.1] bg-white/[0.03] p-0.5 font-mono text-[11px]">
                {AMP_PRESETS.map((preset) => {
                  const isMatch = Math.abs(amplitude - preset.value) <= 3
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => setAmplitude(preset.value)}
                      className={cn(
                        'rounded px-2 py-1 whitespace-nowrap transition-colors',
                        isMatch
                          ? 'bg-white/[0.14] text-cream'
                          : 'text-cream/62 hover:text-cream',
                      )}
                    >
                      {isTr ? preset.labelTr : preset.labelEn}
                    </button>
                  )
                })}
              </div>

              <label
                htmlFor="spiral-amplitude"
                className="font-mono text-[12px] font-medium whitespace-nowrap text-cream/82"
              >
                {t.voice.ampLabel}
              </label>

              <div className="relative flex min-w-[140px] flex-1 items-center sm:w-44 sm:flex-none">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 flex items-center justify-between"
                >
                  {Array.from({ length: 11 }).map((_, idx) => (
                    <span
                      key={idx}
                      className={cn(
                        'w-px bg-white/20',
                        idx % 5 === 0 ? 'h-2.5 bg-white/35' : 'h-1.5',
                      )}
                    />
                  ))}
                </div>

                <Slider
                  aria-label={t.voice.ampAria}
                  min={AMP_MIN}
                  max={AMP_MAX}
                  step={1}
                  value={amplitude}
                  valueLabelDisplay="auto"
                  valueLabelFormat={(v) => `${v}%`}
                  onChange={(_, v) =>
                    setAmplitude(clampAmplitude(typeof v === 'number' ? v : v[0]))
                  }
                  getAriaValueText={(v) => `%${v}`}
                  slotProps={{ input: { id: 'spiral-amplitude' } }}
                  sx={{
                    position: 'relative',
                    zIndex: 10,
                    color: '#f3f1ec',
                    height: 2,
                    padding: '13px 0',
                    '& .MuiSlider-rail': {
                      height: 2,
                      opacity: 1,
                      backgroundColor: 'rgba(255, 255, 255, 0.2)',
                      borderRadius: 1,
                    },
                    '& .MuiSlider-track': {
                      height: 2,
                      border: 'none',
                      backgroundColor: 'rgba(243, 241, 236, 0.88)',
                      borderRadius: 1,
                    },
                    '& .MuiSlider-valueLabel': {
                      bgcolor: '#181816',
                      color: '#f4f2ed',
                      border: '1px solid rgba(255,255,255,0.16)',
                      fontFamily: '"IBM Plex Mono", monospace',
                      fontSize: '11px',
                      borderRadius: '6px',
                      padding: '2px 6px',
                    },
                    '& .MuiSlider-thumb': {
                      width: 10,
                      height: 16,
                      borderRadius: '2px',
                      backgroundColor: '#f3f1ec',
                      border: '1px solid rgba(20, 20, 19, 0.7)',
                      boxShadow:
                        '0 0 0 1px rgba(226, 112, 63, 0.35), 0 2px 6px rgba(0, 0, 0, 0.5)',
                      transition:
                        'box-shadow 150ms ease, background-color 150ms ease, transform 150ms ease',
                      '&:hover, &.Mui-focusVisible': {
                        backgroundColor: '#ffffff',
                        boxShadow:
                          '0 0 0 4px rgba(226, 112, 63, 0.28), 0 0 12px rgba(226, 112, 63, 0.45)',
                      },
                      '&.Mui-active': {
                        backgroundColor: '#e2703f',
                        boxShadow: '0 0 0 5px rgba(226, 112, 63, 0.32)',
                      },
                    },
                  }}
                />
              </div>

              <span className="w-11 shrink-0 text-right font-mono text-[12.5px] font-medium tabular-nums text-cream/92">
                {amplitude}%
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
