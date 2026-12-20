import { useEffect, useRef } from 'react'
import { MoveHorizontal } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { gsap } from '@/lib/gsap'

const STEPS = [
  {
    no: '01',
    title: 'Tetikleyici',
    text: 'ScrollTrigger, bölüm görünüme girdiğinde animasyonu başlatır.',
  },
  {
    no: '02',
    title: 'Sabitleme',
    text: 'Sticky kapsayıcı, 220vh’lik alan boyunca ekranda kalır.',
  },
  {
    no: '03',
    title: 'Scrub',
    text: 'Yatay şerit ve ilerleme çubuğu kaydırma miktarına bire bir bağlı ilerler.',
  },
  {
    no: '04',
    title: 'Ticker',
    text: 'Lenis, GSAP ticker’ı üzerinden zamanlanır; iki raf döngüsü çakışmaz.',
  },
  {
    no: '05',
    title: 'Context',
    text: 'gsap.context bileşen kalkınca tüm tetikleyicileri ve stilleri temizler.',
  },
]

export function ScrollShowcase() {
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const barRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    const track = trackRef.current
    const bar = barRef.current
    if (!section || !track || !bar) return

    const ctx = gsap.context(() => {
      // Yatay şerit: kaydırma ilerledikçe sola kayar.
      gsap.to(track, {
        x: () =>
          -Math.max(
            0,
            track.scrollWidth - (track.parentElement?.clientWidth ?? window.innerWidth),
          ),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1,
          invalidateOnRefresh: true,
        },
      })

      // Başlık ve açıklama bölüm görünüme girince sırayla belirir.
      gsap.from('.gsap-reveal', {
        y: 40,
        autoAlpha: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 65%',
          toggleActions: 'play none none reverse',
        },
      })

      // İlerleme çubuğu: bölüm boyunca 0 → 1 ölçeklenir.
      gsap.fromTo(
        bar,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom bottom',
            scrub: true,
          },
        },
      )
    }, section)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="scroll"
      className="relative h-[220vh] border-y border-border/60 bg-muted/30"
    >
      <div className="sticky top-14 flex h-[calc(100vh-3.5rem)] flex-col justify-center gap-8 overflow-hidden">
        <div className="gsap-reveal mx-auto w-full max-w-6xl px-4 sm:px-6">
          <Badge variant="outline" className="mb-3 bg-background">
            GSAP + ScrollTrigger
          </Badge>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="max-w-xl text-3xl font-semibold tracking-tight sm:text-4xl">
              Kaydırdıkça açılan zaman çizelgesi
            </h2>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              Bölüm sabitlenir; yatay şerit ve ilerleme çubuğu kaydırma
              miktarına bağlı olarak ilerler. Yumuşaklık Lenis’ten gelir.
            </p>
          </div>
          <div className="mt-6 h-1.5 w-full overflow-hidden rounded-full bg-border">
            <div
              ref={barRef}
              className="h-full w-full origin-left scale-x-0 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-500"
            />
          </div>
        </div>

        <div className="w-full overflow-hidden">
          <div ref={trackRef} className="flex w-max gap-5 px-4 sm:px-6">
            {STEPS.map((step) => (
              <article
                key={step.no}
                className="w-[300px] shrink-0 rounded-2xl border border-border bg-card p-6 shadow-sm sm:w-[380px]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-muted-foreground">
                    {step.no}
                  </span>
                  <MoveHorizontal className="size-4 text-violet-600" />
                </div>
                <h3 className="mt-6 text-xl font-semibold tracking-tight">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {step.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
