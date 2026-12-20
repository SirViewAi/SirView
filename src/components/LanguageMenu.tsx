import { useEffect, useRef, useState } from 'react'
import { Check, Globe } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { LANGUAGES, useI18n } from '@/lib/i18n'
import { cn } from '@/lib/utils'

export function LanguageMenu() {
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
        aria-label={t.nav.langAria}
        className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-ink/14 bg-cream-soft/90 px-2.5 font-mono text-[12px] font-medium text-ink/85 transition-colors hover:border-ink/28 hover:bg-white hover:text-ink"
      >
        <Globe className="size-3.5 text-ink/65" />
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
            className="absolute end-0 z-50 mt-2 w-40 overflow-hidden rounded-xl border border-ink/12 bg-cream/98 p-1 shadow-[0_20px_48px_-16px_rgba(20,20,19,0.28)] backdrop-blur-lg"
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
                      active
                        ? 'bg-ink/[0.07] font-semibold text-ink'
                        : 'text-ink/78 hover:bg-ink/[0.04] hover:text-ink',
                    )}
                  >
                    <span className="flex items-center gap-2">
                      <span className="w-5 font-mono text-[11px] font-medium text-ink/55">
                        {item.label}
                      </span>
                      <span>{item.native}</span>
                    </span>
                    {active && <Check className="size-3.5 text-rust" />}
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
