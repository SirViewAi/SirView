import { lazy, Suspense, useState } from 'react'
import Tooltip from '@mui/material/Tooltip'
import { Check, Copy } from 'lucide-react'
import { CellStage } from '@/components/CellField'
import { CopySnackbar } from '@/components/CopySnackbar'
import { Button } from '@/components/ui/button'
import { CHECK_FIGURE, PROMPT_FIGURE } from '@/lib/cells'
import { INSTALL_COMMAND, OLNOZ_VERSION } from '@/lib/content'
import { useI18n } from '@/lib/i18n'
import { useCopy } from '@/lib/useCopy'

const CommandPaletteDialog = lazy(() =>
  import('@/components/CommandPaletteDialog').then((m) => ({
    default: m.CommandPaletteDialog,
  })),
)

const COMMANDS = [INSTALL_COMMAND, 'olnoz', 'olnoz talk --no-wake'] as const

export function CliSection() {
  const { t } = useI18n()
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [copiedRow, setCopiedRow] = useState(0)
  const { copied, copy, dismiss } = useCopy()

  return (
    <section id="olnoz" className="scroll-mt-16 bg-paper py-20 text-ink sm:py-28">
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-x-16 gap-y-10 px-4 sm:px-6 lg:grid-cols-12">
        <div className="lg:col-span-5">
          {/* İstem; bir komut kopyalanınca aynı hücreler onay işaretine döner */}
          <CellStage
            figure={copied ? CHECK_FIGURE : PROMPT_FIGURE}
            className="aspect-[17/11] w-[62%] max-w-[300px] lg:w-[78%] lg:max-w-[360px]"
          />
          <div className="relative z-[2]">
            <h2 className="title-section mt-8 lg:mt-12">{t.cli.headline}</h2>
            <p className="mt-5 max-w-[40ch] text-[17px] leading-relaxed text-pretty text-ink/82">
              {t.cli.sub}
            </p>
          </div>
        </div>

        <div
          id="kur"
          className="relative z-[2] flex scroll-mt-24 flex-col overflow-hidden rounded-lg bg-panel text-paper lg:col-span-7"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/15 px-5 py-3.5 text-[14px] sm:px-8">
            <span className="font-semibold">{t.cli.cardTitle}</span>
            <span className="text-paper/70">
              Olnoz {OLNOZ_VERSION}, {t.cli.licenseBadge.split(' · ')[0]}
            </span>
          </div>

          <ol className="flex flex-1 flex-col divide-y divide-white/12">
            {COMMANDS.map((command, idx) => {
              const meta = t.cli.rows[idx]
              return (
                <li
                  key={command}
                  className="flex flex-1 items-center gap-4 py-6 pr-3 pl-5 sm:gap-6 sm:py-8 sm:pr-6 sm:pl-8"
                >
                  <span className="w-4 shrink-0 font-mono text-[15px] font-bold text-signal-bright">
                    {idx === 2 ? '+' : idx + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <code
                      dir="ltr"
                      className="block text-start font-mono text-[15px] font-medium font-stretch-[80%] [overflow-wrap:anywhere] sm:text-[21px]"
                    >
                      {command}
                    </code>
                    <span className="mt-1.5 block text-[15px] text-paper/70">{meta.label}</span>
                  </div>
                  <Tooltip title={meta.aria}>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-sm"
                      onClick={() => {
                        setCopiedRow(idx)
                        void copy(command)
                      }}
                      aria-label={meta.aria}
                      className="size-11 shrink-0 rounded-lg text-paper/75 hover:bg-white/10 hover:text-paper"
                    >
                      {copied && copiedRow === idx ? (
                        <Check className="size-4 text-signal-bright" />
                      ) : (
                        <Copy className="size-4" />
                      )}
                    </Button>
                  </Tooltip>
                </li>
              )
            })}
          </ol>

          <button
            type="button"
            onClick={() => setPaletteOpen(true)}
            className="flex min-h-14 items-center justify-between gap-4 border-t border-white/15 bg-signal-bright px-5 text-start text-[15px] font-semibold text-ink transition-colors hover:bg-paper sm:px-8"
          >
            {t.cli.browseCommands}
            <span aria-hidden="true" className="font-mono text-[14px] font-stretch-[85%]">
              /help
            </span>
          </button>
        </div>
      </div>

      <CopySnackbar open={copied} onClose={dismiss} message={t.cli.rows[copiedRow].copyMsg} />
      {paletteOpen && (
        <Suspense fallback={null}>
          <CommandPaletteDialog open={paletteOpen} onClose={() => setPaletteOpen(false)} />
        </Suspense>
      )}
    </section>
  )
}
