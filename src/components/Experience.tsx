import { useState } from 'react'
import { Icon } from './Icon'
import { SectionHeading } from './SectionHeading'
import { experience, industries, platforms, profile } from '../data/portfolio'

export function Experience() {
  const [selected, setSelected] = useState(0)

  return (
    <section id="experience" className="bg-slate-50 py-12 dark:bg-ink-950 lg:py-16">
      <div className="container">
        <SectionHeading title="Experience" />

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.45fr_1fr]">
          <div className="grid gap-6 sm:grid-cols-[152px_1fr]">
            <ol className="relative hidden border-l border-slate-300 pl-5 dark:border-white/15 sm:block">
              {experience.map((item, index) => (
                <li key={item.company} className="relative py-3">
                  <span
                    className={`absolute -left-[26px] top-5 h-2.5 w-2.5 rounded-full ring-4 ring-slate-50 dark:ring-ink-950 ${
                      index === selected ? 'bg-accent' : 'bg-slate-400 dark:bg-slate-600'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setSelected(index)}
                    className={`whitespace-nowrap text-left text-xs font-medium transition hover:text-accent ${
                      index === selected ? 'text-accent' : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {item.start} – {item.end}
                  </button>
                </li>
              ))}
            </ol>

            <ul className="card divide-y divide-slate-200 overflow-hidden dark:divide-white/10">
              {experience.map((item, index) => (
                <li key={item.company}>
                  <button
                    type="button"
                    onClick={() => setSelected(index)}
                    aria-expanded={index === selected}
                    className="w-full px-5 py-4 text-left transition hover:bg-slate-50 dark:hover:bg-white/5"
                  >
                    <p className="text-sm font-bold text-slate-900 dark:text-white">{item.role}</p>
                    <p className={`mt-1 text-xs font-medium ${index === selected ? 'text-accent' : 'text-slate-500 dark:text-slate-400'}`}>
                      {item.company}
                    </p>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 sm:hidden">
                      {item.start} – {item.end}
                    </p>

                    {index === selected ? (
                      <>
                        <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{item.description}</p>
                        <ul className="mt-3 flex flex-wrap gap-2">
                          {item.tags.map((tag) => (
                            <li
                              key={tag}
                              className="rounded-md bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-600 dark:bg-white/10 dark:text-slate-300"
                            >
                              {tag}
                            </li>
                          ))}
                        </ul>
                      </>
                    ) : null}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <aside className="rounded-xl border border-white/10 bg-ink-900 p-6 text-slate-300">
            <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-white">Enterprise Expertise</h3>

            <h4 className="mt-6 text-sm font-semibold text-accent-soft">Industries</h4>
            <ul className="mt-3 space-y-2.5">
              {industries.map((industry) => (
                <li key={industry} className="flex items-center gap-2.5 text-sm">
                  <Icon name="check" className="h-4 w-4 shrink-0 text-accent-soft" />
                  {industry}
                </li>
              ))}
            </ul>

            <h4 className="mt-6 text-sm font-semibold text-accent-soft">Platforms &amp; Tools</h4>
            <ul className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-4">
              {platforms.map((platform) => (
                <li
                  key={platform.name}
                  className="flex flex-col items-center gap-2 rounded-lg border border-white/10 bg-ink-800 px-2 py-3 text-center"
                >
                  <Icon name={platform.icon} className="h-6 w-6" />
                  <span className="text-[11px] font-medium leading-tight">{platform.name}</span>
                </li>
              ))}
            </ul>

            <a
              href={profile.cvUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-lg border border-white/15 px-4 py-2.5 text-sm font-semibold text-white transition hover:border-accent hover:text-accent-soft"
            >
              View all skills
              <Icon name="arrow-right" className="h-4 w-4" />
            </a>
          </aside>
        </div>

        <a href="#skills" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline">
          View full experience
          <Icon name="arrow-right" className="h-4 w-4" />
        </a>
      </div>
    </section>
  )
}
