import { useEffect, useRef } from 'react'
import { ScrollTrigger } from '@/lib/gsap'

export type VoicePhase = 'listening' | 'paused' | 'stopped'

interface AsciiSpiralProps {
  phase: VoicePhase
  /** Sarmalın dikey açılımı (30–140). */
  amplitude: number
  className?: string
}

const TAU = Math.PI * 2
const ARMS = 3
const TWIST = 3.3

const CREAM: [number, number, number] = [238, 232, 219]
const RUST: [number, number, number] = [226, 112, 63]

// Alfa kovaları: hücre başına string üretmemek için önceden hesaplanır.
const STEPS = 32
const CREAM_RGBA: string[] = []
const RUST_RGBA: string[] = []
for (let i = 0; i <= STEPS; i++) {
  const a = (i / STEPS).toFixed(3)
  CREAM_RGBA.push(`rgba(${CREAM[0]},${CREAM[1]},${CREAM[2]},${a})`)
  RUST_RGBA.push(`rgba(${RUST[0]},${RUST[1]},${RUST[2]},${a})`)
}

const smoothstep = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}

/** Deterministik hücre gürültüsü. */
const hash2 = (x: number, y: number) => {
  const v = Math.sin(x * 127.13 + y * 311.7) * 43758.5453
  return v - Math.floor(v)
}

/**
 * Yerel teğet açısına ve yoğunluğa göre ASCII karakteri seçer:
 * yatay kollar "- ~ =", dikey kollar "| ! :", çaprazlar "\ /" ile çizilir.
 */
function pickGlyph(angleDeg: number, value: number, rnd: number, rust: boolean) {
  const a = ((angleDeg % 180) + 180) % 180
  const horiz = a < 22.5 || a >= 157.5
  const down = a >= 22.5 && a < 67.5
  const vert = a >= 67.5 && a < 112.5

  if (rust) {
    if (horiz) return rnd < 0.55 ? '=' : '-'
    if (down) return rnd < 0.6 ? '\\' : ';'
    if (vert) return rnd < 0.6 ? '|' : ':'
    return rnd < 0.6 ? '/' : ';'
  }
  if (value > 0.68) {
    if (horiz) return rnd < 0.5 ? '=' : rnd < 0.82 ? '#' : '*'
    if (down) return rnd < 0.5 ? '\\' : rnd < 0.82 ? '#' : '+'
    if (vert) return rnd < 0.5 ? '|' : rnd < 0.82 ? '!' : '#'
    return rnd < 0.5 ? '/' : rnd < 0.82 ? '*' : '+'
  }
  if (value > 0.33) {
    if (horiz) return rnd < 0.5 ? '=' : rnd < 0.84 ? '~' : '+'
    if (down) return rnd < 0.62 ? '\\' : rnd < 0.86 ? '+' : ';'
    if (vert) return rnd < 0.62 ? '|' : rnd < 0.86 ? '!' : ':'
    return rnd < 0.62 ? '/' : rnd < 0.86 ? '+' : ';'
  }
  if (value > 0.15) {
    if (horiz) return rnd < 0.5 ? '-' : rnd < 0.85 ? '~' : ':'
    if (down) return rnd < 0.5 ? '\\' : rnd < 0.85 ? ';' : '.'
    if (vert) return rnd < 0.5 ? ':' : rnd < 0.85 ? '|' : '.'
    return rnd < 0.5 ? '/' : rnd < 0.85 ? ';' : '.'
  }
  return rnd < 0.5 ? '.' : rnd < 0.8 ? ',' : "'"
}

const DUST = ['.', ',', "'", '`', ':'] as const

interface PaintState {
  t: number
  rot: number
  pow: number
  open: number
}

