import { useEffect, useRef } from 'react'
import { cn } from '@/lib/utils'

interface SwellBand {
  /** Vertical anchor as fraction of canvas height (lower ~76%). */
  baseRatio: number
  /** Primary, secondary, tertiary swell amplitudes (CSS px). */
  amp1: number
  amp2: number
  amp3: number
  /** Spatial frequencies (rad / CSS px). */
  freq1: number
  freq2: number
  freq3: number
  /** Phase speeds (rad / s) — positive values drift left-to-right. */
  speed1: number
  speed2: number
  speed3: number
  /** Initial phase offset. */
  phase: number
  /** Vertical body thickness below crest (CSS px). */
  bodyDepth: number
  /** Base ink-slate opacity for this swell band. */
  alpha: number
}

const SWELL_BANDS: readonly SwellBand[] = [
  {
    baseRatio: 0.27,
    amp1: 11,
    amp2: 5,
    amp3: 2.5,
    freq1: 0.0024,
    freq2: 0.0053,
    freq3: 0.0091,
    speed1: 0.24,
    speed2: 0.14,
    speed3: -0.09,
    phase: 0.4,
    bodyDepth: 42,
    alpha: 0.14,
  },
  {
    baseRatio: 0.37,
    amp1: 14,
    amp2: 6,
    amp3: 3,
    freq1: 0.0021,
    freq2: 0.0048,
    freq3: 0.0084,
    speed1: 0.29,
    speed2: -0.15,
    speed3: 0.11,
    phase: 1.6,
    bodyDepth: 52,
    alpha: 0.18,
  },
  {
    baseRatio: 0.48,
    amp1: 16,
    amp2: 7,
    amp3: 3.5,
    freq1: 0.0026,
    freq2: 0.0056,
    freq3: 0.0096,
    speed1: 0.34,
    speed2: 0.18,
    speed3: -0.12,
    phase: 2.8,
    bodyDepth: 62,
    alpha: 0.22,
  },
  {
    baseRatio: 0.59,
    amp1: 18,
    amp2: 8,
    amp3: 4,
    freq1: 0.002,
    freq2: 0.0045,
    freq3: 0.0082,
    speed1: 0.39,
    speed2: -0.19,
    speed3: 0.13,
    phase: 4.1,
    bodyDepth: 70,
    alpha: 0.25,
  },
  {
    baseRatio: 0.71,
    amp1: 19,
    amp2: 8.5,
    amp3: 4,
    freq1: 0.0025,
    freq2: 0.0054,
    freq3: 0.0094,
    speed1: 0.44,
    speed2: 0.21,
    speed3: -0.14,
    phase: 5.3,
    bodyDepth: 76,
    alpha: 0.28,
  },
  {
    baseRatio: 0.83,
    amp1: 16,
    amp2: 7,
    amp3: 3.5,
    freq1: 0.0022,
    freq2: 0.0049,
    freq3: 0.0087,
    speed1: 0.49,
    speed2: -0.23,
    speed3: 0.15,
    phase: 1.1,
    bodyDepth: 74,
    alpha: 0.26,
  },
]

// Ink-slate (#1c313d) and muted-rust (#c65a32) pre-computed RGBA buckets (24 steps).
const ALPHA_STEPS = 24
const SLATE_RGBA: string[] = []
const RUST_RGBA: string[] = []
for (let i = 0; i <= ALPHA_STEPS; i++) {
  const a = (i / ALPHA_STEPS).toFixed(3)
  SLATE_RGBA.push(`rgba(28,49,61,${a})`)
  RUST_RGBA.push(`rgba(198,90,50,${a})`)
}

const CREST_GLYPHS = ['≈', '~', '∼', '˜', '·', '˙', '°'] as const
const BODY_HIGH_GLYPHS = ['≈', '~', '∼', '='] as const
const BODY_MID_GLYPHS = ['~', '∼', '=', '-', '─'] as const
const BODY_LOW_GLYPHS = ['-', '─', '·', ':'] as const
const FLOOR_GLYPHS = ['░', '.', '·', ':'] as const

