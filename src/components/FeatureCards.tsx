import { CellStage } from '@/components/CellField'
import { OrchestratorShowcase } from '@/components/OrchestratorShowcase'
import { FLOW_FIGURE, FLOW_GRID, FLOW_NODES } from '@/lib/cells'
import { FEATURES } from '@/lib/content'
import { useI18n } from '@/lib/i18n'
import { cn } from '@/lib/utils'

const MEMORY_TABLE_NAMES = ['sessions', 'checkpoints', 'routines'] as const

const { cols, rows, nodeCols, nodeRows } = FLOW_GRID

export function FeatureCards() {
  const { t } = useI18n()
  const [, shell, memory] = FEATURES

  const layers = [
    {
      ...t.features.items[1],
      tag: shell.tag,
      rows: t.features.shellSpecs.map((s) => [s.key, s.val]),
    },
    {
      ...t.features.items[2],
      tag: memory.tag,
      rows: MEMORY_TABLE_NAMES.map((name, i) => [name, t.features.memoryDetails[i]]),
    },
  ]

  return (
    <section id="akis" className="scroll-mt-16 bg-paper py-20 text-ink sm:py-28">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="relative z-[2] lg:col-span-5">
            <h2 className="title-section">{t.features.headline}</h2>
            <p className="mt-5 max-w-[40ch] text-[17px] leading-relaxed text-pretty text-ink/82">
              {t.features.sub}
            </p>
          </div>

          {/* Kayıttaki üç paralel grup: turuncu sinyal Start'tan üç kola aynı anda yayılır */}
          <CellStage figure={FLOW_FIGURE} className="aspect-[46/15] lg:col-span-7">
            {FLOW_NODES.map((node) => (
              <span
                key={`${node.c}-${node.r}`}
                className="absolute z-[2] hidden place-items-center sm:grid"
                style={{
                  left: `${(node.c / cols) * 100}%`,
                  top: `${(node.r / rows) * 100}%`,
                  width: `${(nodeCols / cols) * 100}%`,
                  height: `${(nodeRows / rows) * 100}%`,
                  opacity: 'var(--settled, 0)',
                }}
              >
                <span
                  className={cn(
                    'grid h-[calc(33.4%-1.5px)] w-[calc(77.8%-1.5px)] place-items-center font-mono text-[12px] leading-none font-semibold font-stretch-[80%]',
                    node.c === 0 ? 'bg-[#ff5a14] text-ink' : 'bg-ink text-paper',
                  )}
                >
                  {node.label}
                </span>
              </span>
            ))}
          </CellStage>
        </div>

        <div className="relative z-[2]">
          <div className="mt-12 overflow-hidden rounded-lg bg-panel sm:mt-16">
            <OrchestratorShowcase />
          </div>
          <p className="mt-5 max-w-[75ch] text-[16px] leading-relaxed text-ink/80">
            {t.features.items[0].desc}
          </p>

          <div className="mt-16 grid grid-cols-1 gap-14 sm:mt-24 lg:grid-cols-2 lg:gap-16">
            {layers.map((layer) => (
              <article key={layer.tag} className="flex flex-col">
                <h3 className="title-item">{layer.title}</h3>
                <p className="mt-1.5 font-mono text-[12.5px] text-signal font-stretch-[85%] [overflow-wrap:anywhere]">
                  {layer.tag}
                </p>
                <p className="mt-4 max-w-[58ch] flex-1 text-[16px] leading-relaxed text-ink/80">
                  {layer.desc}
                </p>
                <dl className="mt-7 border-t border-ink">
                  {layer.rows.map(([key, val]) => (
                    <div
                      key={key}
                      className="grid grid-cols-[8.5rem_minmax(0,1fr)] items-baseline gap-4 border-b border-ink/15 py-3"
                    >
                      <dt className="font-mono text-[12.5px] font-semibold font-stretch-[85%]">
                        {key}
                      </dt>
                      <dd className="text-[15px] text-ink/82">{val}</dd>
                    </div>
                  ))}
                </dl>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
