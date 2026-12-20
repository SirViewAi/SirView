import { useEffect, useRef } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { CRAFT, GITHUB_URL } from '@/lib/content'
import { gsap } from '@/lib/gsap'

const PRINCIPLES = [
  { label: 'Lisans', value: 'Açık kaynak' },
  { label: 'Mimari', value: 'Yerel öncelikli' },
  { label: 'Yöntem', value: 'Ölçülebilir' },
] as const

export function AtolyeSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        section.querySelectorAll('[data-row]'),
        { y: 22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          ease: 'power3.out',
          stagger: 0.1,
          scrollTrigger: { trigger: section, start: 'top 76%', once: true },
        },
      )
      gsap.fromTo(
        section.querySelectorAll('[data-intro]'),
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          ease: 'power3.out',
          stagger: 0.08,
          scrollTrigger: { trigger: section, start: 'top 82%', once: true },
        },
      )
    }, section)

    return () => ctx.revert()
  }, [])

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
            04 · SirView AI Engineering Collective
          </p>
          <h2
            data-intro
            className="mt-2.5 text-[clamp(1.95rem,4.8vw,3.85rem)] leading-[1.06] font-semibold tracking-[-0.032em] text-balance text-cream sm:mt-3"
          >
            Bir stüdyo değil, mühendislik kolektifi.
          </h2>
        </div>

        <div className="mt-10 grid gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-16">
          <div className="flex flex-col items-start lg:col-span-5" data-intro>
            <p className="max-w-md text-[15.5px] leading-[1.68] text-cream/84 sm:text-[16px]">
              SirView; kuantizasyon araştırması, GGUF byte cerrahisi ve açık
              kaynak AI araçları üreten küçük bir kolektif. Ölçmediğimiz şeyi
              yayınlamıyor, çalıştıramadığımız modeli önermiyoruz.
            </p>

            {/* Hap rozetler yerine mimari ilke şeridi */}
            <dl className="mt-7 grid w-full grid-cols-3 gap-3 border-y border-white/[0.12] py-4 sm:mt-8 sm:gap-4">
              {PRINCIPLES.map((p) => (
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
                GitHub'da SirView
                <ArrowUpRight className="size-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </Button>

            <p className="mt-4 font-mono text-[12px] font-medium text-cream/72">
              github.com/SirViewAi · Olnoz bu kolektifin amiral gemisi CLI ajanı.
            </p>
          </div>

          <div className="lg:col-span-7">
            {CRAFT.map((row) => (
              <article
                key={row.num}
                data-row
                className="group grid grid-cols-[auto_1fr] gap-x-4 border-t border-white/[0.12] px-1 py-6 transition-colors duration-150 last:border-b hover:bg-white/[0.025] sm:gap-x-8 sm:px-3 sm:py-8"
              >
                <span className="pt-1 font-mono text-[12.5px] font-medium tabular-nums text-rust-bright">
                  {row.num}
                </span>
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="text-[18.5px] font-semibold tracking-[-0.02em] text-cream sm:text-[21px]">
                      {row.title}
                    </h3>
                    <Badge
                      variant="outline"
                      className="h-auto rounded-full border-white/15 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[11.5px] font-medium text-cream/80"
                    >
                      {row.tag}
                    </Badge>
                  </div>
                  <p className="mt-2.5 max-w-xl text-[14.5px] leading-relaxed text-cream/80">
                    {row.desc}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
