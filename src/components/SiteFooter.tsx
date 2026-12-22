import { useMemo, type MouseEvent } from 'react'
import { ArrowUp, ArrowUpRight } from 'lucide-react'
import { CellStage } from '@/components/CellField'
import { DiscordIcon } from '@/components/DiscordIcon'
import { wordFigure } from '@/lib/cells'
import { DISCORD_URL, GITHUB_URL, OLNOZ_VERSION } from '@/lib/content'
import { useI18n } from '@/lib/i18n'
import { useScrollTo } from '@/lib/useScrollTo'

const linkClass =
  'inline-flex min-h-11 items-center gap-1.5 text-[16px] font-medium text-paper/85 underline-offset-4 hover:text-paper hover:underline'

export function SiteFooter() {
  const { t } = useI18n()
  const scrollTo = useScrollTo()
  const figure = useMemo(() => wordFigure('sirview', 'base'), [])

  const go = (hash: string) => (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    scrollTo(hash)
  }

  const pageLinks = [
    { href: '#akis', label: t.footer.linkFlow },
    { href: '#ses', label: t.footer.linkVoice },
    { href: '#kur', label: t.footer.linkInstall },
    { href: '#atolye', label: t.footer.linkWorkshop },
  ]

  return (
    <footer data-dark className="border-t border-white/15 bg-void pt-14 pb-8 text-paper sm:pt-20">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
        <div className="relative z-[2] flex flex-col justify-between gap-10 md:flex-row">
          <div>
            <p className="max-w-[44ch] text-[17px] leading-relaxed text-paper/85">{t.footer.desc}</p>
            <p className="mt-3 text-[15px] text-paper/65">Olnoz {OLNOZ_VERSION}, Apache-2.0</p>
          </div>

          <div className="grid grid-cols-2 gap-x-12 sm:gap-x-20">
            <ul>
              {pageLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} onClick={go(link.href)} className={linkClass}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <ul>
              <li>
                <a href={GITHUB_URL} target="_blank" rel="noreferrer" className={linkClass}>
                  GitHub <ArrowUpRight className="size-4" />
                </a>
              </li>
              <li>
                <a href={DISCORD_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  <DiscordIcon className="size-4" />
                  Discord <ArrowUpRight className="size-4" />
                </a>
              </li>
              <li>
                <a href="#top" onClick={go('#top')} className={linkClass}>
                  {t.footer.backTopBtn} <ArrowUp className="size-4" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <CellStage figure={figure} label="sirview" className="mt-16 aspect-[62/11] sm:mt-24" />

        <p className="relative z-[2] mt-8 text-[14px] text-paper/65">
          © 2026 SirView AI Engineering Collective
        </p>
      </div>
    </footer>
  )
}
