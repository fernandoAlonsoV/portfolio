import { Icon } from './Icon'
import { heroHighlights, profile, socials } from '../data/portfolio'

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-white dark:bg-ink-950">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-[52%] bg-[radial-gradient(120%_90%_at_45%_35%,#26364e_0%,#16233b_45%,#0a1120_100%)] lg:block lg:[clip-path:polygon(26%_0,100%_0,100%_100%,0_100%)]"
      />

      <div className="container relative grid items-end gap-10 pt-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-6 lg:pt-14">
        <div className="animate-fade-up pb-2 lg:pb-16">
          <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 dark:border-white/10 dark:bg-ink-800 dark:text-slate-200">
            <span className="h-2 w-2 rounded-full bg-accent" />
            {profile.role}
          </span>

          <h1 className="mt-6 max-w-2xl text-4xl font-extrabold leading-[1.1] tracking-tight text-slate-900 dark:text-white sm:text-5xl xl:text-[3.4rem]">
            {profile.headline[0]}
            <span className="text-accent-soft">{profile.headline[1]}</span>
            {profile.headline[2]}
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-400">{profile.summary}</p>

          <ul className="mt-7 flex flex-wrap gap-2.5">
            {heroHighlights.map((item) => (
              <li key={item.name} className="chip">
                <Icon name={item.icon} className="h-4 w-4" />
                {item.name}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#experience" className="btn-primary">
              View My Experience
              <Icon name="arrow-right" className="h-4 w-4" />
            </a>
            <a href={profile.cvUrl} target="_blank" rel="noreferrer" className="btn-ghost">
              Download CV
              <Icon name="download" className="h-4 w-4" />
            </a>
          </div>

          <ul className="mt-8 flex items-center gap-3">
            {socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:border-accent hover:text-accent dark:border-white/10 dark:text-slate-300"
                >
                  <Icon name={social.icon} className="h-5 w-5" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
          <div className="absolute inset-x-4 bottom-0 top-4 -z-10 rounded-3xl bg-[radial-gradient(120%_90%_at_50%_35%,#26364e_0%,#16233b_45%,#0a1120_100%)] lg:hidden" />
          <picture>
            <source srcSet={profile.photo} type="image/webp" />
            <img
              src={profile.photoFallback}
              alt={`${profile.firstName} ${profile.lastName}`}
              width={900}
              height={1352}
              className="mx-auto block w-full max-w-[300px] object-contain [mask-image:radial-gradient(130%_105%_at_50%_42%,#000_58%,transparent_100%)] lg:max-w-[440px]"
              fetchPriority="high"
            />
          </picture>
        </div>
      </div>
    </section>
  )
}
