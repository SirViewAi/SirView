# SirView

SirView AI Engineering Collective'in sitesi ve amiral gemisi ürünü **Olnoz**'un tanıtım sayfası.

**Olnoz**, SirView'ın Rust ile yazılmış terminal-native CLI kodlama ajanıdır (v0.4.2, Apache-2.0):
görsel akış orkestratörü (`/orkestrator`), yerel SQLite belleği ve sesli kabuk (`/talk`) tek bir
TUI içinde çalışır.

## Sayfa

Sayfanın tek görsel malzemesi 720 terminal hücresidir: aynı hücreler kaydırdıkça sayfa kenarındaki
hattan akıp her bölümde yeni bir figüre dönüşür. Kaydırma yalnızca hedefi belirler; hücrelerin hızı
sınırlıdır.

| Bölüm | Hücre figürü | İçerik |
| --- | --- | --- |
| Hero | `olnoz` ya da isteme yazılan metin | Canlı istem (`/orkestrator`, `/talk`, `/help`), kurulum komutu, gerçek oturum videosu |
| `#akis` | Üç paralel ajan grubu | Flow Orkestratörü kaydı, Sessiz Kabuk, Yerel Bellek |
| `#ses` | Ses spektrumu | Sesli mod kontrol çubuğu; isteğe bağlı mikrofon (ses sekmeden çıkmaz) |
| `#olnoz` / `#kur` | `>_`, kopyalayınca onay işareti | Kurulum adımları ve slash komut dizini |
| `#atolye` | Model dosyası, bir hücre 32 MiB | Kuantizasyon karşılaştırması (F16, Q8_0, Q4_K_M, Q2_K) ve kolektifin işleri |
| Alt bilgi | `sirview` | Bağlantılar |

## Stack

| Araç | Rol |
| --- | --- |
| [Vite](https://vite.dev) 8 + React 19 + TypeScript 7 | Geliştirme sunucusu, build ve tip güvenliği |
| [motion](https://motion.dev) | Menü ve komut dizini geçişleri |
| [GSAP](https://gsap.com) + ScrollTrigger | Üst çubuğun aktif bölüm ve koyu/açık tema takibi (ScrollTrigger) |
| [Lenis](https://lenis.darkroom.engineering) | Yumuşak kaydırma; GSAP ticker'ı ile tek raf döngüsü, çapa kaydırması |
| [Tailwind CSS](https://tailwindcss.com) v4 | Utility-first stiller (`@tailwindcss/vite`) |
| [shadcn/ui](https://ui.shadcn.com) (radix-nova) | `Button` |
| [MUI](https://mui.com/material-ui/) | `Dialog`, `Drawer`, `Tooltip`, `Snackbar` + Emotion tema sağlayıcısı |
| [lucide-react](https://lucide.dev) | SVG ikon seti |

## Başlangıç

```bash
npm install
npm run dev      # geliştirme sunucusu
npm run build    # tsc -b && vite build
npm run preview  # üretim çıktısını önizle
npm run lint     # oxlint
node --test src/lib/*.test.ts
```

## Yapı

```
public/media/                 # Gerçek Olnoz PTY kaydından video + ekran görüntüleri
src/
├── App.tsx                   # Bölüm sırası + hücre tuvali
├── main.tsx                  # ThemeProvider + CssBaseline + SmoothScroll + fontlar
├── theme.ts                  # MUI teması (kâğıt / sinyal turuncusu / Geist)
├── index.css                 # Tailwind v4, tema token'ları, başlık ölçeği
├── lib/
│   ├── cells.ts              # Hücre alfabesi, figürler, yolculuk aralıkları (testli)
│   ├── voice.ts              # Örnek konuşma ritmi ve mikrofon spektrumu
│   ├── i18n.tsx              # 10 dil
│   ├── catalog.ts            # Slash komutları, atölye ayrıntıları
│   └── content.ts            # Bağlantılar, sürüm, kurulum komutu
└── components/
    ├── CellField.tsx         # Tek tuval (CellField) ve sahne yer tutucusu (CellStage)
    ├── CellPrompt.tsx        # Hero'nun canlı istemi
    ├── Hero / FeatureCards / VoiceSection / CliSection / AtolyeSection / SiteFooter
    └── ui/                   # shadcn bileşenleri
```

## Notlar

- Tüm görseller gerçek Olnoz çalıştırmalarından alınmıştır; sahte ekran görüntüsü yoktur.
  Video, 150×42 PTY oturumunun xterm.js ile yeniden oynatılıp yakalanmasıyla üretilmiştir.
- Yeni bir figür eklemek için `cells.ts` içinde bir `Figure` üretip `CellStage`'e verin; sıralama
  ve yolculuk sayfadaki konumdan hesaplanır.
- Tuval yalnızca bir şey değiştiğinde çizer. `prefers-reduced-motion` altında her figür yerinde ve
  durağandır.
- Model dosya boyutları llama.cpp `tools/quantize/README.md` tablosundan alınmıştır (Llama 3.1 8B).
- Olnoz kaynak kodu şu an özel depodadır; kurulum iki adımdır:
  `cargo run -p olnoz-cli -- setup`, ardından `olnoz`.
- Lenis `anchors: true` ile çapalara yumuşak atlar; bölümlerdeki `scroll-mt-*` değerleri sabit
  gezinme çubuğunun altında kalmamalarını sağlar.
- TypeScript 7 `baseUrl` seçeneğini kaldırdığı için `@/*` alias'ı yalnızca `paths` ile tanımlıdır.
