import { useEffect, useMemo, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import {
  CANVAS_W,
  evaluateOrchestratorFrame,
  LOOP_DURATION,
  PALETTE_ITEMS,
  samplePolyline,
  STAGE_H,
  STAGE_W,
  type NodeTone,
  type OrchestratorPhase,
} from '@/lib/orchestratorChoreography'
import { cn } from '@/lib/utils'

const PHASE_STEPS: { id: OrchestratorPhase; label: string; seekTo: number }[] = [
  { id: 'setup', label: '01 Model', seekTo: 2.2 },
  { id: 'running', label: '02 Çalıştır', seekTo: 8.3 },
  { id: 'wiring', label: '03 Sağ Tık Bağla', seekTo: 12.8 },
  { id: 'memory', label: '04 2-Beyin Hafıza', seekTo: 19.8 },
  { id: 'panorama', label: '05 Geniş Akış', seekTo: 23.2 },
]

const TONE_BORDER: Record<NodeTone, string> = {
  green: 'border-[#6fbf8f]/75',
  neutral: 'border-[#6b6963]/80',
  amber: 'border-[#c8a253]/85',
  // Orijinal Olnoz 2-Beyin Hafıza çerçevesi temiz nötr açık gri çizgilidir
  teal: 'border-[#9c9a92]/85',
  rust: 'border-[#d45532]/85',
}

const TONE_ICON: Record<NodeTone, string> = {
  green: 'text-[#6fbf8f]',
  neutral: 'text-[#b5b2a8]',
  amber: 'text-[#d8b15f]',
  // Orijinal Olnoz 2-Beyin Hafıza nokta rengi (yumuşak adaçayı-teal)
  teal: 'text-[#68a89a]',
  rust: 'text-[#df6c3d]',
}

function polylinePath(points: [number, number][]) {
  if (points.length === 0) return ''
  return points
    .map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x} ${y}`)
    .join(' ')
}

function arrowHeadPoints(from: [number, number], to: [number, number]) {
  const dist = Math.hypot(to[0] - from[0], to[1] - from[1])
  if (dist < 4) return null
  const ang = Math.atan2(to[1] - from[1], to[0] - from[0])
  const size = 6.5
  const x1 = to[0] - size * Math.cos(ang - Math.PI / 6)
  const y1 = to[1] - size * Math.sin(ang - Math.PI / 6)
  const x2 = to[0] - size * Math.cos(ang + Math.PI / 6)
  const y2 = to[1] - size * Math.sin(ang + Math.PI / 6)
  return `${to[0]},${to[1]} ${x1.toFixed(1)},${y1.toFixed(1)} ${x2.toFixed(1)},${y2.toFixed(1)}`
}

/**
 * Orijinal Olnoz Flow Orkestratörü TUI arayüzünün sakin, kamera takipli canlı animasyonu:
 * - Kutular otomatik bağlanmaz; sağ tık + hedef tıklamasıyla tek tek bağlanır.
 * - 2-Beyin Hafıza hiçbir kutuya okla bağlanmaz, bağımsız durur ve HAFIZA panelinden yönetilir.
 */
export function OrchestratorDemo() {
  const viewportRef = useRef<HTMLDivElement>(null)
  const [size, setSize] = useState({ w: 710, h: 393 })
  const [playing, setPlaying] = useState(
    () =>
      typeof window === 'undefined' ||
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const [timeSec, setTimeSec] = useState(() =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 23.2
      : 0,
  )

  const timeRef = useRef(timeSec)
  const playingRef = useRef(playing)

  useEffect(() => {
    playingRef.current = playing
  }, [playing])

  useEffect(() => {
    const el = viewportRef.current
    if (!el) return
    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect
      if (width > 10 && height > 10) {
        setSize({ w: width, h: height })
      }
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    const el = viewportRef.current
    if (!el) return
    let inView = true
    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting
      },
      { rootMargin: '120px' },
    )
    io.observe(el)

    let raf = 0
    let last = performance.now()
    let accum = 0

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick)
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      if (!playingRef.current || !inView) return

      timeRef.current = (timeRef.current + dt) % LOOP_DURATION
      accum += dt
      if (accum >= 1 / 32) {
        accum = 0
        setTimeSec(timeRef.current)
      }
    }

    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
    }
  }, [])

  const frame = useMemo(() => evaluateOrchestratorFrame(timeSec), [timeSec])
  const selectedNode =
    frame.nodes.find((n) => n.def.id === frame.selectedNodeId) ?? frame.nodes[0]

  // Kamera dönüşümü: masaüstünde 1120x620 tam sahne, mobilde düğüm tuvaline (860px) akıllı odak
  const isCompact = size.w < 560
  const effectiveW = isCompact ? CANVAS_W : STAGE_W
  const baseScale = Math.min(size.w / effectiveW, size.h / STAGE_H)
  const scale = baseScale * (isCompact ? Math.min(frame.camera.zoom, 1.18) : frame.camera.zoom)
  const scaledW = STAGE_W * scale
  const scaledH = STAGE_H * scale
  const targetCamX = isCompact
    ? Math.min(frame.camera.x, CANVAS_W / 2 + 120)
    : frame.camera.x
  const rawTx = size.w / 2 - targetCamX * scale
  const rawTy = size.h / 2 - frame.camera.y * scale
  const tx =
    scaledW <= size.w
      ? (size.w - scaledW) / 2
      : Math.max(size.w - scaledW, Math.min(0, rawTx))
  const ty =
    scaledH <= size.h
      ? (size.h - scaledH) / 2
      : Math.max(size.h - scaledH, Math.min(0, rawTy))

  const jumpToPhase = (seekTo: number) => {
    timeRef.current = seekTo
    setTimeSec(seekTo)
  }

  return (
    <div
      data-testid="orchestrator-demo"
      data-phase={frame.phase}
      className="flex flex-col"
    >
      {/* Kamera kırpma alanı: mobilde rahat okunan 285px çerçeve, masaüstünde 520px sinema çerçevesi */}
      <div
        ref={viewportRef}
        className="relative h-[285px] w-full overflow-hidden bg-[#0b0b0a] select-none sm:aspect-[56/31] sm:h-auto lg:aspect-auto lg:h-[520px]"
      >
        {/* Sanal 1120x620 orijinal Olnoz TUI sahnesi */}
        <div
          style={{
            width: STAGE_W,
            height: STAGE_H,
            transform: `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`,
            transformOrigin: '0 0',
          }}
          className="absolute top-0 left-0 bg-[#0b0b0a] font-mono text-[#eceae2] will-change-transform"
        >
          {/* Üst TUI durum çubuğu — orijinal Olnoz tasarımına birebir */}
          <div className="flex h-[34px] items-center justify-between border-b border-white/[0.06] bg-[#0e0e0d] px-3.5 text-[12px]">
            <div className="flex items-center gap-2.5">
              <span className="text-[#df6c3d]">◇</span>
              <span className="font-semibold tracking-[0.22em] text-white">
                olnoz
              </span>
              <span className="text-[#8a8880]">flow · default</span>
              {frame.headerBadge && (
                <span
                  className={cn(
                    'px-2 py-0.5 text-[11px] transition-colors duration-200',
                    frame.headerBadge.tone === 'alert' &&
                      'bg-[#d45532] font-semibold text-[#0c0c0b]',
                    frame.headerBadge.tone === 'ready' &&
                      'border border-white/12 bg-white/[0.03] text-[#a7a49b]',
                    frame.headerBadge.tone === 'running' &&
                      'border border-[#c8a253]/40 bg-[#1a160f] text-[#d8b15f]',
                  )}
                >
                  {frame.headerBadge.text}
                </span>
              )}
            </div>

            <div className="flex items-center gap-3.5 text-[11.5px]">
              <span className="text-[#d6d4cc]">{frame.modeBadge}</span>
              <span className="text-[#6e6c65]">v0.4.2</span>
              <span className="flex items-center gap-1.5 text-[#8a8880]">
                <span className="inline-block size-2 rounded-full bg-[#6fbf8f]" />
                online
              </span>
            </div>
          </div>

          {/* Orta alan: Sol noktalı düğüm tuvali + Sağ Ekle/Seçili paneli */}
          <div className="relative flex h-[552px]">
            {/* Sol akış tuvali */}
            <div
              style={{
                width: CANVAS_W,
                backgroundImage:
                  'radial-gradient(rgba(255,255,255,0.11) 1px, transparent 1px)',
                backgroundSize: '24px 24px',
              }}
              className="relative h-full overflow-hidden bg-[#0b0b0a]"
            >
              {/* SVG bağlantılar, canlı sağ tık önizleme çizgisi ve yürütme paketleri */}
              <svg
                width={CANVAS_W}
                height={552}
                viewBox={`0 0 ${CANVAS_W} 552`}
                className="pointer-events-none absolute inset-0"
              >
                {frame.edges.map((edge) => {
                  if (!edge.visible) return null
                  const d = polylinePath(edge.def.points)
                  const stroke =
                    edge.def.tone === 'rust'
                      ? '#d45532'
                      : edge.def.tone === 'pass'
                        ? edge.pulse !== null
                          ? '#7ac998'
                          : '#9c9a92'
                        : edge.pulse !== null
                          ? '#eceae2'
                          : '#7c7a74'

                  const lastIdx = edge.def.points.length - 1
                  const arrowPts = arrowHeadPoints(
                    edge.def.points[lastIdx - 1],
                    edge.def.points[lastIdx],
                  )

                  const pulsePos =
                    edge.pulse !== null
                      ? samplePolyline(edge.def.points, edge.pulse)
                      : null

                  return (
                    <g key={edge.def.id}>
                      <path
                        d={d}
                        fill="none"
                        stroke={stroke}
                        strokeWidth={edge.pulse !== null ? 1.8 : 1.25}
                      />
                      {arrowPts && (
                        <polygon points={arrowPts} fill={stroke} />
                      )}
                      {pulsePos && (
                        <g>
                          <circle
                            cx={pulsePos[0]}
                            cy={pulsePos[1]}
                            r={6}
                            fill={
                              edge.def.tone === 'pass'
                                ? 'rgba(111,191,143,0.32)'
                                : 'rgba(223,108,61,0.3)'
                            }
                          />
                          <rect
                            x={pulsePos[0] - 3}
                            y={pulsePos[1] - 3}
                            width={6}
                            height={6}
                            fill={
                              edge.def.tone === 'pass' ? '#7ed6a1' : '#f08758'
                            }
                          />
                        </g>
                      )}
                    </g>
                  )
                })}

                {/* Sağ tık ile hedef kutuyu seçerken çıkan canlı bağlantı önizlemesi */}
                {frame.liveWire && (
                  <g data-testid="live-wire">
                    <line
                      x1={frame.liveWire.from[0]}
                      y1={frame.liveWire.from[1]}
                      x2={frame.liveWire.to[0]}
                      y2={frame.liveWire.to[1]}
                      stroke="#d8b15f"
                      strokeWidth={1.5}
                      strokeDasharray="5 4"
                    />
                    <circle
                      cx={frame.liveWire.from[0]}
                      cy={frame.liveWire.from[1]}
                      r={3.5}
                      fill="#d8b15f"
                    />
                    {(() => {
                      const liveArrow = arrowHeadPoints(
                        frame.liveWire.from,
                        frame.liveWire.to,
                      )
                      return liveArrow ? (
                        <polygon points={liveArrow} fill="#d8b15f" />
                      ) : null
                    })()}
                  </g>
                )}
              </svg>

              {/* PASS ▶ etiketi (orijinal Olnoz ekran görüntüsündekiyle birebir) */}
              <div
                style={{ left: 222, top: 432 }}
                className={cn(
                  'pointer-events-none absolute z-10 px-1.5 py-0.5 text-[11px] font-bold tracking-[0.04em] transition-colors duration-200',
                  frame.edges.find((e) => e.def.id === 'decision-reviewer')
                    ?.pulse !== null
                    ? 'bg-[#7cd49d] text-[#090908]'
                    : 'bg-[#6eb088] text-[#0c0c0b]',
                )}
              >
                PASS ▶
              </div>

              {/* TUI Düğüm Kutuları */}
              {frame.nodes.map((node) => {
                if (!node.visible) return null
                const isMemory = Boolean(node.def.isMemoryNode)
                const isRunning = !isMemory && node.status === 'running'
                const isDone = !isMemory && node.status === 'done'

                return (
                  <div
                    key={node.def.id}
                    data-node-id={node.def.id}
                    style={{
                      left: node.def.x,
                      top: node.def.y,
                      width: node.def.w,
                      height: node.def.h,
                      opacity: node.appear,
                      transform: `scale(${(0.95 + 0.05 * node.appear).toFixed(3)})`,
                    }}
                    className={cn(
                      'absolute rounded-[2px] border bg-[#10100f] px-3 pt-2.5 pb-2 transition-colors duration-150',
                      isMemory
                        ? node.selected
                          ? 'border-[#b5b2a8] bg-[#121211]'
                          : TONE_BORDER.teal
                        : isRunning
                          ? 'border-[#df6c3d] bg-[#171311]'
                          : isDone
                            ? 'border-[#6fbf8f] bg-[#101512]'
                            : node.selected
                              ? 'border-[#eceae2] bg-[#151513]'
                              : TONE_BORDER[node.def.tone],
                    )}
                  >
                    {/* Üst sağ çerçeve çentiği: [ 01 ] */}
                    <span
                      className={cn(
                        'absolute -top-[9px] right-2.5 bg-[#0b0b0a] px-1.5 text-[10.5px] leading-none',
                        isMemory
                          ? 'text-[#a7a49b]'
                          : isRunning
                            ? 'text-[#df6c3d]'
                            : isDone
                              ? 'text-[#6fbf8f]'
                              : 'text-[#7c7a74]',
                      )}
                    >
                      [ {node.def.idx} ]
                    </span>

                    {/* Düğüm başlığı */}
                    <div className="flex items-center gap-1.5 text-[12.5px] font-semibold leading-none text-[#f2f0e8]">
                      <span
                        className={cn(
                          'text-[11px]',
                          isMemory
                            ? TONE_ICON.teal
                            : isRunning
                              ? 'text-[#df6c3d]'
                              : isDone
                                ? 'text-[#6fbf8f]'
                                : TONE_ICON[node.def.tone],
                        )}
                      >
                        {isDone ? '✓' : node.def.icon}
                      </span>
                      <span className="truncate">{node.def.label}</span>
                    </div>

                    {/* Alt model / bağlı kutu etiketi */}
                    <div className="mt-2">
                      {isMemory ? (
                        <span
                          className={cn(
                            'inline-block truncate text-[10.5px] leading-none',
                            frame.memoryModal.connectedCount > 0
                              ? 'text-[#84bcae]'
                              : 'text-[#8d8a82]',
                          )}
                        >
                          {node.statusText}
                        </span>
                      ) : node.status === 'missing' ? (
                        <span className="inline-block bg-[#d45532] px-1.5 py-0.5 text-[10.5px] leading-none font-semibold text-[#0c0c0b]">
                          ! model yok
                        </span>
                      ) : isRunning ? (
                        <span className="inline-block text-[10.5px] leading-none text-[#f08758]">
                          ● {node.statusText}
                        </span>
                      ) : isDone ? (
                        <span className="inline-block truncate text-[10.5px] leading-none text-[#78c996]">
                          {node.statusText}
                        </span>
                      ) : (
                        <span className="inline-block truncate text-[10.5px] leading-none text-[#8d8a82]">
                          {node.statusText}
                        </span>
                      )}
                    </div>
                  </div>
                )
              })}

              {/* Orijinal Olnoz HAFIZA paneli (2-Beyin Hafıza kutusunun hemen altında açılır) */}
              {frame.memoryModal.open && (
                <div
                  data-testid="hafiza-modal"
                  style={{ left: 238, top: 140, width: 576 }}
                  className="absolute z-20 rounded-[2px] border border-[#5e5c56] bg-[#0b0b0a] px-4 pt-3.5 pb-3 shadow-[0_14px_38px_rgba(0,0,0,0.88)]"
                >
                  <span className="absolute -top-[9px] left-3 bg-[#0b0b0a] px-1.5 text-[11.5px] leading-none font-bold tracking-[0.04em] text-[#f2f0e8]">
                    HAFIZA
                  </span>

                  <div className="text-[12.5px] font-semibold text-[#f2f0e8]">
                    2-Beyin Hafıza · {frame.memoryModal.connectedCount}/
                    {frame.memoryModal.totalCount} kutu bağlı
                  </div>
                  <div className="mt-0.5 text-[11.5px] text-[#7c7a74]">
                    hafıza DB: hazır · sim store: yok
                  </div>

                  <ul className="mt-3 space-y-1 text-[12px]">
                    {frame.memoryModal.rows.map((row) => {
                      const activeMode = row.mode === 'Oku+Yaz'
                      return (
                        <li
                          key={row.id}
                          className={cn(
                            'flex items-center gap-3 px-1 py-0.5',
                            row.focused && 'bg-white/[0.08]',
                          )}
                        >
                          <span
                            className={cn(
                              'inline-flex w-[86px] items-center gap-1.5 text-[11.5px]',
                              activeMode
                                ? 'text-[#68a89a]'
                                : 'text-[#6e6c65]',
                            )}
                          >
                            <span>{activeMode ? '●' : '○'}</span>
                            <span>{row.mode}</span>
                          </span>
                          <span className="font-semibold text-[#f2f0e8]">
                            {row.label} ({row.code})
                          </span>
                        </li>
                      )
                    })}
                  </ul>

                  <div className="mt-3.5 border-t border-white/[0.06] pt-2 text-[10.5px] text-[#7c7a74]">
                    Space/←/→ değiştir · A hepsi Oku+Yaz · R hepsi Oku · N
                    hiçbiri · Esc kapat
                  </div>
                </div>
              )}
            </div>

            {/* Sağ TUI paneli: Ekle (1-9, 0) + Seçili denetçi */}
            <aside className="flex w-[260px] shrink-0 flex-col border-l border-white/[0.12] bg-[#0e0e0d] p-3 text-[11.5px] leading-[1.45]">
              <div className="font-semibold text-[#eceae2]">Ekle (1-9, 0)</div>
              <ul className="mt-1.5 space-y-0.5">
                {PALETTE_ITEMS.map((p) => {
                  const active = frame.activePaletteKey === p.key
                  return (
                    <li
                      key={p.key}
                      className={cn(
                        'flex items-center gap-2 rounded-[2px] px-1.5 py-0.5 transition-colors duration-150',
                        active
                          ? 'bg-white/[0.12] text-white'
                          : 'text-[#b5b2a8]',
                      )}
                    >
                      <span className="text-[#6e6c65]">[{p.key}]</span>
                      <span className={TONE_ICON[p.tone]}>{p.icon}</span>
                      <span className="truncate">{p.label}</span>
                    </li>
                  )
                })}
              </ul>

              <div className="my-3 h-px bg-white/[0.12]" />

              {/* Canlı Seçili paneli */}
              <div>
                <div className="font-semibold text-[#eceae2]">Seçili</div>
                <div className="mt-1 font-semibold text-white">
                  {selectedNode.def.label}
                </div>
                <div className="mt-0.5 flex items-center gap-1.5">
                  <span className={TONE_ICON[selectedNode.def.tone]}>
                    {selectedNode.def.icon}
                  </span>
                  <span className="text-[#c6c4bc]">
                    {selectedNode.def.roleLabel}
                  </span>
                </div>

                <div className="mt-2">
                  {selectedNode.def.isMemoryNode ? (
                    <span className="inline-block bg-[#161c1a] px-1.5 py-0.5 text-[10.5px] text-[#84bcae]">
                      {selectedNode.statusText}
                    </span>
                  ) : selectedNode.status === 'missing' ? (
                    <span className="inline-block bg-[#d45532] px-1.5 py-0.5 text-[10.5px] font-semibold text-[#0c0c0b]">
                      ! model yok
                    </span>
                  ) : (
                    <span className="inline-block bg-[#1b241f] px-1.5 py-0.5 text-[10.5px] text-[#78c996]">
                      {selectedNode.def.model}
                    </span>
                  )}
                </div>

                <div className="mt-2.5 space-y-0.5 text-[11px] text-[#8a8880]">
                  <div>Mod: Zorunlu</div>
                  <div>Hafıza: {selectedNode.def.memory}</div>
                  <div className="pt-1 text-[#6e6c65]">
                    Çift Tık/Enter: Ayarla
                  </div>
                </div>
              </div>
            </aside>
          </div>

          {/* Alt TUI kısayol çubuğu — orijinal Olnoz ekran görüntüsüyle birebir */}
          <div className="flex h-[34px] items-center justify-between border-t border-white/[0.08] bg-[#0d0d0c] px-3.5 text-[11px] text-[#8a8880]">
            <div className="flex items-center gap-2.5 whitespace-nowrap">
              <span>Sürükle: Taşı</span>
              <span className="text-white/20">·</span>
              <span>1-9: Ekle</span>
              <span className="text-white/20">·</span>
              <span
                className={cn(
                  'px-1 py-0.5 transition-colors duration-150',
                  frame.activeShortcut === 'run'
                    ? 'bg-[#df6c3d] font-semibold text-[#0b0b0a]'
                    : 'text-[#b5b2a8]',
                )}
              >
                P/F5: Çalıştır
              </span>
              <span className="text-white/20">·</span>
              <span>A: Oto-Bağla</span>
              <span className="text-white/20">·</span>
              <span>V: Çıktı</span>
              <span className="text-white/20">·</span>
              <span>Ctrl+S: Kaydet</span>
              <span className="text-white/20">·</span>
              <span>?: Yardım</span>
              <span className="text-white/20">·</span>
              <span>Q: Çık</span>
            </div>
            <span className="text-[#5e5c56]">olnoz core</span>
          </div>

          {/* Görünür fare imleci, orijinal amber '+' nişangâhı ve sağ tık göstergesi */}
          <div
            style={{
              transform: `translate3d(${frame.mouse.x.toFixed(1)}px, ${(frame.mouse.y + 34).toFixed(1)}px, 0)`,
            }}
            className="pointer-events-none absolute top-0 left-0 z-30 will-change-transform"
          >
            {/* Orijinal Olnoz amber '+' imleç artısı (sağ tıkla bağlarken görünür) */}
            {frame.mouse.crosshair && (
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                className="absolute -top-2 -left-2"
              >
                <line
                  x1="8"
                  y1="1"
                  x2="8"
                  y2="15"
                  stroke="#d8b15f"
                  strokeWidth="1.4"
                />
                <line
                  x1="1"
                  y1="8"
                  x2="15"
                  y2="8"
                  stroke="#d8b15f"
                  strokeWidth="1.4"
                />
              </svg>
            )}

            {/* Sol tıklama halkası */}
            {frame.mouse.clicking && (
              <span className="absolute -top-3 -left-3 block size-6 rounded-full border border-[#eceae2]/80 bg-white/10" />
            )}

            {/* Sağ tıklama halkası (bağlantı başlatma) */}
            {frame.mouse.rightClicking && (
              <span className="absolute -top-3.5 -left-3.5 block size-7 rounded-full border border-[#d8b15f] bg-[#d8b15f]/15" />
            )}

            {/* Fare oku */}
            <svg
              width="19"
              height="21"
              viewBox="0 0 20 22"
              fill="none"
              style={{
                transform:
                  frame.mouse.clicking || frame.mouse.rightClicking
                    ? 'scale(0.88)'
                    : 'scale(1)',
                filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.85))',
              }}
            >
              <path
                d="M2 1.5L2 17.5L6.2 13.6L9.4 20L11.8 18.8L8.6 12.4L14.8 12.4L2 1.5Z"
                fill="#faf9f6"
                stroke="#0b0b0a"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
            </svg>

            {/* Sağ tık / hedef bağlantı mikro etiketi */}
            {frame.mouse.actionHint && (
              <div className="absolute top-4 left-4 whitespace-nowrap rounded-[2px] border border-[#d8b15f]/60 bg-[#12110e]/95 px-1.5 py-0.5 text-[10px] text-[#e8ca85] shadow-md">
                {frame.mouse.actionHint}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Sakin sahne aşama denetçisi: mobilde tek satır yatay kaydırılabilir şerit */}
      <div className="flex items-center justify-between gap-2 border-t border-white/[0.1] bg-[#10100f] px-3 py-2.5 sm:px-6">
        <div
          role="group"
          aria-label="Orkestratör animasyon aşamaları"
          className="flex min-w-0 flex-1 items-center gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {PHASE_STEPS.map((step) => {
            const active = frame.phase === step.id
            return (
              <button
                key={step.id}
                type="button"
                onClick={() => jumpToPhase(step.seekTo)}
                className={cn(
                  'shrink-0 rounded-md px-2.5 py-1.5 font-mono text-[11.5px] font-medium whitespace-nowrap transition-colors duration-150',
                  active
                    ? 'bg-white/[0.14] text-cream'
                    : 'text-cream/72 hover:bg-white/[0.06] hover:text-cream',
                )}
              >
                {step.label}
              </button>
            )
          })}
        </div>

        <div className="flex shrink-0 items-center gap-3 pl-1">
          <span className="hidden font-mono text-[11.5px] font-medium tabular-nums text-cream/72 sm:inline">
            {frame.nodeCount} düğüm · {frame.camera.zoom.toFixed(2)}×
          </span>
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? 'Animasyonu duraklat' : 'Animasyonu oynat'}
            className="inline-flex h-8 items-center gap-1.5 rounded-md border border-white/18 bg-white/[0.04] px-2.5 font-mono text-[11.5px] font-medium text-cream/90 transition-colors duration-150 hover:border-white/30 hover:text-cream"
          >
            {playing ? (
              <>
                <Pause className="size-3" />
                <span>Duraklat</span>
              </>
            ) : (
              <>
                <Play className="size-3" />
                <span>Oynat</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}
