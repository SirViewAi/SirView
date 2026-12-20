import { ArrowUpRight } from 'lucide-react'
import { OlnozMark } from '@/components/OlnozLogo'
import { Logo } from '@/components/Logo'
import { GITHUB_URL, OLNOZ_VERSION } from '@/lib/content'
import { useI18n } from '@/lib/i18n'

export function SiteFooter() {
  const { t } = useI18n()
  const navItems = [
    { href: '#olnoz', label: t.nav.olnoz },
    { href: '#akis', label: t.nav.akis },
    { href: '#ses', label: t.nav.ses },
    { href: '#atolye', label: t.nav.atolye },
  ]
  return (
    <footer className="relative border-t border-white/[0.1] bg-void text-cream">
      <div className="mx-auto max-w-[1280px] px-4 pt-12 pb-8 sm:px-6 sm:pt-16">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-xs">
            <a
              href="#top"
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

          <div className="grid grid-cols-2 gap-x-8 gap-y-8 sm:grid-cols-3 sm:gap-10">
            <div>
              <p className="font-mono text-[12px] font-medium text-cream/68">
                {t.footer.colPage}
              </p>
              <ul className="mt-3.5 space-y-2.5 text-[14px] font-medium">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="inline-block py-0.5 text-cream/84 transition-colors hover:text-cream"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="font-mono text-[12px] font-medium text-cream/68">
                {t.footer.colOlnoz}
              </p>
              <ul className="mt-3.5 space-y-2.5 text-[14px] font-medium">
                <li>
                  <a
                    href="#kur"
                    className="inline-block py-0.5 text-cream/84 transition-colors hover:text-cream"
                  >
                    {t.footer.linkInstall}
                  </a>
                </li>
                <li>
                  <a
                    href="#akis"
                    className="inline-block py-0.5 text-cream/84 transition-colors hover:text-cream"
                  >
                    {t.footer.linkFlow}
                  </a>
                </li>
                <li>
                  <a
                    href="#ses"
                    className="inline-block py-0.5 text-cream/84 transition-colors hover:text-cream"
                  >
                    {t.footer.linkVoice}
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <p className="font-mono text-[12px] font-medium text-cream/68">
                {t.footer.colCollective}
              </p>
              <ul className="mt-3.5 space-y-2.5 text-[14px] font-medium">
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
                    href="#atolye"
                    className="inline-block py-0.5 text-cream/84 transition-colors hover:text-cream"
                  >
                    {t.footer.linkWorkshop}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-white/[0.1] pt-6 font-mono text-[12px] font-medium text-cream/68 sm:mt-14 sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 SirView AI Engineering Collective</span>
          <span>{t.footer.rightNote}</span>
        </div>
      </div>
    </footer>
  )
}