function paintSpiral(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  state: PaintState,
) {
  const { t, rot, pow, open } = state
  ctx.clearRect(0, 0, w, h)
  if (w < 2 || h < 2) return

  const compact = w < 640
  const cw = compact ? 9 : 11
  const ch = compact ? 11 : 13.5
  const fontSize = compact ? 11 : 13
  const cols = Math.ceil(w / cw)
  const rows = Math.ceil(h / ch)
  const cx = w * 0.5
  const cy = h * 0.5
  const sx = compact ? 1.18 : w < 1024 ? 1.72 : 2.3
  const sy = (compact ? 0.6 : 0.74) * open
  const R = Math.min((w * 0.63) / sx, (h * 0.48) / sy)
  if (R < 8) return

  const cosR = Math.cos(rot)
  const sinR = Math.sin(rot)
  const k = ARMS / TWIST
  const invR = 1 / R

  ctx.font = `500 ${fontSize}px "IBM Plex Mono", "SF Mono", ui-monospace, Menlo, Monaco, monospace`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'

  for (let row = 0; row < rows; row++) {
    const py = (row + 0.5) * ch
    const dy = py - cy
    for (let col = 0; col < cols; col++) {
      const px = (col + 0.5) * cw
      const dx = px - cx

      // ekran → sarmalın yerel düzlemi (ters döndürme + anizotropik ölçek)
      const lx = (dx * cosR + dy * sinR) / sx
      const ly = (-dx * sinR + dy * cosR) / sy
      const r2 = lx * lx + ly * ly
      const rr2 = r2 * invR * invR
      if (rr2 > 1.09) continue

      const rr = Math.sqrt(rr2)
      const r = rr * R
      const theta = Math.atan2(ly, lx)
      const lnr = Math.log(Math.max(r, R * 0.03) * invR)

      // üç kollu logaritmik sarmal: cos^16 ile ince şeritler
      const phi = ARMS * theta - TWIST * lnr
      const e0 = Math.cos(phi)
      const e1 = Math.cos(phi - TAU / 3)
      const e2 = Math.cos(phi - (2 * TAU) / 3)
      let p0 = 0
      let p1 = 0
      let p2 = 0
      if (e0 > 0) {
        const a = e0 * e0
        const b = a * a
        const c2 = b * b
        p0 = c2 * c2
      }
      if (e1 > 0) {
        const a = e1 * e1
        const b = a * a
        const c2 = b * b
        p1 = c2 * c2
      }
      if (e2 > 0) {
        const a = e2 * e2
        const b = a * a
        const c2 = b * b
        p2 = c2 * c2
      }

      const rnd = hash2(col, row)
      const radial = smoothstep(0.015, 0.18, rr) * (1 - smoothstep(0.68, 1.03, rr))
      const creamArm = Math.max(p0, p1) * radial
      const rustArm = p2 * radial

      // çekirdek: merkezde yoğun krem kütle
      const core = Math.exp(-((rr / 0.17) ** 2)) * (0.5 + 0.5 * rnd)

      let val = 0
      let isRust = false
      if (rustArm * 1.12 > creamArm) {
        val = rustArm * 1.16
        isRust = true
      } else {
        val = creamArm
      }

      // dışa doğru akan enerji dalgası (dinlerken belirgin)
      const wave = 0.84 + 0.16 * Math.sin(rr * 13 - t * 3.4 + theta * 3)
      val = val * wave * pow + core * (0.42 + 0.58 * pow) * (isRust ? 0.3 : 1)

      const shim = Math.floor(t * 2.1 + rnd * 9)
      const rnd2 = hash2(col + shim * 3.17, row + shim * 1.91)

      if (val < 0.03) {
        // kol dışında seyrek toz yıldızları
        if (rnd < 0.06 && rr < 0.97) {
          const twinkle = 0.5 + 0.5 * Math.sin(t * 1.7 + rnd * 47)
          const da = (0.14 + 0.36 * twinkle) * (1 - rr * 0.55) * (0.6 + 0.4 * pow)
          const qi = Math.max(0, Math.min(STEPS, Math.round(da * STEPS)))
          ctx.fillStyle = CREAM_RGBA[qi]
          ctx.fillText(DUST[Math.floor(rnd2 * DUST.length)], px, py)
        }
        continue
      }

      // teğet yönü: yerel (k·r̂ + θ̂), sonra ekrana döndürülüp ölçeklenir
      const invLen = 1 / Math.max(Math.sqrt(r2), 1e-4)
      const cosT = lx * invLen
      const sinT = ly * invLen
      const tx = k * cosT - sinT
      const ty = k * sinT + cosT
      const rx = (tx * cosR - ty * sinR) * sx
      const ry = (tx * sinR + ty * cosR) * sy
      const angleDeg = (Math.atan2(ry, rx) * 180) / Math.PI

      const alpha = Math.min(
        0.95,
        (isRust ? 0.34 + val * 1.08 : 0.1 + val * 1.0) * (0.8 + 0.2 * rnd),
      )
      const qi = Math.max(0, Math.min(STEPS, Math.round(alpha * STEPS)))
      ctx.fillStyle = isRust ? RUST_RGBA[qi] : CREAM_RGBA[qi]
      ctx.fillText(pickGlyph(angleDeg, val, rnd2, isRust), px, py)
    }
  }
}

