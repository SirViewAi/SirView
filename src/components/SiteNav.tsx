import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { motion } from 'motion/react'
import { Button } from '@/components/ui/button'
import { LanguageMenu } from '@/components/LanguageMenu'
import { GITHUB_URL } from '@/lib/content'
import { useI18n } from '@/lib/i18n'
import { Logo } from '@/components/Logo'
import { cn } from '@/lib/utils'

const SECTION_IDS = ['akis', 'ses', 'olnoz', 'atolye'] as const

export function SiteNav() {
  const { t } = useI18n()
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeId, setActiveId] = useState('')
  const [scrolled, setScrolled] = useState(false)

  const navItems = [
    { href: '#olnoz', label: t.nav.olnoz },
    { href: '#akis', label: t.nav.akis },
    { href: '#ses', label: t.nav.ses },
    { href: '#atolye', label: t.nav.atolye },
  ]

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 24)
      if (y < 120) setActiveId('')
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    const targets = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null,
    )
    if (targets.length === 0) {
      return () => window.removeEventListener('scroll', onScroll)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 120) {
          setActiveId('')
          return
        }
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id)
        }
      },
      { rootMargin: '-32% 0px -52% 0px', threshold: [0, 0.2, 0.5] },
    )

    for (const el of targets) observer.observe(el)
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 border-b bg-cream/92 backdrop-blur-md transition-colors duration-200',
        scrolled ? 'border-ink/[0.18]' : 'border-ink/[0.1]',
      )}
    >
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-4 px-4 sm:px-6">
        <a
          href="#top"
          aria-label={t.nav.backTop}
          onClick={() => setMenuOpen(false)}
          className="inline-flex shrink-0 items-center whitespace-nowrap transition-opacity hover:opacity-75"
        >
          <Logo />
        </a>

        <nav
          aria-label={t.nav.sectionsAria}
          className="hidden items-center gap-7 md:flex"
        >
          {navItems.map((item) => {
            const isActive = activeId === item.href.slice(1)
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'location' : undefined}
                className={cn(
                  'relative py-1 text-[14px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-ink',
                  isActive
                    ? 'text-ink'
                    : 'text-ink/80 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-ink after:transition-transform after:duration-200 hover:after:scale-x-100',
                )}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-rust"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  />
                )}
              </a>
            )
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <LanguageMenu />
          <Button
            asChild
            size="sm"
            className="h-9 rounded-lg bg-ink px-4 text-[13px] font-semibold text-cream hover:bg-ink/85"
          >
            <a href="#kur" onClick={() => setMenuOpen(false)}>
              {t.nav.install}
            </a>
          </Button>

          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="grid size-10 place-items-center rounded-lg border border-ink/15 bg-cream-soft text-ink transition-colors hover:bg-white md:hidden"
          >
            {menuOpen ? <X className="size-4.5" /> : <Menu className="size-4.5" />}
          </button>
        </div>
      </div>

      {/* Mobil çekmece menüsü */}
      {menuOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label={t.nav.mobileAria}
          className="border-t border-ink/[0.1] bg-cream/98 px-4 pt-2 pb-5 shadow-[0_24px_48px_-24px_rgba(18,18,17,0.28)] backdrop-blur-lg md:hidden"
        >
          <ul className="divide-y divide-ink/[0.08]">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-[48px] items-center justify-between text-[15.5px] font-medium text-ink transition-colors active:text-rust"
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-[11px] font-medium text-ink/55">
                    {item.href}
                  </span>
                </a>
              </li>
            ))}
            <li>
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noreferrer"
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[48px] items-center justify-between text-[15.5px] font-medium text-ink transition-colors active:text-rust"
              >
                <span>GitHub</span>
                <ArrowUpRight className="size-4 text-ink/65" />
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  )
}
