import { useEffect, useRef } from 'react'

const smoothstep = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}

/**
 * Hero arka planı: krem zemin üzerinde sağdan sola akan, başlığın arkasında
 * sönümlenen noktalı şeritler. Hafifçe nefes alır; reduced-motion'da sabittir.
 */
export function DotWave({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let w = 0
    let h = 0
    let raf = 0
    let alive = true
    let inView = true
    const t0 = performance.now()

    const draw = (now: number) => {
      if (!w || !h) return
      ctx.clearRect(0, 0, w, h)
      const t = reduced ? 0 : (now - t0) * 0.000065
      const LINES = w < 640 ? 20 : 30
      const step = w < 640 ? 6 : 7.5

      const mask = (s: number) => {
        const left = smoothstep(0.0, 0.045, s) * (1 - smoothstep(0.19, 0.335, s))
        const right = smoothstep(0.665, 0.81, s) * (1 - smoothstep(0.982, 1.0, s))
        return Math.max(left, right)
      }

      for (let k = 0; k < LINES; k++) {
        const u = (k / (LINES - 1)) * 2 - 1
        const lineA = 0.2 + 0.55 * Math.pow(1 - Math.abs(u), 0.8)
        for (let x = 0; x <= w; x += step) {
          const s = x / w
          const m = mask(s)
          if (m <= 0.01) continue
          const yc =
            h *
            (0.3 +
              0.072 * Math.sin(s * 5.4 + 0.5 + t) +
              0.038 * Math.sin(s * 9.7 - 0.6 - t * 1.4))
          const spread =
            h * (0.112 + 0.04 * Math.sin(s * 3.2 + 1.1 + t * 1.5))
          const twist = 1 + 0.24 * Math.sin(s * 4.2 + u * 1.5 + 0.4)
          const braid = h * 0.012 * Math.sin(s * 8.5 + k * 0.24 + t * 2.1)
          const y = yc + spread * u * twist + braid

          const raw = Math.sin(k * 127.13 + x * 3.377) * 43758.5453
          const rnd = raw - Math.floor(raw)
          if (rnd < 0.15) continue

          const rust = rnd > 0.975
          const base = Math.min(0.7, lineA * m * (0.55 + 0.45 * rnd))
          const size = rust ? 1.7 : 1.1 + (1 - Math.abs(u)) * 0.5
          ctx.fillStyle = rust
            ? `rgba(198,90,50,${Math.min(0.85, base * 2).toFixed(3)})`
            : `rgba(26,25,22,${base.toFixed(3)})`
          ctx.fillRect(x - size / 2, y - size / 2, size, size)
        }
      }
    }

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = Math.max(1, rect.width)
      h = Math.max(1, rect.height)
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      if (reduced) draw(t0)
    }

    const loop = (now: number) => {
      if (!alive) return
      if (inView) draw(now)
      raf = requestAnimationFrame(loop)
    }

    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting
      },
      { rootMargin: '120px' },
    )
    io.observe(canvas)

    resize()
    if (!reduced) raf = requestAnimationFrame(loop)

    return () => {
      alive = false
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
    }
  }, [])

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className={className}
      style={{ display: 'block' }}
    />
  )
}
