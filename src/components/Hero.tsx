import { useEffect, useRef, type MouseEvent } from 'react'
import Tooltip from '@mui/material/Tooltip'
import { ArrowUpRight, Check, Copy } from 'lucide-react'
import { useLenis } from 'lenis/react'
import { motion, useReducedMotion, type Variants } from 'motion/react'
import { CopySnackbar } from '@/components/CopySnackbar'
import { DotWave } from '@/components/DotWave'
import { OlnozMark } from '@/components/OlnozLogo'
import { ShowcaseWindow } from '@/components/ShowcaseWindow'
import { Button } from '@/components/ui/button'
import { GITHUB_URL, INSTALL_COMMAND, OLNOZ_VERSION } from '@/lib/content'
import { gsap, SplitText } from '@/lib/gsap'
import { useI18n } from '@/lib/i18n'
import { useCopy } from '@/lib/useCopy'

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.065, delayChildren: 0.03 } },
}

const item: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] },
  },
}

export function Hero() {
  const { lang, t } = useI18n()
  const lenis = useLenis()
  const reduce = useReducedMotion()
  const { copied, copy, dismiss } = useCopy()
  const headlineRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    const el = headlineRef.current
    if (!el || reduce) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let split: SplitText | null = null
    const ctx = gsap.context(() => {
      split = SplitText.create(el, {
        type: 'words',
        mask: 'words',
      })
      gsap.from(split.words, {
        yPercent: 105,
        opacity: 0,
        duration: 0.72,
        ease: 'power3.out',
        stagger: 0.045,
        clearProps: 'transform,opacity',
      })
    }, el)

    return () => {
      ctx.revert()
      split?.revert()
    }
  }, [lang, reduce])

  const handleExploreClick = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    const target = document.getElementById('akis')
    if (!target) return
    if (lenis) {
      lenis.scrollTo(target, { offset: -64, duration: 1.05 })
    } else {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section
      id="top"
      className="relative isolate overflow-hidden bg-cream pt-24 pb-14 sm:pt-28 sm:pb-20 lg:pt-28"
    >
      <DotWave
        variant="hero"
        className="pointer-events-none absolute inset-0 -z-20 h-full w-full"
      />
      {/* Merkez okunabilirlik perdesi: metin bloğunu nokta dalgasından temiz biçimde ayırır */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[560px] bg-[radial-gradient(54%_64%_at_50%_38%,rgba(244,242,237,0.96)_0%,rgba(244,242,237,0.82)_55%,rgba(244,242,237,0)_100%)]"
      />

      <div className="relative mx-auto max-w-[1280px] px-4 sm:px-6">
        <motion.div
          variants={container}
          initial={reduce ? false : 'hidden'}
          animate="show"
          className="mx-auto flex max-w-[860px] flex-col items-center text-center"
        >
          {/* Çıplak, kapsülsüz mimari üst bilgi */}
          <motion.div
            variants={item}
            className="inline-flex flex-wrap items-center justify-center gap-2 text-[13px] font-medium text-ink/78"
          >
            <OlnozMark mono className="h-3.5 w-auto shrink-0 text-rust" />
            <span className="font-semibold text-ink">Olnoz</span>
            <span aria-hidden="true" className="text-ink/35">
              /
            </span>
            <span className="font-mono text-[12px] font-medium tabular-nums text-rust">
              {OLNOZ_VERSION}
            </span>
            <span aria-hidden="true" className="hidden text-ink/35 sm:inline">
              ·
            </span>
            <span className="hidden sm:inline">{t.hero.eyebrow}</span>
          </motion.div>

          <h1
            key={lang}
            ref={headlineRef}
            className="mt-4 text-[clamp(2.25rem,5.8vw,4.5rem)] leading-[1.04] font-semibold tracking-[-0.035em] text-balance text-ink sm:mt-5"
          >
            {t.hero.headline}
          </h1>

          <motion.p
            variants={item}
            className="mt-4 max-w-[600px] text-[15.5px] leading-[1.6] font-normal text-pretty text-ink/82 sm:text-[17px]"
          >
            {t.hero.sub}
          </motion.p>

          <motion.div
            variants={item}
            className="mt-6 flex w-full max-w-[420px] flex-col items-stretch justify-center gap-3 sm:mt-7 sm:w-auto sm:max-w-none sm:flex-row sm:flex-wrap sm:items-center"
          >
            <Tooltip title={t.hero.copyAria}>
              <motion.button
                type="button"
                whileHover={reduce ? undefined : { y: -1 }}
                whileTap={reduce ? undefined : { scale: 0.985 }}
                onClick={() => void copy(INSTALL_COMMAND)}
                aria-label={t.hero.copyAria}
                className="group inline-flex h-11 w-full items-center justify-between gap-2.5 rounded-lg border border-ink/[0.16] bg-cream-soft/95 pr-2.5 pl-4 font-mono text-[12px] font-medium text-ink shadow-xs transition-colors duration-150 hover:border-ink/30 hover:bg-white sm:w-auto sm:justify-start sm:text-[12.5px]"
              >
                <span dir="ltr" className="flex min-w-0 items-center gap-2">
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
            </Tooltip>

            <div className="grid grid-cols-2 gap-2.5 sm:flex sm:items-center sm:gap-3">
              <Button
                asChild
                className="h-11 rounded-lg bg-ink px-5 text-[14px] font-semibold whitespace-nowrap text-cream hover:bg-ink/85"
              >
                <a href="#akis" onClick={handleExploreClick}>
                  {t.hero.exploreCta}
                </a>
              </Button>

              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-11 items-center justify-center gap-1.5 rounded-lg border border-ink/15 bg-cream-soft/90 px-4 text-[14px] font-semibold whitespace-nowrap shrink-0 text-ink transition-colors duration-150 hover:border-ink/30 hover:bg-white sm:border-transparent sm:bg-transparent sm:px-3 sm:text-ink/82 sm:hover:border-transparent sm:hover:bg-transparent sm:hover:text-ink"
              >
                {t.hero.github}
                <ArrowUpRight className="size-4 text-ink/65" />
              </a>
            </div>
          </motion.div>
        </motion.div>

        <div className="mt-9 sm:mt-12 lg:mt-12">
          <ShowcaseWindow />
        </div>
      </div>

      <CopySnackbar open={copied} onClose={dismiss} message={t.hero.copiedMsg} />
    </section>
  )
}
