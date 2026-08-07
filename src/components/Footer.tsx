import { Icon } from './Icon'
import { Logo } from './Logo'
import { profile, socials } from '../data/portfolio'

export function Footer() {
  return (
    <footer id="about" className="bg-ink-950 py-10 text-slate-400">
      <div className="container grid gap-8 lg:grid-cols-3 lg:items-center">
        <div className="flex items-start gap-3">
          <Logo className="h-9 w-9 shrink-0" />
          <div>
            <p className="text-sm font-semibold leading-tight text-white">
              Luis Fernando
              <br />
              Alonso Velazquez
            </p>
            <p className="mt-2 max-w-xs text-xs leading-relaxed">{profile.tagline}</p>
          </div>
        </div>

        <div className="text-center">
          <p className="text-sm text-slate-300">Let&apos;s build something amazing together.</p>
          <a href={`mailto:${profile.email}`} className="btn-primary mt-4">
            <Icon name="mail" className="h-4 w-4" />
            Contact Me
          </a>
        </div>

        <div className="flex flex-col items-start gap-4 lg:items-end">
          <ul className="flex items-center gap-3">
            {socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-slate-300 transition hover:border-accent hover:text-accent-soft"
                >
                  <Icon name={social.icon} className="h-5 w-5" />
                </a>
              </li>
            ))}
          </ul>
          <p className="text-xs">© {new Date().getFullYear()} Luis Fernando Alonso Velazquez. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
