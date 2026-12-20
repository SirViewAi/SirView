import { useEffect, useRef } from 'react'

export type DotWaveVariant = 'hero' | 'flow'

interface RibbonSpec {
  /** Dikey merkez (0..1 arası tuval yüksekliği oranı) */
  yCenter: number
  /** Çapraz eğim (-/+ yükseklik oranı, soldan sağa) */
  slope: number
  /** Şerit genişliği (tuval yüksekliği oranı) */
  spread: number
  /** Dalga genliği (tuval yüksekliği oranı) */
  amp: number
  /** Paralel nokta çizgisi sayısı */
  lines: number
  /** Hız çarpanı ve yönü */
  speed: number
  /** Başlangıç fazı */
  phase: number
  /** Orta alanda hafif okunabilirlik yumuşatması (0 = yumuşatma yok, 1 = belirgin) */
  centerSoftness: number
}

const VARIANT_RIBBONS: Record<DotWaveVariant, RibbonSpec[]> = {
  hero: [
    {
      yCenter: 0.25,
      slope: -0.09,
      spread: 0.14,
      amp: 0.068,
      lines: 26,
      speed: 1.0,
      phase: 0.3,
      centerSoftness: 0.48,
    },
    {
      yCenter: 0.78,
      slope: 0.08,
      spread: 0.125,
      amp: 0.055,
      lines: 22,
      speed: -0.82,
      phase: 2.4,
      centerSoftness: 0.15,
    },
  ],
  flow: [
    {
      yCenter: 0.16,
      slope: -0.075,
      spread: 0.115,
      amp: 0.048,
      lines: 22,
      speed: 0.92,
      phase: 1.2,
      centerSoftness: 0.2,
    },
    {
      yCenter: 0.84,
      slope: 0.07,
      spread: 0.12,
      amp: 0.052,
      lines: 24,
      speed: -0.88,
      phase: 3.7,
      centerSoftness: 0.15,
    },
  ],
}

const INK_BUCKET_COUNT = 12
const RUST_BUCKET_COUNT = 6

const INK_COLORS: readonly string[] = Array.from(
  { length: INK_BUCKET_COUNT },
  (_, i) => {
    const a = 0.04 + (i / (INK_BUCKET_COUNT - 1)) * 0.8
    return `rgba(22,21,18,${a.toFixed(3)})`
  },
)

const RUST_COLORS: readonly string[] = Array.from(
  { length: RUST_BUCKET_COUNT },
  (_, i) => {
    const a = 0.12 + (i / (RUST_BUCKET_COUNT - 1)) * 0.83
    return `rgba(198,84,42,${a.toFixed(3)})`
  },
)

interface RibbonCache {
  lines: number
  lineUs: Float32Array
  lineAlphas: Float32Array
}

const smoothstep = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}

/**
 * Krem/beyaz zeminlerde sakin, ağırbaşlı ritimle akan belirgin nokta-dalga dokusu.
 * Yatayda kesintisiz akar; terracotta kıvılcımları ve örgü dalgaları yumuşakça nefes alır.
 * Reduced-motion tercihinde sabit yüksek kontrastlı kare çizer.
 */
