import { Icon } from './Icon'
import { SectionHeading } from './SectionHeading'
import { personalProjects, professionalProjects } from '../data/portfolio'

export function Projects() {
  return (
    <section id="projects" className="bg-slate-50 py-12 dark:bg-ink-950 lg:py-16">
      <div className="container">
        <SectionHeading title="Projects" />

        <div className="mt-8 grid gap-10 lg:grid-cols-[1.6fr_1fr]">
          <div>
            <h3 className="text-sm font-semibold text-accent">Professional Experience</h3>
            <ul className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {professionalProjects.map((project) => (
                <li key={project.title} className="card p-5 transition hover:-translate-y-0.5 hover:border-accent/60">
                  <div className="flex h-12 items-center gap-2">
                    {project.icons.map((icon) => (
                      <Icon key={icon} name={icon} className="h-8 w-8 text-accent" />
                    ))}
                  </div>
                  <h4 className="mt-4 text-sm font-bold text-slate-900 dark:text-white">{project.title}</h4>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">{project.description}</p>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="flex items-center justify-between gap-4">
              <h3 className="text-sm font-semibold text-accent">Personal Projects</h3>
              <a
                href="https://github.com/fernandoAlonsoV?tab=repositories"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:underline"
              >
                View all projects
                <Icon name="arrow-right" className="h-3.5 w-3.5" />
              </a>
            </div>

            <ul className="mt-4 grid gap-4 sm:grid-cols-2">
              {personalProjects.map((project) => {
                const content = (
                  <>
                    <div className="aspect-[4/3] w-full overflow-hidden bg-gradient-to-br from-[#16233b] to-[#0a1120]">
                      {project.image ? (
                        <img
                          src={project.image}
                          alt={project.title}
                          loading="lazy"
                          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center">
                          <Icon name="robot" className="h-16 w-16 text-accent-soft" />
                        </div>
                      )}
                    </div>
                    <div className="p-4">
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white">{project.title}</h4>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">{project.description}</p>
                    </div>
                  </>
                )

                return (
                  <li key={project.title} className="card group overflow-hidden transition hover:border-accent/60">
                    {project.href ? (
                      <a href={project.href} target="_blank" rel="noreferrer" className="block">
                        {content}
                      </a>
                    ) : (
                      content
                    )}
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
