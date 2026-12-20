import { useEffect, useRef } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { FlowArt, MemoryArt, ShellArt } from '@/components/DotArt'
import { Card } from '@/components/ui/card'
import { FEATURES } from '@/lib/content'
import { gsap } from '@/lib/gsap'

const ARTS = [FlowArt, ShellArt, MemoryArt]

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
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: 'power3.out',
          stagger: 0.08,
          scrollTrigger: { trigger: section, start: 'top 80%', once: true },
        },
      )
      const cards = section.querySelectorAll('[data-card]')
      gsap.fromTo(
        cards,
        { y: 46, opacity: 0, scale: 0.975 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.95,
          ease: 'power3.out',
          stagger: 0.12,
          scrollTrigger: { trigger: section, start: 'top 72%', once: true },
        },
      )
    }, section)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="akis"
      ref={sectionRef}
      className="relative scroll-mt-24 bg-cream pt-20 pb-24 sm:pt-28 sm:pb-32"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div data-reveal>
            <p className="font-mono text-[10.5px] font-medium tracking-[0.2em] text-rust uppercase">
              Olnoz'un içinde
            </p>
            <h2 className="mt-4 text-[clamp(2rem,4.6vw,3.6rem)] leading-[1.02] font-medium tracking-[-0.045em] text-ink">
              Az gürültü, <span className="text-ink/35">çok yetenek.</span>
            </h2>
          </div>
          <p
            data-reveal
            className="max-w-sm text-[15px] leading-relaxed text-ink/55 md:pb-1.5"
          >
            Üç katman, tek ikili: akışı kur, kabukta çalıştır, bellek makinede
            kalsın.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:mt-12 md:grid-cols-3 md:gap-5">
          {FEATURES.map((feature, index) => {
            const Art = ARTS[index]
            return (
              <Card
                key={feature.num}
                data-card
                className="group relative gap-0 overflow-hidden rounded-[24px] border-0 bg-[#0d0d0c] py-0 text-cream ring-1 ring-white/[0.07] shadow-[0_34px_70px_-48px_rgba(12,11,9,0.75)] transition-transform duration-500 hover:-translate-y-1"
              >
                <div className="flex items-center justify-between px-6 pt-5">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-[11px] tracking-[0.12em] text-cream/40">
                      {feature.num}
                    </span>
                    <h3 className="text-[17px] font-medium tracking-[-0.025em] text-cream">
                      {feature.title}
                    </h3>
                  </div>
                  <ArrowUpRight className="size-4 text-cream/25 transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-rust-bright" />
                </div>

                <div className="relative mt-1 h-[220px] w-full">
                  <Art />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#0d0d0c] to-transparent"
                  />
                </div>

                <div className="flex flex-1 flex-col px-6 pt-1 pb-6">
                  <p className="text-[13.5px] leading-relaxed text-cream/55">
                    {feature.desc}
                  </p>
                  <div className="mt-4 flex items-center gap-2 font-mono text-[10.5px] tracking-[0.12em] text-cream/35 uppercase">
                    <span className="size-1 rounded-full bg-rust-bright" />
                    {feature.tag}
                  </div>
                </div>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
