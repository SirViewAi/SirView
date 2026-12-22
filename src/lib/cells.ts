/**
 * Sayfanın tek görsel malzemesi: terminal hücreleri.
 * Bu dosya DOM'dan bağımsız figürleri üretir; çizim CellField'da yapılır.
 */

/** Sahneler arasında dolaşan toplam hücre sayısı. */
export const CELL_COUNT = 720

export interface Cell {
  /** Sahne içi merkez (px) */
  x: number
  y: number
  /** Kenar uzunluğu (px) */
  s: number
  /** Turuncu mu? */
  hot: boolean
  /** Izgara konumu */
  c: number
  r: number
}

export interface Figure {
  place(w: number, h: number): Cell[]
  /** Her karede boyutu/rengi değiştirir; yalnızca canlı figürlerde vardır. */
  live?(cell: Cell, t: number, out: { s: number; hot: boolean }): void
  /** Hedefe yaklaşma hızı (1/sn). */
  rate?: number
}

type Point = [c: number, r: number, hot?: boolean]

interface Grid {
  points: Point[]
  cols: number
  rows: number
}

function placeGrid({ points, cols, rows }: Grid, w: number, h: number): Cell[] {
  const s = Math.min(w / cols, h / rows)
  const top = (h - s * rows) / 2
  return points.map(([c, r, hot = false]) => ({
    x: (c + 0.5) * s,
    y: top + (r + 0.5) * s,
    s,
    hot,
    c,
    r,
  }))
}

function read(art: string, c0 = 0, r0 = 0, hot = false): Point[] {
  return art.split('/').flatMap((row, r) =>
    [...row].flatMap((ch, c): Point[] => (ch === '#' ? [[c0 + c, r0 + r, hot]] : [])),
  )
}

/* ------------------------------------------------------------------ */
/* Hücre alfabesi: Olnoz logosunun kuralıyla çizildi                   */
/* (2 hücre kalınlık, 8 hücre x yüksekliği, 3 üst + 3 alt uzantı).     */
/* ------------------------------------------------------------------ */

const ASC = 3
const BODY = 8
const GAP = 2

const STEM = '##/##/##/##/##/##/##/##'
const STEM3 = '##/##/##'

/** [gövde, üst uzantı, alt uzantı] */
const LETTERS: Record<string, [body: string, asc?: string, desc?: string]> = {
  a: ['.######./.#######/......##/.#######/########/##....##/########/.#######'],
  b: ['#######./########/##....##/##....##/##....##/##....##/########/#######.', STEM3],
  c: ['.######/#######/##...../##...../##...../##...../#######/.######'],
  d: ['.#######/########/##....##/##....##/##....##/##....##/########/.#######', '......##/......##/......##'],
  e: ['.######./########/##....##/########/########/##....../########/.#######'],
  f: ['######/######/.##.../.##.../.##.../.##.../.##.../.##...', '..####/.#####/.##...'],
  g: ['.#######/########/##....##/##....##/##....##/##....##/########/.#######', '', '......##/.#######/.######.'],
  h: ['#######./########/##....##/##....##/##....##/##....##/##....##/##....##', STEM3],
  i: [STEM, '##/##/..'],
  ı: [STEM],
  j: ['..##/..##/..##/..##/..##/..##/..##/..##', '..##/..##/....', '..##/####/###.'],
  k: ['##...###/##..###./##.###../#####.../#####.../##.###../##..###./##...###', STEM3],
  l: [STEM, STEM3],
  m: ['###########./############/##...##...##/##...##...##/##...##...##/##...##...##/##...##...##/##...##...##'],
  n: ['#######./########/##....##/##....##/##....##/##....##/##....##/##....##'],
  o: ['.######./########/##....##/##....##/##....##/##....##/########/.######.'],
  p: ['#######./########/##....##/##....##/##....##/##....##/########/#######.', '', STEM3],
  q: ['.#######/########/##....##/##....##/##....##/##....##/########/.#######', '', '......##/......##/......##'],
  r: ['##.####/#######/####.../##...../##...../##...../##...../##.....'],
  s: ['.#######/########/##....../#######./.#######/......##/########/#######.'],
  t: ['######/######/.##.../.##.../.##.../.##.../.#####/..####', '....../.##.../.##...'],
  u: ['##....##/##....##/##....##/##....##/##....##/##....##/########/.#######'],
  v: ['##....##/##....##/##....##/##....##/###..###/.######./..####../...##...'],
  w: ['##...##...##/##...##...##/##...##...##/##...##...##/##...##...##/##...##...##/############/.##########.'],
  x: ['###..###/.######./..####../...##.../...##.../..####../.######./###..###'],
  y: ['##....##/##....##/##....##/##....##/##....##/##....##/########/.#######', '', '......##/.#######/.######.'],
  z: ['########/########/....###./...###../..###.../.###..../########/########'],
  '.': ['../../../../../../##/##'],
  ',': ['../../../../../../##/##', '', '##/#./..'],
  ':': ['../##/##/../../../##/##'],
  '-': ['....../....../....../######/######/....../....../......'],
  '+': ['......../...##.../...##.../########/########/...##.../...##.../........'],
  _: ['......../......../......../......../......../......../########/########'],
  ' ': ['..../..../..../..../..../..../..../....'],
}

