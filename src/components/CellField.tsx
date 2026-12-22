import { useEffect, useLayoutEffect, useRef, type ReactNode } from 'react'
import { CELL_COUNT, travelLegs, type Cell, type Figure, type Leg } from '@/lib/cells'
import { cn } from '@/lib/utils'
import { micActive } from '@/lib/voice'

/* Sahne kaydı: CellStage bileşenleri yer açar, CellField hepsini tek tuvale çizer. */

interface Stage {
  el: HTMLElement
  figure: Figure
  cells: Cell[]
  /** Hücre başına yumuşatılmış x, y, boyut (sahne koordinatı) */
  cur: Float32Array
  hot: Uint8Array
  primed: boolean
  left: number
  top: number
  w: number
  h: number
  settled: number
}

const stages = new Set<Stage>()
let wake: () => void = () => {}
let remeasure: () => void = () => {}

function placeStage(stage: Stage) {
  stage.cells = stage.w > 0 && stage.h > 0 ? stage.figure.place(stage.w, stage.h) : []
}

/** Hücrelerin bir figüre dönüştüğü yer. Boyutu CSS'ten gelir, çizimi CellField yapar. */
export function CellStage({
  figure,
  label,
  className,
  children,
}: {
  figure: Figure
  /** Verilmezse sahne dekoratif sayılır. */
  label?: string
  className?: string
  children?: ReactNode
}) {
  const ref = useRef<HTMLDivElement>(null)
  const stageRef = useRef<Stage | null>(null)
  const figureRef = useRef(figure)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const stage: Stage = {
      el,
      figure: figureRef.current,
      cells: [],
      cur: new Float32Array(CELL_COUNT * 3),
      hot: new Uint8Array(CELL_COUNT),
      primed: false,
      left: 0,
      top: 0,
      w: 0,
      h: 0,
      settled: -1,
    }
    stageRef.current = stage
    stages.add(stage)
    remeasure()
    return () => {
      stages.delete(stage)
      stageRef.current = null
    }
  }, [])

  useEffect(() => {
    figureRef.current = figure
    const stage = stageRef.current
    if (!stage || stage.figure === figure) return
    stage.figure = figure
    placeStage(stage)
    wake()
  }, [figure])

  return (
    <div
      ref={ref}
      dir="ltr"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={cn('relative', className)}
    >
      {children}
    </div>
  )
}

const INK = '#101210'
const PAPER = '#f1f2ee'
const HOT = '#ff5a14'

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v)
const ease = (v: number) => {
  const t = clamp01(v)
  return t * t * (3 - 2 * t)
}
const mix = (a: number, b: number, t: number) => a + (b - a) * t

/**
 * Aynı 720 hücreyi sahneden sahneye taşır. Yolculuk sağ kenardaki dar hattan geçer;
 * metnin üstünden geçmez. Yalnızca bir şey değiştiğinde kare çizer.
 */
