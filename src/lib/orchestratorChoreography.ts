export type OrchestratorPhase =
  | 'setup'
  | 'running'
  | 'wiring'
  | 'memory'
  | 'panorama'
export type NodeStatus = 'missing' | 'ready' | 'running' | 'done'
export type NodeTone = 'green' | 'neutral' | 'amber' | 'teal' | 'rust'

export interface FlowNodeDef {
  id: string
  idx: string
  label: string
  roleLabel: string
  icon: string
  tone: NodeTone
  x: number
  y: number
  w: number
  h: number
  model: string
  memory: string
  expandedOnly?: boolean
  isMemoryNode?: boolean
}

export interface FlowEdgeDef {
  id: string
  from: string
  to: string
  points: [number, number][]
  tone?: 'default' | 'rust' | 'pass'
  expandedOnly?: boolean
  /** Sağ tık ile manuel bağlantının tamamlandığı saniye. */
  wiredAt?: number
  runWindow?: [number, number]
  panoramaWindow?: [number, number]
}

export interface LiveWireState {
  from: [number, number]
  to: [number, number]
  sourceLabel: string
  targetLabel: string
}

export interface MemoryModalRow {
  id: string
  label: string
  code: string
  mode: 'Kapalı' | 'Oku+Yaz'
  focused: boolean
}

export interface MemoryModalState {
  open: boolean
  connectedCount: number
  totalCount: number
  rows: MemoryModalRow[]
}

export interface NodeFrameState {
  def: FlowNodeDef
  visible: boolean
  appear: number
  selected: boolean
  status: NodeStatus
  statusText: string
}

export interface EdgeFrameState {
  def: FlowEdgeDef
  visible: boolean
  pulse: number | null
}

export interface OrchestratorFrame {
  t: number
  phase: OrchestratorPhase
  phaseLabel: string
  modeBadge: string
  headerBadge: { text: string; tone: 'alert' | 'ready' | 'running' } | null
  mouse: {
    x: number
    y: number
    clicking: boolean
    rightClicking: boolean
    crosshair: boolean
    actionHint: string | null
  }
  camera: { x: number; y: number; zoom: number }
  nodes: NodeFrameState[]
  edges: EdgeFrameState[]
  liveWire: LiveWireState | null
  memoryModal: MemoryModalState
  selectedNodeId: string
  activePaletteKey: string | null
  activeShortcut: string | null
  nodeCount: number
}

/** Sakin, izlemesi rahat 26 saniyelik döngü. */
export const LOOP_DURATION = 26

/** Sanal TUI sahne boyutu (orijinal Olnoz ekran görüntüsü oranı). */
export const STAGE_W = 1120
export const STAGE_H = 620
export const CANVAS_W = 860

export const PALETTE_ITEMS = [
  { key: '1', icon: '●', label: 'Başlangıç', tone: 'green' as NodeTone },
  { key: '2', icon: '●', label: 'Kodlayıcı', tone: 'neutral' as NodeTone },
  { key: '3', icon: '◐', label: 'Karar?', tone: 'neutral' as NodeTone },
  { key: '4', icon: '✓', label: 'Testçi', tone: 'amber' as NodeTone },
  { key: '5', icon: '◎', label: 'Denetçi', tone: 'neutral' as NodeTone },
  { key: '6', icon: '○', label: 'Bağlaç', tone: 'neutral' as NodeTone },
  { key: '7', icon: '●', label: 'Bitiş', tone: 'green' as NodeTone },
  { key: '8', icon: '●', label: 'Özel', tone: 'rust' as NodeTone },
  { key: '9', icon: '●', label: '2-Beyin Hafıza', tone: 'teal' as NodeTone },
  { key: '0', icon: '▣', label: 'Doğrulayıcı Kapı', tone: 'green' as NodeTone },
] as const

