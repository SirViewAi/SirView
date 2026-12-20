import { ArrowUpRight } from 'lucide-react'
import { OlnozMark } from '@/components/OlnozLogo'
import { Logo } from '@/components/Logo'
import { GITHUB_URL, NAV, OLNOZ_VERSION } from '@/lib/content'

export function SiteFooter() {
  return (
    <footer className="relative border-t border-white/[0.08] bg-[#0b0b0a] text-cream">
      <div className="mx-auto max-w-[1280px] px-4 pt-14 pb-8 sm:px-6 sm:pt-16">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-xs">
            <a
              href="#top"
              aria-label="SirView — başa dön"
              className="inline-flex items-center"
            >
              <Logo className="text-cream" markClassName="text-rust-bright" />
            </a>
            <p className="mt-4 text-[13.5px] leading-relaxed text-cream/45">
              AI engineering collective: kuantizasyon araştırması, GGUF byte
              cerrahisi, açık kaynak AI araçları.
            </p>
            <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-[10px] tracking-[0.12em] text-cream/50 uppercase">
              <OlnozMark className="h-3 w-auto" />
              Olnoz {OLNOZ_VERSION} · Apache-2.0
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            <div>
              <p className="font-mono text-[10px] tracking-[0.18em] text-cream/30 uppercase">
                Sayfa
              </p>
              <ul className="mt-4 space-y-2.5 text-[13.5px]">
                {NAV.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="text-cream/60 transition-colors hover:text-cream"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="font-mono text-[10px] tracking-[0.18em] text-cream/30 uppercase">
                Olnoz
              </p>
              <ul className="mt-4 space-y-2.5 text-[13.5px]">
                <li>
                  <a
                    href="#kur"
                    className="text-cream/60 transition-colors hover:text-cream"
                  >
                    Kurulum
                  </a>
                </li>
                <li>
                  <a
                    href="#akis"
                    className="text-cream/60 transition-colors hover:text-cream"
                  >
                    Flow Orkestratörü
                  </a>
                </li>
                <li>
                  <a
                    href="#ses"
                    className="text-cream/60 transition-colors hover:text-cream"
                  >
                    Sesli mod
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <p className="font-mono text-[10px] tracking-[0.18em] text-cream/30 uppercase">
                Kolektif
              </p>
              <ul className="mt-4 space-y-2.5 text-[13.5px]">
                <li>
                  <a
                    href={GITHUB_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-cream/60 transition-colors hover:text-cream"
                  >
                    GitHub <ArrowUpRight className="size-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href="#atolye"
                    className="text-cream/60 transition-colors hover:text-cream"
                  >
                    Atölye
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-white/[0.07] pt-6 font-mono text-[10px] tracking-[0.12em] text-cream/30 uppercase sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 SirView AI Engineering Collective</span>
          <span>Olnoz terminal-native CLI kod ajanı · Türkçe</span>
        </div>
      </div>
    </footer>
  )
}
