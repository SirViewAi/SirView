import { lazy, Suspense, useId, useMemo, useState } from 'react'
import Tooltip from '@mui/material/Tooltip'
import { ArrowUpRight, Check, Copy } from 'lucide-react'
import { CellStage } from '@/components/CellField'
import { CellPrompt } from '@/components/CellPrompt'
import { CopySnackbar } from '@/components/CopySnackbar'
import { ShowcaseWindow } from '@/components/ShowcaseWindow'
import { Button } from '@/components/ui/button'
import { wordFigure } from '@/lib/cells'
import { GITHUB_URL, INSTALL_COMMAND } from '@/lib/content'
import { useI18n } from '@/lib/i18n'
import { useCopy } from '@/lib/useCopy'
import { useScrollTo } from '@/lib/useScrollTo'

const CommandPaletteDialog = lazy(() =>
  import('@/components/CommandPaletteDialog').then((m) => ({
    default: m.CommandPaletteDialog,
  })),
)

/** Sayfada karşılığı olan Olnoz komutları; diğerleri komut dizininde aranır. */
const DESTINATIONS: Record<string, string> = {
  '/orkestrator': '#akis',
  '/talk': '#ses',
  '/ses': '#ses',
}

export function Hero() {
  const { t, lang } = useI18n()
  const scrollTo = useScrollTo()
  const inputId = useId()
  const { copied, copy, dismiss } = useCopy()
  const [text, setText] = useState('')
  const [paletteQuery, setPaletteQuery] = useState<string | null>(null)

  const word = text.trim() || 'olnoz'
  const figure = useMemo(() => wordFigure(word, 'top', lang), [word, lang])

  const run = (command: string) => {
    if (command === '/clear' || command === '/yeni') {
      setText('')
      return
    }
    const target = DESTINATIONS[command]
    if (target) scrollTo(target)
    else setPaletteQuery(command === '/help' ? '' : command)
  }

  return (
    <section id="top" className="bg-paper pt-24 pb-20 sm:pt-28 sm:pb-28">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
        {/* Fare kısayolu; klavye ve dokunmatik kullanıcılar alttaki istemi kullanır */}
        <div
          className="cursor-text"
          onPointerUp={(e) => {
            if (e.pointerType === 'mouse') document.getElementById(inputId)?.focus()
          }}
        >
          <CellStage figure={figure} label={word} className="aspect-[45/11]" />
        </div>

        <div className="relative z-[2]">
          <div className="mt-8 sm:mt-10">
            <CellPrompt id={inputId} value={text} onChange={setText} onCommand={run} />
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:mt-12 lg:grid-cols-12 lg:gap-10">
            <h1 className="title-hero text-ink lg:col-span-7">{t.hero.headline}</h1>

            <div className="lg:col-span-5">
              <p className="max-w-[50ch] text-[17px] leading-relaxed text-pretty text-ink/82">
                {t.hero.sub}
              </p>

              <Tooltip title={t.hero.copyAria}>
                <button
                  type="button"
                  onClick={() => void copy(INSTALL_COMMAND)}
                  aria-label={`${t.hero.copyAria}: $ ${INSTALL_COMMAND}`}
                  className="group mt-6 flex h-12 w-full max-w-[440px] items-center justify-between gap-3 rounded-lg bg-ink pr-3 pl-4 font-mono text-[12.5px] text-paper transition-colors hover:bg-signal"
                >
                  <span dir="ltr" className="flex min-w-0 items-center gap-2 font-stretch-[85%]">
                    <span className="font-bold text-signal-bright select-none group-hover:text-paper">
                      $
                    </span>
                    <span className="truncate">{INSTALL_COMMAND}</span>
                  </span>
                  {copied ? (
                    <Check className="size-4 shrink-0" />
                  ) : (
                    <Copy className="size-4 shrink-0 opacity-70 group-hover:opacity-100" />
                  )}
                </button>
              </Tooltip>

              <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2">
                <Button
                  asChild
                  variant="outline"
                  className="h-11 rounded-lg border-ink/30 bg-transparent px-5 text-[15px] font-semibold text-ink hover:border-ink hover:bg-transparent hover:text-ink"
                >
                  <a
                    href="#akis"
                    onClick={(e) => {
                      e.preventDefault()
                      scrollTo('#akis')
                    }}
                  >
                    {t.hero.exploreCta}
                  </a>
                </Button>
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-11 items-center gap-1.5 text-[15px] font-semibold text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-signal"
                >
                  {t.hero.github}
                  <ArrowUpRight className="size-4" />
                </a>
              </div>
            </div>
          </div>

          <ShowcaseWindow className="mt-14 sm:mt-20" />
        </div>
      </div>

      <CopySnackbar open={copied} onClose={dismiss} message={t.hero.copiedMsg} />
      {paletteQuery !== null && (
        <Suspense fallback={null}>
          <CommandPaletteDialog
            open
            initialQuery={paletteQuery}
            onClose={() => setPaletteQuery(null)}
          />
        </Suspense>
      )}
    </section>
  )
}
