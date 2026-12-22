import { useEffect, useState, type MouseEvent } from 'react'
import Drawer from '@mui/material/Drawer'
import Tooltip from '@mui/material/Tooltip'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { motion } from 'motion/react'
import { DiscordIcon } from '@/components/DiscordIcon'
import { Button } from '@/components/ui/button'
import { LanguageMenu } from '@/components/LanguageMenu'
import { Logo } from '@/components/Logo'
import { isDarkSection, NAV_ORDER } from '@/lib/catalog'
import { DISCORD_URL, GITHUB_URL } from '@/lib/content'
import { ScrollTrigger } from '@/lib/gsap'
import { useI18n } from '@/lib/i18n'
import { useScrollTo } from '@/lib/useScrollTo'
import { cn } from '@/lib/utils'

export function SiteNav() {
  const { lang, t, dir } = useI18n()
  const scrollTo = useScrollTo()
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeId, setActiveId] = useState('')
  const [darkHeader, setDarkHeader] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  // Sayfa akışıyla birebir uyumlu navigasyon sırası: Akış → Ses → Kurulum → Atölye
  const navItems = [
    { id: 'akis', href: '#akis', label: t.nav.akis },
    { id: 'ses', href: '#ses', label: t.nav.ses },
    { id: 'olnoz', href: '#olnoz', label: t.nav.olnoz },
    { id: 'atolye', href: '#atolye', label: t.nav.atolye },
  ] as const

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 24)
      if (y < 140) {
        setActiveId('')
        setDarkHeader(false)
      }
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    // GSAP ScrollTrigger: hem aktif bölüm çizgisi hem koyu/açık üst çubuk geçişi
    const triggers: ScrollTrigger[] = []
    for (const id of NAV_ORDER) {
      const el = document.getElementById(id)
      if (!el) continue

      triggers.push(
        ScrollTrigger.create({
          trigger: el,
          start: 'top 72px',
          end: 'bottom 72px',
          onEnter: () => setDarkHeader(isDarkSection(id)),
          onEnterBack: () => setDarkHeader(isDarkSection(id)),
          onLeaveBack: () => {
            if (id === 'akis') setDarkHeader(false)
          },
        }),
      )

      triggers.push(
        ScrollTrigger.create({
          trigger: el,
          start: 'top 42%',
          end: 'bottom 42%',
          onEnter: () => setActiveId(id),
          onEnterBack: () => setActiveId(id),
        }),
      )
    }

    return () => {
      window.removeEventListener('scroll', onScroll)
      for (const st of triggers) st.kill()
    }
  }, [])

  useEffect(() => {
    const id = requestAnimationFrame(() => ScrollTrigger.refresh())
    return () => cancelAnimationFrame(id)
  }, [lang])

  const scrollToHash = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!href.startsWith('#')) return
    e.preventDefault()
    setMenuOpen(false)
    scrollTo(href)
  }

  return (
    <header
      data-header-theme={darkHeader ? 'dark' : 'light'}
      className={cn(
        'fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300',
        darkHeader
          ? 'border-white/15 bg-void text-paper'
          : scrolled
            ? 'border-ink/20 bg-paper text-ink'
            : 'border-transparent bg-paper text-ink',
      )}
    >
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-3 md:gap-8 px-4 sm:px-6">
        <a
          href="#top"
          aria-label={t.nav.backTop}
          onClick={(e) => scrollToHash(e, '#top')}
          className="inline-flex h-11 shrink-0 items-center whitespace-nowrap"
        >
          <Logo
            className={darkHeader ? 'text-paper' : 'text-ink'}
            markClassName={darkHeader ? 'text-signal-bright' : 'text-signal'}
          />
        </a>

        <nav
          aria-label={t.nav.sectionsAria}
          className="hidden items-center gap-7 md:flex"
        >
          {navItems.map((item) => {
            const isActive = activeId === item.id
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => scrollToHash(e, item.href)}
                aria-current={isActive ? 'location' : undefined}
                className={cn(
                  'relative py-1 text-[14px] font-medium whitespace-nowrap shrink-0 transition-colors duration-200',
                  darkHeader
                    ? isActive
                      ? 'text-paper'
                      : 'text-paper/75 hover:text-paper'
                    : isActive
                      ? 'text-ink'
                      : 'text-ink/78 hover:text-ink',
                )}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active"
                    className={cn(
                      'absolute inset-x-0 -bottom-0.5 h-[1.5px]',
                      darkHeader ? 'bg-signal-bright' : 'bg-signal',
                    )}
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  />
                )}
              </a>
            )
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <Tooltip title="Discord">
            <a
              href={DISCORD_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Discord"
              className={cn(
                'grid size-10 place-items-center rounded-lg border transition-colors duration-200',
                darkHeader
                  ? 'border-white/[0.16] bg-white/[0.06] text-paper/90 hover:border-white/30 hover:bg-white/[0.11] hover:text-paper'
                  : 'border-ink/14 bg-paper-soft/90 text-ink/85 hover:border-ink/28 hover:bg-white hover:text-ink',
              )}
            >
              <DiscordIcon className="size-4" />
            </a>
          </Tooltip>
          <LanguageMenu dark={darkHeader} />
          <Button
            asChild
            size="sm"
            className={cn(
              'hidden h-10 rounded-lg px-4 text-[14px] sm:inline-flex font-semibold whitespace-nowrap transition-colors duration-200',
              darkHeader
                ? 'bg-paper text-ink hover:bg-white'
                : 'bg-ink text-paper hover:bg-signal',
            )}
          >
            <a href="#kur" onClick={(e) => scrollToHash(e, '#kur')}>
              {t.nav.install}
            </a>
          </Button>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-expanded={menuOpen}
            aria-label={t.nav.openMenu}
            className={cn(
              'grid size-10 place-items-center rounded-lg border transition-colors md:hidden',
              darkHeader
                ? 'border-white/16 bg-white/[0.06] text-paper hover:bg-white/[0.12]'
                : 'border-ink/15 bg-paper-soft text-ink hover:bg-white',
            )}
          >
            <Menu className="size-4.5" />
          </button>
        </div>
      </div>

      {/* MUI Drawer: erişilebilir, yumuşak kayan mobil çekmece menü */}
      <Drawer
        anchor={dir === 'rtl' ? 'left' : 'right'}
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        aria-label={t.nav.mobileAria}
        slotProps={{
          backdrop: {
            sx: {
              backgroundColor: 'rgba(10, 10, 9, 0.56)',
              backdropFilter: 'blur(6px)',
            },
          },
          paper: {
            sx: {
              width: 'min(84vw, 320px)',
              bgcolor: darkHeader ? '#101210' : '#f1f2ee',
              color: darkHeader ? '#f1f2ee' : '#101210',
              borderInlineStart: darkHeader
                ? '1px solid rgba(255,255,255,0.12)'
                : '1px solid rgba(16,18,16,0.12)',
              backgroundImage: 'none',
            },
          },
        }}
      >
        <div className="flex h-full flex-col justify-between p-5">
          <div>
            <div className="flex items-center justify-between pb-4">
              <Logo
                className={darkHeader ? 'text-paper' : 'text-ink'}
                markClassName={darkHeader ? 'text-signal-bright' : 'text-signal'}
              />
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label={t.nav.closeMenu}
                className={cn(
                  'grid size-9 place-items-center rounded-lg border transition-colors',
                  darkHeader
                    ? 'border-white/16 text-paper hover:bg-white/[0.08]'
                    : 'border-ink/15 text-ink hover:bg-white',
                )}
              >
                <X className="size-4" />
              </button>
            </div>

            <nav aria-label={t.nav.mobileAria} className="mt-2">
              <ul
                className={cn(
                  'divide-y border-y',
                  darkHeader
                    ? 'divide-white/[0.09] border-white/[0.09]'
                    : 'divide-ink/[0.09] border-ink/[0.09]',
                )}
              >
                {navItems.map((item) => {
                  const isActive = activeId === item.id
                  return (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        onClick={(e) => scrollToHash(e, item.href)}
                        className={cn(
                          'flex min-h-[52px] items-center justify-between text-[15.5px] font-medium transition-colors',
                          isActive
                            ? darkHeader
                              ? 'text-signal-bright'
                              : 'text-signal'
                            : darkHeader
                              ? 'text-paper hover:text-signal-bright'
                              : 'text-ink hover:text-signal',
                        )}
                      >
                        <span>{item.label}</span>
                      </a>
                    </li>
                  )
                })}
                <li>
                  <a
                    href={GITHUB_URL}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => setMenuOpen(false)}
                    className={cn(
                      'flex min-h-[52px] items-center justify-between text-[15.5px] font-medium transition-colors',
                      darkHeader
                        ? 'text-paper hover:text-signal-bright'
                        : 'text-ink hover:text-signal',
                    )}
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="size-4 opacity-70" />
                  </a>
                </li>
                <li>
                  <a
                    href={DISCORD_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMenuOpen(false)}
                    className={cn(
                      'flex min-h-[52px] items-center justify-between text-[15.5px] font-medium transition-colors',
                      darkHeader
                        ? 'text-paper hover:text-signal-bright'
                        : 'text-ink hover:text-signal',
                    )}
                  >
                    <span className="inline-flex items-center gap-2">
                      <DiscordIcon className="size-4 opacity-75" />
                      Discord
                    </span>
                    <ArrowUpRight className="size-4 opacity-70" />
                  </a>
                </li>
              </ul>
            </nav>
          </div>

          <div className="pt-6">
            <Button
              asChild
              className={cn(
                'h-11 w-full rounded-lg text-[14px] font-semibold',
                darkHeader
                  ? 'bg-paper text-ink hover:bg-white'
                  : 'bg-ink text-paper hover:bg-ink/85',
              )}
            >
              <a href="#kur" onClick={(e) => scrollToHash(e, '#kur')}>
                {t.nav.install}
              </a>
            </Button>
          </div>
        </div>
      </Drawer>
    </header>
  )
}