/** Tam yükseklikteki işaretler: 11 satır. */
const TALL: Record<string, string> = {
  0: '.######./########/##....##/##....##/##....##/##....##/##....##/##....##/##....##/########/.######.',
  1: '..##/.###/####/..##/..##/..##/..##/..##/..##/..##/..##',
  2: '#######./########/......##/......##/.#######/#######./##....../##....../##....../########/########',
  3: '#######./########/......##/......##/.#######/.#######/......##/......##/......##/########/#######.',
  4: '##....##/##....##/##....##/##....##/########/.#######/......##/......##/......##/......##/......##',
  5: '########/########/##....../##....../#######./########/......##/......##/......##/########/#######.',
  6: '.#######/########/##....../##....../#######./########/##....##/##....##/##....##/########/.######.',
  7: '########/########/......##/.....###/....###./....##../...###../...##.../..###.../..##..../..##....',
  8: '.######./########/##....##/##....##/.######./########/##....##/##....##/##....##/########/.######.',
  9: '.######./########/##....##/##....##/##....##/########/.#######/......##/......##/########/#######.',
  '/': '....##/....##/...###/...##./..###./..##../.###../.##.../###.../##..../##....',
  '!': '##/##/##/##/##/##/##/../../##/##',
  '?': '#######./########/......##/......##/...#####/...####./...##.../...##.../......../...##.../...##...',
}

/** Birleşen işaretler (NFD); üsttekiler 0-1, çengel 11-12. satıra gelir. */
const MARKS: Record<string, [art: string, row: number]> = {
  '\u0308': ['.##..##./.##..##.', 0],
  '\u0306': ['.##..##./..####..', 0],
  '\u0301': ['....###./...##...', 0],
  '\u0300': ['.###..../...##...', 0],
  '\u0302': ['...##.../..####..', 0],
  '\u0303': ['.###..##/##..###.', 0],
  '\u030a': ['...##.../...##...', 0],
  '\u0327': ['...##.../..##....', ASC + BODY],
}

function glyph(ch: string): Grid | null {
  if (TALL[ch]) {
    const rows = TALL[ch].split('/')
    return { points: read(TALL[ch]), cols: rows[0].length, rows: rows.length }
  }
  const [base, ...marks] = [...ch.normalize('NFD')]
  const letter = LETTERS[base]
  if (!letter) return null

  const [body, asc = '', desc = ''] = letter
  const cols = body.indexOf('/')
  const points = [...read(asc), ...read(body, 0, ASC), ...read(desc, 0, ASC + BODY)]
  if (cols >= 6) {
    for (const mark of marks) {
      const art = MARKS[mark]
      if (art) points.push(...read(art[0], Math.round((cols - 8) / 2), art[1]))
    }
  }
  return { points, cols, rows: 0 }
}

/** Metni hücre alfabesiyle dizer; alfabede olmayan bir harf varsa null. */
export function typeset(text: string): Grid | null {
  const points: Point[] = []
  let x = 0
  for (const ch of text.normalize('NFC').replaceAll('ß', 'ss')) {
    const g = glyph(ch)
    if (!g) return null
    for (const [c, r] of g.points) points.push([x + c, r])
    x += g.cols + GAP
  }
  const descends = points.some(([, r]) => r >= ASC + BODY)
  return { points, cols: Math.max(1, x - GAP), rows: ASC + BODY + (descends ? 3 : 0) }
}

