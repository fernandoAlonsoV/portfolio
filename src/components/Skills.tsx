import { Icon } from './Icon'
import { SectionHeading } from './SectionHeading'
import { skills } from '../data/portfolio'

export function Skills() {
  return (
    <section id="skills" className="border-y border-slate-200 bg-white py-12 dark:border-white/10 dark:bg-ink-950 lg:py-16">
      <div className="container">
        <SectionHeading title="Skills" />

        <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 xl:gap-6">
          {skills.map((group, index) => (
            <div
              key={group.title}
              className={index < skills.length - 1 ? 'xl:border-r xl:border-slate-200 xl:pr-6 xl:dark:border-white/10' : ''}
            >
              <div className="flex items-center gap-2.5">
                <Icon name={group.icon} className="h-5 w-5 text-accent" />
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">{group.title}</h3>
              </div>
              <ul className="mt-4 space-y-2">
                {group.items.map((item) => (
                  <li key={item} className="flex gap-2 text-sm text-slate-600 dark:text-slate-400">
                    <span aria-hidden className="text-accent">
                      •
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