/**
 * Generatif ASCII sarmal: üç kollu (biri pas turuncusu) logaritmik sarmal,
 * teğet yönüne göre seçilen karakterlerle çizilir. "dinliyor" durumunda akar,
 * "duraklatıldı"da neredeyse donar, "bekliyor"da kollar söner. Kaydırma sarmalı
 * ScrollTrigger ile ekstra büker.
 */
export function AsciiSpiral({ phase, amplitude, className }: AsciiSpiralProps) {
  const ref = useRef<HTMLCanvasElement>(null)
  const propsRef = useRef({ phase, amplitude })
  const redrawRef = useRef<(() => void) | null>(null)

  useEffect(() => {
    propsRef.current = { phase, amplitude }
  })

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
    const scrollRef = { value: 0.5 }

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = Math.max(1, rect.width)
      h = Math.max(1, rect.height)
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    if (reduced) {
      const drawStatic = () => {
        const { phase: ph, amplitude: amp } = propsRef.current
        paintSpiral(ctx, w, h, {
          t: 0.9,
          rot: -0.32,
          pow: ph === 'stopped' ? 0.24 : 1,
          open: 0.55 + (amp / 100) * 0.42,
        })
      }
      redrawRef.current = () => {
        if (!w || !h) return
        drawStatic()
      }
      const ro = new ResizeObserver(() => {
        resize()
        drawStatic()
      })
      ro.observe(canvas)
      resize()
      drawStatic()
      return () => {
        ro.disconnect()
        redrawRef.current = null
      }
    }

    let last = performance.now()
    let t = 0.6
    let spin = 0
    let curPow = 1
    let curSpeed = 1
    let curOpen = 0.55 + (propsRef.current.amplitude / 100) * 0.42
    let first = true

    const loop = (now: number) => {
      if (!alive) return
      raf = requestAnimationFrame(loop)
      if (!inView) {
        last = now
        return
      }
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      const { phase: ph, amplitude: amp } = propsRef.current

      const targetPow = ph === 'stopped' ? 0.2 : ph === 'paused' ? 0.62 : 1
      const targetSpeed = ph === 'listening' ? 1 : ph === 'paused' ? 0.05 : 0.22
      const targetOpen = 0.55 + (amp / 100) * 0.42
      if (first) {
        curPow = targetPow
        curSpeed = targetSpeed
        curOpen = targetOpen
        first = false
      }
      const ease = Math.min(1, dt * 3.4)
      curPow += (targetPow - curPow) * ease
      curSpeed += (targetSpeed - curSpeed) * ease
      curOpen += (targetOpen - curOpen) * ease

      t += dt * curSpeed
      spin += dt * 0.05 * curSpeed
      const rot = -0.32 + spin + (scrollRef.value - 0.5) * 1.1

      paintSpiral(ctx, w, h, { t, rot, pow: curPow, open: curOpen })
    }

    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting
      },
      { rootMargin: '100px' },
    )
    io.observe(canvas)

    const trigger = ScrollTrigger.create({
      trigger: canvas,
      start: 'top bottom',
      end: 'bottom top',
      onUpdate: (self) => {
        scrollRef.value = self.progress
      },
    })

    resize()
    raf = requestAnimationFrame(loop)

    return () => {
      alive = false
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      trigger.kill()
    }
  }, [])

  useEffect(() => {
    redrawRef.current?.()
  }, [phase, amplitude])

  return <canvas ref={ref} aria-hidden="true" className={className} />
}
