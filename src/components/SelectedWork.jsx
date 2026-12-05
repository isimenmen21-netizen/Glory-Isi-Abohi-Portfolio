import { ArrowUpRight } from 'lucide-react'
import { featuredProject, secondaryProjects } from '../data/site'
import Reveal from './Reveal'
import SectionLabel from './SectionLabel'

export default function SelectedWork({ onOpenProject }) {
  const featured = featuredProject

  return (
    <section id="work" className="relative scroll-mt-24 py-24 sm:py-28">
      <div className="container-x">
        <div className="flex items-end justify-between gap-8">
          <div>
            <SectionLabel index="02">Selected Work</SectionLabel>
            <Reveal>
              <h2 className="mt-6 text-[clamp(2.6rem,5.6vw,4.4rem)] font-medium leading-[1.02] tracking-[-0.045em] text-slate-200">
                Products I&apos;ve designed.
              </h2>
            </Reveal>
            <Reveal delay={0.05}>
              <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-slate-400">
                Digital products designed around real users, complex workflows,
                and measurable outcomes.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="hidden shrink-0 text-right sm:block">
            <span className="mono text-[10px] text-slate-400">Product Design</span>
            <div className="ml-auto mt-2 h-px w-16 bg-mint/60" />
          </Reveal>
        </div>

        <Reveal>
          <article className="group relative mt-12 overflow-hidden rounded-[28px] border border-white/10 bg-gradient-to-br from-[#0A1521] via-[#08101A] to-[#070D15] p-6 transition-colors duration-500 hover:border-mint/20 sm:p-9 lg:p-10">
            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-mint/[0.08] blur-[100px] opacity-60 transition-opacity duration-500 group-hover:opacity-100" />

            <div className="relative grid gap-10 lg:grid-cols-[1fr_1.05fr] lg:items-center">
              <div>
                <div className="mono text-[10.5px] text-slate-500">
                  {featured.index} — {featured.category}
                </div>
                <h3 className="mt-4 text-[clamp(1.8rem,3vw,2.4rem)] font-medium leading-tight tracking-[-0.02em] text-white">
                  {featured.title}
                </h3>
                <p className="mt-4 max-w-md text-[13.5px] leading-[1.7] text-slate-400">
                  {featured.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {featured.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11.5px] text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => onOpenProject(featured)}
                  className="group/btn mt-8 inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-[13px] font-semibold text-[#07101A] transition hover:bg-mint"
                >
                  See more
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
                </button>

                <dl className="mt-8 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 border-t border-white/[0.07] pt-5 text-[12px]">
                  <dt className="mono text-[10px] text-slate-500">Role</dt>
                  <dd className="text-slate-300">{featured.role}</dd>
                  <dt className="mono text-[10px] text-slate-500">Focus</dt>
                  <dd className="text-slate-300">{featured.focus}</dd>
                  <dt className="mono text-[10px] text-slate-500">Year</dt>
                  <dd className="text-slate-300">{featured.year}</dd>
                </dl>
              </div>

              <div className="relative">
                <div className="pointer-events-none absolute -inset-6 rounded-3xl bg-mint/[0.06] blur-2xl" />
                <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#0B1119] shadow-2xl transition-transform duration-500 group-hover:-translate-y-1">
                  <div className="flex items-center gap-1.5 border-b border-white/[0.07] px-3 py-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#FF5F57]" />
                    <span className="h-1.5 w-1.5 rounded-full bg-[#FEBC2E]" />
                    <span className="h-1.5 w-1.5 rounded-full bg-[#28C840]" />
                    <span className="mx-auto rounded bg-white/[0.04] px-6 py-0.5 font-mono text-[9px] text-slate-500">
                      analyticahaven.com
                    </span>
                  </div>
                  <img
                    src={featured.preview}
                    alt="Analytica Haven Hub website preview"
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </article>
        </Reveal>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {secondaryProjects.map((project, index) => (
            <Reveal key={project.id} delay={index * 0.08}>
              <article className="group relative overflow-hidden rounded-[26px] border border-white/10 bg-[#070D15] p-7 transition duration-500 hover:border-mint/30 sm:min-h-[400px]">
                <div className="relative z-10 max-w-[80%] sm:max-w-[62%]">
                  <div className="mono text-[10.5px] text-slate-500">
                    0{index + 2} / {project.category}
                  </div>
                  <h3 className="mt-4 text-3xl font-medium tracking-[-0.02em] text-white">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-[12.5px] leading-[1.65] text-slate-400">
                    {project.description}
                  </p>
                  <div className="mt-6 inline-flex items-center gap-2 rounded-md border border-white/10 bg-white/[0.02] px-2.5 py-1.5">
                    <span className="mono text-[10px] text-slate-300">
                      [{project.tags[0]}]
                    </span>
                    <ArrowUpRight className="h-3 w-3 text-slate-400" />
                  </div>
                </div>

                <div className="pointer-events-none relative mx-auto mt-8 w-[76%] max-w-[300px] sm:absolute sm:-bottom-12 sm:-right-10 sm:mt-0 sm:w-[62%]">
                  <div className="absolute -inset-4 rounded-3xl bg-mint/[0.08] blur-2xl" />
                  <div className="relative rotate-[-7deg] overflow-hidden rounded-2xl border border-white/15 shadow-2xl transition duration-500 group-hover:-translate-y-2 group-hover:rotate-[-5deg]">
                    <img
                      src={project.media}
                      alt={`${project.title} app preview`}
                      loading="lazy"
                      className="aspect-[4/3] w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#070D15]/80 via-transparent to-transparent" />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenProject(project)}
                  className="absolute inset-0 z-20 cursor-pointer"
                  aria-label={`See more about ${project.title}`}
                />
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