/** Kiril, Arap, Çin, Japon vb. yazılar: tarayıcı çizer, hücrelere örneklenir. */
function rasterize(text: string): Grid {
  const ctx = document.createElement('canvas').getContext('2d', { willReadFrequently: true })
  if (!ctx) return { points: [], cols: 1, rows: 1 }

  let grid: Grid = { points: [], cols: 1, rows: 1 }
  for (const px of [18, 15, 12, 10]) {
    const font = `800 ${px}px "Martian Mono Variable", system-ui, sans-serif`
    ctx.font = font
    const w = Math.ceil(ctx.measureText(text).width) + 4
    const h = px * 2
    ctx.canvas.width = w
    ctx.canvas.height = h
    ctx.font = font
    ctx.textBaseline = 'middle'
    ctx.fillText(text, 2, h / 2)

    const { data } = ctx.getImageData(0, 0, w, h)
    const raw: Point[] = []
    for (let c = 0; c < w; c++) {
      for (let r = 0; r < h; r++) if (data[(r * w + c) * 4 + 3] > 120) raw.push([c, r])
    }
    if (raw.length === 0) return grid
    const c0 = Math.min(...raw.map((p) => p[0]))
    const r0 = Math.min(...raw.map((p) => p[1]))
    grid = {
      points: raw.map(([c, r]) => [c - c0, r - r0]),
      cols: Math.max(...raw.map((p) => p[0])) - c0 + 1,
      rows: Math.max(...raw.map((p) => p[1])) - r0 + 1,
    }
    if (raw.length <= CELL_COUNT - 4) break
  }
  return grid
}

/**
 * Bir sözcüğü logo kurallarıyla yazar. Turuncu nokta Olnoz logosunda sağ üstte,
 * SirView logosunda taban çizgisindedir.
 */
export function wordFigure(text: string, dot: 'top' | 'base' = 'top', locale = 'tr'): Figure {
  const lower = text.toLocaleLowerCase(locale)
  const grid = typeset(lower) ?? rasterize(text)
  const x = grid.cols + 1
  const y = dot === 'top' ? 1 : ASC + BODY - 2
  const points: Point[] = [
    ...grid.points.slice(0, CELL_COUNT - 4),
    ...read('##/##', x, y, true),
  ]
  const full = { points, cols: grid.cols + 3, rows: Math.max(grid.rows, ASC + BODY) }
  return { place: (w, h) => byColumn(placeGrid(full, w, h)) }
}

/** Soldan sağa sıra: figürler birbirine dönüşürken hücreler çaprazlaşmaz. */
function byColumn(cells: Cell[]): Cell[] {
  return cells.sort((a, b) => a.c - b.c || a.r - b.r)
}

/* ------------------------------------------------------------------ */
/* Akış: orkestratör kaydındaki üç paralel ajan grubu                  */
/* ------------------------------------------------------------------ */

export const FLOW_GRID = { cols: 46, rows: 15, nodeCols: 9, nodeRows: 3 } as const

export const FLOW_NODES = [
  { label: 'Start', c: 0, r: 6 },
  { label: 'Coder 1', c: 13, r: 0 },
  { label: 'Tester', c: 25, r: 0 },
  { label: 'End', c: 37, r: 0 },
  { label: 'Auditor', c: 13, r: 6 },
  { label: 'Validator', c: 25, r: 6 },
  { label: 'End', c: 37, r: 6 },
  { label: 'Coder 2', c: 13, r: 12 },
  { label: 'End', c: 25, r: 12 },
] as const

const FLOW_MID = 7

function flowPoints(): Point[] {
  const { nodeCols, nodeRows } = FLOW_GRID
  const points: Point[] = []
  for (const node of FLOW_NODES) {
    for (let c = 0; c < nodeCols; c++) {
      for (let r = 0; r < nodeRows; r++) points.push([node.c + c, node.r + r, node.c === 0])
    }
    if (node.c >= 25) {
      for (let c = node.c - 3; c < node.c; c++) points.push([c, node.r + 1])
    }
  }
  points.push([9, FLOW_MID], [10, FLOW_MID])
  for (let r = 1; r <= 13; r++) points.push([11, r])
  for (const r of [1, FLOW_MID, 13]) points.push([12, r])
  return points
}

/** Start'tan hücreye kablo boyunca uzaklık. */
export function flowDistance(c: number, r: number): number {
  if (c < 11) return c
  if (c === 11) return c + Math.abs(r - FLOW_MID)
  const lane = r < 4 ? 1 : r < 10 ? FLOW_MID : 13
  return c + Math.abs(lane - FLOW_MID)
}