export const FLOW_NODES: FlowNodeDef[] = [
  {
    id: 'start',
    idx: '01',
    label: 'Start',
    roleLabel: 'Başlangıç',
    icon: '●',
    tone: 'green',
    x: 42,
    y: 44,
    w: 176,
    h: 64,
    model: 'olnoz-router',
    memory: 'Kapalı',
  },
  {
    id: 'coder1',
    idx: '02',
    label: 'Kodlayıcı 1',
    roleLabel: 'Kodlayıcı',
    icon: '●',
    tone: 'neutral',
    x: 42,
    y: 162,
    w: 176,
    h: 64,
    model: 'qwen3-coder:32b',
    memory: 'Kapalı',
  },
  {
    id: 'tester',
    idx: '03',
    label: 'Testçi',
    roleLabel: 'Testçi',
    icon: '✓',
    tone: 'amber',
    x: 42,
    y: 286,
    w: 176,
    h: 64,
    model: 'olnoz-test-7b',
    memory: 'Kapalı',
  },
  {
    id: 'decision',
    idx: '04',
    label: 'Karar?',
    roleLabel: 'Karar?',
    icon: '◐',
    tone: 'neutral',
    x: 42,
    y: 412,
    w: 176,
    h: 64,
    model: 'qwen3-judge',
    memory: 'Kapalı',
  },
  {
    id: 'reviewer',
    idx: '05',
    label: 'Denetçi',
    roleLabel: 'Denetçi',
    icon: '◎',
    tone: 'neutral',
    x: 342,
    y: 286,
    w: 176,
    h: 64,
    model: 'deepseek-r1:14b',
    memory: 'Kapalı',
  },
  {
    id: 'end',
    idx: '06',
    label: 'End',
    roleLabel: 'Bitiş',
    icon: '●',
    tone: 'green',
    x: 342,
    y: 412,
    w: 176,
    h: 64,
    model: 'teslim',
    memory: 'Kapalı',
  },
  // 2-Beyin Hafıza: HİÇBİR KUTUYA OKLA BAĞLANMAZ, bağımsız durur ve HAFIZA panelinden kutulara bağlanır.
  {
    id: 'memory',
    idx: '07',
    label: '2-Beyin Hafıza',
    roleLabel: '2-Beyin Hafıza',
    icon: '●',
    tone: 'teal',
    x: 342,
    y: 44,
    w: 176,
    h: 64,
    model: '0/5 bağlı',
    memory: 'DB: hazır',
    expandedOnly: true,
    isMemoryNode: true,
  },
  // Genişletilmiş akış kutuları (sağ tık ile manuel bağlanır)
  {
    id: 'coder2',
    idx: '08',
    label: 'Kodlayıcı 2',
    roleLabel: 'Kodlayıcı',
    icon: '●',
    tone: 'neutral',
    x: 342,
    y: 162,
    w: 176,
    h: 64,
    model: 'qwen3-coder:32b',
    memory: 'Kapalı',
    expandedOnly: true,
  },
  {
    id: 'join',
    idx: '09',
    label: 'Bağlaç',
    roleLabel: 'Bağlaç',
    icon: '○',
    tone: 'neutral',
    x: 616,
    y: 162,
    w: 176,
    h: 64,
    model: 'merge-diff',
    memory: 'Kapalı',
    expandedOnly: true,
  },
  {
    id: 'gate',
    idx: '10',
    label: 'Doğrulayıcı Kapı',
    roleLabel: 'Doğrulayıcı Kapı',
    icon: '▣',
    tone: 'green',
    x: 616,
    y: 286,
    w: 176,
    h: 64,
    model: 'cargo-test',
    memory: 'Kapalı',
    expandedOnly: true,
  },
]

