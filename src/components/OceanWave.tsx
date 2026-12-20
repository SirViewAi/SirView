import { useEffect, useRef } from 'react'
import { sampleOceanLight, smoothstep, type OceanGlyph } from '@/lib/oceanField'
import { cn } from '@/lib/utils'

// Pre-computed warm-ink monochrome RGBA buckets (16 steps) for the sprite atlas.
const ALPHA_BUCKETS = 16
const GLYPHS: readonly OceanGlyph[] = ['·', '~', '≈']
const GLYPH_INDEX: Record<OceanGlyph, number> = {
  '·': 0,
  '~': 1,
  '≈': 2,
}

const INK_RGBA: readonly string[] = Array.from({ length: ALPHA_BUCKETS }, (_, i) => {
  const a = 0.03 + (i / (ALPHA_BUCKETS - 1)) * 0.69
  return `rgba(20,20,18,${a.toFixed(3)})`
})

function pickBucket(alpha: number): number {
  return Math.max(
    0,
    Math.min(ALPHA_BUCKETS - 1, Math.round(((alpha - 0.03) / 0.69) * (ALPHA_BUCKETS - 1))),
  )
}

/**
 * Directional-light sculpted Unicode ocean surface on 2D canvas.
 * Uses a pre-rendered offscreen glyph sprite atlas (16 alpha buckets × 3 glyphs)
 * so every cell blits via drawImage with zero per-frame text shaping.
 * Pauses offscreen, on hidden tabs, and honors prefers-reduced-motion.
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
    let pageVisible = !document.hidden
    let running = false
    let disposed = false
    let startTime = performance.now()
    let elapsedAtPause = 0
    let lastDraw = -Infinity

    let atlasCanvas: HTMLCanvasElement | null = null
    let atlasCompact: boolean | null = null
    let atlasDpr = 0
    let tilePxW = 0
    let tilePxH = 0

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    let reduceMotion = motionQuery.matches

    const ensureAtlas = (compact: boolean) => {
      if (atlasCanvas && atlasCompact === compact && atlasDpr === dpr) return

      const cellX = compact ? 15 : 19
      const cellY = compact ? 17 : 21
      const fontSize = compact ? 12 : 14

      tilePxW = Math.max(1, Math.ceil(cellX * dpr))
      tilePxH = Math.max(1, Math.ceil(cellY * dpr))

      if (!atlasCanvas) atlasCanvas = document.createElement('canvas')
      atlasCanvas.width = ALPHA_BUCKETS * tilePxW
      atlasCanvas.height = GLYPHS.length * tilePxH

      const actx = atlasCanvas.getContext('2d')
      if (!actx) return

      actx.clearRect(0, 0, atlasCanvas.width, atlasCanvas.height)
      actx.font = `500 ${fontSize * dpr}px "IBM Plex Mono", ui-monospace, Menlo, monospace`
      actx.textAlign = 'center'
      actx.textBaseline = 'middle'

      for (let g = 0; g < GLYPHS.length; g++) {
        const glyph = GLYPHS[g]
        const cy = g * tilePxH + tilePxH * 0.5
        for (let b = 0; b < ALPHA_BUCKETS; b++) {
          actx.fillStyle = INK_RGBA[b]
          const cx = b * tilePxW + tilePxW * 0.5
          actx.fillText(glyph, cx, cy)
        }
      }

      atlasCompact = compact
      atlasDpr = dpr
    }

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      width = Math.max(1, rect.width)
      height = Math.max(1, rect.height)
      dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ensureAtlas(width < 640)
    }

    const drawFrame = (t: number) => {
      ctx.clearRect(0, 0, width, height)
      if (width < 2 || height < 2) return

      const compact = width < 640
      const cellX = compact ? 15 : 19
      const cellY = compact ? 17 : 21
      ensureAtlas(compact)
      if (!atlasCanvas) return

      const cols = Math.ceil(width / cellX)
      const rows = Math.ceil(height / cellY)
      // Aspect-corrected world scale so wave crests keep natural ocean proportions
      const scale = 2.65 / Math.max(360, height)

      for (let row = 0; row < rows; row++) {
        const y = row * cellY
        const py = y + cellY * 0.5
        const yNorm = py / height
        // Soft top/bottom vignette so the ocean transitions seamlessly across section borders
        const vFade =
          smoothstep(0.0, 0.14, yNorm) * (1 - smoothstep(0.86, 1.0, yNorm))
        if (vFade <= 0.02) continue

        const wy = py * scale

        for (let col = 0; col < cols; col++) {
          const x = col * cellX
          const px = x + cellX * 0.5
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
          const glyphIdx = GLYPH_INDEX[sample.glyph]
          ctx.drawImage(
            atlasCanvas,
            bucket * tilePxW,
            glyphIdx * tilePxH,
            tilePxW,
            tilePxH,
            x,
            y,
            cellX,
            cellY,
          )
        }
      }
    }

    const stopLoop = () => {
      if (running) {
        elapsedAtPause += (performance.now() - startTime) * 0.001
        running = false
      }
      if (rafId !== 0) {
        cancelAnimationFrame(rafId)
        rafId = 0
      }
    }

    const tick = (now: number) => {
      rafId = 0
      if (!isVisible || !pageVisible || reduceMotion) {
        running = false
        return
      }
      if (now - lastDraw >= 40) {
        lastDraw = now
        const elapsed = elapsedAtPause + (now - startTime) * 0.001
        drawFrame(elapsed)
      }
      rafId = requestAnimationFrame(tick)
    }

    const startLoop = () => {
      if (reduceMotion) {
        stopLoop()
        drawFrame(1.4)
        return
      }
      if (isVisible && pageVisible && !running) {
        running = true
        startTime = performance.now()
        lastDraw = -Infinity
        rafId = requestAnimationFrame(tick)
      }
    }

    resize()
    drawFrame(1.4)
    startLoop()

    if (document.fonts?.ready) {
      void document.fonts.ready.then(() => {
        if (disposed) return
        atlasCompact = null
        ensureAtlas(width < 640)
        if (reduceMotion || !isVisible || !pageVisible) {
          drawFrame(reduceMotion ? 1.4 : elapsedAtPause || 1.4)
        }
      })
    }

    const ro = new ResizeObserver(() => {
      resize()
      if (reduceMotion || !isVisible || !pageVisible) {
        drawFrame(reduceMotion ? 1.4 : elapsedAtPause || 1.4)
      } else {
        const now = performance.now()
        lastDraw = now
        drawFrame(elapsedAtPause + (now - startTime) * 0.001)
      }
    })
    ro.observe(canvas)

    const io = new IntersectionObserver(
      ([entry]) => {
        const nextVisible = entry.isIntersecting
        if (nextVisible === isVisible) return
        isVisible = nextVisible
        if (isVisible && pageVisible) {
          startLoop()
        } else {
          stopLoop()
        }
      },
      { threshold: 0.02 },
    )
    io.observe(canvas)

    const onVisibilityChange = () => {
      pageVisible = !document.hidden
      if (pageVisible && isVisible) {
        startLoop()
      } else {
        stopLoop()
      }
    }
    document.addEventListener('visibilitychange', onVisibilityChange)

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
      disposed = true
      stopLoop()
      ro.disconnect()
      io.disconnect()
      document.removeEventListener('visibilitychange', onVisibilityChange)
      motionQuery.removeEventListener('change', onMotionChange)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      data-testid="ocean-wave-canvas"
      aria-hidden="true"
      className={cn(className)}
      style={{ display: 'block', contain: 'layout paint' }}
    />
  )
}