export const FLOW_FIGURE: Figure = {
  place: (w, h) => byColumn(placeGrid({ points: flowPoints(), ...FLOW_GRID }, w, h)),
  live(cell, t, out) {
    const front = (t * 20) % 78
    const d = flowDistance(cell.c, cell.r)
    out.hot = cell.hot || (d <= front && d > front - 5)
  },
}

/* ------------------------------------------------------------------ */
/* Ses: orta çizgiden büyüyen spektrum                                 */
/* ------------------------------------------------------------------ */

const VOICE_ROWS = 12

export function voiceFigure(level: (column: number, columns: number, t: number) => number): Figure {
  let cols = 60
  return {
    rate: 26,
    place(w, h) {
      cols = Math.min(60, Math.max(30, Math.round(w / 24)))
      const points: Point[] = []
      for (let c = 0; c < cols; c++) for (let r = 0; r < VOICE_ROWS; r++) points.push([c, r])
      return placeGrid({ points, cols, rows: VOICE_ROWS }, w, h)
    },
    live(cell, t, out) {
      const half = VOICE_ROWS / 2
      const depth = cell.r < half ? half - 1 - cell.r : cell.r - half
      const reach = Math.max(0.35, level(cell.c, cols, t) * half) - depth
      const fill = Math.min(1, Math.max(0, reach))
      out.s = cell.s * fill
      out.hot = depth >= 2 && reach > 0 && reach <= 1
    },
  }
}

/* ------------------------------------------------------------------ */
/* Kurulum: istem ve kopyalama onayı                                   */
/* ------------------------------------------------------------------ */

const CHEVRON = '##...../###..../.###.../..###../...###./....###/...###./..###../.###.../###..../##.....'
const CHECK =
  '............##/...........###/..........###./.........###../........###.../##.....###..../###...###...../.###.###....../..#####......./...###......../....#.........'

export const PROMPT_FIGURE: Figure = {
  place: (w, h) =>
    byColumn(
      placeGrid(
        { points: [...read(CHEVRON), ...read('########/########', 9, 9, true)], cols: 17, rows: 11 },
        w,
        h,
      ),
    ),
  live(cell, t, out) {
    if (cell.hot && t % 1.1 > 0.6) out.s = 0
  },
}

export const CHECK_FIGURE: Figure = {
  place: (w, h) => byColumn(placeGrid({ points: read(CHECK, 0, 0, true), cols: 14, rows: 11 }, w, h)),
}

/* ------------------------------------------------------------------ */
/* Atölye: bir hücre 32 MiB, blok model dosyasının kendisi             */
/* ------------------------------------------------------------------ */

const MIB_PER_CELL = 32

/** Llama 3.1 8B; llama.cpp tools/quantize/README.md tablosu. */
export const QUANTS = [
  { id: 'F16', gib: 14.96, bits: 16 },
  { id: 'Q8_0', gib: 7.95, bits: 8.5 },
  { id: 'Q4_K_M', gib: 4.58, bits: 4.89 },
  { id: 'Q2_K', gib: 2.95, bits: 3.16 },
] as const

export const QUANT_GRID = { cols: 44, rows: 11 } as const

export function quantCells(gib: number): number {
  return Math.round((gib * 1024) / MIB_PER_CELL)
}

export function quantFigure(gib: number): Figure {
  const filled = quantCells(gib)
  return {
    rate: 9,
    place(w, h) {
      const { cols, rows } = QUANT_GRID
      const points: Point[] = []
      for (let c = 0; c < cols; c++) for (let r = 0; r < rows; r++) points.push([c, r])
      return placeGrid({ points, cols, rows }, w, h).map((cell, i) =>
        i < filled ? { ...cell, hot: true } : { ...cell, s: Math.max(2.5, cell.s * 0.14) },
      )
    },
  }
}

/* ------------------------------------------------------------------ */
/* Yolculuk: sahneler arası kaydırma aralıkları                        */
/* ------------------------------------------------------------------ */

export interface Leg {
  start: number
  end: number
}

/**
 * Sahne merkezlerinden (belge koordinatı) yolculuk aralıklarını çıkarır.
 * Figür, merkezi ekranın altına yaklaşırken (%96) kurulmuş olur, üst kenara varınca çözülür.
 */