export function DotWave({
  className,
  variant = 'hero',
}: {
  className?: string
  variant?: DotWaveVariant
}) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const ribbons = VARIANT_RIBBONS[variant]
    const inkBuckets: number[][] = Array.from({ length: INK_BUCKET_COUNT }, () => [])
    const rustBuckets: number[][] = Array.from({ length: RUST_BUCKET_COUNT }, () => [])

    let w = 0
    let h = 0
    let raf = 0
    let alive = true
    let inView = true
    let pageVisible = !document.hidden
    let lastDraw = -Infinity
    let ribbonCache: RibbonCache[] = []
    const t0 = performance.now()

    const draw = (now: number) => {
      if (!w || !h || ribbonCache.length === 0) return
      ctx.clearRect(0, 0, w, h)

      for (let b = 0; b < INK_BUCKET_COUNT; b++) inkBuckets[b].length = 0
      for (let b = 0; b < RUST_BUCKET_COUNT; b++) rustBuckets[b].length = 0

      // Sakin, akıcı ve göz yormayan süzülme hızı
      const t = reduced ? 0 : (now - t0) * 0.00018
      const step = w < 640 ? 7.5 : 8.5

      for (let r = 0; r < ribbons.length; r++) {
        const rib = ribbons[r]
        const { lines, lineUs, lineAlphas } = ribbonCache[r]
        const tr = t * rib.speed + rib.phase

        // X boyunca sütun bazlı hesap (yüksek FPS için dış döngüde)
        for (let x = 0; x <= w; x += step) {
          const s = x / w

          // Kenar yumuşatması + isteğe bağlı orta başlık koruması (şerit kesintisiz akar)
          const edgeFade =
            smoothstep(0.0, 0.045, s) * (1 - smoothstep(0.955, 1.0, s))
          const centerDip =
            1 -
            rib.centerSoftness *
              Math.exp(-Math.pow((s - 0.5) / 0.22, 2))
          const mask = edgeFade * centerDip
          if (mask <= 0.03) continue

          // Yavaş ilerleyen ana dalga + ikinci harmonik
          const yc =
            h *
            (rib.yCenter +
              rib.slope * (s - 0.5) +
              rib.amp * Math.sin(s * 4.8 - tr * 1.1) +
              rib.amp * 0.52 * Math.sin(s * 8.9 + tr * 1.35 + r))

          const spread =
            h *
            rib.spread *
            (0.86 + 0.34 * Math.sin(s * 3.4 - tr * 0.85 + r * 1.3))

          // Şerit boyunca usulca kayan ışık nefesi
          const flowWave = 0.8 + 0.2 * Math.sin(s * 9.5 - tr * 1.5)
          const colIdx = Math.round(x / step)

          for (let k = 0; k < lines; k++) {
            const u = lineUs[k]
            const twist = 1 + 0.26 * Math.sin(s * 4.4 + u * 1.65 - tr * 0.9)
            const braid =
              h * 0.014 * Math.sin(s * 9.2 + k * 0.28 - tr * 1.45)
            const y = yc + spread * u * twist + braid
            if (y < -6 || y > h + 6) continue

            // Deterministik nokta dokusu
            const raw = Math.sin(k * 127.13 + colIdx * 19.37 + r * 53.7) * 43758.5453
            const rnd = raw - Math.floor(raw)
            if (rnd < 0.1) continue

            // Şerit boyunca sakin gezinen terracotta vurgu noktaları
            const pulse =
              0.5 + 0.5 * Math.sin(s * 11.0 - tr * 1.6 + k * 0.55 + r)
            const isRust = rnd > 0.945 || (rnd > 0.91 && pulse > 0.88)

            const alpha = Math.min(
              0.84,
              lineAlphas[k] * mask * flowWave * (0.58 + 0.42 * rnd),
            )
            const size = isRust
              ? 2.25 + pulse * 0.65
              : 1.45 + (1 - Math.abs(u)) * 0.75
            const half = size * 0.5

            if (isRust) {
              const rustAlpha = Math.min(0.95, alpha * 1.65)
              const bucket = Math.min(
                RUST_BUCKET_COUNT - 1,
                Math.max(0, Math.round(((rustAlpha - 0.12) / 0.83) * (RUST_BUCKET_COUNT - 1))),
              )
              rustBuckets[bucket].push(x - half, y - half, size)
            } else {
              const bucket = Math.min(
                INK_BUCKET_COUNT - 1,
                Math.max(0, Math.round(((alpha - 0.04) / 0.8) * (INK_BUCKET_COUNT - 1))),
              )
              inkBuckets[bucket].push(x - half, y - half, size)
            }
          }
        }
      }

      for (let b = 0; b < INK_BUCKET_COUNT; b++) {
        const pts = inkBuckets[b]
        if (pts.length === 0) continue
        ctx.fillStyle = INK_COLORS[b]
        ctx.beginPath()
        for (let i = 0; i < pts.length; i += 3) {
          const s = pts[i + 2]
          ctx.rect(pts[i], pts[i + 1], s, s)
        }
        ctx.fill()
      }

      for (let b = 0; b < RUST_BUCKET_COUNT; b++) {
        const pts = rustBuckets[b]
        if (pts.length === 0) continue
        ctx.fillStyle = RUST_COLORS[b]
        ctx.beginPath()
        for (let i = 0; i < pts.length; i += 3) {
          const s = pts[i + 2]
          ctx.rect(pts[i], pts[i + 1], s, s)
        }
        ctx.fill()
      }
    }

    const stopLoop = () => {
      if (raf !== 0) {
        cancelAnimationFrame(raf)
        raf = 0
      }
    }

    const loop = (now: number) => {
      raf = 0
      if (!alive || reduced || !inView || !pageVisible) return
      if (now - lastDraw >= 32) {
        lastDraw = now
        draw(now)
      }
      raf = requestAnimationFrame(loop)
    }

    const startLoop = () => {
      if (!alive || reduced || !inView || !pageVisible || raf !== 0) return
      raf = requestAnimationFrame(loop)
    }

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      w = Math.max(1, rect.width)
      h = Math.max(1, rect.height)
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const mobileScale = w < 640 ? 0.72 : 1
      ribbonCache = ribbons.map((rib) => {
        const lines = Math.max(14, Math.round(rib.lines * mobileScale))
        const lineUs = new Float32Array(lines)
        const lineAlphas = new Float32Array(lines)
        for (let k = 0; k < lines; k++) {
          const u = (k / (lines - 1)) * 2 - 1
          lineUs[k] = u
          lineAlphas[k] = 0.32 + 0.68 * Math.pow(1 - Math.abs(u), 0.7)
        }
        return { lines, lineUs, lineAlphas }
      })

      if (reduced) {
        draw(t0)
      } else if (inView && pageVisible) {
        const now = performance.now()
        lastDraw = now
        draw(now)
      }
    }

    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting
        if (inView) {
          startLoop()
        } else {
          stopLoop()
        }
      },
      { rootMargin: '160px' },
    )
    io.observe(canvas)

    const onVisibilityChange = () => {
      pageVisible = !document.hidden
      if (pageVisible) {
        startLoop()
      } else {
        stopLoop()
      }
    }
    document.addEventListener('visibilitychange', onVisibilityChange)

    resize()
    startLoop()

    return () => {
      alive = false
      stopLoop()
      ro.disconnect()
      io.disconnect()
      document.removeEventListener('visibilitychange', onVisibilityChange)
    }
  }, [variant])

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      data-testid={`dot-wave-${variant}`}
      className={className}
      style={{ display: 'block', contain: 'layout paint' }}
    />
  )
}