// DİKKAT: 2-Beyin Hafıza (memory) düğümüne HİÇBİR kenar bağlanmaz!
export const FLOW_EDGES: FlowEdgeDef[] = [
  {
    id: 'start-coder1',
    from: 'start',
    to: 'coder1',
    points: [
      [130, 108],
      [130, 162],
    ],
    runWindow: [4.9, 5.7],
    panoramaWindow: [22.1, 22.8],
  },
  {
    id: 'coder1-tester',
    from: 'coder1',
    to: 'tester',
    points: [
      [130, 226],
      [130, 286],
    ],
    runWindow: [6.0, 6.8],
    panoramaWindow: [22.8, 23.5],
  },
  {
    id: 'tester-decision',
    from: 'tester',
    to: 'decision',
    points: [
      [130, 350],
      [130, 412],
    ],
    runWindow: [7.0, 7.8],
    panoramaWindow: [23.5, 24.1],
  },
  {
    id: 'decision-retry',
    from: 'decision',
    to: 'coder1',
    tone: 'rust',
    points: [
      [42, 444],
      [20, 444],
      [20, 194],
      [42, 194],
    ],
  },
  {
    id: 'decision-reviewer',
    from: 'decision',
    to: 'reviewer',
    tone: 'pass',
    points: [
      [218, 444],
      [292, 444],
      [292, 318],
      [342, 318],
    ],
    runWindow: [8.0, 8.9],
    panoramaWindow: [24.1, 24.7],
  },
  {
    id: 'reviewer-end',
    from: 'reviewer',
    to: 'end',
    points: [
      [430, 350],
      [430, 412],
    ],
    runWindow: [9.1, 9.9],
    panoramaWindow: [24.8, 25.4],
  },
  // Sağ tık -> hedef kutu tıklamasıyla tek tek oluşturulan manuel bağlantılar
  {
    id: 'coder1-coder2',
    from: 'coder1',
    to: 'coder2',
    expandedOnly: true,
    wiredAt: 13.5,
    points: [
      [218, 194],
      [342, 194],
    ],
    panoramaWindow: [22.7, 23.4],
  },
  {
    id: 'coder2-join',
    from: 'coder2',
    to: 'join',
    expandedOnly: true,
    wiredAt: 15.0,
    points: [
      [518, 194],
      [616, 194],
    ],
    panoramaWindow: [23.3, 23.9],
  },
  {
    id: 'join-gate',
    from: 'join',
    to: 'gate',
    expandedOnly: true,
    wiredAt: 16.3,
    points: [
      [704, 226],
      [704, 286],
    ],
    panoramaWindow: [23.8, 24.4],
  },
  {
    id: 'gate-reviewer',
    from: 'gate',
    to: 'reviewer',
    tone: 'pass',
    expandedOnly: true,
    wiredAt: 17.5,
    points: [
      [616, 318],
      [518, 318],
    ],
    panoramaWindow: [24.3, 24.9],
  },
]

const MEMORY_TARGET_NODES = [
  { id: 'start', label: 'Start', code: 'start', enableAt: 18.8 },
  { id: 'coder1', label: 'Kodlayıcı 1', code: 'coder', enableAt: 19.3 },
  { id: 'tester', label: 'Testçi', code: 'tester', enableAt: 19.8 },
  { id: 'decision', label: 'Karar?', code: 'decision', enableAt: 20.2 },
  { id: 'reviewer', label: 'Denetçi', code: 'auditor', enableAt: 20.6 },
] as const

const clamp01 = (v: number) => Math.max(0, Math.min(1, v))
const easeInOut = (u: number) => {
  const x = clamp01(u)
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2
}
const lerp = (a: number, b: number, u: number) => a + (b - a) * u

interface Keyframe<T> {
  t: number
  v: T
}

function sampleTrack(
  keys: Keyframe<[number, number]>[],
  t: number,
): { x: number; y: number } {
  if (t <= keys[0].t) return { x: keys[0].v[0], y: keys[0].v[1] }
  for (let i = 0; i < keys.length - 1; i++) {
    const a = keys[i]
    const b = keys[i + 1]
    if (t >= a.t && t <= b.t) {
      const u = easeInOut((t - a.t) / Math.max(0.0001, b.t - a.t))
      return { x: lerp(a.v[0], b.v[0], u), y: lerp(a.v[1], b.v[1], u) }
    }
  }
  const last = keys[keys.length - 1]
  return { x: last.v[0], y: last.v[1] }
}

