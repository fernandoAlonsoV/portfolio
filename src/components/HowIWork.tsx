import { Icon } from './Icon'
import { SectionHeading } from './SectionHeading'
import { blogPosts, processSteps } from '../data/portfolio'

export function HowIWork() {
  return (
    <section id="how-i-work" className="border-t border-slate-200 bg-white py-12 dark:border-white/10 dark:bg-ink-950 lg:py-16">
      <div className="container grid gap-12 lg:grid-cols-[1.35fr_1fr] lg:gap-10">
        <div>
          <SectionHeading title="How I Work" />

          <ol className="mt-8 grid grid-cols-2 gap-y-8 sm:grid-cols-3 lg:grid-cols-6 lg:gap-x-2">
            {processSteps.map((step, index) => (
              <li key={step.step} className="relative flex flex-col items-center text-center">
                {index < processSteps.length - 1 ? (
                  <span
                    aria-hidden
                    className="absolute left-1/2 top-7 hidden h-px w-full border-t border-dashed border-slate-300 dark:border-white/20 lg:block"
                  />
                ) : null}
                <span className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border border-accent/40 bg-white text-accent dark:bg-ink-900">
                  <Icon name={step.icon} className="h-6 w-6" />
                </span>
                <span className="mt-3 text-[11px] font-semibold text-slate-400 dark:text-slate-500">{step.step}</span>
                <span className="text-xs font-semibold text-slate-900 dark:text-white">{step.title}</span>
              </li>
            ))}
          </ol>

          <a href="#about" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline">
            Learn more about my process
            <Icon name="arrow-right" className="h-4 w-4" />
          </a>
        </div>

        <div id="blog">
          <div className="flex items-end justify-between gap-4">
            <SectionHeading title="Latest from the Blog" />
            <a
              href="https://github.com/fernandoAlonsoV"
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-accent hover:underline"
            >
              View all articles
              <Icon name="arrow-right" className="h-3.5 w-3.5" />
            </a>
          </div>

          <ul className="mt-6 space-y-3">
            {blogPosts.map((post) => (
              <li key={post.title} className="card flex items-start gap-3 p-4 transition hover:border-accent/60">
                <Icon name={post.icon} className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                <div className="min-w-0 flex-1">
                  <h3 className="text-sm font-bold leading-snug text-slate-900 dark:text-white">{post.title}</h3>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">{post.excerpt}</p>
                </div>
                <span className="shrink-0 text-[11px] text-slate-500 dark:text-slate-500">{post.date}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