export function CellField() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const root = canvas?.parentElement
    const ctx = canvas?.getContext('2d')
    if (!canvas || !root || !ctx) return

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const coarse = window.matchMedia('(pointer: coarse)').matches

    const heat = new Float32Array(CELL_COUNT)
    const live = { s: 0, hot: false }
    const pointer = { x: -1e5, y: -1e5 }

    let order: Stage[] = []
    let legs: Leg[] = []
    let dark: { top: number; bottom: number }[] = []
    let vw = 0
    let vh = 0
    let overscan = 0
    let dpr = 1
    let canvasH = 0
    let docH = 0
    let busX = 0
    let busSize = 5
    let lanes = 3
    let raf = 0
    let last = performance.now()
    let urgent = true
    let easing = false
    let born = 0

    const measure = () => {
      const width = root.clientWidth
      const height = window.innerHeight
      docH = root.offsetHeight
      const scroll = window.scrollY

      // Mobil adres çubuğu açılıp kapanınca tuvali yeniden ayırma
      if (width !== vw || Math.abs(height - vh) > 130) {
        vw = width
        vh = height
        overscan = coarse ? Math.round(vh * 0.35) : 0
        canvasH = Math.min(docH, vh + overscan * 2)
        dpr = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(7e6 / (vw * canvasH)))
        canvas.width = Math.round(vw * dpr)
        canvas.height = Math.round(canvasH * dpr)
        canvas.style.width = `${vw}px`
        canvas.style.height = `${canvasH}px`
      }

      const gutter = Math.max(16, (vw - 1232) / 2)
      const wide = gutter >= 40
      lanes = wide ? 3 : 1
      busSize = wide ? 5 : 3
      busX = vw - (wide ? Math.min(gutter / 2, 56) : 6)

      const rootTop = root.getBoundingClientRect().top + scroll
      order = [...stages]
      for (const stage of order) {
        const rect = stage.el.getBoundingClientRect()
        stage.left = rect.left
        stage.top = rect.top + scroll - rootTop
        if (rect.width !== stage.w || rect.height !== stage.h) {
          stage.w = rect.width
          stage.h = rect.height
          stage.primed = false
          placeStage(stage)
        }
      }
      order.sort((a, b) => a.top - b.top)
      legs = travelLegs(
        order.map((s) => s.top + s.h / 2),
        vh,
        docH - vh,
      )
      dark = [...root.querySelectorAll<HTMLElement>('[data-dark]')].map((el) => {
        const rect = el.getBoundingClientRect()
        return { top: rect.top + scroll - rootTop, bottom: rect.bottom + scroll - rootTop }
      })
      urgent = true
      schedule()
    }

    /** Sahnenin hücrelerini hedefe yaklaştırır; hâlâ hareket varsa true döner. */
    const advance = (stage: Stage, dt: number, t: number) => {
      const { cells, cur, hot, figure } = stage
      if (cells.length === 0) return false
      const rate = figure.rate ?? 11
      let moving = false
      for (let i = 0; i < CELL_COUNT; i++) {
        const cell = cells[Math.floor((i * cells.length) / CELL_COUNT)]
        live.s = cell.s
        live.hot = cell.hot
        figure.live?.(cell, t, live)
        hot[i] = live.hot ? 1 : 0

        const j = i * 3
        const k = stage.primed ? 1 - Math.exp(-dt * rate * (0.65 + ((i * 37) % 61) / 87)) : 1
        const dx = cell.x - cur[j]
        const dy = cell.y - cur[j + 1]
        const ds = live.s - cur[j + 2]
        cur[j] += dx * k
        cur[j + 1] += dy * k
        cur[j + 2] += ds * k
        if (!moving && Math.abs(dx) + Math.abs(dy) + Math.abs(ds) > 0.15) moving = true
      }
      stage.primed = true
      return moving
    }

    const settle = (stage: Stage, value: number) => {
      const rounded = Math.round(value * 20) / 20
      if (rounded === stage.settled) return
      stage.settled = rounded
      stage.el.style.setProperty('--settled', String(rounded))
    }

    let fill = ''
    const paint = (x: number, y: number, s: number, isHot: boolean, top: number, snap: boolean) => {
      if (s < 0.4 || y + s < top || y - s > top + canvasH) return
      const color = isHot ? HOT : dark.some((d) => y >= d.top && y < d.bottom) ? PAPER : INK
      if (color !== fill) {
        fill = color
        ctx.fillStyle = color
      }
      const size = s > 6 ? s - Math.max(1, s * 0.1) : s
      let px = x - size / 2
      let py = y - size / 2 - top
      if (snap) {
        px = Math.round(px * dpr) / dpr
        py = Math.round(py * dpr) / dpr
      }
      ctx.fillRect(px, py, size, size)
    }

    const frame = (now: number) => {
      raf = 0
      // Kullanıcı hareketi ekran hızında; figür dönüşümü 60, sakin döngüler 30 kare/sn
      if (!urgent && now - last < (easing ? 15 : 30)) {
        schedule()
        return
      }
      const dt = Math.min(0.06, (now - last) / 1000)
      const t = now / 1000
      last = now
      urgent = false

      const scroll = Math.max(0, window.scrollY)
      const top = Math.max(0, Math.min(docH - canvasH, scroll - overscan))
      canvas.style.transform = `translate3d(0, ${top}px, 0)`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, vw, canvasH)
      fill = ''
      if (order.length === 0) return

      if (motion.matches) {
        // Azaltılmış hareket: her sahne yerinde ve durağan; açık mikrofon kullanıcı isteğidir.
        let listening = false
        for (const stage of order) {
          settle(stage, 1)
          if (stage.top > top + canvasH || stage.top + stage.h < top) continue
          for (const cell of stage.cells) {
            live.s = cell.s
            live.hot = cell.hot
            stage.figure.live?.(cell, micActive() ? t : 0.5, live)
            paint(stage.left + cell.x, stage.top + cell.y, live.s, live.hot, top, true)
          }
          if (stage.figure.live && micActive()) listening = true
        }
        if (listening) schedule()
        return
      }

      let k = 0
      while (k < legs.length && scroll >= legs[k].end) k++
      const a = order[k]
      const leg = legs[k]
      const p = leg ? clamp01((scroll - leg.start) / (leg.end - leg.start)) : 0
      const b = p > 0 ? order[k + 1] : undefined

      let moving = advance(a, dt, t)
      if (b) moving = advance(b, dt, t) || moving
      for (const stage of order) {
        settle(stage, stage === a ? 1 - ease(p / 0.12) : stage === b ? ease((p - 0.9) / 0.1) : 0)
      }

      if (born === 0) born = now
      const age = (now - born) / 1000
      if (age < 1.2) moving = true

      for (let i = 0; i < CELL_COUNT; i++) {
        const j = i * 3
        const lead = i / CELL_COUNT

        // Açılış: figür bir kez soldan sağa basılır
        const born01 = age < 1.2 ? clamp01((age - lead * 0.8) / 0.16) : 1
        if (born01 === 0) continue

        let x = a.left + a.cur[j]
        let y = a.top + a.cur[j + 1]
        let s = a.cur[j + 2]
        let isHot = a.hot[i] === 1 || born01 < 1

        if (b) {
          // Sağ kenara yakın hücreler önce yola çıkar
          const e = clamp01(p * 1.6 - (1 - lead) * 0.6)
          if (e > 0) {
            const out = ease(e / 0.26)
            const into = ease((e - 0.74) / 0.26)
            const lane = busX + ((i % lanes) - (lanes - 1) / 2) * (busSize + 3)
            x = mix(mix(x, lane, out), b.left + b.cur[j], into)
            y = mix(y, b.top + b.cur[j + 1], ease((e - 0.14) / 0.72))
            s = mix(mix(s, busSize, out), b.cur[j + 2], into)
            if (out === 1 && into === 0) y = Math.round(y / (busSize + 3)) * (busSize + 3)
            isHot = into > 0.5 ? b.hot[i] === 1 : out > 0.5 ? i % 9 === 0 : isHot
          }
        }

        // İmleç: yaklaşan hücre ısınır ve kenara çekilir
        const dx = x - pointer.x
        const dy = y - scroll - pointer.y
        const reach = Math.max(70, s * 4.5)
        const dist = Math.hypot(dx, dy)
        const target = dist < reach ? 1 - dist / reach : 0
        const gap = target - heat[i]
        if (Math.abs(gap) < 0.004) heat[i] = target
        else {
          heat[i] += gap * (1 - Math.exp(-dt * (gap > 0 ? 26 : 6)))
          moving = true
        }
        if (heat[i] > 0) {
          const push = (heat[i] * s * 0.6) / (dist || 1)
          x += dx * push
          y += dy * push
          if (heat[i] > 0.12) isHot = true
        }

        paint(x, y, s * born01, isHot, top, heat[i] === 0)
      }

      easing = moving
      const visible = (stage: Stage) =>
        stage.top < scroll + vh && stage.top + stage.h > scroll && stage.figure.live
      if (moving || visible(a) || (b && visible(b))) schedule()
    }

    const schedule = () => {
      if (raf === 0) raf = requestAnimationFrame(frame)
    }

    const poke = () => {
      urgent = true
      if (raf === 0) last = Math.max(last, performance.now() - 16)
      schedule()
    }

    const onMove = (e: PointerEvent) => {
      pointer.x = e.clientX
      pointer.y = e.clientY
      poke()
    }
    const onLeave = () => {
      pointer.x = pointer.y = -1e5
      poke()
    }
    const onPointerUp = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') onLeave()
    }

    wake = poke
    remeasure = measure
    const observer = new ResizeObserver(measure)
    observer.observe(root)
    window.addEventListener('resize', measure)
    window.addEventListener('scroll', poke, { passive: true })
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerup', onPointerUp, { passive: true })
    window.addEventListener('pointercancel', onLeave, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    motion.addEventListener('change', poke)
    void document.fonts?.ready.then(measure)
    measure()

    return () => {
      cancelAnimationFrame(raf)
      wake = () => {}
      remeasure = () => {}
      observer.disconnect()
      window.removeEventListener('resize', measure)
      window.removeEventListener('scroll', poke)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onPointerUp)
      window.removeEventListener('pointercancel', onLeave)
      document.documentElement.removeEventListener('pointerleave', onLeave)
      motion.removeEventListener('change', poke)
    }
  }, [])

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute top-0 left-0 z-[1] block"
    />
  )
}

/** Ses kaynağı gibi React dışı değişikliklerden sonra tuvali uyandırır. */
export function wakeCells() {
  wake()
}
