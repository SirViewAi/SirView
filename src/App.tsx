import { ArrowRight, Eye } from 'lucide-react'
import { motion, useScroll, useSpring } from 'motion/react'
import { MotionLab } from '@/components/MotionLab'
import { ScrollShowcase } from '@/components/ScrollShowcase'
import { StackGrid } from '@/components/StackGrid'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

const NAV = [
  { href: '#stack', label: 'Araçlar' },
  { href: '#scroll', label: 'Scroll' },
  { href: '#lab', label: 'Motion Lab' },
]

const STATS = [
  ['8', 'kurulu araç'],
  ['3', 'shadcn bileşeni'],
  ['1', 'senkron raf döngüsü'],
]

export default function App() {
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    mass: 0.4,
  })

  return (
    <div className="relative min-h-screen overflow-x-clip">
      {/* motion: sayfa kaydırma ilerlemesi */}
      <motion.div
        style={{ scaleX: progress }}
        className="fixed inset-x-0 top-0 z-50 h-1 origin-left bg-gradient-to-r from-violet-600 via-fuchsia-500 to-amber-400"
      />

      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
          <a
            href="#top"
            className="flex items-center gap-2 font-semibold tracking-tight"
          >
            <span className="grid size-7 place-items-center rounded-lg bg-primary text-primary-foreground">
              <Eye className="size-4" />
            </span>
            SirView
          </a>
          <nav className="flex items-center gap-1 text-sm">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-md px-3 py-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="relative mx-auto flex min-h-[86vh] max-w-6xl flex-col justify-center px-4 py-24 sm:px-6">
          <div
            aria-hidden
            className="pointer-events-none absolute -top-28 right-[-10%] -z-10 size-[560px] rounded-full bg-violet-500/20 blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute bottom-0 left-[-10%] -z-10 size-[420px] rounded-full bg-amber-400/20 blur-3xl"
          />

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <Badge variant="secondary" className="mb-5 gap-1.5 px-3 py-1">
              <span className="size-1.5 rounded-full bg-emerald-500" />
              Vite + React + TypeScript kurulumu hazır
            </Badge>
            <h1 className="max-w-3xl text-balance text-5xl font-semibold tracking-tight sm:text-7xl">
              Hareket eden arayüzler için{' '}
              <span className="bg-gradient-to-r from-violet-600 to-fuchsia-500 bg-clip-text text-transparent">
                tek başlangıç noktası.
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
              motion, GSAP + ScrollTrigger, Lenis, Tailwind CSS, shadcn/ui,
              Material UI ve lucide-react bu projede birbirine bağlı olarak
              kuruldu.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button asChild size="lg" className="h-10 gap-2 px-4">
                <a href="#stack">
                  Araçları gör <ArrowRight />
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-10 px-4"
              >
                <a href="#scroll">Scroll demosu</a>
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35, duration: 0.6 }}
            className="mt-14 grid max-w-xl grid-cols-3 divide-x divide-border rounded-xl border border-border bg-card/60 text-sm backdrop-blur"
          >
            {STATS.map(([value, label]) => (
              <div key={label} className="px-4 py-3">
                <div className="text-xl font-semibold tabular-nums">
                  {value}
                </div>
                <div className="text-xs text-muted-foreground">{label}</div>
              </div>
            ))}
          </motion.div>
        </section>

        <StackGrid />
        <ScrollShowcase />
        <MotionLab />
      </main>

      <footer className="border-t border-border/60 py-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 text-sm text-muted-foreground sm:px-6">
          <span>SirView — animasyon stack’i kurulumu</span>
          <span>
            motion · GSAP · Lenis · Tailwind v4 · shadcn/ui · MUI · lucide
          </span>
        </div>
      </footer>
    </div>
  )
}
