import { useEffect, useRef } from 'react'
import { sampleOceanLight, smoothstep } from '@/lib/oceanField'
import { cn } from '@/lib/utils'

// Pre-computed warm-ink monochrome RGBA buckets (32 steps) for zero per-cell string allocation.
const ALPHA_STEPS = 32
const INK_RGBA: string[] = []
for (let i = 0; i <= ALPHA_STEPS; i++) {
  const a = (i / ALPHA_STEPS).toFixed(3)
  INK_RGBA.push(`rgba(20,20,18,${a})`)
}

function pickBucket(alpha: number): number {
  return Math.max(0, Math.min(ALPHA_STEPS, Math.round(alpha * ALPHA_STEPS)))
}

/**
 * Directional-light sculpted Unicode ocean surface on 2D canvas.
 * Renders a calm, evenly spaced monospace matrix (`·`) where broad rolling
 * wave swells catch angled light (`~`) and peak into crisp specular ridges (`≈`).
 * Pauses offscreen via IntersectionObserver and honors prefers-reduced-motion.
 */
export function OceanWave({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = 0
    let height = 0
    let dpr = 1
    let rafId = 0
    let isVisible = true
    let startTime = performance.now()
    let elapsedAtPause = 0

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    let reduceMotion = motionQuery.matches

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      width = Math.max(1, rect.width)
      height = Math.max(1, rect.height)
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const drawFrame = (t: number) => {
      ctx.clearRect(0, 0, width, height)
      if (width < 2 || height < 2) return

      const compact = width < 640
      // Generous monospace pitch matching crisp gallery-grade ASCII wave typography
      const cellX = compact ? 15 : 19
      const cellY = compact ? 17 : 21
      const fontSize = compact ? 12 : 14

      const cols = Math.ceil(width / cellX)
      const rows = Math.ceil(height / cellY)
      // Aspect-corrected world scale so wave crests keep natural ocean proportions
      const scale = 2.65 / Math.max(360, height)

      ctx.font = `500 ${fontSize}px "IBM Plex Mono", ui-monospace, Menlo, monospace`
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'

      let lastBucket = -1

      for (let row = 0; row < rows; row++) {
        const py = (row + 0.5) * cellY
        const yNorm = py / height
        // Soft top/bottom vignette so the ocean transitions seamlessly across section borders
        const vFade =
          smoothstep(0.0, 0.14, yNorm) * (1 - smoothstep(0.86, 1.0, yNorm))
        if (vFade <= 0.02) continue

        const wy = py * scale

        for (let col = 0; col < cols; col++) {
          const px = (col + 0.5) * cellX
          const xNorm = px / width
          const hFade =
            smoothstep(0.0, 0.06, xNorm) * (1 - smoothstep(0.94, 1.0, xNorm))
          const edgeMask = vFade * hFade
          if (edgeMask <= 0.02) continue

          const wx = px * scale
          const sample = sampleOceanLight(wx, wy, t)
          const alpha = sample.alpha * edgeMask
          if (alpha < 0.03) continue

          const bucket = pickBucket(alpha)
          if (bucket !== lastBucket) {
            ctx.fillStyle = INK_RGBA[bucket]
            lastBucket = bucket
          }
          ctx.fillText(sample.glyph, px, py)
        }
      }
    }

    const stopLoop = () => {
      if (rafId !== 0) {
        cancelAnimationFrame(rafId)
        rafId = 0
      }
    }

    const tick = (now: number) => {
      if (!isVisible || reduceMotion) {
        rafId = 0
        return
      }
      const elapsed = elapsedAtPause + (now - startTime) * 0.001
      drawFrame(elapsed)
      rafId = requestAnimationFrame(tick)
    }

    const startLoop = () => {
      if (reduceMotion) {
        stopLoop()
        drawFrame(1.4)
        return
      }
      if (isVisible && rafId === 0) {
        startTime = performance.now()
        rafId = requestAnimationFrame(tick)
      }
    }

    resize()
    drawFrame(1.4)
    startLoop()

    const ro = new ResizeObserver(() => {
      resize()
      if (reduceMotion || !isVisible) {
        drawFrame(1.4)
      }
    })
    ro.observe(canvas)

    const io = new IntersectionObserver(
      ([entry]) => {
        const nextVisible = entry.isIntersecting
        if (nextVisible === isVisible) return
        if (!nextVisible && rafId !== 0) {
          elapsedAtPause += (performance.now() - startTime) * 0.001
        }
        isVisible = nextVisible
        if (isVisible) {
          startLoop()
        } else {
          stopLoop()
        }
      },
      { threshold: 0.02 },
    )
    io.observe(canvas)

    const onMotionChange = (e: MediaQueryListEvent) => {
      reduceMotion = e.matches
      if (reduceMotion) {
        stopLoop()
        drawFrame(1.4)
      } else {
        startLoop()
      }
    }
    motionQuery.addEventListener('change', onMotionChange)

    return () => {
      stopLoop()
      ro.disconnect()
      io.disconnect()
      motionQuery.removeEventListener('change', onMotionChange)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      data-testid="ocean-wave-canvas"
      aria-hidden="true"
      className={cn(className)}
    />
  )
}
