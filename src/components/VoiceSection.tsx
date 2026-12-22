import { useEffect, useMemo, useRef, useState } from 'react'
import Tooltip from '@mui/material/Tooltip'
import { Mic, MicOff } from 'lucide-react'
import { CellStage, wakeCells } from '@/components/CellField'
import { voiceFigure } from '@/lib/cells'
import { useI18n } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import { closeMic, openMic, setVoicePhase, voiceLevel, type VoicePhase } from '@/lib/voice'

/**
 * Olnoz sesli modun iki gözlü yüzü: sol göz uzun, sağ göz kısa.
 * Dinlerken doğal göz kırpar; duraklatıldığında/beklemede sakinleşir.
 */
function OlnozEyes({ phase }: { phase: VoicePhase }) {
  const active = phase === 'listening'
  const rest = phase === 'paused' ? 'h-[8px] opacity-85' : 'h-[6px] opacity-55'

  return (
    <span aria-hidden="true" className="flex h-[18px] items-end justify-center gap-[4px]">
      <span
        className={cn(
          'w-[6px] rounded-full bg-white transition-all duration-200',
          active ? 'olnoz-eye h-[17px]' : rest,
        )}
      />
      <span
        className={cn(
          'w-[6px] rounded-full bg-white transition-all duration-200',
          active ? 'olnoz-eye h-[10px]' : rest,
        )}
      />
    </span>
  )
}

export function VoiceSection() {
  const { t } = useI18n()
  const sectionRef = useRef<HTMLElement>(null)
  const [phase, setPhase] = useState<VoicePhase>('listening')
  const [mic, setMic] = useState<'off' | 'opening' | 'on' | 'error'>('off')
  const figure = useMemo(() => voiceFigure(voiceLevel), [])

  const stopMic = () => {
    closeMic()
    setMic((prev) => (prev === 'on' ? 'off' : prev))
  }

  const changePhase = (next: VoicePhase) => {
    if (next !== 'listening') stopMic()
    setVoicePhase(next)
    setPhase(next)
    wakeCells()
  }

  const toggleMic = async () => {
    if (mic === 'on') {
      stopMic()
      wakeCells()
      return
    }
    setMic('opening')
    try {
      await openMic()
      setMic('on')
      changePhase('listening')
    } catch {
      setMic('error')
    }
  }

  // Bölüm ekrandan çıkınca mikrofon açık kalmaz
  useEffect(() => {
    const section = sectionRef.current
    if (!section || mic !== 'on') return
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) stopMic()
    })
    io.observe(section)
    return () => {
      io.disconnect()
      closeMic()
    }
  }, [mic])

  const toggleLabel = {
    listening: t.voice.togglePause,
    paused: t.voice.toggleResume,
    stopped: t.voice.toggleStart,
  }[phase]
  const stopLabel = phase === 'stopped' ? t.voice.startBtn : t.voice.stopBtn

  return (
    <section
      id="ses"
      ref={sectionRef}
      data-dark
      className="scroll-mt-16 overflow-x-clip bg-void py-20 text-paper sm:py-28"
    >
      <div className="relative z-[2] mx-auto max-w-[1280px] px-4 sm:px-6">
        <h2 className="title-section">{t.voice.headline}</h2>
      </div>

      <CellStage figure={figure} className="my-10 h-[160px] sm:my-14 sm:h-[clamp(200px,20vw,384px)]" />

      <div className="relative z-[2] mx-auto grid max-w-[1280px] grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12">
        {/* Gerçek Olnoz sesli kontrol çubuğu */}
        <div className="flex items-start gap-3 lg:col-span-6">
          <Tooltip title={toggleLabel}>
            <button
              type="button"
              onClick={() => changePhase(phase === 'listening' ? 'paused' : 'listening')}
              aria-label={toggleLabel}
              aria-pressed={phase === 'listening'}
              className="grid size-[58px] shrink-0 place-items-center rounded-full bg-[#1a1d1b] transition-colors hover:bg-[#2a2e2b]"
            >
              <OlnozEyes phase={phase} />
            </button>
          </Tooltip>

          <div className="flex h-[58px] min-w-0 flex-1 items-center justify-between gap-3 rounded-full bg-[#1a1d1b] pr-2 pl-6 sm:max-w-[400px]">
            <span role="status" className="truncate text-[16px] font-medium text-paper">
              {t.voice.prompts[phase]}
            </span>
            <Tooltip title={stopLabel}>
              <button
                type="button"
                onClick={() => changePhase(phase === 'stopped' ? 'listening' : 'stopped')}
                aria-label={stopLabel}
                className="grid size-11 shrink-0 place-items-center rounded-full bg-[#2f3431] transition-colors hover:bg-[#444a46]"
              >
                <span
                  aria-hidden="true"
                  className={cn('block size-[11px] bg-paper', phase === 'stopped' && 'rounded-full bg-signal-bright')}
                />
              </button>
            </Tooltip>
          </div>
        </div>

        <div className="lg:col-span-6">
          <p className="max-w-[52ch] text-[17px] leading-relaxed text-pretty text-paper/85">
            <code className="font-mono text-[15px] font-medium text-signal-bright font-stretch-[85%]">
              {t.voice.subPrefix}
            </code>{' '}
            {t.voice.subBody}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
            <button
              type="button"
              onClick={() => void toggleMic()}
              disabled={mic === 'opening'}
              aria-pressed={mic === 'on'}
              className={cn(
                'inline-flex h-11 items-center gap-2 rounded-lg px-5 text-[15px] font-semibold text-ink transition-colors disabled:opacity-60',
                mic === 'on' ? 'bg-paper hover:bg-white' : 'bg-signal-bright hover:bg-paper',
              )}
            >
              {mic === 'on' ? <MicOff className="size-4" /> : <Mic className="size-4" />}
              {mic === 'on' ? t.cells.micOff : t.cells.micOn}
            </button>
            <span role="status" className="max-w-[40ch] text-[14px] leading-snug text-paper/70">
              {mic === 'error' ? t.cells.micError : t.cells.micNote}
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
