import { useEffect, useRef, useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { CopySnackbar } from '@/components/CopySnackbar'
import { OceanWave } from '@/components/OceanWave'
import { OlnozMark } from '@/components/OlnozLogo'
import { INSTALL_COMMAND, OLNOZ_VERSION } from '@/lib/content'
import { gsap } from '@/lib/gsap'
import { useI18n } from '@/lib/i18n'
import { useCopy } from '@/lib/useCopy'

const COMMAND_KEYS = [
  { key: 'setup', num: '01', command: INSTALL_COMMAND },
  { key: 'launch', num: '02', command: 'olnoz' },
  { key: 'talk', num: '03', command: 'olnoz talk --no-wake' },
] as const

export function CliSection() {
  const { t } = useI18n()
  const reduce = useReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)
  const [copiedKey, setCopiedKey] = useState<string | null>(null)
  const [copiedLabel, setCopiedLabel] = useState('')
  const { copied, copy, dismiss } = useCopy()

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      const card = section.querySelector('[data-install-card]')
      if (!card) return
      gsap.fromTo(
        card,
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: { trigger: card, start: 'top 86%', once: true },
        },
      )
    }, section)

    return () => ctx.revert()
  }, [])

  const handleCopy = (key: string, value: string, label: string) => {
    setCopiedKey(key)
    setCopiedLabel(label)
    void copy(value)
  }

  return (
    <section
      id="olnoz"
      ref={sectionRef}
      className="relative isolate scroll-mt-16 overflow-hidden border-t border-ink/[0.08] bg-cream py-24 sm:py-36"
    >
      <OceanWave className="pointer-events-none absolute inset-0 -z-10 h-full w-full" />

      <div className="mx-auto max-w-2xl px-4 text-center sm:px-6">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="inline-flex items-center justify-center gap-2 font-mono text-[12px] font-medium text-rust">
            <OlnozMark mono className="h-3.5 w-auto" />
            <span>{t.cli.eyebrow} · {OLNOZ_VERSION}</span>
          </p>

          <h2 className="mt-3 text-[clamp(2rem,4.6vw,3.4rem)] leading-[1.06] font-semibold tracking-[-0.032em] text-balance text-ink">
            {t.cli.headline}
          </h2>

          <p className="mx-auto mt-3.5 max-w-xl text-[15.5px] leading-relaxed text-ink/78">
            {t.cli.sub}
          </p>

          <Card
            id="kur"
            data-install-card
            className="mt-10 scroll-mt-24 gap-0 overflow-hidden rounded-2xl border border-ink/[0.12] bg-cream/88 py-0 text-left shadow-[0_28px_72px_-36px_rgba(20,20,19,0.22)] ring-0 backdrop-blur-md"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink/[0.09] px-5 py-3.5">
              <span className="text-[13.5px] font-semibold tracking-[-0.01em] text-ink">
                {t.cli.cardTitle}
              </span>
              <Badge
                variant="outline"
                className="h-auto rounded-full border-ink/15 bg-cream-soft/80 px-2.5 py-0.5 font-mono text-[11.5px] font-medium text-ink/75"
              >
                {t.cli.licenseBadge}
              </Badge>
            </div>

            <div className="divide-y divide-ink/[0.09]">
              {COMMAND_KEYS.map((row, idx) => {
                const isRowCopied = copied && copiedKey === row.key
                const meta = t.cli.rows[idx]
                return (
                  <div
                    key={row.key}
                    className="flex items-center gap-3 py-3 pr-2.5 pl-5"
                  >
                    <span className="font-mono text-[12px] font-semibold tabular-nums text-rust">
                      {row.num}
                    </span>
                    <code className="min-w-0 flex-1 truncate font-mono text-[13px] font-medium text-ink">
                      <span className="select-none text-ink/45">$ </span>
                      {row.command}
                    </code>
                    <span className="hidden font-mono text-[11.5px] font-medium text-ink/62 sm:inline">
                      {meta.label}
                    </span>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-sm"
                      onClick={() => handleCopy(row.key, row.command, meta.copyMsg)}
                      aria-label={meta.aria}
                      className="size-9 shrink-0 rounded-lg text-ink/68 hover:bg-ink/[0.06] hover:text-ink"
                    >
                      {isRowCopied ? (
                        <Check className="size-4 text-rust" />
                      ) : (
                        <Copy className="size-4" />
                      )}
                    </Button>
                  </div>
                )
              })}
            </div>
          </Card>

          <p className="mt-5 font-mono text-[12px] font-medium tracking-[-0.01em] text-ink/68">
            {t.cli.footnote}
          </p>
        </motion.div>
      </div>

      <CopySnackbar open={copied} onClose={dismiss} message={copiedLabel} />
    </section>
  )
}
