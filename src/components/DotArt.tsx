import { useEffect, useRef } from 'react'

type DrawFn = (
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
) => void

const TAU = Math.PI * 2

/** Kart sanatları için ortak tuval döngüsü: dpr, görünürlük ve reduced-motion duyarlı. */
function useArtCanvas(draw: DrawFn) {
  const ref = useRef<HTMLCanvasElement>(null)
  const drawRef = useRef(draw)

  useEffect(() => {
    drawRef.current = draw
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
    const t0 = performance.now()

    const paint = (t: number) => {
      if (!w || !h) return
      ctx.clearRect(0, 0, w, h)
      drawRef.current(ctx, w, h, t)
    }

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = Math.max(1, rect.width)
      h = Math.max(1, rect.height)
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      if (reduced) paint(0.85)
    }

    const loop = (now: number) => {
      if (!alive) return
      if (inView) paint((now - t0) / 1000)
      raf = requestAnimationFrame(loop)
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

    resize()
    if (!reduced) raf = requestAnimationFrame(loop)

    return () => {
      alive = false
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
    }
  }, [])

  return ref
}

/* ------------------------------------------------------------------ */
/* 001 — Flow Orkestratörü: noktalı düğüm grafiği, üzerinde akan jeton */
/* ------------------------------------------------------------------ */

type Pt = { x: number; y: number }

function dotSegment(
  ctx: CanvasRenderingContext2D,
  a: Pt,
  b: Pt,
  style: string,
  radius: number,
  gap = 4.6,
) {
  const dx = b.x - a.x
  const dy = b.y - a.y
  const len = Math.hypot(dx, dy)
  const n = Math.max(1, Math.floor(len / gap))
  ctx.fillStyle = style
  for (let i = 0; i <= n; i++) {
    const u = i / n
    ctx.beginPath()
    ctx.arc(a.x + dx * u, a.y + dy * u, radius, 0, TAU)
    ctx.fill()
  }
}

function pointAlong(points: Pt[], dist: number): Pt {
  let remain = dist
  for (let i = 0; i < points.length - 1; i++) {
    const a = points[i]
    const b = points[i + 1]
    const seg = Math.hypot(b.x - a.x, b.y - a.y)
    if (remain <= seg) {
      const u = seg === 0 ? 0 : remain / seg
      return { x: a.x + (b.x - a.x) * u, y: a.y + (b.y - a.y) * u }
    }
    remain -= seg
  }
  return points[points.length - 1]
}

function polyLength(points: Pt[]) {
  let total = 0
  for (let i = 0; i < points.length - 1; i++) {
    total += Math.hypot(points[i + 1].x - points[i].x, points[i + 1].y - points[i].y)
  }
  return total
}

