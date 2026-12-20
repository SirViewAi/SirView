# SirView

Vite + React + TypeScript üzerinde kurulu, animasyon odaklı web projesi iskeleti.

## Stack

| Araç | Rol |
| --- | --- |
| [Vite](https://vite.dev) 8 + React 19 + TypeScript 7 | Geliştirme sunucusu, build ve tip güvenliği |
| [motion](https://motion.dev) (eski Framer Motion) | React animasyonları, `useScroll`, `useAnimationControls` |
| [GSAP](https://gsap.com) + ScrollTrigger | Kaydırmaya bağlı zaman çizelgeleri (sticky + scrub) |
| [Lenis](https://lenis.darkroom.engineering) | Yumuşak kaydırma; GSAP ticker'ı ile tek raf döngüsü |
| [Tailwind CSS](https://tailwindcss.com) v4 | Utility-first stiller (`@tailwindcss/vite`) |
| [shadcn/ui](https://ui.shadcn.com) (radix-nova) | `Button`, `Card`, `Badge` bileşenleri |
| [MUI](https://mui.com/material-ui/) | Material UI bileşenleri + Emotion tema sağlayıcısı |
| [lucide-react](https://lucide.dev) | SVG ikon seti |

## Başlangıç

```bash
npm install
npm run dev      # geliştirme sunucusu
npm run build    # tsc -b && vite build
npm run preview  # üretim çıktısını önizle
npm run lint     # oxlint
```

## Yapı

```
src/
├── App.tsx                     # hero, motion kaydırma çubuğu, bölümler
├── main.tsx                    # ThemeProvider + CssBaseline + SmoothScroll
├── theme.ts                    # MUI teması
├── index.css                   # Tailwind v4 + shadcn tema + Lenis CSS
├── lib/
│   ├── gsap.ts                 # ScrollTrigger kaydı (tek kaynak)
│   └── utils.ts                # shadcn cn yardımcı
└── components/
    ├── SmoothScroll.tsx        # Lenis ↔ GSAP ticker köprüsü
    ├── ScrollShowcase.tsx      # GSAP ScrollTrigger sticky + scrub demosu
    ├── MotionLab.tsx           # MUI Slider/Button + motion denemesi
    ├── StackGrid.tsx           # shadcn Card/Badge + lucide
    └── ui/                     # shadcn bileşenleri
```

## Notlar

- Lenis `autoRaf: false` ve `anchors: true` ile çalışır; raf döngüsü `SmoothScroll.tsx` içinde GSAP ticker'ına bağlıdır.
- GSAP animasyonları `gsap.context` içinde kurulur ve `ctx.revert()` ile temizlenir (React StrictMode güvenli).
- TypeScript 7 `baseUrl` seçeneğini kaldırdığı için `@/*` alias'ı yalnızca `paths` ile tanımlıdır.
- shadcn bileşen eklemek için: `npx shadcn@latest add <bileşen>`.
