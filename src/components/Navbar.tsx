import { useEffect, useState } from 'react'
import { Icon } from './Icon'
import { Logo } from './Logo'
import { navLinks } from '../data/portfolio'
import type { Theme } from '../hooks/useTheme'

interface NavbarProps {
  theme: Theme
  onToggleTheme: () => void
}

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('#home')

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.querySelector<HTMLElement>(link.href))
      .filter((element): element is HTMLElement => element !== null)

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActive(`#${visible.target.id}`)
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: [0, 0.2, 0.6] },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/85 backdrop-blur dark:border-white/10 dark:bg-ink-950/85">
      <div className="container flex h-16 items-center justify-between gap-4 lg:h-20">
        <a href="#home" className="flex items-center gap-3" aria-label="Go to home">
          <Logo className="h-9 w-9" />
          <span className="hidden text-xs font-semibold leading-tight text-slate-900 dark:text-white sm:block">
            Luis Fernando
            <br />
            Alonso Velazquez
          </span>
        </a>

        <nav className="hidden items-center gap-6 xl:flex" aria-label="Main">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`relative py-1 text-sm font-medium transition hover:text-accent ${
                active === link.href
                  ? 'text-accent after:absolute after:-bottom-0.5 after:left-0 after:h-0.5 after:w-full after:rounded-full after:bg-accent'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="rounded-lg border border-slate-200 p-2 text-slate-600 transition hover:border-accent hover:text-accent dark:border-white/10 dark:text-slate-300"
          >
            <Icon name={theme === 'dark' ? 'sun' : 'moon'} className="h-5 w-5" />
          </button>

          <a href="#about" className="btn-ghost hidden px-4 py-2.5 md:inline-flex">
            <Icon name="mail" className="h-4 w-4" />
            Contact Me
          </a>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            className="rounded-lg border border-slate-200 p-2 text-slate-600 transition hover:border-accent hover:text-accent dark:border-white/10 dark:text-slate-300 xl:hidden"
          >
            <Icon name={open ? 'close' : 'menu'} className="h-5 w-5" />
          </button>
        </div>
      </div>

      {open ? (
        <nav className="border-t border-slate-200 bg-white px-5 py-4 dark:border-white/10 dark:bg-ink-950 xl:hidden" aria-label="Mobile">
          <ul className="grid gap-1 sm:grid-cols-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-100 hover:text-accent dark:text-slate-200 dark:hover:bg-white/5"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  )
}
