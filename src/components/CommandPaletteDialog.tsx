import { useMemo, useState } from 'react'
import Dialog from '@mui/material/Dialog'
import IconButton from '@mui/material/IconButton'
import Tooltip from '@mui/material/Tooltip'
import { Check, Copy, Search, Terminal, X } from 'lucide-react'
import { motion } from 'motion/react'
import { CopySnackbar } from '@/components/CopySnackbar'
import {
  SLASH_COMMANDS,
  filterSlashCommands,
  type SlashCommand,
} from '@/lib/catalog'
import { useI18n } from '@/lib/i18n'
import { useCopy } from '@/lib/useCopy'
import { cn } from '@/lib/utils'

const CATEGORY_IDS: readonly (SlashCommand['category'] | 'all')[] = [
  'all',
  'model',
  'session',
  'voice',
  'workflow',
  'system',
]

export function CommandPaletteDialog({
  open,
  onClose,
}: {
  open: boolean
  onClose: () => void
}) {
  const { lang, t } = useI18n()
  const isTr = lang === 'tr'
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<SlashCommand['category'] | 'all'>('all')
  const [copiedCmd, setCopiedCmd] = useState<string | null>(null)
  const { copied, copy, dismiss } = useCopy()

  const results = useMemo(
    () => filterSlashCommands(query, category),
    [query, category],
  )

  const handleCopyCommand = (cmd: string) => {
    setCopiedCmd(cmd)
    void copy(cmd)
  }

  return (
    <>
      <Dialog
        open={open}
        onClose={onClose}
        maxWidth="md"
        fullWidth
        aria-labelledby="slash-palette-title"
        slotProps={{
          backdrop: {
            sx: {
              backgroundColor: 'rgba(10, 10, 9, 0.78)',
              backdropFilter: 'blur(10px)',
            },
          },
          paper: {
            sx: {
              bgcolor: '#111110',
              color: '#f4f2ed',
              borderRadius: '16px',
              border: '1px solid rgba(255, 255, 255, 0.14)',
              boxShadow: '0 36px 90px -24px rgba(0, 0, 0, 0.85)',
              backgroundImage: 'none',
              overflow: 'hidden',
            },
          },
        }}
      >
        <div className="flex items-center justify-between gap-3 border-b border-white/[0.1] px-5 py-4">
          <div className="flex items-center gap-2.5">
            <Terminal className="size-4 text-rust-bright" />
            <h3
              id="slash-palette-title"
              className="text-[15.5px] font-semibold tracking-[-0.015em] text-cream"
            >
              {t.palette.title}
            </h3>
            <span className="font-mono text-[12px] tabular-nums text-cream/55">
              · {results.length}/{SLASH_COMMANDS.length}
            </span>
          </div>
          <Tooltip title={t.palette.close}>
            <IconButton
              onClick={onClose}
              aria-label={t.palette.closeAria}
              size="small"
              sx={{
                color: 'rgba(244, 242, 237, 0.75)',
                border: '1px solid rgba(255, 255, 255, 0.12)',
                borderRadius: '8px',
                '&:hover': {
                  bgcolor: 'rgba(255, 255, 255, 0.08)',
                  color: '#f4f2ed',
                },
              }}
            >
              <X className="size-4" />
            </IconButton>
          </Tooltip>
        </div>

        <div className="space-y-3 border-b border-white/[0.08] bg-[#0d0d0c] px-5 py-3.5">
          <div className="relative flex items-center">
            <Search className="pointer-events-none absolute start-3 size-4 text-cream/45" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.palette.searchPlaceholder}
              aria-label={t.palette.searchAria}
              className="h-10 w-full rounded-lg border border-white/[0.12] bg-white/[0.04] ps-9 pe-3 font-mono text-[13px] text-cream placeholder:text-cream/40 focus:border-rust-bright focus:outline-none"
            />
          </div>

          <div
            role="tablist"
            aria-label={t.palette.categoriesAria}
            className="flex flex-wrap items-center gap-1"
          >
            {CATEGORY_IDS.map((catId) => {
              const active = category === catId
              return (
                <button
                  key={catId}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(catId)}
                  className={cn(
                    'relative rounded-md px-2.5 py-1 text-[12px] font-medium whitespace-nowrap transition-colors',
                    active ? 'text-cream' : 'text-cream/60 hover:text-cream',
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="cmd-cat-pill"
                      className="absolute inset-0 -z-0 rounded-md bg-white/[0.12]"
                      transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                    />
                  )}
                  <span className="relative z-10">
                    {t.palette.categories[catId]}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        <div className="max-h-[52vh] divide-y divide-white/[0.07] overflow-y-auto px-2 py-1">
          {results.length === 0 ? (
            <div className="px-4 py-10 text-center font-mono text-[13px] text-cream/55">
              {t.palette.emptyPrefix}
              {query}
              {t.palette.emptySuffix}
            </div>
          ) : (
            results.map((item) => {
              const isCopied = copied && copiedCmd === item.command
              return (
                <div
                  key={item.command}
                  className="flex items-center justify-between gap-4 rounded-lg px-3 py-2.5 transition-colors hover:bg-white/[0.04]"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline gap-2">
                      <code
                        dir="ltr"
                        className="font-mono text-[13px] font-semibold text-rust-bright"
                      >
                        {item.command}
                      </code>
                      {item.aliases.length > 0 && (
                        <span
                          dir="ltr"
                          className="font-mono text-[11.5px] text-cream/45"
                        >
                          {item.aliases.join(' · ')}
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 text-[13px] text-cream/80">
                      {isTr ? item.descTr : item.descEn}
                    </p>
                  </div>

                  <Tooltip title={t.palette.copyTooltip}>
                    <button
                      type="button"
                      onClick={() => handleCopyCommand(item.command)}
                      aria-label={`${item.command} ${t.palette.copyAriaSuffix}`}
                      className="grid size-8 shrink-0 place-items-center rounded-md border border-white/[0.1] text-cream/70 transition-colors hover:border-white/25 hover:bg-white/[0.06] hover:text-cream"
                    >
                      {isCopied ? (
                        <Check className="size-3.5 text-rust-bright" />
                      ) : (
                        <Copy className="size-3.5" />
                      )}
                    </button>
                  </Tooltip>
                </div>
              )
            })
          )}
        </div>
      </Dialog>

      <CopySnackbar
        open={copied}
        onClose={dismiss}
        message={
          copiedCmd
            ? `${copiedCmd} ${t.palette.copiedSuffix}`
            : undefined
        }
      />
    </>
  )
}