function sampleCamera(
  keys: Keyframe<[number, number, number]>[],
  t: number,
): { x: number; y: number; zoom: number } {
  if (t <= keys[0].t) {
    return { x: keys[0].v[0], y: keys[0].v[1], zoom: keys[0].v[2] }
  }
  for (let i = 0; i < keys.length - 1; i++) {
    const a = keys[i]
    const b = keys[i + 1]
    if (t >= a.t && t <= b.t) {
      const u = easeInOut((t - a.t) / Math.max(0.0001, b.t - a.t))
      return {
        x: lerp(a.v[0], b.v[0], u),
        y: lerp(a.v[1], b.v[1], u),
        zoom: lerp(a.v[2], b.v[2], u),
      }
    }
  }
  const last = keys[keys.length - 1]
  return { x: last.v[0], y: last.v[1], zoom: last.v[2] }
}

// Fare imleci kilit kareleri (tuval orijinli koordinatlar; sakin, doğal hareket)
const MOUSE_KEYS: Keyframe<[number, number]>[] = [
  { t: 0.0, v: [148, 82] }, // Start üzerinde
  { t: 1.4, v: [152, 198] }, // Kodlayıcı 1'e kay
  { t: 2.6, v: [152, 198] }, // Model atama
  { t: 4.1, v: [262, 569] }, // Alt çubuk: P/F5: Çalıştır
  { t: 4.7, v: [262, 569] }, // Çalıştır tıkla
  { t: 6.2, v: [176, 310] }, // Testçi akış takibi
  { t: 8.2, v: [292, 434] }, // PASS geçişi
  { t: 9.8, v: [446, 444] }, // End (teslim)
  { t: 10.9, v: [955, 92] }, // Sağ palet: kutuları sahneye ekle
  { t: 12.1, v: [218, 194] }, // Kodlayıcı 1 sağ kenarı (SAĞ TIK)
  { t: 13.5, v: [342, 194] }, // Kodlayıcı 2'ye bağla (TIK)
  { t: 14.0, v: [518, 194] }, // Kodlayıcı 2 sağ kenarı (SAĞ TIK)
  { t: 15.0, v: [616, 194] }, // Bağlaç'a bağla (TIK)
  { t: 15.4, v: [704, 226] }, // Bağlaç alt kenarı (SAĞ TIK)
  { t: 16.3, v: [704, 286] }, // Doğrulayıcı Kapı'ya bağla (TIK)
  { t: 16.6, v: [616, 318] }, // Doğrulayıcı Kapı sol kenarı (SAĞ TIK)
  { t: 17.5, v: [518, 318] }, // Denetçi'ye bağla (TIK)
  { t: 18.1, v: [430, 76] }, // Bağımsız 2-Beyin Hafıza [07] üzerine gel (HAFIZA paneli)
  { t: 19.3, v: [350, 238] }, // HAFIZA panelinde üst satırlar
  { t: 20.6, v: [350, 304] }, // HAFIZA panelinde 5/5 Oku+Yaz
  { t: 22.0, v: [560, 275] }, // Geniş görünümde sakin bekleyiş
  { t: 25.4, v: [148, 82] }, // Başlangıca yumuşak dönüş
  { t: 26.0, v: [148, 82] },
]

// Sol tıklama anları
const LEFT_CLICKS = [1.8, 4.35, 11.0, 13.5, 15.0, 16.3, 17.5, 18.25, 19.3, 20.6]
// Sağ tıklama (bağlantı başlatma) anları
const RIGHT_CLICKS = [12.15, 14.05, 15.45, 16.65]

// Sakin, yumuşak kamera hareketi (ani zıplama yok, son 4 sn tam sabit panorama)
const CAMERA_KEYS: Keyframe<[number, number, number]>[] = [
  { t: 0.0, v: [560, 310, 1.0] }, // Orijinal tam ekran çerçeve
  { t: 1.6, v: [290, 225, 1.24] }, // Kodlayıcı 1'e yumuşak yaklaşım
  { t: 3.6, v: [290, 240, 1.22] }, // Sakin bekleme
  { t: 5.5, v: [280, 290, 1.22] }, // Çalıştırma takibi
  { t: 8.5, v: [370, 360, 1.2] }, // PASS -> Denetçi -> End
  { t: 11.0, v: [610, 230, 1.12] }, // Yeni kutuların eklenmesi
  { t: 12.8, v: [420, 220, 1.22] }, // Sağ tık: Kodlayıcı 1 -> Kodlayıcı 2
  { t: 15.0, v: [590, 220, 1.2] }, // Sağ tık: Kodlayıcı 2 -> Bağlaç -> Kapı
  { t: 17.2, v: [580, 280, 1.18] }, // Sağ tık: Kapı -> Denetçi
  { t: 18.5, v: [440, 235, 1.24] }, // 2-Beyin Hafıza + HAFIZA modalı odak
  { t: 21.2, v: [440, 235, 1.24] }, // HAFIZA panelini rahatça okuma
  { t: 22.1, v: [560, 310, 1.0] }, // Tam 10 düğüm sabit geniş görünüm
  { t: 25.4, v: [560, 310, 1.0] }, // Huzurlu sabit seyir (sürekli değişmez)
  { t: 26.0, v: [560, 310, 1.0] },
]

