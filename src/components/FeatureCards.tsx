import { useEffect, useRef } from 'react'
import { Card } from '@/components/ui/card'
import { DotWave } from '@/components/DotWave'
import { OrchestratorShowcase } from '@/components/OrchestratorShowcase'
import { FEATURES } from '@/lib/content'
import { gsap, SplitText } from '@/lib/gsap'
import { useI18n } from '@/lib/i18n'

const MEMORY_TABLE_NAMES = ['sessions', 'checkpoints', 'routines'] as const

export function FeatureCards() {
  const { lang, t } = useI18n()
  const sectionRef = useRef<HTMLElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)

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

      const sub = section.querySelectorAll('[data-reveal]')
      gsap.fromTo(
        sub,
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

      const cards = section.querySelectorAll('[data-card]')
      gsap.fromTo(
        cards,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.78,
          ease: 'power3.out',
          stagger: 0.09,
          scrollTrigger: { trigger: section, start: 'top 78%', once: true },
        },
      )
    }, section)

    return () => {
      ctx.revert()
      split?.revert()
    }
  }, [lang])

  const [flow, shell, memory] = FEATURES

  return (
    <section
      id="akis"
      ref={sectionRef}
      className="relative isolate scroll-mt-16 overflow-hidden border-t border-ink/[0.08] bg-cream py-16 sm:py-28"
    >
      <DotWave
        variant="flow"
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full"
      />
      <div className="relative mx-auto max-w-[1280px] px-4 sm:px-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p
              data-reveal
              className="font-mono text-[12px] font-medium text-rust"
            >
              {t.features.eyebrow}
            </p>
            <h2
              key={lang}
              ref={headingRef}
              className="mt-2.5 text-[clamp(1.9rem,4.2vw,3.35rem)] leading-[1.06] font-semibold tracking-[-0.032em] text-balance text-ink sm:mt-3"
            >
              {t.features.headline}
            </h2>
          </div>
          <p
            data-reveal
            className="max-w-sm text-[15px] leading-relaxed font-normal text-ink/80 md:pb-1"
          >
            {t.features.sub}
          </p>
        </div>

        {/* Mimari ızgara: üstte tam genişlik gerçek Olnoz Flow Orkestratörü + altta iki eş katman kartı */}
        <div className="mt-8 grid gap-5 sm:mt-12 lg:grid-cols-12">
          {/* 01 — Flow Orkestratörü */}
          <Card
            data-card
            className="flex flex-col gap-0 overflow-hidden rounded-2xl border border-ink/15 bg-panel py-0 text-cream ring-0 transition-colors hover:border-white/25 lg:col-span-12"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.1] px-4 py-3.5 sm:px-6 sm:py-4">
              <div className="flex items-baseline gap-2.5 sm:gap-3">
                <span className="font-mono text-[12px] font-medium tabular-nums text-rust-bright">
                  01
                </span>
                <h3 className="text-[17px] font-semibold tracking-[-0.02em] text-cream sm:text-[18px]">
                  {t.features.items[0].title}
                </h3>
              </div>
              <div className="flex flex-wrap items-center gap-2 font-mono text-[12px] font-medium text-cream/72">
                <span className="hidden sm:inline">{t.features.card1Meta}</span>
                <span
                  aria-hidden="true"
                  className="hidden text-white/30 sm:inline"
                >
                  ·
                </span>
                <span className="text-rust-bright">{flow.tag}</span>
              </div>
            </div>

            <OrchestratorShowcase />

            <div className="border-t border-white/[0.1] px-4 py-4 sm:px-6 sm:py-5">
              <p className="max-w-3xl text-[14.5px] leading-relaxed text-cream/84">
                {t.features.items[0].desc}
              </p>
            </div>
          </Card>

          {/* 02 — Sessiz Kabuk */}
          <Card
            data-card
            className="flex flex-col justify-between gap-0 rounded-2xl border border-ink/[0.13] bg-cream-soft/94 p-5 ring-0 backdrop-blur-[2px] transition-colors hover:border-ink/25 sm:p-6 lg:col-span-6"
          >
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <div className="flex items-baseline gap-2.5">
                  <span className="font-mono text-[12px] font-medium tabular-nums text-rust">
                    02
                  </span>
                  <h3 className="text-[18px] font-semibold tracking-[-0.02em] text-ink">
                    {t.features.items[1].title}
                  </h3>
                </div>
                <span className="font-mono text-[12px] font-medium tabular-nums text-ink/60">
                  {shell.tag}
                </span>
              </div>

              <p className="mt-3.5 text-[14.5px] leading-relaxed text-ink/80">
                {t.features.items[1].desc}
              </p>
            </div>

            <dl className="mt-6 divide-y divide-ink/[0.1] border-t border-ink/[0.1]">
              {t.features.shellSpecs.map((spec) => (
                <div
                  key={spec.key}
                  className="flex flex-col gap-0.5 py-2.5 text-[13.5px] sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                >
                  <dt className="font-mono text-[12px] font-medium text-ink/65">
                    {spec.key}
                  </dt>
                  <dd className="font-medium text-ink/90 sm:text-right">
                    {spec.val}
                  </dd>
                </div>
              ))}
            </dl>
          </Card>

          {/* 03 — Yerel Bellek */}
          <Card
            data-card
            className="flex flex-col justify-between gap-0 rounded-2xl border border-ink/[0.13] bg-cream-soft/94 p-5 ring-0 backdrop-blur-[2px] transition-colors hover:border-ink/25 sm:p-6 lg:col-span-6"
          >
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <div className="flex items-baseline gap-2.5">
                  <span className="font-mono text-[12px] font-medium tabular-nums text-rust">
                    03
                  </span>
                  <h3 className="text-[18px] font-semibold tracking-[-0.02em] text-ink">
                    {t.features.items[2].title}
                  </h3>
                </div>
                <span className="max-w-full truncate font-mono text-[12px] font-medium text-ink/60">
                  {memory.tag}
                </span>
              </div>

              <p className="mt-3.5 text-[14.5px] leading-relaxed text-ink/80">
                {t.features.items[2].desc}
              </p>
            </div>

            <div className="mt-6 divide-y divide-ink/[0.1] border-t border-ink/[0.1]">
              {MEMORY_TABLE_NAMES.map((name, idx) => (
                <div
                  key={name}
                  className="flex items-baseline justify-between gap-3 py-2.5 text-[13.5px]"
                >
                  <span className="shrink-0 font-mono text-[12px] font-semibold text-ink">
                    {name}
                  </span>
                  <span className="min-w-0 flex-1 truncate text-right text-ink/78">
                    {t.features.memoryDetails[idx]}
                  </span>
                  <span className="shrink-0 font-mono text-[11.5px] font-medium text-rust">
                    {t.features.memoryScope}
                  </span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}
