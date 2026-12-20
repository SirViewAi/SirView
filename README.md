# SirView

SirView AI Engineering Collective'in sitesi ve amiral gemisi ürünü **Olnoz**'un tanıtım sayfası.

**Olnoz**, SirView'ın Rust ile yazılmış terminal-native CLI kodlama ajanıdır (v0.4.2, Apache-2.0):
görsel akış orkestratörü (`/orkestrator`), yerel SQLite belleği ve sesli kabuk (`/talk`) tek bir
TUI içinde çalışır.

## Sayfa

| Bölüm | İçerik |
| --- | --- |
| Hero | Başlık, kurulum komutu (kopyala), `DotWave` noktalı dalga arka planı ve gerçek Olnoz oturumundan kaydedilmiş video vitrini |
| `#akis` | Üç yetenek kartı: Flow Orkestratörü, Sessiz Kabuk, Yerel Bellek — her biri prosedürel nokta matrisi tuvaliyle |
| `#ses` | Sesli kabuk: generatif **ASCII sarmal** arka planı + cam ses kontrolleri (oynat/duraklat/durdur, MUI Slider ile sarmal açılımı) |
| `#olnoz` / `#kur` | Kurulum adımları, slash komutlar ve gerçek PTY ekran görüntülerinden sekmeli galeri |
| `#atolye` | SirView kolektifi: kuantizasyon araştırması, GGUF byte cerrahisi, açık kaynak araçlar |

## Stack

| Araç | Rol |
| --- | --- |
| [Vite](https://vite.dev) 8 + React 19 + TypeScript 7 | Geliştirme sunucusu, build ve tip güvenliği |
| [motion](https://motion.dev) | React animasyonları, `useScroll` + `useSpring` kaydırma ilerlemesi |
| [GSAP](https://gsap.com) + ScrollTrigger | Kaydırmaya bağlı vitrin açılışı ve bölüm reveal'ları |
| [Lenis](https://lenis.darkroom.engineering) | Yumuşak kaydırma; GSAP ticker'ı ile tek raf döngüsü, çapa kaydırması |
| [Tailwind CSS](https://tailwindcss.com) v4 | Utility-first stiller (`@tailwindcss/vite`) |
| [shadcn/ui](https://ui.shadcn.com) (radix-nova) | `Button`, `Card`, `Badge` |
| [MUI](https://mui.com/material-ui/) | `Slider`, `Snackbar`, `Alert` + Emotion tema sağlayıcısı |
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
public/media/                 # Gerçek Olnoz PTY kaydından video + ekran görüntüleri
src/
├── App.tsx                   # kaydırma ilerleme çubuğu + bölüm sırası
├── main.tsx                  # ThemeProvider + CssBaseline + SmoothScroll
├── theme.ts                  # MUI teması (krem / pas / Geist)
├── index.css                 # Tailwind v4, tema token'ları, glass/pill, ekolayzır
├── lib/
│   ├── content.ts            # Nav, kartlar, galeri, komutlar, atölye metinleri
│   ├── gsap.ts               # ScrollTrigger kaydı (tek kaynak)
│   ├── useCopy.ts            # Panoya kopyalama kancası
│   └── utils.ts              # shadcn cn yardımcı
└── components/
    ├── SiteNav.tsx           # Yüzen çipli gezinme çubuğu
    ├── Hero.tsx              # Başlık, kurulum çipi, CTA'lar
    ├── DotWave.tsx           # Hero noktalı dalga tuvali
    ├── ShowcaseWindow.tsx    # Video vitrini + oynat/duraklat
    ├── FeatureCards.tsx      # 001–003 kartları
    ├── DotArt.tsx            # Kartların prosedürel nokta sanatları
    ├── AsciiSpiral.tsx       # Generatif ASCII sarmal tuvali
    ├── VoiceSection.tsx      # Sesli kabuk sahnesi ve cam kontroller
    ├── CliSection.tsx        # Kurulum, komutlar, sekmeli galeri
    ├── AtolyeSection.tsx     # Kolektif tanıtımı
    ├── SiteFooter.tsx        # Alt bilgi
    ├── CopySnackbar.tsx      # MUI Snackbar geri bildirimi
    ├── Logo.tsx / OlnozLogo.tsx
    └── ui/                   # shadcn bileşenleri
```

## Notlar

- Tüm görseller gerçek Olnoz çalıştırmalarından alınmıştır; sahte ekran görüntüsü yoktur.
  Video, 150×42 PTY oturumunun xterm.js ile yeniden oynatılıp yakalanmasıyla üretilmiştir.
- `AsciiSpiral`: üç kollu (biri pas turuncusu) logaritmik sarmal; karakterler yerel teğet açısına
  göre seçilir. `dinliyor` akar, `duraklatıldı` yavaşlar, `bekliyor` kolları söndürür; kaydırma
  ScrollTrigger ile ekstra büker. `prefers-reduced-motion` altında tüm tuvaller sabittir.
- Tuvaller `IntersectionObserver` ile görünürken çalışır, DPR'ye göre ölçeklenir.
- Olnoz kaynak kodu şu an özel depodadır; kurulum iki adımdır:
  `cargo run -p olnoz-cli -- setup`, ardından `olnoz`.
- Lenis `anchors: true` ile çapalara yumuşak atlar; bölümlerdeki `scroll-mt-*` değerleri sabit
  gezinme çubuğunun altında kalmamalarını sağlar.
- TypeScript 7 `baseUrl` seçeneğini kaldırdığı için `@/*` alias'ı yalnızca `paths` ile tanımlıdır.
