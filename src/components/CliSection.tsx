import { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { CopySnackbar } from '@/components/CopySnackbar'
import { useCopy } from '@/lib/useCopy'
import { OlnozMark } from '@/components/OlnozLogo'
import {
  EXTRA_COMMANDS,
  GALLERY,
  INSTALL_COMMAND,
  OLNOZ_VERSION,
  SLASH_COMMANDS,
} from '@/lib/content'
import { cn } from '@/lib/utils'

type TabId = (typeof GALLERY)[number]['id']

export function CliSection() {
  const reduce = useReducedMotion()
  const [tab, setTab] = useState<TabId>('akis')
  const [copiedLabel, setCopiedLabel] = useState('Komut kopyalandı')
  const active = GALLERY.find((g) => g.id === tab) ?? GALLERY[0]
  const { copied, copy, dismiss } = useCopy()

  const handleCopy = (value: string, label: string) => {
    setCopiedLabel(label)
    void copy(value)
  }

  return (
    <section
      id="olnoz"
      className="relative scroll-mt-16 bg-cream py-16 sm:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <p className="flex items-center gap-2 font-mono text-[12px] font-medium text-rust">
              <OlnozMark mono className="h-3.5 w-auto" />
              <span>03 · Olnoz CLI · {OLNOZ_VERSION}</span>
            </p>
            <h2 className="mt-2.5 max-w-2xl text-[clamp(1.9rem,4.4vw,3.45rem)] leading-[1.06] font-semibold tracking-[-0.032em] text-balance text-ink sm:mt-3">
              Tek kabuk, tam kontrol.
            </h2>
          </div>
          <p className="max-w-sm text-[15px] leading-relaxed text-ink/80 md:pb-1">
            Olnoz terminali terk etmeden çalışır: düğüm grafiğini fareyle kur,
            komutları slash menüsünden seç, sesli moda tek komutla geç.
          </p>
        </motion.div>

        <div className="mt-9 grid items-stretch gap-7 sm:mt-12 lg:grid-cols-12 lg:gap-6">
          {/* Sol sütun: kutusuz mimari kurulum + yapısal slash komut dizini */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between gap-8 lg:col-span-5"
          >
            {/* Kurulum bloğu */}
            <div id="kur" className="scroll-mt-24">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="text-[16.5px] font-semibold tracking-[-0.015em] text-ink">
                  Kurulum
                </h3>
                <span className="font-mono text-[12px] font-medium text-ink/70">
                  Apache-2.0 · Erken erişim
                </span>
              </div>
              <p className="mt-2 text-[14.5px] leading-relaxed text-ink/80">
                Kaynak şu an özel depoda. Çalışma kopyasında iki adım yeterli:
              </p>

              {/* Tek birleşik terminal komut yüzeyi (iç içe kutu yok) */}
              <div className="mt-4 divide-y divide-ink/[0.11] overflow-hidden rounded-xl border border-ink/[0.15] bg-cream-soft">
                <div className="flex items-center gap-3 py-2.5 pr-2 pl-4">
                  <span className="font-mono text-[12px] font-semibold tabular-nums text-rust">
                    01
                  </span>
                  <code className="min-w-0 flex-1 truncate font-mono text-[12.5px] font-medium text-ink">
                    <span className="select-none text-ink/50">$ </span>
                    {INSTALL_COMMAND}
                  </code>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopy(INSTALL_COMMAND, 'Kurulum komutu kopyalandı')
                    }
                    aria-label="Kurulum komutunu kopyala"
                    className="grid size-9 shrink-0 place-items-center rounded-md text-ink/70 transition-colors duration-150 hover:bg-ink/[0.06] hover:text-ink"
                  >
                    {copied ? (
                      <Check className="size-4 text-rust" />
                    ) : (
                      <Copy className="size-4" />
                    )}
                  </button>
                </div>

                <div className="flex items-center gap-3 px-4 py-3">
                  <span className="font-mono text-[12px] font-semibold tabular-nums text-rust">
                    02
                  </span>
                  <code className="min-w-0 flex-1 font-mono text-[12.5px] font-medium text-ink">
                    <span className="select-none text-ink/50">$ </span>
                    olnoz
                  </code>
                  <span className="font-mono text-[11.5px] font-medium text-ink/68">
                    giriş ekranı
                  </span>
                </div>
              </div>

              <p className="mt-3 text-[13.5px] leading-relaxed text-ink/75">
                İlk komut bağımlılıkları indirir ve SHA-256 ile doğrular.{' '}
                <code className="font-mono text-[12.5px] font-medium text-ink">
                  olnoz talk --no-wake
                </code>{' '}
                doğrudan sesli modu açar.
              </p>
            </div>

            {/* Yapısal slash komut dizini (mobilde kırpılmadan alt alta, masaüstünde hizalı) */}
            <div className="flex flex-1 flex-col justify-between">
              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-[16.5px] font-semibold tracking-[-0.015em] text-ink">
                    Slash komutlar
                  </h3>
                  <span className="font-mono text-[12px] font-medium tabular-nums text-ink/70">
                    28 komut · /help
                  </span>
                </div>

                <div className="mt-3 divide-y divide-ink/[0.11] border-y border-ink/[0.11]">
                  {SLASH_COMMANDS.map((entry) => (
                    <button
                      key={entry.cmd}
                      type="button"
                      onClick={() =>
                        handleCopy(entry.cmd, `${entry.cmd} kopyalandı`)
                      }
                      className="group flex w-full flex-col gap-0.5 py-2.5 text-left transition-colors duration-150 hover:bg-ink/[0.03] sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                    >
                      <span className="font-mono text-[13px] font-semibold whitespace-nowrap text-ink transition-colors group-hover:text-rust">
                        {entry.cmd}
                      </span>
                      <span className="text-[13.5px] text-ink/78 sm:min-w-0 sm:truncate sm:text-right">
                        {entry.desc}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <p className="mt-3.5 font-mono text-[12px] leading-relaxed font-medium tracking-[-0.01em] text-ink/68">
                {EXTRA_COMMANDS.join(' · ')}
              </p>
            </div>
          </motion.div>

          {/* Sağ sütun: gerçek PTY terminal ekranları */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.72, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-ink/15 bg-panel text-cream">
              {/* Keskin mimari sekme başlığı */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.1] px-3.5 py-3 sm:px-5">
                <div
                  role="tablist"
                  aria-label="Olnoz ekranları"
                  className="grid w-full grid-cols-4 items-center gap-1 rounded-lg bg-white/[0.06] p-1 sm:inline-flex sm:w-auto"
                >
                  {GALLERY.map((g) => (
                    <button
                      key={g.id}
                      type="button"
                      role="tab"
                      aria-selected={tab === g.id}
                      onClick={() => setTab(g.id)}
                      className={cn(
                        'rounded-md px-2 py-1.5 text-center text-[12.5px] font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 sm:px-3',
                        tab === g.id
                          ? 'bg-cream text-ink'
                          : 'text-cream/78 hover:text-cream',
                      )}
                    >
                      {g.tab}
                    </button>
                  ))}
                </div>

                <span className="hidden font-mono text-[12px] font-medium tabular-nums text-cream/72 sm:inline">
                  150×42 PTY görüntüsü
                </span>
              </div>

              {/* Ekran görüntüsü çerçevesi */}
              <div className="relative aspect-video overflow-hidden bg-[#0a0a09]">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.img
                    key={active.id}
                    src={active.src}
                    alt={`${active.title} — Olnoz terminal ekran görüntüsü`}
                    referrerPolicy="no-referrer"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.22, ease: 'easeOut' }}
                    className="absolute inset-0 h-full w-full object-cover"
                    loading="lazy"
                    draggable={false}
                  />
                </AnimatePresence>
              </div>

              {/* Açıklama alt şeridi */}
              <div className="flex flex-1 flex-col justify-center gap-2 border-t border-white/[0.1] px-4 py-4 sm:px-6 sm:py-5">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="text-[17px] font-semibold tracking-[-0.015em] text-cream">
                    {active.title}
                  </h3>
                  <span className="font-mono text-[12px] font-medium tabular-nums text-rust-bright">
                    {active.meta}
                  </span>
                </div>
                <p className="max-w-xl text-[14.5px] leading-relaxed text-cream/82">
                  {active.desc}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <CopySnackbar open={copied} onClose={dismiss} message={copiedLabel} />
    </section>
  )
}