const smoothstep = (edge0: number, edge1: number, x: number): number => {
  const t = Math.min(1, Math.max(0, (x - edge0) / (edge1 - edge0)))
  return t * t * (3 - 2 * t)
}

/** Deterministic cell hash in [0, 1). */
const hash2 = (x: number, y: number): number => {
  const v = Math.sin(x * 127.13 + y * 311.7) * 43758.5453
  return v - Math.floor(v)
}

function sampleSwellY(band: SwellBand, x: number, height: number, t: number): number {
  const baseY = height * band.baseRatio
  // Subtract time phase so crests drift calmly left-to-right.
  return (
    baseY +
    Math.sin(x * band.freq1 - t * band.speed1 + band.phase) * band.amp1 +
    Math.sin(x * band.freq2 - t * band.speed2 + band.phase * 1.37) * band.amp2 +
    Math.sin(x * band.freq3 - t * band.speed3 + band.phase * 0.73) * band.amp3
  )
}

function pickBucket(alpha: number): number {
  return Math.max(0, Math.min(ALPHA_STEPS, Math.round(alpha * ALPHA_STEPS)))
}

/**
 * Serene terminal-native ASCII / Unicode ocean wave field on 2D canvas.
 * Matches SirView's AsciiSpiral aesthetic on cream (#f3f1ec) with low-glare
 * ink-slate and rare muted-rust crest glints, pausing offscreen and honoring
 * prefers-reduced-motion.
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
    let swellCache = new Float32Array(0)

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
      const cw = compact ? 9 : 11
      const ch = compact ? 11.5 : 14
      const fontSize = compact ? 10.5 : 12.5

      const cols = Math.ceil(width / cw)
      const rows = Math.ceil(height / ch)
      const bandCount = SWELL_BANDS.length

      const needed = cols * bandCount
      if (swellCache.length < needed) {
        swellCache = new Float32Array(needed)
      }

      for (let col = 0; col < cols; col++) {
        const px = (col + 0.5) * cw
        const offset = col * bandCount
        for (let b = 0; b < bandCount; b++) {
          swellCache[offset + b] = sampleSwellY(SWELL_BANDS[b], px, height, t)
        }
      }

      ctx.font = `500 ${fontSize}px "IBM Plex Mono", ui-monospace, Menlo, monospace`
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'

      const crestHalfBand = ch * 0.58
      const driftTick = Math.floor(t * 1.4)

      for (let row = 0; row < rows; row++) {
        const py = (row + 0.5) * ch
        const yNorm = py / height

        // Keep top ~22% airy and clean behind the headline.
        const topFade = smoothstep(0.18, 0.31, yNorm)
        if (topFade <= 0.01) continue

        // Gentle taper near the very bottom edge.
        const bottomFade = 1 - smoothstep(0.92, 1.0, yNorm) * 0.35
        const verticalMask = topFade * bottomFade

        for (let col = 0; col < cols; col++) {
          const px = (col + 0.5) * cw
          const xNorm = px / width
          const edgeFade = smoothstep(0.0, 0.055, xNorm) * (1 - smoothstep(0.945, 1.0, xNorm))
          const mask = verticalMask * edgeFade
          if (mask <= 0.02) continue

          const offset = col * bandCount
          const rnd = hash2(col, row)
          const shimRnd = hash2(col + driftTick * 0.7, row * 1.3)

          let isCrest = false
          let crestAlpha = 0
          let isRustPeak = false
          let bodyDensity = 0
          let bodyAlpha = 0

          for (let b = 0; b < bandCount; b++) {
            const band = SWELL_BANDS[b]
            const crestY = swellCache[offset + b]
            const dist = py - crestY

            if (Math.abs(dist) <= crestHalfBand) {
              isCrest = true
              const centerWeight = 1 - Math.abs(dist) / crestHalfBand
              const peakFactor = smoothstep(
                band.baseRatio * height - band.amp1 * 0.45,
                band.baseRatio * height - band.amp1 * 1.05,
                crestY,
              )
              crestAlpha = Math.max(crestAlpha, band.alpha * (0.85 + 0.3 * centerWeight))
              if (peakFactor > 0.35 && rnd > 0.87 && shimRnd > 0.45) {
                isRustPeak = true
              }
            } else if (dist > crestHalfBand && dist <= band.bodyDepth) {
              const depthRatio = 1 - dist / band.bodyDepth
              const localDensity = depthRatio * (0.72 + 0.28 * Math.sin(px * 0.015 - t * 0.6 + b))
              if (localDensity > bodyDensity) {
                bodyDensity = localDensity
                bodyAlpha = band.alpha * (0.34 + 0.48 * depthRatio)
              }
            }
          }

          if (isCrest) {
            if (isRustPeak) {
              const alpha = Math.min(0.36, Math.max(0.18, (crestAlpha + 0.08) * mask))
              const glyph = rnd > 0.94 ? '°' : rnd > 0.9 ? '˙' : '≈'
              ctx.fillStyle = RUST_RGBA[pickBucket(alpha)]
              ctx.fillText(glyph, px, py)
            } else {
              // Sparse gentle openings along crest so it reads as calm ASCII water.
              if (rnd < 0.08) continue
              const alpha = Math.min(0.32, Math.max(0.1, crestAlpha * mask))
              const glyphIdx = Math.min(
                CREST_GLYPHS.length - 1,
                Math.floor(((rnd - 0.08) / 0.92 + shimRnd * 0.15) * CREST_GLYPHS.length) %
                  CREST_GLYPHS.length,
              )
              ctx.fillStyle = SLATE_RGBA[pickBucket(alpha)]
              ctx.fillText(CREST_GLYPHS[glyphIdx], px, py)
            }
            continue
          }

          if (bodyDensity > 0.12) {
            // Leave breathing room between glyphs so text above remains effortless to read.
            const keepThreshold = 0.26 + bodyDensity * 0.46
            if (rnd > keepThreshold) continue

            const alpha = Math.min(0.24, Math.max(0.08, bodyAlpha * mask))
            let glyph: string
            if (bodyDensity > 0.62) {
              glyph = BODY_HIGH_GLYPHS[Math.floor(shimRnd * BODY_HIGH_GLYPHS.length)]
            } else if (bodyDensity > 0.34) {
              glyph = BODY_MID_GLYPHS[Math.floor(shimRnd * BODY_MID_GLYPHS.length)]
            } else {
              glyph = BODY_LOW_GLYPHS[Math.floor(shimRnd * BODY_LOW_GLYPHS.length)]
            }
            ctx.fillStyle = SLATE_RGBA[pickBucket(alpha)]
            ctx.fillText(glyph, px, py)
            continue
          }

          // Deep gentle floor / trough shimmer at very low alpha (0.04–0.14).
          if (yNorm > 0.26 && rnd < 0.16) {
            const twinkle = 0.5 + 0.5 * Math.sin(t * 0.9 + rnd * 31.4 + col * 0.17)
            const floorAlpha = (0.04 + 0.1 * twinkle * smoothstep(0.26, 0.85, yNorm)) * mask
            if (floorAlpha >= 0.035) {
              const glyph = FLOOR_GLYPHS[Math.floor(shimRnd * FLOOR_GLYPHS.length)]
              ctx.fillStyle = SLATE_RGBA[pickBucket(Math.min(0.14, floorAlpha))]
              ctx.fillText(glyph, px, py)
            }
          }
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
      const elapsed = (now - startTime) * 0.001
      drawFrame(elapsed)
      rafId = requestAnimationFrame(tick)
    }

    const startLoop = () => {
      if (reduceMotion) {
        stopLoop()
        drawFrame(0)
        return
      }
      if (isVisible && rafId === 0) {
        startTime = performance.now()
        rafId = requestAnimationFrame(tick)
      }
    }

    resize()
    drawFrame(0)
    startLoop()

    const ro = new ResizeObserver(() => {
      resize()
      if (reduceMotion || !isVisible) {
        drawFrame(0)
      }
    })
    ro.observe(canvas)

    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting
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
        drawFrame(0)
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

  return <canvas ref={canvasRef} aria-hidden="true" className={cn(className)} />
}
