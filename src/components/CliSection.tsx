import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import Tooltip from '@mui/material/Tooltip'
import { Check, Copy, Terminal } from 'lucide-react'
import { CopySnackbar } from '@/components/CopySnackbar'

const CommandPaletteDialog = lazy(() =>
  import('@/components/CommandPaletteDialog').then((m) => ({
    default: m.CommandPaletteDialog,
  })),
)
import { OceanWave } from '@/components/OceanWave'
import { OlnozMark } from '@/components/OlnozLogo'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { SLASH_COMMANDS } from '@/lib/catalog'
import { INSTALL_COMMAND, OLNOZ_VERSION } from '@/lib/content'
import { gsap, SplitText } from '@/lib/gsap'
import { useI18n } from '@/lib/i18n'
import { useCopy } from '@/lib/useCopy'
import { cn } from '@/lib/utils'

const COMMAND_KEYS = [
  { key: 'setup', num: '01', command: INSTALL_COMMAND },
  { key: 'launch', num: '02', command: 'olnoz' },
  { key: 'talk', num: '03', command: 'olnoz talk --no-wake' },
] as const

export function CliSection() {
  const { lang, t } = useI18n()
  const sectionRef = useRef<HTMLElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [copiedKey, setCopiedKey] = useState<string | null>(null)
  const [copiedLabel, setCopiedLabel] = useState('')
  const { copied, copy, dismiss } = useCopy()

  useEffect(() => {
    const section = sectionRef.current
    const heading = headingRef.current
    if (!section) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let split: SplitText | null = null
    const ctx = gsap.context(() => {
      if (heading) {
        split = SplitText.create(heading, { type: 'words', mask: 'words' })
        gsap.from(split.words, {
          yPercent: 100,
          opacity: 0,
          duration: 0.72,
          ease: 'power3.out',
          stagger: 0.04,
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: section, start: 'top 82%', once: true },
        })
      }

      const blocks = section.querySelectorAll('[data-cli-block]')
      gsap.fromTo(
        blocks,
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: 'power3.out',
          stagger: 0.08,
          scrollTrigger: { trigger: section, start: 'top 78%', once: true },
        },
      )
    }, section)

    return () => {
      ctx.revert()
      split?.revert()
    }
  }, [lang])

  const handleCopy = (key: string, value: string, label: string) => {
    setCopiedKey(key)
    setCopiedLabel(label)
    void copy(value)
  }

  return (
    <section
      id="olnoz"
      ref={sectionRef}
      className="relative isolate scroll-mt-16 overflow-hidden border-t border-ink/[0.08] bg-cream py-24 sm:py-32"
    >
      <OceanWave className="pointer-events-none absolute inset-0 -z-20 h-full w-full" />
      {/* Yalnızca başlık ve alt başlık arkasında sabit piksel tabanlı temiz okunabilirlik halosu */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_360px_230px_at_50%_24%,rgba(244,242,237,0.97)_0%,rgba(244,242,237,0.88)_55%,rgba(244,242,237,0)_100%)] sm:bg-[radial-gradient(ellipse_460px_220px_at_50%_25%,rgba(244,242,237,0.96)_0%,rgba(244,242,237,0.78)_54%,rgba(244,242,237,0)_100%)]"
      />

      <div className="mx-auto max-w-[680px] px-4 text-center sm:px-6">
        <p className="inline-flex items-center gap-2 font-mono text-[12px] font-medium text-rust">
          <OlnozMark mono className="h-3.5 w-auto" />
          <span>
            {t.cli.eyebrow} · {OLNOZ_VERSION}
          </span>
        </p>

        <h2
          key={lang}
          ref={headingRef}
          className="mt-3 text-[clamp(2rem,4.5vw,3.4rem)] leading-[1.05] font-semibold tracking-[-0.032em] text-balance text-ink"
        >
          {t.cli.headline}
        </h2>

        <p
          data-cli-block
          className="mx-auto mt-3.5 max-w-md text-[15px] leading-relaxed text-ink/76"
        >
          {t.cli.sub}
        </p>

        <div
          id="kur"
          data-cli-block
          className="mx-auto mt-9 max-w-[560px] scroll-mt-24 sm:mt-10"
        >
          <Card className="gap-0 overflow-hidden rounded-2xl border border-ink/[0.13] bg-cream-soft/95 py-0 text-left shadow-[0_24px_60px_-34px_rgba(20,20,19,0.2)] ring-0 backdrop-blur-md">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink/[0.09] px-5 py-3.5">
              <span className="text-[14px] font-semibold tracking-[-0.01em] text-ink">
                {t.cli.cardTitle}
              </span>
              <span className="font-mono text-[11.5px] font-medium text-ink/60">
                {t.cli.licenseBadge}
              </span>
            </div>

            <div className="divide-y divide-ink/[0.09]">
              {COMMAND_KEYS.map((row, idx) => {
                const isRowCopied = copied && copiedKey === row.key
                const meta = t.cli.rows[idx]
                const isOptional = idx === 2
                return (
                  <div
                    key={row.key}
                    className="flex items-center gap-3 py-3.5 pr-2.5 pl-5"
                  >
                    <span
                      className={cn(
                        'w-5 shrink-0 font-mono text-[12px] font-semibold tabular-nums',
                        isOptional ? 'text-ink/45' : 'text-rust',
                      )}
                    >
                      {isOptional ? '+' : row.num}
                    </span>
                    <div className="min-w-0 flex-1">
                      <code
                        dir="ltr"
                        className="block truncate text-left font-mono text-[13px] font-medium text-ink"
                      >
                        <span className="select-none text-ink/45">$ </span>
                        {row.command}
                      </code>
                      <span className="mt-0.5 block font-mono text-[11px] text-ink/58">
                        {meta.label}
                      </span>
                    </div>
                    <Tooltip title={meta.aria}>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-sm"
                        onClick={() =>
                          handleCopy(row.key, row.command, meta.copyMsg)
                        }
                        aria-label={meta.aria}
                        className="size-9 shrink-0 rounded-lg text-ink/68 hover:bg-ink/[0.06] hover:text-ink"
                      >
                        {isRowCopied ? (
                          <Check className="size-4 text-rust" />
                        ) : (
                          <Copy className="size-4" />
                        )}
                      </Button>
                    </Tooltip>
                  </div>
                )
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-ink/[0.09] bg-cream/65 px-5 py-3.5">
              <span className="font-mono text-[11.5px] font-medium text-ink/65">
                SHA-256 · SQLite · {SLASH_COMMANDS.length}{' '}
                {t.cli.commandsWord}
              </span>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setPaletteOpen(true)}
                className="h-8 gap-1.5 rounded-lg border-ink/18 bg-white/90 px-3 font-mono text-[12px] font-medium whitespace-nowrap text-ink hover:border-ink/35 hover:bg-white"
              >
                <Terminal className="size-3.5 text-rust" />
                <span>
                  {t.cli.browseCommands}
                </span>
              </Button>
            </div>
          </Card>
        </div>
      </div>

      <CopySnackbar open={copied} onClose={dismiss} message={copiedLabel} />
      {paletteOpen && (
        <Suspense fallback={null}>
          <CommandPaletteDialog
            open={paletteOpen}
            onClose={() => setPaletteOpen(false)}
          />
        </Suspense>
      )}
    </section>
  )
}
