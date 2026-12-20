import { useState } from 'react'
import Slider from '@mui/material/Slider'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { AsciiSpiral, type VoicePhase } from '@/components/AsciiSpiral'
import { cn } from '@/lib/utils'

const PROMPT_TEXT: Record<VoicePhase, string> = {
  listening: 'Dinliyorum...',
  paused: 'Duraklatıldı...',
  stopped: 'Beklemede...',
}

const STATE_LABEL: Record<VoicePhase, string> = {
  listening: 'Dinliyor',
  paused: 'Duraklatıldı',
  stopped: 'Bekliyor',
}

const SHORTCUTS = [
  { key: 'Tab', label: 'orkestratör' },
  { key: 'Ctrl+E', label: 'efor' },
  { key: '/', label: 'komutlar' },
  { key: 'F2', label: 'metrik' },
  { key: 'Esc', label: 'sohbet' },
] as const

const AMP_MIN = 30
const AMP_MAX = 140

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
  const reduce = useReducedMotion()
  const [phase, setPhase] = useState<VoicePhase>('listening')
  const [amplitude, setAmplitude] = useState(100)

  const toggleMain = () => {
    setPhase((prev) => (prev === 'listening' ? 'paused' : 'listening'))
  }

  const handleStopOrStart = () => {
    setPhase((prev) => (prev === 'stopped' ? 'listening' : 'stopped'))
  }

  const listening = phase === 'listening'

  return (
    <section
      id="ses"
      className="relative isolate scroll-mt-16 overflow-hidden bg-void text-cream"
    >
      {/* Sol hizalı, mimari oranlı bölüm başlığı */}
      <div className="relative z-10 mx-auto max-w-[1280px] px-4 pt-14 pb-9 sm:px-6 sm:pt-20 sm:pb-12">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-[12px] font-medium text-rust-bright">
              02 · Sesli kabuk
            </p>
            <h2 className="mt-2.5 text-[clamp(1.9rem,4.4vw,3.45rem)] leading-[1.06] font-semibold tracking-[-0.032em] text-balance text-cream sm:mt-3">
              Ekranı bırak, sesle devam et.
            </h2>
          </div>
          <p className="max-w-md text-[15px] leading-relaxed text-cream/82 md:pb-1">
            <code className="font-mono text-[13.5px] font-medium text-cream">
              olnoz talk
            </code>{' '}
            mikrofonu dinler, Whisper yerelde metne döker, yanıt sesli okunur.
            Sarmal konuşma ritmiyle akar; ortadaki kontrol çubuğu gerçek sesli
            modun arayüzüdür.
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
                whisper.cpp → yerel TTS
              </span>
            </span>
            <span className="tabular-nums text-cream/90">
              Durum: {STATE_LABEL[phase]}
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
          <div className="absolute inset-0 z-10 flex items-center justify-center px-4">
            <div className="flex w-full max-w-[356px] items-center justify-center gap-2.5 sm:w-auto sm:max-w-none sm:gap-3">
              <button
                type="button"
                onClick={toggleMain}
                aria-label={
                  phase === 'listening'
                    ? 'Dinlemeyi duraklat'
                    : phase === 'paused'
                      ? 'Dinlemeye devam et'
                      : 'Dinlemeyi başlat'
                }
                aria-pressed={listening}
                className="voice-surface grid size-[52px] shrink-0 place-items-center rounded-full text-white transition duration-150 hover:bg-[#1a1c20]/95 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rust-bright sm:size-[58px]"
              >
                <OlnozEyes phase={phase} />
              </button>

              <div className="voice-surface flex h-[52px] min-w-0 flex-1 items-center justify-between gap-3 rounded-full pr-2 pl-4 sm:h-[58px] sm:flex-none sm:min-w-[380px] sm:pr-2.5 sm:pl-6">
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

                  <span className="flex truncate items-center text-[15px] font-medium tracking-[-0.01em] whitespace-nowrap text-[#d0d3da] sm:text-[15.5px]">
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
                      >
                        {PROMPT_TEXT[phase]}
                      </motion.span>
                    </AnimatePresence>
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleStopOrStart}
                  aria-label={
                    phase === 'stopped' ? 'Dinlemeyi başlat' : 'Sesi durdur'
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
              </div>
            </div>
          </div>
        </div>

        {/* Alt konsol şeridi: klavye kısayolları + donanım hassasiyetinde genlik fader'ı */}
        <div className="border-t border-white/[0.08] bg-[#0d0d0c]">
          <div className="mx-auto flex max-w-[1280px] flex-col gap-3.5 px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[12px] font-medium text-cream/75 sm:gap-x-5">
              {SHORTCUTS.map((s) => (
                <span key={s.key} className="inline-flex items-center gap-1.5">
                  <kbd className="rounded border border-white/18 bg-white/[0.06] px-1.5 py-0.5 text-[11px] font-medium text-cream/95">
                    {s.key}
                  </kbd>
                  <span>{s.label}</span>
                </span>
              ))}
            </div>

            {/* Donanım tipi hassas genlik fader'ı */}
            <div className="flex items-center gap-3.5 border-t border-white/[0.08] pt-3 lg:border-t-0 lg:pt-0">
              <label
                htmlFor="spiral-amplitude"
                className="font-mono text-[12px] font-medium whitespace-nowrap text-cream/82"
              >
                Sarmal genliği
              </label>

              <div className="relative flex min-w-0 flex-1 items-center sm:w-48 sm:flex-none">
                {/* Hassas cetvel çizgileri */}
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
                  aria-label="Sarmal açılımı"
                  min={AMP_MIN}
                  max={AMP_MAX}
                  step={1}
                  value={amplitude}
                  onChange={(_, v) => setAmplitude(typeof v === 'number' ? v : v[0])}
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
                    '& .MuiSlider-thumb': {
                      width: 10,
                      height: 16,
                      borderRadius: '2px',
                      backgroundColor: '#f3f1ec',
                      border: '1px solid rgba(20, 20, 19, 0.7)',
                      boxShadow: '0 0 0 1px rgba(226, 112, 63, 0.35), 0 2px 6px rgba(0, 0, 0, 0.5)',
                      transition: 'box-shadow 150ms ease, background-color 150ms ease, transform 150ms ease',
                      '&:hover, &.Mui-focusVisible': {
                        backgroundColor: '#ffffff',
                        boxShadow: '0 0 0 4px rgba(226, 112, 63, 0.28), 0 0 12px rgba(226, 112, 63, 0.45)',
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