export function travelLegs(centers: number[], viewport: number, maxScroll: number): Leg[] {
  const legs: Leg[] = []
  const hold = Math.min(160, viewport * 0.2)
  const shortest = viewport * 0.3
  let floor = 48
  for (let k = 0; k < centers.length - 1; k++) {
    // Öncelik duran figürde: bölümler yakınsa sıradaki figür biraz geç kurulur
    let start = Math.max(floor, centers[k] - hold)
    let end = Math.max(start + shortest, centers[k + 1] - viewport * 0.96)
    if (end > maxScroll - 4) {
      end = Math.max(floor + 80, maxScroll - 4)
      start = Math.max(floor, Math.min(start, end - shortest))
    }
    legs.push({ start, end })
    floor = end
  }
  return legs
}

/** Bir hücrenin iki sahne arasındaki köşeli yolu: yatay, kenar hattı, yatay. */
export interface Path {
  ax: number
  ay: number
  bx: number
  by: number
  lane: number
}

export function pathLength({ ax, ay, bx, by, lane }: Path): number {
  return Math.max(1, Math.abs(lane - ax) + Math.abs(by - ay) + Math.abs(bx - lane))
}

/** Yolun `e` oranındaki nokta; `out` ve `into` hatta giriş ve hattan çıkış ilerlemesidir. */
export function pointOnPath(path: Path, e: number) {
  const { ax, ay, bx, by, lane } = path
  const h1 = Math.abs(lane - ax)
  const v = Math.abs(by - ay)
  const h2 = Math.abs(bx - lane)
  const d = e * pathLength(path)
  const out = h1 > 0 ? Math.min(1, d / h1) : 1
  const down = v > 0 ? Math.min(1, Math.max(0, (d - h1) / v)) : 1
  const into = h2 > 0 ? Math.min(1, Math.max(0, (d - h1 - v) / h2)) : 1
  return {
    x: into > 0 ? lane + (bx - lane) * into : ax + (lane - ax) * out,
    y: ay + (by - ay) * down,
    out,
    into,
  }
}

export interface Traveler {
  /** Sahne sırası + o yoldaki oran; tam sayı "sahnede duruyor" demektir. */
  at: number
  /** px/sn */
  speed: number
}

/**
 * Hücreyi hedefe hız sınırıyla yaklaştırır. Kaydırma ne kadar hızlı olursa olsun
 * görünen hareket `maxSpeed`'i aşmaz; ekran dışında kalan yol ise beklenmeden atlanır.
 * `carry`, sayfanın bu karede aynı yöne kaydığı mesafedir: hücre ona eşlik eder, böylece
 * hız sınırı sayfaya değil ekrana göre işler.
 */
export function travel(
  cell: Traveler,
  goal: number,
  pathAt: (leg: number) => Path,
  view: { top: number; bottom: number },
  maxSpeed: number,
  dt: number,
  carry = 0,
) {
  const forward = goal > cell.at
  const toward = forward ? Math.min : Math.max
  const legOf = () => (forward ? Math.floor(cell.at) : Math.ceil(cell.at) - 1)

  // Görünmeyen yolu atla: hücre ekranın kenarındaki hattan devam eder
  while (cell.at !== goal) {
    const leg = legOf()
    const path = pathAt(leg)
    const { y } = pointOnPath(path, cell.at - leg)
    const edge = forward ? view.top : view.bottom
    if (forward ? y >= edge : y <= edge) break
    const crosses = forward ? path.by > edge : path.ay < edge
    if (crosses) {
      const onLane = (Math.abs(path.lane - path.ax) + edge - path.ay) / pathLength(path)
      cell.at = toward(leg + onLane, goal)
      break
    }
    cell.at = toward(forward ? leg + 1 : leg, goal)
  }

  if (cell.at === goal) {
    cell.speed = 0
    return
  }

  const leg = legOf()
  const path = pathAt(leg)
  const length = pathLength(path)
  const { out, into } = pointOnPath(path, cell.at - leg)
  const ride = out === 1 && into === 0 ? carry : Math.min(carry * 0.6, 700 * dt)
  const remaining = Math.abs(goal - cell.at) * length
  const wanted = Math.min(maxSpeed, remaining * 4.5 + 30)
  cell.speed += (wanted - cell.speed) * (1 - Math.exp(-dt * 7))
  const step = Math.min(remaining, cell.speed * dt + ride) / length
  cell.at = forward
    ? Math.min(cell.at + step, leg + 1, goal)
    : Math.max(cell.at - step, leg, goal)
  if (Math.abs(goal - cell.at) * length < 0.3) cell.at = goal
}
