import type { MouseEvent } from 'react'
import { ArrowUp, ArrowUpRight } from 'lucide-react'
import { useLenis } from 'lenis/react'
import { DiscordIcon } from '@/components/DiscordIcon'
import { Logo } from '@/components/Logo'
import { OlnozMark } from '@/components/OlnozLogo'
import { DISCORD_URL, GITHUB_URL, OLNOZ_VERSION } from '@/lib/content'
import { useI18n } from '@/lib/i18n'

export function SiteFooter() {
  const { t } = useI18n()
  const lenis = useLenis()

  const scrollToHash = (e: MouseEvent<HTMLAnchorElement | HTMLButtonElement>, href: string) => {
    e.preventDefault()
    if (href === '#top') {
      if (lenis) {
        lenis.scrollTo(0, { duration: 1.0 })
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
      return
    }
    const target = document.querySelector<HTMLElement>(href)
    if (!target) return
    if (lenis) {
      lenis.scrollTo(target, { offset: -64, duration: 1.05 })
    } else {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <footer className="relative border-t border-white/[0.1] bg-void text-cream">
      <div className="mx-auto max-w-[1280px] px-4 pt-12 pb-8 sm:px-6 sm:pt-16">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-xs">
            <a
              href="#top"
              onClick={(e) => scrollToHash(e, '#top')}
              aria-label={t.nav.backTop}
              className="inline-flex items-center"
            >
              <Logo className="text-cream" markClassName="text-rust-bright" />
            </a>
            <p className="mt-4 text-[14px] leading-relaxed text-cream/78">
              {t.footer.desc}
            </p>
            <p className="mt-4 inline-flex items-center gap-2 font-mono text-[12px] font-medium text-cream/78">
              <OlnozMark className="h-3 w-auto" />
              <span>Olnoz {OLNOZ_VERSION}</span>
              <span aria-hidden="true" className="text-white/35">
                ·
              </span>
              <span>Apache-2.0</span>
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-10 gap-y-8 sm:grid-cols-3 sm:gap-12">
            <div>
              <p className="font-mono text-[12px] font-medium text-cream/65">
                {t.footer.colOlnoz}
              </p>
              <ul className="mt-3.5 space-y-2.5 text-[14px] font-medium">
                <li>
                  <a
                    href="#akis"
                    onClick={(e) => scrollToHash(e, '#akis')}
                    className="inline-block py-0.5 text-cream/84 transition-colors hover:text-cream"
                  >
                    {t.footer.linkFlow}
                  </a>
                </li>
                <li>
                  <a
                    href="#ses"
                    onClick={(e) => scrollToHash(e, '#ses')}
                    className="inline-block py-0.5 text-cream/84 transition-colors hover:text-cream"
                  >
                    {t.footer.linkVoice}
                  </a>
                </li>
                <li>
                  <a
                    href="#olnoz"
                    onClick={(e) => scrollToHash(e, '#olnoz')}
                    className="inline-block py-0.5 text-cream/84 transition-colors hover:text-cream"
                  >
                    {t.footer.linkInstall}
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="font-mono text-[12px] font-medium text-cream/65">
                {t.footer.colCollective}
              </p>
              <ul className="mt-3.5 space-y-2.5 text-[14px] font-medium">
                <li>
                  <a
                    href="#atolye"
                    onClick={(e) => scrollToHash(e, '#atolye')}
                    className="inline-block py-0.5 text-cream/84 transition-colors hover:text-cream"
                  >
                    {t.footer.linkWorkshop}
                  </a>
                </li>
                <li>
                  <a
                    href={GITHUB_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 py-0.5 text-cream/84 transition-colors hover:text-cream"
                  >
                    GitHub <ArrowUpRight className="size-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href={DISCORD_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 py-0.5 text-cream/84 transition-colors hover:text-cream"
                  >
                    <DiscordIcon className="size-3.5" />
                    Discord <ArrowUpRight className="size-3.5" />
                  </a>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <p className="font-mono text-[12px] font-medium text-cream/65">
                {t.footer.colNav}
              </p>
              <div className="mt-3.5">
                <button
                  type="button"
                  onClick={(e) => scrollToHash(e, '#top')}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/[0.14] bg-white/[0.04] px-3 py-2 font-mono text-[12px] font-medium whitespace-nowrap text-cream/86 transition-colors hover:border-white/28 hover:bg-white/[0.08] hover:text-cream"
                >
                  <ArrowUp className="size-3.5 text-rust-bright" />
                  <span>{t.footer.backTopBtn}</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-white/[0.1] pt-6 font-mono text-[12px] font-medium text-cream/65 sm:mt-14 sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 SirView AI Engineering Collective</span>
          <span>{t.footer.rightNote}</span>
        </div>
      </div>
    </footer>
  )
}
