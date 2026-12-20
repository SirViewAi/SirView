import { useEffect, useRef } from 'react'
import { DotWave } from '@/components/DotWave'
import { OrchestratorDemo } from '@/components/OrchestratorDemo'
import { FEATURES } from '@/lib/content'
import { gsap } from '@/lib/gsap'

const SHELL_SPECS = [
  { key: 'ikili', val: 'Rust · tek çalıştırılabilir dosya' },
  { key: 'onay', val: 'Araç çağrısı öncesi etkileşimli kapı' },
  { key: 'dönüş', val: '/rewind ile atomik checkpoint' },
] as const

const MEMORY_TABLES = [
  { name: 'sessions', detail: 'Oturum ve mesaj bağlamı', scope: 'yerel' },
  { name: 'checkpoints', detail: 'Dosya anlık görüntüleri', scope: 'yerel' },
  { name: 'routines', detail: 'Derlenmiş akış grafikleri', scope: 'yerel' },
] as const

export function FeatureCards() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      const head = section.querySelectorAll('[data-reveal]')
      gsap.fromTo(
        head,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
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
          duration: 0.8,
          ease: 'power3.out',
          stagger: 0.09,
          scrollTrigger: { trigger: section, start: 'top 78%', once: true },
        },
      )
    }, section)

    return () => ctx.revert()
  }, [])

  const [flow, shell, memory] = FEATURES

  return (
    <section
      id="akis"
      ref={sectionRef}
      className="relative isolate scroll-mt-20 overflow-hidden border-t border-ink/[0.08] bg-cream py-16 sm:py-28"
    >
      <DotWave
        variant="flow"
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full"
      />
      <div className="relative mx-auto max-w-[1280px] px-4 sm:px-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div data-reveal>
            <p className="font-mono text-[12px] font-medium text-rust [text-shadow:0_0_12px_#f4f2ed,0_0_5px_#f4f2ed]">
              01 · Olnoz mimarisi
            </p>
            <h2 className="mt-2.5 text-[clamp(1.9rem,4.2vw,3.35rem)] leading-[1.06] font-semibold tracking-[-0.032em] text-balance text-ink sm:mt-3">
              Az gürültü, çok yetenek.
            </h2>
          </div>
          <p
            data-reveal
            className="max-w-sm text-[15px] leading-relaxed font-medium text-ink/82 [text-shadow:0_0_14px_#f4f2ed,0_0_6px_#f4f2ed] md:pb-1"
          >
            Üç katman, tek ikili: akışı kur, kabukta çalıştır, bellek makinede
            kalsın.
          </p>
        </div>

        {/* Mimari ızgara: üstte tam genişlik gerçek Olnoz Flow Orkestratörü + altta iki eş katman kartı */}
        <div className="mt-8 grid gap-5 sm:mt-12 lg:grid-cols-12">
          {/* 01 — Flow Orkestratörü (tam genişlik kamera takipli TUI vitrini) */}
          <article
            data-card
            className="flex flex-col overflow-hidden rounded-2xl border border-ink/15 bg-panel text-cream lg:col-span-12"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.1] px-4 py-3.5 sm:px-6 sm:py-4">
              <div className="flex items-baseline gap-2.5 sm:gap-3">
                <span className="font-mono text-[12px] font-medium tabular-nums text-rust-bright">
                  01
                </span>
                <h3 className="text-[17px] font-semibold tracking-[-0.02em] text-cream sm:text-[18px]">
                  {flow.title}
                </h3>
              </div>
              <div className="flex items-center gap-3 font-mono text-[12px] font-medium text-cream/75">
                <span className="hidden sm:inline">
                  canlı kamera takibi · 6 → 10 düğüm
                </span>
                <span aria-hidden="true" className="hidden text-white/30 sm:inline">
                  ·
                </span>
                <span className="text-cream/92">{flow.tag}</span>
              </div>
            </div>

            <OrchestratorDemo />

            <div className="border-t border-white/[0.1] px-4 py-4 sm:px-6 sm:py-5">
              <p className="max-w-3xl text-[14.5px] leading-relaxed text-cream/84">
                {flow.desc}
              </p>
            </div>
          </article>

          {/* 02 — Sessiz Kabuk */}
          <article
            data-card
            className="flex flex-col justify-between rounded-2xl border border-ink/[0.13] bg-cream-soft/94 p-5 backdrop-blur-[2px] sm:p-6 lg:col-span-6"
          >
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <div className="flex items-baseline gap-2.5">
                  <span className="font-mono text-[12px] font-medium tabular-nums text-rust">
                    02
                  </span>
                  <h3 className="text-[18px] font-semibold tracking-[-0.02em] text-ink">
                    {shell.title}
                  </h3>
                </div>
                <span className="font-mono text-[12px] font-medium tabular-nums text-ink/70">
                  {shell.tag}
                </span>
              </div>

              <p className="mt-3.5 text-[14.5px] leading-relaxed text-ink/80">
                {shell.desc}
              </p>
            </div>

            <dl className="mt-6 divide-y divide-ink/[0.1] border-t border-ink/[0.1]">
              {SHELL_SPECS.map((spec) => (
                <div
                  key={spec.key}
                  className="flex flex-col gap-0.5 py-2.5 text-[13.5px] sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                >
                  <dt className="font-mono text-[12px] font-medium text-ink/68">
                    {spec.key}
                  </dt>
                  <dd className="font-medium text-ink/90 sm:text-right">
                    {spec.val}
                  </dd>
                </div>
              ))}
            </dl>
          </article>

          {/* 03 — Yerel Bellek */}
          <article
            data-card
            className="flex flex-col justify-between rounded-2xl border border-ink/[0.13] bg-cream-soft/94 p-5 backdrop-blur-[2px] sm:p-6 lg:col-span-6"
          >
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <div className="flex items-baseline gap-2.5">
                  <span className="font-mono text-[12px] font-medium tabular-nums text-rust">
                    03
                  </span>
                  <h3 className="text-[18px] font-semibold tracking-[-0.02em] text-ink">
                    {memory.title}
                  </h3>
                </div>
                <span className="truncate font-mono text-[12px] font-medium text-ink/70">
                  {memory.tag}
                </span>
              </div>

              <p className="mt-3.5 text-[14.5px] leading-relaxed text-ink/80">
                {memory.desc}
              </p>
            </div>

            <div className="mt-6 divide-y divide-ink/[0.1] border-t border-ink/[0.1]">
              {MEMORY_TABLES.map((tbl) => (
                <div
                  key={tbl.name}
                  className="flex items-baseline justify-between gap-3 py-2.5 text-[13.5px]"
                >
                  <span className="shrink-0 font-mono text-[12px] font-semibold text-ink">
                    {tbl.name}
                  </span>
                  <span className="min-w-0 flex-1 truncate text-right text-ink/78">
                    {tbl.detail}
                  </span>
                  <span className="shrink-0 font-mono text-[11.5px] font-medium text-rust">
                    {tbl.scope}
                  </span>
                </div>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
