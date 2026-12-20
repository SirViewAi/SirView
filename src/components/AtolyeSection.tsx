import { useEffect, useRef } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { CRAFT, GITHUB_URL } from '@/lib/content'
import { gsap } from '@/lib/gsap'

export function AtolyeSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        section.querySelectorAll('[data-row]'),
        { y: 34, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: 'power3.out',
          stagger: 0.12,
          scrollTrigger: { trigger: section, start: 'top 70%', once: true },
        },
      )
      gsap.fromTo(
        section.querySelectorAll('[data-intro]'),
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: 'power3.out',
          stagger: 0.08,
          scrollTrigger: { trigger: section, start: 'top 78%', once: true },
        },
      )
    }, section)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="atolye"
      ref={sectionRef}
      className="relative scroll-mt-20 overflow-hidden bg-[#0b0b0a] text-cream"
    >
      {/* ince nokta alanı, kenarlara doğru sönümlenir */}
      <div
        aria-hidden="true"
        className="dot-field pointer-events-none absolute inset-0 opacity-70 [mask-image:radial-gradient(70%_70%_at_50%_40%,black,transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-rust/[0.07] blur-[120px]"
      />

      <div className="relative mx-auto max-w-[1280px] px-4 py-24 sm:px-6 sm:py-32">
        <div className="max-w-3xl">
          <p
            data-intro
            className="font-mono text-[10.5px] font-medium tracking-[0.2em] text-rust-bright uppercase"
          >
            Atölye — SirView AI Engineering Collective
          </p>
          <h2
            data-intro
            className="mt-5 text-[clamp(2.2rem,5.2vw,4.2rem)] leading-[1.0] font-medium tracking-[-0.05em] text-cream"
          >
            Bir stüdyo değil,
            <br />
            <span className="text-cream/35">mühendislik kolektifi.</span>
          </h2>
        </div>

        <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <div className="flex flex-col items-start gap-6" data-intro>
            <p className="max-w-md text-[16px] leading-relaxed text-cream/55 sm:text-[17px]">
              SirView; kuantizasyon araştırması, GGUF byte cerrahisi ve açık
              kaynak AI araçları üreten küçük bir kolektif. Ölçmediğimiz şeyi
              yayınlamıyor, çalıştıramadığımız modeli önermiyoruz.
            </p>
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge
                variant="outline"
                className="h-7 border-white/12 bg-white/[0.04] px-3 font-mono text-[10px] tracking-[0.12em] text-cream/60 uppercase"
              >
                Açık kaynak
              </Badge>
              <Badge
                variant="outline"
                className="h-7 border-white/12 bg-white/[0.04] px-3 font-mono text-[10px] tracking-[0.12em] text-cream/60 uppercase"
              >
                Yerel öncelikli
              </Badge>
              <Badge
                variant="outline"
                className="h-7 border-white/12 bg-white/[0.04] px-3 font-mono text-[10px] tracking-[0.12em] text-cream/60 uppercase"
              >
                Ölçülebilir
              </Badge>
            </div>
            <Button
              asChild
              size="lg"
              className="mt-1 h-12 rounded-full bg-cream px-6 text-[14px] font-medium text-ink hover:bg-white"
            >
              <a href={GITHUB_URL} target="_blank" rel="noreferrer">
                GitHub'da SirView <ArrowUpRight />
              </a>
            </Button>
            <p className="font-mono text-[11px] tracking-[0.06em] text-cream/30">
              github.com/SirViewAi · Olnoz bu kolektifin amiral gemisi CLI
              ajanı.
            </p>
          </div>

          <div className="lg:pt-1">
            {CRAFT.map((row) => (
              <article
                key={row.num}
                data-row
                className="group grid grid-cols-[auto_1fr] gap-x-5 border-t border-white/[0.09] py-7 last:border-b sm:gap-x-8 sm:py-8"
              >
                <span className="pt-0.5 font-mono text-[11px] tracking-[0.12em] text-rust-bright">
                  {row.num}
                </span>
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="text-[19px] font-medium tracking-[-0.025em] text-cream transition-colors group-hover:text-white sm:text-[22px]">
                      {row.title}
                    </h3>
                    <span className="font-mono text-[10px] tracking-[0.14em] text-cream/30 uppercase">
                      {row.tag}
                    </span>
                  </div>
                  <p className="mt-2.5 max-w-xl text-[14px] leading-relaxed text-cream/50">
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
