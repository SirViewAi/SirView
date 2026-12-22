import { useMemo, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { CellStage } from '@/components/CellField'
import { Button } from '@/components/ui/button'
import { QUANTS, quantFigure } from '@/lib/cells'
import { CRAFT_DETAILS } from '@/lib/catalog'
import { GITHUB_URL } from '@/lib/content'
import { useI18n } from '@/lib/i18n'
import { cn } from '@/lib/utils'

export function AtolyeSection() {
  const { lang, t } = useI18n()
  const isTr = lang === 'tr'
  const [quantId, setQuantId] = useState<string>('Q4_K_M')
  const quant = QUANTS.find((q) => q.id === quantId) ?? QUANTS[0]
  const figure = useMemo(() => quantFigure(quant.gib), [quant])
  const number = useMemo(() => new Intl.NumberFormat(lang, { maximumFractionDigits: 2 }), [lang])

  return (
    <section
      id="atolye"
      data-dark
      className="scroll-mt-16 bg-void py-20 text-paper sm:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
        <div className="relative z-[2] grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-end lg:gap-10">
          <h2 className="title-section lg:col-span-7">{t.atolye.headline}</h2>
          <p className="max-w-[52ch] text-[17px] leading-relaxed text-pretty text-paper/85 lg:col-span-5">
            {t.atolye.sub}
          </p>
        </div>

        {/* Birim grafik: turuncu blok model dosyasının kendisi, her hücre 32 MiB */}
        <figure className="mt-12 sm:mt-16">
          <CellStage figure={figure} className="aspect-[44/11]" />

          <div
            role="radiogroup"
            aria-label={t.cells.quantLabel}
            className="relative z-[2] mt-6 grid grid-cols-2 border-t border-white/25 sm:mt-8 lg:grid-cols-4"
          >
            {QUANTS.map((q) => {
              const active = q.id === quant.id
              return (
                <label
                  key={q.id}
                  className={cn(
                    'relative cursor-pointer py-4 pe-4 transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-signal-bright',
                    active ? 'text-paper' : 'text-paper/65 hover:text-paper',
                  )}
                >
                  <input
                    type="radio"
                    name="quant"
                    value={q.id}
                    checked={active}
                    onChange={() => setQuantId(q.id)}
                    className="sr-only"
                  />
                  <span
                    aria-hidden="true"
                    className={cn(
                      'absolute inset-x-0 -top-[2px] h-[3px] origin-left bg-signal-bright transition-transform duration-300',
                      active ? 'scale-x-100' : 'scale-x-0',
                    )}
                  />
                  <span dir="ltr" className="block text-start font-mono text-[14px] font-semibold font-stretch-[85%]">
                    {q.id}
                  </span>
                  <span className="mt-1 block font-mono text-[clamp(1.5rem,3vw,2.4rem)] leading-tight font-bold tracking-[-0.04em] font-stretch-[75%]">
                    {number.format(q.gib)} GiB
                  </span>
                  <span className="mt-1 block text-[14px]">
                    {number.format(q.bits)} {t.cells.quantBits}
                  </span>
                </label>
              )
            })}
          </div>
          <figcaption className="relative z-[2] mt-3 text-[14px] text-paper/70">
            {t.cells.quantUnit} {t.cells.quantSource}
          </figcaption>
        </figure>

        <div className="relative z-[2]">
          <div className="mt-16 grid grid-cols-1 gap-x-10 gap-y-12 sm:mt-24 lg:grid-cols-3">
            {t.atolye.craft.map((item, idx) => {
              const detail = CRAFT_DETAILS[idx]
              const specs = isTr ? detail.specsTr : detail.specsEn
              return (
                <article key={detail.id} className="grid content-start gap-y-0 border-t border-white/25 pt-5 lg:row-span-4 lg:grid-rows-subgrid">
                  <h3 className="title-item">{item.title}</h3>
                  <p className="mt-3 text-[16px] leading-relaxed text-paper/85">{item.desc}</p>
                  <p className="mt-3 text-[15px] leading-relaxed text-paper/68">
                    {isTr ? detail.noteTr : detail.noteEn}
                  </p>
                  <dl className="mt-6 text-[14px]">
                    {specs.map((spec) => (
                      <div key={spec.label} className="grid grid-cols-[5.5rem_1fr] gap-3 border-t border-white/12 py-2.5">
                        <dt className="text-paper/65">{spec.label}</dt>
                        <dd className="text-paper/90">{spec.value}</dd>
                      </div>
                    ))}
                  </dl>
                </article>
              )
            })}
          </div>

          <Button
            asChild
            className="mt-14 h-12 rounded-lg bg-paper px-6 text-[15px] font-semibold text-ink hover:bg-signal-bright"
          >
            <a href={GITHUB_URL} target="_blank" rel="noreferrer">
              {t.atolye.cta}
              <ArrowUpRight className="size-4" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
