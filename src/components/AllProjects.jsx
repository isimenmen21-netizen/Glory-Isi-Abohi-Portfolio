import { ArrowUpRight } from 'lucide-react'
import { allProjects } from '../data/site'
import Reveal from './Reveal'
import SectionLabel from './SectionLabel'

export default function AllProjects({ onOpenProject }) {
  return (
    <section id="projects" className="relative scroll-mt-24 py-24 sm:py-28">
      <div className="container-x">
        <SectionLabel index="05">All Projects</SectionLabel>

        <Reveal>
          <h2 className="mt-6 bg-gradient-to-b from-white via-slate-200 to-slate-500 bg-clip-text text-[clamp(2.8rem,7vw,5.2rem)] font-bold uppercase leading-none tracking-[-0.04em] text-transparent">
            All Projects
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {allProjects.map((project, index) => (
            <Reveal key={project.id} delay={(index % 2) * 0.08} className="h-full">
              <article className="group relative flex h-full flex-col overflow-hidden rounded-[26px] border border-white/10 bg-[#070D15] transition duration-500 hover:border-mint/30 hover:shadow-lift">
                <div
                  className="relative aspect-[4/3] shrink-0 overflow-hidden"
                  style={{ backgroundColor: project.theme }}
                >
                  <img
                    src={project.media}
                    alt={`${project.title} preview`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
                  <span className="absolute left-4 top-4 rounded-full border border-white/25 bg-black/25 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-white backdrop-blur">
                    {project.type}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <h3 className="text-2xl font-medium tracking-[-0.02em] text-white">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-[12px] text-slate-500">{project.tagline}</p>
                  <p className="mt-3 line-clamp-5 min-h-[8.5em] text-[12.5px] leading-[1.7] text-slate-400">
                    {project.description}
                  </p>

                  <div className="mt-auto flex items-center justify-between border-t border-white/[0.06] pt-4">
                    <span className="mono text-[10px] text-slate-400">
                      [ See more ]
                    </span>
                    <span className="grid h-8 w-8 place-items-center rounded-full border border-white/10 text-slate-300 transition duration-300 group-hover:border-mint/50 group-hover:bg-mint group-hover:text-[#04120C]">
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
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