// Manuel sağ tık bağlantı aralıkları
const LIVE_WIRES: {
  start: number
  end: number
  from: [number, number]
  sourceLabel: string
  targetLabel: string
}[] = [
  {
    start: 12.15,
    end: 13.5,
    from: [218, 194],
    sourceLabel: 'Kodlayıcı 1',
    targetLabel: 'Kodlayıcı 2',
  },
  {
    start: 14.05,
    end: 15.0,
    from: [518, 194],
    sourceLabel: 'Kodlayıcı 2',
    targetLabel: 'Bağlaç',
  },
  {
    start: 15.45,
    end: 16.3,
    from: [704, 226],
    sourceLabel: 'Bağlaç',
    targetLabel: 'Doğrulayıcı Kapı',
  },
  {
    start: 16.65,
    end: 17.5,
    from: [616, 318],
    sourceLabel: 'Doğrulayıcı Kapı',
    targetLabel: 'Denetçi',
  },
]

function getPhase(t: number): { phase: OrchestratorPhase; label: string } {
  if (t < 4.4) return { phase: 'setup', label: 'Model atama' }
  if (t < 10.5) return { phase: 'running', label: 'Akış çalışıyor' }
  if (t < 17.9) return { phase: 'wiring', label: 'Sağ tıkla bağlama' }
  if (t < 21.8) return { phase: 'memory', label: '2-Beyin Hafıza' }
  return { phase: 'panorama', label: 'Geniş mimari (10 düğüm)' }
}

