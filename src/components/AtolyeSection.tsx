import { useEffect, useRef, useState } from 'react'
import Accordion from '@mui/material/Accordion'
import AccordionDetails from '@mui/material/AccordionDetails'
import AccordionSummary from '@mui/material/AccordionSummary'
import { ArrowUpRight, ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { CRAFT_DETAILS } from '@/lib/catalog'
import { CRAFT, GITHUB_URL } from '@/lib/content'
import { gsap, SplitText } from '@/lib/gsap'
import { useI18n } from '@/lib/i18n'

export function AtolyeSection() {
  const { lang, t } = useI18n()
  const isTr = lang === 'tr'
  const sectionRef = useRef<HTMLElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const [expanded, setExpanded] = useState<string | false>('01')

  useEffect(() => {
    const section = sectionRef.current
    const heading = headingRef.current
    if (!section) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let split: SplitText | null = null
    const ctx = gsap.context(() => {
      if (heading) {
        split = SplitText.create(heading, { type: 'words', mask: 'words' })
        gsap.from(split.words, {
          yPercent: 100,
          opacity: 0,
          duration: 0.72,
          ease: 'power3.out',
          stagger: 0.04,
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: section, start: 'top 82%', once: true },
        })
      }

      gsap.fromTo(
        section.querySelectorAll('[data-row]'),
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.72,
          ease: 'power3.out',
          stagger: 0.09,
          scrollTrigger: { trigger: section, start: 'top 76%', once: true },
        },
      )

      gsap.fromTo(
        section.querySelectorAll('[data-intro]'),
        { y: 16, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: 'power3.out',
          stagger: 0.08,
          scrollTrigger: { trigger: section, start: 'top 82%', once: true },
        },
      )
    }, section)

    return () => {
      ctx.revert()
      split?.revert()
    }
  }, [lang])

  return (
    <section
      id="atolye"
      ref={sectionRef}
      className="relative scroll-mt-16 border-t border-white/[0.08] bg-void text-cream"
    >
      <div className="relative mx-auto max-w-[1280px] px-4 py-16 sm:px-6 sm:py-28">
        <div className="max-w-3xl">
          <p
            data-intro
            className="font-mono text-[12px] font-medium text-rust-bright"
          >
            {t.atolye.eyebrow}
          </p>
          <h2
            key={lang}
            ref={headingRef}
            className="mt-2.5 text-[clamp(1.95rem,4.8vw,3.85rem)] leading-[1.06] font-semibold tracking-[-0.032em] text-balance text-cream sm:mt-3"
          >
            {t.atolye.headline}
          </h2>
        </div>

        <div className="mt-10 grid gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-16">
          <div className="flex flex-col items-start lg:col-span-5" data-intro>
            <p className="max-w-md text-[15.5px] leading-[1.68] text-cream/84 sm:text-[16px]">
              {t.atolye.sub}
            </p>

            {/* Mimari ilke şeridi */}
            <dl className="mt-7 grid w-full grid-cols-3 gap-3 border-y border-white/[0.12] py-4 sm:mt-8 sm:gap-4">
              {t.atolye.principles.map((p) => (
                <div key={p.label}>
                  <dt className="font-mono text-[11.5px] font-medium text-cream/70">
                    {p.label}
                  </dt>
                  <dd className="mt-1 text-[13.5px] font-semibold text-cream sm:text-[14px]">
                    {p.value}
                  </dd>
                </div>
              ))}
            </dl>

            <Button
              asChild
              className="group mt-7 h-11 w-full rounded-lg bg-cream px-5 text-[14px] font-semibold text-ink hover:bg-white sm:mt-8 sm:w-auto"
            >
              <a href={GITHUB_URL} target="_blank" rel="noreferrer">
                {t.atolye.cta}
                <ArrowUpRight className="size-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </Button>

            <p className="mt-4 font-mono text-[12px] font-medium text-cream/72">
              {t.atolye.note}
            </p>
          </div>

          {/* MUI Accordion: genişletilebilir mühendislik teknik notları */}
          <div className="border-y border-white/[0.12] lg:col-span-7">
            {CRAFT.map((row, idx) => {
              const item = t.atolye.craft[idx]
              const detail = CRAFT_DETAILS[idx]
              const specs = isTr ? detail.specsTr : detail.specsEn
              const isOpen = expanded === row.num

              return (
                <div
                  key={row.num}
                  data-row
                  className="border-b border-white/[0.12] last:border-b-0"
                >
                  <Accordion
                    disableGutters
                    elevation={0}
                    square
                    expanded={isOpen}
                    onChange={(_, next) => setExpanded(next ? row.num : false)}
                    sx={{
                      bgcolor: 'transparent',
                      color: '#f4f2ed',
                      backgroundImage: 'none',
                      '&:before': { display: 'none' },
                    }}
                  >
                    <AccordionSummary
                      expandIcon={
                        <ChevronDown className="size-4 text-cream/65" />
                      }
                      aria-controls={`craft-panel-${row.num}`}
                      id={`craft-header-${row.num}`}
                      sx={{
                        px: { xs: 1, sm: 2 },
                        py: { xs: 2, sm: 2.5 },
                        minHeight: 'unset',
                        transition: 'background-color 160ms ease',
                        '&:hover': {
                          bgcolor: 'rgba(255, 255, 255, 0.03)',
                        },
                        '& .MuiAccordionSummary-content': {
                          my: 0,
                          mr: 2,
                        },
                      }}
                    >
                      <div className="grid w-full grid-cols-[auto_1fr] gap-x-4 sm:gap-x-7">
                        <span className="pt-1 font-mono text-[12.5px] font-medium tabular-nums text-rust-bright">
                          {row.num}
                        </span>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                            <span className="font-display text-[18px] font-semibold tracking-[-0.02em] text-cream sm:text-[20.5px]">
                              {item.title}
                            </span>
                            <span className="font-mono text-[11.5px] font-medium text-cream/55">
                              {item.tag}
                            </span>
                          </div>
                          <p className="mt-2 max-w-xl text-[14.5px] leading-relaxed text-cream/78">
                            {item.desc}
                          </p>
                        </div>
                      </div>
                    </AccordionSummary>

                    <AccordionDetails
                      sx={{
                        px: { xs: 1, sm: 2 },
                        pt: 0,
                        pb: 3,
                      }}
                    >
                      <div className="ml-8 border-t border-white/[0.08] pt-4 sm:ml-11">
                        <p className="text-[13.5px] leading-relaxed text-cream/76">
                          {isTr ? detail.noteTr : detail.noteEn}
                        </p>
                        <dl className="mt-4 grid gap-3 sm:grid-cols-3">
                          {specs.map((spec) => (
                            <div
                              key={spec.label}
                              className="rounded-lg border border-white/[0.09] bg-white/[0.025] px-3 py-2.5"
                            >
                              <dt className="font-mono text-[11px] font-medium text-rust-bright">
                                {spec.label}
                              </dt>
                              <dd className="mt-1 text-[12.5px] leading-snug text-cream/88">
                                {spec.value}
                              </dd>
                            </div>
                          ))}
                        </dl>
                      </div>
                    </AccordionDetails>
                  </Accordion>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
