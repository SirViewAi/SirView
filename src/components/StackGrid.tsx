import {
  Boxes,
  Component,
  Layers,
  MoveHorizontal,
  Palette,
  Sparkles,
  Wind,
  Zap,
  type LucideIcon,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

type StackItem = {
  name: string
  role: string
  description: string
  icon: LucideIcon
}

const STACK: StackItem[] = [
  {
    name: 'motion',
    role: 'Animasyon',
    description:
      'Framer Motion’ın yeni adı. Giriş animasyonları, jestler ve kaydırma ilerlemesi (useScroll).',
    icon: Sparkles,
  },
  {
    name: 'gsap + ScrollTrigger',
    role: 'Scroll',
    description:
      'Kaydırmaya bağlı zaman çizelgeleri; bölüm sabitleme, scrub ve sıralı açılışlar.',
    icon: MoveHorizontal,
  },
  {
    name: 'lenis',
    role: 'Scroll',
    description:
      'Yumuşak kaydırma. GSAP ticker’ı ile tek raf döngüsünde senkron çalışıyor.',
    icon: Wind,
  },
  {
    name: 'tailwindcss',
    role: 'Stil',
    description:
      'Utility-first stiller; @tailwindcss/vite eklentisiyle Tailwind v4 kurulumu.',
    icon: Palette,
  },
  {
    name: 'shadcn/ui',
    role: 'UI',
    description:
      'Tailwind tabanlı, projeye kopyalanan bileşenler (Button, Card, Badge).',
    icon: Component,
  },
  {
    name: '@mui/material',
    role: 'UI',
    description:
      'Material UI bileşenleri + Emotion tema sağlayıcısı (Slider, Button, Paper, Chip).',
    icon: Boxes,
  },
  {
    name: 'lucide-react',
    role: 'İkon',
    description:
      'Ağaç sarsılabilir SVG ikon seti; shadcn/ui’nin ikon kütüphanesi.',
    icon: Zap,
  },
  {
    name: 'Vite + React + TS',
    role: 'Temel',
    description:
      'Hızlı geliştirme sunucusu, React 19 ve TypeScript 7 ile tip güvenliği.',
    icon: Layers,
  },
]

export function StackGrid() {
  return (
    <section
      id="stack"
      className="mx-auto max-w-6xl scroll-mt-20 px-4 py-24 sm:px-6"
    >
      <Badge variant="outline" className="mb-3">
        Kurulu araçlar
      </Badge>
      <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
        Tek kurulumla hazır gelen stack
      </h2>
      <p className="mt-3 max-w-xl text-muted-foreground">
        Aşağıdaki araçların her biri bu sayfada canlı kullanılıyor; sayfayı
        kaydırarak kurulumun çalıştığını doğrulayabilirsin.
      </p>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {STACK.map(({ name, role, description, icon: Icon }) => (
          <Card key={name} className="transition-shadow hover:shadow-md">
            <CardHeader>
              <div className="mb-3 flex items-center justify-between">
                <span className="grid size-9 place-items-center rounded-lg bg-muted text-foreground">
                  <Icon className="size-4.5" />
                </span>
                <Badge variant="secondary">{role}</Badge>
              </div>
              <CardTitle>{name}</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>{description}</CardDescription>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}
