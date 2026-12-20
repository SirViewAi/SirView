import { NAV } from '@/lib/content'
import { Logo } from '@/components/Logo'

export function SiteNav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 pt-4 sm:pt-5">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-2 px-3 sm:px-6">
        <a
          href="#top"
          aria-label="SirView — başa dön"
          className="pill inline-flex h-11 items-center rounded-full px-4 transition hover:bg-white"
        >
          <Logo />
        </a>

        <nav
          aria-label="Bölümler"
          className="pill hidden h-11 items-center rounded-full px-1.5 md:flex"
        >
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-3.5 py-2 text-[10.5px] font-medium tracking-[0.17em] text-ink/60 uppercase transition-colors hover:bg-ink/[0.05] hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="#kur"
          className="group inline-flex h-11 items-center gap-1.5 rounded-full bg-ink pr-4 pl-5 text-[13px] font-medium text-cream shadow-[0_10px_24px_-14px_rgba(20,20,19,0.7)] transition-colors hover:bg-[#24231f]"
        >
          Kur
          <span className="font-mono text-[12px] text-rust-bright transition-transform group-hover:translate-x-0.5">
            &gt;_
          </span>
        </a>
      </div>
    </header>
  )
}
