import { useState } from 'react'
import Slider from '@mui/material/Slider'
import { Pause, Play, Square, Volume2 } from 'lucide-react'
import { AsciiSpiral, type VoicePhase } from '@/components/AsciiSpiral'
import { cn } from '@/lib/utils'

const LABELS: Record<VoicePhase, string> = {
  listening: 'dinliyor',
  paused: 'duraklatıldı',
  stopped: 'bekliyor',
}

const STATE_LABEL: Record<VoicePhase, string> = {
  listening: 'dinliyor',
  paused: 'duraklatıldı',
  stopped: 'bekliyor',
}

export function VoiceSection() {
  const [phase, setPhase] = useState<VoicePhase>('listening')
  const [amplitude, setAmplitude] = useState(100)

  const toggleMain = () => {
    setPhase((prev) => (prev === 'listening' ? 'paused' : 'listening'))
  }

  const listening = phase === 'listening'

  return (
    <section
      id="ses"
      className="relative isolate scroll-mt-20 overflow-hidden bg-void text-cream"
    >
      {/* bölüm başlığı */}
      <div className="relative z-10 mx-auto max-w-[1280px] px-4 pt-24 text-center sm:px-6 sm:pt-32">
        <p className="font-mono text-[10.5px] font-medium tracking-[0.2em] text-rust-bright uppercase">
          004 — Sesli Kabuk
        </p>
        <h2 className="mx-auto mt-5 max-w-3xl text-[clamp(2.1rem,5vw,4.1rem)] leading-[1.02] font-medium tracking-[-0.045em] text-balance text-cream">
          Ekranı bırak, <span className="text-cream/35">sesle devam et.</span>
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-pretty text-cream/50 sm:text-[16px]">
          <span className="font-mono text-[13px] text-cream/70">olnoz talk</span>{' '}
          mikrofonu dinler, Whisper yerelde metne döker, yanıt sesli okunur.
          Sarmal, konuşma ritmiyle akar; alttaki cam kontroller gerçek sesli
          modun panelidir.
        </p>
      </div>

      {/* sarmal sahnesi */}
      <div className="relative mt-10 sm:mt-12">
        <div className="relative z-10 mx-auto flex max-w-[1280px] items-center justify-between gap-4 px-4 font-mono text-[10px] tracking-[0.16em] text-cream/45 uppercase sm:px-6">
          <span className="flex items-center gap-2">
            <span className="text-rust-bright">◇</span> olnoz ses{' '}
            <span className="text-rust-bright">[canlı]</span>
            <span className="hidden text-cream/25 sm:inline">· efor:auto</span>
          </span>
          <span className="flex items-center gap-2">
            <span
              className={cn(
                'size-1.5 rounded-full transition-colors',
                phase === 'listening'
                  ? 'bg-[#6fbf8f]'
                  : phase === 'paused'
                    ? 'bg-amber-400/80'
                    : 'bg-cream/30',
              )}
            />
            {STATE_LABEL[phase]}
          </span>
        </div>

        <div className="relative h-[430px] w-full sm:h-[500px] lg:h-[540px]">
          <AsciiSpiral
            phase={phase}
            amplitude={amplitude}
            className="absolute inset-0 h-full w-full"
          />

          {/* kenar sönümleri: sarmal karanlığa karışsın */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(72%_86%_at_50%_50%,transparent_36%,rgba(7,7,6,0.86)_100%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-void to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-void to-transparent"
          />

          {/* cam kontroller */}
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-5 px-4">
            <div className="flex items-center gap-3 sm:gap-4">
              <button
                type="button"
                onClick={toggleMain}
                aria-label={
                  phase === 'listening'
                    ? 'Sesi duraklat'
                    : phase === 'paused'
                      ? 'Sese devam et'
                      : 'Dinlemeyi başlat'
                }
                className="glass grid size-16 shrink-0 place-items-center rounded-full text-cream transition duration-200 hover:brightness-110 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rust-bright"
              >
                {phase === 'listening' ? (
                  <Pause className="size-6 fill-current" />
                ) : (
                  <Play className="size-6 translate-x-[1px] fill-current" />
                )}
              </button>

              <div className="glass flex h-16 items-center gap-3 rounded-full pr-2.5 pl-5 sm:gap-4 sm:pl-6 sm:pr-3">
                <span
                  aria-hidden="true"
                  className={cn(
                    'flex h-5 items-center gap-[3px]',
                    !listening && 'eq-idle',
                  )}
                >
                  {[10, 19, 14, 20, 9].map((bar, i) => (
                    <span
                      key={i}
                      className="eq-bar w-[2.5px] rounded-full bg-cream"
                      style={{ height: bar }}
                    />
                  ))}
                </span>
                <span className="min-w-[9.8rem] text-[15px] font-normal tracking-[-0.01em] whitespace-nowrap text-cream sm:min-w-[11.4rem] sm:text-[17px]">
                  olnoz ses · {LABELS[phase]}
                </span>
                <button
                  type="button"
                  onClick={() => setPhase('stopped')}
                  aria-label="Sesi durdur"
                  className="grid size-11 shrink-0 place-items-center rounded-full bg-black/30 text-cream ring-1 ring-white/10 transition duration-200 hover:bg-black/50 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rust-bright"
                >
                  <Square className="size-3.5 fill-current" />
                </button>
              </div>
            </div>

            {/* MUI Slider: sarmalın açılımı */}
            <div className="glass flex h-11 items-center gap-3 rounded-full pr-4 pl-4 text-cream/65">
              <Volume2 className="size-3.5 shrink-0" aria-hidden="true" />
              <Slider
                value={amplitude}
                onChange={(_, value) =>
                  setAmplitude(Array.isArray(value) ? value[0] : value)
                }
                min={30}
                max={140}
                step={1}
                getAriaLabel={() => 'Sarmal açılımı'}
                getAriaValueText={(value) => `%${value}`}
                sx={{
                  width: 132,
                  color: '#e2703f',
                  padding: '10px 0',
                  '& .MuiSlider-rail': {
                    opacity: 1,
                    backgroundColor: 'rgba(255,255,255,0.16)',
                  },
                  '& .MuiSlider-track': {
                    border: 0,
                    backgroundColor: '#e2703f',
                  },
                  '& .MuiSlider-thumb': {
                    width: 12,
                    height: 12,
                    backgroundColor: '#f4f1e9',
                    border: '2px solid #e2703f',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.55)',
                    '&:hover, &.Mui-focusVisible': {
                      boxShadow: '0 0 0 6px rgba(226,112,63,0.24)',
                    },
                  },
                }}
              />
              <span className="w-9 text-right font-mono text-[10px] tracking-[0.08em] text-cream/45 tabular-nums">
                {amplitude}%
              </span>
            </div>
          </div>
        </div>

        <div className="relative z-10 mx-auto flex max-w-[1280px] flex-col items-center gap-2 px-4 pb-24 text-center font-mono text-[10px] tracking-[0.16em] text-cream/30 uppercase sm:flex-row sm:justify-between sm:px-6 sm:pb-28 sm:text-left">
          <span>Tab orkestratör · Ctrl+E efor · / komutlar · F2 metrik · Esc sohbet</span>
          <span className="hidden sm:inline">vad · whisper.cpp → yerel TTS</span>
        </div>
      </div>
    </section>
  )
}
