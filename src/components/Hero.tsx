import { ArrowUpRight, Check, Copy } from 'lucide-react'
import { motion, useReducedMotion, type Variants } from 'motion/react'
import { CopySnackbar } from '@/components/CopySnackbar'
import { useCopy } from '@/lib/useCopy'
import { DotWave } from '@/components/DotWave'
import { OlnozMark } from '@/components/OlnozLogo'
import { ShowcaseWindow } from '@/components/ShowcaseWindow'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { GITHUB_URL, INSTALL_COMMAND, OLNOZ_VERSION } from '@/lib/content'

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.085, delayChildren: 0.06 } },
}

const item: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
  },
}

export function Hero() {
  const reduce = useReducedMotion()
  const { copied, copy, dismiss } = useCopy()

  return (
    <section
      id="top"
      className="relative isolate overflow-hidden bg-cream pt-32 sm:pt-36 lg:pt-40"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[700px] bg-[radial-gradient(72%_62%_at_50%_0%,rgba(255,255,255,0.9),transparent_72%)]"
      />
      <DotWave className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[540px] w-full sm:h-[680px]" />

      <div className="relative mx-auto max-w-[1280px] px-4 sm:px-6">
        <motion.div
          variants={container}
          initial={reduce ? false : 'hidden'}
          animate="show"
          className="mx-auto flex max-w-[920px] flex-col items-center text-center"
        >
          <motion.div variants={item}>
            <Badge
              variant="outline"
              className="h-8 max-w-full gap-2 rounded-full border-ink/[0.09] bg-white/60 px-3 font-mono text-[10px] tracking-[0.13em] text-ink/55 uppercase shadow-[0_10px_30px_-22px_rgba(20,20,19,0.5)] backdrop-blur-md sm:gap-2.5 sm:px-3.5 sm:tracking-[0.15em]"
            >
              <OlnozMark mono className="h-3.5 w-auto shrink-0 text-rust" />
              <span className="font-sans text-[12px] font-semibold tracking-[-0.02em] whitespace-nowrap text-ink normal-case">
                olnoz{' '}
                <span className="font-mono text-[10px] font-normal tracking-normal text-ink/45">
                  {OLNOZ_VERSION}
                </span>
              </span>
              <span className="h-3 w-px shrink-0 bg-ink/15" />
              <span className="whitespace-nowrap">
                <span className="sm:hidden">CLI kod ajanı</span>
                <span className="hidden sm:inline">SirView CLI kod ajanı</span>
              </span>
            </Badge>
          </motion.div>

          <motion.h1
            variants={item}
            className="mt-6 text-[clamp(2.35rem,7.4vw,5.35rem)] leading-[0.96] font-medium tracking-[-0.05em] text-balance text-ink"
          >
            <span className="block">Kodu terminalde,</span>
            <span className="block">sessizce orkestre et.</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 max-w-[640px] text-[16px] leading-relaxed text-pretty text-ink/60 sm:text-[18px]"
          >
            Olnoz, SirView'ın terminal-native CLI kodlama ajanı. Görsel akış
            orkestratörü, yerel bellek ve sesli kontrol — tek bir kabukta,
            gürültüsüz.
          </motion.p>

          <motion.div
            variants={item}
            className="mt-8 flex flex-wrap items-center justify-center gap-2.5"
          >
            <button
              type="button"
              onClick={() => void copy(INSTALL_COMMAND)}
              aria-label="Kurulum komutunu panoya kopyala"
              className="group inline-flex h-12 max-w-full items-center gap-2 rounded-full border border-ink/[0.08] bg-white/85 pr-2.5 pl-4 font-mono text-[11.5px] text-ink/75 shadow-[0_1px_2px_rgba(20,20,19,0.04),0_16px_32px_-24px_rgba(20,20,19,0.45)] backdrop-blur-md transition hover:bg-white sm:gap-2.5 sm:pl-5 sm:text-[13px]"
            >
              <span className="text-rust">&gt;</span>
              <span className="truncate whitespace-nowrap">{INSTALL_COMMAND}</span>
              <span className="ml-0.5 grid size-8 shrink-0 place-items-center rounded-full bg-ink/[0.055] text-ink/55 transition group-hover:bg-ink/10 group-hover:text-ink">
                {copied ? (
                  <Check className="size-3.5 text-rust" />
                ) : (
                  <Copy className="size-3.5" />
                )}
              </span>
            </button>

            <Button
              asChild
              size="lg"
              className="h-12 rounded-full bg-ink px-6 text-[14px] font-medium text-cream hover:bg-ink/85"
            >
              <a href="#olnoz">Akışı gör</a>
            </Button>

            <Button
              asChild
              variant="outline"
              size="lg"
              className="h-12 rounded-full border-ink/10 bg-white/55 px-5 text-[14px] text-ink backdrop-blur-md hover:bg-white"
            >
              <a href={GITHUB_URL} target="_blank" rel="noreferrer">
                GitHub <ArrowUpRight />
              </a>
            </Button>
          </motion.div>
        </motion.div>

        <div className="mt-14 sm:mt-16 lg:mt-20">
          <ShowcaseWindow />
        </div>
      </div>

      <CopySnackbar open={copied} onClose={dismiss} message="Kurulum komutu kopyalandı" />
    </section>
  )
}