function drawFlow(ctx: CanvasRenderingContext2D, w: number, h: number, t: number) {
  const padX = Math.max(16, w * 0.055)
  const padTop = 16
  const padBottom = 22
  const iw = w - padX * 2
  const ih = h - padTop - padBottom
  const X = (nx: number) => padX + nx * iw
  const Y = (ny: number) => padTop + ny * ih
  const boxW = Math.min(64, Math.max(52, iw * 0.18))
  const boxH = 30

  const nodes: { label: string; x: number; y: number }[] = [
    { label: 'Start', x: X(0.085), y: Y(0.17) },
    { label: 'Kodlayıcı', x: X(0.365), y: Y(0.17) },
    { label: 'Testçi', x: X(0.365), y: Y(0.83) },
    { label: 'Karar?', x: X(0.635), y: Y(0.83) },
    { label: 'Denetçi', x: X(0.635), y: Y(0.17) },
    { label: 'End', x: X(0.915), y: Y(0.17) },
  ]
  const [start, kod, test, karar, denetci, end] = nodes

  // ince zemin ızgarası
  ctx.fillStyle = 'rgba(240,236,226,0.075)'
  for (let gx = 6; gx < w; gx += 13) {
    for (let gy = 6; gy < h; gy += 13) ctx.fillRect(gx, gy, 1, 1)
  }

  const edge = 'rgba(240,236,226,0.36)'
  const rust = 'rgba(226,112,63,0.78)'
  const hw = boxW / 2
  const hh = boxH / 2

  // ana akış kenarları
  dotSegment(ctx, { x: start.x + hw, y: start.y }, { x: kod.x - hw, y: kod.y }, edge, 1.05)
  dotSegment(ctx, { x: kod.x, y: kod.y + hh }, { x: test.x, y: test.y - hh }, edge, 1.05)
  dotSegment(ctx, { x: test.x + hw, y: test.y }, { x: karar.x - hw, y: karar.y }, edge, 1.05)
  dotSegment(ctx, { x: karar.x, y: karar.y - hh }, { x: denetci.x, y: denetci.y + hh }, edge, 1.05)
  dotSegment(ctx, { x: denetci.x + hw, y: denetci.y }, { x: end.x - hw, y: end.y }, edge, 1.05)

  // geri besleme yolu: Karar? → Kodlayıcı (pas rengi)
  const yB = padTop + ih * 1.06
  const xR = X(0.24)
  const yT = kod.y + hh + 9
  const fb: Pt[] = [
    { x: karar.x, y: karar.y + hh },
    { x: karar.x, y: yB },
    { x: xR, y: yB },
    { x: xR, y: yT },
    { x: kod.x, y: yT },
    { x: kod.x, y: kod.y + hh },
  ]
  for (let i = 0; i < fb.length - 1; i++) {
    dotSegment(ctx, fb[i], fb[i + 1], rust, 1.1)
  }

  // düğüm kutuları (noktalı çerçeve)
  ctx.font = '600 8.5px Menlo, ui-monospace, monospace'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  for (const n of nodes) {
    const x0 = n.x - hw
    const x1 = n.x + hw
    const y0 = n.y - hh
    const y1 = n.y + hh
    const frame = 'rgba(240,236,226,0.44)'
    dotSegment(ctx, { x: x0, y: y0 }, { x: x1, y: y0 }, frame, 1.1, 4.2)
    dotSegment(ctx, { x: x1, y: y0 }, { x: x1, y: y1 }, frame, 1.1, 4.2)
    dotSegment(ctx, { x: x1, y: y1 }, { x: x0, y: y1 }, frame, 1.1, 4.2)
    dotSegment(ctx, { x: x0, y: y1 }, { x: x0, y: y0 }, frame, 1.1, 4.2)
    ctx.fillStyle = 'rgba(244,240,230,0.86)'
    ctx.fillText(n.label, n.x, n.y + 0.5)
  }

  // akış üzerinde koşan jetonlar
  const mainPath: Pt[] = nodes.map((n) => ({ x: n.x, y: n.y }))
  const mainLen = polyLength(mainPath)
  const fbLen = polyLength(fb)
  const phase = (t * 0.2) % 1

  const pulses: Pt[] = []
  for (let j = 0; j < 3; j++) {
    pulses.push(pointAlong(mainPath, ((phase + j * 0.032 + 1) % 1) * mainLen))
  }
  const fbPulse = pointAlong(fb, ((phase + 0.56) % 1) * fbLen)

  // jeton yaklaşınca düğüm çerçevesi pas rengine döner
  ctx.lineWidth = 1.2
  for (const n of nodes) {
    let near = 0
    for (const p of pulses) {
      near = Math.max(near, 1 - Math.hypot(p.x - n.x, p.y - n.y) / 26)
    }
    if (near > 0.02) {
      ctx.strokeStyle = `rgba(226,112,63,${(0.65 * near).toFixed(3)})`
      ctx.beginPath()
      ctx.roundRect(n.x - hw, n.y - hh, boxW, boxH, 5)
      ctx.stroke()
    }
  }

  ctx.shadowColor = 'rgba(226,112,63,0.95)'
  ctx.shadowBlur = 12
  ctx.fillStyle = '#f08a5c'
  for (const p of pulses) {
    ctx.beginPath()
    ctx.arc(p.x, p.y, 2.5, 0, TAU)
    ctx.fill()
  }
  ctx.beginPath()
  ctx.arc(fbPulse.x, fbPulse.y, 2, 0, TAU)
  ctx.fill()
  ctx.shadowBlur = 0
}

export function FlowArt() {
  const ref = useArtCanvas(drawFlow)
  return <canvas ref={ref} aria-hidden="true" className="h-full w-full" />
}

/* ------------------------------------------------------------- */
/* 002 — Sessiz Kabuk: derinliğe uzanan noktalı dalga yüzeyi      */
/* ------------------------------------------------------------- */

