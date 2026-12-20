import { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { CopySnackbar } from '@/components/CopySnackbar'
import { useCopy } from '@/lib/useCopy'
import { OlnozMark } from '@/components/OlnozLogo'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import {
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
  const active = GALLERY.find((g) => g.id === tab) ?? GALLERY[0]
  const { copied, copy, dismiss } = useCopy()

  return (
    <section
      id="olnoz"
      className="relative scroll-mt-24 bg-cream py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <p className="flex items-center gap-2.5 font-mono text-[10.5px] font-medium tracking-[0.2em] text-rust uppercase">
              <OlnozMark mono className="h-3.5 w-auto" />
              Olnoz — CLI kod ajanı · {OLNOZ_VERSION}
            </p>
            <h2 className="mt-5 max-w-2xl text-[clamp(2.1rem,4.6vw,3.8rem)] leading-[1.02] font-medium tracking-[-0.045em] text-ink">
              Tek kabuk, <span className="text-ink/35">tam kontrol.</span>
            </h2>
          </div>
          <p className="max-w-sm text-[15px] leading-relaxed text-ink/60 md:pb-1.5">
            Olnoz terminali terk etmeden çalışır: düğüm grafiğini fareyle kur,
            komutları slash menüsünden seç, sesli moda tek komutla geç.
          </p>
        </motion.div>

        <div className="mt-12 grid items-stretch gap-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          {/* Sol sütun: kurulum + komutlar */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-5"
          >
            <Card
              id="kur"
              className="scroll-mt-28 gap-0 rounded-[24px] border-0 bg-white/75 px-6 py-6 ring-1 ring-ink/[0.07] shadow-[0_30px_70px_-52px_rgba(20,20,19,0.45)] backdrop-blur-sm sm:px-7"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-mono text-[10.5px] font-medium tracking-[0.18em] text-ink/45 uppercase">
                  Kurulum
                </h3>
                <Badge
                  variant="outline"
                  className="h-6 border-ink/10 bg-cream/70 px-2.5 font-mono text-[9.5px] tracking-[0.1em] text-ink/55 uppercase"
                >
                  Apache-2.0 · erken erişim
                </Badge>
              </div>
              <p className="mt-4 text-[14px] leading-relaxed text-ink/60">
                Kaynak şu an özel depoda. Çalışma kopyasında iki adım yeterli:
              </p>

              <div className="mt-5 space-y-2.5">
                <div className="flex items-center gap-3 rounded-2xl border border-ink/[0.07] bg-cream/70 py-1.5 pr-1.5 pl-3.5">
                  <span className="font-mono text-[11px] text-rust">01</span>
                  <code className="min-w-0 flex-1 truncate font-mono text-[11.5px] text-ink/80 sm:text-[12.5px]">
                    <span className="text-rust">&gt;</span> {INSTALL_COMMAND}
                  </code>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    onClick={() => void copy(INSTALL_COMMAND)}
                    aria-label="Kurulum komutunu kopyala"
                    className="rounded-full text-ink/50 hover:bg-ink/[0.06] hover:text-ink"
                  >
                    {copied ? (
                      <Check className="text-rust" />
                    ) : (
                      <Copy />
                    )}
                  </Button>
                </div>
                <div className="flex items-center gap-3 rounded-2xl border border-ink/[0.07] bg-cream/70 px-3.5 py-3">
                  <span className="font-mono text-[11px] text-rust">02</span>
                  <code className="min-w-0 flex-1 font-mono text-[11.5px] text-ink/80 sm:text-[12.5px]">
                    <span className="text-rust">&gt;</span> olnoz
                  </code>
                  <span className="hidden font-mono text-[10px] tracking-[0.1em] text-ink/35 uppercase sm:inline">
                    giriş ekranı
                  </span>
                </div>
              </div>

              <p className="mt-4 text-[12.5px] leading-relaxed text-ink/45">
                İlk komut bağımlılıkları indirir ve SHA-256 ile doğrular.{' '}
                <code className="font-mono text-[11.5px] text-ink/60">
                  olnoz talk --no-wake
                </code>{' '}
                doğrudan sesli modu açar.
              </p>
            </Card>

            <Card className="flex-1 gap-0 rounded-[24px] border-0 bg-white/45 px-6 py-6 ring-1 ring-ink/[0.07] sm:px-7">
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-mono text-[10.5px] font-medium tracking-[0.18em] text-ink/45 uppercase">
                  Slash komutlar
                </h3>
                <span className="font-mono text-[10px] text-ink/35">
                  28 /help
                </span>
              </div>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {SLASH_COMMANDS.map((cmd) => (
                  <span
                    key={cmd}
                    className="rounded-full border border-ink/[0.08] bg-cream/80 px-2.5 py-1 font-mono text-[11px] text-ink/65 transition-colors hover:border-rust/30 hover:text-ink"
                  >
                    {cmd}
                  </span>
                ))}
              </div>
              <div className="mt-5 grid gap-2.5 border-t border-ink/[0.07] pt-4 text-[13px] text-ink/55 sm:grid-cols-2">
                <p>
                  <span className="font-mono text-[11.5px] text-ink/80">/orkestrator</span>{' '}
                  — görsel akış tuvali
                </p>
                <p>
                  <span className="font-mono text-[11.5px] text-ink/80">/rewind</span>{' '}
                  — checkpoint'e atomik dönüş
                </p>
                <p>
                  <span className="font-mono text-[11.5px] text-ink/80">/mcp</span>{' '}
                  — MCP sunucularını aç/kapat
                </p>
                <p>
                  <span className="font-mono text-[11.5px] text-ink/80">/model</span>{' '}
                  — sağlayıcı ve model seçimi
                </p>
              </div>
            </Card>
          </motion.div>

          {/* Sağ sütun: gerçek ekran görüntüleri galerisi */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <Card className="flex h-full gap-0 rounded-[26px] border-0 bg-[#0d0d0c] py-0 text-cream ring-1 ring-white/[0.08] shadow-[0_44px_96px_-54px_rgba(20,18,15,0.8)]">
              <div className="flex flex-wrap items-center justify-between gap-3 px-4 pt-4 sm:px-5 sm:pt-5">
                <div
                  role="tablist"
                  aria-label="Olnoz ekranları"
                  className="inline-flex rounded-full bg-white/[0.06] p-1 ring-1 ring-white/10"
                >
                  {GALLERY.map((g) => (
                    <button
                      key={g.id}
                      type="button"
                      role="tab"
                      aria-selected={tab === g.id}
                      onClick={() => setTab(g.id)}
                      className={cn(
                        'rounded-full px-3 py-1.5 text-[12px] font-medium transition-colors sm:px-3.5',
                        tab === g.id
                          ? 'bg-cream text-ink shadow-sm'
                          : 'text-cream/55 hover:text-cream',
                      )}
                    >
                      {g.tab}
                    </button>
                  ))}
                </div>
                <span className="hidden items-center gap-2 font-mono text-[10px] tracking-[0.15em] text-cream/35 uppercase sm:flex">
                  <span className="size-1.5 rounded-full bg-rust-bright" />
                  gerçek PTY görüntüsü
                </span>
              </div>

              <div className="relative mt-4 aspect-video overflow-hidden border-y border-white/[0.06] bg-[#0a0a09]">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.img
                    key={active.id}
                    src={active.src}
                    alt={`${active.title} — Olnoz terminal ekran görüntüsü`}
                    initial={{ opacity: 0, scale: 1.015 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeOut' }}
                    className="absolute inset-0 h-full w-full object-cover"
                    loading="lazy"
                    draggable={false}
                  />
                </AnimatePresence>
              </div>

              <div className="flex flex-1 flex-col gap-2 px-5 py-5 sm:px-6 sm:py-6">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="text-[17px] font-medium tracking-[-0.02em] text-cream">
                    {active.title}
                  </h3>
                  <span className="font-mono text-[10px] tracking-[0.13em] text-rust-bright/90 uppercase">
                    {active.meta}
                  </span>
                </div>
                <p className="max-w-xl text-[13.5px] leading-relaxed text-cream/55">
                  {active.desc}
                </p>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>

      <CopySnackbar open={copied} onClose={dismiss} />
    </section>
  )
}
