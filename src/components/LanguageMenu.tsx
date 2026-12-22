import { useEffect, useRef, useState } from 'react'
import { Check, Globe } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { LANGUAGES, useI18n } from '@/lib/i18n'
import { cn } from '@/lib/utils'

export function LanguageMenu({ dark = false }: { dark?: boolean }) {
  const { lang, setLang, t } = useI18n()
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('mousedown', onDown)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  const current = LANGUAGES.find((l) => l.code === lang) ?? LANGUAGES[0]

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${t.nav.langAria}: ${current.label}`}
        className={cn(
          'inline-flex h-10 items-center gap-1.5 rounded-lg border px-2.5 font-mono text-[12px] font-medium whitespace-nowrap transition-colors duration-200',
          dark
            ? 'border-white/[0.16] bg-white/[0.06] text-paper/90 hover:border-white/30 hover:bg-white/[0.11] hover:text-paper'
            : 'border-ink/14 bg-paper-soft/90 text-ink/85 hover:border-ink/28 hover:bg-white hover:text-ink',
        )}
      >
        <Globe
          className={cn(
            'size-3.5 transition-colors',
            dark ? 'text-paper/65' : 'text-ink/65',
          )}
        />
        <span>{current.label}</span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            aria-label={t.nav.langAria}
            initial={{ opacity: 0, y: 6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.97 }}
            transition={{ duration: 0.14, ease: 'easeOut' }}
            className={cn(
              'absolute end-0 z-50 mt-2 w-40 overflow-hidden rounded-lg border p-1',
              dark
                ? 'border-white/20 bg-[#101210]'
                : 'border-ink/30 bg-paper-soft',
            )}
          >
            {LANGUAGES.map((item) => {
              const active = item.code === lang
              return (
                <li key={item.code}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={active}
                    onClick={() => {
                      setLang(item.code)
                      setOpen(false)
                    }}
                    className={cn(
                      'flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-[13px] transition-colors',
                      dark
                        ? active
                          ? 'bg-white/[0.1] font-semibold text-paper'
                          : 'text-paper/78 hover:bg-white/[0.06] hover:text-paper'
                        : active
                          ? 'bg-ink/[0.07] font-semibold text-ink'
                          : 'text-ink/78 hover:bg-ink/[0.04] hover:text-ink',
                    )}
                  >
                    <span className="flex items-center gap-2">
                      <span
                        className={cn(
                          'w-5 font-mono text-[11px] font-medium',
                          dark ? 'text-paper/55' : 'text-ink/55',
                        )}
                      >
                        {item.label}
                      </span>
                      <span>{item.native}</span>
                    </span>
                    {active && (
                      <Check
                        className={cn(
                          'size-3.5',
                          dark ? 'text-signal-bright' : 'text-signal',
                        )}
                      />
                    )}
                  </button>
                </li>
              )
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  )
}
