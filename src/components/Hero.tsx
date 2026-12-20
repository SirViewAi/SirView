import { ArrowUpRight, Check, Copy } from 'lucide-react'
import { motion, useReducedMotion, type Variants } from 'motion/react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { CopySnackbar } from '@/components/CopySnackbar'
import { useCopy } from '@/lib/useCopy'
import { DotWave } from '@/components/DotWave'
import { OlnozMark } from '@/components/OlnozLogo'
import { ShowcaseWindow } from '@/components/ShowcaseWindow'
import { GITHUB_URL, INSTALL_COMMAND, OLNOZ_VERSION } from '@/lib/content'

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.075, delayChildren: 0.04 } },
}

const item: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.72, ease: [0.16, 1, 0.3, 1] },
  },
}

export function Hero() {
  const reduce = useReducedMotion()
  const { copied, copy, dismiss } = useCopy()

  return (
    <section
      id="top"
      className="relative isolate overflow-hidden bg-cream pt-28 pb-14 sm:pt-32 sm:pb-20 lg:pt-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[660px] bg-[radial-gradient(68%_56%_at_50%_0%,rgba(255,255,255,0.68),transparent_72%)]"
      />
      <DotWave
        variant="hero"
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full"
      />

      <div className="relative mx-auto max-w-[1280px] px-4 sm:px-6">
        <motion.div
          variants={container}
          initial={reduce ? false : 'hidden'}
          animate="show"
          className="mx-auto flex max-w-[880px] flex-col items-center text-center"
        >
          {/* Kutusuz, temiz tipografik üst bilgi */}
          <motion.div
            variants={item}
            className="inline-flex items-center gap-2.5 text-[13px] font-medium text-ink/80 [text-shadow:0_0_12px_#f4f2ed,0_0_5px_#f4f2ed]"
          >
            <OlnozMark mono className="h-3.5 w-auto shrink-0 text-rust" />
            <span className="font-semibold text-ink">Olnoz</span>
            <span aria-hidden="true" className="text-ink/35">
              /
            </span>
            <Badge
              variant="outline"
              className="h-auto rounded-full border-ink/15 bg-cream-soft/80 px-2 py-0.5 font-mono text-[11.5px] font-medium tabular-nums text-ink/80"
            >
              {OLNOZ_VERSION}
            </Badge>
            <span aria-hidden="true" className="hidden text-ink/35 sm:inline">
              ·
            </span>
            <span className="hidden sm:inline">SirView terminal kod ajanı</span>
          </motion.div>

          <motion.h1
            variants={item}
            className="mt-5 text-[clamp(2.2rem,6.4vw,4.85rem)] leading-[1.04] font-semibold tracking-[-0.035em] text-balance text-ink sm:mt-6"
          >
            Kodu terminalde, sessizce orkestre et.
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-4 max-w-[600px] text-[15.5px] leading-[1.62] font-medium text-pretty text-ink/82 [text-shadow:0_0_16px_#f4f2ed,0_0_8px_#f4f2ed] sm:mt-5 sm:text-[17.5px]"
          >
            Olnoz, SirView'ın terminal-native CLI kodlama ajanı. Görsel akış
            orkestratörü, yerel bellek ve sesli kontrol — tek bir kabukta,
            gürültüsüz.
          </motion.p>

          <motion.div
            variants={item}
            className="mt-7 flex w-full max-w-[420px] flex-col items-stretch justify-center gap-3 sm:mt-8 sm:w-auto sm:max-w-none sm:flex-row sm:flex-wrap sm:items-center"
          >
            <motion.button
              type="button"
              whileHover={reduce ? undefined : { y: -1 }}
              whileTap={reduce ? undefined : { scale: 0.985 }}
              onClick={() => void copy(INSTALL_COMMAND)}
              aria-label="Kurulum komutunu panoya kopyala"
              className="group inline-flex h-11 w-full items-center justify-between gap-2.5 rounded-lg border border-ink/[0.16] bg-cream-soft/95 pr-2.5 pl-4 font-mono text-[12px] font-medium text-ink shadow-xs transition-colors duration-150 hover:border-ink/30 hover:bg-white sm:w-auto sm:justify-start sm:text-[12.5px]"
            >
              <span className="flex min-w-0 items-center gap-2">
                <span className="select-none font-semibold text-rust">$</span>
                <span className="truncate whitespace-nowrap">
                  {INSTALL_COMMAND}
                </span>
              </span>
              <span className="ml-1 grid size-7 shrink-0 place-items-center rounded-md text-ink/70 transition-colors group-hover:bg-ink/[0.06] group-hover:text-ink">
                {copied ? (
                  <Check className="size-3.5 text-rust" />
                ) : (
                  <Copy className="size-3.5" />
                )}
              </span>
            </motion.button>

            <div className="grid grid-cols-2 gap-2.5 sm:flex sm:items-center sm:gap-3">
              <Button
                asChild
                className="h-11 rounded-lg bg-ink px-5 text-[14px] font-semibold text-cream hover:bg-ink/85"
              >
                <a href="#olnoz">Akışı incele</a>
              </Button>

              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-11 items-center justify-center gap-1.5 rounded-lg border border-ink/15 bg-cream-soft/90 px-4 text-[14px] font-semibold whitespace-nowrap shrink-0 text-ink transition-colors duration-150 hover:border-ink/30 hover:bg-white sm:border-transparent sm:bg-transparent sm:px-3 sm:text-ink/82 sm:hover:border-transparent sm:hover:bg-transparent sm:hover:text-ink"
              >
                GitHub
                <ArrowUpRight className="size-4 text-ink/65" />
              </a>
            </div>
          </motion.div>
        </motion.div>

        <div className="mt-10 sm:mt-14 lg:mt-16">
          <ShowcaseWindow />
        </div>
      </div>

      <CopySnackbar open={copied} onClose={dismiss} message="Kurulum komutu kopyalandı" />
    </section>
  )
}