function drawShell(ctx: CanvasRenderingContext2D, w: number, h: number, t: number) {
  const cols = w < 300 ? 28 : 36
  const rows = 12
  const cx = w / 2
  for (let r = 0; r < rows; r++) {
    const q = r / (rows - 1)
    const rowW = w * (0.32 + 0.8 * q)
    const yBase = h * (0.2 + 0.62 * q)
    for (let c = 0; c < cols; c++) {
      const u = (c / (cols - 1)) * 2 - 1
      const x = cx + (u * rowW) / 2
      const wave =
        Math.sin(u * 3.1 + q * 5.4 + t * 1.05) * h * 0.085 * q +
        Math.sin(u * 6.2 - q * 3.2 - t * 0.7) * h * 0.03 * q
      const y = yBase + wave
      const rad = 0.7 + 1.95 * q
      const a =
        (0.07 + 0.5 * q) *
        (0.72 + 0.28 * Math.sin(u * 4.4 + q * 2.6 + t * 1.25))
      const rust = (c * 7 + r * 13) % 29 === 0
      ctx.fillStyle = rust
        ? `rgba(226,112,63,${Math.min(0.92, a * 2.3).toFixed(3)})`
        : `rgba(240,236,226,${a.toFixed(3)})`
      ctx.beginPath()
      ctx.arc(x, y, rust ? rad + 0.35 : rad, 0, TAU)
      ctx.fill()
    }
  }
}

export function ShellArt() {
  const ref = useArtCanvas(drawShell)
  return <canvas ref={ref} aria-hidden="true" className="h-full w-full" />
}

/* ------------------------------------------------------------- */
/* 003 — Yerel Bellek: dönen noktalı çekirdek ve yörünge halkası */
/* ------------------------------------------------------------- */

const SPHERE: [number, number, number][] = (() => {
  const count = 520
  const pts: [number, number, number][] = []
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2
    const rad = Math.sqrt(Math.max(0, 1 - y * y))
    const phi = i * 2.399963229728653
    pts.push([Math.cos(phi) * rad, y, Math.sin(phi) * rad])
  }
  return pts
})()

function drawMemory(ctx: CanvasRenderingContext2D, w: number, h: number, t: number) {
  const cx = w / 2
  const cy = h / 2 + 2
  const R = Math.min(w * 0.27, h * 0.37)

  // yörünge halkası (arka plan)
  const ringRot = -0.34
  const cr = Math.cos(ringRot)
  const sr = Math.sin(ringRot)
  const ringDots = 84
  for (let j = 0; j < ringDots; j++) {
    const ang = (j / ringDots) * TAU + t * 0.16
    const ex = Math.cos(ang) * R * 1.46
    const ey = Math.sin(ang) * R * 0.4
    const x = cx + ex * cr - ey * sr
    const y = cy + ex * sr + ey * cr
    ctx.fillStyle = 'rgba(240,236,226,0.2)'
    ctx.beginPath()
    ctx.arc(x, y, 1, 0, TAU)
    ctx.fill()
  }
  // halkada dönen uydu
  const sa = t * 0.62
  const sx0 = Math.cos(sa) * R * 1.46
  const sy0 = Math.sin(sa) * R * 0.4
  ctx.shadowColor = 'rgba(226,112,63,0.9)'
  ctx.shadowBlur = 10
  ctx.fillStyle = '#f08a5c'
  ctx.beginPath()
  ctx.arc(cx + sx0 * cr - sy0 * sr, cy + sx0 * sr + sy0 * cr, 2.2, 0, TAU)
  ctx.fill()
  ctx.shadowBlur = 0

  // fibonacci küresi
  const yaw = t * 0.32
  const tilt = 0.42 + 0.07 * Math.sin(t * 0.45)
  const cyaw = Math.cos(yaw)
  const syaw = Math.sin(yaw)
  const ct = Math.cos(tilt)
  const st = Math.sin(tilt)

  for (let i = 0; i < SPHERE.length; i++) {
    const [x, y, z] = SPHERE[i]
    const x1 = x * cyaw + z * syaw
    const z1 = -x * syaw + z * cyaw
    const y2 = y * ct - z1 * st
    const z2 = y * st + z1 * ct
    const depth = (z2 + 1) / 2
    const rad = 0.6 + 1.7 * Math.pow(depth, 1.6)
    const a = 0.05 + 0.62 * Math.pow(depth, 1.9)
    const rust = i % 31 === 0
    ctx.fillStyle = rust
      ? `rgba(226,112,63,${Math.min(0.92, a * 1.9).toFixed(3)})`
      : `rgba(240,236,226,${a.toFixed(3)})`
    ctx.beginPath()
    ctx.arc(cx + x1 * R, cy + y2 * R, rust ? rad + 0.3 : rad, 0, TAU)
    ctx.fill()
  }
}

export function MemoryArt() {
  const ref = useArtCanvas(drawMemory)
  return <canvas ref={ref} aria-hidden="true" className="h-full w-full" />
}
