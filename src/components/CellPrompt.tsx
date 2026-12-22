import { useRef, type FormEvent } from 'react'
import { useI18n } from '@/lib/i18n'

/** İstem satırındaki hazır komutlar: Olnoz'un gerçek slash komutları. */
export const PROMPT_COMMANDS = ['/orkestrator', '/talk', '/help'] as const

/**
 * Hero'nun canlı istemi. Yazılan metni üstteki hücreler çizer;
 * "/" ile başlayan girdi Enter'da komut olarak çalışır.
 */
export function CellPrompt({
  id,
  value,
  onChange,
  onCommand,
}: {
  id: string
  value: string
  onChange: (value: string) => void
  onCommand: (command: string) => void
}) {
  const { t } = useI18n()
  const inputRef = useRef<HTMLInputElement>(null)

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const command = value.trim().toLowerCase()
    if (!command.startsWith('/')) return
    inputRef.current?.blur()
    onCommand(command)
  }

  return (
    <form
      onSubmit={submit}
      className="flex flex-col border-y border-ink transition-colors focus-within:border-signal sm:flex-row sm:items-center sm:gap-6"
    >
      <label htmlFor={id} dir="ltr" className="flex h-14 flex-none cursor-text items-center gap-3 sm:h-16 sm:flex-1">
        <span aria-hidden="true" className="font-mono text-[20px] font-bold text-signal">
          &gt;
        </span>
        <span className="sr-only">{t.cells.promptLabel}</span>
        <span className="relative flex-1">
          <input
            ref={inputRef}
            id={id}
            type="text"
            name="prompt"
            value={value}
            maxLength={12}
            onChange={(e) => onChange(e.target.value)}
            autoComplete="off"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            enterKeyHint="go"
            className="peer w-full bg-transparent font-mono text-[17px] text-ink caret-signal outline-none font-stretch-[85%] sm:text-[19px]"
          />
          {value === '' && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 flex items-center gap-2 text-[17px] whitespace-nowrap text-ink/70 peer-focus:pl-2 sm:text-[18px]"
            >
              <span className="prompt-caret h-[1.15em] w-[0.55em] bg-[#ff5a14]" />
              {t.cells.placeholder}
            </span>
          )}
        </span>
      </label>

      <div dir="ltr" className="-mx-2 flex pb-2 sm:pb-0">
        {PROMPT_COMMANDS.map((command) => (
          <button
            key={command}
            type="button"
            onClick={() => onCommand(command)}
            className="h-11 rounded-lg px-2 font-mono text-[13px] font-medium text-ink/75 font-stretch-[85%] transition-colors hover:bg-ink hover:text-paper sm:px-3"
          >
            {command}
          </button>
        ))}
      </div>
    </form>
  )
}