/** Verilen saniye için tüm Olnoz TUI sahne durumunu deterministik olarak hesaplar. */
export function evaluateOrchestratorFrame(rawTime: number): OrchestratorFrame {
  const t = ((rawTime % LOOP_DURATION) + LOOP_DURATION) % LOOP_DURATION
  const { phase, label: phaseLabel } = getPhase(t)
  const mousePos = sampleTrack(MOUSE_KEYS, t)
  const clicking = LEFT_CLICKS.some((ct) => Math.abs(t - ct) < 0.16)
  const rightClicking = RIGHT_CLICKS.some((ct) => Math.abs(t - ct) < 0.24)
  const camera = sampleCamera(CAMERA_KEYS, t)

  const modelsConfigured = t >= 2.0 && t < 25.6
  const expandedVisible = t >= 10.9 && t < 25.7

  // Aktif canlı sağ tık bağlantısı
  const activeWireSpec = LIVE_WIRES.find((w) => t >= w.start && t < w.end)
  const liveWire: LiveWireState | null = activeWireSpec
    ? {
        from: activeWireSpec.from,
        to: [mousePos.x, mousePos.y],
        sourceLabel: activeWireSpec.sourceLabel,
        targetLabel: activeWireSpec.targetLabel,
      }
    : null

  // HAFIZA modalı durumu (orijinal Olnoz ekran görüntüsüne birebir, tek satır odaklı)
  const memoryModalOpen = t >= 18.2 && t < 21.6
  let focusedMemoryIdx = 0
  if (t >= 20.45) focusedMemoryIdx = 4
  else if (t >= 20.05) focusedMemoryIdx = 3
  else if (t >= 19.6) focusedMemoryIdx = 2
  else if (t >= 19.1) focusedMemoryIdx = 1

  const memoryRows: MemoryModalRow[] = MEMORY_TARGET_NODES.map((m, idx) => {
    const enabled = t >= m.enableAt && t < 25.7
    return {
      id: m.id,
      label: m.label,
      code: m.code,
      mode: enabled ? 'Oku+Yaz' : 'Kapalı',
      focused: memoryModalOpen && idx === focusedMemoryIdx,
    }
  })
  const connectedMemoryCount = memoryRows.filter(
    (r) => r.mode === 'Oku+Yaz',
  ).length
  const memoryModal: MemoryModalState = {
    open: memoryModalOpen,
    connectedCount: connectedMemoryCount,
    totalCount: MEMORY_TARGET_NODES.length,
    rows: memoryRows,
  }

  // Seçili düğüm (sağdaki Seçili panelini canlı sürer)
  let selectedNodeId = 'start'
  if (t >= 1.6 && t < 6.4) selectedNodeId = 'coder1'
  else if (t >= 6.4 && t < 7.4) selectedNodeId = 'tester'
  else if (t >= 7.4 && t < 8.4) selectedNodeId = 'decision'
  else if (t >= 8.4 && t < 9.5) selectedNodeId = 'reviewer'
  else if (t >= 9.5 && t < 10.9) selectedNodeId = 'end'
  else if (t >= 10.9 && t < 14.0) selectedNodeId = 'coder2'
  else if (t >= 14.0 && t < 15.4) selectedNodeId = 'join'
  else if (t >= 15.4 && t < 17.9) selectedNodeId = 'gate'
  else if (t >= 17.9 && t < 25.6) selectedNodeId = 'memory'

  // Sağ palet vurgusu
  let activePaletteKey: string | null = null
  if (t >= 10.6 && t < 11.4) activePaletteKey = '2'
  else if (t >= 11.4 && t < 11.9) activePaletteKey = '9'

  // Alt kısayol vurgusu
  let activeShortcut: string | null = null
  if (t >= 4.0 && t < 5.1) activeShortcut = 'run'

  // Düğüm durumları
  const runTimes: Record<string, [number, number]> = {
    start: [4.6, 5.2],
    coder1: [5.5, 6.3],
    tester: [6.6, 7.3],
    decision: [7.5, 8.3],
    reviewer: [8.6, 9.4],
    end: [9.6, 10.4],
  }

  const panoramaRunTimes: Record<string, [number, number]> = {
    start: [21.9, 22.4],
    coder1: [22.4, 23.1],
    coder2: [22.9, 23.6],
    join: [23.5, 24.0],
    tester: [23.2, 23.8],
    decision: [23.8, 24.3],
    gate: [24.0, 24.6],
    reviewer: [24.5, 25.0],
    end: [25.0, 25.6],
  }

  const nodes: NodeFrameState[] = FLOW_NODES.map((def) => {
    let visible = true
    let appear = 1
    if (def.expandedOnly) {
      if (!expandedVisible) {
        visible = false
        appear = 0
      } else {
        appear = easeInOut((t - 10.9) / 0.55)
        if (t > 25.3) appear *= clamp01((25.7 - t) / 0.4)
      }
    }

    let status: NodeStatus = 'ready'
    let statusText = def.model

    if (def.isMemoryNode) {
      // 2-Beyin Hafıza orijinal gösterimi: "0/5 bağlı" -> "5/5 bağlı"
      status = connectedMemoryCount > 0 ? 'done' : 'ready'
      statusText = `${connectedMemoryCount}/${MEMORY_TARGET_NODES.length} bağlı`
    } else if (!modelsConfigured && def.id !== 'end') {
      status = 'missing'
      statusText = '! model yok'
    } else if (phase === 'running' && runTimes[def.id]) {
      const [rs, re] = runTimes[def.id]
      if (t >= rs && t < re) {
        status = 'running'
        statusText = def.id === 'end' ? 'teslim...' : 'çalışıyor...'
      } else if (t >= re) {
        status = 'done'
        statusText = def.id === 'end' ? 'teslim ✓' : def.model
      }
    } else if (phase === 'panorama' && panoramaRunTimes[def.id]) {
      const [rs, re] = panoramaRunTimes[def.id]
      if (t >= rs && t < re) {
        status = 'running'
        statusText = 'çalışıyor...'
      } else if (t >= re) {
        status = 'done'
        statusText = def.id === 'end' ? 'teslim ✓' : def.model
      }
    }

    return {
      def:
        !def.isMemoryNode && connectedMemoryCount > 0
          ? {
              ...def,
              memory: memoryRows.some(
                (r) => r.id === def.id && r.mode === 'Oku+Yaz',
              )
                ? 'Oku+Yaz'
                : def.memory,
            }
          : def,
      visible,
      appear,
      selected: selectedNodeId === def.id,
      status,
      statusText,
    }
  })

  const visibleCount = nodes.filter((n) => n.visible).length

  // Kenar görünürlüğü: genişletilmiş kenarlar YALNIZCA sağ tık bağlantısı tamamlandığında görünür!
  const edges: EdgeFrameState[] = FLOW_EDGES.map((def) => {
    let visible = true
    if (def.expandedOnly) {
      const wiredAt = def.wiredAt ?? 999
      visible = t >= wiredAt && t < 25.7
    }

    let pulse: number | null = null
    if (def.runWindow && t >= def.runWindow[0] && t <= def.runWindow[1]) {
      pulse = easeInOut(
        (t - def.runWindow[0]) / (def.runWindow[1] - def.runWindow[0]),
      )
    } else if (
      def.panoramaWindow &&
      t >= def.panoramaWindow[0] &&
      t <= def.panoramaWindow[1]
    ) {
      pulse = easeInOut(
        (t - def.panoramaWindow[0]) /
          (def.panoramaWindow[1] - def.panoramaWindow[0]),
      )
    }

    return { def, visible, pulse }
  })

  // Orijinal Olnoz üst durum çubuğu (sabit ve tutarlı)
  let modeBadge = '[ GEZİNME ]'
  let headerBadge: OrchestratorFrame['headerBadge'] = {
    text: '! 5 kutu eksik',
    tone: 'alert',
  }

  if (modelsConfigured) {
    headerBadge = { text: 'hazır', tone: 'ready' }
  }
  if (phase === 'running' || phase === 'panorama') {
    modeBadge = '[ ÇALIŞIYOR ]'
    headerBadge = { text: 'çalışıyor', tone: 'running' }
  } else if (liveWire) {
    modeBadge = '[ BAĞLA ]'
    headerBadge = { text: 'sağ tık · hedef seç', tone: 'ready' }
  } else if (memoryModalOpen) {
    modeBadge = '[ HAFIZA ]'
    headerBadge = {
      text: `${connectedMemoryCount}/5 hafıza bağlı`,
      tone: 'ready',
    }
  }

  let actionHint: string | null = null
  if (rightClicking) actionHint = 'Sağ tık · Bağla'
  else if (liveWire) actionHint = `→ ${liveWire.targetLabel}`

  return {
    t,
    phase,
    phaseLabel,
    modeBadge,
    headerBadge,
    mouse: {
      x: mousePos.x,
      y: mousePos.y,
      clicking,
      rightClicking,
      crosshair: Boolean(liveWire),
      actionHint,
    },
    camera,
    nodes,
    edges,
    liveWire,
    memoryModal,
    selectedNodeId,
    activePaletteKey,
    activeShortcut,
    nodeCount: visibleCount,
  }
}

/** Polyline boyunca (0..1) arası [x, y] noktasını döndürür. */
export function samplePolyline(
  points: [number, number][],
  u: number,
): [number, number] {
  if (points.length === 0) return [0, 0]
  if (points.length === 1) return points[0]
  let total = 0
  for (let i = 0; i < points.length - 1; i++) {
    total += Math.hypot(
      points[i + 1][0] - points[i][0],
      points[i + 1][1] - points[i][1],
    )
  }
  let remain = clamp01(u) * total
  for (let i = 0; i < points.length - 1; i++) {
    const a = points[i]
    const b = points[i + 1]
    const seg = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (remain <= seg || i === points.length - 2) {
      const f = seg === 0 ? 0 : clamp01(remain / seg)
      return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]
    }
    remain -= seg
  }
  return points[points.length - 1]
}
